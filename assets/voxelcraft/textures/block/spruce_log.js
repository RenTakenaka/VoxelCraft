import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 30;
export function samplePixel(x, y, rgb) {
  const stripe = (x % 4 === 0) ? -14 : (x % 4 === 2) ? 8 : 0;
  const n = hash2(x, Math.floor(y / 2), 51) * 16;
  return rgb(70 + stripe + n, 48 + stripe * 0.7 + n * 0.7, 30 + stripe * 0.5 + n * 0.45);
}
