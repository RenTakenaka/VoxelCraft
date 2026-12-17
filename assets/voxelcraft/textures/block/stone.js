import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 3;
export function samplePixel(x, y, rgb) {
  const n = hash2(x, y, 4);
  const band = Math.sin((y + hash2(x, y, 41) * 1.5) * 0.9) * 8;
  const v = 118 + n * 28 + band;
  return rgb(v, v, v + 2);
}
