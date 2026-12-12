#!/usr/bin/env python3
"""Build the Common Core / NGSS self-study courses into content/courses/.

Each course lives in data/<slug>.py and defines COURSE. Lessons are dicts:
  t title · g goal ("I can …" without "I can") · s standards · v vocab [(term, def)]
  n notes [html] · ex {q, steps, a} · gens [generator names in static/js/mathgen.js]
  quiz [(question, [options], correct_index, why)] · ask (question, model answer)
  x challenge · xa challenge answer · real · lab (name, url) · mis common mistake
Run:  python3 _build/courses/build.py
"""
import importlib.util, json, os, re, shutil, sys
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
OUT = os.path.join(ROOT, 'content', 'courses')
sys.path.insert(0, HERE)
from standards import STD  # code -> description
try:
    from diagrams import DIAGRAMS
except ImportError:
    DIAGRAMS = {}
import glob as _glob
EXPLORERS = {}
for _f in sorted(_glob.glob(os.path.join(HERE, 'explorers_*.py'))):
    _sp = importlib.util.spec_from_file_location(os.path.basename(_f)[:-3], _f); _m = importlib.util.module_from_spec(_sp); _sp.loader.exec_module(_m)
    EXPLORERS.update(getattr(_m, 'EXPLORERS', {}))

ORDER = ['math-6', 'math-7', 'math-8', 'science-6', 'science-7', 'science-8']
UCOLORS = ['sky', 'pink', 'mint', 'sun', 'grape', 'tangerine', 'lime', 'coral']

def slug(s):
    return re.sub(r'-+', '-', re.sub(r'[^a-z0-9]+', '-', s.lower())).strip('-')[:48]

def load(name):
    p = os.path.join(HERE, 'data', name.replace('-', '') + '.py')
    if not os.path.exists(p):
        return None
    spec = importlib.util.spec_from_file_location(name, p)
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    return m.COURSE

def write(path, fm):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w') as f:
        f.write(json.dumps(fm, ensure_ascii=False, indent=1) + '\n')

def review_of(L, ui):
    """Compact lesson data for the end-of-unit review test (static/js/unitreview.js)."""
    r = {'id': L['id'], 'num': f"{ui}.{L['num']}", 'title': L['t'], 'url': L['url']}
    if L.get('gens'):
        r['gens'] = L['gens']
    if L.get('quiz'):
        r['quiz'] = [{'q': q[0], 'o': q[1], 'a': q[2], 'why': q[3]} for q in L['quiz']]
    if L.get('v'):
        r['vocab'] = [list(v) for v in L['v']]
    return r

