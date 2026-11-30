// ============================================================
// ManualCam（Web版）：本体（原作の ManualCam タブ）
//   画面：WALK 構えない（散策）→ VIEW 構える（ファインダー）→ ALBUM アルバム
//   単位：1 = 1cm。Y は下向きが正。地面より上は y < 0
// ============================================================
"use strict";

const WALK = 0, VIEW = 1, ALBUM = 2;
let mode = WALK, fields, fieldIndex = 0, field, walker, cam, dev, vf, album, audio, hud;
let worldTime = 0, raise = 0, raiseTarget = false, fade = 0, pendingField = -1;
let width = 1, height = 1, mouseX = 0, mouseY = 0, frameCount = 0;
const uiImages = [];

const glCanvas = document.getElementById("gl"), uiCanvas = document.getElementById("ui");
const loadingEl = document.getElementById("loading"), barEl = document.getElementById("bar");

const TEX = ["a_daisy.png", "a_grass.jpg", "a_lupine.png", "a_sail.png", "a_sheep_face.jpg", "a_shingle.jpg", "a_sky.jpg", "a_stone.jpg", "a_tree.png", "a_treeline.png",
  "a_tuft.png", "a_windmill_window.jpg", "a_wool.jpg", "b_ballast.jpg", "b_concrete.jpg", "b_fence.png", "b_field.jpg", "b_mountains.png", "b_pillar.jpg", "b_rail.jpg",
  "b_roof.jpg", "b_sky.jpg", "b_station_wall.jpg", "b_tactile.jpg", "b_train_front.jpg", "b_train_side.jpg", "b_vending.jpg", "b_village.png", "b_wood.jpg",
  "c_cam_back.png", "c_cam_top.png", "c_desk.jpg", "c_photo_back.jpg", "c_room.jpg", "c_rubber.jpg"];
const OBJ = ["bench", "sheep_body", "sheep_head", "sheep_leg", "station", "streetlamp", "train", "vending", "windmill", "windmill_sails"];

function loadImage(src) {
  return new Promise((ok, ng) => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => ng(new Error(src)); im.src = src; });
}

async function boot() {
  if (!gfxInit(glCanvas)) { loadingEl.querySelector("p").textContent = "このブラウザでは WebGL2 が使えないため、遊べません。"; return; }
  ctx = uiCanvas.getContext("2d");
  resize();
  let done = 0;
  const total = TEX.length + OBJ.length + 2;
  const step = () => { done++; barEl.style.width = ((done / total) * 100).toFixed(0) + "%"; };
  await Promise.all([
    ...TEX.map(async (f) => { const im = await loadImage("data/tex/" + f); texCache.set(f.replace(/\.(png|jpg)$/, ""), makeTexture(im)); step(); }),
    ...OBJ.map(async (n) => { const r = await fetch("data/models/" + n + ".obj"); objCache.set(n, await r.text()); step(); }),
    ...["a", "b"].map(async (k, i) => { uiImages[i] = await loadImage("data/ui/place_" + k + ".jpg"); step(); }),
  ]);
  fields = [new FieldMeadow(), new FieldStation()];
  for (const f of fields) f.build();
  field = fields[fieldIndex];
  walker = new Walker();
  walker.placeAt(field);
  cam = new CameraBody();
  cam.applyDefaults(field);
  dev = new Develop();
  vf = new Viewfinder();
  album = new Album();
  audio = new AudioFx();
  hud = new Hud();
  hud.build();
  vf.build();
  loadingEl.hidden = true;
  window.__mc = { get mode() { return mode; }, get dev() { return dev; }, get walker() { return walker; }, get cam() { return cam; }, get vf() { return vf; }, get album() { return album; }, get worldTime() { return worldTime; }, switchField, openAlbum, setRaise: (v) => (raiseTarget = v) };
  requestAnimationFrame(frame);
}

