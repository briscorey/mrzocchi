/* Mr Zocchi — retrieval practice extras.
   1) Lesson pages: "Have a go first" pre-test. Three questions before reading Learn, the first time a
      student opens a lesson. Wrong answers are expected: trying first makes the lesson stick better.
   2) Unit pages: "Brain dump". Write everything you remember about the unit in 3 minutes, then see which
      key words you recalled. History in localStorage 'mz-dump' = {rid:[{when,got,total}]}.
   Needs courses.js (MZU, MZP, MZCourses.renderItem) and, for maths, mathgen.js (MZG). */
(function(){
'use strict';
function tr(s){return (window.T&&typeof T==='function')?T(s):s}
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function json(id){var s=document.getElementById(id);try{return s?JSON.parse(s.textContent):null}catch(e){return null}}
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- pre-test ---------- */
function items(L,n){
  var out=[],seen={},gens=(L.gens||[]).filter(function(g){return window.MZG&&typeof MZG[g]==='function'});
  var bank=shuffle(L.quiz||[]),vocab=shuffle(L.vocab||[]);
  for(var t=0;t<30&&out.length<n;t++){var it=null;
    if(gens.length){try{it=MZG[pick(gens)](1)}catch(e){it=null}}
    else if(bank.length){var b=bank.pop();var c=shuffle(b.o.map(function(x,i){return {x:x,i:i}}));it={q:b.q,type:'mc',choices:c.map(function(o){return o.x}),ans:c.findIndex(function(o){return o.i===b.a}),sol:b.why}}
    else if(vocab.length>=4){var v=vocab.pop(),all=L.vocab;it=MZU.mcq(tr('Which word matches this meaning?')+'<div class="pq-def">“'+v[1]+'”</div>',v[0],shuffle(all.filter(function(x){return x[0]!==v[0]})).slice(0,3).map(function(x){return x[0]}),'<b>'+v[0]+'</b>: '+v[1])}
    if(it&&it.q&&!seen[it.q]){seen[it.q]=1;out.push(it)}}
  return out;
}
function initPretest(L){
  var box=document.getElementById('warmup');if(!box||!L||!window.MZP)return;
  var p=MZP.get(L.id)||{};
  if(p.mastered||p.best!=null||p.practised||p.pretest)return;
  var qs=items(L,3);if(qs.length<2)return;
  box.hidden=false;
  var stage=box.querySelector('.wu-stage'),i=0,got=0;
  box.querySelector('.wu-skip').onclick=function(){MZP.set(L.id,{pretest:{skipped:1,when:Date.now()}});box.remove()};
  box.querySelector('.wu-go').onclick=function(){box.querySelector('.wu-intro').remove();step()};
  function step(){
    stage.innerHTML='';
    if(i>=qs.length)return end();
    stage.appendChild(el('div','wu-count',tr('Warm-up')+' <b>'+(i+1)+'</b> / '+qs.length));
    var b=el('div','pq-box wu-box');stage.appendChild(b);
    MZCourses.renderItem(b,qs[i],function(ok){if(ok)got++;
      b.appendChild(el('p','wu-note',ok?'🎯 '+tr('Nice guess! Now see if the lesson explains why.'):'🌱 '+tr('No problem. Trying first makes the lesson stick. Look out for this in Learn.')));
      var n=el('button','pq-btn pq-next');n.type='button';n.textContent=i<qs.length-1?tr('Next →'):tr('Finish warm-up');n.onclick=function(){i++;step()};b.appendChild(n);n.focus({preventScroll:true});
    },{noHint:true,focus:true});
  }
  function end(){
    MZP.set(L.id,{pretest:{got:got,total:qs.length,when:Date.now()}});
    stage.innerHTML='<div class="wu-end"><span class="wu-big">'+got+' / '+qs.length+'</span><p><b>'+tr('Warm-up done!')+'</b> '+tr('This score does not count. Now read Learn and find the ideas you needed.')+'</p><a class="pq-btn" href="#learn">📖 '+tr('Go to Learn')+'</a></div>';
  }
}

/* ---------- brain dump ---------- */
var DKEY='mz-dump',SECS=180;
function hist(){try{return JSON.parse(localStorage.getItem(DKEY))||{}}catch(e){return{}}}
function stem(w){w=w.toLowerCase().replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim();return w.split(' ').map(function(x){return x.length>5?x.replace(/(es|s|ing|ed|ion)$/,''):x}).join(' ')}
function found(text,word){var t=' '+stem(text)+' ',w=stem(word);if(!w)return false;if(t.indexOf(' '+w)>=0)return true;
  var parts=w.split(' ').filter(function(x){return x.length>2});return parts.length>1&&parts.every(function(x){return t.indexOf(' '+x)>=0})}
function initDump(){
  var box=document.getElementById('brain-dump'),D=json('unit-review-data');if(!box||!D)return;
  var words=[],seen={};(D.lessons||[]).forEach(function(L){(L.vocab||[]).forEach(function(v){var k=v[0].toLowerCase();if(!seen[k]){seen[k]=1;words.push({w:v[0],d:v[1],L:L})}})});
  if(words.length<4){box.hidden=true;return}
  var H=hist(),past=H[D.rid]||[];
  var stage=box.querySelector('.bd-stage'),side=box.querySelector('.bd-hist');
  function drawHist(){past=(hist()[D.rid]||[]);if(!past.length){side.innerHTML='';return}
    side.innerHTML='<span class="bd-hl">'+tr('Your brain dumps')+'</span><div class="bd-bars">'+past.slice(-8).map(function(h){var p=Math.round(h.got/h.total*100);return '<span class="bd-bar" title="'+esc(new Date(h.when).toLocaleDateString())+': '+h.got+'/'+h.total+'"><i style="height:'+Math.max(6,p)+'%"></i><small>'+p+'%</small></span>'}).join('')+'</div>'}
  drawHist();
  box.querySelector('.bd-go').onclick=start;
  function start(){
    var left=SECS,timer;
    stage.innerHTML='<div class="bd-run"><div class="bd-clock" style="--p:100"><b>3:00</b></div><div class="bd-write"><p class="bd-tip">✍️ '+tr('Write every word, idea, formula or example you remember from this unit. Lists are fine. No peeking!')+'</p><label class="mv-sr" for="bd-text">'+tr('Brain dump')+'</label><textarea id="bd-text" class="bd-text" rows="8" placeholder="'+esc(tr('Start typing…'))+'"></textarea><button type="button" class="pq-btn bd-done">✅ '+tr('I am done, check it')+'</button></div></div>';
    var ta=stage.querySelector('.bd-text'),clock=stage.querySelector('.bd-clock');ta.focus();
    timer=setInterval(function(){left--;var m=Math.floor(left/60),s=left%60;clock.querySelector('b').textContent=m+':'+(s<10?'0':'')+s;clock.style.setProperty('--p',Math.round(left/SECS*100));
      if(left<=30)clock.classList.add('low');if(left<=0){clearInterval(timer);check()}},1000);
    stage.querySelector('.bd-done').onclick=function(){clearInterval(timer);check()};
    function check(){
      var text=ta.value,got=words.filter(function(x){return found(text,x.w)}),miss=words.filter(function(x){return got.indexOf(x)<0});
      var total=words.length,pct=Math.round(got.length/total*100);
      var Hh=hist();(Hh[D.rid]=Hh[D.rid]||[]).push({when:Date.now(),got:got.length,total:total});try{localStorage.setItem(DKEY,JSON.stringify(Hh))}catch(e){}
      var byL={};miss.forEach(function(x){(byL[x.L.url]=byL[x.L.url]||{L:x.L,w:[]}).w.push(x)});
      var html='<div class="bd-result"><div class="bd-score" style="--p:'+pct+'"><b>'+got.length+'</b><small>/ '+total+' '+tr('key words')+'</small></div><p class="bd-msg">'+
        (pct>=70?'🧠 '+tr('Amazing recall! This unit is well stored in your memory.'):pct>=40?'💪 '+tr('Good start. The words you missed are the ones to review.'):'🌱 '+tr('Recalling is hard work, and that is what builds memory. Review the missed words, then try again in a few days.'))+'</p></div>';
      html+='<div class="bd-cols"><div><h3>✅ '+tr('You remembered')+'</h3><div class="bd-chips">'+(got.length?got.map(function(x){return '<span class="bd-chip ok" title="'+esc(x.d)+'">'+esc(x.w)+'</span>'}).join(''):'<span class="cx-muted">–</span>')+'</div></div>';
      html+='<div><h3>🔎 '+tr('Worth reviewing')+'</h3>'+(miss.length?Object.keys(byL).map(function(k){var g=byL[k];return '<div class="bd-lrow"><a href="'+esc(g.L.url)+'">'+esc(g.L.num)+' '+esc(tr(g.L.title))+' →</a><div class="bd-chips">'+g.w.map(function(x){return '<span class="bd-chip" title="'+esc(x.d)+'">'+esc(x.w)+'</span>'}).join('')+'</div></div>'}).join(''):'<p>🏆 '+tr('Nothing! You recalled every key word.')+'</p>')+'</div></div>';
      html+='<p class="bd-foot">💡 '+tr('Only English key words are counted. Try another brain dump in a few days: spacing it out is what makes it last.')+'</p><button type="button" class="pq-btn bd-again">🔁 '+tr('New brain dump')+'</button>';
      stage.innerHTML=html;stage.querySelector('.bd-again').onclick=start;drawHist();
    }
  }
}

document.addEventListener('DOMContentLoaded',function(){initPretest(json('lesson-data'));initDump()});
})();
