import { WORLD_X, WORLD_Y, WORLD_Z, LIGHT_MAX } from '../core/constants.js';
import { BLOCK, isLightEmitter, lightPassesThrough } from '../blocks/registry.js';
import { vIndex, inBounds, getBlock } from './world.js';

export const skyLightMap = new Uint8Array(WORLD_X * WORLD_Y * WORLD_Z);
export const blockLightMap = new Uint8Array(WORLD_X * WORLD_Y * WORLD_Z);
export const torchPositions = [];

export function getSkyLight(x, y, z) {
  if (y >= WORLD_Y || !inBounds(x, y, z)) return LIGHT_MAX;
  return skyLightMap[vIndex(x, y, z)];
}

export function getBlockLight(x, y, z) {
  if (!inBounds(x, y, z)) return 0;
  return blockLightMap[vIndex(x, y, z)];
}

export function recomputeAllLighting() {
  skyLightMap.fill(0);
  blockLightMap.fill(0);
  torchPositions.length = 0;

  const skyQ = [];
  const blockQ = [];

  for (let x = 0; x < WORLD_X; x++) {
    for (let z = 0; z < WORLD_Z; z++) {
      let level = LIGHT_MAX;
      for (let y = WORLD_Y - 1; y >= 0; y--) {
        const id = getBlock(x, y, z);
        if (id === BLOCK.AIR || id === BLOCK.GLASS || id === BLOCK.TORCH) {
          skyLightMap[vIndex(x, y, z)] = level;
          if (level > 1) skyQ.push(x, y, z, level);
          if (id === BLOCK.TORCH) {
            blockLightMap[vIndex(x, y, z)] = LIGHT_MAX;
            blockQ.push(x, y, z, LIGHT_MAX);
            torchPositions.push({ x, y, z });
          }
        } else if (id === BLOCK.LEAVES || id === BLOCK.WATER) {
          level = Math.max(0, level - 2);
          skyLightMap[vIndex(x, y, z)] = level;
          if (level > 1) skyQ.push(x, y, z, level);
        } else {
          if (isLightEmitter(id)) {
            blockLightMap[vIndex(x, y, z)] = LIGHT_MAX;
            blockQ.push(x, y, z, LIGHT_MAX);
          }
          for (let yy = y - 1; yy >= 0; yy--) {
            const id2 = getBlock(x, yy, z);
            if (isLightEmitter(id2)) {
              blockLightMap[vIndex(x, yy, z)] = LIGHT_MAX;
              blockQ.push(x, yy, z, LIGHT_MAX);
              if (id2 === BLOCK.TORCH) torchPositions.push({ x, y: yy, z });
            }
          }
          break;
        }
      }
    }
  }

  const dirs = [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];

  const propagate = (queue, map) => {
    let head = 0;
    while (head < queue.length) {
      const x = queue[head++], y = queue[head++], z = queue[head++], lvl = queue[head++];
      const nextLvl = lvl - 1;
      if (nextLvl <= 0) continue;
      for (let d = 0; d < 6; d++) {
        const nx = x + dirs[d][0], ny = y + dirs[d][1], nz = z + dirs[d][2];
        if (!inBounds(nx, ny, nz) || !lightPassesThrough(getBlock(nx, ny, nz))) continue;
        const idx = vIndex(nx, ny, nz);
        if (map[idx] < nextLvl) {
          map[idx] = nextLvl;
          if (nextLvl > 1) queue.push(nx, ny, nz, nextLvl);
        }
      }
    }
  };

  propagate(skyQ, skyLightMap);
  propagate(blockQ, blockLightMap);
}
