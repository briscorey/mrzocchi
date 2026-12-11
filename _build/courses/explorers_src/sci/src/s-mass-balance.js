/* s-mass-balance: 2H2 + O2 -> 2H2O in a flask on a scale; atoms rearrange, mass is conserved (Grade 7) */
var K=kit(el,api,'s-mass-balance',{vb:'0 0 480 300',
lead:T('Choose how many hydrogen (H₂) and oxygen (O₂) molecules go in the flask, then make a spark. Watch the atoms and the scale.'),
alt:T('A flask of hydrogen and oxygen molecules on a digital scale.'),
task:T('Find amounts where nothing is left over after the reaction. Keep the lid on and check the scale.'),
notice:T('The atoms were rearranged into new molecules, but no atoms were made or destroyed, so the mass stayed the same. With the lid off, gas escaped and the scale went down. The atoms were not gone; they were in the air.'),
css:'.mzx-s-mass-balance .mb-l{font-size:17px}.mzx-s-mass-balance .mb-s{font-size:15px;fill:#6E5A48}.mzx-s-mass-balance .mb-lcd{font-size:26px;fill:#B6CF4C;font-family:ui-monospace,monospace}.mzx-s-mass-balance .mb-eq{font-size:20px}@media (max-width:560px){.mzx-s-mass-balance .mb-s{font-size:16px}.mzx-s-mass-balance .mb-l{font-size:19px}}'});
var svg=K.svg,C=K.C,ink=C.ink,i,j;
var MASS={H:1,O:16},R={H:8,O:11},FILL={H:'#FFFFFF',O:C.red};
var SH={H2:[['H',-7,0],['H',7,0]],O2:[['O',-10,0],['O',10,0]],H2O:[['O',0,-3],['H',-12,7],['H',12,7]]};
// air region + table
S('rect',{x:282,y:8,width:188,height:104,rx:16,fill:'#F2FAFE',stroke:C.sky,'stroke-width':2.5,'stroke-dasharray':'7 6'},svg);
S('text',{x:376,y:104,'text-anchor':'middle',class:'mb-s'},svg).textContent=T('escaped into the air');
// flask
var body='M132 36V80L62 214Q58 226 72 226H228Q242 226 238 214L168 80V36';
S('path',{d:body+'Z',fill:'#EAF6FD',stroke:'none'},svg);
var gM=S('g',{},svg),gF=S('g',{},svg);
S('path',{d:body,fill:'none',stroke:ink,'stroke-width':4,'stroke-linejoin':'round'},svg);
var lid=S('rect',{x:124,y:18,width:52,height:22,rx:5,fill:C.bronze,stroke:ink,'stroke-width':3},svg);
// scale
S('rect',{x:30,y:228,width:240,height:12,rx:4,fill:'#C9CED3',stroke:ink,'stroke-width':3},svg);
S('path',{d:'M48 240H252L262 292H38Z',fill:C.blue,stroke:ink,'stroke-width':3,'stroke-linejoin':'round'},svg);
S('rect',{x:88,y:250,width:124,height:34,rx:6,fill:'#22301F',stroke:ink,'stroke-width':2.5},svg);
var lcd=S('text',{x:200,y:276,'text-anchor':'end',class:'mb-lcd'},svg);
// atom table
var TX=[290,386,428,468],TY=[140,170,198];
S('text',{x:TX[0],y:TY[0],class:'mb-s'},svg).textContent=T('atoms');
[T('start'),T('flask'),T('air')].forEach(function(s,k){S('text',{x:TX[k+1],y:TY[0],'text-anchor':'end',class:'mb-s'},svg).textContent=s});
var cells={};['H','O'].forEach(function(a,r){var y=TY[r+1];S('circle',{cx:TX[0]+10,cy:y-6,r:R[a]*0.8,fill:FILL[a],stroke:ink,'stroke-width':2.5},svg);S('text',{x:TX[0]+26,y:y,class:'mb-l'},svg).textContent=a;
cells[a]=[1,2,3].map(function(k){return S('text',{x:TX[k],y:y,'text-anchor':'end',class:'mb-l'},svg)})});
S('line',{x1:290,x2:470,y1:TY[0]+8,y2:TY[0]+8,stroke:'#D9C9B3','stroke-width':2},svg);
var eq=S('text',{x:376,y:250,'text-anchor':'middle',class:'mb-eq'},svg);eq.textContent='2H₂ + O₂ → 2H₂O';
var eqn=S('text',{x:376,y:276,'text-anchor':'middle',class:'mb-s'},svg);
// slots inside flask
var SLOTS=[[94,206],[132,206],[170,206],[208,206],[110,178],[150,178],[190,178],[128,150],[172,150],[136,122],[166,122],[150,96]];
for(i=SLOTS.length-1;i>0;i--){j=(i*7+3)%(i+1);var tmp=SLOTS[i];SLOTS[i]=SLOTS[j];SLOTS[j]=tmp}
var st={h:4,o:1,lid:'on'},mols,atoms,startMass,reacted,lidOff,escT=0,tw=null,ph=0;
function mk(type,x,y,list){var m={type:type,x:x,y:y,at:[],where:'flask'};SH[type].forEach(function(s){var a=list?list.shift():{t:s[0],el:S('circle',{r:R[s[0]],fill:FILL[s[0]],stroke:ink,'stroke-width':2.5},gM)};m.at.push(a)});return m}
function reset(){while(gM.firstChild)gM.removeChild(gM.firstChild);mols=[];reacted=false;lidOff=st.lid==='off';tw=null;
var k=0;for(i=0;i<st.h;i++){var s=SLOTS[k++];mols.push(mk('H2',s[0],s[1]))}for(i=0;i<st.o;i++){s=SLOTS[k++];mols.push(mk('O2',s[0],s[1]))}
startMass=mass('flask');spark.disabled=false;eqn.textContent='';layout(1);draw()}
function mass(w){var m=0;mols.forEach(function(x){if(x.where===w||(w==='flask'&&x.where==='leaving'))x.at.forEach(function(a){m+=MASS[a.t]})});return m}
function count(w,t){var n=0;mols.forEach(function(x){if(x.where===w||(w==='flask'&&x.where==='leaving'))x.at.forEach(function(a){if(a.t===t)n++})});return n}
function target(m,k){var s=SH[m.type][k],jx=0,jy=0;if(!K.rm&&m.where!=='leaving'){jx=Math.sin(ph*2+m.x)*1.6;jy=Math.cos(ph*1.7+m.y)*1.6}return [m.x+s[1]+jx,m.y+s[2]+jy]}
function layout(){mols.forEach(function(m){m.at.forEach(function(a,k){var p=target(m,k);a.x=p[0];a.y=p[1]})})}
function react(){if(reacted)return;var H=mols.filter(function(m){return m.type==='H2'&&m.where==='flask'}),O=mols.filter(function(m){return m.type==='O2'&&m.where==='flask'});
var r=Math.min(Math.floor(H.length/2),O.length);reacted=true;spark.disabled=true;eqn.textContent=r?T('reactions')+': '+r:T('Not enough to react');if(!r){draw();return}
var used=[],from=[];
for(i=0;i<r;i++){var h1=H[2*i],h2=H[2*i+1],o=O[i];used.push(h1,h2,o);
var hs=h1.at.concat(h2.at),os=o.at,sl=[[h1.x,h1.y],[h2.x,h2.y]];
[[os[0],hs[0],hs[1]],[os[1],hs[2],hs[3]]].forEach(function(trio,k){var w=mk('H2O',sl[k][0],sl[k][1],trio.slice());mols.push(w)})}
mols=mols.filter(function(m){return used.indexOf(m)<0});
var fl=S('circle',{cx:150,cy:170,r:20,fill:C.gold,opacity:.9},gF);setTimeout(function(){fl.remove()},K.rm?200:500);
mols.forEach(function(m){m.at.forEach(function(a){a.fx=a.x;a.fy=a.y})});tw={t:0,d:K.rm?0:1.2};draw()}
var L=K.loop(function(dt){ph+=dt;
if(lidOff&&!tw){escT+=dt;if(escT>0.8){escT=0;var c=mols.filter(function(m){return m.where==='flask'});if(c.length){c.sort(function(a,b){return a.y-b.y});var m=c[0];m.where='leaving';m.p=0;m.sx=m.x;m.sy=m.y;var na=mols.filter(function(x){return x.where!=='flask'}).length-1;m.ex=312+(na%4)*44;m.ey=34+Math.floor(na/4)%3*24}}}
mols.forEach(function(m){if(m.where==='leaving'){m.p=Math.min(1,m.p+dt*(K.rm?9:1.1));var p=m.p,q;if(p<0.5){q=p*2;m.x=m.sx+(150-m.sx)*q;m.y=m.sy+(40-m.sy)*q}else{q=(p-0.5)*2;m.x=150+(m.ex-150)*q;m.y=40+(m.ey-40)*q-Math.sin(q*3.14)*30}if(p>=1){m.where='air';m.x=m.ex;m.y=m.ey}}});
var tgt;if(tw){tw.t+=dt;var f=tw.d?cl(tw.t/tw.d,0,1):1,e=f<.5?2*f*f:1-Math.pow(-2*f+2,2)/2;mols.forEach(function(m){m.at.forEach(function(a,k){tgt=target(m,k);a.x=a.fx+(tgt[0]-a.fx)*e;a.y=a.fy+(tgt[1]-a.fy)*e})});if(f>=1)tw=null}else layout();
draw()});
function draw(){mols.forEach(function(m){m.at.forEach(function(a){a.el.setAttribute('cx',a.x.toFixed(1));a.el.setAttribute('cy',a.y.toFixed(1))})});
var mf=mass('flask');lcd.textContent=mf+' u';lid.setAttribute('transform',lidOff?'translate(130,-8) rotate(25 150 29)':'');
['H','O'].forEach(function(t){var s=t==='H'?st.h*2:st.o*2;cells[t][0].textContent=s;cells[t][1].textContent=count('flask',t);cells[t][2].textContent=count('air',t)});
oS(startMass+' u');oN(mf+' u'+(mf===startMass?' ✓':' ↓'));
var c={H2:0,O2:0,H2O:0};mols.forEach(function(m){if(m.where!=='air')c[m.type]++});oM('H₂ '+c.H2+' · O₂ '+c.O2+' · H₂O '+c.H2O);
if(reacted&&!tw&&!lidOff&&c.H2+c.O2===0&&mf===startMass)K.win(T('Nothing left over, and not one atom of mass was lost!'))}
var r1=K.row(),r2=K.row(),bw;
K.slider(r1,{label:T('Hydrogen molecules (H₂)'),min:1,max:6,val:st.h,on:function(v){st.h=v;reset()}});
K.slider(r1,{label:T('Oxygen molecules (O₂)'),min:1,max:3,val:st.o,on:function(v){st.o=v;reset()}});
K.seg(r2,T('Lid'),[['on',T('Lid on (closed)')],['off',T('Lid off (open)')]],st.lid,function(v){st.lid=v;lidOff=v==='off';draw()});
bw=H('div',{class:'mzx-s-btns'},r2);var spark=K.btn(bw,'⚡ '+T('Spark!'),react);K.btn(bw,'↺ '+T('Reset'),reset,'mzx-s-alt');
var oS=K.out(T('Mass at start')),oN=K.out(T('Mass on scale now')),oM=K.out(T('Molecules in the flask'));
H('p',{class:'mzx-s-lead',style:'margin:.5rem 0 0!important;font-size:.85rem'},K.outs.parentNode.insertBefore(H('div'),K.task),T('Atom masses: H = 1 u, O = 16 u (u = atomic mass unit).'));
reset();L.play();
