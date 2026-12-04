#!/usr/bin/env python3
"""Guia resumido de comunicação (neerlandês da Bélgica, para falantes de português). Uso: python3 build.py && python3 gerar_guia_belga.py"""
import json,sys,collections
from xml.sax.saxutils import escape as E
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import BaseDocTemplate,PageTemplate,Frame,Paragraph,Spacer,PageBreak,Table,TableStyle,KeepTogether
F="/usr/share/fonts/truetype/dejavu/"
for n,f in (("R","DejaVuSansCondensed.ttf"),("B","DejaVuSansCondensed-Bold.ttf"),("I","DejaVuSansCondensed-Oblique.ttf")):pdfmetrics.registerFont(TTFont(n,F+f))
pdfmetrics.registerFontFamily("R",normal="R",bold="B",italic="I",boldItalic="B")
OUT=sys.argv[1] if len(sys.argv)>1 else "guia-comunicacao-neerlandes-belga.pdf"
L=lambda f:json.load(open("data/"+f,encoding="utf-8"))
V,ES,BG,GM,FO,DL=L("vocab.json"),L("essenciais.json"),L("belga.json"),L("guia.json"),L("fonetica.json"),L("dialogues.json")
AC=colors.HexColor("#e8590c");BL=colors.HexColor("#1c4fa1");GR=colors.HexColor("#6a7388");LN=colors.HexColor("#e6dfd2")
S=lambda n,**k:ParagraphStyle(n,fontName=k.pop("fontName","R"),**k)
sT=S("t",fontSize=27,leading=33,textColor=AC,fontName="B");sS=S("s",fontSize=13,leading=18,textColor=BL)
h1=S("h1",fontSize=18,leading=22,textColor=AC,fontName="B",spaceAfter=7);h2=S("h2",fontSize=12,leading=15,textColor=BL,fontName="B",spaceBefore=8,spaceAfter=3)
b=S("b",fontSize=9.4,leading=13);sm=S("sm",fontSize=8,leading=10);smg=S("smg",fontSize=7.4,leading=9,textColor=GR)
def foot(c,d):
    c.saveState();c.setFont("R",8);c.setFillColor(GR);c.drawString(15*mm,9*mm,"Guia de comunicação · neerlandês da Bélgica");c.drawRightString(A4[0]-15*mm,9*mm,"Página %d"%d.page);c.restoreState()
doc=BaseDocTemplate(OUT,pagesize=A4,leftMargin=15*mm,rightMargin=15*mm,topMargin=14*mm,bottomMargin=16*mm,title="Guia de comunicação — neerlandês da Bélgica")
doc.addPageTemplates([PageTemplate(id="p",frames=[Frame(doc.leftMargin,doc.bottomMargin,doc.width,doc.height)],onPage=foot)])
W=doc.width;st=[]
T=lambda rows,cw,extra=[]:Table(rows,colWidths=cw,style=TableStyle([("VALIGN",(0,0),(-1,-1),"TOP"),("LINEBELOW",(0,0),(-1,-1),.3,LN)]+extra))
P=lambda t,s=sm:Paragraph(t,s)
# capa
st+=[Spacer(1,50*mm),P("GUIA DE COMUNICAÇÃO",sT),P("Neerlandês da Bélgica (Flandres)",sT),Spacer(1,6*mm),P("Para falantes de português que querem aprender a falar e a comunicar",sS),Spacer(1,12*mm),P("Resumo prático: método de estudo, plano de 12 semanas, pronúncia, regras essenciais, palavras e frases mais usadas, variantes flamengas e diálogos.",b),Spacer(1,8*mm),P("Aviso: este guia foi preparado sem confirmação em dicionários oficiais nem por falantes nativos. Confirma dúvidas na Woordenlijst Nederlandse Taal, no Van Dale ou com um professor.",smg),PageBreak()]
# método
st+=[P("Como este guia ensina",h1),P("O guia segue o espírito do Assimil (onda passiva e onda ativa, uma lição por dia, notas curtas, revisões), junta a antecipação oral do método Pimsleur (dizer a frase antes de ouvir a resposta) e a repetição espaçada com recuperação ativa, que a investigação indica ser muito eficaz para fixar vocabulário. Como o Assimil dá pouca prática oral, acrescentámos fala em voz alta e shadowing.",b),Spacer(1,4)]
for t,x in [("1. Lição 0 primeiro","Lê a pronúncia essencial e as regras mínimas (páginas seguintes) antes da lição 1. Volta lá sempre que tiveres dúvidas."),("2. Onda passiva (lições 1–7 e seguintes)","Uma lição por dia, cerca de 25 minutos. Passo 1: ouve o áudio com o texto tapado. Passo 2: lê o diálogo com a tradução e ouve outra vez. Passo 3: repete cada frase em voz alta (shadowing: ouve e repete logo a seguir). Passo 4: lê as notas. Não precisas de decorar."),("3. Antecipação oral","Cobre o neerlandês, lê a frase em português e diz-a em voz alta. Só depois confirma. É o passo que mais treina a fala."),("4. Onda ativa (a partir da lição 8)","Além da lição nova, volta à lição de 7 dias antes: lê o português e traduz para neerlandês, em voz alta e por escrito. Corrige depois com o texto original."),("5. Revisões","A cada 7.ª lição há uma revisão. Repete as frases até as dizeres sem hesitar."),("6. Recuperação espaçada","Revê frases e palavras ao fim de 1, 3, 7 e 14 dias. Tenta lembrar-te antes de ver a resposta. A aplicação faz isto com os cartões."),("7. Ouvir mais","Ouve neerlandês um pouco acima do teu nível (por exemplo, rádio e notícias flamengas) e repete em voz baixa.")]:st+=[P("<b>%s</b>"%E(t),b),P(E(x),b),Spacer(1,3)]
st+=[P("Ciclo diário (25 minutos)",h2),T([[P(E(a),sm),P(E(c),sm)] for a,c in [("5 min · Passivo","Lição nova: ouvir sem texto e depois com texto."),("5 min · Repetir","Shadowing das frases da lição."),("5 min · Notas","Ler as notas e os exemplos."),("5 min · Antecipar","Português → dizer em voz alta → confirmar."),("5 min · Onda ativa","Lição de 7 dias antes: traduzir para neerlandês.")]],[34*mm,W-34*mm]),PageBreak()]
# pronúncia
st+=[P("Lição 0 · Pronúncia essencial",h1)]
for s_ in FO:
    if s_["sec"].startswith(("Consoantes","Ditongos","Regras","Erros")):
        st+=[P(E(s_["sec"]),h2),T([[P("<b>%s</b>"%E(i[0]),sm),P(E(i[1]),sm),P("<b>%s</b> · <i>%s</i> · %s"%(E(i[2]),E(i[4]),E(i[3])),sm)] for i in s_["itens"]],[24*mm,W*.44,W-24*mm-W*.44])]
