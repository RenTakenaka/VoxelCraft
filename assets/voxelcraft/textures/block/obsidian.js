import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 44;
export function samplePixel(x, y, rgb) {
  const n = hash2(x, y, 76);
  if (n > 0.86) return rgb(74, 46, 118);
  if (n > 0.62) return rgb(38, 22, 62);
  return rgb(16, 10, 26);
}
