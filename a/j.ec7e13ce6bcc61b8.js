(()=>{'use strict';
const D=document,$=i=>D.getElementById(i),R=D.documentElement;R.dataset.ran=1;R.classList.add('js');R.dataset.at='open';
const X=JSON.parse($('tx').content.textContent),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,wide=matchMedia('(min-aspect-ratio:13/20)');
const cards=[...D.querySelectorAll('.card')],stage=$('stage');

let on=stage.querySelector('.on'),nw=stage.querySelector('.nw'),lit=0,chain=Promise.resolve();
const url=k=>`/quiz/${String(k).padStart(2,'0')}-${wide.matches?'w':'p'}.webp`,got={};
const load=u=>got[u]||(got[u]=new Promise(ok=>{const i=new Image();i.onload=()=>(i.decode?i.decode():Promise.resolve()).catch(()=>{}).then(()=>ok(i));i.onerror=()=>{delete got[u];ok(null)};i.src=u}));
const base=()=>{const p=on.closest('picture');if(p){on.src=on.currentSrc||on.src;p.replaceWith(on)}};
async function light(k){const u=url(k);if(!await load(u))return;base();nw.src=u;try{await nw.decode()}catch(e){}stage.append(nw);nw.className='nw fire';
  await new Promise(done=>{nw.onanimationend=done;setTimeout(done,calm?700:1700)});nw.className='on';on.className='nw';[on,nw]=[nw,on]}
wide.addEventListener?.('change',()=>{chain=chain.then(async()=>{const u=url(lit);if(await load(u)){base();on.src=u}})});

let n=0,at=-1;
const top=()=>scrollTo({top:0,behavior:'instant'});
function show(i){if(at>=0)cards[at].className='card';at=i;cards[i].className='card now';top();const h=cards[i].querySelector('h2');h.tabIndex=-1;h.style.outline='0';h.focus({preventScroll:true});load(url(i+1))}
function answer(card,b){if(card.dataset.did)return;card.dataset.did=1;const right=b.value===card.dataset.a;if(right)n++;b.classList.add('me');card.querySelector('.well').hidden=!right;lit++;const k=lit;chain=chain.then(()=>k<lit?0:light(k));
  setTimeout(()=>{card.classList.add('turn');setTimeout(()=>{card.classList.remove('turn');card.classList.add('done');card.querySelector('.ver').focus({preventScroll:true})},calm?0:240)},calm?0:200);if(k<cards.length)load(url(k+1))}
cards.forEach((c,i)=>{c.querySelector('.ask').onclick=e=>{const b=e.target.closest('button');if(b)answer(c,b)};c.querySelector('.nx').onclick=()=>i<cards.length-1?show(i+1):end()});
$('go').onclick=()=>{R.dataset.at='play';show(0);where()};

const put=(s,k,v)=>s.replace(k,v);
function end(){R.dataset.at='end';const m=cards.length-n,s=$('sum'),part=(t,k,v)=>{const p=D.createElement('span'),[a,b]=t.split(k),x=D.createElement('b');x.textContent=v;p.append(a,x,b);return p};
  s.replaceChildren(...(n?[part(X.knew,'{n}',n)]:[]),...(n&&m?[' ']:[]),...(m?[part(X.new,'{m}',m)]:[]));top();$('eh').focus({preventScroll:true})}
let asked=null;const where=()=>asked||(asked=Promise.reject().then(r=>r.ok?r.json():{}).catch(()=>({})).then(x=>{$('send').hidden=X.quiet.includes((x.country||'').toLowerCase())}));
const told=s=>{const d=$('did');d.textContent=s;clearTimeout(told.t);told.t=setTimeout(()=>d.textContent='',3200)};
$('send').onclick=async()=>{const text=(X.say.join(' ')+(n?' '+put(X.mine,'{n}',n):'')).replace(/[\u200b\u2060]/g,''),u=location.origin+location.pathname;
  if(navigator.share){try{await navigator.share({text,url:u})}catch(e){}return}
  const s=text+' '+u;try{await navigator.clipboard.writeText(s)}catch(x){const t=D.createElement('textarea');t.value=s;t.style.cssText='position:fixed;top:0;opacity:0';D.body.append(t);t.select();const ok=D.execCommand('copy');t.remove();if(!ok)return}told(X.did)};

const tongues=$('dLang'),shut=()=>{if(tongues.close)tongues.close();else tongues.removeAttribute('open');R.classList.remove('lock')};
$('bLang').onclick=()=>{R.classList.add('lock');if(tongues.showModal)tongues.showModal();else tongues.setAttribute('open','');const c=tongues.querySelector('[aria-current]');c.focus({preventScroll:true});c.scrollIntoView({block:'center'})};
$('lgx').onclick=shut;tongues.addEventListener('close',()=>R.classList.remove('lock'));tongues.addEventListener('click',e=>{if(e.target===tongues)shut()});
load(url(1));
})();
