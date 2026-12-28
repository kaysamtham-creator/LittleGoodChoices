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
  document.querySelectorAll('.card-scroll').forEach(el=>el.scrollTop=0);
}
function play(ids, delay=0, triggers=null, manual=false) {
  if (App.autoRead || manual) Sound.playLines(voice(ids),null,0,delay,triggers);
}
// On-screen wording only. The voice still reads the full script line.
const shown = id => LINE(id).line.replace(/^(Story Lesson:|What did we learn\?)\s*/,'');
// Answer choices are already on the buttons, so leave them out of the question.
const askText = id => LINE(id).line
  .replace(/\s*Path A: .*(?=Which way)/,' ')
  .replace(/\s*A: .*$/,'')
  .replace(/: Red\.\.\. Blue\.\.\. Red\.\.\. Blue\.\.\./,'.');
// Moral lines are shown and read only on the "What did we learn?" screen.
const storyIds = p => p.story.filter(id=>id!==60);
// Plot 1 has a moral screen after page 2 and another after page 3.
// The other plots have one after their last page.
function moralIds(n) {
  if(n===2||n===3) return PAGE(n).lesson;
  const chapter=PAGE(n).chapter;
  if(n!==App.PAGE_LAST[chapter]) return [];
  return PAGES.filter(p=>p.chapter===chapter).flatMap(p=>p.lesson).concat(chapter===6?[60]:[]);
}
function putLines(el,ids) {
  el.replaceChildren();
  ids.forEach(id => {
    const line = LINE(id);
    const row = document.createElement('span');
    row.className = 'script-line';
    const speaker = document.createElement('strong');
    speaker.textContent = line.speaker + ':';
    if (line.speaker !== 'Narrator') {
      row.classList.add('bubble');
      row.dataset.speaker = line.speaker;
      speaker.className = 'speaker';
      row.append(speaker);
    }
    if (id===4) {
      // page 1 only: bold the title and the three friends' names
      shown(id).split(/(The Mystery of the Missing Colours!|\bMia\b|\bLeo\b|\bPip\b)/).forEach((part,i)=>{
        if(i%2) { const b=document.createElement('strong'); b.textContent=part; row.append(b); }
        else row.append(document.createTextNode(part));
      });
    } else row.append(document.createTextNode(shown(id)));
    el.append(row);
  });
}
// Where each speaker stands on each page: how far across the picture, in %.
const SPOTS = {
  2:{Mia:16,Leo:34}, 3:{Mia:19,Leo:38,Mayor:65}, 6:{Mia:62,Leo:83,Pip:73},
  7:{'Wise Owl':82}, 9:{Pip:80}, 12:{Mia:42}, 13:{Lumi:72},
  14:{Mia:40,Lumi:75}, 16:{Mia:43}
};
// Pages where the speaker stands low, so the balloon starts further down (%).
const BALLOON_TOP = {7:38, 9:40};
// Everything goes on the picture: narrator lines in a square corner caption,
// character lines in round speech balloons.
function balloons(img,textEl,page,ids) {
  const speech=ids.filter(id=>LINE(id).speaker!=='Narrator');
  textEl.replaceChildren();
  const box=$(img).parentElement;
  if(!box) return;
  [...box.children].filter(el=>el.className==='balloons').forEach(el=>el.remove());
  const layer=document.createElement('div');
  layer.className='balloons';
  const narration=ids.filter(id=>LINE(id).speaker==='Narrator');
  if(narration.length) {
    const caption=document.createElement('div');
    caption.className='caption';
    caption.textContent=narration.map(shown).join(' ');
    layer.append(caption);
  }
  speech.forEach((id,i)=>{
    const line=LINE(id), x=SPOTS[page]?.[line.speaker] ?? 50;
    const b=document.createElement('div'), name=document.createElement('strong');
    b.className='balloon';
    if(!i && BALLOON_TOP[page]) b.style.marginTop='8cqw';
    // the balloon leans towards its speaker, and the tail points at them
    const left=Math.min(Math.max(x-37,2),24);
    b.style.marginLeft=left+'%';
    b.style.setProperty?.('--tail',Math.min(Math.max((x-left)/74*100,8),92)+'%');
    name.textContent=line.speaker+': ';
    b.append(name,document.createTextNode(shown(id)));
    layer.append(b);
  });
  box.append(layer);
}
function fitText() {
  document.querySelectorAll('.card-scroll').forEach(el=>{
    let size=1.4;
    el.style.setProperty?.('--fs',size+'rem');
    while(el.scrollHeight>el.clientHeight && size>0.95) {
      size-=0.05;
      el.style.setProperty?.('--fs',size+'rem');
    }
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
  confetti();
}
function goToPage(n,back=false,prefix=[]) {
  const p=PAGE(n);
  if(!p) return;
  $('confetti-layer').replaceChildren();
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
  const ids=storyIds(p);
  balloons('story-img',$('story-text'),p.n,ids);
  $('story-text').classList.toggle('centred',ids.every(id=>LINE(id).speaker==='Narrator'));
  fitText();
  $('btn-story-next').textContent=moralIds(p.n).length?'What did we learn? →':'Next →';
  if(p.sfx && p.sfxLine==null) Sound.sfx(p.sfx);
  else if(!p.sfx) Sound.sfx(ui('UI_03_SFX_Page_Turn_Next.mp3'));
  const triggers=p.sfxLine!=null?[{at:prefix.length+p.sfxLine,files:p.sfx}]:null;
  play(prefix.concat(ids),250,triggers);
}
function renderQuestion(p,prefix) {
  show('question'); heading(p,true);
  $('q-img').src=p.img;
  balloons('q-img',$('q-context'),p.n,storyIds(p));
  $('q-question').textContent=askText(p.quiz.q);
  $('q-feedback').replaceChildren();
  const body=$('q-body'); body.replaceChildren();
  const cont=$('btn-q-continue');
  cont.disabled=true; cont.textContent=p.kind==='spot'?'Find 3 things first':'Pick one first';
  if(p.kind==='spot') buildSpot(p,body);
  else if(p.kind==='puzzle') buildPuzzle(p,body);
  else buildChoices(p,body);
  fitText();
  Sound.sfx(ui('UI_06_SFX_Question_Card_Open.mp3'));
  if(p.sfx) Sound.sfx(p.sfx);
  play(prefix.concat(storyIds(p),[p.quiz.q]),450);
}
function feedback(ids,playIds=ids) {
  putLines($('q-feedback'),ids.filter(id=>id!==3)); // line 3 is a voice cheer only
  fitText();
  $('q-feedback').scrollIntoView?.({block:'nearest'});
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
    feedback(ids);
  }
  if(p.optionSfx?.length) Sound.sfx(p.optionSfx);
  if(p.kind==='spot') Sound.sfx(p.spot.doneSfx);
  if(p.kind==='puzzle') Sound.sfx(p.puzzle.winSfx);
  if(p.n===16) Sound.sfx('assets/audio/Plot_6_The_Happy_Ending/02_Sound_Effects/Page16_01_SFX_Celebration_Poppers_Fanfare.mp3');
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
function showMoral(n) {
  const ids=moralIds(n);
  show('moral');
  $('moral-img').src=PAGE(n).img;
  $('moral-text').textContent=ids.map(shown).join('\n');
  $('btn-moral-next').textContent=n<16?'Keep reading →':'See my certificate →';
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
  const name=($('hero-name').value||'').trim();
  $('cert-title').textContent=name?name+', Rainbowville Hero!':'Rainbowville Hero!';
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
  if(Sound.toggle()) return; // pause or resume; otherwise replay the page
  if(!$('screen-moral').classList.contains('hidden')) { play(moralIds(App.page),0,null,true); return; }
  const ids=p.kind==='story'?storyIds(p):storyIds(p).concat([p.quiz.q]);
  if(p.kind!=='story' && App.answered) {
    const result=p.quiz.branches?[p.quiz.branches[App.branchIndex]]:[3].concat(p.quiz.success||[]);
    ids.push(...result);
  }
  play(ids,0,null,true);
}
function bindUI() {
  $('cover-cue').textContent=LINE(1).line;
  $('btn-start').onclick=()=>{clickSound();goToPage(1,false,[1]);};
  $('hero-name').onkeydown=e=>{if(e.key==='Enter') $('btn-start').click();};
  const players=['btn-readto','btn-q-readto','btn-m-readto'].map($);
  players.forEach(b=>b.onclick=currentRead);
  Sound.onState(playing=>players.forEach(b=>{
    b.textContent=playing?'❚❚':'▶';
    b.setAttribute('aria-label',playing?'Pause':'Play');
    b.title=playing?'Pause':'Play';
  }));
  $('btn-story-back').onclick=$('btn-q-back').onclick=()=>{
    if(App.page>1) goToPage(App.page-1,true); else showCover();
  };
  $('btn-story-next').onclick=$('btn-q-continue').onclick=()=>{
    if(!$('screen-question').classList.contains('hidden')&&!App.answered) return;
    if(moralIds(App.page).length) showMoral(App.page);
    else goToPage(App.page+1);
  };
  $('btn-moral-back').onclick=()=>goToPage(App.page,true);
  $('btn-moral-next').onclick=()=>{
    if(App.page<16) goToPage(App.page+1); else showFinale();
  };
  $('btn-replay').onclick=()=>goToPage(1);
  $('btn-home').onclick=showCover;
  $('btn-mute').onclick=()=>{
    const muted=!Sound.isMuted();
    Sound.setMuted(muted);
    $('btn-mute').textContent=muted?'🔇':'🔊'; $('btn-mute').classList.toggle('off',muted);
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
window.addEventListener?.('resize',fitText);
document.fonts?.ready.then(fitText);
try { App.values=new Set(JSON.parse(localStorage.getItem('lgc_values')||'[]')); } catch(e) {}
bindUI(); stars(); showCover();
