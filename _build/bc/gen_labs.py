"""Builds Mr Zocchi's own BC virtual labs (single self-contained HTML files in static/learn/)."""
import glob, importlib.util, os, html

SITE = "/home/claude/mrzocchi"

CSS = r"""
@font-face{font-family:"Bricolage Grotesque";src:url(/fonts/bricolage.woff2) format("woff2");font-weight:200 800;font-display:swap}
@font-face{font-family:"Atkinson Hyperlegible";src:url(/fonts/atkinson-400.woff2) format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:"Atkinson Hyperlegible";src:url(/fonts/atkinson-700.woff2) format("woff2");font-weight:700;font-display:swap}
:root{--ink:#1B1736;--paper:#FFF8EC;--card:#fff;--sun:#FFC83D;--coral:#FF4F6D;--grape:#7B5CFF;--sky:#2FA8FF;--mint:#14B89A;--tang:#FF8A3D;--muted:#5A5475;--c:VAR_COLOR;
--fd:"Bricolage Grotesque","Avenir Next","Segoe UI",system-ui,sans-serif;--fb:"Atkinson Hyperlegible","Segoe UI",system-ui,sans-serif}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:var(--fb);color:var(--ink);background:var(--paper) radial-gradient(rgba(27,23,54,.09) 1.5px,transparent 1.5px);background-size:22px 22px;min-height:100vh}
h1,h2,h3{font-family:var(--fd);font-weight:800;letter-spacing:-.01em}
button,select,input{font-family:inherit}
.lab-head{display:flex;align-items:center;gap:1rem;padding:.6rem 1.2rem;background:var(--c);border-bottom:3px solid var(--ink)}
.back{font-weight:700;font-size:.85rem;text-decoration:none;color:var(--ink);background:#fff;border:2px solid var(--ink);border-radius:999px;padding:.3rem .8rem;box-shadow:2px 2px 0 var(--ink)}
.lab-title{display:flex;align-items:center;gap:.7rem}
.lab-emoji{font-size:1.7rem;width:50px;height:50px;display:grid;place-items:center;background:#fff;border:3px solid var(--ink);border-radius:50%;box-shadow:3px 3px 0 var(--ink)}
.lab-title h1{font-size:1.55rem;line-height:1.05;color:var(--ink)}
.lab-title p{font-weight:700;font-size:.8rem;opacity:.85}
.head-right{margin-left:auto;display:flex;gap:.5rem;align-items:center}
.lang-toggle{display:flex;align-items:center;gap:2px;padding:3px;border:2px solid var(--ink);border-radius:999px;background:#fff}.lang-btn{display:flex;align-items:center;border:0;background:none;padding:.3rem .45rem;border-radius:999px;font:700 .72rem var(--fb);color:var(--muted);cursor:pointer}.lang-btn-active{background:var(--sun);color:var(--ink)}.lang-flag{font-size:1rem;line-height:1}.lang-label{display:none}
.pill{font-family:var(--fd);font-weight:800;font-size:.85rem;border:2px solid var(--ink);border-radius:999px;padding:.35rem .85rem;background:#fff;box-shadow:2px 2px 0 var(--ink);cursor:pointer;color:var(--ink);text-decoration:none}
.pill:hover{transform:translate(-1px,-1px);box-shadow:3px 3px 0 var(--ink)}
.lab-main{display:grid;grid-template-columns:minmax(0,1fr) 380px;gap:1rem;padding:1rem 1.2rem;max-width:1440px;margin:0 auto}
.card{background:var(--card);border:3px solid var(--ink);border-radius:18px;box-shadow:5px 5px 0 var(--ink);padding:.9rem}
.card h2{font-size:1.05rem;margin-bottom:.55rem}
.stage{position:relative;padding:.6rem}
.stage canvas{display:block;width:100%;height:auto;border-radius:12px;background:#fdfbff}
.readouts{display:flex;flex-wrap:wrap;gap:.45rem;margin-top:.6rem}
.ro{font-family:var(--fd);font-weight:800;font-size:.95rem;padding:.3rem .75rem;border:2px solid var(--ink);border-radius:12px;background:#FFF0C2}
.ro:nth-child(2){background:#D3F6EC}.ro:nth-child(3){background:#DAF0FF}.ro:nth-child(4){background:#FFDDE3}.ro:nth-child(5){background:#E9E3FF}
.side{display:flex;flex-direction:column;gap:1rem}
.ctl{margin-bottom:.65rem}
.ctl label{display:flex;justify-content:space-between;font-weight:700;font-size:.88rem;margin-bottom:.2rem}
.ctl label b{font-family:var(--fd)}
.ctl input[type=range]{width:100%;accent-color:var(--c)}
.ctl select{width:100%;padding:.35rem .5rem;border:2px solid var(--ink);border-radius:10px;background:#fff;font-weight:700}
.seg{display:flex;flex-wrap:wrap;gap:.3rem}
.seg button{flex:1;padding:.35rem .4rem;border:2px solid var(--ink);border-radius:10px;background:#fff;font-weight:700;font-size:.8rem;cursor:pointer}
.seg button.on{background:var(--c);color:var(--ink)}
.btns{display:flex;flex-wrap:wrap;gap:.4rem;margin-top:.4rem}
.btn{flex:1;font-family:var(--fd);font-weight:800;font-size:.92rem;padding:.5rem .6rem;border:2px solid var(--ink);border-radius:999px;background:var(--sun);box-shadow:2px 2px 0 var(--ink);cursor:pointer;color:var(--ink)}
.btn:hover{transform:translate(-1px,-1px);box-shadow:3px 3px 0 var(--ink)}
.btn:active{transform:translate(1px,1px);box-shadow:0 0 0 var(--ink)}
.btn.go{background:var(--mint)}.btn.rec{background:var(--sky)}.btn.stop{background:var(--coral)}.btn.ghost{background:#fff}
.tblwrap{max-height:170px;overflow:auto;border:2px solid var(--ink);border-radius:10px}
table{width:100%;border-collapse:collapse;font-size:.82rem}
th{position:sticky;top:0;background:var(--c);font-family:var(--fd);text-align:left;padding:.3rem .4rem;border-bottom:2px solid var(--ink)}
td{padding:.25rem .4rem;border-bottom:1px dashed #ccc}
tr:nth-child(even) td{background:#FFF9F0}
.empty td{color:var(--muted);font-style:italic}
#gr{width:100%;height:auto;border:2px solid var(--ink);border-radius:10px;background:#fff}
.task{max-width:1440px;margin:0 auto 1.5rem;width:calc(100% - 2.4rem)}
.task-grid{display:grid;grid-template-columns:1.2fr 1fr;gap:1rem}
.task .q{font-family:var(--fd);font-weight:800;font-size:1.1rem;background:#FFF0C2;border:2px solid var(--ink);border-radius:12px;padding:.5rem .75rem;margin-bottom:.6rem}
.task ol,.task ul{margin-left:1.3rem;line-height:1.55}
.task li{margin:.15rem 0}
.task .think{background:#E9E3FF;border:2px dashed var(--ink);border-radius:12px;padding:.6rem .8rem}
.task .think h3{font-size:.95rem;margin-bottom:.3rem}
.tag{display:inline-block;font-size:.7rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;border:2px solid var(--ink);border-radius:999px;padding:.1rem .5rem;background:#fff;margin-right:.3rem}
.note{font-size:.78rem;color:var(--muted);margin-top:.4rem}
@media (max-width:1000px){.lab-main{grid-template-columns:1fr}.task-grid{grid-template-columns:1fr}}
"""

