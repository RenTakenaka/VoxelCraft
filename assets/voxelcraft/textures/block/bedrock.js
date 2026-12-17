import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 17;
export function samplePixel(x, y, rgb) {
  const n = hash2(x, y, 19);
  const v = n < 0.28 ? 32 : n < 0.65 ? 64 : 102;
  return rgb(v, v, v + 3);
}
