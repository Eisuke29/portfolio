// ============================================================
// Kernel：3×3 の畳み込みフィルタ（原作の Kernel タブと同じ計算）
//   出力 b(x,y) ＝ Σ K[j+1][i+1] · a(x+i, y+j)。結果は別の配列へ。0〜255 に収める。端の 1 画素はそのまま
//   画素は 1 列に並んだ配列（(x, y) は y × 幅 ＋ x 番目）。1 画素＝Uint32（ブラウザの並び 0xAABBGGRR）
// ============================================================
"use strict";

const K_GAUSS = [1 / 16, 2 / 16, 1 / 16, 2 / 16, 4 / 16, 2 / 16, 1 / 16, 2 / 16, 1 / 16];
const K_SHARPEN = [0, -0.35, 0, -0.35, 2.4, -0.35, 0, -0.35, 0];
const K_LAPLACIAN = [0, 1, 0, 1, -4, 1, 0, 1, 0];

const cR = (c) => c & 255, cG = (c) => (c >>> 8) & 255, cB = (c) => (c >>> 16) & 255;
const pack = (r, g, b) => (0xff000000 | (b << 16) | (g << 8) | r) >>> 0;
const luma = (c) => 0.299 * (c & 255) + 0.587 * ((c >>> 8) & 255) + 0.114 * ((c >>> 16) & 255);
const clamp255 = (v) => (v < 0 ? 0 : v > 255 ? 255 : v | 0);

function convolve(src, dst, w, h, K, offset) {
  if (K === K_GAUSS && offset === 0) { gauss3(src, dst, w, h); return; }
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = y * w + x;
      if (x === 0 || y === 0 || x === w - 1 || y === h - 1) { dst[idx] = src[idx]; continue; }
      let r = 0, g = 0, b = 0, n = 0;
      for (let j = -1; j <= 1; j++) {
        const row = idx + j * w;
        for (let i = -1; i <= 1; i++, n++) {
          const wk = K[n];
          if (wk === 0) continue;
          const c = src[row + i];
          r += wk * (c & 255); g += wk * ((c >>> 8) & 255); b += wk * ((c >>> 16) & 255);
        }
      }
      dst[idx] = pack(clamp255(r + offset), clamp255(g + offset), clamp255(b + offset));
    }
  }
}

// 一方向の平滑化：(dx, dy) の向きに step 画素おきの 3 画素の平均（手ブレ）
function convolveLine(src, dst, w, h, dx, dy, step) {
  const ox = dx * step, oy = dy * step;
  for (let y = 0; y < h; y++) {
    const y0 = constrain(y - oy, 0, h - 1) * w, y1 = constrain(y + oy, 0, h - 1) * w;
    for (let x = 0; x < w; x++) {
      const idx = y * w + x;
      const x0 = constrain(x - ox, 0, w - 1), x1 = constrain(x + ox, 0, w - 1);
      const a = src[y0 + x0], c = src[idx], b = src[y1 + x1];
      dst[idx] = pack(((a & 255) + (c & 255) + (b & 255)) / 3 | 0, (((a >>> 8) & 255) + ((c >>> 8) & 255) + ((b >>> 8) & 255)) / 3 | 0, (((a >>> 16) & 255) + ((c >>> 16) & 255) + ((b >>> 16) & 255)) / 3 | 0);
    }
  }
}

// メディアンフィルタ：周り 9 画素の中央値
function median3(src, dst, w, h) {
  const rr = new Int32Array(9), gg = new Int32Array(9), bb = new Int32Array(9);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = y * w + x;
      if (x === 0 || y === 0 || x === w - 1 || y === h - 1) { dst[idx] = src[idx]; continue; }
      let n = 0;
      for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
        const c = src[idx + j * w + i];
        rr[n] = c & 255; gg[n] = (c >>> 8) & 255; bb[n] = (c >>> 16) & 255; n++;
      }
      dst[idx] = pack(med9(rr), med9(gg), med9(bb));
    }
  }
}
function med9(a) {
  for (let i = 1; i < 9; i++) { const v = a[i]; let j = i - 1; while (j >= 0 && a[j] > v) { a[j + 1] = a[j]; j--; } a[j + 1] = v; }
  return a[4];
}

