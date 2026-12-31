{
document.documentElement.dataset.ran=1;
const $=i=>document.getElementById(i);
const FILES=(()=>{try{return JSON.parse(document.documentElement.dataset.files||'{}')}catch{return{}}})(),at=p=>FILES[p]||p;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const mem={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}},del(k){try{localStorage.removeItem(k)}catch{}}};
const LANGS=['ar','en','fr','de','es','pt','it','nl','sv','uk','ru','el','ro','bg','mk','sr','bs','hr','sq','lt','ca','hu','cs','da','pl','no','fi','sk','sw','am','hi','bn','ta','te','ml','ne','zh','tl','vi','th','ja','ko','ka','ha','rw','yo','om','so','rn','ln','ak'];
const HIDDEN=new Set(['ha','rw','yo','om','so','rn','ln','ak']);
const GL={zh:'zh-CN'},YL={zh:'zh-CN',tl:'fil'},CL={zh:'zh-Hans',tl:'fil'};
const SIGNS_FIRST=new Set(['gb','de','at','ch','fr','be','be-nl','nl','se']);
const order=id=>RINGS?[...ROAD[clan(id)],'enter','after']:id==='in'||id==='np'?['god','signs','why','islam','muhammad','free','jesus','enter','after']:SIGNS_FIRST.has(id)?['signs','why','god','islam','jesus','muhammad','free','enter','after']:['why','god','jesus','islam','muhammad','signs','free','enter','after'];
const QURAN={ar:'القرآن الكريم',fr:'Coran',de:'Koran',es:'Corán',pt:'Alcorão',it:'Corano',nl:'Koran',sv:'Koranen',sw:'Qur’ani',uk:'Коран',ru:'Коран',el:'Κοράνι',ro:'Coran',bg:'Коран',mk:'Куран',sr:"Кур'ан",bs:'Kur’an',hr:'Kuran',sq:'Kurani',lt:'Koranas',ca:'Alcorà',hu:'Korán',cs:'Korán',da:'Koranen',pl:'Koran',no:'Koranen',fi:'Koraani',sk:'Korán',am:'ቁርኣን',hi:'क़ुरआन',ne:'कुरआन',bn:'কুরআন',ta:'குர்ஆன்',te:'ఖుర్ఆన్',ml:'ഖുർആൻ',zh:'《古兰经》',tl:'Qur’an',vi:'Qur’an',th:'อัลกุรอาน',ja:'クルアーン',ko:'꾸란',ka:'ყურანი',ha:'Alƙur’ani',rw:'Qur’an',yo:'Kùráánì',om:'Qur’aana',so:'Qur’aanka',rn:'Qor’ani',ln:'Kurani',ak:'Qur’aan'};
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const rd=$('reader'),M=+document.documentElement.dataset.m||3,SK='live'in document.documentElement.dataset?'ok':'sc';
const STARS=M===3&&typeof stars==='object',DEMO=STARS&&SK==='sc'?parseInt(new URLSearchParams(location.search).get('stars')):NaN;
const RINGS=true;
const TOP=RINGS&&M===3;if(TOP)$('top').classList.add('rsky');
function room(){if(!TOP)return;const h=$('q1');h.classList.remove('two');h.classList.toggle('two',h.getBoundingClientRect().height>parseFloat(getComputedStyle(h).lineHeight)*1.600);
  $('top').style.setProperty('--hd',document.querySelector('.heroText').offsetHeight+'px')}
const KIN={north:'gb de at ch fr be be-nl nl lu se cz dk no fi uy au nz',mary:'ie es pt it pl ua ru gr ro md bg mk rs me ba hr lt ad hu sk br mx ar bo cl co cr cu do ec sv gt hn ni pa py pe ve jm tt gy ht ph ge',us:'us ca',east:'in np',han:'cn jp kr kp th vn',africa:'al'};
const ROAD={north:['signs','why','god','islam','jesus','muhammad','free'],mary:['jesus','god','muhammad','islam','why','signs','free'],africa:['god','jesus','muhammad','islam','why','signs','free'],
  us:['why','god','jesus','islam','muhammad','signs','free'],east:['god','signs','why','islam','muhammad','free','jesus'],han:['signs','why','god','islam','muhammad','free','jesus']};
const PARTS={north:['read','book','listen','talk','fatwa','tell'],mary:['listen','read','book','talk','fatwa','tell'],east:['read','book','listen','talk','fatwa','tell']};
PARTS.africa=PARTS.mary;PARTS.us=PARTS.north;PARTS.han=PARTS.east;
const clan=id=>Object.keys(KIN).find(k=>KIN[k].split(' ').includes(id))||(africa.has(id.slice(0,2))?'africa':'us');
let C,L,U,S,cur,lang,doc,T,UI,SU,chap=null,pushed=0,after=null,turn=0,total=null,ready=false,step='ask',shared=[],api=false,seen;
const cache={},own={};
const east=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]),num=n=>lang==='ar'?east(n):String(n),two=n=>num(String(n).padStart(2,'0'));
const link=(u,t)=>{const a=el('a','',t);a.href=u;a.target='_blank';a.rel='noopener noreferrer';return a};
const hold=ms=>new Promise(f=>setTimeout(f,ms));
async function take(p){for(let n=0;;n++)try{const r=await fetch(n>1?p+'?now':p);if(r.ok)return await r.json();throw r}catch(e){if(n>1)throw e;await hold(n?2000:700)}}
const going={},get=p=>going[p]||=take(at(p)).catch(e=>{delete going[p];throw e});
const learn=l=>L[l].brand?null:get('/words/'+l+'.json').then(w=>{if(L[l].brand)return;Object.assign(L[l],w.core);U[l]=w.ui2;S.ui[l]=w.ui;for(const s of S.s){const[t,q]=w.s[s.id]||[];(s.story||={})[l]=t;(s.quote||={})[l]=q}});
const dressed=()=>!!getComputedStyle(document.documentElement).getPropertyValue('--pad');
const icon=n=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg'),u=document.createElementNS('http://www.w3.org/2000/svg','use');s.setAttribute('class','ic');s.setAttribute('aria-hidden','true');u.setAttribute('href','#'+n);s.append(u);return s};
const paras=(box,text)=>{for(const s of text.split(/\n+/)){const t=s.trim();if(t)box.append(el('p','',t))}return box};
const numbered=s=>/^(?:\d+\.|[०-९]+\))\s/.test(s);
const starred=(e,s)=>{if(!UI.st)e.append(s);else s.split('*').forEach((x,i)=>{if(i)e.append(el('span','ast','*'));e.append(x)});return e};
const named=(e,s)=>{e.replaceChildren();s.split('ﷺ').forEach((x,i)=>{if(i)e.append(el('span','pb','ﷺ'));e.append(x)});return e};
const brazil=o=>JSON.parse(JSON.stringify(o).replace(/Islão/g,'Islã').replace(/Partilh/g,'Compartilh').replace(/partilh/g,'compartilh').replace(/disseram-nos/g,'nos disseram')
  .replace('Porque jejuam os muçulmanos no Ramadão?','Por que os muçulmanos jejuam no Ramadã?').replace('Porque peregrinam os muçulmanos a Meca?','Por que os muçulmanos peregrinam a Meca?'));

const NOQE={ru:'en',el:'en',ro:'en',bg:'en',ca:'es',hu:'en',cs:'en',no:'en',fi:'en',sk:'en'},site=()=>'https://quranenc.com/'+(NOQE[lang]||lang)+'/browse/';
const ayat=s=>/-/.test(s)?s:east(s);
const colon=()=>UI.cl||': ';
const where=it=>lang==='ar'?`${QURAN.ar} · ${it.sn}: ${ayat(it.ref.split(':')[1])}`:`${QURAN[lang]||'Qur’an'} ${it.ref}`;
function words(w,it){const ar=el('p','ar'),many=it.ay.length>1;let n=0;ar.lang='ar';ar.dir='rtl';
  for(const a of it.ay){ar.append(a.ar+'\u00A0',el('span','ayn','\u06DD'+east(a.n)),' ');n+=a.ar.length}
  if(n>300)w.classList.add('long');w.append(ar);if(lang==='ar')return[];
  const t=el('div','tr');t.dir='auto';for(const a of it.ay){const p=el('p');if(many&&!numbered(a.t))p.append(el('span','n',String(a.n)));t.append(starred(p,a.t))}w.append(t);
  const f=it.ay.filter(a=>a.fn);if(f.length&&!doc.fold){const b=el('div','fn');b.dir='auto';for(const a of f)paras(b,a.fn);w.append(b)}return f}
const told=it=>el('bdi','',[it.att,it.gr].filter(Boolean).join(' · '));
function fold(label,body,by,url){const d=el('details','more'),b=el('div','body'),c=el('p','cite');b.dir='auto';d.append(el('summary','',label),b);body(b);c.append(link(url,by));b.append(c);return d}
function slip(o,it){if(!UI.sl||cur.quiet)return;const n=it.ref||'HadeethEnc '+it.id,a=el('a','sl',UI.sl);a.href=`mailto:${POST}?subject=`+encodeURIComponent(`${UI.sl} · ${n} · ${lang}`);a.setAttribute('aria-label',`${UI.sl} ${n}`);o.append(' ',a)}
function verse(it){const w=el('article','it q'),c=el('p','cite'),many=it.ay.length>1,f=words(w,it),by=it.e?doc.by.e:doc.by,mine=it.own?doc.by.oq:doc.by.own&&doc.by.q;
  if(mine){const o=el('span','own',mine);slip(o,it);c.append(el('span','',where(it)),o)}else c.append(el('span','',where(it)),link(site()+by.qk+'/'+it.s,'QuranEnc.com'));w.append(c);
  if(doc.fold&&f.length)w.append(fold(UI.fn,b=>{for(const a of f)paras(b,a.fn);if(UI.st)b.append(el('p','st',UI.st))},by.q,site()+by.qk+'/'+it.s));
  if(it.ay.some(a=>a.x))w.append(fold(UI.taf,b=>{for(const a of it.ay)if(a.x){const p=el('p');if(many&&!numbered(a.x))p.append(el('span','n',num(a.n)));p.append(a.x);b.append(p)}},doc.by.t,site()+doc.by.tk+'/'+it.s));
  return w}
function hadith(it){const w=el('article','it h'),t=paras(el('div','ht'),it.t),c=el('p','cite'),u=`https://hadeethenc.com/${it.own?'ar':lang}/browse/hadith/${it.id}`;t.dir='auto';
  if(it.own){const o=el('span','own'),a=link(u,doc.by.ho[1]);a.hreflang='ar';o.append(doc.by.ho[0],a,doc.by.ho[2]);slip(o,it);c.append(told(it),o)}else c.append(told(it),link(u,'HadeethEnc.com'));
  w.append(t,c);if(it.x)w.append(fold(UI.exp,b=>paras(b,it.x),'HadeethEnc.com',u));return w}
const item=it=>{const n=it.k==='q'?verse(it):hadith(it);n.classList.add('rv');return n};
const BOOK=true;
const from=by=>{const k=el('span','',SU.src+colon());k.append(by);return k};
function book(){const b=UI.bk,w=el('aside','it bk rv'),a=link(b.u,''),t=el('span','',b.t),c=el('p','cite'),by=el('span','',b.s||'Bayan Al-Islam · byenah.com');
  t.lang=b.l||lang;t.dir='auto';a.className='go';a.append(t,icon('i-out'));by.dir='ltr';c.append(from(by));w.append(el('p','auH',b.h),a,c);return w}
function film(){const f=UI.fm,w=el('aside','it bk rv'),a=link(f.u,''),c=el('p','cite'),by=el('span','','IslamHouse.com');a.className='go';by.dir='ltr';
  a.append(el('span','',f.t),icon('i-out'));c.append(from(by));w.append(el('p','auH',f.h),a,c);return w}
const quranAt=()=>cur.ed&&cur.lang===lang&&UI.rq.e?.[cur.ed]||UI.rq.u;
const mega=n=>{const o={style:'unit',unit:'megabyte',maximumFractionDigits:0};try{return n.toLocaleString(lang==='ar'?'ar-EG':lang,o)}catch{return Math.round(n)+' MB'}};
function whole(){const q=UI.rq,w=el('aside','it bk rv'),a=link(quranAt(),''),c=el('p','cite');a.className='go';a.append(el('span','',T.rd),icon('i-out'));
  c.append(el('bdi','',q.o||doc.by.q||doc.by.t));if(q.p){const k=el('span');k.append(link(q.p[0],'PDF'),' ('+mega(q.p[1])+(q.n?' · '+q.n:'')+')');c.append(k)}w.append(a,c);return w}
function guide(){const g=UI.gd,w=el('aside','it bk rv'),a=link(g.u,''),t=named(el('span'),g.t),c=el('p','cite');t.lang=g.l||lang;t.dir='auto';a.className='go';a.append(t,icon('i-out'));
  c.append(from(el('bdi','',[g.b,g.s].filter(Boolean).join(' · '))));if(g.p)c.append(link(g.p,'PDF'));w.append(el('p','auH',g.h),a,c);return w}
const BEFORE=true;
const bfOn=()=>BEFORE&&!cur.quiet&&!!UI.bf&&!!doc.bf?.length,bfKey=it=>it.k+(it.ref||it.id),bfHas=it=>doc.bf.some(b=>bfKey(b)===bfKey(it));
function before(){const w=el('div','bf'),h=el('h3','bfH rv',UI.bf.h);let g=-1;w.append(h);
  for(const it of doc.bf){if(it.g!==g){g=it.g;w.append(el('h4','bfQ rv',UI.bf.q[g]))}w.append(item(it))}return w}
const SCI=true;
const SREF=[[['Met Office · Low level clouds: Cumulonimbus clouds','https://weather.metoffice.gov.uk/learn-about/weather/types-of-weather/clouds/low-level-clouds']],
  [['Goff, Hill, Ferrer · Dairy Science and Technology eBook','https://books.lib.uoguelph.ca/dairyscienceandtechnologyebook/chapter/milk-biosynthesis/']],
  [['NASA · Moon Facts','https://science.nasa.gov/moon/facts/'],['NASA · Sun: Facts','https://science.nasa.gov/sun/facts/']],
  [['NASA · Moonlight','https://science.nasa.gov/moon/moonlight/']],
  [['USGS · Groundwater Storage and the Water Cycle','https://www.usgs.gov/water-science-school/science/groundwater-storage-and-water-cycle'],['USGS · Springs and the Water Cycle','https://www.usgs.gov/water-science-school/science/springs-and-water-cycle']]];
const sciOn=()=>SCI&&doc?.sci?.items?.length===SREF.length;
const WOMEN=M===3;
function note(k){const w=el('aside','it sn rv'),t=el('p','snT',lang==='ar'?east(doc.sci.s[k]):doc.sci.s[k]),c=el('p','cite'),en=lang==='en',g=GL[lang]||lang;c.append(SU.src+colon());
  for(const[n,u]of SREF[k]){const a=link(en?u:'https://translate.google.com/translate?sl=en&tl='+g+'&hl='+g+'&u='+encodeURIComponent(u),n);a.dir='ltr';a.lang='en';c.append(a)}
  w.append(el('p','auH',doc.sci.l),t,c);if(!en&&doc.sci.g)w.append(el('p','note gtn',doc.sci.g));return w}
function episode(w){const b=el('aside','it epv rv'),t=el('p','ept',w.t),c=el('p','cite'),by=el('span','',w.by);t.lang=by.lang='ar';t.dir='rtl';
  c.append(SU.src+colon(),by);b.append(el('p','auH',w.h[lang]||w.h.en),t,video(w.u),c);return b}
const speechName=l=>{try{return new Intl.DisplayNames([lang],{type:'language'}).of(l)}catch{return l}};
function about(a){const b=el('div','about rv'),c=el('p','cite');b.append(el('h2','',num(a[0])),el('p','',num(a[1])));if(!a[2])return b;
  for(const[n,u,l]of a[2]){const x=link(u,n),k=el('span','',c.firstChild?'':(a[2].length>1?UI.src:SU.src)+colon());x.dir='auto';k.append(x);if(l){x.hreflang=l;k.append(' ('+speechName(l)+')')}c.append(k)}b.append(c);return b}

