import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 16;
export function samplePixel(x, y, rgb) {
  const n = hash2(x, y, 18);
  if (n > 0.72) return rgb(255, 250, 204);
  if (n > 0.35) return rgb(238, 198, 96);
  return rgb(166, 122, 52);
}
