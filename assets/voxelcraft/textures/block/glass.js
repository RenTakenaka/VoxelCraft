export const TILE_INDEX = 12;
export function samplePixel(x, y, rgb) {
  if (x === 0 || y === 0 || x === 15 || y === 15) return rgb(208, 240, 248, 0.92);
  const streak = (x + y === 6 || x + y === 7 || x + y === 18) && x > 2 && x < 13;
  if (streak) return rgb(235, 250, 255, 0.75);
  return rgb(186, 232, 248, 0.24);
}