const ENTRY=true,snd=new Audio(),ahead=new Audio();ahead.preload='auto';snd.crossOrigin='anonymous';
let H=null,hr=null,hv=0,hon=false,hend=false,hui=null,cui=null,armed=false,off=false,asking=false,idle=0,cardIn=true,cardEye=null;
const unit=v=>{const u=hr.u;let i=u.length-1;while(i>0&&u[i]>v)i--;return[u[i],(u[i+1]??H.b+1)-1,i]};
const bounds=v=>{const i=unit(v)[2];return[hr.t[i]/1e3,hr.e[i]/1e3]};
const sound=v=>hr.x?hr.x+'#t='+bounds(v)[0]:`/audio/${H.s}/${hr.id}/${String(unit(v)[0]).padStart(3,'0')}.m4a`;
const held=v=>hr.x?snd.src.startsWith(hr.x+'#'):snd.src.endsWith(sound(v));
const along=()=>{if(!hr?.x)return[snd.currentTime,snd.duration||0];const[a,b]=bounds(hv);return[held(hv)&&snd.readyState?Math.max(0,snd.currentTime-a):0,b-a]};
let endT=0;const FAR='https://www.mp3quran.net/';
const voice=r=>lang==='ar'?r.n.ar:r.n[lang]||r.n.en;
function hearState(){if(!H||!UI?.au)return;const[,b,i]=unit(hv),on=!snd.paused,[p,len]=along(),mid=p>.05&&(hr.x?!hend&&p<len:!snd.ended)&&held(hv),more=hend&&b<H.b||mid;
  if(hui){hui.go.classList.toggle('on',on);hui.go.classList.toggle('wait',on&&snd.readyState<3);hui.goT.textContent=on?UI.au.stop:more?UI.au.go:UI.au.play;hui.prev.disabled=!i;hui.next.disabled=i===hr.u.length-1}
  if(cui){const w=cui.w;if(on)w.classList.remove('min');w.classList.toggle('on',on);w.classList.toggle('wait',on&&snd.readyState<3);w.classList.toggle('ask',!on&&(armed||more));
    cui.a.textContent=!on&&more?UI.au.go:UI.au.h;cui.b.textContent=voice(hr);cui.go.setAttribute('aria-label',on?UI.au.stop:more?UI.au.go:UI.au.play);
    clearTimeout(idle);if(!on&&!armed&&!w.classList.contains('min'))idle=setTimeout(()=>w.classList.add('min'),14000)}}
function hearCard(){if(!('mediaSession'in navigator)||!window.MediaMetadata)return;const[a,b]=unit(hv);
  navigator.mediaSession.metadata=new MediaMetadata({title:where({...doc.listen,ref:H.s+':'+(a===b?a:a+'-'+b)}),artist:voice(hr),album:T.brand})}
function hearText(){if(hui){const[a,b,i]=unit(hv),v=verse({...doc.listen,ref:H.s+':'+(a===b?a:a+'-'+b),ay:doc.listen.ay.filter(x=>x.n>=a&&x.n<=b)});if(hr.x)v.querySelector('.cite').append(link(FAR,'mp3quran.net'));
    hui.box.classList.toggle('long',v.classList.contains('long'));hui.text.replaceChildren(...v.childNodes);hui.who.textContent=voice(hr);
    hui.seg.replaceChildren(...hr.u.map((x,k)=>el('i',k<i?'done':k===i?'now':'')));hui.now=hui.seg.children[i]}hearState()}
function hearPlay(){stopClip();const u=sound(hv),n=hr.u[unit(hv)[2]+1];if(snd.error)snd.removeAttribute('src');
  if(hr.x){const[a,b]=bounds(hv);if(!held(hv)||!snd.readyState)snd.src=u;else if(snd.currentTime<a-.5||snd.currentTime>=b)snd.currentTime=a}else if(!held(hv))snd.src=u;
  hend=false;hearCard();snd.play().catch(()=>{});if(n&&!hr.x){ahead.src=sound(n);ahead.load()}}
function verseEnd(){if(!hr?.x||snd.paused||snd.seeking||!held(hv))return;const[a,b]=bounds(hv),i=unit(hv)[2],t=snd.currentTime;clearTimeout(endT);
  if(t<a-1.5){snd.currentTime=a;return}
  if(t<b){if(b-t<.6)endT=setTimeout(verseEnd,(b-t)*1e3);return}
  if(hon&&i<hr.u.length-1){hv=hr.u[i+1];const[n]=bounds(hv);if(n-t>2)snd.currentTime=n-1;hearText();hearCard()}else{hend=true;snd.pause();hearState()}}
function begin(){const u=sound(hv);if(snd.error)snd.removeAttribute('src');if(!held(hv))snd.src=u;hend=false;hearCard();snd.play().then(()=>{armed=false;hearState()},e=>{armed=e?.name==='NotAllowedError';hearState()})}
const wake=e=>{if(!cui&&asking){snd.load();return}
  if(armed&&!e.target.closest?.('.chip,.play,.vx')){armed=false;begin()}};
if(ENTRY){for(const k of['click','keydown','touchend'])addEventListener(k,wake,true);addEventListener('pageshow',()=>hearState())}
function hearPress(){if(!snd.paused){snd.pause();return}
  if(hend){const i=unit(hv)[2];if(i<hr.u.length-1){hon=true;hv=hr.u[i+1]}else{hon=false;hv=H.a}hend=false;hearText()}hearPlay()}
function hearMove(d){const i=unit(hv)[2]+d,was=!snd.paused;if(i<0||i>=hr.u.length)return;snd.pause();if(!hr.x||!snd.readyState){snd.removeAttribute('src');snd.load()}hv=hr.u[i];hend=false;hearText();if(was)hearPlay()}
function whos(){$('dWhoH').textContent=UI.au.pick;$('whos').replaceChildren(...H.r.map(r=>{const b=el('button','',voice(r));b.type='button';if(lang!=='ar'){const a=el('small','',r.n.ar);a.lang='ar';b.append(a)}if(r.x){const w=el('span','far'),a=el('small','','mp3quran.net');a.dir='ltr';w.append(...b.querySelectorAll('small'),a);b.append(w)}
  if(r===hr)b.setAttribute('aria-current','true');b.onclick=()=>{$('dWho').close();snd.pause();snd.removeAttribute('src');snd.load();hr=r;hv=unit(hv)[0];hend=false;hearText();hearPlay()};return b}))}
function hear(){const w=el('article','it q au rv'),bar=el('div','auBar'),go=el('button','auGo solid'),goI=el('i'),goT=el('span'),who=el('button','auWho'),whoN=el('b'),prev=el('button','x'),next=el('button','x'),seg=el('div','auSeg'),text=el('div');
  go.type=who.type=prev.type=next.type='button';goI.append(icon('i-play'),icon('i-pause'));go.append(goI,goT);who.append(el('small','',UI.au.who),whoN);who.setAttribute('aria-haspopup','dialog');
  prev.append(icon('i-back'));next.append(icon('i-go'));prev.setAttribute('aria-label',UI.au.prev);next.setAttribute('aria-label',UI.au.next);seg.setAttribute('aria-hidden','true');
  bar.append(go,prev,next);w.append(el('p','auH',UI.au.h),who,bar,seg,text);
  go.onclick=hearPress;prev.onclick=()=>hearMove(-1);next.onclick=()=>hearMove(1);who.onclick=()=>{whos();$('dWho').showModal()};
  hui={box:w,go,goT,who:whoN,text,seg,prev,next};hearText();
  cardEye?.disconnect();cardIn=true;if(cui&&'IntersectionObserver'in window){cardEye=new IntersectionObserver(es=>{const e=es[es.length-1];cardIn=e.isIntersecting;home()},{root:$('rdS')});cardEye.observe(w)}return w}
snd.onended=()=>{const i=unit(hv)[2];if(hon&&i<hr.u.length-1){hv=hr.u[i+1];hearText();hearPlay()}else{hend=true;hearState()}};
snd.onplay=snd.onpause=snd.onwaiting=snd.onplaying=snd.oncanplay=()=>hearState();
snd.onerror=()=>{if(snd.getAttribute('src')){snd.pause();hearState()}};
if('mediaSession'in navigator)for(const[k,f]of[['play',()=>last===vox&&vx?vox.paused&&voxPress(vx):snd.paused&&hearPress()],['pause',()=>last.pause()],['previoustrack',()=>last===snd&&hearMove(-1)],['nexttrack',()=>last===snd&&hearMove(1)]])try{navigator.mediaSession.setActionHandler(k,()=>{if(hui||cui)f()})}catch{}
snd.ontimeupdate=()=>{verseEnd();const[t,len]=along(),p=len?Math.min(1,t/len).toFixed(3):0;hui?.now?.style.setProperty('--p',p);cui?.w.style.setProperty('--cp',p)};
const vox=new Audio();vox.preload='none';let vx=null,last=snd;
function voiced(w,it){const d=H?.v?.[it.ref],l=lang;if(!d||!UI?.au)return w;const n0=it.ay[0].n,at=(f,n,x)=>`/audio/v/${f}/${String(it.s).padStart(3,'0')}${String(n).padStart(3,'0')}.${x}`,
    L=[[at('ar',n0,'m4a'),d.ar,'s1'],...(l!=='ar'&&d[l]||[]).map((t,k)=>[at(l,n0+k,'mp3'),t,'s2'])],
    box=el('div','vxB'),b=el('button','vx'),i=el('i'),t=el('span'),c=el('p','cite'),m={it,w,b,t,L,k:0,end:false,all:L.reduce((n,x)=>n+x[1],0)};
  b.type='button';i.append(icon('i-play'),icon('i-pause'));b.append(i,t);c.append(el('span','',voice(H.r[0])));if(L[1])c.append(el('span','',H.vb[l]));
  box.append(b,c);w.classList.add('vd');w.querySelector('.ar').after(box);b.onclick=()=>voxPress(m);voxState(m);return w}
function voxState(m=vx){if(!m)return;const mine=m===vx,on=mine&&!vox.paused,mid=mine&&!on&&!m.end&&(m.k>0||vox.currentTime>.05);
  m.b.classList.toggle('on',on);m.b.classList.toggle('wait',on&&vox.readyState<3);m.t.textContent=on?UI.au.stop:mid?UI.au.go:UI.au.play;
  for(const c of['s1','s2'])m.w.classList.toggle(c,on&&m.L[m.k][2]===c);if(!mine||m.end)m.b.style.removeProperty('--vp')}
function voxSet(){const n=vx.L[vx.k+1];vox.src=vx.L[vx.k][0];if(n){ahead.src=n[0];ahead.load()}
  if('mediaSession'in navigator&&window.MediaMetadata)navigator.mediaSession.metadata=new MediaMetadata({title:where(vx.it),artist:vx.k?H.vb[lang]:voice(H.r[0]),album:T.brand})}
function voxPress(m){if(m===vx&&!vox.paused){vox.pause();return}
  armed=false;snd.pause();stopClip();hearState();const o=vx;
  if(m!==vx||m.end||vox.error){if(m!==vx||m.end)m.k=0;vx=m;m.end=false;voxSet();if(o!==m)voxState(o)}
  vox.play().catch(()=>{})}
const voxOff=()=>{if(!vox.paused)vox.pause()};
vox.onended=()=>{if(!vx)return;if(vx.k<vx.L.length-1){vx.k++;voxSet();vox.play().catch(()=>{})}else{vx.end=true;vx.k=0;voxState()}};
vox.onplay=()=>{last=vox;voxState()};vox.onpause=vox.onwaiting=vox.onplaying=vox.oncanplay=()=>voxState();snd.addEventListener('play',()=>{last=snd;voxOff()});
vox.onerror=()=>{if(vox.getAttribute('src')){vox.pause();voxState()}};
vox.ontimeupdate=()=>{if(!vx||vx.end)return;let t=vox.currentTime;for(let i=0;i<vx.k;i++)t+=vx.L[i][1];vx.b.style.setProperty('--vp',Math.min(1,t/vx.all).toFixed(3))};
function chip(){const w=el('div','chip'),go=el('button','cGo'),tx=el('button','cTx'),a=el('b'),b=el('span'),x=el('button','cX');
  go.type=tx.type=x.type='button';go.append(icon('i-play'),icon('i-pause'));tx.append(a,b);x.append(icon('i-x'));x.setAttribute('aria-label',UI.sp[0]);w.append(go,tx,x);
  go.onclick=()=>{armed=off=false;mem.del('hush');w.classList.remove('min');hearPress()};
  tx.onclick=()=>{if(!$('dLang').open&&doc?.listen&&chapters().some(c=>c.id==='jesus'))show('jesus',!rd.open)};
  x.onclick=()=>{armed=false;off=true;snd.pause();mem.set('hush','1');w.classList.add('min');hearState()};
  cui={w,go,a,b};document.body.append(w)}
function home(){if(!cui)return;const d=$('dLang'),w=cui.w,to=d.open?d:rd.open?rd:document.body,was=w.classList.contains('dock');if(w.parentNode!==to)to.append(w);w.classList.toggle('dock',to===d);
  w.hidden=to===rd&&!!hui&&cardIn;
  if(was&&to!==d&&!off){w.classList.remove('min');hearState()}}
const openRd=()=>{voxOff();if(!rd.open)rd.showModal();home()};
const title=id=>id==='islam'?T.isH:id==='enter'?T.shH:id==='sci'?doc.sci.h:UI.ch[id];
const chapters=()=>{const by=Object.fromEntries(doc.ch.map(c=>[c.id,c]));return order(cur.id).flatMap(id=>id==='signs'&&sciOn()?[by[id],{id:'sci',items:doc.sci.items}]:id==='free'&&WOMEN&&!cur.quiet?[by.women,by[id]]:[by[id]]).filter(c=>c&&c.items.length)};
const hash=id=>'#'+cur.id+(id?'/'+id:''),TALES='stories';
const FEASTS={ramadan:['2027-02-01 2027-03-10','2028-01-21 2028-02-27','2029-01-09 2029-02-15','2029-12-29 2030-02-05','2030-12-19 2031-01-25','2031-12-09 2032-01-15','2032-11-27 2033-01-04','2033-11-16 2033-12-24','2034-11-05 2034-12-13','2035-10-25 2035-12-02','2036-10-14 2036-11-20'],
  hajj:['2027-05-04 2027-05-20','2028-04-23 2028-05-09','2029-04-12 2029-04-28','2030-04-01 2030-04-17','2031-03-21 2031-04-06','2032-03-10 2032-03-26','2033-02-28 2033-03-16','2034-02-17 2034-03-05','2035-02-07 2035-02-23','2036-01-27 2036-02-12']};
const feast=id=>Object.hasOwn(FEASTS,id)&&doc.ch.find(c=>c.id===id)||null;
const DAY=(/^20\d\d-\d\d-\d\d$/.exec(new URLSearchParams(location.search).get('day')||'')||[''])[0];
const today=()=>{if(DAY)return DAY;const d=new Date();return[d.getFullYear(),d.getMonth()+1,d.getDate()].map(n=>String(n).padStart(2,'0')).join('-')};
const SEASONS=true;
const WORLD=true;
const QUIZ=true;
const VISIT=true,visitAt=()=>(lang==='en'?'/visit':'/visit-'+lang)+'#'+cur.id;
const SIGN=true,signs=()=>SIGN&&UI?.sg&&!cur.quiet?[UI.sg]:[];
const season=()=>{if(!SEASONS&&!DAY)return null;const t=today();return feast(Object.keys(FEASTS).find(id=>FEASTS[id].some(x=>x.slice(0,10)<=t&&t<=x.slice(11))))};

const svgNS='http://www.w3.org/2000/svg',gcd=(a,b)=>b?gcd(b,a%b):a,drawn={};
function orn([n,ks,fill]){const key=n+'/'+ks+'/'+fill,R=47.400,pt=i=>{const a=2*Math.PI*i/n-Math.PI/2;return(50+R*Math.cos(a)).toFixed(2)+' '+(50+R*Math.sin(a)).toFixed(2)};
  if(!drawn[key]){let x='<circle cx="50" cy="50" r="49.400" class="ob"/>';
    ks.forEach((k,j)=>{let d='';const c=gcd(n,k);for(let q=0;q<c;q++){d+='M'+pt(q);for(let i=1;i<n/c;i++)d+='L'+pt(q+i*k);d+='Z'}
      if(j<fill)x+='<path d="'+d+'" class="of"/>';x+='<path d="'+d+'" class="ol ol'+j+'"/>'});
    drawn[key]=x+'<circle cx="50" cy="50" r="49.400" class="oo"/><circle cx="50" cy="50" r="47.500" class="oo2"/>'}
  const s=document.createElementNS(svgNS,'svg');s.setAttribute('viewBox','0 0 100 100');s.setAttribute('class','orn');s.setAttribute('aria-hidden','true');s.innerHTML=drawn[key];return s}
const GEO={nordic:[12,[3,4,5],2],central:[12,[3,4,5],2],gzhel:[12,[3,4,5],2],kopos:[12,[3,4,5],2],puszta:[12,[3,4,5],2],skaly:[12,[3,4,5],2],klint:[12,[3,4,5],2],fjord:[12,[3,4,5],2],jarvi:[12,[3,4,5],2],tatry:[12,[3,4,5],2],kavkas:[16,[4,7],1],med:[16,[4,7],1],elia:[16,[4,7],1],jadran:[16,[4,7],1],pirineu:[16,[4,7],1],latin:[16,[4,7],1],jali:[12,[3,5,2],1],dhaka:[12,[3,5,2],1]},GEO0=[16,[4,6,2],2];
function ring(G,cls,text,o){const a=o.u?link(o.u,''):el('a'),t=el('span','rt');a.className='ring rv'+cls;if(!o.u)a.href=o.h;if(o.ch)a.dataset.ch=o.ch;
  if(o.no)t.append(el('small','rn',o.no),' ');t.append(named(el('b'),text));const mark=()=>{const i=icon(o.ic==='dn'?'i-go':o.ic);i.classList.add({dn:'dn','i-go':'fw'}[o.ic]||o.ic.slice(2));return i};
  if(o.sub)t.append(' ',el('span','rs',o.sub));if(o.ic)t.append(mark());
  a.append(orn(G),t);return a}
