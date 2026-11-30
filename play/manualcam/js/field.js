// ============================================================
// Field：撮影する場所（原作の Field・FieldMeadow・FieldStation タブ）
//   描く順番：① 空（Z バッファに書かない）② 遠景の帯（光なし）③ 光源 ④ 不透明な物 ⑤ 動く物 ⑥ 切り抜きの板
//   ⑦ 草花の板を「奥から手前の順」に並べ替えて描く
// ============================================================
"use strict";

class Field {
  constructor() {
    this.title = ""; this.ev = 14;
    this.start = new V(); this.startYaw = 0;
    this.minX = 0; this.maxX = 0; this.minZ = 0; this.maxZ = 0;
    this.blocks = []; this.defaults = [5, 4, 0];
    this.sky = null; this.far = []; this.solid = []; this.cutouts = []; this.sprites = [];
  }
  hasMovers() { return true; }

  render(t, eye) {
    noLights();
    const gl = G.gl;
    gl.depthMask(false);
    pushMatrix();
    translate(eye.x, eye.y, eye.z);
    this.sky.draw();
    popMatrix();
    gl.depthMask(true);
    for (const m of this.far) m.draw();
    this.lights();
    this.drawBody(t, eye);
  }

  renderDepth(t, eye) {
    noLights();
    for (const m of this.far) m.draw();
    this.drawBody(t, eye);
  }

  drawBody(t, eye) {
    for (const m of this.solid) m.draw();
    this.drawMoving(t);
    for (const m of this.cutouts) m.draw();
    this.drawSprites(t, eye);
  }

  // 草花の板：遠い順に並べ、同じ画像が続く所はまとめて描く
  drawSprites(t, eye) {
    const sp = this.sprites;
    for (const s of sp) s.dist = sq(s.x - eye.x) + sq(s.z - eye.z);
    sp.sort((a, b) => b.dist - a.dist);
    if (!this.spriteBuf || this.spriteBuf.length < sp.length * 48) this.spriteBuf = new Float32Array(sp.length * 48);
    const f = this.spriteBuf;
    let k = 0;
    for (const s of sp) k = s.write(f, k, t, eye);
    const gl = G.gl;
    setMaterial([1, 1, 1, 1], [0, 0, 0], 1, [0, 0, 0]);
    uploadLights();
    applyMaterial();
    gl.bindBuffer(gl.ARRAY_BUFFER, G.dyn);
    gl.bufferData(gl.ARRAY_BUFFER, f.subarray(0, k), gl.STREAM_DRAW);
    bindAttribs();
    let i = 0;
    while (i < sp.length) {
      let j = i + 1;
      while (j < sp.length && sp[j].img === sp[i].img) j++;
      bindTex(sp[i].img);
      gl.drawArrays(gl.TRIANGLES, i * 6, (j - i) * 6);
      i = j;
    }
  }

  clampWalk(p, prev) {
    p.x = constrain(p.x, this.minX, this.maxX);
    p.z = constrain(p.z, this.minZ, this.maxZ);
    for (const b of this.blocks) {
      if (p.x > b[0] && p.x < b[2] && p.z > b[1] && p.z < b[3]) {
        if (!(prev.x > b[0] && prev.x < b[2])) p.x = prev.x;
        else p.z = prev.z;
      }
    }
    return p;
  }

  cluster(texName, n, each, x0, z0, x1, z1, rad, hMin, hMax, sway) {
    const img = tex(texName);
    for (let c = 0; c < n; c++) {
      const cx = random(x0, x1), cz = random(z0, z1);
      for (let i = 0; i < each; i++) {
        const a = random(TWO_PI), r = rad * sqrt(random(1)) * random(0.4, 1);
        const x = cx + cos(a) * r, z = cz + sin(a) * r * 0.8;
        const h = random(hMin, hMax);
        this.sprites.push(new Sprite(img, x, -this.groundAt(x, z) + 4, z, (h * img.width) / img.height, h, sway));
      }
    }
  }

  scatter(texName, n, x0, z0, x1, z1, hMin, hMax, sway) {
    const img = tex(texName);
    for (let i = 0; i < n; i++) {
      const x = random(x0, x1), z = random(z0, z1), h = random(hMin, hMax);
      this.sprites.push(new Sprite(img, x, -this.groundAt(x, z) + 4, z, (h * img.width) / img.height, h, sway));
    }
  }
}

