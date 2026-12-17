import { WORLD_X, WORLD_Y, WORLD_Z } from '../core/constants.js';
import { BLOCK } from '../blocks/registry.js';

export const voxels = new Uint8Array(WORLD_X * WORLD_Y * WORLD_Z);
export const torchFacing = new Map();

export function vIndex(x, y, z) {
  return x + WORLD_X * (z + WORLD_Z * y);
}

export function inBounds(x, y, z) {
  return x >= 0 && x < WORLD_X && y >= 0 && y < WORLD_Y && z >= 0 && z < WORLD_Z;
}

export function getBlock(x, y, z) {
  if (!inBounds(x, y, z)) return BLOCK.AIR;
  return voxels[vIndex(x, y, z)];
}

export function setBlockRaw(x, y, z, id) {
  if (!inBounds(x, y, z)) return;
  voxels[vIndex(x, y, z)] = id;
  if (id !== BLOCK.TORCH) torchFacing.delete(`${x},${y},${z}`);
}

export function clearWorld() {
  voxels.fill(BLOCK.AIR);
  torchFacing.clear();
}
