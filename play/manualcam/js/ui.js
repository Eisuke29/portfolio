// ============================================================
// Ui：画面の上に重ねる 2D の部品（原作の Ui・Hud タブ）。Web では 2D のキャンバスを重ねて描く
// ============================================================
"use strict";

const ACCENT = "#ffd23c";
const FONT = '"Yu Gothic UI", "Yu Gothic", "Hiragino Sans", "Noto Sans JP", "Meiryo", sans-serif';
let ctx = null;          // 2D の描画先（main.js で決める）
const gray = (v, a = 255) => `rgba(${v},${v},${v},${a / 255})`;

function u() { return height / 1080; }
function rrect(x, y, w, h, r, fill) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); }
function ellipseF(cx, cy, w, h, fill) { ctx.beginPath(); ctx.ellipse(cx, cy, w / 2, h / 2, 0, 0, TWO_PI); ctx.fillStyle = fill; ctx.fill(); }
function lineS(x1, y1, x2, y2) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
function setFont(size) { ctx.font = `600 ${size}px ${FONT}`; }
function textW(s, size) { setFont(size * u()); return ctx.measureText(s).width; }
function label(s, x, y, size, col, align = "center") {
  if (s == null) return;
  const k = u();
  setFont(size * k);
  ctx.textAlign = align; ctx.textBaseline = "middle";
  ctx.fillStyle = "rgba(0,0,0,0.43)";
  ctx.fillText(s, x + 1.2 * k, y + 1.2 * k);
  ctx.fillStyle = col;
  ctx.fillText(s, x, y);
}
// 画像を枠いっぱいに（はみ出す分は切る）
function imageFit(img, x, y, w, h, r) {
  const ir = img.width / img.height, rr = w / h;
  let sx = 0, sy = 0, sw = img.width, sh = img.height;
  if (ir > rr) { sw = img.height * rr; sx = (img.width - sw) / 2; } else { sh = img.width / rr; sy = (img.height - sh) / 2; }
  ctx.save();
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r || 0); ctx.clip();
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
  ctx.restore();
}

class Widget {
  constructor() { this.x = 0; this.y = 0; this.w = 0; this.h = 0; this.visible = true; }
  hit(mx, my) { return this.visible && mx >= this.x && mx <= this.x + this.w && my >= this.y && my <= this.y + this.h; }
  place(x, y, w, h) { this.x = x; this.y = y; this.w = w; this.h = h; }
  draw() {}
  press() {}
  drag() {}
  release() {}
  wheel() {}
  hover() { return this.hit(mouseX, mouseY); }
}

class UiLayer {
  constructor() { this.list = []; this.active = null; this.lastX = 0; this.lastY = 0; this.moved = false; }
  draw() { for (const w of this.list) if (w.visible) w.draw(); }
  at(mx, my) { for (let i = this.list.length - 1; i >= 0; i--) if (this.list[i].hit(mx, my)) return this.list[i]; return null; }
  press(mx, my) { this.active = this.at(mx, my); this.lastX = mx; this.lastY = my; this.moved = false; if (this.active) this.active.press(mx, my); return !!this.active; }
  drag(mx, my) {
    if (!this.active) return false;
    if (abs(mx - this.lastX) + abs(my - this.lastY) > 0) this.moved = true;
    this.active.drag(mx, my, mx - this.lastX, my - this.lastY);
    this.lastX = mx; this.lastY = my;
    return true;
  }
  release(mx, my) { if (!this.active) return false; this.active.release(mx, my, this.moved); this.active = null; return true; }
  wheel(c) { const w = this.at(mouseX, mouseY); if (!w) return false; w.wheel(c); return true; }
}

