// v7.1: LOD 1 (4x4 merged columns with culled cliffs & seamless water) and LOD 2 (coarse heightmap)
import { CHUNK_SIZE } from '../core/constants.js';
import { sampleBiome, biomeColAt } from './biome.js';

export function buildLOD1Arrays(cx, cz, worldSeed) {
  const pos = [], col = [], idx = [];
  const x0 = cx * CHUNK_SIZE, z0 = cz * CHUNK_SIZE, step = 4;

  const pushQ = (a, b, c, d, color, shade) => {
    const base = pos.length / 3;
    pos.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2], d[0], d[1], d[2]);
    const r = color[0] * shade, g = color[1] * shade, bl = color[2] * shade;
    for (let i = 0; i < 4; i++) col.push(r, g, bl);
    idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
  };

  const sampleCell = (wx, wz) => {
    const info = sampleBiome(wx + 2, wz + 2, worldSeed);
    return biomeColAt(wx + 2, wz + 2, info.height, worldSeed);
  };

  for (let lx = 0; lx < CHUNK_SIZE; lx += step) {
    for (let lz = 0; lz < CHUNK_SIZE; lz += step) {
      const wx = x0 + lx, wz = z0 + lz;
      const s = sampleCell(wx, wz);
      const yTop = s.y;
      pushQ([wx, yTop, wz + step], [wx + step, yTop, wz + step], [wx + step, yTop, wz], [wx, yTop, wz], s.col, 1.0);
      if (s.isWater) continue;
      const sideCol = [0.46, 0.42, 0.36];
      const nS = sampleCell(wx, wz + step);
      if (nS.y < yTop) pushQ([wx, nS.y, wz + step], [wx + step, nS.y, wz + step], [wx + step, yTop, wz + step], [wx, yTop, wz + step], sideCol, 0.85);
      const nN = sampleCell(wx, wz - step);
      if (nN.y < yTop) pushQ([wx + step, nN.y, wz], [wx, nN.y, wz], [wx, yTop, wz], [wx + step, yTop, wz], sideCol, 0.72);
      const nE = sampleCell(wx + step, wz);
      if (nE.y < yTop) pushQ([wx + step, nE.y, wz + step], [wx + step, nE.y, wz], [wx + step, yTop, wz], [wx + step, yTop, wz + step], sideCol, 0.80);
      const nW = sampleCell(wx - step, wz);
      if (nW.y < yTop) pushQ([wx, nW.y, wz], [wx, nW.y, wz + step], [wx, yTop, wz + step], [wx, yTop, wz], sideCol, 0.74);
    }
  }

  return {
    level: 1,
    pos: new Float32Array(pos),
    col: new Float32Array(col),
    idx: new Uint32Array(idx),
  };
}

export function buildLOD2Arrays(cx, cz, worldSeed) {
  const seg = 4, step = CHUNK_SIZE / seg, x0 = cx * CHUNK_SIZE, z0 = cz * CHUNK_SIZE;
  const pos = [], col = [], idx = [];

  for (let gz = 0; gz <= seg; gz++) {
    for (let gx = 0; gx <= seg; gx++) {
      const wx = x0 + gx * step, wz = z0 + gz * step;
      const info = sampleBiome(wx, wz, worldSeed);
      const s = biomeColAt(wx, wz, info.height, worldSeed);
      pos.push(wx, s.y, wz);
      col.push(s.col[0], s.col[1], s.col[2]);
    }
  }
  for (let gz = 0; gz < seg; gz++) {
    for (let gx = 0; gx < seg; gx++) {
      const a = gz * (seg + 1) + gx, b = a + 1, c = a + seg + 1, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
  }

  return {
    level: 2,
    pos: new Float32Array(pos),
    col: new Float32Array(col),
    idx: new Uint32Array(idx),
  };
}
