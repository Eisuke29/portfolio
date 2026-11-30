// ============================================================
// Develop：撮った画像を「現像」する（原作の Develop タブと同じ手順）
//   ① 別画面に描く（シャッターが開いている間を何時刻か描いて平均＝動きのブレ）
//   ② 深度画像（距離の逆数を色にして描く）
//   ③ ピントのぼけ：ガウシアン→半分に縮小 をくり返した段階画像から、画素ごとにぼけの大きさに合う段階を混ぜる
//   ④ 手ブレ ⑤ 露出とトーンカーブ ⑥ ノイズ→ノイズ低減 ⑦ 鮮鋭化
// ============================================================
"use strict";

class Develop {
  constructor() {
    // ライブビューは原作の 960×640 から 768×512 に下げた（ブラウザの JavaScript で毎フレーム畳み込みをするため）。写真は原作と同じ 1500×1000
    this.LW = 768; this.LH = 512; this.PW = 1500; this.PH = 1000;
    this.liveG = makeTarget(this.LW, this.LH, true);
    this.liveDepthG = makeTarget(this.LW, this.LH, false);
    this.photoG = makeTarget(this.PW, this.PH, true);
    this.photoDepthG = makeTarget(this.PW, this.PH, false);
    this.liveCanvas = document.createElement("canvas");
    this.liveCanvas.width = this.LW; this.liveCanvas.height = this.LH;
    this.liveCtx = this.liveCanvas.getContext("2d");
    this.liveData = this.liveCtx.createImageData(this.LW, this.LH);
    this.liveSrc = new Uint32Array(this.LW * this.LH);
    this.liveInv = new Float32Array(this.LW * this.LH);
    this.peak = new Float32Array(this.LW * this.LH);
    this.hist = new Float32Array(64);
    this.meter = 0;
    this.state = 0; this.pending = null; this.reviewT = 0;
    this.shots = [];
    this.lut = new Uint8Array(256);
    this.stage = 0; this.nSamples = 1;
  }

  lastPhoto() { return this.shots.length ? this.shots[this.shots.length - 1] : null; }

  renderScene(target, t) {
    bindTarget(target);
    background(0);
    walker.applyCamera(cam.fovY(), target.w / target.h);
    G.mode = 0;
    field.render(t, walker.eye());
  }

  renderDepth(target, t) {
    bindTarget(target);
    background(0);
    walker.applyCamera(cam.fovY(), target.w / target.h);
    G.mode = 1;
    field.renderDepth(t, walker.eye());
    G.mode = 0;
  }

  decodeDepth(px, inv) {
    for (let i = 0; i < px.length; i++) { const c = px[i]; inv[i] = (((c & 255) + ((c >>> 8) & 255) / 255) / 255) * 4; }
  }

  // ---------- ライブビュー（毎フレーム） ----------
  renderLive() {
    const LW = this.LW, LH = this.LH;
    this.renderScene(this.liveG, worldTime);
    this.liveSrc.set(readTarget(this.liveG));
    this.renderDepth(this.liveDepthG, worldTime);
    this.decodeDepth(readTarget(this.liveDepthG), this.liveInv);
    bindTarget(null);
    this.meter = this.measure(this.liveSrc, LW, LH);
    let img = this.depthOfField(this.liveSrc, this.liveInv, LW, LH, cam.invFocus, cam.focal, cam.fnum());
    this.applyTone(img, cam.gain(field));
    this.addNoise(img, cam.iso(), frameCount);
    if (cam.nr > 0) img = this.noiseReduce(img, LW, LH, cam.nr);
    if (cam.peaking) this.peaking(img);
    this.histogram(img);
    new Uint32Array(this.liveData.data.buffer).set(img);
    this.liveCtx.putImageData(this.liveData, 0, 0);
  }

  autoFocusAt(nx, ny) {
    const LW = this.LW, LH = this.LH, cx = (nx * LW) | 0, cy = (ny * LH) | 0;
    let best = 0;
    for (let y = max(0, cy - 14); y <= min(LH - 1, cy + 14); y += 2)
      for (let x = max(0, cx - 20); x <= min(LW - 1, cx + 20); x += 2) best = max(best, this.liveInv[y * LW + x]);
    cam.invFocus = best;
    audio.beep();
  }
  autoFocus() { this.autoFocusAt(0.5, 0.5); }

  cocPerDiopter(w, focal, fnum) { return ((focal * focal) / fnum) * 1e-3 / 36 * w / 2; }