SHARED_JS = r"""
const $ = s => document.querySelector(s);
if (!window.T) window.T = s => s;
const PAL = ['#FFC83D','#FF4F6D','#14B89A','#2FA8FF','#7B5CFF','#FF8A3D'];
const INK = '#1B1736';
let ROWS = [];
function fmt(v){ return (typeof v === 'number') ? Number.isInteger(v) ? String(v) : (Math.abs(v) >= 100 ? v.toFixed(0) : Math.abs(v) >= 10 ? v.toFixed(1) : v.toFixed(2)) : v; }
function renderTable(){
  const tb = $('#tbl tbody');
  if (!ROWS.length){ tb.innerHTML = '<tr class="empty"><td colspan="'+COLS.length+'">'+T('No results yet — press ➕ Record.')+'</td></tr>'; drawGraph(); return; }
  tb.innerHTML = ROWS.map(r => '<tr>' + r.map(v => '<td>'+(typeof v === 'string' ? T(v) : fmt(v))+'</td>').join('') + '</tr>').join('');
  const w = $('.tblwrap'); w.scrollTop = w.scrollHeight;
  drawGraph();
}
function record(vals){ ROWS.push(vals); renderTable(); }
function readouts(items){ $('#readouts').innerHTML = items.map(([k,v]) => '<span class="ro">'+T(k)+': '+(typeof v === 'string' ? T(v) : v)+'</span>').join(''); }
function drawGraph(){
  const c = $('#gr'), g = c.getContext('2d'), W = c.width, H = c.height, L = 46, B = 34, TP = 14, R = 10;
  g.clearRect(0,0,W,H); g.font = '11px system-ui'; g.fillStyle = INK; g.strokeStyle = INK;
  g.lineWidth = 2; g.beginPath(); g.moveTo(L,TP); g.lineTo(L,H-B); g.lineTo(W-R,H-B); g.stroke();
  g.textAlign = 'center'; g.fillText(T(COLS[GX]), (L+W-R)/2, H-6);
  g.save(); g.translate(12,(TP+H-B)/2); g.rotate(-Math.PI/2); g.fillText(T(COLS[GY]),0,0); g.restore();
  if (!ROWS.length) { g.fillStyle = '#999'; g.fillText(T('Your graph appears here'), (L+W)/2, H/2); return; }
  const ys = ROWS.map(r => +r[GY]); const ymax = Math.max(...ys, 0) * 1.15 || 1; const ymin = Math.min(0, ...ys) * 1.15;
  const numeric = ROWS.every(r => typeof r[GX] === 'number');
  const py = v => H-B - (v - ymin) / (ymax - ymin) * (H-B-TP);
  g.textAlign = 'right'; g.fillStyle = INK;
  for (let i = 0; i <= 4; i++){ const v = ymin + (ymax-ymin)*i/4; g.fillText(fmt(+v.toFixed(2)), L-4, py(v)+4); g.strokeStyle='#eee'; g.lineWidth=1; g.beginPath(); g.moveTo(L,py(v)); g.lineTo(W-R,py(v)); g.stroke(); }
  if (numeric){
    const xs = ROWS.map(r => r[GX]); let xmin = Math.min(...xs), xmax = Math.max(...xs); if (xmin === xmax){ xmin -= 1; xmax += 1; }
    const px = v => L + 10 + (v - xmin) / (xmax - xmin) * (W-R-L-20);
    g.textAlign = 'center'; g.fillStyle = INK;
    [xmin, (xmin+xmax)/2, xmax].forEach(v => g.fillText(fmt(+v.toFixed(2)), px(v), H-B+14));
    const pts = ROWS.map(r => [px(r[GX]), py(+r[GY])]).sort((a,b) => a[0]-b[0]);
    g.strokeStyle = PAL[4]; g.lineWidth = 2; g.beginPath(); pts.forEach((p,i) => i ? g.lineTo(p[0],p[1]) : g.moveTo(p[0],p[1])); g.stroke();
    pts.forEach((p,i) => { g.fillStyle = PAL[i%6]; g.strokeStyle = INK; g.lineWidth = 1.5; g.beginPath(); g.arc(p[0],p[1],5,0,7); g.fill(); g.stroke(); });
  } else {
    const cats = [...new Set(ROWS.map(r => r[GX]))];
    const avg = cats.map(cn => { const v = ROWS.filter(r => r[GX] === cn).map(r => +r[GY]); return v.reduce((a,b)=>a+b,0)/v.length; });
    const bw = (W-R-L) / cats.length;
    cats.forEach((cn,i) => { const x = L + i*bw + bw*.15, y = py(avg[i]);
      g.fillStyle = PAL[i%6]; g.strokeStyle = INK; g.lineWidth = 2; g.fillRect(x, y, bw*.7, py(0)-y); g.strokeRect(x, y, bw*.7, py(0)-y);
      g.fillStyle = INK; g.textAlign = 'center'; g.fillText(T(String(cn)).slice(0,14), x + bw*.35, H-B+14); });
    g.fillStyle = '#777'; g.textAlign = 'right'; g.fillText(T('bars = averages'), W-R, TP+8);
  }
}
function csv(){
  const txt = [COLS.join(',')].concat(ROWS.map(r => r.join(','))).join('\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], {type:'text/csv'})); a.download = document.title.split('|')[0].trim().replace(/\s+/g,'_') + '_results.csv'; a.click();
}
function seg(id, cb){ document.querySelectorAll('#'+id+' button').forEach(b => b.onclick = () => { document.querySelectorAll('#'+id+' button').forEach(x => x.classList.remove('on')); b.classList.add('on'); cb(b.dataset.v); }); }
function rng(id, cb, f){ const el = $('#'+id), out = $('#'+id+'_v'); const up = () => { if (out) out.textContent = f ? f(+el.value) : el.value; cb(+el.value); }; el.oninput = up; up(); }
window.addEventListener('DOMContentLoaded', () => {
  const head = () => $('#tbl thead').innerHTML = '<tr>' + COLS.map(c => '<th>'+T(c)+'</th>').join('') + '</tr>'; head();
  document.addEventListener('sitelangchange', () => { head(); renderTable(); });
  $('#clr').onclick = () => { ROWS = []; renderTable(); };
  $('#csv').onclick = csv;
  renderTable();
});
"""

