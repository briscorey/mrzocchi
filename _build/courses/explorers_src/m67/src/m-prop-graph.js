window.MZX=window.MZX||{};window.MZX['m-prop-graph']=function(el,api){
//@KIT
el.classList.add('mzx-m-prop-graph');
var k=1.5,xe=6,R=[[4,10],[2,7],[8,6]],ri=0,x0=50,y0=300;
head(el,T('Drag the orange point (1, k) to change the steepness. Drag the blue point along the line.'));
var svg=mksvg(el,480,336,T('Graph of y = kx'));
function X(x){return x0+x*40}function Y(y){return y0-y*13}
var gr=S(svg,'g');for(var i=0;i<=10;i++){S(gr,'line',{x1:X(i),y1:Y(0),x2:X(i),y2:Y(20),stroke:'#E8D9C2','stroke-width':1});tx(gr,X(i),y0+20,i,{'text-anchor':'middle','font-size':12})}
for(i=0;i<=20;i+=2){S(gr,'line',{x1:X(0),y1:Y(i),x2:X(10),y2:Y(i),stroke:'#E8D9C2','stroke-width':1});tx(gr,x0-8,Y(i)+4,i,{'text-anchor':'end','font-size':12})}
S(gr,'path',{d:'M'+X(0)+' '+Y(20.6)+'V'+Y(0)+'H'+X(10.4),fill:'none',stroke:INK,'stroke-width':3});tx(gr,X(10.4),y0+4,'x',{'font-size':15});tx(gr,x0-4,Y(20.8)-4,'y',{'font-size':15,'text-anchor':'middle'});
var tg=S(svg,'g'),gd=S(svg,'g');
var ln=S(svg,'line',{stroke:C.orange,'stroke-width':5,'stroke-linecap':'round'});
S(svg,'circle',{cx:X(0),cy:Y(0),r:6,fill:INK});
var he=handle(svg,T('Point on the line: left and right arrows move it'),function(x,y){xe=cl(xe+(x||y)*.5,0,Math.min(10,20/k));draw()},C.sky,9);
var hk=handle(svg,T('Point (1, k): up and down arrows change k'),function(x,y){k=cl(k+(y||x)*.25,.25,5);draw()},C.orange,10);
var lk=tx(svg,0,0,'',{'font-size':15,fill:'#C25E00',stroke:'#FFF7EA','stroke-width':4,'paint-order':'stroke'}),le=tx(svg,0,0,'',{'font-size':15,fill:'#2C6E91',stroke:'#FFF7EA','stroke-width':4,'paint-order':'stroke'});
drag(svg,hk,function(q){k=cl(Math.round((y0-q.y)/13*4)/4,.25,5);draw()});
drag(svg,he,function(q){xe=cl(Math.round((q.x-x0)/40*2)/2,0,Math.min(10,20/k));draw()});
var out=H(el,'p','k-eq'),o2=H(el,'p','');o2.style.cssText='text-align:center;font-weight:800;margin:.1rem 0;color:#5a4636';
var tk=task(el,'');
note(el,T('Every proportional graph is a straight line through (0, 0). The point (1, k) shows the unit rate, and y ÷ x = k for every point on the line. A bigger k makes a steeper line.'));
function draw(){var xm=Math.min(10,20/k);xe=Math.min(xe,xm);var ye=k*xe;
ln.setAttribute('x1',X(0));ln.setAttribute('y1',Y(0));ln.setAttribute('x2',X(xm));ln.setAttribute('y2',Y(k*xm));
gd.innerHTML='';S(gd,'path',{d:'M'+X(1)+' '+Y(0)+'V'+Y(k)+'H'+X(0),fill:'none',stroke:C.orange,'stroke-width':2.5,'stroke-dasharray':'5 4'});
if(xe>0)S(gd,'path',{d:'M'+X(xe)+' '+Y(0)+'V'+Y(ye)+'H'+X(0),fill:'none',stroke:C.blue,'stroke-width':2,'stroke-dasharray':'3 4'});
hk.setAttribute('transform','translate('+X(1)+','+Y(k)+')');he.setAttribute('transform','translate('+X(xe)+','+Y(ye)+')');
hk.setAttribute('aria-valuetext','k = '+fmt(k));he.setAttribute('aria-valuetext','('+fmt(xe)+', '+fmt(ye)+')');
lk.setAttribute('x',X(1)+16);lk.setAttribute('y',Y(k)+(k>3?22:-12));lk.setAttribute('text-anchor','start');lk.textContent='(1, '+fmt(k)+')';
var right=xe>7.5;le.setAttribute('x',X(xe)+(right?-14:14));le.setAttribute('y',Y(ye)+(right?-14:20));le.setAttribute('text-anchor',right?'end':'start');le.textContent='('+fmt(xe)+', '+fmt(ye)+')';
out.innerHTML='y = <span class="o">'+fmt(k)+'</span>x';o2.textContent=xe>0?fmt(ye)+' ÷ '+fmt(xe)+' = '+fmt(ye/xe)+' = k':T('Move the blue point away from 0');
tg.innerHTML='';if(!tk.ok&&ri<3){var t=R[ri];S(tg,'path',{d:star(X(t[0]),Y(t[1])),fill:C.gold,stroke:INK,'stroke-width':2.5});
tk.set(T('Round '+(ri+1)+'/3:')+' '+T('make the line pass through the star at')+' <b>('+t[0]+', '+t[1]+')</b>. '+T('What is k?'));
if(Math.abs(k*t[0]-t[1])<1e-9){ri++;if(ri>=3)tk.win(T('k = 2.5, 3.5 and 0.75. To find k from any point, divide: k = y ÷ x.'));else{tk.set('✔ k = '+t[1]+' ÷ '+t[0]+' = '+fmt(k)+'!');setTimeout(draw,1400)}}}}
function star(cx,cy){var p='';for(var i=0;i<10;i++){var r=i%2?6:14,a=Math.PI/5*i-Math.PI/2;p+=(i?'L':'M')+(cx+r*Math.cos(a)).toFixed(1)+' '+(cy+r*Math.sin(a)).toFixed(1)}return p+'Z'}
draw()};
