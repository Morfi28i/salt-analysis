/* =====================================================================
   [COURSE-DATA]  محتوى فصول المنهج 1 و2 و5 + بنك الأسئلة + القاموس
   Source: Practical General Chemistry (I) – Chm1103 (the course book).
   Every text is written in both languages: {en:'…', ar:'…'}.
   ===================================================================== */

/* [COURSE-SAFETY]  فصل 1: الأمان في المعمل — do / don't */
const SAFETY={
 doList:[
  {en:'Read the experiment and its hazards before you enter the lab',ar:'اقرا التجربة ومخاطرها قبل ما تدخل المعمل'},
  {en:'Read the labels and the safety data sheet (MSDS) of every chemical',ar:'اقرا الملصق وبيانات الأمان (MSDS) لكل مادة'},
  {en:'Wear a cotton lab coat, splash goggles and suitable gloves',ar:'البس بالطو قطن ونضارة واقية وجوانتي مناسب'},
  {en:'Closed shoes, covered legs, long hair tied back',ar:'جزمة مقفولة، رجلك متغطية، والشعر الطويل مربوط'},
  {en:'Work with hazardous chemicals in a fume hood',ar:'اشتغل بالمواد الخطرة جوه الشفاط (fume hood)'},
  {en:'Label every container with what is inside',ar:'اكتب على كل وعاء اللي جواه'},
  {en:'Know where the eyewash, the safety shower and two exits are',ar:'اعرف مكان غسيل العين ودش الطوارئ وبابين للخروج'},
  {en:'Report every accident, however small',ar:'بلّغ عن أي حادثة مهما كانت صغيرة'},
  {en:'Wash your hands with soap before you leave',ar:'اغسل إيدك بالصابون قبل ما تمشي'}],
 dontList:[
  {en:'Eat, drink, chew gum or put on cosmetics in the lab',ar:'تاكل أو تشرب أو تمضغ لبان أو تحط مكياج في المعمل'},
  {en:'Pipette by mouth — use a pipette bulb',ar:'تسحب بالماصة بُقّك — استخدم الكمثرى'},
  {en:'Pour chemicals down the drain',ar:'ترمي الكيماويات في الحوض'},
  {en:'Work alone or without the supervisor',ar:'تشتغل لوحدك أو من غير المشرف'},
  {en:'Pick up broken glass with your hands — use tongs or a brush',ar:'تلم الزجاج المكسور بإيدك — استخدم ملقط أو فرشة'},
  {en:'Wear shorts, sandals, high heels or woven shoes',ar:'تلبس شورت أو صندل أو كعب عالي أو جزمة قماش'},
  {en:'Touch phones or door handles with your gloves on',ar:'تمسك الموبايل أو أكرة الباب بالجوانتي'},
  {en:'Block the exits, showers or eyewash',ar:'تقفل طريق الخروج أو الدش أو غسيل العين'}],
 /* "safe or not?" quick check: [text, safe?] */
 check:[
  [{en:'Ahmed tastes a white powder to tell sugar from salt',ar:'أحمد بيدوق بودرة بيضا عشان يعرف هي سكر ولا ملح'},false],
  [{en:'Mona adds conc. H2SO4 inside the fume hood',ar:'منى بتضيف H2SO4 المركز جوه الشفاط'},true],
  [{en:'Omar wears sandals because it is hot today',ar:'عمر لابس صندل عشان الجو حر'},false],
  [{en:'Sara labels her test tubes before starting',ar:'سارة بتكتب على أنابيبها قبل ما تبدأ'},true],
  [{en:'Youssef throws used silver nitrate in the sink',ar:'يوسف بيرمي نترات الفضة المستعملة في الحوض'},false],
  [{en:'Nour reports a small acid splash on her hand',ar:'نور بتبلّغ عن نقطة حمض صغيرة وقعت على إيدها'},true],
  [{en:'Karim smells H2S directly from the test tube',ar:'كريم بيشم H2S من الأنبوبة على طول'},false],
  [{en:'Hana sweeps broken glass with a brush and dustpan',ar:'هنا بتلم الزجاج المكسور بفرشة وجاروف'},true]]
};

