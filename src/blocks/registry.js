// v7.22: Complete block, tile, and metadata registry (42 block IDs, 46 atlas tiles)
export const BLOCK = {
  AIR: 0, GRASS: 1, DIRT: 2, STONE: 3, SAND: 4, LOG: 5, LEAVES: 6, WATER: 7,
  COBBLESTONE: 8, PLANKS: 9, BRICK: 10, GLASS: 11, COAL_ORE: 12, GOLD_ORE: 13,
  DIAMOND_ORE: 14, GLOWSTONE: 15, BEDROCK: 16, TORCH: 17, SNOW: 18, WATER_FLOW: 19,
  TALL_GRASS: 20, POPPY: 21, DANDELION: 22, DEAD_BUSH: 23, CACTUS: 24,
  GRAVEL: 25, PALM_LOG: 26, PALM_LEAVES: 27, PEBBLES: 28, BEACH_GRASS: 29,
  SPRUCE_LOG: 30, SPRUCE_LEAVES: 31,
  STONE_BRICKS: 32, MOSSY_COBBLE: 33, SANDSTONE: 34, SPRUCE_PLANKS: 35, PALM_PLANKS: 36,
  BOOKSHELF: 37, CRAFTING_TABLE: 38, FURNACE: 39, OBSIDIAN: 40, LANTERN: 41,
};

export const TILE = {
  GRASS_TOP: 0, GRASS_SIDE: 1, DIRT: 2, STONE: 3, SAND: 4, LOG_TOP: 5, LOG_SIDE: 6,
  LEAVES: 7, WATER: 8, COBBLESTONE: 9, PLANKS: 10, BRICK: 11, GLASS: 12,
  COAL_ORE: 13, GOLD_ORE: 14, DIAMOND_ORE: 15, GLOWSTONE: 16, BEDROCK: 17,
  TORCH: 18, SNOW: 19,
  TALL_GRASS: 20, POPPY: 21, DANDELION: 22, DEAD_BUSH: 23, CACTUS: 24,
  GRAVEL: 25, PALM_LOG: 26, PALM_LEAVES: 27, PEBBLES: 28, BEACH_GRASS: 29,
  SPRUCE_LOG: 30, SPRUCE_LEAVES: 31,
  STONE_BRICKS: 32, MOSSY_COBBLE: 33, SANDSTONE_SIDE: 34, SANDSTONE_TOP: 35,
  SPRUCE_PLANKS: 36, PALM_PLANKS: 37, BOOKSHELF: 38,
  CRAFTING_TOP: 39, CRAFTING_SIDE: 40, FURNACE_FRONT: 41, FURNACE_SIDE: 42, FURNACE_TOP: 43,
  OBSIDIAN: 44, LANTERN: 45,
};

