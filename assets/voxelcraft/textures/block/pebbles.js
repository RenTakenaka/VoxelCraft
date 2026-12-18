import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 28;
export function samplePixel(x, y, rgb) {
  const p1 = x >= 2 && x <= 5 && y >= 3 && y <= 5;
  const p2 = x >= 10 && x <= 13 && y >= 2 && y <= 4;
  const p3 = x >= 6 && x <= 9 && y >= 9 && y <= 12;
  const p4 = x >= 2 && x <= 4 && y >= 11 && y <= 13;
  const shell = x >= 11 && x <= 13 && y >= 10 && y <= 12;
  if (shell) return (x === 12 && y === 11) ? rgb(246, 232, 224) : rgb(228, 206, 198);
  if (p1 || p3) { const n = hash2(x, y, 48) * 20; return rgb(138 + n, 134 + n, 128 + n); }
  if (p2 || p4) { const n = hash2(x, y, 49) * 18; return rgb(168 + n, 162 + n, 152 + n); }
  return null;
}
