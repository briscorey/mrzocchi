import math, random
from lib import *

S = 'science-6/'


@D(S + 'u1/l2', 'cells', 'Plant and animal cells',
   'An animal cell and a plant cell side by side: both have a nucleus, cell membrane, cytoplasm and mitochondria; only the plant cell has a cell wall, chloroplasts and a large vacuole.', h=440)
def _():
    s = hd(140, 50, 'Animal cell') + hd(500, 50, 'Plant cell')
    # animal
    s += ell(140, 215, 105, 115, LPINK)
    s += circ(140, 195, 32, GRAPE) + circ(148, 188, 9, '#5A3FD9', o=False)
    for x, y, r in [(85, 280, 30), (200, 272, -20), (185, 135, 35)]:
        s += ell(x, y, 17, 9, TANG, rot=r)
    # plant
    s += rect(395, 95, 210, 240, LIME, rx=10)
    s += rect(405, 105, 190, 220, LMINT, rx=6)
    s += rect(445, 150, 110, 140, SKY, rx=22)
    s += circ(428, 132, 18, GRAPE)
    for x, y in [(578, 140), (578, 220), (578, 300), (480, 312), (530, 312), (500, 126)]:
        s += ell(x, y, 14, 8, MINT)
    s += ell(423, 290, 7, 14, TANG)
    # shared labels in the middle
    rows = [('nucleus', 140, (172, 195), (410, 132)), ('cell membrane', 190, (243, 190), (405, 190)),
            ('cytoplasm', 240, (195, 245), (422, 225)), ('mitochondrion', 290, (102, 280), (416, 290))]
    for lab, y, a, b in rows:
        w = len(lab) * 4.6
        s += line(320 - w - 6, y - 5, a[0], a[1], sw=2) + line(320 + w + 6, y - 5, b[0], b[1], sw=2)
        s += t(320, y, lab, sz=15)
    s += t(320, 90, 'Both have:', sz=15, fill=GRAPE)
    s += t(40, 398, 'Plant cells only:', sz=16, a='s')
    s += pill(245, 393, 'cell wall', LIME) + pill(380, 393, 'chloroplast', MINT) + pill(510, 393, 'vacuole', SKY)
    return s


@D(S + 'u1/l3', 'specialised-cells', 'Specialised cells',
   'Three specialised cells: a red blood cell (no nucleus, dented disc), a nerve cell (long and branched) and a root hair cell (long thin hair for absorbing water).', h=400)
def _():
    s = ''
    xs = [20, 225, 430]
    for x in xs:
        s += rect(x, 20, 190, 360, W, rx=20)
    s += t(115, 58, 'Red blood cell', sz=18) + t(320, 58, 'Nerve cell', sz=18) + t(525, 58, 'Root hair cell', sz=18)
    # RBC: face view and side view
    s += circ(115, 150, 58, CORAL) + circ(115, 150, 30, '#FF8A9E', o=False)
    s += path('M60,255 C60,232 90,232 115,246 C140,232 170,232 170,255 C170,278 140,278 115,264 C90,278 60,278 60,255 Z', fill=CORAL)
    s += t(115, 300, 'side view', sz=14, fill=DARK)
    s += t(115, 335, 'No nucleus', sz=15) + t(115, 357, 'More room for O₂', sz=15)
    # neuron
    cx, cy = 270, 120
    for a in range(0, 360, 60):
        r = math.radians(a + 20)
        x2, y2 = cx + math.cos(r) * 38, cy + math.sin(r) * 38
        s += line(cx, cy, x2, y2, c=INK, sw=4)
        s += line(x2, y2, x2 + math.cos(r + .5) * 14, y2 + math.sin(r + .5) * 14, sw=3)
        s += line(x2, y2, x2 + math.cos(r - .5) * 14, y2 + math.sin(r - .5) * 14, sw=3)
    s += path('M285,135 C320,170 300,220 340,250 C360,265 370,262 372,280', stroke=INK, sw=11)
    s += path('M285,135 C320,170 300,220 340,250 C360,265 370,262 372,280', stroke=SUN, sw=6)
    for a in (-40, 0, 40):
        r = math.radians(90 + a)
        s += line(372, 280, 372 + math.cos(r) * 22, 280 + math.sin(r) * 22, sw=3)
    s += circ(cx, cy, 20, GRAPE) + circ(cx, cy, 7, '#5A3FD9', o=False)
    s += t(320, 335, 'Long and branched', sz=15) + t(320, 357, 'Carries messages far', sz=15)
    # root hair
    s += rect(445, 95, 160, 210, '#8B5E3C', rx=12, o=False, extra=' opacity="0.25"')
    s += path('M460,140 L520,140 L520,170 L590,170 C600,170 600,190 590,190 L520,190 L520,230 L460,230 Z', fill=LIME)
    s += circ(485, 185, 13, GRAPE)
    for y in (125, 270):
        s += circ(560, y, 6, SKY, o=False) + circ(578, y + 10, 5, SKY, o=False)
    s += line(565, 250, 565, 205, c=SKY, sw=4) + head(565, 198, -90, SKY, 7)
    s += t(470, 290, 'soil', sz=14, a='s', fill=DARK) + t(560, 160, 'hair', sz=14)
    s += t(525, 335, 'Long thin hair', sz=15) + t(525, 357, 'More area for water', sz=15)
    return s


@D(S + 'u1/l4', 'levels-of-organisation', 'Levels of organisation',
   'Levels of organisation: a muscle cell forms muscle tissue, which forms the heart (an organ), part of the circulatory system (an organ system), inside a whole organism.', h=330)
