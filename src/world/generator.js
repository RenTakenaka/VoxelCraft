import { WORLD_X, WORLD_Y, WORLD_Z, WATER_LEVEL } from '../core/constants.js';
import { hash2, fbm } from '../core/noise.js';
import { BLOCK } from '../blocks/registry.js';
import { clearWorld, setBlockRaw } from './world.js';
import { placeOakTree } from './features/oak_tree.js';
import { buildStarterCabin } from './features/starter_cabin.js';

export function generateWorld(seed) {
  clearWorld();
  const heights = new Int32Array(WORLD_X * WORLD_Z);

  for (let x = 0; x < WORLD_X; x++) {
    for (let z = 0; z < WORLD_Z; z++) {
      const h = Math.max(4, Math.min(WORLD_Y - 10, Math.floor(5 + fbm(x, z, seed) * 13)));
      heights[x + z * WORLD_X] = h;

      for (let y = 0; y <= h; y++) {
        if (y === 0) setBlockRaw(x, y, z, BLOCK.BEDROCK);
        else if (y === h) setBlockRaw(x, y, z, h <= WATER_LEVEL + 1 ? BLOCK.SAND : BLOCK.GRASS);
        else if (y >= h - 3) setBlockRaw(x, y, z, h <= WATER_LEVEL + 1 ? BLOCK.SAND : BLOCK.DIRT);
        else {
          const ore = hash2(x * 7 + y * 13, z * 11 + y * 5, seed + 55);
          if (y <= 5 && ore > 0.965) setBlockRaw(x, y, z, BLOCK.DIAMOND_ORE);
          else if (y <= 8 && ore > 0.95) setBlockRaw(x, y, z, BLOCK.GOLD_ORE);
          else if (ore > 0.925) setBlockRaw(x, y, z, BLOCK.COAL_ORE);
          else setBlockRaw(x, y, z, BLOCK.STONE);
        }
      }
      for (let y = h + 1; y <= WATER_LEVEL; y++) setBlockRaw(x, y, z, BLOCK.WATER);
    }
  }

  for (let x = 3; x < WORLD_X - 3; x++) {
    for (let z = 3; z < WORLD_Z - 3; z++) {
      const h = heights[x + z * WORLD_X];
      if (h > WATER_LEVEL + 1 && hash2(x, z, seed + 777) > 0.968) {
        if (Math.hypot(x - WORLD_X / 2, z - WORLD_Z / 2) > 4.5) {
          placeOakTree(x, h + 1, z, seed);
        }
      }
    }
  }

  buildStarterCabin(Math.floor(WORLD_X / 2) + 4, Math.floor(WORLD_Z / 2) - 4);
}
