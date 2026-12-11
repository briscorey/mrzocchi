from lib import *

def u1():
    b=plinth()
    g=20; X0,Y0,X1,Y1=50,34,430,248
    b+=f'<rect class="o" x="{X0}" y="{Y0}" width="{X1-X0}" height="{Y1-Y0}" rx="16" fill="{CREAM}"/>'
    b+=''.join(f'<path d="M{x} {Y0+3}V{Y1-3}" stroke="{SKY}" stroke-width="1.2" opacity=".5"/>' for x in range(X0+10,X1,g))
    b+=''.join(f'<path d="M{X0+3} {y}H{X1-3}" stroke="{SKY}" stroke-width="1.2" opacity=".5"/>' for y in range(Y0+16,Y1,g))
    F=[(0,0),(3,0),(3,1),(1,1),(1,2),(2,2),(2,3),(1,3),(1,4),(0,4)]
    def poly(ox,oy,fn=lambda x,y:(x,y)):
        return 'M'+' L'.join(f'{fn(ox+x*g,oy+y*g)[0]:.0f} {fn(ox+x*g,oy+y*g)[1]:.0f}' for x,y in F)+'Z'
    ox,oy=80,56
    orig=poly(ox,oy)
    refl=poly(ox,oy,lambda x,y:(480-x,y))
    tv=(80,96)
    tran=poly(ox+tv[0],oy+tv[1])
    qx,qy=400,156
    rot=poly(ox,oy,lambda x,y:(qx+(y-qy),qy-((480-x)-qx)))
    b+=f'<path d="M240 {Y0+6} V{Y1-6}" stroke="{INK}" stroke-width="3" stroke-dasharray="8 7" stroke-linecap="round"/>'
    b+=f'<path class="o" d="{tran}" fill="{GOLD}"/><path class="o" d="{refl}" fill="{JADE}"/><path class="o" d="{rot}" fill="{SKY}"/><path class="o" d="{orig}" fill="{OR}"/>'
    gh=f'fill="{W}" fill-opacity=".45" stroke="{INK}" stroke-width="2.5" stroke-dasharray="6 5" stroke-linejoin="round"'
    b+=f'<path class="g1" d="{orig}" {gh} opacity="0"/><path class="g2" d="{orig}" {gh} opacity="0"/><path class="g3" d="{refl}" {gh} opacity="0"/>'
    b+=f'<circle class="o" cx="{qx}" cy="{qy}" r="6" fill="{VER}" style="stroke-width:2.5"/>'
    b+=star(30,40,10)+star(456,60,9,GOLD,1)+star(456,230,8,W,2)
    css=('.g1,.g2,.g3{animation-duration:7s;animation-timing-function:ease-in-out;animation-iteration-count:infinite}'
         f'.g1{{animation-name:g1}}@keyframes g1{{0%,15%{{transform:translate(0,0);opacity:0}}20%{{opacity:1}}55%,82%{{transform:translate({tv[0]}px,{tv[1]}px);opacity:1}}92%,100%{{transform:translate({tv[0]}px,{tv[1]}px);opacity:0}}}}'
         '.g2{transform-box:view-box;transform-origin:240px 150px;animation-name:g2}@keyframes g2{0%,15%{transform:scaleX(1);opacity:0}20%{opacity:1}55%,82%{transform:scaleX(-1);opacity:1}92%,100%{transform:scaleX(-1);opacity:0}}'
         f'.g3{{transform-box:view-box;transform-origin:{qx}px {qy}px;animation-name:g3}}@keyframes g3{{0%,15%{{transform:rotate(0);opacity:0}}20%{{opacity:1}}55%,82%{{transform:rotate(-90deg);opacity:1}}92%,100%{{transform:rotate(-90deg);opacity:0}}}}')
    svg('math-8-u1','Rigid transformations: slide, flip and turn',
        'On a grid, an orange F shape has three congruent images: a gold copy slid by a translation, a jade copy reflected in a dashed mirror line, and a sky-blue copy rotated 90 degrees about a red point. Dashed ghost copies glide, flip and turn into place.',b,css)