def _():
    s = hd(320, 44, 'cell → tissue → organ → organ system → organism', sz=20)
    xs = [68, 194, 320, 446, 572]
    cy = 165
    for i, x in enumerate(xs):
        s += circ(x, cy, 52, [LPINK, LSUN, LTANG, LSKY, LMINT][i])
        if i < 4:
            s += head(x + 70, cy, 0, INK, 8)
    # cell
    s += ell(68, cy, 34, 12, PINK) + ell(68, cy, 8, 5, GRAPE, o=False)
    # tissue
    for dy in (-22, 0, 22):
        for dx in (-14, 14):
            s += ell(194 + dx + (dy % 2) * 3, cy + dy, 16, 8, PINK)
    # organ
    s += heart(320, cy - 8, 1.0, CORAL)
    # system
    s += path(f'M446,{cy-40} C490,{cy-40} 490,{cy+40} 446,{cy+40} C402,{cy+40} 402,{cy-40} 446,{cy-40}', stroke=CORAL, sw=5)
    s += path(f'M446,{cy-30} C470,{cy-30} 475,{cy+30} 446,{cy+30}', stroke=SKY, sw=5)
    s += heart(446, cy - 6, 0.5, CORAL)
    # organism
    s += person(572, cy + 44, 0.95, MINT)
    labels = [('Cell', 'muscle cell'), ('Tissue', 'muscle tissue'), ('Organ', 'heart'), ('Organ system', 'circulatory'), ('Organism', 'you!')]
    for x, (a, b) in zip(xs, labels):
        s += t(x, 250, a, sz=17) + t(x, 274, b, sz=14, fill=DARK)
    s += t(320, 312, 'Each level is made of the level before it.', sz=15)
    return s


@D(S + 'u1/l5', 'body-systems-exercise', 'Body systems during exercise',
   'During exercise the muscular, respiratory, circulatory and digestive systems work together, coordinated by the nervous system.', h=400)
def _():
    s = hd(320, 42, 'Body systems work together when you exercise', sz=19)
    boxes = {'mus': (40, 75, 'Muscular', 'needs more energy', PINK), 'res': (400, 75, 'Respiratory', 'breathes faster', SKY),
             'cir': (400, 280, 'Circulatory', 'heart pumps faster', CORAL), 'dig': (40, 280, 'Digestive', 'supplies glucose', TANG)}
    for k, (x, y, a, b, c) in boxes.items():
        s += rect(x, y, 200, 80, c, rx=18) + t(x + 100, y + 33, a, sz=19) + t(x + 100, y + 60, b, sz=15)
    s += rect(220, 185, 200, 60, GRAPE, rx=30) + t(320, 212, 'Nervous system', sz=17, fill=W) + t(320, 233, 'coordinates', sz=14, fill=W)
    s += line(246, 115, 392, 115, arrow=True) + t(320, 105, 'need O₂', sz=14)
    s += line(500, 162, 500, 272, arrow=True) + t(510, 222, 'O₂ into', sz=14, a='s') + t(510, 240, 'blood', sz=14, a='s')
    s += line(248, 330, 392, 330, arrow=True) + t(320, 352, 'glucose into blood', sz=14)
    s += path('M398,300 C300,300 175,290 145,172', stroke=CORAL, sw=4)
    s += head(143, 164, -100, CORAL, 9)
    s += t(130, 215, 'O₂ + glucose', sz=14, halo=True) + t(130, 233, 'to muscles', sz=14, halo=True)
    s += t(320, 382, 'Homeostasis keeps temperature, water and sugar steady.', sz=14, fill=DARK)
    return s


@D(S + 'u1/l6', 'nervous-pathway', 'Stimulus to response',
   'The nervous pathway: a stimulus is detected by receptors, sent along sensory neurons to the brain or spinal cord, then along motor neurons to muscles that respond.', h=370)
def _():
    s = ''
    bw, bh = 170, 62
    def box(x, y, a, b, c, tc=None):
        return rect(x, y, bw, bh, c, rx=16) + t(x + bw / 2, y + 27, a, sz=17, fill=tc) + t(x + bw / 2, y + 49, b, sz=14, fill=tc)
    s += box(30, 30, 'Stimulus', 'hot pan', CORAL) + box(235, 30, 'Receptors', 'in the skin', SUN) + box(440, 30, 'Sensory neuron', 'carries signal in', SKY)
    s += box(440, 145, 'Brain or spinal cord', 'decides', GRAPE, W)
    s += box(440, 260, 'Motor neuron', 'carries signal out', SKY) + box(235, 260, 'Muscle', 'contracts', PINK) + box(30, 260, 'Response', 'hand pulls away', MINT)
    s += line(203, 61, 228, 61, arrow=True) + line(408, 61, 433, 61, arrow=True)
    s += line(525, 95, 525, 138, arrow=True) + line(525, 210, 525, 253, arrow=True)
    s += line(437, 291, 412, 291, arrow=True) + line(232, 291, 207, 291, arrow=True)
    s += rect(30, 145, 380, 62, LSUN, rx=16)
    s += t(220, 171, 'Reflexes go through the spinal cord,', sz=15) + t(220, 193, 'so they are extra fast.', sz=15)
    s += t(320, 352, 'Signals travel along neurons as electrical messages.', sz=14, fill=DARK)
    return s


def particles_box(x, y, kind, col):
    s = rect(x, y, 170, 170, W, rx=10)
    rnd = random.Random(7)
    r = 12
    if kind == 'solid':
        for i in range(6):
            for j in range(5):
                cx, cy = x + 20 + i * 26, y + 152 - j * 26
                s += circ(cx, cy, r, col, extra=' stroke-width="2"')
    elif kind == 'liquid':
        pos = []
        for j in range(4):
            cnt = 6 if j < 3 else 4
            for i in range(cnt):
                cx = x + 20 + i * 26 + (13 if j % 2 else 0) + rnd.uniform(-1, 1)
                cy = y + 152 - j * 24
                if cx < x + 155:
                    pos.append((cx, cy))
        for cx, cy in pos:
            s += circ(cx, cy, r, col, extra=' stroke-width="2"')
    else:
        pts = [(40, 40), (120, 30), (80, 85), (140, 100), (30, 130), (100, 145), (150, 150), (55, 95)]
        for i, (px, py) in enumerate(pts):
            cx, cy = x + px, y + py
            a = math.atan2(y + 85 - cy, x + 85 - cx) + rnd.uniform(-1.0, 1.0)
            s += line(cx, cy, cx + math.cos(a) * 28, cy + math.sin(a) * 28, sw=2, arrow=True)
            s += circ(cx, cy, r, col, extra=' stroke-width="2"')
    return s


