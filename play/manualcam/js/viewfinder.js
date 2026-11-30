// ============================================================
// Viewfinder：構えたときの画面（原作の Viewfinder タブ）
//   中央：ライブビュー（3:2）。ドラッグで向きを変え、クリックした所にピント
//   下：F値・シャッタースピード・ISO・ND・ノイズ低減のダイヤルと露出計／左：ピントとズーム、三脚・ピーキング・グリッド
//   右：下ろす・シャッター・アルバム
// ============================================================
"use strict";

class Viewfinder {
  constructor() { this.ui = new UiLayer(); this.grid = true; this.afX = 0.5; this.afY = 0.5; this.afFlash = 0; this.fr = null; }

  build() {
    const fmtF = (f) => (f === Math.floor(f) ? String(f) : f.toFixed(1));
    this.sF = new Strip("F値", { get: () => cam.iF, set: (v) => (cam.iF = v), count: () => cam.F.length, label: (i) => fmtF(cam.F[i]) });
    this.sS = new Strip("シャッター", { get: () => cam.iS, set: (v) => (cam.iS = v), count: () => cam.SS.length, label: (i) => cam.SSL[i] });
    this.sI = new Strip("ISO", { get: () => cam.iI, set: (v) => (cam.iI = v), count: () => cam.ISO.length, label: (i) => String(cam.ISO[i]) });
    this.sND = new Strip("ND", { get: () => cam.nd, set: (v) => (cam.nd = v), count: () => 3, label: (i) => ["なし", "8", "64"][i] });
    this.sNR = new Strip("ノイズ低減", { get: () => cam.nr, set: (v) => (cam.nr = v), count: () => 3, label: (i) => cam.NRL[i] });
    this.rFocus = new Ruler("ピント", { get: () => pow(cam.invFocus / 2, 1 / 1.6), set: (v) => (cam.invFocus = 2 * pow(v, 1.6)) },
      ["∞", "10m", "3m", "1m", "0.5m"], [0, 0.153, 0.326, 0.648, 1], () => cam.focusLabel());
    const lz = log(135 / 24);
    this.rZoom = new Ruler("ズーム", { get: () => 1 - log(cam.focal / 24) / lz, set: (v) => (cam.focal = 24 * pow(135 / 24, 1 - v)) },
      ["135", "85", "50", "35", "24"], [0, 1 - log(85 / 24) / lz, 1 - log(50 / 24) / lz, 1 - log(35 / 24) / lz, 1], () => round(cam.focal) + "mm");
    this.bShutter = new Button(null, null, () => dev.shutter()); this.bShutter.round = true;
    this.bLower = new Button("down", null, () => { raiseTarget = false; }); this.bLower.round = true;
    this.bAlbum = new Button("album", null, () => openAlbum());
    this.bTripod = new Button("tripod", "三脚", () => { cam.tripod = !cam.tripod; });
    this.bPeak = new Button("peak", "ピーキング", () => { cam.peaking = !cam.peaking; });
    this.bGrid = new Button("grid", "グリッド", () => { this.grid = !this.grid; });
    this.ui.list.push(this.sF, this.sS, this.sI, this.sND, this.sNR, this.rFocus, this.rZoom, this.bShutter, this.bLower, this.bAlbum, this.bTripod, this.bPeak, this.bGrid);
  }

  frameRect() {
    const s = u();
    let h = height * 0.8, w = h * 1.5;
    const side = 230 * s;
    if (w > width - 2 * side) { w = width - 2 * side; h = w / 1.5; }
    return [(width - w) / 2, height * 0.035, w, h];
  }

