#!/usr/bin/env python3
"""Zo the lab fox — SVG pose generator for mrzocchi.com.

All poses share one set of body parts (head, ears, goggles, body, tail, feet,
arm builder) so the character stays on-model.  Only arms, expression, props and
small offsets change per pose.

    python3 _build/mascot/zo.py          # writes static/img/mascot/*.svg

viewBox 0 0 240 240, transparent background, ink outlines, flat fills,
hard offset shadow (sticker look).  Each file has role="img", <title>, <desc>,
a tiny internal CSS animation and a prefers-reduced-motion off-switch.
"""
import os, re

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.normpath(os.path.join(HERE, '..', '..', 'static', 'img', 'mascot'))

INK, OR, GOLD, BRZ = '#2A1A0D', '#ED7100', '#FFC55E', '#90610C'
JADE, BLUE, VERM, SKY, PEACH, CREAM = '#19A887', '#2C6E91', '#E4512F', '#55B6E8', '#F7A88E', '#FFF7EA'
W = '#fff'


def mirror(d, cx=120):
    """Mirror an absolute-coordinate path (M/L/C/Q/Z only) around x=cx."""
    toks = re.findall(r'[MLCQZ]|-?\d+(?:\.\d+)?', d)
    out, i, cmd = [], 0, None
    while i < len(toks):
        t = toks[i]
        if t.isalpha():
            out.append(t); i += 1; continue
        x, y = float(toks[i]), float(toks[i + 1])
        out.append('%g %g' % (2 * cx - x, y)); i += 2
    return ' '.join(out)


# ---------------------------------------------------------------- body parts
HEAD = ('M120 44C162 44 184 70 184 102C184 110 182 116 180 120L193 129L176 134'
        'C166 150 146 159 120 159C94 159 74 150 64 134L47 129L60 120C58 116 56 110 56 102C56 70 78 44 120 44Z')
EAR_L = 'M68 76C56 54 52 30 58 18C62 12 70 13 78 19C90 29 100 39 106 50Z'
EAR_LI = 'M71 64C65 50 63 36 65 28C74 34 85 43 93 52Z'
MASK = 'M30 120C64 108 102 110 120 127C138 110 176 108 210 120L210 175L30 175Z'
TAIL = 'M146 206C188 218 228 190 221 145C218 122 200 110 187 118C178 124 189 140 190 156C190 178 170 191 148 186Z'
TAIL_TIP = 'M182 146C196 136 214 138 228 152L234 96L168 96Z'


def defs(extra=''):
    return ('<defs><filter id="sh" x="-10%%" y="-10%%" width="125%%" height="125%%"><feFlood flood-color="%s" flood-opacity=".9"/>'
            '<feComposite in2="SourceAlpha" operator="in"/><feOffset dx="4" dy="4"/><feMerge><feMergeNode/>'
            '<feMergeNode in="SourceGraphic"/></feMerge></filter>'
            '<clipPath id="ch"><path d="%s"/></clipPath><clipPath id="ct"><path d="%s"/></clipPath>%s</defs>') % (INK, HEAD, TAIL, extra)


STYLE = ('<style>'
         '.o{stroke:%s;stroke-width:4;stroke-linejoin:round;stroke-linecap:round}'
         '.t{stroke:%s;stroke-width:2.5;stroke-linejoin:round;stroke-linecap:round}'
         '.n{fill:none}'
         '.eye{transform-box:fill-box;transform-origin:center;animation:bl 5.2s infinite}'
         '@keyframes bl{0%%,93%%,100%%{transform:scaleY(1)}95%%{transform:scaleY(.1)}}'
         '.tail{transform-origin:150px 196px;animation:wag 2.6s ease-in-out infinite}'
         '@keyframes wag{0%%,100%%{transform:rotate(0)}50%%{transform:rotate(-7deg)}}'
         '@@CSS@@'
         '@media (prefers-reduced-motion:reduce){*{animation:none!important}}'
         '</style>') % (INK, INK)


