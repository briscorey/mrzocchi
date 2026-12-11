# Labs & tools restyle — notes

Shared frame: `static/css/lab-chrome.css` + `static/js/lab-chrome.js` (loaded in `<head>`, not deferred).
- Theme: reads/writes `localStorage["mrzocchi-theme"]` and sets `html[data-theme]`, same as the main site (syncs across tabs through the `storage` event).
- Language: i18n.js still builds its pills itself; lab-chrome moves `.lang-toggle` into the bar.
- How-to panel: a page opts in with `<template id="lc-howto">…</template>` (optional `data-title`).
- Back button: if the visitor came from a page on this site it says "Back" or "Back to lesson" (for a /courses/…/… page) and uses history.back(). If not, it says "Courses" and links to /courses/.

## New visible strings (not yet in /i18n/*.json)
Chrome: `Mr Zocchi` (brand), `Back`, `Back to lesson`, `Courses` (already translated), `Virtual lab`, `Tool`,
`How to use this lab`, `How to use this tool`, `Keep exploring!`, `All courses`, `mrzocchi.com`,
`Switch to light mode`, `Switch to dark mode` (aria-label/title).

How-to steps (one `<ol>` per page). Each `<li>` is a new string, apart from a few the dictionary already had.
They are in the `<template id="lc-howto">` of each file in static/learn/*.html and static/tools/*.html
(for the classic pages the source is /tmp/convert_classic.py; for the lab-head pages it is /tmp/convert_labhead.py).

## Bugs fixed on the way (logic otherwise unchanged)
- greenhouse-climate: a top-level `let T` hid i18n's `window.T`, so the whole sim crashed on load. The temperature variable is now `Tc`.
- equation-balance: the equation display rendered `3 = "x">x + 5 = 20` because of the order of the `/x/` and `/=/` replaces. The order is swapped.
- moon-phases: the inline `onclick="animate()"` resolved to `Element.prototype.animate`, so "Animate Cycle" did nothing. It is now `window.animate()`.
- sequence-finder: "Predict any term" for geometric sequences used `nextElementSibling` twice, which threw an error. It now uses it once.

## Canvas colour changes
- Older dark labs (cell, energy, equation, food web, forces, particle, ratio): the navy fills are now a warm "chalkboard" brown (#2B1D12 and related shades). Bright drawing colours are unchanged.
- Moon phases keeps its space-navy canvas.
- Lab-head labs: the old palette literals (#FFC83D, #FF4F6D, #7B5CFF…) are mapped to brand colours. The RGB colours that matter to the science (colour lab red/green/blue) are untouched.
