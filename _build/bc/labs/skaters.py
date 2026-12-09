LAB = dict(file="newtons-third-law.html", unit="G6_U3", color="#FF4F6D", emoji="⛸️",
title="Newton's Third Law: Skater Push", tag="Grade 6 Science · Forces & Motion · Action and reaction",
desc="Two skaters push off each other on ice. Explore equal and opposite forces and how mass changes speed.",
question="When two skaters push off each other, how does the mass of skater B affect how fast each skater moves?",
iv="Mass of skater B (kg)", dv="Speed of each skater after the push (m/s)", cv="Mass of skater A, push force, push time, smooth ice",
steps=["Set skater A to 50 kg and the push force to 300 N.","Set skater B to 30 kg and press ▶ Push!","Press ➕ Record, then repeat for B = 40, 50, 60, 70, 80 and 90 kg.","Look at the force arrows during the push: are they ever different sizes?"],
think=["Were the forces on A and B ever different? What does Newton's third law say?","Why does the lighter skater move faster? Use Newton's second law (F = m × a).","What happens to the speeds when both skaters have the same mass?","Where else do you see action–reaction pairs (swimming, rockets, walking)?"],
note="Simple model: the push lasts 0.3 s and the ice has very little friction.",
cols=["Mass A (kg)", "Mass B (kg)", "Force (N)", "Speed A (m/s)", "Speed B (m/s)"], gx=1, gy=4,
controls="""
<div class="ctl"><label>Mass of skater A <b><span id="ma_v"></span> kg</b></label><input type="range" id="ma" min="30" max="90" step="10" value="50"></div>
<div class="ctl"><label>Mass of skater B <b><span id="mb_v"></span> kg</b></label><input type="range" id="mb" min="30" max="90" step="10" value="30"></div>
<div class="ctl"><label>Push force <b><span id="f_v"></span> N</b></label><input type="range" id="f" min="100" max="600" step="50" value="300"></div>
<div class="btns"><button class="btn go" id="push">▶ Push!</button><button class="btn ghost" id="reset">↺ Reset</button></div>""",
js=r"""
const cv = $('#cv'), g = cv.getContext('2d');
let ma = 50, mb = 30, F = 300, phase = 'ready', t = 0, xa = 330, xb = 430, va = 0, vb = 0, last = 0, done = null;
const PT = 0.3, SCALE = 40;
rng('ma', v => { ma = v; reset(); }); rng('mb', v => { mb = v; reset(); }); rng('f', v => { F = v; reset(); });
function reset(){ phase = 'ready'; t = 0; xa = 330; xb = 430; va = 0; vb = 0; done = null; }
$('#reset').onclick = reset;
$('#push').onclick = () => { reset(); phase = 'push'; };
$('#rec').onclick = () => { if (!done) { alert(T('Press ▶ Push! first.')); return; } record([ma, mb, F, +done[0].toFixed(2), +done[1].toFixed(2)]); };
function skater(x, m, col, label, flip){
  const s = 0.6 + m / 120; const y = 300;
  g.save(); g.translate(x, y); g.scale(flip ? -s : s, s);
  g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 3;
  g.beginPath(); g.arc(0, -120, 18, 0, 7); g.fill(); g.stroke();
  g.beginPath(); g.roundRect(-20, -100, 40, 60, 10); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-10, -40); g.lineTo(-14, 0); g.moveTo(10, -40); g.lineTo(14, 0); g.stroke();
  g.beginPath(); g.moveTo(18, -88); g.lineTo(46, -80); g.stroke();
  g.fillStyle = '#ccc'; g.fillRect(-26, 2, 26, 5); g.fillRect(4, 2, 26, 5);
  g.restore();
  g.fillStyle = INK; g.font = 'bold 15px system-ui'; g.textAlign = 'center'; g.fillText(label + ' · ' + m + ' kg', x, 345);
}
function arrow(x, y, len, col){ g.strokeStyle = INK; g.fillStyle = col; g.lineWidth = 3; const d = Math.sign(len);
  g.beginPath(); g.moveTo(x, y-9); g.lineTo(x+len-d*16, y-9); g.lineTo(x+len-d*16, y-18); g.lineTo(x+len, y); g.lineTo(x+len-d*16, y+18); g.lineTo(x+len-d*16, y+9); g.lineTo(x, y+9); g.closePath(); g.fill(); g.stroke(); }
function step(now){
  const dt = last ? Math.min((now - last) / 1000, 0.05) : 0; last = now;
  if (phase === 'push'){ t += dt; va = -F * Math.min(t, PT) / ma; vb = F * Math.min(t, PT) / mb; if (t >= PT){ phase = 'glide'; done = [Math.abs(va), vb]; } }
  if (phase === 'push' || phase === 'glide'){ xa += va * SCALE * dt; xb += vb * SCALE * dt; va *= 0.999; vb *= 0.999; if (phase === 'glide') t += dt; }
  g.clearRect(0, 0, cv.width, cv.height);
  const sky = g.createLinearGradient(0, 0, 0, 280); sky.addColorStop(0, '#DAF0FF'); sky.addColorStop(1, '#fff'); g.fillStyle = sky; g.fillRect(0, 0, cv.width, 300);
  g.fillStyle = '#CFEFFF'; g.fillRect(0, 305, cv.width, 135); g.strokeStyle = '#9fd6f5'; g.lineWidth = 2;
  for (let i = 0; i < 12; i++){ g.beginPath(); g.moveTo(i * 70 - 20, 330 + (i % 3) * 30); g.lineTo(i * 70 + 30, 330 + (i % 3) * 30); g.stroke(); }
  xa = Math.max(50, xa); xb = Math.min(cv.width - 50, xb);
  skater(xa, ma, '#FFC83D', 'A', true); skater(xb, mb, '#7B5CFF', 'B', false);
  if (phase === 'glide' && (xa <= 50 || xb >= cv.width - 50)) { g.fillStyle = INK; g.font = 'bold 14px system-ui'; g.textAlign = 'center'; g.fillText(T('(skaters reached the edge of the rink)'), cv.width / 2, 400); }
  if (phase === 'push'){ const L = F / 5; arrow(xa + 10, 190, -L, '#FF4F6D'); arrow(xb - 10, 190, L, '#2FA8FF');
    g.fillStyle = INK; g.font = 'bold 15px system-ui'; g.fillText(F + ' N on A', xa - L / 2, 165); g.fillText(F + ' N on B', xb + L / 2, 165); }
  g.textAlign = 'left'; g.fillStyle = INK; g.font = 'bold 16px system-ui';
  g.fillText(phase === 'ready' ? 'Press ▶ Push! to start' : phase === 'push' ? 'Pushing… equal and opposite forces!' : 'Gliding apart', 16, 28);
  readouts([['Force on A', F + ' N ←'], ['Force on B', F + ' N →'], ['Speed A', (done ? done[0] : Math.abs(va)).toFixed(2) + ' m/s'], ['Speed B', (done ? done[1] : vb).toFixed(2) + ' m/s']]);
  requestAnimationFrame(step);
}
requestAnimationFrame(step);
""")
