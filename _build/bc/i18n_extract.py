"""Collect every visible English string on the built site (and UI strings in JS) for translation."""
import glob, re, json, os
from html.parser import HTMLParser

BUILT = "/tmp/newsite"
SITE = "/home/claude/mrzocchi"
SKIP_TAGS = {"script", "style", "textarea", "code", "pre", "svg", "title"}
ATTRS = {"placeholder", "title", "aria-label", "alt"}


def norm(s):
    return re.sub(r"\s+", " ", s).strip()


def wanted(s):
    if not re.search(r"[A-Za-z]{2,}", s):
        return False
    if re.fullmatch(r"[\w\-./]+\.(pdf|pptx|html|csv|docx)", s) or s.startswith(("http", "/", "www.")):
        return False
    if re.search(r"[぀-ヿ一-鿿가-힯]", s) and not re.search(r"[A-Za-z]{3,}", s):
        return False
    if "@" in s and " " not in s:
        return False
    return True


class P(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True); self.skip = 0; self.out = []; self.nt = 0
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in SKIP_TAGS: self.skip += 1
        if a.get("translate") == "no" or "notranslate" in (a.get("class") or ""): self.nt += 1 if tag not in ("br", "img", "input", "meta", "link") else 0
        for k in ATTRS:
            if a.get(k) and not self.skip: self.out.append(a[k])
        if tag == "meta" and a.get("name") == "description" and a.get("content"): self.out.append(a["content"])
    def handle_endtag(self, tag):
        if tag in SKIP_TAGS: self.skip = max(0, self.skip - 1)
    def handle_data(self, d):
        if not self.skip and d.strip(): self.out.append(d)


def from_html(path):
    p = P(); p.feed(open(path, encoding="utf-8").read()); return p.out


def from_js(text):
    out = []
    out += re.findall(r"\bT\(\s*'((?:[^'\\]|\\.)+)'\s*\)", text)
    out += re.findall(r'\bT\(\s*"((?:[^"\\]|\\.)+)"\s*\)', text)
    return out


EXTRA = ["Close Game", "Play Here", "Excellent!", "Good effort!", "Keep practising!", "Time to review!", "Correct", "Almost", "To review", "Questions",
         "Writing hand", "Other hand", "None", "Flashing", "Maths", "On", "Off", "Normal", "Distanced", "Light mix", "White", "Red", "Green", "Blue", "Yellow", "Cyan", "Magenta",
         "black", "white", "red", "green", "blue", "yellow", "cyan", "magenta", "dark red", "dark green", "dark blue", "orange", "olive", "grey",
         "Divergent", "Ocean–continent", "Continent–continent", "Transform", "Recorded", "Highlighted", "View width", "Power of ten"]


def lab_literals():
    out = []
    for f in glob.glob("/home/claude/bcbuild/labs/*.py"):
        t = open(f, encoding="utf-8").read()
        js = t[t.index('js=r"""'):]
        for m in re.findall(r"'((?:[^'\\]|\\.){3,90})'", js):
            if re.search(r"[;=(){}\[\]$|&+]", m) or m[0] in ",):. " or m in ("center", "left", "right", "round", "push", "glide", "wait", "idle", "go", "ready", "mix", "obj"):
                continue
            m = m.replace("\\'", "'")
            if re.search(r"[A-Za-z]{3,}", m) and not re.search(r"system-ui|#[0-9a-fA-F]{3}|rgba?\(|px|^[#.]|\.html|=>|source-over|lighter|keydown|pointerdown|Space|text/csv", m):
                out.append(m)
    return out


def collect():
    strings = list(EXTRA) + lab_literals()
    pages = [p for p in glob.glob(f"{BUILT}/**/index.html", recursive=True)
             if not re.search(r"/(categories|tags|archive)/", p)]
    for p in sorted(pages):
        strings += from_html(p)
    for p in sorted(glob.glob(f"{SITE}/static/learn/*.html")) + [f"{SITE}/static/{d}/index.html" for d in ("explain", "practice", "feedback")]:
        strings += from_html(p)
        strings += from_js(open(p, encoding="utf-8").read())
    for js in glob.glob(f"{SITE}/static/js/*.js"):
        strings += from_js(open(js, encoding="utf-8").read())
    # archive page: headings and intro only
    ap = f"{BUILT}/archive/index.html"
    if os.path.exists(ap):
        t = open(ap, encoding="utf-8").read()
        for h in re.findall(r"<h[123][^>]*>(.*?)</h[123]>", t, re.S):
            strings.append(re.sub("<[^>]+>", "", h))
    seen, out = set(), []
    for s in strings:
        n = norm(s)
        if n and wanted(n) and n not in seen:
            seen.add(n); out.append(n)
    return out


if __name__ == "__main__":
    s = collect()
    os.makedirs("/home/claude/bcbuild/i18n", exist_ok=True)
    json.dump(s, open("/home/claude/bcbuild/i18n/source.json", "w"), ensure_ascii=False, indent=0)
    print(len(s), "strings,", sum(len(x.split()) for x in s), "words")
