# الاختصارات (TAGS)

> الملف ده بيتولّد لوحده — متعدّلوش بإيدك. شغّل `python3 tools/tags.py` بعد أي تعديل.
> دوّر على التاج في VS Code (Cmd+Shift+F) أو افتح `الملف:السطر` على طول.

| التاج | المكان | إيه ده |
|---|---|---|
| `[APP]` | `js/app.js:2` | تشغيل الموقع: اللغة، الوضع الفاتح/الغامق، الذكر، والحركة مع النزول |
| `[APP-DHIKR]` | `js/app.js:45` | a new dhikr every 9 seconds (list in js/text.js → [TEXT-DHIKR]) |
| `[APP-HERO]` | `js/app.js:9` | numbers + the rack of tubes at the top |
| `[APP-LANG]` | `js/app.js:20` | عربي / English — every element with data-ar swaps its text |
| `[APP-NAV]` | `js/app.js:62` | progress bar + highlight the link of the section on screen |
| `[APP-REVEAL]` | `js/app.js:78` | sections slide up as you scroll to them; the map draws its lines |
| `[APP-START]` | `js/app.js:91` |  |
| `[APP-THEME]` | `js/app.js:37` | dark / light — follows the device until the visitor picks one |
| `[APP-TOPBAR]` | `js/app.js:54` | keep sticky parts below the header; hide the phone nav row while scrolling down |
| `[APP-TUBES]` | `js/app.js:72` | each tube plays its reaction when it comes into view; tap to replay |
| `[BASE]` | `css/base.css:2` | الأساسيات: الخطوط، المسافات، الأزرار، الكروت المشتركة |
| `[BASE-BUTTONS]` | `css/base.css:30` |  |
| `[BASE-CHIPS]` | `css/base.css:44` | small round buttons (groups, colours) |
| `[BASE-EQUATION]` | `css/base.css:70` | "tube + reagent → result" used in cards, lab and quiz |
| `[BASE-LAYOUT]` | `css/base.css:16` | page width + side gutter (safe on notched phones) |
| `[BASE-PANEL]` | `css/base.css:52` | big rounded box |
| `[BASE-PICK]` | `css/base.css:56` | big choice buttons (quiz answers) |
| `[BASE-SECTION]` | `css/base.css:21` | every section: icon + title + one line |
| `[BASE-SEGMENT]` | `css/base.css:39` | two-way switch (Acidic | Basic) |
| `[COLORS]` | `css/colors.css:2` | كل ألوان الموقع هنا وبس — All site colours live here only. |
| `[COURSE]` | `css/sections.css:334` | باقي المنهج — safety lists, calculators, separation steps |
| `[COURSE]` | `index.html:127` | js/course.js — chapters 1, 2 and 5 of the course book --> |
| `[COURSE]` | `js/course.js:2` | قسم «المنهج»: تبويبات للفصول اللي مش في باقي الموقع |
| `[COURSE-DATA]` | `js/data-course.js:2` | محتوى فصول المنهج 1 و2 و5 + بنك الأسئلة + القاموس |
| `[COURSE-EXTRACTS]` | `js/data-course.js:116` | تحضير المستخلصات (فصل 3) |
| `[COURSE-GLOSSARY]` | `js/data-course.js:150` | القاموس |
| `[COURSE-MEASURE]` | `js/course.js:30` | each calculator updates its result as you type |
| `[COURSE-MEASURE]` | `js/data-course.js:40` | فصل 2: القياسات — the calculators (formula, inputs, result) |
| `[COURSE-PAIRS]` | `js/data-course.js:177` | شقوق بتتلخبط — used by the "confusing pairs" trainer |
| `[COURSE-QUESTIONS]` | `js/data-course.js:125` | بنك أسئلة الكتاب — [question, options, right index, chapter] |
| `[COURSE-SAFETY]` | `js/course.js:3` | فصل 1 · [COURSE-MEASURE] فصل 2 · [COURSE-SEPARATE] فصل 5 · [COURSE-TECH] تقنيات |
| `[COURSE-SAFETY]` | `js/course.js:17` |  |
| `[COURSE-SAFETY]` | `js/data-course.js:7` | فصل 1: الأمان في المعمل — do / don't |
| `[COURSE-SEPARATE]` | `js/course.js:44` | group I–V, each step drawn |
| `[COURSE-SEPARATE]` | `js/data-course.js:75` | فصل 5: فصل مخاليط الكاتيونات — step by step for each group |
| `[COURSE-TECH]` | `js/course.js:52` | semimicro techniques |
| `[DATA]` | `js/data.js:2` | كل الكيمياء هنا: الألوان، المجموعات، الشقوق، الكشوف، والمعمل |
| `[DATA-ACID]` | `js/data.js:36` | الشقوق الحامضية — Acidic radicals, group by group |
| `[DATA-BASE]` | `js/data.js:104` | الشقوق القاعدية — Basic radicals, group by group |
| `[DATA-COLORS]` | `js/data.js:8` | ألوان الرواسب والمحاليل واللهب |
| `[DATA-LAB]` | `js/data.js:218` | المعمل: كل كاشف بيعمل إيه مع كل شق |
| `[DATA-SHORTHAND]` | `js/data.js:23` | اختصارات لوصف شكل الأنبوبة |
| `[DEV]` | `css/sections.css:221` | تعرّف على المطور (لازم في كل موقع) |
| `[DEV]` | `index.html:137` | about the developer — required on every site (details from Morfi's CLAUDE.md) --> |
| `[DHIKR]` | `css/sections.css:13` |  |
| `[DHIKR]` | `index.html:56` | the reminder line; the rotating list is in js/text.js --> |
| `[DRAW]` | `js/draw.js:2` | رسم الأنابيب واللهب والمعادلات المرسومة |
| `[DRAW-CARD]` | `js/draw.js:97` | one radical card: names, observation, tests, equations, actions |
| `[DRAW-DOT]` | `js/draw.js:72` | coloured dot for a result (gas colour first, then precipitate/solution) |
| `[DRAW-EQUATION]` | `js/draw.js:82` | "salt + reagent → result" |
| `[DRAW-FLAME]` | `js/draw.js:42` | flame test on a burner |
| `[DRAW-ICONS]` | `js/draw.js:62` | small icons: bottle, flame, and button icons |
| `[DRAW-MAIN]` | `js/draw.js:50` | draw(v) → SVG. A change X(a,b) draws two tubes with an arrow. |
| `[DRAW-TUBE]` | `js/draw.js:7` | one test tube: gas, liquid, precipitate, bubbles, glass |
| `[EARLY]` | `index.html:27` | pick the saved theme and language before the page paints (no flash) --> |
| `[EXTRAS]` | `js/extras.js:2` | حاجات بتخدم الموقع كله: |
| `[FOOTER]` | `css/sections.css:249` | الحقوق + كريدت المطور |
| `[FOOTER]` | `index.html:175` | credit + rights — required on every site --> |
| `[HERO]` | `css/sections.css:54` | أول جزء: العنوان + الأزرار + الأرقام + رف الأنابيب |
| `[HERO]` | `index.html:73` | > |
| `[HERO]` | `tools/tags.py:16` | > or // [X-SAVE] |
| `[LAB]` | `css/sections.css:101` | المعمل: عينة مجهولة + رف الكواشف + الكراسة + الإجابة |
| `[LAB]` | `index.html:95` | js/lab.js --> |
| `[LAB]` | `js/lab.js:2` | المعمل: الطالب ياخد عينة مجهولة ويجرب الكواشف بنفسه |
| `[LAB]` | `tools/tags.py:16` | ... |
| `[LAB-CLICKS]` | `js/lab.js:82` |  |
| `[LAB-HEAT]` | `js/lab.js:37` | reagents that are warmed show a small flame under the tube (conc. H2SO4, or a label with w |
| `[LAB-HINT]` | `js/lab.js:25` | next group reagent, or the confirmatory reagents once the group is found |
| `[LAB-PRESENT]` | `css/sections.css:116` | projector mode for the TA: bigger tube and text, answers hidden until reveal |
| `[LAB-RESULT]` | `js/lab.js:16` | what a reagent shows for the current sample |
| `[LAB-SAMPLE]` | `js/lab.js:9` | pick a random radical that is different from the last one |
| `[MAP]` | `css/sections.css:74` | خريطة التحليل الكاملة |
| `[MAP]` | `index.html:85` | js/map.js --> |
| `[MAP]` | `js/map.js:2` | خريطة التحليل: الملح → حامضي/قاعدي → المجموعات → الشقوق |
| `[MAP-LINES]` | `js/map.js:22` | draws the curved lines between boxes after layout |
| `[MOTION]` | `css/motion.css:2` | كل الحركة والأنيميشن في مكان واحد |
| `[MOTION-CARD]` | `css/motion.css:58` | a card flashes when the map sends you to it |
| `[MOTION-HEAT]` | `css/motion.css:43` | a burner flame flickers under the tube for heated reagents |
| `[MOTION-LAB]` | `css/motion.css:37` | drop falling into the big tube when you add a reagent |
| `[MOTION-LOOPS]` | `css/motion.css:27` | gas rising, bubbles, flame flicker (always running) |
| `[MOTION-MAP]` | `css/motion.css:50` | the map's lines draw themselves |
| `[MOTION-PAUSE]` | `css/motion.css:61` | off-screen tubes stop their loops (js/extras.js → [X-PAUSE]) |
| `[MOTION-REVEAL]` | `css/motion.css:54` | blocks slide up as you scroll to them |
| `[MOTION-SWIRL]` | `css/motion.css:40` | after the drop lands, the tube is shaken gently |
| `[MOTION-TUBES]` | `css/motion.css:7` | the tube "plays" its reaction when it scrolls into view or is tapped |
| `[OFFLINE]` | `sw.js:2` | Service worker: the site keeps working without internet. |
| `[PRINT]` | `css/sections.css:368` | الطباعة: الكروت والملخص وورقة الامتحان بشكل نضيف |
| `[QUIZ]` | `css/sections.css:214` | اختبر نفسك |
| `[SCRIPTS]` | `index.html:187` | order matters: data → text → draw → sections → extras → app (app starts everything) --> |
| `[SECTIONS]` | `css/sections.css:2` | شكل كل قسم في الصفحة بالترتيب من فوق لتحت |
| `[SHEETS]` | `css/sections.css:262` | النوافذ: الإعدادات، QR، الجديد، الجولة، الاختصارات + الرسالة الصغيرة |
| `[ST-EXAM]` | `js/study.js:3` | امتحان عملي · [ST-QUIZ] كويز (5 أنواع) · [ST-FLASH] كروت مراجعة |
| `[ST-EXAM]` | `js/study.js:173` | practical exam: find the anion, then the cation, then write the salt |
| `[ST-FLASH]` | `js/study.js:87` | flashcards with boxes 1–5: what you miss comes back more often |
| `[ST-GLOSSARY]` | `js/study.js:164` |  |
| `[ST-MISTAKES]` | `js/study.js:4` | كراسة الأخطاء · [ST-PAIRS] الشقوق اللي بتتلخبط · [ST-PROGRESS] تقدمي |
| `[ST-MISTAKES]` | `js/study.js:107` |  |
| `[ST-PAIRS]` | `js/study.js:115` | confusing radicals side by side, then a mini quiz on just them |
| `[ST-POOL]` | `js/study.js:14` | every confirmatory test becomes a possible question |
| `[ST-PROGRESS]` | `js/study.js:125` |  |
| `[ST-QUIZ]` | `js/study.js:25` | modes: result (which radical?), reverse (which result?), group, book, timed |
| `[ST-RENDER]` | `js/study.js:245` |  |
| `[ST-SAVE]` | `js/study.js:6` | what is saved in the browser (js/extras.js calls studySave / studyLoad) |
| `[ST-SAVE]` | `js/study.js:18` | progress per radical, mistakes, flashcard boxes, daily question, exams |
| `[ST-SHEET]` | `js/study.js:155` | one-page summary for the night before the exam (prints on A4) |
| `[ST-TODAY]` | `js/study.js:5` | سؤال اليوم · [ST-SHEET] ملخص ليلة الامتحان · [ST-GLOSSARY] القاموس |
| `[ST-TODAY]` | `js/study.js:140` | same question for everyone today (seeded by the date) |
| `[STUDY]` | `css/sections.css:286` | المذاكرة — tabs, exam, quiz, flashcards, progress, revision sheet |
| `[STUDY]` | `index.html:117` | js/study.js — exam, quiz, flashcards, mistakes, pairs, progress, today, revision sheet, gl |
| `[STUDY]` | `js/study.js:2` | قسم «المذاكرة» — كل أدوات المذاكرة في تبويبات: |
| `[SVG-DEFS]` | `index.html:7` | [TOPBAR] [DHIKR] [HERO] [MAP] [LAB] [TESTS] [STUDY] [COURSE] [DEV] [FOOTER] [SCRIPTS] |
| `[SVG-DEFS]` | `index.html:43` | glass, shading, metal and glow used by every drawn tube (js/draw.js) --> |
| `[TESTS]` | `css/sections.css:150` | دليل الكشوف: بحث + تبويبات + كروت الشقوق |
| `[TESTS]` | `index.html:105` | js/tests.js --> |
| `[TESTS]` | `js/tests.js:2` | دليل الكشوف: تبويب حامضي/قاعدي → مجموعة → كروت الشقوق |
| `[TESTS-BAR]` | `js/tests.js:38` | the sticky bar: search, Acidic|Basic, groups, colours |
| `[TESTS-GROUP]` | `js/tests.js:12` | one group: header, why it works, tube rack, cards |
| `[TESTS-OPEN]` | `js/tests.js:64` | open one card from anywhere (map, rack): openTest('b2-0') |
| `[TESTS-SEARCH]` | `js/tests.js:25` | every card from every group that matches the text or colour |
| `[TEXT]` | `js/text.js:2` | كل كلام الموقع بالعربي والإنجليزي + ترجمة المذكرات |
| `[TEXT-COLORS]` | `js/text.js:111` | أسماء الألوان بالعربي |
| `[TEXT-DHIKR]` | `js/text.js:218` | الأذكار اللي بتتغير فوق — add or remove lines freely |
| `[TEXT-EXTRAS]` | `js/text.js:46` | settings, sharing, tour, what's new, shortcuts (used by js/extras.js) |
| `[TEXT-FORMULA]` | `js/text.js:215` | fx() = translate + make formulas pretty: H2SO4 → H₂SO₄, {2-} → ²⁻ |
| `[TEXT-HAZARDS]` | `js/text.js:107` | علامات الخطر على زجاجات الكواشف (فصل 1: الأمان) |
| `[TEXT-LABELS]` | `js/text.js:127` | الكلام الصغير تحت الأنابيب |
| `[TEXT-NAMES]` | `js/text.js:118` | أسماء الشقوق بالعربي |
| `[TEXT-PHRASES]` | `js/text.js:131` | ترجمة جمل المذكرات — add a pair here when you add a new result in data.js |
| `[TEXT-STUDY]` | `js/text.js:47` | words of the Study section (js/study.js) and the Course section (js/course.js) |
| `[TEXT-TRANSLATE]` | `js/text.js:203` | tr() translates one English note to Arabic (only when AR is on) |
| `[TEXT-UI]` | `js/text.js:10` | كلام الأزرار والعناوين — buttons, labels, messages |
| `[TOOL-DEVICES]` | `tools/devices.html:3` | شوف الموقع على كل الأجهزة مرة واحدة |
| `[TOOL-QA]` | `tools/qa.html:3` | اختبار تلقائي للموقع كله — شغّله بعد أي تعديل وقبل الرفع. |
| `[TOOL-TAGS]` | `tools/tags.py:3` | يولّد TAGS.md: كل تاج [LIKE-THIS] في المشروع ومكانه (الملف:السطر) |
| `[TOPBAR]` | `css/sections.css:7` | شريط الذكر + اللوجو + القائمة + أزرار اللغة والوضع |
| `[TOPBAR]` | `index.html:53` | > |
| `[X-KEYS]` | `js/extras.js:134` | keyboard shortcuts (computer) |
| `[X-NEW]` | `js/extras.js:7` | إيه الجديد · [X-TOUR] الجولة التعريفية · [X-PWA] التطبيق أوفلاين |
| `[X-NEW]` | `js/extras.js:158` | "what's new" — edit NEWS in js/text.js and bump APP_VERSION above |
| `[X-NORM]` | `js/extras.js:3` | بحث عربي ذكي · [X-TOAST] رسالة صغيرة · [X-SHEET] نافذة |
| `[X-NORM]` | `js/extras.js:16` | أ/إ/آ = ا، ة = ه، ى = ي، بدون تشكيل — so students find words however they type them |
| `[X-PAUSE]` | `js/extras.js:86` | animations that are off screen stop moving (saves battery on phones) |
| `[X-PWA]` | `js/extras.js:176` | works offline + can be installed. Off on localhost so edits show at once (add ?sw=1 to tes |
| `[X-QR]` | `js/extras.js:148` | QR code of the live site, for posters and the batch groups |
| `[X-REPORT]` | `js/extras.js:5` | لقيت غلطة · [X-PAUSE] توفير البطارية · [X-SAVE] حفظ التقدم |
| `[X-REPORT]` | `js/extras.js:78` | "found a mistake?" opens WhatsApp with the radical already written |
| `[X-SAVE]` | `js/extras.js:91` | scores and where you were stay after closing the page |
| `[X-SETTINGS]` | `js/extras.js:6` | الإعدادات · [X-KEYS] اختصارات الكيبورد · [X-QR] كود QR |
| `[X-SETTINGS]` | `js/extras.js:105` | text size, sounds, tour, shortcuts, share, install |
| `[X-SHARE]` | `js/extras.js:60` | every card has its own link (#b2-0). Opening the link jumps to the card. |
| `[X-SHEET]` | `js/extras.js:25` | one reusable pop-up window (settings, QR, what's new, tour, shortcuts) |
| `[X-SOUND]` | `js/extras.js:4` | أصوات واهتزاز · [X-SHARE] لينك ومشاركة · [X-SPEAK] استماع |
| `[X-SOUND]` | `js/extras.js:38` | tiny synthesized sounds, no audio files. Other files send: document.dispatchEvent(new Even |
| `[X-SPEAK]` | `js/extras.js:69` | read a card aloud with the phone's own voice |
| `[X-START]` | `js/extras.js:181` | called by js/app.js once everything is drawn |
| `[X-TOAST]` | `js/extras.js:19` |  |
| `[X-TOUR]` | `js/extras.js:161` | 4 short steps for first-time visitors |

157 tags in 21 files.
