const scenes=(()=>{
const rnd=s=>()=>(s=s*16807%2147483647)/2147483647;
const f=n=>Math.round(n*10)/10;
let run=0;

function ridge(R,x0,x1,y,amp,n,k){const a=R()*6.3,b=R()*6.3,c=R()*6.3,p=[];let j=0;
  for(let i=0;i<=n;i++){const t=i/n,s=Math.sin(t*4.7+a)*.55+Math.sin(t*10.3+b)*.3+Math.sin(t*21+c)*.15;j=j*.5+(R()-.5)*1.6;p.push([x0+(x1-x0)*t,y-amp*(s*(1-k)+(s*.35+j*.65)*k)])}return p}
const under=(p,h)=>`M${f(p[0][0])} ${f(h)}`+p.map(q=>`L${f(q[0])} ${f(q[1])}`).join('')+`L${f(p[p.length-1][0])} ${f(h)}Z`;

const person=(x,y,h,c)=>`<g transform="translate(${f(x)} ${f(y)}) scale(${(h/160).toFixed(3)})" class="pn ${c||''}"><g class="bob"><path class="leg a" d="M-10 -54L-11 -5Q-10.500 0-6 0L-2.500 0-1.500 -54Z"/><path class="leg b" d="M10 -54L11 -5Q10.500 0 6 0L2.500 0 1.500 -54Z"/><path class="arm a" d="M-15.500 -125Q-21.500 -100-21 -77Q-18.500 -71.500-16 -76Q-15.500 -98-11.500 -119Z"/><path class="arm b" d="M15.500 -125Q21.500 -100 21 -77Q18.500 -71.500 16 -76Q15.500 -98 11.500 -119Z"/><path d="M-16 -126.500C-10 -133.500 10 -133.500 16 -126.500L18.500 -49Q0 -44-18.500 -49Z"/><rect x="-3.700" y="-138" width="7.400" height="10" rx="2"/><ellipse cx="0" cy="-147.500" rx="9.300" ry="11"/></g></g>`;
const tree=(R,x,y,s,fine)=>{let d='',lv='';const br=(x,y,a,l,wd,n)=>{const x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;d+=`<path d="M${f(x)} ${f(y)}Q${f((x+x2)/2+(R()-.5)*l*.25)} ${f((y+y2)/2)} ${f(x2)} ${f(y2)}" stroke-width="${f(Math.max(.7,wd))}"/>`;
    if(n>0)for(let i=0,m=n>2?2:3;i<m;i++)br(x2,y2,a+(i-(m-1)/2)*.8+(R()-.5)*.45,l*(.62+R()*.2),wd*.62,n-1);
    if(n<2)for(let i=0;i<(fine?16:4);i++)lv+=`<circle cx="${f(x2+(R()-.5)*(fine?27:17)*s)}" cy="${f(y2+(R()-.5)*(fine?6:9)*s)}" r="${f((fine?1.700+R()*3:3+R()*4.500)*s)}"/>`};
  br(x,y,-1.571+(R()-.5)*.16,27*s,4.600*s,4);return `<g fill="none" stroke="#02030a" stroke-linecap="round">${d}</g>${lv}`};
const watch=(box,set)=>'IntersectionObserver'in window&&new IntersectionObserver(es=>set(es[es.length-1].isIntersecting)).observe(box);

const massif=(R,x0,x1,y,amp,n,e,lx)=>{let p=[];for(let i=0;i<=n;i++){const t=i/n;p.push([x0+(x1-x0)*(t+(i&&i<n?(R()-.5)*.5/n:0)),y-amp*e(t)*(i%2?.5+R()*.5:.04+R()*.24)])}
  let r=.9;for(let k=0;k<3;k++){const q=[p[0]];for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i];q.push([(a[0]+b[0])/2+(R()-.5)*(b[0]-a[0])*.34,(a[1]+b[1])/2+(R()-.5)*Math.abs(b[1]-a[1])*r],b)}p=q;r*=.62}
  const lit=[];for(let i=1;i<n;i+=2){const s=i*8,d=p[s][0]<lx?1:-1,z=p[s+d*8],m=[p[s]];for(let k=1;k<=6;k++)m.push(p[s+d*k]);const b=m[6];
    m.push([p[s][0]+(z[0]-p[s][0])*.16+(R()-.5)*3,b[1]-(b[1]-p[s][1])*.12],[p[s][0]+(z[0]-p[s][0])*.05,p[s][1]+(b[1]-p[s][1])*.5]);lit.push(m)}
  return{p,lit}};
const palmT=(R,x,y,H,lean)=>{const tx=x+lean*H,ty=y-H,cx=x+lean*H*.2,cy=y-H*.55,w0=H*.03,w1=H*.016;let d='';
  for(let i=0;i<13;i++){const a=-3.500+i*.320+(R()-.5)*.16,l=H*(.33+R()*.1),ex=tx+Math.cos(a)*l,ey=ty+Math.sin(a)*l*.7+l*.34,mx=tx+Math.cos(a)*l*.55,my=ty+Math.sin(a)*l*.92-l*.1;
    d+=`M${f(tx)} ${f(ty)}Q${f(mx)} ${f(my)} ${f(ex)} ${f(ey)}`;
    for(let j=2;j<=13;j++){const k=j/14,u=1-k,px=u*u*tx+2*u*k*mx+k*k*ex,py=u*u*ty+2*u*k*my+k*k*ey,ll=l*.21*Math.sin(3.142*Math.min(1,k*1.120))+1;d+=`M${f(px)} ${f(py)}l${f(-Math.cos(a)*ll*.22)} ${f(ll)}`}}
  return `<path d="M${f(x-w0)} ${f(y)}Q${f(cx-w0)} ${f(cy)} ${f(tx-w1)} ${f(ty)}L${f(tx+w1)} ${f(ty)}Q${f(cx+w0)} ${f(cy)} ${f(x+w0)} ${f(y)}Z"/><path d="${d}" fill="none" stroke="#02030a" stroke-width="${f(Math.max(1,H*.008))}" stroke-linecap="round"/><circle cx="${f(tx)}" cy="${f(ty+H*.014)}" r="${f(H*.028)}"/>`};

const bare=(R,x,y,s,a,n)=>{let d='';const br=(x,y,a,l,wd,n)=>{const x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;d+=`<path d="M${f(x)} ${f(y)}Q${f((x+x2)/2+(R()-.5)*l*.3)} ${f((y+y2)/2)} ${f(x2)} ${f(y2)}" stroke-width="${f(Math.max(.5,wd))}"/>`;
    if(n>0)for(let i=0,m=R()<.4?3:2;i<m;i++)br(x2,y2,Math.max(-2.900,Math.min(-.240,a+(R()-.5)*1.500)),l*(.55+R()*.22),wd*.6,n-1)};br(x,y,a,36*s,4.400*s,n);return d};
const glow=(X,px,py,rx,ry,st,mode)=>{X.save();X.globalCompositeOperation=mode||'source-over';X.translate(px,py);X.scale(1,ry/rx);const g=X.createRadialGradient(0,0,0,0,0,rx);st.forEach(([t,c])=>g.addColorStop(t,c));X.fillStyle=g;X.fillRect(-rx,-rx,rx*2,rx*2);X.restore()};

