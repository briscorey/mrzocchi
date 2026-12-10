import math, random
from lib import *

S = 'science-8/'


def crate(x, y, w=70, h=60, c=TANG):
    return rect(x, y, w, h, c, rx=8) + line(x + 6, y + 6, x + w - 6, y + h - 6, c=INK, sw=2) + line(x + w - 6, y + 6, x + 6, y + h - 6, c=INK, sw=2)


def trolley(x, y, full=False):
    s = ''
    if full:
        for i, c in enumerate([CORAL, SUN, MINT, SKY, PINK]):
            s += rect(x + 8 + i * 17, y - 22 - (i % 2) * 8, 18, 30 + (i % 2) * 8, c, rx=3, extra=' stroke-width="2"')
    s += poly([(x, y), (x + 100, y), (x + 90, y + 45), (x + 10, y + 45)], LSKY)
    s += line(x + 100, y, x + 118, y - 18, sw=4)
    s += circ(x + 20, y + 56, 9, DARK) + circ(x + 80, y + 56, 9, DARK)
    return s


@D(S + 'u1/l1', 'distance-time-graph', 'Distance–time graph',
   'A distance–time graph of a journey: a straight sloping line means steady speed, a flat line means stopped, and a steeper line means faster. Speed = distance ÷ time.', h=390)
def _():
    s = hd(320, 36, 'Reading a distance–time graph', sz=20)
    s += axes(90, 320, 610, 60, 'Time (s)', 'Distance (m)')
    pts = [(92, 318), (260, 225), (430, 225), (558, 82)]
    s += tline(pts[:2], SKY) + tline(pts[1:3], GREY) + tline(pts[2:], CORAL)
    s += t(196, 300, 'steady speed', sz=15, a='s')
    s += t(345, 210, 'stopped (flat)', sz=15)
    s += t(478, 140, 'faster', sz=15, a='e') + t(478, 160, '(steeper)', sz=15, a='e')
    s += rect(110, 70, 240, 44, LSUN, rx=22) + t(230, 98, 'speed = distance ÷ time', sz=16)
    return s


@D(S + 'u1/l2', 'balanced-unbalanced-forces', 'Balanced and unbalanced forces',
   'Balanced forces (50 N each way, net force 0 N) cause no change in motion. Unbalanced forces (80 N push, 30 N friction) give a net force of 50 N, so the box speeds up.', h=380)
def _():
    s = ''
    for y in (15, 195):
        s += rect(15, y, 610, 170, W, rx=20)
    s += t(110, 80, 'Balanced', sz=20) + t(110, 104, 'net force = 0 N', sz=15, fill=MINT)
    s += t(110, 128, 'no change in motion', sz=13, fill=DARK)
    s += crate(345, 70) + farrow(345, 100, 245, 100, SKY, w=14, hl=20, hw=32) + farrow(415, 100, 515, 100, SKY, w=14, hl=20, hw=32)
    s += t(295, 62, '50 N', sz=16) + t(465, 62, '50 N', sz=16)
    s += t(110, 260, 'Unbalanced', sz=20) + t(110, 284, 'net force = 50 N →', sz=15, fill=CORAL)
    s += t(110, 308, 'box speeds up', sz=13, fill=DARK)
    s += crate(345, 250) + farrow(415, 280, 575, 280, CORAL, w=14, hl=20, hw=32) + farrow(345, 280, 285, 280, GREY, w=14, hl=20, hw=32)
    s += t(495, 242, 'push 80 N', sz=16) + t(300, 242, 'friction 30 N', sz=16)
    s += t(320, 168, 'Same direction: add.  Opposite directions: subtract.', sz=13, fill=DARK)
    return s


@D(S + 'u1/l3', 'force-mass-acceleration', "Newton's second law",
   "Newton's second law, F = m × a: the same 100 N push gives an empty 10 kg trolley an acceleration of 10 m/s², but a full 50 kg trolley only 2 m/s².", h=370)
def _():
    s = hd(320, 36, 'F = m × a: same push, different mass', sz=20)
    for y, full, m, a, al in ((70, False, '10 kg', '10 m/s²', 150), (225, True, '50 kg', '2 m/s²', 30)):
        s += farrow(40, y + 30, 110, y + 30, GRAPE, w=14, hl=20, hw=32) + t(75, y + 10, '100 N', sz=15)
        s += trolley(140, y + 30, full) + t(190, y + 128, m, sz=16)
        s += farrow(300, y + 50, 300 + al, y + 50, CORAL, w=14, hl=20, hw=32)
        s += t(300, y + 90, f'a = {a}', sz=16, a='s', fill=CORAL)
    s += t(620, 120, 'empty:', sz=15, a='e') + t(620, 140, 'big acceleration', sz=15, a='e')
    s += t(620, 275, 'full:', sz=15, a='e') + t(620, 295, 'small acceleration', sz=15, a='e')
    return s


@D(S + 'u1/l4', 'newtons-third-law', "Newton's third law",
   "Newton's third law: forces come in equal and opposite pairs acting on different objects. A rocket pushes gas down and the gas pushes the rocket up; in a collision, a car and a truck push on each other with the same size force.", h=390)
def _():
    s = ''
    for x in (15, 325):
        s += rect(x, 15, 300, 360, W, rx=20)
    s += t(165, 50, 'Rocket', sz=19) + t(475, 50, 'Collision', sz=19)
    s += '<g transform="translate(-25,0)">'
    s += path('M165,80 C185,100 192,130 192,160 L192,230 L138,230 L138,160 C138,130 145,100 165,80 Z', fill=W)
    s += circ(165, 150, 12, SKY)
    s += poly([(138, 200), (118, 238), (138, 230)], CORAL) + poly([(192, 200), (212, 238), (192, 230)], CORAL)
    s += path('M145,232 C140,260 155,280 165,300 C175,280 190,260 185,232 Z', fill=TANG)
    s += '</g>'
    s += farrow(215, 210, 215, 110, MINT, w=12, hl=18, hw=28) + t(232, 140, 'gas', sz=13, a='s') + t(232, 156, 'pushes', sz=13, a='s') + t(232, 172, 'rocket up', sz=13, a='s')
    s += farrow(62, 170, 62, 262, CORAL, w=12, hl=18, hw=28) + t(64, 288, 'rocket', sz=13) + t(64, 304, 'pushes', sz=13) + t(64, 320, 'gas down', sz=13)
    s += t(165, 360, 'equal and opposite', sz=14, fill=DARK)
    # collision
    s += rect(345, 175, 90, 40, SKY, rx=12) + circ(365, 218, 10, DARK) + circ(415, 218, 10, DARK)
    s += rect(437, 140, 160, 75, TANG, rx=12) + circ(465, 218, 12, DARK) + circ(570, 218, 12, DARK)
    s += farrow(435, 120, 375, 120, CORAL, w=12, hl=18, hw=28) + farrow(437, 120, 497, 120, CORAL, w=12, hl=18, hw=28)
    s += t(405, 98, 'force on car', sz=13) + t(510, 98, 'force on truck', sz=13)
    s += t(475, 265, 'Same size force on both.', sz=15)
    s += t(475, 290, 'Car has less mass,', sz=14, fill=DARK) + t(475, 310, 'so it accelerates more.', sz=14, fill=DARK)
    s += t(475, 360, 'forces act on different objects', sz=13, fill=DARK)
    return s


