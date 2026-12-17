import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 10;
export function samplePixel(x, y, rgb) {
  if (y % 4 === 0) return rgb(110, 78, 42);
  const seam = (x === 0 && y < 8) || (x === 8 && y >= 8);
  if (seam) return rgb(110, 78, 42);
  const row = Math.floor(y / 4);
  const shift = (row % 2) * 12;
  const n = hash2(x, y, 12) * 16;
  return rgb(164 + shift + n, 124 + shift * 0.8 + n * 0.7, 72 + shift * 0.4 + n * 0.5);
}
