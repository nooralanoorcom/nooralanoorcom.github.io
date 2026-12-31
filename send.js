(()=>{'use strict';
const D=document,$=i=>D.getElementById(i),R=D.documentElement;R.dataset.ran=1;R.classList.add('js');
const OWN=$('tx')?JSON.parse($('tx').content.textContent):null,W=OWN?OWN.w:SEND.w,bare=s=>s.replace(/[\u200b\u2060]/g,''),
  sorted=(a,k)=>{const q=new Intl.Collator(R.lang);return a.sort((x,y)=>(k?x[k]-y[k]:0)||q.compare(bare(x[k?2:1]),bare(y[k?2:1])))},
  C=OWN?sorted(SEND.c.map(c=>[c[0],c[1],OWN.c[c[0]],...c.slice(3)]),4):SEND.c,L=OWN?sorted(SEND.l.map(l=>[l[0],OWN.l[l[0]],...l.slice(2)])):SEND.l,
  HOME='https://noor-ala-noor.com',FACE=getComputedStyle(D.body).fontFamily,calm=matchMedia('(prefers-reduced-motion:reduce)'),touch=matchMedia('(pointer:coarse)');
const el=(t,c,x)=>{const e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const rad=Math.PI/180,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
let mine=null;

const sky=$('sky');
function night(){const b=sky.getBoundingClientRect(),q=Math.min(devicePixelRatio||1,2),w=Math.round(b.width*q),h=Math.round(b.height*q);if(!w||sky.width===w&&sky.height===h)return;
  sky.width=w;sky.height=h;const x=sky.getContext('2d');let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
  for(let i=Math.round(b.width*b.height/3400);i--;){const r=(.35+rnd()*rnd()*1.15)*q,g=rnd()<.16;x.globalAlpha=.16+rnd()*.62;x.fillStyle=g?'#ffe2a6':'#dfe6ff';x.beginPath();x.arc(rnd()*w,rnd()*h,r,0,7);x.fill()}}

const box=$('earth'),gc=$('gl'),oc=$('ov'),ox=oc.getContext('2d'),FULL=1.25;
const VS='#version 300 es\nin vec2 a;out vec2 p;void main(){p=a*1.25;gl_Position=vec4(a,0.,1.);}';
const FS=`#version 300 es
precision highp float;
uniform sampler2D T;uniform vec2 V;uniform vec3 P;uniform float S,H,G,U;in vec2 p;out vec4 o;
const vec3 SUN=vec3(-.220,.677,-.702);                          // the sun is still behind the upper edge
float hash(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
void main(){
  float r=length(p),z=sqrt(max(1.-r*r,0.)),cl=cos(V.y),sl=sin(V.y);vec3 n=vec3(r>1.?p/r:p,z);
  float gy=n.y*cl+n.z*sl,q=-n.y*sl+n.z*cl;vec3 w=vec3(n.x,gy,q);
  vec2 t=vec2((V.x+atan(n.x,q))/6.2831853+.5,(1.4660766-asin(clamp(gy,-1.,1.)))/2.5132741),dx=dFdx(t),dy=dFdy(t);
  dx.x=fract(dx.x+.5)-.5;dy.x=fract(dy.x+.5)-.5;dx.y*=.5;dy.y*=.5;                       // no seam where the map's two ends meet
  float in_=step(0.,t.y)*step(t.y,1.),y=clamp(t.y,.001,.999)*.5;
  float land=textureGrad(T,vec2(t.x,y),dx,dy).r*in_,town=textureGrad(T,vec2(t.x,.5+y),dx,dy).r*in_;
  vec2 e=normalize(SUN.xy);float up=dot(p/max(r,.001),e),day=smoothstep(-.45,1.,up),h=max(r-1.,0.);
  // the air around the globe: blue, and gold where the day is coming
  float halo=exp(-h*mix(20.,8.5,day))*mix(.20,.92,day*day)*(1.-smoothstep(.150,.246,h));vec3 c=mix(vec3(.17,.31,.90),vec3(1.,.79,.46),pow(day,5.))*halo;float a=halo*.80;
  // the globe itself
  float sun=dot(n,SUN),lit=smoothstep(-.12,.30,sun);
  vec3 b=mix(mix(vec3(.026,.046,.156),vec3(.10,.24,.56),lit),mix(vec3(.090,.128,.340),vec3(.42,.50,.68),lit),land)*(.66+.42*z);
  b+=vec3(.34,.42,.74)*smoothstep(.10,.50,land)*(1.-smoothstep(.50,.92,land))*.26;       // a thread of light along the coast
  float k=hash(floor(t*vec2(900.,360.))),g=town*(.86+.14*sin(S*(.7+k*1.7)+k*40.))*(1.-lit*.86);
  float d=acos(clamp(dot(w,P),-1.,1.)),ring=H<0.?0.:exp(-pow((d-H)/(.075+H*.05),2.))*(1.-smoothstep(1.1,2.3,H)),near=G*exp(-d*d*26.);
  g*=1.+ring*2.8+near*.9;
  b+=vec3(1.,.70,.28)*g*1.25+vec3(1.,.93,.78)*g*g*1.2+vec3(1.,.74,.36)*(ring*(.055+.11*land)+near*(.05+.12*land));
  b+=mix(vec3(.10,.22,.74),vec3(1.,.78,.46),pow(day,6.))*pow(1.-z,2.7)*mix(.50,1.35,day);
  float in2=1.-smoothstep(1.-U*1.2,1.+U*.4,r);c=mix(c,b,in2);a=mix(a,1.,in2);
  // the first light on the edge
  float s=length(p-e);float sh=exp(-s*7.)*.62+exp(-s*24.)*.95+exp(-abs(r-1.)*75.)*pow(day,8.)*.80;sh*=.94+.06*sin(S*.8);c+=vec3(1.,.90,.70)*sh*(1.-smoothstep(.150,.246,h));c=min(c,1.);
  o=vec4(c,clamp(max(a,max(c.r,max(c.g,c.b))),0.,1.));}`;
const REST=[17*rad,25*rad];
let gl=null,un={},view=REST.slice(),base=REST[0],turn=null,wave=-1,glow=0,held=null,spin=0,left=0,seen=true,raf=0,last=0,clock=0,side=0,dpr=1,hover=null,live=false;
function start(img){
  try{gl=gc.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,powerPreference:'low-power'})}catch{gl=null}
  if(!gl)return false;
  const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x},pr=gl.createProgram();
  gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){gl=null;return false}
  gl.useProgram(pr);for(const n of'TVPSHGU')un[n]=gl.getUniformLocation(pr,n);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,gl.RED,gl.UNSIGNED_BYTE,img);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.generateMipmap(gl.TEXTURE_2D);
  const an=gl.getExtension('EXT_texture_filter_anisotropic');if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,4);
  return!gl.getError()}
