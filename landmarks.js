const G=(x,y,s,d)=>`<g transform="translate(${x} ${y}) scale(${s})">${d}</g>`;
const house=(w,r,d='#3a2a22')=>`<path fill="${w}" d="M0 0h70v-44H0z"/><path fill="#0002" d="M46 0h24v-44H46z"/><path fill="${r}" d="M-8-42 35-80l43 38z"/><path fill="${d}" d="M28 0h15v-24H28z"/><path fill="#ffe9a8" d="M8-32h13v13H8zM50-32h13v13H50z"/>`;
const timber=r=>`<path fill="#f6ecd8" d="M0 0h64v-92H0z"/><path fill="${r}" d="M-6-90 32-138l38 48z"/><path fill="none" stroke="#5a3a26" stroke-width="5" d="M2 0v-90M32 0v-90M62 0v-90M0-46h64M0-90h64M2-46l30-42M62-46 32-88M2-2l30-42M62-2 32-44"/><path fill="#ffe08a" d="M11-34h12v16H11zM41-34h12v16H41z"/>`;
const mill=`<path fill="#8b4a2f" d="M-24 0-14-88h28L24 0z"/><path fill="#0002" d="M4-88h10L24 0H8z"/><path fill="#2f3b44" d="M-17-86q17-30 34 0z"/><path fill="#ffe9a8" d="M-6-60H6v14H-6z"/><g transform="translate(0 -88) rotate(24)" fill="#fffaf0" stroke="#4a3528" stroke-width="2"><path d="M-2-4h13v-64H-2zM4-2v13h64V-2zM2 4h-13v64H2zM-4 2v-13h-64V2z"/></g>`;
const rows=(c,d,n=7)=>`<path fill="${c}" d="M0 452q200-26 400 0v110H0z"/>`+Array.from({length:n},(_,i)=>`<path fill="none" stroke="${d}" stroke-width="10" stroke-linecap="round" d="M${200+(i-(n-1)/2)*24} 446Q${200+(i-(n-1)/2)*50} 490 ${200+(i-(n-1)/2)*110} 565"/>`).join('');
const sun=(x,y,s)=>G(x,y,s,`<path stroke="#3f6b35" stroke-width="5" fill="none" d="M0 0v70"/><path fill="#4f8040" d="M0 40q22-20 30 0-14 14-30 0zM0 54q-22-20-30 0 14 14 30 0z"/>${[0,30,60,90,120,150].map(a=>`<ellipse rx="25" ry="7" fill="#f5b81c" transform="rotate(${a})"/>`).join('')}<circle r="12" fill="#5a3517"/>`);
const hut=(w='#b9784a',t='#c79a4e')=>`<path fill="${w}" d="M-30 0v-36h60V0z"/><path fill="#0002" d="M10-36h20V0H10z"/><path fill="${t}" d="M-44-32Q-14-56 0-92q14 36 44 60-44 14-88 0z"/><path fill="#7d5a2a" d="M0-92q14 36 44 60l-26 7Q14-60 0-92z" opacity=".35"/><path fill="#3a2015" d="M-9 0v-26q9-10 18 0V0z"/>`;
const baobab=`<path fill="#7a4a35" d="M-20 0q8-60-2-120l-28-26 6-5 30 20-6-34 8-1 9 32 2-40h8l1 40 14-32 7 3-9 34 32-20 5 6-31 27q-10 60 1 116z"/><path fill="#0002" d="M6 0V-120l14 4q-8 60 2 116z"/><g fill="#5c7a3f"><ellipse cx="-46" cy="-150" rx="22" ry="9"/><ellipse cx="-14" cy="-172" rx="22" ry="10"/><ellipse cx="16" cy="-176" rx="24" ry="10"/><ellipse cx="50" cy="-150" rx="22" ry="9"/></g>`;
const dhow=`<path fill="#fff6e2" d="M4-14Q-6-70 34-112 52-60 46-14z"/><path fill="#0001" d="M34-112Q52-60 46-14H30q8-50 4-98z"/><path fill="#6b3820" d="M-34-12H64q-10 24-28 24h-46q-16-2-24-24z"/><path stroke="#4a2818" stroke-width="4" d="M10-12 14-84"/>`;
const falls=`<path fill="#5d7a5e" d="M0 330h400v130H0z"/><path fill="#46604a" d="M0 330h400v14H0z"/>${[60,104,150,192,238,284,326].map((x,i)=>`<path fill="${i%2?'#e6f6f6':'#ffffff'}" d="M${x} 336h30l4 126h-38z"/>`).join('')}<ellipse cx="200" cy="462" rx="220" ry="26" fill="#fff" opacity=".75"/><path fill="#2f5d44" d="M0 474q200-30 400 0v90H0z"/>`;
const terr=(a,b,c)=>[[330,a],[372,b],[412,a],[448,b],[486,c]].map(([y,k],i)=>`<path fill="${k}" d="M0 ${y+(i%2?24:0)}Q${i%2?120:270} ${y-44} 400 ${y+(i%2?0:26)}V560H0z"/><path fill="none" stroke="#fff3" stroke-width="3" d="M0 ${y+14+(i%2?24:0)}Q${i%2?120:270} ${y-30} 400 ${y+14+(i%2?0:26)}"/>`).join('');
const kili=`<path fill="#7f7fa0" d="M0 390Q110 330 160 262q40-16 84 0 50 74 156 128z"/><path fill="#fff" d="M160 262q40-16 84 0l22 30-20-6-14 18-18-16-18 20-18-18-16 14-14-10-14 8z"/>`;
const aloe=(x,y,s)=>G(x,y,s,`<g fill="#5c8a6b"><path d="M0 0Q-34-14-46-44-20-30 0 0zM0 0Q34-14 46-44 20-30 0 0zM0 0Q-18-26-16-58-2-32 0 0zM0 0Q18-26 16-58 2-32 0 0z"/></g><path stroke="#6d4a30" stroke-width="4" d="M0-20v-60"/><path fill="#e2552c" d="M-7-76q7-40 14 0z"/>`);
const cactus=(x,y,s)=>G(x,y,s,`<g fill="none" stroke="#2f6b4a" stroke-width="18" stroke-linecap="round"><path d="M0 0v-120M0-40h-28v-36M0-60h28v-40"/></g>`);
const town=(cs,r)=>cs.map((c,i)=>G(70+i*42,436-[18,30,42,34,22,10][i%6],.62,house(c,r[i%r.length]))).join('');
const landmarks={
gb:G(62,470,1,house('#c98563','#47535f'))+G(140,466,.8,house('#d9a27e','#47535f'))+G(262,470,1,house('#b96f52','#3f4a55')),
ie:G(230,466,1.05,house('#ffffff','#c99a4e','#a8322a'))+`<g fill="#8e9a94">${Array.from({length:12},(_,i)=>`<rect x="${i*34}" y="${476+i%2*3}" width="30" height="14" rx="5"/>`).join('')}</g>`,
se:G(110,470,1.15,house('#a8322a','#3b4247','#ffffff'))+G(278,468,.7,house('#a8322a','#3b4247','#ffffff')),
de:G(62,480,1,timber('#a4462c'))+G(134,480,.88,timber('#8c3b28'))+G(270,480,.95,timber('#a4462c')),
at:G(110,472,1.2,house('#8a5a38','#5a3a26')),ch:G(236,470,1.3,house('#7d4a2c','#4a2f20')),
be:[0,1,2,3,4].map(i=>G(66+i*56,476,1,`<path fill="${['#c9774f','#e2b66b','#a9553c','#d9c6a0','#b8683f'][i]}" d="M0 0h52v-84h-8v-12h-9v-12H17v12H8v12H0z"/><path fill="#ffe9a8" d="M9-72h12v16H9zM31-72h12v16H31zM9-42h12v16H9zM31-42h12v16H31z"/>`)).join(''),
nl:`<path fill="#7db7cf" d="M0 420h400v40H0z"/>`+rows('#5f8f4e','#e2574c')+G(250,450,1.35,mill),
pl:G(118,474,1.1,house('#8a5b3a','#54402f'))+G(280,470,.8,house('#9a6a45','#54402f')),
ua:`<path fill="#e6b931" d="M0 420q200-24 400 0v140H0z"/>`+[[70,500,1],[140,478,.75],[205,505,1.05],[275,480,.8],[340,502,1]].map(a=>sun(...a)).join(''),
us:`<path fill="#d9b25a" d="M0 425q200-20 400 0v140H0z"/>`+G(100,452,1.25,house('#a8322a','#5a5f66','#ffffff')),
fr:rows('#6f8a4a','#8d6bb0',9)+G(222,440,.9,house('#ecd9b0','#c0673f')),es:town(['#fff','#fff','#fbf3e4','#fff','#fff','#fbf3e4'],['#c1552f']),
pt:town(['#f3c64f','#e98f8a','#fff','#9cc7dd','#f3c64f','#fff'],['#c1552f']),it:town(['#e8b67a','#d99a62','#ecc48e','#d99a62','#e8b67a'],['#a84a2c'])+cyp(60,480,130,'#2c5a4a')+cyp(340,480,150,'#2c5a4a'),
et:terr('#7ea75f','#5b8f55','#3a6e45')+G(120,470,1.1,hut())+G(280,488,.9,hut()),
ke:kili+hill('M0 400q200-26 400 0','#b9783e')+aca(120,465,190,'#3f2a1e')+aca(320,440,90,'#5a3a24')+hill('M0 458q200-20 400 4','#7d4a22'),
tz:G(190,384,1.25,dhow)+palm(330,500,200,'#17505a'),ug:terr('#6faa63','#4d8f55','#2f6b43')+palm(320,510,150,'#1c4a35'),rw:terr('#86b765','#62a05a','#357a4a'),bi:terr('#9cba62','#6fa35a','#3f7a48')+G(120,474,.9,hut('#a8623c')),
gh:hill('M0 440q200-20 400 4','#7a3520')+G(110,482,1.1,hut('#b5613a'))+G(230,474,.85,hut('#c47a4c'))+palm(335,500,210,'#3d2a1c'),
ng:hill('M0 440q200-20 400 4','#7a3520')+baobabAt(110,470,1.05)+G(260,478,1,hut('#b5613a')),
ci:`<path fill="#7a5a34" d="M50 452h160v8H50z"/>`+G(256,392,.8,dhow),cm:`<path fill="#4a5a58" d="M0 400Q120 340 190 236q26-10 52 0 60 100 158 164z"/>`+hill('M0 420q200-44 400 0','#3a7c62')+palm(320,500,170,'#143c30'),
cd:`<path fill="#7ab8b4" d="M0 440q200 24 400-6v60q-200 26-400 0z"/>`+G(190,466,1,`<path fill="#4a2a18" d="M-70 0H70q-20 16-40 16h-60q-20 0-40-16z"/>`)+palm(66,520,230,'#124033'),
ga:palm(120,520,150,'#0f3a2e')+palm(290,520,190,'#0f3a2e'),
mz:G(200,384,1.35,dhow),mg:hill('M0 420q200-20 400 0','#c98a4a')+G(100,480,1.1,baobab)+G(210,460,.8,baobab)+G(310,484,1.15,baobab),
ao:hill('M0 430q200-24 400 0','#b9673a')+baobabAt(290,478,1.2),cv:`<path fill="#8a6a58" d="M60 352q50-86 110-96 60 20 130 96z"/>`+G(120,474,.9,house('#f3c64f','#b5482c'))+G(200,470,.8,house('#7fc4c9','#b5482c')),gq:`<path fill="#5a7a70" d="M0 390q130-60 190-130 40-10 60 10 60 90 150 120z"/>`+palm(330,510,220,'#10382c'),
za:`<path fill="#7d8aa6" d="M0 400 70 300h260l70 100z"/><path fill="#6a7793" d="M70 300 96 400h30l-8-100zM210 300l14 100h36l-20-100z"/><path fill="#fff" opacity=".7" d="M60 304q60-18 140-8t140 6q-50 14-140 8t-140-6z"/>`+hill('M0 400q200-30 400 0','#a8763e')+hill('M0 450q200-26 400 6','#6f5a2e')+aloe(100,474,1.2)+aloe(300,482,1.4),
zw:falls,zm:falls+aca(330,500,110,'#1f3d2c'),mw:`<path fill="#4fa3b5" d="M0 384h400v80H0z"/>`+G(230,420,1,`<path fill="#5a3320" d="M-60 0H60q-16 14-36 14h-50q-18 0-34-14z"/>`)+hill('M0 454q200-26 400 8','#c99a5a')+G(110,494,1,hut()),
cg:palm(300,520,210,'#123f31'),br:`<path fill="#4fa3b5" d="M0 404h400v70H0z"/><path fill="#2f6b4f" d="M190 420q6-150 56-160 46 14 60 160z"/>`+palm(90,500,210,'#10382c')+hill('M0 466q200-26 400 8','#ead29a'),
mx:hill('M0 440q200-26 400 6','#b5733c')+cactus(110,490,1.1)+cactus(310,500,1.4)+G(170,484,.8,house('#e2574c','#7a3a22')),
ph:terr('#8cc06a','#5fa65a','#3a8a58')+G(280,500,1,`<path stroke="#6b4a2c" stroke-width="6" d="M-28 0v-30M28 0v-30"/><path fill="#c79a5c" d="M-36-28h72v-34h-72z"/><path fill="#8a6234" d="M-52-58 0-104l52 46z"/>`)};
function baobabAt(x,y,s){return G(x,y,s,baobab)}
