/* =====================================================================
   [TEXT]  كل كلام الموقع بالعربي والإنجليزي + ترجمة المذكرات
   - UI words:  U.en / U.ar  (use u('key') in code)
   - Chemistry notes are written in English in js/data.js and translated
     here phrase by phrase (PH), so you only write a radical once.
   ===================================================================== */

let AR=false; // true = Arabic page

/* [TEXT-UI]  كلام الأزرار والعناوين — buttons, labels, messages */
const U={
 en:{btn:'عربي',
  mmRoot:'Unknown salt',mmAcid:'Acidic radicals',mmBase:'Basic radicals',
  statR:'radicals covered',statT:'confirmatory tests',statC:'result colours',
  obs:'Observation',ct:'Confirmatory tests',onSoln:'added to the salt solution',
  acid:'Acidic',base:'Basic',s1:'Step 1',s2:'Step 2 · add dil. HCl to the white ppt',
  search:'Search tests',colours:'Filter by result colour',allColours:'All colours',noMatch:'No tests match your search.',inGroup:'in',
  acidS:'Acidic sample',baseS:'Basic sample',newS:'New sample',hint:'Hint',sample:'Unknown sample',sAcid:'contains one acidic radical',sBase:'contains one basic radical',
  intro:'Add a reagent from the shelf. Each test uses a fresh portion of the sample.',shelf:'Reagent shelf',grpR:'Group reagents (use in order)',ctR:'Confirmatory reagents',onSolid:'on the solid',
  nb:'Lab notebook',nbEmpty:'No experiments yet. Every result you see is recorded here.',ansQ:'Which radical is in the sample?',rightLab:'Correct! Solved in',exps:'experiments',
  wrongA:'Not this one. Look at your results again.',reveal:'Show answer',revealed:'The sample contained',solvedL:'Solved',
  orderWarn:'Use the group reagents in order. This one is only added after the earlier groups test negative, and your sample reacts earlier in the scheme.',
  hintNext:'Try the next group reagent in order:',hintCT:'Group {g} is positive. Now try its confirmatory reagents:',hintDone:'You have run the key tests. Compare your notebook with the test guide.',
  eqNote:'Phosphate and borate give the same results in these notes, so either answer counts.',
  quizQ:'Which radical gives this result?',next:'Next question',right:'Correct',wrong:'Not quite. The answer is',scoreL:'Score',
  dark:'Switch to dark mode',light:'Switch to light mode',langLabel:'التبديل إلى العربية',
  equations:'Equations',listen:'Listen',share:'Share',report:'Report a mistake',why:'Why?',copied:'Link copied',book:'Book'},
 ar:{btn:'English',
  mmRoot:'ملح مجهول',mmAcid:'الشقوق الحامضية',mmBase:'الشقوق القاعدية',
  statR:'شقًا مشروحًا',statT:'كشفًا تأكيديًا',statC:'لونًا للنتائج',
  obs:'الملاحظة',ct:'الكشوف التأكيدية',onSoln:'تُضاف إلى محلول الملح',
  acid:'الحامضية',base:'القاعدية',s1:'الخطوة 1',s2:'الخطوة 2 · أضف HCl المخفف إلى الراسب الأبيض',
  search:'ابحث في الكشوف',colours:'فلتر بلون النتيجة',allColours:'كل الألوان',noMatch:'لا توجد كشوف مطابقة للبحث.',inGroup:'في',
  acidS:'عينة شق حامضي',baseS:'عينة شق قاعدي',newS:'عينة جديدة',hint:'تلميح',sample:'عينة مجهولة',sAcid:'تحتوي على شق حامضي واحد',sBase:'تحتوي على شق قاعدي واحد',
  intro:'أضف كاشفًا من الرف. كل تجربة تُجرى على جزء جديد من العينة.',shelf:'رف الكواشف',grpR:'كواشف المجموعات (بالترتيب)',ctR:'الكواشف التأكيدية',onSolid:'على الملح الصلب',
  nb:'كراسة المعمل',nbEmpty:'لم تُجرَ أي تجربة بعد. تُسجَّل هنا كل نتيجة تراها.',ansQ:'ما الشق الموجود في العينة؟',rightLab:'إجابة صحيحة! حللتها في',exps:'تجارب',
  wrongA:'ليس هذا الشق. راجع نتائج تجاربك.',reveal:'أظهر الإجابة',revealed:'كانت العينة تحتوي على',solvedL:'المحلولة',
  orderWarn:'استخدم كواشف المجموعات بالترتيب. هذا الكاشف يُضاف فقط بعد أن تعطي المجموعات السابقة نتيجة سالبة، وعينتك تتفاعل في مرحلة أسبق.',
  hintNext:'جرّب كاشف المجموعة التالي بالترتيب:',hintCT:'المجموعة {g} موجبة. جرّب الآن الكواشف التأكيدية الخاصة بها:',hintDone:'أجريت الكشوف الأساسية. قارن كراستك بدليل الكشوف.',
  eqNote:'الفوسفات والبورات يعطيان النتائج نفسها في هذه المذكرات، لذا تُقبل أي منهما.',
  quizQ:'أي شق يعطي هذه النتيجة؟',next:'السؤال التالي',right:'إجابة صحيحة',wrong:'إجابة غير صحيحة. الإجابة هي',scoreL:'النتيجة',
  dark:'التبديل إلى الوضع الداكن',light:'التبديل إلى الوضع الفاتح',langLabel:'Switch to English',
  equations:'المعادلات',listen:'استمع',share:'مشاركة',report:'لقيت غلطة؟',why:'ليه؟',copied:'اتنسخ اللينك',book:'الكتاب'}
};