function size(){const b=box.clientWidth;dpr=Math.min(devicePixelRatio||1,2);side=b;const n=Math.round(b*dpr);if(gc.width!==n){gc.width=gc.height=n;oc.width=oc.height=n}wake()}
const spot=(lon,lat)=>{const f=lat*rad,m=lon*rad-view[0],c=Math.cos(f),s=Math.sin(f),k=side/2/FULL;return{x:side/2+c*Math.sin(m)*k,y:side/2-(Math.cos(view[1])*s-Math.sin(view[1])*c*Math.cos(m))*k,z:Math.sin(view[1])*s+Math.cos(view[1])*c*Math.cos(m)}};
const dot=(()=>{const c=D.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,248,226,1)');g.addColorStop(.16,'rgba(255,226,160,.95)');g.addColorStop(.38,'rgba(240,190,96,.34)');g.addColorStop(1,'rgba(240,190,96,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return c})();
function khatim(x,y,r,a){ox.save();ox.translate(x,y);ox.beginPath();for(let i=0;i<16;i++){const q=i*Math.PI/8+a,k=i%2?r*.7654:r;ox[i?'lineTo':'moveTo'](Math.sin(q)*k,-Math.cos(q)*k)}ox.closePath();ox.fill();ox.restore()}
function name(p,text){text=bare(text);ox.font=`800 ${side>520?22:18}px ${FACE}`;ox.textAlign='center';ox.textBaseline='middle';ox.direction=R.dir;const y=p.y+(side>520?34:29),h=ox.measureText(text).width/2+4,x=2*h<side?clamp(p.x,h,side-h):side/2;
  ox.shadowColor='rgba(3,5,24,.95)';ox.shadowBlur=7*dpr;ox.fillStyle='#fff1cb';for(let i=0;i<3;i++)ox.fillText(text,x,y,side-8);ox.shadowBlur=0}
