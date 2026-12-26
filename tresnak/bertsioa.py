#!/usr/bin/env python3
"""Argitaratu aurretik / antes de publicar:  python3 tresnak/bertsioa.py 20261226c

- Fitxategi bakoitzari bere edukiaren araberako ?v= jartzen dio: aldatu ez direnak ez dira berriz deskargatzen.
  Pone a cada archivo un ?v= calculado con su contenido: los que no cambian no se vuelven a descargar.
- <html data-v="…">: webgunearen bertsioa / versión de la web (sw.js).
- Hasierako pantailaren testuak data/ui.js fitxategitik kopiatzen ditu / copia de data/ui.js los textos de la primera pantalla.
"""
import hashlib, json, re, sys
from pathlib import Path
R = Path(__file__).resolve().parent.parent
if len(sys.argv) != 2 or not re.fullmatch(r"\d{8}[a-z]", sys.argv[1]): sys.exit(__doc__)
p = R / "index.html"; h = p.read_text(encoding="utf8")
h, n = re.subn(r'((?:src|href)=")((?:js|data|css)/[^"?]+)(?:\?v=\w+)?"',
    lambda m: f'{m[1]}{m[2]}?v={hashlib.sha1((R / m[2]).read_bytes()).hexdigest()[:10]}"', h)
h, a = re.subn(r'<html lang="eu" dir="ltr"(?: data-v="\w+")?>', f'<html lang="eu" dir="ltr" data-v="{sys.argv[1]}">', h)
u = (R / "data/ui.js").read_text(encoding="utf8")
f = lambda k: re.findall(k + r':("(?:[^"\\]|\\.)*")', u)
T = {l: [json.loads(x) for x in t] for l, t in zip(["eu", "es", "fr", "ar"], zip(f("heroL"), f("heroB1"), f("heroB2")))}
h, b = re.subn(r"/\*T\*/.*?/\*T\*/", lambda m: "/*T*/" + json.dumps(T, ensure_ascii=False, separators=(",", ":")) + "/*T*/", h)
assert a == b == 1 and len(T) == 4 and n > 70, (n, a, b, len(T))
p.write_text(h, encoding="utf8"); print(n, "fitxategi / archivos ·", sys.argv[1])
