import math, random
from lib import *

S = 'science-7/'


def water(x, y, sc=1.0, rot=0):
    k = sc
    g = f'<g transform="translate({n(x)},{n(y)}) rotate({rot})">'
    g += circ(-11 * k, 9 * k, 7 * k, W, extra=' stroke-width="2"') + circ(11 * k, 9 * k, 7 * k, W, extra=' stroke-width="2"')
    g += circ(0, 0, 11 * k, CORAL, extra=' stroke-width="2"')
    return g + '</g>'


def co2(x, y, sc=1.0):
    k = sc
    return (circ(x - 16 * k, y, 9 * k, CORAL, extra=' stroke-width="2"') + circ(x + 16 * k, y, 9 * k, CORAL, extra=' stroke-width="2"')
            + circ(x, y, 10 * k, DARK, extra=' stroke-width="2"'))


def o2(x, y, sc=1.0):
    k = sc
    return circ(x - 8 * k, y, 9 * k, CORAL, extra=' stroke-width="2"') + circ(x + 8 * k, y, 9 * k, CORAL, extra=' stroke-width="2"')


def hexa(cx, cy, r, fill):
    return poly([(cx + r * math.cos(math.radians(60 * i + 30)), cy + r * math.sin(math.radians(60 * i + 30))) for i in range(6)], fill)


def tube(x, y, h, liq, lvl=0.55, extra=''):
    top = y + h * (1 - lvl)
    s = path(f'M{x-14},{n(top)} L{x-14},{y+h-14} A14,14 0 0 0 {x+14},{y+h-14} L{x+14},{n(top)} Z', fill=liq, stroke=None)
    s += path(f'M{x-14},{y} L{x-14},{y+h-14} A14,14 0 0 0 {x+14},{y+h-14} L{x+14},{y}', fill='none', sw=3)
    return s + extra


def thermo(x, y, lvl, c, h=120):
    s = rect(x - 9, y, 18, h, W, rx=9) + circ(x, y + h + 8, 16, c)
    s += rect(x - 4, y + h - lvl, 8, lvl + 10, c, rx=3, o=False)
    return s


@D(S + 'u1/l1', 'atoms-and-elements', 'Atoms and elements',
   'A model of a carbon atom with protons and neutrons in the nucleus and electrons around it, next to element symbols such as H, O, C, Na and Fe.', h=400)
def _():
    s = hd(320, 38, 'Atoms and elements')
    cx, cy = 165, 215
    s += circ(cx, cy, 100, 'none', extra=' stroke-dasharray="6 6"') + circ(cx, cy, 58, 'none', extra=' stroke-dasharray="6 6"')
    nuc = [(-9, -14), (9, -14), (-18, 0), (0, 0), (18, 0), (-9, 14), (9, 14), (0, -26), (-18, -24), (18, -24), (0, 26), (-20, 22)]
    for i, (dx, dy) in enumerate(nuc[:12]):
        s += circ(cx + dx * 0.9, cy + dy * 0.9, 10, CORAL if i % 2 == 0 else SKY, extra=' stroke-width="2"')
    for a in (90, 270):
        s += circ(cx + 58 * math.cos(math.radians(a)), cy + 58 * math.sin(math.radians(a)), 9, SUN, extra=' stroke-width="2"')
    for a in (20, 110, 200, 290):
        s += circ(cx + 100 * math.cos(math.radians(a)), cy + 100 * math.sin(math.radians(a)), 9, SUN, extra=' stroke-width="2"')
    s += t(cx, 345, 'Carbon atom', sz=17)
    for i, (c, lab) in enumerate([(CORAL, 'proton (+)'), (SKY, 'neutron'), (SUN, 'electron (−)')]):
        s += circ(45 + i * 110, 375, 8, c, extra=' stroke-width="2"') + t(58 + i * 110, 380, lab, sz=14, a='s')
    tiles = [('H', 'hydrogen', LSKY), ('O', 'oxygen', LPINK), ('C', 'carbon', GREY), ('Na', 'sodium', LSUN), ('Fe', 'iron', LTANG)]
    pos = [(350, 80), (440, 80), (530, 80), (395, 190), (485, 190)]
    for (sym, name, c), (x, y) in zip(tiles, pos):
        s += rect(x, y, 80, 90, c, rx=12) + t(x + 40, y + 52, sym, sz=34, wt=800) + t(x + 40, y + 78, name, sz=13)
    s += t(480, 315, 'About 118 elements,', sz=15) + t(480, 337, 'each with its own symbol', sz=15)
    return s


@D(S + 'u1/l2', 'molecules', 'Molecules of elements and compounds',
   'Models of molecules: oxygen O₂ (two oxygen atoms, an element), water H₂O (bent, a compound) and carbon dioxide CO₂ (straight, a compound).', h=340)
