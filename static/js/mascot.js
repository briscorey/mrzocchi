/* Zo the lab fox — friendly guide for lessons and the courses hub.
   window.Zo.say(target, pose, html, opts) renders a small mascot + speech bubble
   inline (never as an overlay, so it can't cover inputs). One bubble at a time.
   Listens to events from courses.js (mz:answer, mz:check), watches for hints,
   and greets on the "What should I do next?" box. Strings go through window.T. */
(function(){
'use strict';
var KEY='mz-zo-off',IMG='/img/mascot/',POSES=['hello','think','cheer','encourage','read','hike','sleep','trophy','science','maths'];
var cur=null,timer=null;
function tr(s){return (typeof window.T==='function')?window.T(s):s}
function fmt(s,o){return tr(s).replace(/\{(\w+)\}/g,function(m,k){return o&&o[k]!=null?o[k]:m})}
function isOff(){try{return localStorage.getItem(KEY)==='1'}catch(e){return false}}
function setOff(v){try{v?localStorage.setItem(KEY,'1'):localStorage.removeItem(KEY)}catch(e){}}
function reduced(){return window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches}
function pick(name,arr){var k='mz-zo-i-'+name,i=0;try{i=+(sessionStorage.getItem(k)||0)}catch(e){}
  try{sessionStorage.setItem(k,String((i+1)%arr.length))}catch(e){}return arr[i%arr.length]}

function clearTimer(){if(timer){clearTimeout(timer);timer=null}}
function remove(node,keepFig){
  node=node||cur;if(!node)return;clearTimer();
  if(keepFig&&node.isConnected){node.classList.add('zo-quiet');var b=node.querySelector('.zo-bubble');if(b)b.remove();if(cur===node)cur=null;return}
  if(reduced()||!node.isConnected){node.remove()}else{node.classList.add('zo-out');setTimeout(function(){node.remove()},220)}
  if(cur===node)cur=null;
}
function arm(node,ttl,keepFig){
  clearTimer();if(!ttl)return;
  var left=ttl,start=Date.now();
  function go(){start=Date.now();timer=setTimeout(function(){remove(node,keepFig)},left)}
  function pause(){if(timer){clearTimeout(timer);timer=null;left=Math.max(1500,left-(Date.now()-start))}}
  node.addEventListener('mouseenter',pause);node.addEventListener('focusin',pause);
  node.addEventListener('mouseleave',function(){if(!timer&&cur===node)go()});
  node.addEventListener('focusout',function(e){if(!node.contains(e.relatedTarget)&&!timer&&cur===node)go()});
  go();
}

/* say(target, pose, html, opts)
   target: Element or selector. opts: {place:'after'|'append'|'prepend'|'before', ttl:ms (0 = stay),
   keepFig:bool (leave Zo when the bubble closes), cls:'extra classes', size:px, label:'aria label'} */
function say(target,pose,html,opts){
  opts=opts||{};
  if(isOff())return null;
  var t=typeof target==='string'?document.querySelector(target):target;if(!t)return null;
  if(POSES.indexOf(pose)<0)pose='hello';
  if(cur)remove(cur,false);
  if(opts.slot)document.querySelectorAll('.zo[data-zo-slot="'+opts.slot+'"]').forEach(function(z){z.remove()});
  var n=document.createElement('div');
  n.className='zo zo-'+pose+(opts.cls?' '+opts.cls:'')+(reduced()?' zo-still':'');
  n.setAttribute('role','status');if(opts.slot)n.setAttribute('data-zo-slot',opts.slot);
  var sz=opts.size||84;
  n.innerHTML='<img class="zo-fig" src="'+IMG+pose+'.svg" alt="" width="'+sz+'" height="'+sz+'" style="width:'+sz+'px;height:'+sz+'px" draggable="false">'+
    '<div class="zo-bubble"><span class="zo-name">Zo</span><div class="zo-msg">'+html+'</div>'+
    '<button type="button" class="zo-x" aria-label="'+tr('Close')+'">×</button>'+
    '<button type="button" class="zo-hide">'+tr('Hide Zo')+'</button></div>';
  n.querySelector('.zo-x').onclick=function(){remove(n,opts.keepFig)};
  n.querySelector('.zo-hide').onclick=function(){setOff(true);remove(n,false);document.querySelectorAll('.zo').forEach(function(z){z.remove()});revive()};
  var fig=n.querySelector('.zo-fig');
  fig.addEventListener('click',function(){if(!n.querySelector('.zo-bubble')&&opts.replay)opts.replay()});
  var pl=opts.place||'after';
  if(pl==='append')t.appendChild(n);else if(pl==='prepend')t.insertBefore(n,t.firstChild);
  else if(pl==='before')t.parentNode.insertBefore(n,t);else t.parentNode.insertBefore(n,t.nextSibling);
  cur=n;
  arm(n,opts.ttl==null?7000:opts.ttl,opts.keepFig);
  return n;
}

/* "Show Zo" button when hidden */
function revive(){
  if(!isOff()||document.querySelector('.zo-revive'))return;
  var host=document.querySelector('#practice')||document.querySelector('.nx-box');if(!host)return;
  var b=document.createElement('button');b.type='button';b.className='zo-revive';
  b.innerHTML='<img src="'+IMG+'sleep.svg" alt="" width="28" height="28"> '+tr('Show Zo');
  b.onclick=function(){setOff(false);b.remove();
    var pb=host.querySelector('.pq-box'),nh=host.querySelector('.nx-head');
    say(pb||nh||host,'hello',tr("I'm back! I'll cheer you on as you go."),{place:pb?'after':'append',ttl:5000,slot:pb?'':'hub',keepFig:!pb,cls:pb?'':'zo-hub'})};
  host.appendChild(b);
}

/* ---------------- message pools ---------------- */
var M={
  streak:{
    3:["3 in a row! You're on a roll.","3 in a row! Ready to try the next level up?","Three correct in a row. Nice and steady!"],
    5:["5 in a row! Your brain is warming up.","5 in a row! That's what practice looks like.","High five for 5 in a row!"],
    10:["10 in a row! That's real mastery. Try the lesson check.","10 in a row! You could teach this one.","Wow, 10 in a row! Time for Gold or the lesson check?"]
  },
  oops:["Mistakes help your brain grow. Try the 💡 Hint, or look back at the worked example.",
    "Slow down and do one step at a time. Writing it down helps.",
    "Tricky one! Re-read the question and underline the key numbers or words.",
    "Not yet, but you're learning. Check the key words, then have another go.",
    "Try a different strategy: draw it, estimate first, or work backwards.",
    "Even scientists get it wrong lots before they get it right. Keep going!"],
  hint:["Use the hint for the first step, then try the rest yourself.",
    "Let's think it through. What do you already know?",
    "Break it into small steps. What is the question really asking?",
    "Hint spotted! Read it slowly, then have a go."]
};

/* ---------------- lesson page ---------------- */
function lesson(){
  var practice=document.getElementById('practice');
  var wrongRun=0,lastCheer=0;
  document.addEventListener('mz:answer',function(e){
    var d=e.detail||{};if(d.where&&d.where!=='practice')return;
    var box=practice&&practice.querySelector('.pq-box');if(!box)return;
    if(d.ok){wrongRun=0;var s=d.streak|0;
      var key=s===3||s===5||s===10?s:(s>10&&s%5===0?10:0);
      if(key&&s!==lastCheer){lastCheer=s;say(box,'cheer',fmt(pick('st'+key,M.streak[key]),{n:s}),{ttl:4200,cls:'zo-cheer'})}
    }else{wrongRun++;lastCheer=0;
      if(wrongRun===2||wrongRun===5)say(box,'encourage',tr(pick('oops',M.oops)),{ttl:8000})}
  });
  document.addEventListener('mz:check',function(e){
    var d=e.detail||{},res=document.querySelector('#check .ck-result');if(!res)return;
    var sc=d.score|0,msg,pose;
    if(sc>=4){pose='cheer';msg=sc===5?tr("Perfect score! You've totally got this."):d.firstMastery?tr('Lesson mastered! That star is all yours.'):tr('Mastered again. Memory locked in!')}
    else{pose='encourage';msg=sc===3?tr('So close! Look back at the worked example, then try again.'):tr("Every expert started here. Re-read Learn, practise a few more, then come back. You've got this.")}
    say(res,pose,msg,{place:'append',ttl:0,cls:'zo-center'});
  });
  if(practice&&window.MutationObserver){
    new MutationObserver(function(muts){
      for(var i=0;i<muts.length;i++){var a=muts[i].addedNodes;
        for(var j=0;j<a.length;j++){var nd=a[j];if(nd.nodeType!==1)continue;
          var h=nd.classList.contains('pq-hinttext')?nd:nd.querySelector&&nd.querySelector('.pq-hinttext');
          if(h){say(h,'think',tr(pick('hint',M.hint)),{ttl:7000,size:72});return}}}
    }).observe(practice,{childList:true,subtree:true});
  }
}

/* ---------------- courses hub / course page ---------------- */
function greeting(){
  var h=new Date().getHours();
  return h>=5&&h<12?tr('Good morning!'):h>=12&&h<17?tr('Good afternoon!'):h>=17&&h<22?tr('Good evening!'):tr('Studying late? Short sessions work best.');
}
function hub(){
  var box=document.querySelector('.nx-box');if(!box)return;
  var head=box.querySelector('.nx-head'),list=box.querySelector('.nx-list');if(!head||!list)return;
  var state='';
  function show(force){
    if(isOff())return;
    var loading=!list.querySelector('.nx-cards,.nx-done,.nx-picks');if(loading)return;
    var done=!!list.querySelector('.nx-done')&&!list.querySelector('.nx-card'),pick=!!list.querySelector('.nx-picks');
    var st=done?'sleep':pick?'pick':'plan';if(st===state&&!force)return;state=st;
    var pose=done?'sleep':'hello',msg;
    if(done)msg='<b>'+tr('Nothing due right now.')+'</b> '+tr('Zzz… Come back soon for a quick refresh, or try a Go further challenge.');
    else if(pick)msg='<b>'+greeting()+'</b> '+tr("I'm Zo. Pick your course and I'll plan your next steps.");
    else msg='<b>'+greeting()+'</b> '+tr("I'm Zo. Your plan is ready. Start with the first card!");
    say(head,pose,msg,{place:'append',ttl:done?0:9000,keepFig:true,slot:'hub',cls:'zo-hub',size:96,replay:function(){show(true)}});
  }
  if(window.MutationObserver)new MutationObserver(function(){show(false)}).observe(list,{childList:true,subtree:true});
  show(false);
}

window.Zo={say:say,hide:function(){remove(cur,false)},off:function(){setOff(true);document.querySelectorAll('.zo').forEach(function(z){z.remove()});revive()},
  on:function(){setOff(false);var r=document.querySelector('.zo-revive');if(r)r.remove()},isOff:isOff,poses:POSES.slice()};

function init(){lesson();hub();revive()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