class Button extends Widget {
  constructor(icon, text, act) { super(); this.icon = icon; this.text = text; this.act = act; this.round = false; this.on = false; this.img = null; }
  draw() {
    const s = u(), hv = this.hover(), x = this.x, y = this.y, w = this.w, h = this.h;
    if (this.img) {
      rrect(x - 3 * s, y - 3 * s, w + 6 * s, h + 6 * s, 12 * s, "rgba(0,0,0,0.47)");
      imageFit(this.img, x, y, w, h, 9 * s);
      if (!this.on) rrect(x, y, w, h, 9 * s, `rgba(0,0,0,${hv ? 0.16 : 0.4})`);
      ctx.beginPath(); ctx.roundRect(x, y, w, h, 9 * s);
      ctx.strokeStyle = this.on ? ACCENT : gray(255, hv ? 230 : 120); ctx.lineWidth = (this.on ? 3 : 1.5) * s; ctx.stroke();
      if (this.text) {
        ctx.beginPath(); ctx.roundRect(x, y + h - 30 * s, w, 30 * s, [0, 0, 9 * s, 9 * s]); ctx.fillStyle = "rgba(0,0,0,0.55)"; ctx.fill();
        label(this.text, x + w / 2, y + h - 15 * s, 16, "#fff");
      }
      return;
    }
    const bg = this.on ? gray(255, 235) : gray(18, hv ? 215 : 170);
    if (this.round) ellipseF(x + w / 2, y + h / 2, w, h, bg);
    else rrect(x, y, w, h, min(w, h) / 2, bg);
    const fg = this.on ? gray(20) : "#fff", cx = x + w / 2, cy = y + h / 2;
    if (this.text && this.icon) { drawIcon(this.icon, cx, cy - h * 0.12, h * 0.42, fg); label(this.text, cx, y + h * 0.8, 13, fg); }
    else if (this.icon) drawIcon(this.icon, cx, cy, min(w, h) * 0.5, fg);
    else if (this.text) label(this.text, cx, cy - s, 16, fg);
  }
  release(mx, my) { if (this.hit(mx, my) && this.act) this.act(); }
}

// 値の帯（ダイヤル）：今の値を大きく、両どなりを小さく。左右にドラッグ・ホイール・両端で変える
class Strip extends Widget {
  constructor(name, p) { super(); this.name = name; this.p = p; this.acc = 0; }
  draw() {
    const s = u(), hv = this.hover() || ui().active === this, x = this.x, y = this.y, w = this.w, h = this.h;
    rrect(x, y, w, h, 12 * s, gray(18, hv ? 210 : 165));
    label(this.name, x + 14 * s, y + 16 * s, 13, gray(255, 150), "left");
    const i = this.p.get(), cx = x + w / 2, cy = y + h * 0.58;
    const cw = textW(this.p.label(i), 27);
    for (let k = -1; k <= 1; k += 2) {
      const j = i + k;
      if (j < 0 || j >= this.p.count()) continue;
      const nw = textW(this.p.label(j), 15);
      const nx = cx + k * (cw / 2 + 14 * s + nw / 2) + this.acc * 0.5;
      if (nx - nw / 2 < x + 26 * s || nx + nw / 2 > x + w - 26 * s) continue;
      label(this.p.label(j), nx, cy + 2 * s, 15, gray(255, 120));
    }
    label(this.p.label(i), cx, cy, 27, ACCENT);
    drawIcon("left", x + 14 * s, cy, 14 * s, gray(255, i > 0 ? 200 : 40));
    drawIcon("right", x + w - 14 * s, cy, 14 * s, gray(255, i < this.p.count() - 1 ? 200 : 40));
  }
  press() { this.acc = 0; }
  drag(mx, my, dx) {
    this.acc += dx;
    const st = 38 * u();
    while (this.acc > st) { this.change(-1); this.acc -= st; }
    while (this.acc < -st) { this.change(1); this.acc += st; }
  }
  release(mx, my, moved) {
    this.acc = 0;
    if (moved) return;
    if (mx < this.x + this.w * 0.25) this.change(-1);
    else if (mx > this.x + this.w * 0.75) this.change(1);
  }
  wheel(c) { this.change(c > 0 ? 1 : -1); }
  change(d) { this.p.set(constrain(this.p.get() + d, 0, this.p.count() - 1)); }
}

// たてのものさし（ピント・ズーム）
class Ruler extends Widget {
  constructor(name, p, marks, markPos, current) { super(); this.name = name; this.p = p; this.marks = marks; this.markPos = markPos; this.current = current; }
  draw() {
    const s = u(), hv = this.hover() || ui().active === this, x = this.x, y = this.y, w = this.w, h = this.h;
    rrect(x, y, w, h, 12 * s, gray(18, hv ? 210 : 165));
    label(this.name, x + w / 2, y + 18 * s, 13, gray(255, 150));
    const y0 = y + 42 * s, y1 = y + h - 24 * s, cx = x + w * 0.42;
    ctx.strokeStyle = gray(255, 120); ctx.lineWidth = 1.5 * s;
    lineS(cx, y0, cx, y1);
    for (let i = 0; i < this.marks.length; i++) {
      const ty = lerp(y0, y1, this.markPos[i]);
      ctx.strokeStyle = gray(255, 120);
      lineS(cx - 6 * s, ty, cx + 6 * s, ty);
      label(this.marks[i], cx + 12 * s, ty, 11, gray(255, 140), "left");
    }
    const ky = lerp(y0, y1, constrain(this.p.get(), 0, 1));
    rrect(cx - 16 * s, ky - 3 * s, 32 * s, 6 * s, 3 * s, ACCENT);
    const c = this.current();
    if (c) label(c, x + w / 2, y + h - 10 * s, 13, ACCENT);
  }
  press(mx, my) { this.setFrom(my); }
  drag(mx, my) { this.setFrom(my); }
  setFrom(my) { const s = u(), y0 = this.y + 42 * s, y1 = this.y + this.h - 24 * s; this.p.set(constrain((my - y0) / (y1 - y0), 0, 1)); }
  wheel(c) { this.p.set(constrain(this.p.get() + c * 0.03, 0, 1)); }
}

