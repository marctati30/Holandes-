#!/usr/bin/env python3
"""Cria Criar_audio_do_curso.ipynb (Google Colab) com os dados mais recentes embutidos (comprimidos)."""
import base64,gzip,json
b=lambda p:base64.b64encode(gzip.compress(open(p,"rb").read(),9)).decode()
N=len(json.load(open("data/curso.json",encoding="utf-8")))
cells=[]
def md(t):cells.append({"cell_type":"markdown","metadata":{},"id":"m%d"%len(cells),"source":t.strip().splitlines(True)})
def cd(t):cells.append({"cell_type":"code","metadata":{},"id":"c%d"%len(cells),"execution_count":None,"outputs":[],"source":t.strip().splitlines(True)})
md("# Curso de neerlandês em áudio (MP3)\n**Como usar:** toca em **Ambiente de execução → Executar tudo** e espera. Se pedir permissão, aceita. No fim, o ZIP com os MP3 é descarregado.\nSe o telemóvel bloquear o ecrã, o Colab pode parar: mantém o ecrã ligado. Se parar, volta a **Executar tudo**: o que já estava criado não é repetido.\nCada lição tem apresentação, diálogo, repetição lenta com pausas e antecipação (português, tu dizes, ouves a resposta). Uso pessoal.")
cd("!pip -q install edge-tts gTTS imageio-ffmpeg")
cd("import base64,gzip,os\nos.makedirs('data',exist_ok=True)\nF={"+",".join("'%s':'%s'"%(n,b(n)) for n in ["gerar_audio.py","data/curso.json","data/essenciais.json","data/lex_br.json"])+"}\nfor n,v in F.items():\n    open(n,'wb').write(gzip.decompress(base64.b64decode(v)))\nprint('Ficheiros prontos')")
cd("import subprocess,sys\nr=subprocess.run([sys.executable,'gerar_audio.py','--backend','edge','--licoes','1-1','--saida','teste'],capture_output=True,text=True)\nBACKEND='edge' if r.returncode==0 else 'gtts'\nprint('Voz usada:',BACKEND)\nif BACKEND=='gtts':print('(voz Microsoft indisponível; a usar a voz do Google)')")
cd("N=%d\nfor a in range(1,N+1,5):\n    b=min(a+4,N)\n    get_ipython().system(f'python gerar_audio.py --backend {BACKEND} --licoes {a}-{b} --saida audio')\nget_ipython().system(f'python gerar_audio.py --backend {BACKEND} --palavras --saida audio')\nprint('MP3 criados:',len([f for f in os.listdir('audio') if f.endswith('.mp3')]))"%N)
cd("import shutil\nfrom google.colab import files\nshutil.make_archive('curso_audio','zip','audio')\nfiles.download('curso_audio.zip')")
md("**Opcional:** para guardar no Google Drive, executa a célula seguinte e depois ouve com a app do Drive.")
cd("from google.colab import drive\ndrive.mount('/content/drive')\nshutil.copytree('audio','/content/drive/MyDrive/Holandes-Audio',dirs_exist_ok=True)\nprint('Guardado em O Meu Drive > Holandes-Audio')")
json.dump({"cells":cells,"metadata":{"colab":{"provenance":[]},"kernelspec":{"name":"python3","display_name":"Python 3"},"language_info":{"name":"python"}},"nbformat":4,"nbformat_minor":5},open("Criar_audio_do_curso.ipynb","w",encoding="utf-8"),ensure_ascii=False,indent=1)
print("notebook ok,",N,"lições")