def tail(extra_cls='tail'):
    return ('<g class="%s"><path d="%s" fill="%s"/><g clip-path="url(#ct)"><path class="t" d="%s" fill="%s"/></g>'
            '<path class="o n" d="%s"/></g>') % (extra_cls, TAIL, OR, TAIL_TIP, CREAM, TAIL)


def body():
    return ('<ellipse class="o" cx="120" cy="178" rx="46" ry="40" fill="%s"/>'
            '<ellipse class="t" cx="120" cy="190" rx="26" ry="22" fill="%s"/>') % (OR, CREAM)


def feet(l=(98, 218, 0), r=(142, 218, 0)):
    s = ''
    for x, y, a in (l, r):
        s += '<ellipse class="o" cx="%g" cy="%g" rx="16" ry="9" fill="%s"%s/>' % (
            x, y, BRZ, (' transform="rotate(%g %g %g)"' % (a, x, y)) if a else '')
    return s


def kerchief():
    return ('<path class="o" d="M90 150Q120 166 150 150L127 184Q120 191 113 184Z" fill="%s"/>'
            '<path class="t n" d="M112 168Q120 172 128 168"/>') % JADE


def arm(d, paw, thumb=False, cls=''):
    """Arm = thick ink stroke + orange stroke along the same path, bronze paw."""
    x, y = paw
    s = '<g%s><path d="%s" fill="none" stroke="%s" stroke-width="19" stroke-linecap="round"/>' \
        '<path d="%s" fill="none" stroke="%s" stroke-width="11" stroke-linecap="round"/>' % (
            (' class="%s"' % cls) if cls else '', d, INK, d, OR)
    if thumb:
        s += '<rect class="o" x="%g" y="%g" width="10" height="18" rx="5" fill="%s"/>' % (x - 5, y - 22, BRZ)
    s += '<circle class="o" cx="%g" cy="%g" r="8.5" fill="%s"/></g>' % (x, y, BRZ)
    return s


def eyes(kind='open', dx=0, dy=0):
    s = ''
    for ex in (98, 142):
        if kind == 'open':
            s += ('<g class="eye"><ellipse cx="%g" cy="%g" rx="7.5" ry="9.5" fill="%s"/>'
                  '<circle cx="%g" cy="%g" r="2.8" fill="#fff"/></g>') % (ex + dx, 107 + dy, INK, ex + dx + 2.4, 103.5 + dy)
        elif kind == 'happy':
            s += '<path d="M%g 111Q%g 99 %g 111" fill="none" stroke="%s" stroke-width="4.5" stroke-linecap="round"/>' % (ex - 8, ex, ex + 8, INK)
        elif kind == 'closed':
            s += '<path d="M%g 106Q%g 115 %g 106" fill="none" stroke="%s" stroke-width="4" stroke-linecap="round"/>' % (ex - 8, ex, ex + 8, INK)
    return s


def mouth(kind='smile'):
    if kind == 'smile':
        return '<path class="t n" d="M109 136Q114.5 142 120 136Q125.5 142 131 136" stroke-width="3"/>'
    if kind == 'soft':
        return '<path class="t n" d="M111 137Q120 144 129 137" stroke-width="3"/>'
    if kind == 'grin':
        return ('<path class="t" d="M106 135Q120 140 134 135Q132 155 120 155Q108 155 106 135Z" fill="%s"/>'
                '<path d="M112 149Q120 143 128 149Q120 155 112 149Z" fill="%s"/>') % (INK, VERM)
    if kind == 'o':
        return '<ellipse cx="120" cy="140" rx="4.5" ry="5.5" fill="%s"/>' % INK
    if kind == 'hmm':
        return '<path class="t n" d="M112 139Q119 136 129 138" stroke-width="3"/>'
    return ''


