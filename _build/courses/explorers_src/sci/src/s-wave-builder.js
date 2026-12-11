/* s-wave-builder: transverse wave on a rope; amplitude, frequency, wavelength, v = f x wavelength (Grade 8 waves) */
var K=kit(el,api,'s-wave-builder',{vb:'0 0 480 232',
lead:T('Shake the end of a rope to send a wave along it. Change the amplitude and the frequency. Watch the red bead.'),
alt:T('A wave travelling along a 3 metre rope made of beads.'),
task:T('On the light rope, make waves with a wavelength of exactly 0.5 m.'),
notice:T('A higher frequency squeezed the waves closer together (shorter wavelength), but the speed stayed the same, because speed = frequency × wavelength. The red bead only moved up and down: the wave carried energy along the rope, not the rope itself.'),
css:'.mzx-s-wave-builder .wb-l{font-size:15px}.mzx-s-wave-builder .wb-s{font-size:13px;fill:#6E5A48}@media (max-width:560px){.mzx-s-wave-builder .wb-s{font-size:16px}.mzx-s-wave-builder .wb-l{font-size:19px}}'});
var svg=K.svg,C=K.C,ink=C.ink,i,X0=34,PX=145,Y0=118;
var st={A:15,f:1,v:2},t=0;
S('line',{x1:X0,x2:X0+3*PX,y1:Y0,y2:Y0,stroke:'#D9C9B3','stroke-width':2,'stroke-dasharray':'6 6'},svg);
for(i=0;i<=3;i++){S('line',{x1:X0+i*PX,x2:X0+i*PX,y1:212,y2:220,stroke:ink,'stroke-width':2},svg);S('text',{x:X0+i*PX,y:230,'text-anchor':i===3?'end':i?'middle':'start',class:'wb-s'},svg).textContent=i+' m'}
S('line',{x1:X0,x2:X0+3*PX,y1:212,y2:212,stroke:ink,'stroke-width':2},svg);
var rope=S('polyline',{fill:'none',stroke:C.bronze,'stroke-width':4},svg),gB=S('g',{},svg),beads=[];
for(i=0;i<=60;i++){var red=i===30;beads.push(S('circle',{cx:X0+i*PX/20,cy:Y0,r:red?7:4.5,fill:red?C.red:C.sky,stroke:ink,'stroke-width':red?3:2},gB))}
var hand=S('rect',{x:6,width:22,height:30,rx:6,fill:C.gold,stroke:ink,'stroke-width':3},svg);
var lam=S('g',{},svg),lamL=S('path',{fill:'none',stroke:C.jade,'stroke-width':3},lam),lamT=S('text',{'text-anchor':'middle',class:'wb-l'},lam);
var amp=S('g',{},svg),ampL=S('path',{fill:'none',stroke:C.orange,'stroke-width':3},amp),ampT=S('text',{class:'wb-l'},amp);
var front=S('text',{y:Y0-14,class:'wb-s'},svg);
var r1=K.row(),r2=K.row();
K.slider(r1,{label:T('Amplitude'),min:5,max:30,val:st.A,fmt:function(v){return v+' cm'},on:function(v){st.A=v;draw()}});
var sf=K.slider(r1,{label:T('Frequency'),min:0.5,max:5,step:0.1,val:st.f,fmt:function(v){return nf(v,1)+' Hz'},on:function(v){st.f=v;t=K.rm?100:0;draw()}});
K.seg(r2,T('Rope'),[['2',T('Light rope: 2 m/s')],['1',T('Heavy rope: 1 m/s')]],'2',function(v){st.v=+v;t=K.rm?100:0;draw()});
var L=K.loop(function(dt){t+=dt;draw()}),bw=H('div',{class:'mzx-s-btns'},r2),pb=K.playBtn(bw,L);
K.btn(bw,'⏭ '+T('Step'),function(){L.pause();pb.sync();t+=1/st.f/8;draw()},'mzx-s-alt');
var oF=K.out(T('Frequency')),oW=K.out(T('Wavelength')),oV=K.out(T('Wave speed'));
function y(xm){if(xm>st.v*t)return 0;var lm=st.v/st.f;return st.A/100*PX*Math.sin(2*Math.PI*(st.f*t-xm/lm))}
function draw(){var lm=st.v/st.f,pts=[];
beads.forEach(function(b,k){var xm=k*0.05,yy=Y0-y(xm);b.setAttribute('cy',yy.toFixed(1));pts.push((X0+xm*PX).toFixed(1)+','+yy.toFixed(1))});
rope.setAttribute('points',(X0-12)+','+(Y0-y(0)).toFixed(1)+' '+pts.join(' '));hand.setAttribute('y',(Y0-y(0)-15).toFixed(1));
var fx=st.v*t;front.textContent=fx<3?T('wave front →'):'';front.setAttribute('x',X0+Math.min(fx,3)*PX-4);
var Ap=st.A/100*PX,k0=Math.ceil(st.f*t-0.25-3),x1=null;for(var k=k0;k<k0+80;k++){var xc=lm*(st.f*t-0.25-k);if(xc>=0.35&&xc+lm<=Math.min(3,fx)){x1=xc;break}}
if(x1===null){lam.style.display='none';amp.style.display='none'}else{lam.style.display='';amp.style.display='';
var a=X0+x1*PX,b=X0+(x1+lm)*PX,yt=Y0-Ap-14;lamL.setAttribute('d','M'+a+' '+(yt+8)+'V'+(yt-8)+'M'+a+' '+yt+'H'+b+'M'+b+' '+(yt+8)+'V'+(yt-8));
lamT.setAttribute('x',(a+b)/2);lamT.setAttribute('y',yt-6);lamT.textContent='λ = '+nf(lm,2)+' m';
ampL.setAttribute('d','M'+(a-12)+' '+Y0+'V'+(Y0-Ap)+'M'+(a-18)+' '+Y0+'H'+(a-6)+'M'+(a-18)+' '+(Y0-Ap)+'H'+(a-6));ampT.setAttribute('x',a-34);ampT.setAttribute('y',Y0-Ap/2+5);ampT.textContent='A';ampT.setAttribute('text-anchor','middle')}
oF(nf(st.f,1)+' Hz'+' ('+nf(st.f,1)+' '+T('waves per second')+')');oW(nf(lm,2)+' m');oV(nf(st.f,1)+' Hz × '+nf(lm,2)+' m = '+st.v+' m/s');
if(st.v===2&&Math.abs(lm-0.5)<1e-6)K.win(T('λ = 0.5 m! 4 Hz × 0.5 m = 2 m/s.'))}
t=K.rm?100:0;draw();if(!K.rm)L.play();
