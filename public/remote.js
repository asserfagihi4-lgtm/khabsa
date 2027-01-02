/* الريموت داخل تطبيق التلفزيون: الأسهم تنقل التحديد بين الأزرار، و OK يضغط */
(()=>{
  if(!/KhabsaTV/.test(navigator.userAgent)||/^#[hj]-/.test(location.hash))return;
  document.documentElement.classList.add('rmt');
  const Q='button,a[href],input,select,textarea,[tabindex="0"]';let last=null,txt='';const nm=e=>e.id+'|'+(e.dataset.v||'')+'|'+e.textContent.trim().slice(0,40);
  const box=e=>{if(e.matches('input[type=radio],input[type=checkbox]'))e=e.closest('label')||e;return e.getBoundingClientRect()};
  const list=()=>[...document.querySelectorAll(Q)].filter(e=>{if(e.disabled||e.type==='hidden')return 0;const r=box(e);if(r.width<4||r.height<4)return 0;const s=getComputedStyle(e);if(s.visibility==='hidden'||s.pointerEvents==='none')return 0;
    /* المغطّى بنافذة فوقه ما ينحسب، واللي برّا الشاشة ينحسب */
    const x=r.left+r.width/2,y=r.top+r.height/2;if(x<0||y<0||x>innerWidth||y>innerHeight)return 1;const t=document.elementFromPoint(x,y);return !t||e.contains(t)||t.contains(e)||t.closest('label')?.contains(e)});
  const go=e=>{e.focus({preventScroll:true});e.scrollIntoView({block:'nearest',inline:'nearest'});last=box(e);txt=nm(e)};
  const first=L=>{const S=L.filter(e=>e.closest('#stage'));const P=S.length?S:L;const m=last&&P.find(e=>nm(e)===txt&&!e.closest('.ftr'));if(m)return m;return P.find(e=>e.matches('.main,form>button'))||P.find(e=>e.matches('.tile'))||P[0]};
  const D={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
  addEventListener('keydown',ev=>{
    const a=document.activeElement,on=a&&a!==document.body&&a.isConnected&&a.matches(Q);
    if(ev.key==='Enter'&&!on){const L=list();if(L.length){ev.preventDefault();go(first(L))}return}
    if(ev.key==='Enter'&&a.matches('input[type=radio],input[type=checkbox]')){ev.preventDefault();a.click();return}
    const d=D[ev.key];if(!d)return;
    if(on&&d[0]&&a.matches('textarea,input:not([type=radio]):not([type=checkbox])')&&a.value)return;
    const L=list();ev.preventDefault();if(!L.length){scrollBy(0,d[1]*200);return}
    if(!on||!L.includes(a)){go(first(L));return}
    const r=box(a),h=d[0]!==0;let best=null,bs=1e9;
    for(const e of L){if(e===a)continue;const q=box(e);
      const gap=h?(d[0]>0?q.left-r.right:r.left-q.right):(d[1]>0?q.top-r.bottom:r.top-q.bottom);
      const c=h?(q.left+q.right-r.left-r.right)/2*d[0]:(q.top+q.bottom-r.top-r.bottom)/2*d[1];
      const over=h?Math.min(q.bottom,r.bottom)-Math.max(q.top,r.top):Math.min(q.right,r.right)-Math.max(q.left,r.left);
      if(c<=2||gap<-Math.min(h?q.width:q.height,h?r.width:r.height)*.5)continue;
      if(h&&over<=0)continue;
      const side=over>0?0:-over,mid=Math.abs(h?(q.top+q.bottom-r.top-r.bottom)/2:(q.left+q.right-r.left-r.right)/2);
      const s=Math.max(0,gap)+side*2.2+mid*.25;if(s<bs){bs=s;best=e}}
    if(best)go(best)});
  /* زر الرجوع: وسط اللعبة يطلّع للوحة بضغطتين، وبرّاها يرجع القرار للتطبيق */
  window.khBack=()=>{const sb=document.querySelector('.sheet #mnu .mx');if(sb){sb.click();return 1}const x=document.querySelector('#exit');if(x&&!x.hidden&&!document.body.classList.contains('vs')){document.body.classList.remove('idle');x.click();return 1}return 0};
})();