function fork(box,o){const me=++run,w=box.clientWidth,h=box.clientHeight,R=rnd(5150),big=w>700,r=Math.min(devicePixelRatio||1,2),front=document.getElementById('sceneF');
  const vh=Math.min(h,innerHeight||h),G=vh*(big?.3:.27),y0=h-G,v1=w*(big?.25:.2),v2=w*(big?.75:.8),m=s=>G*s/1.200,Y=s=>y0+G*s;
  const cA=s=>v1+(w*.5-v1)*s-Math.sin(3.142*s)*w*.018,cB=s=>v2+(w*.5-v2)*s+Math.sin(3.142*s)*w*.018,hw=s=>m(s)*1.050+.7;
  const sA=.25,sB=.27,hA=1.750*m(sA),hB=1.750*m(sB),box0=`viewBox="0 0 ${f(w)} ${f(h)}" preserveAspectRatio="none"`;
  let rays='';for(let i=0,n=big?9:7;i<n;i++){const a=-2.950+(i+R()*.7)*2.760/n,sp=.025+R()*.055,l=h*(.3+R()*.3);rays+=`<path d="M0 0L${f(Math.cos(a-sp)*l)} ${f(Math.sin(a-sp)*l)}L${f(Math.cos(a+sp)*l)} ${f(Math.sin(a+sp)*l)}Z" opacity="${f(.35+R()*.65)}"/>`}
  box.innerHTML=`<canvas class="ly sky"></canvas><div class="ly rise"><svg class="ly rays" ${box0} style="transform-origin:${f(v2)}px ${f(y0)}px"><defs><radialGradient id="ry" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="${f(h*.8)}"><stop stop-color="#ffe9bd" stop-opacity=".230"/><stop offset=".5" stop-color="#ffdca6" stop-opacity=".070"/><stop offset="1" stop-color="#ffdca6" stop-opacity="0"/></radialGradient></defs>
<g transform="translate(${f(v2)} ${f(y0)})" fill="url(#ry)">${rays}</g></svg><div class="s-flare" style="left:${f(v2)}px;top:${f(y0-1)}px"><i class="bloom"></i><i class="streak"></i><i class="core"></i></div></div>`;
  const c=box.querySelector('.sky'),S=c.getContext('2d');c.width=Math.round(w*r);c.height=Math.round(h*r);S.scale(c.width/w,c.height/h);
  let g=S.createLinearGradient(-w*.05,y0,w*.7,y0-h*.22);g.addColorStop(0,'rgba(7,3,3,.970)');g.addColorStop(.55,'rgba(7,3,3,.900)');g.addColorStop(1,'rgba(7,3,3,0)');S.fillStyle=g;S.fillRect(0,0,w,h);
  for(let i=0;i<(big?26:18);i++){const px=w*(-.08+R()*.66),py=y0-h*(.02+R()*R()*.4),rx=w*(.1+R()*.2)*(big?.7:1),ry=h*(.014+R()*.03);
    glow(S,px,py,rx,ry,[[0,`rgba(12,6,5,${.5+R()*.4})`],[1,'rgba(12,6,5,0)']]);
    if(py>y0-h*.2)glow(S,px,py+ry*.55,rx*.8,ry*.5,[[0,`rgba(170,48,16,${.06+R()*.12})`],[1,'rgba(170,48,16,0)']],'lighter')}
  glow(S,v1,y0+2,w*(big?.36:.56),h*.105,[[0,'rgba(196,62,20,.620)'],[.3,'rgba(150,40,14,.360)'],[.65,'rgba(92,22,10,.150)'],[1,'rgba(92,22,10,0)']],'lighter');
  glow(S,v1,y0+2,w*(big?.22:.36),h*.02,[[0,'rgba(240,112,44,.500)'],[1,'rgba(240,112,44,0)']],'lighter');
  const L=Math.max(w,G*2.600);
  glow(S,v2,y0,L*.8,L*.62,[[0,'rgba(255,214,150,.560)'],[.16,'rgba(255,172,98,.340)'],[.4,'rgba(214,112,98,.160)'],[.7,'rgba(110,92,172,.070)'],[1,'rgba(110,92,172,0)']],'lighter');
  glow(S,v2,y0,w*(big?.4:.64),h*.07,[[0,'rgba(255,200,124,.520)'],[1,'rgba(255,200,124,0)']],'lighter');
  for(let i=0;i<(big?11:8);i++){const px=v2+(R()-.5)*w*(big?.5:.8),py=y0-h*(.035+R()*.16),rx=w*(.1+R()*.2)*(big?.6:1),ry=h*(.004+R()*.007),near=Math.max(0,1-Math.abs(px-v2)/(w*.5));
    glow(S,px,py,rx,ry,[[0,`rgba(255,${150+R()*50|0},${96+R()*40|0},${(.1+R()*.16)*(.35+.65*near)})`],[1,'rgba(255,160,110,0)']],'lighter')}
  for(let i=0;i<(big?9:6);i++){const px=w*(.4+R()*.24),py=y0-h*(.05+R()*.3),rx=w*(.07+R()*.1)*(big?.7:1),ry=h*(.012+R()*.02);
    glow(S,px,py,rx,ry,[[0,`rgba(12,7,8,${.45+R()*.3})`],[1,'rgba(12,7,8,0)']]);glow(S,px+rx*.3,py+ry*.45,rx*.7,ry*.45,[[0,`rgba(255,170,112,${.07+R()*.1})`],[1,'rgba(255,170,112,0)']],'lighter')}
  if(!front)return;
  const tA=[[.085,-3.200,4.200,-1.500],[.12,2.700,3.600,-1.640],[.16,-6.500,4.600,-1.420]],tB=[[.08,3,4.600],[.1,-3.400,4],[.13,6.400,5.200]];
  let dead='',leafy='';tA.forEach(([s,dx,ht,a])=>{dead+=bare(R,cA(s)+dx*m(s),Y(s),ht*m(s)/94,a,s>.1?5:4)});tB.forEach(([s,dx,ht])=>{leafy+=tree(R,cB(s)+dx*m(s),Y(s),ht*m(s)/82,1)});
  let rocks='';for(let i=0;i<(big?24:15);i++){const s=.07+R()*R()*.95,sd=R()<.62?-1:1,x=cA(s)+sd*(hw(s)+m(s)*(.2+R()*2.600)),y=Y(s),z=m(s)*(.12+R()*.3);if(x>w*.47)continue;rocks+=`<path d="M${f(x-z*1.300)} ${f(y)}L${f(x-z)} ${f(y-z*(.3+R()*.25))}L${f(x-z*.35)} ${f(y-z*(.5+R()*.3))}L${f(x+z*.3)} ${f(y-z*(.4+R()*.3))}L${f(x+z*.95)} ${f(y-z*(.2+R()*.2))}L${f(x+z*1.300)} ${f(y)}Z"/>`}
  const tuft=(x,y,z)=>{let d='';for(let j=0;j<3;j++){const dx=(R()-.5)*z*1.300,l=z*(.6+R()*.9);d+=`M${f(x+dx*.3)} ${f(y)}q${f(dx*.3)} ${f(-l*.6)} ${f(dx)} ${f(-l)}`}return d};
  let gFar='',gNear='',gLit='',dry='';
  for(let i=0;i<(big?150:84);i++){const s=.06+R()*.96,sd=R()<.5?-1:1,x=cB(s)+sd*(hw(s)+m(s)*(.05+R()*R()*3.400)),y=Y(s);if(x<w*.5&&s>.3||x<cA(s)+hw(s)+2)continue;const t=tuft(x,y,m(s)*.3);if(s<.42){gFar+=t;if(s<.3&&Math.abs(x-cB(s))<m(s)*2.400)gLit+=t}else gNear+=t}
  for(let i=0;i<(big?50:28);i++){const s=.08+R()*.94,sd=R()<.6?-1:1,x=cA(s)+sd*(hw(s)+m(s)*(.1+R()*2.800)),y=Y(s);if(x>w*.47)continue;dry+=tuft(x,y,m(s)*.17)}
  const wk=(x,y,ph,fill,cl)=>`<svg class="wk" style="left:${f(x-ph*.2125)}px;top:${f(y-ph*1.0375)}px;width:${f(ph*.425)}px;height:${f(ph*1.075)}px" viewBox="-34 -166 68 172"><g fill="${fill}">${person(0,0,160,cl)}</g></svg>`;
  front.innerHTML=`<canvas class="ly gnd"></canvas><svg class="ly" ${box0}><g fill="none" stroke="#050202" stroke-linecap="round">${dead}</g><g fill="#03040b">${leafy}</g><g fill="#040202">${rocks}</g>
<g fill="none" stroke-linecap="round"><path d="${dry}" stroke="#050202" stroke-width="1"/><path d="${gFar}" stroke="#03040b" stroke-width="1"/><path d="${gLit}" stroke="rgba(255,214,150,.240)" stroke-width=".700"/><path d="${gNear}" stroke="#020308" stroke-width="${big?2.200:1.700}"/></g></svg>
${wk(cA(sA),Y(sA),hA,'#040202',o.still?'':'walk slow')}${wk(cB(sB),Y(sB),hB,'#03040b',o.still?'':'walk')}<canvas class="ly air"></canvas>`;
  const lc=front.querySelector('.gnd'),X=lc.getContext('2d');lc.width=c.width;lc.height=c.height;X.scale(c.width/w,c.height/h);
  const poly=p=>{X.beginPath();p.forEach(([a,b],i)=>i?X.lineTo(a,b):X.moveTo(a,b));X.closePath()};
  const dip=p=>p.map(([px,py])=>[px,py+(y0+2-py)*Math.exp(-Math.pow((px-v2)/(w*(big?.05:.09)),2))]),land=(p,col)=>{X.fillStyle=col;poly(p.concat([[p[p.length-1][0],h],[p[0][0],h]]));X.fill()};
  const rl2=ridge(R,-10,w*.66,y0-G*.04,G*.1,70,.8),rr2=dip(ridge(R,w*.3,w+10,y0-G*.06,G*.13,70,.3)),rl=ridge(R,-10,w*.6,y0-G*.01,G*.05,60,.7),rr=dip(ridge(R,w*.42,w+10,y0-G*.015,G*.06,60,.25));
  land(rl2,'#2a0e08');land(rr2,'#141b3e');land(rl,'#0f0504');land(rr,'#090f26');
  glow(X,v2,y0,w*(big?.26:.44),G*.5,[[0,'rgba(255,196,124,.420)'],[.5,'rgba(255,170,110,.140)'],[1,'rgba(255,170,110,0)']],'lighter');
  g=X.createRadialGradient(v2,y0,0,v2,y0,w*(big?.22:.36));g.addColorStop(0,'rgba(255,232,180,.950)');g.addColorStop(.5,'rgba(255,196,120,.400)');g.addColorStop(1,'rgba(255,190,110,0)');X.strokeStyle=g;X.lineWidth=1.200;X.beginPath();rr2.forEach(([a,b],i)=>i?X.lineTo(a,b):X.moveTo(a,b));X.stroke();X.beginPath();rr.forEach(([a,b],i)=>i?X.lineTo(a,b):X.moveTo(a,b));X.stroke();
  g=X.createLinearGradient(0,0,w,0);g.addColorStop(0,'#0b0504');g.addColorStop(.48,'#07060a');g.addColorStop(1,'#08131a');X.fillStyle=g;X.fillRect(0,y0,w,G+4);
  X.save();X.beginPath();X.rect(0,y0,w,G+4);X.clip();
  glow(X,v1,y0,w*(big?.3:.5),G*.5,[[0,'rgba(150,44,16,.300)'],[1,'rgba(150,44,16,0)']],'lighter');
  glow(X,v2,y0,w*(big?.42:.72),G*1.250,[[0,'rgba(255,198,116,.500)'],[.35,'rgba(232,152,92,.200)'],[1,'rgba(230,150,90,0)']],'lighter');
  const way=cc=>{const p=[R()*6.3,R()*6.3,R()*6.3,R()*6.3];return k=>{const a=[],b=[];for(let i=0;i<=49;i++){const s=i/45,q=hw(s)*k;a.push([cc(s)-q*(1+.05*Math.sin(i*.9+p[0])+.03*Math.sin(i*2.3+p[1])),Y(s)]);b.unshift([cc(s)+q*(1+.05*Math.sin(i*.9+p[2])+.03*Math.sin(i*2.3+p[3])),Y(s)])}return a.concat(b)}},wA=way(cA),wB=way(cB),pA=wA(1),pB=wB(1);
  X.fillStyle='#15110f';[[1.100,.25],[1.050,.45],[1,1]].forEach(([k,al])=>{X.globalAlpha=al;poly(wA(k));X.fill();poly(wB(k));X.fill()});X.globalAlpha=1;
  g=X.createLinearGradient(0,y0,0,h);g.addColorStop(0,'rgba(190,70,30,.900)');g.addColorStop(.14,'rgba(120,46,26,.700)');g.addColorStop(.32,'rgba(70,34,26,.300)');g.addColorStop(.45,'rgba(70,34,26,0)');X.fillStyle=g;poly(pA);X.fill();
  g=X.createLinearGradient(0,y0,0,h);g.addColorStop(0,'rgba(255,240,200,1)');g.addColorStop(.1,'rgba(255,214,140,.950)');g.addColorStop(.25,'rgba(214,160,104,.600)');g.addColorStop(.45,'rgba(150,110,80,0)');X.fillStyle=g;poly(pB);X.fill();
  const strip=(cc,d,wd,col)=>{const a=[],b=[];for(let i=1;i<=32;i++){const s=i/30;a.push([cc(s)+hw(s)*d-m(s)*wd,Y(s)]);b.unshift([cc(s)+hw(s)*d+m(s)*wd,Y(s)])}X.fillStyle=col;poly(a.concat(b));X.fill()};
  strip(cA,-.4,.07,'rgba(4,2,2,.300)');strip(cA,.38,.06,'rgba(4,2,2,.260)');strip(cB,-.38,.06,'rgba(10,6,6,.240)');strip(cB,.4,.07,'rgba(10,6,6,.280)');
  X.save();X.globalCompositeOperation='lighter';g=X.createLinearGradient(0,y0,0,Y(.34));g.addColorStop(0,'rgba(255,236,190,.700)');g.addColorStop(1,'rgba(255,214,150,0)');X.fillStyle=g;X.beginPath();X.moveTo(v2,y0);X.lineTo(cB(.34)-hw(.34)*.16,Y(.34));X.lineTo(cB(.34)+hw(.34)*.3,Y(.34));X.closePath();X.fill();X.restore();
  for(let i=0;i<(big?900:380);i++){const s=.03+R()*1.020,px=R()*w,z=Math.min(big?2.200:1.500,Math.max(.35,m(s)*(.012+R()*.03))),lit=px>w*.52&&R()<.5;X.fillStyle=lit?`rgba(255,220,170,${.04+R()*.1})`:`rgba(0,0,0,${.14+R()*.22})`;X.beginPath();X.ellipse(px,Y(s),z*1.700,z*.6,0,0,6.283);X.fill()}
  const shade=(bx,bs,half,to,al)=>{const a=[],b=[];for(let i=0;i<=20;i++){const s=bs+(to-bs)*i/20,px=v2+(bx-v2)*s/bs,q=m(s)*half;a.push([px-q,Y(s)]);b.unshift([px+q,Y(s)])}const g=X.createLinearGradient(0,Y(bs),0,Y(to));g.addColorStop(0,`rgba(2,2,6,${al})`);g.addColorStop(1,'rgba(2,2,6,0)');X.fillStyle=g;poly(a.concat(b));X.fill()};
  tB.forEach(([s,dx,ht])=>shade(cB(s)+dx*m(s),s,ht*.36,Math.min(1.050,s+.3),.5));shade(cB(sB),sB,.24,Math.min(1.050,sB+.5),.62);
  glow(X,v2,y0+G*.03,w*(big?.3:.46),G*.07,[[0,'rgba(255,214,150,.260)'],[1,'rgba(255,214,150,0)']],'lighter');glow(X,v1,y0+G*.03,w*(big?.24:.4),G*.06,[[0,'rgba(190,64,24,.200)'],[1,'rgba(190,64,24,0)']],'lighter');
  g=X.createLinearGradient(0,y0,0,h);g.addColorStop(0,'rgba(2,2,4,0)');g.addColorStop(.5,'rgba(2,2,4,.250)');g.addColorStop(1,'rgba(2,2,4,.780)');X.fillStyle=g;X.fillRect(0,y0,w,G+4);X.restore();
  const ac=front.querySelector('.air'),x=ac.getContext('2d');ac.width=c.width;ac.height=c.height;x.scale(c.width/w,c.height/h);
  const D=Array.from({length:big?56:32},()=>({x:R()*w*.52,y:y0-h*.09+R()*(G*.6+h*.09),v:26+R()*70,l:5+R()*13,a:.07+R()*.2})),
    Mo=Array.from({length:big?40:24},()=>({x:v2+(R()-.5)*w*(big?.3:.5),y:y0-h*.2+R()*(G*.5+h*.2),v:3+R()*7,p:R()*6.283,z:.4+R()*.8,a:.2+R()*.4}));
  let last=0,seen=true;
  const draw=(t,dt)=>{x.clearRect(0,0,w,h);x.lineCap='round';
    for(const d of D){d.x-=d.v*dt;d.y+=Math.sin(t*.0012+d.l)*.15;if(d.x<-20){d.x=w*(.36+R()*.18);d.y=y0-h*.09+R()*(G*.6+h*.09)}x.strokeStyle=`rgba(206,120,72,${d.a*Math.min(1,(w*.54-d.x)/(w*.16))})`;x.lineWidth=1;x.beginPath();x.moveTo(d.x,d.y);x.lineTo(d.x+d.l,d.y-.6);x.stroke()}
    for(const q of Mo){q.y-=q.v*dt;q.x+=Math.sin(t*.0009+q.p)*.12;if(q.y<y0-h*.24){q.y=y0+G*.5;q.x=v2+(R()-.5)*w*(big?.3:.5)}x.globalAlpha=q.a*(.55+.45*Math.sin(t*.002+q.p));x.fillStyle='#fff0c8';x.beginPath();x.arc(q.x,q.y,q.z,0,6.283);x.fill()}x.globalAlpha=1};
  draw(0,0);if(o.still)return;watch(box,v=>seen=v);
  const loop=t=>{if(me!==run)return;if(seen&&t-last>33){draw(t,Math.min(.1,(t-last)/1000));last=t}requestAnimationFrame(loop)};requestAnimationFrame(loop)}

