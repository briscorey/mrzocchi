window.MZX=window.MZX||{};
window.MZX['m8-dilation']=function(el,api){'use strict';
(function(go){if(window.MZ8K)return go(window.MZ8K(el,api));var s=document.querySelector('script[data-m8k]');if(!s){s=document.createElement('script');s.src='/js/explorers/m8-kit.js?v=1';s.setAttribute('data-m8k','');document.head.appendChild(s)}
s.addEventListener('load',function(){go(window.MZ8K(el,api))});s.addEventListener('error',function(){el.innerHTML='<p class="mzx-loading">'+api.T('This explorer could not load.')+'</p>'})})(function(K){
var t=K.t,S=K.S,H=K.H,css=K.css,N=K.N,gcd=K.gcd,F=K.F,clamp=K.clamp,txt=K.txt,plane=K.plane,pt=K.pt,drag=K.drag,task=K.task,seg=K.seg,slider=K.slider,C=K.C,INK=C.ink,RM=K.RM;
css('m8-dilation','.mzx-m8-dilation .m8-fig{flex:1.5 1 330px}.mzx-m8-dilation table{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums}.mzx-m8-dilation td{padding:.12rem .2rem;white-space:nowrap}.mzx-m8-dilation .m8-k{font:800 2rem var(--font-display,system-ui);color:#B04F00;line-height:1}.mzx-m8-dilation .m8-kind{font-weight:800}');
el.classList.add('mzx-m8-dilation');
var P=[[1,1],[4,1],[1,3]],k=2,STAR=[1.5,4.5],NM='ABC';
var wrap=H('div',{'class':'m8-main'},el),fig=H('div',{'class':'m8-fig'},wrap),side=H('div',{'class':'m8-side'},wrap);
var svg=S('svg',{viewBox:'0 0 470 470',role:'img','aria-label':t('Dilation from the origin on a coordinate grid')},fig);
var G=plane(svg,{x0:-1,x1:11,y0:-1,y1:11,L:26,T:6,W:438,H:438,lab:2});
var g=S('g',{'clip-path':G.clip},svg);
function poly(ps){return ps.map(function(q){return G.X(q[0]).toFixed(1)+','+G.Y(q[1]).toFixed(1)}).join(' ')}
var rays=P.map(function(){return S('line',{stroke:C.blue,'stroke-width':2,'stroke-dasharray':'2 6','stroke-linecap':'round'},g)});
var star=S('path',{d:'',fill:C.gold,stroke:INK,'stroke-width':2.5,'stroke-linejoin':'round'},g);
(function(){var cx=G.X(STAR[0]),cy=G.Y(STAR[1]),d='';for(var i=0;i<10;i++){var r=i%2?6:14,a=-Math.PI/2+i*Math.PI/5;d+=(i?'L':'M')+(cx+r*Math.cos(a)).toFixed(1)+','+(cy+r*Math.sin(a)).toFixed(1)}star.setAttribute('d',d+'Z')})();
var img=S('polygon',{fill:C.orange,'fill-opacity':.85,stroke:INK,'stroke-width':3.5,'stroke-linejoin':'round'},g);
S('polygon',{points:poly(P),fill:C.sky,'fill-opacity':.9,stroke:INK,'stroke-width':3,'stroke-linejoin':'round'},g);
P.forEach(function(q,i){txt(g,G.X(q[0])+(i===1?12:-12),G.Y(q[1])+(i===2?-6:16),NM[i],{'font-size':17,'font-weight':800,'text-anchor':'middle',fill:'#1E4F69'})});
var il=P.map(function(q,i){return txt(svg,0,0,NM[i]+'′',{'font-size':19,'font-weight':800,'text-anchor':'middle',fill:INK,stroke:'#fff','stroke-width':4,'paint-order':'stroke'})});
S('circle',{cx:G.X(0),cy:G.Y(0),r:7,fill:C.gold,stroke:INK,'stroke-width':2.5},svg);txt(svg,G.X(0)+12,G.Y(0)-10,'O',{'font-size':16,'font-weight':800});
var h=S('g',{},svg),hr=S('circle',{r:16,'class':'m8-ring'},h),hc=S('circle',{r:10,fill:'#fff',stroke:INK,'stroke-width':3.5},h);
function kf(v){var q=Math.round(v*4);return F(q,4)}
var side1=H('div',{'class':'m8-card'},side);H('div',{'class':'m8-lab'},side1,t('Scale factor'));var kEl=H('div',{'class':'m8-k'},side1),kind=H('div',{'class':'m8-kind'},side1);
var sl=slider(side,t('Drag the slider or the white handle'),0.25,2.5,0.25,k,function(v){k=v;render()});
var c2=H('div',{'class':'m8-card'},side);H('div',{'class':'m8-lab',style:'text-transform:none'},c2,'(x, y) → (kx, ky)');var tb=H('table',{},c2);
var c3=H('div',{'class':'m8-card'},side);H('div',{'class':'m8-lab'},c3,t('Lengths and angles'));var lens=H('div',{style:'font-size:.92rem'},c3);
function render(){var Q=P.map(function(q){return[q[0]*k,q[1]*k]});img.setAttribute('points',poly(Q));
 P.forEach(function(q,i){var far=k>=1?Q[i]:q;rays[i].setAttribute('x1',G.X(0));rays[i].setAttribute('y1',G.Y(0));rays[i].setAttribute('x2',G.X(far[0]*1.0));rays[i].setAttribute('y2',G.Y(far[1]));
  il[i].setAttribute('x',G.X(Q[i][0])+(i===1?16:-16));il[i].setAttribute('y',G.Y(Q[i][1])+(i===2?-8:22));il[i].style.display=k===1?'none':''});
 h.setAttribute('transform','translate('+G.X(Q[1][0])+','+G.Y(Q[1][1])+')');h.setAttribute('aria-label',t('Scale factor handle')+': k = '+kf(k)+'. '+t('Use arrow keys to change it.'));
 kEl.textContent='k = '+kf(k)+(k%1&&kf(k).indexOf('/')>0?'  (= '+N(k)+')':'');
 kind.textContent=k>1?t('k > 1: the image is an enlargement'):k<1?t('0 < k < 1: the image is a reduction'):t('k = 1: the image is the same size');
 kind.style.color=k>1?'#B04F00':k<1?'#1E4F69':'#6E5A48';
 tb.innerHTML=P.map(function(q,i){return'<tr><td>'+NM[i]+' ('+q[0]+', '+q[1]+')</td><td>→</td><td><b>'+NM[i]+'′ ('+N(q[0]*k)+', '+N(q[1]*k)+')</b></td></tr>'}).join('');
 lens.innerHTML='AB = 3, A′B′ = 3 × '+N(k)+' = <b>'+N(3*k)+'</b><br>AC = 2, A′C′ = 2 × '+N(k)+' = <b>'+N(2*k)+'</b><br>'+t('Angle at A')+': 90° → <b>90°</b> ('+t('same!')+')';
 sl.i.value=k;tk.reset()}
function setK(v){v=clamp(Math.round(v*4)/4,0.25,2.5);if(v!==k){k=v;render()}}
drag(svg,h,function(x,y){var u=G.ix(x),v=G.iy(y);setK((u*4+v*1)/17)},function(dx,dy){setK(k+(dx||dy)*0.25)});
var tk=task(el,t('Find the scale factor that sends C to the gold star at (1.5, 4.5).'),function(){return k===1.5?true:t('C′ is at ({0}, {1}). Which k makes 1 × k = 1.5?',N(k),N(3*k))},t('Each image point is k times as far from O, on the same ray. Lengths are multiplied by k, but angles do not change, so the triangles are similar.'));
render()});};
