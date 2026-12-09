LAB = dict(file="colour-light-lab.html", unit="G8_U3", color="#FFC83D", emoji="🎨",
title="Colour & Light Lab", tag="Grade 8 Science · Light & Waves · Colour",
desc="Mix red, green and blue light, and predict what colour objects look under coloured lights.",
question="What colour does an object appear under different coloured lights, and why?",
iv="Colour of the light shining on the object", dv="Colour the object appears and its brightness", cv="Same object, same light brightness",
steps=["In 'Mix light' mode, find the settings that make yellow, cyan, magenta and white.","Switch to 'Coloured objects'. Choose the red apple.","PREDICT the colour under each light, then select the light to test. Press ➕ Record each time.","Repeat for at least two more objects."],
think=["Why does the red apple look black under blue light?","Why does a white shirt look the colour of whatever light shines on it?","How do phone screens make millions of colours from only red, green and blue pixels?","Why do stage designers think carefully about coloured lights and costumes?"],
note="Objects reflect some colours of light and absorb the rest. We see the reflected light.",
cols=["Object", "Light", "Colour seen", "Brightness (%)"], gx=1, gy=3,
controls="""
<div class="ctl"><label>Mode</label><div class="seg" id="mode"><button class="on" data-v="mix">💡 Mix light</button><button data-v="obj">🍎 Coloured objects</button></div></div>
<div id="mixc">
<div class="ctl"><label>🔴 Red light <b><span id="r_v"></span>%</b></label><input type="range" id="r" min="0" max="100" value="100"></div>
<div class="ctl"><label>🟢 Green light <b><span id="gg_v"></span>%</b></label><input type="range" id="gg" min="0" max="100" value="100"></div>
<div class="ctl"><label>🔵 Blue light <b><span id="b_v"></span>%</b></label><input type="range" id="b" min="0" max="100" value="0"></div></div>
<div id="objc" style="display:none">
<div class="ctl"><label>Object</label><select id="ob"><option>🍎 Red apple</option><option>🍃 Green leaf</option><option>🍌 Yellow banana</option><option>👕 White T-shirt</option><option>👖 Blue jeans</option><option>🧢 Black cap</option></select></div>
<div class="ctl"><label>Light colour</label><select id="lt"><option>White</option><option>Red</option><option>Green</option><option>Blue</option><option>Yellow</option><option>Cyan</option><option>Magenta</option></select></div></div>""",
js=r"""
const cv = $('#cv'), g = cv.getContext('2d');
let mode = 'mix', R = 1, G = 1, B = 0, obj = '🍎 Red apple', light = 'White';
const REF = {'🍎 Red apple':[0.9,0.08,0.08], '🍃 Green leaf':[0.1,0.75,0.12], '🍌 Yellow banana':[0.95,0.85,0.1], '👕 White T-shirt':[0.95,0.95,0.95], '👖 Blue jeans':[0.1,0.2,0.8], '🧢 Black cap':[0.04,0.04,0.04]};
const LIGHT = {White:[1,1,1], Red:[1,0,0], Green:[0,1,0], Blue:[0,0,1], Yellow:[1,1,0], Cyan:[0,1,1], Magenta:[1,0,1]};
const NAMES = [['black',[0,0,0]],['white',[1,1,1]],['red',[1,0,0]],['green',[0,1,0]],['blue',[0,0,1]],['yellow',[1,1,0]],['cyan',[0,1,1]],['magenta',[1,0,1]],['dark red',[.45,0,0]],['dark green',[0,.4,0]],['dark blue',[0,0,.45]],['orange',[1,.55,0]],['olive',[.5,.5,0]],['grey',[.5,.5,.5]]];
function name(c){ const m = Math.max(...c); if (m < 0.12) return 'black'; let best = '', bd = 9; NAMES.forEach(([n, v]) => { const d = (c[0]-v[0])**2 + (c[1]-v[1])**2 + (c[2]-v[2])**2; if (d < bd){ bd = d; best = n; } }); return best; }
function css(c){ return 'rgb(' + c.map(v => Math.round(Math.min(1, v) * 255)).join(',') + ')'; }
seg('mode', v => { mode = v; $('#mixc').style.display = v === 'mix' ? '' : 'none'; $('#objc').style.display = v === 'obj' ? '' : 'none'; });
rng('r', v => R = v / 100); rng('gg', v => G = v / 100); rng('b', v => B = v / 100);
$('#ob').onchange = e => obj = e.target.value; $('#lt').onchange = e => light = e.target.value;
function seen(){ const r = REF[obj], l = LIGHT[light]; return [r[0]*l[0], r[1]*l[1], r[2]*l[2]]; }
$('#rec').onclick = () => { if (mode === 'mix'){ const c = [R, G, B]; record(['Light mix', 'R' + Math.round(R*100) + ' G' + Math.round(G*100) + ' B' + Math.round(B*100), name(c), Math.round((R + G + B) / 3 * 100)]); }
  else { const c = seen(); record([obj, light, name(c), Math.round((c[0] + c[1] + c[2]) / 3 * 100)]); } };
function draw(){
  const W = cv.width, H = cv.height; g.fillStyle = '#0b0820'; g.fillRect(0, 0, W, H);
  if (mode === 'mix'){
    g.globalCompositeOperation = 'lighter';
    [[R,[1,0,0],W/2-80,H/2-50],[G,[0,1,0],W/2+80,H/2-50],[B,[0,0,1],W/2,H/2+80]].forEach(([k, c, x, y]) => {
      const gr = g.createRadialGradient(x, y, 10, x, y, 150); gr.addColorStop(0, css(c.map(v => v * k))); gr.addColorStop(0.85, css(c.map(v => v * k))); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, 150, 0, 7); g.fill(); });
    g.globalCompositeOperation = 'source-over';
    g.fillStyle = '#fff'; g.font = 'bold 15px system-ui'; g.textAlign = 'left'; g.fillText('Additive mixing: overlapping light ADDS colours', 16, 28);
    const mix = [R, G, B];
    g.fillStyle = css(mix); g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.roundRect(W - 170, H - 90, 150, 70, 14); g.fill(); g.stroke();
    g.fillStyle = '#fff'; g.font = 'bold 13px system-ui'; g.fillText('All three together:', W - 170, H - 100);
    readouts([['Red', Math.round(R*100) + '%'], ['Green', Math.round(G*100) + '%'], ['Blue', Math.round(B*100) + '%'], ['Centre colour', name(mix)]]);
  } else {
    const l = LIGHT[light], c = seen();
    const beam = g.createLinearGradient(W/2, 40, W/2, 380); beam.addColorStop(0, css(l)); beam.addColorStop(1, 'rgba(0,0,0,0)');
    g.globalAlpha = 0.45; g.fillStyle = beam; g.beginPath(); g.moveTo(W/2 - 30, 40); g.lineTo(W/2 + 30, 40); g.lineTo(W/2 + 190, 400); g.lineTo(W/2 - 190, 400); g.fill(); g.globalAlpha = 1;
    g.fillStyle = '#555'; g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.roundRect(W/2 - 40, 14, 80, 34, 8); g.fill(); g.stroke();
    g.fillStyle = css(c); g.strokeStyle = '#ffffff55'; g.lineWidth = 3; g.beginPath(); g.arc(W/2, 290, 95, 0, 7); g.fill(); g.stroke();
    g.font = '60px system-ui'; g.textAlign = 'center'; g.globalAlpha = 0.25; g.fillText(obj.split(' ')[0], W/2, 312); g.globalAlpha = 1;
    // spectrum bars: light, reflectance, seen
    const lab = ['R', 'G', 'B'], cols = ['#ff3b3b', '#2bd46b', '#3b8bff'];
    [['Light in', l], ['Object reflects', REF[obj]], ['Light reaching eye', c]].forEach((row, i) => {
      g.fillStyle = '#fff'; g.font = 'bold 12px system-ui'; g.textAlign = 'left'; g.fillText(row[0], 16, 80 + i * 70);
      row[1].forEach((v, k) => { g.fillStyle = '#333'; g.fillRect(16 + k * 46, 88 + i * 70, 36, 34); g.fillStyle = cols[k]; g.fillRect(16 + k * 46, 88 + i * 70 + 34 * (1 - v), 36, 34 * v); g.fillStyle = '#fff'; g.fillText(lab[k], 30 + k * 46, 136 + i * 70); }); });
    g.fillStyle = '#fff'; g.font = 'bold 18px system-ui'; g.textAlign = 'center'; g.fillText(obj.slice(2) + ' under ' + light.toLowerCase() + ' light looks ' + name(c).toUpperCase(), W/2, H - 18);
    readouts([['Object', obj], ['Light', light], ['Looks', name(c)], ['Brightness', Math.round((c[0] + c[1] + c[2]) / 3 * 100) + '%']]);
  }
  requestAnimationFrame(draw);
}
draw();
""")
