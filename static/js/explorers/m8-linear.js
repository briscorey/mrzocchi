window.MZX=window.MZX||{};
window.MZX['m8-linear']=function(el,api){'use strict';
(function(go){if(window.MZ8K)return go(window.MZ8K(el,api));var s=document.querySelector('script[data-m8k]');if(!s){s=document.createElement('script');s.src='/js/explorers/m8-kit.js?v=1';s.setAttribute('data-m8k','');document.head.appendChild(s)}
s.addEventListener('load',function(){go(window.MZ8K(el,api))});s.addEventListener('error',function(){el.innerHTML='<p class="mzx-loading">'+api.T('This explorer could not load.')+'</p>'})})(function(K){
var t=K.t,S=K.S,H=K.H,css=K.css,N=K.N,gcd=K.gcd,F=K.F,clamp=K.clamp,txt=K.txt,plane=K.plane,pt=K.pt,drag=K.drag,task=K.task,seg=K.seg,slider=K.slider,C=K.C,INK=C.ink,RM=K.RM;
css('m8-linear','.mzx-m8-linear .m8-fig{flex:1.5 1 330px}.mzx-m8-linear .m8-eq{font:800 1.7rem var(--font-display,system-ui);line-height:1.1}.mzx-m8-linear .m8-cm{color:#B04F00}.mzx-m8-linear .m8-cb{color:#0E6B55}.mzx-m8-linear table{border-collapse:collapse;width:100%;text-align:center;font-variant-numeric:tabular-nums}.mzx-m8-linear th,.mzx-m8-linear td{border:2px solid #2A1A0D;padding:.12rem .25rem}.mzx-m8-linear th{background:#FFF7EA}.mzx-m8-linear td.m8-b0{background:#C8F0E4}.mzx-m8-linear .m8-d td{border:none;font-size:.8rem;color:#B04F00;font-weight:800;padding:0}.mzx-m8-linear .m8-tt{display:inline-table;width:auto;margin:.3rem 0 .1rem;background:#fff}');
el.classList.add('mzx-m8-linear');
var m=1,b=2,X0=-1,X1=7,TP=[[1,7],[2,10],[3,13]];
var wrap=H('div',{'class':'m8-main'},el),fig=H('div',{'class':'m8-fig'},wrap),side=H('div',{'class':'m8-side'},wrap);
var svg=S('svg',{viewBox:'0 0 470 470',role:'img','aria-label':t('Graph of y = mx + b')},fig);
var G=plane(svg,{x0:X0,x1:X1,y0:-10,y1:30,L:34,T:6,W:430,H:438,gx:1,gy:2,lx:1,ly:10,xt:'x',yt:'y'});
var g=S('g',{'clip-path':G.clip},svg),stairs=S('g',{},g);
var line=S('line',{stroke:INK,'stroke-width':4.5,'stroke-linecap':'round'},g);
TP.forEach(function(q){var cx=G.X(q[0]),cy=G.Y(q[1]),d='';for(var i=0;i<10;i++){var r=i%2?5:12,a=-Math.PI/2+i*Math.PI/5;d+=(i?'L':'M')+(cx+r*Math.cos(a)).toFixed(1)+','+(cy+r*Math.sin(a)).toFixed(1)}S('path',{d:d+'Z',fill:C.gold,stroke:INK,'stroke-width':2,'stroke-linejoin':'round'},g)});
var dots=S('g',{},g);
var hb=S('g',{},svg);S('circle',{r:17,'class':'m8-ring'},hb);S('circle',{r:11,fill:C.jade,stroke:INK,'stroke-width':3.5},hb);txt(hb,0,5,'b',{'font-size':14,'font-weight':900,'text-anchor':'middle',fill:'#fff','pointer-events':'none'});
var hm=S('g',{},svg);S('circle',{r:17,'class':'m8-ring'},hm);S('circle',{r:11,fill:C.orange,stroke:INK,'stroke-width':3.5},hm);txt(hm,0,5,'m',{'font-size':14,'font-weight':900,'text-anchor':'middle',fill:'#fff','pointer-events':'none'});
var ce=H('div',{'class':'m8-card'},side);var eq=H('div',{'class':'m8-eq'},ce),words=H('div',{style:'margin-top:.3rem;font-size:.95rem'},ce);
var sr=H('div',{'class':'mzx-row'},side);
var sm=slider(sr,'',-4,4,0.5,m,function(v){m=v;render()}),sb=slider(sr,'',-5,10,1,b,function(v){b=v;render()});
var ct=H('div',{'class':'m8-card'},side);H('div',{'class':'m8-lab'},ct,t('Table'));var tb=H('table',{},ct);
function eqs(){var ms=m===1?'':m===-1?'−':N(m,1),s='y = ';if(m)s+='<span class="m8-cm">'+ms+'x</span>';if(b||!m)s+=(m?(b<0?' − ':' + '):'')+'<span class="m8-cb">'+(m?N(Math.abs(b),0):N(b,0))+'</span>';return s}
function render(){var y=function(x){return m*x+b};
 line.setAttribute('x1',G.X(X0));line.setAttribute('y1',G.Y(y(X0)));line.setAttribute('x2',G.X(X1));line.setAttribute('y2',G.Y(y(X1)));
 stairs.innerHTML='';dots.innerHTML='';for(var x=0;x<6;x++){var a=G.X(x),c=G.X(x+1),ya=G.Y(y(x)),yb=G.Y(y(x+1)),hi=x===0;
  S('line',{x1:a,x2:c,y1:ya,y2:ya,stroke:C.orange,'stroke-width':hi?5:3,'stroke-opacity':hi?1:.55,'stroke-linecap':'round'},stairs);
  S('line',{x1:c,x2:c,y1:ya,y2:yb,stroke:C.blue,'stroke-width':hi?5:3,'stroke-opacity':hi?1:.55,'stroke-linecap':'round'},stairs)}
 if(m){var lab=txt(stairs,G.X(1)+8,(G.Y(y(0))+G.Y(y(1)))/2+5,(m>0?'+':'')+N(m,1),{'font-size':16,'font-weight':800,fill:'#1E4F69',stroke:'#fff','stroke-width':4,'paint-order':'stroke'})}
 txt(stairs,G.X(0.5),G.Y(y(0))+(m>=0?20:-9),'+1',{'font-size':15,'font-weight':800,'text-anchor':'middle',fill:'#B04F00',stroke:'#fff','stroke-width':4,'paint-order':'stroke'});
 for(x=0;x<=6;x++)S('circle',{cx:G.X(x),cy:G.Y(y(x)),r:4.5,fill:'#fff',stroke:INK,'stroke-width':2},dots);
 hb.setAttribute('transform','translate('+G.X(0)+','+G.Y(b)+')');hm.setAttribute('transform','translate('+G.X(2)+','+G.Y(y(2))+')');
 hb.setAttribute('aria-label',t('Initial value b = {0}. Use up and down arrows.',N(b,0)));hm.setAttribute('aria-label',t('Rate of change m = {0}. Use up and down arrows.',N(m,1)));
 eq.innerHTML=eqs();sm.s.innerHTML=t('Rate of change')+' m = <b class="m8-cm">'+N(m,1)+'</b>';sb.s.innerHTML=t('Initial value')+' b = <b class="m8-cb">'+N(b,0)+'</b>';sm.i.value=m;sb.i.value=b;
 words.innerHTML=t('Starts at {0} when x = 0.','<b class="m8-cb">'+N(b,0)+'</b>')+' '+(m>0?t('Each time x goes up 1, y goes up {0}.','<b class="m8-cm">'+N(m,1)+'</b>'):m<0?t('Each time x goes up 1, y goes down {0}.','<b class="m8-cm">'+N(-m,1)+'</b>'):t('y does not change.'));
 var r1='<tr><th>x</th>',r2='<tr><th>y</th>',r3='<tr class="m8-d"><td></td>';for(x=0;x<=5;x++){r1+='<th>'+x+'</th>';r2+='<td'+(x?'':' class="m8-b0"')+'>'+N(y(x),1)+'</td>';r3+='<td>'+(x?(m>=0?'+':'')+N(m,1):'')+'</td>'}
 tb.innerHTML=r1+'</tr>'+r2+'</tr>'+r3+'</tr>';tk.reset()}
drag(svg,hb,function(x,yy){var v=clamp(Math.round(G.iy(yy)),-5,10);if(v!==b){b=v;render()}},function(dx,dy){b=clamp(b+dy,-5,10);render()});
drag(svg,hm,function(x,yy){var v=clamp(Math.round((G.iy(yy)-b)/2*2)/2,-4,4);if(v!==m){m=v;render()}},function(dx,dy){m=clamp(m+dy*0.5,-4,4);render()});
var tk=task(el,t('Set m and b so your line goes through all three gold stars:')+'<br><table class="m8-tt"><tr><th>x</th><td>1</td><td>2</td><td>3</td></tr><tr><th>y</th><td>7</td><td>10</td><td>13</td></tr></table>',function(){return m===3&&b===4?true:m===3?t('Good rate! Now work back from x = 1 to x = 0 to find b.'):t('Look at the table: how much does y go up each time x goes up 1?')},t('The rate of change m is the jump in y each time x goes up 1 (here +3). The initial value b is y when x = 0: work back one step, 7 − 3 = 4. So y = 3x + 4.'));
render()});};
