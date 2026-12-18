import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 27;
export function samplePixel(x, y, rgb) {
  const n = hash2(x, y, 47);
  const streak = ((x + y) % 3 === 0) ? 14 : 0;
  if (n > 0.78) return rgb(86 + streak, 168 + streak, 56);
  if (n > 0.35) return rgb(58 + streak, 132 + streak, 42);
  return rgb(36, 90, 26);
}
