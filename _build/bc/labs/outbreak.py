LAB = dict(file="outbreak-simulator.html", unit="G8_U1", color="#7B5CFF", emoji="🦠",
title="Outbreak! Vaccination Simulator", tag="Grade 8 Science · Cells & Life · Immunity and epidemics",
desc="Model how a disease spreads through a population and how vaccination and hand-washing change an outbreak.",
question="How does the percentage of people vaccinated affect the size of an outbreak?",
iv="Percentage of the population vaccinated", dv="Peak number sick at once, and total % ever infected", cv="Population size (200), hand-washing setting, how fast people move",
steps=["Set vaccination to 0% and hand-washing Off. Press ▶ Run outbreak and wait until it ends. Press ➕ Record.","Repeat for 20%, 40%, 60% and 80% vaccinated.","Run each setting twice — outbreaks are random, so results vary.","Turn hand-washing On and compare."],
think=["Describe how the total infected changes as vaccination increases. Is the change steady?","Explain 'herd immunity' using your results.","Why do outbreaks with the same settings give different results?","How does this model help explain why public health officials encourage vaccination during an epidemic?"],
note="Simple model: each sick person can infect people who bump into them; people recover after about 10 days and are then immune. Vaccinated people (shown with a ring) cannot catch it in this model.",
cols=["Vaccinated (%)", "Hand-washing", "Peak sick", "Total infected (%)", "Days"], gx=0, gy=3,
controls="""
<div class="ctl"><label>Vaccinated <b><span id="vx_v"></span>%</b></label><input type="range" id="vx" min="0" max="90" step="10" value="0"></div>
<div class="ctl"><label>Hand-washing</label><div class="seg" id="hw"><button class="on" data-v="Off">🚫 Off</button><button data-v="On">🧼 On</button></div></div>
<div class="ctl"><label>Movement</label><div class="seg" id="mv"><button class="on" data-v="Normal">🏃 Normal</button><button data-v="Distanced">🚶 Reduced</button></div></div>
<div class="btns"><button class="btn go" id="run">▶ Run outbreak</button><button class="btn ghost" id="speed">⏩ Fast</button></div>""",
js=r"""
const cv = $('#cv'), g = cv.getContext('2d');
const N = 200, AW = 760, AH = 300, R = 7;
let vx = 0, hw = 'Off', mv = 'Normal', P = [], day = 0, hist = [], running = false, peak = 0, result = null, fast = false;
rng('vx', v => vx = v); seg('hw', v => hw = v); seg('mv', v => mv = v);
$('#speed').onclick = () => { fast = !fast; $('#speed').textContent = T(fast ? '⏵ Normal speed' : '⏩ Fast'); };
function init(){ P = []; for (let i = 0; i < N; i++){ const a = Math.random() * 6.28; P.push({x: R + Math.random() * (AW - 2*R), y: R + Math.random() * (AH - 2*R), a, s: 'S', v: i < N * vx / 100, t: 0}); }
  const pool = P.filter(p => !p.v); for (let k = 0; k < 3 && pool.length; k++){ pool[k].s = 'I'; } day = 0; hist = []; peak = 0; result = null; }
init();
$('#run').onclick = () => { init(); running = true; };
$('#rec').onclick = () => { if (!result){ alert(T('Run an outbreak until it ends first.')); return; } record(result); };
function tick(){
  const spd = mv === 'Normal' ? 1.6 : 0.6, p = hw === 'On' ? 0.06 : 0.12;
  P.forEach(q => { q.a += (Math.random() - .5) * .4; q.x += Math.cos(q.a) * spd; q.y += Math.sin(q.a) * spd;
    if (q.x < R || q.x > AW - R) q.a = Math.PI - q.a; if (q.y < R || q.y > AH - R) q.a = -q.a; q.x = Math.max(R, Math.min(AW - R, q.x)); q.y = Math.max(R, Math.min(AH - R, q.y)); });
  const sick = P.filter(q => q.s === 'I');
  sick.forEach(s => { P.forEach(q => { if (q.s === 'S' && !q.v && (q.x - s.x) ** 2 + (q.y - s.y) ** 2 < (2.2 * R) ** 2 && Math.random() < p){ q.s = 'I'; q.t = 0; } }); s.t += 0.1; if (s.t > 10) s.s = 'R'; });
  day += 0.1;
  const I = P.filter(q => q.s === 'I').length, Rc = P.filter(q => q.s === 'R').length; peak = Math.max(peak, I);
  if (Math.abs(day * 10 % 5) < 0.01 || hist.length === 0) hist.push([day, N - I - Rc, I, Rc]);
  if (I === 0 && running){ running = false; const ever = P.filter(q => q.s === 'R').length; result = [vx, hw, peak, Math.round(ever / N * 100), Math.round(day)]; }
}
function draw(){
  if (running) for (let k = 0; k < (fast ? 5 : 1); k++) if (running) tick();
  g.clearRect(0, 0, cv.width, cv.height);
  g.fillStyle = '#F4F1FF'; g.strokeStyle = INK; g.lineWidth = 3; g.fillRect(0, 0, AW, AH); g.strokeRect(1.5, 1.5, AW - 3, AH - 3);
  P.forEach(q => { g.beginPath(); g.arc(q.x, q.y, R, 0, 7); g.fillStyle = q.s === 'I' ? '#FF4F6D' : q.s === 'R' ? '#9aa3b5' : '#2FA8FF'; g.fill();
    if (q.v){ g.strokeStyle = '#14B89A'; g.lineWidth = 3; g.stroke(); } });
  // chart
  const cy = AH + 12, ch = 120; g.fillStyle = '#fff'; g.fillRect(0, cy, AW, ch); g.strokeStyle = INK; g.lineWidth = 2; g.strokeRect(1, cy, AW - 2, ch);
  const maxD = Math.max(60, day); hist.forEach(h => { const x = h[0] / maxD * (AW - 4) + 2, w = Math.max(2, 0.5 / maxD * AW * 10);
    const iH = h[2] / N * ch, rH = h[3] / N * ch; g.fillStyle = '#9aa3b5'; g.fillRect(x, cy + ch - rH - iH, w, rH); g.fillStyle = '#FF4F6D'; g.fillRect(x, cy + ch - iH, w, iH); });
  g.fillStyle = INK; g.font = 'bold 12px system-ui'; g.textAlign = 'left'; g.fillText(T('🔵 healthy  🔴 sick  ⚪ recovered  🟢 ring = vaccinated'), 8, cy - 2 + ch + 0 - ch + 14);
  const I = P.filter(q => q.s === 'I').length, Rc = P.filter(q => q.s === 'R').length;
  if (!running && result){ g.fillStyle = INK; g.font = 'bold 20px system-ui'; g.textAlign = 'center'; g.fillText(T('Outbreak over! Press ➕ Record'), AW / 2, AH / 2); }
  readouts([['Day', Math.floor(day)], ['Sick now', I], ['Peak sick', peak], ['Ever infected', Math.round(Rc / N * 100 + (running ? I / N * 100 : 0)) + '%'], ['Vaccinated', vx + '%']]);
  requestAnimationFrame(draw);
}
draw();
""")
