(()=>{'use strict';
const D=document,$=i=>D.getElementById(i),R=D.documentElement;R.dataset.ran=1;R.classList.add('js');
const {w:W,c:NC,me:ME}=JSON.parse($('tx').content.textContent),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,wide=matchMedia('(min-aspect-ratio:1/1)');
const el=(t,c,x)=>{const e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},bare=s=>s.replace(/[\u200b\u2060]/g,'');
const clamp=x=>x<0?0:x>1?1:x,ease=x=>{x=clamp(x);return x*x*(3-2*x)};

const stage=$('stage'),pcs=[...stage.querySelectorAll('.pc[data-k]')],names=stage.querySelector('.names'),pc=Object.fromEntries(pcs.map(e=>[e.dataset.k,e])),inn=k=>pc[k].firstElementChild,at=k=>`/visit/2/${k}-${wide.matches?'w':'p'}.webp`,has={street:1};
const fetchPic=u=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>(i.decode?i.decode():Promise.resolve()).catch(()=>{}).then(()=>ok(i));i.onerror=no;i.src=u});
const want=k=>{const e=pc[k],i=e.querySelector(k==='street'?'.open':'img'),u=at(k);if(e.dataset.u===u)return e.got;e.dataset.u=u;
  return e.got=fetchPic(u).then(()=>{if(e.dataset.u!==u)return;i.src=u;if(k!=='street'){has[k]=has[k]||performance.now();draw()}},()=>{if(e.dataset.u===u)delete e.dataset.u})};

const secs=[...D.querySelectorAll('.st')].map(e=>({e,k:e.dataset.p,tx:e.querySelector('.tx'),say:e.classList.contains('say')})),order=[...new Set(secs.map(s=>s.k))],dim=stage.querySelector('.dim'),shade=stage.querySelector('.shade'),steps=$('steps'),stars=[...steps.children],walk=$('walk');
let H=0,V=0,due=0,now=-1;
const measure=()=>{H=stage.clientHeight;V=innerHeight;for(const s of secs){s.y=s.e.offsetTop;s.h=s.e.offsetHeight;s.d=s.tx?Math.min(.86,(s.tx.offsetHeight*1.3+30)/H):.34}
  const c=stage.querySelector('.carpet'),x=secs.find(s=>s.k==='hall').tx;if(c)c.style.visibility=c.getBoundingClientRect().bottom-stage.getBoundingClientRect().top>V-x.offsetHeight-2?'hidden':'';draw()};