function paint(){
  const P=mine?[mine.lon,mine.lat]:[0,0],m=P[0]*rad-view[0],f=P[1]*rad;
  if(gl){gl.viewport(0,0,gc.width,gc.height);gl.uniform2f(un.V,view[0],view[1]);gl.uniform3f(un.P,Math.cos(f)*Math.sin(m),Math.sin(f),Math.cos(f)*Math.cos(m));gl.uniform1f(un.S,clock%900);gl.uniform1f(un.H,wave);gl.uniform1f(un.G,mineRow()?glow:0);gl.uniform1f(un.U,2*FULL/gc.width);gl.drawArrays(gl.TRIANGLES,0,3)}
  ox.setTransform(dpr,0,0,dpr,0,0);ox.clearRect(0,0,side,side);
  for(let i=0;i<C.length;i++){const c=C[i];if(mine&&mine.k==='c'&&mine.id===c[0])continue;const p=spot(c[5],c[6]);if(p.z<.06)continue;
    const on=hover===c,r=(side>520?8.5:6.8)*(on?1.8:1)*(1+.13*Math.sin(clock*1.3+i*2.4));ox.globalAlpha=clamp(p.z*2.6,0,1)*(mine&&!on?.55:.95);ox.drawImage(dot,p.x-r,p.y-r,2*r,2*r)}
  ox.globalAlpha=1;
  if(mineRow()){const p=spot(mine.lon,mine.lat);if(p.z>.03&&glow>0){const s=(side>520?1.25:1)*glow,b=1+.06*Math.sin(clock*2.1);const a=clamp(p.z*3,0,1);ox.globalAlpha=a*.62;ox.drawImage(dot,p.x-46*s*b,p.y-46*s*b,92*s*b,92*s*b);ox.globalAlpha=a;
    ox.fillStyle='rgba(74,45,4,.55)';khatim(p.x,p.y,14.6*s,clock*.12);ox.shadowColor='rgba(255,206,110,.9)';ox.shadowBlur=10*dpr;ox.fillStyle='#fff0c4';khatim(p.x,p.y,12.6*s,clock*.12);ox.shadowBlur=0;if(glow>.55){ox.globalAlpha*=clamp((glow-.55)*2.4,0,1);name(p,mine.say)}ox.globalAlpha=1}}
  if(hover&&hover!==mineRow()){const p=spot(hover[5],hover[6]);if(p.z>.06)name(p,hover[2])}}
