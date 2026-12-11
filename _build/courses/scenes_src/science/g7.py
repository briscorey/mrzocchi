from common import *

def ball(x, y, r, c, hl=True):
    s = f'<circle class="$o" cx="{f(x)}" cy="{f(y)}" r="{r}" fill="{c}"/>'
    if hl:
        s += f'<circle cx="{f(x - r * .35)}" cy="{f(y - r * .35)}" r="{f(r * .28)}" fill="{WH}" opacity=".75"/>'
    return s


def stick(x1, y1, x2, y2, w=7):
    d = f'M{f(x1)} {f(y1)}L{f(x2)} {f(y2)}'
    return tube(d, CR, w)

C_DARK = '#4B3A2C'

# ---------------- 7-1 Atoms, molecules ----------------
def s71():
    css = """
.$rot{transform-box:fill-box;transform-origin:center;animation:$rot 10s linear infinite}
@keyframes $rot{to{transform:rotate(360deg)}}
.$rk{transform-box:fill-box;transform-origin:center;animation:$rk 6s ease-in-out infinite}
@keyframes $rk{0%,100%{transform:rotate(-14deg) translateY(0)}50%{transform:rotate(14deg) translateY(-6px)}}
.$bob{animation:$bob 5s ease-in-out infinite}
@keyframes $bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
.$orb{transform-box:fill-box;transform-origin:center;animation:$orb 4s linear infinite}
@keyframes $orb{to{transform:rotate(360deg)}}
"""
    b = plinth(CR, top=PE)
    # water
    O = (106, 136)
    H1 = (106 - 34, 136 + 27)
    H2 = (106 + 34, 136 + 27)
    b += '<g class="$rot">' + f'<circle cx="106" cy="148" r="50" fill="none"/>'
    b += stick(*O, *H1) + stick(*O, *H2)
    b += ball(*H1, 15, WH) + ball(*H2, 15, WH) + ball(*O, 25, VE) + '</g>'
    b += text(106, 252, 'H₂O', 21)
    # NaCl lattice
    b += '<g class="$bob">'
    fx, fy, sp, ox, oy = 198, 146, 54, 32, -28
    def pos(i, j, k):
        return fx + i * sp + k * ox, fy + j * sp + k * oy
    def sticks(segs):
        d = ''.join(f'M{f(a)} {f(b2)}L{f(c)} {f(e)}' for a, b2, c, e in segs)
        return tube(d, CR, 5)
    for k in (1, 0):
        segs = []
        for i in range(2):
            for j in range(2):
                x, y = pos(i, j, k)
                if i < 1:
                    segs.append((x, y, *pos(i + 1, j, k)))
                if j < 1:
                    segs.append((x, y, *pos(i, j + 1, k)))
        b += sticks(segs)
        for i in range(2):
            for j in range(2):
                x, y = pos(i, j, k)
                na = (i + j + k) % 2 == 0
                b += ball(x, y, 12 if na else 16, BL if na else JA)
        if k == 1:
            b += sticks([(*pos(i, j, 1), *pos(i, j, 0)) for i in range(2) for j in range(2)])
    b += '</g>'
    b += text(244, 252, 'NaCl', 21)
    # CO2
    b += '<g class="$rk">'
    for dy in (-5, 5):
        b += stick(338, 140 + dy, 418, 140 + dy, 4)
    b += ball(338, 140, 21, VE) + ball(418, 140, 21, VE) + ball(378, 140, 19, C_DARK) + '</g>'
    b += text(378, 252, 'CO₂', 21)
    # little atom
    b += f'<g transform="translate(378 52)">'
    for a in (0, 60, 120):
        b += f'<g transform="rotate({a})"><g class="$orb" style="animation-delay:-{a / 90:.2f}s"><ellipse rx="34" ry="12" fill="none" stroke="{INK}" stroke-width="2.5"/><circle cx="34" cy="0" r="4.5" fill="{GO}" class="$t"/></g></g>'
    b += ball(-3, -2, 7, VE, False) + ball(4, 3, 7, SK, False) + ball(-2, 5, 6, VE, False) + '</g>'
    b += sparkle(40, 70, 1, WH, 0) + sparkle(178, 64, .8, GO, 1.2) + sparkle(456, 196, .9, WH, 2)
    write('science-7-u1', 'Atoms, molecules and materials',
          'Ball-and-stick models of water and carbon dioxide turning slowly beside a sodium chloride lattice and an atom.', css, b)