function draw(){if(!due)due=requestAnimationFrame(paint)}
function paint(t){due=0;const y=scrollY-walk.offsetTop,L={};let more=false,dark=0,cur=0,deep=secs[1].d;
  secs.forEach((s,i)=>{s.f=i?ease((y+V-s.y)/(V*.55)):1;s.g=clamp((y+V-s.y)/(s.h+V*.4));if(i&&s.f>.5)cur=i;if(i)deep+=(s.d-deep)*s.f;
    if(s.say)dark=Math.max(dark,ease((y+V-s.y)/(V*.5))*(1-ease((y+V*.55-s.y-s.h+V)/(V*.45))));
    if(s.tx){const out=clamp((y+V-s.y-s.h)/(V*.3));s.tx.style.opacity=((1-out*out)*clamp((y+V-s.y-12)/(V*.16))).toFixed(3)}
    const l=L[s.k]||(L[s.k]={f:0,a:s.y,b:0});l.f=Math.max(l.f,s.f);l.b=s.y+s.h});
  const top=secs[0].h,u=calm?0:clamp(y/top),z=1+ease(u)*1+(calm?0:.32*clamp((y-top)/(secs[1].h-V*.2)));
  let hide=false;
  for(let i=order.length;i--;){const k=order[i],l=L[k],e=pc[k];let f=l.f;
    if(k==='door'&&!calm)f=ease((z-1.060)/.3);
    if(k!=='street'){if(!has[k])f=0;else if(f){const b=calm?1:clamp((t-has[k])/500);if(b<1){f*=b;more=true}}}
    const see=!hide&&f>.004;e.style.visibility=see?'visible':'hidden';if(!see)continue;
    if(k!=='street')e.style.opacity=f>.996?1:f.toFixed(3);
    inn(k).style.transform=k==='street'?`scale(${z.toFixed(4)})`:k==='door'?calm?'':`scale(${(z/2).toFixed(4)})`:calm?'':`scale(${(1+.09*clamp((y+V-l.a)/(l.b-l.a+V*.5))).toFixed(4)})`;
    if(f>.996&&k!=='door'&&!e.matches('[data-k=street]'))hide=true}
  if(pc.door.style.visibility!=='hidden'&&!hide&&!calm)pc.street.style.visibility='visible';
  dim.style.opacity=dark.toFixed(3);shade.style.opacity=secs[1].f.toFixed(3);shade.style.transform=`scaleY(${deep.toFixed(3)})`;names.classList.toggle('see',!!has.hall&&L.hall.f>.9&&dark<.02&&!(L.prayer&&L.prayer.f>.1));names.firstElementChild.style.transform=inn('hall').style.transform;
  if(cur!==now){now=cur;let n=0;const at=stars.map(a=>secs.findIndex(s=>'#'+s.e.id===a.hash));stars.forEach((a,i)=>{const c=at[i]<=cur&&(at[i+1]===undefined||at[i+1]>cur);a.classList.toggle('was',at[i]<cur&&!c);if(c)a.setAttribute('aria-current','step');else a.removeAttribute('aria-current');if(c)n=i});
    const j=order.indexOf(secs[cur].k);for(const k of order.slice(j,j+3))want(k)}
  steps.classList.toggle('on1',cur>0&&y+V*.4<walk.offsetHeight-V*.35);
  moving=L.hall.f*(1-(L.guest?L.guest.f:0))*(1-dark*.6);if(moving>.02)float();
  if(more)draw()}
addEventListener('scroll',draw,{passive:true});addEventListener('resize',measure);if('ResizeObserver'in window)new ResizeObserver(measure).observe(walk);
wide.addEventListener?.('change',()=>{for(const k of order){delete pc[k].dataset.u;if(k!=='street')delete has[k]}now=-1;leaves=null;doorIsOpen&&want('street');measure()});

walk.addEventListener('click',e=>{const a=e.target.closest('#steps a,#come');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;const s=$(a.hash.slice(1)),h=s.querySelector('h2');e.preventDefault();
  scrollTo({top:walk.offsetTop+s.offsetTop,behavior:calm?'instant':'smooth'});h.tabIndex=-1;h.style.outline='0';h.focus({preventScroll:true})});

const dust=$('dust'),dx=dust.getContext('2d');let motes=null,moving=0,floating=0;
function float(){if(calm||floating)return;floating=requestAnimationFrame(speck)}
function speck(t){floating=0;const w=dust.width=dust.clientWidth,h=dust.height=dust.clientHeight;if(!motes)motes=Array.from({length:38},()=>({x:Math.random(),y:Math.random()*.7,r:.5+Math.random()*1.5,s:.4+Math.random(),p:Math.random()*7}));
  for(const m of motes){const x=(m.x+Math.sin(t/7000*m.s+m.p)*.03+t/260000*m.s)%1*w,y=(m.y+Math.sin(t/5200*m.s+m.p*2)*.02+t/420000*m.s)%.72*h,a=.25+.5*Math.pow(Math.sin(t/2300*m.s+m.p),2);dx.globalAlpha=a*Math.min(1,(1-y/(h*.72))*3);dx.fillStyle='#ffe3a6';dx.beginPath();dx.arc(x,y,m.r,0,7);dx.fill()}
  dust.style.opacity=clamp(moving);if(moving>.02&&!D.hidden)float();else dust.style.opacity=0}
D.addEventListener('visibilitychange',()=>{if(!D.hidden)draw()});