def u2():
    b=plinth()
    x0,y0=60,236; rn,rs=40,20; N=8
    st=f'M{x0} 250 V{y0}'+''.join(f' H{x0+rn*(i+1)} V{y0-rs*(i+1)}' for i in range(N-1))+f' H{x0+rn*N} V250Z'
    b+=f'<path class="o" d="{st}" fill="{GOLD}"/>'
    b+=''.join(f'<path d="M{x0+rn*i+4} {y0-rs*i+6} H{x0+rn*(i+1)-4}" stroke="{BRZ}" stroke-width="3" stroke-linecap="round" opacity=".5"/>' for i in range(N))
    lx1,ly1=x0+rn*(N+0.4),y0-rs*(N+0.4)
    b+=f'<path class="o" d="M{x0-10} {y0+5} L{lx1} {ly1}" fill="none" style="stroke:{BLUE}" stroke-width="5"/>'
    # small triangle at step 0
    def tri(i,k,fill,extra=''):
        ax,ay=x0+rn*i,y0-rs*i
        return f'<path d="M{ax} {ay} H{ax+rn*k} V{ay-rs*k}Z" fill="{fill}" stroke="{INK}" stroke-width="3" stroke-linejoin="round" {extra}/>'
    b+=tri(0,1,VER)+text(x0+rn/2,y0+20,'2',15)+text(x0+rn+9,y0-4,'1',15,anchor='start')
    i0=3
    b+=f'<g class="dil">{tri(i0,1,PEACH)}</g>'
    b+=tri(i0,3,'none','stroke-dasharray="7 6"')
    ax,ay=x0+rn*i0,y0-rs*i0
    b+=text(ax+1.5*rn*1,ay+20,'6',16)+text(ax+3*rn+10,ay-1.5*rs+6,'3',16,anchor='start')
    b+=f'<circle class="o" cx="{ax}" cy="{ay}" r="5" fill="{INK}"/>'
    b+=f'<g class="a bob"><rect class="o" x="60" y="50" width="120" height="64" rx="14" fill="{CREAM}"/>{frac(96,82,"1","2",20)}{text(122,88,"=",20)}{frac(150,82,"3","6",20)}</g>'
    # climber
    cx,cy=x0+rn*(N-1)+26,y0-rs*(N-1)
    b+=f'<g class="a hop"><circle class="o" cx="{cx}" cy="{cy-14}" r="13" fill="{OR}"/><circle cx="{cx+4}" cy="{cy-17}" r="2.5" fill="{INK}"/><circle cx="{cx-4}" cy="{cy-17}" r="2.5" fill="{INK}"/><path d="M{cx-4} {cy-10} q4 4 8 0" stroke="{INK}" stroke-width="2" fill="none"/></g>'
    b+=star(450,40,10)+star(260,70,8,W,1)+star(30,150,7,GOLD,2)
    css=('.dil{transform-box:fill-box;transform-origin:0 100%;animation:dl 6s ease-in-out infinite}@keyframes dl{0%,15%{transform:scale(1)}55%,85%{transform:scale(3)}100%{transform:scale(1)}}'
         '.hop{animation:hp 1.6s ease-in-out infinite}@keyframes hp{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}')
    svg('math-8-u2','Similarity and slope: slope triangles on a staircase',
        'A straight line runs along the noses of a staircase. A small slope triangle with run 2 and rise 1 grows by a scale factor of 3 into a similar triangle with run 6 and rise 3, showing the slope stays 1/2 = 3/6.',b,css)

def axes(ox,oy,w,h,xs,ys,xl,yl):
    s=f'<rect x="{ox}" y="{oy-h}" width="{w}" height="{h}" rx="6" fill="{CREAM}" opacity=".4"/>'
    for i,l in xl: s+=f'<path d="M{ox+i*xs} {oy} V{oy-h}" stroke="{W}" stroke-width="2" opacity=".6"/>'+text(ox+i*xs,oy+20,str(l),14)
    for j,l in yl: s+=f'<path d="M{ox} {oy-j*ys} H{ox+w}" stroke="{W}" stroke-width="2" opacity=".6"/>'+text(ox-9,oy-j*ys+5,str(l),14,anchor='end')
    s+=f'<path class="o" d="M{ox} {oy-h-8} V{oy} H{ox+w+8}" fill="none"/>'
    return s

