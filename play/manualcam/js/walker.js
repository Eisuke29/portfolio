// ============================================================
// Walker：散策する人（一人称の視点）と CameraBody：カメラの設定・手に持つカメラ（原作と同じ式）
// ============================================================
"use strict";

class Walker {
  constructor() {
    this.pos = new V(); this.yaw = 0; this.pitch = 0; this.eyeH = 158; this.bob = 0;
    this.fw = this.bk = this.lf = this.rt = this.run = false;
    this.target = null; this.markT = 0;
  }
  placeAt(f) { this.pos.set(f.start.x, -f.groundAt(f.start.x, f.start.z), f.start.z); this.yaw = f.startYaw; this.pitch = 0.02; this.target = null; }
  eye() { return new V(this.pos.x, this.pos.y - this.eyeH + sin(this.bob) * 1.6, this.pos.z); }
  forward() { return new V(sin(this.yaw) * cos(this.pitch), -sin(this.pitch), -cos(this.yaw) * cos(this.pitch)); }
  right() { return new V(cos(this.yaw), 0, sin(this.yaw)); }

  update(dt, f) {
    const sp = (this.run ? 420 : 190) * dt;
    let mv = new V();
    const fw2 = new V(sin(this.yaw), 0, -cos(this.yaw));
    if (this.fw) mv.add(fw2);
    if (this.bk) mv.sub(fw2);
    if (this.rt) mv.add(this.right());
    if (this.lf) mv.sub(this.right());
    if (this.fw || this.bk || this.lf || this.rt) this.target = null;
    if (this.target) {
      const d = new V(this.target.x - this.pos.x, 0, this.target.z - this.pos.z);
      if (d.mag() < 15) this.target = null;
      else {
        mv = d;
        const want = atan2(d.x, -d.z);
        const diff = atan2(sin(want - this.yaw), cos(want - this.yaw));
        this.yaw += diff * min(1, dt * 2.5);
      }
    }
    this.markT += dt;
    if (mv.mag() > 0) {
      mv.normalize().mult(sp);
      const prev = this.pos.copy(), next = V.add(this.pos, mv);
      f.clampWalk(next, prev);
      if (this.target && V.dist(next, prev) < sp * 0.3) this.target = null;
      this.pos.set(next.x, -f.groundAt(next.x, next.z), next.z);
      this.bob += dt * (this.run ? 13 : 8.5);
    }
  }

  pickGround(mx, my, f) {
    const fv = radians(50) / 2, asp = width / height;
    const nx = (mx - width / 2) / (width / 2), ny = (height / 2 - my) / (height / 2);
    const fwd = this.forward(), r = this.right(), up = fwd.cross(r).normalize();
    const d = V.add(fwd, V.mult(r, nx * tan(fv) * asp)).add(V.mult(up, ny * tan(fv))).normalize();
    const e = this.eye();
    for (let t = 30; t < 6000; t += 15) {
      const p = V.add(e, V.mult(d, t));
      if (p.y >= -f.groundAt(p.x, p.z)) return p;
    }
    return null;
  }

  walkTo(p, f) {
    if (!p) return;
    const q = p.copy();
    f.clampWalk(q, q.copy());
    this.target = new V(q.x, -f.groundAt(q.x, q.z), q.z);
    this.markT = 0;
  }

  // 行き先の印（地面に広がる輪）
  drawTarget() {
    if (!this.target) return;
    const a = 1 - (this.markT % 1.2) / 1.2, r = (40 + 50 * (1 - a)) / 2, w = 1.6;
    const seg = 48, f = new Float32Array(seg * 6 * 8);
    const cx = this.target.x, cy = this.target.y - 3, cz = this.target.z;
    let k = 0;
    const put = (ang, rr) => { f[k++] = cx + cos(ang) * rr; f[k++] = cy; f[k++] = cz + sin(ang) * rr; f[k++] = 0.5; f[k++] = 0.5; f[k++] = 0; f[k++] = -1; f[k++] = 0; };
    for (let i = 0; i < seg; i++) {
      const a0 = (TWO_PI * i) / seg, a1 = (TWO_PI * (i + 1)) / seg;
      put(a0, r - w); put(a1, r - w); put(a1, r + w);
      put(a0, r - w); put(a1, r + w); put(a0, r + w);
    }
    const saved = G.lit; G.lit = false;
    setMaterial([1, 1, 1, a], [0, 0, 0], 1, [0, 0, 0]);
    bindTex(whiteTex());
    drawDynamic(f, seg * 6);
    G.lit = saved;
  }

