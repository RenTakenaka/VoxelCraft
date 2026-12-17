import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 9;
export function samplePixel(x, y, rgb) {
  const mortar = ((x % 8 === 0 && y < 8) || ((x + 4) % 8 === 0 && y >= 8) || y % 8 === 0);
  if (mortar) return rgb(72, 72, 76);
  const cell = hash2(Math.floor(x / 8), Math.floor(y / 8), 10) * 32;
  const n = hash2(x, y, 11) * 18;
  const v = 104 + cell + n;
  return rgb(v, v, v + 3);
}
