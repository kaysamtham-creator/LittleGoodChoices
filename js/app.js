/* ============ app.js - screens, state, interactions ============ */
const App = {
  page: 0, chapter: 0,
  values: new Set(),
  autoRead: true,
  finished: new Set(),
  PAGE_LAST: {1:3, 2:6, 3:9, 4:11, 5:14, 6:16},
  PAGE_FIRST: {1:1, 2:4, 3:7, 4:10, 5:12, 6:15},
};
function loadValues() {
  try { (JSON.parse(localStorage.getItem('lgc_values') || '[]')).forEach(v => App.values.add(v)); } catch (e) {}
  renderStarsUI();
}
function saveValues() { try { localStorage.setItem('lgc_values', JSON.stringify([...App.values])); } catch (e) {} }

const $ = id => document.getElementById(id);
// narrator voice cues (queued with lines so they never talk over each other)
const PRAISE = UV('UI_16_VOICE_Narrator_Great_Job.mp3');
const RETRY = UV('UI_15_VOICE_Narrator_Try_Again.mp3');
const START_CUE = UV('UI_14_VOICE_Narrator_Tap_Start.mp3');
 let ttsGen = 0;
 function stopTTS() { ttsGen++; try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) {} }
function show(screen) {
stopTTS(); // stop any browser TTS moral before switching screens
  ['cover','story','question','moral','finale'].forEach(s => $('screen-' + s).classList.toggle('hidden', s !== screen));
  window.scrollTo(0, 0);
}
function renderDots(el, chapter) {
  el.innerHTML = '';
  for (let i = 1; i <= 6; i++) {
    const d = document.createElement('span');
    d.className = 'cdot' + (i < chapter ? ' done' : i === chapter ? ' now' : '');
    el.appendChild(d);
  }
}
function awardValue(key) {
  if (!key || App.values.has(key)) return;
  App.values.add(key);
  saveValues();
  renderStarsUI();
  toast(VALUES[key].icon + ' ' + VALUES[key].name + ' star earned! ' + VALUES[key].tip);
}
function renderStarsUI() {
  $('stars-count').textContent = App.values.size;
  const grid = $('stars-grid');
  if (grid) {
    grid.innerHTML = '';
    for (const k in VALUES) {
      const b = document.createElement('div');
      b.className = 'vbadge' + (App.values.has(k) ? ' earned' : '');
      b.innerHTML = '<span class="vic">' + VALUES[k].icon + '</span><b>' + VALUES[k].name + '</b>';
      grid.appendChild(b);
    }
  }
}
let toastTimer = null;
function toast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.add('hidden'), 3500);
}

/* ---------- cover ---------- */
function showCover() {
  App.page = 0; App.chapter = 1;
  show('cover');
  Sound.stopSfx();
  Sound.stopLines();
  Sound.playBgm(COVER_BGM);
}
function startReading() {
  Sound.sfx(UI('UI_01_SFX_Button_Click_Primary.mp3'));
  goToPage(1, false, [START_CUE]); // 'let's start' cue plays before the title narration
}

