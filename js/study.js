/* =====================================================================
   [STUDY]  قسم «المذاكرة» — كل أدوات المذاكرة في تبويبات:
   [ST-EXAM] امتحان عملي · [ST-QUIZ] كويز (5 أنواع) · [ST-FLASH] كروت مراجعة
   [ST-MISTAKES] كراسة الأخطاء · [ST-PAIRS] الشقوق اللي بتتلخبط · [ST-PROGRESS] تقدمي
   [ST-TODAY] سؤال اليوم · [ST-SHEET] ملخص ليلة الامتحان · [ST-GLOSSARY] القاموس
   [ST-SAVE] what is saved in the browser (js/extras.js calls studySave / studyLoad)
   ===================================================================== */

const studyBox=document.getElementById('studyBox'), studyScore=document.getElementById('studyScore');
let st={tab:'quiz'};
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const allGroups=()=>[...ACID,...BASE];

/* [ST-POOL]  every confirmatory test becomes a possible question */
const pool=[], ionBy={}, ionGroup={};
[['acid',ACID],['base',BASE]].forEach(([s,gs])=>gs.forEach(g=>(g.ions||[]).forEach(ion=>{ionBy[ion.ion]=ion;ionGroup[ion.ion]=g;ion.tests.forEach(t=>pool.push({s,g,ion,t}))})));

/* [ST-SAVE]  progress per radical, mistakes, flashcard boxes, daily question, exams */
let prog={ions:{},mistakes:[],flash:{},daily:{},exams:[],best:0,streak:0,bestStreak:0};
function studySave(){return prog}
function studyLoad(p){if(p&&typeof p==='object') prog=Object.assign(prog,p)}
function record(ionKey,ok){const r=prog.ions[ionKey]||(prog.ions[ionKey]={ok:0,n:0});r.n++;if(ok)r.ok++}

/* ---------------------------------------------------------------------
   [ST-QUIZ]  modes: result (which radical?), reverse (which result?), group, book, timed
   --------------------------------------------------------------------- */
