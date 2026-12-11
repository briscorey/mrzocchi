"""Sticker-theme skin for the generated review games.

make_game() in build.py builds each game from the archived templates
(static/archive/games/{review,connect4}/...) and then calls apply() so the
output uses the site's warm "Sticker Lab" look: the template's inline <style>
is swapped for /css/games-ai.css, a shared top bar with "Back to site" is
added, and /js/games-ai.js adds theme toggle, confetti and Zo on win screens.
Game logic (the <script> with var Q = [...]) is left untouched.

Run directly to re-skin every game already in static/games:
    python3 _build/bc/game_theme.py
apply() is idempotent: blocks it adds sit between <!--ga:...--> markers and
are replaced on each run.
"""
import os, re, sys

CSS_V = "1"
HEAD = ('<!--ga:head--><link rel="icon" href="/images/logo.svg" type="image/svg+xml">'
        '<link rel="stylesheet" href="/css/games-ai.css?v=' + CSS_V + '">'
        '<script>!function(){try{var t=localStorage.getItem("mrzocchi-theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.setAttribute("data-theme",t)}catch(e){}}()</script>'
        '<!--/ga:head-->')
TAGS = {"connect4": "🎮 Join Dots", "review": "🎮 Review Quiz", "classifier": "🧪 Science Game"}


def top_bar(kind):
    return ('<!--ga:top--><header class="ga-top">'
            '<a class="ga-back" href="/" data-ga-back>← Back to site</a>'
            '<a class="ga-brand" href="/"><img src="/images/logo.svg" alt="" width="38" height="38"><b>Mr <span>Zocchi</span></b></a>'
            '<span class="ga-top-tag">' + TAGS[kind] + '</span>'
            '<div class="ga-top-r"><button class="theme-toggle" type="button" aria-label="Toggle dark mode">🌙</button></div>'
            '</header><!--/ga:top-->')


FOOT = '<!--ga:foot--><script src="/js/games-ai.js?v=' + CSS_V + '" defer></script><!--/ga:foot-->'


def kind_of(path_or_html):
    s = path_or_html
    if "connect4" in s or 'id="diffScreen"' in s:
        return "connect4"
    if "change-classifier" in s or "Change Classifier" in s:
        return "classifier"
    return "review"


def apply(html, kind=None):
    kind = kind or kind_of(html)
    # drop blocks from an earlier run
    html = re.sub(r"<!--ga:(head|top|foot)-->.*?<!--/ga:\1-->", "", html, flags=re.S)
    # template's own stylesheet → shared theme (only the first <style> in <head>)
    head_end = html.find("</head>")
    m = re.search(r"<style>.*?</style>\s*", html[:head_end], flags=re.S)
    if m:
        html = html[:m.start()] + html[m.end():]
    html = re.sub(r"@import url\([^)]*fonts\.googleapis[^)]*\);?", "", html)
    html = html.replace("</head>", HEAD + "\n</head>", 1)
    cls = {"connect4": "ga ga-game ga-c4", "review": "ga ga-game ga-review", "classifier": "ga ga-game ga-cc"}[kind]
    html = re.sub(r"<body[^>]*>", '<body class="' + cls + '">\n' + top_bar(kind), html, count=1)
    html = html.replace("</body>", FOOT + "\n</body>", 1) if "</body>" in html else html + FOOT
    return html


def restyle_all(site):
    n = 0
    for sub in ("connect4", "review"):
        d = os.path.join(site, "static", "games", sub)
        for f in sorted(os.listdir(d)):
            if f.endswith(".html"):
                p = os.path.join(d, f)
                s = open(p, encoding="utf-8").read()
                open(p, "w", encoding="utf-8").write(apply(s, sub))
                n += 1
    return n


if __name__ == "__main__":
    site = sys.argv[1] if len(sys.argv) > 1 else os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
    print("re-skinned", restyle_all(site), "games")
