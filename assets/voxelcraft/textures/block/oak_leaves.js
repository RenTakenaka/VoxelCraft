import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 7;
export function samplePixel(x, y, rgb) {
  const n = hash2(x, y, 8);
  if (n < 0.2) return null;
  return rgb(42 + n * 34, 108 + n * 54, 34 + n * 26);
}
