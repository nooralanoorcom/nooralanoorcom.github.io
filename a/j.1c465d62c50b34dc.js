const $=i=>document.getElementById(i),el=(t,x)=>{const e=document.createElement(t);if(x)e.textContent=x;return e};let db,key='';
const api=async(method,body)=>{const r=await fetch('/api/review',{method,headers:{'content-type':'application/json',authorization:'Bearer '+key},body:body&&JSON.stringify(body)});if(!r.ok)throw r.status;return r.json()};
const get=async()=>{if(!db)return api('GET');const f=async c=>(await db.collection(c).get()).docs.map(d=>({...d.data(),id:d.id,shown:+(c==='stories')}));return[...await f('inbox'),...await f('stories')]};
const act=async(s,ok)=>{if(!db)return api('POST',{id:s.id,ok});if(ok){const{id,shown,at,...x}=s;await db.doc('stories/'+id).set(x);await db.doc('inbox/'+id).delete()}else await db.doc((s.shown?'stories/':'inbox/')+s.id).delete()};
async function show(){let a;try{a=await get()}catch(e){$('m').textContent=e===401?'كلمة المرور غير صحيحة.':'تعذر التحميل. أعد المحاولة بعد دقيقة.';return}
  $('k').hidden=true;$('m').textContent=a.some(s=>!s.shown)?'':'لا توجد قصص جديدة.';
  $('l').replaceChildren(...a.map(s=>{const x=el('article'),p=el('p',s.text);p.dir='auto';x.append(el('strong',s.name),el('br'),el('small',s.country+' · '+s.lang+(s.src==='mail'?' · وصلت بالبريد':'')+(s.shown?' · ظاهرة في الموقع':' · تنتظر موافقتك')),p);
    if(s.video){const v=el('p',s.video);v.dir='ltr';x.append(v)}
    const b=(t,ok,c)=>{const n=el('button',t);if(c)n.className=c;n.onclick=async()=>{n.disabled=true;try{await act(s,ok);await show()}catch{$('m').textContent='لم يُحفظ. أعد المحاولة.';n.disabled=false}};x.append(n)};
    if(!s.shown)b('موافقة',true,'y');b(s.shown?'إخفاء وحذف':'رفض وحذف',false);return x}))}
const WHY={E_NOT_SET_UP:'الإرسال من عنوان الموقع لم يُفعّل بعد.',E_EMAIL_SENDING_NOT_READY:'الإرسال من عنوان الموقع لم يُفعّل بعد في لوحة Cloudflare.',E_SENDER_DOMAIN_NOT_CONFIGURED:'الإرسال من عنوان الموقع لم يُفعّل بعد في لوحة Cloudflare.',E_SENDER_DOMAIN_NOT_AVAILABLE:'الإرسال من عنوان الموقع لم يُفعّل بعد في لوحة Cloudflare.',E_SENDER_NOT_VERIFIED:'الإرسال من عنوان الموقع لم يُفعّل بعد في لوحة Cloudflare.',
  E_RECIPIENT_PLAN_RESTRICTED:'الخطة المجانية لا ترسل إلا إلى العناوين الموثقة. الرد على الزوار يحتاج الخطة المدفوعة.',E_RECIPIENT_NOT_ALLOWED:'هذا العنوان غير مسموح بالإرسال إليه في الإعداد الحالي.',E_RECIPIENT_SUPPRESSED:'هذا العنوان رفض رسائل سابقة، فلا يُرسل إليه.',E_DAILY_LIMIT_EXCEEDED:'بلغ الإرسال حد اليوم. أعد المحاولة غدا.',E_RATE_LIMIT_EXCEEDED:'أُرسل كثير في وقت قصير. أعد المحاولة بعد دقيقة.'};
