/* Mr Zocchi — teacher view. Paste students' progress codes (made on /me/) to see the class.
   Everything stays in this browser (localStorage 'mz-teacher'). Needs report.js (MZReport). */
(function(){
'use strict';
var KEY='mz-teacher';
function tr(s){return (window.T&&typeof T==='function')?T(s):s}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function load(){var s;try{s=JSON.parse(localStorage.getItem(KEY))}catch(e){}s=s&&typeof s==='object'?s:{};s.students=s.students||{};s.missions=s.missions||[];return s}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
var S=load(),MAP=[],F=[],HASH='',course=null,cls='all',sort='name',sel={};
var COL={tangerine:'#ED7100',mint:'#19A887',grape:'#2C6E91'};
var ST=[{c:'var(--t-none)',n:'Not started'},{c:'#A8DDF5',n:'Opened'},{c:'#FFC55E',n:'Practised'},{c:'#F7A88E',n:'Checked, not mastered'},{c:'#19A887',n:'Mastered'}];
function stuKey(o){return (o.n||'?').toLowerCase().replace(/\s+/g,' ')+'|'+(o.k||'').toLowerCase()}
function ago(t){var d=Math.round((Date.now()-t)/86400000);return d<1?tr('today'):d===1?tr('yesterday'):d+' '+tr('days ago')}
function list(){return Object.keys(S.students).map(function(k){return S.students[k]}).filter(function(o){return cls==='all'||(o.k||'')===cls})}
function lessonsOf(c){var out=[];c.units.forEach(function(u){u.lessons.forEach(function(l){out.push({u:u,l:l})})});return out}
function statusOf(o,c,i){var s=(o.s||{})[c.slug];return s?+s.charAt(i)||0:0}
function bestOf(o,c,i){var s=(o.b||{})[c.slug];var ch=s?s.charAt(i):'.';return ch==='.'||ch===''?null:+ch}

var root,$;
function addCodes(text){
  var found=(text.match(/MZ1\.[A-Za-z0-9_-]+/g)||[]),added=0,bad=0,old=0;
  found.forEach(function(c){var o=MZReport.decode(c);if(!o){bad++;return}if(o.h&&o.h!==HASH)old++;var k=stuKey(o);if(!S.students[k]||S.students[k].t<=o.t){S.students[k]=o;added++}});
  save();pickCourse();
  var msg=found.length?'✅ '+added+' '+tr('codes added')+(bad?' · ⚠️ '+bad+' '+tr('could not be read'):'')+(old?' · ℹ️ '+old+' '+tr('made with an older course list'):''):'⚠️ '+tr('No progress codes found. Codes start with MZ1.');
  $('.tv-addmsg').textContent=msg;render();
}
function render(){
  var studs=list(),classes={};Object.keys(S.students).forEach(function(k){var x=S.students[k].k;if(x)classes[x]=1});
  $('.tv-count').innerHTML='👥 <b>'+Object.keys(S.students).length+'</b> '+tr('students');
  $('.tv-classes').innerHTML=['all'].concat(Object.keys(classes).sort()).map(function(k){return '<button type="button" class="tv-chip'+(cls===k?' on':'')+'" data-k="'+esc(k)+'">'+(k==='all'?tr('All classes'):esc(k))+'</button>'}).join('');
  $('.tv-classes').querySelectorAll('button').forEach(function(b){b.onclick=function(){cls=b.dataset.k;render()}});
  /* course tabs */
  var tabs=$('.tv-tabs');tabs.innerHTML=MAP.map(function(c){var n=studs.filter(function(o){return (o.s||{})[c.slug]}).length;return '<button type="button" role="tab" aria-selected="'+(course===c)+'" class="tv-tab'+(course===c?' on':'')+'" style="--cc:'+(COL[c.color]||'#ED7100')+'" data-c="'+c.slug+'">'+c.emoji+' '+esc(tr(c.title))+(n?' <span class="tv-n">'+n+'</span>':'')+'</button>'}).join('');
  tabs.querySelectorAll('button').forEach(function(b){b.onclick=function(){course=MAP.filter(function(c){return c.slug===b.dataset.c})[0];sel={};render()}});
  var body=$('.tv-body');
  if(!studs.length){body.innerHTML='<div class="tv-empty"><div class="tv-empty-art" aria-hidden="true">📭</div><p><b>'+tr('No students yet.')+'</b> '+tr('Ask students to open My strengths, make a progress code and send it to you. Paste the codes above.')+'</p></div>';return}
  var c=course,L=lessonsOf(c),cc=COL[c.color]||'#ED7100';
  var rows=studs.map(function(o){var st=L.map(function(_,i){return statusOf(o,c,i)});var m=st.filter(function(v){return v===4}).length;return {o:o,st:st,m:m}});
  rows.sort(sort==='name'?function(a,b){return (a.o.n||'').localeCompare(b.o.n||'')}:sort==='low'?function(a,b){return a.m-b.m}:function(a,b){return b.m-a.m});
  /* tiles */
  var active=rows.filter(function(r){return r.st.some(function(v){return v>0})});
  var avgM=rows.length?Math.round(rows.reduce(function(a,r){return a+r.m},0)/rows.length/L.length*100):0;
  var rev=[];c.units.forEach(function(u){var v=studs.map(function(o){return (o.r||{})[u.rid]}).filter(function(x){return x!=null});rev.push({u:u,avg:v.length?Math.round(v.reduce(function(a,b){return a+b},0)/v.length):null,n:v.length})});
  var revAll=rev.filter(function(x){return x.avg!=null});var revAvg=revAll.length?Math.round(revAll.reduce(function(a,x){return a+x.avg},0)/revAll.length):null;
  var streaks=studs.filter(function(o){return o.d&&o.d[0]>0}).length;
  var html='<div class="tv-tiles">'+
    tile('👥',active.length+' / '+rows.length,tr('working in this course'),'#55B6E8')+
    tile('⭐',avgM+'%',tr('of lessons mastered (average)'),'#19A887')+
    tile('🏁',revAvg==null?'–':revAvg+'%',tr('unit review average'),'#ED7100')+
    tile('🔥',streaks,tr('students on a Daily 5 streak'),'#E4512F')+'</div>';
  /* heat map */
  html+='<div class="tv-panel"><div class="tv-ph"><h2>🗺️ '+tr('Class map')+'</h2><div class="tv-sort">'+tr('Sort:')+' '+[['name','A–Z'],['high','Most mastered'],['low','Needs a nudge']].map(function(s){return '<button type="button" class="tv-chip'+(sort===s[0]?' on':'')+'" data-s="'+s[0]+'">'+tr(s[1])+'</button>'}).join('')+'</div></div>';
  html+='<p class="tv-hint">'+tr('Tap lesson numbers to pick lessons for a mission.')+'</p>';
  html+='<div class="tv-scroll"><table class="tv-map" style="--cc:'+cc+'"><thead><tr><th class="tv-sn" scope="col">'+tr('Student')+'</th>';
  var ui=-1;L.forEach(function(x,i){var first=!i||L[i-1].u!==x.u;if(first)ui++;html+='<th scope="col" class="tv-lh'+(first?' tv-ustart':'')+(sel[x.l.id]?' sel':'')+(ui%2?' odd':'')+'"><button type="button" data-l="'+esc(x.l.id)+'" title="'+esc(x.l.num+' '+x.l.title)+'">'+esc(x.l.num)+'</button></th>'});
  html+='<th scope="col" class="tv-tot">⭐</th></tr></thead><tbody>';
  rows.forEach(function(r){html+='<tr><th scope="row" class="tv-sn"><span class="tv-name">'+esc(r.o.n||'?')+'</span><small>'+esc(r.o.k||'')+' · '+ago(r.o.t)+'</small></th>';
    ui=-1;r.st.forEach(function(v,i){var first=!i||L[i-1].u!==L[i].u;if(first)ui++;var b=bestOf(r.o,c,i);html+='<td class="tv-c s'+v+(first?' tv-ustart':'')+(sel[L[i].l.id]?' sel':'')+'" title="'+esc(L[i].l.num+' '+L[i].l.title+': '+tr(ST[v].n)+(b!=null?' · '+tr('best')+' '+b+'/5':''))+'">'+(v===4?'★':v===3&&b!=null?b:'')+'</td>'});
    html+='<td class="tv-tot"><b>'+r.m+'</b></td></tr>'});
  html+='</tbody></table></div><div class="tv-legend">'+ST.map(function(s,i){return '<span><i class="tv-c s'+i+'"></i>'+tr(s.n)+'</span>'}).join('')+'</div></div>';
  /* attention: lessons with most "checked, not mastered" + lowest best */
  var att=L.map(function(x,i){var tried=0,stuck=0,sum=0,nb=0;rows.forEach(function(r){var v=r.st[i];if(v>=3)tried++;if(v===3)stuck++;var b=bestOf(r.o,c,i);if(b!=null){sum+=b;nb++}});return {x:x,tried:tried,stuck:stuck,avg:nb?sum/nb:null}}).filter(function(a){return a.stuck>0}).sort(function(a,b){return b.stuck-a.stuck||(a.avg-b.avg)}).slice(0,6);
  html+='<div class="tv-two"><div class="tv-panel"><h2>🚩 '+tr('Lessons to reteach')+'</h2>'+(att.length?'<ol class="tv-att">'+att.map(function(a){return '<li><a href="'+esc(a.x.l.url)+'" target="_blank" rel="noopener"><b>'+esc(a.x.l.num)+'</b> '+esc(tr(a.x.l.title))+'</a><span class="tv-bar"><i style="width:'+Math.round(a.stuck/rows.length*100)+'%"></i></span><small>'+a.stuck+' '+tr('stuck')+(a.avg!=null?' · '+tr('avg best')+' '+a.avg.toFixed(1)+'/5':'')+'</small></li>'}).join('')+'</ol>':'<p class="cx-muted">'+tr('Nobody is stuck on a lesson check yet.')+'</p>')+'</div>';
  html+='<div class="tv-panel"><h2>🏁 '+tr('Unit review tests')+'</h2><div class="tv-revs">'+rev.map(function(x){return '<div class="tv-rev"><span class="tv-ru">'+x.u.num+'</span><span class="tv-rt">'+esc(tr(x.u.title))+'</span><span class="tv-bar tv-bar-r"><i style="width:'+(x.avg||0)+'%;background:'+(x.avg==null?'transparent':x.avg>=80?'#19A887':x.avg>=60?'#FFC55E':'#E4512F')+'"></i></span><b>'+(x.avg==null?'–':x.avg+'%')+'</b><small>'+(x.n?x.n+' '+tr('taken'):'')+'</small></div>'}).join('')+'</div></div></div>';
  /* mix-ups */
  var pairs={};studs.forEach(function(o){(o.x||[]).forEach(function(p){var a=F[p[0]],b=F[p[1]];if(!a||!b||a.c!==c)return;var k=p[0]+'>'+p[1];pairs[k]=pairs[k]||{a:a,b:b,n:0,who:0};pairs[k].n+=p[2];pairs[k].who++})});
  var pl=Object.keys(pairs).map(function(k){return pairs[k]}).sort(function(a,b){return b.who-a.who||b.n-a.n}).slice(0,6);
  html+='<div class="tv-panel"><h2>🔀 '+tr('Ideas students mix up')+'</h2><p class="tv-hint">'+tr('From Mix it up: the lesson a question needed, and the one students picked instead.')+'</p>'+(pl.length?'<div class="tv-pairs">'+pl.map(function(p){return '<div class="tv-pair"><span>'+esc(p.a.l.num)+' '+esc(tr(p.a.l.title))+'</span><b>≠</b><span>'+esc(p.b.l.num)+' '+esc(tr(p.b.l.title))+'</span><small>'+p.who+' '+tr('students')+'</small></div>'}).join('')+'</div>':'<p class="cx-muted">'+tr('No mix-ups recorded yet.')+'</p>')+'</div>';
  /* missions */
  var ids=Object.keys(sel);
  html+='<div class="tv-panel tv-mission"><h2>🎯 '+tr('Make a mission')+'</h2><p class="tv-hint">'+tr('A mission is a link to a set of lessons, for homework, cover lessons or catching up after an absence. Students see their own progress on each lesson.')+'</p>'+
    '<div class="tv-picked">'+(ids.length?ids.map(function(id){var x=F.filter(function(f){return f.l.id===id})[0];return '<button type="button" class="tv-chip on" data-un="'+esc(id)+'">'+esc(x.l.num)+' '+esc(tr(x.l.title))+' ✕</button>'}).join(''):'<span class="cx-muted">'+tr('No lessons picked yet. Tap lesson numbers in the class map, or use the quick picks.')+'</span>')+'</div>'+
    '<div class="tv-quick">'+tr('Quick picks:')+' <button type="button" class="tv-chip" data-q="att">🚩 '+tr('Lessons to reteach')+'</button>'+c.units.map(function(u){return '<button type="button" class="tv-chip" data-q="u'+u.num+'">'+tr('Unit')+' '+u.num+'</button>'}).join('')+'</div>'+
    '<div class="tv-mrow"><label>'+tr('Title')+'<input type="text" class="tv-mt" maxlength="60" placeholder="'+esc(tr('e.g. Catch-up: ratios'))+'"></label><label>'+tr('Due')+'<input type="date" class="tv-md"></label><button type="button" class="pq-btn tv-mk"'+(ids.length?'':' disabled')+'>🔗 '+tr('Create link')+'</button></div><div class="tv-mout"></div>'+
    (S.missions.length?'<h3>'+tr('Your missions')+'</h3><ul class="tv-mlist">'+S.missions.slice().reverse().map(function(m,i){return '<li><a href="'+esc(m.url)+'" target="_blank" rel="noopener">'+esc(m.title)+'</a><small>'+m.n+' '+tr('lessons')+(m.due?' · '+tr('due')+' '+esc(m.due):'')+'</small><button type="button" class="tv-copy" data-u="'+esc(m.url)+'">📋</button><button type="button" class="tv-del" data-i="'+(S.missions.length-1-i)+'" aria-label="'+esc(tr('Delete'))+'">🗑️</button></li>'}).join('')+'</ul>':'')+'</div>';
  body.innerHTML=html;
  body.querySelectorAll('.tv-sort button').forEach(function(b){b.onclick=function(){sort=b.dataset.s;render()}});
  body.querySelectorAll('.tv-lh button').forEach(function(b){b.onclick=function(){var id=b.dataset.l;if(sel[id])delete sel[id];else sel[id]=1;render()}});
  body.querySelectorAll('[data-un]').forEach(function(b){b.onclick=function(){delete sel[b.dataset.un];render()}});
  body.querySelectorAll('[data-q]').forEach(function(b){b.onclick=function(){var q=b.dataset.q;if(q==='att')att.forEach(function(a){sel[a.x.l.id]=1});else{var n=+q.slice(1);c.units[n-1].lessons.forEach(function(l){sel[l.id]=1})}render()}});
  var mk=body.querySelector('.tv-mk');if(mk)mk.onclick=function(){
    var title=body.querySelector('.tv-mt').value.trim()||tr('Mission'),due=body.querySelector('.tv-md').value;
    var idx=ids.map(function(id){for(var i=0;i<F.length;i++)if(F[i].l.id===id)return i}).sort(function(a,b){return a-b});
    var url=location.origin+'/mission/?t='+encodeURIComponent(title)+(due?'&d='+due:'')+'&l='+idx.map(function(i){return i.toString(36)}).join('.')+'&h='+HASH;
    S.missions.push({title:title,due:due,n:idx.length,url:url});save();sel={};render();
    var out=$('.tv-mout');out.innerHTML='<div class="tv-link"><input type="text" readonly value="'+esc(url)+'"><button type="button" class="pq-btn tv-copy" data-u="'+esc(url)+'">📋 '+tr('Copy link')+'</button><a class="pq-btn" href="'+esc(url)+'" target="_blank" rel="noopener">👀 '+tr('Preview')+'</a></div>';wire();
  };
  wire();
  function wire(){body.querySelectorAll('.tv-copy').forEach(function(b){b.onclick=function(){var u=b.dataset.u;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(function(){b.textContent='✅'},function(){prompt('Copy:',u)})}});
    body.querySelectorAll('.tv-del').forEach(function(b){b.onclick=function(){S.missions.splice(+b.dataset.i,1);save();render()}})}
}
function pickCourse(){var best=0,pick=course||MAP[0];MAP.forEach(function(c){var n=Object.keys(S.students).filter(function(k){return (S.students[k].s||{})[c.slug]}).length;if(n>best){best=n;pick=c}});
  var curN=course?Object.keys(S.students).filter(function(k){return (S.students[k].s||{})[course.slug]}).length:0;if(!course||!curN)course=pick}
function tile(ico,big,lab,col){return '<div class="tv-tile" style="--tc:'+col+'"><span class="tv-ti">'+ico+'</span><b>'+big+'</b><small>'+esc(lab)+'</small></div>'}
function csv(){
  var rows=[['Name','Class','Code date','Course','Unit','Lesson','Title','Status','Best check (/5)']];
  Object.keys(S.students).forEach(function(k){var o=S.students[k];MAP.forEach(function(c){if(!(o.s||{})[c.slug])return;lessonsOf(c).forEach(function(x,i){var v=statusOf(o,c,i);if(!v)return;var b=bestOf(o,c,i);rows.push([o.n,o.k,new Date(o.t).toISOString().slice(0,10),c.title,x.u.num,x.l.num,x.l.title,ST[v].n,b==null?'':b])})})});
  var s=rows.map(function(r){return r.map(function(v){v=String(v==null?'':v);return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}).join(',')}).join('\n');
  var a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['﻿'+s],{type:'text/csv'}));a.download='class-progress-'+new Date().toISOString().slice(0,10)+'.csv';document.body.appendChild(a);a.click();a.remove();
}
document.addEventListener('DOMContentLoaded',function(){
  root=document.getElementById('teacher');if(!root||!window.MZReport)return;
  $=function(s){return root.querySelector(s)};
  fetch('/courses-map.json').then(function(r){return r.json()}).then(function(m){
    MAP=m;F=MZReport.flat(m);HASH=MZReport.hashOf(m);
    /* open the course with most data */
    pickCourse();
    $('.tv-add').onclick=function(){addCodes($('.tv-paste').value);$('.tv-paste').value=''};
    $('#tv-file').onchange=function(e){var f=e.target.files[0];if(!f)return;f.text().then(addCodes);e.target.value=''};
    $('.tv-csv').onclick=csv;
    var clr=$('.tv-clear');clr.onclick=function(){if(clr.dataset.armed){S.students={};save();cls='all';render();clr.textContent='🧹 '+tr('Remove all students');delete clr.dataset.armed}else{clr.dataset.armed=1;clr.textContent=tr('Tap again to remove all students')}};
    render();root.removeAttribute('data-loading');
  });
});
})();