/* ---------- story pages ---------- */
function goToPage(n, fromBack, prefix) {
  const p = PAGE(n);
  App.page = n;
  App.chapter = p.chapter;
  Sound.stopLines();
  Sound.stopSfx(); // kill any SFX / voice cue left over from the previous page
  Sound.playBgm(CHAPTERS[p.chapter - 1].bgm);
  if (p.kind === 'story') renderStoryPage(p, fromBack, prefix);
  else renderQuestionPage(p, fromBack, prefix);
}
function renderStoryPage(p, fromBack, prefix) {
  show('story');
  const ch = CHAPTERS[p.chapter - 1];
  $('story-title').textContent = p.title;
  $('story-desc').textContent = ch.desc;
  $('chapter-label').textContent = 'Chapter ' + p.chapter + ' of 6';
  renderDots($('chapter-dots'), p.chapter);
  $('story-img').src = p.img;
  $('story-text').textContent = p.text;
  updateStoryNav();
  // sfxLine pages: page SFX is synced to a narrator line, not the page turn
  const sfxAtLine = p.sfxLine != null ? (prefix || []).length + p.sfxLine : null;
  if (p.sfx && sfxAtLine == null) Sound.sfx(p.sfx);
  else if (!p.sfx) Sound.sfx(fromBack ? UI('UI_04_SFX_Page_Turn_Back.mp3') : UI('UI_03_SFX_Page_Turn_Next.mp3'));
  const lines = (prefix || []).concat(p.lines || []);
  if (App.autoRead && lines.length) {
    if (sfxAtLine != null) Sound.playLines(lines, null, 0, 300, [{at: sfxAtLine, files: p.sfx}]); // SFX rings as the narrator reaches that line
    else Sound.playLines(lines, null, 0, p.sfx ? 900 : 300); // let the page SFX ring first
  }
}
function updateStoryNav() {
  $('btn-story-back').disabled = false;
  const last = App.page === App.PAGE_LAST[App.chapter];
  $('btn-story-next').textContent = last ? 'What did we learn? →' : 'Next →';
}

/* ---------- question pages ---------- */
function renderQuestionPage(p, fromBack, prefix) {
  show('question');
  const ch = CHAPTERS[p.chapter - 1];
  $('q-title').textContent = p.title;
  $('q-desc').textContent = ch.desc;
  $('q-chapter-label').textContent = 'Chapter ' + p.chapter + ' of 6';
  renderDots($('q-chapter-dots'), p.chapter);
  $('q-img').src = p.img;
  $('q-question').textContent = p.question;
  const cont = $('btn-q-continue');
  cont.disabled = true;
  cont.textContent = 'Pick one first';
  const body = $('q-body');
  body.innerHTML = '';
  if (p.kind === 'question' || p.kind === 'branch') buildChoiceUI(p, body, cont);
  else if (p.kind === 'spot') buildSpotUI(p, body, cont);
  else if (p.kind === 'puzzle') buildPuzzleUI(p, body, cont);
  Sound.sfx(fromBack ? UI('UI_04_SFX_Page_Turn_Back.mp3') : UI('UI_06_SFX_Question_Card_Open.mp3'));
  const intro = (prefix || []).concat(p.intro || []);
  if (App.autoRead && intro.length) Sound.playLines(intro, null, 0, 500); // let the card-open SFX ring first
}
function buildChoiceUI(p, body, cont) {
  const list = document.createElement('div');
  list.className = 'opt-list';
  p.options.forEach(o => {
    const b = document.createElement('button');
    b.className = 'opt ' + o.letter.toLowerCase();
    b.dataset.letter = o.letter;
    b.innerHTML = '<span class="letter">' + o.letter + '</span><span>' + o.label + '</span>';
    b.addEventListener('click', () => onChoice(p, o, b, list, cont));
    list.appendChild(b);
  });
  body.appendChild(list);
}
function contLabel(p) { return p.n === App.PAGE_LAST[p.chapter] ? 'What did we learn? →' : 'Continue →'; }

