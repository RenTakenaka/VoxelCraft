import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 23;
export function samplePixel(x, y, rgb) {
  const twig = (y >= 11 && (x === 7 || x === 8))
  || (x === 6 && y >= 9 && y <= 12) || (x === 5 && y >= 7 && y <= 9) || (x === 4 && y >= 5 && y <= 7)
  || (x === 9 && y >= 8 && y <= 12) || (x === 10 && y >= 6 && y <= 8) || (x === 11 && y >= 4 && y <= 6)
  || (x === 8 && y >= 6 && y <= 10) || (x === 7 && y === 7) || (x === 12 && y === 9) || (x === 3 && y === 10);
  if (!twig) return null;
  const n = hash2(x, y, 36) * 20;
  return rgb(118 + n, 82 + n * 0.7, 46 + n * 0.4);
}