@D(S + 'u2/l1', 'particle-model', 'Particles in solids, liquids and gases',
   'The particle model: in a solid particles are packed in a regular pattern and vibrate; in a liquid they are close but slide past each other; in a gas they are far apart and move quickly.', h=350)
def _():
    s = ''
    for x, k, c, name, l1, l2 in [(30, 'solid', GRAPE, 'Solid', 'fixed shape', 'vibrate in place'),
                                  (235, 'liquid', SKY, 'Liquid', 'takes container shape', 'slide past each other'),
                                  (440, 'gas', CORAL, 'Gas', 'fills any container', 'far apart, move fast')]:
        s += hd(x + 85, 50, name) + particles_box(x, 70, k, c)
        s += t(x + 85, 272, l1, sz=15) + t(x + 85, 296, l2, sz=15, fill=DARK)
    s += t(320, 332, 'All particles are always moving.', sz=15)
    return s


@D(S + 'u2/l2', 'temperature-vs-thermal-energy', 'Temperature versus thermal energy',
   'A cup of boiling water has a higher temperature (faster particles), but a warm bathtub has more thermal energy because it has far more particles.', h=380)
def _():
    s = ''
    # cup
    s += hd(150, 48, 'Cup: 100 °C')
    s += path('M85,90 L215,90 L205,250 L95,250 Z', fill=LSKY)
    s += path('M215,130 C255,130 255,200 210,200', stroke=INK, sw=6)
    rnd = random.Random(3)
    for px, py in [(115, 120), (175, 115), (140, 170), (110, 215), (185, 205)]:
        a = rnd.uniform(0, 6.28)
        s += line(px, py, px + math.cos(a) * 30, py + math.sin(a) * 30, sw=2, arrow=True) + circ(px, py, 9, CORAL, extra=' stroke-width="2"')
    s += t(150, 285, 'Higher temperature', sz=16) + t(150, 307, 'particles move faster', sz=14, fill=DARK)
    # bath
    s += hd(450, 48, 'Bathtub: 40 °C')
    s += path('M290,110 L610,110 L595,230 C590,250 575,255 560,255 L340,255 C325,255 310,250 305,230 Z', fill=LSKY)
    for i in range(9):
        for j in range(4):
            px = 320 + i * 33 + (12 if j % 2 else 0)
            py = 135 + j * 30
            if px < 590:
                s += circ(px, py, 9, TANG, extra=' stroke-width="2"')
    s += t(450, 285, 'More thermal energy', sz=16) + t(450, 307, 'many more particles', sz=14, fill=DARK)
    s += rect(60, 325, 520, 40, LSUN, rx=20) + t(320, 351, 'Thermal energy depends on temperature AND amount.', sz=15)
    return s


@D(S + 'u2/l3', 'heating-curve', 'Heating curve of water',
   'A heating curve for water: temperature rises, then stays flat at 0 °C while ice melts and at 100 °C while water boils, because the energy is changing the state.', h=400)
def _():
    s = hd(320, 38, 'Heating curve of water')
    def Y(T): return 330 - (T + 30) / 160 * 270
    s += axes(80, 330, 610, 60, 'Time (heating) →', 'Temperature (°C)')
    for T in (0, 100):
        s += line(80, Y(T), 600, Y(T), c=GREY, sw=2, dash='6 6') + t(70, Y(T) + 5, str(T), sz=15, a='e')
    segs = [((90, Y(-20)), (140, Y(0)), GRAPE), ((140, Y(0)), (250, Y(0)), PINK), ((250, Y(0)), (340, Y(100)), SKY),
            ((340, Y(100)), (500, Y(100)), TANG), ((500, Y(100)), (560, Y(125)), CORAL)]
    for a, b, c in segs:
        s += tline([a, b], c)
    s += t(150, 305, 'solid', sz=15, a='s') + t(195, Y(0) - 16, 'melting', sz=15)
    s += t(318, 225, 'liquid', sz=15, a='s') + t(420, Y(100) - 16, 'boiling', sz=15) + t(575, 80, 'gas', sz=15, a='s')
    s += rect(370, 175, 220, 68, LSUN, rx=16) + t(480, 203, 'Flat parts = change', sz=15) + t(480, 225, 'of state', sz=15)
    return s


@D(S + 'u2/l4', 'heating-sand-and-water', 'Heating sand and water',
   'Graph of temperature against time for sand and water given the same energy: sand heats up quickly, water heats up slowly because it has a high specific heat.', h=410)
def _():
    s = hd(320, 38, 'Same energy, different temperature rise', sz=20)
    s += axes(90, 320, 600, 70, 'Time in the sun (minutes)', 'Temperature (°C)')
    s += tline([(95, 280), (540, 105)], TANG) + tline([(95, 280), (540, 235)], SKY)
    s += pill(540, 80, 'sand', TANG) + pill(540, 210, 'water', SKY)
    s += rect(115, 66, 220, 62, W, rx=16)
    s += t(225, 92, 'Water needs more energy', sz=15) + t(225, 114, 'to warm up.', sz=15)
    s += t(320, 392, 'That is why the beach feels hotter than the sea.', sz=15, fill=DARK)
    return s


@D(S + 'u2/l5', 'conduction-convection-radiation', 'Conduction, convection and radiation',
   'Three ways thermal energy moves: conduction through touching (a spoon in hot soup), convection currents in fluids (hot water rises, cool water sinks) and radiation as infrared waves (from the Sun or a fire).', h=360)