const mineRow=()=>mine&&mine.k==='c'?C.find(c=>c[0]===mine.id):null;
function frame(now){raf=0;if(!seen||D.hidden)return;
  const dt=Math.min((now-last)/1000||0,.1);
  if(!turn&&!held&&!spin&&wave<0&&dt<.030){raf=requestAnimationFrame(frame);return}
  last=now;clock+=dt;
  if(!gl)turn=null;
  if(turn){const x=clamp((now-turn.at)/turn.ms,0,1),e=ease(x);view[0]=turn.from[0]+turn.by[0]*e;view[1]=turn.from[1]+turn.by[1]*e;
    if(mine&&x>.62)glow=Math.max(glow,ease(clamp((x-.62)/.38,0,1)));
    if(x===1){base=view[0];left=clock;turn=null;if(mine)wave=0}}
  else if(!held){
    if(Math.abs(spin)>.02){view[0]+=spin*dt;spin*=Math.pow(.05,dt);base=view[0];left=clock}else{spin=0;if(gl&&!calm.matches){const s=clock-left;view[0]=base+(mine?.05:.30)*Math.sin(s*.22)}}}
  if(wave>=0){wave+=dt*1.05;if(wave>2.4)wave=-1}
  paint();if(!calm.matches||turn||held||wave>=0||spin)raf=requestAnimationFrame(frame)}
function wake(){if(live&&!raf&&seen&&!D.hidden){last=performance.now();raf=requestAnimationFrame(frame)}}
function go(m){const to=m.k==='l'?REST:[m.lon*rad,clamp(m.lat*.86,-34,50)*rad];let by=(to[0]-view[0])%(2*Math.PI);if(by>Math.PI)by-=2*Math.PI;if(by<-Math.PI)by+=2*Math.PI;
  glow=0;wave=-1;spin=0;hover=null;
  if(!gl&&live){glow=1;paint();return}
  if(calm.matches||!live){view=[view[0]+by,to[1]];base=view[0];left=clock;glow=1;turn=null;if(live)paint();return}
  turn={from:view.slice(),by:[by,to[1]-view[1]],at:performance.now(),ms:1150+Math.min(700,Math.abs(by)*260)};wake()}

const nearest=(x,y,most)=>{let best=null,d=most;for(const c of C){const p=spot(c[5],c[6]);if(p.z<.10)continue;const q=Math.hypot(p.x-x,p.y-y);if(q<d){d=q;best=c}}return best};
const at=e=>{const b=box.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
box.addEventListener('pointerdown',e=>{if(!live||e.button)return;const[x,y]=at(e);if(Math.hypot(x-side/2,y-side/2)>side/2/FULL*1.03)return;held={x,y,x0:x,y0:y,t:performance.now(),v:view.slice(),far:0,id:e.pointerId,mouse:e.pointerType==='mouse'};turn=null;spin=0;if(mine)glow=1;try{box.setPointerCapture(e.pointerId)}catch{}wake()});
box.addEventListener('pointermove',e=>{if(!live)return;const[x,y]=at(e);
  if(held&&e.pointerId===held.id){const k=1.15/(side/2/FULL),now=performance.now();held.far=Math.max(held.far,Math.hypot(x-held.x0,y-held.y0));if(!gl)return;const was=view[0];view[0]=held.v[0]-(x-held.x0)*k;if(held.mouse)view[1]=clamp(held.v[1]+(y-held.y0)*k,-40*rad,62*rad);const dt=(now-held.t)/1000;if(dt>.004){spin=clamp((view[0]-was)/dt,-4,4)*.6+spin*.4;held.t=now}return}
  if(e.pointerType==='mouse'){const h=nearest(x,y,16);if(h!==hover){hover=h;box.style.cursor=h?'pointer':'';if(calm.matches)paint();else wake()}}});
const drop=e=>{if(!held||e.pointerId!==held.id)return;const h=held;held=null;base=view[0];left=clock;if(performance.now()-h.t>90)spin=0;
  if(e.type==='pointerup'&&h.far<9){spin=0;const c=nearest(h.x,h.y,h.mouse?20:36);if(c)choose(ofC(c))}wake()};
box.addEventListener('pointerup',drop);box.addEventListener('pointercancel',drop);box.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!held&&hover){hover=null;box.style.cursor='';if(calm.matches&&live)paint()}});

