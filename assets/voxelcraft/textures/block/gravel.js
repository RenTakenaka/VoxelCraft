import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 25;
export function samplePixel(x, y, rgb) {
  const n = hash2(x, y, 41);
  const cell = hash2(Math.floor(x / 2), Math.floor(y / 2), 42);
  const v = n > 0.78 ? 168 : n > 0.5 ? 142 : n > 0.25 ? 118 : 96;
  const warm = cell > 0.55 ? 8 : -4;
  return rgb(v + warm, v + warm * 0.6, v - 2);
}
