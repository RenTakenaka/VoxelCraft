import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 34;
export function samplePixel(x, y, rgb) {
  const band = (y <= 2) ? 14 : (y === 3) ? -14 : (y === 10 || y === 11) ? -8 : 0;
  const n = hash2(x, y, 64) * 14;
  return rgb(208 + band + n, 192 + band + n * 0.9, 142 + band * 0.8 + n * 0.6);
}
