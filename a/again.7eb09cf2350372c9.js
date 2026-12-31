(()=>{const page=document.documentElement,own=document.currentScript.previousElementSibling,hold=n=>new Promise(f=>setTimeout(f,n?2000:700)),
  came=l=>{try{return!!l.sheet.cssRules.length}catch{return false}},put=(e,where)=>new Promise(f=>{e.onload=e.onerror=f;where(e)});
for(let l of document.querySelectorAll('link[rel=stylesheet]'))(async()=>{
  for(let n=0;n<2&&!came(l);n++){await hold(n);const e=l.cloneNode(),old=l;await put(l=e,x=>old.replaceWith(x));
    if(came(l))dispatchEvent(new Event('resize'))}})();
(async()=>{for(let n=0;n<2&&!page.dataset.ran;n++){await hold(n);if(page.dataset.ran)return;const e=document.createElement('script');e.src=own.src;await put(e,x=>document.body.append(x))}})()})();