const rapi=async body=>{const r=await fetch('/api/review',{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+key},body:JSON.stringify(body)});const d=await r.json().catch(()=>({}));if(!r.ok)throw{status:r.status,code:d.code};return d};
async function replies(note){if(db)return;let a;try{const r=await fetch('/api/review?what=replies',{headers:{authorization:'Bearer '+key}});if(!r.ok)throw r.status;a=await r.json()}catch{return}
  $('rs').hidden=false;$('rm').textContent=typeof note==='string'?note:a.length?'':'لا توجد ردود تنتظر الإرسال.';
  $('rl').replaceChildren(...a.map(s=>{const x=el('article'),to=el('p'),t=el('p',s.body);to.append(el('small','إلى: '),el('strong',s.to_addr));to.dir='rtl';t.dir='auto';
    if(s.state===2){const w=el('p','تنبيه: بدأ إرسال هذا الرد ولم تُعرف نتيجته. انظر أولا في بريد المشروع: إن وجدت نسخة منه فقد أُرسل، فاحذفه من هنا. وإن لم تجدها فأرسله.');w.className='warn';x.append(w)}
    x.append(to,el('small','كُتب في '+new Date(s.at).toLocaleString('ar',{dateStyle:'medium',timeStyle:'short'})),el('p','الموضوع: '+s.subject),t);
    if(s.meaning){const g=el('p',s.meaning);g.className='mean';g.dir='rtl';x.append(el('small','معناه بالعربية:'),g)}
    const b=(label,body,c,sure)=>{const n=el('button',label);if(c)n.className=c;n.onclick=async()=>{if(sure&&n.dataset.sure!=='1'){n.dataset.sure='1';n.textContent=sure;return}n.disabled=true;
      try{const d=await rapi({reply:s.id,...body});await replies(!body.send?'حُذف الرد دون إرسال.':d.kept?'أُرسل الرد، لكن تعذر محو نصه من قاعدة الموقع الآن. سيظهر بعد دقائق بعلامة تنبيه، فاحذفه حينها.':'أُرسل الرد من عنوان الموقع.')}catch(e){$('rm').textContent=e.status===429?'بلغ الإرسال حد اليوم أو كثرت المحاولات. أعد المحاولة لاحقا.':(WHY[e.code]||'لم يُرسل. أعد المحاولة.')+(e.code&&!WHY[e.code]?' ('+e.code+')':'');n.disabled=false;delete n.dataset.sure;n.textContent=label}};x.append(n)};
    b('أرسل من عنوان الموقع',{send:true},'y','اضغط مرة ثانية للتأكيد');b('احذف',{drop:true});return x}))}
$('rf').onsubmit=async e=>{e.preventDefault();try{await rapi({reply:'new',to:$('rt').value,subject:$('rj').value,text:$('rb').value});$('rf').reset();$('rn').open=false;await replies('حُفظ الرد في قائمة الانتظار. لم يُرسل بعد.')}catch{$('rm').textContent='لم يُحفظ. تأكد من العنوان والموضوع والنص.'}};
const NET={tg:'تليجرام',ig:'انستغرام',fb:'فيسبوك'},when=t=>new Date(t).toLocaleString('ar',{dateStyle:'medium',timeStyle:'short'});
const say=n=>{n=String(n||'');return n==='no key'?'المفتاح غير محفوظ بعد.':n==='busy'?'منشور آخر في الطريق الآن. أعد المحاولة بعد دقيقة.':n==='nothing to post'?'لا يوجد في القائمة ما يُنشر.'
  :/not a whole bot key/.test(n)?'المفتاح المحفوظ ليس مفتاح بوت كاملا. انسخه كاملا من BotFather واحفظه من جديد في Cloudflare.':/^(401 )?Unauthorized/.test(n)?'تليجرام رفض المفتاح. انسخه من جديد من BotFather واحفظه في Cloudflare.'
  :/may not post/.test(n)?'البوت ليس مشرفا له حق النشر في القناة.':/another Instagram account/.test(n)?'المفتاح لحساب انستغرام آخر غير حساب الموقع.':/does not reach the site/.test(n)?'المفتاح لا يصل إلى صفحة الموقع في فيسبوك.':/pages_manage_posts/.test(n)?'المفتاح ليس له إذن النشر في صفحة فيسبوك.':/^no answer/.test(n)?'لم يصل رد من الشبكة. أعد المحاولة بعد قليل.':n};
