import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 4;
export function samplePixel(x, y, rgb) {
  const n = hash2(x, y, 5);
  return rgb(214 + n * 26, 200 + n * 24, 146 + n * 26);
}
