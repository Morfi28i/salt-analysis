/* =====================================================================
   [EXTRAS]  حاجات بتخدم الموقع كله:
   [X-NORM] بحث عربي ذكي · [X-TOAST] رسالة صغيرة · [X-SHEET] نافذة
   [X-SOUND] أصوات واهتزاز · [X-SHARE] لينك ومشاركة · [X-SPEAK] استماع
   [X-REPORT] لقيت غلطة · [X-PAUSE] توفير البطارية · [X-SAVE] حفظ التقدم
   [X-SETTINGS] الإعدادات · [X-KEYS] اختصارات الكيبورد · [X-QR] كود QR
   [X-NEW] إيه الجديد · [X-TOUR] الجولة التعريفية · [X-PWA] التطبيق أوفلاين
   ===================================================================== */

const SITE_URL='https://morfi28i.github.io/salt-analysis/';
const APP_VERSION='2.0';
const DEV_WHATSAPP='201127402410';
const $=s=>document.querySelector(s);
const xstore={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};

/* [X-NORM]  أ/إ/آ = ا، ة = ه، ى = ي، بدون تشكيل — so students find words however they type them */
const norm=s=>s.toLowerCase().replace(/[ً-ْـ]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');

/* [X-TOAST] */
function toast(msg){
  let t=$('#toast'); if(!t){t=document.createElement('div');t.id='toast';t.className='toast';t.setAttribute('role','status');document.body.appendChild(t)}
  t.textContent=msg; t.classList.add('show'); clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove('show'),2200);
}

/* [X-SHEET]  one reusable pop-up window (settings, QR, what's new, tour, shortcuts) */
function openSheet(html,cls=''){
  closeSheet();
  const w=document.createElement('div'); w.className='sheet-wrap'; w.id='sheet';
  w.innerHTML=`<div class="sheet ${cls}" role="dialog" aria-modal="true"><button class="icon-btn sheet-x" type="button" data-close aria-label="${u('close')}">✕</button>${html}</div>`;
  document.body.appendChild(w); requestAnimationFrame(()=>w.classList.add('open'));
  w._back=document.activeElement; (w.querySelector('[data-focus]')||w.querySelector('button'))?.focus();
  return w;
}
function closeSheet(){const w=$('#sheet');if(!w)return;w._back?.focus?.();w.remove()}
document.addEventListener('click',e=>{if(e.target.closest('[data-close]')||e.target.id==='sheet')closeSheet()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});

/* [X-SOUND]  tiny synthesized sounds, no audio files. Other files send: document.dispatchEvent(new Event('salt:pour'|'salt:right'|'salt:wrong')) */
let soundOn=xstore.get('salt-sound')==='on', actx=null;
function beep(type){
  if(!soundOn) return;
  try{
    actx=actx||new (window.AudioContext||window.webkitAudioContext)();
    const t=actx.currentTime, g=actx.createGain(); g.connect(actx.destination);
    if(type==='pour'){ // short filtered noise like liquid
      const len=actx.sampleRate*.35, buf=actx.createBuffer(1,len,actx.sampleRate), d=buf.getChannelData(0);
      for(let i=0;i<len;i++) d[i]=(Math.random()*2-1)*(1-i/len);
      const src=actx.createBufferSource(), f=actx.createBiquadFilter(); f.type='bandpass'; f.frequency.value=900;
      src.buffer=buf; src.connect(f); f.connect(g); g.gain.setValueAtTime(.25,t); src.start(t);
    } else {
      const o=actx.createOscillator(); o.connect(g);
      o.type=type==='right'?'sine':'square'; o.frequency.setValueAtTime(type==='right'?880:150,t);
      if(type==='right') o.frequency.setValueAtTime(1320,t+.09);
      g.gain.setValueAtTime(.18,t); g.gain.exponentialRampToValueAtTime(.001,t+.25); o.start(t); o.stop(t+.26);
    }
  }catch(e){}
}
['pour','right','wrong'].forEach(k=>document.addEventListener('salt:'+k,()=>{beep(k);if(navigator.vibrate&&soundOn)navigator.vibrate(k==='wrong'?[40,40,40]:k==='right'?30:10)}));

