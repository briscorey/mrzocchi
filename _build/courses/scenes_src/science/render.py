import sys, os, glob
from playwright.sync_api import sync_playwright
OUT = '/home/claude/mrzocchi/static/img/scenes'
R = '/tmp/scenes-science/png'
os.makedirs(R, exist_ok=True)
names = sys.argv[1:] or [os.path.basename(p)[:-4] for p in sorted(glob.glob(OUT + '/science-*.svg'))]
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 1300, 'height': 320})
    for n in names:
        src = 'file://' + OUT + '/' + n + '.svg'
        html = f'''<html><body style="margin:0;display:flex;gap:6px;background:#ddd;align-items:flex-start">
<div style="background:#ED7100;padding:10px"><img src="{src}" width="480"></div>
<div style="background:#19A887;padding:10px"><img src="{src}" width="480"></div>
<div style="background:#2C6E91;padding:10px"><img src="{src}" width="240"></div></body></html>'''
        open('/tmp/scenes-science/v.html', 'w').write(html)
        pg.goto('file:///tmp/scenes-science/v.html')
        pg.wait_for_timeout(150)
        pg.screenshot(path=f'{R}/{n}-a.png')
        pg.wait_for_timeout(1900)
        pg.screenshot(path=f'{R}/{n}-b.png', clip={'x': 0, 'y': 0, 'width': 500, 'height': 320})
    b.close()
print('rendered', names)