const doors=seq=>({find:()=>finding()&&[UI.fd,{h:hash(FINDS),ch:FINDS,ic:'i-find'}],quiz:()=>QUIZ&&UI.qz&&!cur.quiet&&[UI.qz,{h:lang==='en'?'/quiz':'/quiz-'+lang,ic:'i-go'}],listen:()=>H&&doc.listen&&UI.au&&seq.some(c=>c.id==='jesus')&&[UI.au.h,{h:hash('jesus'),ch:'jesus',ic:'i-play'}],
    read:()=>[T.rd,{u:$('rd').href,ic:'i-out'}],book:()=>BOOK&&UI.bk&&[UI.bk.h,{u:UI.bk.u,ic:'i-out'}],film:()=>UI.fm&&[UI.fm.h,{u:UI.fm.u,ic:'i-out'}],sign:()=>signs().map(v=>[v[1],{h:hash(v[0]),ch:v[0],ic:'i-play'}])[0],talk:()=>[T.hpH,{h:'#help',ic:'dn'}],near:()=>near()&&[UI.nr.h,{h:'#nr',ic:'dn'}],visit:()=>VISIT&&UI.vm&&near()&&[UI.vm,{h:visitAt(),ic:'i-go'}],fatwa:()=>[T.fwH,{h:'#fwH',ic:'dn'}],tell:()=>!cur.quiet&&[SU.shH,{h:'#tell',ic:'dn'}],keep:()=>keeping()&&[UI.kp.t,{h:hash(KEEPS),ch:KEEPS,ic:'i-keep'}]});
function rings(){const box=TOP?$('rtop'):$('cards'),G=GEO[document.documentElement.dataset.f]||GEO0,g=G[0]===12?[12,[3,5],1]:[8,[2,3],2],seq=chapters(),A=el('div','rg r1'),B=el('div','rg r2'),more=el('p','rl'),src=el('a','',UI.src);
  const thr=document.createElementNS(svgNS,'svg');thr.setAttribute('class','thr');thr.setAttribute('aria-hidden','true');thr.append(document.createElementNS(svgNS,'path'));
  const P=doors(seq);
  const put=(host,list)=>{list.forEach((a,i)=>{a.style.setProperty('--ro',i+1);a.style.setProperty('--co',i%2+1);host.append(a)});host.classList.toggle('ev',list.length%2===0)};
  const now=season();
  put(A,[ring(G,' first',UI.how,{h:'/how?l='+lang+'#'+cur.id,ic:'i-go'}),...(now?[ring(G,' first',title(now.id),{h:hash(now.id),ch:now.id,ic:'i-go'})]:[]),...seq.map((c,i)=>ring(G,'',title(c.id),{h:hash(c.id),ch:c.id,no:two(i+1)}))]);A.prepend(thr);
  const by=sets(),tale=ring(g,' s',UI.tale,{h:hash(TALES),ch:TALES,ic:'i-go'}),Z=el('div','rg r2 r3'),one=WORLD&&UI.wm&&!cur.quiet?[ring(g,' s',UI.wm[0],{h:(lang==='en'?'/world':'/world-'+lang)+'#'+cur.id.slice(0,2),ic:'i-go',sub:UI.wm[1]})]:[];if(by.length)put(Z,[tale,...by.map(([id,k,,,sub])=>ring(g,' s',k,{h:hash(id),ch:id,ic:'i-play',sub})),...one]);Z.style.setProperty('--k',Z.childElementCount);
  put(B,[...(by.length?[]:[tale]),...['find','quiz',...PARTS[clan(cur.id)],'keep'].flatMap(k=>k==='talk'?[k,'near','visit']:k==='book'?[k,'film','sign']:[k]).map(k=>P[k]()).filter(Boolean).map(([t,o])=>ring(g,' s',t,o)),...(UI.tc&&!cur.quiet?[ring(g,' s',UI.tc.h,{h:'#tc',ic:'dn'})]:[])]);
  const dv=el('div','rdv'),dv2=el('div','rdv');dv.append(icon('i-star'));dv2.append(icon('i-star'));src.href='#sources';more.append(src);const many=A.querySelectorAll('.ring').length;box.className=TOP?'rz top'+(many>12?' seven':many>10?' six':''):'cards rz';box.hidden=false;box.replaceChildren(A,dv,...(by.length?[Z,dv2]:[]),B,more);if(TOP){$('cards').replaceChildren();$('cards').hidden=true;room()}fit(true)}
function fit(again){const all=document.querySelectorAll('.ring');if(!all.length)return;const rg=document.createRange();let moved=again;
  for(const a of all){const t=a.lastElementChild,b=t.querySelector('b'),sb=t.querySelector('.rs'),box=a.getBoundingClientRect(),w=box.width;if(!w||!again&&a.dataset.w===w.toFixed(1))continue;a.dataset.w=w.toFixed(1);moved=true;
    const R=w*.308,cx=box.left+w/2,cy=box.top+box.height/2,rest=[...t.children].filter(x=>x!==b&&x!==sb),far=q=>Math.max(Math.abs(q.left-cx),Math.abs(q.right-cx))**2+Math.max(Math.abs(q.top-cy),Math.abs(q.bottom-cy))**2;
    const lines=e=>{rg.selectNodeContents(e);return[...rg.getClientRects()]},reach=()=>Math.max(...[...lines(b),...(sb?lines(sb):[]),...rest.map(x=>x.getBoundingClientRect())].map(far));
    const lay=(f,m,m2,hy)=>{b.classList.toggle('hy',hy);t.style.fontSize=f.toFixed(1)+'px';b.style.maxWidth=(w*.610*m).toFixed(0)+'px';if(sb)sb.style.maxWidth=(w*.600*m2).toFixed(0)+'px'};
    let best=null;const top=Math.min(w*(a.classList.contains('s')?.108:.124),30),tryAt=(low,hys)=>{for(let f=top;f>=low;f-=.500)for(const hy of hys)if(hy||f<11.500||low>9)for(const m of[1,.860,.720])for(const m2 of sb?[1,.860,.720]:[1]){lay(f,m,m2,hy);const d=reach();if(d<=R*R)return true;if(!best||d<best[0])best=[d,f,m,m2,hy]}return false};
    if(!tryAt(11.500,[false])&&!tryAt(9,[false,true]))lay(...best.slice(1))}
  if(moved)thread()}
function thread(){const g=document.querySelector('.rg.r1'),p=g?.querySelector('.thr path');if(!p)return;let d='';
  if(getComputedStyle(p.closest('svg')).display!=='none'){const c=[...g.querySelectorAll('.ring')].map(a=>[a.offsetLeft+a.offsetWidth/2,a.offsetTop+a.offsetHeight/2,a.offsetWidth/2+7]);
    for(let i=1;i<c.length;i++){const[ax,ay,ar]=c[i-1],[bx,by,br]=c[i],L=Math.hypot(bx-ax,by-ay),s=ar/L,e=1-br/L;if(e>s)d+=`M${(ax+(bx-ax)*s).toFixed(1)} ${(ay+(by-ay)*s).toFixed(1)}L${(ax+(bx-ax)*e).toFixed(1)} ${(ay+(by-ay)*e).toFixed(1)}`}}
  p.setAttribute('d',d);p.parentNode.setAttribute('viewBox',`0 0 ${g.offsetWidth} ${g.offsetHeight}`)}

