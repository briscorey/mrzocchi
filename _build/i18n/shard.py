"""Split each /static/i18n/<lang>.json into a small core file plus one shard per built page.

The page first loads core + its own shard (fast, especially on slow links), then loads the full
dictionary in the background so text added later by scripts is still translated.

Run after building the site:  /tmp/hugo/hugo -d /tmp/newsite --quiet && python3 _build/i18n/shard.py /tmp/newsite
Writes static/i18n/core/<lang>.json and static/i18n/p/<lang>/<hash>.json. Re-run whenever pages change."""
import json, os, re, sys, shutil
from html.parser import HTMLParser

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SITE = sys.argv[1] if len(sys.argv) > 1 else '/tmp/newsite'
LANGS = ['zh', 'ko', 'ja', 'de', 'it']
SKIPTAGS = {'script', 'style', 'textarea', 'code', 'pre', 'noscript'}
ATTRS = ('placeholder', 'title', 'aria-label', 'alt')
COMMON = 25  # keys on at least this many pages go to core

def fnv(s):
    h = 0x811c9dc5
    for b in s.encode('utf-8'):
        h ^= b; h = (h * 0x01000193) & 0xffffffff
    return '%08x' % h

def norm(s): return re.sub(r'\s+', ' ', s).strip()
EMO = re.compile(r'^([\W_]+?\s*)(\w.*)$', re.S)

def cands(s, deep=False, out=None):
    out = set() if out is None else out
    k = norm(s)
    if not k: return out
    out.add(k)
    out.add(re.sub(r'\d+(?:[.,]\d+)*', lambda m, c=[0]: '{%d}' % (c.__setitem__(0, c[0] + 1) or c[0] - 1), k))
    m = EMO.match(k)
    if m: cands(m.group(2), deep, out)
    if deep: return out
    if ' · ' in k:
        for x in k.split(' · '): cands(x, True, out)
    m = re.match(r'^([^:|]{1,48}?)(\s*[:：]\s+|\s+\|\s+|\s+[—–-]\s+)(.+)$', k)
    if m: cands(m.group(1), True, out); cands(m.group(3), False, out)
    return out

class P(HTMLParser):
    def __init__(s):
        super().__init__(convert_charrefs=True); s.stack = []; s.texts = []; s.skip = 0
    def handle_starttag(s, tag, attrs):
        a = dict(attrs)
        no = tag in SKIPTAGS or a.get('translate') == 'no' or 'notranslate' in (a.get('class') or '').split()
        if tag in ('br', 'img', 'input', 'meta', 'link', 'hr', 'source', 'wbr', 'area', 'col', 'embed', 'param', 'track'):
            if not s.skip:
                for x in ATTRS:
                    if a.get(x): s.texts.append(a[x])
            return
        s.stack.append(no); s.skip += no
        if not s.skip:
            for x in ATTRS:
                if a.get(x): s.texts.append(a[x])
    def handle_endtag(s, tag):
        if tag in ('br', 'img', 'input', 'meta', 'link', 'hr', 'source', 'wbr'): return
        if s.stack: s.skip -= s.stack.pop()
    def handle_data(s, d):
        if not s.skip and d.strip(): s.texts.append(d)

def page_path(rel):
    rel = '/' + rel.replace(os.sep, '/')
    return rel[:-len('index.html')] if rel.endswith('/index.html') else rel

def main():
    pages = {}
    for dp, _, fs in os.walk(SITE):
        for f in fs:
            if not f.endswith('.html'): continue
            fp = os.path.join(dp, f); rel = os.path.relpath(fp, SITE)
            if rel.startswith('archive'): continue
            src = open(fp, encoding='utf-8', errors='ignore').read()
            if 'i18n.js' not in src: continue
            p = P()
            try: p.feed(src)
            except Exception: pass
            t = re.search(r'<title>(.*?)</title>', src, re.S)
            c = set()
            for x in p.texts + ([t.group(1)] if t else []): cands(x, False, c)
            pages[page_path(rel)] = c
    for L in LANGS:
        d = json.load(open(os.path.join(ROOT, 'static/i18n/%s.json' % L), encoding='utf-8'))
        keys = set(d)
        count = {}
        hit = {}
        for pth, c in pages.items():
            ks = c & keys; hit[pth] = ks
            for k in ks: count[k] = count.get(k, 0) + 1
        # common keys, plus every number template ("{0} units"): scripts build those at run time, often before the full dictionary arrives
        core = {k for k in keys if count.get(k, 0) >= COMMON or '{0}' in k}
        outdir = os.path.join(ROOT, 'static/i18n/p', L)
        shutil.rmtree(outdir, ignore_errors=True); os.makedirs(outdir)
        os.makedirs(os.path.join(ROOT, 'static/i18n/core'), exist_ok=True)
        json.dump({k: d[k] for k in sorted(core)}, open(os.path.join(ROOT, 'static/i18n/core/%s.json' % L), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
        sizes = []
        for pth, ks in hit.items():
            sub = {k: d[k] for k in sorted(ks - core)}
            if not sub: continue
            js = json.dumps(sub, ensure_ascii=False, separators=(',', ':'))
            open(os.path.join(outdir, fnv(pth) + '.json'), 'w', encoding='utf-8').write(js)
            sizes.append(len(js.encode()))
        cs = os.path.getsize(os.path.join(ROOT, 'static/i18n/core/%s.json' % L))
        sizes.sort()
        print('%s: %d keys, core %d keys %.0fKB, %d page shards, median %.1fKB, max %.0fKB, keys on no page %d' % (
            L, len(keys), len(core), cs / 1024, len(sizes), sizes[len(sizes) // 2] / 1024, sizes[-1] / 1024, sum(1 for k in keys if k not in count)))
    json.dump({'pages': len(pages)}, open(os.path.join(ROOT, 'static/i18n/p/info.json'), 'w'))

main()
