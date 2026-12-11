/* =====================================================================
   [APP]  تشغيل الموقع: اللغة، الوضع الفاتح/الغامق، الذكر، والحركة مع النزول
   Loaded last. renderAll() redraws every section (used when the language changes).
   ===================================================================== */

const root=document.documentElement;
const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};

/* [APP-HERO]  numbers + the rack of tubes at the top */
function heroRender(){
  const radicals=[...ACID,...BASE].reduce((n,g)=>n+g.mem.length,0);
  const tests=[...ACID,...BASE].reduce((n,g)=>n+(g.ions||[]).reduce((m,i)=>m+i.tests.length,0),0);
  const colours=new Set([...ACID,...BASE].flatMap(g=>(g.ions||[]).flatMap(i=>i.tests.map(t=>dotKey(t[2])).filter(k=>k&&k!=='CL')))).size;
  const ic=[draw(P('Y')),BOTTLE,'<svg viewBox="0 0 24 24"><circle cx="8" cy="9" r="4" fill="#ffcf1a"/><circle cx="16" cy="9" r="4" fill="#22b34a"/><circle cx="12" cy="16" r="4" fill="#e8302a"/></svg>'];
  document.getElementById('stats').innerHTML=[[radicals,'statR'],[tests,'statT'],[colours,'statC']]
    .map(([n,k],i)=>`<div class="stat"><span class="sec-ic" style="margin:0;width:44px;height:44px" aria-hidden="true">${ic[i]}</span><div><b>${n}</b><span>${u(k)}</span></div></div>`).join('');
  document.getElementById('rack').innerHTML=[P('Y'),G('BR'),S('BL'),R('BR'),P('LB'),F('AG'),P('K'),P('RBr')].map(draw).join('');
}

/* [APP-LANG]  عربي / English — every element with data-ar swaps its text */
const langBtn=document.getElementById('lang');
document.querySelectorAll('[data-ar]').forEach(el=>el.dataset.en=el.innerHTML);
function renderAll(){
  root.lang=AR?'ar':'en'; root.dir=AR?'rtl':'ltr';
  document.title=AR?'التحليل الكيفي للأملاح':'Salt Analysis Bench';
  document.querySelectorAll('[data-ar]').forEach(el=>el.innerHTML=AR?el.dataset.ar:el.dataset.en);
  langBtn.textContent=u('btn'); langBtn.lang=AR?'en':'ar'; langBtn.setAttribute('aria-label',u('langLabel'));
  heroRender(); mapRender(); labRender(); testsRender(); studyRender(); courseRender();
  syncTheme();
  document.querySelectorAll('.yr').forEach(e=>e.textContent=new Date().getFullYear());
  armTubes(); armReveal(); spy();
  document.querySelectorAll('[data-ar-label]').forEach(el=>{el.dataset.enLabel=el.dataset.enLabel||el.getAttribute('aria-label');el.setAttribute('aria-label',AR?el.dataset.arLabel:el.dataset.enLabel)});
  root.removeAttribute('data-wait'); // see [EARLY] in index.html
}
langBtn.addEventListener('click',()=>{AR=!AR;store.set('salt-lang',AR?'ar':'en');renderAll()});

/* [APP-THEME]  dark / light — follows the device until the visitor picks one */
const themeBtn=document.getElementById('theme'), mq=matchMedia('(prefers-color-scheme: dark)');
const isDark=()=>root.dataset.theme?root.dataset.theme==='dark':mq.matches;
function syncTheme(){root.classList.toggle('is-dark',isDark());themeBtn.setAttribute('aria-label',u(isDark()?'light':'dark'))}
{const t=store.get('salt-theme');if(t==='dark'||t==='light')root.dataset.theme=t}
mq.addEventListener&&mq.addEventListener('change',syncTheme);
themeBtn.addEventListener('click',()=>{root.dataset.theme=isDark()?'light':'dark';store.set('salt-theme',root.dataset.theme);syncTheme()});

