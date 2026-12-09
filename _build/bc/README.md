# BC Science resource builder

Every Grade 6–8 Science unit lives in `units/*.py` (one file per unit: lessons, notes, key words with
translations, worksheet questions, quiz, tools, extensions).

`python3 build.py` regenerates, for each unit:
- fillable lesson worksheets + full revision worksheet (static/worksheets/bc/)
- B/W revision booklet with answer key (static/worksheets/bc/)
- lesson slide decks + revision deck (static/ppts/bc/)
- review game + Join Dots game (static/games/)
- the grade page content (content/grade-N/science/_index.md)

Edit a unit file, run `python3 build.py G7_U2` (or no argument for everything), then commit.
Needs: python3, reportlab, python-pptx, pyyaml. Paths at the top of common.py (ROOT, SITE) may need changing.
Note: build.py reads the original 2025–26 pages from `old/` for the MYP criteria; keep a copy there.

## Translations (🇬🇧 🇨🇳 🇰🇷 🇯🇵 🇩🇪 🇮🇹)

The flag buttons translate whole pages in the browser with `static/js/i18n.js`, using dictionaries in `static/i18n/<lang>.json` (English text → translation).

- `i18n/source.json` — every English string, by index. Indices are frozen: add new strings at the end only.
- `i18n/t_*.jsonl` — translations, one line per string: `[index, "zh", "ko", "ja", "de", "it"]`.
- `python3 i18n_tool.py show N` lists chunk N; `python3 i18n_tool.py merge` rebuilds the five dictionaries and reports anything missing.
- Numbers inside text are matched with templates, so a key like `Day {0} of {1}-day cycle` covers every day value. "Label: value" text and "Title | Site" titles are translated part by part.
- Page scripts can call `T("English text")` and `siteLang()`; the AI tools send `siteLang()` so explanations, practice and feedback come back in the chosen language.
