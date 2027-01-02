{
/* ───── أدوات ───── */
const $=s=>document.querySelector(s),stage=$('#stage');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>String(s).replace(/[\u064B-\u0652\u0640؟?.،!]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').trim().replace(/(^|\s)ال/g,'$1').replace(/\s+/g,'');
const digits=s=>String(s).replace(/[٠-٩]/g,d=>d.charCodeAt()-1632);
let S={on:false,target:4,mute:false,t:[{n:'الصقور',p:'لاعب 1، لاعب 2',w:0},{n:'النمور',p:'لاعب 3، لاعب 4',w:0}],done:{},used:{}};
const npt=n=>n===1?'نقطة':n===2?'نقطتين':n>10?n+' نقطة':n+' نقاط';
/* الصور اللي المقدم قال إنها غلط: محفوظة على هالشاشة وما تطلع ثاني. rec آخر الصور اللي طلعت */
let rec=[],blOn=false;const isBad=k=>!!S.bad?.[k],mark=x=>{if(!x.k)return;(S.bad??={})[x.k]=[x.d,x.a];save()},recent=x=>{if(x.k)rec=[x,...rec.filter(y=>y.k!==x.k)].slice(0,4)};
/* إحصائيات كل لاعب في المباراة، منها تطلع الجوائز */
let gals=[];const st=(t,k,f)=>{const n=pl(t,k);f((S.st??={})[t+'|'+n]??={t,n});save()},plus=(k,n=1)=>o=>{o[k]=(o[k]||0)+n},newStats=()=>{S.st={};S.big=S.hot=null;gals=[]};
/* إذا طلعوا من اللعبة وهي تنتظر صورة، تنتهي هنا وما ترجع تطلع فوق اللوحة */
const still=g0=>gen===g0?null:new Promise(()=>{});
const secs=()=>T?Math.max(0,T.left-(T.run?(performance.now()-T.last)/1e3:0)):0;
let gen=0,g=null,T=null,own=[],keyFn=null,ac=null;
const save=()=>{try{localStorage.setItem('khabsa1',JSON.stringify(S))}catch{}};
/* وضع اثنين: كل فريق لاعب واحد، والأسماء والهدف محفوظة لكل وضع لحاله */
const ww=(a,b)=>S.duo?b:a,GL=()=>S.duo?GAMES.filter(x=>NOPH.includes(x[0])):GAMES;
const setMode=d=>{d=!!d;if(d===!!S.duo)return;const a=S.alt||{n:['الأول','الثاني'],g:2};S.alt={n:S.t.map(x=>x.n),g:S.target};S.t.forEach((x,i)=>x.n=a.n[i]);S.target=a.g;S.duo=d;save()};
const solo2=x=>S.duo?x.replace('الفرصة تروح للفريق الثاني','الفرصة تروح لخصمك').replace('واحد من كل فريق يواجه الثاني، واللي يضغط','تتواجهون على كل سؤال، واللي يضغط').replace('اللي يكسب المواجهة فريقه يكشف','اللي يكسب المواجهة يكشف').replace('بعدها جولة سريعة للفريق الأعلى، وفيها نقطة زيادة.','بعدها جولة سريعة لكل واحد، ونقاطها تنضاف وممكن تقلب النتيجة.').replace('كل فريق له','كل لاعب له').replace(/أول فريق/g,'أول واحد'):x;
const pl=(t,k)=>{if(S.duo)return S.t[t].n;const l=S.t[t].p.split(/[,،]/).map(x=>x.trim()).filter(Boolean);while(l.length<2)l.push('لاعب '+(l.length+1));return l[k%l.length]};
const tn=t=>esc(S.t[t].n);
const cnt=t=>S.duo?1:Math.max(2,S.t[t].p.split(/[,،]/).filter(x=>x.trim()).length),seat=(t,k)=>`${t}-${k%cnt(t)}`;
const put=(t,k,sp)=>{if(Net.ok)return Net.put(seat(t,k),{...sp,t,name:pl(t,k),team:S.t[t].n,th,vw,gm:document.body.dataset.g,...(sp.kind==='idle'?scBox():{})})};
/* النتيجة توصل لجوالات اللاعبين وهم ينتظرون دورهم */
const scBox=()=>({sc:[0,1].map(t=>[S.t[t].n,g?g[t]:S.t[t].w]),ti:g?title:''});let scK='';
const scSend=()=>{if(!Net.ok)return;const b=scBox(),k=JSON.stringify(b);if(k===scK)return;scK=k;for(const s in Net.box)if(Net.box[s].kind==='idle'&&Net.on[s]){Object.assign(Net.box[s],b);Net.flush(s)}};
const idle=()=>{for(const t of[0,1])for(let k=0;k<cnt(t);k++)put(t,k,{kind:'idle'})};
const isPhone=/^#[hj]-/.test(location.hash);
function audio(){try{if(!ac){ac=new AudioContext();ac.onstatechange=()=>{bar();skey='';snap()}}if(ac.state!=='running')ac.resume().catch(()=>{})}catch{}}
function snd(k){if(S.mute)return;try{audio();if(ac.state!=='running')return;const m={tap:[[520,.05]],ok:[[660,.09],[990,.16]],no:[[170,.3]],tick:[[900,.03]],end:[[240,.2],[160,.45]],hit:[[90,.12],[60,.3]],boo:[[300,.14],[240,.14],[180,.35]],cnt:[[440,.12]],go:[[880,.3]],roll:[[1200,.02]],win:[[523,.12],[659,.12],[784,.12],[1046,.35]]}[k];let t=ac.currentTime;for(const[f,d]of m){const o=ac.createOscillator(),v=ac.createGain();o.type='square';o.frequency.value=f;v.gain.setValueAtTime(.06,t);v.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(v).connect(ac.destination);o.start(t);o.stop(t+d);t+=d}}catch{}}
/* أصوات المسابقة: تصفيق، طبلة، جرس، غلط */
function show2(k){if(S.mute)return;try{audio();if(ac.state!=='running')return;const t0=ac.currentTime,N=(at,d,v,f,q=1)=>{const n=ac.sampleRate*d|0,b=ac.createBuffer(1,n,ac.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*(1-i/n);const o=ac.createBufferSource(),l=ac.createBiquadFilter(),g=ac.createGain();o.buffer=b;l.type='bandpass';l.frequency.value=f;l.Q.value=q;g.gain.value=v;o.connect(l).connect(g).connect(ac.destination);o.start(t0+at)},O=(at,d,v,f,ty,f2)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.setValueAtTime(f,t0+at);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+at+d);g.gain.setValueAtTime(v,t0+at);g.gain.exponentialRampToValueAtTime(.001,t0+at+d);o.connect(g).connect(ac.destination);o.start(t0+at);o.stop(t0+at+d)};
  if(k==='clap')for(let i=0;i<70;i++){const a=Math.random()*1.7;N(a,.05,.22*(1-a/2.4),900+Math.random()*1400,1.2)}
  if(k==='roll')for(let i=0;i<20;i++)N(i*.042,.06,.1+i*.016,190,.8);
  if(k==='bell'){O(0,.9,.16,1244,'sine');O(0,.7,.1,1866,'sine');O(0,.12,.2,120,'triangle',50)}
  if(k==='whoosh'){const n=ac.sampleRate*.45|0,b=ac.createBuffer(1,n,ac.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/n);const o=ac.createBufferSource(),l=ac.createBiquadFilter(),g=ac.createGain();o.buffer=b;l.type='bandpass';l.Q.value=.9;l.frequency.setValueAtTime(350,t0);l.frequency.exponentialRampToValueAtTime(2400,t0+.4);g.gain.value=.22;o.connect(l).connect(g).connect(ac.destination);o.start(t0)}
  if(k==='wrong'){O(0,.65,.13,150,'sawtooth',88);O(0,.65,.09,104,'square',70)}}catch{}}
/* أصوات الميمز: كل نهاية لعبة لها صوت وجملة على حسب اللي صار */
const Mem=(()=>{
  const B={},last={};let now=null;
  /* {w} الفايز، {l} الخسران. الجملة الثانية لوضع الاثنين */
  const M={
    tie:[['swyt','أنا إيش سويت؟'],['mrsal','لا فايز ولا خسران!']],
    zero:[['fashal','{l} طلعوا بصفر!','{l} طلع بصفر!'],['yakhi','صفر؟ ليش يا {l}؟']],
    run:[['sadma','{k} ورا بعض! محد يوقف {w}']],
    back:[['mmkn','{w} قلبوا الطاولة!','{w} قلب الطاولة!']],
    crush:[['abeer1','مسحوا فيهم الأرض!','مسح فيه الأرض!'],['abeer2','{l}… وش صار لكم؟','{l}… وش صار لك؟']],
    close:[['msth1','على الشعرة!'],['msth2','بغت تروح على {w}!']],
    win:[['kfw','كفو يا {w}'],['salam','يا سلام يا {w}']]};
  const get=k=>B[k]??=fetch(`sfx/${k}.mp3`).then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>new Promise((a,z)=>ac.decodeAudioData(b,a,z))).catch(()=>{B[k]=null;return null});
  return{
    warm(){if(ac&&!S.mute&&!S.nomem)for(const l of Object.values(M))for(const x of l)get(x[0])},
    kind(w,g,k){if(w>1)return'tie';const a=g[w],b=g[1-w],d=a-b;if(!b&&a>1)return'zero';if(k>2)return'run';if((g.dn?.[w]||0)>=a*.34)return'back';if(d===1&&a<7||d<=a*.15)return'close';return a>=b*2?'crush':'win'},
    pick(w,g,k){const t=this.kind(w,g,k),l=M[t];let i=Math.random()*l.length|0;if(l.length>1&&i===last[t])i=(i+1)%l.length;last[t]=i;const[s,a,b]=l[i],tx=(S.duo&&b||a).replace('{k}',k).replace('{w}',w<2?tn(w):'').replace('{l}',w<2?tn(1-w):'');return{s,tx,t}},
    /* ترجع false إذا ما قدرت تشتغل، فيطلع صوت الفوز العادي */
    async play(k){if(S.mute||S.nomem)return false;audio();if(!ac)return false;const q=gen,b=await Promise.race([get(k),sleep(1500).then(()=>null)]);if(!b||q!==gen||ac.state!=='running')return false;
      const s=ac.createBufferSource(),v=ac.createGain();s.buffer=b;v.gain.value=.95;s.connect(v).connect(ac.destination);s.start();now=[s,v];return true},
    /* المقطع يكمل وهم يسجلون النتيجة، ويوقف إذا بدت لعبة ثانية */
    stop(){if(!now)return;const[s,v]=now;now=null;try{v.gain.setTargetAtTime(0,ac.currentTime,.08);s.stop(ac.currentTime+.5)}catch{}}};
})();
let title='',gid='',curK='';
function bar(){if(g){const d=g[0]-g[1];g.dn??=[0,0];g.dn[0]=Math.max(g.dn[0],-d);g.dn[1]=Math.max(g.dn[1],d)}const h=$('#hud');h.hidden=!S.on;if(S.on){const v=t=>g?g[t]:S.t[t].w;if(!$('#h0'))h.innerHTML=`<div class="tm" id="h0"><b></b><i></i></div><div id="mid"></div><div class="tm" id="h1"><b></b><i></i></div>`;for(const t of[0,1]){$(`#h${t} b`).textContent=S.t[t].n;$(`#h${t} i`).textContent=v(t)}$('#mid').textContent=g?title:'خبصة'}$('#exit').hidden=!g;const live=ac?.state==='running';$('#snd').textContent=!live?'شغّل الصوت':S.mute?'الصوت مقفل':'الصوت شغال';$('#snd').classList.toggle('ask',!live);$('#crb').classList.toggle('offb',!!S.nocrt);document.body.classList.toggle('crt',!S.nocrt&&!isPhone);if(!isPhone){if(g&&gid){const k=g.join();if(k!==curK){curK=k;S.cur={id:gid,g:[...g]};save()}}scSend();menuR()}}
/* اسم كبير يصغر لين يدخل مكانه */
const nb=x=>`<b class="nb"><span>${esc(x)}</span></b>`;
const nbFit=()=>stage.querySelectorAll('.nb').forEach(b=>{b.style.removeProperty('--s');const q=getComputedStyle(b.parentNode),W=b.parentNode.clientWidth-parseFloat(q.paddingLeft)-parseFloat(q.paddingRight),w=b.firstChild.offsetWidth;if(w>W&&W>0)b.style.setProperty('--s',(W/w).toFixed(3))});
function show(h,t){stopT();keyFn=null;cur=null;hx=null;stage.onclick=null;stage.oninput=null;$('#cd').className='';stage.innerHTML=h;document.body.classList.toggle('hm',!!stage.querySelector('.home'));stage.dataset.has=['board','cats','duel','setup','fin'].filter(c=>stage.querySelector('.'+c)).join(' ');if(t===0||t===1)document.body.dataset.t=t;else delete document.body.dataset.t;bar();nbFit();scrollTo(0,0);stage.querySelector('[autofocus]')?.focus({preventScroll:true});
  /* بالجوال: إذا زر التكملة تحت الشاشة بشوي ننزل له */
  if(!isPhone&&!document.documentElement.classList.contains('tv')){clearTimeout(show.t);show.t=setTimeout(()=>{const b=stage.querySelector('button.main:not(:disabled)'),r=b?.getBoundingClientRect(),d=document.documentElement;if(r&&r.bottom>innerHeight-76&&d.scrollHeight-innerHeight<300&&!stage.querySelector('.board,.cats,.home'))scrollTo({top:d.scrollHeight,behavior:calm?'auto':'smooth'})},700)}}

/* ───── الوضع الخفيف: للتلفزيونات والأجهزة الضعيفة ───── */
const TVUA=/Tizen|Web0S|webOS|SMART-?TV|HbbTV|NetCast|BRAVIA|\bAFT[A-Z]|CrKey|GoogleTV|Android TV|VIDAA|Roku|PlayStation|Xbox/i.test(navigator.userAgent)||/[?&]lite/.test(location.search);
let lite=false;
/* متصفحات التلفزيون القديمة ترسم حدود الحروف فوقها */
const OLDS=+(navigator.userAgent.match(/Chrom(?:e|ium)\/(\d+)/)||[])[1]<123;
const liteOn=()=>{const v=!isPhone&&(S.lite===0?false:!!S.lite||TVUA);if(v===lite&&document.documentElement.classList.contains('lite')===v)return;lite=v;document.documentElement.classList.toggle('lite',v);World.lite=v};
const liteT=()=>{S.lite=lite?0:1;save();liteOn();snap()};
/* نقيس سلاسة الشاشة، وإذا تعبت مرتين ورا بعض نخفف لحالنا */
if(!isPhone){let low=0;const probe=()=>{if(lite||S.lite===0||document.hidden)return;let n=0;const t0=performance.now(),f=t=>{n++;if(t-t0<1500)return requestAnimationFrame(f);if(document.hidden)return;const fps=n/(t-t0)*1000;low=fps<40?low+1:0;if(low>1){S.lite=1;save();liteOn();snap()}};requestAnimationFrame(f)};setTimeout(probe,2500);setTimeout(probe,4500);setInterval(probe,9000)}

/* ───── المؤثرات ───── */
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,fx=$('#fx'),fc=fx.getContext('2d');let parts=[],dis=null,raf=0,lt=0;
function loop(now){
  now=performance.now();const dt=Math.min(3,(now-lt)/16.7)||1;lt=now;const W=innerWidth,H=innerHeight,q=Math.min(1,(lite?800:1600)/W),fw=Math.round(W*q),fh=Math.round(H*q);if(fx.width!==fw||fx.height!==fh){fx.width=fw;fx.height=fh}fc.setTransform(q,0,0,q,0,0);fc.clearRect(0,0,W,H);
  if(dis){const k=(now-dis.t0)/520;if(k>=1)dis=null;else for(const c of dis.cells)if(c.d>k){fc.fillStyle=c.c;fc.fillRect(c.x,c.y,dis.s+1,dis.s+1)}}
  parts=parts.filter(p=>(p.life-=dt)>0&&p.y<H+20);
  for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.g*dt;fc.fillStyle=p.c;const s=p.s;if(th!=='pixel'){fc.save();fc.translate(p.x,p.y);if(th==='stickers'){fc.beginPath();fc.arc(0,0,s*.7,0,7);fc.fill()}else{fc.rotate(p.life*.12+s);const h=s*Math.abs(Math.sin(p.life*.09+s));if(th==='majlis'){fc.beginPath();fc.moveTo(0,-s*.8);fc.lineTo(s*.8,s*.6);fc.lineTo(-s*.8,s*.6);fc.fill()}else fc.fillRect(-s/2,-h/2,th==='cinema'?s*.5:s,h+1)}fc.restore();continue}fc.fillRect(Math.round(p.x/s)*s,Math.round(p.y/s)*s,s,s)}
  raf=parts.length||dis?requestAnimationFrame(loop):0;if(!raf){fc.clearRect(0,0,W,H);fx.style.display='none'}}
const kick=()=>{if(!raf){fx.style.display='';lt=performance.now();raf=requestAnimationFrame(loop)}};
const TC=['#ff7a1a','#19d3f3'];
/* الثيمات */
const TH={majlis:['مجلس','#c5572c','#2f6f63','linear-gradient(135deg,#7c1f24 50%,#e9d8bb 50%)'],studio:['استوديو','#ff4b3e','#1fc47c','linear-gradient(135deg,#ffd257 34%,#2450e0 34%)'],stickers:['ملصقات','#ff3d2e','#2445d8','linear-gradient(135deg,#ffcf24 50%,#ff3d2e 50%)'],cinema:['سينما','#ff6a2b','#34c7e8','linear-gradient(135deg,#0c0c0d 50%,#8b8b92 50%)'],pixel:['بكسل','#ff7a1a','#19d3f3','linear-gradient(135deg,#120a26 50%,#ff4fa0 50%)']};
const PAL={majlis:['#c5572c','#e2a93b','#7c1f24','#2f6f63','#f7ecd8'],studio:['#ffd257','#fff','#ff4b3e','#1fc47c','#5b8bff'],stickers:['#ff3d2e','#2445d8','#fff','#0a7d5a','#ff8bc0'],cinema:['#fff','#ff6a2b','#34c7e8','#c9c9ce']};
let th='pixel';
/* التلفزيون: مقاسات كبيرة، وأي محتوى يزيد عن الشاشة يصغر لين يدخل */
const noTouch=!(navigator.maxTouchPoints>0),tvOn=()=>{vsFit();const v=!isPhone&&innerWidth>=(TVUA||noTouch||/KhabsaTV/.test(navigator.userAgent)?761:900)&&innerWidth/innerHeight>1.3;document.documentElement.classList.toggle('tv',v);fit()};
let fitR=0;const fitNow=()=>{const b=document.body,big=()=>stage.scrollHeight-stage.clientHeight>innerHeight*.012||stage.scrollWidth-stage.clientWidth>innerWidth*.012;stage.style.removeProperty('--fk');b.classList.remove('ovf');if(!document.documentElement.classList.contains('tv'))return;let k=1;while(k>.55&&big()){k-=.05;stage.style.setProperty('--fk',k.toFixed(2))}if(big())b.classList.add('ovf');nbFit()};
const fit=()=>{cancelAnimationFrame(fitR);fitR=requestAnimationFrame(fitNow)};
/* نوع العرض: عادي، أو مودرن بثلاث أشكال. البكسل يشتغل في العادي بس */
const VW={a:'ليلي',b:'نهاري',c:'مسرح'};let vw='';
function theme(n,quiet,v=vw){if(!TH[n])n='stickers';if(!VW[v]||n==='pixel')v='';if(n===th&&v===vw&&!quiet)return;th=n;vw=v;const d=document.documentElement;d.dataset.th=n+(v?'-m':'');d.className=(n==='pixel'?'':'vx')+(v?` mo m${v}`:'')+(lite?' lite':'')+(OLDS?' nps':'');tvOn();TC[0]=TH[n][1];TC[1]=TH[n][2];World.theme(n);$('#thb').textContent='الشكل: '+TH[n][0];$('#vwb').textContent='العرض: '+(v?'مودرن '+VW[v]:'عادي');if(!quiet)dissolve()}
const spread=()=>{save();if(Net.ok)for(const s in Net.box)if(s!=='h'&&Net.box[s].kind==='idle')Net.put(s,{...Net.box[s],th,vw});if($('.hub')&&!g)hub();snap()};
function setTheme(n){if(!TH[n]||n===th||vw&&n==='pixel')return;S.theme=n;theme(n);spread()}
function setView(v){v=VW[v]?v:'';if(v===vw)return;S.vw=v;if(v)S.vm=v;if(v&&th==='pixel')S.theme='stickers';theme(S.theme,0,v);spread()}
const picker=()=>`<div class="thp" role="group" aria-label="شكل اللعبة">${Object.entries(TH).filter(([k])=>!vw||k!=='pixel').map(([k,v])=>`<button type="button" data-v="Y:${k}" class="${k===th?'on':''}" aria-pressed="${k===th}"><i style="background:${v[3]}"></i><span>${v[0]}</span></button>`).join('')}</div>`;
const viewer=()=>`<div class="vwp"><div class="sgm" role="group" aria-label="نوع العرض">${[['','عادي'],[vw||'m','مودرن']].map(([k,n],i)=>`<button type="button" data-v="V:${k}" class="${!!vw===!!i?'on':''}" aria-pressed="${!!vw===!!i}">${n}</button>`).join('')}</div>${vw?`<div class="sgm" role="group" aria-label="شكل المودرن">${Object.entries(VW).map(([k,n])=>`<button type="button" data-v="V:${k}" class="${k===vw?'on':''}" aria-pressed="${k===vw}">${n}</button>`).join('')}</div>`:''}</div>`;
/* ذوبان بكسلات بين الشاشات */
function dissolve(){if(calm)return;if(th!=='pixel'){const w=$('#wipe');w.className='';void w.offsetWidth;w.className='go';return}const s=Math.max(36,Math.ceil(innerWidth/22)),cells=[],cs=['#120a26','#120a26','#21144a','#4b3399','#ff4fa0','#ffd83d'];for(let y=0;y<innerHeight;y+=s)for(let x=0;x<innerWidth;x+=s)cells.push({x,y,d:Math.random()*.8+.2*(y/innerHeight),c:cs[Math.random()*Math.random()*cs.length|0]});dis={t0:performance.now(),s,cells};kick()}
function burst(x,y,cs,n=36){if(calm)return;if(th!=='pixel')cs=[cs[0],...PAL[th]];if(lite)n=Math.min(n,14);for(let i=0;i<n;i++){const a=Math.random()*6.28,v=3+Math.random()*9;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-5,g:.45,c:cs[i%cs.length],s:[6,8,12][i%3],life:60})}kick()}
function rain(cs){if(calm)return;if(th!=='pixel')cs=[cs[0],...PAL[th]];for(let i=0;i<(lite?45:160);i++)parts.push({x:Math.random()*innerWidth,y:-Math.random()*innerHeight*1.4,vx:Math.random()*2-1,vy:3+Math.random()*4,g:.01,c:cs[i%cs.length],s:[8,10,14][i%3],life:420});kick()}
/* العد التنازلي */
async function count(end='يلا!'){const c=$('#cd');stage.onclick=null;for(const n of[3,2,1]){c.className='on';c.innerHTML=`<span>${n}</span>`;snd('cnt');await sleep(600)}c.className='on t';c.innerHTML=`<span>${end}</span>`;snd('go');await sleep(450);c.className='';snap()}
/* الصورة تنحمل كاملة قبل دورها، وتطلع واضحة من أول لحظة */
const load=u=>new Promise(r=>{const m=new Image();m.onload=()=>{m.decode?m.decode().then(()=>r(m),()=>r(m)):r(m)};m.onerror=()=>r(null);m.decoding='async';m.src=u});
/* صور ويكيميديا وقت اللعب: نجيب روابط دفعة دفعة، وإذا انقطعت نرجع للصور المحلية */
const wpx=()=>!lite&&innerWidth*devicePixelRatio>=1600?1280:960,WU={},zz=ms=>new Promise(r=>setTimeout(r,ms));let wikiBad=0;
const wikiApi=async(h,p)=>{for(let i=0;i<3;i++){try{const c=new AbortController(),t=setTimeout(()=>c.abort(),7000),r=await fetch(`https://${h}/w/api.php?`+new URLSearchParams({action:'query',format:'json',formatversion:2,origin:'*',...p}),{signal:c.signal});clearTimeout(t);if(r.ok)return(await r.json()).query||{}}catch{}await zz(700*(i+1))}return null};
/* شعارات: ar/en:اسم الملف، أو c:رقمه في كومنز، وبعد ~ مكان القص */
const lgk=k=>/^(ar|en|c):([^~]+)/.exec(k),nm=t=>t.replace(/^[^:]*:/,'').replace(/_/g,' ');
function wikiAsk(keys){
  const n0=[...new Set(keys)].filter(k=>!WU[k]),n=n0.filter(k=>!lgk(k)),ids=n.filter(k=>/^\d+$/.test(k)&&+k>9999),ts=n.filter(k=>!ids.includes(k));
  const put=(ks,pr)=>{for(const k of ks)WU[k]=pr.then(o=>{if(!o)delete WU[k];return o?.[k]||null})};
  for(const h of['ar','en','c']){const l=n0.filter(k=>lgk(k)?.[1]===h);for(let i=0;i<l.length;i+=50){const c=l.slice(i,i+50),v=c.map(k=>lgk(k)[2]);put(c,wikiApi(h==='c'?'commons.wikimedia.org':h+'.wikipedia.org',{...(h==='c'?{pageids:v.join('|')}:{titles:v.map(t=>'File:'+t).join('|')}),prop:'imageinfo',iiprop:'url',iiurlwidth:lite?960:1920}).then(q=>{if(!q)return null;const m={};for(const p of q.pages||[])m[h==='c'?p.pageid:nm(p.title)]=p.imageinfo?.[0]?.thumburl;return Object.fromEntries(c.map((k,j)=>[k,m[h==='c'?v[j]:nm(':'+v[j])]]))}))}}
  for(let i=0;i<ids.length;i+=50){const c=ids.slice(i,i+50);put(c,wikiApi('commons.wikimedia.org',{pageids:c.join('|'),prop:'imageinfo',iiprop:'url',iiurlwidth:wpx()}).then(q=>q&&Object.fromEntries((q.pages||[]).map(p=>[p.pageid,p.imageinfo?.[0]?.thumburl]))))}
  for(let i=0;i<ts.length;i+=50){const c=ts.slice(i,i+50);put(c,wikiApi('en.wikipedia.org',{titles:c.join('|'),prop:'pageimages',piprop:'thumbnail',pithumbsize:wpx(),pilimit:50,redirects:1}).then(q=>{if(!q)return null;const m=a=>Object.fromEntries((a||[]).map(y=>[y.from,y.to])),nr=m(q.normalized),rd=m(q.redirects),pg=Object.fromEntries((q.pages||[]).map(p=>[p.title,p.thumbnail?.source]));return Object.fromEntries(c.map(t=>{let u=nr[t]||t;u=rd[u]||u;return[t,pg[u]]}))}))}
}
const wikiLoad=async k=>{wikiAsk([k]);for(let i=0;i<2;i++){const u=await WU[k];const m=u&&await Promise.race([load(u),zz(9000).then(()=>null)]);if(m){m.wk=1;if(lgk(k))m.lg=k.split('~')[1]?.split(',').map(Number)||[0,0,1,1];wikiBad=0;return m}if(!u)break;await zz(1200)}wikiBad++;return null};
function paint(cv,m){
  /* الشعار: كامل في وسط كرت أبيض، بدون ما ينقص منه شي */
  if(m.lg){const W=cv.width=lite?960:1280,H=cv.height=W*.625,x=cv.getContext('2d'),[a,b,w,h]=m.lg,nw=m.naturalWidth,nh=m.naturalHeight,z=Math.min(W*.62/(nw*w),H*.66/(nh*h)),dw=nw*w*z,dh=nh*h*z;x.fillStyle='#fff';x.fillRect(0,0,W,H);x.imageSmoothingQuality='high';x.drawImage(m,nw*a,nh*b,nw*w,nh*h,(W-dw)/2,(H-dh)/2,dw,dh);cv.closest('.frame')?.classList.add('lgo');return}
  const bg=(c,w,h)=>{if(m.wk){c.fillStyle='#fff';c.fillRect(0,0,w,h)}},k=/\.svg$/.test(m.src)?1280/m.naturalWidth:Math.min(1,(lite?960:1280)/m.naturalWidth),W=cv.width=Math.round(m.naturalWidth*k),H=cv.height=Math.round(m.naturalHeight*k),x=cv.getContext('2d');bg(x,W,H);x.drawImage(m,0,0,W,H);const fr=cv.closest('.frame');if(fr&&document.documentElement.classList.contains('tv')){const b=document.createElement('canvas');b.className='bk';b.width=48;b.height=27;b.setAttribute('aria-hidden','true');const z=b.getContext('2d'),r=Math.max(48/W,27/H);bg(z,48,27);z.drawImage(m,(48-W*r)/2,(27-H*r)/2,W*r,H*r);z.fillStyle='#0008';z.fillRect(0,0,48,27);fr.prepend(b)}}
