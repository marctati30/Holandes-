#!/usr/bin/env python3
"""Cria vídeos MP4 das cenas (diálogos + lições): voz neural flamenga (Piper nl_BE: nathalie e rdh), imagem renderizada
com Playwright (tools/cena_video.html) e montagem com ffmpeg. Saída: videos/<id>.mp4, videos/<id>.jpg, videos/index.json.
Uso: python3 gerar_videos.py [--piper DIR] [--vozes DIR] [--ids d0,c1] [--max N]
Requer: ffmpeg, playwright (chromium), piper (github.com/rhasspy/piper) e vozes vits-piper-nl_BE-* (k2-fsa/sherpa-onnx, release tts-models)."""
import argparse,json,os,re,subprocess,sys,wave,hashlib,shutil,threading,http.server,functools,time
ROOT=os.path.dirname(os.path.abspath(__file__));os.chdir(ROOT)
ap=argparse.ArgumentParser();ap.add_argument("--piper",default="/home/claude/tts/piper");ap.add_argument("--vozes",default="/home/claude/tts")
ap.add_argument("--ids",default="");ap.add_argument("--max",type=int,default=0);ap.add_argument("--fps",type=int,default=12);ap.add_argument("--crf",type=int,default=31);ap.add_argument("--scale",type=float,default=2);ap.add_argument("--out",default="videos");a=ap.parse_args()
FEM={"Ana","Lisa","Oma","Mevrouw Peeters","Secretaresse","Receptie","Kassa","Balie","Bibliothecaris","Kapper","Bakker","Receptionist","Assistente","Caixa","Candidata","Cliente","Transeunte"}
MAS={"Jan","Tom","Peeters","Buurman","Dokter","Tandarts","Agent","Baas","Docent","Leraar","Monteur","Ober","Taxichauffeur","Chauffeur","Empregado","Entrevistador","Funcionário","Turista","Paciente"}
VOZ={"m":("rdh","nl_BE-rdh-medium"),"f":("nathalie","nl_BE-nathalie-medium")}
def lex():
    j=json.load(open("data/lex_br.json",encoding="utf-8"));ex=j.get("exatas",{});pares=sorted(j.get("pares",[]),key=lambda p:-len(p[0]))
    LET="A-Za-zÀ-ÿ";rx=[(re.compile("(^|[^"+LET+"-])("+re.escape(p[0])+")(?![A-Za-zÀ-ÿ])",re.I),p[1]) for p in pares]
    def cap(x,y): return y[:1].upper()+y[1:] if x[:1]!=x[:1].lower() and x[:1]==x[:1].upper() else y
    def f(t):
        k=t.strip().lower()
        if k in ex: return cap(t.strip(),ex[k])
        for r,to in rx: t=r.sub(lambda m:m.group(1)+cap(m.group(2),to),t)
        return t
    return f
BR=lex()
def scenes():
    S=[]
    for k,d in enumerate(json.load(open("data/dialogues.json",encoding="utf-8"))):
        S.append(dict(id=f"d{k}",kind="Diálogo",t=BR(d["t"]),sub=BR(d["ctx"]),who=d["who"],L=[dict(s=l[0],nl=l[1],pt=BR(l[3])) for l in d["l"]],note=BR(d.get("n","")),lvl=d.get("lvl","")))
    for l in json.load(open("data/curso.json",encoding="utf-8")):
        who=[]
        for r in l["l"]:
            if r[0] not in who: who.append(r[0])
        S.append(dict(id=f"c{l['n']}",kind="Lição %d"%l["n"],t=l["t"],sub="",who=who,L=[dict(s=who.index(r[0]),nl=r[1],pt=BR(r[3])) for r in l["l"]],note=BR((l.get("notas") or [""])[0]),lvl=""))
    return S
def genders(who):
    g=[]
    for i,n in enumerate(who[:2]):
        g.append("f" if n in FEM else "m" if n in MAS else None)
    if g[0] is None and (len(g)<2 or g[1] is None): g[0]="m"
    if g[0] is None: g[0]="f" if g[1]=="m" else "m"
    if len(g)>1 and g[1] is None: g[1]="f" if g[0]=="m" else "m"
    if len(g)>1 and g[0]==g[1]: g[1]="f" if g[0]=="m" else "m"
    return g
CACHE=os.path.join(a.out,"_wav");os.makedirs(CACHE,exist_ok=True)
def tts(text,gen,scale=1.0):
    v,mod=VOZ[gen];h=hashlib.md5(f"{v}|{scale}|{text}".encode()).hexdigest()[:16];p=os.path.join(CACHE,h+".wav")
    if not os.path.exists(p):
        d=os.path.join(a.vozes,"vits-piper-"+mod)
        r=subprocess.run([os.path.join(a.piper,"piper"),"--model",os.path.join(d,mod+".onnx"),"--config",os.path.join(d,mod+".onnx.json"),"--espeak_data",os.path.join(a.piper,"espeak-ng-data"),"--length_scale",str(scale),"--output_file",p],input=text.encode(),capture_output=True)
        if r.returncode or not os.path.exists(p): raise RuntimeError(r.stderr.decode()[-300:])
    return p
