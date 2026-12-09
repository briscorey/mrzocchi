import os, re, json, shutil, sys, yaml
from common import *
import gen_pdf, gen_pptx, labs_map, gen_practical
LLDATA = json.load(open(f'{ROOT}/data/learnlattice_labs.json'))
SUBJ_EMO = {'Chemistry':'⚗️','Biology':'🧬','Physics':'🧲','Earth':'🌍'}

OLD = f"{ROOT}/old"


def save_old_and_criteria():
    os.makedirs(OLD, exist_ok=True)
    for g in (6, 7, 8):
        src = f"{SITE}/content/grade-{g}/science/_index.md"
        dst = f"{OLD}/grade-{g}-science.md"
        if not os.path.exists(dst):
            shutil.copy(src, dst)


def old_fm(g):
    txt = open(f"{OLD}/grade-{g}-science.md").read()
    return yaml.safe_load(txt.split("---")[1])


def archive_old():
    """Move resources used only by the old science pages into /archive and write an archive page."""
    maths_refs = set()
    for f in [f"{SITE}/content/grade-6/maths/_index.md", f"{SITE}/content/grade-7/maths/_index.md"]:
        maths_refs |= set(re.findall(r"(/(?:ppts|worksheets|games)/[^\s'\"]+)", open(f).read()))
    sections = []
    for g in (6, 7, 8):
        fm = old_fm(g)
        sec = [f"## Grade {g} Science (2025–26 units)\n"]
        for t in fm.get("terms", []):
            items = []
            for key, lab in (("powerpoints", "Slides"), ("worksheets", "Worksheet"), ("games", "Game")):
                for r in t.get(key, []) or []:
                    url = r["url"]
                    if not url.startswith(("/ppts/", "/worksheets/", "/games/")) or url in maths_refs:
                        continue
                    src = SITE + "/static" + url
                    new = "/archive" + url
                    dst = SITE + "/static" + new
                    if os.path.exists(src):
                        os.makedirs(os.path.dirname(dst), exist_ok=True)
                        shutil.move(src, dst)
                    if os.path.exists(dst):
                        items.append(f"- {lab}: [{r['name']}]({new})")
            if items:
                sec.append(f"### {t.get('emoji','')} {t.get('name','')}\n" + "\n".join(items) + "\n")
        sections.append("\n".join(sec))
    os.makedirs(f"{SITE}/content/archive", exist_ok=True)
    open(f"{SITE}/content/archive/_index.md", "w").write(
        "---\ntitle: Archive — 2025–26 Science Units\ndescription: Older Grade 6–8 Science resources from before the BC curriculum rebuild.\n---\n\n"
        "These are the Science resources from the 2025–26 units. The current units follow the BC Science curriculum and are on each grade page.\n\n"
        + "\n".join(sections))


def make_game(template, out, title_text, short_title, qs):
    s = open(template, encoding="utf-8").read()
    s = re.sub(r"var Q = \[.*?\];", "var Q = " + json.dumps(qs, ensure_ascii=False) + ";", s, count=1, flags=re.S)
    if "connect4" in template:
        s = s.replace("G6 Chemistry", short_title)
    else:
        s = s.replace("⚗️ Grade 6 Chemistry Review", title_text)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    open(out, "w", encoding="utf-8").write(s)


def build_unit_files(u):
    st = SITE + "/static"
    for d in ("/worksheets/bc", "/ppts/bc"):
        os.makedirs(st + d, exist_ok=True)
    for t in u["topics"]:
        gen_pdf.topic_worksheet(u, t, st + t["ws_file"])
        gen_pptx.lesson_deck(u, t, st + t["ppt_file"])
    gen_pdf.full_revision(u, st + u["full_ws"])
    gen_pdf.booklet(u, st + u["booklet"])
    gen_pptx.revision_deck(u, st + u["rev_ppt"])
    crit = old_fm(u["grade"])["criteria"]
    gen_practical.practical_sheet(u, [c for c in crit if c["letter"] == "C"][0]["levels"], st + gen_practical.practical_path(u))
    qs = game_questions(u)
    make_game(st + "/archive/games/review/g6-chemistry.html" if os.path.exists(st + "/archive/games/review/g6-chemistry.html") else st + "/games/review/g6-chemistry.html",
              st + u["game_review"], f"{u['emoji']} Grade {u['grade']} {u['short']} Review", "", qs)
    c4t = st + "/archive/games/connect4/g6-chemistry-c4.html"
    if not os.path.exists(c4t): c4t = st + "/games/connect4/g6-chemistry-c4.html"
    make_game(c4t, st + u["game_c4"], "", f"G{u['grade']} {u['short']}", qs)