function onChoice(p, o, btn, list, cont) {
  if (btn.classList.contains('disabled')) return;
  Sound.sfx(UI('UI_07_SFX_Answer_Option_Tap.mp3'));
  if (o.correct || o.branch) {
    list.querySelectorAll('.opt').forEach(x => { if (x !== btn) x.classList.add('dimmed'); });
    btn.classList.add('chosen');
    list.querySelectorAll('.opt').forEach(x => x.classList.add('disabled'));
    const sfxList = [].concat(p.sfx || [], o.sfx || []);
    if (sfxList.length) Sound.sfx(sfxList);
    if (o.correct) Sound.sfx(UI('UI_08_SFX_Quiz_Correct_Chime.mp3'));
    // moral praise cue lives only on the pink screen - here we play just the story's value lines
    Sound.playLines(o.lines || []);
    if (o.value) awardValue(o.value);
    cont.disabled = false;
    cont.textContent = contLabel(p);
    App.finished.add(p.n);
  } else {
    btn.classList.add('disabled');
    Sound.sfx(UI('UI_09_SFX_Quiz_Wrong_Boing.mp3'));
    Sound.playLines((o.lines || []).concat([RETRY])); // hint queues, then the gentle 'try again' cue
    toast("Good try! Take another look at the choices.");
    setTimeout(() => {
      list.querySelectorAll('.opt').forEach(x => x.classList.remove('disabled'));
      btn.classList.remove('disabled');
    }, 400);
  }
}
function buildSpotUI(p, body, cont) {
  const wrap = document.createElement('div');
  const list = document.createElement('div');
  list.className = 'tile-list';
  const found = new Set();
  p.spot.items.forEach(item => {
    const t = document.createElement('button');
    t.className = 'tile';
    t.innerHTML = item.label + ' <span class="tick">✅</span>';
    t.addEventListener('click', () => {
      if (found.has(item.id)) return;
      found.add(item.id);
      t.classList.add('found');
      t.disabled = true;
      Sound.sfx(p.spot.findSfx);
      if (found.size === p.spot.items.length) {
        Sound.sfx(p.spot.doneSfx);
        Sound.playLines(p.spot.doneLines || [], null, 0, 800); // value lines only
        awardValue(p.spot.value);
        cont.disabled = false;
        cont.textContent = contLabel(p);
        App.finished.add(p.n);
      }
    });
    list.appendChild(t);
  });
  body.appendChild(list);
}
function buildPuzzleUI(p, body, cont) {
  const wrap = document.createElement('div');
  wrap.className = 'puzzle';
  const seq = document.createElement('div');
  seq.className = 'seq-row';
  p.puzzle.seq.forEach(c => {
    const chip = document.createElement('span');
    chip.className = 'seq-chip ' + c;
    chip.textContent = c.toUpperCase();
    seq.appendChild(chip);
  });
  const q = document.createElement('span');
  q.className = 'seq-chip q';
  q.textContent = '?';
  seq.appendChild(q);
  wrap.appendChild(seq);
  const pal = document.createElement('div');
  pal.className = 'pal';
  p.palette.forEach(c => {
    const b = document.createElement('button');
    b.className = 'pal-btn ' + c;
    b.textContent = c.toUpperCase();
    b.addEventListener('click', () => {
      Sound.sfx(p.puzzle.tapSfx);
      if (c === p.puzzle.answer) {
        Sound.sfx(p.puzzle.winSfx);
        Sound.playLines(p.puzzle.winLines || [], null, 0, 800); // value lines only
        awardValue(p.puzzle.value);
        q.textContent = 'RED';
        q.classList.remove('q');
        q.classList.add('red');
        pal.querySelectorAll('.pal-btn').forEach(x => x.disabled = true);
        cont.disabled = false;
        cont.textContent = contLabel(p);
        App.finished.add(p.n);
      } else {
        Sound.sfx(UI('UI_09_SFX_Quiz_Wrong_Boing.mp3'));
        Sound.playLines([RETRY]); // clean: stops any tail of the intro lines, then cues retry
        b.classList.add('shake');
        setTimeout(() => b.classList.remove('shake'), 450);
      }
    });
    pal.appendChild(b);
  });
  wrap.appendChild(pal);
  body.appendChild(wrap);
}


