import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 35;
export function samplePixel(x, y, rgb) {
  const rim = (x === 0 || y === 0 || x === 15 || y === 15) ? -10 : 6;
  const n = hash2(x, y, 65) * 14;
  return rgb(218 + rim + n, 204 + rim + n * 0.9, 154 + rim * 0.8 + n * 0.6);
}
