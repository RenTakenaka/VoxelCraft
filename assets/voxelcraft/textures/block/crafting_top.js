import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 39;
export function samplePixel(x, y, rgb) {
  if (x === 0 || y === 0 || x === 15 || y === 15) return rgb(96, 62, 34);
  const gx = (x === 5 || x === 10);
  const gy = (y === 5 || y === 10);
  if (gx || gy) return rgb(82, 52, 28);
  const n = hash2(x, y, 71) * 16;
  return rgb(156 + n, 112 + n * 0.7, 64 + n * 0.45);
}
