window.MZX=window.MZX||{};
window.MZX['m8-powers-ten']=function(el,api){'use strict';
(function(go){if(window.MZ8K)return go(window.MZ8K(el,api));var s=document.querySelector('script[data-m8k]');if(!s){s=document.createElement('script');s.src='/js/explorers/m8-kit.js?v=1';s.setAttribute('data-m8k','');document.head.appendChild(s)}
s.addEventListener('load',function(){go(window.MZ8K(el,api))});s.addEventListener('error',function(){el.innerHTML='<p class="mzx-loading">'+api.T('This explorer could not load.')+'</p>'})})(function(K){
var t=K.t,S=K.S,H=K.H,css=K.css,N=K.N,gcd=K.gcd,F=K.F,clamp=K.clamp,txt=K.txt,plane=K.plane,pt=K.pt,drag=K.drag,task=K.task,seg=K.seg,slider=K.slider,C=K.C,INK=C.ink,RM=K.RM;
css('m8-powers-ten','.mzx-m8-powers-ten svg{max-width:520px;margin:0 auto}.mzx-m8-powers-ten .m8-nm{font:800 1.35rem var(--font-display,system-ui)}.mzx-m8-powers-ten .m8-sci{font:800 1.6rem var(--font-display,system-ui);color:#B04F00}.mzx-m8-powers-ten .m8-std{font-variant-numeric:tabular-nums;word-break:break-all;font-weight:700}.mzx-m8-powers-ten .m8-zr{display:flex;gap:.5rem;align-items:center;margin:.5rem 0}.mzx-m8-powers-ten .m8-zr input{flex:1;accent-color:#ED7100}.mzx-m8-powers-ten .m8-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:.6rem}');
el.classList.add('mzx-m8-powers-ten');
var O=[['DNA strand (width)',2,-9],['Flu virus',1,-7],['Bacterium',2,-6],['Red blood cell',8,-6],['Human hair (width)',8,-5],['Grain of sand',5,-4],['Ant',4,-3],['Coin',2.4,-2],['Hand',1.8,-1],['Student',1.6,0],['Bus',1.2,1],['Football pitch',1.05,2],['Burj Khalifa',8.3,2],['Mount Everest (height)',8.8,3],['Marathon race',4.2,4],['Grand Canyon (length)',4.5,5],['Australia (width)',4,6],['Earth (diameter)',1.27,7],['Earth to Moon',3.84,8],['Sun (diameter)',1.39,9],['Sun to Mercury',5.8,10],['Earth to Sun',1.5,11],['Sun to Neptune',4.5,12]];
var COLS=[C.peach,C.sky,C.bamboo,C.red,C.gold,C.jade,C.orange,C.blue];
var v=0.2,FW=400,anim=0;
var svg=S('svg',{viewBox:'0 0 440 330',role:'img','aria-label':t('Zoom view: circles drawn at true relative size')},el);
var cp=S('clipPath',{id:'m8p10c'},svg);S('rect',{x:20,y:10,width:FW,height:300,rx:14},cp);
S('rect',{x:20,y:10,width:FW,height:300,rx:14,fill:'#fff'},svg);var vw=S('g',{'clip-path':'url(#m8p10c)'},svg);
S('rect',{x:20,y:10,width:FW,height:300,rx:14,fill:'none',stroke:INK,'stroke-width':3.5},svg);
var zr=H('div',{'class':'m8-zr'},el),bi=H('button',{type:'button','class':'m8-sb','aria-label':t('Zoom in: divide by 10')},zr,'÷10'),sl=H('input',{type:'range',min:-9,max:12.6,step:0.05,value:v,'aria-label':t('Zoom')},zr),bo=H('button',{type:'button','class':'m8-sb','aria-label':t('Zoom out: multiply by 10')},zr,'×10');
var cs=H('div',{'class':'m8-cards'},el),c1=H('div',{'class':'m8-card'},cs),c2=H('div',{'class':'m8-card'},cs);
H('div',{'class':'m8-lab'},c1,t('In view'));var nm=H('div',{'class':'m8-nm'},c1),sci=H('div',{'class':'m8-sci'},c1),std=H('div',{'class':'m8-std'},c1);
H('div',{'class':'m8-lab'},c2,t('The window is about this wide'));var ww=H('div',{'class':'m8-sci',style:'color:#1E4F69'},c2),ex=H('div',{style:'font-size:.92rem;margin-top:.2rem'},c2);H('div',{style:'font-size:.85rem;color:#6E5A48;margin-top:.35rem;font-weight:700'},c2,t('Each circle is as wide as the size or distance it shows.'));
function sup(n){return String(n).replace(/-/g,'⁻').replace(/\d/g,function(d){return'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]})}
function grp(s){return s.replace(/\B(?=(\d{3})+(?!\d))/g,' ')}
function stdf(a,e){var s=String(a),d=s.replace('.',''),ip=(s.indexOf('.')<0?s.length:s.indexOf('.'))+e;
 if(ip<=0)return'0.'+new Array(1-ip).join('0')+d;if(ip>=d.length)return grp(d+new Array(ip-d.length+1).join('0'));return grp(d.slice(0,ip))+'.'+d.slice(ip)}
function focus(){var b=0,bd=99;O.forEach(function(o,i){var d=Math.abs(Math.log10(o[1])+o[2]-(v-0.3));if(d<bd){bd=d;b=i}});return b}
function render(){var sc=FW/Math.pow(10,v),f=focus();vw.innerHTML='';
 for(var i=O.length-1;i>=0;i--){var o=O[i],d=o[1]*Math.pow(10,o[2])*sc;if(d<2.5||d>5000)continue;var on=i===f;
  S('circle',{cx:220,cy:300-d/2,r:d/2,fill:COLS[i%8],'fill-opacity':on?1:.55,stroke:INK,'stroke-width':on?4:2.5},vw);
  if(on||d>30&&d<900&&i===f-1){var ty=d>70?300-d+(on?40:30):300-d-12,lt=t(o[0]);txt(vw,220,Math.max(ty,40),lt,{'font-size':on?26:18,'font-weight':800,'text-anchor':'middle',fill:INK,stroke:'#fff','stroke-width':5,'paint-order':'stroke',opacity:on?1:.75})}}
 var p=Math.floor(v),bl=Math.pow(10,p)*sc;if(bl>300){p--;bl/=10}
 S('path',{d:'M36,288V296H'+(36+bl)+'V288',fill:'none',stroke:INK,'stroke-width':3.5},vw);txt(vw,36,278,'10'+sup(p)+' m',{'font-size':21,'font-weight':800,stroke:'#fff','stroke-width':4,'paint-order':'stroke'});
 var o=O[f];nm.textContent=t(o[0]);sci.textContent=N(o[1],2)+' × 10'+sup(o[2])+' m';std.textContent='= '+stdf(o[1],o[2])+' m';
 var e=Math.round(v);ww.textContent='≈ 10'+sup(e)+' m';ex.textContent=e>0?t('= 1 followed by {0} zeros (metres)',e):e<0?t('= 1 divided by 10, {0} times (metres)',-e):t('= 1 metre');
 sl.value=v;sl.setAttribute('aria-valuetext',t(o[0])+', 10'+sup(e)+' m');tk.reset()}
sl.oninput=function(){cancelAnimationFrame(anim);v=+sl.value;render()};
function go(to){to=clamp(to,-9,12.6);cancelAnimationFrame(anim);if(RM){v=to;render();return}var a=v,t0=performance.now();(function f(n){var k=Math.min(1,(n-t0)/500);v=a+(to-a)*(1-Math.pow(1-k,3));render();if(k<1)anim=requestAnimationFrame(f)})(t0)}
bi.onclick=function(){go(Math.round(v)-1)};bo.onclick=function(){go(Math.round(v)+1)};
var tk=task(el,t('Zoom until the object in view is about 1.5 × 10¹¹ m. What is it?'),function(){return O[focus()][2]===11?true:t('Not yet. You are at 10{0} m. Do you need to zoom in or out?',sup(Math.round(v)))},t('Each step multiplies the size by 10. Huge sizes have positive powers of 10, tiny sizes have negative powers, and 10⁰ m = 1 m is about your size.'));
render()});};
