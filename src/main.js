import { inject } from '@vercel/analytics';
import { WORLD_X, WORLD_Z, LIGHT_MAX, REACH_DISTANCE } from './core/constants.js';
import { AudioSys } from './core/audio.js';
import { BLOCK, BLOCK_DEFS } from './blocks/registry.js';
import { DEFAULT_HOTBAR } from './blocks/definitions.js';
import { inBounds, getBlock, setBlockRaw, torchFacing } from './world/world.js';
import { generateWorld } from './world/generator.js';
import { recomputeAllLighting, getSkyLight, getBlockLight, torchPositions } from './world/lighting.js';
import { rebuildAllChunks, rebuildChunksNear } from './world/mesher.js';
import { clearWaterQueue, enqueueWaterFlow, stepWaterFlow } from './world/water_flow.js';
import { createRenderEngine } from './render/engine.js';
import { createSkySystem } from './render/sky.js';
import { spawnBreakParticles, updateParticles } from './render/particles.js';
import { player, respawnPlayer, updatePlayer } from './player/controller.js';
import { blockOverlapsPlayer } from './player/physics.js';
import { raycastVoxel } from './player/raycast.js';
import { createHeldItem } from './player/held_item.js';
import { showBlockToast, updateHud } from './ui/hud.js';
import { renderHotbar } from './ui/hotbar.js';
import { createCreativeInventory } from './ui/creative_inventory.js';
import { setupTouchControls } from './ui/touch_controls.js';

// Initialize Vercel Web Analytics
inject();

const canvasEl = document.getElementById('game-canvas');
const { renderer, scene, camera, materials, highlightMesh } = createRenderEngine(canvasEl);
const sky = createSkySystem(scene);
const heldItem = createHeldItem(camera);

const hotbar = [...DEFAULT_HOTBAR];
let selectedSlot = 0;
let worldSeed = 104729;
let isMenuOpen = true;
let isInvOpen = false;
let isPointerLocked = false;
let isDraggingLook = false;
let lastDragX = 0, lastDragY = 0;
let currentTarget = null;
const keys = {};
const touchMove = { forward: false, back: false, left: false, right: false, jump: false, down: false };

function setBlock(x, y, z, id, triggerWater = true) {
  if (!inBounds(x, y, z)) return false;
  setBlockRaw(x, y, z, id);
  recomputeAllLighting();
  if (triggerWater) {
    if (id === BLOCK.WATER) enqueueWaterFlow(x, y, z, 0);
    else if (id === BLOCK.AIR) {
      for (const [dx, dy, dz] of [[1,0,0],[-1,0,0],[0,1,0],[0,0,1],[0,0,-1]]) {
        if (getBlock(x + dx, y + dy, z + dz) === BLOCK.WATER) enqueueWaterFlow(x + dx, y + dy, z + dz, 0);
      }
    }
  }
  rebuildChunksNear(x, z, LIGHT_MAX, scene, materials);
  return true;
}

function buildWorld(seed) {
  worldSeed = seed;
  document.getElementById('seed-label').textContent = String(seed);
  clearWaterQueue();
  generateWorld(seed);
  recomputeAllLighting();
  rebuildAllChunks(scene, materials);
  respawnPlayer();
}

function selectSlot(idx) {
  selectedSlot = idx;
  renderHotbar(hotbar, selectedSlot, selectSlot);
  heldItem.setBlock(hotbar[selectedSlot]);
  showBlockToast(BLOCK_DEFS[hotbar[selectedSlot]].name);
}

const menuOverlay = document.getElementById('menu-overlay');
const invOverlay = document.getElementById('inventory-overlay');
const crosshair = document.getElementById('crosshair');

function setMenuVisible(show) {
  isMenuOpen = show;
  menuOverlay.classList.toggle('hidden', !show);
  crosshair.style.opacity = (!show && !isInvOpen) ? '0.92' : '0';
  if (show) {
    document.getElementById('menu-subtitle').textContent = 'Paused — ready to jump back into your world.';
    document.getElementById('btn-play').textContent = 'RESUME';
    if (document.pointerLockElement === canvasEl) document.exitPointerLock?.();
  }
}

function setInvVisible(show) {
  isInvOpen = show;
  invOverlay.classList.toggle('hidden', !show);
  crosshair.style.opacity = (!isMenuOpen && !show) ? '0.92' : '0';
  if (show) {
    inventory.render();
    if (document.pointerLockElement === canvasEl) document.exitPointerLock?.();
  }
}

const inventory = createCreativeInventory({
  hotbar,
  get selectedSlot() { return selectedSlot; },
  selectSlot,
  closeInventory: () => setInvVisible(false),
});