def brows(kind=None):
    if kind == 'raise':
        return ('<path class="n" d="M90 93Q98 91 105 94" stroke="%s" stroke-width="3.5" stroke-linecap="round"/>'
                '<path class="n" d="M134 90Q142 85 150 89" stroke="%s" stroke-width="3.5" stroke-linecap="round"/>') % (INK, INK)
    if kind == 'kind':
        return ('<path class="n" d="M91 94Q98 90 105 92" stroke="%s" stroke-width="3.5" stroke-linecap="round"/>'
                '<path class="n" d="M135 92Q142 90 149 94" stroke="%s" stroke-width="3.5" stroke-linecap="round"/>') % (INK, INK)
    return ''


def goggles():
    s = '<path d="M59 92Q120 51 181 92" fill="none" stroke="%s" stroke-width="13"/>' % INK
    s += '<path d="M59 91.5Q120 52 181 91.5" fill="none" stroke="%s" stroke-width="7"/>' % BLUE
    s += '<rect class="t" x="113" y="70" width="14" height="7" rx="2" fill="%s"/>' % BRZ
    for cx in (99, 141):
        s += ('<circle class="o" cx="%d" cy="74" r="16" fill="%s"/><circle class="t" cx="%d" cy="74" r="10.5" fill="%s"/>'
              '<path d="M%d 72a6 6 0 0 1 6-6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>') % (
            cx, GOLD, cx, SKY, cx - 5)
    return s


def head(eye='open', dx=0, dy=0, m='smile', br=None, blush=True, transform=''):
    s = '<g%s>' % ((' transform="%s"' % transform) if transform else '')
    for e, ei in ((EAR_L, EAR_LI), (mirror(EAR_L), mirror(EAR_LI))):
        s += '<path class="o" d="%s" fill="%s"/><path d="%s" fill="%s"/>' % (e, OR, ei, PEACH)
    s += '<path d="%s" fill="%s"/>' % (HEAD, OR)
    s += '<g clip-path="url(#ch)"><path class="t" d="%s" fill="%s"/></g>' % (MASK, CREAM)
    s += '<path class="o n" d="%s"/>' % HEAD
    if blush:
        s += '<ellipse cx="82" cy="129" rx="9" ry="5.5" fill="%s"/><ellipse cx="158" cy="129" rx="9" ry="5.5" fill="%s"/>' % (PEACH, PEACH)
    s += eyes(eye, dx, dy) + brows(br)
    s += '<path d="M113 126Q120 122 127 126Q125 132 120 133Q115 132 113 126Z" fill="%s"/>' % INK
    s += mouth(m) + goggles() + '</g>'
    return s


def sparkle(x, y, r=9, c=GOLD, cls='sp'):
    k = r * .32
    d = 'M{x} {a}Q{x2} {y2} {b} {y}Q{x2} {y3} {x} {c_}Q{x1} {y3} {d_} {y}Q{x1} {y2} {x} {a}Z'.format(
        x=x, y=y, a=y - r, b=x + r, c_=y + r, d_=x - r, x1=x - k, x2=x + k, y2=y - k, y3=y + k)
    return '<path class="t %s" d="%s" fill="%s"/>' % (cls, d, c)


def shadow(rx=54, y=229):
    return '<ellipse cx="120" cy="%g" rx="%g" ry="6" fill="%s" opacity=".16"/>' % (y, rx, INK)


def svg(name, title, desc, inner, css='', extra_defs=''):
    s = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" '
         'aria-labelledby="t d"><title id="t">%s</title><desc id="d">%s</desc>%s%s%s</svg>') % (
        title, desc, STYLE.replace('@@CSS@@', css), defs(extra_defs), inner)
    s = re.sub(r'(\d)\.0(?=\D)', r'\1', s)
    path = os.path.join(OUT, name + '.svg')
    with open(path, 'w') as f:
        f.write(s)
    return path, len(s.encode())


