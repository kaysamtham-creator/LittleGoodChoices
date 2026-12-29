const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
class Element {
  constructor(tag='div',id='') {
    this.tagName=tag; this.id=id; this.children=[]; this.dataset={}; this.style={};
    this.listeners={}; this.classes=new Set(); this.disabled=false; this._text='';
    this.classList={
      add:(...xs)=>xs.forEach(x=>this.classes.add(x)),
      remove:(...xs)=>xs.forEach(x=>this.classes.delete(x)),
      contains:x=>this.classes.has(x),
      toggle:(x,force)=>{const on=force===undefined?!this.classes.has(x):force;on?this.classes.add(x):this.classes.delete(x);return on;}
    };
  }
  set className(v){this.classes=new Set(v.split(/\s+/).filter(Boolean));}
  get className(){return [...this.classes].join(' ');}
  set textContent(v){this._text=String(v);this.children=[];}
  get textContent(){return this._text+this.children.map(c=>c.textContent||'').join('');}
  get lastChild(){return this.children.at(-1);}
  append(...els){for(const el of els){el.parentElement=this;this.children.push(el);}}
  replaceChildren(...els){this.children=[];this._text='';this.append(...els);}
  addEventListener(type,fn){(this.listeners[type]||=[]).push(fn);}
  click(){if(this.disabled)return;const e={target:this,stopPropagation(){}};for(const fn of this.listeners.click||[])fn(e);this.onclick?.(e);}
  remove(){if(this.parentElement)this.parentElement.children=this.parentElement.children.filter(x=>x!==this);}
  querySelectorAll(sel){return this.descendants().filter(x=>x.tagName===sel);}
  setAttribute(name,value){this[name]=value;}
  descendants(){return this.children.flatMap(c=>[c,...(c.descendants?.()||[])]);}
}
const elements=new Map();
const get=id=>{if(!elements.has(id))elements.set(id,new Element('div',id));return elements.get(id);};
for(const id of ['screen-cover','screen-story','screen-question','screen-moral','screen-finale','modal-howto','modal-stars'])get(id);
get('q-img').parentElement=new Element('div');
const document={
 getElementById:get,createElement:tag=>new Element(tag),
 createTextNode:text=>({textContent:text}),
 addEventListener(){},
 querySelector:()=>null,
 querySelectorAll:sel=>{
   if(sel==='.garden-target')return get('q-img').parentElement.children.filter(x=>x.classes.has('garden-target'));
   if(sel==='#q-body button, .garden-target')return [...get('q-body').descendants().filter(x=>x.tagName==='button'),...document.querySelectorAll('.garden-target')];
   return [];
 }
};
const played=[];
const Sound={stopLines(){},stopSfx(){},playBgm(){},sfx(){},playLines(lines){played.push(lines.map(l=>l.id));},hasLines(){return false;},toggle(){},onState(){},isMuted(){return false;},setMuted(){}};
const context=vm.createContext({document,window:{scrollTo(){}},Sound,localStorage:{getItem(){return null;},setItem(){}},setTimeout:()=>1,setInterval:()=>1,clearInterval(){},clearTimeout(){},console});
for(const f of ['js/data.js','js/scene.js','js/app.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),context,{filename:f});
const run=s=>vm.runInContext(s,context);
const click=id=>get(id).click();
function button(letter){return get('q-body').descendants().find(x=>x.dataset?.letter===letter);}
function palette(c){return get('q-body').descendants().find(x=>x.classes?.has('pal-btn')&&x.classes.has(c));}
for(const branch of ['A','B']){
 click('btn-start');
 for(let n=1;n<=16;n++){
  assert.equal(run('App.page'),n);
  const kind=run('PAGE(App.page).kind');
  if(kind!=='story'){
   if(n===5){button('B').click();assert.deepEqual([...played.at(-1)],[201,19]);button('C').click();assert.deepEqual([...played.at(-1)],[202,19]);button('A').click();}
   else if(n===8){for(const b of document.querySelectorAll('.garden-target'))b.click();}
   else if(n===10){button(branch).click();assert.equal(played.at(-1)[0],branch==='A'?39:40);
    click('btn-q-continue');assert.equal(run('App.side'),branch);assert.equal(run('App.answered'),false);
    for(const b of document.querySelectorAll('.garden-target'))b.click();
    assert.ok(played.at(-1).includes(branch==='A'?213:216));}
   else if(n===11){palette('yellow').click();assert.equal(played.at(-1)[0],2);palette('red').click();}
   else {
    for(const [letter,line] of Object.entries(run('PAGE(App.page).quiz.whatIf||{}'))){button(letter).click();assert.equal(played.at(-1)[0],line);}
    button(n===16?'D':'A').click();
   }

   assert.equal(run('App.answered'),true);
  }
  const moral=run('moralIds(App.page).length>0');
  click(kind==='story'?'btn-story-next':'btn-q-continue');
  if(moral)click('btn-moral-next');
 }
 assert.ok(played.flat().includes(branch==='A'?217:218),'The gift from the chosen path');
 assert.ok(get('cert-path').textContent.includes(branch==='A'?'Cave':'Garden'));
 assert.equal(get('screen-finale').classList.contains('hidden'),false);
 click('btn-home');
}
assert.equal(new Set(played.flat().filter(l=>(l.id??l)<100)).size,61,'All script lines must be played across both paths');
assert.equal(new Set(played.flat().filter(l=>l>200)).size,16,'All added lines must be played');
console.log('Interaction handler tests passed for paths A and B, all quizzes, Q1 feedback and fallback.');



