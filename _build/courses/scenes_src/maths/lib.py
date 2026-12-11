import math, os
INK='#2A1A0D'; OR='#ED7100'; GOLD='#FFC55E'; BRZ='#90610C'; JADE='#19A887'; BLUE='#2C6E91'
VER='#E4512F'; SKY='#55B6E8'; BAM='#B6CF4C'; PEACH='#F7A88E'; CREAM='#FFF7EA'; W='#FFFFFF'
OUT='/home/claude/mrzocchi/static/img/scenes'
FONT="'Bricolage Grotesque','Trebuchet MS','Arial Rounded MT Bold',Arial,sans-serif"

BASE_CSS = """
.o{stroke:%s;stroke-width:3;stroke-linejoin:round;stroke-linecap:round}
.t{font-family:%s;font-weight:800;fill:%s;paint-order:stroke;stroke:%s;stroke-width:5;stroke-linejoin:round}
.a{transform-box:fill-box;transform-origin:center}
.bob{animation:bob 4s ease-in-out infinite}
.tw{animation:tw 3s ease-in-out infinite}
@keyframes bob{0%%,100%%{transform:translateY(0)}50%%{transform:translateY(-6px)}}
@keyframes tw{0%%,100%%{transform:scale(1) rotate(0);opacity:1}50%%{transform:scale(.72) rotate(25deg);opacity:.8}}
@media (prefers-reduced-motion: reduce){*{animation:none!important}}
""" % (INK, FONT, INK, CREAM)

def svg(name, title, desc, body, css=''):
    s = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" role="img" aria-labelledby="t d">'
         f'<title id="t">{title}</title><desc id="d">{desc}</desc>'
         f'<style>{BASE_CSS}{css}</style>{body}</svg>')
    s = '\n'.join(l.strip() for l in s.split('\n') if l.strip())
    p = os.path.join(OUT, name + '.svg')
    open(p, 'w').write(s)
    print(name, len(s.encode()), 'bytes')
    assert len(s.encode()) <= 14336, name

def plinth(cx=240, cy=262, rx=205, ry=20, fill=CREAM):
    return (f'<ellipse cx="{cx}" cy="{cy+7}" rx="{rx}" ry="{ry}" fill="{INK}" opacity=".18"/>'
            f'<ellipse class="o" cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="{fill}"/>'
            f'<path d="M{cx-rx+30} {cy-4} q{rx-30} -12 {2*rx-60} 0" fill="none" stroke="{W}" stroke-width="4" stroke-linecap="round" opacity=".8"/>')

def star(x, y, r=12, c=GOLD, d=0, outline=True):
    k = r*0.2
    p = f'M{x} {y-r}Q{x+k} {y-k} {x+r} {y}Q{x+k} {y+k} {x} {y+r}Q{x-k} {y+k} {x-r} {y}Q{x-k} {y-k} {x} {y-r}Z'
    cls = 'o' if outline else ''
    sw = ' style="stroke-width:2"' if outline else ''
    return f'<g class="a tw" style="animation-delay:{d}s"><path class="{cls}"{sw} d="{p}" fill="{c}"/></g>'

def text(x, y, s, size=22, anchor='middle', fill=INK, extra='', halo=None):
    h = f';stroke:{halo}' if halo else ''
    return f'<text class="t" x="{x}" y="{y}" font-size="{size}" text-anchor="{anchor}" style="fill:{fill}{h}" {extra}>{s}</text>'

def frac(x, y, n, d, size=20):
    """stacked fraction centred on x, bar at y"""
    return (text(x, y-4, n, size) + text(x, y+size-2, d, size) +
            f'<path class="o" d="M{x-size*0.4} {y} h{size*0.8}" />')
