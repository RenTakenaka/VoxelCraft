import { PLAYER_RADIUS, PLAYER_HEIGHT } from '../core/constants.js';
import { BLOCK_DEFS } from '../blocks/registry.js';
import { getBlock } from '../world/world.js';

export function boxCollidesWorld(px, py, pz) {
  const minX = Math.floor(px - PLAYER_RADIUS), maxX = Math.floor(px + PLAYER_RADIUS);
  const minY = Math.floor(py), maxY = Math.floor(py + PLAYER_HEIGHT);
  const minZ = Math.floor(pz - PLAYER_RADIUS), maxZ = Math.floor(pz + PLAYER_RADIUS);
  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      for (let z = minZ; z <= maxZ; z++) {
        if (BLOCK_DEFS[getBlock(x, y, z)].solid) return true;
      }
    }
  }
  return false;
}

export function isSupportedAt(px, py, pz) {
  return boxCollidesWorld(px, py - 0.08, pz);
}

export function blockOverlapsPlayer(bx, by, bz, pos) {
  return (
    bx < pos.x + PLAYER_RADIUS && bx + 1 > pos.x - PLAYER_RADIUS &&
    by < pos.y + PLAYER_HEIGHT && by + 1 > pos.y &&
    bz < pos.z + PLAYER_RADIUS && bz + 1 > pos.z - PLAYER_RADIUS
  );
}
