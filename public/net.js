/* ربط الجوالات. على موقعكم: عن طريق server.js. داخل Claude: عن طريق room */
const Net={ok:false,mode:'',box:{},on:{},cb:null,code:'',key:'',n:Date.now()%1e9,room:null,
  async init(code,key,hk){this.code=code;this.key=key;this.hk=hk;
    try{const r=await fetch('api/ping',{cache:'no-store'});if(r.ok&&await r.text()==='khabsa'){this.mode='sse';this.ok=true;setInterval(()=>fetch('api/ping',{cache:'no-store'}).catch(()=>{}),24e4);const es=new EventSource(`api/s?c=${code}&id=host&k=${key}&hk=${hk}`);es.onmessage=e=>this.hear(JSON.parse(e.data));es.onopen=()=>{for(const s in this.box)this.flush(s)};return}}catch{}
    try{const room=await window.claude?.use?.('room');if(room){this.room=room;this.mode='room';this.ok=true;const seen={};room.onPeers(({peers})=>{const now={};for(const p of peers){const d=p.presence;if(d.j!==code||!/^([01]-\d{1,2}|h)$/.test(d.s))continue;now[d.s]=1;if(!this.on[d.s])this.hear({from:d.s,up:1});if(d.id&&seen[p.peer]!==d.id){seen[p.peer]=d.id;this.hear({from:d.s,id:d.id,v:d.v})}}for(const s in this.on)if(this.on[s]&&!now[s])this.hear({from:s,up:0})},()=>{this.ok=false})}}catch{}},
  hear(m){if(typeof m?.from!=='string')return;if('up'in m)this.on[m.from]=!!m.up;if(m.from==='h')return this.hostCb?.(m);this.cb?.(m)},
  put(seat,spec){this.box[seat]={...spec,id:++this.n};this.flush(seat);return this.n},
  flush(seat){if(this.mode==='sse')fetch(`api/m?c=${this.code}&to=${seat}&k=${this.key}`,{method:'POST',body:JSON.stringify(this.box[seat])}).catch(()=>{});
    else if(this.room){const p={};for(const s in this.box)if(this.on[s]||s===seat)p[s]=this.box[s];this.room.presence({h:this.code,p}).catch(()=>{})}},
  url(seat){const b=this.mode==='room'?'https://claude.ai/artifact/SdE5mcQBcEL3nnsKzfXjtK':location.href.split('#')[0];return seat==='h'?`${b}#h-${this.code}-${this.hk}`:`${b}#j-${this.code}-${seat}`},
  qr(seat){const q=qrcode(0,'M');q.addData(this.url(seat));q.make();const n=q.getModuleCount();let d='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))d+=`M${x+3} ${y+3}h1v1h-1z`;return`<svg class="qr" viewBox="0 0 ${n+6} ${n+6}" shape-rendering="crispEdges" role="img" aria-label="باركود الدخول"><path fill="#fff" d="M0 0h${n+6}v${n+6}H0z"/><path d="${d}"/></svg>`},
  /* جهة الجوال */
  async join(code,seat,onBox,key=''){
    try{const r=await fetch('api/ping',{cache:'no-store'});if(r.ok&&await r.text()==='khabsa'){const es=new EventSource(`api/s?c=${code}&id=${seat}&k=${key}`);es.onmessage=e=>onBox(JSON.parse(e.data));this.reply=(id,v)=>fetch(`api/m?c=${code}&to=host&from=${seat}&k=${key}`,{method:'POST',body:JSON.stringify({id,v})});return true}}catch{}
    try{const room=await window.claude?.use?.('room');if(room){room.presence({j:code,s:seat});room.onPeers(({peers})=>{for(const p of peers)if(p.presence.h===code&&p.presence.p?.[seat])onBox(p.presence.p[seat])});this.reply=(id,v)=>room.presence({id,v});return true}}catch{}
    return false},reply(){}};
