/* s-moth-selection: peppered moths on clean or sooty bark; you are the bird (Grade 8 natural selection) */
var K=kit(el,api,'s-moth-selection',{vb:'0 0 480 320',
lead:T('You are a hungry bird. Tap the moths you can spot. The survivors have babies that look like them. Change the bark with pollution.'),
alt:T('Light and dark moths resting on tree bark, with a graph of the share of dark moths over generations.'),
task:T('Make the bark sooty and run generations until more than 80% of the moths are dark.'),
notice:T('No moth changed colour during its life. Birds caught the moths that stood out, so the survivors passed on their colour and it became more common each generation. The population changed, not the individuals. When the air was clean again, the light moths came back.'),
css:'.mzx-s-moth-selection .mo-s{font-size:13px;fill:#6E5A48}.mzx-s-moth-selection .mo-m{cursor:crosshair}@media (max-width:560px){.mzx-s-moth-selection .mo-s{font-size:16px}}'});
var svg=K.svg,C=K.C,ink=C.ink,i,N=20,EAT=10;
var st={pol:0,gen:1,caught:0},moths=[],hist=[],seed=7;
function rnd(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646}
function mix(a,b,f){var p=function(h,k){return parseInt(h.substr(1+2*k,2),16)};return 'rgb('+[0,1,2].map(function(k){return Math.round(p(a,k)+(p(b,k)-p(a,k))*f)}).join(',')+')'}
var bark=S('rect',{width:480,height:232},svg),gT=S('g',{},svg),tex=[];
for(i=0;i<46;i++){var e=S('ellipse',{cx:(i*83)%480,cy:(i*47)%232,rx:10+(i*7)%22,ry:5+(i*5)%9,transform:'rotate('+((i*37)%180)+' '+((i*83)%480)+' '+((i*47)%232)+')'},gT);tex.push([e,i%3])}
var cracks=[];for(i=0;i<9;i++)cracks.push(S('path',{d:'M'+(i*55+10)+' 0q'+(8-i%3*6)+' 60 -4 120t6 112',fill:'none','stroke-width':3},gT));
var gM=S('g',{},svg),gFx=S('g',{},svg);
S('rect',{y:232,width:480,height:88,fill:'#FFFDF8'},svg);S('line',{x1:0,x2:480,y1:232,y2:232,stroke:ink,'stroke-width':3},svg);
var gx=56,gy=244,gw=408,gh=52;S('path',{d:'M'+gx+' '+gy+'V'+(gy+gh)+'H'+(gx+gw),fill:'none',stroke:ink,'stroke-width':2},svg);
[0,50,100].forEach(function(v){S('text',{x:gx-5,y:gy+gh-v/100*gh+4,'text-anchor':'end',class:'mo-s'},svg).textContent=v+'%'});
S('text',{x:gx+gw,y:gy+gh+17,'text-anchor':'end',class:'mo-s'},svg).textContent=T('generations →');S('text',{x:gx+6,y:gy+gh+17,class:'mo-s'},svg).textContent=T('% dark moths');
var line=S('polyline',{fill:'none',stroke:ink,'stroke-width':3,'stroke-linejoin':'round'},svg),gD=S('g',{},svg);
function barkCols(){var f=st.pol/100;return [mix('#D8D2BF','#3A332D',f),mix('#EEEADC','#2C2621',f),mix('#A8A08E','#4A423A',f),mix('#8E8574','#1E1A16',f)]}
function lum(c){var m=c.match(/\d+/g);return (0.3*m[0]+0.59*m[1]+0.11*m[2])/255}
function paintBark(){var c=barkCols();bark.setAttribute('fill',c[0]);tex.forEach(function(t){t[0].setAttribute('fill',t[1]?c[1]:c[2]);t[0].setAttribute('opacity',.85)});cracks.forEach(function(p){p.setAttribute('stroke',c[3])})}
function mothCol(d){return d?'#2B2622':'#E7E2D2'}
function place(list){var pts=[];list.forEach(function(m){var x,y,ok,tries=0;do{x=24+rnd()*432;y=20+rnd()*192;ok=pts.every(function(p){return Math.hypot(p[0]-x,p[1]-y)>38});tries++}while(!ok&&tries<60);pts.push([x,y]);m.x=x;m.y=y;m.r=rnd()*360})}
function drawM(){while(gM.firstChild)gM.removeChild(gM.firstChild);moths.forEach(function(m){if(m.eaten)return;var g=S('g',{class:'mo-m',transform:'translate('+m.x.toFixed(1)+','+m.y.toFixed(1)+') rotate('+m.r.toFixed(0)+')'},gM),c=mothCol(m.d);
S('circle',{r:18,fill:'transparent'},g);S('path',{d:'M0 -2C-6 -10 -18 -8 -17 2C-16 9 -6 8 0 3C6 8 16 9 17 2C18 -8 6 -10 0 -2Z',fill:c,stroke:'rgba(40,32,26,.45)','stroke-width':1},g);
if(!m.d){S('circle',{cx:-9,cy:0,r:1.4,fill:'#4A4038'},g);S('circle',{cx:8,cy:-2,r:1.2,fill:'#4A4038'},g);S('circle',{cx:11,cy:3,r:1,fill:'#4A4038'},g);S('circle',{cx:-12,cy:4,r:1,fill:'#4A4038'},g)}
S('ellipse',{rx:2.2,ry:7,cy:1,fill:m.d?'#1C1815':'#BDB5A2'},g);g.addEventListener('pointerdown',function(e){e.preventDefault();eat(m)})})}
function eat(m){if(m.eaten||st.caught>=EAT)return;m.eaten=true;st.caught++;var p=S('g',{transform:'translate('+m.x+','+m.y+')'},gFx);S('path',{d:'M0 -14L4 -4L14 0L4 4L0 14L-4 4L-14 0L-4 -4Z',fill:C.gold,stroke:ink,'stroke-width':2},p);setTimeout(function(){p.remove()},K.rm?150:400);drawM();info();if(st.caught>=EAT)setTimeout(next,K.rm?50:450)}
function next(){var surv=moths.filter(function(m){return !m.eaten}),kids=[];surv.forEach(function(m){for(var k=0;k<N/surv.length;k++)kids.push({d:rnd()<0.03?!m.d:m.d})});
moths=kids.slice(0,N);place(moths);st.gen++;st.caught=0;rec();drawM();info()}
function rec(){var d=moths.filter(function(m){return m.d}).length/N*100;hist.push(d);if(hist.length>40)hist.shift();drawG();
if(d>80&&st.pol>=60)K.win(T('Over 80% dark! The sooty bark hid the dark moths, so they survived and passed on their colour.'))}
function birds(){var bc=lum(barkCols()[0]),left=moths.filter(function(m){return !m.eaten});
while(st.caught<EAT&&left.length){var w=left.map(function(m){var c=Math.abs(lum(mothCol(m.d)==='#2B2622'?'rgb(43,38,34)':'rgb(231,226,210)')-bc);return 0.06+Math.pow(c,1.6)}),s=w.reduce(function(a,b){return a+b},0),r=rnd()*s,k=0;
while(r>w[k]){r-=w[k];k++}left[k].eaten=true;st.caught++;left.splice(k,1)}next()}
function drawG(){var n=Math.max(10,hist.length),pts=hist.map(function(v,k){return (gx+k/(n-1)*gw).toFixed(1)+','+(gy+gh-v/100*gh).toFixed(1)});line.setAttribute('points',pts.join(' '));
while(gD.firstChild)gD.removeChild(gD.firstChild);hist.forEach(function(v,k){S('circle',{cx:gx+k/(n-1)*gw,cy:gy+gh-v/100*gh,r:3.5,fill:C.orange,stroke:ink,'stroke-width':1.5},gD)})}
var r1=K.row(),r2=H('div',{class:'mzx-s-btns'},K.ctr);
K.slider(r1,{label:T('Air pollution (soot on the bark)'),min:0,max:100,step:5,val:0,fmt:function(v){return v<20?T('Clean')+' '+v+'%':v>70?T('Sooty')+' '+v+'%':v+'%'},on:function(v){st.pol=v;paintBark()}});
K.btn(r2,'🐦 '+T('Birds hunt for you'),birds);
K.btn(r2,'⏩ '+T('Run 5 generations'),function(){for(var k=0;k<5;k++)birds()},'mzx-s-alt');
K.btn(r2,'↺ '+T('Reset'),function(){init()},'mzx-s-alt');
var oG=K.out(T('Generation')),oDk=K.out(T('Dark moths')),oC=K.out(T('Caught this round'));
function info(){var d=moths.filter(function(m){return m.d}).length;oG(String(st.gen));oDk(Math.round(d/N*100)+'% ('+d+' / '+N+')');oC(st.caught+' / '+EAT)}
function init(){seed=7;st.gen=1;st.caught=0;hist=[];moths=[];for(i=0;i<N;i++)moths.push({d:i<4});place(moths);rec();drawM();info()}
paintBark();init();
