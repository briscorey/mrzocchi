# Reading toolkit: new interface strings

These strings come from the new lesson reading experience (`layouts/courses/single.html`,
`static/js/reading.js`). They are **not yet** in `static/i18n/*.json`. Add them to
`_build/courses/i18n_ui.py` (zh, ko, ja, de, it) and re-run it.

The JS passes each one through `window.T()`. The template strings are plain text nodes,
so i18n.js translates them once they are in the dictionaries. Keys must match exactly.

## Template (layouts/courses/single.html)

| English key | Where |
|---|---|
| `{0} min read` | Learn header meta (number is replaced automatically, e.g. "1 min read") |
| `{0} key words` | Learn header meta (e.g. "5 key words") |
| `Figure` | label before the diagram caption |
| `Key ideas` | kicker above the numbered list |
| `The big idea` | label in the pull quote (unit big idea) |
| `Watch out` | heading of the common-mistake note (also its `aria-label`) |
| `In the margin` | small italic kicker before "Key words" (the "Key words" string is already translated) |
| `Swipe →` | hint on the mobile key-word strip |
| `Try it first, then peek!` | handwritten sticky note on the worked example |
| `Question` | handwritten label above the worked-example question |
| `Answer` | handwritten label in the worked-example answer |

## Toolbar and popovers (static/js/reading.js)

| English key | Where |
|---|---|
| `Reading tools` | toolbar label and its `aria-label` |
| `Smaller text` | A− button label |
| `Bigger text` | A+ button label |
| `Text size` | group label, e.g. "Text size 2 / 3" |
| `Read aloud` | play button (idle) |
| `Pause` | play button while reading (already in the dictionaries) |
| `Resume` | play button while paused |
| `Stop` | stop button |
| `Bilingual key words` | language picker label |
| `Off` | first option of the picker (already in the dictionaries) |
| `Easy-read font` | toggle |
| `Focus mode` | toggle |
| `Listen` | tooltip/`aria-label` on the 🔊 buttons ("Listen: conduction") |
| `Read aloud is not available in this browser.` | toast and disabled-button tooltip |
| `Sorry — no voice is available on this device.` | toast when speech fails to start |

Language names in the picker (中文, 한국어, 日本語, Deutsch, Italiano) are shown in their own
language and marked `translate="no"`. Do not translate them.
