from common import *
import random

# ---------------- 6-1 Cells and body systems ----------------
def s61():
    css = """
.$cell{transform-box:fill-box;transform-origin:center;animation:$wob 6s ease-in-out infinite}
@keyframes $wob{0%,100%{transform:scale(1,1)}50%{transform:scale(1.025,.975)}}
.$d1{transform-box:fill-box;transform-origin:center;animation:$d1 7s ease-in-out infinite}
@keyframes $d1{0%,100%{transform:translate(0,0) rotate(0)}50%{transform:translate(-8px,6px) rotate(-14deg)}}
.$d2{transform-box:fill-box;transform-origin:center;animation:$d2 6s ease-in-out infinite}
@keyframes $d2{0%,100%{transform:translate(0,0) rotate(0)}50%{transform:translate(7px,-6px) rotate(12deg)}}
.$d3{animation:$d3 8s ease-in-out infinite}
@keyframes $d3{0%,100%{transform:translate(0,0)}50%{transform:translate(4px,4px)}}
.$beat{transform-box:fill-box;transform-origin:50% 60%;animation:$beat 1.5s ease-in-out infinite}
@keyframes $beat{0%,40%,100%{transform:scale(1)}10%{transform:scale(1.09)}20%{transform:scale(.98)}28%{transform:scale(1.05)}}
.$ecg{stroke-dasharray:60 190;animation:$ecg 2.2s linear infinite}
@keyframes $ecg{from{stroke-dashoffset:250}to{stroke-dashoffset:0}}
"""
    b = plinth(CR, top=PE)
    # cell
    cell = 'M68 148C64 92 116 58 168 62C226 66 266 98 262 150C258 206 216 234 164 232C110 230 72 202 68 148Z'
    b += f'<g class="$cell"><path class="$o" fill="{PE}" d="{cell}"/>'
    b += f'<path d="M96 120C104 94 130 80 156 78" class="$n" stroke="{WH}" stroke-width="5" stroke-linecap="round" opacity=".7"/>'
    # ER squiggles
    b += f'<path class="$n" d="M118 196c8-10 16 6 24-4s16 6 24-4" stroke="{VE}" stroke-width="3" stroke-linecap="round" opacity=".6"/>'
    # ribosome dots
    random.seed(3)
    for x, y in [(100, 150), (112, 170), (190, 92), (230, 150), (140, 92), (240, 120), (150, 206), (92, 176), (205, 160)]:
        b += f'<circle cx="{x}" cy="{y}" r="2.6" fill="{INK}"/>'
    # golgi
    b += '<g class="$d3">'
    for i, w in enumerate([8, 8, 8]):
        d = f'M{96 + i * 2} {108 + i * 9}q16 -12 34 0'
        b += tube(d, BA, 5)
    b += '</g>'
    # vacuole
    b += f'<g class="$d3"><ellipse class="$o" cx="196" cy="204" rx="17" ry="13" fill="{CR}"/></g>'
    # nucleus
    b += (f'<circle class="$o" cx="158" cy="146" r="33" fill="{SK}"/>'
          f'<circle cx="166" cy="140" r="11" fill="{BL}" class="$t"/>'
          f'<path class="$n" d="M136 132a24 24 0 0 1 14-14" stroke="{WH}" stroke-width="4" stroke-linecap="round"/>')
    # mitochondria
    def mito(x, y, rot, cls):
        return (f'<g transform="translate({x} {y}) rotate({rot})"><g class="{cls}">'
                f'<ellipse class="$o" rx="22" ry="11" fill="{OR}"/>'
                f'<path class="$n" d="M-14 0l5-6 5 11 5-11 5 11 5-11 4 6" stroke="{GO}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>'
                f'</g></g>')
    b += mito(214, 110, 25, '$d1') + mito(116, 206, -20, '$d2') + mito(234, 150, 80, '$d2')
    b += '</g>'
    # heart vessels
    b += '<g transform="translate(0 -12)">'
    b += tube('M350 104L346 62', SK, 10)
    b += tube('M368 102C366 56 404 50 408 82', VE, 11)
    b += tube('M384 70L392 52', VE, 6)
    heart = 'M362 206C326 182 300 156 302 122C304 96 330 84 352 100C358 104 362 110 364 114C368 104 382 92 398 92C420 92 432 112 428 134C424 164 398 186 362 206Z'
    b += (f'<g class="$beat"><path class="$o" fill="{VE}" d="{heart}"/>'
          f'<path class="$n" d="M316 122c0-12 8-20 18-20" stroke="{WH}" stroke-width="5" stroke-linecap="round" opacity=".8"/>'
          f'<path class="$n" d="M366 120C360 146 370 168 362 196" stroke="{INK}" stroke-width="2.5" stroke-linecap="round" opacity=".45"/></g></g>')
    # ECG
    ecg = 'M292 224H330L337 216L344 230L353 204L362 232L369 224H432'
    b += f'<path class="$n" d="{ecg}" stroke="{INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" opacity=".35"/>'
    b += f'<path class="$n $ecg" d="{ecg}" stroke="{VE}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>'
    b += sparkle(282, 60, 1, WH, 0) + sparkle(440, 160, .8, GO, 1.2) + sparkle(54, 212, .7, WH, 2)
    write('science-6-u1', 'Cells and body systems',
          'An animal cell with a nucleus and drifting mitochondria beside a beating heart and a heartbeat trace.', css, b)


