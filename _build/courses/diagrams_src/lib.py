import math
from xml.sax.saxutils import escape as E

INK = '#1B1736'; SUN = '#FFC83D'; CORAL = '#FF4F6D'; GRAPE = '#7B5CFF'; SKY = '#2FA8FF'
MINT = '#14B89A'; TANG = '#FF8A3D'; LIME = '#A3E635'; PINK = '#FF8FC8'; BG = '#FFF8EC'; W = '#FFFFFF'
LSKY = '#CFEBFF'; LPINK = '#FFE1EE'; LMINT = '#CFF5EA'; LSUN = '#FFF0C2'; LGRAPE = '#E6DEFF'; LTANG = '#FFE2CC'
LLIME = '#E8F9C8'; GREY = '#B9B4C8'; DARK = '#3B3552'

REG = []


def D(lid, name, title, caption, h=400, w=640):
    def deco(f):
        REG.append(dict(lid=lid, name=name, title=title, caption=caption, h=h, w=w, f=f))
        return f
    return deco


CSS = ("text{font-family:Nunito,system-ui,sans-serif;font-weight:700;fill:#1B1736;"
       "text-anchor:middle;font-size:16px}.st{text-anchor:start}.en{text-anchor:end}"
       ".hd{font-size:22px;font-weight:800}.o{stroke:#1B1736;stroke-width:3;stroke-linejoin:round;"
       "stroke-linecap:round}.ha{paint-order:stroke;stroke:#FFF8EC;stroke-width:5px;stroke-linejoin:round}")


def svg(title, desc, body, w=640, h=400):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" role="img" '
            f'aria-labelledby="t d"><title id="t">{E(title)}</title><desc id="d">{E(desc)}</desc>'
            f'<defs><style>{CSS}</style>'
            '<marker id="ar" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" '
            'orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="#1B1736"/></marker></defs>'
            f'<rect x="1.5" y="1.5" width="{w-3}" height="{h-3}" rx="24" fill="{BG}" stroke="{INK}" stroke-width="3"/>'
            f'{body}</svg>')


def n(v):
    if isinstance(v, float):
        v = round(v, 1)
        if v == int(v):
            v = int(v)
    return str(v)


def t(x, y, s, sz=16, a='m', fill=None, halo=False, rot=None, lh=None, wt=None):
    st = []
    if sz != 16: st.append(f'font-size:{sz}px')
    if fill: st.append(f'fill:{fill}')
    if wt: st.append(f'font-weight:{wt}')
    cls = {'m': '', 's': 'st', 'e': 'en'}[a]
    if halo: cls = (cls + ' ha').strip()
    attr = f' x="{n(x)}" y="{n(y)}"'
    if cls: attr += f' class="{cls}"'
    if st: attr += f' style="{";".join(st)}"'
    if rot is not None: attr += f' transform="rotate({rot} {n(x)} {n(y)})"'
    lines = s.split('\n')
    if len(lines) == 1:
        return f'<text{attr}>{E(s)}</text>'
    lh = lh or sz * 1.2
    inner = ''.join(f'<tspan x="{n(x)}" dy="{0 if i == 0 else n(lh)}">{E(L)}</tspan>' for i, L in enumerate(lines))
    return f'<text{attr}>{inner}</text>'


def hd(x, y, s, sz=22, a='m'):
    return t(x, y, s, sz=sz, a=a, wt=800)


def rect(x, y, w, h, fill, rx=12, o=True, extra=''):
    c = ' class="o"' if o else ''
    return f'<rect x="{n(x)}" y="{n(y)}" width="{n(w)}" height="{n(h)}" rx="{n(rx)}" fill="{fill}"{c}{extra}/>'


def circ(cx, cy, r, fill, o=True, extra=''):
    c = ' class="o"' if o else ''
    return f'<circle cx="{n(cx)}" cy="{n(cy)}" r="{n(r)}" fill="{fill}"{c}{extra}/>'


def ell(cx, cy, rx, ry, fill, o=True, rot=None, extra=''):
    c = ' class="o"' if o else ''
    tr = f' transform="rotate({rot} {n(cx)} {n(cy)})"' if rot else ''
    return f'<ellipse cx="{n(cx)}" cy="{n(cy)}" rx="{n(rx)}" ry="{n(ry)}" fill="{fill}"{c}{tr}{extra}/>'


def poly(pts, fill, o=True, extra=''):
    c = ' class="o"' if o else ''
    p = ' '.join(f'{n(a)},{n(b)}' for a, b in pts)
    return f'<polygon points="{p}" fill="{fill}"{c}{extra}/>'


def path(d, fill='none', stroke=INK, sw=3, extra=''):
    s = f' stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round" stroke-linecap="round"' if stroke else ''
    return f'<path d="{d}" fill="{fill}"{s}{extra}/>'


def line(x1, y1, x2, y2, c=INK, sw=3, arrow=False, dash=None, both=False):
    ex = ''
    if arrow: ex += ' marker-end="url(#ar)"'
    if both: ex += ' marker-start="url(#ar)"'
    if dash: ex += f' stroke-dasharray="{dash}"'
    return (f'<line x1="{n(x1)}" y1="{n(y1)}" x2="{n(x2)}" y2="{n(y2)}" stroke="{c}" stroke-width="{sw}" '
            f'stroke-linecap="round"{ex}/>')


