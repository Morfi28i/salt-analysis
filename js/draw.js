/* =====================================================================
   [DRAW]  رسم الأنابيب واللهب والمعادلات المرسومة
   draw(v) turns a shorthand from data.js (P('Y'), F('AG'), X(...)) into an SVG.
   The gradients it uses (#gGlass, #gShade...) are defined once in index.html → [SVG-DEFS].
   ===================================================================== */

/* [DRAW-TUBE]  one test tube: gas, liquid, precipitate, bubbles, glass */
const BODY='M13.2 PY H26.8 V84 A6.8 6.8 0 0 1 13.2 84 Z';
const bodyFrom=y=>BODY.replace('PY',y);
const PPT_SHAPE='M13.2 72.5Q16 70 20 71.5T26.8 71.5V84A6.8 6.8 0 0 1 13.2 84Z';
const FUMES='<path class="fume" d="M15 26q-4-5 0-10t0-10"/><path class="fume" d="M20 26q4-5 0-10t0-10"/><path class="fume" d="M25 26q-4-5 0-10t0-10"/>';

function tubeG(v,x=0){
  let s=`<g transform="translate(${x} 0)"><ellipse cx="20" cy="95.5" rx="9.5" ry="2" fill="#000" opacity=".22"/>`;
  if(v.gas){
    const col=C[v.gas][0];
    s+=col?`<g class="gasg" fill="none" stroke-linecap="round" stroke="${col}" stroke-width="4.2" opacity=".75" filter="url(#fSoft)">${FUMES}</g>`
          :`<g class="gasg" fill="none" stroke-linecap="round" stroke="var(--glass)" stroke-width="2.6" opacity=".45" filter="url(#fSoft)">${FUMES}</g>`;
  }
  if(v.paper){ // a test paper held over the tube: top keeps the old colour, the wet end turns
    const [a,b]=v.paper;
    s+=`<g class="paper"><rect x="25" y="2" width="6" height="22" rx="1" fill="${C[a][0]}" stroke="var(--edge)" stroke-width=".4"/><rect class="paper-wet" x="25" y="13" width="6" height="11" rx="1" fill="${C[b][0]}"/></g>`;
  }
  if(v.cloud) s+=`<g class="gasg" fill="#fff" opacity=".85" filter="url(#fSoft)"><circle cx="13" cy="15" r="6"/><circle cx="22" cy="10" r="8"/><circle cx="29" cy="17" r="6"/><circle cx="20" cy="19" r="6"/></g><text x="20" y="5" font-size="6" text-anchor="middle" fill="var(--muted)" font-family="sans-serif">NH₃</text>`;
  const top=v.t==='ring'?52:54, coloured=v.t==='sol'&&C[v.c][0];
  s+=`<g class="liq"><path d="${bodyFrom(top)}" fill="${coloured||'#cfe9ff'}" opacity="${coloured?'.92':'.32'}"/>`;
  if(v.t==='layer') s+=`<g class="ringb"><path d="${bodyFrom(72)}" fill="${C[v.c][0]}" opacity=".9"/><path d="${bodyFrom(72)}" fill="url(#gShade)"/></g>`;
  if(v.t==='ring') s+=`<path d="${bodyFrom(68)}" fill="#000" opacity=".12"/><g class="ringb"><rect x="13.2" y="63.5" width="13.6" height="7" fill="${C[v.c][0]}"/><rect x="13.2" y="63.5" width="13.6" height="7" fill="url(#gShade)"/></g>`;
  s+=`<path d="${bodyFrom(top)}" fill="url(#gShade)"/><ellipse cx="20" cy="${top}" rx="6.8" ry="1.3" fill="#fff" opacity=".28"/></g>`;
  if(v.solid) s+=`<g><path d="M13.2 80Q20 77 26.8 80V84A6.8 6.8 0 0 1 13.2 84Z" fill="var(--salt)"/><path d="M13.2 80Q20 77 26.8 80V84A6.8 6.8 0 0 1 13.2 84Z" fill="url(#gShade)"/></g>`;
  if(v.t==='ppt'||v.ppt){
    const c=C[v.c||v.ppt][0];
    s+=`<g class="ppt"><path d="${PPT_SHAPE}" fill="${c}"/><path d="${PPT_SHAPE}" fill="url(#gShade)"/><g fill="#000" opacity=".18"><circle cx="16" cy="80" r=".7"/><circle cx="22" cy="78" r=".6"/><circle cx="19" cy="83" r=".7"/><circle cx="24.5" cy="81.5" r=".5"/></g></g>
       <g class="pp" fill="${c}"><circle cx="16.5" cy="71" r="1"/><circle cx="23" cy="68" r=".9"/><circle cx="19.5" cy="63" r=".8"/><circle cx="21.5" cy="72.5" r=".7"/></g>`;
  }
  if(v.fizz) s+=`<g fill="none" stroke="#fff" stroke-width=".8" opacity=".8"><circle class="bb" cx="16" cy="78" r="1.4"/><circle class="bb" cx="22" cy="80" r="1.1" style="animation-delay:.5s"/><circle class="bb" cx="19" cy="74" r="1.6" style="animation-delay:1s"/><circle class="bb" cx="24" cy="76" r="1" style="animation-delay:1.3s"/></g>`;
  s+=`<circle class="dropx" cx="20" cy="20" r="2.2" fill="var(--cyan)"/>`;
  s+=`<path d="M12 28V84A8 8 0 0 0 28 84V28" fill="url(#gGlass)" stroke="var(--glass)" stroke-width="1.5"/><ellipse cx="20" cy="28" rx="9" ry="1.9" fill="none" stroke="var(--glass)" stroke-width="1.5"/><path d="M14.6 33V82" stroke="#fff" stroke-width="1.6" opacity=".55" stroke-linecap="round"/>`;
  return s+'</g>';
}