st.append(P("Na Flandres o “g” costuma ser mais suave do que nos Países Baixos; ouve falantes flamengos e imita-os.",smg));st.append(PageBreak())
# gramática mínima
st+=[P("Lição 0 · Regras mínimas para falar",h1)]
for s_ in GM[:4]:
    st+=[P(E(s_["sec"]),h2),T([[P(E(i[0]),sm),P("<b>%s</b><br/><font color='#6a7388'>%s</font>"%(E(i[1]),E(i[2])),sm)] for i in s_["itens"]],[W*.46,W*.54])]
st.append(PageBreak())
st+=[P("Plano de 12 semanas",h1),T([[P("<b>%s</b>"%E(a),sm),P(E(c),sm)] for a,c in [("Semanas 1–2","Sons, cumprimentos, números, as 100 palavras mais usadas."),("Semanas 3–4","Frases por situação (café, compras, transportes) e perguntas básicas."),("Semanas 5–6","Presente, ordem da frase, negação, horas, dias e datas."),("Semanas 7–8","Passado e perfeito; contar o que fizeste; conversas curtas."),("Semanas 9–10","Ouvir notícias simples; telefone; pedir ajuda e repetir."),("Semanas 11–12","Diálogos longos, mensagens escritas, simulação (consulta, banco, emprego).")]],[32*mm,W-32*mm]),Spacer(1,6),P("Depois do plano, continua com o vocabulário por temas na aplicação e procura prática com falantes nativos.",b),PageBreak()]
CU=L("curso.json")
st+=[P("Curso em lições",h1),P("Uma lição por dia. <b>Cada lição:</b> 1) ouve com o texto tapado; 2) lê e repete em voz alta; 3) lê as notas; 4) antecipa (cobre o neerlandês e diz a frase a partir do português); 5) faz os exercícios A e B. <b>A partir da lição 8</b> faz também a onda ativa. As soluções estão no fim das lições.",b),PageBreak()]
sol=[]
for l in CU:
    blk=[P("Lição %d — %s"%(l["n"],E(l["t"])),h1)]
    if l["n"]>7:
        pr_=[x for x in CU if x["n"]==l["n"]-7]
        if pr_:blk.append(P("<font color='#e8590c'><b>Onda ativa de hoje:</b> revê a lição %d (traduz do português para o neerlandês).</font>"%pr_[0]["n"],sm))
    for x in l["l"]:blk.append(T([[P("<b>%s</b>"%E(x[0]),sm),P("<b>%s</b><br/><font color='#e8590c'><i>%s</i></font><br/><font color='#6a7388'>%s</font>"%(E(x[1]),E(x[2]),E(x[3])),sm)]],[22*mm,W-22*mm]))
    blk+=[P("Notas",h2)]+[P("%d. %s"%(i,E(n)),sm) for i,n in enumerate(l["notas"],1)]
    blk+=[P("Exercício A: traduz para português",h2)]+[P("%d. %s"%(i,E(x[1])),sm) for i,x in enumerate(l["l"][:4],1)]
    blk+=[P("Exercício B: traduz para neerlandês",h2)]+[P("%d. %s"%(i,E(x[3])),sm) for i,x in enumerate(l["l"][:4],1)]
    st+=[KeepTogether(blk),Spacer(1,8)]
    sol.append((l["n"],l["l"][:4]))
    if l["n"]%2==0:st.append(PageBreak())
