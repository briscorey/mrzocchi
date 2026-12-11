from common import *


# ---------------- 8-1 Forces and motion ----------------
def s81():
    css = """
.$tie{animation:$tie .9s linear infinite}
@keyframes $tie{to{transform:translateX(-36px)}}
.$wh{transform-box:fill-box;transform-origin:center;animation:$wh .9s linear infinite}
@keyframes $wh{to{transform:rotate(360deg)}}
.$cart{animation:$cart .45s ease-in-out infinite alternate}
@keyframes $cart{to{transform:translateY(-1.5px)}}
.$pu{animation:$pu 1.8s ease-in-out infinite}
@keyframes $pu{0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}}
.$sp{stroke-dasharray:26 60;animation:$sp .8s linear infinite}
@keyframes $sp{from{stroke-dashoffset:0}to{stroke-dashoffset:86}}
"""
    b = shadow(240, 270, 200, 14)
    b += f'<path class="$o" fill="{CR}" d="M40 240H440Q452 240 452 252V256Q452 268 440 268H40Q28 268 28 256V252Q28 240 40 240Z"/>'
    b += '<clipPath id="$cp"><rect x="34" y="236" width="412" height="30"/></clipPath>'
    b += '<g clip-path="url(#$cp)"><g class="$tie">'
    b += ''.join(f'<rect x="{x}" y="244" width="14" height="18" rx="3" fill="{PE}"/>' for x in range(30, 490, 36))
    b += '</g></g>'
    b += f'<path class="$n" d="M30 240H450" stroke="{INK}" stroke-width="5" stroke-linecap="round"/>'
    # speed lines
    for y, d in [(146, 0), (166, .3)]:
        b += f'<path class="$n $sp" d="M160 {y}H60" stroke="{WH}" stroke-width="5" stroke-linecap="round" style="animation-delay:-{d}s"/>'
    # cart
    b += '<g class="$cart">'
    b += f'<rect class="$o" x="176" y="136" width="58" height="44" rx="6" fill="{GO}"/>'
    b += f'<path class="$o" fill="none" d="M176 158H234M205 136V180"/>'
    b += f'<path class="$o" fill="{OR}" d="M172 176H310Q318 176 316 184L312 206Q311 212 304 212H180Q173 212 172 206L168 184Q166 176 172 176Z"/>'
    b += f'<path class="$n" d="M182 190H302" stroke="{GO}" stroke-width="4" stroke-linecap="round"/>'
    b += '</g>'
    for x in (204, 284):
        b += (f'<g class="$wh"><circle class="$o" cx="{x}" cy="222" r="17" fill="{BL}"/>'
              f'<path d="M{x - 11} 222H{x + 11}M{x} 211V233" stroke="{CR}" stroke-width="3" stroke-linecap="round"/></g>'
              f'<circle class="$t" cx="{x}" cy="222" r="5" fill="{GO}"/>')
    # force arrows: applied (big, right) vs friction (small, left) -> unbalanced
    b += '<g class="$pu">' + arrow(64, 194, 164, 194, JA, 16, 26) + '</g>'
    # friction at the wheels, pointing left (opposes motion)
    b += arrow(186, 232, 142, 232, VE, 10, 18)
    # vertical forces balanced
    b += arrow(250, 194, 250, 112, SK, 10, 18) + arrow(250, 194, 250, 276, SK, 10, 18)
    b += f'<circle class="$t" cx="250" cy="194" r="5.5" fill="{WH}"/>'
    b += sparkle(410, 70, 1, WH, 0) + sparkle(260, 62, .8, GO, 1.3) + sparkle(420, 196, .8, WH, 2.2)
    write('science-8-u1', 'Forces and motion',
          'A cart rolling along a track: a large push outweighs a small friction force so it speeds up, while weight and the support force balance.', css, b)


