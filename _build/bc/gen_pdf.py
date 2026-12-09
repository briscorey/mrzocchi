import random, re
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor, white, black
from reportlab.lib.utils import simpleSplit
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.cidfonts import UnicodeCIDFont
from common import *

for f in ["STSong-Light", "HYSMyeongJo-Medium", "HeiseiKakuGo-W5"]:
    pdfmetrics.registerFont(UnicodeCIDFont(f))
CJK = {"zh": "STSong-Light", "ko": "HYSMyeongJo-Medium", "ja": "HeiseiKakuGo-W5"}

W, H = A4
M = 40
FIELD_BG = HexColor("#E8F3FF")
INKC = HexColor(INK)


def clean(s):
    s = s.translate(str.maketrans("₀₁₂₃₄₅₆₇₈₉⁰⁴⁵⁶⁷⁸⁹", "01234567890456789")).replace("−", "-").replace("‑", "-")
    s = s.replace("→", "->").replace("≈", "~").replace("≠", "not =").replace("²", "2").replace("³", "3")
    out = []
    for ch in s:
        try:
            ch.encode("cp1252"); out.append(ch)
        except UnicodeEncodeError:
            pass
    return re.sub(r"\s+", " ", "".join(out)).strip()


class Doc:
    def __init__(self, path, title, subtitle, color, bw=False, fillable=True):
        self.c = canvas.Canvas(path, pagesize=A4)
        self.c.setTitle(clean(title)); self.c.setAuthor("Mr Zocchi"); self.c.setSubject(clean(subtitle))
        self.title, self.subtitle = clean(title), clean(subtitle)
        self.col = black if bw else HexColor(color)
        self.bw, self.fillable = bw, fillable
        self.page = 0
        self.fields = set()
        self.new_page(first=True)

    def fname(self, s):
        s = clean(s)[:110]
        base, k = s, 2
        while s in self.fields:
            s = f"{base} ({k})"; k += 1
        self.fields.add(s)
        return s

    def new_page(self, first=False):
        c = self.c
        if not first:
            self.footer(); c.showPage()
        self.page += 1
        if first:
            hh = 92
            if self.bw:
                c.setStrokeColor(black); c.setLineWidth(2); c.rect(M, H - M - hh, W - 2 * M, hh, stroke=1, fill=0)
                c.setFillColor(black)
            else:
                c.setFillColor(self.col); c.setStrokeColor(INKC); c.setLineWidth(2.5)
                c.roundRect(M, H - M - hh, W - 2 * M, hh, 14, stroke=1, fill=1)
                # dots
                c.setFillColor(HexColor("#FFFFFF")); c.setFillAlpha(0.25)
                for x in range(int(M + 10), int(W - M), 16):
                    for y in range(int(H - M - hh + 8), int(H - M), 16):
                        c.circle(x, y, 1.3, stroke=0, fill=1)
                c.setFillAlpha(1); c.setFillColor(INKC if self.col != HexColor("#7B5CFF") else white)
            c.setFont("Helvetica-Bold", 9); c.drawString(M + 16, H - M - 22, self.subtitle.upper())
            size = 22
            lines = simpleSplit(self.title, "Helvetica-Bold", size, W - 2 * M - 32)
            while len(lines) > 2:
                size -= 2; lines = simpleSplit(self.title, "Helvetica-Bold", size, W - 2 * M - 32)
            yy = H - M - 46
            c.setFont("Helvetica-Bold", size)
            for ln in lines:
                c.drawString(M + 16, yy, ln); yy -= size + 2
            self.y = H - M - hh - 16
            # name/class/date
            c.setFillColor(INKC); c.setFont("Helvetica-Bold", 10)
            x = M
            for lab, w in [("Name", 220), ("Class", 90), ("Date", 110)]:
                c.drawString(x, self.y - 12, lab + ":")
                tw = c.stringWidth(lab + ":", "Helvetica-Bold", 10) + 6
                if self.fillable:
                    c.acroForm.textfield(name=self.fname(lab), x=x + tw, y=self.y - 17, width=w - tw - 8, height=18,
                                         borderWidth=1, borderColor=HexColor("#9DC7F2"), fillColor=FIELD_BG, fontSize=10, forceBorder=True)
                else:
                    c.line(x + tw, self.y - 15, x + w - 10, self.y - 15)
                x += w + 20
            self.y -= 34
        else:
            c.setFillColor(self.col if not self.bw else black)
            c.rect(M, H - M - 6, W - 2 * M, 6, stroke=0, fill=1)
            c.setFillColor(INKC); c.setFont("Helvetica", 8)
            c.drawString(M, H - M - 18, self.title)
            self.y = H - M - 34

    def footer(self):
        c = self.c
        c.setFont("Helvetica", 8); c.setFillColor(HexColor("#5A5475"))
        c.drawString(M, 22, "mrzocchi.com  |  BC curriculum + IB MYP")
        c.drawRightString(W - M, 22, f"Page {self.page}")

    def need(self, h):
        if self.y - h < 50:
            self.new_page()

    def section(self, letter, title, hint=""):
        self.need(70)
        c = self.c
        c.setStrokeColor(INKC); c.setLineWidth(2)
        if self.bw:
            c.setFillColor(white)
        else:
            c.setFillColor(HexColor(PALETTE[(ord(letter[0]) - 65) % 6]))
        c.roundRect(M, self.y - 26, 26, 26, 6, stroke=1, fill=1)
        c.setFillColor(INKC); c.setFont("Helvetica-Bold", 14)
        c.drawCentredString(M + 13, self.y - 19, letter)
        c.setFont("Helvetica-Bold", 14); c.drawString(M + 36, self.y - 13, clean(title))
        if hint:
            c.setFont("Helvetica-Oblique", 9); c.setFillColor(HexColor("#5A5475"))
            c.drawString(M + 36, self.y - 25, clean(hint))
        self.y -= 38

    def para(self, text, font="Helvetica", size=10.5, indent=0, lead=None, color=None):
        lead = lead or size + 4
        lines = simpleSplit(clean(text), font, size, W - 2 * M - indent)
        self.need(len(lines) * lead + 4)
        self.c.setFont(font, size); self.c.setFillColor(color or INKC)
        for ln in lines:
            self.c.drawString(M + indent, self.y - size, ln); self.y -= lead
        return len(lines)

    def box(self, h, fill=None, dashed=False):
        c = self.c
        c.setStrokeColor(INKC); c.setLineWidth(1.5)
        if dashed: c.setDash(4, 3)
        if fill and not self.bw:
            c.setFillColor(HexColor(fill)); c.roundRect(M, self.y - h, W - 2 * M, h, 10, stroke=1, fill=1)
        else:
            c.roundRect(M, self.y - h, W - 2 * M, h, 10, stroke=1, fill=0)
        c.setDash()

    def text_field(self, name, h=18, x=None, w=None, multiline=False, tooltip=None):
        if x is None and h > 18:
            self.need(h + 6)
        x = M if x is None else x
        w = (W - 2 * M) if w is None else w
        if self.fillable:
            flags = "multiline" if multiline else ""
            self.c.acroForm.textfield(name=self.fname(name), tooltip=clean(tooltip or name), x=x, y=self.y - h, width=w, height=h,
                                      borderWidth=1, borderColor=HexColor("#9DC7F2"), fillColor=FIELD_BG,
                                      fontSize=10 if not multiline else 0, fieldFlags=flags, forceBorder=True)
        else:
            self.c.setStrokeColor(HexColor("#888888")); self.c.setLineWidth(0.6)
            ly = self.y - 16
            while ly >= self.y - h:
                self.c.line(x, ly, x + w, ly); ly -= 20
        self.y -= h + 6

    def radio(self, name, options):
        # options already displayed; draw radio per option inline
        pass

    def save(self):
        self.footer(); self.c.save()