const FIND=true,FINDS='find',findOf={},finding=()=>FIND&&!!UI?.fd;let ans=null,fd=null;
let HAN=null;
const FOLD={'ँ':'ं','ৎ':'ত্','ൺ':'ണ്','ൻ':'ന്','ർ':'ര്','ൽ':'ല്','ൾ':'ള്','ൿ':'ക്','ٱ':'ا','ى':'ي','ة':'ه','ς':'σ','đ':'d','ł':'l','ø':'o','æ':'ae','œ':'oe','ß':'ss','ɓ':'b','ɗ':'d','ƙ':'k','ɛ':'e','ɔ':'o','ı':'i'},
  sift=t=>t.replace(/ﷺ/g,'').toLowerCase().replace(/['’‘ʼʻʽʾʿ`´]/g,/^(fr|it|ca)$/.test(lang)?' ':'').normalize('NFKD').replace(/[\u0300-\u036F\u0610-\u061A\u0640\u064B-\u065F\u0670\u06D6-\u06ED\u093C\u0981\u09BC\u30FC\u00AD\u200B-\u200D\u2060]/g,'').replace(/[ٱىةςđłøæœßɓɗƙɛɔıँৎൺൻർൽൾൿ]/g,c=>FOLD[c]).replace(/[\u1200-\u137F]/g,geez).replace(/เเ/g,'แ').replace(/[\u4E00-\u9FFF]/g,c=>HAN?.[c]??c),
  geez=c=>{let n=c.charCodeAt(0);for(const[a,b]of[[0x1210,0x1200],[0x1220,0x1230],[0x1280,0x1200],[0x12D0,0x12A0],[0x1340,0x1338]])if(n>=a&&n<a+8)n+=b-a;return String.fromCharCode({0x1203:0x1200,0x12A3:0x12A0,0x12C9:0x12CD,0x1310:0x130E,0x124D:0x1241}[n]??n)},GEEZ=/^[\u1200-\u137F]/,
  root=t=>(GEEZ.test(t)?/^(?:ስለ|እንደ|ወደ|[የበለከ])(.{2,})$/:MALA.test(t)?/^(.{3,}?)െ(?:ക്കുറിച്ച|പ്?പറ്റി).{0,6}$/:/^[وف]?(?:[بك]?ال|لل)(?!له$)(.{2,})$/).exec(t)?.[1]||t,MALA=/^[\u0D00-\u0D7F]/,HANG=/^[\u1100-\u11FF]/,bits=t=>sift(t).split(/[^\p{L}\p{N}\p{M}]+/u).filter(Boolean).map(root),packed=()=>/^(zh|ja|th)$/.test(lang),ARL=/^[\u0600-\u06FF]/,
  AREND=/^(?:[يهكا]|ان|ين|ون|ات|وات|اء|وا|ني|ها|هم|هن|نا|كم|هما|كما|ي[هاكن]|يات|يون|يين|يتي|ت[يهك]|تها|تهم|تنا|تكم)$/,
  GEEZEND=/^(?:[ንምናስውዋዬኝህሽ]|ን[ምናስ]|ው[ንምና]|ዋ[ንምና]|ዎች[ንምና]?|ዎቹ[ንምና]?|ዎቻችን|ነትን?|ኛ|ችን)$/,
  slipped=(a,b)=>{if(Math.abs(a.length-b.length)>1)return false;let i=0,x=a.length,y=b.length;while(i<x&&a[i]===b[i])i++;while(x>i&&y>i&&a[x-1]===b[y-1]){x--;y--}return x-i<2&&y-i<2||x-i===2&&y-i===2&&a[i]===b[i+1]&&a[i+1]===b[i]};
function met(t,w,last){if(t===w)return 4;const n=t.length,m=w.length,ar=ARL.test(t),s=HANG.test(t)?2:/^[\u0900-\u0DFF]/.test(t)?1:0;if(last&&n>1&&w.startsWith(t))return 3;if(m>=(ar?3:4)&&t.startsWith(w)&&m*(s?s+2:2)>=n&&(!ar||AREND.test(t.slice(m)))||m===3&&t===w+'s')return 3+m/n*.5;if(ar&&m>2&&/^[وفبلك]/.test(t)&&t.slice(1)===w)return 3.1;
  if(m>1&&GEEZ.test(t)){if(t.startsWith(w)&&GEEZEND.test(t.slice(m)))return 3+m/n*.5;if(t.endsWith(w)&&/^(?:ስለ|እንደ|ወደ|[የበለከ])$/.test(t.slice(0,n-m)))return 3.1}
  let k=0;while(k<n&&k<m&&t[k]===w[k])k++;return k>(s>1?5:3)&&k>=.7*Math.max(n,m)?2:n>4+s&&m>4+s&&slipped(t,w)?1:0}
const holds=(P,p)=>{if(P.includes(` ${p} `))return true;const m=p.length-p.lastIndexOf(' ')-1;if(m<(HANG.test(p)?2:4)||!/^(ne|bn|ta|te|ml|ka|ko)$/.test(lang))return false;for(let i=-1;(i=P.indexOf(' '+p,i+1))>=0;){const e=P.indexOf(' ',i+1+p.length)-i-1-p.length;if(e<=Math.min(6,m)*(HANG.test(p)?2:1))return true}return false};
function apart(q,no){const B=bits(q),P=' '+sift(q).split(/[^\p{L}\p{N}\p{M}]+/u).filter(Boolean).join(' ')+' ',R=' '+B.join(' ')+' ',G=P.replace(/ /g,'');
  const has=v=>{const a=v.endsWith('*'),s=sift(a?v.slice(0,-1):v),r=s.split(' ').map(root).join(' ');return packed()?G.includes(s.replace(/ /g,'')):a?P.includes(' '+s)||R.includes(' '+s):holds(P,s)||holds(R,r)};
  return no.some(w=>w.split('&').every(has))}
const cut=v=>sift(v).split(/[^\p{L}\p{N}\p{M}]+/u).filter(Boolean);
function known(k,name,words){const one=new Map,more=new Map;for(const v of[...(name?[name+(k==='islam'?'~':'')]:[]),...words]){const g=v.endsWith('~')?.5:1;let c=cut(v);if(k==='islam'&&name&&v===name+'~'&&c.length>1)c=[c.reduce((a,b)=>b.length>a.length?b:a)];
    if(c.length===1){const r=root(c[0]);one.set(r,Math.min(g,one.get(r)??1))}else if(c.length){const r=c.join(' ');more.set(r,Math.min(g,more.get(r)??1))}}
  return{one:[...one],more:[...more]}}
const WIDE=/^(god|islam)$/;
function seek(q,topics){const T=bits(q),P=sift(q).split(/[^\p{L}\p{N}\p{M}]+/u).filter(Boolean).join(' '),R=T.join(' '),G=P.replace(/ /g,'');if(!P)return[];
  const whole=new Set(T.filter(x=>topics.some(t=>t.one.some(([w])=>w===x)))),all=topics.map((t,i)=>{let n=0,own=false;const wide=WIDE.test(t.k),add=(m,g,yes)=>{if(m*g>3&&yes)own=true;return m*g};
    if(packed())for(const[p,g]of[...t.one,...t.more]){const v=p.replace(/ /g,''),m=G===v?9+v.length:G.includes(v)?g<1?Math.min(v.length,2):4+v.length:v.startsWith(G)&&(lang==='zh'||G.length>1)?1.9:0;add(m,g,!wide||[...t.one,...t.more].some(([o,h])=>h<1&&o!==p&&v.includes(o.replace(/ /g,''))));n=Math.max(n,m)}
    else{for(const[j,x]of T.entries()){let b=0;for(const[w,g]of t.one)b=Math.max(b,add(met(x,w,j===T.length-1&&!whole.has(x)&&(T.length<2||x.length>3)),g,!wide));n+=b}n+=Math.max(0,...t.more.map(([p,g])=>add(holds(` ${P} `,p)||holds(` ${R} `,p.split(' ').map(root).join(' '))?6+p.length/20:T.length>1&&p.startsWith(P)?1.9:0,g,true)))}
    return{t,n,i,own,wide}}).filter(x=>x.n),led=all.some(x=>x.own&&!x.wide),sure=all.some(x=>x.t.k==='proof'&&x.n>1.4),back=x=>x.wide&&!x.own&&(led||sure&&x.t.k==='god'),top=Math.max(...all.filter(x=>!back(x)).map(x=>x.n),0);
  return all.filter(x=>x.n>=Math.min(2,top)&&(back(x)||x.n>=top*.6)).sort((a,b)=>(b.t.k==='care'&&b.n>3)-(a.t.k==='care'&&a.n>3)||back(a)-back(b)||b.n-a.n||b.wide-a.wide||a.i-b.i).slice(0,6).map(x=>x.t)}
function chain(p,more){const M=p.map((a,i)=>p.map((b,j)=>Math.hypot(a[0]-b[0],a[1]-b[1])+(more&&i!==j?more(Math.min(i,j),Math.max(i,j)):0))),len=o=>o.slice(1).reduce((n,x,i)=>n+M[o[i]][x],0);let best=null,bl=1e9;
  const side=(a,b,c)=>Math.sign((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])),over=o=>o.some((_,i)=>i>2&&o.slice(1,i-1).some((_,k)=>{const[a,b,c,d]=[o[k],o[k+1],o[i-1],o[i]].map(x=>p[x]);return side(a,b,c)*side(a,b,d)<0&&side(c,d,a)*side(c,d,b)<0}));
  for(let z=0;z<p.length;z++){let o=[z];const left=new Set(p.keys());left.delete(z);while(left.size){const l=o[o.length-1],n=[...left].reduce((a,b)=>M[l][b]<M[l][a]?b:a);o.push(n);left.delete(n)}
    for(let on=true;on;){on=false;for(let i=0;i<o.length-1&&!on;i++)for(let j=i+1;j<o.length;j++){const n=[...o.slice(0,i),...o.slice(i,j+1).reverse(),...o.slice(j+1)];if(len(n)<len(o)-.01){o=n;on=true;break}}}
    const l=len(o);if(l<bl&&!(more&&over(o))){bl=l;best=o}}return best||(more?chain(p):[])}
const SVG=(t,a)=>{const e=document.createElementNS(svgNS,t);for(const k in a)e.setAttribute(k,a[k]);return e};
function under(ax,ay,bx,by,[l,t,r,b]){let u=0,v=1;for(const[p,q]of[[ax-bx,ax-l],[bx-ax,r-ax],[ay-by,ay-t],[by-ay,b-ay]]){if(!p){if(q<0)return null}else{const k=q/p;if(p<0)u=Math.max(u,k);else v=Math.min(v,k)}}return u<v?[u,v]:null}
function stitch(box){const o=box.getBoundingClientRect(),W=o.width,H=o.height,g=box.querySelector('svg'),now=[W,H,...[...box.querySelectorAll('.st')].map(b=>b.lastChild.offsetWidth)].join();if(!W||box.dataset.w===now)return;box.dataset.w=now;g.setAttribute('viewBox',`0 0 ${W} ${H}`);g.replaceChildren();
  const S=[...box.querySelectorAll('.st')],mid=S.map(b=>{const r=b.firstChild.getBoundingClientRect();return[r.left-o.left+r.width/2,r.top-o.top+r.height/2]}),words=S.map(b=>{const r=b.lastChild.getBoundingClientRect();return[r.left-o.left-7,r.top-o.top-5,r.right-o.left+7,r.bottom-o.top+5]});
  const free=(i,j)=>{const[ax,ay]=mid[i],[bx,by]=mid[j],L=Math.hypot(bx-ax,by-ay),s=11/L;let f=s<.45?[[s,1-s]]:[];for(const q of words){const r=under(ax,ay,bx,by,q);if(r)f=f.flatMap(([u,v])=>[[u,Math.min(v,r[0])],[Math.max(u,r[1]),v]].filter(([u,v])=>(v-u)*L>5))}return{f,L}};
  const c=chain(mid,(i,j)=>{const{f,L}=free(i,j),v=f.reduce((n,[u,v])=>n+(v-u)*L,0);return v<9?170:(L-22-v)*1.5});let d='';for(let i=1;i<c.length;i++){const[ax,ay]=mid[c[i-1]],[bx,by]=mid[c[i]];for(const[u,v]of free(c[i-1],c[i]).f)d+=`M${(ax+(bx-ax)*u).toFixed(1)} ${(ay+(by-ay)*u).toFixed(1)}L${(ax+(bx-ax)*v).toFixed(1)} ${(ay+(by-ay)*v).toFixed(1)}`}
  if(d)g.append(SVG('path',{d,pathLength:1}));let r=S.length*7919+Math.round(W);const rnd=()=>(r=(r*48271)%2147483647)/2147483647;
  for(let i=0;i<W*H/2100;i++){const x=rnd()*W,y=rnd()*H,z=rnd();if(!words.some(b=>x>b[0]&&x<b[2]&&y>b[1]&&y<b[3])&&!mid.some(m=>Math.hypot(m[0]-x,m[1]-y)<16))g.append(SVG('circle',{cx:x.toFixed(1),cy:y.toFixed(1),r:(.45+z*.75).toFixed(2),opacity:(.18+z*.42).toFixed(2)}))}}
function finds(){const l=lang,f=cur.ed&&cur.lang===l?cur.ed:l;if(!finding())return false;const s=el('section','ch fd');fd=null;named($('rdT'),UI.fd);if(!ENTRY)snd.pause();hui=null;
  $('rdB').replaceChildren(s,el('div','rend'));$('rdS').scrollTop=0;$('rdP').style.setProperty('--p',0);home();
  const W=el('button','fdW'),go=()=>{if(!s.isConnected||W.classList.contains('on'))return;W.classList.add('on');(findOf[f]||(findOf[f]=take(at('/find/'+f+'.json')))).then(d=>{if(chap===FINDS&&lang===l&&s.isConnected&&doc===cache[f])fdDraw(s,d)},()=>{delete findOf[f];W.classList.remove('on');addEventListener('online',go,{once:true})})};
  W.type='button';W.setAttribute('aria-label',UI.fd);W.append(el('i'));W.onclick=go;s.append(named(el('h2'),UI.fd),W);go();return true}
function fdDraw(s,d){HAN=d.f?Object.fromEntries(d.f.match(/../gu).map(p=>[...p])):null;const w=d.w,off=new Set(cur.quiet?d.q:[]),code=i=>i.k==='q'?'q'+i.ref:'h'+i.id,hold=new Map,topics=[],seen=new Set,sky=el('div','fdS'),A=el('div','fdA'),tip=el('p','fdT',w.pick),box=el('div','fdF'),inp=el('input'),x=el('button','x');
  for(const i of[...doc.ch.flatMap(c=>c.items),...(doc.sci?.items||[]),...(doc.bf||[]),...Object.values(d.i)])hold.set(code(i),i);
  const topic=([k,name,words,its,places],home)=>{const t={k,name,its,places,home,...known(k,name,words)};topics.push(t);t.its.forEach(c=>seen.add(c.replace('!','')));return t};
  for(const c of cur.quiet?chapters():[...doc.ch,doc.sci].filter(Boolean))c.items.forEach(i=>seen.add(code(i)));
  for(const[name,ts]of d.g){const on=ts.filter(t=>!off.has(t[0])).map(t=>topic(t,name));if(!on.length)continue;const g=el('section','cn rv'),b=el('div','cnB'),v=SVG('svg',{'aria-hidden':'true'});b.append(v);g.append(el('h3','',name),b);sky.append(g);
    on.forEach((t,i)=>{const n=topics.length-on.length+i,e=el('button','st');e.type='button';e.dataset.k=t.k;e.style.setProperty('--x',((n*53)%7-3)*3+'px');e.style.setProperty('--y',((n*37)%5-2)*6+'px');e.style.setProperty('--t',(3.2+(n*29)%11*.34).toFixed(2)+'s');e.style.setProperty('--m',i?[.8,1,1.18][(n*17)%3]:1.5);e.append(el('i'),named(el('span'),t.name));e.onclick=()=>tell({k:t.k},e);b.append(e)})}
  for(const t of d.z)if(!off.has(t[0]))topic(t);
  const text=c=>{const i=hold.get(c.replace('!',''));return c.endsWith('!')&&i.ay?{...i,ay:i.ay.map(({x,...a})=>a)}:i};
  const seq=chapters(),P=doors(seq),way=k=>{const c=seq.some(c=>c.id===k)||feast(k),r=c?[title(k),{h:hash(k),ch:k}]:k==='how'?[UI.how,{h:'/how?l='+lang+'#'+cur.id}]:k==='world'?WORLD&&UI.wm&&!cur.quiet&&[UI.wm[0],{h:(lang==='en'?'/world':'/world-'+lang)+'#'+cur.id.slice(0,2)}]:P[k]?.();if(!r)return null;
    const[t,o]=r,a=o.u?link(o.u,''):el('a');a.className='go';if(!o.u)a.href=o.h;if(o.ch)a.dataset.ch=o.ch;a.append(named(el('span'),t),icon(o.u?'i-out':'i-go'));if(o.ic==='dn')a.onclick=e=>{e.preventDefault();e.stopPropagation();shut(()=>$(o.h.slice(1))?.scrollIntoView({behavior:still?'auto':'smooth',block:'start'}))};return a};
  let words=null;const other=(q,not)=>{words??=[...seen].map(c=>{const i=hold.get(c),j=f=>(i.ay?i.ay.map(f):[f(i)]).join(' ');return{c,a:lang==='ar'?j(y=>y.ar||y.t):j(y=>y.t),b:lang==='ar'?j(y=>y.x||''):''}}).map(o=>packed()?{c:o.c,a:[sift(o.a)],b:[]}:{c:o.c,a:bits(o.a),b:bits(o.b)});
    const has=(l,t)=>packed()?!!l[0]?.includes(t):l.some(v=>v===t||t.length>3&&v.startsWith(t)||ARL.test(t)&&/^[وفبلك]/.test(v)&&v.slice(1)===t),T=packed()?[sift(q).replace(/\s+/g,'')].filter(t=>lang==='zh'||t.length>1):bits(q).filter(t=>t.length>2||ARL.test(t)&&t.length>1&&!/^(?:هل|ما|من|في|عن|لا|ان|او|ثم|قد|لم|لن|اي|يا|هو|هي|كل|مع|بي|لي|لو)$/.test(t)),say=T.filter(t=>words.filter(o=>has(o.a,t)).length<words.length*.3);
    return say.length?words.map((o,i)=>[say.reduce((n,t)=>n<0?n:has(o.a,t)?n+3:has(o.b,t)?n+1:-1,0),i,o.c]).filter(r=>r[0]>0&&!not.has(r[2])).sort((a,b)=>b[0]-a[0]||a[1]-b[1]).slice(0,6).map(r=>r[2]):[]};
  const chips=(ts,now)=>{const p=el('div','fdC');for(const t of ts){const b=el('button','fdc'+(t===now?' on':''));b.type='button';b.append(el('i'),named(el('span'),t.name));b.onclick=()=>tell({k:t.k},b);p.append(b)}return p};
  const all=()=>{const b=el('button','btn fdL');b.type='button';b.append(icon('i-star'),w.all);b.onclick=()=>fdUp();return b};
  function tell(a,from){const S=$('rdS'),was=ans,spot=from?.querySelector('i')?.getBoundingClientRect();if(a&&!was)fd.y=S.scrollTop;if(a&&!history.state?.a)step1({a:1});fd.dead=!a&&!!history.state?.a;ans=a&&{...a,l:lang};s.classList.toggle('on',!!a);x.hidden=!a;A.replaceChildren();
    if(!a){inp.value='';sky.hidden=tip.hidden=false;S.scrollTop=fd.y||0;requestAnimationFrame(lines);watch();return}
    const typed=a.q!=null,none1=typed&&apart(a.q,d.n),ts=none1?[]:typed?seek(a.q,topics):[topics.find(t=>t.k===a.k)].filter(Boolean),t=ts[0],shown=new Set(t?.its.map(c=>c.replace('!',''))),more=typed&&!none1?other(a.q,shown):[];ans.k=t?.k;A.dataset.k=t?.k||'';if(!typed&&t)inp.value=(t.name||'').replace(/\s*ﷺ|[\u200b\u2060]/g,'');
    const named1=ts.filter(t=>t.name);if(typed&&named1.length>1)A.append(chips(named1,t));let H=null;
    if(t?.k==='care'){const k=el('div','fdK');k.append(el('p','',w.care[0]));const g=link('https://findahelpline.com',w.care[1]);g.className='go';g.append(icon('i-out'));k.append(g);A.append(k)}
    if(t){const h=t.name||(typed&&t.k!=='care'?a.q:'');if(h){H=el('h3','fdH');H.append(el('i'),named(el('span'),h));A.append(H)}A.append(...t.its.map(c=>item(text(c))));
      const g=[...t.places,...(cur.quiet||t.places.includes('talk')?[]:['talk'])].map(way).filter(Boolean);if(g.length)A.append(el('h4','fdM',w.more),...g)}
    if(more.length)A.append(el('h4','fdM',w.also),...more.map(c=>item(text(c))));
    const none=!t&&!more.length;sky.hidden=tip.hidden=!none;
    if(none){const n=el('div','fdN'),p=el('p','',w.none[0]);p.setAttribute('role','status');n.append(p,el('p','',w.none[cur.quiet?2:1]));const h=cur.quiet?null:way('talk');if(h)n.append(h);A.append(n);requestAnimationFrame(lines)}
    else{const e=el('div','fdE');if(t?.home)e.append(el('h4','fdM',t.home),chips(topics.filter(z=>z.home===t.home&&z!==t)));e.append(all());A.append(e)}
    S.scrollTop=a.y||0;watch();if(spot&&H)fly(spot,H.firstChild)}
  const fly=(a,to)=>{if(still||!to.animate)return;const b=to.getBoundingClientRect(),e=el('i','fdY');rd.append(e);e.style.left=b.left+b.width/2+'px';e.style.top=b.top+b.height/2+'px';e.animate([{transform:`translate(${a.left+a.width/2-b.left-b.width/2}px,${a.top+a.height/2-b.top-b.height/2}px) scale(.7)`,opacity:.9},{transform:'translate(0,0) scale(1.25)',opacity:1,offset:.86},{transform:'translate(0,0) scale(1)',opacity:0}],{duration:760,easing:'cubic-bezier(.3,.7,.2,1)'}).onfinish=()=>e.remove()};
  const hint=()=>{const g=getComputedStyle(inp),c=el('canvas').getContext('2d'),z=parseFloat(g.fontSize),room=inp.clientWidth-parseFloat(g.paddingLeft)-parseFloat(g.paddingRight)-1;let f=1;for(let i=0;i<4;i++){c.font=`500 ${z*f}px ${g.fontFamily}`;const n=c.measureText(w.hint).width;if(n<=room||f<=.78)break;f=Math.max(.78,f*room/n-.004)}inp.style.setProperty('--h',f.toFixed(3))};
  const lines=()=>{hint();if(!sky.hidden)for(const b of sky.querySelectorAll('.cnB'))stitch(b)};
  inp.type='search';inp.maxLength=80;inp.placeholder=w.hint;inp.dir=lang==='ar'?'rtl':'auto';inp.setAttribute('aria-label',UI.fd);for(const[k,v]of[['autocomplete','off'],['autocapitalize','none'],['autocorrect','off'],['spellcheck','false'],['enterkeyhint','search']])inp.setAttribute(k,v);
  let wait=0;const ask=()=>{clearTimeout(wait);const q=inp.value.trim();if(!bits(q).length){if(ans)tell(null)}else if(ans?.q!==q)tell({q})};inp.oninput=()=>{clearTimeout(wait);wait=setTimeout(ask,inp.value.trim()?160:0)};inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();ask();inp.blur()}};
  x.type='button';x.hidden=true;x.setAttribute('aria-label',w.clear);x.append(icon('i-x'));x.onclick=()=>{tell(null);inp.focus()};box.append(icon('i-find'),inp,x);
  s.replaceChildren(named(el('h2'),UI.fd),box,el('p','fdP',w.keep),A,tip,sky);fd={tell,lines,y:0,dead:false};
  if(ans&&ans.l!==lang)ans=ans.k?{k:ans.k}:null;if(ans&&history.state?.a){const a=ans;ans=null;if(a.q)inp.value=a.q;tell(a)}else{ans=null;fd.dead=!!history.state?.a}
  watch();requestAnimationFrame(lines);document.fonts?.ready.then(lines);new ResizeObserver(lines).observe(sky);if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!ans)inp.focus({preventScroll:true})}
function glass(){const b=$('bFind'),B=b.closest('.bar'),n=B.querySelector('.brand span');b.hidden=!finding();delete B.dataset.slim;if(b.hidden)return;
  for(const k of['','1','2']){if(k)B.dataset.slim=k;const r=b.getBoundingClientRect(),m=n.getBoundingClientRect(),g=k?6:8;if(r.left>=m.right+g||r.right<=m.left-g)return}b.hidden=true;delete B.dataset.slim}
function fdUp(){if(chap!==FINDS||!fd)return false;if(ans){if(history.state?.a)history.back();else fd.tell(null);return true}if(fd.dead){fd.dead=false;pushed--;after=()=>shut();history.back();return true}return false}
function fdBack(){if(!fd||after)return;if(history.state?.a)return;if(ans)fd.tell(null);else if(fd.dead){fd.dead=false;shut()}}

