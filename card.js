(()=>{
document.documentElement.dataset.ran=1;
const D=document,H=D.documentElement,Q=new URLSearchParams(location.search),k=D.getElementById('card'),shot=Q.get('shot');
const TX=CARD_TX,all=Object.keys(TX);
const mem={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
const chosen=[Q.get('l'),shot?null:mem.get('lang')].find(l=>TX[l]),
  lang=chosen||[...(navigator.languages||[navigator.language||'']).map(x=>{const t=String(x).toLowerCase().split('-')[0];return{nb:'no',nn:'no',fil:'tl'}[t]||t}),'en'].find(l=>TX[l]),T=TX[lang];
const A={site:['noor-ala-noor.com','https://noor-ala-noor.com/'+(chosen?'?l='+lang:'')],tg:['@nooralanoorcom','https://t.me/nooralanoorcom'],yt:['@nooralanoorcom','https://www.youtube.com/@nooralanoorcom/playlists'],
  ig:['@nooralanoor11','https://www.instagram.com/nooralanoor11/'],tt:['@salamnooralanoor','https://www.tiktok.com/@salamnooralanoor'],x:['@nooralanoorcom','https://x.com/nooralanoorcom'],
  fb:['Noor Ala Noor','https://www.facebook.com/profile.php?id=61597925554356']},ACC=['tg','yt','ig','tt','x','fb'];
H.lang=lang;H.dir=T.dir;if(shot)H.classList.add('shot',shot);D.title='Noor Ala Noor'+(lang==='en'?'':' · '+T.name);

const IC={site:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',
  tg:'<path d="M20.6 4.2 3.4 10.9l5.7 2.1m11.5-8.8-2.9 14.6-8.6-5.8m11.5-8.8L9.1 13v5.3l3.1-3.2"/>',
  yt:'<rect x="2.8" y="5.6" width="18.4" height="12.8" rx="3.6"/><path d="M10.2 9.2v5.6l4.8-2.8z"/>',
  ig:'<path d="M4 8.300h3.200l1.500-2.300h6.600l1.500 2.300H20a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.300a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.400" r="3.400"/>',
  tt:'<path d="M9.5 17.2a2.6 2.6 0 1 1-2.6-2.6h2.6V4.8l8 2v3.4l-8-2"/>',
  x:'<path d="M6.200 5 17.800 19M17.800 5 6.200 19"/>',
  fb:'<path d="M6.500 20.500V4.200M6.500 5h11.300l-2.600 3.900 2.600 3.900H6.500"/>',
  go:'<path d="M8 16 16 8M9 8h7v7"/>'};
const ic=n=>`<svg class="ic i-${n}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
const gcd=(a,b)=>b?gcd(b,a%b):a,P=(n,k,R,rot=0)=>{let d='';const c=gcd(n,k);for(let q=0;q<c;q++){for(let i=0;i<n/c;i++){const a=2*Math.PI*(q+i*k)/n-Math.PI/2+rot;d+=(i?'L':'M')+(50+R*Math.cos(a)).toFixed(2)+' '+(50+R*Math.sin(a)).toFixed(2)}d+='Z'}return d};
const seal=()=>`<svg class="seal" viewBox="0 0 200 200" aria-hidden="true"><defs><path id="kc" d="M44.500 100a55.500 55.500 0 0 1 111 0"/><path id="kc2" d="M44.500 100a55.500 55.500 0 0 0 111 0"/></defs><g transform="scale(2)"><circle cx="50" cy="50" r="49.400" class="ob"/><path d="${P(16,4,47.4)}" class="of"/><path d="${P(16,4,47.4)}" class="ol"/><path d="${P(16,6,47.4)}" class="of"/><path d="${P(16,6,47.4)}" class="ol"/><path d="${P(16,2,47.4)}" class="ol"/><circle cx="50" cy="50" r="49.400" class="oo"/><circle cx="50" cy="50" r="47.500" class="oo2"/>
<circle cx="50" cy="50" r="33.600" class="sd"/><circle cx="50" cy="50" r="21.400" class="sr"/><g transform="translate(29 29) scale(.42)"><circle cx="50" cy="50" r="50" fill="url(#kgl)"/><path d="${P(16,7,46)}" class="e1"/><path d="${P(8,3,33)}" class="e2"/><path d="${P(8,2,21,Math.PI/8)}" class="e3"/><circle cx="50" cy="50" r="2.800" class="e4"/></g></g>
<text class="stx" dy="4.300"><textPath href="#kc" startOffset="50%" text-anchor="middle">NOOR ALA NOOR</textPath></text><text class="stx s2x" dy="-1.300"><textPath href="#kc2" startOffset="50%" text-anchor="middle">LIGHT UPON LIGHT</textPath></text><circle cx="44.500" cy="100" r="1.500" class="e4"/><circle cx="155.500" cy="100" r="1.500" class="e4"/></svg>`;
const defs=`<svg width="0" height="0" class="defs" aria-hidden="true"><defs><linearGradient id="kgd" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff6d8"/><stop offset=".5" stop-color="#f3cd77"/><stop offset="1" stop-color="#d1942b"/></linearGradient>
<radialGradient id="kgl"><stop stop-color="#fff3cf" stop-opacity=".55"/><stop offset=".4" stop-color="#f0c56a" stop-opacity=".16"/><stop offset="1" stop-color="#f0c56a" stop-opacity="0"/></radialGradient></defs></svg>`;
const link=(n,cls,inner)=>`<a class="${cls}" href="${A[n][1]}" rel="noopener noreferrer"${n==='site'?'':' target="_blank"'}>${inner}</a>`;
const at=n=>`<span class="at" dir="ltr">${A[n][0]}</span>`;
const name=`<b class="nm" lang="${lang}">${T.name}</b>`;
k.innerHTML=defs+`<div class="bg"><div class="scene" id="scene"></div><i class="veil"></i></div><div class="in"><header class="hd">${seal()}${name}</header>
<div class="tx"><p class="star"><b>${T.star[0]}</b><span>${T.star[1]}</span></p><p class="know"><b>${T.know[0]}</b><span>${T.know[1]}</span></p></div>
<nav class="ln">${link('site','b1 main',`${ic('site')}<span><b>${T.site}</b>${at('site')}</span>${ic('go')}`)}${ACC.map(n=>link(n,'b1',`${ic(n)}<span><b>${T.p[n]}</b>${at(n)}</span>`)).join('')}</nav></div>`;

const box=k.querySelector('.in'),draw=()=>{if(typeof scenes!=='undefined')scenes[3](k.querySelector('#scene'),{still:true})};
function fit(){const cs=getComputedStyle(box),pb=parseFloat(cs.paddingBottom)||0,goal=shot?box.clientHeight:parseFloat(cs.minHeight)||box.clientHeight;let ts=+getComputedStyle(k).getPropertyValue('--tb')||1;
  const over=()=>box.offsetHeight>goal+1||box.lastElementChild.getBoundingClientRect().bottom>box.getBoundingClientRect().top+goal-pb+1;
  for(k.style.setProperty('--ts',ts);ts>.6&&over();){ts-=.025;k.style.setProperty('--ts',ts.toFixed(3))}
  H.dataset.fit=k.style.getPropertyValue('--ts')+(over()?' over':'')}
fit();draw();if(D.fonts&&D.fonts.ready)D.fonts.ready.then(()=>{fit();draw()});
let W=innerWidth,tm;addEventListener('resize',()=>{if(innerWidth!==W){W=innerWidth;clearTimeout(tm);tm=setTimeout(()=>{fit();draw()},200)}});
if(!shot){const url=l=>'?'+new URLSearchParams([...[...Q].filter(([a])=>a!=='l'),['l',l]]).toString().replace(/=(&|$)/g,'$1'),
  b=D.createElement('button'),p=D.createElement('div');b.type='button';b.className='lgb';b.setAttribute('aria-haspopup','dialog');b.innerHTML=ic('site')+'<span>'+T.n+'</span>';
  p.className='lgp';p.setAttribute('role','dialog');p.setAttribute('aria-modal','true');p.setAttribute('aria-label','Language');p.hidden=true;
  p.innerHTML='<div class="lgl">'+ic('site')+all.map(l=>`<a href="${url(l)}" lang="${l}" dir="${TX[l].dir}"${l===lang?' aria-current="true"':''}>${TX[l].n}</a>`).join('')+'</div>';
  const show=on=>{p.hidden=!on;b.setAttribute('aria-expanded',on);if(on){const c=p.querySelector('[aria-current]');c&&c.focus({preventScroll:true})}else b.focus({preventScroll:true})};
  b.onclick=()=>show(p.hidden);p.onclick=e=>{const a=e.target.closest('a');if(a)mem.set('lang',a.lang);else if(e.target===p&&chosen)show(false)};
  addEventListener('keydown',e=>{if(e.key==='Escape'&&!p.hidden&&chosen)show(false)});k.append(b,p);if(!chosen)show(true)}
})();