def _():
    s = ''
    for x in (15, 220, 425):
        s += rect(x, 20, 200, 320, W, rx=20)
    s += t(115, 55, 'Conduction', sz=19) + t(320, 55, 'Convection', sz=19) + t(525, 55, 'Radiation', sz=19)
    # conduction: bowl + spoon
    s += line(80, 220, 160, 95, c=INK, sw=13) + line(80, 220, 160, 95, c=GREY, sw=7)
    s += path('M40,200 L190,200 C190,260 160,280 115,280 C70,280 40,260 40,200 Z', fill=TANG)
    for i, (x, y) in enumerate([(100, 185), (118, 158), (136, 130)]):
        s += line(x - 2, y + 8, x + 10, y - 10, c=CORAL, sw=4) + head(x + 13, y - 15, -58, CORAL, 7)
    s += t(115, 305, 'by touching', sz=16) + t(115, 326, 'metal spoon gets hot', sz=14, fill=DARK)
    # convection: beaker
    s += path('M250,90 L250,245 C250,255 255,260 265,260 L375,260 C385,260 390,255 390,245 L390,90', fill=LSKY)
    s += path('M320,235 L320,120 C320,100 360,100 365,125 L365,220 C365,245 330,245 320,235', stroke=CORAL, sw=4)
    s += head(320, 112, -90, CORAL, 9)
    s += path('M320,235 L320,120 C320,100 280,100 275,125 L275,220 C275,245 310,245 320,235', stroke=SKY, sw=4)
    s += head(275, 225, 90, SKY, 9) + head(365, 225, 90, SKY, 9)
    s += path('M300,288 C290,275 305,268 300,262 C315,270 325,262 320,250 C340,265 345,280 335,288 Z', fill=TANG)
    s += t(320, 305, 'moving fluid', sz=16) + t(320, 326, 'hot rises, cool sinks', sz=14, fill=DARK)
    # radiation
    s += sun(470, 120, 26, rays=8, rl=10)
    for dy in (-25, 0, 25):
        s += path(wave(505, 585, 175 + dy, 6, 20), stroke=CORAL, sw=4) + head(592, 175 + dy, 0, CORAL, 7)
    s += person(470, 285, 0.65, MINT)
    s += t(525, 305, 'infrared waves', sz=16) + t(525, 326, 'travel through space', sz=14, fill=DARK)
    return s


@D(S + 'u2/l6', 'vacuum-flask', 'How a vacuum flask keeps drinks hot',
   'Cross-section of a vacuum flask: the stopper stops convection, the vacuum between two walls stops conduction and convection, and shiny walls reflect radiation.', h=420)
def _():
    s = hd(320, 40, 'A vacuum flask slows all three')
    s += rect(110, 70, 180, 330, GRAPE, rx=30)
    s += rect(125, 110, 150, 275, '#E9E6F2', rx=22)
    s += rect(140, 122, 120, 250, '#C9C4D9', rx=16, extra=' stroke-dasharray="8 6"')
    s += rect(152, 132, 96, 228, TANG, rx=10)
    s += rect(150, 82, 100, 46, SUN, rx=10)
    labs = [(105, 'Stopper', 'stops convection', (250, 105)), (190, 'Vacuum gap', 'no particles: no conduction', (268, 190)),
            (270, 'Shiny walls', 'reflect radiation', (277, 270)), (345, 'Hot drink', 'stays hot for hours', (240, 345))]
    for y, a, b, (px, py) in labs:
        s += line(px, py, 340, y - 5, sw=2) + t(350, y, a, sz=17, a='s') + t(350, y + 21, b, sz=14, a='s', fill=DARK)
    return s


@D(S + 'u3/l1', 'water-cycle', 'The water cycle',
   'The water cycle: the Sun powers evaporation from the sea and transpiration from plants, water vapour condenses into clouds, falls as precipitation, and gravity returns it as runoff and groundwater.', h=430)
def _():
    s = sun(70, 70, 34, rays=10, rl=12)
    s += rect(15, 300, 610, 113, '#C9A27A', rx=0, o=False)
    s += path('M15,300 L640,300', sw=0)
    s += path('M15,300 L250,300 C270,300 300,295 320,280 L420,170 L470,210 L520,150 L625,300 L625,410 L15,410 Z', fill=LLIME)
    s += path('M15,300 L240,300 L240,410 L15,410 Z', fill=SKY, stroke=None)
    s += path('M17,300 L240,300', stroke=INK, sw=3)
    s += path('M1.5,300 L1.5,410', stroke=None)
    s += cloud(330, 80, 1.2, W) + cloud(470, 90, 1.0, W)
    for x in (440, 465, 490, 515):
        s += line(x, 125, x - 8, 150, c=SKY, sw=4)
    # tree
    s += rect(300, 230, 14, 45, '#8B5E3C', rx=4) + circ(307, 220, 26, MINT)
    # arrows
    s += farrow(120, 290, 120, 160, LSKY, w=14) + t(140, 230, 'evaporation', sz=15, a='s', halo=True)
    s += line(310, 188, 310, 140, c=MINT, sw=5) + head(310, 132, -90, MINT, 9)
    s += t(265, 160, 'transpiration', sz=15, halo=True)
    s += t(332, 88, 'condensation', sz=14)
    s += t(528, 140, 'precipitation', sz=15, a='s', halo=True)
    s += path('M540,230 C500,260 420,250 380,290 C340,320 290,295 245,302', stroke=SKY, sw=7)
    s += head(240, 302, 180, SKY, 10)
    s += t(470, 300, 'runoff', sz=15, halo=True)
    s += apath('M560,345 C470,380 360,370 250,355', c=INK, sw=3, dash='8 7')
    s += t(420, 395, 'groundwater', sz=15, halo=True)
    s += t(128, 395, 'ocean', sz=15, fill=W)
    return s


@D(S + 'u3/l2', 'air-masses', 'Air masses and pressure',
   'Air masses take on the conditions where they form: maritime air is humid, continental air is dry, polar air is cold and tropical air is warm. Wind blows from high to low pressure.', h=420)
def _():
    s = hd(320, 38, 'Where an air mass forms decides its weather', sz=19)
    s += t(285, 78, 'Over ocean (maritime)', sz=15) + t(495, 78, 'Over land (continental)', sz=15)
    s += t(95, 138, 'Near poles', sz=15) + t(95, 158, '(polar)', sz=14, fill=DARK)
    s += t(95, 228, 'Near equator', sz=15) + t(95, 248, '(tropical)', sz=14, fill=DARK)
    cells = [(185, 95, LSKY, 'cold + humid'), (395, 95, '#9DD3FF', 'cold + dry'), (185, 185, '#FFC4A1', 'warm + humid'), (395, 185, SUN, 'warm + dry')]
    for x, y, c, l in cells:
        s += rect(x, y, 200, 80, c, rx=16) + t(x + 100, y + 47, l, sz=18)
    # pressure strip
    s += rect(30, 290, 580, 110, W, rx=20)
    s += circ(110, 335, 32, SKY) + t(110, 344, 'H', sz=26, fill=W)
    s += circ(530, 335, 32, CORAL) + t(530, 344, 'L', sz=26, fill=W)
    s += t(110, 385, 'sinking air: clear', sz=13)
    s += t(530, 385, 'rising air: clouds, rain', sz=13)
    s += farrow(152, 335, 490, 335, LMINT, w=30, hl=24, hw=48) + t(315, 341, 'wind: high → low', sz=16)
    return s


