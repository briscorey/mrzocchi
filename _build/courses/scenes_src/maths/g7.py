from lib import *
from g6 import balance, bag, blocks

def house(x,y,s):
    # house with bottom-left at (x,y), unit s (width 4s)
    return (f'<rect class="o" x="{x}" y="{y-3*s}" width="{4*s}" height="{3*s}" fill="{GOLD}"/>'
            f'<path class="o" d="M{x-0.5*s} {y-3*s} L{x+2*s} {y-5*s} L{x+4.5*s} {y-3*s}Z" fill="{VER}"/>'
            f'<rect class="o" x="{x+1.5*s}" y="{y-1.6*s}" width="{s}" height="{1.6*s}" fill="{BRZ}"/>'
            f'<rect class="o" x="{x+0.4*s}" y="{y-2.4*s}" width="{0.8*s}" height="{0.8*s}" fill="{SKY}"/>'
            f'<rect class="o" x="{x+2.8*s}" y="{y-2.4*s}" width="{0.8*s}" height="{0.8*s}" fill="{SKY}"/>')

def u1():
    b=plinth()
    # map
    b+=f'<path class="o" d="M48 96 L108 82 L168 96 L228 82 V232 L168 246 L108 232 L48 246Z" fill="{CREAM}"/>'
    b+=f'<path d="M108 82 V232 M168 96 V246" stroke="{INK}" stroke-width="2" opacity=".35"/>'
    b+=f'<path class="o" d="M70 130 q20 -24 52 -10 q30 -10 44 14 q30 6 20 40 q-6 28 -40 26 q-30 22 -58 0 q-30 -10 -18 -36 q-14 -20 0 -34z" fill="{BAM}"/>'
    b+=f'<path d="M84 200 q30 -20 46 -48 t50 -20" fill="none" stroke="{VER}" stroke-width="3" stroke-dasharray="5 6" stroke-linecap="round"/>'
    b+=f'<path d="M176 126 l10 10 m0 -10 l-10 10" stroke="{VER}" stroke-width="4" stroke-linecap="round"/>'
    b+=house(120,172,5)
    b+=f'<path d="M64 224 h48" stroke="{INK}" stroke-width="4"/><path d="M64 224 h16" stroke="{W}" stroke-width="2"/><path d="M96 224 h16" stroke="{W}" stroke-width="2"/>'
    # magnifier
    mag=(f'<path class="o" d="M164 192 l26 26" stroke-width="12" style="stroke:{INK}"/><path d="M164 192 l26 26" stroke="{BRZ}" stroke-width="6" stroke-linecap="round"/>'
         f'<circle cx="132" cy="160" r="36" fill="{W}" opacity=".35"/><circle class="o" cx="132" cy="160" r="36" fill="none" stroke-width="6"/>'
         f'<circle cx="132" cy="160" r="36" fill="none" stroke="{SKY}" stroke-width="2.5"/><path d="M112 144 q8 -12 22 -12" stroke="{W}" stroke-width="5" fill="none" stroke-linecap="round"/>')
    b+=f'<g class="a hover">{mag}</g>'
    # rays + big house
    b+=f'<path d="M145 147 L370 96 M145 172 L370 246" stroke="{INK}" stroke-width="2.5" stroke-dasharray="3 7" stroke-linecap="round" opacity=".6"/>'
    b+=f'<g class="a grow">{house(310,246,15)}</g>'
    b+=f'<g class="a bob">{text(268,112,"×3",30,fill=OR)}</g>'
    b+=star(40,60,10)+star(440,70,9,W,1)+star(250,200,8,GOLD,2)
    css=('.hover{animation:hv 5s ease-in-out infinite}@keyframes hv{0%,100%{transform:translate(0,0)}50%{transform:translate(4px,-5px) rotate(-4deg)}}'
         '.grow{transform-origin:50% 100%;animation:gr 5s ease-in-out infinite}@keyframes gr{0%,100%{transform:scale(1)}50%{transform:scale(1.03)}}')
    svg('math-7-u1','Scale drawings: a map and a magnifier',
        'A magnifier hovers over a tiny house on a folded map. Dashed lines lead to the same house drawn three times larger, labelled times 3, showing a scale factor.',b,css)