async function pact(body,done){try{const o=await rapi(body);await posts(body.posts==='now'?(o.ok?'نُشر المنشور.':'لم يُنشر: '+say(o.note)):done)}catch(e){$('pm').textContent=e.status===429?'كثرت المحاولات. أعد المحاولة بعد دقيقة.':'تعذر التنفيذ. أعد المحاولة.'}}
async function posts(note){if(db)return;let d;try{const r=await fetch('/api/review?what=posts',{headers:{authorization:'Bearer '+key}});if(!r.ok)throw r.status;d=await r.json()}catch{return}
  launch(d);
  $('ps').hidden=false;$('pm').textContent=typeof note==='string'&&note?note:d.paused?'النشر الآلي موقوف الآن. لن يُنشر شيء حتى تضغط «استأنف النشر الآلي».':'';
  $('pp').textContent=d.paused?'استأنف النشر الآلي':'أوقف النشر الآلي';$('pp').onclick=()=>pact({posts:d.paused?'resume':'pause'},d.paused?'عاد النشر الآلي.':'');
  $('pk').onclick=()=>pact({posts:'check'},'فُحصت المفاتيح.');
  $('pc').replaceChildren(...['tg','ig','fb'].map(ch=>{const c=d.ch[ch],k=d.checked&&d.checked[ch],x=el('article'),n=c.next;
    const who=el('bdi',ch==='tg'?d.channel:ch==='ig'?'@'+d.account:k&&k.page||'صفحة الموقع'),hd=el('strong',NET[ch]+' · ');who.dir=ch==='fb'?'auto':'ltr';hd.append(who);x.append(hd,el('br'),
      el('small',!c.set?'المفتاح غير محفوظ بعد، فلا يُنشر هنا شيء.':!k||!k.set?'المفتاح محفوظ ولم يُفحص بعد. اضغط «افحص المفاتيح».':k.ok?'المفتاح يعمل'+(k.bot?' ('+k.bot+')':'')+'. آخر فحص: '+when(d.checked.at):'المفتاح لا يعمل: '+say(k.note)+' آخر فحص: '+when(d.checked.at)));
    if(n){x.append(el('p','المنشور التالي (في القائمة '+c.all+' منشورا، وهذه الدورة رقم '+c.round+'):'));const t=el('p',n.text);t.dir='auto';t.className='mean';x.append(t);
      if(n.picture){const a=el('a','الصورة التي تُنشر معه');a.href=n.picture;a.target='_blank';a.rel='noopener';const w=el('p');w.append(a);x.append(w)}
      if(c.set){const b=el('button','انشر التالي الآن في '+NET[ch]);b.className='y';b.onclick=async()=>{if(b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent='اضغط مرة ثانية للتأكيد';return}b.disabled=true;b.textContent='جارٍ النشر…';await pact({posts:'now',ch})};x.append(b)}}
    return x}));
  $('pl').replaceChildren(...(d.sent.length?d.sent.map(s=>{const p=el('p'),u=!s.ok?'':s.ch==='tg'?(s.ref?'https://t.me/'+d.channel.slice(1)+'/'+s.ref:''):/^https:\/\/www\.(instagram|facebook)\.com\//.test(s.ref)?s.ref:'';
    const sm=el('small',when(s.at)+' · '+NET[s.ch]+' · '),kk=el('bdi',s.key);kk.dir='ltr';sm.append(kk,' · '+(s.how==='owner'?'بضغطتك':s.how==='launch'?'يوم الانطلاق':'آليا')+' · ');p.append(sm);
    if(u){const a=el('a','نُشر');a.href=u;a.target='_blank';a.rel='noopener';p.append(a)}else p.append(s.ok?'نُشر':'لم يُنشر: '+say(String(s.note||'').replace(/^\d+ /,'')));return p}):[el('p','لم يُنشر شيء بعد.')]))}
