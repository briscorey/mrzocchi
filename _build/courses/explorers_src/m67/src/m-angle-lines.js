window.MZX=window.MZX||{};window.MZX['m-angle-lines']=function(el,api){
//@KIT
el.classList.add('mzx-m-angle-lines');
var th=65,cx=240,cy=150,R=150,step=0;
head(el,T('Two straight lines cross. Drag either end of the orange line to turn it. Watch all four angles.'));
var svg=mksvg(el,480,300,T('Two intersecting lines with four angles'));
var sec=S(svg,'g');
S(svg,'line',{x1:cx-200,y1:cy,x2:cx+200,y2:cy,stroke:INK,'stroke-width':5,'stroke-linecap':'round'});
var ln=S(svg,'line',{stroke:C.orange,'stroke-width':5,'stroke-linecap':'round'});
var lab=S(svg,'g');S(svg,'circle',{cx:cx,cy:cy,r:5,fill:INK});
function rad(a){return a*Math.PI/180}
function pt(a,r){return[cx+r*Math.cos(rad(a)),cy-r*Math.sin(rad(a))]}
var ha=handle(svg,T('End of the turning line: arrows turn it'),function(x,y){set(th+(x?-x:y))},C.orange,10),hb=handle(svg,T('Other end of the turning line'),function(x,y){set(th+(x?-x:y))},C.orange,10);
function set(v){th=cl(Math.round(v),5,175);draw()}
function dg(q){var a=Math.atan2(cy-q.y,q.x-cx)*180/Math.PI;if(a<0)a+=180;set(a)}
drag(svg,ha,dg);drag(svg,hb,dg);
var out=H(el,'p','k-eq'),o2=H(el,'p','');o2.style.cssText='text-align:center;font-weight:800;margin:.1rem 0;color:#5a4636';
var tk=task(el,'');
note(el,T('Vertical (opposite) angles are always equal. Angles next to each other on a straight line are supplementary: they add to 180°. All four angles add to 360°.'));
function wedge(a0,a1,r,fill){var p=pt(a0,r),q=pt(a1,r);S(sec,'path',{d:'M'+cx+' '+cy+'L'+p[0].toFixed(1)+' '+p[1].toFixed(1)+'A'+r+' '+r+' 0 0 0 '+q[0].toFixed(1)+' '+q[1].toFixed(1)+'Z',fill:fill,stroke:INK,'stroke-width':2})}
function draw(){var p=pt(th,R),q=pt(th+180,R);ln.setAttribute('x1',q[0]);ln.setAttribute('y1',q[1]);ln.setAttribute('x2',p[0]);ln.setAttribute('y2',p[1]);
ha.setAttribute('transform','translate('+p[0]+','+p[1]+')');hb.setAttribute('transform','translate('+q[0]+','+q[1]+')');ha.setAttribute('aria-valuenow',th);hb.setAttribute('aria-valuenow',th);
sec.innerHTML='';lab.innerHTML='';var s=180-th,A=[[0,th,C.gold,th],[th,180,'#9ED8F2',s],[180,180+th,C.gold,th],[180+th,360,'#9ED8F2',s]];
A.forEach(function(o,i){var r=o[3]<40?62:46;wedge(o[0],o[1],r,o[2]);var m=pt((o[0]+o[1])/2,r+(o[3]<40?22:30));tx(lab,m[0],m[1]+6,o[3]+'°',{'text-anchor':'middle','font-size':18,fill:i%2?'#2C6E91':'#90610C',stroke:'#FFF7EA','stroke-width':5,'paint-order':'stroke'})});
out.innerHTML='<span style="color:#90610C">'+th+'°</span> + <span class="b">'+s+'°</span> = 180°';
o2.textContent=T('Vertical angles')+': '+th+'° = '+th+'° '+T('and')+' '+s+'° = '+s+'° · '+T('Total')+': 360°';
if(tk.ok)return;
if(step===0){tk.set(T('Step 1/2: make all <b>four angles equal</b>.'));if(th===90){step=1;tk.set('✔ '+T('All four are 90°: the lines are perpendicular.'));setTimeout(draw,1500);return}}
if(step===1){tk.set(T('Step 2/2: make one angle exactly <b>3 times</b> the angle next to it.'));if(th===45||th===135)tk.win(T('45° and 135°: 135 = 3 × 45, and 45 + 135 = 180.'))}}
draw()};
