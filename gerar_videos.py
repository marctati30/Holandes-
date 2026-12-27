#!/usr/bin/env python3
"""Cria vídeos MP4 das cenas (diálogos + lições): voz neural flamenga (Piper nl_BE: nathalie e rdh), imagem renderizada
com Playwright (tools/cena_video.html) e montagem com ffmpeg. Saída: videos/<id>.mp4, videos/<id>.jpg, videos/index.json.
Uso: python3 gerar_videos.py [--piper DIR] [--vozes DIR] [--ids d0,c1] [--max N]
Requer: ffmpeg, playwright (chromium), piper (github.com/rhasspy/piper) e vozes vits-piper-nl_BE-* (k2-fsa/sherpa-onnx, release tts-models)."""
import argparse,json,os,re,subprocess,sys,wave,hashlib,shutil,threading,http.server,functools,time
ROOT=os.path.dirname(os.path.abspath(__file__));os.chdir(ROOT)
ap=argparse.ArgumentParser();ap.add_argument("--piper",default="/home/claude/tts/piper");ap.add_argument("--vozes",default="/home/claude/tts")
ap.add_argument("--ids",default="");ap.add_argument("--max",type=int,default=0);ap.add_argument("--fps",type=int,default=8);ap.add_argument("--out",default="videos");a=ap.parse_args()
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
def timeline(sc):
    """segmentos: (duração, estado) e áudio PCM contínuo"""
    g=genders(sc["who"]);h=sum(map(ord,sc["t"]))*7%360;n=len(sc["L"]);base=dict(h=h,who=sc["who"],tag=sc["kind"])
    segs=[];aud=[b""]
    def put(dur,st,data=None):
        segs.append((dur,st));aud.append(data if data is not None else sil(dur))
    put(2.6,dict(base,ph="intro",kind=sc["kind"],t=sc["t"],sub=sc["sub"]))
    def voice(l,scale):
        p=tts(l["nl"],g[l["s"]%len(g)],scale);r,d=readwav(p);assert r==RATE;return d
    def talk(l,i,ph,scale,show_pt):
        d=voice(l,scale);dur=len(d)/2/RATE;words=l["nl"].split();tot=sum(len(w)+1 for w in words);acc=0;ws=[]
        for w in words:ws.append((dur*acc/tot,dur*(acc+len(w)+1)/tot));acc+=len(w)+1
        steps=max(1,int(dur*a.fps+.999));chunk=len(d)//steps//2*2
        for k in range(steps):
            tt=k/a.fps;j=max([x for x,(p0,p1) in enumerate(ws) if p0<=tt] or [0])
            piece=d[k*chunk:(k+1)*chunk] if k<steps-1 else d[k*chunk:]
            put(len(piece)/2/RATE,dict(base,ph=ph,sp=l["s"]%2,m=k%2,words=words,hl=j,pt=l["pt"] if show_pt else "",lab=STR["rep"] if ph=="rep" else "",cnt=f"{i+1}/{n}"),piece)
        put(.45,dict(base,ph=ph,sp=l["s"]%2,m=0,words=words,hl=-1,pt=l["pt"] if show_pt else "",lab=STR["rep"] if ph=="rep" else "",cnt=f"{i+1}/{n}"))
        return dur
    for i,l in enumerate(sc["L"]): talk(l,i,"talk",1.0,True)
    for i,l in enumerate(sc["L"]):
        d=talk(l,i,"rep",1.3,True);pause=max(2.4,d*1.25);steps=int(pause*a.fps)
        words=l["nl"].split()
        for k in range(steps):
            put(1/a.fps,dict(base,ph="rep",sp=l["s"]%2,m=0,words=words,hl=-1,pt=l["pt"],lab=STR["rep"],cnt=f"{i+1}/{n}",rp=round(100*k/steps)))
    put(3.8,dict(base,ph="end",endt=STR["endt"],endp=STR["endp"],note=sc["note"],notel=STR["notel"]))
    tot=sum(d for d,_ in segs);t=0
    for k,(d,st) in enumerate(segs):
        st["g"]=round(100*t/tot);t+=d
    return segs,b"".join(aud),tot
def render(sc,page,out):
    segs,aud,tot=timeline(sc);tmp=os.path.join(a.out,"_f_"+sc["id"]);shutil.rmtree(tmp,ignore_errors=True);os.makedirs(tmp)
    # funde estados idênticos consecutivos
    M=[]
    for d,st in segs:
        k=json.dumps(st,sort_keys=True)
        if M and M[-1][1]==k: M[-1][0]+=d
        else: M.append([d,k,st])
    names={};lst=[]
    for d,k,st in M:
        if k not in names:
            f=os.path.join(tmp,"%d.png"%len(names));page.evaluate("s=>draw(s)",st);page.screenshot(path=f,clip=dict(x=0,y=0,width=540,height=960));names[k]=f
        lst.append((names[k],d))
    with open(os.path.join(tmp,"l.txt"),"w") as fh:
        for f,d in lst: fh.write("file '%s'\nduration %.4f\n"%(os.path.abspath(f),d))
        fh.write("file '%s'\n"%os.path.abspath(lst[-1][0]))
    wav=os.path.join(tmp,"a.wav")
    w=wave.open(wav,"wb");w.setnchannels(1);w.setsampwidth(2);w.setframerate(RATE);w.writeframes(aud);w.close()
    subprocess.run(["ffmpeg","-y","-loglevel","error","-f","concat","-safe","0","-i",os.path.join(tmp,"l.txt"),"-i",wav,"-vf","fps=%d,format=yuv420p"%a.fps,"-c:v","libx264","-preset","veryfast","-crf","28","-tune","stillimage","-c:a","aac","-b:a","64k","-ar","44100","-movflags","+faststart","-shortest",out],check=True)
    first=[f for f,_ in lst if f][1] if len(lst)>1 else lst[0][0]
    subprocess.run(["ffmpeg","-y","-loglevel","error","-i",first,"-vf","scale=270:-1","-q:v","4",out[:-4]+".jpg"],check=True)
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
        b=p.chromium.launch();pg=b.new_page(viewport=dict(width=540,height=960));pg.goto("http://127.0.0.1:%d/tools/cena_video.html"%srv.server_port);pg.wait_for_timeout(600)
        for n,sc in enumerate(S):
            out=os.path.join(a.out,sc["id"]+".mp4")
            if os.path.exists(out) and sc["id"] in idx:continue
            t0=time.time();tot=render(sc,pg,out)
            idx[sc["id"]]=dict(id=sc["id"],t=sc["t"],sub=sc["sub"] or sc["kind"],kind=sc["kind"],lvl=sc.get("lvl",""),dur=round(tot),size=os.path.getsize(out))
            json.dump(list(idx.values()),open(idx_p,"w"),ensure_ascii=False);print(sc["id"],round(tot),"s",os.path.getsize(out)//1024,"KB",round(time.time()-t0,1),"s render",flush=True)
        b.close()
main()
