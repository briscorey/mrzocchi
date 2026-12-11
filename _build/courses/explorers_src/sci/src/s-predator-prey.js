/* s-predator-prey: rabbits and foxes population cycles over time (Grade 7 interactions) */
var K=kit(el,api,'s-predator-prey',{vb:'0 0 480 300',
lead:T('Rabbits eat grass and foxes eat rabbits. Press Play and watch both populations change over the years.'),
alt:T('A meadow with rabbits and foxes above a graph of both populations over time.'),
task:T('Run the model and watch the graph. Wait for a rabbit peak followed by a fox peak.'),
notice:T('Fox numbers rose after rabbit numbers (more food), then rabbits fell (more were eaten), then foxes fell (less food). The cycle repeated, with the fox peaks lagging behind the rabbit peaks. More grass made the swings bigger.'),
css:'.mzx-s-predator-prey .pp-s{font-size:14px}@media (max-width:560px){.mzx-s-predator-prey .pp-s{font-size:18px}}'});
var svg=K.svg,C=K.C,ink=C.ink,i;
var P={a:1,b:0.05,h:0.05,c:0.1,m:0.5},st={r0:100,f0:10,K:600},R,F,t,hist,peakR=null,lastR=[],lastF=[];
S('rect',{width:480,height:100,fill:'#DCEFB4'},svg);S('line',{x1:0,x2:480,y1:100,y2:100,stroke:ink,'stroke-width':3},svg);
var gr=S('g',{},svg);for(i=0;i<24;i++)S('path',{d:'M'+(10+i*20)+' 96q2 -10 -2 -14M'+(16+i*20)+' 96q0 -8 4 -12',fill:'none',stroke:'#8DB33A','stroke-width':2.5,'stroke-linecap':'round'},gr);
var gM=S('g',{},svg),rab=[],fox=[];
function rabbit(){var g=S('g',{},gM);S('ellipse',{cx:0,cy:0,rx:9,ry:7,fill:'#fff',stroke:ink,'stroke-width':2},g);S('ellipse',{cx:-3,cy:-10,rx:2.5,ry:6,fill:'#fff',stroke:ink,'stroke-width':2},g);S('ellipse',{cx:3,cy:-10,rx:2.5,ry:6,fill:'#fff',stroke:ink,'stroke-width':2},g);return g}
function foxI(){var g=S('g',{},gM);S('path',{d:'M-12 6L-8 -6L-4 -2H4L8 -6L12 6L0 10Z',fill:C.orange,stroke:ink,'stroke-width':2,'stroke-linejoin':'round'},g);S('path',{d:'M-3 6L0 10L3 6Z',fill:ink},g);return g}
for(i=0;i<40;i++){var e=rabbit();rab.push({e:e,x:14+((i*97)%452),y:28+((i*53)%60),p:i})}
for(i=0;i<30;i++){e=foxI();fox.push({e:e,x:20+((i*131+40)%440),y:30+((i*37)%56),p:i})}
var gx=42,gy=116,gw=394,gh=140,WIN=40;
S('rect',{x:gx,y:gy,width:gw,height:gh,fill:'#FFFDF8'},svg);
var axR=[],axF=[];for(i=0;i<=4;i++){var y=gy+gh-i*gh/4;S('line',{x1:gx,x2:gx+gw,y1:y,y2:y,stroke:'#EADFCD','stroke-dasharray':'3 4'},svg);axR.push(S('text',{x:gx-5,y:y+5,'text-anchor':'end',class:'pp-s',style:'fill:#6E5A48'},svg));axF.push(S('text',{x:gx+gw+5,y:y+5,class:'pp-s',style:'fill:'+C.orange},svg))}
S('path',{d:'M'+gx+' '+gy+'V'+(gy+gh)+'H'+(gx+gw)+'V'+gy,fill:'none',stroke:ink,'stroke-width':2.5},svg);
var lR=S('polyline',{fill:'none',stroke:'#7A6A5A','stroke-width':3.5,'stroke-linejoin':'round'},svg),lF=S('polyline',{fill:'none',stroke:C.orange,'stroke-width':3.5,'stroke-linejoin':'round'},svg);
var t0=S('text',{x:gx,y:gy+gh+18,class:'pp-s'},svg),t1=S('text',{x:gx+gw,y:gy+gh+18,'text-anchor':'end',class:'pp-s'},svg);S('text',{x:gx+gw/2,y:gy+gh+18,'text-anchor':'middle',class:'pp-s'},svg).textContent=T('years');
var lg=S('g',{transform:'translate(96,294)'},svg);S('line',{x1:0,x2:16,y1:-2,y2:-2,stroke:'#7A6A5A','stroke-width':4},lg);S('text',{x:20,y:3,class:'pp-s'},lg).textContent=T('rabbits (left)');
S('line',{x1:160,x2:176,y1:-2,y2:-2,stroke:C.orange,'stroke-width':4},lg);S('text',{x:180,y:3,class:'pp-s'},lg).textContent=T('foxes (right)');
var marks=S('g',{},svg);
function nice(v,steps){for(var k=0;k<steps.length;k++)if(v<=steps[k])return steps[k];return steps[steps.length-1]}
function reset(){R=st.r0;F=st.f0;t=0;hist=[[0,R,F]];peakR=null;lastR=[];lastF=[];while(marks.firstChild)marks.removeChild(marks.firstChild);draw()}
function step(dt){var yrs=dt*2.5,n=Math.ceil(yrs/0.02),h=yrs/n;
for(var k=0;k<n;k++){var fr=P.b*R/(1+P.b*P.h*R),dR=P.a*R*(1-R/st.K)-fr*F,dF=P.c*fr*F-P.m*F;R=Math.max(0,R+dR*h);F=Math.max(0,F+dF*h);if(R<1)R=0;if(F<0.5)F=0;t+=h}
hist.push([t,R,F]);detect();draw()}
function detect(){lastR.push(R);lastF.push(F);if(lastR.length>3){lastR.shift();lastF.shift()}if(lastR.length<3)return;
if(lastR[1]>lastR[0]&&lastR[1]>=lastR[2]&&R>20){peakR=t;mark(t,lastR[1],1)}
if(lastF[1]>lastF[0]&&lastF[1]>=lastF[2]&&F>1){mark(t,lastF[1],0);if(peakR!==null&&t-peakR<10&&t-peakR>0.3)K.win(T('Spotted it! The fox peak came after the rabbit peak.'))}}
var mk=[];function mark(tt,v,isR){mk.push([tt,v,isR])}
function draw(){var t1v=Math.max(WIN,t),ta=t1v-WIN,mr=0,mf=0;hist.forEach(function(p){if(p[0]>=ta){mr=Math.max(mr,p[1]);mf=Math.max(mf,p[2])}});
var sr=nice(mr*1.05,[100,200,400,600,800,1000,1500]),sf=nice(mf*1.05,[10,20,40,60,80,100,150,200]);
for(i=0;i<=4;i++){axR[i].textContent=nf(sr*i/4);axF[i].textContent=nf(sf*i/4)}
function X(tt){return gx+(tt-ta)/WIN*gw}
var pr=[],pf=[];hist.forEach(function(p){if(p[0]>=ta){pr.push(X(p[0]).toFixed(1)+','+(gy+gh-p[1]/sr*gh).toFixed(1));pf.push(X(p[0]).toFixed(1)+','+(gy+gh-p[2]/sf*gh).toFixed(1))}});
lR.setAttribute('points',pr.join(' '));lF.setAttribute('points',pf.join(' '));t0.textContent=nf(ta);t1.textContent=nf(t1v);
while(marks.firstChild)marks.removeChild(marks.firstChild);mk.forEach(function(m){if(m[0]<ta)return;var y=gy+gh-(m[2]?m[1]/sr:m[1]/sf)*gh;S('path',{d:'M'+X(m[0])+' '+(y-12)+'l-5 -8h10z',fill:m[2]?'#7A6A5A':C.orange,stroke:ink,'stroke-width':1.5},marks)});
var nr=Math.min(40,Math.round(R/10)),nfx=Math.min(30,Math.round(F/2)),ph=performance.now()/300;
rab.forEach(function(r,k){r.e.style.display=k<nr?'':'none';var hop=K.rm||!L.on()?0:Math.max(0,Math.sin(ph+r.p))*5;r.e.setAttribute('transform','translate('+r.x+','+(r.y-hop).toFixed(1)+')')});
fox.forEach(function(f,k){f.e.style.display=k<nfx?'':'none';f.e.setAttribute('transform','translate('+f.x+','+f.y+')')});
oY(nf(t,1));oR(nf(R));oF(nf(F))}
var L=K.loop(step),r1=K.row(),r2=K.row();
K.slider(r1,{label:T('Rabbits at start'),min:10,max:300,step:10,val:st.r0,on:function(v){st.r0=v;reset()}});
K.slider(r1,{label:T('Foxes at start'),min:0,max:40,val:st.f0,on:function(v){st.f0=v;reset()}});
K.slider(r1,{label:T('Grass (rabbits it can feed)'),min:300,max:1000,step:50,val:st.K,on:function(v){st.K=v}});
var bw=H('div',{class:'mzx-s-btns'},r2),pb=K.playBtn(bw,L);
K.btn(bw,'🦠 '+T('Disease: half the foxes die'),function(){F=F/2;draw()},'mzx-s-alt');
K.btn(bw,'↺ '+T('Reset'),function(){L.pause();pb.sync();reset()},'mzx-s-alt');
var oY=K.out(T('Year')),oR=K.out(T('Rabbits')),oF=K.out(T('Foxes'));
H('p',{class:'mzx-s-lead',style:'margin:.45rem 0 0!important;font-size:.85rem'},K.R.insertBefore(H('div'),K.task),T('In the meadow: 1 rabbit picture = 10 rabbits, 1 fox picture = 2 foxes.'));
reset();
