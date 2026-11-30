// ============================================================
// Mesh：頂点（位置・テクスチャ座標 u,v・法線）と三角形のリストで形を持つ（原作の Mesh タブと同じ）
//   最初の 1 回だけ GPU のバッファにまとめ、以後はそれを描き直す
// ============================================================
"use strict";

class Mesh {
  constructor(img) {
    this.img = typeof img === "string" ? tex(img) : img;
    this.data = [];           // 1 頂点 = x, y, z, u, v, nx, ny, nz
    this.tris = [];
    this.tintC = 0xffffff;
    this.spec = 0; this.shine = 1; this.emis = 0;
    this.buf = null; this.n = 0;
  }
  tint(c) { this.tintC = c; return this; }
  material(specular, shininess) { this.spec = specular; this.shine = shininess; return this; }
  emissive(c) { this.emis = c; return this; }
  count() { return this.data.length / 8; }
  v(x, y, z, u, vv, nx, ny, nz) { this.data.push(x, y, z, u, vv, nx, ny, nz); this.buf = null; return this.count() - 1; }
  tri(a, b, c) { this.tris.push(a, b, c); }
  quad(a, b, c, d) { this.tri(a, b, c); this.tri(a, c, d); }
  flat(p0, p1, p2, p3, u0, v0, u1, v1) {
    const n = V.sub(p1, p0).cross(V.sub(p3, p0)).normalize();
    const a = this.v(p0.x, p0.y, p0.z, u0, v0, n.x, n.y, n.z);
    const b = this.v(p1.x, p1.y, p1.z, u1, v0, n.x, n.y, n.z);
    const c = this.v(p2.x, p2.y, p2.z, u1, v1, n.x, n.y, n.z);
    const d = this.v(p3.x, p3.y, p3.z, u0, v1, n.x, n.y, n.z);
    this.quad(a, b, c, d);
  }
  bake() {
    const gl = G.gl, f = new Float32Array(this.tris.length * 8);
    for (let i = 0; i < this.tris.length; i++) {
      const k = this.tris[i] * 8;
      for (let j = 0; j < 8; j++) f[i * 8 + j] = this.data[k + j];
    }
    this.buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buf);
    gl.bufferData(gl.ARRAY_BUFFER, f, gl.STATIC_DRAW);
    this.n = this.tris.length;
  }
  draw() {
    if (!this.buf) this.bake();
    const gl = G.gl, t = hexToRgb(this.tintC), s = this.spec / 255;
    setMaterial([t[0], t[1], t[2], 1], [s, s, s], this.shine, hexToRgb(this.emis));
    uploadLights();
    applyMaterial();
    bindTex(this.img);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buf);
    bindAttribs();
    gl.drawArrays(gl.TRIANGLES, 0, this.n);
  }
}

// ------------------------------------------------------------
// 形を作る関数（原作と同じ式）
// ------------------------------------------------------------
function boxMesh(m, cx, cy, cz, w, h, d, tile) {
  const x0 = cx - w / 2, x1 = cx + w / 2, y0 = cy - h / 2, y1 = cy + h / 2, z0 = cz - d / 2, z1 = cz + d / 2;
  const tw = tile > 0 ? w / tile : 1, th = tile > 0 ? h / tile : 1, td = tile > 0 ? d / tile : 1;
  const P = (x, y, z) => new V(x, y, z);
  m.flat(P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1), 0, 0, tw, th);
  m.flat(P(x1, y0, z0), P(x0, y0, z0), P(x0, y1, z0), P(x1, y1, z0), 0, 0, tw, th);
  m.flat(P(x1, y0, z1), P(x1, y0, z0), P(x1, y1, z0), P(x1, y1, z1), 0, 0, td, th);
  m.flat(P(x0, y0, z0), P(x0, y0, z1), P(x0, y1, z1), P(x0, y1, z0), 0, 0, td, th);
  m.flat(P(x0, y0, z0), P(x1, y0, z0), P(x1, y0, z1), P(x0, y0, z1), 0, 0, tw, td);
  m.flat(P(x0, y1, z1), P(x1, y1, z1), P(x1, y1, z0), P(x0, y1, z0), 0, 0, tw, td);
  return m;
}