let quiz={mode:'result',scope:'all',i:null,q:null,opts:[],pick:null,score:0,n:0,timer:0,end:0,tScore:0};
function poolScoped(){return pool.filter(p=>quiz.scope==='all'||p.s===quiz.scope)}
function newQ(forced,noRender){
  const m=quiz.mode==='timed'?'result':quiz.mode;
  let q;
  if(m==='book'){const i=Math.floor(Math.random()*BOOKQ.length);q={kind:'book',i,opts:shuffle([0,1,2,3])}}
  else if(m==='group'){const p=forced||poolScoped()[Math.floor(Math.random()*poolScoped().length)];
    const gs=(p.s==='acid'?ACID:BASE).map(g=>g.gp);q={kind:'group',p,opts:shuffle([p.g.gp,...shuffle(gs.filter(x=>x!==p.g.gp)).slice(0,3)])}}
  else if(m==='reverse'){const P=poolScoped(),p=forced||P[Math.floor(Math.random()*P.length)];
    const others=shuffle([...new Map(P.filter(x=>x.t[1]!==p.t[1]).map(x=>[x.t[1],x])).values()]).slice(0,3);q={kind:'reverse',p,opts:shuffle([p,...others])}}
  else{const P=poolScoped(),p=forced||P[Math.floor(Math.random()*P.length)],same=t=>t[0]===p.t[0]&&t[1]===p.t[1];
    const others=shuffle([...new Set(pool.filter(x=>x.s===p.s&&x.ion!==p.ion&&!x.ion.tests.some(same)).map(x=>x.ion.ion))]).slice(0,3);
    q={kind:'result',p,opts:shuffle([p.ion.ion,...others])}}
  quiz.q=q;quiz.pick=null;if(!noRender)studyRender();
}
function quizCorrect(q){return q.kind==='book'?BOOKQ[q.i][2]:q.kind==='group'?q.p.g.gp:q.kind==='reverse'?q.p:q.p.ion.ion}
function quizAnswer(pick){
  const q=quiz.q; if(quiz.pick!==null) return;
  quiz.pick=pick; const ok=pick===quizCorrect(q);
  quiz.n++; if(ok) quiz.score++;
  if(q.p){record(q.p.ion.ion,ok);if(!ok) prog.mistakes.unshift({k:q.kind,i:pool.indexOf(q.p),pick:String(pick&&pick.t?pick.t[1]:pick),t:Date.now()});prog.mistakes=prog.mistakes.slice(0,60)}
  prog.streak=ok?prog.streak+1:0; prog.bestStreak=Math.max(prog.bestStreak,prog.streak);
  if(quiz.mode==='timed'&&ok) quiz.tScore++;
  document.dispatchEvent(new Event(ok?'salt:right':'salt:wrong'));
  if(quiz.mode==='timed'){setTimeout(()=>newQ(),ok?350:900)}
  studyRender();
}
function quizHTML(){
  const modes=[['result','qmResult'],['reverse','qmReverse'],['group','qmGroup'],['book','qmBook'],['timed','qmTimed']];
  let h=`<div class="row">${modes.map(([k,l])=>`<button class="chip" type="button" data-qmode="${k}" aria-pressed="${quiz.mode===k}">${u(l)}</button>`).join('')}</div>
   ${quiz.mode!=='book'?`<div class="seg" role="group">${[['all','all'],['acid','acid'],['base','base']].map(([k,l])=>`<button type="button" data-qscope="${k}" aria-pressed="${quiz.scope===k}">${k==='all'?u('allR'):u(l)}</button>`).join('')}</div>`:''}`;
  if(quiz.mode==='timed'){
    const left=Math.max(0,Math.ceil((quiz.end-Date.now())/1000));
    if(!quiz.end||left===0){
      h+=`<div class="timed-box"><p class="q">${quiz.end?`${u('timeUp')} ${quiz.tScore}`:u('timedIntro')}</p>${prog.best?`<p class="muted">${u('best')}: ${prog.best}</p>`:''}<button class="btn pri" type="button" data-qstart>${u('start60')}</button></div>`;
      return h;
    }
    h+=`<p class="timer" id="timer">${left}s · ${quiz.tScore}</p>`;
  }
  if(!quiz.q) newQ(null,true);
  const q=quiz.q, ok=quiz.pick!==null&&quiz.pick===quizCorrect(q), cls=x=>{let c='opt';if(quiz.pick!==null){if(x===quizCorrect(q))c+=' right';else if(x===quiz.pick)c+=' wrong'}return c};
  if(q.kind==='result'){
    h+=`<p class="q">${u('quizQ')}</p><div class="qv">${testLine(q.p.t[0],q.p.t[1],q.p.t[2])}</div><div class="opts">${q.opts.map((k,i)=>`<button class="${cls(k)}" type="button" data-qi="${i}" ${quiz.pick!==null?'disabled':''}>${draw(ionBy[k].obs[0])}<span><b class="big" dir="ltr">${fx(k)}</b><br><span class="muted">${tr(ionBy[k].name)}</span></span></button>`).join('')}</div>`;
  } else if(q.kind==='reverse'){
    const {rest}=parseRg(q.p.t[0]);
    h+=`<p class="q">${u('revQ')}</p><div class="qv eq"><b class="big" dir="ltr">${fx(q.p.ion.ion)}</b><span class="op">+</span>${rchip(rest)}<span class="op">${arrow()}</span><b>?</b></div><div class="opts">${q.opts.map((p,i)=>`<button class="${cls(p)}" type="button" data-qi="${i}" ${quiz.pick!==null?'disabled':''}>${draw(p.t[2])}<span>${fx(p.t[1])}</span></button>`).join('')}</div>`;
  } else if(q.kind==='group'){
    h+=`<p class="q">${u('grpQ')}</p><div class="qv"><b class="big" dir="ltr">${fx(q.p.ion.ion)}</b> <span class="muted">${tr(q.p.ion.name)}</span></div><div class="opts">${q.opts.map((g,i)=>`<button class="${cls(g)}" type="button" data-qi="${i}" ${quiz.pick!==null?'disabled':''}><b>${fx(g)}</b></button>`).join('')}</div>`;
  } else {
    const [qq,opts]=BOOKQ[q.i];
    h+=`<p class="q">${L2(qq)}</p><p class="muted" style="margin:0">${u('fromBook')}</p><div class="opts">${q.opts.map((oi,i)=>`<button class="${cls(oi)}" type="button" data-qi="${i}" ${quiz.pick!==null?'disabled':''}><span>${L2(opts[oi])}</span></button>`).join('')}</div>`;
  }
  if(quiz.pick!==null&&quiz.mode!=='timed'){
    const right=q.kind==='book'?L2(BOOKQ[q.i][1][BOOKQ[q.i][2]]):q.kind==='reverse'?fx(q.p.t[1]):`<bdi dir="ltr">${fx(q.kind==='group'?q.p.g.gp:q.p.ion.ion)}</bdi>`;
    h+=`<p class="q ${ok?'okc':'hitc'}">${ok?u('right'):u('wrong')+' '+right}${q.p?` · ${tr(q.p.ion.name)}، ${fx(q.p.g.gp)}`:''}</p><div class="row"><button class="btn pri" type="button" data-qnext data-focus>${u('next')}</button>${q.p?`<button class="btn ghost" type="button" data-go="${q.p.g.id}-${q.p.g.ions.indexOf(q.p.ion)}">${u('openCard')}</button>`:''}</div>`;
  }
  return h;
}