def u3():
    b=plinth()
    ox,oy,xs,ys=70,234,44,19
    b+=axes(ox,oy,6*xs,9*ys,xs,ys,[(i,i) for i in range(1,7)],[(j,j) for j in range(2,10,2)])
    P=lambda x,y:(ox+x*xs,oy-y*ys)
    a=P(0,2); c=P(6,8); L=math.dist(a,c)
    b+=f'<path class="draw" d="M{a[0]} {a[1]} L{c[0]} {c[1]}" stroke="{INK}" stroke-width="11" stroke-linecap="round" stroke-dasharray="{L:.0f} 400"/>'
    b+=f'<path class="draw" d="M{a[0]} {a[1]} L{c[0]} {c[1]}" stroke="{OR}" stroke-width="6" stroke-linecap="round" stroke-dasharray="{L:.0f} 400"/>'
    p1=P(2,4); p2=P(3,5)
    b+=f'<path d="M{p1[0]} {p1[1]} H{p2[0]} V{p2[1]}" fill="none" stroke="{JADE}" stroke-width="4" stroke-dasharray="6 5" stroke-linecap="round"/>'
    b+=text((p1[0]+p2[0])/2,p1[1]+18,'1',14,fill=JADE)+text(p2[0]+8,(p1[1]+p2[1])/2+5,'1',14,fill=JADE,anchor='start')
    for i in range(0,7):
        x,y=P(i,i+2); b+=f'<g class="a pt" style="animation-delay:{0.35+i*0.64:.2f}s"><circle class="o" cx="{x}" cy="{y}" r="6" fill="{GOLD}"/></g>'
    b+=star(a[0],a[1],13,VER,0)
    b+=text(150,56,'y = x + 2',24)
    # plant
    px=400; base=232
    top=base-8-8*ys; lo=base-8-2*ys
    b+=f'<g class="grow"><path d="M{px} {base-8} V{top}" stroke="{INK}" stroke-width="10" stroke-linecap="round"/><path d="M{px} {base-8} V{top}" stroke="{JADE}" stroke-width="4.5" stroke-linecap="round"/></g>'
    for sgn,y in [(1,base-22),(-1,base-34)]:
        b+=f'<path class="o" d="M{px} {y} q{sgn*24} -14 {sgn*30} 4 q{-sgn*16} 10 {-sgn*30} -4z" fill="{BAM}" style="stroke-width:2.5"/>'
    b+=f'<g class="head"><path class="o" d="M{px} {top+6} q24 -14 30 4 q-16 10 -30 -4z" fill="{BAM}" style="stroke-width:2.5"/>'+''.join(f'<circle class="o" cx="{px+9*math.cos(t):.1f}" cy="{top+9*math.sin(t):.1f}" r="6" fill="{PEACH}" style="stroke-width:2"/>' for t in [i*math.pi*2/5 for i in range(5)])+f'<circle class="o" cx="{px}" cy="{top}" r="6" fill="{GOLD}" style="stroke-width:2"/></g>'
    b+=f'<path class="o" d="M{px-30} {base-14} h60 l-8 32 h-44z" fill="{VER}"/><rect class="o" x="{px-34}" y="{base-20}" width="68" height="12" rx="4" fill="{OR}"/>'
    b+=star(440,40,9,GOLD,1)+star(30,60,8,W,2)
    css=(f'.draw{{animation:dw 7s ease-in-out infinite}}@keyframes dw{{0%,5%{{stroke-dashoffset:{L:.0f}}}60%,90%{{stroke-dashoffset:0;opacity:1}}98%{{opacity:0}}100%{{stroke-dashoffset:{L:.0f};opacity:0}}}}'
         '.grow{transform-box:fill-box;transform-origin:50% 100%;animation:gw 7s ease-in-out infinite}@keyframes gw{0%,5%{transform:scaleY(.25)}60%,90%{transform:scaleY(1)}100%{transform:scaleY(.25)}}'
         f'.head{{animation:hd 7s ease-in-out infinite}}@keyframes hd{{0%,5%{{transform:translateY({6*ys}px)}}60%,90%{{transform:translateY(0)}}100%{{transform:translateY({6*ys}px)}}}}'
         '.pt{animation:pt 7s ease-out infinite both}@keyframes pt{0%{transform:scale(0)}6%{transform:scale(1.3)}10%,85%{transform:scale(1)}95%,100%{transform:scale(0)}}')
    svg('math-8-u3','Linear relationships: a line and a growing plant',
        'The graph of y = x + 2 draws itself from its starting value of 2 on the y-axis, rising 1 for every 1 across, while a plant in a pot grows taller at the same steady rate.',b,css)

