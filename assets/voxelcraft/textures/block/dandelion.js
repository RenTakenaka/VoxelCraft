import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 22;
export function samplePixel(x, y, rgb) {
  const stem = (x === 7 || x === 8) && y >= 9 && y <= 15;
  const leaf = (x === 6 && y >= 12 && y <= 13) || (x === 9 && y >= 11 && y <= 12);
  const head = (x >= 5 && x <= 10 && y >= 5 && y <= 8) && !((x === 5 || x === 10) && y === 5);
  if (head) return (y <= 6 && x >= 6 && x <= 9) ? rgb(255, 232, 72) : rgb(228, 184, 24);
  if (leaf) return rgb(68, 144, 44);
  if (stem) return rgb(56, 124, 36);
  return null;
}
