export const WORLD_X = 64;
export const WORLD_Y = 32;
export const WORLD_Z = 64;
export const CHUNK_SIZE = 16;
export const CHUNKS_X = WORLD_X / CHUNK_SIZE;
export const CHUNKS_Z = WORLD_Z / CHUNK_SIZE;
export const WATER_LEVEL = 8;
export const LIGHT_MAX = 10;
export const WATER_MAX_SPREAD = 4;

export const TILE_PX = 16;
export const ATLAS_COLS = 16;
export const ATLAS_ROWS = 2;

export const PLAYER_RADIUS = 0.28;
export const PLAYER_HEIGHT = 1.72;
export const EYE_HEIGHT = 1.56;
export const SNEAK_EYE_HEIGHT = 1.28;
export const REACH_DISTANCE = 6.5;

export const TIME_SPEED = 0.0045;
export const TIME_PRESETS = [
  { label: 'Noon', t: 0.25, icon: '☀' },
  { label: 'Sunset', t: 0.50, icon: '🌇' },
  { label: 'Night', t: 0.75, icon: '🌙' },
  { label: 'Dawn', t: 0.02, icon: '🌅' },
];