const P=q=>q.map(a=>f(a[0])+' '+f(a[1])).join('L');
const lie=p=>{let i=0;return x=>{if(x<p[i][0])i=0;while(i<p.length-2&&p[i+1][0]<x)i++;const a=p[i],b=p[i+1];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]||1)}};
const spruce=(R,x,y,H,k)=>{const n=Math.max(7,Math.round(H/12)),half=g=>{let d=`M${f(x-g*.6)} ${f(y-H)}`,px=x,py=y-H;
    for(let i=1;i<=n;i++){const t=i/n,yy=y-H*(1-.93*t),wd=H*(k||.2)*(.05+.95*Math.pow(t,.9))*(.8+R()*.4),bx=x+g*wd,by=yy+H*.018;
      d+=`Q${f((px+bx)/2+g*wd*.06)} ${f((py+by)/2+H*.014)} ${f(bx)} ${f(by)}`;px=x+g*wd*.44;py=yy-H*.004;d+=`Q${f(bx-g*wd*.22)} ${f(by+H*.006)} ${f(px)} ${f(py)}`}
    return `<path d="${d}L${f(x+g*H*.013)} ${f(y-H*.05)}L${f(x+g*H*.015)} ${f(y)}L${f(x-g*.6)} ${f(y)}Z"/>`};
  return half(-1)+half(1)};
const woods=(R,p,z,roof)=>{let d='',x=p[0][0];const xa=x,x1=p[p.length-1][0],a=R()*6.3,b=R()*6.3,yAt=lie(p);
  while(x<x1){const t=(x-xa)/(x1-xa),m=Math.pow(.5+.5*Math.sin(t*19+a)*Math.sin(t*7.3+b),1.300),y=yAt(x)+1.500,lean=(R()-.5)*.14;let hh=z*(.34+.72*m+R()*.36)*(R()<.06?1.300:1);
    if(roof)hh=Math.max(z*.2,Math.min(hh,y-roof(x-hh*.2,x+hh*.2)-2));
    const wd=hh*(.4+R()*.14),n=hh>z*.8?3:2,L=[],Q=[];for(let i=1;i<=n;i++){const u=i/n,yy=y-hh*(1-u),ww=wd*.5*(.25+.75*u);L.push([x-ww,yy+hh*.03]);Q.unshift([x+ww,yy+hh*.03]);if(i<n){L.push([x-ww*.5,yy-hh*.02]);Q.unshift([x+ww*.5,yy-hh*.02])}}
    d+=`M${f(x+lean*hh)} ${f(y-hh)}L${P(L)}L${P(Q)}Z`;x+=wd*(.3+R()*.34)}
  return d};
const clumps=(R,p,n,z,x0,x1,roof)=>{let d='';const y=lie(p),xa=p[0][0],L=p[p.length-1][0]-xa;
  for(let i=0;i<n;i++){let x=xa+L*(x0+(x1-x0)*(i+R())/n);const m=R()<.3?1:3+Math.floor(R()*5);
    for(let j=0;j<m;j++){const rr=z*(.55+R()*.75)*(m>1&&(!j||j===m-1)?.7:1),rx=rr*(1.050+R()*.4),cy=y(x)-rr*.55;
      if(!roof||cy-rr>roof(x-rx,x+rx)+1)d+=`<ellipse cx="${f(x)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(rr)}"/>`;x+=rr*(.9+R()*.5)}}return d};
const limbs=(R,x,y,s,o)=>{let d='',lv='';const br=(x,y,a,l,wd,n)=>{const x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;
    d+=`<path d="M${f(x)} ${f(y)}Q${f((x+x2)/2+(R()-.5)*l*o.bend)} ${f((y+y2)/2+(R()-.5)*l*o.bend*.5)} ${f(x2)} ${f(y2)}" stroke-width="${f(Math.max(.7,wd))}"/>`;
    if(n>0)for(let i=0,m=n===o.n?o.first:2;i<m;i++)br(x2,y2,Math.max(-3.142+o.lo,Math.min(-o.lo,a+(i-(m-1)/2)*o.sp+(R()-.5)*.4)),l*(.64+R()*.2),wd*.6,n-1);
    if(n<2)for(let i=0;i<o.leaf[0];i++){const z=(o.leaf[3]+R()*o.leaf[4])*s;lv+=`<ellipse cx="${f(x2+(R()-.5)*o.leaf[1]*s)}" cy="${f(y2+(R()-.5)*o.leaf[2]*s)}" rx="${f(z)}" ry="${f(z*o.leaf[5])}"/>`}};
  br(x,y,-1.571+o.lean,o.l*s,o.wd*s,o.n);return `<g fill="none" stroke="#02030a" stroke-linecap="round">${d}</g>${lv}`};
const cypress=(x,y,H)=>`<path d="M${f(x)} ${f(y-H)}C${f(x+H*.09)} ${f(y-H*.6)} ${f(x+H*.08)} ${f(y-H*.1)} ${f(x+H*.022)} ${f(y)}L${f(x-H*.022)} ${f(y)}C${f(x-H*.08)} ${f(y-H*.1)} ${f(x-H*.09)} ${f(y-H*.6)} ${f(x)} ${f(y-H)}Z"/>`;
const parasol=(R,x,y,H,lean,W)=>{const tx=x+lean*H,ty=y-H*.7,cx=tx+lean*H*.15,cy=y-H*.86;let rib='',lobes='';
  for(const u of [-.92,-.6,-.28,.05,.38,.68,.94])rib+=`M${f(tx)} ${f(ty+H*.03)}Q${f(tx+u*W*.3)} ${f(ty-H*.06)} ${f(cx+u*W*.88)} ${f(cy+H*.035-(1-u*u)*H*.02)}`;
  for(let i=0;i<=12;i++){const u=-1+i/6+(R()-.5)*.1,rr=H*(.05+.06*(1-u*u))*(.85+R()*.3);lobes+=`<ellipse cx="${f(cx+u*W)}" cy="${f(cy-(1-u*u)*H*.03-rr*.15)}" rx="${f(rr*1.250)}" ry="${f(rr*.86)}"/>`}
  for(let i=0;i<9;i++){const u=-.8+i/5+(R()-.5)*.12,rr=H*(.03+R()*.022);lobes+=`<circle cx="${f(cx+u*W)}" cy="${f(cy-(1-u*u)*H*.075-H*.045)}" r="${f(rr)}"/>`}
  return `<path d="M${f(x-H*.022)} ${f(y)}Q${f(x-H*.024+lean*H*.15)} ${f(y-H*.4)} ${f(tx-H*.013)} ${f(ty)}L${f(tx+H*.013)} ${f(ty)}Q${f(x+H*.024+lean*H*.15)} ${f(y-H*.4)} ${f(x+H*.022)} ${f(y)}Z"/><path d="${rib}" fill="none" stroke="#02030a" stroke-width="${f(Math.max(1.200,H*.012))}" stroke-linecap="round"/>${lobes}`};
