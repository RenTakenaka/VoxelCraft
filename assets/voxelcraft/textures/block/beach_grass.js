import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 29;
export function samplePixel(x, y, rgb) {
  if (y < 6) return null;
  const blade = ((x === 3 || x === 4) && y >= 9) || (x === 6 && y >= 7) || (x === 9 && y >= 6) || ((x === 12 || x === 13) && y >= 9);
  if (!blade) return null;
  const t = (15 - y) / 9;
  return rgb(124 + t * 44, 152 + t * 38, 66 + t * 18);
}