def u4():
    b=plinth()
    ox,oy,xs,ys=70,236,48,19
    b+=axes(ox,oy,6*xs,10*ys,xs,ys,[(i,i) for i in range(1,7)],[(j,j) for j in range(2,11,2)])
    P=lambda x,y:(ox+x*xs,oy-y*ys)
    A0,A1=P(0,2),P(6,8); B0,B1=P(0.5,0),P(5.5,10)
    b+=f'<path class="o" d="M{A0[0]} {A0[1]} L{A1[0]} {A1[1]}" style="stroke:{INK}" stroke-width="11"/><path d="M{A0[0]} {A0[1]} L{A1[0]} {A1[1]}" stroke="{OR}" stroke-width="6" stroke-linecap="round"/>'
    b+=f'<path class="o" d="M{B0[0]} {B0[1]} L{B1[0]} {B1[1]}" style="stroke:{INK}" stroke-width="11"/><path d="M{B0[0]} {B0[1]} L{B1[0]} {B1[1]}" stroke="{BLUE}" stroke-width="6" stroke-linecap="round"/>'
    I=P(3,5)
    b+=f'<g class="ta"><circle class="o" cx="{I[0]-6}" cy="{I[1]+8}" r="9" fill="{GOLD}"/></g><g class="tb"><circle class="o" cx="{I[0]+6}" cy="{I[1]+8}" r="9" fill="{SKY}"/></g>'
    k=13; kk=k*0.4
    b+=f'<g class="a burst"><path class="o" d="M{I[0]} {I[1]-k-6} L{I[0]+kk} {I[1]-kk} L{I[0]+k+6} {I[1]} L{I[0]+kk} {I[1]+kk} L{I[0]} {I[1]+k+6} L{I[0]-kk} {I[1]+kk} L{I[0]-k-6} {I[1]} L{I[0]-kk} {I[1]-kk}Z" fill="{GOLD}"/></g>'
    b+=text(I[0]-14,I[1]-20,'(3, 5)',18,anchor='end')
    b+=text(A1[0]+6,A1[1]+24,'y = x + 2',15,fill=OR,anchor='end',halo=CREAM)
    b+=text(B1[0]+10,B1[1]+8,'y = 2x − 1',15,fill=BLUE,anchor='start')
    b+=star(450,90,9)+star(40,50,8,W,1)+star(450,200,7,GOLD,2)
    ta=(A0[0]-I[0]+6,A0[1]-I[1]-8); tb=(B0[0]-I[0]-6,B0[1]-I[1]-8)
    css=(f'.ta{{animation:ta 6s ease-in-out infinite}}@keyframes ta{{0%,10%{{transform:translate({ta[0]}px,{ta[1]}px);opacity:1}}55%,85%{{transform:translate(0,0);opacity:1}}95%{{transform:translate(0,0);opacity:0}}100%{{transform:translate({ta[0]}px,{ta[1]}px);opacity:0}}}}'
         f'.tb{{animation:tb 6s ease-in-out infinite}}@keyframes tb{{0%,10%{{transform:translate({tb[0]}px,{tb[1]}px);opacity:1}}55%,85%{{transform:translate(0,0);opacity:1}}95%{{transform:translate(0,0);opacity:0}}100%{{transform:translate({tb[0]}px,{tb[1]}px);opacity:0}}}}'
         '.burst{animation:bs 6s ease-in-out infinite}@keyframes bs{0%,50%{transform:scale(.6) rotate(0)}60%{transform:scale(1.5) rotate(45deg)}70%,100%{transform:scale(1) rotate(45deg)}}')
    svg('math-8-u4','Systems of equations: two lines meet at a star',
        'The lines y = x + 2 and y = 2x − 1 are graphed. A dot travels along each line and both arrive at the same point, (3, 5), where a star bursts: the solution of the system.',b,css)

