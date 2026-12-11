from lib import *

# ---------- U1 Area & surface area ----------
def u1():
    b = plinth()
    T=34; x0=58; y0=132
    b += f'<rect class="o" x="{x0-10}" y="{y0-10}" width="{5*T+20}" height="{3*T+20}" rx="12" fill="{BRZ}"/>'
    tiles=''; k=0
    for r in range(3):
        for c in range(5):
            col = BAM if (r+c)%2==0 else JADE
            x=x0+c*T; y=y0+r*T
            fl=''
            if (r,c) in [(0,1),(1,3),(2,0),(2,4)]:
                fx,fy=x+T/2,y+T/2
                fl=''.join(f'<circle cx="{fx+7*math.cos(a)}" cy="{fy+7*math.sin(a)}" r="4.5" fill="{PEACH if c%2 else W}"/>' for a in [i*math.pi/2.5 for i in range(5)])+f'<circle cx="{fx}" cy="{fy}" r="4" fill="{GOLD}"/>'
            tiles+=f'<g class="a pop" style="animation-delay:{k*0.28:.2f}s"><rect class="o" x="{x+2}" y="{y+2}" width="{T-4}" height="{T-4}" rx="6" fill="{col}"/>{fl}</g>'
            k+=1
    b += tiles
    b += text(x0+2.5*T, y0-24, 'A = 5 × 3 = 15', 24)
    # net of a cube (cross) + cube
    S=27; nx=300; ny=126
    cells=[(1,0),(0,1),(1,1),(2,1),(1,2),(1,3)]
    cols=[OR,SKY,GOLD,SKY,OR,GOLD]
    for i,((cx,cy),cl) in enumerate(zip(cells,cols)):
        b+=f'<g class="a pop" style="animation-delay:{0.6+i*0.45:.2f}s"><rect class="o" x="{nx+cx*S}" y="{ny+cy*S}" width="{S}" height="{S}" rx="3" fill="{cl}"/></g>'
    # cube
    cx,cy,s=420,200,34; d=16
    cube=(f'<path class="o" d="M{cx-s/2} {cy-s/2}l{d} {-d}h{s}l{-d} {d}z" fill="{CREAM}"/>'
          f'<path class="o" d="M{cx+s/2} {cy-s/2}l{d} {-d}v{s}l{-d} {d}z" fill="{SKY}"/>'
          f'<rect class="o" x="{cx-s/2}" y="{cy-s/2}" width="{s}" height="{s}" fill="{GOLD}"/>')
    b+=f'<g class="a bob">{cube}</g>'
    b+=text(nx+1.5*S, ny-12, 'SA', 20)
    b+=star(40,70,10)+star(270,80,7,W,1.2)+star(455,120,8,GOLD,2)
    css='.pop{animation:pop 8s ease-out infinite both}@keyframes pop{0%{transform:scale(0)}6%{transform:scale(1.18)}10%,88%{transform:scale(1)}96%,100%{transform:scale(0)}}'
    svg('math-6-u1','Area: a garden of square tiles',
        'A 5 by 3 garden bed fills in one square tile at a time to show an area of 15 square units, beside the six-square net of a cube and the cube it folds into.',b,css)

# ---------- U2 Ratios ----------
def jug(fill, liquid):
    return (f'<path class="o" d="M-24 -26 Q-30 -30 -26 -36 H24 L34 -40 L28 -26 L30 30 Q30 38 22 38 H-22 Q-30 38 -30 30 Z" fill="{fill}"/>'
            f'<path class="o" d="M-28 -16 q-22 4 -18 22 q4 14 18 12" fill="none" stroke-width="7" style="stroke:{INK}"/>'
            f'<path d="M-28 -16 q-22 4 -18 22 q4 14 18 12" fill="none" stroke="{fill}" stroke-width="2"/>'
            f'<path d="M-20 -6 h40 v30 q0 6 -6 6 h-28 q-6 0 -6 -6z" fill="{liquid}" opacity=".9"/>'
            f'<path d="M-14 -18 v14" stroke="{W}" stroke-width="5" stroke-linecap="round"/>')