def cyclist():
    w=lambda x:(f'<g class="a spin"><circle class="o" cx="{x}" cy="-12" r="11" fill="{CREAM}"/><path d="M{x-11} -12h22M{x} -23v22" stroke="{INK}" stroke-width="2"/></g>')
    return (w(-16)+w(16)+f'<path class="o" d="M-16 -12 L-4 -12 L8 -28 L16 -12 M-4 -12 L-8 -30 M8 -28 L-8 -28" fill="none" style="stroke:{VER}"/>'
            f'<path class="o" d="M-8 -30 L-2 -50 L10 -40 L8 -28" fill="none" style="stroke:{BLUE}" stroke-width="6"/><path class="o" d="M-8 -30 L-2 -50 L10 -40 L8 -28" fill="none" style="stroke:{BLUE}"/>'
            f'<circle class="o" cx="0" cy="-58" r="8" fill="{PEACH}"/><path class="o" d="M-9 -60 q9 -12 18 0z" fill="{OR}"/>')
def u2():
    b=plinth()
    ox,oy=76,236; ux,uy=56,15
    P=lambda x,y:(ox+x*ux,oy-y*uy)
    b+=f'<rect x="{ox}" y="{oy-160}" width="320" height="160" fill="{CREAM}" opacity=".35" rx="6"/>'
    for i in range(1,6):
        b+=f'<path d="M{P(i,0)[0]} {oy} V{oy-160}" stroke="{W}" stroke-width="2" opacity=".6"/>'
    for j in range(2,11,2):
        b+=f'<path d="M{ox} {P(0,j)[1]} H{ox+320}" stroke="{W}" stroke-width="2" opacity=".6"/>'
    b+=f'<path class="o" d="M{ox} {oy-168} V{oy} H{ox+326}" fill="none"/>'
    for i in range(1,6): b+=text(P(i,0)[0],oy+22,str(i),15)
    for j in range(2,11,2): b+=text(ox-10,P(0,j)[1]+5,str(j),15,anchor='end')
    x1,y1=P(5.5,11)
    b+=f'<path class="o" d="M{ox} {oy} L{x1} {y1}" fill="none" stroke-width="11"/><path d="M{ox} {oy} L{x1} {y1}" stroke="{OR}" stroke-width="6" stroke-linecap="round"/>'
    # unit rate triangle
    a=P(1,2); c=P(2,4)
    b+=f'<path class="o" d="M{a[0]} {a[1]} H{c[0]} V{c[1]}" fill="none" style="stroke:{JADE}" stroke-width="4" stroke-dasharray="7 6"/>'
    b+=text((a[0]+c[0])/2,a[1]+20,'1',15,fill=JADE)+text(c[0]+12,(a[1]+c[1])/2+5,'2',15,fill=JADE,anchor='start')
    for i in range(1,6):
        x,y=P(i,2*i); b+=f'<circle class="o" cx="{x}" cy="{y}" r="6" fill="{GOLD}"/>'
    ang=-math.degrees(math.atan2(2*uy,ux))
    sx,sy=P(0.4,0.8)
    b+=f'<g class="ride"><g transform="translate({sx:.1f} {sy:.1f}) rotate({ang:.1f})">{cyclist()}</g></g>'
    b+=star(ox,oy,12,GOLD,0.5)
    b+=text(150,74,'y = 2x',26)
    b+=star(430,60,10)+star(40,80,8,W,1)
    dx,dy=4*ux,-8*uy
    css=(f'.ride{{animation:rd 7s ease-in-out infinite}}@keyframes rd{{0%{{transform:translate(0,0);opacity:0}}6%{{opacity:1}}80%{{transform:translate({dx}px,{dy}px);opacity:1}}90%,100%{{transform:translate({dx}px,{dy}px);opacity:0}}}}'
         '.spin{animation:sp 1s linear infinite}@keyframes sp{to{transform:rotate(360deg)}}')
    svg('math-7-u2','Proportional relationships: a cyclist on y = 2x',
        'A cyclist rides up a straight line through the origin on a grid. Points at (1, 2), (2, 4) up to (5, 10) and a slope step of 1 across and 2 up show the constant rate y = 2x.',b,css)

