/* s-energy-pyramid: 10% rule energy pyramid with heat losses (Grade 7 matter and energy in ecosystems) */
var K=kit(el,api,'s-energy-pyramid',{vb:'0 0 480 300',
lead:T('Energy flows up a food chain. At each step only part of the energy is passed on. The rest leaves as heat.'),
alt:T('An energy pyramid from grass at the bottom to a hawk at the top, drawn to scale.'),
task:T('Add the hawk (5 levels). With 10% passed on, how much energy must the grass capture so the hawk gets at least 10 kJ?'),
notice:T('Each level kept only about one tenth of the energy from the level below. The other 90% was used for living and lost as heat. So there is much less energy at the top, which is why there are few top predators and food chains are short.'),
css:'.mzx-s-energy-pyramid .ep-l{font-size:15px}.mzx-s-energy-pyramid .ep-s{font-size:13px;fill:#6E5A48}.mzx-s-energy-pyramid .ep-v{font-size:16px}@media (max-width:560px){.mzx-s-energy-pyramid .ep-l{font-size:19px}.mzx-s-energy-pyramid .ep-s{font-size:15.5px}.mzx-s-energy-pyramid .ep-v{font-size:19px}}'});
var svg=K.svg,C=K.C,ink=C.ink,i;
var LV=[[T('Grass'),T('producer'),C.bamboo],[T('Grasshopper'),T('primary consumer'),C.gold],[T('Frog'),T('secondary consumer'),C.jade],[T('Snake'),T('tertiary consumer'),C.peach],[T('Hawk'),T('top predator'),C.sky]];
var st={e:10000,eff:10,n:4},BH=44,BY=278,CX=262,MW=250;
function icon(k,g){var p=function(d,f,w){return S('path',{d:d,fill:f||'none',stroke:ink,'stroke-width':w||2.5,'stroke-linejoin':'round','stroke-linecap':'round'},g)};
if(k===0){p('M-12 10Q-10 -4 -14 -12M-4 10Q-4 -6 0 -14M4 10Q6 -4 12 -10M10 10Q14 0 18 -4',null,3);S('path',{d:'M-12 10Q-10 -4 -14 -12M-4 10Q-4 -6 0 -14M4 10Q6 -4 12 -10',fill:'none',stroke:C.jade,'stroke-width':1.5},g)}
if(k===1){p('M-14 2Q0 -10 14 0Q0 8 -14 2Z',C.bamboo);p('M-4 4L-10 12M4 3L12 12M8 -2L16 -12')}
if(k===2){p('M-14 8Q-14 -8 0 -8Q14 -8 14 8Z',C.jade);S('circle',{cx:-6,cy:-8,r:4,fill:'#fff',stroke:ink,'stroke-width':2},g);S('circle',{cx:6,cy:-8,r:4,fill:'#fff',stroke:ink,'stroke-width':2},g)}
if(k===3){p('M-16 8Q-8 -6 0 2T16 -4',null,8);S('path',{d:'M-16 8Q-8 -6 0 2T16 -4',fill:'none',stroke:C.peach,'stroke-width':4,'stroke-linecap':'round'},g)}
if(k===4){p('M-18 -2Q-8 -10 0 0Q8 -10 18 -2Q8 -2 0 8Q-8 -2 -18 -2Z',C.bronze)}}
var gP=S('g',{},svg),gB=S('g',{},svg),rows=[];
for(i=0;i<5;i++){var y=BY-(i+1)*(BH+6)+6,g=S('g',{},gB),r={g:g,y:y};
var ic=S('g',{transform:'translate(26,'+(y+BH/2)+')'},g);icon(i,ic);
r.name=S('text',{x:48,y:y+20,class:'ep-l'},g);r.name.textContent=LV[i][0];S('text',{x:48,y:y+37,class:'ep-s'},g).textContent=LV[i][1];
r.bar=S('rect',{y:y,height:BH,rx:8,fill:LV[i][2],stroke:ink,'stroke-width':3},g);r.v=S('text',{y:y+BH/2+6,'text-anchor':'middle',class:'ep-v'},g);
r.heat=S('g',{},g);S('path',{d:'M0 0q4 -5 8 0t8 0t8 0',fill:'none',stroke:C.red,'stroke-width':3,'stroke-linecap':'round'},r.heat);S('path',{d:'M20 -5L27 0L20 5',fill:'none',stroke:C.red,'stroke-width':3,'stroke-linecap':'round','stroke-linejoin':'round'},r.heat);
r.ht=S('text',{x:31,y:-3,class:'ep-s',style:'fill:#C2401F'},r.heat);r.h2=S('text',{x:31,y:12,class:'ep-s'},r.heat);rows.push(r)}
S('text',{x:CX,y:BY+18,'text-anchor':'middle',class:'ep-s'},svg).textContent=T('☀️ energy from sunlight, captured by plants');
function E(k){return st.e*Math.pow(st.eff/100,k)}
function fk(v){return v>=100?nf(v):v>=1?nf(v,1):nf(v,2)}
function draw(){for(i=0;i<5;i++){var r=rows[i],on=i<st.n;r.g.style.display=on?'':'none';if(!on)continue;
var e=E(i),W=Math.max(6,MW*e/st.e);
r.bar.setAttribute('x',CX-W/2);r.bar.setAttribute('width',W);var weak=i===st.n-1&&e<10;r.bar.setAttribute('stroke-dasharray',weak?'6 5':'');r.bar.setAttribute('opacity',weak?.55:1);
r.v.textContent=fk(e)+' kJ'+(weak?' ⚠':'');var inside=W>110;r.v.setAttribute('x',inside?CX:CX+W/2+8);r.v.setAttribute('text-anchor',inside?'middle':'start');
r.heat.setAttribute('transform','translate(384,'+(r.y+BH/2)+')');r.ht.textContent='−'+fk(e*(1-st.eff/100));r.h2.textContent=T('kJ heat')}
var y0=BY-st.n*(BH+6)-8;svg.setAttribute('viewBox','0 '+y0+' 480 '+(300-y0));
var top=E(st.n-1);oT(fk(top)+' kJ');oP(nf(100*top/st.e,top/st.e<0.001?3:2)+'%');oH(fk(st.e-top)+' kJ');
if(st.n===5&&st.eff===10&&top>=10)K.win(T('The hawk survives! The grass needs 100 000 kJ — ten thousand times more.'))}
var r1=K.row(),r2=K.row();
K.slider(r1,{label:T('Energy captured by the grass'),min:1000,max:100000,step:1000,val:st.e,fmt:function(v){return nf(v)+' kJ'},on:function(v){st.e=v;draw()}});
K.slider(r1,{label:T('Energy passed on at each step'),min:5,max:20,val:st.eff,fmt:function(v){return v+'%'},on:function(v){st.eff=v;draw()}});
K.seg(r2,T('Levels in the food chain'),[['3','3'],['4','4'],['5',T('5 (add hawk)')]],st.n,function(v){st.n=+v;draw()});
var oT=K.out(T('Energy reaching the top')),oP=K.out(T('Share of the grass energy')),oH=K.out(T('Lost as heat on the way'));
// packets
var pk=[],sp=0,L=K.loop(function(dt){sp+=dt;if(sp>0.22){sp=0;var c=S('circle',{r:4,fill:C.gold,stroke:ink,'stroke-width':1.5},gP);pk.push({e:c,x:CX+(Math.random()-.5)*120,y:BY-4,lv:0,h:0})}
pk=pk.filter(function(p){if(p.h){p.h+=dt;p.x+=dt*60;p.y-=dt*10;p.e.setAttribute('opacity',Math.max(0,1-p.h));if(p.h>1){p.e.remove();return false}}
else{p.y-=dt*70;p.x+=(CX-p.x)*dt*0.8;var lv=Math.floor((BY-p.y)/(BH+6));if(lv>p.lv){p.lv=lv;if(lv>=st.n||Math.random()>st.eff/100){p.h=0.01;p.e.setAttribute('fill',C.red)}}}
p.e.setAttribute('cx',p.x.toFixed(1));p.e.setAttribute('cy',p.y.toFixed(1));return true})});
draw();if(!K.rm)L.play();
