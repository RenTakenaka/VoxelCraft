import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 6;
export function samplePixel(x, y, rgb) {
  const stripe = ((x + Math.floor(hash2(x, y, 7) * 1.2)) % 3 === 0) ? -14 : 6;
  const n = hash2(x, y, 7) * 18;
  return rgb(98 + stripe + n, 68 + stripe * 0.8 + n * 0.7, 42 + stripe * 0.5 + n * 0.5);
}
