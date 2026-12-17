import { WORLD_X, WORLD_Y, WORLD_Z, TIME_SPEED, TIME_PRESETS } from '../core/constants.js';
import { SKYBOX_VERT, SKYBOX_FRAG } from '../../assets/voxelcraft/shaders/skybox.glsl.js';
import { voxelUniforms } from './engine.js';

const dayZenith = new THREE.Color(0x4c93d9);
const dayHorizon = new THREE.Color(0xbadff5);
const goldenZenith = new THREE.Color(0x6e78ab);
const goldenHorizon = new THREE.Color(0xf2b179);
const sunsetZenith = new THREE.Color(0x2f3b6e);
const sunsetHorizon = new THREE.Color(0xd96e52);
const nightZenith = new THREE.Color(0x090f21);
const nightHorizon = new THREE.Color(0x182542);
const dayCloud = new THREE.Color(0xf3f6fa);
const sunsetCloud = new THREE.Color(0xf2bfa2);
const nightCloud = new THREE.Color(0x1f2b47);
const dayTint = new THREE.Color(0xf6f8fc);
const sunsetTint = new THREE.Color(0xf5d6bc);
const nightTint = new THREE.Color(0x9cb4e6);

export function createSkySystem(scene) {
  const skyUniforms = {
    uZenithColor: { value: dayZenith.clone() },
    uHorizonColor: { value: dayHorizon.clone() },
    uSunDir: { value: new THREE.Vector3(0.4, 0.9, 0.1).normalize() },
    uStarAlpha: { value: 0.0 },
    uTime: { value: 0.0 },
  };
  const skyDome = new THREE.Mesh(
    new THREE.SphereGeometry(130, 32, 24),
    new THREE.ShaderMaterial({
      uniforms: skyUniforms,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      vertexShader: SKYBOX_VERT,
      fragmentShader: SKYBOX_FRAG,
    })
  );
  scene.add(skyDome);

  const cloudsGroup = new THREE.Group();
  const cloudMat = new THREE.MeshBasicMaterial({ color: 0xf3f6fa, transparent: true, opacity: 0.82 });
  for (let i = 0; i < 16; i++) {
    const cloud = new THREE.Mesh(new THREE.BoxGeometry(6 + Math.random() * 10, 1.4, 5 + Math.random() * 8), cloudMat);
    cloud.position.set(Math.random() * (WORLD_X + 40) - 20, WORLD_Y + 6 + Math.random() * 3, Math.random() * (WORLD_Z + 40) - 20);
    cloudsGroup.add(cloud);
  }
  scene.add(cloudsGroup);

  let worldTime = 0.22;
  let presetIdx = 0;
  const curZ = new THREE.Color(), curH = new THREE.Color(), curC = new THREE.Color(), curT = new THREE.Color();

  return {
    skyDome,
    cyclePreset() {
      presetIdx = (presetIdx + 1) % TIME_PRESETS.length;
      worldTime = TIME_PRESETS[presetIdx].t;
      return TIME_PRESETS[presetIdx];
    },
    update(dt, camera) {
      cloudsGroup.children.forEach(c => {
        c.position.x += dt * 0.85;
        if (c.position.x > WORLD_X + 24) c.position.x = -24;
      });
      worldTime = (worldTime + dt * TIME_SPEED) % 1;
      const angle = worldTime * Math.PI * 2;
      const sunY = Math.sin(angle), sunX = Math.cos(angle);
      skyUniforms.uSunDir.value.set(sunX, sunY, 0.22).normalize();
      skyUniforms.uTime.value = performance.now() * 0.001;
      skyDome.position.copy(camera.position);

      let timeName = 'Day', starAlpha = 0, surfaceLight = 10.0;
      if (sunY > 0.30) {
        curZ.copy(dayZenith); curH.copy(dayHorizon); curC.copy(dayCloud); curT.copy(dayTint);
      } else if (sunY > 0.08) {
        const t = (sunY - 0.08) / 0.22;
        curZ.copy(goldenZenith).lerp(dayZenith, t); curH.copy(goldenHorizon).lerp(dayHorizon, t);
        curC.copy(sunsetCloud).lerp(dayCloud, t); curT.copy(sunsetTint).lerp(dayTint, t);
        surfaceLight = 7 + t * 3; timeName = sunX > 0 ? 'Dawn' : 'Sunset';
      } else if (sunY > -0.10) {
        const t = (sunY + 0.10) / 0.18;
        curZ.copy(sunsetZenith).lerp(goldenZenith, t); curH.copy(sunsetHorizon).lerp(goldenHorizon, t);
        curC.copy(sunsetCloud); curT.copy(nightTint).lerp(sunsetTint, t);
        surfaceLight = 3.5 + t * 3.5; starAlpha = (1 - t) * 0.35; timeName = sunX > 0 ? 'Dawn' : 'Sunset';
      } else if (sunY > -0.26) {
        const t = (sunY + 0.26) / 0.16;
        curZ.copy(nightZenith).lerp(sunsetZenith, t); curH.copy(nightHorizon).lerp(sunsetHorizon, t);
        curC.copy(nightCloud).lerp(sunsetCloud, t * 0.45); curT.copy(nightTint);
        surfaceLight = 1 + t * 2.5; starAlpha = 0.35 + (1 - t) * 0.6; timeName = 'Night';
      } else {
        curZ.copy(nightZenith); curH.copy(nightHorizon); curC.copy(nightCloud); curT.copy(nightTint);
        surfaceLight = 1.0; starAlpha = 0.96; timeName = 'Night';
      }

      skyUniforms.uZenithColor.value.copy(curZ);
      skyUniforms.uHorizonColor.value.copy(curH);
      skyUniforms.uStarAlpha.value = starAlpha;
      voxelUniforms.uSurfaceLight.value = surfaceLight;
      voxelUniforms.uSkyTint.value.copy(curT);
      voxelUniforms.uFogColor.value.copy(curH);
      scene.background.copy(curH);
      scene.fog.color.copy(curH);
      cloudMat.color.copy(curC);
      return { timeName, surfaceLight, tint: curT };
    },
  };
}
