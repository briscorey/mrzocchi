/* Shared helpers for the Grade 8 maths explorers (m8-*.js load this once). */
window.MZ8K=function(el,api){'use strict';
var NS='http://www.w3.org/2000/svg',C=api.colors,INK=C.ink,RM=api.reduced();
function t(s){var a=arguments;return api.T(s).replace(/\{(\d)\}/g,function(m,i){return a[+i+1]})}
function S(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function H(n,a,p,h){var e=document.createElement(n);for(var k in a)e.setAttribute(k,a[k]);if(h!=null)e.innerHTML=h;if(p)p.appendChild(e);return e}
function css(id,s){if(document.getElementById(id))return;var e=H('style',{id:id});e.textContent=s;document.head.appendChild(e)}
function N(x,dp){var p=Math.pow(10,dp==null?2:dp),v=Math.round(x*p)/p;if(!v)v=0;return(v<0?'−':'')+Math.abs(v)}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var r=a%b;a=b;b=r}return a||1}
function F(n,d){if(d<0){n=-n;d=-d}var g=gcd(n,d);n/=g;d/=g;return d===1?N(n,0):(n<0?'−':'')+Math.abs(n)+'/'+d}
function clamp(v,a,b){return v<a?a:v>b?b:v}
function txt(p,x,y,s,a){a=a||{};a.x=x;a.y=y;var e=S('text',a,p);e.textContent=s;return e}
function plane(svg,o){/* o:x0,x1,y0,y1,L,T,W,H,lab */
 var sx=o.W/(o.x1-o.x0),sy=o.H/(o.y1-o.y0),X=function(x){return o.L+(x-o.x0)*sx},Y=function(y){return o.T+(o.y1-y)*sy},g=S('g',{'class':'m8-plane'},svg),i,lx=o.lx||o.lab||1,ly=o.ly||o.lab||1,gx=o.gx||o.gs||1,gy=o.gy||o.gs||1;
 S('rect',{x:o.L,y:o.T,width:o.W,height:o.H,rx:6,fill:'#fff'},g);
 for(i=Math.ceil(o.x0/gx)*gx;i<=o.x1+1e-9;i+=gx)S('line',{x1:X(i),x2:X(i),y1:o.T,y2:o.T+o.H,'class':'m8-gl'},g);
 for(i=Math.ceil(o.y0/gy)*gy;i<=o.y1+1e-9;i+=gy)S('line',{y1:Y(i),y2:Y(i),x1:o.L,x2:o.L+o.W,'class':'m8-gl'},g);
 var ax=o.y0<=0&&o.y1>=0?Y(0):o.T+o.H,ay=o.x0<=0&&o.x1>=0?X(0):o.L;
 S('line',{x1:o.L,x2:o.L+o.W,y1:ax,y2:ax,'class':'m8-ax'},g);S('line',{y1:o.T,y2:o.T+o.H,x1:ay,x2:ay,'class':'m8-ax'},g);
 for(i=Math.ceil(o.x0/lx)*lx;i<=o.x1+1e-9;i+=lx)if((Math.abs(i)>1e-9||ay===o.L)&&(o.edge||i>o.x0&&i<o.x1))txt(g,X(i),Math.min(ax+15,o.T+o.H+15),N(i,1),{'class':'m8-tk','text-anchor':'middle'});
 for(i=Math.ceil(o.y0/ly)*ly;i<=o.y1+1e-9;i+=ly)if((Math.abs(i)>1e-9||ax===o.T+o.H)&&(o.edge||i>o.y0&&i<o.y1))txt(g,Math.max(ay-5,o.L-5),Y(i)+4,N(i,1),{'class':'m8-tk','text-anchor':'end'});
 S('rect',{x:o.L,y:o.T,width:o.W,height:o.H,rx:6,fill:'none',stroke:INK,'stroke-width':3},g);
 if(o.xt)txt(g,o.L+o.W-8,ax-8,o.xt,{'class':'m8-at','text-anchor':'end'});if(o.yt)txt(g,ay+8,o.T+20,o.yt,{'class':'m8-at'});
 var id='m8c'+Math.random().toString(36).slice(2,7),cp=S('clipPath',{id:id},svg);S('rect',{x:o.L,y:o.T,width:o.W,height:o.H,rx:6},cp);
 return{X:X,Y:Y,ix:function(px){return o.x0+(px-o.L)/sx},iy:function(py){return o.y1-(py-o.T)/sy},sx:sx,sy:sy,clip:'url(#'+id+')',o:o}}
function pt(svg,e){var p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(svg.getScreenCTM().inverse())}
function drag(svg,h,onPt,onKey,label){h.setAttribute('tabindex','0');h.setAttribute('role','button');h.setAttribute('class',(h.getAttribute('class')||'')+' m8-h');if(label)h.setAttribute('aria-label',label);
 h.addEventListener('pointerdown',function(e){e.preventDefault();h.setPointerCapture(e.pointerId);h.classList.add('m8-on');h.focus({preventScroll:true})});
 h.addEventListener('pointermove',function(e){if(h.hasPointerCapture&&h.hasPointerCapture(e.pointerId)){var p=pt(svg,e);onPt(p.x,p.y)}});
 function up(){h.classList.remove('m8-on')}h.addEventListener('pointerup',up);h.addEventListener('pointercancel',up);
 h.addEventListener('keydown',function(e){var d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(d&&onKey){e.preventDefault();onKey(d[0],d[1])}})}
