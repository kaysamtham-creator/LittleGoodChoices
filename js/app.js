/* Screen navigation, story playback and quiz interactions. */
const App = {
  page:0, chapter:1, autoRead:true, values:new Set(), answered:false,
  PAGE_FIRST:{1:1,2:4,3:7,4:10,5:12,6:15},
  PAGE_LAST:{1:3,2:6,3:9,4:11,5:14,6:16}
};
const $ = id => document.getElementById(id);
const voice = ids => ids.map(LINE);
const clickSound = () => Sound.sfx('assets/audio/Global_UI_Controls/02_Sound_Effects/UI_01_SFX_Button_Click_Primary.mp3');
const ui = name => 'assets/audio/Global_UI_Controls/02_Sound_Effects/' + name;
let toastTimer;
function toast(text) {
  $('toast').textContent = text;
  $('toast').classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('toast').classList.add('hidden'), 3500);
}
function show(screen) {
  ['cover','story','question','moral','finale'].forEach(s => $('screen-'+s).classList.toggle('hidden',s!==screen));
  window.scrollTo(0,0);
}
function play(ids, delay=0, triggers=null, manual=false) {
  if (App.autoRead || manual) Sound.playLines(voice(ids),null,0,delay,triggers);
}
function putLines(el,ids) {
  el.replaceChildren();
  ids.forEach(id => {
    const line = LINE(id);
    const row = document.createElement('span');
    row.className = 'script-line';
    const speaker = document.createElement('strong');
    speaker.textContent = line.speaker + ': ';
    row.append(speaker,document.createTextNode(line.line));
    el.append(row);
  });
}
function dots(el,chapter) {
  el.replaceChildren();
  for(let i=1;i<=6;i++) {
    const d=document.createElement('span');
    d.className='cdot'+(i<chapter?' done':i===chapter?' now':'');
    el.append(d);
  }
}
function stars() {
  $('stars-count').textContent=App.values.size;
  const grid=$('stars-grid');
  grid.replaceChildren();
  Object.entries(VALUES).forEach(([key,v])=>{
    const el=document.createElement('div');
    el.className='vbadge'+(App.values.has(key)?' earned':'');
    const icon=document.createElement('span'); icon.className='vic'; icon.textContent=v.icon;
    const label=document.createElement('b'); label.textContent=v.name;
    el.append(icon,label); grid.append(el);
  });
}
function award(key) {
  if (!key || App.values.has(key)) return;
  App.values.add(key);
  try { localStorage.setItem('lgc_values',JSON.stringify([...App.values])); } catch(e) {}
  stars();
  toast(VALUES[key].icon+' '+VALUES[key].name+' star earned!');
}
function showCover() {
  App.page=0; App.chapter=1;
  Sound.stopLines(); Sound.stopSfx(); Sound.playBgm(COVER_BGM);
  show('cover');
}
function goToPage(n,back=false,prefix=[]) {
  const p=PAGE(n);
  if(!p) return;
  App.page=n; App.chapter=p.chapter; App.answered=false;
  Sound.stopLines(); Sound.stopSfx(); Sound.playBgm(CHAPTERS[p.chapter-1].bgm);
  clearTargets();
  if(p.kind==='story') renderStory(p,prefix);
  else renderQuestion(p,prefix);
  if(back) Sound.sfx(ui('UI_04_SFX_Page_Turn_Back.mp3'));
}
function heading(p,question) {
  const ch=CHAPTERS[p.chapter-1];
  $(question?'q-title':'story-title').textContent=ch.title;
  $(question?'q-desc':'story-desc').textContent='Page '+p.n+' of 16';
  $(question?'q-chapter-label':'chapter-label').textContent='Plot '+p.chapter+' of 6';
  dots($(question?'q-chapter-dots':'chapter-dots'),p.chapter);
}
function renderStory(p,prefix) {
  show('story'); heading(p,false);
  $('story-img').src=p.img;
  const ids=p.story.concat(p.lesson);
  putLines($('story-text'),ids);
  $('btn-story-next').textContent=p.n===App.PAGE_LAST[p.chapter]?'What did we learn? →':'Next →';
  if(p.sfx && p.sfxLine==null) Sound.sfx(p.sfx);
  else if(!p.sfx) Sound.sfx(ui('UI_03_SFX_Page_Turn_Next.mp3'));
  const triggers=p.sfxLine!=null?[{at:prefix.length+p.sfxLine,files:p.sfx}]:null;
  play(prefix.concat(ids),250,triggers);
}
function renderQuestion(p,prefix) {
  show('question'); heading(p,true);
  $('q-img').src=p.img;
  putLines($('q-context'),p.story);
  $('q-question').textContent=LINE(p.quiz.q).line;
  $('q-feedback').replaceChildren();
  $('q-lesson').replaceChildren();
  if(p.lesson.length) putLines($('q-lesson'),p.lesson);
  $('q-lesson').classList.toggle('hidden',p.n===11);
  const body=$('q-body'); body.replaceChildren();
  const cont=$('btn-q-continue');
  cont.disabled=true; cont.textContent='Pick one first';
  if(p.kind==='spot') buildSpot(p,body);
  else if(p.kind==='puzzle') buildPuzzle(p,body);
  else buildChoices(p,body);
  Sound.sfx(ui('UI_06_SFX_Question_Card_Open.mp3'));
  if(p.sfx) Sound.sfx(p.sfx);
  play(prefix.concat(p.story,[p.quiz.q]),450);
}
function feedback(ids,playIds=ids) {
  putLines($('q-feedback'),ids);
  play(playIds);
}
function wrong(p) {
  Sound.sfx(ui('UI_09_SFX_Quiz_Wrong_Boing.mp3'));
  feedback([p.quiz.wrong || 2]);
}
function finishQuestion(p,branchIndex=null) {
  if(App.answered) return;
  App.answered=true;
  const q=p.quiz;
  App.branchIndex=branchIndex;
  if(q.branches) feedback([q.branches[branchIndex]]);
  else {
    Sound.sfx(ui('UI_08_SFX_Quiz_Correct_Chime.mp3'));
    const ids=[3].concat(q.success || []);
    feedback(ids,ids.concat(p.n===11?p.lesson:[]));
  }
  if(p.optionSfx?.length) Sound.sfx(p.optionSfx);
  if(p.kind==='spot') Sound.sfx(p.spot.doneSfx);
  if(p.kind==='puzzle') Sound.sfx(p.puzzle.winSfx);
  if(p.n===16) Sound.sfx('assets/audio/Plot_6_The_Happy_Ending/02_Sound_Effects/Page16_01_SFX_Celebration_Poppers_Fanfare.mp3');
  if(p.n===11) $('q-lesson').classList.remove('hidden');
  award(q.value);
  const cont=$('btn-q-continue');
  cont.disabled=false;
  cont.textContent=p.n===App.PAGE_LAST[p.chapter]?'What did we learn? →':'Continue →';
  document.querySelectorAll('#q-body button, .garden-target').forEach(b=>b.disabled=true);
}
function buildChoices(p,body) {
  const list=document.createElement('div'); list.className='opt-list';
  p.quiz.labels.forEach((label,i)=>{
    const letter=String.fromCharCode(65+i);
    const b=document.createElement('button'); b.className='opt '+letter.toLowerCase();
    b.dataset.letter=letter;
    const badge=document.createElement('span'); badge.className='letter'; badge.textContent=letter;
    const text=document.createElement('span'); text.textContent=label;
    b.append(badge,text);
    b.addEventListener('click',()=>{
      if(App.answered) return;
      Sound.sfx(ui('UI_07_SFX_Answer_Option_Tap.mp3'));
      if(p.quiz.branches || letter===(p.quiz.correct||'A')) {
        list.querySelectorAll('button').forEach(x=>{ if(x!==b) x.classList.add('dimmed'); });
        b.classList.add('chosen');
        finishQuestion(p,i);
      } else wrong(p);
    });
    list.append(b);
  });
  body.append(list);
}
function clearTargets() {
  document.querySelectorAll('.garden-target').forEach(el=>el.remove());
  $('q-img').parentElement.onclick=null;
}
function buildSpot(p,body) {
  const box=$('q-img').parentElement;
  const found=new Set();
  box.onclick=()=>{if(!App.answered) wrong(p);};
  p.spot.targets.forEach((target,i)=>{
    const b=document.createElement('button');
    b.className='garden-target';
    b.style.left=target.x+'%'; b.style.top=target.y+'%';
    b.setAttribute('aria-label','Garden rubbish '+(i+1));
    b.addEventListener('click',e=>{
      e.stopPropagation();
      if(found.has(i)||App.answered) return;
      found.add(i); b.classList.add('found'); b.disabled=true;
      Sound.sfx(p.spot.findSfx);
      if(found.size===p.spot.targets.length) finishQuestion(p);
    });
    box.append(b);
  });
}
function buildPuzzle(p,body) {
  const wrap=document.createElement('div'); wrap.className='puzzle';
  const seq=document.createElement('div'); seq.className='seq-row';
  p.puzzle.seq.concat('?').forEach(c=>{
    const chip=document.createElement('span');
    chip.className='seq-chip '+(c==='?'?'q':c);
    chip.textContent=c==='?'?'?':c.toUpperCase(); seq.append(chip);
  });
  const pal=document.createElement('div'); pal.className='pal';
  p.puzzle.palette.forEach(c=>{
    const b=document.createElement('button'); b.className='pal-btn '+c; b.textContent=c.toUpperCase();
    b.addEventListener('click',()=>{
      if(App.answered) return;
      Sound.sfx(p.puzzle.tapSfx);
      if(c===p.puzzle.answer) {
        const last=seq.lastChild; last.textContent='RED'; last.className='seq-chip red';
        finishQuestion(p);
      } else {
        wrong(p); b.classList.add('shake');
        setTimeout(()=>b.classList.remove('shake'),450);
      }
    });
    pal.append(b);
  });
  wrap.append(seq,pal); body.append(wrap);
}
function showMoral(chapter) {
  const ids=PAGES.filter(p=>p.chapter===chapter).flatMap(p=>p.lesson);
  if(chapter===6) ids.push(60);
  show('moral');
  $('moral-img').src=PAGE(App.PAGE_LAST[chapter]).img;
  $('moral-text').textContent=ids.map(id=>LINE(id).line).join('\n');
  $('btn-moral-next').textContent=chapter<6?'Keep reading →':'See my certificate →';
  Sound.stopLines(); Sound.stopSfx(); Sound.sfx(ui('UI_03_SFX_Page_Turn_Next.mp3'));
  play(ids,400);
}
function showFinale() {
  show('finale'); Sound.stopLines(); Sound.stopSfx(); Sound.playBgm(COVER_BGM);
  $('cert-stars').replaceChildren();
  Object.entries(VALUES).forEach(([key,v])=>{
    const s=document.createElement('span'); s.className='cs'+(App.values.has(key)?'':' locked');
    s.title=v.name; s.textContent=v.icon; $('cert-stars').append(s);
  });
  $('cert-quote').textContent=LINE(60).line;
  confetti();
}
function confetti() {
  const layer=$('confetti-layer'); layer.replaceChildren();
  const colors=['#ff5d5d','#ff9f43','#ffd93d','#4ecb71','#4d96ff','#b07ce8'];
  for(let i=0;i<80;i++) {
    const c=document.createElement('div'); c.className='confetto';
    c.style.left=Math.random()*100+'vw'; c.style.background=colors[i%colors.length];
    c.style.animationDuration=2.5+Math.random()*2.5+'s'; c.style.animationDelay=Math.random()*1.2+'s';
    layer.append(c);
  }
  setTimeout(()=>layer.replaceChildren(),6000);
}
function currentRead() {
  const p=PAGE(App.page);
  if(!p) return;
  if(Sound.hasLines()) { Sound.stopLines(); return; }
  const ids=p.kind==='story'?p.story.concat(p.lesson):p.story.concat([p.quiz.q]);
  if(p.kind!=='story' && App.answered) {
    const result=p.quiz.branches?[p.quiz.branches[App.branchIndex]]:[3].concat(p.quiz.success||[],p.n===11?p.lesson:[]);
    ids.push(...result);
  }
  play(ids,0,null,true);
}
function bindUI() {
  $('cover-cue').textContent=LINE(1).line;
  $('btn-start').onclick=()=>{clickSound();goToPage(1,false,[1]);};
  $('btn-readto').onclick=currentRead;
  $('btn-q-readto').onclick=currentRead;
  $('btn-story-back').onclick=$('btn-q-back').onclick=()=>{
    if(App.page>1) goToPage(App.page-1,true); else showCover();
  };
  $('btn-story-next').onclick=$('btn-q-continue').onclick=()=>{
    if(!$('screen-question').classList.contains('hidden')&&!App.answered) return;
    if(App.page===App.PAGE_LAST[App.chapter]) showMoral(App.chapter);
    else goToPage(App.page+1);
  };
  $('btn-moral-back').onclick=()=>goToPage(App.PAGE_LAST[App.chapter],true);
  $('btn-moral-next').onclick=()=>{
    if(App.chapter<6) goToPage(App.PAGE_FIRST[App.chapter+1]); else showFinale();
  };
  $('btn-replay').onclick=()=>goToPage(1);
  $('btn-home').onclick=showCover;
  $('btn-mute').onclick=()=>{
    const muted=!Sound.isMuted();
    if(muted) Sound.stopLines();
    Sound.setMuted(muted);
    $('btn-mute').textContent=muted?'🔇':'🔊'; $('btn-mute').classList.toggle('off',muted);
  };
  $('btn-autoread').onclick=()=>{
    App.autoRead=!App.autoRead;
    if(!App.autoRead) Sound.stopLines();
    $('btn-autoread').textContent=App.autoRead?'🎙️ on':'🎙️ off';
    $('btn-autoread').classList.toggle('off',!App.autoRead);
    clickSound();
  };
  $('btn-howto').onclick=()=>{$('modal-howto').classList.remove('hidden');clickSound();};
  $('btn-stars').onclick=()=>{stars();$('modal-stars').classList.remove('hidden');clickSound();};
  document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>{
    $(b.dataset.close).classList.add('hidden'); Sound.sfx(ui('UI_13_SFX_Modal_Close.mp3'));
  });
  document.querySelectorAll('.modal').forEach(m=>m.onclick=e=>{
    if(e.target===m) m.classList.add('hidden');
  });
  document.addEventListener('keydown',e=>{
    if(document.querySelector('.modal:not(.hidden)')) return;
    const story=!$('screen-story').classList.contains('hidden');
    const question=!$('screen-question').classList.contains('hidden');
    if(!story&&!question) return;
    if(e.key==='ArrowRight' && (story||App.answered)) $(story?'btn-story-next':'btn-q-continue').click();
    if(e.key==='ArrowLeft') $(story?'btn-story-back':'btn-q-back').click();
  });
}
try { App.values=new Set(JSON.parse(localStorage.getItem('lgc_values')||'[]')); } catch(e) {}
bindUI(); stars(); showCover();
