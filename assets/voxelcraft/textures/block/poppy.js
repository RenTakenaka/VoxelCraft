import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 21;
export function samplePixel(x, y, rgb) {
  const stem = (x === 7 || x === 8) && y >= 8 && y <= 15;
  const leaf = (x === 6 && y >= 11 && y <= 12) || (x === 9 && y >= 12 && y <= 13);
  const petal = (x >= 5 && x <= 10 && y >= 3 && y <= 7) && !((x === 5 || x === 10) && (y === 3 || y === 7));
  const center = (x >= 7 && x <= 8 && y >= 5 && y <= 6);
  if (center) return rgb(34, 22, 22);
  if (petal) return (y <= 4 || x === 6 || x === 9) ? rgb(232, 36, 54) : rgb(188, 22, 36);
  if (leaf) return rgb(64, 138, 42);
  if (stem) return rgb(52, 118, 34);
  return null;
}
