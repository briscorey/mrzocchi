# Printable practice sheet — integration into `layouts/courses/single.html`

New files (already in place):

- `static/js/printsheet.js` → `window.MZPrint.open(lessonData, pageInfo)`, `.close()`, `.build()`, `.regenerate()`
- `static/css/courses-print.css` → worksheet styles, A4 `@page`, print rules, and the launcher button style

Three edits to `layouts/courses/single.html`.

## 1. Stylesheet (top of the template, under the existing `courses.css` link, line 2)

```html
<link rel="stylesheet" href="/css/courses-print.css?v=1" data-mzp-css>
```

(`data-mzp-css` stops `printsheet.js` from loading the stylesheet a second time. If you leave this link out, the script loads the CSS itself the first time the sheet opens.)

## 2. Button in the Practice section

Paste this straight after `<div class="pq-box" aria-live="polite"></div>` (the line before `</section>` of `#practice`):

```html
    <div class="mzp-launch">
      <button class="pq-btn" type="button" data-mzprint='{{ dict "title" .Title "course" .Params.coursetitle "unit" (printf "Unit %v: %s" .Params.unitnum .Params.unittitle) "goal" .Params.goal "color" .Params.color "ucolor" .Params.ucolor "challenge" .Params.ext "challengeAns" .Params.extans "ask" .Params.ask | jsonify }}'>🖨️ Printable practice sheet</button>
      <small>10 fresh questions + answer key on A4. New questions every time.</small>
    </div>
```

You don't need any inline JS. `printsheet.js` listens for clicks on any `[data-mzprint]` element. It reads the lesson JSON from `#lesson-data` and the page info from the attribute, then calls `MZPrint.open`. Missing params (`ext`, `extans`, `ask`) come through as `null` and are handled.

## 3. Script (bottom, after the `mathgen.js` tag)

```html
<script src="/js/printsheet.js?v=1" defer></script>
```

It must load **after** `courses.js` (it uses `window.MZU`) and `mathgen.js` (`window.MZG`). `defer` keeps that order.

## How the sheet is built

- **Maths lessons** (`gens` non-empty): 10 generator questions at tiers 1,1,1,2,2,2,2,3,3,3, cycling through the lesson's generators with no repeated questions. They print in a 2-column grid, each with a dotted working box and an answer box (unit, fraction "simplest form", `( , )` for pairs, `□ × 10^□` for scientific notation). Some lessons have only one generator with a few distinct prompts, such as `scatterAssoc`. For those, the sheet tops up with key-word items and then "make up your own question like this one" items.
- **Science lessons**: the first question matches key words to definitions (write the letter). Then come the shuffled quiz bank as A–D multiple choice (options shuffled), "Which word matches this meaning?" items, true/false items built from quiz stems ending in "…", and a final "explain in your own words" item. If the lesson has generators, up to 3 generator calculations are included. Short MC and true/false items pair up side by side to save paper.
- **Challenge box**: uses `ext`/`extans` if the lesson has them, then `ask.q`/`ask.a`. Otherwise maths gets an extra Gold question plus "explain how you could check", and science gets "Show you can ⟨goal⟩ using the words …".
- **Answer key**: always starts on a new page. It gives the answer (letter + option for MC) and the worked solution (`item.sol`).
- **Toolbar** (screen only): *Include answer key* toggle, *🔄 New questions*, *🖨️ Print* (`window.print()`), *✕* (Esc also closes).

## Optional: i18n strings

The UI strings go through `T()` when it exists. To translate them, add these to `_build/courses/i18n_ui.py`:

Printable practice sheet · Practice sheet · Answer key · Include answer key · New questions · Print · Close · Name · Date · Class · Score · I can · Bronze · Silver · Gold · Working · Answer: · simplest form · Challenge · How did it go? · I need help · Getting there · I've got this · True · False · True or false? · If false, correct it: · Which word matches this meaning? · Match each key word to its meaning. Write the letter in the box. · In your own words, explain what · means. Then use it in a sentence. · Read each question carefully. For multiple choice, circle one letter. · Show your working in each box. Questions get harder: · Mark your work, then read the worked solution for anything you got wrong. · Model answer: · A strong answer uses the key words correctly: · Show you can · Use the words · Then explain how you could check that your answer is right. · Make up your own question like the one below, then solve it. Show your working. · My question and working · Answers will vary. Check your question with a partner, then compare the method with this worked example: · Explain the big idea of this lesson. · Check your answer against the Learn section of the lesson.
