"""Builds comic pages in the original layout (1334x1125) from panel drawings.
Usage: python3 comic-art/make_page.py 85 88      -> comic-art/pages/p85.webp ...
A page is built only when all of its panels exist. Needs: pillow fonttools brotli"""
import io,json,os,sys
from PIL import Image,ImageDraw,ImageFont
from fontTools.ttLib import TTFont
from fontTools.merge import Merger
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); s=open(R+'/comics.html').read()
D,_=json.JSONDecoder().raw_decode(s[s.index('const DATA=')+11:])
F={}
for k in ('cyrillic','cyrillic-ext','latin'):
    b=io.BytesIO(); t=TTFont(f'{R}/assets/fonts/rubik-{k}-400-normal.woff2'); cm=set(t.getBestCmap()); t.flavor=None; t.save(b); F[k]=(cm,b.getvalue())
C={}
def font(ch,z):
    for k,(cm,b) in F.items():
        if ord(ch) in cm: return C.setdefault((k,z),ImageFont.truetype(io.BytesIO(b),z))
    raise SystemExit('No glyph for '+repr(ch))
def width(t,z): return sum(font(c,z).getlength(c) for c in t)
def text(d,x,y,t,z,col):            # y = baseline
    for c in t: f=font(c,z); d.text((x,y),c,font=f,fill=col,anchor='ls'); x+=f.getlength(c)
def wrap(t,z,w):
    L=['']
    for q in t.split():
        n=(L[-1]+' '+q).strip()
        if width(n,z)<=w: L[-1]=n
        else: L.append(q)
    return L
def art(ch,p,c): return f"{R}/comic-art/{ch['id']}/p{p}{c}.jpg"
os.makedirs(R+'/comic-art/pages',exist_ok=True)
for p in map(int,sys.argv[1:]):
    ch=[c for c in D['chapters'] if c['start']<=p][-1]; st=[x for x in ch['stories'] if x['start']<=p][-1]; T=D['text'][p-1]
    cs='s' if len(T)==1 else 'ab'; fs=[art(ch,p,c) for c in cs]
    if not all(map(os.path.exists,fs)): print(p,'missing',[os.path.basename(f) for f in fs if not os.path.exists(f)]); continue
    im=Image.new('RGB',(1334,1125),'white'); d=ImageDraw.Draw(im); RED,BK=(77,31,17),(28,26,24)
    text(d,42,49,ch['animal'],24,(110,40,25)); text(d,42+width(ch['animal'],24)+44,49,f"{p-ch['start']+1} / 14",24,(110,40,25)); text(d,42,118,st['title'],46,BK)
    def put(f,x,y,z):
        a=Image.open(f).convert('RGB'); m=min(a.size); a=a.crop(((a.width-m)//2,(a.height-m)//2,(a.width+m)//2,(a.height+m)//2)); im.paste(a.resize((z,z),Image.LANCZOS),(x,y))
    if cs=='s':
        put(fs[0],37,156,830); text(d,898,354,T[0][0],24,(110,40,25))
        for i,l in enumerate(wrap(T[0][1],28,400)): text(d,898,403+40*i,l,28,BK)
    else:
        for f,x,(w,t) in zip(fs,(37,677),T):
            put(f,x,158,616); text(d,x+7,828,w,24,(110,40,25))
            for i,l in enumerate(wrap(t,28,590)): text(d,x+7,878+40*i,l,28,BK)
    im.save(f'{R}/comic-art/pages/p{p}.webp',quality=90); print(p,'ok')