function enterGame() {
  AudioSys.init();
  setInvVisible(false);
  setMenuVisible(false);
  try { canvasEl.requestPointerLock?.()?.catch?.(() => {}); } catch (_) {}
}

function updateTarget() {
  const dir = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
  currentTarget = raycastVoxel(camera.position, dir, REACH_DISTANCE);
  if (currentTarget && !isMenuOpen && !isInvOpen) {
    highlightMesh.visible = true;
    highlightMesh.position.set(currentTarget.x + 0.5, currentTarget.y + 0.5, currentTarget.z + 0.5);
  } else {
    highlightMesh.visible = false;
  }
}

function breakBlock() {
  if (!currentTarget || BLOCK_DEFS[currentTarget.id].unbreakable) return;
  AudioSys.playBreak(currentTarget.id);
  heldItem.triggerSwing();
  spawnBreakParticles(scene, currentTarget.x, currentTarget.y, currentTarget.z, currentTarget.id);
  setBlock(currentTarget.x, currentTarget.y, currentTarget.z, BLOCK.AIR);
  updateTarget();
}

function placeBlock() {
  if (!currentTarget) return;
  const px = currentTarget.x + currentTarget.nx;
  const py = currentTarget.y + currentTarget.ny;
  const pz = currentTarget.z + currentTarget.nz;
  if (!inBounds(px, py, pz)) return;
  const existing = getBlock(px, py, pz);
  if (existing !== BLOCK.AIR && existing !== BLOCK.WATER) return;
  const newId = hotbar[selectedSlot];
  if (BLOCK_DEFS[newId].solid && blockOverlapsPlayer(px, py, pz, player.pos)) return;
  AudioSys.playPlace();
  heldItem.triggerSwing();
  if (newId === BLOCK.TORCH) {
    const f = currentTarget.nx === 1 ? 'px' : currentTarget.nx === -1 ? 'nx' : currentTarget.nz === 1 ? 'pz' : currentTarget.nz === -1 ? 'nz' : 'up';
    torchFacing.set(`${px},${py},${pz}`, f);
  }
  setBlock(px, py, pz, newId);
  updateTarget();
}

function toggleFly() {
  player.flying = !player.flying;
  player.vel.y = 0; player.sprinting = false; player.sneaking = false;
  document.getElementById('btn-fly').classList.toggle('active', player.flying);
  document.getElementById('touch-down').style.display = player.flying ? 'inline-flex' : 'none';
}

function toggleMute() {
  AudioSys.muted = !AudioSys.muted;
  document.getElementById('btn-mute').textContent = AudioSys.muted ? '🔇' : '🔊';
}

// Event bindings
document.addEventListener('pointerlockchange', () => { isPointerLocked = document.pointerLockElement === canvasEl; });
document.addEventListener('mousemove', (e) => {
  if (isMenuOpen || isInvOpen) return;
  if (isPointerLocked) {
    player.yaw -= e.movementX * 0.0024;
    player.pitch = Math.max(-Math.PI / 2 + 0.02, Math.min(Math.PI / 2 - 0.02, player.pitch - e.movementY * 0.0024));
    player.swayX = Math.max(-0.08, Math.min(0.08, player.swayX - e.movementX * 0.0012));
    player.swayY = Math.max(-0.06, Math.min(0.06, player.swayY - e.movementY * 0.001));
  } else if (isDraggingLook) {
    const dx = e.clientX - lastDragX, dy = e.clientY - lastDragY;
    lastDragX = e.clientX; lastDragY = e.clientY;
    player.yaw -= dx * 0.0042;
    player.pitch = Math.max(-Math.PI / 2 + 0.02, Math.min(Math.PI / 2 - 0.02, player.pitch - dy * 0.0042));
  }
});

canvasEl.addEventListener('mousedown', (e) => {
  if (isMenuOpen || isInvOpen) return;
  AudioSys.init();
  if (!isPointerLocked) {
    isDraggingLook = true; lastDragX = e.clientX; lastDragY = e.clientY;
    try { canvasEl.requestPointerLock?.()?.catch?.(() => {}); } catch (_) {}
  }
  if (e.button === 0) breakBlock();
  else if (e.button === 2) placeBlock();
});
window.addEventListener('mouseup', () => { isDraggingLook = false; });
canvasEl.addEventListener('contextmenu', (e) => e.preventDefault());
window.addEventListener('wheel', (e) => {
  if (isMenuOpen || isInvOpen) return;
  selectSlot((selectedSlot + (e.deltaY > 0 ? 1 : -1) + hotbar.length) % hotbar.length);
}, { passive: true });