@D(S + 'u3/l3', 'fronts', 'Cold and warm fronts',
   'Cross-sections of a cold front (cold air pushes warm air up steeply, making tall storm clouds) and a warm front (warm air slides gently over cold air, making layered clouds and light rain).', h=420)
def _():
    s = ''
    for x in (15, 325):
        s += rect(x, 15, 300, 390, W, rx=20)
    s += t(165, 48, 'Cold front', sz=19) + t(475, 48, 'Warm front', sz=19)
    # symbols
    s += line(60, 75, 270, 75, c=SKY, sw=4)
    for x in range(75, 270, 40):
        s += poly([(x, 75), (x + 20, 75), (x + 10, 60)], SKY, o=False)
    s += line(370, 75, 580, 75, c=CORAL, sw=4)
    for x in range(385, 580, 40):
        s += path(f'M{x},75 A10,10 0 0 1 {x+20},75 Z', fill=CORAL, stroke=None)
    # cold front panel
    s += rect(25, 95, 280, 250, LTANG, rx=8, o=False)
    s += path('M25,345 L25,215 C120,212 175,250 215,345 Z', fill=SKY)
    s += farrow(45, 300, 140, 300, W, w=12, hl=18, hw=28) + t(90, 330, 'cold air', sz=14)
    s += farrow(210, 300, 240, 170, TANG, w=12, hl=18, hw=28)
    s += t(270, 320, 'warm', sz=14, halo=True) + t(270, 336, 'air', sz=14, halo=True)
    s += path('M190,200 L190,140 C190,110 215,100 235,112 C250,95 280,105 280,130 C300,135 300,170 280,170 L265,200 Z', fill=GREY)
    for x in (205, 225, 245):
        s += line(x, 210, x - 6, 232, c=SKY, sw=4)
    s += t(165, 375, 'tall clouds, storms', sz=15) + t(165, 395, 'then cooler', sz=14, fill=DARK)
    # warm front panel
    s += rect(335, 95, 280, 250, LTANG, rx=8, o=False)
    s += path('M605,345 L605,190 L360,345 Z', fill=SKY)
    s += t(560, 320, 'cold air', sz=14)
    s += farrow(380, 300, 520, 200, TANG, w=12, hl=18, hw=28) + t(395, 270, 'warm air', sz=14, a='s', halo=True)
    for x, y in [(450, 165), (510, 137), (560, 112)]:
        s += ell(x, y, 40, 11, W)
    for x in (455, 475, 495):
        s += line(x, 182, x - 4, 196, c=SKY, sw=3)
    s += t(475, 375, 'layered clouds', sz=15) + t(475, 395, 'long, light rain', sz=14, fill=DARK)
    return s


@D(S + 'u3/l4', 'global-wind-cells', 'Global wind cells',
   'The three-cell model: warm air rises at the equator and sinks near 30° (Hadley cells), Ferrel cells sit between 30° and 60°, and polar cells sit near the poles, giving trade winds, westerlies and polar easterlies at the surface.', h=420)
def _():
    s = hd(320, 38, 'Giant convection cells move air around Earth', sz=19)
    def X(lat): return 320 + lat * 3.15
    g = 300
    s += rect(36, g, 568, 14, LIME, rx=7)
    loops = [(-90, -60, SKY, 'ccw', 'Polar'), (-60, -30, LIME, 'cw', 'Ferrel'), (-30, 0, TANG, 'ccw', 'Hadley'),
             (0, 30, TANG, 'cw', 'Hadley'), (30, 60, LIME, 'ccw', 'Ferrel'), (60, 90, SKY, 'cw', 'Polar')]
    for a, b, c, d, name in loops:
        cx = (X(a) + X(b)) / 2
        rx = (X(b) - X(a)) / 2 - 8
        s += ell(cx, 215, rx, 62, 'none', extra=f' stroke="{c}" stroke-width="7"')
        top, bot = (0, 180) if d == 'cw' else (180, 0)
        s += head(cx + (8 if top == 0 else -8), 153, top, INK, 9) + head(cx + (8 if bot == 0 else -8), 277, bot, INK, 9)
        s += t(cx, 112, name, sz=15) + t(cx, 130, 'cell', sz=14, fill=DARK)
    for lat in (-90, -60, -30, 0, 30, 60, 90):
        lab = '0°' if lat == 0 else f'{abs(lat)}°{"N" if lat > 0 else "S"}'
        s += t(X(lat), 336, lab, sz=14)
    winds = [(-75, 'Polar\neasterlies'), (-45, 'Westerlies'), (-15, 'SE trade\nwinds'), (15, 'NE trade\nwinds'), (45, 'Westerlies'), (75, 'Polar\neasterlies')]
    for lat, w in winds:
        s += t(X(lat), 362, w, sz=13, fill=GRAPE, lh=16)
    s += t(320, 82, '↑ warm air rises at the equator', sz=14, fill=CORAL)
    s += t(320, 408, 'Surface winds (curved by Earth’s spin)', sz=13, fill=DARK)
    return s


@D(S + 'u3/l6', 'greenhouse-effect', 'The greenhouse effect',
   'The greenhouse effect: sunlight passes through the atmosphere and warms Earth; Earth gives off infrared heat; greenhouse gases such as CO₂ absorb some of it and send it back, warming the planet. More CO₂ traps more heat.', h=420)
