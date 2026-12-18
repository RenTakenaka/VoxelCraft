import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 45;
export function samplePixel(x, y, rgb) {
  const frame = (x <= 1 || x >= 14 || y <= 1 || y >= 14 || y === 7 || x === 7 || x === 8);
  if (frame) return rgb(44, 48, 56);
  const core = (x >= 4 && x <= 11 && y >= 4 && y <= 11);
  if (core) return rgb(255, 232, 138);
  return rgb(242, 168, 58);
}
