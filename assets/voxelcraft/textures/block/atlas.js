import { TILE_PX, ATLAS_COLS, ATLAS_ROWS } from '../../../../src/core/constants.js';
import * as t_0 from './grass_top.js';
import * as t_1 from './grass_side.js';
import * as t_2 from './dirt.js';
import * as t_3 from './stone.js';
import * as t_4 from './sand.js';
import * as t_5 from './oak_log_top.js';
import * as t_6 from './oak_log_side.js';
import * as t_7 from './oak_leaves.js';
import * as t_8 from './water.js';
import * as t_9 from './cobblestone.js';
import * as t_10 from './oak_planks.js';
import * as t_11 from './bricks.js';
import * as t_12 from './glass.js';
import * as t_13 from './coal_ore.js';
import * as t_14 from './gold_ore.js';
import * as t_15 from './diamond_ore.js';
import * as t_16 from './glowstone.js';
import * as t_17 from './bedrock.js';
import * as t_18 from './torch.js';

const ALL_TILES = [t_0, t_1, t_2, t_3, t_4, t_5, t_6, t_7, t_8, t_9, t_10, t_11, t_12, t_13, t_14, t_15, t_16, t_17, t_18];

function rgb(r, g, b, a = 1) {
  return a === 1 ? `rgb(${r|0},${g|0},${b|0})` : `rgba(${r|0},${g|0},${b|0},${a})`;
}

export const atlasCanvas = document.createElement('canvas');
atlasCanvas.width = ATLAS_COLS * TILE_PX;
atlasCanvas.height = ATLAS_ROWS * TILE_PX;
const ctx = atlasCanvas.getContext('2d');

for (const tile of ALL_TILES) {
  const tx = (tile.TILE_INDEX % ATLAS_COLS) * TILE_PX;
  const ty = Math.floor(tile.TILE_INDEX / ATLAS_COLS) * TILE_PX;
  for (let y = 0; y < TILE_PX; y++) {
    for (let x = 0; x < TILE_PX; x++) {
      const color = tile.samplePixel(x, y, rgb);
      if (!color) ctx.clearRect(tx + x, ty + y, 1, 1);
      else {
        ctx.fillStyle = color;
        ctx.fillRect(tx + x, ty + y, 1, 1);
      }
    }
  }
}

export const atlasTexture = new THREE.CanvasTexture(atlasCanvas);
atlasTexture.magFilter = THREE.NearestFilter;
atlasTexture.minFilter = THREE.NearestFilter;
atlasTexture.generateMipmaps = false;

export function getTileUV(tileIdx) {
  const tx = tileIdx % ATLAS_COLS;
  const ty = Math.floor(tileIdx / ATLAS_COLS);
  const pad = 0.002;
  const u0 = tx / ATLAS_COLS + pad;
  const u1 = (tx + 1) / ATLAS_COLS - pad;
  const v1 = 1 - ty / ATLAS_ROWS - pad;
  const v0 = 1 - (ty + 1) / ATLAS_ROWS + pad;
  return [u0, v0, u1, v1];
}
