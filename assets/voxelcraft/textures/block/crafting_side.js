import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 40;
export function samplePixel(x, y, rgb) {
  if (y <= 2) return rgb(104, 68, 38);
  if (y >= 13) return rgb(124, 84, 46);
  const tool = (x >= 3 && x <= 5 && y >= 5 && y <= 10) || (x >= 10 && x <= 12 && y >= 5 && y <= 11);
  if (tool) return (y <= 7) ? rgb(162, 166, 174) : rgb(86, 56, 30);
  const n = hash2(x, y, 72) * 14;
  return rgb(164 + n, 120 + n * 0.7, 72 + n * 0.45);
}
