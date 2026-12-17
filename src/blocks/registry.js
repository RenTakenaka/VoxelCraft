export const BLOCK = {
  AIR: 0,
  GRASS: 1,
  DIRT: 2,
  STONE: 3,
  SAND: 4,
  LOG: 5,
  LEAVES: 6,
  WATER: 7,
  COBBLESTONE: 8,
  PLANKS: 9,
  BRICK: 10,
  GLASS: 11,
  COAL_ORE: 12,
  GOLD_ORE: 13,
  DIAMOND_ORE: 14,
  GLOWSTONE: 15,
  BEDROCK: 16,
  TORCH: 17,
};

export const TILE = {
  GRASS_TOP: 0,
  GRASS_SIDE: 1,
  DIRT: 2,
  STONE: 3,
  SAND: 4,
  LOG_TOP: 5,
  LOG_SIDE: 6,
  LEAVES: 7,
  WATER: 8,
  COBBLESTONE: 9,
  PLANKS: 10,
  BRICK: 11,
  GLASS: 12,
  COAL_ORE: 13,
  GOLD_ORE: 14,
  DIAMOND_ORE: 15,
  GLOWSTONE: 16,
  BEDROCK: 17,
  TORCH: 18,
};

export const BLOCK_DEFS = {
  [BLOCK.AIR]:         { name: 'Air', solid: false, transparent: true },
  [BLOCK.GRASS]:       { name: 'Grass Block', solid: true, transparent: false, tiles: { top: TILE.GRASS_TOP, bottom: TILE.DIRT, side: TILE.GRASS_SIDE }, color: 0x5ea83f },
  [BLOCK.DIRT]:        { name: 'Dirt', solid: true, transparent: false, tiles: { all: TILE.DIRT }, color: 0x8b5a2b },
  [BLOCK.STONE]:       { name: 'Stone', solid: true, transparent: false, tiles: { all: TILE.STONE }, color: 0x808080 },
  [BLOCK.SAND]:        { name: 'Sand', solid: true, transparent: false, tiles: { all: TILE.SAND }, color: 0xdfd39c },
  [BLOCK.LOG]:         { name: 'Oak Log', solid: true, transparent: false, tiles: { top: TILE.LOG_TOP, bottom: TILE.LOG_TOP, side: TILE.LOG_SIDE }, color: 0x6b4f35 },
  [BLOCK.LEAVES]:      { name: 'Oak Leaves', solid: true, transparent: true, cutout: true, tiles: { all: TILE.LEAVES }, color: 0x3b7a2a },
  [BLOCK.WATER]:       { name: 'Water', solid: false, transparent: true, fluid: true, tiles: { all: TILE.WATER }, color: 0x2e7de1 },
  [BLOCK.COBBLESTONE]: { name: 'Cobblestone', solid: true, transparent: false, tiles: { all: TILE.COBBLESTONE }, color: 0x6d6d6d },
  [BLOCK.PLANKS]:      { name: 'Oak Planks', solid: true, transparent: false, tiles: { all: TILE.PLANKS }, color: 0xb0844e },
  [BLOCK.BRICK]:       { name: 'Bricks', solid: true, transparent: false, tiles: { all: TILE.BRICK }, color: 0x9e4b3c },
  [BLOCK.GLASS]:       { name: 'Glass', solid: true, transparent: true, tiles: { all: TILE.GLASS }, color: 0xcffafe },
  [BLOCK.COAL_ORE]:    { name: 'Coal Ore', solid: true, transparent: false, tiles: { all: TILE.COAL_ORE }, color: 0x444444 },
  [BLOCK.GOLD_ORE]:    { name: 'Gold Ore', solid: true, transparent: false, tiles: { all: TILE.GOLD_ORE }, color: 0xfacc15 },
  [BLOCK.DIAMOND_ORE]: { name: 'Diamond Ore', solid: true, transparent: false, tiles: { all: TILE.DIAMOND_ORE }, color: 0x38bdf8 },
  [BLOCK.GLOWSTONE]:   { name: 'Glowstone', solid: true, transparent: false, tiles: { all: TILE.GLOWSTONE }, color: 0xfde047 },
  [BLOCK.BEDROCK]:     { name: 'Bedrock', solid: true, transparent: false, tiles: { all: TILE.BEDROCK }, color: 0x333333, unbreakable: true },
  [BLOCK.TORCH]:       { name: 'Torch', solid: false, transparent: true, cutout: true, isTorch: true, tiles: { all: TILE.TORCH }, color: 0xf59e0b },
};

export function isLightEmitter(id) {
  return id === BLOCK.GLOWSTONE || id === BLOCK.TORCH;
}

export function lightPassesThrough(id) {
  return id === BLOCK.AIR || id === BLOCK.GLASS || id === BLOCK.WATER || id === BLOCK.LEAVES || id === BLOCK.TORCH;
}