def u5():
    b=plinth()
    mx,my,mw,mh=56,118,150,118
    b+=f'<path class="o" d="M{mx+30} {my} l-14 -40 h70 l-14 40z" fill="{SKY}"/>'
    b+=f'<rect class="o" x="{mx}" y="{my}" width="{mw}" height="{mh}" rx="14" fill="{OR}"/>'
    b+=f'<path class="o" d="M{mx+mw} {my+mh-40} h44 l12 30 h-56z" fill="{BRZ}"/>'
    b+=f'<rect class="o" x="{mx+16}" y="{my+14}" width="{mw-32}" height="40" rx="8" fill="{CREAM}"/>'+text(mx+mw/2,my+42,'×2 + 1',22)
    def gear(x,y,r,col,cls):
        teeth=''.join(f'<rect x="{x-4}" y="{y-r-6}" width="8" height="10" rx="2" fill="{col}" stroke="{INK}" stroke-width="2.5" transform="rotate({a} {x} {y})"/>' for a in range(0,360,45))
        return f'<g class="a {cls}">{teeth}<circle class="o" cx="{x}" cy="{y}" r="{r}" fill="{col}"/><circle class="o" cx="{x}" cy="{y}" r="{r*0.35:.1f}" fill="{CREAM}" style="stroke-width:2.5"/></g>'
    b+=gear(mx+42,my+84,16,GOLD,'cw')+gear(mx+82,my+90,12,BAM,'ccw')
    b+=f'<circle class="o" cx="{mx+126}" cy="{my+78}" r="6" fill="{VER}"/>'
    b+=f'<g class="in"><circle class="o" cx="{mx+65}" cy="48" r="16" fill="{W}"/>{text(mx+65,55,"3",20)}</g>'
    b+=f'<g class="out"><circle class="o" cx="{mx+mw+30}" cy="{my+mh-46}" r="16" fill="{GOLD}"/>{text(mx+mw+30,my+mh-39,"7",20)}</g>'
    # solids
    r=26; h=52; gy=244
    cyx=272
    b+=f'<g class="a bob" style="animation-delay:-.6s"><path class="o" d="M{cyx-r} {gy-h} L{cyx} {gy-2*h+h} L{cyx+r} {gy-h}" fill="none"/></g>' if False else ''
    cone=f'<path class="o" d="M{cyx-r} {gy} L{cyx} {gy-h} L{cyx+r} {gy}Z" fill="{GOLD}"/><path class="o" d="M{cyx-r} {gy} a{r} 8 0 0 0 {2*r} 0" fill="{GOLD}"/>'
    sx=346
    sph=f'<circle class="o" cx="{sx}" cy="{gy-r}" r="{r}" fill="{SKY}"/><path d="M{sx-r} {gy-r} a{r} 8 0 0 0 {2*r} 0" fill="none" stroke="{INK}" stroke-width="2.5"/><path d="M{sx-12} {gy-r-14} q6 -8 14 -8" stroke="{W}" stroke-width="4" fill="none" stroke-linecap="round"/>'
    cx2=420
    cyl=f'<path class="o" d="M{cx2-r} {gy-h} V{gy} a{r} 8 0 0 0 {2*r} 0 V{gy-h}" fill="{JADE}"/><ellipse class="o" cx="{cx2}" cy="{gy-h}" rx="{r}" ry="8" fill="{BAM}"/>'
    b+=f'<g class="a bob">{cone}</g><g class="a bob" style="animation-delay:-1.3s">{sph}</g><g class="a bob" style="animation-delay:-2.6s">{cyl}</g>'
    b+=text(cyx,gy-h-22,'1',22,fill=OR)+text(sx,gy-h-22,'2',22,fill=OR)+text(cx2,gy-h-22,'3',22,fill=OR)
    b+=text(309,gy-h-24,':',22)+text(383,gy-h-24,':',22)
    b+=star(30,60,9)+star(250,60,9,W,1)+star(460,90,8,GOLD,2)
    css=('.cw{animation:cw 4s linear infinite}@keyframes cw{to{transform:rotate(360deg)}}.ccw{animation:cw 3s linear infinite reverse}'
         '.in{animation:in 4s ease-in infinite both}@keyframes in{0%{transform:translateY(-20px);opacity:0}15%{opacity:1}55%{transform:translateY(40px);opacity:1}62%,100%{transform:translateY(46px);opacity:0}}'
         '.out{animation:ot 4s ease-out infinite both}@keyframes ot{0%,50%{transform:translate(-30px,-6px);opacity:0}60%{opacity:1}85%{transform:translate(0,0);opacity:1}100%{transform:translate(0,0);opacity:0}}')
    svg('math-8-u5','Functions and volume: an input-output machine and three solids',
        'A function machine with turning gears takes in 3, applies times 2 plus 1, and sends out 7. Beside it a cone, a sphere and a cylinder with the same radius and height have volumes in the ratio 1 : 2 : 3.',b,css)

