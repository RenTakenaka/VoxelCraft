import { TILE_PX, ATLAS_COLS } from '../core/constants.js';
import { BLOCK_DEFS, TILE } from '../blocks/registry.js';
import { atlasCanvas } from '../../assets/voxelcraft/textures/block/atlas.js';

export function renderBlockIcon(blockId, canvas) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  const def = BLOCK_DEFS[blockId];
  if (!def || !def.tiles) return;

  if (def.isTorch) {
    ctx.imageSmoothingEnabled = false;
    const sx = (TILE.TORCH % ATLAS_COLS) * TILE_PX;
    const sy = Math.floor(TILE.TORCH / ATLAS_COLS) * TILE_PX;
    ctx.drawImage(atlasCanvas, sx, sy, TILE_PX, TILE_PX, w * 0.08, h * 0.06, w * 0.84, h * 0.88);
    return;
  }

  const topTile = def.tiles.all ?? def.tiles.top;
  const sideTile = def.tiles.all ?? def.tiles.side;
  const drawFace = (tileIdx, pts, shade) => {
    const sx = (tileIdx % ATLAS_COLS) * TILE_PX, sy = Math.floor(tileIdx / ATLAS_COLS) * TILE_PX;
    const tmp = document.createElement('canvas');
    tmp.width = TILE_PX; tmp.height = TILE_PX;
    tmp.getContext('2d').drawImage(atlasCanvas, sx, sy, TILE_PX, TILE_PX, 0, 0, TILE_PX, TILE_PX);
    ctx.save(); ctx.imageSmoothingEnabled = false; ctx.beginPath();
    ctx.moveTo(...pts[0]); ctx.lineTo(...pts[1]); ctx.lineTo(...pts[2]); ctx.lineTo(...pts[3]);
    ctx.closePath(); ctx.clip();
    const [x0, y0] = pts[0], [x1, y1] = pts[1], [x3, y3] = pts[3];
    ctx.transform((x1 - x0) / TILE_PX, (y1 - y0) / TILE_PX, (x3 - x0) / TILE_PX, (y3 - y0) / TILE_PX, x0, y0);
    ctx.drawImage(tmp, 0, 0);
    if (shade < 1) { ctx.fillStyle = `rgba(0,0,0,${1 - shade})`; ctx.fillRect(0, 0, TILE_PX, TILE_PX); }
    ctx.restore();
  };

  const cx = w * 0.5, cy = h * 0.5, r = w * 0.42, dy = r * 0.52;
  drawFace(sideTile, [[cx - r, cy - r * 0.44], [cx, cy + dy * 0.16], [cx, cy + r * 1.02], [cx - r, cy + r * 0.52]], 0.82);
  drawFace(sideTile, [[cx, cy + dy * 0.16], [cx + r, cy - r * 0.44], [cx + r, cy + r * 0.52], [cx, cy + r * 1.02]], 0.65);
  drawFace(topTile,  [[cx, cy - r * 0.96], [cx + r, cy - r * 0.44], [cx, cy + dy * 0.16], [cx - r, cy - r * 0.44]], 1.0);
}
