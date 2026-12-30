import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Water } from 'three/addons/objects/Water.js';

// Everything here is built from code: no model and no picture is loaded.
let seed = 7;
const rnd = (a = 1, b = 0) => { seed = (seed * 16807) % 2147483647; return b + (a - b) * (seed / 2147483647); };
const mix = (a, b, t) => a + (b - a) * t, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return mix(mix(hash(i, j), hash(i + 1, j), u), mix(hash(i, j + 1), hash(i + 1, j + 1), u), v); };
const fbm = (x, y, n = 4) => { let s = 0, a = .5; for (let k = 0; k < n; k++) { s += a * noise(x, y); x = x * 2.03 + 17; y = y * 2.03 + 9; a *= .5; } return s; };

const HUT = { x: -2.2, z: -3.4, y: .75 };
export function height(x, z) {
  const bank = -z * .3 - .1 + (fbm(x * .16 + 5, z * .16) - .47) * 3.2 + smooth(5, 16, Math.abs(x + 1)) * 1.1 - smooth(4, 14, z) * .8;
  let h = bank < 0 ? Math.max(-3.4, bank * .75) : 1.05 * (1 - Math.exp(-bank * 1.1));
  const far = Math.hypot(x * .8, Math.min(0, z + 4));
  const ridge = 1 - Math.abs(fbm(x * .028 + 3, z * .028 + 8, 5) * 2 - 1);
  // A valley where the evening sun goes down.
  const turn = Math.atan2(x + 1, -z + 6) * 57.3, valley = 1 - .86 * Math.exp(-(((turn + 43) / 15) ** 2));
  if (bank > 0) h += smooth(13, 75, far) * (ridge * ridge * 26 + 2) * smooth(-2, -14, z) * valley;
  const nearHut = 1 - smooth(3.6, 6.2, Math.hypot(x - HUT.x, (z - HUT.z) * 1.1));
  return mix(h, HUT.y, nearHut * (h > -.4 ? 1 : 0));
}

// Values shared by every material. Switching a technique changes a number here, never the shader.
export const U = Object.fromEntries(['uBump', 'uRough', 'uWind', 'uTime', 'uSnow', 'uWet', 'uToon', 'uVary', 'uSkyOn', 'uClouds', 'uStars', 'uRefl', 'uWaves', 'uDepth', 'uRain', 'uMotes', 'uSmoke'].map(k => [k, { value: 0 }]));
Object.assign(U, { uTop: { value: new THREE.Color() }, uHor: { value: new THREE.Color() }, uGlow: { value: new THREE.Color() }, uSun: { value: new THREE.Vector3(0, 1, 0) }, uLight: { value: new THREE.Color() } });

const NOISE = /* glsl */`
float h31(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float n3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + vec3(1,1,1)), f.x), f.y), f.z); }
float f3(vec3 p){ return n3(p) * .5 + n3(p * 2.1 + 7.) * .27 + n3(p * 4.3 + 3.) * .15 + n3(p * 8.7) * .08; }`;

// kind: what the surface noise looks like. sway: how the wind moves it.
function dress(options, { kind = 'stone', sway = '', extra = {} } = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .82, ...options });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U, extra);
    s.vertexShader = `attribute vec3 grain; varying vec3 vGrain, vW, vUpN; uniform float uTime, uWind, uVary;\n` + s.vertexShader
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vGrain = grain;
        vec3 root = vec3(0.);
        #ifdef USE_INSTANCING
          root = instanceMatrix[3].xyz;
        #else
          root = modelMatrix[3].xyz;
        #endif
        float gust = sin(uTime * 1.3 + root.x * .35 + root.z * .22) * .6 + sin(uTime * 2.9 + root.x * 1.1) * .25 + .5;
        ${sway}`)
      .replace('#include <project_vertex>', `#include <project_vertex>
        vec4 wp = vec4(transformed, 1.); vec3 wn = objectNormal;
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp; wn = mat3(instanceMatrix) * wn;
        #endif
        vW = (modelMatrix * wp).xyz; vUpN = normalize(mat3(modelMatrix) * wn);`);
    s.fragmentShader = `varying vec3 vGrain, vW, vUpN; uniform float uBump, uRough, uSnow, uWet, uToon, uTime; uniform vec3 uSun, uLight; ${NOISE}\nfloat gHeight, gSnow, gWet;\n` + s.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 gp = vGrain;
        float near = 1. - smoothstep(25., 60., length(vViewPosition));
        ${{ wood: 'gHeight = f3(gp * vec3(1.6, 22., 22.)) * .7 + f3(gp * vec3(5., 60., 60.)) * .3;',
            stone: 'gHeight = f3(vW * 3.2) * .75 + n3(vW * 17.) * .25;',
            ground: 'gHeight = f3(vW * 1.4) * .7 + n3(vW * 9.) * .3;',
            leaf: 'gHeight = n3(vW * 6.);' }[kind]}
        gHeight = mix(.5, gHeight, near);
        diffuseColor.rgb *= 1. + (gHeight - .5) * (uBump * .9 + uRough * .25);
        float shore = 1. - smoothstep(.02, .3, vW.y + (gHeight - .5) * .12);
        diffuseColor.rgb *= 1. - shore * .5 * uRough;
        gWet = uWet * smoothstep(-.2, .7, vUpN.y) * ${kind === 'leaf' ? '.35' : '1.'};
        diffuseColor.rgb *= 1. - gWet * .5;
        gSnow = uSnow * smoothstep(.35, .62, vUpN.y + (gHeight - .5) * .5) * smoothstep(.02, .3, vW.y);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86, .9, .97), gSnow);`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, clamp(roughnessFactor + (gHeight - .62) * 1.25, .16, 1.), uRough);
        roughnessFactor = mix(roughnessFactor, .32, shore * uRough);
        roughnessFactor = mix(roughnessFactor, .08 + .3 * smoothstep(.4, .62, gHeight), gWet);
        roughnessFactor = mix(roughnessFactor, .75, gSnow);`)
      .replace('#include <normal_fragment_maps>', `
        ${kind === 'leaf' ? 'normal = normalize(vNormal);' : `
        vec3 dpx = dFdx(-vViewPosition), dpy = dFdy(-vViewPosition), r1 = cross(dpy, normal), r2 = cross(normal, dpx);
        float det = dot(dpx, r1), amount = ${{ wood: '.016', stone: '.05', ground: '.07' }[kind]} * uBump * near * (1. - gSnow * .8) * (1. - gWet * .6);
        vec3 slope = sign(det) * (dFdx(gHeight) * r1 + dFdy(gHeight) * r2) * amount;
        normal = normalize(abs(det) * normal - slope + normal * 1e-9);`}`)
      .replace('#include <opaque_fragment>', `
        ${kind === 'leaf' ? 'vec3 away = normalize(vW - cameraPosition); outgoingLight += diffuseColor.rgb * uLight * (pow(max(dot(away, uSun), 0.), 4.) * .5 + .04) * smoothstep(0., .5, vGrain.y) * (1. - gSnow);' : ''}
        if (uToon > 0.) { float l = max(dot(outgoingLight, vec3(.3, .55, .15)), 1e-4), x = log2(l) * 1.1; x = floor(x) + smoothstep(.42, .58, fract(x)); outgoingLight = mix(outgoingLight, outgoingLight / l * exp2(x / 1.1), uToon); }
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => kind + sway;
  return m;
}

