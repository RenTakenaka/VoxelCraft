import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 1;
export function samplePixel(x, y, rgb) {
  const edge = 3 + Math.floor(hash2(x, 0, 3) * 3);
  if (y < edge) {
    const n = hash2(x, y, 1);
    return rgb(68 + n * 30, 146 + n * 44, 42 + n * 24);
  }
  const n = hash2(x, y, 2);
  return rgb(118 + n * 30, 78 + n * 22, 48 + n * 16);
}