@D(S + 'u1/l5', 'collision-time-force', 'Longer collision, smaller force',
   'Force–time graph for a collision: stopping suddenly gives a tall, short spike of force; an airbag or crumple zone makes the stop last longer, so the peak force is much smaller.', h=395)
def _():
    s = hd(320, 36, 'Make the stop last longer → smaller force', sz=20)
    s += axes(90, 320, 610, 60, 'Time', 'Force', xo=28)
    def g(mu, sig, A):
        return [(x, 318 - A * math.exp(-((x - mu) ** 2) / (2 * sig ** 2))) for x in range(92, 600, 4)]
    s += tline(g(330, 47, 70), MINT, sw=6) + tline(g(200, 15, 220), CORAL, sw=6)
    s += t(225, 100, 'hard stop: huge force', sz=15, a='s', fill=CORAL)
    s += t(395, 230, 'airbag: smaller force', sz=15, a='s', fill=MINT)
    s += t(320, 380, 'Airbags, crumple zones, helmets and mats all add time.', sz=14, fill=DARK)
    return s


@D(S + 'u2/l1', 'kinetic-energy-graphs', 'Kinetic energy, mass and speed',
   'KE = ½ × m × v². Kinetic energy is proportional to mass (a straight-line graph: double the mass, double the KE) but depends on speed squared (a curve: double the speed, four times the KE).', h=380)
def _():
    s = rect(170, 18, 300, 42, LSUN, rx=21) + t(320, 46, 'KE = ½ × m × v²', sz=20, wt=800)
    s += axes(70, 300, 290, 90, 'Mass', 'Kinetic energy', sz=14) + axes(380, 300, 600, 90, 'Speed', 'Kinetic energy', sz=14)
    s += tline([(72, 298), (282, 116)], GRAPE, sw=5)
    for dx, lab in ((100, 'KE'), (200, '2 × KE')):
        y = 300 - dx * 0.864
        s += line(70 + dx, 300, 70 + dx, y, c=GREY, sw=2, dash='5 5') + line(70, y, 70 + dx, y, c=GREY, sw=2, dash='5 5') + circ(70 + dx, y, 6, SUN)
        s += t(76, y - 8, lab, sz=13, a='s')
    s += t(170, 318, 'm', sz=13) + t(270, 318, '2m', sz=13)
    pts = [(380 + x, 300 - 190 * (x / 200) ** 2) for x in range(0, 205, 5)]
    s += tline(pts, CORAL, sw=5)
    for dx, lab in ((95, 'KE'), (190, '4 × KE')):
        y = 300 - 190 * (dx / 200) ** 2
        s += line(380 + dx, 300, 380 + dx, y, c=GREY, sw=2, dash='5 5') + line(380, y, 380 + dx, y, c=GREY, sw=2, dash='5 5') + circ(380 + dx, y, 6, SUN)
        s += t(386, y - 8, lab, sz=13, a='s')
    s += t(475, 318, 'v', sz=13) + t(570, 318, '2v', sz=13)
    s += t(180, 368, 'straight line', sz=15, fill=GRAPE) + t(490, 368, 'curve: speed counts more', sz=15, fill=CORAL)
    return s


@D(S + 'u2/l2', 'gravitational-potential-energy', 'Gravitational potential energy',
   'GPE = m × g × h. The same 2 kg ball stores 20 J at 1 m, 40 J at 2 m and 60 J at 3 m: lifting it higher stores more gravitational potential energy.', h=390)
def _():
    s = hd(320, 36, 'Higher = more stored energy', sz=20)
    s += rect(30, 340, 380, 12, '#C9A27A', rx=4)
    for i, (x, h) in enumerate([(60, 1), (170, 2), (280, 3)]):
        top = 340 - h * 70
        s += rect(x, top, 90, h * 70, [LSKY, LMINT, LGRAPE][i], rx=6)
        s += circ(x + 45, top - 18, 18, CORAL)
        s += t(x + 45, 330, f'{h} m', sz=15)
    s += rect(430, 80, 190, 270, W, rx=18)
    for i, (v, c) in enumerate([(20, SKY), (40, MINT), (60, GRAPE)]):
        x = 455 + i * 55
        s += rect(x, 300 - v * 3, 36, v * 3, c, rx=6) + t(x + 18, 290 - v * 3, f'{v} J', sz=14)
    s += t(525, 325, 'GPE of a 2 kg ball', sz=13, fill=DARK)
    s += rect(30, 54, 380, 36, LSUN, rx=18) + t(220, 78, 'GPE = m × g × h  (g ≈ 10 N/kg)', sz=15)
    return s


@D(S + 'u2/l3', 'pendulum-energy', 'Energy in a pendulum',
   'A swinging pendulum swaps energy between gravitational potential energy (highest at the ends of the swing) and kinetic energy (highest at the bottom). Some energy spreads to the surroundings as heat and sound.', h=450)
def _():
    s = rect(250, 40, 140, 14, GREY, rx=4)
    px, py, L = 320, 54, 210
    a = math.radians(40)
    lx, ly = px - L * math.sin(a), py + L * math.cos(a)
    rx_, ry_ = px + L * math.sin(a), py + L * math.cos(a)
    s += path(f'M{n(lx)},{n(ly)} A{L},{L} 0 0 0 {n(rx_)},{n(ry_)}', stroke=GREY, sw=3, extra=' stroke-dasharray="6 6"')
    for (x, y), op in (((lx, ly), 0.5), ((rx_, ry_), 0.5), ((px, py + L), 1)):
        s += line(px, py, x, y, sw=3) + circ(x, y, 20, SUN)
    def bars(cx, g, k, lab):
        r = rect(cx - 50, 312, 100, 90, W, rx=12)
        r += rect(cx - 36, 386 - g, 30, g + 0.01, GRAPE, rx=4) + rect(cx + 6, 386 - k, 30, k + 0.01, CORAL, rx=4)
        r += t(cx - 21, 420, 'GPE', sz=13) + t(cx + 21, 420, 'KE', sz=13) + t(cx, 300, lab, sz=14)
        return r
    s += bars(120, 60, 0, 'highest: all GPE') + bars(320, 0, 60, 'bottom: all KE') + bars(520, 60, 0, 'highest: all GPE')
    s += t(320, 442, 'Friction turns a little energy into heat + sound each swing.', sz=13, fill=DARK)
    return s


@D(S + 'u3/l1', 'electric-charges', 'Electric charges attract and repel',
   'Like charges repel (positive–positive, negative–negative) and opposite charges attract (positive–negative). The force is stronger with more charge and at shorter distances.', h=320)
