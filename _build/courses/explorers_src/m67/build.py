import glob,os
k=open('/tmp/mzx/kit.js').read()
for f in sorted(glob.glob('/tmp/mzx/src/*.js')):
    s=open(f).read().replace('//@KIT\n',k)
    o='/home/claude/mrzocchi/static/js/explorers/'+os.path.basename(f)
    open(o,'w').write(s); print(os.path.basename(f),len(s.encode()))
import shutil
for f in glob.glob('/home/claude/mrzocchi/static/js/explorers/m-*.js'): shutil.copy(f,'/tmp/site-x1/js/explorers/')
