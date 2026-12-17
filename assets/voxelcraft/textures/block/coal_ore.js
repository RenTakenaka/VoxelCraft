import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 13;
export function samplePixel(x, y, rgb) {
  const isOre = (x >= 3 && x <= 5 && y >= 4 && y <= 6) || (x >= 9 && x <= 12 && y >= 9 && y <= 12) || (x >= 10 && x <= 12 && y >= 3 && y <= 4) || (x >= 3 && x <= 5 && y >= 11 && y <= 12);
  if (isOre && hash2(x, y, 15) > 0.18) return rgb(28, 30, 34);
  const v = 118 + hash2(x, y, 4) * 28;
  return rgb(v, v, v + 2);
}
