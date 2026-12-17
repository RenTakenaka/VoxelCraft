// v7: 2D climate biome sampling + surface height prediction for LOD 0, LOD 1 & LOD 2
import { fbm2D } from '../core/noise.js';
import { WORLD_Y, SEA_LEVEL } from '../core/constants.js';

export const BIOME_COLORS = {
  Ocean:     [0.19, 0.43, 0.72],
  Beach:     [0.84, 0.79, 0.56],
  Plains:    [0.42, 0.68, 0.28],
  Forest:    [0.29, 0.54, 0.23],
  Desert:    [0.86, 0.77, 0.49],
  Mountains: [0.50, 0.53, 0.55],
  SnowPeaks: [0.89, 0.92, 0.95],
};

export function sampleBiome(x, z, worldSeed) {
  const cont = fbm2D(x, z, worldSeed + 101, 3, 0.0042);
  const temp = fbm2D(x + 900, z - 400, worldSeed + 202, 2, 0.0038);
  const moist = fbm2D(x - 600, z + 700, worldSeed + 303, 2, 0.0045);
  const detail = fbm2D(x, z, worldSeed + 404, 4, 0.016);

  let biome = 'Plains', baseH = 19.0, amp = 3.2;
  if (cont < 0.37) {
    biome = 'Ocean';
    baseH = 10.5 + (cont / 0.37) * 5.0;
    amp = 1.8;
  } else if (cont < 0.42) {
    biome = 'Beach';
    baseH = 15.6 + ((cont - 0.37) / 0.05) * 2.2;
    amp = 1.4;
  } else if (cont > 0.64) {
    biome = 'Mountains';
    const m = (cont - 0.64) / 0.36;
    baseH = 22.0 + m * 15.0;
    amp = 9.0 + m * 10.0;
  } else if (temp > 0.60 && moist < 0.48) {
    biome = 'Desert';
    baseH = 18.8;
    amp = 3.6;
  } else if (moist > 0.50) {
    biome = 'Forest';
    baseH = 19.8;
    amp = 5.0;
  } else {
    biome = 'Plains';
    baseH = 18.6;
    amp = 2.8;
  }

  const height = Math.max(4, Math.min(WORLD_Y - 3, Math.round(baseH + (detail - 0.48) * amp * 1.9)));
  return { biome, baseH, amp, height, temp, moist, cont };
}

export function biomeColAt(wx, wz, h, worldSeed) {
  if (h <= SEA_LEVEL) return { y: SEA_LEVEL + 0.99, col: BIOME_COLORS.Ocean, isWater: true };
  const b = sampleBiome(wx, wz, worldSeed);
  if (h >= 34 && b.biome === 'Mountains') return { y: h + 1, col: BIOME_COLORS.SnowPeaks, isWater: false };
  if (b.biome === 'Mountains' && h >= 30) return { y: h + 1, col: BIOME_COLORS.Mountains, isWater: false };
  return { y: h + 1, col: BIOME_COLORS[b.biome] || BIOME_COLORS.Plains, isWater: false };
}