/* شاشة تنتظر: fn(قيمة، إنهاء، الزر) */
const live=(h,t,fn,init)=>new Promise(r=>{show(h,t);let over=false;const done=x=>{if(over)return;over=true;stopT();stage.onclick=null;keyFn=null;cur=null;r(x)};cur=v=>{snd('tap');fn(v,done,null)};stage.onclick=e=>{const b=e.target.closest('[data-v]');if(b&&!b.disabled){snd('tap');fn(b.dataset.v,done,b)}};init?.(done)});
/* ───── شاشة المقدم: الجوال يشوف نفس أزرار الشاشة + الجواب ───── */
let cur=null,hx=null,sid=0,ack=0,sent=0,skey='',stimer=0;
const tell=(ans,extra,inp)=>{hx={ans,extra,inp};snap()};
const hosted=()=>!!Net.on.h;
function snap(){clearTimeout(stimer);stimer=setTimeout(()=>{
  if(!Net.ok)return;const loc=document.body.classList.contains('loc'),tx=e=>e?.textContent.replace(/\s+/g,' ').trim().slice(0,110)||'';
  const o={kind:'host',hs:$('.setup')?1:0,ti:tx(stage.querySelector('h2'))||tx(stage.querySelector('.big'))||tx(stage.querySelector('.fw .nb')),no:tx(stage.querySelector('.note')),loc,ans:hx?.ans||'',ex:hx?.extra||[],inp:!!$('form.ans')&&(!hx?.extra||!!hx.inp)&&!loc,
    b:loc||$('#cd').className||document.body.classList.contains('vs')?[]:[...stage.querySelectorAll('[data-v]')].filter(b=>!b.disabled&&!b.closest('.hro')&&!(hx?.extra&&b.closest('.gb,.gsg'))&&!['own','cr','solo','rz','two','D0','D1','wq'].includes(b.dataset.v)).slice(0,24).map(b=>[b.dataset.v,(b.getAttribute('aria-label')||tx(b)).slice(0,60),/\b(main|c0|c1)\b/.exec(b.className)?.[1]||'',b.closest('.grp')?.dataset.t||'']),
    g:!!g,on:S.on,sc:[0,1].map(t=>[S.t[t].n,g?g[t]:S.t[t].w]),ck:!!T,run:!!T?.run,duo:!!S.duo,sc2:stage.querySelector('.cats')?'c':stage.querySelector('.board')?'b':'',mu:!S.mute,au:ac?.state==='running',me:!S.nomem,li:lite,th,vw,gm:document.body.dataset.g,rec:rec.map(x=>[x.k,x.a,isBad(x.k)]),nb:Object.keys(S.bad||{}).length};
  if(blOn){blOn=false;let z=0;o.bl=Object.entries(S.bad||{}).reverse().map(([k,[d,a]])=>[k,d,a]).filter(x=>(z+=x.join().length+12)<4500)}
  if(o.hs){o.t=S.t.map(x=>({n:x.n,p:x.p}));o.target=S.target}
  const k=JSON.stringify(o);const fresh=k!==skey;if(fresh){skey=k;sid++}if(fresh||ack!==sent){sent=ack;Net.put('h',{...o,sid,ack,left:T?Math.ceil(T.left):0})}},50)}
function cmd(m){const v=m.v;if(!v)return;ack=m.id;snap();
  if(v.c==='D0'||v.c==='D1'){if(!S.on){setMode(+v.c[1]);home()}return snap()}
  if(v.setup){if(S.on)return;for(const t of[0,1]){S.t[t].n=String(v.setup.n?.[t]||'').trim().slice(0,16)||S.t[t].n;if(!S.duo)S.t[t].p=String(v.setup.p?.[t]||'').slice(0,120)}S.target=Math.min(S.duo?3:6,Math.max(S.duo?1:2,v.setup.target|0));return begin()}
  const c=String(v.c||'');
  if(/^S[01][+-]$/.test(c)){const t=+c[1],d=c[2]==='+'?1:-1;if(g)g[t]=Math.max(0,g[t]+d);else S.t[t].w=Math.max(0,S.t[t].w+d);save();snd('tap');bar();return snap()}
  if(c==='T'){$('#clk:not(:disabled)')?.click();return snap()}
  if(c==='M')return sndT();if(c==='E'){S.nomem=!S.nomem;save();skey='';return snap()}if(c==='L')return liteT();
  if(c==='BL'){blOn=true;skey='';return snap()}
  if(c.startsWith('F:')){const k=c.slice(2),x=rec.find(x=>x.k===k),b=stage.querySelector('[data-v=bad]:not(:disabled)');if(isBad(k)){delete S.bad[k];save()}else if(x===rec[0]&&b)b.click();else if(x)mark(x);return snap()}
  if(c[0]==='Y')return setTheme(c.slice(2));
  if(c.startsWith('V:'))return setView(c[2]==='m'?S.vm||'a':c[2]);
  if(c==='X'){if(g)hub();return}
  if(v.sid!==sid)return;
  if(typeof v.a==='string'&&$('#a')&&!document.body.classList.contains('loc'))$('#a').value=v.a.slice(0,40);
  if(hx?.extra?.some(x=>x[0]===c))return cur?.(c);
  [...stage.querySelectorAll('[data-v]')].find(b=>b.dataset.v===c&&!b.disabled)?.click()}
new MutationObserver(l=>{if(l.some(m=>!m.target.closest?.('#clk')))snap();if(l.some(m=>m.type==='childList'&&!m.target.closest?.('#clk,#rl')))fit()}).observe(stage,{childList:true,subtree:true,attributes:true,attributeFilter:['disabled','class']});
/* نسخة جديدة على الموقع؟ الشاشة تحدّث نفسها، بس وهم مو وسط لعبة */
if(!isPhone&&/^http/.test(location.protocol)){let ver='';const chk=async()=>{if(document.hidden)return;try{const v=(await fetch('game.js',{method:'HEAD',cache:'no-store'})).headers.get('etag');if(!v)return;ver||=v;if(v!==ver&&!g&&!document.fullscreenElement&&!document.body.classList.contains('vs')&&!stage.querySelector('.fin,.aw,.gls')&&!document.activeElement?.matches('input')){save();location.reload()}}catch{}};chk();setInterval(chk,45000);document.addEventListener('visibilitychange',chk)}
Net.hostCb=m=>{if('up'in m){document.body.classList.toggle('hosted',m.up);skey='';fit();if(!S.on)home();else if($('.lobs'))lobby();snap()}else cmd(m)};
Net.byeCb=()=>{gen++;stopT();document.body.classList.remove('lost');stage.innerHTML='<div class="c"><h2>اللعبة انفتحت في صفحة ثانية</h2><p class="note">عشان ما تتلخبط الجوالات، تشتغل من شاشة وحدة بس</p><button class="main" onclick="location.reload()">كمّلها هنا</button></div>'};
const wait=(h,t)=>live(h,t,(v,d)=>d(v));
/* زر الضغط: من الجوالات أو الكيبورد. only: رقم اللاعب لو المواجهة بين اثنين بس */
const buzzOn=(d,only,ttl)=>{keyFn=e=>{if(e.code==='KeyA')d(0);if(e.code==='KeyL')d(1)};if(Net.ok){for(const s in Net.on)if(Net.on[s]&&s!=='h'){const[a,b]=s.split('-');if(+b<cnt(+a)&&(only==null||+b===only%cnt(+a)))put(+a,+b,{kind:'buzz',ttl})}Net.cb=m=>{if('id'in m&&m.v&&m.id===Net.box[m.from]?.id)d(+m.from[0])}}};
const sleep=ms=>{const q=gen;return new Promise(r=>setTimeout(()=>q===gen&&r(),ms))};
const setHot=v=>{if(document.body.classList.contains('hot')!==v)document.body.classList.toggle('hot',v);};
function stopT(){if(T)clearInterval(T.iv);T=null;setHot(false)}
function startT(sec,end,max=sec){stopT();const m=T={left:sec,run:true,last:performance.now()};let sh=-1,nt=0;const f=()=>{const n=performance.now();if(m.run)m.left-=(n-m.last)/1e3;m.last=n;const c=$('#clk'),s=Math.max(0,Math.ceil(m.left));if(c)$('#tb').style.transform=`scaleX(${Math.max(0,m.left/max)})`;if(c&&s!==sh){$('#cn').textContent=s;c.classList.toggle('low',s<=5);sh=s}const h=m.run&&m.left<=5&&m.left>0&&max>5;setHot(h);if(h&&n>=nt){snd('tick');nt=n+(m.left>3?500:m.left>1.5?250:125)}if(m.left<=0){stopT();snd('end');end()}};m.iv=setInterval(f,lite?200:100);f()}
const CLK='<button id="clk" type="button" title="اضغط لإيقاف الوقت أو تكميله" aria-label="المؤقت، اضغط للإيقاف أو التكميل"><span id="cn"></span><u><i id="tb"></i></u></button>';
const pass=(name,t,note='لا أحد ثاني يشوف الشاشة')=>(dissolve(),wait(`<div class="c"><p class="note">عطوا الجهاز لـ</p><p class="big">${esc(name)}</p><p class="note">${note}</p><button class="main" data-v="1">أنا ${esc(name)}، وريني</button></div>`,t));
/* الشاشات السرية: نفسها تشتغل على الجوال أو على الجهاز الرئيسي */
/* الرسم على الجوال: ink اللوح الشغال، inkTo الغرفة والكرسي، inkIn الرسايل العابرة */
let ink=null,inkTo=['',''],inkIn=null;
const ASK={
  text:(p,t)=>live(`<div class="c">${CLK}<p class="note">${esc(p.ty)}</p><h2>${esc(p.q)}</h2><form class="ans"><input id="a" maxlength="40" autocomplete="off" autofocus aria-label="جوابك"><button class="main" data-v="1">أرسل</button></form></div>`,t,(v,d)=>{const x=$('#a').value.trim();if(x)d(x)},d=>startT(25,()=>d($('#a').value.trim()))),
  num:(p,t)=>{const val=p.val??'',ok=x=>/^\d{1,9}$/.test(x);return live(`<div class="c">${CLK}<p class="note">${p.from?`${esc(p.from)} قال ${+val}. ترفعه، تنزله ولا تثبته؟`:'اكتب تخمينك'}</p><h2>${esc(p.q)}</h2><form class="ans"><input id="a" inputmode="numeric" autocomplete="off" value="${esc(val)}" autofocus aria-label="الرقم"><button class="main" data-v="1">ثبّت</button></form></div>`,t,(v,d)=>{const x=digits($('#a').value).trim();if(ok(x))d(+x)},d=>startT(40,()=>{const x=digits($('#a').value).trim();d(ok(x)?+x:+val||0)}))},
  pick:(p,t)=>wait(`<div class="c"><p class="note">جاوب عن نفسك بصدق</p><h2>${esc(p.q)}</h2><div class="opts">${p.o.map((x,i)=>`<button class="alt" data-v="${i}">${esc(x)}</button>`).join('')}</div></div>`,t),
  split:(p,t)=>split(p.q,p.o,p.total,p.step,p.unit,p.sec,t),
  show:(p,t)=>wait(`<div class="c"><p class="note">${esc(p.ttl)}</p><p class="big fit">${esc(p.big)}</p><p class="note">${esc(p.sub||'')}</p><button class="main" data-v="1">${esc(p.btn||'شفتها')}</button></div>`,t),
  act:(p,t)=>wait(`<div class="c"><p class="note">مثّلها بدون كلام</p><p class="big fit">${esc(p.big)}</p><div class="row"><button class="main" data-v="1">عرفوها</button><button data-v="">أجّلها</button></div></div>`,t),
  word:(p,t)=>wait(`<div class="c skw"><h2>وش بترسم؟</h2><div class="wds">${p.o.map((x,i)=>`<button class="lv l${i+1}" data-v="${i}"><small>${['سهلة، بنقطة','وسط، بنقطتين','صعبة، بثلاث'][i]}</small><b>${esc(x)}</b></button>`).join('')}</div></div>`,t),
  draw:(p,t)=>live(`<div class="pad"><header><div><small>ارسم</small><b>${esc(p.big)}</b></div><span id="pt" role="timer" aria-label="الوقت الباقي"></span></header><div class="skb"><canvas id="bd" aria-label="لوح الرسم"></canvas></div>${inkBar()}<div class="row"><button class="main" data-v="1">عرفوها</button><button data-v="">غيّرها</button></div></div>`,t,
    /* تغيير الكلمة يبي ضغطتين، عشان ما تضيع الرسمة بالغلط */
    (v,d,b)=>{if(!v&&!b?.dataset.s){b.dataset.s=1;b.textContent='متأكد؟';setTimeout(()=>{if(b.isConnected){delete b.dataset.s;b.textContent='غيّرها'}},2200);return}ink?.push();d(v)},
    ()=>{document.body.classList.add('dr');const P=ink=inkOn(stage,$('#bd'),{send:(s,o)=>Net.ink(...inkTo,{g:p.id,s,o})});let left=p.left??null,run=!!p.run;
      const f=()=>{const e=$('#pt');if(!e||P!==ink)return clearInterval(iv);if(left!==null){e.textContent=Math.max(0,Math.ceil(left));e.classList.toggle('low',left<=10);e.classList.toggle('off',!run)}if(run)left-=.25},iv=setInterval(f,250);f();
      inkIn=m=>{if(m.d?.g===p.id)P.restore(m.d.o);if(m.e?.g===p.id){left=m.e.left;run=m.e.run;f()}}}),
  buzz:(p,t)=>wait(`<div class="c"><p class="note">${esc(p.ttl||'عرفت العبارة؟')}</p><button class="bz bzr c${t}" data-v="1" aria-label="اضغط"><i></i></button><p class="note">${esc(p.name||'')}</p></div>`,t).then(v=>{try{navigator.vibrate?.([80,40,160])}catch{}show2('bell');return v})};
const clean=(p,v)=>{if(p.kind==='text')return String(v??'').slice(0,40);if(p.kind==='num')return Number.isInteger(v)&&v>=0&&v<1e9?v:+p.val||0;if(p.kind==='pick')return Math.min(p.o.length-1,Math.max(0,v|0))||0;if(p.kind==='split'){const a=p.o.map((_,i)=>Math.max(0,Array.isArray(v)?v[i]|0:0));return a.reduce((x,y)=>x+y,0)<=p.total?a:p.o.map(()=>0)}return v?'1':''};
const seatCard=(t,k,st)=>`<div class="seat t${t}"><b>${esc(pl(t,k))}</b>${st==='ok'?`<div class="okk"><i class="tk"></i>وصل</div>`:Net.on[seat(t,k)]?`<div class="okk wt"><i class="tk w"></i>يجاوب…</div>`:Net.qr(seat(t,k))}<small>${st==='ok'?'جاوب من جواله':Net.on[seat(t,k)]?'السؤال على جواله':'صوّر الباركود بجوالك'}</small>`;
const roomNote=()=>Net.mode==='room'?'<p class="note">داخل Claude: الجوال لازم يكون مسجل دخول ومشاركة معه الصفحة</p>':'';
/* items: [{t,k,spec,note}] ترجع الأجوبة بالترتيب */
async function secret(items,ttl='الأسئلة على الجوالات',ans=''){
  const res=items.map(()=>undefined),local=async i=>{const x=items[i];document.body.classList.add('loc');await pass(pl(x.t,x.k),x.t,x.note);const v=await ASK[x.spec.kind](x.spec,x.t);document.body.classList.remove('loc');return clean(x.spec,v)};
  if(!Net.ok){for(let i=0;i<items.length;i++)res[i]=await local(i);return res}
  const ids=items.map(x=>put(x.t,x.k,x.spec)),left=()=>res.some(x=>x===undefined);let poke=null;
  const cb=Net.cb=m=>{const i=items.findIndex((x,j)=>seat(x.t,x.k)===m.from&&ids[j]===m.id);if(i>=0&&res[i]===undefined){res[i]=clean(items[i].spec,m.v);snd('ok')}poke?.()};
  dissolve();
  while(left()){
    const same=items.every(x=>x.t===items[0].t)?items[0].t:null;
    const cards=()=>items.map((x,i)=>`${seatCard(x.t,x.k,res[i]!==undefined?'ok':'')}${res[i]===undefined?`<button class="sm" data-v="L${i}" aria-label="${esc(pl(x.t,x.k))}: جاوب من الشاشة">جاوب من هنا</button>`:''}</div>`).join('');
    const v=await live(`<div class="c"><h2>${ttl}</h2><div class="seats" id="ss">${cards()}</div>${roomNote()}</div>`,same,(v,d)=>d(v),d=>{if(ans)tell(ans);poke=()=>{if(!left())setTimeout(()=>d(''),500);const e=$('#ss');if(e)e.innerHTML=cards()}});
    poke=null;if(v[0]==='L'){const i=+v.slice(1);if(res[i]===undefined){put(items[i].t,items[i].k,{kind:'idle'});const a=await local(i);res[i]=a}}
  }
  if(Net.cb===cb)Net.cb=null;return res}
/* الممثل جاهز؟ ترجع true إذا كلمته بتطلع على جواله */
async function ready(t,k,sub,vb='يمثل'){
  if(!Net.ok){await pass(pl(t,k),t,sub);return false}
  dissolve();const s=seat(t,k);
  const v=Net.on[s]?'1':await live(`<div class="c"><h2>${esc(pl(t,k))} ${vb}</h2><div class="seats">${seatCard(t,k,'')}</div></div><button class="alt" data-v="">بدون جوال، من هذي الشاشة</button>${roomNote()}</div>`,t,(v,d)=>d(v),d=>{Net.cb=m=>{if(m.from===s&&m.up)d('1')}});
  Net.cb=null;if(v){await wait(`<div class="c"><p class="note">الكلمات بتطلع على جواله بس</p><h2>${esc(pl(t,k))}، جاهز؟</h2><button class="main" data-v="1">جاهز</button></div>`,t);return true}
  document.body.classList.add('loc');await pass(pl(t,k),t,sub);document.body.classList.remove('loc');return false}
const all=async(txt,t,b='كملوا')=>{const v=await wait(`<div class="c">${txt}<button class="main" data-v="1" autofocus>${b}</button></div>`,t);if(b.includes('ابدأ'))await count();return v};
/* الذاكرة: كل سؤال طلع ما يرجع إلا إذا خلصت قائمته كلها */
function draw(id,arr,n,no=()=>false){let u=(S.used[id]||[]).filter(i=>i<arr.length),free=shuf(arr.map((_,i)=>i).filter(i=>!u.includes(i)&&!no(arr[i]))),k=free.slice(0,n);if(k.length<n){u=[...k];const m=shuf(arr.map((_,i)=>i).filter(i=>!u.includes(i)&&!no(arr[i]))).slice(0,n-k.length);k=[...k,...m];u=[]}S.used[id]=[...u,...k];save();return k.map(i=>arr[i])}
const deckLen=d=>d.gen?0:d.d.split('|').length+(WIKI[d.n]?WIKI[d.n].split('|').length:0);
const REB1=REB.filter(x=>x.split('|')[2]==='1'),REB2=REB.filter(x=>x.split('|')[2]!=='1');
/* تساهل بسيط في الإملاء */
const near=(a,b)=>{if(a===b)return true;if(Math.min(a.length,b.length)<4)return false;if(a.includes(b)||b.includes(a))return true;if(Math.abs(a.length-b.length)>1)return false;let i=0,j=0,e=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++}else{if(++e>1)return false;if(a.length>b.length)i++;else if(a.length<b.length)j++;else{i++;j++}}}return e+(a.length-i)+(b.length-j)<=1};
const BANK={reb1:REB1,reb2:REB2,hint:HINT,bid:BID,code:CODE,act:ACT,sk1:SKETCH[0],sk2:SKETCH[1],sk3:SKETCH[2],hide:HIDE,same:SAME,diff:DIFF,coin:COIN,coinx:COINX,num:NUM,numx:NUMX,pref:PREF,risk:RISK,...Object.fromEntries(Object.entries(FEUD).map(([k,v])=>['fd_'+k,v]))};
const bankSize=()=>Object.values(BANK).reduce((a,x)=>a+x.length,0)+DECKS.reduce((a,d)=>a+deckLen(d),0);
const bankUsed=()=>Object.values(S.used).reduce((a,x)=>a+x.length,0);
const sums=()=>Array.from({length:60},()=>{const r=n=>1+Math.random()*n|0,k=r(4);if(k===1){const a=10+r(80),b=5+r(40);return[`${a} + ${b}`,a+b]}if(k===2){const a=30+r(60),b=r(28);return[`${a} − ${b}`,a-b]}if(k===3){const a=1+r(11),b=1+r(11);return[`${a} × ${b}`,a*b]}const b=1+r(9),c=1+r(9);return[`${b*c} ÷ ${b}`,c]}).map(([a,b])=>({q:a,a:String(b),ltr:1}));
let streak=[0,0],shT=0;
const pickOne=a=>a[Math.random()*a.length|0];
function shout(tx,c='var(--yt)',big){const e=$('#sh');clearTimeout(shT);e.innerHTML=`<span style="--sc:${c};--ln:${Math.max(4,tx.replace(/&[^;]+;/g,"x").length)}" class="${big?'big2':''}">${tx}</span>`;shT=setTimeout(()=>e.innerHTML='',big?1300:950);if(big){document.body.classList.remove('shake');void document.body.offsetWidth;document.body.classList.add('shake')}}
const good=t=>{streak[t]++;streak[1-t]=0;const k=streak[t];if(k>=3&&!(S.hot?.k>=k))S.hot={t,k};if(k>=3){shout(`ستريك ${k}`,TC[t],1);snd('win');burst(innerWidth/2,innerHeight/2,[TC[t],'#fff','#ffd83d'],50)}else shout(pickOne(['كفو!','كفووو!','أسطورة!','وحش!','يا سلام!']),TC[t])};
const bad=t=>{if(t===0||t===1)streak[t]=0;shout(pickOne(['راحت عليك','ضيعتها!','يا خسارة','لا لا لا!']),'#ff304a');snd('boo')};
/* النقاط تطير من وسط الشاشة لنتيجة صاحبها */
const fly=(t,n)=>{const to=$(`#h${t} i`);if(calm||!to||!document.body.animate)return;const e=document.createElement('b');e.className='fly';e.dir='ltr';e.textContent='+'+n;e.style.background=TC[t];document.body.append(e);const a=e.getBoundingClientRect(),b=to.getBoundingClientRect(),X=innerWidth/2-a.width/2,Y=innerHeight*.46,x=b.left+b.width/2-a.width/2,y=b.top+b.height/2-a.height/2;e.animate([{transform:`translate(${X}px,${Y+60}px) scale(.3)`,opacity:0},{transform:`translate(${X}px,${Y}px) scale(1.25)`,opacity:1,offset:.28,easing:'ease-in'},{transform:`translate(${X}px,${Y}px) scale(1.1)`,opacity:1,offset:.45,easing:'cubic-bezier(.5,0,.9,.6)'},{transform:`translate(${x}px,${y}px) scale(.5)`,opacity:.9}],{duration:900,easing:'cubic-bezier(.2,1.3,.4,1)'}).onfinish=()=>e.remove()};
const add=(t,n,quiet)=>{g[t]+=n;snd(n?'ok':'no');bar();if(!quiet)n?good(t):bad(t);if(n){fly(t,n);const h=$('#h'+t),b=h.getBoundingClientRect();h.classList.remove('bump');void h.offsetWidth;h.classList.add('bump');burst(b.left+b.width/2,b.top,[TC[t],'#fff','#ffd83d'])}};

