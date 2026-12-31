const askStart=()=>fetch('/api/start').then(r=>r.ok&&/json/.test(r.headers.get('content-type'))?r.json():null).then(s=>s&&{...s,came:performance.now()}).catch(()=>null);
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
    try{const r=await fetch('/api/count');if(r.ok&&/json/.test(r.headers.get('content-type'))){mode='api';return (await r.json()).total}}catch{}return null}
  try{db=await wait(claude.use('db'),15000);const u=await wait(claude.use('user'),15000);uid=await u?.id();if(!db||!uid)return null;
    const s=await db.collection('muslims').get();mode='db';return s.docs.length}catch{return null}}
async function add(country){
  if(mode==='api'){const r=await write.send('/api/count',{country});if(!r.ok)throw 0;return (await r.json()).total}
  if(mode==='db'){await db.doc('muslims/'+uid).set({c:country});return (await db.collection('muslims').get()).docs.length}
  throw 0}
return{init,add}})();