  // ---------- ③ ピントのぼけ ----------
  depthOfField(src, inv, w, h, invF, focal, fnum) {
    const L = 6, lv = [src], ws = [w], hs = [h];
    for (let k = 1; k <= L; k++) {
      const g = new Uint32Array(ws[k - 1] * hs[k - 1]);
      convolve(lv[k - 1], g, ws[k - 1], hs[k - 1], K_GAUSS, 0);
      lv[k] = half(g, ws[k - 1], hs[k - 1]);
      ws[k] = max(1, ws[k - 1] >> 1); hs[k] = max(1, hs[k - 1] >> 1);
    }
    const K = this.cocPerDiopter(w, focal, fnum);
    const rMin = (pow(2, 0.15) - 1) / 0.7;        // これより小さいぼけは、元の画素のまま（l < 0.15 と同じ）
    // 段階 k の画像を元の解像度の (x, y) で読むときの、まわり 4 画素と混ぜる割合（x と y で別々に決まるので先に表にする）
    const TX = [], TY = [];
    for (let k = 1; k <= L; k++) {
      const s = 1 << k, mk = (n, lw) => {
        const i0 = new Int32Array(n), i1 = new Int32Array(n), f = new Float32Array(n);
        for (let p = 0; p < n; p++) {
          const fp = constrain((p + 0.5) / s - 0.5, 0, lw - 1.001), a = fp | 0;
          i0[p] = a; i1[p] = min(a + 1, lw - 1); f[p] = fp - a;
        }
        return [i0, i1, f];
      };
      TX[k] = mk(w, ws[k]); TY[k] = mk(h, hs[k]);
    }
    const X0 = TX.map((t) => t && t[0]), X1 = TX.map((t) => t && t[1]), FX = TX.map((t) => t && t[2]);
    const Y0 = TY.map((t) => t && t[0]), Y1 = TY.map((t) => t && t[1]), FY = TY.map((t) => t && t[2]);
    const samp = (k, x, y) => {
      const a = lv[k], lw = ws[k], r0 = Y0[k][y] * lw, r1 = Y1[k][y] * lw, x0 = X0[k][x], x1 = X1[k][x], fx = FX[k][x];
      return mixRGB(mixRGB(a[r0 + x0], a[r0 + x1], fx), mixRGB(a[r1 + x0], a[r1 + x1], fx), FY[k][y]);
    };
    const out = new Uint32Array(w * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const r = K * abs(inv[i] - invF);
      if (r < rMin) { out[i] = src[i]; continue; }
      const l = constrain(Math.log2(1 + r * 0.7), 0, L - 0.001);
      const l0 = l | 0, tt = l - l0;
      const c0 = l0 === 0 ? src[i] : samp(l0, x, y);
      out[i] = mixRGB(c0, samp(l0 + 1, x, y), tt);
    }
    return out;
  }

  sample(a, w, h, x, y, k) {
    const s = 1 << k;
    const fx = constrain((x + 0.5) / s - 0.5, 0, w - 1.001), fy = constrain((y + 0.5) / s - 0.5, 0, h - 1.001);
    const x0 = fx | 0, y0 = fy | 0, x1 = min(x0 + 1, w - 1), y1 = min(y0 + 1, h - 1);
    const tx = fx - x0, ty = fy - y0;
    return mixRGB(mixRGB(a[y0 * w + x0], a[y0 * w + x1], tx), mixRGB(a[y1 * w + x0], a[y1 * w + x1], tx), ty);
  }

  // ---------- ④ 手ブレ ----------
  handShake(src, w, h, s) {
    const limit = 1 / s.focal;
    if (s.tripod || s.shutter <= limit) return src;
    const len = constrain((s.shutter / limit - 1) * 0.0045 * w, 1, 70);
    const dirs = [[1, 0], [1, 1], [0, 1], [1, -1]];
    const dx = dirs[s.shakeDir % 4][0], dy = dirs[s.shakeDir % 4][1];
    let cur = src;
    for (let step = 1; step <= len; step *= 2) {
      const nxt = new Uint32Array(w * h);
      convolveLine(cur, nxt, w, h, dx, dy, step);
      cur = nxt;
    }
    return cur;
  }