/* شعار النادي من ويكيبيديا. إذا ما تحمل نعيد مرة، وبعدها درع فاضي */
const curl=p=>p.replace(/^~/,'https://thumb.wikimedia.org/wikipedia/').replace(/^\^/,'https://upload.wikimedia.org/wikipedia/'),
  crest=p=>`<img class="cre" src="${esc(curl(p))}" alt="" referrerpolicy="no-referrer" onerror="if(!this.dataset.r){this.dataset.r=1;const s=this.src;this.removeAttribute('src');setTimeout(()=>this.src=s,1500)}else{this.onerror=null;this.src='crest.svg'}">`;
const script=f=>new Promise((r,z)=>{const s=document.createElement('script');s.src=f;s.onload=()=>r();s.onerror=()=>{s.remove();z()};document.head.append(s)}),
  need=async f=>{for(;;)try{return await script(f)}catch{await zz(1500)}};
let WD=null;const whoLoad=()=>WD??=Promise.all([BL.load(),need('who.js')]).then(()=>({C:WHO.C,P:WHO.P.split('\n').map(l=>{const[i,n,sa,c]=l.split('|');return{i:+i,n:+n,sa:+sa,c:c.split(',').map(x=>{const[k,y]=x.split(':');return{k:+k,y:y.replace('*',''),ln:y.endsWith('*')}})}})}));
/* بيانات جدول اللاعبين: ما تتحمل إلا إذا لعبوها */
const BL={K:null,N:[],load(){return this.p??=new Promise((r,z)=>{const s=document.createElement('script');s.src='ball.js';s.onload=()=>{this.init(window.BALL);r()};s.onerror=()=>{this.p=null;s.remove();setTimeout(()=>this.load().then(r,z),1500)};document.head.append(s)})},
  /* هيكل الاسم بدون حروف العلة: غوارديولا = جوارديولا = قوارديولا */
  sk:x=>norm(x).replace(/[غقجك]/g,'ج').replace(/[ثط]/g,'ت').replace(/[ذض]/g,'د').replace(/[سصزظش]/g,'س').replace(/[ڤپ]/g,'ف').replace(/[اويىءئؤه]/g,'').replace(/(.)\1+/g,'$1'),
  runs(x){const w=x.split(/[\s\-–]+/).map(norm).filter(Boolean),o=[];for(let i=0;i<w.length;i++)for(let j=i+1;j<=w.length;j++)o.push(w.slice(i,j).join(''));return o},
  init(D){this.K=D.K;this.G=D.G;this.B=D.B;this.S=D.K.map(()=>[]);this.H=D.K.map(()=>new Set());const ix={};[...D.A].forEach((c,i)=>ix[c]=i);this.R=[];D.P.split('\n').forEach((l,i)=>{const p=l.lastIndexOf('|'),n=l.slice(0,p).split('/');this.N.push(n[0]);this.R.push(n);for(const c of l.slice(p+1)){this.S[ix[c]].push(i);this.H[ix[c]].add(i)}})},
  both(a,b){return this.S[a].filter(i=>this.H[b].has(i))},
  /* صعوبة الخانة: 3 نجوم كثير، 2 وسط، 1 صعب، 0 ما تصلح */
  lv(a,b){const k=a<b?a+'-'+b:b+'-'+a,c=this.C??={};if(c[k]!=null)return c[k];const s=this.both(a,b),n=x=>s.filter(i=>i<this.B[x]).length,mn=Math.min(this.S[a].length,this.S[b].length);return c[k]=s.length>.72*mn?0:n(0)>=3?3:n(1)>=3?2:n(2)>=3?1:0},
  make(m){const K=this.K,all=K.map((_,i)=>i),ty=i=>K[i][1],sa=['hil','nas','itt','ahl'],SA=m==='s',L=SA?1:+m,rc=new Set(S.gk||[]);
    for(let z=0;z<6000;z++){const old=z<3000?rc:new Set(),pool=shuf(all.filter(i=>!old.has(i))),cl=pool.filter(i=>ty(i)==='c'),top=(SA?[...cl.filter(i=>sa.includes(K[i][3])).slice(0,2),...cl.filter(i=>!sa.includes(K[i][3])).slice(0,1)]:cl.slice(0,3)),side=[];if(top.length<3)continue;
      for(const k of pool){if(side.length===3)break;if(top.includes(k))continue;const q=ty(k);if(q==='c'&&side.some(x=>ty(x)==='c')||q==='l'&&side.some(x=>ty(x)==='l')||q==='p'&&side.some(x=>ty(x)==='p')||q==='n'&&side.filter(x=>ty(x)==='n').length>1)continue;if(top.every(a=>this.lv(a,k)>=L))side.push(k)}
      if(side.length<3)continue;
      /* الصعب يكون صعب فعلا */
      if(!SA&&L<3&&top.flatMap(a=>side.map(b=>this.lv(a,b))).filter(x=>x===L).length<(L===1?3:3))continue;
      const r=[shuf(top),shuf(side)];if(Math.random()<.3)r.reverse();S.gk=[...r.flat(),...(S.gk||[])].slice(0,12);save();return{top:r[0],side:r[1]}}
    S.gk=[];return this.make(SA?'s':3)},
  /* أول واحد يطابق: بالضبط، بعدها جزء من الاسم، بعدها غلطة إملاء */
  find(x,l){const a=norm(x),k=this.sk(x),mk=l?2:3;l??=this.N.map((_,i)=>i);if(a.length<2)return-1;
    let i=l.find(i=>this.R[i].some(n=>norm(n)===a));if(i>=0)return i;
    if(a.length>2){i=l.find(i=>this.R[i].some(n=>this.runs(n).includes(a)));if(i>=0)return i}
    if(k.length>mk){i=l.find(i=>this.R[i].some(n=>{const q=n.split(/[\s\-–]+/);for(let s=0;s<q.length;s++)for(let e=s+1;e<=q.length;e++)if(this.sk(q.slice(s,e).join(' '))===k)return true;return false}));if(i>=0)return i}
    if(a.length>4){i=l.find(i=>this.R[i].some(n=>this.runs(n).some(z=>z.length>4&&Math.abs(z.length-a.length)<2&&z[0]===a[0]&&near(z,a))));if(i>=0)return i}return-1},
  sug(x){const a=norm(x);if(a.length<2)return[];this.Q??=this.R.map(n=>{const o=new Set();for(const y of n){const w=y.split(/[\s\-–]+/).map(norm).filter(Boolean);for(let i=0;i<w.length;i++)o.add(w.slice(i).join(''))}return[...o]});const o=[];for(let i=0;i<this.Q.length&&o.length<5;i++)if(this.Q[i].some(z=>z.startsWith(a)))o.push(i);return o},
  ic(k){const[,t,f,q]=this.K[k];if(t==='c'&&this.G?.[q])return crest(this.G[q]);if(t==='p'){const y={G:46,D:34,M:22,F:7}[f],h={G:11,D:11,M:11,F:13}[f];return`<svg viewBox="0 0 48 64" aria-hidden="true"><rect x="2" y="2" width="44" height="60" rx="4" fill="#1f8a4a"/><rect x="5" y="${y}" width="38" height="${h}" rx="3" fill="#ffd257"/><g fill="none" stroke="#fff" stroke-width="1.800" opacity=".85"><rect x="2" y="2" width="44" height="60" rx="4"/><path d="M2 32h44M15 2v9h18V2M15 62v-9h18v9"/><circle cx="24" cy="32" r="6"/></g></svg>`}if(t==='n')return`<img src="flags/${f}.svg" alt="">`;if(t==='l')return f==='w'?'<img class="bl" src="em/26bd.svg" alt="">':`<i class="lg"><img src="flags/${f}.svg" alt=""><img class="bl" src="em/26bd.svg" alt=""></i>`;
    if(t==='b')return'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="27" r="22" fill="#f2bb3c" stroke="#9a6512" stroke-width="3"/><path d="M32 17l9 7-3 10H26l-3-10zM32 17V6M41 24l11-4M38 34l7 10M26 34l-7 10M23 24l-11-4" fill="#c98a1c" stroke="#9a6512" stroke-width="2.5"/><path d="M20 52h24l4 10H16z" fill="#8a5a12"/></svg>';
    if(t==='t')return f==='g'?CUP:CUP.replaceAll('#f2bb3c','#dfe6ee').replaceAll('#c98a1c','#9aa7b6').replaceAll('#8a5a12','#4d5866');
    const P='M20 6l-16 9 6 15 7-3v31h30V27l7 3 6-15-16-9c-2 5-5 7-12 7s-10-2-12-7z',m=/^[|!/]/.test(f)?f[0]:'',[a,b]=f.slice(m?1:0).split(','),id='kt'+k;
    return`<svg class="kt" viewBox="0 0 64 64" aria-hidden="true"><clipPath id="${id}"><path d="${P}"/></clipPath><g clip-path="url(#${id})"><path fill="${a}" d="M0 0h64v64H0z"/>${b?m==='|'?`<path fill="${b}" d="M17 0h6v64h-6zM29 0h6v64h-6zM41 0h6v64h-6zM0 0h10v64H0zM54 0h10v64H54z"/>`:m==='!'?`<path fill="${b}" d="M24 0h16v64H24z"/>`:m==='/'?`<path fill="${b}" d="M17 0h47v64z"/>`:`<path fill="${b}" d="M0 0h11v64H0zM53 0h11v64H53zM20 4h24v8H20z"/>`:''}</g><path d="${P}" fill="none" stroke="#ffffff73" stroke-width="2" stroke-linejoin="round"/></svg>`}};
