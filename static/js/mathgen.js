/* Mr Zocchi maths question generators. Each takes tier 1–3 and returns an item for courses.js */
(function(){
'use strict';
var U=window.MZU,ri=U.ri,pick=U.pick,fr=U.fr,frt=U.frt,gcd=U.gcd,fmt=U.fmt,r=U.r,neg=U.neg;
var G=window.MZG=window.MZG||{};
function sz(t,a,b,c){return t===1?ri(a[0],a[1]):t===2?ri(b[0],b[1]):ri(c[0],c[1])}
function num(q,ans,sol,hint,unit,extra){var o={q:q,type:'num',ans:ans,sol:sol,hint:hint,unit:unit};for(var k in extra)o[k]=extra[k];return o}
function frac(q,n,d,sol,hint){var g=gcd(n,d);return {q:q,type:'frac',ans:[n/g,d/g],sol:sol,hint:hint,show:frt(n,d)}}
var NAMES=['Ava','Leo','Mia','Kai','Zara','Noah','Lina','Omar','Yuki','Sam','Ines','Ravi','Chen','Lucia','Theo','Amara'];
var ITEMS=[['apples','bananas'],['red beads','blue beads'],['boys','girls'],['cats','dogs'],['red cars','blue cars'],['pencils','pens'],['tulips','roses']];

/* ===== GRADE 6 — Area & surface area ===== */
G.areaRect=function(t){var l=sz(t,[3,12],[6,25],[12,60]),w=sz(t,[2,9],[4,15],[8,40]);if(t===3&&Math.random()<.5){var A=l*w;return num('A rectangle has an area of <b>'+A+' cm²</b> and a length of <b>'+l+' cm</b>. How wide is it?',w,'Width = area ÷ length = '+A+' ÷ '+l+' = <b>'+w+' cm</b>','Area = length × width, so divide.','cm')}
  return num('Find the area of a rectangle '+l+' cm long and '+w+' cm wide.',l*w,'A = l × w = '+l+' × '+w+' = <b>'+(l*w)+' cm²</b>','Multiply length by width.','cm²')};
G.areaComposite=function(t){var a=ri(6,14),b=ri(3,8),c=ri(2,a-2),d=ri(2,7);var A=a*b+c*d;
  return num('An L-shaped floor is made of a <b>'+a+' m × '+b+' m</b> rectangle joined to a <b>'+c+' m × '+d+' m</b> rectangle (no overlap). What is the total area?',A,'Split into rectangles: '+a+'×'+b+' = '+(a*b)+', '+c+'×'+d+' = '+(c*d)+'. Total = <b>'+A+' m²</b>','Find each rectangle\'s area, then add.','m²')};
G.areaPara=function(t){var b=sz(t,[3,12],[5,20],[8,30]),h=sz(t,[2,9],[3,15],[5,25]);var s=h+ri(1,5);
  if(t===3){var A=b*h;return num('A parallelogram has area <b>'+A+' cm²</b> and base <b>'+b+' cm</b>. What is its height?',h,'h = A ÷ b = '+A+' ÷ '+b+' = <b>'+h+' cm</b>','A = base × height.','cm')}
  return num('A parallelogram has base <b>'+b+' cm</b>, height <b>'+h+' cm</b> and slanted side <b>'+s+' cm</b>. Find its area.',b*h,'A = base × height = '+b+' × '+h+' = <b>'+(b*h)+' cm²</b>. The slanted side is not needed.','Use the height that is perpendicular to the base — not the slanted side.','cm²')};
G.areaTri=function(t){var b=sz(t,[2,12],[4,20],[5,30]),h=sz(t,[2,10],[3,18],[5,26]);if((b*h)%2&&t===1)b++;var A=b*h/2;
  if(t===3){var b2=ri(4,20)*2,h2=ri(3,15);var A2=b2*h2/2;return num('A triangle has area <b>'+A2+' m²</b> and base <b>'+b2+' m</b>. Find its height.',h2,'h = 2A ÷ b = '+(2*A2)+' ÷ '+b2+' = <b>'+h2+' m</b>','A = ½ × b × h, so h = 2A ÷ b.','m')}
  return num('Find the area of a triangle with base <b>'+b+' cm</b> and height <b>'+h+' cm</b>.',A,'A = ½ × '+b+' × '+h+' = <b>'+fmt(A)+' cm²</b>','A triangle is half of a parallelogram: ½ × base × height.','cm²')};
G.areaTrap=function(t){var a=ri(3,12),b=a+ri(2,10),h=ri(2,12);var A=(a+b)*h/2;
  return num('A trapezoid has parallel sides <b>'+a+' cm</b> and <b>'+b+' cm</b>, and height <b>'+h+' cm</b>. Find its area.',A,'Decompose or use A = ½(a + b)h = ½('+a+' + '+b+') × '+h+' = <b>'+fmt(A)+' cm²</b>','Average the parallel sides, then multiply by the height.','cm²')};
G.saRectPrism=function(t){var l=sz(t,[2,8],[3,12],[4,20]),w=sz(t,[2,6],[2,10],[3,15]),h=sz(t,[2,6],[2,10],[3,15]);var S=2*(l*w+l*h+w*h);
  return num('Find the surface area of a rectangular prism '+l+' cm × '+w+' cm × '+h+' cm.',S,'Faces come in pairs: 2('+l+'×'+w+') + 2('+l+'×'+h+') + 2('+w+'×'+h+') = 2('+(l*w)+' + '+(l*h)+' + '+(w*h)+') = <b>'+S+' cm²</b>','Draw the net: 3 pairs of rectangles.','cm²')};
G.saCube=function(t){var s=sz(t,[2,6],[3,12],[5,20]);if(t===3){return num('A cube has surface area <b>'+(6*s*s)+' cm²</b>. How long is each edge?',s,'One face = '+(6*s*s)+' ÷ 6 = '+(s*s)+' cm², so the edge is √'+(s*s)+' = <b>'+s+' cm</b>','A cube has 6 identical square faces.','cm')}
  return num('Find the surface area of a cube with edge length <b>'+s+' cm</b>.',6*s*s,'6 faces × '+s+'² = 6 × '+(s*s)+' = <b>'+(6*s*s)+' cm²</b>','How many faces does a cube have?','cm²')};
G.saPyramid=function(t){var b=sz(t,[2,8],[4,12],[6,20]),l=sz(t,[3,10],[5,15],[8,25]);var S=b*b+4*(b*l/2);
  return num('A square pyramid has base edge <b>'+b+' cm</b>. Each triangular face has height (slant height) <b>'+l+' cm</b>. Find the surface area.',S,'Base: '+b+'² = '+(b*b)+'. Four triangles: 4 × ½ × '+b+' × '+l+' = '+(2*b*l)+'. Total = <b>'+S+' cm²</b>','Net = 1 square + 4 triangles.','cm²')};
G.volFrac=function(t){var d=pick([2,2,4]);var ln=ri(2,6)*d+ (t>1?d/2:0),wn=ri(1,4),hn=ri(1,3)*d;var L=ln/d,W=wn,H=hn/d;var V=L*W*H;
  var Ls=U.mixed(ln,d),Hs=U.mixed(hn,d);
  return num('A box measures <b>'+Ls+' ft</b> by <b>'+W+' ft</b> by <b>'+Hs+' ft</b>. What is its volume?',V,'V = l × w × h = '+fmt(L)+' × '+W+' × '+fmt(H)+' = <b>'+fmt(V)+' ft³</b>','Change mixed numbers to decimals or improper fractions, then multiply.','ft³',{show:fmt(V)})};
G.squaresCubes=function(t){var n=sz(t,[2,9],[3,12],[4,15]);var c=t>1&&Math.random()<.5;
  return c?num('A cube has edges of <b>'+n+' cm</b>. What is its volume?',n*n*n,n+'³ = '+n+' × '+n+' × '+n+' = <b>'+(n*n*n)+' cm³</b>','Volume of a cube = s³.','cm³'):num('A square has sides of <b>'+n+' m</b>. What is its area?',n*n,n+'² = '+n+' × '+n+' = <b>'+(n*n)+' m²</b>','Area of a square = s².','m²')};

/* ===== Ratios ===== */
function ratioCtx(){var it=pick(ITEMS);return it}
G.ratioWrite=function(t){var it=ratioCtx(),a=ri(2,9),b=ri(2,9);while(a===b)b=ri(2,9);var tot=a+b;
  var kind=t===1?0:ri(0,2);
  if(kind===0)return {q:'There are <b>'+a+' '+it[0]+'</b> and <b>'+b+' '+it[1]+'</b>. Write the ratio of '+it[0]+' to '+it[1]+' (use a colon, like 3:5).',type:'text',ans:[a+':'+b,(a/gcd(a,b))+':'+(b/gcd(a,b))],sol:'First quantity first: <b>'+a+':'+b+'</b>',hint:'Order matters — say it in the order asked.'};
  if(kind===1)return {q:'There are <b>'+a+' '+it[0]+'</b> and <b>'+b+' '+it[1]+'</b>. Write the ratio of '+it[1]+' to the <i>total</i>.',type:'text',ans:[b+':'+tot,(b/gcd(b,tot))+':'+(tot/gcd(b,tot))],sol:'Total = '+a+' + '+b+' = '+tot+'. Ratio = <b>'+b+':'+tot+'</b>',hint:'Find the total first.'};
  return frac('There are '+a+' '+it[0]+' and '+b+' '+it[1]+'. What fraction of them are '+it[0]+'?',a,tot,'Part ÷ whole = '+a+'/'+tot+' = <b>'+frt(a,tot)+'</b>','Fraction = part over total.')};
G.equivRatio=function(t){var a=ri(1,9),b=ri(1,9);while(a===b)b=ri(1,9);var k=sz(t,[2,5],[3,9],[6,15]);
  if(Math.random()<.5)return num('Complete the equivalent ratio: <b>'+a+' : '+b+' = '+(a*k)+' : ?</b>',b*k,a+' was multiplied by '+k+', so '+b+' × '+k+' = <b>'+(b*k)+'</b>','What did the first number get multiplied by?');
  var g=ri(2,6);return {q:'Simplify the ratio <b>'+(a*g)+':'+(b*g)+'</b> fully.',type:'text',ans:[(a/gcd(a,b))+':'+(b/gcd(a,b))],sol:'Divide both by their GCF ('+gcd(a*g,b*g)+'): <b>'+(a/gcd(a,b))+':'+(b/gcd(a,b))+'</b>',hint:'Divide both parts by the same number.'}};
G.ratioTable=function(t){var a=ri(2,8),b=ri(2,12);while(a===b)b=ri(2,12);var k1=ri(2,5),k2=sz(t,[6,10],[7,15],[12,30]);var it=pick([['cups of water','scoops of powder'],['km','minutes'],['eggs','pancakes'],['dollars','stickers']]);
  return num('A ratio table for '+it[0]+' to '+it[1]+':<table class="rt"><tr><th>'+it[0]+'</th><td>'+a+'</td><td>'+(a*k1)+'</td><td>'+(a*k2)+'</td></tr><tr><th>'+it[1]+'</th><td>'+b+'</td><td>'+(b*k1)+'</td><td>?</td></tr></table>Find the missing value.',b*k2,'Scale factor from '+a+' to '+(a*k2)+' is × '+k2+'. So '+b+' × '+k2+' = <b>'+(b*k2)+'</b>','Each column is the first column times the same number.')};
G.ratioShare=function(t){var a=ri(1,7),b=ri(1,7);while(a===b)b=ri(1,7);var k=sz(t,[2,6],[3,12],[5,25]);var tot=(a+b)*k;var n1=pick(NAMES),n2=pick(NAMES.filter(function(x){return x!==n1}));
  var tk=t===3?ri(0,1):0;
  if(tk)return num(n1+' and '+n2+' share stickers in the ratio <b>'+a+':'+b+'</b>. '+n1+' gets <b>'+(a*k)+'</b>. How many stickers are there altogether?',tot,'One part = '+(a*k)+' ÷ '+a+' = '+k+'. Total parts = '+(a+b)+', so '+(a+b)+' × '+k+' = <b>'+tot+'</b>','Find the value of one part.');
  return num(n1+' and '+n2+' share <b>'+tot+'</b> stickers in the ratio <b>'+a+':'+b+'</b>. How many does '+n1+' get?',a*k,'Total parts = '+(a+b)+'. One part = '+tot+' ÷ '+(a+b)+' = '+k+'. '+n1+' gets '+a+' × '+k+' = <b>'+(a*k)+'</b>','Draw a tape diagram with '+(a+b)+' equal parts.')};
G.compareRatio=function(t){var a=ri(2,6),b=ri(3,9),c=ri(2,6),d=ri(3,9);while(a*d===b*c){d=ri(3,9)}
  var A='Recipe A: '+a+' cups of juice to '+b+' cups of water',B='Recipe B: '+c+' cups of juice to '+d+' cups of water';var aS=a/(a+b)>c/(c+d);
  return U.mcq('Which drink tastes more <b>juicy</b>?<br>'+A+'<br>'+B,aS?'Recipe A':'Recipe B',[aS?'Recipe B':'Recipe A','They taste the same'],'Compare juice per cup of water: A = '+r(a/b)+', B = '+r(c/d)+'. <b>'+(aS?'A':'B')+'</b> has more juice per cup of water.','Find juice per 1 cup of water for each, or scale to a common amount of water.')};
G.doubleNumberLine=G.ratioTable;

/* ===== Unit rates & percentages ===== */
G.unitRate=function(t){var u=sz(t,[2,6],[3,9],[4,12]),rate=sz(t,[2,9],[3,15],[4,24])*(t===3?1.5:1);var tot=r(u*rate);var c=pick([['dollars','pounds of apples','per pound'],['km','hours','per hour'],['words','minutes','per minute'],['pages','days','per day']]);
  return num('You get <b>'+fmt(tot)+' '+c[0]+'</b> for <b>'+u+' '+c[1]+'</b>. What is the unit rate in '+c[0]+' '+c[2]+'?',rate,fmt(tot)+' ÷ '+u+' = <b>'+fmt(rate)+'</b> '+c[0]+' '+c[2],'Divide to find the amount for 1.',c[0]+' '+c[2])};
G.bestBuy=function(t){var a=ri(3,8),b=ri(9,16);var pa=r(a*(ri(80,140)/100)),pb=r(b*(ri(80,140)/100));if(Math.abs(pa/a-pb/b)<.01)pb=r(pb+.5);
  var cheapA=pa/a<pb/b;return U.mcq('Which is the better buy?<br>🅰️ '+a+' bottles for $'+pa.toFixed(2)+'<br>🅱️ '+b+' bottles for $'+pb.toFixed(2),cheapA?'🅰️ is cheaper per bottle':'🅱️ is cheaper per bottle',[cheapA?'🅱️ is cheaper per bottle':'🅰️ is cheaper per bottle','They cost the same per bottle'],'Unit prices: A = $'+(pa/a).toFixed(3)+', B = $'+(pb/b).toFixed(3)+' per bottle.','Find the price of 1 bottle for each.')};
G.speed=function(t){var s=sz(t,[3,12],[20,80],[30,120]),h=pick(t===1?[2,3,4]:[2,3,0.5,1.5,4]);var d=s*h;var k=t===1?0:ri(0,2);
  if(k===0)return num('A car travels <b>'+fmt(d)+' km</b> in <b>'+fmt(h)+' hours</b> at a constant speed. What is its speed?',s,'Speed = distance ÷ time = '+fmt(d)+' ÷ '+fmt(h)+' = <b>'+s+' km/h</b>','Speed = distance ÷ time.','km/h');
  if(k===1)return num('A cyclist rides at <b>'+s+' km/h</b> for <b>'+fmt(h)+' hours</b>. How far does she go?',d,'Distance = speed × time = '+s+' × '+fmt(h)+' = <b>'+fmt(d)+' km</b>','Distance = speed × time.','km');
  return num('A train goes <b>'+fmt(d)+' km</b> at <b>'+s+' km/h</b>. How many hours does it take?',h,'Time = distance ÷ speed = '+fmt(d)+' ÷ '+s+' = <b>'+fmt(h)+' h</b>','Time = distance ÷ speed.','hours')};
G.unitConvert=function(t){var c=pick([['m','cm',100],['km','m',1000],['kg','g',1000],['L','mL',1000],['ft','in',12],['yd','ft',3],['h','min',60]]);var v=sz(t,[2,9],[2,30],[1,40])+(t===3?0.5:0);
  if(Math.random()<.5)return num('Convert <b>'+fmt(v)+' '+c[0]+'</b> to '+c[1]+'.',v*c[2],'1 '+c[0]+' = '+c[2]+' '+c[1]+', so '+fmt(v)+' × '+c[2]+' = <b>'+fmt(v*c[2])+' '+c[1]+'</b>','Big unit → small unit: multiply.',c[1]);
  return num('Convert <b>'+fmt(v*c[2])+' '+c[1]+'</b> to '+c[0]+'.',v,fmt(v*c[2])+' ÷ '+c[2]+' = <b>'+fmt(v)+' '+c[0]+'</b>','Small unit → big unit: divide.',c[0])};
G.percentToFrac=function(t){var p=pick(t===1?[10,20,25,50,75]:[5,15,30,35,40,45,60,65,80,12,36,90]);var k=ri(0,1);
  if(k)return frac('Write <b>'+p+'%</b> as a fraction in simplest form.',p,100,p+'% = '+p+'/100 = <b>'+frt(p,100)+'</b>','Percent means “out of 100”.');
  var d=pick([2,4,5,10,20,25,50]);var n=ri(1,d-1);return num('Write <b>'+frt(n,d)+'</b> as a percent.',n/d*100,frt(n,d)+' = '+fmt(n*100/d)+'/100 = <b>'+fmt(n*100/d)+'%</b>','Make the denominator 100.','%')};
G.percentOf=function(t){var p=pick(t===1?[10,25,50,20]:t===2?[5,15,30,40,60,75,80]:[12,35,45,65,8,120,150]);var n=t===1?ri(2,20)*20:ri(2,40)*20;
  return num('Find <b>'+p+'%</b> of <b>'+n+'</b>.',p*n/100,p+'% of '+n+' = '+p+'/100 × '+n+' = <b>'+fmt(p*n/100)+'</b>','Find 10% or 1% first, then scale.')};
G.percentWhole=function(t){var p=pick([10,20,25,40,50,75,30,60]),w=ri(2,20)*20;var part=p*w/100;
  return num('<b>'+fmt(part)+'</b> is <b>'+p+'%</b> of what number?',w,'If '+p+'% = '+fmt(part)+', then 1% = '+fmt(part/p)+' and 100% = <b>'+w+'</b>','Use a double number line: 0% ↔ 0, '+p+'% ↔ '+fmt(part)+', 100% ↔ ?')};

/* ===== Dividing fractions ===== */
G.divMeaning=function(t){var g=ri(2,9),n=ri(2,9)*g;return pick([
  num('<b>'+n+'</b> students are split into teams of <b>'+g+'</b>. How many teams?',n/g,n+' ÷ '+g+' = <b>'+(n/g)+'</b> (how many groups of '+g+'?)','Division can mean “how many groups?”'),
  num('<b>'+n+'</b> pencils are shared equally into <b>'+g+'</b> boxes. How many in each box?',n/g,n+' ÷ '+g+' = <b>'+(n/g)+'</b> (how many in each group?)','Division can mean “how many in each group?”')])};
G.divUnitFrac=function(t){var w=sz(t,[2,6],[2,10],[3,12]),d=ri(2,8);if(Math.random()<.6)return num('How many <b>'+fr(1,d)+'</b>s are in <b>'+w+'</b>? &nbsp;('+w+' ÷ '+fr(1,d)+')',w*d,'Each whole has '+d+' pieces of size '+fr(1,d)+', so '+w+' × '+d+' = <b>'+(w*d)+'</b>','How many '+fr(1,d)+'s fit in 1?');
  return frac('Calculate '+fr(1,d)+' ÷ '+w+'.',1,d*w,'Splitting '+fr(1,d)+' into '+w+' equal parts: '+fr(1,d)+' × '+fr(1,w)+' = <b>'+frt(1,d*w)+'</b>','Dividing by '+w+' is the same as multiplying by '+fr(1,w)+'.')};
G.divFrac=function(t){var a=ri(1,7),b=ri(2,9),c=ri(1,7),d=ri(2,9);if(a>=b)a=b-1||1;if(c>=d)c=d-1||1;
  if(t===3){a=ri(b+1,3*b)}if(a*d===b*c){c=c===1?2:1;if(c>=d)d=c+1}var n=a*d,dd=b*c;
  return frac('Calculate <b>'+fr(a,b)+' ÷ '+fr(c,d)+'</b>.',n,dd,fr(a,b)+' ÷ '+fr(c,d)+' = '+fr(a,b)+' × '+fr(d,c)+' = '+(n>dd&&n%dd?fr(n,dd)+' = ':'')+'<b>'+U.mixed(n,dd)+'</b>','Multiply by the reciprocal of the divisor: flip '+fr(c,d)+' to '+fr(d,c)+'.')};
G.divFracWord=function(t){var d=pick([2,3,4]),c=ri(1,d-1)||1;var each=c/d;var k=ri(3,12);var tot=k*c;var g=gcd(tot,d);
  var tq=frt(tot,d);var ctx=pick([['cups of rice','servings','Each serving uses','cup'],['m of ribbon','bows','Each bow needs','m'],['kg of clay','pots','Each pot needs','kg']]);
  return num('You have <b>'+U.mixed(tot,d)+' '+ctx[0]+'</b>. '+ctx[2]+' <b>'+fr(c,d)+' '+ctx[3]+'</b>. How many '+ctx[1]+' can you make?',k,U.mixed(tot,d)+' ÷ '+fr(c,d)+' = '+fr(tot,d)+' × '+fr(d,c)+' = <b>'+k+'</b>','Ask: how many groups of '+fr(c,d)+' fit in '+U.mixed(tot,d)+'?',ctx[1])};
G.fracArea=function(t){var a=ri(1,3),b=pick([2,3,4]),c=ri(1,3),d=pick([2,3,4,5]);var w=a+ (ri(1,b-1))/b;var wn=Math.round(w*b);var h=c+(ri(1,d-1))/d;var hn=Math.round(h*d);
  if(t===3){return frac('A rectangle has area <b>'+fr(wn*hn,b*d)+' m²</b> and length <b>'+U.mixed(wn,b)+' m</b>. Find its width.',hn,d,'Width = area ÷ length = '+fr(wn*hn,b*d)+' ÷ '+fr(wn,b)+' = <b>'+U.mixed(hn,d)+' m</b>','Area ÷ length = width.')}
  return frac('Find the area of a rectangle <b>'+U.mixed(wn,b)+' m</b> by <b>'+U.mixed(hn,d)+' m</b>.',wn*hn,b*d,fr(wn,b)+' × '+fr(hn,d)+' = <b>'+U.mixed(wn*hn,b*d)+' m²</b>','Change to improper fractions and multiply.')};

/* ===== Base ten ===== */
function dec(t){return t===1?r(ri(10,999)/10,1):t===2?r(ri(100,9999)/100,2):r(ri(1000,99999)/1000,3)}
G.decAddSub=function(t){var a=dec(t),b=dec(t);if(Math.random()<.5){return num('Calculate <b>'+a+' + '+b+'</b>.',r(a+b,3),'Line up the decimal points: '+a+' + '+b+' = <b>'+fmt(r(a+b,3))+'</b>','Line up the decimal points.')}
  if(a<b){var x=a;a=b;b=x}return num('Calculate <b>'+a+' − '+b+'</b>.',r(a-b,3),'Line up the decimal points (add zeros if needed): <b>'+fmt(r(a-b,3))+'</b>','Line up the decimal points.')};
G.decMul=function(t){var a=t===1?r(ri(11,99)/10,1):r(ri(101,999)/100,2),b=t===3?r(ri(11,99)/10,1):ri(2,9);var p=r(a*b,4);
  return num('Calculate <b>'+a+' × '+b+'</b>.',p,'Multiply as whole numbers, then count decimal places: <b>'+fmt(p)+'</b>','Count the total decimal places in the factors.')};
G.decDiv=function(t){var b=t===1?ri(2,9):r(ri(2,9)/10,1);var q=t===1?r(ri(11,99)/10,1):r(ri(11,250)/10,1);var a=r(q*b,3);
  return num('Calculate <b>'+fmt(a)+' ÷ '+b+'</b>.',q,(b<1?'Multiply both by 10: '+fmt(r(a*10,3))+' ÷ '+fmt(b*10)+'. ':'')+'Answer: <b>'+fmt(q)+'</b>','If you divide by a decimal, multiply both numbers by 10 first.')};
G.longDiv=function(t){var b=sz(t,[3,9],[11,25],[12,48]),q=sz(t,[12,99],[21,150],[101,400]);return num('Calculate <b>'+(b*q)+' ÷ '+b+'</b>.',q,(b*q)+' ÷ '+b+' = <b>'+q+'</b> (check: '+q+' × '+b+' = '+(b*q)+')','Use long division; check by multiplying.')};
G.gcf=function(t){var g=sz(t,[2,6],[3,12],[4,15]),a=ri(2,9),b=ri(2,9);while(gcd(a,b)!==1)b=ri(2,9);return num('Find the greatest common factor (GCF) of <b>'+(a*g)+'</b> and <b>'+(b*g)+'</b>.',g,'List factors or use prime factors. The largest shared factor is <b>'+g+'</b>','List the factors of each number and find the biggest one in both lists.')};
G.lcm=function(t){var a=sz(t,[2,6],[3,12],[4,15]),b=sz(t,[2,8],[3,12],[6,20]);while(a===b)b++;return num('Find the least common multiple (LCM) of <b>'+a+'</b> and <b>'+b+'</b>.',U.lcm(a,b),'List multiples until one appears in both lists: <b>'+U.lcm(a,b)+'</b>','List multiples of the bigger number and check which the smaller number divides.')};
G.factorGcf=function(t){var g=ri(2,9),a=ri(1,9),b=ri(1,9);while(gcd(a,b)!==1||a===b)b=ri(1,9);
  return {q:'Use the GCF to rewrite <b>'+(g*a)+' + '+(g*b)+'</b> as a product, like 4(9 + 2).',type:'text',ans:[g+'('+a+'+'+b+')',g+'('+b+'+'+a+')'],sol:'GCF of '+(g*a)+' and '+(g*b)+' is '+g+': <b>'+g+'('+a+' + '+b+')</b>',hint:'Find the GCF, then divide each number by it.'}};

/* ===== Expressions & equations ===== */
G.exponents=function(t){var b=sz(t,[2,6],[2,10],[2,12]),e=sz(t,[2,3],[2,4],[2,5]);if(t===3&&b>6)e=2;var v=Math.pow(b,e);
  if(t>1&&Math.random()<.35){var f=pick([[1,2],[2,3],[1,3],[3,4]]);return frac('Evaluate <b>('+fr(f[0],f[1])+')<sup>2</sup></b>.',f[0]*f[0],f[1]*f[1],'Square top and bottom: <b>'+frt(f[0]*f[0],f[1]*f[1])+'</b>','Multiply the fraction by itself.')}
  return num('Evaluate <b>'+b+'<sup>'+e+'</sup></b>.',v,b+'<sup>'+e+'</sup> = '+Array(e).fill(b).join(' × ')+' = <b>'+v+'</b>','The exponent tells you how many times to multiply the base by itself.')};
G.orderOps=function(t){var a=ri(2,9),b=ri(2,9),c=ri(2,9),d=ri(1,5);var f=t===1?pick([0,1]):pick([0,1,2,3]);var s,v;
  if(f===0){s=a+' + '+b+' × '+c;v=a+b*c}else if(f===1){s='('+a+' + '+b+') × '+c;v=(a+b)*c}else if(f===2){s=a+' + '+b+'<sup>2</sup> − '+d;v=a+b*b-d}else{s=(c*d)+' ÷ '+d+' + '+a+' × ('+b+' − 1)';v=c+a*(b-1)}
  return num('Evaluate <b>'+s+'</b>.',v,'Brackets → exponents → × and ÷ (left to right) → + and − (left to right). Answer: <b>'+v+'</b>','Remember the order: brackets, exponents, multiply/divide, add/subtract.')};
G.writeExpr=function(t){var n=ri(2,12);var opts=[['<i>x</i> + '+n,n+' more than <i>x</i>'],['<i>x</i> − '+n,n+' less than <i>x</i>'],[n+'<i>x</i>',n+' times <i>x</i>'],['<i>x</i> ÷ '+n,'<i>x</i> divided by '+n],[n+' − <i>x</i>','<i>x</i> less than '+n],['2(<i>x</i> + '+n+')','twice the sum of <i>x</i> and '+n]];
  var k=ri(0,t===1?3:5);var right=opts[k][0];var w=opts.filter(function(_,i){return i!==k}).map(function(o){return o[0]});
  return U.mcq('Which expression means “<b>'+opts[k][1]+'</b>”?',right,U.shuffle(w),'“'+opts[k][1]+'” → <b>'+right+'</b>','Watch the order for “less than”: 5 less than x is x − 5.')};
G.evalExpr=function(t){var x=sz(t,[1,9],[2,12],[-5,12]);var a=ri(2,9),b=ri(1,12);var f=ri(0,2);var s,v;
  if(f===0){s=a+'<i>x</i> + '+b;v=a*x+b}else if(f===1){var cc=ri(1,9);s=a+'(<i>x</i> − '+cc+')';v=a*(x-cc)}else{s='<i>x</i><sup>2</sup> + '+b;v=x*x+b}
  return num('Evaluate <b>'+s+'</b> when <b><i>x</i> = '+neg(x)+'</b>.',v,'Substitute '+neg(x)+' for <i>x</i>, then use the order of operations: <b>'+neg(v)+'</b>','Replace x with the number, using brackets.')};
G.expandSimple=function(t){var a=ri(2,9),b=ri(1,12);var k=t===1?0:ri(0,1);
  if(k===0)return {q:'Expand <b>'+a+'(<i>x</i> + '+b+')</b>.',type:'text',ans:[a+'x+'+(a*b),(a*b)+'+'+a+'x'],sol:'Multiply each term: '+a+'·<i>x</i> + '+a+'·'+b+' = <b>'+a+'<i>x</i> + '+(a*b)+'</b>',hint:'Multiply the outside number by every term inside.'};
  var c=ri(2,9);return {q:'Simplify <b>'+a+'<i>x</i> + '+b+' + '+c+'<i>x</i></b>.',type:'text',ans:[(a+c)+'x+'+b,b+'+'+(a+c)+'x'],sol:'Combine like terms: ('+a+' + '+c+')<i>x</i> + '+b+' = <b>'+(a+c)+'<i>x</i> + '+b+'</b>',hint:'Only combine terms with the same variable.'}};
G.oneStep=function(t){var x=sz(t,[1,12],[2,30],[2,50]),a=ri(2,12);var f=ri(0,t===1?1:3);var s;
  if(t===3&&Math.random()<.4){var d=pick([2,3,4,5]),n=ri(1,d-1);var xx=ri(2,9)*d;return num('Solve: <b>'+fr(n,d)+'<i>x</i> = '+(xx*n/d)+'</b>',xx,'Multiply both sides by '+fr(d,n)+': <i>x</i> = <b>'+xx+'</b>','Multiply by the reciprocal.')}
  if(f===0){s='<i>x</i> + '+a+' = '+(x+a)}else if(f===1){s='<i>x</i> − '+a+' = '+(x-a)}else if(f===2){s=a+'<i>x</i> = '+(a*x)}else{s='<i>x</i> ÷ '+a+' = '+x;x=x*a}s=s.replace(/= (-\d+)$/,function(m,v){return '= '+neg(+v)})
  return num('Solve: <b>'+s+'</b>',x,'Do the inverse operation to both sides: <b><i>x</i> = '+neg(x)+'</b>','Undo the operation with its inverse.','',{pre:'<i>x</i> ='})};
G.inequalityCheck=function(t){var n=ri(2,20);var sym=pick(['>','<','≥','≤']);var v=n+pick([-2,-1,0,1,2]);
  var ok=sym==='>'?v>n:sym==='<'?v<n:sym==='≥'?v>=n:v<=n;
  return U.mcq('Is <b><i>x</i> = '+v+'</b> a solution of <b><i>x</i> '+sym+' '+n+'</b>?',ok?'Yes':'No',[ok?'No':'Yes'],'Check: is '+v+' '+sym+' '+n+'? <b>'+(ok?'Yes':'No')+'</b>'+(sym==='≥'||sym==='≤'?' (the line under the symbol means “or equal to”)':''),'Substitute the value and check if the statement is true.')};
G.tableRule=function(t){var m=ri(2,9),c=t===1?0:ri(1,10);var xs=[1,2,3,4];var xq=ri(6,15);
  return num('In this table, <i>y</i> depends on <i>x</i>.<table class="rt"><tr><th><i>x</i></th>'+xs.map(function(x){return '<td>'+x+'</td>'}).join('')+'<td>'+xq+'</td></tr><tr><th><i>y</i></th>'+xs.map(function(x){return '<td>'+(m*x+c)+'</td>'}).join('')+'<td>?</td></tr></table>Find the missing <i>y</i>.',m*xq+c,'Rule: <i>y</i> = '+m+'<i>x</i>'+(c?' + '+c:'')+'. When <i>x</i> = '+xq+', <i>y</i> = <b>'+(m*xq+c)+'</b>','How much does y go up each time x goes up by 1?')};

/* ===== Rational numbers ===== */
G.intContext=function(t){var c=pick([['a temperature of '+ri(2,15)+' degrees below zero',function(s){return -+s.match(/\d+/)[0]}],['a depth of '+ri(5,90)+' m below sea level',function(s){return -+s.match(/\d+/)[0]}],['a deposit of $'+ri(5,90),function(s){return +s.match(/\d+/)[0]}],['a loss of '+ri(2,15)+' points',function(s){return -+s.match(/\d+/)[0]}],[''+ri(3,40)+' m above sea level',function(s){return +s.match(/\d+/)[0]}]]);
  var v=c[1](c[0]);return num('Write a number to represent <b>'+c[0]+'</b>.',v,'Below zero, losses and depths are negative; gains and heights are positive: <b>'+neg(v)+'</b>','Is it below zero / a loss (negative) or above / a gain (positive)?')};
G.compareRational=function(t){var a=t===1?ri(-12,12):r(ri(-60,60)/10,1),b=t===1?ri(-12,12):r(ri(-60,60)/10,1);while(a===b)b=t===1?ri(-12,12):r(ri(-60,60)/10,1);
  return U.mcq('Which is greater: <b>'+neg(a)+'</b> or <b>'+neg(b)+'</b>?',neg(Math.max(a,b)),[neg(Math.min(a,b))],'On a number line, the number further right is greater: <b>'+neg(Math.max(a,b))+'</b>','Picture a number line. Further right = greater.')};
G.absValue=function(t){var a=t===1?ri(-20,20):r(ri(-99,99)/10,1);var k=t===3?1:0;
  if(k){var b=ri(-15,-1),c=ri(1,15);return num('Evaluate <b>|'+neg(b)+'| + |'+c+'|</b>.',-b+c,'|'+neg(b)+'| = '+(-b)+' and |'+c+'| = '+c+'. Sum = <b>'+(c-b)+'</b>','Absolute value is the distance from 0.')}
  return num('What is <b>|'+neg(a)+'|</b>?',Math.abs(a),'Distance from 0 = <b>'+fmt(Math.abs(a))+'</b>','Absolute value is always the distance from 0 — never negative.')};
G.coordQuad=function(t){var x=ri(-9,9)||3,y=ri(-9,9)||-2;var q=x>0&&y>0?'Quadrant I':x<0&&y>0?'Quadrant II':x<0&&y<0?'Quadrant III':'Quadrant IV';
  if(t===3)return G.reflectPoint(t);
  return U.mcq('In which quadrant is the point <b>('+neg(x)+', '+neg(y)+')</b>?',q,['Quadrant I','Quadrant II','Quadrant III','Quadrant IV'],'x is '+(x>0?'positive':'negative')+', y is '+(y>0?'positive':'negative')+' → <b>'+q+'</b>','Quadrant I is top right; count anticlockwise.')};
G.reflectPoint=function(t){var x=ri(-9,9)||3,y=ri(-9,9)||-2;var ax=pick(['x','y']);var ans=ax==='x'?[x,-y]:[-x,y];
  return {q:'Reflect <b>('+neg(x)+', '+neg(y)+')</b> across the <b>'+ax+'-axis</b>. Write the new point as (x, y).',type:'pair',ans:ans,sol:'Reflecting across the '+ax+'-axis changes the sign of the '+(ax==='x'?'y':'x')+'-coordinate: <b>('+neg(ans[0])+', '+neg(ans[1])+')</b>',hint:'Across the x-axis: flip up/down. Across the y-axis: flip left/right.'}};
G.coordDistance=function(t){var x=ri(-8,8),y1=ri(-9,9),y2=ri(-9,9);while(y1===y2)y2=ri(-9,9);var h=Math.random()<.5;
  var p1=h?'('+neg(y1)+', '+neg(x)+')':'('+neg(x)+', '+neg(y1)+')',p2=h?'('+neg(y2)+', '+neg(x)+')':'('+neg(x)+', '+neg(y2)+')';
  return num('How far apart are the points <b>'+p1+'</b> and <b>'+p2+'</b>?',Math.abs(y1-y2),'They share a coordinate, so find the difference of the others: |'+neg(y1)+' − '+neg(y2)+'| = <b>'+Math.abs(y1-y2)+'</b> units','If both points are on opposite sides of an axis, add the absolute values.','units')};
G.coordPolygon=function(t){var x1=ri(-8,0),x2=ri(1,8),y1=ri(-8,0),y2=ri(1,8);var w=x2-x1,h=y2-y1;var k=ri(0,1);
  return num('A rectangle has vertices <b>('+neg(x1)+', '+neg(y1)+')</b>, <b>('+x2+', '+neg(y1)+')</b>, <b>('+x2+', '+y2+')</b> and <b>('+neg(x1)+', '+y2+')</b>. Find its '+(k?'area':'perimeter')+'.',k?w*h:2*(w+h),'Width = '+x2+' − '+neg(x1)+' = '+w+', height = '+y2+' − '+neg(y1)+' = '+h+'. '+(k?'Area = '+w+' × '+h+' = <b>'+(w*h)+'</b> square units':'Perimeter = 2('+w+' + '+h+') = <b>'+(2*(w+h))+'</b> units'),'Find the side lengths by subtracting coordinates.',k?'square units':'units')};

/* ===== Statistics ===== */
function data(n,lo,hi){var a=[];for(var i=0;i<n;i++)a.push(ri(lo,hi));return a}
function med(a){var s=a.slice().sort(function(x,y){return x-y}),n=s.length;return n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2}
function listOf(a){return '<span class="dl">'+a.join(', ')+'</span>'}
G.statQuestion=function(t){var good=['How long do Grade 6 students take to get to school?','How many books did each student in our class read this year?','What is the typical height of sunflowers in the school garden?','How many hours do students in my class sleep each night?','How tall are the trees in the park?','How many pets do students at our school have?','What are the test scores in Grade 6?'],bad=['How tall is Mr Zocchi?','How many students are in room 12 right now?','What year did the Moon landing happen?','What is the capital of France?','How many days are in this week?','How old is my dog?'];
  if(Math.random()<.5)return U.mcq('Which of these is a <b>statistical question</b>?',pick(good),U.shuffle(bad).slice(0,3),'A statistical question expects <b>variability</b> — many different answers in the data.','Would you expect lots of different answers?');
  return U.mcq('Which of these is <b>NOT</b> a statistical question?',pick(bad),U.shuffle(good).slice(0,3),'It has only one answer — no variability in the data.','Which one has exactly one answer?')};
G.mean=function(t){var n=sz(t,[4,5],[5,7],[6,9]);var a=data(n,t===1?1:2,t===1?12:40);var s=a.reduce(function(x,y){return x+y},0);var rem=s%n;if(t<3&&rem){a[0]+=n-rem;s+=n-rem}
  return num('Find the <b>mean</b> of: '+listOf(a)+(t===3?' (round to 2 decimal places if needed)':''),r(s/n,2),'Sum = '+s+', count = '+n+'. Mean = '+s+' ÷ '+n+' = <b>'+fmt(r(s/n,2))+'</b>','Add them all up and divide by how many there are.','',{tol:.01})};
G.median=function(t){var n=sz(t,[5,5],[5,8],[7,10]);var a=data(n,1,t===1?20:60);
  return num('Find the <b>median</b> of: '+listOf(a),med(a),'In order: '+a.slice().sort(function(x,y){return x-y}).join(', ')+'. Middle value = <b>'+fmt(med(a))+'</b>','Put them in order first. With an even count, average the two middle values.')};
G.range=function(t){var a=data(sz(t,[5,6],[6,8],[7,10]),1,60);return num('Find the <b>range</b> of: '+listOf(a),Math.max.apply(0,a)-Math.min.apply(0,a),'Max − min = '+Math.max.apply(0,a)+' − '+Math.min.apply(0,a)+' = <b>'+(Math.max.apply(0,a)-Math.min.apply(0,a))+'</b>','Biggest minus smallest.')};
G.mad=function(t){var n=pick([4,5,6]);var m=ri(7,20);var a=[];for(var i=0;i<n;i++)a.push(m+ri(-6,6));var s=a.reduce(function(x,y){return x+y},0);var adj=(n-s%n)%n;a[0]+=adj;s+=adj;var mean=s/n;
  var dev=a.map(function(x){return Math.abs(x-mean)});var M=dev.reduce(function(x,y){return x+y},0)/n;
  return num('Find the <b>mean absolute deviation (MAD)</b> of: '+listOf(a)+' (round to 2 decimal places if needed)',r(M,2),'Mean = '+mean+'. Distances from the mean: '+dev.join(', ')+'. MAD = '+dev.reduce(function(x,y){return x+y},0)+' ÷ '+n+' = <b>'+fmt(r(M,2))+'</b>','1) find the mean, 2) find each distance from it, 3) average those distances.','',{tol:.01})};
G.iqr=function(t){var a=data(pick([7,8,9,11]),1,40).sort(function(x,y){return x-y});var n=a.length,h=Math.floor(n/2);var lo=a.slice(0,h),hi=a.slice(n%2?h+1:h);var q1=med(lo),q3=med(hi);
  return num('Find the <b>interquartile range (IQR)</b> of: '+listOf(a)+' (do not include the median in either half)',q3-q1,'Median splits the data. Q1 = median of lower half = '+fmt(q1)+', Q3 = median of upper half = '+fmt(q3)+'. IQR = <b>'+fmt(q3-q1)+'</b>','IQR = Q3 − Q1.')};
G.fiveNumber=function(t){var a=data(pick([7,9,11]),1,50).sort(function(x,y){return x-y});var n=a.length,h=Math.floor(n/2);var q1=med(a.slice(0,h)),q3=med(a.slice(h+1));var w=pick(['minimum','Q1','median','Q3','maximum']);
  var v={minimum:a[0],Q1:q1,median:med(a),Q3:q3,maximum:a[n-1]}[w];
  return num('For a box plot of '+listOf(a)+', what is the <b>'+w+'</b>? (Do not include the median in either half.)',v,'Five-number summary: min '+a[0]+', Q1 '+fmt(q1)+', median '+fmt(med(a))+', Q3 '+fmt(q3)+', max '+a[n-1]+'. <b>'+w+' = '+fmt(v)+'</b>','Order the data, find the median, then the middle of each half.')};
G.centreChoice=function(t){var c=pick([['Most house prices in a town are about $300,000, but one mansion costs $9 million. Which measure best describes a typical price?','The median','The median is not pulled by the extreme value (outlier).'],['Test scores are 70, 72, 74, 75, 76, 78 — no outliers, roughly symmetric. Which measure of centre works well?','The mean','For symmetric data without outliers, the mean uses every value.']]);
  return U.mcq(c[0],c[1],[c[1]==='The median'?'The mean':'The median','The range','The maximum'],c[2],'Outliers pull the mean towards them.')};
G.dotPlotFreq=function(t){var vals=data(ri(10,16),1,6);var v=pick(vals);var f=vals.filter(function(x){return x===v}).length;var counts={};vals.forEach(function(x){counts[x]=(counts[x]||0)+1});
  var plot='<div class="dotplot">'+[1,2,3,4,5,6].map(function(k){return '<div class="dp-col"><div class="dp-dots">'+Array(counts[k]||0).fill('<i></i>').join('')+'</div><span>'+k+'</span></div>'}).join('')+'</div>';
  var mode=+Object.keys(counts).reduce(function(a,b){return counts[a]>=counts[b]?a:b});
  if(Math.random()<.5)return num('The dot plot shows how many books students read last month.'+plot+'How many students read <b>'+v+'</b> books?',f,'Count the dots above '+v+': <b>'+f+'</b>','Each dot is one student.','students');
  return num('The dot plot shows how many books students read.'+plot+'How many students are in the data set altogether?',vals.length,'Count all the dots: <b>'+vals.length+'</b>','Each dot is one student.','students')};
})();