function skyMesh(m, r, uOffset) {
  const seg = 48, rows = 24;
  for (let j = 0; j <= rows; j++) {
    const th = (PI * j) / rows;
    for (let i = 0; i <= seg; i++) {
      const ph = (TWO_PI * i) / seg;
      const x = sin(th) * sin(ph), y = -cos(th), z = -sin(th) * cos(ph);
      m.v(x * r, y * r, z * r, i / seg + uOffset, j / rows, -x, -y, -z);
    }
  }
  for (let j = 0; j < rows; j++) for (let i = 0; i < seg; i++) {
    const a = j * (seg + 1) + i, b = a + seg + 1;
    m.quad(a, b, b + 1, a + 1);
  }
  return m;
}

function bandMesh(m, cx, cz, r, yBottom, h, a0, a1, repeat) {
  const seg = 64;
  for (let i = 0; i <= seg; i++) {
    const a = lerp(a0, a1, i / seg);
    const x = cx + r * sin(a), z = cz - r * cos(a), u = (repeat * i) / seg;
    m.v(x, yBottom - h, z, u, 0, -sin(a), 0, cos(a));
    m.v(x, yBottom, z, u, 1, -sin(a), 0, cos(a));
  }
  for (let i = 0; i < seg; i++) m.quad(2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1);
  return m;
}

function terrainMesh(m, x0, z0, x1, z1, nx, nz, tile, fn) {
  const base = m.count(), e = 20;
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const x = lerp(x0, x1, i / nx), z = lerp(z0, z1, j / nz);
    const hgt = fn(x, z);
    const n = new V(fn(x - e, z) - fn(x + e, z), -2 * e, fn(x, z - e) - fn(x, z + e)).normalize();
    m.v(x, -hgt, z, x / tile, z / tile, n.x, n.y, n.z);
  }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const a = base + j * (nx + 1) + i, b = a + nx + 1;
    m.quad(a, a + 1, b + 1, b);
  }
  return m;
}

// ------------------------------------------------------------
// Model：Blender で作った形（OBJ）を読む（原作の Model と同じ規則で材質を決める）
// ------------------------------------------------------------
const objCache = new Map();
class Model {
  constructor(name) {
    this.parts = [];
    const lines = objCache.get(name).split("\n");
    const vs = [], vts = [], vns = [];
    let cur = null;
    for (const ln of lines) {
      const w = ln.trim().split(/\s+/);
      if (!w[0]) continue;
      if (w[0] === "v") vs.push([+w[1], +w[2], +w[3]]);
      else if (w[0] === "vt") vts.push([+w[1], +w[2]]);
      else if (w[0] === "vn") vns.push([+w[1], +w[2], +w[3]]);
      else if (w[0] === "usemtl") { cur = this.materialMesh(w[1]); this.parts.push(cur); }
      else if (w[0] === "f" && cur) {
        const ids = [];
        for (let k = 0; k < 3; k++) {
          const t = w[k + 1].split("/");
          const p = vs[+t[0] - 1], uv = vts[+t[1] - 1], n = vns[+t[2] - 1];
          ids.push(cur.v(p[0], p[1], p[2], uv[0], uv[1], n[0], n[1], n[2]));
        }
        cur.tri(ids[0], ids[2], ids[1]);
      }
    }
  }
  materialMesh(m) {
    let base = m, tint = null;
    if (m.includes("#")) { base = m.slice(0, m.indexOf("#")); tint = m.slice(m.indexOf("#") + 1); }
    let me;
    if (base.startsWith("@c_")) me = new Mesh(whiteTex()).tint(parseInt(base.slice(3), 16)).material(25, 6);
    else if (base.startsWith("@emit_")) me = new Mesh(whiteTex()).tint(0x1e1e1e).emissive(parseInt(base.slice(6), 16));
    else {
      me = new Mesh(base);
      if (tint) me.tint(parseInt(tint, 16));
      const sp = this.shine(base);
      me.material(sp[0], sp[1]);
    }
    return me;
  }
  shine(base) {
    if (base.startsWith("b_train")) return [70, 16];
    if (base === "b_vending") return [90, 24];
    if (base === "b_pillar") return [30, 8];
    if (base === "b_roof") return [35, 8];
    if (base === "a_windmill_window") return [25, 10];
    return [8, 3];
  }
  draw() { for (const m of this.parts) m.draw(); }
}