def u3():
    b=plinth()
    d=60; C=math.pi*d; x0=66; gy=232; r=d/2
    b+=f'<path class="o" d="M{x0-16} {gy} H{x0+C+60}" fill="none"/>'
    b+=f'<rect class="unroll" x="{x0}" y="{gy-5}" width="{C:.1f}" height="10" rx="4" fill="{VER}" stroke="{INK}" stroke-width="2.5"/>'
    for i in range(4):
        b+=f'<path d="M{x0+i*d} {gy-8} v16" stroke="{INK}" stroke-width="3" stroke-linecap="round"/>'+text(x0+i*d,gy+28,str(i),16)
    px=x0+C
    b+=f'<path d="M{px:.1f} {gy-10} v20" stroke="{OR}" stroke-width="4" stroke-linecap="round"/>'+text(px+6,gy+28,'π',22,fill=OR,anchor='start')
    wheel=(f'<circle class="o" cx="{x0}" cy="{gy-r}" r="{r}" fill="{GOLD}"/><circle cx="{x0}" cy="{gy-r}" r="{r-8}" fill="{CREAM}"/>'
           + ''.join(f'<path d="M{x0} {gy-r} l{(r-8)*math.cos(a):.1f} {(r-8)*math.sin(a):.1f}" stroke="{BRZ}" stroke-width="3"/>' for a in [i*math.pi/3+math.pi/6 for i in range(6)])
           + f'<path d="M{x0} {gy-r-r+4} V{gy-4}" stroke="{BLUE}" stroke-width="4" stroke-linecap="round"/>'
           + f'<circle cx="{x0}" cy="{gy-r}" r="5" fill="{INK}"/><circle class="o" cx="{x0}" cy="{gy-4}" r="6" fill="{VER}" style="stroke-width:2"/>')
    b+=f'<g class="roll">{wheel}</g>'
        # formula card
    b+=f'<g class="a bob"><rect class="o" x="320" y="70" width="128" height="98" rx="14" fill="{CREAM}"/>'
    b+=text(384,104,'C = πd',24)+text(384,130,'d = 1',16,fill=BLUE)+text(384,152,'π ≈ 3.14',16,fill=OR)+'</g>'
    b+=star(40,70,10)+star(270,60,8,W,1)+star(452,196,8,GOLD,2)
    css=(f'.roll{{transform-box:fill-box;transform-origin:center;animation:rl 7s ease-in-out infinite}}'
         f'@keyframes rl{{0%,12%{{transform:translateX(0) rotate(0);opacity:1}}62%,88%{{transform:translateX({C:.1f}px) rotate(360deg);opacity:1}}96%{{transform:translateX({C:.1f}px) rotate(360deg);opacity:0}}97%{{transform:translateX(0);opacity:0}}100%{{opacity:1}}}}'
         f'.unroll{{transform-box:fill-box;transform-origin:0 50%;animation:ur 7s ease-in-out infinite}}'
         f'@keyframes ur{{0%,12%{{transform:scaleX(0)}}62%,92%{{transform:scaleX(1);opacity:1}}97%{{transform:scaleX(1);opacity:0}}100%{{transform:scaleX(0);opacity:0}}}}')
    svg('math-7-u3','Measuring circles: a wheel rolls out π',
        'A wheel with diameter 1 rolls one full turn along a number line. The red mark on its rim lands just past 3, at π, and the unrolled red strip shows that the circumference is π times the diameter.',b,css)