  applyCamera(fovYdeg, aspect) {
    const e = this.eye(), c = V.add(e, this.forward());
    camera(e.x, e.y, e.z, c.x, c.y, c.z, 0, 1, 0);
    perspective(radians(fovYdeg), aspect, 4, 90000);
  }

  setKey(e, on) {
    const k = e.key.toLowerCase();
    if (k === "w" || (e.key === "ArrowUp" && mode === WALK)) this.fw = on;
    if (k === "s" || (e.key === "ArrowDown" && mode === WALK)) this.bk = on;
    if (k === "a" || (e.key === "ArrowLeft" && mode === WALK)) this.lf = on;
    if (k === "d" || (e.key === "ArrowRight" && mode === WALK)) this.rt = on;
    if (e.key === "Shift") this.run = on;
  }
}

class CameraBody {
  constructor() {
    this.F = [1.4, 1.8, 2, 2.8, 3.5, 4, 5.6, 6.3, 8, 11, 16, 22];
    this.SS = [1 / 4000, 1 / 2000, 1 / 1000, 1 / 500, 1 / 250, 1 / 125, 1 / 60, 1 / 30, 1 / 15, 1 / 8, 1 / 4, 1 / 2, 1];
    this.SSL = ["1/4000", "1/2000", "1/1000", "1/500", "1/250", "1/125", "1/60", "1/30", "1/15", "1/8", "1/4", "1/2", "1\""];
    this.ISO = [100, 200, 400, 800, 1600, 3200, 6400, 12800];
    this.NRL = ["切", "弱", "強"];
    this.ND = [0, 3, 6];
    this.ITEMS = ["F値", "シャッター", "ISO", "ノイズ低減", "ND"];
    this.iF = 8; this.iS = 4; this.iI = 0; this.nr = 1; this.nd = 0; this.sel = 0;
    this.focal = 50; this.invFocus = 1 / 5; this.tripod = false; this.peaking = false;
  }
  applyDefaults(f) { this.iF = f.defaults[0]; this.iS = f.defaults[1]; this.iI = f.defaults[2]; this.nd = 0; this.invFocus = 1 / 6; this.focal = 50; }
  fnum() { return this.F[this.iF]; }
  shutter() { return this.SS[this.iS]; }
  iso() { return this.ISO[this.iI]; }
  focusM() { return this.invFocus < 0.002 ? 9999 : 1 / this.invFocus; }
  evSet() { return Math.log2(sq(this.fnum()) / this.shutter()) - Math.log2(this.iso() / 100) + this.ND[this.nd]; }
  gain(f) { return pow(2, f.ev - this.evSet()); }
  fovY() { return degrees(2 * atan(12 / this.focal)); }
  zoom(c) { this.focal = constrain(this.focal * pow(1.08, -c), 24, 135); }
  keyPressed(e) {
    const k = e.key.toLowerCase();
    if (k === "f") dev.autoFocus();
    if (k === "t") this.tripod = !this.tripod;
    if (k === "p") this.peaking = !this.peaking;
    if (k === "q") this.zoom(1);
    if (k === "e") this.zoom(-1);
  }
  change(d) {
    if (this.sel === 0) this.iF = constrain(this.iF + d, 0, this.F.length - 1);
    if (this.sel === 1) this.iS = constrain(this.iS + d, 0, this.SS.length - 1);
    if (this.sel === 2) this.iI = constrain(this.iI + d, 0, this.ISO.length - 1);
    if (this.sel === 3) this.nr = constrain(this.nr + d, 0, 2);
    if (this.sel === 4) this.nd = constrain(this.nd + d, 0, 2);
  }
  ssLabel() { return this.SSL[this.iS]; }
  focusLabel() { return this.invFocus < 0.002 ? "∞" : this.focusM() >= 10 ? this.focusM().toFixed(0) + "m" : this.focusM().toFixed(1) + "m"; }