# ---------------- 8-2 Energy ----------------
def s82():
    css = """
.$pd{transform-box:view-box;transform-origin:168px 52px;animation:$pd 3s ease-in-out infinite}
@keyframes $pd{0%,100%{transform:rotate(30deg)}50%{transform:rotate(-30deg)}}
.$pe{transform-box:fill-box;transform-origin:50% 100%;animation:$pe 3s ease-in-out infinite}
@keyframes $pe{0%,50%,100%{transform:scaleY(1)}25%,75%{transform:scaleY(.06)}}
.$ke{transform-box:fill-box;transform-origin:50% 100%;animation:$ke 3s ease-in-out infinite}
@keyframes $ke{0%,50%,100%{transform:scaleY(.06)}25%,75%{transform:scaleY(1)}}
"""
    b = plinth(CR, top=PE)
    # frame
    b += tube('M64 250V52H272V250', BR, 7)
    b += f'<rect class="$o" x="46" y="240" width="244" height="14" rx="6" fill="{BR}"/>'
    # ghost extremes (arm 150, +-30deg)
    for s in (-1, 1):
        x = 168 + s * 75
        y = 52 + 130
        b += f'<circle cx="{x}" cy="{y}" r="20" fill="none" stroke="{WH}" stroke-width="3" stroke-dasharray="6 6" opacity=".85"/>'
    b += f'<path class="$n" d="M93 182A150 150 0 0 0 243 182" stroke="{WH}" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>'
    # pendulum
    b += '<g class="$pd">' + tube('M168 52V184', CR, 3) + f'<circle class="$o" cx="168" cy="202" r="21" fill="{GO}"/>'
    b += f'<circle cx="161" cy="195" r="6" fill="{WH}" opacity=".8"/></g>'
    b += f'<circle class="$o" cx="168" cy="52" r="7" fill="{CR}"/>'
    # energy bars
    for x, cls, col, lab in [(316, '$pe', VE, 'PE'), (362, '$ke', JA, 'KE'), (408, '', GO, 'E')]:
        b += f'<rect class="$o" x="{x}" y="70" width="34" height="160" rx="8" fill="{CR}"/>'
        b += f'<rect class="{cls}" x="{x + 5}" y="{90 if lab == "E" else 90}" width="24" height="135" rx="5" fill="{col}"/>'
        b += text(x + 17, 254, lab, 18)
    b += f'<path class="$n" d="M311 90H447" stroke="{INK}" stroke-width="2" stroke-dasharray="5 5" opacity=".5"/>'
    b += sparkle(320, 36, 1, WH, 0) + sparkle(30, 120, .8, GO, 1.2) + sparkle(458, 160, .8, WH, 2)
    write('science-8-u2', 'Energy',
          'A swinging pendulum beside energy bars: potential energy turns into kinetic energy and back while the total stays the same.', css, b)