def u6():
    b=plinth()
    ox,oy,w,h=92,232,300,176
    b+=f'<rect x="{ox}" y="{oy-h}" width="{w}" height="{h}" rx="6" fill="{CREAM}" opacity=".45"/>'
    b+=f'<path class="o" d="M{ox} {oy-h-6} V{oy} H{ox+w+6}" fill="none"/>'
    pts=[(0.06,0.12),(0.12,0.24),(0.18,0.15),(0.25,0.33),(0.3,0.26),(0.37,0.42),(0.42,0.36),(0.5,0.5),(0.55,0.44),(0.6,0.62),(0.66,0.55),(0.72,0.7),(0.78,0.66),(0.84,0.82),(0.9,0.76),(0.95,0.9)]
    cols=[OR,BLUE,VER,JADE]
    for i,(x,y) in enumerate(pts):
        b+=f'<g class="a pt" style="animation-delay:{i*0.18:.2f}s"><circle class="o" cx="{ox+x*w:.0f}" cy="{oy-y*h:.0f}" r="7" fill="{cols[i%4]}" style="stroke-width:2.5"/></g>'
    # least squares
    n=len(pts); mx=sum(p[0] for p in pts)/n; my=sum(p[1] for p in pts)/n
    m=sum((p[0]-mx)*(p[1]-my) for p in pts)/sum((p[0]-mx)**2 for p in pts); c=my-m*mx
    x0,x1=0.02,0.99
    a=(ox+x0*w,oy-(m*x0+c)*h); e=(ox+x1*w,oy-(m*x1+c)*h); L=math.dist(a,e)
    b+=f'<path class="fit" d="M{a[0]:.0f} {a[1]:.0f} L{e[0]:.0f} {e[1]:.0f}" stroke="{INK}" stroke-width="5" stroke-linecap="round" stroke-dasharray="{L:.0f} 600" opacity=".85"/>'
    # sun on x-axis end
    sx,sy=ox+w+28,oy+2
    b+=f'<g class="a spin">'+''.join(f'<path d="M{sx+14*math.cos(t):.1f} {sy+14*math.sin(t):.1f} L{sx+21*math.cos(t):.1f} {sy+21*math.sin(t):.1f}" stroke="{INK}" stroke-width="3" stroke-linecap="round"/>' for t in [i*math.pi/4 for i in range(8)])+'</g>'
    b+=f'<circle class="o" cx="{sx}" cy="{sy}" r="10" fill="{GOLD}"/>'
    # ice cream on y axis
    ix,iy=ox-38,oy-h+20
    b+=f'<g class="a bob"><path class="o" d="M{ix-12} {iy} L{ix} {iy+30} L{ix+12} {iy}Z" fill="{GOLD}"/><circle class="o" cx="{ix}" cy="{iy-6}" r="13" fill="{PEACH}"/><circle class="o" cx="{ix+3}" cy="{iy-20}" r="9" fill="{CREAM}"/><circle cx="{ix+6}" cy="{iy-31}" r="4" fill="{VER}" stroke="{INK}" stroke-width="2"/></g>'
    b+=f'<path d="M{ox-14} {oy-h+60} v80" stroke="{INK}" stroke-width="3" stroke-linecap="round"/><path d="M{ox-20} {oy-h+66} l6 -8 6 8" fill="none" stroke="{INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'
    b+=star(440,60,10)+star(60,250,7,W,1)+star(250,40,7,GOLD,2)
    css=('.pt{animation:pt 8s ease-out infinite both}@keyframes pt{0%{transform:scale(0)}5%{transform:scale(1.35)}8%,90%{transform:scale(1)}97%,100%{transform:scale(0)}}'
         f'.fit{{animation:ft 8s ease-in-out infinite}}@keyframes ft{{0%,40%{{stroke-dashoffset:{L:.0f}}}65%,90%{{stroke-dashoffset:0;opacity:.85}}97%,100%{{stroke-dashoffset:0;opacity:0}}}}'
         '.spin{animation:sp 10s linear infinite}@keyframes sp{to{transform:rotate(360deg)}}')
    svg('math-8-u6','Associations in data: a scatter plot with a line of fit',
        'Dots appear one by one on a scatter plot of temperature (sun) against ice cream sales, rising together in a positive association, then a line of best fit draws through them.',b,css)