def _():
    s = hd(320, 38, 'Molecules are bonded atoms')
    for x in (20, 228, 436):
        s += rect(x, 60, 184, 220, W, rx=20)
    s += circ(92, 160, 30, CORAL) + circ(132, 160, 30, CORAL)
    s += circ(282, 180, 20, W) + circ(358, 180, 20, W) + circ(320, 150, 30, CORAL)
    s += circ(486, 160, 27, CORAL) + circ(578, 160, 27, CORAL) + circ(532, 160, 30, DARK)
    for x, f, a, b in [(112, 'O₂', 'oxygen', 'element'), (320, 'H₂O', 'water', 'compound'), (528, 'CO₂', 'carbon dioxide', 'compound')]:
        s += t(x, 238, f, sz=26, wt=800) + t(x, 264, a, sz=14, fill=DARK)
        s += pill(x, 255 + 50, b, LGRAPE if b == 'element' else LMINT, sz=14)
    for i, (c, lab) in enumerate([(CORAL, 'O'), (W, 'H'), (DARK, 'C')]):
        pass
    return s


@D(S + 'u1/l3', 'extended-structures', 'Small molecules and extended structures',
   'Water is made of separate small molecules, while salt (sodium chloride) is an extended structure: a huge repeating lattice of sodium and chloride ions, so it is hard with a high melting point.', h=380)
def _():
    s = ''
    for x in (15, 325):
        s += rect(x, 20, 300, 340, W, rx=20)
    s += t(165, 55, 'Small molecules', sz=19) + t(475, 55, 'Extended structure', sz=19)
    for x, y, r in [(80, 110, 10), (190, 100, -30), (250, 150, 40), (110, 190, 80), (210, 220, 0), (80, 270, -50), (250, 280, 20), (160, 150, 160)]:
        s += water(x, y, 1.2, r)
    s += t(165, 322, 'water: separate molecules', sz=14) + t(165, 342, 'low melting point', sz=13, fill=DARK)
    for i in range(7):
        for j in range(6):
            x, y = 372 + i * 34, 90 + j * 34
            na = (i + j) % 2 == 0
            s += circ(x, y, 9 if na else 15, GRAPE if na else MINT, extra=' stroke-width="2"')
    s += t(475, 322, 'salt (NaCl): repeating lattice', sz=14) + t(475, 342, 'hard, high melting point', sz=13, fill=DARK)
    return s


@D(S + 'u1/l4', 'density-float-sink', 'Density: float or sink',
   'Objects less dense than water (1 g/cm³), such as cork and ice, float; objects denser than water, such as rock and iron, sink. Density = mass ÷ volume.', h=400)
def _():
    s = hd(320, 38, 'Float or sink? Compare with water')
    s += rect(60, 135, 270, 225, LSKY, rx=0, o=False)
    s += path('M60,80 L60,345 C60,355 65,360 75,360 L315,360 C325,360 330,355 330,345 L330,80', sw=4)
    s += path('M60,135 L330,135', stroke=SKY, sw=3)
    s += rect(95, 112, 60, 28, '#D2A76A', rx=6)
    s += rect(200, 128, 50, 50, W, rx=8, extra=' opacity="0.9"')
    s += path('M110,355 C100,330 130,315 150,325 C170,318 185,340 175,355 Z', fill=GREY)
    s += rect(230, 335, 70, 20, DARK, rx=5)
    labs = [(95, 'Cork', '0.24 g/cm³ floats', (155, 120)), (155, 'Ice', '0.92 g/cm³ floats', (250, 150)),
            (215, 'Water', '1.00 g/cm³', (300, 200)), (275, 'Rock', 'about 2.7 g/cm³ sinks', (172, 335)),
            (335, 'Iron', '7.9 g/cm³ sinks', (300, 345))]
    for y, a, b, (px, py) in labs:
        s += line(px, py, 372, y - 5, sw=2) + t(380, y, a, sz=17, a='s') + t(380, y + 20, b, sz=14, a='s', fill=DARK)
    s += pill(195, 385, 'density = mass ÷ volume', LSUN, sz=15)
    return s


@D(S + 'u1/l5', 'synthetic-materials', 'Making synthetic materials',
   'Synthetic materials are made by chemically changing natural resources: crude oil becomes plastics and nylon, and chemicals from plants become medicines.', h=360)
def _():
    s = hd(320, 38, 'Natural resource → chemical change → synthetic', sz=19)
    rows = [(110, 'crude oil', 'plastics, nylon'), (230, 'plants', 'medicines')]
    for y, a, b in rows:
        s += rect(30, y - 45, 160, 90, LSUN, rx=18) + rect(240, y - 45, 160, 90, LGRAPE, rx=18) + rect(450, y - 45, 160, 90, LMINT, rx=18)
        s += line(195, y, 233, y, arrow=True) + line(405, y, 443, y, arrow=True)
        s += t(110, y + 34, a, sz=15) + t(320, y + 34, 'reactions', sz=15) + t(530, y + 34, b, sz=15)
        s += path(f'M310,{y-30} L310,{y-12} L292,{y+12} L348,{y+12} L330,{y-12} L330,{y-30}', fill=SKY)
    s += rect(88, 70, 44, 50, DARK, rx=6) + line(88, 85, 132, 85, c=GREY, sw=3) + line(88, 105, 132, 105, c=GREY, sw=3)
    s += rect(500, 70, 26, 48, SKY, rx=8) + rect(506, 62, 14, 10, CORAL, rx=3)
    s += path('M545,80 C565,70 575,100 555,108 C540,115 535,95 545,80', fill='none', stroke=TANG, sw=5)
    s += ell(110, 200, 26, 14, MINT, rot=-30) + line(92, 214, 128, 186, sw=2)
    s += rect(505, 185, 50, 22, CORAL, rx=11) + rect(530, 185, 25, 22, W, rx=0, o=False) + rect(505, 185, 50, 22, 'none', rx=11)
    s += rect(30, 290, 285, 50, LMINT, rx=16) + t(172, 321, '+ cheap, strong, light', sz=15)
    s += rect(325, 290, 285, 50, LPINK, rx=16) + t(467, 321, '− pollution, non-renewable', sz=15)
    return s