def _():
    s = sun(70, 70, 34, rays=10, rl=12)
    s += path('M15,160 C200,135 440,135 625,160 L625,215 C440,190 200,190 15,215 Z', fill=LGRAPE)
    s += t(410, 168, 'greenhouse gases', sz=14)
    for x, y in [(230, 183), (360, 186), (590, 190)]:
        s += circ(x - 11, y, 6, CORAL, extra=' stroke-width="2"') + circ(x, y, 7, DARK, extra=' stroke-width="2"') + circ(x + 11, y, 6, CORAL, extra=' stroke-width="2"')
    s += rect(15, 330, 610, 75, MINT, rx=0, o=False) + path('M15,330 L625,330', sw=3)
    s += t(320, 375, 'Earth’s surface warms up', sz=16, fill=W)
    s += farrow(110, 115, 170, 320, SUN, w=14) + t(135, 245, 'sunlight', sz=15, a='e', halo=True)
    s += t(135, 263, 'passes through', sz=13, a='e', halo=True)
    s += path(wave(0, 140, 0, 7, 28), stroke=CORAL, sw=4, extra=' transform="translate(300,320) rotate(-90)"')
    s += head(300, 175, -90, CORAL, 9)
    s += path(wave(0, 270, 0, 7, 28), stroke=CORAL, sw=4, extra=' transform="translate(520,320) rotate(-90)"')
    s += head(520, 45, -90, CORAL, 9)
    s += t(540, 80, 'some heat', sz=14, a='s') + t(540, 98, 'escapes', sz=14, a='s')
    s += apath('M300,195 C330,230 360,250 380,315', c=CORAL, sw=4)
    s += t(395, 260, 'some heat is', sz=14, a='s', halo=True) + t(395, 278, 'sent back down', sz=14, a='s', halo=True)
    s += t(235, 260, 'infrared', sz=14, a='e', halo=True) + t(235, 278, '(heat)', sz=14, a='e', halo=True)
    s += t(320, 125, 'More CO₂ → more heat trapped', sz=15, fill=CORAL)
    return s


@D(S + 'u4/l1', 'earths-layers', "Earth's layers",
   "Cross-section of Earth's layers: thin solid crust, hot flowing mantle, liquid outer core and solid inner core, both made mostly of iron and nickel. Temperature and pressure increase with depth.", h=400)
def _():
    cx, cy, R = 250, 375, 205
    def half(r, c):
        return path(f'M{cx-r},{cy} A{r},{r} 0 0 1 {cx+r},{cy} Z', fill=c)
    s = hd(320, 40, "Earth's layers (not to scale)", sz=20)
    s += half(R, '#8B5E3C') + half(R - 12, TANG) + half(115, SUN) + half(45, CORAL)
    s += path(f'M{cx-R-10},{cy} L{cx+R+10},{cy}', sw=3)
    labs = [('Crust', 'thin, solid rock', (cx + 60, cy - R + 4), 95), ('Mantle', 'hot rock that flows slowly', (cx + 120, cy - 120), 160),
            ('Outer core', 'liquid iron + nickel', (cx + 70, cy - 70), 235), ('Inner core', 'solid iron + nickel', (cx + 25, cy - 25), 310)]
    for a, b, (px, py), y in labs:
        s += line(px, py, 455, y - 5, sw=2) + t(462, y, a, sz=18, a='s') + t(462, y + 20, b, sz=13, a='s', fill=DARK)
    s += farrow(cx - 175, cy - 105, cx - 50, cy - 25, W, w=12, hl=18, hw=28)
    s += t(30, 90, 'Deeper =', sz=15, a='s') + t(30, 110, 'hotter + more pressure', sz=15, a='s')
    return s


@D(S + 'u4/l2', 'continental-drift', 'Evidence for continental drift',
   'South America and Africa fit together like jigsaw pieces, and the same Mesosaurus fossils and matching rock layers are found on both coasts: evidence that the continents were once joined.', h=420)
def _():
    s = hd(320, 38, 'Clues that the continents were joined', sz=20)
    s += rect(15, 60, 610, 290, LSKY, rx=16, o=False)
    sa = [(95, 120), (150, 95), (205, 110), (250, 140), (272, 175), (262, 205), (235, 240), (215, 280), (185, 320), (160, 345), (145, 342), (140, 315), (130, 280), (115, 240), (100, 190)]
    af = [(330, 110), (390, 88), (470, 92), (520, 120), (565, 168), (545, 200), (525, 245), (505, 290), (470, 330), (440, 338), (420, 305), (405, 260), (395, 225), (375, 207), (340, 197), (318, 165)]
    s += poly(sa, LIME) + poly(af, SUN)
    s += t(175, 180, 'South', sz=15) + t(175, 198, 'America', sz=15) + t(470, 175, 'Africa', sz=16)
    for (x, y) in [(212, 272), (432, 282)]:
        s += ell(x, y, 22, 13, GRAPE)
        s += path(f'M{x-14},{y} q7,-6 14,0 q7,6 14,0', stroke=W, sw=3)
    for (x, y) in [(232, 160), (372, 150)]:
        for k, c in enumerate([CORAL, TANG, SKY]):
            s += rect(x - 16, y - 12 + k * 8, 32, 8, c, rx=2, o=False)
        s += rect(x - 16, y - 12, 32, 24, 'none', rx=3)
    s += line(285, 120, 315, 120, both=True, arrow=True, dash='4 5')
    s += t(300, 105, 'fit', sz=14)
    s += ell(60, 385, 18, 11, GRAPE) + t(88, 391, 'Mesosaurus fossils (only lived in fresh water)', sz=14, a='s')
    s += t(580, 391, 'Wegener, 1912', sz=14, a='e', fill=DARK)
    s += t(380, 72, '= matching rock layers', sz=14, a='s') + rect(340, 60, 28, 16, 'none', rx=3)
    for k, c in enumerate([CORAL, TANG, SKY]):
        s += rect(341, 61 + k * 5, 26, 5, c, rx=0, o=False)
    return s


@D(S + 'u4/l3', 'sea-floor-spreading', 'Sea-floor spreading',
   'At a mid-ocean ridge magma rises and forms new crust, so rock is youngest at the ridge and older further away. Magnetic stripes in the rock are mirror images on each side. Mantle convection moves the plates apart.', h=420)
