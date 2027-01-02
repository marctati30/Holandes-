#!/usr/bin/env python3
"""Junta data/vocab/*.json em data/vocab.json, valida e atualiza a cache offline (sw.js)."""
import json,glob,re,hashlib,collections,sys,os
req=["lvl","tema","nl","pt","pron","cat","ex","expt"]
meta={"A1":600,"A2":800,"B1":1000,"B2":1000,"C1":600}
V,seen,erros=[],set(),[]
for f in sorted(glob.glob("data/vocab/*.json")):
    for e in json.load(open(f,encoding="utf-8")):
        k=(e.get("nl","").strip().lower(),e.get("pt","").strip().lower())
        miss=[c for c in req if not str(e.get(c,"")).strip()]
        if miss: erros.append(f"{f}: {e.get('nl')} sem {miss}")
        elif e["lvl"] not in meta: erros.append(f"{f}: nível inválido {e['lvl']}")
        elif k in seen: erros.append(f"{f}: duplicado {k[0]}")
        else: seen.add(k);e.setdefault("info","");e.setdefault("ctx","");V.append(e)
for i,e in enumerate(V,1): e["id"]=i
json.dump(V,open("data/vocab.json","w",encoding="utf-8"),ensure_ascii=False)
c=collections.Counter(e["lvl"] for e in V)
print("Total:",len(V),"| Temas:",len({e['tema'] for e in V}))
for l,m in meta.items(): print(f"  {l}: {c[l]}/{m}")
print("Meta mínima 3.000:","ATINGIDA" if len(V)>=3000 else "NÃO atingida")
print("Erros:",len(erros));[print("  ",x) for x in erros[:20]]
m5=hashlib.md5()
for f in ["index.html","i18n.js","extra.js","jogo.js","voz.js","lang.js","wrd.js","srs.js","scene3d.js","avatar3d.js","cenas.js","aventura.js","home.js","learn.js","polish.js","gram.js","icons.js"]+sorted(glob.glob("data/*.json")): m5.update(open(f,"rb").read())
h=m5.hexdigest()[:8]
s=open("sw.js",encoding="utf-8").read()
s=re.sub(r'const V="[^"]*"',f'const V="holandes-{h}"',s,1);open("sw.js","w",encoding="utf-8").write(s)
sys.exit(1 if erros else 0)
