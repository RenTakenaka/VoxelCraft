import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 36;
export function samplePixel(x, y, rgb) {
  const seam = (y % 4 === 0) || (x === ((Math.floor(y / 4) * 5 + 3) % 16));
  if (seam) return rgb(62, 42, 24);
  const grain = hash2(Math.floor(x / 2), y, 66) * 18;
  return rgb(104 + grain, 72 + grain * 0.72, 42 + grain * 0.45);
}
