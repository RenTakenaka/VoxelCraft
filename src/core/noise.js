export function hash2(x, y, s = 0) {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 1442695041);
  n = (n ^ (n >>> 13)) >>> 0;
  n = Math.imul(n, 1274126177) >>> 0;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

export function fade(t) {
  return t * t * (3 - 2 * t);
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function valueNoise2D(x, z, seed) {
  const xi = Math.floor(x);
  const zi = Math.floor(z);
  const xf = fade(x - xi);
  const zf = fade(z - zi);
  const v00 = hash2(xi, zi, seed);
  const v10 = hash2(xi + 1, zi, seed);
  const v01 = hash2(xi, zi + 1, seed);
  const v11 = hash2(xi + 1, zi + 1, seed);
  return lerp(lerp(v00, v10, xf), lerp(v01, v11, xf), zf);
}

export function fbm(x, z, seed) {
  let sum = 0;
  let amp = 0.55;
  let freq = 0.045;
  for (let i = 0; i < 4; i++) {
    sum += valueNoise2D(x * freq, z * freq, seed + i * 31) * amp;
    freq *= 2.02;
    amp *= 0.48;
  }
  return sum;
}