/* ===================== GRADE 7 ===================== */
(function(){
'use strict';
var U=window.MZU,ri=U.ri,pick=U.pick,fr=U.fr,frt=U.frt,gcd=U.gcd,fmt=U.fmt,r=U.r,neg=U.neg;var G=window.MZG;
function sz(t,a,b,c){return t===1?ri(a[0],a[1]):t===2?ri(b[0],b[1]):ri(c[0],c[1])}
function num(q,ans,sol,hint,unit,extra){var o={q:q,type:'num',ans:ans,sol:sol,hint:hint,unit:unit};for(var k in extra)o[k]=extra[k];return o}
function frac(q,n,d,sol,hint){var g=gcd(n,d);return {q:q,type:'frac',ans:[n/g,d/g],sol:sol,hint:hint,show:frt(n,d)}}
function nz(a,b){var x=0;while(!x)x=ri(a,b);return x}
function sgn(x){return x<0?'('+neg(x)+')':''+x}
/* scale drawings */
G.scaleLength=function(t){var k=pick(t===1?[2,3,5]:[0.5,2,2.5,4,1.5]);var d=sz(t,[2,9],[3,15],[4,20]);
  var c=ri(0,t===1?0:1);
  if(c===0)return num('On a floor plan, <b>1 cm represents '+fmt(k)+' m</b>. A room is <b>'+d+' cm</b> long on the plan. How long is the real room?',r(d*k,3),d+' × '+fmt(k)+' = <b>'+fmt(r(d*k,3))+' m</b>','Each 1 cm on the plan is '+fmt(k)+' m in real life.','m');
  var real=r(d*k,3);return num('On a floor plan, <b>1 cm represents '+fmt(k)+' m</b>. A real wall is <b>'+fmt(real)+' m</b> long. How long is it on the plan?',d,fmt(real)+' ÷ '+fmt(k)+' = <b>'+d+' cm</b>','Divide the real length by the scale.','cm')};
G.mapScale=function(t){var s=pick([25000,50000,100000,200000]);var d=sz(t,[2,8],[2,15],[3,20])+(t>1?pick([0,0.5]):0);var km=d*s/100000;
  return num('A map has a scale of <b>1 : '+s.toLocaleString('en-US')+'</b>. Two towns are <b>'+fmt(d)+' cm</b> apart on the map. How far apart are they in km?',r(km,3),fmt(d)+' cm × '+s.toLocaleString('en-US')+' = '+(d*s).toLocaleString('en-US')+' cm = <b>'+fmt(r(km,3))+' km</b> (100 000 cm = 1 km)','Multiply by the scale, then divide by 100 000 to change cm to km.','km')};
G.scaleArea=function(t){var k=pick([2,3,4,5,10]);var a=ri(2,9),b=ri(2,9);
  if(t===1)return num('A rectangle is <b>'+a+' cm × '+b+' cm</b>. It is enlarged by a scale factor of <b>'+k+'</b>. What is the new area?',a*b*k*k,'New sides: '+(a*k)+' × '+(b*k)+' = <b>'+(a*b*k*k)+' cm²</b> (area grows by '+k+'² = '+(k*k)+')','Multiply each side by the scale factor first.','cm²');
  return num('A scale drawing is enlarged by a scale factor of <b>'+k+'</b>. The original area was <b>'+(a*b)+' cm²</b>. What is the new area?',a*b*k*k,'Lengths × '+k+', so area × '+k+'² = × '+(k*k)+'. '+(a*b)+' × '+(k*k)+' = <b>'+(a*b*k*k)+' cm²</b>','Area scales by the square of the scale factor.','cm²')};
/* proportional relationships */
G.isProportional=function(t){var k=ri(2,9),xs=[1,2,3,4].map(function(x){return x*ri(1,2)}).sort(function(a,b){return a-b});xs=[...new Set(xs)];while(xs.length<3)xs.push(xs[xs.length-1]+1);var prop=Math.random()<.5;var c=prop?0:ri(1,6);
  var tbl='<table class="rt"><tr><th>x</th>'+xs.map(function(x){return '<td>'+x+'</td>'}).join('')+'</tr><tr><th>y</th>'+xs.map(function(x){return '<td>'+(k*x+c)+'</td>'}).join('')+'</tr></table>';
  return U.mcq('Is this relationship proportional?'+tbl,prop?'Yes — y ÷ x is always the same':'No — y ÷ x changes',[prop?'No — y ÷ x changes':'Yes — y ÷ x is always the same','Only if x starts at 0'],'y ÷ x: '+xs.map(function(x){return fmt(r((k*x+c)/x,2))}).join(', ')+'. '+(prop?'Constant → <b>proportional</b>, k = '+k:'Not constant → <b>not proportional</b>'),'Divide y by x for each column.')};
G.constantK=function(t){var k=t===1?ri(2,12):pick([0.5,1.5,2.5,0.25,0.75,1.2,3.5]);var x=ri(2,12);var y=r(k*x,3);var c=pick([['A car travels '+fmt(y)+' km on '+x+' L of fuel.','km per L'],[''+x+' tickets cost $'+fmt(y)+'.','dollars per ticket'],['A recipe uses '+fmt(y)+' cups of sugar for '+x+' cakes.','cups per cake']]);
  return num(c[0]+' The relationship is proportional. What is the <b>constant of proportionality</b> ('+c[1]+')?',k,'k = y ÷ x = '+fmt(y)+' ÷ '+x+' = <b>'+fmt(k)+'</b>','The constant of proportionality is the unit rate: y ÷ x.')};
G.propEquation=function(t){var k=t===1?ri(2,12):pick([1.5,2.5,0.4,0.75,4.5,12]);var x=ri(3,20);
  if(Math.random()<.5)return num('The equation <b>y = '+fmt(k)+'x</b> gives the cost y (in $) of x kg of fruit. What do <b>'+x+' kg</b> cost?',r(k*x,3),'y = '+fmt(k)+' × '+x+' = <b>$'+fmt(r(k*x,3))+'</b>','Substitute x.','dollars');
  var y=r(k*x,3);return num('y is proportional to x. When x = '+x+', y = '+fmt(y)+'. Find y when x = '+(x+5)+'.',r(k*(x+5),3),'k = '+fmt(y)+' ÷ '+x+' = '+fmt(k)+'. y = '+fmt(k)+' × '+(x+5)+' = <b>'+fmt(r(k*(x+5),3))+'</b>','Find k first, then use y = kx.')};
G.graphPoint=function(t){var k=ri(2,15);var c=pick(['hours worked','km driven','minutes of a phone call']),u=pick(['dollars']);
  return U.mcq('A proportional graph passes through <b>(1, '+k+')</b>. x = '+c+' and y = '+u+'. What does the point (1, '+k+') tell you?','For 1 unit of x, y is '+k+' — the unit rate is '+k,['When x is '+k+', y is 1','The graph starts at '+k,'The total is '+(k+1)],'(1, r) always shows the unit rate r = <b>'+k+'</b>.','Read the point as (x, y).')};
/* circles */
G.circumference=function(t){var rad=sz(t,[1,10],[2,20],[3,50]);var useD=Math.random()<.5;var C=2*Math.PI*rad;
  return num('Find the circumference of a circle with '+(useD?'diameter <b>'+(2*rad):'radius <b>'+rad)+' cm</b>. Use π ≈ 3.14 and round to 1 decimal place.',r(2*3.14*rad,1),'C = '+(useD?'πd = 3.14 × '+(2*rad):'2πr = 2 × 3.14 × '+rad)+' ≈ <b>'+fmt(r(2*3.14*rad,1))+' cm</b>','C = πd = 2πr.','cm',{tol:Math.max(.15,C*0.002)})};
G.circleArea=function(t){var rad=sz(t,[1,10],[2,20],[3,40]);var useD=t>1&&Math.random()<.5;var A=3.14*rad*rad;
  return num('Find the area of a circle with '+(useD?'diameter <b>'+(2*rad):'radius <b>'+rad)+' m</b>. Use π ≈ 3.14 and round to 1 decimal place.',r(A,1),(useD?'r = '+(2*rad)+' ÷ 2 = '+rad+'. ':'')+'A = πr² = 3.14 × '+rad+'² = <b>'+fmt(r(A,1))+' m²</b>','A = πr². Halve the diameter first if needed.','m²',{tol:Math.max(.15,Math.PI*rad*rad*0.002)})};
G.radiusFromC=function(t){var rad=ri(2,30);var C=r(2*3.14*rad,2);return num('A circle has circumference <b>'+fmt(C)+' cm</b>. Using π ≈ 3.14, find its radius.',rad,'C = 2πr, so r = '+fmt(C)+' ÷ (2 × 3.14) = <b>'+rad+' cm</b>','Rearrange C = 2πr.','cm',{tol:.05})};
G.semicircle=function(t){var d=ri(2,20)*2;var A=3.14*(d/2)*(d/2)/2;var P=3.14*d/2+d;var k=ri(0,1);
  return num('A semicircle has diameter <b>'+d+' cm</b>. Using π ≈ 3.14, find its '+(k?'area':'perimeter')+' (1 d.p.).',r(k?A:P,1),k?'Half of πr²: ½ × 3.14 × '+(d/2)+'² = <b>'+fmt(r(A,1))+' cm²</b>':'Curved part ½πd = '+fmt(r(3.14*d/2,2))+', plus the diameter '+d+': <b>'+fmt(r(P,1))+' cm</b>','Half a circle — and for perimeter, don\'t forget the straight edge.',k?'cm²':'cm',{tol:Math.max(.15,(k?A:P)*0.002)})};
/* percentages */
G.unitRateFrac=function(t){var a=ri(1,3),b=pick([2,3,4]),c=ri(1,3),d=pick([2,3,4,5,6]);if(a>=b)a=1;if(c>=d)c=1;
  return frac('A snail crawls <b>'+fr(a,b)+' m</b> in <b>'+fr(c,d)+' hour</b>. How far does it crawl in 1 hour?',a*d,b*c,fr(a,b)+' ÷ '+fr(c,d)+' = '+fr(a,b)+' × '+fr(d,c)+' = <b>'+U.mixed(a*d,b*c)+' m per hour</b>','Unit rate = distance ÷ time.')};
G.percentChange=function(t){var o=ri(2,20)*10,p=pick([10,20,25,30,40,50,15,5,60]);var up=Math.random()<.5;var n=o*(1+(up?p:-p)/100);
  var k=t===1?0:ri(0,1);
  if(k===0)return num('A price changes from <b>$'+o+'</b> to <b>$'+fmt(n)+'</b>. What is the percent '+(up?'increase':'decrease')+'?',p,'Change = '+fmt(Math.abs(n-o))+'. '+fmt(Math.abs(n-o))+' ÷ '+o+' × 100 = <b>'+p+'%</b>','Percent change = change ÷ original × 100.','%');
  return num('A $'+o+' item is '+(up?'increased':'decreased')+' by <b>'+p+'%</b>. What is the new price?',n,o+' × '+(up?'1.':'0.')+String(up?p:100-p).padStart(2,'0')+' = <b>$'+fmt(n)+'</b>','Find '+p+'% of '+o+', then '+(up?'add':'subtract')+'.','dollars')};
G.markupDiscount=function(t){var p=ri(4,40)*5,d=pick([10,15,20,25,30,40]);var kind=pick(['discount','tax','tip','markup']);var rate=kind==='tax'?pick([5,7,8,10,12]):kind==='tip'?pick([15,18,20]):d;var tot=kind==='discount'?p*(1-rate/100):p*(1+rate/100);
  return num('A '+(kind==='tip'?'meal':'jacket')+' costs <b>$'+p+'</b>. With a <b>'+rate+'% '+kind+'</b>, what is the final amount?',r(tot,2),rate+'% of '+p+' = '+fmt(r(p*rate/100,2))+'. '+(kind==='discount'?'Subtract':'Add')+': <b>$'+fmt(r(tot,2))+'</b>','Find the percent, then '+(kind==='discount'?'subtract':'add')+'.','dollars',{tol:.006})};
G.simpleInterest=function(t){var P=ri(2,20)*100,R=pick([2,3,4,5,6]),Y=ri(2,6);var I=P*R*Y/100;var k=ri(0,1);
  return num('You put <b>$'+P+'</b> in an account with <b>'+R+'% simple interest</b> per year for <b>'+Y+' years</b>. How much '+(k?'is in the account in total':'interest do you earn')+'?',k?P+I:I,'Interest = P × r × t = '+P+' × '+(R/100)+' × '+Y+' = $'+fmt(I)+(k?'. Total = '+P+' + '+fmt(I)+' = <b>$'+fmt(P+I)+'</b>':' → <b>$'+fmt(I)+'</b>'),'Simple interest: I = P × r × t.','dollars')};
G.percentError=function(t){var a=ri(5,40)*10,e=pick([2,4,5,8,10,20,25]);var m=a+(Math.random()<.5?1:-1)*a*e/100;
  return num('You estimated <b>'+fmt(m)+'</b> but the actual value was <b>'+a+'</b>. What is the percent error?',e,'|'+fmt(m)+' − '+a+'| ÷ '+a+' × 100 = <b>'+e+'%</b>','Percent error = |estimate − actual| ÷ actual × 100.','%')};
/* integers & rationals */
G.intAdd=function(t){var a=nz(-15,15),b=nz(-15,15);if(t===3){a=r(nz(-90,90)/10,1);b=r(nz(-90,90)/10,1)}return num('Calculate <b>'+neg(a)+' + '+sgn(b)+'</b>.',r(a+b,2),'Start at '+neg(a)+' and move '+Math.abs(b)+' '+(b>0?'right':'left')+': <b>'+neg(r(a+b,2))+'</b>','Same signs: add and keep the sign. Different signs: subtract and use the sign of the larger absolute value.')};
G.intSub=function(t){var a=nz(-15,15),b=nz(-15,15);if(t===3){a=r(nz(-90,90)/10,1);b=r(nz(-90,90)/10,1)}return num('Calculate <b>'+neg(a)+' − '+sgn(b)+'</b>.',r(a-b,2),'Subtracting means adding the opposite: '+neg(a)+' + '+sgn(-b)+' = <b>'+neg(r(a-b,2))+'</b>','a − b = a + (−b).')};
G.intMul=function(t){var a=nz(-12,12),b=nz(-12,12);if(t===3){a=r(nz(-20,20)/2,1);b=nz(-9,9)}return num('Calculate <b>'+neg(a)+' × '+sgn(b)+'</b>.',a*b,'Signs: '+(a*b>0?'same → positive':'different → negative')+'. Answer: <b>'+neg(a*b)+'</b>','Same signs → positive. Different signs → negative.')};
G.intDiv=function(t){var b=nz(-12,12),q=nz(-12,12);return num('Calculate <b>'+neg(b*q)+' ÷ '+sgn(b)+'</b>.',q,'Signs: '+(q>0?'same → positive':'different → negative')+'. Answer: <b>'+neg(q)+'</b>','Division follows the same sign rules as multiplication.')};
G.rationalOps=function(t){var a=nz(-5,5),b=pick([2,3,4,5,6]),c=nz(-5,5),d=pick([2,3,4,5,6]);var op=pick(['+','−','×','÷']);var n,dd;
  if(op==='+'){n=a*d+c*b;dd=b*d}else if(op==='−'){n=a*d-c*b;dd=b*d}else if(op==='×'){n=a*c;dd=b*d}else{n=a*d;dd=b*c}
  if(dd<0){n=-n;dd=-dd}if(n===0)return G.intAdd(t);
  return frac('Calculate <b>'+(a<0?'−':'')+fr(Math.abs(a),b)+' '+op+' '+(c<0?'(−'+fr(Math.abs(c),d)+')':fr(c,d))+'</b>. Give your answer as a fraction.',n,dd,'Answer: <b>'+(n<0?'−':'')+fr(Math.abs(n),dd)+'</b>',op==='+'||op==='−'?'Use a common denominator, and watch the signs.':op==='×'?'Multiply tops and bottoms; then apply the sign rules.':'Multiply by the reciprocal; then apply the sign rules.')};
G.negContext=function(t){var a=ri(-15,5),c=ri(5,20);var k=ri(0,2);
  if(k===0)return num('The temperature is <b>'+neg(a)+' °C</b>. It drops by <b>'+c+' °C</b>. What is the new temperature?',a-c,neg(a)+' − '+c+' = <b>'+neg(a-c)+' °C</b>','A drop means subtract.','°C');
  if(k===1){var hi=ri(1,30),lo=-ri(1,30);return num('The highest point is <b>'+hi+' m</b> above sea level and the lowest is <b>'+(-lo)+' m</b> below sea level. What is the difference in height?',hi-lo,hi+' − ('+neg(lo)+') = <b>'+(hi-lo)+' m</b>','Below sea level is negative. Subtract.','m')}
  var d=ri(3,9),w=ri(2,6);return num('A diver descends <b>'+d+' m</b> per minute for <b>'+w+' minutes</b>. What is her change in depth (use a negative number)?',-d*w,'−'+d+' × '+w+' = <b>'+neg(-d*w)+' m</b>','Going down is negative.','m')};
/* expressions & equations */
G.expandNeg=function(t){var a=nz(-9,9),b=nz(-9,9),c=nz(-9,9);var A=a*b,B=a*c;
  function term(k,v,first){var s=k<0?'-':(first?'':'+');var m=Math.abs(k);return s+(v?(m===1?'':m)+v:m)}
  var ans=term(A,'x',1)+term(B,'',0);
  return {q:'Expand <b>'+neg(a)+'('+(b===1?'':b===-1?'−':neg(b))+'<i>x</i> '+(c<0?'− '+(-c):'+ '+c)+')</b>.',type:'text',ans:[ans,term(B,'',1)+term(A,'x',0)],sol:'Multiply '+neg(a)+' by each term: <b>'+ans.replace(/-/g,' − ').replace(/\+/g,' + ').trim()+'</b>',hint:'Multiply every term inside by '+neg(a)+' — watch the signs.'}};
G.factorLinear=function(t){var g=ri(2,9),a=ri(1,9),b=nz(-9,9);while(gcd(a,Math.abs(b))!==1)a=ri(1,9);
  var inner=(a===1?'':a)+'x'+(b<0?'-'+(-b):'+'+b);
  return {q:'Factor <b>'+(g*a)+'<i>x</i> '+(b<0?'− '+(-g*b):'+ '+(g*b))+'</b> completely.',type:'text',ans:[g+'('+inner+')',g+'('+(b<0?'-'+(-b):b)+'+'+(a===1?'':a)+'x)'],sol:'GCF = '+g+': <b>'+g+'('+inner.replace(/([+-])/g,' $1 ').replace('-','−')+')</b>',hint:'Find the greatest common factor of both terms.'}};
G.combineLike=function(t){var a=nz(-9,9),b=nz(-9,9),c=nz(-9,9),d=nz(-9,9);while(a+c===0)c=nz(-9,9);var X=a+c,K=b+d;
  function f(k,v,first){if(k===0)return '';var s=k<0?'-':(first?'':'+');var m=Math.abs(k);return s+(v?(m===1?'':m)+v:m)}
  var ans=(f(X,'x',1)+f(K,'',0))||'0';var alt=K?f(K,'',1)+f(X,'x',0):ans;
  function show(k,v,first){var s=k<0?' − ':(first?'':' + ');var m=Math.abs(k);return (first&&k<0?'−':s)+(v?(m===1?'':m)+'<i>'+v+'</i>':m)}
  return {q:'Simplify <b>'+show(a,'x',1)+show(b,'',0)+show(c,'x',0)+show(d,'',0)+'</b>.',type:'text',ans:[ans,alt],sol:'x-terms: '+neg(a)+' + '+sgn(c)+' = '+neg(X)+'; numbers: '+neg(b)+' + '+sgn(d)+' = '+neg(K)+'. → <b>'+ans.replace(/-/g,'−')+'</b>',hint:'Group the x-terms and the number terms.'}};
G.twoStep=function(t){var x=sz(t,[1,12],[-10,15],[-20,20]),a=nz(t===1?2:-9,9),b=nz(-20,20);if(a===1||a===-1)a=3;var c=a*x+b;
  if(t===3&&Math.random()<.4){var d=pick([2,3,4,5]);var xx=ri(-5,10)*d;var cc=xx/d+b;return num('Solve: <b><span class="fr"><sup><i>x</i></sup><span class="fs">/</span><sub>'+d+'</sub></span> '+(b<0?'− '+(-b):'+ '+b)+' = '+neg(cc)+'</b>',xx,'Subtract '+neg(b)+': x/'+d+' = '+neg(cc-b)+'. Multiply by '+d+': <b>x = '+neg(xx)+'</b>','Undo + or − first, then × or ÷.','',{pre:'<i>x</i> ='})}
  return num('Solve: <b>'+neg(a)+'<i>x</i> '+(b<0?'− '+(-b):'+ '+b)+' = '+neg(c)+'</b>',x,(b<0?'Add '+(-b):'Subtract '+b)+': '+neg(a)+'x = '+neg(c-b)+'. Divide by '+neg(a)+': <b>x = '+neg(x)+'</b>','Undo the + or − first, then the ×.','',{pre:'<i>x</i> ='})};
G.bracketEq=function(t){var p=nz(2,9),x=ri(-8,12),q=nz(-9,9);var rr=p*(x+q);
  return num('Solve: <b>'+p+'(<i>x</i> '+(q<0?'− '+(-q):'+ '+q)+') = '+neg(rr)+'</b>',x,'Divide both sides by '+p+': x '+(q<0?'− '+(-q):'+ '+q)+' = '+neg(rr/p)+'. Then <b>x = '+neg(x)+'</b>','Divide by '+p+' first, or expand the brackets.','',{pre:'<i>x</i> ='})};
G.ineqSolve=function(t){var a=nz(-6,6),x=nz(-8,10),b=nz(-12,12);if(Math.abs(a)===1)a=a*2;var c=a*x+b;var sym=pick(['>','<','≥','≤']);
  var flip={'>':'<','<':'>','≥':'≤','≤':'≥'};var res=a<0?flip[sym]:sym;
  var right='x '+res+' '+neg(x),wrongs=['x '+flip[res]+' '+neg(x),'x '+res+' '+neg(-x),'x '+flip[res]+' '+neg(-x)];
  return U.mcq('Solve: <b>'+neg(a)+'<i>x</i> '+(b<0?'− '+(-b):'+ '+b)+' '+sym+' '+neg(c)+'</b>',right,wrongs,'Subtract '+neg(b)+' then divide by '+neg(a)+(a<0?' — dividing by a negative <b>flips</b> the inequality':'')+': <b>'+right+'</b>','Solve like an equation — but if you multiply or divide by a negative, flip the sign.')};
G.wordEq=function(t){var p=ri(3,12),n=ri(3,15),f=ri(5,30);var tot=p*n+f;var c=pick([['A gym charges a $'+f+' joining fee plus $'+p+' per visit. You paid $'+tot+' in total. How many visits?','visits'],['A taxi costs $'+f+' plus $'+p+' per km. A ride cost $'+tot+'. How many km?','km'],['You have $'+f+' and save $'+p+' each week. After how many weeks will you have $'+tot+'?','weeks']]);
  return num(c[0],n,'Equation: '+p+'x + '+f+' = '+tot+'. '+p+'x = '+(tot-f)+', so <b>x = '+n+'</b>','Write an equation: rate × x + fixed amount = total.',c[1])};
/* angles & geometry */
G.angleFind=function(t){var k=pick(['comp','supp','vert','point','tri']);var a=ri(15,75);
  if(k==='comp')return num('Two angles are <b>complementary</b>. One is <b>'+a+'°</b>. Find the other.',90-a,'Complementary angles add to 90°: 90 − '+a+' = <b>'+(90-a)+'°</b>','Complementary → 90°.','°');
  if(k==='supp'){a=ri(20,160);return num('Two angles are <b>supplementary</b>. One is <b>'+a+'°</b>. Find the other.',180-a,'Supplementary angles add to 180°: 180 − '+a+' = <b>'+(180-a)+'°</b>','Supplementary → 180° (a straight line).','°')}
  if(k==='vert'){a=ri(20,160);return num('Two lines cross. One angle is <b>'+a+'°</b>. What is the <b>vertical</b> (opposite) angle?',a,'Vertical angles are equal: <b>'+a+'°</b>','Opposite angles at a crossing are equal.','°')}
  if(k==='point'){var b=ri(40,150),c=ri(40,150);if(b+c>320)c=100;return num('Three angles meet at a point: <b>'+b+'°</b>, <b>'+c+'°</b> and <b>x</b>. Find x.',360-b-c,'Angles around a point add to 360°: 360 − '+b+' − '+c+' = <b>'+(360-b-c)+'°</b>','Around a point → 360°.','°')}
  var b2=ri(30,100),c2=ri(20,180-b2-10);return num('A triangle has angles <b>'+b2+'°</b> and <b>'+c2+'°</b>. Find the third angle.',180-b2-c2,'180 − '+b2+' − '+c2+' = <b>'+(180-b2-c2)+'°</b>','Angles in a triangle add to 180°.','°')};
G.angleEquation=function(t){var x=ri(5,30),a=ri(2,4),b=ri(0,30);var tot=pick([90,180]);var other=tot-(a*x+b);if(other<=5)return G.angleFind(t);
  return num('Two angles are '+(tot===90?'complementary':'supplementary')+'. One is <b>'+other+'°</b>, the other is <b>('+a+'x + '+b+')°</b>. Find x.',x,a+'x + '+b+' + '+other+' = '+tot+' → '+a+'x = '+(tot-other-b)+' → <b>x = '+x+'</b>','Write an equation: the two angles add to '+tot+'°.')};
G.triangleExists=function(t){var a=ri(2,12),b=ri(2,12);var ok=Math.random()<.5;var c=ok?ri(Math.abs(a-b)+1,a+b-1):a+b+ri(0,4);
  return U.mcq('Can sides of <b>'+a+' cm, '+b+' cm and '+c+' cm</b> make a triangle?',ok?'Yes':'No',[ok?'No':'Yes','Only a right triangle'],'Check: the two shorter sides must add to more than the longest. '+(ok?'They do → <b>Yes</b>':'They don\'t → <b>No</b>'),'Triangle inequality: any two sides must add to more than the third.')};
G.prismVolume=function(t){var k=t===1?0:ri(0,1);if(k===0){var l=ri(2,12),w=ri(2,10),h=ri(2,10);return num('Find the volume of a rectangular prism '+l+' cm × '+w+' cm × '+h+' cm.',l*w*h,'V = base area × height = '+(l*w)+' × '+h+' = <b>'+(l*w*h)+' cm³</b>','V = area of base × height.','cm³')}
  var b=ri(2,10)*2,h=ri(2,10),L=ri(3,15);return num('A triangular prism has a triangle base with base <b>'+b+' cm</b> and height <b>'+h+' cm</b>. The prism is <b>'+L+' cm</b> long. Find its volume.',b*h/2*L,'Base area = ½ × '+b+' × '+h+' = '+(b*h/2)+'. V = '+(b*h/2)+' × '+L+' = <b>'+(b*h/2*L)+' cm³</b>','V = area of the triangle × length.','cm³')};
G.prismSA=function(t){var a=3*ri(1,3),b=4*(a/3),c=5*(a/3),L=ri(3,12);var S=a*b+(a+b+c)*L;
  if(t===1)return G.saRectPrism(t);
  return num('A triangular prism has a right-triangle base with sides <b>'+a+', '+b+' and '+c+' cm</b> (legs '+a+' and '+b+'). The prism is <b>'+L+' cm</b> long. Find its surface area.',S,'Two triangles: 2 × ½ × '+a+' × '+b+' = '+(a*b)+'. Three rectangles: ('+a+' + '+b+' + '+c+') × '+L+' = '+((a+b+c)*L)+'. Total <b>'+S+' cm²</b>','Net = 2 triangles + 3 rectangles.','cm²')};
G.crossSection=function(t){var c=pick([['a cube sliced parallel to a face','a square',['a triangle','a circle','a pentagon']],['a cylinder sliced parallel to its base','a circle',['a rectangle','a triangle','a square']],['a cylinder sliced vertically through its centre','a rectangle',['a circle','a triangle','an oval']],['a square pyramid sliced parallel to its base','a square',['a triangle','a circle','a rectangle with a point']],['a square pyramid sliced vertically through its top','a triangle',['a square','a circle','a pentagon']],['a cone sliced parallel to its base','a circle',['a triangle','a square','a rectangle']]]);
  return U.mcq('What shape is the cross-section of <b>'+c[0]+'</b>?',c[1],c[2],'The cross-section is <b>'+c[1]+'</b>.','Imagine cutting it with a knife and looking at the flat face.')};
/* probability & sampling */
G.probSimple=function(t){var red=ri(1,9),blue=ri(1,9),green=ri(0,6);var tot=red+blue+green;var c=pick([['red',red],['blue',blue],['not red',blue+green]]);if(c[1]===0)c=['red',red];
  return frac('A bag has <b>'+red+' red</b>, <b>'+blue+' blue</b>'+(green?' and <b>'+green+' green</b>':'')+' marbles. You pick one at random. What is P('+c[0]+')?',c[1],tot,'P = favourable ÷ total = '+c[1]+'/'+tot+' = <b>'+frt(c[1],tot)+'</b>','Probability = number of ways it can happen ÷ total outcomes.')};
G.probWords=function(t){var p=pick([[0,'impossible'],[0.1,'unlikely'],[0.5,'equally likely'],[0.85,'likely'],[1,'certain']]);
  return U.mcq('An event has probability <b>'+p[0]+'</b>. How would you describe it?',p[1],['impossible','unlikely','equally likely','likely','certain'].filter(function(x){return x!==p[1]}).sort(function(){return Math.random()-.5}),'Probability runs from 0 (impossible) to 1 (certain). '+p[0]+' is <b>'+p[1]+'</b>.','0 = impossible, ½ = equally likely, 1 = certain.')};
G.expectedCount=function(t){var s=pick([2,4,5,6,10]),n=s*pick([5,6,10,12,20]),k=ri(1,s-1);
  return num('A spinner has <b>'+s+'</b> equal sections, and <b>'+k+'</b> '+(k===1?'is':'are')+' yellow. If you spin it <b>'+n+'</b> times, about how many times would you expect yellow?',n*k/s,'P(yellow) = '+k+'/'+s+'. Expected = '+k+'/'+s+' × '+n+' = <b>'+fmt(n*k/s)+'</b>','Expected count = probability × number of trials.')};
G.relFreq=function(t){var n=pick([20,25,40,50,80,100]),k=ri(1,n-1);return frac('A coin landed heads <b>'+k+'</b> times in <b>'+n+'</b> flips. What is the experimental probability of heads?',k,n,'Relative frequency = '+k+' ÷ '+n+' = <b>'+frt(k,n)+'</b>','Experimental probability = times it happened ÷ total trials.')};
G.compoundProb=function(t){var k=pick(['coindie','twocoins','twodice']);
  if(k==='coindie'){var face=ri(1,6);return frac('You flip a coin and roll a dice. What is P(heads and '+face+')?',1,12,'Outcomes: 2 × 6 = 12, one is (H, '+face+'). P = <b>1/12</b>','Multiply the number of outcomes, or use a table.')}
  if(k==='twocoins')return frac('You flip two coins. What is P(both heads)?',1,4,'Outcomes: HH, HT, TH, TT. P(HH) = <b>1/4</b>','List the sample space.');
  var s=ri(2,12);var ways=6-Math.abs(7-s);return frac('You roll two dice and add them. What is P(sum = '+s+')?',ways,36,'There are 36 outcomes; '+ways+' give a sum of '+s+'. P = <b>'+frt(ways,36)+'</b>','Make a 6 × 6 table of sums.')};
G.sampleSpace=function(t){var a=ri(2,5),b=ri(2,6),c=t===3?ri(2,4):1;var ctx=pick([['shirts','pairs of trousers','hats'],['starters','mains','desserts'],['bread types','fillings','sauces']]);
  return num('You can choose from <b>'+a+' '+ctx[0]+'</b> and <b>'+b+' '+ctx[1]+'</b>'+(c>1?' and <b>'+c+' '+ctx[2]+'</b>':'')+'. How many different combinations can you choose (one of each)?',a*b*c,a+' × '+b+(c>1?' × '+c:'')+' = <b>'+(a*b*c)+'</b>','Multiply the number of choices at each stage (or draw a tree).')};
G.sampleInfer=function(t){var n=pick([20,25,40,50]),k=ri(2,n-2),N=pick([200,300,500,600,800,1000]);
  return num('In a random sample of <b>'+n+'</b> students, <b>'+k+'</b> walk to school. About how many of the <b>'+N+'</b> students in the school walk?',r(k/n*N,1),k+'/'+n+' × '+N+' = <b>'+fmt(r(k/n*N,1))+'</b>','Use the sample proportion to estimate the population.','',{tol:.6})};
G.sampleBias=function(t){var c=pick([['the favourite sport of students at a school','Ask 40 students chosen at random from the school list',['Ask 40 students at basketball practice','Ask your 10 best friends','Ask the first 5 people you meet']],['how many hours teens in a city sleep','Survey a random sample of teens from across the city',['Survey teens at one late-night café','Ask only your classmates','Survey adults at a gym']]]);
  return U.mcq('Which sample is best for finding '+c[0]+'?',c[1],c[2],'A <b>random</b>, large enough sample from the whole population is <b>representative</b>.','Look for random and representative.')};
G.compareMeans=function(t){var m1=ri(10,30),m2=m1+ri(2,12),mad=ri(1,5);var ratio=(m2-m1)/mad;
  return num('Class A\'s mean score is <b>'+m1+'</b> and class B\'s is <b>'+m2+'</b>. Both have a MAD of <b>'+mad+'</b>. The difference in means is how many MADs? (round to 2 decimal places if needed)',r(ratio,2),'('+m2+' − '+m1+') ÷ '+mad+' = <b>'+fmt(r(ratio,2))+'</b>. '+(ratio>=2?'That\'s a big difference — little overlap.':'The groups overlap a lot.'),'Difference of means ÷ MAD.','',{tol:.01})};
})();