function task(root,html,check,notice){var b=H('div',{'class':'mzx-task m8-task'},root);H('div',{},b,'<b>🎯 '+t('Try this:')+'</b> '+html);
 var r=H('div',{'class':'m8-trow'},b),btn=H('button',{'class':'mzx-btn m8-chk',type:'button'},r,t('Check')),fb=H('span',{'class':'m8-fb','aria-live':'polite'},r),ok=0;
 var d=H('details',{'class':'m8-notice'},root);H('summary',{},d,'💡 '+t('What did you notice?'));H('p',{},d,notice);
 btn.onclick=function(){var v=check();if(v===true){fb.className='m8-fb m8-ok';fb.textContent='✅ '+t('Yes! Challenge complete.');if(!ok){ok=1;api.done(el,el.dataset.explorer+': challenge complete')}}else{fb.className='m8-fb m8-no';fb.textContent=v||t('Not yet — keep trying.')}};
 return{fb:fb,reset:function(){fb.textContent='';fb.className='m8-fb'}}}
function seg(p,opts,cur,on){var w=H('div',{'class':'m8-seg',role:'group'},p),bs=[];opts.forEach(function(o){var b=H('button',{type:'button','aria-pressed':o[0]===cur?'true':'false'},w,o[1]);b.onclick=function(){bs.forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');on(o[0])};bs.push(b)});return w}
function slider(p,lab,min,max,step,val,on){var c=H('label',{'class':'mzx-ctrl'},p),s=H('span',{},c,lab),i=H('input',{type:'range',min:min,max:max,step:step,value:val},c);i.oninput=function(){on(+i.value)};return{i:i,s:s}}
css('m8-kit','.m8x{color:#2A1A0D}.m8x .m8-main{display:flex;flex-wrap:wrap;gap:1rem;align-items:flex-start}.m8x .m8-fig{flex:1 1 330px;min-width:0}.m8x .m8-side{flex:1 1 220px;display:flex;flex-direction:column;gap:.6rem;min-width:0}'+
'.m8x svg{touch-action:pan-y;font-family:var(--font-display,system-ui);overflow:visible}.m8x .m8-h{cursor:grab;touch-action:none;outline:none}.m8x .m8-h.m8-on{cursor:grabbing}.m8x .m8-h:focus-visible .m8-ring{stroke:#2C6E91;stroke-width:4;stroke-dasharray:4 3;opacity:1}.m8x .m8-ring{fill:none;opacity:0}'+
'.m8x .m8-gl{stroke:#EADBC6;stroke-width:1}.m8x .m8-ax{stroke:#2A1A0D;stroke-width:2}.m8x .m8-tk{font-size:15px;fill:#6E5A48;font-weight:700}.m8x .m8-at{font-size:16px;font-weight:800;fill:#2A1A0D;paint-order:stroke;stroke:#fff;stroke-width:4px}.m8x .m8-at{font-size:16px;font-weight:800;fill:#2A1A0D;paint-order:stroke;stroke:#fff;stroke-width:4px}'+
'.m8x .m8-card{background:#fff;border:2px solid #2A1A0D;border-radius:12px;padding:.5rem .7rem;font-weight:700;line-height:1.45}.m8x .m8-card b{font-family:var(--font-display,system-ui)}.m8x .m8-big{font:800 1.25rem var(--font-display,system-ui)}.m8x .m8-lab{font-size:.78rem;text-transform:uppercase;letter-spacing:.06em;color:#6E5A48;font-weight:800}'+
'.m8x .m8-seg{display:flex;flex-wrap:wrap;gap:.35rem}.m8x .m8-seg button,.m8x .m8-sb{font:800 .85rem var(--font-body,system-ui);border:2px solid #2A1A0D;border-radius:10px;padding:.32rem .6rem;background:#fff;color:#2A1A0D;cursor:pointer;box-shadow:2px 2px 0 #2A1A0D}.m8x .m8-seg button[aria-pressed=true]{background:#2A1A0D;color:#FFF7EA}.m8x .m8-seg button:active,.m8x .m8-sb:active{transform:translate(2px,2px);box-shadow:none}'+
'.m8x button:focus-visible,.m8x input:focus-visible,.m8x summary:focus-visible{outline:3px solid #2C6E91;outline-offset:2px}'+
'.m8x .m8-trow{display:flex;flex-wrap:wrap;gap:.6rem;align-items:center;margin-top:.45rem}.m8x .m8-fb{font-weight:800}.m8x .m8-ok{color:#0E6B55}.m8x .m8-no{color:#9B2D14}'+
'.m8x .m8-notice{margin-top:.6rem;border:2px dashed #90610C;border-radius:12px;padding:.35rem .7rem;background:#fff}.m8x .m8-notice summary{cursor:pointer;font-weight:800}.m8x .m8-notice p{margin:.35rem 0 .15rem}'+
'.m8x .mzx-ctrl{min-width:0}.m8x .m8-mono{font-variant-numeric:tabular-nums}');
el.classList.add('m8x');
return{t:t,S:S,H:H,css:css,N:N,gcd:gcd,F:F,clamp:clamp,txt:txt,plane:plane,pt:pt,drag:drag,task:task,seg:seg,slider:slider,C:C,RM:RM};
};
