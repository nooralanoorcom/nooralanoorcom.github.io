(()=>{'use strict';
const D=document,$=i=>D.getElementById(i),R=D.documentElement;R.dataset.ran=1;R.classList.add('js');
const W=JSON.parse($('tx').content.textContent),calm=matchMedia('(prefers-reduced-motion:reduce)');
const[G,DP,LAKH,ZERO,FOUR]=W.num,Z=ZERO.charCodeAt()-48,num=n=>{const[a,b]=String(Math.round(n*10)/10).split('.');
  const h=a.length<4||a.length===4&&!FOUR?a:LAKH?a.slice(0,-3).replace(/\B(?=(\d\d)+$)/g,G)+G+a.slice(-3):a.replace(/\B(?=(\d{3})+$)/g,G),t=b?h+DP+b:h;return Z?t.replace(/\d/g,x=>String.fromCharCode(+x+48+Z)):t};
const PI=Math.PI,rad=PI/180,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,mix=(a,b,x)=>a+(b-a)*x;
const el=(t,c,x)=>{const e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};

const MK=[21.4225*rad,39.8262*rad],vec=(la,lo)=>[Math.cos(la)*Math.cos(lo),Math.cos(la)*Math.sin(lo),Math.sin(la)],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const KV=vec(...MK),EV=[-Math.sin(MK[1]),Math.cos(MK[1]),0],NV=[-Math.sin(MK[0])*Math.cos(MK[1]),-Math.sin(MK[0])*Math.sin(MK[1]),Math.cos(MK[0])];
const far=(la,lo)=>{const v=vec(la,lo),x=dot(v,EV),y=dot(v,NV),s=Math.hypot(x,y)||1e-9;return{c:Math.atan2(s,dot(v,KV)),x:x/s,y:-y/s}};
const C=WORLD.map(([id,m,p,la,lo,also,s])=>{const f=la*rad,g=lo*rad,q=far(f,g),d=MK[1]-g;
  return{id,also,s:s/10,m:m*1e4,p:p*1e4,f,g,...q,km:q.c*6371.0088,to:(Math.atan2(Math.sin(d)*Math.cos(MK[0]),Math.cos(f)*Math.sin(MK[0])-Math.sin(f)*Math.cos(MK[0])*Math.cos(d))/rad+360)%360,h:[0,0,0,0,0],t:[9,9,9,9,9],up:0}});
const rows=[...D.querySelectorAll('#all tbody tr')],byId={};for(const r of rows)byId[r.dataset.c]=r;
for(const c of C){c.row=byId[c.id];c.name=c.row.querySelector('th').textContent}
const near=[...C].sort((a,b)=>a.c-b.c),ALL=W.all;let sum=0;for(const c of near)c.sum=sum+=c.m;

function sun(ms){const n=ms/864e5+2440587.5-2451545,g=(357.528+.9856003*n)*rad,l=(280.46+.9856474*n+1.915*Math.sin(g)+.02*Math.sin(2*g))*rad,e=(23.439-4e-7*n)*rad,
  a=Math.atan2(Math.cos(e)*Math.sin(l),Math.cos(l))/rad,t=(18.697374558+24.06570982441908*n)*15;return{d:Math.asin(Math.sin(e)*Math.sin(l)),s:(((a-t)%360+540)%360-180)*rad}}
function hours(f,d,o){const q=Math.cos(f)*Math.cos(d),z=Math.sin(f)*Math.sin(d),at=s=>(s-z)/q,day=Math.acos(clamp(at(-.01454),-1,1)),night=2*(PI-day);
  const low=(s,p)=>{const x=at(s);return x<-1?day+night*p:Math.acos(Math.min(1,x))},t=Math.abs(Math.tan(clamp(Math.abs(f-d),0,1.55)));
  o[0]=-low(-.30902,.3);o[1]=0;o[2]=Math.acos(clamp(at(1/Math.sqrt(1+(1+t)*(1+t))),-1,1));o[3]=day;o[4]=low(-.29237,17/60);return o}
let when=0,SUN=null,declined=9;
function tell(ms){when=ms;SUN=sun(ms);if(Math.abs(SUN.d-declined)>.0008){declined=SUN.d;for(const c of C)hours(c.f,SUN.d,c.h)}
  for(const c of C){const H=c.g-SUN.s;for(let i=0;i<5;i++)c.t[i]=(((H-c.h[i])/(2*PI)%1+1)%1)*24}}

const VS='#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS=`#version 300 es
precision highp float;
uniform sampler2D T;uniform vec3 C;uniform float Z,K,A,R,G,U,L;uniform vec3 S;uniform mat3 M;out vec4 o;
const float PI=3.14159265;
const vec3 COL[5]=vec3[5](vec3(.50,.84,1.),vec3(1.,.96,.80),vec3(1.,.76,.26),vec3(1.,.45,.34),vec3(.72,.56,1.));
float dots(float c,float th,float d,float keep){                       // the rows around the Kaaba: row j has 16 j places; keep: how much is left of every second row and place while the map moves away
  float j=max(1.,floor(c/d+.5)),n=16.*j,q=th/(2.*PI)*n,i=floor(q+.5),cj=j*d;
  float e=(sin(c*K)-sin(cj*K))*Z,f=(q-i)/n*2.*PI*sin(cj*K)*Z,r=length(vec2(e,f)),odd=max(mod(j,2.),mod(i,2.));
  return(1.-smoothstep(.50*U,1.40*U,r))*mix(1.,keep,odd)*step(.5*d,c);}
void main(){
  vec2 g0=gl_FragCoord.xy-C.xy,p=g0/Z;float r=length(p),rr=min(r,.99999);vec2 e=p/max(r,1e-6);
  float c=asin(rr)/K,sc=sin(c),cc=cos(c);vec3 w=M*vec3(e*sc,cc);              // the place on the earth
  vec2 t=vec2(atan(w.y,w.x)/(2.*PI)+.5,acos(clamp(w.z,-1.,1.))/PI),dx=dFdx(t),dy=dFdy(t);
  dx.x=fract(dx.x+.5)-.5;dy.x=fract(dy.x+.5)-.5;dx.y*=.5;dy.y*=.5;float y=clamp(t.y,.0006,.9994)*.5;
  float f=textureGrad(T,vec2(t.x,y),dx,dy).r,town=textureGrad(T,vec2(t.x,.5+y),dx,dy).r,fw=max(fwidth(f),1e-4);
  float land=smoothstep(.5-max(fw*.75,.004),.5+max(fw*.75,.004),f),s=dot(w,S),day=smoothstep(-.22,.17,s);
  vec3 b=mix(mix(vec3(.016,.026,.104),vec3(.046,.104,.290),day),mix(vec3(.050,.070,.208),vec3(.215,.300,.545),day),land);      // lapis
  b+=land*day*vec3(.10,.085,.05)*smoothstep(1.,.5,f);                         // the day is a little warmer along the shore
  float px=(f-.5)/fw;b+=vec3(1.,.78,.42)*exp(-px*px*.9)*mix(.30,.46,day)*step(.02,f)*step(f,.98);          // a thread of gold along the coast
  b+=mix(vec3(.16,.26,.80),vec3(.34,.52,.96),day)*exp(-max(.5-f,0.)*15.)*(1.-land)*.17;
  float tw=.88+.12*sin(G*(.8+fract(t.x*431.)*1.6)+t.y*900.);b+=(vec3(1.,.74,.38)*town*.46+vec3(1.,.93,.80)*town*town*.42)*(1.-smoothstep(-.17,.0,s))*tw;
  float lv=log2(max(Z*K/R,.0001)),fl=floor(lv),ro=dots(c,atan(e.x,e.y),.0785*exp2(-fl),smoothstep(.1,.95,lv-fl));
  b+=vec3(1.,.90,.66)*ro*mix(.15,.30,land)*(1.-smoothstep(2.3,3.,c)*.8);
  // the five prayers: where each has just begun, and the hour behind it
  float m=S.x*w.y-S.y*w.x,q=S.x*w.x+S.y*w.y,H=atan(m,q),sd=S.z,cd=sqrt(1.-sd*sd),sf=w.z,cf=sqrt(max(1.-sf*sf,1e-6)),k=1./(cf*cd),ss=sf*sd;
  float ta=abs((sf*cd-cf*sd)/max(cf*cd+ss,.02));vec4 v=(vec4(-.30902,1./sqrt(1.+(1.+ta)*(1.+ta)),-.01454,-.29237)-ss)*k,a=acos(clamp(v,-1.,1.)),n=1.-smoothstep(.985,.9999,abs(v));
  float h[5]=float[5](-a.x,0.,a.y,a.z,a.w),ok[5]=float[5](n.x,smoothstep(.0,.02,ss+cf*cd),n.y,n.z,n.w);
  for(int i=0;i<5;i++){float g=H-h[i];g-=2.*PI*floor(g/(2.*PI)+.5);
    float l=abs(g)/max(length(vec2(dFdx(sin(g)),dFdy(sin(g)))),1e-5),on=ok[i]*(1.-smoothstep(1.2,1.5,abs(g)))*L;
    b+=COL[i]*on*((1.-smoothstep(.45*U,1.55*U,l))*.92+exp(-l/(5.*U))*.16+(g>0.?exp(-g*5.2):0.)*mix(.10,.22,land));}
  float gl=clamp((K-.5)*2.,0.,1.),z=sqrt(max(1.-r*r,0.));b*=mix(1.,.55+.5*z,gl);b+=vec3(.16,.30,.86)*pow(1.-z,3.)*gl*.7;        // while it is still a globe
  b=mix(b*vec3(.26,.30,.48),b,1.-smoothstep(A-.02,A+.02,c))+vec3(1.,.82,.46)*(exp(-pow((c-A)*K*Z/(9.*U),2.))*.42+exp(-pow((c-A)*K*Z/(34.*U),2.))*.20)*step(A,3.2);   // the ring of light that goes out from the Kaaba
  float R1=(r-1.)*Z;b+=vec3(1.,.82,.48)*exp(-pow((R1+6.5*U)/(.8*U),2.))*.26;
  float in1=1.-smoothstep(-.8,.8,R1),halo=exp(-max(R1,0.)/(Z*.075))*.40*(1.-smoothstep(Z*.06,Z*.16,R1)),rim=exp(-pow(R1/(1.05*U),2.));
  vec3 col=mix(mix(vec3(.26,.38,.95),vec3(1.,.78,.44),.32)*halo,b,in1)+vec3(1.,.85,.54)*rim*.95;
  float al=max(mix(halo,1.,in1),rim*.95),soft=1.-smoothstep(C.z*.90,C.z*.998,length(g0));col=min(col,1.)*soft;
  o=vec4(col,clamp(max(al*soft,max(col.r,max(col.g,col.b))),0.,1.));}`;
const box=$('map'),gc=$('gl'),oc=$('ov'),ox=oc.getContext('2d'),HUE=[[128,214,255],[255,245,204],[255,194,66],[255,115,87],[184,143,255]];
let gl=null,un={},drawn='',side=0,dpr=1,Z0=1,live=false,seen=true,raf=0,last=0,clock=0;
const view={K:.5,z:1,A:9,L:1};
let near1=()=>{};
function start(img){
  try{gl=gc.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,powerPreference:'low-power'})}catch{gl=null}
  if(!gl)return false;
  const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x},pr=gl.createProgram();
  gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){gl=null;return false}
  gl.useProgram(pr);for(const n of'TCZKARGULSM')un[n]=gl.getUniformLocation(pr,n);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,gl.RED,gl.UNSIGNED_BYTE,img);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.generateMipmap(gl.TEXTURE_2D);
  const an=gl.getExtension('EXT_texture_filter_anisotropic');if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,8);
  gl.uniformMatrix3fv(un.M,false,[...EV,...NV,...KV]);return!gl.getError()}
function size(){const b=box.clientWidth;if(!b)return;dpr=Math.min(devicePixelRatio||1,2);side=b;Z0=b*.445;const n=Math.round(b*dpr);if(gc.width!==n){gc.width=gc.height=n;oc.width=oc.height=n}if(live)wake()}
const out=c=>c*view.K>=PI/2?-1:Math.sin(c*view.K)*Z0*view.z;
const glow=(r,g,b)=>{const c=D.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),q=x.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,252,240,1)');q.addColorStop(.14,`rgba(${(r+255)>>1},${(g+255)>>1},${(b+230)>>1},.96)`);q.addColorStop(.30,`rgba(${r},${g},${b},.52)`);q.addColorStop(1,`rgba(${r},${g},${b},0)`);x.fillStyle=q;x.fillRect(0,0,64,64);return c};
const GOLD=glow(255,196,92),LIT=HUE.map(h=>glow(...h));
let sel=null,mine=null,hover=null,beat=0,turn=null,run=null,held=null,open=0;

function kaaba(x,y,a){
  const b=a*.50,h=a*1.13,P=(...q)=>{ox.beginPath();for(let i=0;i<q.length;i+=2)ox[i?'lineTo':'moveTo'](x+q[i],y+q[i+1]);ox.closePath()};
  const g=ox.createRadialGradient(x,y-h*.4,a*.3,x,y-h*.4,a*(3.3+beat*1.1));g.addColorStop(0,`rgba(255,240,200,${.80+.20*beat})`);g.addColorStop(.35,`rgba(255,206,112,${.34+.30*beat})`);g.addColorStop(1,'rgba(255,196,92,0)');ox.fillStyle=g;ox.fillRect(x-a*5,y-a*5,a*10,a*10);
  P(-a,0,0,b,0,b-h,-a,-h);ox.fillStyle='#1b1610';ox.fill();P(a,0,0,b,0,b-h,a,-h);ox.fillStyle='#0a0806';ox.fill();P(0,b-h,a,-h,0,-b-h,-a,-h);ox.fillStyle='#453a28';ox.fill();
  const t=h*.70,u=h*.83;P(-a,-t,0,b-t,0,b-u,-a,-u);ox.fillStyle='#e9bd5c';ox.fill();P(a,-t,0,b-t,0,b-u,a,-u);ox.fillStyle='#c1933a';ox.fill();
  ox.lineWidth=.8;ox.strokeStyle='rgba(255,224,150,.85)';ox.lineJoin='round';P(-a,0,0,b,a,0,a,-h,0,-b-h,-a,-h);ox.stroke();ox.strokeStyle='rgba(255,224,150,.38)';ox.beginPath();ox.moveTo(x-a,y-h);ox.lineTo(x,y+b-h);ox.lineTo(x+a,y-h);ox.moveTo(x,y+b-h);ox.lineTo(x,y+b);ox.stroke()}
const big=()=>side>520?1.45:1;
const lamp=c=>(1.7+13.5*Math.sqrt(c.m/2.3899e8))*big();
const fade=r=>1-clamp((r-side*.44)/(side*.055),0,1);
function paint(){
  const x0=side/2,y0=side/2,Z=Z0*view.z,fast=!!run,span=fast?.55:1;
  const now=[Z,dpr,side,view.K,view.A,view.L,when].join();
  if(gl&&now!==drawn){drawn=now;gl.viewport(0,0,gc.width,gc.height);gl.uniform3f(un.C,gc.width/2,gc.height/2,gc.width/2);gl.uniform1f(un.Z,Z*dpr);gl.uniform1f(un.K,view.K);gl.uniform1f(un.A,view.A);gl.uniform1f(un.R,Z0*dpr*.5);gl.uniform1f(un.G,3);gl.uniform1f(un.U,dpr);gl.uniform1f(un.L,view.L);
    gl.uniform3f(un.S,Math.cos(SUN.d)*Math.cos(SUN.s),Math.cos(SUN.d)*Math.sin(SUN.s),Math.sin(SUN.d));gl.drawArrays(gl.TRIANGLES,0,3)}
  ox.setTransform(dpr,0,0,dpr,0,0);ox.clearRect(0,0,side,side);ox.globalCompositeOperation='lighter';
  const a=(side>520?15:11.5)*(1+.18*Math.min(1,Math.log2(view.z)/3)),in_=a*1.7,g=ox.createRadialGradient(x0,y0,in_,x0,y0,Math.min(Z,side*.5));g.addColorStop(0,'rgba(255,214,130,.05)');g.addColorStop(.16,'rgba(255,214,130,.26)');g.addColorStop(1,'rgba(255,214,130,.05)');
  ox.lineWidth=.6;ox.strokeStyle=g;ox.beginPath();
  for(const c of C){c.r=out(c.c);if(c.r<0||c.c>view.A||c.r<in_)continue;const e=Math.min(c.r,side*.49);ox.moveTo(x0+c.x*in_,y0+c.y*in_);ox.lineTo(x0+c.x*e,y0+c.y*e)}
  ox.stroke();
  let hit=0;
  if(view.L>.5)for(const c of C){if(c.r<0||c.c>view.A)continue;
    for(let i=0;i<5;i++){const t=c.t[i];if(t>span)continue;const f=(1-t/span)*(fast?1:.72),h=HUE[i],w=Math.sqrt(c.m/2.3899e8),e=Math.min(c.r,side*.49);
      if(c.r>in_){const q=ox.createLinearGradient(x0,y0,x0+c.x*c.r,y0+c.y*c.r);q.addColorStop(0,`rgba(${h},${.85*f})`);q.addColorStop(1,`rgba(${h},${.30*f})`);ox.strokeStyle=q;ox.lineWidth=(.7+2.1*w)*big();ox.beginPath();ox.moveTo(x0+c.x*in_*.8,y0+c.y*in_*.8);ox.lineTo(x0+c.x*e,y0+c.y*e);ox.stroke();
        const s=fast?t/.34:(clock*.22+c.g*3+c.f*5)%1;if(s>=0&&s<1){const k=mix(c.r,in_,fast?s:ease(s)),z=(3.6+5*w)*big();if(k<side*.47){ox.globalAlpha=fast?1:Math.min(1,4*s*(1-s)+.2)*f;ox.drawImage(LIT[i],x0+c.x*k-z,y0+c.y*k-z,2*z,2*z);ox.globalAlpha=1}}
        if(fast&&s>.8&&s<1.35)hit+=.10+w}
      c.f1=f;c.i1=i}}
  beat+=((fast?Math.min(1,hit):0)-beat)*.14;
  for(const c of C){if(c.r<0)continue;const s=clamp((view.A-c.c)*9,0,1);if(!s)continue;const on=c===sel||c===hover,z=lamp(c)*(1+.9*Math.sin(PI*Math.min(1,s))*(open?1:0))*(on?1.35:1)*Math.min(1.5,1+.16*Math.log2(view.z)),f=c.f1||0,al=fade(c.r);c.f1=0;if(!al)continue;
    const x=x0+c.x*c.r,y=y0+c.y*c.r,p=c.m?1:.62;ox.globalAlpha=al*p*(f?.55:.95)*(.93+.07*Math.sin(clock*1.4+c.g*7));ox.drawImage(GOLD,x-z*1.5,y-z*1.5,3*z,3*z);
    if(f){ox.globalAlpha=al*f;const k=z*(1.5+.9*f);ox.drawImage(LIT[c.i1],x-k,y-k,2*k,2*k)}}
  ox.globalAlpha=1;ox.globalCompositeOperation='source-over';
  if(sel&&sel.r>=0&&view.A>sel.c){const x=x0+sel.x*sel.r,y=y0+sel.y*sel.r,z=lamp(sel)*1.1+5+1.2*Math.sin(clock*2.2);if(sel.r>in_){ox.strokeStyle='rgba(255,240,205,.92)';ox.lineWidth=1.5;ox.setLineDash([1,5]);ox.lineDashOffset=-clock*9;ox.lineCap='round';ox.beginPath();ox.moveTo(x0+sel.x*(sel.r-z),y0+sel.y*(sel.r-z));ox.lineTo(x0+sel.x*in_,y0+sel.y*in_);ox.stroke();ox.setLineDash([]);ox.lineCap='butt'}
    ox.lineWidth=1.6;ox.strokeStyle='#fff1cb';ox.beginPath();ox.arc(x,y,z,0,7);ox.stroke()}
  kaaba(x0,y0+a*.15,a);marks(x0,y0,Z)}

const names=W.P.map((n,i)=>{const e=el('span','pl p'+i,n);e.setAttribute('aria-hidden','true');box.append(e);return e}),tag=el('span','tag'),tagN=el('b'),tagM=el('i');tag.append(tagN,tagM);tag.setAttribute('aria-hidden','true');box.append(tag);
const STAND=[-29,-44,-14,20,38,52],stand=[0,0,0,0,1],hh=[0,0,0,0,0];
function marks(x0,y0,Z){
  const put=[];
  const c=hover||sel,on=c&&c.r>=0&&c.c<view.A&&!open;tag.style.opacity=on?1:0;if(on){if(tagN.textContent!==c.name){tagN.textContent=c.name;tagM.textContent=few(c.m)}const y=y0+c.y*c.r,w=tag.offsetWidth/2+6,x=clamp(x0+c.x*c.r,w,side-w),up=c.y<0||c.r<side*.1;put.push([x,y+(up?-1:1)*(lamp(c)+13+tag.offsetHeight/2),w,0,tag.offsetHeight/2]);tag.style.transform=`translate(${x.toFixed(1)}px,${(y+(up?-1:1)*(lamp(c)+13)).toFixed(1)}px) translate(-50%,${up?'-100%':'0'})`}
  const may=view.L>.6&&view.z<1.35;names.forEach((e,i)=>{let at=null;const w=(e.w||(e.w=e.offsetWidth))/2;
    if(may)for(let k=0;k<STAND.length&&!at;k++){const n=(stand[i]+k)%STAND.length,f=STAND[n]*rad;hours(f,SUN.d,hh);const q=far(f,SUN.s+hh[i]),r=out(q.c),x=x0+q.x*r,y=y0+q.y*r;
      if(r>side*.12&&r<side*.41&&q.c<view.A&&x>w+2&&x<side-w-2&&put.every(p=>Math.abs(p[0]-x)>p[2]+w+5||Math.abs(p[1]-y)>(p[4]||12)+13)){at=[x,y,w];if(k){stand[i]=n;at=[x,y,w,1]}}}
    if(at)put.push(at);e.style.opacity=at&&!at[3]?1:0;if(at)e.style.transform=`translate(${at[0].toFixed(1)}px,${at[1].toFixed(1)}px) translate(-50%,-50%)`});}

const bPlay=$('play'),bNow=$('now'),day=$('day'),hour=$('hour'),DAY=864e5;let at0=0,heldAt=null;
const mk=ms=>new Date(ms+108e5),two=n=>String(n).padStart(2,'0');
function clockFace(){const t=mk(when),m=t.getUTCHours()*60+t.getUTCMinutes();hour.textContent=num(0).length?`${two(t.getUTCHours())}:${two(t.getUTCMinutes())}`:'';if(D.activeElement!==day||run)day.value=m;day.style.setProperty('--v',m/1439);day.setAttribute('aria-valuetext',hour.textContent)}
function play(on){if(on){run={from:when,t:0};heldAt=null}else run=null;bPlay.setAttribute('aria-pressed',!!on);bNow.hidden=!run&&heldAt==null;wake()}
bPlay.onclick=()=>{if(open)skip();if(run){heldAt=when;play(false)}else{if(view.z>1.2)near1(1);play(true)}};
bNow.onclick=()=>{heldAt=null;play(false);refresh(true)};
day.oninput=()=>{if(open)skip();run=null;bPlay.setAttribute('aria-pressed',false);const n=Date.now(),t=mk(n),m=+day.value;heldAt=n-(t.getUTCHours()*60+t.getUTCMinutes()-m)*6e4;bNow.hidden=false;tell(heldAt);clockFace();lists();if(calm.matches&&live)paint();else wake()};

const spots=[...D.querySelectorAll('#hours li')].map(li=>li.querySelector('span'));let said=0;
function lists(){spots.forEach((s,i)=>{const a=C.filter(c=>c.t[i]<=1).sort((a,b)=>b.m-a.m),n=a.slice(0,5).map(c=>c.name);s.textContent=n.length?n.join(W.comma)+(a.length>5?` +${num(a.length-5)}`:''):W.sea;s.parentNode.classList.toggle('off',!n.length)});if(sel)there()}

const card=$('card'),q=k=>card.querySelector('.'+k),few=n=>n?num(n):W.few;
function hundred(c){const s=c.s,n=Math.round(s);const o=q('dots').style;o.setProperty('--a',Math.floor(n/20));o.setProperty('--b',n%20);q('of').textContent=s?num(s):W.tiny}
function there(){let b=0;for(let i=1;i<5;i++)if(sel.t[i]<sel.t[b])b=i;q('pr').textContent=W.P[b];q('pr').className='pr p'+b}
function show(c){sel=c;q('nm').textContent=c.name;q('mu').textContent=few(c.m);q('po').textContent=num(c.p);card.classList.toggle('big',c.p>=1e9);hundred(c);q('km').textContent=num(Math.round(c.km/10)*10);q('dg').textContent=num(Math.round(c.to))+'°';q('needle').style.transform=`rotate(${c.to.toFixed(1)}deg)`;there();card.hidden=false;
  for(const r of rows)r.classList.toggle('on',r===c.row)}
near1=z=>{if(!gl)return;turn={from:view.z,to:z,at:performance.now(),ms:900};wake()};
function choose(c,o={}){if(open)skip();show(c);if(o.zoom!==false){const r=Math.sin(c.c*.5)*Z0;near1(clamp(side*.30/r,1,7))}if(o.hash!==false)history.replaceState(null,'','#'+c.id);
  if(o.top){const t=innerWidth>=1040?card:box;t.scrollIntoView({behavior:calm.matches?'instant':'smooth',block:innerWidth>=1040?'center':'start'})}if(calm.matches&&live){view.z=turn?turn.to:view.z;turn=null;paint()}else wake()}

const total=$('total');
function count(){let n=0;for(const c of near){if(c.c>view.A)break;n=c.sum}total.textContent=num(view.A>=PI?ALL:n)}
function skip(){open=0;view.K=.5;view.z=1;view.A=9;view.L=1;turn=null;total.textContent=num(ALL);R.classList.remove('opening')}
function opening(dt){open+=dt;const T1=2.7,T2=2.9,a=clamp(open/T1,0,1),b=clamp((open-T1+.25)/T2,0,1);
  view.z=Math.exp(Math.log(46)*(1-ease(a)));view.K=1-.5*ease(b);
  const r=clamp(side*.40/(Z0*view.z),0,.985),reach=Math.asin(r);view.A=mix(reach,PI*1.04,Math.pow(b,1.35));view.L=clamp((open-T1-T2)/.7,0,1);count();
  if(open>T1+T2+.7)skip()}

function frame(now){raf=0;if(!seen||D.hidden)return;let dt=(now-last)/1000||0;
  const busy=open||turn||run||held;if(!busy&&dt<.034){raf=requestAnimationFrame(frame);return}
  last=now;dt=Math.min(dt,open?.2:.08);clock+=dt;
  if(open)opening(dt);
  if(turn){const x=clamp((now-turn.at)/turn.ms,0,1);view.z=Math.exp(mix(Math.log(turn.from),Math.log(turn.to),ease(x)));if(x===1)turn=null}
  if(run){run.t+=dt/40;tell(run.from+run.t*DAY);if(run.t>=1){play(false);refresh(true)}}else refresh();
  if(run||heldAt!=null){clockFace();if(now-said>240){said=now;lists()}}
  paint();if(!calm.matches||turn||run)raf=requestAnimationFrame(frame)}
function refresh(all){if(run||heldAt!=null)return;const n=Date.now();if(!all&&n-at0<1e4&&SUN)return;at0=n;tell(n);clockFace();lists()}
function wake(){if(live&&!raf&&seen&&!D.hidden){last=performance.now();raf=requestAnimationFrame(frame)}}

const pick=(x,y,most)=>{let b=null,d=most;for(const c of C){if(!(c.r>=0)||c.r>side*.47)continue;const e=Math.hypot(side/2+c.x*c.r-x,side/2+c.y*c.r-y)-lamp(c)*.5;if(e<d){d=e;b=c}}return b};
const pos=e=>{const b=box.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]},touches=new Map();let pinch=null,down=null;
box.addEventListener('pointerdown',e=>{if(!live)return;touches.set(e.pointerId,pos(e));if(touches.size===2){const[a,b]=[...touches.values()];pinch={d:Math.hypot(a[0]-b[0],a[1]-b[1])||1,z:view.z};down=null;if(open)skip();turn=null}else if(touches.size===1)down={at:pos(e),t:performance.now()}});
box.addEventListener('pointermove',e=>{if(!live)return;const p=pos(e);if(touches.has(e.pointerId)){touches.set(e.pointerId,p);if(gl&&pinch&&touches.size===2){const[a,b]=[...touches.values()];view.z=clamp(pinch.z*Math.hypot(a[0]-b[0],a[1]-b[1])/pinch.d,1,9);if(calm.matches)paint();else wake()}if(down&&Math.hypot(p[0]-down.at[0],p[1]-down.at[1])>9)down=null}
  else if(e.pointerType==='mouse'&&!open){const h=pick(...p,14);if(h!==hover){hover=h;box.style.cursor=h?'pointer':'';if(calm.matches)paint();else wake()}}});
const lift=e=>{const was=down;touches.delete(e.pointerId);if(touches.size<2)pinch=null;down=null;if(e.type==='pointerup'&&was&&performance.now()-was.t<600){if(open){skip();wake();return}const c=pick(...was.at,e.pointerType==='mouse'?16:26);if(c)choose(c,{zoom:e.pointerType!=='mouse'&&view.z<2.2})}};
box.addEventListener('pointerup',lift);box.addEventListener('pointercancel',lift);box.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&hover){hover=null;box.style.cursor='';if(calm.matches&&live)paint()}});
for(const k of['touchstart','touchmove'])box.addEventListener(k,e=>{if(gl&&e.touches.length>1&&e.cancelable)e.preventDefault()},{passive:false});
box.addEventListener('wheel',e=>{if(!gl||!e.ctrlKey)return;e.preventDefault();turn=null;view.z=clamp(view.z*Math.exp(-e.deltaY*.012),1,9);if(calm.matches)paint();else wake()},{passive:false});
$('in').onclick=()=>{if(open)skip();near1(clamp(view.z*1.8,1,9))};$('outw').onclick=()=>{if(open)skip();near1(clamp(view.z/1.8,1,9))};

const find=$('find'),tb=D.querySelector('#all tbody'),more=$('more'),no=$('no'),sorts=[...D.querySelectorAll('.so button')],bare=s=>s.replace(/[\u200b\u2060]/g,'');
const BASE={đ:'d',ð:'d',ł:'l',ø:'o',ı:'i',ß:'ss',æ:'ae',œ:'oe'},plain=s=>bare(s).normalize('NFKD').replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[ؤئ]/g,'ء').toLowerCase().replace(/[đðłøıßæœ]/g,c=>BASE[c]).replace(/[\u30a1-\u30f6]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
const words=s=>plain(s).split(/[\s()（）,،·・&’'‘/-]+/).filter(Boolean),both=s=>words(s).flatMap(w=>w.length>3&&w.startsWith('ال')?[w,w.slice(2)]:[w]);for(const c of C)c.w=both(c.name+' '+c.also);
const coll=new Intl.Collator(R.lang),bareName=c=>R.lang==='ar'?bare(c.name).replace(/^ال/,''):bare(c.name);
const ORDER={m:(a,b)=>b.m-a.m||b.p-a.p,s:(a,b)=>b.s-a.s||b.p-a.p,p:(a,b)=>b.p-a.p,n:(a,b)=>coll.compare(bareName(a),bareName(b))};let by='m',whole=false;
function fill(){const k=words(find.value),hits=f=>C.filter(c=>k.every(w=>c.w.some(t=>f(t,w))));let a=k.length?hits((t,w)=>t.startsWith(w)):[...C];if(!a.length)a=hits((t,w)=>t.includes(w));a.sort(ORDER[by]);
  const show=new Set((whole||k.length?a:a.slice(0,15)).map(c=>c.row));tb.append(...a.map(c=>c.row));for(const r of rows)r.hidden=!show.has(r);no.hidden=!!a.length;more.hidden=whole||!!k.length}
sorts.forEach(b=>b.onclick=()=>{by=b.dataset.s;sorts.forEach(x=>x.setAttribute('aria-pressed',x===b));fill()});find.oninput=fill;more.onclick=()=>{whole=true;fill();const r=rows.filter(r=>!r.hidden)[15];if(r)r.querySelector('a').focus({preventScroll:true})};
tb.addEventListener('click',e=>{const r=e.target.closest('tr');if(!r)return;e.preventDefault();const c=C.find(c=>c.row===r);if(c)choose(c,{top:true})});
$('other').onclick=()=>{$('all').scrollIntoView({behavior:calm.matches?'instant':'smooth',block:'start'});find.focus({preventScroll:true})};

const dl=$('dLang'),bl=$('bLang');if(dl&&bl){const off=()=>{if(dl.close)dl.close();else dl.removeAttribute('open');R.classList.remove('lock')};
  bl.onclick=()=>{R.classList.add('lock');if(dl.showModal)dl.showModal();else dl.setAttribute('open','');const c=dl.querySelector('[aria-current]');if(c){c.focus({preventScroll:true});c.scrollIntoView({block:'center'})}};
  $('lgx').onclick=off;dl.addEventListener('close',()=>R.classList.remove('lock'));dl.addEventListener('click',e=>{if(e.target===dl)off();const a=e.target.closest('a');if(a)a.hash=location.hash})}

const sky=$('sky');function night(){const b=sky.getBoundingClientRect(),q=Math.min(devicePixelRatio||1,2),w=Math.round(b.width*q),h=Math.round(b.height*q);if(!w||sky.width===w&&sky.height===h)return;sky.width=w;sky.height=h;const x=sky.getContext('2d');let s=11;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
  const wide=innerWidth>=1040,T=[...D.querySelectorAll(wide?'.head':'.bar>*,.head>*')].map(e=>{const r=e.getBoundingClientRect();return[r.left-b.left-8,wide?0:r.top-b.top-6,r.right-b.left+8,wide?1e5:r.bottom-b.top+6]});
  for(let i=Math.round(b.width*b.height/3600);i--;){const r=(.35+rnd()*rnd()*1.15)*q,g=.14+rnd()*.58,c=rnd()<.18?'#ffe2a6':'#dfe6ff',X=rnd()*w,Y=rnd()*h;if(T.some(t=>X/q>t[0]&&X/q<t[2]&&Y/q>t[1]&&Y/q<t[3]))continue;x.globalAlpha=g;x.fillStyle=c;x.beginPath();x.arc(X,Y,r,0,7);x.fill()}}
const fromHash=()=>C.find(c=>'#'+c.id===location.hash);
fill();night();size();tell(Date.now());clockFace();total.textContent=num(ALL);
const first=fromHash();show(first||C[0]);lists();
new ResizeObserver(()=>{size();night();if(calm.matches&&live)paint()}).observe(box);
new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(seen)wake()}).observe(box);D.addEventListener('visibilitychange',wake);
addEventListener('hashchange',()=>{const c=fromHash();if(c)choose(c,{hash:false,top:true})});
if(!first)Promise.reject().then(r=>r.json()).then(j=>{const c=j&&j.country&&C.find(c=>c.id===j.country.toLowerCase());if(c&&(!sel||sel===C[0])&&!location.hash){mine=c;show(c);if(calm.matches&&live)paint()}}).catch(()=>{});
setInterval(()=>{if(!live||calm.matches||!seen)refresh();if(calm.matches&&live&&seen)paint()},2e4);
(async()=>{let img;try{const r=await fetch('/world/ground.webp');if(!r.ok)throw 0;img=await createImageBitmap(await r.blob(),{colorSpaceConversion:'none'})}catch{try{img=new Image();img.src='/world/ground.webp';await img.decode()}catch{return}}
  size();const ready=start(img);if(!ready){gl=null;box.classList.add('still')}live=true;
  gc.addEventListener('webglcontextlost',e=>{e.preventDefault();gl=null;if(open)skip();view.z=1;turn=null;box.classList.add('still');wake()});gc.addEventListener('webglcontextrestored',()=>{drawn='';if(start(img))box.classList.remove('still');wake()});
  if(ready&&!calm.matches&&!first){open=.0001;view.K=1;view.z=46;view.A=.002;view.L=0;R.classList.add('opening')}
  refresh(true);paint();box.classList.add('on');if(first)choose(first,{hash:false});
  if(calm.matches)paint();else wake()})();
if(D.fonts&&D.fonts.ready)D.fonts.ready.then(()=>{if(live&&calm.matches)paint()});
window.addEventListener('pageshow',wake);
})();
