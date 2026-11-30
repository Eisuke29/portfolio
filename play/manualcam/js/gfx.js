// ============================================================
// gfx：Processing の P3D に近い描き方をする、小さな WebGL2 の描画部分
//   ・Y は下向きが正（Processing と同じ）。camera() と perspective() で見え方を決める
//   ・光源：ambientLight・directionalLight・pointLight・lightFalloff・lightSpecular（Processing と同じ考え方）
//   ・材質：tint（テクスチャに掛ける色）・specular・shininess・emissive
//   ・別画面（オフスクリーン）に描いて、画素を読み出せる（現像のため）
// ============================================================
"use strict";

const PI = Math.PI, TWO_PI = Math.PI * 2, HALF_PI = Math.PI / 2;
const { sin, cos, tan, atan, atan2, abs, sqrt, floor, round, exp, log, pow, min, max } = Math;
const constrain = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const sq = (v) => v * v;
const dist2 = (x1, y1, x2, y2) => Math.hypot(x2 - x1, y2 - y1);
const radians = (d) => (d * PI) / 180;
const degrees = (r) => (r * 180) / PI;

// 種つきの乱数（Processing の randomSeed と同じく、毎回同じ配置にする）
let _seed = 1;
function randomSeed(s) { _seed = (s * 2654435761) >>> 0 || 1; }
function rnd() { _seed ^= _seed << 13; _seed >>>= 0; _seed ^= _seed >>> 17; _seed ^= _seed << 5; _seed >>>= 0; return _seed / 4294967296; }
function random(a, b) { if (b === undefined) return rnd() * a; return a + rnd() * (b - a); }

class V {
  constructor(x = 0, y = 0, z = 0) { this.x = x; this.y = y; this.z = z; }
  set(x, y, z) { if (x instanceof V) { this.x = x.x; this.y = x.y; this.z = x.z; } else { this.x = x; this.y = y; this.z = z; } return this; }
  copy() { return new V(this.x, this.y, this.z); }
  add(o) { this.x += o.x; this.y += o.y; this.z += o.z; return this; }
  sub(o) { this.x -= o.x; this.y -= o.y; this.z -= o.z; return this; }
  mult(k) { this.x *= k; this.y *= k; this.z *= k; return this; }
  mag() { return sqrt(this.x * this.x + this.y * this.y + this.z * this.z); }
  normalize() { const m = this.mag(); if (m > 0) this.mult(1 / m); return this; }
  dot(o) { return this.x * o.x + this.y * o.y + this.z * o.z; }
  cross(o) { return new V(this.y * o.z - this.z * o.y, this.z * o.x - this.x * o.z, this.x * o.y - this.y * o.x); }
  static add(a, b) { return new V(a.x + b.x, a.y + b.y, a.z + b.z); }
  static sub(a, b) { return new V(a.x - b.x, a.y - b.y, a.z - b.z); }
  static mult(a, k) { return new V(a.x * k, a.y * k, a.z * k); }
  static dist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z); }
}

// 4×4 行列（列優先＝WebGL と同じ並び）
const M4 = {
  ident() { return new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); },
  mul(a, b) {
    const r = new Float32Array(16);
    for (let c = 0; c < 4; c++) for (let rr = 0; rr < 4; rr++) {
      r[c * 4 + rr] = a[rr] * b[c * 4] + a[4 + rr] * b[c * 4 + 1] + a[8 + rr] * b[c * 4 + 2] + a[12 + rr] * b[c * 4 + 3];
    }
    return r;
  },
  translate(m, x, y, z) { return M4.mul(m, new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1])); },
  rotX(m, a) { const c = cos(a), s = sin(a); return M4.mul(m, new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1])); },
  rotY(m, a) { const c = cos(a), s = sin(a); return M4.mul(m, new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1])); },
  rotZ(m, a) { const c = cos(a), s = sin(a); return M4.mul(m, new Float32Array([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1])); },
  apply(m, x, y, z) { return [m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14], m[3] * x + m[7] * y + m[11] * z + m[15]]; },
};