  // ---------- ⑤ 露出とトーンカーブ ----------
  applyTone(px, gain) {
    const lut = this.lut;
    for (let i = 0; i < 256; i++) {
      const lin = pow(i / 255, 2.2) * gain;
      const t = lin < 0.7 ? lin : 0.7 + 0.3 * (1 - exp(-(lin - 0.7) / 0.3));
      lut[i] = constrain(pow(t, 1 / 2.2) * 255 + 0.5, 0, 255) | 0;
    }
    for (let i = 0; i < px.length; i++) { const c = px[i]; px[i] = pack(lut[c & 255], lut[(c >>> 8) & 255], lut[(c >>> 16) & 255]); }
  }

  // ---------- ⑥ ノイズとノイズ低減 ----------
  addNoise(px, iso, seed) {
    const sigma = 1.6 * sqrt(iso / 100);
    if (sigma < 1.7) return;
    let s = (seed * 7919 + 17) | 0;
    for (let i = 0; i < px.length; i++) {
      const c = px[i];
      const k = sigma * (1.25 - 0.8 * (luma(c) / 255));
      s = (Math.imul(s, 1103515245) + 12345) | 0;
      const n = ((s >> 8) & 0xffff) / 65535 + ((s >> 3) & 0xff) / 255 - 1;
      s = (Math.imul(s, 1103515245) + 12345) | 0;
      const cr = (((s >> 8) & 0xff) / 255 - 0.5) * 0.7, cb = (((s >> 16) & 0xff) / 255 - 0.5) * 0.7;
      px[i] = pack(clamp255((c & 255) + k * (n + cr) * 1.6), clamp255(((c >>> 8) & 255) + k * n * 1.6), clamp255(((c >>> 16) & 255) + k * (n + cb) * 1.6));
    }
  }

  noiseReduce(px, w, h, level) {
    const out = new Uint32Array(px.length);
    if (level >= 2) { median3(px, out, w, h); const o2 = new Uint32Array(px.length); convolve(out, o2, w, h, K_GAUSS, 0); return o2; }
    convolve(px, out, w, h, K_GAUSS, 0);
    return out;
  }

  peaking(px) {
    laplacianLuma(this.liveSrc, this.peak, this.LW, this.LH);
    const K = this.cocPerDiopter(this.LW, cam.focal, cam.fnum());
    for (let i = 0; i < px.length; i++) if (this.peak[i] > 38 && K * abs(this.liveInv[i] - cam.invFocus) < 0.8) px[i] = 0xff3030ff;
  }

  histogram(px) {
    const hist = this.hist;
    hist.fill(0);
    for (let i = 0; i < px.length; i += 3) hist[min(63, (luma(px[i]) / 4) | 0)]++;
    let m = 1;
    for (const v of hist) m = max(m, v);
    for (let i = 0; i < 64; i++) hist[i] /= m;
  }

  measure(px, w, h) {
    let sum = 0, wsum = 0;
    for (let y = 0; y < h; y += 4) for (let x = 0; x < w; x += 4) {
      const dx = (x - w / 2) / w, dy = (y - h / 2) / h, wt = 1 / (1 + 12 * (dx * dx + dy * dy));
      sum += pow(luma(px[y * w + x]) / 255, 2.2) * wt;
      wsum += wt;
    }
    const avg = max(sum / wsum, 1e-4);
    return log((avg * cam.gain(field)) / 0.18) / log(2);
  }

  // ---------- シャッター ----------
  shutter() {
    if (this.state !== 0) return;
    const p = {
      t0: worldTime, fnum: cam.fnum(), shutter: cam.shutter(), ssLabel: cam.ssLabel(), iso: cam.iso(), focal: cam.focal,
      invFocus: cam.invFocus, nr: cam.nr, nd: cam.nd, tripod: cam.tripod, gain: cam.gain(field), place: field.title,
      shakeDir: (Math.random() * 6) | 0, pos: walker.pos.copy(), yaw: walker.yaw, pitch: walker.pitch,
    };
    this.pending = p;
    this.state = 1;
    audio.shutter(cam.shutter());
  }

  tick(dt) {
    if (this.reviewT > 0) this.reviewT -= dt;
    if (this.state === 1) { this.state = 2; this.stage = 0; }
    else if (this.state === 2) {
      if (this.captureStep(this.pending)) {
        this.shots.push(this.pending);
        album.added(this.pending);
        this.pending = null;
        this.state = 0;
        this.reviewT = 1.6;
      }
    }
  }

  progress() { return this.state === 2 ? constrain(this.stage / (this.nSamples + 5), 0, 1) : 0; }