def u2():
    b=plinth()
    U=22; gb=246; gh=5*U
    def glass(xc,n,col):
        x=xc-32; w=64
        g=f'<rect x="{x}" y="{gb-n*U}" width="{w}" height="{n*U}" rx="0" fill="{col}"/>'
        g+=f'<path d="M{x} {gb-n*U} q{w/4} -5 {w/2} 0 t{w/2} 0" fill="{col}" class="a wob"/>'
        g+=''.join(f'<path d="M{x+4} {gb-i*U} h14" stroke="{INK}" stroke-width="2.5" stroke-linecap="round" opacity=".55"/>' for i in range(1,5))
        g+=f'<path class="o" d="M{x} {gb-gh-10} V{gb-8} q0 8 8 8 h{w-16} q8 0 8 -8 V{gb-gh-10}" fill="{W}" fill-opacity=".25"/>'
        g+=f'<path d="M{x+w-12} {gb-gh+4} v{gh-30}" stroke="{W}" stroke-width="5" stroke-linecap="round" opacity=".8"/>'
        return g
    # streams
    b+=f'<path class="flow" d="M192 68 Q180 100 178 {gb-2*U}" fill="none" stroke="{OR}" stroke-width="7" stroke-linecap="round" stroke-dasharray="12 7"/>'
    b+=f'<path class="flow" d="M288 68 Q300 100 302 {gb-3*U}" fill="none" stroke="{SKY}" stroke-width="7" stroke-linecap="round" stroke-dasharray="12 7"/>'
    b+=glass(178,2,OR)+glass(302,3,SKY)
    b+=f'<g transform="translate(140 74) rotate(40)">{jug(GOLD,OR)}</g>'
    b+=f'<g transform="translate(340 74) scale(-1 1) rotate(40)">{jug(W,SKY)}</g>'
    b+=text(240,190,'2 : 3',34)
    # tape diagram
    tx=152; y=268-30
    b+=star(240,60,10)+star(60,150,8,W,1)+star(420,160,8,GOLD,2)
    b+=f'<circle cx="168" cy="{gb-2*U-14}" r="4" fill="{OR}" class="a bob" style="animation-duration:1.2s"/>'
    css=('.flow{animation:flow .8s linear infinite}@keyframes flow{to{stroke-dashoffset:-19}}'
         '.tilt{animation:tilt 4s ease-in-out infinite}@keyframes tilt{0%,100%{transform:rotate(0)}50%{transform:rotate(4deg)}}'
         '.wob{animation:wob 2s ease-in-out infinite}@keyframes wob{0%,100%{transform:scaleY(1)}50%{transform:scaleY(-1)}}')
    svg('math-6-u2','Ratios: juice and water poured in the ratio 2 : 3',
        'Two jugs pour into two identical glasses marked in equal parts. The orange juice glass fills to 2 parts and the water glass to 3 parts, showing the ratio 2 : 3.',b,css)

