import { hash2 } from '../../../../src/core/noise.js';
export const TILE_INDEX = 33;
export function samplePixel(x, y, rgb) {
  const cx = (x + (Math.floor(y / 4) % 2) * 3) % 8;
  const cy = y % 4;
  const gap = (cx === 0 || cy === 0);
  const moss = hash2(x, y, 61) > (gap ? 0.25 : 0.62);
  if (moss) {
  const g = 104 + hash2(x, y, 62) * 42;
  return rgb(56 + g * 0.2, g, 42 + g * 0.15);
  }
  if (gap) return rgb(64, 66, 68);
  const v = 108 + hash2(x, y, 63) * 34;
  return rgb(v, v, v + 2);
}