/* [X-SHARE]  every card has its own link (#b2-0). Opening the link jumps to the card. */
function cardLink(id){return (location.protocol==='file:'?SITE_URL:location.origin+location.pathname)+'#'+id}
async function shareLink(url,title){
  try{ if(navigator.share){await navigator.share({title,url});return} }catch(e){if(e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(url);toast(u('copied'))}catch(e){prompt('',url)}
}
function openFromHash(){const id=decodeURIComponent(location.hash.slice(1));if(/^[ab]\d-\d+$/.test(id)) setTimeout(()=>openTest(id),300)}
addEventListener('hashchange',openFromHash);

/* [X-SPEAK]  read a card aloud with the phone's own voice */
function speak(text){
  if(!('speechSynthesis' in window)){toast(u('noVoice'));return}
  if(speechSynthesis.speaking){speechSynthesis.cancel();return}
  const s=new SpeechSynthesisUtterance(text); s.lang=AR?'ar-EG':'en-GB'; s.rate=.95;
  const v=speechSynthesis.getVoices().find(v=>v.lang.startsWith(AR?'ar':'en')); if(v) s.voice=v;
  speechSynthesis.speak(s);
}

/* [X-REPORT]  "found a mistake?" opens WhatsApp with the radical already written */
document.addEventListener('click',e=>{
  const sp=e.target.closest('[data-speak]'), sh=e.target.closest('[data-share]'), rp=e.target.closest('[data-report]');
  if(sp){const c=sp.closest('.card');speak(c.innerText.replace(/\n+/g,'. ').replace(new RegExp(`${u('listen')}|${u('share')}|${u('report')}`,'g'),''))}
  if(sh){const c=sh.closest('.card');shareLink(cardLink(sh.dataset.share||c.id),c.querySelector('.ion').innerText)}
  if(rp){const msg=u('reportMsg').replace('{x}',rp.dataset.report.replace(/[{}]/g,''));window.open(`https://wa.me/${DEV_WHATSAPP}?text=${encodeURIComponent(msg)}`,'_blank','noopener')}
});

/* [X-PAUSE]  animations that are off screen stop moving (saves battery on phones) */
const pauseIO=window.IntersectionObserver?new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('idle',!e.isIntersecting)),{rootMargin:'100px'}):null;
function armPause(){if(!pauseIO)return;document.querySelectorAll('svg.rx:not(.pz)').forEach(t=>{t.classList.add('pz');pauseIO.observe(t)})}
new MutationObserver(armPause).observe(document.body,{childList:true,subtree:true});

/* [X-SAVE]  scores and where you were stay after closing the page */
function saveState(){
  try{xstore.set('salt-state',JSON.stringify({tv:{s:tv.s,g:tv.g},labS:lab.s,labScore:lab.score,quiz:{score:quiz.score,n:quiz.n},study:typeof studySave==='function'?studySave():null}))}catch(e){}
}
function loadState(){
  try{const st=JSON.parse(xstore.get('salt-state')||'null'); if(!st) return;
    if(st.tv&&groupById(st.tv.g)) Object.assign(tv,st.tv);
    if(st.labS) lab.s=st.labS; lab.score=st.labScore||0;
    if(st.quiz) Object.assign(quiz,st.quiz);
    if(st.study&&typeof studyLoad==='function') studyLoad(st.study);
  }catch(e){}
}
addEventListener('pagehide',saveState); document.addEventListener('visibilitychange',()=>{if(document.hidden)saveState()});

/* [X-SETTINGS]  text size, sounds, tour, shortcuts, share, install */
let zoom=+(xstore.get('salt-zoom')||1);
const applyZoom=()=>{document.body.style.zoom=zoom===1?'':zoom};
let installEvt=null; addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvt=e});
function openSettings(){
  const sizes=[[.9,u('small')],[1,u('normal')],[1.15,u('large')]];
  openSheet(`<h3>${u('settings')}</h3>
   <div class="set-row"><span>${u('textSize')}</span><div class="seg">${sizes.map(([z,l])=>`<button type="button" data-zoom="${z}" aria-pressed="${zoom===z}">${l}</button>`).join('')}</div></div>
   <div class="set-row"><span>${u('sound')}</span><div class="seg"><button type="button" data-sound="on" aria-pressed="${soundOn}">${u('on')}</button><button type="button" data-sound="off" aria-pressed="${!soundOn}">${u('off')}</button></div></div>
   <div class="set-list">
     <button class="btn" type="button" data-act="tour">${u('tourAgain')}</button>
     <button class="btn" type="button" data-act="keys">${u('keys')}</button>
     <button class="btn" type="button" data-act="qr">${u('shareSite')}</button>
     ${installEvt?`<button class="btn pri" type="button" data-act="install">${u('install')}</button>`:''}
   </div>`);
}
document.addEventListener('click',e=>{
  const z=e.target.closest('[data-zoom]'), so=e.target.closest('[data-sound]'), a=e.target.closest('[data-act]');
  if(z){zoom=+z.dataset.zoom;xstore.set('salt-zoom',zoom);applyZoom();openSettings()}
  if(so){soundOn=so.dataset.sound==='on';xstore.set('salt-sound',soundOn?'on':'off');openSettings();beep('right')}
  if(!a) return;
  const act=a.dataset.act;
  if(act==='settings') openSettings();
  if(act==='tour') startTour(0);
  if(act==='keys') openKeys();
  if(act==='qr') openQR();
  if(act==='install'&&installEvt){installEvt.prompt();installEvt=null;closeSheet()}
});

