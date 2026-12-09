import json, sys, glob, os
S = json.load(open('/home/claude/bcbuild/i18n/source.json'))
C = json.load(open('/home/claude/bcbuild/i18n/chunks.json'))
L = ["zh", "ko", "ja", "de", "it"]
def show(k):
    for i in C[k]: print(f"{i}\t{S[i]}")
def merge():
    out = {l: {} for l in L}; done = set(); bad = []
    for f in sorted(glob.glob('/home/claude/bcbuild/i18n/t_*.jsonl')):
        for ln in open(f, encoding='utf-8'):
            ln = ln.strip()
            if not ln: continue
            try: r = json.loads(ln)
            except Exception as e: bad.append((f, ln[:60])); continue
            i = r[0]
            if len(r) != 6: bad.append((f, i)); continue
            for l, t in zip(L, r[1:]): out[l][S[i]] = t
            done.add(i)
    os.makedirs('/home/claude/mrzocchi/static/i18n', exist_ok=True)
    for l in L: json.dump(out[l], open(f'/home/claude/mrzocchi/static/i18n/{l}.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    miss = [i for i in range(len(S)) if i not in done]
    print('translated', len(done), '/', len(S), 'missing', len(miss), 'bad', bad[:5])
    return miss
if __name__ == '__main__':
    if sys.argv[1] == 'show': show(int(sys.argv[2]))
    else: m = merge(); print('first missing', m[:15])
