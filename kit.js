(()=>{'use strict';
const D=document,$=i=>D.getElementById(i),R=D.documentElement;R.dataset.ran=1;R.classList.add('js');
const {w:W,c:NC,l:NL}=JSON.parse($('tx').content.textContent),HOME='https://noor-ala-noor.com',calm=matchMedia('(prefers-reduced-motion:reduce)');
const el=(t,c,x)=>{const e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},bare=s=>s.replace(/[\u200b\u2060]/g,'');
const order=new Intl.Collator(R.lang),sorted=(a,f)=>a.sort((x,y)=>(x.part-y.part)||order.compare(bare(f(x)),bare(f(y))));
const own=l=>SEND.l.find(x=>x[0]===l)[2];
const lands=sorted(SEND.c.filter(c=>KIT.p[c[0]]).map(c=>({k:'c',id:c[0],l:c[1],say:NC[c[0]],own:c[3],part:c[4],t:c[3]+' '+(SEND.as[c[0]]||'')+' '+SEND.en[0][c[0]]})),x=>x.say);
const NAMED={en:'gb',fr:'fr',nl:'nl',sr:'rs'},first=l=>NAMED[l]||SEND.c.find(c=>c[1]===l&&KIT.p[c[0]])?.[0]||Object.keys(KIT.p).find(i=>KIT.p[i].some(p=>p[0]===l));
const tongs=sorted(SEND.l.filter(l=>first(l[0])).map(l=>({k:'l',id:first(l[0]),l:l[0],say:NL[l[0]],own:l[2],part:0,t:l[2]+' '+SEND.en[1][l[0]]})),x=>x.say);
let cur=null;

const sky=$('sky');
function night(){const b=sky.getBoundingClientRect(),q=Math.min(devicePixelRatio||1,2),w=Math.round(b.width*q),h=Math.round(b.height*q);if(!w||sky.width===w&&sky.height===h)return;
  sky.width=w;sky.height=h;const x=sky.getContext('2d');let s=11;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
  for(let i=Math.round(b.width*b.height/3400);i--;){const r=(.35+rnd()*rnd()*1.15)*q,g=rnd()<.16;x.globalAlpha=.16+rnd()*.62;x.fillStyle=g?'#ffe2a6':'#dfe6ff';x.beginPath();x.arc(rnd()*w,rnd()*h,r,0,7);x.fill()}}

const base=()=>'/paper/'+cur.id+'-'+cur.l,file=k=>`noor-ala-noor-${cur.id}-${cur.l}-${k}.pdf`,mb=k=>k>=1000?(k/1000).toFixed(1)+' MB':k+' KB';
const sharePic=()=>'/share/'+cur.id+(cur.l===SEND.c.find(c=>c[0]===cur.id)[1]?'':'-'+cur.l)+'.jpg';
const pics=[...D.querySelectorAll('[data-pic]')],near=new Set();
const load=e=>{const k=e.dataset.pic,u=k==='share'?sharePic():`${base()}-${k}.webp`;if(e.dataset.u===u)return;e.dataset.u=u;const i=new Image();
  i.onload=()=>{if(e.dataset.u!==u)return;if(e.dataset.as)e.style.setProperty(e.dataset.as,`url("${u}")`);else e.style.backgroundImage=`url("${u}")`;e.classList.add('ok')};i.onerror=()=>{if(e.dataset.u===u)delete e.dataset.u};i.src=u};
const put=()=>{const p=KIT.p[cur.id].find(p=>p[0]===cur.l);for(const e of pics)if(near.has(e))load(e);
  for(const [i,k,n] of [['gP','poster',1],['gL','leaflet',2],['gC','cards',3]]){const a=$(i);a.href='/paper/'+file(k);a.download=file(k);$(i+'s').textContent='PDF · '+mb(p[n])}
  $('gS').href=sharePic();$('gS').download=`noor-ala-noor-${cur.id}-${cur.l}.jpg`;line();
  const b=$('pick').querySelector('span');b.textContent='';b.append(el('b','',cur.m.say),' ',el('small','',W.chg));
  const g=$('tg'),q=KIT.p[cur.id];g.textContent='';g.hidden=q.length<2;if(q.length>1)for(const x of q){const t=el('button','',own(x[0]));t.type='button';t.lang=x[0];t.setAttribute('aria-pressed',x[0]===cur.l);t.onclick=()=>{cur={...cur,l:x[0]};put();keep();g.querySelector('[aria-pressed=true]').focus()};g.append(t)}};
const keep=()=>{const main=SEND.c.find(c=>c[0]===cur.id)[1];history.replaceState(null,'',location.pathname+location.search+'#'+cur.id+(cur.l===main?'':'/'+cur.l))};
const choose=(m,l,still)=>{cur={m,id:m.id,l:KIT.p[m.id].some(p=>p[0]===(l||m.l))?l||m.l:KIT.p[m.id][0][0]};put();if(!still)keep()};

const LOOK='display:inline-block;padding:14px 24px;border:1px solid #f0c56a;border-radius:999px;background:#0a1130;color:#ffe6ad;font:600 17px/1.4 system-ui,sans-serif;text-decoration:none';
const address=()=>`${HOME}/how?l=${cur.l}`,html=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const way=()=>cur.l==='ar'?'rtl':'ltr';
const text=()=>`<a href="${address()}" lang="${cur.l}" dir="${way()}" style="${LOOK}">${html(bare(KIT.q[cur.l]))}</a>`;
function line(){const a=el('a','',bare(KIT.q[cur.l]));a.href=address();a.lang=cur.l;a.dir=way();a.target='_blank';a.rel='noopener';a.style.cssText=LOOK;$('hold').replaceChildren(a);$('code').textContent=text()}
const told=(b,s)=>{const t=b.querySelector('span'),old=b.dataset.w||(b.dataset.w=t.textContent);t.textContent=s;b.classList.add('ok');$('said').textContent=s;clearTimeout(b.tm);b.tm=setTimeout(()=>{t.textContent=old;b.classList.remove('ok');$('said').textContent=''},2200)};
const copy=async(b,s,done)=>{try{await navigator.clipboard.writeText(s)}catch(e){const t=el('textarea');t.value=s;t.style.cssText='position:fixed;top:0;opacity:0';D.body.append(t);t.select();const ok=D.execCommand('copy');t.remove();if(!ok)return}told(b,done)};
$('cLine').onclick=e=>copy(e.currentTarget,text(),W.did);$('cLink').onclick=e=>copy(e.currentTarget,address(),W.didl);

const lf=$('lf'),turn=$('turn'),steps=[0,1,2];let at=0,once=0;
const leaf=s=>{at=s;lf.dataset.s=s;turn.querySelector('span').textContent=s===2?W.shut:W.open;turn.setAttribute('aria-expanded',s===2)};
const go=()=>{clearTimeout(once);once=-1;if(at===2)leaf(0);else{leaf(1);once=setTimeout(()=>leaf(2),calm.matches?0:900)}};
$('lbox').onclick=turn.onclick=go;

const list=$('list'),ll=$('ll'),find=$('find'),tC=$('tC'),tL=$('tL');let tab='c';
const BASE={đ:'d',ð:'d',ł:'l',ø:'o',ı:'i',ß:'ss',æ:'ae',œ:'oe'},
  plain=s=>bare(s).normalize('NFKD').replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[ؤئ]/g,'ء').toLowerCase()
    .replace(/[đðłøıßæœ]/g,c=>BASE[c]).replace(/[\u30a1-\u30f6]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)),
  words=s=>plain(s).split(/[\s()（）,،·・&’'‘/-]+/).filter(Boolean),both=s=>words(s).flatMap(w=>w.length>3&&w.startsWith('ال')?[w,w.slice(2)]:[w]);
for(const m of[...lands,...tongs])m.t=both(m.say+' '+m.t);
const row=m=>{const b=el('button');b.type='button';b.append(el('span','',m.say));if(bare(m.own)!==bare(m.say)){const o=el('bdi','',m.own);o.lang=m.l;b.append(o)}if(cur&&cur.m.k===m.k&&(m.k==='c'?cur.id===m.id:cur.m.l===m.l))b.setAttribute('aria-current','true');b.onclick=()=>{shut();choose(m)};return b};
function fill(){const q=words(find.value),all=tab==='c'?lands:tongs,by=f=>all.filter(m=>q.every(w=>m.t.some(t=>f(t,w))));let hit=by((t,w)=>t.startsWith(w));if(!hit.length)hit=by((t,w)=>t.includes(w));ll.textContent='';ll.scrollTop=0;
  if(!hit.length)ll.append(el('p','no',W.none));
  else for(const p of[...new Set(hit.map(m=>m.part))]){if(tab==='c')ll.append(el('h3','',W.cont[p]));const g=el('div','gr');g.append(...hit.filter(m=>m.part===p).map(row));ll.append(g)}}
function show(t){tab=t;tC.setAttribute('aria-selected',t==='c');tL.setAttribute('aria-selected',t==='l');tC.tabIndex=t==='c'?0:-1;tL.tabIndex=t==='l'?0:-1;ll.setAttribute('aria-labelledby',t==='c'?'tC':'tL');find.placeholder=t==='c'?W.find:W.findl;find.setAttribute('aria-label',find.placeholder);find.value='';fill()}
const openD=d=>{R.classList.add('lock');if(d.showModal)d.showModal();else d.setAttribute('open','')},shutD=d=>{if(d.close)d.close();else d.removeAttribute('open');R.classList.remove('lock')},shut=()=>shutD(list);
$('pick').onclick=()=>{show(cur?cur.m.k:'c');openD(list);(tab==='c'?tC:tL).focus({preventScroll:true});const c=ll.querySelector('[aria-current]');if(c)c.scrollIntoView({block:'center'})};
tC.onclick=()=>show('c');tL.onclick=()=>show('l');
for(const b of[tC,tL])b.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(tab==='c'?'l':'c');(tab==='c'?tC:tL).focus()}};
$('lx').onclick=shut;find.oninput=fill;find.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();const b=ll.querySelectorAll('button');if(b.length===1)b[0].click();else find.blur()}};
const tongues=$('dLang');
$('bLang').onclick=()=>{openD(tongues);const c=tongues.querySelector('[aria-current]');c.focus({preventScroll:true});c.scrollIntoView({block:'center'})};
$('lgx').onclick=()=>shutD(tongues);tongues.addEventListener('click',e=>{const a=e.target.closest('a');if(a)a.hash=location.hash});
for(const d of[list,tongues]){d.addEventListener('close',()=>R.classList.remove('lock'));d.addEventListener('click',e=>{if(e.target===d)shutD(d)})}