  layout() {
    const s = u();
    this.fr = this.frameRect();
    const [x0, y0, fw, fh] = this.fr;
    const by = y0 + fh + 16 * s, bh = min(height - by - 18 * s, 96 * s);
    const gap = fw * 0.012, wBig = fw * 0.2, wMeter = fw * 0.13, wSmall = (fw - 3 * wBig - wMeter - 5 * gap) / 2;
    let x = x0;
    this.sF.place(x, by, wBig, bh); x += wBig + gap;
    this.sS.place(x, by, wBig, bh); x += wBig + gap;
    this.sI.place(x, by, wBig, bh); x += wBig + gap;
    this.meter = [x, by, wMeter, bh]; x += wMeter + gap;
    this.sND.place(x, by, wSmall, bh); x += wSmall + gap;
    this.sNR.place(x, by, wSmall, bh);
    const rw = 76 * s, rh = fh * 0.62, lx = x0 - 2 * rw - 34 * s;
    this.rZoom.place(lx, y0 + fh - rh, rw, rh);
    this.rFocus.place(lx + rw + 14 * s, y0 + fh - rh, rw, rh);
    const tb = 74 * s;
    this.bTripod.place(lx, y0, tb, tb);
    this.bPeak.place(lx + tb + 12 * s, y0, tb, tb);
    this.bGrid.place(lx, y0 + tb + 12 * s, tb, tb);
    this.bTripod.on = cam.tripod; this.bPeak.on = cam.peaking; this.bGrid.on = this.grid;
    const rx = x0 + fw, rm = width - rx, cx = rx + rm / 2;
    const sb = min(132 * s, rm * 0.62);
    this.bShutter.place(cx - sb / 2, y0 + fh / 2 - sb / 2, sb, sb);
    const lb = 64 * s;
    this.bLower.place(cx - lb / 2, y0, lb, lb);
    const last = dev.lastPhoto();
    this.bAlbum.img = last ? last.canvas : null;
    this.bAlbum.icon = last ? null : "album";
    let aw = min(150 * s, rm * 0.75), ah = aw / 1.5;
    if (!last) { aw = lb; ah = lb; }
    this.bAlbum.place(cx - aw / 2, y0 + fh - ah, aw, ah);
  }

  inFrame(mx, my) { const f = this.fr; return f && mx >= f[0] && mx <= f[0] + f[2] && my >= f[1] && my <= f[1] + f[3]; }

  aim(dx, dy) {
    const fv = radians(cam.fovY()), fh2 = 2 * atan(tan(fv / 2) * 1.5);
    walker.yaw -= (dx / this.fr[2]) * fh2;
    walker.pitch = constrain(walker.pitch + (dy / this.fr[3]) * fv, -1.2, 1.2);
  }

  focusAt(mx, my) {
    const f = this.fr;
    this.afX = constrain((mx - f[0]) / f[2], 0.02, 0.98);
    this.afY = constrain((my - f[1]) / f[3], 0.02, 0.98);
    dev.autoFocusAt(this.afX, this.afY);
    this.afFlash = 1;
  }

  // 3D の画面は使わず、ライブビューは別画面で描いて、2D で貼る
  draw(dt) {
    bindTarget(null);
    background(0);
    this.layout();
    if (dev.state !== 0) {
      this.drawControls();
      if (dev.state === 2) {
        const s = u(), w = 220 * s, f = this.fr;
        rrect(width / 2 - w / 2, f[1] + f[3] / 2, w, 4 * s, 0, "rgba(255,255,255,0.2)");
        rrect(width / 2 - w / 2, f[1] + f[3] / 2, w * dev.progress(), 4 * s, 0, ACCENT);
        label("現像中…", width / 2, f[1] + f[3] / 2 - 26 * u(), 16, gray(255, 200));
      }
      return;
    }
    dev.renderLive();
    const review = dev.reviewT > 0 && dev.lastPhoto();
    const f = this.fr;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(review ? dev.lastPhoto().canvas : dev.liveCanvas, f[0], f[1], f[2], f[3]);
    if (!review) this.drawOverlay();
    this.drawControls();
    this.afFlash = max(0, this.afFlash - dt * 2);
  }

  drawControls() {
    this.ui.draw();
    this.drawMeter();
    const s = u(), b = this.bShutter, cx = b.x + b.w / 2, cy = b.y + b.h / 2, r = b.w / 2;
    ctx.strokeStyle = "#fff"; ctx.lineWidth = 5 * s;
    ctx.beginPath(); ctx.ellipse(cx, cy, r - 3 * s, r - 3 * s, 0, 0, TWO_PI); ctx.stroke();
    ellipseF(cx, cy, r * 1.55, r * 1.55, b.hover() ? "#fff" : gray(232));
    if (dev.state !== 0) ellipseF(cx, cy, r * 1.55, r * 1.55, "rgba(0,0,0,0.35)");
  }

  drawMeter() {
    const s = u(), [mx, my, mw, mh] = this.meter;
    rrect(mx, my, mw, mh, 12 * s, gray(18, 165));
    const y = my + mh * 0.58, x0 = mx + mw * 0.12, x1 = mx + mw * 0.88;
    ctx.strokeStyle = gray(255, 170); ctx.lineWidth = 1.5 * s;
    lineS(x0, y, x1, y);
    for (let i = -3; i <= 3; i++) { const tx = lerp(x0, x1, (i + 3) / 6); lineS(tx, y - (i === 0 ? 11 : 6) * s, tx, y); }
    const ev = constrain(dev.meter, -3.3, 3.3), tx = lerp(x0, x1, (ev + 3) / 6), ok = abs(dev.meter) < 0.34;
    ctx.fillStyle = ok ? "#fff" : ACCENT;
    ctx.beginPath(); ctx.moveTo(tx - 8 * s, y + 16 * s); ctx.lineTo(tx + 8 * s, y + 16 * s); ctx.lineTo(tx, y + 4 * s); ctx.fill();
    const v = constrain(dev.meter, -9.9, 9.9);
    label("露出  " + (v >= 0 ? "+" : "") + v.toFixed(1), (x0 + x1) / 2, my + 16 * s, 13, ok ? gray(255, 170) : ACCENT);
  }

