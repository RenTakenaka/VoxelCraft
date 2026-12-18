# VoxelCraft v7.22 — Setup & GitHub Instructions

## Folder Structure

- `index.html` — Standalone playable **VoxelCraft v7.22** build (includes all textures, shaders, worldgen, Web Workers, and building pack).
- `assets/voxelcraft/textures/block/` — Procedural 16×16 tile modules (`0..45`, 16×4 atlas = 64 slots) plus `atlas.js`.
- `assets/voxelcraft/models/block/` — Block geometry builders (`cube.js`, `torch.js`, `cross_flora.js`, `flat_pebbles.js`, `flowing_water.js`).
- `assets/voxelcraft/shaders/` — GLSL vertex/fragment shaders (`voxel.glsl.js`, `skybox.glsl.js`).
- `src/` — Modular engine sources (`core/`, `blocks/`, `world/`, `render/`, `player/`, `ui/`).
- `docs/INSTRUCTIONS.md` — This guide.

## Run Locally

### Option 1: Open directly
Open `index.html` in Chrome, Edge, or Firefox (note: ES module imports inside `src/` require a local HTTP server).

### Option 2: Local HTTP server
```bash
python3 -m http.server 8000
```
Then visit `http://localhost:8000`.

## Push to GitHub

From inside the extracted repository folder:

```bash
git init
git add .
git commit -m "Release VoxelCraft v7.22 (building pack, 16x4 atlas, world-life, caves & rivers)"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

If you are updating an existing repository clone:

```bash
git status
git add .
git commit -m "Update VoxelCraft to v7.22"
git push
```

## Controls

- **Move**: `WASD` / Arrow keys
- **Jump / Fly Up**: `Space` (double-tap `Space` to toggle Creative flight)
- **Sneak / Fly Down**: `Shift`
- **Mine / Break**: Left Click
- **Place Block / Torch**: Right Click
- **Hotbar**: `1`–`9` or Mouse Wheel
- **Creative Inventory**: `E`

## Adding a New Block or Texture

1. Add a new tile file in `assets/voxelcraft/textures/block/<name>.js` exporting `TILE_INDEX` (next free slot: `46`, up to `63`) and `samplePixel(x, y, rgb)`.
2. Import and append it in `assets/voxelcraft/textures/block/atlas.js`.
3. Register the block ID, tile index, and `BLOCK_DEFS` entry in `src/blocks/registry.js`.
4. Add its palette entry and category metadata in `src/blocks/definitions.js`.
5. Mirror the same additions inside the standalone `index.html` build if deploying single-file.
