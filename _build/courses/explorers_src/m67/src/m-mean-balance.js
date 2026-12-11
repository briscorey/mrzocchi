window.MZX=window.MZX||{};window.MZX['m-mean-balance']=function(el,api){
//@KIT
el.classList.add('mzx-m-mean-balance');
var d=[4,8,6,10,7],f=3,ang=0,tgt=0,raf=0,phase=0,by=150;
head(el,T('The data sit on a see-saw. Drag the ▲ to find the balance point, and drag the dots to change the data.'));
var svg=mksvg(el,480,236,T('Dot plot on a balance beam'));
function X(v){return 40+v*40}
S(svg,'line',{x1:10,y1:196,x2:470,y2:196,stroke:INK,'stroke-width':3,'stroke-linecap':'round'});
var beam=S(svg,'g');
S(beam,'rect',{x:22,y:by,width:436,height:12,rx:6,fill:C.bronze,stroke:INK,'stroke-width':3});
for(var v=0;v<=10;v++){S(beam,'line',{x1:X(v),y1:by+2,x2:X(v),y2:by+10,stroke:'#fff','stroke-width':2});tx(beam,X(v),by+30,v,{'text-anchor':'middle','font-size':13})}
var mk=S(beam,'g'),dg=S(beam,'g');
var fu=S(svg,'g',{'class':'k-hd'});S(fu,'path',{d:'M0 0 L-20 34 H20Z',fill:C.jade,stroke:INK,'stroke-width':3,'stroke-linejoin':'round'});S(fu,'rect',{x:-26,y:-4,width:52,height:44,fill:'transparent'});
keys(fu,T('Balance point'),function(x,y){f=cl(Math.round((f+(x||y)*.2)*5)/5,0,10);draw()});
drag(svg,fu,function(q){f=cl(Math.round((q.x-40)/40*5)/5,0,10);draw()});
var out=H(el,'p','k-eq'),info=H(el,'p','');info.style.cssText='text-align:center;font-weight:800;margin:.1rem 0;color:#5a4636';
var tk=task(el,'');
note(el,T('The beam balances exactly at the mean: the distances of the dots on the left of it add up to the distances on the right. Drag one dot to 10 and watch how far one outlier pulls the mean.'));
var dots=d.map(function(_,i){var g=S(dg,'g',{'class':'k-hd'});S(g,'circle',{r:11,fill:C.orange,stroke:INK,'stroke-width':3});S(g,'circle',{r:20,fill:'transparent'});
keys(g,T('Data value')+' '+(i+1),function(x,y){d[i]=cl(d[i]+(x||y),0,10);draw()});drag(svg,g,function(q){d[i]=cl(Math.round((q.x-40)/40),0,10);draw()},beam);return g});
function draw(){var n=d.length,sum=d.reduce(function(a,b){return a+b},0),m=sum/n,tq=d.reduce(function(a,b){return a+b-f},0),bal=Math.abs(tq)<1e-9;
var arm=tq>0?458-X(f):X(f)-22,mA=Math.min(8,Math.asin(Math.min(1,30/Math.max(arm,1)))*180/Math.PI);tgt=cl(tq*1.2,-mA,mA);var cnt={};
d.forEach(function(v,i){var k=cnt[v]=(cnt[v]||0)+1;dots[i].setAttribute('transform','translate('+X(v)+','+(by-12-(k-1)*23)+')');dots[i].setAttribute('aria-valuenow',v)});
fu.setAttribute('transform','translate('+X(f)+','+(by+12)+')');fu.setAttribute('aria-valuetext',fmt(f,1));
mk.innerHTML='';if(bal){S(mk,'line',{x1:X(m),y1:by-6,x2:X(m),y2:20,stroke:C.jade,'stroke-width':3,'stroke-dasharray':'6 4'});tx(mk,X(m),16,T('mean')+' = '+fmt(m),{'text-anchor':'middle','font-size':15,fill:'#0F7C63'})}
out.innerHTML='<span class="nw">'+d.join(' + ')+' = '+sum+'</span> &nbsp;→&nbsp; <span class="nw">'+sum+' ÷ '+n+' = <span class="j">'+(phase||bal?fmt(m):'?')+'</span></span>';
info.textContent=bal?'⚖️ '+T('Balanced!'):(tq>0?T('Tips right: move the ▲ right'):T('Tips left: move the ▲ left'));
if(phase===0){tk.set(T('Step 1: drag the green ▲ until the beam <b>balances</b>.'));if(bal){phase=1}}
if(phase===1&&!tk.ok){tk.set(T('Step 2: move the dots so the mean is <b>6</b>, but with <b>no dot on 6</b>.'));if(m===6&&d.indexOf(6)<0&&bal)tk.win(T('Mean 6 with no 6 in the data: the mean is a balance point, not always a data value.'));else if(m===6&&d.indexOf(6)<0)tk.set(T('Mean 6, no dot on 6. Now balance the beam to check!'))}
anim()}
function anim(){if(api.reduced()){ang=tgt;rot();return}cancelAnimationFrame(raf);(function k(){ang+=(tgt-ang)*.18;rot();if(Math.abs(tgt-ang)>.05)raf=requestAnimationFrame(k);else{ang=tgt;rot()}})()}
function rot(){beam.setAttribute('transform','rotate('+ang.toFixed(2)+' '+X(f)+' '+(by+12)+')')}
draw()};