/* [COURSE-MEASURE]  فصل 2: القياسات — the calculators (formula, inputs, result) */
const DENSITIES=[['Polypropylene',0.90],['Acrylic',1.16],['Polyurethane',1.23],['PVC',1.35],['Teflon',2.20],['Aluminium',2.71]];
const CALCS=[
 {id:'density',title:{en:'Density',ar:'الكثافة'},formula:'ρ = m / V',
  inputs:[['m',{en:'Mass (g)',ar:'الكتلة (جم)'},25.0],['V',{en:'Volume (mL)',ar:'الحجم (مل)'},25.1]],
  run:({m,V})=>[`ρ = ${fix(m/V,3)} g/mL`]},
 {id:'displace',title:{en:'Volume by water displacement',ar:'الحجم بإزاحة الماء'},formula:'V = V₂ − V₁ ;  ρ = m / V',
  inputs:[['m',{en:'Mass of solid (g)',ar:'كتلة الجسم (جم)'},13.5],['V1',{en:'Water before (mL)',ar:'الماء قبل (مل)'},30.0],['V2',{en:'Water after (mL)',ar:'الماء بعد (مل)'},35.0]],
  run:({m,V1,V2})=>[`V = ${fix(V2-V1,2)} mL`,`ρ = ${fix(m/(V2-V1),3)} g/cm³`]},
 {id:'foil',title:{en:'Thickness of aluminium foil',ar:'سُمك ورق الألومنيوم'},formula:'t = m / (ρ × L × W)',
  inputs:[['m',{en:'Mass (g)',ar:'الكتلة (جم)'},0.45],['L',{en:'Length (cm)',ar:'الطول (سم)'},10],['W',{en:'Width (cm)',ar:'العرض (سم)'},10],['rho',{en:'Density (g/cm³)',ar:'الكثافة (جم/سم³)'},2.71]],
  run:({m,L,W,rho})=>{const t=m/(rho*L*W);return [`t = ${t.toExponential(3)} cm`,`= ${fix(t*1e4,2)} µm`]}},
 {id:'cyl',title:{en:'Volume of a cylinder',ar:'حجم أسطوانة'},formula:'V = π r² h',
  inputs:[['d',{en:'Diameter (cm)',ar:'القطر (سم)'},1.2],['h',{en:'Height (cm)',ar:'الارتفاع (سم)'},2.5]],
  run:({d,h})=>[`V = ${fix(Math.PI*(d/2)**2*h,3)} cm³`]},
 {id:'slope',title:{en:'Best-fit line → identify the solid',ar:'الخط الأنسب ← تعرّف على المادة'},formula:'m = Δmass / Δvolume',pairs:true,
  inputs:[['pts',{en:'Volume, mass pairs (one per line)',ar:'الحجم، الكتلة (كل زوج في سطر)'},'1.0, 1.36\n2.0, 2.69\n3.0, 4.06\n4.0, 5.40']],
  run:({pts})=>{
   const P=String(pts).split('\n').map(l=>l.split(/[,،\s]+/).map(Number)).filter(p=>p.length>=2&&p.every(isFinite));
   if(P.length<2) return [AR?'محتاج نقطتين على الأقل':'Enter at least two points'];
   const n=P.length,sx=P.reduce((a,p)=>a+p[0],0),sy=P.reduce((a,p)=>a+p[1],0),sxx=P.reduce((a,p)=>a+p[0]*p[0],0),sxy=P.reduce((a,p)=>a+p[0]*p[1],0);
   const m=(n*sxy-sx*sy)/(n*sxx-sx*sx), b=(sy-m*sx)/n, best=DENSITIES.reduce((a,d)=>Math.abs(d[1]-m)<Math.abs(a[1]-m)?d:a);
   return [`m (ρ) = ${fix(m,3)} g/cm³`,`b = ${fix(b,3)}`,(AR?'أقرب مادة: ':'Closest material: ')+`${best[0]} (${best[1]})`];}},
 {id:'error',title:{en:'Percent error',ar:'نسبة الخطأ'},formula:'% error = |exp − true| / true × 100',
  inputs:[['e',{en:'Your value',ar:'قيمتك'},0.982],['t',{en:'True value',ar:'القيمة الحقيقية'},0.997]],
  run:({e,t})=>[`${fix(Math.abs(e-t)/t*100,2)} %`]},
 {id:'visc',title:{en:'Viscosity (falling sphere)',ar:'اللزوجة (الكرة الساقطة)'},formula:'η = 2 r² (ρs − ρl) g / (9 v) ;  v = d / t',
  inputs:[['r',{en:'Ball radius (mm)',ar:'نصف قطر الكرة (مم)'},1.0],['rs',{en:'Ball density (g/cm³)',ar:'كثافة الكرة (جم/سم³)'},7.8],['rl',{en:'Liquid density (g/cm³)',ar:'كثافة السائل (جم/سم³)'},1.26],['d',{en:'Distance between marks (cm)',ar:'المسافة بين العلامتين (سم)'},20],['t',{en:'Time (s)',ar:'الزمن (ث)'},6.5]],
  run:({r,rs,rl,d,t})=>{const v=d/100/t, eta=2*(r/1000)**2*(rs-rl)*1000*9.81/(9*v);return [`v = ${fix(v,4)} m/s`,`η = ${fix(eta,3)} Pa·s`]}},
 {id:'tension',title:{en:'Surface tension (capillary rise)',ar:'التوتر السطحي (الخاصية الشعرية)'},formula:'h = 2γ cosθ / (ρ g r)  ⇒  γ = ρ g r h / (2 cosθ)',
  inputs:[['h',{en:'Rise h (cm)',ar:'الارتفاع h (سم)'},2.9],['r',{en:'Tube radius (mm)',ar:'نصف قطر الأنبوبة (مم)'},0.5],['rho',{en:'Liquid density (g/cm³)',ar:'كثافة السائل (جم/سم³)'},1.0],['th',{en:'Contact angle θ (°)',ar:'زاوية التلامس θ (°)'},0]],
  run:({h,r,rho,th})=>[`γ = ${fix(rho*1000*9.81*(r/1000)*(h/100)/(2*Math.cos(th*Math.PI/180)),4)} N/m`]}
];
function fix(x,d){return isFinite(x)?(+x).toFixed(d):'—'}

