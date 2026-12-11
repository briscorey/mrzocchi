window.MZX=window.MZX||{};window.MZX['m-abs-diver']=function(el,api){
//@KIT
el.classList.add('mzx-m-abs-diver');
var A=6,B=-9,cx=240;
head(el,T('A balloon and a diver. Drag them up and down. Absolute value is the distance from sea level (0), so it is never negative.'));
var svg=mksvg(el,480,396,T('Vertical number line with sea level at zero'));
function Y(v){return 200-v*17.5}
var df=S(svg,'defs'),gr=S(df,'linearGradient',{id:'mzxAbsSea',x1:0,y1:0,x2:0,y2:1});S(gr,'stop',{offset:0,'stop-color':'#9ED8F2'});S(gr,'stop',{offset:1,'stop-color':'#2C6E91'});
S(svg,'path',{d:'M0 200 q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 V396 H0Z',fill:'url(#mzxAbsSea)',opacity:.75});
tx(svg,12,192,T('sea level'),{'font-size':13});
var ax=S(svg,'g');S(ax,'line',{x1:cx,y1:Y(10.6),x2:cx,y2:Y(-10.6),stroke:INK,'stroke-width':3});
for(var v=-10;v<=10;v++){var y=Y(v);S(ax,'line',{x1:cx-(v%5?5:9),y1:y,x2:cx+(v%5?5:9),y2:y,stroke:INK,'stroke-width':v?2:3.5});if(v%5===0)tx(ax,cx+(v?-14:-14),y+5,fmt(v,0),{'text-anchor':'end','font-size':13})}
var dl=S(svg,'g');
function tok(col,lab,x){var g=S(svg,'g',{'class':'k-hd'});var ln=S(g,'line',{x1:0,y1:0,x2:cx-x,y2:0,stroke:col,'stroke-width':2.5,'stroke-dasharray':'5 4'});
var body=S(g,'g');if(lab==='A'){S(body,'path',{d:'M0 6 L-5 15 H5Z',fill:C.bronze,stroke:INK,'stroke-width':2});S(body,'ellipse',{cx:0,cy:-8,rx:15,ry:17,fill:col,stroke:INK,'stroke-width':3})}else{S(body,'circle',{cx:0,cy:0,r:16,fill:C.peach,stroke:INK,'stroke-width':3});S(body,'rect',{x:-12,y:-7,width:24,height:10,rx:4,fill:C.sky,stroke:INK,'stroke-width':2.5});S(body,'path',{d:'M14 -2 V-22',stroke:INK,'stroke-width':3.5,'stroke-linecap':'round'})}
S(g,'rect',{x:-26,y:-28,width:52,height:52,fill:'transparent'});var t=tx(g,x<cx?-28:28,6,'',{'text-anchor':x<cx?'end':'start','font-size':18});return{g:g,t:t,x:x}}
var TA=tok(C.gold,'A',120),TB=tok(C.red,'B',360);
keys(TA.g,T('Balloon height'),function(x,y){A=cl(A+(y||x),-10,10);draw()});keys(TB.g,T('Diver height'),function(x,y){B=cl(B+(y||x),-10,10);draw()});
drag(svg,TA.g,function(q){A=cl(Math.round((200-q.y)/17.5),-10,10);draw()});drag(svg,TB.g,function(q){B=cl(Math.round((200-q.y)/17.5),-10,10);draw()});
var out=H(el,'div','mzx-row');out.style.justifyContent='center';var oA=H(out,'span','mzx-out'),oB=H(out,'span','mzx-out');
var cmp=H(el,'p','k-eq');
var tk=task(el,T('Put the balloon and the diver at the <b>same distance</b> from sea level, on <b>opposite sides</b>.'));
note(el,T('Opposite numbers, like 7 and −7, are the same distance from 0, so they have the same absolute value. A lower number can still have a bigger absolute value: −9 < 6 but |−9| > |6|.'));
function bar(v,x,col){if(!v)return;S(dl,'rect',{x:x-5,y:Math.min(Y(0),Y(v)),width:10,height:Math.abs(v)*17.5,rx:4,fill:col,stroke:INK,'stroke-width':2})}
function draw(){dl.innerHTML='';bar(A,cx-52,C.gold);bar(B,cx+26,C.red);
[[TA,A],[TB,B]].forEach(function(o){o[0].g.setAttribute('transform','translate('+o[0].x+','+Y(o[1])+')');o[0].t.textContent=fmt(o[1],0)+' m';o[0].g.setAttribute('aria-valuenow',o[1])});
oA.innerHTML=T('Balloon')+': |'+fmt(A,0)+'| = <b style="color:#90610C">'+Math.abs(A)+'</b> m';oB.innerHTML=T('Diver')+': |'+fmt(B,0)+'| = <b style="color:#C23A1A">'+Math.abs(B)+'</b> m';
var s1=A<B?'<':A>B?'>':'=',s2=Math.abs(A)<Math.abs(B)?'<':Math.abs(A)>Math.abs(B)?'>':'=';
cmp.innerHTML=fmt(A,0)+' '+s1+' '+fmt(B,0)+' &nbsp;·&nbsp; |'+fmt(A,0)+'| '+s2+' |'+fmt(B,0)+'|'+(Math.abs(A)>Math.abs(B)?' → '+T('the balloon is further from sea level'):Math.abs(A)<Math.abs(B)?' → '+T('the diver is further from sea level'):' → '+T('same distance'));
if(A!==0&&A===-B)tk.win(T('Opposites!')+' |'+fmt(A,0)+'| = |'+fmt(B,0)+'| = '+Math.abs(A))}
draw()};