@D(S + 'u2/l1', 'physical-vs-chemical-change', 'Physical and chemical changes',
   'In a physical change such as melting, the same molecules just rearrange. In a chemical change such as burning carbon, atoms rearrange to make new substances (carbon + oxygen → carbon dioxide).', h=370)
def _():
    s = ''
    for y in (20, 190):
        s += rect(15, y, 610, 160, W, rx=20)
    s += t(100, 85, 'Physical', sz=19) + t(100, 108, 'melting ice', sz=14, fill=DARK) + t(100, 130, 'same substance', sz=14, fill=MINT)
    s += t(100, 255, 'Chemical', sz=19) + t(100, 278, 'burning carbon', sz=14, fill=DARK) + t(100, 300, 'new substance', sz=14, fill=CORAL)
    for i in range(3):
        for j in range(2):
            s += water(240 + i * 44, 75 + j * 44, 1.0, 0)
    s += farrow(355, 100, 415, 100, LSUN, w=12, hl=16, hw=28)
    for x, y, r in [(450, 60, 30), (520, 90, -60), (585, 60, 100), (470, 125, 200), (560, 135, 45), (510, 50, 150)]:
        s += water(x, y, 1.0, r)
    s += t(275, 170, 'ice (H₂O)', sz=13, fill=DARK) + t(515, 170, 'water (H₂O)', sz=13, fill=DARK)
    for i in range(2):
        s += circ(235, 235 + i * 40, 11, DARK, extra=' stroke-width="2"') + t(238, 256 + i * 40, '', sz=1)
        s += o2(290, 235 + i * 40)
    s += t(262, 258, '+', sz=20)
    s += farrow(345, 255, 410, 255, LSUN, w=12, hl=16, hw=28)
    s += co2(480, 235) + co2(540, 280)
    s += t(262, 335, 'C + O₂', sz=14, fill=DARK) + t(510, 335, 'CO₂ (new)', sz=14, fill=DARK)
    return s


@D(S + 'u2/l2', 'evidence-of-reaction', 'Signs of a chemical reaction',
   'Five signs that a chemical reaction may have happened: gas bubbles, a colour change, a temperature change, a precipitate (solid) forming, and light or smell.', h=360)
def _():
    s = hd(320, 38, 'Signs of a chemical reaction', sz=20)
    xs = [14 + i * 123 for i in range(5)]
    for x in xs:
        s += rect(x, 58, 116, 200, W, rx=18)
    c = [x + 58 for x in xs]
    s += tube(c[0], 80, 110, LSKY, 0.65)
    for dx, dy, r in [(-5, 165, 4), (5, 150, 5), (-3, 130, 4), (6, 118, 3)]:
        s += circ(c[0] + dx, dy, r, W, extra=' stroke-width="2"')
    s += tube(c[1] - 24, 90, 100, SKY, 0.6) + tube(c[1] + 24, 90, 100, MINT, 0.6)
    s += head(c[1] + 5, 150, 0, INK, 6)
    s += thermo(c[2], 75, 65, CORAL, h=85)
    s += line(c[2] + 20, 120, c[2] + 20, 95, c=CORAL, sw=4) + head(c[2] + 20, 88, -90, CORAL, 7)
    s += tube(c[3], 80, 110, LSUN, 0.65)
    s += path(f'M{c[3]-12},{176} A12,12 0 0 0 {c[3]+12},176 Z', fill=W, stroke=INK, sw=2)
    for k in range(8):
        a = math.radians(k * 45)
        s += line(c[4] + math.cos(a) * 30, 135 + math.sin(a) * 30, c[4] + math.cos(a) * 44, 135 + math.sin(a) * 44, c=TANG, sw=4)
    s += circ(c[4], 135, 22, SUN)
    labels = ['Gas\nbubbles', 'Colour\nchange', 'Temperature\nchange', 'Precipitate\n(solid forms)', 'Light or\nsmell']
    for x, L in zip(c, labels):
        s += t(x, 222, L, sz=14, lh=18)
    s += rect(40, 278, 560, 64, LSUN, rx=18)
    s += t(320, 305, 'Best evidence: products have new properties.', sz=15)
    s += t(320, 328, 'Careful: boiling also makes bubbles (physical).', sz=14, fill=DARK)
    return s


def flask(x, y, liq, balloon=None):
    s = ''
    if balloon:
        s += ell(x, y - 22 - balloon, 20 + balloon / 3, 12 + balloon, PINK)
    s += path(f'M{x-11},{y} L{x-11},{y+30} L{x-48},{y+105} C{x-52},{y+112} {x-48},{y+118} {x-40},{y+118} L{x+40},{y+118} '
              f'C{x+48},{y+118} {x+52},{y+112} {x+48},{y+105} L{x+11},{y+30} L{x+11},{y} Z', fill=W)
    s += path(f'M{x-36},{y+80} L{x+36},{y+80} L{x+48},{y+105} C{x+52},{y+112} {x+48},{y+118} {x+40},{y+118} L{x-40},{y+118} '
              f'C{x-48},{y+118} {x-52},{y+112} {x-48},{y+105} Z', fill=liq)
    return s