/* [COURSE-SEPARATE]  فصل 5: فصل مخاليط الكاتيونات — step by step for each group
   step: [what you do, what you see, drawing] */
const SEPARATION=[
 {g:'I',ions:'Ag{+}, Pb{2+}, Hg2{2+}',steps:[
  [{en:'Add 6 M HCl drop by drop, stir, cool, centrifuge',ar:'ضيف HCl 6 مولار نقطة نقطة، قلّب، برّد، واعمل طرد مركزي'},{en:'White ppt: AgCl, PbCl2, Hg2Cl2. The liquid goes to group II.',ar:'راسب أبيض: AgCl وPbCl2 وHg2Cl2. السائل يروح للمجموعة الثانية.'},P('W')],
  [{en:'Hot water on the ppt',ar:'ماء ساخن على الراسب'},{en:'PbCl2 dissolves. + K2CrO4 → yellow PbCrO4 confirms Pb{2+}',ar:'PbCl2 يذوب. + K2CrO4 ← راسب أصفر PbCrO4 يؤكد Pb{2+}'},P('Y')],
  [{en:'Ammonia on what is left',ar:'نشادر على الباقي'},{en:'Black ppt (HgNH2Cl + Hg) confirms Hg2{2+}; AgCl dissolves as Ag(NH3)2{+}',ar:'راسب أسود (HgNH2Cl + Hg) يؤكد Hg2{2+}؛ وAgCl يذوب كـ Ag(NH3)2{+}'},P('K')],
  [{en:'HNO3 on the ammonia solution',ar:'HNO3 على محلول النشادر'},{en:'White AgCl comes back: confirms Ag{+}',ar:'راسب AgCl الأبيض يرجع: يؤكد Ag{+}'},P('W')]]},
 {g:'II',ions:'Pb{2+}, Bi{3+}, Cu{2+}',steps:[
  [{en:'pH 2–3, thioacetamide (gives H2S), heat',ar:'pH من 2 لـ 3، ثيوأسيتاميد (بيطلع H2S)، وسخّن'},{en:'Sulphides precipitate: PbS and CuS black, Bi2S3 brown',ar:'الكبريتيدات تترسب: PbS وCuS أسود، Bi2S3 بني'},P('K')],
  [{en:'Dissolve the sulphides in HNO3',ar:'دوّب الكبريتيدات في HNO3'},{en:'They become soluble nitrates',ar:'تتحول لنترات ذائبة'},S('CL')],
  [{en:'Add H2SO4 and evaporate until dense white fumes',ar:'ضيف H2SO4 وبخّر لحد ما يطلع دخان أبيض كثيف'},{en:'SO3 fumes show HNO3 is gone; white PbSO4 precipitates',ar:'دخان SO3 معناه إن HNO3 خلص؛ ويترسب PbSO4 الأبيض'},P('W')],
  [{en:'PbSO4 + ammonium acetate, then K2CrO4',ar:'PbSO4 + أسيتات الأمونيوم، وبعدين K2CrO4'},{en:'Yellow PbCrO4 confirms Pb{2+}',ar:'راسب أصفر PbCrO4 يؤكد Pb{2+}'},P('Y')],
  [{en:'Ammonia on the liquid',ar:'نشادر على السائل'},{en:'White Bi(OH)3 ppt; deep blue solution confirms Cu{2+}',ar:'راسب أبيض Bi(OH)3؛ ومحلول أزرق غامق يؤكد Cu{2+}'},S('DB')],
  [{en:'Bi(OH)3 + sodium stannite',ar:'Bi(OH)3 + ستانيت الصوديوم'},{en:'Jet black bismuth metal confirms Bi{3+}',ar:'فلز بزموت أسود فاحم يؤكد Bi{3+}'},P('K')]]},
 {g:'III',ions:'Al{3+}, Cr{3+}, Fe{3+}, Ni{2+}',steps:[
  [{en:'Dissolve the ppt, add NaOH + H2O2 (alkaline oxidation)',ar:'دوّب الراسب، وضيف NaOH + H2O2 (أكسدة في وسط قلوي)'},{en:'Fe(OH)3 and Ni(OH)2 stay solid; aluminate and yellow chromate go into solution',ar:'Fe(OH)3 وNi(OH)2 يفضلوا راسب؛ والألومينات والكرومات الصفرا يدوبوا'},S('Y')],
  [{en:'Dissolve the solid, add NH4SCN',ar:'دوّب الراسب، وضيف NH4SCN'},{en:'Blood red colour confirms Fe{3+}',ar:'لون أحمر دموي يؤكد Fe{3+}'},S('BL')],
  [{en:'Add dimethylglyoxime',ar:'ضيف داي ميثيل جلايوكسيم'},{en:'Scarlet red ppt confirms Ni{2+}',ar:'راسب أحمر قرمزي يؤكد Ni{2+}'},P('SC')],
  [{en:'Solution + lead acetate',ar:'المحلول + أسيتات الرصاص'},{en:'Bright yellow PbCrO4 confirms Cr{3+}',ar:'راسب أصفر فاقع PbCrO4 يؤكد Cr{3+}'},P('Y')],
  [{en:'Solution + aluminon + NH4OH',ar:'المحلول + ألومينون + NH4OH'},{en:'A coloured lake confirms Al{3+}',ar:'تكوّن «بحيرة» ملونة يؤكد Al{3+}'},R('B')]]},
 {g:'IV',ions:'Mn{2+}, Zn{2+}, Co{2+}, Ni{2+}',steps:[
  [{en:'HCl on the sulphides',ar:'HCl على الكبريتيدات'},{en:'MnS and ZnS dissolve; CoS and NiS stay black',ar:'MnS وZnS يدوبوا؛ وCoS وNiS يفضلوا أسود'},P('K')],
  [{en:'CoS/NiS in aqua regia, then NH4SCN',ar:'CoS/NiS في الماء الملكي، وبعدين NH4SCN'},{en:'Blue colour confirms Co{2+}',ar:'لون أزرق يؤكد Co{2+}'},S('B')],
  [{en:'Same solution + dimethylglyoxime',ar:'نفس المحلول + داي ميثيل جلايوكسيم'},{en:'Red ppt confirms Ni{2+}',ar:'راسب أحمر يؤكد Ni{2+}'},P('SC')],
  [{en:'Mn as hydroxide + sodium bismuthate',ar:'Mn في صورة هيدروكسيد + بزموتات الصوديوم'},{en:'Purple MnO4{-} confirms Mn{2+}',ar:'لون بنفسجي MnO4{-} يؤكد Mn{2+}'},S('P')],
  [{en:'Excess NaOH (zincate), then H2S',ar:'NaOH بزيادة (زنكات)، وبعدين H2S'},{en:'White ZnS confirms Zn{2+}',ar:'راسب أبيض ZnS يؤكد Zn{2+}'},P('W')]]},
 {g:'V',ions:'Ba{2+}, Sr{2+}, Ca{2+}',steps:[
  [{en:'Dissolve the carbonate ppt in acetic acid',ar:'دوّب راسب الكربونات في حمض الأسيتيك'},{en:'Clear solution of the three ions',ar:'محلول رايق فيه الأيونات الثلاثة'},S('CL')],
  [{en:'Add K2CrO4',ar:'ضيف K2CrO4'},{en:'Yellow BaCrO4 confirms Ba{2+}',ar:'راسب أصفر BaCrO4 يؤكد Ba{2+}'},P('Y')],
  [{en:'Liquid + saturated CaSO4',ar:'السائل + CaSO4 مشبع'},{en:'White SrSO4 confirms Sr{2+}',ar:'راسب أبيض SrSO4 يؤكد Sr{2+}'},P('W')],
  [{en:'Last liquid + ammonium oxalate',ar:'آخر سائل + أوكسالات الأمونيوم'},{en:'White calcium oxalate confirms Ca{2+}',ar:'راسب أبيض أوكسالات الكالسيوم يؤكد Ca{2+}'},P('W')]]}
];
const TECHNIQUES=[
 {en:'Stir well after every reagent before you decide anything',ar:'قلّب كويس بعد كل كاشف قبل ما تحكم على أي حاجة'},
 {en:'Is precipitation complete? Centrifuge and add one more drop to the clear liquid',ar:'الترسيب خلص؟ اعمل طرد مركزي وضيف نقطة كمان على السائل الرايق'},
 {en:'Take the supernatant with a dropper held below the surface, tube slanted',ar:'اسحب السائل الرايق بقطارة تحت السطح والأنبوبة مايلة'},
 {en:'Wash the ppt: a few drops of water, mix, centrifuge, throw the washings away',ar:'اغسل الراسب: نقط مية، قلّب، طرد مركزي، وارمي مية الغسيل'},
 {en:'Heat below boiling in a water bath, not in the flame',ar:'سخّن تحت الغليان في حمام مائي، مش على اللهب'},
 {en:'Read litmus paper while it is still wet',ar:'اقرا ورقة عباد الشمس وهي لسه مبلولة'}];