const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), ER = new THREE.Euler(), V = new THREE.Vector3(), ONE = new THREE.Vector3(1, 1, 1), C = new THREE.Color();
const paint = (g, color, grain) => {
  const n = g.attributes.position.count, c = new Float32Array(n * 3), p = g.attributes.position;
  C.set(color);
  for (let i = 0; i < n; i++) c.set([C.r, C.g, C.b], i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  if (!g.attributes.grain) g.setAttribute('grain', new THREE.BufferAttribute(grain ?? Float32Array.from(p.array), 3));
  g.deleteAttribute('uv');
  return g;
};

// A thing made of boxes is built four times: with and without bevels, with and without variation.
function boxes(parts, material) {
  const make = (bevel, vary) => mergeGeometries(parts.map(b => {
    const [w, h, d] = b.s, r = Math.min(.035, Math.min(w, h, d) * .28);
    const g = bevel ? new RoundedBoxGeometry(w, h, d, 1, r) : new THREE.BoxGeometry(w, h, d).toNonIndexed();
    const long = w >= h && w >= d ? 0 : h >= d ? 1 : 2, p = g.attributes.position, grain = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) { const v = [p.getX(i), p.getY(i), p.getZ(i)]; grain.set([v[long] + b.o, v[(long + 1) % 3] + b.o * 3, v[(long + 2) % 3]], i * 3); }
    C.set(b.c); if (vary) C.offsetHSL(b.v[0] * .02, b.v[1] * .08, b.v[2] * .075);
    paint(g, C.getHex(), grain);
    const k = vary ? b.loose ?? 1 : 0;
    ER.set(b.r[0] + b.v[3] * .022 * k, b.r[1] + b.v[4] * .022 * k, b.r[2] + b.v[5] * .018 * k);
    V.set(b.p[0] + b.v[4] * .012 * k, b.p[1] + b.v[5] * .01 * k, b.p[2] + b.v[3] * .012 * k);
    g.applyMatrix4(M.compose(V, Q.setFromEuler(ER), ONE));
    return g;
  }));
  const sets = [[make(false, false), make(false, true)], [make(true, false), make(true, true)]];
  const mesh = new THREE.Mesh(sets[1][1], material);
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.userData.choose = (bevel, vary) => { mesh.geometry = sets[+bevel][+vary]; };
  return mesh;
}
const box = (list, s, p, c, r = [0, 0, 0], loose = 1) => list.push({ s, p, c, r, loose, o: rnd(40), v: [0, 0, 0, 0, 0, 0].map(() => rnd(1, -1)) });