@D(S + 'u2/l3', 'conservation-of-mass', 'Conservation of mass',
   'In a closed flask the mass before and after a reaction is the same (150.0 g) because atoms are only rearranged. In an open container gas escapes, so the mass seems to drop.', h=400)
def _():
    s = hd(320, 36, 'Closed system: mass before = mass after', sz=20)
    for x, lab, bal in [(160, 'Before', None), (480, 'After', 9)]:
        s += flask(x, 112, LSKY if bal is None else LMINT, balloon=(4 if bal is None else bal))
        if bal:
            for dx, dy in [(-15, 207), (10, 200), (0, 217), (20, 212)]:
                s += circ(x + dx, dy, 4, W, extra=' stroke-width="2"')
        s += rect(x - 95, 230, 190, 24, GREY, rx=8) + rect(x - 75, 254, 150, 50, DARK, rx=10)
        s += t(x, 288, '150.0 g', sz=24, fill=LIME, wt=800)
        s += t(x, 330, lab, sz=17)
    s += farrow(275, 190, 365, 190, LSUN, w=14, hl=20, hw=32)
    s += t(320, 168, 'reaction', sz=14)
    s += rect(40, 345, 560, 42, LPINK, rx=18) + t(320, 372, 'Open container: gas escapes, so the mass seems to drop.', sz=14)
    return s


@D(S + 'u2/l4', 'balancing-equations', 'Modelling a balanced reaction',
   'Particle model of 2H₂ + O₂ → 2H₂O: four hydrogen atoms and two oxygen atoms on each side, so the equation is balanced.', h=350)
def _():
    s = hd(320, 38, 'Atoms are rearranged, not created')
    def h2(x, y):
        return circ(x - 9, y, 11, W, extra=' stroke-width="2"') + circ(x + 9, y, 11, W, extra=' stroke-width="2"')
    s += h2(70, 115) + h2(70, 170)
    s += t(125, 150, '+', sz=28)
    s += circ(170, 142, 15, CORAL) + circ(192, 142, 15, CORAL)
    s += farrow(240, 142, 340, 142, LSUN, w=14, hl=20, hw=32)
    for x in (420, 530):
        s += circ(x - 17, 160, 12, W, extra=' stroke-width="2"') + circ(x + 17, 160, 12, W, extra=' stroke-width="2"') + circ(x, 140, 18, CORAL)
    s += t(70, 225, '2H₂', sz=22, wt=800) + t(181, 225, 'O₂', sz=22, wt=800) + t(475, 225, '2H₂O', sz=22, wt=800)
    s += rect(110, 255, 420, 76, W, rx=18)
    s += t(250, 284, 'H atoms:', sz=16, a='e') + t(270, 284, '4  →  4  ✓', sz=16, a='s', fill=MINT)
    s += t(250, 314, 'O atoms:', sz=16, a='e') + t(270, 314, '2  →  2  ✓', sz=16, a='s', fill=MINT)
    s += t(320, 80, 'Change the big numbers, never the small ones.', sz=14, fill=DARK)
    return s


@D(S + 'u2/l5', 'exothermic-endothermic', 'Exothermic and endothermic reactions',
   'Exothermic reactions release energy so the surroundings get warmer (burning, hand warmers). Endothermic reactions absorb energy so the surroundings get colder (cold packs, photosynthesis).', h=380)
def _():
    s = ''
    for x, c in ((15, LTANG), (325, LSKY)):
        s += rect(x, 15, 300, 350, c, rx=20)
    s += t(165, 52, 'Exothermic', sz=20) + t(475, 52, 'Endothermic', sz=20)
    for cx, out in ((140, True), (450, False)):
        s += path(f'M{cx-45},120 L{cx-45},220 C{cx-45},232 {cx-38},236 {cx-28},236 L{cx+28},236 C{cx+38},236 {cx+45},232 {cx+45},220 L{cx+45},120', fill=W)
        s += rect(cx - 43, 165, 86, 69, CORAL if out else SKY, rx=6, o=False, extra=' opacity="0.6"')
        for a in (180, 270, 0):
            r = math.radians(a)
            x1, y1 = cx + math.cos(r) * 60, 185 + math.sin(r) * 75
            x2, y2 = cx + math.cos(r) * 95, 185 + math.sin(r) * 105
            if out:
                s += farrow(x1, y1, x2, y2, CORAL, w=10, hl=14, hw=22)
            else:
                s += farrow(x2, y2, x1, y1, SKY, w=10, hl=14, hw=22)
    s += thermo(272, 95, 100, CORAL) + thermo(582, 95, 25, SKY)
    s += t(165, 282, 'releases energy', sz=16) + t(165, 305, 'surroundings warm up', sz=14, fill=DARK)
    s += t(165, 340, 'burning, hand warmers', sz=14, fill=CORAL)
    s += t(475, 282, 'absorbs energy', sz=16) + t(475, 305, 'surroundings cool down', sz=14, fill=DARK)
    s += t(475, 340, 'cold packs, photosynthesis', sz=14, fill=GRAPE)
    return s


