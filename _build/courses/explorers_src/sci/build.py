import os,re,sys,glob
SRC='/tmp/xb/src'; OUT='/home/claude/mrzocchi/static/js/explorers'
pre=open('/tmp/xb/prelude.js').read()
strings={}
names=sys.argv[1:] or [os.path.basename(f)[:-3] for f in sorted(glob.glob(SRC+'/*.js'))]
for n in names:
    body=open(f'{SRC}/{n}.js').read()
    head=body.split('\n',1)[0]
    js=f"{head}\n(function(){{'use strict';window.MZX=window.MZX||{{}};\n{pre}\nwindow.MZX['{n}']=function(el,api){{var T=api.T;\n{body.split(chr(10),1)[1]}\n}};}})();\n"
    open(f'{OUT}/{n}.js','w').write(js); os.makedirs('/tmp/site-x3/js/explorers',exist_ok=True); open(f'/tmp/site-x3/js/explorers/{n}.js','w').write(js)
    sz=len(js.encode())
    print(n, sz, 'OVER' if sz>18000 else '')
    for m in re.finditer(r"\bT\('((?:[^'\\]|\\.)*)'\)", js):
        strings.setdefault(m.group(1),set()).add(n)
import json; json.dump({k:sorted(v) for k,v in strings.items()},open('/tmp/xb/strings.json','w'))