/* ───── الألعاب ───── */
const PLAY={
/* ═══ ألغاز البدو ═══ */
async poem(){
  if(!window.POEM)await need('poem.js');
  const Q=POEM.split('\n').map(l=>{const[l0,a,x,y,h,e,src]=l.split('|'),A=a.split('/');return{l:+l0,a:A[0],A,v:[...x.split('~'),...y.split('~')].filter(Boolean),h,e,src}}),got=new Set(),by=(l,n)=>{const o=draw('poem'+l,Q.filter(q=>q.l===l),n,q=>got.has(norm(q.a)));o.forEach(q=>got.add(norm(q.a)));return o},
    md=await wait(`<div class="c"><h2>أي ألغاز تبون؟</h2><div class="lvs">${[['n','شاعر بدون مليون','قصايد قناة سعيد','l1'],['t','تراث العرب','أبيات عمرها مئات السنين','l3'],['m','مشكّل','من الاثنين','l2']].map(([v,a,b,k])=>`<button data-v="${v}" class="lv ${k}" aria-label="${a}"><b>${a}</b><small>${b}</small></button>`).join('')}</div></div>`),qs=md==='t'?by(4,8):md==='m'?[...by(1,2),...by(2,2),...by(4,3),...by(3,1)]:[...by(1,3),...by(2,3),...by(3,2)],N=qs.length,G0=gen,TOT=90;
  await all(`<h2>ألغاز البدو</h2><p class="note">الحل مخفي بين الأبيات. اللي يعرفه يضغط الجرس، والغلط يوقفكم 5 ثواني بس. كل لغز أصعب من اللي قبله</p>`,null,'ابدأ');
  for(let r=0;r<N;r++){
    const q=qs[r],last=r===N-1,P=last?2:1;let left=TOT,hn=0,w=null,end=0,fr=1,T0=null,tried=[];const lock=[0,0],
      vs=(x='')=>`<div class="pv ${fr?'fr':''} ${x}"><i class="sd" aria-hidden="true"></i>${q.v.map((s,i)=>i%2?'':`<div class="pb"><span>${esc(s)}</span><span>${esc(q.v[i+1])}</span></div>`).join('')}<i class="sd" aria-hidden="true"></i></div>`,
      hint=()=>[hn>0?`<span>تلميح: ${esc(q.h)}</span>`:'',hn>1?`<b>${q.a.split(' ').map(x=>x.startsWith('ال')&&x.length>3?'ال'+x[2]+' _'.repeat(x.length-3):x[0]+' _'.repeat(x.length-1)).join('   ')}</b>`:''].join(''),
      top=`<div class="rbt"><span>اللغز ${r+1} من ${N}${last?'، دبل بوينت':''}</span><b>+${P}</b></div>`;
    while(w===null&&!end){
      const v=await live(`<div class="c pm"><h2 class="vh">اللغز ${r+1}</h2>${top}${vs()}<p class="note wn" id="wn">${hint()}</p><div class="buzz"><button data-v="0">${tn(0)}</button><button data-v="1">${tn(1)}</button></div><p class="note pt" id="pt">${tried.length?'غلط: '+tried.map(esc).join('، '):''}</p><div class="row">${CLK}<button data-v="k">تلميح</button><button data-v="s">محد عرفه</button></div></div>`,null,
        (v,d)=>{if(v==='k'){hn=Math.min(2,hn+1);$('#wn').innerHTML=hint();snd('bell');if(hn>1)stage.querySelector('[data-v=k]')?.remove();return snap()}if(v==='s')return d('s');T0?.(+v)},d=>{
          const hit=t=>{t=+t;if(Date.now()<lock[t])return;if(T)left=T.left;d(String(t))};T0=hit;
          tell(q.a);buzzOn(hit,null,'عرفت اللغز؟ اضغط الجرس');startT(left,()=>d('s'),TOT);
          const iv=setInterval(()=>{if(!$('#pt')||gen!==G0)return clearInterval(iv);
            for(const t of[0,1]){const b=stage.querySelector(`.buzz [data-v="${t}"]`),k=Math.ceil((lock[t]-Date.now())/1000);if(b){b.classList.toggle('lk',k>0);b.textContent=k>0?`${tn(t)} ${k}`:tn(t)}}
            if(!T)return;const h=T.left<=35?2:T.left<=62?1:0;if(h>hn){hn=h;$('#wn').innerHTML=hint();snd('bell');if(hn>1)stage.querySelector('[data-v=k]')?.remove();snap()}},200)});
      Net.cb=null;T0=null;idle();fr=0;if(v==='s'){end=1;break}
      const t=+v;show2('bell');shout(tn(t),TC[t],1);
      const ok=await live(`<div class="c pm"><h2 class="vh">${tn(t)}</h2>${top}${vs()}<p class="note wn">${hint()}</p><div class="wg">${CLK}<div><h3>${tn(t)}</h3><p class="note">وش الحل؟</p></div><form class="ans"><input id="a" maxlength="40" autocomplete="off" autofocus placeholder="اكتبوا الحل" aria-label="الحل"><button class="main" data-v="go">جاوبوا</button></form></div></div>`,t,(v,d)=>{
          const a=$('#a').value.trim();if(v==='y!')return d(1);if(v==='n!'){if(a)tried.push(a);return d(0)}
          const x=norm(a);if(x.length<2)return;if(q.A.some(n=>{n=norm(n);return n===x||x.length>3&&near(n,x)}))return d(1);tried.push(a);d(0)},
        d=>{tell(q.a,[['y!','صح','main'],['n!','غلط','c0']],1);startT(15,()=>d(0))});
      if(ok)w=t;else{lock[t]=Date.now()+5900;show2('wrong');shout('غلط!','var(--shn)');await zz(900);await still(G0)}}
    const give=x=>{add(x,P);show2('clap')};if(w!==null)give(w);
    const z=await live(`<div class="c pm pe">${top}${vs('lit')}<div class="ps"><small>الحل</small><h2>${esc(q.a)}</h2><p>${esc(q.e)}</p>${q.src?`<em>${esc(q.src)}</em>`:''}</div><div class="row"><button class="main" data-v="" autofocus>${last?'النتيجة':'اللغز اللي بعده'}</button>${w===null?[0,1].map(t=>`<button class="c${t}" data-v="${t}">${tn(t)} ${ww('جابوه','جابه')}</button>`).join(''):''}</div></div>`,w,(v,d)=>d(v));
    if(z!=='')give(+z);
  }
},
/* ═══ مين أنا؟ ═══ */
async who(){
  const lv=await wait(`<div class="c"><h2>أي مستوى تبون؟</h2><div class="lvs">${[['1','سهل','نجوم يعرفهم الكل','l1'],['2','وسط','تبي متابع','l2'],['3','صعب','للخبراء بس','l3'],['s','سعودي','لاعبين منتخبنا','l0'],['0','مشكّل','من كل المستويات','l0']].map(([v,a,b,k])=>`<button data-v="${v}" class="lv ${k}" aria-label="${a}"><b>${a}</b><small>${b}</small></button>`).join('')}</div></div>`);
  const D=await whoLoad(),N=8,G0=gen,L=p=>p.n>=66?1:p.n>=54?2:3,pool=D.P.filter(p=>lv==='0'||(lv==='s'?p.sa:p.n>=44&&L(p)===+lv)),qs=draw('who'+lv,pool,N),STEP=5,END=24,pre=q=>q&&q.c.forEach(c=>{new Image().src=curl(D.C[c.k][1])});
  pre(qs[0]);
  await all(`<h2>مين أنا؟</h2><p class="note">أنديته تطلع وحدة وحدة بالترتيب. كل ما جاوبتوا أبدر زادت النقاط</p>`,null,'ابدأ');
  for(let r=0;r<N;r++){
    const q=qs[r],nm=BL.N[q.i],n=q.c.length,tot=(n-1)*STEP+END,has=t=>BL.K.map((_,k)=>k).filter(k=>BL.K[k][1]===t&&BL.H[k].has(q.i)),fl=has('n')[0],ps=has('p').pop(),W=nm.split(' '),last=r===N-1;pre(qs[r+1]);
    let left=tot,jump=0,sh=1,hn=0,w=null,T0=null;const out=[];
    const pts=()=>Math.max(1,6-sh-hn)*(last?2:1),
      tile=(c,i,nw)=>i<sh?`<div class="wht ${nw?'nw':''}"><div class="whl">${crest(D.C[c.k][1])}</div><b>${esc(D.C[c.k][0])}</b><span dir="${/–$/.test(c.y)?'rtl':'ltr'}">${c.y.replace(/^(\d+)–$/,'من $1')}</span>${c.ln?'<em>إعارة</em>':''}</div>`:`<div class="wht no"><div class="whl">${i+1}</div></div>`,
      tiles=(nw=-1)=>q.c.map((c,i)=>tile(c,i,i===nw)).join(''),
      hint=()=>[hn>0&&[ps!=null?BL.K[ps][0]:'',fl!=null?`<img src="flags/${BL.K[fl][2]}.svg" alt=""> ${BL.K[fl][0]}`:''].filter(Boolean).join('، '),hn>1&&`<b>${W.map(x=>x[0]+' _'.repeat(x.length-1)).join('   ')}</b>`].filter(Boolean).join(' '),
      view=(mid,nw)=>`<div class="c wh" style="--n:${n>6?Math.ceil(n/2):n};--r:${n>6?2:1}"><div class="rbt"><span>اللاعب ${r+1} من ${N}${last?'، دبل':''}</span><b id="wp">+${pts()}</b></div><div class="whs" id="whs">${tiles(nw)}</div>${mid}</div>`;
    while(out.length<2&&w===null){
      let t;
      if(out.length)t=1-out[0];
      else{
        t=await live(view(`<p class="note wn" id="wn">${hint()}</p><div class="buzz"><button data-v="0">${tn(0)}</button><button data-v="1">${tn(1)}</button></div><div class="row">${CLK}<button data-v="k">النادي اللي بعده</button><button data-v="s">محد عرفه</button></div>`,0),null,(v,d)=>{if(v==='k'){jump++;return T0?.()}d(v)},d=>{
          tell(nm);buzzOn(v=>d(String(v)),null,'عرفته؟ اضغط قبلهم');startT(left,()=>d('s'),tot);
          /* نادي جديد كل 5 ثواني، وبعدها تلميحين */
          T0=()=>{if(!T)return;const el=tot-T.left,k=1+Math.floor(el/STEP)+jump,a=Math.min(n,k),h=Math.min(2,Math.max(0,Math.floor((k-n)/2)));if(a===sh&&h===hn)return;const nw=a>sh?a-1:-1;sh=a;hn=h;$('#whs').innerHTML=tiles(nw);$('#wp').textContent='+'+pts();$('#wn').innerHTML=hint();snd(nw>=0?'tap':'bell');snap()};
          const iv=setInterval(()=>{if(!$('#wn')||gen!==G0)return clearInterval(iv);T0?.()},200)});
        Net.cb=null;T0=null;idle();if(t==='s')break;t=+t;show2('bell');shout(tn(t),TC[t],1)}
      const ok=await live(view(`<p class="note wn">${hint()}</p><div class="wg">${CLK}<div><h3>${tn(t)}</h3><p class="note" id="er">${out.length?ww('فرصتكم','فرصتك')+' الحين':'مين اللاعب؟'}</p></div><form class="ans"><input id="a" maxlength="40" autocomplete="off" autofocus placeholder="اكتبوا اسم اللاعب" aria-label="اسم اللاعب"><button class="main" data-v="go">جاوبوا</button></form></div><div class="gsg" id="sg"></div>`),t,(v,d)=>{
          if(v==='y!')return d(1);if(v==='n!')return d(0);if(/^s\d+$/.test(v))return d(BL.N[+v.slice(1)]===nm?1:0);
          const a=$('#a').value;if(norm(a).length<2)return;if(BL.find(a,[q.i])>=0)return d(1);if(BL.find(a)>=0)return d(0);$('#er').textContent='ما عرفنا الاسم، تأكدوا من الكتابة'},
        d=>{tell(nm,[['y!','صح','main'],['n!','غلط','c0']]);const a=$('#a');a.oninput=()=>{$('#sg').innerHTML=BL.sug(a.value).map(i=>`<button type="button" data-v="s${i}">${esc(BL.N[i])}</button>`).join('')};startT(out.length?20:15,()=>d(0))});
      if(ok)w=t;else{out.push(t);show2('wrong');bad(t);await zz(500);await still(G0)}}
    const P0=pts(),give=x=>{add(x,P0);show2('clap')};if(w!==null)give(w);sh=n;
    const kc=[...q.c].reverse().map(c=>D.C[c.k][2]).find(Boolean),kit=kc?BL.K.find(k=>k[3]===kc)[2]:null;
    const z=await live(`<div class="c wh whd" style="--n:${n>6?Math.ceil(n/2):n};--r:${n>6?2:1}"><h2 class="vh">${esc(nm)}</h2><div class="wr"><div class="flip"><div class="fi"><i class="bk" style="--t:${TC[w??0]}"></i>${PCARD({n:nm,kit,flag:fl!=null?BL.K[fl][2]:'',pos:ps!=null?BL.K[ps][2]:'',t:w??0})}</div></div><div class="whs">${tiles()}</div></div><div class="row"><button class="main" data-v="" autofocus>${last?'النتيجة':'اللي بعده'}</button>${w===null?out.map(t=>`<button class="c${t}" data-v="${t}">${tn(t)} ${ww('جابوه','جابه')}</button>`).join(''):''}</div></div>`,w,(v,d)=>d(v));
    if(z!=='')give(+z);
  }
},
/* ═══ جدول اللاعبين ═══ */
async grid(){
  await BL.load();
  const lv=await wait(`<div class="c"><h2>أي مستوى تبون؟</h2><div class="lvs">${[[3,'سهل','نجوم يعرفهم الكل'],[2,'وسط','تبي متابع'],[1,'صعب','للخبراء بس'],['s','سعودي','فيه أنديتنا']].map(([v,a,b])=>`<button data-v="${v}" class="lv l${{3:1,2:2,1:3,s:0}[v]}" aria-label="${a}"><b>${a}</b><small>${b}</small></button>`).join('')}</div></div>`);
  const {top,side}=BL.make(lv),own=Array(9).fill(-1),who=Array(9).fill(''),pid=Array(9).fill(null),used=new Set(),ttl=i=>`${BL.K[top[i%3]][0]} × ${BL.K[side[i/3|0]][0]}`,
    ok=i=>BL.both(top[i%3],side[i/3|0]).filter(x=>!used.has(x)),
    LN=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]],lit=new Set(),hd=(k,c)=>`<div class="gh ${c}">${BL.ic(k)}<span>${BL.K[k][0]}</span></div>`;
  let sel=-1,nw=-1,miss=0,t=0;const hp=[3,3],HT='<svg viewBox="0 0 24 22"><path d="M12 21C5 15 1 11.500 1 7a5.800 5.800 0 0 1 11-2.600A5.800 5.800 0 0 1 23 7c0 4.500-4 8-11 14z"/></svg>',lives=()=>`<div class="gk">${[0,1].map(i=>`<div class="t${i}" dir="rtl" role="img" aria-label="${tn(i)}: باقي ${hp[i]}"><b>${tn(i)}</b><span>${[0,1,2].map(j=>`<i class="${j<hp[i]?'':'no'}">${HT}</i>`).join('')}</span></div>`).join('')}</div>`;
  const board=(act=0)=>`<div class="gb" dir="ltr">${lives()}${top.map(k=>hd(k,'u')).join('')}${side.map((k,y)=>hd(k,'s')+[0,1,2].map(x=>{const i=y*3+x;return own[i]>=0?`<div class="gc t${own[i]} ${i===nw?'nw':''} ${lit.has(i)?'li':''} cd" dir="rtl">${pcd(i,1)}</div>`:own[i]===-2?`<div class="gc ex cd" dir="rtl">${pcd(i,1)}</div>`:`<button class="gc ${i===sel?'sel':''}" data-v="c${i}" dir="rtl" aria-label="${esc(ttl(i))}" ${act?'':'disabled'}>${act?'+':''}</button>`}).join('')).join('')}</div>`;
  /* الكرت المرسوم: قميص نادي الخانة، وعلم منتخبه ومركزه من البيانات */
  const pcd=(i,mini)=>{const ks=[top[i%3],side[i/3|0]],x=pid[i],ty=k=>BL.K[k][1],has=q=>x==null?[]:BL.K.map((_,k)=>k).filter(k=>ty(k)===q&&BL.H[k].has(x)),cb=ks.find(k=>ty(k)==='c'),fl=ks.find(k=>ty(k)==='n')??has('n')[0],ps=ks.find(k=>ty(k)==='p')??has('p').pop();return PCARD({n:who[i],kit:cb!=null?BL.K[cb][2]:null,flag:fl!=null?BL.K[fl][2]:'',pos:ps!=null?BL.K[ps][2]:'',r:x,cl:has('c').map(k=>BL.K[k][0]),tt:[...has('b'),...has('t')].map(k=>BL.K[k][0].replace(/^فاز ب(ال)?/,(_,l)=>l||'')),t:own[i]===1?1:0,mini})};
  const view=(mid,act)=>`<div class="c gr">${board(act)}<div class="gp">${mid}</div></div>`;
  while(own.includes(-1)){
    sel=-1;nw=-1;const word=ww('اختاروا','اختار'),T0=t;
    const head=()=>`<div class="gt">${CLK}<div><h2>${sel<0?`${tn(t)}، ${word} خانة`:esc(ttl(sel))}</h2><p class="note" id="er">${sel<0?'لاعب واحد يجمع الشرطين':`${tn(t)}، مين لعب هنا وينطبق عليه الثاني؟`}</p></div></div>`;
    const form=()=>sel<0?'':`<form class="ans"><input id="a" maxlength="40" autocomplete="off" placeholder="اكتبوا اسم اللاعب" aria-label="اسم اللاعب"><button class="main" data-v="go">جاوبوا</button></form><div class="gsg" id="sg"></div>`;
    const v=await live(view(`${head()}<div id="gf"></div><div class="row">${hp[1-t]?`<button class="alt" data-v="ps">باس، الدور لـ ${tn(1-t)}</button>`:'<button class="alt" data-v="end">خلاص، ورّونا الحل</button>'}</div>`,1),t,(v,d)=>{
      const say=x=>{const e=$('#er');if(e)e.textContent=x},pick=i=>{const n=BL.N[i];if(used.has(i))return say(`${n} انقال، هاتوا غيره`);d(ok(sel).includes(i)?{ok:1,i,n}:{n,i})};
      if(/^c\d$/.test(v)){sel=+v[1];stage.querySelectorAll('.gb button').forEach(b=>b.classList.toggle('sel',b.dataset.v===v));$('.gp h2').textContent=ttl(sel);say('مين اللاعب اللي يجمعهم؟');$('#gf').innerHTML=form();
        const a=$('#a');a.oninput=()=>{const l=BL.sug(a.value).filter(i=>!used.has(i));$('#sg').innerHTML=l.map(i=>`<button type="button" data-v="s${i}">${esc(BL.N[i])}</button>`).join('')};if(!hosted()&&!/KhabsaTV/.test(navigator.userAgent))a.focus({preventScroll:true});
        const l=ok(sel);tell('',[...l.slice(0,8).map(i=>['s'+i,BL.N[i]]),['go','شيّك على اللي كتبته','main'],['x','غلط','c0'],['bk','خانة ثانية']],1);return fit()}
      if(v==='bk'){sel=-1;$('#gf').innerHTML='';$('.gp h2').textContent=`${tn(t)}، ${word} خانة`;say('لاعب واحد يجمع الشرطين');stage.querySelectorAll('.gb .sel').forEach(b=>b.classList.remove('sel'));tell('');return}
      if(v==='ps'||v==='end')return d({[v]:1});
      if(sel<0)return;
      if(v==='x')return d({x:1});
      if(/^s\d+$/.test(v))return pick(+v.slice(1));
      if(v==='go'){const a=$('#a').value;if(norm(a).length<2)return say('اكتبوا اسم اللاعب');
        const i=BL.find(a,ok(sel));if(i>=0)return pick(i);if(BL.find(a,[...used])>=0)return say('هذا انقال، هاتوا غيره');
        const j=BL.find(a);if(j>=0)return d({n:BL.N[j],i:j});say('ما عرفنا الاسم. تأكدوا من الكتابة أو اختاروا من القائمة')}
    },d=>startT(45,()=>d({out:1})));
    let won=v.ok;if(v.end)break;
    if(won)who[sel]=v.n;else if(v.ps){shout('باس','var(--shn)');snd('no')}else{hp[t]--;show(view('<div class="gx" aria-hidden="true"><svg viewBox="0 0 40 40"><path d="M8 8l24 24M32 8L8 32"/></svg></div>'),t);show2('wrong');bad(t);
      /* الحكم لهم: يقدرون يحسبونها إذا بياناتنا ناقصة */
      if(v.n&&await wait(view(`<h2>${esc(v.n)}</h2><p class="note">حسب بياناتنا ما ينطبق على: ${esc(ttl(sel))}</p><div class="row"><button class="main" data-v="">كملوا</button><button class="alt" data-v="1">إلا صح، احسبوها</button></div>`),t)){won=1;hp[t]++;who[sel]=v.n}else if(!v.n)await sleep(1300);if(!won&&!hp[t]&&hp[1-t]&&own.includes(-1)){show(view(`<h2>${tn(t)} ${ww('خلصت قلوبهم','خلصت قلوبه')}</h2><p class="note">${tn(1-t)} ${ww('يكملون لحالهم','يكمل لحاله')}</p>`),1-t);await sleep(2200)}}
    if(won){if(v.i!=null)used.add(v.i);pid[sel]=v.i??null;own[sel]=t;nw=sel;miss=0;const nl=LN.filter(l=>l.includes(sel)&&l.every(i=>own[i]===t));nl.flat().forEach(i=>lit.add(i));show(view(`<h2 class="vh">${esc(who[sel])}</h2><div class="flip"><div class="fi"><i class="bk" style="--t:${TC[t]}"></i>${pcd(sel)}</div></div><p class="note">${nl.length?`خط كامل! نقطتين زيادة لـ ${tn(t)}`:`صح! الخانة لـ ${tn(t)}`}</p>`),t);show2('clap');add(t,1);
      if(nl.length){await sleep(900);add(t,2*nl.length,1);shout('خط كامل!',TC[t],1);show2('bell')}await sleep(nl.length?1900:2800)}
    else if(v.ps&&++miss>=4&&own.includes(-1)){miss=0;if(!await wait(view(`<h2>صعبت عليكم؟</h2><p class="note">${own.filter(x=>x===-1).length} خانات باقية</p><div class="row"><button class="main" data-v="1">نكمل</button><button class="alt" data-v="">ورّونا الحل</button></div>`),null))break}
    if(!hp[0]&&!hp[1])break;t=hp[1-T0]?1-T0:T0}
  own.forEach((o,i)=>{if(o===-1){const x=ok(i)[0];own[i]=-2;who[i]=x>=0?BL.N[x]:'؟';if(x>=0){used.add(x);pid[i]=x}}});nw=-1;
  await wait(view(`<h2>${own.includes(-2)?'هذي أمثلة للباقي':'اكتمل الجدول!'}</h2><p class="note">${tn(0)} ${g[0]}، ${tn(1)} ${g[1]}</p><div class="row"><button class="main" data-v="1" autofocus>النتيجة</button></div>`),null);
},
async race(){
  const G0=gen;
  const mk=(d,lv)=>{if(d.gen)return sums();const id='r:'+d.n,all=d.d.split('|').filter(Boolean).map(x=>{const[f,a]=x.split('=');return d.dir?{img:`${d.dir}/${f}.${d.dir==='img'?'webp':'svg'}`,a,f,id}:{q:f,a,f,id}});if(WIKI[d.n]&&wikiBad<4)for(const y of WIKI[d.n].split('|')){const[w,a]=y.split('=');all.push({w,a,f:'w'+w,id})}if(!all.length)return mk(DECKS.find(x=>x.n==='شركات عالمية'),lv);const okk=all.filter(x=>!isBad(id+'|'+x.f));if(okk.length)all.splice(0,all.length,...okk);let pool=lv?all.filter(x=>lvOf(d.n,x.a)===lv):all;if(!pool.length)pool=all;let u=S.used[id]||[],l=pool.filter(x=>!u.includes(x.f));if(!l.length){const k=new Set(pool.map(x=>x.f));S.used[id]=u.filter(f=>!k.has(f));l=pool}return shuf(l)};
  const seen=x=>{if(!x.id)return;const u=S.used[x.id]??=[];if(!u.includes(x.f)){u.push(x.f);save()}};
  const cov=d=>d.cover==='sa'?'flags/sa.svg':`th/${d.cover}.webp`;
  let played=[];
  for(let r=0;g[0]<2&&g[1]<2;r++){
    const cats=DECKS.map((d,i)=>[d,i]).filter(x=>!played.includes(x[1]));
    const cat=await live(`<div class="c"><p class="note">الجولة ${r+1}: ${esc(pl(0,r))} ضد ${esc(pl(1,r))}</p><h2>اختاروا الفئة</h2><div class="cats">${cats.map(([d,i])=>`<button class="tile" data-v="${i}"><img src="${cov(d)}" alt=""><span>${d.n}</span></button>`).join('')}<button class="tile rnd" data-v="own" ${own.length?'':'disabled'}><span id="ow">صوركم (${own.length})</span></button></div><label class="note up"><span>تبون لاعبين أو صور خاصة؟ ارفعوا صوركم، واسم كل ملف هو الجواب</span><b>اختاروا الصور</b><input id="pics" type="file" accept="image/*" multiple></label></div>`,null,(v,d)=>d(v),()=>{$('#pics').onchange=e=>{own=[...e.target.files].map(f=>({img:URL.createObjectURL(f),a:f.name.replace(/\.[^.]+$/,'')}));$('[data-v=own]').disabled=!own.length;$('#ow').textContent=`صوركم (${own.length})`}});
    if(cat!=='own')played.push(+cat);
    const lv=cat!=='own'&&LV[DECKS[cat].n]?+await wait(`<div class="c"><p class="note">${DECKS[cat].n}</p><h2>أي مستوى تبون؟</h2><div class="lvs">${[[1,'سهل','يعرفها الكل'],[2,'وسط','تبي لها تفكير'],[3,'صعب','للخبراء بس'],[0,'مشكّل','من كل المستويات']].map(([v,a,b])=>`<button data-v="${v}" class="lv l${v}" aria-label="${a}"><b>${a}</b><small>${b}</small></button>`).join('')}</div></div>`):0;
    const fresh=()=>cat==='own'?shuf(own):mk(DECKS[cat],lv);
    wikiBad=0;let deck=fresh(),left=[40,40],t=r%2,prev='';
    const next=()=>{if(wikiBad>3&&deck.some(x=>x.w))deck=deck.filter(x=>!x.w);if(!deck.length)deck=fresh();const x=deck.pop();if(x.w){if(!WU[x.w])wikiAsk([x,...deck.slice(-45)].filter(z=>z.w).map(z=>z.w));x.m=wikiLoad(x.w)}else x.m=x.img?load(x.img).then(m=>{if(m&&/^logos/.test(x.img))m.lg=[0,0,1,1];return m}):null;if(x.m)x.m.then(()=>x.ok=1);else x.ok=1;return x};
    /* ثمان صور تتحمل قدام، واللي توصل أول تطلع أول */
    let queue=Array.from({length:8},next);
    await all(`<p class="note">${cat==='own'?'صوركم':DECKS[cat].n}${['','، سهل','، وسط','، صعب'][lv]}</p><h2>${esc(pl(t,r))} يبدأ</h2><p class="note">${esc(pl(1-t,r))}، خلك جاهز</p>`,t,'ابدأ');
    for(;;){
      let rd=queue.findIndex(x=>x.ok);if(rd<0){await Promise.race(queue.map(x=>x.m));rd=queue.findIndex(x=>x.ok)}const x=queue.splice(rd<0?0:rd,1)[0];queue.push(next());const m=await x.m;await still(G0);
      if((x.img||x.w)&&!m)continue;seen(x);
      const pic=!!m,ri={k:pic&&x.id?`${x.id}|${x.f}`:'',d:x.id?.slice(2)||'',a:x.a},t0=left[t];let gone=false;if(pic)recent(ri);
      const side=i=>`<div class="pl t${i} ${i===t?'on':''}">${nb(pl(i,r))}${i===t?CLK:`<s>${Math.ceil(left[i])}</s>`}</div>`;
      const v=await live(`<div class="c" style="gap:14px"><div class="duel">${side(0)}<div class="frame" id="pc">${m?'<canvas role="img" aria-label="خمن الصورة"></canvas>':`<p class="pix ${x.q.length>22?'l3':x.q.length>11?'l2':''}" ${x.ltr?'dir="ltr"':''}>${esc(x.q)}</p>`}</div>${side(1)}</div><div class="row"><button class="main" data-v="ok" autofocus>صح</button><button data-v="pass">باس</button>${pic?'<button class="sm bdp" data-v="bad">الصورة غلط</button>':''}</div><p class="note">${prev?'اللي قبل: '+esc(prev):''}</p></div>`,t,(v,d)=>{if(gone)return;gone=true;
        /* صورة غلط: ما تنحسب على أحد، ووقتها يرجع لصاحبه */
        if(v==='bad'){mark(ri);left[t]=t0;shout('شلناها','var(--shn)');return d(v)}
        stage.querySelectorAll('[data-v]').forEach(b=>b.disabled=true);$('#clk').disabled=true;const el=t0-secs();if(T)T.run=true;st(t,r,plus(v==='ok'?'ok':'ps'));if(v==='ok'){st(t,r,o=>{if(pic&&el>.15&&!(o.fs<=el)){o.fs=+el.toFixed(1);o.fw=x.a}});left[t]=T.left;snd('ok');$('#pc').classList.add('hit');const b=$('#pc').getBoundingClientRect();burst(b.left+b.width/2,b.top+b.height/2,[TC[t],'#fff'],24);d(v)}else{snd('no');shout('باس','var(--shn)');$('#pc').insertAdjacentHTML('beforeend',`<div class="ansr">${esc(x.a)}</div>`);sleep(3000).then(()=>{if(T)left[t]=T.left;d(v)})}},d=>{tell(x.a);if(m)paint($('#pc canvas:not(.bk)'),m);startT(left[t],()=>d('lose'),40)});
      prev=x.a;
      if(v==='lose'){add(1-t,1);shout('راحت عليك!','#ff304a',1);snd('boo');await all(`<h2>خلص وقت ${esc(pl(t,r))}</h2><p class="note">الجواب كان</p><p class="big">${esc(x.a)}</p><p class="note">الجولة لـ ${tn(1-t)}</p>`,1-t);break}
      if(v==='ok')t=1-t;
    }
  }
},
async hint(){
  const qs=draw('hint',HINT,6);
  for(let i=0;i<6;i++){
    const t=i%2,[cat,ans,...h]=qs[i],ok=ans.split('|').map(norm),open=new Set();let lives=3;
    await all(`<p class="note">السؤال ${(i>>1)+1} من 3</p><h2>${tn(t)}، ${ww('جاهزين','جاهز')}؟</h2>`,t,'ابدأ');
    const val=()=>70-open.size*10;
    const v=await live(`<div class="c"><div class="row" style="align-items:center">${CLK}<h2>${cat}</h2></div><p class="note" id="st"></p><div class="hints">${h.map((_,k)=>`<button data-v="h${k}">تلميح ${k+1}</button>`).join('')}</div><form class="ans"><input id="a" autocomplete="off" placeholder="اكتبوا جوابكم" aria-label="الجواب"><button class="main" data-v="go">جاوبوا</button></form></div>`,t,(v,d,b)=>{
      if(v[0]==='h'){const k=+v[1];open.add(k);const o=document.createElement('div');o.className='o';o.textContent=h[k];b.replaceWith(o)}
      else{const a=norm($('#a').value);if(v==='y!')return d(1);if(v!=='n!'){if(!a)return;if(ok.includes(a))return d(1)}lives--;snd('no');$('#a').value='';if(!lives)return d(0)}
      st()},d=>{st();tell(ans.split('|').join(' / '),[['y!','صح','main'],['n!','غلط','']]);startT(90,()=>d(0))});
    function st(){const e=$('#st');if(e)e.textContent=`على الطاولة ${val()} نقطة، وباقي ${lives} محاولات`}
    const A=esc(ans.split('|')[0]);
    if(v){add(t,val());await all(`<h2>صح! ${A}</h2><p class="big">+${val()}</p>`,t)}
    else if(bad(t),await wait(`<div class="c"><p class="note">الجواب</p><h2>${A}</h2><div class="row"><button class="main" data-v="">كملوا</button><button data-v="1">جوابنا كان صح، احسبوها ${val()}</button></div></div>`,t))add(t,val());
  }
},
async bid(){
  const qs=draw('bid',BID,4);
  for(let r=0;r<4;r++){
    await secret([0,1].map(t=>({t,k:r,note:'أنت المزاود. خويك لا يشوف',spec:{kind:'show',ttl:'خويك يقدر يعدد كم في 30 ثانية؟',big:qs[r],btn:'شفته'}})),'السؤال للمزاودين بس');
    let n=3;
    const w=+await live(`<div class="c"><h2>المزاد مفتوح</h2><p class="note">${esc(pl(0,r))} ضد ${esc(pl(1,r))}: خويك يقدر على كم؟</p><div class="row" style="align-items:center"><button data-v="-" aria-label="نقص">−</button><p class="big" id="n">3</p><button data-v="+" aria-label="زود">+</button></div><p class="note">زاودوا على بعض. إذا واحد انسحب، اضغطوا الفريق اللي رسا عليه المزاد</p><div class="row"><button class="c0" data-v="0">${tn(0)}</button><button class="c1" data-v="1">${tn(1)}</button></div></div>`,null,(v,d)=>{if(v==='+'||v==='-'){n=Math.max(1,n+(v==='+'?1:-1));$('#n').textContent=n}else d(v)},()=>tell('السؤال: '+qs[r]));
    await all(`<p class="note">رسا المزاد على ${tn(w)}</p><h2>${esc(pl(w,r+1))} عليه ${n}</h2><p class="note">السؤال يطلع مع الوقت</p>`,w,'ابدأ الوقت');
    let c=0;
    const ok=await live(`<div class="c">${CLK}<h2>${qs[r]}</h2><p class="big" id="n">0 / ${n}</p><div class="row"><button class="main" data-v="+" autofocus>جواب صحيح</button><button data-v="-">تراجع</button><button data-v="x">استسلم</button></div></div>`,w,(v,d)=>{if(v==='x')return d(0);c=Math.max(0,c+(v==='+'?1:-1));$('#n').textContent=`${c} / ${n}`;if(c>=n)d(1)},d=>startT(30,()=>d(0)));
    if(ok)st(w,r+1,o=>{if(!(o.bd>=n)){o.bd=n;o.bq=qs[r]}});const z=ok?w:1-w;add(z,1);await all(`<h2>${ok?'قدها!':'وهّقه خويه'}</h2><p class="note">النقطة لـ ${tn(z)}</p>`,z);
  }
},
async code(){
  const ws=draw('code',CODE,3);
  for(let r=0;g[0]<2&&g[1]<2;r++){
    const w=ws[r],cl=[];
    await secret([0,1].map(t=>({t,k:r,note:'أنت صاحب السر',spec:{kind:'show',ttl:'كلمة السر',big:w,sub:'كل تلميح كلمة وحدة، وممنوع جزء من الكلمة نفسها',btn:'حفظتها'}})),'كلمة السر لأصحاب السر بس');
    for(let t=r%2;;t=1-t){
      const chips=()=>`<div class="chips">${cl.map(c=>`<span class="c${c.t}">${esc(c.w)}</span>`).join('')}</div>`;
      const c=await live(`<div class="c">${CLK}<h2>${esc(pl(t,r))}، عط تلميح</h2>${chips()}<form class="ans"><input id="a" autocomplete="off" autofocus placeholder="كلمة وحدة" aria-label="التلميح"><button class="main" data-v="go">أرسل</button></form><p class="note" id="er" role="status"></p></div>`,t,(v,d)=>{const x=$('#a').value.trim(),a=norm(x),b=norm(w);if(!a)return;if(/\s/.test(x))return void($('#er').textContent='كلمة وحدة بس');if(a.includes(b)||b.includes(a)&&a.length>1)return void($('#er').textContent='ممنوع، قريبة من كلمة السر');d(x)},d=>{tell(w);startT(30,()=>d(''))});
      if(!c){await all('<h2>راح الدور</h2>',t);continue}
      cl.push({t,w:c});
      const ok=await live(`<div class="c">${CLK}<p class="note">${esc(pl(t,r+1))}، وش الكلمة؟</p>${chips()}<p class="big">${esc(c)}</p><div class="row"><button class="main" data-v="1">جابها</button><button data-v="">ما جابها</button></div></div>`,t,(v,d)=>d(v),d=>{tell(w);startT(20,()=>d(''))});
      if(ok){add(t,1);await all(`<h2>${w}</h2><p class="note">النقطة لـ ${tn(t)} بعد ${cl.length} تلميحات</p>`,t);break}
    }
    if(ws.length<=r+1)ws.push(...draw('code',CODE,1));
  }
},
async act(){
  const ws=draw('act',ACT,20);
  for(let r=0;r<4;r++){
    const t=r%2,k=r>>1,p=pl(t,k);let q=ws.splice(0,5),n=0,id=0;
    const ph=await ready(t,k,'أنت الممثل. الكلمات تطلع بعد العد');await count('مثّل!');
    const push=()=>{if(ph)id=put(t,k,{kind:'act',big:q[0]})};push();
    await live(`<div class="c">${CLK}<p class="note" id="n">0 من 5</p>${ph?`<h2>${esc(p)} يمثل</h2><p class="note">الكلمة على جواله. قولوا الجواب بصوت عالي</p>`:`<div class="card"><p class="big fit" id="w">${q[0]}</p></div>`}<div class="row"><button class="main" data-v="1">عرفوها</button><button data-v="">أجّلها</button></div></div>`,t,function f(v,d){const x=q.shift();if(v){n++;add(t,1);st(t,k,plus('ac'))}else q.push(x);if(!q.length)return d();if(!ph)$('#w').textContent=q[0];push();tell(q[0]);$('#n').textContent=n+' من 5'},d=>{const f=v=>stage.querySelector(`[data-v="${v}"]`)?.click();if(ph)Net.cb=m=>{if(m.from===seat(t,k)&&m.id===id)f(m.v?'1':'')};tell(q[0]);startT(60,()=>d())});
    Net.cb=null;if(ph)put(t,k,{kind:'idle'});
    await all(`<h2>${tn(t)} جابوا ${n} من 5</h2>${q.length?`<p class="note">باقي: ${q.join('، ')}</p>`:''}`,t);
  }
},
async sketch(){
  const gal=[],SEC=90,PT=['بنقطة','بنقطتين','بثلاث نقاط'],three=()=>[1,2,3].map(i=>draw('sk'+i,SKETCH[i-1],1)[0]),q=lite?800:1200;
  const copy=(cv,im)=>{cv.width=im.width;cv.height=im.height;cv.getContext('2d').drawImage(im,0,0)};
  for(let r=0;r<4;r++){
    const t=r%2,k=r>>1,p=pl(t,k);let n=0,word='',pts=0,last=null;
    const keep=(B,ok)=>{const x={im:B.shot(640),w:word,p,t,pts,ok};gal.push(x);if(gal.length>8)gal.shift();gals.push(x);if(gals.length>16)gals.shift();if(ok===t)st(t,k,plus('sk',pts));return x};
    const html=lc=>`<div class="c sk ${lc?'lc':''}"><div class="skr"><aside class="pl on t${t}">${nb(p)}<p class="skn" id="skl">يرسم</p>${CLK}<p class="skn" id="sn">${n?npt(n):''}</p></aside><div class="skb"><canvas id="bd" role="img" aria-label="لوح الرسم"></canvas><i class="pen" id="pn" aria-hidden="true"></i><div class="skm" id="skm"></div></div>${lc?inkBar():''}</div><div class="row"><button class="main" data-v="ok">عرفوها</button><button data-v="no">غيّروها</button></div></div>`;
    const ph=Net.mode==='sse'&&await ready(t,k,'أنت الرسام. الباقين يلفون وجيههم لين تختار الكلمة','يرسم');
    if(ph){
      const s=seat(t,k);let id=0,opts=[],B=null,busy=true,on=true,off=false,iv=0,seen='';const G0=gen,alive=()=>on&&gen===G0;
      const msg=(h,c='')=>{const e=$('#skm');if(e){e.innerHTML=h;e.className='skm '+(h?'on ':'')+c}},btn=v=>stage.querySelectorAll('.sk .row [data-v]').forEach(b=>b.disabled=!v);
      const tick=()=>{if(T&&word)Net.hint(s,{g:id,left:T.left,run:T.run})};
      const next=()=>{if(!alive())return;busy=true;word='';opts=three();B?.flush();B=new Board($('#bd'),{live:true,pen:$('#pn'),w:q});$('#pn').classList.remove('on');$('#skl').textContent='يرسم';btn(0);if(!off)msg(`<b>${esc(p)}</b><span>يختار كلمة</span>`,'dots');id=put(t,k,{kind:'word',o:opts});tell('')};
      const go=i=>{word=opts[i];pts=i+1;id=put(t,k,{kind:'draw',big:word,left:T?Math.round(T.left):0,run:!!T?.run});busy=false;msg('');btn(1);$('#skl').textContent='كلمة '+PT[i];tell(word);tick()};
      /* الوقت يوقف لحظة نكشف الكلمة، ويكمل مع اللي بعدها */
      const done=(h,c)=>{busy=true;btn(0);const w=T?.run;if(T)T.run=false;msg(h,c);setTimeout(()=>{if(!alive())return;if(T&&w&&!off)T.run=true;next()},1300)};
      await count('ارسم!');
      await live(html(0),t,(v,d)=>{if(busy||!word)return;
        if(v==='ok'){n+=pts;keep(B,t);$('#sn').textContent=npt(n);add(t,pts,1);done(`<b>${esc(word)}</b><span>صح! +${pts}</span>`,'ok')}
        else{snd('no');done(`<span>كانت</span><b>${esc(word)}</b>`)}},
      d=>{Net.cb=m=>{if(m.from!==s||!alive())return;
          if(m.d){if(m.d.g===id&&word)B.feed(m.d.s,m.d.o);return}
          if('up'in m){off=!m.up;if(m.up)setTimeout(tick,1200);if(T)T.run=!off;if(off)msg(`<span>انقطع جوال ${esc(p)}. إذا ما رجع لحاله يصور الباركود</span>${Net.qr(s)}`,'lost');else msg(word?'':`<b>${esc(p)}</b><span>يختار كلمة</span>`,word?'':'dots');return}
          if(m.id!==id)return;if(!word){const i=+m.v;if(i>=0&&i<3)go(i)}else if(!busy)cur?.(m.v?'ok':'no')};
        startT(SEC,()=>d('time'));next();
        iv=setInterval(()=>{if(!alive())return clearInterval(iv);const x=`${T?.run}|${T&&Math.floor(T.left/4)}`;if(x!==seen){seen=x;tick()}},300)});
      on=false;Net.cb=null;clearInterval(iv);
      if(word&&!busy){B.flush();if(!B.empty)last=keep(B,-1);else last={w:word}}
      put(t,k,{kind:'idle'});
    }else{
      /* بدون جوال: يرسم على نفس الشاشة باللمس أو الماوس */
      let left=SEC,first=Net.mode!=='sse';
      for(;;){
        document.body.classList.add('loc');if(first)await pass(p,t,'أنت الرسام. الباقين يلفون وجيههم');first=true;
        const o=three(),i=+await ASK.word({o},t);document.body.classList.remove('loc');word=o[i]||o[0];pts=i+1;let P=null;
        const v=await live(html(1),t,(v,d)=>{left=T?T.left:0;d(v)},d=>{P=inkOn(stage,$('#bd'),{w:q});$('#skl').textContent='كلمة '+PT[i];tell(word);startT(left,()=>d('time'),SEC)});P.stop();
        if(v==='time'){last=P.B.empty?{w:word}:keep(P.B,-1);break}
        if(v==='ok'){n+=pts;keep(P.B,t);add(t,pts)}else snd('no');
        if(left<3)break;
      }
    }
    if(last?.im){
      const z=1-t,v=await live(`<div class="c sk"><h2>خلص الوقت! وش هذي؟</h2><div class="skb fz"><canvas id="bd"></canvas></div><p class="note">${tn(z)}، ${ww('لكم','لك')} فرصة وحدة تسرقونها ${PT[last.pts-1]}</p><div class="row"><button class="c${z}" data-v="1">جابوها</button><button data-v="">ما جابوها</button></div></div>`,z,(v,d)=>d(v),()=>{copy($('#bd'),last.im);tell(last.w)});
      if(v){last.ok=z;add(z,last.pts)}else snd('no')
    }
    await all(`${last?`<p class="note">الكلمة كانت</p><p class="big fit">${esc(last.w)}</p>`:''}<h2>${n?`${tn(t)} جمعوا ${npt(n)}`:`${tn(t)} ما جمعوا شي`}</h2>`,t);
  }
  /* المعرض: آخر الرسمات قبل النتيجة */
  const G=gal;if(G.length)await live(galH('معرض الرسامين',G,'<button class="main" data-v="1" autofocus>شوفوا النتيجة</button>'),null,(v,d)=>d(v),()=>galP(G));
},
async hide(){
  const qs=draw('hide',HIDE,5);
  for(let r=0;g[0]<3&&g[1]<3;r++){
    const [ph,...st]=qs[r];let k=1;
    await all(`<h2>الجولة ${r+1}</h2><p class="note">أصابعكم على الأزرار</p>`,null,'افتحوا أول سؤال');
    const h=()=>st.map((s,i)=>i<k?`<div class="o">${s.split('=')[0]}</div>`:'<div>مقفول</div>').join('');
    const t=await live(`<div class="c"><p class="note">وش العبارة؟</p><div class="hints" id="hs">${h()}</div><button class="alt" data-v="n">افتحوا السؤال اللي بعده</button><div class="buzz"><button data-v="0">${tn(0)}</button><button data-v="1">${tn(1)}</button></div></div>`,null,(v,d,b)=>{if(v==='n'){k++;$('#hs').innerHTML=h();if(k>=st.length)$('[data-v=n]').disabled=true}else d(+v)},d=>{tell(ph);buzzOn(d)});
    Net.cb=null;idle();snd('ok');
    await live(`<div class="c">${CLK}<h2>${tn(t)} ${ww('ضغطوا','ضغط')} أول</h2><div class="hints">${h()}</div><p class="note">${ww('قولوا','قول')} العبارة كاملة بصوت عالي، بعدين اكشفوا</p><button class="main" data-v="1">اكشفوا الجواب</button></div>`,t,(v,d)=>d(),d=>{tell(ph);startT(15,()=>d())});
    const ok=await wait(`<div class="c"><h2>${ph}</h2><div class="hints">${st.map(s=>`<div class="o">${s.replace('=',' ')}</div>`).join('')}</div><div class="row"><button class="main" data-v="1">${ww('جوابهم صح','جوابه صح')}</button><button data-v="">${ww('غلط أو تأخروا','غلط أو تأخر')}</button></div></div>`,t);
    add(ok?t:1-t,1);
  }
},
async mind(){
  const same=draw('same',SAME,4),diff=draw('diff',DIFF,4);
  for(let i=0;i<8;i++){
    const t=i%2,m=(i>>1)%2===0,q=(m?same:diff).shift(),ty=m?'نفس الشي: لازم تتطابقون':'غير بعض: لازم تختلفون';
    const a=await secret([0,1].map(k=>({t,k,spec:{kind:'text',ty,q}})),ty);
    const eq=norm(a[0])===norm(a[1]),sug=a[0]&&a[1]&&(m?eq:!eq);
    const ok=await wait(`<div class="c"><p class="note">${ty}</p><h2>${q}</h2><div class="duo">${a.map((x,k)=>`<div>${esc(pl(t,k))}<h3>${esc(x||'ما جاوب')}</h3></div>`).join('')}</div><p class="note">${sug?(m?'متطابقين!':'مختلفين. والأجوبة صحيحة؟'):(m?'مو نفس الكتابة. نفس المعنى؟':'ما تنحسب إلا إذا اختلفتوا')}</p><div class="row"><button class="${sug?'main':''}" data-v="1">نقطة</button><button class="${sug?'':'main'}" data-v="">بدون نقطة</button></div></div>`,t);
    add(t,ok?1:0);
  }
},
async coin(){
  const qs=shuf([...draw('coin',COIN,2),...draw('coinx',COINX,1)]);
  for(let r=0;r<3;r++){
    const [q,ans,...o]=qs[r],op=shuf([ans,...o]);
    const b=await secret([0,1].map(t=>({t,k:r,note:'تشاوروا مع بعض. الفريق الثاني لا يشوف',spec:{kind:'split',q,o:op,total:10,step:1,unit:'قرش',sec:60}})),'وزعوا قروشكم',ans);
    await all(`<h2>${q}</h2><p class="note">الكل وزّع. جاهزين للكشف؟</p>`,null,'اكشفوا');await count('الجواب');
    const k=op.indexOf(ans);
    show(`<div class="c"><h2>${q}</h2><div class="opts">${op.map((x,i)=>`<div class="opt" id="o${i}"><span>${x}</span><span class="chips"><span class="c0">${b[0][i]}</span><span class="c1">${b[1][i]}</span></span></div>`).join('')}</div></div>`);
    await sleep(900);for(const i of shuf(op.map((_,i)=>i).filter(i=>i!==k))){$('#o'+i).classList.add('no');snd('roll');await sleep(330)}
    $('#o'+k).classList.add('yes');snd('win');await sleep(700);const c0=b[0][k],c1=b[1][k];g[0]+=c0;g[1]+=c1;bar();if(c0===c1)c0?shout('كلكم كفو!'):bad();else good(c0>c1?0:1);
    await new Promise(z=>{$('.c').insertAdjacentHTML('beforeend',`<p class="note">${tn(0)} كسبوا ${b[0][k]}، و${tn(1)} كسبوا ${b[1][k]}</p><button class="main" data-v="1">كملوا</button>`);stage.onclick=e=>e.target.dataset.v&&z()});
  }
},
async num(){
  const qs=shuf([...draw('num',NUM,2),...draw('numx',NUMX,1)]);
  for(let r=0;r<3;r++){
    const [q,ans]=qs[r];
    const one=await secret([0,1].map(t=>({t,k:r,spec:{kind:'num',q}})),'التخمين الأول',String(ans));
    const two=await secret([0,1].map(t=>({t,k:r+1,note:'لا تلمحون لبعض',spec:{kind:'num',q,val:one[t],from:pl(t,r)}})),'فوق ولا تحت؟',String(ans));
    const f=[0,1].map(t=>[one[t],two[t]]);for(const t of[0,1])for(const[i,x]of f[t].entries()){if(i&&x===f[t][0])continue;const e=Math.abs(x-ans)/Math.max(1,Math.abs(ans));if(e<=.25)st(t,r+i,o=>{if(!(o.ne<=e)){o.ne=e;o.nx=x;o.na=ans}})}
    const e=f.map(x=>Math.abs(x[1]-ans)),z=e[0]===e[1]?null:e[0]<e[1]?0:1;
    await all(`<h2>${q}</h2><p class="note">الأجوبة جاهزة</p>`,null,'اكشفوا الرقم');show(`<div class="c"><p class="note">${q}</p><p class="big" id="rl">0</p></div>`);for(let i=0;i<22;i++){$('#rl').textContent=String(ans).replace(/\d/g,()=>Math.random()*10|0);snd('roll');await sleep(50+i*5)}
    if(z===null){g[0]++;g[1]++;bar();shout('تعادل!')}else add(z,1);
    await all(`<p class="note">${q}</p><p class="big">${ans}</p><div class="duo">${f.map((x,t)=>`<div>${tn(t)}<h3>${x[1]}</h3>التخمين الأول ${x[0]}، والفرق ${e[t]}</div>`).join('')}</div><h3>${z===null?'تعادل، نقطة لكل فريق':'الأقرب '+tn(z)}</h3>`,z);
  }
},
async read(){
  const qs=draw('read',PREF,4);
  for(let r=0;r<4;r++){
    const t=r%2,k=r>>1,[q,...o]=qs[r].split('|'),A=pl(t,k),B=pl(t,k+1);
    const c=(await secret([{t,k,spec:{kind:'pick',q,o}}],`${esc(A)} يختار بالسر`))[0];
    const b=(await secret([{t,k:k+1,note:`توقع وش اختار ${esc(A)}`,spec:{kind:'split',q:`${A}: ${q}`,o,total:100,step:25,unit:'%',sec:45}}],`${esc(B)} يتوقع`))[0];
    show(`<div class="c"><h2>${esc(A)}: ${q}</h2><div class="opts">${o.map((x,i)=>`<div class="opt" id="o${i}"><span>${x}</span><span class="ct"><b>${b[i]}%</b></span></div>`).join('')}</div></div>`,t);await sleep(700);for(const i of shuf(o.map((_,i)=>i).filter(i=>i!==c))){$('#o'+i).classList.add('no');snd('roll');await sleep(420)}$('#o'+c).classList.add('yes');await sleep(1100);
    add(t,b[c]);
    await all(`<p class="note">${q}</p><h2>${esc(A)} اختار: ${o[c]}</h2><p class="big">+${b[c]}%</p>`,t);
  }
},
async risk(){
  const ws=draw('risk',RISK,10),gone=new Set();
  for(let r=0;r<6;r++){
    const t=r%2,p=pl(t,r>>1);
    const k=+await wait(`<div class="c"><p class="note">الدور ${r+1} من 6</p><h2>${esc(p)}، اختر رقم</h2><div class="nums">${ws.map((_,i)=>`<button data-v="${i}" ${gone.has(i)?'disabled':''}>${i+1}</button>`).join('')}</div></div>`,t);gone.add(k);
    const x=await wait(`<div class="c"><h2>تخاطر ولا تسلم؟</h2><p class="note">قرر قبل ما تشوف الكلمة</p><div class="row"><button class="main" data-v="">أسلم: 60 ثانية بنقطة</button><button data-v="1">أخاطر: 20 ثانية بنقطتين</button></div></div>`,t);
    const [ty,w]=ws[k].split(': ');
    const ph=await ready(t,r>>1,'أنت الممثل'),jd=seat(1-t,r>>1);
    if(ph){put(t,r>>1,{kind:'show',ttl:ty,big:w,sub:'مثّل بدون كلام. إذا عرفوها اضغط الزر',btn:'عرفوها'});if(Net.on[jd])put(1-t,r>>1,{kind:'show',ttl:'أنت الحكم. الكلمة',big:w,sub:'لا تقولها لفريقك',btn:'تمام'});await count()}
    else await all(`<p class="note">${ty}</p><h2>${w}</h2><p class="note">احفظها، وعط الجهاز لواحد من الفريق الثاني. بيشوف الكلمة ويحكم</p>`,t,'جاهز، ابدأ الوقت');
    const ok=await live(`<div class="c">${CLK}${ph?`<h2>${esc(p)} يمثل</h2><p class="note">النوع: ${ty}${Net.on[jd]?`. الحكم ${esc(pl(1-t,r>>1))}`:''}</p>`:`<p class="note">الحكم من ${tn(1-t)}. الكلمة عندك بس</p><h3>${ty}: ${w}</h3>`}<div class="row"><button class="main" data-v="1">عرفوها</button><button data-v="">استسلموا</button></div></div>`,t,(v,d)=>d(v),d=>{if(ph)Net.cb=m=>{if(m.from===seat(t,r>>1)&&m.v&&m.id===Net.box[m.from]?.id)d('1')};tell(w);startT(x?20:60,()=>d(''))});Net.cb=null;if(Net.ok)idle();
    if(ok){add(t,x?2:1);await all(`<h2>${w}</h2><p class="note">+${x?2:1} لـ ${tn(t)}</p>`,t)}
    else if(x){add(1-t,2);shout('ضاعت المخاطرة!','#ff304a',1);await all(`<h2>ضاعت المخاطرة</h2><p class="note">كانت: ${w}. نقطتين لـ ${tn(1-t)}</p>`,1-t)}
    else{const s=await wait(`<div class="c"><h2>فرصة السرقة لـ ${tn(1-t)}</h2><p class="note">جواب واحد من لاعب ما شاف الكلمة، والحكم ما يلمح</p><div class="row"><button class="main" data-v="1">سرقوها</button><button data-v="">غلط</button></div></div>`,1-t);if(s)add(1-t,1);await all(`<p class="note">الكلمة كانت</p><h2>${w}</h2>`,null)}
  }
},
async reb(){
  const G0=gen;
  const lv=await wait(`<div class="c"><h2>أي مستوى تبون؟</h2><div class="lvs">${[['1','سهل','كل صورة بنقطة','l1'],['2','صعب','بنقطتين وثلاث','l3'],['0','مشكّل','نص ونص','l0']].map(([v,a,b,k])=>`<button data-v="${v}" class="lv ${k}" aria-label="${a}"><b>${a}</b><small>${b}</small></button>`).join('')}</div></div>`);
  const N=8,rk=x=>'reb|'+x.split('|')[0].split('/')[0],no=x=>isBad(rk(x)),D1=n=>draw('reb1',REB1,n,no),D2=n=>draw('reb2',REB2,n,no),PQ=x=>{const[a,h,l,t]=x.split('|');return{a:a.split('/'),h,l:+l,t:t.split(' ')}},qs=(lv==='1'?D1(N):lv==='2'?D2(N):shuf([...D1(N/2),...D2(N/2)])).map(PQ);
  /* الصورة الحقيقية إذا وصلت، وإلا الرسمة */
  const pic=async k=>{const[e,p]=RPIC[k];let m=null;if(p)m=p[0]==='w'?await wikiLoad(p.slice(2)):await load(p+'.webp');return m?`<img class="ph" src="${esc(m.src)}" alt="">`:`<img src="em/${e}.svg" alt="">`};
  const tile=async t=>{if(t[0]==="'")return`<b class="rl">${esc(t.slice(1))}</b>`;const n=+(/\*(\d)$/.exec(t)?.[1]||1),fl=/!$/.test(t),h=await pic(t.replace(/(\*\d|!)$/,''));return`<div class="rp x${n} ${fl?'fl':''}">${h.repeat(n)}</div>`};
  wikiBad=0;wikiAsk(qs.flatMap(q=>q.t).filter(t=>t[0]!=="'").map(t=>RPIC[t.replace(/(\*\d|!)$/,'')][1]).filter(p=>p[0]==='w').map(p=>p.slice(2)));
  const T2=[],get=i=>T2[i]??=Promise.all(qs[i].t.map(tile)),need=async i=>{for(let k=i;k<Math.min(N,i+4);k++)get(k);return Promise.race([get(i),zz(7000).then(()=>null)])};
  need(0);await all(`<h2>ركزوا على الصور</h2><p class="note">قولوا اللي تشوفونه بصوت عالي، وبتطلع لكم الكلمة</p>`,null,'ابدأ');
  for(let r=0;r<N;r++){
    const q=qs[r],pts=q.l*(r===N-1?2:1),A=q.a.map(norm),tl=await need(r)||await Promise.all(q.t.map(async t=>t[0]==="'"||!RPIC[t.replace(/(\*\d|!)$/,'')][0]?tile(t):`<div class="rp"><img src="em/${RPIC[t.replace(/(\*\d|!)$/,'')][0]}.svg" alt=""></div>`));
    await still(G0);
    let hn=0,left=60,w=null,sw=false;const out=[],ri={k:'reb|'+q.a[0],d:'اجمعها',a:q.a[0]};recent(ri);
    const letters=()=>q.a[0].split(' ').map(x=>x[0]+' _'.repeat(x.length-1)).join('   ');
    const view=(mid,cl='')=>`<div class="c rb ${cl}"><div class="rbt"><span>الصورة ${r+1} من ${N}${r===N-1?'، دبل':''}</span><b>+${pts}</b></div><div class="rbs" style="--n:${q.t.length}" role="img" aria-label="لغز صور">${tl.join('<i>+</i>')}</div>${mid}</div>`;
    const hint=()=>`<p class="note rbh">${hn?esc(q.h):''}${hn>1?`<b>${letters()}</b>`:''}</p>`;
    while(out.length<2&&w===null){
      let t;
      if(out.length)t=1-out[0];
      else{
        t=await live(view(`${hint()}<div class="buzz"><button data-v="0">${tn(0)}</button><button data-v="1">${tn(1)}</button></div><div class="row">${CLK}<button data-v="h" ${hn>1?'disabled':''}>${hn?'تلميح ثاني':'تلميح'}</button><button data-v="s">محد عرفها</button><button class="sm bdp" data-v="bad">الصورة غلط</button></div>`,r&&!hn&&left===60?'nw':left===60?'nw':''),null,(v,d)=>{left=T?T.left:0;d(v)},d=>{tell(q.a[0]);buzzOn(v=>{left=T?T.left:0;d(String(v))},null,'عرفتها؟ اضغط قبلهم');startT(left,()=>d('s'),60)});
        Net.cb=null;
        if(t==='h'){hn++;snd('tap');continue}
        if(t==='bad'){idle();mark(ri);shout('شلناها','var(--shn)');sw=true;break}
        idle();if(t==='s')break;t=+t;show2('bell');shout(tn(t),TC[t],1)}
      const ok=await live(view(`${hint()}<div class="wg">${CLK}<div><h3>${tn(t)}</h3><p class="note">${out.length?ww('فرصتكم','فرصتك')+' الحين':'وش الجواب؟'}</p></div><form class="ans"><input id="a" maxlength="40" autocomplete="off" autofocus placeholder="اكتبوا الجواب" aria-label="الجواب"><button class="main" data-v="go">جاوبوا</button></form></div>`),t,(v,d)=>{if(v==='y!')return d(1);if(v==='n!')return d(0);const a=norm($('#a').value);if(a)d(A.some(x=>near(a,x))?1:0)},d=>{tell(q.a[0],[['y!','صح','main'],['n!','غلط','c0']]);startT(out.length?20:15,()=>d(0))});
      if(ok)w=t;else{out.push(t);show2('wrong');bad(t);await zz(500);await still(G0)}}
    /* لغز غلط: نبدله بواحد ثاني من نفس المستوى */
    if(sw){qs[r]=PQ((q.l===1?D1:D2)(1)[0]);T2[r]=null;wikiAsk(qs[r].t.filter(t=>t[0]!=="'").map(t=>RPIC[t.replace(/(\*\d|!)$/,'')][1]).filter(p=>p[0]==='w').map(p=>p.slice(2)));r--;continue}
    const give=x=>{add(x,pts);show2('clap')};
    if(w!==null)give(w);
    const z=await live(view(`<p class="big fit rba">${esc(q.a[0])}</p><div class="row"><button class="main" data-v="" autofocus>${r<N-1?'اللي بعدها':'النتيجة'}</button>${w===null?out.map(t=>`<button class="c${t}" data-v="${t}">${tn(t)} ${ww('جابوها','جابها')}</button>`).join(''):''}</div>`,'dn'),w,(v,d)=>d(v));
    if(z!=='')give(+z);
  }
},
async feud(){
  const LG='<div class="flg" aria-hidden="true"><i>تحدي</i><b>العوايل</b></div>',XS='<svg viewBox="0 0 40 40"><path d="M8 8l24 24M32 8L8 32"/></svg>';
  const pk=await wait(`<div class="c wf">${LG}<h2>وش تبون الأسئلة عنه؟</h2><div class="lvs">${[...Object.entries(FPK),['mix','مشكّل']].map(([k,n])=>`<button data-v="${k}" class="lv"><b>${n}</b></button>`).join('')}</div><p class="note">نقاط الأجوبة تقديرية منا، مو استبيان</p></div>`,null);
  const get=(k,n)=>draw('fd_'+k,FEUD[k],n),mixed=n=>shuf(Object.keys(FEUD)).slice(0,n).flatMap(k=>get(k,1)),qs=pk==='mix'?mixed(4):get(pk,4);
  const parse=x=>{const [q,...l]=x.split('|');return[q,l.map(x=>{const[n,p]=x.split(':'),al=n.split('/');return{n:al[0],al:al.map(norm),p:+p}}).sort((a,b)=>b.p-a.p)]};
  const find=(A,v)=>{const a=norm(v);let i=A.findIndex(y=>y.al.includes(a));return i<0?A.findIndex(y=>y.al.some(z=>near(a,z))):i};
  for(let r=0;r<4;r++){
    const [q,A]=parse(qs[r]),mu=[1,1,2,3][r],open=new Set();let bank=0,X=0,nw=-1;
    const half=Math.ceil(A.length/2);
    const view=(mid='',bad=0)=>`<div class="c wf"><div class="wt"><div class="wk"><small>النقاط${mu>1?' ×'+mu:''}</small><b>${bank*mu}</b></div><h2>${q}</h2><div class="wx" role="img" aria-label="${X} أغلاط">${[0,1,2].map(i=>`<i class="${i<X?'on':''}">${XS}</i>`).join('')}</div></div>
      <div class="wb" style="--r:${half}">${A.map((a,i)=>open.has(i)?`<div class="wa on ${i===nw?'nw':''}"><span>${a.n}</span><b>${a.p}</b></div>`:`<div class="wa"><em>${i+1}</em></div>`).join('')}</div><div class="wm">${mid}</div>${bad?`<div class="wbad" aria-hidden="true">${XS.repeat(bad)}</div>`:''}</div>`;
    const ext=()=>[...A.map((a,i)=>['a'+i,`${a.n} (${a.p})`]).filter((_,i)=>!open.has(i)),['x','مو موجود','c0']];
    const guess=(t,who,sec,msg)=>live(view(`<div class="wg">${CLK}<div><h3>${esc(who)}</h3><p class="note" id="er">${msg}</p></div><form class="ans"><input id="a" maxlength="40" autocomplete="off" autofocus placeholder="اكتبوا الجواب" aria-label="الجواب"><button class="main" data-v="go">جاوبوا</button></form></div>`),t,(v,d)=>{if(v[0]==='a')return d(+v.slice(1));if(v==='x')return d(-1);const a=norm($('#a').value);if(!a)return;const i=find(A,a);if(open.has(i)){$('#er').textContent='هذا انقال، هاتوا غيره';$('#a').value='';return}d(i)},d=>{tell('',ext());startT(sec,()=>d(-1))});
    const reveal=async i=>{await drum();open.add(i);bank+=A[i].p;nw=i;show(view(),+document.body.dataset.t);snd('ok');show2('clap');const e=$('.wa.nw')?.getBoundingClientRect();if(e)burst(e.left+e.width/2,e.top+e.height/2,['#ffd257','#fff','#1f9d63'],30);await sleep(1300);nw=-1};
    const miss=async n=>{await drum();show(view('',n),+document.body.dataset.t);show2('wrong');await sleep(1300)};
    const drum=async()=>{show(view('<div class="wdr" role="status"><i></i><i></i><i></i></div>'),+document.body.dataset.t);show2('roll');await sleep(900)};
    await all(`${LG}<p class="note">الجولة ${r+1} من 4${mu>1?`، والنقاط ×${mu}`:''}</p><h2>${esc(pl(0,r))} ضد ${esc(pl(1,r))}</h2><p class="note">${ww('قربوا من بعض، والأيادي على الأزرار',Net.on['0-0']||Net.on['1-0']?'الزر على جوالك، خلك جاهز':'الأصابع على الأزرار. بالكيبورد: حرف A وحرف L')}</p>`,null,'اعرضوا السؤال');
    /* المواجهة */
    let own=null,t0=0;
    for(let z=0;z<3&&own===null;z++){
      const k=r+z;let t=await live(view(`<div class="buzz"><button data-v="0">${esc(pl(0,k))}</button><button data-v="1">${esc(pl(1,k))}</button></div>`),null,(v,d)=>d(+v),d=>{buzzOn(d,k,'أول واحد يضغط يجاوب')});Net.cb=null;idle();show2('bell');shout(esc(pl(t,k)),TC[t],1);show(view(),t);await sleep(1150);t0=t;
      const a=await guess(t,pl(t,k),10,'ضغط أول، جاوب بسرعة');if(a>=0)await reveal(a);else await miss(1);
      if(a===0||open.size===A.length){own=t;break}
      const b=await guess(1-t,pl(1-t,k),10,a>=0?'جيب جواب أعلى منه':'فرصتك الحين');if(b>=0)await reveal(b);else await miss(1);
      if(a>=0||b>=0)own=b>=0&&(a<0||b<a)?1-t:t}
    own??=t0;
    let ct=own;if(open.size<A.length)ct=+await wait(view(`<h3>${tn(own)} ${ww('كسبوا','كسب')} المواجهة</h3><div class="row"><button class="main" data-v="${own}">${ww('نلعبها','ألعبها')}</button><button data-v="${1-own}">${ww('نمررها','أمررها')} لـ ${tn(1-own)}</button></div>`),own);
    /* اللعب */
    for(let k=r+1;open.size<A.length&&X<3;k++){const i=await guess(ct,pl(ct,k),20,`${tn(ct)} ${ww('يلعبون','يلعب')}، باقي ${A.length-open.size}`);if(i>=0)await reveal(i);else{X++;await miss(X)}}
    let w=ct;
    if(X>=3){const i=await guess(1-ct,S.t[1-ct].n,25,`${ww('تشاوروا، و','')}جواب واحد يسرق ${bank*mu} نقطة`);if(i>=0){w=1-ct;await reveal(i);shout(ww('سرقوها!','سرقها!'),TC[w],1)}else await miss(1)}
    const won=bank*mu;add(w,won);
    for(let i=A.length-1;i>=0;i--)if(!open.has(i)){open.add(i);nw=i;show(view(),w);snd('tap');await sleep(750)}nw=-1;
    await wait(view(`<h3>${tn(w)} ${ww('أخذوا','أخذ')} ${won} نقطة</h3><button class="main" data-v="1" autofocus>${r<3?'الجولة الجاية':'كملوا'}</button>`),w);
  }
  /* الجولة السريعة: لاعبين من الفريق الأعلى، 5 أسئلة، والهدف 150 */
  if(!S.duo&&g[0]===g[1])return;
  const D=S.duo,w=D?(g[1]>g[0]?0:1):g[0]>g[1]?0:1,at=k=>D&&k?1-w:w,GO=150,fq=(pk==='mix'?mixed(5):get(pk,5)).map(parse),res=[[],[]];
  if(!await wait(`<div class="c wf">${LG}<h2>الجولة السريعة${D?'':' لـ '+tn(w)}</h2><p class="note">${D?`5 أسئلة لكل واحد، ونقاطها تنضاف لنتيجتكم. ${tn(w)} يبدأ${g[0]===g[1]?'':' لأنه ورا'}`:`لاعبين، ونفس الـ5 أسئلة لكل واحد. إذا جمعوا ${GO} نقطة ياخذون نقطة زيادة في المباراة`}</p><div class="row"><button class="main" data-v="1">نلعبها</button><button data-v="">بدونها</button></div></div>`,D?null:w))return;
  const one=k=>res[k].reduce((a,x)=>a+(x?.p||0),0),tot=()=>res.flat().reduce((a,x)=>a+(x?.p||0),0);
  const table=(o=99)=>`<div class="c wf"><div class="wt"><div class="wk"><small>${D?tn(w):'المجموع'}</small><b>${D?one(0):tot()}</b></div><h2>الجولة السريعة</h2><div class="wk"><small>${D?tn(1-w):'الهدف'}</small><b>${D?one(1):GO}</b></div></div><div class="wq">${fq.map(([q],i)=>`<p>${q}</p>${[0,1].map(k=>{const x=res[k][i];return`<span class="${x?.p?'ok':''}">${x?`${esc(x.n)}<b>${x.p}</b>`:''}</span>`}).join('')}`).join('')}</div>`;
  for(let k=0;k<2;k++){
    const z=at(k),who=pl(z,k);await all(`${LG}<h2>${esc(who)}، جاهز؟</h2><p class="note">${k?`نفس الأسئلة، بس لا تعيد جواب ${ww('خويك','خصمك')}. عندك 40 ثانية`:`5 أسئلة في 30 ثانية. ${esc(D?S.t[1-w].n:pl(w,1))} يطلع برا أو يعطي الشاشة ظهره`}</p>`,z,'ابدأ');
    let left=k?40:30;
    for(let i=0;i<5;i++){
      if(left<=0){res[k][i]={n:'خلص الوقت',p:0};continue}
      const [q,A]=fq[i],used=k?A.findIndex(a=>a.n===res[0][i].n):-1;
      const v=await live(`<div class="c wf"><p class="note">السؤال ${i+1} من 5، ${esc(who)}</p><h2 class="wfq">${q}</h2>${CLK}<form class="ans"><input id="a" maxlength="40" autocomplete="off" autofocus placeholder="اكتبوا الجواب" aria-label="الجواب"><button class="main" data-v="go">التالي</button></form><p class="note" id="er" role="status"></p><button data-v="x">باس</button></div>`,z,(v,d)=>{left=T?T.left:0;if(v[0]==='a')return d(+v.slice(1));if(v==='x')return d(-1);const a=$('#a').value.trim();if(!norm(a))return;const j=find(A,a);if(j>=0&&j===used){$('#er').textContent=ww('خويك','خصمك')+' قالها، هات غيرها';$('#a').value='';return}d(j<0?a:j)},d=>{tell('',[...A.map((a,j)=>['a'+j,`${a.n} (${a.p})`]).filter((_,j)=>j!==used),['x','مو موجود أو باس','c0']]);startT(left,()=>{left=0;d(-1)},k?40:30)});
      res[k][i]=typeof v==='number'&&v>=0?{n:A[v].n,p:A[v].p}:{n:typeof v==='string'?v:'—',p:0};show2(res[k][i].p?'bell':'wrong')}
    const full=res[k];res[k]=[];for(let i=0;i<5;i++){res[k][i]=full[i];show(table()+'</div>',z);show2('roll');await sleep(650);if(full[i].p)snd('ok')}
    if(D){add(z,one(k));await sleep(500)}const won=!D&&tot()>=GO;if(k&&won){S.t[w].w++;save();bar();show2('clap');shout('كفوووو!',TC[w],1);rain([TC[w],'#fff','#ffd257'])}
    await wait(table()+`<div class="wm"><h3>${k&&!D?(won?`${tn(w)} أخذوا نقطة زيادة!`:`باقي لهم ${GO-tot()}، حظ أوفر`):`${esc(who)} جاب ${one(k)}`}</h3><button class="main" data-v="1" autofocus>${k?'النتيجة':'اللاعب الثاني'}</button></div></div>`,z);
    }
},
/* اضمنها: كل ما كان الجواب أصعب زادت نقاطه، والفخ يخصم */
async sure(){
  const ks=Object.keys(SURE),cols=['#1d7a4f','#a35a06','#a3202e','#2456a8','#6a3aa6','#0f7480','#8a4a1e','#b0306e','#4a6a1c','#7a2f2f','#32508c','#5a4a8a'];
  const N=+await wait(`<div class="c"><h2>كم سؤال تبون؟</h2><p class="note">السؤال ياخذ تقريبًا 5 دقايق</p><div class="lvs su3">${[[2,'سريعة','سؤالين'],[4,'عادية','4 أسئلة'],[6,'كاملة','6 أسئلة']].map(([n,a,b],i)=>`<button data-v="${n}" class="lv l${i+1}" aria-label="${a}، ${b}"><b>${a}</b><small>${b}</small></button>`).join('')}</div></div>`,null);
  const pick=[];for(let i=0;i<N;i++){const t=i%2,v=await wait(`<div class="c"><p class="note">الفئة ${i+1} من ${N}</p><h2>${tn(t)}، ${ww('اختاروا فئتكم','اختار فئتك')}</h2><div class="suc">${ks.map((k,j)=>`<button data-v="k${j}" style="--c1:${cols[j]}" ${pick.includes(k)?'disabled':''}>${k}</button>`).join('')}</div></div>`,t);pick.push(ks[+v.slice(1)])}
  const parse=l=>{const[a,x]=l.split('#'),[q,...o]=a.split('|'),f=x=>{const al=x.split('/');return{n:al[0],al:al.map(norm)}};return[q,o.map(f),(x||'').split('|').filter(Boolean).map(f)]};
  const hintOf=n=>{if(SUREH[n])return SUREH[n];const w=n.replace(/^ال/,'').split(' ');return`${w.length>1?`${w.length===2?'كلمتين':w.length+' كلمات'}، أولها يبدأ`:'يبدأ'} بـ «${w[0][0]}»، ${w[0].length} حروف`};
  const pw=[0,1].map(()=>({h:2,p:1,d:1})),run=[0,0],pts=(i)=>(i+1)*100;
  const give=(t,n)=>{g[t]+=n;bar();const h=$('#h'+t);if(!h)return;h.classList.remove('bump');void h.offsetWidth;h.classList.add('bump');if(n>0){fly(t,n);const b=h.getBoundingClientRect();burst(b.left+b.width/2,b.top,[TC[t],'#fff','#ffd83d'])}};
  const SH='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4L44 41H4z" fill="#ffc93c" stroke="#3a1206" stroke-width="3" stroke-linejoin="round"/><path d="M24 17v11M24 34v.5" stroke="#3a1206" stroke-width="5" stroke-linecap="round"/></svg>';
  for(let r=0;r<N;r++){
    const[q,A,F]=parse(draw('su_'+pick[r],SURE[pick[r]].split('\n'),1)[0]),open=new Set(),hin={};let t=r%2,miss=0,nw=-1,dbl=0,k=r,rows=Math.ceil(A.length/2);
    const find=v=>{const a=norm(v),ex=L=>L.findIndex(y=>y.al.includes(a)),nr=L=>L.findIndex(y=>y.al.some(z=>near(a,z)));let i=ex(A);if(i>=0)return i;i=ex(F);if(i>=0)return-2-i;i=nr(A);if(i>=0)return i;i=nr(F);return i>=0?-2-i:-1};
    const side=(x,on)=>{const p=pw[x];return`<div class="sup t${x} ${on?'on':''}"><b>${tn(x)}</b><div>${[['H',`تلميح ${p.h}`,p.h],['P','باس',p.p],['D','جوابين',p.d&&!dbl]].map(([v,n,ok])=>on?`<button data-v="${v}" class="sm" ${ok?'':'disabled'}>${n}</button>`:`<i class="${ok?'':'no'}">${n}</i>`).join('')}</div></div>`};
    const view=(mid='',on=-1)=>`<div class="c su"><p class="note">${pick[r]}، السؤال ${r+1} من ${N}</p><h2>${q}</h2><div class="sut">${side(0,on===0)}<div class="suk">${on>=0?CLK:''}</div>${side(1,on===1)}</div>
      <div class="sub" style="--r:${rows}">${A.map((a,i)=>`<div class="sua ${open.has(i)?'on':''} ${i===nw?'nw':''} ${hin[i]&&!open.has(i)?'hn':''}"><i>${i+1}</i><span>${open.has(i)?a.n:hin[i]||'؟؟؟'}</span><b>${pts(i)}</b></div>`).join('')}</div><div class="sum">${mid}</div></div>`;
    await all(`<p class="note">السؤال ${r+1} من ${N}، ${pick[r]}</p><h2>${tn(t)} ${ww('يبدون','يبدأ')}</h2><p class="note">لا تعطون الجواب المشهور، كل ما كان أصعب زادت نقاطه. وانتبهوا من الفخ</p>`,t,'ابدأ');
    let stop=false;
    while(open.size<A.length&&miss<4&&!stop){
      let left=30,v;
      for(;;){
        const ext=()=>[...A.map((a,i)=>['a'+i,`${a.n} (${pts(i)})`]).filter((_,i)=>!open.has(i)),...F.map((a,i)=>['f'+i,`فخ: ${a.n}`,'c0']),['x','غلط','c0'],['E','اكشفوا الباقي']];
        v=await live(view(`<form class="ans"><input id="a" maxlength="40" autocomplete="off" autofocus placeholder="${esc(dbl===1?'الجواب الثاني':'اكتبوا الجواب')}" aria-label="الجواب"><button class="main" data-v="go">ضمنّاه</button></form><p class="note" id="er" role="status">${esc(ww(pl(t,k)+' يجاوب بعد ما يتشاور مع فريقه',S.t[t].n))}${dbl?`، ${dbl===2?'معه جوابين':'باقي له جواب'}`:''}</p>`,t),t,(v,d)=>{
          left=T?T.left:0;
          if('HPDE'.includes(v)||v==='x')return d(v);if(/^[af]\d/.test(v))return d(v[0]==='a'?+v.slice(1):-2-v.slice(1));
          const a=$('#a').value;if(!norm(a))return;const i=find(a);if(open.has(i)){$('#er').textContent='هذا انقال، هاتوا غيره';$('#a').value='';return}d(i)},
          d=>{tell('',ext());startT(left,()=>d('x'),30)});
        if(v==='H'){if(!pw[t].h)continue;const l=A.map((_,i)=>i).filter(i=>!open.has(i)&&!hin[i]).slice(-5);if(!l.length)continue;pw[t].h--;const i=l[Math.random()*l.length|0];hin[i]=hintOf(A[i].n);nw=i;snd('bell');left=Math.max(left,12);continue}
        if(v==='D'){if(pw[t].d&&!dbl){pw[t].d=0;dbl=2;snd('bell');left=Math.max(left,15)}continue}
        break}
      nw=-1;
      if(v==='E'){stop=true;break}
      if(v==='P'){pw[t].p=0;dbl=0;shout('باس','var(--shn)');await sleep(700);t=1-t;k+=t===r%2?1:0;continue}
      if(v==='x')v=-1;
      if(v>=0){
        open.add(v);nw=v;miss=0;run[t]++;show(view(),t);snd('ok');show2('clap');const e=$('.sua.nw')?.getBoundingClientRect();if(e)burst(e.left+e.width/2,e.top+e.height/2,[TC[t],'#ffd257','#fff'],30);give(t,pts(v));await sleep(1300);nw=-1;
        if(run[t]>=3){run[t]=0;await bonus(t,pts(v))}
      }else{
        run[t]=0;miss++;const f=v<=-2?F[-2-v]:null;
        if(f){show(view(),t);$('.su').insertAdjacentHTML('beforeend',`<div class="sux" role="alert"><div>${SH}<h3>فخ!</h3><p>${f.n}</p><b>-200</b></div></div>`);show2('wrong');give(t,-200);await sleep(2300)}
        else{show(view(),t);show2('wrong');shout('غلط','#ff304a',1);await sleep(1300)}
      }
      if(dbl&&--dbl&&open.size<A.length&&miss<4)continue;dbl=0;
      t=1-t;if(t===r%2)k++;
    }
    show(view(),t);await sleep(400);
    for(let i=0;i<A.length;i++)if(!open.has(i)){open.add(i);nw=i;show(view(),t);snd('tap');await sleep(650)}nw=-1;
    await wait(view(`<div class="row"><button class="main" data-v="1" autofocus>${r<N-1?'السؤال الجاي':'النتيجة'}</button></div>`),t);
  }
  /* ٣ صح ورا بعض: سؤال إضافي يدبل آخر جواب */
  async function bonus(t,n){
    snd('win');if(!await wait(`<div class="c"><p class="note">دبل أو لا شي</p><h2>3 صح ورا بعض!</h2><p class="big">${n} ← ${n*2}</p><p class="note">سؤال إضافي في 15 ثانية. صح؟ تتدبل نقاط آخر جواب. غلط؟ تروح</p><div class="row"><button class="main" data-v="1" autofocus>${ww('قبلنا التحدي','قبلت التحدي')}</button><button data-v="">${ww('نكتفي','أكتفي')} بالـ ${n}</button></div></div>`,t))return;
    const[q,a,...o]=draw('coin',COIN,1)[0],op=shuf([a,...shuf(o).slice(0,3)]);
    const v=await live(`<div class="c"><h2>${q}</h2>${CLK}<div class="suq">${op.map((x,i)=>`<button data-v="o${i}">${esc(x)}</button>`).join('')}</div></div>`,t,(v,d)=>{if(v[0]==='o')d(+v.slice(1))},d=>{tell(a);startT(15,()=>d(-1))});
    const ok=op[v]===a;show(`<div class="c"><h2>${q}</h2><div class="suq">${op.map((x,i)=>`<button disabled class="${x===a?'yes':i===v?'bad':''}">${esc(x)}</button>`).join('')}</div><p class="big" dir="ltr">${ok?'+':'-'}${n}</p></div>`,t);
    if(ok){show2('clap');shout('كفو!',TC[t],1);give(t,n)}else{show2('wrong');give(t,-n)}await sleep(2400)}
}};
/* توزيع القروش أو النسب */
function split(q,op,total,step,unit,sec,t){
  const b=op.map(()=>0),sum=()=>b.reduce((x,y)=>x+y,0);
  const up=()=>{b.forEach((x,i)=>{$('#b'+i).textContent=x;$('#b'+i).closest('.opt').classList.toggle('has',x>0)});const l=total-sum();$('#l').textContent=l?`باقي معكم ${l} ${unit}`:'وزعتوا الكل';$('#ok').disabled=l>0};
  return live(`<div class="c">${CLK}<h2>${esc(q)}</h2><p class="note" id="l"></p><div class="opts">${op.map((x,i)=>`<div class="opt"><span>${esc(x)}</span><span class="ct"><button data-v="-${i}" aria-label="نقص ${esc(x)}">−</button><b id="b${i}">0</b><button data-v="+${i}" aria-label="زود ${esc(x)}">+</button></span></div>`).join('')}</div><button class="main" id="ok" data-v="ok">ثبّتوا</button></div>`,t,(v,d)=>{if(v==='ok')return d(b);const i=+v.slice(1);if(v[0]==='+'){if(sum()<total)b[i]+=step}else b[i]=Math.max(0,b[i]-step);up()},d=>{up();startT(sec,()=>d(b))});
}

