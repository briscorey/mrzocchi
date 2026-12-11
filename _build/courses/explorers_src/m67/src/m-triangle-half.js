window.MZX=window.MZX||{};window.MZX['m-triangle-half']=function(el,api){
//@KIT
css('mzx-m-triangle-half','.mzx-m-triangle-half .th-grid line{stroke:#E8D9C2;stroke-width:1}');
el.classList.add('mzx-m-triangle-half');
var b=6,h=4,p=2,r=0,u=24,ox=72,oy=196,anim=0;
head(el,T('Drag the top corner and the base. Then turn a copy of the triangle to build a parallelogram.'));
var svg=mksvg(el,480,236,T('Triangle and its copy on a grid'));
var gg=S(svg,'g',{'class':'th-grid'});
for(var i=-2;i<=16;i++)S(gg,'line',{x1:ox+i*u,y1:oy-6*u-12,x2:ox+i*u,y2:oy});
for(i=0;i<=6;i++)S(gg,'line',{x1:ox-2*u,y1:oy-i*u,x2:ox+16*u,y2:oy-i*u});
var ext=S(svg,'line',{stroke:INK,'stroke-width':2,'stroke-dasharray':'4 4'});
var cg=S(svg,'g'),cp=S(cg,'path',{fill:C.sky,stroke:INK,'stroke-width':3,'stroke-linejoin':'round','fill-opacity':.9});
var tri=S(svg,'path',{fill:C.orange,stroke:INK,'stroke-width':3,'stroke-linejoin':'round'});
var hl=S(svg,'line',{stroke:C.blue,'stroke-width':3,'stroke-dasharray':'7 5'}),sq=S(svg,'path',{fill:'none',stroke:C.blue,'stroke-width':2.5});
var lb=tx(svg,0,0,'',{'text-anchor':'middle','font-size':16,fill:'#C25E00'}),lh=tx(svg,0,0,'',{'font-size':16,fill:C.blue,stroke:'#FFF7EA','stroke-width':4,'paint-order':'stroke'});
function X(x){return ox+x*u}function Y(y){return oy-y*u}
var ha=handle(svg,T('Top corner: arrows move it'),function(x,y){p=cl(p+x*.5,-2,b+2);h=cl(h+y,1,6);draw()});
var hb=handle(svg,T('Base end: arrows change the base'),function(x,y){b=cl(b+(x||y),1,7);p=cl(p,-2,b+2);draw()});
drag(svg,ha,function(q){p=cl(Math.round((q.x-ox)/u*2)/2,-2,b+2);h=cl(Math.round((oy-q.y)/u),1,6);draw()});
drag(svg,hb,function(q){b=cl(Math.round((q.x-ox)/u),1,7);p=cl(p,-2,b+2);draw()});
var row=H(el,'div','mzx-row');
var sl=rng(row,T('Turn the copy'),0,180,1,0,function(v){r=v/180;draw()},function(v){return v+'°'});
var go=btn(row,'',function(){var to=r<1?1:0;if(api.reduced()){r=to;sl.set(r*180);draw();return}cancelAnimationFrame(anim);var f=r,st=performance.now();(function k(n){var q=Math.min(1,(n-st)/1100);q=q<.5?2*q*q:1-Math.pow(-2*q+2,2)/2;r=f+(to-f)*q;sl.set(Math.round(r*180));draw();if(q<1)anim=requestAnimationFrame(k)})(st)});
var out=H(el,'p','k-eq'),out2=H(el,'p','k-eq');out2.style.fontSize='.95rem';
var tk=task(el,T('Make a triangle with an area of <b>12 square units</b> whose height falls <b>outside</b> the triangle.'));
note(el,T('Two copies of any triangle always make a parallelogram with the same base and height, so the triangle is exactly half: A = ½ × b × h. Moving the top corner sideways never changes the area.'));
function draw(){var d='M'+X(0)+' '+Y(0)+'L'+X(b)+' '+Y(0)+'L'+X(p)+' '+Y(h)+'Z';
tri.setAttribute('d',d);cp.setAttribute('d',d);
var mx=X((b+p)/2),my=Y(h/2);cg.setAttribute('transform','rotate('+(-180*r)+' '+mx+' '+my+')');cg.style.display=r>0?'':'none';
var lo=Math.min(0,p),hi=Math.max(b,p);ext.setAttribute('x1',X(lo));ext.setAttribute('x2',X(hi));ext.setAttribute('y1',Y(0));ext.setAttribute('y2',Y(0));
hl.setAttribute('x1',X(p));hl.setAttribute('x2',X(p));hl.setAttribute('y1',Y(0));hl.setAttribute('y2',Y(h));
var k=9,sd=p<=b?1:-1;sq.setAttribute('d','M'+(X(p)+sd*k)+' '+Y(0)+'v'+(-k)+'h'+(-sd*k));
lb.setAttribute('x',X(b/2));lb.setAttribute('y',oy+22);lb.textContent=T('base')+' = '+b;
var hx=p>b?X(p)+7:X(p)+7;lh.setAttribute('x',hx);lh.setAttribute('y',Y(h/2)+5);lh.textContent='h = '+h;
ha.setAttribute('transform','translate('+X(p)+','+Y(h)+')');hb.setAttribute('transform','translate('+X(b)+','+Y(0)+')');
ha.setAttribute('aria-valuetext',T('height')+' '+h);hb.setAttribute('aria-valuetext',T('base')+' '+b);
var A=b*h/2;out.innerHTML=T('Triangle')+': A = ½ × <span class="o">'+b+'</span> × <span class="b">'+h+'</span> = <span class="j">'+fmt(A)+'</span> '+T('square units');
out2.innerHTML=r>.99?T('Parallelogram')+' = <span class="o">'+b+'</span> × <span class="b">'+h+'</span> = '+b*h+' = 2 × '+fmt(A):'&nbsp;';
go.textContent=r<1?T('Turn the copy')+' ▶':'◀ '+T('Turn back');
if(A===12&&(p<0||p>b))tk.win(T('Area 12 with the height outside. ½ × b × h still works!'))}
draw()};