const ofC=c=>({k:'c',id:c[0],l:c[1],say:c[2],own:c[3],lon:c[5],lat:c[6],link:`${HOME}/${c[0]}?l=${c[1]}`,ask:SEND.at[c[0]]||SEND.q[c[1]],card:`/cards/${c[0]}.jpg`,pic:`/share/${c[0]}.jpg`});
const ofL=l=>({k:'l',id:l[0],l:l[0],say:l[1],own:l[2],lon:REST[0]/rad,lat:REST[1]/rad,care:!!l[3],link:`${HOME}/?l=${l[0]}`,ask:SEND.q[l[0]],card:`/cards/l-${l[0]}.jpg`,pic:`/cards/l-${l[0]}.jpg`});
const full=m=>bare(m.ask)+'\n'+m.link;
let glide=0;const stay=()=>{clearTimeout(glide);glide=0};for(const t of['wheel','touchmove','keydown'])addEventListener(t,stay,{passive:true});
function choose(m,quiet){mine=m;file=null;const h=SEND.h[m.l],rtl=m.l==='ar',msg=$('msg');
  const p=$('pick').querySelector('span');p.textContent='';p.append(el('b','',m.say),' ',el('small','',W.change));
  msg.lang=m.l;msg.dir=rtl?'rtl':'ltr';const im=$('mp');im.src=m.card;$('mt').textContent=h[0];$('md').textContent=h[1];$('mq').textContent=m.ask;$('mu').textContent=m.link.replace('https://','');
  D.querySelector('.mean').hidden=m.l===R.lang;$('care').hidden=!m.care;
  $('bWa').href='https://wa.me/?text='+encodeURIComponent(full(m));$('bTg').href='https://t.me/share/url?url='+encodeURIComponent(m.link)+'&text='+encodeURIComponent(bare(m.ask));$('bOpen').href=m.link;
  $('bPic').classList.remove('ok');$('bCopy').classList.remove('ok');$('bCopy').querySelector('span').textContent=W.copy;$('out').hidden=false;
  try{history.replaceState(null,'','#'+(m.k==='l'?'l-':'')+m.id)}catch{}
  const kit=$('kitl');if(kit)kit.hash=m.k==='l'?'':m.id;
  go(m);stay();
  const down=()=>{const o=$('out');o.scrollIntoView({block:innerHeight<720?'start':'center',behavior:calm.matches?'auto':'smooth'});const t=o.querySelector('h2');t.tabIndex=-1;t.focus({preventScroll:true})};
  if(!quiet){$('said').textContent='';if(calm.matches||!live||!gl)down();else glide=setTimeout(down,2300)}}

const sheet=!!navigator.share&&touch.matches;$('bSend').hidden=!sheet;$('bWa').hidden=$('bTg').hidden=sheet;
async function copy(text,b,done){let ok=true;try{await navigator.clipboard.writeText(text)}catch{const t=el('textarea');t.value=text;t.readOnly=true;t.style.cssText='position:fixed;top:0;left:0;opacity:0;font-size:16px';D.body.append(t);t.select();t.setSelectionRange(0,text.length);try{ok=D.execCommand('copy')}catch{ok=false}t.remove()}
  if(!ok)return;const s=b.querySelector('span');s.textContent=done;b.classList.add('ok');$('said').textContent='';setTimeout(()=>$('said').textContent=done,60);clearTimeout(b.t);b.t=setTimeout(()=>{s.textContent=W.copy;b.classList.remove('ok')},2600)}