const KEEP=false||/\/keep$/.test(location.hash),KEEPS='keep',BOX='noor-1',APP=matchMedia('(display-mode:standalone)').matches||!!navigator.standalone,canKeep=isSecureContext&&'serviceWorker'in navigator&&'caches'in window;
const build=()=>{let h=0;for(const c of(document.documentElement.dataset.files||'')+[...document.querySelectorAll('script[src],link[rel=stylesheet]')].map(e=>e.src||e.href))h=h*31+c.charCodeAt(0)|0;return h};
const kept=()=>{try{return JSON.parse(mem.get('kept'))}catch{return null}},keeping=()=>(KEEP||!!kept())&&canKeep&&!!UI?.kp&&!cur.quiet;
async function keepFor(ls,say){const b=await caches.open(BOX),pages=new Map,files=new Set,lost=[],opts={ignoreVary:true};let n=0,of=0;
  const bring=async u=>{const r=await fetch(/\.[a-z\d]+$/.test(u)&&!/^\/(a|fonts)\//.test(u)?u+'?now':u);if(!r.ok||r.type!=='basic')throw r;return r.redirected?new Response(await r.blob(),{status:200,headers:r.headers}):r};
  for(const l of ls){const k=await(await bring('/keep/'+l+'.json')).json();k.p.forEach(p=>pages.set(p,null));k.f.forEach(f=>files.add(f));files.add('/keep/'+l+'.json');files.add('/app/'+l+'.webmanifest');
    for(const p in FILES)if(p==='/start.json'||new RegExp('/'+l+'(-[a-z]+)?\\.json$').test(p))files.add(FILES[p])}
  of=pages.size+files.size;const step=()=>say?.(++n,of);
  const all=async(list,one)=>{const q=[...list];await Promise.all([0,1,2,3].map(async()=>{while(q.length){const u=q.shift();try{await one(u)}catch{lost.push(u)}step()}}))};
  await all(pages.keys(),async u=>{const r=await bring(u),t=await r.clone().text();pages.set(u,r);for(const m of t.matchAll(/(?:href|src)="(\/[^"?#]+\.(?:js|css|png|webp|jpg|svg|ico|webmanifest|json))"/g))if(!files.has(m[1])){files.add(m[1]);of++}});
  await all(files,async u=>{if((/^\/(a|fonts)\//.test(u)||!/\.(json|webmanifest)$/.test(u))&&await b.match(u,opts))return;await b.put(u,await bring(u))});
  if(lost.length)throw lost;for(const[u,r]of pages)await b.put(u,r);
  const names=new Set,path=k=>new URL(k.url).pathname,here=await Promise.all((await b.keys()).map(async k=>[k,await b.match(k,opts)]));
  for(const[,r]of here)if(/^text\/html/.test(r?.headers.get('content-type')||''))for(const m of(await r.text()).matchAll(/\/a\/[\w.-]+/g))names.add(m[0]);
  const old=here.filter(([k,r])=>/^\/a\//.test(path(k))&&!names.has(path(k))&&!(Date.now()-Date.parse(r?.headers.get('date'))<36e5)),seen=here.filter(([k])=>/^\/(audio|banners|visit|quiz|cards)\//.test(path(k))&&!files.has(path(k)));
  for(const[k]of[...old,...seen.slice(0,Math.max(0,here.length-old.length-700))])await b.delete(k);
  await navigator.serviceWorker.register('/sw.js');mem.set('kept',JSON.stringify({l:ls,b:build()}));if(!/Firefox/.test(navigator.userAgent))navigator.storage?.persist?.().catch(()=>{})}
async function keepDrop(){mem.del('kept');await caches.delete(BOX);for(const r of await navigator.serviceWorker.getRegistrations())await r.unregister()}
function keepOn(app){const k=kept();if(!canKeep||!navigator.onLine)return;const l=k?k.l:app?[app]:[];if(!l.length)return;
  setTimeout(async()=>{try{if(k&&k.b===build()&&await caches.has(BOX))return;if(!k)offSay(UI.kp?.now,1);await keepFor(l);if(!k)offSay(UI.kp?.ok)}catch{if(!k)offSay()}},k?4000:1200)}
let offL=null,offT=0;function offSay(t,stay){clearTimeout(offT);if(!t){offL?.classList.remove('on');return}offL||=el('p','offL');offL.setAttribute('role','status');offL.replaceChildren(icon(navigator.onLine?'i-keep':'i-off'),el('span','',t));(rd.open?rd:document.body).append(offL);void offL.offsetWidth;offL.classList.add('on');if(!stay)offT=setTimeout(()=>offL.classList.remove('on'),7000)}
const offline=()=>{if(!navigator.onLine&&UI?.kp&&kept())offSay(UI.kp.off);else offSay()};addEventListener('offline',offline);addEventListener('online',offline);
let invite=null,invited=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();invite=e;invited?.()});addEventListener('appinstalled',()=>{invite=null;invited?.('done')});
const appLink=()=>{let m=document.querySelector('link[rel=manifest]');if(!m){m=el('link');m.rel='manifest';document.head.append(m)}const u='/app/'+lang+'.webmanifest';if(m.getAttribute('href')!==u)m.setAttribute('href',u)};
const IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1,ANDROID=/Android/.test(navigator.userAgent);
function lantern(){const F=el('div','kpF'),B=el('div','kpB'),S=el('div','kpS'),i=el('img'),c=el('canvas'),w=el('p','kpW'),off=el('span','kpN'),N=54,x=c.getContext('2d');let want=0,shown=0,last=0,run=0,then=null,W=0,H=0,box=null;
  i.src='/keep/night.webp';i.alt='';i.width=540;i.height=1013;off.append(icon('i-off'));w.append(icon('i-star'),el('span','',T.brand));S.append(i,el('i','kpD'),w,off);B.append(S);F.append(B,c);F.style.setProperty('--p',0);
  let r=7;const rnd=()=>(r=r*16807%2147483647)/2147483647,P=Array.from({length:N},(_,k)=>({x:.05+rnd()*.9,y:.04+rnd()*.6,d:(rnd()-.5)*150,s:.7+rnd()*1.1,f:rnd()*6.3,t:-1}));
  const size=()=>{const q=Math.min(devicePixelRatio||1,3),a=F.getBoundingClientRect(),b=S.getBoundingClientRect();W=a.width;H=a.height;c.width=W*q;c.height=H*q;x.setTransform(q,0,0,q,0,0);box=[b.left-a.left,b.top-a.top,b.width,b.height]};
  const dot=(X,Y,R,al)=>{const g=x.createRadialGradient(X,Y,0,X,Y,R*4.5);g.addColorStop(0,`rgba(255,240,205,${al})`);g.addColorStop(.22,`rgba(255,214,130,${al*.75})`);g.addColorStop(1,'rgba(240,197,106,0)');x.fillStyle=g;x.beginPath();x.arc(X,Y,R*4.5,0,6.2832);x.fill()};
  const frame=t=>{if(!F.isConnected){run=0;return}const dt=last?Math.min(60,t-last):16;last=t;if(!W||F.clientWidth!==W)size();shown=still?want:Math.min(want,shown+dt/2600);
    F.style.setProperty('--p',(1-(1-shown)**1.6).toFixed(4));F.setAttribute('aria-valuenow',Math.round(shown*100));x.clearRect(0,0,W,H);let fly=false;
    for(let k=0;k<N;k++){const p=P[k];if(k>=Math.round(shown*N))break;if(p.t<0)p.t=t;const u=still?1:Math.min(1,(t-p.t)/950),X=box[0]+p.x*box[2],Y=box[1]+p.y*box[3];
      if(u<1){fly=true;const e=u*u*(1.6-.6*u),px=v=>X+p.d*(1-v)**2,py=v=>-12+(Y+12)*v,v0=Math.max(0,e-.13);const g=x.createLinearGradient(px(v0),py(v0),px(e),py(e));g.addColorStop(0,'rgba(255,214,130,0)');g.addColorStop(1,'rgba(255,230,173,.800)');x.strokeStyle=g;x.lineWidth=1.3;x.beginPath();x.moveTo(px(v0),py(v0));x.lineTo(px(e),py(e));x.stroke();dot(px(e),py(e),1.5,.95)}
      else dot(X,Y,p.s,.62+.38*Math.sin(p.f+t*.0021))}
    if(shown>=1&&!fly&&then){const f=then;then=null;F.classList.add('full');F.dataset.at=t;f()}
    if(shown<want||fly||shown<1&&want>0||F.classList.contains('full')&&!still&&t-F.dataset.at<9000)run=requestAnimationFrame(frame);else run=0};
  const go=()=>{if(!run){last=0;run=requestAnimationFrame(frame)}};
  return{F,set(v){want=v;go()},full(f){want=1;then=f;go()},lit(){want=shown=1;for(const p of P)p.t=-1e6;then=()=>{};go()},dark(){want=shown=0;then=null;for(const p of P)p.t=-1;F.classList.remove('full');F.style.setProperty('--p',0);x.clearRect(0,0,W,H)},wait(on){F.classList.toggle('wait',on)}}}
function keeps(){if(!keeping())return false;const k=UI.kp,l=lang,s=el('section','ch kp'),G=lantern(),say=el('div','kpT'),btn=(t,c)=>{const b=el('button',c,t);b.type='button';return b},small=t=>el('p','kpM',t);let busy=false;
  named($('rdT'),k.t);if(!ENTRY)snd.pause();hui=null;appLink();G.F.setAttribute('role','progressbar');G.F.setAttribute('aria-label',k.now);G.F.setAttribute('aria-valuemin',0);G.F.setAttribute('aria-valuemax',100);say.setAttribute('aria-live','polite');
    const ask=(t)=>{const b=btn(k.go,'btn solid'),m=small('');b.onclick=start;say.replaceChildren(...(t?[el('p','kpE',t)]:[]),b,m,small(k.no));get('/keep/'+l+'.json').then(d=>{m.textContent=k.mb.replace('{n}',num(Math.max(1,Math.ceil(d.b/1e6))))},()=>m.remove())};
  const start=async()=>{if(busy)return;busy=true;say.replaceChildren(el('p','kpO',k.now));G.wait(true);G.set(.02);
    try{const old=kept()?.l||[];await keepFor([...new Set([...old,l])],(n,of)=>G.set(Math.min(.98,n/of)));if(open(l))mem.set('lang',l);G.wait(false);G.full(()=>{busy=false;ok(true)})}catch{busy=false;G.wait(false);G.dark();ask(k.bad)}};
  const ok=()=>{const d=btn(k.del,'kpX'),a=el('div','kpA');d.onclick=async()=>{await keepDrop();G.dark();ask(k.gone)};say.replaceChildren(el('h3','kpH',k.ok),el('p','kpO',k.ok2),small(k.out),a,d);place(a)};
  const place=a=>{invited=v=>{if(!a.isConnected)return;if(v==='done'||APP){a.replaceChildren();return}const h=el('h3','kpH',k.app);
      if(invite){const b=btn(k.put,'btn');b.onclick=async()=>{const e=invite;invite=null;await e.prompt();const r=await e.userChoice.catch(()=>null);if(r?.outcome!=='accepted')invited()};b.prepend(icon('i-grid'));a.replaceChildren(h,b);return}
      const st=IOS?[['i-share',k.ios[0],k.ios[1]],['i-grid',k.ios[2]],[0,k.ios[3]]]:ANDROID?[['i-dots',k.menu[0]],['i-grid',k.menu[1]],[0,k.ios[3]]]:null;if(!st){a.replaceChildren();return}
      const L=el('ol','kpL');for(const[ic,t,n]of st){const li=el('li'),q=el('span','kpQ'),b=el('span','',t);if(ic)q.append(icon(ic));else{const m=el('img');m.src='/icon-192.png';m.alt='';m.width=m.height=48;q.append(m)}if(n)b.append(el('small','',n));li.append(q,b);L.append(li)}a.replaceChildren(h,L)};invited()};
  s.append(named(el('h2'),k.t),el('p','kpP',k.p),G.F,say);$('rdB').replaceChildren(s,el('div','rend'));$('rdS').scrollTop=0;$('rdP').style.setProperty('--p',0);home();
  if(kept()?.l.includes(l)){G.lit();ok()}else ask();return true}

function card(c,i){const a=el('a','card rv'),top=el('div','ctop'),go=el('span','arrow');a.href=hash(c.id);a.dataset.ch=c.id;
  go.append(icon('i-go'));top.append(el('span','no',two(i+1)),go);a.append(top,named(el('h3'),title(c.id)));
  if(c.tz){const b=el('div','tz');if(c.tz.k==='q'){const f=words(b,c.tz),p=el('p','cite',where(c.tz));if(doc.fold&&f.length)p.append(el('span','fnh',UI.fn));b.append(p)}else{const t=paras(el('div','ht'),c.tz.t),p=el('p','cite');t.dir='auto';p.append(told(c.tz));b.append(t,p)}a.append(b)}
  return a}
function fill(){if(chap===TALES)return tales();if(chap===FINDS)return finds();if(chap===KEEPS)return keeps();const v=vset(chap);if(v)return clips(v);const seq=chapters(),i=seq.findIndex(c=>c.id===chap),c=seq[i]||feast(chap);if(!c)return false;
  const s=el('section','ch'+(c.id==='sci'?' sci':'')),end=el('div','rend'),nx=seq[i+1];named($('rdT'),title(c.id));
  const lis=c.id==='jesus'&&H&&doc.listen&&UI.au;if(!lis){if(!ENTRY)snd.pause();hui=null}
  s.append(...(i<0?[]:[el('p','no',two(i+1)+' / '+two(seq.length))]),named(el('h2'),title(c.id)),...(lis?[hear()]:[]),...(c.id==='sci'?c.items.flatMap((it,k)=>[el('h3','sciT rv',doc.sci.t[k]),item(it),note(k)]):(bfOn()?c.items.filter(it=>!bfHas(it)):c.items).map(item)),...(c.id==='why'&&BOOK&&UI.bk?[book()]:[]),...(c.id==='why'&&UI.fm?[film()]:[]),...(c.id==='muhammad'&&UI.rq?[whole()]:[]),...(c.id==='after'&&UI.gd?[guide()]:[]),...(c.id==='enter'&&bfOn()?[before()]:[]));
  if(c.id==='enter'){const b=el('div','say'),go=el('button','btn solid',T.cB);b.append(...[...$('say').children].map(n=>{const k=n.cloneNode(true);k.removeAttribute('id');return k}));
    go.type='button';go.onclick=()=>shut(()=>{if(step==='ask'&&ready&&total!==null)step='sure';act();$('count').scrollIntoView({behavior:still?'auto':'smooth',block:'center'})});if(!cur.quiet)b.append(go);end.append(b)}
  if(c.id==='after'&&near()){const go=el('button','btn solid',UI.nr.h);go.type='button';go.onclick=()=>shut(()=>$('nr')?.scrollIntoView({behavior:still?'auto':'smooth',block:'start'}));end.append(go)}
  if(nx){const k=card(nx,i+1);k.classList.remove('rv');end.append(k)}
  $('rdB').replaceChildren(s,end);$('rdS').scrollTop=0;$('rdP').style.setProperty('--p',0);home();return true}
function show(id,push){const from=rd.open&&chap===FINDS&&id!==FINDS;if(from&&ans)ans.y=$('rdS').scrollTop;chap=id;if(!fill()){chap=null;return}openRd();if(push&&!pushed||from)step1();else address(false);watch()}
const step1=a=>{pushed++;address(true,a)};
const spot=s=>{try{s=decodeURIComponent(s)}catch{}const[a,b]=s.slice(1).split('/');return[a.toLowerCase(),b]};
let leave=false;
function shut(then){after=then||null;if(pushed){const n=then?pushed:1;leave=!!then;pushed-=n;history.go(-n)}else{chap=null;if(rd.open)rd.close();address(false);const f=after;after=null;f?.()}}
function route(){pushed=history.state?.d||0;const[a,b]=spot(location.hash),c=C.find(x=>x.id===a);
  if(c&&c!==cur){cur=c;if(!c.trial)mem.set('country',c.id);const k=mem.get('lang');if(!ENTRY&&!k)lang=speech(c);else if(HIDDEN.has(lang)&&c.lang!==lang)lang=open(k)?k:ENTRY?'en':first(c);chap=b||null;render();return}
  const go=leave;leave=false;if(b&&!go&&(b===TALES||b===FINDS&&finding()||b===KEEPS&&keeping()||doc&&(chapters().some(x=>x.id===b)||feast(b))||vset(b))){if(b!==chap||!rd.open){chap=b;if(fill()){openRd();watch()}}else if(b===FINDS)fdBack()}else{chap=null;pushed=0;if(rd.open)rd.close()}
  address(false);
  const f=after;after=null;if(f)requestAnimationFrame(()=>requestAnimationFrame(f))}

function drawLand(){if(M!==4)return;const y=cur.scene==='alp'||cur.scene==='himal'?150:262;$('land2').innerHTML=`<svg viewBox="0 ${y} 400 215" preserveAspectRatio="xMidYMin slice"><defs><linearGradient id="lg2" gradientUnits="userSpaceOnUse" x1="0" y1="${y+20}" x2="0" y2="${y+215}"><stop style="stop-color:var(--l1)"/><stop offset=".5" style="stop-color:var(--l2)"/><stop offset="1" style="stop-color:var(--l3)"/></linearGradient><mask id="lm2" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="560"><g filter="url(#flat)">${land[cur.scene]}${landmarks[cur.id.slice(0,2)]||''}</g></mask></defs><rect width="400" height="560" fill="url(#lg2)" mask="url(#lm2)"/></svg>`}
let lines=[];function said(){if(!UI[SK]&&!U.en){learn('en').then(said,()=>{});return}const t=(UI[SK]||U.en[SK])?.[M],b=$('cap');b.hidden=!t;if(!t)return;b.lang=UI[SK]?lang:'en';b.dir=UI[SK]&&lang==='ar'?'rtl':UI[SK]?'':'ltr';
  const no=['zh','ja','th'].includes(b.lang),seg=no&&typeof Intl.Segmenter==='function'?new Intl.Segmenter(b.lang,{granularity:'word'}):0,tight=seg||no&&b.lang!=='th',
    bits=x=>seg?[...seg.segment(x)].map(s=>s.segment):tight?[...x]:x.split(' ');
  b.replaceChildren(...t.map(x=>{const p=el('p','ln');bits(x).forEach((w,i)=>{if(i&&!tight)p.append(' ');p.append(w.trim()?el('span','w',w):w)});return p}));lines=[...b.querySelectorAll('.w')];if(still)lines.forEach(w=>w.classList.add('on'))}
const tie=t=>t.replace(/(\S)-(\S)/g,'$1\u2060-\u2060$2');
function tagFit(){const t=$('tag'),p=t.parentNode;p.classList.remove('two');if(!p.hidden)p.classList.toggle('two',t.getBoundingClientRect().height>parseFloat(getComputedStyle(t).lineHeight)*1.600)}
const HERO=$('top'),middle=e=>{let x=e.offsetWidth/2,y=e.offsetHeight/2;for(;e&&e!==HERO;e=e.offsetParent){x+=e.offsetLeft;y+=e.offsetTop}return[x,y]},
  ringsAt=()=>[...document.querySelectorAll('.rz.top .rg.r1 .ring')].slice(0,6).map(a=>{const[x,y]=middle(a),n=a.querySelector('.rn');return[x,y,a.offsetWidth*.308,n?middle(n)[1]:y].map(Math.round)});
let sceneK='';function paint(){const b=$('scene');if(typeof scenes!=='object'||!scenes[M]||!b.clientWidth||!dressed())return;const keep=TOP?ringsAt():[],v=LANDS&&cur?.view||'',k=b.clientWidth+'x'+b.clientHeight+(cur?.scene==='himal'?cur.id:'')+v+keep.map(q=>q.map(n=>Math.round(n/3))).join(';');if(k===sceneK)return;sceneK=k;scenes[M](b,{still,kind:cur?.scene,palms:cur?.id==='in',view:v,fore:TOP,keep});b.dataset.n='';gild()}

const africa=new Set('et ke tz ug rw gh ng za zw zm mw cm cd cg ga bi ci mg ao mz cv gq bw na tg bj'.split(' ')),latin=new Set('ar bo cl co cr cu do ec sv gt hn ni pa py pe uy ve'.split(' '));
const kin={gb:['lang','klaveren'],ie:['lang','klaveren'],africa:['hussain','oduro','malcolm'],at:['hofmann','klaveren'],ch:['hofmann','diams'],be:['diams','klaveren'],'be-nl':['klaveren','diams'],pt:['figueras','diams'],it:['figueras','hofmann'],se:['klaveren','hofmann'],pl:['hofmann','klaveren'],ua:['hofmann','lang'],ru:['lang','hofmann'],gr:['hofmann','figueras'],ro:['klaveren','hofmann'],bg:['klaveren','hofmann'],mk:['hofmann','klaveren'],rs:['hofmann','klaveren'],ba:['hofmann','klaveren'],hr:['hofmann','klaveren'],al:['hofmann','lang'],lt:['hofmann','klaveren'],ad:['figueras','diams'],hu:['hofmann','klaveren'],cz:['lang','hofmann'],dk:['klaveren','hofmann'],no:['klaveren','lang'],fi:['lang','klaveren'],sk:['hofmann','lang'],br:['malcolm','figueras'],mx:['figueras','malcolm'],ph:['lang','malcolm'],jp:['lang','hofmann'],kr:['lang','diams'],th:['diams','lang'],ge:['hofmann','lang'],lu:['diams','hofmann'],md:['klaveren','hofmann'],me:['hofmann','klaveren'],ca:['lang','oduro','malcolm'],au:['lang','klaveren'],nz:['lang','klaveren'],jm:['malcolm','oduro','hussain'],tt:['malcolm','oduro','hussain'],gy:['malcolm','oduro','hussain'],ht:['diams','malcolm']};
const marks={fr:['« ',' »'],de:['„','“'],sv:['”','”'],ro:['„','”'],bg:['„','“'],mk:['„','“'],sr:['„','“'],bs:['„','“'],hr:['„','”'],lt:['„','“'],hu:['„','”'],cs:['„','“'],da:['»','«'],pl:['„','”'],no:['«','»'],fi:['”','”'],sk:['„','“'],ja:['「','」'],ka:['„','“'],...Object.fromEntries('es ca it pt uk ru el am ar'.split(' ').map(l=>[l,['«','»']]))};
const place=c=>{const own=C.find(x=>x.id===String(c).toLowerCase());if(own)return own.id.startsWith('be')?landName(own).replace(/\s*[(（].*$/,''):landName(own);
  try{const k=c.slice(0,2).toUpperCase(),of=l=>new Intl.DisplayNames([l],{type:'region'}).of(k),n=of(Intl.DisplayNames.supportedLocalesOf([lang]).length?lang:'en');return n===k?of('en'):n}catch{return ''}};
const KAMALI='https://saidelkamali.com/';
const okVideo=u=>/^https:\/\/((www|m)\.)?(youtube\.com|youtu\.be|vimeo\.com|tiktok\.com|vm\.tiktok\.com)\/[\w\-.~\/?=&%#@:+,;!$*()]+$/.test(u);
const YT='https://www.youtube-nocookie.com',offer=(sl,cap)=>!sl||sl===lang||!!cap;
function subs(f,sl,to){let names=[],n=0;const say=o=>f.contentWindow?.postMessage(JSON.stringify({...o,id:1,channel:'widget'}),YT),cmd=(func,...args)=>say({event:'command',func,args});
  const stop=()=>removeEventListener('message',on),ask=()=>{if(!f.isConnected)return stop();cmd('loadModule','captions');
    cmd('setOption','captions','track',{languageCode:sl,translationLanguage:names.find(x=>x.languageCode===to)||{languageCode:to,languageName:L[lang]?.n||to}});
    if(++n<4)setTimeout(ask,[900,1300,2500][n-1]);else stop()};
  function on(e){if(e.source!==f.contentWindow||e.origin!==YT)return;let d;try{d=JSON.parse(e.data)}catch{return}
    const c=d.info?.captions?.translationLanguages;if(c?.length)names=c;if(d.info?.playerState===1&&!n){n=-1;setTimeout(()=>{n=0;ask()},300)}}
  addEventListener('message',on);f.addEventListener('load',()=>say({event:'listening'}))}
let clipF=null,clipA=null;
function stopClip(box){if(clipF?.isConnected&&(!box||box.contains(clipF)))clipF.replaceWith(clipA)}
function video(url,sl,to,cc){const id=url.match(/(?:youtu\.be\/|[?&]v=|shorts\/|live\/)([\w-]{11})/)?.[1],a=link(url,'');a.className='play';a.append(icon('i-play'),SU.vid);
  if(id&&/youtu/.test(url))a.onclick=e=>{e.preventDefault();if(!navigator.onLine&&UI.kp){offSay(UI.kp.clip);return}armed=false;if(snd.paused)hearState();else snd.pause();voxOff();stopClip();const f=el('iframe'),tr=!!sl&&sl!==lang,from=url.match(/[?&]t=(\d+)s?(?:&|$)/)?.[1];
    f.src=YT+'/embed/'+id+'?autoplay=1&hl='+(YL[lang]||lang)+(from?'&start='+from:'')+(to?'&end='+to:'')+(cc&&!tr?'&cc_load_policy=1':'')+(tr?'&enablejsapi=1&origin='+encodeURIComponent(location.origin)+'&cc_load_policy=1&cc_lang_pref='+(CL[lang]||lang):'');
    f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.referrerPolicy='strict-origin-when-cross-origin';f.title=SU.vid;clipF=f;clipA=a;a.replaceWith(f);if(tr)subs(f,sl,CL[lang]||lang)};return a}
const capNote=sl=>sl&&sl!==lang&&UI.cc?el('p','note capn',UI.cc):'';
const sets=()=>(UI?.vc||[]).filter(([,,,home])=>home?cur.id===home||!cur.quiet&&lang===C.find(c=>c.id===home)?.lang:!cur.quiet),vset=id=>[...sets(),...signs()].find(v=>v[0]===id);
const clipsOf={},cqOf={},clock=s=>{const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=String(s%60).padStart(2,'0');return num(h?h+':'+String(m).padStart(2,'0')+':'+x:m+':'+x)};
function clip([id,secs,orig,mine,mode,from,vs,open,to],Q,ol='ar'){const a=el('article','it vc rv'),h=named(el('h3','vt'),mine||orig),o=named(el('p','vo'),orig),t=el('p','vd',clock(secs));
  (mine?o:h).lang=ol;(mine?o:h).dir=ol==='ar'?'rtl':'ltr';t.dir='ltr';a.append(h);if(mine)a.append(o);a.append(t);
  if(vs){const its=vs.map(r=>Q.q[r]),n=its.reduce((n,i)=>n+i.ay.length,0),b=el(open?'div':'details','cq'),c=el('p','cite cqb'),ln=el(open?'p':'summary','note cqn',(mode==='s'?UI.vs:UI.vq)[n>1?1:0]),
      eds=doc.by.own?[]:[...new Set(its.filter(i=>!i.own).map(i=>i.e?doc.by.e:doc.by))];
    eds.forEach((e,i)=>c.append(i?' · ':'',link(site()+e.qk,e.q)));if(!open){const k=el('span','cqc',num(n));k.dir='ltr';ln.append(k)}b.append(ln,...its.map(verse),...(eds.length?[c]:[]));a.append(b)}
  a.append(video('https://www.youtube.com/watch?v='+id+(from?'&t='+from+'s':''),mode==='c'?'ar':'',to,mode==='s'));return a}
function clips([id,label,head]){const l=lang,br=cur.id==='br'&&l==='pt',s=el('section','ch vs');named($('rdT'),label);if(!ENTRY)snd.pause();hui=null;
  if(head)s.append(el('p','no',label));s.append(named(el('h2'),head||label));
  $('rdB').replaceChildren(s,el('div','rend'));$('rdS').scrollTop=0;$('rdP').style.setProperty('--p',0);home();
  (clipsOf[l]||(clipsOf[l]=take(at('/clips/'+l+'.json')))).then(async d=>{const v=(br?brazil(d):d)[id];if(!v)return;
    const f=cur.ed&&cur.lang===l?cur.ed:l,Q=v.g.some(g=>g.c.some(x=>x[6]))?await(cqOf[f]||(cqOf[f]=take(at('/cq/'+f+'.json')))).catch(()=>{delete cqOf[f];return null}):null;
    if(chap!==id||lang!==l||!s.isConnected)return;
    const ok=x=>!x[6]||!!Q&&!!(x[4]==='s'?UI.vs:UI.vq)&&!!doc&&doc===cache[f]&&x[6].every(r=>Q.q?.[r]);
    let last='';const src=(by,l)=>{const c=el('p','cite'),a=link(by[1],by[0]);a.lang=l;c.append(SU.src+colon(),a);return c};
    for(const g of[...v.g].sort((a,b)=>!!b.f?.includes(cur.id)-!!a.f?.includes(cur.id))){const cs=g.c.filter(ok);if(g.h&&(cs.length||g.u))s.append(el('h3','vg rv',g.h));if(g.n&&cs.length)s.append(el('p','note vn rv',g.n));
      for(const x of cs){const n={c:UI.ccs,d:UI.vd}[x[4]];if(x[4]!==last)for(const t of[n,x[4]==='d'?UI.vo:''])if(t)s.append(el('p','note vn rv',t));last=x[4];s.append(clip(x,Q,v.o))}
      if(g.u){const a=el('article','it vc rv'),t=el('p','vd',clock(g.u[2])),k=link(g.u[0],g.u[3]);t.dir='ltr';k.className='go alt';k.append(icon('i-out'));a.append(named(el('h3','vt'),g.u[1]),t,k);s.append(a)}
      if(g.by&&cs.length)s.append(src(g.by,v.o))}
    if(v.by)s.append(src(v.by,'ar'));watch()},()=>{delete clipsOf[l]});return true}
const ACCOUNTS=[['Telegram','https://t.me/nooralanoorcom'],['YouTube','https://www.youtube.com/@nooralanoorcom/playlists'],['Instagram','https://www.instagram.com/nooralanoor11/'],
  ['TikTok','https://www.tiktok.com/@salamnooralanoor'],['X','https://x.com/nooralanoorcom'],['Facebook','https://www.facebook.com/profile.php?id=61597925554356']];
function accounts(){let b=$('soc');if(!ACCOUNTS)return;if(!b){b=el('p','soc');b.id='soc';b.dir='ltr';b.lang='en';b.append(...ACCOUNTS.map(([n,u])=>link(u,n)));$('ab').after(b)}b.hidden=!!cur.quiet}
const PICS=[['purpose','why','What is the meaning & purpose of life?'],['afterlife','book','What is there after life?'],['why','signs','Why I should be a Muslim?'],
  ['happiness','god','Are you seeking the inner happiness?'],['discover','islam','Discover Islam!'],['prophets','jesus','I am a Muslim, I love Moses, Jesus and Mohammed'],
  ['help','help','Do you feel depression from this life? Let us help you change it'],['know','enter','Do you know Islam? Would you like to become a Muslim'],['way','after','Islam is not only a religion, it is a way of life.']];
let eyeP=null;const soonSeen=(i,u)=>{if(!('IntersectionObserver'in window)){i.src=u;return}i.dataset.src=u;eyeP||=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.src=e.target.dataset.src;eyeP.unobserve(e.target)}},{rootMargin:'70% 0px'});eyeP.observe(i)};
function pics(){let s=$('pics');if(lang!=='en'||cur.quiet){if(s)s.hidden=true;return}
  if(!s){s=el('section','pics rv');s.id='pics';$('people').before(s)}
  const seq=order(cur.id),pos=k=>k==='book'?seq.indexOf('why')+.500:k==='help'?seq.indexOf('enter')-.500:seq.indexOf(k);
  s.replaceChildren(...[...PICS].sort((a,b)=>pos(a[1])-pos(b[1])).map(([f,k,t])=>{const out=k==='book'&&BOOK&&UI.bk,a=out?link(UI.bk.u,''):el('a'),i=el('img'),ch=k==='book'?'why':k;
    if(!out){a.href=k==='help'?'#help':hash(ch);if(k!=='help')a.dataset.ch=ch}
    i.alt=t;i.width=1063;i.height=650;i.decoding='async';i.onerror=()=>a.hidden=true;soonSeen(i,'/banners/'+f+'.webp');a.append(i);return a}));s.hidden=false}
function chans(){let b=$('tc');const c=!cur.quiet&&UI.tc;if(!c){if(b)b.hidden=true;return}
  if(!b){b=el('div','tc');b.id='tc';($('dn')||$('hp2')).after(b)}
  b.replaceChildren(el('h3','',c.h),...c.l.map(([n,u,l])=>{const a=link(u,''),t=el('span'),m=el('b','',n),w=el('small','',/^https:\/\/t\.me\//.test(u)?'Telegram':new URL(u).hostname);
    a.className='go';if(l){m.lang=l;m.dir='auto'}w.lang='en';w.dir='ltr';t.append(m,' ',w);a.append(t,icon('i-out'));return a}));b.hidden=false}
function dais(){let b=$('dn');const d=!cur.quiet&&UI.dn;if(!d){if(b)b.hidden=true;return}
  if(!b){b=el('div','tc dn');b.id='dn';b.dataset.nosnippet='';$('hp2').after(b)}
  const one=([n,t])=>{const a=link('https://wa.me/'+t.replace(/^00/,''),''),s=el('span'),m=el('b','',n),w=el('small','',t+' · WhatsApp');
    a.className='go';m.dir='auto';w.lang='en';w.dir='ltr';s.append(m,' ',w);a.append(s,icon('i-out'));return a};
  const here=g=>g[3].includes(cur.id),gs=[...d.g.filter(here),...d.g.filter(g=>!here(g))],many=gs.length>2;
  const r=el('p','note dnr',d.r+' '),at=link('mailto:'+POST,POST);at.removeAttribute('target');at.dir='ltr';r.append(at);
  b.replaceChildren(el('h3','',d.h),el('p','note dnn',d.n),...gs.flatMap(g=>{const[k,l,own]=g;if(!many)return[el('p','dnk',k),...l.map(one)];
    const f=el('details','dng'),s=el('summary','',k);f.open=!!own||here(g);s.append(' ',el('span','',num(l.length)));f.append(s,...l.map(one));return[f]}),r);b.hidden=false}
const near=()=>!cur.quiet&&UI.nr&&cur.nr;
function centres(){let b=$('nr');const d=UI.nr,l=near();if(!l){if(b)b.hidden=true;return}
  if(!b){b=el('div','tc nr');b.id='nr';($('tc')||$('dn')||$('hp2')).after(b)}
  const ltr=(c,t)=>{const p=el('p',c),i=el('bdi','',t);i.dir='ltr';p.append(i);return p},far=typeof l[0]==='string';
  b.replaceChildren(el('h3','',d.h),el('p','note nrn',far?d.f:d.n),...(far?l.map(k=>{const x=C.find(y=>y.id===k);return[...x.nr[0],landName(x)]}):l).map(([own,ar,ad,site,tel,tags,land])=>{const c=el('div','ctr'),h=el('p','cn'),k=el('p','lk');
    h.append(el('bdi','',lang==='ar'?ar:own));c.append(h);if(lang==='ar')c.append(ltr('co',own));if(land)c.append(el('p','co',land));c.append(ltr('ad',ad));
    if(tags){const g=el('p','mk');g.append(...[...tags].map(t=>el('span','',d[t])));c.append(g)}
    if(site)k.append(link(site,d.w));k.append(link('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(own.replace(' · ',', ')+', '+ad),d.p));
    if(tel){const t=link('tel:'+tel.replace(/ /g,''),tel);t.removeAttribute('target');t.dir='ltr';k.append(t)}
    c.append(k);return c}));if(VISIT&&UI.vm){const v=el('a','go');v.href=visitAt();v.append(named(el('span'),UI.vm),icon('i-go'));b.append(v)}b.hidden=false}
function footLines(){$('ab').replaceChildren(...(T.ab||[]).map(t=>{const p=el('p'),i=t.indexOf(T.brand);if(i<0)p.textContent=t;else p.append(t.slice(0,i),el('b','',T.brand),t.slice(i+T.brand.length));return p}))}
function story(s){const f=el('figure','story'),q=s.quote[lang],t=s.story?.[lang],w=el('figcaption','who'),m=el('p','lnk');
  w.append(el('strong','',s.name),el('span','',[place(s.c),s.year&&num(s.year)].filter(Boolean).join(lang==='ar'?'، ':', ')));f.append(w);
  if(t)f.append(el('p','bio',t));
  if(q)f.append(el('blockquote','',(marks[lang]||['“','”']).join(q)));
  if(s.video&&offer(s.vl,s.vc))f.append(video(s.video,s.vl),capNote(s.vl));
  m.append(link(s.url,SU.src+colon()+s.src));if(q&&s.ql!==lang)m.append(el('em','',SU.tq));f.append(m);return f}
function visitor(s){const f=el('figure','story'),w=el('figcaption','who'),p=el('p','said',s.text);p.lang=s.lang;p.dir='auto';
  w.append(el('strong','',s.name),el('span','',place(s.country)));f.append(w,p);if(okVideo(s.video||''))f.append(video(s.video));return f}
const folk=()=>{const cc=cur.id.slice(0,2),n=kin[cur.id]||kin[cc]||(africa.has(cc)?kin.africa:latin.has(cc)?kin.mx:[]),r=x=>x.c===cc?-1:n.includes(x.id)?n.indexOf(x.id):9;return[...S.s].sort((a,b)=>r(a)-r(b)).map(story)},
  guests=()=>cur.quiet?[]:[...(byMail()?shared.filter(s=>s.src==='mail'):shared)].sort((a,b)=>(b.lang===lang)-(a.lang===lang)).map(visitor);
function people(){const vs=guests();$('stH').textContent=SU.stH;$('stP').textContent=SU.stP||'';$('stories').replaceChildren(...folk());
  $('visH').textContent=SU.vis;$('visitors').hidden=!vs.length;$('vis').replaceChildren(...vs)}
function tales(){const s=el('section','ch vs tales'),end=el('div','rend'),vs=guests();named($('rdT'),UI.tale);if(!ENTRY)snd.pause();hui=null;
  s.append(named(el('h2'),UI.tale),el('p','note vn',SU.stP),...folk(),...(vs.length?[el('h3','vg',SU.vis),...vs]:[]));for(const f of s.querySelectorAll('.story'))f.classList.add('rv');
  if(!cur.quiet){const go=el('button','btn solid',SU.shH);go.type='button';go.onclick=()=>shut(()=>$('tell').scrollIntoView({behavior:still?'auto':'smooth',block:'start'}));end.append(go)}
  $('rdB').replaceChildren(s,end);$('rdS').scrollTop=0;$('rdP').style.setProperty('--p',0);home();return true}

const putNum=v=>$('num').textContent=lang==='ar'?east(v.toLocaleString('en-US')).replace(/,/g,'٬'):v.toLocaleString(lang).replace(/\u00a0/g,'\u202f');
function showTotal(){const o=$('num'),put=putNum;if(STARS&&!cur.quiet){if(total===null)o.textContent='–';else if(o.dataset.done)put(total);gild();return}if(total===null){o.textContent='–';return}
  if(still||o.dataset.done||!total||!('IntersectionObserver'in window)){put(total);return}
  o.textContent=num(0);const io=new IntersectionObserver(es=>{const e=es[es.length-1];if(!e.isIntersecting)return;io.disconnect();o.dataset.done=1;const end=total,t0=performance.now(),run=t=>{if(end!==total)return;const k=Math.min(1,(t-t0)/1400);put(Math.round(end*(1-(1-k)**3)));if(k<1)requestAnimationFrame(run)};requestAnimationFrame(run)});io.observe(o)}
function act(){const b=$('act'),say=x=>b.append(el('p','',x));b.replaceChildren();
  if(ready&&total===null)return say(T.cX);
  if(step==='done'){say(T.cT);if(doc?.ch.some(x=>x.id==='after')){const a=named(el('a','btn solid'),title('after'));a.href=hash('after');a.dataset.ch='after';b.append(a)}return}
  if(step==='ask'){const x=el('button','btn solid',T.cB);x.type='button';x.disabled=!ready;x.onclick=()=>{step='sure';act();b.querySelector('button').focus();if(!mem.get('counted')&&!(DEMO>=0))write.ready()};b.append(x);return}
  say(T.cQ);const y=el('button','btn solid',T.cY),n=el('button','btn quiet',T.cN);y.type=n.type='button';
  n.onclick=()=>{step='ask';act()};
  y.onclick=async()=>{y.disabled=true;if(!mem.get('counted')||DEMO>=0)try{const was=total;if(DEMO>=0)total++;else{total=await counter.add(cur.id);mem.set('counted','1')}if(STARS&&csky){step='done';act();skyRise(was);return}$('num').dataset.done=1;showTotal()}catch{say(T.cX);return}step='done';act()};b.append(y,n)}

let csky=null,cskyK='',cskyNear=false,cskySeen=false,cskyOff=[],heroK='';
const offWords=(base,els)=>{const b=base.getBoundingClientRect(),out=[];for(const e of els){if(!e||e.hidden)continue;const r=document.createRange();r.selectNodeContents(e);for(const q of r.getClientRects())if(q.width>4)out.push([q.left-b.left-12,q.top-b.top-3,q.right-b.left+12,q.bottom-b.top+3])}return out},
  flipped=()=>getComputedStyle(csky).transform.startsWith('matrix(-1'),
  offLand=(back,front,flip)=>{const b=back.getBoundingClientRect(),out=[];for(const l of[back,front])for(const e of l.querySelectorAll('svg path,svg circle,svg ellipse,svg rect,svg polygon,svg use')){const q=e.getBoundingClientRect();if(q.height<1||q.top-b.top>b.height*.76)continue;
    const x0=q.left-b.left-3,x1=q.right-b.left+3;out.push([flip?b.width-x1:x0,q.top-b.top-3,flip?b.width-x0:x1,q.bottom-b.top+3])}return out};
function gild(){if(!STARS||!cur||!UI)return;const b=$('scene'),n=cur.quiet||!total?0:total;
  if(n&&b.clientWidth){const k=offWords(HERO,[$('where'),$('q1'),$('tag')]),kk=n+k.map(q=>q.map(Math.round)).join(';');if(b.dataset.n!==String(n)||kk!==heroK){heroK=kk;stars.paint(b,n,{keep:[...k,...offLand(b,$('sceneF'))]})}}else if(b.dataset.n!=='0')stars.paint(b,0);
  const c=$('count');if(!csky){if(typeof scenes!=='object')return;c.classList.add('gs');csky=el('div','csky');csky.setAttribute('aria-hidden','true');const a=el('div','scene'),f=el('div','scene fr'),x=el('div','cbox'),g=el('p','gl');
      a.id='sceneC';g.id='cS';x.append(...c.childNodes);csky.append(a,f);c.append(csky,x);$('cH').after(g);
      if(DEMO>=0)x.append(el('p','note demo','عرض للتجربة: العدد هنا ليس حقيقيا، والضغط لا يصل إلى العداد. · For trying only: this number is not real.'));
      document.fonts?.ready.then(gild);
      if('IntersectionObserver'in window){new IntersectionObserver(es=>{const e=es[es.length-1];cskyNear=e.isIntersecting;skyDraw()},{rootMargin:'700px 0px'}).observe(csky);new IntersectionObserver(es=>{const e=es[es.length-1];if(e.isIntersecting){cskySeen=true;skyDraw()}},{threshold:.4}).observe(csky)}else cskyNear=cskySeen=true;
      'ResizeObserver'in window&&new ResizeObserver(()=>requestAnimationFrame(skyDraw)).observe(csky)}
  const g=$('cS');g.textContent=UI.gs?.[0]||'';g.hidden=!total||!UI.gs;if(step!=='done')$('count').querySelector('.mine')?.remove();else{const m=$('count').querySelector('.mine');if(m){m.firstChild.textContent=UI.gs?.[1]||'';mineAt(m)}}
  skyDraw()}
function skyDraw(){if(!csky||!cskyNear||cur.quiet||!csky.clientWidth)return;const a=csky.firstChild,v=LANDS&&cur.view||'',k=[a.clientWidth,a.clientHeight,v,cur.scene==='himal'?cur.id:''].join();
  if(k!==cskyK){cskyK=k;$('count').querySelector('.mine')?.remove();scenes[3](a,{front:a.nextSibling,id:'C',still,kind:cur.scene,palms:cur.id==='in',view:v});a.dataset.n='';const fl=flipped();cskyOff=offLand(a,a.nextSibling,fl);
    const q=csky.getBoundingClientRect(),t=csky.nextSibling,u=t.getBoundingClientRect(),x0=u.left-q.left-14,x1=u.right-q.left+14;if(u.top<q.bottom-40)cskyOff.push([fl?q.width-x1:x0,parseFloat(getComputedStyle(t).paddingTop)-26,fl?q.width-x0:x1,q.height,64])}
  if(total===null||!cskySeen||a.dataset.n===String(total)||a.querySelector('.gx'))return;const o=$('num'),first=!o.dataset.done;o.dataset.done=1;stars.paint(a,total,first?{keep:cskyOff,grow:Math.min(3200,900+total*28),tell:putNum}:{keep:cskyOff});if(!first)putNum(total)}
function mineAt(m){const w=csky.clientWidth,X=parseFloat(m.style.left),b=m.firstChild,n=b.offsetWidth,c=csky.nextSibling,wide=getComputedStyle(c).textAlign==='start',rtl=wide&&flipped(),q=c.getBoundingClientRect(),
    lo=wide&&!rtl?q.right+8:8,hi=rtl?q.left-8:w-8,R=X+20+n<=hi,L=X-20-n>=lo,first=wide?!rtl:X<w/2,side=first?(R?'':L?' to':' un'):(L?' to':R?'':' un');
  m.className='mine'+side+(side===' un'&&parseFloat(m.style.top)>64?' up':'');b.style.left=side===' un'?Math.max(lo-X,Math.min(-n/2,hi-n-X))+'px':''}
function skyRise(was){const a=csky.firstChild,p=/translate\(([\d.-]+) ([\d.-]+)\) scale\(([\d.]+)\)/.exec(a.nextSibling.querySelector('.pn')?.getAttribute('transform')||'');cskyNear=cskySeen=true;$('num').dataset.done=1;
  if(!a.querySelector('.ly'))skyDraw();if(!p){a.dataset.n='';skyDraw();return}
  if(a.dataset.n!==String(was))stars.paint(a,was,{keep:cskyOff});const box=csky.getBoundingClientRect();if(box.top<56||box.bottom>innerHeight)csky.scrollIntoView({behavior:still?'auto':'smooth',block:'start'});
  const[x,y,k]=p.slice(1).map(Number);a.dataset.n=total;
  stars.rise(a,total,{x,y:y-104*k},s=>{putNum(total);$('num').classList.add('pop');gild();if(!UI.gs)return;
    const m=el('span','mine'),i=el('canvas');i.width=i.height=128;i.getContext('2d').drawImage(stars.face(),0,0);m.append(el('b','',UI.gs[1]),i);m.style.cssText=`left:${flipped()?a.clientWidth-s.x:s.x}px;top:${s.y}px`;$('count').append(m);mineAt(m)},cskyOff)}

const LANDS=true;
const MAILM=true,POST='salam@noor-ala-noor.com';let euro=false;
const byMail=()=>MAILM&&!cur.quiet&&!!(cur.mail||euro);
function tellMode(){const m=byMail();$('stform').hidden=m;$('stmail').hidden=!m;if(!m)return;
  $('ml').textContent=SU.ml;const a=$('f_mail');a.href='mailto:'+POST+'?subject='+encodeURIComponent(SU.ms);a.lastElementChild.textContent=POST;
  $('f_pv2').textContent=T.pv;$('f_pv2').href=$('f_pv').href}
const mine=()=>{try{return api&&JSON.parse(localStorage.getItem('story'))}catch{return null}};
const tell=k=>{$('f_msg').textContent=SU[k]};
async function loadShared(){try{const s=await atStart();if(s&&Array.isArray(s.stories)){api=true;shared=s.stories;euro=!!s.mail;return}
  const r=await fetch('/api/stories');if(r.ok&&/json/.test(r.headers.get('content-type'))){api=true;shared=await r.json()}}catch{}}
$('stform').onsubmit=async e=>{e.preventDefault();const v=$('f_vd').value.trim(),s={name:$('f_nm').value.trim(),text:$('f_tx').value.trim(),video:v,country:cur.id,lang,consent:$('f_ok').checked};
  if(!s.name||s.text.length<20||!s.consent||v&&!okVideo(v))return tell('err');$('f_go').disabled=true;
  try{const r=await write.send('/api/stories',s);if(!r.ok)throw 0;try{localStorage.setItem('story',JSON.stringify(await r.json()))}catch{}
    e.target.reset();$('f_del').hidden=!mine();tell('sent')}catch{tell('err')}$('f_go').disabled=!api};
$('stform').addEventListener('focusin',()=>write.ready());
$('f_del').onclick=async()=>{const m=mine();if(!m)return;const r=await fetch('/api/stories',{method:'DELETE',headers:{'content-type':'application/json'},body:JSON.stringify(m)}).catch(()=>0);if(!r.ok)return tell('err');mem.del('story');await loadShared();people();$('f_del').hidden=true;tell('deleted')};

let drawing=null;const render=()=>drawing=draw();
async function draw(){const me=++turn,rtl=lang==='ar',h=document.documentElement,br=cur.id==='br'&&lang==='pt',yet=learn(lang);if(yet){await yet;if(me!==turn)return}
  T=br?brazil(L.pt):L[lang];UI=br?brazil(U.pt):U[lang];SU=br?brazil(S.ui.pt):S.ui[lang];
  h.lang=lang;h.dir=rtl?'rtl':'ltr';document.title=(T.brand+' · '+T.q).replace(/[\u200b\u2060]/g,'').replace(/\u00a0/g,' ');dress(cur.id);drawLand();
  const called=()=>{const n=landName(cur);$('bLandT').textContent=$('cn').textContent=n;$('bLand').setAttribute('aria-label',T.pick+colon()+n);people()},late=doc?.lang!==lang,qm=(HALF[lang]||/[?؟,]\s|？(?=.)/).exec(T.q),cut=qm?qm.index:-1;
  $('bLangT').textContent=T.n.split(' (')[0];called();
  $('bFind').setAttribute('aria-label',UI.fd||'');$('bFindT').textContent=UI.fd||'';
  $('bLang').setAttribute('aria-label',UI.lang+colon()+T.n);$('rdL').setAttribute('aria-label',UI.lang);$('rdX').setAttribute('aria-label',UI.sp[1]);for(const x of document.querySelectorAll('.sheet .x,.cX'))x.setAttribute('aria-label',UI.sp[0]);
  $('q1a').textContent=tie(cut<0?T.q:T.q.slice(0,cut+1).trim());$('q1b').textContent=tie(cut<0?'':T.q.slice(cut+qm[0].length));$('tag').textContent=UI.tag||'';$('tag').parentNode.hidden=!UI.tag;tagFit();
  $('go').textContent=T.isH;$('go2').textContent=T.shH;$('go').href=hash('islam');$('go2').href=hash('enter');
  for(const k of['shH','shM','cH','cP','hpH','fwH'])$(k).textContent=T[k];
  for(const k of['hp','rd','fwK'])$(k).firstElementChild.textContent=T[k];
  $('fwK').href=rtl?KAMALI:'https://translate.google.com/translate?sl=ar&tl='+(GL[lang]||lang)+'&hl='+(GL[lang]||lang)+'&u='+encodeURIComponent(KAMALI);$('fwN').textContent=rtl?'':UI.gt||'';$('fwN').hidden=rtl||!UI.gt;
  $('shM').hidden=!T.shM;$('fnm').textContent=rtl||T.ab?'':T.brand;$('fnm').hidden=rtl||!!T.ab;footLines();accounts();
  $('pv').textContent=$('f_pv').textContent=T.pv;$('pv').href=$('f_pv').href='/'+(lang==='en'?'privacy':'privacy-'+lang)+'.html';
  {const w=$('who'),s=$('snd'),c=$('hp2'),q=cur.quiet;w.hidden=!UI.who;if(UI.who){w.textContent=UI.who[0];w.href=UI.who[1]}s.hidden=!UI.snd||!!q;if(UI.snd){s.textContent=UI.snd[0];s.href=UI.snd[1]}c.hidden=!UI.lc||!!q;if(UI.lc){c.firstElementChild.textContent=UI.lc[0];c.href=UI.lc[1]}}
  said();$('dLangH').textContent=UI.lang;$('dLandH').textContent=T.pick;$('srcH').textContent=UI.src;
  {const r=$('srcR');if(UI.rt){const at=link('mailto:'+POST,POST);at.removeAttribute('target');at.removeAttribute('rel');at.dir='ltr';r.replaceChildren(UI.rt[0],at,UI.rt[1])}r.hidden=!UI.rt}
  $('shH2').textContent=SU.shH;$('shP').textContent=SU.shP||'';for(const k of['nm','tx','vd','ok'])$('l_'+k).textContent=SU[k];$('f_go').textContent=SU.send;$('f_del').textContent=SU.del;$('f_go').disabled=!api;$('f_del').hidden=!mine();$('f_msg').textContent='';tellMode();
  $('count').hidden=$('tell').hidden=!!cur.quiet;
  pics();chans();dais();centres();showTotal();act();
  if(asking==='now'&&!chap){asking=true;pick()}
  const l=lang,f=cur.ed&&cur.lang===l?cur.ed:l,[d,o]=await Promise.all([cache[f]||get('/intro/'+f+'.json'),own[l]||get('/own/'+l+'.json').catch(()=>null)]);
  cache[f]=d;if(o)own[l]=o;if(me!==turn)return;doc=d;if(late){called();centres()}if(H&&doc.listen){if(snd.src)hearCard();hearState()}
  voxOff();vx=null;$('lightV').replaceChildren(voiced(item(doc.light),doc.light));if(UI.rq)$('rd').href=quranAt();
  const ab=own[l]?.c?.[cur.id];$('epi').replaceChildren(el('p','kick rv',landName(cur)),...(ab?[about(ab)]:[]),voiced(item(doc.cv[cur.v]),doc.cv[cur.v]),...(cur.w?[episode(cur.w)]:[]));
  if(RINGS){$('rd').hidden=true;rings()}else $('cards').replaceChildren(...chapters().map((c,i)=>{const k=card(c,i);if(!i)k.classList.add('first');return k}));
  const q=doc.by.q||'QuranEnc.com',li=(...x)=>{const i=el('li');i.append(...x);return i};
  $('srcL').replaceChildren(doc.by.own?li(doc.by.own[0],link('https://quranenc.com/'+(NOQE[lang]||lang)+'/home','QuranEnc.com'),doc.by.own[1]):li((QURAN[lang]||'Qur’an')+colon(),link(site()+doc.by.qk,q)),...(doc.by.e?[li((QURAN[lang]||'Qur’an')+colon(),link(site()+doc.by.e.qk,doc.by.e.q))]:[]),...(UI.st?[li(UI.st)]:[]),...(doc.by.t?[li(link(site()+doc.by.tk,doc.by.t))]:[]),...(doc.by.h?[li(link('https://hadeethenc.com/'+(doc.by.ha?'ar':lang)+'/',doc.by.h))]:[]),
    ...(doc.listen&&UI.au?[li(UI.au.h+colon(),link('https://audio.islamweb.net/audio/','audio.islamweb.net'),...(H?.r.some(r=>r.x)?[' · ',link(FAR,'mp3quran.net')]:[]))]:[]));
  if(chap){if(fill())openRd();else{chap=null;if(rd.open)rd.close()}}
  address(false);watch();onScroll();paint();glass();document.fonts?.ready.then(glass)}

function watch(){seen?.disconnect();const all=document.querySelectorAll('.rv:not(.in)');if(still||!('IntersectionObserver'in window)){all.forEach(n=>n.classList.add('in'));return}
  seen=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('in');seen.unobserve(e.target)}},{rootMargin:'0px 0px -6% 0px'});all.forEach(n=>seen.observe(n))}

const costly=()=>{const c=navigator.connection;return!!c&&'IntersectionObserver'in window&&(c.saveData||/^(slow-2g|2g|3g)$/.test(c.effectiveType))};
let farE=null;const nearer=()=>{const P=document.querySelectorAll('[data-far]');if(!farE)for(const e of P)e.removeAttribute('data-far');else for(const e of P)farE.observe(e)};
const farther=()=>{if(!costly())return;for(const e of document.querySelectorAll('main>section'))e.dataset.far='';farE=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.removeAttribute('data-far');farE.unobserve(e.target)}},{rootMargin:'0px 0px 110% 0px'})};

let tick=false;const tones=document.querySelectorAll('main [data-tone],footer[data-tone]'),far=(y,m)=>m>0?Math.min(1,y/m).toFixed(4):0;
function onScroll(){tick=false;const y=scrollY,vh=innerHeight,bar=$('bar');let tone='night';
  bar.classList.toggle('stuck',y>24);for(const s of tones)if(s.getBoundingClientRect().top<=58)tone=s.dataset.tone;bar.dataset.tone=tone;
  $('prog').style.setProperty('--p',far(y,document.documentElement.scrollHeight-vh));
  $('sun').style.setProperty('--s',Math.max(0,Math.min(1,(vh-$('dawn').getBoundingClientRect().top)/(vh*.9))).toFixed(3));
  if(!TOP&&y<vh*1.6)$('top').style.setProperty('--sy',y.toFixed(0));
  if(lines.length&&!still){const r=$('cap').getBoundingClientRect(),n=Math.round(Math.max(0,Math.min(1,(vh*.86-r.top)/(r.height+vh*.18)))*lines.length);lines.forEach((w,i)=>w.classList.toggle('on',i<n))}
  if(!still&&!TOP&&y<vh*1.2){const t=document.querySelector('.heroText');t.style.transform=`translateY(${(y*.1).toFixed(1)}px)`;t.style.opacity=Math.max(0,1-y/(vh*.75)).toFixed(3)}}
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});addEventListener('resize',()=>requestAnimationFrame(()=>{tagFit();room();onScroll();paint();fit()}));
const faces=()=>{tagFit();room();paint();fit(true)};
if(document.fonts){document.fonts.ready.then(faces);document.fonts.addEventListener&&document.fonts.addEventListener('loadingdone',()=>requestAnimationFrame(()=>{faces();fd?.lines()}))}
'ResizeObserver'in window&&new ResizeObserver(()=>requestAnimationFrame(paint)).observe($('scene'));
$('rdS').addEventListener('scroll',()=>{const s=$('rdS');$('rdP').style.setProperty('--p',far(s.scrollTop,s.scrollHeight-s.clientHeight))},{passive:true});

function sky(){const c=$('stars'),x=c.getContext('2d');let P=[],w=0,h=0,live=true,last=0;
  const draw=t=>{x.clearRect(0,0,w,h);for(const a of P){x.globalAlpha=(.3+.7*(.5+.5*Math.sin(a.p+t*.0011*a.v)))*(1-a.y/h*.6);x.fillStyle=a.g?'#ffe6ad':'#fff';x.beginPath();x.arc(a.x,a.y,a.r,0,6.2832);x.fill()}};
  const size=()=>{const r=Math.min(devicePixelRatio||1,2);if(!dressed()||c.clientWidth===w&&c.clientHeight===h)return;w=c.clientWidth;h=c.clientHeight;c.width=w*r;c.height=h*r;x.setTransform(r,0,0,r,0,0);
    let s=11;const R=()=>(s=s*16807%2147483647)/2147483647;P=Array.from({length:Math.round(w*h/4600)},()=>({x:R()*w,y:R()*h*.86,r:.35+R()*1.15,p:R()*6.28,v:.5+R()*1.3,g:R()<.2}));draw(0)};
  const loop=t=>{if(live&&t-last>50){last=t;draw(t)}requestAnimationFrame(loop)};
  size();addEventListener('resize',size);if(still||!('IntersectionObserver'in window))return;
  new IntersectionObserver(es=>{const e=es[es.length-1];live=e.isIntersecting}).observe(c);requestAnimationFrame(loop)}

const INDIA=['hi','bn','ta','te','ml'];
const landName=c=>{const d=doc?.lang===lang?doc:{};return lang==='ar'?c.arn:lang==='en'?c.en||c.name:cur.id==='br'&&d.cb?.[c.id]||d.cn?.[c.id]||c.name};
const HALF={el:/;\s/,es:/ (?=y por qué )/,uk:/ (?=і навіщо )/,pl:/ (?=i dlaczego )/};
const DIALECT={nb:'no',nn:'no',fil:'tl'},tongue=x=>{const t=String(x).toLowerCase().split('-')[0];return DIALECT[t]||t};
function langs(){const all=LANGS.filter(l=>!HIDDEN.has(l)||l===lang||cur.trial&&l===cur.lang),near=ENTRY?[...new Set([...(navigator.languages||[navigator.language]).map(tongue),...(cur.id==='in'?INDIA:[cur.lang])])].filter(l=>all.includes(l)):[];
  $('langs').replaceChildren(...[...near,...all.filter(l=>!near.includes(l))].map((l,i)=>{const b=el('button','',L[l].n);b.type='button';b.lang=l;b.style.setProperty('--i',i);if(near.includes(l))b.dataset.near='';
    if(l===lang)b.setAttribute('aria-current','true');b.onclick=()=>choose(l,b);return b}));near.forEach(soon);
  if(!navigator.onLine&&canKeep)for(const b of $('langs').children)if(!L[b.lang].brand)caches.match(at('/words/'+b.lang+'.json'),{ignoreVary:true}).then(r=>{b.disabled=!r})}
const soon=l=>{learn(l)?.catch(()=>{})},texts=l=>{soon(l);if(!cache[l]&&!(cur.ed&&cur.lang===l))get('/intro/'+l+'.json').catch(()=>{});if(!own[l])get('/own/'+l+'.json').catch(()=>{})};
let wish=0;
function choose(l,b){const me=++wish,on=()=>{$('dLang').close();setLang(l)},w=learn(l);for(const x of $('langs').children)x.classList.toggle('wait',!!w&&x===b);if(!w){on();return}texts(l);
  w.then(()=>{if(me===wish&&$('dLang').open)on()},()=>{if(me===wish)b.classList.remove('wait')})}
$('langs').addEventListener('pointerdown',e=>{const l=e.target.closest('button')?.lang;if(l)soon(l)});
function pick(){const d=$('dLang');voxOff();langs();d.showModal();home()}
const open=l=>LANGS.includes(l)&&!HIDDEN.has(l),base=c=>ENTRY?'en':speech(c);
const plain=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[łđøı]/g,x=>({ł:'l',đ:'d',ø:'o',ı:'i'})[x]);
function lands(){const q=plain($('q').value.trim());
  $('lands').replaceChildren(...C.filter(c=>(!c.trial||c===cur)&&plain([landName(c),c.name,c.en||'',c.arn,L[c.lang].n].join(' ')).includes(q)).map(c=>{const n=landName(c),b=el('button','',n);b.type='button';
    if(c.name!==n){const s=el('small','',c.name);s.lang=c.lang;b.append(s)}if(c===cur)b.setAttribute('aria-current','true');b.onclick=()=>{$('dLand').close();setLand(c.id)};return b}))}
const speech=c=>LANGS.includes(c.lang)&&(!HIDDEN.has(c.lang)||c.trial)?c.lang:'en';
const first=c=>c.id==='in'?(navigator.languages||[navigator.language]).map(tongue).find(l=>INDIA.includes(l)&&open(l))||'en':speech(c);
function address(push,a){const u=new URL(location);u.searchParams.delete('app');if(lang===base(cur))u.searchParams.delete('l');else u.searchParams.set('l',lang);u.hash=hash(chap);history[push?'pushState':'replaceState']({d:pushed,...(push?a:{a:history.state?.a})},'',u)}
function setLang(l){lang=l;if(!HIDDEN.has(l))mem.set('lang',l);render()}
function setLand(id){const c=C.find(c=>c.id===id)||cur,k=mem.get('lang'),l=ENTRY?HIDDEN.has(lang)?open(k)?k:'en':lang:!k||HIDDEN.has(lang)?first(c):lang,me=++wish,on=()=>{if(me!==wish)return;cur=c;if(!c.trial)mem.set('country',c.id);lang=l;render();scrollTo(0,0)},w=learn(l);w?w.then(on,()=>{}):on()}
$('bLang').onclick=$('rdL').onclick=()=>pick();
$('bFind').onclick=()=>show(FINDS,true);addEventListener('resize',()=>UI&&glass());
if(ENTRY){const d=$('dLang'),l=$('langs');d.className='drop';$('dLangH').before(icon('i-globe'));l.tabIndex=-1;l.autofocus=true}
$('dLang').addEventListener('close',()=>{if(asking){asking=false;if(open(lang))mem.set('lang',lang)}home()});
$('bLand').onclick=$('where').onclick=()=>{voxOff();$('q').value='';lands();$('dLand').showModal()};
$('q').oninput=lands;$('q').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('lands').querySelector('button')?.click()}};
for(const d of document.querySelectorAll('dialog:not(.reader)'))d.onclick=e=>{if(e.target===d)d.close()};
$('rdX').onclick=()=>fdUp()||shut();rd.addEventListener('cancel',e=>{e.preventDefault();fdUp()||shut()});rd.addEventListener('close',()=>{ans=fd=null;if(!ENTRY)snd.pause();stopClip(rd);home()});
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||e.metaKey||e.ctrlKey)return;
  if(a.dataset.ch){e.preventDefault();show(a.dataset.ch,!rd.open);return}
  const h=a.getAttribute('href');if(h?.startsWith('#')){e.preventDefault();$(h.slice(1))?.scrollIntoView({behavior:still?'auto':'smooth',block:'start'})}});
