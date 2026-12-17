// v7: Procedural snow cap texture for high mountain peaks (y >= 34)
export function drawSnowTile(x, y, hash2, rgb) {
  const n = hash2(x, y, 25);
  return rgb(226 + n * 24, 232 + n * 20, 242 + n * 12);
}