def _():
    s = hd(320, 36, 'Sea-floor spreading at a mid-ocean ridge', sz=20)
    s += rect(15, 55, 610, 70, LSKY, rx=0, o=False)
    s += rect(15, 175, 610, 230, LTANG, rx=0, o=False)
    widths = [18, 30, 22, 40, 28, 36, 30, 44, 40]
    cols = [GRAPE, SUN]
    x = 0
    for i, wd in enumerate(widths):
        for sgn in (-1, 1):
            x0 = 320 + sgn * x
            x1 = 320 + sgn * (x + wd)
            a, b = min(x0, x1), max(x0, x1)
            a, b = max(a, 15), min(b, 625)
            if b > a:
                s += rect(a, 125, b - a, 50, cols[i % 2], rx=0, o=False)
        x += wd
    s += path('M15,125 L625,125 M15,175 L625,175', sw=3)
    s += poly([(296, 126), (320, 104), (344, 126)], GRAPE)
    s += path('M311,405 L311,140 L329,140 L329,405', fill=CORAL, stroke=INK, sw=3)
    for cx, d in [(170, 'ccw'), (470, 'cw')]:
        s += ell(cx, 290, 115, 70, 'none', extra=f' stroke="{TANG}" stroke-width="6"')
        s += head(cx + (-10 if d == 'ccw' else 10), 220, 180 if d == 'ccw' else 0, INK, 9)
        s += head(cx + (10 if d == 'ccw' else -10), 360, 0 if d == 'ccw' else 180, INK, 9)
    s += farrow(285, 88, 150, 88, W, w=14, hl=20, hw=30) + farrow(355, 88, 490, 88, W, w=14, hl=20, hw=30)
    s += t(80, 94, 'older', sz=15) + t(560, 94, 'older', sz=15)
    s += t(320, 75, 'ridge', sz=14)
    s += t(170, 296, 'mantle', sz=15) + t(170, 314, 'convection', sz=15)
    s += t(470, 296, 'mantle', sz=15) + t(470, 314, 'convection', sz=15)
    s += t(345, 395, 'magma rises', sz=14, a='s', halo=True)
    s += t(320, 198, 'youngest rock', sz=14, halo=True)
    s += t(30, 395, 'Stripes = magnetic flips, mirrored', sz=13, a='s', halo=True)
    return s


@D(S + 'u4/l4', 'plate-boundaries', 'Three types of plate boundary',
   'Divergent boundaries pull plates apart (ridges, rift valleys), convergent boundaries push plates together (subduction, trenches, volcanoes, mountains) and transform boundaries slide plates past each other (earthquakes).', h=380)
def _():
    s = ''
    for x in (15, 220, 425):
        s += rect(x, 15, 200, 350, W, rx=20)
    s += t(115, 50, 'Divergent', sz=19) + t(320, 50, 'Convergent', sz=19) + t(525, 50, 'Transform', sz=19)
    # divergent
    s += rect(28, 190, 174, 75, LTANG, rx=6, o=False)
    s += rect(28, 150, 78, 40, TANG, rx=4) + rect(124, 150, 78, 40, TANG, rx=4)
    s += path('M106,265 L106,190 C108,170 122,170 124,190 L124,265', fill=CORAL)
    s += poly([(100, 152), (115, 135), (130, 152)], CORAL)
    s += farrow(92, 110, 38, 110, SKY, w=12, hl=16, hw=26) + farrow(138, 110, 192, 110, SKY, w=12, hl=16, hw=26)
    s += t(115, 295, 'move apart', sz=16) + t(115, 318, 'ridges, rift valleys', sz=13, fill=DARK) + t(115, 340, 'e.g. Iceland', sz=13, fill=GRAPE)
    # convergent
    s += rect(232, 118, 92, 32, LSKY, rx=0, o=False)
    s += poly([(232, 150), (322, 150), (372, 248), (356, 258), (310, 172), (232, 172)], GRAPE)
    s += poly([(318, 148), (330, 132), (408, 132), (408, 200), (362, 200)], TANG)
    s += poly([(352, 133), (372, 98), (392, 133)], '#8B5E3C')
    s += path('M366,98 L372,84 L378,98', fill=CORAL, stroke=CORAL, sw=2)
    s += farrow(240, 100, 298, 100, SKY, w=12, hl=16, hw=26)
    s += t(270, 210, 'ocean', sz=13) + t(270, 226, 'plate', sz=13) + t(372, 160, 'continental', sz=12) + t(372, 174, 'plate', sz=12)
    s += t(320, 295, 'push together', sz=16) + t(320, 318, 'trenches, volcanoes', sz=13, fill=DARK) + t(320, 340, 'e.g. Andes', sz=13, fill=GRAPE)
    # transform (top view)
    s += rect(440, 90, 85, 170, LIME, rx=6) + rect(525, 90, 85, 170, LLIME, rx=6)
    s += rect(441, 150, 83, 20, GREY, rx=0, o=False) + rect(526, 195, 83, 20, GREY, rx=0, o=False)
    s += farrow(482, 240, 482, 112, SKY, w=12, hl=16, hw=26) + farrow(568, 112, 568, 240, SKY, w=12, hl=16, hw=26)
    s += line(525, 90, 525, 260, c=CORAL, sw=4, dash='8 6')
    s += t(525, 280, 'top view', sz=12, fill=DARK)
    s += t(525, 300, 'slide past', sz=16) + t(525, 322, 'earthquakes', sz=13, fill=DARK) + t(525, 342, 'e.g. San Andreas', sz=13, fill=GRAPE)
    return s


@D(S + 'u4/l5', 'weathering-erosion-deposition', 'Weathering, erosion and deposition',
   'Rock on a mountain is broken down by weathering, carried away by a river (erosion), and dropped where the river meets the sea, building a delta (deposition).', h=400)
