/* =====================================================================
   [LAB]  المعمل: الطالب ياخد عينة مجهولة ويجرب الكواشف بنفسه
   The results come from SIM in js/data.js → [DATA-LAB].
   ===================================================================== */

const labBox=document.getElementById('labBox'), labScore=document.getElementById('labScore');
let lab={s:'base',ion:null,log:[],anim:false,wrong:[],done:false,revealed:false,hint:false,score:0,seq:0,pick:null};

/* [LAB-SAMPLE]  pick a random radical that is different from the last one */
function newSample(s=lab.s){
  const keys=Object.keys(SIM[s].ions); let k;
  do{k=keys[Math.floor(Math.random()*keys.length)]}while(keys.length>1&&k===lab.ion);
  Object.assign(lab,{s,ion:k,log:[],anim:false,wrong:[],done:false,revealed:false,hint:false,pick:null,seq:lab.seq+1});
}

/* [LAB-RESULT]  what a reagent shows for the current sample */
function result(s,k,rid){
  const ion=SIM[s].ions[k], rg=SIM[s].reag[rid];
  if(s==='base'&&rg.g&&rg.g>ion.g) return {vis:N,warn:true}; // group reagents must be used in order
  const r=ion.r[rid];
  if(r) return {vis:r[0],txt:r[1]};
  return {vis:N,txt:rid==='flame'?'No flame colour given in the notes':'No visible change',none:true};
}

/* [LAB-HINT]  next group reagent, or the confirmatory reagents once the group is found */
function hintText(){
  const S=SIM[lab.s], ion=S.ions[lab.ion], used=r=>lab.log.includes(r);
  const groupDone=S.order[ion.g-1]?used(S.order[ion.g-1]):S.order.every(used); // group VI has no group reagent
  if(groupDone){
    const ct=[...new Set(Object.values(S.ions).filter(i=>i.g===ion.g).flatMap(i=>Object.keys(i.r)))].filter(r=>!S.reag[r].g&&!used(r));
    return ct.length?u('hintCT').replace('{g}',ROM[ion.g-1])+' '+ct.map(r=>`<b>${fx(S.reag[r].l)}</b>`).join('، '):u('hintDone');
  }
  const nx=S.order.find(r=>!used(r));
  return nx?u('hintNext')+` <b>${fx(S.reag[nx].l)}</b>`:u('hintDone');
}

