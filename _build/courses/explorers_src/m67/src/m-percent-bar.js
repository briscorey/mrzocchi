window.MZX=window.MZX||{};window.MZX['m-percent-bar']=function(el,api){
//@KIT
el.classList.add('mzx-m-percent-bar');
var W=80,p=25,x0=40,L=400,round=0,goal=null;
head(el,T('The top of the bar is the percent. The bottom is the amount. Drag the marker.'));
var svg=mksvg(el,480,196,T('Percent bar from 0% to 100%'));
var ticks=S(svg,'g');
S(svg,'rect',{x:x0,y:66,width:L,height:44,rx:8,fill:'#fff',stroke:'none'});
var fl=S(svg,'rect',{x:x0,y:66,height:44,rx:8,fill:C.orange});
var ten=S(svg,'g');
S(svg,'rect',{x:x0,y:66,width:L,height:44,rx:8,fill:'none',stroke:INK,'stroke-width':3.5});
var hd=S(svg,'g',{'class':'k-hd'});
S(hd,'line',{x1:0,y1:52,x2:0,y2:124,stroke:INK,'stroke-width':4});
var b1=S(hd,'rect',{x:-30,y:2,width:60,height:26,rx:8,fill:C.gold,stroke:INK,'stroke-width':2.5}),t1=tx(hd,0,21,'',{'text-anchor':'middle','font-size':16});
var b2=S(hd,'rect',{x:-30,y:148,width:60,height:26,rx:8,fill:C.sky,stroke:INK,'stroke-width':2.5}),t2=tx(hd,0,167,'',{'text-anchor':'middle','font-size':16});
S(hd,'circle',{cx:0,cy:88,r:9,fill:'#fff',stroke:INK,'stroke-width':3});S(hd,'rect',{x:-24,y:0,width:48,height:178,fill:'transparent'});
keys(hd,T('Percent marker'),function(x,y){p=cl(p+(x||y),0,100);draw()});
drag(svg,hd,function(q){p=cl(Math.round((q.x-x0)/L*100),0,100);draw()});
var row=H(el,'div','mzx-row');
var sl=rng(row,T('The whole (100%)'),10,300,10,W,function(v){W=v;draw()});
var out=H(el,'p','k-eq'),how=H(el,'p','');how.style.cssText='text-align:center;margin:.1rem 0;font-weight:700;color:#5a4636';
var tk=task(el,'');
note(el,T('10% is the whole ÷ 10, so every 10% step adds the same amount. To find any percent, build it from 10% and 1% pieces, or multiply by the decimal.'));
var R=[[80,35],[60,15],[250,40],[120,75],[40,85],[200,65],[150,30]];
function next(){var r=R[(round*3+Math.floor(Math.random()*3))%R.length];goal={W:r[0],p:r[1],v:r[0]*r[1]/100};W=goal.W;sl.set(W);p=0;tk.set(T('Round '+(round+1)+'/3:')+' '+T('the whole is')+' <b>'+goal.W+'</b>. '+T('Drag until the bottom shows')+' <b>'+fmt(goal.v)+'</b>. '+T('What percent is that?'));draw()}
function draw(){ticks.innerHTML='';ten.innerHTML='';
for(var k=0;k<=10;k++){var x=x0+k*L/10;S(ticks,'line',{x1:x,y1:58,x2:x,y2:118,stroke:'#B9A78F','stroke-width':1.5});
if(Math.abs(k*10-p)>5&&(k%2===0||(svg.ks||1)<1.25)){tx(ticks,x,48,k*10+'%',{'text-anchor':'middle','font-size':11.5});tx(ticks,x,136,fmt(W*k/10),{'text-anchor':'middle','font-size':11.5})}
if(k<10&&k>0)S(ten,'line',{x1:x,y1:66,x2:x,y2:110,stroke:INK,'stroke-width':1.2,opacity:.35})}
fl.setAttribute('width',Math.max(0,p*L/100));fl.style.display=p?'':'none';
var v=W*p/100;hd.setAttribute('transform','translate('+(x0+p*L/100)+',0)');t1.textContent=p+'%';t2.textContent=fmt(v);
var K=svg.ks||1;[[b1,t1,30,1],[b2,t2,146,0]].forEach(function(o){var w=Math.max(54,o[1].textContent.length*10.5+18)*K,hh=26*K;o[0].setAttribute('width',w);o[0].setAttribute('x',-w/2);o[0].setAttribute('height',hh);o[0].setAttribute('y',o[3]?o[2]-hh:o[2]);o[1].setAttribute('y',o[3]?o[2]-7*K:o[2]+19*K)});
hd.setAttribute('aria-valuenow',p);hd.setAttribute('aria-valuetext',p+'% '+T('of')+' '+W+' = '+fmt(v));
out.innerHTML='<span class="o">'+p+'%</span> '+T('of')+' '+W+' = <span class="b">'+fmt(v)+'</span>';
var tens=Math.floor(p/10),ones=p%10;how.textContent='10% = '+fmt(W/10)+' · 1% = '+fmt(W/100)+' → '+p+'% = '+(tens?tens+' × '+fmt(W/10):'')+(tens&&ones?' + ':'')+(ones?ones+' × '+fmt(W/100):'')+(p?'':'0');
if(goal&&!tk.ok&&W===goal.W&&p===goal.p){var gg=goal;goal=null;round++;if(round>=3)tk.win(T('Three out of three! Percent bars turn a percent into an amount and back again.'));else{tk.set('✔ '+gg.p+'% '+T('of')+' '+gg.W+' = '+fmt(gg.v)+'!');setTimeout(next,1300)}}}
svg.setAttribute('viewBox','0 -14 480 210');svg.redraw=draw;next()};
