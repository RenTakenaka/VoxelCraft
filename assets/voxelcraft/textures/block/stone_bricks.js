import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 32;
export function samplePixel(x, y, rgb) {
  const row = Math.floor(y / 8);
  const mortY = (y % 8 === 0);
  const mortX = ((x + (row % 2) * 8) % 16 === 0);
  if (mortY || mortX) return rgb(78, 80, 84);
  const bevel = (y % 8 === 1 || (x + (row % 2) * 8) % 16 === 1) ? 14 : (y % 8 === 7 ? -12 : 0);
  const n = hash2(x, y, 60) * 16;
  const v = 122 + bevel + n;
  return rgb(v, v + 1, v + 3);
}