def build():
    if os.path.isdir(OUT):
        shutil.rmtree(OUT)
    cmap = []
    groups = {'maths': [], 'science': []}
    problems = []
    for cs in ORDER:
        C = load(cs)
        if not C:
            continue
        curl = f'/courses/{cs}/'
        all_ids, units_fm, stdmap = [], [], {}
        flat = []  # (unit, lesson) for prev/next
        for ui, u in enumerate(C['units'], 1):
            u['num'] = ui
            u['slug'] = f"u{ui}-{slug(u.get('short', u['title']))}"
            u['url'] = f"{curl}{u['slug']}/"
            u['color'] = u.get('color', UCOLORS[(ui - 1) % len(UCOLORS)])
            for li, L in enumerate(u['lessons'], 1):
                L['num'] = li
                L['slug'] = f"l{li:02d}-{slug(L['t'])}"
                L['url'] = f"{u['url']}{L['slug']}/"
                L['id'] = f"{cs}/u{ui}/l{li}"
                flat.append((u, L))
                for s in L.get('s', []):
                    stdmap.setdefault(s, []).append({'label': f"{ui}.{li}", 'url': L['url']})
                    if s not in STD:
                        problems.append(f'{cs} {L["id"]}: unknown standard {s}')
                if not L.get('gens') and len(L.get('quiz', [])) < 4:
                    problems.append(f'{cs} {L["id"]}: needs gens or ≥4 quiz items')
        for i, (u, L) in enumerate(flat):
            prev = flat[i - 1][1] if i else None
            nxt = flat[i + 1][1] if i + 1 < len(flat) else None
            fm = {
                'title': L['t'], 'type': 'courses', 'ckind': 'lesson',
                'description': f"{C['title']} · Unit {u['num']}: {u['title']} — {L['t']}. I can {L['g']}",
                'color': C['color'], 'ucolor': u['color'],
                'courseurl': curl, 'coursetitle': C['title'],
                'uniturl': u['url'], 'unitnum': u['num'], 'unittitle': u['title'],
                'num': L['num'], 'goal': L['g'], 'std': L.get('s', []),
                'notes': L.get('n', []), 'vocab': [list(v) for v in L.get('v', [])],
                'mis': L.get('mis'), 'example': L.get('ex'),
                'ask': ({'q': L['ask'][0], 'a': L['ask'][1]} if L.get('ask') else None),
                'ext': L.get('x'), 'extans': L.get('xa'), 'real': L.get('real'),
                'lab': ({'name': L['lab'][0], 'url': L['lab'][1]} if L.get('lab') else None),
                'explorer': EXPLORERS.get(L['id']),
                'diagram': ({'src': DIAGRAMS[L['id']][0], 'alt': DIAGRAMS[L['id']][1]} if L['id'] in DIAGRAMS else None),
                'prev': ({'title': prev['t'], 'url': prev['url']} if prev else None),
                'next': ({'title': nxt['t'], 'url': nxt['url']} if nxt else None),
                'lesson': {
                    'id': L['id'], 'gens': L.get('gens', []),
                    'quiz': [{'q': q[0], 'o': q[1], 'a': q[2], 'why': q[3]} for q in L.get('quiz', [])],
                    'vocab': [list(v) for v in L.get('v', [])],
                    # for the self-explanation prompt: this lesson's key ideas + key ideas from other units as distractors
                    'notes': L.get('n', []),
                    'others': [flat[(i + k * 7) % len(flat)][1]['n'][0] for k in range(1, 8)
                               if flat[(i + k * 7) % len(flat)][1].get('n') and flat[(i + k * 7) % len(flat)][0] is not u][:6],
                },
            }
            fm = {k: v for k, v in fm.items() if v not in (None, [], '')}
            write(os.path.join(OUT, cs, u['slug'], L['slug'] + '.md'), fm)
            all_ids.append(L['id'])
        for ui, u in enumerate(C['units'], 1):
            ids = [L['id'] for L in u['lessons']]
            vocab, seen = [], set()
            for L in u['lessons']:
                for v in L.get('v', []):
                    if v[0].lower() not in seen:
                        seen.add(v[0].lower()); vocab.append(list(v))
            ustd = u.get('std') or sorted({s for L in u['lessons'] for s in L.get('s', [])})
            u['std_resolved'] = ustd
            pu = C['units'][ui - 2] if ui > 1 else None
            nu = C['units'][ui] if ui < len(C['units']) else None
            write(os.path.join(OUT, cs, u['slug'], '_index.md'), {
                'title': u['title'], 'type': 'courses', 'ckind': 'unit',
                'description': f"{C['title']} Unit {ui}: {u['title']}. {u['big']}",
                'color': C['color'], 'ucolor': u['color'], 'num': ui, 'emoji': u['emoji'],
                'big': u['big'], 'std': ustd, 'ids': ids, 'vocab': vocab,
                'courseurl': curl, 'coursetitle': C['title'],
                'lessons': [{'num': L['num'], 'title': L['t'], 'goal': 'I can ' + L['g'], 'url': L['url'], 'id': L['id'], 'std': L.get('s', [])} for L in u['lessons']],
                'prev': ({'title': f"Unit {ui-1}: {pu['title']}", 'url': pu['url']} if pu else None),
                'next': ({'title': f"Unit {ui+1}: {nu['title']}", 'url': nu['url']} if nu else None),
                'rid': f"{cs}/u{ui}",
                'review': [review_of(L, ui) for L in u['lessons']],
            })
            units_fm.append({'rid': f"{cs}/u{ui}", 'num': ui, 'title': u['title'], 'emoji': u['emoji'], 'color': u['color'], 'big': u['big'], 'url': u['url'], 'ids': ids, 'std': ustd,
                             'lessons': [{'num': L['num'], 'title': L['t'], 'url': L['url'], 'id': L['id']} for L in u['lessons']]})
        def skey(c):
            return [(0, int(p), '') if p.isdigit() else (1, 0, p) for p in re.split(r'[.\-]', c)]
        write(os.path.join(OUT, cs, '_index.md'), {
            'title': C['title'], 'type': 'courses', 'ckind': 'course',
            'description': f"{C['title']} ({C['stdset']}): {C['blurb']}",
            'color': C['color'], 'emoji': C['emoji'], 'grade': C['grade'], 'lead': C['lead'], 'stdset': C['stdset'],
            'ids': all_ids, 'units': units_fm,
            'stdmap': [{'code': k, 'text': STD.get(k, ''), 'where': stdmap[k]} for k in sorted(stdmap, key=skey)],
        })
        cmap.append({'slug': cs, 'title': C['title'], 'emoji': C['emoji'], 'color': C['color'], 'url': curl, 'units': [
            {'num': u['num'], 'title': u['title'], 'emoji': u['emoji'], 'url': u['url'], 'rid': f"{cs}/u{u['num']}",
             'lessons': [{'id': L['id'], 'num': f"{u['num']}.{L['num']}", 'title': L['t'], 'url': L['url']} for L in u['lessons']]} for u in C['units']]})
        groups[C['subject']].append({'slug': cs, 'title': C['title'], 'grade': C['grade'], 'emoji': C['emoji'], 'color': C['color'], 'blurb': C['blurb'],
                                     'nunits': len(C['units']), 'nlessons': len(all_ids), 'ids': all_ids})
        print(f'{cs}: {len(C["units"])} units, {len(all_ids)} lessons')
    write(os.path.join(OUT, '_index.md'), {
        'title': 'Maths & Science Courses', 'type': 'courses', 'ckind': 'hub',
        'description': 'Free self-study courses for Grade 6, 7 and 8 Maths (Common Core) and Science (NGSS): notes, worked examples, unlimited practice and lesson checks.',
        'lead': 'Missed a lesson? Want to get ahead? Every lesson for Grades 6–8 Maths and Science, with notes, worked examples, unlimited self-marking practice and a quick check to earn your star.',
        'groups': [g for g in [
            {'name': 'Maths', 'emoji': '📐', 'std': 'Common Core State Standards', 'courses': groups['maths']},
            {'name': 'Science', 'emoji': '🔬', 'std': 'Next Generation Science Standards', 'courses': groups['science']}] if g['courses']],
    })
    items = {}
    for cs in ORDER:
        C2 = load(cs)
        if not C2: continue
        for ui, u in enumerate(C2['units'], 1):
            for li, L in enumerate(u['lessons'], 1):
                items[f"{cs}/u{ui}/l{li}"] = {'gens': L.get('gens', []), 'quiz': [{'q': q[0], 'o': q[1], 'a': q[2], 'why': q[3]} for q in L.get('quiz', [])], 'vocab': [list(v) for v in L.get('v', [])]}
    with open(os.path.join(ROOT, 'static', 'courses-items.json'), 'w') as f:
        json.dump(items, f, ensure_ascii=False, separators=(',', ':'))
    with open(os.path.join(ROOT, 'static', 'courses-map.json'), 'w') as f:
        json.dump(cmap, f, ensure_ascii=False, separators=(',', ':'))
    for p in problems:
        print('WARN', p)
    return problems

if __name__ == '__main__':
    build()