def readwav(p):
    w=wave.open(p);r=(w.getframerate(),w.getnframes());b=w.readframes(w.getnframes());w.close();return r[0],b
RATE=22050
def sil(sec): return b"\x00\x00"*int(RATE*sec)
STR=dict(rep="Sua vez",endt="Muito bem!",endp="Repita a cena em voz alta, quantas vezes quiser.",notel="Dica")
import numpy as np
ART=re.compile(r"^(de|het|een|'t)\s+",re.I)
EMO={}
for _x in json.load(open("data/imagens.json",encoding="utf-8")):
    _k=ART.sub("",_x["nl"].strip().lower())
    if " " not in _k and len(_k)>2: EMO.setdefault(_k,_x["e"])
for _k,_e in dict(dag="👋",hallo="👋",goedemorgen="☀️",goedemiddag="🌤️",goedenavond="🌙",dank="🙏",bedankt="🙏",alstublieft="🙏",alsjeblieft="🙏",sorry="😔",ja="👍",nee="🙅",koffie="☕",water="💧",bier="🍺",trein="🚆",fiets="🚲",huis="🏠").items(): EMO.setdefault(_k,_e)
THEMES=[("clinic",r"dokter|ziek|pijn|apotheek|gezond|ziekenhuis|tandarts|arts\b"),("cafe",r"café|restaurant|bestel|koffie|ober\b|menu|eten|drinken|bier|rekening|kelner|lekker"),("shop",r"winkel|supermarkt|kopen|boodschap|prijs|markt|kassa|bakker|euro|betalen"),("station",r"trein|station|bus\b|tram|reis|vliegtuig|luchthaven|ticket|taxi|hotel|vertrek|perron"),("office",r"werk|kantoor|vergadering|baas|collega|sollicit|bedrijf|presentatie|computer|e-mail|telefoon|afspraak"),("school",r"school|leer|\bles\b|student|taal|boek|universiteit|bibliotheek|cursus"),("home",r"huis|woon|familie|buur|keuken|kamer|thuis|moeder|vader|kinder|huur|slaap")]
def theme(sc):
    t=(sc["t"]+" "+" ".join(l["nl"] for l in sc["L"])).lower()
    for n,r in THEMES:
        if re.search(r,t): return n
    return "street"
def words_emo(words):
    out={}
    for i,w in enumerate(words):
        k=re.sub(r"[^\wÀ-ÿ'-]","",w.lower())
        if k in EMO: out[i]=(EMO[k],k)
    return out
def timeline(sc):
    """eventos (início,duração,tipo,dados,pcm) + áudio contínuo"""
    g=genders(sc["who"]);h=sum(map(ord,sc["t"]))*7%360;n=len(sc["L"]);ev=[];aud=[];T=[0.0]
    base=dict(id=sc["id"],h=h,who=sc["who"][:2],gd=g,tag=sc["kind"],theme=theme(sc))
    def put(dur,kind,d=None,pcm=None):
        ev.append((T[0],dur,kind,d or {}));aud.append(pcm if pcm is not None else sil(dur));T[0]+=dur
    put(2.8,"intro",dict(kind=sc["kind"],ti=sc["t"],sub=sc["sub"]))
    def speak(l,i,ph,scale):
        d=readwav(tts(l["nl"],g[l["s"]%len(g)],scale))[1];dur=len(d)/2/RATE
        put(dur,"say",dict(ph=ph,l=l,i=i,pcm=d),d);put(.45,"gap",dict(ph=ph,l=l,i=i));return dur
    for i,l in enumerate(sc["L"]): speak(l,i,"talk",1.0)
    for i,l in enumerate(sc["L"]):
        d=speak(l,i,"rep",1.3);put(max(2.4,d*1.25),"pause",dict(ph="rep",l=l,i=i))
    put(3.8,"end",dict(note=sc["note"]))
    tot=T[0];nf=int(np.ceil(tot*a.fps));pad=nf/a.fps-tot
    if pad>0: aud.append(sil(pad))
    return base,ev,b"".join(aud),tot,nf