function buildHut(wood, stone) {
  const w = [], s = [], W = 4.6, D = 3.6, H = 2.5, y0 = .35, wall = 0x8a5f3c, trim = 0x4c3422, roof = 0x5b4a44;
  for (const x of [-W / 2, 0, W / 2]) for (const z of [-D / 2, D / 2]) box(s, [.5, .9, .5], [x, -.1, z], 0x86837c);
  box(w, [W + .3, .16, D + .3], [0, y0, 0], trim);
  const rows = 8, bh = H / rows;
  for (let i = 0; i < rows; i++) {
    const y = y0 + .08 + bh * (i + .5), door = y < y0 + 2.05, win = y > y0 + 1 && y < y0 + 2.05;
    // front: door at -1, window at 1.1
    if (door) { box(w, [.8, bh * .97, .1], [-W / 2 + .4, y, D / 2], wall); win ? (box(w, [.95, bh * .97, .1], [.12, y, D / 2], wall), box(w, [.62, bh * .97, .1], [W / 2 - .31, y, D / 2], wall)) : box(w, [W / 2 + .35, bh * .97, .1], [W / 4 - .175, y, D / 2], wall); }
    else box(w, [W, bh * .97, .1], [0, y, D / 2], wall);
    box(w, [W, bh * .97, .1], [0, y, -D / 2], wall);
    box(w, [.1, bh * .97, D], [-W / 2, y, 0], wall);
    if (win) for (const z of [-1, 1]) box(w, [.1, bh * .97, D / 2 - .5], [W / 2, y, z * (D / 4 + .25)], wall);
    else box(w, [.1, bh * .97, D], [W / 2, y, 0], wall);
  }
  for (const x of [-1, 1]) for (const z of [-1, 1]) box(w, [.2, H + .1, .2], [x * W / 2, y0 + H / 2 + .08, z * D / 2], trim, [0, 0, 0], .3);
  const top = y0 + H + .1, rise = 1.75, slope = Math.atan2(rise, D / 2 + .1);
  for (let i = 0; i < 6; i++) { const t = (i + .5) / 6; for (const x of [-1, 1]) box(w, [.1, rise / 6 * .97, D * (1 - t) + .05], [x * W / 2, top + rise * t, 0], wall); }
  for (const side of [-1, 1]) for (let r = 0; r < 9; r++) for (let c = 0; c < 15; c++) {
    const t = (r + .4) / 9, off = r % 2 * .18;
    box(w, [.36, .055, .42], [-W / 2 - .3 + (c + .5) * .355 + off - .09, top + rise * (1 - t) - .3 * t + .13, side * (t * (D / 2 + .42))], roof, [side * (slope + .09), 0, 0], 1.7);
  }
  box(w, [W + .8, .14, .2], [0, top + rise + .2, 0], trim);
  for (const x of [-1, 1]) for (const z of [-1, 1]) box(w, [.1, .18, 2.75], [x * (W / 2 + .36), top + rise / 2 - .05, z * 1.05], trim, [z * slope, 0, 0], .3);
  // door, frames, porch
  for (let i = 0; i < 4; i++) box(w, [.225, 1.95, .07], [-1.08 + (i - 1.5) * .235, y0 + 1.05, D / 2 + .01], 0x3f6b66, [0, 0, 0], .3);
  for (const x of [-1.62, -.54]) box(w, [.12, 2.1, .18], [x, y0 + 1.1, D / 2 + .02], trim, [0, 0, 0], .3);
  box(w, [1.3, .14, .2], [-1.08, y0 + 2.14, D / 2 + .02], trim);
  const frame = (x, z, turn) => { const f = (a, b, sx, sy) => box(w, turn ? [.18, sy, sx] : [sx, sy, .18], turn ? [x, y0 + 1.55 + b, z + a] : [x + a, y0 + 1.55 + b, z], trim, [0, 0, 0], .2);
    f(0, .56, 1.24, .12); f(0, -.56, 1.36, .12); f(-.55, 0, .11, 1.1); f(.55, 0, .11, 1.1); f(0, 0, .05, 1); f(0, 0, 1, .05); };
  frame(1.14, D / 2 + .02, false); frame(W / 2 + .02, 0, true);
  for (let i = 0; i < 6; i++) box(w, [W + .3, .09, .22], [0, y0 + .02, D / 2 + .3 + i * .235], 0x7a5d41);
  for (const x of [-W / 2, -.1, W / 2]) { box(w, [.13, 2.3, .13], [x, y0 + 1.2, D / 2 + 1.5], trim, [0, 0, 0], .3); box(s, [.3, .8, .3], [x, 0, D / 2 + 1.5], 0x86837c); }
  box(w, [W + .4, .13, .15], [0, y0 + 2.35, D / 2 + 1.5], trim, [0, 0, 0], .3);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 15; c++) box(w, [.36, .05, .46], [-W / 2 - .2 + (c + .5) * .345 + r % 2 * .1, y0 + 2.86 - r * .135, D / 2 + .2 + r * .4], roof, [.36, 0, 0], 1.7);
  // chimney
  for (let i = 0; i < 9; i++) for (const [x, z, a, b] of [[-.22, 0, .3, .62], [.2, .16, .46, .3], [.2, -.17, .46, .3]]) box(s, [a, .3, b], [1.15 + x, top + .55 + i * .26, -.62 + z], i % 2 ? 0x8b8074 : 0x77706a, [0, i % 2 * Math.PI / 2, 0], 2);
  // woodpile
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6 - r; c++) box(w, [.17, .17, .7], [W / 2 + .55 + (c + r / 2) * .19, .22 + r * .17, -.9], c % 2 ? 0x9a7048 : 0x7c5838, [0, 0, rnd(.7)], 2.5);
  return [boxes(w, wood), boxes(s, stone)];
}

