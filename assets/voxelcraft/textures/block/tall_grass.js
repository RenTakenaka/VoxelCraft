import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 20;
export function samplePixel(x, y, rgb) {
  if (y < 4) return null;
  const blade = ((x === 2 || x === 3) && y >= 7) || (x === 5 && y >= 5) || ((x === 7 || x === 8) && y >= 4)
  || (x === 10 && y >= 6) || ((x === 12 || x === 13) && y >= 8)
  || (y >= 11 && x >= 1 && x <= 14 && hash2(x, y, 31) > 0.25);
  if (!blade) return null;
  const t = (15 - y) / 11;
  const n = hash2(x, y, 32) * 18;
  return rgb(48 + t * 44 + n * 0.6, 112 + t * 62 + n, 30 + t * 22);
}