# ---------- U3 Unit rates & percentages ----------
def u3():
    b=plinth()
    # stall
    b+=f'<rect class="o" x="214" y="96" width="14" height="150" fill="{BRZ}"/><rect class="o" x="426" y="96" width="14" height="150" fill="{BRZ}"/>'
    aw=''
    for i in range(7):
        x=200+i*36
        aw+=f'<path class="o" d="M{x} 70 h36 v28 a18 14 0 0 1 -36 0z" fill="{OR if i%2==0 else CREAM}"/>'
    b+=f'<path class="o" d="M206 44 h240 l6 26 h-252z" fill="{VER}"/>'+aw
    b+=f'<rect class="o" x="204" y="190" width="246" height="56" rx="6" fill="{GOLD}"/>'
    b+=f'<path d="M214 204 h226" stroke="{BRZ}" stroke-width="3" opacity=".5"/>'
    # apples in crate
    for i,(x,y) in enumerate([(246,176),(270,176),(294,176)]):
        b+=f'<g class="a bob" style="animation-delay:{i*0.3}s"><circle class="o" cx="{x}" cy="{y}" r="12" fill="{VER}"/><path d="M{x} {y-12} q4 -8 10 -6" stroke="{INK}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M{x-5} {y-5} q-2 4 0 8" stroke="{W}" stroke-width="3" fill="none" stroke-linecap="round"/></g>'
    b+=f'<g class="a sw"><path d="M270 120 L270 136" stroke="{INK}" stroke-width="2.5"/><rect class="o" x="238" y="136" width="64" height="30" rx="7" fill="{W}"/>{text(270,158,"3 for $6",14)}</g>'
    # unit tag
    b+=f'<g class="a sw" style="animation-delay:-1s"><path d="M386 120 v16" stroke="{INK}" stroke-width="2.5"/><path class="o" d="M346 136 h78 v30 h-78 l-10 -15z" fill="{BAM}"/><circle cx="346" cy="151" r="3.5" fill="{W}"/>{text(386,157,"$2 each",14)}</g>'
    b+=f'<circle class="o" cx="378" cy="176" r="12" fill="{VER}"/><path d="M378 164 q4 -8 10 -6" stroke="{INK}" stroke-width="3" fill="none"/>'
    b+=f'<path d="M314 154 l18 0" stroke="{INK}" stroke-width="3" stroke-linecap="round"/><path d="M326 148 l7 6 -7 6" fill="none" stroke="{INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'
    # speedometer
    cx,cy,R=110,196,70
    b+=f'<rect class="o" x="{cx-12}" y="{cy}" width="24" height="50" fill="{BLUE}"/>'
    b+=f'<path class="o" d="M{cx-R} {cy} A{R} {R} 0 0 1 {cx+R} {cy} Z" fill="{CREAM}"/>'
    arcs=[(180,240,JADE),(240,300,GOLD),(300,360,VER)]
    for a0,a1,cl in arcs:
        r=R-12; p0=(cx+r*math.cos(math.radians(a0)),cy+r*math.sin(math.radians(a0))); p1=(cx+r*math.cos(math.radians(a1)),cy+r*math.sin(math.radians(a1)))
        b+=f'<path d="M{p0[0]:.1f} {p0[1]:.1f} A{r} {r} 0 0 1 {p1[0]:.1f} {p1[1]:.1f}" fill="none" stroke="{cl}" stroke-width="10"/>'
    for i,lab in enumerate(['0','30','60','90','120']):
        a=math.radians(180+i*45); x=cx+(R-28)*math.cos(a); y=cy+(R-28)*math.sin(a)+(-2 if i in (0,4) else 5)
        b+=f'<text x="{x:.1f}" y="{y:.1f}" font-size="12" text-anchor="middle" font-family="{FONT}" font-weight="800" fill="{INK}">{lab}</text>'
    b+=f'<g class="needle"><path class="o" d="M{cx-4} {cy} L{cx} {cy-54} L{cx+4} {cy}z" fill="{VER}"/></g><circle class="o" cx="{cx}" cy="{cy}" r="7" fill="{INK}"/>'
    b+=text(cx,cy+28,'km/h',16)
    # percent sticker
    b+=f'<g class="a spin"><circle class="o" cx="196" cy="58" r="26" fill="{BAM}" stroke-dasharray="6 3"/></g>{text(196,64,"-25%",15)}'
    b+=star(40,90,9)+star(460,206,8,W,1.3)+star(160,30,7,GOLD,2)
    css=('.needle{transform-box:view-box;transform-origin:110px 196px;animation:nd 5s ease-in-out infinite}@keyframes nd{0%,100%{transform:rotate(-20deg)}50%{transform:rotate(8deg)}}'
         '.sw{transform-origin:50% 0;animation:sw 3s ease-in-out infinite}@keyframes sw{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}'
         '.spin{animation:sp 12s linear infinite}@keyframes sp{to{transform:rotate(360deg)}}')
    svg('math-6-u3','Unit rates and percentages: a market stall and a speedometer',
        'A fruit stall price tag reads 3 for $6, which becomes the unit rate $2 each. A speedometer needle sweeps in km per hour and a sticker shows 25 percent off.',b,css)