/* [APP-DHIKR]  a new dhikr every 9 seconds (list in js/text.js → [TEXT-DHIKR]) */
const dhikrEl=document.getElementById('dhikr');
let dIdx=Math.floor(Math.random()*ADHKAR.length);
dhikrEl.textContent=ADHKAR[dIdx];
setInterval(()=>{
  dhikrEl.classList.add('fade');
  setTimeout(()=>{dIdx=(dIdx+1+Math.floor(Math.random()*(ADHKAR.length-1)))%ADHKAR.length;dhikrEl.textContent=ADHKAR[dIdx];dhikrEl.classList.remove('fade')},400);
},9000);

/* [APP-TOPBAR]  keep sticky parts below the header; hide the phone nav row while scrolling down */
const topbar=document.getElementById('topbar');
const setTopH=()=>root.style.setProperty('--topH',topbar.offsetHeight+'px');
if(window.ResizeObserver) new ResizeObserver(setTopH).observe(topbar); else addEventListener('resize',setTopH);
setTopH();
let lastY=scrollY;
addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-lastY)<8)return;topbar.classList.toggle('nav-up',y>lastY&&y>120);lastY=y},{passive:true});

/* [APP-NAV]  progress bar + highlight the link of the section on screen */
const progEl=document.getElementById('progress'), navLinks=[...document.querySelectorAll('.links a')];
function spy(){
  const h=root.scrollHeight-innerHeight; progEl.style.width=(h>0?Math.min(100,scrollY/h*100):0)+'%';
  const y=(parseFloat(getComputedStyle(root).getPropertyValue('--topH'))||64)+80; let cur=null;
  navLinks.forEach(a=>{const t=document.querySelector(a.getAttribute('href'));if(t&&t.getBoundingClientRect().top<=y)cur=a});
  navLinks.forEach(a=>a.classList.toggle('on',a===cur));
}
addEventListener('scroll',spy,{passive:true}); addEventListener('resize',spy);

/* [APP-TUBES]  each tube plays its reaction when it comes into view; tap to replay */
const tubeIO=window.IntersectionObserver?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('play');tubeIO.unobserve(e.target)}}),{threshold:.45}):null;
function armTubes(){document.querySelectorAll('svg.rx:not(.armed)').forEach(t=>{t.classList.add('armed');tubeIO?tubeIO.observe(t):t.classList.add('play')})}
new MutationObserver(armTubes).observe(document.body,{childList:true,subtree:true});
document.addEventListener('click',e=>{const t=e.target.closest('svg.rx');if(!t||e.target.closest('button,a'))return;t.classList.remove('play');void t.getBoundingClientRect();t.classList.add('play')});

/* [APP-REVEAL]  sections slide up as you scroll to them; the map draws its lines */
const RV_SEL='.hero>*,.stat,.sec-h,.mm,.panel,.card,.dev-card,.idea,.site-foot .wrap>*';
const rvIO=window.IntersectionObserver?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rvIO.unobserve(e.target)}}),{threshold:.08,rootMargin:'0px 0px -5% 0px'}):null;
function armReveal(){
  if(!rvIO) return;
  root.classList.add('rv-on');
  const seen=new Map();
  [...document.querySelectorAll(RV_SEL)].filter(el=>!el.classList.contains('rv')&&!el.closest('#labBox,#studyBox,#courseBox,#tList')).forEach(el=>{
    const p=el.parentElement,i=seen.get(p)||0;seen.set(p,i+1);el.style.transitionDelay=(i%4)*80+'ms';el.classList.add('rv');rvIO.observe(el)});
}
const mmIO=window.IntersectionObserver?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){mmBox.classList.add('play');mmIO.disconnect()}}),{threshold:.2}):null;
if(mmIO) mmIO.observe(mmBox);

/* [APP-START] */
AR=store.get('salt-lang')==='ar';
loadState();      // js/extras.js → [X-SAVE]
renderAll();
extrasStart();    // js/extras.js → [X-START]
