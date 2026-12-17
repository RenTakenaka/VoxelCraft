import { BLOCK } from './registry.js';

export const DEFAULT_HOTBAR = [
  BLOCK.GRASS,
  BLOCK.DIRT,
  BLOCK.STONE,
  BLOCK.COBBLESTONE,
  BLOCK.PLANKS,
  BLOCK.LOG,
  BLOCK.GLASS,
  BLOCK.GLOWSTONE,
  BLOCK.TORCH,
];

export const PALETTE_BLOCKS = [
  BLOCK.GRASS, BLOCK.DIRT, BLOCK.STONE, BLOCK.COBBLESTONE,
  BLOCK.PLANKS, BLOCK.LOG, BLOCK.LEAVES, BLOCK.SAND,
  BLOCK.BRICK, BLOCK.GLASS, BLOCK.GLOWSTONE, BLOCK.TORCH,
  BLOCK.WATER, BLOCK.COAL_ORE, BLOCK.GOLD_ORE, BLOCK.DIAMOND_ORE,
];

export const INV_CATEGORIES = [
  { id: 'all', label: 'All Blocks', icon: '⊞' },
  { id: 'building', label: 'Building', icon: '🧱' },
  { id: 'natural', label: 'Natural', icon: '🌿' },
  { id: 'ores_light', label: 'Ores & Light', icon: '✦' },
];

export const BLOCK_META = {
  [BLOCK.GRASS]:       { cat: 'natural',    props: ['Solid', 'Surface'] },
  [BLOCK.DIRT]:        { cat: 'natural',    props: ['Solid', 'Soil'] },
  [BLOCK.SAND]:        { cat: 'natural',    props: ['Solid', 'Beach'] },
  [BLOCK.LOG]:         { cat: 'building',   props: ['Solid', 'Wood'] },
  [BLOCK.LEAVES]:      { cat: 'natural',    props: ['Solid', 'Foliage', 'Cutout'] },
  [BLOCK.WATER]:       { cat: 'natural',    props: ['Fluid', 'Flowing'] },
  [BLOCK.STONE]:       { cat: 'building',   props: ['Solid', 'Rock'] },
  [BLOCK.COBBLESTONE]: { cat: 'building',   props: ['Solid', 'Rock'] },
  [BLOCK.PLANKS]:      { cat: 'building',   props: ['Solid', 'Wood'] },
  [BLOCK.BRICK]:       { cat: 'building',   props: ['Solid', 'Masonry'] },
  [BLOCK.GLASS]:       { cat: 'building',   props: ['Solid', 'Transparent'] },
  [BLOCK.COAL_ORE]:    { cat: 'ores_light', props: ['Solid', 'Ore'] },
  [BLOCK.GOLD_ORE]:    { cat: 'ores_light', props: ['Solid', 'Ore'] },
  [BLOCK.DIAMOND_ORE]: { cat: 'ores_light', props: ['Solid', 'Rare Ore'] },
  [BLOCK.GLOWSTONE]:   { cat: 'ores_light', props: ['Solid', 'Light 10'] },
  [BLOCK.TORCH]:       { cat: 'ores_light', props: ['Wall-Mount', 'Light 10', 'Non-Solid'] },
};
