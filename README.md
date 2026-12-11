# تحليل الأملاح · Salt Analysis Bench

تطبيق مذاكرة لعملي **Practical General Chemistry (I) – Chm1103**: خريطة التحليل كله، معمل تجرّب فيه الكشوف بنفسك، دليل لكل كشف مرسوم زي ما بتشوفه في الأنبوبة، قسم مذاكرة (امتحان عملي، كويز، كروت، أخطائك، تقدمك)، وباقي فصول المنهج (الأمان، القياسات بحاسباتها، فصل المخاليط). عربي وإنجليزي، فاتح وغامق، بيشتغل على أي جهاز ومن غير نت.

- **الموقع الحي:** https://morfi28i.github.io/salt-analysis/
- **الريبو:** https://github.com/Morfi28i/salt-analysis
- **تصميم وتطوير:** [Morfi](https://morfi28i.github.io/portfolio/)

> أول مرة تشتغل على المشروع؟ اقرا الملف ده (5 دقايق)، وبعدين [TASKS.md](TASKS.md).
> عايز تروح لحتة معينة في الكود على طول؟ [TAGS.md](TAGS.md) فيه كل اختصار ومكانه بالسطر.

---

## تشغيل الموقع على جهازك (localhost)

مفيش أي حاجة تتثبت. من جوه فولدر المشروع:

```bash
python3 -m http.server 5500
```

| اللينك | فايدته |
|---|---|
| http://localhost:5500 | الموقع |
| http://localhost:5500/tools/devices.html | الموقع على 5 أجهزة مرة واحدة (`?only=390` لجهاز واحد) |
| http://localhost:5500/tools/qa.html | **اختبار تلقائي**: 20 فحص، لازم كله أخضر قبل الرفع |

> الموقع كتطبيق أوفلاين (PWA) مقفول على localhost عشان التعديلات تظهر على طول. عشان تجربه ضيف `?sw=1`.

## قاعدة الرفع (مهمة)

1. **ممنوع** الرفع على GitHub قبل ما Morfi يشوف التعديل على localhost ويقول OK.
2. شغّل `tools/qa.html` واتأكد إن كله أخضر.
3. **غيّر رقم النسخة** في `sw.js` (`VERSION`)، وفي `js/extras.js` (`APP_VERSION`) لو عايز نافذة «الجديد» تظهر، وحدّث `news` في `js/text.js`.
4. شغّل `python3 tools/tags.py` عشان TAGS.md يتحدّث.
5. بعدين:
```bash
git add -A && git commit -m "وصف التعديل" && git push
```
GitHub Pages بيحدّث الموقع الحي لوحده خلال دقيقة.

---

## شكل المشروع

```
index.html            ← هيكل الصفحة بس (الأقسام بالترتيب)
sw.js                 ← التطبيق أوفلاين (غيّر VERSION مع كل رفع)
manifest.webmanifest  ← بيانات التطبيق لما يتثبت على الموبايل
img/                  ← الأيقونات وصورة المعاينة على واتساب (og.png)
css/
  colors.css          ← كل الألوان (فاتح + غامق) — غيّر اللون من هنا بس
  base.css            ← الخطوط، المسافات، الأزرار، الحاجات المشتركة
  sections.css        ← شكل كل قسم + النوافذ + الطباعة
  motion.css          ← كل الحركة والأنيميشن
js/                   ← بيتحمّلوا بالترتيب ده (مهم)
  data.js             ← الكيمياء: المجموعات، الشقوق، الكشوف، المعادلات، المعمل
  data-course.js      ← محتوى فصول 1 و2 و5، بنك الأسئلة، القاموس، الشقوق اللي بتتلخبط
  text.js             ← كل الكلام عربي/إنجليزي + ترجمة المذكرات + الأذكار
  draw.js             ← رسم الأنابيب واللهب والكروت
  map.js              ← قسم الخريطة
  lab.js              ← قسم المعمل
  tests.js            ← قسم دليل الكشوف
  study.js            ← قسم المذاكرة (امتحان، كويز، كروت، أخطاء، تقدم، سؤال اليوم، ملخص، قاموس)
  course.js           ← قسم باقي المنهج (الأمان، القياسات، فصل المخاليط، المستخلصات)
  extras.js           ← إعدادات، مشاركة، استماع، حفظ التقدم، اختصارات، QR، الجولة، أوفلاين
  app.js              ← تشغيل كل حاجة: اللغة، الوضع، الذكر، الحركة مع النزول
tools/
  devices.html        ← معاينة على كل الأجهزة
  qa.html             ← الاختبار التلقائي
  tags.py             ← بيولّد TAGS.md
PLAN.md  IDEAS.md  TASKS.md  TAGS.md  CLAUDE.md
```

---

## الاختصارات: عايز تغيّر حاجة؟ روح هنا على طول

كل جزء في الكود عليه **تاج** بين قوسين مربعين زي `[LAB]`. القائمة الكاملة بالسطور في [TAGS.md](TAGS.md). أهمهم:

| عايز تغيّر... | الملف | ابحث عن |
|---|---|---|
| ألوان الموقع (فاتح / غامق) | `css/colors.css` | `[COLORS]` |
| ألوان الرواسب واللهب | `js/data.js` | `[DATA-COLORS]` |
| شق أو كشف أو معادلة | `js/data.js` | `[DATA-ACID]` / `[DATA-BASE]` |
| نتايج الكواشف في المعمل | `js/data.js` | `[DATA-LAB]` |
| الأمان / الحاسبات / فصل المخاليط | `js/data-course.js` | `[COURSE-SAFETY]` / `[COURSE-MEASURE]` / `[COURSE-SEPARATE]` |
| تحضير المستخلصات | `js/data-course.js` | `[COURSE-EXTRACTS]` |
| أسئلة الكتاب | `js/data-course.js` | `[COURSE-QUESTIONS]` |
| القاموس | `js/data-course.js` | `[COURSE-GLOSSARY]` |
| الشقوق اللي بتتلخبط | `js/data-course.js` | `[COURSE-PAIRS]` |
| كلام الأزرار والعناوين | `js/text.js` | `[TEXT-UI]` / `[TEXT-STUDY]` / `[TEXT-EXTRAS]` |
| ترجمة جملة من المذكرات أو الكتاب | `js/text.js` | `[TEXT-PHRASES]` |
| أسماء الشقوق بالعربي | `js/text.js` | `[TEXT-NAMES]` |
| علامات الخطر على الكواشف | `js/text.js` | `[TEXT-HAZARDS]` |
| الأذكار اللي فوق | `js/text.js` | `[TEXT-DHIKR]` |
| «الجديد» والجولة التعريفية | `js/text.js` (`news` و`tour`) + `js/extras.js` | `[X-NEW]` / `[X-TOUR]` |
| شريط «متنساش تصلي على النبي» | `index.html` + `css/sections.css` | `[DHIKR]` |
| القائمة واللوجو والإعدادات | `index.html` + `css/sections.css` | `[TOPBAR]` |
| الخريطة | `js/map.js` | `[MAP]` |
| المعمل ووضع العرض للمعيد | `js/lab.js` + `css/sections.css` | `[LAB]` / `[LAB-PRESENT]` |
| دليل الكشوف | `js/tests.js` | `[TESTS]` |
| شكل كارت الشق | `js/draw.js` | `[DRAW-CARD]` |
| رسم الأنبوبة أو اللهب أو ورق الكشف | `js/draw.js` | `[DRAW-TUBE]` / `[DRAW-FLAME]` |
| الامتحان العملي | `js/study.js` | `[ST-EXAM]` |
| الكويز وأنواعه | `js/study.js` | `[ST-QUIZ]` |
| كروت المراجعة / الأخطاء / التقدم | `js/study.js` | `[ST-FLASH]` / `[ST-MISTAKES]` / `[ST-PROGRESS]` |
| سؤال اليوم / ملخص المراجعة | `js/study.js` | `[ST-TODAY]` / `[ST-SHEET]` |
| الإعدادات / الأصوات / الاختصارات | `js/extras.js` | `[X-SETTINGS]` / `[X-SOUND]` / `[X-KEYS]` |
| المشاركة / الاستماع / «لقيت غلطة» | `js/extras.js` | `[X-SHARE]` / `[X-SPEAK]` / `[X-REPORT]` |
| حفظ التقدم | `js/extras.js` + `js/study.js` | `[X-SAVE]` / `[ST-SAVE]` |
| كود QR | `js/extras.js` | `[X-QR]` |
| التطبيق أوفلاين | `sw.js` + `js/extras.js` | `[OFFLINE]` / `[X-PWA]` |
| قسم المطور (لازم يفضل) | `index.html` | `[DEV]` |
| الفوتر والحقوق (لازم يفضلوا) | `index.html` | `[FOOTER]` |
| الحركة والأنيميشن | `css/motion.css` | `[MOTION]` |
| الطباعة | `css/sections.css` | `[PRINT]` |

---

## إزاي تضيف شق جديد

1. في `js/data.js` جوه المجموعة المناسبة في `ACID` أو `BASE`:
   ```js
   {ion:'Mg{2+}', name:'Magnesium', obs:[P('W'),'White ppt'],
    tests:[['① Salt soln. + NaOH','White ppt',P('W'),'','book']],
    eq:['MgCl2 + 2NaOH → Mg(OH)2↓ + 2NaCl']}
   ```
   - `{2+}` بتتحول لشحنة فوق، والأرقام بعد العناصر بتتحول لأرقام صغيرة لوحدها.
   - الرسمة: `P('W')` راسب · `S('BL')` محلول · `R('BR')` حلقة · `L('O')` طبقة عضوية · `F('AG')` لهب · `N` مفيش تغيير · `X(أ,ب,'قبل','بعد')` تغيّر · `G('BR',{paper:['W','B']})` غاز وورقة كشف.
   - آخر خانة `'book'` معناها إن الكشف من الكتاب (بتظهر علامة «الكتاب»).
2. عايزه في المعمل والامتحان؟ ضيفه في `SIM` في `[DATA-LAB]`.
3. اسمه بالعربي في `[TEXT-NAMES]`، وأي جملة جديدة في `[TEXT-PHRASES]`.
4. افتح `tools/qa.html` (لازم كله أخضر) و`tools/devices.html`.

الكويز والخريطة والامتحان وكروت المراجعة والتقدم والأرقام بيتحدّثوا لوحدهم.

## تعمل نفس الموقع لمادة تانية (قالب)

الموقع مبني بحيث المحتوى منفصل عن الكود:
1. انسخ الفولدر كله باسم المادة الجديدة.
2. غيّر المحتوى بس: `js/data.js` و`js/data-course.js` و`js/text.js` (الكلام والترجمة).
3. الأقسام اللي مش محتاجها: امسح الـ `<section>` بتاعها من `index.html` وسطر الـ `<script>` بتاعها.
4. غيّر الاسم والألوان من `index.html` و`css/colors.css`، والصور من `img/`.
5. شغّل `tools/qa.html` وعدّل الفحوصات اللي تخص الكيمياء.

## قواعد ثابتة في الموقع

- **النتايج من المذكرات وكتاب المنهج بس.** متخترعش نتايج. أي كاشف ملهوش نتيجة مكتوبة = «لا يحدث تغيير ملحوظ». الكشوف اللي من الكتاب عليها علامة «الكتاب».
- **لازم يفضلوا:** قسم «تعرّف على المطور»، الكريدت في الفوتر، شريط «متنساش تصلي على النبي ﷺ» والذكر.
- **الألوان:** أبيض/أسود + لمسة سيان. الألوان الكتير للكيمياء جوه الأنابيب بس.
- **أي تعديل** يتجرّب على `tools/qa.html` و`tools/devices.html` بالوضعين واللغتين.
- **مفيش مكتبات خارجية** غير خطوط Google ومكتبة QR صغيرة بتتحمّل لما تفتح نافذة الـ QR بس.

---

An interactive study app for the practical course Practical General Chemistry (I) – Chm1103: a lab simulator, every test drawn as you see it, a full scheme map, a study section (timed practical exam, quizzes, flashcards, mistakes, progress) and the remaining course chapters (safety, measurement calculators, separation of cation mixtures). English and Arabic, light and dark, offline-capable.

© 2026 Morfi. All rights reserved.