def _():
    s = hd(320, 36, 'Like charges repel, opposites attract', sz=20)
    cfg = [(15, '+', '+', 'repel', False), (220, '−', '−', 'repel', False), (425, '+', '−', 'attract', True)]
    for x, a, b, lab, att in cfg:
        s += rect(x, 60, 200, 190, W, rx=20)
        for cx, ch in ((x + 65, a), (x + 135, b)):
            s += circ(cx, 140, 26, CORAL if ch == '+' else SKY) + t(cx, 151, ch, sz=30, wt=800, fill=W)
        if att:
            s += farrow(x + 22, 200, x + 62, 200, MINT, w=10, hl=14, hw=22) + farrow(x + 178, 200, x + 138, 200, MINT, w=10, hl=14, hw=22)
        else:
            s += farrow(x + 80, 200, x + 30, 200, CORAL, w=10, hl=14, hw=22) + farrow(x + 120, 200, x + 170, 200, CORAL, w=10, hl=14, hw=22)
        s += t(x + 100, 238, lab, sz=17)
    s += t(320, 290, 'More charge or less distance → stronger force', sz=15, fill=DARK)
    return s


@D(S + 'u3/l2', 'magnetic-field', 'Magnetic field of a bar magnet',
   'Magnetic field lines around a bar magnet run from the north pole to the south pole. Lines closer together show a stronger field, near the poles.', h=400)
def _():
    s = hd(320, 34, 'Field lines go from N to S', sz=20)
    for k in (45, 95, 150):
        for sg in (-1, 1):
            y0 = 200 + sg * 12
            d = f'M222,{y0} C{222 - k * 0.9},{y0 + sg * k * 1.25} {418 + k * 0.9},{y0 + sg * k * 1.25} 418,{y0}'
            s += path(d, stroke=GRAPE, sw=3)
            ym = y0 + sg * k * 1.25 * 0.75
            s += head(328, ym, 0, GRAPE, 8)
    s += line(215, 200, 60, 200, c=GRAPE, sw=3) + head(70, 200, 180, GRAPE, 8)
    s += line(580, 200, 425, 200, c=GRAPE, sw=3) + head(440, 200, 180, GRAPE, 8)
    s += rect(220, 178, 100, 44, CORAL, rx=6) + rect(320, 178, 100, 44, SKY, rx=6)
    s += t(270, 208, 'N', sz=24, wt=800, fill=W) + t(370, 208, 'S', sz=24, wt=800, fill=W)
    s += t(320, 385, 'Lines closer together = stronger field', sz=15, fill=DARK)
    return s


@D(S + 'u3/l3', 'mass-and-weight', 'Mass and weight',
   'An astronaut has the same mass (60 kg) on Earth and the Moon, but weighs about 600 N on Earth and only about 100 N on the Moon, where gravity is about one sixth as strong.', h=400)
def _():
    s = ''
    for x, c, name, wt in ((15, MINT, 'On Earth', '600 N'), (325, GREY, 'On the Moon', 'about 100 N')):
        s += rect(x, 15, 300, 340, W, rx=20) + t(x + 150, 50, name, sz=20)
        s += rect(x + 15, 250, 270, 40, c, rx=8)
        s += person(x + 150, 225, 1.05, SKY)
        s += rect(x + 105, 225, 90, 22, DARK, rx=6) + t(x + 150, 242, wt, sz=14, fill=LIME)
        s += t(x + 150, 318, 'mass: 60 kg', sz=16) + t(x + 150, 340, f'weight: {wt}', sz=15, fill=CORAL)
    s += t(320, 384, 'Mass stays the same; weight depends on gravity.', sz=14, fill=GRAPE)
    return s


@D(S + 'u4/l1', 'wave-anatomy', 'Parts of a wave',
   'A transverse wave labelled with crest, trough, wavelength (crest to crest), amplitude (rest position to crest or trough) and rest position. Wave speed = frequency × wavelength.', h=380)
def _():
    s = hd(320, 36, 'Parts of a wave', sz=20)
    s += line(50, 200, 600, 200, c=GREY, sw=2, dash='8 6') + t(600, 222, 'rest position', sz=13, a='e', fill=DARK)
    s += tcurve(wave(60, 560, 200, 70, 200), SKY, sw=5)
    s += line(110, 108, 310, 108, both=True, arrow=True) + t(210, 98, 'wavelength', sz=15)
    s += line(110, 115, 110, 128, c=GREY, sw=2) + line(310, 115, 310, 128, c=GREY, sw=2)
    s += line(410, 204, 410, 266, both=True, arrow=True) + t(425, 298, 'amplitude', sz=15, a='s')
    s += t(510, 115, 'crest', sz=15) + t(210, 298, 'trough', sz=15)
    s += rect(110, 318, 420, 42, LSUN, rx=21) + t(320, 345, 'wave speed = frequency × wavelength', sz=16)
    return s


@D(S + 'u4/l2', 'sound-waves', 'Sound waves',
   'Sound is a longitudinal wave of compressions and rarefactions travelling through a medium. It travels fastest in solids: about 343 m/s in air, 1480 m/s in water and 5960 m/s in steel.', h=400)
def _():
    s = hd(320, 36, 'Sound: vibrations passed through a medium', sz=19)
    s += rect(30, 90, 40, 110, DARK, rx=8) + path('M70,115 L100,85 L100,205 L70,175 Z', fill=GREY)
    for i in range(62):
        xe = 120 + i * 7.8
        x = xe + 8 * math.sin(2 * math.pi * (xe - 120) / 96)
        s += line(x, 90, x, 200, c=GRAPE, sw=2.5)
    s += t(170, 225, 'compression', sz=14) + t(218, 72, 'rarefaction', sz=14)
    s += farrow(380, 240, 560, 240, LSUN, w=12, hl=16, hw=26) + t(370, 246, 'wave travels', sz=14, a='e')
    data = [('Air', 343, SKY), ('Water', 1480, MINT), ('Steel', 5960, CORAL)]
    s += t(30, 290, 'Speed of sound (m/s)', sz=15, a='s')
    for k, (m, v, c) in enumerate(data):
        y = 305 + k * 30
        s += t(95, y + 17, m, sz=14, a='e') + rect(105, y, max(v / 5960 * 400, 6), 22, c, rx=6) + t(115 + v / 5960 * 400, y + 17, f'{v:,}', sz=14, a='s')
    return s


@D(S + 'u4/l3', 'light-reflect-refract-absorb', 'Reflection, refraction and colour',
   'Light reflects off a mirror at the same angle it hits; bends towards the normal when it enters glass (refraction); and a red apple reflects red light while absorbing the other colours.', h=360)