# ---------------- 6-2 Thermal energy ----------------
def s62():
    css = """
.$fl{transform-box:fill-box;transform-origin:50% 100%;animation:$fl .9s ease-in-out infinite alternate}
@keyframes $fl{from{transform:scale(1,1)}to{transform:scale(.9,1.14)}}
.$j1{animation:$j1 .5s ease-in-out infinite alternate}
.$j2{animation:$j2 .6s ease-in-out infinite alternate}
.$j3{animation:$j3 .45s ease-in-out infinite alternate}
@keyframes $j1{from{transform:translate(-3px,2px)}to{transform:translate(3px,-2px)}}
@keyframes $j2{from{transform:translate(2px,3px)}to{transform:translate(-3px,-2px)}}
@keyframes $j3{from{transform:translate(0,-3px)}to{transform:translate(-2px,3px)}}
.$v{animation:$v 1.8s ease-in-out infinite alternate}
@keyframes $v{from{transform:translate(-.8px,0)}to{transform:translate(.8px,0)}}
.$g{animation:$g 3.2s ease-in infinite;opacity:0}
@keyframes $g{0%{transform:translate(0,0);opacity:0}15%{opacity:1}100%{transform:translate(var(--x),-80px);opacity:0}}
.$th{transform-box:fill-box;transform-origin:50% 100%;animation:$th 5s ease-in-out infinite}
@keyframes $th{0%,100%{transform:scaleY(.62)}50%{transform:scaleY(1)}}
.$pd{transform-box:fill-box;transform-origin:center;animation:$pd 5s ease-in-out infinite}
@keyframes $pd{0%,100%{transform:scaleX(.85)}50%{transform:scaleX(1.12)}}
.$dr{animation:$dr 2.5s ease-in infinite}
@keyframes $dr{0%{transform:translate(0,0);opacity:0}20%{opacity:1}100%{transform:translate(0,20px);opacity:0}}
"""
    b = plinth(CR, top=PE)
    # ice cube + puddle
    b += f'<ellipse class="$o $pd" cx="104" cy="244" rx="44" ry="8" fill="{SK}"/>'
    b += (f'<path class="$o" fill="{CR}" d="M74 188L90 174H142L126 188Z"/>'
          f'<path class="$o" fill="{SK}" d="M126 188L142 174V226L126 240Z"/>'
          f'<rect class="$o" x="74" y="188" width="52" height="52" rx="5" fill="{WH}"/>')
    b += '<g class="$v">'
    for i in range(3):
        for j in range(3):
            b += f'<circle cx="{86 + i * 14}" cy="{200 + j * 14}" r="5" fill="{SK}" class="$t"/>'
    b += '</g>'
    b += f'<path class="$dr" fill="{SK}" stroke="{INK}" stroke-width="2" d="M130 236q4 6 0 9q-4-3 0-9Z"/>'
    # tripod
    b += tube('M196 180L184 252M304 180L316 252', '#8a8a8a', 4)
    b += tube('M184 180H316', '#c9c9c9', 4)
    # burner
    b += (f'<rect class="$o" x="226" y="240" width="48" height="12" rx="4" fill="{BL}"/>'
          f'<rect class="$o" x="242" y="204" width="16" height="38" rx="3" fill="{SK}"/>')
    b += (f'<g class="$fl"><path class="$o" fill="{OR}" d="M250 204C236 198 238 186 250 168C262 186 264 198 250 204Z"/>'
          f'<path fill="{GO}" d="M250 200C243 196 244 188 250 180C256 188 257 196 250 200Z"/></g>')
    # beaker
    b += f'<path class="$o" fill="{WH}" fill-opacity=".55" d="M204 88H296V166Q296 176 286 176H214Q204 176 204 166Z"/>'
    b += f'<path fill="{SK}" d="M206.5 120H293.5V166Q293.5 173.5 286 173.5H214Q206.5 173.5 206.5 166Z"/>'
    b += f'<path class="$n" d="M206 120H294" stroke="{INK}" stroke-width="2" opacity=".5"/>'
    b += f'<path class="$n" d="M198 88H302" stroke="{INK}" stroke-width="3" stroke-linecap="round"/>'
    b += f'<path class="$n" d="M214 100V156" stroke="{WH}" stroke-width="4" stroke-linecap="round" opacity=".9"/>'
    pts = [(230, 134, 1), (254, 130, 2), (278, 138, 3), (238, 156, 2), (262, 158, 1), (282, 160, 3), (220, 160, 3)]
    for x, y, k in pts:
        b += f'<g class="$j{k}"><circle cx="{x}" cy="{y}" r="6.5" fill="{WH}" class="$t"/></g>'
    # gas particles rising
    for i, (x, dx, d) in enumerate([(232, '-14px', 0), (256, '10px', 1.1), (276, '-6px', 2.1), (246, '18px', 2.7)]):
        b += f'<g class="$g" style="--x:{dx};animation-delay:-{d}s"><circle cx="{x}" cy="80" r="6" fill="{WH}" class="$t"/></g>'
    # thermometer
    b += f'<rect class="$o" x="376" y="66" width="20" height="160" rx="10" fill="{WH}"/>'
    for k in range(6):
        y = 90 + k * 22
        b += f'<path d="M396 {y}h8" stroke="{INK}" stroke-width="2.5" stroke-linecap="round"/>'
    b += f'<rect class="$th" x="381" y="84" width="10" height="150" rx="5" fill="{VE}"/>'
    b += f'<circle class="$o" cx="386" cy="232" r="16" fill="{VE}"/>'
    b += f'<path class="$n" d="M379 228a8 8 0 0 1 5-6" stroke="{WH}" stroke-width="3" stroke-linecap="round"/>'
    b += sparkle(60, 150, .9, WH, 0) + sparkle(334, 60, .8, GO, 1.3) + sparkle(430, 120, .7, WH, 2.1)
    write('science-6-u2', 'Thermal energy and states of matter',
          'An ice cube melting, particles jiggling faster in a beaker above a flame and escaping as gas, and a thermometer rising.', css, b)