/* [TEXT-EXTRAS]  settings, sharing, tour, what's new, shortcuts (used by js/extras.js) */
/* [TEXT-STUDY]  words of the Study section (js/study.js) and the Course section (js/course.js) */
Object.assign(U.en,{tExam:'Exam',tQuiz:'Quiz',tFlash:'Flashcards',tMistakes:'My mistakes',tPairs:'Confusing pairs',tProgress:'My progress',tToday:'Question of the day',tSheet:'Revision sheet',tGloss:'Glossary',
 qmResult:'Which radical?',qmReverse:'Which result?',qmGroup:'Which group?',qmBook:'Book questions',qmTimed:'60 seconds',allR:'All',streak:'In a row',
 timeUp:"Time's up! Correct answers:",timedIntro:'Answer as many as you can in 60 seconds.',best:'Your best',start60:'Start',revQ:'What do you see?',grpQ:'Which group is this radical in?',
 fromBook:'From the course book (Chm1103)',openCard:'Open the card',flWhich:'Which radical is it?',flWhat:'What does it give?',flBox:'Box',flKnown:'known well',flFlip:'Flip the card',
 flKnew:'I knew it',flAgain:'Not yet',flTap:'Think of the answer, then tap the card.',noMistakes:'No mistakes yet. Wrong quiz answers are saved here so you can try them again.',
 clearAll:'Clear all',retry:'Try again',pairQuiz:'Quiz me on these',accuracy:'accuracy',practised:'radicals practised',labSolved:'lab samples solved',bestStreak:'best streak',bestExam:'best exam',
 resetProg:'Reset my progress',todayP:'Everyone gets the same question today. Come back tomorrow for a new one.',comeBack:'Come back tomorrow',print:'Print',
 thGroup:'Group',thRadical:'Radical',thKey:'Key test',glossFind:'Find a term…',exTitle:'Practical exam',
 exIntro:'Like the real practical: you get one salt. Find its acidic radical, then its basic radical, then write the formula of the salt. You get a lab sheet at the end.',
 exTime:'Time',min:'min',exStart:'Start the exam',lastExams:'Your last exams',exA:'Acidic radical (anion)',exC:'Basic radical (cation)',exPick:'Your answer',
 exFormula:'Formula of the salt',exFormulaP:'Balance the charges of the cation and the anion.',exSubmit:'Submit',exResult:'Your result',exUsed:'time used',
 thExp:'Experiment',thObs:'Observation',thInf:'Inference',exAgain:'New exam',
 cSafety:'Safety (ch. 1)',cMeasure:'Measurements (ch. 2)',cSeparate:'Separation (ch. 5)',cTech:'Extracts and techniques',cDo:'Do',cDont:"Don't",
 cExtracts:'Preparing the extracts (ch. 3)',cCheck:'Safe or not?',cCheckP:'Decide for each one. Your score shows when you finish.',cSafe:'Safe',cUnsafe:'Not safe',cTable:'Densities to identify the solid'});
