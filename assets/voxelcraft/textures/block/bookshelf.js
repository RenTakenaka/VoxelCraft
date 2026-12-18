import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 38;
export function samplePixel(x, y, rgb) {
  if (y <= 1 || y >= 14 || y === 7 || y === 8) {
  const n = hash2(x, y, 68) * 14;
  return rgb(146 + n, 108 + n * 0.7, 64 + n * 0.45);
  }
  if (x === 0 || x === 15) return rgb(118, 84, 48);
  const slot = Math.floor((x - 1) / 2);
  const shelf = y < 7 ? 0 : 1;
  const pick = hash2(slot, shelf, 69);
  const shade = (x % 2 === 1) ? 14 : -10;
  if (y === 2 && hash2(slot, shelf, 70) > 0.65) return rgb(42, 30, 22);
  if (pick < 0.25) return rgb(168 + shade, 48 + shade * 0.3, 44);
  if (pick < 0.50) return rgb(52, 92 + shade, 152 + shade);
  if (pick < 0.75) return rgb(58, 128 + shade, 64);
  return rgb(198 + shade, 164 + shade * 0.6, 86);
}