/* ───── سير اللعب ───── */
let vsDone=false;
const begin=()=>{newStats();S.q=S.qs=S.ws=null;S.done={};S.t[0].w=S.t[1].w=0;S.on=true;vsDone=false;streak=[0,0];snd('win');save();Net.ok?lobby():enter()};
/* دخلة الفرق */
async function enter(){
  if(vsDone||Object.keys(S.done).length)return hub();vsDone=true;gen++;Net.cb=null;
  const mj=th==='majlis',L=t=>{const n=S.t[t].n.trim(),w=n.split(/\s+/);if(w.length<2||n.length<9||mj)return[n];let b=null;for(let i=1;i<w.length;i++){const a=[w.slice(0,i).join(' '),w.slice(i).join(' ')],m=Math.max(a[0].length,a[1].length);if(!b||m<b[2])b=[...a,m]}return b.slice(0,2)};
  const nm=t=>`<div class="vn t${t}"><b>${L(t).map(x=>`<span>${esc(x)}</span>`).join('')}</b>${S.duo?'':`<small>${Array.from({length:Math.min(5,cnt(t))},(_,i)=>esc(pl(t,i))).join('، ')}</small>`}</div>`;
  const sk={stickers:'stk',studio:'std',cinema:'cnm'}[th],o=$('#vs');o.innerHTML=sk?`<div class="vg"></div>${nm(1)}${nm(0)}<div class="vz">${'<i></i>'.repeat(7)}</div><div class="vb"><b><span>ضد</span></b></div><i class="fl"></i>`:`<div class="vh t1">${mj?`<i>${tn(1)}</i>`:''}</div><div class="vh t0">${mj?`<i>${tn(0)}</i>`:''}</div>${mj?`<div class="vr"><p>${'<span>ضد</span>'.repeat(26)}</p><b>ضد</b></div>`:bolt()}${nm(0)}${nm(1)}${mj?'':'<div class="vb"><b>ضد</b></div>'}<i class="fl"></i>`;o.className=sk?'skn '+sk:mj?'mj':'bz2';
  show('');await Promise.race([document.fonts?.load?.(mj?'100px Rakkas':`800 100px ${getComputedStyle(document.documentElement).getPropertyValue('--fd')||'sans-serif'}`,'ضد').catch(()=>{}),sleep(500)]);
  document.body.classList.add('vs');vsFit();snap();
  await sleep(150);snd('cnt');await sleep(600);snd('hit');o.classList.add('clash');burst(innerWidth/2,innerHeight/2,{stickers:['#fff','#ff3d2e','#2445d8','#17120c'],studio:['#fff','#ffd84d','#ff3d9a','#24c8ff'],cinema:['#fff1d2','#f0b042','#b3182a'],majlis:['#fff3d8','#ffc93c','#d92c20','#0b7549']}[th]||['#fff','#ffd83d','#ff7a1a','#19d3f3'],90);document.body.classList.remove('shake');void document.body.offsetWidth;document.body.classList.add('shake');
  await sleep(2600);snd('go');await sleep(250);o.className='';o.innerHTML='';document.body.classList.remove('vs');hub()}