  // 手に持つカメラ（背面が見える）を視点の前に描く。raise：0＝右下に下ろしている、1＝目の前に構えた
  drawInHand(w, raise) {
    const e = raise * raise * (3 - 2 * raise);
    const eye = w.eye(), f = w.forward(), r = w.right(), u = f.cross(r).normalize();
    const tilt = 0.42 * (1 - e) + 0.05 * sin(w.bob) * (1 - e);
    const uu = V.add(V.mult(u, cos(tilt)), V.mult(f, sin(tilt)));
    const ff = V.sub(V.mult(f, cos(tilt)), V.mult(u, sin(tilt)));
    const c = V.add(eye, V.mult(f, lerp(30, 9, e)));
    c.add(V.mult(r, lerp(11.5, 0, e) + sin(w.bob * 0.5) * 0.4 * (1 - e)));
    c.add(V.mult(u, lerp(-6.8, 0, e) + abs(cos(w.bob * 0.5)) * 0.4 * (1 - e)));
    const back = tex("c_cam_back"), top = tex("c_cam_top");
    const bw = 15, bh = (bw * back.height) / back.width, tw = bw, td = (tw * top.height) / top.width;
    const gl = G.gl;
    gl.disable(gl.DEPTH_TEST);
    G.model = M4.ident();
    const s = 70 / 255;
    setMaterial([1, 1, 1, 1], [s, s, s], 12, [0, 0, 0]);
    const tc = V.add(c, V.mult(uu, bh * 0.36)).add(V.mult(ff, td / 2 - 0.5));
    this.quadAt(top, tc, V.mult(r, tw / 2), V.mult(ff, td / 2), V.mult(uu, 1), true);
    this.quadAt(back, c, V.mult(r, bw / 2), V.mult(uu, bh / 2), V.mult(ff, -1), false);
    const lcd = dev.lastPhoto();
    if (lcd) {
      const lx0 = 0.095, ly0 = 0.38, lx1 = 0.585, ly1 = 0.91;
      const lw = (lx1 - lx0) * bw, lh = (ly1 - ly0) * bh, pw = min(lw, lh * 1.5), ph = pw / 1.5;
      const lc = V.add(c, V.mult(r, ((lx0 + lx1) / 2 - 0.5) * bw)).add(V.mult(uu, (0.5 - (ly0 + ly1) / 2) * bh)).sub(V.mult(ff, 0.05));
      const g30 = 30 / 255, s120 = 120 / 255, em = 225 / 255;
      setMaterial([g30, g30, g30, 1], [s120, s120, s120], 40, [em, em, em]);
      this.quadAt(lcd.tex, lc, V.mult(r, pw / 2), V.mult(uu, ph / 2), V.mult(ff, -1), false);
    }
    gl.enable(gl.DEPTH_TEST);
  }

  quadAt(img, c, hr, hu, n, topFace) {
    let a = V.sub(c, hr).add(hu), b = V.add(c, hr).add(hu), cc = V.add(c, hr).sub(hu), d = V.sub(c, hr).sub(hu);
    if (topFace) { a = V.sub(c, hr).sub(hu); b = V.add(c, hr).sub(hu); cc = V.add(c, hr).add(hu); d = V.sub(c, hr).add(hu); }
    drawQuad(img, [a.x, a.y, a.z, 0, 0], [b.x, b.y, b.z, 1, 0], [cc.x, cc.y, cc.z, 1, 1], [d.x, d.y, d.z, 0, 1], n);
  }
}

// ============================================================
// AudioFx：音（Web Audio でその場で作る。原作と同じく素材ファイルは使わない）
//   シャッター音：幕が開く「カシャ」と閉じる「カシャ」の間が、シャッタースピードの長さ
//   環境音：花畑＝風と鳥、駅＝夕方の虫の声・電車の走行音・踏切
// ============================================================
class AudioFx {
  constructor() { this.ok = false; this.secondClickAt = -1; this.birdT = 0; this.birdNext = 2; this.beepT = 0; this.now = 0; }

