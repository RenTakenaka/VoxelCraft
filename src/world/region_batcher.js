// v7.10 / v7.13: 4x4 region batching for LOD 0, LOD 1 & LOD 2 meshes (8-16x fewer draw calls)
import { lodRegionKey } from '../core/constants.js';

export function createRegionBatcher(scene, lodMeshes, { solidMat, cutoutMat, transMat, lodMat }) {
  const lodRegionMeshes = new Map();
  const lodRegionChunks = new Map();
  const dirtyLodRegions = new Set();

  const lod0RegionMeshes = new Map();
  const lod0RegionChunks = new Map();
  const dirtyLod0Regions = new Set();

  function removeChunkFromLodRegion(cx, cz, key) {
    const rk = lodRegionKey(cx, cz);
    const set = lodRegionChunks.get(rk);
    if (set && set.delete(key)) {
      dirtyLodRegions.add(rk);
      if (set.size === 0) lodRegionChunks.delete(rk);
    }
  }

  function addChunkToLodRegion(cx, cz, key, raw) {
    const rk = lodRegionKey(cx, cz);
    let set = lodRegionChunks.get(rk);
    if (!set) { set = new Set(); lodRegionChunks.set(rk, set); }
    set.add(key);
    dirtyLodRegions.add(rk);
    lodMeshes.set(key, { level: raw.level, cx, cz, meshes: [], raw });
  }

  function rebuildLodRegionMesh(rk) {
    const prev = lodRegionMeshes.get(rk);
    if (prev) { scene.remove(prev); prev.geometry.dispose(); lodRegionMeshes.delete(rk); }
    const set = lodRegionChunks.get(rk);
    if (!set || set.size === 0) return;

    let totalVerts = 0, totalIdx = 0;
    for (const ck of set) {
      const entry = lodMeshes.get(ck);
      if (!entry?.raw) continue;
      totalVerts += entry.raw.pos.length / 3;
      totalIdx += entry.raw.idx.length;
    }
    if (totalIdx === 0) return;

    const pos = new Float32Array(totalVerts * 3);
    const col = new Float32Array(totalVerts * 3);
    const idx = new Uint32Array(totalIdx);
    let vOff = 0, iOff = 0;
    for (const ck of set) {
      const r = lodMeshes.get(ck)?.raw;
      if (!r) continue;
      pos.set(r.pos, vOff * 3);
      col.set(r.col, vOff * 3);
      for (let j = 0; j < r.idx.length; j++) idx[iOff + j] = r.idx[j] + vOff;
      vOff += r.pos.length / 3;
      iOff += r.idx.length;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.setIndex(new THREE.BufferAttribute(idx, 1));
    g.computeBoundingSphere();
    const m = new THREE.Mesh(g, lodMat);
    scene.add(m);
    lodRegionMeshes.set(rk, m);
  }

  function removeChunkFromLod0Region(cx, cz, key) {
    const rk = lodRegionKey(cx, cz);
    const set = lod0RegionChunks.get(rk);
    if (set && set.delete(key)) {
      dirtyLod0Regions.add(rk);
      if (set.size === 0) lod0RegionChunks.delete(rk);
    }
  }

  function addChunkToLod0Region(cx, cz, key, raw0) {
    const rk = lodRegionKey(cx, cz);
    let set = lod0RegionChunks.get(rk);
    if (!set) { set = new Set(); lod0RegionChunks.set(rk, set); }
    set.add(key);
    dirtyLod0Regions.add(rk);
    lodMeshes.set(key, { level: 0, cx, cz, meshes: [], raw0 });
  }

  function mergeLod0Layer(set, layer, mat) {
    let totalV = 0, totalI = 0;
    for (const ck of set) {
      const r = lodMeshes.get(ck)?.raw0?.[layer];
      if (!r) continue;
      totalV += r.vc;
      totalI += r.ic;
    }
    if (totalI === 0) return null;

    const pos = new Float32Array(totalV * 3);
    const norm = new Float32Array(totalV * 3);
    const uv = new Float32Array(totalV * 2);
    const sky = new Float32Array(totalV);
    const blk = new Float32Array(totalV);
    const shade = new Float32Array(totalV);
    const tile = new Float32Array(totalV * 4);
    const idx = new Uint32Array(totalI);
    let vOff = 0, iOff = 0;

    for (const ck of set) {
      const r = lodMeshes.get(ck)?.raw0?.[layer];
      if (!r) continue;
      pos.set(r.pos, vOff * 3);
      norm.set(r.norm, vOff * 3);
      uv.set(r.uv, vOff * 2);
      sky.set(r.sky, vOff);
      blk.set(r.blk, vOff);
      shade.set(r.shade, vOff);
      tile.set(r.tile, vOff * 4);
      for (let j = 0; j < r.idx.length; j++) idx[iOff + j] = r.idx[j] + vOff;
      vOff += r.vc;
      iOff += r.idx.length;
    }

    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(norm, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.setAttribute('aSky', new THREE.BufferAttribute(sky, 1));
    g.setAttribute('aBlock', new THREE.BufferAttribute(blk, 1));
    g.setAttribute('aShade', new THREE.BufferAttribute(shade, 1));
    g.setAttribute('aTileRect', new THREE.BufferAttribute(tile, 4));
    g.setIndex(new THREE.BufferAttribute(idx, 1));
    g.computeBoundingSphere();
    const m = new THREE.Mesh(g, mat);
    scene.add(m);
    return m;
  }

  function rebuildLod0RegionMesh(rk) {
    const prev = lod0RegionMeshes.get(rk);
    if (prev) {
      for (const m of prev) { scene.remove(m); m.geometry.dispose(); }
      lod0RegionMeshes.delete(rk);
    }
    const set = lod0RegionChunks.get(rk);
    if (!set || set.size === 0) return;
    const out = [];
    const ms = mergeLod0Layer(set, 'solid', solidMat); if (ms) out.push(ms);
    const mc = mergeLod0Layer(set, 'cutout', cutoutMat); if (mc) out.push(mc);
    const mt = mergeLod0Layer(set, 'trans', transMat); if (mt) out.push(mt);
    if (out.length > 0) lod0RegionMeshes.set(rk, out);
  }

  function disposeAll() {
    for (const m of lodRegionMeshes.values()) { scene.remove(m); m.geometry.dispose(); }
    lodRegionMeshes.clear();
    lodRegionChunks.clear();
    dirtyLodRegions.clear();
    for (const arr of lod0RegionMeshes.values()) {
      for (const m of arr) { scene.remove(m); m.geometry.dispose(); }
    }
    lod0RegionMeshes.clear();
    lod0RegionChunks.clear();
    dirtyLod0Regions.clear();
  }

  return {
    dirtyLodRegions,
    dirtyLod0Regions,
    addChunkToLodRegion,
    removeChunkFromLodRegion,
    rebuildLodRegionMesh,
    addChunkToLod0Region,
    removeChunkFromLod0Region,
    rebuildLod0RegionMesh,
    disposeAll,
  };
}