# ---------- U4 Dividing fractions ----------
def u4():
    b=plinth()
    r=56; n=0
    for pc in [(150,190),(330,190)]:
        cx,cy=pc
        b+=f'<circle cx="{cx}" cy="{cy+5}" r="{r+8}" fill="{INK}" opacity=".15"/><circle class="o" cx="{cx}" cy="{cy}" r="{r+8}" fill="{BRZ}"/>'
        for q in range(4):
            a0=math.radians(q*90-90+2); a1=math.radians(q*90+2); am=(a0+a1)/2
            dx,dy=4*math.cos(am),4*math.sin(am)
            sx,sy=cx+dx,cy+dy
            p0=(sx+r*math.cos(a0+0.02),sy+r*math.sin(a0+0.02)); p1=(sx+r*math.cos(a1-0.05),sy+r*math.sin(a1-0.05))
            path=f'M{sx:.1f} {sy:.1f}L{p0[0]:.1f} {p0[1]:.1f}A{r} {r} 0 0 1 {p1[0]:.1f} {p1[1]:.1f}Z'
            crust=f'M{p0[0]:.1f} {p0[1]:.1f}A{r} {r} 0 0 1 {p1[0]:.1f} {p1[1]:.1f}'
            pep=''.join(f'<circle cx="{sx+rr*math.cos(am+o):.1f}" cy="{sy+rr*math.sin(am+o):.1f}" r="6" fill="{VER}"/>' for rr,o in [(22,-0.25),(40,0.25)])
            lx,ly=sx+33*math.cos(am-0.32),sy+33*math.sin(am-0.32)
            n+=1
            num=f'<circle cx="{lx:.1f}" cy="{ly:.1f}" r="9" fill="{W}" stroke="{INK}" stroke-width="2"/><text x="{lx:.1f}" y="{ly+4.5:.1f}" font-size="13" text-anchor="middle" font-family="{FONT}" font-weight="800" fill="{INK}">{n}</text>'
            b+=(f'<g class="a sl" style="--dx:{dx*3:.1f}px;--dy:{dy*3:.1f}px;animation-delay:{(n-1)*0.5}s">'
                f'<path class="o" d="{path}" fill="{GOLD}"/><path d="{crust}" fill="none" stroke="{OR}" stroke-width="5" opacity=".9"/>{pep}{num}</g>')
    b+=text(150,104,'2',30)+text(196,104,'÷',30)+frac(232,93,'1','4',24)+text(282,104,'=',30)+text(326,104,'8',34,fill=OR)
    b+=text(150,80,'',1)
    b+=star(50,80,10)+star(430,90,8,W,1)+star(240,200,8,GOLD,2)
    css='.sl{animation:sl 4s ease-in-out infinite both}@keyframes sl{0%,30%,100%{transform:translate(0,0)}12%,20%{transform:translate(var(--dx),var(--dy)) scale(1.06)}}'
    svg('math-6-u4','Dividing fractions: how many quarters in 2 pizzas?',
        'Two pizzas are each cut into quarters and the slices are counted one by one, 1 to 8, showing that 2 divided by one quarter equals 8.',b,css)

