(()=>{
const D=document,R=D.documentElement;R.dataset.ran=1;
const $=i=>D.getElementById(i),all=(s,r=D)=>[...r.querySelectorAll(s)],lang=R.lang,calm=matchMedia('(prefers-reduced-motion:reduce)');
const mem={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
const stage=$('stage'),scene=$('scene'),front=$('sceneF');
const kept=mem.get('lang'),named=new URLSearchParams(location.search).get('l'),known=HOW.n[kept]&&!HOW.h.includes(kept);if(!named&&known&&kept!==lang){location.replace('/how?l='+kept+location.hash);return}

const read=()=>{const m=/^#(?:([a-z]{2}(?:-[a-z]{2})?))?(?:\/([1-3]))?$/.exec(location.hash)||[];return{id:HOW.c[m[1]]?m[1]:null,n:+(m[2]||0)}};
let at=read(),land=at.id||(HOW.c[mem.get('country')]?mem.get('country'):''),now=-1,been=new Set();
const hash=n=>'#'+land+(n?'/'+n:'');
function links(){all('a[data-a]').forEach(a=>a.setAttribute('href',hash(+a.dataset.a)));all('.back').forEach(a=>a.setAttribute('href',land?hash(0):'#/'));
  const base='/?l='+lang+'#'+land;$('home').setAttribute('href',base);all('a[data-ch]').forEach(a=>a.setAttribute('href',base+'/'+a.dataset.ch));
  all('.ed').forEach(e=>e.hidden=e.dataset.ed!==(land==='es'?'es-eu':'es'))}

let size='';
function paint(){const w=stage.clientWidth,h=stage.clientHeight,k=w+'x'+h+land;if(!w||k===size||typeof scenes==='undefined')return;size=k;
  const c=HOW.c[land]||[];scenes[3](scene,{still:calm.matches,view:c[1]||'',kind:c[2]||'',palms:land==='in'});
  const far=scene.querySelector('svg.ly');if(far)$('landL').replaceChildren(far);
  const g=front.lastElementChild;if(g){const s=g.cloneNode(true);all('[fill]',s).forEach(e=>e.getAttribute('fill')!=='none'&&e.setAttribute('fill','#ffcf80'));all('[stroke]',s).forEach(e=>e.setAttribute('stroke','#ffcf80'));$('rim').replaceChildren(s)}
  sky(w,h);if(now===1)night(true)}
function sky(w,h){const rnd=(s=>()=>(s=s*16807%2147483647)/2147483647)(4099),sx=w*(w>=1000?.66:.57),hy=h*.78,big=w>700;
  const soft=(x,cx,cy,rx,ry,c,a)=>{x.save();x.translate(cx,cy);x.scale(1,ry/rx);const g=x.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(.5,`rgba(${c},${a*.5})`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(-rx,-rx,rx*2,rx*2);x.restore()};
  const on=id=>{const c=$(id),x=c.getContext('2d');c.width=Math.ceil(w/2);c.height=Math.ceil(h/2);x.scale(.5,.5);return x};
  const x=on('clouds'),k=big?1.6:1;for(let i=0,n=big?20:13;i<n;i++){const up=rnd(),y=hy-20-up*up*h*.17,cx=rnd()*w*1.15-w*.075,len=(70+rnd()*190)*k,m=9+rnd()*9|0,th=3.5+7*(1-up)*rnd()+3,lean=(rnd()-.5)*.05,far=up>.45;
    for(let j=0;j<m;j++){const s=(j+.5+(rnd()-.5)*.9)/m*2-1,tx=cx+s*len,ty=y+s*len*lean+(rnd()-.5)*th*1.3,z=1-s*s*.75;
      soft(x,tx,ty,(30+rnd()*42*z)*k,(th*.9+rnd()*th)*z+1,far?'122,104,170':'196,120,146',.18*z);soft(x,tx,ty+th*.62,(26+rnd()*38*z)*k,(th*.4+rnd()*th*.45)*z+1,far?'255,178,176':'255,214,150',.30*z)}}
  const y=on('mist');for(let i=0,n=big?36:26;i<n;i++){const cx=rnd()*w*1.2-w*.1,near=1-Math.min(1,Math.abs(cx-sx)/w);soft(y,cx,h*(.815+rnd()*.045),(60+rnd()*120)*k,5+rnd()*9,near>.5?'255,222,176':'196,176,216',.10+.20*near)}}

let dim=0;
function night(done){const c=$('dark'),w=c.width=Math.max(40,Math.round(stage.clientWidth/7)),h=c.height=Math.max(60,Math.round(stage.clientHeight/7)),x=c.getContext('2d');cancelAnimationFrame(dim);
  if(done||calm.matches){stage.classList.add('black');return}
  stage.classList.remove('black');const L=Math.hypot(w,h),P=[];
  const gx=w*(stage.clientWidth>700?.735:.7),gy=h*.86;for(let i=0;i<90;i++){const px=Math.random()*w,py=Math.random()*h,far=Math.hypot(px-gx,py-gy)/L;P.push([px,py,(.075+Math.random()*.11)*L,Math.max(0,1.25-far*1.75+Math.random()*.35)])}
  const t0=performance.now(),e=v=>v<=0?0:v>=1?1:v*v*(3-2*v);
  const step=t=>{const s=(t-t0)/1000;x.clearRect(0,0,w,h);for(const[px,py,r,d]of P){const k=e((s-d)/.75);if(!k)continue;const g=x.createRadialGradient(px,py,0,px,py,r*(.55+.6*k));g.addColorStop(0,`rgba(0,0,0,${k})`);g.addColorStop(.55,`rgba(0,0,0,${.75*k})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(px-r*1.2,py-r*1.2,r*2.4,r*2.4)}
    const all=e((s-1.35)/.8);if(all){x.fillStyle=`rgba(0,0,0,${all})`;x.fillRect(0,0,w,h)}
    if(s<2.2)dim=requestAnimationFrame(step);else stage.classList.add('black')};dim=requestAnimationFrame(step)}

let mote=0;
function motes(){const c=$('motes'),x=c.getContext('2d'),p=front.querySelector('.pn');cancelAnimationFrame(mote);if(calm.matches||!p)return;
  const m=/translate\(([\d.-]+) ([\d.-]+)\) scale\(([\d.]+)\)/.exec(p.getAttribute('transform'));if(!m)return;const[px,py,k]=m.slice(1).map(Number),r=Math.min(devicePixelRatio||1,2),W=190,H=260;
  c.style.cssText=`inset:auto;left:${px-W/2}px;top:${py-H+8}px;width:${W}px;height:${H}px`;c.width=W*r;c.height=H*r;x.scale(r,r);
  const A=Array.from({length:120},()=>{const v=Math.random(),half=(v>.86?11:v>.34?20:12)*k;return{x:W/2+(Math.random()*2-1)*half,y:H-8-v*158*k,s:.45+Math.random()*1.05,d:.25+(1-v)*.7+Math.random()*.5,l:1.5+Math.random()*1.6,u:26+Math.random()*58,q:Math.random()*6.3,w:4+Math.random()*9}});
  const t0=performance.now(),step=t=>{const s=(t-t0)/1000;x.clearRect(0,0,W,H);let live=false;for(const a of A){const q=(s-a.d)/a.l;if(q<1)live=true;if(q<=0||q>=1)continue;x.globalAlpha=Math.min(1,q*6)*(1-q)*(1-q)*.95;x.fillStyle=a.q>3?'#ffe2a6':'#fff8e8';x.beginPath();x.arc(a.x+Math.sin(a.q+q*4)*a.w*q,a.y-a.u*q*(.6+q),a.s,0,6.283);x.fill()}
    if(live)mote=requestAnimationFrame(step);else x.clearRect(0,0,W,H)};mote=requestAnimationFrame(step)}

function show(n,first){if(n===now)return;hush();const was=now;now=n;const s=$('a'+n),again=been.has(n);been.add(n);
  stage.classList.toggle('quick',!!first&&n>0&&calm.matches);stage.dataset.s=n;all('.pt').forEach(e=>{e.classList.toggle('now',e===s);e.classList.remove('run');e.hidden=e!==s});all('.told').forEach(e=>e.classList.remove('told'));all('.dive,.left').forEach(e=>e.classList.remove('dive','left'));
  all('a[data-a]').forEach(a=>a.classList.toggle('seen',been.has(+a.dataset.a)&&!(n&&+a.dataset.a===3)));s.style.setProperty('--k',again?.35:1);void s.offsetWidth;s.classList.add('run');
  if(n===1)night(false);else{cancelAnimationFrame(dim);if(was===1)stage.classList.remove('black')}
  if(n===2)motes();else{cancelAnimationFrame(mote);$('motes').getContext('2d').clearRect(0,0,9999,9999)}
  scrollTo({top:0,behavior:'instant'});veil();fit(true);if(!first){const h=$('t'+n);h.focus({preventScroll:true})}}
function go(){const a=read();if(a.id&&a.id!==land){land=a.id;links();dressed();paint()}show(a.n)}
addEventListener('hashchange',go);
D.addEventListener('click',e=>{const a=e.target.closest('a[data-a]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||calm.matches)return;e.preventDefault();const to=a.getAttribute('href');if(a.classList.contains('dive'))return;
  a.classList.add('dive');a.parentNode.classList.add('left');setTimeout(()=>{if(location.hash===to)go();else location.hash=to},330)});
let tick=0;const veil=()=>{tick=0;const h=innerHeight,left=R.scrollHeight-h-scrollY,in_=Math.max(0,scrollY-h*.06)/(h*.55),out=Math.max(0,left-h*.04)/(h*.42);
  $('veil').style.opacity=now===1?0:(Math.min(1,in_,out)*(now===3?.4:.78)).toFixed(3);$('bar').classList.toggle('stuck',scrollY>12)};
addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(veil)},{passive:true});

function dressed(){const f=HOW.c[land]?.[3];if(!f)return;R.dataset.f=f;const g=GEO[f]||GEO0;all('.ring>.orn').forEach(s=>s.replaceWith(orn(g)))}
function fit(again){const rg=D.createRange(),G=[];for(const a of all('.pt.now .ring')){const t=a.lastElementChild,b=t.querySelector('b'),i=t.firstElementChild,q=a.getBoundingClientRect(),w=a.offsetWidth;if(!w||!again&&a.dataset.w==w)continue;a.dataset.w=w;
    const k=q.width/w||1,rad=w*.312*k,cx=q.left+q.width/2,cy=q.top+q.height/2,far=r=>Math.max(Math.abs(r.left-cx),Math.abs(r.right-cx))**2+Math.max(Math.abs(r.top-cy),Math.abs(r.bottom-cy))**2;
    const reach=()=>{rg.selectNodeContents(b);return Math.max(...[...rg.getClientRects(),i.getBoundingClientRect()].map(far))};
    const set=(f,m,hy)=>{t.style.fontSize=f+'px';b.style.maxWidth=Math.round(w*.61*m)+'px';b.classList.toggle('hy',hy)};
    const best=top=>{let B=null;for(let f=top;f>=9;f-=.5)for(const hy of f<11?[false,true]:[false])for(const m of[1,.86,.72]){set(f,m,hy);const d=reach();if(d<=rad*rad)return f;if(!B||d<B[0])B=[d,f,m,hy]}set(...B.slice(1));return B[1]};
    G.push([best,best(Math.min(w*.128,30))])}
  if(G.length>1){const s=Math.min(...G.map(g=>g[1]))*1.16;for(const[best,f]of G)if(f>s)best(s)}}

const A=new Audio();A.preload='none';let cur=null;
const list=n=>HOW.s[n].map(x=>[x[0],x[1],x[2]||[],1]).concat((HOW.v[lang]?.[n]||[]).map(x=>[x[0],x[1],[],2]));
const label=(b,k)=>{b.querySelector('span').textContent=T[k]};
const T={play:'',stop:'',go:''};
function state(){if(!cur)return;const on=!A.paused,{b,w,L}=cur,mid=!on&&!cur.end&&(cur.k>0||A.currentTime>.05);b.classList.toggle('on',on);b.classList.toggle('wait',on&&A.readyState<3);label(b,on?'stop':mid?'go':'play');
  w.classList.toggle('rs',(on||mid)&&L[cur.k][3]===1);w.classList.toggle('ts',on&&L[cur.k][3]===2);if(cur.end){b.style.removeProperty('--vp');all('.wd',w).forEach(x=>x.classList.remove('on','was'))}}
function press(b){const n=+b.dataset.v;if(cur&&cur.b===b&&!A.paused){A.pause();return}
  if(!cur||cur.b!==b||cur.end||A.error){hush();const L=list(n);cur={b,w:b.closest('.vq'),L,k:0,end:false,all:L.reduce((s,x)=>s+x[1],0),words:all('.wd',b.closest('.vq'))};cur.w.classList.add('told');A.src='/audio/h/'+L[0][0]}A.play().catch(()=>state())}
function hush(){if(!cur)return;A.pause();cur.end=true;cur.k=0;state();cur=null}
A.onplay=A.onpause=A.onwaiting=A.onplaying=A.oncanplay=state;A.onerror=()=>{if(A.getAttribute('src')){A.pause();state()}};
A.onended=()=>{if(!cur)return;if(cur.k<cur.L.length-1){cur.k++;A.src='/audio/h/'+cur.L[cur.k][0];A.play().catch(()=>{})}else{cur.end=true;cur.k=0;state()}};
let beat=0;const lead=()=>{beat=0;if(!cur||cur.end)return;const{L,k,words}=cur,t=A.currentTime;let base=0,past=0;for(let i=0;i<k;i++){base+=L[i][2].length;past+=L[i][1]}cur.b.style.setProperty('--vp',Math.min(1,(past+t)/cur.all).toFixed(3));
  if(L[k][3]===1){let i=-1;L[k][2].forEach((x,j)=>{if(t>=x-.06)i=j});words.forEach((e,j)=>{e.classList.toggle('on',j===base+i);e.classList.toggle('was',j<base+i)})}if(!A.paused)beat=requestAnimationFrame(lead)};
A.addEventListener('playing',()=>{if(!beat)beat=requestAnimationFrame(lead)});
all('.vx').forEach(b=>b.onclick=()=>press(b));addEventListener('pagehide',()=>A.pause());

const tongues=()=>{hush();const near=[...new Set((navigator.languages||[]).map(x=>x.toLowerCase().split('-')[0]).map(x=>({nb:'no',nn:'no',fil:'tl'})[x]||x))],L=Object.keys(HOW.n).filter(l=>!HOW.h.includes(l)||l===lang);
  $('langs').replaceChildren(...[...L.filter(l=>near.includes(l)),...L.filter(l=>!near.includes(l))].map((l,i)=>{const b=D.createElement('button');b.type='button';b.lang=l;b.textContent=HOW.n[l];b.style.setProperty('--i',i);if(near.includes(l))b.dataset.near='';
    if(l===lang)b.setAttribute('aria-current','true');b.onclick=()=>{mem.set('lang',l);$('dLang').close();if(l!==lang)location.href='/how?l='+l+(land||now?hash(now):'')};return b}));$('dLang').showModal()};
$('bLang').onclick=tongues;
$('dLang').addEventListener('click',e=>{if(e.target===$('dLang'))$('dLang').close()});

Object.assign(T,HOW.w[lang]);links();dressed();paint();show(at.n,true);if(!named&&!known)tongues();
D.fonts?.ready.then(()=>fit(true));let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{paint();fit();veil()},120)});
})();