def sup(base,exp,x,y,size=18,fill=INK,anchor='start'):
    return (f'<text class="t" x="{x}" y="{y}" font-size="{size}" text-anchor="{anchor}" style="fill:{fill}">{base}'
            f'<tspan dy="-{size*0.45:.0f}" font-size="{size*0.65:.0f}">{exp}</tspan></text>')
def u7():
    b=plinth(fill=CREAM)
    # ladder of powers
    lx=70; ys=[226,176,126,76]
    b+=f'<path class="o" d="M{lx} 240 V50" fill="none" stroke-width="4"/>'
    for i,y in enumerate(ys):
        b+=f'<path class="o" d="M{lx-8} {y} h16" fill="none"/>'+sup('10',str(i+1),lx+16,y+6,20)
        if i<3:
            b+=text(lx-14,y-20,'×10',13,fill=OR,anchor='end')
    # planet
    b+=f'<circle class="o" cx="410" cy="88" r="34" fill="{PEACH}"/><ellipse cx="410" cy="88" rx="58" ry="12" fill="none" stroke="{INK}" stroke-width="7" transform="rotate(-18 410 88)"/><ellipse cx="410" cy="88" rx="58" ry="12" fill="none" stroke="{GOLD}" stroke-width="3.5" transform="rotate(-18 410 88)"/><path d="M380 78 a34 34 0 0 1 60 -14" fill="{PEACH}" stroke="{INK}" stroke-width="3"/>'
    b+=f'<circle cx="398" cy="96" r="5" fill="{VER}" opacity=".5"/><circle cx="420" cy="104" r="3" fill="{VER}" opacity=".5"/>'
    # launch pad & smoke
    b+=f'<g class="a puff">'+''.join(f'<circle class="o" cx="{x}" cy="{y}" r="{r}" fill="{W}"/>' for x,y,r in [(205,250,14),(230,246,18),(258,250,13),(284,250,11)])+'</g>'
    # streaks
    for i,x in enumerate([180,320,300,200]):
        b+=f'<path class="sk" d="M{x} 40 v26" stroke="{W}" stroke-width="4" stroke-linecap="round" opacity=".8" style="animation-delay:{i*0.45}s"/>'
    rk=(f'<path class="o" d="M236 186 l-18 26 h14z M264 186 l18 26 h-14z" fill="{VER}"/>'
        f'<path class="o" d="M250 76 q-22 26 -22 80 v40 h44 v-40 q0 -54 -22 -80z" fill="{CREAM}"/>'
        f'<path class="o" d="M228 170 h44 v26 h-44z" fill="{BLUE}"/><circle class="o" cx="250" cy="130" r="12" fill="{SKY}"/><path d="M244 124 q4 -4 9 -3" stroke="{W}" stroke-width="3" fill="none" stroke-linecap="round"/>'
        f'<path class="o" d="M241 100 q9 -14 18 0z" fill="{VER}"/>'
        f'<path class="o" d="M250 196 v22" fill="none" stroke-width="8"/>')
    fl=f'<path class="o" d="M238 204 q12 46 12 46 q0 0 12 -46z" fill="{GOLD}" style="stroke-width:2.5"/><path d="M245 206 q5 24 5 24 q0 0 5 -24z" fill="{W}"/>'
    b+=f'<g class="fly"><g class="a flame">{fl}</g>{rk}</g>'
    b+=sup('3 × 10','8',320,206,20,fill=BLUE)
    b+=star(150,60,10)+star(340,40,8,W,1)+star(460,170,8,GOLD,2)+star(130,150,7,W,0.5)
    css=('.fly{animation:fy 4s ease-in-out infinite}@keyframes fy{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}'
         '.flame{transform-origin:50% 0;animation:fl .35s ease-in-out infinite alternate}@keyframes fl{to{transform:scaleY(.72) scaleX(1.1)}}'
         '.sk{animation:sk 1.8s linear infinite;opacity:0}@keyframes sk{0%{transform:translateY(-10px);opacity:0}20%{opacity:.8}100%{transform:translateY(130px);opacity:0}}'
         '.puff{animation:pf 3s ease-in-out infinite}@keyframes pf{0%,100%{transform:scale(1)}50%{transform:scale(1.1)}}')
    svg('math-8-u7','Exponents and scientific notation: a rocket and powers of ten',
        'A rocket blasts off beside a ladder of powers of ten, 10 to the 1 up to 10 to the 4, where each rung is times 10. A label shows 3 × 10 to the 8 in scientific notation.',b,css)

