"""Contact sheet of all Zo poses (240px + 80px, cream + orange). Usage: python3 contact.py OUT.png [pose ...]"""
import os, sys
from playwright.sync_api import sync_playwright
D = os.path.normpath(os.path.join(os.path.dirname(__file__), '..', '..', 'static', 'img', 'mascot'))
poses = sys.argv[2:] or ['hello','think','cheer','encourage','read','hike','sleep','trophy','science','maths']
cells = ''
for p in poses:
    u = 'file://' + os.path.join(D, p + '.svg')
    cells += f'<div class="c"><img src="{u}" width=240 height=240><div class="s"><img src="{u}" width=80><span class=o><img src="{u}" width=80></span></div><b>{p}</b></div>'
html = f'''<html><body style="margin:0;background:#FFF7EA;font:700 14px sans-serif"><style>
.g{{display:flex;flex-wrap:wrap;gap:8px;padding:8px}}.c{{width:250px;background:#FFF7EA;border:2px solid #2A1A0D;border-radius:10px;text-align:center;padding:4px}}
.c:nth-child(2n){{background:#ED7100}}.s{{display:flex;justify-content:center;gap:6px}}.o{{background:#1C130C;border-radius:8px}}</style><div class=g>{cells}</div></body></html>'''
with sync_playwright() as pw:
    b = pw.chromium.launch(); pg = b.new_page(viewport={'width': 1340, 'height': 400}, device_scale_factor=1)
    open('/tmp/zo_contact.html','w').write(html); pg.goto('file:///tmp/zo_contact.html'); pg.emulate_media(reduced_motion='reduce'); pg.wait_for_timeout(400)
    pg.screenshot(path=sys.argv[1], full_page=True); b.close()
