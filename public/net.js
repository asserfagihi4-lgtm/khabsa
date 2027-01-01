/* ربط الجوالات. على موقعكم: عن طريق server.js. داخل Claude: عن طريق room */
const Net={ok:false,mode:'',box:{},on:{},cb:null,code:'',key:'',n:Date.now(),last:0,inst:Math.random().toString(36).slice(2),room:null,
  /* اتصال يرجع لحاله: إذا سكت الخادم أو طاح نفتح واحد جديد */
  stream(url,on,open){
    let es=null,t=0,tm=0,dead=false,wt=0,tries=0;
    /* القطعة القصيرة ترجع بدون ما يحسون: التنبيه يطلع بس إذا طوّلت أكثر من 5 ثواني */
    const mark=v=>{if(!v){clearTimeout(wt);wt=0;tries=0;document.body.classList.remove('lost')}else wt||=setTimeout(()=>{if(!dead&&!document.hidden)document.body.classList.add('lost')},5000)};
    const go=()=>{if(dead)return;clearTimeout(tm);es?.close();t=Date.now();const e=es=new EventSource(url());
      e.onopen=()=>{t=Date.now();mark(false);open?.()};
      e.onmessage=x=>{t=Date.now();const m=JSON.parse(x.data);if(m.hb)return;if(m.bye){dead=true;mark(false);e.close()}on(m)};
      e.onerror=()=>{if(e!==es||dead)return;e.close();mark(true);clearTimeout(tm);tm=setTimeout(go,tries++?1200:150)}};
    const wake=()=>{if(!document.hidden&&(es?.readyState===2||Date.now()-t>10000))go()};
    setInterval(()=>{if(!dead&&Date.now()-t>20000){mark(true);go()}},4000);
    addEventListener('online',go);addEventListener('pageshow',wake);document.addEventListener('visibilitychange',wake);go()},
  /* إرسال مضمون: يعيد لين يوصل، وبالترتيب */
  line:Promise.resolve(),
  post(url,body){const go=async()=>{for(let i=0;i<12;i++){try{const c=new AbortController(),k=setTimeout(()=>c.abort(),5000),r=await fetch(url,{method:'POST',body,signal:c.signal});clearTimeout(k);if(r.ok||r.status===403)return r.ok}catch{}await new Promise(r=>setTimeout(r,Math.min(2500,400*(i+1))))}return false};return this.line=this.line.then(go,go)},
  async ping(n=1){for(;n--;){try{const r=await fetch('api/ping',{cache:'no-store'});if(r.ok&&await r.text()==='khabsa')return true;if(r.status<500)return false}catch{}if(n)await new Promise(r=>setTimeout(r,1500))}return false},
  async init(code,key,hk){this.code=code;this.key=key;this.hk=hk;
    if(await this.ping(4)){this.mode='sse';this.ok=true;setInterval(()=>this.ping(),24e4);this.stream(()=>`api/s?c=${code}&id=host&k=${key}&hk=${hk}&i=${this.inst}&l=${this.last}`,m=>this.hear(m),()=>{for(const s in this.box)this.flush(s)});return}
    try{const room=await window.claude?.use?.('room');if(room){this.room=room;this.mode='room';this.ok=true;const seen={};room.onPeers(({peers})=>{const now={};for(const p of peers){const d=p.presence;if(d.j!==code||!/^([01]-\d{1,2}|h)$/.test(d.s))continue;now[d.s]=1;if(!this.on[d.s])this.hear({from:d.s,up:1});if(d.id&&seen[p.peer]!==d.id){seen[p.peer]=d.id;this.hear({from:d.s,id:d.id,v:d.v})}}for(const s in this.on)if(this.on[s]&&!now[s])this.hear({from:s,up:0})},()=>{this.ok=false})}}catch{}},
  hear(m){if(m?.bye)return this.byeCb?.();
    if(m?.peers){for(const s of m.peers)if(!this.on[s])this.hear({from:s,up:1});for(const s in this.on)if(this.on[s]&&!m.peers.includes(s))this.hear({from:s,up:0});return}
    if(typeof m?.from!=='string')return;if(m.n){if(m.n<=this.last)return;this.last=m.n}if('up'in m){if(!!this.on[m.from]===!!m.up)return;this.on[m.from]=!!m.up}if(m.from==='h')return this.hostCb?.(m);this.cb?.(m)},
  put(seat,spec){this.box[seat]={...spec,id:++this.n};this.flush(seat);return this.n},
  flush(seat){if(this.mode==='sse'){const b=this.box[seat],go=i=>fetch(`api/m?c=${this.code}&to=${seat}&k=${this.key}`,{method:'POST',body:JSON.stringify(b)}).then(r=>{if(!r.ok&&r.status!==403)throw 0}).catch(()=>{if(i<8&&this.box[seat]===b)setTimeout(()=>go(i+1),700)});go(0)}
    else if(this.room){const p={};for(const s in this.box)if(this.on[s]||s===seat)p[s]=this.box[s];this.room.presence({h:this.code,p}).catch(()=>{})}},
  /* رسالة عابرة لجوال واحد: ما تنحفظ ولا تنعاد */
  hint(seat,e){if(this.mode==='sse')fetch(`api/m?c=${this.code}&to=${seat}&k=${this.key}`,{method:'POST',body:JSON.stringify({e})}).catch(()=>{})},
  /* دفعة رسم من الجوال. يرجع كم خطوة عند الخادم، أو -1 إذا الرسمة انتهت */
  async ink(code,seat,d){const c=new AbortController(),k=setTimeout(()=>c.abort(),4000);try{const r=await fetch(`api/d?c=${code}&from=${seat}`,{method:'POST',body:JSON.stringify(d),signal:c.signal});if(!r.ok)throw 0;return(await r.json()).n}finally{clearTimeout(k)}},
  url(seat){const b=this.mode==='room'?'https://claude.ai/artifact/SdE5mcQBcEL3nnsKzfXjtK':location.href.split('#')[0];return seat==='h'?`${b}#h-${this.code}-${this.hk}`:`${b}#j-${this.code}-${seat}`},
  qr(seat){const q=qrcode(0,'M');q.addData(this.url(seat));q.make();const n=q.getModuleCount();let d='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))d+=`M${x+3} ${y+3}h1v1h-1z`;return`<svg class="qr" viewBox="0 0 ${n+6} ${n+6}" shape-rendering="crispEdges" role="img" aria-label="باركود الدخول"><path fill="#fff" d="M0 0h${n+6}v${n+6}H0z"/><path d="${d}"/></svg>`},
  /* جهة الجوال */
  async join(code,seat,onBox,key=''){
    if(await this.ping(4)){this.stream(()=>`api/s?c=${code}&id=${seat}&k=${key}`,m=>{if(!m.bye)onBox(m)});this.reply=(id,v)=>this.post(`api/m?c=${code}&to=host&from=${seat}&k=${key}`,JSON.stringify({id,v}));return true}
    try{const room=await window.claude?.use?.('room');if(room){room.presence({j:code,s:seat});room.onPeers(({peers})=>{for(const p of peers)if(p.presence.h===code&&p.presence.p?.[seat])onBox(p.presence.p[seat])});this.reply=(id,v)=>room.presence({id,v});return true}}catch{}
    return false},reply(){}};