# ---------------- 7-2 Chemical reactions ----------------
def s72():
    css = """
.$liq{animation:$liq 6s ease-in-out infinite}
@keyframes $liq{0%,100%{fill:#55B6E8}40%{fill:#19A887}70%{fill:#B6CF4C}}
.$bb{animation:$bb 2s ease-in infinite;opacity:0}
@keyframes $bb{0%{transform:translate(0,0);opacity:0}15%{opacity:1}85%{opacity:1}100%{transform:translate(0,-44px);opacity:0}}
.$bal{transform-box:fill-box;transform-origin:50% 100%;animation:$bal 6s ease-in-out infinite}
@keyframes $bal{0%,100%{transform:scale(.55)}60%,80%{transform:scale(1)}}
.$ht{animation:$ht 2.4s ease-out infinite;opacity:0}
@keyframes $ht{0%{transform:translate(0,8px);opacity:0}30%{opacity:1}100%{transform:translate(0,-26px);opacity:0}}
.$pu{transform-box:fill-box;transform-origin:center;animation:$pu 3s ease-in-out infinite}
@keyframes $pu{0%,100%{transform:scale(1)}50%{transform:scale(1.15)}}
"""
    b = plinth(CR, top=PE)
    # scale
    b += f'<path class="$o" fill="{BL}" d="M150 214H330L340 244Q342 252 334 252H146Q138 252 140 244Z"/>'
    b += f'<rect class="$o" x="196" y="224" width="88" height="22" rx="5" fill="{INK}"/>'
    b += text(240, 242, '250.0 g', 17, BA)
    b += f'<rect class="$o" x="160" y="206" width="160" height="10" rx="4" fill="{WH}"/>'
    # flask
    flask = 'M228 84V128L184 194Q178 206 192 206H288Q302 206 296 194L252 128V84Z'
    b += f'<path class="$o" fill="{WH}" fill-opacity=".6" d="{flask}"/>'
    b += f'<path class="$liq" fill="{SK}" d="M208.5 156H271.5L294 194.5Q298 203.5 288 203.5H192Q182 203.5 186 194.5Z"/>'
    b += f'<path class="$n" d="M208 156H272" stroke="{INK}" stroke-width="2" opacity=".5"/>'
    for i, (x, r) in enumerate([(220, 4), (240, 5), (258, 3.5), (232, 3), (266, 4.5)]):
        b += f'<g class="$bb" style="animation-delay:-{i * .45:.2f}s"><circle cx="{x}" cy="196" r="{r}" fill="{WH}" class="$t" stroke-width="1.5"/></g>'
    b += f'<path class="$o" fill="none" d="{flask}"/>'
    b += f'<path class="$n" d="M236 92V124L204 178" stroke="{WH}" stroke-width="4" stroke-linecap="round" opacity=".9"/>'
    # balloon
    b += (f'<g class="$bal"><path class="$o" fill="{VE}" d="M240 86C226 80 212 64 212 46C212 28 226 16 240 16C254 16 268 28 268 46C268 64 254 80 240 86Z"/>'
          f'<path class="$n" d="M224 40a16 16 0 0 1 10-14" stroke="{WH}" stroke-width="4" stroke-linecap="round" opacity=".85"/></g>')
    b += f'<rect class="$o" x="224" y="80" width="32" height="10" rx="4" fill="{VE}"/>'
    # heat waves (exothermic)
    for i, x in enumerate([164, 316]):
        b += (f'<g class="$ht" style="animation-delay:-{i * 1.2}s"><path class="$n" d="M{x} 182c-6-6 6-12 0-18s6-12 0-18" stroke="{INK}" stroke-width="8" stroke-linecap="round"/>'
              f'<path class="$n" d="M{x} 182c-6-6 6-12 0-18s6-12 0-18" stroke="{OR}" stroke-width="4" stroke-linecap="round"/></g>')
    # rearrangement card
    b += f'<rect class="$o" x="330" y="34" width="128" height="104" rx="16" fill="{CR}"/>'
    b += f'<path class="$o" fill="{CR}" d="M346 136L338 156L366 136Z"/><path d="M346 134H364" stroke="{CR}" stroke-width="5"/>'
    b += ball(360, 62, 9, WH, False) + ball(378, 62, 9, WH, False)
    b += text(394, 68, '+', 18)
    b += ball(412, 62, 11, JA, False) + ball(432, 62, 11, JA, False)
    b += f'<g class="$pu">' + arrow(394, 78, 394, 100, OR, 7, 12) + '</g>'
    b += ball(354, 118, 9, WH, False) + ball(372, 118, 11, JA, False)
    b += ball(412, 118, 9, WH, False) + ball(430, 118, 11, JA, False)
    # little rack test tube on left
    b += f'<rect class="$o" x="58" y="148" width="70" height="12" rx="4" fill="{BR}"/>'
    b += f'<path class="$o" d="M66 160V206M120 160V206" fill="none"/>'
    for x, c in [(74, GO), (93, VE), (112, JA)]:
        b += f'<path class="$o" fill="{WH}" d="M{x - 7} 112V178A7 7 0 0 0 {x + 7} 178V112Z"/><path fill="{c}" d="M{x - 5.5} 156V178A5.5 5.5 0 0 0 {x + 5.5} 178V156Z"/>'
    b += f'<rect class="$o" x="54" y="204" width="78" height="10" rx="4" fill="{BR}"/>'
    b += sparkle(186, 52, 1, WH, 0) + sparkle(304, 110, .8, GO, 1.3) + sparkle(46, 90, .9, WH, 2.2)
    write('science-7-u2', 'Chemical reactions',
          'A flask on a balance fizzes and changes colour while a balloon inflates, yet the mass stays the same; atoms swap partners in a small diagram.', css, b)