function ui() { if (mode === ALBUM) return album.ui; return mode === VIEW ? vf.ui : hud.ui; }

// アイコン（図形で描く）
function drawIcon(name, cx, cy, sz, col) {
  ctx.save();
  ctx.strokeStyle = col; ctx.lineWidth = max(1.5, sz * 0.1); ctx.lineJoin = "round"; ctx.lineCap = "round";
  const r = sz / 2;
  const R = (x, y, w, h, rr) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, rr || 0); ctx.stroke(); };
  const L = (a, b, c, d) => lineS(a, b, c, d);
  switch (name) {
    case "camera": R(cx - r, cy - r * 0.55, sz, r * 1.35, r * 0.18); R(cx - r * 0.35, cy - r * 0.8, r * 0.7, r * 0.25); ctx.beginPath(); ctx.arc(cx, cy + r * 0.12, r * 0.4, 0, TWO_PI); ctx.stroke(); break;
    case "album": R(cx - r * 0.75, cy - r * 0.55, r * 1.5, r * 1.2, r * 0.1); R(cx - r * 0.95, cy - r * 0.75, r * 1.5, r * 1.2, r * 0.1); break;
    case "back": L(cx + r * 0.6, cy, cx - r * 0.6, cy); L(cx - r * 0.6, cy, cx - r * 0.1, cy - r * 0.5); L(cx - r * 0.6, cy, cx - r * 0.1, cy + r * 0.5); break;
    case "left": L(cx + r * 0.25, cy - r * 0.5, cx - r * 0.25, cy); L(cx - r * 0.25, cy, cx + r * 0.25, cy + r * 0.5); break;
    case "right": L(cx - r * 0.25, cy - r * 0.5, cx + r * 0.25, cy); L(cx + r * 0.25, cy, cx - r * 0.25, cy + r * 0.5); break;
    case "down": L(cx, cy - r * 0.6, cx, cy + r * 0.6); L(cx, cy + r * 0.6, cx - r * 0.5, cy + r * 0.1); L(cx, cy + r * 0.6, cx + r * 0.5, cy + r * 0.1); break;
    case "save": L(cx, cy - r * 0.7, cx, cy + r * 0.2); L(cx, cy + r * 0.2, cx - r * 0.4, cy - r * 0.2); L(cx, cy + r * 0.2, cx + r * 0.4, cy - r * 0.2); L(cx - r * 0.7, cy + r * 0.65, cx + r * 0.7, cy + r * 0.65); break;
    case "flip": ctx.beginPath(); ctx.arc(cx, cy, r * 0.65, -PI * 0.9, PI * 0.4); ctx.stroke(); L(cx - r * 0.62, cy - r * 0.2, cx - r * 0.65, cy - r * 0.62); L(cx - r * 0.62, cy - r * 0.2, cx - r * 0.2, cy - r * 0.25); break;
    case "trash": R(cx - r * 0.5, cy - r * 0.4, r, r * 1.1, r * 0.1); L(cx - r * 0.7, cy - r * 0.45, cx + r * 0.7, cy - r * 0.45); L(cx - r * 0.2, cy - r * 0.65, cx + r * 0.2, cy - r * 0.65); break;
    case "tripod": L(cx, cy - r * 0.4, cx - r * 0.6, cy + r * 0.7); L(cx, cy - r * 0.4, cx + r * 0.6, cy + r * 0.7); L(cx, cy - r * 0.4, cx, cy + r * 0.7); R(cx - r * 0.4, cy - r * 0.8, r * 0.8, r * 0.4, r * 0.08); break;
    case "peak": ctx.beginPath(); ctx.moveTo(cx - r * 0.7, cy + r * 0.5); ctx.lineTo(cx - r * 0.3, cy - r * 0.2); ctx.lineTo(cx, cy + r * 0.2); ctx.lineTo(cx + r * 0.35, cy - r * 0.6); ctx.lineTo(cx + r * 0.7, cy + r * 0.5); ctx.stroke(); break;
    case "grid": R(cx - r * 0.7, cy - r * 0.5, r * 1.4, r); L(cx - r * 0.23, cy - r * 0.5, cx - r * 0.23, cy + r * 0.5); L(cx + r * 0.23, cy - r * 0.5, cx + r * 0.23, cy + r * 0.5); L(cx - r * 0.7, cy, cx + r * 0.7, cy); break;
    case "close": L(cx - r * 0.5, cy - r * 0.5, cx + r * 0.5, cy + r * 0.5); L(cx + r * 0.5, cy - r * 0.5, cx - r * 0.5, cy + r * 0.5); break;
    case "exit": L(cx - r * 0.1, cy - r * 0.7, cx - r * 0.7, cy - r * 0.7); L(cx - r * 0.7, cy - r * 0.7, cx - r * 0.7, cy + r * 0.7); L(cx - r * 0.7, cy + r * 0.7, cx - r * 0.1, cy + r * 0.7); L(cx - r * 0.2, cy, cx + r * 0.7, cy); L(cx + r * 0.7, cy, cx + r * 0.35, cy - r * 0.35); L(cx + r * 0.7, cy, cx + r * 0.35, cy + r * 0.35); break;
  }
  ctx.restore();
}