@D(S + 'u3/l1', 'photosynthesis', 'Photosynthesis',
   'Photosynthesis in a leaf: using light energy absorbed by chlorophyll in chloroplasts, carbon dioxide and water are turned into glucose and oxygen.', h=420)
def _():
    s = sun(75, 75, 32, rays=10, rl=12)
    s += path('M170,210 C220,110 400,90 480,200 C400,300 230,300 170,210 Z', fill=MINT)
    s += path('M170,210 L480,200', stroke=INK, sw=3)
    for x in (240, 310, 380):
        s += line(x, 208, x + 30, 160, sw=2) + line(x, 207, x + 30, 252, sw=2)
    s += line(110, 210, 170, 210, c=INK, sw=6)
    s += farrow(110, 105, 220, 160, SUN, w=14) + t(155, 110, 'light energy', sz=15, a='s')
    s += farrow(30, 170, 190, 190, LSKY, w=14) + t(40, 155, 'carbon dioxide', sz=15, a='s')
    s += farrow(110, 300, 210, 240, LSKY, w=14) + t(30, 325, 'water (from roots)', sz=15, a='s')
    s += farrow(440, 170, 590, 120, W, w=14) + t(605, 95, 'oxygen', sz=15, a='e')
    s += farrow(410, 255, 560, 300, LSUN, w=14) + t(605, 330, 'glucose (sugar)', sz=15, a='e')
    s += t(325, 215, 'chloroplasts', sz=14, fill=W)
    s += rect(40, 350, 560, 56, W, rx=18)
    s += t(320, 374, 'carbon dioxide + water → glucose + oxygen', sz=16)
    s += t(320, 396, '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂', sz=14, fill=DARK)
    return s


@D(S + 'u3/l2', 'cellular-respiration', 'Cellular respiration',
   'Cellular respiration in a mitochondrion: glucose and oxygen react to release energy, producing carbon dioxide and water. It happens in both plant and animal cells.', h=380)
def _():
    s = hd(320, 38, 'Respiration happens in mitochondria', sz=20)
    s += ell(320, 170, 130, 75, TANG)
    s += path('M215,170 C225,130 245,130 250,170 C255,210 275,210 280,170 C285,130 305,130 310,170 C315,210 335,210 340,170 '
              'C345,130 365,130 370,170 C375,210 395,210 400,170 C405,130 420,135 425,165', stroke=INK, sw=3, fill=SUN)
    s += farrow(30, 125, 175, 145, W, w=12, hl=18, hw=28) + t(35, 110, 'glucose', sz=16, a='s')
    s += farrow(30, 220, 175, 195, LSKY, w=12, hl=18, hw=28) + t(35, 250, 'oxygen', sz=16, a='s')
    s += farrow(465, 120, 600, 90, GREY, w=12, hl=18, hw=28) + t(600, 72, 'carbon dioxide', sz=15, a='e')
    s += farrow(470, 170, 600, 170, LSKY, w=12, hl=18, hw=28) + t(600, 148, 'water', sz=15, a='e')
    s += farrow(465, 220, 600, 250, SUN, w=12, hl=18, hw=28) + t(600, 275, 'ENERGY', sz=16, a='e', fill=CORAL)
    s += rect(40, 300, 560, 64, W, rx=18)
    s += t(320, 326, 'glucose + oxygen → carbon dioxide + water + energy', sz=15)
    s += t(320, 350, 'in plant AND animal cells: the reverse of photosynthesis', sz=14, fill=DARK)
    return s


@D(S + 'u3/l3', 'food-molecules', 'Building and burning food molecules',
   'Digestion breaks starch into glucose. Cells then use glucose either to build new molecules for growth or in respiration to release energy. Atoms are rearranged, not lost.', h=400)