/* ---------- moral screens ---------- */
function showMoral(chapter) {
  const ch = CHAPTERS[chapter - 1];
  const lastPage = PAGE(App.PAGE_LAST[chapter]);
  show('moral');
  $('moral-img').src = lastPage.img;
 // some chapters intentionally have no on-screen moral text - hide the box, the voice still speaks
 if (ch.moral) { $('moral-text').textContent = '"' + ch.moral + '"'; $('moral-text').style.display = ''; }
 else { $('moral-text').textContent = ''; $('moral-text').style.display = 'none'; }
  $('btn-moral-next').textContent = chapter < 6 ? 'Keep reading →' : 'See my certificate →';
  Sound.playBgm(ch.bgm);
  Sound.stopLines();
  Sound.stopSfx();
  Sound.sfx(UI('UI_03_SFX_Page_Turn_Next.mp3'));
  // praise cue, then the chapter's moral voice - only on this pink screen, never earlier
  const moral = MORAL_LINES[chapter] || [];
  if (App.autoRead && moral.length) Sound.playLines([PRAISE].concat(moral), null, 0, 600);
  else Sound.sfx(PRAISE);
  // fallback: chapter 4 has no recorded moral voice - read the moral text with browser TTS
  if (moral.length === 0 && ch.moral && App.autoRead && !Sound.isMuted() && 'speechSynthesis' in window) {
    setTimeout(() => {
      if (ttsGen !== genAtSchedule) return;
      try {
        const u = new SpeechSynthesisUtterance(ch.moral);
        u.rate = 0.95; u.pitch = 1.05; u.lang = 'en-US';
        speechSynthesis.cancel();
        speechSynthesis.speak(u);
      } catch (e) {}
    }, 1800); // let the praise cue ring first, then the moral
    var genAtSchedule = ttsGen; // token: if navigation happens within the delay, skip
  }
}

/* ---------- finale ---------- */
function showFinale() {
  show('finale');
  Sound.stopLines();
  Sound.stopSfx();
  Sound.sfx(UI('UI_03_SFX_Page_Turn_Next.mp3'));
  Sound.playBgm(COVER_BGM);
  const stars = $('cert-stars');
  stars.innerHTML = '';
  for (const k in VALUES) {
    const s = document.createElement('span');
    s.className = 'cs' + (App.values.has(k) ? '' : ' locked');
    s.title = VALUES[k].name;
    s.textContent = VALUES[k].icon;
    stars.appendChild(s);
  }
  $('cert-quote').textContent = '"A beautiful world is not created by colours alone, but by kindness, teamwork and caring hearts."';
  confetti();
}
function confetti() {
  const layer = $('confetti-layer');
  layer.innerHTML = '';
  const colors = ['#ff5d5d','#ff9f43','#ffd93d','#4ecb71','#4d96ff','#b07ce8'];
  for (let i = 0; i < 80; i++) {
    const c = document.createElement('div');
    c.className = 'confetto';
    c.style.left = Math.random() * 100 + 'vw';
    c.style.background = colors[i % colors.length];
    c.style.animationDuration = (2.5 + Math.random() * 2.5) + 's';
    c.style.animationDelay = (Math.random() * 1.2) + 's';
    layer.appendChild(c);
  }
  setTimeout(() => { layer.innerHTML = ''; }, 6000);
}