/* [COURSE-EXTRACTS]  تحضير المستخلصات (فصل 3) */
const EXTRACTS=[
 {name:{en:'Water extract (W.E.)',ar:'المستخلص المائي (W.E.)'},when:{en:'For acetates, nitrites, nitrates and thiosulphates (all soluble in water)',ar:'للخلات والنيتريت والنترات والثيوكبريتات (كلهم بيدوبوا في المية)'},
  how:{en:'Boil 1–2 g of the mixture with 10–15 mL distilled water for a minute or two, then filter. The filtrate is the W.E.',ar:'اغلي 1–2 جم من الخليط مع 10–15 مل مية مقطرة دقيقة أو اتنين، وبعدين رشّح. الراشح هو المستخلص المائي.'}},
 {name:{en:'Sodium carbonate extract (S.E.)',ar:'مستخلص كربونات الصوديوم (S.E.)'},when:{en:'When the salt does not dissolve in water. Used for most anions, but NOT for carbonate (you added carbonate yourself)',ar:'لما الملح مبيدوبش في المية. بيُستخدم لأغلب الأنيونات، لكن مش للكربونات (انت اللي ضفت الكربونات)'},
  how:{en:'Heat 0.5–1 g of powdered mixture with 1–2 g Na2CO3 and 5–10 mL water for 5–10 minutes, stirring. Cool and filter. The filtrate is the S.E.',ar:'سخّن 0.5–1 جم من الخليط المطحون مع 1–2 جم Na2CO3 و5–10 مل مية لمدة 5–10 دقايق وانت بتقلّب. برّد ورشّح. الراشح هو مستخلص كربونات الصوديوم.'}},
 {name:{en:'Original solution (O.S.)',ar:'المحلول الأصلي (O.S.)'},when:{en:'For the cation (basic radical) tests',ar:'لكشوف الكاتيونات (الشقوق القاعدية)'},
  how:{en:'Dissolve a little of the salt in water (and acid if needed)',ar:'دوّب شوية من الملح في مية (وحمض لو احتاج)'}}];

