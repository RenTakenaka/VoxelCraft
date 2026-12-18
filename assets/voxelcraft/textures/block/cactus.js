import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 24;
export function samplePixel(x, y, rgb) {
  if (x < 3 || x > 12) return null;
  const isSpine = (x === 3 || x === 12) && (y % 4 === 1);
  if (isSpine) return rgb(214, 224, 176);
  const ridge = (x === 5 || x === 6 || x === 9 || x === 10);
  const n = hash2(x, y, 39) * 14;
  if (ridge) return rgb(64 + n, 134 + n, 52 + n * 0.5);
  return rgb(38 + n, 98 + n, 36 + n * 0.4);
}
