#!/usr/bin/env python3
"""Atualiza tudo: junta o vocabulário, regenera os PDFs e o caderno de áudio e cria o ZIP. Uso: python3 publicar.py [pasta_de_saida]"""
import os,subprocess,sys,zipfile,shutil
out=sys.argv[1] if len(sys.argv)>1 else "saida";os.makedirs(out,exist_ok=True)
for c in (["build.py"],["gerar_guia_belga.py","guia-comunicacao-neerlandes-belga.pdf"],["gerar_apostila.py","apostila-holandes-na-pratica.pdf"],["gerar_notebook.py"]):
    subprocess.run([sys.executable]+c,check=True)
z=zipfile.ZipFile(os.path.join(out,"holandes-na-pratica-offline.zip"),"w",zipfile.ZIP_DEFLATED)
for r,d,f in os.walk("."):
    d[:]=[x for x in d if x not in(out,"saida","__pycache__")]
    for x in f:
        p=os.path.join(r,x);arc=os.path.join("holandes-na-pratica",p)
        if x.endswith(".command"):
            zi=zipfile.ZipInfo(arc);zi.external_attr=0o755<<16;zi.compress_type=zipfile.ZIP_DEFLATED;z.writestr(zi,open(p,"rb").read())
        else:z.write(p,arc)
z.close()
for f in ("guia-comunicacao-neerlandes-belga.pdf","apostila-holandes-na-pratica.pdf","Criar_audio_do_curso.ipynb","gerar_audio.py"):shutil.copy(f,out)
print("Tudo atualizado em",out)