/* ---------- header controls ---------- */
function bindUI() {
  // cover
  $('btn-start').addEventListener('click', startReading);
  // story screen
  $('btn-readto').addEventListener('click', () => {
    const p = PAGE(App.page);
    if (!p.lines) return;
    if (Sound.hasLines()) { Sound.stopLines(); Sound.sfx(UI('UI_13_SFX_Modal_Close.mp3')); }
    else { Sound.sfx(UI('UI_05_SFX_Speech_Bubble_Pop.mp3')); Sound.playLines(p.lines, null, 0, 0, p.sfxLine != null ? [{at: p.sfxLine, files: p.sfx}] : null); }
  });
  $('btn-story-back').addEventListener('click', () => {
    if (App.page > 1) goToPage(App.page - 1, true); // page SFX plays inside the renderer
    else showCover();
  });
  $('btn-story-next').addEventListener('click', () => {
    if (App.page === App.PAGE_LAST[App.chapter]) showMoral(App.chapter);
    else goToPage(App.page + 1);
  });
  // question screen
  $('btn-q-readto').addEventListener('click', () => {
    const p = PAGE(App.page);
    if (!p.intro) return;
    if (Sound.hasLines()) { Sound.stopLines(); Sound.sfx(UI('UI_13_SFX_Modal_Close.mp3')); }
    else { Sound.sfx(UI('UI_05_SFX_Speech_Bubble_Pop.mp3')); Sound.playLines(p.intro); }
  });
  $('btn-q-back').addEventListener('click', () => {
    if (App.page > 1) goToPage(App.page - 1, true);
    else showCover();
  });
  $('btn-q-continue').addEventListener('click', () => {
    if (App.page === App.PAGE_LAST[App.chapter]) showMoral(App.chapter);
    else goToPage(App.page + 1);
  });
  // moral screen
  $('btn-moral-back').addEventListener('click', () => {
    goToPage(PAGE(App.PAGE_LAST[App.chapter]).n, true);
  });
  $('btn-moral-next').addEventListener('click', () => {
    if (App.chapter < 6) goToPage(App.PAGE_FIRST[App.chapter + 1]);
    else showFinale();
  });
  // finale
  $('btn-replay').addEventListener('click', () => { goToPage(1); Sound.sfx(UI('UI_01_SFX_Button_Click_Primary.mp3')); });
  $('btn-home').addEventListener('click', () => { showCover(); Sound.sfx(UI('UI_01_SFX_Button_Click_Primary.mp3')); });
  // header
  $('btn-mute').addEventListener('click', () => {
    const nowMuted = !Sound.isMuted();
    Sound.setMuted(nowMuted);
    if (nowMuted) Sound.sfx(UI('UI_12_SFX_Sound_Mute_Off.mp3')); else Sound.sfx(UI('UI_11_SFX_Sound_Unmute_On.mp3'));
    $('btn-mute').textContent = nowMuted ? '🔇' : '🔊';
    $('btn-mute').classList.toggle('off', nowMuted);
  });
  $('btn-autoread').addEventListener('click', () => {
    App.autoRead = !App.autoRead;
    $('btn-autoread').textContent = App.autoRead ? '🎙️ on' : '🎙️ off';
    $('btn-autoread').classList.toggle('off', !App.autoRead);
    Sound.sfx(UI('UI_01_SFX_Button_Click_Primary.mp3'));
  });
  $('btn-howto').addEventListener('click', () => { $('modal-howto').classList.remove('hidden'); Sound.sfx(UI('UI_01_SFX_Button_Click_Primary.mp3')); });
  $('btn-stars').addEventListener('click', () => { renderStarsUI(); $('modal-stars').classList.remove('hidden'); Sound.sfx(UI('UI_01_SFX_Button_Click_Primary.mp3')); });
  document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => {
    $(b.dataset.close).classList.add('hidden');
    Sound.sfx(UI('UI_13_SFX_Modal_Close.mp3'));
  }));
  document.querySelectorAll('.modal').forEach(m => m.addEventListener('click', e => {
    if (e.target === m) { m.classList.add('hidden'); Sound.sfx(UI('UI_13_SFX_Modal_Close.mp3')); }
  }));
  // keyboard
  document.addEventListener('keydown', e => {
    const storyShown = !$('screen-story').classList.contains('hidden');
    const qShown = !$('screen-question').classList.contains('hidden');
    if (!storyShown && !qShown) return;
    if (!$('modal-howto').classList.contains('hidden') || !$('modal-stars').classList.contains('hidden')) return;
    if (e.key === 'ArrowRight') {
      if (storyShown) $('btn-story-next').click();
      if (qShown && !$('btn-q-continue').disabled) $('btn-q-continue').click();
    }
    if (e.key === 'ArrowLeft') {
      if (storyShown) $('btn-story-back').click();
      if (qShown) $('btn-q-back').click();
    }
  });
}

bindUI();
loadValues();
showCover();
