window.MZX=window.MZX||{};
window.MZX['m8-transform']=function(el,api){'use strict';
(function(go){if(window.MZ8K)return go(window.MZ8K(el,api));var s=document.querySelector('script[data-m8k]');if(!s){s=document.createElement('script');s.src='/js/explorers/m8-kit.js?v=1';s.setAttribute('data-m8k','');document.head.appendChild(s)}
s.addEventListener('load',function(){go(window.MZ8K(el,api))});s.addEventListener('error',function(){el.innerHTML='<p class="mzx-loading">'+api.T('This explorer could not load.')+'</p>'})})(function(K){
var t=K.t,S=K.S,H=K.H,css=K.css,N=K.N,gcd=K.gcd,F=K.F,clamp=K.clamp,txt=K.txt,plane=K.plane,pt=K.pt,drag=K.drag,task=K.task,seg=K.seg,slider=K.slider,C=K.C,INK=C.ink,RM=K.RM;
css('m8-transform','.mzx-m8-transform .m8-fig{flex:1.5 1 330px}.mzx-m8-transform .m8-log{display:flex;flex-wrap:wrap;gap:.3rem;min-height:1.6rem}.mzx-m8-transform .m8-chip{background:#FFC55E;border:2px solid #2A1A0D;border-radius:99px;padding:.05rem .5rem;font-size:.8rem;font-weight:800}.mzx-m8-transform table{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums}.mzx-m8-transform td{padding:.1rem .2rem;white-space:nowrap}.mzx-m8-transform .m8-rule{font:800 1.05rem var(--font-display,system-ui);color:#B04F00}.mzx-m8-transform .m8-tools{display:flex;flex-direction:column;gap:.35rem}.mzx-m8-transform .m8-tl{font-size:.78rem;font-weight:800;color:#6E5A48;text-transform:uppercase;letter-spacing:.05em}');
el.classList.add('mzx-m8-transform');
var m=(location.pathname.match(/u1-[^\/]+\/l0(\d)/)||[])[1]||'1';
var SET={
 '1':{p:[[2,-3],[5,-3],[2,-1]],v:[-4,5],task:t('Drag the orange triangle onto the dashed target. Watch the rule change as you slide.'),note:t('Every point moved 4 left and 5 up: (x, y) → (x − 4, y + 5). Same size, same shape, still facing the same way.')},
 '2':{p:[[4,1],[7,1],[4,3]],f:function(q){return[q[1],q[0]]},task:t('Find the ONE reflection that lands the triangle on the dashed target.'),note:t('Reflecting in y = x swaps the coordinates: (x, y) → (y, x). The image is flipped, but every length and angle is the same.')},
 '3':{p:[[3,1],[6,1],[3,3]],f:function(q){return[-q[1],q[0]]},task:t('Find the ONE rotation about the origin that lands the triangle on the dashed target.'),note:t('A 90° anticlockwise turn about the origin: (x, y) → (−y, x). Each point stays the same distance from the origin.')},
 '4':{p:[[-5,2],[-2,2],[-5,5]],f:function(q){return[q[0]+3,-q[1]]},task:t('Use a SEQUENCE of moves to land the triangle on the dashed target. Then say your sequence out loud.'),note:t('Reflect in the x-axis, then translate 3 right (other sequences work too!). Rigid moves never change size or shape, so the two triangles are congruent.')}}[m];
var P0=SET.p,TG=P0.map(SET.f||function(q){return[q[0]+SET.v[0],q[1]+SET.v[1]]}),img=P0.map(function(q){return q.slice()}),moves=[],mirror=null,lastRule='';
var wrap=H('div',{'class':'m8-main'},el),fig=H('div',{'class':'m8-fig'},wrap),side=H('div',{'class':'m8-side'},wrap);
var svg=S('svg',{viewBox:'0 0 470 470',role:'img','aria-label':t('Coordinate grid with a triangle you can move')},fig);
var G=plane(svg,{x0:-8,x1:8,y0:-8,y1:8,L:26,T:6,W:438,H:438,lab:2});
var gm=S('g',{'clip-path':G.clip},svg),mir=S('line',{stroke:C.blue,'stroke-width':3,'stroke-dasharray':'8 6',opacity:0},gm);
function poly(ps){return ps.map(function(q){return G.X(q[0]).toFixed(1)+','+G.Y(q[1]).toFixed(1)}).join(' ')}
S('polygon',{points:poly(TG),fill:'rgba(25,168,135,.18)',stroke:C.jade,'stroke-width':3,'stroke-dasharray':'7 5'},gm);
(function(){var cx=0,cy=0;TG.forEach(function(q){cx+=q[0]/3;cy+=q[1]/3});TG.forEach(function(q,i){var dx=q[0]-cx,dy=q[1]-cy,l=Math.hypot(dx,dy)||1;txt(gm,G.X(q[0])+dx/l*16,G.Y(q[1])-dy/l*16+5,'ABC'[i],{'font-size':17,'font-weight':800,'text-anchor':'middle',fill:'#0E6B55'})})})();
S('polygon',{points:poly(P0),fill:'rgba(42,26,13,.06)',stroke:'#A89580','stroke-width':2,'stroke-dasharray':'3 4'},gm);
var hg=S('g',{},svg),body=S('polygon',{fill:C.orange,stroke:INK,'stroke-width':3.5,'stroke-linejoin':'round','fill-opacity':.92},hg),ring=S('polygon',{'class':'m8-ring'},hg),labs=[],dots=[];
['A','B','C'].forEach(function(n){dots.push(S('circle',{r:5,fill:INK},hg));labs.push(txt(hg,0,0,n+'′',{'font-size':19,'font-weight':800,'text-anchor':'middle',fill:INK,stroke:'#fff','stroke-width':4,'paint-order':'stroke'}))});
S('circle',{cx:G.X(0),cy:G.Y(0),r:6,fill:C.gold,stroke:INK,'stroke-width':2.5},svg);
function draw(ps){var pts=poly(ps);body.setAttribute('points',pts);ring.setAttribute('points',pts);var cx=0,cy=0;ps.forEach(function(q){cx+=q[0]/3;cy+=q[1]/3});
 ps.forEach(function(q,i){var x=G.X(q[0]),y=G.Y(q[1]),dx=q[0]-cx,dy=q[1]-cy,l=Math.hypot(dx,dy)||1;dots[i].setAttribute('cx',x);dots[i].setAttribute('cy',y);labs[i].setAttribute('x',x+dx/l*17);labs[i].setAttribute('y',y-dy/l*17+5)})}
var ruleEl,tb,log;
function render(){draw(img);
 tb.innerHTML=P0.map(function(q,i){var n='ABC'[i];return'<tr><td>'+n+' ('+N(q[0])+', '+N(q[1])+')</td><td>→</td><td><b>'+n+'′ ('+N(img[i][0])+', '+N(img[i][1])+')</b></td></tr>'}).join('');
 ruleEl.textContent=lastRule||'(x, y) → (x, y)';log.innerHTML=moves.length?moves.map(function(s){return'<span class="m8-chip">'+s+'</span>'}).join(''):'<i>'+t('No moves yet')+'</i>';
 body.parentNode.setAttribute('aria-label',t('Image triangle')+': '+img.map(function(q,i){return'ABC'[i]+'′ '+N(q[0])+', '+N(q[1])}).join('; ')+'. '+t('Use arrow keys to translate.'))}
function sgn(v){return v<0?'− '+(-v):'+ '+v}
function showMirror(a){if(!a){mir.setAttribute('opacity',0);return}mir.setAttribute('x1',G.X(a[0]));mir.setAttribute('y1',G.Y(a[1]));mir.setAttribute('x2',G.X(a[2]));mir.setAttribute('y2',G.Y(a[3]));mir.setAttribute('opacity',1)}
function anim(from,to,mode,done){if(RM){done();return}var t0=performance.now(),D=520;(function f(n){var k=Math.min(1,(n-t0)/D),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,ps;
 if(mode&&mode.rot){var a=mode.rot*e*Math.PI/180,c=Math.cos(a),s=Math.sin(a);ps=from.map(function(q){return[q[0]*c-q[1]*s,q[0]*s+q[1]*c]})}else ps=from.map(function(q,i){return[q[0]+(to[i][0]-q[0])*e,q[1]+(to[i][1]-q[1])*e]});
 draw(ps);if(k<1)requestAnimationFrame(f);else done()})(t0)}
function apply(fn,label,rule,mode,mline){var from=img.map(function(q){return q.slice()}),to=img.map(fn);showMirror(mline);img=to;moves.push(label);lastRule=rule;tk.reset();anim(from,to,mode,render)}
var tv=null;
function translate(dx,dy){if(!dx&&!dy)return;img=img.map(function(q){return[q[0]+dx,q[1]+dy]});
 if(!tv){tv=[0,0];moves.push('');}tv[0]+=dx;tv[1]+=dy;moves[moves.length-1]=t('translate')+' ('+N(tv[0])+', '+N(tv[1])+')';lastRule='(x, y) → (x '+sgn(tv[0])+', y '+sgn(tv[1])+')';showMirror(null);tk.reset();render()}
var st=null;
body.parentNode.addEventListener('pointerdown',function(e){var p=pt(svg,e);st={x:G.ix(p.x),y:G.iy(p.y),img:img.map(function(q){return q.slice()})}});
drag(svg,hg,function(x,y){if(!st)return;var dx=Math.round(G.ix(x)-st.x),dy=Math.round(G.iy(y)-st.y),cur=img[0][0]-st.img[0][0],cury=img[0][1]-st.img[0][1];
 if(st.img.some(function(q){return Math.abs(q[0]+dx)>8||Math.abs(q[1]+dy)>8}))return;if(dx!==cur||dy!==cury)translate(dx-cur,dy-cury)},
 function(dx,dy){if(img.some(function(q){return Math.abs(q[0]+dx)>8||Math.abs(q[1]+dy)>8}))return;translate(dx,dy)});
hg.addEventListener('pointerup',function(){st=null;tv=null});hg.addEventListener('blur',function(){tv=null});
var tools=H('div',{'class':'m8-card m8-tools'},side);
H('div',{'class':'m8-tl'},tools,'↔ '+t('Translate: drag the triangle (or use arrow keys)'));
H('div',{'class':'m8-tl'},tools,'⇄ '+t('Reflect in'));
seg(tools,[],0,0);var rs=tools.lastChild;
[[t('x-axis'),function(q){return[q[0],-q[1]]},'(x, y) → (x, −y)',[-9,0,9,0]],[t('y-axis'),function(q){return[-q[0],q[1]]},'(x, y) → (−x, y)',[0,-9,0,9]],['y = x',function(q){return[q[1],q[0]]},'(x, y) → (y, x)',[-9,-9,9,9]]].forEach(function(r){var b=H('button',{type:'button','class':'m8-sb'},rs,r[0]);b.onclick=function(){tv=null;apply(r[1],t('reflect in')+' '+r[0],r[2],null,r[3])}});
H('div',{'class':'m8-tl'},tools,'↻ '+t('Rotate about the origin'));
seg(tools,[],0,0);var ro=tools.lastChild;
[['90° ↺',function(q){return[-q[1],q[0]]},'(x, y) → (−y, x)',90,t('rotate 90° anticlockwise')],['90° ↻',function(q){return[q[1],-q[0]]},'(x, y) → (y, −x)',-90,t('rotate 90° clockwise')],['180°',function(q){return[-q[0],-q[1]]},'(x, y) → (−x, −y)',180,t('rotate 180°')]].forEach(function(r){var b=H('button',{type:'button','class':'m8-sb','aria-label':r[4]},ro,r[0]);b.onclick=function(){tv=null;apply(r[1],r[4],r[2],{rot:r[3]},null)}});
var rb=H('button',{type:'button','class':'m8-sb'},tools,'↺ '+t('Start again'));rb.style.alignSelf='flex-start';
rb.onclick=function(){img=P0.map(function(q){return q.slice()});moves=[];lastRule='';tv=null;showMirror(null);tk.reset();render()};
var rc=H('div',{'class':'m8-card'},side);H('div',{'class':'m8-lab'},rc,t('Rule of the last move'));ruleEl=H('div',{'class':'m8-rule'},rc);
H('div',{'class':'m8-lab'},rc,t('Moves'));log=H('div',{'class':'m8-log'},rc);
var cc=H('div',{'class':'m8-card'},side);H('div',{'class':'m8-lab'},cc,t('Coordinates'));tb=H('table',{},cc);
var tk=task(el,SET.task,function(){var ok=img.every(function(q,i){return q[0]===TG[i][0]&&q[1]===TG[i][1]});if(!ok)return t('Not on the target yet — check each vertex: A′ must land on the A corner of the target.');if(m==='2'&&moves.length!==1||m==='3'&&moves.length!==1)return t('You landed it! Now can you do it in just ONE move? Press Start again.');return true},SET.note);
render()});};
