// v7.14: Repeating atlas UVs (aTileRect + fract) for greedy-meshed quads + early-out fog shortcut
export const VOXEL_VERT = `
  attribute float aSky;
  attribute float aBlock;
  attribute float aShade;
  attribute vec4 aTileRect;
  varying vec2 vUv;
  varying vec4 vTileRect;
  varying float vSky;
  varying float vBlock;
  varying float vShade;
  varying float vFogDepth;
  void main() {
    vUv = uv;
    vTileRect = aTileRect;
    vSky = aSky;
    vBlock = aBlock;
    vShade = aShade;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vFogDepth = -mvPos.z;
    gl_Position = projectionMatrix * mvPos;
  }
`;

export const VOXEL_FRAG = `
  uniform sampler2D uMap;
  uniform float uSurfaceLight;
  uniform vec3 uSkyTint;
  uniform vec3 uBlockTint;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform float uOpacity;
  uniform float uAlphaTest;
  varying vec2 vUv;
  varying vec4 vTileRect;
  varying float vSky;
  varying float vBlock;
  varying float vShade;
  varying float vFogDepth;
  void main() {
    float fog = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
    if (fog >= 0.99) {
      gl_FragColor = vec4(uFogColor, uOpacity);
      return;
    }

    vec2 localUv = fract(vUv);
    vec2 atlasUv = mix(vTileRect.xy, vTileRect.zw, localUv);
    vec4 tex = texture2D(uMap, atlasUv);
    if (uAlphaTest > 0.0 && tex.a < uAlphaTest) discard;

    float luma = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
    vec3 baseCol = mix(vec3(luma), tex.rgb, 0.86);

    float effSky = (vSky / 10.0) * uSurfaceLight;
    float skyCurve = 0.08 + 0.88 * pow(clamp(effSky / 10.0, 0.0, 1.0), 1.30);
    float blockCurve = 0.08 + 0.89 * pow(clamp(vBlock / 10.0, 0.0, 1.0), 1.22);

    float blockWeight = smoothstep(effSky - 1.2, effSky + 1.5, vBlock);
    vec3 tint = mix(uSkyTint, uBlockTint, blockWeight * step(0.05, vBlock));

    vec3 lit = baseCol * tint * max(skyCurve, blockCurve) * vShade;
    gl_FragColor = vec4(mix(lit, uFogColor, clamp(fog, 0.0, 1.0)), tex.a * uOpacity);
  }
`;
