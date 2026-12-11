/* =====================================================================
   [COURSE]  قسم «المنهج»: تبويبات للفصول اللي مش في باقي الموقع
   [COURSE-SAFETY] فصل 1 · [COURSE-MEASURE] فصل 2 · [COURSE-SEPARATE] فصل 5 · [COURSE-TECH] تقنيات
   Content lives in js/data-course.js.
   ===================================================================== */

const courseBox=document.getElementById('courseBox');
let crs={tab:'safety',g:0,check:{}};
const L2=o=>AR?o.ar:o.en;                       // pick the visitor's language from {en, ar}
const fz=s=>s.replace(/([A-Za-z\)])(\d+)/g,'$1<sub>$2</sub>').replace(/\{([^}]*)\}/g,(m,c)=>'<sup>'+c.replace('-','−')+'</sup>'); // formulas only, no translation

function courseTabs(){
  const T=[['safety',U.en.cSafety,U.ar.cSafety],['measure',U.en.cMeasure,U.ar.cMeasure],['separate',U.en.cSeparate,U.ar.cSeparate],['tech',U.en.cTech,U.ar.cTech]];
  return `<div class="chips tabs" role="tablist">${T.map(([k,e,a])=>`<button class="chip" type="button" role="tab" data-ctab="${k}" aria-selected="${crs.tab===k}" aria-pressed="${crs.tab===k}">${AR?a:e}</button>`).join('')}</div>`;
}

/* [COURSE-SAFETY] */
function safetyHTML(){
  const li=(arr,cls)=>`<ul class="dodont ${cls}">${arr.map(o=>`<li>${fz(L2(o))}</li>`).join('')}</ul>`;
  return `<div class="two">
     <div class="panel"><h3>${u('cDo')}</h3>${li(SAFETY.doList,'do')}</div>
     <div class="panel"><h3>${u('cDont')}</h3>${li(SAFETY.dontList,'dont')}</div></div>
   <div class="panel"><h3>${u('cCheck')}</h3><p class="muted" style="margin:0">${u('cCheckP')}</p>
     <div class="checks">${SAFETY.check.map(([o,safe],i)=>{const a=crs.check[i];return `<div class="check-row${a!==undefined?(a===safe?' ok':' bad'):''}">
       <span>${fz(L2(o))}</span><div class="seg"><button type="button" data-chk="${i}:1" aria-pressed="${a===true}">${u('cSafe')}</button><button type="button" data-chk="${i}:0" aria-pressed="${a===false}">${u('cUnsafe')}</button></div></div>`}).join('')}</div>
     ${Object.keys(crs.check).length===SAFETY.check.length?`<p class="q okc">${u('scoreL')}: ${SAFETY.check.filter(([o,s],i)=>crs.check[i]===s).length} / ${SAFETY.check.length}</p>`:''}
   </div>`;
}

/* [COURSE-MEASURE]  each calculator updates its result as you type */
function measureHTML(){
  return `<div class="calcs">${CALCS.map(c=>`<div class="panel calc" data-calc="${c.id}"><h3>${L2(c.title)}</h3><p class="formula" dir="ltr">${c.formula}</p>
     ${c.inputs.map(([k,l,v])=>c.pairs?`<label class="fld"><span>${L2(l)}</span><textarea id="c-${c.id}-${k}" data-k="${k}" rows="4" dir="ltr">${v}</textarea></label>`
       :`<label class="fld"><span>${L2(l)}</span><input id="c-${c.id}-${k}" data-k="${k}" type="number" inputmode="decimal" step="any" value="${v}" dir="ltr"></label>`).join('')}
     <div class="calc-out" dir="ltr" aria-live="polite"></div></div>`).join('')}</div>
   <div class="panel"><h3>${u('cTable')}</h3><table class="dens"><tbody>${DENSITIES.map(([n,d])=>`<tr><td>${n}</td><td dir="ltr">${d.toFixed(2)} g/cm³</td></tr>`).join('')}</tbody></table></div>`;
}
function runCalc(box){
  const c=CALCS.find(x=>x.id===box.dataset.calc), v={};
  box.querySelectorAll('[data-k]').forEach(i=>v[i.dataset.k]=i.tagName==='TEXTAREA'?i.value:parseFloat(i.value));
  box.querySelector('.calc-out').innerHTML=c.run(v).map(x=>`<b>${x}</b>`).join('');
}

/* [COURSE-SEPARATE]  group I–V, each step drawn */
function separateHTML(){
  const G=SEPARATION[crs.g];
  return `<div class="chips">${SEPARATION.map((s,i)=>`<button class="chip" type="button" data-sep="${i}" aria-pressed="${i===crs.g}">${AR?'المجموعة':'Group'} ${s.g}</button>`).join('')}</div>
   <p class="muted" dir="ltr" style="margin:12px 0">${fz(G.ions)}</p>
   <ol class="flow">${G.steps.map(([d,s,v],i)=>`<li><span class="flow-n">${i+1}</span>${draw(v)}<div><b>${fz(L2(d))}</b><p>${fz(L2(s))}</p></div></li>`).join('')}</ol>`;
}

/* [COURSE-TECH]  semimicro techniques */
const techHTML=()=>`<div class="panel"><h3>${u('cExtracts')}</h3>${EXTRACTS.map(x=>`<div class="extract"><b>${L2(x.name)}</b><p class="muted">${fz(L2(x.when))}</p><p>${fz(L2(x.how))}</p></div>`).join('')}</div>
  <div class="panel"><h3>${u('cTech')}</h3><ol class="tech">${TECHNIQUES.map(o=>`<li>${fz(L2(o))}</li>`).join('')}</ol></div>`;

function courseRender(){
  const body={safety:safetyHTML,measure:measureHTML,separate:separateHTML,tech:techHTML}[crs.tab]();
  courseBox.innerHTML=courseTabs()+`<div class="course-body">${body}</div>`;
  courseBox.querySelectorAll('.calc').forEach(runCalc);
}
courseBox.addEventListener('click',e=>{
  const t=e.target.closest('[data-ctab]'), s=e.target.closest('[data-sep]'), k=e.target.closest('[data-chk]');
  if(t){crs.tab=t.dataset.ctab;courseRender()}
  if(s){crs.g=+s.dataset.sep;courseRender()}
  if(k){const [i,v]=k.dataset.chk.split(':');crs.check[i]=v==='1';document.dispatchEvent(new Event(crs.check[i]===SAFETY.check[i][1]?'salt:right':'salt:wrong'));courseRender()}
});
courseBox.addEventListener('input',e=>{const b=e.target.closest('.calc');if(b)runCalc(b)});