/* ===================== GRADE 8 ===================== */
(function(){
'use strict';
var U=window.MZU,ri=U.ri,pick=U.pick,fr=U.fr,frt=U.frt,gcd=U.gcd,fmt=U.fmt,r=U.r,neg=U.neg;var G=window.MZG;
function sz(t,a,b,c){return t===1?ri(a[0],a[1]):t===2?ri(b[0],b[1]):ri(c[0],c[1])}
function num(q,ans,sol,hint,unit,extra){var o={q:q,type:'num',ans:ans,sol:sol,hint:hint,unit:unit};for(var k in extra)o[k]=extra[k];return o}
function frac(q,n,d,sol,hint){var g=gcd(n,d);return {q:q,type:'frac',ans:[n/g,d/g],sol:sol,hint:hint,show:frt(n,d)}}
function nz(a,b){var x=0;while(!x)x=ri(a,b);return x}
function P(x,y){return '('+neg(x)+', '+neg(y)+')'}
function pair(q,a,sol,hint){return {q:q,type:'pair',ans:a,sol:sol,hint:hint}}
/* transformations */
G.translatePoint=function(t){var x=ri(-8,8),y=ri(-8,8),dx=nz(-6,6),dy=nz(-6,6);
  return pair('Translate '+P(x,y)+' <b>'+Math.abs(dx)+' '+(dx>0?'right':'left')+'</b> and <b>'+Math.abs(dy)+' '+(dy>0?'up':'down')+'</b>. Write the image as (x, y).',[x+dx,y+dy],'(x '+(dx<0?'−':'+')+' '+Math.abs(dx)+', y '+(dy<0?'−':'+')+' '+Math.abs(dy)+') → <b>'+P(x+dx,y+dy)+'</b>','Right/left changes x; up/down changes y.')};
G.rotatePoint=function(t){var x=nz(-8,8),y=nz(-8,8);var k=pick(['90cw','90ccw','180']);var a=k==='180'?[-x,-y]:k==='90cw'?[y,-x]:[-y,x];
  var rule=k==='180'?'(x, y) → (−x, −y)':k==='90cw'?'(x, y) → (y, −x)':'(x, y) → (−y, x)';
  return pair('Rotate '+P(x,y)+' <b>'+(k==='180'?'180°':'90° '+(k==='90cw'?'clockwise':'anticlockwise'))+'</b> about the origin. Write the image.',a,'Rule: '+rule+' → <b>'+P(a[0],a[1])+'</b>','Sketch it, or use the rotation rule.')};
G.reflectRule=function(t){var x=nz(-8,8),y=nz(-8,8);var k=pick(['x','y','y=x']);var a=k==='x'?[x,-y]:k==='y'?[-x,y]:[y,x];
  return pair('Reflect '+P(x,y)+' in the <b>'+(k==='y=x'?'line y = x':k+'-axis')+'</b>. Write the image.',a,(k==='y=x'?'Swap the coordinates':k==='x'?'Change the sign of y':'Change the sign of x')+': <b>'+P(a[0],a[1])+'</b>','Rule: x-axis (x, −y), y-axis (−x, y), y = x (y, x).')};
G.dilatePoint=function(t){var k=pick(t===1?[2,3]:[2,3,0.5,1.5,4]);var x=ri(-6,6)*2,y=ri(-6,6)*2;
  return pair('Dilate '+P(x,y)+' by a scale factor of <b>'+fmt(k)+'</b> centred at the origin.',[x*k,y*k],'Multiply both coordinates by '+fmt(k)+': <b>'+P(x*k,y*k)+'</b>','(x, y) → (kx, ky).')};
G.angleTriExt=function(t){var a=ri(25,80),b=ri(25,80);var k=ri(0,1);
  if(k)return num('In a triangle, two interior angles are <b>'+a+'°</b> and <b>'+b+'°</b>. Find the exterior angle at the third vertex.',a+b,'An exterior angle equals the sum of the two opposite interior angles: '+a+' + '+b+' = <b>'+(a+b)+'°</b>','Exterior angle = sum of the two remote interior angles.','°');
  return num('A triangle has angles <b>'+a+'°</b>, <b>'+b+'°</b> and <b>x</b>. Find x.',180-a-b,'180 − '+a+' − '+b+' = <b>'+(180-a-b)+'°</b>','Interior angles add to 180°.','°')};
G.parallelAngles=function(t){var a=ri(35,145);var k=pick([['alternate interior','equal'],['corresponding','equal'],['co-interior (same-side interior)','add to 180°']]);var ans=k[1]==='equal'?a:180-a;
  return num('A transversal crosses two parallel lines. One angle is <b>'+a+'°</b>. What is its <b>'+k[0]+'</b> angle?',ans,k[0][0].toUpperCase()+k[0].slice(1)+' angles '+k[1]+' → <b>'+ans+'°</b>','Corresponding and alternate angles are equal; co-interior angles add to 180°.','°')};
G.congruentMC=function(t){var c=pick([['a rotation',0],['a reflection',0],['a translation',0],['a dilation with scale factor 2',1],['a dilation with scale factor ½',1]]);var opts=['Yes — it keeps the same size and shape','No — it changes the size','No — the angles change','Only if it is also reflected'];
  return U.mcq('A shape is moved by <b>'+c[0]+'</b>. Is the image congruent to the original?',opts[c[1]],opts.filter(function(_,i){return i!==c[1]}),c[1]?'Dilations change size, so the image is <b>not congruent</b> (it is similar).':'Rigid transformations keep lengths and angles, so the image is <b>congruent</b>.','Rigid transformations keep lengths and angles.')};
/* similarity & slope */
G.similarMissing=function(t){var k=pick([2,3,1.5,2.5,4]);var a=ri(2,10)*2,b=ri(2,10)*2;
  return num('Two triangles are similar. The small one has sides <b>'+a+'</b> and <b>'+b+'</b>. The matching side to '+a+' on the large one is <b>'+fmt(a*k)+'</b>. Find the side matching '+b+'.',r(b*k,3),'Scale factor = '+fmt(a*k)+' ÷ '+a+' = '+fmt(k)+'. '+b+' × '+fmt(k)+' = <b>'+fmt(r(b*k,3))+'</b>','Find the scale factor between matching sides.')};
G.slope2pts=function(t){var x1=ri(-6,6),y1=ri(-6,6),dx=nz(-5,5),m=t===1?nz(-4,4):pick([0.5,-0.5,1.5,-2,3,0.25,-1.5,2,-3]);var dy=m*dx;if(!Number.isInteger(dy)){dx=dx*2;dy=m*dx}if(!Number.isInteger(dy)){dx=4;dy=m*4}
  return num('Find the slope of the line through '+P(x1,y1)+' and '+P(x1+dx,y1+dy)+'.',m,'m = (y₂ − y₁) ÷ (x₂ − x₁) = '+neg(dy)+' ÷ '+neg(dx)+' = <b>'+fmt(m)+'</b>','Slope = rise ÷ run.')};
/* linear relationships */
G.slopeTable=function(t){var m=nz(-5,6),b=ri(-8,8),x0=ri(-3,2),st=pick([1,2]);var xs=[0,1,2,3].map(function(i){return x0+i*st});
  var k=ri(0,1);var tbl='<table class="rt"><tr><th>x</th>'+xs.map(function(x){return '<td>'+neg(x)+'</td>'}).join('')+'</tr><tr><th>y</th>'+xs.map(function(x){return '<td>'+neg(m*x+b)+'</td>'}).join('')+'</tr></table>';
  if(k)return num('This table shows a linear function. What is the <b>rate of change</b> (slope)?'+tbl,m,'Change in y ÷ change in x = '+neg(m*st)+' ÷ '+st+' = <b>'+neg(m)+'</b>','How much does y change when x goes up by 1?');
  return num('This table shows a linear function. What is the <b>y-intercept</b> (value of y when x = 0)?'+tbl,b,'Slope = '+neg(m)+'. Work back to x = 0: <b>b = '+neg(b)+'</b>','Find the slope, then work backwards to x = 0.')};
G.lineFrom2=function(t){var m=nz(-4,4),b=ri(-9,9),x1=ri(-4,4),x2=x1+nz(1,4);var y1=m*x1+b,y2=m*x2+b;var ask=ri(0,1);
  return num('A line passes through '+P(x1,y1)+' and '+P(x2,y2)+'. In <b>y = mx + b</b>, what is <b>'+(ask?'m':'b')+'</b>?',ask?m:b,'m = '+neg(y2-y1)+' ÷ '+neg(x2-x1)+' = '+neg(m)+'. Then b = '+neg(y1)+' − '+neg(m)+' × '+sgn(x1)+' = '+neg(b)+'. <b>'+(ask?'m = '+neg(m):'b = '+neg(b))+'</b>','Find m first, then substitute a point to find b.')
  function sgn(x){return x<0?'('+neg(x)+')':''+x}};
G.evalLinear=function(t){var m=nz(-6,6),b=ri(-10,10),x=ri(-6,8);return num('For <b>y = '+(m===1?'':m===-1?'−':neg(m))+'x '+(b<0?'− '+(-b):'+ '+b)+'</b>, find y when <b>x = '+neg(x)+'</b>.',m*x+b,'y = '+neg(m)+' × '+(x<0?'('+neg(x)+')':x)+' '+(b<0?'− '+(-b):'+ '+b)+' = <b>'+neg(m*x+b)+'</b>','Substitute and follow the order of operations.')};
G.linearContext=function(t){var m=ri(2,15),b=ri(5,60);var c=pick([['A plumber charges a call-out fee plus an hourly rate. The cost is C = '+m+'h + '+b+'.','the call-out fee',b,'the hourly rate',m],['A candle\'s height in cm is h = '+b+' − '+m+'t after t hours... (decreasing).','the starting height',b,'the number of cm it shrinks each hour',m]]);
  var k=ri(0,1);return num(c[0].replace('... (decreasing)','')+' What is <b>'+(k?c[3]:c[1])+'</b>?',k?c[4]:c[2],'In y = mx + b, m is the rate of change and b is the starting value. <b>'+(k?c[4]:c[2])+'</b>','Slope = rate; y-intercept = starting value.')};
/* equations & systems */
G.multiStep=function(t){var x=ri(-9,12),a=nz(-9,9),c=nz(-9,9);while(a===c)c=nz(-9,9);var b=ri(-15,15);var d=(a-c)*x+b;
  return num('Solve: <b>'+neg(a)+'<i>x</i> '+(b<0?'− '+(-b):'+ '+b)+' = '+neg(c)+'<i>x</i> '+(d<0?'− '+(-d):'+ '+d)+'</b>',x,'Move x-terms to one side: '+neg(a-c)+'x = '+neg(d-b)+'. <b>x = '+neg(x)+'</b>','Collect x-terms on one side and numbers on the other.','',{pre:'<i>x</i> ='})};
G.solutionCount=function(t){var a=nz(2,7),b=ri(1,9);var k=pick([0,1,2]);var lhs=a+'(x + '+b+')';var rhs;
  if(k===0)rhs=a+'x + '+(a*b);else if(k===1)rhs=a+'x + '+(a*b+ri(1,5));else rhs=(a+1)+'x + '+b;
  var right=['Infinitely many solutions','No solution','Exactly one solution'][k];
  return U.mcq('How many solutions does <b>'+lhs+' = '+rhs+'</b> have?',right,['Infinitely many solutions','No solution','Exactly one solution'],(k===0?'Both sides are identical → <b>infinitely many</b>.':k===1?'Same x-coefficient, different constants → <b>no solution</b>.':'Different x-coefficients → <b>one solution</b>.'),'Expand, then compare the x-coefficients and the constants.')};
G.systemSolve=function(t){var x=ri(-6,8),y=ri(-6,8);var a=nz(1,4),b=nz(-3,3),c=nz(-3,4),d=nz(1,4);while(a*d-b*c===0)d++;var e=a*x+b*y,f=c*x+d*y;var ask=ri(0,1);
  function L(p,q,s){return (p===1?'':p===-1?'−':neg(p))+'x '+(q<0?'− ':'+ ')+(Math.abs(q)===1?'':Math.abs(q))+'y = '+neg(s)}
  return num('Solve the system:<br><b>'+L(a,b,e)+'</b><br><b>'+L(c,d,f)+'</b><br>What is <b>'+(ask?'y':'x')+'</b>?',ask?y:x,'Use elimination or substitution. The solution is <b>('+neg(x)+', '+neg(y)+')</b>','Eliminate one variable by adding or subtracting multiples of the equations.','',{pre:'<i>'+(ask?'y':'x')+'</i> ='})};
G.systemWord=function(t){var a=ri(3,12),c=ri(2,9),A=ri(2,10),C=ri(2,10);var tot=A+C,cost=A*a+C*c;
  return num('Adult tickets cost <b>$'+a+'</b> and child tickets cost <b>$'+c+'</b>. A group bought <b>'+tot+'</b> tickets for <b>$'+cost+'</b>. How many <b>adult</b> tickets?',A,'x + y = '+tot+' and '+a+'x + '+c+'y = '+cost+'. Substitute y = '+tot+' − x: '+a+'x + '+c+'('+tot+' − x) = '+cost+' → <b>x = '+A+'</b>','Write two equations: one for the number of tickets, one for the cost.','adult tickets')};
/* functions */
G.isFunction=function(t){var good=Math.random()<.5;var xs=[1,2,3,4];var ys=xs.map(function(){return ri(-5,9)});var pairs=xs.map(function(x,i){return '('+x+', '+neg(ys[i])+')'});
  if(!good){pairs.push('(2, '+neg(ys[1]+ri(1,4))+')');}
  return U.mcq('Is this set of ordered pairs a function?<br><b>{'+U.shuffle(pairs).join(', ')+'}</b>',good?'Yes — each input has exactly one output':'No — an input has two outputs',[good?'No — an input has two outputs':'Yes — each input has exactly one output','Only if the outputs are all different'],good?'Every x appears once → <b>function</b>.':'x = 2 appears with two different outputs → <b>not a function</b>.','Look for repeated x-values with different y-values.')};
G.functionCompare=function(t){var m1=nz(-5,6),m2=nz(-5,6);while(Math.abs(m1)===Math.abs(m2))m2=nz(-5,6);var b2=ri(-5,5);var x0=ri(-2,2);
  var tbl='<table class="rt"><tr><th>x</th>'+[0,1,2,3].map(function(i){return '<td>'+neg(x0+i)+'</td>'}).join('')+'</tr><tr><th>y</th>'+[0,1,2,3].map(function(i){return '<td>'+neg(m2*(x0+i)+b2)+'</td>'}).join('')+'</tr></table>';
  var A=Math.abs(m1)>Math.abs(m2);return U.mcq('Function A is <b>y = '+(m1===1?'':m1===-1?'−':neg(m1))+'x + 3</b>. Function B is shown in the table.'+tbl+'Which has the greater rate of change (steeper)?',A?'Function A':'Function B',[A?'Function B':'Function A','They are the same'],'A has slope '+neg(m1)+', B has slope '+neg(m2)+'. Compare the sizes: <b>'+(A?'A':'B')+'</b> is steeper.','Find each slope; compare absolute values for steepness.')};
G.graphStory=function(t){var c=pick([['You walk to a friend\'s house, stay for an hour, then walk home.','increasing, then flat, then decreasing back to 0 (distance from home–time)'],['A plant grows quickly at first, then more and more slowly.','increasing but getting less steep (height–time)'],['A cup of hot tea cools down in a room.','decreasing quickly at first, then levelling off (temperature–time)'],['A tank drains at a steady rate.','a straight line going down (water level–time)'],['A car speeds up, drives at a steady speed, then stops.','increasing, then flat, then decreasing (speed–time)'],['You fill a bath, turn off the tap, then pull the plug.','increasing, then constant, then decreasing (water level–time)'],['A ball is thrown up and falls back down.','increasing then decreasing, curved (height–time)']]);
  return U.mcq('Which description matches the graph of this story? <b>'+c[0]+'</b>',c[1],['a straight line going up the whole time','decreasing, then increasing','constant the whole time'],'<b>'+c[1]+'</b>','Break the story into parts and think about how y changes in each.')};
/* volume */
G.cylVolume=function(t){var rr=sz(t,[1,6],[2,10],[3,15]),h=sz(t,[2,10],[3,20],[5,30]);var V=3.14*rr*rr*h;
  return num('Find the volume of a cylinder with radius <b>'+rr+' cm</b> and height <b>'+h+' cm</b>. Use π ≈ 3.14 (1 d.p.).',r(V,1),'V = πr²h = 3.14 × '+rr+'² × '+h+' = <b>'+fmt(r(V,1))+' cm³</b>','V = πr²h.','cm³',{tol:Math.max(.15,V*.003)})};
G.coneVolume=function(t){var rr=sz(t,[1,6],[2,10],[3,12]),h=sz(t,[3,12],[3,18],[5,24]);var V=3.14*rr*rr*h/3;
  return num('Find the volume of a cone with radius <b>'+rr+' cm</b> and height <b>'+h+' cm</b>. Use π ≈ 3.14 (1 d.p.).',r(V,1),'V = ⅓πr²h = ⅓ × 3.14 × '+rr+'² × '+h+' = <b>'+fmt(r(V,1))+' cm³</b>','A cone is ⅓ of a cylinder with the same base and height.','cm³',{tol:Math.max(.15,V*.003)})};
G.sphereVolume=function(t){var rr=sz(t,[1,6],[2,10],[3,15]);var V=4/3*3.14*rr*rr*rr;
  return num('Find the volume of a sphere with radius <b>'+rr+' cm</b>. Use π ≈ 3.14 (1 d.p.).',r(V,1),'V = 4/3 πr³ = 4/3 × 3.14 × '+rr+'³ = <b>'+fmt(r(V,1))+' cm³</b>','V = 4/3 πr³.','cm³',{tol:Math.max(.15,V*.003)})};
/* data */
G.scatterAssoc=function(t){var c=pick([['hours studied and test score','positive'],['outside temperature and hot chocolate sales','negative'],['shoe size and favourite colour','no association'],['age of a car and its value','negative'],['height and arm span','positive'],['hours of TV and hours of sleep','negative']]);
  return U.mcq('What kind of association would you expect between <b>'+c[0]+'</b>?',c[1],['positive','negative','no association'].filter(function(x){return x!==c[1]}).concat(['a perfect straight line']),'<b>'+c[1]+'</b>: '+(c[1]==='positive'?'as one goes up, the other tends to go up.':c[1]==='negative'?'as one goes up, the other tends to go down.':'no pattern.'),'Does one tend to rise or fall as the other rises?')};
G.lineFitPredict=function(t){var m=pick([1.5,2,2.5,3,4,5,0.5]),b=ri(5,40);var x=ri(5,20);
  return num('A line of best fit for plant height (cm) after x weeks is <b>y = '+fmt(m)+'x + '+b+'</b>. Predict the height at <b>'+x+' weeks</b>.',r(m*x+b,2),'y = '+fmt(m)+' × '+x+' + '+b+' = <b>'+fmt(r(m*x+b,2))+' cm</b>','Substitute x into the equation.','cm')};
G.twoWay=function(t){var a=ri(5,30),b=ri(5,30),c=ri(5,30),d=ri(5,30);var tbl='<table class="rt"><tr><th></th><th>Likes sport</th><th>Doesn\'t</th></tr><tr><th>Grade 7</th><td>'+a+'</td><td>'+b+'</td></tr><tr><th>Grade 8</th><td>'+c+'</td><td>'+d+'</td></tr></table>';
  var k=ri(0,1);if(k)return frac('Use the two-way table.'+tbl+'What fraction of <b>Grade 7</b> students like sport?',a,a+b,a+' ÷ ('+a+' + '+b+') = <b>'+frt(a,a+b)+'</b>','Use the Grade 7 row total.');
  return num('Use the two-way table.'+tbl+'How many students were surveyed altogether?',a+b+c+d,a+' + '+b+' + '+c+' + '+d+' = <b>'+(a+b+c+d)+'</b>','Add all four cells.')};
/* exponents & scientific notation */
G.expRules=function(t){var b=pick(['2','3','x','a','10']),m=ri(2,9),n=ri(2,9);var k=pick(['prod','quot','pow',t>1?'neg':'prod']);var ans,q,sol;
  if(k==='prod'){ans=m+n;q=b+'<sup>'+m+'</sup> × '+b+'<sup>'+n+'</sup>';sol='Add exponents: '+m+' + '+n}else if(k==='quot'){if(n>m){var x=m;m=n;n=x}ans=m-n;q=b+'<sup>'+m+'</sup> ÷ '+b+'<sup>'+n+'</sup>';sol='Subtract exponents: '+m+' − '+n}
  else if(k==='pow'){m=ri(2,5);n=ri(2,4);ans=m*n;q='('+b+'<sup>'+m+'</sup>)<sup>'+n+'</sup>';sol='Multiply exponents: '+m+' × '+n}else{var p=ri(2,6),s=ri(p+1,p+6);ans=p-s;q=b+'<sup>'+p+'</sup> ÷ '+b+'<sup>'+s+'</sup>';sol='Subtract: '+p+' − '+s}
  return num('Write <b>'+q+'</b> as a single power of '+b+'. What is the exponent?',ans,sol+' = <b>'+neg(ans)+'</b>','Product: add. Quotient: subtract. Power of a power: multiply.','',{pre:b+'<sup>?</sup>, ? ='})};
G.zeroNeg=function(t){var b=pick([2,3,4,5,10]),e=ri(1,3);if(b===10)e=ri(1,3);var k=ri(0,2);
  if(k===0)return num('Evaluate <b>'+b+'<sup>0</sup></b>.',1,'Any non-zero number to the power 0 is <b>1</b>.','Think: '+b+'³ ÷ '+b+'³ = '+b+'<sup>0</sup>.');
  return frac('Evaluate <b>'+b+'<sup>−'+e+'</sup></b> as a fraction.',1,Math.pow(b,e),b+'<sup>−'+e+'</sup> = 1 ÷ '+b+'<sup>'+e+'</sup> = <b>1/'+Math.pow(b,e)+'</b>','A negative exponent means “one over”.')};
G.sciToStd=function(t){var a=r(ri(11,99)/10,1),e=t===1?ri(2,6):pick([-4,-3,-2,3,5,7,-5]);var v=Number(a+'e'+e);
  return num('Write <b>'+a+' × 10<sup>'+e+'</sup></b> in standard form (as an ordinary number).',v,'Move the decimal point '+Math.abs(e)+' places '+(e>0?'right':'left')+': <b>'+v.toLocaleString('en-US',{maximumFractionDigits:10})+'</b>','Positive exponent → big number. Negative → small number.','',{tol:Math.abs(v)*1e-9,show:v.toLocaleString('en-US',{maximumFractionDigits:10})})};
G.stdToSci=function(t){var a=r(ri(11,99)/10,1),e=pick(t===1?[3,4,5,6]:[-3,-4,4,6,8,-5,7]);var v=Number(a+'e'+e);var s=v.toLocaleString('en-US',{maximumFractionDigits:10});
  return {q:'Write <b>'+s+'</b> in scientific notation. Type it like <b>3.2 × 10^5</b> or <b>3.2e5</b>.',type:'sci',ans:[a,e],show:a+' × 10^'+e,sol:'<b>'+a+' × 10<sup>'+e+'</sup></b> — the first number must be between 1 and 10.',hint:'Put the decimal after the first non-zero digit, then count the places moved.'}};
G.sciMultiply=function(t){var a=ri(2,9),b=ri(2,9),m=ri(2,8),n=ri(-4,8);var p=a*b,e=m+n;var A=p>=10?p/10:p,E=p>=10?e+1:e;var op=ri(0,1);
  if(op)return num('Calculate <b>('+p+' × 10<sup>'+(m+n)+'</sup>) ÷ ('+a+' × 10<sup>'+m+'</sup>)</b>. Give the exponent of 10 in your answer (the answer is '+b+' × 10<sup>?</sup>).',n,'Divide: '+p+' ÷ '+a+' = '+b+'; subtract exponents: '+(m+n)+' − '+m+' = <b>'+n+'</b>','Divide the numbers, subtract the exponents.');
  return num('Calculate <b>('+a+' × 10<sup>'+m+'</sup>) × ('+b+' × 10<sup>'+n+'</sup>)</b> in scientific notation. What is the exponent of 10?',E,a+' × '+b+' = '+p+', exponents '+m+' + '+n+' = '+e+(p>=10?'. '+p+' = '+fmt(A)+' × 10, so add 1':'')+' → <b>'+fmt(A)+' × 10<sup>'+E+'</sup></b>','Multiply the numbers, add the exponents, then adjust so the first number is between 1 and 10.')};
/* roots, irrationals, Pythagoras */
G.sqrtPerfect=function(t){var n=sz(t,[1,12],[4,20],[11,30]);var k=t>1&&Math.random()<.3;
  if(k){var c=ri(1,10);return num('Evaluate <b>∛'+(c*c*c)+'</b>.',c,c+' × '+c+' × '+c+' = '+(c*c*c)+', so <b>∛'+(c*c*c)+' = '+c+'</b>','Which number cubed gives this?')}
  return num('Evaluate <b>√'+(n*n)+'</b>.',n,n+' × '+n+' = '+(n*n)+', so <b>√'+(n*n)+' = '+n+'</b>','Which number times itself gives this?')};
G.estimateSqrt=function(t){var n=ri(3,150);var s=Math.sqrt(n);if(Number.isInteger(s))n++;s=Math.sqrt(n);var lo=Math.floor(s);
  return U.mcq('Between which two whole numbers is <b>√'+n+'</b>?',lo+' and '+(lo+1),[(lo-1)+' and '+lo,(lo+1)+' and '+(lo+2),Math.floor(n/2)+' and '+(Math.floor(n/2)+1)],lo+'² = '+(lo*lo)+' and '+(lo+1)+'² = '+((lo+1)*(lo+1))+', so √'+n+' is between <b>'+lo+' and '+(lo+1)+'</b>','Find the perfect squares either side.')};
G.isRational=function(t){var c=pick([['√49','rational'],['√50','irrational'],['0.25','rational'],['π','irrational'],['0.333… (repeating)','rational'],['−7/3','rational'],['√2','irrational'],['1.4142135… (never repeats)','irrational'],['√0.36','rational']]);
  return U.mcq('Is <b>'+c[0]+'</b> rational or irrational?',c[1],[c[1]==='rational'?'irrational':'rational'],c[0]+' is <b>'+c[1]+'</b>. '+(c[1]==='rational'?'It can be written as a fraction.':'Its decimal never ends or repeats.'),'Rational = can be written as a fraction of integers.')};
G.repeatingToFrac=function(t){var d=ri(1,8);var k=t===1?0:ri(0,1);
  if(k===0)return frac('Write <b>0.'+d+d+d+'…</b> (0.<span style="text-decoration:overline">'+d+'</span>) as a fraction.',d,9,'Let x = 0.'+d+d+'…, 10x = '+d+'.'+d+d+'…, so 9x = '+d+' and <b>x = '+frt(d,9)+'</b>','Multiply by 10 and subtract to remove the repeating part.');
  var dd=ri(10,98);if(dd%11===0)dd++;return frac('Write <b>0.'+dd+dd+'…</b> (0.<span style="text-decoration:overline">'+dd+'</span>) as a fraction.',dd,99,'Two repeating digits: 100x − x = '+dd+', so <b>x = '+frt(dd,99)+'</b>','Multiply by 100 when two digits repeat.')};
var TRIPLES=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[20,21,29],[9,40,41]];
G.pythHyp=function(t){var tr=pick(TRIPLES),k=t===1?1:ri(1,3);var a=tr[0]*k,b=tr[1]*k,c=tr[2]*k;
  if(t===3&&Math.random()<.5){a=ri(2,12);b=ri(2,12);var h=Math.sqrt(a*a+b*b);return num('A right triangle has legs <b>'+a+'</b> and <b>'+b+'</b>. Find the hypotenuse to 1 decimal place.',r(h,1),'c² = '+a+'² + '+b+'² = '+(a*a+b*b)+', c = √'+(a*a+b*b)+' ≈ <b>'+fmt(r(h,1))+'</b>','a² + b² = c².','',{tol:.051})}
  return num('A right triangle has legs <b>'+a+' cm</b> and <b>'+b+' cm</b>. Find the hypotenuse.',c,'c² = '+(a*a)+' + '+(b*b)+' = '+(c*c)+', c = <b>'+c+' cm</b>','a² + b² = c².','cm')};
G.pythLeg=function(t){var tr=pick(TRIPLES),k=ri(1,3);var a=tr[0]*k,b=tr[1]*k,c=tr[2]*k;
  return num('A right triangle has hypotenuse <b>'+c+' m</b> and one leg <b>'+b+' m</b>. Find the other leg.',a,'a² = '+c+'² − '+b+'² = '+(c*c)+' − '+(b*b)+' = '+(a*a)+', a = <b>'+a+' m</b>','Subtract when finding a shorter side: a² = c² − b².','m')};
G.pythDistance=function(t){var tr=pick(TRIPLES.slice(0,4)),k=1;var x1=ri(-6,6),y1=ri(-6,6);var sx=pick([1,-1]),sy=pick([1,-1]);
  return num('Find the distance between '+P(x1,y1)+' and '+P(x1+sx*tr[0],y1+sy*tr[1])+'.',tr[2],'Horizontal '+tr[0]+', vertical '+tr[1]+'. d = √('+tr[0]+'² + '+tr[1]+'²) = <b>'+tr[2]+'</b>','Draw a right triangle between the points and use Pythagoras.','units')};
G.isRightTri=function(t){var tr=pick(TRIPLES);var ok=Math.random()<.5;var c=ok?tr[2]:tr[2]+pick([-1,1,2]);
  return U.mcq('Is a triangle with sides <b>'+tr[0]+', '+tr[1]+' and '+c+'</b> a right triangle?',ok?'Yes':'No',[ok?'No':'Yes'],tr[0]+'² + '+tr[1]+'² = '+(tr[0]*tr[0]+tr[1]*tr[1])+' and '+c+'² = '+(c*c)+'. '+(ok?'Equal → <b>Yes</b> (converse of Pythagoras)':'Not equal → <b>No</b>'),'Check whether a² + b² = c² for the longest side c.')};
G.pyth3D=function(t){var l=ri(2,8),w=ri(2,8),h=ri(2,8);var d=Math.sqrt(l*l+w*w+h*h);
  return num('A box is '+l+' × '+w+' × '+h+' cm. Find the length of the longest diagonal (corner to opposite corner) to 1 d.p.',r(d,1),'d = √('+l+'² + '+w+'² + '+h+'²) = √'+(l*l+w*w+h*h)+' ≈ <b>'+fmt(r(d,1))+' cm</b>','Use Pythagoras twice: first the base diagonal, then up.','cm',{tol:.051})};
})();