function resize() {
  const dpr = min(window.devicePixelRatio || 1, 2);
  width = innerWidth; height = innerHeight;
  for (const c of [glCanvas, uiCanvas]) { c.width = Math.round(width * dpr); c.height = Math.round(height * dpr); }
  if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
addEventListener("resize", resize);

const approach = (v, target, step) => (v < target ? min(target, v + step) : max(target, v - step));

let prev = performance.now();
function frame(now) {
  const dt = min(1 / 20, max(0.001, (now - prev) / 1000));
  prev = now;
  frameCount++;
  worldTime += dt;
  ctx.clearRect(0, 0, width, height);

  raise = approach(raise, raiseTarget ? 1 : 0, dt * 4.5);
  if (raiseTarget && raise > 0.999 && mode === WALK) mode = VIEW;
  if (!raiseTarget && mode === VIEW) mode = WALK;

  if (pendingField >= 0) {
    fade = approach(fade, 1, dt * 3);
    if (fade >= 1) {
      fieldIndex = pendingField; pendingField = -1;
      field = fields[fieldIndex];
      walker.placeAt(field);
      cam.applyDefaults(field);
    }
  } else fade = approach(fade, 0, dt * 2);

  audio.update(field, worldTime, walker, dt);

  if (mode === ALBUM) album.draw(dt);
  else if (mode === VIEW) vf.draw(dt);
  else { walker.update(dt, field); drawWalk(); }

  if (fade > 0.001) { ctx.fillStyle = `rgba(0,0,0,${fade})`; ctx.fillRect(0, 0, width, height); }
  dev.tick(dt);
  requestAnimationFrame(frame);
}

function drawWalk() {
  bindTarget(null);
  background(0);
  walker.applyCamera(50, width / height);
  field.render(worldTime, walker.eye());
  walker.drawTarget();
  cam.drawInHand(walker, raise);
  hud.drawWalk();
}

function switchField(i) { if (i === fieldIndex || pendingField >= 0) return; raiseTarget = false; pendingField = i; }
function openAlbum() { raiseTarget = false; raise = 0; mode = ALBUM; album.open(); }

// ---- 入力：まず画面の部品に渡し、当たらなかったら景色の操作 ----
let sceneDrag = false, sceneMoved = false, pressX = 0, pressY = 0, pmx = 0, pmy = 0, button = 0;
uiCanvas.addEventListener("contextmenu", (e) => e.preventDefault());
uiCanvas.addEventListener("pointerdown", (e) => {
  if (!dev) return;
  audio.start();
  uiCanvas.setPointerCapture(e.pointerId);
  mouseX = pmx = e.clientX; mouseY = pmy = e.clientY; button = e.button;
  if (ui().press(mouseX, mouseY)) return;
  pressX = mouseX; pressY = mouseY; sceneMoved = false;
  sceneDrag = mode !== VIEW || vf.inFrame(mouseX, mouseY);
  if (mode === ALBUM) album.mousePressed(e);
});
uiCanvas.addEventListener("pointermove", (e) => {
  mouseX = e.clientX; mouseY = e.clientY;
  if (!dev || !(e.buttons & 3)) { pmx = mouseX; pmy = mouseY; return; }
  if (ui().drag(mouseX, mouseY)) { pmx = mouseX; pmy = mouseY; return; }
  if (!sceneDrag) return;
  if (abs(mouseX - pressX) + abs(mouseY - pressY) > 5) sceneMoved = true;
  const dx = mouseX - pmx, dy = mouseY - pmy;
  pmx = mouseX; pmy = mouseY;
  if (mode === ALBUM) album.mouseDragged();
  else if (mode === VIEW) vf.aim(dx, dy);
  else if (button === 0) {
    const fv = radians(50), fh = 2 * atan((tan(fv / 2) * width) / height);
    walker.yaw -= (dx / width) * fh;
    walker.pitch = constrain(walker.pitch + (dy / height) * fv, -1.2, 1.2);
  }
});
uiCanvas.addEventListener("pointerup", (e) => {
  if (!dev) return;
  mouseX = e.clientX; mouseY = e.clientY;
  if (ui().release(mouseX, mouseY)) return;
  if (!sceneDrag) return;
  sceneDrag = false;
  if (mode === ALBUM) { album.mouseReleased(e); return; }
  if (sceneMoved) return;
  if (e.button === 2) { raiseTarget = mode === WALK; return; }
  if (mode === WALK) walker.walkTo(walker.pickGround(mouseX, mouseY, field), field);
  else if (mode === VIEW && vf.inFrame(mouseX, mouseY)) vf.focusAt(mouseX, mouseY);
});
uiCanvas.addEventListener("wheel", (e) => {
  if (!dev) return;
  e.preventDefault();
  const c = e.deltaY > 0 ? 1 : -1;
  if (ui().wheel(c)) return;
  if (mode === VIEW) cam.zoom(c);
  else if (mode === ALBUM) album.wheel(c);
}, { passive: false });

addEventListener("keydown", (e) => {
  if (!dev) return;
  audio.start();
  if (["Tab", " ", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) e.preventDefault();
  if (e.key === "Escape") {
    if (mode === VIEW) raiseTarget = false;
    else if (mode === ALBUM) mode = WALK;
    return;
  }
  if (e.key === "Tab") { if (mode === ALBUM) mode = WALK; else openAlbum(); return; }
  if (mode === ALBUM) { album.keyPressed(e); return; }
  if (e.repeat && e.key === " ") return;
  if (mode === WALK) { walker.setKey(e, true); if (e.key === " ") raiseTarget = true; }
  else if (mode === VIEW) { if (e.key === " ") dev.shutter(); else cam.keyPressed(e); }
});
addEventListener("keyup", (e) => { if (walker) walker.setKey(e, false); });
addEventListener("blur", () => { if (walker) walker.fw = walker.bk = walker.lf = walker.rt = walker.run = false; });

boot().catch((err) => { loadingEl.querySelector("p").textContent = "読み込みに失敗しました：" + err.message; });
