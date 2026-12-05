/* Recursos extra: Lacunas, Leitura, Nível, Fala, Conversa, Lembrete.
   Script clássico: usa as variáveis globais de index.html (S, W, CU, V, tx, esc, shuf, say, grade, lvbar, render, mkU, nzs...). */
(function(){
const T=tx;
const core=n=>n.replace(/^(de|het|een)\s+/i,"").trim();
function bump(xp){S.n=(S.n||0)+1;S.pc.xp=(S.pc.xp||0)+xp;const t=td(),y=new Date(Date.now()-864e5).toISOString().slice(0,10);if(S.pc.ld!=t){S.pc.st=S.pc.ld==y?(S.pc.st||0)+1:1;S.pc.ld=t}}
const head=(ic,t,d)=>`<div class="ph"><span class="pi">${ic}</span><div><b>${t}</b><div class="mu">${d}</div></div></div>`;
const pct=(a,b)=>b?Math.round(100*a/b):0;

/* ---------- Lacunas (completar a frase) ---------- */
let CZ=null;
function czTok(w){const ex=w.ex||"";if(!ex)return null;const c=core(w.nl).toLowerCase(),m=ex.match(/[\p{L}'’-]+/gu)||[];const stem=c.slice(0,Math.max(3,c.length-3));
 let t=m.find(x=>x.toLowerCase()==c)||m.find(x=>x.length>=3&&x.toLowerCase().startsWith(stem)&&Math.abs(x.length-c.length)<=4);return t||null}
function czBuild(){const L=shuf(W.filter(w=>w.lvl==S.lv&&w.ex&&czTok(w))).slice(0,10);
 const bank=W.filter(w=>w.lvl==S.lv&&w.ex&&czTok(w));
 return L.map(w=>{const t=czTok(w),ds=shuf(bank.filter(o=>o!=w&&czTok(o).toLowerCase()!=t.toLowerCase())).slice(0,3).map(o=>czTok(o));const o=shuf([t,...ds]);return{w,t,o,s:w.ex.replace(t,"_____")}})}
function Lacunas(){
 if(!CZ){const L=czBuild();if(L.length<4){V.innerHTML=lvbar()+`<div class="c">${T("Ainda não há frases suficientes neste nível.","Pas encore assez de phrases à ce niveau.")}</div>`;return}CZ={L,i:0,sc:0,ans:null}}
 const z=CZ;if(z.i>=z.L.length){V.innerHTML=lvbar()+`<div class="c ctr">${head("✍️",T("Lacunas concluídas","Phrases à trous terminées"),"")}<div class="big">${z.sc}/${z.L.length}</div><div class="bar"><i style="width:${pct(z.sc,z.L.length)}%"></i></div><div class="row"><button class="on big" data-x="cz:new">${T("Jogar de novo","Rejouer")}</button></div></div>`;return}
 const q=z.L[z.i];
 V.innerHTML=lvbar()+head("✍️",T("Complete a frase","Complète la phrase"),`${z.i+1}/${z.L.length}`)+`<div class="bar"><i style="width:${z.i/z.L.length*100}%"></i></div><div class="c"><div class="nl" style="font-size:1.3rem">${esc(z.ans==null?q.s:q.w.ex)}</div><div class="mu" style="margin-top:6px">${esc(q.w.expt||"")}</div></div>`+
 q.o.map((o,i)=>`<button class="opt ${z.ans==null?"":(o==q.t?"ok":z.ans==i?"no":"")}" data-x="cz:${i}">${esc(o)}</button>`).join("")+
 (z.ans!=null?`<div class="row"><button data-s="${esc(q.w.ex)}">🔊 ${T("Ouvir a frase","Écouter la phrase")}</button><button class="on big" data-x="cz:next">${T("Continuar","Continuer")}</button></div><div class="mu">${esc(q.w.nl)} = ${esc(q.w.pt)}</div>`:"")}
function czAct(a){if(a=="new"){CZ=null}else if(a=="next"){CZ.i++;CZ.ans=null}else if(CZ&&CZ.ans==null){const q=CZ.L[CZ.i],i=+a;CZ.ans=i;const ok=q.o[i]==q.t;if(ok)CZ.sc++;grade(q.w,ok);if(!ok&&!S.err.includes(q.w.id))S.err.push(q.w.id);bump(ok?5:1);say(q.w.ex)}render()}

/* ---------- Leitura (toque numa palavra) ---------- */
let LK=null,RD={n:null,sel:null,pt:0};
function lk(){if(LK)return LK;LK=new Map();const add=(k,w)=>{k=(k||"").toLowerCase().trim();if(k&&!/\s/.test(k)&&!LK.has(k))LK.set(k,w)};
 for(const w of W){add(core(w.nl),w);const i=w.info||"";if(/·/.test(i)&&/^[a-zë]/i.test(i))i.split("·").forEach(x=>add(x.replace(/\(.*?\)/g,"").trim().split(" ")[0],w));const m=i.match(/pl\.\s*(?:de|het)?\s*([\p{L}]+)/u);if(m)add(m[1],w)}return LK}
function look(t){const m=lk(),k=t.toLowerCase();for(const c of [k,k.replace(/(en|s|e|n|t)$/,""),k+"en",k+"n",k.replace(/(er|ste)$/,"")])if(m.has(c))return m.get(c);return null}
function Leitura(){
 if(RD.n==null)RD.n=((CU.find(l=>!S.cd.includes(l.n))||CU[0]).n);
 const l=lic(RD.n),op=CU.map(x=>`<option value="${x.n}"${x.n==RD.n?" selected":""}>${x.n} — ${esc(x.t)}</option>`).join("");
 const sel=RD.sel,w=sel?look(sel):null;
 const lines=l.l.map((x,i)=>`<div class="rl"><button class="sm" data-s="${esc(x[1])}" aria-label="ouvir">🔊</button><div><div class="mu">${esc(x[0])}</div><div class="rt">${x[1].replace(/[\p{L}'’-]+|[^\p{L}'’-]+/gu,s=>/^[\p{L}]/u.test(s)?`<span class="rw${sel&&s.toLowerCase()==sel.toLowerCase()?" on":""}" data-x="rw:${esc(s)}">${esc(s)}</span>`:esc(s))}</div>${RD.pt?`<div class="mu">${esc(x[3])}</div>`:""}</div></div>`).join("");
 const pan=sel?`<div class="c rwp"><div class="nl">${esc(sel)} <button class="sm" data-s="${esc(sel)}">🔊</button></div>${w?`<div>${esc(w.nl)} — <b>${esc(w.pt)}</b></div><div class="pr">${esc(w.pron||"")}</div><div class="row"><button data-x="rs:${w.id}">${S.fav.includes(w.id)?"★ "+T("Guardada","Enregistré"):"☆ "+T("Guardar para estudar","Enregistrer pour réviser")}</button></div>`:`<div class="mu">${T("Palavra fora do vocabulário. Veja a tradução da frase.","Mot hors vocabulaire. Voir la traduction de la phrase.")}</div>`}</div>`:"";
 V.innerHTML=head("📖",T("Leitura","Lecture"),T("Toque numa palavra para ver o significado.","Touche un mot pour voir sa signification."))+`<div class="row"><select id="rdn" style="flex:1;min-width:0">${op}</select><button class="${RD.pt?"on":""}" data-x="rpt">${T("Tradução","Traduction")}</button></div><div class="c">${lines}</div><div class="row"><button data-x="rall">▶ ${T("Ouvir tudo","Tout écouter")}</button></div>${pan}`;
 const s=$("#rdn");if(s)s.onchange=()=>{RD.n=+s.value;RD.sel=null;render()}}

/* ---------- Nível (teste de nível) ---------- */
let NV=null;const LVS=["A1","A2","B1","B2","C1"];
function nvBuild(){const q=[];for(const lv of LVS){const p=W.filter(w=>w.lvl==lv&&w.pt&&!/\s{2,}/.test(w.pt));shuf(p).slice(0,4).forEach(w=>{const ds=shuf(p.filter(o=>o!=w&&o.pt!=w.pt&&o.cat==w.cat)).slice(0,3);q.push({lv,w,o:shuf([w,...ds])})})}return q}
function Nível(){
 if(!NV){V.innerHTML=head("🎯",T("Teste de nível","Test de niveau"),T("20 perguntas rápidas, de A1 a C1. Descubra por onde começar.","20 questions rapides, de A1 à C1. Découvre par où commencer."))+`<div class="c">${S.placed?`<div class="mu">${T("Último resultado","Dernier résultat")}: <b>${S.placed.lv}</b></div>`:""}<div class="row"><button class="on big" data-x="nv:go">${T("Começar o teste","Commencer le test")}</button></div></div>`;return}
 if(NV.i>=NV.q.length){const r={};NV.q.forEach(x=>{r[x.lv]=r[x.lv]||[0,0];r[x.lv][1]++;if(x.ok)r[x.lv][0]++});let lv="A1",fim=0;LVS.forEach(l=>{if(fim)return;if(r[l]&&r[l][0]>=3)lv=l;else fim=1});
  const nx=LVS[Math.min(4,LVS.indexOf(lv)+ (r[lv]&&r[lv][0]==4?1:0))];
  V.innerHTML=head("🎯",T("Resultado","Résultat"),"")+`<div class="c ctr"><div class="big">${nx}</div><div class="mu">${T("Seu ponto de partida","Ton point de départ")}</div></div><div class="c">${LVS.map(l=>`<div class="row"><b style="width:2.2rem">${l}</b><div class="bar" style="flex:1"><i style="width:${pct(r[l][0],r[l][1])}%"></i></div><span class="mu">${r[l][0]}/${r[l][1]}</span></div>`).join("")}</div><div class="row"><button class="on big" data-x="nv:use:${nx}">${T("Usar o nível","Utiliser le niveau")} ${nx}</button><button data-x="nv:go">${T("Repetir","Refaire")}</button></div>`;return}
 const q=NV.q[NV.i];
 V.innerHTML=head("🎯",`${NV.i+1}/${NV.q.length}`,q.lv=="A1"&&NV.i==0?T("Escolha o significado.","Choisis la signification."):"")+`<div class="bar"><i style="width:${NV.i/NV.q.length*100}%"></i></div><div class="c ctr"><div class="nl" style="font-size:1.5rem">${esc(q.w.nl)} <button class="sm" data-s="${esc(q.w.nl)}">🔊</button></div></div>`+q.o.map((o,i)=>`<button class="opt ${NV.a==null?"":(o==q.w?"ok":NV.a==i?"no":"")}" data-x="nv:${i}">${esc(o.pt)}</button>`).join("")+(NV.a!=null?`<div class="row"><button class="on big" data-x="nv:next">${T("Continuar","Continuer")}</button></div>`:"")}
function nvAct(a){if(a=="go"){NV={q:nvBuild(),i:0,a:null}}else if(a=="next"){NV.i++;NV.a=null}else if(a.startsWith("use:")){S.lv=a.slice(4);S.placed={lv:S.lv,d:td()};NV=null;S.tab="Percurso"}else if(NV.a==null){const q=NV.q[NV.i],i=+a;NV.a=i;q.ok=q.o[i]==q.w;grade(q.w,q.ok);bump(q.ok?2:0)}render()}

/* ---------- Fala (gravar e comparar) ---------- */
const FR={n:null,i:0,rec:null,url:null,err:"",heard:null,sc:null};
const SRX=window.SpeechRecognition||window.webkitSpeechRecognition;
function Fala(){
 if(FR.n==null)FR.n=((CU.find(l=>!S.cd.includes(l.n))||CU[0]).n);
 const l=lic(FR.n);if(FR.i>=l.l.length)FR.i=0;const x=l.l[FR.i],op=CU.map(o=>`<option value="${o.n}"${o.n==FR.n?" selected":""}>${o.n} — ${esc(o.t)}</option>`).join("");
 V.innerHTML=head("🎤",T("Treino de fala","Entraînement oral"),T("Ouça, grave a sua voz e compare.","Écoute, enregistre ta voix et compare."))+`<div class="row"><select id="frn" style="flex:1;min-width:0">${op}</select></div><div class="c ctr"><div class="mu">${FR.i+1}/${l.l.length}</div><div class="nl" style="font-size:1.4rem">${esc(x[1])}</div><div class="pr">${esc(x[2])}</div><div>${esc(x[3])}</div>
 <div class="row" style="justify-content:center"><button data-s="${esc(x[1])}">🔊 ${T("Ouvir","Écouter")}</button><button class="${FR.rec?"on rec":""}" data-x="fr:rec">${FR.rec?"⏹ "+T("Parar","Arrêter"):"🎤 "+T("Gravar","Enregistrer")}</button>${FR.url?`<button data-x="fr:mine">▶ ${T("Minha voz","Ma voix")}</button><button data-x="fr:cmp">⇄ ${T("Comparar","Comparer")}</button>`:""}</div>
 ${SRX?`<div class="row" style="justify-content:center"><button data-x="fr:eval">🗣 ${T("Avaliar minha pronúncia","Évaluer ma prononciation")}</button></div>`:""}
 ${FR.sc!=null?`<div class="c ${FR.sc>=70?"ok":"no"}"><b>${FR.sc}%</b> — ${FR.sc>=85?T("Excelente!","Excellent !"):FR.sc>=70?T("Muito bom!","Très bien !"):T("Tente de novo, mais devagar.","Réessaie, plus lentement.")}<div class="mu">${T("Entendi","J’ai compris")}: ${esc(FR.heard||"…")}</div></div>`:""}
 ${FR.err?`<div class="mu">${esc(FR.err)}</div>`:""}</div><div class="row"><button data-x="fr:prev">‹</button><button class="on" data-x="fr:next">${T("Próxima frase","Phrase suivante")} ›</button></div>`;
 const s=$("#frn");if(s)s.onchange=()=>{FR.n=+s.value;FR.i=0;FR.url=null;FR.sc=null;render()}}
async function frAct(a){const l=lic(FR.n),x=l.l[FR.i];FR.err="";
 if(a=="next"){FR.i=(FR.i+1)%l.l.length;FR.url=null;FR.sc=null;FR.heard=null}else if(a=="prev"){FR.i=(FR.i+l.l.length-1)%l.l.length;FR.url=null;FR.sc=null;FR.heard=null}
 else if(a=="mine"){new Audio(FR.url).play().catch(()=>{})}
 else if(a=="cmp"){const u=mkU(x[1],"nl-BE");u.onend=()=>{new Audio(FR.url).play().catch(()=>{})};try{speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
 else if(a=="rec"){if(FR.rec){FR.rec.stop();return}
  try{if(!navigator.mediaDevices||!window.MediaRecorder)throw 0;const st=await navigator.mediaDevices.getUserMedia({audio:true}),mr=new MediaRecorder(st),ch=[];mr.ondataavailable=e=>ch.push(e.data);mr.onstop=()=>{st.getTracks().forEach(t=>t.stop());if(FR.url)try{URL.revokeObjectURL(FR.url)}catch(e){}FR.url=URL.createObjectURL(new Blob(ch,{type:mr.mimeType||"audio/mp4"}));FR.rec=null;bump(1);render()};mr.start();FR.rec=mr;window.mark&&mark("f")}catch(e){FR.err=T("O microfone não está disponível aqui. Abra o app publicado (fora do Artifacts) e permita o microfone.","Le micro n’est pas disponible ici. Ouvre l’app publiée (hors Artifacts) et autorise le micro.")}}
 else if(a=="eval"){try{const r=new SRX();r.lang="nl-BE";r.interimResults=false;r.onresult=e=>{const h=e.results[0][0].transcript,A=nzs(x[1]),B=nzs(h);FR.heard=h;FR.sc=pct(A.filter(t=>B.includes(t)).length,A.length);if(FR.sc>=70)bump(5);render()};r.onerror=()=>{FR.err=T("Não consegui ouvir. Verifique a permissão do microfone.","Je n’ai pas entendu. Vérifie l’autorisation du micro.");render()};r.start();FR.err=T("Pode falar…","Tu peux parler…")}catch(e){FR.err=T("Reconhecimento de voz indisponível.","Reconnaissance vocale indisponible.")}}
 render()}

/* ---------- Conversa guiada ---------- */
let CV=null;
function cvStart(n){const l=lic(n),roles=[...new Set(l.l.map(x=>x[0]))],me=roles[roles.length>1?1:0];
 const others=CU.filter(o=>o.n!=n).flatMap(o=>o.l.map(x=>x[1]));
 CV={n,me,i:0,sc:0,tot:0,a:null,steps:l.l.map(x=>({x,mine:x[0]==me,o:null})),oth:others};
 CV.steps.forEach(s=>{if(s.mine)s.o=shuf([s.x[1],...shuf(others.filter(t=>Math.abs(t.length-s.x[1].length)<14)).slice(0,2)])})}
function Conversa(){
 if(!CV){const op=CU.map(o=>`<option value="${o.n}">${o.n} — ${esc(o.t)}</option>`).join("");const nx=(CU.find(l=>!S.cd.includes(l.n))||CU[0]).n;
  V.innerHTML=head("💬",T("Conversa guiada","Conversation guidée"),T("Converse com um personagem: ele fala, você escolhe a resposta.","Dialogue avec un personnage : il parle, tu choisis la réponse."))+`<div class="c"><select id="cvn" style="width:100%">${op}</select><div class="row"><button class="on big" data-x="cv:go">${T("Começar","Commencer")}</button></div></div>`;const s=$("#cvn");if(s)s.value=nx;return}
 const upto=CV.steps.slice(0,CV.i+1);
 if(CV.i>=CV.steps.length){V.innerHTML=head("💬",T("Conversa concluída","Conversation terminée"),"")+`<div class="c ctr"><div class="big">${CV.sc}/${CV.tot}</div><div class="mu">${T("respostas certas","bonnes réponses")}</div></div><div class="row"><button class="on big" data-x="cv:go2">${T("Outra conversa","Autre conversation")}</button><button data-x="cv:again">${T("Repetir","Refaire")}</button></div>`;return}
 const chat=CV.steps.slice(0,CV.i).map(s=>`<div class="bub ${s.mine?"me":""}"><div class="mu">${esc(s.x[0])}</div>${esc(s.x[1])}</div>`).join("");
 const cur=CV.steps[CV.i];let body;
 if(!cur.mine)body=`<div class="bub"><div class="mu">${esc(cur.x[0])}</div><b>${esc(cur.x[1])}</b> <button class="sm" data-s="${esc(cur.x[1])}">🔊</button><div class="mu">${esc(cur.x[3])}</div></div><div class="row"><button class="on big" data-x="cv:next">${T("Continuar","Continuer")}</button></div>`;
 else body=`<div class="c"><div class="mu">${T("Você responde","Tu réponds")} (${esc(CV.me)}):</div><div><b>${esc(cur.x[3])}</b></div></div>`+cur.o.map((o,i)=>`<button class="opt ${CV.a==null?"":(o==cur.x[1]?"ok":CV.a==i?"no":"")}" data-x="cv:${i}">${esc(o)}</button>`).join("")+(CV.a!=null?`<div class="row"><button data-s="${esc(cur.x[1])}">🔊</button><button class="on big" data-x="cv:next">${T("Continuar","Continuer")}</button></div>`:"");
 V.innerHTML=head("💬",esc(lic(CV.n).t),`${CV.i+1}/${CV.steps.length}`)+`<div class="chat">${chat}</div>`+body;
 if(!cur.mine&&CV.say!=CV.i){CV.say=CV.i;say(cur.x[1])}window.scrollTo(0,document.body.scrollHeight)}
function cvAct(a){if(a=="go"){cvStart(+$("#cvn").value)}else if(a=="go2"||a=="again"){if(a=="again")cvStart(CV.n);else CV=null}else if(a=="next"){CV.i++;CV.a=null}else if(CV.a==null){const c=CV.steps[CV.i],i=+a;CV.a=i;CV.tot++;window.mark&&mark("f");if(c.o[i]==c.x[1]){CV.sc++;bump(3)}say(c.x[1])}render()}

/* ---------- Lembrete diário ---------- */
function ics(h,m){const p=n=>String(n).padStart(2,"0"),d=new Date(),ds=`${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}T${p(h)}${p(m)}00`;
 return["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Holandes na Pratica//PT","BEGIN:VEVENT","UID:hnp-"+Date.now()+"@holandes","DTSTAMP:"+ds,"DTSTART:"+ds,"DURATION:PT15M","RRULE:FREQ=DAILY","SUMMARY:"+T("Estudar neerlandês (15 min)","Étudier le néerlandais (15 min)"),"BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:"+T("Hora de estudar","C’est l’heure d’étudier"),"TRIGGER:PT0M","END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n")}
window.remCard=function(){const dn=(S.n||0)>=(S.goal||10),late=S.rem&&!dn&&new Date().toTimeString().slice(0,5)>=S.rem;
 return(late?`<div class="c warn"><b>⏰ ${T("Hora de estudar!","C’est l’heure d’étudier !")}</b><div class="mu">${T("Só 5 minutos já contam.","Même 5 minutes comptent.")}</div></div>`:"")+
 `<div class="c"><b>⏰ ${T("Lembrete diário","Rappel quotidien")}</b><div class="row"><input type="time" id="remt" value="${S.rem||"19:00"}" style="padding:8px;border-radius:10px;border:1px solid var(--bd);background:var(--card);color:var(--tx)"><button class="on" data-x="rem:on">${S.rem?T("Atualizar","Mettre à jour"):T("Ativar","Activer")}</button>${S.rem?`<button data-x="rem:off">${T("Desativar","Désactiver")}</button>`:""}<button data-x="rem:ics">📅 ${T("Calendário","Calendrier")}</button></div><div class="mu">${T("Sem culpa: um aviso gentil. No iPhone, o botão Calendário cria um lembrete diário que toca mesmo com o app fechado.","Sans culpabilité : un rappel doux. Sur iPhone, le bouton Calendrier crée un rappel quotidien, même app fermée.")}</div></div>`};
function remAct(a){if(a=="off"){S.rem="";save()}else{const v=($("#remt")||{}).value||"19:00";if(a=="on"){S.rem=v;save();try{if("Notification"in window&&Notification.permission=="default")Notification.requestPermission()}catch(e){}}
 else if(a=="ics"){const[h,m]=v.split(":").map(Number);try{const u=URL.createObjectURL(new Blob([ics(h,m)],{type:"text/calendar"})),e=document.createElement("a");e.href=u;e.download="lembrete-neerlandes.ics";e.click()}catch(e){}return}}render()}
setInterval(()=>{try{if(S&&S.rem&&"Notification"in window&&Notification.permission=="granted"&&(S.n||0)<(S.goal||10)){const n=new Date().toTimeString().slice(0,5);if(n==S.rem&&window.__rn!=td()){window.__rn=td();new Notification(T("Hora de estudar neerlandês","C’est l’heure d’étudier le néerlandais"))}}}catch(e){}},30000);

/* ---------- ligação ao app ---------- */
window.XT={Lacunas,Leitura,"Nível":Nível,Fala,Conversa};
document.addEventListener("click",e=>{const b=e.target.closest("[data-x]");if(!b)return;e.stopImmediatePropagation();e.preventDefault();
 const[k,...r]=b.dataset.x.split(":"),a=r.join(":");
 if(k=="cz")czAct(a);else if(k=="nv")nvAct(a);else if(k=="fr")frAct(a);else if(k=="cv")cvAct(a);else if(k=="rem")remAct(a);
 else if(k=="rw"){RD.sel=a;render()}else if(k=="rpt"){RD.pt=!RD.pt;render()}
 else if(k=="rs"){const id=+a;if(!S.fav.includes(id))S.fav.push(id);if(!S.box[id]){S.box[id]=1;S.due[id]=Date.now()}save();render()}
 else if(k=="rall"){const l=lic(RD.n);try{sayAll(l.l.map(x=>x[1]))}catch(e){}}
 else if(k=="go"){S.tab=a;render()}
},true);
})();
