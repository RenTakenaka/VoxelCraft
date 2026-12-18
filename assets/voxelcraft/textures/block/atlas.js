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
import * as t_19 from './snow.js';
import * as t_20 from './tall_grass.js';
import * as t_21 from './poppy.js';
import * as t_22 from './dandelion.js';
import * as t_23 from './dead_bush.js';
import * as t_24 from './cactus.js';
import * as t_25 from './gravel.js';
import * as t_26 from './palm_log.js';
import * as t_27 from './palm_leaves.js';
import * as t_28 from './pebbles.js';
import * as t_29 from './beach_grass.js';
import * as t_30 from './spruce_log.js';
import * as t_31 from './spruce_leaves.js';
import * as t_32 from './stone_bricks.js';
import * as t_33 from './mossy_cobble.js';
import * as t_34 from './sandstone_side.js';
import * as t_35 from './sandstone_top.js';
import * as t_36 from './spruce_planks.js';
import * as t_37 from './palm_planks.js';
import * as t_38 from './bookshelf.js';
import * as t_39 from './crafting_top.js';
import * as t_40 from './crafting_side.js';
import * as t_41 from './furnace_front.js';
import * as t_42 from './furnace_side.js';
import * as t_43 from './furnace_top.js';
import * as t_44 from './obsidian.js';
import * as t_45 from './lantern.js';

const ALL_TILES = [t_0, t_1, t_2, t_3, t_4, t_5, t_6, t_7, t_8, t_9, t_10, t_11, t_12, t_13, t_14, t_15, t_16, t_17, t_18, t_19, t_20, t_21, t_22, t_23, t_24, t_25, t_26, t_27, t_28, t_29, t_30, t_31, t_32, t_33, t_34, t_35, t_36, t_37, t_38, t_39, t_40, t_41, t_42, t_43, t_44, t_45];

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