/* [COURSE-QUESTIONS]  بنك أسئلة الكتاب — [question, options, right index, chapter] */
const BOOKQ=[
 [{en:'Most appropriate attire in the lab?',ar:'أنسب لبس في المعمل؟'},[{en:'T-shirt and shorts',ar:'تيشيرت وشورت'},{en:'Lab coat, goggles and closed shoes',ar:'بالطو ونضارة وجزمة مقفولة'},{en:'Long flowing dress',ar:'فستان طويل واسع'},{en:'Sandals',ar:'صندل'}],1,1],
 [{en:'When should you wear gloves?',ar:'إمتى تلبس جوانتي؟'},[{en:'Only with dangerous chemicals',ar:'مع المواد الخطرة بس'},{en:'Only with sharp objects',ar:'مع الحاجات الحادة بس'},{en:'Always when working in the lab',ar:'دايمًا وانت بتشتغل في المعمل'},{en:'Gloves are optional',ar:'الجوانتي اختياري'}],2,1],
 [{en:'You spill a chemical on yourself. What do you do?',ar:'وقعت مادة كيميائية عليك. تعمل إيه؟'},[{en:'Wait until the end of the experiment',ar:'تستنى لآخر التجربة'},{en:'Clean it at once and tell the supervisor',ar:'تنضفها فورًا وتبلّغ المشرف'},{en:'Ignore small spills',ar:'تتجاهلها لو صغيرة'},{en:'Ask someone else to clean it',ar:'تخلي حد تاني ينضفها'}],1,1],
 [{en:'Before an experiment it is essential to:',ar:'قبل التجربة لازم:'},[{en:'Read the procedure and hazards',ar:'تقرا الخطوات والمخاطر'},{en:'Check your phone',ar:'تشوف موبايلك'},{en:'Wear the coat inside out',ar:'تلبس البالطو بالمقلوب'},{en:'Work without supervision',ar:'تشتغل من غير إشراف'}],0,1],
 [{en:'Which is NOT appropriate in the lab?',ar:'أنهي حاجة مش مناسبة في المعمل؟'},[{en:'Running to finish quickly',ar:'تجري عشان تخلص بسرعة'},{en:'Keeping the bench tidy',ar:'تخلي البنش نضيف'},{en:'Keeping food away',ar:'تبعد الأكل'},{en:'Following safety rules',ar:'تمشي على قواعد الأمان'}],0,1],
 [{en:'You do not understand a step. You should:',ar:'مش فاهم خطوة. تعمل إيه؟'},[{en:'Do your best anyway',ar:'تكمل وخلاص'},{en:'Ask a lab mate',ar:'تسأل زميلك'},{en:'Ask the instructor or supervisor',ar:'تسأل المعيد أو المشرف'},{en:'Skip the step',ar:'تتخطى الخطوة'}],2,1],
 [{en:'How do you handle broken glass?',ar:'تتعامل إزاي مع الزجاج المكسور؟'},[{en:'Pick it up with bare hands',ar:'تلمه بإيدك'},{en:'Tongs or brush and dustpan, into the glass bin',ar:'ملقط أو فرشة وجاروف، في سلة الزجاج'},{en:'Kick it under the bench',ar:'تزقه تحت البنش'},{en:'Leave it for someone else',ar:'تسيبه لحد تاني'}],1,1],
 [{en:'There is a fire in the lab. You should:',ar:'في حريقة في المعمل. تعمل إيه؟'},[{en:'Put it out with water yourself',ar:'تطفيها بمية بنفسك'},{en:'Leave at once and alert others',ar:'تخرج فورًا وتنبّه الباقيين'},{en:'Move chemicals away from it',ar:'تبعد الكيماويات عنها'},{en:'Ignore it if small',ar:'تتجاهلها لو صغيرة'}],1,1],
 [{en:'With no external forces, the shape of a drop is set by its:',ar:'من غير قوى خارجية، شكل النقطة بيحدده:'},[{en:'Surface tension',ar:'التوتر السطحي'},{en:'Density',ar:'الكثافة'},{en:'Viscosity',ar:'اللزوجة'},{en:'Air temperature',ar:'حرارة الهوا'}],0,2],
 [{en:'Raindrops are spherical because of:',ar:'نقط المطر كروية بسبب:'},[{en:'Capillarity',ar:'الخاصية الشعرية'},{en:'Surface tension',ar:'التوتر السطحي'},{en:'Downward motion',ar:'الحركة لتحت'},{en:'Gravity',ar:'الجاذبية'}],1,2],
 [{en:'Work to blow a soap bubble from diameter D to 2D (surface tension T):',ar:'الشغل لنفخ فقاعة صابون من قطر D لـ 2D (توتر سطحي T):'},[{en:'2πD²T',ar:'2πD²T'},{en:'4πD²T',ar:'4πD²T'},{en:'6πD²T',ar:'6πD²T'},{en:'8πD²T',ar:'8πD²T'}],2,2],
 [{en:'Water rises 0.1 m in a capillary. On a satellite in orbit it rises:',ar:'المية بتطلع 0.1 م في أنبوبة شعرية. على قمر صناعي في المدار بتطلع:'},[{en:'0.1 m',ar:'0.1 م'},{en:'9.8 m',ar:'9.8 م'},{en:'0.98 m',ar:'0.98 م'},{en:'The full length of the tube',ar:'طول الأنبوبة كلها'}],3,2],
 [{en:'At the critical temperature, surface tension is:',ar:'عند درجة الحرارة الحرجة، التوتر السطحي:'},[{en:'Zero',ar:'صفر'},{en:'Unchanged',ar:'زي ما هو'},{en:'Cannot be found',ar:'مينفعش يتحدد'},{en:'Infinite',ar:'ما لا نهاية'}],0,2],
 [{en:'Heating a liquid makes its viscosity:',ar:'تسخين السائل بيخلي لزوجته:'},[{en:'Decrease',ar:'تقل'},{en:'Increase',ar:'تزيد'},{en:'Stay the same',ar:'تفضل زي ما هي'},{en:'Become zero',ar:'تبقى صفر'}],0,2],
 [{en:'Which is NOT an acidic radical?',ar:'أنهي واحد مش شق حامضي؟'},[{en:'Chloride (Cl⁻)',ar:'كلوريد (Cl⁻)'},{en:'Sulphate (SO₄²⁻)',ar:'كبريتات (SO₄²⁻)'},{en:'Sodium (Na⁺)',ar:'صوديوم (Na⁺)'},{en:'Nitrate (NO₃⁻)',ar:'نترات (NO₃⁻)'}],2,3],
 [{en:'Which oxide is the most acidic?',ar:'أنهي أكسيد الأكثر حمضية؟'},[{en:'Cl₂O₇',ar:'Cl₂O₇'},{en:'P₄O₁₀',ar:'P₄O₁₀'},{en:'SO₃',ar:'SO₃'},{en:'B₂O₃',ar:'B₂O₃'}],0,3],
 [{en:'Which substance is a mixture?',ar:'أنهي مادة مخلوط؟'},[{en:'Seawater',ar:'مية البحر'},{en:'Copper',ar:'النحاس'},{en:'Water',ar:'المية'},{en:'Salt',ar:'الملح'}],0,3],
 [{en:'The group reagent of basic group II is:',ar:'كاشف المجموعة الثانية القاعدية هو:'},[{en:'Dilute HCl',ar:'HCl مخفف'},{en:'Dilute HCl + H₂S',ar:'HCl مخفف + H₂S'},{en:'NH₄Cl + NH₄OH',ar:'NH₄Cl + NH₄OH'},{en:'(NH₄)₂CO₃',ar:'(NH₄)₂CO₃'}],1,4],
 [{en:'Why is HCl added with H₂S in group II?',ar:'ليه بنضيف HCl مع H₂S في المجموعة الثانية؟'},[{en:'To raise S²⁻',ar:'عشان يزود S²⁻'},{en:'Common ion effect lowers S²⁻',ar:'تأثير الأيون المشترك بيقلل S²⁻'},{en:'To dissolve the ppt',ar:'عشان يدوّب الراسب'},{en:'To colour the solution',ar:'عشان يلوّن المحلول'}],1,4],
 [{en:'Ammonia separates AgCl from Hg₂Cl₂ because:',ar:'النشادر بيفصل AgCl عن Hg₂Cl₂ لأن:'},[{en:'Only Ag⁺ forms a soluble complex with NH₃',ar:'Ag⁺ بس بيكوّن متراكب ذائب مع NH₃'},{en:'AgCl is black',ar:'AgCl لونه أسود'},{en:'Hg₂Cl₂ dissolves in water',ar:'Hg₂Cl₂ بيدوب في المية'},{en:'NH₃ is an acid',ar:'NH₃ حمض'}],0,5],
 [{en:'Dense white fumes in group II separation show that:',ar:'الدخان الأبيض الكثيف في فصل المجموعة الثانية معناه:'},[{en:'HNO₃ has been removed',ar:'إن HNO₃ اتشال'},{en:'Lead has gone',ar:'إن الرصاص خلص'},{en:'Copper is present',ar:'إن في نحاس'},{en:'The tube is cracked',ar:'إن الأنبوبة مشروخة'}],0,5]
];

