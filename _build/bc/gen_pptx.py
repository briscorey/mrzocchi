from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from common import *

def rgb(h): h = h.lstrip("#"); return RGBColor(int(h[:2], 16), int(h[2:4], 16), int(h[4:], 16))
PAPER = rgb("#FFF8EC"); INKR = rgb(INK); WHITE = rgb("#FFFFFF")
TF, BF = "Arial Black", "Arial"
SW, SH = 13.333, 7.5


def on_col(hexcol):
    return WHITE if hexcol.upper() in ("#7B5CFF", "#1B1736") else INKR


class Deck:
    def __init__(self, u):
        self.p = Presentation(); self.p.slide_width = Inches(SW); self.p.slide_height = Inches(SH)
        self.u = u; self.col = u["color"]; self.n = 0

    def slide(self, bg=None):
        s = self.p.slides.add_slide(self.p.slide_layouts[6])
        f = s.background.fill; f.solid(); f.fore_color.rgb = rgb(bg) if bg else PAPER
        self.n += 1
        if not bg:
            # rainbow stripe
            w = SW / 6
            for i, c in enumerate(["#FF4F6D", "#FF8A3D", "#FFC83D", "#14B89A", "#2FA8FF", "#7B5CFF"]):
                self.rect(s, i * w, SH - 0.14, w + 0.01, 0.14, c, line=False, shadow=False, shape=MSO_SHAPE.RECTANGLE)
            self.text(s, 0.4, SH - 0.5, 8, 0.3, f"Grade {self.u['grade']} {self.u['subj']} · Unit {self.u['num']}: {self.u['short']}", 11, color=rgb("#5A5475"))
            self.text(s, SW - 2.4, SH - 0.5, 2, 0.3, "mrzocchi.com", 11, color=rgb("#5A5475"), align=PP_ALIGN.RIGHT)
        return s

    def rect(self, s, x, y, w, h, fill, line=True, shadow=True, shape=MSO_SHAPE.ROUNDED_RECTANGLE, lw=3, radius=0.12):
        if shadow:
            sh = s.shapes.add_shape(shape, Inches(x + 0.08), Inches(y + 0.08), Inches(w), Inches(h))
            sh.fill.solid(); sh.fill.fore_color.rgb = INKR; sh.line.fill.background()
            if shape == MSO_SHAPE.ROUNDED_RECTANGLE: sh.adjustments[0] = radius
        r = s.shapes.add_shape(shape, Inches(x), Inches(y), Inches(w), Inches(h))
        r.fill.solid(); r.fill.fore_color.rgb = rgb(fill)
        if line:
            r.line.color.rgb = INKR; r.line.width = Pt(lw)
        else:
            r.line.fill.background()
        if shape == MSO_SHAPE.ROUNDED_RECTANGLE: r.adjustments[0] = radius
        r.shadow.inherit = False
        return r

    def text(self, s, x, y, w, h, txt, size, font=BF, bold=False, color=None, align=PP_ALIGN.LEFT, anchor=MSO_ANCHOR.TOP, shape=None):
        tb = shape if shape is not None else s.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
        tf = tb.text_frame; tf.word_wrap = True; tf.vertical_anchor = anchor
        tf.margin_left = tf.margin_right = Inches(0.12); tf.margin_top = tf.margin_bottom = Inches(0.05)
        lines = txt if isinstance(txt, list) else [txt]
        for i, ln in enumerate(lines):
            p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
            p.alignment = align
            r = p.add_run(); r.text = ln
            r.font.size = Pt(size); r.font.name = font; r.font.bold = bold
            r.font.color.rgb = color if color is not None else INKR
        return tb

    def card(self, s, x, y, w, h, fill, txt, size, font=BF, bold=False, align=PP_ALIGN.LEFT, anchor=MSO_ANCHOR.MIDDLE, color=None):
        r = self.rect(s, x, y, w, h, fill)
        self.text(s, 0, 0, 0, 0, txt, size, font=font, bold=bold, align=align, anchor=anchor, shape=r, color=color if color is not None else on_col(fill))
        return r

    def bubble(self, s, x, y, d, fill, txt, size):
        r = self.rect(s, x, y, d, d, fill, shape=MSO_SHAPE.OVAL, shadow=True)
        self.text(s, 0, 0, 0, 0, txt, size, font=TF, align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE, shape=r, color=on_col(fill))
        return r

    def header(self, s, kicker, title, emoji=None, kcol="#FFC83D"):
        self.card(s, 0.5, 0.35, max(1.6, 0.14 * len(kicker) + 0.6), 0.45, kcol, kicker.upper(), 13, font=TF, align=PP_ALIGN.CENTER)
        self.text(s, 0.45, 0.85, SW - 2.6, 1.1, title, 38 if len(title) < 34 else 32, font=TF)
        if emoji:
            self.bubble(s, SW - 1.85, 0.35, 1.35, self.col, emoji, 40)

    def notes(self, s, txt):
        s.notes_slide.notes_text_frame.text = txt

    def save(self, path):
        self.p.save(path)


