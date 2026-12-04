#!/usr/bin/env python3
"""Gera o curso em ficheiros MP3 (fones de ouvido, carro), com vozes em neerlandês da Bélgica e português.
Requisitos: Python 3 e UMA destas opções de voz (o ffmpeg é instalado automaticamente com imageio-ffmpeg):
  --backend edge   (pip install edge-tts imageio-ffmpeg; precisa de internet; vozes nl-BE e pt-BR da Microsoft)
  --backend piper  (offline; instala o Piper e descarrega modelos nl_BE e pt_PT; usa --piper-nl e --piper-pt)
  --backend gtts   (pip install gTTS; precisa de internet; voz do Google, sem sotaque belga)
  --backend teste  (só bips, para testar o processo)
Exemplos:
  python3 gerar_audio.py --backend edge --licoes 1-126
  python3 gerar_audio.py --backend edge --palavras
Uso pessoal; confirma os termos de uso do serviço de voz que escolheres."""
import argparse,asyncio,json,os,re,subprocess,sys,tempfile,wave
try:
    import imageio_ffmpeg;FF=imageio_ffmpeg.get_ffmpeg_exe()
except Exception:
    FF="ffmpeg"
ap=argparse.ArgumentParser()
ap.add_argument("--backend",default="edge",choices=["edge","gtts","piper","teste"])
ap.add_argument("--licoes",default="1-126");ap.add_argument("--saida",default="audio")
ap.add_argument("--voz-nl",default="nl-BE-ArnaudNeural");ap.add_argument("--voz-pt",default="pt-BR-FranciscaNeural")
ap.add_argument("--piper-nl");ap.add_argument("--piper-pt");ap.add_argument("--palavras",action="store_true");ap.add_argument("--refazer",action="store_true")
A=ap.parse_args()
os.makedirs(A.saida,exist_ok=True);TMP=tempfile.mkdtemp();N=[0]
def run(c):subprocess.run(c,check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
def wav(src,dst):run([FF,"-y","-i",src,"-ar","24000","-ac","1","-c:a","pcm_s16le",dst])
def dur(p):
    with wave.open(p) as w:return w.getnframes()/w.getframerate()
def sil(sec):
    N[0]+=1;o=f"{TMP}/s{N[0]}.wav";run([FF,"-y","-f","lavfi","-i","anullsrc=r=24000:cl=mono","-t",f"{sec:.2f}","-c:a","pcm_s16le",o]);return o
CACHE={}
def tts(txt,pt=False,slow=False):
    k=(txt,pt,slow)
    if k in CACHE:return CACHE[k]
    import time
    for i in range(5):
        try:
            CACHE[k]=_tts(txt,pt,slow);return CACHE[k]
        except Exception as e:
            print("  aviso:",type(e).__name__,"- a tentar de novo...",flush=True);time.sleep(2*(i+1))
    sys.exit("Falhou ao criar a voz. Tenta mais tarde ou usa --backend gtts.")
_LEX=None
def br(s):
    """português de Portugal -> português do Brasil (data/lex_br.json)"""
    global _LEX
    if _LEX is None:
        try:
            j=json.load(open("data/lex_br.json",encoding="utf-8"));_LEX=(j.get("exatas",{}),[(re.compile(r"(?<![A-Za-zÀ-ÿ-])"+re.escape(a)+r"(?![A-Za-zÀ-ÿ])",re.I),b) for a,b in sorted(j.get("pares",[]),key=lambda p:-len(p[0]))])
        except Exception: _LEX=({},[])
    ex,pr=_LEX;k=s.strip().lower()
    if k in ex: return ex[k]
    for r,b in pr: s=r.sub(lambda m:(b[:1].upper()+b[1:]) if m.group(0)[:1].isupper() else b,s)
    return s
def _tts(txt,pt=False,slow=False):
    if pt: txt=br(txt)
    N[0]+=1;o=f"{TMP}/t{N[0]}.wav"
    if A.backend=="teste":
        run([FF,"-y","-f","lavfi","-i",f"sine=frequency={300 if pt else 600}:duration={max(.6,len(txt)*(.09 if slow else .06)):.2f}","-ar","24000","-ac","1","-c:a","pcm_s16le",o]);return o
    if A.backend=="gtts":
        from gtts import gTTS
        mp=f"{TMP}/t{N[0]}.mp3";gTTS(txt,lang="pt" if pt else "nl",tld="com.br" if pt else "com",slow=slow).save(mp);wav(mp,o);return o
    if A.backend=="edge":
        import edge_tts
        mp=f"{TMP}/t{N[0]}.mp3";v=A.voz_pt if pt else A.voz_nl
        asyncio.run(edge_tts.Communicate(txt,v,rate="-25%" if slow else "+0%").save(mp));wav(mp,o);return o
    m=A.piper_pt if pt else A.piper_nl
    if not m:sys.exit("Indica --piper-nl e --piper-pt (ficheiros .onnx).")
    raw=f"{TMP}/r{N[0]}.wav";subprocess.run(["piper","--model",m,"--output_file",raw]+(["--length_scale","1.35"] if slow else []),input=txt.encode(),check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);wav(raw,o);return o
def junta(parts,out):
    L=f"{TMP}/lista.txt";open(L,"w").write("".join(f"file '{p}'\n" for p in parts))
    run([FF,"-y","-f","concat","-safe","0","-i",L,"-c:a","libmp3lame","-q:a","4",out]);print("OK",out)
def passos(l):
    L=l["l"];s=[];due={}
    s.append(("pt",f"Lição {l['n']}: {l['t']}. Vou ser o seu professor. Ouça, pense e responda em voz alta. Você não precisa decorar.",0))
    def rev(j):
        it=L[j];s.append(("pt",f"Como se diz: {it[3]}?",0));s.append(("p",3.5+len(it[1])*.09,0));s.append(("fb",j,0))
    for i,it in enumerate(L):
        w=it[1].split()
        s+=[("pt",f"Vamos aprender: {it[3]}",0),("pt","Em neerlandês, é assim:",0),("nl",it[1],.85)]
        if len(w)>=4:
            s.append(("pt","Vamos por partes.",0))
            for c in range(2,len(w),2):s+=[("nl"," ".join(w[-c:]),.8),("p",1.8+c*.5,0)]
        s+=[("pt","Agora você.",0),("p",2.5+len(w)*.7,0),("nl",it[1],.9)]
        for at in (i+2,i+4,i+8):due.setdefault(at,[]).append(i)
        for j in due.pop(i,[]):rev(j)
    rest=[]
    for k in sorted(due):
        for j in due[k]:
            if j not in rest:rest.append(j)
    if rest:
        s.append(("pt","Revisão final.",0))
        for j in rest:rev(j)
    s.append(("pt","Agora ouça o diálogo completo.",0))
    for it in L:s+=[("nl",it[1],1),("p",.8,0)]
    s.append(("pt",f"Muito bem! Fim da lição {l['n']}.",0))
    return s
def licao(l):
    n=l["n"]
    if os.path.exists(f"{A.saida}/licao-{n:02d}.mp3") and not A.refazer:print("Já existe: lição",n);return
    print("A criar a lição",n,"-",l["t"],flush=True)
    P=[]
    for k,v,r in passos(l):
        if k=="pt":P+=[tts(v,True),sil(.3)]
        elif k=="nl":P+=[tts(v,slow=(r<.95)),sil(.4)]
        elif k=="p":P.append(sil(v))
        else:P+=[tts("Ouve a resposta.",True),sil(.3),tts(l["l"][v][1],slow=True),sil(.8)]
    junta(P,f"{A.saida}/licao-{n:02d}.mp3")
def palavras():
    E=json.load(open("data/essenciais.json",encoding="utf-8"))["palavras"];P=[]
    for nl,pr,pt in E:
        a=tts(nl,slow=True);P+=[a,sil(dur(a)+1.5),tts(pt,True),sil(.8),tts(nl),sil(1.2)]
    junta(P,f"{A.saida}/100-palavras-mais-usadas.mp3")
if A.palavras:palavras()
else:
    C=json.load(open("data/curso.json",encoding="utf-8"));a,b=(A.licoes.split("-")+[A.licoes])[:2] if "-" in A.licoes else (A.licoes,A.licoes)
    for l in C:
        if int(a)<=l["n"]<=int(b):licao(l)
