import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 19;
export function samplePixel(x, y, rgb) {
  const n = hash2(x, y, 25);
  return rgb(226 + n * 24, 232 + n * 20, 242 + n * 12);
}
export function drawSnowTile(x, y, h2, rgb) {
  const n = h2(x, y, 25);
  return rgb(226 + n * 24, 232 + n * 20, 242 + n * 12);
}
