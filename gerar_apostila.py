#!/usr/bin/env python3
"""Gera a apostila em PDF (A4) a partir de data/*.json. Uso: python3 build.py && python3 gerar_apostila.py"""
import json,sys,collections,os
from xml.sax.saxutils import escape as E
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import BaseDocTemplate,PageTemplate,Frame,Paragraph,Spacer,PageBreak,Table,TableStyle,KeepTogether
F="/usr/share/fonts/truetype/dejavu/"
pdfmetrics.registerFont(TTFont("R",F+"DejaVuSansCondensed.ttf"));pdfmetrics.registerFont(TTFont("B",F+"DejaVuSansCondensed-Bold.ttf"));pdfmetrics.registerFont(TTFont("I",F+"DejaVuSansCondensed-Oblique.ttf"))
pdfmetrics.registerFontFamily("R",normal="R",bold="B",italic="I",boldItalic="B")
OUT=sys.argv[1] if len(sys.argv)>1 else "apostila-holandes-na-pratica.pdf"
V=json.load(open("data/vocab.json",encoding="utf-8"));G=json.load(open("data/grammar.json",encoding="utf-8"));P=json.load(open("data/sounds.json",encoding="utf-8"));DL=json.load(open("data/dialogues.json",encoding="utf-8"))
AC=colors.HexColor("#e8590c");BL=colors.HexColor("#1c4fa1");GR=colors.HexColor("#6a7388");LN=colors.HexColor("#e6dfd2")
def S(n,**k):return ParagraphStyle(n,fontName=k.pop("fontName","R"),**k)
sT=S("t",fontSize=30,leading=36,textColor=AC,fontName="B");sS=S("s",fontSize=14,leading=19,textColor=BL)
h1=S("h1",fontSize=19,leading=24,textColor=AC,fontName="B",spaceBefore=4,spaceAfter=8);h2=S("h2",fontSize=12.5,leading=16,textColor=BL,fontName="B",spaceBefore=9,spaceAfter=4)
b=S("b",fontSize=9.5,leading=13);sm=S("sm",fontSize=7.8,leading=9.6);smg=S("smg",fontSize=7.2,leading=8.8,textColor=GR);nlb=S("nlb",fontSize=9.2,leading=11,textColor=BL,fontName="B");pr=S("pr",fontSize=7.8,leading=9.6,textColor=AC,fontName="I")
def foot(c,d):
    c.saveState();c.setFont("R",8);c.setFillColor(GR);c.drawString(15*mm,9*mm,"Holandês na Prática · apostila");c.drawRightString(A4[0]-15*mm,9*mm,"Página %d"%d.page);c.restoreState()