/* ---------------------------------------------------------------------
   [ST-FLASH]  flashcards with boxes 1–5: what you miss comes back more often
   --------------------------------------------------------------------- */
let fl={k:null,back:false,dir:0};
function nextFlash(){
  const keys=Object.keys(ionBy).filter(k=>ionBy[k].tests.length);
  const w=keys.map(k=>1/(prog.flash[k]||1)**1.5), sum=w.reduce((a,b)=>a+b,0); let r=Math.random()*sum, i=0;
  while(r>w[i]){r-=w[i];i++}
  fl={k:keys[i]===fl.k?keys[(i+1)%keys.length]:keys[i],back:false,dir:Math.random()<.5?0:1};
}
function flashHTML(){
  if(!fl.k) nextFlash();
  const ion=ionBy[fl.k], g=ionGroup[fl.k], t=ion.tests[0], box=prog.flash[fl.k]||1;
  const front=fl.dir===0?`<div class="flash-f">${draw(ion.obs[0])}<p>${fx(ion.obs[1])}</p><p class="muted">${fx(g.rg)}</p><b class="q">${u('flWhich')}</b></div>`
    :`<div class="flash-f"><b class="big-ion" dir="ltr">${fx(ion.ion)}</b><p>${tr(ion.name)}</p><b class="q">${u('flWhat')}</b></div>`;
  const back=`<div class="flash-b"><b class="big-ion" dir="ltr">${fx(ion.ion)}</b><p>${tr(ion.name)} · ${fx(g.gp)}</p><div class="qv">${draw(ion.obs[0])} ${fx(ion.obs[1])}</div>${t?`<div class="qv">${testLine(t[0],t[1],t[2])}</div>`:''}</div>`;
  return `<p class="muted" style="margin:0">${u('flBox')} ${box} / 5 · ${Object.values(prog.flash).filter(b=>b>=4).length} ${u('flKnown')}</p>
   <button class="flash${fl.back?' flipped':''}" type="button" data-flip aria-label="${u('flFlip')}">${fl.back?back:front}</button>
   ${fl.back?`<div class="row"><button class="btn pri" type="button" data-fl="1">${u('flKnew')}</button><button class="btn" type="button" data-fl="0">${u('flAgain')}</button></div>`:`<p class="muted" style="margin:0">${u('flTap')}</p>`}`;
}

/* [ST-MISTAKES] */
function mistakesHTML(){
  const M=prog.mistakes.filter(m=>pool[m.i]);
  if(!M.length) return `<p class="empty">${u('noMistakes')}</p>`;
  return `<div class="row"><button class="btn ghost" type="button" data-mclear>${u('clearAll')}</button></div><ul class="mist">${M.map((m,j)=>{const p=pool[m.i];
    return `<li>${draw(p.t[2])}<div><b dir="ltr">${fx(p.ion.ion)}</b> <span class="muted">${tr(p.ion.name)}</span><p>${fx(parseRg(p.t[0]).rest)} ${arrow()} ${fx(p.t[1])}</p></div><button class="btn" type="button" data-mretry="${j}">${u('retry')}</button></li>`}).join('')}</ul>`;
}

