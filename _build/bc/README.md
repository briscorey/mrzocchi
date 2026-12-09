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
