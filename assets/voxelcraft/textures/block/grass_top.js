import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 0;
export function samplePixel(x, y, rgb) {
  const n = hash2(x, y, 1);
  return rgb(68 + n * 30, 148 + n * 44, 42 + n * 24);
}
