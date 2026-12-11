/* s-particle-heater: heat or cool water and watch particles + a live heating curve (Grade 6 changes of state) */
var K=kit(el,api,'s-particle-heater',{vb:'0 0 480 300',
lead:T('Turn the heater up or down. Watch the particles and the heating curve at the same time.'),
alt:T('A beaker of water particles beside a graph of temperature against energy added.'),
task:T('Heat the ice until it is all steam. Watch the thermometer while it melts and while it boils.'),
notice:T('The temperature stayed flat at 0 °C and at 100 °C. During a change of state the energy pulls particles apart instead of speeding them up. Boiling needed far more energy than melting.'),
css:'.mzx-s-particle-heater .ph-t{font-size:15px}.mzx-s-particle-heater .ph-s{font-size:16px;fill:#6E5A48}@media (max-width:560px){.mzx-s-particle-heater .ph-s{font-size:19px}}'});
var svg=K.svg,C=K.C;
// water: J per gram
var SEG=[84,334,418,2257,80],E=[0],i;for(i=0;i<5;i++)E.push(E[i]+SEG[i]);var EMAX=E[5];
function temp(e){if(e<E[1])return -40+e/2.1;if(e<E[2])return 0;if(e<E[3])return (e-E[2])/4.18;if(e<E[4])return 100;return 100+(e-E[4])/2}
function frac(e){var s=1,g=0;if(e>=E[2])s=0;else if(e>E[1])s=1-(e-E[1])/334;if(e>=E[4])g=1;else if(e>E[3])g=(e-E[3])/2257;return [s,1-s-g,g]}
function stateName(e){var t=e<E[1]?0:e<E[2]?1:e<E[3]?2:e<E[4]?3:4;return [T('Solid (ice)'),T('Melting'),T('Liquid (water)'),T('Boiling'),T('Gas (steam)')][t]}
var en=E[1]*0.25,minE=en,maxE=en,started=false;
// --- beaker
var bx1=22,bx2=196,by1=30,by2=232;
var plate=S('rect',{x:10,y:236,width:198,height:16,rx:6,fill:C.bronze,stroke:C.ink,'stroke-width':3},svg);
var flame=S('g',{},svg);
var fl=S('path',{d:'M-14 0C-16 -14 -4 -16 -6 -30C4 -20 16 -14 12 0Z',fill:C.orange,stroke:C.ink,'stroke-width':2.5},flame);
S('path',{d:'M-6 0C-7 -8 0 -10 -1 -16C4 -10 8 -6 6 0Z',fill:C.gold},flame);
var cold=S('g',{},svg);
for(i=0;i<3;i++){var g=S('g',{transform:'translate('+(69+i*40)+',272)'},cold);for(var a=0;a<3;a++)S('line',{x1:-8,y1:0,x2:8,y2:0,transform:'rotate('+a*60+')',stroke:C.blue,'stroke-width':3,'stroke-linecap':'round'},g)}
S('path',{d:'M'+bx1+' '+(by1-8)+'V'+by2+'H'+bx2+'V'+(by1-8),fill:'#EAF6FD',stroke:C.ink,'stroke-width':3.5,'stroke-linejoin':'round'},svg);
var liq=S('rect',{x:bx1+2,y:by2,width:bx2-bx1-4,height:0,fill:'#BFE4F7'},svg);
var pg=S('g',{},svg);
// particles
var N=28,P=[],cols=7,sp=23;
for(i=0;i<N;i++){var r=Math.floor(i/cols),c=i%cols,hx=bx1+(bx2-bx1)/2+(c-3)*sp+(r%2?5:-5),hy=by2-13-r*21;
P.push({hx:hx,hy:hy,x:hx,y:hy,vx:0,vy:0,ph:0,el:S('circle',{r:9,fill:C.sky,stroke:C.ink,'stroke-width':2.5},pg)})}
// --- graph
var gx=250,gy=22,gw=212,gh=214;
function X(e){return gx+e/EMAX*gw}function Y(t){return gy+gh-(t+40)/180*gh}
S('rect',{x:gx,y:gy,width:gw,height:gh,fill:'#FFFDF8',stroke:'none'},svg);
[0,100].forEach(function(t){S('line',{x1:gx,x2:gx+gw,y1:Y(t),y2:Y(t),stroke:'#E3D6C3','stroke-width':1.5,'stroke-dasharray':'4 4'},svg);S('text',{x:gx-6,y:Y(t)+5,'text-anchor':'end',class:'ph-s'},svg).textContent=t+'°'});
S('text',{x:gx-6,y:Y(-40)+5,'text-anchor':'end',class:'ph-s'},svg).textContent='−40°';
S('text',{x:gx-6,y:Y(140)+10,'text-anchor':'end',class:'ph-s'},svg).textContent='140°';
S('path',{d:'M'+gx+' '+gy+'V'+(gy+gh)+'H'+(gx+gw),fill:'none',stroke:C.ink,'stroke-width':3},svg);
S('text',{x:gx+gw/2,y:gy+gh+22,'text-anchor':'middle',class:'ph-s'},svg).textContent=T('Energy added →');