const birch=(R,x,y,H,lean)=>{const at=t=>[x+lean*H*t*t,y-H*t],wd=t=>H*(.021-.016*t),a=[],b=[];for(let i=0;i<=12;i++){const t=i/12,q=at(t);a.push([q[0]-wd(t),q[1]]);b.unshift([q[0]+wd(t),q[1]])}
  let mk='',tw='',lv='';for(let i=0,n=Math.round(H/8);i<n;i++){const t=.03+R()*.8,q=at(t),ww=wd(t),sd=R()<.5?-1:1;mk+=`M${f(q[0]+sd*ww)} ${f(q[1])}l${f(-sd*ww*(.7+R()*.9))} ${f((R()-.5)*1.500)}`}
  for(let i=0,n=Math.round(8+H/30);i<n;i++){const t=.36+.62*(i+R()*.6)/n,q=at(t),sd=i%2?1:-1,l=H*(.17*(1-t)+.07)*(.8+R()*.4),c1=[q[0]+sd*l*.35,q[1]-l*.75],c2=[q[0]+sd*l*.9,q[1]-l*.7],e=[q[0]+sd*l*(.78+R()*.26),q[1]+l*(.3+R()*.35)];
    tw+=`M${f(q[0])} ${f(q[1])}C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(e[0])} ${f(e[1])}`;
    for(let j=0;j<4;j++){const k=.45+.55*(j+R())/4,u=1-k,bx=u*u*u*q[0]+3*u*u*k*c1[0]+3*u*k*k*c2[0]+k*k*k*e[0],by=u*u*u*q[1]+3*u*u*k*c1[1]+3*u*k*k*c2[1]+k*k*k*e[1],dl=l*(.22+R()*.34),dx=(R()-.5)*l*.1;
      tw+=`M${f(bx)} ${f(by)}q${f(dx*.3)} ${f(dl*.5)} ${f(dx)} ${f(dl)}`;
      for(let m=0;m<4;m++){const v=(m+R())/4;lv+=`<ellipse cx="${f(bx+dx*v*v+(R()-.5)*H*.012)}" cy="${f(by+dl*v)}" rx="${f(H*(.004+R()*.004))}" ry="${f(H*(.0065+R()*.006))}"/>`}}}
  return{trunk:`<path d="M${P(a)}L${P(b)}Z" fill="#a3afdf"/><path d="${mk}" fill="none" stroke="#0a0e24" stroke-width="${f(Math.max(1,H*.007))}"/>`,crown:`<path d="${tw}" fill="none" stroke="#02030a" stroke-width="${f(Math.max(.8,H*.005))}" stroke-linecap="round"/>${lv}`}};

const europe=(V,{w,h,big,ph,gx,tx,sx,ex,x0,hy,amp,left,roof})=>{const seed={oak:1066,boreal:1397,alp:1291,med:1492,atlantic:1415,plain:1569}[V];if(!seed)return null;
  const S=rnd(seed),E={y1:.812,a1:.021,k1:.12,y2:.852,a2:.018,k2:.28,fill1:'#263882'},gy=x=>hy(x)+3,cut=big?.66:left?1:.56,
    grad=(id,y,c0,c1)=>`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${f(y)}" x2="0" y2="${f(y+h*.062)}"><stop stop-color="${c0}"/><stop offset="1" stop-color="${c1}"/></linearGradient>`,
    edge=(y,al)=>`<path d="M-10 ${f(y)}H${f(w+10)}" fill="none" stroke="rgba(200,220,255,${al})" stroke-width=".800"/>`,
    glit=(n,y,cx,sp)=>{let a='',b='';for(let i=0;i<n;i++){const t=Math.pow(S(),1.700),yy=y+1.500+t*h*.036,x=cx+(S()+S()+S()-1.500)*sp*(.3+t),l=1.500+S()*(3+t*9);if(S()<.5)a+=`M${f(x-l/2)} ${f(yy)}h${f(l)}`;else b+=`M${f(x-l/2)} ${f(yy)}h${f(l)}`}
      return `<path d="${a}" fill="none" stroke="rgba(255,238,208,.560)" stroke-width=".800"/><path d="${b}" fill="none" stroke="rgba(255,238,208,.260)" stroke-width=".800"/>`};
  if(V==='oak'){Object.assign(E,{y1:.814,a1:.017,k1:.08,y2:.854,a2:.015,k2:.18});
    E.back=(r1,r2)=>({far:`<path d="${under(ridge(S,-10,w+10,h*.774,h*.009,50,.04),h)}" fill="#3d5cb4" opacity=".380"/><path d="${under(ridge(S,-10,w+10,h*.79,h*.012,60,.06),h)}" fill="#3350a6" opacity=".600"/>`,
      mid:`<g fill="#263882">${clumps(S,r1,big?8:4,h*.0085,0,cut,roof)}</g>`,fore:`<g fill="url(#gnear)">${clumps(S,r2,big?5:3,h*.012,0,cut,roof)}</g>`});
    E.front=()=>{const x=big?tx-w*.005:sx-w*.045;return{trees:[{x,y:gy(x),stay:1,svg:limbs(S,x,gy(x),ph/(big?40:48),{l:17,wd:8.500,n:4,first:3,sp:.9,lean:.03,bend:.25,lo:.3,leaf:[26,26,14,1.150,1.700,.82]})}]}}}
  if(V==='boreal'){Object.assign(E,{y1:.818,a1:.009,k1:.25,y2:.858,a2:.011,k2:.25});
    E.back=(r1,r2)=>{const r0=ridge(S,-10,w+10,h*.792,h*.007,60,.15);return{far:`<path d="${under(r0,h)}${woods(S,r0,h*.013)}" fill="#3350a6" opacity=".620"/>`,t1:woods(S,r1,h*.026,roof),t2:woods(S,r2,h*.042,roof)}};
    E.front=()=>{const at=(x,H,k)=>({x,y:gy(x),svg:spruce(S,x,gy(x),H,k)});
      return{trees:big?[at(ex-w*.025,ph*2.450,.2),at(ex+w*.055,ph*1.850,.21),at(ex-w*.1,ph*1.300,.22)]:[at(ex-w*.025,ph*2.450,.2),at(ex-w*.11,ph,.23),at(ex-w*.2,ph*.72,.24)]}};
    E.aurora=c=>{const X=c.getContext('2d'),q=Math.min(devicePixelRatio||1,2)*.5;c.width=Math.round(w*q);c.height=Math.round(h*q);X.scale(c.width/w,c.height/h);X.globalCompositeOperation='lighter';
      const curtain=(xa,xb,yb,rise,hi,al,p1,p2)=>{for(let x=xa;x<xb;x+=1.500){const t=(x-xa)/(xb-xa),env=Math.pow(Math.max(0,Math.sin(3.142*t)),.7),y=h*(yb-rise*t)+Math.sin(t*9+p1)*h*.016+Math.sin(t*21+p2)*h*.007,
            H=h*hi*(.45+.55*(.5+.5*Math.sin(t*37+p1*3)*Math.sin(t*13+p2)))*env,a=al*(.3+.7*Math.pow(.5+.5*Math.sin(t*90+p1*5)*Math.sin(t*23+p2*3),1.500))*env,g=X.createLinearGradient(0,y,0,y-H);
          g.addColorStop(0,'rgba(110,255,180,0)');g.addColorStop(.07,`rgba(96,255,172,${a})`);g.addColorStop(.4,`rgba(70,226,196,${a*.5})`);g.addColorStop(.78,`rgba(150,120,255,${a*.2})`);g.addColorStop(1,'rgba(150,120,255,0)');X.fillStyle=g;X.fillRect(x,y-H,2.200,H)}};
      curtain(-w*.06,w*(big?.5:.62),.8,.035,.32,.3,1.300,4.100);curtain(w*.02,w*(big?.42:.5),.795,.02,.38,.19,5.200,.7);if(big)curtain(w*.4,w*.76,.79,-.012,.24,.13,2.600,1.900)}}
  if(V==='alp'){const ys=h*.838;Object.assign(E,{y1:.838,a1:0,k1:0,y2:.874,a2:.013,k2:.3,fill1:'url(#gwater)'});
    E.back=(r1,r2)=>{const n=Math.round(w/80)===13?14:Math.max(9,Math.min(17,Math.round(w/80))),m=massif(S,-40,w+40,ys-h*.004,amp*.9,n,t=>.4+.6*Math.max(Math.exp(-(((t-.26)/.17)**2)),.82*Math.exp(-(((t-.68)/.14)**2))),w*.66),
        m0=massif(rnd(3571),-60,w+60,ys-h*.004,amp*.62,Math.max(7,Math.round(n*.75)),t=>.6+.4*Math.exp(-(((t-.5)/.3)**2)),w*.66),r0=ridge(S,-10,w+10,ys-h*.003,h*.003,50,.2),
        peaks=`<path d="${under(m0.p,h)}" fill="#415eae"/>`+m0.lit.map(q=>`<path d="M${P(q)}Z" fill="#dfe6ff" opacity=".160"/>`).join('')+`<path d="${under(m.p,h)}" fill="url(#ahaze)"/>`+m.lit.map(q=>`<path d="M${P(q)}Z" fill="url(#asnow)"/>`).join('')
          +`<path d="${under(r0,h)}${woods(S,r0,h*.012)}" fill="#22357f"/>`;
      let firs='';for(let i=0;i<(big?9:5);i++){const q=r2[Math.floor(S()*(r2.length-1)*cut)];firs+=spruce(S,q[0],q[1]+2,h*(.018+S()*.02),.24)}
      return{far:`<defs><linearGradient id="asnow" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#eef2ff" stop-opacity=".820"/><stop offset="1" stop-color="#cfd9ff" stop-opacity="0"/></linearGradient><linearGradient id="ahaze" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#425bb8"/><stop offset=".7" stop-color="#334aa1"/></linearGradient>${grad('gwater',ys,'#5a82c8','#2a438f')}<clipPath id="cwater"><rect x="-10" y="${f(ys)}" width="${f(w+20)}" height="${f(h)}"/></clipPath></defs>${peaks}`,
        mid:`<g clip-path="url(#cwater)"><g transform="matrix(1 0 0 -.3 0 ${f(ys*1.300)})" opacity=".460">${peaks}</g></g>${edge(ys,.5)}`,fore:`<g fill="url(#gnear)">${firs}</g>`}};
    E.front=()=>{const at=(x,H,k)=>({x,y:gy(x),svg:spruce(S,x,gy(x),H,k)});return{trees:big?[at(ex-w*.01,ph*2.150,.2),at(ex+w*.06,ph*1.550,.22)]:[at(ex-w*.02,ph*2.150,.2),at(ex-w*.12,ph*.95,.23)]}}}
  if(V==='med'||V==='atlantic'){const ys=h*.836,oc=V==='atlantic';Object.assign(E,{y1:.836,a1:0,k1:0,y2:oc?.878:.876,a2:oc?.011:.012,k2:oc?.55:.34,fill1:'url(#gwater)'});
    const cape=(x1,H,col,op)=>`<path d="M-10 ${f(ys+2)}L${P(ridge(S,-10,x1,ys,1,40,.3).map(([x,y],i,a)=>[x,ys+1-H*Math.pow(1-i/(a.length-1),1.250)*(.82+(ys-y)*.2)]))}L${f(x1)} ${f(ys+2)}Z" fill="${col}" opacity="${op}"/>`;
    E.back=()=>{let far=`<defs>${grad('gwater',ys,oc?'#4a7ac6':'#4f78bf',oc?'#17286f':'#1c2d76')}</defs>`,mid=edge(ys,.42);
      if(oc){far+=cape(w*(big?.26:.36),h*.012,'#3d5aae',.7);
        for(let i=0;i<8;i++){const y=ys+h*.004+Math.pow(i/7,1.500)*h*.034;mid+=`<path d="M-10 ${f(y)}q${f(w*.26)} ${f(-1.400-i*.2)} ${f(w*.52)} 0t${f(w*.52)} 0" fill="none" stroke="rgba(176,204,255,${f((.2-i*.014)*10)/10})" stroke-width=".700"/>`}
        const rock=(x,H,W)=>{const b=ys+h*.011;return roof(x-W,x+W)>b-H-2?'':`<path d="M${f(x-W*.6)} ${f(b)}Q${f(x-W*.57)} ${f(b-H*.5)} ${f(x-W*.36)} ${f(b-H*.7)}Q${f(x-W*.2)} ${f(b-H*1.050)} ${f(x-W*.02)} ${f(b-H*.94)}Q${f(x+W*.13)} ${f(b-H*.66)} ${f(x+W*.3)} ${f(b-H*.58)}Q${f(x+W*.53)} ${f(b-H*.42)} ${f(x+W*.6)} ${f(b)}Z" fill="#1c2c72"/><path d="M${f(x-W*.78)} ${f(b)}h${f(W*1.560)}" fill="none" stroke="rgba(226,238,255,.420)" stroke-width="1"/>`};
        mid+=rock(w*(big?.13:left?.8:.17),h*.021,Math.max(30,h*.062))+rock(w*(big?.2:left?.93:.31),h*.012,Math.max(18,h*.036))+glit(big?46:30,ys,gx-w*.03,w*(big?.07:.13))}
      else{far+=cape(w*(big?.5:.72),h*.016,'#3d5aae',.75)+cape(w*(big?.3:.46),h*.034,'#263882',1);
        let calm='';for(let i=0;i<(big?26:14);i++){const t=S(),l=w*(.02+S()*.05);calm+=`M${f(S()*w)} ${f(ys+h*.003+t*h*.034)}h${f(l)}`}
        mid+=`<path d="${calm}" fill="none" stroke="rgba(190,214,255,.150)" stroke-width=".700"/>`+glit(big?80:52,ys,gx-w*.03,w*(big?.08:.15))}
      return{far,mid}};
    E.front=oc?()=>{const x=big||!left?tx-w*.02:tx;return{trees:[{x,y:gy(x),stay:1,svg:parasol(S,x,gy(x),ph*1.950,left?-.03:.04,ph*(big?.92:left?.64:.74))}]}}
      :()=>{const xo=big?tx-w*.03:sx-w*.04,x1=big?ex+w*.03:ex-w*.012,x2=big?ex+w*.075:ex+w*.04;
        return{trees:[{x:xo,y:gy(xo),stay:1,svg:limbs(S,xo,gy(xo),ph/(big?48:50),{l:18,wd:7,n:4,first:2,sp:.85,lean:big?-.12:-.06,bend:.55,lo:.32,leaf:[16,20,13,1.200,2.200,.62]})},{x:x1,y:gy(x1),svg:cypress(x1,gy(x1),ph*2.250)},{x:x2,y:gy(x2),svg:cypress(x2,gy(x2),ph*1.700)}]}}}
  if(V==='plain'){Object.assign(E,{y1:.828,a1:.0035,k1:.05,y2:.858,a2:.004,k2:.06});
    E.back=r1=>{let rows='';const r0=ridge(S,-10,w+10,h*.8245,h*.0032,big?170:90,.85);for(let i=-7;i<=9;i++)rows+=`M${f(w*(big?.34:.3)+i*w*.02)} ${f(h*.864)}L${f(w*(big?.34:.3)+i*w*(big?.2:.3))} ${f(h*1.020)}`;
      return{mid:`<path d="${under(r0,h*.842)}" fill="#263882"/><g fill="#263882">${clumps(S,r1,big?9:5,h*.0075,0,1,roof)}</g>`,fore:`<path d="${rows}" fill="none" stroke="rgba(150,172,255,.085)" stroke-width="1"/>`}};
    E.front=()=>{let st='',ear='';for(let i=0;i<(big?330:170);i++){const x=x0+(w-x0)*S(),l=7+S()*11,d=2+S()*5+(S()-.5)*3,y=hy(x)+1.500;st+=`M${f(x)} ${f(y)}q${f(d*.25)} ${f(-l*.6)} ${f(d)} ${f(-l)}`;ear+=`M${f(x+d)} ${f(y-l)}l${f(d*.32)} ${f(-3.200-S()*2)}`}
      const at=(x,H,lean,stay)=>{const t=birch(S,x,gy(x),H,lean);return{x,y:gy(x),stay,pre:t.trunk,svg:t.crown}};
      return{trees:big?[at(ex+w*.035,ph*2.300,.035),at(tx-w*.03,ph*1.800,-.03,1),at(tx-w*.1,ph*1.350,-.045,1)]:left?[at(tx+w*.03,ph*2,.03,1),at(tx-w*.12,ph*1.550,-.035,1),at(tx-w*.235,ph*1.150,.04,1)]:[at(tx-w*.005,ph*2.300,.035,1),at(tx+w*.05,ph*1.900,-.03,1),at(tx-w*.05,ph*1.350,-.045,1)],
        grass:`<path d="${st}" stroke-width="1"/><path d="${ear}" stroke-width="2.300"/>`}}}
  return E};