# ---------------- 7-3 Photosynthesis ----------------
def s73():
    css = SUNCSS + """
.$lf{transform-box:view-box;transform-origin:196px 196px;animation:$lf 6s ease-in-out infinite}
@keyframes $lf{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2.5deg)}}
.$in{animation:$in 5s ease-in-out infinite;opacity:0}
@keyframes $in{0%{transform:translate(0,0);opacity:0}20%,70%{opacity:1}100%{transform:translate(70px,-30px);opacity:0}}
.$out{animation:$out 5s ease-in-out infinite;opacity:0}
@keyframes $out{0%{transform:translate(0,0);opacity:0}20%,70%{opacity:1}100%{transform:translate(48px,-60px);opacity:0}}
.$wa{animation:$wa 3s linear infinite;opacity:0}
@keyframes $wa{0%{transform:translate(0,0);opacity:0}15%,80%{opacity:1}100%{transform:translate(-8px,-52px);opacity:0}}
.$ray{stroke-dasharray:10 12;animation:$ray 1s linear infinite}
@keyframes $ray{to{stroke-dashoffset:-22}}
.$gl{transform-box:fill-box;transform-origin:center;animation:$gl 3s ease-in-out infinite}
@keyframes $gl{0%,100%{transform:scale(.9)}50%{transform:scale(1.1)}}
"""
    b = plinth(BR, top=GO)
    b += f'<path class="$n" d="M196 252q-14 6-26 2M200 252q10 8 26 6M198 254v10" stroke="{INK}" stroke-width="3" stroke-linecap="round" opacity=".6"/>'
    b += sun(66, 62, 30)
    # light rays
    for d in ('M104 82L176 112', 'M96 104L170 144', 'M112 62L198 82'):
        b += f'<path class="$n $ray" d="{d}" stroke="{GO}" stroke-width="5" stroke-linecap="round"/>'
    b += '<g class="$lf">'
    b += tube('M198 254C196 236 200 214 196 196', JA, 6)
    leaf = 'M196 196C196 120 262 66 352 62C350 150 286 202 196 196Z'
    b += f'<path class="$o" fill="{JA}" d="{leaf}"/>'
    b += f'<path class="$n" d="M200 192C250 160 300 110 344 70" stroke="{BA}" stroke-width="5" stroke-linecap="round"/>'
    for x, y, dx, dy in [(236, 162, -10, -28), (262, 140, -6, -30), (290, 114, -4, -28), (250, 152, 26, 8), (280, 126, 28, 8), (308, 98, 24, 6)]:
        b += f'<path class="$n" d="M{x} {y}q{dx * .3} {dy * .6} {dx} {dy}" stroke="{BA}" stroke-width="3" stroke-linecap="round"/>'
    b += f'<path class="$n" d="M216 172C222 140 248 112 280 96" stroke="{WH}" stroke-width="4" stroke-linecap="round" opacity=".45"/>'
    # glucose
    hx = ' '.join(f'{f(300 + 15 * math.cos(math.pi / 3 * k + math.pi / 6))},{f(150 + 15 * math.sin(math.pi / 3 * k + math.pi / 6))}' for k in range(6))
    b += f'<g class="$gl"><polygon class="$o" fill="{GO}" points="{hx}"/></g>'
    b += '</g>'

    def bub(x, y, label, fill, cls, d, r=21):
        return (f'<g class="{cls}" style="animation-delay:-{d}s"><circle class="$o" cx="{x}" cy="{y}" r="{r}" fill="{fill}"/>'
                + text(x, y + 6, label, 16) + '</g>')
    b += bub(70, 182, 'CO₂', CR, '$in', 0) + bub(92, 216, 'CO₂', CR, '$in', 2.5)
    b += bub(372, 122, 'O₂', WH, '$out', 1) + bub(392, 160, 'O₂', WH, '$out', 3.5)
    for i in range(3):
        b += f'<g class="$wa" style="animation-delay:-{i}s"><path class="$t" fill="{SK}" d="M199 244q7 9 0 13q-7-4 0-13Z"/></g>'
    b += f'<rect class="$o" x="122" y="232" width="50" height="22" rx="11" fill="{SK}"/>' + text(147, 249, 'H₂O', 14, INK)
    b += sparkle(434, 60, 1, WH, 0) + sparkle(150, 40, .8, WH, 1.3) + sparkle(446, 226, .9, GO, 2.2)
    write('science-7-u3', 'Photosynthesis and respiration',
          'Sunlight falls on a leaf that takes in carbon dioxide and water and releases oxygen, storing energy as sugar.', css, b)


