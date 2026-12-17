import { WATER_MAX_SPREAD } from '../core/constants.js';
import { BLOCK } from '../blocks/registry.js';
import { inBounds, getBlock } from './world.js';

const queue = [];
let timer = 0;

export function clearWaterQueue() {
  queue.length = 0;
}

export function enqueueWaterFlow(x, y, z, dist = 0) {
  if (dist <= WATER_MAX_SPREAD) queue.push({ x, y, z, dist });
}

export function stepWaterFlow(dt, setBlockFn) {
  if (queue.length === 0) return;
  timer += dt;
  if (timer < 0.14) return;
  timer = 0;

  const batch = queue.splice(0, 10);
  const nextWave = [];
  for (const { x, y, z, dist } of batch) {
    if (getBlock(x, y, z) !== BLOCK.WATER) continue;
    if (inBounds(x, y - 1, z) && getBlock(x, y - 1, z) === BLOCK.AIR) {
      setBlockFn(x, y - 1, z, BLOCK.WATER, false);
      nextWave.push({ x, y: y - 1, z, dist: 0 });
      continue;
    }
    if (dist < WATER_MAX_SPREAD) {
      for (const [dx, dz] of [[1,0],[-1,0],[0,1],[0,-1]]) {
        const nx = x + dx, nz = z + dz;
        if (inBounds(nx, y, nz) && getBlock(nx, y, nz) === BLOCK.AIR) {
          setBlockFn(nx, y, nz, BLOCK.WATER, false);
          nextWave.push({ x: nx, y, z: nz, dist: dist + 1 });
        }
      }
    }
  }
  for (const n of nextWave) queue.push(n);
}
