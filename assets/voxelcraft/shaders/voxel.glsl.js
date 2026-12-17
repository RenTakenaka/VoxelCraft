export const VOXEL_VERT = `
  attribute float aSky;
  attribute float aBlock;
  attribute float aShade;
  varying vec2 vUv;
  varying float vSky;
  varying float vBlock;
  varying float vShade;
  varying float vFogDepth;
  void main() {
    vUv = uv;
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
  varying float vSky;
  varying float vBlock;
  varying float vShade;
  varying float vFogDepth;
  void main() {
    vec4 tex = texture2D(uMap, vUv);
    if (uAlphaTest > 0.0 && tex.a < uAlphaTest) discard;

    float luma = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
    vec3 baseCol = mix(vec3(luma), tex.rgb, 0.86);

    float effSky = (vSky / 10.0) * uSurfaceLight;
    float effBlock = vBlock;

    float skyNorm = clamp(effSky / 10.0, 0.0, 1.0);
    float blockNorm = clamp(effBlock / 10.0, 0.0, 1.0);
    float skyCurve = 0.08 + 0.88 * pow(skyNorm, 1.30);
    float blockCurve = 0.08 + 0.89 * pow(blockNorm, 1.22);

    float blockWeight = smoothstep(effSky - 1.2, effSky + 1.5, effBlock);
    float lightLevel = max(skyCurve, blockCurve);
    vec3 tint = mix(uSkyTint, uBlockTint, blockWeight * step(0.05, effBlock));

    vec3 lit = baseCol * tint * lightLevel * vShade;

    float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
    lit = mix(lit, uFogColor, clamp(fogFactor, 0.0, 1.0));

    gl_FragColor = vec4(lit, tex.a * uOpacity);
  }
`;