def standard(pre='', back_arms='', front='', head_kw=None, after='', lift=0, feet_kw=None, sh=54, tail_on=True):
    """Standard upright assembly order."""
    hk = dict(head_kw or {})
    g = '<g transform="translate(0 %g)">' % -lift if lift else '<g>'
    inner = shadow(sh) + '<g filter="url(#sh)">' + g + pre + (tail() if tail_on else '') + back_arms + body() + \
        feet(**(feet_kw or {})) + kerchief() + head(**hk) + front + '</g></g>' + after
    return inner


# -------------------------------------------------------------------- poses
SH_L, SH_R = (90, 164), (150, 164)
ARM_REST_L = arm('M92 164Q80 178 82 196', (82, 196))
ARM_REST_R = arm('M148 164Q160 178 158 196', (158, 196))


def pose_hello():
    wave = arm('M148 166Q190 166 198 112', (198, 112), cls='wave')
    lines = ('<g class="wl"><path class="t n" d="M201 100Q208 110 205 122" stroke-width="3.5"/>'
             '<path class="t n" d="M211 92Q221 108 216 128" stroke-width="3.5"/></g>')
    css = ('.wave{transform-origin:150px 166px;animation:wv 1.4s ease-in-out infinite}'
           '@keyframes wv{0%,100%{transform:rotate(0)}50%{transform:rotate(-12deg)}}'
           '.wl{animation:fd 1.4s ease-in-out infinite}@keyframes fd{50%{opacity:.2}}')
    inner = standard(front=ARM_REST_L + wave, head_kw=dict(transform='rotate(-5 120 130)'), after=lines)
    return svg('hello', 'Zo the lab fox waving hello', 'A small round orange fox with lab goggles on its head waves hello.', inner, css)


def pose_think():
    chin = arm('M150 166Q150 158 138 152', (136, 152))
    bubble = ('<g class="q"><circle class="t" cx="180" cy="50" r="4" fill="#fff"/><circle class="t" cx="190" cy="38" r="6" fill="#fff"/>'
              '<circle class="o" cx="214" cy="26" r="20" fill="#fff"/>'
              '<text x="214" y="36" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="30" fill="%s">?</text></g>') % BLUE
    css = ('.q{transform-box:fill-box;transform-origin:20% 100%;animation:qb 2.4s ease-in-out infinite}'
           '@keyframes qb{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}')
    hk = dict(eye='open', dx=2.5, dy=-3, m='hmm', br='raise', transform='rotate(6 120 130)')
    inner = standard(back_arms='', front=ARM_REST_L + chin, head_kw=hk, after=bubble)
    return svg('think', 'Zo thinking', 'Zo the fox rests a paw on its chin and looks up, with a question mark bubble.', inner, css)


def pose_cheer():
    up_l = arm('M96 168Q46 172 36 110', (36, 110))
    up_r = arm('M144 168Q194 172 204 110', (204, 110))
    sp = sparkle(30, 58, 11) + sparkle(212, 56, 12, SKY) + sparkle(28, 150, 7, JADE) + sparkle(214, 162, 8, VERM) + sparkle(120, 16, 7, GOLD)
    css = ('.jump{animation:jp 1.1s ease-in-out infinite}@keyframes jp{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}'
           '.sp{transform-box:fill-box;transform-origin:center;animation:tw 1.1s ease-in-out infinite}'
           '@keyframes tw{50%{transform:scale(.6) rotate(20deg)}}')
    inner = shadow(40) + '<g class="jump"><g filter="url(#sh)"><g transform="translate(0 -12)">' + tail() + up_l + up_r + body() + \
        feet((96, 218, 18), (144, 218, -18)) + kerchief() + head(eye='happy', m='grin') + '</g></g></g>' + sp
    return svg('cheer', 'Zo cheering', 'Zo the fox jumps with both arms up, surrounded by sparkles.', inner, css)