def ws_matching(d, terms, seed, fillable=True):
    defs = [t["definition"] for t in terms]
    order = list(range(len(terms))); random.Random(seed).shuffle(order)
    letters = "ABCDEFGH"
    d.section("A", "Key words: match each word to its meaning", "Write the letter of the correct meaning in the box.")
    rows_h = []
    start_y = d.y
    colw = (W - 2 * M) * 0.36
    c = d.c
    for k, t in enumerate(terms):
        dl = simpleSplit(clean(defs[order[k]]), "Helvetica", 10, W - 2 * M - colw - 30)
        h = max(24, len(dl) * 13 + 10)
        d.need(h)
        y0 = d.y
        c.setFillColor(INKC); c.setFont("Helvetica-Bold", 11)
        c.drawString(M, y0 - 15, f"{k+1}. {clean(t['term'])}")
        if fillable:
            c.acroForm.textfield(name=d.fname(f"A{k+1} Meaning letter for {t['term']}"), x=M + colw - 34, y=y0 - 20, width=26, height=18,
                                 borderWidth=1, borderColor=HexColor("#9DC7F2"), fillColor=FIELD_BG, fontSize=11, forceBorder=True)
        else:
            c.rect(M + colw - 34, y0 - 20, 26, 18)
        c.setFont("Helvetica-Bold", 10); c.drawString(M + colw, y0 - 14, letters[k] + ")")
        c.setFont("Helvetica", 10)
        yy = y0 - 14
        for ln in dl:
            c.drawString(M + colw + 16, yy, ln); yy -= 13
        d.y -= h
    d.y -= 8
    return {terms[order[k]]["term"]: letters[k] for k in range(len(terms))}