  drawOverlay() {
    const s = u(), [x, y, w, h] = this.fr;
    if (this.grid) {
      ctx.strokeStyle = gray(255, 60); ctx.lineWidth = 1;
      for (let i = 1; i < 3; i++) { lineS(x + (w * i) / 3, y, x + (w * i) / 3, y + h); lineS(x, y + (h * i) / 3, x + w, y + (h * i) / 3); }
    }
    const cx = x + w * this.afX, cy = y + h * this.afY, a = 32 * s, b = 11 * s;
    ctx.strokeStyle = this.afFlash > 0 ? "rgb(120,255,140)" : gray(255, 220); ctx.lineWidth = 2 * s;
    for (let sx = -1; sx <= 1; sx += 2) for (let sy = -1; sy <= 1; sy += 2) {
      lineS(cx + sx * a, cy + sy * a * 0.7, cx + sx * (a - b), cy + sy * a * 0.7);
      lineS(cx + sx * a, cy + sy * a * 0.7, cx + sx * a, cy + sy * (a * 0.7 - b));
    }
    const mx = x + w / 2, my = y + h / 2, py = constrain(-walker.pitch * 400 * s, -60 * s, 60 * s);
    ctx.strokeStyle = abs(walker.pitch) < 0.015 ? "rgb(120,255,140)" : gray(255, 150);
    lineS(mx - 120 * s, my, mx - 70 * s, my); lineS(mx + 70 * s, my, mx + 120 * s, my);
    lineS(mx - 56 * s, my + py, mx - 40 * s, my + py); lineS(mx + 40 * s, my + py, mx + 56 * s, my + py);
    const hw = 170 * s, hh = 66 * s, hx = x + w - hw - 18 * s, hy = y + 18 * s;
    rrect(hx, hy, hw, hh, 6 * s, "rgba(0,0,0,0.4)");
    ctx.fillStyle = gray(255, 200);
    for (let i = 0; i < 64; i++) { const v = dev.hist[i] * (hh - 8 * s); ctx.fillRect(hx + 4 * s + (i * (hw - 8 * s)) / 64, hy + hh - 4 * s - v, (hw - 8 * s) / 64 + 0.5, v); }
    label("クリック：ピント　ドラッグ：向き　ホイール：ズーム　Space：シャッター　F：中央にピント　右クリック：下ろす", x + w / 2, y + h - 18 * s, 13, gray(255, 170));
  }
}