/* [COURSE-GLOSSARY]  القاموس */
const GLOSSARY=[
 ['Precipitate (ppt)','راسب','A solid that forms in a solution'],['Supernatant','السائل الطافي (الرايق)','The clear liquid above a precipitate after centrifuging'],
 ['Filtrate','الراشح','The liquid that passes through the filter paper'],['Centrifuge','جهاز الطرد المركزي','Spins tubes fast so the solid packs at the bottom'],
 ['Effervescence','فوران','Bubbles of gas leaving a liquid'],['Preliminary test','كشف مبدئي','A first quick test that points to a group'],
 ['Confirmatory test (C.T.)','كشف تأكيدي','A test that proves one radical is present'],['Group reagent','كاشف المجموعة','The reagent that separates one whole group'],
 ['Water extract (W.E.)','المستخلص المائي','Salt boiled with water and filtered'],['Sodium carbonate extract (S.E.)','مستخلص كربونات الصوديوم','Salt boiled with Na₂CO₃ to bring insoluble anions into solution'],
 ['Original solution (O.S.)','المحلول الأصلي','The salt dissolved in water (and acid) for cation tests'],['Solubility product (Ksp)','حاصل الإذابة','How much of a salt can dissolve; small Ksp = precipitates easily'],
 ['Common ion effect','تأثير الأيون المشترك','Adding an ion already in the equilibrium pushes it back'],['Buffer','محلول منظم','Keeps the pH nearly constant'],
 ['Complex ion','أيون متراكب','A metal ion bound to molecules or ions, e.g. [Cu(NH₃)₄]²⁺'],['Amphoteric','متردد','Dissolves in both acid and excess base, e.g. Al(OH)₃, Zn(OH)₂'],
 ['Aqua regia','الماء الملكي','Conc. HCl + conc. HNO₃ (3:1)'],['Flame test','كشف اللهب','A metal colours the Bunsen flame'],
 ['Semimicro analysis','التحليل شبه الدقيق','About 0.05 g of substance and 1 mL of solution'],['Meniscus','السطح الهلالي','The curved surface of a liquid; read the lowest point'],
 ['Density','الكثافة','Mass ÷ volume'],['Viscosity','اللزوجة','Resistance of a liquid to flow'],['Terminal velocity','السرعة الحدية','Constant speed when gravity, buoyancy and drag balance'],
 ['Surface tension','التوتر السطحي','Force per length on a liquid surface (N/m)'],['Capillary action','الخاصية الشعرية','A liquid rising in a thin tube'],
 ['Cohesive force','قوة التماسك','Attraction between like molecules'],['Adhesive force','قوة التلاصق','Attraction between unlike molecules'],
 ['MSDS','نشرة بيانات الأمان','Safety data sheet of a chemical'],['PPE','معدات الوقاية الشخصية','Coat, goggles, gloves'],['Fume hood','الشفاط','A ventilated cabinet for hazardous work']
];