// ------------------------------------------------------------
// シェーダー：面ごとの光（Processing の光源と材質の式）
//   色 ＝ テクスチャ × tint ×（環境光の合計 ＋ 拡散光の合計）＋ 鏡面反射 ＋ emissive
// ------------------------------------------------------------
const VS = `#version 300 es
in vec3 aP; in vec2 aT; in vec3 aN;
uniform mat4 uVP, uM;
out vec3 vW; out vec3 vN; out vec2 vT; out float vD;
uniform vec3 uEye;
void main() {
  vec4 w = uM * vec4(aP, 1.0);
  vW = w.xyz; vN = mat3(uM) * aN; vT = aT;
  vD = length(w.xyz - uEye);
  gl_Position = uVP * w;
}`;
const FS = `#version 300 es
precision highp float;
in vec3 vW; in vec3 vN; in vec2 vT; in float vD;
uniform sampler2D uTex;
uniform vec4 uTint; uniform vec3 uSpec; uniform float uShine; uniform vec3 uEmis;
uniform int uLit; uniform int uMode;          // uMode 0＝色、1＝深度（距離の逆数）
uniform vec3 uEye;
uniform int uN;
uniform int uType[8];                          // 0 環境光、1 平行光源、2 点光源
uniform vec3 uCol[8], uSpc[8], uVec[8], uFall[8];
out vec4 o;
void main() {
  vec4 t = texture(uTex, vT);
  if (uMode == 1) {
    if (t.a < 0.45) discard;
    float inv = clamp(100.0 / vD / 4.0, 0.0, 1.0);
    float v = inv * 255.0;
    o = vec4(floor(v) / 255.0, fract(v), 0.0, 1.0);
    return;
  }
  vec4 base = t * uTint;
  if (base.a < 0.004) discard;
  vec3 emis = t.rgb * uEmis;                    // Processing と同じく、自分で光る色はテクスチャに掛かる
  if (uLit == 0) { o = vec4(base.rgb + emis, base.a); return; }
  vec3 N = normalize(vN);
  vec3 Vd = normalize(uEye - vW);
  vec3 amb = vec3(0.0), dif = vec3(0.0), spe = vec3(0.0);
  for (int i = 0; i < 8; i++) {
    if (i >= uN) break;
    if (uType[i] == 0) { amb += uCol[i]; continue; }
    vec3 L; float att = 1.0;
    if (uType[i] == 1) L = -normalize(uVec[i]);
    else {
      vec3 d = uVec[i] - vW; float dd = length(d); L = d / dd;
      att = 1.0 / (uFall[i].x + uFall[i].y * dd + uFall[i].z * dd * dd);
    }
    float nl = max(dot(N, L), 0.0);
    dif += uCol[i] * nl * att;
    if (nl > 0.0) {
      vec3 H = normalize(L + Vd);
      spe += uSpc[i] * pow(max(dot(N, H), 0.0), uShine) * att;
    }
  }
  vec3 c = base.rgb * (amb + dif) + uSpec * spe + emis;
  o = vec4(min(c, vec3(1.0)), base.a);
}`;

const G = {
  gl: null, prog: null, loc: {}, width: 1, height: 1,
  vp: M4.ident(), model: M4.ident(), stack: [], eye: new V(),
  lights: [], fall: [1, 0, 0], lspec: [0, 0, 0],
  mat: { tint: [1, 1, 1, 1], spec: [0, 0, 0], shine: 1, emis: [0, 0, 0] },
  mode: 0, lit: false,
  dyn: null,
};

function gfxInit(canvas) {
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: false, preserveDrawingBuffer: false });
  if (!gl) return false;
  G.gl = gl;
  const sh = (type, src) => {
    const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  };
  const p = gl.createProgram();
  gl.attachShader(p, sh(gl.VERTEX_SHADER, VS));
  gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS));
  gl.bindAttribLocation(p, 0, "aP"); gl.bindAttribLocation(p, 1, "aT"); gl.bindAttribLocation(p, 2, "aN");
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
  gl.useProgram(p);
  G.prog = p;
  for (const n of ["uVP", "uM", "uTex", "uTint", "uSpec", "uShine", "uEmis", "uLit", "uMode", "uEye", "uN"]) G.loc[n] = gl.getUniformLocation(p, n);
  for (const n of ["uType", "uCol", "uSpc", "uVec", "uFall"]) G.loc[n] = gl.getUniformLocation(p, n + "[0]");
  gl.uniform1i(G.loc.uTex, 0);
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  G.dyn = gl.createBuffer();
  return true;
}

// ---- 画面の切り替え（null＝画面、それ以外＝別画面） ----
function bindTarget(t) {
  const gl = G.gl;
  if (!t) { gl.bindFramebuffer(gl.FRAMEBUFFER, null); G.width = gl.canvas.width; G.height = gl.canvas.height; G.flipY = false; }
  else { gl.bindFramebuffer(gl.FRAMEBUFFER, t.msFb || t.fb); G.width = t.w; G.height = t.h; G.flipY = true; }
  gl.viewport(0, 0, G.width, G.height);
}

