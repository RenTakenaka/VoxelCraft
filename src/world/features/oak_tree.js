import { hash2 } from '../../core/noise.js';
import { BLOCK } from '../../blocks/registry.js';
import { inBounds, getBlock, setBlockRaw } from '../world.js';

export function placeOakTree(tx, ty, tz, seed) {
  const trunkH = 4 + Math.floor(hash2(tx, tz, seed + 99) * 2);
  for (let i = 0; i < trunkH; i++) {
    setBlockRaw(tx, ty + i, tz, BLOCK.LOG);
  }
  const top = ty + trunkH;
  for (let dy = -2; dy <= 1; dy++) {
    const r = dy >= 0 ? 1 : 2;
    for (let dx = -r; dx <= r; dx++) {
      for (let dz = -r; dz <= r; dz++) {
        if (Math.abs(dx) === r && Math.abs(dz) === r && dy > -2 && hash2(tx + dx, tz + dz, seed + dy) > 0.4) {
          continue;
        }
        const lx = tx + dx, ly = top + dy, lz = tz + dz;
        if (inBounds(lx, ly, lz) && getBlock(lx, ly, lz) === BLOCK.AIR) {
          setBlockRaw(lx, ly, lz, BLOCK.LEAVES);
        }
      }
    }
  }
}
