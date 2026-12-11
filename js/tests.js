/* =====================================================================
   [TESTS]  دليل الكشوف: تبويب حامضي/قاعدي → مجموعة → كروت الشقوق
   One group shows at a time (simple on phones). Search and the colour
   filter look through every group.
   ===================================================================== */

const tBar=document.getElementById('tBar'), tList=document.getElementById('tList');
let tv={s:'acid',g:'a1',q:'',col:null}; // scheme, group id, search text, colour key
const schemeOf=s=>s==='acid'?ACID:BASE;
const groupById=id=>[...ACID,...BASE].find(g=>g.id===id);

/* [TESTS-GROUP]  one group: header, why it works, tube rack, cards */
function groupHTML(g){
  let h=`<div class="t-head"><h3>${fx(g.gp)}</h3><span class="rg">${fx(g.rg)}</span><span class="neg">${fx(g.neg)}</span>${g.note?`<span class="note">${tr(g.note)}</span>`:''}</div>`;
  if(g.why) h+=`<p class="why"><b>${u('why')}</b> ${fx(g.why)}</p>`;
  if(g.ions){
    h+=`<div class="grack">${g.ions.map((ion,i)=>`<button class="gt" type="button" data-go="${g.id}-${i}">${draw(ion.obs[0])}<b dir="ltr">${fx(ion.ion)}</b></button>`).join('')}</div>`;
    h+=`<div class="grid">${g.ions.map((ion,i)=>card(ion,g.id+'-'+i,g)).join('')}</div>`;
  } else {
    h+=`<div class="end">${g.mem.map(m=>`<span dir="ltr">${fx(m)}</span>`).join('')}</div>`;
  }
  return h;
}

/* [TESTS-SEARCH]  every card from every group that matches the text or colour */
function matchesHTML(){
  const q=norm(tv.q), out=[];
  [...ACID,...BASE].forEach(g=>(g.ions||[]).forEach((ion,i)=>{
    const htm=card(ion,g.id+'-'+i,g,`${u(g.id[0]==='a'?'acid':'base')} · ${fx(g.gp)}`);
    const tmp=document.createElement('div'); tmp.innerHTML=htm;
    const textOk=!q||norm(tmp.textContent).includes(q);
    const colOk=!tv.col||ion.tests.some(t=>dotKey(t[2])===tv.col);
    if(textOk&&colOk) out.push(htm);
  }));
  return out.length?`<div class="grid">${out.join('')}</div>`:`<p class="empty">${u('noMatch')}</p>`;
}

/* [TESTS-BAR]  the sticky bar: search, Acidic|Basic, groups, colours */
function testsBar(){
  const counts={};
  [...ACID,...BASE].forEach(g=>(g.ions||[]).forEach(i=>i.tests.forEach(t=>{const k=dotKey(t[2]);if(k&&k!=='CL')counts[k]=(counts[k]||0)+1})));
  tBar.innerHTML=`
   <div class="t-row">
     <label class="search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="m20 20-4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
       <input id="q" type="search" autocomplete="off" aria-label="${u('search')}" placeholder="${AR?'ابحث: Fe3+، KI، حلقة بنية…':'Search: Fe3+, KI, brown ring…'}" value="${tv.q.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')}"></label>
     <div class="seg" role="group"><button type="button" data-s="acid" aria-pressed="${tv.s==='acid'}">${u('acid')}</button><button type="button" data-s="base" aria-pressed="${tv.s==='base'}">${u('base')}</button></div>
   </div>
   <div class="chips" role="group">${schemeOf(tv.s).map(g=>`<button class="chip" type="button" data-g="${g.id}" aria-pressed="${!tv.q&&!tv.col&&tv.g===g.id}">${fx(g.gp)}</button>`).join('')}</div>
   <details class="t-colours"${tv.col?' open':''}><summary>${u('colours')}${tv.col?` · ${colourName(tv.col)}`:''} ▾</summary>
     <div class="chips"><button class="chip" type="button" data-col="" aria-pressed="${!tv.col}">${u('allColours')}</button>${Object.keys(C).filter(k=>counts[k]).map(k=>
       `<button class="chip" type="button" data-col="${k}" aria-pressed="${tv.col===k}"><i class="sw" style="background:${C[k][0]}"></i>${colourName(k)} <small class="muted">${counts[k]}</small></button>`).join('')}</div>
   </details>`;
}

function testsRender(){testsBar();testsList()}
function testsList(){
  const filtering=tv.q||tv.col;
  tList.classList.toggle('dimming',!!tv.col);
  tList.innerHTML=filtering?matchesHTML():groupHTML(groupById(tv.g));
  if(tv.col) tList.querySelectorAll('.tests li').forEach(li=>li.classList.toggle('on',li.dataset.c===tv.col));
  tBar.querySelectorAll('[data-g]').forEach(b=>b.setAttribute('aria-pressed',!filtering&&tv.g===b.dataset.g));
}

/* [TESTS-OPEN]  open one card from anywhere (map, rack): openTest('b2-0') */
function openTest(id){
  const gid=id.split('-')[0];
  Object.assign(tv,{s:gid[0]==='a'?'acid':'base',g:gid,q:'',col:null});
  testsRender();
  const el=document.getElementById(id)||document.getElementById('tests');
  el.scrollIntoView({behavior:'smooth',block:'start'});
  if(el.classList.contains('card')){el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash')}
}

tBar.addEventListener('click',e=>{
  const s=e.target.closest('[data-s]'), g=e.target.closest('[data-g]'), c=e.target.closest('[data-col]');
  if(s){tv.s=s.dataset.s;tv.g=schemeOf(tv.s)[0].id;tv.q='';tv.col=null;testsRender()}
  else if(g){tv.g=g.dataset.g;tv.q='';tv.col=null;testsRender()}
  else if(c){tv.col=c.dataset.col||null;testsRender()}
});
tBar.addEventListener('input',e=>{if(e.target.id==='q'){tv.q=e.target.value.trim();testsList()}});
document.addEventListener('click',e=>{const go=e.target.closest('[data-go]');if(go) openTest(go.dataset.go)});