def frames(sc,base,ev,aud,tot,nf):
    pcm=np.frombuffer(aud,dtype=np.int16).astype(np.float32);sp=int(RATE/a.fps);rms=np.zeros(nf)
    for f in range(nf):
        x=pcm[f*sp:(f+1)*sp]
        if len(x): rms[f]=np.sqrt((x*x).mean())
    v=rms[rms>200];ref=np.percentile(v,90) if len(v) else 1000
    mouth=np.clip(rms/ref,0,1)**.8;n=len(sc["L"]);p=0;m_prev=0
    for f in range(nf):
        t=f/a.fps
        while p<len(ev)-1 and ev[p][0]+ev[p][1]<=t: p+=1
        t0,dur,kind,d=ev[p];lt=t-t0;st=dict(base,t=round(t,3),g=round(100*t/tot))
        if kind=="intro": st.update(ph="intro",**d)
        elif kind=="end": st.update(ph="end",endt=STR["endt"],endp=STR["endp"],note=d["note"],notel=STR["notel"])
        else:
            l=d["l"];ph=d["ph"];words=l["nl"].split();tt=len(words)
            st.update(ph=ph,sp=l["s"]%2,words=words,wk=l["nl"],hl=-1,pt=l["pt"],lab=STR["rep"] if ph=="rep" else "",cnt=f"{d['i']+1}/{n}",m=0)
            if kind=="say":
                tot_c=sum(len(w)+1 for w in words);dd=dur;acc=0;j=0;ws=[]
                for w in words: ws.append((dd*acc/tot_c,dd*(acc+len(w)+1)/tot_c));acc+=len(w)+1
                j=max([x for x,(a0,a1) in enumerate(ws) if a0<=lt] or [0]);st["hl"]=j
                m=float(mouth[f]);m=m_prev*.4+m*.6;m_prev=m;st["m"]=round(m,2)
                E=words_emo(words)
                for x in sorted(E):
                    if ws[x][0]<=lt<ws[x][0]+max(1.1,ws[x][1]-ws[x][0]+.5): st.update(em=E[x][0],emw=E[x][1],ea=lt-ws[x][0])
                if lt<.12: st["hn"]=t0
            elif kind=="pause":
                st["rp"]=round(100*lt/dur);st["pz"]=1;m_prev=0
        yield st
def render(sc,page,out):
    base,ev,aud,tot,nf=timeline(sc);tmp=os.path.join(a.out,"_f_"+sc["id"]);shutil.rmtree(tmp,ignore_errors=True);os.makedirs(tmp)
    wav=os.path.join(tmp,"a.wav");w=wave.open(wav,"wb");w.setnchannels(1);w.setsampwidth(2);w.setframerate(RATE);w.writeframes(aud);w.close()
    pr=subprocess.Popen(["ffmpeg","-y","-loglevel","error","-f","image2pipe","-framerate",str(a.fps),"-c:v","mjpeg","-i","-","-i",wav,"-c:v","libx264","-preset","veryfast","-crf",str(a.crf),"-pix_fmt","yuv420p","-r",str(a.fps),"-c:a","aac","-b:a","64k","-ar","44100","-movflags","+faststart","-shortest",out],stdin=subprocess.PIPE)
    poster=None;pf=int((2.8+1.2)*a.fps)
    for k,st in enumerate(frames(sc,base,ev,aud,tot,nf)):
        page.evaluate("s=>frame(s)",st);b=page.screenshot(type="jpeg",quality=82,clip=dict(x=0,y=0,width=540,height=960));pr.stdin.write(b)
        if k==pf: poster=b
    pr.stdin.close();pr.wait()
    if pr.returncode: raise RuntimeError("ffmpeg")
    if poster:
        open(out[:-4]+"_p.jpg","wb").write(poster)
        subprocess.run(["ffmpeg","-y","-loglevel","error","-i",out[:-4]+"_p.jpg","-vf","scale=270:-1","-q:v","4",out[:-4]+".jpg"],check=True);os.remove(out[:-4]+"_p.jpg")
    shutil.rmtree(tmp,ignore_errors=True);return tot
def main():
    from playwright.sync_api import sync_playwright
    os.makedirs(a.out,exist_ok=True)
    class Q(http.server.SimpleHTTPRequestHandler):
        def log_message(*x):pass
    srv=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Q,directory=ROOT));threading.Thread(target=srv.serve_forever,daemon=True).start()
    S=scenes();ids=[x for x in a.ids.split(",") if x]
    if ids:S=[s for s in S if s["id"] in ids]
    if a.max:S=S[:a.max]
    idx_p=os.path.join(a.out,"index.json");idx={x["id"]:x for x in json.load(open(idx_p))} if os.path.exists(idx_p) else {}
    with sync_playwright() as p:
        b=p.chromium.launch();pg=b.new_page(viewport=dict(width=540,height=960),device_scale_factor=a.scale);pg.goto("http://127.0.0.1:%d/tools/cena_video.html"%srv.server_port);pg.wait_for_timeout(600)
        for n,sc in enumerate(S):
            out=os.path.join(a.out,sc["id"]+".mp4")
            if os.path.exists(out) and sc["id"] in idx:continue
            t0=time.time();tot=render(sc,pg,out)
            idx[sc["id"]]=dict(id=sc["id"],t=sc["t"],sub=sc["sub"] or sc["kind"],kind=sc["kind"],lvl=sc.get("lvl",""),dur=round(tot),size=os.path.getsize(out))
            json.dump(list(idx.values()),open(idx_p,"w"),ensure_ascii=False);print(sc["id"],round(tot),"s",os.path.getsize(out)//1024,"KB",round(time.time()-t0,1),"s render",flush=True)
        b.close()
main()