def term_block(u):
    n = len(u["topics"]); p = u.get("progress")
    journey = []
    for i, t in enumerate(u["topics"]):
        status = "upcoming" if p is None else ("done" if i < p else ("current" if i == p else "upcoming"))
        journey.append(dict(topic=t["title"], desc=t["desc"], status=status))
    langs = LANGS[u["grade"]]
    gloss = []
    for t in u["topics"]:
        terms = []
        for tm in t["terms_d"]:
            e = dict(term=tm["term"], emoji=tm["emoji"], zh=tm["zh"], ko=tm["ko"])
            if "ja" in langs and tm["ja"]: e["ja"] = tm["ja"]
            e["definition"] = tm["definition"]
            terms.append(e)
        gloss.append(dict(topic=f"{t['emoji']} {t['title']}", terms=terms))
    quiz = [dict(q=q, a=a) for t in u["topics"] for q, a in t["short"]]
    quiz += [dict(q=f"What does '{tm['term']}' mean?", a=tm["definition"]) for tm in [t["terms_d"][0] for t in u["topics"]]]
    tools = []
    for name, emo, src, url, embed, task in u["tools"]:
        e = dict(name=name, emoji=emo, source=src, task=task)
        e["embed_url" if embed else "link_url"] = url
        tools.append(e)
    labs = []
    for (code, path, emo, title, q) in labs_map.OWN:
        if code == u["code"]:
            labs.append(dict(name=title, url=path, emoji=emo, question=q, source="Mr Zocchi Lab", grades=f"Grade {u['grade']}"))
    for slug in labs_map.LL.get(u["code"], []):
        d = LLDATA[slug]
        emo = next((v for k, v in SUBJ_EMO.items() if d["topic"].startswith(k)), "🧪")
        labs.append(dict(name=d["title"], url=f"https://learnlattice.org/labs/{slug}/", emoji=emo, question=d["question"],
                         source="LearnLattice", grades=" · ".join(d["grades"])))
    return dict(
        name=u["short"], emoji=u["emoji"], num=u["num"], active=bool(u.get("active")),
        unit_name=u["name"], unit_tag=u["tag"], unit_dates=u["dates"], big_idea=u["big_idea"],
        unit_description=u["description"], key_concept=u["key_concept"], related_concepts=u["related"],
        global_context=u["global_context"], soi=u["soi"], journey=journey,
        powerpoints=[dict(name=t["title"], url=t["ppt_file"]) for t in u["topics"]] + [dict(name="📚 Full Revision (all lessons)", url=u["rev_ppt"])],
        worksheets=[dict(name="📖 Revision Booklet (print, with answers)", url=u["booklet"])] +
                   [dict(name=f"📝 L{t['i']} {t['title']}", url=t["ws_file"]) for t in u["topics"]] +
                   [dict(name=f"🔬 Practical: {gen_practical.P[u['code']]['title']} (Criteria B & C)", url=gen_practical.practical_path(u)),
                    dict(name="💻 Full Revision (Fillable, Criteria A–D)", url=u["full_ws"]), dict(name="🤖 Upload → Get Instant Feedback", url="/feedback/")],
        games=[dict(name=f"{u['emoji']} {u['short']} Review", url=u["game_review"], embed=True, questions=len(game_questions(u))),
               dict(name=f"Join Dots — {u['short']}", url=u["game_c4"], embed=True, questions=len(game_questions(u)))],
        glossary=gloss,
        extensions=[dict(emoji=e, title=ti, type=ty, description=de) for e, ti, ty, de in u["extensions"]],
        tools=tools, quiz=quiz, labs=labs,
    )


SUBTITLES = {6: "Body systems, mixtures, forces and our place in the galaxy — BC Science 6.",
             7: "Evolution, elements and compounds, electromagnetism and Earth's changing climate — BC Science 7.",
             8: "Cells, atoms, light and plate tectonics — BC Science 8."}
DESCS = {6: "Grade 6 Science (BC curriculum + IB MYP): body systems, everyday mixtures and separation, Newton's laws, and the Milky Way and extreme environments.",
         7: "Grade 7 Science (BC curriculum + IB MYP): evolution by natural selection, elements and compounds, electricity and magnetism, and Earth's climate over geological time.",
         8: "Grade 8 Science (BC curriculum + IB MYP): cells and micro-organisms, kinetic molecular and atomic theory, light and electromagnetic radiation, and plate tectonics."}


def write_page(g, units):
    old = old_fm(g)
    fm = dict(title=f"Grade {g} Science", description=DESCS[g], type="science", grade=str(g), subtitle=SUBTITLES[g],
              curriculum="BC Science " + str(g), criteria=old["criteria"], terms=[term_block(u) for u in units])
    if not any(t["active"] for t in fm["terms"]): fm["terms"][0]["active"] = True
    out = "---\n" + yaml.safe_dump(fm, allow_unicode=True, sort_keys=False, width=1000) + "---\n"
    open(f"{SITE}/content/grade-{g}/science/_index.md", "w").write(out)


if __name__ == "__main__":
    only = sys.argv[1:]  # e.g. G6_U2
    save_old_and_criteria()
    if "--archive" in only:
        archive_old(); only = [x for x in only if x != "--archive"]
    units = load_units()
    for u in units:
        if not only or u["code"] in only:
            build_unit_files(u); print("built", u["code"], flush=True)
    for g in (6, 7, 8):
        us = [u for u in units if u["grade"] == g]
        if us: write_page(g, us); print("page", g)