/* [ST-PAIRS]  confusing radicals side by side, then a mini quiz on just them */
let pr={i:0};
function pairsHTML(){
  const P=PAIRS[pr.i].filter(k=>ionBy[k]);
  return `<div class="chips">${PAIRS.map((p,i)=>`<button class="chip" type="button" data-pair="${i}" aria-pressed="${i===pr.i}" dir="ltr">${p.map(fx).join(' · ')}</button>`).join('')}</div>
   <div class="compare" style="--n:${P.length}">${P.map(k=>{const ion=ionBy[k],g=ionGroup[k];return `<div class="panel cmp"><b class="big-ion" dir="ltr">${fx(k)}</b><span class="muted">${tr(ion.name)} · ${fx(g.gp)}</span>
     <div class="qv">${draw(ion.obs[0])}<span>${fx(ion.obs[1])}</span></div><ul class="tests">${ion.tests.slice(0,4).map(t=>`<li>${testLine(t[0],t[1],t[2])}</li>`).join('')}</ul></div>`}).join('')}</div>
   <div class="row"><button class="btn pri" type="button" data-pquiz>${u('pairQuiz')}</button></div>`;
}

/* [ST-PROGRESS] */
function progressHTML(){
  const keys=Object.keys(ionBy), done=keys.filter(k=>prog.ions[k]&&prog.ions[k].n);
  const tot=Object.values(prog.ions).reduce((a,r)=>({ok:a.ok+r.ok,n:a.n+r.n}),{ok:0,n:0});
  const pct=k=>{const r=prog.ions[k];return r&&r.n?Math.round(r.ok/r.n*100):null};
  return `<div class="kpis">
     <div class="kpi"><b>${tot.n?Math.round(tot.ok/tot.n*100):0}%</b><span>${u('accuracy')}</span></div>
     <div class="kpi"><b>${done.length}/${keys.length}</b><span>${u('practised')}</span></div>
     <div class="kpi"><b>${lab.score}</b><span>${u('labSolved')}</span></div>
     <div class="kpi"><b>${prog.bestStreak}</b><span>${u('bestStreak')}</span></div>
     <div class="kpi"><b>${prog.exams.length?Math.max(...prog.exams.map(e=>e.s)):0}/10</b><span>${u('bestExam')}</span></div></div>
   <div class="mastery">${keys.map(k=>{const p=pct(k);return `<button class="m-cell" type="button" data-go="${ionGroup[k].id}-${ionGroup[k].ions.indexOf(ionBy[k])}" style="--p:${p??0}" title="${tr(ionBy[k].name)}"><b dir="ltr">${fx(k)}</b><small>${p===null?'—':p+'%'}</small><i></i></button>`}).join('')}</div>
   <div class="row"><button class="btn ghost" type="button" data-preset>${u('resetProg')}</button></div>`;
}

/* [ST-TODAY]  same question for everyone today (seeded by the date) */
function todayKey(){const d=new Date();return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`}
function todayHTML(){
  const k=todayKey(); let seed=[...k].reduce((a,c)=>a*31+c.charCodeAt(0)>>>0,7);
  const p=pool[seed%pool.length], same=t=>t[0]===p.t[0]&&t[1]===p.t[1];
  const opts=[p.ion.ion,...[...new Set(pool.filter(x=>x.s===p.s&&x.ion!==p.ion&&!x.ion.tests.some(same)).map(x=>x.ion.ion))].sort().filter((x,i)=>(seed>>i)&1).slice(0,3)];
  while(opts.length<4){const extra=Object.keys(ionBy).find(x=>!opts.includes(x)&&ionGroup[x].id[0]===p.g.id[0]&&!ionBy[x].tests.some(same));if(!extra)break;opts.push(extra)}
  const order=opts.map((x,i)=>[x,(seed>>(i*3))%7]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);
  const a=prog.daily[k];
  return `<p class="muted" style="margin:0">${u('todayP')} · ${u('streak')}: ${dailyStreak()}</p><p class="q">${u('quizQ')}</p><div class="qv">${testLine(p.t[0],p.t[1],p.t[2])}</div>
   <div class="opts">${order.map(x=>{let c='opt';if(a){if(x===p.ion.ion)c+=' right';else if(x===a)c+=' wrong'}return `<button class="${c}" type="button" data-today="${x}" ${a?'disabled':''}>${draw(ionBy[x].obs[0])}<span><b class="big" dir="ltr">${fx(x)}</b><br><span class="muted">${tr(ionBy[x].name)}</span></span></button>`}).join('')}</div>
   ${a?`<p class="q ${a===p.ion.ion?'okc':'hitc'}">${a===p.ion.ion?u('right'):u('wrong')+' '+fx(p.ion.ion)} · ${u('comeBack')}</p>`:''}`;
}
function dailyStreak(){let n=0;const d=new Date();for(;;){const k=`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;if(!prog.daily[k])break;n++;d.setDate(d.getDate()-1)}return n}