const reach=s=>{const a=[];s.replace(/<(?:circle|ellipse) cx="([-\d.]+)" cy="([-\d.]+)" (?:r|rx)="([-\d.]+)"(?: ry="([-\d.]+)")?/g,(m,x,y,r,r2)=>{a.push([+x,+y,Math.max(+r,+(r2||0))])});
  s.replace(/<path d="([^"]*)"([^>]*)/g,(m,d,rest)=>{const hw=(+(/stroke-width="([\d.]+)"/.exec(rest)||[0,0])[1])/2;let px=0,py=0;
    d.replace(/([A-Za-z])([^A-Za-z]*)/g,(m2,c,t)=>{const n=t.trim()?t.trim().split(/[\s,]+/).map(Number):[];
      if('MLQCST'.includes(c))for(let i=0;i+1<n.length;i+=2)a.push([px=n[i],py=n[i+1],hw]);
      else if(c==='l')for(let i=0;i+1<n.length;i+=2)a.push([px+=n[i],py+=n[i+1],hw]);
      else if(c==='q'||c==='c'){const k=c==='q'?4:6;for(let i=0;i+k<=n.length;i+=k){for(let j=0;j<k;j+=2)a.push([px+n[i+j],py+n[i+j+1],hw]);px+=n[i+k-2];py+=n[i+k-1]}}
      else if(c==='H')for(const v of n)a.push([px=v,py,hw]);else if(c==='h')for(const v of n)a.push([px+=v,py,hw])})});return a};

