window.MZX=window.MZX||{};window.MZX['m-scale-area']=function(el,api){
//@KIT
css('mzx-m-scale-area','.mzx-m-scale-area .sa-tb{margin:.3rem auto;border-collapse:collapse;background:#fff;border:2px solid #2A1A0D;font-weight:800;font-size:.95rem}.mzx-m-scale-area .sa-tb td,.mzx-m-scale-area .sa-tb th{border:1px solid #E8D9C2;padding:.25rem .6rem;text-align:center;color:#2A1A0D}.mzx-m-scale-area .sa-tb th{font-size:.78rem;background:#FFF7EA}.mzx-m-scale-area .sa-tb .k{color:#C23A1A}');
el.classList.add('mzx-m-scale-area');
var w=3,h=2,k=2,G=[9,.25,6.25],gi=0;
head(el,T('Choose a rectangle and a scale factor. Count how many copies of the original fit inside the scaled copy.'));
var svg=mksvg(el,480,250,T('Original rectangle and scaled copy'));var g=S(svg,'g');
var row=H(el,'div','mzx-row');row.style.justifyContent='center';
var s1=stp(row,T('width'),function(){return w},function(v){w=cl(v,1,4);draw()},1,4),s2=stp(row,T('height'),function(){return h},function(v){h=cl(v,1,4);draw()},1,4);
var row2=H(el,'div','mzx-row');var sl=rng(row2,T('Scale factor')+' k =',.5,3,.5,k,function(v){k=v;draw()});
var tb=H(el,'div');tb.style.overflowX='auto';
var tk=task(el,'');
note(el,T('When every length is multiplied by k, the area is multiplied by k × k = k². Double the lengths gives 4 times the area, not 2 times.'));
function rect(x,y,ww,hh,fill,grid,u){S(g,'rect',{x:x,y:y,width:ww,height:hh,fill:fill,stroke:'none'});
if(grid){for(var i=u;i<ww-.5;i+=u)S(g,'line',{x1:x+i,y1:y,x2:x+i,y2:y+hh,stroke:INK,'stroke-width':1,opacity:.3});for(i=u;i<hh-.5;i+=u)S(g,'line',{x1:x,y1:y+i,x2:x+ww,y2:y+i,stroke:INK,'stroke-width':1,opacity:.3})}}
function draw(){s1.refresh();s2.refresh();g.innerHTML='';
var u=Math.min(30,380/(w*(1+k)),200/(k*h),200/h),ow=w*u,oh=h*u,cw=k*ow,ch=k*oh,top=30,x1=40,x2=x1+ow+44,bot=top+Math.max(oh,ch);
rect(x1,bot-oh,ow,oh,C.gold,1,u);rect(x2,bot-ch,cw,ch,C.sky,1,u);
if(k%1===0){for(var i=0;i<k;i++)for(var j=0;j<k;j++)S(g,'rect',{x:x2+i*ow,y:bot-ch+j*oh,width:ow,height:oh,fill:'none',stroke:C.bronze,'stroke-width':2.5,'stroke-dasharray':'7 4'})}
if(k===.5){for(i=0;i<2;i++)for(j=0;j<2;j++)S(g,'rect',{x:x1+i*cw,y:bot-oh+j*ch,width:cw,height:ch,fill:'none',stroke:C.blue,'stroke-width':2.5,'stroke-dasharray':'6 4'})}
S(g,'rect',{x:x1,y:bot-oh,width:ow,height:oh,fill:'none',stroke:INK,'stroke-width':3.5});S(g,'rect',{x:x2,y:bot-ch,width:cw,height:ch,fill:'none',stroke:INK,'stroke-width':3.5});
tx(g,x1+ow/2,bot+20,w,{'text-anchor':'middle','font-size':15});tx(g,x1-8,bot-oh/2+5,h,{'text-anchor':'end','font-size':15});
tx(g,x2+cw/2,bot+20,fmt(k*w),{'text-anchor':'middle','font-size':15,fill:'#2C6E91'});tx(g,x2+cw+8,bot-ch/2+5,fmt(k*h),{'font-size':15,fill:'#2C6E91'});
tx(g,x1+ow/2,bot-oh-10,T('original'),{'text-anchor':'middle','font-size':13});tx(g,x2+cw/2,bot-ch-10,T('copy')+' ×'+fmt(k),{'text-anchor':'middle','font-size':13});
svg.setAttribute('viewBox','0 0 480 '+(bot+34));
var A=w*h,B=k*w*k*h;
tb.innerHTML='<table class="sa-tb"><tr><th></th><th>'+T('Original')+'</th><th>'+T('Copy')+'</th><th>'+T('Change')+'</th></tr><tr><th>'+T('Lengths')+'</th><td>'+w+' × '+h+'</td><td>'+fmt(k*w)+' × '+fmt(k*h)+'</td><td class="k">× '+fmt(k)+'</td></tr><tr><th>'+T('Area')+'</th><td>'+A+'</td><td>'+fmt(B)+'</td><td class="k">× '+fmt(k*k)+' = '+fmt(k)+'²</td></tr></table>';
var goal=G[gi];if(!tk.ok)tk.set(T('Round')+' '+(gi+1)+'/3: '+T('make a copy whose area is')+' <b>× '+fmt(goal)+'</b> '+T('the original area')+'.');
if(Math.abs(k*k-goal)<1e-9){gi++;if(gi>=3)tk.win(T('Area × 9, × ¼ and × 6.25 need k = 3, ½ and 2.5. Area changes by k².'));else{var gg=goal;tk.set('✔ k = '+fmt(k)+' '+T('gives area')+' × '+fmt(gg)+'!');setTimeout(draw,1300)}}}
draw()};