/* [ST-SHEET]  one-page summary for the night before the exam (prints on A4) */
function sheetHTML(){
  return `<div class="row"><button class="btn pri" type="button" data-print>${u('print')}</button></div>
   <div class="rev" id="revSheet">${[['acid',ACID],['base',BASE]].map(([s,gs])=>`<h3>${u(s==='acid'?'mmAcid':'mmBase')}</h3>
   <table class="revt"><thead><tr><th>${u('thGroup')}</th><th>${u('thRadical')}</th><th>${u('obs')}</th><th>${u('thKey')}</th></tr></thead><tbody>
   ${gs.map(g=>(g.ions||[]).map((ion,i)=>`<tr>${i===0?`<td rowspan="${g.ions.length}"><b>${fx(g.gp)}</b><br><small>${fx(parseRg(g.rg).rest)}</small></td>`:''}<td dir="ltr"><b>${fx(ion.ion)}</b></td><td>${dotOf(ion.obs[0])} ${fx(ion.obs[1])}</td><td>${ion.tests[0]?`${fx(parseRg(ion.tests[0][0]).rest)} ${arrow()} ${dotOf(ion.tests[0][2])} ${fx(ion.tests[0][1])}`:'—'}</td></tr>`).join('')).join('')}
   </tbody></table>`).join('')}</div>`;
}

/* [ST-GLOSSARY] */
let gq='';
function glossaryHTML(){
  const q=norm(gq), rows=GLOSSARY.map((r,i)=>[...r,GLOSS_AR[i]]).filter(r=>!q||norm(r.join(' ')).includes(q));
  return `<label class="search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="m20 20-4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><input id="gq" type="search" value="${gq.replace(/"/g,'&quot;')}" placeholder="${u('glossFind')}" aria-label="${u('glossFind')}"></label>
   <dl class="gloss" id="glossList">${rows.map(([en,ar,mEn,mAr])=>`<div><dt><b dir="ltr">${en}</b> · <span>${ar}</span></dt><dd>${AR?mAr:mEn}</dd></div>`).join('')||`<p class="empty">${u('noMatch')}</p>`}</dl>`;
}

/* ---------------------------------------------------------------------
   [ST-EXAM]  practical exam: find the anion, then the cation, then write the salt
   --------------------------------------------------------------------- */
