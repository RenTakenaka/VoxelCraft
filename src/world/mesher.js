import { WORLD_Y, CHUNK_SIZE, CHUNKS_X, CHUNKS_Z, LIGHT_MAX } from '../core/constants.js';
import { BLOCK, BLOCK_DEFS, isLightEmitter } from '../blocks/registry.js';
import { getTileUV } from '../../assets/voxelcraft/textures/block/atlas.js';
import { CUBE_FACES } from '../../assets/voxelcraft/models/block/cube.js';
import { pushTorchMesh } from '../../assets/voxelcraft/models/block/torch.js';
import { getBlock, torchFacing } from './world.js';
import { getSkyLight, getBlockLight } from './lighting.js';

const chunkMeshes = new Map();

function makeBuf() {
  return { pos: [], norm: [], uv: [], sky: [], block: [], shade: [], idx: [] };
}

function vertexAO(s1, s2, c) {
  if (s1 && s2) return 0.62;
  const occ = s1 + s2 + c;
  return occ === 0 ? 1.0 : occ === 1 ? 0.87 : 0.74;
}

function cornerLight(x, y, z, face, corner, isEmitter) {
  if (isEmitter) return { sky: LIGHT_MAX, block: LIGHT_MAX, ao: 1.0 };
  const [nx, ny, nz] = face.dir;
  const bx = x + nx, by = y + ny, bz = z + nz;
  const sgnX = nx === 0 ? (corner[0] === 0 ? -1 : 1) : 0;
  const sgnY = ny === 0 ? (corner[1] === 0 ? -1 : 1) : 0;
  const sgnZ = nz === 0 ? (corner[2] === 0 ? -1 : 1) : 0;

  let s1, s2;
  if (nx !== 0) { s1 = [0, sgnY, 0]; s2 = [0, 0, sgnZ]; }
  else if (ny !== 0) { s1 = [sgnX, 0, 0]; s2 = [0, 0, sgnZ]; }
  else { s1 = [sgnX, 0, 0]; s2 = [0, sgnY, 0]; }

  const c1 = [bx + s1[0], by + s1[1], bz + s1[2]];
  const c2 = [bx + s2[0], by + s2[1], bz + s2[2]];
  const dg = [bx + s1[0] + s2[0], by + s1[1] + s2[1], bz + s1[2] + s2[2]];

  const s1Solid = BLOCK_DEFS[getBlock(...c1)].solid ? 1 : 0;
  const s2Solid = BLOCK_DEFS[getBlock(...c2)].solid ? 1 : 0;
  const dgSolid = BLOCK_DEFS[getBlock(...dg)].solid ? 1 : 0;
  const ao = vertexAO(s1Solid, s2Solid, dgSolid);

  let skySum = getSkyLight(bx, by, bz), blkSum = getBlockLight(bx, by, bz), count = 1;
  if (!s1Solid) { skySum += getSkyLight(...c1); blkSum += getBlockLight(...c1); count++; }
  if (!s2Solid) { skySum += getSkyLight(...c2); blkSum += getBlockLight(...c2); count++; }
  if (!(s1Solid && s2Solid) && !dgSolid) { skySum += getSkyLight(...dg); blkSum += getBlockLight(...dg); count++; }
  return { sky: skySum / count, block: blkSum / count, ao };
}

function pushFace(buf, x, y, z, face, tileIdx, isEmitter) {
  const base = buf.pos.length / 3;
  const [u0, v0, u1, v1] = getTileUV(tileIdx);
  const uvMap = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];
  const aoVals = [];
  for (let i = 0; i < 4; i++) {
    const c = face.corners[i];
    const lt = cornerLight(x, y, z, face, c, isEmitter);
    buf.pos.push(x + c[0], y + c[1], z + c[2]);
    buf.norm.push(face.dir[0], face.dir[1], face.dir[2]);
    buf.uv.push(uvMap[i][0], uvMap[i][1]);
    buf.sky.push(lt.sky);
    buf.block.push(lt.block);
    buf.shade.push(face.shade * lt.ao);
    aoVals.push(lt.ao);
  }
  if (aoVals[0] + aoVals[2] > aoVals[1] + aoVals[3]) {
    buf.idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
  } else {
    buf.idx.push(base + 1, base + 2, base + 3, base + 1, base + 3, base);
  }
}

