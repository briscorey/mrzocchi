/* s-fma-cart: push a cart with force and friction; F = m a with a ticker-tape trail (Grade 8 Newton's laws) */
var K=kit(el,api,'s-fma-cart',{vb:'0 0 480 262',
lead:T('Set the push, the friction and the mass of the cart. Press Go and watch the forces, the speed and the dots on the tape.'),
alt:T('A force diagram above a cart on a 12 metre track with a ticker tape.'),
task:T('Load the cart to 5 kg. Then set the forces so it speeds up at exactly 2 m/s² and press Go.'),
notice:T('More net force gave more acceleration; more mass gave less (a = F ÷ m). When the forces were balanced the cart did not speed up or slow down: it stayed still or kept the same speed. The dots spread out more and more while it was speeding up.'),
css:'.mzx-s-fma-cart .fm-l{font-size:15px}.mzx-s-fma-cart .fm-s{font-size:13px;fill:#6E5A48}@media (max-width:560px){.mzx-s-fma-cart .fm-s{font-size:16px}.mzx-s-fma-cart .fm-l{font-size:18px}}'});
var svg=K.svg,C=K.C,ink=C.ink,i,PX=32.5,X0=46;
var st={F:20,f:5,m:2},x=0,v=0,t=0,run=false,dots=[],dt0=0;
// FBD panel
S('rect',{x:6,y:6,width:468,height:108,rx:12,fill:'#FFFDF8',stroke:'#E3D6C3','stroke-width':2},svg);

var box=S('rect',{x:222,y:34,width:36,height:36,rx:6,fill:C.gold,stroke:ink,'stroke-width':3},svg);
function arrowEl(col){var g=S('g',{},svg);return {g:g,l:S('line',{stroke:col,'stroke-width':7,'stroke-linecap':'round'},g),h:S('path',{fill:col,stroke:ink,'stroke-width':2,'stroke-linejoin':'round'},g),t:S('text',{'text-anchor':'middle',class:'fm-l'},g)}}
var aP=arrowEl(C.orange),aF=arrowEl(C.blue),aN=arrowEl(ink);
function setA(a,x1,y,len,lab){var d=len>=0?1:-1,L=Math.abs(len);a.g.style.display=L<1?'none':'';if(L<1)return;var x2=x1+len;a.l.setAttribute('x1',x1);a.l.setAttribute('x2',x2-d*8);a.l.setAttribute('y1',y);a.l.setAttribute('y2',y);
a.h.setAttribute('d','M'+(x2-d*12)+' '+(y-9)+'L'+x2+' '+y+'L'+(x2-d*12)+' '+(y+9)+'Z');a.t.setAttribute('x',x1+d*4);a.t.setAttribute('y',y-16);a.t.setAttribute('text-anchor',d>0?'start':'end');a.t.textContent=lab}
var stat=S('text',{x:240,y:108,'text-anchor':'middle',class:'fm-l'},svg);
// track
S('rect',{x:0,y:192,width:480,height:70,fill:'#EFE3D1'},svg);S('line',{x1:0,x2:480,y1:192,y2:192,stroke:ink,'stroke-width':3},svg);
S('rect',{x:X0,y:204,width:12*PX,height:16,fill:'#fff',stroke:ink,'stroke-width':2},svg);
for(i=0;i<=12;i++){S('line',{x1:X0+i*PX,x2:X0+i*PX,y1:222,y2:230,stroke:ink,'stroke-width':2},svg);if(i%2===0)S('text',{x:X0+i*PX,y:246,'text-anchor':i?'middle':'start',class:'fm-s'},svg).textContent=i+(i?'':' m')}
var gD=S('g',{},svg),cart=S('g',{},svg);
S('rect',{x:-36,y:-34,width:72,height:26,rx:5,fill:C.sky,stroke:ink,'stroke-width':3},cart);S('circle',{cx:-22,cy:-6,r:7,fill:'#555',stroke:ink,'stroke-width':3},cart);S('circle',{cx:22,cy:-6,r:7,fill:'#555',stroke:ink,'stroke-width':3},cart);
var bricks=S('g',{},cart);
// controls
var r1=K.row(),r2=H('div',{class:'mzx-s-btns'},K.ctr);
var sF=K.slider(r1,{label:T('Push'),min:0,max:40,val:st.F,fmt:function(v){return v+' N'},on:function(v){st.F=v;draw()}});
K.slider(r1,{label:T('Friction'),min:0,max:20,val:st.f,fmt:function(v){return v+' N'},on:function(v){st.f=v;draw()}});
K.slider(r1,{label:T('Mass of cart'),min:1,max:10,val:st.m,fmt:function(v){return v+' kg'},on:function(v){st.m=v;draw()}});
var L=K.loop(step);
var go=K.btn(r2,'',function(){if(x>=12)reset();run=!run;run?L.play():L.pause();lab()});
K.btn(r2,'✋ '+T('Stop pushing'),function(){sF.set(0);st.F=0;draw()},'mzx-s-alt');
if(K.rm)K.btn(r2,'⏭ '+T('Step 0.2 s'),function(){adv(0.2);draw()},'mzx-s-alt');
K.btn(r2,'↺ '+T('Reset'),function(){reset()},'mzx-s-alt');
function lab(){go.textContent=run?'❚❚ '+T('Pause'):'▶ '+T('Go')}
var oN=K.out(T('Net force')),oA=K.out(T('Acceleration')),oV=K.out(T('Speed')),oT=K.out(T('Time'));
function forces(){var fr=st.f;if(v<=1e-9&&st.F<=st.f)fr=st.F;return {fr:fr,net:st.F-fr,a:(st.F-fr)/st.m}}
function adv(h){var n=Math.max(1,Math.round(h/0.01)),k;for(k=0;k<n;k++){var q=forces(),dd=h/n;v+=q.a*dd;if(v<0)v=0;x+=v*dd;t+=dd;dt0+=dd;if(dt0>=0.2){dt0-=0.2;dots.push(x)}if(x>=12){x=12;run=false;L.pause();lab();break}}}
function step(dt){adv(dt);draw()}
function reset(){run=false;L.pause();x=0;v=0;t=0;dots=[0];dt0=0;lab();draw()}
function draw(){var q=forces(),s=3.4;
setA(aP,258,52,st.F*s,T('push')+' '+st.F+' N');setA(aF,222,52,-q.fr*s,T('friction')+' '+nf(q.fr)+' N');
var nl=q.net*s;setA(aN,240,84,nl,'');
stat.textContent=Math.abs(q.net)<1e-9?(v>0?T('Balanced: constant speed'):T('Balanced: stays still')):(q.net>0?T('Unbalanced: speeding up →'):T('Unbalanced: slowing down'));

cart.setAttribute('transform','translate('+(X0+x*PX)+',192)');
while(bricks.firstChild)bricks.removeChild(bricks.firstChild);for(i=0;i<st.m-1;i++)S('rect',{x:-32+(i%5)*13,y:-46-Math.floor(i/5)*11,width:12,height:10,rx:2,fill:C.red,stroke:ink,'stroke-width':2},bricks);
while(gD.firstChild)gD.removeChild(gD.firstChild);dots.forEach(function(d){S('circle',{cx:X0+d*PX,cy:212,r:3.5,fill:ink},gD)});
oN(nf(q.net)+' N');oA(nf(q.a,2)+' m/s²');oV(nf(v,2)+' m/s');oT(nf(t,1)+' s');
if(run&&st.m===5&&Math.abs(q.a-2)<1e-6&&v>0)K.win(T('2 m/s²! Net force 10 N ÷ 5 kg = 2 m/s².'))}
reset();