addEventListener('popstate',()=>C&&route());

(async()=>{sky();farther();
  const four=['countries','core','ui2','stories'],Q=new URLSearchParams(location.search),early=[tongue(Q.get('l')||''),mem.get('lang'),tongue(Q.get('app')||''),'en'].find(l=>LANGS.includes(l));
  if(FILES['/words/'+early+'.json'])for(const f of['words','own',...(early==='es'?[]:['intro'])])get('/'+f+'/'+early+'.json').catch(()=>{});
  [C,L,U,S,H]=FILES['/start.json']?await take(FILES['/start.json']).then(d=>[...four.map(f=>d[f]),d.listen]):await Promise.all([...four.map(f=>take('/'+f+'.json')),take('/listen.json').catch(()=>null)]);
  if(H?.r?.length){hr=H.r[0];hv=H.a}else H=null;
  const by=x=>C.find(c=>c.id===x),free=x=>{const c=by(x);return c&&!c.trial?c:undefined},[h,ch]=spot(location.hash.length>1?location.hash:location.pathname),qs=new URLSearchParams(location.search),ask=tongue(qs.get('l')||''),fresh=ENTRY&&qs.has('fresh'),app=tongue(qs.get('app')||'');let here=null;
  if(!by(h)&&!free(mem.get('country')))try{const far=(async()=>{const s=await atStart();if(s)return s.country;const r=await fetch('/api/where');return r.ok?(await r.json()).country:null})();here=(await(kept()?Promise.race([far,hold(2500)]):far))?.toLowerCase()}catch{}
  const nav=navigator.language.toLowerCase().split('-');nav[0]=tongue(nav[0]);
  const known=by(h)||free(mem.get('country'))||free(here)||free(nav[1])||C.find(c=>!c.trial&&(c.lang===nav[0]||c.id==='in'&&INDIA.includes(nav[0])));cur=known||by('gb');
  const chose=fresh?null:mem.get('lang')||(mem.get('arabic')==='1'?'ar':null);
  asking=ENTRY&&!LANGS.includes(ask)&&!open(app)&&!(APP&&open(chose))&&'now';
  lang=LANGS.includes(ask)?ask:open(chose)?chose:open(app)?app:ENTRY?'en':!known&&open(nav[0])?nav[0]:by(h)?speech(cur):first(cur);chap=ch||null;
  {const k=kept();if(k&&canKeep&&!k.l.includes(lang)&&!(navigator.onLine?await(learn(lang)?.then(()=>true,()=>false)??true):await caches.match(at('/words/'+lang+'.json'),{ignoreVary:true})))lang=k.l[k.l.length-1]}
  render();for(let d;d!==drawing;)await(d=drawing);nearer();
  if(ENTRY&&H){chip();off=!fresh&&mem.get('hush')==='1';home();if(off)cui.w.classList.add('min');else{armed=true;begin()}hearState()}
  if(asking==='now'){asking=true;pick()}
  if(canKeep){if(kept())appLink();keepOn(open(app)?app:'');offline()}
  await loadShared();tellMode();if(shared.length){people();if(chap===TALES&&rd.open)fill()}$('f_go').disabled=!api;$('f_del').hidden=!mine();
  total=await counter.init();if(DEMO>=0)total=Math.min(DEMO,1e5);ready=true;showTotal();act();
  const goal=ch==='count'&&!cur.quiet?'count':ch==='help'?'help':'';if(goal){if(goal==='count'&&step==='ask'&&total!==null){step='sure';act()}const to=()=>$(goal).scrollIntoView({behavior:'instant',block:goal==='count'?'center':'start'}),ro=new ResizeObserver(to),end=()=>ro.disconnect();ro.observe(document.body);setTimeout(end,4000);['wheel','touchstart','pointerdown','keydown'].forEach(e=>addEventListener(e,end,{once:true,passive:true}))}})();
}
