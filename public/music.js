/* موسيقى آركيد أصلية، مكتوبة نوتة نوتة على مقام حجاز */
const Music={on:true,track:'',i:0,next:0,iv:0,ctx:null,out:null,hot:false,
T:{calm:{bpm:92,l:[74,0,0,75,0,0,78,0,79,0,78,0,75,0,74,0,70,0,0,72,0,74,0,0,75,0,74,0,72,0,70,0,74,0,0,78,0,0,81,0,82,0,81,0,79,0,78,0,79,0,78,0,75,0,74,0,72,0,75,0,74,0,0,0],b:[50,0,0,0,57,0,0,0,50,0,0,0,57,0,55,0,46,0,0,0,53,0,0,0,48,0,0,0,55,0,0,0],h:4,lv:.02},
fast:{bpm:140,l:[74,74,78,79,81,79,78,75,74,0,78,0,79,81,82,81,79,79,78,75,74,75,78,0,79,78,75,74,72,0,74,0,81,81,82,84,86,84,82,81,79,0,82,0,81,79,78,79,78,75,74,75,78,79,81,79,78,0,75,0,74,0,74,0],b:[38,0,50,0,38,0,50,0,43,0,55,0,43,0,55,0,39,0,51,0,39,0,51,0,38,0,50,0,45,0,38,0],h:2,lv:.017},
win:{bpm:120,l:[74,0,78,0,81,0,86,0,86,84,81,0,82,0,81,0,79,0,82,0,86,0,87,0,86,0,0,0,81,0,86,0],b:[50,0,50,0,55,0,55,0,57,0,57,0,50,0,50,0],h:2,lv:.02}},
start(c){if(this.ctx)return;this.ctx=c;this.out=c.createGain();this.out.connect(c.destination);const b=this.nb=c.createBuffer(1,2000,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<2000;i++)d[i]=(Math.random()*2-1)*(1-i/2000);this.vol();this.iv=setInterval(()=>this.tick(),50)},
vol(){if(this.out)this.out.gain.value=this.on?1:0},
set(t){if(t===this.track)return;this.track=t;this.i=0;if(this.ctx)this.next=this.ctx.currentTime+.08},
note(m,at,len,type,v){const c=this.ctx,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=440*2**((m-69)/12);g.gain.setValueAtTime(v,at);g.gain.exponentialRampToValueAtTime(.0005,at+len);o.connect(g).connect(this.out);o.start(at);o.stop(at+len)},
tick(){const s=this.T[this.track],c=this.ctx;if(!s||!this.on||c.state!=='running'||document.hidden){this.next=c.currentTime+.05;return}if(this.next<c.currentTime)this.next=c.currentTime+.02;
  while(this.next<c.currentTime+.16){const d=60/(s.bpm*(this.hot?1.35:1))/4,l=s.l[this.i%s.l.length],b=s.b[this.i%s.b.length];if(l)this.note(l,this.next,d*1.9,'square',s.lv);if(b)this.note(b,this.next,d*2.4,'triangle',.05);if(this.i%s.h===0){const n=c.createBufferSource(),g=c.createGain();n.buffer=this.nb;g.gain.value=this.i%8===4?.03:.01;n.connect(g).connect(this.out);n.start(this.next)}this.next+=d;this.i++}}};
