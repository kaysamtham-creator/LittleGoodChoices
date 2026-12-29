/* ============ audio.js - BGM loops, SFX, voice line sequences ============ */
const Sound = (() => {
  let muted = false;          // background music only
  let paused = false;         // story voice
  let current = null;         // audio element or utterance now speaking
  let stateListener = () => {};
  let lineListener = () => {};  // tells the page who is talking
  const notify = () => stateListener(!paused && lineIdx < lineQueue.length);
  let bgmEl = null, bgmFile = null, fadeTimer = null;
  let lineEls = [];           // currently queued voice lines
  let lineIdx = 0;            // position in current queue
  let gen = 0;                // invalidates old line handlers after stop/new playback
  let lineDelayTimer = null;   // pending delayed start of a line queue
  let lineQueue = [];
  let lineOnAllDone = null;
  let utterance = null;
  let sfxEls = [];            // active one-shot SFX, killed on page change
  let sfxTriggers = [];      // SFX timed to a specific line index in the current queue

  function makeAudio(src, loop) {
    const el = new Audio(src);
    el.loop = !!loop;
    el.preload = 'auto';
    return el;
  }

  // --- background music with crossfade ---
  function playBgm(src) {
    if (bgmFile === src && bgmEl) return;
    bgmFile = src;
    const old = bgmEl;
    const el = makeAudio(src, true);
    el.volume = 0;
    el.muted = muted;
    el.play().catch(() => {});
    bgmEl = el;
    clearTimeout(fadeTimer);
    // fade the new track in over ~1s so chapter changes don't thump
    const targetVol = 0.9;
    const fadeIn = setInterval(() => {
      if (el !== bgmEl) { clearInterval(fadeIn); return; }
      el.volume = Math.min(targetVol, el.volume + 0.09);
      if (el.volume >= targetVol) clearInterval(fadeIn);
    }, 100);
    if (old) {
      old.volume = 0.9;
      old.muted = muted;
      fadeTimer = setTimeout(() => old.pause(), 1200);
      // fade old out quickly
      let oldRef = old;
      const iv = setInterval(() => {
        oldRef.volume = Math.max(0, oldRef.volume - 0.15);
        if (oldRef.volume <= 0 || oldRef === bgmEl) clearInterval(iv);
      }, 120);
    }
  }
  // Browsers can block sound until the page is first touched.
  // If the music was blocked, start it on the first click, tap or key press.
  function wakeBgm() {
    if (bgmEl && bgmEl.paused) bgmEl.play().catch(() => {});
  }
  ['pointerdown', 'click', 'touchend', 'keydown'].forEach(type =>
    document.addEventListener(type, wakeBgm, true));

  function stopBgm() {
    if (bgmEl) { bgmEl.pause(); bgmEl = null; bgmFile = null; }
  }

  // --- one-shot SFX (tracked so navigation can kill leftovers) ---
  function sfx(files, vol = 1) {
    const list = Array.isArray(files) ? files : [files];
    list.forEach((f, i) => {
      const el = makeAudio(f, false);
      el.volume = vol;
      el.currentTime = 0;
      sfxEls.push(el);
      const drop = () => { sfxEls = sfxEls.filter(x => x !== el); };
      el.onended = drop;
      el.onerror = drop;
      setTimeout(() => { el.play().catch(drop); }, i * 60);
    });
  }
  function stopSfx() {
    sfxEls.forEach(el => { el.pause(); el.src = ''; });
    sfxEls = [];
  }

  // --- sequential voice lines ---
  function stopLines() {
    if (utterance && 'speechSynthesis' in window) speechSynthesis.cancel();
    utterance = null;
    lineEls.forEach(el => { el.pause(); el.src = ''; });
    gen++;
    if (lineDelayTimer) { clearTimeout(lineDelayTimer); lineDelayTimer = null; }
    lineEls = []; lineQueue = []; lineOnAllDone = null;
    sfxTriggers = [];
    paused = false; current = null; lineIdx = 0;
    lineListener({ end: true });
    notify();
  }
  function playLines(files, onAllDone, startAt = 0, delayMs = 0, triggers) {
    stopLines();
    lineQueue = files;
    sfxTriggers = Array.isArray(triggers) ? triggers : [];
    lineIdx = Math.min(startAt, files.length);
    lineOnAllDone = onAllDone || null;
    lineListener({ queue: files.map(f => f.id) });
    notify();
    if (delayMs > 0) lineDelayTimer = setTimeout(() => { lineDelayTimer = null; step(); }, delayMs);
    else step();
  }
  function step() {
    if (paused) return;
    current = null;
    if (lineIdx >= lineQueue.length) {
      lineListener({ end: true });
      notify();
      if (lineOnAllDone) { const cb = lineOnAllDone; lineOnAllDone = null; cb(); }
      return;
    }
    const item = lineQueue[lineIdx];
    lineListener({ id: item.id });
    // fire SFX timed to this line (e.g. footprints when Leo says 'footprints')
    sfxTriggers = sfxTriggers.filter(t => {
      if (t.at === lineIdx) { sfx(t.files); return false; }
      return true;
    });
    if (typeof item === 'object') {
      const g = gen, i = lineIdx;
      const advance = () => {
        if (g !== gen || lineIdx !== i) return;
        utterance = null;
        lineIdx++;
        step();
      };
      if (RECORDINGS[item.id]) {
        const el = makeAudio(RECORDINGS[item.id], false);
        lineEls.push(el);
        current = el;
        el.onended = advance;
        el.onerror = advance;
        el.play().catch(advance);
      } else if ('speechSynthesis' in window) {
        const u = new SpeechSynthesisUtterance(item.line);
        const settings = {
          Narrator:[0,1], Mia:[1,1.18], Leo:[2,0.95], Pip:[3,1.35],
          Mayor:[4,0.85], 'Wise Owl':[5,0.8], Lumi:[6,1.08]
        };
        const [index,pitch] = settings[item.speaker] || settings.Narrator;
        const voices = speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang));
        const british = voices.filter(v => /^en[-_]GB/i.test(v.lang));
        const pool = british.length ? british : voices;
        if (pool.length) u.voice = pool[index % pool.length];
        u.lang = 'en-GB';
        u.pitch = pitch;
        u.rate = 0.95;
        u.onend = advance;
        u.onerror = advance;
        utterance = u;
        current = u;
        speechSynthesis.resume();
        speechSynthesis.speak(u);
      } else advance();
      return;
    }
    const el = makeAudio(item, false);
    el.volume = 1;
    lineEls.push(el);
    current = el;
    const i = lineIdx;
    let finished = false;
    const g = gen;
    const advance = () => { // idempotent + generation-guarded: each line advances once
      if (finished || g !== gen) return; finished = true;
      lineEls = lineEls.filter(x => x !== el);
      lineIdx = i + 1;
      step();
    };
    el.onended = advance;
    el.onerror = advance; // skip broken files instead of stalling the sequence
    el.play().catch(advance);
  }
  function linesRemaining() { return Math.max(0, lineQueue.length - lineIdx); }
  // Which line is being read, and how far through it is (0 to 1).
  function progress() {
    const item = lineQueue[lineIdx];
    if (!item || !current) return null;
    const t = current.duration > 0 ? current.currentTime / current.duration : 0;
    return { id: item.id, t, playing: !paused && (current.currentTime === undefined || current.currentTime > 0) };
  }
  function hasLines() { return lineIdx < lineQueue.length; }

  // --- pause / resume the story voice ---
  function toggle() {
    if (!hasLines()) return false;
    paused = !paused;
    if (paused) {
      if (current && current.pause) current.pause();
      else if (current && 'speechSynthesis' in window) speechSynthesis.pause();
    } else if (current && current.play) current.play().catch(() => {});
    else if (current && 'speechSynthesis' in window) speechSynthesis.resume();
    else if (!lineDelayTimer) step();
    notify();
    return true;
  }
  function onState(fn) { stateListener = fn; }
  function onLine(fn) { lineListener = fn; }

  // --- mute background music only ---
  function setMuted(m) {
    muted = m;
    if (bgmEl) {
      bgmEl.muted = m;
      if (!m) bgmEl.play().catch(() => {});
    }
  }
  function isMuted() { return muted; }
  // stopSfx is exposed for navigation:
  return { playBgm, stopBgm, sfx, stopSfx, playLines, stopLines, toggle, onState, onLine, setMuted, isMuted, hasLines, linesRemaining, progress };
})();

