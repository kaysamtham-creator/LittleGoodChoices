const fs=require('node:fs');
const path=require('node:path');
const {execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..');
execFileSync(process.execPath,[path.join(__dirname,'check-story.cjs')],{stdio:'inherit'});
const dest=path.join(root,'dist');
fs.mkdirSync(dest,{recursive:true});
for(const item of ['index.html','css','js','assets','RECORDING_LIST.csv']) {
  fs.cpSync(path.join(root,item),path.join(dest,item),{recursive:true,force:true});
}
console.log('Static site built in dist/');