// ============================================================
// Album：撮った写真を見る画面。窓ぎわの木の机に、プリントが散らばっている（原作の Album タブ）
// ============================================================
class Album {
  constructor() {
    this.sel = -1; this.pick = 0; this.holding = false; this.tiltX = 0; this.tiltY = 0; this.flip = 0; this.flipped = false;
    this.dragging = false; this.message = ""; this.messageT = 0; this.ui = new UiLayer(); this.desk = null;
  }
  buildUi() {
    const B = (i, t, a, r) => { const b = new Button(i, t, a); b.round = !!r; this.ui.list.push(b); return b; };
    this.bBack = B("back", null, () => { mode = WALK; }, true);
    this.bPrev = B("left", null, () => this.step(-1), true);
    this.bNext = B("right", null, () => this.step(1), true);
    this.bSave = B("save", "保存", () => { if (this.sel >= 0) this.save(dev.shots[this.sel]); });
    this.bFlip = B("flip", "裏返す", () => { if (!this.holding) this.holding = true; this.flipped = !this.flipped; });
    this.bDelete = B("trash", "削除", () => this.deleteSel());
  }
  step(d) { const n = dev.shots.length; if (!n) return; this.sel = (this.sel + d + n) % n; this.flipped = false; this.holding = true; this.tiltX = this.tiltY = 0; }
  deleteSel() {
    if (this.sel < 0 || this.sel >= dev.shots.length) return;
    dev.shots.splice(this.sel, 1);
    this.sel = min(this.sel, dev.shots.length - 1);
    this.holding = false; this.flipped = false;
  }
  layoutUi() {
    const s = u(), m = 28 * s, b = 64 * s;
    this.bBack.place(m, m, b, b);
    const any = dev.shots.length > 0;
    this.bPrev.visible = this.bNext.visible = dev.shots.length > 1;
    this.bPrev.place(width / 2 - 150 * s - b, height - m - b, b, b);
    this.bNext.place(width / 2 + 150 * s, height - m - b, b, b);
    const tb = 78 * s;
    this.bSave.visible = this.bFlip.visible = this.bDelete.visible = any && this.sel >= 0;
    this.bSave.place(width - m - tb, height / 2 - tb * 1.6, tb, tb);
    this.bFlip.place(width - m - tb, height / 2 - tb * 0.5, tb, tb);
    this.bDelete.place(width - m - tb, height / 2 + tb * 0.6, tb, tb);
  }
  open() { if (this.sel < 0 || this.sel >= dev.shots.length) this.sel = dev.shots.length - 1; this.holding = false; this.pick = 0; }
  added(s) { s.ax = (Math.random() * 2 - 1) * 55; s.az = -28 + Math.random() * 50; s.ang = (Math.random() * 2 - 1) * 0.5; this.sel = dev.shots.length - 1; }
  build() {
    this.desk = new Mesh("c_desk").material(40, 10);
    this.desk.flat(new V(-130, 0, -70), new V(130, 0, -70), new V(130, 0, 60), new V(-130, 0, 60), 0, 0, 4, 2);
    for (let i = 0; i < this.desk.count(); i++) { this.desk.data[i * 8 + 5] = 0; this.desk.data[i * 8 + 6] = -1; this.desk.data[i * 8 + 7] = 0; }
    this.room = new Mesh("c_room").material(0, 1);
    this.room.flat(new V(-190, -150, -70), new V(190, -150, -70), new V(190, 0, -70), new V(-190, 0, -70), 0, 0, 1, 1);
  }
  setCam() { camera(0, -92, 78, 0, 4, -8, 0, 1, 0); perspective(radians(48), width / height, 2, 2000); }
  draw(dt) {
    if (!this.desk) this.build();
    if (!this.bBack) this.buildUi();
    this.pick = approach(this.pick, this.holding ? 1 : 0, dt * 4);
    this.flip = approach(this.flip, this.flipped ? 1 : 0, dt * 4);
    if (this.messageT > 0) this.messageT -= dt;
    bindTarget(null);
    background(30);
    this.setCam();
    noLights();
    this.room.draw();
    lightSpecular(255, 250, 240);
    directionalLight(255, 246, 228, -0.55, 0.7, 0.45);
    lightSpecular(0, 0, 0);
    directionalLight(120, 116, 110, 0.15, 0.55, -0.82);
    ambientLight(80, 76, 72);
    this.desk.draw();
    const shots = dev.shots;
    for (let i = 0; i < shots.length; i++) { if (i === this.sel && this.pick > 0.01) continue; this.drawPrint(shots[i], i, 0); }
    if (this.sel >= 0 && this.sel < shots.length && this.pick > 0.01) this.drawPrint(shots[this.sel], this.sel, this.pick);
    if (this.sel >= 0 && this.sel < shots.length) { const p = worldToScreen(shots[this.sel].ax, 0, shots[this.sel].az, width, height); this.selSX = p[0]; this.selSY = p[1]; }
    this.overlay();
  }
  drawPrint(s, order, p) {
    const e = p * p * (3 - 2 * p);
    pushMatrix();
    translate(lerp(s.ax, 0, e), lerp(-0.08 - order * 0.06, -62, e), lerp(s.az, 32, e));
    rotateY(lerp(s.ang, 0, e));
    rotateX(lerp(0, -0.95 + this.tiltX, e));
    rotateZ(lerp(0, this.tiltY, e));
    rotateY(this.flip * PI * e);
    const w = 18, h = 12, b = 0.7;
    const k = 245 / 255, s60 = 60 / 255;
    setMaterial([k, k, k, 1], [s60, s60, s60], 10, [0, 0, 0]);
    this.quadTex(whiteTex(), w + 2 * b, h + 2 * b, -0.01, false);
    const s150 = 150 / 255;
    setMaterial([1, 1, 1, 1], [s150, s150, s150], 40, [0, 0, 0]);
    this.quadTex(s.tex, w, h, -0.03, false);
    const k2 = 235 / 255, s10 = 10 / 255;
    setMaterial([k2, k2, k2, 1], [s10, s10, s10], 1, [0, 0, 0]);
    this.quadTex(tex("c_photo_back"), w + 2 * b, h + 2 * b, 0.02, true);
    popMatrix();
  }
  quadTex(img, w, h, yy, back) {
    const n = new V(0, back ? 1 : -1, 0);
    if (!back) drawQuad(img, [-w / 2, yy, -h / 2, 0, 0], [w / 2, yy, -h / 2, 1, 0], [w / 2, yy, h / 2, 1, 1], [-w / 2, yy, h / 2, 0, 1], n);
    else drawQuad(img, [-w / 2, yy, h / 2, 0, 0], [w / 2, yy, h / 2, 1, 0], [w / 2, yy, -h / 2, 1, 1], [-w / 2, yy, -h / 2, 0, 1], n);
  }
  overlay() {
    this.layoutUi();
    const s = u(), shots = dev.shots;
    if (shots.length && this.sel >= 0 && this.sel < shots.length) {
      const sh = shots[this.sel], ev = shotEvOff(sh), evs = (ev >= 0 ? "+" : "") + ev.toFixed(1);
      label(this.sel + 1 + " / " + shots.length, width / 2, height - 28 * s - 32 * s, 20, "#fff");
      label(sh.place + "   " + shotInfo(sh) + "   露出 " + evs, width / 2, height - 28 * s - 64 * s - 26 * s, 16, gray(255, 200));
      if (!this.holding) {
        ctx.strokeStyle = ACCENT; ctx.lineWidth = 3 * s;
        ctx.beginPath(); ctx.arc(this.selSX, this.selSY, 11 * s, 0, TWO_PI); ctx.stroke();
      }
    } else {
      label("まだ写真がありません。カメラを構えて、シャッターを切ってみましょう", width / 2, height / 2, 18, gray(255, 210));
    }
    this.ui.draw();
    if (this.messageT > 0) label(this.message, width / 2, 50 * s, 18, ACCENT);
  }
  mousePressed(e) { this.pressX = mouseX; this.pressY = mouseY; this.tiltX0 = this.tiltX; this.tiltY0 = this.tiltY; this.dragging = false; if (e.button === 2 && this.holding) this.flipped = !this.flipped; }
  mouseDragged() {
    if (!this.holding) return;
    if (abs(mouseX - this.pressX) + abs(mouseY - this.pressY) > 4) this.dragging = true;
    this.tiltX = constrain(this.tiltX0 + (mouseY - this.pressY) * 0.004, -0.6, 0.6);
    this.tiltY = constrain(this.tiltY0 + (mouseX - this.pressX) * 0.004, -0.6, 0.6);
  }
  mouseReleased(e) {
    if (e.button !== 0 || this.dragging) return;
    let best = -1, bd = 90 * u();
    this.setCam();
    for (let i = dev.shots.length - 1; i >= 0; i--) {
      if (this.holding && i === this.sel) continue;
      const s = dev.shots[i], p = worldToScreen(s.ax, 0, s.az, width, height);
      const d = dist2(mouseX, mouseY, p[0], p[1]);
      if (d < bd) { bd = d; best = i; }
    }
    if (best >= 0) { this.sel = best; this.holding = true; this.flipped = false; this.tiltX = this.tiltY = 0; }
    else if (this.holding && dist2(mouseX, mouseY, width / 2, height * 0.45) > height * 0.3) { this.holding = false; this.flipped = false; }
  }
  wheel(c) { this.step(c > 0 ? 1 : -1); }
  keyPressed(e) {
    if (!dev.shots.length) return;
    if (e.key === "ArrowLeft") this.step(-1);
    if (e.key === "ArrowRight") this.step(1);
    if (e.key === " " || e.key === "Enter") this.holding = !this.holding;
    if (e.key.toLowerCase() === "s" && this.sel >= 0) this.save(dev.shots[this.sel]);
  }
  // 保存：ブラウザのダウンロードとして PNG を渡す
  save(s) {
    const d = new Date(), p2 = (v) => String(v).padStart(2, "0");
    const name = `ManualCam_${d.getFullYear()}${p2(d.getMonth() + 1)}${p2(d.getDate())}_${p2(d.getHours())}${p2(d.getMinutes())}${p2(d.getSeconds())}_${shotFLabel(s)}_${s.ssLabel.replace("/", "-").replace('"', "s")}_ISO${s.iso}.png`;
    s.canvas.toBlob((b) => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(b); a.download = name; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    }, "image/png");
    this.message = "保存しました（ダウンロード）";
    this.messageT = 3;
  }
}