def ws_fill(d, t, seed, letter="B", fillable=True):
    d.section(letter, "Fill in the gaps", "Use the word bank. Each word is used once.")
    b = bank(t, seed)
    d.need(40)
    d.box(28, fill=SOFT[0])
    d.c.setFont("Helvetica-Bold", 10.5); d.c.setFillColor(INKC)
    d.c.drawString(M + 10, d.y - 18, "Word bank:   " + "     ".join(clean(x) for x in b))
    d.y -= 38
    d.para(fill_display(t["fill"]), size=11, lead=17)
    d.y -= 4
    n = len(t["blanks"]); per = 3
    colw = (W - 2 * M) / per
    for i in range(n):
        if i % per == 0:
            d.need(26)
            rowy = d.y
        x = M + (i % per) * colw
        d.c.setFont("Helvetica-Bold", 10); d.c.setFillColor(INKC)
        d.c.drawString(x, rowy - 13, f"({i+1})")
        d.y = rowy
        d.text_field(f"{letter}{i+1} Gap {i+1}", h=18, x=x + 24, w=colw - 34)
        if i % per != per - 1 and i != n - 1:
            d.y = rowy
    d.y -= 6


def ws_mcq(d, mcqs, letter="C", fillable=True, start=1):
    d.section(letter, "Multiple choice", "Click the button next to the best answer." if fillable else "Circle the best answer.")
    c = d.c
    for k, (q, opts, ai, ex) in enumerate(mcqs):
        ql = simpleSplit(clean(f"{start+k}. {q}"), "Helvetica-Bold", 10.5, W - 2 * M)
        d.need(len(ql) * 14 + 2 * 22 + 8)
        c.setFont("Helvetica-Bold", 10.5); c.setFillColor(INKC)
        for ln in ql:
            c.drawString(M, d.y - 11, ln); d.y -= 14
        d.y -= 4
        gname = d.fname(f"{letter}{start+k} {q}")
        colw = (W - 2 * M - 10) / 2
        for j, o in enumerate(opts):
            x = M + 10 + (j % 2) * colw
            if j % 2 == 0 and j > 0:
                d.y -= 22
            yb = d.y - 16
            if fillable:
                c.acroForm.radio(name=gname, value=clean(f"{'ABCD'[j]}) {o}")[:60].replace("/", "-"), x=x, y=yb, size=14,
                                 buttonStyle="circle", borderColor=INKC, fillColor=FIELD_BG, borderWidth=1, forceBorder=True)
            else:
                c.circle(x + 7, yb + 7, 7)
            c.setFont("Helvetica", 10); c.setFillColor(INKC)
            ol = simpleSplit(clean(f"{'ABCD'[j]}) {o}"), "Helvetica", 10, colw - 26)
            c.drawString(x + 20, yb + 3, ol[0] + (" ..." if len(ol) > 1 and fillable is None else ""))
            if len(ol) > 1:
                c.drawString(x + 20, yb - 9, ol[1])
        d.y -= 30
    d.y -= 4


