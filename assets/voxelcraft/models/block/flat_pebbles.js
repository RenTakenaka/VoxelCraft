// Flat ground decal quad model used by beach pebbles (no wind sway)
import { ATLAS_COLS, ATLAS_ROWS } from '../../../../src/core/constants.js';

export function pushFlatPebblesMesh(buf, x, y, z, tileIdx, skyLight, blockLight, yOffset = 0.035) {
  const tx = tileIdx % ATLAS_COLS;
  const ty = Math.floor(tileIdx / ATLAS_COLS);
  const eps = 0.0012;
  const u0 = tx / ATLAS_COLS + eps;
  const u1 = (tx + 1) / ATLAS_COLS - eps;
  const vTop = 1 - ty / ATLAS_ROWS - eps;
  const vMid = 1 - (ty + 0.49) / ATLAS_ROWS + eps; // keeps vUv.y <= 0.49 so vertex sway ignores it

  const yy = y + yOffset;
  const base = buf.pos.length / 3;
  const corners = [
    [x, yy, z + 1],
    [x + 1, yy, z + 1],
    [x + 1, yy, z],
    [x, yy, z],
  ];
  const uvs = [[u0, vMid], [u1, vMid], [u1, vTop], [u0, vTop]];
  for (let i = 0; i < 4; i++) {
    buf.pos.push(corners[i][0], corners[i][1], corners[i][2]);
    buf.norm.push(0, 1, 0);
    buf.uv.push(uvs[i][0], uvs[i][1]);
    buf.sky.push(skyLight);
    buf.block.push(blockLight);
    buf.shade.push(0.96);
  }
  buf.idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
}
