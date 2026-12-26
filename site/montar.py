# Junta modelo.html com as fotos e gera o site pronto (index.html, na pasta de cima)
import re,hashlib
from pathlib import Path
aqui=Path(__file__).resolve().parent
h=(aqui/"modelo.html").read_text(encoding="utf8")
h=h.replace("/*@@mapa3d.js@@*/",(aqui/"mapa3d.js").read_text(encoding="utf8"))
# As fotos ficam em arquivos separados: o celular só baixa cada uma quando ela vai aparecer.
# O código no fim do endereço muda junto com a foto, para ninguém ver a versão antiga.
def foto(m): return f"site/fotos/{m[1]}.jpg?v="+hashlib.md5((aqui/"fotos"/f"{m[1]}.jpg").read_bytes()).hexdigest()[:6]
h=re.sub(r"@@(\w+)@@",foto,h)
with open(aqui.parent/"index.html","w",encoding="utf8",newline="\n") as f: f.write(h)
print(len(h)//1024,"KB")