# ---------------- 6-3 Weather and climate ----------------
def s63():
    css = SUNCSS + """
.$cl{animation:$cl 7s ease-in-out infinite}
@keyframes $cl{0%,100%{transform:translate(-8px,0)}50%{transform:translate(10px,0)}}
.$rn{animation:$rn 1.4s linear infinite}
@keyframes $rn{0%{transform:translate(0,0);opacity:0}15%{opacity:1}100%{transform:translate(-6px,46px);opacity:0}}
.$ev{animation:$ev 3.6s ease-out infinite;opacity:0}
@keyframes $ev{0%{transform:translate(0,10px);opacity:0}30%{opacity:.95}100%{transform:translate(0,-50px);opacity:0}}
.$wd{animation:$wd 3s ease-in-out infinite}
@keyframes $wd{0%{transform:translate(-14px,0);opacity:0}30%,70%{opacity:1}100%{transform:translate(16px,0);opacity:0}}
.$rv{stroke-dasharray:6 10;animation:$rv 1.2s linear infinite}
@keyframes $rv{to{stroke-dashoffset:-16}}
"""
    b = plinth(BA, top=JA)
    # hills
    b += f'<path class="$o" fill="{JA}" d="M232 254C270 190 318 140 362 138C404 136 436 186 446 246Z"/>'
    b += f'<path class="$o" fill="{BA}" d="M296 262C318 222 352 200 384 204C412 208 432 230 440 256Z"/>'
    b += f'<path class="$o" fill="{CR}" d="M342 146C352 139 372 138 382 146L374 154L364 148L354 156Z"/>'
    # tree
    b += f'<rect class="$o" x="401" y="196" width="7" height="18" fill="{BR}"/><circle class="$o" cx="404" cy="190" r="13" fill="{JA}"/>'
    # river
    b += f'<path class="$n" d="M336 232C300 246 240 238 190 254" stroke="{INK}" stroke-width="10" stroke-linecap="round"/>'
    b += f'<path class="$n" d="M336 232C300 246 240 238 190 254" stroke="{SK}" stroke-width="5" stroke-linecap="round"/>'
    b += f'<path class="$n $rv" d="M336 232C300 246 240 238 190 254" stroke="{WH}" stroke-width="2" stroke-linecap="round"/>'
    # lake
    b += f'<ellipse class="$o" cx="132" cy="256" rx="76" ry="14" fill="{SK}"/>'
    b += f'<path class="$n" d="M92 254h22M140 260h26" stroke="{WH}" stroke-width="3" stroke-linecap="round"/>'
    # evaporation
    for i, x in enumerate([100, 136, 170]):
        b += (f'<g class="$ev" style="animation-delay:-{i * 1.2}s"><path class="$n" d="M{x} 236c-6-8 6-14 0-22s6-14 0-22" '
              f'stroke="{WH}" stroke-width="4" stroke-linecap="round"/><path class="$n" d="M{x - 6} 196l6-8 6 8" stroke="{WH}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>')
    # sun
    b += sun(70, 64, 28)
    # clouds
    b += '<g class="$cl">' + cloud(210, 70, 1.0, WH) + '</g>'
    b += f'<g class="$cl" style="animation-delay:-3s;animation-duration:9s">' + cloud(352, 76, .95, SK) + '</g>'
    for i, x in enumerate([322, 344, 366, 388, 334, 378]):
        y = 100 if i < 4 else 112
        b += f'<g class="$rn" style="animation-delay:-{i * .37:.2f}s"><path class="$t" fill="{BL}" d="M{x} {y}q7 10 0 14q-7-4 0-14Z"/></g>'
    # wind
    for y, d in [(136, 0), (164, 1.5)]:
        p = f'M170 {y}C200 {y - 10} 228 {y + 8} 258 {y}c16-5 14-22 1-20c-8 1-8 10-1 11'
        b += f'<g class="$wd" style="animation-delay:-{d}s"><path class="$n" d="{p}" stroke="{INK}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path class="$n" d="{p}" stroke="{WH}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></g>'
    b += sparkle(128, 30, .8, WH, 0) + sparkle(452, 110, .8, GO, 1.4) + sparkle(42, 176, .7, WH, 2.2)
    write('science-6-u3', 'Weather and climate',
          'The Sun warms a lake so water evaporates, clouds drift on the wind, and rain falls on hills and runs back in a river.', css, b)