function buildMesh(buf, mat) {
  if (buf.pos.length === 0) return null;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(buf.pos, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(buf.norm, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(buf.uv, 2));
  geo.setAttribute('aSky', new THREE.Float32BufferAttribute(buf.sky, 1));
  geo.setAttribute('aBlock', new THREE.Float32BufferAttribute(buf.block, 1));
  geo.setAttribute('aShade', new THREE.Float32BufferAttribute(buf.shade, 1));
  geo.setIndex(buf.idx);
  return new THREE.Mesh(geo, mat);
}

export function rebuildChunk(cx, cz, scene, materials) {
  const key = `${cx},${cz}`;
  const prev = chunkMeshes.get(key);
  if (prev) {
    ['solid', 'cutout', 'trans'].forEach(k => {
      if (prev[k]) { scene.remove(prev[k]); prev[k].geometry.dispose(); }
    });
  }

  const solid = makeBuf(), cutout = makeBuf(), trans = makeBuf();
  const x0 = cx * CHUNK_SIZE, z0 = cz * CHUNK_SIZE;
  for (let y = 0; y < WORLD_Y; y++) {
    for (let x = x0; x < x0 + CHUNK_SIZE; x++) {
      for (let z = z0; z < z0 + CHUNK_SIZE; z++) {
        const id = getBlock(x, y, z);
        if (id === BLOCK.AIR) continue;
        const def = BLOCK_DEFS[id];
        if (def.isTorch) {
          pushTorchMesh(solid, x, y, z, torchFacing.get(`${x},${y},${z}`) || 'up');
          continue;
        }
        const target = def.cutout ? cutout : def.transparent ? trans : solid;
        for (const face of CUBE_FACES) {
          const nid = getBlock(x + face.dir[0], y + face.dir[1], z + face.dir[2]);
          const nDef = BLOCK_DEFS[nid];
          const visible = id === BLOCK.WATER
            ? nid === BLOCK.AIR
            : def.transparent
              ? nid !== id && nDef.transparent
              : nDef.transparent;
          if (!visible) continue;
          const tile = def.tiles.all !== undefined ? def.tiles.all : def.tiles[face.type];
          pushFace(target, x, y, z, face, tile, isLightEmitter(id));
        }
      }
    }
  }

  const entry = {
    solid: buildMesh(solid, materials.solid),
    cutout: buildMesh(cutout, materials.cutout),
    trans: buildMesh(trans, materials.trans),
  };
  ['solid', 'cutout', 'trans'].forEach(k => { if (entry[k]) scene.add(entry[k]); });
  chunkMeshes.set(key, entry);
}

export function rebuildAllChunks(scene, materials) {
  for (let cx = 0; cx < CHUNKS_X; cx++) {
    for (let cz = 0; cz < CHUNKS_Z; cz++) {
      rebuildChunk(cx, cz, scene, materials);
    }
  }
}

export function rebuildChunksNear(x, z, radius, scene, materials) {
  const minCx = Math.max(0, Math.floor((x - radius) / CHUNK_SIZE));
  const maxCx = Math.min(CHUNKS_X - 1, Math.floor((x + radius) / CHUNK_SIZE));
  const minCz = Math.max(0, Math.floor((z - radius) / CHUNK_SIZE));
  const maxCz = Math.min(CHUNKS_Z - 1, Math.floor((z + radius) / CHUNK_SIZE));
  for (let cx = minCx; cx <= maxCx; cx++) {
    for (let cz = minCz; cz <= maxCz; cz++) {
      rebuildChunk(cx, cz, scene, materials);
    }
  }
}