// 別画面：色（MSAA で縁をなめらかに）か深度用（なめらかにしない）
function makeTarget(w, h, msaa) {
  const gl = G.gl, t = { w, h };
  t.tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, t.tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  t.fb = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, t.fb);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t.tex, 0);
  if (!msaa) {
    const db = gl.createRenderbuffer();
    gl.bindRenderbuffer(gl.RENDERBUFFER, db);
    gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, db);
  } else {
    const samples = min(4, gl.getParameter(gl.MAX_SAMPLES));
    t.msFb = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, t.msFb);
    const cb = gl.createRenderbuffer();
    gl.bindRenderbuffer(gl.RENDERBUFFER, cb);
    gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, gl.RGBA8, w, h);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, cb);
    const db = gl.createRenderbuffer();
    gl.bindRenderbuffer(gl.RENDERBUFFER, db);
    gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, gl.DEPTH_COMPONENT24, w, h);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, db);
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  t.px = new Uint8Array(w * h * 4);
  t.u32 = new Uint32Array(t.px.buffer);
  return t;
}

// 別画面の画素を読み出す（上の行から順。1 画素＝Uint32 で 0xAABBGGRR）
function readTarget(t) {
  const gl = G.gl;
  if (t.msFb) {
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, t.msFb);
    gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, t.fb);
    gl.blitFramebuffer(0, 0, t.w, t.h, 0, 0, t.w, t.h, gl.COLOR_BUFFER_BIT, gl.NEAREST);
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER, t.fb);
  gl.readPixels(0, 0, t.w, t.h, gl.RGBA, gl.UNSIGNED_BYTE, t.px);   // 上下を反転して描いてあるので、そのまま上の行から
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return t.u32;
}

function background(r, g, b) {
  const gl = G.gl;
  if (g === undefined) { g = r; b = r; }
  gl.clearColor(r / 255, g / 255, b / 255, 1);
  gl.depthMask(true);
  gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
}

// ---- カメラ ----
let _proj = M4.ident(), _view = M4.ident();
function perspective(fovy, aspect, near, far) {
  const f = 1 / tan(fovy / 2);
  _proj = new Float32Array([f / aspect, 0, 0, 0, 0, G.flipY ? f : -f, 0, 0, 0, 0, (far + near) / (near - far), -1, 0, 0, (2 * far * near) / (near - far), 0]);
  updVP();
}
function camera(ex, ey, ez, cx, cy, cz, ux, uy, uz) {
  const zA = new V(ex - cx, ey - cy, ez - cz).normalize();
  const xA = new V(ux, uy, uz).cross(zA).normalize();
  const yA = zA.cross(xA);
  const e = new V(ex, ey, ez);
  _view = new Float32Array([xA.x, yA.x, zA.x, 0, xA.y, yA.y, zA.y, 0, xA.z, yA.z, zA.z, 0, -xA.dot(e), -yA.dot(e), -zA.dot(e), 1]);
  G.eye.set(ex, ey, ez);
  G.model = M4.ident(); G.stack = [];
  updVP();
}
function updVP() {
  G.vp = M4.mul(_proj, _view);
  const gl = G.gl;
  gl.uniformMatrix4fv(G.loc.uVP, false, G.vp);
  gl.uniform3f(G.loc.uEye, G.eye.x, G.eye.y, G.eye.z);
}
// 世界の点 → 画面の画素（screenX / screenY）。w, h は画面の大きさ
function worldToScreen(x, y, z, w, h) {
  const p = M4.apply(G.vp, x, y, z);
  return [(p[0] / p[3] * 0.5 + 0.5) * w, (0.5 - p[1] / p[3] * 0.5) * h];
}

// ---- 行列 ----
function pushMatrix() { G.stack.push(G.model); }
function popMatrix() { G.model = G.stack.pop(); }
function translate(x, y, z) { G.model = M4.translate(G.model, x, y, z); }
function rotateX(a) { G.model = M4.rotX(G.model, a); }
function rotateY(a) { G.model = M4.rotY(G.model, a); }
function rotateZ(a) { G.model = M4.rotZ(G.model, a); }

