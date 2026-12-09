from gen_pdf import *
from practicals import P


def practical_path(u):
    return f"/worksheets/bc/G{u['grade']}_U{u['num']}_Practical_{slugify(P[u['code']]['title'])}.pdf"


def table(d, headers, rows, colw, rowh=22):
    c = d.c
    d.need(rowh * (len(rows) + 1) + 6)
    x0 = M
    c.setStrokeColor(black); c.setLineWidth(1)
    y = d.y
    c.setFillColor(HexColor("#EEEEEE")); c.rect(x0, y - rowh, sum(colw), rowh, stroke=1, fill=1)
    c.setFillColor(black); c.setFont("Helvetica-Bold", 9.5)
    x = x0
    for h, w in zip(headers, colw):
        lines = simpleSplit(clean(h), "Helvetica-Bold", 9.5, w - 6)
        for k, ln in enumerate(lines[:2]):
            c.drawString(x + 3, y - 9 - k * 10 + (5 if len(lines) == 1 else 0) - 2, ln)
        c.line(x, y, x, y - rowh * (len(rows) + 1)); x += w
    c.line(x, y, x, y - rowh * (len(rows) + 1))
    y -= rowh
    c.setFont("Helvetica", 10)
    for r in rows:
        c.line(x0, y, x0 + sum(colw), y)
        c.drawString(x0 + 4, y - 15, clean(r))
        y -= rowh
    c.line(x0, y, x0 + sum(colw), y)
    d.y = y - 10


def graph_grid(d, xl, yl, h=250):
    c = d.c
    d.need(h + 40)
    gx, gy, gw = M + 30, d.y - h - 10, W - 2 * M - 40
    c.setStrokeColor(HexColor("#BBBBBB")); c.setLineWidth(0.4)
    step = 10
    for i in range(0, int(gw) + 1, step):
        c.setLineWidth(0.9 if i % 50 == 0 else 0.35); c.line(gx + i, gy, gx + i, gy + h)
    for j in range(0, int(h) + 1, step):
        c.setLineWidth(0.9 if j % 50 == 0 else 0.35); c.line(gx, gy + j, gx + gw, gy + j)
    c.setFillColor(black); c.setFont("Helvetica-Bold", 9.5)
    c.drawCentredString(gx + gw / 2, gy - 14, clean(xl))
    c.saveState(); c.translate(gx - 14, gy + h / 2); c.rotate(90); c.drawCentredString(0, 0, clean(yl)); c.restoreState()
    c.setFont("Helvetica", 9); c.drawString(gx, gy + h + 4, "Title: ______________________________________________")
    d.y = gy - 26


def practical_sheet(u, crit_c_levels, path):
    p = P[u["code"]]
    d = Doc(path, f"Practical: {p['title']}", f"Grade {u['grade']} Science  |  Unit {u['num']}: {u['short']}  |  Criteria B & C", u["color"], bw=True, fillable=False)
    d.box(34 + 14 * len(simpleSplit(clean(p["background"]), "Helvetica", 10, W - 2 * M - 10)))
    d.y -= 4
    d.para("Background", font="Helvetica-Bold", size=10, indent=10)
    d.para(p["background"], size=10, indent=10)
    d.y -= 18
    d.section("1", "Research question")
    d.para(p["question"], font="Helvetica-Bold", size=11.5)
    d.y -= 10
    d.section("2", "Variables")
    for lab, val in [("Independent variable (I change):", p["iv"]), ("Dependent variable (I measure):", p["dv"]), ("Control variables (I keep the same):", p["cv"])]:
        d.para(lab, font="Helvetica-Bold", size=10)
        d.para(val, size=10, indent=12)
    d.y -= 8
    d.section("3", "Hypothesis", "If ... then ... because ... (use science to explain your prediction)")
    d.text_field("x", h=60)
    d.section("4", "Equipment")
    for e in p["equipment"]:
        d.need(16); d.c.rect(M + 4, d.y - 11, 9, 9); d.para(e, size=10.5, indent=20)
    d.y -= 8
    d.section("5", "Safety")
    for s_ in p["safety"]:
        d.para("!  " + s_, size=10.5, indent=6)
    d.section("6", "Method")
    for i, m in enumerate(p["method"], 1):
        d.para(f"{i}.  {m}", size=10.5, indent=6)
    d.y -= 8
    d.section("7", "Results", "Record raw data in the table. Include units in the headings.")
    lv = p["levels"]
    numeric = all(x.replace(".", "").isdigit() for x in lv)
    headers = [p["iv_unit"], "Trial 1", "Trial 2", "Trial 3", "Average"] if not p["title"].startswith("One Beaker") else [p["iv_unit"], "Mass recovered (g)", "Starting mass (g)", "% recovered", "Observations"]
    if p["title"].startswith("Camouflage"):
        headers = [p["iv_unit"], "Newspaper moths", "Coloured moths", "% newspaper", "% coloured"]
    colw = [150] + [(W - 2 * M - 150) / 4] * 4
    table(d, headers, lv, colw)
    d.para("Observations:", font="Helvetica-Bold", size=10)
    d.text_field("x", h=40)
    d.need(340)
    d.section("8", "Graph", "Choose a line graph (continuous data) or a bar chart (categories). Label axes with units.")
    graph_grid(d, p["iv_unit"], p["dv_unit"])
    d.y -= 8
    d.section("9", "Analysis (Criterion C)")
    for i, q in enumerate(p["analysis"], 1):
        d.para(f"{i}. {q}", font="Helvetica-Bold", size=10.5)
        d.text_field("x", h=60)
    d.section("10", "Evaluation (Criterion C)")
    for i, q in enumerate(p["evaluate"], 1):
        d.para(f"{i}. {q}", font="Helvetica-Bold", size=10.5)
        d.text_field("x", h=60)
    d.section("11", "Conclusion", "Answer the research question using your data.")
    d.text_field("x", h=80)
    d.section("C", "Criterion C self-check", "Tick the level that best describes your work.")
    for lv_ in crit_c_levels:
        d.need(20); d.c.rect(M + 4, d.y - 11, 9, 9)
        d.para(f"{lv_['range']}:  {lv_['descriptor']}", size=10, indent=20)
    d.save()