# ---------------- 6-4 Plate tectonics ----------------
def s64():
    css = """
.$sm{animation:$sm 4.5s ease-out infinite;opacity:0;transform-box:fill-box;transform-origin:center}
@keyframes $sm{0%{transform:translate(0,0) scale(.4);opacity:0}20%{opacity:.95}100%{transform:translate(var(--x),-58px) scale(1.25);opacity:0}}
.$cv{stroke-dasharray:14 12;animation:$cv 2.4s linear infinite}
@keyframes $cv{to{stroke-dashoffset:-52}}
.$pl{animation:$pl 3s ease-in-out infinite}
@keyframes $pl{0%,100%{transform:translate(0,0)}50%{transform:translate(9px,0)}}
.$mg{transform-box:fill-box;transform-origin:center;animation:$mg 2.6s ease-in-out infinite}
@keyframes $mg{0%,100%{transform:scale(1);opacity:.85}50%{transform:scale(1.1);opacity:1}}
.$qk{animation:$qk 3s steps(1) infinite}
@keyframes $qk{0%,70%{opacity:0}72%,78%{opacity:1}80%,86%{opacity:0}88%,94%{opacity:1}96%{opacity:0}}
"""
    b = shadow(240, 274, 200, 14)
    blk = 'M40 140H440V250Q440 266 424 266H56Q40 266 40 250Z'
    b += f'<path class="$o" fill="{OR}" d="{blk}"/>'
    # convection loop under ocean plate (clockwise: top flows toward trench)
    loop = 'M78 226C78 202 206 202 206 226C206 250 78 250 78 226Z'
    b += f'<path class="$n $cv" d="{loop}" stroke="{GO}" stroke-width="5" stroke-linecap="round"/>'
    b += f'<path class="$n" d="M136 198l10 6-10 6" stroke="{GO}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'
    # continental plate
    cont = 'M244 140H300L332 98C338 88 362 88 368 98L398 140H440V206H330C292 206 266 188 244 168Z'
    b += f'<path class="$o" fill="{GO}" d="{cont}"/>'
    b += f'<path class="$n" d="M300 160H440M318 182H440" stroke="{BR}" stroke-width="3" stroke-dasharray="14 8" opacity=".6"/>'
    # ocean water + oceanic plate
    b += f'<path class="$o" fill="{SK}" d="M40 140H246L236 168H40Z"/>'
    b += f'<path class="$n" d="M60 150q8-5 16 0t16 0M150 152q8-5 16 0t16 0" stroke="{WH}" stroke-width="3" stroke-linecap="round"/>'
    slab = 'M40 168H230C256 168 290 196 322 264H296C270 210 250 188 226 188H40Z'
    b += f'<path class="$o" fill="{BL}" d="{slab}"/>'
    b += f'<path class="$n" d="M60 178H200" stroke="{SK}" stroke-width="3" stroke-dasharray="10 8" opacity=".8"/>'
    # magma conduit and chamber
    b += tube('M296 214C310 196 334 186 340 164C346 140 344 118 350 96', VE, 6)
    b += f'<ellipse class="$o $mg" cx="336" cy="176" rx="17" ry="11" fill="{VE}"/>'
    # volcano surface: land strip + crater lava
    b += f'<path class="$n" d="M246 140H300M398 140H440" stroke="{BA}" stroke-width="7" stroke-linecap="round"/>'
    b += f'<path class="$o" fill="{VE}" d="M336 96C342 90 358 90 364 96L360 106C356 102 344 102 340 106Z"/>'
    # smoke
    for i, (dx, cx) in enumerate([('-10px', 346), ('8px', 352), ('-2px', 356)]):
        b += f'<g class="$sm" style="--x:{dx};animation-delay:-{i * 1.5}s"><circle class="$t" cx="{cx}" cy="80" r="11" fill="{CR}"/></g>'
    # plate motion arrow
    b += f'<g class="$pl">' + arrow(80, 116, 168, 116, WH, 12) + '</g>'
    b += f'<g class="$pl" style="animation-direction:reverse">' + arrow(436, 120, 404, 120, WH, 10) + '</g>'
    # quake jolt at trench
    b += (f'<g class="$qk"><path class="$n" d="M226 124l6 8-8 4 6 8" stroke="{WH}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'
          f'<path class="$n" d="M258 122l-6 8 8 4-6 8" stroke="{WH}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g>')
    b += sparkle(60, 60, .9, WH, 0) + sparkle(420, 60, .8, GO, 1.2) + sparkle(190, 48, .7, WH, 2)
    write('science-6-u4', "Plate tectonics and Earth's surface",
          'A cross-section where an ocean plate slides under a continent above a churning mantle, with a volcano gently smoking.', css, b)


