#!/usr/bin/env python3
"""
[TOOL-TAGS]  يولّد TAGS.md: كل تاج [LIKE-THIS] في المشروع ومكانه (الملف:السطر)
Run from the project folder:   python3 tools/tags.py
Run it again after you add or move code, so the index stays correct.
"""
import os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FILES = ['index.html', 'sw.js', 'manifest.webmanifest']
for d in ('css', 'js', 'tools'):
    for f in sorted(os.listdir(os.path.join(ROOT, d))):
        if f.endswith(('.css', '.js', '.html', '.py')):
            FILES.append(f'{d}/{f}')

# a tag is [CAPITALS] inside a comment, e.g. /* [LAB] ... */ or <!-- [HERO] --> or // [X-SAVE]
TAG = re.compile(r'(?:/\*|<!--|//|#|^)\s*(?:=+\s*)?\[([A-Z][A-Z0-9-]+)\]\s*([^*<\n]*)')
rows = []
for rel in FILES:
    with open(os.path.join(ROOT, rel), encoding='utf-8') as fh:
        for n, line in enumerate(fh, 1):
            for m in TAG.finditer(line.strip()):
                desc = m.group(2).strip(' -—*/').strip()
                rows.append((m.group(1), rel, n, desc[:90]))

rows.sort(key=lambda r: (r[0], r[1], r[2]))
out = ['# الاختصارات (TAGS)', '',
       '> الملف ده بيتولّد لوحده — متعدّلوش بإيدك. شغّل `python3 tools/tags.py` بعد أي تعديل.',
       '> دوّر على التاج في VS Code (Cmd+Shift+F) أو افتح `الملف:السطر` على طول.', '',
       '| التاج | المكان | إيه ده |', '|---|---|---|']
for tag, rel, n, desc in rows:
    out.append(f'| `[{tag}]` | `{rel}:{n}` | {desc} |')
out.append('')
out.append(f'{len(rows)} tags in {len(FILES)} files.')
with open(os.path.join(ROOT, 'TAGS.md'), 'w', encoding='utf-8') as fh:
    fh.write('\n'.join(out) + '\n')
print(f'TAGS.md: {len(rows)} tags')