doc=BaseDocTemplate(OUT,pagesize=A4,leftMargin=15*mm,rightMargin=15*mm,topMargin=14*mm,bottomMargin=16*mm,title="Holandês na Prática — Apostila",author="Holandês na Prática")
doc.addPageTemplates([PageTemplate(id="p",frames=[Frame(doc.leftMargin,doc.bottomMargin,doc.width,doc.height,id="f")],onPage=foot)])
W=doc.width;st=[]
LV=["A1","A2","B1","B2","C1"];cnt=collections.Counter(v["lvl"] for v in V)
st+= [Spacer(1,55*mm),Paragraph("HOLANDÊS<br/>NA PRÁTICA",sT),Spacer(1,6*mm),Paragraph("Aprenda neerlandês do zero à fluência",sS),Spacer(1,10*mm),Paragraph("Apostila para estudo e impressão",b),Spacer(1,25*mm)]
rows=[["Nível","Entradas"]]+[[l,str(cnt[l])] for l in LV]+[["Total",str(len(V))]]
t=Table(rows,colWidths=[40*mm,40*mm]);t.setStyle(TableStyle([("FONT",(0,0),(-1,-1),"R",10),("FONT",(0,0),(-1,0),"B",10),("FONT",(0,-1),(-1,-1),"B",10),("LINEBELOW",(0,0),(-1,-1),.4,LN),("TEXTCOLOR",(0,0),(-1,0),AC)]));t.hAlign="LEFT";st+=[t,PageBreak()]
st+=[Paragraph("Como estudar com esta apostila",h1)]
for x in ["<b>1. Ouvir.</b> Usa a aplicação (botão de áudio) ou um falante nativo para ouvir a palavra.","<b>2. Ler a pronúncia.</b> A pronúncia escrita é uma aproximação para falantes de português; não substitui o áudio.","<b>3. Repetir em voz alta.</b>","<b>4. Consultar a tradução.</b>","<b>5. Repetir sem consultar</b>, tapando a coluna da tradução.","Marca a caixa [ ] quando conseguires dizer a palavra de memória. Revê as palavras marcadas passados 1, 3 e 7 dias.","<b>Convenções:</b> <i>de/het</i> = artigo; “pl.” = plural; nos verbos aparece presente · passado · particípio (auxiliar). Níveis A1–C1 segundo o QECR.","<b>Aviso:</b> o conteúdo foi preparado sem confirmação em dicionários oficiais (Van Dale, Woordenlijst Nederlandse Taal). Confirma dúvidas antes de usar em contextos formais."]:st.append(Paragraph(x,b));st.append(Spacer(1,4))
st+=[Paragraph("Guia de pronúncia",h2),Table([[Paragraph("<b>%s</b>"%E(p["t"]),b),Paragraph(E(p["x"]),b)] for p in P],colWidths=[26*mm,W-26*mm],style=TableStyle([("VALIGN",(0,0),(-1,-1),"TOP"),("LINEBELOW",(0,0),(-1,-1),.3,LN)])),PageBreak()]
FO=json.load(open("data/fonetica.json",encoding="utf-8"))
st+=[Paragraph("Fonética: como se pronunciam os sons",h1)]
for s_ in FO:
    st+=[Paragraph(E(s_["sec"]),h2)]
    if s_.get("nota"):st.append(Paragraph(E(s_["nota"]),smg))
    st.append(Table([[Paragraph("<b>%s</b>"%E(i[0]),sm),Paragraph(E(i[1]),sm),Paragraph("<b>%s</b><br/><i>%s</i> · %s"%(E(i[2]),E(i[4]),E(i[3])),sm)] for i in s_["itens"]],colWidths=[24*mm,W*0.46,W-24*mm-W*0.46],style=TableStyle([("VALIGN",(0,0),(-1,-1),"TOP"),("LINEBELOW",(0,0),(-1,-1),.3,LN)])))
st.append(PageBreak())
from reportlab.platypus.flowables import Flowable
class MM(Flowable):
    def __init__(s,w,h):Flowable.__init__(s);s.width=w;s.height=h
    def draw(s):
        c=s.canv;cx,cy=s.width/2,s.height/2
        nos=[("Sons","g/ch guturais · ui · ij · vogais longas"),("Palavras","de/het · plural -en/-s · -je = het"),("Frases","verbo na 2.ª posição · T-M-P"),("Verbos","zijn/hebben · ’t kofschip · particípio"),("Vocabulário","A1 → C1 · temas · cartões"),("Rotina","10 min por dia · ouvir · repetir · rever")]
        import math
        for k,(t,x) in enumerate(nos):
            ang=math.pi/2-k*math.pi/3;nx=cx+math.cos(ang)*s.width*0.34;ny=cy+math.sin(ang)*s.height*0.38
            c.setStrokeColor(GR);c.setLineWidth(1);c.line(cx,cy,nx,ny)
            c.setFillColor(colors.white);c.setStrokeColor(BL);c.roundRect(nx-31*mm,ny-9*mm,62*mm,18*mm,3*mm,fill=1)
            c.setFillColor(BL);c.setFont("B",9);c.drawCentredString(nx,ny+2.5*mm,t);c.setFillColor(GR);c.setFont("R",6.5);c.drawCentredString(nx,ny-3.5*mm,x)
        c.setFillColor(AC);c.circle(cx,cy,17*mm,fill=1);c.setFillColor(colors.white);c.setFont("B",11);c.drawCentredString(cx,cy-1.5*mm,"NEERLANDÊS")