def u8():
    b=plinth()
    u=18; C=(150,174); A=(150,174-3*u); B=(150+4*u,174)
    n=(3*u,-4*u)
    A2=(A[0]+n[0],A[1]+n[1]); B2=(B[0]+n[0],B[1]+n[1])
    def sq(pts,col,cells,cls,d):
        p0,p1,p2,p3=pts
        s=f'<g class="a {cls}" style="animation-delay:{d}s"><path class="o" d="M{p0[0]} {p0[1]} L{p1[0]} {p1[1]} L{p2[0]} {p2[1]} L{p3[0]} {p3[1]}Z" fill="{col}"/>'
        for k in range(1,cells):
            t=k/cells
            a=(p0[0]+(p1[0]-p0[0])*t,p0[1]+(p1[1]-p0[1])*t); bb=(p3[0]+(p2[0]-p3[0])*t,p3[1]+(p2[1]-p3[1])*t)
            c=(p0[0]+(p3[0]-p0[0])*t,p0[1]+(p3[1]-p0[1])*t); dd=(p1[0]+(p2[0]-p1[0])*t,p1[1]+(p2[1]-p1[1])*t)
            s+=f'<path d="M{a[0]:.1f} {a[1]:.1f} L{bb[0]:.1f} {bb[1]:.1f} M{c[0]:.1f} {c[1]:.1f} L{dd[0]:.1f} {dd[1]:.1f}" stroke="{INK}" stroke-width="1.5" opacity=".4"/>'
        cx=sum(p[0] for p in pts)/4; cy=sum(p[1] for p in pts)/4
        s+=text(cx,cy+8,str(cells*cells),22)+'</g>'
        return s
    b+=sq([A,(A[0]-3*u,A[1]),(C[0]-3*u,C[1]),C],SKY,3,'p',0)
    b+=sq([C,B,(B[0],B[1]+4*u),(C[0],C[1]+4*u)],GOLD,4,'p',1.2)
    b+=sq([A,B,B2,A2],PEACH,5,'p',2.4)
    b+=f'<path class="o" d="M{A[0]} {A[1]} L{B[0]} {B[1]} L{C[0]} {C[1]}Z" fill="{W}"/>'
    b+=f'<path d="M{C[0]} {C[1]-12} h12 v12" fill="none" stroke="{INK}" stroke-width="2.5"/>'
    b+=text(C[0]+10,(A[1]+C[1])/2+12,'3',14,anchor='start',fill=BLUE)+text((C[0]+B[0])/2+4,C[1]-6,'4',14,fill=BRZ)+text((A[0]+B[0])/2+6,(A[1]+B[1])/2+2,'5',14,fill=VER)
    b+=f'<g class="a bob"><rect class="o" x="300" y="150" width="160" height="88" rx="16" fill="{CREAM}"/>'
    b+=(f'<text class="t" x="380" y="184" font-size="22" text-anchor="middle"><tspan style="fill:{BLUE}">9</tspan> + <tspan style="fill:{BRZ}">16</tspan> = <tspan style="fill:{VER}">25</tspan></text>')
    b+=(f'<text class="t" x="380" y="222" font-size="22" text-anchor="middle">a<tspan dy="-8" font-size="14">2</tspan><tspan dy="8"> + b</tspan><tspan dy="-8" font-size="14">2</tspan><tspan dy="8"> = c</tspan><tspan dy="-8" font-size="14">2</tspan></text></g>')
    b+=star(40,60,10)+star(300,80,9,W,1)+star(450,110,8,GOLD,2)
    css='.p{animation:pp 3.6s ease-in-out infinite}@keyframes pp{0%,30%,100%{transform:scale(1)}12%{transform:scale(1.07)}}'
    svg('math-8-u8','Pythagoras: squares on a 3-4-5 right triangle',
        'Squares built on the sides of a right triangle with sides 3, 4 and 5 contain 9, 16 and 25 unit squares, showing 9 + 16 = 25, or a squared plus b squared equals c squared.',b,css)

if __name__=='__main__':
    for f in [u1,u2,u3,u4,u5,u6,u7,u8]: f()
