// Crossed X-quad model used by tall grass, flowers, dead bush, cactus, and dune grass
import { ATLAS_COLS, ATLAS_ROWS } from '../../../../src/core/constants.js';

export function pushCrossFloraMesh(buf, x, y, z, tileIdx, skyLight, blockLight, heightScale = 0.92) {
  const tx = tileIdx % ATLAS_COLS;
  const ty = Math.floor(tileIdx / ATLAS_COLS);
  const eps = 0.0012;
  const u0 = tx / ATLAS_COLS + eps;
  const u1 = (tx + 1) / ATLAS_COLS - eps;
  const v1 = 1 - ty / ATLAS_ROWS - eps;
  const v0 = 1 - (ty + 1) / ATLAS_ROWS + eps;

  const p0 = 0.14, p1 = 0.86;
  const y0 = y, y1 = y + heightScale;
  const quads = [
    [[x + p0, y0, z + p0], [x + p1, y0, z + p1], [x + p1, y1, z + p1], [x + p0, y1, z + p0]],
    [[x + p0, y0, z + p1], [x + p1, y0, z + p0], [x + p1, y1, z + p0], [x + p0, y1, z + p1]],
  ];
  const uvs = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];

  for (const q of quads) {
    const base = buf.pos.length / 3;
    for (let i = 0; i < 4; i++) {
      buf.pos.push(q[i][0], q[i][1], q[i][2]);
      buf.norm.push(0, 1, 0);
      buf.uv.push(uvs[i][0], uvs[i][1]);
      buf.sky.push(skyLight);
      buf.block.push(blockLight);
      buf.shade.push(0.95);
    }
    buf.idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }
}
