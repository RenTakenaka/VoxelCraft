import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 43;
export function samplePixel(x, y, rgb) {
  if (x === 0 || y === 0 || x === 15 || y === 15) return rgb(72, 74, 78);
  if (x >= 2 && x <= 13 && y >= 2 && y <= 13 && (x === 2 || x === 13 || y === 2 || y === 13)) return rgb(86, 88, 92);
  const n = hash2(x, y, 75) * 18;
  const v = 98 + n;
  return rgb(v, v, v + 2);
}