def u4():
    b=plinth()
    b+=f'<path class="o" d="M40 52 H240" fill="none" stroke-width="6" style="stroke:{BRZ}"/><path class="o" d="M40 52 H240" fill="none"/>'
    shirt=(f'<path class="o" d="M140 52 q0 -8 -6 -8" fill="none"/><path class="o" d="M100 82 L140 62 L180 82" fill="none"/>'
           f'<path class="o" d="M110 76 L82 92 L66 132 L92 142 L102 120 V222 H178 V120 L188 142 L214 132 L198 92 L170 76 Q140 100 110 76Z" fill="{SKY}"/>'
           f'<path d="M110 76 Q140 100 170 76" fill="none" stroke="{INK}" stroke-width="3"/><path d="M102 160 H178" stroke="{W}" stroke-width="10" opacity=".7"/><path d="M102 180 H178" stroke="{W}" stroke-width="10" opacity=".7"/>')
    b+=f'<g class="sway">{shirt}</g>'
    tag=(f'<path d="M184 130 L228 152" stroke="{INK}" stroke-width="2.5"/><g transform="rotate(10 250 170)"><path class="o" d="M228 146 l12 -12 h60 v62 h-60 l-12 -12z" fill="{W}"/>'
         f'<circle cx="236" cy="165" r="3.5" fill="{INK}"/>{text(272,160,"$40",18)}<path d="M252 154 h40" stroke="{VER}" stroke-width="4" stroke-linecap="round"/>{text(272,186,"$30",20,fill=JADE)}</g>')
    b+=f'<g class="sw2">{tag}</g>'
    b+=f'<g class="a pulse"><path class="o" d="M{"".join(f"{"L" if i else ""}{330+40*(1 if i%2==0 else .78)*math.cos(i*math.pi/10):.1f} {84+40*(1 if i%2==0 else .78)*math.sin(i*math.pi/10):.1f}" for i in range(20))}Z" fill="{VER}"/>{text(330,91,"−25%",18,fill=W,halo=INK)}</g>'
    # percent bar
    bx,by,w=306,214,36
    for i in range(3):
        b+=f'<rect class="o" x="{bx+i*w}" y="{by}" width="{w}" height="26" rx="4" fill="{BAM}"/>'
    b+=f'<g class="drop"><rect class="o" x="{bx+3*w}" y="{by}" width="{w}" height="26" rx="4" fill="{PEACH}"/>{text(bx+3.5*w,by+18,"25",13)}</g>'
    b+=text(bx+1.5*w,by-10,'75%',20)
    b+=star(450,150,10)+star(40,180,8,W,1)+star(270,110,7,GOLD,2)
    css=('.sway{transform-box:view-box;transform-origin:140px 44px;animation:swy 5s ease-in-out infinite}@keyframes swy{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}'
         '.sw2{transform-box:view-box;transform-origin:184px 130px;animation:swy 3s ease-in-out infinite}'
         '.pulse{animation:pu 2.5s ease-in-out infinite}@keyframes pu{0%,100%{transform:rotate(-8deg) scale(1)}50%{transform:rotate(6deg) scale(1.08)}}'
         '.drop{animation:dr 5s ease-in infinite both}@keyframes dr{0%,40%{transform:translate(0,0);opacity:1}70%{transform:translate(18px,14px) rotate(18deg);opacity:0}71%{transform:translate(0,-20px);opacity:0}100%{transform:translate(0,0);opacity:1}}')
    svg('math-7-u4','Percentages: a sale tag',
        'A shirt on a rail swings with a tag showing $40 crossed out and $30, with a 25% off badge. A bar of four 25% blocks loses one block, leaving 75%.',b,css)