  useShotCamera(s) {
    this.sv = [walker.pos.copy(), walker.yaw, walker.pitch, cam.focal];
    walker.pos.set(s.pos); walker.yaw = s.yaw; walker.pitch = s.pitch; cam.focal = s.focal;
  }
  restoreCamera() { const v = this.sv; walker.pos.set(v[0]); walker.yaw = v[1]; walker.pitch = v[2]; cam.focal = v[3]; }

  captureStep(s) {
    const PW = this.PW, PH = this.PH, N = PW * PH;
    if (this.stage === 0) {
      this.nSamples = field.hasMovers() ? constrain(round(s.shutter * 200), 1, 12) : 1;
      this.acc = new Uint32Array(N * 3);
    }
    if (this.stage < this.nSamples) {
      const t = s.t0 + s.shutter * (this.nSamples === 1 ? 0.5 : this.stage / (this.nSamples - 1));
      this.useShotCamera(s);
      this.renderScene(this.photoG, t);
      this.restoreCamera();
      const p = readTarget(this.photoG), acc = this.acc;
      bindTarget(null);
      for (let i = 0; i < N; i++) { const c = p[i]; acc[i * 3] += c & 255; acc[i * 3 + 1] += (c >>> 8) & 255; acc[i * 3 + 2] += (c >>> 16) & 255; }
      this.stage++;
      return false;
    }
    const st = this.stage - this.nSamples;
    if (st === 0) {
      const n = this.nSamples, acc = this.acc, img = new Uint32Array(N);
      for (let i = 0; i < N; i++) img[i] = pack((acc[i * 3] / n) | 0, (acc[i * 3 + 1] / n) | 0, (acc[i * 3 + 2] / n) | 0);
      this.cimg = img;
      this.acc = null;
      this.useShotCamera(s);
      this.renderDepth(this.photoDepthG, s.t0 + s.shutter / 2);
      this.restoreCamera();
      this.cinv = new Float32Array(N);
      this.decodeDepth(readTarget(this.photoDepthG), this.cinv);
      bindTarget(null);
    } else if (st === 1) {
      this.cimg = this.depthOfField(this.cimg, this.cinv, PW, PH, s.invFocus, s.focal, s.fnum);
      this.cinv = null;
    } else if (st === 2) {
      this.cimg = this.handShake(this.cimg, PW, PH, s);
      this.applyTone(this.cimg, s.gain);
      this.vignette(this.cimg, PW, PH, s.fnum);
      this.addNoise(this.cimg, s.iso, (s.t0 * 1000) | 0);
    } else if (st === 3) {
      if (s.nr > 0) this.cimg = this.noiseReduce(this.cimg, PW, PH, s.nr);
    } else {
      const sh = new Uint32Array(N);
      convolve(this.cimg, sh, PW, PH, K_SHARPEN, 0);
      const c = document.createElement("canvas");
      c.width = PW; c.height = PH;
      const x = c.getContext("2d"), d = x.createImageData(PW, PH);
      new Uint32Array(d.data.buffer).set(sh);
      x.putImageData(d, 0, 0);
      s.canvas = c;
      s.tex = makeTexture(c, false);
      this.cimg = null;
      return true;
    }
    this.stage++;
    return false;
  }

  vignette(px, w, h, fnum) {
    const v = constrain(0.45 / fnum, 0.02, 0.32);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const dx = (x - w / 2) / (w / 2), dy = (y - h / 2) / (h / 2), k = 1 - v * (dx * dx + dy * dy) * 0.6;
      const i = y * w + x, c = px[i];
      px[i] = pack(((c & 255) * k) | 0, (((c >>> 8) & 255) * k) | 0, (((c >>> 16) & 255) * k) | 0);
    }
  }
}

// 1 枚の写真の表示用の文字
function shotFLabel(s) { return "F" + (s.fnum === Math.floor(s.fnum) ? String(s.fnum) : s.fnum.toFixed(1)); }
function shotInfo(s) {
  return shotFLabel(s) + "   " + s.ssLabel + "   ISO " + s.iso + "   " + round(s.focal) + "mm   " +
    (s.invFocus < 0.002 ? "∞" : (1 / s.invFocus).toFixed(1) + "m") + (s.nd > 0 ? "   ND" + (s.nd === 1 ? "8" : "64") : "") + (s.tripod ? "   三脚" : "");
}
function shotEvOff(s) { return log(s.gain) / log(2); }
