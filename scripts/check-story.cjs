const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const data=vm.runInNewContext(fs.readFileSync(path.join(root,'js/data.js'),'utf8')+'\n;({SCRIPT_LINES,PAGES,CHAPTERS})');
const {SCRIPT_LINES:lines,PAGES:pages,CHAPTERS:chapters}=data;
assert.equal(lines.length,62);
for(const [speaker,count] of Object.entries({Narrator:46,Mia:6,Leo:3,Pip:3,Mayor:1,'Wise Owl':1,Lumi:2})) {
  assert.equal(lines.filter(l=>l.speaker===speaker).length,count,speaker);
}
assert.equal(pages.length,16);
assert.equal(chapters.length,6);
const used=new Set([1,2,3,55]); // 55 was removed from the story on purpose
for(const p of pages) {
  assert.ok(fs.existsSync(path.join(root,p.img)),p.img);
  const ids=[...p.story,...p.lesson];
  if(p.quiz) ids.push(p.quiz.q,...(p.quiz.success||[]),...(p.quiz.branches||[]),...(p.quiz.wrong?[p.quiz.wrong]:[]));
  for(const id of ids) {
    assert.ok(lines.some(l=>l.id===id),'Unknown line '+id);
    assert.ok(!used.has(id),'Duplicate assignment '+id);
    used.add(id);
  }
}
assert.equal(used.size,62,'Every script line must be assigned');
assert.deepEqual(Array.from(pages.find(p=>p.n===10).quiz.branches),[39,40]);
console.log('Story checks passed: 62 lines, 16 pages, 6 plots, both paths.');