def _():
    s = ''
    for x in (15, 220, 425):
        s += rect(x, 15, 200, 330, W, rx=20)
    s += t(115, 48, 'Reflection', sz=18) + t(320, 48, 'Refraction', sz=18) + t(525, 48, 'Colour', sz=18)
    s += rect(30, 250, 170, 14, LSKY, rx=3)
    s += line(115, 110, 115, 250, c=GREY, sw=2, dash='5 5')
    s += line(45, 140, 113, 248, c=SUN, sw=5) + head(80, 196, 57.8, INK, 8)
    s += line(117, 248, 185, 140, c=SUN, sw=5) + head(155, 188, -57.8, INK, 8)
    s += t(115, 295, 'angle in = angle out', sz=14) + t(115, 316, 'mirror', sz=13, fill=DARK)
    s += rect(232, 200, 176, 90, LSKY, rx=0, o=False) + line(232, 200, 408, 200, sw=3)
    s += line(320, 95, 320, 290, c=GREY, sw=2, dash='5 5')
    s += line(255, 110, 320, 200, c=SUN, sw=5) + line(320, 200, 358, 290, c=SUN, sw=5)
    s += head(290, 158, 54.2, INK, 8) + head(341, 250, 67, INK, 8)
    s += t(380, 120, 'air', sz=14) + t(268, 280, 'glass', sz=14)
    s += t(320, 316, 'bends toward normal', sz=14)
    s += circ(525, 220, 38, CORAL) + path('M525,184 C530,170 545,165 552,170 C545,178 535,182 525,184', fill=MINT)
    for k, c in enumerate([CORAL, LIME, SKY]):
        s += line(445 + k * 14, 90 + k * 4, 495 + k * 6, 185 + k * 2, c=c, sw=5)
    s += line(552, 185, 600, 100, c=CORAL, sw=5) + head(600, 100, -60, INK, 8)
    s += t(458, 80, 'white light', sz=13, a='s') + t(565, 105, 'red', sz=13, a='e')
    s += t(525, 295, 'red reflected,', sz=14) + t(525, 316, 'others absorbed', sz=14)
    return s


@D(S + 'u4/l4', 'analogue-vs-digital', 'Analogue and digital signals',
   'Noise changes an analogue signal permanently, but a digital signal uses only two values (0 and 1), so the receiver can still read it correctly after noise is added.', h=390)
def _():
    s = ''
    rnd = random.Random(5)
    for y, kind in ((20, 'a'), (205, 'd')):
        s += rect(15, y, 610, 170, W, rx=20)
        s += t(30, y + 32, 'Analogue' if kind == 'a' else 'Digital', sz=18, a='s')
        s += t(30, y + 54, 'smooth, any value' if kind == 'a' else 'only 0 and 1', sz=13, a='s', fill=DARK)
        cy = y + 110
        if kind == 'a':
            p1 = [(x, cy - 35 * math.sin((x - 40) / 22)) for x in range(40, 261, 4)]
            p2 = [(x, cy - 35 * math.sin((x - 380) / 22) + rnd.uniform(-9, 9)) for x in range(380, 601, 4)]
        else:
            bits = [1, 0, 1, 1, 0]
            def sq(x0, noise):
                pts = []
                for i, b in enumerate(bits):
                    yv = cy - 30 if b else cy + 30
                    for x in range(x0 + i * 44, x0 + (i + 1) * 44 + 1, 4):
                        pts.append((x, yv + (rnd.uniform(-8, 8) if noise else 0)))
                return pts
            p1, p2 = sq(40, False), sq(380, True)
            for i, b in enumerate(bits):
                s += t(402 + i * 44, y + 160, str(b), sz=14, fill=MINT)
        s += tline(p1, SKY, sw=4) + tline(p2, CORAL if kind == 'a' else MINT, sw=4)
        s += farrow(280, cy, 360, cy, LSUN, w=12, hl=16, hw=26) + t(320, cy - 22, '+ noise', sz=14)
        s += t(150, y + 32, 'sent', sz=14)
        s += t(490, y + 32, 'received: noise stays in' if kind == 'a' else 'received: still readable', sz=14, fill=CORAL if kind == 'a' else MINT)
    return s


def moon_icon(cx, cy, r, p, lit=LSUN, dark=DARK):
    s = circ(cx, cy, r, dark)
    if p in (0, 1):
        return s
    if abs(p - 0.5) < 1e-6:
        return s + circ(cx, cy, r, lit)
    tr = r * abs(math.cos(2 * math.pi * p))
    top, bot = f'{n(cx)},{n(cy - r)}', f'{n(cx)},{n(cy + r)}'
    if p < 0.5:
        sw2 = 0 if p < 0.25 else 1
        d = f'M{top} A{r},{r} 0 0 1 {bot} A{n(tr)},{r} 0 0 {sw2} {top} Z'
    else:
        sw2 = 1 if p > 0.75 else 0
        d = f'M{top} A{r},{r} 0 0 0 {bot} A{n(tr)},{r} 0 0 {sw2} {top} Z'
    return s + path(d, fill=lit, sw=0, stroke=None) + circ(cx, cy, r, 'none')


@D(S + 'u5/l1', 'moon-phases', 'Phases of the Moon',
   'As the Moon orbits Earth (about 29.5 days), the half lit by the Sun stays facing the Sun, but we see different amounts of it: new moon, waxing crescent, first quarter, waxing gibbous, full moon, waning gibbous, third quarter and waning crescent.', h=470)
def _():
    s = hd(320, 34, 'Moon phases (seen from the Northern Hemisphere)', sz=18)
    cx, cy, R = 225, 255, 135
    for y in (120, 190, 260, 330, 400):
        s += line(18, y, 62, y, c=SUN, sw=4) + head(70, y, 0, TANG, 7)
    s += t(40, 450, 'Sunlight', sz=14)
    s += circ(cx, cy, R, 'none', extra=' stroke-dasharray="6 7"')
    s += circ(cx, cy, 28, SKY) + path(f'M{cx},{cy-28} A28,28 0 0 1 {cx},{cy+28} Z', fill=DARK, stroke=None, extra=' opacity="0.55"')
    s += circ(cx, cy, 28, 'none') + t(cx, cy + 50, 'Earth', sz=14)
    names = ['New moon', 'Waxing crescent', 'First quarter', 'Waxing gibbous', 'Full moon', 'Waning gibbous', 'Third quarter', 'Waning crescent']
    for k in range(8):
        a = math.radians(180 - 45 * k)
        mx, my = cx + R * math.cos(a), cy + R * math.sin(a)
        s += circ(mx, my, 17, DARK) + path(f'M{n(mx)},{n(my-17)} A17,17 0 0 0 {n(mx)},{n(my+17)} Z', fill=LSUN, stroke=None) + circ(mx, my, 17, 'none')
        nx, ny = cx + (R - 38) * math.cos(a), cy + (R - 38) * math.sin(a)
        s += t(nx, ny + 5, str(k + 1), sz=14, fill=GRAPE)
        y = 75 + k * 48
        s += moon_icon(420, y, 18, k / 8)
        s += t(448, y + 6, f'{k + 1}  {names[k]}', sz=15, a='s')
    s += apath(f'M{cx + R + 22},{cy + 50} A{R + 22},{R + 22} 0 0 0 {cx + R + 22},{cy - 50}', c=GRAPE, sw=3)
    return s