def apath(d, c=INK, sw=3, dash=None, both=False):
    ex = ' marker-end="url(#ar)"'
    if both: ex += ' marker-start="url(#ar)"'
    if dash: ex += f' stroke-dasharray="{dash}"'
    return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round"{ex}/>'


def farrow(x1, y1, x2, y2, fill, w=14, hl=22, hw=34):
    """Fat outlined 'sticker' arrow from (x1,y1) to tip (x2,y2)."""
    L = math.hypot(x2 - x1, y2 - y1)
    ux, uy = (x2 - x1) / L, (y2 - y1) / L
    px, py = -uy, ux
    bx, by = x2 - ux * hl, y2 - uy * hl
    pts = [(x1 + px * w / 2, y1 + py * w / 2), (bx + px * w / 2, by + py * w / 2), (bx + px * hw / 2, by + py * hw / 2),
           (x2, y2), (bx - px * hw / 2, by - py * hw / 2), (bx - px * w / 2, by - py * w / 2), (x1 - px * w / 2, y1 - py * w / 2)]
    return poly(pts, fill)


def head(x, y, ang, fill=INK, s=10):
    """Small arrowhead with tip at (x,y) pointing at angle ang (degrees, screen)."""
    a = math.radians(ang)
    ux, uy = math.cos(a), math.sin(a)
    px, py = -uy, ux
    return poly([(x, y), (x - ux * s * 1.4 + px * s * .8, y - uy * s * 1.4 + py * s * .8),
                 (x - ux * s * 1.4 - px * s * .8, y - uy * s * 1.4 - py * s * .8)], fill, o=False)


def pill(cx, cy, s, fill, sz=15, tc=None, pad=12, h=None):
    w = len(s) * sz * 0.6 + 2 * pad
    h = h or sz + 14
    return rect(cx - w / 2, cy - h / 2, w, h, fill, rx=h / 2) + t(cx, cy + sz * 0.36, s, sz=sz, fill=tc)


def wave(x0, x1, y, amp, wl, ph=0, step=4):
    pts = []
    x = x0
    while x <= x1 + 0.01:
        pts.append((x, y - amp * math.sin(2 * math.pi * (x - x0) / wl + ph)))
        x += step
    return 'M' + ' L'.join(f'{n(a)},{n(b)}' for a, b in pts)


def sun(cx, cy, r, rays=10, rl=None):
    rl = rl or r * 0.55
    s = ''
    for i in range(rays):
        a = 2 * math.pi * i / rays
        s += line(cx + math.cos(a) * (r + 6), cy + math.sin(a) * (r + 6), cx + math.cos(a) * (r + 6 + rl),
                  cy + math.sin(a) * (r + 6 + rl), c=INK, sw=4)
    return s + circ(cx, cy, r, SUN)


def cloud(cx, cy, s=1.0, fill=W):
    k = s
    d = (f'M{n(cx-50*k)},{n(cy+18*k)} a{n(20*k)},{n(20*k)} 0 0 1 {n(8*k)},{n(-36*k)} a{n(26*k)},{n(26*k)} 0 0 1 {n(44*k)},{n(-16*k)} '
         f'a{n(22*k)},{n(22*k)} 0 0 1 {n(38*k)},{n(16*k)} a{n(18*k)},{n(18*k)} 0 0 1 {n(10*k)},{n(36*k)} z')
    return path(d, fill=fill)


def heart(cx, cy, s=1.0, fill=CORAL):
    k = s
    d = (f'M{n(cx)},{n(cy-10*k)} C{n(cx-5*k)},{n(cy-25*k)} {n(cx-35*k)},{n(cy-25*k)} {n(cx-35*k)},{n(cy)} '
         f'C{n(cx-35*k)},{n(cy+20*k)} {n(cx-10*k)},{n(cy+30*k)} {n(cx)},{n(cy+42*k)} '
         f'C{n(cx+10*k)},{n(cy+30*k)} {n(cx+35*k)},{n(cy+20*k)} {n(cx+35*k)},{n(cy)} '
         f'C{n(cx+35*k)},{n(cy-25*k)} {n(cx+5*k)},{n(cy-25*k)} {n(cx)},{n(cy-10*k)} Z')
    return path(d, fill=fill)


def axes(x0, y0, x1, y1, xl, yl, sz=15, xo=34):
    """Graph axes: origin (x0,y0) bottom-left, x to x1, y up to y1."""
    s = line(x0, y0, x1, y0, arrow=True) + line(x0, y0, x0, y1, arrow=True)
    s += t((x0 + x1) / 2, y0 + xo, xl, sz=sz)
    s += t(x0 - 22, (y0 + y1) / 2, yl, sz=sz, rot=-90)
    return s


def tline(pts, c, sw=7):
    """Sticker line: dark outline under a coloured stroke."""
    d = 'M' + ' L'.join(f'{n(a)},{n(b)}' for a, b in pts)
    return path(d, stroke=INK, sw=sw + 5) + path(d, stroke=c, sw=sw)


def tcurve(d, c, sw=7):
    return path(d, stroke=INK, sw=sw + 5) + path(d, stroke=c, sw=sw)


def person(cx, by, s=1.0, fill=SKY):
    k = s
    return (rect(cx - 16 * k, by - 62 * k, 32 * k, 46 * k, fill, rx=14 * k) + circ(cx, by - 76 * k, 13 * k, LTANG)
            + rect(cx - 13 * k, by - 22 * k, 10 * k, 22 * k, DARK, rx=4) + rect(cx + 3 * k, by - 22 * k, 10 * k, 22 * k, DARK, rx=4))