const COLS=4,N=15,leaf=$('leaf'),lx=leaf.getContext('2d'),opened=pc.street.querySelector('.open');let leaves=null,doorIsOpen=false;
async function openDoor(){const shut=pc.street.querySelector('.shut');try{await(shut.decode?shut.decode():0)}catch(e){}
  if(calm){await want('street');opened.style.opacity=1;doorIsOpen=true;return}
  const after=(ms)=>new Promise(r=>setTimeout(r,ms,null)),net=navigator.connection||{},slow=net.saveData||/2g|3g/.test(net.effectiveType||'');let s=null;try{[s]=await Promise.all([slow?null:Promise.race([fetchPic('/visit/2/leaves.webp'),after(6000)]),want('street'),after(950)])}catch(e){await want('street')}
  doorIsOpen=true;if(!s){opened.style.transition='opacity 1.2s';opened.style.opacity=1;return}
  const w=s.naturalWidth/COLS,h=s.naturalHeight/Math.ceil(N/COLS);leaf.width=w;leaf.height=h;leaves=s;const T0=performance.now(),LONG=2100;
  const one=(i,a)=>{lx.globalAlpha=a;lx.drawImage(s,(i%COLS)*w,Math.floor(i/COLS)*h,w,h,0,0,w,h)};
  await new Promise(done=>{const go=t=>{if(!leaves)return done();const p=clamp((t-T0)/LONG),q=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,x=q*(N+1)-1,i=Math.floor(x);lx.clearRect(0,0,w,h);
    if(x<0)one(0,x+1);else if(i<N-1){one(i,1);one(i+1,x-i)}else one(N-1,1);leaf.style.visibility='visible';
    opened.style.opacity=ease((x-(N-4))/4);if(p<1)requestAnimationFrame(go);else done()};requestAnimationFrame(go)});
  opened.style.opacity=1;leaf.style.visibility='hidden'}