const GLOSS_AR=['مادة صلبة بتتكون جوه المحلول','السائل الرايق فوق الراسب بعد الطرد المركزي','السائل اللي بيعدي من ورقة الترشيح','بيلف الأنابيب بسرعة فالصلب يتجمع تحت',
 'فقاعات غاز طالعة من السائل','كشف سريع أول بيدلك على المجموعة','كشف بيثبت إن شق معين موجود','الكاشف اللي بيفصل مجموعة كاملة',
 'الملح متغلي في مية ومتفلتر','الملح متغلي مع Na₂CO₃ عشان الأنيونات اللي مبتدوبش تدوب','الملح مدوب في مية (وحمض) لكشوف الكاتيونات','قد إيه الملح بيدوب؛ Ksp صغير = بيترسب بسهولة',
 'إضافة أيون موجود أصلًا في الاتزان بترجّعه لورا','بيحافظ على الـ pH ثابت تقريبًا','أيون فلز مرتبط بجزيئات أو أيونات، زي [Cu(NH₃)₄]²⁺','بيدوب في الحمض وفي زيادة القلوي، زي Al(OH)₃ وZn(OH)₂',
 'HCl مركز + HNO₃ مركز (3:1)','الفلز بيلوّن لهب بنزن','حوالي 0.05 جم من المادة و1 مل محلول','سطح السائل المنحني؛ اقرا أوطى نقطة',
 'الكتلة ÷ الحجم','مقاومة السائل للسريان','سرعة ثابتة لما الجاذبية والطفو والسحب يتساووا',
 'قوة لكل وحدة طول على سطح السائل (نيوتن/متر)','السائل بيطلع في أنبوبة رفيعة','تجاذب بين جزيئات من نفس النوع','تجاذب بين جزيئات مختلفة',
 'نشرة بيانات الأمان للمادة','بالطو ونضارة وجوانتي','دولاب عليه شفاط للشغل الخطر'];

/* [COURSE-PAIRS]  شقوق بتتلخبط — used by the "confusing pairs" trainer */
const PAIRS=[['Ca{2+}','Sr{2+}','Ba{2+}'],['Co{2+}','Ni{2+}'],['Pb{2+}','Ag{+}','Hg2{2+}'],['Cl{-}','Br{-}','I{-}'],['Fe{2+}','Fe{3+}'],['NO3{-}','NO2{-}'],
 ['PO4{3-}','BO3{3-}','SO4{2-}'],['Sn{2+}','Sn{4+}'],['Hg2{2+}','Hg{2+}'],['Al{3+}','Zn{2+}'],['Na{+}','K{+}'],['Mn{2+}','Zn{2+}']];