def ws_short(d, shorts, letter="D", start=1, lines=3, starters=True):
    d.section(letter, "Explain your thinking", "Write in full sentences. Use the key words.")
    for k, (q, a) in enumerate(shorts):
        d.need(16 + lines * 20 + 10)
        d.para(f"{start+k}. {q}", font="Helvetica-Bold", size=10.5)
        d.text_field(f"{letter}{start+k} {q}", h=lines * 20, multiline=True)
    d.y -= 4


def topic_worksheet(u, t, path):
    title = f"Lesson {t['i']}: {t['title']}"
    sub = f"Grade {u['grade']} {u['subj']}  |  Unit {u['num']}: {u['short']}  |  Worksheet"
    d = Doc(path, title, sub, u["color"])
    gh = 26 + 13 * len(t["goals"])
    d.box(gh, fill=SOFT[3])
    d.c.setFont("Helvetica-Bold", 10); d.c.setFillColor(INKC)
    d.c.drawString(M + 10, d.y - 15, "Learning goals - I can:")
    d.c.setFont("Helvetica", 10)
    yy = d.y - 28
    for g_ in t["goals"]:
        d.c.drawString(M + 18, yy, "- " + clean(g_)); yy -= 12
    d.y -= gh + 10
    ws_matching(d, t["terms_d"], seed=t["i"] * 7 + u["grade"])
    ws_fill(d, t, seed=t["i"] * 3 + u["num"])
    ws_mcq(d, t["mcq"])
    ws_short(d, t["short"])
    d.section("E", "Reflect", "Rate your confidence and write one question you still have.")
    d.para("How confident do you feel? (1 = not yet, 5 = I could teach it)", size=10)
    d.text_field("E1 Confidence 1 to 5", h=18, w=60)
    d.para("One question I still have:", size=10)
    d.text_field("E2 One question I still have", h=36, multiline=True)
    d.save()


def full_revision(u, path):
    title = f"Unit {u['num']}: {u['name']} - Full Revision"
    sub = f"Grade {u['grade']} {u['subj']}  |  BC Big Idea + MYP Criteria A-D  |  Fillable"
    d = Doc(path, title, sub, u["color"])
    d.box(46, fill=SOFT[2])
    d.c.setFont("Helvetica-Bold", 10); d.c.setFillColor(INKC)
    d.c.drawString(M + 10, d.y - 15, "BC Big Idea: " + clean(u["big_idea"]))
    d.c.setFont("Helvetica-Oblique", 10)
    for k, ln in enumerate(simpleSplit("Statement of inquiry: " + clean(u["soi"]), "Helvetica-Oblique", 10, W - 2 * M - 20)[:2]):
        d.c.drawString(M + 10, d.y - 29 - k * 12, ln)
    d.y -= 58
    # A: vocabulary across topics (8 terms)
    terms = [t["terms_d"][0] for t in u["topics"]] + [t["terms_d"][1] for t in u["topics"][:3]]
    ws_matching(d, terms, seed=u["num"] * 11)
    # B: MCQ - two per topic
    mc = [t["mcq"][k] for t in u["topics"] for k in (0, 2)]
    ws_mcq(d, mc, letter="B")
    # C: short answers (Criterion A)
    sh = [t["short"][0] for t in u["topics"]]
    ws_short(d, sh, letter="C")
    if u["subject"] == "Math":
        pt = u["pattern"]
        d.section("D", "Investigate a pattern (Criterion B)", "Test cases, describe the pattern, write a general rule, then verify it.")
        d.para(pt["task"], font="Helvetica-Bold", size=10.5)
        for k, pr in enumerate(pt["prompts"], 1):
            d.para(f"{k}. {pr}", size=10)
            d.text_field(f"D{k} {pr}", h=48, multiline=True)
        d.section("E", "Maths in real life (Criterion D)", "Identify the maths, solve it, then check if your answer makes sense in the real situation.")
        d.para(u["impact"], font="Helvetica-Bold", size=10.5)
        d.text_field("E Real-life maths answer", h=150, multiline=True)
    else:
        # D: Criterion B planning
        inq = u["inquiry"]
        d.section("D", "Plan an investigation (Criterion B)", "Use the scaffold to plan a fair test.")
        d.para("Research question: " + inq["question"], font="Helvetica-Bold", size=10.5)
        for lab, hint in [("Independent variable (what I change)", inq["iv"]), ("Dependent variable (what I measure)", inq["dv"]),
                          ("Control variables (what I keep the same) - list three", inq["cv"]),
                          ("Hypothesis: If ... then ... because ...", ""), ("Method: numbered steps, including safety", "")]:
            d.para(lab + ":", font="Helvetica-Bold", size=10)
            hh = 60 if lab.startswith("Method") else (36 if lab.startswith("Hyp") or lab.startswith("Control") else 18)
            d.text_field(f"D {lab}", h=hh, multiline=hh > 18)
        # E: Criterion D
        d.section("E", "Science and society (Criterion D)", "Explain, give an example, and consider more than one point of view.")
        d.para(u["impact"], font="Helvetica-Bold", size=10.5)
        d.text_field("E Science and society answer", h=140, multiline=True)
    d.save()


