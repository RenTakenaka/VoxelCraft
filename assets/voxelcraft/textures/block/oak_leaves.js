// v7.14: Fast-graphics opaque oak leaves (deep shaded green interior restores GPU early-Z culling)
export function drawOakLeavesTile(x, y, hash2, rgb) {
  const n = hash2(x, y, 8);
  if (n < 0.2) return rgb(22, 54, 18);
  return rgb(42 + n * 34, 108 + n * 54, 34 + n * 26);
}