SHELL = """<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title} | Mr Zocchi Virtual Lab</title><meta name="description" content="{desc}">
<link rel="icon" href="/images/logo.svg"><style>{css}</style><script src="/js/i18n.js" defer></script></head>
<body>
<header class="lab-head">
  <a class="back" href="{back}">← {backlabel}</a>
  <div class="lab-title"><span class="lab-emoji">{emoji}</span><div><h1>{title}</h1><p>{tag}</p></div></div>
  <div class="head-right"><a class="pill" href="#task">🎯 Task</a></div>
</header>
<main class="lab-main">
  <section class="card stage"><canvas id="cv" width="{cw}" height="{ch}"></canvas><div class="readouts" id="readouts"></div></section>
  <aside class="side">
    <div class="card"><h2>🎛️ Controls</h2>{controls}</div>
    <div class="card"><h2>📋 Results</h2><div class="tblwrap"><table id="tbl"><thead></thead><tbody></tbody></table></div>
      <div class="btns"><button class="btn rec" id="rec">➕ Record</button><button class="btn ghost" id="clr">🗑️ Clear</button><button class="btn ghost" id="csv">⬇ CSV</button></div></div>
    <div class="card"><h2>📈 Graph</h2><canvas id="gr" width="360" height="190"></canvas></div>
  </aside>
</main>
<section class="card task" id="task">
  <h2>🎯 Your task</h2>
  <div class="task-grid">
    <div><p class="q">❓ {question}</p>
      <p><span class="tag">Change</span>{iv} &nbsp; <span class="tag">Measure</span>{dv} &nbsp; <span class="tag">Keep the same</span>{cv}</p>
      <ol style="margin-top:.5rem">{steps}</ol></div>
    <div class="think"><h3>🤔 Think about it</h3><ul>{think}</ul><p class="note">{note}</p></div>
  </div>
</section>
<script>
const COLS = {cols}; const GX = {gx}, GY = {gy};
{shared}
{js}
</script>
</body></html>
"""