/* الاسم ياخذ أكبر حجم يدخل مكانه */
function vsFit(){if(!document.body.classList.contains('vs'))return;document.querySelectorAll('#vs .vn b').forEach(b=>{const p=b.parentNode,W=p.clientWidth;b.style.fontSize='100px';const w=Math.max(...[...b.children].map(x=>x.offsetWidth)),cap=parseFloat(getComputedStyle(p).getPropertyValue('--cap'))/100*innerHeight/(b.children.length>1?1.55:1);b.style.fontSize=Math.min(W/w*100,cap)+'px'})}
/* البرق: خطوط شفافة فوق بعض بدل التمويه، عشان يكون خفيف على التلفزيون */
function bolt(){const R=Math.random,n=15,m=[];for(let i=0;i<=n;i++){const t=i/n;m.push([1090-260*t+(i%2?1:-1)*58*(.35+R()*.65)*(i&&i<n?1:0),1080*t])}
  const P=(p,l)=>{const d='M'+p.map(a=>a.map(Math.round).join(' ')).join('L');return l.map(([w,o,c])=>`<path d="${d}" stroke-width="${w}" opacity="${o}" stroke="${c||'#ffe9a8'}"/>`).join('')};
  let h='';for(const[i,s]of[[3,-1],[5,1],[8,-1],[10,1],[12,-1]]){let[x,y]=m[i];const q=[[x,y]];for(let k=0;k<6;k++){x+=s*(26+R()*46);y+=(R()-.25)*60;q.push([x,y])}h+=P(q,[[20,.14],[11,.3],[4,1,'#fff']])}
  h+=P(m,[[96,.07],[68,.1],[44,.16],[26,.4],[12,1,'#fff']]);
  let k='';for(let i=0;i<110;i++){const a=R()*6.283,d=170+R()**.7*860,l=8+R()*36,x=960+Math.cos(a)*d,y=540+Math.sin(a)*d*.62;k+=`M${x|0} ${y|0}l${(Math.cos(a)*l).toFixed(1)} ${(Math.sin(a)*l*.62).toFixed(1)}`}
  const I=(c,b)=>`<img class="${c}" alt="" src="data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080" preserveAspectRatio="none" fill="none" stroke-linejoin="round">${b}</svg>`)}">`;
  return I('vk',`<path d="${k}" stroke="#fff3cf" stroke-width="3" opacity=".7"/>`)+I('vl',h)}
