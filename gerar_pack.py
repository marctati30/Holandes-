#!/usr/bin/env python3
"""Gera o PACOTE DE ÁUDIO do aplicativo: um MP3 por palavra/frase em neerlandês (voz neural flamenga), e também as falas em português do Brasil e em francês do Professor/Áudio.
O aplicativo toca automaticamente audio/nl/<id>.mp3 quando existir e usa a voz do aparelho nos restantes casos.

  pip install edge-tts          (precisa de internet)
  python3 gerar_pack.py                  # cria audio/nl/*.mp3 e audio/index.json (continua de onde parou)
  python3 gerar_pack.py --backend gtts   # alternativa: voz do Google (pip install gTTS), sem sotaque belga
  python3 gerar_pack.py --backend teste  # só para testar o processo (tons curtos, precisa de ffmpeg)

Corre sozinho no GitHub (ver .github/workflows/pages.yml), onde há internet."""
import argparse,asyncio,json,os,re,subprocess,sys,time
ap=argparse.ArgumentParser();ap.add_argument("--backend",default="edge",choices=["edge","gtts","teste"])
ap.add_argument("--idiomas",default="nl,pt,fr,en,es,it,de");ap.add_argument("--saida",default="audio");ap.add_argument("--max",type=int,default=0)
ap.add_argument("--paralelo",type=int,default=6);A=ap.parse_args()
VOZ={"nl":"nl-BE-ArnaudNeural","pt":"pt-BR-FranciscaNeural","fr":"fr-FR-DeniseNeural","en":"en-GB-SoniaNeural","es":"es-ES-ElviraNeural","it":"it-IT-ElsaNeural","de":"de-DE-KatjaNeural"}
M=0xffffffffffffffff
def fnv(t):
    h=0xcbf29ce484222325
    for b in t.strip().encode("utf-8"): h=((h^b)*0x100000001b3)&M
    return f"{h:016x}"
def J(f): return json.load(open(f"data/{f}.json",encoding="utf-8"))
def dedup(T):
    seen={}
    for t in T:
        t=(t or "").strip()
        if t and t not in seen: seen[fnv(t)]=t
    return seen
def _lex():
    import re
    j=json.load(open("data/lex_br.json",encoding="utf-8"));ex=j.get("exatas",{});pares=sorted(j.get("pares",[]),key=lambda p:-len(p[0]))
    LET="A-Za-zÀ-ÿ"
    rx=[(re.compile("(^|[^"+LET+"-])("+re.escape(p[0])+")(?![A-Za-zÀ-ÿ])",re.I),p[1]) for p in pares]
    def cap(a,b): return b[:1].upper()+b[1:] if a[:1]!=a[:1].lower() and a[:1]==a[:1].upper() else b
    def f(t):
        k=t.strip().lower()
        if k in ex: return cap(t.strip(),ex[k])
        for r,to in rx: t=r.sub(lambda m:m.group(1)+cap(m.group(2),to),t)
        return t
    return f
def palavras(lg):
    """palavras do vocabulário na língua lg (para quem aprende essa língua); texto igual ao que o app fala"""
    V=J("vocab");T=[]
    if lg in("en","es","it","de"):
        tr=J("tr");o={"en":0,"es":2,"it":4,"de":6}[lg]
        for i in range(len(V)):
            r=tr.get(str(i+1))
            if r: T.append(r[o])
    elif lg=="fr":
        m=J("fr")["m"]
        T=[m.get(w["pt"],"") for w in V]
    elif lg=="pt":
        f=_lex();T=[f(w["pt"]) for w in V]
    return T
def textos(lg):
    if lg!="nl":
        T=[]
        try: T=list(J("falas")[lg])
        except Exception: pass
        try: T+=palavras(lg)
        except Exception as e: print("palavras",lg,e)
        return dedup(T)
    T=["Goedemorgen, hoe gaat het met u?"]
    for w in J("vocab"): T+=[w["nl"],w.get("ex","")]
    for l in J("curso"): T+=[x[1] for x in l["l"]]
    e=J("essenciais");T+=[p[0] for p in e["palavras"]]
    for s in e["frases"]: T+=[i[0] for i in s["itens"]]
    for d in J("dialogues"): T+=[x[1] for x in d["l"]]
    for a in J("aventuras"):
        for c in a["scenes"]: T+=[c["nl"]]+[o["nl"] for o in c["opts"]]
    for s in J("fonetica"): T+=[i[2] for i in s.get("itens",[]) if len(i)>2]
    return dedup(T)
def mp3(lg,h): return os.path.join(A.saida,lg,h+".mp3")
async def edge(lg,h,t,sem):
    import edge_tts
    async with sem:
        for i in range(5):
            try:
                await edge_tts.Communicate(t,VOZ[lg]).save(mp3(lg,h)+".tmp");os.replace(mp3(lg,h)+".tmp",mp3(lg,h));return True
            except Exception as ex:
                await asyncio.sleep(1.5*(i+1));err=ex
        print("  falhou:",t[:40],type(err).__name__,flush=True);return False
def gtts(lg,h,t):
    from gtts import gTTS
    for i in range(4):
        try: gTTS(t,lang=lg,tld="com.br" if lg=="pt" else "com").save(mp3(lg,h));return True
        except Exception: time.sleep(2*(i+1))
    return False
def teste(lg,h,t):
    subprocess.run(["ffmpeg","-y","-loglevel","quiet","-f","lavfi","-i",f"sine=frequency=500:duration={max(.3,min(2,len(t)*.04)):.2f}","-ac","1","-b:a","16k",mp3(lg,h)],check=True);return True
def manifesto(lg):
    D=os.path.join(A.saida,lg)
    ids=sorted(f[:-4] for f in os.listdir(D) if f.endswith(".mp3") and os.path.getsize(os.path.join(D,f))>200)
    nome="index.json" if lg=="nl" else f"index_{lg}.json"
    json.dump(ids,open(os.path.join(A.saida,nome),"w"),separators=(",",":"));return len(ids)
async def um(lg):
    os.makedirs(os.path.join(A.saida,lg),exist_ok=True)
    T=textos(lg)
    falta=[(h,t) for h,t in T.items() if not (os.path.exists(mp3(lg,h)) and os.path.getsize(mp3(lg,h))>200)]
    if A.max: falta=falta[:A.max]
    print(f"[{lg}] {len(T)} textos, {len(falta)} por gerar (voz {VOZ[lg] if A.backend=='edge' else A.backend})",flush=True)
    ok=0
    if A.backend=="edge":
        sem=asyncio.Semaphore(A.paralelo)
        for i in range(0,len(falta),200):
            r=await asyncio.gather(*[edge(lg,h,t,sem) for h,t in falta[i:i+200]]);ok+=sum(r);manifesto(lg);print(f"  {i+len(r)}/{len(falta)}",flush=True)
    else:
        f=gtts if A.backend=="gtts" else teste
        for i,(h,t) in enumerate(falta,1):
            ok+=bool(f(lg,h,t))
            if i%100==0: manifesto(lg);print(f"  {i}/{len(falta)}",flush=True)
    n=manifesto(lg);print(f"[{lg}] Pacote: {n}/{len(T)} ficheiros ({ok} novos)",flush=True)
    return n>=len(T)*0.9 or bool(A.max)
async def main():
    bom=True
    for lg in A.idiomas.split(","):
        if not await um(lg): bom=False
    sys.exit(0 if bom else 1)
asyncio.run(main())