// いつも視点のほうを向く板（縦の軸まわりだけ回る）
class Sprite {
  constructor(img, x, y, z, w, h, sway) {
    this.img = img; this.x = x; this.y = y; this.z = z; this.w = w; this.h = h; this.sway = sway;
    this.phase = random(TWO_PI); this.flip = random(1) < 0.5; this.dist = 0;
  }
  write(f, k, t, eye) {
    const dx = eye.x - this.x, dz = eye.z - this.z;
    const len = max(1, sqrt(dx * dx + dz * dz));
    const rx = (-dz / len) * this.w / 2, rz = (dx / len) * this.w / 2;
    const sx = this.sway * sin(t * 1.7 + this.phase) + this.sway * 0.4 * sin(t * 3.1 + this.phase * 2);
    const n = new V((dx / len) * 0.5, -1, (dz / len) * 0.5).normalize();
    const u0 = this.flip ? 1 : 0, u1 = this.flip ? 0 : 1;
    const x = this.x, y = this.y, z = this.z, h = this.h;
    const A = [x - rx + sx, y - h, z - rz, u0, 0], B = [x + rx + sx, y - h, z + rz, u1, 0], C = [x + rx, y, z + rz, u1, 1], D = [x - rx, y, z - rz, u0, 1];
    for (const p of [A, B, C, A, C, D]) {
      f[k++] = p[0]; f[k++] = p[1]; f[k++] = p[2]; f[k++] = p[3]; f[k++] = p[4]; f[k++] = n.x; f[k++] = n.y; f[k++] = n.z;
    }
    return k;
  }
}

const smooth01 = (v) => { v = constrain(v, 0, 1); return v * v * (3 - 2 * v); };

// ============================================================
// A. 花畑と風車の丘（夏の昼下がり）
// ============================================================
class FieldMeadow extends Field {
  constructor() {
    super();
    this.WX = 600; this.WZ = -2600;
    this.title = "花畑の丘";
    this.ev = 14;
    this.start.set(0, 0, 900);
    this.startYaw = 0;
    this.minX = -1800; this.maxX = 2000; this.minZ = -1900; this.maxZ = 1600;
    this.defaults = [8, 4, 0];
  }

  groundAt(x, z) {
    const slope = 0.05 * constrain(-(z + 200), 0, 2800);
    const d = dist2(x, z, this.WX, this.WZ);
    const mound = 260 * smooth01(1 - d / 1300);
    const wave = 35 * sin(x / 900 + 1) * cos(z / 1150);
    const r = dist2(x, z, 0, -1000);
    const edge = 320 * smooth01((r - 3800) / 1800);
    return slope + mound + wave + edge;
  }

  build() {
    randomSeed(7);
    this.sky = skyMesh(new Mesh("a_sky"), 40000, 0.5);
    this.far.push(this.groundBand(new Mesh("a_treeline"), 0, -1000, 5300, 1700, 6, 260));
    const hf = (x, z) => this.groundAt(x, z);
    this.solid.push(terrainMesh(new Mesh("a_grass").material(10, 4), -7000, -7000, 7000, 7000, 70, 70, 260, hf));
    this.wy = -this.groundAt(this.WX, this.WZ) + 15;
    this.windmill = new Model("windmill");
    this.sails = new Model("windmill_sails");
    this.sheepBody = new Model("sheep_body");
    this.sheepHead = new Model("sheep_head");
    this.sheepLeg = new Model("sheep_leg");
    this.sheep = [new Sheep(this, -150, -1250, 260, 0.09, 0), new Sheep(this, 420, -1550, 200, -0.07, 2), new Sheep(this, -750, -820, 230, 0.06, 4)];
    this.tree(-1500, -350, 1300);
    this.tree(-2700, -3300, 1500);
    this.tree(2400, -3700, 1400);
    this.tree(3300, -1600, 1200);
    this.tree(-3400, -1500, 1300);
    this.tree(1600, 2600, 1300);
    this.tree(-1900, 2900, 1400);
    this.scatter("a_tuft", 240, -1900, -1500, 2100, 1700, 50, 105, 5);
    this.cluster("a_lupine", 30, 7, -1700, -400, 1900, 1500, 300, 55, 150, 4);
    this.cluster("a_lupine", 8, 14, -900, 300, 900, 1500, 260, 80, 140, 4);
    this.cluster("a_daisy", 26, 12, -1700, -600, 1900, 1600, 200, 36, 66, 3);
    this.cluster("a_lupine", 18, 5, -1800, -2100, 2000, -500, 380, 55, 135, 4);
    this.cluster("a_daisy", 14, 8, -1800, -2100, 2000, -500, 260, 40, 60, 3);
  }

  tree(x, z, h) {
    const img = tex("a_tree");
    this.sprites.push(new Sprite(img, x, -this.groundAt(x, z) + 30, z, (h * img.width) / img.height, h, 6));
  }