# ---------------- 7-4 Ecosystems ----------------
def s74():
    css = SUNCSS + """
.$hop{animation:$hop 3s ease-in-out infinite}
@keyframes $hop{0%,62%,100%{transform:translateY(0)}72%{transform:translateY(-14px)}82%{transform:translateY(0)}}
.$tl{transform-box:view-box;transform-origin:360px 236px;animation:$tl 4s ease-in-out infinite}
@keyframes $tl{0%,100%{transform:rotate(0)}50%{transform:rotate(-8deg)}}
.$fl{stroke-dasharray:14 7;animation:$fl 1.2s linear infinite}
@keyframes $fl{to{stroke-dashoffset:-21}}
.$gs{transform-box:fill-box;transform-origin:50% 100%;animation:$gs 3.5s ease-in-out infinite}
@keyframes $gs{0%,100%{transform:skewX(-5deg)}50%{transform:skewX(5deg)}}
.$ear{transform-box:fill-box;transform-origin:50% 100%;animation:$ear 4s ease-in-out infinite}
@keyframes $ear{0%,80%,100%{transform:rotate(0)}88%{transform:rotate(-12deg)}}
"""
    b = plinth(BA, top=JA)
    b += sun(70, 58, 26)
    # grass tufts
    b += '<g class="$gs">'
    for x in (60, 92, 124):
        b += f'<path class="$o" fill="{JA}" d="M{x - 14} 250C{x - 14} 230 {x - 20} 212 {x - 22} 200C{x - 8} 212 {x - 4} 222 {x} 230C{x + 2} 214 {x + 6} 200 {x + 14} 190C{x + 12} 212 {x + 16} 232 {x + 16} 250Z"/>'
    b += '</g>'
    # mushroom (decomposer)
    b += f'<path class="$o" fill="{CR}" d="M424 252V228H440V252Z"/><path class="$o" fill="{VE}" d="M410 230C410 208 454 208 454 230Z"/>'
    b += f'<circle cx="424" cy="220" r="3" fill="{WH}"/><circle cx="440" cy="223" r="2.5" fill="{WH}"/>'
    # rabbit (faces right toward... no: faces left, eating grass)
    b += '<g class="$hop">'
    b += f'<circle class="$o" cx="232" cy="236" r="8" fill="{WH}"/>'
    b += f'<ellipse class="$o" cx="206" cy="228" rx="30" ry="22" fill="{CR}"/>'
    b += f'<ellipse class="$o" cx="214" cy="246" rx="14" ry="6" fill="{CR}"/>'
    b += f'<g class="$ear"><ellipse class="$o" cx="176" cy="176" rx="7" ry="20" fill="{CR}" transform="rotate(-12 176 176)"/><ellipse cx="176" cy="178" rx="3" ry="13" fill="{PE}" transform="rotate(-12 176 178)"/></g>'
    b += f'<ellipse class="$o" cx="190" cy="178" rx="7" ry="20" fill="{CR}" transform="rotate(10 190 178)"/><ellipse cx="190" cy="180" rx="3" ry="13" fill="{PE}" transform="rotate(10 190 180)"/>'
    b += f'<circle class="$o" cx="180" cy="206" r="18" fill="{CR}"/>'
    b += f'<circle cx="174" cy="202" r="3" fill="{INK}"/><circle cx="163" cy="210" r="3.5" fill="{PE}" class="$t" stroke-width="1.5"/>'
    b += '</g>'
    # fox (faces left)
    b += '<g class="$tl">'
    b += f'<path class="$o" fill="{OR}" d="M356 240C396 246 432 222 420 184C414 168 398 164 392 172C404 190 396 216 352 222Z"/>'
    b += f'<path class="$o" fill="{WH}" d="M392 172C398 164 414 168 420 184C410 182 400 180 392 172Z"/>'
    b += '</g>'
    b += f'<path class="$o" fill="{OR}" d="M318 250C306 212 314 176 334 168C356 166 370 200 366 250Z"/>'
    b += f'<path class="$o" fill="{WH}" d="M318 248C312 222 316 196 326 184C336 204 338 228 336 248Z"/>'
    b += f'<path class="$n" d="M330 216V248M348 216V248" stroke="{INK}" stroke-width="3" stroke-linecap="round" opacity=".5"/>'
    b += f'<path class="$o" fill="{INK}" d="M322 250h14v-8h-14zM344 250h14v-8h-14z"/>'
    # head
    b += f'<path class="$o" fill="{INK}" d="M318 120L322 92L338 114Z"/><path class="$o" fill="{INK}" d="M338 116L350 90L356 120Z"/>'
    b += f'<path class="$o" fill="{OR}" d="M358 134C360 156 344 170 326 170C314 170 304 164 296 160L284 156Q278 152 284 148L300 128C306 110 356 110 358 134Z"/>'
    b += f'<path class="$o" fill="{WH}" d="M284 156C296 162 310 170 326 170C336 170 346 164 350 158C336 160 320 156 308 150Z"/>'
    b += f'<circle cx="282" cy="152" r="4" fill="{INK}"/><path d="M308 134q5-5 10 0" class="$n" stroke="{INK}" stroke-width="3" stroke-linecap="round"/>'
    # energy-flow arrows
    def flow(d, tip, ang):
        s = f'<path class="$n" d="{d}" stroke="{INK}" stroke-width="8" stroke-linecap="round"/>'
        s += f'<path class="$n $fl" d="{d}" stroke="{WH}" stroke-width="4" stroke-linecap="round"/>'
        x, y = tip
        s += f'<path class="$o" fill="{WH}" transform="translate({x} {y}) rotate({ang})" d="M0 0L-14 -8L-14 8Z"/>'
        return s
    b += flow('M98 84C112 116 106 150 98 176', (96, 184), 100)
    b += flow('M100 180C120 140 150 144 160 160', (162, 166), 60)
    b += flow('M206 174C222 118 262 106 284 120', (290, 124), 34)
    b += flow('M372 132C404 128 424 160 432 196', (434, 204), 76)
    b += sparkle(246, 70, 1, WH, 0) + sparkle(456, 120, .8, GO, 1.2) + sparkle(160, 104, .7, WH, 2)
    write('science-7-u4', 'Ecosystems: interactions and biodiversity',
          'A food chain: the Sun feeds the grass, a rabbit eats the grass, a fox eats the rabbit and a mushroom decomposes; arrows show energy flowing.', css, b)


