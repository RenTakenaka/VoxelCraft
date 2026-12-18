// Corner-height interpolated water model constants (v7.17)
export const SOURCE_TOP_HEIGHT = 0.875; // 7/8 block height recessed top
export const MAX_WATER_SPREAD = 7;      // Exact Minecraft horizontal flow reach

export function getFlowHeightFromLevel(level) {
  if (level <= 0) return SOURCE_TOP_HEIGHT;
  return Math.max(0.125, SOURCE_TOP_HEIGHT - (level / (MAX_WATER_SPREAD + 1)) * 0.78);
}

export function averageCornerHeight(heights) {
  let sum = 0;
  let count = 0;
  for (const h of heights) {
    if (h !== null && h !== undefined) {
      sum += h;
      count++;
    }
  }
  return count > 0 ? sum / count : 0.125;
}