# ---------------- 8-3 Fields ----------------
def s83():
    css = """
.$fl{stroke-dasharray:5 8;animation:$fl 1.6s linear infinite}
@keyframes $fl{to{stroke-dashoffset:-32}}
.$nd{transform-box:view-box;transform-origin:56px 148px;animation:$nd 3s ease-in-out infinite}
@keyframes $nd{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}
.$zap{animation:$zap 2.2s steps(1) infinite}
@keyframes $zap{0%,100%{opacity:0}10%,22%{opacity:1}26%{opacity:0}32%,40%{opacity:1}44%{opacity:0}}
.$zp2{animation:$zap 2.2s steps(1) infinite;animation-delay:-.15s}
.$gl{transform-box:fill-box;transform-origin:center;animation:$gl 2.2s ease-in-out infinite}
@keyframes $gl{0%,100%{transform:scale(1)}20%{transform:scale(1.06)}}
"""
    b = plinth(CR, top=PE)
    mx1, mx2, my = 122, 282, 148
    # field lines N (left) -> S (right) outside magnet, top and bottom
    paths = []
    for h in (46, 84, 122):
        paths.append(f'M{mx1} {my - 6}C{mx1 - h * .75} {my - h * 1.05} {mx2 + h * .75} {my - h * 1.05} {mx2} {my - 6}')
        if h < 122:
            paths.append(f'M{mx1} {my + 6}C{mx1 - h * .75} {my + h * .85} {mx2 + h * .75} {my + h * .85} {mx2} {my + 6}')
    paths.append(f'M{mx1} {my}H88')
    paths.append(f'M318 {my}H{mx2}')
    for p in paths:
        b += f'<path class="$n" d="{p}" stroke="{INK}" stroke-width="2" opacity=".35"/>'
        b += f'<path class="$n $fl" d="{p}" stroke="{WH}" stroke-width="3.5" stroke-linecap="round"/>'
    b += f'<path class="$t" fill="{WH}" d="M196 {my - 107}l12 6-12 6Z"/>'
    # magnet
    b += f'<rect class="$o" x="{mx1}" y="{my - 22}" width="80" height="44" rx="8" fill="{VE}"/>'
    b += f'<rect class="$o" x="202" y="{my - 22}" width="80" height="44" rx="8" fill="{BL}"/>'
    b += f'<path class="$n" d="M134 {my - 12}H190" stroke="{WH}" stroke-width="4" stroke-linecap="round" opacity=".55"/>'
    b += text(162, my + 10, 'N', 28, WH) + text(242, my + 10, 'S', 28, WH)
    # compass left of N: field points away from N (left)
    b += f'<circle class="$o" cx="56" cy="148" r="26" fill="{CR}"/><circle cx="56" cy="148" r="20" fill="none" stroke="{INK}" stroke-width="1.5" opacity=".4"/>'
    b += (f'<g class="$nd"><path class="$t" fill="{VE}" d="M56 142L32 148L56 154Z"/>'
          f'<path class="$t" fill="{WH}" d="M56 142L80 148L56 154Z"/></g><circle cx="56" cy="148" r="3.5" fill="{INK}"/>')
    # charged spheres + spark
    for x, c, sg in [(350, VE, '+'), (438, SK, '−')]:
        b += tube(f'M{x} 132V246', BR, 5)
        b += f'<rect class="$o" x="{x - 18}" y="240" width="36" height="10" rx="4" fill="{BR}"/>'
        b += f'<g class="$gl"><circle class="$o" cx="{x}" cy="112" r="24" fill="{c}"/>'
        b += f'<circle cx="{x - 8}" cy="104" r="6" fill="{WH}" opacity=".7"/>' + text(x, 122, sg, 28, WH) + '</g>'
    bolt = 'M375 106L388 116L380 118L400 128L392 112L401 112L413 104'
    b += f'<g class="$zap"><path class="$n" d="{bolt}" stroke="{INK}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/><path class="$n" d="{bolt}" stroke="{GO}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/></g>'
    b += f'<g class="$zp2"><path class="$n" d="M378 90l-6-8M410 90l6-8M394 140v8" stroke="{WH}" stroke-width="3.5" stroke-linecap="round"/></g>'
    b += sparkle(302, 50, .9, GO, 0) + sparkle(30, 70, .9, WH, 1.2) + sparkle(456, 180, .8, WH, 2)
    write('science-8-u3', 'Fields: electricity, magnetism and gravity',
          'A bar magnet with field lines flowing from north to south and a compass, beside two oppositely charged spheres sparking.', css, b)


# ---------------- 8-4 Waves ----------------
def wave(y, amp, per, x0, x1, bottom):
    d = f'M{x0} {y}'
    x = x0
    while x < x1:
        d += f'q{per / 4} {-amp * 2} {per / 2} 0t{per / 2} 0'
        x += per
    d += f'V{bottom}H{x0}Z'
    return d