  groundBand(m, cx, cz, r, h, repeat, sink) {
    const seg = 96;
    for (let i = 0; i <= seg; i++) {
      const a = (TWO_PI * i) / seg;
      const x = cx + r * sin(a), z = cz - r * cos(a);
      const yb = -this.groundAt(x, z) + sink;
      m.v(x, yb - h, z, (repeat * i) / seg, 0, -sin(a), 0, cos(a));
      m.v(x, yb, z, (repeat * i) / seg, 1, -sin(a), 0, cos(a));
    }
    for (let i = 0; i < seg; i++) m.quad(2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1);
    return m;
  }

  lights() {
    lightSpecular(90, 88, 80);
    directionalLight(255, 242, 220, 0.35, 0.78, -0.52);
    ambientLight(78, 90, 110);
  }

  drawMoving(t) {
    pushMatrix();
    translate(this.WX, this.wy, this.WZ);
    this.windmill.draw();
    translate(0, -1275, 280);
    rotateZ(t * TWO_PI * 0.3);
    this.sails.draw();
    popMatrix();
    for (const s of this.sheep) s.draw(t);
  }
}

// 羊 1 頭：円を描いてゆっくり歩き、ときどき頭を下げて草をはむ
class Sheep {
  constructor(f, cx, cz, r, w, ph) { this.f = f; this.cx = cx; this.cz = cz; this.r = r; this.w = w; this.ph = ph; }
  draw(t) {
    const f = this.f, w = this.w;
    const walk = t * w + (0.6 * sin(t * 0.21 + this.ph) * abs(w)) / 0.08;
    const speed = w + (0.6 * 0.21 * cos(t * 0.21 + this.ph) * abs(w)) / 0.08;
    const a = walk + this.ph;
    const x = this.cx + this.r * cos(a), z = this.cz + this.r * sin(a);
    const dx = -sin(a) * speed, dz = cos(a) * speed;
    const heading = atan2(dx, dz);
    const gait = abs(speed) > 0.02 ? 1 : 0;
    const graze = constrain(1 - abs(speed) * 25, 0, 1);
    pushMatrix();
    translate(x, -f.groundAt(x, z) + 2, z);
    rotateY(heading);
    translate(0, -sin(t * 7) * 1.2 * gait, 0);
    f.sheepBody.draw();
    pushMatrix();
    translate(0, -88, 55);
    rotateX(-lerp(-0.05, 0.75, graze) - 0.06 * sin(t * 2 + this.ph));
    f.sheepHead.draw();
    popMatrix();
    const hip = [[14, 30], [-14, 30], [14, -34], [-14, -34]];
    for (let i = 0; i < 4; i++) {
      pushMatrix();
      translate(hip[i][0], -56, hip[i][1]);
      rotateX(0.32 * sin(t * 7 + (i === 0 || i === 3 ? 0 : PI)) * gait);
      f.sheepLeg.draw();
      popMatrix();
    }
    popMatrix();
  }
}

// ============================================================
// B. 夕暮れの田舎の駅
// ============================================================
class FieldStation extends Field {
  constructor() {
    super();
    this.PH = 90; this.TX = 470; this.PERIOD = 42; this.SPEED = 2300;
    this.streetLamps = [[250, -1300], [250, -2300], [-250, 1500]];
    this.title = "夕暮れの駅";
    this.ev = 10;
    this.start.set(-60, 0, 1700);
    this.startYaw = 0.12;
    this.minX = -230; this.maxX = 250; this.minZ = -2400; this.maxZ = 2400;
    this.defaults = [3, 5, 0];
    this.blocks.push([-235, 180, -150, 560]);
    this.blocks.push([-300, -260, -150, -110]);
    for (const p of this.pillarPos()) this.blocks.push([p[0] - 20, p[1] - 20, p[0] + 20, p[1] + 20]);
  }

  pillarPos() { return [[120, -650], [120, -220], [120, 220], [120, 650]]; }

  groundAt(x, z) {
    if (x > -300 && x < 300 && z > -2600 && z < 2600) return this.PH;
    return 0;
  }

