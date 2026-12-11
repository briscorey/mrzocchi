"""Playwright flow test for Zo (serve the built site on :8773 first). Usage: python3 test_flows.py OUTDIR"""
import sys, os, json
from playwright.sync_api import sync_playwright
OUT = sys.argv[1] if len(sys.argv) > 1 else '/tmp/zo'
os.makedirs(OUT, exist_ok=True)
BASE = 'http://localhost:8773'
LESSON = BASE + '/courses/math-7/u1-scale/l01-scaled-copies/'
errors = []

def page(b, w, theme, init=''):
    ctx = b.new_context(viewport={'width': w, 'height': 900}, device_scale_factor=1)
    ctx.add_init_script("localStorage.setItem('mrzocchi-theme','%s');%s" % (theme, init))
    pg = ctx.new_page()
    pg.on('console', lambda m: m.type == 'error' and errors.append('%s %s' % (pg.url, m.text)))
    pg.on('pageerror', lambda e: errors.append('%s %s' % (pg.url, e)))
    return ctx, pg

def shot(pg, sel, name):
    el = pg.locator(sel).first
    el.scroll_into_view_if_needed(); pg.wait_for_timeout(700)
    el.screenshot(path=os.path.join(OUT, name + '.png'))

def ev(pg, name, detail):
    pg.evaluate("([n,d])=>document.dispatchEvent(new CustomEvent(n,{detail:d}))", [name, detail])

with sync_playwright() as p:
    b = p.chromium.launch()
    for theme in ('light', 'dark'):
        for w in (1280, 390):
            tag = '%s-%d' % (theme, w)
            ctx, pg = page(b, w, theme)
            pg.goto(LESSON); pg.wait_for_load_state('networkidle')
            for s in (1, 2, 3):
                ev(pg, 'mz:answer', {'id': 'x', 'ok': True, 'streak': s, 'where': 'practice'})
            shot(pg, '#practice', 'lesson-cheer-' + tag)
            n = pg.evaluate("document.querySelectorAll('.zo').length")
            assert n == 1, n
            ev(pg, 'mz:answer', {'id': 'x', 'ok': False, 'streak': 0, 'where': 'practice'})
            ev(pg, 'mz:answer', {'id': 'x', 'ok': False, 'streak': 0, 'where': 'practice'})
            shot(pg, '#practice', 'lesson-encourage-' + tag)
            # hint: use the real hint button if present, otherwise simulate courses.js' markup
            has = pg.evaluate("!!document.querySelector('#practice .pq-hint')")
            if has: pg.click('#practice .pq-hint')
            else: pg.evaluate("""()=>{var b=document.querySelector('#practice .pq-box');var h=document.createElement('button');b.appendChild(h);h.outerHTML='<div class="pq-hinttext">💡 Multiply each side length by the scale factor.</div>'}""")
            pg.wait_for_timeout(200)
            shot(pg, '#practice', 'lesson-hint-' + tag)
            assert pg.evaluate("document.querySelectorAll('.zo').length") == 1
            # check result (simulated markup exactly as courses.js writes it)
            for sc in (5, 2):
                pg.evaluate("""s=>{var a=document.querySelector('#check .ck-area');a.innerHTML='<div class="pq-box"><div class="ck-result s'+s+'"><div class="ck-score">'+s+'<small>/5</small></div><p>Result text.</p></div></div>'}""", sc)
                ev(pg, 'mz:check', {'id': 'x', 'score': sc, 'mastered': sc >= 4, 'firstMastery': sc == 5})
                shot(pg, '#check', 'lesson-check%d-%s' % (sc, tag))
            ctx.close()
            # hub: fresh (plan) and complete (sleep)
            ctx, pg = page(b, w, theme, "localStorage.setItem('mz-course','math-7');")
            pg.goto(BASE + '/courses/'); pg.wait_for_selector('.zo-hub'); shot(pg, '.nx-box', 'hub-hello-' + tag)
            pg.screenshot(path=os.path.join(OUT, 'hub-full-%s.png' % tag))
            m = pg.evaluate("fetch('/courses-map.json').then(r=>r.json())")
            c = [x for x in m if x['slug'] == 'math-7'][0]
            pr = {}
            import time; now = int(time.time() * 1000)
            for u in c['units']:
                for l in u['lessons']: pr[l['id']] = {'mastered': True, 'best': 5, 'last': now}
                pr[u['rid'] + '/review'] = {'best': 10, 'total': 10, 'pct': 100, 'when': now}
            ctx.close()
            ctx, pg = page(b, w, theme, "localStorage.setItem('mz-course','math-7');localStorage.setItem('mz-progress-v1',%s);" % json.dumps(json.dumps(pr)))
            pg.goto(BASE + '/courses/'); pg.wait_for_selector('.zo-sleep'); shot(pg, '.nx-box', 'hub-sleep-' + tag)
            # hide toggle
            pg.click('.zo-hide'); pg.wait_for_timeout(300)
            assert pg.evaluate("localStorage.getItem('mz-zo-off')") == '1'
            assert pg.evaluate("document.querySelectorAll('.zo').length") == 0
            shot(pg, '.nx-box', 'hub-hidden-' + tag)
            ctx.close()
    b.close()
print('console errors:', errors or 'none')