def u5():
    b=plinth()
    F=26; g0=160; bx=176
    b+=f'<rect class="o" x="100" y="{g0}" width="200" height="{3*F+12}" rx="10" fill="{BRZ}"/>'
    b+=''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{INK}" opacity=".25"/>' for x,y,r in [(118,180,4),(282,200,5),(126,226,3),(280,236,3)])
    b+=f'<rect class="o" x="140" y="{g0-3*F-14}" width="120" height="{3*F+14}" rx="4" fill="{CREAM}"/>'
    b+=f'<path class="o" d="M130 {g0-3*F-14} L200 {g0-3*F-44} L270 {g0-3*F-14}Z" fill="{VER}"/>'
    b+=f'<path class="o" d="M90 {g0} H310" fill="none" stroke-width="4"/>'
    b+=f'<path d="M96 {g0-3} q8 -10 16 0 q8 -10 16 0 M272 {g0-3} q8 -10 16 0 q8 -10 16 0" fill="{BAM}" stroke="{INK}" stroke-width="2.5"/>'
    b+=f'<rect x="{bx-2}" y="{g0-3*F-6}" width="48" height="{6*F+8}" fill="{INK}" opacity=".18"/>'
    for k in range(3,-4,-1):
        y=g0-k*F
        b+=f'<path d="M{bx-2} {y} h48" stroke="{INK}" stroke-width="2" opacity=".5"/>'
        lab=str(k) if k>=0 else '−%d'%-k
        b+=text(166,y-6,lab,14,anchor='end',fill=OR if k==0 else INK)
    for x in [150,224,240]:
        pass
    b+=f'<rect class="o" x="236" y="{g0-2*F-18}" width="14" height="14" rx="2" fill="{SKY}"/><rect class="o" x="236" y="{g0-F-18}" width="14" height="14" rx="2" fill="{SKY}"/>'
    car=(f'<rect class="o" x="{bx}" y="{g0-2*F-24}" width="44" height="24" rx="5" fill="{GOLD}"/>'
         f'<circle class="o" cx="{bx+15}" cy="{g0-2*F-14}" r="5" fill="{PEACH}" style="stroke-width:2"/><path d="M{bx+15} {g0-2*F-9} v7" stroke="{INK}" stroke-width="3"/>'
         f'<circle class="o" cx="{bx+30}" cy="{g0-2*F-14}" r="5" fill="{PEACH}" style="stroke-width:2"/><path d="M{bx+30} {g0-2*F-9} v7" stroke="{INK}" stroke-width="3"/>')
    b+=f'<g class="lift">{car}</g>'
    # arrow -5
    ax=330
    b+=f'<path class="o" d="M{ax} {g0-2*F-12} q22 {2.5*F} 0 {5*F-6}" fill="none" style="stroke:{VER}" stroke-width="4"/><path d="M{ax-8} {g0+3*F-24} l8 10 8 -12" fill="none" stroke="{VER}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'
    b+=text(ax+20,g0+8,'−5',22,fill=VER,anchor='start')
    b+=text(240,40,'2 + (−5) = −3',26)
    b+=star(60,90,10)+star(420,90,9,W,1)+star(420,200,7,GOLD,2)
    css=(f'.lift{{animation:lf 7s ease-in-out infinite}}@keyframes lf{{0%,18%{{transform:translateY(0)}}55%,80%{{transform:translateY({5*F}px)}}100%{{transform:translateY(0)}}}}')
    svg('math-7-u5','Rational number arithmetic: a lift going below ground',
        'A lift starts on floor 2 and travels down 5 floors past ground level 0 to floor −3 in the basement, showing 2 + (−5) = −3.',b,css)

def u6():
    b=plinth()
    base,pan=balance(None,None)
    b+=base
    L=bag(84,176)+bag(126,176,JADE)+blocks(146,176,1,GOLD)
    R=blocks(322,176,4,GOLD,20)+blocks(332,154,3,GOLD,20)
    b+=pan(110,L,'pl')+pan(370,R,'pr')
    b+=text(110,44,'2x + 1 > 7',24)
    # number line top right
    nx=290; s=24; ny=40
    b+=f'<path class="o" d="M{nx-8} {ny} H{nx+6*s+8}" fill="none"/>'
    for v in range(0,7):
        b+=f'<path d="M{nx+v*s} {ny-5} v10" stroke="{INK}" stroke-width="2.5"/>'+text(nx+v*s,ny+24,str(v),13)
    b+=f'<g class="shoot"><path d="M{nx+3*s} {ny} H{nx+6*s+14}" stroke="{OR}" stroke-width="6" stroke-linecap="round"/><path class="o" d="M{nx+6*s+8} {ny-9} l14 9 -14 9z" fill="{OR}"/></g>'
    b+=f'<circle class="o" cx="{nx+3*s}" cy="{ny}" r="7" fill="{W}"/>'
    b+=star(40,110,9)+star(450,120,8,W,1)+star(240,205,7,GOLD,2)
    t=-8; dy=130*math.sin(math.radians(8))
    css=(f'.beam{{transform-box:view-box;transform-origin:240px 96px;animation:bm 4s ease-in-out infinite}}'
         f'@keyframes bm{{0%,100%{{transform:rotate(-8deg)}}50%{{transform:rotate(-6deg)}}}}'
         f'.pl{{animation:pl 4s ease-in-out infinite}}@keyframes pl{{0%,100%{{transform:translateY({dy:.1f}px)}}50%{{transform:translateY({dy*0.75:.1f}px)}}}}'
         f'.pr{{animation:pr 4s ease-in-out infinite}}@keyframes pr{{0%,100%{{transform:translateY({-dy:.1f}px)}}50%{{transform:translateY({-dy*0.75:.1f}px)}}}}'
         '.shoot{transform-box:fill-box;transform-origin:0 50%;animation:sh 4s ease-in-out infinite}@keyframes sh{0%{transform:scaleX(.2)}50%,100%{transform:scaleX(1)}}')
    svg('math-7-u6','Inequalities: a tipped balance',
        'Two bags of x and 1 block outweigh 7 blocks, so the balance tips. A number line shows the solution x > 3 as an open circle at 3 with an arrow to the right.',b,css)