// 明るさだけのラプラシアン（ピーキング用）。結果は絶対値
function laplacianLuma(src, dst, w, h) {
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
    const i = y * w + x;
    const s = luma(src[i - w]) + luma(src[i - 1]) - 4 * luma(src[i]) + luma(src[i + 1]) + luma(src[i + w]);
    dst[i] = abs(s);
  }
}

// 縦横半分（2×2 の平均）。ぼけの段階画像を作る
function half(src, w, h) {
  const w2 = max(1, w >> 1), h2 = max(1, h >> 1), dst = new Uint32Array(w2 * h2);
  for (let y = 0; y < h2; y++) for (let x = 0; x < w2; x++) {
    const x0 = min(2 * x, w - 1), x1 = min(2 * x + 1, w - 1), y0 = min(2 * y, h - 1) * w, y1 = min(2 * y + 1, h - 1) * w;
    const a = src[y0 + x0], b = src[y0 + x1], c = src[y1 + x0], d = src[y1 + x1];
    dst[y * w2 + x] = pack(((a & 255) + (b & 255) + (c & 255) + (d & 255)) >> 2, (((a >>> 8) & 255) + ((b >>> 8) & 255) + ((c >>> 8) & 255) + ((d >>> 8) & 255)) >> 2, (((a >>> 16) & 255) + ((b >>> 16) & 255) + ((c >>> 16) & 255) + ((d >>> 16) & 255)) >> 2);
  }
  return dst;
}

// 2 色を t の割合で混ぜる。赤と青を 1 つの整数の上下に入れて、まとめて計算する（同じ結果で速い）
function mixRGB(a, b, t) {
  const w = (t * 256) | 0, iw = 256 - w;
  const rb = (((a & 0xff00ff) * iw + (b & 0xff00ff) * w) >>> 8) & 0xff00ff;
  const g = ((((a >>> 8) & 255) * iw + ((b >>> 8) & 255) * w) >>> 8) & 255;
  return (0xff000000 | rb | (g << 8)) >>> 0;
}

// ガウシアン（1 2 1 / 2 4 2 / 1 2 1 ÷16）の速い版。重みが整数なので、赤と青を 1 つの整数に入れて同時に足す
//   （各チャンネルの合計は 16×255＝4080 で 16 ビットに収まる）。結果は convolve と同じ（端の 1 画素はそのまま）
function gauss3(src, dst, w, h) {
  for (let x = 0; x < w; x++) { dst[x] = src[x]; dst[(h - 1) * w + x] = src[(h - 1) * w + x]; }
  for (let y = 1; y < h - 1; y++) {
    const r0 = (y - 1) * w, r1 = y * w, r2 = (y + 1) * w;
    dst[r1] = src[r1]; dst[r1 + w - 1] = src[r1 + w - 1];
    for (let x = 1; x < w - 1; x++) {
      const a = src[r0 + x - 1], b = src[r0 + x], c = src[r0 + x + 1];
      const d = src[r1 + x - 1], e = src[r1 + x], f = src[r1 + x + 1];
      const g = src[r2 + x - 1], hh = src[r2 + x], i = src[r2 + x + 1];
      const rb = (a & 0xff00ff) + (c & 0xff00ff) + (g & 0xff00ff) + (i & 0xff00ff) + 2 * ((b & 0xff00ff) + (d & 0xff00ff) + (f & 0xff00ff) + (hh & 0xff00ff)) + 4 * (e & 0xff00ff);
      const gg = ((a >>> 8) & 255) + ((c >>> 8) & 255) + ((g >>> 8) & 255) + ((i >>> 8) & 255) + 2 * (((b >>> 8) & 255) + ((d >>> 8) & 255) + ((f >>> 8) & 255) + ((hh >>> 8) & 255)) + 4 * ((e >>> 8) & 255);
      dst[r1 + x] = (0xff000000 | ((rb >>> 4) & 0xff00ff) | ((gg >>> 4) << 8)) >>> 0;
    }
  }
}
