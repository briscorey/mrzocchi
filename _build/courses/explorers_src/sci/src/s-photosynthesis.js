/* s-photosynthesis: light, CO2 and water sliders -> rate, glucose and O2, with the limiting factor (Grade 7) */
var K=kit(el,api,'s-photosynthesis',{vb:'0 0 480 300',
lead:T('A plant needs light, carbon dioxide and water to make glucose. Change each one and watch how fast the plant works.'),
alt:T('A potted plant in sunlight with three gauges for light, carbon dioxide and water.'),
task:T('The plant is working slowly. Find what is holding it back, then get it to 100% of its top speed.'),
notice:T('The input in shortest supply (the limiting factor) set the speed. Raising an input that was not limiting changed nothing. For every 1 glucose made, the plant used 6 CO₂ and 6 H₂O and released 6 O₂.'),
css:'.mzx-s-photosynthesis .ps-l{font-size:15px}.mzx-s-photosynthesis .ps-s{font-size:13px;fill:#6E5A48}.mzx-s-photosynthesis .ps-tag{font-size:10.5px;fill:#fff!important}@media (max-width:560px){.mzx-s-photosynthesis .ps-s{font-size:15px}.mzx-s-photosynthesis .ps-l{font-size:18px}}'});
var svg=K.svg,C=K.C,ink=C.ink,i;
var st={L:25,CO:420,W:80},made=0,started=false;
S('rect',{width:292,height:300,fill:'#EAF6FD'},svg);S('rect',{y:252,width:292,height:48,fill:'#D9C3A0'},svg);
var sun=S('g',{transform:'translate(46,46)'},svg),rays=S('g',{},sun);for(i=0;i<8;i++)S('line',{x1:0,y1:-30,x2:0,y2:-42,transform:'rotate('+i*45+')',stroke:ink,'stroke-width':3,'stroke-linecap':'round'},rays);
var sunc=S('circle',{r:24,stroke:ink,'stroke-width':3},sun);
var beams=S('g',{},svg);[[80,70,150,140],[70,86,120,170],[96,58,190,118]].forEach(function(b){S('line',{x1:b[0],y1:b[1],x2:b[2],y2:b[3],stroke:C.gold,'stroke-width':5,'stroke-linecap':'round','stroke-dasharray':'2 10'},beams)});
var gCO=S('g',{},svg),gO=S('g',{},svg);
// plant
S('path',{d:'M170 242V112',stroke:C.jade,'stroke-width':8,fill:'none'},svg);S('path',{d:'M170 242V112',stroke:ink,'stroke-width':2,fill:'none','stroke-dasharray':'0'},svg);
var LV=[[170,120,-1,-30],[170,150,1,20],[170,180,-1,30],[170,205,1,-10]],leaves=[];
LV.forEach(function(l){var g=S('g',{transform:'translate('+l[0]+','+l[1]+') scale('+l[2]+',1) rotate('+l[3]+')'},svg);leaves.push(S('path',{d:'M0 0C14 -22 46 -22 60 -4C44 12 16 14 0 0Z',fill:C.jade,stroke:ink,'stroke-width':3},g));S('path',{d:'M2 -1Q30 -6 56 -4',fill:'none',stroke:ink,'stroke-width':1.5,opacity:.6},g)});
var soil=S('path',{d:'M128 236H212L204 292H136Z',stroke:ink,'stroke-width':3.5,'stroke-linejoin':'round'},svg);S('rect',{x:122,y:228,width:96,height:14,rx:4,fill:C.peach,stroke:ink,'stroke-width':3},svg);
var drops=S('g',{},svg);
var glu=S('g',{transform:'translate(232,252)'},svg);S('path',{d:'M0 -14L12 -7V7L0 14L-12 7V-7Z',fill:'#fff',stroke:ink,'stroke-width':2.5},glu);S('text',{y:5,'text-anchor':'middle',class:'ps-s'},glu).textContent='C₆';
var gluT=S('text',{x:250,y:258,class:'ps-l'},svg);
// gauges
var GX=[330,390,450],NM=[T('Light'),'CO₂',T('Water')],COL=[C.gold,'#8C949B',C.sky],G=[];
S('text',{x:390,y:24,'text-anchor':'middle',class:'ps-s'},svg).textContent=T('% of what it needs');
GX.forEach(function(x,k){var g={};S('rect',{x:x-16,y:40,width:32,height:150,rx:8,fill:'#fff',stroke:ink,'stroke-width':3},svg);
g.f=S('rect',{x:x-13,width:26,rx:5,fill:COL[k]},svg);g.o=S('rect',{x:x-19,y:37,width:38,height:156,rx:10,fill:'none',stroke:C.red,'stroke-width':4,opacity:0},svg);
S('text',{x:x,y:212,'text-anchor':'middle',class:'ps-l'},svg).textContent=NM[k];g.v=S('text',{x:x,y:230,'text-anchor':'middle',class:'ps-s'},svg);
g.tag=S('g',{opacity:0},svg);S('rect',{x:x-28,y:240,width:56,height:18,rx:9,fill:C.red,stroke:ink,'stroke-width':2},g.tag);S('text',{x:x,y:253,'text-anchor':'middle',class:'ps-tag'},g.tag).textContent=T('LIMITING');G.push(g)});
S('text',{x:390,y:276,'text-anchor':'middle',class:'ps-s'},svg).textContent='6CO₂ + 6H₂O';S('text',{x:390,y:294,'text-anchor':'middle',class:'ps-s'},svg).textContent='→ C₆H₁₂O₆ + 6O₂';
var lgd=S('g',{transform:'translate(112,22)'},svg);S('rect',{x:-8,y:-14,width:170,height:24,rx:8,fill:'#fff',stroke:ink,'stroke-width':2},lgd);S('circle',{cx:4,r:3.5,fill:C.red},lgd);S('circle',{cx:10,r:4.5,fill:'#3A3A3A'},lgd);S('circle',{cx:16,r:3.5,fill:C.red},lgd);S('text',{x:24,y:5,class:'ps-s'},lgd).textContent=T('CO₂ in');S('circle',{cx:88,r:4,fill:'#fff',stroke:C.blue,'stroke-width':2},lgd);S('circle',{cx:96,r:4,fill:'#fff',stroke:C.blue,'stroke-width':2},lgd);S('text',{x:104,y:5,class:'ps-s'},lgd).textContent=T('O₂ out');
// controls
var r1=K.row();
K.slider(r1,{label:T('Light'),min:0,max:100,val:st.L,fmt:function(v){return v+'%'},on:function(v){st.L=v;started=true;draw()}});
K.slider(r1,{label:T('Carbon dioxide'),min:0,max:1200,step:20,val:st.CO,fmt:function(v){return v+' ppm'},on:function(v){st.CO=v;started=true;draw()}});
K.slider(r1,{label:T('Water in soil'),min:0,max:100,val:st.W,fmt:function(v){return v+'%'},on:function(v){st.W=v;started=true;draw()}});
var oR=K.out(T('Rate')),oL=K.out(T('Limiting factor')),oG=K.out(T('Glucose made')),oO=K.out(T('O₂ released'));
H('p',{class:'mzx-s-lead',style:'margin:.45rem 0 0!important;font-size:.85rem'},K.R.insertBefore(H('div'),K.task),T('Normal air has about 420 ppm of CO₂.'));
function f(){return [Math.min(1,st.L/60),Math.min(1,st.CO/800),Math.min(1,st.W/50)]}
var puffs=[],pt=0,mol=[];
for(i=0;i<12;i++){var m=S('g',{},gCO);S('circle',{cx:-8,r:4.5,fill:C.red,stroke:ink,'stroke-width':1.5},m);S('circle',{cx:8,r:4.5,fill:C.red,stroke:ink,'stroke-width':1.5},m);S('circle',{r:5.5,fill:'#3A3A3A',stroke:ink,'stroke-width':1.5},m);
mol.push({e:m,x:24+((i*67)%110)+(i%2)*120,y:70+((i*41)%150),a:i})}
var L=K.loop(function(dt){var r=Math.min.apply(null,f());made+=r*dt*1.5;pt+=dt*r*4;
while(pt>1&&!K.rm){pt--;var lf=LV[(Math.random()*4)|0],g=S('g',{},gO);S('circle',{cx:-5,r:5,fill:'#fff',stroke:C.blue,'stroke-width':2},g);S('circle',{cx:5,r:5,fill:'#fff',stroke:C.blue,'stroke-width':2},g);puffs.push({e:g,x:lf[0]+lf[2]*40,y:lf[1]-10,t:0})}
puffs=puffs.filter(function(p){p.t+=dt;p.y-=dt*40;p.x+=Math.sin(p.t*3)*0.4;p.e.setAttribute('transform','translate('+p.x.toFixed(1)+','+p.y.toFixed(1)+')');p.e.setAttribute('opacity',Math.max(0,1-p.t/2.2));if(p.t>2.2){p.e.remove();return false}return true});
if(!K.rm)mol.forEach(function(m){m.a+=dt;m.x+=Math.sin(m.a*0.7)*0.3;m.y+=Math.cos(m.a*0.5)*0.25;m.e.setAttribute('transform','translate('+m.x.toFixed(1)+','+m.y.toFixed(1)+')')});
counts()});
function counts(){var g=Math.floor(made);gluT.textContent='× '+nf(g);oG(nf(g));oO(nf(g*6))}
function draw(){var F=f(),r=Math.min.apply(null,F),lim=F.indexOf(r);
sunc.setAttribute('fill',st.L>0?C.gold:'#D8D2CC');rays.setAttribute('opacity',st.L/100);beams.setAttribute('opacity',st.L/100);sun.setAttribute('transform','translate(46,46) scale('+(0.75+st.L/250)+')');
var n=Math.round(st.CO/100);mol.forEach(function(m,k){m.e.style.display=k<n?'':'none';m.e.setAttribute('transform','translate('+m.x.toFixed(1)+','+m.y.toFixed(1)+')')});
var w=st.W/100;soil.setAttribute('fill','rgb('+Math.round(214-120*w)+','+Math.round(178-104*w)+','+Math.round(120-70*w)+')');
leaves.forEach(function(l){l.setAttribute('fill',st.W<15?C.bamboo:C.jade)});
[st.L,st.CO/8,st.W*2].forEach(function(v,k){var g=G[k],p=Math.min(1,F[k]),h=144*p;g.f.setAttribute('y',187-h);g.f.setAttribute('height',h);g.v.textContent=Math.round(F[k]*100)+'%';
var isL=r<0.999&&k===lim;g.o.setAttribute('opacity',isL?1:0);g.tag.setAttribute('opacity',isL?1:0)});
oR(Math.round(r*100)+'% '+T('of top speed'));oL(r>=0.999?T('None: all inputs are enough'):NM[lim]);
if(started&&r>=0.999)K.win(T('Top speed! No input is limiting now.'))}
draw();counts();L.play();
