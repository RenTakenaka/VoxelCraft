// v7.7: Unified multi-chunk BFS lighting (eliminates cross-chunk seams & ghost light)
import { CHUNK_SIZE, WORLD_Y, LIGHT_MAX, cKey, chunkCoord, localCoord, localIdx } from '../core/constants.js';
import { BLOCK, isLightEmitter, lightPassesThrough } from '../blocks/definitions.js';

export function recomputeLightingForChunks(chunks, chunkMap) {
  if (!chunks || chunks.length === 0) return;
  const active = new Map();
  for (const ch of chunks) {
    if (!ch) continue;
    const k = cKey(ch.cx, ch.cz);
    if (active.has(k)) continue;
    active.set(k, ch);
    ch.skyLight.fill(0);
    ch.blockLight.fill(0);
    ch.torches.length = 0;
  }

  const skyQ = [];
  const blkQ = [];

  for (const ch of active.values()) {
    const { voxels, skyLight, blockLight, torches, cx, cz } = ch;
    const x0 = cx * CHUNK_SIZE;
    const z0 = cz * CHUNK_SIZE;
    for (let lx = 0; lx < CHUNK_SIZE; lx++) {
      const wx = x0 + lx;
      for (let lz = 0; lz < CHUNK_SIZE; lz++) {
        const wz = z0 + lz;
        let lvl = LIGHT_MAX;
        for (let y = WORLD_Y - 1; y >= 0; y--) {
          const idx = localIdx(lx, y, lz);
          const id = voxels[idx];
          if (id === BLOCK.AIR || id === BLOCK.GLASS || id === BLOCK.TORCH) {
            skyLight[idx] = lvl;
            if (lvl > 1) skyQ.push(wx, y, wz, lvl);
            if (id === BLOCK.TORCH) {
              blockLight[idx] = LIGHT_MAX;
              blkQ.push(wx, y, wz, LIGHT_MAX);
              torches.push({ x: wx, y, z: wz });
            }
          } else if (id === BLOCK.LEAVES || id === BLOCK.WATER) {
            lvl = Math.max(0, lvl - 2);
            skyLight[idx] = lvl;
            if (lvl > 1) skyQ.push(wx, y, wz, lvl);
          } else {
            if (isLightEmitter(id)) {
              blockLight[idx] = LIGHT_MAX;
              blkQ.push(wx, y, wz, LIGHT_MAX);
            }
            for (let yy = y - 1; yy >= 0; yy--) {
              const i2 = localIdx(lx, yy, lz);
              const id2 = voxels[i2];
              if (isLightEmitter(id2)) {
                blockLight[i2] = LIGHT_MAX;
                blkQ.push(wx, yy, wz, LIGHT_MAX);
                if (id2 === BLOCK.TORCH) torches.push({ x: wx, y: yy, z: wz });
              }
            }
            break;
          }
        }
      }
    }
  }

  // Seed incoming light strictly from loaded chunks OUTSIDE the active recompute set
  // so stale border values can never reflect back as ghost light.
  for (const ch of active.values()) {
    const { voxels, skyLight, blockLight, cx, cz } = ch;
    const x0 = cx * CHUNK_SIZE;
    const z0 = cz * CHUNK_SIZE;
    const seedOuterEdge = (ncx, ncz, getEdge) => {
      const nk = cKey(ncx, ncz);
      if (active.has(nk)) return;
      const nc = chunkMap.get(nk);
      if (!nc) return;
      for (let y = 0; y < WORLD_Y; y++) {
        for (let t = 0; t < CHUNK_SIZE; t++) {
          const { lx, lz, nlx, nlz } = getEdge(t);
          const idx = localIdx(lx, y, lz);
          if (!lightPassesThrough(voxels[idx])) continue;
          const nIdx = localIdx(nlx, y, nlz);
          const nSky = nc.skyLight[nIdx] - 1;
          if (nSky > skyLight[idx]) {
            skyLight[idx] = nSky;
            if (nSky > 1) skyQ.push(x0 + lx, y, z0 + lz, nSky);
          }
          const nBlk = nc.blockLight[nIdx] - 1;
          if (nBlk > blockLight[idx]) {
            blockLight[idx] = nBlk;
            if (nBlk > 1) blkQ.push(x0 + lx, y, z0 + lz, nBlk);
          }
        }
      }
    };
    seedOuterEdge(cx - 1, cz, (t) => ({ lx: 0, lz: t, nlx: CHUNK_SIZE - 1, nlz: t }));
    seedOuterEdge(cx + 1, cz, (t) => ({ lx: CHUNK_SIZE - 1, lz: t, nlx: 0, nlz: t }));
    seedOuterEdge(cx, cz - 1, (t) => ({ lx: t, lz: 0, nlx: t, nlz: CHUNK_SIZE - 1 }));
    seedOuterEdge(cx, cz + 1, (t) => ({ lx: t, lz: CHUNK_SIZE - 1, nlx: t, nlz: 0 }));
  }

  // Single unified BFS across all active chunks so light propagates symmetrically across seams
  const dirs = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
  const flood = (q, isSky) => {
    let h = 0;
    while (h < q.length) {
      const x = q[h++], y = q[h++], z = q[h++], l = q[h++];
      const nl = l - 1;
      if (nl <= 0) continue;
      for (let d = 0; d < 6; d++) {
        const nx = x + dirs[d][0], ny = y + dirs[d][1], nz = z + dirs[d][2];
        if (ny < 0 || ny >= WORLD_Y) continue;
        const tc = active.get(cKey(chunkCoord(nx), chunkCoord(nz)));
        if (!tc) continue;
        const ni = localIdx(localCoord(nx), ny, localCoord(nz));
        if (!lightPassesThrough(tc.voxels[ni])) continue;
        const map = isSky ? tc.skyLight : tc.blockLight;
        if (map[ni] >= nl) continue;
        map[ni] = nl;
        if (nl > 1) q.push(nx, ny, nz, nl);
      }
    }
  };

  flood(skyQ, true);
  flood(blkQ, false);
}

export function computeChunkLighting(chunk, chunkMap) {
  recomputeLightingForChunks([chunk], chunkMap);
}
