import { ATLAS_COLS, ATLAS_ROWS } from '../core/constants.js';
import { BLOCK, BLOCK_DEFS, TILE } from '../blocks/registry.js';
import { atlasTexture } from '../../assets/voxelcraft/textures/block/atlas.js';

export function createHeldItem(camera) {
  const heldGeo = new THREE.BoxGeometry(0.32, 0.32, 0.32);
  const heldMat = new THREE.MeshLambertMaterial({ map: atlasTexture });
  const heldMesh = new THREE.Mesh(heldGeo, heldMat);
  camera.add(heldMesh);

  const torchGeo = new THREE.BoxGeometry(0.095, 0.42, 0.095);
  const uv = torchGeo.attributes.uv;
  const tx = TILE.TORCH % ATLAS_COLS, ty = Math.floor(TILE.TORCH / ATLAS_COLS), eps = 0.0005;
  const su0 = (tx + 6 / 16) / ATLAS_COLS + eps, su1 = (tx + 10 / 16) / ATLAS_COLS - eps;
  const sv1 = 1 - ty / ATLAS_ROWS - eps, sv0 = 1 - (ty + 1) / ATLAS_ROWS + eps;
  const fu0 = (tx + 7 / 16) / ATLAS_COLS + eps, fu1 = (tx + 9 / 16) / ATLAS_COLS - eps;
  const fv1 = 1 - (ty + 0.15 / 16) / ATLAS_ROWS - eps, fv0 = 1 - (ty + 1.85 / 16) / ATLAS_ROWS + eps;
  const bv1 = 1 - (ty + 13 / 16) / ATLAS_ROWS - eps, bv0 = 1 - (ty + 15.5 / 16) / ATLAS_ROWS + eps;

  for (let f = 0; f < 6; f++) {
    const i = f * 4;
    if (f === 2) { uv.setXY(i, fu0, fv1); uv.setXY(i+1, fu1, fv1); uv.setXY(i+2, fu0, fv0); uv.setXY(i+3, fu1, fv0); }
    else if (f === 3) { uv.setXY(i, fu0, bv1); uv.setXY(i+1, fu1, bv1); uv.setXY(i+2, fu0, bv0); uv.setXY(i+3, fu1, bv0); }
    else { uv.setXY(i, su0, sv1); uv.setXY(i+1, su1, sv1); uv.setXY(i+2, su0, sv0); uv.setXY(i+3, su1, sv0); }
  }
  uv.needsUpdate = true;
  const heldTorchMat = new THREE.MeshBasicMaterial({ map: atlasTexture });
  const heldTorchMesh = new THREE.Mesh(torchGeo, heldTorchMat);
  heldTorchMesh.visible = false;
  camera.add(heldTorchMesh);

  let swingTimer = 0;
  return {
    triggerSwing() { swingTimer = 0.24; },
    setBlock(blockId) {
      const def = BLOCK_DEFS[blockId];
      if (!def || !def.tiles) return;
      const uvAttr = heldGeo.attributes.uv;
      const faces = [
        def.tiles.all ?? def.tiles.side, def.tiles.all ?? def.tiles.side,
        def.tiles.all ?? def.tiles.top,  def.tiles.all ?? def.tiles.bottom,
        def.tiles.all ?? def.tiles.side, def.tiles.all ?? def.tiles.side,
      ];
      for (let f = 0; f < 6; f++) {
        const fx = faces[f] % ATLAS_COLS, fy = Math.floor(faces[f] / ATLAS_COLS), p = 0.002;
        const u0 = fx / ATLAS_COLS + p, u1 = (fx + 1) / ATLAS_COLS - p;
        const v1 = 1 - fy / ATLAS_ROWS - p, v0 = 1 - (fy + 1) / ATLAS_ROWS + p;
        const i = f * 4;
        uvAttr.setXY(i, u0, v1); uvAttr.setXY(i+1, u1, v1); uvAttr.setXY(i+2, u0, v0); uvAttr.setXY(i+3, u1, v0);
      }
      uvAttr.needsUpdate = true;
      heldMat.transparent = Boolean(def.transparent);
      heldMat.opacity = blockId === BLOCK.WATER ? 0.78 : blockId === BLOCK.GLASS ? 0.65 : 1;
      heldMat.alphaTest = def.cutout ? 0.45 : 0;
      heldMat.emissive.setHex(blockId === BLOCK.GLOWSTONE ? 0x3b2a0a : 0x000000);
      heldMat.needsUpdate = true;
    },
    updateLighting(blockId, localLight, localBlock, localSky, tint) {
      const b = 0.14 + 0.86 * Math.pow(localLight / 10, 1.25);
      if (blockId === BLOCK.GLOWSTONE) {
        const gb = 0.62 + 0.24 * (localLight / 10);
        heldMat.color.setRGB(gb, gb * 0.93, gb * 0.78);
      } else if (blockId === BLOCK.TORCH) {
        const tb = 0.78 + 0.22 * (localLight / 10);
        heldTorchMat.color.setRGB(tb, tb * 0.95, tb * 0.88);
      } else if (localBlock > localSky) {
        heldMat.color.setRGB(b, b * 0.88, b * 0.68);
      } else {
        heldMat.color.setRGB(b * tint.r, b * tint.g, b * tint.b);
      }
    },
    animate(dt, visible, isTorch, player) {
      if (!visible) { heldMesh.visible = false; heldTorchMesh.visible = false; return; }
      heldMesh.visible = !isTorch;
      heldTorchMesh.visible = isTorch;
      const hBobX = Math.cos(player.camBobPhase * 0.5) * 0.036 * player.camBobStrength;
      const hBobY = -Math.abs(Math.sin(player.camBobPhase)) * 0.032 * player.camBobStrength;
      let swingAngle = 0, swingPush = 0;
      if (swingTimer > 0) {
        swingTimer = Math.max(0, swingTimer - dt);
        const p = Math.sin((swingTimer / 0.24) * Math.PI);
        swingAngle = p * 0.95; swingPush = p * 0.14;
      }
      if (isTorch) {
        heldTorchMesh.position.set(0.42 + hBobX + player.swayX, -0.34 + hBobY + player.swayY - swingPush * 0.35 - player.landDip * 0.25, -0.60 - swingPush);
        heldTorchMesh.rotation.set(0.08 - swingAngle * 0.75, -0.28 + player.swayX * 1.4, 0.12 + swingAngle * 0.2);
      } else {
        heldMesh.position.set(0.46 + hBobX + player.swayX, -0.4 + hBobY + player.swayY - swingPush * 0.4 - player.landDip * 0.25, -0.68 - swingPush);
        heldMesh.rotation.set(0.25 - swingAngle, -0.62 + player.swayX * 1.4, 0.08 + swingAngle * 0.25);
      }
    },
  };
}