const lands=SEND.c.filter(c=>VISIT.nr[c[0]]).map(c=>({id:c[0],l:c[1],say:NC[c[0]],own:c[3],part:c[4],t:c[3]+' '+(SEND.as[c[0]]||'')+' '+SEND.en[0][c[0]]}));
const collate=new Intl.Collator(R.lang);lands.sort((x,y)=>(x.part-y.part)||collate.compare(bare(x.say),bare(y.say)));
let cur=null;
const link=(u,t,o)=>{const a=el('a','',t);a.href=u;if(o){a.target='_blank';a.rel='noopener noreferrer'}return a},ltr=(c,t)=>{const p=el('p',c),i=el('bdi','',t);i.dir='ltr';p.append(i);return p};
function put(){const l=VISIT.nr[cur.id],far=typeof l[0]==='string',ar=R.lang==='ar',b=$('pick').querySelector('span');b.textContent='';b.append(el('b','',cur.say),' ',el('small','',W.chg));
  $('note').textContent=far?W.f:W.n;$('note').hidden=false;
  $('ctr').replaceChildren(...(far?l.map(k=>[...VISIT.nr[k][0],NC[k]]):l).map(([own,arn,ad,site,tel,tags,land])=>{const c=el('article','ctr'),h=el('p','cn'),k=el('p','lk');h.append(el('bdi','',ar?arn:own));c.append(h);if(ar)c.append(ltr('co',own));if(land)c.append(el('p','co',land));c.append(ltr('ad',ad));
    if(tags){const g=el('p','mk');g.append(...[...tags].map(t=>el('span','',W[t])));c.append(g)}
    if(tel){const t=link('tel:'+tel.replace(/ /g,''),tel);t.dir='ltr';k.append(t)}if(site)k.append(link(site,W.w,1));
    k.append(link('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(own.replace(' · ',', ')+', '+ad),W.p,1));c.append(k);return c}));
  const home=far?SEND.c.find(c=>c[0]===l[0])[1]:cur.l,m=VISIT.m[home]?home:'en',q=$('bub');q.textContent=VISIT.m[m];q.lang=m;q.dir=m==='ar'?'rtl':'ltr';$('mean').hidden=VISIT.m[m]===ME;$('ms').hidden=false;
  for(const d of $('days').children)d.classList.toggle('me',d.dataset.c===cur.id)}
const choose=(m,still)=>{cur=m;put();if(!still)history.replaceState(null,'',location.pathname+location.search+'#'+m.id)};
const told=(b,s)=>{const t=b.querySelector('span'),old=b.dataset.w||(b.dataset.w=t.textContent);t.textContent=s;$('said').textContent=s;clearTimeout(b.tm);b.tm=setTimeout(()=>{t.textContent=old;$('said').textContent=''},2400)};
$('copy').onclick=async e=>{const b=e.currentTarget,s=$('bub').textContent;try{await navigator.clipboard.writeText(s)}catch(x){const t=el('textarea');t.value=s;t.style.cssText='position:fixed;top:0;opacity:0';D.body.append(t);t.select();const ok=D.execCommand('copy');t.remove();if(!ok)return}told(b,W.did)};

const list=$('list'),ll=$('ll'),find=$('find'),BASE={đ:'d',ð:'d',ł:'l',ø:'o',ı:'i',ß:'ss',æ:'ae',œ:'oe'},
  plain=s=>bare(s).normalize('NFKD').replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[ؤئ]/g,'ء').toLowerCase()
    .replace(/[đðłøıßæœ]/g,c=>BASE[c]).replace(/[\u30a1-\u30f6]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)),
  words=s=>plain(s).split(/[\s()（）,،·・&’'‘/-]+/).filter(Boolean),both=s=>words(s).flatMap(w=>w.length>3&&w.startsWith('ال')?[w,w.slice(2)]:[w]);
for(const m of lands)m.t=both(m.say+' '+m.t);
const openD=d=>{R.classList.add('lock');if(d.showModal)d.showModal();else d.setAttribute('open','')},shutD=d=>{if(d.close)d.close();else d.removeAttribute('open');R.classList.remove('lock')};
const row=m=>{const b=el('button');b.type='button';b.append(el('span','',m.say));if(bare(m.own)!==bare(m.say)){const o=el('bdi','',m.own);o.lang=m.l;b.append(o)}if(cur&&cur.id===m.id)b.setAttribute('aria-current','true');b.onclick=()=>{shutD(list);choose(m)};return b};
function fill(){const q=words(find.value),by=f=>lands.filter(m=>q.every(w=>m.t.some(t=>f(t,w))));let hit=by((t,w)=>t.startsWith(w));if(!hit.length)hit=by((t,w)=>t.includes(w));ll.textContent='';ll.scrollTop=0;
  if(!hit.length)ll.append(el('p','no',W.none));else for(const p of[...new Set(hit.map(m=>m.part))]){ll.append(el('h3','',W.cont[p]));const g=el('div','gr');g.append(...hit.filter(m=>m.part===p).map(row));ll.append(g)}}
find.placeholder=W.find;find.setAttribute('aria-label',W.find);
$('pick').onclick=()=>{find.value='';fill();openD(list);$('lx').focus({preventScroll:true});const c=ll.querySelector('[aria-current]');if(c)c.scrollIntoView({block:'center'})};
$('lx').onclick=()=>shutD(list);find.oninput=fill;find.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();const b=ll.querySelectorAll('button');if(b.length===1)b[0].click();else find.blur()}};
const tongues=$('dLang');
$('bLang').onclick=()=>{openD(tongues);const c=tongues.querySelector('[aria-current]');c.focus({preventScroll:true});c.scrollIntoView({block:'center'})};
$('lgx').onclick=()=>shutD(tongues);tongues.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&cur)a.hash=cur.id});
for(const d of[list,tongues]){d.addEventListener('close',()=>R.classList.remove('lock'));d.addEventListener('click',e=>{if(e.target===d)shutD(d)})}

const say=[...D.querySelectorAll('.rv')];
if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}},{rootMargin:'0px 0px -8% 0px'});say.forEach(e=>io.observe(e))}else say.forEach(e=>e.classList.add('in'));
const inHash=()=>{const m=lands.find(m=>m.id===location.hash.slice(1));if(m)choose(m,true);return!!m};
addEventListener('hashchange',inHash);
if(!inHash())Promise.reject().then(r=>r.ok?r.json():Promise.reject()).then(x=>{const i=(x.country||'').toLowerCase(),here=lands.filter(m=>m.id===i||i&&m.id.startsWith(i+'-')),m=here.find(m=>m.l===R.lang)||here[0];if(m&&!cur)choose(m,true)}).catch(()=>{});
measure();openDoor();
})();
