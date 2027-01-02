/* دخلة كل لعبة. حركات تحريك وشفافية بس، عشان التلفزيون ما يتعب */
const ENT=(()=>{
const R=(a,b)=>a+Math.random()*(b-a),N=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const coin='<i class="ecn"></i>';
const thumbs=()=>[...new Set(DECKS.map(d=>d.cover))].filter(c=>c&&c!=='sa');
const OK=new Set();
const G={
/* مخطوطة تنفتح وفيها أبيات */
poem:{bg:'#2a0f0a,#7a2a1c',d:2400,h:()=>`<div class="e-pm"><b>؟</b>${N(4,i=>`<i style="--i:${i}"></i>`)}</div>`,s:[[80,'whoosh'],[500,'tap'],[800,'tap'],[1100,'bell'],[1110,'!']]},
/* دروع تدور وتوقف على علامة استفهام */
who:{bg:'#0b2f42,#1f6a8a',d:2400,h:()=>`${N(6,i=>`<i class="e-wd" style="--a:${i*60}deg;--f:${['#ff5a3c','#ffd257','#2f6bff','#1f8a6d','#fff','#c9402b'][i]}"></i>`)}<b class="e-wq">؟</b>`,s:[[80,'whoosh'],[500,'tap'],[800,'tap'],[1100,'hit'],[1110,'!']]},
/* ملعب وجدول يتعبى */
grid:{bg:'#06301a,#1f8a4a',d:2500,h:()=>`<div class="e-gd">${N(9,i=>`<i style="--i:${[0,5,2,7,4,1,6,3,8][i]}" class="${i%2?'b':''}"></i>`)}</div><img class="e-gb" src="em/26bd.svg" alt="">`,s:[[80,'whoosh'],[380,'tap'],[620,'tap'],[860,'tap'],[1150,'hit'],[1160,'!']]},
/* صورتين تتصادم وتطلع كلمة */
reb:{bg:'#240b2e,#7a2f78',d:2400,h:()=>'<div class="e-rb a"><img src="em/2600.svg" alt=""></div><div class="e-rb b"><img src="em/1f415.svg" alt=""></div><div class="e-ps">+</div><div class="e-rr"></div>',s:[[80,'whoosh'],[420,'tap'],[820,'whoosh'],[1100,'bell'],[1110,'!']]},
/* لوحة تنقلب خانة خانة */
feud:{bg:'#081a4a,#1546b0',d:2700,h:()=>`<div class="e-bd">${N(12,i=>`<div class="e-fl" style="--i:${(i%4)+(i/4|0)}"><b>${i+1}</b><s></s></div>`)}</div>`,logo:1,s:[[80,'whoosh'],[350,'roll'],[1250,'bell'],[1350,'clap']]},
/* بلاطات تنقلب من 1 إلى 10 */
sure:{bg:'#2a1408,#b4561c',d:2500,h:()=>`<div class="e-bd e-su">${N(12,i=>`<div class="e-fl" style="--i:${(i%4)+(i/4|0)}"><b>${i===5||i===6?'؟':i<5?i+1:i-1}</b><s></s></div>`)}</div>`,s:[[80,'whoosh'],[350,'roll'],[1250,'hit']]},
/* صور تتطاير وتتكوم */
race:{bg:'#3a1608,#a8481d',d:2700,h:l=>{const t=(OK.size>5?[...OK]:thumbs()).sort(()=>Math.random()-.5),n=l?9:16;return N(n,i=>{const a=i/n*6.28+R(-.2,.2);return`<img class="e-ph" src="th/${t[i%t.length]}.webp" alt="" style="--x:${(Math.cos(a)*R(20,36)).toFixed(1)}vw;--y:${(Math.sin(a)*R(18,33)).toFixed(1)}vh;--fx:${(Math.cos(a)*95).toFixed(0)}vw;--fy:${(Math.sin(a)*110).toFixed(0)}vh;--r:${R(-24,24)|0}deg;--i:${i}">`})},s:[[60,'whoosh'],[420,'whoosh'],[950,'hit'],[2150,'whoosh']]},
/* بطاقات تنقلب وفلوس تنزل */
hint:{bg:'#1d2a0c,#4f6a1f',d:2500,h:l=>`${N(l?8:16,i=>`<div class="e-dr" style="--x:${R(3,95).toFixed(0)}vw;--i:${i}">${coin}</div>`)}<div class="e-cs">${N(6,i=>`<div class="e-cd" style="--i:${i}"><b>؟</b><s>10</s></div>`)}</div>`,s:[[100,'whoosh'],[700,'bell'],[1100,'bell']]},
/* مطرقة المزاد */
bid:{bg:'#2c0a0d,#8a2a2f',d:2400,h:()=>`<div class="e-rg"></div><svg class="e-gv" viewBox="0 0 200 140"><rect x="78" y="62" width="118" height="14" rx="7" fill="#c98a4a"/><rect x="28" y="22" width="56" height="94" rx="8" fill="#a8642c"/><rect x="22" y="14" width="68" height="18" rx="7" fill="#e0b070"/><rect x="22" y="106" width="68" height="18" rx="7" fill="#e0b070"/></svg><div class="e-bl"></div>`,s:[[250,'whoosh'],[760,'hit'],[770,'!'],[1150,'hit'],[1160,'!']]},
/* حروف ملخبطة */
code:{bg:'#071d1c,#1c5752',d:2400,h:l=>`<div class="e-lt">${N(l?40:84,i=>`<b style="--i:${R(0,9).toFixed(1)}">${'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'[Math.random()*28|0]}</b>`)}</div>`,s:[[60,'roll'],[1000,'bell']]},
/* ستارة المسرح */
act:{bg:'',d:2600,h:()=>'<div class="e-cu a"></div><div class="e-cu b"></div><div class="e-pl"></div>',s:[[100,'roll'],[1250,'whoosh'],[1300,'clap']]},
/* ورقة بيضا وقلم يخط عليها */
sketch:{bg:'#0f3a3a,#1f8a7a',d:2500,h:()=>'<div class="e-pp"><svg viewBox="0 0 400 300" aria-hidden="true"><path class="k" d="M24 236C60 150 84 128 112 172s34 78 62 14 36-128 78-96-6 112 34 96 52-60 92-76" pathLength="1"/><path class="k b" d="M30 268c90-14 230-18 344-8" pathLength="1"/></svg></div><div class="e-pc"></div>',s:[[80,'whoosh'],[420,'roll'],[1150,'bell']]},
/* بلاطات تطيح وتكشف */
hide:{bg:'',d:2500,h:()=>`<div class="e-tl">${N(24,i=>`<div style="--i:${R(0,10).toFixed(1)};--r:${R(-50,50)|0}deg"><b>؟</b></div>`)}</div>`,s:[[80,'whoosh'],[1100,'whoosh'],[1500,'hit']]},
/* فكرتين تتصادم */
mind:{bg:'#170b33,#5a2f9e',d:2400,h:()=>`<div class="e-or a"></div><div class="e-or b"></div>${N(4,i=>`<div class="e-wv" style="--i:${i}"></div>`)}`,s:[[150,'whoosh'],[820,'bell'],[830,'!']]},
/* أبراج قروش */
coin:{bg:'#3a2703,#a87a16',d:2500,h:()=>`<div class="e-st">${N(7,c=>`<div>${N([3,5,7,9,6,4,8][c],k=>`<u style="--i:${c*.7+k}"></u>`)}</div>`)}</div>`,s:[[200,'bell'],[520,'bell'],[850,'bell'],[1150,'bell']]},
/* فوق ولا تحت */
num:{bg:'#071a33,#1f5a94',d:2400,h:()=>`${N(8,i=>`<div class="e-nm ${i%2?'dn':''}" style="--x:${4+i*12.2}vw;--i:${i%3}">${N(7,()=>`<b>${Math.random()*10|0}</b>`)}</div>`)}<div class="e-ar"></div><div class="e-ar dn"></div>`,s:[[80,'roll'],[900,'whoosh'],[1150,'hit']]},
/* فقاعات كلام */
read:{bg:'#0b2a1f,#2f7d5c',d:2400,h:()=>['؟','أنا؟','أكيد','مستحيل','يمكن','أعرفك','!','هههه','لا','إيه'].map((w,i)=>`<div class="e-bb ${i%2?'l':''}" style="--x:${[8,68,20,70,4,58,38,74,30,50][i]}vw;--y:${[12,8,72,66,44,78,6,36,80,70][i]}vh;--i:${i}">${w}</div>`).join(''),s:[[120,'tap'],[340,'tap'],[560,'tap'],[780,'tap'],[1000,'bell']]},
/* بوابات خطر تسكر وتفتح */
risk:{bg:'',d:2500,h:()=>'<div class="e-dg a"></div><div class="e-dg b"></div>',s:[[80,'whoosh'],[520,'hit'],[530,'!'],[1950,'whoosh']]}
};
return{
  has:id=>!!G[id],
  html:(id,nm,lite)=>`<div class="e-bg" ${G[id].bg?`style="background:radial-gradient(circle,${G[id].bg.split(',').reverse().join(',')})"`:'hidden'}></div>${G[id].h(lite)}<div class="e-tt">${G[id].logo?'<div class="flg"><i>تحدي</i><b>العوايل</b></div>':`<h2>${nm}</h2>`}</div>`,
  g:id=>G[id],
  warm(){if(this.k)return;this.k=thumbs().map(c=>{const m=new Image();m.src=`th/${c}.webp`;m.decode?.().then(()=>OK.add(c),()=>{});return m})}
}})();