st+=[PageBreak(),P("Soluções dos exercícios",h1)]
for n,ls in sol:
    st+=[P("<b>Lição %d</b>"%n,sm)]+[P("A%d. %s &nbsp;&nbsp; B%d. %s"%(i,E(x[3]),i,E(x[1])),sm) for i,x in enumerate(ls,1)]
st.append(PageBreak())
# belga
st+=[P("Neerlandês da Bélgica: o que muda",h1),P("O neerlandês padrão é o mesmo na Bélgica e nos Países Baixos; mudam algumas palavras, a entoação e o registo coloquial.",b),Spacer(1,3),T([[P("<b>Português</b>",sm),P("<b>Países Baixos</b>",sm),P("<b>Flandres</b>",sm)]]+[[P(E(a),sm),P(E(c),sm),P("<b>%s</b>"%E(d),sm)] for a,c,d in BG["dif"]],[W*.34,W*.33,W*.33]),P("Expressões flamengas",h2),T([[P("<b>%s</b><br/><i>%s</i>"%(E(a),E(c)),sm),P(E(d),sm)] for a,c,d in BG["expr"]],[W*.58,W*.42])]
for i,d in enumerate(BG["dicas"],1):st+=[Spacer(1,3),P("<b>%d. %s</b> — %s"%(i,E(d["t"]),E(d["x"])),sm)]
st.append(PageBreak())
# palavras e frases
pal=ES["palavras"];half=(len(pal)+1)//2;rows=[]
for i in range(half):
    row=[]
    for j in (i,i+half):
        row+=[P("%d"%(j+1),smg),P("<b>%s</b> <font color='#e8590c'><i>%s</i></font>"%(E(pal[j][0]),E(pal[j][1])),sm),P(E(pal[j][2]),sm)] if j<len(pal) else ["","",""]
    rows.append(row)
st+=[P("As 100 palavras mais usadas",h1),P(E(ES["nota"]),smg),Spacer(1,3),T(rows,[7*mm,33*mm,W/2-40*mm,7*mm,33*mm,W/2-40*mm]),PageBreak(),P("As 55 frases mais usadas",h1)]
for s_ in ES["frases"]:st+=[P(E(s_["sec"]),h2),T([[P("<b>%s</b><br/><i>%s</i>"%(E(i[0]),E(i[1])),sm),P(E(i[2]),sm)] for i in s_["itens"]],[W*.58,W*.42])]
st.append(PageBreak())
# diálogos
st+=[P("Mini-diálogos",h1)]
for d in [x for x in DL if x["lvl"] in("A1","A2")]:
    blk=[P("<b>%s</b> — %s"%(E(d["t"]),E(d["ctx"])),b)]
    for k in d["l"]:blk.append(T([[P("<b>%s</b>"%E(d["who"][k[0]]),sm),P("<b>%s</b><br/><font color='#e8590c'><i>%s</i></font><br/><font color='#6a7388'>%s</font>"%(E(k[1]),E(k[2]),E(k[3])),sm)]],[22*mm,W-22*mm]))
    st+=[KeepTogether(blk+[Spacer(1,6)])]
st.append(PageBreak())
# vocabulário essencial A1 + belga
a1=[v for v in V if v["lvl"]=="A1" and "Bélgica" not in v.get("ctx","")];by=collections.OrderedDict()
for v in a1:by.setdefault(v["tema"],[]).append(v)
st+=[P("Vocabulário essencial por tema (A1)",h1),P("%d palavras do nível A1. O vocabulário completo, com exemplos, está na aplicação e na apostila completa."%len(a1),smg)]
for tema,Ls in by.items():
    cells=[P("<b>%s</b> <font color='#e8590c'><i>%s</i></font> — %s"%(E(v["nl"]),E(v["pron"]),E(v["pt"])),sm) for v in Ls];hf=(len(cells)+1)//2
    st+=[P("%s (%d)"%(E(tema),len(Ls)),h2),T([[cells[i],cells[i+hf] if i+hf<len(cells) else ""] for i in range(hf)],[W/2,W/2])]
bel=[v for v in V if "Bélgica" in v.get("ctx","")]
st+=[PageBreak(),P("Vocabulário flamengo (%d entradas)"%len(bel),h1),T([[P("<b>%s</b><br/><i>%s</i>"%(E(v["nl"]),E(v["pron"])),sm),P("%s<br/><font color='#6a7388'>%s</font>"%(E(v["pt"]),E(v.get("info",""))),sm),P("%s<br/><font color='#6a7388'>%s</font>"%(E(v["ex"]),E(v["expt"])),sm)] for v in bel],[W*.27,W*.31,W*.42])]
doc.build(st);print("PDF:",OUT)