def _():
    s = hd(320, 38, 'How rivers reshape the land (slowly)', sz=20)
    s += rect(15, 300, 610, 85, '#D8C3A5', rx=0, o=False)
    s += path('M15,300 L145,80 L215,190 L270,150 L360,300 L470,300 L470,385 L15,385 Z', fill=LLIME)
    s += rect(470, 290, 155, 95, SKY, rx=0, o=False) + path('M470,290 L625,290', sw=3)
    s += poly([(124, 120), (145, 80), (166, 112), (150, 104), (138, 118)], W)
    s += path('M190,175 C220,230 200,260 260,280 C320,295 380,300 470,300', stroke=INK, sw=15)
    s += path('M190,175 C220,230 200,260 260,280 C320,295 380,300 470,300', stroke=SKY, sw=9)
    s += path('M440,302 C470,300 520,315 545,345 L500,350 C480,330 460,318 440,312 Z', fill=SUN)
    for x, y in [(110, 160), (122, 175), (100, 182)]:
        s += poly([(x, y), (x + 9, y - 4), (x + 12, y + 6), (x + 3, y + 9)], GREY)
    for x, y in [(300, 288), (340, 296), (390, 298)]:
        s += circ(x, y, 3, '#8B5E3C', o=False)
    s += pill(110, 225, 'Weathering', W, sz=15) + t(110, 252, 'rock breaks up', sz=13, fill=DARK)
    s += pill(320, 240, 'Erosion', W, sz=15) + t(320, 214, 'river carries bits away', sz=13, fill=DARK, halo=True)
    s += pill(545, 250, 'Deposition', W, sz=15) + t(545, 375, 'delta builds up', sz=13)
    s += line(545, 266, 515, 318, sw=2)
    s += t(320, 75, 'Small changes add up over millions of years.', sz=14, fill=DARK)
    return s


@D(S + 'u5/l2', 'flower-parts', 'Parts of a flower',
   'Cross-section of a flower: petals attract pollinators; the stamen (anther and filament) makes pollen; the carpel (stigma, style and ovary with ovules) receives pollen and becomes the fruit and seeds.', h=440)
def _():
    s = hd(320, 38, 'Parts of a flower')
    s += rect(312, 296, 16, 130, MINT, rx=4)
    s += path('M305,300 C270,305 245,320 235,335 C265,335 295,322 316,306 Z', fill=MINT)
    s += path('M335,300 C370,305 395,320 405,335 C375,335 345,322 324,306 Z', fill=MINT)
    s += path('M300,292 C230,290 140,240 150,140 C200,160 270,220 300,292 Z', fill=PINK)
    s += path('M340,292 C410,290 500,240 490,140 C440,160 370,220 340,292 Z', fill=PINK)
    s += ell(320, 298, 34, 10, MINT)
    for sg in (-1, 1):
        s += line(320 + sg * 28, 284, 320 + sg * 78, 172, c=INK, sw=7) + line(320 + sg * 28, 284, 320 + sg * 78, 172, c=SUN, sw=3)
        s += ell(320 + sg * 82, 162, 17, 10, TANG, rot=sg * -60)
    s += rect(313, 160, 14, 86, LIME, rx=5)
    s += ell(320, 264, 30, 27, LIME)
    for x, y in [(309, 258), (331, 258), (320, 274)]:
        s += circ(x, y, 6, W, extra=' stroke-width="2"')
    s += ell(320, 156, 22, 10, SUN)
    L = [(120, 'Anther', (225, 160)), (205, 'Filament', (262, 220)), (262, 'Petal', (195, 205)), (345, 'Sepal', (255, 327))]
    for y, lab, (px, py) in L:
        s += line(125, y - 5, px, py, sw=2) + t(115, y, lab, sz=17, a='e')
    R = [(120, 'Stigma', (338, 152)), (200, 'Style', (327, 205)), (262, 'Ovary', (350, 262)), (310, 'Ovule', (322, 276))]
    for y, lab, (px, py) in R:
        s += line(515, y - 5, px, py, sw=2) + t(525, y, lab, sz=17, a='s')
    s += t(30, 400, 'Stamen = anther + filament', sz=14, a='s', fill=TANG) + t(30, 420, '(makes pollen)', sz=13, a='s', fill=DARK)
    s += t(610, 400, 'Carpel = stigma + style + ovary', sz=14, a='e', fill=MINT) + t(610, 420, '(becomes fruit + seeds)', sz=13, a='e', fill=DARK)
    return s


@D(S + 'u5/l4', 'fair-test-plant-growth', 'Planning a fair test on plant growth',
   'A fair test on plant growth: change one variable (light level), measure one variable (plant height) and keep everything else the same (water, soil, pot size, type of plant).', h=420)
def _():
    s = hd(320, 38, 'A fair test: change one thing, measure one thing', sz=19)
    for i, (x, rays) in enumerate([(130, 0), (320, 4), (510, 8)]):
        s += line(x, 52, x, 72, sw=3)
        for k in range(rays):
            a = math.radians(30 + k * (120 / max(rays - 1, 1)))
            s += line(x + math.cos(a) * 26, 92 + math.sin(a) * 26, x + math.cos(a) * 40, 92 + math.sin(a) * 40, c=TANG, sw=4)
        s += path(f'M{x-30},{92} A30,22 0 0 1 {x+30},92 Z', fill=[GREY, LSUN, SUN][i])
        s += t(x, 160, ['dim', 'medium', 'bright'][i], sz=15, fill=DARK)
        s += path(f'M{x},250 C{x},230 {x-2},210 {x},190', stroke=MINT, sw=5)
        s += ell(x - 14, 206, 13, 6, MINT, rot=-25) + ell(x + 14, 196, 13, 6, MINT, rot=25)
        s += poly([(x - 40, 245), (x + 40, 245), (x + 32, 295), (x - 32, 295)], TANG)
        s += rect(x + 48, 180, 14, 115, LSUN, rx=3)
        for k in range(6):
            s += line(x + 48, 190 + k * 18, x + 55, 190 + k * 18, sw=2)
        s += t(x + 76, 200, '?', sz=18, fill=GRAPE)
    rows = [(SKY, 'Independent (change):', 'light level'), (GRAPE, 'Dependent (measure):', 'height in cm'),
            (MINT, 'Controlled (keep same):', 'water, soil, pot, plant type')]
    for k, (c, a, b) in enumerate(rows):
        y = 330 + k * 28
        s += rect(40, y - 14, 18, 18, c, rx=5) + t(70, y, a, sz=15, a='s') + t(270, y, b, sz=15, a='s', fill=DARK)
    return s
