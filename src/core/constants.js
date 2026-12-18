// v7.22: Infinite chunk constants, packed integer keys, and bitwise indexing
export const WORLD_Y = 96;
export const SEA_LEVEL = 24;
export const CHUNK_SIZE = 16;
export const CLOUD_HEIGHT = WORLD_Y + 72;
export const CLOUD_SPAN = 1536;
export const LIGHT_MAX = 10;
export const WATER_MAX_SPREAD = 7;
export const LOD_REGION_SIZE = 4;

export const TILE_PX = 16;
export const ATLAS_COLS = 16;
export const ATLAS_ROWS = 4;

export const PLAYER_RADIUS = 0.28;
export const PLAYER_HEIGHT = 1.72;
export const EYE_HEIGHT = 1.56;
export const SNEAK_EYE_HEIGHT = 1.28;
export const REACH_DISTANCE = 6.5;

export const DAY_CYCLE_SECONDS = 1200; // 20-minute full day-night cycle
export const TIME_PRESETS = [
  { label: 'Noon', t: 0.25, icon: '☀' },
  { label: 'Sunset', t: 0.50, icon: '🌇' },
  { label: 'Night', t: 0.75, icon: '🌙' },
  { label: 'Dawn', t: 0.02, icon: '🌅' },
];

// Packed numeric chunk key & bitwise math avoid string allocations in tight loops
export const cKey = (cx, cz) => ((cx + 32768) * 65536) + (cz + 32768);
export const lodRegionKey = (cx, cz) => cKey(cx >> 2, cz >> 2);
export const localIdx = (lx, y, lz) => lx + ((lz + (y << 4)) << 4);
export const chunkCoord = (v) => v >> 4;
export const localCoord = (v) => v & 15;
