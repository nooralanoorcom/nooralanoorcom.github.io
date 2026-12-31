const stars=(()=>{
const calm=matchMedia('(prefers-reduced-motion:reduce)'),MANY=4000,OPEN=.74;
const lot=(i,k)=>{let x=Math.imul(i+1,0x9E3779B1)^Math.imul(k+7,0x85EBCA77);x=Math.imul(x^x>>>15,0x2C1B3C6D);x=Math.imul(x^x>>>12,0x297A2D39);return((x^x>>>15)>>>0)/4294967296};
const soft=v=>v<=0?0:v>=1?1:v*v*(3-2*v);
function spots(n,w,h,keep=[]){const G=6,gw=Math.ceil(w/G)+1,gh=Math.ceil(h/G)+1,free=new Float32Array(gw*gh).fill(1);
  for(const[a,b,c,d,s=0]of keep)for(let j=Math.max(0,Math.floor((b-s)/G)),J=Math.min(gh-1,Math.floor((d+s)/G));j<=J;j++)for(let i=Math.max(0,Math.floor((a-s)/G)),I=Math.min(gw-1,Math.floor((c+s)/G));i<=I;i++){
    const far=s?Math.hypot(Math.max(0,a-(i+1)*G,i*G-c),Math.max(0,b-(j+1)*G,j*G-d))/s:0,k=j*gw+i;if(far<free[k])free[k]=far}
  const L=Math.hypot(w,h),big=w>700,al=big?.56:1.060,ux=-Math.cos(al),uy=-Math.sin(al),ox=w*((big?.735:.7)-.03),oy=h*.8,S=[];
  for(let i=0;S.length<n&&i<n*30+900;i++){
    const x=w*(.035+.93*((.5+i*.7548776662466927+(lot(i,3)-.5)*.05)%1)),y=h*(.045+(OPEN-.045)*((.5+i*.5698402909980532+(lot(i,4)-.5)*.05)%1)),d=((x-ox)*uy-(y-oy)*ux)/L;
    if(lot(i,0)<.3+.7*Math.exp(-((d/.12)**2))&&lot(i,5)<free[Math.floor(y/G)*gw+Math.floor(x/G)])S.push({x,y,m:.55+.45*lot(i,1),c:lot(i,2)})}
  return S}
const size=(s,n,big)=>Math.max(.62,(big?2.700:2.300)*Math.pow(Math.max(n,9)/9,-.2))*s.m;
let pic=null;function face(){if(pic)return pic;const c=document.createElement('canvas'),x=c.getContext('2d');c.width=c.height=128;x.translate(64,64);
  const disc=(r,stops)=>{const g=x.createRadialGradient(0,0,0,0,0,r);stops.forEach(([a,b])=>g.addColorStop(a,b));x.fillStyle=g;x.fillRect(-r,-r,r*2,r*2)};
  disc(62,[[0,'rgba(255,206,104,.62)'],[.16,'rgba(255,190,84,.26)'],[.45,'rgba(247,168,58,.08)'],[1,'rgba(247,168,58,0)']]);
  for(let i=0;i<8;i++){x.save();x.rotate(i*Math.PI/4+.196);const g=x.createLinearGradient(0,0,33,0);g.addColorStop(0,'rgba(255,238,196,.95)');g.addColorStop(1,'rgba(255,210,112,0)');x.fillStyle=g;x.beginPath();x.moveTo(0,-1.700);x.lineTo(33,0);x.lineTo(0,1.700);x.fill();x.restore()}
  disc(10,[[0,'#fffdf4'],[.42,'#fff0c6'],[.72,'rgba(255,217,130,.85)'],[1,'rgba(255,206,104,0)']]);return pic=c}
const lay=(x,s,z,a)=>{x.globalAlpha=a;const q=z*8;x.drawImage(face(),s.x-q,s.y-q,q*2,q*2)};
function sheet(box,cls){const w=box.clientWidth,h=box.clientHeight,r=Math.min(devicePixelRatio||1,2),c=document.createElement('canvas'),x=c.getContext('2d');c.className='ly '+cls;c.width=w*r;c.height=h*r;x.scale(r,r);
  const at=[...box.querySelectorAll('canvas')].pop();at?at.after(c):box.prepend(c);return[c,x]}
function paint(box,n,{grow=0,tell,keep}={}){box.querySelectorAll('.gd').forEach(e=>e.remove());box.dataset.n=n||0;box.keep=keep;if(!n||!box.clientWidth){tell&&tell(n||0);return}
  const w=box.clientWidth,h=box.clientHeight,big=w>700,S=spots(n,w,h,keep),[c,x]=sheet(box,'gd'),put=(i,a=1)=>{const s=S[i];if(i<MANY)lay(x,s,size(s,n,big),(.72+.28*s.c)*a);else{x.globalAlpha=.5+.5*s.c;x.fillStyle='#ffd67c';x.fillRect(s.x,s.y,.7,.7)}};
  const breathe=()=>{if(calm.matches)return;const[d,y]=sheet(box,'gd gb');S.slice(0,MANY).map((s,i)=>[size(s,n,big),s,i]).filter(q=>q[2]%3===0||q[0]>1.900).sort((a,b)=>b[0]-a[0]).slice(0,60).forEach(([z,s])=>lay(y,s,z*1.350,.9));d.style.animationDelay=-(lot(n,9)*4)+'s'};
  if(!grow||calm.matches){for(let i=0;i<S.length;i++)put(i);breathe();tell&&tell(n);return}
  const[f,y]=sheet(box,'gd'),t0=performance.now(),lit=[];let k=0;
  const step=t=>{if(!c.isConnected)return;const p=Math.min(1,(t-t0)/grow),to=Math.max(1,Math.round(S.length*soft(p)));for(;k<to;k++){put(k);if(S.length<500||k%Math.ceil(S.length/500)===0)lit.push([S[k],t])}
    y.clearRect(0,0,w,h);for(let i=lit.length;i--;){const a=1-(t-lit[i][1])/700;if(a<=0){lit.splice(i,1);continue}lay(y,lit[i][0],size(lit[i][0],n,big)*(1+1.200*a),a*.9)}
    tell&&tell(p<1?Math.min(n,Math.round(n*soft(p))):n);if(p<1||lit.length)requestAnimationFrame(step);else{f.remove();breathe()}};requestAnimationFrame(step)}
function rise(box,n,from,there,keep){const w=box.clientWidth,h=box.clientHeight,big=w>700,S=spots(n,w,h,keep),s=S[n-1],z=size(s,n,big);
  if(calm.matches){paint(box,n,{keep});there&&there(s);return}
  const[c,x]=sheet(box,'gx'),dx=s.x-from.x,dy=s.y-from.y,len=Math.hypot(dx,dy),lean=(dx<0?1:-1)*Math.min(w*.12,len*.22),
    A=[from.x,from.y],B=[from.x+lean,from.y+dy*.42],C=[s.x-lean*.7,s.y-dy*.24],bez=(t,i)=>{const u=1-t;return u*u*u*A[i]+3*u*u*t*B[i]+3*u*t*t*C[i]+t*t*t*[s.x,s.y][i]},
    WAKE=750,FLY=2300+len*.9,WAVE=2100,dust=[],reach=Math.hypot(Math.max(s.x,w-s.x),Math.max(s.y,h*OPEN-s.y)),old=S.slice(0,Math.min(n-1,1500)).map(q=>[q,Math.hypot(q.x-s.x,q.y-s.y)/reach]);
  const t0=performance.now();let told=false,last=t0,lx=from.x,ly=from.y;
  const step=t=>{if(!c.isConnected)return;const e=t-t0;x.clearRect(0,0,w,h);x.globalCompositeOperation='lighter';
    if(e<WAKE+FLY){const p=Math.max(0,(e-WAKE)/FLY),q=p<.5?2*p*p:1-(-2*p+2)**2/2,px=bez(q,0),py=bez(q,1),up=soft(e/WAKE);
      if(p>0)for(let i=0,m=Math.min(40,Math.ceil(Math.hypot(px-lx,py-ly)/1.600));i<m;i++)dust.push({x:lx+(px-lx)*i/m,y:ly+(py-ly)*i/m,u:(Math.random()-.5)*16,v:4+Math.random()*20,b:t,l:700+Math.random()*1100,r:.4+Math.random()*1.100});
      lx=px;ly=py;lay(x,{x:px,y:py},(2+2.400*Math.sin(Math.PI*Math.min(1,q*1.100)))*up+.6,up)}
    else{if(!told){told=true;paint(box,n,{keep});box.append(c);[...box.querySelectorAll('.gd')].pop().after(c);there&&there(s)}
      const k=(e-WAKE-FLY)/WAVE,fl=Math.max(0,1-k*2.400);if(fl)lay(x,s,z*(1+5.500*fl),fl);
      const front=1.150*(1-(1-Math.min(1,k))**2);x.globalAlpha=.34*(1-Math.min(1,k));x.strokeStyle='#ffe2a0';x.lineWidth=1.200;x.beginPath();x.arc(s.x,s.y,Math.max(0,front*reach),0,6.283);x.stroke();
      for(const[o,d]of old){const a=1-Math.abs(front-d)/.13;if(a>0)lay(x,o,size(o,n,big)*(1+1.500*a),a*.95)}
      if(k>=1){c.remove();return}}
    for(let i=dust.length;i--;){const d=dust[i],a=1-(t-d.b)/d.l;if(a<=0){dust.splice(i,1);continue}x.globalAlpha=a*a*.85;x.fillStyle='#ffdc8c';x.beginPath();x.arc(d.x+d.u*(1-a),d.y+d.v*(1-a),d.r,0,6.283);x.fill()}
    last=t;requestAnimationFrame(step)};requestAnimationFrame(step)}
return{paint,rise,spots,face}})();
