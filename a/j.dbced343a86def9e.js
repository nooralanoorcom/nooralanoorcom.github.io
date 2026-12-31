const families={
nordic:{font:'Figtree',head:'Figtree',r:4},
central:{font:'Source Sans 3',head:'Source Serif 4',r:2},
med:{font:'Lora',head:'Lora',r:10},
weave:{font:'Outfit',head:'Outfit',r:0},
kanga:{font:'Nunito Sans',head:'Nunito Sans',r:14},
tibeb:{font:'Noto Sans Ethiopic',head:'Noto Serif Ethiopic',r:2},
ndebele:{font:'Outfit',head:'Outfit',r:0},
latin:{font:'Nunito Sans',head:'Nunito Sans',r:18},
jali:{font:'Anek Devanagari',head:'Anek Devanagari',r:12},
dhaka:{font:'Anek Devanagari',head:'Anek Devanagari',r:10},
huiwen:{font:'PingFang SC',head:'Songti SC',r:6},
gzhel:{font:'Onest',head:'Source Serif 4',r:8},
elia:{font:'Inter',head:'Source Serif 4',r:8},
altita:{font:'Onest',head:'Source Serif 4',r:8},
roza:{font:'Onest',head:'Source Serif 4',r:8},
ohrid:{font:'Onest',head:'Source Serif 4',r:8},
malina:{font:'Onest',head:'Source Serif 4',r:8},
una:{font:'Onest',head:'Source Serif 4',r:8},
jadran:{font:'Onest',head:'Source Serif 4',r:8},
alpet:{font:'Onest',head:'Source Serif 4',r:8},
kopos:{font:'Onest',head:'Source Serif 4',r:8},
pirineu:{font:'Onest',head:'Source Serif 4',r:8},
puszta:{font:'Onest',head:'Source Serif 4',r:8},
skaly:{font:'Onest',head:'Source Serif 4',r:8},
klint:{font:'Onest',head:'Source Serif 4',r:8},
fjord:{font:'Onest',head:'Source Serif 4',r:8},
jarvi:{font:'Onest',head:'Source Serif 4',r:8},
tatry:{font:'Onest',head:'Source Serif 4',r:8},
seigaiha:{font:'Hiragino Sans',head:'Hiragino Mincho ProN',r:6},
jogakbo:{font:'Apple SD Gothic Neo',head:'Apple SD Gothic Neo',r:6},
matmi:{font:'Anuphan',head:'Anuphan',r:8},
kavkas:{font:'Noto Sans Georgian',head:'Noto Serif Georgian',r:8},
ruongbac:{font:'Source Sans 3',head:'Source Serif 4',r:8}};
const looks={
se:['nordic','#f3f1ea','#17303f','#a8322a','#24506b','#e9eef0'],gb:['nordic','#e8ece6','#1b2c3a','#9b2335','#1f3f5b','#eef0ea'],ie:['nordic','#e4eddf','#1c3527','#a4461c','#24563f','#eff4eb'],
de:['central','#ffffff','#1a1a1a','#b3261e','#2b2b2b','#f3f0e8'],at:['central','#f7f3ec','#2a211c','#b0202a','#4a3328','#f3ece1'],ch:['central','#ffffff','#1a1a1a','#c4161c','#33424d','#eef1f3'],be:['central','#f4efe4','#241f1a','#8f2f1f','#3b3128','#efe7d8'],'be-nl':['central','#f4efe4','#241f1a','#8f2f1f','#3b3128','#efe7d8'],
nl:['central','#dfeaf2','#152a40','#b5430c','#1f4a78','#edf3f7'],pl:['central','#faf5ee','#33191b','#b01e33','#5b2230','#f5ebe3'],ua:['central','#fbf3d4','#1d2c44','#1f5fa8','#234b7d','#fbf7e6'],us:['central','#f2efe8','#1b2838','#a92e2b','#243b55','#edf0f2'],
fr:['med','#f4efe6','#20293a','#a5402d','#33507a','#f1ebdf'],es:['med','#b4482a','#ffffff','#7a1f12','#7d3a1e','#faeedd'],pt:['med','#1f5a94','#ffffff','#a8571a','#1c4470','#ecf2f7'],it:['med','#f1dcb8','#3a2418','#9c3a22','#5f6b3a','#f8efdf'],
gh:['weave','#14532d','#ffffff','#a81f1f','#1c1a17','#fdf3cf'],ng:['weave','#1c3a68','#ffffff','#a34a12','#142a4c','#e9eef7'],ci:['weave','#a8480f','#ffffff','#1e5b3a','#5a2a10','#fdeedd'],cm:['weave','#7a1f1f','#ffffff','#1f6140','#3a1512','#fbeee0'],cd:['weave','#6b3a1c','#ffffff','#a3301c','#33200f','#f7ecd9'],cg:['weave','#1f5c3f','#ffffff','#a8321f','#173a2a','#f6f1d6'],ga:['weave','#17594a','#ffffff','#a3520e','#123c33','#eaf4ec'],ao:['weave','#8a2320','#ffffff','#1f1a18','#2a1917','#fbeedd'],gq:['weave','#1d6147','#ffffff','#a8402a','#174234','#eef5e8'],
ke:['kanga','#8f1f24','#ffffff','#1d1a18','#1f1a18','#fdeee4'],tz:['kanga','#0f5f6b','#ffffff','#b0431f','#123f58','#fdf3dc'],ug:['kanga','#8a3f0c','#ffffff','#2a1a10','#3a2415','#fdf1d8'],rw:['kanga','#1f6146','#ffffff','#9a4a10','#1b4334','#f1f5e1'],bi:['kanga','#7d2a2a','#ffffff','#1f5c40','#2f1b1a','#f8eee2'],mz:['kanga','#0f5c74','#ffffff','#a83a4a','#5a1f3a','#fdeef0'],mg:['kanga','#a03a1c','#ffffff','#1f5a44','#54281a','#f9eddc'],cv:['kanga','#1b4f86','#ffffff','#a8461c','#153a62','#eaf2f8'],
et:['tibeb','#fbf8f0','#2a2118','#a3281f','#1f5a3a','#f6f0dd'],
za:['ndebele','#ffffff','#1a1a1a','#a32a68','#1f4e9c','#fdf3d6'],zw:['ndebele','#f3e6cf','#2b1c12','#9c3a16','#4a2f1e','#f8f0e0'],zm:['ndebele','#a04a12','#ffffff','#1f5a3c','#3f2412','#fdf0de'],mw:['ndebele','#fbeee0','#3a1614','#a8281f','#1d5a66','#fdf4ea'],
br:['latin','#0f6a4a','#ffffff','#b04a0c','#0f4f6a','#fdf6da'],mx:['latin','#a3195b','#ffffff','#8a4a00','#175a5c','#fdf0e2'],ph:['latin','#0c5f7a','#ffffff','#b8402e','#154560','#fdf4e0'],
ar:['latin','#4b3f7d','#ffffff','#7b5ea7','#2f3a66','#f3f0f8'],bo:['latin','#8a1f5c','#ffffff','#b5433c','#2a5a6e','#f7f0f3'],cl:['latin','#22335c','#ffffff','#a8562a','#3a2f4a','#f4efe8'],
co:['latin','#5a3420','#ffffff','#2f6b4a','#3b2a1e','#f6efe4'],cr:['latin','#1f5c46','#ffffff','#b0502a','#174a55','#eff5ec'],cu:['latin','#14606f','#ffffff','#8a5a24','#234a5c','#f1f5f1'],
do:['latin','#1b6f8a','#ffffff','#a8641c','#1d4f66','#eef6f7'],ec:['latin','#2b5d3c','#ffffff','#a34a2a','#27495f','#f4f3e6'],sv:['latin','#263a7a','#ffffff','#4a62a8','#1f2c57','#eef0f8'],
gt:['latin','#7a2350','#ffffff','#2c6b6f','#4a2350','#f8eff3'],hn:['latin','#2f6b5a','#ffffff','#8a5a2c','#28493f','#f0f4ee'],ni:['latin','#1f4f63','#ffffff','#9a4a2a','#2a3f4a','#eff3f3'],
pa:['latin','#8f2a2a','#ffffff','#1f6a6a','#4a2230','#faf0ea'],py:['latin','#a33a68','#ffffff','#3f6b4a','#5a2a44','#fbf0f4'],pe:['latin','#8a3b1c','#ffffff','#5a2a6a','#4a2a1e','#faf0e4'],
uy:['latin','#2a5a78','#ffffff','#8a6a2a','#264459','#eff3f5'],ve:['latin','#1d6a52','#ffffff','#a5602a','#1f4a5a','#eef5f0'],
in:['jali','#1b2263','#ffffff','#2b3990','#0e5f64','#f4eedd'],
np:['dhaka','#16264f','#ffffff','#a61e3a','#274b7a','#f2eee6'],
cn:['huiwen','#16263f','#ffffff','#1f6b57','#1d3557','#eef1e6'],
ru:['gzhel','#152f66','#ffffff','#1c3f94','#1a3a78','#eef2f8'],
gr:['elia','#2c3a1f','#ffffff','#5d6b2a','#3f4b22','#f4f1e2'],
ro:['altita','#7d1f26','#ffffff','#a8222d','#1f1a18','#f6f1e4'],
bg:['roza','#7a1f3d','#ffffff','#c2456b','#6b1f3a','#fbf1f0'],
mk:['ohrid','#12506b','#ffffff','#1a7088','#0d3b52','#eef6f8'],
rs:['malina','#1f4a33','#ffffff','#b3214f','#173826','#f6f4ea'],
ba:['una','#0e5248','#ffffff','#147566','#0a3d37','#eef6f3'],
hr:['jadran','#0a5a8c','#ffffff','#0c7396','#083a5e','#eef5f9'],
al:['alpet','#2a4656','#ffffff','#2f7d5f','#1d323f','#eef3f1'],
lt:['kopos','#1d4f63','#ffffff','#9a5a08','#123a48','#f4f1e8'],
ad:['pirineu','#3d3a57','#ffffff','#1c6c8a','#282639','#f2f1f5'],
hu:['puszta','#2e2a6e','#ffffff','#8a5a0c','#1f1c4f','#f4f1e8'],
cz:['skaly','#1d4a3a','#ffffff','#8a4a1c','#123227','#f3f1e6'],
dk:['klint','#1b4b7a','#ffffff','#2f6b3d','#123456','#f1f4f2'],
no:['fjord','#0f4c5a','#ffffff','#4a6a1e','#0a3540','#eef4f3'],
fi:['jarvi','#1f4a35','#ffffff','#1c6a84','#143325','#f4f4ee'],
sk:['tatry','#4b2d6b','#ffffff','#2f6b47','#2f1c45','#f3f1f6'],
jp:['seigaiha','#1c2f5a','#ffffff','#2f5d8a','#16233f','#f2f1ea'],
th:['matmi','#4a1f5c','#ffffff','#1f6f6b','#2b1a3f','#f6f1ea'],
ge:['kavkas','#5a2440','#ffffff','#2f6a5a','#33203a','#f4eff1'],
lu:['central','#edf0e6','#22302a','#8f3a22','#33503f','#f1f2ea'],md:['altita','#4f2348','#ffffff','#8a2f4a','#31182e','#f6f0ea'],me:['jadran','#1d3a52','#ffffff','#8a4f1a','#152a3e','#eef2f4'],
ca:['central','#e6eeea','#17302c','#a03a1f','#1f4a4a','#eef3ef'],au:['weave','#8f3d1c','#ffffff','#5a2f6b','#3c1c22','#fbeee2'],nz:['nordic','#e1ebe3','#15322a','#8a5312','#1c4a44','#edf3ec'],
jm:['latin','#28526f','#ffffff','#9a5a12','#1d3b52','#eff4f5'],tt:['latin','#0f6470','#ffffff','#a34e1c','#12454f','#edf5f4'],gy:['latin','#1d5a43','#ffffff','#8f5220','#173f33','#f1f4ea'],ht:['latin','#8a3f22','#ffffff','#1f665a','#45221a','#fbefe6'],
bw:['weave','#6e4519','#ffffff','#1f5f70','#35230f','#f9f0de'],na:['weave','#96451f','#ffffff','#2b5c66','#42210f','#fbeee1'],tg:['weave','#2d3f6a','#ffffff','#a2471c','#1f2c4c','#f6efe3'],bj:['weave','#1a5872','#ffffff','#a5521a','#143e50','#eef4f1'],
vn:['ruongbac','#1f5a3c','#ffffff','#5f7d1f','#163d2b','#f1f5ea'],
kr:['jogakbo','#2f6b5e','#ffffff','#8a4a63','#1c3f3a','#f1f5ef'],kp:['jogakbo','#2d4a43','#ffffff','#6b5b38','#1c302b','#f0f2ec']};
const strip=(f,c)=>{const [h,t,a,b]=c,g='#f2b632',P={
weave:`<path fill="${b}" d="M0 0h80v40H0z"/><path fill="${g}" d="M0 0h20v10H0zM20 10h20v10H20zM0 20h20v10H0zM20 30h20v10H20zM40 0h6v40h-6zM74 0h6v40h-6z"/><path fill="${a}" d="M20 0h20v10H20zM0 10h20v10H0zM20 20h20v10H20zM0 30h20v10H0zM46 16h28v8H46z"/><path fill="#fff" d="M46 4h28v4H46zM46 32h28v4H46z"/>`,
kanga:`<path fill="${a}" d="M0 0h80v40H0z"/><path fill="#fff" d="M0 0h80v3H0zM0 37h80v3H0z"/><g fill="${g}"><path d="M40 6c16 0 22 14 6 26-10-2-18-14-6-26z"/><path d="M0 32c12 0 18-12 4-26v26zM80 6v26c-10-6-10-18 0-26z"/></g><g fill="#fff"><circle cx="43" cy="19" r="4"/><circle cx="20" cy="20" r="3"/><circle cx="62" cy="20" r="3"/></g>`,
tibeb:`<path fill="#fff" d="M0 0h80v40H0z"/><path fill="#1f7a45" d="M0 4h80v4H0z"/><path fill="#c22a22" d="M0 32h80v4H0z"/><path fill="${g}" d="M0 20 10 10l10 10-10 10zM40 20l10-10 10 10-10 10z"/><path fill="#c22a22" d="M20 20 30 10l10 10-10 10zM60 20l10-10 10 10-10 10z"/><path fill="#1f7a45" d="M7 20l3-3 3 3-3 3zM27 20l3-3 3 3-3 3zM47 20l3-3 3 3-3 3zM67 20l3-3 3 3-3 3z"/>`,
ndebele:`<path fill="#fff" d="M0 0h80v40H0z"/><g stroke="#111" stroke-width="3" stroke-linejoin="miter"><path fill="#2563b8" d="M0 40V26h10V14h10V2h20v12h10v12h10v14z"/><path fill="${g}" d="M20 40V28h20v12z"/><path fill="#d6457e" d="M60 40 70 8l10 32z"/></g>`,
latin:`<path fill="${b}" d="M0 0h80v40H0z"/><path fill="${g}" d="M0 0h80v10L70 20 60 10 50 20 40 10 30 20 20 10 10 20 0 10z"/><g fill="${a}"><circle cx="20" cy="28" r="6"/><circle cx="60" cy="28" r="6"/></g><g fill="#fff"><circle cx="0" cy="30" r="4"/><circle cx="40" cy="30" r="4"/><circle cx="80" cy="30" r="4"/></g>`,
jali:`<path fill="${h}" d="M0 0h80v40H0z"/><path fill="${g}" d="M0 0h80v3H0zM0 37h80v3H0z"/><g fill="${g}"><path transform="translate(22 21) rotate(18) scale(1.25)" d="M0 -11C6 -9 9.500 -3 8 3 6.500 8.500 1 11.500 -4 9.500 -8.500 7.500 -9.500 2 -6.500 -1.500 -4 -4.500 1 -4 2.500 -1 3.500 1.500 2 4 -.500 4 2.500 6 6 3 5.500 -1.500 5 -6 2.500 -9 0 -11Z"/><path transform="translate(58 21) rotate(-18) scale(-1.25 1.25)" d="M0 -11C6 -9 9.500 -3 8 3 6.500 8.500 1 11.500 -4 9.500 -8.500 7.500 -9.500 2 -6.500 -1.500 -4 -4.500 1 -4 2.500 -1 3.500 1.500 2 4 -.500 4 2.500 6 6 3 5.500 -1.500 5 -6 2.500 -9 0 -11Z"/></g><g fill="#3cc2b4"><circle cx="40" cy="20" r="3"/><circle cx="40" cy="10" r="1.600"/><circle cx="40" cy="30" r="1.600"/><circle cx="0" cy="20" r="3"/><circle cx="80" cy="20" r="3"/><circle cx="0" cy="10" r="1.600"/><circle cx="0" cy="30" r="1.600"/><circle cx="80" cy="10" r="1.600"/><circle cx="80" cy="30" r="1.600"/></g>`};
P.dhaka=`<path fill="${h}" d="M0 0h80v40H0z"/><path fill="${g}" d="M0 0h80v3H0zM0 37h80v3H0z"/><path fill="${a}" d="M0 20 10 7l10 13-10 13zM40 20 50 7l10 13-10 13z"/><path fill="#fff" d="M20 20 30 7l10 13-10 13zM60 20 70 7l10 13-10 13z"/><path fill="${h}" d="M5 20l5-6.500 5 6.500-5 6.500zM25 20l5-6.500 5 6.500-5 6.500zM45 20l5-6.500 5 6.500-5 6.500zM65 20l5-6.500 5 6.500-5 6.500z"/><path fill="${g}" d="M8 20l2-2.600 2 2.600-2 2.600zM28 20l2-2.600 2 2.600-2 2.600zM48 20l2-2.600 2 2.600-2 2.600zM68 20l2-2.600 2 2.600-2 2.600z"/>`;
P.huiwen=`<path fill="${b}" d="M0 0h80v40H0z"/><path fill="${g}" d="M0 0h80v3H0zM0 37h80v3H0z"/><path fill="none" stroke="${g}" stroke-width="3.200" stroke-linecap="square" stroke-linejoin="miter" d="M8 30V10H32V30H16V18H24V23M72 30V10H48V30H64V18H56V23"/><path fill="#d2553a" d="M37 17h6v6h-6zM-3 17h6v6h-6zM77 17h6v6h-6z"/>`;
P.gzhel=`<path fill="#fff" d="M0 0h80v40H0z"/><path fill="${g}" d="M0 0h80v3H0zM0 37h80v3H0z"/><path fill="none" stroke="${a}" stroke-width="2" stroke-linecap="round" d="M0 20C10 9 30 9 40 20S70 31 80 20"/><g fill="${a}"><path transform="translate(9 14) rotate(-38)" d="M0 0C1.300 2.600 3.300 4.600 3.300 6.900A3.300 3.300 0 1 1 -3.300 6.900C-3.300 4.600 -1.300 2.600 0 0Z"/><path transform="translate(31 14) rotate(38)" d="M0 0C1.300 2.600 3.300 4.600 3.300 6.900A3.300 3.300 0 1 1 -3.300 6.900C-3.300 4.600 -1.300 2.600 0 0Z"/><path transform="translate(49 26) rotate(-142)" d="M0 0C1.300 2.600 3.300 4.600 3.300 6.900A3.300 3.300 0 1 1 -3.300 6.900C-3.300 4.600 -1.300 2.600 0 0Z"/><path transform="translate(71 26) rotate(142)" d="M0 0C1.300 2.600 3.300 4.600 3.300 6.900A3.300 3.300 0 1 1 -3.300 6.900C-3.300 4.600 -1.300 2.600 0 0Z"/><circle cx="20" cy="27" r="1.800"/><circle cx="60" cy="13" r="1.800"/></g><g fill="${g}"><circle cx="0" cy="30" r="1.400"/><circle cx="80" cy="30" r="1.400"/><circle cx="40" cy="10" r="1.400"/></g>`;
P.elia=`<path fill="#fbf7ec" d="M0 0h80v40H0z"/><path fill="${g}" d="M0 0h80v3H0zM0 37h80v3H0z"/><g fill="none" stroke="${b}" stroke-linecap="round"><path stroke-width="1.900" d="M0 20C10 14 30 14 40 20S70 26 80 20"/><path stroke-width="1.100" d="M32.600 17.300l.800 3.600M72.600 22.700l.800 -3.600"/></g><g fill="${a}"><path transform="translate(6 17.700) rotate(-48)" d="M0 0C3.500 -2.500 9 -2.300 13 0C9 2.300 3.500 2.500 0 0Z"/><path transform="translate(26 16) rotate(-40)" d="M0 0C3.500 -2.500 9 -2.300 13 0C9 2.300 3.500 2.500 0 0Z"/><path transform="translate(56 24.200) rotate(-40)" d="M0 0C3.500 -2.500 9 -2.300 13 0C9 2.300 3.500 2.500 0 0Z"/></g><g fill="#8c9a5e"><path transform="translate(16 15.800) rotate(42)" d="M0 0C3.500 -2.500 9 -2.300 13 0C9 2.300 3.500 2.500 0 0Z"/><path transform="translate(46 22.300) rotate(46)" d="M0 0C3.500 -2.500 9 -2.300 13 0C9 2.300 3.500 2.500 0 0Z"/><path transform="translate(66 24) rotate(40)" d="M0 0C3.500 -2.500 9 -2.300 13 0C9 2.300 3.500 2.500 0 0Z"/></g><g fill="#2e2a33"><ellipse cx="33.700" cy="23.300" rx="2.400" ry="3"/><ellipse cx="73.700" cy="16.700" rx="2.400" ry="3"/></g>`;
P.altita=`<path fill="#fbf7ec" d="M0 0h80v40H0z"/><path fill="${g}" d="M0 0h80v3H0zM0 37h80v3H0z"/><g fill="none" stroke="${b}" stroke-width="1.300" stroke-linejoin="miter"><path d="M0 9L5 6L10 9L15 6L20 9L25 6L30 9L35 6L40 9L45 6L50 9L55 6L60 9L65 6L70 9L75 6L80 9"/><path d="M0 31L5 34L10 31L15 34L20 31L25 34L30 31L35 34L40 31L45 34L50 31L55 34L60 31L65 34L70 31L75 34L80 31"/></g><path fill="${a}" d="M20 10.5L29.5 20L20 29.5L10.5 20ZM60 10.5L69.5 20L60 29.5L50.5 20Z"/><path fill="#fbf7ec" d="M20 14.8L25.2 20L20 25.2L14.8 20ZM60 14.8L65.2 20L60 25.2L54.8 20Z"/><path fill="${b}" d="M20 17.6L22.4 20L20 22.4L17.6 20ZM60 17.6L62.4 20L60 22.4L57.6 20ZM0 16.6L3.4 20L0 23.4L-3.4 20ZM40 16.6L43.4 20L40 23.4L36.6 20ZM80 16.6L83.4 20L80 23.4L76.6 20Z"/>`;
P.roza=`<path fill="#fbf5ee" d="M0 0h80v40H0z"/><path fill="${g}" d="M0 0h80v3H0zM0 37h80v3H0z"/><g fill="none" stroke="${b}" stroke-linecap="round"><path stroke-width="1.700" d="M0 20C10 16.500 30 16.500 40 20S70 23.500 80 20"/><path stroke-width="1.300" d="M20 17.600V16.400M60 22.400V23.600"/></g><path fill="${a}" d="M20 5C23.3 6.4 24.6 9.3 23.9 12.1C23.1 14.5 21.5 15.6 20 15.6C18.5 15.6 16.9 14.5 16.1 12.1C15.4 9.3 16.7 6.4 20 5ZM60 35C63.3 33.6 64.6 30.7 63.9 27.9C63.1 25.5 61.5 24.4 60 24.4C58.5 24.4 56.9 25.5 56.1 27.9C55.4 30.7 56.7 33.6 60 35Z"/><path fill="${b}" fill-opacity=".550" d="M20 6.8C21.8 8.6 21.8 12.1 20 14.1C18.2 12.1 18.2 8.6 20 6.8ZM60 33.2C61.8 31.4 61.8 27.9 60 25.9C58.2 27.9 58.2 31.4 60 33.2Z"/><path fill="${b}" d="M20 16.6C22.4 16.4 24.1 14.7 24.5 12.6C23.2 14.9 21.5 15.8 20 15.8C18.5 15.8 16.8 14.9 15.5 12.6C15.9 14.7 17.6 16.4 20 16.6ZM60 23.4C62.4 23.6 64.1 25.3 64.5 27.4C63.2 25.1 61.5 24.2 60 24.2C58.5 24.2 56.8 25.1 55.5 27.4C55.9 25.3 57.6 23.6 60 23.4Z"/><g fill="${b}"><path transform="translate(27 17.700) rotate(28)" d="M0 0C3.500 -2.500 9 -2.300 13 0C9 2.300 3.500 2.500 0 0Z"/><path transform="translate(13 17.700) rotate(152)" d="M0 0C3.500 -2.500 9 -2.300 13 0C9 2.300 3.500 2.500 0 0Z"/><path transform="translate(67 22.300) rotate(-28)" d="M0 0C3.500 -2.500 9 -2.300 13 0C9 2.300 3.500 2.500 0 0Z"/><path transform="translate(53 22.300) rotate(-152)" d="M0 0C3.500 -2.500 9 -2.300 13 0C9 2.300 3.500 2.500 0 0Z"/></g><g fill="${g}"><circle cx="40" cy="11.500" r="1.500"/><circle cx="0" cy="28.500" r="1.500"/><circle cx="80" cy="28.500" r="1.500"/></g>`;
P.ohrid=`<path fill="${b}" d="M0 0h80v40H0z"/><path fill="${g}" d="M0 0h80v3H0zM0 37h80v3H0z"/><g fill="none" stroke-linecap="round"><path stroke="#5fb7cc" stroke-width="1.600" d="M0 11C6.700 7 13.300 7 20 11S33.300 15 40 11S53.300 7 60 11S73.300 15 80 11"/><path stroke="#5fb7cc" stroke-width="1.600" d="M0 29C6.700 33 13.300 33 20 29S33.300 25 40 29S53.300 33 60 29S73.300 25 80 29"/><path stroke="#2f7f99" stroke-width="1.100" d="M0 14.500C6.700 10.500 13.300 10.500 20 14.500S33.300 18.500 40 14.500S53.300 10.500 60 14.500S73.300 18.500 80 14.500"/><path stroke="#2f7f99" stroke-width="1.100" d="M0 25.500C6.700 29.500 13.300 29.500 20 25.500S33.300 21.500 40 25.500S53.300 29.500 60 25.500S73.300 21.500 80 25.500"/><path stroke="${g}" stroke-width=".700" d="M0 20H80"/></g><g fill="#f7f3ea"><circle cx="10" cy="20" r="3.900"/><circle cx="30" cy="20" r="3.900"/><circle cx="50" cy="20" r="3.900"/><circle cx="70" cy="20" r="3.900"/></g><g fill="${b}" fill-opacity=".220"><path d="M13.900 20A3.900 3.900 0 0 1 6.900 22.400A4.600 4.600 0 0 0 13.900 20Z"/><path d="M33.900 20A3.900 3.900 0 0 1 26.900 22.400A4.600 4.600 0 0 0 33.900 20Z"/><path d="M53.900 20A3.900 3.900 0 0 1 46.900 22.400A4.600 4.600 0 0 0 53.900 20Z"/><path d="M73.900 20A3.900 3.900 0 0 1 66.900 22.400A4.600 4.600 0 0 0 73.900 20Z"/></g><g fill="#fff"><circle cx="8.700" cy="18.600" r="1.100"/><circle cx="28.700" cy="18.600" r="1.100"/><circle cx="48.700" cy="18.600" r="1.100"/><circle cx="68.700" cy="18.600" r="1.100"/></g>`;
P.malina=`<path fill="#f8f3e8" d="M0 0h80v40H0z"/><path fill="${g}" d="M0 0h80v3H0zM0 37h80v3H0z"/><g fill="none" stroke="${b}" stroke-linecap="round"><path stroke-width="1.6" d="M0 11C10 9 30 9 40 11S70 13 80 11"/><path stroke-width="1.2" d="M20 9.6V18M60 12.6V19.500"/></g><g fill="${h}"><path transform="translate(40 10.7) rotate(-160)" d="M0 0C2 -3.3 6.8 -3.4 10 0C6.8 3.4 2 3.3 0 0Z"/><path transform="translate(40 10.7) rotate(-20)" d="M0 0C2 -3.3 6.8 -3.4 10 0C6.8 3.4 2 3.3 0 0Z"/><path transform="translate(0 11.3) rotate(62)" d="M0 0C2.4 -3.9 8.2 -4.1 12 0C8.2 4.1 2.4 3.9 0 0Z"/><path transform="translate(80 11.3) rotate(62)" d="M0 0C2.4 -3.9 8.2 -4.1 12 0C8.2 4.1 2.4 3.9 0 0Z"/><path transform="translate(0 11.3) rotate(118)" d="M0 0C2.4 -3.9 8.2 -4.1 12 0C8.2 4.1 2.4 3.9 0 0Z"/><path transform="translate(80 11.3) rotate(118)" d="M0 0C2.4 -3.9 8.2 -4.1 12 0C8.2 4.1 2.4 3.9 0 0Z"/></g><g fill="none" stroke="#f8f3e8" stroke-opacity=".55" stroke-width=".55" stroke-linecap="round"><path transform="translate(40 10.7) rotate(-160)" d="M1.5 0H8.2"/><path transform="translate(40 10.7) rotate(-20)" d="M1.5 0H8.2"/><path transform="translate(0 11.3) rotate(62)" d="M1.5 0H10"/><path transform="translate(80 11.3) rotate(62)" d="M1.5 0H10"/><path transform="translate(0 11.3) rotate(118)" d="M1.5 0H10"/><path transform="translate(80 11.3) rotate(118)" d="M1.5 0H10"/></g><g fill="${a}"><path d="M14.41 22.14C14.41 18.63 25.59 18.63 25.59 22.14C25.59 26.95 22.6 31.37 20 31.37C17.4 31.37 14.41 26.95 14.41 22.14ZM54.41 23.64C54.41 20.13 65.59 20.13 65.59 23.64C65.59 28.45 62.6 32.87 60 32.87C57.4 32.87 54.41 28.45 54.41 23.64Z"/><circle cx="16.23" cy="21.49" r="2.275"/><circle cx="20" cy="20.97" r="2.275"/><circle cx="23.77" cy="21.49" r="2.275"/><circle cx="15.71" cy="24.74" r="2.21"/><circle cx="18.57" cy="24.35" r="2.21"/><circle cx="21.43" cy="24.35" r="2.21"/><circle cx="24.29" cy="24.74" r="2.21"/><circle cx="17.14" cy="27.6" r="2.145"/><circle cx="20" cy="27.47" r="2.145"/><circle cx="22.86" cy="27.6" r="2.145"/><circle cx="18.7" cy="30.07" r="1.95"/><circle cx="21.3" cy="30.07" r="1.95"/><circle cx="56.23" cy="22.99" r="2.275"/><circle cx="60" cy="22.47" r="2.275"/><circle cx="63.77" cy="22.99" r="2.275"/><circle cx="55.71" cy="26.24" r="2.21"/><circle cx="58.57" cy="25.85" r="2.21"/><circle cx="61.43" cy="25.85" r="2.21"/><circle cx="64.29" cy="26.24" r="2.21"/><circle cx="57.14" cy="29.1" r="2.145"/><circle cx="60" cy="28.97" r="2.145"/><circle cx="62.86" cy="29.1" r="2.145"/><circle cx="58.7" cy="31.57" r="1.95"/><circle cx="61.3" cy="31.57" r="1.95"/></g><g fill="${b}" fill-opacity=".28"><circle cx="16.815" cy="22.14" r="1.41"/><circle cx="20.585" cy="21.62" r="1.41"/><circle cx="24.355" cy="22.14" r="1.41"/><circle cx="16.295" cy="25.39" r="1.37"/><circle cx="19.155" cy="25" r="1.37"/><circle cx="22.015" cy="25" r="1.37"/><circle cx="24.875" cy="25.39" r="1.37"/><circle cx="17.725" cy="28.25" r="1.33"/><circle cx="20.585" cy="28.12" r="1.33"/><circle cx="23.445" cy="28.25" r="1.33"/><circle cx="19.285" cy="30.72" r="1.209"/><circle cx="21.885" cy="30.72" r="1.209"/><circle cx="56.815" cy="23.64" r="1.41"/><circle cx="60.585" cy="23.12" r="1.41"/><circle cx="64.355" cy="23.64" r="1.41"/><circle cx="56.295" cy="26.89" r="1.37"/><circle cx="59.155" cy="26.5" r="1.37"/><circle cx="62.015" cy="26.5" r="1.37"/><circle cx="64.875" cy="26.89" r="1.37"/><circle cx="57.725" cy="29.75" r="1.33"/><circle cx="60.585" cy="29.62" r="1.33"/><circle cx="63.445" cy="29.75" r="1.33"/><circle cx="59.285" cy="32.22" r="1.209"/><circle cx="61.885" cy="32.22" r="1.209"/></g><g fill="#fff" fill-opacity=".5"><circle cx="15.515" cy="20.71" r="0.65"/><circle cx="19.285" cy="20.19" r="0.65"/><circle cx="23.055" cy="20.71" r="0.65"/><circle cx="14.995" cy="23.96" r="0.65"/><circle cx="17.855" cy="23.57" r="0.65"/><circle cx="20.715" cy="23.57" r="0.65"/><circle cx="23.575" cy="23.96" r="0.65"/><circle cx="16.425" cy="26.82" r="0.65"/><circle cx="19.285" cy="26.69" r="0.65"/><circle cx="22.145" cy="26.82" r="0.65"/><circle cx="55.515" cy="22.21" r="0.65"/><circle cx="59.285" cy="21.69" r="0.65"/><circle cx="63.055" cy="22.21" r="0.65"/><circle cx="54.995" cy="25.46" r="0.65"/><circle cx="57.855" cy="25.07" r="0.65"/><circle cx="60.715" cy="25.07" r="0.65"/><circle cx="63.575" cy="25.46" r="0.65"/><circle cx="56.425" cy="28.32" r="0.65"/><circle cx="59.285" cy="28.19" r="0.65"/><circle cx="62.145" cy="28.32" r="0.65"/></g><path fill="${b}" d="M15.58 19.41C17.92 17.2 22.08 17.2 24.42 19.41C22.08 20.71 17.92 20.71 15.58 19.41ZM15.58 19.41L13.89 21.88L17.27 20.32ZM24.42 19.41L26.11 21.88L22.73 20.32ZM55.58 20.91C57.92 18.7 62.08 18.7 64.42 20.91C62.08 22.21 57.92 22.21 55.58 20.91ZM55.58 20.91L53.89 23.38L57.27 21.82ZM64.42 20.91L66.11 23.38L62.73 21.82Z"/><g fill="${g}"><circle cx="40" cy="27" r="1.5"/><circle cx="0" cy="31" r="1.5"/><circle cx="80" cy="31" r="1.5"/></g>`;
P.una=`<path fill="${b}" d="M0 0h80v40H0z"/><path fill="none" stroke="${a}" stroke-width="1.3" stroke-linecap="round" d="M0 8.5C10 7 30 7 40 8.500S70 10 80 8.500"/><path fill="${a}" d="M-20 15Q-10 11 0 15Q10 11 20 15Q30 11 40 15Q50 11 60 15Q70 11 80 15Q90 11 100 15V40H-20Z"/><path fill="#3fb79c" d="M-10 24Q0 20 10 24Q20 20 30 24Q40 20 50 24Q60 20 70 24Q80 20 90 24Q100 20 110 24V40H-10Z"/><path fill="#bfeadd" d="M-20 32Q-10 29 0 32Q10 29 20 32Q30 29 40 32Q50 29 60 32Q70 29 80 32Q90 29 100 32V40H-20Z"/><path fill="none" stroke="#ffffff" stroke-opacity=".55" stroke-width=".7" stroke-linecap="round" d="M4 15.32v2.6M7 14.78v4.2M10 14.6v3.2M13 14.78v4.6M16 15.32v2.8M24 15.32v2.6M27 14.78v4.2M30 14.6v3.2M33 14.78v4.6M36 15.32v2.8M44 15.32v2.6M47 14.78v4.2M50 14.6v3.2M53 14.78v4.6M56 15.32v2.8M64 15.32v2.6M67 14.78v4.2M70 14.6v3.2M73 14.78v4.6M76 15.32v2.8M0 23.6v3.2M3 23.78v4.6M6 24.32v2.8M14 24.32v2.6M17 23.78v4.2M20 23.6v3.2M23 23.78v4.6M26 24.32v2.8M34 24.32v2.6M37 23.78v4.2M40 23.6v3.2M43 23.78v4.6M46 24.32v2.8M54 24.32v2.6M57 23.78v4.2M60 23.6v3.2M63 23.78v4.6M66 24.32v2.8M74 24.32v2.6M77 23.78v4.2M80 23.6v3.2"/><path fill="none" stroke="#ffffff" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" d="M-20 15Q-10 11 0 15Q10 11 20 15Q30 11 40 15Q50 11 60 15Q70 11 80 15Q90 11 100 15M-10 24Q0 20 10 24Q20 20 30 24Q40 20 50 24Q60 20 70 24Q80 20 90 24Q100 20 110 24M-20 32Q-10 29 0 32Q10 29 20 32Q30 29 40 32Q50 29 60 32Q70 29 80 32Q90 29 100 32"/><path fill="none" stroke="${a}" stroke-opacity=".45" stroke-width=".8" stroke-linecap="round" d="M6 35h10M34 34.500h12M62 35h10"/><g fill="${g}"><circle cx="20" cy="5.800" r="1.100"/><circle cx="60" cy="6" r="1.100"/></g><path fill="${g}" d="M0 0h80v3H0zM0 37h80v3H0z"/>`;
P.jadran=`<path fill="${b}" d="M0 0h80v40H0z"/><g fill="#4aa777"><path d="M8 20C11 13.5 15.5 10.2 19.5 10.8C22.5 11.2 24 13.4 26.5 13.2C30 13 33.5 15.6 36 20Z"/><path d="M45 20C47 15.6 51 14.2 54 15.6C56.4 16.7 58 18.2 59 20Z"/></g><path fill="#f6f1e4" d="M66.6 20C67.8 17.6 70.6 17.2 72.4 20Z"/><g fill="none" stroke-linecap="round"><path stroke="#f6f1e4" stroke-width="1.5" d="M6.5 20.3H37.5M43.8 20.3H60.2M66 20.3H73"/><path stroke="#63c1dd" stroke-width="1.5" d="M0 26.5C6.7 23.9 13.3 23.9 20 26.5S33.3 29.1 40 26.5S53.3 23.9 60 26.5S73.3 29.1 80 26.5"/><path stroke="${a}" stroke-width="1.1" d="M0 30.5C6.7 27.9 13.3 27.9 20 30.5S33.3 33.1 40 30.5S53.3 27.9 60 30.5S73.3 33.1 80 30.5"/><path stroke="#63c1dd" stroke-opacity=".6" stroke-width=".9" d="M12 23.2h18M47.5 23.2h9"/></g><g fill="${g}"><circle cx="41" cy="9" r="1.3"/><circle cx="64" cy="11.5" r="1.1"/><circle cx="2" cy="13" r="1.1"/></g><path fill="${g}" d="M0 0h80v3H0zM0 37h80v3H0z"/>`;
P.alpet=`<path fill="${b}" d="M0 0h80v40H0z"/><path fill="#6f8794" d="M0 30V22L7 17L12 20.5L20 30ZM30 30L41 15.5L46 19L50 16.5L60 30ZM68 30L75 18.5L80 22V30Z"/><path fill="#9db0ba" d="M10 30L24 8.5L31 17.5L34 15L44 30ZM47 30L60.5 11L66 18L69 16L78 30Z"/><path fill="#6f8794" fill-opacity=".55" d="M24 8.5L31 17.5L34 15L44 30H30L26.5 19.5ZM60.5 11L66 18L69 16L78 30H66L62.5 19Z"/><path fill="#f5f8f9" d="M24 8.5L29.2 15.2L26.6 14.2L25 16.8L22.6 14.4L20.4 16.6L18.6 15.4ZM60.5 11L65 16.7L62.6 15.9L61 18L59 16L57.2 17.6L56 16.9ZM41 15.5L44.2 17.8L42 17.6L40.6 19.2L39 18.2ZM7 17L10 19.2L7.6 19L6 20.4L4.6 18.8ZM75 18.5L77.6 20.4L75.6 20.3L74.2 21.8L73 20.6Z"/><path fill="#3f9a72" d="M0 33.5V30.2l2.5-3.2l2.5 3.2l2.5-3.2l2.5 3.2l2.5-3.2l2.5 3.2l2.5-3.2l2.5 3.2l2.5-3.2l2.5 3.2l2.5-3.2l2.5 3.2l2.5-3.2l2.5 3.2l2.5-3.2l2.5 3.2l2.5-3.2l2.5 3.2l2.5-3.2l2.5 3.2l2.5-3.2l2.5 3.2l2.5-3.2l2.5 3.2l2.5-3.2l2.5 3.2l2.5-3.2l2.5 3.2l2.5-3.2l2.5 3.2l2.5-3.2l2.5 3.2V33.5Z"/><path fill="${a}" d="M0 32.2h80v2.3H0z"/><g fill="${g}"><circle cx="45" cy="7.5" r="1.3"/><circle cx="72" cy="9.5" r="1.1"/><circle cx="6" cy="9" r="1.1"/></g><path fill="${g}" d="M0 0h80v3H0zM0 37h80v3H0z"/>`;
P.kopos=`<path fill="${b}" d="M0 0h80v40H0z"/><path fill="#2f6f57" d="M0 30V23.2l2-4.2l2 4.2l2-4.2l2 4.2l2-4.2l2 4.2l2-4.2l2 4.2l2-4.2l2 4.2l2-4.2l2 4.2l2-4.2l2 4.2l2-4.2l2 4.2l2-4.2l2 4.2l2-4.2l2 4.2l2-4.2l2 4.2l2-4.2l2 4.2l2-4.2l2 4.2l2-4.2l2 4.2l2-4.2l2 4.2l2-4.2l2 4.2l2-4.2l2 4.2l2-4.2l2 4.2l2-4.2l2 4.2l2-4.2l2 4.2V30Z"/><path fill="#cbb686" d="M40 30C50 29.6 56 19 63 18.5C68 18.3 72 23.5 80 26V30ZM0 30V26C3 27 6 28.6 9 30Z"/><path fill="#ecdcae" d="M4 30C16 29.5 23 15.5 31 15C36 14.8 40 24 50 30Z"/><path fill="#cbb686" fill-opacity=".7" d="M31 15C36 14.8 40 24 50 30H40C37 24 35 17.5 31 15Z"/><path fill="${a}" d="M0 30h80v1.8H0z"/><path fill="#5fa3b5" d="M0 31.8h80v5.2H0z"/><path fill="none" stroke="#e9f3f5" stroke-width=".7" d="M0 34.4q2.5-1.5 5 0t5 0q2.5-1.5 5 0t5 0q2.5-1.5 5 0t5 0q2.5-1.5 5 0t5 0q2.5-1.5 5 0t5 0q2.5-1.5 5 0t5 0q2.5-1.5 5 0t5 0q2.5-1.5 5 0t5 0"/><g fill="${g}"><circle cx="47" cy="8.5" r="1.3"/><circle cx="72" cy="10.5" r="1.1"/><circle cx="12" cy="9.5" r="1.1"/></g><path fill="${g}" d="M0 0h80v3H0zM0 37h80v3H0z"/>`;
P.pirineu=`<path fill="${b}" d="M0 0h80v40H0z"/><path fill="#84786d" d="M0 33V21L8 16.5L14 20L22 14.5L28 19L46 19L54 14L61 19L69 15.5L80 21V33Z"/><path fill="#b9ada1" d="M7.2 33L24 14L27.5 16.5L34 7.5L41 17L45 15L59.6 33Z"/><path fill="#84786d" fill-opacity=".6" d="M34 7.5L41 17L45 15L59.6 33H42.6L37 19Z"/><path fill="#f6f8f9" d="M34 7.5L37.7 12.5L35.6 11.9L34.2 14L32.3 12.1L30.4 13.7L30.9 11.8ZM24 14L26.4 17.1L24.7 16.7L23.4 18.3L21.8 16.8ZM54 14L57.1 17L55.1 16.8L53.8 18.3L52.3 17.2ZM22 14.5L24.6 17.3L22.7 17L21.4 18.4L20 17.2ZM69 15.5L71.9 18.2L70 18L68.7 19.4L67.3 18.3Z"/><path fill="#6f8f5a" d="M0 31Q20 29.2 40 30.4T80 31V37H0Z"/><ellipse fill="${a}" cx="57" cy="33.4" rx="15.5" ry="2.3"/><path fill="none" stroke="#dfeef4" stroke-width=".5" stroke-linecap="round" d="M47.5 33h8M58.5 34.1h9"/><path fill="#2f5d47" d="M4 33.2l2.7-7.5l2.7 7.5zM9.5 34l3.2-9l3.2 9zM16 33.4l2.3-6.5l2.3 6.5zM27 34.2l2.0-5.5l2.0 5.5zM74 32.4l2.2-6l2.2 6z"/><g fill="${g}"><circle cx="50" cy="7.5" r="1.3"/><circle cx="74" cy="9.5" r="1.1"/><circle cx="10" cy="9" r="1.1"/></g><path fill="${g}" d="M0 0h80v3H0zM0 37h80v3H0z"/>`;
P.puszta=`<path fill="${b}" d="M0 0h80v40H0z"/><path fill="#6f8a66" d="M0 23.6h80v1.4H0z"/><path fill="#2f5a45" d="M9 24.6C7.5 22 7.8 17 9 16C10.2 17 10.5 22 9 24.6ZM13.5 24.6C12 22 12.3 15.2 13.5 14.2C14.7 15.2 15 22 13.5 24.6ZM18 24.6C16.5 22 16.8 16.6 18 15.6C19.2 16.6 19.5 22 18 24.6ZM53 24.6C51.5 22 51.8 16.2 53 15.2C54.2 16.2 54.5 22 53 24.6ZM57.5 24.6C56 22 56.3 14.6 57.5 13.6C58.7 14.6 59 22 57.5 24.6ZM62 24.6C60.5 22 60.8 16.8 62 15.8C63.2 16.8 63.5 22 62 24.6ZM66.5 24.6C65 22 65.3 17.6 66.5 16.6C67.7 17.6 68 22 66.5 24.6Z"/><path fill="#93a777" d="M0 24.6h80V31H0z"/><path fill="#7fb4cc" d="M0 27.2C12 27.2 16 25.6 28 25.6C40 25.6 42 29 54 29C66 29 70 27.2 80 27.2V28.4C70 28.4 66 30.2 54 30.2C42 30.2 40 26.8 28 26.8C16 26.8 12 28.4 0 28.4Z"/><path fill="${a}" d="M0 31h80v1.2H0z"/><path fill="#e6cb7c" d="M0 32.2h80V37H0z"/><path fill="none" stroke="#c9a650" stroke-width=".7" stroke-linecap="round" d="M1 35.6v-1.9M3 36v-1.6M5 35.6v-1.9M7 36v-1.6M9 35.6v-1.9M11 36v-1.6M13 35.6v-1.9M15 36v-1.6M17 35.6v-1.9M19 36v-1.6M21 35.6v-1.9M23 36v-1.6M25 35.6v-1.9M27 36v-1.6M29 35.6v-1.9M31 36v-1.6M33 35.6v-1.9M35 36v-1.6M37 35.6v-1.9M39 36v-1.6M41 35.6v-1.9M43 36v-1.6M45 35.6v-1.9M47 36v-1.6M49 35.6v-1.9M51 36v-1.6M53 35.6v-1.9M55 36v-1.6M57 35.6v-1.9M59 36v-1.6M61 35.6v-1.9M63 36v-1.6M65 35.6v-1.9M67 36v-1.6M69 35.6v-1.9M71 36v-1.6M73 35.6v-1.9M75 36v-1.6M77 35.6v-1.9M79 36v-1.6"/><g fill="${g}"><circle cx="34" cy="9" r="1.3"/><circle cx="72" cy="11" r="1.1"/><circle cx="5" cy="8" r="1.1"/><circle cx="47" cy="13.5" r=".8"/></g><path fill="${g}" d="M0 0h80v3H0zM0 37h80v3H0z"/>`;
P.skaly=`<path fill="${b}" d="M0 0h80v40H0z"/><path fill="#3f7f5f" d="M0 29V24.5l2-4l2 4l2-4l2 4l2-4l2 4l2-4l2 4l2-4l2 4l2-4l2 4l2-4l2 4l2-4l2 4l2-4l2 4l2-4l2 4l2-4l2 4l2-4l2 4l2-4l2 4l2-4l2 4l2-4l2 4l2-4l2 4l2-4l2 4l2-4l2 4l2-4l2 4l2-4l2 4V29Z"/><path fill="#e4cd96" d="M4 29L4.3 24L3.75 23.1L4.33 19.9L3.75 19L4.4 16.6Q5.68 15 6.82 15.75L8.17 17L7.98 19.4L9.4 20.4L9.05 23.7L9.45 24.6L9.2 29ZM8.6 29L8.9 19.7L8.35 18.8L9.25 15.6L9.15 14.7L9.8 12.3Q10.7 10.7 11.62 11.45L12.71 12.7L12.26 15.1L13 16.1L12.65 19.4L13.05 20.3L12.8 29ZM12.4 29L12.7 26.3L12.15 25.4L12.73 22.2L12.15 21.3L12.8 18.9Q13.47 17.3 14.26 18.05L15.2 19.3L15.1 21.7L16.2 22.7L15.85 26L16.25 26.9L16 29ZM30 29L30.3 22.1L29.75 21.2L30.65 18L30.55 17.1L31.2 14.7Q32.25 13.1 33.26 13.85L34.46 15.1L33.98 17.5L34.8 18.5L34.45 21.8L34.85 22.7L34.6 29ZM34 29L34.3 17.3L33.75 16.4L34.33 13.2L33.75 12.3L34.4 9.9Q35.75 8.3 36.94 9.05L38.34 10.3L38.14 12.7L39.6 13.7L39.25 17L39.65 17.9L39.4 29ZM39 29L39.3 23.1L38.75 22.2L39.65 19L39.55 18.1L40.2 15.7Q40.94 14.1 41.78 14.85L42.77 16.1L42.34 18.5L43 19.5L42.65 22.8L43.05 23.7L42.8 29ZM42.4 29L42.7 27.5L42.15 26.6L42.73 23.4L42.15 22.5L42.8 20.1Q43.32 18.5 44.02 19.25L44.85 20.5L44.78 22.9L45.8 23.9L45.45 27.2L45.85 28.1L45.6 29ZM57 29L57.3 20.9L56.75 20L57.33 16.8L56.75 15.9L57.4 13.5Q58.52 11.9 59.58 12.65L60.83 13.9L60.66 16.3L62 17.3L61.65 20.6L62.05 21.5L61.8 29ZM61.4 29L61.7 24.9L61.15 24L62.05 20.8L61.95 19.9L62.6 17.5Q63.27 15.9 64.06 16.65L65 17.9L64.58 20.3L65.2 21.3L64.85 24.6L65.25 25.5L65 29ZM70.5 29L70.8 22.7L70.25 21.8L71.15 18.6L71.05 17.7L71.7 15.3Q72.52 13.7 73.4 14.45L74.44 15.7L74 18.1L74.7 19.1L74.35 22.4L74.75 23.3L74.5 29ZM74 29L74.3 27.1L73.75 26.2L74.33 23L73.75 22.1L74.4 19.7Q74.99 18.1 75.74 18.85L76.62 20.1L76.54 22.5L77.6 23.5L77.25 26.8L77.65 27.7L77.4 29Z"/><path fill="#bfa36c" d="M7.22 29L6.82 15.75L8.17 17L7.98 19.4L9.4 20.4L9.05 23.7L9.45 24.6L9.2 29ZM11.2 29L11.62 11.45L12.71 12.7L12.26 15.1L13 16.1L12.65 19.4L13.05 20.3L12.8 29ZM14.63 29L14.26 18.05L15.2 19.3L15.1 21.7L16.2 22.7L15.85 26L16.25 26.9L16 29ZM32.85 29L33.26 13.85L34.46 15.1L33.98 17.5L34.8 18.5L34.45 21.8L34.85 22.7L34.6 29ZM37.35 29L36.94 9.05L38.34 10.3L38.14 12.7L39.6 13.7L39.25 17L39.65 17.9L39.4 29ZM41.36 29L41.78 14.85L42.77 16.1L42.34 18.5L43 19.5L42.65 22.8L43.05 23.7L42.8 29ZM44.38 29L44.02 19.25L44.85 20.5L44.78 22.9L45.8 23.9L45.45 27.2L45.85 28.1L45.6 29ZM59.98 29L59.58 12.65L60.83 13.9L60.66 16.3L62 17.3L61.65 20.6L62.05 21.5L61.8 29ZM63.63 29L64.06 16.65L65 17.9L64.58 20.3L65.2 21.3L64.85 24.6L65.25 25.5L65 29ZM72.98 29L73.4 14.45L74.44 15.7L74 18.1L74.7 19.1L74.35 22.4L74.75 23.3L74.5 29ZM76.11 29L75.74 18.85L76.62 20.1L76.54 22.5L77.6 23.5L77.25 26.8L77.65 27.7L77.4 29Z"/><path fill="none" stroke="#a58a57" stroke-width=".3" d="M4.5 19.9h2.6M4.5 23.1h2.6M9.1 15.6h2.1M9.1 18.8h2.1M12.9 22.2h1.8M12.9 25.4h1.8M30.5 18h2.3M30.5 21.2h2.3M34.5 13.2h2.7M34.5 16.4h2.7M39.5 19h1.9M39.5 22.2h1.9M42.9 23.4h1.6M42.9 26.6h1.6M57.5 16.8h2.4M57.5 20h2.4M61.9 20.8h1.8M61.9 24h1.8M71 18.6h2M71 21.8h2M74.5 23h1.7M74.5 26.2h1.7"/><path fill="#2c6449" d="M0 31V28.8l2.5-3.4l2.5 3.4l2.5-3.4l2.5 3.4l2.5-3.4l2.5 3.4l2.5-3.4l2.5 3.4l2.5-3.4l2.5 3.4l2.5-3.4l2.5 3.4l2.5-3.4l2.5 3.4l2.5-3.4l2.5 3.4l2.5-3.4l2.5 3.4l2.5-3.4l2.5 3.4l2.5-3.4l2.5 3.4l2.5-3.4l2.5 3.4l2.5-3.4l2.5 3.4l2.5-3.4l2.5 3.4l2.5-3.4l2.5 3.4l2.5-3.4l2.5 3.4V31Z"/><path fill="${a}" d="M0 31h80v1.2H0z"/><path fill="#9fbf7a" d="M0 32.2h80V37H0z"/><g fill="${g}"><circle cx="22" cy="7.5" r="1.3"/><circle cx="51" cy="8.5" r="1.1"/><circle cx="67" cy="6.5" r="1.1"/></g><path fill="${g}" d="M0 0h80v3H0zM0 37h80v3H0z"/>`;
P.klint=`<path fill="${b}" d="M0 0h80v40H0z"/><path fill="${a}" d="M-2.5 17.6a2.5 2.5 0 1 1 5 0ZM2.8 16.7a2.5 2.5 0 1 1 5 0ZM5.5 15.8a2.5 2.5 0 1 1 5 0ZM10.8 17.15a2.5 2.5 0 1 1 5 0ZM13.5 16.25a2.5 2.5 0 1 1 5 0ZM18.8 17.6a2.5 2.5 0 1 1 5 0ZM21.5 16.7a2.5 2.5 0 1 1 5 0ZM26.8 15.8a2.5 2.5 0 1 1 5 0ZM29.5 17.15a2.5 2.5 0 1 1 5 0ZM34.8 16.25a2.5 2.5 0 1 1 5 0ZM37.5 17.6a2.5 2.5 0 1 1 5 0ZM42.8 16.7a2.5 2.5 0 1 1 5 0ZM45.5 15.8a2.5 2.5 0 1 1 5 0ZM50.8 17.15a2.5 2.5 0 1 1 5 0ZM53.5 16.25a2.5 2.5 0 1 1 5 0ZM58.8 17.6a2.5 2.5 0 1 1 5 0ZM61.5 16.7a2.5 2.5 0 1 1 5 0ZM66.8 15.8a2.5 2.5 0 1 1 5 0ZM69.5 17.15a2.5 2.5 0 1 1 5 0ZM74.8 16.25a2.5 2.5 0 1 1 5 0ZM77.5 17.6a2.5 2.5 0 1 1 5 0ZM0 17.6h80V22H0z"/><path fill="#f4f4ee" d="M0 19L5 16.6L9 18.4L14 14.4L18 17.8L24 16L29 18.6L35 13.4L40 17.6L46 15.8L52 18.4L58 14.6L63 17.9L69 16.2L74 18.4L80 19V30H0Z"/><path fill="#d3dbd8" d="M5 16.6L8.2 19L7.2 30H4.4ZM14 14.4L17.2 18L16.2 30H13.4ZM24 16L27.2 19L26.2 30H23.4ZM35 13.4L38.2 17L37.2 30H34.4ZM46 15.8L49.2 19L48.2 30H45.4ZM58 14.6L61.2 18.2L60.2 30H57.4ZM69 16.2L72.2 19L71.2 30H68.4Z"/><path fill="#8d8f8a" d="M0 30h80v1.6H0z"/><path fill="#5aa9b0" d="M0 31.6h80V37H0z"/><path fill="none" stroke="#e6f3f3" stroke-width=".7" d="M0 34.4q2.5-1.5 5 0t5 0q2.5-1.5 5 0t5 0q2.5-1.5 5 0t5 0q2.5-1.5 5 0t5 0q2.5-1.5 5 0t5 0q2.5-1.5 5 0t5 0q2.5-1.5 5 0t5 0q2.5-1.5 5 0t5 0"/><g fill="${g}"><circle cx="22" cy="7.5" r="1.2"/><circle cx="47" cy="6.5" r="1.3"/><circle cx="70" cy="9" r="1.1"/></g><path fill="${g}" d="M0 0h80v3H0zM0 37h80v3H0z"/>`;
P.fjord=`<path fill="${b}" d="M0 0h80v40H0z"/><path fill="#9fc3c9" d="M8 30V21L13 22.4L18 21.6L22 20.5L27 17.5L31 20.4L36 15L41 19.6L45 17.2L50 21L54 18.6L59 21.5L64 22.6L70 21V30Z"/><path fill="#eef5f5" d="M34.1 17.1L36 15L38.1 17.3L36.7 16.6L35.7 17.7ZM25.4 18.5L27 17.5L28.6 18.9L27.2 18.5ZM43.7 18L45 17.2L46.6 18.7L45.1 18.2ZM52.7 19.5L54 18.6L55.6 19.6L54.2 19.4Z"/><path fill="#6d8f93" d="M0 30V9L3 7.5L6 9.5L9 8.6L11.5 12.5L13 17L14.2 22L15.6 26.5L17 30ZM55 30L58.5 27.6L61.5 24.4L64.6 22.2L66.2 17.4L68.5 13L71 9.5L74 10.6L77 8.2L80 9V30Z"/><path fill="#4f7479" d="M9 8.6L11.5 12.5L13 17L14.2 22L15.6 26.5L17 30H10.6L10 22L9.4 15ZM71 9.5L68.5 13L66.2 17.4L64.6 22.2L61.5 24.4L58.5 27.6L55 30H66.5L67.6 23.4L69.4 15.5Z"/><path fill="#f1f6f5" d="M0 9L3 7.5L6 9.5L9 8.6L10 10L7.6 10.7L5 10.2L2.5 9.7L0 10.5ZM71 9.5L74 10.6L77 8.2L80 9V10.5L77.5 9.9L75 11.5L72.4 10.7L70.4 10.4Z"/><path fill="${a}" d="M0 28.4l1.25-2.5l1.25 2.5l1.25-2.5l1.25 2.5l1.25-2.5l1.25 2.5l1.25-2.5l1.25 2.5l1.25-2.5l1.25 2.5l1.25-2.5l1.25 2.5L17 30H0ZM60 28.4l1.25-2.5l1.25 2.5l1.25-2.5l1.25 2.5l1.25-2.5l1.25 2.5l1.25-2.5l1.25 2.5l1.25-2.5l1.25 2.5l1.25-2.5l1.25 2.5l1.25-2.5l1.25 2.5l1.25-2.5l1.25 2.5V30H55L60 28.4Z"/><path fill="none" stroke="#eaf6f7" stroke-linecap="round" d="M5 10.4C5.4 15.5 4.5 21 5.3 30" stroke-width=".7"/><path fill="none" stroke="#eaf6f7" stroke-linecap="round" d="M75.4 11.6C75.1 14 75.7 16 75.3 18.4M75.9 20C76.2 23.5 75.5 26.5 75.8 30" stroke-width=".45"/><path fill="#73b7c1" d="M0 30h80v7H0z"/><path fill="#4a909b" d="M0 30H17L14.6 33.2L10 34.8L5 35.4L0 35.8ZM55 30H80V35.8L73 35.4L66 34.6L60 33Z"/><path fill="none" stroke="#d3ecee" stroke-width=".5" stroke-linecap="round" d="M24 32h7M38 33.6h9M22 35.2h6M44 31.4h5M33 35.6h4"/><g fill="${g}"><circle cx="26" cy="8" r="1.2"/><circle cx="44" cy="6.4" r="1.3"/><circle cx="35.5" cy="11.4" r=".8"/><circle cx="55" cy="10.4" r="1"/></g><path fill="${g}" d="M0 0h80v3H0zM0 37h80v3H0z"/>`;
P.jarvi=`<path fill="${b}" d="M0 0h80v40H0z"/><path fill="#74a892" d="M0 22V19.8l1.6-2.4l1.6 2.4l1.6-1.5l1.6 1.5l1.6-2.9l1.6 2.9l1.6-2l1.6 2l1.6-1.3l1.6 1.3l1.6-2.6l1.6 2.6l1.6-1.8l1.6 1.8l1.6-3.2l1.6 3.2l1.6-2.2l1.6 2.2l1.6-1.4l1.6 1.4l1.6-2.7l1.6 2.7l1.6-1.9l1.6 1.9l1.6-2.3l1.6 2.3l1.6-3l1.6 3l1.6-1.6l1.6 1.6l1.6-2.5l1.6 2.5l1.6-1.2l1.6 1.2l1.6-2.8l1.6 2.8l1.6-2l1.6 2l1.6-3.1l1.6 3.1l1.6-1.5l1.6 1.5l1.6-2.4l1.6 2.4l1.6-1.8l1.6 1.8l1.6-2.9l1.6 2.9l1.6-2.1l1.6 2.1V22Z"/><path fill="#b3d9df" d="M0 22h80v12H0z"/><path fill="${a}" d="M0 22h80v1.1H0z"/><path fill="#8fc0c9" d="M13.7 26.7Q20 27.4 26.3 26.7Q20 29.8 13.7 26.7ZM43 29.3Q52 30 61 29.3Q52 32.4 43 29.3ZM70.26 24.8Q73.5 25.5 76.74 24.8Q73.5 27.9 70.26 24.8Z"/><path fill="#b7ada1" d="M13 26.2Q20 24.5 27 26.2Q20 27.1 13 26.2ZM42 28.8Q52 27.1 62 28.8Q52 29.7 42 28.8ZM69.9 24.3Q73.5 22.6 77.1 24.3Q73.5 25.2 69.9 24.3Z"/><path fill="#2d6a4c" d="M14.25 25.65L15.4 22.05L16.55 25.65ZM16.65 25.65L17.8 20.05L18.95 25.65ZM19.05 25.65L20.2 18.25L21.35 25.65ZM21.45 25.65L22.6 20.45L23.75 25.65ZM23.65 25.65L24.8 22.45L25.95 25.65ZM43.45 28.25L44.6 24.05L45.75 28.25ZM46.05 28.25L47.2 21.45L48.35 28.25ZM48.65 28.25L49.8 19.45L50.95 28.25ZM51.25 28.25L52.4 20.65L53.55 28.25ZM53.85 28.25L55 18.65L56.15 28.25ZM56.45 28.25L57.6 22.25L58.75 28.25ZM58.65 28.25L59.8 24.65L60.95 28.25ZM70.25 23.75L71.4 21.55L72.55 23.75ZM71.85 23.75L73 20.45L74.15 23.75ZM73.45 23.75L74.6 20.95L75.75 23.75ZM74.75 23.75L75.9 21.95L77.05 23.75Z"/><path fill="none" stroke="#e6f4f5" stroke-width=".45" stroke-linecap="round" d="M30 25.4h6M37 28.2h5M64 27.4h7M70 30.6h6M22 30.8h8M4 26.6h5"/><path fill="#b7ada1" d="M0 37V33.6Q6 31.5 12 33.3Q16 32.1 22 33.5Q30 31.3 38 33.4Q44 32.3 50 33.6Q58 31.5 66 33.4Q72 32.2 80 33.6V37Z"/><path fill="none" stroke="#d6cec3" stroke-width=".5" stroke-linecap="round" d="M2.5 33.1Q6 32.1 9.5 32.9M25 32.9Q30 31.9 35 32.8M53.5 33Q58 32.1 62.5 32.8"/><path fill="#22553c" d="M6 21.8L7.05 25.28L6.5 25.28L7.92 28.53L6.93 28.53L9.1 32.24L6.43 32.24L6.43 33.4L5.57 33.4L5.57 32.24L2.9 32.24L5.07 28.53L4.08 28.53L5.5 25.28L4.95 25.28ZM10.4 26.2L11.18 28.42L10.77 28.42L11.83 30.49L11.09 30.49L12.7 32.86L10.72 32.86L10.72 33.6L10.08 33.6L10.08 32.86L8.1 32.86L9.71 30.49L8.97 30.49L10.03 28.42L9.62 28.42ZM35.5 23L36.45 26.06L35.95 26.06L37.24 28.92L36.34 28.92L38.3 32.18L35.89 32.18L35.89 33.2L35.11 33.2L35.11 32.18L32.7 32.18L34.66 28.92L33.76 28.92L35.05 26.06L34.55 26.06ZM31.6 27.3L32.28 29.16L31.92 29.16L32.84 30.9L32.2 30.9L33.6 32.88L31.88 32.88L31.88 33.5L31.32 33.5L31.32 32.88L29.6 32.88L31 30.9L30.36 30.9L31.28 29.16L30.92 29.16Z"/><g fill="${g}"><circle cx="14" cy="8.5" r="1.2"/><circle cx="30" cy="6.8" r="1"/><circle cx="46" cy="10.6" r="1.3"/><circle cx="64" cy="7.4" r="1.1"/><circle cx="76" cy="12.6" r=".8"/></g><path fill="${g}" d="M0 0h80v3H0zM0 37h80v3H0z"/>`;
P.tatry=`<path fill="${b}" d="M0 0h80v40H0z"/><path fill="#8f82ad" d="M0 20L6 15L10 17.4L16 11L20 14.5L24 12.4L30 16L37 9.6L42 13L46 11.6L53 16.4L60 12.6L64 15L69 10.8L74 15.6L80 20V24H0Z"/><path fill="#b4b3c4" d="M0 22L4 17L7 19.6L11 12.4L14 16.2L17 14L21 19.2L25 15.4L29 9.4L32 13.6L35 11.4L39 17.6L43 14L47 18.6L51 13L54 16.6L58 10.6L62 15.6L66 13.2L70 18.8L74 15.8L77 19.6L80 22V26H0Z"/><path fill="#8a8aa2" d="M4 17L7 19.6L5.9 26H3.7ZM11 12.4L14 16.2L12.9 26H10.7ZM17 14L21 19.2L18.9 26H16.7ZM29 9.4L32 13.6L30.9 26H28.7ZM35 11.4L39 17.6L36.9 26H34.7ZM43 14L47 18.6L44.9 26H42.7ZM51 13L54 16.6L52.9 26H50.7ZM58 10.6L62 15.6L59.9 26H57.7ZM66 13.2L70 18.8L67.9 26H65.7ZM74 15.8L77 19.6L75.9 26H73.7Z"/><path fill="#f3f0f8" d="M11 12.4L9.7 15.4L10.45 14.7L10.9 15.9ZM17 14L15.7 17L16.45 16.3L16.9 17.5ZM29 9.4L27.7 12.4L28.45 11.7L28.9 12.9ZM35 11.4L33.7 14.4L34.45 13.7L34.9 14.9ZM43 14L41.7 17L42.45 16.3L42.9 17.5ZM51 13L49.7 16L50.45 15.3L50.9 16.5ZM58 10.6L56.7 13.6L57.45 12.9L57.9 14.1ZM66 13.2L64.7 16.2L65.45 15.5L65.9 16.7Z"/><path fill="${a}" d="M0 27.4V25.8q1-1.5 2 0q1.5-2.3 3 0q1.25-1.8 2.5 0q1.25-2.1 2.5 0q1-1.5 2 0q1.5-2.3 3 0q1.25-1.8 2.5 0q1.25-2.1 2.5 0q1-1.5 2 0q1.5-2.3 3 0q1.25-1.8 2.5 0q1.25-2.1 2.5 0q1-1.5 2 0q1.5-2.3 3 0q1.25-1.8 2.5 0q1.25-2.1 2.5 0q1-1.5 2 0q1.5-2.3 3 0q1.25-1.8 2.5 0q1.25-2.1 2.5 0q1-1.5 2 0q1.5-2.3 3 0q1.25-1.8 2.5 0q1.25-2.1 2.5 0q1-1.5 2 0q1.5-2.3 3 0q1.25-1.8 2.5 0q1.25-2.1 2.5 0q1-1.5 2 0q1.5-2.3 3 0q1.25-1.8 2.5 0q1.25-2.1 2.5 0V27.4Z"/><path fill="#93b97f" d="M0 27.4h80V37H0z"/><path fill="#8fd3d8" d="M19 30.6Q40 27.4 61 30.6Q40 33.6 19 30.6Z"/><path fill="none" stroke="#e2f5f5" stroke-width=".45" stroke-linecap="round" d="M30 30.2h9M36 31.4h11"/><path fill="#dcc3f4" d="M3 35.6q-.75-1.2 0-2.3q.75 1.1 0 2.3ZM5.2 34.8q-.75-1.2 0-2.3q.75 1.1 0 2.3ZM9.6 35.9q-.75-1.2 0-2.3q.75 1.1 0 2.3ZM12 35q-.75-1.2 0-2.3q.75 1.1 0 2.3ZM14 36q-.75-1.2 0-2.3q.75 1.1 0 2.3ZM18.5 35.4q-.75-1.2 0-2.3q.75 1.1 0 2.3ZM24.5 36q-.75-1.2 0-2.3q.75 1.1 0 2.3ZM31 36.2q-.75-1.2 0-2.3q.75 1.1 0 2.3ZM37.5 35.9q-.75-1.2 0-2.3q.75 1.1 0 2.3ZM44 36.2q-.75-1.2 0-2.3q.75 1.1 0 2.3ZM50.5 35.8q-.75-1.2 0-2.3q.75 1.1 0 2.3ZM56.5 36.1q-.75-1.2 0-2.3q.75 1.1 0 2.3ZM62 35.6q-.75-1.2 0-2.3q.75 1.1 0 2.3ZM64.4 34.7q-.75-1.2 0-2.3q.75 1.1 0 2.3ZM67 36q-.75-1.2 0-2.3q.75 1.1 0 2.3ZM70.5 35.2q-.75-1.2 0-2.3q.75 1.1 0 2.3ZM73 35.9q-.75-1.2 0-2.3q.75 1.1 0 2.3ZM76.6 34.9q-.75-1.2 0-2.3q.75 1.1 0 2.3ZM78.6 36q-.75-1.2 0-2.3q.75 1.1 0 2.3Z"/><g fill="${g}"><circle cx="8" cy="8" r="1.1"/><circle cx="21" cy="6.4" r="1.3"/><circle cx="45" cy="7.4" r="1"/><circle cx="70" cy="6.8" r="1.2"/><circle cx="53" cy="9.4" r=".8"/></g><path fill="${g}" d="M0 0h80v3H0zM0 37h80v3H0z"/>`;
P.seigaiha=`<path fill="${b}" d="M0 0h80v40H0z"/><g fill="none"><g transform="translate(0 8)"><circle r="20" fill="${b}" stroke="${g}" stroke-width="1.2"/><circle r="14.4" stroke="#dfe7f1" stroke-width="1.1"/><circle r="8.8" stroke="#dfe7f1" stroke-width="1.1"/><circle r="3.4" fill="#dfe7f1" stroke="none"/></g><g transform="translate(40 8)"><circle r="20" fill="${b}" stroke="${g}" stroke-width="1.2"/><circle r="14.4" stroke="#dfe7f1" stroke-width="1.1"/><circle r="8.8" stroke="#dfe7f1" stroke-width="1.1"/><circle r="3.4" fill="#dfe7f1" stroke="none"/></g><g transform="translate(80 8)"><circle r="20" fill="${b}" stroke="${g}" stroke-width="1.2"/><circle r="14.4" stroke="#dfe7f1" stroke-width="1.1"/><circle r="8.8" stroke="#dfe7f1" stroke-width="1.1"/><circle r="3.4" fill="#dfe7f1" stroke="none"/></g><g transform="translate(20 20)"><circle r="20" fill="${b}" stroke="${g}" stroke-width="1.2"/><circle r="14.4" stroke="#dfe7f1" stroke-width="1.1"/><circle r="8.8" stroke="#dfe7f1" stroke-width="1.1"/><circle r="3.4" fill="#dfe7f1" stroke="none"/></g><g transform="translate(60 20)"><circle r="20" fill="${b}" stroke="${g}" stroke-width="1.2"/><circle r="14.4" stroke="#dfe7f1" stroke-width="1.1"/><circle r="8.8" stroke="#dfe7f1" stroke-width="1.1"/><circle r="3.4" fill="#dfe7f1" stroke="none"/></g><g transform="translate(0 32)"><circle r="20" fill="${b}" stroke="${g}" stroke-width="1.2"/><circle r="14.4" stroke="#dfe7f1" stroke-width="1.1"/><circle r="8.8" stroke="#dfe7f1" stroke-width="1.1"/><circle r="3.4" fill="#dfe7f1" stroke="none"/></g><g transform="translate(40 32)"><circle r="20" fill="${b}" stroke="${g}" stroke-width="1.2"/><circle r="14.4" stroke="#dfe7f1" stroke-width="1.1"/><circle r="8.8" stroke="#dfe7f1" stroke-width="1.1"/><circle r="3.4" fill="#dfe7f1" stroke="none"/></g><g transform="translate(80 32)"><circle r="20" fill="${b}" stroke="${g}" stroke-width="1.2"/><circle r="14.4" stroke="#dfe7f1" stroke-width="1.1"/><circle r="8.8" stroke="#dfe7f1" stroke-width="1.1"/><circle r="3.4" fill="#dfe7f1" stroke="none"/></g><g transform="translate(20 44)"><circle r="20" fill="${b}" stroke="${g}" stroke-width="1.2"/><circle r="14.4" stroke="#dfe7f1" stroke-width="1.1"/><circle r="8.8" stroke="#dfe7f1" stroke-width="1.1"/><circle r="3.4" fill="#dfe7f1" stroke="none"/></g><g transform="translate(60 44)"><circle r="20" fill="${b}" stroke="${g}" stroke-width="1.2"/><circle r="14.4" stroke="#dfe7f1" stroke-width="1.1"/><circle r="8.8" stroke="#dfe7f1" stroke-width="1.1"/><circle r="3.4" fill="#dfe7f1" stroke="none"/></g><g transform="translate(0 56)"><circle r="20" fill="${b}" stroke="${g}" stroke-width="1.2"/><circle r="14.4" stroke="#dfe7f1" stroke-width="1.1"/><circle r="8.8" stroke="#dfe7f1" stroke-width="1.1"/><circle r="3.4" fill="#dfe7f1" stroke="none"/></g><g transform="translate(40 56)"><circle r="20" fill="${b}" stroke="${g}" stroke-width="1.2"/><circle r="14.4" stroke="#dfe7f1" stroke-width="1.1"/><circle r="8.8" stroke="#dfe7f1" stroke-width="1.1"/><circle r="3.4" fill="#dfe7f1" stroke="none"/></g><g transform="translate(80 56)"><circle r="20" fill="${b}" stroke="${g}" stroke-width="1.2"/><circle r="14.4" stroke="#dfe7f1" stroke-width="1.1"/><circle r="8.8" stroke="#dfe7f1" stroke-width="1.1"/><circle r="3.4" fill="#dfe7f1" stroke="none"/></g><g transform="translate(20 68)"><circle r="20" fill="${b}" stroke="${g}" stroke-width="1.2"/><circle r="14.4" stroke="#dfe7f1" stroke-width="1.1"/><circle r="8.8" stroke="#dfe7f1" stroke-width="1.1"/><circle r="3.4" fill="#dfe7f1" stroke="none"/></g><g transform="translate(60 68)"><circle r="20" fill="${b}" stroke="${g}" stroke-width="1.2"/><circle r="14.4" stroke="#dfe7f1" stroke-width="1.1"/><circle r="8.8" stroke="#dfe7f1" stroke-width="1.1"/><circle r="3.4" fill="#dfe7f1" stroke="none"/></g></g><path fill="${g}" d="M0 0h80v3H0zM0 37h80v3H0z"/>`;
P.jogakbo=`<path fill="#fbf8ee" d="M0 0h80v40H0z"/><path fill="#9cc3b1" d="M.7 3.6L19.3 3.6L19.3 23.3L.7 19.3Z"/><path fill="#3f7566" d="M.7 20.7L19.3 24.7L19.3 36.4L.7 36.4Z"/><path fill="#f1e9d3" d="M20.7 3.6L43.3 3.6L43.3 28.3L20.7 28.3Z"/><path fill="#dcb979" d="M20.7 29.7L43.3 29.7L43.3 36.4L20.7 36.4Z"/><path fill="${a}" d="M44.7 3.6L57.3 3.6L57.3 13.3L44.7 11.3Z"/><path fill="#c5dccd" d="M44.7 12.7L57.3 14.7L57.3 36.4L44.7 36.4Z"/><path fill="#ead9ae" d="M58.7 3.6L79.3 3.6L79.3 14.3L58.7 21.3Z"/><path fill="#7fa99a" d="M58.7 22.7L79.3 15.7L79.3 36.4L58.7 36.4Z"/><path fill="${g}" d="M0 0h80v2.2H0zM0 37.8h80V40H0z"/>`;
P.matmi=`<path fill="${b}" d="M0 0h80v40H0z"/><path fill="${a}" d="M20 5l3 2.5h3l3 3h3l3 3.5v3l2 3-2 3v3l-3 3.5h-3l-3 3h-3L20 35l-3-2.5h-3l-3-3H8l-3-3.5v-3L3 20l2-3v-3l3-3.5h3l3-3h3zM60 5l3 2.5h3l3 3h3l3 3.5v3l2 3-2 3v3l-3 3.5h-3l-3 3h-3L60 35l-3-2.5h-3l-3-3h-3l-3-3.5v-3l-2-3 2-3v-3l3-3.5h3l3-3h3z"/><path fill="${g}" d="M20 10.5L31 20 20 29.5 9 20zM60 10.5L71 20 60 29.5 49 20z"/><path fill="${b}" d="M20 14L27 20 20 26 13 20zM60 14L67 20 60 26 53 20z"/><path fill="#f3e9f6" d="M20 17l3.5 3L20 23l-3.5-3zM60 17l3.5 3L60 23l-3.5-3zM40 5l3 2.6L40 10.2 37 7.6zM40 29.8l3 2.6L40 35l-3-2.6zM0 5l3 2.6L0 10.2zM80 5v5.2L77 7.6zM0 29.8l3 2.6L0 35zM80 29.8V35l-3-2.6z"/><path fill="${g}" d="M0 0h80v3H0zM0 37h80v3H0z"/>`;
P.kavkas=`<path fill="${b}" d="M0 0h80v40H0z"/><path fill="#7a6a86" d="M0 30V23l7-3.5 6 2.8 8-6.3 7 5 6-2 8 3.5 7-5 6 3.5 8-6.5 6 5 5-2.5L80 23v7z"/><path fill="#a99cb3" d="M20 31L30 19l4-6.5 2.5-3.2 2.3 3.6 2 1.3 2.7-4.7 2.5-2.2 3 5.2 4.5 6L62 31z"/><path fill="#fff" d="M36.5 9.3l2.3 3.6 2 1.3 2.7-4.7 2.5-2.2 3 5.2 1.6 2.1-2.6-.5-2 2.5-1.8-2.4-2.2 3.1-2-1.7-2.5 2.3-1.6-2.5-3 1.7 1.1-2.6 0-2z"/><path fill="${a}" d="M0 40V31.5c8-3 14-1 22-2.5s13-1.5 21 0 14 0 21-1 11 1.5 16 3.5V40z"/><g fill="#f4dfe8"><circle cx="6" cy="33.2" r=".9"/><circle cx="15" cy="32" r=".9"/><circle cx="24" cy="33.4" r=".9"/><circle cx="33" cy="31.5" r=".9"/><circle cx="45" cy="33" r=".9"/><circle cx="54" cy="31.8" r=".9"/><circle cx="64" cy="33.3" r=".9"/><circle cx="74" cy="32.3" r=".9"/></g><g fill="${g}"><circle cx="10" cy="8.5" r=".9"/><circle cx="24" cy="6.5" r=".7"/><circle cx="58" cy="7" r=".8"/><circle cx="70" cy="9.5" r=".9"/></g><path fill="${g}" d="M0 0h80v3H0zM0 37h80v3H0z"/>`;
P.ruongbac=`<path fill="${b}" d="M0 0h80v40H0z"/><path fill="#2f6b46" d="M0 14.5C13.3 10.5 26.7 10.5 40 14.5S66.7 18.5 80 14.5V40H0z"/><path fill="#e9d9a0" d="M0 18.5C13.3 14.8 26.7 14.8 40 18.5S66.7 22.2 80 18.5V20.6C66.7 24.3 53.3 24.3 40 20.6S13.3 16.9 0 20.6z"/><path fill="#4c8a4a" d="M0 20.6C13.3 16.9 26.7 16.9 40 20.6S66.7 24.3 80 20.6V24.6C66.7 27.9 53.3 27.9 40 24.6S13.3 21.3 0 24.6z"/><path fill="#cfe3dc" d="M0 24.6C13.3 21.3 26.7 21.3 40 24.6S66.7 27.9 80 24.6V27C66.7 30.3 53.3 30.3 40 27S13.3 23.7 0 27z"/><path fill="#6fa04a" d="M0 27C13.3 23.7 26.7 23.7 40 27S66.7 30.3 80 27V31.4C66.7 34.2 53.3 34.2 40 31.4S13.3 28.6 0 31.4z"/><path fill="#e9d9a0" d="M0 31.4C13.3 28.6 26.7 28.6 40 31.4S66.7 34.2 80 31.4V33C66.7 35.8 53.3 35.8 40 33S13.3 30.2 0 33z"/><path fill="#3b7a48" d="M0 33C13.3 30.2 26.7 30.2 40 33S66.7 35.8 80 33V40C66.7 40 53.3 40 40 40S13.3 40 0 40z"/><g fill="${g}"><circle cx="9" cy="7" r=".9"/><circle cx="27" cy="6" r=".7"/><circle cx="45" cy="8" r=".9"/><circle cx="66" cy="6.2" r=".8"/></g><path fill="${g}" d="M0 0h80v3H0zM0 37h80v3H0z"/>`;
return P[f]||''};