function launch(d){const L=d.launch;if(!L)return;const day=new Date(L.day+'T09:00:00Z').toLocaleDateString('ar-u-ca-gregory',{weekday:'long',day:'numeric',month:'long',year:'numeric'}),out=L.items.filter(x=>x.sent).length,bad=L.items.filter(x=>!x.sent&&(x.failed>2||x.held)).length;
  $('ls').hidden=false;$('lt').textContent='يوم '+day+' ينشر الموقع وحده '+L.items.length+' منشورا في الحسابات، كل لغة في ساعة أهلها. لا يخرج منها شيء قبل أن تضغط الزر، ويمكنك أن توقفها في أي وقت.';
  $('lm').textContent=(L.on?'المنشورات مأذون لها، وتخرج في موعدها.':'المنشورات غير مأذون لها الآن، فلن يخرج منها شيء.')+(out?' نُشر منها '+out+'.':'')+(bad?' لم يُنشر منها '+bad+'.':'')+(L.on&&d.paused?' لكن النشر الآلي كله موقوف من الزر الذي في الأعلى.':'');
  const g=$('lg');g.className=L.on?'':'y';g.textContent=L.on?'أوقف منشورات يوم الانطلاق':'ائذن لمنشورات يوم الانطلاق أن تخرج في موعدها';g.dataset.sure='';
  g.onclick=async()=>{if(!L.on&&g.dataset.sure!=='1'){g.dataset.sure='1';g.textContent='اضغط مرة ثانية للتأكيد';return}g.disabled=true;await pact({posts:L.on?'nolaunch':'launch'},'');g.disabled=false};
  const riyadh=t=>new Date(t).toLocaleString('ar-u-ca-gregory',{timeZone:'Asia/Riyadh',weekday:'long',hour:'numeric',minute:'2-digit'}),names=new Intl.DisplayNames(['ar'],{type:'language'});
  $('ll').replaceChildren(...L.items.map(x=>{const a=el('article'),h=el('p'),t=el('p',x.text);h.append(el('strong',NET[x.ch]),' · '+riyadh(x.at)+' · '+x.l.map(l=>names.of(l==='no'?'nb':l)).join('، '));t.dir='auto';t.className='mean';
    a.append(h,el('small',x.sent?'نُشر':x.failed>2?'لم يُنشر بعد ثلاث محاولات':x.held?'بدأ إرساله ولم يصل جواب واضح، فلا يُعاد وحده. انظر في الحساب: هل خرج؟':x.failed?'رُفض، ويُعاد في الدقائق التالية':'ينتظر ساعته'),t);
    if(x.pictures.length){const w=el('p');x.pictures.forEach((p,i)=>{const k=el('a',x.pictures.length>1?'الصورة '+(i+1):'الصورة التي تُنشر معه');k.href=p;k.target='_blank';k.rel='noopener';w.append(k,' ')});a.append(w)}
    return a}))}
$('k').onsubmit=e=>{e.preventDefault();key=$('key').value.trim();
  if(key.length<16){$('m').textContent='كلمة المرور أقصر من 16 حرفًا، والموقع لا يقبل أقصر من ذلك. ضع في Cloudflare كلمة من 16 حرفًا أو أكثر، ثم ادخل بها.';return}
  if(/[^\x20-\x7e]/.test(key)){$('m').textContent='في كلمة المرور حرف غير إنجليزي. استعمل الحروف الإنجليزية والأرقام والرموز فقط، في Cloudflare وهنا.';return}
  show().then(replies).then(()=>posts())};
(async()=>{if(window.claude){db=await claude.use('db').catch(()=>null);if(db)return show();$('m').textContent='تعذر الوصول إلى القصص.'}else $('k').hidden=false})();