def title_slide(d, kicker, title, sub, emoji):
    u = d.u
    s = d.slide(bg=u["color"])
    # decorative circles
    d.rect(s, SW - 3.2, -1.2, 4.4, 4.4, "#FFC83D", shape=MSO_SHAPE.OVAL, shadow=False)
    d.rect(s, SW - 1.6, 5.6, 1.3, 1.3, "#FF8FCB", shape=MSO_SHAPE.OVAL, shadow=False)
    d.rect(s, -0.9, 6.6, 1.8, 1.8, "#2FA8FF", shape=MSO_SHAPE.OVAL, shadow=False)
    d.card(s, 0.7, 0.7, max(2.6, 0.15 * len(kicker) + 0.8), 0.55, "#FFFFFF", kicker.upper(), 15, font=TF, align=PP_ALIGN.CENTER)
    d.card(s, 0.7, 1.7, 9.0, 3.2, "#FFFFFF", title, 50 if len(title) < 28 else 42, font=TF, anchor=MSO_ANCHOR.MIDDLE)
    d.text(s, 0.7, 5.25, 9.5, 1.2, sub, 22, bold=True, color=on_col(u["color"]))
    d.bubble(s, 9.9, 2.2, 2.6, "#FFFFFF", emoji, 90)


def mcq_slides(d, q, opts, ai, ex, n):
    cols = ["#FFC83D", "#FF4F6D", "#2FA8FF", "#14B89A"]
    for reveal in (False, True):
        s = d.slide()
        d.header(s, f"Quick check {n}" + (" · answer" if reveal else ""), "", None, kcol="#FF8FCB")
        d.card(s, 0.5, 1.0, SW - 1.0, 1.4, "#FFFFFF", q, 28 if len(q) < 90 else 24, bold=True)
        for j, o in enumerate(opts):
            x = 0.5 + (j % 2) * 6.25; y = 2.75 + (j // 2) * 1.6
            fill = cols[j]
            if reveal and j != ai: fill = "#EFE4D2"
            r = d.card(s, x, y, 5.95, 1.3, fill, f"{'ABCD'[j]}   {o}", 24 if len(o) < 40 else 20, bold=True,
                       color=INKR if (reveal and j != ai) else None)
            if reveal and j == ai:
                d.bubble(s, x + 5.3, y - 0.3, 0.8, "#FFFFFF", "✓", 28)
        if reveal:
            d.text(s, 0.5, 6.05, SW - 1, 0.7, "💡 " + ex, 18, bold=True)
        d.notes(s, f"Answer: {'ABCD'[ai]}. {ex}")


def lesson_deck(u, t, path):
    d = Deck(u)
    title_slide(d, f"Unit {u['num']} · Lesson {t['i']}", t["title"], f"Grade {u['grade']} {u['subj']}  ·  BC Big Idea: {u['big_idea']}", t["emoji"])
    # goals
    s = d.slide(); d.header(s, "Learning goals", "Today I can…", "🎯")
    for k, g in enumerate(t["goals"]):
        y = 2.1 + k * 1.5
        d.bubble(s, 0.6, y, 1.1, PALETTE[k], str(k + 1), 30)
        d.card(s, 2.0, y, 10.7, 1.1, SOFT[k], g, 26, bold=True)
    d.notes(s, "Share the goals. Ask students to rate themselves 1-5 now and again at the end.")
    # key words
    s = d.slide(); d.header(s, "Key words", "Words we need today", "📖")
    langs = LANGS[u["grade"]]
    for k, tm in enumerate(t["terms_d"][:4]):
        x = 0.5 + (k % 2) * 6.25; y = 2.0 + (k // 2) * 2.55
        d.rect(s, x, y, 5.95, 2.25, SOFT[k])
        d.text(s, x + 0.15, y + 0.12, 1.0, 0.9, tm["emoji"], 40)
        d.text(s, x + 1.1, y + 0.15, 4.7, 0.6, tm["term"], 26, font=TF)
        d.text(s, x + 1.1, y + 0.8, 4.7, 1.0, tm["definition"], 17)
        d.text(s, x + 1.1, y + 1.75, 4.7, 0.4, "   ".join(tm[l] for l in langs if tm.get(l)), 14, color=rgb("#5A5475"))
    d.notes(s, "Say each word aloud; students repeat. Translations help EAL learners check meaning.")
    # notes slides
    for k, (h, emo, pts) in enumerate(t["notes"]):
        s = d.slide(); d.header(s, f"Key idea {k+1}", h, emo, kcol=PALETTE[(k + 2) % 6])
        for j, pnt in enumerate(pts):
            y = 2.05 + j * 1.5
            d.bubble(s, 0.6, y + 0.05, 0.95, PALETTE[(k + j) % 6], str(j + 1), 26)
            d.card(s, 1.85, y, 10.9, 1.2, "#FFFFFF", pnt, 24 if len(pnt) < 95 else 20)
        d.notes(s, "Key points: " + " ".join(pts))
        if k == 1:
            q, opts, ai, ex = t["mcq"][0]; mcq_slides(d, q, opts, ai, ex, 1)
    q, opts, ai, ex = t["mcq"][1]; mcq_slides(d, q, opts, ai, ex, 2)
    # activity
    s = d.slide(); d.header(s, "Your turn", "Activity", "🛠️", kcol="#14B89A")
    d.card(s, 0.6, 2.0, SW - 1.2, 3.6, "#D3F6EC", t["activity"], 26, bold=True)
    d.notes(s, "Model the first example. Circulate and check vocabulary use.")
    # exit
    s = d.slide(); d.header(s, "Exit ticket", "Show what you know", "🚪", kcol="#FF4F6D")
    q, a = t["short"][0]
    d.card(s, 0.6, 2.0, SW - 1.2, 2.0, "#FFFFFF", q, 30, bold=True)
    d.card(s, 0.6, 4.4, SW - 1.2, 1.3, "#FFF0C2", "Write 2–3 sentences. Use at least one key word: " + ", ".join(x["term"] for x in t["terms_d"]), 20)
    d.notes(s, "Model answer: " + a)
    d.save(path)


def revision_deck(u, path):
    d = Deck(u)
    title_slide(d, f"Unit {u['num']} · Full revision", u["short"], u["name"], u["emoji"])
    s = d.slide(); d.header(s, "The big picture", "What this unit is about", "🧭")
    d.card(s, 0.6, 2.0, SW - 1.2, 1.4, "#FFF0C2", "BC Big Idea: " + u["big_idea"], 26, bold=True)
    d.card(s, 0.6, 3.75, SW - 1.2, 1.4, "#E9E3FF", "Statement of inquiry: " + u["soi"], 22, bold=True)
    d.card(s, 0.6, 5.5, SW - 1.2, 0.9, "#D3F6EC", f"Key concept: {u['key_concept']}  ·  Related: {u['related']}  ·  Global context: {u['global_context']}", 18)
    for t in u["topics"]:
        s = d.slide(); d.header(s, f"Lesson {t['i']} recap", t["title"], t["emoji"], kcol=PALETTE[t["i"] % 6])
        for j, (h, emo, pts) in enumerate(t["notes"]):
            x = 0.5 + (j % 2) * 6.25; y = 2.0 + (j // 2) * 2.45
            d.rect(s, x, y, 5.95, 2.2, SOFT[(j + t["i"]) % 6])
            d.text(s, x + 0.15, y + 0.1, 5.6, 0.55, f"{emo}  {h}", 20, font=TF)
            d.text(s, x + 0.15, y + 0.7, 5.6, 1.5, pts[0], 17)
    terms = u["all_terms"]
    for part in range(0, len(terms), 10):
        s = d.slide(); d.header(s, "Key words", "Can you define these?", "📖")
        for k, tm in enumerate(terms[part:part + 10]):
            x = 0.5 + (k % 5) * 2.5; y = 2.1 + (k // 5) * 2.2
            d.card(s, x, y, 2.25, 1.8, SOFT[k % 6], [tm["emoji"], tm["term"]], 18, bold=True, align=PP_ALIGN.CENTER)
        d.notes(s, " | ".join(f"{tm['term']}: {tm['definition']}" for tm in terms[part:part + 10]))
    for n, t in enumerate(u["topics"], 1):
        q, opts, ai, ex = t["mcq"][2]; mcq_slides(d, q, opts, ai, ex, n)
    s = d.slide(); d.header(s, "Next steps", "Revise smarter", "🧠")
    for k, txt in enumerate(["Do the Self-Quiz on mrzocchi.com — no notes!", "Play the review game twice this week", "Complete the full revision worksheet and upload it for AI feedback"]):
        d.bubble(s, 0.6, 2.1 + k * 1.5, 1.0, PALETTE[k], str(k + 1), 28)
        d.card(s, 1.9, 2.1 + k * 1.5, 10.8, 1.0, SOFT[k], txt, 24, bold=True)
    d.save(path)
