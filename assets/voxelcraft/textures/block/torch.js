import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 18;
export function samplePixel(x, y, rgb) {
  if (x < 6 || x > 9) return null;
  if (y <= 1) return (x === 7 || x === 8) ? rgb(255, 248, 196) : rgb(255, 214, 88);
  if (y === 2) return (x === 7 || x === 8) ? rgb(255, 224, 96) : rgb(246, 166, 48);
  if (y === 3) return (x === 7 || x === 8) ? rgb(244, 152, 42) : rgb(212, 98, 28);
  if (y === 4) return rgb(78, 52, 30);
  const edge = (x === 6 || x === 9) ? -14 : 8;
  const n = hash2(x, y, 22) * 14;
  return rgb(130 + edge + n, 92 + edge * 0.75 + n * 0.7, 52 + edge * 0.5 + n * 0.45);
}