let ex={phase:'intro',mins:20};
const symOf=f=>f.replace(/\{.*\}/,''), chargeOf=f=>{const m=f.match(/\{(\d*)[+-]\}/);return m?(+m[1]||1):1};
const poly=s=>/[A-Z].*[A-Z]|\d/.test(s);
function formula(cat,an){
  const qc=chargeOf(cat),qa=chargeOf(an),g=(a,b)=>b?g(b,a%b):a,l=qc*qa/g(qc,qa),nc=l/qc,na=l/qa;
  const part=(s,n)=>n===1?s:(poly(s)?`(${s})${n}`:`${s}${n}`);
  return part(symOf(cat),nc)+part(symOf(an),na);
}
function examStart(){
  const A=Object.keys(SIM.acid.ions),B=Object.keys(SIM.base.ions);
  ex={phase:'anion',mins:ex.mins,start:Date.now(),end:Date.now()+ex.mins*60000,a:A[Math.floor(Math.random()*A.length)],c:B[Math.floor(Math.random()*B.length)],logA:[],logC:[],pa:null,pc:null,pf:null};
  const right=formula(SIM.base.ions[ex.c].f,SIM.acid.ions[ex.a].f);
  const qc=chargeOf(SIM.base.ions[ex.c].f), qa=chargeOf(SIM.acid.ions[ex.a].f), cs=symOf(SIM.base.ions[ex.c].f), as=symOf(SIM.acid.ions[ex.a].f);
  const wrong=[cs+as,`${cs}${qa>1?qa:''}${poly(as)?`(${as})`:as}${qc>1?qc:''}`,`${cs}${poly(as)&&qc>1?`(${as})${qc*2}`:as+(qc*2)}`,`${cs}2${as}`,`${cs}${as}2`].filter(f=>f!==right);
  ex.fopts=shuffle([right,...shuffle([...new Set(wrong)]).slice(0,3)]); ex.right=right;
  studyRender();
}
function examFinish(){
  ex.phase='report';
  const s=(ex.pa===ex.a?4:0)+(ex.pc===ex.c?4:0)+(ex.pf===ex.right?2:0);
  ex.score=s; ex.used=Math.round((Date.now()-ex.start)/60000);
  prog.exams.unshift({s,t:Date.now()});prog.exams=prog.exams.slice(0,20);
  document.dispatchEvent(new Event(s>=6?'salt:right':'salt:wrong'));
  studyRender();
}
function inference(side,rid){ // which radicals would give the same result → what you may write as the inference
  const S=SIM[side], here=result(side,side==='acid'?ex.a:ex.c,rid);
  if(here.none||here.warn) return '−ve';
  return Object.entries(S.ions).filter(([k])=>{const r=result(side,k,rid);return !r.none&&!r.warn&&r.txt===here.txt}).map(([k,i])=>fx(i.f)).join(' / ');
}
function examPartHTML(side){
  const S=SIM[side], log=side==='acid'?ex.logA:ex.logC, key=side==='acid'?ex.a:ex.c;
  const last=log[log.length-1], lr=last&&result(side,key,last), start=side==='acid'?{t:'tube',solid:true}:N;
  const bottle=rid=>{const r=S.reag[rid];return `<button class="bottle${r.g?' gr':''}${log.includes(rid)?' used':''}" type="button" data-er="${rid}">${BOTTLE}<span>${fx(r.l)}${r.g?`<small>${fx('gp '+ROM[r.g-1])}</small>`:''}</span></button>`};
  return `<div class="exam-grid"><div class="panel stage"><div class="lbl">${u(side==='acid'?'exA':'exC')}</div><div class="tube-big">${draw(lr?lr.vis:start)}</div>
     <p class="b-res">${last?`${fx(S.reag[last].l)} ${arrow()} ${lr.warn?`<span class="warn">${u('orderWarn')}</span>`:lr.none?`<span class="muted">${fx(lr.txt)}</span>`:`<b>${fx(lr.txt)}</b>`}`:`<span class="muted">${u('intro')}</span>`}</p></div>
   <div class="panel"><h3>${u('shelf')}</h3><div class="bottles">${[...S.order,...Object.keys(S.reag).filter(r=>!S.reag[r].g)].map(bottle).join('')}</div></div></div>
   <div class="panel"><h3>${u('exPick')}</h3><div class="answers">${Object.entries(S.ions).map(([k,i])=>`<button class="ans" type="button" data-epick="${k}" aria-pressed="${(side==='acid'?ex.pa:ex.pc)===k}"><span dir="ltr">${fx(i.f)}</span></button>`).join('')}</div>
   <div class="row"><button class="btn pri" type="button" data-enext ${(side==='acid'?ex.pa:ex.pc)?'':'disabled'}>${u('tnext')}</button></div></div>`;
}
function examHTML(){
  if(ex.phase==='intro') return `<div class="panel"><h3>${u('exTitle')}</h3><p>${u('exIntro')}</p>
    <div class="set-row"><span>${u('exTime')}</span><div class="seg">${[10,20,30].map(m=>`<button type="button" data-emins="${m}" aria-pressed="${ex.mins===m}">${m} ${u('min')}</button>`).join('')}</div></div>
    <div class="row"><button class="btn pri" type="button" data-estart>${u('exStart')}</button></div>
    ${prog.exams.length?`<p class="muted">${u('lastExams')}: ${prog.exams.slice(0,5).map(e=>e.s+'/10').join(' · ')}</p>`:''}</div>`;
  const left=Math.max(0,Math.ceil((ex.end-Date.now())/1000)), clock=`<p class="timer" id="timer">${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}</p>`;
  if(ex.phase==='anion') return clock+examPartHTML('acid');
  if(ex.phase==='cation') return clock+examPartHTML('base');
  if(ex.phase==='formula') return clock+`<div class="panel"><h3>${u('exFormula')}</h3><p class="muted">${u('exFormulaP')}</p>
    <div class="answers">${ex.fopts.map(f=>`<button class="ans" type="button" data-eform="${f}" aria-pressed="${ex.pf===f}"><span dir="ltr">${fz(f)}</span></button>`).join('')}</div>
    <div class="row"><button class="btn pri" type="button" data-efinish ${ex.pf?'':'disabled'}>${u('exSubmit')}</button></div></div>`;
  // report: the lab sheet the way it is written in the practical exam
  const row=(side,rid)=>{const S=SIM[side],r=result(side,side==='acid'?ex.a:ex.c,rid);return `<tr><td>${fx(S.reag[rid].l)}</td><td>${r.warn?'—':fx(r.txt)}</td><td dir="ltr">${inference(side,rid)}</td></tr>`};
  const A=SIM.acid.ions[ex.a],B=SIM.base.ions[ex.c];
  return `<div class="panel" id="examReport"><h3>${u('exResult')}: ${ex.score} / 10</h3>
   <div class="kpis"><div class="kpi"><b class="${ex.pa===ex.a?'okc':'hitc'}" dir="ltr">${fx(A.f)}</b><span>${u('exA')}</span></div><div class="kpi"><b class="${ex.pc===ex.c?'okc':'hitc'}" dir="ltr">${fx(B.f)}</b><span>${u('exC')}</span></div>
     <div class="kpi"><b class="${ex.pf===ex.right?'okc':'hitc'}" dir="ltr">${fz(ex.right)}</b><span>${u('exFormula')}</span></div><div class="kpi"><b>${ex.used} ${u('min')}</b><span>${u('exUsed')}</span></div></div>
   <table class="revt"><thead><tr><th>${u('thExp')}</th><th>${u('thObs')}</th><th>${u('thInf')}</th></tr></thead><tbody>${ex.logA.map(r=>row('acid',r)).join('')}${ex.logC.map(r=>row('base',r)).join('')}</tbody></table>
   <div class="row"><button class="btn pri" type="button" data-estart>${u('exAgain')}</button><button class="btn" type="button" data-print>${u('print')}</button></div></div>`;
}
setInterval(()=>{ // clocks for the exam and the timed quiz
  const t=document.getElementById('timer'); if(!t) return;
  if(st.tab==='exam'&&ex.end&&(ex.phase==='anion'||ex.phase==='cation'||ex.phase==='formula')){
    const left=Math.max(0,Math.ceil((ex.end-Date.now())/1000));t.textContent=`${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`;if(!left)examFinish();
  }
  if(st.tab==='quiz'&&quiz.mode==='timed'&&quiz.end){
    const left=Math.max(0,Math.ceil((quiz.end-Date.now())/1000));t.textContent=`${left}s · ${quiz.tScore}`;if(!left){prog.best=Math.max(prog.best,quiz.tScore);studyRender()}
  }
},500);