def build_all():
    out = []
    for f in sorted(glob.glob("/home/claude/bcbuild/labs/*.py")):
        spec = importlib.util.spec_from_file_location(os.path.basename(f)[:-3], f)
        m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
        L = m.LAB
        page = SHELL.format(
            title=html.escape(L["title"]), desc=html.escape(L["desc"]), css=CSS.replace("VAR_COLOR", L["color"]),
            back=L.get("back", "/"), backlabel=L.get("backlabel", "mrzocchi.com"), emoji=L["emoji"], tag=html.escape(L["tag"]),
            cw=L.get("cw", 760), ch=L.get("ch", 440), controls=L["controls"],
            question=html.escape(L["question"]), iv=html.escape(L["iv"]), dv=html.escape(L["dv"]), cv=html.escape(L["cv"]),
            steps="".join(f"<li>{html.escape(s)}</li>" for s in L["steps"]),
            think="".join(f"<li>{html.escape(s)}</li>" for s in L["think"]), note=html.escape(L.get("note", "")),
            cols=repr(L["cols"]).replace("'", '"'), gx=L["gx"], gy=L["gy"], shared=SHARED_JS, js=L["js"])
        path = f"{SITE}/static/learn/{L['file']}"
        import os, sys
        if os.path.exists(path) and "lab-chrome" in open(path, encoding="utf-8").read() and "--force" not in sys.argv:
            print("skip (hand-polished; use --force to overwrite)", L["file"])
        else:
            open(path, "w", encoding="utf-8").write(page)
        out.append((L["unit"], "/learn/" + L["file"], L["emoji"], L["title"], L["question"]))
        print("lab", L["file"])
    return out


if __name__ == "__main__":
    build_all()
