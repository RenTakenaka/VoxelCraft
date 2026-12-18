import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 37;
export function samplePixel(x, y, rgb) {
  const seam = (y % 4 === 0) || (x === ((Math.floor(y / 4) * 7 + 2) % 16));
  if (seam) return rgb(138, 106, 62);
  const grain = hash2(Math.floor(x / 2), y, 67) * 18;
  return rgb(198 + grain, 162 + grain * 0.8, 106 + grain * 0.55);
}