Object.assign(U.ar,{tExam:'امتحان',tQuiz:'كويز',tFlash:'كروت مراجعة',tMistakes:'أخطائي',tPairs:'شقوق بتتلخبط',tProgress:'تقدمي',tToday:'سؤال اليوم',tSheet:'ملخص المراجعة',tGloss:'القاموس',
 qmResult:'أنهي شق؟',qmReverse:'أنهي نتيجة؟',qmGroup:'أنهي مجموعة؟',qmBook:'أسئلة الكتاب',qmTimed:'60 ثانية',allR:'الكل',streak:'ورا بعض',
 timeUp:'الوقت خلص! الإجابات الصح:',timedIntro:'جاوب على أكبر عدد في 60 ثانية.',best:'أحسن نتيجة ليك',start60:'ابدأ',revQ:'هتشوف إيه؟',grpQ:'الشق ده في أنهي مجموعة؟',
 fromBook:'من كتاب المنهج (Chm1103)',openCard:'افتح الكارت',flWhich:'ده أنهي شق؟',flWhat:'بيدي إيه؟',flBox:'الصندوق',flKnown:'حافظهم كويس',flFlip:'اقلب الكارت',
 flKnew:'عرفتها',flAgain:'لسه',flTap:'فكّر في الإجابة، وبعدين دوس على الكارت.',noMistakes:'مفيش أخطاء لسه. أي إجابة غلط في الكويز بتتحفظ هنا عشان تجربها تاني.',
 clearAll:'امسح الكل',retry:'جرّب تاني',pairQuiz:'اختبرني فيهم',accuracy:'نسبة الصح',practised:'شق اتدربت عليه',labSolved:'عينة حليتها في المعمل',bestStreak:'أطول سلسلة صح',bestExam:'أحسن امتحان',
 resetProg:'ابدأ تقدمي من الأول',todayP:'كل الناس عندهم نفس السؤال النهارده. ارجع بكرة لسؤال جديد.',comeBack:'ارجع بكرة',print:'اطبع',
 thGroup:'المجموعة',thRadical:'الشق',thKey:'أهم كشف',glossFind:'دوّر على مصطلح…',exTitle:'امتحان عملي',
 exIntro:'زي العملي بالظبط: هتاخد ملح واحد. حدد الشق الحامضي، وبعدين الشق القاعدي، وبعدين اكتب صيغة الملح. وفي الآخر هتاخد ورقة التقرير.',
 exTime:'الوقت',min:'دقيقة',exStart:'ابدأ الامتحان',lastExams:'آخر امتحاناتك',exA:'الشق الحامضي (أنيون)',exC:'الشق القاعدي (كاتيون)',exPick:'إجابتك',
 exFormula:'صيغة الملح',exFormulaP:'وازن شحنات الكاتيون والأنيون.',exSubmit:'سلّم',exResult:'نتيجتك',exUsed:'الوقت اللي خدته',
 thExp:'التجربة',thObs:'الملاحظة',thInf:'الاستنتاج',exAgain:'امتحان جديد',
 cSafety:'الأمان (فصل 1)',cMeasure:'القياسات (فصل 2)',cSeparate:'فصل المخاليط (فصل 5)',cTech:'المستخلصات والتقنيات',cDo:'اعمل',cDont:'متعملش',
 cExtracts:'تحضير المستخلصات (فصل 3)',cCheck:'آمن ولا لأ؟',cCheckP:'قرّر في كل موقف. نتيجتك هتظهر لما تخلص.',cSafe:'آمن',cUnsafe:'مش آمن',cTable:'الكثافات عشان تعرف المادة'});
Object.assign(U.en,{present:'Projector mode',presentOff:'Exit projector mode'});
Object.assign(U.ar,{present:'وضع العرض',presentOff:'خروج من وضع العرض'});
Object.assign(U.en,{close:'Close',done:'Done',tnext:'Next',skip:'Skip',noVoice:'Your browser cannot read aloud',
  reportMsg:'A note about {x} on the Salt Analysis site: ',settings:'Settings',textSize:'Text size',small:'Small',normal:'Normal',large:'Large',
  sound:'Sounds and vibration',on:'On',off:'Off',tourAgain:'Show the tour',keys:'Keyboard shortcuts',shareSite:'Share the site',install:'Install as an app',
  scanQR:'Scan with a phone camera to open the site',newTitle:"What's new",
  kMap:'Map',kLab:'Lab',kTests:'Test guide',kStudy:'Study',kCourse:'Course',kDev:'Developer',kLang:'عربي / English',kTheme:'Dark / light',
  news:['All 5 chapters of the course book: safety, measurements, acidic and basic radicals, separation of mixtures',
    'New radicals from the book: acetate, fluoride, oxalate and the whole of group VI',
    'Exam mode, flashcards, mistakes notebook, progress and the question of the day',
    'Works without internet and installs like an app','Listen to any card, share it, or report a mistake'],
  tour:[['#map','The whole scheme on one map','Start here: every group and radical. Tap any radical to open its tests.'],
    ['#lab','Try it yourself','You get an unknown sample. Add reagents, watch the tube, and name the radical.'],
    ['#tests','Every test, drawn','Pick a group, search by name, reagent or colour. Every card has the equations and a "Listen" button.'],
    ['#study','Study and exam mode','Quiz, flashcards, your mistakes, and a full practical exam with a timer.']]});
