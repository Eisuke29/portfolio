/* ブラウザ内で完結する1人用の姿勢推定。MATLAB原版とは別のMoveNetモデルを使用。 */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const video = $('sourceVideo');
  const canvas = $('resultCanvas');
  const ctx = canvas.getContext('2d');
  const frame = document.createElement('canvas');
  const frameCtx = frame.getContext('2d', { willReadFrequently: true });
  const modelCanvas = document.createElement('canvas');
  modelCanvas.width = modelCanvas.height = 192;
  const modelCtx = modelCanvas.getContext('2d', { willReadFrequently: true });
  const edges = [[0,1],[0,2],[1,3],[2,4],[5,6],[5,7],[7,9],[6,8],[8,10],[5,11],[6,12],[11,12],[11,13],[13,15],[12,14],[14,16]];
  const state = {
    ticket: 0, abort: null, kind: null, active: false, loading: false,
    sourceUrl: null, stream: null, model: null, modelPromise: null,
    animation: 0, inFlight: false, lastStarted: 0, lastVideoTime: -1,
    points: null, trails: [], mode: 'overlay', threshold: .25,
    recorder: null, recordPending: false, captureStream: null, recordTimer: 0, recordStarted: 0, downloadUrl: null,
  };

  function status(text, error = false) {
    $('status').textContent = text;
    $('status').classList.toggle('error', error);
  }
  function loading(show, text = '準備しています') {
    state.loading = show;
    $('loading').hidden = !show;
    $('loadingLabel').textContent = text;
    $('stage').setAttribute('aria-busy', String(show));
  }
  function time(seconds) {
    const n = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;
    return `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;
  }
  function updateTransport() {
    const playing = !video.paused && !video.ended;
    $('playButton').textContent = playing ? 'Ⅱ 停止' : '▶ 再生';
    $('playButton').setAttribute('aria-label', playing ? '一時停止' : '再生');
    if (Number.isFinite(video.duration) && video.duration > 0) {
      $('timeline').max = String(video.duration);
      $('timeline').value = String(video.currentTime);
      $('timeLabel').textContent = `${time(video.currentTime)} / ${time(video.duration)}`;
    }
  }
  function clearMotion() {
    state.points = null;
    state.trails = [];
    state.lastVideoTime = -1;
  }
  function stopRecording() {
    if (state.recorder && state.recorder.state !== 'inactive') {
      $('recordButton').disabled = true;
      state.recorder.stop();
    }
  }
  function closeSource(announce = true) {
    state.ticket++;
    state.abort?.abort();
    state.abort = null;
    cancelAnimationFrame(state.animation);
    state.animation = 0;
    stopRecording();
    state.active = false;
    video.pause();
    state.stream?.getTracks().forEach(track => track.stop());
    state.stream = null;
    video.srcObject = null;
    video.removeAttribute('src');
    video.load();
    if (state.sourceUrl) URL.revokeObjectURL(state.sourceUrl);
    state.sourceUrl = null;
    state.kind = null;
    clearMotion();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    $('emptyState').hidden = false;
    $('stageMeta').hidden = true;
    $('transport').hidden = true;
    $('sampleCredit').hidden = true;
    $('sourceName').textContent = '映像未選択';
    $('stage').removeAttribute('data-source');
    $('imageButton').disabled = $('recordButton').disabled = $('stopButton').disabled = true;
    loading(false);
    if (announce) status('映像を閉じました。別の動画やカメラでも試せます。');
  }

  function loadScript(url) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = url;
      script.onload = resolve;
      script.onerror = () => { script.remove(); reject(new Error('モデルのファイルを読み込めません。ページを読み直してお試しください。')); };
      document.head.append(script);
    });
  }
  async function ensureModel() {
    if (state.model) return state.model;
    if (state.modelPromise) return state.modelPromise;
    state.modelPromise = (async () => {
      if (typeof tf === 'undefined') await loadScript('lib/tf.min.js');
      if (typeof POSE_MODEL === 'undefined') await loadScript('models/pose_model.js');
      $('loadingLabel').textContent = '姿勢モデルを準備しています';
      try {
        if (!await tf.setBackend('webgl')) await tf.setBackend('cpu');
      } catch (_) { await tf.setBackend('cpu'); }
      await tf.ready();
      const encoded = atob(POSE_MODEL.weightsBase64);
      const weights = new Uint8Array(encoded.length);
      for (let i = 0; i < encoded.length; i++) weights[i] = encoded.charCodeAt(i);
      const model = await tf.loadGraphModel(tf.io.fromMemory({
        modelTopology: POSE_MODEL.modelTopology, weightSpecs: POSE_MODEL.weightSpecs,
        weightData: weights.buffer, format: POSE_MODEL.format, signature: POSE_MODEL.signature,
      }));
      try {
        const warm = () => tf.tidy(() => model.execute(tf.zeros([1,192,192,3], 'int32')));
        let result;
        try { result = warm(); }
        catch (error) {
          if (tf.getBackend() !== 'webgl') throw error;
          await tf.setBackend('cpu'); result = warm();
        }
        try { await (Array.isArray(result) ? result[0] : result).data(); }
        finally { tf.dispose(result); }
        state.model = model;
        return model;
      } catch (error) { model.dispose(); throw error; }
    })().catch(error => { state.modelPromise = null; throw error; });
    return state.modelPromise;
  }

  function waitForFrame(signal) {
    if (video.readyState >= 2 && video.videoWidth) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const clear = () => {
        clearTimeout(timer);
        video.removeEventListener('loadeddata', ready);
        video.removeEventListener('error', failed);
        signal.removeEventListener('abort', aborted);
      };
      const ready = () => { clear(); resolve(); };
      const failed = () => { clear(); reject(new Error('この動画を再生できません。MP4（H.264）やWebMの動画で試してください。')); };
      const aborted = () => { clear(); reject(new DOMException('Aborted', 'AbortError')); };
      const timer = setTimeout(() => { clear(); reject(new Error('映像を読み込めませんでした。別の動画でもお試しください。')); }, 25000);
      video.addEventListener('loadeddata', ready);
      video.addEventListener('error', failed);
      signal.addEventListener('abort', aborted, { once: true });
      if (signal.aborted) aborted();
    });
  }
  function sourceRect() {
    // 比較映像に含まれる元入力の領域だけを再推定する。未加工の素材は配布しない。
    return state.kind === 'sample'
      ? { x: 28, y: 208, w: 600, h: 316 }
      : { x: 0, y: 0, w: video.videoWidth, h: video.videoHeight };
  }
  async function selectSource(kind, file) {
    closeSource(false);
    const ticket = state.ticket;
    const abort = state.abort = new AbortController();
    state.kind = kind;
    state.lastStarted = 0;
    $('stopButton').disabled = false;
    $('sourceName').textContent = kind === 'sample' ? 'サンプル / ダンス' : kind === 'camera' ? 'カメラ' : file.name;
    $('mirrorToggle').checked = kind === 'camera';
    loading(true, kind === 'camera' ? 'カメラを準備しています' : '映像とモデルを読み込んでいます');
    status('準備しています。初回のモデル読み込みには少し時間がかかります。');
    try {
      if (kind === 'camera') {
        if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) throw new Error('カメラはHTTPSまたはlocalhostで使用できます。動画ファイルかサンプルでも試せます。');
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 960 }, height: { ideal: 720 } }, audio: false });
        if (ticket !== state.ticket) { stream.getTracks().forEach(track => track.stop()); return; }
        state.stream = stream;
        video.srcObject = stream;
        video.loop = false;
        await video.play();
      } else {
        if (kind === 'file') state.sourceUrl = URL.createObjectURL(file);
        else {
          // Python標準のローカルサーバーでもシークできるよう、短い見本をBlobで読む。
          const response = await fetch('assets/sample-comparison.mp4', { signal: abort.signal });
          if (!response.ok) throw new Error('サンプル映像を読み込めませんでした。動画ファイルでも試せます。');
          const blob = await response.blob();
          if (ticket !== state.ticket) return;
          state.sourceUrl = URL.createObjectURL(blob);
        }
        video.src = state.sourceUrl;
        video.loop = kind === 'sample';
        video.load();
      }
      await waitForFrame(abort.signal);
      if (ticket !== state.ticket) return;
      await ensureModel();
      if (ticket !== state.ticket) return;
      const rect = sourceRect();
      const scale = Math.min(1, 960 / rect.w, 720 / rect.h);
      frame.width = canvas.width = Math.max(2, Math.round(rect.w * scale));
      frame.height = canvas.height = Math.max(2, Math.round(rect.h * scale));
      state.active = true;
      $('stage').dataset.source = kind;
      $('emptyState').hidden = true;
      $('stageMeta').hidden = false;
      $('transport').hidden = kind === 'camera';
      $('sampleCredit').hidden = kind !== 'sample';
      $('imageButton').disabled = false;
      $('recordButton').disabled = !canRecord();
      $('recordNote').textContent = canRecord() ? '録画は最大30秒・無音です。' : 'このブラウザは録画に未対応です。画像保存は使えます。';
      loading(false);
      updateTransport();
      // 最初のフレームは自動再生の可否にかかわらず推定する。
      schedule(true);
      try { await video.play(); }
      catch (_) { if (ticket === state.ticket) status('映像を読み込みました。「再生」を押して始められます。'); return; }
      if (ticket !== state.ticket) return;
      status(kind === 'camera' ? 'カメラで推定中。全身が入るように立つと見やすくなります。' : '推定中。「骨格だけ」や「手の軌跡」も試せます。');
    } catch (error) {
      if (ticket !== state.ticket || error.name === 'AbortError') return;
      const message = error.name === 'NotAllowedError' ? 'カメラを使用できませんでした。許可を確認するか、動画・サンプルで試してください。'
        : error.name === 'NotFoundError' ? 'カメラが見つかりません。動画・サンプルで試せます。'
        : error.message || '準備に失敗しました。ページを読み直してお試しください。';
      closeSource(false);
      status(message, true);
    }
  }

  async function infer() {
    const ratio = Math.min(192 / frame.width, 192 / frame.height);
    const w = Math.round(frame.width * ratio), h = Math.round(frame.height * ratio);
    const x = Math.floor((192 - w) / 2), y = Math.floor((192 - h) / 2);
    modelCtx.fillStyle = '#000'; modelCtx.fillRect(0, 0, 192, 192);
    modelCtx.drawImage(frame, x, y, w, h);
    const output = tf.tidy(() => state.model.execute(tf.browser.fromPixels(modelCanvas).toInt().expandDims(0)));
    let data;
    try { data = await (Array.isArray(output) ? output[0] : output).data(); }
    finally { tf.dispose(output); }
    if (data.length !== 51) throw new Error('姿勢モデルの出力を読み取れませんでした。');
    return Array.from({ length: 17 }, (_, i) => {
      const px = (data[i * 3 + 1] * 192 - x) / w;
      const py = (data[i * 3] * 192 - y) / h;
      return { x: px, y: py, score: px >= 0 && px <= 1 && py >= 0 && py <= 1 ? data[i * 3 + 2] : 0 };
    });
  }
  function render() {
    if (!state.active) return;
    const w = canvas.width, h = canvas.height;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#090c15'; ctx.fillRect(0, 0, w, h);
    if ($('mirrorToggle').checked) { ctx.translate(w, 0); ctx.scale(-1, 1); }
    if (state.mode === 'overlay') ctx.drawImage(frame, 0, 0);
    const points = state.points;
    const visible = p => p && p.score >= state.threshold;
    if (points) {
      if ($('trailToggle').checked && state.trails.length > 1) {
        [9, 10].forEach((joint, hand) => {
          ctx.strokeStyle = hand ? '#f6ba75' : '#b59aff';
          ctx.lineWidth = Math.max(2, w / 260);
          for (let i = 1; i < state.trails.length; i++) {
            const a = state.trails[i - 1][joint], b = state.trails[i][joint];
            if (!visible(a) || !visible(b)) continue;
            ctx.globalAlpha = i / state.trails.length * .65;
            ctx.beginPath(); ctx.moveTo(a.x * w, a.y * h); ctx.lineTo(b.x * w, b.y * h); ctx.stroke();
          }
          ctx.globalAlpha = 1;
        });
      }
      ctx.strokeStyle = '#718bff'; ctx.lineWidth = Math.max(2, w / 320); ctx.lineCap = 'round';
      edges.forEach(([a, b]) => {
        if (!visible(points[a]) || !visible(points[b])) return;
        ctx.beginPath(); ctx.moveTo(points[a].x * w, points[a].y * h); ctx.lineTo(points[b].x * w, points[b].y * h); ctx.stroke();
      });
      points.forEach(p => {
        if (!visible(p)) return;
        ctx.beginPath(); ctx.arc(p.x * w, p.y * h, Math.max(3, w / 155), 0, Math.PI * 2);
        ctx.fillStyle = '#ffe36e'; ctx.fill();
        ctx.strokeStyle = '#272115'; ctx.lineWidth = Math.max(.7, w / 1000); ctx.stroke();
      });
      $('pointsCount').textContent = `${points.filter(visible).length} / 17点`;
    }
    ctx.restore();
  }
  function schedule(force = false) {
    if (!state.active) return;
    cancelAnimationFrame(state.animation);
    const ticket = state.ticket;
    state.animation = requestAnimationFrame(now => tick(now, ticket, force));
  }
  async function tick(now, ticket, force) {
    if (!state.active || ticket !== state.ticket) return;
    if (state.inFlight) { schedule(force); return; }
    if (!force && (video.paused || video.ended)) return;
    if (!force && now - state.lastStarted < 1000 / 15) { schedule(); return; }
    if (video.readyState < 2 || video.seeking) { schedule(force); return; }
    state.inFlight = true;
    state.lastStarted = now;
    try {
      const rect = sourceRect();
      frameCtx.drawImage(video, rect.x, rect.y, rect.w, rect.h, 0, 0, frame.width, frame.height);
      const started = performance.now();
      const points = await infer();
      if (!state.active || ticket !== state.ticket) return;
      const reset = state.lastVideoTime < 0 || video.currentTime < state.lastVideoTime || video.currentTime - state.lastVideoTime > .4;
      if (!reset && state.points) points.forEach((p, i) => {
        const prev = state.points[i];
        if (p.score > .25 && prev.score > .25) { p.x = prev.x * .35 + p.x * .65; p.y = prev.y * .35 + p.y * .65; }
      });
      if (reset) state.trails = [];
      state.points = points;
      state.lastVideoTime = video.currentTime;
      state.trails.push(points.map(p => ({ ...p })));
      if (state.trails.length > 18) state.trails.shift();
      $('inferenceTime').textContent = `${Math.round(performance.now() - started)} ms`;
      render(); updateTransport();
    } catch (error) {
      if (ticket === state.ticket) { closeSource(false); status('この端末で推定を続けられませんでした。ページを読み直すか、短い動画でお試しください。', true); }
      console.error('Pose inference failed', error);
    } finally {
      state.inFlight = false;
      if (state.active && ticket === state.ticket && !video.paused && !video.ended) schedule();
    }
  }

  function canRecord() { return typeof MediaRecorder !== 'undefined' && typeof canvas.captureStream === 'function'; }
  function mimeType() {
    return ['video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm','video/mp4'].find(type => MediaRecorder.isTypeSupported(type)) || '';
  }
  async function record() {
    if (state.recorder) { stopRecording(); return; }
    if (state.recordPending || !state.active || !canRecord()) return;
    const ticket = state.ticket;
    state.recordPending = true;
    $('recordButton').disabled = true;
    let capture;
    try {
      if (video.ended) video.currentTime = 0;
      if (video.paused) await video.play();
      if (ticket !== state.ticket || !state.active) return;
      capture = canvas.captureStream(20);
      const type = mimeType();
      const recorder = new MediaRecorder(capture, type ? { mimeType: type, videoBitsPerSecond: 2200000 } : undefined);
      const chunks = [];
      state.recorder = recorder; state.captureStream = capture;
      recorder.ondataavailable = event => { if (event.data.size) chunks.push(event.data); };
      recorder.onstop = () => {
        clearInterval(state.recordTimer); state.recordTimer = 0;
        capture.getTracks().forEach(track => track.stop());
        if (state.recorder === recorder) { state.recorder = null; state.captureStream = null; }
        $('recordButton').textContent = '録画を始める'; $('recordButton').classList.remove('recording');
        $('recordButton').disabled = !state.active || !canRecord();
        $('recordNote').textContent = '録画は最大30秒・無音です。'; $('timeline').disabled = false;
        if (!chunks.length) return;
        if (state.downloadUrl) URL.revokeObjectURL(state.downloadUrl);
        const blob = new Blob(chunks, { type: recorder.mimeType || type || 'video/webm' });
        state.downloadUrl = URL.createObjectURL(blob);
        $('recordDownload').href = state.downloadUrl;
        $('recordDownload').download = `pose-estimation-${Date.now()}.${blob.type.includes('mp4') ? 'mp4' : 'webm'}`;
        $('recordDownload').hidden = false;
      };
      recorder.onerror = () => { stopRecording(); status('録画を保存できませんでした。画像保存も利用できます。', true); };
      $('recordDownload').hidden = true;
      $('timeline').disabled = true;
      recorder.start(500);
      state.recordStarted = performance.now();
      $('recordButton').textContent = '■ 録画を止める'; $('recordButton').classList.add('recording');
      state.recordTimer = setInterval(() => {
        const elapsed = (performance.now() - state.recordStarted) / 1000;
        $('recordNote').textContent = `録画中 ${time(elapsed)} / 0:30（無音）`;
        if (elapsed >= 30) stopRecording();
      }, 250);
    } catch (_) {
      capture?.getTracks().forEach(track => track.stop());
      state.recorder = null;
      state.captureStream = null;
      $('timeline').disabled = false;
      status('このブラウザで録画を開始できませんでした。画像保存も利用できます。', true);
    } finally {
      state.recordPending = false;
      $('recordButton').disabled = !state.active || !canRecord() || state.recorder?.state === 'inactive';
    }
  }

  $('sampleButton').addEventListener('click', () => selectSource('sample'));
  $('videoFile').addEventListener('change', event => { const file = event.target.files?.[0]; event.target.value = ''; if (file) selectSource('file', file); });
  $('cameraButton').addEventListener('click', () => selectSource('camera'));
  $('stopButton').addEventListener('click', () => closeSource());
  $('playButton').addEventListener('click', async () => {
    try {
      if (video.paused || video.ended) { if (video.ended) video.currentTime = 0; await video.play(); }
      else video.pause();
    } catch (_) { status('再生できませんでした。別の動画でもお試しください。', true); }
  });
  $('timeline').addEventListener('input', event => {
    if (!state.active || !Number.isFinite(video.duration)) return;
    clearMotion(); video.currentTime = Number(event.target.value); updateTransport();
  });
  video.addEventListener('seeked', () => { if (state.active) { clearMotion(); schedule(true); } });
  video.addEventListener('play', () => { if (state.active) { schedule(true); updateTransport(); } });
  video.addEventListener('pause', updateTransport);
  video.addEventListener('ended', () => { updateTransport(); stopRecording(); });
  document.querySelectorAll('[name="viewMode"]').forEach(input => input.addEventListener('change', () => { state.mode = input.value; render(); }));
  $('mirrorToggle').addEventListener('change', render);
  $('trailToggle').addEventListener('change', () => { state.trails = []; render(); });
  $('threshold').addEventListener('input', event => { state.threshold = Number(event.target.value); $('thresholdValue').value = state.threshold.toFixed(2); render(); });
  $('recordButton').addEventListener('click', record);
  $('imageButton').addEventListener('click', () => {
    if (!state.active) return;
    canvas.toBlob(blob => {
      if (!blob) return;
      const url = URL.createObjectURL(blob), link = document.createElement('a');
      link.href = url; link.download = `pose-estimation-${Date.now()}.png`; link.click();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
    }, 'image/png');
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) return;
    if (state.kind === 'camera') closeSource();
    else { video.pause(); stopRecording(); }
  });
  window.addEventListener('pagehide', () => { closeSource(false); if (state.downloadUrl) URL.revokeObjectURL(state.downloadUrl); });
})();
