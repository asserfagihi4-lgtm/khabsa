/* ═══ لوح الرسم ═══
   كل رسمة = سجل خطوات يكبر بس، بإحداثيات 1200×900:
   [0,لون,عرض,س,ص] بداية خط · [1,س,ص,س,ص…] تكملة · [4] رفع الإصبع · [2] تراجع · [3] مسح الكل
   الجوال والشاشة يستخدمون نفس اللوح، فالرسمة تطلع متطابقة. */
const INKS=['#1b1b22','#e0342b','#f08a1d','#f7c52b','#2ea35a','#2b6be4','#8a4fd0','#8b5a2b','#ffffff'],INKN=['أسود','أحمر','برتقالي','أصفر','أخضر','أزرق','بنفسجي','بني','ممحاة'],PENS=[9,20,44];
class Board{
  constructor(cv,{live=false,w=1200,pen=null}={}){this.cv=cv;this.live=live;this.pen=pen;this.k=w/1200;cv.width=w;cv.height=w*.75;this.c=cv.getContext('2d');this.log=[];this.sk=[];this.wait=[];this.raf=0;this.paint()}
  /* يضيف خطوات من رقم s، والمكرر يتجاهله */
  feed(s,o){const n=this.log.length;if(s>n)return false;const add=o.slice(n-s);if(!add.length)return true;this.log.push(...add);
    if(!this.live){for(const x of add)this.step(x);return true}
    /* على الشاشة: نوزع النقاط على اللقطات عشان الخط يمشي بنعومة حتى لو النت متقطع */
    for(const x of add)if(x[0]===1)for(let i=1;i+1<x.length;i+=2)this.wait.push([1,x[i],x[i+1]]);else this.wait.push(x);
    if(!this.raf)this.raf=requestAnimationFrame(()=>this.tick());return true}
  tick(){this.raf=0;if(!this.cv.isConnected){this.flush();return}let n=Math.max(1,Math.ceil(this.wait.length/7));while(n--&&this.wait.length)this.step(this.wait.shift());if(this.wait.length)this.raf=requestAnimationFrame(()=>this.tick())}
  flush(){cancelAnimationFrame(this.raf);this.raf=0;for(const x of this.wait)this.step(x);this.wait=[]}
  step(x){const L=this.sk.at(-1);
    if(x[0]===0){const s={c:INKS[x[1]]||INKS[0],w:PENS[x[2]]||PENS[0],p:[x[3],x[4]],er:x[1]===8};this.sk.push(s);this.dot(s);this.tip(x[3],x[4],s)}
    else if(x[0]===1){if(!L?.p)return;for(let i=1;i+1<x.length;i+=2){L.p.push(x[i],x[i+1]);this.seg(L,L.p.length/2-1)}this.tip(L.p.at(-2),L.p.at(-1),L)}
    else if(x[0]===4){if(L?.p)this.tail(L);this.tip()}
    else if(x[0]===2){this.sk.pop();this.paint();this.tip()}
    else if(x[0]===3){if(L?.p)this.sk.push({});this.paint();this.tip()}}
  set(s){const c=this.c;c.strokeStyle=c.fillStyle=s.c;c.lineWidth=s.w;c.lineCap=c.lineJoin='round'}
  dot(s){const c=this.c;this.set(s);c.beginPath();c.arc(s.p[0],s.p[1],s.w/2,0,7);c.fill()}
  seg(s,i){const c=this.c,p=s.p,X=j=>p[j*2],Y=j=>p[j*2+1];this.set(s);c.beginPath();
    if(i<2){c.moveTo(X(0),Y(0));c.lineTo((X(0)+X(1))/2,(Y(0)+Y(1))/2)}
    else{c.moveTo((X(i-2)+X(i-1))/2,(Y(i-2)+Y(i-1))/2);c.quadraticCurveTo(X(i-1),Y(i-1),(X(i-1)+X(i))/2,(Y(i-1)+Y(i))/2)}c.stroke()}
  tail(s){const p=s.p,n=p.length;if(n<4)return;const c=this.c;this.set(s);c.beginPath();c.moveTo((p[n-4]+p[n-2])/2,(p[n-3]+p[n-1])/2);c.lineTo(p[n-2],p[n-1]);c.stroke()}
  tip(x,y,s){const e=this.pen;if(!e)return;if(x==null||s.er){e.classList.remove('on');return}e.classList.add('on');e.style.transform=`translate(${(x/1200*this.cv.clientWidth).toFixed(1)}px,${(y/900*this.cv.clientHeight).toFixed(1)}px)`}
  /* يعيد رسم كل شي: بعد التراجع أو المسح */
  paint(){const c=this.c;c.setTransform(this.k,0,0,this.k,0,0);c.fillStyle='#fff';c.fillRect(0,0,1200,900);let a=this.sk.length;while(a&&this.sk[a-1].p)a--;
    for(const s of this.sk.slice(a)){this.dot(s);for(let i=1;i<s.p.length/2;i++)this.seg(s,i);this.tail(s)}}
  get empty(){return!this.sk.at(-1)?.p&&!this.wait.length}
  /* نسخة للمعرض */
  shot(w=480){this.flush();const t=document.createElement('canvas');t.width=w;t.height=w*.75;t.getContext('2d').drawImage(this.cv,0,0,w,w*.75);return t}
}
/* أدوات الرسم حول اللوح */
const inkBar=()=>`<div class="tls"><div class="clr" role="group" aria-label="اللون">${INKS.map((c,i)=>`<button type="button" data-ink="${i}" class="${i?'':'on'} ${i===8?'er':''}" aria-label="${INKN[i]}" aria-pressed="${!i}" style="--k:${c}">${i===8?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.500 14.500 13 6a2.500 2.500 0 0 1 3.500 0l3 3a2.500 2.500 0 0 1 0 3.500L13 19H8.500l-4-4a.4.4 0 0 1 0-.5zM9.500 9.500l6.500 6.500M8 19.500h12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>':''}</button>`).join('')}</div>
<div class="szs"><div role="group" aria-label="سماكة القلم">${PENS.map((w,i)=>`<button type="button" data-pen="${i}" class="${i===0?'on':''}" aria-label="${['رفيع','وسط','عريض'][i]}" aria-pressed="${i===0}"><i style="--w:${[7,14,25][i]}px"></i></button>`).join('')}</div>
<div><button type="button" data-do="undo" aria-label="تراجع"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5 4.500 9.500 9 14M5 9.500h9a5 5 0 0 1 0 10h-3" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" /></svg></button><button type="button" data-do="wipe" aria-label="امسح الكل"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.500 7h15M9.500 7V4.500h5V7M6.500 7l1 12.500h9l1-12.500M10.200 10.500v5.500M13.800 10.500v5.500" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div></div></div>`;
/* يشغّل اللوح للرسم بالإصبع أو الماوس. send(بداية، خطوات) ترسل الجديد وترجع كم وصل */
function inkOn(root,cv,{send=null,log=null,w=1200}={}){
  const B=new Board(cv,{w});let ink=0,pen=0,id=null,buf=[],lx=0,ly=0,dead=false,ack=0,sent=0,fl=0,tm=0,bad=0;
  const op=o=>{B.log.push(o);B.step(o)},cut=()=>{if(!buf.length)return;for(let i=0;i<buf.length;i+=120)B.log.push([1,...buf.slice(i,i+120)]);buf=[]};
  const at=e=>{const r=cv.getBoundingClientRect();return[Math.round(Math.min(1230,Math.max(-30,(e.clientX+ox-r.left)/r.width*1200))),Math.round(Math.min(930,Math.max(-30,(e.clientY+oy-r.top)/r.height*900)))]};
  /* الضغطة لازم تكون داخل اللوح. إذا المتصفح أعطى مكان برا اللوح نصحح من مكانها داخل العنصر نفسه */
  let ox=0,oy=0;const aim=e=>{ox=oy=0;const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;if((x<-6||y<-6||x>r.width+6||y>r.height+6)&&e.offsetX>=0&&e.offsetY>=0&&e.offsetX<=r.width+6&&e.offsetY<=r.height+6){ox=e.offsetX-x;oy=e.offsetY-y}};
  /* النقاط الوسيطة أنعم، بس بعض متصفحات الأندرويد تعطيها بمكان غلط (زاوية الشاشة). ناخذها بس إذا كانت على طريق الإصبع فعلًا */
  let px=0,py=0;const mids=e=>{let l=[];try{l=e.getCoalescedEvents?.()||[]}catch{}const d=Math.hypot(e.clientX-px,e.clientY-py),z=l.at(-1),ok=l.length>1&&Math.hypot(z.clientX-e.clientX,z.clientY-e.clientY)<=3&&l.every(q=>Math.hypot(q.clientX-px,q.clientY-py)+Math.hypot(q.clientX-e.clientX,q.clientY-e.clientY)<=d*2+60);px=e.clientX;py=e.clientY;return ok?l:[e]};
  const move=e=>{const L=B.sk.at(-1);for(const q of mids(e)){const[x,y]=at(q);if(Math.hypot(x-lx,y-ly)<3.5)continue;lx=x;ly=y;buf.push(x,y);L.p.push(x,y);B.seg(L,L.p.length/2-1)}};
  const up=e=>{if(e&&e.pointerId!==id)return;if(id===null)return;id=null;cut();op([4]);push()};
  const full=()=>B.log.length>8000;
  cv.addEventListener('pointerdown',e=>{if(dead||id!==null||e.button>0||full())return;e.preventDefault();id=e.pointerId;try{cv.setPointerCapture(id)}catch{}aim(e);px=e.clientX;py=e.clientY;[lx,ly]=at(e);op([0,ink,ink===8?2:pen,lx,ly]);sure();push()});
  cv.addEventListener('pointermove',e=>{if(e.pointerId===id&&!dead)move(e)});
  for(const k of['pointerup','pointercancel','lostpointercapture'])cv.addEventListener(k,up);
  /* الصفحة ما تنسحب ولا تكبر والإصبع على اللوح */
  for(const k of['touchstart','touchmove'])cv.addEventListener(k,e=>e.preventDefault(),{passive:false});cv.addEventListener('contextmenu',e=>e.preventDefault());
  let arm=0;const wb=root.querySelector('[data-do=wipe]'),sure=()=>{if(arm){clearTimeout(arm);arm=0;wb.classList.remove('sure')}};
  root.addEventListener('click',e=>{const b=e.target.closest('[data-ink],[data-pen],[data-do]');if(!b||dead)return;up();
    if(b.dataset.ink||b.dataset.pen){const k=b.dataset.ink?'ink':'pen';if(k==='ink')ink=+b.dataset.ink;else pen=+b.dataset.pen;root.querySelectorAll(`[data-${k}]`).forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});sure();return}
    if(full())return;
    if(b.dataset.do==='undo'){sure();if(B.sk.length){op([2]);push()}return}
    if(B.empty)return sure();if(!arm){wb.classList.add('sure');arm=setTimeout(sure,2200);return}sure();op([3]);push()});
  /* الإرسال: دفعة كل 60 جزء، وما ننتظر رد اللي قبلها. إذا ضاعت وحدة نعيد من آخر رقم وصل */
  async function push(){if(!send||dead)return;clearTimeout(tm);tm=0;cut();const s=sent,n=B.log.length;if(s<n&&fl<6){const o=[];let z=0;for(let i=s;i<n&&o.length<60&&z<900;i++){o.push(B.log[i]);z+=B.log[i].length}sent=s+o.length;fl++;
      send(s,o).then(k=>{bad=0;if(k<0){stop();return}ack=Math.max(ack,k);if(k<s&&fl<=1)sent=Math.min(sent,k)},()=>{bad++;sent=Math.min(sent,ack)}).finally(()=>{fl--;if(!dead&&!tm&&(sent<B.log.length||ack<sent&&!fl)){if(!fl&&ack<sent)sent=ack;tm=setTimeout(push,Math.min(1500,60+bad*250))}});
      if(sent<B.log.length&&!tm)tm=setTimeout(push,20)}}
  const iv=send?setInterval(()=>{if(!tm&&(buf.length||sent<B.log.length))push()},60):0;
  const stop=()=>{if(dead)return;setTimeout(()=>{if(!cv.isConnected)cv.width=cv.height=0},4000);if(id!==null){id=null;cut();op([4])}dead=true;clearInterval(iv);clearTimeout(tm);sure()};
  if(log?.length){B.feed(0,log);ack=sent=log.length}
  return{B,stop,push,get done(){return ack>=B.log.length&&!buf.length},restore(o){if(o.length>B.log.length&&!buf.length&&id===null){B.log=[];B.sk=[];B.feed(0,o);B.paint();ack=sent=o.length}}}}
