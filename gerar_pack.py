#!/usr/bin/env python3
"""Gera o PACOTE DE ÁUDIO do aplicativo: um MP3 por palavra/frase em neerlandês (voz neural da Microsoft, flamengo).
O aplicativo toca automaticamente audio/nl/<id>.mp3 quando existir e usa a voz do aparelho nos restantes casos.

  pip install edge-tts          (precisa de internet)
  python3 gerar_pack.py                  # cria audio/nl/*.mp3 e audio/index.json (continua de onde parou)
  python3 gerar_pack.py --backend gtts   # alternativa: voz do Google (pip install gTTS), sem sotaque belga
  python3 gerar_pack.py --backend teste  # só para testar o processo (tons curtos, precisa de ffmpeg)

Corre sozinho no GitHub (ver .github/workflows/pages.yml), onde há internet."""
import argparse,asyncio,json,os,re,subprocess,sys,time
ap=argparse.ArgumentParser();ap.add_argument("--backend",default="edge",choices=["edge","gtts","teste"])
ap.add_argument("--voz",default="nl-BE-ArnaudNeural");ap.add_argument("--saida",default="audio");ap.add_argument("--max",type=int,default=0)
ap.add_argument("--paralelo",type=int,default=6);A=ap.parse_args()
M=0xffffffffffffffff
def fnv(t):
    h=0xcbf29ce484222325
    for b in t.strip().encode("utf-8"): h=((h^b)*0x100000001b3)&M
    return f"{h:016x}"
def J(f): return json.load(open(f"data/{f}.json",encoding="utf-8"))
def textos():
    T=["Goedemorgen, hoe gaat het met u?"]
    for w in J("vocab"): T+=[w["nl"],w.get("ex","")]
    for l in J("curso"): T+=[x[1] for x in l["l"]]
    e=J("essenciais");T+=[p[0] for p in e["palavras"]]
    for s in e["frases"]: T+=[i[0] for i in s["itens"]]
    for d in J("dialogues"): T+=[x[1] for x in d["l"]]
    for s in J("fonetica"): T+=[i[2] for i in s.get("itens",[]) if len(i)>2]
    seen={};
    for t in T:
        t=(t or "").strip()
        if t and t not in seen: seen[fnv(t)]=t
    return seen
D=os.path.join(A.saida,"nl");os.makedirs(D,exist_ok=True)
def mp3(h): return os.path.join(D,h+".mp3")
async def edge(h,t,sem):
    import edge_tts
    async with sem:
        for i in range(5):
            try:
                await edge_tts.Communicate(t,A.voz).save(mp3(h)+".tmp");os.replace(mp3(h)+".tmp",mp3(h));return True
            except Exception as ex:
                await asyncio.sleep(1.5*(i+1));err=ex
        print("  falhou:",t[:40],type(err).__name__,flush=True);return False
def gtts(h,t):
    from gtts import gTTS
    for i in range(4):
        try: gTTS(t,lang="nl").save(mp3(h));return True
        except Exception: time.sleep(2*(i+1))
    return False
def teste(h,t):
    subprocess.run(["ffmpeg","-y","-loglevel","quiet","-f","lavfi","-i",f"sine=frequency=500:duration={max(.3,min(2,len(t)*.04)):.2f}","-ac","1","-b:a","16k",mp3(h)],check=True);return True
def manifesto():
    ids=sorted(f[:-4] for f in os.listdir(D) if f.endswith(".mp3") and os.path.getsize(os.path.join(D,f))>200)
    json.dump(ids,open(os.path.join(A.saida,"index.json"),"w"),separators=(",",":"));return len(ids)
async def main():
    T=textos();falta=[(h,t) for h,t in T.items() if not (os.path.exists(mp3(h)) and os.path.getsize(mp3(h))>200)]
    if A.max: falta=falta[:A.max]
    print(f"{len(T)} textos, {len(falta)} por gerar (voz {A.voz if A.backend=='edge' else A.backend})",flush=True)
    ok=0
    if A.backend=="edge":
        sem=asyncio.Semaphore(A.paralelo)
        for i in range(0,len(falta),200):
            r=await asyncio.gather(*[edge(h,t,sem) for h,t in falta[i:i+200]]);ok+=sum(r);manifesto();print(f"  {i+len(r)}/{len(falta)}",flush=True)
    else:
        f=gtts if A.backend=="gtts" else teste
        for i,(h,t) in enumerate(falta,1):
            ok+=bool(f(h,t))
            if i%100==0: manifesto();print(f"  {i}/{len(falta)}",flush=True)
    n=manifesto();print(f"Pacote: {n}/{len(T)} ficheiros em {A.saida}/nl ({ok} novos)")
    sys.exit(0 if n>=len(T)*0.9 or A.max else 1)
asyncio.run(main())