function gazer(box,o){const me=box.run=(box.run||0)+1,uniq=t=>o.id?t.replace(/id="(\w+)"|url\(#(\w+)\)/g,(m,a,b)=>a?`id="${a}${o.id}"`:`url(#${b}${o.id})`):t,w=box.clientWidth,h=box.clientHeight,R=rnd(8128),L=Math.hypot(w,h),r=Math.min(devicePixelRatio||1,2),big=w>700;
  const gx0=w*(big?.735:.7),ph=Math.max(64,Math.min(h*.132,140)),x0=w*(big?.36:.1),top=h*.912;
  const K0=(o.fore&&o.keep||[]).filter(k=>k[1]+k[2]*.5<h*.8),K=K0.map(k=>[k[0],k[1],k[2]+Math.max(4,k[2]*.09)]),out=(Z,q)=>Z.every(k=>(q[0]-k[0])**2+(q[1]-k[1])**2>=(k[2]+(q[2]||0))**2),free=q=>out(K,q),
    body=x=>[[0,-147.5,11],[-16,-126.5,0],[16,-126.5,0],[-21.5,-100,0],[21.5,-100,0],[-21,-77,0],[21,-77,0]].map(q=>[x+q[0]*ph/160,top+1.5+q[1]*ph/160,q[2]*ph/160]),
    hz=h*({med:.836,atlantic:.836,alp:.838}[o.view]||.822),low=(o.fore&&o.keep||[]).filter(k=>!K0.includes(k)&&k[3]<hz+h*.018),
    spare=m=>q=>low.every(k=>out([[k[0],k[3],k[2]*.23+m]],q)&&(q[1]-(q[2]||0)>hz||out([[k[0],k[1],k[2]+m]],q))),near0=spare(0),near=spare(4),clear=x=>body(x).every(q=>free(q)&&near(q));
  let gx=gx0;if(!body(gx0).every(q=>out(K0,q)&&near0(q)))for(let i=2;i<=w*.26&&!clear(gx);i+=2)gx=clear(gx0-i)?gx0-i:gx0+i<w*.8&&clear(gx0+i)?gx0+i:gx0;
  const hy=x=>x<x0?h+9:x<gx?h+9-(h+9-top)*(.5-.5*Math.cos(Math.PI*(x-x0)/(gx-x0))):top+(x-gx)/(w-gx)*h*.026-Math.sin((x-gx)/(w-gx)*3.142)*h*.010;
  const hp=[];for(let x=x0;x<=w+4;x+=4)hp.push([x,hy(x)]);
  let grass='';for(let i=0;i<(big?170:90);i++){const x=x0+(w-x0)*R(),l=3+R()*9,d=(R()-.5)*7;grass+=`M${f(x)} ${f(hy(x)+1.500)}q${f(d*.3)} ${f(-l*.6)} ${f(d)} ${f(-l)}`}
  const left=!big&&K.length>0&&K.reduce((a,k)=>k[1]<a[1]?k:a)[0]<w/2,ex=w*(big?.9:.95),tx=left?gx-w*.27:ex,
    over=Z=>(xa,xb)=>Math.max(0,...Z.map(k=>{const d=Math.max(0,xa-k[0],k[0]-xb);return d<k[2]?k[1]+Math.sqrt(k[2]*k[2]-d*d):0})),roof=over(K),roof0=over(K0);
  const him=o.kind==='himal',R2=rnd(2909),amp=big?Math.min(h*.19,w*.14):h*.14,hb=h*.826;let far='';
  if(him){const m=massif(R2,-40,w+40,hb,amp,Math.max(10,Math.min(18,Math.round(w/76))),t=>.52+.48*Math.exp(-(((t-.3)/.22)**2)),w*.66),d=under(m.p,h),
      m0=massif(rnd(4177),-60,w+60,hb,amp*.8,Math.max(8,Math.min(14,Math.round(w/98))),t=>.55+.45*Math.exp(-(((t-.72)/.2)**2)),w*.66);
    far=`<path d="${under(m0.p,h)}" fill="#415eae"/>`+m0.lit.map(q=>`<path d="M${q.map(a=>f(a[0])+' '+f(a[1])).join('L')}Z" fill="#dfe6ff" opacity=".16"/>`).join('')+`<defs><linearGradient id="hsnow" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#eef2ff" stop-opacity=".82"/><stop offset="1" stop-color="#cfd9ff" stop-opacity="0"/></linearGradient><linearGradient id="hhaze" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#425bb8"/><stop offset=".7" stop-color="#334aa1"/></linearGradient></defs><path d="${d}" fill="url(#hhaze)"/>`+m.lit.map(q=>`<path d="M${q.map(a=>f(a[0])+' '+f(a[1])).join('L')}Z" fill="url(#hsnow)"/>`).join('')}
  const E=o.view?europe(o.view,{w,h,big,ph,gx:gx0,tx,sx:gx-w*.27,ex,x0,hy,amp,left,roof}):null,r1=ridge(R,-10,w+10,h*(E?E.y1:.812),h*(E?E.a1:.021),80,E?E.k1:.12),r2=ridge(R,-10,w+10,h*(E?E.y2:.852),h*(E?E.a2:.018),80,E?E.k2:.28);
  if(K.length)for(const q of r1.concat(r2))q[1]=Math.max(q[1],roof0(q[0]-4,q[0]+4)+2);
  const B=E?E.back(r1,r2):{};
  const svg=t=>`<svg class="ly" viewBox="0 0 ${f(w)} ${f(h)}" preserveAspectRatio="none">${t}</svg>`,farS=`${far}${B.far||''}`,
    nearS=`<path d="${under(r1,h)}${B.t1||''}" fill="${E?E.fill1:'#263882'}"/>${B.mid||''}<defs><linearGradient id="gnear" gradientUnits="userSpaceOnUse" x1="0" y1="${f(h*(E?E.y2:.852))}" x2="0" y2="${f(h)}"><stop stop-color="#0e1b4f"/><stop offset=".45" stop-color="#0e1b4f"/><stop offset="1" stop-color="#02030a"/></linearGradient></defs><path d="${under(r2,h)}${B.t2||''}" fill="url(#gnear)"/>${B.fore||''}`;
  box.innerHTML=uniq(`<canvas class="ly sky"></canvas>${E&&E.aurora?`<canvas class="ly aur${o.still?'':' sway'}"></canvas>`:''}<canvas class="ly fx"></canvas>
${o.fore?farS&&svg(farS):svg(farS+nearS)}`);
  if(E&&E.aurora)E.aurora(box.querySelector('.aur'));
  const front=o.front||document.getElementById('sceneF');
  const beside=q=>Math.abs(q[0]-gx)>ph*.15+7+(q[2]||0)||q[1]<top-ph*1.050-(q[2]||0),apart=q=>free(q)&&hid(q)&&(big||beside(q));
  const line=[lie(r1),lie(r2)],hid=q=>low.every(k=>(q[0]-k[0])**2+(q[1]-k[1])**2>=(k[2]+(q[2]||0))**2)||q[1]-(q[2]||0)>Math.min(line[0](q[0]),line[1](q[0]))-1;
  const stand=t=>{const P=reach((t.pre||'')+t.svg);if(P.every(q=>out(K0,q)&&hid(q)&&(big||!t.stay||beside(q))))return t;const lim=w*(big?.975:.99),dy=t.y-hy(t.x);let best=null;
    for(let dx=0;!dx||!t.stay&&t.x+dx<=lim;dx+=3){const nx=t.x+dx,ny=hy(nx)+dy;for(let s=1;s>.39;s-=.03)if(P.every(q=>apart([nx+s*(q[0]-t.x),ny+s*(q[1]-t.y),s*q[2]]))){const worth=s-1.200*dx/w;if(!best||worth>best.worth)best={worth,s,nx,ny};break}}
    const b=best||{s:.4,nx:t.x,ny:t.y},g=`<g transform="translate(${f(b.nx)} ${f(b.ny)}) scale(${b.s.toFixed(2)}) translate(${f(-t.x)} ${f(-t.y)})">`;return{svg:g+t.svg+'</g>',pre:t.pre&&g+t.pre+'</g>'}};
  if(front){const own=tree(R,tx,hy(tx)+2,ph/62),F=E?E.front():{},p1=left?tx:w*(big?.9:.905),p2=left?tx-w*.2:w*(big?.955:.99),
      T=(F.trees||(him&&o.palms?[{x:p1,y:hy(p1)+3,stay:left,svg:palmT(R2,p1,hy(p1)+3,ph*(o.palm||(o.fore?1.400:2.200)),-.1)},{x:p2,y:hy(p2)+3,stay:left,svg:palmT(R2,p2,hy(p2)+3,ph*(o.palm?o.palm*.68:o.fore?.950:1.400),.09)}]:[{x:tx,y:hy(tx)+2,stay:left,svg:own}])).map(stand);
    front.innerHTML=uniq(`${o.fore?svg(nearS):''}<svg class="ly" viewBox="0 0 ${f(w)} ${f(h)}" preserveAspectRatio="none">${T.map(t=>t.pre||'').join('')}<g fill="#02030a"><path d="${under(hp,h+12)}"/>${T.map(t=>t.svg).join('')}${person(gx,hy(gx)+1.500,ph)}</g>${F.grass?`<g class="grass" fill="none" stroke="#02030a" stroke-linecap="round">${F.grass}</g>`:`<path class="grass" d="${grass}" fill="none" stroke="#02030a" stroke-width="1.200" stroke-linecap="round"/>`}</svg>`)}
  const c=box.querySelector('.sky'),x=c.getContext('2d');c.width=w*r;c.height=h*r;x.scale(r,r);
  const G=()=>(R()+R()+R()+R()-2)/2,al=big?.56:1.060,ux=-Math.cos(al),uy=-Math.sin(al),vx=-uy,vy=ux,ox=gx0-w*.03,oy=h*.800;
  const at=(t,d)=>[ox+ux*t*L+vx*d*L,oy+uy*t*L+vy*d*L];
  x.globalCompositeOperation='lighter';
  const glow=(px,py,rad,k,a)=>{const g=x.createRadialGradient(px,py,0,px,py,rad);g.addColorStop(0,`rgba(${k},${a})`);g.addColorStop(1,`rgba(${k},0)`);x.fillStyle=g;x.fillRect(px-rad,py-rad,rad*2,rad*2)};
  const tint=[[255,214,160],[255,196,170],[214,170,255],[150,160,255],[110,170,255],[70,190,210]];
  for(let i=0;i<34;i++){const t=R()*1.150-.1,[px,py]=at(t,G()*(.07+.05*Math.max(0,t)));glow(px,py,L*(.09+R()*.12),tint[Math.min(5,Math.max(0,Math.floor(t*5+R()*1.800)))],(.03+R()*.04)*(1-Math.max(0,t)*.55))}
  for(let i=0;i<150;i++){const t=R()*1.100-.08,[px,py]=at(t,G()*(.05+.04*Math.max(0,t)));glow(px,py,L*(.012+R()*.045),tint[Math.min(5,Math.max(0,Math.floor(t*5+R()*2.200)))],(.03+R()*.075)*(1-Math.max(0,t)*.6))}
  for(let i=0;i<26;i++){const t=R()*.3-.06,[px,py]=at(t,G()*.04);glow(px,py,L*(.02+R()*.05),'255,226,180',.05+R()*.07)}
  for(let i=0;i<9;i++){const t=.05+R()*.7,[px,py]=at(t,G()*.05);glow(px,py,L*(.006+R()*.012),'255,120,170',.2+R()*.2)}
  x.globalCompositeOperation='source-over';
  for(let i=0;i<30;i++){const t=R()*.9-.03,[px,py]=at(t,(R()-.5)*.045+.006),rad=L*(.02+R()*.05);x.save();x.translate(px,py);x.rotate(Math.atan2(uy,ux)+(R()-.5)*.9);x.scale(1,.42);
    const g=x.createRadialGradient(0,0,0,0,0,rad);g.addColorStop(0,`rgba(13,20,52,${.22+R()*.25})`);g.addColorStop(1,'rgba(13,20,52,0)');x.fillStyle=g;x.fillRect(-rad,-rad,rad*2,rad*2);x.restore()}
  x.globalCompositeOperation='lighter';
  const dot=(px,py,z,a,k)=>{x.fillStyle=`rgba(${k},${a})`;x.beginPath();x.arc(px,py,z,0,6.283);x.fill()};
  for(let i=0,n=Math.round(L*4.2);i<n;i++){const t=R()*1.250-.15,[px,py]=at(t,G()*(.06+.055*Math.max(0,t)));if(py>h*.87)continue;dot(px,py,.25+R()*R()*.85,.18+R()*.6,R()<.14?'255,224,190':R()<.1?'200,215,255':'255,255,255')}
  for(let i=0,n=Math.round(w*h/700);i<n;i++){const py=R()*h*.84,z=.3+R()*R()*1.100;dot(R()*w,py,z,(.25+R()*.7)*(1-py/h*.5),R()<.1?'190,212,255':R()<.06?'255,222,184':'255,255,255')}
  const c2=box.querySelector('.fx'),y=c2.getContext('2d');c2.width=w*r;c2.height=h*r;y.scale(r,r);
  const tw=Array.from({length:Math.round(w*h/8500)},()=>({x:R()*w,y:R()*h*.76,s:.7+R()*R()*1.700,p:R()*6.283,v:.6+R()*1.600}));
  let fall=null,next=2200,last=0,seen=true;
  const draw=t=>{y.clearRect(0,0,w,h);y.fillStyle='#fff';
    for(const a of tw){const k=.5+.5*Math.sin(a.p+t*.0016*a.v);y.globalAlpha=.2+.8*k;y.beginPath();y.arc(a.x,a.y,a.s*(.75+.4*k),0,6.283);y.fill();
      if(a.s>1.700){y.globalAlpha=.3*k;y.lineWidth=.6;y.beginPath();for(let q=0;q<4;q++){const u=Math.cos(q*.785+.2)*a.s*3.600,v=Math.sin(q*.785+.2)*a.s*3.600;y.moveTo(a.x-u,a.y-v);y.lineTo(a.x+u,a.y+v)}y.strokeStyle='#fff';y.stroke()}}
    if(fall){const k=(t-fall.t)/fall.d;if(k>=1)fall=null;else{const hx=fall.x+fall.dx*k,hy2=fall.y+fall.dy*k,q=Math.min(k,.3),g=y.createLinearGradient(hx,hy2,hx-fall.dx*q,hy2-fall.dy*q);
      g.addColorStop(0,`rgba(255,255,255,${.95*(1-k*k)})`);g.addColorStop(1,'rgba(255,255,255,0)');y.globalAlpha=1;y.strokeStyle=g;y.lineWidth=1.500;y.lineCap='round';y.beginPath();y.moveTo(hx,hy2);y.lineTo(hx-fall.dx*q,hy2-fall.dy*q);y.stroke()}}
    else if(t>next){const s=R()<.5?-1:1;fall={t,d:650+R()*450,x:w*(.2+R()*.6),y:h*(.05+R()*.28),dx:s*w*(.3+R()*.22),dy:h*(.09+R()*.1)};next=t+3600+R()*6500}y.globalAlpha=1};
  draw(0);if(o.still)return;watch(box,v=>seen=v);
  const loop=t=>{if(me!==box.run)return;if(seen&&t-last>45){last=t;draw(t)}requestAnimationFrame(loop)};requestAnimationFrame(loop)}

function earth(box,o){++run;const w=box.clientWidth,h=box.clientHeight,big=w>700,dpr=Math.min(devicePixelRatio||1,2),k=big?1.700:1;
  const vh=Math.min(h,innerHeight||h),D=vh*(big?.25:.285),Rp=Math.max(w*1.150,vh*.95),cx=w*.5,ly=h-D,cy=ly+Rp,limb=x=>cy-Math.sqrt(Math.max(0,Rp*Rp-(x-cx)*(x-cx))),sx=cx+w*(big?.09:.15),sy=limb(sx)-1.500*k;
  const al=Math.max(Math.asin(Math.min(1,w*.5/Rp)),Math.atan(w*.5/(Rp-D)))+.03,P=2*al+.06,A=Math.min(1.571,al+P/2),hw=Math.ceil(Rp*Math.sin(A))+2,Hc=Math.ceil(Rp+3-(Rp-D-8)*Math.cos(A)),r=Math.max(.75,Math.min(dpr,Math.sqrt(6e6/(2*hw*Hc))));
  let gh='';[[.36,9,'150,205,255',.10],[.62,20,'255,190,130',.05],[1.150,7,'170,255,225',.10],[1.500,30,'140,170,255',.045]].forEach(([t,z,c,a])=>{gh+=`<i class="lens" style="left:${f(sx+(w*.5-sx)*t)}px;top:${f(sy+(ly*.56-sy)*t)}px;width:${f(z*k*2)}px;height:${f(z*k*2)}px;background:radial-gradient(circle,rgba(${c},${a}) 0,rgba(${c},${a*.7}) 55%,rgba(${c},0) 72%)"></i>`});
  box.innerHTML=`<i class="e-back" style="left:${f(sx)}px;top:${f(sy)}px"></i><div class="ly globe" style="background:radial-gradient(circle ${f(Rp)}px at ${f(cx)}px ${f(cy)}px,#01030a ${f(Rp-vh*.3)}px,#020816 ${f(Rp-vh*.06)}px,#051432 ${f(Rp-1)}px,rgba(5,20,50,0) ${f(Rp)}px)"><canvas class="turn${o.still?'':' turning'}" style="left:${f(cx-hw)}px;top:${f(ly-1)}px;width:${2*hw}px;height:${Hc}px;transform-origin:${hw}px ${f(Rp+1)}px;--P:${f(P*57.296)}deg"></canvas><canvas class="ly rim"></canvas></div>
<div class="e-flare" style="left:${f(sx)}px;top:${f(sy)}px"><i class="bloom"></i><i class="streak"></i><i class="spike a"></i><i class="spike b"></i><i class="spike c"></i><i class="core"></i></div>${gh}`;
  const c=box.querySelector('.turn'),X=c.getContext('2d');c.width=Math.round(2*hw*r);c.height=Math.round(Hc*r);X.scale(c.width/(2*hw),c.height/Hc);X.translate(hw,Rp+1);
  X.beginPath();X.arc(0,0,Rp,0,6.283);X.clip();
  const mist=R=>{for(let i=0,n=Math.round((big?52:30)*Rp*P/w);i<n;i++){const a=(R()-.5)*P,q=Rp-10-R()*D,u=q*Math.sin(a),v=-q*Math.cos(a),rx=(30+R()*90)*k,g=X.createRadialGradient(u,v,0,u,v,rx);g.addColorStop(0,`rgba(110,140,210,${.03+R()*.05})`);g.addColorStop(1,'rgba(110,140,210,0)');X.save();X.translate(u,v);X.rotate(a);X.scale(1,.34);X.translate(-u,-v);X.fillStyle=g;X.fillRect(u-rx,v-rx,rx*2,rx*2);X.restore()}};
  const town=R=>{const lamp=(u,v,z,al)=>{X.fillStyle=`rgba(255,${185+R()*45|0},${105+R()*60|0},${al})`;X.beginPath();X.arc(u,v,z,0,6.283);X.fill()};
    for(let n=0,N=Math.round((big?Math.max(130,w*.105):64)*Rp*P/w);n<N;n++){const a0=(R()-.5)*P,q=Rp-10*k-R()*R()*D*1.200,len=14+R()*120;let u=q*Math.sin(a0),v=-q*Math.cos(a0),a=R()*6.283;
      for(let i=0;i<len;i++){a+=(R()-.5)*1.200;const dp=Math.min(1,(Rp-Math.hypot(u,v))/(vh*.16))*.78+.22,st=(1.200+R()*2.600)*k;u+=Math.cos(a)*st;v+=Math.sin(a)*st*.6*dp;const dep=Rp-Math.hypot(u,v);if(dep<5*k||dep>D+4)break;if(R()<.4)continue;
        lamp(u,v,(.22+R()*.5)*k*(.55+.45*dp),(.25+R()*.6)*(.5+.5*dp));
        if(R()<.045){const m=6+Math.floor(R()*12),sp=(3+R()*7)*k;for(let j=0;j<m;j++){const t=R()*6.283,e=Math.sqrt(R())*sp;lamp(u+Math.cos(t)*e,v+Math.sin(t)*e*.6*dp,(.3+R()*.8)*k*(.55+.45*dp),.4+R()*.6)}
          const g=X.createRadialGradient(u,v,0,u,v,sp*2.200);g.addColorStop(0,'rgba(255,186,104,.300)');g.addColorStop(1,'rgba(255,186,104,0)');X.fillStyle=g;X.fillRect(u-sp*2.200,v-sp*2.200,sp*4.400,sp*4.400)}}}};
  const thrice=(draw,seed)=>{for(let i=-1;i<2;i++){X.save();X.rotate(i*P);draw(rnd(seed));X.restore()}};
  thrice(mist,360);X.globalCompositeOperation='lighter';thrice(town,1453);
  if(!o.still)watch(box,on=>c.style.animationPlayState=on?'running':'paused');
  const c2=box.querySelector('.rim'),Y=c2.getContext('2d'),R=rnd(97);c2.width=Math.round(w*dpr);c2.height=Math.round(h*dpr);Y.scale(c2.width/w,c2.height/h);
  Y.save();Y.beginPath();Y.arc(cx,cy,Rp,0,6.283);Y.clip();
  let G=Y.createRadialGradient(sx,sy,0,sx,sy,w*(big?.3:.46));G.addColorStop(0,'rgba(6,18,46,.960)');G.addColorStop(.45,'rgba(5,16,42,.800)');G.addColorStop(1,'rgba(4,12,34,0)');Y.fillStyle=G;Y.fillRect(0,0,w,h);
  Y.lineCap='round';const as=Math.atan2(sy-cy,sx-cx);for(let i=0;i<(big?46:26);i++){const a0=as+(R()-.5)*.36,span=.02+R()*.07,rad=Rp-(4+R()*R()*60)*k,near=Math.max(0,1-Math.abs(a0-as)/.18)*Math.max(.15,1-(Rp-rad)/(70*k));
    Y.strokeStyle=`rgba(255,${150+R()*70|0},${90+R()*90|0},${(.05+R()*.2)*near})`;Y.lineWidth=(.8+R()*2.400)*k;Y.beginPath();Y.arc(cx,cy,rad,a0-span,a0+span);Y.stroke()}
  Y.restore();
  const band=(inn,out,stops,reach,mask)=>{const oc=document.createElement('canvas');oc.width=c2.width;oc.height=c2.height;const Z=oc.getContext('2d');Z.scale(c2.width/w,c2.height/h);
    const g=Z.createRadialGradient(cx,cy,Rp+inn*k,cx,cy,Rp+out*k);stops.forEach(([t,col])=>g.addColorStop(t,col));Z.fillStyle=g;Z.fillRect(0,0,w,h);
    Z.globalCompositeOperation='destination-in';const m=Z.createRadialGradient(sx,sy,0,sx,sy,reach);mask.forEach(([t,al])=>m.addColorStop(t,`rgba(0,0,0,${al})`));Z.fillStyle=m;Z.fillRect(0,0,w,h);Y.drawImage(oc,0,0,w,h)};
  band(-3,34,[[0,'rgba(60,130,255,0)'],[.1,'rgba(110,180,255,.800)'],[.3,'rgba(60,130,255,.450)'],[.62,'rgba(40,95,235,.160)'],[1,'rgba(20,60,200,0)']],Math.max(w,h)*1.100,[[0,1],[.2,.85],[.45,.5],[.75,.26],[1,.16]]);
  band(-22,5,[[0,'rgba(255,90,40,0)'],[.4,'rgba(255,110,50,.550)'],[.7,'rgba(255,170,80,.900)'],[.86,'rgba(255,240,210,1)'],[1,'rgba(200,230,255,0)']],w*(big?.3:.5),[[0,1],[.3,.8],[.65,.3],[1,0]]);
  const sp=Math.min(.5,w*.5/Rp);for(let i=0;i<40;i++){const t0=-sp+i*sp/20,al=Math.pow(1-Math.abs(t0+sp/40)/sp,2.200);Y.strokeStyle=`rgba(255,246,228,${al})`;Y.lineWidth=1.300*k;Y.beginPath();Y.arc(cx,cy,Rp,as+t0,as+t0+sp/20+.002);Y.stroke()}}

return{2:fork,3:gazer,4:earth}})();