/* [DRAW-FLAME]  flame test on a burner */
function flameG(c,x=0){
  const col=C[c]&&C[c][0]?C[c][0]:'#7fb2ff', d='M20 16C31 37 35 55 29 71C26 80 14 80 11 71C5 55 10 39 20 16Z';
  return `<g transform="translate(${x} 0)"><ellipse cx="20" cy="98" rx="11" ry="1.8" fill="#000" opacity=".22"/>
   <g class="flm"><path d="${d}" fill="${col}" opacity=".55" filter="url(#fGlow)"/><path d="${d}" fill="${col}"/><path d="${d}" fill="url(#gCore)"/><path d="M20 50C24 58 25 66 22.5 73C21 76.5 19 76.5 17.5 73C15 66 16 58 20 50Z" fill="#9cc3ff" opacity=".55"/></g>
   <rect x="15.5" y="78" width="9" height="17" rx="1.5" fill="url(#gMetal)"/><rect x="10" y="93.5" width="20" height="4" rx="1.5" fill="url(#gMetal)"/></g>`;
}

/* [DRAW-MAIN]  draw(v) → SVG. A change X(a,b) draws two tubes with an arrow. */
function draw(v){
  if(v.t==='change'){
    const one=(w,x)=>w.t==='flame'?flameG(w.c,x):tubeG(w,x);
    // Arabic reads right to left, so "before" moves to the right and the arrow flips
    const [L,Rt,ll,lr,arr]=AR?[v.b,v.a,tr(v.lb),tr(v.la),'M56 58H42m5-4-5 4 5 4']:[v.a,v.b,v.la,v.lb,'M40 58h14m-5-4 5 4-5 4'];
    return `<svg class="w2 rx" viewBox="0 0 96 108" aria-hidden="true">${one(L,0)}<path d="${arr}" fill="none" stroke="var(--muted)" stroke-width="1.6" stroke-linecap="round"/><g class="t2">${one(Rt,56)}</g><g font-size="8" fill="var(--muted)" text-anchor="middle" font-family="sans-serif"><text x="20" y="106">${ll}</text><text x="76" y="106">${lr}</text></g></svg>`;
  }
  return `<svg class="rx" viewBox="0 0 40 100" aria-hidden="true">${v.t==='flame'?flameG(v.c):tubeG(v)}</svg>`;
}
const colourOf=v=>v.t==='change'?colourOf(v.b):(v.c||v.ppt||null);

/* [DRAW-ICONS]  small icons: bottle, flame, and button icons */
const ICON={
 speak:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
 share:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5.5" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="6" cy="12" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="18" cy="18.5" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m8.2 10.8 7.6-4M8.2 13.2l7.6 4" stroke="currentColor" stroke-width="1.8"/></svg>',
 flag:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4h11l-1.5 4L16 12H5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
 hazard:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2 20h20z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 10v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="17" r="1.1" fill="currentColor"/></svg>'
};
const BOTTLE='<svg viewBox="0 0 20 28" aria-hidden="true"><path d="M7 2h6v6l4 5v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V13l4-5z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M4 16h12v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" fill="var(--cyan)" opacity=".55"/></svg>';
const FLAMEIC='<svg viewBox="0 0 20 28" aria-hidden="true"><path d="M10 3c5 7 7 11 5 17-1 4-9 4-10 0-2-6 1-10 5-17z" fill="#e0521f"/></svg>';