st+=[Paragraph("Guia mental",h1),Paragraph("Mapa geral: cada ramo é uma parte do neerlandês que podes treinar separadamente.",b),Spacer(1,4),MM(W,125*mm),Spacer(1,6)]
GM=json.load(open("data/guia.json",encoding="utf-8"))
for s_ in GM:
    st+=[Paragraph(E(s_["sec"]),h2),Table([[Paragraph(E(i[0]),sm),Paragraph("<b>%s</b><br/><font color='#6a7388'>%s</font>"%(E(i[1]),E(i[2])),sm)] for i in s_["itens"]],colWidths=[W*0.46,W*0.54],style=TableStyle([("VALIGN",(0,0),(-1,-1),"TOP"),("LINEBELOW",(0,0),(-1,-1),.3,LN)]))]
st.append(PageBreak())
ES=json.load(open("data/essenciais.json",encoding="utf-8"))
st+=[Paragraph("As palavras mais usadas",h1),Paragraph(E(ES["nota"]),smg),Spacer(1,4)]
pal=ES["palavras"];half=(len(pal)+1)//2;rows=[]
for i in range(half):
    row=[]
    for j in (i,i+half):
        if j<len(pal):row+=[Paragraph("%d"%(j+1),smg),Paragraph("<b>%s</b><br/><i>%s</i>"%(E(pal[j][0]),E(pal[j][1])),sm),Paragraph(E(pal[j][2]),sm)]
        else:row+=["","",""]
    rows.append(row)
st.append(Table(rows,colWidths=[8*mm,28*mm,W/2-36*mm,8*mm,28*mm,W/2-36*mm],style=TableStyle([("VALIGN",(0,0),(-1,-1),"TOP"),("LINEBELOW",(0,0),(-1,-1),.3,LN)])))
st+=[PageBreak(),Paragraph("As frases mais usadas",h1)]
for s_ in ES["frases"]:
    st+=[Paragraph(E(s_["sec"]),h2),Table([[Paragraph("<b>%s</b><br/><i>%s</i>"%(E(i[0]),E(i[1])),sm),Paragraph(E(i[2]),sm)] for i in s_["itens"]],colWidths=[W*0.58,W*0.42],style=TableStyle([("VALIGN",(0,0),(-1,-1),"TOP"),("LINEBELOW",(0,0),(-1,-1),.3,LN)]))]
st+=[PageBreak(),Paragraph("Dicas de estudo",h1)]
for i,d in enumerate(ES["dicas"],1):st+=[Paragraph("<b>%d. %s</b>"%(i,E(d["t"])),b),Paragraph(E(d["x"]),b),Spacer(1,5)]
st.append(PageBreak())
lvl=lambda t:t[:2] if len(t)>2 and t[:2] in LV and t[2]==" " else "A1"
st+=[Paragraph("Gramática",h1)]
for l in LV:
    rs=[g for g in G if lvl(g["t"])==l]
    if not rs:continue
    st+=[Paragraph("Nível "+l,h2),Table([[Paragraph("<b>%s</b>"%E(g["t"][3:] if g["t"][:2]==l and g["t"][2]==" " else g["t"]),b),Paragraph(E(g["x"]),b)] for g in rs],colWidths=[34*mm,W-34*mm],style=TableStyle([("VALIGN",(0,0),(-1,-1),"TOP"),("LINEBELOW",(0,0),(-1,-1),.3,LN)]))]
