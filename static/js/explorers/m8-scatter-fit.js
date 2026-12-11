window.MZX=window.MZX||{};
window.MZX['m8-scatter-fit']=function(el,api){'use strict';
(function(go){if(window.MZ8K)return go(window.MZ8K(el,api));var s=document.querySelector('script[data-m8k]');if(!s){s=document.createElement('script');s.src='/js/explorers/m8-kit.js?v=1';s.setAttribute('data-m8k','');document.head.appendChild(s)}
s.addEventListener('load',function(){go(window.MZ8K(el,api))});s.addEventListener('error',function(){el.innerHTML='<p class="mzx-loading">'+api.T('This explorer could not load.')+'</p>'})})(function(K){
var t=K.t,S=K.S,H=K.H,css=K.css,N=K.N,gcd=K.gcd,F=K.F,clamp=K.clamp,txt=K.txt,plane=K.plane,pt=K.pt,drag=K.drag,task=K.task,seg=K.seg,slider=K.slider,C=K.C,INK=C.ink,RM=K.RM;
css('m8-scatter-fit','.mzx-m8-scatter-fit .m8-fig{flex:1.5 1 330px}.mzx-m8-scatter-fit .m8-eq{font:800 1.5rem var(--font-display,system-ui)}.mzx-m8-scatter-fit .m8-meter{height:16px;border:2px solid #2A1A0D;border-radius:99px;background:#fff;overflow:hidden;margin:.25rem 0}.mzx-m8-scatter-fit .m8-meter i{display:block;height:100%;background:#19A887;transition:width .2s}.mzx-m8-scatter-fit .m8-pred{font:800 1.2rem var(--font-display,system-ui);color:#B04F00}.mzx-m8-scatter-fit .m8-warn{color:#9B2D14;font-weight:800;font-size:.88rem}@media (prefers-reduced-motion:reduce){.mzx-m8-scatter-fit .m8-meter i{transition:none}}');
el.classList.add('mzx-m8-scatter-fit');
var X=[1,2,2,3,4,4,5,6,6,7,8,9],Y=[53,51,60,58,69,60,71,72,81,79,87,86],ya=70,yb=75,px=8,best=0;
var n=X.length,mx=0,my=0,sxy=0,sxx=0,i;for(i=0;i<n;i++){mx+=X[i]/n;my+=Y[i]/n}for(i=0;i<n;i++){sxy+=(X[i]-mx)*(Y[i]-my);sxx+=(X[i]-mx)*(X[i]-mx)}
var BM=sxy/sxx,BB=my-BM*mx;function sse(m,b){var s=0;for(var i=0;i<n;i++)s+=Math.pow(Y[i]-(m*X[i]+b),2);return s}var MIN=sse(BM,BB);
var wrap=H('div',{'class':'m8-main'},el),fig=H('div',{'class':'m8-fig'},wrap),side=H('div',{'class':'m8-side'},wrap);
var svg=S('svg',{viewBox:'0 0 470 470',role:'img','aria-label':t('Scatter plot of hours studied and test score with a line of fit')},fig);
var G=plane(svg,{x0:0,x1:10,y0:40,y1:100,L:38,T:6,W:426,H:426,gx:1,gy:5,lx:1,ly:10,edge:1,xt:t('hours studied'),yt:t('test score')});
var g=S('g',{'clip-path':G.clip},svg),res=S('g',{},g),guide=S('g',{},g),bl=S('line',{stroke:C.jade,'stroke-width':3,'stroke-dasharray':'9 7',opacity:0},g);
var lu=S('line',{stroke:INK,'stroke-width':8,'stroke-linecap':'round'},g),ln=S('line',{stroke:C.orange,'stroke-width':4.5,'stroke-linecap':'round'},g);
var dots=X.map(function(x,i){return S('circle',{cx:G.X(x),cy:G.Y(Y[i]),r:8,fill:C.sky,stroke:INK,'stroke-width':2.5},g)});
function hd(){var h=S('g',{},svg);S('circle',{r:18,'class':'m8-ring'},h);S('rect',{x:-11,y:-11,width:22,height:22,rx:6,fill:C.gold,stroke:INK,'stroke-width':3.5},h);S('path',{d:'M-4,-3 0,-7 4,-3M-4,3 0,7 4,3',fill:'none',stroke:INK,'stroke-width':2.2},h);return h}
var ha=hd(),hb=hd();
var ce=H('div',{'class':'m8-card'},side);H('div',{'class':'m8-lab'},ce,t('Your line of fit'));var eq=H('div',{'class':'m8-eq'},ce),cnt=H('div',{style:'font-size:.95rem'},ce);
H('div',{'class':'m8-lab',style:'margin-top:.35rem'},ce,t('How close is it?'));var met=H('div',{'class':'m8-meter'},ce),bar=H('i',{},met);
var sp=slider(side,'',0,12,0.5,px,function(v){px=v;render()});
var cp=H('div',{'class':'m8-card'},side);H('div',{'class':'m8-lab'},cp,t('Prediction'));var pr=H('div',{'class':'m8-pred'},cp),wn=H('div',{'class':'m8-warn'},cp);
function lm(){var m=(yb-ya)/8;return[m,ya-m]}
function render(){var L=lm(),m=L[0],b=L[1],f=function(x){return m*x+b},up=0,dn=0;
 [lu,ln].forEach(function(e){e.setAttribute('x1',G.X(0));e.setAttribute('y1',G.Y(f(0)));e.setAttribute('x2',G.X(10));e.setAttribute('y2',G.Y(f(10)))});
 res.innerHTML='';X.forEach(function(x,i){var d=Y[i]-f(x);if(d>0.25)up++;else if(d<-0.25)dn++;S('line',{x1:G.X(x),x2:G.X(x),y1:G.Y(Y[i]),y2:G.Y(f(x)),stroke:d>0?C.jade:C.red,'stroke-width':2.5,'stroke-dasharray':'4 3'},res)});
 ha.setAttribute('transform','translate('+G.X(1)+','+G.Y(ya)+')');hb.setAttribute('transform','translate('+G.X(9)+','+G.Y(yb)+')');
 ha.setAttribute('aria-label',t('Left end of the line. Use up and down arrows.'));hb.setAttribute('aria-label',t('Right end of the line. Use up and down arrows.'));
 eq.innerHTML='y = '+N(m,1)+'x '+(b<0?'− ':'+ ')+N(Math.abs(b),1);
 cnt.innerHTML='<b style="color:#0E6B55">'+up+'</b> '+t('points above')+' · <b style="color:#C2361A">'+dn+'</b> '+t('points below');
 var q=clamp(MIN/sse(m,b),0,1);bar.style.width=Math.round(q*100)+'%';bar.style.background=q>=.7?C.jade:q>.4?C.gold:C.red;
 var yp=f(px);guide.innerHTML='';var gx=G.X(px),gy=G.Y(yp);
 S('path',{d:'M'+gx+','+G.Y(40)+'V'+gy+'H'+G.X(0),fill:'none',stroke:C.blue,'stroke-width':3,'stroke-dasharray':'7 5'},guide);S('circle',{cx:gx,cy:gy,r:7,fill:C.blue,stroke:INK,'stroke-width':2.5},guide);
 sp.s.innerHTML=t('Hours studied')+': <b>'+N(px,1)+'</b>';sp.i.value=px;pr.textContent=t('About {0} points for {1} hours',N(yp,0),N(px,1));
 wn.textContent=px<1||px>9?t('Careful: this is outside the data, so the prediction is less reliable.'):'';tk.reset()}
function mvH(isA,v){v=clamp(Math.round(v*2)/2,40,100);if(isA)ya=v;else yb=v;render()}
drag(svg,ha,function(x,y){mvH(1,G.iy(y))},function(dx,dy){mvH(1,ya+dy)});drag(svg,hb,function(x,y){mvH(0,G.iy(y))},function(dx,dy){mvH(0,yb+dy)});
var tk=task(el,t('Drag the two gold handles to make a good line of fit: close to the dots, with about the same number of points above and below. Then predict the score for 8 hours.'),function(){var L=lm(),up=0,dn=0;X.forEach(function(x,i){var d=Y[i]-(L[0]*x+L[1]);if(d>0.25)up++;else if(d<-0.25)dn++});
 if(MIN/sse(L[0],L[1])<0.7)return t('Close, but the line could follow the dots better. Watch the green bar.');if(Math.abs(up-dn)>2)return t('Balance it: aim for about the same number of points above and below.');
 bl.setAttribute('opacity',1);return true},t('A good line follows the trend with points balanced on both sides. Here the score rises about 5 points per hour studied (the slope), starting from about 45 (the intercept). The dashed green line is the best-fit line.'));
bl.setAttribute('x1',G.X(0));bl.setAttribute('y1',G.Y(BB));bl.setAttribute('x2',G.X(10));bl.setAttribute('y2',G.Y(BM*10+BB));
render()});};
