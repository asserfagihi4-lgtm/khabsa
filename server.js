// خادم خبصة: يعرض الموقع ويوصل الجوالات بالشاشة. بدون أي مكتبات. التشغيل: node server.js
const http=require('http'),fs=require('fs'),path=require('path'),os=require('os'),zlib=require('zlib'),crypto=require('crypto'),zc=new Map();
const ROOT=path.join(__dirname,'public'),PORT=process.env.PORT||3000,MAX=2000,rooms=new Map();
const MIME={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',webp:'image/webp',svg:'image/svg+xml',woff2:'font/woff2',txt:'text/plain; charset=utf-8',apk:'application/vnd.android.package-archive',mp3:'audio/mpeg',png:'image/png',jpg:'image/jpeg',webmanifest:'application/manifest+json; charset=utf-8'};
/* نسخ مضغوطة جاهزة (pack.js يسويها قبل النشر)، عشان الخادم المجاني ما يضغط أول ما يصحى */
const BR=path.join(__dirname,'br'),sha=d=>crypto.createHash('sha1').update(d).digest('hex').slice(0,16);
/* رقم نسخة لكل ملف في الصفحة: المتصفح يحتفظ به وما يسأل عنه إلا إذا تغير */
const ver=new Map(),vOf=f=>{try{const p=path.join(ROOT,f),m=fs.statSync(p).mtimeMs,c=ver.get(f);if(c?.m===m)return c.v;const v=sha(fs.readFileSync(p)).slice(0,8);ver.set(f,{m,v});return v}catch{return''}};
const page=h=>h.replace(/(src|href)="([\w.-]+\.(?:js|css))"/g,(m,a,f)=>{const v=vOf(f);return v?`${a}="${f}?v=${v}"`:m});
const SEAT=/^([01]-\d{1,2}|h)$/,send=(r,m)=>r.write('data: '+JSON.stringify(m)+'\n\n');
/* الرسم المباشر: سجل خطوات واحد لكل غرفة، يكبر بس. كل دفعة معها رقم بدايتها، فالمكرر يتجاهل والمتأخر ينتظر دوره */
const OPS=9000,okOp=o=>Array.isArray(o)&&o.length>0&&o.length<=130&&o.every(n=>Number.isInteger(n)&&n>-2000&&n<4000);
http.createServer((q,s)=>{
  const u=new URL(q.url,'http://x'),g=k=>u.searchParams.get(k)||'';
  const bad=c=>{s.writeHead(c);s.end()};
  if(u.pathname.endsWith('/api/ping')){s.writeHead(200,{'Cache-Control':'no-store'});return s.end('khabsa')}
  if(u.pathname.includes('/api/')){
    const c=g('c');if(!/^[a-z0-9]{6}$/.test(c))return bad(400);
    let R=rooms.get(c);
    const own=()=>R&&R.key===g('k');
    if(u.pathname.endsWith('/s')){
      const id=g('id');if(id!=='host'&&!SEAT.test(id))return bad(400);
      if(!R){if(id!=='host'||!g('k'))return bad(404);if(rooms.size>=MAX)return bad(503);rooms.set(c,R={key:g('k'),hk:g('hk'),box:{},subs:{},t:0,n:0,q:[]})}
      if(id==='host'&&!own()||id==='h'&&g('k')!==R.hk)return bad(403);
      const L=R.subs[id]??=new Set();if(id!=='host')while(L.size>=4){const o=L.values().next().value;L.delete(o);o.end()}
      s.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'no-store','X-Accel-Buffering':'no'});s.write(': ok\n\n');s.inst=g('i');if(id==='host')for(const h of [...L]){if(h.inst!==s.inst)send(h,{bye:1});L.delete(h);h.end()}L.add(s);R.t=Date.now();
      const host=m=>{for(const h of R.subs.host||[])send(h,m)};
      if(id==='host'){send(s,{peers:Object.keys(R.subs).filter(k=>k!=='host'&&R.subs[k].size)});const l=+g('l');if(l)for(const m of R.q)if(m.n>l&&Date.now()-m.n<3e4)send(s,m);if(R.d)send(s,{from:R.d.from,d:{g:R.d.g,s:0,o:R.d.o}})}else{if(R.box[id])send(s,R.box[id]);if(R.d?.from===id&&R.box[id]?.id===R.d.g)send(s,{d:{g:R.d.g,s:0,o:R.d.o}});host({from:id,up:1})}
      const ka=setInterval(()=>send(s,{hb:1}),8000);
      q.on('close',()=>{clearInterval(ka);L.delete(s);if(id!=='host')setTimeout(()=>{if(!L.size)host({from:id,up:0})},3000)});return}
    if(u.pathname.endsWith('/d')&&q.method==='POST'){
      if(!R)return bad(404);const from=g('from');if(!SEAT.test(from)||from==='h')return bad(403);
      let b='';q.on('data',d=>{b+=d;if(b.length>32768)q.destroy()});
      q.on('end',()=>{let m;try{m=JSON.parse(b)}catch{return bad(400)}
        if(!Number.isInteger(m?.g)||!Number.isInteger(m.s)||m.s<0||!Array.isArray(m.o)||!m.o.every(okOp))return bad(400);
        const end=n=>{s.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});s.end(JSON.stringify({n}))};
        const B=R.box[from];if(!B||B.id<m.g)return bad(404);if(B.kind!=='draw'||B.id!==m.g)return end(-1);
        R.t=Date.now();if(R.d?.g!==m.g||R.d.from!==from)R.d={g:m.g,from,o:[],w:new Map()};const D=R.d;
        if(m.s>D.o.length){if(D.w.size<40)D.w.set(m.s,m.o);return end(D.o.length)}
        const at=D.o.length;let x=m;while(x){D.o.push(...x.o.slice(Math.max(0,D.o.length-x.s)).slice(0,OPS-D.o.length));x=null;for(const[k,o]of D.w)if(k<=D.o.length){D.w.delete(k);if(k+o.length>D.o.length){x={s:k,o};break}}}
        if(D.o.length>at)for(const h of R.subs.host||[])send(h,{from,d:{g:D.g,s:at,o:D.o.slice(at)}});end(D.o.length)});return}
    if(u.pathname.endsWith('/m')&&q.method==='POST'){
      if(!R)return bad(404);const to=g('to'),from=g('from');
      if(to==='host'?!SEAT.test(from)||from==='h'&&g('k')!==R.hk:!own()||!SEAT.test(to))return bad(403);
      let b='';q.on('data',d=>{b+=d;if(b.length>8192)q.destroy()});
      q.on('end',()=>{let m;try{m=JSON.parse(b)}catch{return bad(400)}R.t=Date.now();if(to==='host'){if(!R.q.some(x=>x.from===from&&x.id===m.id)){R.n=Math.max(R.n+1,Date.now());const x={n:R.n,from,id:m.id,v:m.v};R.q.push(x);if(R.q.length>60)R.q.shift();for(const h of R.subs.host||[])send(h,x)}}else if(m.e){/* عابرة: مثل الوقت، توصل وما تنحفظ */for(const h of R.subs[to]||[])send(h,m)}else if(!R.box[to]||!(m.id<R.box[to].id)){R.box[to]=m;if(R.d?.from===to&&R.d.g!==m.id)R.d=null;for(const h of R.subs[to]||[])send(h,m)}s.writeHead(204);s.end()});return}
    return bad(404)}
  let p;try{p=path.normalize(path.join(ROOT,decodeURIComponent(u.pathname)))}catch{return bad(400)}
  if(p!==ROOT&&!p.startsWith(ROOT+path.sep))return bad(403);if(u.pathname.endsWith('/'))p=path.join(p,'index.html');
  /* ملفات مضغوطة، والمتصفح ما يعيد تحميل اللي ما تغيّر */
  fs.stat(p,(e,st)=>{if(e||!st.isFile())return bad(404);
    const x=p.split('.').pop(),idx=p===path.join(ROOT,'index.html'),tag=idx?`"${sha(page(fs.readFileSync(p,'utf8')))}"`:`"${st.size.toString(36)}-${Math.round(st.mtimeMs).toString(36)}"`,h={'Content-Type':MIME[x]||'application/octet-stream','Cache-Control':/^(js|css)$/.test(x)&&g('v')&&g('v')===vOf(path.basename(p))?'public,max-age=31536000,immutable':/^(webp|svg|woff2|mp3|png|jpg)$/.test(x)?'public,max-age=604800':'no-cache',ETag:tag,Vary:'Accept-Encoding'};
    if(q.headers['if-none-match']===tag){s.writeHead(304,h);return s.end()}
    const enc=/^(html|js|css|svg|txt|webmanifest)$/.test(x)?/\bbr\b/.test(q.headers['accept-encoding']||'')?'br':/\bgzip\b/.test(q.headers['accept-encoding']||'')?'gzip':'':'',key=p+tag+enc,out=b=>{if(enc)h['Content-Encoding']=enc;h['Content-Length']=b.length;s.writeHead(200,h);s.end(q.method==='HEAD'?undefined:b)};
    if(zc.has(key))return out(zc.get(key));
    fs.readFile(p,(e,d)=>{if(e)return bad(404);if(!enc)return out(d);if(idx)d=Buffer.from(page(d.toString()));
      const keep=b=>{if(zc.size>600)zc.clear();zc.set(key,b);out(b)},zip=()=>enc==='br'?zlib.brotliCompress(d,{params:{[zlib.constants.BROTLI_PARAM_QUALITY]:5}},(e,b)=>e?bad(500):keep(b)):zlib.gzip(d,(e,b)=>e?bad(500):keep(b));
      if(enc!=='br'||idx)return zip();fs.readFile(path.join(BR,sha(d)+'.br'),(e,b)=>e?zip():keep(b))})});
}).listen(PORT,()=>{console.log('شغال على http://localhost:'+PORT);for(const a of Object.values(os.networkInterfaces()).flat())if(a.family==='IPv4'&&!a.internal)console.log('للجوالات على نفس الواي فاي: http://'+a.address+':'+PORT)});
setInterval(()=>{for(const[c,R]of rooms)if(Date.now()-R.t>3*36e5&&!Object.values(R.subs).some(x=>x.size))rooms.delete(c)},6e5).unref();
