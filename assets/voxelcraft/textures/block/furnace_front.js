import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 41;
export function samplePixel(x, y, rgb) {
  if (x === 0 || y === 0 || x === 15 || y === 15) return rgb(76, 78, 82);
  const topVent = (x >= 4 && x <= 11 && y >= 3 && y <= 5);
  const hearth = (x >= 4 && x <= 11 && y >= 8 && y <= 13);
  if (topVent) return rgb(34, 34, 38);
  if (hearth) {
  const glow = (y >= 11 && x >= 5 && x <= 10) ? 1 : 0;
  return glow ? rgb(238, 126, 34) : rgb(28, 26, 30);
  }
  const n = hash2(x, y, 73) * 20;
  const v = 112 + n;
  return rgb(v, v, v + 2);
}