# ---------------- 7-5 Earth's materials ----------------
def s75():
    css = """
.$ring{transform-box:view-box;transform-origin:176px 146px;animation:$ring 16s linear infinite}
@keyframes $ring{to{transform:rotate(360deg)}}
.$bl{transform-box:view-box;transform-origin:382px 92px;animation:$bl 5s linear infinite}
@keyframes $bl{to{transform:rotate(360deg)}}
.$mg{transform-box:fill-box;transform-origin:center;animation:$mg 3s ease-in-out infinite}
@keyframes $mg{0%,100%{transform:scale(.92)}50%{transform:scale(1.08)}}
.$lf{transform-box:fill-box;transform-origin:50% 100%;animation:$lf 4s ease-in-out infinite}
@keyframes $lf{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
"""
    b = plinth(BA, top=JA)
    cx, cy, R = 176, 146, 84
    b += f'<circle cx="{cx}" cy="{cy}" r="{R}" fill="none" stroke="{INK}" stroke-width="13" opacity=".9"/>'
    b += f'<circle cx="{cx}" cy="{cy}" r="{R}" fill="none" stroke="{CR}" stroke-width="7"/>'
    b += '<g class="$ring">'
    for k in range(9):
        a = k * 40
        b += f'<path class="$t" fill="{OR}" transform="rotate({a} {cx} {cy}) translate({cx} {cy - R})" d="M-6 -7L7 0L-6 7Z"/>'
    b += '</g>'
    # magma at centre
    b += f'<path class="$o $mg" fill="{VE}" d="M176 120C190 140 200 152 196 164C192 176 160 176 156 164C152 152 162 140 176 120Z"/>'
    b += f'<path fill="{GO}" d="M176 144C182 152 186 158 184 163C182 168 170 168 168 163C166 158 170 152 176 144Z"/>'
    # igneous (top) granite speckled
    ig = 'M146 70L160 44L196 38L214 62L204 86L162 92Z'
    b += f'<path class="$o" fill="{PE}" d="{ig}"/>'
    for x, y in [(162, 58), (178, 50), (194, 64), (172, 76), (188, 80), (200, 52), (156, 78)]:
        b += f'<circle cx="{x}" cy="{y}" r="2.6" fill="{INK}"/>'
    b += f'<path d="M168 66l6 2M182 66l5-3" stroke="{WH}" stroke-width="3" stroke-linecap="round"/>'
    # sedimentary (bottom right) layered
    sx, sy = 248, 186
    b += f'<g><path class="$o" fill="{GO}" d="M{sx - 34} {sy - 18}Q{sx} {sy - 26} {sx + 34} {sy - 18}L{sx + 38} {sy + 20}Q{sx} {sy + 28} {sx - 38} {sy + 20}Z"/>'
    b += f'<path class="$n" d="M{sx - 36} {sy - 6}Q{sx} {sy - 12} {sx + 36} {sy - 6}M{sx - 37} {sy + 7}Q{sx} {sy + 1} {sx + 37} {sy + 7}" stroke="{INK}" stroke-width="2.5"/>'
    b += f'<path d="M{sx - 34} {sy - 6}Q{sx} {sy - 12} {sx + 36} {sy - 6}L{sx + 37} {sy + 7}Q{sx} {sy + 1} {sx - 37} {sy + 7}Z" fill="{BR}" opacity=".55"/></g>'
    # metamorphic (bottom left) folded bands
    mx, my = 104, 186
    b += f'<path class="$o" fill="{SK}" d="M{mx - 36} {my - 14}C{mx - 20} {my - 30} {mx + 20} {my - 28} {mx + 36} {my - 14}L{mx + 34} {my + 16}C{mx + 16} {my + 28} {mx - 18} {my + 28} {mx - 36} {my + 16}Z"/>'
    for dy in (-8, 2, 12):
        b += f'<path class="$n" d="M{mx - 34} {my + dy}c10-10 18 8 28 0s18-8 28 0s10 6 12 4" stroke="{BL}" stroke-width="4" stroke-linecap="round"/>'
    # wind turbine
    b += f'<path class="$o" fill="{BA}" d="M318 250C330 222 360 214 390 214C420 214 446 226 456 250Z"/>'
    b += f'<path class="$o" fill="{WH}" d="M378 96H386L390 226H374Z"/>'
    b += '<g class="$bl">'
    for a in (0, 120, 240):
        b += f'<path class="$o" fill="{WH}" transform="rotate({a} 382 92)" d="M382 92C376 70 378 40 382 22C388 40 390 70 382 92Z"/>'
    b += '</g>'
    b += f'<circle class="$o" cx="382" cy="92" r="8" fill="{OR}"/>'
    # sapling
    b += f'<g class="$lf"><path class="$n" d="M424 222V200" stroke="{BR}" stroke-width="4"/><circle class="$o" cx="424" cy="194" r="13" fill="{JA}"/></g>'
    b += f'<path class="$n" d="M424 222V206" stroke="{INK}" stroke-width="3"/>'
    b += sparkle(296, 54, 1, WH, 0) + sparkle(452, 56, .8, GO, 1.3) + sparkle(50, 86, .9, WH, 2.1)
    write('science-7-u5', "Earth's materials and human impact",
          'A rock cycle wheel turning from igneous to sedimentary to metamorphic rock around magma, beside a spinning wind turbine and a young tree.', css, b)


for fn in (s71, s72, s73, s74, s75):
    fn()
