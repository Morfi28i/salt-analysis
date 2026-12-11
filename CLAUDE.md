# Salt Analysis Bench — rules for Claude

Read README.md first: it has the file map and the "where do I change what" table (search the `[TAG]` names).

- Talk to Morfi in Egyptian Arabic.
- Never push or deploy until Morfi has checked the change on localhost and said OK. Give the localhost link first.
- Run locally with `python3 -m http.server 5500` from this folder. Check every change on http://localhost:5500/tools/devices.html in both themes and both languages.
- Keep TASKS.md current: move items between "هيتعمل" / "شغال عليه" / "اتعمل" as you work. Keep PLAN.md statuses current.
- Chemistry results come only from the study notes in js/data.js. Never invent a result; unknown reagent → "No visible change".
- Every visible text needs English and Arabic: page text uses `data-ar` in index.html, generated text uses `u('key')` (js/text.js → [TEXT-UI]), notes are translated by `tr()` (add phrases to [TEXT-PHRASES]).
- Colours only in css/colors.css (premium black/white + one cyan touch). Vivid colours only for chemistry inside the tubes.
- Keep: the "متنساش تصلي على النبي ﷺ" bar with rotating dhikr, the "Meet the developer" section, and the footer credit "Designed & developed by Morfi" linking to https://morfi28i.github.io/portfolio/.
- No frameworks or libraries: plain HTML/CSS/JS, script order in index.html matters (data → text → draw → sections → app).
- Mark new code blocks with a `[TAG]` comment and add the tag to the README table.