export const BLOCK_DEFS = {
  [BLOCK.AIR]:           { name: 'Air', solid: false, transparent: true },
  [BLOCK.GRASS]:         { name: 'Grass Block', solid: true, transparent: false, tiles: { top: TILE.GRASS_TOP, bottom: TILE.DIRT, side: TILE.GRASS_SIDE }, color: 0x5ea83f },
  [BLOCK.DIRT]:          { name: 'Dirt', solid: true, transparent: false, tiles: { all: TILE.DIRT }, color: 0x8b5a2b },
  [BLOCK.STONE]:         { name: 'Stone', solid: true, transparent: false, tiles: { all: TILE.STONE }, color: 0x808080 },
  [BLOCK.SAND]:          { name: 'Sand', solid: true, transparent: false, tiles: { all: TILE.SAND }, color: 0xdfd39c },
  [BLOCK.LOG]:           { name: 'Oak Log', solid: true, transparent: false, tiles: { top: TILE.LOG_TOP, bottom: TILE.LOG_TOP, side: TILE.LOG_SIDE }, color: 0x6b4f35 },
  [BLOCK.LEAVES]:        { name: 'Oak Leaves', solid: true, transparent: false, cutout: false, tiles: { all: TILE.LEAVES }, color: 0x3b7a2a },
  [BLOCK.WATER]:         { name: 'Water (Source)', solid: false, transparent: true, fluid: true, tiles: { all: TILE.WATER }, color: 0x2e7de1 },
  [BLOCK.WATER_FLOW]:    { name: 'Flowing Water', solid: false, transparent: true, fluid: true, isFlowing: true, tiles: { all: TILE.WATER }, color: 0x4ea3f1 },
  [BLOCK.COBBLESTONE]:   { name: 'Cobblestone', solid: true, transparent: false, tiles: { all: TILE.COBBLESTONE }, color: 0x6d6d6d },
  [BLOCK.PLANKS]:        { name: 'Oak Planks', solid: true, transparent: false, tiles: { all: TILE.PLANKS }, color: 0xb0844e },
  [BLOCK.BRICK]:         { name: 'Bricks', solid: true, transparent: false, tiles: { all: TILE.BRICK }, color: 0x9e4b3c },
  [BLOCK.GLASS]:         { name: 'Glass', solid: true, transparent: true, tiles: { all: TILE.GLASS }, color: 0xcffafe },
  [BLOCK.COAL_ORE]:      { name: 'Coal Ore', solid: true, transparent: false, tiles: { all: TILE.COAL_ORE }, color: 0x444444 },
  [BLOCK.GOLD_ORE]:      { name: 'Gold Ore', solid: true, transparent: false, tiles: { all: TILE.GOLD_ORE }, color: 0xfacc15 },
  [BLOCK.DIAMOND_ORE]:   { name: 'Diamond Ore', solid: true, transparent: false, tiles: { all: TILE.DIAMOND_ORE }, color: 0x38bdf8 },
  [BLOCK.GLOWSTONE]:     { name: 'Glowstone', solid: true, transparent: false, tiles: { all: TILE.GLOWSTONE }, color: 0xfde047 },
  [BLOCK.BEDROCK]:       { name: 'Bedrock', solid: true, transparent: false, tiles: { all: TILE.BEDROCK }, color: 0x333333, unbreakable: true },
  [BLOCK.TORCH]:         { name: 'Torch', solid: false, transparent: true, cutout: true, isTorch: true, tiles: { all: TILE.TORCH }, color: 0xf59e0b },
  [BLOCK.SNOW]:          { name: 'Snow Block', solid: true, transparent: false, tiles: { all: TILE.SNOW }, color: 0xf1f5f9 },
  [BLOCK.TALL_GRASS]:    { name: 'Tall Grass', solid: false, transparent: true, cutout: true, isFlora: true, tiles: { all: TILE.TALL_GRASS }, color: 0x5ea83f },
  [BLOCK.POPPY]:         { name: 'Poppy', solid: false, transparent: true, cutout: true, isFlora: true, tiles: { all: TILE.POPPY }, color: 0xe11d48 },
  [BLOCK.DANDELION]:     { name: 'Dandelion', solid: false, transparent: true, cutout: true, isFlora: true, tiles: { all: TILE.DANDELION }, color: 0xfacc15 },
  [BLOCK.DEAD_BUSH]:     { name: 'Dead Bush', solid: false, transparent: true, cutout: true, isFlora: true, tiles: { all: TILE.DEAD_BUSH }, color: 0x8b6239 },
  [BLOCK.CACTUS]:        { name: 'Cactus', solid: false, transparent: true, cutout: true, isFlora: true, noSway: true, tiles: { all: TILE.CACTUS }, color: 0x2f7d32 },
  [BLOCK.GRAVEL]:        { name: 'Gravel', solid: true, transparent: false, tiles: { all: TILE.GRAVEL }, color: 0x9b968e },
  [BLOCK.PALM_LOG]:      { name: 'Palm Log', solid: true, transparent: false, tiles: { top: TILE.LOG_TOP, bottom: TILE.LOG_TOP, side: TILE.PALM_LOG }, color: 0xa07c52 },
  [BLOCK.PALM_LEAVES]:   { name: 'Palm Leaves', solid: true, transparent: false, cutout: false, tiles: { all: TILE.PALM_LEAVES }, color: 0x4b9e38 },
  [BLOCK.PEBBLES]:       { name: 'Beach Pebbles', solid: false, transparent: true, cutout: true, isFlora: true, isFlatGround: true, tiles: { all: TILE.PEBBLES }, color: 0xb0aba2 },
  [BLOCK.BEACH_GRASS]:   { name: 'Dune Grass', solid: false, transparent: true, cutout: true, isFlora: true, tiles: { all: TILE.BEACH_GRASS }, color: 0x8ea64a },
  [BLOCK.SPRUCE_LOG]:    { name: 'Spruce Log', solid: true, transparent: false, tiles: { top: TILE.LOG_TOP, bottom: TILE.LOG_TOP, side: TILE.SPRUCE_LOG }, color: 0x4a3320 },
  [BLOCK.SPRUCE_LEAVES]: { name: 'Spruce Leaves', solid: true, transparent: false, cutout: false, tiles: { all: TILE.SPRUCE_LEAVES }, color: 0x244d38 },
  [BLOCK.STONE_BRICKS]:  { name: 'Stone Bricks', solid: true, transparent: false, tiles: { all: TILE.STONE_BRICKS }, color: 0x7b7d80 },
  [BLOCK.MOSSY_COBBLE]:  { name: 'Mossy Cobblestone', solid: true, transparent: false, tiles: { all: TILE.MOSSY_COBBLE }, color: 0x5d7252 },
  [BLOCK.SANDSTONE]:     { name: 'Sandstone', solid: true, transparent: false, tiles: { top: TILE.SANDSTONE_TOP, bottom: TILE.SANDSTONE_TOP, side: TILE.SANDSTONE_SIDE }, color: 0xd9cb94 },
  [BLOCK.SPRUCE_PLANKS]: { name: 'Spruce Planks', solid: true, transparent: false, tiles: { all: TILE.SPRUCE_PLANKS }, color: 0x6b4b2a },
  [BLOCK.PALM_PLANKS]:   { name: 'Palm Planks', solid: true, transparent: false, tiles: { all: TILE.PALM_PLANKS }, color: 0xc8a46e },
  [BLOCK.BOOKSHELF]:     { name: 'Bookshelf', solid: true, transparent: false, tiles: { top: TILE.PLANKS, bottom: TILE.PLANKS, side: TILE.BOOKSHELF }, color: 0x9c7244 },
  [BLOCK.CRAFTING_TABLE]:{ name: 'Crafting Table', solid: true, transparent: false, tiles: { top: TILE.CRAFTING_TOP, bottom: TILE.PLANKS, side: TILE.CRAFTING_SIDE }, color: 0x9c6e3b },
  [BLOCK.FURNACE]:       { name: 'Furnace', solid: true, transparent: false, tiles: { top: TILE.FURNACE_TOP, bottom: TILE.FURNACE_TOP, side: TILE.FURNACE_SIDE, front: TILE.FURNACE_FRONT }, color: 0x757575 },
  [BLOCK.OBSIDIAN]:      { name: 'Obsidian', solid: true, transparent: false, tiles: { all: TILE.OBSIDIAN }, color: 0x1b1128 },
  [BLOCK.LANTERN]:       { name: 'Lantern', solid: true, transparent: false, tiles: { all: TILE.LANTERN }, color: 0xf5b942 },
};

export const isLightEmitter = (id) => id === BLOCK.GLOWSTONE || id === BLOCK.TORCH || id === BLOCK.LANTERN;
export const isWater = (id) => id === BLOCK.WATER || id === BLOCK.WATER_FLOW;
export const isFlora = (id) => (id >= BLOCK.TALL_GRASS && id <= BLOCK.CACTUS) || id === BLOCK.PEBBLES || id === BLOCK.BEACH_GRASS;
export const lightPassesThrough = (id) =>
  id === BLOCK.AIR || id === BLOCK.GLASS || isWater(id) || id === BLOCK.LEAVES || id === BLOCK.TORCH || isFlora(id);
