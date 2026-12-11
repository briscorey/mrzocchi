import sys, glob, os, asyncio
from playwright.async_api import async_playwright
OUT='/home/claude/mrzocchi/static/img/scenes'; R='/tmp/scenes-maths/png'; os.makedirs(R, exist_ok=True)
pat = sys.argv[1] if len(sys.argv)>1 else 'math-*'
T=int(sys.argv[2]) if len(sys.argv)>2 else 2300
RM=len(sys.argv)>3
SUF=('-rm' if RM else '')+('' if T==2300 else f'-t{T}')
bgs=['#ED7100','#19A887','#2C6E91']
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={'width':1000,'height':340}, reduced_motion='reduce' if RM else 'no-preference')
        for i,f in enumerate(sorted(glob.glob(f'{OUT}/{pat}.svg'))):
            n=os.path.basename(f)[:-4]; import base64; src='<img style="width:100%" src="data:image/svg+xml;base64,'+base64.b64encode(open(f,'rb').read()).decode()+'">'; bg=bgs[i%3]
            html=f'<body style="margin:0;background:{bg};display:flex;gap:20px;padding:20px;align-items:flex-start"><div style="width:480px">{src}</div><div style="width:240px" id=s>{src}</div></body>'
            await pg.set_content(html); await pg.wait_for_timeout(T)
            await pg.screenshot(path=f'{R}/{n}{SUF}.png', clip={'x':0,'y':0,'width':800,'height':340})
        await b.close()
asyncio.run(main())