/* [X-KEYS]  keyboard shortcuts (computer) */
const KEYS=[['/','search','#q'],['m','kMap','#map'],['l','kLab','#lab'],['t','kTests','#tests'],['s','kStudy','#study'],['c','kCourse','#course'],['d','kDev','#dev'],['g','kLang',null],['b','kTheme',null],['?','keys',null]];
function openKeys(){openSheet(`<h3>${u('keys')}</h3><dl class="keys">${KEYS.map(([k,l])=>`<div><dt><kbd>${k}</kbd></dt><dd>${u(l)}</dd></div>`).join('')}</dl>`)}
document.addEventListener('keydown',e=>{
  if(e.metaKey||e.ctrlKey||e.altKey||e.target.closest?.('input,textarea,select,[contenteditable]')) return;
  const k=KEYS.find(([key])=>key===e.key); if(!k) return;
  e.preventDefault();
  if(k[0]==='/'){document.getElementById('tests').scrollIntoView({behavior:'smooth'});setTimeout(()=>$('#q')?.focus(),400);return}
  if(k[0]==='g') return $('#lang').click();
  if(k[0]==='b') return $('#theme').click();
  if(k[0]==='?') return openKeys();
  document.querySelector(k[2])?.scrollIntoView({behavior:'smooth'});
});

/* [X-QR]  QR code of the live site, for posters and the batch groups */
function openQR(){
  openSheet(`<h3>${u('shareSite')}</h3><div class="qr" id="qrBox" aria-label="QR"></div><p class="muted" style="text-align:center">${u('scanQR')}</p>
    <p class="qr-url" dir="ltr">${SITE_URL}</p><div class="row" style="justify-content:center"><button class="btn pri" type="button" data-act="copysite">${u('share')}</button></div>`,'qr-sheet');
  const draw=()=>{const q=qrcode(0,'M');q.addData(SITE_URL);q.make();$('#qrBox').innerHTML=q.createSvgTag({cellSize:6,margin:2,scalable:true})};
  if(window.qrcode) draw();
  else{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js';s.onload=draw;s.onerror=()=>{$('#qrBox').textContent=SITE_URL};document.head.appendChild(s)}
}
document.addEventListener('click',e=>{if(e.target.closest('[data-act="copysite"]'))shareLink(SITE_URL,document.title)});

/* [X-NEW]  "what's new" — edit NEWS in js/text.js and bump APP_VERSION above */
function openNews(){openSheet(`<h3>${u('newTitle')} · ${APP_VERSION}</h3><ul class="news">${u('news').map(n=>`<li>${n}</li>`).join('')}</ul><div class="row"><button class="btn pri" type="button" data-close data-focus>${u('done')}</button></div>`)}

/* [X-TOUR]  4 short steps for first-time visitors */
function startTour(i){
  const steps=u('tour'); if(i>=steps.length){closeSheet();xstore.set('salt-toured','1');return}
  const [target,title,body]=steps[i];
  document.querySelector(target)?.scrollIntoView({behavior:'smooth',block:'start'});
  openSheet(`<div class="lbl">${i+1} / ${steps.length}</div><h3>${title}</h3><p>${body}</p>
    <div class="row"><button class="btn pri" type="button" data-tour="${i+1}" data-focus>${i+1<steps.length?u('tnext'):u('done')}</button><button class="btn ghost" type="button" data-tour="${steps.length}">${u('skip')}</button></div>`,'tour-sheet');
}
document.addEventListener('click',e=>{const t=e.target.closest('[data-tour]');if(t)startTour(+t.dataset.tour)});
function firstVisit(){
  if(new URLSearchParams(location.search).has('preview')||location.hash) return; // tools/devices.html, or opened from a shared card link
  if(!xstore.get('salt-toured')){setTimeout(()=>startTour(0),900);xstore.set('salt-seen',APP_VERSION);return}
  if(xstore.get('salt-seen')!==APP_VERSION){setTimeout(openNews,900);xstore.set('salt-seen',APP_VERSION)}
}

/* [X-PWA]  works offline + can be installed. Off on localhost so edits show at once (add ?sw=1 to test it). */
if('serviceWorker' in navigator&&(location.hostname!=='localhost'||new URLSearchParams(location.search).has('sw'))){
  addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
}

/* [X-START]  called by js/app.js once everything is drawn */
function extrasStart(){applyZoom();openFromHash();firstVisit()}