def u7():
    b=plinth()
    cx,cy,R=150,236,104
    b+=f'<path class="o" d="M{cx-R} {cy} A{R} {R} 0 0 1 {cx+R} {cy} Z" fill="{GOLD}" fill-opacity=".9"/>'
    b+=f'<path class="o" d="M{cx-R+22} {cy} A{R-22} {R-22} 0 0 1 {cx+R-22} {cy}" fill="{CREAM}" stroke-width="2"/>'
    for a in range(0,181,10):
        t=math.radians(a); l=12 if a%30==0 else 7
        b+=f'<path d="M{cx+R*math.cos(t):.1f} {cy-R*math.sin(t):.1f} L{cx+(R-l)*math.cos(t):.1f} {cy-(R-l)*math.sin(t):.1f}" stroke="{INK}" stroke-width="2"/>'
    for a in (30,60,90,120,150):
        t=math.radians(a); b+=f'<text x="{cx+(R-26)*math.cos(t):.1f}" y="{cy-(R-26)*math.sin(t)+4:.1f}" font-size="11" text-anchor="middle" font-family="{FONT}" font-weight="800" fill="{BRZ}">{a}</text>'
    ar=40; L=ar*2*math.pi/3
    ex,ey=cx+ar*math.cos(math.radians(120)),cy-ar*math.sin(math.radians(120))
    b+=f'<path class="arc" d="M{cx+ar} {cy} A{ar} {ar} 0 0 0 {ex:.1f} {ey:.1f}" fill="none" stroke="{VER}" stroke-width="7" stroke-dasharray="{L:.1f} 400" stroke-linecap="round"/>'
    b+=f'<path class="o" d="M{cx} {cy} H{cx+R+16}" fill="none" stroke-width="5"/>'
    ax2,ay2=cx+(R+16)*math.cos(math.radians(120)),cy-(R+16)*math.sin(math.radians(120))
    b+=f'<g class="arm"><path class="o" d="M{cx} {cy} L{ax2:.1f} {ay2:.1f}" fill="none" stroke-width="7"/><path d="M{cx} {cy} L{ax2:.1f} {ay2:.1f}" stroke="{JADE}" stroke-width="3" stroke-linecap="round"/></g>'
    b+=f'<circle class="o" cx="{cx}" cy="{cy}" r="7" fill="{VER}"/>'
    b+=f'<g class="lab">{text(cx+36,cy-50,"120°",18,fill=VER)}</g>'
    # prisms
    px,py,w,h,dx,dy=300,246,104,52,34,-22
    box=(f'<path class="o" d="M{px} {py-h} l{dx} {dy} h{w} l{-dx} {-dy}z" fill="{CREAM}"/>'
         f'<path class="o" d="M{px+w} {py-h} l{dx} {dy} v{h} l{-dx} {-dy}z" fill="{BLUE}"/>'
         f'<rect class="o" x="{px}" y="{py-h}" width="{w}" height="{h}" fill="{SKY}"/>')
    b+=box
    ty=py-h-6
    tri=(f'<path class="o" d="M{px+w/2} {ty-46} l{dx} {dy} L{px+w+dx} {ty+dy} L{px+w} {ty}Z" fill="{VER}"/>'
         f'<path class="o" d="M{px} {ty} L{px+w} {ty} L{px+w/2} {ty-46}Z" fill="{GOLD}"/>')
    b+=f'<g class="a bob">{tri}</g>'
    b+=star(40,80,10)+star(440,70,9,W,1)+star(270,130,7,GOLD,2)
    css=('.arm{transform-box:view-box;transform-origin:150px 236px;animation:am 6s ease-in-out infinite}'
         '@keyframes am{0%,10%{transform:rotate(120deg)}55%,88%{transform:rotate(0)}100%{transform:rotate(120deg)}}'
         f'.arc{{animation:ac 6s ease-in-out infinite}}@keyframes ac{{0%,10%{{stroke-dashoffset:{L:.1f}}}55%,88%{{stroke-dashoffset:0}}100%{{stroke-dashoffset:{L:.1f}}}}}'
         '.lab{animation:lb 6s ease-in-out infinite}@keyframes lb{0%,50%,95%,100%{opacity:0}58%,88%{opacity:1}}')
    svg('math-7-u7','Angles and prisms: a protractor and prism blocks',
        'A protractor arm sweeps open from 0 to 120 degrees as a red arc traces the angle. Beside it, a triangular prism bobs on top of a rectangular prism.',b,css)