# ---------------- B/W printable booklet with answer key ----------------
def booklet(u, path):
    title = f"{u['name']}"
    sub = f"Grade {u['grade']} {u['subj']}  |  Unit {u['num']} Revision Booklet"
    d = Doc(path, title, sub, u["color"], bw=True, fillable=False)
    c = d.c
    d.para("BC Big Idea", font="Helvetica-Bold", size=12)
    d.para(u["big_idea"], size=12)
    d.y -= 4
    d.para("Statement of inquiry", font="Helvetica-Bold", size=12)
    d.para(u["soi"], font="Helvetica-Oblique", size=12)
    d.y -= 4
    d.para(f"Key concept: {u['key_concept']}   |   Related concepts: {u['related']}   |   Global context: {u['global_context']}", size=10)
    d.y -= 10
    d.para("Contents", font="Helvetica-Bold", size=13)
    for t in u["topics"]:
        d.para(f"Lesson {t['i']}:  {t['title']}  -  {t['desc']}", size=11, indent=12)
    labs_ = ["Key word glossary (with translations)", "Pattern investigation (Criterion B)", "Maths in real life (Criterion D)", "Answer key"] if u["subject"] == "Math" else ["Key word glossary (with translations)", "Investigation planner (Criterion B)", "Science and society (Criterion D)", "Answer key"]
    for lab in labs_:
        d.para(lab, size=11, indent=12)
    d.y -= 6
    d.para("How to use this booklet: read the key ideas, cover them, then answer the questions from memory. Check your answers with the key at the back. Mark anything you got wrong and test yourself again in two days.", font="Helvetica-Oblique", size=10)
    for t in u["topics"]:
        d.new_page()
        d.para(f"Lesson {t['i']}: {t['title']}", font="Helvetica-Bold", size=17, lead=22)
        d.y -= 4
        for h_, emo, pts in t["notes"]:
            d.need(20 + 16 * len(pts))
            d.para(h_, font="Helvetica-Bold", size=11.5)
            for p in pts:
                n = d.para("-  " + p, size=10.5, indent=10)
            d.y -= 4
        d.para("Key words", font="Helvetica-Bold", size=11.5)
        for tm in t["terms_d"]:
            d.para(f"{tm['term']}: {tm['definition']}", size=10.5, indent=10)
        d.y -= 6
        d.para("Practice", font="Helvetica-Bold", size=13)
        ws_fill(d, t, seed=t["i"] * 5, letter="1", fillable=False)
        ws_mcq(d, t["mcq"], letter="2", fillable=False)
        ws_short(d, t["short"], letter="3", lines=3)
    # glossary with translations
    d.new_page()
    d.para("Key word glossary", font="Helvetica-Bold", size=17, lead=22)
    d.para("Learn the English word first. Use your home language to check the meaning.", font="Helvetica-Oblique", size=10)
    langs = LANGS[u["grade"]]
    cols = [("English", 105)] + [(LANG_NAME[l], 78) for l in langs]
    defw = W - 2 * M - sum(w for _, w in cols)
    d.need(30)
    x = M
    c.setFont("Helvetica-Bold", 10)
    for lab, w in cols:
        if lab == "English":
            c.drawString(x, d.y - 12, lab)
        else:
            c.setFont(CJK[[k for k, v in LANG_NAME.items() if v == lab][0]], 10); c.drawString(x, d.y - 12, lab); c.setFont("Helvetica-Bold", 10)
        x += w
    c.drawString(x, d.y - 12, "Meaning")
    d.y -= 18
    for tm in u["all_terms"]:
        dl = simpleSplit(clean(tm["definition"]), "Helvetica", 9.5, defw - 4)
        h = max(18, len(dl) * 12 + 6)
        d.need(h)
        c.setStrokeColor(HexColor("#999999")); c.setLineWidth(0.5); c.line(M, d.y, W - M, d.y)
        x = M
        fs = 10
        while pdfmetrics.stringWidth(clean(tm["term"]), "Helvetica-Bold", fs) > cols[0][1] - 6 and fs > 7: fs -= 0.5
        c.setFillColor(black); c.setFont("Helvetica-Bold", fs); c.drawString(x, d.y - 12, clean(tm["term"])); x += cols[0][1]
        for l in langs:
            fs = 10
            while pdfmetrics.stringWidth(tm[l], CJK[l], fs) > 74 and fs > 6: fs -= 0.5
            c.setFont(CJK[l], fs); c.drawString(x, d.y - 12, tm[l]); x += 78
        c.setFont("Helvetica", 9.5)
        yy = d.y - 12
        for ln in dl:
            c.drawString(x, yy, ln); yy -= 12
        d.y -= h
    # planner
    if u["subject"] == "Math":
        d.new_page(); pt = u["pattern"]
        d.para("Pattern investigation (Criterion B)", font="Helvetica-Bold", size=17, lead=22)
        d.para(pt["task"], font="Helvetica-Bold", size=11)
        for k, pr in enumerate(pt["prompts"], 1):
            d.para(f"{k}. {pr}", size=10.5); d.text_field("x", h=70)
        d.new_page()
        d.para("Maths in real life (Criterion D)", font="Helvetica-Bold", size=17, lead=22)
        d.para(u["impact"], size=11)
        d.para("Plan: What maths do I need? | Solve it step by step | Does my answer make sense? | What would change if...?", font="Helvetica-Oblique", size=10)
        d.text_field("x", h=420)
    else:
        d.new_page()
        inq = u["inquiry"]
        d.para("Investigation planner (Criterion B)", font="Helvetica-Bold", size=17, lead=22)
        d.para("Research question: " + inq["question"], font="Helvetica-Bold", size=11)
        for lab in ["Independent variable", "Dependent variable", "Control variables (three)", "Hypothesis: If ... then ... because ...", "Equipment", "Method (numbered steps)", "Safety"]:
            d.para(lab + ":", font="Helvetica-Bold", size=10.5)
            d.text_field("x", h=60 if lab.startswith("Method") else 40)
        d.new_page()
        d.para("Science and society (Criterion D)", font="Helvetica-Bold", size=17, lead=22)
        d.para(u["impact"], size=11)
        d.para("Plan: What is the science? | Who is affected and how? | One advantage | One disadvantage | My conclusion", font="Helvetica-Oblique", size=10)
        d.text_field("x", h=420)
    # answer key
    d.new_page()
    d.para("Answer key", font="Helvetica-Bold", size=17, lead=22)
    for t in u["topics"]:
        d.para(f"Lesson {t['i']}: {t['title']}", font="Helvetica-Bold", size=11.5)
        d.para("1. Gaps: " + "; ".join(f"({k+1}) {b}" for k, b in enumerate(t["blanks"])), size=10, indent=8)
        d.para("2. Multiple choice: " + "; ".join(f"{k+1}) {'ABCD'[m[2]]}" for k, m in enumerate(t["mcq"])), size=10, indent=8)
        for k, (q, a) in enumerate(t["short"]):
            d.para(f"3.{k+1} {a}", size=10, indent=8)
        d.y -= 6
    if u["subject"] != "Math":
        inq = u["inquiry"]
        d.para("Investigation planner (example)", font="Helvetica-Bold", size=11.5)
        d.para(f"IV: {inq['iv']}. DV: {inq['dv']}. CVs: {inq['cv']}.", size=10, indent=8)
    else:
        d.para("Pattern investigation: hints", font="Helvetica-Bold", size=11.5)
        d.para(u["pattern"].get("hint", ""), size=10, indent=8)
    d.save()
