# Copia e recorta as fotos da pasta "pedra" (os originais não são alterados)
from PIL import Image
import os
o=os.path.join(os.path.expanduser("~"),"OneDrive","Desktop","pedra")
def f(nome,arq,caixa=None,larg=1200,q=74):
    im=Image.open(os.path.join(o,arq)).convert("RGB")
    if caixa: w,h=im.size; im=im.crop(tuple(int(a*b) for a,b in zip(caixa,(w,h,w,h))))
    im.thumbnail((larg,larg)); im.save(f"fotos/{nome}.jpg",quality=q,optimize=True,progressive=True); print(nome,im.size,os.path.getsize(f"fotos/{nome}.jpg"))
f("entrada","unnamed.webp",larg=1360)
f("chales","unnamed (6).webp")
f("chales_h","unnamed (6).webp",(0,.2,1,.78))
f("serra","unnamed (1).webp")
f("campo","unnamed (3).webp",(0,.2,1,.7))
f("predio","unnamed (5).webp",(.28,.24,1,.77))
f("noite","unnamed (2).webp",(0,.12,1,.8))
f("pedra","unnamed (4).webp",larg=1000)
# segunda leva
f("fila","IMG-20210917-WA0027.jpg",(0,.04,1,.84))
f("capa","IMG_20210929_085540_903.jpg",q=80)
f("campo","IMG-20210917-WA0011.jpg",(.03,.12,1,1))
f("palco","IMG-20210917-WA0010.jpg",(0,.2,1,.92))
f("salao","e468a9fb-8325-4b48-920e-684a1f53cf0d.jpg",(0,.2,1,.95))
f("quiosque","IMG-20210917-WA0016.jpg",(0,.2,1,.75))
f("alameda","IMG-20210917-WA0015.jpg",(0,.1,1,.85))
f("tarde","97c71fc2-6992-4dea-9bbf-59d6124d4331.jpg",(0,.06,1,.8))
f("riacho","IMG_4388.jpg",(0,.25,1,1))
f("sol","Screenshot_20210114-154640.jpg",(.01,.02,.97,.97),q=70)
# deixa tudo leve para o celular
import glob
for p in glob.glob("fotos/*.jpg"):
    im=Image.open(p).convert("RGB"); n=os.path.basename(p)[:-4]
    l={"entrada":1200,"serra":1000,"capa":695}.get(n,600)
    im.thumbnail((l,l*2)); im.save(p,quality=60 if n!="capa" else 70,optimize=True,progressive=True)
# foto da abertura: inteira e com mais qualidade
f("estrada","IMG-20210917-WA0015.jpg",q=78)
