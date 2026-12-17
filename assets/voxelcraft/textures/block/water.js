// v7.6: Strictly periodic 16x16 water wave (2π over 16 pixels) to eliminate ocean grid seams
export function drawWaterTile(x, y, rgb) {
  const tau = Math.PI * 2;
  const w = Math.sin((x / 16) * tau + (y / 16) * tau) * 5 + Math.cos((x / 16) * tau * 2 - (y / 16) * tau) * 2.5;
  return rgb(38 + w, 102 + w * 1.4, 210 + w * 1.6);
}
