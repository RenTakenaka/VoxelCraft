import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 11;
export function samplePixel(x, y, rgb) {
  const row = Math.floor(y / 4);
  const offset = (row % 2) * 4;
  if (y % 4 === 0 || (x + offset) % 8 === 0) return rgb(206, 198, 186);
  const n = hash2(x, y, 13) * 20;
  const vary = hash2(Math.floor((x + offset) / 8), row, 14) * 26;
  return rgb(146 + vary + n, 64 + vary * 0.3 + n * 0.4, 52 + vary * 0.25 + n * 0.3);
}
