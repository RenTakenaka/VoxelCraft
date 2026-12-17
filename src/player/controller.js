import { WORLD_X, WORLD_Y, WORLD_Z, EYE_HEIGHT, SNEAK_EYE_HEIGHT } from '../core/constants.js';
import { BLOCK, BLOCK_DEFS } from '../blocks/registry.js';
import { AudioSys } from '../core/audio.js';
import { getBlock } from '../world/world.js';
import { boxCollidesWorld, isSupportedAt } from './physics.js';

export const player = {
  pos: new THREE.Vector3(WORLD_X / 2, 18, WORLD_Z / 2),
  vel: new THREE.Vector3(),
  yaw: -0.8,
  pitch: -0.18,
  onGround: false,
  flying: false,
  inWater: false,
  sprinting: false,
  sneaking: false,
  stepAccum: 0,
  eyeOffset: EYE_HEIGHT,
  camBobPhase: 0,
  camBobStrength: 0,
  landDip: 0,
  currentFov: 72,
  coyoteTimer: 0,
  jumpBuffer: 0,
  lastWTap: 0,
  doubleTapSprint: false,
  swayX: 0,
  swayY: 0,
};

export function respawnPlayer() {
  const sx = Math.floor(WORLD_X / 2), sz = Math.floor(WORLD_Z / 2);
  let sy = WORLD_Y - 2;
  while (sy > 2 && !BLOCK_DEFS[getBlock(sx, sy, sz)].solid) sy--;
  player.pos.set(sx + 0.5, sy + 1.1, sz + 0.5);
  player.vel.set(0, 0, 0);
  player.yaw = -0.8;
  player.pitch = -0.18;
}

