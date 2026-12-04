#!/usr/bin/env python3
"""Colhe os textos falados em português/francês pelo Professor e pelo modo Áudio -> data/falas.json."""
import subprocess,time,json,sys
from playwright.sync_api import sync_playwright
R="/home/claude/proj/holandes-na-pratica"
p=subprocess.Popen(["python3","-m","http.server","8771"],cwd=R,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
out={}
JS="""()=>{pf={items:[],n:1,fim:1,k:0,play:false,ok:0,bad:0,mic:false};const T=new Set();
const add=t=>{if(t&&t.trim())T.add(I18N.tr(t).trim())};
for(const l of CU){try{aSteps(l.n).filter(x=>x.p).forEach(x=>add(x.t))}catch(e){}try{pfSteps(l.n).filter(x=>x.k=='pt').forEach(x=>add(x.t))}catch(e){}}
["Muito bem!","Excelente!","Perfeito!","Isso mesmo!","Boa!","Quase. A resposta certa é:","Ouve a resposta.","Revisão final.","Agora tu.","Em neerlandês diz-se:","Vamos por partes."].forEach(add);
return [...T]}"""
try:
  with sync_playwright() as pw:
    b=pw.chromium.launch()
    for lg in ("pt","fr"):
      pg=b.new_page();pg.goto("http://localhost:8771/");pg.evaluate(f"localStorage.setItem('hnp_lang','{lg}')");pg.reload()
      pg.wait_for_function("typeof CU!=='undefined'&&CU.length>0&&typeof aSteps==='function'",timeout=30000)
      out[lg]=pg.evaluate(JS);print(lg,len(out[lg]));pg.close()
    b.close()
finally:p.kill()
json.dump(out,open(R+"/data/falas.json","w",encoding="utf-8"),ensure_ascii=False,separators=(",",":"))