window.addEventListener('keydown', (e) => {
  if (document.activeElement?.id === 'inv-search') {
    if (e.code === 'Escape') { document.activeElement.blur(); setInvVisible(false); }
    return;
  }
  if (isInvOpen && e.code.startsWith('Digit')) {
    const n = parseInt(e.code.slice(5), 10);
    if (n >= 1 && n <= hotbar.length) {
      const b = inventory.getHoveredBlock();
      hotbar[n - 1] = b; selectSlot(n - 1); inventory.render();
      return;
    }
  }
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
  if (e.code === 'KeyW' && !keys.KeyW) {
    const now = performance.now();
    if (now - player.lastWTap < 280) player.doubleTapSprint = true;
    player.lastWTap = now;
  }
  if (e.code === 'Space' && !keys.Space) player.jumpBuffer = 0.1;
  keys[e.code] = true;
  if (e.code === 'Escape') { isInvOpen ? setInvVisible(false) : setMenuVisible(!isMenuOpen); }
  else if (e.code === 'KeyI' || e.code === 'KeyE') { if (!isMenuOpen) setInvVisible(!isInvOpen); }
  else if (e.code === 'KeyM') toggleMute();
  else if (e.code === 'KeyT') document.getElementById('btn-time').textContent = sky.cyclePreset().icon;
  else if (e.code === 'KeyF') toggleFly();
  else if (e.code === 'KeyP' && !isMenuOpen && !isInvOpen) placeBlock();
  else if (e.code === 'KeyR' && !isMenuOpen && !isInvOpen) respawnPlayer();
  else if (e.code.startsWith('Digit')) {
    const n = parseInt(e.code.slice(5), 10);
    if (n >= 1 && n <= hotbar.length) selectSlot(n - 1);
  }
});
window.addEventListener('keyup', (e) => { keys[e.code] = false; if (e.code === 'KeyW') player.doubleTapSprint = false; });

document.getElementById('btn-play').addEventListener('click', enterGame);
document.getElementById('btn-pause').addEventListener('click', () => setMenuVisible(true));
document.getElementById('btn-fly').addEventListener('click', toggleFly);
document.getElementById('btn-time').addEventListener('click', () => { document.getElementById('btn-time').textContent = sky.cyclePreset().icon; });
document.getElementById('btn-mute').addEventListener('click', toggleMute);
document.getElementById('btn-new-world').addEventListener('click', () => { buildWorld(Math.floor(10000 + Math.random() * 900000)); enterGame(); });
document.getElementById('btn-reset-pos').addEventListener('click', () => { respawnPlayer(); enterGame(); });
document.getElementById('inv-toggle-btn').addEventListener('click', () => { if (!isMenuOpen) setInvVisible(!isInvOpen); });
document.getElementById('btn-close-inv').addEventListener('click', () => setInvVisible(false));
setupTouchControls(touchMove, breakBlock, placeBlock);

let lastTime = 0;
function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
  lastTime = now;

  const { timeName, surfaceLight, tint } = sky.update(dt, camera);
  stepWaterFlow(dt, setBlock);

  if (!isMenuOpen && !isInvOpen) {
    updatePlayer(dt, keys, touchMove, camera);
    updateTarget();
    heldItem.animate(dt, true, hotbar[selectedSlot] === BLOCK.TORCH, player);
  } else {
    heldItem.animate(dt, false, false, player);
    if (isMenuOpen) {
      const t = now * 0.00018;
      camera.position.set(WORLD_X / 2 + Math.cos(t) * 20, 21 + Math.sin(t * 0.6) * 2, WORLD_Z / 2 + Math.sin(t) * 20);
      camera.lookAt(WORLD_X / 2, 10, WORLD_Z / 2);
    }
    highlightMesh.visible = false;
  }

  const px = Math.floor(player.pos.x), py = Math.floor(player.pos.y + player.eyeOffset), pz = Math.floor(player.pos.z);
  const localSky = Math.round((getSkyLight(px, py, pz) / 10) * surfaceLight);
  const localBlock = getBlockLight(px, py, pz);
  const localLight = Math.max(localSky, localBlock);
  updateHud({ pos: player.pos, timeName, localLight, player });
  heldItem.updateLighting(hotbar[selectedSlot], localLight, localBlock, localSky, tint);

  updateParticles(dt, scene, torchPositions, player.pos);
  sky.skyDome.position.copy(camera.position);
  renderer.render(scene, camera);
}

window.onload = () => {
  buildWorld(worldSeed);
  selectSlot(0);
  lastTime = performance.now();
  requestAnimationFrame(animate);
};
