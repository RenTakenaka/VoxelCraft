import { atlasTexture } from '../../assets/voxelcraft/textures/block/atlas.js';
import { VOXEL_VERT, VOXEL_FRAG } from '../../assets/voxelcraft/shaders/voxel.glsl.js';

export const voxelUniforms = {
  uMap: { value: atlasTexture },
  uSurfaceLight: { value: 10.0 },
  uSkyTint: { value: new THREE.Color(0xf6f8fc) },
  uBlockTint: { value: new THREE.Color(0xf4d7a8) },
  uFogColor: { value: new THREE.Color(0xbadff5) },
  uFogDensity: { value: 0.019 },
};

function makeVoxelMaterial({ cutout = false, transparent = false, opacity = 1.0 } = {}) {
  return new THREE.ShaderMaterial({
    uniforms: {
      ...voxelUniforms,
      uOpacity: { value: opacity },
      uAlphaTest: { value: cutout ? 0.45 : 0.0 },
    },
    vertexShader: VOXEL_VERT,
    fragmentShader: VOXEL_FRAG,
    transparent,
    depthWrite: !transparent,
    side: cutout ? THREE.DoubleSide : THREE.FrontSide,
  });
}

export function createRenderEngine(canvasEl) {
  const renderer = new THREE.WebGLRenderer({ canvas: canvasEl, antialias: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xbadff5);
  scene.fog = new THREE.FogExp2(0xbadff5, 0.021);

  const camera = new THREE.PerspectiveCamera(72, window.innerWidth / window.innerHeight, 0.08, 180);
  camera.rotation.order = 'YXZ';
  scene.add(camera);
  scene.add(new THREE.AmbientLight(0xffffff, 0.92));

  const materials = {
    solid: makeVoxelMaterial(),
    cutout: makeVoxelMaterial({ cutout: true }),
    trans: makeVoxelMaterial({ transparent: true, opacity: 0.82 }),
  };

  const highlightMesh = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(1.01, 1.01, 1.01)),
    new THREE.LineBasicMaterial({ color: 0x111827 })
  );
  highlightMesh.visible = false;
  scene.add(highlightMesh);

  const resize = () => {
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
  };
  window.addEventListener('resize', resize);
  resize();

  return { renderer, scene, camera, materials, highlightMesh, resize };
}
