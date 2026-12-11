window.MZX=window.MZX||{};window.MZX['m-integer-arrows']=function(el,api){
//@KIT
el.classList.add('mzx-m-integer-arrows');
var a=-8,b=5,found={};
head(el,T('Drag the arrow heads. Adding a positive moves right, adding a negative moves left.'));
var svg=mksvg(el,480,190,T('Number line with two arrows'));
arrowDefs(svg,'mzxIaO',C.orange);arrowDefs(svg,'mzxIaB',C.blue);
function X(v){return 40+(v+10)*20}
var ax=S(svg,'g');S(ax,'line',{x1:24,y1:150,x2:456,y2:150,stroke:INK,'stroke-width':3});
for(var v=-10;v<=10;v++){S(ax,'line',{x1:X(v),y1:144,x2:X(v),y2:156,stroke:INK,'stroke-width':v?2:3.5});if(v%2===0)tx(ax,X(v),174,fmt(v,0),{'text-anchor':'middle','font-size':12.5})}
var gd=S(svg,'g');
var a1=S(svg,'line',{y1:112,y2:112,stroke:C.orange,'stroke-width':6,'marker-end':'url(#mzxIaO)','stroke-linecap':'round'}),a2=S(svg,'line',{y1:70,y2:70,stroke:C.blue,'stroke-width':6,'marker-end':'url(#mzxIaB)','stroke-linecap':'round'});
var l1=tx(svg,0,98,'',{'text-anchor':'middle','font-size':16,fill:'#C25E00'}),l2=tx(svg,0,56,'',{'text-anchor':'middle','font-size':16,fill:'#2C6E91'});
var res=S(svg,'circle',{cy:150,r:8,fill:C.jade,stroke:INK,'stroke-width':2.5});
var h1=handle(svg,T('First number'),function(x,y){setA(a+(x||y))},C.orange,9),h2=handle(svg,T('Where you land'),function(x,y){setS(a+b+(x||y))},C.sky,9);
function setA(v){a=cl(v,Math.max(-10,-10-b),Math.min(10,10-b));draw()}function setS(v){b=cl(v,-10,10)-a;draw()}
drag(svg,h1,function(q){setA(Math.round((q.x-40)/20)-10)});drag(svg,h2,function(q){setS(Math.round((q.x-40)/20)-10)});
var out=H(el,'p','k-eq'),o2=H(el,'p','');o2.style.cssText='text-align:center;font-weight:800;margin:.1rem 0;color:#5a4636';
var tk=task(el,'');
note(el,T('A number plus its opposite is always 0: the second arrow is the same length as the first but points the other way.'));
function PS(v){return v<0?'('+fmt(v,0)+')':fmt(v,0)}
function draw(){var s=a+b;
a1.setAttribute('x1',X(0));a1.setAttribute('x2',X(a)+(a>0?-13:a<0?13:0));a1.style.display=Math.abs(a)>1?'':'none';
a2.setAttribute('x1',X(a));a2.setAttribute('x2',X(s)+(b>0?-13:b<0?13:0));a2.style.display=Math.abs(b)>1?'':'none';
gd.innerHTML='';S(gd,'line',{x1:X(0),y1:150,x2:X(0),y2:112,stroke:INK,'stroke-width':2,'stroke-dasharray':'3 4'});S(gd,'line',{x1:X(a),y1:112,x2:X(a),y2:70,stroke:INK,'stroke-width':2,'stroke-dasharray':'3 4'});S(gd,'line',{x1:X(s),y1:150,x2:X(s),y2:70,stroke:C.jade,'stroke-width':2.5,'stroke-dasharray':'5 4'});
l1.setAttribute('x',X(a/2));l1.textContent=fmt(a,0);l2.setAttribute('x',X(a+b/2));l2.textContent=(b<0?'':'+')+fmt(b,0);
res.setAttribute('cx',X(s));h1.setAttribute('transform','translate('+X(a)+',112)');h2.setAttribute('transform','translate('+X(s)+',70)');
h1.setAttribute('aria-valuenow',a);h2.setAttribute('aria-valuenow',s);
out.innerHTML='<span class="o">'+PS(a)+'</span> + <span class="b">'+PS(b)+'</span> = <span class="j">'+fmt(s,0)+'</span>';
o2.textContent=T('Start at')+' '+fmt(a,0)+', '+(b?T('move')+' '+Math.abs(b)+' '+(b>0?T('right'):T('left')):T('stay'))+' → '+fmt(s,0);
if(s===0&&a!==0)found[PS(a)+' + '+PS(b)]=1;var f=Object.keys(found);
if(!tk.ok)tk.set(T('Make the answer <b>0</b> in <b>three different ways</b>.')+(f.length?' <b>'+f.length+'/3</b>: '+f.join(', '):''));
if(f.length>=3)tk.win(T('Three zero pairs! Each pair is a number and its opposite.'))}
draw()};
