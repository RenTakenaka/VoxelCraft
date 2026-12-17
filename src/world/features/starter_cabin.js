import { WORLD_Y, WATER_LEVEL } from '../../core/constants.js';
import { BLOCK, BLOCK_DEFS } from '../../blocks/registry.js';
import { getBlock, setBlockRaw } from '../world.js';

export function buildStarterCabin(hx, hz) {
  let baseY = 0;
  for (let y = WORLD_Y - 1; y >= 1; y--) {
    if (BLOCK_DEFS[getBlock(hx, y, hz)].solid) { baseY = y + 1; break; }
  }
  if (baseY <= WATER_LEVEL) baseY = WATER_LEVEL + 1;

  for (let dx = -2; dx <= 2; dx++) {
    for (let dz = -2; dz <= 2; dz++) {
      setBlockRaw(hx + dx, baseY - 1, hz + dz, BLOCK.COBBLESTONE);
      for (let dy = 0; dy <= 5; dy++) setBlockRaw(hx + dx, baseY + dy, hz + dz, BLOCK.AIR);
    }
  }

  for (let dy = 0; dy <= 2; dy++) {
    for (let dx = -2; dx <= 2; dx++) {
      for (let dz = -2; dz <= 2; dz++) {
        if (Math.abs(dx) !== 2 && Math.abs(dz) !== 2) continue;
        const isCorner = Math.abs(dx) === 2 && Math.abs(dz) === 2;
        const isDoor = dz === 2 && dx === 0 && dy < 2;
        const isWindow = dy === 1 && ((Math.abs(dx) === 2 && dz === 0) || (dz === -2 && dx === 0));
        if (isDoor) continue;
        if (isWindow) setBlockRaw(hx + dx, baseY + dy, hz + dz, BLOCK.GLASS);
        else if (isCorner) setBlockRaw(hx + dx, baseY + dy, hz + dz, BLOCK.LOG);
        else setBlockRaw(hx + dx, baseY + dy, hz + dz, BLOCK.PLANKS);
      }
    }
  }

  for (let dx = -2; dx <= 2; dx++) {
    for (let dz = -2; dz <= 2; dz++) {
      setBlockRaw(hx + dx, baseY + 3, hz + dz, BLOCK.BRICK);
    }
  }
  setBlockRaw(hx, baseY + 2, hz, BLOCK.GLOWSTONE);
  setBlockRaw(hx - 1, baseY, hz + 3, BLOCK.TORCH);
  setBlockRaw(hx + 1, baseY, hz + 3, BLOCK.TORCH);
}
