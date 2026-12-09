LAB = dict(file="reaction-time.html", unit="G6_U1", color="#14B89A", emoji="⚡",
title="Reaction Time Lab", tag="Grade 6 Science · Body Systems · Nervous system",
desc="Test your reaction time and see the signal travel from your eyes to your brain and muscles.",
question="How does distraction affect your reaction time?",
iv="Distraction (none / flashing shapes / mental maths)", dv="Reaction time (ms)", cv="Same person, same hand, same device, same number of trials",
steps=["Choose your hand and a distraction setting.","Press ▶ Start trial. When the box turns GREEN, click it (or press the space bar) as fast as you can.","Do 5 trials for each condition. Every trial is recorded automatically.","Compare the bars on the graph. Then try your other hand."],
think=["Which condition was slowest? Explain using the words stimulus, receptor, brain and motor neurons.","Why did we do 5 trials and use the average?","A reflex (like pulling away from heat) is faster than this. Why?","How could reaction time matter for drivers or athletes?"],
note="1 second = 1000 milliseconds (ms). Typical reaction times to a light are about 200–300 ms.",
cols=["Trial", "Condition", "Reaction time (ms)"], gx=1, gy=2,
controls="""
<div class="ctl"><label>Hand</label><div class="seg" id="hand"><button class="on" data-v="Writing hand">✍️ Writing hand</button><button data-v="Other hand">🖐️ Other hand</button></div></div>
<div class="ctl"><label>Distraction</label><div class="seg" id="dis"><button class="on" data-v="None">😌 None</button><button data-v="Flashing">✨ Flashing</button><button data-v="Maths">🧮 Maths</button></div></div>
<p class="note">Click inside the box or press SPACE when it turns green.</p>""",
js=r"""
const cv = $('#cv'), g = cv.getContext('2d');
let hand = 'Writing hand', dis = 'None', state = 'idle', t0 = 0, timer = null, last = null, trial = 0, pathT = 0, msg = T('Press ▶ Start trial'), sum = '';
seg('hand', v => hand = v); seg('dis', v => dis = v);
$('#rec').textContent = T('▶ Start trial');
function start(){ if (state === 'wait' || state === 'go') return; state = 'wait'; msg = T('Wait for GREEN…');
  sum = Math.floor(Math.random()*9+2) + ' + ' + Math.floor(Math.random()*9+2);
  timer = setTimeout(() => { state = 'go'; t0 = performance.now(); msg = T('CLICK!'); }, 1500 + Math.random()*2500); }
function hit(){
  if (state === 'wait'){ clearTimeout(timer); state = 'idle'; msg = T('Too soon! Press ▶ Start trial'); return; }
  if (state === 'go'){ last = Math.round(performance.now() - t0); state = 'idle'; trial++; pathT = performance.now();
    msg = last + ' ms — press ▶ for the next trial'; record([trial, (hand === 'Writing hand' ? '✍️' : '🖐️') + ' ' + dis, last]); }
  else start();
}
$('#rec').onclick = start;
cv.addEventListener('pointerdown', e => { const r = cv.getBoundingClientRect(); if ((e.clientX - r.left) / r.width < 0.6) hit(); });
document.addEventListener('keydown', e => { if (e.code === 'Space'){ e.preventDefault(); hit(); } });
function rr(x,y,w,h,r,fill){ g.beginPath(); g.roundRect(x,y,w,h,r); g.fillStyle = fill; g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); }
function draw(now){
  g.clearRect(0,0,cv.width,cv.height);
  const col = state === 'go' ? '#14B89A' : state === 'wait' ? '#FF4F6D' : '#FFC83D';
  rr(20,20,420,400,28,col);
  if (dis === 'Flashing' && state === 'wait'){ for (let i = 0; i < 6; i++){ g.fillStyle = PAL[(i + Math.floor(now/180))%6]; g.beginPath(); g.arc(60 + Math.random()*340, 60 + Math.random()*320, 10 + Math.random()*16, 0, 7); g.fill(); } }
  g.fillStyle = INK; g.textAlign = 'center'; g.font = 'bold 34px system-ui'; g.fillText(msg.split(' — ')[0], 230, 215);
  g.font = 'bold 16px system-ui'; if (msg.includes(' — ')) g.fillText(msg.split(' — ')[1], 230, 250);
  if (dis === 'Maths' && state === 'wait'){ g.font = 'bold 26px system-ui'; g.fillText(T('Work out: ') + sum, 230, 300); }
  // body diagram
  const nodes = [['👁️ Eye',530,70],['🧠 Brain',680,70],['🦴 Spinal cord',680,200],['💪 Arm muscles',560,300],['🖱️ Click!',680,380]];
  const prog = last && now - pathT < 2500 ? (now - pathT) / 2000 : 0;
  g.lineWidth = 6; g.lineCap = 'round';
  for (let i = 0; i < nodes.length - 1; i++){ const a = nodes[i], b = nodes[i+1]; g.strokeStyle = prog * 4 > i ? '#FF4F6D' : '#ddd'; g.beginPath(); g.moveTo(a[1], a[2]); g.lineTo(b[1], b[2]); g.stroke(); }
  nodes.forEach((n,i) => { const lit = prog * 4 >= i && prog > 0; rr(n[1]-62, n[2]-20, 124, 40, 14, lit ? PAL[i%6] : '#fff'); g.fillStyle = INK; g.font = 'bold 13px system-ui'; g.fillText(T(n[0]), n[1], n[2]+5); });
  g.font = 'bold 13px system-ui'; g.fillStyle = INK; g.fillText(T('Sensory neurons → brain → motor neurons'), 600, 430);
  const avg = ROWS.length ? Math.round(ROWS.reduce((a,r) => a + r[2], 0) / ROWS.length) : '—';
  readouts([['Last', last ? last + ' ms' : '—'], ['Trials', ROWS.length], ['Average', avg + (ROWS.length ? ' ms' : '')], ['Condition', dis]]);
  requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
""")
