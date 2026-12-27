export const accretionDiskVertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vPos;

  void main() {
    vUv = uv;
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const accretionDiskFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  uniform float uInnerRadius;
  uniform float uOuterRadius;

  varying vec2 vUv;
  varying vec3 vPos;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amp = 0.52;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 3; i++) {
      value += amp * noise(p);
      p = rot * p * 2.08;
      amp *= 0.5;
    }
    return value;
  }

  void main() {
    float r = length(vPos.xy);
    float normR = (r - uInnerRadius) / max(0.001, (uOuterRadius - uInnerRadius));

    if (normR < 0.0 || normR > 1.0) discard;

    float angle = atan(vPos.y, vPos.x);

    // Differential Keplerian-inspired swirl: inner edge spins faster than outer edge
    float swirl = angle + (1.0 / (normR + 0.24)) * 2.1 - uTime * (0.42 + (1.0 - normR) * 0.65);

    // Seamless polar sampling via cos/sin
    vec2 polarA = vec2(cos(swirl), sin(swirl)) * (1.8 + normR * 5.2);
    vec2 polarB = vec2(cos(swirl * 2.0 - uTime * 0.2), sin(swirl * 2.0 - uTime * 0.2)) * (2.6 + normR * 8.0);

    float wisps = fbm(polarA);
    float fineStreaks = fbm(polarB + vec2(wisps * 1.4, -wisps * 0.9));

    // Fine concentric orbital striations matching the monochrome graphic feel
    float striations = 0.5 + 0.5 * sin(normR * 110.0 + wisps * 6.5 - uTime * 1.8);
    striations = pow(striations, 2.2) * 0.35;

    // Relativistic-style brightness asymmetry: slightly brighter foreground wings
    float doppler = 0.78 + 0.28 * cos(angle + 0.65);

    // Sharp inner rim near the photon sphere, long wispy outer falloff
    float innerFade = smoothstep(0.0, 0.075, normR);
    float outerFade = pow(1.0 - normR, 1.85);
    float coreBand = exp(-normR * 5.5) * 1.15;

    float density = innerFade * outerFade * (0.42 + wisps * 0.78 + fineStreaks * 0.42 + striations) * doppler;
    float alpha = clamp((density + coreBand * innerFade * 0.65) * uOpacity, 0.0, 1.0);

    // Strictly monochrome white-to-silver luminance
    float lum = mix(0.62, 1.0, clamp(coreBand + fineStreaks * 0.55 + (1.0 - normR) * 0.35, 0.0, 1.0));
    vec3 color = vec3(lum);

    gl_FragColor = vec4(color, alpha);
  }
`;

export const photonHaloVertexShader = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const photonHaloFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;

  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(41.3, 289.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec2 centered = (vUv - 0.5) * 2.0;
    float dist = length(centered);
    float angle = atan(centered.y, centered.x);

    // Crisp inner photon ring right around the event horizon shadow
    float ringCenter = 0.42;
    float mainRing = exp(-pow((dist - ringCenter) * 18.0, 2.0));
    float innerEdge = exp(-pow((dist - (ringCenter - 0.04)) * 48.0, 2.0)) * 0.95;

    // Soft outer luminous halo with fine concentric gravitational lensing arcs
    float outerBloom = exp(-max(0.0, dist - ringCenter) * 6.2) * step(ringCenter - 0.05, dist) * 0.48;

    float arcWave = noise(vec2(cos(angle) * 3.0 + uTime * 0.14, sin(angle) * 3.0 - uTime * 0.11));
    float microRings = pow(0.5 + 0.5 * sin(dist * 96.0 + arcWave * 2.8 - uTime * 0.8), 3.0);
    float lensingStreaks = microRings * exp(-max(0.0, dist - ringCenter) * 5.0) * smoothstep(ringCenter - 0.02, ringCenter + 0.03, dist) * 0.34;

    // Subtle dark cutout inside the exact event horizon sphere radius
    float shadowCut = smoothstep(ringCenter - 0.075, ringCenter - 0.02, dist);

    // Slight top/bottom brightening where lensed disk light arcs over the sphere
    float verticalBias = 0.82 + 0.24 * abs(sin(angle));

    // Gentle vignette so the billboard plane edges never show
    float edgeMask = 1.0 - smoothstep(0.75, 1.0, dist);

    float intensity = (mainRing * 0.95 + innerEdge * 0.72 + outerBloom + lensingStreaks) * shadowCut * verticalBias * edgeMask;
    float alpha = clamp(intensity * uOpacity, 0.0, 1.0);

    vec3 color = vec3(mix(0.78, 1.0, clamp(mainRing + innerEdge, 0.0, 1.0)));
    gl_FragColor = vec4(color, alpha);
  }
`;

export const lensingArchVertexShader = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const lensingArchFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;

  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;

    // Warped Gaussian profile curving over the black hole silhouette like gravitational lensing
    float warpWidth = 0.42;
    float archOffset = 0.42 * exp(-pow(p.x / warpWidth, 2.0));
    float upperDist = abs(p.y - archOffset);
    float lowerDist = abs(p.y + archOffset * 0.52);

    float flow = noise(vec2(p.x * 6.5 - uTime * 0.35, p.y * 8.0 + uTime * 0.12));
    float fineFlow = noise(vec2(p.x * 14.0 - uTime * 0.65, p.y * 16.0));

    float upperBand = exp(-pow(upperDist * (8.5 + abs(p.x) * 6.0), 2.0)) * (0.55 + flow * 0.6 + fineFlow * 0.3);
    float lowerBand = exp(-pow(lowerDist * (10.0 + abs(p.x) * 7.0), 2.0)) * (0.35 + flow * 0.45);

    // Mask out inside the central event horizon circle
    float holeRadius = 0.31;
    float holeMask = smoothstep(holeRadius - 0.03, holeRadius + 0.04, length(p * vec2(1.65, 1.0)));

    float horizFade = 1.0 - smoothstep(0.62, 0.98, abs(p.x));
    float vertFade = 1.0 - smoothstep(0.68, 0.98, abs(p.y));

    // Only emphasize the arched crown above and faint crescent below
    float crownWeight = smoothstep(0.02, 0.25, p.y) * 0.9 + smoothstep(-0.02, -0.22, p.y) * 0.32;

    float alpha = (upperBand + lowerBand * 0.65) * crownWeight * holeMask * horizFade * vertFade * uOpacity;
    gl_FragColor = vec4(vec3(0.95), clamp(alpha * 0.72, 0.0, 1.0));
  }
`;