;
const skies={north:['#f7b8a0','#fff0c9'],alp:['#8fc7e8','#fdf1dc'],med:['#f79a6b','#ffe3a6'],coast:['#7fd0d8','#fff2cf'],savanna:['#ef7b4a','#ffd98a'],high:['#9ed3d6','#ffe9b8'],forest:['#a7dbc0','#fff3c4'],himal:['#8fb4e0','#ffe6c4']};
const pine=(x,y,s,c)=>`<path fill="${c}" d="M${x} ${y-s}q${s*.12} ${s*.4} ${s*.3} ${s*.55}h-${s*.12}q${s*.05} ${s*.25} ${s*.22} ${s*.4}h-${s*.8}q${s*.17}-${s*.15} ${s*.22}-${s*.4}h-${s*.12}q${s*.18}-${s*.15} ${s*.3}-${s*.55}z"/>`;
const cyp=(x,y,s,c)=>`<path fill="${c}" d="M${x} ${y-s}q${s*.2} ${s*.55} ${s*.08} ${s}h-${s*.16}q-${s*.12}-${s*.45} ${s*.08}-${s}z"/>`;
const aca=(x,y,s,c)=>`<path fill="none" stroke="${c}" stroke-width="${s*.06}" d="M${x} ${y}q${s*.05}-${s*.4} 0-${s*.55}m0 ${s*.2}q${s*.1}-${s*.2} ${s*.3}-${s*.28}m-${s*.3} ${s*.22}q-${s*.1}-${s*.18}-${s*.28}-${s*.25}"/><path fill="${c}" d="M${x-s*.6} ${y-s*.55}q${s*.1}-${s*.22} ${s*.55}-${s*.25}q${s*.55} 0 ${s*.65} ${s*.25}q-${s*.6} ${s*.08}-${s*1.2} 0z"/>`;
const palm=(x,y,s,c)=>`<path fill="none" stroke="${c}" stroke-width="${s*.07}" stroke-linecap="round" d="M${x} ${y}q${s*.02}-${s*.5} ${s*.15}-${s*.85}"/><g fill="none" stroke="${c}" stroke-width="${s*.08}" stroke-linecap="round" transform="translate(${x+s*.15} ${y-s*.85})">${[[-.45,.18],[-.38,-.08],[-.12,-.25],[.2,-.22],[.42,-.02],[.4,.24]].map(([a,b])=>`<path d="M0 0Q${a*s*.6} ${b*s-s*.16} ${a*s} ${b*s}"/>`).join('')}</g>`;
const hill=(d,c)=>`<path fill="${c}" d="${d}V560H0z"/><path fill="url(#lit)" d="${d}V560H0z"/>`;
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const cloud=(x,y,s,o)=>`<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}" filter="url(#soft)"><path fill="#fff" d="M-70 10q-6-18 16-20 4-22 30-20 14-20 36-6 26-6 30 16 26 0 24 22-10 10-68 10-60 0-68-2z"/><path fill="#e58f6a" opacity=".28" d="M-68 12q30-10 66-6 40-4 66 2-6 8-64 8-58 0-68-4z"/></g>`;
const near={nordic:['#143a42','#f3d9e4','#e9a6bf'],central:['#1f3b2c','#fff3c4','#e4574c'],med:['#31431f','#b79be0','#f4c542'],weave:['#2a1a12','#f2b632','#e4572e'],kanga:['#2c1a10','#ffcf5a','#f07a4a'],tibeb:['#24462c','#ffd23f','#fff3a0'],ndebele:['#33250f','#ff9a3c','#f25f7a'],latin:['#0f3a2e','#ff6f91','#ffd166'],jali:['#17324a','#f2b632','#3cc2b4'],dhaka:['#1c3a2e','#e23a5a','#ffffff']};
const meadow=(f,id)=>{const[g,a,b]=near[f],r=rnd([...id].reduce((n,c)=>n*31+c.charCodeAt(0),7));let s='';for(let i=0;i<70;i++){const x=r()*400,h=16+r()*34,k=(r()-.5)*22;s+=`<path d="M${x-2} 562Q${x} ${545-h*.5} ${x+k} ${542-h}Q${x+3} ${545-h*.4} ${x+2.5} 562z"/>`}let w='';for(let i=0;i<20;i++){const x=r()*400,y=496+r()*48,z=2.4+r()*3.4;w+=`<g fill="${i%3?a:b}"><circle cx="${x-z*.8}" cy="${y}" r="${z*.75}"/><circle cx="${x+z*.8}" cy="${y}" r="${z*.75}"/><circle cx="${x}" cy="${y-z*.8}" r="${z*.75}"/><circle cx="${x}" cy="${y+z*.8}" r="${z*.75}"/></g><circle cx="${x}" cy="${y}" r="${z*.5}" fill="#fff6d0"/>`}return`<g fill="${g}">${s}</g>${w}`};
const air=id=>{const r=rnd(id.charCodeAt(0)*131+id.charCodeAt(1));let s='';for(let i=0;i<9;i++){const a=i*40+r()*14,w=5+r()*5;s+=`<path fill="url(#ray)" d="M0 0L${Math.cos((a-w)*.01745)*330} ${Math.sin((a-w)*.01745)*330}L${Math.cos((a+w)*.01745)*330} ${Math.sin((a+w)*.01745)*330}z"/>`}
return`<g transform="translate(240 230)"><circle r="190" fill="url(#glow)"/>${s}<circle r="44" fill="#fffbe6"/><circle r="44" fill="url(#core)"/></g>`+cloud(70+r()*40,110+r()*40,.95,.85)+cloud(330,75+r()*50,.7,.7)+cloud(150+r()*60,48,.5,.55)+cloud(355,215,.55,.6)};
const land={
north:hill('M0 330q90-60 190-20t210-30','#c99aa8')+hill('M0 385q120-50 220-10t180-15','#6f8fa0')+`<path fill="#d7eef0" d="M0 425q200-25 400 0v45H0z"/>`+[20,60,95,300,340,385].map((x,i)=>pine(x,452+i%2*8,90+i%3*28,'#2d6470')).join('')+hill('M0 470q180-34 400 6','#1c4a55'),
alp:`<path fill="#9db8cf" d="M0 360 80 250l50 50 90-140 80 120 40-40 60 90v230H0z"/><path fill="#fff" d="M80 250 58 281l18-6 12 14 14-16zM220 160l-34 53 22-10 16 22 18-24 24 8z"/>`+hill('M0 390q130-50 230-5t170-20','#4f8f86')+[40,75,330,365].map((x,i)=>pine(x,462,80+i%2*26,'#1f5a57')).join('')+hill('M0 455q200-40 400 10','#2f7566'),
med:hill('M0 350q100-60 200-25t200-25','#d98a6c')+`<path fill="#3f9fb0" d="M0 385h400v60H0z"/>`+hill('M0 425q150-45 400 5','#9a9a4e')+[50,85,115,335,368].map((x,i)=>cyp(x,470,150-i%3*28,'#2c5a4a')).join('')+hill('M0 470q190-30 400 8','#5f7038'),
coast:`<path fill="#2f9fb0" d="M0 350h400v110H0z"/><path fill="#65bfc7" d="M0 385q100-12 200 0t200 0v14q-100 12-200 0t-200 0z"/><path fill="#fff" d="M170 372 172 290q42 34 46 78z"/><path fill="#8c3b24" d="M150 374h84q-12 20-30 20h-34q-14-4-20-20z"/>`+palm(330,490,190,'#17505a')+hill('M0 450q160-26 400 12','#e7c98c'),
savanna:hill('M0 370q130-34 230-14t170-20','#c4613f')+hill('M0 405q200-24 400 4','#a84f2c')+aca(110,455,170,'#4a2320')+aca(330,425,80,'#6d3226')+hill('M0 446q200-22 400 6','#7a3520'),
high:hill('M0 300q60-50 120-40t90 30 100-40 90 20','#8fb7b0')+hill('M0 360q110-60 210-15t190-30','#5b9a80')+hill('M0 415q140-50 260-8t140-12','#3a7c62')+aca(300,440,110,'#1d4a40')+hill('M0 452q200-34 400 8','#26614e'),
forest:hill('M0 330q50-40 100-10t90-10 100 8 110-18','#7fbf9b')+hill('M0 385q60-44 120-8t110-12 90 6 80-16','#3f9170')+`<path fill="#d3f0ee" d="M170 420q60 30 20 70t60 80h90q-90-60-60-90t-50-60z"/>`+palm(70,500,210,'#154a3c')+palm(350,480,150,'#1b5a48')+hill('M0 478q90-22 170 6-10 40 40 80','#1f6b50'),
himal:`<path fill="#a9bedb" d="M0 382 38 322l22 24 44-96 30 46 24-34 40 70 28-46 42 88 36-70 40 62 26-36 30 52v218H0z"/><path fill="#fff" d="M104 250 84 293l16-9 12 15 12-17 10 9zM226 286l-17 28 15-7 9 13 11-14 12 6zM340 304l-15 30 14-8 9 12 10-13 9 5z"/>`+hill('M0 410q110-40 210-6t190-20','#4f8590')+`<path fill="#cfe9ee" d="M150 440q64 26 26 62t52 64h84q-80-50-54-82t-46-44z"/>`+palm(64,500,200,'#123a44')+palm(352,486,150,'#184a52')+hill('M0 474q84-22 160 6-12 40 44 80','#1d5560')};
function dress(id){const L=looks[id],F=families[L[0]],s=document.documentElement.style,c=L.slice(1);['hero','heroink','acc','band','pale'].forEach((n,i)=>s.setProperty('--'+n,c[i]));
s.setProperty('--font',`"${F.font}"`);s.setProperty('--head',`"${F.head}"`);s.setProperty('--r',F.r+'px');
const p=strip(L[0],c);s.setProperty('--strip',p?`url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="80" height="40" viewBox="0 0 80 40">'+p+'</svg>')}")`:'none');document.documentElement.dataset.f=L[0];}

