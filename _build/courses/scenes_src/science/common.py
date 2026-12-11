"""Shared helpers for the science 'living scene' SVGs (sticker style)."""
import math, re, os
import xml.dom.minidom

OUT = '/home/claude/mrzocchi/static/img/scenes'
INK = '#2A1A0D'
OR, GO, BR, JA, BL, VE, SK, BA, PE, CR, WH = ('#ED7100', '#FFC55E', '#90610C', '#19A887', '#2C6E91',
                                              '#E4512F', '#55B6E8', '#B6CF4C', '#F7A88E', '#FFF7EA', '#FFFFFF')
FONT = "font-family=\"Nunito,'Arial Rounded MT Bold',system-ui,sans-serif\" font-weight=\"900\""

BASE = """
.$o{stroke:#2A1A0D;stroke-width:3;stroke-linejoin:round;stroke-linecap:round}
.$t{stroke:#2A1A0D;stroke-width:2;stroke-linejoin:round;stroke-linecap:round}
.$n{fill:none}
.$a{transform-box:fill-box;transform-origin:center}
.$tw{transform-box:fill-box;transform-origin:center;animation:$tw 2.8s ease-in-out infinite}
@keyframes $tw{0%,100%{transform:scale(.5) rotate(0);opacity:.55}50%{transform:scale(1) rotate(20deg);opacity:1}}
@media (prefers-reduced-motion: reduce){*{animation:none!important}}
"""


def f(n):
    s = ('%.1f' % n).rstrip('0').rstrip('.')
    return '0' if s == '-0' else s


def sparkle(x, y, s=1.0, c=WH, d=0.0):
    r = 12 * s
    q = 2.2 * s
    p = (f'M0 {f(-r)}Q{f(q)} {f(-q)} {f(r)} 0Q{f(q)} {f(q)} 0 {f(r)}'
         f'Q{f(-q)} {f(q)} {f(-r)} 0Q{f(-q)} {f(-q)} 0 {f(-r)}Z')
    return (f'<g transform="translate({f(x)} {f(y)})"><path class="$tw $t" style="animation-delay:-{d}s" '
            f'fill="{c}" d="{p}"/></g>')


def shadow(cx=240, cy=268, rx=200, ry=18):
    return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="#2A1A0D" opacity=".2"/>'


def plinth(fill=CR, cx=240, cy=258, rx=200, ry=24, top=None):
    s = shadow(cx, cy + 9, rx - 4, ry - 4)
    s += f'<ellipse class="$o" cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="{fill}"/>'
    if top:
        s += f'<ellipse cx="{cx}" cy="{cy - 4}" rx="{rx - 14}" ry="{ry - 9}" fill="{top}" opacity=".55"/>'
    return s


def tube(d, color, w=6, cls=''):
    """Outlined thick line: ink underlay + colour stroke."""
    return (f'<path class="$n {cls}" d="{d}" stroke="{INK}" stroke-width="{w + 6}" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<path class="$n {cls}" d="{d}" stroke="{color}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>')


def arrow(x1, y1, x2, y2, color, w=12, head=None, cls='', extra=''):
    """Sticker arrow polygon from (x1,y1) to tip (x2,y2)."""
    head = head or w * 1.9
    L = math.hypot(x2 - x1, y2 - y1)
    ux, uy = (x2 - x1) / L, (y2 - y1) / L
    px, py = -uy, ux
    hl = min(head * 1.0, L * 0.6)
    bx, by = x2 - ux * hl, y2 - uy * hl
    hw = w / 2
    pts = [(x1 + px * hw, y1 + py * hw), (bx + px * hw, by + py * hw), (bx + px * head * .75, by + py * head * .75),
           (x2, y2), (bx - px * head * .75, by - py * head * .75), (bx - px * hw, by - py * hw),
           (x1 - px * hw, y1 - py * hw)]
    d = 'M' + 'L'.join(f'{f(a)} {f(b)}' for a, b in pts) + 'Z'
    return f'<path class="$o {cls}" fill="{color}" d="{d}" {extra}/>'


def text(x, y, s, size=18, fill=INK, anchor='middle', extra=''):
    return f'<text x="{f(x)}" y="{f(y)}" font-size="{size}" text-anchor="{anchor}" fill="{fill}" {FONT} {extra}>{s}</text>'


def sun(cx, cy, r=28, rays=10, spin='$spin'):
    s = f'<g class="{spin}">'
    for i in range(rays):
        a = 2 * math.pi * i / rays
        x1, y1 = cx + math.cos(a) * (r + 7), cy + math.sin(a) * (r + 7)
        x2, y2 = cx + math.cos(a) * (r + 17), cy + math.sin(a) * (r + 17)
        s += f'<path class="$n" d="M{f(x1)} {f(y1)}L{f(x2)} {f(y2)}" stroke="{INK}" stroke-width="9" stroke-linecap="round"/>'
        s += f'<path class="$n" d="M{f(x1)} {f(y1)}L{f(x2)} {f(y2)}" stroke="{GO}" stroke-width="4" stroke-linecap="round"/>'
    s += '</g>'
    s += f'<circle class="$o" cx="{cx}" cy="{cy}" r="{r}" fill="{GO}"/>'
    s += f'<path class="$n" d="M{f(cx - r * .6)} {f(cy - r * .2)}A{f(r * .65)} {f(r * .65)} 0 0 1 {f(cx - r * .1)} {f(cy - r * .62)}" stroke="{WH}" stroke-width="4" stroke-linecap="round" opacity=".8"/>'
    return s


SUNCSS = """.$spin{transform-box:fill-box;transform-origin:center;animation:$spin 24s linear infinite}
@keyframes $spin{to{transform:rotate(360deg)}}"""


def cloud(x, y, s=1.0, fill=WH):
    # puffy cloud centred near (x,y)
    d = (f'M{f(x - 44 * s)} {f(y + 14 * s)}'
         f'C{f(x - 62 * s)} {f(y + 14 * s)} {f(x - 60 * s)} {f(y - 10 * s)} {f(x - 40 * s)} {f(y - 8 * s)}'
         f'C{f(x - 38 * s)} {f(y - 30 * s)} {f(x - 10 * s)} {f(y - 34 * s)} {f(x)} {f(y - 18 * s)}'
         f'C{f(x + 10 * s)} {f(y - 36 * s)} {f(x + 44 * s)} {f(y - 30 * s)} {f(x + 40 * s)} {f(y - 6 * s)}'
         f'C{f(x + 62 * s)} {f(y - 8 * s)} {f(x + 64 * s)} {f(y + 14 * s)} {f(x + 44 * s)} {f(y + 14 * s)}Z')
    return f'<path class="$o" fill="{fill}" d="{d}"/>'


def write(name, title, desc, css, body):
    pre = 's' + re.sub(r'\D', '', name)  # science-6-u1 -> s61
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" width="480" height="300" role="img" '
           f'aria-labelledby="$T $D"><title id="$T">{title}</title><desc id="$D">{desc}</desc>'
           f'<style>{BASE}{css}</style>{body}</svg>')
    svg = svg.replace('$', pre + '-')
    svg = re.sub(r'\n\s*', '', svg)
    svg = re.sub(r'>\s+<', '><', svg)
    svg = re.sub(r' {2,}', ' ', svg)
    xml.dom.minidom.parseString(svg.encode())  # validate
    os.makedirs(OUT, exist_ok=True)
    p = os.path.join(OUT, name + '.svg')
    open(p, 'w').write(svg)
    kb = len(svg.encode()) / 1024
    print(f'{name}: {kb:.1f} KB' + ('  <-- TOO BIG' if kb > 14 else ''))
    return p