def die(x,y,s,pips,col=W):
    pos={1:[(0,0)],3:[(-1,-1),(0,0),(1,1)],5:[(-1,-1),(1,-1),(0,0),(-1,1),(1,1)],6:[(-1,-1),(1,-1),(-1,0),(1,0),(-1,1),(1,1)]}
    q=s*0.27
    return (f'<rect class="o" x="{x-s/2}" y="{y-s/2}" width="{s}" height="{s}" rx="{s*0.2}" fill="{col}"/>'
            + ''.join(f'<circle cx="{x+i*q:.1f}" cy="{y+j*q:.1f}" r="{s*0.09:.1f}" fill="{INK}"/>' for i,j in pos[pips]))
def u8():
    b=plinth()
    cx,cy,R=150,150,74
    b+=f'<path class="o" d="M{cx-10} {cy+R-4} L{cx-26} 252 H{cx+26} L{cx+10} {cy+R-4}Z" fill="{BRZ}"/>'
    def sec(a0,a1,col):
        p0=(cx+R*math.cos(math.radians(a0)),cy+R*math.sin(math.radians(a0))); p1=(cx+R*math.cos(math.radians(a1)),cy+R*math.sin(math.radians(a1)))
        lg=1 if a1-a0>180 else 0
        return f'<path class="o" d="M{cx} {cy} L{p0[0]:.1f} {p0[1]:.1f} A{R} {R} 0 {lg} 1 {p1[0]:.1f} {p1[1]:.1f}Z" fill="{col}"/>'
    b+=sec(180,360,OR)+sec(0,90,GOLD)+sec(90,180,SKY)
    b+=f'<circle cx="{cx}" cy="{cy}" r="{R}" fill="none" stroke="{INK}" stroke-width="4"/>'
    b+=f'<g class="spin"><path class="o" d="M{cx-7} {cy+8} L{cx} {cy-R+12} L{cx+7} {cy+8}Z" fill="{CREAM}"/></g><circle class="o" cx="{cx}" cy="{cy}" r="8" fill="{INK}"/>'
    b+=f'<g class="a bob"><circle class="o" cx="{cx+86}" cy="{cy-62}" r="28" fill="{CREAM}"/>{frac(cx+86,cy-62,"1","2",20)}</g>'
    b+=text(cx+86,cy-98,'P',18,fill=OR)
    b+=f'<g class="a d1">{die(330,214,56,5)}</g><g class="a d2">{die(410,194,48,3,GOLD)}</g>'
    b+=f'<g class="a d3">{die(360,130,40,6,PEACH)}</g>'
    b+=star(50,60,10)+star(450,110,9,W,1)+star(280,90,7,GOLD,2)
    css=('.spin{transform-box:view-box;transform-origin:150px 150px;animation:sp 6s cubic-bezier(.15,.7,.2,1) infinite}@keyframes sp{0%{transform:rotate(0)}75%,100%{transform:rotate(1440deg)}}'
         '.d1{animation:d1 3s ease-in-out infinite}@keyframes d1{0%,100%{transform:rotate(-6deg)}50%{transform:translateY(-8px) rotate(6deg)}}'
         '.d2{animation:d1 3.6s ease-in-out infinite reverse}'
         '.d3{animation:d3 4s ease-in-out infinite}@keyframes d3{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-14px) rotate(90deg)}}')
    svg('math-7-u8','Probability: a spinner and dice',
        'A spinner, half orange and two quarters gold and sky, spins and settles on orange, with a badge showing P = 1/2. Three dice bob and tumble beside it.',b,css)

if __name__=="__main__":
    for f in [u1,u2,u3,u4,u5,u6,u7,u8]: f()
