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
const storyIds = p => p.story.filter(id=>id!==60)
  .concat(p.n===14 && App.path ? [App.path==='A'?217:218] : []); // the gift found on the chosen path
// Plot 1 has a moral screen after page 2 and another after page 3.
// The other plots have one after their last page.
// The page on screen now: a story page, or the cave / garden after page 10.
const here = () => App.side ? PATHS[App.side] : PAGE(App.page);
const keyOf = p => p.key || p.n;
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
// Balloon layout for each page, in % of the picture, in speaking order:
// [left, top, width, tailTipX, tailTipY]. Change these numbers to move a balloon.
const BALLOONS = {
  5:[[40,24,36,64,54]],
  2:[[2,19,25,14,35],[38,17.5,30,34,37]],
  3:[[59,3,39,67,43],[1,21,28,18,47],[31,24,29,37,46]],
  6:[[31,22,29,60,48],[70,19,28,84,46],[59,77,34,73,70]],
  7:[[50,29,46,82,75]], 9:[[53,16,45,81,62]], 12:[[45,30,34,45,48]],
  13:[[53,9,43,72,64]], 14:[[34,3,36,41,34],[70,20,29,76,62]], 16:[[12,25,34,41,52]]
};
const CAPTION_WIDTH = {3:54,12:62,14:30};
// Balloons shared by several friends: [left, top, width] and one tail tip per friend.
// "think" shows before the answer (no voice). "say" has a voice; on question
// pages it appears after the right answer.
const GROUP = {
  4:{say:{id:101,box:[60,40,20],tips:[[67,60],[76,57]]}},
  5:{think:{text:'What should we do?',box:[68,43,27],tips:[[83,63],[93,66]]}},
  8:{think:{text:"Let's find it together!",box:[58,85,32],tips:[[68,77],[78,70],[84,82]]},
     say:{id:102,box:[62,85,24],tips:[[68,77],[78,70],[84,82]]}},
  10:{think:{text:'Which path should we choose?',box:[34,37,32],tips:[[43,56],[57,57]]},
      say:{id:103,box:[40,40,20],tips:[[43,56],[57,57]]}},
  11:{think:{text:'Which colour crystal should we choose?',box:[34,33,33],tips:[[31,48],[73,51]]},
      say:{id:104,box:[40,36,21],tips:[[31,48],[73,51]]}}
};
// The group balloon to draw right now, and the group voice lines to play.
function groupNow(page) {
  const g=GROUP[page];
  if(!g) return null;
  const question=PAGE(page)?.kind!=='story';
  return question && !App.answered ? g.think : g.say;
}
function groupLines(page) {
  const g=groupNow(page);
  return g?.id ? [g.id] : [];
}
const SVG='http://www.w3.org/2000/svg';
// Draws each tail from the edge of its balloon to the speaker.
function drawTails(layer) {
  const W=layer.clientWidth, H=layer.clientHeight;
  [...layer.children].filter(el=>el.tip).forEach(b=>{
    const L=b.offsetLeft, T=b.offsetTop, w=b.offsetWidth, h=b.offsetHeight;
    if(!w||!h) return;
    b.tail.setAttribute('d',(b.tips||[b.tip]).map(tip=>{
    const tx=tip[0]*W/100, ty=tip[1]*H/100;
    // join the tail to the flat part of the bottom (or top) edge, over the border
    const round=Math.min(parseFloat(getComputedStyle(b).borderTopLeftRadius)||0, w/2, h/2);
    const half=Math.min(Math.max(8,W*.012), (w-2*round)/2);
    const mid=L+w/2+(tx-L-w/2)*.6;
    const x=Math.min(Math.max(mid,L+round+half), L+w-round-half);
    const y=ty>T+h/2 ? T+h-2.5 : T+2.5;
    if(b.thought) // thinking: three small bubbles instead of a pointed tail
      return [[.25,.009],[.55,.007],[.82,.005]].map(([t,size])=>{
        const r=W*size, cx=x+(tx-x)*t, cy=y+(ty-y)*t;
        return `M${cx-r},${cy} a${r},${r} 0 1,0 ${2*r},0 a${r},${r} 0 1,0 ${-2*r},0 Z`;
      }).join(' ');
    return `M${x-half},${y} L${tx},${ty} L${x+half},${y}`;
    }).join(' '));
  });
}
// Everything goes on the picture: narrator lines in a square corner caption,
// character lines in speech balloons beside whoever is talking.
function balloons(img,textEl,page,ids) {
  textEl.replaceChildren();
  const box=$(img).parentElement;
  if(!box) return;
  [...box.children].filter(el=>el.className==='balloons').forEach(el=>el.remove());
  const layer=document.createElement('div');
  layer.className='balloons';
  const gift=ids.find(id=>id===217||id===218);
  const narration=ids.filter(id=>LINE(id).speaker==='Narrator' && id!==gift);
  if(narration.length) {
    const caption=document.createElement('div');
    caption.className='caption';
    caption.style.maxWidth=(CAPTION_WIDTH[page]||55)+'%';
    caption.textContent=narration.map(shown).join(' ');
    // page 2: the top is crowded, so the narrator sits on the empty ground
    if(page===2) Object.assign(caption.style,{top:'auto',bottom:'2%'});
    layer.append(caption);
  }
  if(gift) { // shown when the narrator gets to it
    const note=document.createElement('div');
    note.className='caption gift waiting'; note.lineId=gift; note.textContent=shown(gift);
    layer.append(note);
  }
  const tails=document.createElementNS?.(SVG,'svg');
  tails?.setAttribute('class','tails');
  ids.filter(id=>id<100 && LINE(id).speaker!=='Narrator').forEach((id,i)=>{
    const [x,y,w,tx,ty]=BALLOONS[page]?.[i] ?? [50,20+i*20,40,50,60];
    const b=document.createElement('div'), name=document.createElement('strong');
    b.className='balloon';
    b.lineId=id;
    b.style.transformOrigin=ty>y?'50% 100%':'50% 0';
    Object.assign(b.style,{left:x+'%',top:y+'%',width:w+'%'});
    name.className='who';
    name.textContent=LINE(id).speaker+': ';
    b.append(name,document.createTextNode(shown(id)));
    layer.append(b);
    if(tails) {
      b.tip=[tx,ty];
      b.tail=document.createElementNS(SVG,'path');
      tails.append(b.tail);
    }
  });
  const group=groupNow(page);
  if(group) {
    const [x,y,w]=group.box;
    const b=document.createElement('div'), name=document.createElement('strong');
    b.className='balloon group'+(group.id?'':' thought');
    b.lineId=group.id;
    b.thought=!group.id;
    Object.assign(b.style,{left:x+'%',top:y+'%',width:w+'%'});
    name.className='who';
    name.textContent=(group.id?LINE(group.id).speaker:'Thinking')+': ';
    b.append(name,document.createTextNode(group.id?LINE(group.id).line:group.text));
    layer.append(b);
    if(tails) {
      b.tips=group.tips; b.tip=group.tips[0];
      b.tail=document.createElementNS(SVG,'path');
      tails.append(b.tail);
    }
  }
  if(tails) layer.append(tails);
  box.append(layer);
  if(typeof ResizeObserver!=='undefined') {
    const watch=new ResizeObserver(()=>drawTails(layer));
    [layer,...layer.children].forEach(el=>watch.observe(el));
  }
}
// Balloons are always on the picture; each one glows while its voice plays.
function followVoice(event) {
  document.querySelectorAll?.('.caption.gift').forEach(c=>{
    if(event.id===c.lineId) c.classList.remove('waiting');
    if(event.queue) c.reading=event.queue.includes(c.lineId);
    else if(event.end&&c.reading) c.classList.remove('waiting');
  });
  document.querySelectorAll?.('.balloons .balloon').forEach(b=>{
    const set=(name,on)=>{ b.classList.toggle(name,on); b.tail?.classList.toggle(name,on); };
    set('talking',!!event.id && event.id===b.lineId);
  });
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
  Scene.show($('cover-img'),'cover');
  confetti();
}
function goToPage(n,back=false,prefix=[]) {
  const p=PAGE(n);
  if(!p) return;
  $('confetti-layer').replaceChildren();
  App.page=n; App.chapter=p.chapter; App.answered=false; App.side=null;
  if(n===1) App.path=null;
  Sound.stopLines(); Sound.stopSfx(); Sound.playBgm(CHAPTERS[p.chapter-1].bgm);
  clearTargets();
  if(p.kind==='story') renderStory(p,prefix);
  else renderQuestion(p,prefix);
  if(back) Sound.sfx(ui('UI_04_SFX_Page_Turn_Back.mp3'));
}
// After page 10: the cave or the garden, whichever the reader chose.
function goToPath(back=false) {
  App.page=10; App.answered=false; App.side=App.path;
  Sound.stopLines(); Sound.stopSfx(); clearTargets();
  if(back) Sound.playBgm(CHAPTERS[3].bgm);
  renderQuestion(here(),[]);
}
function heading(p,question) {
  const ch=CHAPTERS[p.chapter-1];
  $(question?'q-title':'story-title').textContent=ch.title;
  $(question?'q-desc':'story-desc').textContent='Page '+p.n+' of 16'+(p.name?' - '+p.name:'');
  $(question?'q-chapter-label':'chapter-label').textContent='Plot '+p.chapter+' of 6';
  dots($(question?'q-chapter-dots':'chapter-dots'),p.chapter);
}
function renderStory(p,prefix) {
  show('story'); heading(p,false);
  Scene.show($('story-img'),p.n);
  const ids=storyIds(p);
  balloons('story-img',$('story-text'),p.n,ids);
  $('story-text').classList.toggle('centred',ids.every(id=>LINE(id).speaker==='Narrator'));
  fitText();
  $('btn-story-next').textContent=moralIds(p.n).length?'What did we learn? →':'Next →';
  if(p.sfx && p.sfxLine==null) Sound.sfx(p.sfx);
  else if(!p.sfx) Sound.sfx(ui('UI_03_SFX_Page_Turn_Next.mp3'));
  const triggers=p.sfxLine!=null?[{at:prefix.length+p.sfxLine,files:p.sfx}]:null;
  play(prefix.concat(ids,groupLines(p.n)),250,triggers);
}
function renderQuestion(p,prefix) {
  show('question'); heading(p,true);
  Scene.show($('q-img'),keyOf(p));
  balloons('q-img',$('q-context'),keyOf(p),storyIds(p));
  $('q-question').textContent=askText(p.quiz.q);
  $('q-feedback').replaceChildren();
  const body=$('q-body'); body.replaceChildren();
  const cont=$('btn-q-continue');
  cont.disabled=true; cont.textContent=p.kind==='spot'?p.spot.prompt||'Find 3 things first':'Pick one first';
  if(p.kind==='spot') buildSpot(p,body);
  else if(p.kind==='puzzle') buildPuzzle(p,body);
  else buildChoices(p,body);
  fitText();
  Sound.sfx(ui('UI_06_SFX_Question_Card_Open.mp3'));
  if(p.sfx) Sound.sfx(p.sfx);
  play(prefix.concat(storyIds(p),[p.quiz.q]),450);
}
function feedback(ids,playIds=ids) {
  if(App.answered) { // the friends' shout follows the narrator's reply
    const shout=groupLines(keyOf(here()));
    ids=ids.concat(shout); playIds=playIds.concat(shout);
  }
  // Narrator replies stay in the card; characters answer from the picture.
  const said=ids.filter(id=>id!==3); // line 3 is a voice cheer only
  const talk=said.filter(id=>LINE(id).speaker!=='Narrator');
  putLines($('q-feedback'),said.filter(id=>LINE(id).speaker==='Narrator'));
  if(talk.length || App.answered) balloons('q-img',$('q-context'),keyOf(here()),storyIds(here()).concat(talk));
  fitText();
  $('q-feedback').scrollIntoView?.({block:'nearest'});
  play(playIds);
}
function wrong(p,letter) {
  Sound.sfx(ui('UI_09_SFX_Quiz_Wrong_Boing.mp3'));
  const next=p.quiz.whatIf?.[letter];
  if(next) Scene.whatIf(letter); else Scene.answer(false); // show what would happen, then rewind
  feedback((next?[next]:[]).concat(p.quiz.wrong || 2));
}
function finishQuestion(p,branchIndex=null) {
  if(App.answered) return;
  App.answered=true;
  const q=p.quiz;
  App.branchIndex=branchIndex;
  if(q.branches) App.path='AB'[branchIndex];
  Scene.answer(true,branchIndex);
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
  cont.textContent=q.branches?'Go there! →':p.n===App.PAGE_LAST[p.chapter]?'What did we learn? →':'Continue →';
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
      } else wrong(p,letter);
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
    b.setAttribute('aria-label',(p.spot.label||'Garden rubbish')+' '+(i+1));
    b.addEventListener('click',e=>{
      e.stopPropagation();
      if(found.has(i)||App.answered) return;
      found.add(i); Scene.found(i); b.classList.add('found'); b.disabled=true;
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
  Scene.show($('moral-img'),n,true); // the picture as the page ended
  $('moral-text').textContent=ids.map(shown).join('\n');
  $('btn-moral-next').textContent=n<16?'Keep reading →':'See my certificate →';
  Sound.stopLines(); Sound.stopSfx(); Sound.sfx(ui('UI_03_SFX_Page_Turn_Next.mp3'));
  play(ids,400);
}
function showFinale() {
  show('finale'); Scene.stop(); Sound.stopLines(); Sound.stopSfx(); Sound.playBgm(COVER_BGM);
  $('cert-stars').replaceChildren();
  Object.entries(VALUES).forEach(([key,v])=>{
    const s=document.createElement('span'); s.className='cs'+(App.values.has(key)?'':' locked');
    s.title=v.name; s.textContent=v.icon; $('cert-stars').append(s);
  });
  const name=($('hero-name').value||'').trim();
  $('cert-title').textContent=name?name+', Rainbowville Hero!':'Rainbowville Hero!';
  const found=PATHS[App.path];
  $('cert-path').textContent=found?'You explored '+found.name+' and found '+found.keepsake+'!':'';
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
  const p=here();
  if(!p) return;
  if(Sound.toggle()) return; // pause or resume; otherwise replay the page
  if(!$('screen-moral').classList.contains('hidden')) { play(moralIds(App.page),0,null,true); return; }
  const ids=p.kind==='story'?storyIds(p):storyIds(p).concat([p.quiz.q]);
  if(p.kind!=='story' && App.answered) {
    const result=p.quiz.branches?[p.quiz.branches[App.branchIndex]]:[3].concat(p.quiz.success||[]);
    ids.push(...result,...groupLines(keyOf(p)));
  }
  if(p.kind==='story') { ids.push(...groupLines(App.page)); Scene.show($('story-img'),p.n); }
  play(ids,0,null,true);
}
function bindUI() {
  $('cover-cue').textContent=LINE(1).line;
  $('btn-start').onclick=()=>{clickSound();goToPage(1,false,[1]);};
  $('hero-name').onkeydown=e=>{if(e.key==='Enter') $('btn-start').click();};
  const players=['btn-readto','btn-q-readto','btn-m-readto'].map($);
  players.forEach(b=>b.onclick=currentRead);
  Sound.onLine?.(event=>{followVoice(event);Scene.voice(event);});
  Sound.onState(playing=>players.forEach(b=>{
    b.textContent=playing?'❚❚':'▶';
    b.setAttribute('aria-label',playing?'Pause':'Play');
    b.title=playing?'Pause':'Play';
  }));
  $('btn-story-back').onclick=$('btn-q-back').onclick=()=>{
    if(App.side) goToPage(10,true);
    else if(App.page===11&&App.path) goToPath(true);
    else if(App.page>1) goToPage(App.page-1,true); else showCover();
  };
  $('btn-story-next').onclick=$('btn-q-continue').onclick=()=>{
    if(!$('screen-question').classList.contains('hidden')&&!App.answered) return;
    if(App.page===10&&!App.side) goToPath();
    else if(moralIds(App.page).length) showMoral(App.page);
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
