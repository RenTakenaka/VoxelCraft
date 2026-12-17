import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 15;
export function samplePixel(x, y, rgb) {
  const isOre = (x >= 3 && x <= 5 && y >= 5 && y <= 7) || (x >= 10 && x <= 12 && y >= 4 && y <= 6) || (x >= 8 && x <= 11 && y >= 11 && y <= 13);
  if (isOre && hash2(x, y, 17) > 0.22) return rgb(76, 224, 240);
  const v = 118 + hash2(x, y, 4) * 28;
  return rgb(v, v, v + 2);
}