;
const HOW={"c":{"gb":["en","oak","north","nordic"],"ie":["en","oak","north","nordic"],"de":["de","oak","north","central"],"at":["de","alp","alp","central"],"ch":["de","alp","alp","central"],"fr":["fr","med","med","med"],"be":["fr","oak","north","central"],"be-nl":["nl","oak","north","central"],"nl":["nl","oak","north","central"],"lu":["fr","oak","north","central"],"es":["es","med","med","med"],"pt":["pt","atlantic","coast","med"],"it":["it","med","med","med"],"se":["sv","boreal","north","nordic"],"pl":["pl","plain","north","central"],"ua":["uk","plain","north","central"],"ro":["ro","alp","alp","altita"],"md":["ro","plain","north","altita"],"bg":["bg","alp","alp","roza"],"mk":["mk","alp","alp","ohrid"],"rs":["sr","alp","alp","malina"],"me":["sr","alp","alp","jadran"],"ba":["bs","alp","alp","una"],"hr":["hr","med","med","jadran"],"al":["sq","alp","alp","alpet"],"lt":["lt","plain","north","kopos"],"ad":["ca","alp","alp","pirineu"],"hu":["hu","plain","north","puszta"],"cz":["cs","oak","north","skaly"],"dk":["da","oak","north","klint"],"no":["no","boreal","north","fjord"],"fi":["fi","boreal","north","jarvi"],"sk":["sk","alp","alp","tatry"],"et":["am","","high","tibeb"],"ke":["sw","","savanna","kanga"],"tz":["sw","","coast","kanga"],"ug":["en","","high","kanga"],"rw":["en","","high","kanga"],"gh":["en","","savanna","weave"],"ng":["en","","savanna","weave"],"za":["en","","savanna","ndebele"],"zw":["en","","savanna","ndebele"],"zm":["en","","savanna","ndebele"],"bw":["en","","savanna","weave"],"na":["en","","savanna","weave"],"mw":["en","","high","ndebele"],"cm":["fr","","high","weave"],"cd":["fr","","forest","weave"],"cg":["fr","","forest","weave"],"ga":["fr","","forest","weave"],"bi":["fr","","high","kanga"],"ci":["fr","","coast","weave"],"tg":["fr","","savanna","weave"],"bj":["fr","","coast","weave"],"mg":["fr","","coast","kanga"],"ao":["pt","","coast","weave"],"mz":["pt","","coast","kanga"],"cv":["pt","","coast","kanga"],"gq":["es","","forest","weave"],"us":["en","","alp","central"],"ca":["en","","alp","central"],"br":["pt","","forest","latin"],"mx":["es","","high","latin"],"jm":["en","","coast","latin"],"tt":["en","","coast","latin"],"gy":["en","","forest","latin"],"ht":["fr","","coast","latin"],"ar":["es","","savanna","latin"],"bo":["es","","high","latin"],"cl":["es","","high","latin"],"co":["es","","high","latin"],"cr":["es","","forest","latin"],"cu":["es","","coast","latin"],"do":["es","","coast","latin"],"ec":["es","","high","latin"],"sv":["es","","high","latin"],"gt":["es","","high","latin"],"hn":["es","","forest","latin"],"ni":["es","","coast","latin"],"pa":["es","","coast","latin"],"py":["es","","savanna","latin"],"pe":["es","","high","latin"],"uy":["es","","savanna","latin"],"ve":["es","","forest","latin"],"ph":["tl","","coast","latin"],"in":["hi","","himal","jali"],"np":["ne","","himal","dhaka"],"cn":["zh","","himal","huiwen"],"ru":["ru","boreal","north","gzhel"],"gr":["el","med","med","elia"],"jp":["ja","","coast","seigaiha"],"th":["th","","forest","matmi"],"ge":["ka","","himal","kavkas"],"au":["en","","savanna","weave"],"nz":["en","","alp","nordic"],"vn":["vi","","coast","ruongbac"],"kr":["ko","","coast","jogakbo"],"kp":["ko","","alp","jogakbo"]},"n":{"en":"English","fr":"Français","de":"Deutsch","es":"Español","pt":"Português","it":"Italiano","nl":"Nederlands","sv":"Svenska","uk":"Українська","sw":"Kiswahili","am":"አማርኛ","hi":"हिन्दी","ne":"नेपाली","ar":"العربية","zh":"简体中文","ru":"Русский","el":"Ελληνικά","ro":"Română","bg":"Български","mk":"Македонски","sr":"Српски","bs":"Bosanski","hr":"Hrvatski","sq":"Shqip","lt":"Lietuvių","ca":"Català","hu":"Magyar","cs":"Čeština","da":"Dansk","pl":"Polski","no":"Norsk","fi":"Suomi","sk":"Slovenčina","bn":"বাংলা","ta":"தமிழ்","te":"తెలుగు","ml":"മലയാളം","tl":"Filipino (Tagalog)","vi":"Tiếng Việt","th":"ไทย","ja":"日本語","ko":"한국어","ka":"ქართული","ha":"Hausa","rw":"Ikinyarwanda","yo":"Yorùbá","om":"Afaan Oromoo","so":"Soomaali","rn":"Ikirundi","ln":"Lingala","ak":"Akan (Twi)"},"h":["ak","ha","ln","om","rn","rw","so","yo"],"s":{"1":[["ar/052035.m4a",6.15,[0.12,0.42,1.27,1.55,2.02,2.9,3.2,3.48,5.55]]],"2":[["ar/052035.m4a",6.15,[0.12,0.42,1.27,1.55,2.02,2.9,3.2,3.48,5.55]],["ar/052036.m4a",5.56,[0.08,0.4,1.02,2.44,3.4,3.78,4.08,5.1]]],"3":[["ar/002021.m4a",10.21,[0.14,1.58,3.02,3.6,4.44,4.78,5.52,6.22,7.44,8.14,8.98,9.8]]]},"v":{"en":{"1":[["en/052035.mp3",4.08]],"2":[["en/052035.mp3",4.08],["en/052036.mp3",4.96]],"3":[["en/002021.mp3",6.79]]},"fr":{"1":[["fr/052035.mp3",5.13]],"2":[["fr/052035.mp3",5.13],["fr/052036.mp3",5.06]],"3":[["fr/002021.mp3",8.37]]},"pt":{"1":[["pt/052035.mp3",3.6]],"2":[["pt/052035.mp3",3.6],["pt/052036.mp3",4.81]],"3":[["pt/002021.mp3",7.63]]},"nl":{"1":[["nl/052035.mp3",3.87]],"2":[["nl/052035.mp3",3.87],["nl/052036.mp3",5.77]],"3":[["nl/002021.mp3",8.39]]},"zh":{"1":[["zh/052035.mp3",7.65]],"2":[["zh/052035.mp3",7.65],["zh/052036.mp3",7.24]],"3":[["zh/002021.mp3",9.72]]},"ta":{"1":[["ta/052035.mp3",13.72]],"2":[["ta/052035.mp3",13.72],["ta/052036.mp3",20.96]],"3":[["ta/002021.mp3",10.59]]},"tl":{"1":[["tl/052035.mp3",5.85]],"2":[["tl/052035.mp3",5.85],["tl/052036.mp3",5.25]],"3":[["tl/002021.mp3",11.21]]},"vi":{"1":[["vi/052035.mp3",4.7]],"2":[["vi/052035.mp3",4.7],["vi/052036.mp3",8.05]],"3":[["vi/002021.mp3",10.34]]}},"w":{"en":{"play":"Listen","stop":"Pause","go":"Keep listening"},"fr":{"play":"Écouter","stop":"Pause","go":"Continuer l’écoute"},"de":{"play":"Anhören","stop":"Pause","go":"Weiterhören"},"es":{"play":"Escuchar","stop":"Pausa","go":"Seguir escuchando"},"pt":{"play":"Ouvir","stop":"Pausa","go":"Continuar a ouvir"},"it":{"play":"Ascolta","stop":"Pausa","go":"Continua ad ascoltare"},"nl":{"play":"Luister","stop":"Pauze","go":"Verder luisteren"},"sv":{"play":"Lyssna","stop":"Paus","go":"Fortsätt lyssna"},"uk":{"play":"Слухати","stop":"Пауза","go":"Слухати далі"},"sw":{"play":"Sikiliza","stop":"Simamisha","go":"Endelea kusikiliza"},"am":{"play":"አዳምጥ","stop":"አቁም","go":"ማዳመጥ ቀጥል"},"hi":{"play":"सुनें","stop":"रोकें","go":"आगे सुनें"},"ne":{"play":"सुन्नुहोस्","stop":"रोक्नुहोस्","go":"सुन्दै जानुहोस्"},"ar":{"play":"استمع","stop":"أوقف","go":"تابع الاستماع"},"zh":{"play":"聆听","stop":"暂停","go":"继续聆听"},"ru":{"play":"Слушать","stop":"Пауза","go":"Слушать дальше"},"el":{"play":"Ακούστε","stop":"Παύση","go":"Συνεχίστε την ακρόαση"},"ro":{"play":"Ascultă","stop":"Pauză","go":"Ascultă mai departe"},"bg":{"play":"Слушайте","stop":"Пауза","go":"Продължете да слушате"},"mk":{"play":"Слушајте","stop":"Пауза","go":"Продолжете со слушање"},"sr":{"play":"Слушајте","stop":"Пауза","go":"Наставите слушање"},"bs":{"play":"Slušajte","stop":"Pauza","go":"Nastavite slušanje"},"hr":{"play":"Slušajte","stop":"Pauza","go":"Nastavite slušati"},"sq":{"play":"Dëgjoni","stop":"Pauzë","go":"Vazhdoni të dëgjoni"},"lt":{"play":"Klausykite","stop":"Pauzė","go":"Klausykite toliau"},"ca":{"play":"Escolteu","stop":"Pausa","go":"Continueu escoltant"},"hu":{"play":"Hallgasd meg","stop":"Szünet","go":"Hallgasd tovább"},"cs":{"play":"Poslechněte si","stop":"Pauza","go":"Poslouchejte dál"},"da":{"play":"Lyt","stop":"Pause","go":"Lyt videre"},"pl":{"play":"Posłuchaj","stop":"Pauza","go":"Słuchaj dalej"},"no":{"play":"Lytt","stop":"Pause","go":"Lytt videre"},"fi":{"play":"Kuuntele","stop":"Tauko","go":"Jatka kuuntelua"},"sk":{"play":"Vypočujte si","stop":"Pauza","go":"Počúvajte ďalej"},"bn":{"play":"শুনুন","stop":"থামান","go":"শোনা চালিয়ে যান"},"ta":{"play":"கேளுங்கள்","stop":"இடைநிறுத்துங்கள்","go":"தொடர்ந்து கேளுங்கள்"},"te":{"play":"వినండి","stop":"ఆపండి","go":"వినడం కొనసాగించండి"},"ml":{"play":"കേൾക്കുക","stop":"നിർത്തുക","go":"തുടർന്ന് കേൾക്കുക"},"tl":{"play":"Pakinggan","stop":"I-pause","go":"Ipagpatuloy ang pakikinig"},"vi":{"play":"Nghe","stop":"Tạm dừng","go":"Nghe tiếp"},"th":{"play":"ฟัง","stop":"หยุดชั่วคราว","go":"ฟังต่อ"},"ja":{"play":"聴く","stop":"一時停止","go":"続けて聴く"},"ko":{"play":"듣기","stop":"일시 정지","go":"계속 듣기"},"ka":{"play":"მოსმენა","stop":"შეჩერება","go":"მოსმენის გაგრძელება"},"ha":{"play":"Ku saurara","stop":"Ku dakatar","go":"Ku ci gaba da saurare"},"rw":{"play":"Umva","stop":"Hagarika","go":"Komeza wumve"},"yo":{"play":"Ẹ tẹ́tí gbọ́","stop":"Ẹ dá a dúró","go":"Ẹ máa gbọ́ ọ lọ"},"om":{"play":"Dhaggeeffadhaa","stop":"Yeroof dhaabaa","go":"Dhaggeeffachuu itti fufaa"},"so":{"play":"Dhageyso","stop":"Hakadi","go":"Sii wad dhageysiga"},"rn":{"play":"Umviriza","stop":"Hagarika","go":"Bandanya wumviriza"},"ln":{"play":"Yoka","stop":"Telemisa","go":"Koba koyoka"},"ak":{"play":"Tie","stop":"Gyina kakra","go":"Toa so tie"}}};
const svgNS='http://www.w3.org/2000/svg',gcd=(a,b)=>b?gcd(b,a%b):a,drawn={};
function orn([n,ks,fill]){const key=n+'/'+ks+'/'+fill,R=47.400,pt=i=>{const a=2*Math.PI*i/n-Math.PI/2;return(50+R*Math.cos(a)).toFixed(2)+' '+(50+R*Math.sin(a)).toFixed(2)};
  if(!drawn[key]){let x='<circle cx="50" cy="50" r="49.400" class="ob"/>';
    ks.forEach((k,j)=>{let d='';const c=gcd(n,k);for(let q=0;q<c;q++){d+='M'+pt(q);for(let i=1;i<n/c;i++)d+='L'+pt(q+i*k);d+='Z'}
      if(j<fill)x+='<path d="'+d+'" class="of"/>';x+='<path d="'+d+'" class="ol ol'+j+'"/>'});
    drawn[key]=x+'<circle cx="50" cy="50" r="49.400" class="oo"/><circle cx="50" cy="50" r="47.500" class="oo2"/>'}
  const s=document.createElementNS(svgNS,'svg');s.setAttribute('viewBox','0 0 100 100');s.setAttribute('class','orn');s.setAttribute('aria-hidden','true');s.innerHTML=drawn[key];return s}
const GEO={nordic:[12,[3,4,5],2],central:[12,[3,4,5],2],gzhel:[12,[3,4,5],2],kopos:[12,[3,4,5],2],puszta:[12,[3,4,5],2],skaly:[12,[3,4,5],2],klint:[12,[3,4,5],2],fjord:[12,[3,4,5],2],jarvi:[12,[3,4,5],2],tatry:[12,[3,4,5],2],kavkas:[16,[4,7],1],med:[16,[4,7],1],elia:[16,[4,7],1],jadran:[16,[4,7],1],pirineu:[16,[4,7],1],latin:[16,[4,7],1],jali:[12,[3,5,2],1],dhaka:[12,[3,5,2],1]},GEO0=[16,[4,6,2],2];

;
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
