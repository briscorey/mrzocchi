import sys,glob
from PIL import Image
suf=sys.argv[1]; files=sorted(glob.glob(f'/tmp/scenes-maths/png/math-*-u?{suf}.png'))
for k in range(0,len(files),6):
    S=Image.new('RGB',(960,900),'white')
    for j,f in enumerate(files[k:k+6]):
        im=Image.open(f).crop((20,20,500,320)); S.paste(im,((j%2)*480,(j//2)*300))
    S.save(f'/tmp/scenes-maths/png/sheet{suf}-{k//6}.png')