  // ブラウザは、ユーザーが一度操作するまで音を出せない。最初のクリック・キーで始める
  start() {
    if (this.ctx) { if (this.ctx.state === "suspended") this.ctx.resume(); return; }
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.ctx = ctx;
      this.master = ctx.createGain(); this.master.gain.value = 0.9; this.master.connect(ctx.destination);
      const noise = (kind) => {
        const n = ctx.sampleRate * 2, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
        let last = 0, b0 = 0, b1 = 0, b2 = 0;
        for (let i = 0; i < n; i++) {
          const w = Math.random() * 2 - 1;
          if (kind === "white") d[i] = w;
          else if (kind === "brown") { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; }
          else { b0 = 0.997 * b0 + 0.029591 * w; b1 = 0.985 * b1 + 0.032534 * w; b2 = 0.95 * b2 + 0.048056 * w; d[i] = (b0 + b1 + b2 + 0.03 * w) * 2.5; }
        }
        const s = ctx.createBufferSource(); s.buffer = b; s.loop = true; return s;
      };
      const gain = (v = 0) => { const g = ctx.createGain(); g.gain.value = v; g.connect(this.master); return g; };
      this.whiteBuf = noise("white").buffer;
      this.wind = gain(); this.windLp = ctx.createBiquadFilter(); this.windLp.type = "lowpass"; this.windLp.frequency.value = 600;
      const w = noise("pink"); w.connect(this.windLp); this.windLp.connect(this.wind); w.start();
      this.rumble = gain(); const r = noise("brown"); r.connect(this.rumble); r.start();
      const osc = (type, f) => { const o = ctx.createOscillator(); o.type = type; o.frequency.value = f; const g = gain(); o.connect(g); o.start(); return [o, g]; };
      [this.bird, this.birdG] = osc("sine", 3200);
      [this.beepO, this.beepG] = osc("sine", 2600);
      [this.cricket, this.cricketG] = osc("sine", 4300);
      [this.bell, this.bellG] = osc("triangle", 760);
      this.ok = true;
    } catch (e) { this.ok = false; }
  }

  shutter(seconds) { if (!this.ok) return; this.clickOnce(0.5); this.secondClickAt = this.now + max(0.05, min(seconds, 1.2)); }
  clickOnce(level) {
    const ctx = this.ctx, s = ctx.createBufferSource(), g = ctx.createGain(), t = ctx.currentTime;
    s.buffer = this.whiteBuf;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(level, t + 0.001); g.gain.setValueAtTime(level, t + 0.013); g.gain.linearRampToValueAtTime(0, t + 0.053);
    s.connect(g); g.connect(this.master); s.start(t); s.stop(t + 0.08);
  }
  beep() { this.beepT = 0.12; }

  update(f, t, w, dt) {
    this.now += dt;
    if (!this.ok) return;
    const set = (p, v) => p.setTargetAtTime(v, this.ctx.currentTime, 0.015);
    if (this.secondClickAt > 0 && this.now >= this.secondClickAt) { this.clickOnce(0.35); this.secondClickAt = -1; }
    this.beepT -= dt;
    set(this.beepG.gain, this.beepT > 0 ? 0.08 : 0);
    const meadow = f instanceof FieldMeadow;
    const gust = 0.5 + 0.5 * sin(t * 0.23) * sin(t * 0.61 + 1);
    set(this.wind.gain, meadow ? 0.05 + 0.07 * gust : 0.025 + 0.02 * gust);
    set(this.windLp.frequency, meadow ? 350 + 500 * gust : 260);
    if (meadow) {
      this.birdT += dt;
      if (this.birdT > this.birdNext) { this.birdT = 0; this.birdNext = 1.5 + Math.random() * 3.5; }
      const b = this.birdT < 0.6 ? this.birdT : -1;
      if (b >= 0) {
        const ph = (b * 8) % 1;
        this.bird.frequency.setValueAtTime(3200 + 1300 * ph + 400 * sin(b * 60), this.ctx.currentTime);
        set(this.birdG.gain, 0.025 * sin(PI * ph) * (b < 0.55 ? 1 : 0));
      } else set(this.birdG.gain, 0);
      set(this.cricketG.gain, 0); set(this.rumble.gain, 0); set(this.bellG.gain, 0);
    } else {
      set(this.birdG.gain, 0);
      const pulse = (sin(t * 52) > 0.3 ? 1 : 0) * (0.5 + 0.5 * sin(t * 1.3));
      set(this.cricketG.gain, 0.008 * pulse);
      const tz = f.trainZ(t) - 1000, d = dist2(f.TX, tz, w.pos.x, w.pos.z);
      const coming = f.trainZ(t) > -9400 && f.trainZ(t) < 9800;
      set(this.rumble.gain, coming ? constrain(1.4 / (1 + sq(d / 1800)), 0, 0.9) * 0.5 : 0);
      const p = (t + 14) % f.PERIOD;
      if (p < 9.5) {
        const k = (t * 2.2) % 1;
        this.bell.frequency.setValueAtTime(((t * 2.2) | 0) % 2 === 0 ? 760 : 640, this.ctx.currentTime);
        set(this.bellG.gain, 0.035 * max(0, 1 - k * 3));
      } else set(this.bellG.gain, 0);
    }
  }
}