def _():
    s = hd(320, 38, 'What happens to the food you eat', sz=20)
    for i in range(6):
        x = 60 + i * 34
        s += hexa(x, 110, 16, LSUN)
        if i < 5:
            s += line(x + 15, 110, x + 19, 110, sw=4)
    s += t(145, 155, 'starch (big molecule)', sz=15)
    s += farrow(260, 110, 340, 110, LPINK, w=12, hl=16, hw=26) + t(300, 85, 'digestion', sz=14)
    for i in range(6):
        s += hexa(380 + (i % 3) * 50, 95 + (i // 3) * 40, 15, LSUN)
    s += t(430, 175, 'glucose (small)', sz=15)
    s += farrow(400, 190, 220, 250, LMINT, w=12, hl=16, hw=26) + farrow(460, 190, 500, 250, LTANG, w=12, hl=16, hw=26)
    s += rect(40, 260, 260, 110, LMINT, rx=18) + t(170, 292, 'Build new molecules', sz=16) + t(170, 316, 'muscle, bone → growth', sz=14, fill=DARK)
    s += rect(340, 260, 260, 110, LTANG, rx=18) + t(470, 292, 'Respiration', sz=16) + t(470, 316, 'releases energy', sz=14, fill=DARK)
    s += t(320, 390, 'Atoms are conserved, just rearranged.', sz=14, fill=GRAPE)
    return s


@D(S + 'u3/l4', 'energy-pyramid', 'Energy pyramid',
   'An energy pyramid: producers have the most energy, and only about 10% passes to each higher level (10 000 → 1 000 → 100 → 10 kJ). The rest is lost as heat.', h=420)
def _():
    s = hd(320, 38, 'Only about 10% passes up each level', sz=20)
    cx = 260
    def hw(y): return 45 + (y - 95) / 285 * 185
    levels = [(95, 165, 'Tertiary', '10 kJ', CORAL), (165, 235, 'Secondary', '100 kJ', TANG),
              (235, 305, 'Primary consumers', '1 000 kJ', SUN), (305, 375, 'Producers', '10 000 kJ', LIME)]
    for y0, y1, a, b, c in levels:
        s += poly([(cx - hw(y0), y0), (cx + hw(y0), y0), (cx + hw(y1), y1), (cx - hw(y1), y1)], c)
        s += t(cx, (y0 + y1) / 2 - 2, a, sz=15) + t(cx, (y0 + y1) / 2 + 18, b, sz=14, fill=DARK)
        x0 = cx + hw((y0 + y1) / 2) + 14
        s += path(wave(x0, x0 + 70, (y0 + y1) / 2, 5, 18), stroke=CORAL, sw=3) + head(x0 + 78, (y0 + y1) / 2, 0, CORAL, 7)
    s += t(560, 205, 'heat lost', sz=15) + t(560, 225, 'at every', sz=15) + t(560, 245, 'level', sz=15)
    return s


@D(S + 'u3/l5', 'carbon-cycle', 'The carbon cycle',
   'The carbon cycle: photosynthesis takes CO₂ from the air; respiration, decomposition and burning fossil fuels put CO₂ back. Dead organisms can become fossil fuels over millions of years.', h=440)
def _():
    s = rect(150, 40, 340, 60, LSKY, rx=30) + t(320, 77, 'CO₂ in the air', sz=20, wt=800)
    s += rect(15, 330, 610, 95, '#D8C3A5', rx=0, o=False) + path('M15,330 L625,330', sw=3)
    s += rect(330, 375, 290, 40, DARK, rx=10) + t(475, 400, 'fossil fuels (coal, oil, gas)', sz=14, fill=W)
    s += rect(123, 260, 16, 70, '#8B5E3C', rx=4) + circ(131, 240, 40, MINT)
    s += ell(300, 300, 40, 22, W) + circ(335, 280, 14, W) + rect(275, 312, 9, 18, W, rx=3) + rect(315, 312, 9, 18, W, rx=3)
    s += rect(408, 305, 12, 25, W, rx=4) + path('M392,308 C392,285 436,285 436,308 Z', fill=CORAL)
    s += rect(510, 270, 90, 60, GREY, rx=6) + rect(570, 225, 18, 48, GREY, rx=3)
    s += farrow(165, 105, 165, 195, MINT, w=12, hl=16, hw=26) + t(181, 160, 'photosynthesis', sz=14, a='s', halo=True)
    s += farrow(105, 195, 105, 105, CORAL, w=12, hl=16, hw=26) + t(90, 135, 'respiration', sz=13, a='e', halo=True)
    s += farrow(300, 265, 300, 105, CORAL, w=12, hl=16, hw=26)
    s += t(316, 245, 'respiration', sz=13, a='s', halo=True)
    s += line(175, 285, 252, 295, arrow=True) + t(215, 318, 'eating', sz=13, halo=True)
    s += farrow(414, 282, 414, 105, CORAL, w=12, hl=16, hw=26) + t(428, 200, 'decomposition', sz=14, a='s', halo=True)
    s += farrow(579, 220, 500, 100, CORAL, w=12, hl=16, hw=26) + t(560, 150, 'burning', sz=14, a='s', halo=True)
    s += farrow(555, 375, 555, 338, W, w=10, hl=12, hw=20)
    s += apath('M200,345 C230,380 270,390 322,394', c=INK, sw=3, dash='6 6')
    s += t(180, 400, 'millions of years', sz=13, fill=DARK)
    return s


@D(S + 'u4/l1', 'carrying-capacity', 'Population growth and carrying capacity',
   'A population graph: numbers grow quickly while resources are plentiful, then level off near the carrying capacity when limiting factors such as food or space run short.', h=380)
def _():
    s = hd(320, 38, 'Populations level off at the carrying capacity', sz=19)
    s += axes(80, 320, 610, 70, 'Time', 'Population size')
    K = 120
    s += line(82, K, 600, K, c=CORAL, sw=3, dash='10 7') + t(595, K - 10, 'carrying capacity', sz=15, a='e', fill=CORAL)
    pts = []
    for i in range(0, 101):
        x = 85 + i * 5
        y = 318 - (318 - K - 6) / (1 + math.exp(-(i - 40) / 8))
        pts.append((x, y))
    s += tline(pts, MINT, sw=6)
    s += rect(110, 200, 150, 52, W, rx=14) + t(185, 222, 'fast growth', sz=15) + t(185, 242, 'plenty of food', sz=13, fill=DARK)
    s += rect(400, 165, 190, 52, W, rx=14) + t(495, 187, 'levels off', sz=15) + t(495, 207, 'limiting factors', sz=13, fill=DARK)
    s += t(320, 372, 'Limiting factors: food, water, space, predators, disease', sz=13, fill=DARK)
    return s


@D(S + 'u4/l2', 'symbiosis', 'Types of symbiosis',
   'Three kinds of symbiosis: mutualism, where both benefit (bees and flowers); parasitism, where one benefits and the other is harmed (tick on a dog); commensalism, where one benefits and the other is unaffected (barnacles on a whale).', h=360)
def _():
    s = ''
    cards = [(15, 'Mutualism', '+', '+', 'both benefit', 'bee + flower', LMINT),
             (220, 'Parasitism', '+', '−', 'one gains, one harmed', 'tick + dog', LPINK),
             (425, 'Commensalism', '+', '0', 'one gains, one unaffected', 'barnacle + whale', LSKY)]
    for x, name, a, b, l1, l2, c in cards:
        s += rect(x, 15, 200, 330, c, rx=20) + t(x + 100, 50, name, sz=19)
        s += t(x + 100, 285, l1, sz=14) + t(x + 100, 310, l2, sz=14, fill=DARK)
        s += circ(x + 70, 240, 15, W) + t(x + 70, 246, a, sz=18, wt=800) + circ(x + 130, 240, 15, W) + t(x + 130, 246, b, sz=18, wt=800)
    for k in range(6):
        a = math.radians(k * 60)
        s += circ(80 + math.cos(a) * 20, 160 + math.sin(a) * 20, 13, PINK)
    s += circ(80, 160, 12, SUN)
    s += line(80, 180, 80, 215, c=MINT, sw=5)
    s += ell(150, 115, 13, 8, W, rot=-20) + ell(140, 110, 10, 7, W, rot=30)
    s += ell(145, 125, 20, 12, SUN)
    s += line(140, 115, 140, 135, sw=3) + line(150, 114, 150, 136, sw=3)
    s += ell(320, 160, 55, 28, TANG) + circ(375, 135, 22, TANG) + ell(385, 120, 8, 14, '#C9692A', rot=20)
    for dx in (-35, -10, 20, 40):
        s += rect(320 + dx - 4, 180, 9, 30, TANG, rx=4)
    s += circ(312, 133, 7, DARK, extra=' stroke-width="2"')
    for dx in (-8, 8):
        s += line(312 + dx * 0.6, 133, 312 + dx * 1.4, 125, sw=2)
    s += path('M440,175 C440,120 560,110 590,150 C600,160 610,150 612,140 C615,165 610,185 590,180 C560,205 470,210 440,175 Z', fill=SKY)
    s += circ(470, 160, 4, INK, o=False)
    for x in (500, 520, 540):
        s += poly([(x - 7, 135), (x, 120), (x + 7, 135)], GREY)
    return s


@D(S + 'u4/l3', 'food-web', 'A food web',
   'A food web: arrows point from the food to the eater, showing the direction energy flows from producers (grass, berry bush) to consumers such as rabbits, mice, snakes, foxes and hawks.', h=420)
def _():
    s = t(30, 40, 'Arrows point in the direction energy flows: food → eater', sz=14, a='s', fill=DARK)
    N = {'hawk': (300, 80, 'Hawk', CORAL), 'frog': (110, 175, 'Frog', TANG), 'snake': (300, 175, 'Snake', TANG), 'fox': (460, 175, 'Fox', TANG),
         'gh': (90, 275, 'Grasshopper', SUN), 'rabbit': (260, 275, 'Rabbit', SUN), 'mouse': (410, 275, 'Mouse', SUN),
         'grass': (170, 370, 'Grass', LIME), 'bush': (410, 370, 'Berry bush', LIME)}
    E = [('grass', 'gh'), ('grass', 'rabbit'), ('grass', 'mouse'), ('bush', 'mouse'), ('bush', 'rabbit'), ('gh', 'frog'),
         ('frog', 'snake'), ('mouse', 'snake'), ('rabbit', 'fox'), ('mouse', 'fox'), ('snake', 'hawk'), ('frog', 'hawk')]
    for a, b in E:
        x1, y1 = N[a][:2]; x2, y2 = N[b][:2]
        L = math.hypot(x2 - x1, y2 - y1)
        ux, uy = (x2 - x1) / L, (y2 - y1) / L
        s += line(x1 + ux * 22, y1 + uy * 22, x2 - ux * 26, y2 - uy * 26, sw=3, arrow=True)
    for k, (x, y, lab, c) in N.items():
        s += pill(x, y, lab, c, sz=15)
    for y, l1, l2 in [(80, 'Top', 'consumer'), (175, 'Secondary', 'consumers'), (275, 'Primary', 'consumers'), (370, 'Producers', '')]:
        s += t(615, y - 2 if l2 else y + 5, l1, sz=14, a='e', fill=GRAPE) + (t(615, y + 16, l2, sz=14, a='e', fill=GRAPE) if l2 else '')
    return s


@D(S + 'u5/l1', 'rock-cycle', 'The rock cycle',
   'The rock cycle: magma cools to form igneous rock; weathering, erosion, deposition and compaction make sedimentary rock; heat and pressure make metamorphic rock; melting turns rock back into magma.', h=430)
def _():
    s = hd(320, 36, 'The rock cycle', sz=20)
    nodes = {'ig': (150, 105, 'Igneous', 'granite, basalt', CORAL), 'sed': (490, 105, 'Sedimentary', 'sandstone, limestone', SUN),
             'met': (490, 325, 'Metamorphic', 'marble, slate', GRAPE), 'mag': (150, 325, 'Magma', 'melted rock', TANG)}
    s += farrow(240, 105, 395, 105, W, w=12, hl=16, hw=26) + t(318, 64, 'weathering, erosion,', sz=13) + t(318, 82, 'deposition, compaction', sz=13)
    s += farrow(490, 150, 490, 278, W, w=12, hl=16, hw=26) + t(505, 205, 'heat +', sz=13, a='s') + t(505, 222, 'pressure', sz=13, a='s')
    s += farrow(395, 325, 240, 325, W, w=12, hl=16, hw=26) + t(316, 352, 'melting', sz=13)
    s += farrow(150, 278, 150, 150, W, w=12, hl=16, hw=26) + t(135, 205, 'cooling', sz=13, a='e')
    s += line(225, 150, 410, 282, arrow=True, dash='7 6') + t(300, 230, 'heat + pressure', sz=13, halo=True)
    for k, (x, y, a, b, c) in nodes.items():
        s += rect(x - 85, y - 40, 170, 80, c, rx=22) + t(x, y - 4, a, sz=18, fill=W if c == GRAPE else None) + t(x, y + 20, b, sz=13, fill=W if c == GRAPE else DARK)
    s += t(320, 400, 'Sun drives weathering; Earth’s inner heat drives melting.', sz=14, fill=DARK)
    return s


@D(S + 'u5/l2', 'oil-formation', 'How oil and gas formed',
   'How oil and gas formed: tiny sea organisms died and sank, were buried under layers of sediment, and over millions of years heat and pressure turned them into oil and gas trapped in rock.', h=370)
def _():
    s = ''
    for i, x in enumerate((15, 222, 429)):
        s += rect(x, 15, 196, 340, W, rx=20)
        s += t(x + 98, 48, ['1. Sea life dies', '2. Buried', '3. Heat + pressure'][i], sz=16)
    s += rect(28, 70, 170, 170, LSKY, rx=6, o=False) + rect(28, 240, 170, 30, '#D8C3A5', rx=4)
    for x, y in [(60, 110), (110, 150), (160, 100), (90, 200), (140, 215)]:
        s += circ(x, y, 7, LIME, extra=' stroke-width="2"')
        s += line(x, y + 12, x, y + 22, sw=2, arrow=True)
    s += t(113, 300, 'tiny organisms', sz=14) + t(113, 320, 'sink to the sea floor', sz=13, fill=DARK)
    cols = ['#E8D5B5', '#D8C3A5', '#C9A27A', '#B88A5E']
    for k, c in enumerate(cols):
        s += rect(235, 90 + k * 38, 170, 38, c, rx=0)
    for x in (260, 300, 345, 385):
        s += circ(x, 225, 5, LIME, extra=' stroke-width="2"')
    s += t(320, 300, 'layers of sediment', sz=14) + t(320, 320, 'pile on top', sz=13, fill=DARK)
    for k, c in enumerate(cols):
        s += rect(442, 90 + k * 38, 170, 38, c, rx=0)
    s += path('M450,215 C470,195 590,195 605,215 L605,240 L450,240 Z', fill=DARK)
    s += rect(522, 82, 8, 135, GREY, rx=2) + poly([(510, 82), (526, 62), (542, 82)], GREY)
    for k in range(5):
        s += line(470 + k * 30, 262, 470 + k * 30, 250, c=CORAL, sw=3, arrow=True)
    s += t(527, 300, 'oil + gas form', sz=14) + t(527, 320, 'over millions of years', sz=13, fill=DARK)
    return s


@D(S + 'u5/l3', 'human-population', 'Human population growth',
   "Graph of world population: about 1 billion in 1800, 2 billion around 1927, and over 8 billion by 2022.", h=390)
def _():
    s = hd(320, 38, 'World population since 1800', sz=20)
    s += axes(90, 320, 610, 60, 'Year', 'People (billions)', xo=60)
    data = [(1800, 1), (1850, 1.2), (1900, 1.6), (1927, 2), (1960, 3), (1974, 4), (1987, 5), (1999, 6), (2011, 7), (2022, 8)]
    def X(yr): return 100 + (yr - 1800) / 230 * 490
    def Y(v): return 320 - v / 9 * 250
    s += t(80, 325, '0', sz=14, a='e')
    for v in range(2, 9, 2):
        s += line(92, Y(v), 600, Y(v), c=GREY, sw=1.5, dash='4 6') + t(80, Y(v) + 5, str(v), sz=14, a='e')
    for yr in (1800, 1900, 2000):
        s += t(X(yr), 342, str(yr), sz=14)
    pts = [(X(a), Y(b)) for a, b in data]
    s += tline(pts, GRAPE, sw=5)
    for (a, b), (x, y) in zip(data, pts):
        if b in (1, 2, 8):
            s += circ(x, y, 7, SUN)
    s += t(X(1800), Y(1) - 16, '1 billion', sz=14, a='s')
    s += t(X(1927) - 6, Y(2) - 14, '2 billion (1927)', sz=14, a='e')
    s += t(X(2022) - 14, Y(8) + 5, '8 billion (2022)', sz=14, a='e')
    return s
