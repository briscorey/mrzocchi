/* Mr Zocchi — Step ladder (faded worked examples) + Explain it (self-explanation) on lesson pages.
   Ladder: four rungs with fresh generated problems. Each rung shows fewer worked steps (backward fading):
     1 Watch   – every step, revealed one at a time, then "which key idea is this?"
     2 Finish  – all steps but the last; you write the answer
     3 Continue – only the first step is given
     4 Solo    – no steps
   Explain it: sentence frames + key-word chips under the worked example, then compare with the model.
   Needs courses.js (MZU, MZP, MZCourses.renderItem); the ladder also needs mathgen.js (MZG). */
(function(){
'use strict';
function tr(s){return (window.T&&typeof T==='function')?T(s):s}
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function dataOf(){var s=document.getElementById('lesson-data');try{return s?JSON.parse(s.textContent):null}catch(e){return null}}
function fire(id,ok){try{document.dispatchEvent(new CustomEvent('mz:answer',{detail:{id:id,ok:ok,streak:0,where:'ladder'}}))}catch(e){}}

/* ---------- split a generator's solution into steps ---------- */
function splitSteps(sol){
  if(!sol)return [];
  var s=(''+sol).trim();
  var parts=s.replace(/([.!])\s+(?=[A-Z(|√−\d“"])/g,'$1\u0001').split('\u0001').map(function(x){return x.trim()}).filter(Boolean);
  var out=[];
  parts.forEach(function(p,i){
    var eq=p.split(' = ');
    if(i===parts.length-1&&eq.length>=3){out.push(eq[0]+' = '+eq[1]);for(var k=2;k<eq.length;k++)out.push('= '+eq[k])}
    else out.push(p);
  });
  return out;
}
var RUNGS=[{k:'watch',ico:'👀',name:'Watch'},{k:'finish',ico:'✏️',name:'Finish it'},{k:'continue',ico:'🧗',name:'Keep going'},{k:'solo',ico:'🚀',name:'Solo'}];

function initLadder(L){
  var root=document.getElementById('ladder');if(!root)return;
  var gens=(L.gens||[]).filter(function(g){return window.MZG&&typeof MZG[g]==='function'});
  if(!gens.length){root.hidden=true;return}
  var rail=root.querySelector('.ld-rail'),stage=root.querySelector('.ld-stage');
  var rung=0,soloRun=0,lastQ='';
  function make(){for(var t=0;t<12;t++){var it;try{it=MZG[pick(gens)](rung===3?2:1)}catch(e){it=null}
    if(it&&it.q&&it.sol&&it.q!==lastQ&&splitSteps(it.sol).length){lastQ=it.q;return it}}return null}
  function drawRail(){rail.innerHTML=RUNGS.map(function(r,i){return '<li class="ld-r'+(i<rung?' done':'')+(i===rung?' now':'')+'"><span class="ld-ri">'+(i<rung?'✓':r.ico)+'</span><span class="ld-rn">'+tr(r.name)+'</span></li>'}).join('')}
  function steps(list,cls){return '<ol class="ld-steps '+(cls||'')+'">'+list.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ol>'}
  function nextBtn(label,fn){var b=el('button','pq-btn pq-next ld-go');b.type='button';b.textContent=label;b.onclick=fn;return b}
  function go(){drawRail();stage.innerHTML='';var it=make();if(!it){root.hidden=true;return}
    var st=splitSteps(it.sol);
    if(rung===0)return watch(it,st);
    var given=rung===1?st.slice(0,-1):rung===2?st.slice(0,1):[];
    if(rung===2&&st.length<3)given=[]; /* too short to give a first step without giving it away */
    var head=el('div','ld-head','<span class="ld-badge b'+rung+'">'+RUNGS[rung].ico+'</span><div><b>'+tr(RUNGS[rung].name)+'</b><small>'+
      tr(rung===1?'The steps are done for you. Write the final answer.':rung===2?'The first step is done. Finish the rest.':'No steps this time. You have got this!')+'</small></div>');
    stage.appendChild(head);
    var item=Object.assign({},it);
    if(given.length)item.q=it.q+'<div class="ld-given"><span class="ld-gl">'+tr('Steps given')+'</span>'+steps(given)+'<div class="ld-your">✏️ '+tr('Your turn')+'</div></div>';
    var box=el('div','pq-box ld-box');stage.appendChild(box);
    MZCourses.renderItem(box,item,function(ok){fire(L.id,ok);
      var msg;
      if(ok){if(rung===3){soloRun++;msg=soloRun>=2?null:'🔥 '+tr('One more on your own to finish the ladder.')}else msg='⬆️ '+tr('Correct! Up you go — next time you get fewer steps.')}
      else{soloRun=0;msg='🔁 '+tr('Read the full solution above, then try a new one at this level.')}
      if(ok&&rung===3&&soloRun>=2)return done(box);
      if(msg)box.appendChild(el('p','ld-msg '+(ok?'ok':'no'),msg));
      box.appendChild(nextBtn(ok&&rung<3?tr('Next rung →'):tr('New question →'),function(){if(ok&&rung<3)rung++;go()}));
    },{noHint:rung<3});
  }
  function watch(it,st){
    stage.appendChild(el('div','ld-head','<span class="ld-badge b0">👀</span><div><b>'+tr('Watch')+'</b><small>'+tr('Reveal each step. Before you click, guess what comes next.')+'</small></div>'));
    var card=el('div','ld-watch');card.innerHTML='<div class="pq-q">'+it.q+'</div>'+steps(st,'ld-reveal');stage.appendChild(card);
    var lis=card.querySelectorAll('.ld-reveal li'),n=0;lis.forEach(function(li){li.hidden=true});
    var b=nextBtn(tr('Show next step ▸'),function(){if(n<lis.length){lis[n].hidden=false;lis[n].classList.add('pop');n++}if(n>=lis.length){b.remove();explainPick()}});
    card.appendChild(b);
    function explainPick(){
      var notes=(L.notes||[]).filter(Boolean),others=(L.others||[]).filter(Boolean);
      if(!notes.length||others.length<2){card.appendChild(nextBtn(tr('Next rung →'),function(){rung=1;go()}));return}
      var right=notes[0],ch=shuffle([right].concat(shuffle(others).slice(0,3)));
      var q=el('div','ld-why','<div class="ld-whyq">🤔 <b>'+tr('Explain it to yourself:')+'</b> '+tr('which key idea makes these steps work?')+'</div>');
      var g=el('div','ld-whych');
      ch.forEach(function(c){var bt=el('button','ld-whyb');bt.type='button';bt.innerHTML=c;bt.onclick=function(){
        var ok=c===right;[].forEach.call(g.children,function(x,i){x.disabled=true;if(ch[i]===right)x.classList.add('right')});if(!ok)bt.classList.add('wrong');
        q.appendChild(el('p','ld-msg '+(ok?'ok':'no'),ok?'💡 '+tr('Yes! Linking each step to the big idea is what makes it stick.'):'💡 '+tr('That idea is from a different lesson. The steps here use the highlighted idea.')));
        q.appendChild(nextBtn(tr('Next rung →'),function(){rung=1;go()}));
      };g.appendChild(bt)});
      q.appendChild(g);card.appendChild(q);
    }
  }
  function done(box){
    try{MZP.set(L.id,{ladder:Date.now()})}catch(e){}
    box.appendChild(el('div','ld-done','<div class="ld-trophy">🏆</div><b>'+tr('Ladder climbed!')+'</b><p>'+tr('You went from watching to solving on your own. Now try Practice or the Lesson check.')+'</p>'));
    var row=el('div','ld-donebtns');
    row.appendChild(nextBtn('🔁 '+tr('Climb again'),function(){rung=0;soloRun=0;go()}));
    var a=el('a','pq-btn ld-go','⭐ '+tr('Lesson check'));a.href='#check';row.appendChild(a);
    box.appendChild(row);
  }
  var start=root.querySelector('.ld-start');
  if(start)start.onclick=function(){start.parentNode.remove();rung=0;go()};
  drawRail();
}

/* ---------- Explain it (self-explanation under the worked example) ---------- */
var FRAMES={math:['First I…','because…','This works because…','So the answer is…'],sci:['This happens because…','The evidence is…','This means that…','If …, then …']};
function initExplain(L){
  var host=document.querySelector('#example .ex-card');if(!host||!L)return;
  var sci=!(L.gens&&L.gens.length),KEY='mz-explain',saved={};try{saved=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
  var vocab=(L.vocab||[]).map(function(v){return v[0]}).slice(0,6);
  var box=el('div','sx-box');
  box.innerHTML='<div class="sx-top"><span class="sx-ico">🗣️</span><div><b>'+tr('Explain it in your own words')+'</b><small>'+tr(sci?'Why is this the answer? Use the evidence and the key words.':'Why does each step work? Explaining it to yourself helps you remember the method.')+'</small></div></div>'+
    '<div class="sx-frames"><span class="sx-lab">'+tr('Sentence starters')+'</span>'+FRAMES[sci?'sci':'math'].map(function(f){return '<button type="button" class="sx-chip sx-frame">'+tr(f)+'</button>'}).join('')+'</div>'+
    (vocab.length?'<div class="sx-frames"><span class="sx-lab">'+tr('Key words')+'</span>'+vocab.map(function(w){return '<button type="button" class="sx-chip sx-word" data-w="'+w.replace(/"/g,'&quot;')+'">'+w+'</button>'}).join('')+'</div>':'')+
    '<label class="mv-sr" for="sx-text">'+tr('Your explanation')+'</label><textarea id="sx-text" class="sx-text" rows="4" placeholder="'+tr('Type your explanation here…')+'"></textarea>'+
    '<div class="sx-row"><button type="button" class="pq-btn sx-compare">🔍 '+tr('Compare with the model')+'</button><span class="sx-count"></span></div>'+
    '<div class="sx-check" hidden></div>';
  host.appendChild(box);
  var ta=box.querySelector('.sx-text'),cnt=box.querySelector('.sx-count'),chk=box.querySelector('.sx-check');
  ta.value=saved[L.id]||'';
  function insert(t){var s=ta.selectionStart||ta.value.length,v=ta.value;var pre=v.slice(0,s),post=v.slice(s);var add=(pre&&!/\s$/.test(pre)?' ':'')+t.replace('…','').replace(' …,',' ').trim()+' ';ta.value=pre+add+post;ta.focus();var p=(pre+add).length;ta.setSelectionRange(p,p);upd()}
  box.querySelectorAll('.sx-frame').forEach(function(b){b.onclick=function(){insert(b.textContent)}});
  box.querySelectorAll('.sx-word').forEach(function(b){b.onclick=function(){insert(b.dataset.w)}});
  function upd(){var w=ta.value.trim().split(/\s+/).filter(Boolean).length;cnt.textContent=w?w+' '+tr('words'):'';
    box.querySelectorAll('.sx-word').forEach(function(b){b.classList.toggle('used',ta.value.toLowerCase().indexOf(b.dataset.w.toLowerCase())>=0)});
    saved[L.id]=ta.value;try{localStorage.setItem(KEY,JSON.stringify(saved))}catch(e){}
    if(!chk.hidden)checklist()}
  ta.oninput=upd;
  function checklist(){
    var v=ta.value.toLowerCase(),words=vocab.filter(function(w){return v.indexOf(w.toLowerCase())>=0});
    var reason=/\b(because|so|therefore|this means|since|that is why)\b/.test(v)||/因为|所以|때문|그래서|ので|から|weil|deshalb|perché|quindi/.test(v);
    var long=v.trim().split(/\s+/).filter(Boolean).length>=12||v.replace(/\s/g,'').length>=30;
    var steps=host.querySelector('.ex-steps'),ans=host.querySelector('.ex-answer');
    chk.innerHTML='<div class="sx-model"><span class="sx-lab">'+tr('Model explanation')+'</span>'+(steps?'<ol>'+[].map.call(steps.children,function(li){return '<li>'+li.innerHTML+'</li>'}).join('')+'</ol>':'')+(ans?'<p><b>'+tr('Answer:')+'</b> '+ans.lastElementChild.innerHTML+'</p>':'')+'</div>'+
      '<ul class="sx-list">'+
      '<li class="'+(reason?'ok':'')+'">'+(reason?'✅':'⬜')+' '+tr('I gave a reason (because, so, this means)')+'</li>'+
      (vocab.length?'<li class="'+(words.length?'ok':'')+'">'+(words.length?'✅':'⬜')+' '+tr('I used a key word')+(words.length?': <b>'+words.join(', ')+'</b>':'')+'</li>':'')+
      '<li class="'+(long?'ok':'')+'">'+(long?'✅':'⬜')+' '+tr('I wrote at least one full sentence')+'</li>'+
      '<li class="sx-self">🤔 '+tr('Did the model mention anything you missed? Add it to your explanation.')+'</li></ul>';
  }
  box.querySelector('.sx-compare').onclick=function(){
    /* show the worked steps too, so the model makes sense */
    host.querySelectorAll('.ex-step.hidden,.ex-answer.hidden').forEach(function(x){x.classList.remove('hidden')});var nb=host.querySelector('.ex-next');if(nb)nb.style.display='none';
    chk.hidden=false;checklist();chk.scrollIntoView({behavior:'smooth',block:'nearest'})};
  upd();
}

document.addEventListener('DOMContentLoaded',function(){var L=dataOf();if(!L)return;initLadder(L);initExplain(L)});
})();