Object.assign(U.ar,{close:'إغلاق',done:'تمام',tnext:'التالي',skip:'تخطي',noVoice:'المتصفح ده مش بيقرا بصوت',
  reportMsg:'ملاحظة على {x} في موقع تحليل الأملاح: ',settings:'الإعدادات',textSize:'حجم الخط',small:'صغير',normal:'عادي',large:'كبير',
  sound:'الأصوات والاهتزاز',on:'شغال',off:'مقفول',tourAgain:'اعرض الجولة',keys:'اختصارات الكيبورد',shareSite:'شارك الموقع',install:'ثبّته كتطبيق',
  scanQR:'صوّر الكود بكاميرا الموبايل يفتحلك الموقع',newTitle:'الجديد',
  kMap:'الخريطة',kLab:'المعمل',kTests:'دليل الكشوف',kStudy:'المذاكرة',kCourse:'المنهج',kDev:'المطور',kLang:'عربي / English',kTheme:'فاتح / غامق',
  news:['فصول كتاب المنهج الخمسة كلها: الأمان، القياسات، الشقوق الحامضية والقاعدية، فصل المخاليط',
    'شقوق جديدة من الكتاب: الخلات والفلوريد والأوكسالات والمجموعة السادسة كاملة',
    'وضع الامتحان، كروت المراجعة، كراسة الأخطاء، التقدم، وسؤال اليوم',
    'بيشتغل من غير نت وبيتثبت كتطبيق','استمع لأي كارت، شاركه، أو بلّغ عن غلطة'],
  tour:[['#map','التحليل كله في خريطة','ابدأ من هنا: كل المجموعات والشقوق. دوس على أي شق يفتحلك كشوفه.'],
    ['#lab','جرّب بنفسك','هتاخد عينة مجهولة، تضيف كواشف، تشوف اللي بيحصل في الأنبوبة، وتحدد الشق.'],
    ['#tests','كل كشف مرسوم','اختار مجموعة، أو ابحث بالاسم أو الكاشف أو اللون. كل كارت فيه المعادلات وزرار «استمع».'],
    ['#study','المذاكرة ووضع الامتحان','كويز، كروت مراجعة، أخطاءك، وامتحان عملي كامل بالوقت.']]});
const u=k=>U[AR?'ar':'en'][k];
const arrow=()=>AR?'←':'→';

/* [TEXT-HAZARDS]  علامات الخطر على زجاجات الكواشف (فصل 1: الأمان) */
const HZ={cor:['Corrosive','كاوي'],tox:['Toxic','سام'],irr:['Irritant','مُهيّج'],oxi:['Oxidiser','مؤكسد'],fla:['Flammable','قابل للاشتعال']};
const hzName=k=>HZ[k][AR?1:0];

/* [TEXT-COLORS]  أسماء الألوان بالعربي */
const CAR={W:'أبيض',YW:'أبيض مصفر',Y:'أصفر',PB:'بني باهت',BR:'بني',BF:'بني فاتح',RB:'أحمر بني',RBr:'بني محمر',BB:'أسود مائل للبني',
 O:'برتقالي',OR:'أحمر برتقالي',R:'أحمر',BL:'أحمر دموي',G:'أخضر',DG:'أخضر داكن',LB:'أزرق باهت',B:'أزرق',V:'بنفسجي',P:'بنفسجي (برمنجنات)',
 K:'أسود',GR:'رمادي',CL:'عديم اللون',BRK:'لهب أحمر طوبي',CR:'لهب أحمر قرمزي',AG:'لهب أخضر تفاحي',
 LY:'أصفر كناري',SC:'أحمر قرمزي',DR:'أحمر غامق',GG:'رمادي مخضر',DB:'أزرق غامق',PRB:'أزرق بروسيا',GW:'أبيض رمادي',MK:'معكّر (لبني)',GY:'لهب أصفر ذهبي',VF:'لهب بنفسجي',BU:'لهب أزرق'};
const colourName=k=>AR?CAR[k]:C[k][1];

/* [TEXT-NAMES]  أسماء الشقوق بالعربي */
const NAME={'Carbonate / Bicarbonate':'كربونات / بيكربونات',Carbonate:'كربونات',Bicarbonate:'بيكربونات',Nitrite:'نيتريت',Sulphide:'كبريتيد',
 'Sulphite / Thiosulphate':'كبريتيت / ثيوكبريتات',Sulphite:'كبريتيت',Thiosulphate:'ثيوكبريتات',
 Chloride:'كلوريد',Bromide:'بروميد',Iodide:'يوديد',Nitrate:'نترات',Phosphate:'فوسفات',Borate:'بورات',Sulphate:'كبريتات',Lead:'رصاص',Silver:'فضة',
 Mercurous:'زئبق (I)','Copper / Cupric':'نحاس (II)',Mercuric:'زئبق (II)',Bismuth:'بزموت',Cadmium:'كادميوم',Stannous:'قصدير (II)',Stannic:'قصدير (IV)',
 Antimony:'أنتيمون',Arsenic:'زرنيخ',Aluminium:'ألومنيوم',Chromium:'كروم',Ferrous:'حديد (II)',Ferric:'حديد (III)',Zinc:'خارصين',Manganese:'منجنيز',
 Cobalt:'كوبالت',Nickel:'نيكل',Calcium:'كالسيوم',Strontium:'سترونشيوم',Barium:'باريوم',
 Acetate:'خلات (أسيتات)',Fluoride:'فلوريد',Oxalate:'أوكسالات',Magnesium:'ماغنسيوم',Sodium:'صوديوم',Potassium:'بوتاسيوم',Ammonium:'أمونيوم'};