  build() {
    const PH = this.PH, TX = this.TX, P = (x, y, z) => new V(x, y, z);
    randomSeed(11);
    this.sky = skyMesh(new Mesh("b_sky"), 40000, 0.47);
    this.far.push(bandMesh(new Mesh("b_mountains"), 0, 0, 24000, 300, 2600, -PI, PI, 3));
    this.far.push(bandMesh(new Mesh("b_village"), 0, 0, 7000, 120, 900, -PI, PI, 6));
    const ground = new Mesh("b_field").material(6, 3);
    ground.flat(P(-9000, 1, -9000), P(9000, 1, -9000), P(9000, 1, 9000), P(-9000, 1, 9000), 0, 0, 43, 43);
    this.flipUp(ground);
    this.solid.push(ground);
    const ballast = new Mesh("b_ballast").material(10, 4);
    ballast.flat(P(300, -2, -9000), P(650, -2, -9000), P(650, -2, 9000), P(300, -2, 9000), 0, 0, 1.75, 90);
    this.flipUp(ballast);
    this.solid.push(ballast);
    const rails = new Mesh("b_rail").material(120, 30);
    boxMesh(rails, TX - 53, -10, 0, 7, 15, 18000, 0);
    boxMesh(rails, TX + 53, -10, 0, 7, 15, 18000, 0);
    this.railUV(rails);
    this.solid.push(rails);
    const plat = new Mesh("b_concrete").material(12, 4);
    boxMesh(plat, 0, -PH / 2, 0, 600, PH, 5200, 200);
    this.solid.push(plat);
    const tactile = new Mesh("b_tactile").material(25, 6);
    tactile.flat(P(190, -PH - 0.6, -2600), P(220, -PH - 0.6, -2600), P(220, -PH - 0.6, 2600), P(190, -PH - 0.6, 2600), 0, 0, 1, 173);
    this.flipUp(tactile);
    this.solid.push(tactile);
    this.station = new Model("station");
    this.bench = new Model("bench");
    this.vending = new Model("vending");
    this.lamp = new Model("streetlamp");
    const fence = new Mesh("b_fence").material(30, 8);
    const fh = 105, fw = (fh * tex("b_fence").width) / tex("b_fence").height;
    this.fenceRun(fence, -298, -2600, -760, fh, fw);
    this.fenceRun(fence, -298, 760, 2600, fh, fw);
    this.cutouts.push(fence);
    this.scatter("a_tuft", 110, 660, -3000, 1200, 3000, 40, 90, 3);
    this.cluster("a_daisy", 14, 7, 680, -2800, 1150, 2800, 120, 30, 55, 2);
    this.scatter("a_tuft", 70, -560, -2600, -320, -760, 45, 95, 3);
    this.scatter("a_tuft", 70, -560, 760, -320, 2600, 45, 95, 3);
    this.cluster("a_daisy", 8, 6, -540, -2500, -340, -800, 100, 35, 60, 2);
    this.cluster("a_daisy", 8, 6, -540, 800, -340, 2500, 100, 35, 60, 2);
    this.train = new Model("train");
  }

  flipUp(m) { for (let i = 0; i < m.count(); i++) { const k = i * 8; m.data[k + 5] = 0; m.data[k + 6] = -1; m.data[k + 7] = 0; } }
  railUV(m) { for (let i = 0; i < m.count(); i++) { const k = i * 8; m.data[k + 3] = m.data[k + 2] / 300; } }
  fenceRun(m, x, z0, z1, h, w) {
    const PH = this.PH, P = (a, b, c) => new V(a, b, c);
    for (let z = z0; z < z1; z += w) {
      const ze = min(z1, z + w);
      m.flat(P(x, -PH - h, ze), P(x, -PH - h, z), P(x, -PH, z), P(x, -PH, ze), 0, 0, (ze - z) / w, 1);
    }
  }

  trainZ(t) { const p = (t + 14) % this.PERIOD; return -9500 + this.SPEED * p; }

  lights() {
    const PH = this.PH;
    lightSpecular(255, 200, 150);
    directionalLight(255, 150, 85, -0.28, 0.22, 1);
    lightSpecular(0, 0, 0);
    ambientLight(62, 52, 82);
    lightFalloff(1, 0.0015, 0.0000018);
    lightSpecular(200, 200, 190);
    pointLight(255, 245, 225, 31, -PH - 285, 0);
    for (const s of this.streetLamps) pointLight(255, 190, 120, s[0] + (s[0] > 0 ? -95 : 95), -PH - 480, s[1]);
    lightFalloff(1, 0.004, 0.00002);
    pointLight(200, 215, 235, -150, -PH - 120, -185);
    lightFalloff(1, 0, 0);
  }

  drawMoving(t) {
    pushMatrix();
    translate(0, -this.PH, 0);
    this.station.draw();
    pushMatrix(); translate(-205, 0, 370); this.bench.draw(); popMatrix();
    pushMatrix(); translate(-255, 0, -185); this.vending.draw(); popMatrix();
    for (const s of this.streetLamps) {
      pushMatrix();
      translate(s[0], 0, s[1]);
      if (s[0] < 0) rotateY(PI);
      this.lamp.draw();
      popMatrix();
    }
    popMatrix();
    const z = this.trainZ(t);
    if (z < -9400 || z > 9800) return;
    pushMatrix();
    translate(this.TX, -17, z);
    this.train.draw();
    popMatrix();
  }
}
