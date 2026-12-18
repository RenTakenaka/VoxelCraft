import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 26;
export function samplePixel(x, y, rgb) {
  const ring = (y % 3 === 0) ? -18 : 8;
  const grain = hash2(x, Math.floor(y / 2), 44) * 18;
  return rgb(146 + ring + grain, 114 + ring * 0.8 + grain * 0.7, 74 + ring * 0.5 + grain * 0.4);
}