/* [DRAW-DOT]  coloured dot for a result (gas colour first, then precipitate/solution) */
function dotKey(v){
  if(v.t==='change') return dotKey(v.b);
  return v.gas&&v.gas!=='CL'?v.gas:(v.ppt||colourOf(v)||(v.gas?'CL':null));
}
function dotOf(v){
  const k=dotKey(v), c=k&&C[k]?C[k][0]:null;
  return `<i class="sw${c?'':' cl'}" ${c?`style="background:${c}"`:''} title="${k?colourName(k):''}"></i>`;
}

/* [DRAW-EQUATION]  "salt + reagent → result" */
// split "① Salt soln. + KI" into its number, a "then", and the reagent
function parseRg(rg){
  const m=rg.match(/^([①②③])?\s*(?:(then)\s+)?(?:(?:salt soln\.|unknown solid)\s*\+\s*)?(.*)$/i)||[];
  return {num:m[1]||'',then:m[2],rest:m[3]||rg};
}
const rchip=rest=>`<span class="rchip">${/flame/i.test(rest)?FLAMEIC:BOTTLE}<span>${fx(rest)}</span></span>`;
function eqHTML(start,rest,v,num='',then=''){
  return `<div class="eq">${num?`<span class="num">${num}</span>`:''}${then?`<span class="then">${tr('then')}</span>`:''}<span class="s">${draw(start)}</span><span class="op">+</span>${rchip(rest)}<span class="op">${arrow()}</span><span class="r">${draw(v)}</span></div>`;
}
function testLine(rg,res,v){
  const {num,then,rest}=parseRg(rg);
  return `${eqHTML(N,rest,v,num,then)}<div class="res">${dotOf(v)}<em>${fx(res)}</em></div>`;
}

/* [DRAW-CARD]  one radical card: names, observation, tests, equations, actions */
const BOOKTAG=()=>`<span class="src" title="${AR?'من كتاب المنهج Chm1103':'From the course book (Chm1103)'}">${AR?'الكتاب':'Book'}</span>`;
function card(ion,id,g,where=''){
  const [ov,ot,tags=[]]=ion.obs;
  const start=g&&g.id[0]==='a'?{t:'tube',solid:true}:N;
  const other=AR?ion.name:(NAME[ion.name]||''); // show the name in the other language too
  return `<article class="card"${id?` id="${id}"`:''} data-ion="${ion.ion}">
   <div class="ion"><b dir="ltr">${fx(ion.ion)}</b><span>${tr(ion.name)}${other?` · <span lang="${AR?'en':'ar'}">${other}</span>`:''}</span>${ion.sub?`<span class="tag">${ion.sub}</span>`:''}${ion.src?BOOKTAG():''}${where?`<span class="where">${where}</span>`:''}</div>
   <div class="obs">${g&&ov!==N?eqHTML(start,parseRg(g.rg).rest,ov):draw(ov)}<div><div class="lbl">${u('obs')}</div><p>${fx(ot)}</p>${tags.map(t=>`<span class="tag">${fx(t)}</span>`).join('')}</div></div>
   ${ion.tests.length?`<div class="ct">${u('ct')} <span class="muted">· ${u('onSoln')}</span></div><ul class="tests">${ion.tests.map(([rg,res,v,n,src])=>
     `<li data-c="${dotKey(v)||''}">${testLine(rg,res,v)}${src?BOOKTAG():''}${n?`<small class="tnote">${tr(n)}</small>`:''}</li>`).join('')}</ul>`:''}
   ${ion.eq?`<details class="eqs"><summary>${u('equations')}</summary>${ion.eq.map(e=>`<p dir="ltr">${fx(e).replace(/←/g,'→')}</p>`).join('')}</details>`:''}
   ${ion.note?`<small class="tnote">${fx(ion.note)}</small>`:''}
   <div class="card-act">
     <button class="mini-btn" type="button" data-speak="${id||''}" aria-label="${u('listen')}">${ICON.speak}<span>${u('listen')}</span></button>
     <button class="mini-btn" type="button" data-share="${id||''}" aria-label="${u('share')}">${ICON.share}<span>${u('share')}</span></button>
     <button class="mini-btn" type="button" data-report="${ion.ion}" aria-label="${u('report')}">${ICON.flag}<span>${u('report')}</span></button>
   </div></article>`;
}
