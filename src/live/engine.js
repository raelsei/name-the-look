import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { build, height, PX, U } from './world.js';

const c = h => new THREE.Color(h);
// Sun height and direction in degrees, then colours. Everything between two hours is mixed.
const hours = [
  { h: 12, el: 52, az: 125, sun: c('#fff3df'), power: 3.6, top: c('#2f6fb8'), hor: c('#a9cbe2'), glow: c('#fff0d0'), env: .95, night: 0, fog: .55 },
  { h: 16, el: 36, az: 40, sun: c('#ffe2b4'), power: 3.6, top: c('#336fae'), hor: c('#bfd0d6'), glow: c('#ffe0a8'), env: .9, night: 0, fog: .7 },
  { h: 18.2, el: 8.5, az: -43, sun: c('#ffa65c'), power: 4.2, top: c('#345b8c'), hor: c('#e6b08c'), glow: c('#ff9648'), env: 1.25, night: .25, fog: 1 },
  { h: 19.4, el: 1.5, az: -47, sun: c('#ff6a3a'), power: 1.2, top: c('#27395f'), hor: c('#b87474'), glow: c('#ff6236'), env: 1.2, night: .8, fog: 1.1 },
  { h: 20.4, el: 16, az: -30, sun: c('#7f9fe0'), power: .02, top: c('#101c3c'), hor: c('#34426a'), glow: c('#4a5c96'), env: .8, night: 1, fog: 1.1 },
  { h: 22.5, el: 24, az: -20, sun: c('#8fb0ff'), power: .62, top: c('#070e22'), hor: c('#1c2c4e'), glow: c('#8fa8e0'), env: .85, night: 1, fog: 1.1 },
  { h: 24, el: 30, az: -8, sun: c('#8fb0ff'), power: .62, top: c('#060c1e'), hor: c('#182746'), glow: c('#8fa8e0'), env: .85, night: 1, fog: 1.1 },
];
const at = hour => {
  const i = Math.max(1, hours.findIndex(k => k.h >= hour)), a = hours[i - 1], b = hours[i], t = (hour - a.h) / (b.h - a.h), o = {};
  for (const k in a) o[k] = a[k].isColor ? a[k].clone().lerp(b[k], t) : a[k] + (b[k] - a[k]) * t;
  return o;
};

const VERT = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const DEPTH = `uniform sampler2D tDepth; uniform mat4 uInv; uniform float uNear, uFar; float raw(vec2 u){ return texture2D(tDepth, u).r; }
float eyeZ(float d){ return uNear * uFar / (uFar - d * (uFar - uNear)); }
vec3 viewPos(vec2 u, float d){ vec4 p = uInv * vec4(vec3(u, d) * 2. - 1., 1.); return p.xyz / p.w; }
float dither(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }`;
const pass = (fragmentShader, uniforms) => { const q = new FullScreenQuad(new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: `varying vec2 vUv;\n${fragmentShader}`, uniforms: Object.fromEntries(Object.entries(uniforms).map(([k, v]) => [k, v?.isShared ? v.ref : { value: v }])), depthTest: false, depthWrite: false })); q.u = q.material.uniforms; return q; };

