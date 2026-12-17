import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 14;
export function samplePixel(x, y, rgb) {
  const isOre = (x >= 3 && x <= 5 && y >= 3 && y <= 5) || (x >= 9 && x <= 12 && y >= 8 && y <= 11) || (x >= 4 && x <= 6 && y >= 11 && y <= 13);
  if (isOre && hash2(x, y, 16) > 0.2) return rgb(246, 206, 56);
  const v = 118 + hash2(x, y, 4) * 28;
  return rgb(v, v, v + 2);
}