$('bSend').onclick=async()=>{try{await navigator.share({text:full(mine)})}catch(e){if(e.name!=='AbortError')location.href='https://wa.me/?text='+encodeURIComponent(full(mine))}};
$('bCopy').onclick=e=>copy(mine.link,e.currentTarget,W.copied);
let file=null,want=null;const asFile=m=>'noor-ala-noor-'+m.id+'.jpg',sheets=sheet&&!!navigator.canShare&&(()=>{try{return navigator.canShare({files:[new File(['x'],'x.jpg',{type:'image/jpeg'})]})}catch{return false}})();
const fetchPic=()=>{if(!sheets||!mine||want===mine)return;const m=want=mine;fetch(m.pic).then(r=>r.ok?r.blob():Promise.reject()).then(b=>{if(mine===m)file=new File([b],asFile(m),{type:'image/jpeg'})}).catch(()=>{if(want===m)want=null})};
const saveAs=()=>{const a=el('a');a.href=mine.pic;a.download=asFile(mine);D.body.append(a);a.click();a.remove()};
$('bPic').addEventListener('pointerdown',fetchPic);
$('bPic').onclick=async()=>{if(!sheets)return saveAs();fetchPic();for(let i=0;i<30&&!file&&want;i++)await new Promise(f=>setTimeout(f,60));
  if(!file)return saveAs();try{await navigator.share({files:[file]})}catch(e){if(e.name!=='AbortError')saveAs()}};

const list=$('list'),ll=$('ll'),find=$('find'),tC=$('tC'),tL=$('tL'),oth=$('oth');let tab='c';
const BASE={đ:'d',ð:'d',ł:'l',ø:'o',ı:'i',ß:'ss',æ:'ae',œ:'oe'},
  plain=s=>bare(s).normalize('NFKD').replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[ؤئ]/g,'ء').toLowerCase()
    .replace(/[đðłøıßæœ]/g,c=>BASE[c]).replace(/[\u30a1-\u30f6]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)),
  words=s=>plain(s).split(/[\s()（）,،·・&’'‘/-]+/).filter(Boolean),both=s=>words(s).flatMap(w=>w.length>3&&w.startsWith('ال')?[w,w.slice(2)]:[w]);
const rowsC=C.map(c=>({m:ofC(c),part:c[4],t:both(c[2]+' '+c[3]+' '+(SEND.as[c[0]]||'')+' '+SEND.en[0][c[0]])})),rowsL=L.map(l=>({m:ofL(l),part:0,t:both(l[1]+' '+l[2]+' '+SEND.en[1][l[0]])}));
const button=r=>{const b=el('button');b.type='button';b.append(el('span','',r.m.say));if(bare(r.m.own)!==bare(r.m.say)){const o=el('bdi','',r.m.own);o.lang=r.m.l;b.append(o)}if(mine&&mine.k===r.m.k&&mine.id===r.m.id)b.setAttribute('aria-current','true');b.onclick=()=>{shut();choose(r.m)};return b};
function fill(){const q=words(find.value),all=tab==='c'?rowsC:rowsL,by=f=>all.filter(r=>q.every(w=>r.t.some(t=>f(t,w))));let hit=by((t,w)=>t.startsWith(w));if(!hit.length)hit=by((t,w)=>t.includes(w));ll.textContent='';ll.scrollTop=0;
  if(!hit.length)ll.append(el('p','no',W.none));
  else for(const p of[...new Set(hit.map(r=>r.part))]){if(tab==='c')ll.append(el('h3','',W.cont[p]));const g=el('div','gr');g.append(...hit.filter(r=>r.part===p).map(button));ll.append(g)}}
function show(t){tab=t;tC.setAttribute('aria-selected',t==='c');tL.setAttribute('aria-selected',t==='l');tC.tabIndex=t==='c'?0:-1;tL.tabIndex=t==='l'?0:-1;ll.setAttribute('aria-labelledby',t==='c'?'tC':'tL');find.placeholder=t==='c'?W.find:W.findl;find.setAttribute('aria-label',find.placeholder);find.value='';oth.hidden=t==='l';fill()}
const shut=()=>{if(list.close)list.close();else list.removeAttribute('open');R.classList.remove('lock')};
$('pick').onclick=()=>{stay();show(mine?mine.k:'c');R.classList.add('lock');if(list.showModal)list.showModal();else list.setAttribute('open','');(tab==='c'?tC:tL).focus({preventScroll:true});const cur=ll.querySelector('[aria-current]');if(cur)cur.scrollIntoView({block:'center'})};
tC.onclick=()=>show('c');tL.onclick=oth.onclick=()=>{show('l');tL.focus({preventScroll:true})};
for(const b of[tC,tL])b.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(tab==='c'?'l':'c');(tab==='c'?tC:tL).focus()}};
$('lx').onclick=shut;list.addEventListener('close',()=>R.classList.remove('lock'));list.addEventListener('click',e=>{if(e.target===list)shut()});find.oninput=fill;
const tongues=$('dLang'),off=()=>{if(tongues.close)tongues.close();else tongues.removeAttribute('open');R.classList.remove('lock')};
$('bLang').onclick=()=>{stay();R.classList.add('lock');if(tongues.showModal)tongues.showModal();else tongues.setAttribute('open','');const c=tongues.querySelector('[aria-current]');c.focus({preventScroll:true});c.scrollIntoView({block:'center'})};
$('lgx').onclick=off;tongues.addEventListener('close',()=>R.classList.remove('lock'));tongues.addEventListener('click',e=>{if(e.target===tongues)off();const a=e.target.closest('a');if(a)a.hash=location.hash});
find.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();const b=ll.querySelectorAll('button');if(b.length===1)b[0].click();else find.blur()}};