@D(S + 'u5/l2', 'eclipses', 'Solar and lunar eclipses',
   'A solar eclipse happens when the Moon passes between the Sun and Earth and its shadow falls on Earth (only at new moon). A lunar eclipse happens when Earth is between the Sun and Moon and Earth’s shadow covers the Moon (only at full moon).', h=400)
def _():
    s = ''
    for y in (15, 200):
        s += rect(15, y, 610, 175, W, rx=20)
    # solar
    s += t(30, 45, 'Solar eclipse', sz=18, a='s') + t(30, 66, 'Sun – Moon – Earth (new moon)', sz=13, a='s', fill=DARK)
    s += circ(95, 115, 48, SUN)
    s += poly([(330, 105), (330, 129), (492, 140), (492, 94)], GREY, o=False, extra=' opacity="0.6"')
    s += poly([(330, 107), (330, 127), (488, 121), (488, 113)], DARK, o=False)
    s += circ(520, 117, 38, SKY) + circ(330, 117, 12, '#D9D5E3')
    s += t(330, 160, 'Moon', sz=14) + t(520, 172, 'Earth', sz=14) + t(95, 182, 'Sun', sz=14)
    s += t(420, 85, 'Moon’s shadow', sz=13)
    # lunar
    s += t(30, 230, 'Lunar eclipse', sz=18, a='s') + t(30, 251, 'Sun – Earth – Moon (full moon)', sz=13, a='s', fill=DARK)
    s += circ(95, 300, 48, SUN)
    s += poly([(330, 262), (330, 338), (600, 318), (600, 282)], DARK, o=False, extra=' opacity="0.75"')
    s += circ(330, 300, 38, SKY) + circ(520, 300, 14, '#C8553D')
    s += t(330, 365, 'Earth', sz=14) + t(520, 340, 'Moon (looks red)', sz=14) + t(95, 367, 'Sun', sz=14)
    s += t(430, 255, 'Earth’s shadow', sz=13)
    s += t(610, 45, 'not to scale', sz=12, a='e', fill=DARK)
    return s


@D(S + 'u5/l3', 'seasons-tilt', "Seasons and Earth's tilt",
   "Seasons are caused by Earth's tilted axis. In June the Northern Hemisphere tilts toward the Sun (summer there, winter in the south); in December it tilts away. The tilt always points the same way in space.", h=400)
def _():
    s = hd(320, 34, 'Seasons come from Earth’s tilt, not distance', sz=19)
    s += ell(320, 210, 210, 70, 'none', extra=' stroke-dasharray="6 7"')
    s += sun(320, 210, 42, rays=12, rl=12)
    tl = math.radians(23.5)
    ax, ay = math.sin(tl), -math.cos(tl)
    for ex, sunright, lab1, lab2 in ((110, True, 'June', 'North: summer\nSouth: winter'), (530, False, 'December', 'North: winter\nSouth: summer')):
        ey = 210
        s += circ(ex, ey, 40, SKY)
        night = f'M{ex},{ey-40} A40,40 0 0 0 {ex},{ey+40} Z' if sunright else f'M{ex},{ey-40} A40,40 0 0 1 {ex},{ey+40} Z'
        s += path(night, fill=DARK, stroke=None, extra=' opacity="0.55"') + circ(ex, ey, 40, 'none')
        s += line(ex - ax * 62, ey - ay * 62, ex + ax * 62, ey + ay * 62, c=CORAL, sw=4)
        s += line(ex - math.cos(tl) * 40, ey - math.sin(tl) * 40, ex + math.cos(tl) * 40, ey + math.sin(tl) * 40, c=W, sw=2, dash='4 4')
        s += t(ex + ax * 74, ey + ay * 74 - 2, 'N', sz=15, fill=CORAL)
        s += t(ex, 305, lab1, sz=18) + t(ex, 327, lab2, sz=13, fill=DARK, lh=17)
    s += t(320, 380, 'Tilted toward the Sun: direct light + longer days = summer', sz=14, fill=GRAPE)
    return s


@D(S + 'u5/l4', 'gravity-and-orbits', 'Gravity keeps planets in orbit',
   "A planet's forward motion plus the Sun's gravity pulling it inward combine to make a curved orbit. Without gravity the planet would fly off in a straight line.", h=420)
def _():
    s = circ(220, 230, 170, 'none', extra=' stroke-dasharray="6 7"')
    s += sun(220, 230, 42, rays=12, rl=10) + t(220, 300, 'Sun', sz=15)
    s += line(390, 230, 390, 45, c=GREY, sw=3, dash='8 6') + t(400, 60, 'no gravity:', sz=13, a='s', fill=DARK) + t(400, 76, 'straight line', sz=13, a='s', fill=DARK)
    s += farrow(390, 222, 390, 130, MINT, w=12, hl=16, hw=26)
    s += farrow(375, 230, 290, 230, CORAL, w=12, hl=16, hw=26)
    s += circ(390, 230, 16, SKY)
    s += apath('M215,62 A168,168 0 0 0 100,110', c=GRAPE, sw=3)
    s += t(410, 175, 'forward motion', sz=14, a='s', fill=MINT)
    s += t(330, 262, 'gravity', sz=14, fill=CORAL)
    s += rect(430, 250, 190, 140, W, rx=18)
    s += t(525, 280, 'forward motion', sz=14) + t(525, 300, '+ gravity inward', sz=14) + t(525, 322, '= orbit', sz=17, fill=GRAPE)
    s += t(525, 352, 'The Sun has over', sz=13, fill=DARK) + t(525, 370, '99% of the mass', sz=13, fill=DARK)
    return s


@D(S + 'u5/l5', 'solar-system-scale', 'Scale of the solar system',
   'Distances of the planets from the Sun in astronomical units (Mercury 0.4, Earth 1, Jupiter 5.2, Saturn 9.5, Uranus 19.2, Neptune 30 AU), and the relative sizes of the planets: the inner planets are small and rocky, the outer planets are giants.', h=410)