function buildDock(wood) {
  const l = [];
  for (let i = 0; i < 34; i++) box(l, [1.45, .075, .235], [0, .52, i * .262], 0x8f7354, [0, 0, 0], 2);
  for (let i = 0; i < 16; i++) box(l, [.235, .075, 1.5], [-1.8 + i * .262, .52, 9.6], 0x8f7354, [0, 0, 0], 2);
  for (const x of [-.62, .62]) box(l, [.11, .14, 8.9], [x, .42, 4.4], 0x5b422c, [0, 0, 0], .2);
  for (let i = 0; i < 5; i++) for (const x of [-.74, .74]) box(l, [.17, 2.9, .17], [x, -.45, .5 + i * 2.05], 0x5b422c, [0, rnd(1), 0], 2);
  for (const [x, z] of [[-1.85, 8.95], [-1.85, 10.25], [2.2, 8.95], [2.2, 10.25]]) box(l, [.18, 3, .18], [x, -.35, z], 0x5b422c, [0, rnd(1), 0], 2);
  box(l, [.62, .5, .5], [-1.35, .82, 9.95], 0x9d7a4d, [0, .3, 0]); box(l, [.5, .42, .42], [-1.3, 1.28, 9.9], 0x86663f, [0, -.2, 0]); box(l, [.5, .44, .5], [-1.4, .79, 9.3], 0x86663f, [0, -.5, 0]);
  box(l, [.13, 2.5, .13], [1.9, 1.7, 10.1], 0x4c3422, [0, 0, 0], .2); box(l, [.75, .1, .1], [1.6, 2.9, 10.1], 0x4c3422, [0, 0, 0], .2);
  return boxes(l, wood);
}

function buildBoat(wood) {
  const l = [], g = new THREE.BufferGeometry(), pos = [], idx = [], N = 22, K = 10;
  for (let i = 0; i <= N; i++) for (let j = 0; j <= K; j++) {
    const u = i / N * 2 - 1, a = (j / K - .5) * Math.PI * .96, w = .58 * Math.pow(1 - Math.abs(u) ** 2.6, .62), k = u * u;
    pos.push(Math.sin(a) * w, .36 + k * .3 - Math.cos(a) * (.42 + .1 * (1 - k)), u * 1.75);
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < K; j++) { const a = i * (K + 1) + j, b = a + K + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  paint(g, 0x9b4a33);
  const hull = new THREE.Mesh(g, wood); hull.castShadow = hull.receiveShadow = true;
  for (const z of [-.85, 0, .85]) box(l, [.98 - Math.abs(z) * .2, .05, .26], [0, .3, z], 0xa9855a, [0, 0, 0], 1);
  for (const x of [-.25, .3]) box(l, [.05, .05, 2.1], [x, .4, .1], 0xc09a68, [0, x * .5, 0], 1);
  const group = new THREE.Group(), inside = boxes(l, wood);
  group.add(hull, inside); group.userData.choose = inside.userData.choose;
  return group;
}

function pine() {
  const parts = [paint(new THREE.CylinderGeometry(.09, .16, 1.6, 7).toNonIndexed().translate(0, .8, 0), 0x4a3526)];
  for (let i = 0; i < 7; i++) {
    const t = i / 6, r = mix(1.45, .3, t), h = mix(1.25, .8, t), n = 18, g = new THREE.ConeGeometry(r, h, n, 1, true), p = g.attributes.position;
    for (let k = 0; k < p.count; k++) if (p.getY(k) < 0) { const j = k % (n + 1) % n, s = j % 2 ? 1.14 : .74, z = hash(j, i * 7) * .2; p.setXYZ(k, p.getX(k) * (s + z), p.getY(k) - (j % 2 ? .24 : -.04) - z * .5, p.getZ(k) * (s + z)); }
    const q = g.toNonIndexed().rotateY(i * 1.7).translate(0, 1.35 + i * .62, 0); q.computeVertexNormals();
    parts.push(paint(q, new THREE.Color(0x24452f).lerp(new THREE.Color(0x4c7443), t).getHex()));
  }
  return mergeGeometries(parts.map(g => { g.deleteAttribute('uv'); return g; })).scale(1, 1.05, 1);
}

function ground(material) {
  const n = 230, g = new THREE.PlaneGeometry(2, 2, n, n).rotateX(-Math.PI / 2), p = g.attributes.position, col = new Float32Array(p.count * 3), a = new THREE.Color(), b = new THREE.Color();
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), X = Math.sign(x) * Math.abs(x) ** 1.9 * 120, Z = Math.sign(z) * Math.abs(z) ** 1.9 * 120 - 6; p.setXYZ(i, X, height(X, Z), Z); }
  g.computeVertexNormals();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), up = g.attributes.normal.getY(i), k = fbm(x * .3, z * .3);
    a.set(0x5d7a35).lerp(b.set(0x7f8a3e), k); a.lerp(b.set(0x33502f), smooth(2, 9, y));
    a.lerp(b.set(0x77716a), 1 - smooth(.68, .86, up)); a.lerp(b.set(0xb39c70), 1 - smooth(.18, .5, y + (k - .5) * .3)); a.lerp(b.set(0x4b4a3c), 1 - smooth(-1.4, -.1, y));
    // the path from the door to the dock
    a.lerp(b.set(0x9a8058), (1 - smooth(.5, 1.1, Math.abs(x - HUT.x + 1.08 + Math.sin(z) * .15))) * smooth(-2.6, -1.4, z) * .8);
    col.set([a.r, a.g, a.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('grain', p.clone()); g.deleteAttribute('uv');
  const mesh = new THREE.Mesh(g, material); mesh.receiveShadow = true; return mesh;
}

function grass(count, material) {
  const blade = new THREE.BufferGeometry(), w = .021;
  blade.setAttribute('position', new THREE.Float32BufferAttribute([-w, 0, 0, w, 0, 0, -w * .8, .5, .03, w * .8, .5, .03, 0, 1, .14], 3));
  blade.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3));
  blade.setAttribute('color', new THREE.Float32BufferAttribute([.3, .34, .22, .3, .34, .22, .72, .78, .6, .72, .78, .6, 1.25, 1.2, 1], 3));
  blade.setAttribute('grain', blade.attributes.position.clone()); blade.setIndex([0, 1, 2, 2, 1, 3, 2, 3, 4]);
  const mesh = new THREE.InstancedMesh(blade, material, count);
  let i = 0;
  for (let tries = 0; i < count && tries < count * 12; tries++) {
    const r = Math.pow(rnd(), .72) * 30, t = rnd(Math.PI * 2), x = Math.cos(t) * r, z = Math.sin(t) * r - 3, y = height(x, z), k = fbm(x * .35 + 9, z * .35);
    if (y < .34 || y > 7 || k < .36 || (Math.abs(x - HUT.x) < 2.7 && Math.abs(z - HUT.z) < 2.3) || (Math.abs(x - HUT.x + 1.08) < .7 && z > -3)) continue;
    const s = mix(.22, .62, rnd()) * mix(.6, 1.5, smooth(.36, .65, k));
    ER.set(rnd(.35, -.35), rnd(Math.PI * 2), rnd(.35, -.35)); mesh.setMatrixAt(i, M.compose(V.set(x, y - .02, z), Q.setFromEuler(ER), new THREE.Vector3(1 + r * .045, s, 1)));
    mesh.setColorAt(i, C.setHSL(mix(.2, .28, rnd()), mix(.4, .55, rnd()), mix(.26, .4, k)));
    i++;
  }
  mesh.count = i; mesh.receiveShadow = true; mesh.frustumCulled = false;
  mesh.layers.set(1); // not drawn again in the water
  return mesh;
}