const GEO=[[16,[4,6,2],2],[12,[3,4,5],2],[16,[4,7],1],[12,[3,5,2],1],[8,[2,3],2]],gcd=(a,b)=>b?gcd(b,a%b):a;
D.querySelectorAll('.med').forEach((m,i)=>{const[n,ks,f]=GEO[i%GEO.length],pt=i=>{const a=2*Math.PI*i/n-Math.PI/2;return(50+47.4*Math.cos(a)).toFixed(2)+' '+(50+47.4*Math.sin(a)).toFixed(2)};let x='<circle cx="50" cy="50" r="49.4" class="ob"/>';
  ks.forEach((k,j)=>{let d='';const c=gcd(n,k);for(let q=0;q<c;q++){d+='M'+pt(q);for(let i=1;i<n/c;i++)d+='L'+pt(q+i*k);d+='Z'}if(j<f)x+=`<path d="${d}" class="of"/>`;x+=`<path d="${d}" class="ol ol${j}"/>`});
  const s=D.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 100 100');s.setAttribute('aria-hidden','true');s.innerHTML=x+'<circle cx="50" cy="50" r="49.4" class="oo"/><circle cx="50" cy="50" r="47.5" class="oo2"/>';m.prepend(s)});
const rv=D.querySelectorAll('.rv');
if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}},{rootMargin:'0px 0px -8% 0px'});rv.forEach(e=>io.observe(e));
  new IntersectionObserver(es=>{const e=es[es.length-1];seen=e.isIntersecting;wake()}).observe(box)}else rv.forEach(e=>e.classList.add('in'));

const h0=location.hash.slice(1),pre=h0.startsWith('l-')?L.find(l=>'l-'+l[0]===h0):C.find(c=>c[0]===h0);if(pre)choose(h0.startsWith('l-')?ofL(pre):ofC(pre),true);
night();let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{night();if(live)size()},120)});D.addEventListener('visibilitychange',wake);
D.fonts?.ready.then(()=>{if(live&&calm.matches)paint()});D.fonts?.load('800 17px '+FACE,bare(C[0][2])).catch(()=>{});
const still=()=>{gl=null;box.classList.remove('on');turn=null;held=null;spin=0;wave=-1;view=REST.slice();base=REST[0];left=clock;if(mine)glow=1;paint()};
const map=new Image(),begin=()=>{const ok=start(map);live=true;size();if(ok){paint();box.classList.add('on')}else still();wake()};
map.onload=begin;map.onerror=()=>{live=true;size();still()};map.src='/earth/map.webp';
gc.addEventListener('webglcontextlost',e=>{e.preventDefault();still()});gc.addEventListener('webglcontextrestored',begin);
})();