/* [ST-RENDER] */
const TABS=[['exam','tExam'],['quiz','tQuiz'],['flash','tFlash'],['mistakes','tMistakes'],['pairs','tPairs'],['progress','tProgress'],['today','tToday'],['sheet','tSheet'],['glossary','tGloss']];
function studyRender(){
  const body={exam:examHTML,quiz:quizHTML,flash:flashHTML,mistakes:mistakesHTML,pairs:pairsHTML,progress:progressHTML,today:todayHTML,sheet:sheetHTML,glossary:glossaryHTML}[st.tab]();
  studyBox.innerHTML=`<div class="chips tabs" role="tablist">${TABS.map(([k,l])=>`<button class="chip" type="button" role="tab" data-stab="${k}" aria-selected="${st.tab===k}" aria-pressed="${st.tab===k}">${u(l)}${k==='mistakes'&&prog.mistakes.length?` <small class="badge">${prog.mistakes.length}</small>`:''}</button>`).join('')}</div><div class="panel study-body">${body}</div>`;
  studyScore.textContent=st.tab==='quiz'&&quiz.mode!=='timed'?`${u('scoreL')}: ${quiz.score} / ${quiz.n} · ${u('streak')}: ${prog.streak}`:'';
}
studyBox.addEventListener('click',e=>{
  const c=s=>e.target.closest(s);
  let el;
  if(el=c('[data-stab]')){st.tab=el.dataset.stab;return studyRender()}
  if(el=c('[data-qmode]')){quiz.mode=el.dataset.qmode;quiz.q=null;quiz.end=0;quiz.tScore=0;return studyRender()}
  if(el=c('[data-qscope]')){quiz.scope=el.dataset.qscope;quiz.q=null;return studyRender()}
  if(c('[data-qstart]')){quiz.end=Date.now()+60000;quiz.tScore=0;return newQ()}
  if(el=c('[data-qi]')){const q=quiz.q,i=+el.dataset.qi;return quizAnswer(q.kind==='book'?q.opts[i]:q.opts[i])}
  if(c('[data-qnext]')) return newQ();
  if(c('[data-flip]')){fl.back=!fl.back;return studyRender()}
  if(el=c('[data-fl]')){const b=prog.flash[fl.k]||1;prog.flash[fl.k]=el.dataset.fl==='1'?Math.min(5,b+1):1;record(fl.k,el.dataset.fl==='1');nextFlash();return studyRender()}
  if(c('[data-mclear]')){prog.mistakes=[];return studyRender()}
  if(el=c('[data-mretry]')){const m=prog.mistakes.filter(m=>pool[m.i])[+el.dataset.mretry];st.tab='quiz';quiz.mode='result';newQ(pool[m.i]);return}
  if(el=c('[data-pair]')){pr.i=+el.dataset.pair;return studyRender()}
  if(c('[data-pquiz]')){const P=PAIRS[pr.i],cand=pool.filter(p=>P.includes(p.ion.ion));const p=cand[Math.floor(Math.random()*cand.length)];
    st.tab='quiz';quiz.mode='result';quiz.q={kind:'result',p,opts:shuffle([...P.filter(k=>ionBy[k])])};quiz.pick=null;return studyRender()}
  if(c('[data-preset]')){prog={ions:{},mistakes:[],flash:{},daily:{},exams:[],best:0,streak:0,bestStreak:0};return studyRender()}
  if(el=c('[data-today]')){const k=todayKey();if(!prog.daily[k]){prog.daily[k]=el.dataset.today;const p=pool[[...k].reduce((a,ch)=>a*31+ch.charCodeAt(0)>>>0,7)%pool.length];const ok=el.dataset.today===p.ion.ion;record(p.ion.ion,ok);document.dispatchEvent(new Event(ok?'salt:right':'salt:wrong'))}return studyRender()}
  if(c('[data-print]')){document.body.classList.add(st.tab==='exam'?'print-exam':'print-rev');window.print();setTimeout(()=>document.body.classList.remove('print-rev','print-exam'),500);return}
  if(el=c('[data-emins]')){ex.mins=+el.dataset.emins;return studyRender()}
  if(c('[data-estart]')) return examStart();
  if(el=c('[data-er]')){(ex.phase==='anion'?ex.logA:ex.logC).push(el.dataset.er);document.dispatchEvent(new Event('salt:pour'));return studyRender()}
  if(el=c('[data-epick]')){if(ex.phase==='anion')ex.pa=el.dataset.epick;else ex.pc=el.dataset.epick;return studyRender()}
  if(c('[data-enext]')){ex.phase=ex.phase==='anion'?'cation':'formula';return studyRender()}
  if(el=c('[data-eform]')){ex.pf=el.dataset.eform;return studyRender()}
  if(c('[data-efinish]')) return examFinish();
});
studyBox.addEventListener('input',e=>{if(e.target.id==='gq'){gq=e.target.value;const l=document.getElementById('glossList');const tmp=document.createElement('div');tmp.innerHTML=glossaryHTML();l.replaceWith(tmp.querySelector('#glossList'))}});
