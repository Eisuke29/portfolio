// ============================================================
// ZooCrane（Web版）：Processing の原作をそのまま JavaScript に移植したもの
//   形・階層モデル・カメラ・物理・ゲームの流れは原作と同じ式。描画だけ WebGL に置き換えた
//   ライブラリは使っていない。形はすべて自分の頂点リスト＋面リストから作る
//   原作：資料/作品11_ZooCrane（Processing 4 / P3D）
// ============================================================
(() => {
  "use strict";

  // ------------------------------------------------------------
  // 数学の小道具（Processing の関数と同じ名前）
  // ------------------------------------------------------------
  const TWO_PI = Math.PI * 2, PI = Math.PI, HALF_PI = Math.PI / 2;
  const { sin, cos, abs, sqrt, asin, atan, tan, min, max, floor } = Math;
  const constrain = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const random = (a, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));
  const radians = (d) => (d * PI) / 180;

  class V {
    constructor(x = 0, y = 0, z = 0) { this.x = x; this.y = y; this.z = z; }
    set(x, y, z) { if (x instanceof V) { this.x = x.x; this.y = x.y; this.z = x.z; } else { this.x = x; this.y = y; this.z = z; } return this; }
    copy() { return new V(this.x, this.y, this.z); }
    add(o) { this.x += o.x; this.y += o.y; this.z += o.z; return this; }
    sub(o) { this.x -= o.x; this.y -= o.y; this.z -= o.z; return this; }
    mult(k) { this.x *= k; this.y *= k; this.z *= k; return this; }
    div(k) { this.x /= k; this.y /= k; this.z /= k; return this; }
    magSq() { return this.x * this.x + this.y * this.y + this.z * this.z; }
    mag() { return sqrt(this.magSq()); }
    dot(o) { return this.x * o.x + this.y * o.y + this.z * o.z; }
    cross(o) { return new V(this.y * o.z - this.z * o.y, this.z * o.x - this.x * o.z, this.x * o.y - this.y * o.x); }
    normalize() { const m = this.mag(); if (m > 0) this.div(m); return this; }
    setMag(k) { return this.normalize().mult(k); }
    lerp(o, t) { this.x = lerp(this.x, o.x, t); this.y = lerp(this.y, o.y, t); this.z = lerp(this.z, o.z, t); return this; }
  }
  const vAdd = (a, b) => new V(a.x + b.x, a.y + b.y, a.z + b.z);
  const vSub = (a, b) => new V(a.x - b.x, a.y - b.y, a.z - b.z);
  const vMult = (a, k) => new V(a.x * k, a.y * k, a.z * k);
  const vDiv = (a, k) => new V(a.x / k, a.y / k, a.z / k);
  const vDist = (a, b) => sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2 + (a.z - b.z) ** 2);
  const random3D = () => { const a = random(TWO_PI), z = random(-1, 1), r = sqrt(1 - z * z); return new V(r * cos(a), r * sin(a), z); };

  // 4×4 行列（行優先。PMatrix3D と同じく、translate などは右から掛ける）
  class Mat {
    constructor(m) { this.m = m ? m.slice() : [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]; }
    set(o) { for (let i = 0; i < 16; i++) this.m[i] = o.m[i]; return this; }
    apply(b) { // this = this × b
      const a = this.m, c = b.m, r = new Array(16);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
        r[i * 4 + j] = a[i * 4] * c[j] + a[i * 4 + 1] * c[4 + j] + a[i * 4 + 2] * c[8 + j] + a[i * 4 + 3] * c[12 + j];
      }
      this.m = r;
      return this;
    }
    translate(x, y, z) { return this.apply(new Mat([1, 0, 0, x, 0, 1, 0, y, 0, 0, 1, z, 0, 0, 0, 1])); }
    scale(x, y, z) { return this.apply(new Mat([x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1])); }
    rotateX(a) { const c = cos(a), s = sin(a); return this.apply(new Mat([1, 0, 0, 0, 0, c, -s, 0, 0, s, c, 0, 0, 0, 0, 1])); }
    rotateY(a) { const c = cos(a), s = sin(a); return this.apply(new Mat([c, 0, s, 0, 0, 1, 0, 0, -s, 0, c, 0, 0, 0, 0, 1])); }
    rotateZ(a) { const c = cos(a), s = sin(a); return this.apply(new Mat([c, -s, 0, 0, s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1])); }
    mult(p) { const m = this.m; return new V(m[0] * p.x + m[1] * p.y + m[2] * p.z + m[3], m[4] * p.x + m[5] * p.y + m[6] * p.z + m[7], m[8] * p.x + m[9] * p.y + m[10] * p.z + m[11]); }
  }

  // ------------------------------------------------------------
  // Config：寸法と色（単位はだいたい cm。Y は下向き、景品を置く床が y = 0、正面は +z）
  // ------------------------------------------------------------
  const IN_W = 30, IN_D = 25, IN_H = 72, BASE_H = 34, OUT_W = 34.5, OUT_D = 29.5;
  const HOLE_X0 = -IN_W, HOLE_X1 = -9, HOLE_Z0 = 4, HOLE_Z1 = IN_D, GUARD_H = 10;
  const RAIL_Y = -70;
  const COL_BASE = 0xF28C38, COL_FRAME = 0x2F5D7C, COL_HEADER = 0xFFFFFF, COL_FLOOR = 0xA9D46F, COL_BACK = 0xEAF4F2, COL_HILL = 0xCBE7A0, COL_PIT = 0x24324A;
  const COL_CLAW = 0xF2C230, COL_CLAW_DARK = 0xD39A1C, COL_PAD = 0x3A3A44, COL_ROOM = 0xD9EEF6, COL_GROUND = 0xC3DDE7, COL_GLASS = 0xDDF3FF;
  const COL_BTN_RIGHT = 0xE8483A, COL_BTN_BACK = 0x3A7BD5;

  // Physics の定数
  const G = 980, SUBSTEPS = 4, ITERS = 10;
  const MU_PRIZE = 0.75, MU_FLOOR = 0.7, MU_WALL = 0.3, MU_PAD = 1.1;
  const OWNER_STATIC = -1, OWNER_HEAD = 2;
  const WALL_X = OUT_W - 1.9, WALL_Z = OUT_D - 1.9;

  // Crane の定数
  const HINGE_X = 2.6, HINGE_Y = 5.0;
  const ARM_L = 13, TIP_L = 5.4, TIP_BEND = 0.85, TIP_W = 8.0;
  const ARM_OPEN_MAX = 0.75, ARM_CLOSED = 0.13;
  const HOME_X = (HOLE_X0 + HOLE_X1) / 2, HOME_Z = (HOLE_Z0 + HOLE_Z1) / 2;
  const LEN_REST = 6, LEN_MAX = 46;
  const GANTRY_V = 15, GANTRY_A = 45, CABLE_DOWN = 16, CABLE_UP = 13, CLAW_M = 2.5, ARM_I = 12, ARM_KP = 60000, ARM_KD = 2500, ARM_SPEED = 1.6;

  // Game の定数
  const ST_TOSS = 0, ST_READY = 1, ST_MOVE_X = 2, ST_WAIT_Z = 3, ST_MOVE_Z = 4, ST_OPEN = 5, ST_DESCEND = 6, ST_CLOSE = 7, ST_LIFT = 8, ST_RETURN = 9, ST_RELEASE = 10, ST_SHUT = 11, ST_OVER = 12;
  const N_PRIZES = 18, CREDITS = 10, P_OPEN = 20000, P_CLOSE = 7000, P_HOLD = 4300;

  // ------------------------------------------------------------
  // WebGL：面ごとの法線で陰影をつけるだけの最小の描画
  // ------------------------------------------------------------
  const canvas = document.getElementById("view");
  const gl = canvas.getContext("webgl", { antialias: true, alpha: false });
  if (!gl) {
    document.getElementById("nogl").hidden = false;
    return;
  }
  const VS = `attribute vec3 aP; attribute vec3 aN; attribute vec3 aC;
    uniform mat4 uVP; uniform mat4 uM;
    varying vec3 vN; varying vec3 vC; varying vec3 vW;
    void main() { vec4 w = uM * vec4(aP, 1.0); vW = w.xyz; vN = mat3(uM[0].xyz, uM[1].xyz, uM[2].xyz) * aN; vC = aC; gl_Position = uVP * w; }`;
  const FS = `precision mediump float;
    varying vec3 vN; varying vec3 vC; varying vec3 vW;
    uniform vec3 uEye; uniform float uAlpha;
    void main() {
      vec3 N = normalize(vN);
      if (dot(N, uEye - vW) < 0.0) N = -N;                       // 裏から見ても明るく（原作の P3D と同じ両面の陰影）
      vec3 L1 = normalize(vec3(0.4, 0.8, -0.5)), L2 = normalize(vec3(-0.6, 0.1, 0.6));
      vec3 light = vec3(150.0, 148.0, 145.0) / 255.0
        + vec3(120.0, 118.0, 112.0) / 255.0 * max(dot(N, -L1), 0.0)
        + vec3(40.0, 42.0, 50.0) / 255.0 * max(dot(N, -L2), 0.0);
      gl_FragColor = vec4(min(vC * light, vec3(1.0)), uAlpha);
    }`;
  function shader(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  }
  const prog = gl.createProgram();
  gl.attachShader(prog, shader(gl.VERTEX_SHADER, VS));
  gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog);
  gl.useProgram(prog);
  const aP = gl.getAttribLocation(prog, "aP"), aN = gl.getAttribLocation(prog, "aN"), aC = gl.getAttribLocation(prog, "aC");
  const uVP = gl.getUniformLocation(prog, "uVP"), uM = gl.getUniformLocation(prog, "uM"), uEye = gl.getUniformLocation(prog, "uEye"), uAlpha = gl.getUniformLocation(prog, "uAlpha");
  gl.enableVertexAttribArray(aP);
  gl.enableVertexAttribArray(aN);
  gl.enableVertexAttribArray(aC);
  gl.enable(gl.DEPTH_TEST);
  gl.clearColor(((COL_ROOM >> 16) & 255) / 255, ((COL_ROOM >> 8) & 255) / 255, (COL_ROOM & 255) / 255, 1);
  gl.uniform1f(uAlpha, 1);

  function bindVerts(buf) {
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.vertexAttribPointer(aP, 3, gl.FLOAT, false, 36, 0);
    gl.vertexAttribPointer(aN, 3, gl.FLOAT, false, 36, 12);
    gl.vertexAttribPointer(aC, 3, gl.FLOAT, false, 36, 24);
  }
  // 行優先の行列を、WebGL の列優先にして渡す
  const glMat = new Float32Array(16);
  function setModel(m) {
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) glMat[j * 4 + i] = m[i * 4 + j];
    gl.uniformMatrix4fv(uM, false, glMat);
  }
  const IDENTITY = new Mat();

  // ------------------------------------------------------------
  // Mesh：頂点リスト＋面リストで形を持つ（面ごとに色と法線）
  // ------------------------------------------------------------
  class Mesh {
    constructor() { this.verts = []; this.faces = []; this.colors = []; this.buf = null; this.count = 0; }
    addVertex(x, y, z) { this.verts.push(new V(x, y, z)); return this.verts.length - 1; }
    addFace(a, b, c, col) { this.faces.push([a, b, c]); this.colors.push(col); this.buf = null; }
    // 内側の点 inn から見て表が外を向くように、回り順をそろえて面を足す
    addFaceOut(a, b, c, inn, col) {
      const n = this.normalOf(a, b, c);
      const m = vAdd(vAdd(this.verts[a], this.verts[b]), this.verts[c]).div(3).sub(inn);
      if (n.dot(m) < 0) this.addFace(a, c, b, col);
      else this.addFace(a, b, c, col);
    }
    normalOf(a, b, c) {
      const pa = this.verts[a];
      return vSub(this.verts[b], pa).cross(vSub(this.verts[c], pa)).normalize();
    }
    // 別の形を、行列 M で動かしてから足す
    add(o, M = IDENTITY) {
      const offset = this.verts.length;
      for (const p of o.verts) this.verts.push(M.mult(p));
      o.faces.forEach((f, i) => this.addFace(f[0] + offset, f[1] + offset, f[2] + offset, o.colors[i]));
      return this;
    }
    bake() {
      const d = new Float32Array(this.faces.length * 27);
      let w = 0;
      this.faces.forEach((f, i) => {
        const n = this.normalOf(f[0], f[1], f[2]), col = this.colors[i];
        const r = ((col >> 16) & 255) / 255, g = ((col >> 8) & 255) / 255, b = (col & 255) / 255;
        for (const k of f) {
          const p = this.verts[k];
          d[w++] = p.x; d[w++] = p.y; d[w++] = p.z;
          d[w++] = n.x; d[w++] = n.y; d[w++] = n.z;
          d[w++] = r; d[w++] = g; d[w++] = b;
        }
      });
      this.buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, this.buf);
      gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
      this.count = this.faces.length * 3;
    }
    draw(worldM) {
      if (!this.buf) this.bake();
      setModel(worldM);
      bindVerts(this.buf);
      gl.drawArrays(gl.TRIANGLES, 0, this.count);
    }
  }

  // 基本の形（どれも中心が原点）
  function ellipsoid(rx, ry, rz, level, col) {
    const m = new Mesh();
    for (const p of icoVerts(level)) m.addVertex(p.x * rx, p.y * ry, p.z * rz);
    const inn = new V();
    for (const f of icoFaces(level)) m.addFaceOut(f[0], f[1], f[2], inn, col);
    return m;
  }
  const ball = (r, col) => ellipsoid(r, r, r, 1, col);
  function boxMesh(w, h, d, col) {
    const m = new Mesh();
    for (let i = 0; i < 8; i++) m.addVertex((i & 1) === 0 ? -w / 2 : w / 2, (i & 2) === 0 ? -h / 2 : h / 2, (i & 4) === 0 ? -d / 2 : d / 2);
    const q = [[0, 1, 3, 2], [4, 5, 7, 6], [0, 1, 5, 4], [2, 3, 7, 6], [0, 2, 6, 4], [1, 3, 7, 5]];
    const inn = new V();
    for (const f of q) {
      m.addFaceOut(f[0], f[1], f[2], inn, col);
      m.addFaceOut(f[0], f[2], f[3], inn, col);
    }
    return m;
  }
  function frustum(rb, rt, h, n, col) {
    const m = new Mesh();
    const inn = new V();
    const bc = m.addVertex(0, h / 2, 0), tc = m.addVertex(0, -h / 2, 0);
    const b = [], t = [];
    for (let i = 0; i < n; i++) {
      const a = (TWO_PI * i) / n;
      b[i] = rb > 0 ? m.addVertex(rb * cos(a), h / 2, rb * sin(a)) : bc;
      t[i] = rt > 0 ? m.addVertex(rt * cos(a), -h / 2, rt * sin(a)) : tc;
    }
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      if (rb > 0 && rt > 0) {
        m.addFaceOut(b[i], b[j], t[j], inn, col);
        m.addFaceOut(b[i], t[j], t[i], inn, col);
      } else if (rt > 0) {
        m.addFaceOut(bc, t[j], t[i], inn, col);
      } else {
        m.addFaceOut(b[i], b[j], tc, inn, col);
      }
      if (rb > 0) m.addFaceOut(bc, b[i], b[j], inn, col);
      if (rt > 0) m.addFaceOut(tc, t[i], t[j], inn, col);
    }
    return m;
  }
  function torus(R, r, n, k, col) {
    const m = new Mesh();
    const id = [];
    for (let i = 0; i < n; i++) {
      id[i] = [];
      const a = (TWO_PI * i) / n;
      for (let j = 0; j < k; j++) {
        const b = (TWO_PI * j) / k;
        id[i][j] = m.addVertex((R + r * cos(b)) * cos(a), -r * sin(b), (R + r * cos(b)) * sin(a));
      }
    }
    for (let i = 0; i < n; i++) {
      const i2 = (i + 1) % n;
      const am = (TWO_PI * (i + 0.5)) / n;
      const inn = new V(R * cos(am), 0, R * sin(am));
      for (let j = 0; j < k; j++) {
        const j2 = (j + 1) % k;
        m.addFaceOut(id[i][j], id[i2][j], id[i2][j2], inn, col);
        m.addFaceOut(id[i][j], id[i2][j2], id[i][j2], inn, col);
      }
    }
    return m;
  }
  // translate → rotateY → rotateX → rotateZ の順
  function at(x, y, z, rx, ry, rz) {
    const M = new Mat().translate(x, y, z);
    if (rx !== undefined) { M.rotateY(ry); M.rotateX(rx); M.rotateZ(rz); }
    return M;
  }

  // 正二十面体と、その分割
  const icoV = [], icoF = [];
  const icoVerts = (level) => { buildIco(level); return icoV[level]; };
  const icoFaces = (level) => { buildIco(level); return icoF[level]; };
  function buildIco(level) {
    if (!icoV.length) {
      const t = (1 + sqrt(5)) / 2;
      const pv = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]];
      const pf = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
      icoV.push(pv.map((p) => new V(p[0], p[1], p[2]).normalize()));
      icoF.push(pf);
    }
    while (icoV.length <= level) {
      const v = icoV[icoV.length - 1].slice(), f = [], mid = new Map();
      for (const q of icoF[icoF.length - 1]) {
        const a = midpoint(v, mid, q[0], q[1]), b = midpoint(v, mid, q[1], q[2]), c = midpoint(v, mid, q[2], q[0]);
        f.push([q[0], a, c], [q[1], b, a], [q[2], c, b], [a, b, c]);
      }
      icoV.push(v);
      icoF.push(f);
    }
  }
  function midpoint(v, mid, i, j) {
    const key = min(i, j) * 1000000 + max(i, j);
    if (mid.has(key)) return mid.get(key);
    v.push(vAdd(v[i], v[j]).normalize());
    mid.set(key, v.length - 1);
    return v.length - 1;
  }

  // ------------------------------------------------------------
  // Node：階層モデルの「節」
  // ------------------------------------------------------------
  class Node3 {
    constructor(name, mesh, rest) {
      this.name = name; this.mesh = mesh;
      this.rest = new Mat(); this.local = new Mat(); this.world = new Mat();
      this.kids = [];
      if (rest) { this.rest.set(rest); this.local.set(rest); }
    }
    add(c) { c.parent = this; this.kids.push(c); return c; }
    pose(tx, ty, tz, rx, ry, rz, sy) {
      this.local.set(this.rest);
      this.local.translate(tx, ty, tz).rotateY(ry).rotateX(rx).rotateZ(rz);
      if (sy !== 1) this.local.scale(1, sy, 1);
    }
    rotate(rx, ry, rz) { this.pose(0, 0, 0, rx, ry, rz, 1); }
    // pushMatrix → applyMatrix(local) → 自分と子を描く → popMatrix
    draw(parent) {
      const M = new Mat(parent).apply(this.local);
      if (this.mesh) this.mesh.draw(M.m);
      for (const c of this.kids) c.draw(M.m);
    }
    updateWorld(parentWorld) {
      this.world.set(parentWorld).apply(this.local);
      for (const c of this.kids) c.updateWorld(this.world);
    }
    toWorld(x, y, z) { return this.world.mult(new V(x, y, z)); }
    find(n) {
      if (this.name === n) return this;
      for (const c of this.kids) { const r = c.find(n); if (r) return r; }
      return null;
    }
  }

  // ------------------------------------------------------------
  // Animals：景品のどうぶつ 6 種
  // ------------------------------------------------------------
  const C_BLACK = 0x1E1E24, C_WHITE = 0xF7F5F0, C_ORANGE = 0xF28C38, C_CHEEK = 0xF4A7B5;
  class Kind {
    constructor(id, jp, mass) { this.id = id; this.jp = jp; this.mass = mass; this.parts = []; this.spheres = []; }
    part(name, parent, rest) { const m = new Mesh(); this.parts.push({ name, parent, mesh: m, rest }); return m; }
    addSphere(x, y, z, r) { this.spheres.push([x, y, z, r]); }
    instantiate() {
      let root = null;
      for (const p of this.parts) {
        const n = new Node3(p.name, p.mesh, p.rest);
        if (!p.parent) root = n;
        else root.find(p.parent).add(n);
      }
      return root;
    }
  }
  function eyes(m, x, y, z, r) {
    for (let s = -1; s <= 1; s += 2) m.add(ellipsoid(r, r * 1.2, r * 0.75, 1, C_BLACK), at(s * x, y, z));
    return m;
  }
  function chick() {
    const Y = 0xF6CE3A, k = new Kind("chick", "ひよこ", 0.9);
    const body = k.part("body", null, new Mat());
    body.add(ellipsoid(5.2, 4.8, 5.0, 1, Y), at(0, -4.8, 0));
    body.add(frustum(1.4, 0, 2.4, 5, Y), at(0, -5.6, -4.7, 1.1, 0, 0));
    for (let s = -1; s <= 1; s += 2) body.add(ellipsoid(1.6, 0.5, 1.6, 1, C_ORANGE), at(s * 1.9, -0.45, 2.8));
    const head = k.part("head", "body", at(0, -10.4, 0.3));
    head.add(ellipsoid(3.9, 3.8, 3.8, 1, Y));
    eyes(head, 1.45, -0.5, 3.3, 0.55);
    head.add(frustum(1.3, 0, 2.4, 6, C_ORANGE), at(0, 0.4, 4.0, -HALF_PI, 0, 0));
    for (let s = -1; s <= 1; s += 2) head.add(ellipsoid(0.75, 0.5, 0.3, 1, C_CHEEK), at(s * 2.4, 0.6, 3.0));
    head.add(frustum(0.8, 0, 2.2, 5, Y), at(0, -4.4, 0));
    head.add(frustum(0.7, 0, 1.8, 5, Y), at(0.8, -4.1, 0, 0, 0, 0.5));
    for (let s = -1; s <= 1; s += 2) {
      const w = k.part(s < 0 ? "wingL" : "wingR", "body", at(s * 4.7, -7.2, 0));
      w.add(ellipsoid(1.3, 2.8, 2.6, 1, 0xEDBF2A), at(s * 0.2, 2.4, 0));
    }
    k.addSphere(0, -4.8, 0, 4.9);
    k.addSphere(0, -10.4, 0.3, 3.8);
    return k;
  }
  function penguin() {
    const N = 0x2D3142, k = new Kind("penguin", "ペンギン", 1.1);
    const body = k.part("body", null, new Mat());
    body.add(ellipsoid(4.9, 5.4, 4.5, 1, N), at(0, -5.4, 0));
    body.add(ellipsoid(3.6, 4.3, 2.4, 1, C_WHITE), at(0, -5.0, 2.4));
    for (let s = -1; s <= 1; s += 2) body.add(ellipsoid(1.7, 0.55, 1.5, 1, C_ORANGE), at(s * 1.9, -0.5, 2.8));
    const head = k.part("head", "body", at(0, -12.0, 0));
    head.add(ellipsoid(3.8, 3.6, 3.6, 1, N));
    head.add(ellipsoid(2.9, 2.4, 1.7, 1, C_WHITE), at(0, 0.3, 2.4));
    eyes(head, 1.15, -0.3, 3.75, 0.5);
    head.add(frustum(1.0, 0, 2.0, 6, C_ORANGE), at(0, 0.9, 4.3, -HALF_PI, 0, 0));
    for (let s = -1; s <= 1; s += 2) head.add(ellipsoid(0.6, 0.4, 0.25, 1, C_CHEEK), at(s * 2.1, 1.0, 3.3));
    for (let s = -1; s <= 1; s += 2) {
      const f = k.part(s < 0 ? "wingL" : "wingR", "body", at(s * 4.5, -8.6, 0));
      f.add(ellipsoid(1.0, 3.4, 2.0, 1, N), at(s * 0.5, 3.0, 0, 0, 0, -s * 0.25));
    }
    k.addSphere(0, -5.4, 0, 4.6);
    k.addSphere(0, -12.0, 0, 3.6);
    return k;
  }
  function bear() {
    const B = 0xA8714A, L = 0xE9C9A2, k = new Kind("bear", "くま", 1.2);
    const body = k.part("body", null, new Mat());
    body.add(ellipsoid(5.0, 4.8, 4.6, 1, B), at(0, -4.8, 0));
    body.add(ellipsoid(3.3, 3.3, 1.8, 1, L), at(0, -4.3, 3.2));
    for (let s = -1; s <= 1; s += 2) {
      body.add(ellipsoid(1.9, 1.5, 2.3, 1, B), at(s * 2.5, -1.4, 2.6));
      body.add(ellipsoid(1.1, 1.0, 0.4, 1, L), at(s * 2.5, -1.4, 4.75));
    }
    body.add(ball(1.2, B), at(0, -3, -4.5));
    const head = k.part("head", "body", at(0, -11.4, 0));
    head.add(ellipsoid(4.3, 4.0, 4.0, 1, B));
    for (let s = -1; s <= 1; s += 2) {
      head.add(ellipsoid(1.5, 1.5, 1.1, 1, B), at(s * 2.9, -3.1, -0.4));
      head.add(ellipsoid(0.8, 0.8, 0.4, 1, L), at(s * 2.9, -3.1, 0.5));
    }
    head.add(ellipsoid(1.9, 1.4, 1.3, 1, L), at(0, 0.9, 3.4));
    head.add(ellipsoid(0.75, 0.5, 0.45, 1, C_BLACK), at(0, 0.25, 4.65));
    eyes(head, 1.6, -0.8, 3.45, 0.5);
    for (let s = -1; s <= 1; s += 2) {
      const a = k.part(s < 0 ? "wingL" : "wingR", "body", at(s * 4.3, -7.2, 0.6));
      a.add(ellipsoid(1.4, 2.6, 1.6, 1, B), at(s * 0.3, 2.0, 0.5));
    }
    k.addSphere(0, -4.8, 0, 4.7);
    k.addSphere(0, -11.4, 0, 4.0);
    return k;
  }
  function frog() {
    const Gr = 0x6BBF59, P = 0xCDE8A6, k = new Kind("frog", "かえる", 1.0);
    const body = k.part("body", null, new Mat());
    body.add(ellipsoid(6.0, 3.6, 5.2, 1, Gr), at(0, -3.6, 0));
    body.add(ellipsoid(4.3, 2.3, 2.4, 1, P), at(0, -2.7, 3.4));
    for (let s = -1; s <= 1; s += 2) {
      body.add(ellipsoid(2.2, 1.4, 3.0, 1, Gr), at(s * 4.6, -1.4, -0.8));
      body.add(ellipsoid(1.3, 0.6, 1.6, 1, Gr), at(s * 2.7, -0.5, 4.4));
      body.add(ellipsoid(0.9, 0.55, 0.35, 1, C_CHEEK), at(s * 3.6, -4.4, 3.9));
    }
    const head = k.part("head", "body", at(0, -5.6, 1.4));
    for (let s = -1; s <= 1; s += 2) {
      head.add(ellipsoid(1.9, 1.9, 1.9, 1, Gr), at(s * 2.6, -1.4, 0.9));
      head.add(ellipsoid(1.15, 1.15, 0.8, 1, C_WHITE), at(s * 2.6, -1.6, 2.45));
      head.add(ellipsoid(0.55, 0.65, 0.4, 1, C_BLACK), at(s * 2.6, -1.6, 3.2));
    }
    k.addSphere(-2.4, -3.6, 0, 3.6);
    k.addSphere(2.4, -3.6, 0, 3.6);
    k.addSphere(0, -6.0, 1.8, 2.6);
    return k;
  }
  function rabbit() {
    const W = 0xF1EEE8, P = 0xF4B3C2, k = new Kind("rabbit", "うさぎ", 1.0);
    const body = k.part("body", null, new Mat());
    body.add(ellipsoid(4.8, 4.8, 4.4, 1, W), at(0, -4.8, 0));
    for (let s = -1; s <= 1; s += 2) {
      body.add(ellipsoid(1.5, 0.8, 2.4, 1, W), at(s * 2.2, -0.8, 2.4));
      body.add(ellipsoid(1.1, 1.3, 1.2, 1, W), at(s * 2.2, -4.4, 3.6));
    }
    body.add(ball(1.6, W), at(0, -3.2, -4.6));
    const head = k.part("head", "body", at(0, -11.2, 0.3));
    head.add(ellipsoid(4.0, 3.7, 3.7, 1, W));
    eyes(head, 1.6, -0.4, 3.3, 0.55);
    head.add(ellipsoid(0.5, 0.4, 0.3, 1, P), at(0, 0.7, 3.75));
    for (let s = -1; s <= 1; s += 2) head.add(ellipsoid(0.7, 0.45, 0.3, 1, C_CHEEK), at(s * 2.4, 0.8, 2.9));
    for (let s = -1; s <= 1; s += 2) {
      const e = k.part(s < 0 ? "earL" : "earR", "head", at(s * 1.5, -3.0, -0.4, 0, 0, s * 0.18));
      e.add(ellipsoid(1.15, 3.6, 0.85, 1, W), at(0, -3.3, 0));
      e.add(ellipsoid(0.6, 2.7, 0.3, 1, P), at(0, -3.3, 0.65));
    }
    k.addSphere(0, -4.8, 0, 4.6);
    k.addSphere(0, -11.2, 0.3, 3.7);
    return k;
  }
  function pig() {
    const P = 0xF4A9B8, D = 0xE07D93, k = new Kind("pig", "ぶた", 1.3);
    const body = k.part("body", null, new Mat());
    body.add(ellipsoid(5.4, 4.6, 5.2, 1, P), at(0, -4.6, 0));
    for (let sx = -1; sx <= 1; sx += 2) for (let sz = -1; sz <= 1; sz += 2) body.add(frustum(1.3, 1.3, 1.6, 6, P), at(sx * 2.6, -0.8, sz * 2.6));
    body.add(torus(0.8, 0.25, 8, 4, D), at(0, -5, -5.3, HALF_PI, 0, 0));
    const head = k.part("head", "body", at(0, -9.6, 2.2));
    head.add(ellipsoid(4.1, 3.8, 3.7, 1, P));
    head.add(frustum(1.7, 1.7, 1.4, 10, D), at(0, 0.8, 3.8, HALF_PI, 0, 0));
    for (let s = -1; s <= 1; s += 2) head.add(ellipsoid(0.3, 0.4, 0.2, 1, C_BLACK), at(s * 0.6, 0.8, 4.5));
    eyes(head, 1.6, -0.9, 3.25, 0.48);
    for (let s = -1; s <= 1; s += 2) {
      const e = k.part(s < 0 ? "earL" : "earR", "head", at(s * 2.5, -3.0, 0.2, -0.4, 0, s * 0.35));
      e.add(frustum(1.2, 0, 2.4, 4, P), at(0, -1.0, 0));
    }
    k.addSphere(0, -4.6, 0, 4.8);
    k.addSphere(0, -9.6, 2.2, 3.7);
    return k;
  }
  const KINDS = [chick(), penguin(), bear(), frog(), rabbit(), pig()];

  // ------------------------------------------------------------
  // Physics：景品（球の集まりの剛体）とアーム・床・壁の当たり
  // ------------------------------------------------------------
  class OBB {
    constructor(c, ax, h, owner, mu) { this.c = c; this.ax = ax; this.h = h; this.owner = owner; this.mu = mu; }
  }
  function obbOf(n, cx, cy, cz, hx, hy, hz, owner, mu) {
    const W = n.world.m;
    const ax = [new V(W[0], W[4], W[8]), new V(W[1], W[5], W[9]), new V(W[2], W[6], W[10])];
    return new OBB(n.toWorld(cx, cy, cz), ax, [hx, hy, hz], owner, mu);
  }
  function staticBox(x0, x1, y0, y1, z0, z1, mu) {
    const ax = [new V(1, 0, 0), new V(0, 1, 0), new V(0, 0, 1)];
    return new OBB(new V((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), ax, [(x1 - x0) / 2, (y1 - y0) / 2, (z1 - z0) / 2], OWNER_STATIC, mu);
  }
  const statics = [
    staticBox(HOLE_X1, WALL_X, 0, 4, -WALL_Z, WALL_Z, MU_FLOOR),
    staticBox(-WALL_X, HOLE_X1, 0, 4, -WALL_Z, HOLE_Z0, MU_FLOOR),
    staticBox(-WALL_X, HOLE_X0, 0, 4, HOLE_Z0, WALL_Z, MU_FLOOR),
    staticBox(HOLE_X0, HOLE_X1, 0, 4, HOLE_Z1, WALL_Z, MU_FLOOR),
    staticBox(HOLE_X1 - 0.3, HOLE_X1 + 0.3, -GUARD_H, 0, HOLE_Z0, HOLE_Z1, MU_WALL),
    staticBox(HOLE_X0, HOLE_X1, -GUARD_H, 0, HOLE_Z0 - 0.3, HOLE_Z0 + 0.3, MU_WALL),
  ];

  class Body {
    constructor() {
      this.p = new V(); this.v = new V(); this.w = new V();
      this.R = [1, 0, 0, 0, 1, 0, 0, 0, 1];
      this.m = 1; this.invM = 1; this.invI = 1;
      this.sph = []; this.bound = 0; this.still = 0; this.asleep = false;
    }
    rot(x, y, z) { const R = this.R; return new V(R[0] * x + R[1] * y + R[2] * z, R[3] * x + R[4] * y + R[5] * z, R[6] * x + R[7] * y + R[8] * z); }
    sphereCenter(s) { return this.rot(s[0], s[1], s[2]).add(this.p); }
    velAt(q) { return this.w.cross(vSub(q, this.p)).add(this.v); }
    applyImpulse(q, P) {
      this.v.add(vMult(P, this.invM));
      this.w.add(vSub(q, this.p).cross(P).mult(this.invI));
    }
    // 角速度 w で dt だけ回す（ロドリゲスの回転公式）
    integrate(dt) {
      this.p.add(vMult(this.v, dt));
      const a = this.w.mag() * dt;
      if (a > 1e-7) {
        const u = vDiv(this.w, this.w.mag());
        const c = cos(a), s = sin(a), t = 1 - c, R = this.R;
        const Q = [t * u.x * u.x + c, t * u.x * u.y - s * u.z, t * u.x * u.z + s * u.y,
          t * u.x * u.y + s * u.z, t * u.y * u.y + c, t * u.y * u.z - s * u.x,
          t * u.x * u.z - s * u.y, t * u.y * u.z + s * u.x, t * u.z * u.z + c];
        const N = new Array(9);
        for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) N[i * 3 + j] = Q[i * 3] * R[j] + Q[i * 3 + 1] * R[3 + j] + Q[i * 3 + 2] * R[6 + j];
        this.R = N;
        this.orthonormalize();
      }
    }
    orthonormalize() {
      const R = this.R;
      const c0 = new V(R[0], R[3], R[6]).normalize();
      const c1 = new V(R[1], R[4], R[7]);
      c1.sub(vMult(c0, c0.dot(c1))).normalize();
      const c2 = c0.cross(c1);
      this.R = [c0.x, c1.x, c2.x, c0.y, c1.y, c2.y, c0.z, c1.z, c2.z];
    }
    setRandomRotation() {
      this.w.set(vMult(random3D(), random(TWO_PI)));
      this.integrate(1);
      this.w.set(0, 0, 0);
    }
  }

  let prizes = [];
  const SOFT = 0.88;
  class Prize extends Body {
    constructor(kind) {
      super();
      this.kind = kind;
      this.node = kind.instantiate();
      this.com = new V();
      this.counted = false;
      this.wobble = random(TWO_PI);
      let wsum = 0;
      for (const s of kind.spheres) {
        const wgt = s[3] * s[3] * s[3];
        this.com.add(new V(s[0] * wgt, s[1] * wgt, s[2] * wgt));
        wsum += wgt;
      }
      this.com.div(wsum);
      this.m = kind.mass;
      let I = 0;
      for (const s of kind.spheres) {
        const mi = (this.m * s[3] * s[3] * s[3]) / wsum;
        const rel = [s[0] - this.com.x, s[1] - this.com.y, s[2] - this.com.z, s[3] * SOFT];
        this.sph.push(rel);
        I += mi * (0.4 * s[3] * s[3] + 0.67 * (rel[0] * rel[0] + rel[1] * rel[1] + rel[2] * rel[2]));
        this.bound = max(this.bound, sqrt(rel[0] * rel[0] + rel[1] * rel[1] + rel[2] * rel[2]) + s[3]);
      }
      this.invM = 1 / this.m;
      this.invI = 1 / I;
    }
    syncNode() {
      const R = this.R, p = this.p, c = this.com;
      const M = new Mat([R[0], R[1], R[2], p.x, R[3], R[4], R[5], p.y, R[6], R[7], R[8], p.z, 0, 0, 0, 1]);
      M.translate(-c.x, -c.y, -c.z);
      this.node.local.set(M);
      const sway = this.asleep ? 0 : constrain((this.v.mag() + this.w.mag() * 4) / 60, 0, 1);
      this.wobble += 0.25 * sway;
      for (const k of this.node.kids) {
        if (k.name === "head") {
          k.rotate(0.12 * sway * sin(this.wobble), 0, 0.1 * sway * cos(this.wobble * 0.7));
          for (const e of k.kids) e.rotate(0, 0, (e.name.endsWith("L") ? 1 : -1) * 0.3 * sway * sin(this.wobble * 1.3));
        } else if (k.name.startsWith("wing")) {
          k.rotate(0, 0, (k.name.endsWith("L") ? 1 : -1) * 0.5 * sway * abs(sin(this.wobble)));
        }
      }
    }
    draw() {
      this.syncNode();
      this.node.draw(IDENTITY.m);
    }
  }

  class Contact {
    constructor() { this.a = null; this.b = null; this.owner = OWNER_STATIC; this.c = null; this.n = null; this.pen = 0; this.mu = 0; this.jn = 0; this.jt = new V(); }
  }
  let contacts = [];
  const insideHole = (x, z) => x > HOLE_X0 && x < HOLE_X1 && z > HOLE_Z0 && z < HOLE_Z1;

  function physicsStep(dt) {
    for (const a of prizes) {
      if (a.asleep) continue;
      a.v.y += G * dt;
      a.v.mult(1 / (1 + 0.15 * dt));
      a.w.mult(1 / (1 + 0.8 * dt));
    }
    collectContacts();
    for (let it = 0; it < ITERS; it++) for (const k of contacts) solve(k, dt);
    for (const a of prizes) {
      if (a.asleep) continue;
      a.integrate(dt);
    }
    updateSleep(dt);
  }

  function collectContacts() {
    contacts = [];
    const n = prizes.length;
    for (let i = 0; i < n; i++) {
      const a = prizes[i];
      const nearClaw = vDist(a.p, crane.head.toWorld(0, 10, 0)) < a.bound + 22;
      if (a.asleep && nearClaw) a.asleep = false;
      if (a.asleep) continue;
      for (const s of a.sph) {
        const sc = a.sphereCenter(s), r = s[3];
        wallContacts(a, sc, r);
        for (const o of statics) sphereBox(a, sc, r, o);
        if (nearClaw) for (const o of crane.boxes) sphereBox(a, sc, r, o);
      }
      for (let j = 0; j < n; j++) {
        if (j === i) continue;
        const b = prizes[j];
        if (!b.asleep && j < i) continue;
        if (vDist(a.p, b.p) > a.bound + b.bound) continue;
        for (const s of a.sph) {
          const sa = a.sphereCenter(s);
          for (const t of b.sph) {
            const sb = b.sphereCenter(t);
            const dv = vSub(sa, sb);
            const d = dv.mag(), rr = s[3] + t[3];
            if (d >= rr || d < 1e-5) continue;
            const k = new Contact();
            k.a = a;
            k.b = b.asleep ? null : b;
            k.owner = OWNER_STATIC;
            k.n = dv.div(d);
            k.pen = rr - d;
            k.c = vAdd(sb, vMult(k.n, t[3] - k.pen / 2));
            k.mu = MU_PRIZE;
            contacts.push(k);
            if (b.asleep && a.v.mag() > 25) b.asleep = false;
          }
        }
      }
    }
  }

  function wallContacts(a, sc, r) {
    const planes = sc.y > 0.5 && insideHole(sc.x, sc.z)
      ? [[1, 0, -HOLE_X0], [-1, 0, HOLE_X1], [0, 1, -HOLE_Z0], [0, -1, HOLE_Z1]]
      : [[1, 0, WALL_X], [-1, 0, WALL_X], [0, 1, WALL_Z], [0, -1, WALL_Z]];
    for (const pl of planes) {
      const dist = pl[0] * sc.x + pl[1] * sc.z + pl[2];
      if (dist >= r) continue;
      const k = new Contact();
      k.a = a;
      k.owner = OWNER_STATIC;
      k.n = new V(pl[0], 0, pl[1]);
      k.pen = r - dist;
      k.c = vSub(sc, vMult(k.n, dist));
      k.mu = MU_WALL;
      contacts.push(k);
    }
  }

  // 球と直方体：直方体の座標に直して、いちばん近い点を求める
  function sphereBox(a, sc, r, o) {
    const rel = vSub(sc, o.c);
    const l = [rel.dot(o.ax[0]), rel.dot(o.ax[1]), rel.dot(o.ax[2])];
    const q = [0, 0, 0];
    let inside = true;
    for (let i = 0; i < 3; i++) {
      q[i] = constrain(l[i], -o.h[i], o.h[i]);
      if (abs(l[i]) > o.h[i]) inside = false;
    }
    let n, pen, cp;
    if (!inside) {
      const dl = new V(l[0] - q[0], l[1] - q[1], l[2] - q[2]);
      const d = dl.mag();
      if (d >= r || d < 1e-6) return;
      n = vMult(o.ax[0], dl.x / d).add(vMult(o.ax[1], dl.y / d)).add(vMult(o.ax[2], dl.z / d));
      pen = r - d;
      cp = vSub(sc, vMult(n, d));
    } else {
      let best = 0, bestGap = 1e9;
      for (let i = 0; i < 3; i++) {
        const gap = o.h[i] - abs(l[i]);
        if (gap < bestGap) { bestGap = gap; best = i; }
      }
      n = vMult(o.ax[best], l[best] >= 0 ? 1 : -1);
      pen = r + bestGap;
      cp = vSub(sc, vMult(n, r - pen / 2));
    }
    const k = new Contact();
    k.a = a;
    k.owner = o.owner;
    k.n = n;
    k.pen = pen;
    k.c = cp;
    k.mu = o.mu;
    contacts.push(k);
  }

  const armJ = (k, q) => crane.armAxis(k).cross(vSub(q, crane.hinge(k)));
  function otherVel(k, q) {
    if (k.b) return k.b.velAt(q);
    if (k.owner === OWNER_STATIC) return new V();
    const v = crane.headVel();
    if (k.owner === OWNER_HEAD) return v;
    return v.add(armJ(k.owner, q).mult(crane.om[k.owner]));
  }
  function invMassAlong(k, dir) {
    let s = k.a.invM + k.a.invI * vSub(k.c, k.a.p).cross(dir).magSq();
    if (k.b) s += k.b.invM + k.b.invI * vSub(k.c, k.b.p).cross(dir).magSq();
    if (k.owner === 0 || k.owner === 1) {
      const jd = armJ(k.owner, k.c).dot(dir);
      s += (jd * jd) / (2 * ARM_I);
    }
    if (k.owner >= 0) {
      s += (dir.x * dir.x + dir.z * dir.z) / CLAW_M;
      if (crane.slack) s += (dir.y * dir.y) / CLAW_M;
    }
    return s;
  }
  function applyPair(k, P) {
    k.a.applyImpulse(k.c, P);
    if (k.b) k.b.applyImpulse(k.c, vMult(P, -1));
    if (k.owner >= 0) {
      if (k.owner < 2) {
        const dom = armJ(k.owner, k.c).dot(P) / (2 * ARM_I);
        crane.om[0] -= dom;
        crane.om[1] -= dom;
      }
      crane.vd.x -= P.x / CLAW_M;
      crane.vd.z -= P.z / CLAW_M;
      if (crane.slack) crane.vlen = max(0, crane.vlen - P.y / CLAW_M);
      if (k.owner === OWNER_HEAD) crane.pushHead += P.y;
      else crane.pushArm += P.y;
    }
  }
  function solve(k, dt) {
    let vrel = vSub(k.a.velAt(k.c), otherVel(k, k.c));
    const vn = vrel.dot(k.n);
    const bias = min((0.25 / dt) * max(k.pen - 0.05, 0), 80);
    let lam = (bias - vn) / invMassAlong(k, k.n);
    const old = k.jn;
    k.jn = max(old + lam, 0);
    lam = k.jn - old;
    applyPair(k, vMult(k.n, lam));
    // 摩擦：接線方向の速度を止める向きに、合計 mu × 法線の撃力まで
    vrel = vSub(k.a.velAt(k.c), otherVel(k, k.c));
    const vt = vSub(vrel, vMult(k.n, vrel.dot(k.n)));
    const vtm = vt.mag();
    if (vtm < 1e-5) return;
    const t = vDiv(vt, vtm);
    const lt = -vtm / invMassAlong(k, t);
    const nj = vAdd(k.jt, vMult(t, lt));
    const maxF = k.mu * k.jn;
    if (nj.mag() > maxF) nj.setMag(maxF);
    const dj = vSub(nj, k.jt);
    k.jt = nj;
    applyPair(k, dj);
  }
  function updateSleep(dt) {
    for (const a of prizes) {
      if (a.asleep) continue;
      if (a.v.mag() < 3 && a.w.mag() < 0.6) a.still += dt;
      else a.still = 0;
      if (a.still > 0.5) {
        a.asleep = true;
        a.v.set(0, 0, 0);
        a.w.set(0, 0, 0);
      }
    }
  }
  function wakeAll() {
    for (const a of prizes) { a.asleep = false; a.still = 0; }
  }

  // ------------------------------------------------------------
  // Crane：門形のクレーンと 2 本アーム
  // ------------------------------------------------------------
  class Crane {
    constructor() {
      this.arm = [null, null]; this.tip = [null, null]; this.side = [-1, 1];
      this.x = HOME_X; this.z = HOME_Z; this.vx = 0; this.vz = 0; this.ax = 0; this.az = 0;
      this.len = LEN_REST; this.vlen = 0;
      this.d = new V(); this.vd = new V();
      this.th = [ARM_CLOSED, ARM_CLOSED]; this.om = [0, 0]; this.target = [ARM_CLOSED, ARM_CLOSED];
      this.aim = ARM_CLOSED; this.power = 20000; this.slack = false; this.pushHead = 0; this.pushArm = 0;
      this.boxes = [];

      const b = new Mesh();
      b.add(boxMesh(3.6, 2, IN_D * 2 - 1, COL_FRAME));
      for (let s = -1; s <= 1; s += 2) b.add(boxMesh(5, 2.8, 3, 0x24485F), at(0, 0, s * (IN_D - 1.5)));
      this.bridge = new Node3("bridge", b, at(0, RAIL_Y - 1, 0));
      const t = new Mesh();
      t.add(boxMesh(7, 3.4, 6.4, COL_BASE), at(0, 2.7, 0));
      t.add(boxMesh(3, 1.6, 3, 0x24485F), at(0, 0.6, 1.4));
      this.trolley = this.bridge.add(new Node3("trolley", t));
      this.swing = this.trolley.add(new Node3("swing", null, at(0, 4.4, 0)));
      this.cable = this.swing.add(new Node3("cable", new Mesh().add(boxMesh(0.3, 1, 0.3, 0x555A66), at(0, 0.5, 0))));
      this.head = this.swing.add(new Node3("head", SHARED.head));
      for (let k = 0; k < 2; k++) {
        const s = this.side[k];
        this.arm[k] = this.head.add(new Node3(k === 0 ? "armL" : "armR", SHARED.arm, at(s * HINGE_X, HINGE_Y, 0)));
        this.tip[k] = this.arm[k].add(new Node3(k === 0 ? "tipL" : "tipR", SHARED.tip[k], at(0, ARM_L, 0, 0, 0, s * TIP_BEND)));
      }
      this.applyPose();
    }
    pendulumL() { return this.len + 7; }
    applyPose() {
      this.bridge.pose(this.x, 0, 0, 0, 0, 0, 1);
      this.trolley.pose(0, 0, this.z, 0, 0, 0, 1);
      const L = this.pendulumL();
      this.swing.rotate(asin(constrain(this.d.z / L, -0.9, 0.9)), 0, -asin(constrain(this.d.x / L, -0.9, 0.9)));
      this.cable.pose(0, 0, 0, 0, 0, 0, this.len);
      this.head.pose(0, this.len, 0, 0, 0, 0, 1);
      this.arm[0].rotate(0, 0, this.th[0]);
      this.arm[1].rotate(0, 0, -this.th[1]);
      this.bridge.updateWorld(IDENTITY);
    }
    step(dt) {
      this.x += this.vx * dt;
      this.z += this.vz * dt;
      if (this.slack) this.vlen = max(0, this.vlen + G * dt * 0.5);
      this.len = constrain(this.len + this.vlen * dt, LEN_REST, LEN_MAX);
      if (this.len >= LEN_MAX) this.vlen = min(this.vlen, 0);
      // 振り子：d'' = -(g/L) d - 台車の加速度 - 減衰
      const L = this.pendulumL();
      this.vd.x += ((-G / L) * this.d.x - this.ax - 1.2 * this.vd.x) * dt;
      this.vd.z += ((-G / L) * this.d.z - this.az - 1.2 * this.vd.z) * dt;
      this.d.add(vMult(this.vd, dt));
      this.d.x = constrain(this.d.x, -8, 8);
      this.d.z = constrain(this.d.z, -8, 8);
      // アーム：左右は歯車でつながっていて同じ角度。PD のトルクを力の上限で切る
      this.target[0] += constrain(this.aim - this.target[0], -ARM_SPEED * dt, ARM_SPEED * dt);
      const tau = constrain(ARM_KP * (this.target[0] - this.th[0]) - ARM_KD * this.om[0], -this.power, this.power);
      this.om[0] += (tau / (2 * ARM_I)) * dt;
      this.th[0] += this.om[0] * dt;
      if (this.th[0] < ARM_CLOSED) { this.th[0] = ARM_CLOSED; this.om[0] = max(this.om[0], 0); }
      if (this.th[0] > ARM_OPEN_MAX) { this.th[0] = ARM_OPEN_MAX; this.om[0] = min(this.om[0], 0); }
      this.th[1] = this.th[0];
      this.om[1] = this.om[0];
      this.target[1] = this.target[0];
      this.applyPose();
      const under = this.tipBottom() + 0.1;
      if (under > 0) {
        this.len = max(LEN_REST, this.len - under);
        this.vlen = min(this.vlen, 0);
        this.applyPose();
      }
      this.buildBoxes();
      this.pushHead = 0;
      this.pushArm = 0;
    }
    buildBoxes() {
      this.boxes = [obbOf(this.head, 0, 2.6, 0, 3.4, 2.6, 3.4, OWNER_HEAD, 0.4)];
      for (let k = 0; k < 2; k++) {
        this.boxes.push(obbOf(this.arm[k], 0, ARM_L / 2, 0, 0.4, ARM_L / 2, 1.25, k, 0.35));
        this.boxes.push(obbOf(this.tip[k], -this.side[k] * 0.2, TIP_L / 2, 0, 0.6, TIP_L / 2, TIP_W / 2, k, MU_PAD));
      }
    }
    headVel() { return new V(this.vx + this.vd.x, this.vlen, this.vz + this.vd.z); }
    hinge(k) { return this.arm[k].toWorld(0, 0, 0); }
    armAxis(k) {
      const W = this.head.world.m;
      return new V(W[2], W[6], W[10]).mult(this.side[k] < 0 ? 1 : -1);
    }
    tipBottom() {
      let y = -1e9;
      for (let k = 0; k < 2; k++) y = max(y, this.tip[k].toWorld(0, TIP_L, 0).y);
      return y;
    }
    draw() { this.bridge.draw(IDENTITY.m); }
  }
  // クレーンの形（やり直しのたびに作らず共有）
  const SHARED = {
    head: (() => {
      const m = new Mesh();
      m.add(frustum(3.8, 2.4, 4.6, 8, COL_CLAW), at(0, 2.3, 0));
      m.add(frustum(4.0, 4.0, 0.9, 8, COL_CLAW_DARK), at(0, 4.2, 0));
      m.add(frustum(0.8, 0.8, 1.4, 8, COL_CLAW_DARK), at(0, -0.4, 0));
      for (let s = -1; s <= 1; s += 2) m.add(boxMesh(1.4, 2.0, 3.2, COL_CLAW_DARK), at(s * HINGE_X, HINGE_Y - 0.4, 0));
      return m;
    })(),
    arm: (() => {
      const m = new Mesh();
      m.add(boxMesh(0.7, ARM_L, 2.4, COL_CLAW), at(0, ARM_L / 2, 0));
      m.add(frustum(0.6, 0.6, 3.0, 8, 0xB8BCC6), at(0, 0, 0, HALF_PI, 0, 0));
      return m;
    })(),
    tip: [-1, 1].map((s) => {
      const m = new Mesh();
      m.add(boxMesh(0.7, TIP_L, 2.4, COL_CLAW), at(0, TIP_L / 2, 0));
      m.add(frustum(0.5, 0.5, 2.6, 8, COL_CLAW_DARK), at(0, 0, 0, HALF_PI, 0, 0));
      m.add(boxMesh(0.7, 1.2, TIP_W, COL_CLAW), at(0, TIP_L - 0.6, 0));
      m.add(boxMesh(0.4, TIP_L - 0.8, TIP_W, COL_PAD), at(-s * 0.55, TIP_L / 2 + 0.3, 0));
      return m;
    }),
  };

  // ------------------------------------------------------------
  // Cabinet：筐体
  // ------------------------------------------------------------
  function insideBox(w, h, d, col) {
    const b = boxMesh(w, h, d, col), m = new Mesh();
    m.verts = b.verts;
    for (const f of b.faces) {
      let top = true;
      for (const k of f) if (b.verts[k].y > -h / 2 + 0.001) top = false;
      if (!top) m.addFace(f[0], f[2], f[1], col);
    }
    return m;
  }
  function cabinetBody() {
    const m = new Mesh();
    m.add(boxMesh(OUT_W * 2, BASE_H, 1, COL_BASE), at(0, BASE_H / 2, OUT_D - 0.5));
    m.add(boxMesh(OUT_W * 2, BASE_H, 1, COL_BASE), at(0, BASE_H / 2, -OUT_D + 0.5));
    for (let s = -1; s <= 1; s += 2) m.add(boxMesh(1, BASE_H, OUT_D * 2, COL_BASE), at(s * (OUT_W - 0.5), BASE_H / 2, 0));
    const rimD = OUT_D - IN_D, rimW = OUT_W - IN_W;
    for (let s = -1; s <= 1; s += 2) {
      m.add(boxMesh(OUT_W * 2, 0.6, rimD, COL_BASE), at(0, -0.3, s * (IN_D + rimD / 2)));
      m.add(boxMesh(rimW, 0.6, IN_D * 2, COL_BASE), at(s * (IN_W + rimW / 2), -0.3, 0));
    }
    m.add(boxMesh(OUT_W * 2 + 1, 3, OUT_D * 2 + 1, COL_FRAME), at(0, BASE_H - 1.5, 0));
    m.add(boxMesh(OUT_W * 2, 3, 10, 0xFFFFFF), at(0, 6, OUT_D + 5));
    m.add(boxMesh(OUT_W * 2, 1.4, 10.4, COL_FRAME), at(0, 8.2, OUT_D + 5));
    for (const x of [6, 18]) m.add(frustum(3.3, 3.3, 0.8, 16, COL_FRAME), at(x, 4.1, 34));
    m.add(boxMesh(3.2, 0.6, 1.2, COL_FRAME), at(-6, 4.3, 34));
    m.add(boxMesh(1.6, 0.7, 0.3, C_BLACK), at(-6, 4.0, 34));
    m.add(boxMesh(17, 16, 0.6, COL_PIT), at(-19.5, 20.5, OUT_D + 0.1));
    const rx0 = HOLE_X1, rw = IN_W - HOLE_X1;
    m.add(boxMesh(rw, 0.6, IN_D * 2, COL_FLOOR), at(rx0 + rw / 2, -0.3, 0));
    const lw = HOLE_X1 - HOLE_X0, ld = HOLE_Z0 + IN_D;
    m.add(boxMesh(lw, 0.6, ld, COL_FLOOR), at(HOLE_X0 + lw / 2, -0.3, -IN_D + ld / 2));
    m.add(insideBox(HOLE_X1 - HOLE_X0, 28, HOLE_Z1 - HOLE_Z0, COL_PIT), at((HOLE_X0 + HOLE_X1) / 2, 14, (HOLE_Z0 + HOLE_Z1) / 2));
    m.add(boxMesh(0.8, 0.8, HOLE_Z1 - HOLE_Z0, COL_FRAME), at(HOLE_X1, -GUARD_H, (HOLE_Z0 + HOLE_Z1) / 2));
    m.add(boxMesh(HOLE_X1 - HOLE_X0, 0.8, 0.8, COL_FRAME), at((HOLE_X0 + HOLE_X1) / 2, -GUARD_H, HOLE_Z0));
    for (let sx = -1; sx <= 1; sx += 2) for (let sz = -1; sz <= 1; sz += 2) m.add(boxMesh(3.4, IN_H, 3.4, COL_FRAME), at(sx * (OUT_W - 1.7), -IN_H / 2, sz * (OUT_D - 1.7)));
    m.add(boxMesh(OUT_W * 2 - 2, IN_H, 0.6, COL_BACK), at(0, -IN_H / 2, -OUT_D + 1));
    m.add(ellipsoid(16, 11, 0.6, 1, COL_HILL), at(-17, -1, -OUT_D + 1.7));
    m.add(ellipsoid(19, 14, 0.6, 1, 0xB9DE8E), at(13, -1, -OUT_D + 1.5));
    m.add(boxMesh(OUT_W * 2 + 1, 2, OUT_D * 2 + 1, COL_FRAME), at(0, -IN_H - 1, 0));
    m.add(boxMesh(OUT_W * 2 + 1, 15, OUT_D * 2 + 1, COL_HEADER), at(0, -IN_H - 9.5, 0));
    m.add(boxMesh(46, 10, 0.6, COL_BASE), at(0, -IN_H - 9.5, OUT_D + 0.8));
    for (let s = -1; s <= 1; s += 2) {
      m.add(ellipsoid(7, 7, 5, 1, COL_BASE), at(s * 22, -IN_H - 16, 0));
      m.add(ellipsoid(4, 4, 1.5, 1, 0xFFD9B0), at(s * 22, -IN_H - 18, 4.4));
    }
    for (let i = 0; i < 13; i++) {
      const x = -OUT_W + 3 + ((OUT_W - 3 - (-OUT_W + 3)) * i) / 12;
      m.add(ball(0.9, i % 2 === 0 ? 0xFFE07A : 0xFFFFFF), at(x, -IN_H - 2.6, OUT_D + 0.9));
    }
    for (let s = -1; s <= 1; s += 2) m.add(boxMesh(IN_W * 2, 1.6, 2, COL_FRAME), at(0, RAIL_Y + 0.8, s * (IN_D - 1.5)));
    m.add(boxMesh(1400, 1, 1400, COL_GROUND), at(0, BASE_H + 0.5, 0));
    return m;
  }
  function cabButton(col, ry) {
    const m = new Mesh();
    m.add(frustum(2.7, 2.4, 1.6, 16, col), at(0, -0.8, 0));
    const arrow = new Mesh();
    arrow.add(boxMesh(2.0, 0.3, 0.7, 0xFFFFFF), at(-0.6, 0, 0));
    arrow.add(frustum(1.1, 1.1, 0.3, 3, 0xFFFFFF), at(0.6, 0, 0));
    m.add(arrow, at(0, -1.7, 0, 0, ry, 0));
    return m;
  }
  class Cabinet {
    constructor() {
      this.root = new Node3("cabinet", cabinetBody());
      this.btnRight = this.root.add(new Node3("btnRight", cabButton(COL_BTN_RIGHT, 0), at(6, 4.2, 34)));
      this.btnBack = this.root.add(new Node3("btnBack", cabButton(COL_BTN_BACK, HALF_PI), at(18, 4.2, 34)));
      this.flap = this.root.add(new Node3("flap", new Mesh().add(boxMesh(16, 14.5, 0.5, 0xCFE8F2), at(0, 7.25, 0)), at(-19.5, 13, OUT_D + 0.4)));
      const g = 0.3;
      this.glass = new Mesh();
      this.glass.add(boxMesh(OUT_W * 2 - 3.4, IN_H, g, COL_GLASS), at(0, -IN_H / 2, OUT_D - 1.7));
      for (let s = -1; s <= 1; s += 2) this.glass.add(boxMesh(g, IN_H, OUT_D * 2 - 3.4, COL_GLASS), at(s * (OUT_W - 1.7), -IN_H / 2, 0));
      this.guard = new Mesh();
      this.guard.add(boxMesh(0.4, GUARD_H, HOLE_Z1 - HOLE_Z0, COL_GLASS), at(HOLE_X1, -GUARD_H / 2, (HOLE_Z0 + HOLE_Z1) / 2));
      this.guard.add(boxMesh(HOLE_X1 - HOLE_X0, GUARD_H, 0.4, COL_GLASS), at((HOLE_X0 + HOLE_X1) / 2, -GUARD_H / 2, HOLE_Z0));
    }
    draw() { this.root.draw(IDENTITY.m); }
    // 半透明のもの（最後に描く）
    drawGlass() {
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.depthMask(false);
      gl.uniform1f(uAlpha, 34 / 255);
      this.glass.draw(IDENTITY.m);
      gl.uniform1f(uAlpha, 80 / 255);
      this.guard.draw(IDENTITY.m);
      gl.uniform1f(uAlpha, 1);
      gl.depthMask(true);
      gl.disable(gl.BLEND);
    }
  }

  // ------------------------------------------------------------
  // Effects：GET のときの紙ふぶき
  // ------------------------------------------------------------
  class Effects {
    constructor() {
      this.bits = [];
      this.cols = [0xF6CE3A, 0xF28C38, 0xE8483A, 0x3A7BD5, 0x6BBF59, 0xF4A9B8, 0xFFFFFF];
      this.buf = gl.createBuffer();
    }
    burst() {
      for (let i = 0; i < 120; i++) {
        this.bits.push([random(HOLE_X0 + 3, HOLE_X1 - 3), -4, random(HOLE_Z0 + 3, HOLE_Z1 - 3),
          random(-25, 35), random(-110, -60), random(-30, 15), random(TWO_PI), random(-8, 8), this.cols[floor(random(this.cols.length))], random(2, 3.2)]);
      }
    }
    update(dt) {
      for (let i = this.bits.length - 1; i >= 0; i--) {
        const b = this.bits[i];
        b[4] += 120 * dt;
        b[3] *= 1 - 1.5 * dt;
        b[4] *= 1 - 1.5 * dt;
        b[5] *= 1 - 1.5 * dt;
        b[0] += b[3] * dt;
        b[1] += b[4] * dt;
        b[2] += b[5] * dt;
        b[6] += b[7] * dt;
        b[9] -= dt;
        if (b[9] <= 0) this.bits.splice(i, 1);
      }
    }
    draw() {
      if (!this.bits.length) return;
      const d = new Float32Array(this.bits.length * 54);
      let w = 0;
      for (const b of this.bits) {
        const col = b[8], r = ((col >> 16) & 255) / 255, g = ((col >> 8) & 255) / 255, bl = (col & 255) / 255;
        const c = cos(b[6]) * 0.7, s = sin(b[6]) * 0.7, tilt = 0.5 * sin(b[6] * 1.7);
        const q = [[b[0] - c, b[1] - s, b[2] - tilt], [b[0] + s, b[1] - c, b[2] + tilt], [b[0] + c, b[1] + s, b[2] + tilt], [b[0] - s, b[1] + c, b[2] - tilt]];
        for (const i of [0, 1, 2, 0, 2, 3]) {
          d[w++] = q[i][0]; d[w++] = q[i][1]; d[w++] = q[i][2];
          d[w++] = 0; d[w++] = 0; d[w++] = 1;
          d[w++] = r; d[w++] = g; d[w++] = bl;
        }
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, this.buf);
      gl.bufferData(gl.ARRAY_BUFFER, d, gl.DYNAMIC_DRAW);
      setModel(IDENTITY.m);
      bindVerts(this.buf);
      gl.drawArrays(gl.TRIANGLES, 0, this.bits.length * 6);
    }
  }

  // ------------------------------------------------------------
  // CameraRig：カメラの位置・向き・視野角
  // ------------------------------------------------------------
  const VIEW_JP = ["正面", "横", "上"];
  class CameraRig {
    constructor() {
      this.target = new V(); this.gTarget = new V();
      this.view = 0;
      this.setView(0);
      this.yaw = this.gYaw; this.pitch = this.gPitch; this.dist = this.gDist; this.fov = this.gFov;
      this.target.set(this.gTarget);
    }
    setView(v) {
      this.view = v;
      if (v === 0) this.setCam(0, 0.2, 100, 46, 0, -36, 3);
      else if (v === 1) this.setCam(1.2, 0.22, 92, 46, 0, -28, 0);
      else this.setCam(0, 1.05, 74, 58, 0, -4, 0);
    }
    setCam(yw, pt, ds, fv, tx, ty, tz) {
      this.gYaw = yw; this.gPitch = pt; this.gDist = ds; this.gFov = fv;
      this.gTarget.set(tx, ty, tz);
    }
    nextView() { this.setView((this.view + 1) % VIEW_JP.length); }
    drag(dx, dy) {
      this.gYaw -= dx * 0.006;
      this.gPitch = constrain(this.gPitch + dy * 0.005, 0.02, 1.25);
      this.yaw = this.gYaw;
      this.pitch = this.gPitch;
    }
    zoom(e) { this.gFov = constrain(this.gFov + e * 3, 20, 75); }
    dolly(e) { this.gDist = constrain(this.gDist * (1 + e * 0.07), 45, 170); }
    apply() {
      const k = 0.12;
      this.yaw = lerp(this.yaw, this.gYaw, k);
      this.pitch = lerp(this.pitch, this.gPitch, k);
      this.dist = lerp(this.dist, this.gDist, k);
      this.fov = lerp(this.fov, this.gFov, k);
      this.target.lerp(this.gTarget, k);
      camOrbit(this.yaw, this.pitch, this.dist, this.target, this.fov);
    }
  }
  // 原作の perspective() と camera()。Y は下向きなので、投影で上下を反転する
  function camOrbit(yaw, pitch, dist, t, fovDeg) {
    const aspect = canvas.width / canvas.height;
    let fy = radians(fovDeg);
    // 縦長の画面では、横が切れないように視野を広げる（原作は 16:9 固定）
    if (aspect < 1.4) fy = 2 * atan((tan(fy / 2) * 1.4) / aspect);
    const f = 1 / tan(fy / 2), n = 1, far = 5000;
    const ex = t.x + dist * sin(yaw) * cos(pitch);
    const ey = t.y - dist * sin(pitch);
    const ez = t.z + dist * cos(yaw) * cos(pitch);
    const z = new V(ex - t.x, ey - t.y, ez - t.z).normalize();
    const x = new V(0, 1, 0).cross(z).normalize();
    const y = z.cross(x);
    const e = new V(ex, ey, ez);
    const view = [x.x, x.y, x.z, -x.dot(e), y.x, y.y, y.z, -y.dot(e), z.x, z.y, z.z, -z.dot(e), 0, 0, 0, 1];
    const proj = [f / aspect, 0, 0, 0, 0, -f, 0, 0, 0, 0, (far + n) / (n - far), (2 * far * n) / (n - far), 0, 0, -1, 0];
    const vp = new Mat(proj).apply(new Mat(view)).m;
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) glMat[j * 4 + i] = vp[i * 4 + j];
    gl.uniformMatrix4fv(uVP, false, glMat);
    gl.uniform3f(uEye, ex, ey, ez);
  }

  // ------------------------------------------------------------
  // Game：1 プレイの流れ（状態機械）
  // ------------------------------------------------------------
  class Game {
    constructor() {
      this.state = ST_TOSS; this.timer = 0; this.credits = CREDITS; this.score = 0;
      this.holdRight = false; this.holdUp = false; this.tossed = 0; this.headForce = 0; this.armForce = 0;
      this.got = []; this.message = ""; this.messageT = 0; this.flapT = 0;
    }
    reset() {
      prizes = [];
      crane = new Crane();
      this.state = ST_TOSS;
      this.timer = 0;
      this.tossed = 0;
      this.credits = CREDITS;
      this.score = 0;
      this.got = [];
      this.message = "";
      this.messageT = 0;
    }
    setState(s) { this.state = s; this.timer = 0; }
    update(frameDt) {
      const dt = frameDt / SUBSTEPS;
      for (let i = 0; i < SUBSTEPS; i++) {
        this.control(dt);
        crane.step(dt);
        // 下降中の押し返しは step の前に集計していた値（原作と同じく physics のあとで読む）
        physicsStep(dt);
        this.headForce = lerp(this.headForce, crane.pushHead / dt, 0.15);
        this.armForce = lerp(this.armForce, crane.pushArm / dt, 0.15);
        this.checkGet();
      }
      this.messageT -= frameDt;
      this.flapT = max(0, this.flapT - frameDt);
      cabinet.btnRight.pose(0, this.state === ST_MOVE_X && this.holdRight ? 0.7 : 0, 0, 0, 0, 0, 1);
      cabinet.btnBack.pose(0, this.state === ST_MOVE_Z && this.holdUp ? 0.7 : 0, 0, 0, 0, 0, 1);
      cabinet.flap.rotate(0.9 * sin((PI * this.flapT) / 1.2), 0, 0);
    }
    control(dt) {
      this.timer += dt;
      let wantX = 0, wantZ = 0;
      crane.slack = this.state === ST_CLOSE;
      if (!crane.slack) crane.vlen = 0;
      switch (this.state) {
        case ST_TOSS:
          if (this.tossed < N_PRIZES && this.timer > this.tossed * 0.12) this.toss();
          if (this.tossed >= N_PRIZES && this.timer > N_PRIZES * 0.12 + 2.5) this.setState(ST_READY);
          break;
        case ST_READY:
          crane.aim = ARM_CLOSED;
          crane.power = P_OPEN;
          if (this.holdRight && this.credits > 0) this.setState(ST_MOVE_X);
          break;
        case ST_MOVE_X:
          if (!this.holdRight) this.setState(ST_WAIT_Z);
          else if (crane.x < WALL_X - 7) wantX = GANTRY_V;
          break;
        case ST_WAIT_Z:
          if (this.holdUp) this.setState(ST_MOVE_Z);
          break;
        case ST_MOVE_Z:
          if (!this.holdUp) this.setState(ST_OPEN);
          else if (crane.z > -WALL_Z + 7) wantZ = -GANTRY_V;
          break;
        case ST_OPEN:
          crane.aim = ARM_OPEN_MAX;
          crane.power = P_OPEN;
          if (this.timer > 0.8 && abs(crane.vz) < 0.5 && abs(crane.vx) < 0.5) {
            this.setState(ST_DESCEND);
            this.headForce = this.armForce = 0;
          }
          break;
        case ST_DESCEND:
          crane.vlen = CABLE_DOWN;
          if ((this.timer > 0.3 && (this.headForce > CLAW_M * G * 0.5 || this.armForce > CLAW_M * G * 3.5)) || crane.tipBottom() > -0.4 || crane.len >= LEN_MAX) {
            crane.vlen = 0;
            this.setState(ST_CLOSE);
            crane.slack = true;
          }
          break;
        case ST_CLOSE:
          crane.aim = ARM_CLOSED;
          crane.power = P_CLOSE;
          if (this.timer > 1.2) this.setState(ST_LIFT);
          break;
        case ST_LIFT:
          crane.power = P_HOLD;
          crane.vlen = -CABLE_UP;
          if (crane.len <= LEN_REST) {
            crane.vlen = 0;
            this.setState(ST_RETURN);
          }
          break;
        case ST_RETURN: {
          const to = new V(HOME_X - crane.x, 0, HOME_Z - crane.z);
          const dist = to.mag();
          if (dist < 0.3 && crane.vx * crane.vx + crane.vz * crane.vz < 1) this.setState(ST_RELEASE);
          else {
            const sp = min(GANTRY_V, sqrt(2 * GANTRY_A * dist) * 0.9);
            to.setMag(sp);
            wantX = to.x;
            wantZ = to.z;
          }
          break;
        }
        case ST_RELEASE:
          crane.aim = ARM_OPEN_MAX;
          crane.power = P_OPEN;
          if (this.timer > 1.6) this.setState(ST_SHUT);
          break;
        case ST_SHUT:
          crane.aim = ARM_CLOSED;
          if (this.timer > 0.9) {
            this.credits--;
            this.setState(this.credits > 0 ? ST_READY : ST_OVER);
          }
          break;
      }
      const nvx = crane.vx + constrain(wantX - crane.vx, -GANTRY_A * dt, GANTRY_A * dt);
      const nvz = crane.vz + constrain(wantZ - crane.vz, -GANTRY_A * dt, GANTRY_A * dt);
      crane.ax = (nvx - crane.vx) / dt;
      crane.az = (nvz - crane.vz) / dt;
      crane.vx = nvx;
      crane.vz = nvz;
      if (crane.x > WALL_X - 6 && crane.vx > 0) crane.vx = 0;
      if (crane.z < -WALL_Z + 6 && crane.vz < 0) crane.vz = 0;
    }
    toss() {
      const p = new Prize(KINDS[this.tossed % KINDS.length]);
      let x, z;
      do {
        x = random(-WALL_X + 5, WALL_X - 5);
        z = random(-WALL_Z + 5, WALL_Z - 5);
      } while (x < HOLE_X1 + 6 && z > HOLE_Z0 - 6);
      p.p.set(x, -40 - random(16), z);
      p.setRandomRotation();
      p.v.set(random(-8, 8), random(0, 20), random(-8, 8));
      p.w.set(random(-3, 3), random(-3, 3), random(-3, 3));
      prizes.push(p);
      this.tossed++;
    }
    checkGet() {
      for (let i = prizes.length - 1; i >= 0; i--) {
        const p = prizes[i];
        if (this.state === ST_TOSS && p.p.y > 4 && insideHole(p.p.x, p.p.z)) {
          p.p.set(random(0, WALL_X - 5), -40, random(-WALL_Z + 5, 0));
          p.v.set(0, 0, 0);
          continue;
        }
        if (!p.counted && p.p.y > 4 && insideHole(p.p.x, p.p.z)) {
          p.counted = true;
          this.score++;
          this.got.push(p.kind.jp);
          this.message = p.kind.jp + " GET!";
          this.messageT = 3;
          this.flapT = 1.2;
          effects.burst();
        }
        if (p.p.y > 26) {
          prizes.splice(i, 1);
          wakeAll();
        }
      }
    }
    stepName() {
      switch (this.state) {
        case ST_TOSS: return "どうぶつを入れています…";
        case ST_READY: return this.credits > 0 ? "→ を押している間、右へ動きます" : "";
        case ST_MOVE_X: return "右へ…";
        case ST_WAIT_Z: return "↑ を押している間、奥へ動きます";
        case ST_MOVE_Z: return "奥へ…";
        case ST_OPEN: case ST_DESCEND: return "下りています…";
        case ST_CLOSE: return "つかむ…";
        case ST_LIFT: case ST_RETURN: return "運んでいます…";
        case ST_RELEASE: case ST_SHUT: return "はなす…";
        default: return "おしまい「やり直す」でもう一度";
      }
    }
  }

  // ------------------------------------------------------------
  // 始める
  // ------------------------------------------------------------
  const cabinet = new Cabinet();
  let crane = new Crane();
  const effects = new Effects();
  const rig = new CameraRig();
  const game = new Game();
  game.reset();

  // ------------------------------------------------------------
  // 画面の文字（原作は 2D を重ねて描いていた。Web では HTML で出す）
  // ------------------------------------------------------------
  const $ = (id) => document.getElementById(id);
  const ui = { credits: $("credits"), score: $("score"), view: $("viewBtn"), step: $("step"), msg: $("message"), got: $("got"), right: $("btnRight"), up: $("btnUp") };
  let last = {};
  function setText(el, key, v) { if (last[key] !== v) { el.textContent = v; last[key] = v; } }
  function drawHud() {
    setText(ui.credits, "c", game.credits + " 回");
    setText(ui.score, "s", game.score + " 個");
    setText(ui.view, "v", "視点：" + VIEW_JP[rig.view]);
    const step = game.stepName();
    setText(ui.step, "st", step);
    ui.step.hidden = !step;
    if (game.messageT > 0) {
      setText(ui.msg, "m", game.message);
      ui.msg.style.opacity = constrain(game.messageT, 0, 1);
      ui.msg.style.transform = `translate(-50%, -50%) scale(${1 + 0.9 * max(0, game.messageT - 2.6)})`;
    } else {
      ui.msg.style.opacity = 0;
    }
    setText(ui.got, "g", game.got.slice(-6).join("・"));
    ui.right.classList.toggle("is-on", game.state === ST_READY || game.state === ST_MOVE_X);
    ui.up.classList.toggle("is-on", game.state === ST_WAIT_Z || game.state === ST_MOVE_Z);
  }

  function resize() {
    const dpr = min(window.devicePixelRatio || 1, 2);
    const w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl.viewport(0, 0, canvas.width, canvas.height);
  }
  addEventListener("resize", resize);
  resize();

  let prev = performance.now();
  function frame(now) {
    // 原作と同じく、1 フレームは長くても 1/30 秒ぶんしか進めない
    const dt = min(1 / 30, max(0.001, (now - prev) / 1000));
    prev = now;
    game.update(dt);
    effects.update(dt);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    rig.apply();
    cabinet.draw();
    for (const p of prizes) p.draw();
    crane.draw();
    effects.draw();
    cabinet.drawGlass();
    drawHud();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  // ------------------------------------------------------------
  // 入力
  // ------------------------------------------------------------
  addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { game.holdRight = true; e.preventDefault(); }
    else if (e.key === "ArrowUp") { game.holdUp = true; e.preventDefault(); }
    else if (e.key === "r" || e.key === "R") game.reset();
    else if (e.key >= "1" && e.key <= "3") rig.setView(+e.key - 1);
  });
  addEventListener("keyup", (e) => {
    if (e.key === "ArrowRight") game.holdRight = false;
    if (e.key === "ArrowUp") game.holdUp = false;
  });
  addEventListener("blur", () => { game.holdRight = game.holdUp = false; });

  // ドラッグで視点を回す。ドラッグしないクリックで次の視点
  let dragging = false, pressed = false, pressX = 0, pressY = 0, px = 0, py = 0;
  canvas.addEventListener("pointerdown", (e) => {
    pressed = true; dragging = false;
    pressX = px = e.clientX; pressY = py = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!pressed) return;
    if (!dragging && Math.hypot(e.clientX - pressX, e.clientY - pressY) > 5) dragging = true;
    if (dragging) rig.drag(e.clientX - px, e.clientY - py);
    px = e.clientX; py = e.clientY;
  });
  canvas.addEventListener("pointerup", () => {
    if (pressed && !dragging) rig.nextView();
    pressed = false;
  });
  canvas.addEventListener("pointercancel", () => { pressed = false; });
  canvas.addEventListener("wheel", (e) => {
    e.preventDefault();
    const c = e.deltaY > 0 ? 1 : -1;
    if (e.shiftKey) rig.dolly(c);
    else rig.zoom(c);
  }, { passive: false });
  ui.view.addEventListener("click", () => rig.nextView());
  $("resetBtn").addEventListener("click", () => game.reset());

  // 画面のボタン（押している間だけ動く。スマホでも遊べる）
  function holdButton(el, key) {
    const on = (e) => { e.preventDefault(); game[key] = true; el.classList.add("is-down"); el.setPointerCapture?.(e.pointerId); };
    const off = () => { game[key] = false; el.classList.remove("is-down"); };
    el.addEventListener("pointerdown", on);
    el.addEventListener("pointerup", off);
    el.addEventListener("pointercancel", off);
    el.addEventListener("lostpointercapture", off);
    el.addEventListener("contextmenu", (e) => e.preventDefault());
  }
  holdButton(ui.right, "holdRight");
  holdButton(ui.up, "holdUp");

  // 動作確認用（ゲームには影響しない）
  window.__zoo = { get game() { return game; }, get crane() { return crane; }, get prizes() { return prizes; }, rig };
})();