/* ===================== SCIENCE CALCULATIONS ===================== */
(function(){
'use strict';
var U=window.MZU,ri=U.ri,pick=U.pick,fmt=U.fmt,r=U.r,gcd=U.gcd,frt=U.frt;var G=window.MZG;
function num(q,ans,sol,hint,unit,extra){var o={q:q,type:'num',ans:ans,sol:sol,hint:hint,unit:unit};for(var k in extra)o[k]=extra[k];return o}
G.densityCalc=function(t){var d=pick([0.5,0.8,1,1.2,2.7,7.9,11.3,19.3,2.5]),v=ri(2,40);var m=r(d*v,2);var k=t===1?0:ri(0,2);
  if(k===0)return num('A block has mass <b>'+fmt(m)+' g</b> and volume <b>'+v+' cm³</b>. What is its density?',d,'Density = mass ÷ volume = '+fmt(m)+' ÷ '+v+' = <b>'+fmt(d)+' g/cm³</b>','Density = mass ÷ volume.','g/cm³');
  if(k===1)return num('A substance has density <b>'+fmt(d)+' g/cm³</b>. What is the mass of <b>'+v+' cm³</b>?',m,'Mass = density × volume = '+fmt(d)+' × '+v+' = <b>'+fmt(m)+' g</b>','Rearrange: mass = density × volume.','g');
  return U.mcq('An object has density <b>'+fmt(d)+' g/cm³</b>. Water is 1.0 g/cm³. What happens when it is placed in water?',d<1?'It floats':d>1?'It sinks':'It stays suspended',['It floats','It sinks','It stays suspended'],d<1?'Less dense than water → <b>floats</b>.':d>1?'Denser than water → <b>sinks</b>.':'Same density → neither floats nor sinks.','Compare with 1.0 g/cm³.')};
G.massConserve=function(t){var a=ri(10,80),b=ri(5,60);var k=ri(0,1);
  if(k)return num('In a sealed flask, <b>'+a+' g</b> of vinegar reacts with <b>'+b+' g</b> of baking soda. What is the total mass after the reaction?',a+b,'Mass is conserved in a closed system: '+a+' + '+b+' = <b>'+(a+b)+' g</b>','Atoms are rearranged, not created or destroyed.','g');
  var g=ri(2,Math.min(a+b-1,20));return num('In an <b>open</b> beaker, '+a+' g of acid reacts with '+b+' g of chalk. Afterwards the beaker contents weigh '+(a+b-g)+' g. What mass of gas escaped?',g,(a+b)+' − '+(a+b-g)+' = <b>'+g+' g</b> of gas escaped (mass is still conserved — it went into the air)','Total before = total after (including the gas).','g')};
G.atomCount=function(t){var f=pick([['H₂O',{H:2,O:1}],['CO₂',{C:1,O:2}],['C₆H₁₂O₆',{C:6,H:12,O:6}],['HCl',{H:1,Cl:1}],['CH₄',{C:1,H:4}],['NH₃',{N:1,H:3}],['H₂SO₄',{H:2,S:1,O:4}],['C₂H₆O',{C:2,H:6,O:1}],['O₂',{O:2}]]);var el=pick(Object.keys(f[1]));var k=t===1?0:ri(0,1);
  if(k){var n=ri(2,5);return num('How many <b>'+el+'</b> atoms are shown by <b>'+n+f[0]+'</b>?',n*f[1][el],n+' × '+f[1][el]+' = <b>'+(n*f[1][el])+'</b>','The big number in front multiplies every atom in the formula.')}
  var tot=Object.values(f[1]).reduce(function(a,b){return a+b},0);
  if(Math.random()<.5)return num('How many atoms in total are shown in the formula <b>'+f[0]+'</b>?',tot,Object.keys(f[1]).map(function(k){return f[1][k]+' '+k}).join(' + ')+' = <b>'+tot+'</b>','Add up the small numbers (no number means 1).');
  return num('How many <b>'+el+'</b> atoms are in one <b>'+f[0]+'</b>?',f[1][el],'Read the subscript after '+el+': <b>'+f[1][el]+'</b>','The small number after a symbol tells you how many of that atom.')};
G.speedCalc=function(t){var v=t===1?ri(2,12):pick([1.5,2.5,4,6,8,12,15,20,25,30]),tm=ri(2,30);var d=r(v*tm,2);var k=t===1?0:ri(0,2);
  if(k===0)return num('A runner covers <b>'+fmt(d)+' m</b> in <b>'+tm+' s</b>. What is her average speed?',v,'Speed = distance ÷ time = '+fmt(d)+' ÷ '+tm+' = <b>'+fmt(v)+' m/s</b>','s = d ÷ t','m/s');
  if(k===1)return num('A cyclist travels at <b>'+fmt(v)+' m/s</b> for <b>'+tm+' s</b>. How far does he go?',d,'d = s × t = '+fmt(v)+' × '+tm+' = <b>'+fmt(d)+' m</b>','d = s × t','m');
  return num('A ball rolls <b>'+fmt(d)+' m</b> at <b>'+fmt(v)+' m/s</b>. How long does it take?',tm,'t = d ÷ s = '+fmt(d)+' ÷ '+fmt(v)+' = <b>'+tm+' s</b>','t = d ÷ s','s')};
G.forceMA=function(t){var m=t===1?ri(2,20):pick([0.5,1.5,2,4,5,10,25,50,1000,1200]),a=t===1?ri(1,10):pick([0.5,1.5,2,3,4,8,9.8]);var F=r(m*a,2);var k=t===1?0:ri(0,2);
  if(k===0)return num('A <b>'+fmt(m)+' kg</b> object accelerates at <b>'+fmt(a)+' m/s²</b>. What net force acts on it?',F,'F = m × a = '+fmt(m)+' × '+fmt(a)+' = <b>'+fmt(F)+' N</b>','Newton\'s second law: F = ma.','N');
  if(k===1)return num('A net force of <b>'+fmt(F)+' N</b> acts on a <b>'+fmt(m)+' kg</b> cart. What is its acceleration?',a,'a = F ÷ m = '+fmt(F)+' ÷ '+fmt(m)+' = <b>'+fmt(a)+' m/s²</b>','a = F ÷ m','m/s²');
  return num('A net force of <b>'+fmt(F)+' N</b> gives an object an acceleration of <b>'+fmt(a)+' m/s²</b>. What is its mass?',m,'m = F ÷ a = '+fmt(F)+' ÷ '+fmt(a)+' = <b>'+fmt(m)+' kg</b>','m = F ÷ a','kg')};
G.netForce=function(t){var a=ri(5,60),b=ri(5,60);var same=t===1?false:Math.random()<.4;var n=same?a+b:Math.abs(a-b);
  return num(same?'Two people push a box to the right with <b>'+a+' N</b> and <b>'+b+' N</b>. What is the net force?':'A box is pushed right with <b>'+a+' N</b> and left with <b>'+b+' N</b>. What is the size of the net force?',n,(same?'Same direction: add → ':'Opposite directions: subtract → ')+'<b>'+n+' N</b>'+(n===0?' (balanced — no change in motion)':same?' to the right':' to the '+(a>b?'right':'left')),'Same direction: add. Opposite: subtract.','N')};
G.kineticE=function(t){var m=t===1?pick([1,2,4,10]):pick([0.5,2,5,10,60,1000]),v=t===1?ri(1,6):ri(2,20);var KE=r(0.5*m*v*v,2);var k=t===3?ri(0,1):0;
  if(k)return U.mcq('A car doubles its speed. What happens to its kinetic energy?','It becomes 4 times bigger',['It doubles','It stays the same','It halves'],'KE = ½mv² — speed is squared, so 2² = <b>4 times</b>.','Look at the v² in the formula.');
  return num('Find the kinetic energy of a <b>'+fmt(m)+' kg</b> object moving at <b>'+v+' m/s</b>.',KE,'KE = ½mv² = ½ × '+fmt(m)+' × '+v+'² = <b>'+fmt(KE)+' J</b>','KE = ½ × mass × speed².','J')};
G.gpe=function(t){var m=pick([1,2,5,10,50,60]),h=ri(1,30);var E=r(m*9.8*h,2);
  return num('Find the gravitational potential energy gained when a <b>'+m+' kg</b> object is lifted <b>'+h+' m</b> (g = 9.8 N/kg).',E,'GPE = mgh = '+m+' × 9.8 × '+h+' = <b>'+fmt(E)+' J</b>','GPE = mass × g × height.','J')};
G.waveSpeed=function(t){var f=t===1?ri(2,20):pick([50,100,256,440,1000,2]),l=t===1?ri(1,10):pick([0.5,0.78,1.5,2,3.4,0.25]);var v=r(f*l,3);var k=t===1?0:ri(0,1);
  if(k===0)return num('A wave has frequency <b>'+f+' Hz</b> and wavelength <b>'+fmt(l)+' m</b>. What is its speed?',v,'v = f × λ = '+f+' × '+fmt(l)+' = <b>'+fmt(v)+' m/s</b>','Wave speed = frequency × wavelength.','m/s');
  return num('A wave travels at <b>'+fmt(v)+' m/s</b> with frequency <b>'+f+' Hz</b>. What is its wavelength?',l,'λ = v ÷ f = '+fmt(v)+' ÷ '+f+' = <b>'+fmt(l)+' m</b>','λ = v ÷ f','m')};
G.waveParts=function(t){var c=pick([['amplitude','the height of a wave from its rest position'],['wavelength','the distance from one crest to the next'],['frequency','the number of waves passing a point each second'],['crest','the highest point of a wave'],['trough','the lowest point of a wave']]);
  return U.mcq('Which word means <b>'+c[1]+'</b>?',c[0],['amplitude','wavelength','frequency','crest','trough'].filter(function(x){return x!==c[0]}).sort(function(){return Math.random()-.5}),'<b>'+c[0]+'</b>: '+c[1]+'.','Picture a wave drawn on a graph.')};
G.punnett=function(t){var c=pick([['Bb','Bb'],['Bb','bb'],['BB','bb'],['Bb','BB']]);var p1=c[0],p2=c[1];var kids=[];for(var i=0;i<2;i++)for(var j=0;j<2;j++)kids.push([p1[i],p2[j]].sort().join(''));
  var dom=kids.filter(function(k){return k.indexOf('B')>=0}).length;var k=ri(0,1);
  if(k)return {q:'Brown eyes (B) are dominant over blue (b). Parents are <b>'+p1+'</b> × <b>'+p2+'</b>. What fraction of offspring are expected to have <b>blue</b> eyes?',type:'frac',ans:[4-dom,4].map(function(x,i,a){var g=gcd(a[0],a[1])||1;return x/g}),show:frt(4-dom,4),sol:'Punnett square: '+kids.join(', ')+'. Blue needs bb: <b>'+(4-dom)+' out of 4</b>',hint:'Draw a 2 × 2 Punnett square.'};
  return num('Brown eyes (B) are dominant over blue (b). Parents are <b>'+p1+'</b> × <b>'+p2+'</b>. Out of 4 offspring, how many are expected to have <b>brown</b> eyes?',dom,'Punnett square: '+kids.join(', ')+'. Any B gives brown: <b>'+dom+' out of 4</b>','Draw a 2 × 2 Punnett square; any capital B shows brown.')};
})();