let solo=false,wantQ=false,opT=0;
function credits(){show(`<div class="c"><h2>حقوق الصور</h2><p class="note">باقي الصور من Unsplash برخصة CC0. الصور هذي من ويكيميديا كومنز، مقصوصة ومصغرة</p><div class="card crd" dir="ltr">${CREDITS.map(([a,u,l,t])=>`<p><a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(t.replace(/ /g,'_'))}" target="_blank" rel="noopener">${esc(t)}</a><br>${esc(u)}, ${esc(l)}</p>`).join('')}</div><button class="main" data-v="b">رجوع</button></div>`);stage.onclick=e=>{if(e.target.dataset.v)home()}}
function home(){
  $('#vs').innerHTML='';document.body.classList.remove('vs');World.set('hub');
  gen++;g=null;S.cur=null;S.on=false;Net.cb=null;document.body.classList.remove('loc');const small=innerWidth<700&&!noTouch,qr=Net.ok&&(!solo&&(!small||wantQ))||hosted(),md=`<div class="sgm" role="group" aria-label="كم أنتم؟">${[['فرق',0],['اثنين بس',1]].map(([a,v])=>`<button type="button" data-v="D${v}" class="${v==!!S.duo?'on':''}" aria-pressed="${v==!!S.duo}">${a}</button>`).join('')}</div>`;const w=[386,388,'burger',134,248,221,139,82,385,362,238,72,339,384,107,325,64,266,390,299,377,98,256,269,214,340,359,305,130,331,140,270,252,118,412,197];
  opT||=performance.now();const od=((500-performance.now()+opT)/1e3).toFixed(2)+'s';show(`<div style="--od:${od}" class="scn${performance.now()-opT<3e3?' opn':''}${qr?'':' frm'}"  aria-hidden="true">${"<i></i>".repeat(11)}</div><div class="wall" aria-hidden="true">${[0,1,2,3,4,5].map(c=>`<div>${w.slice(c*6,c*6+6).map(n=>`<img src="th/${n}.webp" alt="" decoding="async">`).join('')}</div>`).join('')}</div>
  <div class="home" style="--od:${od}"><h1>خبصة</h1><p class="note">${GL().length} ${ww('لعبة','ألعاب')} وأكثر من ${Math.floor(bankSize()/100)*100} سؤال${bankUsed()?`، طلع لكم منها ${bankUsed()}`:''}</p>${qr?`<div class="setup">${hosted()?`<div class="seat hs"><b>المقدم معنا</b><div class="okk">متصل</div><small>يجهز الفرق من جواله</small></div>`:`<div class="seat hs"><b><span class="nc">باركود</span><span class="oc">تذكرة</span> المقدم</b>${Net.qr('h')}<small>المقدم يصوره، ومن جواله يتحكم بكل شي</small></div>${roomNote()}<div class="row"><button class="main" data-v="two">اثنين؟ العبوا الحين</button><button class="alt" data-v="solo">بدون مقدم</button></div>`}</div>`:`<form class="set">${md}<div class="vs">
  ${[0,1].map(t=>`<fieldset class="t${t}"><label>${ww('اسم الفريق','اسم اللاعب')}<input id="n${t}" maxlength="16" value="${tn(t)}"></label>${S.duo?'':`<label>اللاعبين، بينهم فاصلة<input id="p${t}" maxlength="120" value="${esc(S.t[t].p)}"></label>`}</fieldset>`).join('<b>ضد</b>')}</div>
  <p class="note">الفوز لأول ${ww('فريق','واحد')} يوصل</p><div class="seg">${ww([2,3,4,5,6],[1,2,3]).map(n=>`<label><input type="radio" name="tg" id="tg${n}" value="${n}" ${n===S.target?'checked':''}><span>${n}</span></label>`).join('')}</div>
  <button data-v="go">ابدأ اللعب</button></form>`}<div class="row ftr">${!qr&&Net.ok?'<button class="sm" data-v="wq">باركود المقدم</button>':''}<a class="sm" href="credits.html" target="_blank">مصادر الصور</a><button class="sm" data-v="cr">حقوق الصور</button>${bankUsed()?'<button class="sm" data-v="rz">صفّر ذاكرة الأسئلة</button>':''}</div></div>`);
  const sync=()=>{for(const t of[0,1]){S.t[t].n=$('#n'+t).value.trim()||ww(['الصقور','النمور'],['الأول','الثاني'])[t];if(!S.duo)S.t[t].p=$('#p'+t).value}S.target=+$('[name=tg]:checked').value;save()};
  if(!qr)stage.oninput=sync;
  stage.onclick=e=>{const v=e.target.dataset.v;if(v==='cr')credits();if(v==='rz'){if(e.target.dataset.s){S.used={};save();home()}else{e.target.dataset.s=1;e.target.textContent='متأكدين؟ بترجع الأسئلة القديمة'}}if(v==='wq'){solo=false;wantQ=true;home()}if(v==='solo'){solo=true;home()}if(v==='two'){solo=true;setMode(1);home()}if(v==='D0'||v==='D1'){sync();setMode(+v[1]);home()}if(v==='go'){sync();begin()}};
  snap();
}
function lobby(){
  const h=()=>[0,1].map(t=>`<div class="lob t${t}"><h3>${tn(t)}</h3><div class="seats">${Array.from({length:cnt(t)},(_,k)=>`<div class="seat t${t}">${S.duo?'':`<b>${esc(pl(t,k))}</b>`}${Net.on[seat(t,k)]?`<div class="okk"><i class="tk"></i>متصل</div>`:Net.qr(seat(t,k))}</div>`).join('')}</div></div>`).join('');
  show(`<div class="c"><h2>صوّروا الباركود</h2><p class="note">${ww('كل لاعب يصور الباركود اللي تحت اسمه، ويترك الصفحة مفتوحة','كل واحد يصور الباركود اللي تحت اسمه، ويصير جواله زر الضغط. ما تبون؟ كملوا بدونه')}</p><div class="lobs ${ww('','two')}" id="ss">${h()}</div>${Net.on.h?'':`<div class="seat hs"><b>المقدم</b>${Net.qr('h')}</div>`}${roomNote()}<button class="main" data-v="1">كملوا للعب</button></div>`);dissolve();idle();
  let was='';Net.cb=()=>{const n=JSON.stringify(Net.on);if(n!==was){was=n;snd('ok');const e=$('#ss');if(e)e.innerHTML=h()}};
  stage.onclick=e=>{if(e.target.dataset.v){Net.cb=null;enter()}};snap()}
/* عرض المسرح: لعبة وحدة كبيرة، تتبدل لحالها أو بالتأشير على غلاف */
const DESC={poem:'لغز بقصيدة، واللي يفكه يضغط الجرس',who:'المسيرة تطلع نادي نادي، والأسرع يعرفه',grid:'لاعب واحد يجمع الشرطين',reb:'صورتين أو أكثر، اجمعوها وتطلع كلمة',feud:'أشهر الأجوبة مخفية ورا اللوحة، والأسرع يبدأ',sure:'كل ما كان جوابكم أصعب زادت نقاطكم. وانتبهوا من الفخ',race:'واحد ضد واحد، سمّوا الصور قبل يخلص وقتكم',hint:'كل تلميح يكشف الجواب أكثر ويخصم من نقاطكم',hide:'اكشفوا كلمات العبارة وقولوها قبل خصمكم',bid:'زاودوا على خويكم، كم يقدر يعدد؟',code:'تلميح من كلمة وحدة، وخويك يجيب الكلمة السرية',act:'مثّل بدون كلام، وفريقك يخمن',sketch:'ارسم من جوالك والرسمة تطلع هنا لحظة بلحظة',mind:'هل تفكرون نفس الشي؟',coin:'واثقين من الجواب؟ حطوا قروشكم عليه',num:'خمنوا الرقم، والأقرب ياخذها',read:'وش بيختار خويك؟ ورّونا كم تعرفونه',risk:'تمثيل ومخاطرة، والخصم ينتظر غلطتكم'};
const hero=([id,cv,nm])=>`<img src="img/${cv}.webp" alt=""><div><h3>${nm}</h3><p>${DESC[id]||''}</p><div><button class="main" data-v="${id}">ابدؤوا</button><small>${NOPH.includes(id)?'بدون جوالات':'تحتاج جوالات'}</small></div></div>`;
function heroOn(id){const q=gen;let hold=0;const set=k=>{const x=GAMES.find(y=>y[0]===k);if(!x||k===id&&$('.hero-on'))return;id=k;$('.hro').innerHTML=hero(x);stage.querySelectorAll('.board .tile').forEach(b=>b.classList.toggle('hero-on',b.dataset.v===k))};set(id);
  const over=e=>{const b=e.target.closest?.('.board .tile:not(:disabled)');if(b&&q===gen){hold=Date.now()+15000;set(b.dataset.v)}};const h=$('.hub');h.addEventListener('pointerover',over);h.addEventListener('focusin',over);
  const iv=setInterval(()=>{if(q!==gen||!h.isConnected)return clearInterval(iv);if(document.hidden||Date.now()<hold||$('.pick'))return;const l=GL().filter(x=>S.done[x[0]]==null).map(x=>x[0]);if(l.length)set(l[(l.indexOf(id)+1)%l.length])},7000)}
const grps=()=>`<div class="grps ${ww('','one')}">${[[ww('بدون جوالات','ألعاب الاثنين'),ww('العبوها من الشاشة بس','صوروا الباركود ويصير جوالكم الزر'),GAMES.filter(x=>NOPH.includes(x[0]))],['تحتاج جوالات','الجواب السري على جوال كل لاعب',GAMES.filter(x=>!NOPH.includes(x[0]))]].slice(0,S.duo?1:2).map(([a,b,l],i)=>`<section class="grp g${i}" data-t="${a}"><h3>${a}<small>${b}</small></h3><div class="board">${l.map(([id,cv,nm])=>{const d=S.done[id];return`<button data-v="${id}" class="tile ${id==='sketch'?'new':id==='poem'?'ntg':''} ${d==null?'':'w'+d}" ${d==null?'':'disabled'}><img src="th/${cv}.webp" alt="" decoding="async"><span>${nm}</span><b class="qk"></b>${i?'<u class="phb" title="تحتاج جوالات"></u>':''}${d==null?'':`<em>${d===2?'تعادل':tn(d)}</em>`}</button>`}).join('')}</div></section>`).join('')}</div>`;
/* ───── قائمة ألعاب: يختارونها مرة وتشتغل ورا بعض ───── */
let qa=false;
/* شريط ينقص وبعده ينضغط الزر لحاله */
const auto=(sel,sec)=>{const b=$(sel),q=gen;if(!b)return;const e=document.createElement('div');e.className='qb';e.style.setProperty('--t',sec+'s');e.innerHTML='<i></i>';(b.closest('.row')||b).after(e);const t=setTimeout(()=>{if(q===gen&&b.isConnected)b.click()},sec*1e3);return()=>{clearTimeout(t);e.remove()}};
const toHub=()=>{World.set('hub');gen++;g=null;S.cur=null;Net.cb=null;entOff();ENT.warm();document.body.classList.remove('loc');save();if(Net.ok)idle()};
function builder(){
  gen++;const sel=[],left=GL().filter(x=>S.done[x[0]]==null).map(x=>x[0]);
  show(`<div class="c hub bld"><h2>اختاروا الألعاب بالترتيب</h2><p class="note">تبدأ ورا بعض لحالها، واللي يفوز بألعاب أكثر ياخذ المباراة</p>${grps()}<div class="row"><button class="main" data-v="go" disabled>ابدؤوا القائمة</button><button class="alt" data-v="rn">${Math.min(5,left.length)} عشوائي</button><button class="alt" data-v="al">الكل</button><button class="alt" data-v="bk">رجوع</button></div></div>`);
  const up=()=>{stage.querySelectorAll('.tile').forEach(b=>{const k=sel.indexOf(b.dataset.v),nm=GAMES.find(x=>x[0]===b.dataset.v)[2];b.querySelector('.qk').textContent=k<0?'':k+1;k<0?b.removeAttribute('aria-label'):b.setAttribute('aria-label',`✓ ${k+1}. ${nm}`);b.classList.toggle('sel',k>=0)});const go=$('[data-v=go]');go.disabled=!sel.length;go.textContent=sel.length?`ابدؤوا القائمة (${sel.length})`:'ابدؤوا القائمة';snap()};
  stage.onclick=e=>{const v=e.target.closest('[data-v]')?.dataset.v;if(!v)return;snd('tap');if(v==='bk')return hub();
    if(v==='go'){S.q=[...sel];S.qt=sel.length;S.qs=[...sel];save();return play(S.q[0])}
    if(v==='rn')sel.splice(0,99,...shuf(left).slice(0,5));else if(v==='al')sel.splice(0,99,...(sel.length===left.length?[]:left));else{const k=sel.indexOf(v);k<0?sel.push(v):sel.splice(k,1)}up()};
  dissolve();snap()}
function nextUp(go){
  const ids=GL().map(x=>x[0]);S.q=S.q.filter(x=>S.done[x]==null&&ids.includes(x));const a=S.t[0].w,b=S.t[1].w;let tb=false;
  if(!S.q.length){const l=GL().filter(x=>S.done[x[0]]==null),n=l.filter(x=>NOPH.includes(x[0]));if(a!==b||!l.length){S.q=null;save();return final(a===b?2:a>b?0:1)}tb=true;const x=pickOne(n.length?n:l)[0];S.q=[x];S.qs=[...(S.qs||[]),x]}
  toHub();const id=S.q[0],x=GAMES.find(y=>y[0]===id),L=S.qs||S.q,k=L.length-S.q.length+1;
  show(`<div class="c nxu"><p class="note">${tb?'تعادلتوا! هذي لعبة الحسم':`اللعبة ${k} من ${L.length}`}</p><h2>${go?'الجاية':'وقفتوا عند'}: ${x[2]}</h2><img class="nxi" src="img/${x[1]}.webp" alt=""><ul class="nxl">${L.map(i=>`<li class="${i===id?'on':S.done[i]!=null||!S.q.includes(i)?'ok':''}">${GAMES.find(y=>y[0]===i)[2]}</li>`).join('')}</ul><div class="row"><button class="main" data-v="go">ابدؤوا الحين</button>${L.length>1&&S.q.length>1?'<button class="alt" data-v="sk">تخطوها</button>':''}<button class="alt" data-v="st">وقفوا القائمة</button></div></div>`);
  dissolve();if(go)auto('[data-v=go]',7);
  stage.onclick=e=>{const v=e.target.closest('[data-v]')?.dataset.v;if(!v)return;snd('tap');if(v==='go')play(id);if(v==='sk'){S.q.shift();nextUp(go)}if(v==='st'){S.q=S.qs=null;hub()}}}
function hub(){
  if(S.q){const a=qa;qa=false;return nextUp(a)}
  World.set('hub');gen++;g=null;S.cur=null;Net.cb=null;entOff();ENT.warm();document.body.classList.remove('loc');save();if(Net.ok)idle();
  const n=Object.keys(S.done).length,w=S.t[0].w>=S.target?0:S.t[1].w>=S.target?1:n>=GL().length?(S.t[0].w===S.t[1].w?2:S.t[0].w>S.t[1].w?0:1):-1;
  if(w>=0)return final(w);
  const hr=vw==='c'?GL().find(x=>S.done[x[0]]==null)||GL()[0]:null;
  show(`<div class="c hub"><h2>${n?'وش اللعبة الجاية؟':'اختاروا أول لعبة'}</h2><p class="note">${tn(n%2)} ${ww('يختارون. أول فريق','يختار. أول واحد')} يوصل ${S.target} يفوز</p>${hr?`<div class="hro">${hero(hr)}</div>`:''}${grps()}<div class="row"><button class="alt" data-v="ls">قائمة ألعاب</button><button class="alt" data-v="?">عشوائي</button>${Net.ok?'<button class="alt" data-v="q">باركود الجوالات</button>':''}<button class="alt" data-v="!">مباراة جديدة</button></div></div>`);
  dissolve();if(hr)heroOn(hr[0]);
  stage.onclick=async e=>{const v=e.target.closest('[data-v]')?.dataset.v;if(!v)return;snd('tap');if(v==='!')return home();if(v==='q')return lobby();if(v==='ls')return builder();if(v!=='?')return play(v);
    stage.onclick=null;const l=GL().filter(x=>S.done[x[0]]==null).map(x=>x[0]);let k=Math.random()*l.length|0;const N=12+(Math.random()*5|0);for(let i=0;i<N;i++){k=(k+1)%l.length;stage.querySelectorAll('.pick').forEach(b=>b.classList.remove('pick'));$(`[data-v=${l[k]}]`).classList.add('pick');snd('roll');await sleep(70+i*12)}await sleep(600);play(l[k])};
}
/* دخلة اللعبة فوق شاشة الشرح، وتنتهي لحالها أو إذا كمل المقدم */
let entT=[];
function entOff(){entT.forEach(clearTimeout);entT=[];const e=$('#ent');e.className='';e.innerHTML=''}
function entrance(id,nm){
  if(calm||!ENT.has(id)){dissolve();return}
  entOff();const e=$('#ent'),G=ENT.g(id),q=gen;e.dataset.e=id;e.innerHTML=ENT.html(id,nm,lite);e.className='on';
  const at=(ms,f)=>entT.push(setTimeout(()=>q===gen?f():entOff(),ms));
  for(const[ms,k]of G.s)at(ms,()=>{if(k==='!'){e.classList.remove('sk');void e.offsetWidth;e.classList.add('sk')}else/^(hit|tap)$/.test(k)?snd(k):show2(k)});
  if(id==='mind')at(830,()=>burst(innerWidth/2,innerHeight/2,['#fff','#ffd83d','#ff8a5c','#62d8c4'],60));
  at(G.d-300,()=>e.classList.add('out'));at(G.d+60,entOff)}
async function play(id){
  const [,cv,nm,ru]=GAMES.find(x=>x[0]===id);g=[0,0];title=nm;gid=id;curK='';parts=[];guard();World.set(id);Mem.stop();Mem.warm();let hold;
  const ready=live(`<div class="c"><div class="intro"><canvas class="shot" aria-hidden="true"></canvas><div><h2>${nm}</h2><ul class="rules">${ru.map(x=>`<li>${solo2(x)}</li>`).join('')}</ul><div class="row qr2"><button class="main" data-v="1" autofocus>فهمنا، ابدأوا</button>${S.q?'<button class="alt" data-v="w">استنوا شوي</button>':''}</div></div></div></div>`,null,(v,d)=>{if(v!=='w')return d(v);hold?.();$('[data-v=w]')?.remove()},()=>load(`img/${cv}.webp`).then(m=>{const c=$('.shot');if(m&&c)paint(c,m)}));entrance(id,nm);if(S.q)hold=auto('.qr2 .main',20);await ready;hold?.();entOff();
  await PLAY[id]();
  const w=g[0]===g[1]?2:g[0]>g[1]?0:1;dissolve();if(w<2)rain([TC[w],'#fff','#ffd83d']);
  const mm=Mem.pick(w,g,w<2&&S.ws?.t===w?S.ws.k+1:1);Mem.play(mm.s).then(ok=>ok||snd('win'));
  const end=wait(`<div class="c">${S.nomem?'':`<p class="mmc ${mm.t}">${mm.tx}</p>`}<p class="note">${nm}</p><h2>${w===2?'تعادل!':tn(w)+ww(' فازوا',' فاز')}</h2><div class="duo rsl">${[0,1].map(t=>`<div class="${w===2?'':t===w?'win':'los'} t${t}">${tn(t)}<h3 data-n="${g[t]}">${g[t]}</h3></div>`).join('')}</div><p class="note">${w===2?'اتفقوا لمين النقطة، أو كملوا بدونها':'سجلوا النقطة، أو غيروها إذا فيه اعتراض'}</p><div class="row"><button class="c0" data-v="0">${w===0?'سجلوها لـ ':''}${tn(0)}</button><button class="c1" data-v="1">${w===1?'سجلوها لـ ':''}${tn(1)}</button><button class="alt" data-v="2">بدون نقطة</button></div></div>`,w);countUp();if(S.q)auto(`[data-v="${w}"]`,15);const v=+await end;
  if(v<2){const df=g[v]-g[1-v];if(df>0&&!(S.big?.r>=df/(g[v]+g[1-v])))S.big={t:v,nm,a:g[v],b:g[1-v],r:df/(g[v]+g[1-v])}}
  settle(id,v);hub();
  if(v<2&&$('#h'+v)){const h=$('#h'+v);h.classList.remove('bump');void h.offsetWidth;h.classList.add('bump')}
}
/* تسجيل نتيجة لعبة */
function settle(id,v){S.cur=null;S.done[id]=v;if(v<2){S.t[v].w++;S.ws={t:v,k:S.ws?.t===v?S.ws.k+1:1}}if(S.q){S.q=S.q.filter(x=>x!==id);qa=true}}
/* الأرقام تعد لين توصل */
function countUp(){if(calm||lite)return;for(const e of stage.querySelectorAll('.rsl h3')){const n=+e.dataset.n;if(!(n>0))continue;const t0=performance.now(),D=Math.min(1100,300+n*120);const f=()=>{if(!e.isConnected)return;const k=Math.min(1,(performance.now()-t0)/D);e.textContent=Math.round(n*(1-(1-k)**3));if(k<1)requestAnimationFrame(f)};e.textContent=0;requestAnimationFrame(f)}}
/* انطفت الشاشة أو تحدثت الصفحة وسط لعبة: ما تضيع نقاطهم */
function resume(c){const nm=GAMES.find(x=>x[0]===c.id)[2],[a,b]=c.g,w=a===b?2:a>b?0:1;S.cur=null;toHub();
  show(`<div class="c"><p class="note">الصفحة انقفلت وسط اللعبة</p><h2>كنتوا في ${nm}</h2><div class="duo rsl">${[0,1].map(t=>`<div class="t${t} ${w===2?'':t===w?'win':'los'}">${tn(t)}<h3>${c.g[t]}</h3></div>`).join('')}</div><div class="row"><button class="main" data-v="a">${ww('العبوها','العبوها')} من جديد</button>${w<2?`<button class="c${w}" data-v="s">سجلوها لـ ${tn(w)}</button>`:''}<button class="alt" data-v="h">اختاروا لعبة ثانية</button></div></div>`);
  stage.onclick=e=>{const v=e.target.closest('[data-v]')?.dataset.v;if(!v)return;snd('tap');if(v==='a')return play(c.id);if(v==='s')settle(c.id,w);hub()};snap()}
const CUP='<svg class="cup" viewBox="0 0 60 66" aria-hidden="true"><path d="M14 6H4c0 15 5 22 14 23M46 6h10c0 15-5 22-14 23" fill="none" stroke="#c98a1c" stroke-width="5"/><path d="M12 2h36c0 24-5 36-18 38C17 38 12 26 12 2z" fill="#f2bb3c"/><path d="M18 5h6c0 14 1 22 4 29-7-4-10-13-10-29z" fill="#fff" opacity=".45"/><path d="M26 39h8v12h-8z" fill="#c98a1c"/><path d="M15 51h30v12H15z" fill="#8a5a12"/></svg>';
/* ───── جوائز آخر المباراة ───── */
const endB=m=>`<button class="${m?'main':''}" data-v="r">إعادة بنفس ${ww('الفرق','الأسماء')}</button><button data-v="h">${ww('فرق جديدة','أسماء جديدة')}</button>`;
const endV=v=>{if(v==='h')home();if(v==='r'){newStats();S.q=S.qs=S.ws=null;S.done={};S.t[0].w=S.t[1].w=0;vsDone=false;streak=[0,0];enter()}};
/* كل جائزة: [الأيقونة، اللقب، الفريق، الاسم، السبب، رسمة] */
function prizes(){
  const P=Object.values(S.st||{}),out=[],top=(k,min=1,low)=>P.filter(o=>o[k]!=null&&(low||o[k]>=min)).sort((a,b)=>low?a[k]-b[k]:b[k]-a[k])[0],put=(ic,ti,o,why,im)=>{if(o)out.push([ic,ti,o.t,o.n,why(o),im])};
  put('bolt','أسرع واحد',top('fs',0,1),o=>`عرف «${o.fw}» في ${o.fs} ثانية`);
  const a=top('sk'),best=a&&gals.filter(x=>x.t===a.t&&x.p===a.n&&x.ok===a.t).sort((x,y)=>y.pts-x.pts)[0];
  put('pen','أفضل رسام',a,o=>`${npt(o.sk)} من رسماته`,best);
  put('skip','ملك الباس',top('ps',2),o=>o.ps===2?'قال «باس» مرتين':`قال «باس» ${o.ps} ${o.ps>10?'مرة':'مرات'}`);
  put('eye','عين الصقر',top('ok',4),o=>`عرف ${o.ok} ${o.ok>10?'صورة':'صور'} في السباق`);
  put('mask','نجم التمثيل',top('ac',2),o=>o.ac===2?'فريقه عرف كلمتين منه':`فريقه عرف ${o.ac} ${o.ac>10?'كلمة':'كلمات'} منه`);
  put('aim','أدق تخمين',top('ne',0,1),o=>o.ne?`قال ${o.nx}، والجواب ${o.na}`:`جابها بالضبط: ${o.na}`);
  put('ham','قدها وقدود',top('bd',3),o=>`عدّد ${o.bd} في 30 ثانية`);
  const tm=t=>({t,n:S.t[t].n});
  if(S.hot)put('fire','نار ما تنطفي',tm(S.hot.t),()=>`${S.hot.k} ورا بعض بدون غلط`);
  if(S.big)put('cup','أكبر فوز',tm(S.big.t),()=>`${S.big.a} مقابل ${S.big.b} في «${S.big.nm}»`);
  return out.slice(0,8)}
const AIC={bolt:'M13 2.500 5 13.500h5.500L10 21.500l8.500-11.500H13z',pen:'M4 20l1.200-4.800L16.500 4a2.100 2.100 0 0 1 3 0l.5.5a2.100 2.100 0 0 1 0 3L8.800 18.800zM14.500 6l3.500 3.500',skip:'M4.500 5.500 12 12l-7.500 6.500zM12.500 5.500 20 12l-7.500 6.500z',eye:'M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',mask:'M4 5.500c5 1.800 11 1.800 16 0V12c0 5-4 8.500-8 9-4-.500-8-4-8-9zM8 10.500h2.500M13.500 10.500H16M9 15c2 1.600 4 1.600 6 0',aim:'M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 11.900v.2',ham:'M7 7.500 12.500 2l5 5L12 12.500zM10.500 11 4 17.500l2.500 2.500L13 13.500M12 21.500h9',fire:'M12 2.500c.500 4 5.500 6 5.500 11.500a5.500 5.500 0 0 1-11 0c0-2.500 1.500-4 2.300-5.500.7 1 1.200 1.700 2.200 2C10.500 7.500 10.500 5 12 2.500z',cup:'M7 3.500h10V10a5 5 0 0 1-10 0zM7 5.500H3.500C3.500 9 5 10.500 7 10.500M17 5.500h3.500c0 3.500-1.500 5-3.500 5M12 15v3.500M8 20.500h8'};
async function awards(){
  const A=prizes(),G0=gen;World.set(th==='pixel'?'draw':'podium');
  show(`<div class="c aw"><h2>جوائز المباراة</h2><div class="aws" style="--n:${A.length>6?4:A.length>4?3:Math.min(A.length,A.length===4?4:3)}">${A.map(([ic,ti,t,n,why,im],i)=>`<article class="awc t${t} ${im?'im':''}"><div class="awi">${im?`<canvas data-i="${i}"></canvas>`:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${AIC[ic]}"/></svg>`}</div><h3>${ti}</h3>${nb(n)}<p>${esc(why)}</p></article>`).join('')}</div><div class="row">${gals.length?'<button class="alt" data-v="gl">معرض الرسمات</button>':''}${endB(1)}</div></div>`);
  stage.querySelectorAll('.awi canvas').forEach(c=>{const im=A[c.dataset.i][5].im;c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0)});
  const cs=[...stage.querySelectorAll('.awc')];
  stage.onclick=e=>{const v=e.target.dataset.v;if(v==='gl')museum();else if(v)endV(v)};
  dissolve();await zz(500);
  for(const[i,c]of cs.entries()){if(gen!==G0||!c.isConnected)return;c.classList.add('on');snd(i===cs.length-1?'win':'ok');const b=c.getBoundingClientRect();burst(b.left+b.width/2,b.top+b.height/3,[TC[A[i][2]],'#fff','#ffd83d'],16);await zz(calm?120:750)}
}
/* معرض كل رسمات المباراة */
function museum(){const G=[...gals].sort((a,b)=>(b.ok>=0)-(a.ok>=0)).slice(0,8);show(galH('معرض الرسامين',G,`<button class="main" data-v="b">رجوع للجوائز</button>${endB()}`));galP(G);stage.onclick=e=>{const v=e.target.dataset.v;if(v==='b')awards();else if(v)endV(v)}}
const galH=(ti,G,bt)=>`<div class="c gls"><h2>${ti}</h2><div class="gal" style="--g:${G.length>6?4:G.length>4?3:Math.min(4,G.length)}">${G.map(x=>`<figure><canvas></canvas><figcaption><b>${esc(x.w)}</b><small>${esc(x.p)}</small></figcaption></figure>`).join('')}</div><div class="row">${bt}</div></div>`;
const galP=G=>stage.querySelectorAll('.gal canvas').forEach((c,i)=>{const im=G[i].im;c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0)});
function final(w){
  snd('win');World.set(w===2||th==='pixel'?'draw':'podium');
  show(`<div class="c fin f${w}"><div class="fbg"></div><div class="fw">${w<2?CUP:''}<p class="note">${w===2?'خلصت الألعاب':'بطل خبصة'}</p>${nb(w===2?'تعادل':S.t[w].n)}${w<2&&!S.duo?`<small>${Array.from({length:Math.min(6,cnt(w))},(_,i)=>esc(pl(w,i))).join('، ')}</small>`:''}</div><div class="fb"><p class="pix"><span style="color:var(--o)">${tn(0)} ${S.t[0].w}</span> : <span style="color:var(--c)">${S.t[1].w} ${tn(1)}</span></p><div class="row">${prizes().length?'<button class="main" data-v="aw">الجوائز</button>':''}${endB(!prizes().length)}</div></div></div>`);if(w<2)shout('مبروووك!',TC[w],1);
  dissolve();rain(w===2?['#fff','#ffd83d','#ff4fa0']:[TC[w],'#fff','#ffd83d','#ff4fa0']);
  stage.onclick=e=>{const v=e.target.dataset.v;if(v==='aw')awards();else endV(v)};
}
$('#full').hidden=!document.fullscreenEnabled;$('#full').onclick=()=>{const p=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();p?.catch?.(()=>{$('#full').hidden=true})};
stage.addEventListener('submit',e=>e.preventDefault());
stage.addEventListener('click',e=>{const c=e.target.closest('#clk');if(c&&T){T.run=!T.run;c.classList.toggle('off',!T.run)}});
addEventListener('keydown',e=>{if(!e.repeat&&!document.body.classList.contains('sheet'))keyFn?.(e)});
/* الضغطة نفسها تصحّي الصوت قبل ما يوصل النقر، فنتذكر كيف كان قبلها: إذا كان نايم نشغّل بس، وما نكتم */
let live0=false;addEventListener('pointerdown',()=>{live0=ac?.state==='running'},true);addEventListener('keydown',()=>{live0=ac?.state==='running'},true);
const sndT=()=>{S.mute=!S.mute;save();audio();bar();skey='';snap();if(!S.mute)snd('ok')};
$('#snd').onclick=()=>{if(live0&&ac?.state==='running')return sndT();S.mute=false;save();audio();bar();setTimeout(()=>snd('ok'),150)};
$('#thb').onclick=()=>{const k=Object.keys(TH).filter(k=>!vw||k!=='pixel');setTheme(k[(k.indexOf(th)+1)%k.length])};
$('#vwb').onclick=()=>{const k=['','a','b','c'];setView(k[(k.indexOf(vw)+1)%4])};
$('#crb').onclick=()=>{S.nocrt=!S.nocrt;save();bar()};
if(!isPhone){addEventListener('pointerdown',audio);addEventListener('keydown',()=>{if(ac?.state!=='running')audio()});
  addEventListener('resize',tvOn);/* بعض التلفزيونات تعطي المقاس الجديد متأخر بعد ملء الشاشة */for(const e of['fullscreenchange','webkitfullscreenchange'])document.addEventListener(e,()=>{for(const ms of[0,120,450,1100])setTimeout(()=>dispatchEvent(new Event('resize')),ms);$('#full').textContent=document.fullscreenElement?'اطلع من ملء الشاشة':'ملء الشاشة'});document.fonts?.ready.then(fit);
  /* الأزرار تختفي إذا محد حرك الماوس، والشاشة ما تنطفي وقت اللعب */
  let it=0;const wake=()=>{document.body.classList.remove('idle');clearTimeout(it);it=setTimeout(()=>document.body.classList.add('idle'),5000)};for(const e of['pointermove','pointerdown','keydown'])addEventListener(e,wake);wake();
  awake()}
/* قائمة الشاشة: النقاط والشكل والصوت في مكان واحد. الوقت يوقف وهي مفتوحة */
const mnu=$('#mnu'),menuOn=()=>document.body.classList.contains('sheet');let mHold=null,mSure=0,mKey='';
const mSw=(v,on,a,b)=>`<button class="li" data-v="${v}" role="switch" aria-checked="${!!on}"><span>${a}${b?`<small>${b}</small>`:''}</span><i class="sw ${on?'on':''}"></i></button>`;
function menuR(){if(isPhone||!menuOn())return;const h=`<div class="shb" data-v="close"></div><section class="shs" role="dialog" aria-modal="true" aria-label="الإعدادات"><i class="grab"></i><header><h3>الإعدادات</h3><button class="mx" data-v="close" aria-label="إغلاق"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></header>
  <div class="ms">${S.on?`<h4>عدّل النقاط${g?`، ${title}`:''}</h4><div class="gl">${[0,1].map(t=>`<div class="stp t${t}"><b>${tn(t)}</b><span><button data-v="S${t}-" aria-label="نقص نقطة من ${tn(t)}">−</button><i>${g?g[t]:S.t[t].w}</i><button data-v="S${t}+" aria-label="زود نقطة لـ ${tn(t)}">+</button></span></div>`).join('')}</div>`:''}
  <h4>نوع العرض</h4>${viewer()}<h4>شكل اللعبة</h4>${picker()}</div>
  <div class="ms"><h4>الصوت والشاشة</h4><div class="gl">${mSw('M',!S.mute&&ac?.state==='running','الصوت')}${mSw('E',!S.nomem,'أصوات الميمز','بعد كل لعبة')}${mSw('L',lite,'خفف الحركات','إذا الشاشة تعلق')}${document.fullscreenEnabled?mSw('FS',document.fullscreenElement,'ملء الشاشة'):''}</div></div>
  ${g?`<button class="dng" data-v="X">${mSure?'متأكدين؟ اضغطوا مرة ثانية':'اطلعوا من اللعبة'}</button>`:''}</section>`;
  if(h===mKey&&mnu.firstChild)return;const sy=mnu.querySelector('.shs')?.scrollTop||0,f=mnu.contains(document.activeElement)?document.activeElement.dataset.v:'';mKey=h;
  if(mnu.firstChild){const n=document.createElement('div');n.innerHTML=h;mnu.querySelector('.shs').innerHTML=n.querySelector('.shs').innerHTML}else mnu.innerHTML=h;
  mnu.querySelector('.shs').scrollTop=sy;if(f)mnu.querySelector(`[data-v="${f}"]`)?.focus({preventScroll:true})}
function menu(on){if(isPhone||on===menuOn())return;if(on){if(T?.run){T.run=false;mHold=T}mSure=0;document.body.classList.add('sheet');mnu.innerHTML=mKey='';document.body.classList.remove('sheet');document.body.classList.add('sheet');menuR();void mnu.offsetWidth;mnu.classList.add('on');if(noTouch)mnu.querySelector('.stp button,.sgm button')?.focus({preventScroll:true})}
  else{mnu.classList.remove('on');document.body.classList.remove('sheet');if(mHold&&mHold===T){T.last=performance.now();T.run=true}mHold=null;if(mnu.contains(document.activeElement))document.activeElement.blur();stage.querySelector('#a')?.focus({preventScroll:true})}}
$('#mnb').onclick=()=>menu(true);
mnu.onclick=e=>{const v=e.target.closest('[data-v]')?.dataset.v;if(!v)return;if(v==='close')return menu(false);
  if(/^S[01][+-]$/.test(v)){const t=+v[1],d=v[2]==='+'?1:-1;if(g)g[t]=Math.max(0,g[t]+d);else S.t[t].w=Math.max(0,S.t[t].w+d);save();snd('tap');bar();return snap()}
  if(v==='M'){const on=!S.mute&&live0&&ac?.state==='running';S.mute=on;save();audio();bar();if(!on)setTimeout(()=>{snd('ok');menuR()},200);skey='';snap()}
  if(v==='E'){S.nomem=!S.nomem;save();skey='';snap()}if(v==='L')liteT();
  if(v==='FS')$('#full').click();if(v[0]==='Y')setTheme(v.slice(2));if(v.startsWith('V:'))setView(v[2]==='m'?S.vm||'a':v[2]);
  if(v==='X'){if(!mSure){mSure=1;setTimeout(()=>{mSure=0;menuR()},3000)}else{menu(false);return hub()}}
  snd('tap');menuR()};
addEventListener('keydown',e=>{if(e.key==='Escape'&&menuOn()){e.preventDefault();menu(false)}});
document.addEventListener('fullscreenchange',()=>menuR());
/* سحب الرجوع بالجوال ما يضيّع اللعبة: أول مرة تنبيه، والثانية ترجع للوحة */
const guard=()=>{if(!isPhone&&!noTouch&&!history.state?.kh)history.pushState({kh:1},'')};
addEventListener('popstate',()=>{if(isPhone)return;if(menuOn()){menu(false);return guard()}if(g){guard();$('#exit').click();shout('اسحب مرة ثانية للخروج','var(--yt)')}});
let sure=0;$('#exit').onclick=()=>{if(Date.now()-sure<3000){sure=0;$('#exit').textContent='اللوحة';hub()}else{sure=Date.now();$('#exit').textContent='متأكدين؟ اضغطوا مرة ثانية';setTimeout(()=>$('#exit').textContent='اللوحة',3000)}};
/* لو صورة مصغرة ما وصلت ناخذ الأصلية */
addEventListener('error',e=>{const m=e.target;if(m.tagName==='IMG'&&/\/th\//.test(m.src))m.src=m.src.replace('/th/','/img/')},true);
/* الشاشة ما تنطفي، على التلفزيون وعلى الجوالات */
function awake(){let wl=null,w=0;const lock=()=>{if(document.visibilityState!=='visible'||w||wl&&!wl.released||!navigator.wakeLock)return;w=1;navigator.wakeLock.request('screen').then(x=>wl=x).catch(()=>{}).finally(()=>w=0)};lock();document.addEventListener('visibilitychange',lock);addEventListener('pointerdown',lock)}
/* وضع الجوال */
async function phone(code,st){
  document.body.classList.add('phone');const t=+st[0];let cur=0,sb='',me0=null;inkTo=[code,st];awake();
  /* شاشة الانتظار: فريقه ونتيجة المباراة أول بأول */
  const scs=m=>m?.sc?`<div class="psc" aria-label="النتيجة">${m.sc.map(([n,v],i)=>`<div class="t${i} ${i===t?'me':''}"><b>${esc(n)}</b><i>${v}</i></div>`).join('')}</div>${m.ti?`<p class="pti">${esc(m.ti)}</p>`:''}`:'';
  const say=(a,b,bt='')=>show(`<div class="c idp">${me0?.team&&me0.name!==me0.team?`<span class="ptm c${t}">${esc(me0.team)}</span>`:''}<h2>${a}</h2><p class="note">${b}</p><div id="psc">${sb}</div>${bt}</div>`,t);
  const fail=()=>{document.body.classList.remove('lost');say('ما قدرنا نربط','تأكد إن الشاشة الكبيرة شغالة ومفتوحة على اللعبة، وجرب مرة ثانية','<button class="main" data-v="1">جرب مرة ثانية</button>');stage.onclick=e=>{if(e.target.closest('[data-v]'))location.reload()}};
  say('لحظة…','نربط جوالك بالشاشة');
  const ok=await Net.join(code,st,async m=>{if(m?.d||m?.e)return inkIn?.(m);if(!m)return;if(m.sc)sb=scs(m);if(m.id===cur){const e=$('#psc');if(e&&m.sc&&e.innerHTML!==sb){e.innerHTML=sb;e.firstElementChild?.classList.add('nw')}return}
    ink?.stop();ink=inkIn=null;document.body.classList.remove('dr');if(m.th)theme(m.th,0,m.vw||'');document.body.dataset.g=m.gm==='feud'?'feud':'';cur=m.id;me0=m;gen++;const me=m.id;$('nav b').textContent=m.name||'خبصة';
    if(!ASK[m.kind])return say(`هلا ${esc(m.name)}`,'عيونك على الشاشة الكبيرة. إذا جاء دورك بيطلع لك هنا');
    try{navigator.vibrate?.(60)}catch{}snd('go');
    const v=await ASK[m.kind](m,t);if(me!==cur)return;Net.reply(m.id,v);document.body.classList.remove('dr');
    if(m.kind==='show')show(`<div class="c"><p class="note">${esc(m.ttl)}</p><p class="big fit">${esc(m.big)}</p><p class="note">خلها عندك، لا أحد يشوف</p></div>`,t);else say(m.kind==='word'?'لحظة…':m.kind==='act'||m.kind==='draw'?'اللي بعدها…':'وصل جوابك',m.kind==='word'?'نجهز لك اللوح':'عيونك على الشاشة')});
  if(!ok)return fail();
  await new Promise(r=>setTimeout(r,7000));if(!cur)fail()}
async function hostPhone(code,key){
  document.body.classList.add('phone','hp');awake();$('nav b').textContent='المقدم';let last=0,iv=0,left=0,run=false,m=null,bl=null;
  let lastSend=0,want=0,hold=false,late=null,html='';
  const send=v=>{want=lastSend=Math.max(lastSend+1,Date.now()*8);const me=want;Net.reply(me,v);setTimeout(()=>{if(want===me)document.body.classList.add('lost')},3500)};
  /* ما نعيد الرسم والإصبع على الزر، عشان ما تضيع الضغطة */
  addEventListener('pointerdown',()=>{hold=true},true);for(const e of['pointerup','pointercancel'])addEventListener(e,()=>setTimeout(()=>{hold=false;if(late){const x=late;late=null;box(x)}},90),true);
  show('<div class="c"><h2>لحظة…</h2><p class="note">نربط جوالك بالشاشة</p></div>');
  const draw=()=>{const c=$('#hc');if(c)c.textContent=Math.max(0,Math.ceil(left))};
  const sw=(v,on,a,b)=>`<button class="li" data-v="${v}" role="switch" aria-checked="${on}"><span>${a}${b?`<small>${b}</small>`:''}</span><i class="sw ${on?'on':''}"></i></button>`;
  const setup=()=>`<div class="hs1"><header><h2>جهّز المباراة</h2><button class="mr" data-v="more" aria-label="الإعدادات">${DOT}</button></header>
  <div class="sgm" role="group" aria-label="كم أنتم؟">${[['فرق',0],['اثنين بس',1]].map(([a,v])=>`<button type="button" data-v="D${v}" class="${v==m.duo?'on':''}" aria-pressed="${v==m.duo}">${a}</button>`).join('')}</div>
  <form class="set">${m.t.map((t,i)=>`<div class="gl t${i}"><label><span>${m.duo?'اللاعب':'الفريق'}</span><input id="n${i}" maxlength="16" value="${esc(t.n)}" enterkeyhint="done"></label>${m.duo?'':`<label><span>أسماؤهم</span><input id="p${i}" maxlength="120" value="${esc(t.p)}" placeholder="سعد، فهد" enterkeyhint="done"></label>`}</div>`).join('')}
  <div class="gl"><div class="tgr"><span>الفوز من</span><div class="seg">${(m.duo?[1,2,3]:[2,3,4,5,6]).map(n=>`<label><input type="radio" name="tg" id="tg${n}" value="${n}" ${n===m.target?'checked':''}><span>${n}</span></label>`).join('')}</div></div></div>
  <p class="note">${m.duo?'6 ألعاب، والجوال يصير زر الضغط':'افصل بين الأسماء بفاصلة'}</p><div class="dock"><button class="main" data-v="setup">ابدأ اللعب</button></div></form></div>${sheet()}`;
  const DOT='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="2.2"/><circle cx="12" cy="12" r="2.2"/><circle cx="19" cy="12" r="2.2"/></svg>';
  /* كل شي ما تحتاجه وسط اللعب ينزل في ورقة وحدة */
  const sheet=()=>`<div class="shb" data-v="close"></div><section class="shs" role="dialog" aria-label="الإعدادات"><i class="grab"></i>
  ${m.on?`<h4>عدّل النقاط</h4><div class="gl">${m.sc.map(([n,v],i)=>`<div class="stp t${i}"><b>${esc(n)}</b><span><button data-v="S${i}-" aria-label="نقص نقطة من ${esc(n)}">−</button><i>${v}</i><button data-v="S${i}+" aria-label="زود نقطة لـ ${esc(n)}">+</button></span></div>`).join('')}</div>`:''}
  ${m.rec?.length||m.nb?`<h4>الصور الغلط</h4><div class="gl">${(m.rec||[]).map(([k,a,x],i)=>`<button class="li ${x?'bdx':''}" data-v="F:${esc(k)}"><span>${esc(a)}${i?'':'<small>آخر صورة طلعت</small>'}</span><em>${x?'رجّعها':'غلط'}</em></button>`).join('')}${m.nb&&!bl?`<button class="li" data-v="BL"><span>كل اللي شلتوها</span><em>${m.nb}</em></button>`:''}</div>${bl&&m.nb?`<h4>كل اللي شلتوها (${m.nb})</h4><div class="gl">${bl.map(([k,d,a])=>`<button class="li bdx" data-v="F:${esc(k)}"><span>${esc(a)}<small>${esc(d)}</small></span><em>رجّعها</em></button>`).join('')}<button class="li" data-v="CP"><span>انسخ القائمة</span></button></div>`:''}`:''}
  <h4>نوع العرض</h4>${viewer()}<h4>شكل اللعبة</h4>${picker()}
  <h4>الشاشة</h4><div class="gl">${sw('M',m.mu,'صوت الشاشة',m.au?'':'اضغطوا على الشاشة مرة عشان يشتغل')}${sw('E',m.me,'أصوات الميمز','بعد كل لعبة')}${sw('L',m.li,'خفف الحركات','إذا التلفزيون يعلق')}</div>
  ${m.g?'<button class="dng" data-v="X">إنهاء هذي اللعبة</button>':''}<button class="cls" data-v="close">تم</button></section>`;
  const cvr=v=>{if(m.sc2==='b')return`gm-${v}`;const d=DECKS[v];return m.sc2==='c'&&d&&d.cover!=='sa'?d.cover:''};
  const ctl=()=>{const bdb=m.b.some(b=>b[0]==='bad'),L=[...m.ex,...m.b.filter(b=>b[0]!=='bad'&&!(m.ex.length&&b[0]==='go'))],grid=!!m.sc2,many=!grid&&L.length>5,F=b=>`<button class="${b[2]||''}" data-v="b:${esc(b[0])}">${esc(b[1])}</button>`,
    pics=grid?L.filter(b=>/^[a-z]{3,}$|^\d+$/.test(b[0])):[],rest=L.filter(b=>!pics.includes(b)),pm2=rest.filter(b=>b[0]==='+'||b[0]==='-'),rs=rest.filter(b=>!pm2.includes(b)),
    pair=rs.length===2&&!rs.some(b=>b[1].length>16)||rs.length>=2&&/c0/.test(rs[0][2])&&/c1/.test(rs[1][2]);
    return`<div class="hpw"><header>${m.on?`<button class="scp" data-v="more" aria-label="النقاط، اضغط للتعديل">${m.sc.map(([n,v],i)=>`<span class="t${i}"><b>${esc(n)}</b><i>${v}</i></span>`).join('')}</button>`:'<span></span>'}<button class="mr" data-v="more" aria-label="الإعدادات">${DOT}</button></header>
  <div class="hmd">${m.ans?`<div class="hans"><small>الجواب، لك بس</small>${esc(m.ans)}</div>`:''}
  <div class="hti">${m.no&&m.no!==m.ti?`<p class="note">${esc(m.no)}</p>`:''}<h3>${esc(m.ti)}</h3></div>
  ${m.loc?'<p class="note">لاعب يجاوب من الشاشة الكبيرة الحين</p>':''}
  ${m.inp?'<input id="ha" maxlength="40" autocomplete="off" placeholder="اكتب الجواب أو التلميح" aria-label="الجواب أو التلميح" enterkeyhint="send">':''}
  ${pics.length?`<div class="hb hpx">${pics.map((b,i,l)=>`${b[3]&&b[3]!==l[i-1]?.[3]?`<p class="hgt">${esc(b[3])}</p>`:''}<button data-v="b:${esc(b[0])}">${cvr(b[0])?`<img src="th/${cvr(b[0])}.webp" alt="" loading="lazy">`:'<i></i>'}<span>${esc(b[1])}</span></button>`).join('')}</div>`:''}
  ${many?`<div class="hb many">${rs.map(F).join('')}</div>`:''}</div>
  ${m.ck||!many&&rs.length||pm2.length?`<div class="dock">${m.ck?`<button class="hck ${m.run?'':'off'}" data-v="T" aria-label="${m.run?'وقّف الوقت':'كمّل الوقت'}"><i id="hc"></i><span>${m.run?'وقّف الوقت':'كمّل الوقت'}</span></button>`:''}${pm2.length?`<div class="hb pair">${pm2.map(F).join('')}</div>`:''}${!many&&rs.length?`<div class="hb ${pair?'pair':''}">${rs.map(F).join('')}</div>`:''}${bdb?'<button class="bdb" data-v="b:bad">الصورة غلط؟ بدّلها</button>':''}</div>`:''}</div>${sheet()}`};
  let arm=0;
  const box=x=>{if(x?.kind!=='host'||x.id<=last)return;if(x.ack>=want){want=0;document.body.classList.remove('lost');$('.thp .wait')?.classList.remove('wait')}if(hold){late=x;return}last=x.id;const pm=m;m=x;if(x.bl)bl=x.bl;else if(!x.nb)bl=null;else if(bl&&pm&&x.nb>pm.nb)bl=null;left=x.left;run=x.run;const nt=x.th&&(x.th!==th||(x.vw||'')!==vw);if(nt)theme(x.th,0,x.vw||'');document.body.dataset.g=x.gm==='feud'?'feud':'';if(x.hs&&pm?.hs&&$('form.set')&&JSON.stringify([pm.t,pm.target,pm.duo,pm.mu,pm.au,pm.me,pm.li])===JSON.stringify([x.t,x.target,x.duo,x.mu,x.au,x.me,x.li])){$('.thp').outerHTML=picker();$('.vwp').outerHTML=viewer();return}const hv=$('#ha')?.value;const sy=scrollY,was=!!$('.hpw');const nh=x.hs?setup():ctl(),gone=pm&&(pm.ti!==x.ti||pm.sc2!==x.sc2||pm.g!==x.g);if(gone&&!(pm.on&&x.on&&pm.g===x.g))document.body.classList.remove('sheet');document.body.classList.toggle('same',!gone&&!!pm);const sst=$('.shs')?.scrollTop||0;if(nh===html&&$('#stage').firstChild&&!$('#stage [data-v]:disabled')){draw();return}html=nh;show(nh);if(hv&&$('#ha'))$('#ha').value=hv;if(was&&x.on&&!x.ans)scrollTo(0,0);draw();arm=0;if($('.shs'))$('.shs').scrollTop=sst;
    stage.onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;const v=b.dataset.v;if(v==='more'||v==='close'){document.body.classList.toggle('sheet',v==='more');return}try{navigator.vibrate?.(20)}catch{}
      if(v==='setup')return send({setup:{n:[$('#n0').value,$('#n1').value],p:[$('#p0')?.value,$('#p1')?.value],target:+($('[name=tg]:checked')?.value||(m.duo?2:4))}});
      if(v==='CP'){const tx='الصور الغلط في خبصة:\n'+bl.map(([k,d,a])=>`- ${d}: ${a} (${k})`).join('\n'),sp=b.querySelector('span'),dn=y=>{sp.textContent=y?'انتسخت':'ما قدرت أنسخها'};const f=()=>{const e=document.createElement('textarea');e.value=tx;b.after(e);e.select();let y=false;try{y=document.execCommand('copy')}catch{}e.remove();dn(y)};try{navigator.clipboard.writeText(tx).then(()=>dn(1),f)}catch{f()}return}
      if(v.startsWith('F:')&&bl)bl=bl.filter(x=>x[0]!==v.slice(2));
      if(v==='X'){if(!arm){arm=1;b.textContent='متأكد؟ اضغط مرة ثانية';return}document.body.classList.remove('sheet')}
      if(b.matches('.sgm button')){b.parentNode.querySelectorAll('button').forEach(z=>z.classList.toggle('on',z===b))}const sx=b.querySelector('.sw');if(sx)sx.classList.toggle('on');
      if(v.startsWith('b:')){send({c:v.slice(2),sid:m.sid,a:$('#ha')?.value});if(/^b:[+-]\d*$/.test(v)===false)b.disabled=true}else{if(v[0]==='Y')b.classList.add('wait');send({c:v})}}};
  const ok=await Net.join(code,'h',box,key);
  iv=setInterval(()=>{if(m?.ck&&run){left-=.25;draw()}},250);
  await sleep(ok?7000:0);if(!m){show('<div class="c"><h2>ما قدرنا نربط</h2><p class="note">تأكد إن الشاشة الكبيرة شغالة ومفتوحة على اللعبة، وجرب مرة ثانية</p><button class="main" data-v="1">جرب مرة ثانية</button></div>');stage.onclick=e=>{if(e.target.closest('[data-v]'))location.reload()}}}
const rid=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),b=>'abcdefghjkmnpqrstuvwxyz23456789'[b%31]).join('');
if(!isPhone&&!TVUA&&!/KhabsaTV/.test(navigator.userAgent)&&matchMedia('(hover:hover) and (pointer:fine)').matches)document.documentElement.dataset.kb=1;
theme('stickers',1);if(!isPhone)World.start();else document.body.classList.remove('crt');
const start=d=>{const j=location.hash.match(/^#j-([a-z0-9]{6})-([01]-\d{1,2})$/);if(j)return phone(j[1],j[2]);const hj=location.hash.match(/^#h-([a-z0-9]{6})-([a-z0-9]{8})$/);if(hj)return hostPhone(hj[1],hj[2]);let s=d?.t?d:null;if(!s)try{s=JSON.parse(localStorage.getItem('khabsa1'))}catch{}if(s?.t)S={...S,...s};/* الملصقات صارت الأساسي: نرجّع الكل لها مرة وحدة، وبعدها اختيارهم يبقى */if(S.dv!==1){S.dv=1;delete S.theme;S.vw=''}/* الخلل القديم كتم الصوت عند ناس بدون ما يدرون: نفتحه مرة وحدة */if(S.av!==1){S.av=1;S.mute=false;delete S.nomus}liteOn();theme(S.theme,1,S.vw||'');S.code??=rid(6);S.key??=rid(16);S.hk??=rid(8);save();Net.init(S.code,S.key,S.hk).then(()=>{if(!Net.ok)return;if(!S.on&&!document.activeElement?.matches('input'))home();else if(S.on&&!g&&$('.board'))hub()});const cu=S.cur,G=cu&&GAMES.some(x=>x[0]===cu.id)&&S.done[cu.id]==null&&cu.g?.[0]+cu.g?.[1]>0;S.on?G&&!S.q?resume(cu):hub():home()};
const hot=window.claude?.hot;addEventListener('hashchange',()=>location.reload());hot?.snapshot?.(()=>S);hot?.ready?hot.ready(start):start(hot?.data);

}