# ---------------- 6-5 Growth and reproduction ----------------
def s65():
    css = """
.$sw{transform-box:view-box;transform-origin:200px 252px;animation:$sw 5s ease-in-out infinite}
@keyframes $sw{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
.$bee{animation:$bee 8s ease-in-out infinite}
@keyframes $bee{0%,100%{transform:translate(330px,70px)}22%{transform:translate(262px,36px)}40%,58%{transform:translate(214px,90px)}78%{transform:translate(300px,130px)}}
.$wg{transform-box:fill-box;transform-origin:50% 100%;animation:$wg .18s linear infinite alternate}
@keyframes $wg{to{transform:scaleY(.45)}}
.$sd{transform-box:fill-box;transform-origin:center;animation:$sd 6s ease-in-out infinite;opacity:0}
@keyframes $sd{0%{transform:translate(0,0) rotate(0);opacity:0}12%{opacity:1}100%{transform:translate(70px,-96px) rotate(30deg);opacity:0}}
.$gr{transform-box:fill-box;transform-origin:50% 100%;animation:$gr 6s ease-in-out infinite}
@keyframes $gr{0%,100%{transform:scale(.75)}50%{transform:scale(1.05)}}
"""
    b = plinth(BA, top=JA)
    # seedling
    b += f'<path class="$o" fill="{BR}" d="M62 252C66 234 104 232 112 252Z"/>'
    b += (f'<g class="$gr"><path class="$n" d="M87 240V212" stroke="{INK}" stroke-width="8" stroke-linecap="round"/>'
          f'<path class="$n" d="M87 240V212" stroke="{JA}" stroke-width="3.5" stroke-linecap="round"/>'
          f'<path class="$o" fill="{BA}" d="M87 214C76 200 62 204 60 212C70 220 82 218 87 214Z"/>'
          f'<path class="$o" fill="{BA}" d="M87 212C96 196 112 198 116 206C108 216 94 216 87 212Z"/></g>')
    # flower
    b += '<g class="$sw">'
    b += tube('M200 252C196 210 206 170 202 124', JA, 6)
    b += f'<path class="$o" fill="{JA}" d="M199 214C178 196 154 200 148 210C166 222 186 222 199 214Z"/>'
    b += f'<path class="$o" fill="{BA}" d="M203 186C222 168 246 170 252 180C236 194 216 194 203 186Z"/>'
    for i in range(8):
        col = VE if i % 2 == 0 else PE
        b += f'<ellipse class="$o" cx="202" cy="92" rx="11" ry="24" fill="{col}" transform="rotate({i * 45} 202 116)"/>'
    b += f'<circle class="$o" cx="202" cy="116" r="17" fill="{GO}"/>'
    for x, y in [(196, 110), (206, 108), (210, 118), (198, 122), (204, 116)]:
        b += f'<circle cx="{x}" cy="{y}" r="2.2" fill="{BR}"/>'
    b += '</g>'
    # dandelion
    b += tube('M388 254C392 210 382 170 388 128', BA, 4)
    b += f'<path class="$o" fill="{JA}" d="M388 236C370 222 360 226 358 232C368 240 380 240 388 236Z"/>'
    for i in range(14):
        a = math.pi * 2 * i / 14
        x2, y2 = 388 + math.cos(a) * 26, 122 + math.sin(a) * 26
        b += f'<path d="M388 122L{f(x2)} {f(y2)}" stroke="{WH}" stroke-width="2.5" stroke-linecap="round"/><circle cx="{f(x2)}" cy="{f(y2)}" r="3.2" fill="{WH}" class="$t" stroke-width="1.5"/>'
    b += f'<circle class="$o" cx="388" cy="122" r="7" fill="{BR}"/>'

    def seed(x, y, d):
        s = f'<g class="$sd" style="animation-delay:-{d}s"><g transform="translate({x} {y})">'
        s += f'<path d="M0 0V14" stroke="{INK}" stroke-width="2"/><ellipse cx="0" cy="16" rx="2.5" ry="4" fill="{BR}"/>'
        for k in range(-3, 4):
            s += f'<path d="M0 0L{k * 4} -8" stroke="{WH}" stroke-width="2" stroke-linecap="round"/>'
        return s + '</g></g>'
    b += seed(400, 110, 0) + seed(394, 102, 2) + seed(404, 124, 4)
    # bee
    b += (f'<g class="$bee"><g>'
          f'<ellipse class="$t" cx="-4" cy="-12" rx="8" ry="11" fill="{WH}" fill-opacity=".85" transform="rotate(-20 -4 -12)" style="transform-origin:-4px 0px"/>'
          f'<g class="$wg"><ellipse class="$t" cx="6" cy="-13" rx="7" ry="11" fill="{WH}" fill-opacity=".9"/></g>'
          f'<ellipse class="$o" cx="0" cy="0" rx="17" ry="12" fill="{GO}"/>'
          f'<path d="M-2 -11V11M7 -9V9" stroke="{INK}" stroke-width="5"/>'
          f'<path d="M17 0l6 0" stroke="{INK}" stroke-width="3" stroke-linecap="round"/>'
          f'<circle cx="-10" cy="-3" r="2.5" fill="{INK}"/>'
          f'<path class="$n" d="M-12 -10q-4-8-10-8M-8 -11q0-8-5-11" stroke="{INK}" stroke-width="2" stroke-linecap="round"/>'
          f'</g></g>')
    b += sparkle(130, 70, .9, WH, 0) + sparkle(300, 196, .7, GO, 1.1) + sparkle(450, 196, .8, WH, 2)
    write('science-6-u5', 'Growth and reproduction of organisms',
          'A bee visits a flower to pollinate it, dandelion seeds drift away on the wind, and a seedling sprouts from the soil.', css, b)


for fn in (s61, s62, s63, s64, s65):
    fn()
