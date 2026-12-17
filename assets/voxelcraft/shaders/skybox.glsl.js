export const SKYBOX_VERT = `
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const SKYBOX_FRAG = `
  uniform vec3 uZenithColor;
  uniform vec3 uHorizonColor;
  uniform vec3 uSunDir;
  uniform float uStarAlpha;
  uniform float uTime;
  varying vec3 vDir;

  float hash3(vec3 p) {
    p = fract(p * vec3(443.897, 441.423, 437.195));
    p += dot(p, p.yzx + 19.19);
    return fract((p.x + p.y) * p.z);
  }

  float flatDisc(vec3 dir, vec3 centerDir, float halfSize) {
    vec3 d = normalize(dir);
    vec3 c = normalize(centerDir);
    if (dot(d, c) < 0.7) return 0.0;
    vec3 refUp = abs(c.y) > 0.95 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0);
    vec3 right = normalize(cross(refUp, c));
    vec3 up = cross(c, right);
    return (abs(dot(d, right)) < halfSize && abs(dot(d, up)) < halfSize) ? 1.0 : 0.0;
  }

  void main() {
    vec3 dir = normalize(vDir);
    float h = clamp(dir.y, 0.0, 1.0);
    vec3 col = mix(uHorizonColor, uZenithColor, pow(h, 0.58));

    if (dir.y < 0.0) {
      col = mix(uHorizonColor, uHorizonColor * 0.72, clamp(-dir.y * 2.5, 0.0, 1.0));
    }

    float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
    col += vec3(1.0, 0.86, 0.58) * pow(sunDot, 16.0) * 0.28 * smoothstep(-0.15, 0.2, uSunDir.y);

    float sunDisc = flatDisc(dir, uSunDir, 0.068);
    float sunHalo = flatDisc(dir, uSunDir, 0.088);
    col = mix(col, mix(col, vec3(1.0, 0.94, 0.68), 0.35), sunHalo * (1.0 - sunDisc));
    col = mix(col, vec3(1.0, 0.97, 0.82), sunDisc);

    vec3 moonDir = -uSunDir;
    float moonDisc = flatDisc(dir, moonDir, 0.052);
    float moonHalo = flatDisc(dir, moonDir, 0.072);
    col = mix(col, mix(col, vec3(0.76, 0.84, 0.98), 0.25), moonHalo * (1.0 - moonDisc));
    col = mix(col, vec3(0.90, 0.94, 1.0), moonDisc);

    if (uStarAlpha > 0.01 && dir.y > 0.04) {
      vec3 cell = floor(dir * 165.0);
      float r = hash3(cell);
      if (r > 0.992) {
        float twinkle = 0.60 + 0.40 * sin(uTime * 2.6 + r * 92.8);
        col += vec3(0.92, 0.96, 1.0) * uStarAlpha * twinkle * 0.9 * smoothstep(0.04, 0.24, dir.y);
      }
    }

    gl_FragColor = vec4(col, 1.0);
  }
`;