def _():
    s = hd(320, 34, 'Solar system: distance and size', sz=20)
    s += t(30, 70, 'Distance from the Sun (AU)', sz=15, a='s')
    def X(au): return 40 + au * 18.4
    s += line(40, 110, 600, 110, c=GREY, sw=3)
    s += circ(36, 110, 8, SUN)
    pl = [('Mercury', .39, GREY), ('Venus', .72, SUN), ('Earth', 1, SKY), ('Mars', 1.52, CORAL), ('Jupiter', 5.2, TANG),
          ('Saturn', 9.54, LSUN), ('Uranus', 19.2, LSKY), ('Neptune', 30.1, GRAPE)]
    for name, au, c in pl:
        s += circ(X(au), 110, 5, c, extra=' stroke-width="2"')
        if au > 5:
            s += t(X(au), 140, name, sz=13) + t(X(au), 156, f'{au:g}', sz=12, fill=DARK)
    s += path(f'M{n(X(.39))},96 L{n(X(.39))},90 L{n(X(1.52))},90 L{n(X(1.52))},96', sw=2)
    s += t(X(0.9), 84, 'inner 4', sz=12, a='s')
    for x in (X(1), ):
        s += t(x, 140, 'Earth', sz=13) + t(x, 156, '1', sz=12, fill=DARK)
    s += t(30, 205, 'Sizes compared (diameter, Earth = 1)', sz=15, a='s')
    x = 40
    for name, d, c in [('Mercury', .38, GREY), ('Venus', .95, SUN), ('Earth', 1, SKY), ('Mars', .53, CORAL),
                       ('Jupiter', 11.2, TANG), ('Saturn', 9.45, LSUN), ('Uranus', 4.0, LSKY), ('Neptune', 3.9, GRAPE)]:
        r = d * 5
        cx = x + r
        s += circ(cx, 300, r, c, extra=' stroke-width="2"' if r < 8 else '')
        if r > 10:
            s += t(cx, 300 - r - 10, name, sz=13) if name == 'Uranus' else t(cx, 300 + r + 20, name, sz=13)
        x = cx + r + (10 if r < 10 else 14)
    s += t(65, 335, 'rocky', sz=13) + t(65, 351, 'planets', sz=13)
    s += t(320, 395, 'Distances and sizes use different scales.', sz=13, fill=DARK)
    return s


@D(S + 'u6/l1', 'dna-gene-protein', 'From DNA to traits',
   'Inside the nucleus, chromosomes are coiled DNA. A gene is a section of DNA that codes for a protein, and proteins build structures and do jobs that produce traits such as eye colour.', h=330)
def _():
    s = hd(320, 34, 'DNA → gene → protein → trait', sz=20)
    xs = [70, 195, 320, 445, 570]
    cy = 150
    for i in range(4):
        s += head(xs[i] + 70, cy, 0, INK, 8)
    s += circ(70, cy, 48, LGRAPE)
    for dx, dy, r in [(-18, -12, 30), (10, -18, -20), (-8, 14, 70), (18, 10, 10)]:
        s += ell(70 + dx, cy + dy, 12, 4, GRAPE, rot=r, extra=' stroke-width="2"')
    for r in (25, -25):
        s += rect(185, cy - 50, 20, 100, GRAPE, rx=10, extra=f' transform="rotate({r} 195 {cy})"')
    s += circ(195, cy, 7, SUN, extra=' stroke-width="2"')
    p1 = [(320 + 22 * math.sin(y / 14), y) for y in range(cy - 55, cy + 56, 3)]
    p2 = [(320 - 22 * math.sin(y / 14), y) for y in range(cy - 55, cy + 56, 3)]
    s += rect(292, cy - 12, 56, 40, SUN, rx=8, o=False)
    for y in range(cy - 50, cy + 51, 10):
        a = 22 * math.sin(y / 14)
        s += line(320 - a, y, 320 + a, y, c=GREY, sw=2)
    s += tline(p1, SKY, sw=3) + tline(p2, CORAL, sw=3)
    s += t(352, cy - 16, 'gene', sz=13, a='s')
    beads = [(-30, 20), (-15, 30), (0, 22), (12, 8), (0, -6), (-15, -12), (-6, -28), (12, -32), (26, -20), (32, 0), (30, 20)]
    for k, (dx, dy) in enumerate(beads):
        s += circ(445 + dx, cy + dy, 9, [MINT, SUN, CORAL, GRAPE][k % 4], extra=' stroke-width="2"')
    s += path(f'M528,{cy} C548,{cy-30} 592,{cy-30} 612,{cy} C592,{cy+30} 548,{cy+30} 528,{cy} Z', fill=W)
    s += circ(570, cy, 18, SKY) + circ(570, cy, 8, INK, o=False)
    labs = [('Nucleus', 'holds 23 pairs\nof chromosomes'), ('Chromosome', 'a coiled-up\nDNA molecule'), ('DNA', 'a gene is one\nsection of DNA'),
            ('Protein', 'built using the\ngene’s code'), ('Trait', 'e.g. eye\ncolour')]
    for x, (a, b) in zip(xs, labs):
        s += t(x, 240, a, sz=16) + t(x, 262, b, sz=13, fill=DARK, lh=17)
    return s


@D(S + 'u6/l2', 'mutation', 'A mutation changes a protein',
   'A mutation in the haemoglobin gene changes one DNA letter (GAG becomes GTG), which swaps one amino acid (glutamic acid becomes valine). This changes the protein and causes sickle-shaped red blood cells.', h=380)
def _():
    s = hd(320, 34, 'One changed letter can change a protein', sz=20)
    col = {'A': CORAL, 'T': SKY, 'G': MINT, 'C': SUN}
    rows = [(110, 'Normal gene', 'CCT GAG GAG', ['Pro', 'Glu', 'Glu'], False), (260, 'Mutated gene', 'CCT GTG GAG', ['Pro', 'Val', 'Glu'], True)]
    for y, title, seq, aa, mut in rows:
        s += t(30, y - 32, title, sz=16, a='s', fill=CORAL if mut else None)
        x = 30
        for i, ch in enumerate(seq):
            if ch == ' ':
                x += 10
                continue
            hl = mut and i == 5
            s += rect(x, y - 16, 26, 34, col[ch], rx=6, extra=' stroke-width="5"' if hl else '')
            s += t(x + 13, y + 7, ch, sz=16)
            x += 28
        s += head(328, y, 0, INK, 8)
        for k, a in enumerate(aa):
            c = CORAL if (mut and k == 1) else GRAPE
            s += circ(362 + k * 42, y, 19, c) + t(362 + k * 42, y + 5, a, sz=12, fill=W)
        s += head(494, y, 0, INK, 8)
        if mut:
            s += path(f'M505,{y+10} C520,{y-30} 575,{y-35} 610,{y-15} C580,{y-15} 545,{y-5} 520,{y+22} Z', fill=CORAL)
        else:
            s += circ(555, y, 30, CORAL) + circ(555, y, 14, '#FF8A9E', o=False)
        s += t(555, y + 52, 'sickle cell' if mut else 'normal red blood cell', sz=13, fill=DARK)
    s += t(320, 360, 'Most mutations are neutral; some harm, some help.', sz=14, fill=GRAPE)
    return s


@D(S + 'u6/l3', 'asexual-vs-sexual', 'Asexual and sexual reproduction',
   'Asexual reproduction has one parent and makes identical offspring. Sexual reproduction has two parents who each give half their chromosomes, so every offspring is unique.', h=370)