function sky() {
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, depthTest: true, uniforms: U,
    vertexShader: 'varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); gl_Position = p.xyww; }',
    fragmentShader: `varying vec3 vD; uniform vec3 uTop, uHor, uGlow, uSun; uniform float uSkyOn, uClouds, uStars, uTime; ${NOISE}
    void main(){
      vec3 d = normalize(vD); float up = max(d.y, 0.), s = max(dot(d, uSun), 0.);
      vec3 c = mix(uHor, uTop, 1. - exp(-up * 4.2));
      c += uGlow * (pow(s, 5.) * .32 * exp(-up * 2.5) + pow(s, 60.) * .7 + smoothstep(.99955, .9998, s) * 24.);
      if (uStars > 0. && d.y > 0.) { vec3 q = d * 190.; float st = step(.9972, h31(floor(q))) * smoothstep(.5, .1, length(fract(q) - .5)); c += st * uStars * 1.6 * smoothstep(.02, .3, d.y); }
      if (uClouds > 0. && d.y > .015) {
        vec2 q = d.xz / (d.y + .11) * 1.15 + uTime * .008;
        float a = f3(vec3(q, uTime * .01)), b = f3(vec3(q + uSun.xz * .16, uTime * .01));
        float cov = smoothstep(.47, .74, a) * smoothstep(.015, .16, d.y);
        vec3 lit = mix(uTop * .7 + uHor * .5, uHor * 1.05 + uGlow * (.35 + pow(s, 4.) * .9), clamp((a - b) * 5. + .52, 0., 1.));
        c = mix(c, lit, cov * uClouds * .9);
      }
      gl_FragColor = vec4(mix(mix(uHor, uTop, .45), c, uSkyOn), 1.);
    }` });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24), m); mesh.frustumCulled = false; mesh.renderOrder = -1; return mesh;
}