// ---- 光源 ----
function noLights() { G.lights = []; G.lit = false; G.fall = [1, 0, 0]; G.lspec = [0, 0, 0]; }
function lightFalloff(c, l, q) { G.fall = [c, l, q]; }
function lightSpecular(r, g, b) { G.lspec = [r / 255, g / 255, b / 255]; }
function ambientLight(r, g, b) { G.lights.push({ type: 0, col: [r / 255, g / 255, b / 255], spc: [0, 0, 0], vec: [0, 0, 0], fall: [1, 0, 0] }); G.lit = true; }
function directionalLight(r, g, b, dx, dy, dz) { G.lights.push({ type: 1, col: [r / 255, g / 255, b / 255], spc: G.lspec.slice(), vec: [dx, dy, dz], fall: [1, 0, 0] }); G.lit = true; }
function pointLight(r, g, b, x, y, z) {
  const p = M4.apply(G.model, x, y, z);
  G.lights.push({ type: 2, col: [r / 255, g / 255, b / 255], spc: G.lspec.slice(), vec: [p[0], p[1], p[2]], fall: G.fall.slice() });
  G.lit = true;
}
function uploadLights() {
  const gl = G.gl, n = min(8, G.lights.length);
  const type = new Int32Array(8), col = new Float32Array(24), spc = new Float32Array(24), vec = new Float32Array(24), fall = new Float32Array(24);
  for (let i = 0; i < n; i++) {
    const L = G.lights[i];
    type[i] = L.type;
    col.set(L.col, i * 3); spc.set(L.spc, i * 3); vec.set(L.vec, i * 3); fall.set(L.fall, i * 3);
  }
  gl.uniform1i(G.loc.uN, n);
  gl.uniform1iv(G.loc.uType, type);
  gl.uniform3fv(G.loc.uCol, col); gl.uniform3fv(G.loc.uSpc, spc); gl.uniform3fv(G.loc.uVec, vec); gl.uniform3fv(G.loc.uFall, fall);
  gl.uniform1i(G.loc.uLit, G.lit ? 1 : 0);
}

// ---- 材質 ----
function hexToRgb(c) { return [((c >> 16) & 255) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255]; }
function setMaterial(tint, spec, shine, emis) {
  G.mat.tint = tint; G.mat.spec = spec; G.mat.shine = shine; G.mat.emis = emis;
}
function applyMaterial() {
  const gl = G.gl, m = G.mat;
  gl.uniform4fv(G.loc.uTint, m.tint);
  gl.uniform3fv(G.loc.uSpec, m.spec);
  gl.uniform1f(G.loc.uShine, max(1, m.shine));
  gl.uniform3fv(G.loc.uEmis, m.emis);
  gl.uniform1i(G.loc.uMode, G.mode);
  gl.uniformMatrix4fv(G.loc.uM, false, G.model);
}

// ---- テクスチャ ----
const texCache = new Map();
function makeTexture(src, repeat = true) {
  const gl = G.gl, t = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, src);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  const wrap = repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE;
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
  const ext = gl.getExtension("EXT_texture_filter_anisotropic");
  if (ext) gl.texParameterf(gl.TEXTURE_2D, ext.TEXTURE_MAX_ANISOTROPY_EXT, 8);
  return { gl: t, width: src.width, height: src.height, img: src };
}
function tex(name) {
  const t = texCache.get(name);
  if (!t) throw new Error("テクスチャがない: " + name);
  return t;
}
function whiteTex() {
  let t = texCache.get("@white");
  if (!t) {
    const c = document.createElement("canvas"); c.width = c.height = 4;
    const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, 4, 4);
    t = makeTexture(c); texCache.set("@white", t);
  }
  return t;
}
function bindTex(t) { const gl = G.gl; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t.gl); }

// ---- その場で作る形（板・四角形）：x,y,z,u,v,nx,ny,nz を並べて描く ----
function drawDynamic(data, count, prim) {
  const gl = G.gl;
  uploadLights();
  applyMaterial();
  gl.bindBuffer(gl.ARRAY_BUFFER, G.dyn);
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STREAM_DRAW);
  bindAttribs();
  gl.drawArrays(prim === undefined ? gl.TRIANGLES : prim, 0, count);
}
function bindAttribs() {
  const gl = G.gl;
  gl.enableVertexAttribArray(0); gl.enableVertexAttribArray(1); gl.enableVertexAttribArray(2);
  gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 32, 0);
  gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 32, 12);
  gl.vertexAttribPointer(2, 3, gl.FLOAT, false, 32, 20);
}
// 四角形 a b c d（それぞれ [x,y,z,u,v]）を、法線 n で 1 枚描く
function drawQuad(img, a, b, c, d, n) {
  const arr = new Float32Array(48);
  let k = 0;
  for (const p of [a, b, c, a, c, d]) { arr[k++] = p[0]; arr[k++] = p[1]; arr[k++] = p[2]; arr[k++] = p[3]; arr[k++] = p[4]; arr[k++] = n.x; arr[k++] = n.y; arr[k++] = n.z; }
  bindTex(img);
  drawDynamic(arr, 6);
}