# ---------- U5 Base ten ----------
def u5():
    b=plinth()
    u=9; fx,fy=62,100
    # flat
    b+=f'<rect x="{fx+5}" y="{fy+5}" width="{10*u}" height="{10*u}" rx="4" fill="{INK}" opacity=".2"/><rect class="o" x="{fx}" y="{fy}" width="{10*u}" height="{10*u}" rx="4" fill="{OR}"/>'
    b+=''.join(f'<path d="M{fx+i*u} {fy+2}v{10*u-4}M{fx+2} {fy+i*u}h{10*u-4}" stroke="{INK}" stroke-width="1.2" opacity=".45"/>' for i in range(1,10))
    # rods
    for k in range(2):
        x=176+k*24
        b+=f'<g class="a bob" style="animation-delay:{k*0.4}s"><rect class="o" x="{x}" y="{fy}" width="{u+2}" height="{10*u}" rx="3" fill="{SKY}"/>'+''.join(f'<path d="M{x+1} {fy+i*u}h{u}" stroke="{INK}" stroke-width="1.2" opacity=".45"/>' for i in range(1,10))+'</g>'
    for k in range(3):
        b+=f'<g class="a hop" style="animation-delay:{k*0.35}s"><rect class="o" x="{236+k*20}" y="{fy+10*u-u-4}" width="{u+4}" height="{u+4}" rx="2.5" fill="{VER}"/></g>'
    b+=text(fx+5*u,fy+10*u+26,'1',18)+text(200,fy+10*u+26,'0.2',18)+text(256,fy+10*u+26,'0.03',18)
    # number
    b+=(f'<text class="t" x="168" y="86" font-size="40" text-anchor="middle"><tspan style="fill:{OR}">1</tspan><tspan>.</tspan>'
        f'<tspan style="fill:{SKY}">2</tspan><tspan style="fill:{VER}">3</tspan></text>')
    # tape measure
    cx,cy=410,200
    tl=210
    ticks=''.join(f'<path d="M{cx-12-i*10} 242 v{-9 if i%5==0 else -5}" stroke="{INK}" stroke-width="2"/>' for i in range(1,tl//10))
    b+=f'<g class="tape"><rect class="o" x="{cx-tl-10}" y="226" width="{tl}" height="16" fill="{GOLD}"/>{ticks}<rect class="o" x="{cx-tl-16}" y="222" width="8" height="24" rx="2" fill="{INK}"/></g>'
    b+=f'<circle class="o" cx="{cx}" cy="{cy}" r="44" fill="{VER}"/><circle class="o" cx="{cx}" cy="{cy}" r="18" fill="{CREAM}"/><g class="a spin"><path d="M{cx-9} {cy}h18M{cx} {cy-9}v18" stroke="{INK}" stroke-width="3" stroke-linecap="round"/></g>'
    b+=f'<path d="M{cx-30} {cy-22} a36 36 0 0 1 20 -12" stroke="{W}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>'
    b+=star(40,60,9)+star(300,60,8,W,1)+star(450,100,7,GOLD,2)
    css=('.hop{animation:hop 2.4s ease-in-out infinite}@keyframes hop{0%,60%,100%{transform:translateY(0)}30%{transform:translateY(-14px)}}'
         '.tape{transform-box:fill-box;transform-origin:100% 50%;animation:tp 6s ease-in-out infinite}@keyframes tp{0%,100%{transform:scaleX(.55)}50%{transform:scaleX(1)}}'
         '.spin{animation:sp 6s ease-in-out infinite alternate}@keyframes sp{to{transform:rotate(-270deg)}}')
    svg('math-6-u5','Arithmetic in base ten: place value blocks for 1.23',
        'A hundred flat worth 1, two rods worth 0.1 each and three small cubes worth 0.01 each build the decimal 1.23, beside a measuring tape that pulls out and rolls back.',b,css)

# ---------- U6 Expressions & equations (balance) ----------
def blocks(x, y, n, col, s=22):
    return ''.join(f'<rect class="o" x="{x+i*(s+2)}" y="{y-s}" width="{s}" height="{s}" rx="4" fill="{col}"/>' for i in range(n))
def bag(x,y,col=OR,lab='x'):
    return (f'<path class="o" d="M{x-18} {y} q-6 -30 10 -36 l-6 -8 h28 l-6 8 q16 6 10 36z" fill="{col}"/>'
            f'<path d="M{x-8} {y-44} h16" stroke="{INK}" stroke-width="3"/>' + text(x,y-10,lab,20,fill=W))
def balance(left, right, cls_beam='beam', y0=96):
    b=''
    b+=f'<path class="o" d="M196 248 h88 l-14 -22 h-60z" fill="{BLUE}"/><rect class="o" x="232" y="{y0}" width="16" height="132" fill="{BRZ}"/>'
    b+=f'<g class="{cls_beam}"><rect class="o" x="104" y="{y0-6}" width="272" height="12" rx="6" fill="{GOLD}"/></g>'
    b+=f'<circle class="o" cx="240" cy="{y0}" r="11" fill="{VER}"/><circle cx="240" cy="{y0}" r="3.5" fill="{INK}"/>'
    def pan(xc,items,cls):
        return (f'<g class="{cls}"><path d="M{xc} {y0} L{xc-52} {y0+80} M{xc} {y0} L{xc+52} {y0+80}" stroke="{INK}" stroke-width="2.5"/>'
                f'<circle class="o" cx="{xc}" cy="{y0}" r="5" fill="{CREAM}"/>{items}'
                f'<path class="o" d="M{xc-62} {y0+80} h124 q-8 18 -32 18 h-60 q-24 0 -32 -18z" fill="{CREAM}"/></g>')
    return b, pan
def u6():
    b=plinth()
    base,pan=balance(None,None)
    b+=base.replace('<g class="beam">','<g class="beam"><!--b-->')
    L=f'{bag(92,176)}'+blocks(120,176,2,GOLD)
    R=blocks(332,176,3,GOLD)+blocks(344,152,2,GOLD)
    b+=pan(110,L,'pl')+pan(370,R,'pr')
    b+=text(240,52,'x + 2 = 5',30)
    b+=f'<g class="a pop2">{text(240,82,"x = 3",18,fill=JADE)}</g>'
    b+=star(60,70,9)+star(420,60,8,W,1)+star(300,215,7,GOLD,2)
    css=('.beam{transform-box:view-box;transform-origin:240px 96px;animation:bm 6s ease-in-out infinite}'
         '@keyframes bm{0%,100%{transform:rotate(-7deg)}20%{transform:rotate(5deg)}35%{transform:rotate(-2.5deg)}48%,85%{transform:rotate(0)}}'
         '.pl{animation:pl 6s ease-in-out infinite}@keyframes pl{0%,100%{transform:translateY(16px)}20%{transform:translateY(-11px)}35%{transform:translateY(6px)}48%,85%{transform:translateY(0)}}'
         '.pr{animation:pr 6s ease-in-out infinite}@keyframes pr{0%,100%{transform:translateY(-16px)}20%{transform:translateY(11px)}35%{transform:translateY(-6px)}48%,85%{transform:translateY(0)}}'
         '.pop2{animation:p2 6s ease-in-out infinite both}@keyframes p2{0%,45%,92%,100%{transform:scale(0)}55%,85%{transform:scale(1)}}')
    svg('math-6-u6','Expressions and equations: a balance scale',
        'A balance holds a bag of x and 2 blocks on one side and 5 blocks on the other. It wobbles, then settles level, showing x + 2 = 5 so x = 3.',b,css)

# ---------- U7 Rational numbers ----------
def u7():
    b=plinth(fill=GOLD)
    U=26; z=140; nx=48
    # water
    wv='M76 %d'%z + ''.join(' q10 -7 20 0 t20 0' for _ in range(8)) + f' V246 q0 12 -12 12 H88 q-12 0 -12 -12 Z'
    b+=f'<path class="o" d="{wv}" fill="{SKY}"/>'
    b+=f'<path d="M78 {z+2*U} H394 V246 q0 10 -10 10 H88 q-10 0 -10 -10Z" fill="{BLUE}" opacity=".55"/>'
    b+=f'<path d="M76 248 q60 -16 120 -4 t120 -2 t76 -8 V252 H76z" fill="{GOLD}" opacity=".9"/>'
    # sun
    b+=f'<g class="a spin"><circle cx="352" cy="52" r="30" fill="{GOLD}" opacity=".5"/>'+''.join(f'<path d="M{352+30*math.cos(a):.1f} {52+30*math.sin(a):.1f} L{352+40*math.cos(a):.1f} {52+40*math.sin(a):.1f}" stroke="{GOLD}" stroke-width="5" stroke-linecap="round"/>' for a in [i*math.pi/4 for i in range(8)])+'</g>'
    b+=f'<circle class="o" cx="352" cy="52" r="20" fill="{GOLD}"/>'
    # number line
    b+=f'<path class="o" d="M{nx} {z-4*U-8} V{z+4*U+4}" fill="none"/>'
    for v in range(-4,5):
        y=z-v*U
        b+=f'<path d="M{nx-6} {y} h12" stroke="{INK}" stroke-width="3" stroke-linecap="round"/>'
        if v%2==0:
            lab = '0' if v==0 else ('+%d'%v if v>0 else '−%d'%-v)
            b+=text(nx-12,y+6,lab,15,anchor='end')
    b+=f'<path class="o" d="M{nx-7} {z-4*U-6} l7 -12 7 12z" fill="{INK}"/>'
    b+=f'<path d="M{nx+8} {z} H76" stroke="{INK}" stroke-width="2.5" stroke-dasharray="3 5"/>'
    # boat at 0
    boat=(f'<path class="o" d="M262 {z-2} h64 l-12 18 h-40z" fill="{VER}"/><path class="o" d="M292 {z-4} V{z-54}" fill="none"/>'
          f'<path class="o" d="M296 {z-52} l26 34 h-26z" fill="{W}"/>')
    b+=f'<g class="a rock">{boat}</g>'
    # bird +3
    b+=f'<g class="a bob"><path class="o" d="M150 {z-3*U} q10 -12 20 0 q10 -12 20 0" fill="none"/></g>'
    # diver at -3
    dy=z+3*U
    diver=(f'<ellipse class="o" cx="190" cy="{dy}" rx="30" ry="11" fill="{OR}"/><circle class="o" cx="226" cy="{dy-4}" r="12" fill="{PEACH}"/>'
           f'<rect class="o" x="222" y="{dy-12}" width="16" height="10" rx="4" fill="{SKY}"/><path class="o" d="M162 {dy-2} l-20 -10 4 14 z" fill="{JADE}"/>'
           f'<rect class="o" x="176" y="{dy-22}" width="30" height="11" rx="5" fill="{GOLD}"/>')
    b+=f'<g class="a bob" style="animation-duration:5s">{diver}</g>'
    for i,(x,r) in enumerate([(240,4),(246,6),(238,3.5)]):
        b+=f'<circle class="bub" cx="{x}" cy="{dy-22}" r="{r}" fill="none" stroke="{W}" stroke-width="2.5" style="animation-delay:{i*0.8}s"/>'
    # fish -1
    b+=f'<g class="a swim"><path class="o" d="M330 {z+U+10} q20 -16 40 0 q-20 16 -40 0z M330 {z+U+10} l-12 -9 v18z" fill="{GOLD}"/><circle cx="360" cy="{z+U+7}" r="2.5" fill="{INK}"/></g>'
    # thermometer
    tx=448
    b+=f'<rect class="o" x="{tx-9}" y="{z-4*U}" width="18" height="{8*U+6}" rx="9" fill="{W}"/><circle class="o" cx="{tx}" cy="{z+4*U+14}" r="14" fill="{VER}"/>'
    b+=f'<rect x="{tx-4}" y="{z+2*U}" width="8" height="{2*U+14}" fill="{VER}"/>'
    b+=f'<path d="M{tx-9} {z} h18" stroke="{INK}" stroke-width="3"/>'+text(tx-12,z+2*U+5,'−2°',14,anchor='end')
    b+=star(110,40,9)+star(220,60,7,W,1)+star(330,72,7,GOLD,2)
    css=('.spin{animation:sp 20s linear infinite}@keyframes sp{to{transform:rotate(360deg)}}'
         '.rock{animation:rk 4s ease-in-out infinite}@keyframes rk{0%,100%{transform:rotate(-4deg) translateY(0)}50%{transform:rotate(4deg) translateY(3px)}}'
         '.bub{animation:bu 2.4s ease-in infinite;opacity:0}@keyframes bu{0%{transform:translateY(0);opacity:0}20%{opacity:1}100%{transform:translateY(-50px);opacity:0}}'
         '.swim{animation:sw 6s ease-in-out infinite}@keyframes sw{0%,100%{transform:translateX(0)}50%{transform:translateX(-30px)}}')
    svg('math-6-u7','Rational numbers: above and below sea level',
        'A vertical number line runs from +4 to −4 with sea level at 0. A boat floats at 0, a bird flies at +3, a diver swims at −3 and a thermometer reads −2 degrees.',b,css)

# ---------- U8 Data sets: balloon dot plot ----------
def u8():
    b=plinth()
    ax=232; sp=36; X=lambda v:62+sp*v
    counts={2:1,3:2,4:4,5:5,6:3,7:2,8:1}
    cols=[OR,SKY,JADE,VER,GOLD,BAM,PEACH]
    k=0
    for v,c in counts.items():
        for j in range(c):
            x=X(v); y=ax-24-j*30; col=cols[(v+j)%7]
            b+=(f'<g class="a bob" style="animation-delay:{-(k*0.37)%4:.2f}s;animation-duration:3.5s">'
                f'<path class="o" d="M{x} {y-13} c10 0 14 8 14 13 c0 9 -8 14 -14 14 c-6 0 -14 -5 -14 -14 c0 -5 4 -13 14 -13z" fill="{col}"/>'
                f'<path d="M{x-6} {y-6} q2 -5 6 -6" stroke="{W}" stroke-width="3" fill="none" stroke-linecap="round"/>'
                f'<path d="M{x} {y+14} l-3 4 h6z" fill="{INK}"/></g>')
            k+=1
    b+=f'<path class="o" d="M{X(1)-18} {ax} H{X(9)+18}" fill="none"/>'
    for v in range(1,10):
        b+=f'<path d="M{X(v)} {ax-5} v10" stroke="{INK}" stroke-width="3" stroke-linecap="round"/>'+text(X(v),ax+26,str(v),16)
    b+=f'<circle class="o" cx="{X(5)}" cy="{ax+20}" r="13" fill="{GOLD}"/>'+text(X(5),ax+26,'5',16)
    b+=star(60,60,9)+star(420,80,8,W,1.1)+star(400,150,6,GOLD,2)
    svg('math-6-u8','Data distributions: a dot plot of balloons',
        'Eighteen balloons are stacked as dots above a number line from 1 to 9, forming a mound-shaped distribution that peaks at 5. A marker sits at the median, 5.',b)

if __name__=="__main__":
    for f in [u1,u2,u3,u4,u5,u6,u7,u8]: f()
