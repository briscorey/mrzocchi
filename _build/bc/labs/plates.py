LAB = dict(file="plate-boundaries.html", unit="G8_U4", color="#FF8A3D", emoji="🌋",
title="Plate Boundaries Lab", tag="Grade 8 Science · Plate Tectonics · Boundaries",
desc="Watch plates move apart, collide and slide past each other over millions of years.",
question="How does the speed of plate movement affect how far plates move over geological time?",
iv="Plate speed (cm per year) and time (millions of years)", dv="Distance moved (km)", cv="Type of boundary, same starting position",
steps=["Choose Divergent. Set the speed to 2 cm/year.","Press ▶ Play and stop at 1, 2, 5 and 10 million years. Press ➕ Record each time.","Repeat with a speed of 5 cm/year and then 10 cm/year.","Explore the other boundaries. Notice where earthquakes (★) and volcanoes form."],
think=["Describe the relationship between time and distance moved. Is it linear?","At 5 cm/year, how far would a plate move in 100 million years?","Why do volcanoes form at ocean–continent convergent boundaries but not at transform boundaries?","Which boundary type is closest to BC, and what hazards does it cause?"],
note="Distance (km) = speed (cm/yr) × time (years) ÷ 100 000. Real plates move about 1–10 cm per year.",
cols=["Boundary", "Speed (cm/yr)", "Time (Myr)", "Distance moved (km)"], gx=2, gy=3,
controls="""
<div class="ctl"><label>Boundary type</label><div class="seg" id="bt"><button class="on" data-v="Divergent">↔ Divergent</button><button data-v="Ocean–continent">⤵ Ocean–continent</button><button data-v="Continent–continent">⛰ Cont.–cont.</button><button data-v="Transform">⇅ Transform</button></div></div>
<div class="ctl"><label>Plate speed <b><span id="sp_v"></span> cm/yr</b></label><input type="range" id="sp" min="1" max="10" step="1" value="2"></div>
<div class="ctl"><label>Time <b><span id="tm_v"></span> million years</b></label><input type="range" id="tm" min="0" max="10" step="0.1" value="0"></div>
<div class="btns"><button class="btn go" id="play">▶ Play</button><button class="btn ghost" id="rst">↺ Reset</button></div>""",
js=r"""
const cv = $('#cv'), g = cv.getContext('2d');
let bt = 'Divergent', sp = 2, tm = 0, playing = false, last = 0, quakes = [];
seg('bt', v => { bt = v; quakes = []; }); rng('sp', v => sp = v); rng('tm', v => tm = v, v => v.toFixed(1));
$('#play').onclick = () => { playing = !playing; $('#play').textContent = T(playing ? '⏸ Pause' : '▶ Play'); if (tm >= 10) setT(0); };
$('#rst').onclick = () => { setT(0); playing = false; $('#play').textContent = T('▶ Play'); quakes = []; };
function setT(v){ tm = v; $('#tm').value = v; $('#tm_v').textContent = v.toFixed(1); }
function dist(){ return sp * tm * 1e6 / 1e5; }
$('#rec').onclick = () => record([bt, sp, +tm.toFixed(1), +dist().toFixed(0)]);
function block(x, y, w, h, fill){ g.fillStyle = fill; g.strokeStyle = INK; g.lineWidth = 3; g.fillRect(x, y, w, h); g.strokeRect(x, y, w, h); }
function arrowH(x, y, d){ g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y - 6); g.lineTo(x + d * 30, y - 6); g.lineTo(x + d * 30, y - 13); g.lineTo(x + d * 46, y); g.lineTo(x + d * 30, y + 13); g.lineTo(x + d * 30, y + 6); g.lineTo(x, y + 6); g.closePath(); g.fill(); g.stroke(); }
function quake(x, y){ if (Math.random() < 0.08 && playing) quakes.push([x + (Math.random() - .5) * 40, y + Math.random() * 60, 1]); }
function draw(now){
  const dt = last ? (now - last) / 1000 : 0; last = now;
  if (playing){ setT(Math.min(10, tm + dt * 1)); if (tm >= 10){ playing = false; $('#play').textContent = T('▶ Play'); } }
  const W = cv.width, H = cv.height, d = dist(), px = Math.min(d / 1000 * 260, 300);
  g.clearRect(0, 0, W, H); g.fillStyle = '#DAF0FF'; g.fillRect(0, 0, W, 150);
  // mantle
  const m = g.createLinearGradient(0, 230, 0, H); m.addColorStop(0, '#FF8A3D'); m.addColorStop(1, '#c2410c'); g.fillStyle = m; g.fillRect(0, 230, W, H - 230);
  g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3;
  for (let i = 0; i < 4; i++){ g.beginPath(); g.ellipse(190 + i * 130, 350, 55, 40, 0, 0, 7); g.stroke(); }
  g.fillStyle = '#fff'; g.font = 'bold 13px system-ui'; g.textAlign = 'left'; g.fillText(T('Mantle convection currents'), 14, H - 14);
  const cx = W / 2;
  if (bt === 'Divergent'){
    g.fillStyle = '#2FA8FF'; g.fillRect(0, 120, W, 40);
    const gap = 20 + px;
    for (let k = 0; k < gap / 2; k += 14){ g.fillStyle = (Math.floor(k / 14) % 2) ? '#7B5CFF' : '#E9E3FF'; g.fillRect(cx - k - 14, 160, 14, 70); g.fillRect(cx + k, 160, 14, 70); }
    block(0, 160, cx - gap / 2, 70, '#8d7b68'); block(cx + gap / 2, 160, W - cx - gap / 2, 70, '#8d7b68');
    g.fillStyle = '#FF4F6D'; g.beginPath(); g.moveTo(cx - 18, 230); g.quadraticCurveTo(cx, 120, cx + 18, 230); g.fill();
    arrowH(cx - gap / 2 - 70, 195, -1); arrowH(cx + gap / 2 + 70, 195, 1); quake(cx, 165);
    g.fillStyle = INK; g.font = 'bold 15px system-ui'; g.textAlign = 'center'; g.fillText(T('Mid-ocean ridge: new crust forms (magnetic stripes)'), cx, 108);
  } else if (bt === 'Ocean–continent'){
    g.fillStyle = '#2FA8FF'; g.fillRect(0, 120, cx, 40);
    const sx = cx - 40 + Math.min(px * 0.3, 80);
    block(0, 160, sx, 50, '#5a6b8c');
    g.fillStyle = '#5a6b8c'; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(sx, 160); g.lineTo(sx + 150, 290); g.lineTo(sx + 120, 320); g.lineTo(sx, 210); g.closePath(); g.fill(); g.stroke();
    block(cx - 20, 130, W - cx + 20, 100, '#8d7b68');
    const vh = 30 + Math.min(px * 0.25, 70); g.fillStyle = '#6b5b4b'; g.beginPath(); g.moveTo(cx + 120, 130); g.lineTo(cx + 170, 130 - vh); g.lineTo(cx + 220, 130); g.fill(); g.stroke();
    g.fillStyle = '#FF4F6D'; g.beginPath(); g.moveTo(cx + 160, 130 - vh); g.lineTo(cx + 180, 130 - vh); g.lineTo(cx + 175, 300); g.lineTo(cx + 165, 300); g.fill();
    if (playing && Math.random() < .3){ g.fillStyle = '#999'; g.beginPath(); g.arc(cx + 170 + Math.random() * 30, 100 - vh - Math.random() * 30, 8, 0, 7); g.fill(); }
    arrowH(120, 185, 1); arrowH(W - 120, 180, -1); quake(cx + 40, 200);
    g.fillStyle = INK; g.font = 'bold 15px system-ui'; g.textAlign = 'center'; g.fillText(T('Ocean plate subducts → trench, earthquakes and volcanoes (like Cascadia, BC)'), cx, 30);
  } else if (bt === 'Continent–continent'){
    const mh = 20 + Math.min(px * 0.45, 140);
    block(0, 160, cx, 70, '#8d7b68'); block(cx, 160, W - cx, 70, '#a08a70');
    g.fillStyle = '#6b5b4b'; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(cx - 160, 160);
    for (let i = 0; i <= 8; i++){ g.lineTo(cx - 160 + i * 40, 160 - mh * (i % 2 ? 1 : 0.6) * Math.sin(i / 8 * Math.PI)); } g.lineTo(cx + 160, 160); g.fill(); g.stroke();
    g.fillStyle = '#fff'; g.beginPath(); g.moveTo(cx - 20, 160 - mh * 0.95); g.lineTo(cx, 160 - mh * 1.0); g.lineTo(cx + 20, 160 - mh * 0.95); g.fill();
    arrowH(140, 195, 1); arrowH(W - 140, 195, -1); quake(cx, 175);
    g.fillStyle = INK; g.font = 'bold 15px system-ui'; g.textAlign = 'center'; g.fillText(T('Crust crumples upward into high mountains (like the Himalayas)'), cx, 30);
  } else {
    g.fillStyle = '#c9b79c'; g.fillRect(0, 40, W, 380);
    const off = Math.min(px, 300);
    block(40, 60, W - 80, 170, '#b9a47f'); block(40, 230, W - 80, 170, '#a3906d');
    g.strokeStyle = '#2FA8FF'; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - off / 2, 60); g.lineTo(cx - off / 2, 230); g.stroke(); g.beginPath(); g.moveTo(cx + off / 2, 230); g.lineTo(cx + off / 2, 400); g.stroke();
    g.strokeStyle = '#FF4F6D'; g.setLineDash([12, 8]); g.lineWidth = 4; g.beginPath(); g.moveTo(40, 230); g.lineTo(W - 40, 230); g.stroke(); g.setLineDash([]);
    arrowH(150, 140, -1); arrowH(W - 150, 320, 1); quake(cx, 200);
    g.fillStyle = INK; g.font = 'bold 15px system-ui'; g.textAlign = 'center'; g.fillText(T('View from above: a river is offset as plates slide past (like the Queen Charlotte Fault)'), cx, 28);
  }
  quakes = quakes.filter(q => (q[2] -= 0.02) > 0);
  quakes.forEach(q => { g.globalAlpha = q[2]; g.fillStyle = '#FFC83D'; g.strokeStyle = INK; g.lineWidth = 1.5; g.font = 'bold 22px system-ui'; g.textAlign = 'center'; g.fillText(T('★'), q[0], q[1]); g.strokeText('★', q[0], q[1]); g.globalAlpha = 1; });
  readouts([['Boundary', bt], ['Speed', sp + ' cm/yr'], ['Time', tm.toFixed(1) + ' Myr'], ['Distance moved', d.toFixed(0) + ' km']]);
  requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
""")