export function updatePlayer(dt, keys, touchMove, camera) {
  const moveF = (keys.KeyW || keys.ArrowUp || touchMove.forward ? 1 : 0) - (keys.KeyS || keys.ArrowDown || touchMove.back ? 1 : 0);
  const moveR = (keys.KeyD || keys.ArrowRight || touchMove.right ? 1 : 0) - (keys.KeyA || keys.ArrowLeft || touchMove.left ? 1 : 0);
  const wantJump = keys.Space || touchMove.jump;
  const wantShift = keys.ShiftLeft || keys.ShiftRight || touchMove.down;
  const wantCtrl = keys.ControlLeft || keys.ControlRight;

  const sinY = Math.sin(player.yaw), cosY = Math.cos(player.yaw);
  let dirX = -sinY * moveF + cosY * moveR;
  let dirZ = -cosY * moveF - sinY * moveR;
  const inputLen = Math.hypot(dirX, dirZ);
  if (inputLen > 0) { dirX /= inputLen; dirZ /= inputLen; }

  const headBlock = getBlock(Math.floor(player.pos.x), Math.floor(player.pos.y + player.eyeOffset), Math.floor(player.pos.z));
  const feetBlock = getBlock(Math.floor(player.pos.x), Math.floor(player.pos.y + 0.3), Math.floor(player.pos.z));
  player.inWater = feetBlock === BLOCK.WATER;
  document.getElementById('underwater-overlay').style.opacity = headBlock === BLOCK.WATER ? '1' : '0';

  player.sneaking = !player.flying && !player.inWater && wantShift;
  player.sprinting = !player.flying && !player.sneaking && moveF > 0 && (wantCtrl || player.doubleTapSprint);
  if (moveF <= 0) player.doubleTapSprint = false;

  const targetSpeed = player.flying ? (wantCtrl ? 15 : 10.5) : player.inWater ? (player.sprinting ? 4.4 : 3.2) : player.sneaking ? 1.9 : player.sprinting ? 5.85 : 4.45;
  const accel = player.flying ? 12 : player.onGround ? 18 : 6.2;
  const blend = 1 - Math.exp(-accel * dt);
  player.vel.x += (dirX * targetSpeed - player.vel.x) * blend;
  player.vel.z += (dirZ * targetSpeed - player.vel.z) * blend;

  if (player.onGround) player.coyoteTimer = 0.085;
  else player.coyoteTimer = Math.max(0, player.coyoteTimer - dt);
  if (player.jumpBuffer > 0) player.jumpBuffer = Math.max(0, player.jumpBuffer - dt);
  if (wantJump && player.onGround) player.jumpBuffer = 0.08;

  const wasOnGround = player.onGround, prevVy = player.vel.y;
  if (player.flying) {
    const targetVy = (wantJump ? 8.2 : 0) - (wantShift ? 8.2 : 0);
    player.vel.y += (targetVy - player.vel.y) * Math.min(1, dt * 10);
  } else if (player.inWater) {
    player.vel.y = Math.max(-3.2, player.vel.y - 10.5 * dt);
    if (wantJump) player.vel.y = 4.1;
  } else {
    player.vel.y = Math.max(-42, player.vel.y - (player.vel.y < 0 ? 39 : 32) * dt);
    if (player.jumpBuffer > 0 && player.coyoteTimer > 0) {
      player.vel.y = 9.15;
      player.onGround = false; player.coyoteTimer = 0; player.jumpBuffer = 0;
      if (player.sprinting && inputLen > 0) { player.vel.x += dirX * 1.15; player.vel.z += dirZ * 1.15; }
      AudioSys.playJump();
    }
  }

  const nextX = player.pos.x + player.vel.x * dt;
  if (nextX > 0.5 && nextX < WORLD_X - 0.5 && !boxCollidesWorld(nextX, player.pos.y, player.pos.z) && (!player.sneaking || !player.onGround || isSupportedAt(nextX, player.pos.y, player.pos.z))) player.pos.x = nextX;
  else player.vel.x = 0;

  const nextZ = player.pos.z + player.vel.z * dt;
  if (nextZ > 0.5 && nextZ < WORLD_Z - 0.5 && !boxCollidesWorld(player.pos.x, player.pos.y, nextZ) && (!player.sneaking || !player.onGround || isSupportedAt(player.pos.x, player.pos.y, nextZ))) player.pos.z = nextZ;
  else player.vel.z = 0;

  const nextY = player.pos.y + player.vel.y * dt;
  if (!boxCollidesWorld(player.pos.x, nextY, player.pos.z)) { player.pos.y = nextY; player.onGround = false; }
  else {
    if (player.vel.y < 0) {
      player.onGround = true;
      if (!wasOnGround && prevVy < -6.5 && !player.flying) {
        player.landDip = Math.min(0.24, Math.abs(prevVy) * 0.014);
        AudioSys.playStep(player.inWater);
      }
    }
    player.vel.y = 0;
  }

  if (player.pos.y < -10) respawnPlayer();

  const horizSpeed = Math.hypot(player.vel.x, player.vel.z);
  if ((player.onGround || player.inWater) && horizSpeed > 0.8 && !player.flying && !player.sneaking) {
    player.stepAccum += dt * (horizSpeed / 4.3);
    if (player.stepAccum > 0.34) { player.stepAccum = 0; AudioSys.playStep(player.inWater); }
  }

  player.eyeOffset += ((player.sneaking ? SNEAK_EYE_HEIGHT : EYE_HEIGHT) - player.eyeOffset) * Math.min(1, dt * 14);
  player.landDip += (0 - player.landDip) * Math.min(1, dt * 13);

  const moving = player.onGround && !player.flying && horizSpeed > 0.4;
  player.camBobStrength += ((moving ? Math.min(1, horizSpeed / 5.2) : 0) - player.camBobStrength) * Math.min(1, dt * 11);
  if (moving) player.camBobPhase += dt * horizSpeed * 2.15;
  const bobX = Math.cos(player.camBobPhase * 0.5) * 0.055 * player.camBobStrength;
  const bobY = Math.abs(Math.sin(player.camBobPhase)) * 0.068 * player.camBobStrength;
  const bobRoll = Math.cos(player.camBobPhase * 0.5) * 0.008 * player.camBobStrength;

  const targetFov = player.inWater ? 66 : player.sneaking ? 69 : (player.sprinting && horizSpeed > 3.5 ? 81 : 72);
  if (Math.abs(targetFov - player.currentFov) > 0.05) {
    player.currentFov += (targetFov - player.currentFov) * Math.min(1, dt * 9.5);
    camera.fov = player.currentFov;
    camera.updateProjectionMatrix();
  }

  player.swayX += (0 - player.swayX) * Math.min(1, dt * 12);
  player.swayY += (0 - player.swayY) * Math.min(1, dt * 12);

  camera.position.set(player.pos.x + Math.cos(player.yaw) * bobX, player.pos.y + player.eyeOffset + bobY - player.landDip, player.pos.z - Math.sin(player.yaw) * bobX);
  camera.rotation.set(player.pitch, player.yaw, bobRoll, 'YXZ');
}
