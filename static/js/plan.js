/* Mr Zocchi — revision planner (/plan/).
   Builds a day-by-day plan to an exam date from the student's own progress:
   weaker lessons get more sessions, spaced out (about 1, 3 and 7 days apart), mixed practice of what has
   been revised so far, unit review tests near the end, and a final mixed review the day before.
   Plan saved in localStorage 'mz-plan'. Needs courses.js (MZP). */
(function(){
'use strict';
var KEY='mz-plan',DAY=864e5;
function tr(s){return (window.T&&typeof T==='function')?T(s):s}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function pad(n){return (n<10?'0':'')+n}
function ymd(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
function parse(s){var a=s.split('-');return new Date(+a[0],a[1]-1,+a[2])}
function add(s,n){var d=parse(s);d.setDate(d.getDate()+n);return ymd(d)}
function load(){try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null}}
function save(p){try{localStorage.setItem(KEY,JSON.stringify(p))}catch(e){}}
var COL={tangerine:'#EF6C1A',mint:'#19A887',grape:'#2C6E91'};
var MAP=[],BY={},FL=[],root,stage;
var WEEK={3:[1,3,5],4:[1,2,4,5],5:[1,2,3,4,5],6:[1,2,3,4,5,6],7:[0,1,2,3,4,5,6]};
var SLOTS={15:2,25:3,40:4};

/* ---------- weakness score per lesson ---------- */
function score(l,u,pr,mix){
  var p=pr[l.id]||{},s;
  if(p.mastered){var age=(Date.now()-(p.last||p.visited||0))/DAY;s=1+Math.min(1.5,age/30)}
  else if(p.best!=null)s=5-p.best/2;
  else if(p.practised)s=4;
  else s=4.5; /* not started: learn it */
  var r=pr[u.rid+'/review'];if(r&&r.best!=null&&r.best/(r.total||10)<.7)s+=1;
  var m=0;Object.keys(mix).forEach(function(k){if(k.split('>')[0]===l.id)m+=mix[k]});s+=Math.min(1.5,m*.5);
  return s;
}
function build(cfg){
  var pr=window.MZP?MZP.all():{},mix={};try{mix=(JSON.parse(localStorage.getItem('mz-mix'))||{}).mixups||{}}catch(e){}
  var today=ymd(new Date()),start=cfg.startToday?today:add(today,1),days=[],wk=WEEK[cfg.per]||WEEK[5];
  for(var d=start;d<cfg.exam;d=add(d,1))if(wk.indexOf(parse(d).getDay())>=0)days.push(d);
  if(days.length&&days[days.length-1]!==add(cfg.exam,-1)&&add(cfg.exam,-1)>=start)days.push(add(cfg.exam,-1)); /* always revise the day before */
  if(!days.length)return {err:tr('Pick an exam date at least two days away.')};
  var cap=SLOTS[cfg.mins]||3,slots={};days.forEach(function(x){slots[x]=[]});
  var lessons=[];cfg.units.forEach(function(rid){var x=null;MAP.forEach(function(c){c.units.forEach(function(u){if(u.rid===rid)x={c:c,u:u}})});
    if(x)x.u.lessons.forEach(function(l){lessons.push({c:x.c,u:x.u,l:l,s:score(l,x.u,pr,mix)})})});
  if(!lessons.length)return {err:tr('Choose at least one unit.')};
  lessons.sort(function(a,b){return b.s-a.s});
  var last=days[days.length-1],learnDays=days.slice(0,Math.max(1,days.length-1)),dropped=0;
  /* reserve: final day = mixed review + brain dumps */
  function place(fromIdx,task){for(var i=fromIdx;i<learnDays.length;i++){var d=learnDays[i];if(slots[d].length<cap){slots[d].push(task);return i}}return -1}
  var gaps=[0,2,5]; /* spacing: next session 2 study days later, then about a week */
  var cursor=0;
  lessons.forEach(function(x,k){
    var reps=x.s>=3.5?3:x.s>=2.2?2:1,i0=Math.floor(k*learnDays.length*0.7/lessons.length); /* first sessions fill the first 70%, leaving room for spaced repeats */
    var at=i0;
    for(var r=0;r<reps;r++){
      var type=x.s>=4&&r===0?'learn':r===reps-1?'check':'practise';
      if(reps===1)type=x.s>=4?'learn':'check';
      var got=place(at,{t:type,id:x.l.id});
      if(got<0){dropped++;break}
      at=got+(gaps[r+1]||3);
    }
  });
  /* mixed practice: from day 3, on days with room, mix what has been revised so far */
  var seen=[];learnDays.forEach(function(d,i){slots[d].forEach(function(t){if(t.id&&seen.indexOf(t.id)<0)seen.push(t.id)});
    if(i>=2&&seen.length>=3&&slots[d].length<cap&&i%2===0)slots[d].push({t:'mix',ids:seen.slice(-10)})});
  /* unit review tests in the last third, one per unit */
  var units=cfg.units.slice(),third=Math.floor(learnDays.length*2/3);
  units.forEach(function(rid,j){var placed=false;for(var i=third+j%Math.max(1,learnDays.length-third);i<learnDays.length&&!placed;i++){var d=learnDays[i];if(slots[d].length<cap+1){slots[d].push({t:'review',rid:rid});placed=true}}});
  slots[last]=slots[last]||[];
  if(days.length>1)slots[last]=[{t:'mix',ids:lessons.map(function(x){return x.l.id}).slice(0,24),final:1}].concat(cfg.units.slice(0,2).map(function(r){return {t:'dump',rid:r}}));
  var tasks=[];days.forEach(function(d){(slots[d]||[]).forEach(function(t,i){t.d=d;t.k=d+'#'+i;tasks.push(t)})});
  return {v:1,made:Date.now(),exam:cfg.exam,per:cfg.per,mins:cfg.mins,units:cfg.units,courses:cfg.courses,days:days,tasks:tasks,dropped:dropped,done:{}};
}

/* ---------- task display ---------- */
function unitBy(rid){var o=null;MAP.forEach(function(c){c.units.forEach(function(u){if(u.rid===rid)o={c:c,u:u}})});return o}
function idx(id){for(var i=0;i<FL.length;i++)if(FL[i].l.id===id)return i;return -1}
function info(t){
  if(t.t==='mix'){var ids=(t.ids||[]).map(idx).filter(function(i){return i>=0}).map(function(i){return i.toString(36)}).join('.');
    return {ico:'🔀',label:t.final?tr('Final mixed review'):tr('Mix it up'),sub:(t.ids||[]).length+' '+tr('lessons'),url:'/mix/?ids='+ids,col:'#E4512F'}}
  if(t.t==='review'||t.t==='dump'){var x=unitBy(t.rid);if(!x)return null;
    return {ico:t.t==='review'?'🏁':'🧠',label:t.t==='review'?tr('Unit review test'):tr('Brain dump'),sub:tr('Unit')+' '+x.u.num+': '+tr(x.u.title),url:x.u.url+(t.t==='review'?'#unit-review':'#brain-dump'),col:COL[x.c.color]||'#2C6E91'}}
  var y=BY[t.id];if(!y)return null;
  var m={learn:['📖',tr('Learn + Step ladder'),'#learn'],practise:['🎯',tr('Practise'),'#practice'],check:['⭐',tr('Lesson check'),'#check']}[t.t];
  return {ico:m[0],label:m[1],sub:y.l.num+' '+tr(y.l.title),url:y.l.url+m[2],col:COL[y.c.color]||'#EF6C1A'};
}

/* ---------- views ---------- */
function setup(prev){
  var pr=window.MZP?MZP.all():{},touched={};
  MAP.forEach(function(c){c.units.forEach(function(u){u.lessons.forEach(function(l){if(pr[l.id])touched[u.rid]=1})})});
  var cfg=prev||{exam:add(ymd(new Date()),21),per:5,mins:25,units:Object.keys(touched),courses:[]};
  if(!cfg.courses.length){MAP.forEach(function(c){if(c.units.some(function(u){return touched[u.rid]}))cfg.courses.push(c.slug)})}
  if(!cfg.courses.length){cfg.courses=[MAP[0].slug];if(!cfg.units.length)cfg.units=[MAP[0].units[0].rid]}
  stage.innerHTML='';
  var card=document.createElement('div');card.className='pl-card pl-setup';
  card.innerHTML='<h2 class="pl-title">'+tr('Make my revision plan')+'</h2><p class="pl-sub">'+tr('Tell me when your exam is. The plan gives more time to the lessons you find hardest and spaces them out so they stick.')+'</p>'+
    '<div class="pl-grid"><div class="pl-f"><span class="pl-l"><span class="pl-n">1</span> '+tr('Exam date')+'</span><input type="date" class="pl-exam" aria-label="'+esc(tr('Exam date'))+'" min="'+add(ymd(new Date()),2)+'" value="'+esc(cfg.exam)+'"><span class="pl-days"></span></div>'+
    '<div class="pl-f"><span class="pl-l"><span class="pl-n">2</span> '+tr('Study days per week')+'</span><div class="pl-chips pl-per">'+[3,4,5,6,7].map(function(n){return '<button type="button" data-v="'+n+'" class="'+(cfg.per===n?'on':'')+'">'+n+'</button>'}).join('')+'</div></div>'+
    '<div class="pl-f"><span class="pl-l"><span class="pl-n">3</span> '+tr('Minutes per day')+'</span><div class="pl-chips pl-mins">'+[15,25,40].map(function(n){return '<button type="button" data-v="'+n+'" class="'+(cfg.mins===n?'on':'')+'">'+n+'</button>'}).join('')+'</div></div></div>'+
    '<div class="pl-f"><span class="pl-l"><span class="pl-n">4</span> '+tr('What is in the exam?')+'</span><div class="pl-courses"></div></div>'+
    '<div class="pl-go-row"><p class="pl-info" aria-live="polite"></p><button type="button" class="pq-btn pq-big pl-go">'+tr('Build my plan')+' 🗓️</button></div>';
  stage.appendChild(card);
  function courses(){var box=card.querySelector('.pl-courses');
    box.innerHTML=MAP.map(function(c){var on=cfg.courses.indexOf(c.slug)>=0,cc=COL[c.color]||'#EF6C1A';
      return '<div class="pl-course'+(on?' on':'')+'" style="--cc:'+cc+'"><button type="button" class="pl-ct" data-c="'+c.slug+'" aria-pressed="'+on+'">'+c.emoji+' '+esc(tr(c.title))+'</button>'+
        (on?'<div class="pl-units">'+c.units.map(function(u){var uo=cfg.units.indexOf(u.rid)>=0;return '<button type="button" class="pl-u'+(uo?' on':'')+'" data-u="'+u.rid+'" aria-pressed="'+uo+'" title="'+esc(u.title)+'"><b>'+u.num+'</b> '+esc(tr(u.title))+'</button>'}).join('')+'</div>':'')+'</div>'}).join('');
    box.querySelectorAll('.pl-ct').forEach(function(b){b.onclick=function(){var s=b.dataset.c,i=cfg.courses.indexOf(s);if(i>=0){cfg.courses.splice(i,1);cfg.units=cfg.units.filter(function(r){return r.indexOf(s+'/')!==0})}else cfg.courses.push(s);courses();inf()}});
    box.querySelectorAll('.pl-u').forEach(function(b){b.onclick=function(){var r=b.dataset.u,i=cfg.units.indexOf(r);if(i>=0)cfg.units.splice(i,1);else cfg.units.push(r);courses();inf()}});
  }
  function inf(){var n=0;cfg.units.forEach(function(r){var x=unitBy(r);if(x)n+=x.u.lessons.length});
    var dd=Math.round((parse(cfg.exam)-parse(ymd(new Date())))/DAY);card.querySelector('.pl-days').textContent=dd>0?dd+' '+tr('days to go'):'';
    card.querySelector('.pl-info').innerHTML=n?'📚 <b>'+n+'</b> '+tr('lessons')+' · 🧩 <b>'+cfg.units.length+'</b> '+tr('units'):tr('Choose at least one unit.');card.querySelector('.pl-go').disabled=!n}
  card.querySelector('.pl-exam').onchange=function(e){if(e.target.value)cfg.exam=e.target.value;inf()};
  card.querySelectorAll('.pl-per button').forEach(function(b){b.onclick=function(){cfg.per=+b.dataset.v;card.querySelectorAll('.pl-per button').forEach(function(x){x.classList.toggle('on',x===b)})}});
  card.querySelectorAll('.pl-mins button').forEach(function(b){b.onclick=function(){cfg.mins=+b.dataset.v;card.querySelectorAll('.pl-mins button').forEach(function(x){x.classList.toggle('on',x===b)})}});
  card.querySelector('.pl-go').onclick=function(){var p=build(cfg);if(p.err){card.querySelector('.pl-info').textContent='⚠️ '+p.err;return}save(p);show(p)};
  courses();inf();
}
function show(P){
  var today=ymd(new Date()),done=P.done||{},total=P.tasks.length,nd=P.tasks.filter(function(t){return done[t.k]}).length;
  var days=Math.round((parse(P.exam)-parse(today))/DAY);
  var html='<div class="pl-top"><div class="pl-ring" style="--p:'+Math.round(nd/Math.max(1,total)*100)+'"><b>'+nd+'</b><small>/ '+total+'</small></div>'+
    '<div class="pl-topt"><h2 class="pl-title">'+(days>0?'🗓️ '+days+' '+tr('days to your exam'):days===0?'🏆 '+tr('Exam day! You have prepared well.'):'🎉 '+tr('Your exam has passed. Make a new plan for the next one.'))+'</h2>'+
    '<p class="pl-sub">'+tr('Exam')+': <b>'+parse(P.exam).toLocaleDateString(undefined,{weekday:'long',day:'numeric',month:'long'})+'</b> · '+P.days.length+' '+tr('study days')+' · '+P.mins+' '+tr('minutes a day')+'</p>'+
    (P.dropped?'<p class="pl-warn">⚠️ '+tr('Your plan is full, so some lessons get fewer sessions. Add study days or minutes for more practice.')+'</p>':'')+
    '<div class="pl-btns"><button type="button" class="pq-btn pl-edit">⚙️ '+tr('Change the plan')+'</button><button type="button" class="pq-btn pl-print">🖨️ '+tr('Print')+'</button><button type="button" class="pq-btn pl-ics">📅 '+tr('Add to my calendar')+'</button></div></div></div>';
  /* today */
  var tt=P.tasks.filter(function(t){return t.d===today});
  var next=tt.length?null:P.days.filter(function(d){return d>today})[0];
  html+='<div class="pl-today"><h3>'+(tt.length?'☀️ '+tr('Today'):next?'⏭️ '+tr('Next study day')+': '+parse(next).toLocaleDateString(undefined,{weekday:'long',day:'numeric',month:'short'}):'')+'</h3><div class="pl-tlist">'+
    (tt.length?tt:P.tasks.filter(function(t){return t.d===next})).map(function(t){return task(t,done,true)}).join('')+'</div></div>';
  /* calendar */
  var first=parse(P.days[0]),start=new Date(first);start.setDate(start.getDate()-((start.getDay()+6)%7));
  var end=parse(P.exam),cells='';
  var heads=[1,2,3,4,5,6,0].map(function(d){var x=new Date(2024,0,1+((d+6)%7));return '<div class="pl-dh">'+x.toLocaleDateString(undefined,{weekday:'short'})+'</div>'}).join('');
  for(var d=new Date(start);d<=end||d.getDay()!==1;d.setDate(d.getDate()+1)){
    var s=ymd(d),ts=P.tasks.filter(function(t){return t.d===s}),isExam=s===P.exam,study=P.days.indexOf(s)>=0;
    var all=ts.length&&ts.every(function(t){return done[t.k]});
    cells+='<div class="pl-day'+(s===today?' is-today':'')+(isExam?' is-exam':'')+(study?' is-study':'')+(all?' is-done':'')+(s<today?' is-past':'')+(d>end?' is-after':'')+'"><span class="pl-date">'+d.getDate()+(d.getDate()===1||s===P.days[0]?' '+d.toLocaleDateString(undefined,{month:'short'}):'')+'</span>'+
      (isExam?'<span class="pl-exam-b">🏆 '+tr('Exam')+'</span>':ts.map(function(t){return task(t,done,false)}).join(''))+'</div>';
    if(d>end&&d.getDay()===0)break;
  }
  html+='<div class="pl-cal"><div class="pl-calg">'+heads+cells+'</div></div>';
  html+='<div class="pl-legend"><span><i style="background:#EF6C1A"></i>📖 '+tr('Learn + Step ladder')+'</span><span><i style="background:#FFCB52"></i>🎯 '+tr('Practise')+'</span><span><i style="background:#19A887"></i>⭐ '+tr('Lesson check')+'</span><span><i style="background:#E4512F"></i>🔀 '+tr('Mix it up')+'</span><span><i style="background:#2C6E91"></i>🏁 '+tr('Unit review test')+'</span></div>';
  stage.innerHTML=html;
  stage.querySelectorAll('.pl-tick').forEach(function(c){c.onchange=function(){var k=c.dataset.k;if(c.checked)P.done[k]=Date.now();else delete P.done[k];save(P);show(P)}});
  stage.querySelector('.pl-edit').onclick=function(){setup({exam:P.exam,per:P.per,mins:P.mins,units:P.units.slice(),courses:(P.courses||[]).slice()})};
  stage.querySelector('.pl-print').onclick=function(){window.print()};
  stage.querySelector('.pl-ics').onclick=function(){ics(P)};
}
function task(t,done,big){var i=info(t);if(!i)return '';var d=!!done[t.k];
  return '<div class="pl-t pl-'+t.t+(d?' done':'')+(big?' big':'')+'" style="--tc:'+i.col+'"><input type="checkbox" class="pl-tick" data-k="'+esc(t.k)+'"'+(d?' checked':'')+' aria-label="'+esc(tr('Done')+': '+i.label+' '+i.sub)+'"><a href="'+esc(i.url)+'"><span class="pl-ti">'+i.ico+'</span><span class="pl-tt"><b>'+esc(i.label)+'</b><small>'+esc(i.sub)+'</small></span></a></div>'}
function ics(P){
  var lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//mrzocchi.com//Revision plan//EN'];
  P.days.forEach(function(d){var ts=P.tasks.filter(function(t){return t.d===d}).map(function(t){var i=info(t);return i?'- '+i.label+': '+i.sub:''}).filter(Boolean);if(!ts.length)return;
    var dt=d.replace(/-/g,''),nx=add(d,1).replace(/-/g,'');
    lines.push('BEGIN:VEVENT','UID:'+dt+'-plan@mrzocchi.com','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').split('.')[0]+'Z','DTSTART;VALUE=DATE:'+dt,'DTEND;VALUE=DATE:'+nx,'SUMMARY:'+tr('Revision')+' ('+P.mins+' min)','DESCRIPTION:'+ts.join('\\n').replace(/[,;]/g,' '),'URL:https://mrzocchi.com/plan/','END:VEVENT')});
  lines.push('BEGIN:VEVENT','UID:exam-'+P.exam+'@mrzocchi.com','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').split('.')[0]+'Z','DTSTART;VALUE=DATE:'+P.exam.replace(/-/g,''),'SUMMARY:🏆 '+tr('Exam'),'END:VEVENT','END:VCALENDAR');
  var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'text/calendar'}));a.download='revision-plan.ics';document.body.appendChild(a);a.click();a.remove();
}
window.MZPlan={today:function(){var P=load();if(!P)return [];var d=ymd(new Date());return P.tasks.filter(function(t){return t.d===d&&!(P.done||{})[t.k]})}};

document.addEventListener('DOMContentLoaded',function(){
  root=document.getElementById('plan');if(!root)return;stage=root.querySelector('.pl-stage');
  fetch('/courses-map.json').then(function(r){return r.json()}).then(function(m){
    MAP=m;MAP.forEach(function(c){c.units.forEach(function(u){u.lessons.forEach(function(l){BY[l.id]={c:c,u:u,l:l};FL.push(BY[l.id])})})});
    var P=load();if(P&&P.tasks)show(P);else setup();root.removeAttribute('data-loading');
  });
});
})();