def pose_encourage():
    thumb = arm('M148 166Q180 170 186 148', (186, 148), thumb=True)
    heart = ('<path class="t hb" d="M200 82C200 74 210 72 212 80C214 72 224 74 224 82C224 90 212 98 212 98C212 98 200 90 200 82Z" fill="%s"/>' % VERM)
    css = ('.hb{transform-box:fill-box;transform-origin:center;animation:hb 1.8s ease-in-out infinite}'
           '@keyframes hb{0%,100%{transform:scale(1)}15%{transform:scale(1.18)}30%{transform:scale(1)}}')
    inner = standard(front=ARM_REST_L + thumb, head_kw=dict(eye='open', m='soft', br='kind', transform='rotate(-7 120 130)'), after=heart)
    return svg('encourage', 'Zo giving a thumbs up', 'Zo the fox smiles gently and gives a thumbs up: keep going!', inner, css)


def pose_read():
    book = ('<path class="o" d="M120 176Q96 166 70 172L72 210Q98 204 120 214Q142 204 168 210L170 172Q144 166 120 176Z" fill="%s"/>'
            '<path class="t" d="M120 178Q100 168 78 172L80 202Q100 198 120 207Z" fill="%s"/>'
            '<path class="t" d="M120 178Q140 168 162 172L160 202Q140 198 120 207Z" fill="%s"/>'
            '<path d="M86 182Q99 179 112 184M86 190Q99 187 112 192M128 184Q141 179 154 182M128 192Q141 187 154 190" fill="none" stroke="%s" stroke-width="2" stroke-linecap="round" opacity=".45"/>'
            ) % (BLUE, CREAM, W, INK)
    la = arm('M92 164Q78 176 76 190', (76, 190))
    ra = arm('M148 164Q162 176 164 190', (164, 190))
    css = ('.hd{transform-origin:120px 150px;animation:nd 3.2s ease-in-out infinite}'
           '@keyframes nd{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}')
    inner = shadow() + '<g filter="url(#sh)">' + tail() + body() + feet() + kerchief() + \
        '<g class="hd">' + head(eye='open', dy=4, m='soft') + '</g>' + book + la + ra + '</g>'
    return svg('read', 'Zo reading a book', 'Zo the fox holds an open book and reads.', inner, css)


def pose_hike():
    pack = ('<rect class="o" x="44" y="138" width="44" height="62" rx="14" fill="%s"/>'
            '<path class="o" d="M48 160Q66 150 84 160L84 152Q66 142 48 152Z" fill="%s"/>'
            '<rect class="o" x="48" y="126" width="38" height="14" rx="7" fill="%s"/>') % (VERM, BRZ, GOLD)
    strap = '<path d="M96 156Q104 176 98 200" fill="none" stroke="%s" stroke-width="10" stroke-linecap="round"/>' \
            '<path d="M96 156Q104 176 98 200" fill="none" stroke="%s" stroke-width="5" stroke-linecap="round"/>' % (INK, BRZ)
    stick = '<path d="M184 102L194 228" stroke="%s" stroke-width="10" stroke-linecap="round"/>' \
            '<path d="M184 102L194 228" stroke="%s" stroke-width="5" stroke-linecap="round"/>' \
            '<circle class="t" cx="184" cy="100" r="6" fill="%s"/>' % (INK, BRZ, JADE)
    ra = arm('M148 164Q170 162 186 150', (186, 150))
    css = ('.walk{animation:wk 1.6s ease-in-out infinite}@keyframes wk{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}')
    inner = shadow(62) + '<g filter="url(#sh)"><g class="walk">' + tail() + pack + body() + strap + \
        feet((96, 219, -12), (146, 212, 16)) + kerchief() + ARM_REST_L + head(eye='open', dx=3, m='smile', transform='rotate(4 120 130)') + \
        stick + ra + '</g></g>'
    return svg('hike', 'Zo on a hike', 'Zo the fox walks with a backpack and a walking stick.', inner, css)