const say=[...D.querySelectorAll('.rv')];
if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}},{rootMargin:'0px 0px -8% 0px'});say.forEach(e=>io.observe(e));
  const ip=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){near.add(e.target);ip.unobserve(e.target);if(cur)load(e.target)}},{rootMargin:'700px 0px'});pics.forEach(e=>ip.observe(e));
  const il=new IntersectionObserver(es=>{if(es[es.length-1].isIntersecting){il.disconnect();if(once===0)once=setTimeout(()=>{if(once!==-1)go()},calm.matches?0:900)}},{threshold:.6});il.observe($('lbox'))}
else{say.forEach(e=>e.classList.add('in'));pics.forEach(e=>near.add(e))}
night();let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(night,120)});
const inHash=()=>{const [i,l]=location.hash.slice(1).split('/'),m=lands.find(m=>m.id===i);if(m)choose(m,l,true);return!!m};
const home=l=>lands.find(m=>m.id===first(l))||lands.find(m=>m.id==='gb');
addEventListener('hashchange',inHash);
if(!inHash()){let done=false;const begin=c=>{if(done)return;done=true;const i=(c||'').toLowerCase(),here=lands.filter(m=>m.id===i||m.id.startsWith(i+'-')&&i),m=here.find(m=>m.l===R.lang)||here[0];if(m)choose(m,R.lang,true);else choose(home(R.lang),null,true)};
  Promise.reject().then(r=>r.ok?r.json():Promise.reject()).then(x=>begin(x.country)).catch(()=>begin());setTimeout(begin,1200)}
})();
