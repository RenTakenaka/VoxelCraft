# VoxelCraft (v7.23)

Infinite 3D voxel sandbox built with Three.js r128 featuring 3-tier LOD, 4×4 region batching, Web Workers, unified cross-chunk BFS lighting, AO-aware greedy meshing, and procedural 16×16 textures.

> **Play instantly:** Open `index.html` in a modern browser (or run `python3 -m http.server 8000`).  
> Full setup and GitHub upload instructions are in [`docs/INSTRUCTIONS.md`](docs/INSTRUCTIONS.md).

## Highlights (v7.15 – v7.23)

- **v7.23 — Seamless Terrain, Minecraft-Style Menus, 100-Chunk Pregen & Shaders**:
  - Continuous `smoothstep` height & overhang blending across Ocean, Beach, Plains, Forest, Desert, and Mountains, plus blended distant LOD vertex colors (`biomeColAt`).
  - Estuary-widening rivers (`cont`-scaled width `0.042..0.095`) with `GRAVEL`/`SAND`/`PEBBLES`/`BEACH_GRASS` banks (synced across main thread and Web Worker).
  - Slope-aware cliff painting via `densityGrid` finite differences (`STONE` / `SANDSTONE` on steep faces, `GRASS` on flat mountain ledges) and feathered Beach/Desert borders.
  - Nearest dry solid-land spawn search (`respawnPlayer`) so players never spawn underwater or inside tree canopies.
  - Pure-image Minecraft Java Edition–style Title Screen (`assets/voxelcraft/textures/title_backdrop.jpg`, embedded inline in `index.html`) with zero chunks rendered until you click **Singleplayer → Play World** or **Create New World**, plus **Pause (`Esc`)**, **Options**, and **Accessibility** menus.
  - 10×10 (**100-chunk**) data-only **Generating world...** pre-generator with live chunk grid, lazy lighting on reveal, and unlit-neighbor seam protection.
  - Single toggleable **`Shaders: OFF / ON`** mode in Options featuring rippling Fresnel water with directional sun specular ribbon, `NdotL` warm sun / cool shadow lighting, golden Mie atmospheric scatter, flickering torch/lantern glow, and ACES filmic tone mapping.
- **v7.22 — Building Pack & 16×4 Atlas**: Expanded atlas from `16×2` to `16×4` (64 slots; 46 used) and added `Stone Bricks`, `Mossy Cobblestone`, `Sandstone`, `Spruce Planks`, `Palm Planks`, `Bookshelf`, `Crafting Table`, directional `Furnace`, `Obsidian`, and glowing `Lantern`.
- **v7.21 — Caves, Rivers & Alpine Conifers**: Deeper caves/vertical ravines (`y <= 30`), rare glowstone pockets & cave waterfalls, winding rivers carved below sea level, and tall conical spruce trees on mountain foothills (`y = 32..44`).
- **v7.20 — Tall World & Deep Oceans**: Raised `WORLD_Y = 96`, `SEA_LEVEL = 24`, `CLOUD_HEIGHT = 168`, deeper quadratic ocean shelves, inland lakes, and ridged mountains.
- **v7.19 — Beaches & 20-Min Day Cycle**: Added `Gravel`, `Palm Log`, `Palm Leaves`, flat `Pebbles`, `Dune Grass`, leaning palms, balanced flower-to-grass ratios, and a 20-minute daylight cycle.
- **v7.18 — World-Life Flora & Ambient Particles**: Added wind-swaying `Tall Grass`, `Poppy`, `Dandelion`, `Dead Bush`, `Cactus`, daytime falling canopy leaves, and dusk/night fireflies.
- **v7.17 — Smooth Water & Flipbook Shimmer**: Exact 7-block spread, `7/8` recessed source tops, corner-interpolated water heights, internal face culling, and stepped flipbook animation.
- **v7.16 — Higher Sky & Minecraft-Style Water**: Raised clouds (`CLOUD_SPAN = 1536`), flowing water draining, and infinite water source creation.
- **v7.15 — Performance Pass**: Pixel-ratio cap (`1.5`), zero-allocation corner light sampling, shared `4.5ms` streaming frame budget, shader sky-curve hoisting, cached DOM refs, and particle material cleanup.

## Repository Layout

```text
VoxelCraft/
├── index.html                        # Standalone playable v7.23 build
├── package.json                      # Version 7.23.0
├── README.md
├── docs/
│   └── INSTRUCTIONS.md               # Local run, GitHub push, and modding guide
├── assets/voxelcraft/
│   ├── models/block/                 # cube, torch, cross_flora, flat_pebbles, flowing_water
│   ├── shaders/                      # voxel.glsl.js, skybox.glsl.js
│   └── textures/
│       ├── title_backdrop.jpg        # Pure-image Title Screen panorama backdrop
│       └── block/                    # 46 procedural 16x16 tile modules + atlas.js
└── src/
    ├── blocks/                       # registry.js, definitions.js
    ├── core/                         # constants.js, noise.js, audio.js
    ├── player/                       # controller, held_item, physics, raycast
    ├── render/                       # engine, particles, sky
    ├── ui/                           # hotbar, creative_inventory, hud, icon_renderer, styles
    └── world/                        # biome, generator, lighting, mesher, lod_mesher, water_flow
```

## Quick Start

```bash
python3 -m http.server 8000
# Open http://localhost:8000
```

## License

MIT