def pose_sleep():
    tl = ('M196 190C214 222 150 236 96 232C70 230 50 222 48 208C47 198 58 194 66 200C80 214 140 220 176 196Z')
    tl_tip = 'M84 190L76 236L30 236L30 190Z'
    body_ = '<ellipse class="o" cx="138" cy="188" rx="66" ry="36" fill="%s"/>' % OR
    tail_ = ('<path d="%s" fill="%s"/><g clip-path="url(#cs)"><path class="t" d="%s" fill="%s"/></g><path class="o n" d="%s"/>') % (
        tl, OR, tl_tip, CREAM, tl)
    hd = head(eye='closed', m='soft', transform='translate(-8 78) scale(.78) rotate(-10 120 104)')
    zz = ('<g fill="%s" stroke="%s" stroke-width="2.5" paint-order="stroke" font-family="Arial,sans-serif" font-weight="900">'
          '<text class="z z1" x="150" y="112" font-size="22">z</text><text class="z z2" x="172" y="88" font-size="28">z</text>'
          '<text class="z z3" x="198" y="58" font-size="36">Z</text></g>') % (SKY, INK)
    css = ('.br{transform-origin:138px 220px;animation:br 3.6s ease-in-out infinite}@keyframes br{50%{transform:scaleY(1.04)}}'
           '.z{animation:zf 3.6s ease-in-out infinite}.z2{animation-delay:.6s}.z3{animation-delay:1.2s}'
           '@keyframes zf{0%,100%{opacity:1;transform:translateY(0)}50%{opacity:.35;transform:translateY(-5px)}}')
    inner = shadow(80, 228) + '<g filter="url(#sh)"><g class="br">' + body_ + hd + tail_ + '</g></g>' + zz
    return svg('sleep', 'Zo asleep', 'Zo the fox is curled up asleep with its tail wrapped around: nothing due right now.', inner, css,
               extra_defs='<clipPath id="cs"><path d="%s"/></clipPath>' % tl)


def pose_trophy():
    up = arm('M146 166Q190 170 196 136', (196, 136))
    cup = ('<g transform="translate(16 8)"><rect class="o" x="166" y="122" width="28" height="9" rx="3" fill="%s"/>'
           '<rect class="t" x="175" y="104" width="10" height="20" fill="%s"/>'
           '<path class="o n" d="M160 70Q146 72 150 84Q154 94 166 92M200 70Q214 72 210 84Q206 94 194 92" stroke-width="5"/>'
           '<path class="o" d="M158 62L202 62Q202 104 180 106Q158 104 158 62Z" fill="%s"/>'
           '<path class="t" d="M180 22L186 35L200 36L189 45L193 59L180 51L167 59L171 45L160 36L174 35Z" fill="%s"/>'
           '<path d="M166 70Q166 90 176 98" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".8"/></g>') % (
        BRZ, BRZ, GOLD, GOLD)
    la = arm('M96 168Q46 172 38 116', (38, 116))
    sp = sparkle(26, 76, 10, SKY) + sparkle(150, 30, 8) + sparkle(226, 150, 6, JADE) + sparkle(22, 160, 7, VERM)
    css = ('.tr{transform-origin:196px 136px;animation:rs 2s ease-in-out infinite}@keyframes rs{50%{transform:rotate(-6deg) translateY(-3px)}}'
           '.sp{transform-box:fill-box;transform-origin:center;animation:tw 1.3s ease-in-out infinite}@keyframes tw{50%{transform:scale(.55)}}')
    inner = shadow() + '<g filter="url(#sh)">' + tail() + la + body() + feet() + kerchief() + head(eye='happy', m='grin') + \
        '<g class="tr">' + cup + up + '</g></g>' + sp
    return svg('trophy', 'Zo holding a trophy', 'Zo the fox lifts a gold star trophy: course complete!', inner, css)