def s84():
    css = """
.$w1{animation:$w1 3s linear infinite}
@keyframes $w1{to{transform:translateX(-90px)}}
.$w2{animation:$w2 4.5s linear infinite}
@keyframes $w2{to{transform:translateX(-90px)}}
.$boat{transform-box:fill-box;transform-origin:50% 80%;animation:$boat 3s ease-in-out infinite}
@keyframes $boat{0%,100%{transform:translate(0,-6px) rotate(-5deg)}50%{transform:translate(0,7px) rotate(5deg)}}
.$bm{transform-box:view-box;transform-origin:396px 98px;animation:$bm 4s ease-in-out infinite}
@keyframes $bm{0%,100%{transform:rotate(-8deg);opacity:.75}50%{transform:rotate(8deg);opacity:1}}
.$sig{transform-box:fill-box;transform-origin:0 50%;animation:$sig 2.4s ease-out infinite;opacity:0}
@keyframes $sig{0%{transform:scale(.4);opacity:0}30%{opacity:1}100%{transform:scale(1.2);opacity:0}}
.$dg{stroke-dasharray:12 6;animation:$dg 2s linear infinite}
@keyframes $dg{to{stroke-dashoffset:-36}}
"""
    b = shadow(240, 274, 200, 12)
    b += '<clipPath id="$sea"><path d="M34 120H446V244Q446 268 422 268H58Q34 268 34 244Z"/></clipPath>'
    b += '<g clip-path="url(#$sea)">'
    b += f'<g class="$w2"><path class="$o" fill="{BL}" d="{wave(184, 7, 90, 24, 560, 280)}"/></g>'
    b += '</g>'
    # boat (between layers)
    b += (f'<g class="$boat"><path class="$o" fill="{CR}" d="M190 112V186"/>'
          f'<path class="$o" fill="{GO}" d="M194 114L236 176H194Z"/><path class="$o" fill="{WH}" d="M186 124L156 176H186Z"/>'
          f'<path class="$o" fill="{VE}" d="M144 182H246L232 208Q230 212 224 212H160Q154 212 152 208Z"/>'
          f'<path class="$n" d="M154 194H236" stroke="{WH}" stroke-width="4"/>'
          f'<path class="$t" fill="{VE}" d="M190 112L206 116L190 121Z"/></g>')
    b += '<g clip-path="url(#$sea)">'
    b += f'<g class="$w1"><path class="$o" fill="{SK}" d="{wave(204, 10, 90, 24, 560, 280)}"/>'
    b += f'<path class="$n" d="{wave(224, 4, 90, 40, 560, 224).split("V")[0]}" stroke="{WH}" stroke-width="3" stroke-linecap="round" stroke-dasharray="18 26" opacity=".7"/></g>'
    b += '</g>'
    b += f'<path class="$n" d="M34 214V244Q34 268 58 268H422Q446 268 446 244V214" stroke="{INK}" stroke-width="3" stroke-linejoin="round"/>'
    # lighthouse
    b += f'<path class="$o" fill="{BR}" d="M360 236C362 210 380 198 400 198C420 198 438 210 440 236Z"/>'
    b += f'<g class="$bm"><path d="M396 98L300 70V126Z" fill="{GO}" opacity=".55"/></g>'
    b += f'<path class="$o" fill="{WH}" d="M382 116H410L418 206H374Z"/>'
    b += f'<path fill="{VE}" d="M380.5 136H411.5L413.3 156H378.7Z M377.9 176H414.1L415.9 196H376.1Z"/>'
    b += f'<path class="$o" fill="none" d="M382 116H410L418 206H374Z"/>'
    b += f'<rect class="$o" x="380" y="88" width="32" height="28" rx="4" fill="{GO}"/>'
    b += f'<path class="$o" fill="{VE}" d="M376 90L396 70L416 90Z"/><path class="$o" d="M396 70V56" fill="none"/>'
    for i in range(3):
        b += f'<g class="$sig" style="animation-delay:-{i * .8}s"><path class="$n" d="M402 {48 - i * 0}a12 12 0 0 1 0 16" transform="translate({i * 0} 0)" stroke="{WH}" stroke-width="4" stroke-linecap="round"/></g>'
    # digital signal ribbon
    bits = [1, 0, 1, 1, 0, 1]
    sq, labs = 'M44 70H54', ''
    for i, bt in enumerate(bits):
        x = 54 + i * 22
        sq += f'V{46 if bt else 70}H{x + 22}'
        labs += text(x + 11, 98, str(bt), 18, WH)
    sq += 'V70H198'
    b += f'<path class="$n" d="{sq}" stroke="{INK}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>'
    b += f'<path class="$n $dg" d="{sq}" stroke="{GO}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>' + labs
    # gull
    b += f'<path class="$n" d="M262 70q8-8 16 0q8-8 16 0" stroke="{INK}" stroke-width="3.5" stroke-linecap="round"/>'
    b += sparkle(236, 40, .9, WH, 0) + sparkle(456, 60, .8, GO, 1.3) + sparkle(32, 150, .8, WH, 2.1)
    write('science-8-u4', 'Waves and information',
          'Waves roll across the sea while a boat only bobs up and down, showing waves carry energy not matter; a lighthouse sends light and signals.', css, b)