// ============================================================
// Hud：散策モードの表示（左上＝場所のカード、右上＝アルバム、右下＝カメラを構える、左下＝WASD）
// ============================================================
class Hud {
  constructor() { this.ui = new UiLayer(); this.places = []; }
  build() {
    for (let i = 0; i < 2; i++) {
      const b = new Button(null, fields[i].title, () => switchField(i));
      b.img = uiImages[i];
      this.places.push(b);
      this.ui.list.push(b);
    }
    this.albumBtn = new Button("album", null, () => openAlbum());
    this.ui.list.push(this.albumBtn);
    this.camBtn = new Button("camera", null, () => { raiseTarget = true; });
    this.camBtn.round = true;
    this.ui.list.push(this.camBtn);
  }
  layout() {
    const s = u(), m = 28 * s;
    for (let i = 0; i < 2; i++) { this.places[i].place(m + i * 196 * s, m, 180 * s, 112 * s); this.places[i].on = i === fieldIndex; }
    const last = dev.lastPhoto();
    this.albumBtn.img = last ? last.canvas : null;
    this.albumBtn.icon = last ? null : "album";
    if (last) this.albumBtn.place(width - m - 168 * s, m, 168 * s, 112 * s);
    else this.albumBtn.place(width - m - 64 * s, m, 64 * s, 64 * s);
    const cb = 104 * s;
    this.camBtn.place(width - m - cb, height - m - cb, cb, cb);
  }
  drawWalk() {
    this.layout();
    this.ui.draw();
    const s = u();
    if (dev.shots.length && this.albumBtn.img) {
      const b = this.albumBtn;
      ellipseF(b.x + b.w - 6 * s, b.y + 6 * s, 30 * s, 30 * s, "rgba(0,0,0,0.67)");
      label(String(dev.shots.length), b.x + b.w - 6 * s, b.y + 5 * s, 15, "#fff");
    }
    this.drawKeys();
    label("ドラッグ：見回す　地面をクリック：歩く　右クリック / Space / 右下のボタン：構える　Tab：アルバム", width / 2, height - 28 * s, 14, gray(255, 190));
  }
  drawKeys() {
    const s = u(), k = 34 * s, g = 5 * s, x0 = 30 * s, y0 = height - 30 * s - 2 * k - g - 26 * s;
    const ks = ["W", "A", "S", "D"], pos = [[1, 0], [0, 1], [1, 1], [2, 1]], on = [walker.fw, walker.lf, walker.bk, walker.rt];
    for (let i = 0; i < 4; i++) {
      const x = x0 + pos[i][0] * (k + g), y = y0 + pos[i][1] * (k + g);
      rrect(x, y, k, k, 7 * s, on[i] ? gray(255, 220) : gray(18, 140));
      label(ks[i], x + k / 2, y + k / 2 - s, 15, on[i] ? gray(20) : gray(255, 200));
    }
  }
}
