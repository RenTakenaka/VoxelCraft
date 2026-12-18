import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 42;
export function samplePixel(x, y, rgb) {
  if (x === 0 || y === 0 || x === 15 || y === 15) return rgb(76, 78, 82);
  const n = hash2(x, y, 74) * 24;
  const v = 108 + n;
  return rgb(v, v, v + 2);
}
