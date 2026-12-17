import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 8;
export function samplePixel(x, y, rgb) {
  const wave = Math.sin(x * 0.7 + y * 0.4) * 12;
  const n = hash2(x, y, 9) * 14;
  return rgb(38 + n, 118 + wave + n, 212 + wave * 0.8, 0.82);
}
