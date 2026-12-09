LAB = dict(file="greenhouse-climate.html", unit="G7_U4", color="#14B89A", emoji="🌡️",
title="Greenhouse Effect & Climate Lab", tag="Grade 7 Science · Earth & Climate · Greenhouse effect",
desc="A simple classroom model of how carbon dioxide and ice cover change Earth's average temperature.",
question="How does the amount of carbon dioxide in the air affect Earth's average temperature?",
iv="Carbon dioxide (parts per million, ppm)", dv="Change in global average temperature (°C)", cv="Sunlight, ice cover setting, feedbacks on or off",
steps=["Start at 280 ppm (before the Industrial Revolution) with ice cover at 10%. Press ➕ Record.","Increase CO₂ in steps: 350, 425 (about today), 560 (double), 700 and 1000 ppm. Record each.","Now keep CO₂ at 425 ppm and lower the ice cover. Record what happens.","Compare the ice-age setting (about 185 ppm) with today."],
think=["Describe the pattern: does each extra 100 ppm cause the same warming?","Explain why less ice makes the warming bigger (think about reflection and absorption).","Which human activities add CO₂? Which actions could reduce it?","This is a simple model. What important things does it leave out?"],
note="Simple model for learning only — not a forecast. It uses a warming of about 3 °C for each doubling of CO₂, a middle estimate from climate scientists.",
cols=["CO₂ (ppm)", "Ice cover (%)", "Feedbacks", "Temperature change (°C)", "Average temperature (°C)"], gx=0, gy=3,
controls="""
<div class="ctl"><label>Carbon dioxide <b><span id="co2_v"></span> ppm</b></label><input type="range" id="co2" min="180" max="1000" step="5" value="280"></div>
<div class="btns" style="margin:-.2rem 0 .6rem"><button class="btn ghost" data-p="185">🧊 Ice age</button><button class="btn ghost" data-p="280">🏭 1750</button><button class="btn ghost" data-p="425">📍 Today</button></div>
<div class="ctl"><label>Ice & snow cover <b><span id="ice_v"></span> %</b></label><input type="range" id="ice" min="0" max="20" step="1" value="10"></div>
<div class="ctl"><label>Feedbacks (water vapour, melting ice)</label><div class="seg" id="fb"><button class="on" data-v="On">✅ On</button><button data-v="Off">⛔ Off</button></div></div>""",
js=r"""
const cv = $('#cv'), g = cv.getContext('2d');
let co2 = 280, ice = 10, fb = 'On', T = 0;
rng('co2', v => co2 = v); rng('ice', v => ice = v); seg('fb', v => fb = v);
document.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { $('#co2').value = b.dataset.p; $('#co2').oninput(); });
function model(){ let dT = 3 * Math.log2(co2 / 280); if (fb === 'Off') dT *= 0.4; dT += (10 - ice) * 0.12 * (fb === 'On' ? 1 : 0.5); return dT; }
$('#rec').onclick = () => { const d = model(); record([co2, ice, fb, +d.toFixed(2), +(14 + d).toFixed(1)]); };
let t = 0;
function draw(){
  t += 0.016; const W = cv.width, H = cv.height, dT = model(); T += (dT - T) * 0.05;
  g.clearRect(0, 0, W, H);
  const sky = g.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#0b0820'); sky.addColorStop(0.55, '#2a1f5c'); sky.addColorStop(1, '#2a1f5c'); g.fillStyle = sky; g.fillRect(0, 0, W, H);
  // sun
  g.fillStyle = '#FFC83D'; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.arc(70, 70, 42, 0, 7); g.fill(); g.stroke();
  // atmosphere layer thickness by co2
  const thick = 30 + (co2 - 180) / 820 * 70;
  g.fillStyle = 'rgba(255,138,61,' + (0.12 + (co2 - 180) / 820 * 0.35) + ')'; g.fillRect(0, 300 - thick - 60, W, thick);
  g.fillStyle = '#fff'; g.font = 'bold 13px system-ui'; g.textAlign = 'right'; g.fillText(T('Greenhouse gases (CO₂ ') + co2 + ' ppm)', W - 12, 300 - thick - 66);
  // ground
  const groundY = 300; const warm = Math.max(-1, Math.min(1, T / 5));
  g.fillStyle = warm > 0 ? 'rgb(' + (90 + warm * 120) + ',140,80)' : 'rgb(90,' + (140 - warm * 40) + ',120)'; g.fillRect(0, groundY, W, H - groundY);
  g.fillStyle = '#2FA8FF'; g.fillRect(W * 0.55, groundY, W * 0.45, H - groundY);
  const iw = ice / 20 * W * 0.45; g.fillStyle = '#f4fbff'; g.strokeStyle = INK; g.lineWidth = 2; g.fillRect(W - iw, groundY, iw, 26); g.strokeRect(W - iw, groundY, iw, 26);
  g.fillStyle = INK; g.font = 'bold 12px system-ui'; g.textAlign = 'center'; if (iw > 40) g.fillText(T('ice'), W - iw / 2, groundY + 18);
  // sunlight rays in
  for (let i = 0; i < 6; i++){ const x = 160 + i * 95, p = (t * 0.6 + i * 0.17) % 1; const y = 40 + p * (groundY - 40);
    g.strokeStyle = '#FFC83D'; g.lineWidth = 4; g.beginPath(); g.moveTo(x - 40 * p, y - 40); g.lineTo(x - 40 * p - 0, y); g.stroke();
    g.fillStyle = '#FFC83D'; g.beginPath(); g.arc(x - 40 * p, y, 5, 0, 7); g.fill(); }
  // infrared out, fraction trapped
  const trapped = 0.25 + (co2 - 180) / 820 * 0.6;
  for (let i = 0; i < 8; i++){ const x = 120 + i * 80, p = (t * 0.5 + i * 0.13) % 1; const back = (i / 8) < trapped; const topY = 300 - thick - 60;
    let y = back ? (p < 0.5 ? groundY - p * 2 * (groundY - topY) : topY + (p - 0.5) * 2 * (groundY - topY)) : groundY - p * groundY;
    g.strokeStyle = back ? '#FF4F6D' : '#FF8FCB'; g.lineWidth = 3; g.beginPath();
    for (let k = 0; k < 26; k++){ const yy = y + k; g.lineTo(x + Math.sin((yy + t * 120) / 6) * 6, yy); } g.stroke(); }
  // thermometer
  const tx = 40, ty = 330; g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.roundRect(tx - 12, ty - 220, 24, 210, 12); g.fill(); g.stroke();
  const lvl = Math.max(0, Math.min(1, (T + 6) / 16)); g.fillStyle = '#FF4F6D'; g.fillRect(tx - 6, ty - 14 - lvl * 190, 12, lvl * 190 + 4);
  g.beginPath(); g.arc(tx, ty + 6, 18, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#fff'; g.font = 'bold 15px system-ui'; g.textAlign = 'left'; g.fillText((T >= 0 ? '+' : '') + T.toFixed(1) + ' °C', 68, ty - 20 - lvl * 190);
  g.fillStyle = '#fff'; g.font = 'bold 13px system-ui'; g.fillText(T('☀️ sunlight in'), 130, 120); g.fillStyle = '#FF8FCB'; g.fillText(T('〰 heat (infrared) escaping'), 420, 40); g.fillStyle = '#FF4F6D'; g.fillText(T('〰 heat trapped'), 420, 60);
  readouts([['CO₂', co2 + ' ppm'], ['Change', (dT >= 0 ? '+' : '') + dT.toFixed(2) + ' °C'], ['Average', (14 + dT).toFixed(1) + ' °C'], ['Ice cover', ice + ' %']]);
  requestAnimationFrame(draw);
}
draw();
""")
