# Junta modelo.html com as fotos e gera o site pronto (index.html, na pasta de cima)
import re,base64
from pathlib import Path
aqui=Path(__file__).resolve().parent
h=(aqui/"modelo.html").read_text(encoding="utf8")
h=h.replace("/*@@mapa3d.js@@*/",(aqui/"mapa3d.js").read_text(encoding="utf8"))
h=re.sub(r"@@(\w+)@@",lambda m:"data:image/jpeg;base64,"+base64.b64encode((aqui/"fotos"/f"{m[1]}.jpg").read_bytes()).decode(),h)
with open(aqui.parent/"index.html","w",encoding="utf8",newline="\n") as f: f.write(h)
print(len(h)//1024,"KB")