function water() {
  // The depth under the water, for clear shallows and foam at the edge.
  const n = 256, size = 48, d = new Uint8Array(n * n);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) d[j * n + i] = clamp(-height((i / (n - 1) - .5) * size, (j / (n - 1) - .5) * size + 8) / 3.4) * 255;
  const depth = new THREE.DataTexture(d, n, n, THREE.RedFormat); depth.minFilter = depth.magFilter = THREE.LinearFilter; depth.needsUpdate = true;
  const w = new Water(new THREE.PlaneGeometry(420, 420), { textureWidth: 1024, textureHeight: 1024, waterNormals: depth });
  const mirror = w.onBeforeRender;
  w.onBeforeRender = (...a) => { if (U.uRefl.value) mirror(...a); };
  Object.assign(w.material.uniforms, U, { uBed: { value: depth } });
  w.material.fragmentShader = `
    uniform sampler2D mirrorSampler, uBed; uniform vec3 eye, uTop, uHor, uGlow, uSun, uLight; uniform float uTime, uRefl, uWaves, uDepth, uRain, uSkyOn;
    varying vec4 mirrorCoord, worldPosition; ${NOISE}
    #include <common>
    #include <packing>
    #include <bsdfs>
    #include <lights_pars_begin>
    #include <shadowmap_pars_fragment>
    #include <shadowmask_pars_fragment>
    float swell(vec2 p){ float t = uTime; return n3(vec3(p * .55 + vec2(t * .22, t * .1), t * .25)) * .6 + n3(vec3(p * 1.7 - vec2(t * .3, -t * .16), t * .4)) * .28 + n3(vec3(p * 4.6 + vec2(t * .5, t * .3), t * .8)) * .12; }
    vec2 rings(vec2 p){ vec2 g = vec2(0.); for (int k = 0; k < 2; k++) { vec2 q = p * (1.7 + float(k)) + float(k) * 7.3, i = floor(q), f = fract(q) - .5; float h = h31(vec3(i, 3.)), t = fract(uTime * 1.1 + h); vec2 o = f - (vec2(h, fract(h * 57.)) - .5) * .5; float l = length(o); g += o / max(l, .01) * sin((l - t * .5) * 46.) * exp(-abs(l - t * .5) * 26.) * (1. - t); } return g; }
    void main(){
      vec2 p = worldPosition.xz; vec3 toEye = eye - worldPosition.xyz; float dist = length(toEye); toEye /= dist;
      vec2 g = vec2(0.);
      if (uWaves > 0.) { float e = .04 + dist * .004, c = swell(p); g = vec2(swell(p + vec2(e, 0.)) - c, swell(p + vec2(0., e)) - c) / e * .2 * uWaves / (1. + dist * .025); }
      if (uRain > 0. && dist < 40.) g += rings(p) * .32 * uRain;
      vec3 n = normalize(vec3(-g.x, 1., -g.y));
      vec2 uv = (p - vec2(0., 8.)) / 48. + .5; float bed = 1.;
      if (all(greaterThan(uv, vec2(0.))) && all(lessThan(uv, vec2(1.)))) bed = texture2D(uBed, uv).r * 3.4;
      else bed = 3.4;
      vec3 deep = uTop * .16 + vec3(.004, .02, .025) * (.2 + uLight * .5), shallow = vec3(.20, .30, .21) * (uHor * .5 + uLight * .22);
      vec3 body = mix(uTop * .5 + vec3(.01, .04, .05), mix(deep, shallow, exp(-bed * 1.7)), uDepth);
      float f = .02 + .98 * pow(1. - max(dot(toEye, n), 0.), 5.);
      vec3 plain = mix(uHor, uTop, .3);
      vec3 refl = uRefl > 0. ? texture2D(mirrorSampler, mirrorCoord.xy / mirrorCoord.w + vec2(-n.x, n.z) * .11).rgb : plain;
      float shade = getShadowMask();
      vec3 c = mix(body, refl, mix(f * .35, f, uRefl));
      vec3 h = normalize(uSun + toEye);
      if (uWaves + uRain > 0.) c += uLight * pow(max(dot(n, h), 0.), 420.) * 7. * shade;
      if (uDepth > 0.) { float foam = smoothstep(.2, .02, bed + (swell(p * 2.2) - .5) * .32) * smoothstep(.36, .62, n3(vec3(p * 7., uTime * .6)) + .18); c = mix(c, (uHor * .8 + uLight * .25 * shade), foam * .75 * uDepth); }
      gl_FragColor = vec4(c, mix(1., smoothstep(-.02, .55, bed) * .3 + .7, uDepth));
    }`;
  w.material.transparent = true;
  w.rotation.x = -Math.PI / 2; w.receiveShadow = true;
  return w;
}

const points = (n, place, vertex, fragment, blending = THREE.NormalBlending) => {
  const g = new THREE.BufferGeometry(), p = new Float32Array(n * 3), s = new Float32Array(n);
  for (let i = 0; i < n; i++) { p.set(place(i), i * 3); s[i] = rnd(); }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('seed', new THREE.BufferAttribute(s, 1));
  const m = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: { ...U, uPx: PX }, transparent: true, depthWrite: false, blending, vertexShader: `attribute float seed; varying float vA; uniform float uTime, uWind, uPx; void main(){ vec3 p = position; float size; ${vertex} vec4 v = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * v; gl_PointSize = size * uPx / -v.z; }`, fragmentShader: `varying float vA; uniform vec3 uHor, uTop, uGlow, uLight; uniform float uStars; void main(){ float d = length(gl_PointCoord - .5) * 2.; ${fragment} }` }));
  m.frustumCulled = false; return m;
};
export const PX = { value: 800 };

