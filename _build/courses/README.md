# Self-study courses (Common Core + NGSS)

Six courses live at `/courses/`: Grade 6, 7 and 8 Maths (Common Core) and Science (NGSS, integrated model).

## Files
- `data/math6.py` … `data/science8.py` — one file per course. Edit lessons here.
- `standards.py` — short descriptions of every CCSS 6–8 standard and NGSS MS performance expectation.
- `build.py` — writes `content/courses/**` (do not edit those files by hand; they are regenerated).
- `test_gens.js` — fuzz-tests every question generator: `node _build/courses/test_gens.js`.
- `i18n_ui.py` — merges interface translations (zh, ko, ja, de, it) into `static/i18n/*.json`.
- Front end: `layouts/courses/`, `static/css/courses.css`, `static/js/courses.js` (engine, checking, progress), `static/js/mathgen.js` (154 generators).

## Lesson fields
`t` title · `s` standards · `g` goal (after “I can”) · `v` vocab · `n` notes (HTML) · `ex` worked example ·
`gens` generator names (maths/science calculations) · `quiz` multiple-choice bank · `ask` explain-it prompt + model answer ·
`x`/`xa` challenge + answer · `real` real-life link · `lab` (name, url) · `mis` common mistake.

Science lessons need ≥ 5 quiz questions; maths lessons need at least one generator.

## Rebuild
```
python3 _build/courses/build.py && node _build/courses/test_gens.js && hugo
```
The build prints warnings for unknown standards codes or lessons without enough practice.

## Remapping science to a different grade sequence
NGSS is a 6–8 band. To match a school's sequence, move unit dicts between the `science*.py` files and rebuild — lesson URLs and the standards map update automatically.