function cpath(a,b){var d='',n=60,k;for(k=0;k<=n;k++){var e=a+(b-a)*k/n;d+=(k?'L':'M')+X(e).toFixed(1)+' '+Y(temp(e)).toFixed(1)}return d}
S('path',{d:cpath(0,EMAX),fill:'none',stroke:'#D9C9B3','stroke-width':3,'stroke-dasharray':'3 5'},svg);
var trail=S('path',{fill:'none',stroke:C.orange,'stroke-width':5,'stroke-linecap':'round','stroke-linejoin':'round'},svg);
var mlab=S('text',{x:X(E[2])+4,y:Y(0)+20,class:'ph-s',opacity:0},svg);mlab.textContent=T('melting');
var blab=S('text',{x:X((E[3]+E[4])/2),y:Y(100)-8,'text-anchor':'middle',class:'ph-s',opacity:0},svg);blab.textContent=T('boiling');
var dot=S('circle',{r:8,fill:C.gold,stroke:C.ink,'stroke-width':3},svg);
// controls
var row=K.row(),pw=[-150,-60,-20,0,20,60,150],L=K.loop(step),heat;
var oT=K.out(T('Temperature')),oS=K.out(T('State')),oE=K.out(T('Energy added'));
function plab(v){var p=pw[v+3];return v<0?T('Cooling')+' '+p+' J/s':v>0?T('Heating')+' +'+p+' J/s':T('Off')}
if(!K.rm){heat=K.slider(row,{label:T('Heater (per gram of water)'),min:-3,max:3,val:0,fmt:plab,on:function(){started=true}});
var br=H('div',{class:'mzx-s-btns'},row);L.play();K.playBtn(br,L)}
else{var br2=H('div',{class:'mzx-s-btns'},row);
K.btn(br2,'− '+T('Remove energy'),function(){bump(-1)},'mzx-s-alt');K.btn(br2,'+ '+T('Add energy'),function(){bump(1)})}
function seg(e){for(var k=0;k<5;k++)if(e<E[k+1]||k===4)return k}
function bump(d){var k=seg(d>0?en+0.01:en-0.01);en=cl(en+d*SEG[k]/4,0,EMAX);en=Math.round(en*1000)/1000;started=true;place();draw()}
function step(dt){if(heat){var p=pw[heat.get()+3];en=cl(en+p*dt,0,EMAX)}move(dt);draw()}
function phases(){var f=frac(en),ns=Math.round(f[0]*N),ng=Math.round(f[2]*N);return [ns,N-ns-ng,ng]}
function liqTop(nl){return by2-Math.ceil(nl/7)*24-2}
function move(dt){var t=temp(en),tk=t+273,q=phases(),top=liqTop(q[1]),amp=1+2.4*(tk-233)/140,vl=22+cl(t,0,100)*0.5,vg=130*Math.sqrt(tk/373);
P.forEach(function(p,k){var ph=k<q[0]?0:k<q[0]+q[1]?1:2;p.ph=ph;
if(ph===0){p.x+=(p.hx-p.x)*Math.min(1,dt*5);p.y+=(p.hy-p.y)*Math.min(1,dt*5);p.dx=(Math.random()-.5)*2*amp;p.dy=(Math.random()-.5)*2*amp;return}
p.dx=p.dy=0;var want=ph===1?vl:vg,s=Math.hypot(p.vx,p.vy)||1;
if(s<1){var a=Math.random()*6.28;p.vx=Math.cos(a);p.vy=Math.sin(a);s=1}
var ns=s+(want-s)*Math.min(1,dt*3);p.vx*=ns/s;p.vy*=ns/s;
if(ph===1){var a2=(Math.random()-.5)*dt*8,c=Math.cos(a2),sn=Math.sin(a2),vx=p.vx;p.vx=vx*c-p.vy*sn;p.vy=vx*sn+p.vy*c;if(p.y<top+9)p.vy+=260*dt}
p.x+=p.vx*dt;p.y+=p.vy*dt;var y1=ph===1&&p.y>top+9?top+9:by1+9;
if(p.x<bx1+10){p.x=bx1+10;p.vx=Math.abs(p.vx)}if(p.x>bx2-10){p.x=bx2-10;p.vx=-Math.abs(p.vx)}
if(p.y>by2-10){p.y=by2-10;p.vy=-Math.abs(p.vy)}if(p.y<y1){p.y=y1;p.vy=Math.abs(p.vy)}});
for(var a=0;a<N;a++)for(var b=a+1;b<N;b++){var A=P[a],B=P[b];if(!A.ph&&!B.ph)continue;var dx=B.x-A.x,dy=B.y-A.y,d=Math.hypot(dx,dy);if(d>0&&d<18){var o=(18-d)/2,ux=dx/d,uy=dy/d,wa=A.ph?1:0,wb=B.ph?1:0,tw=wa+wb;A.x-=ux*o*2*wa/tw;A.y-=uy*o*2*wa/tw;B.x+=ux*o*2*wb/tw;B.y+=uy*o*2*wb/tw;
if(A.ph&&B.ph){var va=A.vx*ux+A.vy*uy,vb=B.vx*ux+B.vy*uy;if(va-vb>0){A.vx+=(vb-va)*ux;A.vy+=(vb-va)*uy;B.vx+=(va-vb)*ux;B.vy+=(va-vb)*uy}}}}}
function place(){var q=phases(),top=liqTop(q[1]),j=0;P.forEach(function(p,k){p.dx=p.dy=0;
if(k<q[0]){p.x=p.hx;p.y=p.hy}else if(k<q[0]+q[1]){var c=j%7,r=Math.floor(j/7);p.x=bx1+18+c*23+(r%2)*9+((k*37)%7)-3;p.y=by2-12-r*23-((k*13)%5);j++}
else{p.x=bx1+14+((k*53)%150);p.y=by1+14+((k*97)%Math.max(30,top-by1-30))}})}
function draw(){var t=temp(en),q=phases(),top=liqTop(q[1]),hot=heat?heat.get():0;
P.forEach(function(p){p.el.setAttribute('cx',(p.x+(p.dx||0)).toFixed(1));p.el.setAttribute('cy',(p.y+(p.dy||0)).toFixed(1));
p.el.setAttribute('fill',p.ph===2?C.peach:p.ph===1?C.sky:'#8FC9EA')});
var hl=q[1]?by2-top:0;liq.setAttribute('y',by2-hl);liq.setAttribute('height',hl);
flame.setAttribute('transform','translate(109,290) scale('+(hot>0?0.55+hot*0.2:0)+')');plate.setAttribute('fill',hot>0?['',C.peach,C.orange,C.red][hot]:hot<0?C.sky:C.bronze);flame.style.display=hot>0?'':'none';cold.style.display=hot<0?'':'none';
if(!started){minE=maxE=en}else{minE=Math.min(minE,en);maxE=Math.max(maxE,en)}
trail.setAttribute('d',maxE-minE>0.5?cpath(minE,maxE):'');
dot.setAttribute('cx',X(en));dot.setAttribute('cy',Y(t));
mlab.setAttribute('opacity',maxE>E[1]?1:0);blab.setAttribute('opacity',maxE>E[3]?1:0);
oT(nf(t,1)+' °C');oS(stateName(en));oE(nf(en)+' J/g');
if(en>=E[4]-0.01&&minE<E[1])K.win(T('All steam! You saw both flat parts of the curve.'))}
place();draw();