export function build({ small }) {
  const scene = new THREE.Scene(), pick = [];
  const wood = dress({ side: THREE.DoubleSide, roughness: .78 }, { kind: 'wood' }), stone = dress({ roughness: .9 }), land = dress({ roughness: .95 }, { kind: 'ground' });
  const leaf = dress({ roughness: .85, side: THREE.DoubleSide }, { kind: 'leaf', sway: 'transformed.x += gust * uWind * .012 * position.y * position.y * .5; transformed.z += gust * uWind * .006 * position.y * position.y * .5;' });
  const blades = dress({ roughness: .7, side: THREE.DoubleSide }, { kind: 'leaf', sway: 'float b = position.y * position.y * uWind; transformed.x += gust * b * .32; transformed.z += gust * b * .16; transformed.y -= gust * b * .08;' });
  scene.add(ground(land), sky());

  const hut = new THREE.Group(); hut.position.set(HUT.x, HUT.y - .25, HUT.z); hut.add(...buildHut(wood, stone));
  const pane = new THREE.MeshStandardMaterial({ color: 0x20262a, roughness: .12, emissive: 0xffa040, emissiveIntensity: 0 });
  for (const [x, z, r] of [[1.14, 1.8, 0], [2.3, 0, Math.PI / 2]]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 1.05), pane); p.position.set(x, 1.9, z); p.rotation.y = r; hut.add(p); }
  const dock = buildDock(wood); dock.position.set(HUT.x - 1.08, 0, -.4);
  const boat = buildBoat(wood); boat.position.set(1.7, 0, 5.2); boat.rotation.y = 1.15;
  scene.add(hut, dock, boat);
  pick.push(...hut.children.filter(c => c.userData.choose), dock, boat);

  const lampGlass = new THREE.MeshStandardMaterial({ color: 0x3a3020, emissive: 0xffa548, emissiveIntensity: 0 });
  const lamp = new THREE.Mesh(new RoundedBoxGeometry(.2, .28, .2, 1, .03), lampGlass); lamp.position.set(HUT.x - 1.08 + 1.3, 2.68, 9.7);
  const lampLight = new THREE.PointLight(0xffa04a, 0, 16, 1.7); lampLight.position.copy(lamp.position);
  const porch = new THREE.PointLight(0xffa04a, 0, 9, 1.8); porch.position.set(HUT.x + 1.2, HUT.y + 1.7, HUT.z + 2.7);
  const roomSide = new THREE.PointLight(0xffa04a, 0, 8, 1.8); roomSide.position.set(HUT.x + 3.2, HUT.y + 1.4, HUT.z);
  scene.add(lamp, lampLight, porch, roomSide);

  // Trees: the same ones twice, as one instanced mesh and as separate meshes.
  const tree = pine(), spots = [];
  for (let t = 0; spots.length < (small ? 90 : 190) && t < 6000; t++) {
    const far = spots.length > 34, r = far ? rnd(75, 18) : rnd(20, 6.5), a = rnd(Math.PI * 2), x = Math.cos(a) * r, z = Math.sin(a) * r * .9 - 5, y = height(x, z);
    if (y < .55 || y > 17 || (z > 1 && Math.abs(x) < 9) || Math.hypot(x - HUT.x, z - HUT.z) < 4.6 || spots.some(s => Math.hypot(s.x - x, s.z - z) < 1.5)) continue;
    spots.push({ x, y, z, s: rnd(1.25, .62), a: rnd(7), h: rnd(1.2, .85), c: new THREE.Color().setHSL(rnd(.34, .2), rnd(.35, .1), rnd(.98, .72)) });
  }
  const forest = new THREE.InstancedMesh(tree, leaf, spots.length), single = new THREE.Group(); forest.castShadow = forest.receiveShadow = true; forest.frustumCulled = false;
  forest.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(spots.length * 3).fill(1), 3);
  spots.forEach(() => { const m = new THREE.Mesh(tree, leaf); m.castShadow = m.receiveShadow = true; single.add(m); });
  const plantTrees = vary => { spots.forEach((s, i) => {
    M.compose(V.set(s.x, s.y - .15, s.z), Q.setFromAxisAngle(THREE.Object3D.DEFAULT_UP, vary ? s.a : 0), new THREE.Vector3(vary ? s.s : .95, vary ? s.s * s.h : .95, vary ? s.s : .95));
    forest.setMatrixAt(i, M); M.decompose(single.children[i].position, single.children[i].quaternion, single.children[i].scale); forest.setColorAt(i, vary ? s.c : C.set(0xffffff));
  }); forest.instanceMatrix.needsUpdate = forest.instanceColor.needsUpdate = true; };
  scene.add(forest, single);

  // Rocks, reeds and small stones
  const rock = new THREE.IcosahedronGeometry(1, 3), rp = rock.attributes.position;
  for (let i = 0; i < rp.count; i++) { V.fromBufferAttribute(rp, i); const k = .72 + fbm(V.x * 1.6 + V.z + 9, V.y * 1.6 + 4) * .62; rp.setXYZ(i, V.x * k * 1.2, V.y * k * .72, V.z * k); }
  rock.computeVertexNormals(); paint(rock, 0x8a857b);
  const rocks = new THREE.InstancedMesh(rock, stone, small ? 120 : 260);
  for (let i = 0; i < rocks.count; i++) {
    let x, z, y, t = 0; do { const a = rnd(7), r = rnd(26, 3); x = Math.cos(a) * r; z = Math.sin(a) * r - 1; y = height(x, z); } while (++t < 60 && (y < -.5 || y > (i < 160 ? .5 : 4) || (Math.abs(x - HUT.x) < 3 && Math.abs(z - HUT.z) < 4.6)));
    const s = i % 9 ? rnd(.24, .05) : rnd(.75, .35); rocks.setMatrixAt(i, M.compose(V.set(x, y, z), Q.setFromEuler(ER.set(rnd(.5), rnd(7), rnd(.4))), new THREE.Vector3(s, s, s)));
    rocks.setColorAt(i, C.setHSL(rnd(.12, .07), rnd(.14, .03), rnd(.95, .62)));
  }
  rocks.castShadow = rocks.receiveShadow = true; scene.add(rocks);
  const reed = new THREE.ConeGeometry(.02, 1, 4).translate(0, .5, 0); paint(reed, 0x8b8a4a);
  const reeds = new THREE.InstancedMesh(reed, blades, 420); let ri = 0;
  for (let t = 0; t < 9000 && ri < reeds.count; t++) { const x = rnd(22, -22), z = rnd(12, -4), y = height(x, z); if (y > .06 || y < -.5 || noise(x * .55, z * .55 + 3) < .6 || Math.abs(x - HUT.x + 1.08) < 1.1) continue; reeds.setMatrixAt(ri++, M.compose(V.set(x, y, z), Q.setFromEuler(ER.set(rnd(.16, -.16), 0, rnd(.16, -.16))), new THREE.Vector3(1, rnd(1.7, .8), 1))); }
  reeds.count = ri; reeds.castShadow = true; scene.add(reeds);
  const field = grass(small ? 22000 : 70000, blades); scene.add(field);
  const lake = water(); scene.add(lake);

  const smoke = points(46, () => [HUT.x + 1.15, HUT.y + 5.3, HUT.z - .62], 'float t = fract(uTime * .055 + seed + 5.); p += vec3((sin(seed * 40. + uTime * .3) * .25 + uWind * 1.6 * t) * t * 1.6, t * 4.6, cos(seed * 70.) * .5 * t); size = mix(.35, 2.3, t); vA = smoothstep(0., .1, t) * (1. - t) * .32;', 'gl_FragColor = vec4(uHor * .55 + uLight * .1 + .02, vA * smoothstep(1., 0., d));');
  const motes = points(small ? 120 : 260, () => [rnd(13, -13), rnd(2.6, .15), rnd(11, -7)], 'p += vec3(sin(uTime * .31 + seed * 50.), sin(uTime * .43 + seed * 90.) * .5, cos(uTime * .27 + seed * 70.)) * .8; size = .06; vA = pow(.5 + .5 * sin(uTime * (1. + seed) + seed * 60.), 3.);', 'gl_FragColor = vec4(mix(uGlow * 1.4, vec3(2.6, 3.2, .7), uStars) * vA, vA * smoothstep(1., .1, d));', THREE.AdditiveBlending);
  scene.add(smoke, motes);

  const drops = small ? 2500 : 6000, rg = new THREE.BufferGeometry(), rpz = new Float32Array(drops * 6), end = new Float32Array(drops * 2);
  for (let i = 0; i < drops; i++) { const a = [rnd(16, -16), rnd(12), rnd(20, -14)]; rpz.set([...a, ...a], i * 6); end[i * 2 + 1] = 1; }
  rg.setAttribute('position', new THREE.BufferAttribute(rpz, 3)); rg.setAttribute('end', new THREE.BufferAttribute(end, 1));
  const rain = new THREE.LineSegments(rg, new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, vertexShader: 'attribute float end; varying float vE; uniform float uTime; void main(){ vec3 p = position; float y = mod(p.y - uTime * (13. + fract(p.x * 7.) * 4.), 12.); p.y = y + end * .42; p.x += end * .05 - y * .1; vE = end; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }', fragmentShader: 'varying float vE; uniform vec3 uHor; void main(){ gl_FragColor = vec4(uHor * 1.7 + .07, .42 * vE); }' }));
  rain.frustumCulled = false; rain.layers.set(1); scene.add(rain);

  const bn = 13, bp = [], bs = []; for (let i = 0; i < bn; i++) { const o = i * .618 % 1; for (const v of [[0, 0, -.16], [0, 0, .14], [-.62, 0, .1], [0, 0, -.16], [.62, 0, .1], [0, 0, .14]]) { bp.push(...v); bs.push(o); } }
  const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.Float32BufferAttribute(bp, 3)); bg.setAttribute('seed', new THREE.Float32BufferAttribute(bs, 1));
  const birds = new THREE.Mesh(bg, new THREE.ShaderMaterial({ uniforms: U, side: THREE.DoubleSide, vertexShader: 'attribute float seed; uniform float uTime; void main(){ vec3 p = position; float f = uTime * 6.5 + seed * 40.; p.y += abs(p.x) * sin(f) * .75; float a = uTime * .085 + seed * .55, r = 15. + seed * 9.; float c = cos(a), s = sin(a); p.xz = mat2(c, -s, s, c) * p.xz; p += vec3(c * r, 7.5 + seed * 4. + sin(a * 5. + seed * 9.) * .6, -s * r - 12.); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }', fragmentShader: 'uniform vec3 uTop; void main(){ gl_FragColor = vec4(uTop * .12 + .012, 1.); }' }));
  birds.frustumCulled = false; scene.add(birds);

  const sun = new THREE.DirectionalLight(0xffffff, 3); sun.castShadow = true; sun.shadow.mapSize.setScalar(small ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -19, right: 19, top: 19, bottom: -19, near: 1, far: 110 }); sun.shadow.normalBias = .035; sun.shadow.bias = -.0004; sun.shadow.radius = 2.5; sun.target.position.set(0, 0, 1);
  const flat = new THREE.AmbientLight(0xffffff, 0); scene.add(sun, sun.target, flat);

  return { scene, sun, flat, lampLight, porch, roomSide, lampGlass, pane, boat, field, forest, single, rocks, reeds, smoke, motes, rain, birds, lake, plantTrees, choose: (b, v) => pick.forEach(p => p.userData.choose(b, v)) };
}