;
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

;
const askStart=()=>Promise.reject().then(r=>r.ok&&/json/.test(r.headers.get('content-type'))?r.json():null).then(s=>s&&{...s,came:performance.now()}).catch(()=>null);
const atStart=(()=>{let p;return()=>p||(p=askStart())})();
const write=(()=>{let job=null,first=true;const text=new TextEncoder(),nap=ms=>new Promise(r=>setTimeout(r,Math.max(0,ms)));
  const zeros=(a,n)=>{let i=0;for(;n>=8;n-=8)if(a[i++])return false;return!n||!(a[i]>>8-n)};
  const work=async p=>{const bits=+p.split('.')[2];for(let n=0;;n+=256){const r=await Promise.all(Array.from({length:256},(_,i)=>crypto.subtle.digest('SHA-256',text.encode(p+':'+(n+i))))),k=r.findIndex(d=>zeros(new Uint8Array(d),bits));if(k>=0)return n+k}};
  const ready=()=>job||(job=(async()=>{let s=first?await atStart():null;first=false;if(!s?.pass)s=await askStart();if(!s?.pass)return{};const sum=await work(s.pass);await nap(s.came+4300-performance.now());return{pass:s.pass,sum}})().catch(()=>({})));
  const send=async(path,what)=>{for(let again=false;;again=true){const p=await ready();job=null;
    const r=await fetch(path,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({...what,...p})});if(r.ok||again||r.status!==400)return r;
    if(!['pass','early','old','sum','used'].includes((await r.clone().json().catch(()=>({}))).error))return r}};
  return{ready,send}})();