/* [TEXT-LABELS]  الكلام الصغير تحت الأنابيب */
const LBL={cold:'على البارد',heat:'بالتسخين',boil:'بالغليان',after:'بعد الإضافة',first:'في البداية',later:'لاحقًا','in air':'في الهواء',
 ring:'الحلقة',shaken:'بعد الرج','more Sn²⁺':'بزيادة Sn²⁺','+ HCl':'+ HCl',excess:'بزيادة',more:'بزيادة',NaOH:'NaOH',NH3:'NH3',HNO3:'HNO3','Bi(OH)3':'Bi(OH)3',stannite:'الستانيت'};

/* [TEXT-PHRASES]  ترجمة جمل المذكرات — add a pair here when you add a new result in data.js */
const PH=[
 ['Strong effervescence','فوران شديد'],['colourless gas with bad smell','غاز عديم اللون كريه الرائحة'],['colourless gas with pungent odour','غاز عديم اللون نفاذ الرائحة'],
 ['colourless gas','غاز عديم اللون'],['rotten egg smell','رائحة البيض الفاسد'],['pungent','نفاذ الرائحة'],['yellowish white S ppt only with','راسب كبريت أبيض مصفر مع'],
 ['with yellowish white ppt of S','مع راسب كبريت أبيض مصفر'],
 ['No ppt in cold, white ppt on heating','لا يتكون راسب على البارد، ويتكون راسب أبيض بالتسخين'],['Brown fumes','أبخرة بنية'],
 ['Brown ring formed at the interface of the two layers','تتكون حلقة بنية عند السطح الفاصل بين الطبقتين'],['Brown ring test:','كشف الحلقة البنية:'],['Brown ring','حلقة بنية'],
 ['Pale brown fumes','أبخرة بنية باهتة'],['Pale brown','بني باهت'],['Purple colour of permanganate disappears','يزول اللون البنفسجي للبرمنجنات'],
 ['Permanganate colour disappears','يزول لون البرمنجنات'],['Colour disappears','يزول اللون'],['(confirms','(تأكيد'],['Black ppt','راسب أسود'],
 ['Yellowish white ppt','راسب أبيض مصفر'],['White ppt turns black on boiling','راسب أبيض يسود بالغليان'],['white clouds with','سحب بيضاء مع'],
 ['soluble in ammonia','يذوب في محلول النشادر'],['Reddish fumes; solution turns orange/red','أبخرة حمراء، ويتلون المحلول بالبرتقالي/الأحمر'],
 ['Violet fumes with black or brown ppt','أبخرة بنفسجية مع راسب أسود أو بني'],['Yellow ppt','راسب أصفر'],['The brown ring disappears on shaking','تختفي الحلقة البنية عند الرج'],
 ['Shake the tube','رج الأنبوبة'],['Red brown ppt','راسب أحمر بني'],['Red-brown ppt','راسب أحمر بني'],['Yellow turns to grey ppt','راسب أصفر يتحول إلى الرمادي'],
 ['Pale blue ppt','راسب أزرق باهت'],['white ppt turns to black','راسب أبيض يتحول إلى الأسود'],['Red ppt','راسب أحمر'],['Brownish black ppt','راسب أسود مائل للبني'],
 ['(or orange-red)','(أو أحمر برتقالي)'],['Brown ppt','راسب بني'],['White ppt turns grey with more','راسب أبيض يتحول إلى الرمادي بزيادة'],['No ppt','لا يتكون راسب'],
 ['White gelatinous ppt','راسب أبيض جيلاتيني'],['Orange ppt','راسب برتقالي'],['listed in the group','مدرج ضمن المجموعة'],['No tests written in the notes.','لا توجد كشوف مدونة في المذكرات.'],
 ['is yellow','لونه أصفر'],['Greenish green ppt','راسب أخضر'],['Green ppt','راسب أخضر'],['Dirty green ppt','راسب أخضر داكن'],['Reddish brown ppt','راسب بني محمر'],
 ['Blood red colouration','لون أحمر دموي'],['White ppt turns brown in air','راسب أبيض يتحول إلى البني في الهواء'],['Buff ppt','راسب بني فاتح (buff)'],
 ['Violet permanganate colour appears','يظهر اللون البنفسجي للبرمنجنات'],['Blue colour','لون أزرق'],['No reaction','لا يحدث تفاعل'],['handwriting unclear','الخط غير واضح في الأصل'],
 ['White carbonate ppt','راسب كربونات أبيض'],['insoluble in acetic acid','لا يذوب في حمض الأسيتيك'],['soluble in acetic acid','يذوب في حمض الأسيتيك'],
 ['Flame test','كشف اللهب'],['Brick red','أحمر طوبي'],['Crimson red','أحمر قرمزي'],['Apple green','أخضر تفاحي'],['Green','أخضر'],
 ['ppt dissolves','يذوب الراسب'],['ppt stays (insoluble)','يبقى الراسب (لا يذوب)'],['white ppt of one of','راسب أبيض لأحد الشقوق'],['White ppt','راسب أبيض'],['white ppt','راسب أبيض'],
 ['Unknown solid','الملح الصلب'],['salt soln.','محلول الملح'],['(thiocyanate)','(ثيوسيانات)'],['What is left','الشقوق المتبقية'],['No group reagent','لا يوجد كاشف للمجموعة'],
 ['+ve coloured sulphide','+ve راسب كبريتيد ملون'],['+ve hydroxide ppt','+ve راسب هيدروكسيد'],['+ve sulphide ppt','+ve راسب كبريتيد'],
 ['; −ve here means no acid radical','؛ ‎−ve يعني عدم وجود شق حامضي'],['written "gp VI" in the original','مكتوبة «gp VI» في الأصل'],
 ['dil. HCl on the BaCl2 ppt','HCl المخفف على راسب BaCl2'],['No flame colour given in the notes','لا يوجد لون لهب مذكور في المذكرات'],['No visible change','لا يحدث تغيير ملحوظ'],
 
 // ---- added from the course book (Chm1103) ----
 ['Anions of weak acids. A dilute mineral acid frees their gas, so you notice it by colour and smell.','أنيونات أحماض ضعيفة. الحمض المعدني المخفف يطلق غازها، فتتعرف عليه من لونه ورائحته.'],
 ['Anions of stronger acids. Only hot concentrated sulphuric acid can push their acid out as a gas.','أنيونات أحماض أقوى. حمض الكبريتيك المركز الساخن فقط يطرد أحماضها في صورة غاز.'],
 ['No gas with any acid. These anions are found by a precipitate with a special reagent.','لا تعطي غازًا مع أي حمض، ويُكشف عنها براسب مع كاشف خاص.'],
 ['Their chlorides have the smallest solubility products, so cold dilute HCl precipitates only these three.','كلوريداتها لها أقل حاصل إذابة، لذلك يرسّب HCl المخفف البارد هذه الثلاثة فقط.'],
 ['HCl adds H+ (common ion effect), so H2S gives very little S2−. Only the least soluble sulphides (Ksp below 10⁻³⁰) precipitate. IIA: Cu, Bi, Cd, Hg. IIB: As, Sb, Sn.','HCl يزيد أيون H+ (تأثير الأيون المشترك)، فيقل S2− الناتج من H2S جدًا، ولا يترسب إلا أقل الكبريتيدات ذوبانًا (Ksp أقل من 10⁻³⁰). IIA: Cu وBi وCd وHg. IIB: As وSb وSn.'],
 ['NH4Cl buffers the ammonia, so OH− stays low: only the least soluble hydroxides precipitate, not Mg(OH)2.','NH4Cl يعمل كمحلول منظم مع النشادر فيبقى OH− قليلًا، ولا يترسب إلا أقل الهيدروكسيدات ذوبانًا، وليس Mg(OH)2.'],
 ['NH4OH removes H+, so H2S gives much more S2−. Now the more soluble sulphides precipitate too.','NH4OH يزيل أيون H+، فيعطي H2S كمية أكبر بكثير من S2−، فتترسب الكبريتيدات الأكثر ذوبانًا أيضًا.'],
 ['With groups I–IV gone, carbonate at pH about 9 precipitates the alkaline earth carbonates.','بعد إزالة المجموعات من I إلى IV، يرسّب الكربونات عند pH حوالي 9 كربونات الأقلاء الأرضية.'],
 ['These do not precipitate with any group reagent, so each is found by its own test.','لا تترسب مع أي كاشف مجموعة، فيُكشف عن كل منها بكشفه الخاص.'],
 ['Pass the gas into lime water','مرّر الغاز في ماء الجير'],['Lime water turns milky (CO2)','يتعكر ماء الجير (CO2)'],
 ['starch-iodide paper turns blue','ورق النشا واليوديد يزرق'],['lead acetate paper turns black','ورق خلات الرصاص يسود'],['acidified dichromate paper turns green','ورق الداي كرومات المحمض يخضر'],
 ['W.E.','المستخلص المائي'],['S.E.','مستخلص كربونات الصوديوم'],['starch','النشا'],['thiourea','الثيويوريا'],['acetic acid','حمض الأسيتيك'],
 ['Deep blue colour','لون أزرق غامق'],['Blood red colour','لون أحمر دموي'],['sodium nitroprusside','نيتروبروسيد الصوديوم'],['Purple or violet colour','لون بنفسجي'],
 ['White ppt turns yellow, orange-brown, then black','راسب أبيض يصفر ثم يصير بنيًا برتقاليًا ثم يسود'],
 ['Vapour of acetic acid (vinegar smell)','أبخرة حمض الأسيتيك (رائحة الخل)'],['Vapour of acetic acid','أبخرة حمض الأسيتيك'],['vinegar smell','رائحة الخل'],
 ['Solid +','الملح الصلب +'],[', warm to 40 °C','، مع التدفئة لـ 40 °م'],[', warm','، مع التدفئة'],['ethanol','الإيثانول'],['methanol','الميثانول'],
 ['Fruity smell of ethyl acetate','رائحة فاكهة (أسيتات الإيثيل)'],['neutral FeCl3','FeCl3 متعادل'],['Deep red colour; brown-red ppt on heating','لون أحمر غامق، وراسب بني محمر بالتسخين'],
 ['chlorine water','ماء الكلور'],[', shake','، مع الرج'],['Orange organic layer','طبقة عضوية برتقالية'],['Violet organic layer','طبقة عضوية بنفسجية'],
 ['insoluble in ammonia','لا يذوب في النشادر'],['HF gas leaves oily drops on the glass','غاز HF يترك قطرات زيتية على الزجاج'],['etches glass','يحفر الزجاج'],
 ['CO gas that burns with a blue flame','غاز CO يشتعل بلهب أزرق'],['Light the gas','أشعل الغاز'],['Blue flame (CO)','لهب أزرق (CO)'],
 ['White ppt with BaCl2 (BaSO4)','راسب أبيض مع BaCl2 (BaSO4)'],['White ppt with BaCl2','راسب أبيض مع BaCl2'],['BaCl2 ppt','راسب BaCl2'],
 ['White ppt insoluble in conc. HCl and conc. HNO3','راسب أبيض لا يذوب في HCl وHNO3 المركزين'],['ammonium molybdate','موليبدات الأمونيوم'],['Canary yellow ppt','راسب أصفر كناري'],
 [', light the vapour','، وأشعل البخار'],[', light it','، وأشعله'],['Green-edged flame (methyl borate)','لهب حوافه خضراء (بورات الميثيل)'],
 ['(dissolves in hot water)','(يذوب في الماء الساخن)'],[', dissolves in boiling water','، ويذوب في الماء المغلي'],[', soluble in excess','، ويذوب في الزيادة'],[', dissolves in excess','، ويذوب في الزيادة'],
 ['(plumbite)','(بلومبيت)'],[', then','، ثم'],['Dissolves, then white AgCl comes back','يذوب، ثم يرجع راسب AgCl الأبيض'],['excess NH4OH','NH4OH بزيادة'],
 ['Pale blue ppt, deep blue solution in excess','راسب أزرق باهت، ومحلول أزرق غامق مع الزيادة'],['Deep blue solution','محلول أزرق غامق'],
 ['White silky ppt, turns black with more SnCl2','راسب أبيض حريري، يسود بزيادة SnCl2'],['Brownish red, then yellow ppt (HgO)','راسب بني محمر، ثم أصفر (HgO)'],
 ['sodium stannite','ستانيت الصوديوم'],['Jet black ppt (bismuth metal)','راسب أسود فاحم (فلز البزموت)'],[' until colourless',' حتى يختفي اللون'],
 ['No confirmatory test in the notes or the book.','لا يوجد كشف تأكيدي في المذكرات أو الكتاب.'],['(excess)','(بزيادة)'],
 ['White ppt dissolves','يذوب الراسب الأبيض'],['(sodium aluminate)','(ألومينات الصوديوم)'],
 ['Al(OH)3 in HCl + blue litmus + NH4OH drop by drop','Al(OH)3 في HCl + ورق عباد شمس أزرق + NH4OH نقطة نقطة'],['Floating blue layer (lake)','طبقة زرقاء طافية'],
 ['Grey-green ppt','راسب رمادي مخضر'],['Green ppt dissolves','يذوب الراسب الأخضر'],['No colour (tells Fe{2+} from Fe{3+})','لا يظهر لون (يفرّق بين Fe{2+} وFe{3+})'],
 ['Dark blue ppt (Prussian blue)','راسب أزرق غامق (أزرق بروسيا)'],['Greyish white ppt','راسب أبيض رمادي'],['Grey-white ppt','راسب أبيض رمادي'],['ZnS ppt','راسب ZnS'],
 ['Buff (skin-coloured) ppt','راسب بلون الجلد (buff)'],['Purple solution','محلول بنفسجي'],['dimethylglyoxime','داي ميثيل جلايوكسيم'],['Scarlet red ppt','راسب أحمر قرمزي'],
 ['the notes were unclear here; this is the book test','كانت المذكرات غير واضحة هنا؛ هذا كشف الكتاب'],['ammonium oxalate','أوكسالات الأمونيوم'],['(calcium oxalate)','(أوكسالات الكالسيوم)'],
 [', soluble in NH4Cl','، ويذوب في NH4Cl'],['Golden yellow','أصفر ذهبي'],['Violet','بنفسجي'],['sodium cobaltinitrite','كوبالتي نيتريت الصوديوم'],
 ['ammonium salts give the same ppt','أملاح الأمونيوم تعطي نفس الراسب'],['Salt + NaOH, warm','الملح + NaOH مع التدفئة'],['Ammonia gas (smell)','غاز النشادر (رائحة)'],
 ['identified by a gas test (course mind map)','يُعرف بكشف الغاز (الخريطة الذهنية للمنهج)'],['Yellow ppt, As2S3','راسب أصفر، As2S3'],
 ['(thiocyanate)','(ثيوسيانات)'],['KSCN / NH4SCN','KSCN أو NH4SCN'],
 ['bicarbonate','بيكربونات'],['carbonate','كربونات'],['Shake','رج']
].sort((a,b)=>b[0].length-a[0].length);
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const PHR=PH.map(([e,a])=>[new RegExp(esc(e),'gi'),a]);

