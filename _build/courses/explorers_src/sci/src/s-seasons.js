/* s-seasons: Earth's tilted orbit, noon Sun height and day length for a chosen latitude (Grade 8 seasons) */
var K=kit(el,api,'s-seasons',{vb:'0 0 480 300',
lead:T('Drag Earth around its orbit or use the date slider. Pick a latitude and see how high the noon Sun climbs and how long the day lasts.'),
alt:T('Earth orbiting the Sun with a tilted axis, beside a view of the noon Sun from the ground.'),
task:T('Move to 35° S (like Sydney or Cape Town). Find the date when the noon Sun is highest there.'),
notice:T('In summer the noon Sun is higher, so sunlight is concentrated on a smaller area, and the days are longer. The two hemispheres have opposite seasons. With 0° tilt every date looked the same, so the tilt causes the seasons, not the distance. Earth is actually closest to the Sun in early January.'),
css:'.mzx-s-seasons .se-l{font-size:15px}.mzx-s-seasons .se-s{font-size:13px;fill:#6E5A48}@media (max-width:560px){.mzx-s-seasons .se-s{font-size:15px}.mzx-s-seasons .se-l{font-size:17px}}'});
var svg=K.svg,C=K.C,ink=C.ink,i,D2R=Math.PI/180;
var st={d:172,lat:40,tilt:23.5},CX=128,CY=150,RX=108,RY=52;
S('rect',{width:254,height:300,fill:'#1F2A44'},svg);
for(i=0;i<40;i++)S('circle',{cx:(i*97)%250,cy:(i*61)%296,r:i%3?0.8:1.4,fill:'#fff',opacity:.7},svg);
S('ellipse',{cx:CX,cy:CY,rx:RX,ry:RY,fill:'none',stroke:'#9FB3D9','stroke-width':2,'stroke-dasharray':'5 6'},svg);
[[-1,0],[0,1],[1,0],[0,-1]].forEach(function(m,k){var tx=S('text',{x:CX+m[0]*RX,y:CY+(m[0]?32:m[1]*(RY+10)+(m[1]>0?14:-4)),'text-anchor':m[0]<0?'start':m[0]>0?'end':'middle',class:'se-s',style:'fill:#C9D6EE'},svg);
tx.textContent=new Date(2026,[5,8,11,2][k],21).toLocaleDateString(undefined,{month:'short'})});
var sunG=S('g',{transform:'translate('+CX+','+CY+')'},svg);for(i=0;i<8;i++)S('line',{x1:0,y1:-24,x2:0,y2:-31,transform:'rotate('+i*45+')',stroke:C.gold,'stroke-width':3,'stroke-linecap':'round'},sunG);S('circle',{r:19,fill:C.gold,stroke:ink,'stroke-width':3},sunG);
var earth=S('g',{class:'mzx-s-drag',tabindex:0,role:'slider','aria-label':T('Earth position in its orbit')},svg);
S('circle',{r:26,fill:'transparent'},earth);S('circle',{r:15,fill:C.sky,stroke:ink,'stroke-width':3},earth);
var land=S('path',{d:'M-8 -8q6 -4 10 2t-2 8q-6 2 -8 -4zM4 4q5 0 6 5q-4 3 -7 -1z',fill:C.jade},earth);
var night=S('path',{fill:'#0E1526',opacity:.62},earth),axis=S('line',{stroke:ink,'stroke-width':3,'stroke-linecap':'round'},earth),axisN=S('text',{class:'se-s',style:'fill:#fff;font-size:12px','text-anchor':'middle'},earth);
S('circle',{r:15,fill:'none',stroke:ink,'stroke-width':3},earth);
// right panel
S('rect',{x:254,width:226,height:300,fill:'#EAF6FD'},svg);S('rect',{x:254,y:236,width:226,height:64,fill:C.bamboo},svg);S('line',{x1:254,x2:480,y1:236,y2:236,stroke:ink,'stroke-width':3},svg);
var title=S('text',{x:367,y:22,'text-anchor':'middle',class:'se-l'},svg);
S('rect',{x:270,y:32,width:194,height:16,rx:8,fill:'#22305A',stroke:ink,'stroke-width':2},svg);var dayB=S('rect',{y:34,height:12,rx:6,fill:C.gold},svg);var dayT=S('text',{x:367,y:66,'text-anchor':'middle',class:'se-s'},svg);
var OX=316,beam=S('path',{fill:C.gold,opacity:.35},svg),patch=S('line',{y1:237,y2:237,stroke:C.orange,'stroke-width':7,'stroke-linecap':'round'},svg);
var arc=S('path',{fill:'none',stroke:ink,'stroke-width':2.5},svg),angT=S('text',{class:'se-l'},svg),nsun=S('circle',{r:13,fill:C.gold,stroke:ink,'stroke-width':3},svg);
var pr=S('g',{transform:'translate('+OX+',236)'},svg);S('circle',{cy:-26,r:6,fill:C.peach,stroke:ink,'stroke-width':2.5},pr);S('path',{d:'M0 -20V-8M-7 -15H7M0 -8L-5 0M0 -8L5 0',stroke:ink,'stroke-width':2.5,fill:'none','stroke-linecap':'round'},pr);
var spread=S('text',{x:367,y:262,'text-anchor':'middle',class:'se-s',style:'fill:#2A1A0D'},svg),polar=S('text',{x:367,y:150,'text-anchor':'middle',class:'se-l'},svg);
function dec(){return -st.tilt*Math.cos(2*Math.PI*(st.d+10)/365)}
function noon(){var a=90-Math.abs(st.lat-dec());return a}
function dayLen(){var x=-Math.tan(st.lat*D2R)*Math.tan(dec()*D2R);if(x>=1)return 0;if(x<=-1)return 24;return 2*Math.acos(x)/D2R/15}
function latS(v){return Math.abs(v)+'° '+(v>0?T('N'):v<0?T('S'):'')}
function dateS(d){return new Date(2026,0,1+Math.round(d)).toLocaleDateString(undefined,{day:'numeric',month:'short'})}
function season(){if(st.tilt<1)return T('No seasons');var m=(st.d-79+365)%365,q=Math.floor(m/91.3),N=[T('Spring'),T('Summer'),T('Autumn'),T('Winter')],k=st.lat>=0?q:(q+2)%4;return N[Math.min(3,k)]}
function draw(){var th=Math.PI+2*Math.PI*(st.d-172)/365,ex=CX+RX*Math.cos(th),ey=CY-RY*Math.sin(th);earth.setAttribute('transform','translate('+ex.toFixed(1)+','+ey.toFixed(1)+')');
var ph=Math.atan2(CY-ey,CX-ex),r=15,a1=ph+Math.PI/2,a2=ph-Math.PI/2;night.setAttribute('d','M'+(r*Math.cos(a1)).toFixed(2)+' '+(r*Math.sin(a1)).toFixed(2)+'A'+r+' '+r+' 0 0 1 '+(r*Math.cos(a2)).toFixed(2)+' '+(r*Math.sin(a2)).toFixed(2)+'Z');
var tx=Math.sin(st.tilt*D2R),ty=-Math.cos(st.tilt*D2R);axis.setAttribute('x1',-tx*24);axis.setAttribute('y1',-ty*24);axis.setAttribute('x2',tx*24);axis.setAttribute('y2',ty*24);axisN.setAttribute('x',tx*32);axisN.setAttribute('y',ty*32+4);axisN.textContent='N';
earth.setAttribute('aria-valuetext',dateS(st.d));
var al=noon(),dl=dayLen();title.textContent=T('Noon at')+' '+latS(st.lat)+', '+dateS(st.d);
var w=194*dl/24;dayB.setAttribute('x',367-w/2);dayB.setAttribute('width',Math.max(0,w));dayT.textContent=T('daylight')+' '+nf(dl,1)+' h · '+T('night')+' '+nf(24-dl,1)+' h';
var show=al>0.5;[beam,patch,arc,angT,nsun].forEach(function(e){e.style.display=show?'':'none'});polar.textContent=show?'':T('The Sun stays below the horizon');
if(show){var A=(al>90?180-al:al)*D2R,R=140,ux=Math.cos(A),uy=-Math.sin(A),sx=OX+R*ux,sy=236+R*uy,L=16/Math.sin(Math.max(A,0.08));
nsun.setAttribute('cx',sx);nsun.setAttribute('cy',sy);beam.setAttribute('d','M'+(OX-L)+' 236L'+(OX+L)+' 236L'+(OX+L+ux*R)+' '+(236+uy*R)+'L'+(OX-L+ux*R)+' '+(236+uy*R)+'Z');
patch.setAttribute('x1',Math.max(258,OX-L));patch.setAttribute('x2',Math.min(476,OX+L));
var ar=34;arc.setAttribute('d','M'+(OX+ar)+' 236A'+ar+' '+ar+' 0 0 0 '+(OX+ar*Math.cos(A)).toFixed(1)+' '+(236-ar*Math.sin(A)).toFixed(1));
angT.setAttribute('x',OX+(ar+10)*Math.cos(A/2)+2);angT.setAttribute('y',236-(ar+10)*Math.sin(A/2)+6);angT.setAttribute('text-anchor','start');angT.textContent=nf(al,0)+'°';spread.textContent=T('sunlight spread')+' ×'+nf(1/Math.sin(Math.max(A,0.01)),1)}else spread.textContent='';
oA(show?nf(al,0)+'°':T('below horizon'));oD(nf(dl,1)+' h');oS(season());oR(nf(149.6*(1-0.0167*Math.cos(2*Math.PI*(st.d-3)/365)),1)+' '+T('million km'));
if(st.lat<=-30&&st.tilt>=20&&Math.abs(st.d-354)<=10)K.win(T('December! When it is summer in the south, the noon Sun is highest there.'))}
var r1=K.row(),r2=K.row();
var sD=K.slider(r1,{label:T('Date'),min:0,max:364,val:st.d,fmt:dateS,on:function(v){st.d=v;draw()}});
K.slider(r1,{label:T('Latitude'),min:-66,max:66,val:st.lat,fmt:latS,on:function(v){st.lat=v;draw()}});
K.slider(r2,{label:T('Tilt of Earth\'s axis'),min:0,max:35,step:0.5,val:st.tilt,fmt:function(v){return nf(v,1)+'°'},on:function(v){st.tilt=v;draw()}});
var L=K.loop(function(dt){st.d=(st.d+dt*40)%365;sD.set(Math.floor(st.d));draw()}),bw=H('div',{class:'mzx-s-btns'},r2),pb=K.playBtn(bw,L);
var oA=K.out(T('Noon Sun height')),oD=K.out(T('Day length')),oS=K.out(T('Season here')),oR=K.out(T('Distance from Sun'));
drag(svg,earth,function(p,ph){if(ph!==1&&ph!==0)return;L.pause();pb.sync();var th=Math.atan2(-(p.y-CY)/RY,(p.x-CX)/RX),d=172+(th-Math.PI)/(2*Math.PI)*365;st.d=Math.round(((d%365)+365)%365);sD.set(st.d);draw()});
earth.addEventListener('keydown',function(e){var k={ArrowRight:5,ArrowUp:5,ArrowLeft:-5,ArrowDown:-5}[e.key];if(!k)return;e.preventDefault();st.d=(st.d+k+365)%365;sD.set(st.d);draw()});
draw();
