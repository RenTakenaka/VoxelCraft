import { ATLAS_COLS, ATLAS_ROWS, LIGHT_MAX } from '../../../../src/core/constants.js';
import { TILE } from '../../../../src/blocks/registry.js';

export function getTorchTipOffset(facing) {
  if (facing === 'px') return [0.30, 0.78, 0.50];
  if (facing === 'nx') return [0.70, 0.78, 0.50];
  if (facing === 'pz') return [0.50, 0.78, 0.30];
  if (facing === 'nz') return [0.50, 0.78, 0.70];
  return [0.50, 0.68, 0.50];
}

export function pushTorchMesh(buf, x, y, z, facing = 'up') {
  const hw = 0.075;
  const h = 0.62;
  const tx = TILE.TORCH % ATLAS_COLS;
  const ty = Math.floor(TILE.TORCH / ATLAS_COLS);
  const eps = 0.0006;

  const u0 = (tx + 6 / 16) / ATLAS_COLS + eps;
  const u1 = (tx + 10 / 16) / ATLAS_COLS - eps;
  const v1 = 1 - ty / ATLAS_ROWS - eps;
  const v0 = 1 - (ty + 1) / ATLAS_ROWS + eps;
  const uvMap = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];

  const fu0 = (tx + 7 / 16) / ATLAS_COLS + eps;
  const fu1 = (tx + 9 / 16) / ATLAS_COLS - eps;
  const fv1 = 1 - (ty + 0.2 / 16) / ATLAS_ROWS - eps;
  const fv0 = 1 - (ty + 1.8 / 16) / ATLAS_ROWS + eps;
  const fUv = [[fu0, fv0], [fu1, fv0], [fu1, fv1], [fu0, fv1]];

  let tiltX = 0, tiltZ = 0, offX = 0.5, offY = 0.0, offZ = 0.5;
  const TILT = 0.42;
  if (facing === 'px') { tiltZ = -TILT; offX = 0.08; offY = 0.16; }
  else if (facing === 'nx') { tiltZ = TILT; offX = 0.92; offY = 0.16; }
  else if (facing === 'pz') { tiltX = TILT; offZ = 0.08; offY = 0.16; }
  else if (facing === 'nz') { tiltX = -TILT; offZ = 0.92; offY = 0.16; }

  const cx = Math.cos(tiltX), sx = Math.sin(tiltX);
  const cz = Math.cos(tiltZ), sz = Math.sin(tiltZ);
  const xform = (lx, ly, lz) => {
    const y1 = ly * cx - lz * sx;
    const z1 = ly * sx + lz * cx;
    const x2 = lx * cz - y1 * sz;
    const y2 = lx * sz + y1 * cz;
    return [x + offX + x2, y + offY + y2, z + offZ + z1];
  };

  const sides = [
    { n: [1,0,0],  c: [[hw,0,hw],[hw,0,-hw],[hw,h,-hw],[hw,h,hw]], uv: uvMap },
    { n: [-1,0,0], c: [[-hw,0,-hw],[-hw,0,hw],[-hw,h,hw],[-hw,h,-hw]], uv: uvMap },
    { n: [0,0,1],  c: [[-hw,0,hw],[hw,0,hw],[hw,h,hw],[-hw,h,hw]], uv: uvMap },
    { n: [0,0,-1], c: [[hw,0,-hw],[-hw,0,-hw],[-hw,h,-hw],[hw,h,-hw]], uv: uvMap },
    { n: [0,1,0],  c: [[-hw,h,hw],[hw,h,hw],[hw,h,-hw],[-hw,h,-hw]], uv: fUv },
  ];

  for (const f of sides) {
    const base = buf.pos.length / 3;
    for (let i = 0; i < 4; i++) {
      const p = xform(f.c[i][0], f.c[i][1], f.c[i][2]);
      buf.pos.push(p[0], p[1], p[2]);
      buf.norm.push(f.n[0], f.n[1], f.n[2]);
      buf.uv.push(f.uv[i][0], f.uv[i][1]);
      buf.sky.push(LIGHT_MAX);
      buf.block.push(LIGHT_MAX);
      buf.shade.push(1.0);
    }
    buf.idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }
}