def pose_science():
    flask_d = 'M52 118L72 118L72 140L92 188Q95 200 84 200L40 200Q29 200 32 188L52 140Z'
    flask = ('<path d="%s" fill="#fff" opacity=".9"/>'
             '<g clip-path="url(#cf)"><path class="t" d="M20 164Q42 158 62 164Q84 170 104 162L104 210L20 210Z" fill="%s"/></g>'
             '<path class="o n" d="%s"/><rect class="o" x="47" y="110" width="30" height="10" rx="4" fill="%s"/>'
             '<path d="M58 150L58 140" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>'
             '<g class="bub" fill="%s" stroke="%s" stroke-width="2.5"><circle class="b1" cx="56" cy="96" r="6"/>'
             '<circle class="b2" cx="70" cy="80" r="4.5"/><circle class="b3" cx="58" cy="62" r="7"/></g>') % (
        flask_d, JADE, flask_d, SKY, '#B8ECDD', INK)
    la = arm('M92 164Q78 164 72 156', (70, 154))
    ra = arm('M148 164Q166 156 170 136', (170, 136))
    sp = sparkle(196, 108, 8, GOLD)
    css = ('.bub circle{animation:up 2.2s ease-in infinite}.b2{animation-delay:.7s!important}.b3{animation-delay:1.4s!important}'
           '@keyframes up{0%{transform:translateY(10px);opacity:0}30%{opacity:1}100%{transform:translateY(-14px);opacity:0}}')
    inner = shadow() + '<g filter="url(#sh)">' + tail() + ra + body() + feet() + kerchief() + \
        head(eye='open', dx=-3.5, dy=1, m='o', br='raise', transform='rotate(-6 120 130)') + flask + la + '</g>' + sp
    return svg('science', 'Zo doing a science experiment', 'Zo the fox holds up a bubbling flask of green liquid.', inner, css,
               extra_defs='<clipPath id="cf"><path d="%s"/></clipPath>' % flask_d)


def pose_maths():
    ticks = ''.join('<path d="M%g %gL%g %g"/>' % (
        180 + 28 * c, 120 - 28 * s, 180 + (22 if k % 3 == 0 else 25) * c, 120 - (22 if k % 3 == 0 else 25) * s)
        for k in range(1, 12) for c, s in [(__import__('math').cos(k * 3.14159 / 12), __import__('math').sin(k * 3.14159 / 12))])
    prot = ('<g class="pr"><path class="o" d="M148 120A32 32 0 0 1 212 120Z" fill="%s" fill-opacity=".75"/>'
            '<path class="t" d="M166 120A14 14 0 0 1 194 120Z" fill="#fff"/>'
            '<g stroke="%s" stroke-width="2" stroke-linecap="round">%s</g></g>') % (SKY, INK, ticks)
    ruler_ticks = ''.join('<path d="M%d 0L%d %d"/>' % (x, x, 7 if x % 12 == 0 else 4) for x in range(6, 72, 6))
    ruler = ('<g transform="translate(30 198) rotate(-58)"><rect class="o" x="0" y="0" width="78" height="18" rx="3" fill="%s"/>'
             '<g stroke="%s" stroke-width="2">%s</g></g>') % (GOLD, INK, ruler_ticks)
    la = arm('M92 164Q76 170 64 168', (64, 168))
    ra = arm('M148 164Q170 158 180 132', (180, 132))
    css = ('.pr{transform-origin:180px 132px;animation:tl 2.8s ease-in-out infinite}@keyframes tl{50%{transform:rotate(8deg)}}')
    inner = shadow() + '<g filter="url(#sh)">' + tail() + body() + feet() + kerchief() + \
        head(eye='open', dx=2, dy=-1, m='smile', br='kind', transform='rotate(4 120 130)') + ruler + la + prot + ra + '</g>'
    return svg('maths', 'Zo doing maths', 'Zo the fox holds a protractor and a ruler, ready to measure.', inner, css)


POSES = [pose_hello, pose_think, pose_cheer, pose_encourage, pose_read, pose_hike, pose_sleep, pose_trophy, pose_science, pose_maths]

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    for p in POSES:
        path, n = p()
        print('%-60s %6d B%s' % (path, n, '  <-- OVER 10KB' if n > 10240 else ''))