# ---------------- 8-5 Earth in space ----------------
def moon_phase(cx, cy, r, k):
    """k: illuminated fraction 0..1, waxing (lit on right)."""
    s = f'<circle class="$t" cx="{cx}" cy="{cy}" r="{r}" fill="{BL}"/>'
    if k <= 0:
        return s
    if k >= 1:
        return f'<circle class="$t" cx="{cx}" cy="{cy}" r="{r}" fill="{CR}"/>'
    rx = abs(1 - 2 * k) * r
    sweep = 0 if k < .5 else 1
    d = f'M{cx} {cy - r}A{r} {r} 0 0 1 {cx} {cy + r}A{f(rx)} {r} 0 0 {sweep} {cx} {cy - r}Z'
    s += f'<path d="{d}" fill="{CR}"/><circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{INK}" stroke-width="2"/>'
    return s


def s85():
    css = SUNCSS + """
.$orb{transform-box:view-box;transform-origin:300px 126px;animation:$orb 10s linear infinite}
@keyframes $orb{to{transform:rotate(-360deg)}}
.$cnt{transform-box:fill-box;transform-origin:center;animation:$cnt 10s linear infinite}
@keyframes $cnt{to{transform:rotate(360deg)}}
.$spinE{animation:$spinE 6s linear infinite}
@keyframes $spinE{from{transform:translateX(-80px)}to{transform:translateX(0)}}
"""
    b = plinth(BL, top=SK)
    for x, y in [(70, 252), (160, 262), (420, 256)]:
        b += f'<circle cx="{x}" cy="{y}" r="2" fill="{WH}"/>'
    # Sun
    b += sun(76, 118, 44, 12)
    # orbit
    b += f'<circle cx="300" cy="126" r="88" fill="none" stroke="{WH}" stroke-width="3" stroke-dasharray="4 10" stroke-linecap="round"/>'
    # Earth
    b += '<clipPath id="$ec"><circle cx="300" cy="126" r="36"/></clipPath>'
    b += f'<circle cx="300" cy="126" r="36" fill="{SK}"/>'
    b += '<g clip-path="url(#$ec)"><g class="$spinE">'
    for ox in (0, 80):
        b += f'<path fill="{JA}" d="M{262 + ox} 104c10-8 26-4 28 6s-8 16-4 26-10 18-20 10-14-30-4-42Z"/>'
        b += f'<path fill="{JA}" d="M{300 + ox} 132c8-4 18 0 18 8s-6 14-14 12-10-16-4-20Z"/>'
        b += f'<path fill="{BA}" d="M{306 + ox} 96c6-4 14-2 14 4s-8 8-12 6-6-6-2-10Z"/>'
    b += '</g>'
    b += f'<path d="M300 86A40 40 0 0 1 300 166Z" fill="{INK}" opacity=".35"/>'  # night side (away from Sun)
    b += '</g>'
    b += f'<circle class="$o" cx="300" cy="126" r="36" fill="none"/>'
    b += f'<path class="$n" d="M278 108a26 26 0 0 1 12-10" stroke="{WH}" stroke-width="4" stroke-linecap="round" opacity=".8"/>'
    # Moon: orbit CCW (seen from above north pole), lit side always faces the Sun (left)
    b += '<g class="$orb"><g class="$cnt">'
    b += f'<circle class="$o" cx="388" cy="126" r="14" fill="{BL}"/>'
    b += f'<path d="M388 112A14 14 0 0 0 388 140Z" fill="{CR}"/><circle class="$o" cx="388" cy="126" r="14" fill="none"/>'
    b += '</g></g>'
    # direction arrow on orbit (CCW: top moves left)
    b += f'<path class="$t" fill="{WH}" d="M300 34L312 28V40Z"/>'
    # phases row on plinth
    for i, k in enumerate([0, .25, .5, .75, 1, .75, .5, .25]):
        x = 142 + i * 28
        if i > 4:  # waning: mirror (lit on left)
            b += f'<g transform="translate({2 * x} 0) scale(-1 1)">' + moon_phase(x, 256, 11, k) + '</g>'
        else:
            b += moon_phase(x, 256, 11, k)
    b += sparkle(190, 40, .9, WH, 0) + sparkle(440, 50, .8, GO, 1.3) + sparkle(430, 196, .8, WH, 2.1) + sparkle(170, 196, .6, WH, .7)
    write('science-8-u5', 'Earth in space',
          'The Sun lights the Earth while the Moon orbits it anticlockwise with its sunlit half always facing the Sun; a row of Moon phases below.', css, b)


