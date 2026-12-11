/* =====================================================================
   [MAP]  خريطة التحليل: الملح → حامضي/قاعدي → المجموعات → الشقوق
   Tapping a radical opens it in the test guide (see openTest in js/tests.js).
   ===================================================================== */

const mmBox=document.getElementById('mm');

function mmLeaves(g){
  if(g.ions) return g.ions.map((ion,i)=>`<button class="mm-leaf" type="button" data-go="${g.id}-${i}" data-p="mm-${g.id}">${draw(ion.obs[0])}<span dir="ltr">${fx(ion.ion)}</span></button>`).join('');
  return g.mem.map(m=>`<button class="mm-leaf" type="button" data-go="${g.id}" data-p="mm-${g.id}">${draw(g.split?P('W'):N)}<span dir="ltr">${fx(m)}</span></button>`).join('');
}

function mapRender(){
  const col=(key,gs,cls)=>`<div class="mm-col ${cls}"><div class="mm-branch" id="mm-${cls}">${u(key)}</div>${gs.map(g=>
    `<div class="mm-row"><div class="mm-g" id="mm-${g.id}"><b>${fx(g.gp)}</b>${rchip(parseRg(g.rg).rest)}</div><div class="mm-leaves" id="mm-lv-${g.id}">${mmLeaves(g)}</div></div>`).join('')}</div>`;
  mmBox.innerHTML=`<svg class="mm-lines" id="mmLines" aria-hidden="true"></svg>
    <div class="mm-root" id="mm-root">${draw({t:'tube',solid:true})}${u('mmRoot')}</div>
    <div class="mm-cols">${col('mmAcid',ACID,'acid')}${col('mmBase',BASE,'base')}</div>`;
  requestAnimationFrame(mapLines);
}

/* [MAP-LINES]  draws the curved lines between boxes after layout */
function mapLines(){
  const svg=document.getElementById('mmLines'); if(!svg) return;
  const R=mmBox.getBoundingClientRect();
  const box=el=>{const r=el.getBoundingClientRect();return {l:r.left-R.left,r:r.right-R.left,t:r.top-R.top,b:r.bottom-R.top,cx:(r.left+r.right)/2-R.left,cy:(r.top+r.bottom)/2-R.top}};
  const byId=id=>box(document.getElementById(id));
  const down=(a,b,col,label)=>{const m=(a.b+b.t)/2;
    return `<path pathLength="1" stroke="${col}" d="M${a.cx} ${a.b}C${a.cx} ${m} ${b.cx} ${m} ${b.cx} ${b.t}"/>`+(label?`<text x="${a.cx+8}" y="${m+4}">${label}</text>`:'')};
  const side=(a,b,col)=>{
    const stacked=b.t>a.b-2; // on narrow phones leaves sit under their group
    if(stacked) return `<path pathLength="1" stroke="${col}" stroke-opacity=".45" stroke-width="1.4" d="M${a.cx} ${a.b}C${a.cx} ${b.t-8} ${b.cx} ${a.b+8} ${b.cx} ${b.t}"/>`;
    const x1=AR?a.l:a.r, x2=AR?b.r:b.l, mx=(x1+x2)/2;
    return `<path pathLength="1" stroke="${col}" stroke-opacity=".45" stroke-width="1.4" d="M${x1} ${a.cy}C${mx} ${a.cy} ${mx} ${b.cy} ${x2} ${b.cy}"/>`};
  let h='';
  const stackedCols=document.getElementById('mm-base').getBoundingClientRect().top>document.getElementById('mm-acid').getBoundingClientRect().bottom;
  [['acid',ACID,'var(--edge)'],['base',BASE,'var(--cyan)']].forEach(([k,gs,col])=>{
    const root=byId('mm-root'), br=byId('mm-'+k);
    if(k==='acid'||!stackedCols) h+=down(root,br,col); // on phones only the first branch hangs from the root
    let prev=br;
    gs.forEach((g,i)=>{const gb=byId('mm-'+g.id), lv=byId('mm-lv-'+g.id);h+=down(prev,gb,col,i?'−ve':'');
      document.querySelectorAll(`.mm-leaf[data-p="mm-${g.id}"]`).forEach(el=>h+=side(gb,box(el),col));
      // when the radicals sit under their group (phones), the next line starts below them
      prev=lv.t>gb.b-2?{...gb,b:lv.b}:gb;});
  });
  svg.innerHTML=h;
}
if(window.ResizeObserver) new ResizeObserver(()=>requestAnimationFrame(mapLines)).observe(mmBox);
else addEventListener('resize',()=>requestAnimationFrame(mapLines));