// [LAB-HEAT] reagents that are warmed show a small flame under the tube (conc. H2SO4, or a label with warm / heat / boil)
const isHot=k=>{const r=k&&SIM[lab.s].reag[k];return !!r&&(k==='h2so4'||/warm|heat|boil/i.test(r.l))};
function labRender(){
  if(!lab.ion) newSample();
  const S=SIM[lab.s], ion=S.ions[lab.ion], last=lab.log[lab.log.length-1];
  const lr=last&&result(lab.s,lab.ion,last), start=lab.s==='acid'?{t:'tube',solid:true}:N;
  const bottle=rid=>{const r=S.reag[rid];return `<button class="bottle${r.g?' gr':''}${lab.log.includes(rid)?' used':''}" type="button" data-r="${rid}">${BOTTLE}<span>${fx(r.l)}${r.solid?`<small>${u('onSolid')}</small>`:''}${r.g?`<small>${fx('gp '+ROM[r.g-1])}</small>`:''}${r.hz?`<small class="hz hz-${r.hz}">${ICON.hazard}${hzName(r.hz)}</small>`:''}</span></button>`};
  const lineOf=rid=>{const r=result(lab.s,lab.ion,rid);
    return `${fx(S.reag[rid].l)} ${arrow()} ${r.warn?`<span class="warn">${u('orderWarn')}</span>`:r.none?`<span class="muted">${fx(r.txt)}</span>`:`<b>${fx(r.txt)}</b>`}`};
  const others=Object.keys(S.reag).filter(r=>!S.reag[r].g);

  labBox.innerHTML=`
  <div class="lab-top">
    <div class="seg" role="group"><button type="button" data-b="s:base" aria-pressed="${lab.s==='base'}">${u('baseS')}</button><button type="button" data-b="s:acid" aria-pressed="${lab.s==='acid'}">${u('acidS')}</button></div>
    <button class="btn" type="button" data-b="new">${u('newS')}</button><button class="btn ghost" type="button" data-b="hint">${u('hint')}</button>
    <button class="btn ghost" type="button" data-b="present" aria-pressed="${document.body.classList.contains('present')}">${document.body.classList.contains('present')?u('presentOff'):u('present')}</button>
  </div>
  <div class="lab-grid">
    <div class="panel stage">
      <div><div class="lbl">${u('sample')} #${lab.seq}</div><div class="sid">${lab.s==='acid'?u('sAcid'):u('sBase')}</div></div>
      <div class="tube-big${lab.anim?' pour':''}${lab.anim&&isHot(lab.log[lab.log.length-1])?' hot':''}"><span class="drop"></span>${draw(lr?lr.vis:start)}<span class="burner" aria-hidden="true"><i></i></span></div>
      <p class="b-res">${last?lineOf(last):`<span class="muted">${u('intro')}</span>`}</p>
      ${lab.hint?`<div class="hintbox">${hintText()}</div>`:''}
    </div>
    <div class="panel"><h3>${u('shelf')}</h3>
      ${last?`<div class="shelf-res">${draw(lr.vis)}<span>${lineOf(last)}</span></div>`:''}
      <div class="shelf-sec">${u('grpR')}</div><div class="bottles">${S.order.map(bottle).join('')}</div>
      <div class="shelf-sec">${u('ctR')}</div><div class="bottles">${others.map(bottle).join('')}</div>
    </div>
  </div>
  <div class="lab-low">
    <div class="panel"><h3>${u('nb')}</h3>${lab.log.length?`<ol class="log">${lab.log.map(rid=>`<li>${draw(result(lab.s,lab.ion,rid).vis)}<span>${lineOf(rid)}</span></li>`).join('')}</ol>`:`<p class="muted" style="margin:0">${u('nbEmpty')}</p>`}</div>
    <div class="panel"><h3>${u('ansQ')}</h3>
      <div class="answers">${Object.entries(S.ions).map(([k,i])=>{
        const ok=lab.done&&(k===lab.ion||(i.eq&&i.eq===ion.eq&&lab.pick===k)), bad=lab.wrong.includes(k);
        return `<button class="ans${ok?' right':''}${bad?' wrong':''}" type="button" data-a="${k}" title="${tr(i.n)}" ${lab.done||bad?'disabled':''}><span dir="ltr">${fx(i.f)}</span></button>`}).join('')}</div>
      ${lab.done
        ?`<p class="q okc">${lab.revealed?`${u('revealed')} <bdi dir="ltr">${fx(ion.f)}</bdi> ${tr(ion.n)}`:`${u('rightLab')} ${lab.log.length} ${u('exps')}`}</p>${ion.eq?`<p class="muted" style="margin:0">${u('eqNote')}</p>`:''}<div class="row"><button class="btn pri" type="button" data-b="new">${u('newS')}</button></div>`
        :`${lab.wrong.length?`<p class="hitc" style="margin:0;font-weight:700">${u('wrongA')}</p>`:''}<div class="row"><button class="btn ghost" type="button" data-b="reveal">${u('reveal')}</button></div>`}
    </div>
  </div>`;
  lab.anim=false;
  labScore.textContent=`${u('solvedL')}: ${lab.score}`;
}

/* [LAB-CLICKS] */
labBox.addEventListener('click',e=>{
  const r=e.target.closest('[data-r]'), b=e.target.closest('[data-b]'), a=e.target.closest('[data-a]');
  if(r){lab.log.push(r.dataset.r);lab.anim=true;labRender();document.dispatchEvent(new Event('salt:pour'));return} // phones see the result in .shelf-res, no jump
  if(a&&!lab.done){
    const k=a.dataset.a, S=SIM[lab.s], ion=S.ions[lab.ion];
    if(k===lab.ion||(ion.eq&&S.ions[k].eq===ion.eq)){lab.done=true;lab.pick=k;lab.score++;document.dispatchEvent(new Event('salt:right'))}
    else{lab.wrong.push(k);document.dispatchEvent(new Event('salt:wrong'))}
    labRender();return;
  }
  if(!b) return;
  const v=b.dataset.b;
  if(v.startsWith('s:')){newSample(v.slice(2));labRender()}
  else if(v==='new'){newSample();labRender();document.getElementById('lab').scrollIntoView({behavior:'smooth'})}
  else if(v==='hint'){lab.hint=!lab.hint;labRender()}
  else if(v==='present'){document.body.classList.toggle('present');labRender();document.getElementById('lab').scrollIntoView({behavior:'smooth'})}
  else if(v==='reveal'){lab.done=true;lab.revealed=true;lab.pick=lab.ion;labRender()}
});
