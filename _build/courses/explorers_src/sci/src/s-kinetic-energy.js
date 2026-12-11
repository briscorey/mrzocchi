/* s-kinetic-energy: KE = 1/2 m v^2 with a live graph and pins (Grade 8 kinetic energy) */
var K=kit(el,api,'s-kinetic-energy',{vb:'0 0 480 300',
lead:T('Change the mass and the speed of the car. Pin points on the graph to compare their kinetic energy.'),
alt:T('A car on a road above a graph of kinetic energy.'),
task:T('Pin the kinetic energy at 10 m/s, then at 20 m/s (same mass). How many times bigger is it?'),
notice:T('Doubling the mass doubled the kinetic energy (a straight line). Doubling the speed made it four times bigger (a curve), because KE = ½ × m × v². That is why a small increase in speed makes crashes much more dangerous.'),
css:'.mzx-s-kinetic-energy .ke-l{font-size:15px}.mzx-s-kinetic-energy .ke-s{font-size:13px;fill:#6E5A48}.mzx-s-kinetic-energy .ke-ch{display:inline-flex;gap:.35rem;margin-left:.4rem;vertical-align:middle}.mzx-s-kinetic-energy .ke-ch button{font:800 .88rem var(--font-body,system-ui);border:2px solid #2A1A0D;border-radius:9px;background:#fff;padding:.15rem .55rem;cursor:pointer}.mzx-s-kinetic-energy .ke-fb{display:block;font-weight:700;font-size:.88rem;margin-top:.25rem}@media (max-width:560px){.mzx-s-kinetic-energy .ke-s{font-size:16px}.mzx-s-kinetic-energy .ke-l{font-size:18px}}'});
var svg=K.svg,C=K.C,ink=C.ink,i;
var st={m:1000,v:10,ax:'v'},pins=[],off=0;
S('rect',{width:480,height:104,fill:'#EAF6FD'},svg);S('rect',{y:84,width:480,height:20,fill:'#8C949B'},svg);
var lanes=S('g',{},svg);for(i=0;i<12;i++)S('rect',{x:i*48,y:92,width:24,height:4,fill:'#fff'},lanes);
var speedL=S('g',{},svg),car=S('g',{transform:'translate(150,82)'},svg);
S('path',{d:'M-52 -8V-22Q-50 -28 -42 -28H-26L-12 -44H22L38 -28H48Q54 -28 54 -20V-8Z',fill:C.red,stroke:ink,'stroke-width':3,'stroke-linejoin':'round'},car);
S('path',{d:'M-8 -40H18L30 -29H-18Z',fill:'#CFEAF8',stroke:ink,'stroke-width':2.5,'stroke-linejoin':'round'},car);
var wh=[-30,32].map(function(x){var g=S('g',{transform:'translate('+x+',-6)'},car);S('circle',{r:10,fill:'#444',stroke:ink,'stroke-width':3},g);S('line',{x1:-6,x2:6,stroke:'#ccc','stroke-width':2.5},g);return g});
var tag=S('text',{x:0,y:-50,'text-anchor':'middle',class:'ke-l'},car);
// KE bar
var bar=S('rect',{x:300,y:22,height:22,rx:6,fill:C.gold,stroke:ink,'stroke-width':3},svg);S('text',{x:300,y:16,class:'ke-s'},svg).textContent=T('kinetic energy');var barT=S('text',{x:306,y:62,class:'ke-l'},svg);
// graph
var gx=58,gy=120,gw=400,gh=146;S('rect',{x:gx,y:gy,width:gw,height:gh,fill:'#FFFDF8'},svg);
var grid=S('g',{},svg);S('path',{d:'M'+gx+' '+gy+'V'+(gy+gh)+'H'+(gx+gw),fill:'none',stroke:ink,'stroke-width':2.5},svg);
var curve=S('path',{fill:'none',stroke:C.orange,'stroke-width':4,'stroke-linecap':'round'},svg),gP=S('g',{},svg),dot=S('circle',{r:7,fill:C.gold,stroke:ink,'stroke-width':3},svg);
var xl=S('text',{x:gx+gw/2,y:gy+gh+30,'text-anchor':'middle',class:'ke-s'},svg);S('text',{x:gx-6,y:gy-6,'text-anchor':'end',class:'ke-s'},svg).textContent='kJ';
var r1=K.row(),r2=K.row();
K.slider(r1,{label:T('Mass'),min:50,max:2000,step:50,val:st.m,fmt:function(v){return nf(v)+' kg'},on:function(v){st.m=v;draw()}});
K.slider(r1,{label:T('Speed'),min:0,max:30,val:st.v,fmt:function(v){return v+' m/s ('+Math.round(v*3.6)+' km/h)'},on:function(v){st.v=v;draw()}});
K.seg(r2,T('Graph across the bottom'),[['v',T('Speed')],['m',T('Mass')]],st.ax,function(v){st.ax=v;draw()});
var bw=H('div',{class:'mzx-s-btns'},r2);K.btn(bw,'📌 '+T('Pin this point'),function(){if(pins.length>=6)pins.shift();pins.push({m:st.m,v:st.v});draw()});K.btn(bw,T('Clear pins'),function(){pins=[];draw()},'mzx-s-alt');
var oK=K.out(T('Kinetic energy')),oC=K.out(T('Compared with your first pin'));
var ch=H('span',{class:'ke-ch'},K.task),fb=H('span',{class:'ke-fb'},K.task);
['×2','×4','×8'].forEach(function(s){var b=H('button',{type:'button'},ch,s);b.addEventListener('click',function(){if(s==='×4'){fb.textContent='';K.win(T('Yes! Twice the speed gives four times the kinetic energy.'))}else fb.textContent=T('Not quite. Pin both points and compare the numbers.')})});
function KE(m,v){return 0.5*m*v*v}
function fk(j){return j>=1e5?nf(j/1000)+' kJ':j>=1000?nf(j/1000,1)+' kJ':nf(j)+' J'}
function nice(v){var s=[1,2,5,10,20,50,100,200,500,1000];for(var k=0;k<s.length;k++)if(v<=s[k])return s[k];return 1000}
function draw(){var ke=KE(st.m,st.v),byV=st.ax==='v',xmax=byV?30:2000;
var cmax=byV?KE(st.m,30):KE(2000,st.v);pins.forEach(function(p){cmax=Math.max(cmax,KE(p.m,p.v))});var ymax=nice(Math.max(cmax,1)/1000*1.02);
while(grid.firstChild)grid.removeChild(grid.firstChild);
for(i=0;i<=4;i++){var y=gy+gh-i*gh/4;S('line',{x1:gx,x2:gx+gw,y1:y,y2:y,stroke:'#EADFCD','stroke-dasharray':'3 4'},grid);S('text',{x:gx-6,y:y+5,'text-anchor':'end',class:'ke-s'},grid).textContent=nf(ymax*i/4)}
for(i=0;i<=6;i++){var xv=xmax*i/6;S('text',{x:gx+i*gw/6,y:gy+gh+16,'text-anchor':'middle',class:'ke-s'},grid).textContent=nf(xv)}
xl.textContent=byV?T('speed (m/s)')+' — '+T('mass fixed at')+' '+nf(st.m)+' kg':T('mass (kg)')+' — '+T('speed fixed at')+' '+st.v+' m/s';
function P(xv,j){return [gx+xv/xmax*gw,gy+gh-j/1000/ymax*gh]}
var d='';for(i=0;i<=60;i++){var xv2=xmax*i/60,p=P(xv2,byV?KE(st.m,xv2):KE(xv2,st.v));d+=(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)}curve.setAttribute('d',d);
var pc=P(byV?st.v:st.m,ke);dot.setAttribute('cx',pc[0]);dot.setAttribute('cy',pc[1]);
while(gP.firstChild)gP.removeChild(gP.firstChild);pins.forEach(function(p,k){var q=P(byV?p.v:p.m,KE(p.m,p.v)),g=S('g',{transform:'translate('+q[0].toFixed(1)+','+q[1].toFixed(1)+')'},gP);
S('path',{d:'M0 -8L7 0L0 8L-7 0Z',fill:C.blue,stroke:ink,'stroke-width':2},g);var tx=S('text',{x:q[0]>gx+gw-80?-10:10,y:-8,'text-anchor':q[0]>gx+gw-80?'end':'start',class:'ke-s'},g);tx.textContent=fk(KE(p.m,p.v))});
var W=Math.max(2,160*ke/KE(2000,30));bar.setAttribute('width',W);barT.textContent=fk(ke);
tag.textContent=nf(st.m)+' kg';car.setAttribute('transform','translate(150,82) scale('+(0.8+st.m/5000)+')');
while(speedL.firstChild)speedL.removeChild(speedL.firstChild);for(i=0;i<3;i++)if(st.v>0)S('line',{x1:86-st.v*2.4,x2:86,y1:44+i*12,y2:44+i*12,stroke:ink,'stroke-width':3,'stroke-linecap':'round',opacity:.5},speedL);
oK(fk(ke));oC(pins.length&&KE(pins[0].m,pins[0].v)>0?'× '+nf(ke/KE(pins[0].m,pins[0].v),2):'—')}
var L=K.loop(function(dt){off=(off+st.v*dt*20)%48;lanes.setAttribute('transform','translate('+(-off)+',0)');wh.forEach(function(w,k){w.setAttribute('transform','translate('+(k?32:-30)+',-6) rotate('+(off*7.5)+')')})});
draw();if(!K.rm)L.play();
