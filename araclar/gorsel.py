# Kullanım: python3 gorsel.py <www klasörü> <çıktı.png> id1 id2 ...   (her proje: genel + montaj adımları, tüm sekmeler tıklanır)
import asyncio, sys, io, os, glob
from playwright.async_api import async_playwright
from PIL import Image
www,out,ids=os.path.abspath(sys.argv[1]),sys.argv[2],sys.argv[3:]
async def m():
  async with async_playwright() as p:
    ex=glob.glob('/opt/pw-browsers/chromium-*/chrome-linux/chrome')
    try: b=await p.chromium.launch()
    except Exception: b=await p.chromium.launch(executable_path=ex[0])
    pg=await b.new_page(viewport={'width':392,'height':700}); errs=[]
    pg.on('pageerror',lambda e: errs.append(str(e)))
    U='file://'+www+'/index.html'; rows=[]
    for i in ids:
      await pg.goto(U+'#/p/'+i); await pg.reload(); await pg.wait_for_timeout(80); r=[]
      r.append(await pg.locator('#v1').screenshot())
      for t in ['malzeme','kesim','sema','montaj']: await pg.click(f'.tabs button[data-t="{t}"]')
      n=await pg.evaluate('cur.c.steps.length')
      for k in range(n):
        r.append(await pg.locator('#v2').screenshot())
        if k<n-1: await pg.click('#nxt')
      rows.append(r)
    await b.close(); print('HATALAR',errs)
    c=Image.new('RGB',(240*max(map(len,rows)),205*len(rows)),'white')
    for y,r in enumerate(rows):
      for x,d in enumerate(r): c.paste(Image.open(io.BytesIO(d)).convert('RGB').resize((236,201)),(x*240,y*205))
    c.save(out)
    if errs: sys.exit(1)
asyncio.run(m())
