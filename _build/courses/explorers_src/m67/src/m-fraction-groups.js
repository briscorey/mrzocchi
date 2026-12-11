window.MZX=window.MZX||{};window.MZX['m-fraction-groups']=function(el,api){
//@KIT
css('mzx-m-fraction-groups','.mzx-m-fraction-groups .fg-fr{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.05;margin:0 .15em;font-size:.92em}.mzx-m-fraction-groups .fg-fr b:first-child{border-bottom:2.5px solid currentColor;padding:0 .12em}.mzx-m-fraction-groups .fg-pick{display:flex;flex-wrap:wrap;gap:.5rem;justify-content:center}.mzx-m-fraction-groups .fg-box{display:flex;flex-direction:column;align-items:center;gap:.25rem;background:#fff;border:2px solid #2A1A0D;border-radius:12px;padding:.35rem .5rem}.mzx-m-fraction-groups .fg-box .k-step{border:0;padding:0}.mzx-m-fraction-groups .fg-t{font-weight:800;font-size:.85rem}');
el.classList.add('mzx-m-fraction-groups');
var D=[1,2,3,4,5,6,8],n1=3,d1=4,n2=2,d2=5,x0=30,U=140,found={};
head(el,T('Dividing asks: how many groups of the second fraction fit into the first? Change the fractions and count the groups.'));
var svg=mksvg(el,480,190,T('Fraction bar divided into groups'));var g=S(svg,'g');
var pk=H(el,'div','fg-pick');
function box(t,col){var b=H(pk,'div','fg-box');var h=H(b,'span','fg-t',t);h.style.color=col;return b}
function dstep(p,lab,get,set){return stp(p,lab,get,function(v){var i=D.indexOf(get());i=cl(i+(v>get()?1:-1),0,D.length-1);set(D[i])},1,8)}
var B1=box(T('Start with'),'#C25E00'),B2=box(T('Groups of'),'#2C6E91');
var st=[stp(B1,T('top'),function(){return n1},function(v){n1=cl(v,1,3*d1);draw()},1,24),dstep(B1,T('bottom'),function(){return d1},function(v){d1=v;n1=cl(n1,1,3*d1);draw()}),
stp(B2,T('top'),function(){return n2},function(v){n2=cl(v,1,2*d2);draw()},1,16),dstep(B2,T('bottom'),function(){return d2},function(v){d2=v;n2=cl(n2,1,2*d2);draw()})];
var out=H(el,'p','k-eq'),out2=H(el,'p','');out2.style.cssText='text-align:center;font-weight:800;margin:.1rem 0';
var tk=task(el,'');
note(el,T('Dividing by a fraction gives the same answer as multiplying by its reciprocal (flip it): the number of groups that fit, including part of a group.'));
function F(n,d,c){var k=gcd(n,d);n/=k;d/=k;return'<span'+(c?' style="color:'+c+'"':'')+'>'+(d===1?n:'<span class="fg-fr"><b>'+n+'</b><b>'+d+'</b></span>')+'</span>'}
function M(n,d){var k=gcd(n,d);n/=k;d/=k;var w=Math.floor(n/d),r=n%d;return d===1?''+n:(w?w+' ':'')+'<span class="fg-fr"><b>'+r+'</b><b>'+d+'</b></span>'}
function draw(){st.forEach(function(s){s.refresh()});st[0].querySelector('.k-sb+b+button').disabled=n1>=3*d1;st[2].querySelector('.k-sb+b+button').disabled=n2>=2*d2;
g.innerHTML='';var a=n1/d1,c=n2/d2,qn=n1*d2,qd=d1*n2,q=qn/qd,full=Math.floor(q+1e-9),rem=q-full,Wn=Math.max(1,Math.ceil(Math.max(a,Math.ceil(q-1e-9)*c)-1e-9));U=420/Wn;
for(var k=0;k<=Wn;k++){S(g,'line',{x1:x0+k*U,y1:20,x2:x0+k*U,y2:160,stroke:'#B9A78F','stroke-width':1.5,'stroke-dasharray':'3 4'});tx(g,x0+k*U,182,k,{'text-anchor':'middle','font-size':15})}
S(g,'rect',{x:x0,y:28,width:a*U,height:40,rx:4,fill:C.orange,stroke:INK,'stroke-width':3});
for(k=1;k<n1;k++)S(g,'line',{x1:x0+k*U/d1,y1:30,x2:x0+k*U/d1,y2:66,stroke:INK,'stroke-width':1.2,opacity:.45});
var pw=c*U;for(k=0;k<full;k++){S(g,'rect',{x:x0+k*pw+1.5,y:86,width:pw-3,height:40,rx:5,fill:k%2?C.sky:'#8FD0F0',stroke:INK,'stroke-width':2.5});if(pw>=20)tx(g,x0+k*pw+pw/2,111,k+1,{'text-anchor':'middle','font-size':pw<30?11:14})}
if(rem>1e-9){var xs=x0+full*pw;S(g,'rect',{x:xs+1.5,y:86,width:pw-3,height:40,rx:5,fill:'none',stroke:INK,'stroke-width':2,'stroke-dasharray':'5 4'});S(g,'rect',{x:xs+1.5,y:86,width:Math.max(0,rem*pw-3),height:40,rx:5,fill:C.bamboo,stroke:INK,'stroke-width':2.5});
var rn=qn%qd,rk=gcd(rn,qd);tx(g,Math.min(xs+pw/2,450),146,rn/rk+'/'+qd/rk+' '+T('of a group'),{'text-anchor':'middle','font-size':13,fill:'#4E6A00'})}
out.innerHTML=F(n1,d1,'#C25E00')+' ÷ '+F(n2,d2,'#2C6E91')+' = '+F(n1,d1)+' × '+F(d2,n2)+' = '+F(qn,qd,'#0F7C63')+(qd/gcd(qn,qd)>1&&q>1?' = '+M(qn,qd):'');
out2.textContent=full+' '+(full===1?T('whole group'):T('whole groups'))+(rem>1e-9?' + '+T('part of a group'):'')+' '+T('fit');
var key=(n1/gcd(n1,d1))+'/'+(d1/gcd(n1,d1))+'÷'+(n2/gcd(n2,d2))+'/'+(d2/gcd(n2,d2));if(qn===3*qd)found[key]=1;var f=Object.keys(found);
if(!tk.ok)tk.set(T('Find <b>two different</b> divisions where exactly <b>3 groups</b> fit.')+(f.length?' <b>'+f.length+'/2</b>: '+f.join(', '):''));
if(f.length>=2)tk.win(T('Two divisions that both make 3. The first fraction is always 3 times the second!'))}
draw()};