def _():
    s = ''
    for x in (15, 325):
        s += rect(x, 15, 300, 340, W, rx=20)
    s += t(165, 50, 'Asexual', sz=20) + t(475, 50, 'Sexual', sz=20)
    def cell(cx, cy, r, cols):
        g = circ(cx, cy, r, W)
        for i, c in enumerate(cols):
            g += rect(cx - r * 0.55 + i * r * 0.4, cy - r * 0.4, r * 0.26, r * 0.8, c, rx=4, extra=' stroke-width="2"')
        return g
    s += cell(165, 115, 34, [GRAPE, GRAPE, GRAPE])
    s += line(150, 152, 115, 190, arrow=True) + line(180, 152, 215, 190, arrow=True)
    s += cell(105, 230, 30, [GRAPE, GRAPE, GRAPE]) + cell(225, 230, 30, [GRAPE, GRAPE, GRAPE])
    s += t(165, 295, 'one parent', sz=15) + t(165, 317, 'identical offspring', sz=14, fill=DARK) + t(165, 339, 'fast, no variation', sz=13, fill=CORAL)
    s += cell(410, 115, 32, [GRAPE, GRAPE, GRAPE]) + cell(540, 115, 32, [TANG, TANG, TANG])
    s += line(425, 152, 450, 190, arrow=True) + line(525, 152, 500, 190, arrow=True)
    s += cell(415, 230, 25, [GRAPE, TANG, GRAPE]) + cell(475, 230, 25, [TANG, GRAPE, TANG]) + cell(535, 230, 25, [GRAPE, GRAPE, TANG])
    s += t(475, 295, 'two parents', sz=15) + t(475, 317, 'unique offspring', sz=14, fill=DARK) + t(475, 339, 'variation helps survival', sz=13, fill=MINT)
    return s


@D(S + 'u6/l4', 'punnett-square', 'Punnett square',
   'A Punnett square for Bb × Bb: the offspring can be BB, Bb, Bb or bb, a 3 : 1 ratio of brown eyes (B, dominant) to blue eyes (bb, recessive). These are probabilities, not guarantees.', h=380)
def _():
    s = hd(320, 34, 'Punnett square: Bb × Bb', sz=20)
    x0, y0, c = 150, 110, 100
    BR = '#B07040'
    s += t(x0 + c, 70, 'Parent 1 (Bb)', sz=15, fill=GRAPE)
    s += t(x0 - 55, y0 + c, 'Parent 2 (Bb)', sz=15, fill=GRAPE, rot=-90)
    for i, a in enumerate('Bb'):
        s += t(x0 + c / 2 + i * c, y0 - 10, a, sz=24, wt=800) + t(x0 - 20, y0 + c / 2 + 8 + i * c, a, sz=24, wt=800)
    for i, a in enumerate('Bb'):
        for j, b in enumerate('Bb'):
            g = ''.join(sorted(a + b))
            g = g if g != 'bB' else 'Bb'
            g = 'Bb' if set(g) == {'B', 'b'} else g
            fill = LSKY if g == 'bb' else LTANG
            s += rect(x0 + j * c, y0 + i * c, c, c, fill, rx=6)
            s += t(x0 + j * c + c / 2, y0 + i * c + 50, g, sz=24, wt=800)
            ec = SKY if g == 'bb' else BR
            s += circ(x0 + j * c + c / 2, y0 + i * c + 75, 8, ec, extra=' stroke-width="2"')
    s += rect(390, 120, 220, 180, W, rx=18)
    s += t(500, 155, '3 brown : 1 blue', sz=18)
    s += t(500, 185, 'B = brown (dominant)', sz=14, fill=DARK) + t(500, 207, 'b = blue (recessive)', sz=14, fill=DARK)
    s += t(500, 240, '25% chance of', sz=14) + t(500, 260, 'blue eyes (bb)', sz=14)
    s += t(500, 288, 'chances, not guarantees', sz=12, fill=GRAPE)
    return s


@D(S + 'u7/l1', 'rock-layers-fossils', 'Rock layers and fossils',
   'In undisturbed rock layers the deepest layers are oldest (superposition). Fossils in lower layers are older and simpler, such as trilobites, while upper layers hold younger fossils such as mammals.', h=420)
def _():
    s = hd(320, 34, 'Deeper layers are older', sz=20)
    cols = ['#F3E3C3', '#E8CFA0', '#D9B77F', '#C79E66', '#B0844E']
    for i, c in enumerate(cols):
        s += rect(40, 60 + i * 64, 360, 64, c, rx=0)
    # fossils (top → bottom): mammal skull, fern, fish, ammonite, trilobite
    s += ell(220, 92, 26, 14, W) + circ(206, 88, 4, INK, o=False) + rect(240, 96, 14, 6, W, rx=2)
    s += line(200, 175, 250, 145, c=MINT, sw=4)
    for k in range(5):
        x, y = 205 + k * 10, 172 - k * 6
        s += ell(x - 4, y - 8, 7, 3, MINT, rot=-60, o=False) + ell(x + 6, y + 4, 7, 3, MINT, rot=30, o=False)
    s += path('M190,220 C205,205 235,205 250,220 C235,235 205,235 190,220 Z', fill=SKY) + poly([(250, 220), (265, 208), (265, 232)], SKY)
    s += circ(222, 284, 18, TANG) + path('M222,284 m0,-10 a10,10 0 1 1 -8,6 a6,6 0 1 1 6,-2', stroke=INK, sw=2)
    s += ell(222, 348, 26, 16, GREY) + line(202, 348, 242, 348, sw=2) + line(205, 340, 239, 340, sw=2) + line(205, 356, 239, 356, sw=2)
    s += farrow(430, 80, 430, 360, LPINK, w=14, hl=20, hw=32)
    s += t(460, 92, 'youngest', sz=16, a='s', fill=MINT) + t(460, 112, 'mammals', sz=13, a='s', fill=DARK)
    s += t(460, 172, 'plants on land', sz=13, a='s', fill=DARK) + t(460, 228, 'fish', sz=13, a='s', fill=DARK)
    s += t(460, 290, 'ammonites', sz=13, a='s', fill=DARK)
    s += t(460, 340, 'oldest', sz=16, a='s', fill=CORAL) + t(460, 360, 'trilobites', sz=13, a='s', fill=DARK)
    s += t(320, 405, 'Life became more diverse over time.', sz=13, fill=GRAPE)
    return s


def bone(x1, y1, x2, y2, c, w=9):
    return line(x1, y1, x2, y2, c=INK, sw=w + 5) + line(x1, y1, x2, y2, c=c, sw=w)


def limb(cx, top, hum, fore, digits, membrane=False, outline=None):
    s = ''
    if outline:
        s += path(outline, fill=LSKY)
    e = top + hum
    w = e + fore
    tips = []
    for ang, ln in digits:
        a = math.radians(90 + ang)
        sx, sy = cx + math.cos(a) * 10, w + 16
        tips.append(((sx, sy), (sx + math.cos(a) * ln, sy + math.sin(a) * ln)))
    if membrane:
        pts = [(cx + 6, e)] + [tp for _, tp in tips[:-1]]
        s += poly(pts, LPINK)
    s += bone(cx, top, cx, e, CORAL, 11)
    s += bone(cx - 6, e + 4, cx - 6, w, SKY, 6) + bone(cx + 6, e + 4, cx + 6, w, SKY, 6)
    for dx in (-8, 0, 8):
        s += circ(cx + dx, w + 9, 5, SUN, extra=' stroke-width="2"')
    for (sx, sy), (tx, ty) in tips:
        s += bone(sx, sy, tx, ty, MINT, 5)
    return s


