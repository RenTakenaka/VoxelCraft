import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 5;
export function samplePixel(x, y, rgb) {
  const d = Math.hypot(x - 7.5, y - 7.5);
  if (d > 6.6) return rgb(86, 58, 34);
  const ring = (Math.floor(d) % 2 === 0) ? 14 : -8;
  const n = hash2(x, y, 6) * 14;
  return rgb(166 + ring + n, 126 + ring + n * 0.8, 76 + ring * 0.6);
}