/* [TEXT-TRANSLATE]  tr() translates one English note to Arabic (only when AR is on) */
function tr(s){
  if(!AR) return s;
  if(NAME[s]) return NAME[s];
  if(s in LBL) return LBL[s];
  for(const [re,a] of PHR) s=s.replace(re,a);
  return s.replace(/(\S+) soln\./gi,'محلول $1').replace(/\bdil\. (\S+)/gi,'$1 المخفف').replace(/\bconc\. (\S+)/gi,'$1 المركز')
   .replace(/\bacidified (\S+)/gi,'$1 المحمض').replace(/\bpurple (\S+)/gi,'$1 البنفسجي').replace(/\bgp\b/g,'المجموعة')
   .replace(/\bor\b/g,'أو').replace(/\bthen\b/gi,'ثم').replace(/→/g,'←').replace(/⇒/g,'⇐').replace(/,/g,'،')
   .replace(/‎?([+−]ve)/g,'<bdi dir="ltr">$1</bdi>');
}

/* [TEXT-FORMULA]  fx() = translate + make formulas pretty: H2SO4 → H₂SO₄, {2-} → ²⁻ */
const fx=s=>tr(s).replace(/([A-Za-z\)])(\d+)/g,'$1<sub>$2</sub>').replace(/\{([^}]*)\}/g,(m,c)=>'<sup>'+c.replace('-','−')+'</sup>');

/* [TEXT-DHIKR]  الأذكار اللي بتتغير فوق — add or remove lines freely */
const ADHKAR=['سبحان الله وبحمده، سبحان الله العظيم','الحمد لله رب العالمين','لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير',
 'الله أكبر كبيرًا، والحمد لله كثيرًا','لا حول ولا قوة إلا بالله','أستغفر الله العظيم وأتوب إليه','اللهم صلِّ وسلم وبارك على نبينا محمد',
 'لا إله إلا أنت سبحانك إني كنت من الظالمين','حسبي الله لا إله إلا هو، عليه توكلت وهو رب العرش العظيم','سبحان الله، والحمد لله، ولا إله إلا الله، والله أكبر',
 'رب زدني علمًا','اللهم إني أسألك علمًا نافعًا ورزقًا طيبًا وعملًا متقبلًا','رب اشرح لي صدري ويسر لي أمري','رب اغفر لي ولوالديّ',
 'يا حي يا قيوم برحمتك أستغيث','اللهم أعنّي على ذكرك وشكرك وحسن عبادتك','سبحان الله عدد خلقه ورضا نفسه وزنة عرشه ومداد كلماته'];