@D(S + 'u7/l2', 'homologous-limbs', 'Homologous limbs',
   'A human arm, whale flipper, bat wing and cat leg contain the same set of bones (upper arm bone, two forearm bones, wrist bones and finger bones) in different shapes: evidence of a common ancestor.', h=390)
def _():
    s = ''
    names = ['Human arm', 'Whale flipper', 'Bat wing', 'Cat leg']
    for i, x in enumerate((15, 170, 325, 480)):
        s += rect(x, 15, 145, 315, W, rx=18) + t(x + 72, 45, names[i], sz=16)
    s += limb(87, 65, 90, 75, [(-40, 34), (-15, 40), (0, 42), (15, 38), (35, 30)])
    fl = 'M242,58 C285,58 292,170 284,245 C278,300 258,320 242,320 C226,320 206,300 200,245 C192,170 199,58 242,58 Z'
    s += limb(242, 70, 38, 40, [(-7, 105), (-3, 125), (0, 130), (3, 120), (7, 95)], outline=fl)
    s += limb(397, 65, 45, 70, [(-34, 100), (-17, 110), (0, 105), (17, 95), (60, 25)], membrane=True)
    s += limb(552, 65, 75, 85, [(-20, 26), (-7, 30), (7, 30), (20, 26)])
    items = [(CORAL, 'upper arm'), (SKY, 'forearm (2)'), (SUN, 'wrist'), (MINT, 'fingers')]
    for k, (c, lab) in enumerate(items):
        x = 40 + k * 150
        s += rect(x, 345, 20, 20, c, rx=5) + t(x + 28, 361, lab, sz=14, a='s')
    s += t(320, 384, 'Same bones, different jobs → common ancestor', sz=13, fill=GRAPE)
    return s


def beetle(x, y, c, s=1.0):
    d = ' '.join(f'M{n(x - 14 * s)},{n(y + dy * s)}h{n(28 * s)}' for dy in (-6, 0, 6))
    g = f'<path d="{d}" stroke="#1B1736" stroke-width="2"/>'
    g += ell(x, y, 10 * s, 13 * s, c, extra=' stroke-width="2"') + circ(x, y - 15 * s, 5 * s, c, extra=' stroke-width="2"')
    return g


@D(S + 'u7/l3', 'natural-selection', 'Natural selection',
   'Natural selection in beetles: individuals vary in colour; birds spot and eat more green beetles on brown soil; brown beetles survive and reproduce, passing on their colour; over many generations most beetles are brown.', h=400)
def _():
    s = ''
    soil = '#C9A27A'
    titles = ['1. Variation', '2. Selection', '3. Reproduce', '4. Many generations later']
    subs = ['beetles differ in colour', 'birds eat the easy-to-see ones', 'survivors pass on their colour', 'most beetles are brown']
    pos = [(15, 15), (325, 15), (15, 205), (325, 205)]
    rnd = random.Random(2)
    for i, (x, y) in enumerate(pos):
        s += rect(x, y, 300, 180, W, rx=18) + t(x + 15, y + 30, titles[i], sz=16, a='s') + t(x + 15, y + 50, subs[i], sz=13, a='s', fill=DARK)
        s += rect(x + 12, y + 62, 276, 106, soil, rx=12, o=False)
    spots = [(60, 100), (110, 130), (160, 95), (210, 135), (250, 100), (85, 150), (190, 150)]
    for k, (dx, dy) in enumerate(spots):
        s += beetle(15 + dx, 15 + dy, MINT if k % 2 == 0 else '#7A4E2D')
    for k, (dx, dy) in enumerate(spots):
        green = k % 2 == 0
        if green and k < 4:
            s += beetle(325 + dx, 15 + dy, MINT) + line(325 + dx - 14, 15 + dy - 14, 325 + dx + 14, 15 + dy + 14, c=CORAL, sw=4) + line(325 + dx + 14, 15 + dy - 14, 325 + dx - 14, 15 + dy + 14, c=CORAL, sw=4)
        elif not green:
            s += beetle(325 + dx, 15 + dy, '#7A4E2D')
    s += path('M560,140 C575,125 595,125 605,135 L620,130 L607,142 C600,155 575,158 560,140 Z', fill=GREY)
    for k, (dx, dy) in enumerate([(50, 100), (80, 135), (115, 100), (150, 140), (185, 105), (220, 140), (255, 110)]):
        s += beetle(15 + dx, 205 + dy, '#7A4E2D' if k != 3 else MINT, 0.85)
    for k, (dx, dy) in enumerate([(45, 105), (80, 140), (110, 100), (150, 135), (185, 100), (220, 140), (255, 105), (125, 150)]):
        s += beetle(325 + dx, 205 + dy, '#7A4E2D', 0.85)
    return s


@D(S + 'u7/l4', 'peppered-moths', 'Peppered moths change over time',
   'Before industrial pollution about 2% of peppered moths were dark; after soot darkened the trees, over 90% were dark in some cities, because dark moths were better hidden from birds and survived to reproduce.', h=390)
def _():
    s = hd(320, 34, 'Percentage of dark peppered moths', sz=20)
    s += axes(110, 330, 470, 60, '', '', sz=14) + t(58, 205, '% of moths', sz=14, rot=-90)
    for v in (0, 50, 100):
        y = 330 - v * 2.5
        s += t(100, y + 5, str(v), sz=13, a='e') + (line(112, y, 460, y, c=GREY, sw=1.5, dash='4 6') if v else '')
    for x, dark, lab, sub in ((160, 2, 'Before', 'clean, pale trees'), (330, 95, 'After', 'sooty, dark trees')):
        s += rect(x, 330 - 250, 90, 250, W, rx=4)
        s += rect(x, 330 - dark * 2.5, 90, dark * 2.5, DARK, rx=4)
        s += t(x + 45, 352, lab, sz=15) + t(x + 45, 372, sub, sz=12, fill=DARK)
    s += t(205, 312, '2%', sz=16, wt=800)
    s += t(375, 110, 'over 90%', sz=15, fill=W)
    s += ell(545, 130, 40, 18, '#EDE7D9') + ell(545, 130, 6, 20, '#B8AE98')
    for dx, dy in [(-20, -5), (15, 6), (25, -6), (-12, 8)]:
        s += circ(545 + dx, 130 + dy, 2.5, INK, o=False)
    s += t(545, 170, 'pale moth', sz=13)
    s += ell(545, 240, 40, 18, DARK) + ell(545, 240, 6, 20, '#222')
    s += t(545, 280, 'dark moth', sz=13)
    s += t(545, 310, 'hidden on sooty', sz=13, fill=DARK) + t(545, 326, 'bark → survives', sz=13, fill=DARK)
    return s
