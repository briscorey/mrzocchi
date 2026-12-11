window.MZX=window.MZX||{};window.MZX['m-parallelogram']=function(el,api){
//@KIT
css('mzx-m-parallelogram','.mzx-m-parallelogram .pg-grid line{stroke:#E8D9C2;stroke-width:1}');
el.classList.add('mzx-m-parallelogram');
var b=5,h=3,s=2,t=0,u=30,ox=48,oy=212,anim=0;
head(el,T('Drag the corners to change the parallelogram. Then cut off the triangle and slide it across.'));
var svg=mksvg(el,480,250,T('Parallelogram on a square grid'));
var gg=S(svg,'g',{'class':'pg-grid'});
for(var i=0;i<=14;i++)S(gg,'line',{x1:ox+i*u,y1:oy-6*u-10,x2:ox+i*u,y2:oy});
for(i=0;i<=6;i++)S(gg,'line',{x1:ox,y1:oy-i*u,x2:ox+14*u,y2:oy-i*u});
var trap=S(svg,'path',{fill:C.gold,stroke:INK,'stroke-width':3,'stroke-linejoin':'round'});
var tri=S(svg,'path',{fill:C.orange,stroke:INK,'stroke-width':3,'stroke-linejoin':'round'});
var hl=S(svg,'line',{stroke:C.blue,'stroke-width':3,'stroke-dasharray':'7 5'}),sq=S(svg,'path',{fill:'none',stroke:C.blue,'stroke-width':2.5});
var lb=tx(svg,0,0,'',{'text-anchor':'middle','font-size':16,fill:'#C25E00'}),lh=tx(svg,0,0,'',{'font-size':16,fill:C.blue,stroke:'#FFF7EA','stroke-width':4,'paint-order':'stroke'}),ls=tx(svg,0,0,'',{'font-size':13,'text-anchor':'end'});
function hd(lab,fn){return handle(svg,lab,fn,'#fff')}
var h1=hd(T('Top-left corner: arrows change the lean and the height'),function(x,y){s=cl(s+x*.5,0,Math.min(b,4));h=cl(h+y,1,6);draw()}),h2=hd(T('Bottom-right corner: arrows change the base'),function(x,y){b=cl(b+(x||y),2,10);s=Math.min(s,b);draw()});
function X(x){return ox+x*u}function Y(y){return oy-y*u}
drag(svg,h1,function(p){s=cl(Math.round((p.x-ox)/u*2)/2,0,Math.min(b,4));h=cl(Math.round((oy-p.y)/u),1,6);draw()});
drag(svg,h2,function(p){b=cl(Math.round((p.x-ox)/u-0),2,10);s=Math.min(s,b);draw()});
var row=H(el,'div','mzx-row');
var sl=rng(row,T('Cut and slide'),0,100,1,0,function(v){t=v/100;draw()},function(v){return v+'%'});
var go=btn(row,T('Cut & slide')+' ▶',function(){var to=t<1?1:0;if(api.reduced()){t=to;sl.set(t*100);draw();return}cancelAnimationFrame(anim);var f=t,st=performance.now();(function k(n){var q=Math.min(1,(n-st)/900);q=q<.5?2*q*q:1-Math.pow(-2*q+2,2)/2;t=f+(to-f)*q;sl.set(Math.round(t*100));draw();if(q<1)anim=requestAnimationFrame(k)})(st)});
var out=H(el,'p','k-eq');
var tk=task(el,T('Make a parallelogram with an area of <b>24 square units</b> that is <b>not</b> a rectangle (it must lean).'));
note(el,T('Sliding the triangle never changes the area. The slanted side is not used: only the base and the perpendicular height matter, so A = b × h.'));
function draw(){var dx=t*b;
trap.setAttribute('d','M'+X(s)+' '+Y(0)+'L'+X(b)+' '+Y(0)+'L'+X(b+s)+' '+Y(h)+'L'+X(s)+' '+Y(h)+'Z');
tri.setAttribute('d','M'+X(dx)+' '+Y(0)+'L'+X(s+dx)+' '+Y(0)+'L'+X(s+dx)+' '+Y(h)+'Z');
tri.style.display=s>0?'':'none';
hl.setAttribute('x1',X(s));hl.setAttribute('x2',X(s));hl.setAttribute('y1',Y(0));hl.setAttribute('y2',Y(h));
var k=10;sq.setAttribute('d','M'+(X(s)+k)+' '+Y(0)+'v'+(-k)+'h'+(-k));sq.style.display=s>0?'':'none';
lb.setAttribute('x',X(b/2+(t>.99?s:0)));lb.setAttribute('y',oy+24);lb.textContent=T('base')+' = '+b;
lh.setAttribute('x',X(s)+7);lh.setAttribute('y',Y(h/2)+5);lh.textContent=T('height')+' = '+h;
var sd=Math.sqrt(s*s+h*h);ls.setAttribute('x',X(s/2)-6);ls.setAttribute('y',Y(h/2)-4);ls.textContent=s>0&&t<.05?T('slanted')+' ≈ '+fmt(sd,1):'';
h1.setAttribute('transform','translate('+X(s)+','+Y(h)+')');h2.setAttribute('transform','translate('+X(b)+','+Y(0)+')');
h1.setAttribute('aria-valuetext',T('lean')+' '+s+', '+T('height')+' '+h);h2.setAttribute('aria-valuetext',T('base')+' '+b);
var A=b*h;out.innerHTML=(t>.99&&s>0?T('Rectangle')+': ':'')+'A = <span class="o">'+b+'</span> × <span class="b">'+h+'</span> = <span class="j">'+A+'</span> '+T('square units');
go.textContent=t<1?T('Cut & slide')+' ▶':'◀ '+T('Slide back');
if(A===24&&s>0)tk.win(T('Area 24 with a lean: base × height still works!'))}
draw()};
