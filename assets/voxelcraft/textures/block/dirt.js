import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 2;
export function samplePixel(x, y, rgb) {
  const n = hash2(x, y, 2);
  const speck = hash2(x, y, 20) > 0.9 ? 18 : 0;
  return rgb(118 + n * 30 + speck, 78 + n * 22 + speck * 0.8, 48 + n * 16 + speck * 0.5);
}
