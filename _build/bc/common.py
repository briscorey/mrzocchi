import importlib.util, glob, os, re, random

ROOT = "/home/claude/bcbuild"
SITE = "/home/claude/mrzocchi"

GRADE_COL = {6: "#14B89A", 7: "#FF4F6D", 8: "#7B5CFF"}
PALETTE = ["#FFC83D", "#FF4F6D", "#14B89A", "#2FA8FF", "#7B5CFF", "#FF8A3D"]
SOFT = ["#FFF0C2", "#FFDDE3", "#D3F6EC", "#DAF0FF", "#E9E3FF", "#FFE6D3"]
INK = "#1B1736"
LANGS = {6: ["zh", "ko"], 7: ["zh", "ko"], 8: ["zh", "ja", "ko"]}
LANG_NAME = {"zh": "中文", "ko": "한국어", "ja": "日本語"}


def load_units():
    units = []
    for f in sorted(glob.glob(f"{ROOT}/units/*.py")):
        spec = importlib.util.spec_from_file_location(os.path.basename(f)[:-3], f)
        m = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(m)
        u = m.UNIT
        enrich(u)
        units.append(u)
    units.sort(key=lambda u: (u["grade"], u["num"]))
    return units


def slugify(s):
    s = re.sub(r"[^A-Za-z0-9]+", "_", s).strip("_")
    return s


def term_tuple(t, grade):
    # (term, emoji, zh, ko, [ja], def)
    if len(t) == 5:
        term, emo, zh, ko, d = t
        ja = ""
    else:
        term, emo, zh, ja, ko, d = t
    return dict(term=term, emoji=emo, zh=zh, ko=ko, ja=ja, definition=d)


def enrich(u):
    g, n = u["grade"], u["num"]
    u.setdefault("subject", "Science")
    math = u["subject"] == "Math"
    u["subj"] = "Mathematics" if math else "Science"
    u["code"] = f"G{g}M_U{n}" if math else f"G{g}_U{n}"
    pre = f"G{g}_Math_U{n}" if math else f"G{g}_U{n}"
    u["color"] = GRADE_COL[g]
    for i, t in enumerate(u["topics"], 1):
        t["i"] = i
        t["terms_d"] = [term_tuple(x, g) for x in t["terms"]]
        base = f"{pre}_L{i}_{slugify(t['title'])}"
        t["ws_file"] = f"/worksheets/bc/{base}_WS.pdf"
        t["ppt_file"] = f"/ppts/bc/{base}.pptx"
        t["blanks"] = re.findall(r"\[([^\]]+)\]", t["fill"])
    u["full_ws"] = f"/worksheets/bc/{pre}_{slugify(u['short'])}_Full_Revision_FILLABLE.pdf"
    u["booklet"] = f"/worksheets/bc/{pre}_{slugify(u['short'])}_Revision_Booklet.pdf"
    u["rev_ppt"] = f"/ppts/bc/{pre}_{slugify(u['short'])}_Full_Revision.pptx"
    gs = u["short"].lower().replace(" & ", "-").replace(", ", "-").replace(" ", "-").replace("'", "")
    gs = ("math-" + gs) if math else gs
    u["game_review"] = f"/games/review/bc-g{g}-{gs}.html"
    u["game_c4"] = f"/games/connect4/bc-g{g}-{gs}-c4.html"
    u["all_terms"] = [d for t in u["topics"] for d in t["terms_d"]]


def fill_display(text, numbered=True):
    k = [0]
    def rep(m):
        k[0] += 1
        return f"({k[0]}) ________" if numbered else "________"
    return re.sub(r"\[([^\]]+)\]", rep, text)


def bank(t, seed):
    b = [x for x in t["blanks"]]
    random.Random(seed).shuffle(b)
    return b


def game_questions(u):
    qs = []
    for t in u["topics"]:
        for q, opts, ai, ex in t["mcq"]:
            qs.append(dict(question=q, options=opts, answer=opts[ai], explain=ex))
    return qs