const counter=(()=>{let mode=null,db,uid;
const wait=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(r,ms,null))]);
async function init(){
  if(!window.claude){const s=await atStart();if(s&&typeof s.total==='number'){mode='api';return s.total}
    try{const r=await Promise.reject();if(r.ok&&/json/.test(r.headers.get('content-type'))){mode='api';return (await r.json()).total}}catch{}return null}
  try{db=await wait(claude.use('db'),15000);const u=await wait(claude.use('user'),15000);uid=await u?.id();if(!db||!uid)return null;
    const s=await db.collection('muslims').get();mode='db';return s.docs.length}catch{return null}}
async function add(country){
  if(mode==='api'){const r=await write.send('/api/count',{country});if(!r.ok)throw 0;return (await r.json()).total}
  if(mode==='db'){await db.doc('muslims/'+uid).set({c:country});return (await db.collection('muslims').get()).docs.length}
  throw 0}
return{init,add}})();

;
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

;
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

const KEEP=false||/\/keep$/.test(location.hash),KEEPS='keep',BOX='noor-1',APP=matchMedia('(display-mode:standalone)').matches||!!navigator.standalone,canKeep=false;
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
    go.type='button';go.onclick=()=>shut(()=>{if(step==='ask'&&ready&&total!==null)step='sure';act();$('count').scrollIntoView({behavior:still?'auto':'smooth',block:'center'})});end.append(b)}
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
const byMail=()=>!cur.quiet;
function tellMode(){const m=byMail();$('stform').hidden=m;$('stmail').hidden=!m;if(!m)return;
  $('ml').textContent=SU.ml;const a=$('f_mail');a.href='mailto:'+POST+'?subject='+encodeURIComponent(SU.ms);a.lastElementChild.textContent=POST;
  $('f_pv2').textContent=T.pv;$('f_pv2').href=$('f_pv').href}
const mine=()=>{try{return api&&JSON.parse(localStorage.getItem('story'))}catch{return null}};
const tell=k=>{$('f_msg').textContent=SU[k]};
async function loadShared(){try{const s=await atStart();if(s&&Array.isArray(s.stories)){api=true;shared=s.stories;euro=!!s.mail;return}
  const r=await Promise.reject();if(r.ok&&/json/.test(r.headers.get('content-type'))){api=true;shared=await r.json()}}catch{}}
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
  $('count').hidden=true;$('tell').hidden=!!cur.quiet;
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
  if(!by(h)&&!free(mem.get('country')))try{const far=(async()=>{const s=await atStart();if(s)return s.country;const r=await Promise.reject();return r.ok?(await r.json()).country:null})();here=(await(kept()?Promise.race([far,hold(2500)]):far))?.toLowerCase()}catch{}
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
