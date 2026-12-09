LAB = dict(file="scale-of-the-universe.html", unit="G6_U4", color="#7B5CFF", emoji="🌌",
title="Scale of the Universe Zoom", tag="Grade 6 Science · Space · Our place in the Milky Way",
desc="Zoom from a person to the observable universe and compare sizes using powers of ten and light travel time.",
question="How many times bigger is each step in our 'space address', from Earth to the observable universe?",
iv="Zoom level (powers of ten)", dv="Size of each object (m) and how long light takes to cross it", cv="Same scale and units for every object",
steps=["Drag the zoom slider slowly from left to right (or press ▶ Auto-zoom).","When an object is highlighted, press ➕ Record to add it to your table.","Record at least 8 objects, including Earth, the Sun, the Milky Way and the observable universe.","Use the 'Power of ten' column to compare sizes: each +1 means 10 times bigger."],
think=["How many powers of ten bigger is the Milky Way than the solar system?","Why do astronomers use light-years instead of kilometres?","Light from the Sun takes about 8 minutes to reach us. What does that mean when you look at the Sun?","Which object surprised you most, and why?"],
note="Sizes are approximate diameters. 1 light-year ≈ 9.46 trillion km.",
cols=["Object", "Size (m)", "Power of ten", "Light crossing time"], gx=0, gy=2,
controls="""
<div class="ctl"><label>Zoom (powers of ten) <b>10^<span id="z_v"></span> m</b></label><input type="range" id="z" min="0" max="27" step="0.05" value="0"></div>
<div class="btns"><button class="btn go" id="auto">▶ Auto-zoom</button><button class="btn ghost" id="home">⌂ Back to Earth</button></div>
<p class="note">The view is about 10^zoom metres wide.</p>""",
js=r"""
const cv = $('#cv'), g = cv.getContext('2d');
const OBJ = [
 ['🧍 You (a person)', 1.7, '#FF8A3D'], ['🏟️ BC Place stadium', 2.3e2, '#FF4F6D'], ['🏔️ Mount Robson (height)', 3.95e3, '#14B89A'], ['🏙️ City of Vancouver', 1.3e4, '#2FA8FF'],
 ['🍁 Canada (width)', 5.5e6, '#FF4F6D'], ['🌍 Earth', 1.27e7, '#2FA8FF'], ['🌙 Moon\'s orbit', 7.7e8, '#bbbbbb'], ['☀️ The Sun', 1.39e9, '#FFC83D'],
 ['🪐 Earth\'s orbit', 3.0e11, '#14B89A'], ['🧊 Solar system (to Neptune)', 9.0e12, '#7B5CFF'], ['💡 One light-year', 9.46e15, '#FFC83D'],
 ['⭐ Distance to Proxima Centauri', 4.0e16, '#FF8A3D'], ['🌀 Milky Way galaxy', 9.5e20, '#7B5CFF'], ['🌌 Local Group of galaxies', 9.5e22, '#2FA8FF'], ['🔭 Observable universe', 8.8e26, '#FF4F6D']];
let z = 0, auto = false, last = 0, focus = null;
const stars = Array.from({length: 160}, () => [Math.random(), Math.random(), Math.random()]);
rng('z', v => z = v, v => v.toFixed(1));
$('#auto').onclick = () => { auto = !auto; $('#auto').textContent = T(auto ? '⏸ Pause' : '▶ Auto-zoom'); };
$('#home').onclick = () => { $('#z').value = 0; z = 0; $('#z_v').textContent = '0.0'; };
function lt(m){ const s = m / 2.998e8; if (s < 1e-3) return (s * 1e6).toFixed(2) + ' µs'; if (s < 1) return (s * 1e3).toFixed(1) + ' ms'; if (s < 120) return s.toFixed(1) + ' s';
  if (s < 7200) return (s / 60).toFixed(1) + ' min'; if (s < 172800) return (s / 3600).toFixed(1) + ' h'; if (s < 3.156e7) return (s / 86400).toFixed(0) + ' days';
  const y = s / 3.156e7; return y < 1e6 ? y.toLocaleString(undefined, {maximumFractionDigits: 1}) + ' years' : (y / 1e9 >= 1 ? (y / 1e9).toFixed(1) + ' billion years' : (y / 1e6).toFixed(1) + ' million years'); }
function sci(m){ const e = Math.floor(Math.log10(m)); return (m / 10 ** e).toFixed(2) + ' × 10^' + e; }
$('#rec').onclick = () => { if (!focus) return; record([focus[0], sci(focus[1]), +Math.log10(focus[1]).toFixed(1), lt(focus[1])]); };
function draw(now){
  const dt = last ? (now - last) / 1000 : 0; last = now;
  if (auto){ z = Math.min(27, z + dt * 1.2); $('#z').value = z; $('#z_v').textContent = z.toFixed(1); if (z >= 27) { auto = false; $('#auto').textContent = T('▶ Auto-zoom'); } }
  const W = cv.width, H = cv.height, view = 10 ** z * 1.4, pxPerM = W / view;
  const bg = g.createRadialGradient(W/2, H/2, 20, W/2, H/2, W); bg.addColorStop(0, z > 6 ? '#2a1f5c' : '#DAF0FF'); bg.addColorStop(1, z > 6 ? '#0b0820' : '#FFF8EC');
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  if (z > 6){ stars.forEach(s => { g.fillStyle = 'rgba(255,255,255,' + (0.3 + s[2] * 0.7) + ')'; g.fillRect(s[0] * W, s[1] * H, 2, 2); }); }
  focus = null; let best = 99;
  OBJ.forEach(o => { const d = Math.abs(Math.log10(o[1]) - z); if (d < best){ best = d; focus = o; } });
  OBJ.slice().reverse().forEach(o => { const r = o[1] * pxPerM / 2; if (r < 2 || r > 4000) return;
    g.beginPath(); g.arc(W/2, H/2 + (o === focus ? 0 : 0), r, 0, 7); g.lineWidth = o === focus ? 4 : 2;
    g.strokeStyle = o === focus ? '#FFC83D' : 'rgba(255,255,255,.5)'; if (z <= 6) g.strokeStyle = o === focus ? INK : 'rgba(27,23,54,.35)';
    g.fillStyle = o[2] + (o === focus ? '66' : '22'); g.fill(); g.stroke();
    if (r > 14 && r < 600){ g.fillStyle = z > 6 ? '#fff' : INK; g.font = 'bold 13px system-ui'; g.textAlign = 'center'; g.fillText(T(o[0]), W/2, H/2 - r - 8); } });
  // focus card
  g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.roundRect(14, 14, 330, 92, 14); g.fill(); g.stroke();
  g.fillStyle = INK; g.textAlign = 'left'; g.font = 'bold 20px system-ui'; g.fillText(T(focus[0]), 28, 44);
  g.font = '14px system-ui'; g.fillText(T('Size ≈ ') + sci(focus[1]) + ' m', 28, 68); g.fillText(T('Light crosses it in ') + lt(focus[1]), 28, 90);
  // scale bar
  g.fillStyle = z > 6 ? '#fff' : INK; g.fillRect(W - 200, H - 30, 150, 6); g.font = 'bold 13px system-ui'; g.textAlign = 'center';
  g.fillText(T('≈ ') + sci(150 / pxPerM) + ' m', W - 125, H - 38);
  readouts([['View width', sci(view) + ' m'], ['Power of ten', z.toFixed(1)], ['Highlighted', focus[0]], ['Recorded', ROWS.length]]);
  requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
""")