export function start(canvas, { small, home, onFrame }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.info.autoReset = false;
  const w = build({ small }), camera = new THREE.PerspectiveCamera(38, 1, .1, 900), controls = new OrbitControls(camera, canvas);
  camera.layers.enable(1);
  Object.assign(controls, { enableDamping: true, dampingFactor: .06, enablePan: false, minDistance: 7, maxDistance: 24, minPolarAngle: .75, maxPolarAngle: 1.53, minAzimuthAngle: -.9, maxAzimuthAngle: 1.15, rotateSpeed: .5 });
  controls.enableZoom = !home;
  controls.target.set(-1, 1.75, .5); camera.position.set(7.6, 2.7, 17.5); controls.update();

  const rt = (o = {}) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false, ...o });
  const withDepth = samples => rt({ depthBuffer: true, samples, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) });
  const T = { before: withDepth(0), hard: withDepth(0), soft: withDepth(4), half: rt(), a: rt(), b: rt() };
  const cam = { uInv: { isShared: true, ref: { value: camera.projectionMatrixInverse } }, uNear: camera.near, uFar: camera.far };
  // Ambient occlusion in red, light shafts in green. Half size.
  const half = pass(`${DEPTH} uniform vec2 uPx, uSunAt; uniform float uAO, uShaft, uAspect;
    void main(){ float d = raw(vUv), ao = 1., sh = 0.; float n0 = dither(gl_FragCoord.xy);
      if (uAO > 0. && d < 1.) { vec3 p = viewPos(vUv, d); vec3 px = viewPos(vUv + vec2(uPx.x, 0.), raw(vUv + vec2(uPx.x, 0.))) - p, mx = p - viewPos(vUv - vec2(uPx.x, 0.), raw(vUv - vec2(uPx.x, 0.)));
        vec3 py = viewPos(vUv + vec2(0., uPx.y), raw(vUv + vec2(0., uPx.y))) - p, my = p - viewPos(vUv - vec2(0., uPx.y), raw(vUv - vec2(0., uPx.y)));
        vec3 n = normalize(cross(abs(px.z) < abs(mx.z) ? px : mx, abs(py.z) < abs(my.z) ? py : my)); float occ = 0., R = .55, r = min(R / -p.z * 1.4, .12);
        for (int i = 0; i < 14; i++) { float k = (float(i) + n0) / 14., a = float(i) * 2.399 + n0 * 6.283; vec2 u = vUv + vec2(cos(a) / uAspect, sin(a)) * r * k; vec3 v = viewPos(u, raw(u)) - p; float l = length(v); occ += max(dot(n, v / max(l, 1e-4)) - .12, 0.) * smoothstep(R * 1.6, R * .2, l); }
        ao = pow(clamp(1. - occ / 14. * 2.6, 0., 1.), 1.5); }
      if (uShaft > 0.) { vec2 st = (uSunAt - vUv) / 28., u = vUv + st * n0; float g = 1.; for (int i = 0; i < 28; i++) { vec2 q = clamp(u, 0., 1.); sh += step(.99999, raw(q)) * g; g *= .96; u += st; } sh *= uShaft / 17. * exp(-length((uSunAt - vUv) * vec2(uAspect, 1.)) * 1.5); }
      gl_FragColor = vec4(ao, sh, 0., 1.); }`, { tDepth: null, uPx: new THREE.Vector2(), uSunAt: new THREE.Vector2(), uAO: 0, uShaft: 0, uAspect: 1, ...cam });
  const S = k => ({ isShared: true, ref: U[k] });
  const air = pass(`${DEPTH} uniform sampler2D tScene, tHalf; uniform vec2 uPx; uniform mat4 uCam; uniform vec3 uEye, uTop, uHor, uGlow, uSun, uLamp, uLampColor; uniform float uAerial, uMist, uVol, uFog, uTime;
    float h31(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
    float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h31(vec3(i, 1.)), h31(vec3(i + vec2(1, 0), 1.)), f.x), mix(h31(vec3(i + vec2(0, 1), 1.)), h31(vec3(i + 1., 1.)), f.x), f.y); }
    void main(){ vec3 col = texture2D(tScene, vUv).rgb; float d = raw(vUv), z = eyeZ(d); vec2 ah = vec2(0.); float ws = 0.;
      for (int x = -2; x < 2; x++) for (int y = -2; y < 2; y++) { vec2 u = vUv + (vec2(x, y) + .5) * uPx * 2.; float k = 1. / (.02 + abs(eyeZ(raw(u)) - z) / z * 8.); ah += texture2D(tHalf, u).rg * k; ws += k; } ah /= ws;
      vec3 v = viewPos(vUv, min(d, .99999)); vec3 dir = normalize(mat3(uCam) * v); float dist = d >= 1. ? 400. : length(v); vec3 wp = uEye + dir * dist;
      col *= mix(1., ah.r, exp(-dist * .02));
      float s = max(dot(dir, uSun), 0.); vec3 haze = mix(uHor * .95, uTop, .12) + uGlow * pow(s, 6.) * .3;
      if (d < 1.) col = mix(col, haze, (1. - exp(-max(dist - 14., 0.) * .009 * uFog)) * uAerial * .93);
      if (uMist > 0.) { float k = 1.5, y0 = uEye.y, dy = dir.y; float reach = min(dist, 160.); float amt = exp(-k * max(y0, 0.)) * (abs(dy) < 1e-3 ? reach : (1. - exp(-clamp(k * dy * reach, -14., 40.))) / (k * dy));
        float drift = n2(wp.xz * .12 + uTime * .06) * .7 + n2(wp.xz * .4 - uTime * .05) * .3; float m = 1. - exp(-amt * .075 * uFog * smoothstep(.18, .8, drift)); col = mix(col, haze * 1.02, m * uMist * .62); }
      col += uGlow * ah.g;
      if (uVol > 0.) { vec3 q = uEye - uLamp; float b = dot(dir, q), h = sqrt(max(dot(q, q) - b * b, .012)); float gl = (atan((dist + b) / h) - atan(b / h)) / h; col += uLampColor * gl * uVol; }
      gl_FragColor = vec4(max(col, 0.), 1.); }`, { tScene: null, tDepth: null, tHalf: null, uPx: new THREE.Vector2(), uCam: { isShared: true, ref: { value: camera.matrixWorld } }, uEye: { isShared: true, ref: { value: camera.position } }, uTop: S('uTop'), uHor: S('uHor'), uGlow: S('uGlow'), uSun: S('uSun'), uTime: S('uTime'), uLamp: w.lampLight.position, uLampColor: new THREE.Color(), uAerial: 0, uMist: 0, uVol: 0, uFog: 1, ...cam });
  const lens = pass(`${DEPTH} uniform sampler2D tScene; uniform vec2 uPx; uniform float uFocus, uMax;
    float coc(vec2 u){ float z = eyeZ(raw(u)); return clamp(abs(z - uFocus) / z * 1.1 - .4, 0., 1.) ; }
    void main(){ float me = coc(vUv), z = eyeZ(raw(vUv)); vec3 sum = texture2D(tScene, vUv).rgb; float w = 1.; float n = dither(gl_FragCoord.xy) * 6.283;
      for (int i = 1; i < 40; i++) { float r = sqrt(float(i) / 40.) * uMax, a = float(i) * 2.399 + n; vec2 u = vUv + vec2(cos(a), sin(a)) * r * uPx; float k = coc(u); if (eyeZ(raw(u)) > z) k = min(k, me); float o = smoothstep(r - 1.5, r + .5, k * uMax); sum += min(texture2D(tScene, u).rgb, 14.) * o; w += o; }
      gl_FragColor = vec4(sum / w, 1.); }`, { tScene: null, tDepth: null, uPx: new THREE.Vector2(), uFocus: 18, uMax: 10, ...cam });
  const last = pass(`${DEPTH} uniform sampler2D tScene, tBefore; uniform vec2 uSize; uniform float uSplit, uTone, uGrade, uFilm, uPixel, uDither, uLine, uTime, uExposure, uNight;
    vec3 agx(vec3 v){ const mat3 I = mat3(.856627153315983, .137318972929847, .11189821299995, .0951212405381588, .761241990602591, .0767994186031903, .0482516061458583, .101439036467562, .811302368396859), O = mat3(1.1271005818144368, -.1413297634984383, -.14132976349843826, -.11060664309660323, 1.157823702216272, -.11060664309660294, -.016493938717834573, -.016493938717834257, 1.2519364065950405);
      const mat3 L = mat3(.6274, .0691, .0164, .3293, .9195, .0880, .0433, .0113, .8956), B = mat3(1.6605, -.1246, -.0182, -.5876, 1.1329, -.1006, -.0728, -.0083, 1.1187);
      v = I * (L * v); v = clamp((log2(max(v, 1e-10)) + 12.47393) / (4.026069 + 12.47393), 0., 1.); vec3 x2 = v * v, x4 = x2 * x2; v = 15.5 * x4 * x2 - 40.14 * x4 * v + 31.96 * x4 - 6.868 * x2 * v + .4298 * x2 + .1191 * v - .00232;
      float l = dot(v, vec3(.2126, .7152, .0722)); v = l + (pow(max(v, 0.), vec3(1.22)) - l) * 1.32; v = O * v; v = pow(max(v, 0.), vec3(2.2)); return clamp(B * v, 0., 1.); }
    vec3 srgb(vec3 c){ return mix(c * 12.92, 1.055 * pow(max(c, 1e-5), vec3(1. / 2.4)) - .055, step(.0031308, c)); }
    float bayer(vec2 p){ vec2 a = floor(mod(p, 4.)); int i = int(a.x + a.y * 4.); int m[16] = int[16](0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5); return (float(m[i]) + .5) / 16.; }
    void main(){ vec2 uv = vUv;
      if (uv.x < uSplit) { gl_FragColor = vec4(srgb(clamp(texture2D(tBefore, uv).rgb * uExposure, 0., 1.)), 1.); return; }
      vec2 grid = uSize; if (uPixel > 0.) { grid = floor(uSize / max(uSize.y / 200., 1.)); uv = (floor(uv * grid) + .5) / grid; }
      vec3 c = texture2D(tScene, uv).rgb;
      if (uLine > 0.) { vec2 p = (uPixel > 0. ? 1. : max(1., uSize.y / 900.) * 1.2) / grid; float z = eyeZ(raw(uv)), l = eyeZ(raw(uv - vec2(p.x, 0.))), r = eyeZ(raw(uv + vec2(p.x, 0.))), b = eyeZ(raw(uv - vec2(0., p.y))), t = eyeZ(raw(uv + vec2(0., p.y))); float e = max(abs(l + r - 2. * z), abs(b + t - 2. * z)) / z; e = smoothstep(.012, .03, e) * (1. - smoothstep(30., 70., z)); c *= 1. - e * .88; }
      c *= uExposure; c = uTone > 0. ? agx(c * 1.25) : clamp(c, 0., 1.);
      vec3 o = srgb(c);
      if (uGrade > 0.) { float l = dot(o, vec3(.2126, .7152, .0722)); vec3 g = o + mix(vec3(-.012, .012, .035), vec3(.03, .012, -.03), smoothstep(.1, .75, l)); g = mix(vec3(l), g, 1.16); g = mix(g, g * g * (3. - 2. * g), .38); o = mix(o, g, uGrade); }
      if (uDither > 0.) { float l = pow(dot(o, vec3(.3, .55, .15)), .9), q = step(bayer(uv * grid), smoothstep(.06, .82, l)); o = mix(vec3(.13, .10, .20), vec3(.98, .86, .62), q); }
      else if (uPixel > 0.) { float n = 9.; o = floor(o * n + bayer(uv * grid)) / n; }
      if (uFilm > 0.) { float r = length((vUv - .5) * vec2(uSize.x / uSize.y, 1.)); o *= 1. - smoothstep(.45, 1.25, r) * .5; float g = fract(sin(dot(gl_FragCoord.xy + floor(uTime * 24.) * 17.3, vec2(12.9898, 78.233))) * 43758.5453) - .5; o += g * .045 * (1. - o); }
      o += (dither(gl_FragCoord.xy) - .5) / 255.;
      gl_FragColor = vec4(o, 1.); }`, { tScene: null, tBefore: null, tDepth: null, uSize: new THREE.Vector2(), uSplit: 0, uTone: 0, uGrade: 0, uFilm: 0, uPixel: 0, uDither: 0, uLine: 0, uExposure: 1, uTime: S('uTime'), ...cam });
  const bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), .34, .62, 1.15);

  // Light from the sky: the sky itself is drawn into an environment map.
  const pmrem = new THREE.PMREMGenerator(renderer), skyScene = new THREE.Scene(), dome = w.scene.children.find(m => m.material?.type === 'ShaderMaterial' && m.geometry.type === 'SphereGeometry');
  let env, envDue = 0, now = {}, hour = 18.2, on = new Set(), split = 0, scale = 1, frozen = false, time = 20, prev = performance.now(), varied = null, W = 4, H = 4, slow = 0, lastFps = 0, settled = false, resized = false, frames = 0, since = prev, running = true;
  const has = s => on.has(s);
  const cloud = new THREE.Color();
  const makeEnv = () => { const keep = [U.uGlow.value.clone(), U.uSkyOn.value, U.uClouds.value]; U.uSkyOn.value = 1; U.uClouds.value = .6; U.uGlow.value.multiplyScalar(.25); skyScene.add(dome); const next = pmrem.fromScene(skyScene, 0, .1, 10); w.scene.add(dome); [U.uGlow.value, U.uSkyOn.value, U.uClouds.value] = [U.uGlow.value.copy(keep[0]), keep[1], keep[2]]; env?.dispose(); env = next; w.scene.environment = env.texture; };

  function setHour(h) {
    hour = h; now = at(h);
    const e = now.el * Math.PI / 180, a = now.az * Math.PI / 180;
    U.uSun.value.set(Math.cos(e) * Math.sin(a), Math.sin(e), -Math.cos(e) * Math.cos(a));
    w.sun.position.copy(w.sun.target.position).addScaledVector(U.uSun.value, 50);
    envDue = 2;
  }
  // Sets every value for one side of the picture. Only numbers and visibility change, so nothing has to be compiled again.
  function apply(s) {
    const f = k => +s.has(k), rain = f('rain'), warm = s.has('colour-temperature');
    U.uBump.value = f('normal-map'); U.uRough.value = f('roughness-map'); U.uWind.value = f('wind') * (1 + rain * .8); U.uSnow.value = f('snow-cover'); U.uWet.value = f('wetness'); U.uToon.value = f('toon-shading');
    U.uSkyOn.value = f('sky-scattering'); U.uClouds.value = f('clouds') * (rain ? 1.1 : 1); U.uStars.value = f('sky-scattering') * now.night * (now.sun.b > now.sun.r ? 1 : 0); U.uRefl.value = f('reflections'); U.uWaves.value = f('water-waves'); U.uDepth.value = f('water-depth'); U.uRain.value = rain;
    // Rain clouds take the colour out of the sky.
    const grey = (to, from, dim) => { to.copy(from); if (rain) { const l = (from.r * .3 + from.g * .55 + from.b * .15) * dim; to.lerp(cloud.setRGB(l * .82, l * .97, l * 1.2), .86); } };
    grey(U.uTop.value, now.top, 1.5); grey(U.uHor.value, now.hor, .75); grey(U.uGlow.value, now.glow, .12);
    const lum = now.sun.r * .3 + now.sun.g * .55 + now.sun.b * .15;
    warm ? w.sun.color.copy(now.sun) : w.sun.color.setScalar(lum);
    w.sun.intensity = now.power * (rain ? .1 : 1); w.sun.shadow.intensity = f('soft-shadows');
    U.uLight.value.copy(w.sun.color).multiplyScalar(w.sun.intensity);
    w.scene.environmentIntensity = s.has('environment-light') ? now.env * 1.15 : 0;
    w.flat.intensity = s.has('environment-light') ? 0 : 1.3 * (now.hor.r * .3 + now.hor.g * .5 + now.hor.b * .2);
    const lit = f('emission') * now.night, flick = 1 + Math.sin(time * 9) * .02 + Math.sin(time * 23) * .015;
    w.pane.emissiveIntensity = lit * 3.2; w.lampGlass.emissiveIntensity = lit * 9 * flick; w.lampLight.intensity = lit * 11 * flick; w.porch.intensity = lit * 7; w.roomSide.intensity = lit * 5;
    w.field.visible = s.has('grass'); w.rocks.visible = w.reeds.visible = s.has('scatter');
    w.forest.visible = s.has('scatter') && s.has('instancing'); w.single.visible = s.has('scatter') && !s.has('instancing');
    w.smoke.visible = w.motes.visible = s.has('particles'); w.motes.visible &&= !rain; w.rain.visible = !!rain; w.birds.visible = s.has('ambient-life') && now.night < .9;
    w.choose(s.has('bevel'), s.has('variation'));
    const v = s.has('variation'); if (varied !== v) { varied = v; w.plantTrees(v); }
  }
  function size() {
    const box = canvas.parentElement.getBoundingClientRect(); if (!box.width || !box.height) return;
    const px = Math.min(devicePixelRatio, small ? 1.4 : 1.75) * scale;
    renderer.setPixelRatio(px); renderer.setSize(box.width, box.height, false);
    [W, H] = [canvas.width, canvas.height]; camera.aspect = W / H; camera.fov = W < H * 1.2 ? 50 : home ? 34 : 38;
    // On the home page the words are on the left (or below, on a phone), so the hut moves out of their way.
    if (home) W > H ? camera.setViewOffset(W, H, -W * .17, H * .03, W, H) : camera.setViewOffset(W, H, 0, H * .2, W, H);
    camera.updateProjectionMatrix();
    const k = has('render-scale') ? .6 : 1, a = Math.max(2, Math.round(W * k)), b = Math.max(2, Math.round(H * k)), ha = a >> 1, hb = b >> 1;
    T.before.setSize(W, H); T.hard.setSize(a, b); T.soft.setSize(a, b); T.a.setSize(a, b); T.b.setSize(a, b); T.half.setSize(ha, hb); bloom.setSize(a, b);
    half.u.uPx.value.set(1 / ha, 1 / hb); half.u.uAspect.value = a / b; air.u.uPx.value.set(1 / a, 1 / b); lens.u.uPx.value.set(1 / a, 1 / b); lens.u.uMax.value = b / 95; last.u.uSize.value.set(W, H);
  }
  const target = new THREE.Vector3();
  function frame(t) {
    if (!running) return;
    if (resized) { resized = false; size(); }
    const dt = Math.min(.05, (t - prev) / 1000); prev = t; if (!frozen) time += dt; U.uTime.value = time;
    controls.update();
    w.boat.position.y = -.12 + Math.sin(time * 1.1) * .025; w.boat.rotation.z = Math.sin(time * .9) * .022;
    if (envDue && !--envDue) makeEnv();
    const scissor = (r, x, width) => { r.scissorTest = split > 0 && split < 1; r.scissor.set(x, 0, width, r.height); };
    renderer.info.reset();
    if (split > 0) { apply(new Set()); scissor(T.before, 0, Math.ceil(split * T.before.width)); renderer.shadowMap.autoUpdate = false; renderer.setRenderTarget(T.before); renderer.render(w.scene, camera); renderer.shadowMap.autoUpdate = true; renderer.info.reset(); }
    apply(on);
    const main = has('anti-aliasing') ? T.soft : T.hard;
    if (split < 1) {
      scissor(main, Math.floor(split * main.width), main.width); renderer.setRenderTarget(main); renderer.render(w.scene, camera);
    }
    const info = { calls: renderer.info.render.calls, triangles: renderer.info.render.triangles };
    if (split < 1) {
      target.copy(U.uSun.value).multiplyScalar(300).add(camera.position); const front = target.clone().applyMatrix4(camera.matrixWorldInverse).z < 0; target.project(camera);
      const edge = Math.max(0, 1 - Math.max(0, Math.max(Math.abs(target.x), Math.abs(target.y)) - 1) / .9);
      Object.assign(half.u.tDepth, { value: main.depthTexture }); half.u.uAO.value = +has('ambient-occlusion'); half.u.uShaft.value = has('volumetric-fog') && front ? edge * (has('rain') ? 0 : .4) * (1 - now.night * .4) : 0; half.u.uSunAt.value.set(target.x / 2 + .5, target.y / 2 + .5);
      renderer.setRenderTarget(T.half); half.render(renderer);
      air.u.tScene.value = main.texture; air.u.tDepth.value = main.depthTexture; air.u.tHalf.value = T.half.texture; air.u.uAerial.value = +has('aerial-perspective'); air.u.uMist.value = +has('height-fog'); air.u.uFog.value = now.fog * (has('rain') ? 2 : 1); air.u.uVol.value = +has('volumetric-fog'); air.u.uLampColor.value.copy(w.lampLight.color).multiplyScalar(w.lampLight.intensity * .006);
      renderer.setRenderTarget(T.a); air.render(renderer);
      let out = T.a;
      if (has('depth-of-field')) { lens.u.tScene.value = T.a.texture; lens.u.tDepth.value = main.depthTexture; lens.u.uFocus.value = camera.position.distanceTo(controls.target); renderer.setRenderTarget(T.b); lens.render(renderer); out = T.b; }
      if (has('bloom')) bloom.render(renderer, null, out, dt, false);
      last.u.tScene.value = out.texture; last.u.tDepth.value = main.depthTexture;
    }
    Object.assign(last.u.uTone, { value: +has('tone-mapping') }); last.u.uGrade.value = +has('colour-grading'); last.u.uFilm.value = +has('film-effects'); last.u.uPixel.value = +has('pixel-art-3d'); last.u.uDither.value = +has('dithering'); last.u.uLine.value = +has('outlines');
    last.u.uExposure.value = 1 + now.night * (now.power < 1 ? .5 : .1) + (1 - now.night) * .4 * THREE.MathUtils.smoothstep(now.el, 9, 34); last.u.uSplit.value = split; last.u.tBefore.value = T.before.texture;
    renderer.setRenderTarget(null); last.render(renderer);
    frames++;
    if (t - since > 500) {
      const fps = frames * 1000 / (t - since); frames = 0; since = t; onFrame({ fps, ...info });
      // A slow device gets fewer pixels, never fewer techniques. If fewer pixels do not help, the screen itself is limited: go back.
      if (!settled) {
        slow = fps < 40 ? slow + 1 : 0;
        if (slow > 3) {
          if (fps < lastFps * 1.1) { scale /= .8; settled = true; } else if (scale > .45) { lastFps = fps; scale *= .8; } else settled = true;
          slow = 0; size();
        }
      }
    }
  }
  const resize = new ResizeObserver(() => { resized = true; }); resize.observe(canvas.parentElement);
  setHour(hour); apply(on); size();
  renderer.setAnimationLoop(frame);
  return {
    set(next) { const was = has('render-scale'), wet = has('rain'); on = new Set(next); if (wet !== has('rain')) envDue = 2; if (was !== has('render-scale')) size(); },
    setHour, setSplit(v) { split = v; }, freeze(v) { frozen = v; },
    pause(v) { if (running === !v) return; running = !v; prev = since = performance.now(); frames = 0; },
    picture() { running = true; frame(performance.now()); return new Promise(r => canvas.toBlob(r, 'image/png')); },
    hour: () => hour, view(x, y, z) { camera.position.set(x, y, z); controls.update(); },
  };
}
