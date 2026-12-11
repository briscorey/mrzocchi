window.MZX=window.MZX||{};window.MZX['m-pi-roller']=function(el,api){
//@KIT
el.classList.add('mzx-m-pi-roller');
var d=2,t=0,s=28,x0=60,gy=160,anim=0,PI=Math.PI;
head(el,T('Roll the wheel one full turn. The orange track is its circumference. How many diameters fit along it?'));
var svg=mksvg(el,480,222,T('A circle rolling along a line'));
var dm=S(svg,'g');
S(svg,'line',{x1:10,y1:gy,x2:470,y2:gy,stroke:INK,'stroke-width':3,'stroke-linecap':'round'});
var tr=S(svg,'line',{y1:gy,y2:gy,stroke:C.orange,'stroke-width':7,'stroke-linecap':'round'});
var fin=S(svg,'g');
var wh=S(svg,'g'),cir=S(wh,'circle',{fill:'#fff',stroke:C.orange,'stroke-width':5}),dia=S(wh,'line',{stroke:C.blue,'stroke-width':4,'stroke-linecap':'round'}),hub=S(wh,'circle',{r:4,fill:INK}),dot=S(wh,'circle',{r:6,fill:C.red,stroke:INK,'stroke-width':2});
var row=H(el,'div','mzx-row');
var sd=rng(row,T('Diameter')+' d =',1,4,.5,d,function(v){d=v;t=0;sr.set(0);draw()});
var sr=rng(row,T('Roll'),0,100,1,0,function(v){t=v/100;draw()},function(v){return v+'%'});
var go=btn(row,'',function(){var to=t<1?1:0;if(api.reduced()){t=to;sr.set(t*100);draw();return}cancelAnimationFrame(anim);var f=t,st=performance.now(),dur=1600;(function k(n){var q=Math.min(1,(n-st)/dur);q=q<.5?2*q*q:1-Math.pow(-2*q+2,2)/2;t=f+(to-f)*q;sr.set(Math.round(t*100));draw();if(q<1)anim=requestAnimationFrame(k)})(st)});
var out=H(el,'p','k-eq'),o2=H(el,'p','');o2.style.cssText='text-align:center;font-weight:800;margin:.1rem 0;color:#5a4636';
var tk=task(el,T('A wheel travels about <b>9.42 units</b> in one full turn. Find its diameter, then roll it to check.'));
note(el,T('For every circle, the circumference is a bit more than 3 diameters: exactly π ≈ 3.14 diameters. So C = π × d.'));
function draw(){var r=d/2*s,Cc=PI*d,cx=x0+t*Cc*s,cy=gy-r-2.5;
dm.innerHTML='';for(var j=0;j<3;j++){var a=x0+j*d*s,b=x0+(j+1)*d*s;S(dm,'path',{d:'M'+a+' '+(gy+12)+'v8H'+b+'v-8',fill:'none',stroke:C.blue,'stroke-width':2.5});tx(dm,(a+b)/2,gy+38,(j+1)+'d',{'text-anchor':'middle','font-size':14,fill:'#2C6E91'})}
var e3=x0+3*d*s,eC=x0+Cc*s;S(dm,'path',{d:'M'+e3+' '+(gy+12)+'v8H'+eC+'v-8',fill:'none',stroke:C.red,'stroke-width':2.5});tx(dm,eC+4,gy+38,'+0.14d',{'font-size':12,fill:'#B33A1E'});
fin.innerHTML='';S(fin,'line',{x1:eC,y1:gy-d*s-14,x2:eC,y2:gy+4,stroke:INK,'stroke-width':2,'stroke-dasharray':'4 4'});tx(fin,eC,gy-d*s-20,T('1 turn'),{'text-anchor':'middle','font-size':12});
tr.setAttribute('x1',x0);tr.setAttribute('x2',x0+t*Cc*s);tr.style.display=t>0?'':'none';
cir.setAttribute('r',r);dia.setAttribute('x1',-r);dia.setAttribute('x2',r);dia.setAttribute('y1',0);dia.setAttribute('y2',0);dot.setAttribute('cx',0);dot.setAttribute('cy',r);
wh.setAttribute('transform','translate('+cx+','+cy+') rotate('+(t*360)+')');
out.innerHTML='C = π × <span class="b">'+fmt(d)+'</span> ≈ 3.14 × '+fmt(d)+' ≈ <span class="o">'+fmt(Cc)+'</span> '+T('units');
o2.textContent=T('Rolled so far')+': '+fmt(t*Cc)+' '+T('units')+' = '+fmt(t*PI,2)+' '+T('diameters');
go.textContent=t<1?T('Roll')+' ▶':'◀ '+T('Roll back');
if(d===3&&t===1)tk.win(T('d = 3: one turn rolls 3 × 3.14 ≈ 9.42 units. Diameter = circumference ÷ π.'))}
draw()};