st+=[PageBreak(),Paragraph("Diálogos",h1)]
for l in LV:
    ds=[d for d in DL if d["lvl"]==l]
    if not ds:continue
    st.append(Paragraph("Nível "+l,h2))
    for d in ds:
        blk=[Paragraph("<b>%s</b> — %s"%(E(d["t"]),E(d["ctx"])),b)]
        for k in d["l"]:blk.append(Table([[Paragraph("<b>%s</b>"%E(d["who"][k[0]]),sm),Paragraph("<b>%s</b><br/><font color='#e8590c'><i>%s</i></font><br/><font color='#6a7388'>%s</font>"%(E(k[1]),E(k[2]),E(k[3])),sm)]],colWidths=[22*mm,W-22*mm],style=TableStyle([("VALIGN",(0,0),(-1,-1),"TOP"),("TOPPADDING",(0,0),(-1,-1),1.5),("BOTTOMPADDING",(0,0),(-1,-1),1.5)])))
        blk+=[Paragraph("Nota: "+E(d["n"]),smg),Spacer(1,6)];st.append(KeepTogether(blk))
st.append(PageBreak())
for l in LV:
    vs=[v for v in V if v["lvl"]==l]
    if not vs:continue
    st+=[Paragraph("Vocabulário — nível %s (%d entradas)"%(l,len(vs)),h1)]
    by=collections.OrderedDict()
    for v in vs:by.setdefault(v["tema"],[]).append(v)
    for tema,L in by.items():
        rows=[[Paragraph("<b>%s</b> <font color='#6a7388'>(%d)</font>"%(E(tema),len(L)),h2),"","",""]]
        for v in L:
            info=("<br/><font color='#6a7388'>%s</font>"%E(v["info"])) if v.get("info") else ""
            rows.append(["[  ]",[Paragraph(E(v["nl"]),nlb),Paragraph(E(v["pron"]),pr)],[Paragraph(E(v["pt"]),sm),Paragraph(E(v["info"]),smg)] if v.get("info") else Paragraph(E(v["pt"]),sm),[Paragraph(E(v["ex"]),sm),Paragraph(E(v["expt"]),smg)]])
        t=Table(rows,colWidths=[9*mm,46*mm,38*mm,W-93*mm],repeatRows=1)
        t.setStyle(TableStyle([("SPAN",(0,0),(-1,0)),("FONT",(0,1),(0,-1),"R",8),("VALIGN",(0,0),(-1,-1),"TOP"),("LINEBELOW",(0,1),(-1,-1),.3,LN),("TOPPADDING",(0,1),(-1,-1),2),("BOTTOMPADDING",(0,1),(-1,-1),2)]));st.append(t)
    st.append(PageBreak())
import unicodedata
nzk=lambda s:unicodedata.normalize("NFD",s.lower()).encode("ascii","ignore").decode()
def lista(titulo,pares,chave):
    st.append(Paragraph(titulo,h1));pares=sorted(pares,key=lambda p:nzk(p[chave]));cur=None;rows=[];half=(len(pares)+1)//2
    cells=[Paragraph("<b>%s</b> — %s"%(E(a),E(b_)),sm) for a,b_ in pares]
    for i in range(half):rows.append([cells[i],cells[i+half] if i+half<len(cells) else ""])
    st.append(Table(rows,colWidths=[W/2]*2,style=TableStyle([("VALIGN",(0,0),(-1,-1),"TOP"),("TOPPADDING",(0,0),(-1,-1),1),("BOTTOMPADDING",(0,0),(-1,-1),1)])));st.append(PageBreak())
seen=set();par=[]
for v in V:
    k=(v["nl"],v["pt"])
    if k not in seen:seen.add(k);par.append((v["nl"],v["pt"]))
lista("Índice alfabético: neerlandês – português",par,0)
lista("Índice alfabético: português – neerlandês",[(b_,a) for a,b_ in par],0)
st.pop()
doc.build(st);print("PDF:",OUT)
