import sys, os, importlib, xml.etree.ElementTree as ET
sys.path.insert(0, '/tmp/diag')
import lib
mods = sys.argv[1].split(',') if len(sys.argv) > 1 else ['d6', 'd7', 'd8']
only = sys.argv[2].split(',') if len(sys.argv) > 2 else None
for m in mods:
    importlib.import_module(m)
OUT = '/home/claude/mrzocchi/static/img/courses'
os.makedirs('/tmp/diag/png', exist_ok=True)
written = []
for d in lib.REG:
    fn = d['lid'].replace('/', '-') + '-' + d['name'] + '.svg'
    if only and not any(o in fn for o in only):
        continue
    body = d['f']()
    s = lib.svg(d['title'], d['caption'], body, d['w'], d['h'])
    ET.fromstring(s)
    open(os.path.join(OUT, fn), 'w').write(s)
    written.append((fn, len(s), d['w'], d['h']))
for fn, sz, w, h in written:
    print(fn, sz, 'BIG' if sz > 12000 else '')
# render
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(device_scale_factor=1)
    for fn, sz, w, h in written:
        pg.set_viewport_size({'width': w, 'height': h})
        pg.goto('file://' + os.path.join(OUT, fn))
        pg.screenshot(path='/tmp/diag/png/' + fn.replace('.svg', '.png'))
    b.close()
# contact sheets 2x2
from PIL import Image
pngs = ['/tmp/diag/png/' + f.replace('.svg', '.png') for f, *_ in written]
for i in range(0, len(pngs), 4):
    ims = [Image.open(x) for x in pngs[i:i + 4]]
    sheet = Image.new('RGB', (1290, max(1, (len(ims) + 1) // 2) * 0 + 2 * 480), 'white')
    for k, im in enumerate(ims):
        sheet.paste(im, ((k % 2) * 650, (k // 2) * 480))
    sheet.save(f'/tmp/diag/png/sheet_{"_".join(mods)}_{i//4:02d}.png')
print(len(written))