# ---------------- 8-6 Heredity ----------------
def s86():
    css = """
.$r{transform-box:view-box;transform-origin:128px 0;animation:$r 2s ease-in-out infinite alternate}
@keyframes $r{from{transform:scaleX(1)}to{transform:scaleX(-1)}}
.$ba{animation:$ba 2s ease-in-out infinite alternate}
@keyframes $ba{from{transform:translateX(44px)}to{transform:translateX(-44px)}}
.$bb{animation:$bb 2s ease-in-out infinite alternate}
@keyframes $bb{from{transform:translateX(-44px)}to{transform:translateX(44px)}}
.$ch{transform-box:fill-box;transform-origin:50% 100%;animation:$ch 5s ease-in-out infinite}
@keyframes $ch{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
.$hl{animation:$hl 6s ease-in-out infinite;opacity:0}
@keyframes $hl{0%,100%{opacity:0}10%,20%{opacity:.9}30%{opacity:0}}
"""
    b = plinth(CR, top=PE)
    cx, A = 128, 44
    pairs = [(GO, VE), (JA, SK), (VE, GO), (SK, JA)]
    n = 10
    for i in range(n):
        y = 40 + i * 20
        d = f'-{i * .4:.1f}s'
        c1, c2 = pairs[i % 4]
        b += (f'<g class="$r" style="animation-delay:{d}">'
              f'<path d="M{cx - A} {y}H{cx + A}" stroke="{INK}" stroke-width="9" stroke-linecap="round"/>'
              f'<path d="M{cx - A} {y}H{cx}" stroke="{c1}" stroke-width="4.5"/><path d="M{cx} {y}H{cx + A}" stroke="{c2}" stroke-width="4.5"/></g>')
    for i in range(n):
        y = 40 + i * 20
        d = f'-{i * .4:.1f}s'
        b += f'<g class="$ba" style="animation-delay:{d}"><circle class="$t" cx="{cx}" cy="{y}" r="7.5" fill="{BL}"/></g>'
        b += f'<g class="$bb" style="animation-delay:{d}"><circle class="$t" cx="{cx}" cy="{y}" r="7.5" fill="{OR}"/></g>'
    # chromosomes
    def chromo(x, col, band):
        s = f'<g class="$ch">'
        for a in (-16, 16):
            s += f'<g transform="rotate({a} {x} 160)"><rect class="$o" x="{x - 10}" y="104" width="20" height="112" rx="10" fill="{col}"/>'
            s += f'<path d="M{x - 9} 128H{x + 9}M{x - 9} 190H{x + 9}" stroke="{band}" stroke-width="5"/></g>'
        s += f'<circle class="$o" cx="{x}" cy="160" r="7" fill="{CR}"/></g>'
        return s
    b += chromo(236, PE, VE) + chromo(282, SK, BL)
    # punnett square
    px, py, c = 344, 100, 50
    b += text(px + c * .5, py - 12, 'B', 22, WH, extra=f'stroke="{INK}" stroke-width="4" paint-order="stroke"')
    b += text(px + c * 1.5, py - 12, 'b', 22, WH, extra=f'stroke="{INK}" stroke-width="4" paint-order="stroke"')
    b += text(px - 14, py + c * .5 + 8, 'B', 22, WH, extra=f'stroke="{INK}" stroke-width="4" paint-order="stroke"')
    b += text(px - 14, py + c * 1.5 + 8, 'b', 22, WH, extra=f'stroke="{INK}" stroke-width="4" paint-order="stroke"')
    cells = [('BB', GO), ('Bb', GO), ('Bb', GO), ('bb', CR)]
    for k, (lab, col) in enumerate(cells):
        x = px + (k % 2) * c
        y = py + (k // 2) * c
        b += f'<rect class="$o" x="{x}" y="{y}" width="{c}" height="{c}" rx="6" fill="{col}"/>'
        b += f'<rect x="{x + 4}" y="{y + 4}" width="{c - 8}" height="{c - 8}" rx="5" fill="{WH}" class="$hl" style="animation-delay:-{6 - k * 1.5}s"/>'
        b += text(x + c / 2, y + c / 2 + 7, lab, 20)
    b += sparkle(196, 54, .9, WH, 0) + sparkle(446, 70, .8, GO, 1.3) + sparkle(452, 226, .8, WH, 2.1)
    write('science-8-u6', 'Heredity and genetics',
          'A DNA double helix twisting, a pair of chromosomes, and a Punnett square showing how alleles combine.', css, b)


# ---------------- 8-7 Evolution ----------------
def finch(x, y, body, beak, d):
    s = f'<g class="$bob" style="animation-delay:-{d}s">'
    s += f'<path class="$o" fill="{BR}" d="M{x + 18} {y - 4}L{x + 40} {y - 14}L{x + 36} {y + 4}Z"/>'
    s += f'<ellipse class="$o" cx="{x + 6}" cy="{y}" rx="24" ry="17" fill="{body}"/>'
    s += f'<path class="$n" d="M{x + 4} {y - 4}q10 10 22 4" stroke="{INK}" stroke-width="2.5" stroke-linecap="round" opacity=".5"/>'
    s += f'<circle class="$o" cx="{x - 14}" cy="{y - 16}" r="13" fill="{body}"/>'
    s += f'<circle cx="{x - 17}" cy="{y - 19}" r="2.8" fill="{INK}"/>'
    hx, hy = x - 25, y - 15
    if beak == 'thick':
        s += f'<path class="$o" fill="{GO}" d="M{hx + 2} {hy - 9}Q{hx - 16} {hy - 6} {hx - 16} {hy + 2}Q{hx - 10} {hy + 9} {hx + 2} {hy + 8}Z"/>'
    elif beak == 'thin':
        s += f'<path class="$o" fill="{GO}" d="M{hx + 1} {hy - 4}L{hx - 26} {hy + 3}L{hx + 1} {hy + 4}Z"/>'
    else:
        s += f'<path class="$o" fill="{GO}" d="M{hx + 1} {hy - 5}Q{hx - 18} {hy - 6} {hx - 20} {hy + 10}Q{hx - 10} {hy + 2} {hx + 1} {hy + 5}Z"/>'
    s += f'<path class="$n" d="M{x} {y + 16}v10m10-10v10" stroke="{INK}" stroke-width="3" stroke-linecap="round"/>'
    return s + '</g>'


def s87():
    css = """
.$fp{transform-box:fill-box;transform-origin:center;animation:$fp 2.2s ease-in-out infinite}
@keyframes $fp{0%,70%,100%{transform:scaleX(1)}80%{transform:scaleX(.55)}90%{transform:scaleX(1)}}
.$bob{animation:$bob 2.6s ease-in-out infinite}
@keyframes $bob{0%,60%,100%{transform:translateY(0)}70%{transform:translateY(-6px)}80%{transform:translateY(0)}}
.$bd{transform-box:fill-box;transform-origin:70% 90%;animation:$bd 3s ease-in-out infinite}
@keyframes $bd{0%,55%,100%{transform:rotate(0)}65%,80%{transform:rotate(-14deg)}}
"""
    b = plinth(BA, top=JA)
    # sooty tree trunk
    b += f'<path class="$o" fill="#4A3A2C" d="M70 254C80 220 82 120 76 30H146C140 120 142 220 154 254Z"/>'
    b += f'<path class="$o" fill="#4A3A2C" d="M142 128C170 116 200 112 236 112L236 124C204 126 176 132 144 146Z"/>'
    for d in ('M92 60q6 20 0 40', 'M126 80q-6 24 2 48', 'M98 150q6 22-2 46', 'M130 190q-4 20 2 40', 'M110 110v18'):
        b += f'<path class="$n" d="{d}" stroke="#2A1A0D" stroke-width="3" stroke-linecap="round" opacity=".7"/>'
    # moths
    def moth(x, y, wing, spot):
        s = f'<g transform="translate({x} {y})"><path class="$n" d="M-2 -10q-6-10-12-10M2 -10q6-10 12-10" stroke="{INK if wing == CR else spot}" stroke-width="2" stroke-linecap="round"/><g class="$fp">'
        s += f'<path class="$t" fill="{wing}" d="M-1 -8C-12 -12 -30 -4 -30 8C-22 16 -10 16 -1 12Z"/><path class="$t" fill="{wing}" d="M1 -8C12 -12 30 -4 30 8C22 16 10 16 1 12Z"/>'
        for sx, sy in [(-20, 2), (-12, -3), (-8, 8), (-24, 8), (-15, 10), (20, 2), (12, -3), (8, 8), (24, 8), (15, 10), (-5, 0), (5, 0)]:
            s += f'<circle cx="{sx}" cy="{sy}" r="1.4" fill="{spot}"/>'
        s += f'</g><ellipse rx="3.5" ry="11" fill="{INK}" cy="2"/></g>'
        return s
    b += moth(108, 88, CR, INK)
    b += moth(112, 198, '#3C2E22', '#6b5a48')
    # bird on branch eyeing the pale moth
    b += '<g class="$bd">'
    b += f'<path class="$o" fill="{BR}" d="M232 96L262 104L248 114Z"/>'
    b += f'<ellipse class="$o" cx="214" cy="94" rx="22" ry="16" fill="{PE}"/>'
    b += f'<circle class="$o" cx="194" cy="80" r="12" fill="{PE}"/><circle cx="190" cy="77" r="2.6" fill="{INK}"/>'
    b += f'<path class="$o" fill="{GO}" d="M183 76L170 81L183 85Z"/>'
    b += f'<path class="$n" d="M208 92q10 8 20 2" stroke="{INK}" stroke-width="2.5" stroke-linecap="round" opacity=".5"/></g>'
    b += f'<path class="$n" d="M210 110v6m8-6v6" stroke="{INK}" stroke-width="3" stroke-linecap="round"/>'
    # finches with different beaks + their food
    b += finch(300, 206, GO, 'thick', 0) + finch(368, 206, PE, 'thin', .9) + finch(436, 206, BA, 'curved', 1.8)
    for sx in (262, 270, 266):
        b += f'<ellipse class="$t" cx="{sx}" cy="{238 + (sx % 3)}" rx="4" ry="3" fill="{BR}"/>'
    b += f'<path class="$t" fill="{VE}" d="M330 238c4-6 12-6 14 0z"/>'
    # ammonite fossil
    b += f'<circle class="$o" cx="196" cy="252" r="14" fill="{CR}"/>'
    b += f'<path class="$n" d="M196 252m-2 0a2 2 0 1 1 4 1a5 5 0 1 1-9-2a8 8 0 1 1 15 4a11 11 0 1 1-19-6" stroke="{BR}" stroke-width="2.5" stroke-linecap="round"/>'
    b += sparkle(36, 120, .9, WH, 0) + sparkle(300, 60, 1, GO, 1.2) + sparkle(454, 110, .8, WH, 2)
    write('science-8-u7', 'Evolution and natural selection',
          'A pale moth stands out on soot-dark bark while a dark moth hides from a hungry bird; finches with different beaks suit different foods; a fossil ammonite.', css, b)


for fn in (s81, s82, s83, s84, s85, s86, s87):
    fn()
