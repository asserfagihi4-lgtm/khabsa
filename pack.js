// يضغط ملفات الموقع مسبقًا في br/ قبل النشر: node pack.js
const fs=require('fs'),path=require('path'),z=require('zlib'),c=require('crypto'),O=path.join(__dirname,'br'),R=path.join(__dirname,'public');
fs.mkdirSync(O,{recursive:true});const keep=new Set();let n=0;
for(const f of fs.readdirSync(R,{recursive:true})){const p=path.join(R,f);if(!/\.(js|css|svg|txt|webmanifest)$/.test(f)||!fs.statSync(p).isFile())continue;
  const d=fs.readFileSync(p);if(d.length<1500)continue;const k=c.createHash('sha1').update(d).digest('hex').slice(0,16)+'.br';keep.add(k);if(!fs.existsSync(path.join(O,k))){fs.writeFileSync(path.join(O,k),z.brotliCompressSync(d));n++}}
for(const f of fs.readdirSync(O))if(!keep.has(f))fs.rmSync(path.join(O,f));
console.log(keep.size,'files,',n,'new');
