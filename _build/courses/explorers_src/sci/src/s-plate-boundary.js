/* s-plate-boundary: move two plates apart, together or sideways and watch landforms build (Grade 6 plate boundaries) */
var K=kit(el,api,'s-plate-boundary',{vb:'0 0 480 280',
lead:T('Choose how the plates move and what kind of crust each plate has. Then run time forward and watch the boundary change.'),
alt:T('A cross-section of two tectonic plates meeting at a boundary.'),
task:T('Build the Himalayas: make tall mountains with no volcanoes at all.'),
notice:T('Plates moving apart made new crust (a ridge or a rift valley). Plates pushing together made trenches and volcanoes when ocean crust sank, or crumpled mountains when two continents met. Plates sliding past made earthquakes but no new crust. Earthquakes happened at every kind of boundary.'),
css:'.mzx-s-plate-boundary .pb-l{font-size:15px}.mzx-s-plate-boundary .pb-w{font-size:15px;fill:#fff}@media (max-width:560px){.mzx-s-plate-boundary .pb-l{font-size:19px}}'});
var svg=K.svg,C=K.C,ink=C.ink,BX=240,SL=100;
var st={m:'apart',l:'o',r:'o',t:0};
var COL={o:'#5E6E7A',c:'#C9A46A',mantle:'#F4B183',water:'#7CC8EE'};
var gB=S('g',{},svg),gQ=S('g',{},svg),gA=S('g',{},svg);
function clr(g){while(g.firstChild)g.removeChild(g.firstChild)}
function P(d,f,g,w){return S('path',{d:d,fill:f||'none',stroke:ink,'stroke-width':w||3,'stroke-linejoin':'round','stroke-linecap':'round'},g||gB)}
function arrow(x,y,dir,g){var d=dir*34;P('M'+(x-d/2)+' '+y+'H'+(x+d/2)+'M'+(x+d/2-dir*9)+' '+(y-8)+'L'+(x+d/2)+' '+y+'L'+(x+d/2-dir*9)+' '+(y+8),null,g||gA,4)}
function txt(x,y,s,cls,anchor){var t=S('text',{x:x,y:y,'text-anchor':anchor||'middle',class:cls||'pb-l'},gA);t.textContent=s;return t}
function volcano(x,base,h,g){P('M'+(x-h*0.9)+' '+base+'L'+(x-8)+' '+(base-h)+'H'+(x+8)+'L'+(x+h*0.9)+' '+base+'Z','#8A5A3C',g);P('M'+(x-8)+' '+(base-h)+'q8 8 16 0',C.red,g,2.5);if(h>24){S('circle',{cx:x+6,cy:base-h-14,r:7,fill:'#D8D2CC',stroke:ink,'stroke-width':2},g);S('circle',{cx:x+16,cy:base-h-24,r:9,fill:'#E8E3DE',stroke:ink,'stroke-width':2},g)}}
var QK=[];
function draw(){clr(gB);clr(gA);var s=st.t/10,m=st.m;
S('rect',{width:480,height:280,fill:'#EAF6FD'},gB);
if(m==='side'){drawSide(s);return info(s)}
S('rect',{y:160,width:480,height:120,fill:COL.mantle},gB);
[[150,1],[330,-1]].forEach(function(a){var x=a[0],k=a[1];var d=m==='apart'?'M'+(BX-k*20)+' 270C'+(BX-k*20)+' 210 '+(x)+' 200 '+(x-k*70)+' 220':'M'+(x-k*70)+' 270C'+(x)+' 200 '+(BX-k*30)+' 210 '+(BX-k*20)+' 250';S('path',{d:d,fill:'none',stroke:'#E08A55','stroke-width':4,'stroke-dasharray':'2 9','stroke-linecap':'round'},gB)});
var both=st.l+st.r,qk=[];
if(both!=='cc')S('rect',{y:SL,width:480,height:70,fill:COL.water},gB);
function plate(x1,x2,type,top){if(type==='c'){P('M'+x1+' 168V'+(top||82)+'H'+x2+'V168Z',COL.c);return}P('M'+x1+' 168V142H'+x2+'V168Z',COL.o)}
if(m==='apart'){var gap=s*120,lx=BX-gap/2,rx=BX+gap/2;
if(both==='cc'){var dep=12+s*52;P('M0 168V82H'+(lx-30)+'L'+(lx)+' '+(82+dep)+'H'+rx+'L'+(rx+30)+' 82H480V168Z',COL.c);
if(s>0.7)S('rect',{x:lx+2,y:82+dep-10,width:Math.max(0,rx-lx-4),height:10,fill:COL.water},gB);
if(gap>4)P('M'+lx+' 168V'+(82+dep)+'H'+rx+'V168Z','#6E4B3A');
P('M'+BX+' 270C'+(BX-6)+' 220 '+(BX+6)+' 190 '+BX+' '+(84+dep),null,gB,0);S('path',{d:'M'+BX+' 268C'+(BX-8)+' 220 '+(BX+8)+' 200 '+BX+' '+(86+dep),fill:'none',stroke:C.red,'stroke-width':6,'stroke-linecap':'round'},gB);
if(s>0.3)volcano(rx+70,82,12+s*14,gB);qk=[[BX-30,110],[BX+30,118],[BX,130]];
}else{var rh=12+s*16;
var lt=st.l==='c'?'c':'o',rt=st.r==='c'?'c':'o';plate(0,lx-1,lt);plate(rx+1,480,rt);
if(gap>1){for(var k=0,n=Math.max(1,Math.round(gap/12));k<n;k++){var w=gap/n;S('rect',{x:lx+k*w,y:142,width:w+0.5,height:26,fill:(Math.abs(k-(n-1)/2)|0)%2?'#3D4A55':'#A9B4BC'},gB)}P('M'+lx+' 168V142H'+rx+'V168Z')}
P('M'+(lx-60)+' 142Q'+BX+' '+(142-rh*2)+' '+(rx+60)+' 142Z','#7A8A96');
S('path',{d:'M'+BX+' 270C'+(BX-8)+' 220 '+(BX+8)+' 190 '+BX+' '+(146-rh),fill:'none',stroke:C.red,'stroke-width':7,'stroke-linecap':'round'},gB);
qk=[[BX-20,140],[BX+20,146],[BX,152]]}
arrow(70,128,-1);arrow(410,128,1);
}else{ // together
var push=s*40;
if(both==='cc'){var h=8+s*104,w=70+s*90;P('M0 168V82H'+(BX-w)+'L'+(BX-w*0.7)+' '+(82-h*0.45)+'L'+(BX-w*0.45)+' '+(82-h*0.7)+'L'+(BX-w*0.2)+' '+(82-h*0.6)+'L'+BX+' '+(82-h)+'L'+(BX+w*0.25)+' '+(82-h*0.65)+'L'+(BX+w*0.5)+' '+(82-h*0.8)+'L'+(BX+w*0.75)+' '+(82-h*0.4)+'L'+(BX+w)+' 82H480V168L'+(BX+w*0.5)+' '+(168+s*40)+'L'+(BX-w*0.5)+' '+(168+s*40)+'Z',COL.c);
if(h>40)P('M'+(BX-12)+' '+(82-h+12)+'L'+BX+' '+(82-h)+'L'+(BX+10)+' '+(82-h+10),'#fff',gB,2.5);
qk=[[BX-40,120],[BX+30,110],[BX,140],[BX-10,175]];
}else{var flip=st.l==='c'&&st.r==='o',dirn=flip?-1:1,sub=flip?'r':'l',ov=flip?'l':'r';
var g=S('g',{transform:flip?'translate(480,0) scale(-1,1)':''},gB);
var len=40+s*170;
var path='M'+(BX-64)+' 155C'+(BX-10)+' 155 '+(BX+50)+' 172 '+(BX+70+len*0.5)+' '+(190+len*0.35);
S('path',{d:path,fill:'none',stroke:ink,'stroke-width':29},g);S('path',{d:path,fill:'none',stroke:COL.o,'stroke-width':23},g);
P('M'+(BX-58)+' 142H0V168H'+(BX-58),COL.o,g);
if(st[ov]==='c'){P('M'+(BX+2)+' 168Q'+(BX+22)+' 120 '+(BX+52)+' 82H480V168Z',COL.c,g);var vh=16+s*44;
S('path',{d:'M'+(BX+130)+' 84V110C'+(BX+130)+' 140 '+(BX+120)+' 160 '+(BX+125)+' '+(190+s*20),fill:'none',stroke:C.red,'stroke-width':s>0.05?5:0,'stroke-linecap':'round'},g);volcano(BX+130,82,vh,g)}
else{P('M'+(BX+2)+' 168L'+(BX+18)+' 142H480V168Z',COL.o,g);var ih=22+s*66;
S('path',{d:'M'+(BX+110)+' 146C'+(BX+108)+' 170 '+(BX+116)+' 185 '+(BX+112)+' '+(190+s*20),fill:'none',stroke:C.red,'stroke-width':s>0.05?5:0,'stroke-linecap':'round'},g);volcano(BX+110,142,ih,g)}
qk=[[BX+20,168],[BX+60,190],[BX+100,215],[BX+140,240]].map(function(p){return flip?[480-p[0],p[1]]:p})}
arrow(BX-150,128,1);arrow(BX+150,128,-1)}
S('line',{x1:0,x2:480,y1:SL,y2:SL,stroke:'#2C6E91','stroke-width':1.5,'stroke-dasharray':'6 5'},gA);
txt(8,SL-6,T('sea level'),'pb-l','start').setAttribute('fill','#2C6E91');
txt(470,270,T('mantle'),'pb-l','end');
QK=qk;info(s)}
function drawSide(s){var off=s*70;
P('M0 0H'+BX+'V280H0Z',st.l==='c'?COL.c:'#9DB0BD');P('M'+BX+' 0H480V280H'+BX+'Z',st.r==='c'?COL.c:'#9DB0BD');
P('M'+BX+' 0l-6 30l8 30l-6 40l6 40l-8 40l6 40l-4 30l4 30',null,gB,4);
P('M0 '+(140-off)+'H'+BX,null,gB,14);S('path',{d:'M0 '+(140-off)+'H'+BX,stroke:'#fff','stroke-width':3,'stroke-dasharray':'10 8'},gB);
P('M'+BX+' '+(140+off)+'H480',null,gB,14);S('path',{d:'M'+BX+' '+(140+off)+'H480',stroke:'#fff','stroke-width':3,'stroke-dasharray':'10 8'},gB);
var gu=S('g',{transform:'translate(110,70) rotate(-90)'},gA);arrow(0,0,1,gu);var gd=S('g',{transform:'translate(370,210) rotate(90)'},gA);arrow(0,0,1,gd);
var b=txt(12,22,T('Seen from above'),'pb-l','start');b.setAttribute('fill',ink);
txt(60,(140-off)-14,T('road'),'pb-l');
QK=[[BX,60],[BX,130],[BX,200],[BX,250]]}
var oB=K.out(T('Boundary')),oF=K.out(T('What forms')),oX=K.out(T('Real example')),oM=K.out(T('Plates moved'));
function info(s){var m=st.m,b=st.l+st.r,f,x;
if(m==='apart'){f=b==='cc'?T('Rift valley, new crust'):T('Mid-ocean ridge, new sea floor');x=b==='cc'?T('East African Rift'):T('Mid-Atlantic Ridge, Iceland')}
else if(m==='together'){f=b==='cc'?T('Fold mountains, no volcanoes'):b==='oo'?T('Trench + volcanic islands'):T('Trench + volcanoes on land');x=b==='cc'?T('Himalayas'):b==='oo'?T('Japan, Mariana Trench'):T('Andes')}
else{f=T('Faults, earthquakes, no new crust');x=T('San Andreas Fault')}
oB(m==='apart'?T('Divergent'):m==='together'?T('Convergent'):T('Transform'));oF(f);oX(x);oM(nf(st.t*25)+' km '+T('each'));
if(m==='together'&&b==='cc'&&st.t>=5)K.win(T('Himalayas built — continents crumple but do not sink, so no volcanoes.'))}
// earthquakes
var quakes=[],qt=0,L=K.loop(function(dt){if(st.t<10){st.t=Math.min(10,st.t+dt*1.25);ts.set(st.t);draw()}else{L.pause();pb.sync()}
qt+=dt;if(qt>0.45&&QK.length){qt=0;var p=QK[Math.random()*QK.length|0],g=S('g',{transform:'translate('+(p[0]+(Math.random()-.5)*16)+','+(p[1]+(Math.random()-.5)*10)+')'},gQ);
S('path',{d:'M0 -10L3 -3L10 -3L4 2L6 10L0 5L-6 10L-4 2L-10 -3L-3 -3Z',fill:C.gold,stroke:ink,'stroke-width':2},g);quakes.push([g,0])}
quakes=quakes.filter(function(q){q[1]+=dt;q[0].setAttribute('opacity',Math.max(0,1-q[1]/0.9));if(q[1]>0.9){gQ.removeChild(q[0]);return false}return true})});
var r1=K.row(),r2=K.row();
K.seg(r1,T('Plates move'),[['apart',T('Apart ← →')],['together',T('Together → ←')],['side',T('Sideways ↑↓')]],st.m,function(v){st.m=v;draw()});
K.seg(r2,T('Left plate'),[['o',T('Ocean')],['c',T('Continent')]],st.l,function(v){st.l=v;draw()});
K.seg(r2,T('Right plate'),[['o',T('Ocean')],['c',T('Continent')]],st.r,function(v){st.r=v;draw()});
var r3=K.row(),ts=K.slider(r3,{label:T('Time'),min:0,max:10,step:0.5,val:0,fmt:function(v){return nf(v,1)+' '+T('million years')},on:function(v){st.t=v;draw()}});
var bw=H('div',{class:'mzx-s-btns'},r3),pb=K.playBtn(bw,{cb:L.cb,on:L.on,pause:L.pause,play:function(){if(st.t>=10){st.t=0;ts.set(0)}L.play()}});
if(K.rm){pb.style.display='none'}
K.btn(bw,'↺ '+T('Reset'),function(){L.pause();pb.sync();st.t=0;ts.set(0);draw()},'mzx-s-alt');
draw();
