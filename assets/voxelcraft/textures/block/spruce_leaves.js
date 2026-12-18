import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 31;
export function samplePixel(x, y, rgb) {
  const n = hash2(x, y, 52);
  if (n > 0.78) return rgb(52, 102, 74);
  if (n > 0.35) return rgb(34, 72, 52);
  return rgb(18, 42, 30);
}
