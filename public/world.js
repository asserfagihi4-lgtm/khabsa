/* عوالم البكسل: كل لعبة لها مشهد. bg يرسم مرة، fg يتحرك 12 مرة بالثانية */
{
const cv=document.getElementById('world'),X=cv.getContext('2d'),B=document.createElement('canvas'),BX=B.getContext('2d');
let th='pixel',W=320,H=180,id='',t=0,who=0,teams=null,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const O='#ff7a1a',C='#19d3f3',Y='#ffd83d',P='#ff4fa0',K='#120a26';
const rnd=n=>{const v=Math.sin(n*127.1+3.7)*43758.5453;return v-Math.floor(v)};
const R=(c,x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
const bands=(c,y0,y1,cs)=>{const h=(y1-y0)/cs.length;cs.forEach((f,i)=>{R(c,0,y0+i*h,W,h+1,f);if(i)for(let x=i%2*2;x<W;x+=4)R(c,x,y0+i*h-1,2,1,f)})};
const disc=(c,x,y,r,f)=>{for(let j=-r;j<=r;j++){const w=Math.floor(Math.sqrt(r*r-j*j));R(c,x-w,y+j,w*2+1,1,f)}};
const heads=(c,y,f,up)=>{for(let i=0,x=-4;x<W;i++,x+=15){const d=Math.round(rnd(i)*5),b=up?(Math.sin(t*.25+i*2)>.6?1:0):0;R(c,x+3,y+d-b,8,8,f);R(c,x,y+d+8-b,14,H,f)}};
const flame=(c,x,y,s)=>{const k=t%3;R(c,x-2*s,y,4*s,4*s,'#ff7a1a');R(c,x-s,y-(3+k)*s,2*s,(4+k)*s,'#ff7a1a');R(c,x-s,y-s,2*s,4*s,Y);R(c,x-s/2,y+s,s,2*s,'#fff')};
const coin=(c,x,y,f)=>{const w=[5,3,1,3][f%4];R(c,x-w/2,y-3,w,6,Y);if(w>2)R(c,x-w/2+1,y-2,1,4,'#fff3b0')};
/* الشخصيات: 14×22 بكسل */
function guy(c,x,y,tm,i,fr,mood=0,s=1){
  const T=tm?C:O,D=tm?'#04728c':'#a83c00',skin=['#e0a878','#c68a5a','#f0c090','#a86c42'][(i+tm)%4],k=i%4,j=mood===1?[0,3,5,3][fr%4]:mood===0?fr%2:0,q=(a,b,w,h,f)=>R(c,x+a*s,y+(b-j)*s,w*s,h*s,f);
  if(j)R(c,x+2*s,y+22*s,10*s,s,'#0005');
  const th=k===0||k===3,body=th?'#f4f1ff':T,leg=th?'#dcd6f2':'#2b2350';
  q(3,17,3,5,leg);q(8,17,3,5,leg);q(3,21,3,1,K);q(8,21,3,1,K);
  q(2,10,10,th?9:7,body);q(2,10,2,th?9:7,th?'#dcd6f2':D);if(k===3)q(4,10,6,8,T);if(k===0)q(6,10,2,6,T);
  if(mood===1){q(0,5,2,6,body);q(12,5,2,6,body);q(0,3,2,2,skin);q(12,3,2,2,skin)}else{q(0,11,2,5,body);q(12,11,2,5,body);q(0,16,2,2,skin);q(12,16,2,2,skin)}
  q(3,3,8,7,skin);q(5,mood===1?5:6,1,2,K);q(8,mood===1?5:6,1,2,K);
  if(mood===2){q(5,9,4,1,K);q(9,8,1,2,'#7fd8ff')}else if(mood===1){q(5,8,4,2,K);q(6,9,2,1,'#fff')}else q(6,9,2,1,K);
  if(k===0){q(2,0,10,4,'#fff');q(1,3,2,8,'#fff');q(11,3,2,8,'#fff');for(let a=0;a<10;a+=2){q(2+a,(a/2)%2,1,1,'#d02840');q(2+a,3,1,1,'#d02840')}q(1,5,1,1,'#d02840');q(12,7,1,1,'#d02840');q(2,2,10,1,K)}
  if(k===3){q(2,0,10,4,'#fff');q(1,3,2,8,'#e8e4fa');q(11,3,2,8,'#e8e4fa');q(2,2,10,1,K)}
  if(k===1){q(3,1,8,3,T);q(9,3,5,1,D);q(3,1,8,1,D)}
  if(k===2){q(2,1,10,3,'#1d1230');q(3,0,8,1,'#1d1230');q(2,4,1,3,'#1d1230');q(11,4,1,3,'#1d1230');q(4,10,6,1,D)}
}
/* نفس الشخصيات برسم ناعم لباقي الثيمات */
function vguy(c,tm,i,fr,mood){
  const L={majlis:['#c5572c','#8e3816','#2f6f63','#1d4a41','#2a1a14'],studio:['#ff4b3e','#a5121c','#1fc47c','#067044','#0a1440'],stickers:['#ff3d2e','#b01f14','#2445d8','#152c94','#17120c'],cinema:['#ff6a2b','#b03f10','#34c7e8','#147d96','#000']}[th],T=L[tm*2],D=L[tm*2+1],I=L[4],sk=['#e3ae80','#c98d5c','#f2c69a','#a56b42'][(i+tm)%4],k=i%4,thb=k===0||k===3,W=thb?'#fbf8f0':T,Wd=thb?'#d9d2c2':D;
  const a=fr*.05*6,up=mood===1?Math.abs(Math.sin(a+i))*3.2:mood===0?Math.sin(a*.35+i)*.25:0,p=(f,d)=>{c.fillStyle=f;c.fill(new Path2D(d))},ln=(d,w=.45,s=I)=>{c.strokeStyle=s;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke(new Path2D(d))};
  c.fillStyle='#0003';c.beginPath();c.ellipse(8,25.2,4.6-up*.5,.6,0,0,7);c.fill();c.translate(0,3.2-up);
  const body=thb?'M4 12.6C4 10.9 5.6 10.2 8 10.2s4 .7 4 2.4l.9 8.4H3.1z':'M4 12.6C4 10.9 5.6 10.2 8 10.2s4 .7 4 2.4l.3 5.4H3.7z';
  const arm=mood===1?['M4.6 12.4 1.9 6.6','M11.4 12.4 14.1 6.6']:mood===2?['M4.6 12.4 3 17.2','M11.4 12.4 13 17.2']:['M4.6 12.4 2.7 17','M11.4 12.4 13.3 17'],lg='M6.2 17.5V21M9.8 17.5V21';
  if(th==='stickers'){const o=(d,w)=>ln(d,w,'#fff');o(arm[0],4);o(arm[1],4);o(lg,4.4);o(body,2.2);c.fillStyle='#fff';c.beginPath();c.arc(8,6,5.6,0,7);c.fill()}
  ln(lg,2.5,I);ln(lg,2,thb?Wd:'#3a3550');ln('M5.4 21.3h1.5M9.1 21.3h1.5',1.3,I);
  for(const d of arm){ln(d,2.7,I);ln(d,2.1,W);const[x,y]=d.match(/[\d.]+/g).slice(-2);c.fillStyle=sk;c.beginPath();c.arc(+x,+y,1.05,0,7);c.fill();c.strokeStyle=I;c.lineWidth=.35;c.stroke()}
  p(W,body);if(thb){p(k===3?T:Wd,k===3?'M5 10.6 6.6 10.3 7 21H3.2l.6-7zM11 10.6 9.4 10.3 9 21h3.8l-.6-7z':'M10.6 10.6c1 .4 1.4 1 1.4 2l.9 8.4h-1.8z');if(k===0)p(T,'M7.4 10.4h1.2l.5 5.6-1.1 1.6-1.1-1.6z')}else p(D,'M10.6 10.6c1 .4 1.4 1 1.4 2l.3 5.4h-1.6z');ln(body);
  p(sk,'M8 1.9c2.4 0 3.7 1.6 3.7 4S10.2 10.3 8 10.3 4.300 8.300 4.300 5.900 5.600 1.900 8 1.900z');ln('M8 1.9c2.4 0 3.7 1.6 3.7 4S10.2 10.3 8 10.3 4.300 8.300 4.300 5.900 5.600 1.900 8 1.900z');
  const bl=mood===0&&fr%70<4;c.fillStyle=I;for(const x of[6.6,9.4]){c.beginPath();c.ellipse(x,5.9,.48,bl?.1:.62,0,0,7);c.fill()}
  if(mood===1){p(I,'M6.300 7.400h3.400c0 1.500-.8 2.100-1.700 2.100s-1.700-.6-1.700-2.100z');p('#fff','M6.700 7.500h2.600v.5H6.700z')}else if(mood===2){ln('M6.900 8.700c.6-.7 1.600-.7 2.200 0',.4);p('#6cc6ff','M9.800 6.900c.5.8.7 1.200.7 1.600a.6.6 0 0 1-1.200 0c0-.4.1-.8.5-1.600z')}else ln('M6.900 7.800c.6.6 1.600.6 2.200 0',.4);
  if(k===0||k===3){const g='M8 .9C5 .9 3.600 2.600 3.500 5L2.900 10.200c.9.7 1.700.8 2.300.5L4.900 5.200C5.600 3.900 6.700 3.500 8 3.500s2.400.4 3.100 1.700l-.3 5.500c.6.3 1.400.2 2.300-.5L12.500 5C12.400 2.600 11 .9 8 .9z';p('#fdfcf8',g);if(k===0){c.save();c.clip(new Path2D(g));for(let y=0;y<11;y+=1)for(let x=2;x<14;x+=1)if((x+y)%2){c.fillStyle='#c4202f';c.fillRect(x,y,.55,.55)}c.restore()}ln(g);ln('M4.300 3.300C5.800 2.200 10.200 2.200 11.700 3.300',.75,'#17120c')}
  if(k===1){p(T,'M4.200 4.300C4.200 2 5.800.9 8 .9s3.800 1.100 3.800 3.400z');ln('M4.200 4.300C4.200 2 5.800.9 8 .9s3.800 1.100 3.800 3.400z');p(D,'M8 3.700h5.400c.4.7.1 1.100-.6 1.100H8z');ln('M8 3.700h5.400c.4.7.1 1.100-.6 1.100H4.200',.4)}
  if(k===2){p('#231612','M4.200 5.600C3.500 2 5.600.8 8 .8s4.500 1.200 3.800 4.800C11.300 4.200 10.700 3.500 9.800 3.300 8.500 3.900 6.300 3.900 5.300 3.500 4.700 4 4.400 4.700 4.200 5.600z')}
}
const fw=(c,n)=>{for(let i=0;i<n;i++){const T=Math.floor((t+i*17)/34),a=(t+i*17)%34,x=W*(.08+.84*rnd(i*9+T)),y=H*(.1+.3*rnd(i*5+T*3)),f=[Y,P,C,O,'#fff'][(i+T)%5];if(a<10)R(c,x,H*.75-(H*.75-y)*a/10,2,5,'#fff');else for(let k=0;k<16;k++){const g=k*.3927,r=(a-10)*(k%2?1.5:1.05);if((a+k)%3||a<26)R(c,x+Math.cos(g)*r,y+Math.sin(g)*r+(a-10)*(a-10)*.02,2,2,f)}}};
const S={
hub:[c=>{bands(c,0,H*.72,['#0f0826','#170c3a','#24124f','#3a1a66','#5d2577','#8a3480','#bb4a82','#e8707a']);for(let i=0;i<70;i++)R(c,rnd(i)*W,rnd(i+99)*H*.5,1,1,'#cfc4ff');disc(c,W*.82,H*.2,13,'#fff1c4');disc(c,W*.82+6,H*.2-4,11,'#24124f');
  for(let x=0;x<W;x++){R(c,x,H*.62+Math.sin(x*.021)*9+Math.sin(x*.05)*3,1,H,'#5a2350');R(c,x,H*.76+Math.sin(x*.014+2)*11,1,H,'#3a1640')}
  for(const[a,s]of[[.1,1],[.17,.7],[.92,1.1]]){const x=W*a,y=H*.74+Math.sin(x*.014+2)*11+4,h=34*s;for(let k=0;k<h;k++)R(c,x+Math.sin(k*.08)*3,y-k,2,1,'#1c0b26');for(let l=-1;l<2;l+=2)for(let k=0;k<13*s;k++){R(c,x+3+l*k,y-h+k*k*.05,2,2,'#1c0b26');R(c,x+3+l*k*.8,y-h-4+k*k*.09,2,1,'#1c0b26')}}},
 c=>{for(let i=0;i<14;i++)if((t+i*5)%22<4)R(c,rnd(i)*W,rnd(i+99)*H*.5,2,2,'#fff');const a=t%150;if(a<14)for(let k=0;k<8;k++)R(c,W*.7-a*7+k*3,H*.08+a*3-k*1.4,2,1,k<2?'#fff':'#a58cff');
  for(let i=0;i<4;i++){const x=W+20-((t*.5+i*-22)%(W+120)+W+120)%(W+120),y=H*.76+Math.sin(x*.014+2)*11-13,f='#160820',l=t%4<2;R(c,x,y+3,13,5,f);R(c,x+4,y,5,3,f);R(c,x-4,y-3,2,8,f);R(c,x-7,y-4,5,3,f);R(c,x+1,y+8,2,l?6:5,f);R(c,x+10,y+8,2,l?5:6,f)}}],
race:[c=>{bands(c,0,H*.5,['#1d0b45','#4a1766','#8e2a7a','#d9486f','#ff8a4a','#ffc25a']);disc(c,W/2,H*.42,20,'#ffe27a');for(let k=0;k<5;k++)R(c,W/2-21,H*.42+k*4,43,1,'#ff8a4a');for(let x=0;x<W;x++)R(c,x,H*.46-Math.abs(Math.sin(x*.03))*12-Math.abs(Math.sin(x*.071))*6,1,40,'#3a1250')},
 c=>{const h=H*.5|0;for(let y=h;y<H;y++){const p=(y-h+1)/(H-h),z=(Math.floor(5/p+t*.9))%2,w=W*(.03+p*.62);R(c,0,y,W,1,z?'#2c6a3a':'#24592f');R(c,W/2-w*1.08,y,w*2.16,1,z?'#fff':'#e03048');R(c,W/2-w,y,w*2,1,'#2a2440');if(z)R(c,W/2-w*.02,y,w*.04+1,1,Y)}
  [[.2,O,'#a83c00',0],[.8,C,'#04728c',1]].forEach(([a,f,d,k])=>{const x=W*a+Math.sin(t*.12+k*2)*8-15,y=H-31+(t+k)%2;R(c,x+3,y,24,8,d);R(c,x+5,y+2,20,5,'#9fe8ff');R(c,x,y+8,30,10,f);R(c,x,y+14,30,3,d);R(c,x+2,y+10,5,3,'#ff3050');R(c,x+23,y+10,5,3,'#ff3050');R(c,x+2,y+18,6,5,K);R(c,x+22,y+18,6,5,K)})}],
hint:[c=>{bands(c,0,H,['#0b2b2c','#0d3634','#10423c','#134e44']);for(let x=-10;x<W;x+=48){R(c,x,0,16,H,'#1f6a58');R(c,x+3,0,3,H,'#35917a');R(c,x-3,14,22,6,'#e0b23a');R(c,x-3,H*.8,22,6,'#e0b23a')}
  for(const s of[0,1])for(let r=0;r<12;r++)for(let k=0;k<12-r;k++){const x=s?W-8-k*9-r*4:2+k*9+r*4,y=H-5-r*4;R(c,x,y,9,4,'#b57a00');R(c,x,y,9,2,Y);R(c,x+1,y,3,1,'#fff3b0')}},
 c=>{for(let i=0;i<16;i++){const x=rnd(i)*W,y=(rnd(i+7)*H+t*(1+rnd(i)*1.6))%(H+10);coin(c,x,y,(t>>1)+i)}for(let i=0;i<8;i++)if((t+i*4)%20<3){const x=i%2?rnd(i)*90:W-rnd(i)*90,y=H-rnd(i+4)*40;R(c,x,y,3,3,'#fff')}}],
bid:[c=>{R(c,0,0,W,H,'#4a2417');for(let x=0;x<W;x+=26){R(c,x,0,1,H,'#2f150d');R(c,x+4,H*.18,18,H*.34,'#5d3020');R(c,x+4,H*.18,18,1,'#7d452e')}R(c,0,H*.6,W,3,'#d6a13a');for(let x=0;x<W;x+=10){const d=x<W*.16||x>W*.84?H*.62:12+Math.abs(Math.sin(x*.05))*9;R(c,x,0,10,d,'#8e1530');R(c,x+2,0,3,d,'#c02a48');R(c,x,d,10,2,'#d6a13a')}
  R(c,W/2-24,H*.66,48,H,'#7d452e');R(c,W/2-28,H*.63,56,5,'#a5623f');R(c,W/2-8,H*.72,16,12,'#d6a13a')},
 c=>{const l=t%2;for(const a of[.28,.72]){const x=W*a;R(c,x,0,1,18,'#d6a13a');R(c,x-13,18,27,2,Y);for(let k=-12;k<14;k+=6){R(c,x+k,14-l,2,4,'#fff3b0');R(c,x+k,20,2,3,'#d6a13a')}}
  const u=t%36<5;R(c,W/2+(u?2:8),H*.63-(u?6:17),12,7,'#a5562a');R(c,W/2+(u?14:18),H*.63-(u?4:10),12,2,'#e0b080');if(t%36===4)for(let k=0;k<6;k++)R(c,W/2+rnd(k+t)*24-4,H*.6-rnd(k)*8,2,2,'#fff');
  heads(c,H-24,'#1a0a10',1);for(let i=0;i<9;i++){const a=(t+i*23)%80;if(a<22){const x=W*(.05+i*.11),y=H-24-Math.min(a,16);R(c,x+4,y+10,2,16,'#e0b080');R(c,x,y,10,11,i%2?O:C);R(c,x+3,y+3,4,5,'#fff')}}}],
code:[c=>{R(c,0,0,W,H,'#27313f');for(let y=0;y<H;y+=30)for(let x=0;x<W;x+=40){R(c,x,y,39,29,'#323f50');R(c,x,y,39,1,'#4b5d74');R(c,x+3,y+3,2,2,'#5f7590');R(c,x+34,y+24,2,2,'#5f7590')}
  const r=H*.42|0;disc(c,W/2,H/2,r+7,'#1a222d');disc(c,W/2,H/2,r,'#6b7f98');disc(c,W/2,H/2,r-5,'#475870');for(let i=0;i<12;i++)disc(c,W/2+Math.cos(i*.5236)*(r-10),H/2+Math.sin(i*.5236)*(r-10),2,'#a9bdd4')},
 c=>{const a=t*.04;for(let k=0;k<5;k++)for(let r=6;r<H*.25;r+=2)R(c,W/2+Math.cos(a+k*1.2566)*r-1,H/2+Math.sin(a+k*1.2566)*r-1,4,4,'#c8d8ea');disc(c,W/2,H/2,9,'#e0b23a');disc(c,W/2,H/2,4,'#7d5a10');
  for(const[k,x0,x1]of[[0,0,W*.2],[1,W*.8,W],[2,0,W*.2],[3,W*.8,W]]){const y=H/2+Math.sin(t*.07+k*1.6)*H*.4;R(c,x0,y-1,x1-x0,3,'#ff304a55');R(c,x0,y,x1-x0,1,'#ff8090')}
  for(let i=0;i<10;i++)R(c,6+i%5*5+(i>4?W-38:0),8,3,3,(t+i*3)%14<7?'#3dff88':'#17402c')}],
act:[c=>{bands(c,0,H*.72,['#160a22','#1d0d2c','#261136','#2f1540']);R(c,0,H*.72,W,H,'#7a4423');for(let i=0;i<9;i++)R(c,0,H*.72+i*i*.8,W,1,'#5a2f17');for(let x=0;x<W;x+=34)R(c,x+8,H*.72,1,H*.1,'#5a2f17')},
 c=>{for(const[a,k,f]of[[.25,0,'#fff3b026'],[.75,2,'#ffd0f026']]){const tx=W*(.5+Math.sin(t*.04+k)*.25);for(let y=0;y<H*.8;y++){const p=y/(H*.8);R(c,W*a+(tx-W*a)*p-3-p*22,y,6+p*44,1,f)}}
  const cw=W*.17;for(let x=0;x<cw;x+=6){const o=Math.sin(t*.12+x*.3)*1.5;for(const s of[0,1]){const q=s?W-x-6:x;R(c,q+o,0,6,H*.86,'#b01830');R(c,q+1+o,0,2,H*.86,'#e03a50');R(c,q+5+o,0,1,H*.86,'#6e0c1e')}}
  for(let x=0;x<W;x+=12){const d=15+Math.abs(Math.sin(x*.13))*7;R(c,x,0,12,d,'#b01830');R(c,x+2,0,3,d,'#e03a50');R(c,x,d,12,2,Y)}
  for(let x=6;x<W;x+=16)R(c,x,H*.84,5,3,(t+x)%8<4?'#fff':Y);heads(c,H-20,'#0c0614',1)}],
hide:[c=>{R(c,0,0,W,H,'#33241d');for(let i=0;i<150;i++){const x=rnd(i)*W,y=rnd(i+50)*H,w=10+rnd(i+9)*18;R(c,x,y,w,8,i%2?'#3f2d24':'#2a1c16');R(c,x,y,w,1,'#5a4233')}for(let x=0;x<W;x++){R(c,x,0,1,8+Math.abs(Math.sin(x*.09))*14+rnd(x>>2)*6,'#1b110d');R(c,x,H-12-Math.sin(x*.05)*4,1,H,'#1b110d')}
  const x=W/2-26,y=H-46;R(c,x,y+14,52,24,'#8a4b22');R(c,x,y,52,12,'#a5622e');R(c,x,y+12,52,3,'#e0b23a');R(c,x+3,y,4,38,'#e0b23a');R(c,x+45,y,4,38,'#e0b23a');R(c,x+22,y+10,8,9,Y);R(c,x+25,y+13,2,4,K);for(let i=0;i<22;i++)R(c,x-30+rnd(i)*112,H-12+rnd(i+3)*8,4,2,i%3?Y:'#ff4fa0')},
 c=>{for(const a of[.09,.91]){const x=W*a;for(let r=26;r>8;r-=6)disc(c,x,H*.4,r+t%2,'#ff9a2a12');R(c,x-2,H*.43,4,22,'#6b3d1c');flame(c,x,H*.4,3)}for(let i=0;i<4;i++){const x=(t*2.2+i*90)%(W+30)-15,y=H*.17+Math.sin(t*.15+i*2)*12+i*7,u=(t+i)%4<2;R(c,x,y,5,4,'#0c0705');R(c,x-7,y+(u?-3:2),7,2,'#0c0705');R(c,x+5,y+(u?-3:2),7,2,'#0c0705')}for(let i=0;i<6;i++){const a=(t+i*7)%40;if(a<24)R(c,W/2-20+i*8,H-50-a*.7,2,2,i%2?Y:'#fff')}}],
mind:[c=>bands(c,0,H,['#1a0838','#220b48','#2b0f58','#220b48','#1a0838']),
 c=>{for(let k=9;k>=0;k--){const r=((k*24+t*1.4)%240);if(r>8){c.strokeStyle=k%2?'#7a2fd044':'#ff4fa03a';c.lineWidth=5;c.strokeRect(Math.round(W/2-r*1.1)+.5,Math.round(H/2-r*.7)+.5,Math.round(r*2.2),Math.round(r*1.4))}}
  for(const s of[0,1]){const x=s?W-4:4,d=s?-1:1,f=s?C:O,r=(a,b,w,h,q)=>R(c,d>0?x+a:x-a-w,H*.38+b,w,h,q);r(0,0,34,38,f);r(34,14,5,9,f);r(4,-5,24,5,f);r(0,38,22,60,f);r(24,11,5,6,K);r(28,28,8,3,K);r(6,2,14,12,'#fff8');r(9,5,7,6,(t>>2)%2?P:Y)}
  for(let x=44;x<W-44;x+=4){const y=H*.44+Math.sin(x*.12-t*.5)*9*Math.sin((x-44)/(W-88)*3.14);R(c,x,y,3,3,x<W/2?O:C)}}],
coin:[c=>{bands(c,0,H*.4,['#2a1650','#50266a','#8a3a74','#d06a6a']);R(c,0,H*.26,W,H,'#c98d55');for(let i=0;i<110;i++)R(c,rnd(i)*W,H*.27+rnd(i+30)*H*.6,7,2,'#b67a45');for(let x=0;x<W;x+=12)R(c,x,H*.22,7,H*.05,'#c98d55');for(let k=0;k<3;k++){const x=W*(.3+k*.2);R(c,x-13,H*.5,26,H,'#3a1c1a');disc(c,x,H*.5,13,'#3a1c1a')}
  R(c,0,H*.86,W,H,'#8a5a36');for(const s of[0,1]){const x=s?W-84:0;R(c,x+4,H*.5,4,H,'#5a2f17');R(c,x+74,H*.5,4,H,'#5a2f17');for(let k=0;k<7;k++){R(c,x+k*12,H*.44,12,16,k%2?'#fff':s?C:O);disc(c,x+k*12+5,H*.44+16,5,k%2?'#fff':s?C:O)}R(c,x,H*.75,84,26,'#7a4423');for(let k=0;k<8;k++)disc(c,x+7+k*10,H*.75-2,4,['#e03048',Y,'#5fbf4a','#ff9a2a'][k%4])}},
 c=>{for(let i=0;i<9;i++){const x=W*(i+.5)/9,s=Math.sin(t*.1+i)*2,y=9+Math.sin(i*.39+.3)*8;R(c,x+s,0,1,y,'#3a1c1a');R(c,x-3+s,y,7,2,'#d6a13a');R(c,x-4+s,y+2,9,9,[P,Y,C,O][i%4]);R(c,x-2+s,y+4,5,5,(t+i*3)%16<12?'#fff3b0':'#ffc25a');R(c,x-2+s,y+11,5,2,'#d6a13a')}for(let i=0;i<5;i++)coin(c,W*.3+i*W*.1,H*.93-Math.abs(Math.sin(t*.14+i))*13,(t>>1)+i)}],
num:[c=>{bands(c,0,H,['#0a1030','#0e1740','#13204f','#1a2b60']);for(let i=0,x=0;x<W;i++,x+=24){const h=H*(.25+rnd(i)*.5);R(c,x,H-h,22,h,'#0b1230');for(let y=H-h+5;y<H;y+=8)for(let k=3;k<20;k+=6)R(c,x+k,y,3,4,rnd(x+y+k)>.55?'#ffd83daa':'#1c2a5c')}for(const a of[.1,.9]){R(c,W*a-19,0,38,H,'#050818');R(c,W*a-19,0,2,H,'#6b7f98');R(c,W*a+17,0,2,H,'#6b7f98');for(let y=0;y<H;y+=20)R(c,W*a-17,y,34,1,'#2a3a70')}},
 c=>{[[.1,O,0],[.9,C,3]].forEach(([a,f,k])=>{const s=Math.sin(t*.045+k),y=H/2-20+s*H*.4,u=Math.cos(t*.045+k)<0,x=W*a;R(c,x,0,1,y,'#a9bdd4');R(c,x-15,y,30,38,'#a9bdd4');R(c,x-13,y+2,26,34,f);R(c,x-1,y+2,2,34,'#0006');for(let q=0;q<7;q++)R(c,x-q,u?y+8+q:y+26-q,q*2+1,1,'#fff')});for(let i=0;i<8;i++)if((t+i*6)%26<13)R(c,W*.26+i*W*.068,7,5,5,i%2?'#3dff88':'#ff304a')}],
read:[c=>{for(let x=0;x<W;x+=18){R(c,x,0,18,H,(x/18)%2?'#3a1458':'#2b0d44');R(c,x+3,0,2,H,'#5a2580')}for(let i=0;i<34;i++){const x=rnd(i)*W,y=rnd(i+8)*H*.7;R(c,x,y,2,2,Y)}R(c,W*.24,H-22,W*.52,H,'#7a1540');R(c,W*.24,H-22,W*.52,3,Y);R(c,W/2-13,H-30,26,8,'#d6a13a')},
 c=>{const x=W/2,y=H-50;for(let r=34;r>22;r-=4)disc(c,x,y,r+(t>>2)%2,'#a58cff18');disc(c,x,y,21,'#7d5ae0');for(let i=0;i<9;i++){const a=t*.06+i*.7,r=4+i*1.6;R(c,x+Math.cos(a)*r,y+Math.sin(a)*r*.8,4,3,i%2?P:C)}R(c,x-12,y-13,6,3,'#fff');R(c,x-14,y-10,3,5,'#fff');
  for(const a of[.3,.7]){R(c,W*a-2,H-38,5,16,'#fff3e0');flame(c,W*a,H-42,1.4)}
  for(let i=0;i<8;i++){const ex=(i%2?.03:.86)*W+rnd(i)*W*.1,ey=H*(.12+i*.095),b=(t+i*19)%44<3;R(c,ex,ey,8,b?1:6,'#fff');R(c,ex+13,ey,8,b?1:6,'#fff');if(!b){const d=2+Math.sin(t*.05+i)*2;R(c,ex+d,ey+2,3,4,K);R(c,ex+13+d,ey+2,3,4,K)}}}],
risk:[c=>{bands(c,0,H,['#1c0610','#2a0914','#3d0d16','#561316','#741c14']);for(let x=0;x<W;x++){R(c,x,0,1,12+Math.abs(Math.sin(x*.07))*20+rnd(x>>2)*6,'#12040a');const e=Math.min(x,W-x);if(e<W*.2)R(c,x,H*.35+e*1.1+rnd(x>>2)*8,1,H,'#1c0810')}},
 c=>{for(let x=0;x<W;x+=2){const y=H-26+Math.sin(x*.05+t*.12)*3+Math.sin(x*.021-t*.07)*4;R(c,x,y,2,H,'#ff5a1a');R(c,x,y,2,3,Y);R(c,x,y+14,2,H,'#d0301a')}for(let i=0;i<22;i++){const a=(t*(1+rnd(i))+rnd(i+5)*H)%H;R(c,rnd(i)*W+Math.sin(a*.08+i)*5,H-16-a,2,2,i%2?'#ff9a2a':Y)}for(let i=0;i<6;i++){const a=(t+i*13)%30;if(a<20){const z=2+(a/5|0);R(c,W*(.1+i*.16),H-18-a*.3,z,z,'#ffb03a')}}
  for(const a of[.08,.92]){const x=W*a,y=H*.3;disc(c,x,y,13,'#0a0612');disc(c,x-5,y-5,3,'#5a4a78');R(c,x-3,y-18,6,6,'#5a4a78');for(let k=0;k<5;k++)R(c,x+k,y-19-k,2,2,'#e0b080');for(let k=0;k<7;k++){const g=k*.9+t*.7,q=2+(t+k)%3*2;R(c,x+5+Math.cos(g)*q,y-25+Math.sin(g)*q,2,2,k%2?Y:'#ff7a1a')}R(c,x+4,y-26,3,3,'#fff')}}],
podium:[c=>{bands(c,0,H*.78,['#0a0626','#120a3a','#1d1050','#2e1768','#45207e']);R(c,0,H*.78,W,H,'#2a1450');R(c,0,H*.78,W,2,P);for(let i=0;i<9;i++)R(c,0,H*.78+4+i*i*.7,W,1,'#3a1d6a')},
 c=>{for(let k=0;k<4;k++){const a=Math.sin(t*.05+k*1.5)*.5;for(let y=0;y<H*.78;y+=1){const q=H*.78-y;R(c,W*(.14+k*.24)+a*q-2-q*.06,y,4+q*.12,1,['#ff7a1a1c','#ffd83d1c','#19d3f31c','#ff4fa01c'][k])}}
  fw(c,5);const n=teams?teams[who]:2,m=Math.min(n,5),wide=W>170,s=Math.max(1,Math.min(Math.round(H/110),wide?Math.floor((W-110)/(m*22)):1)),f=wide?H*.79:H*.7,pw=22*s;
  for(let i=0;i<m;i++){const o=i-(m-1)/2,h=Math.round((wide?12-Math.abs(o)*3:26-Math.abs(o)*6)*s),x=W/2+o*pw-pw/2;R(c,x,f-h,pw-1,h+8*s,who?'#0f9fbd':'#e0651a');R(c,x,f-h,pw-1,2*s,'#fff');R(c,x,f-h,2*s,h+8*s,'#fff4');guy(c,x+(pw-14*s)/2,f-h-22*s,who,i,(t>>1)+i,1,s)}
  const cup=(cx,cy)=>{R(c,cx-7*s,cy,14*s,8*s,Y);R(c,cx-10*s,cy+s,3*s,5*s,'#e0b23a');R(c,cx+7*s,cy+s,3*s,5*s,'#e0b23a');R(c,cx-4*s,cy+8*s,8*s,2*s,Y);R(c,cx-s,cy+10*s,3*s,3*s,'#e0b23a');R(c,cx-5*s,cy+13*s,11*s,2*s,'#b57a00');R(c,cx-5*s,cy+s,2*s,4*s,'#fff')},b=((t>>2)%2)*s;
  if(wide){cup(W/2-m*pw/2-13*s,f-11*s-b);cup(W/2+m*pw/2+13*s,f-11*s-b)}else cup(W/2,f-68*s-b);
  if(wide){const l=1-who,ln=Math.min(teams?teams[l]:2,3),ls=Math.min(s,W>300?2:1);for(let i=0;i<ln;i++)guy(c,(l?6:W-6-14*ls)+(l?1:-1)*i*16*ls,H-24*ls,l,i,0,2,ls)}}]};
S.draw=[S.podium[0],c=>fw(c,6)];
function size(){const px=Math.max(2,Math.round(innerHeight/190));W=cv.width=B.width=Math.ceil(innerWidth/px);H=cv.height=B.height=Math.ceil((innerHeight-(document.getElementById('hud').offsetHeight||0))/px);cv.style.height=H*px+'px';if(id)S[id][0](BX)}
function frame(){if(!id||document.hidden||th!=='pixel')return;t++;X.drawImage(B,0,0);S[id][1](X)}
window.World={guy,start(){document.body.classList.add('wd');size();const z=()=>{size();frame()};addEventListener('resize',z);new ResizeObserver(z).observe(document.getElementById('hud'));if(!calm)setInterval(frame,83)},
  theme(n){th=n;if(n==='pixel'&&id)size();document.querySelectorAll('canvas.av').forEach(c=>delete c.dataset.ok);this.avatars();if(n==='pixel')frame()},
  set(n,w,tm){document.body.dataset.g=n;who=w||0;teams=tm||teams;if(n===id)return;id=S[n]?n:'hub';t=0;S[id][0](BX);t=20;frame()},
  avatars(all){const TT=th,LT=this.lite;if(all)document.querySelectorAll('canvas.av').forEach(c=>delete c.dataset.ok);document.querySelectorAll('canvas.av:not([data-ok])').forEach(c=>{const[tm,i,m]=c.dataset.g.split('-').map(Number),px=TT==='pixel',z=px?1:LT?7:10;c.width=16*z;c.height=26*z;c.dataset.ok=TT;let k=0;const st=calm||LT&&m!==1||!!c.closest('.pl:not(.on)'),x=c.getContext('2d'),f=()=>{if(!c.isConnected||c.dataset.ok!==TT)return clearInterval(iv);x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,16*z,26*z);if(px)guy(x,1,4,tm,i,k++,m||0);else{x.setTransform(z,0,0,z,0,0);vguy(x,tm,i,k++,m||0)}};const iv=st?0:setInterval(f,px?(m===1?110:420):LT?120:66);if(st)k=8;f()})}};
}
