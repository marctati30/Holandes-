/* wrd.js — Modo áudio (mãos livres), Temas e Ditado. Funcionam com qualquer língua alvo (I18N.tgt). */
(function(){
"use strict";
var D={
aud_d:{pt:"Ouça as palavras sem tocar no ecrã: palavra, pausa, tradução.",fr:"Écoute les mots sans toucher l’écran : mot, pause, traduction.",en:"Listen hands-free: word, pause, translation.",es:"Escucha sin tocar la pantalla: palabra, pausa, traducción.",it:"Ascolta senza toccare lo schermo: parola, pausa, traduzione.",de:"Hören ohne Antippen: Wort, Pause, Übersetzung.",nl:"Luister zonder aanraken: woord, pauze, vertaling."},
play:{pt:"Tocar",fr:"Lire",en:"Play",es:"Reproducir",it:"Riproduci",de:"Abspielen",nl:"Afspelen"},
pause:{pt:"Pausar",fr:"Pause",en:"Pause",es:"Pausa",it:"Pausa",de:"Pause",nl:"Pauze"},
ex:{pt:"Com frases",fr:"Avec phrases",en:"With sentences",es:"Con frases",it:"Con frasi",de:"Mit Sätzen",nl:"Met zinnen"},
rec:{pt:"Pausa para lembrar",fr:"Pause pour se souvenir",en:"Pause to recall",es:"Pausa para recordar",it:"Pausa per ricordare",de:"Pause zum Erinnern",nl:"Pauze om te onthouden"},
rep:{pt:"Repetir cada palavra 2×",fr:"Répéter chaque mot 2×",en:"Repeat each word 2×",es:"Repetir cada palabra 2×",it:"Ripeti ogni parola 2×",de:"Jedes Wort 2× wiederholen",nl:"Elk woord 2× herhalen"},
th_d:{pt:"Escolha um tema e estude só essas palavras.",fr:"Choisis un thème et étudie seulement ces mots.",en:"Pick a topic and study just those words.",es:"Elige un tema y estudia solo esas palabras.",it:"Scegli un tema e studia solo quelle parole.",de:"Wähle ein Thema und lerne nur diese Wörter.",nl:"Kies een thema en leer alleen die woorden."},
all:{pt:"Todos os temas",fr:"Tous les thèmes",en:"All topics",es:"Todos los temas",it:"Tutti i temi",de:"Alle Themen",nl:"Alle thema’s"},
w:{pt:"palavras",fr:"mots",en:"words",es:"palabras",it:"parole",de:"Wörter",nl:"woorden"},
dit_d:{pt:"Ouça a palavra e escreva-a.",fr:"Écoute le mot et écris-le.",en:"Listen to the word and type it.",es:"Escucha la palabra y escríbela.",it:"Ascolta la parola e scrivila.",de:"Hör das Wort und schreib es.",nl:"Luister naar het woord en schrijf het."},
chk:{pt:"Verificar",fr:"Vérifier",en:"Check",es:"Comprobar",it:"Controlla",de:"Prüfen",nl:"Controleren"},
hint:{pt:"Dica",fr:"Indice",en:"Hint",es:"Pista",it:"Indizio",de:"Hinweis",nl:"Hint"},
ok:{pt:"Certo!",fr:"Correct !",en:"Correct!",es:"¡Correcto!",it:"Corretto!",de:"Richtig!",nl:"Juist!"},
no:{pt:"Não era isso. Resposta:",fr:"Pas tout à fait. Réponse :",en:"Not quite. Answer:",es:"No exactamente. Respuesta:",it:"Non proprio. Risposta:",de:"Nicht ganz. Antwort:",nl:"Niet helemaal. Antwoord:"},
next:{pt:"Seguinte",fr:"Suivant",en:"Next",es:"Siguiente",it:"Avanti",de:"Weiter",nl:"Volgende"},
again:{pt:"Jogar de novo",fr:"Rejouer",en:"Play again",es:"Jugar de nuevo",it:"Rigioca",de:"Nochmal",nl:"Opnieuw"},
ph:{pt:"Escreva aqui",fr:"Écris ici",en:"Type here",es:"Escribe aquí",it:"Scrivi qui",de:"Hier schreiben",nl:"Schrijf hier"},
lis:{pt:"Ouvir",fr:"Écouter",en:"Listen",es:"Escuchar",it:"Ascolta",de:"Anhören",nl:"Beluisteren"},
tr:{pt:"Tradução",fr:"Traduction",en:"Translation",es:"Traducción",it:"Traduzione",de:"Übersetzung",nl:"Vertaling"},
study:{pt:"Estudar",fr:"Étudier",en:"Study",es:"Estudiar",it:"Studia",de:"Lernen",nl:"Leren"},
nosp:{pt:"Sem voz neste aparelho: a leitura segue por tempo.",fr:"Pas de voix sur cet appareil : lecture chronométrée.",en:"No voice on this device: timed reading.",es:"Sin voz en este dispositivo: lectura temporizada.",it:"Nessuna voce su questo dispositivo: lettura a tempo.",de:"Keine Stimme auf diesem Gerät: zeitgesteuert.",nl:"Geen stem op dit toestel: op tijd."}
};
function T(k){var o=D[k]||{};return o[I18N.lang]||o.en||o.pt||k}
function lc(l){return (I18N.LANGS&&I18N.LANGS[l])||"pt-BR"}
function lvbar2(){return typeof lvbar==="function"?lvbar():""}
var NO=/^(de|het|een|der|die|das|ein|eine|el|la|los|las|un|una|il|lo|gli|le|les|the|a|an|to|l')\s+/;
function nz(s){return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9 ]/g,"").trim().replace(NO,"")}
/* fala: voz do aparelho (ou MP3 via packPlay) */
var tok=0;
function voiceFor(l){try{var p=l.slice(0,2).toLowerCase(),vs=speechSynthesis.getVoices().filter(function(v){return v.lang.toLowerCase().replace("_","-").startsWith(p)});vs.sort(function(a,b){return vsc(b,l)-vsc(a,l)});return vs[0]}catch(e){return null}}
function speak(text,lang,done){
  var t=tok,fin=false,go=function(){if(fin)return;fin=true;if(t===tok&&done)done()};
  try{
    speechSynthesis.cancel();
    var u=new SpeechSynthesisUtterance(text);u.lang=lang;var v=(lang.slice(0,2)===I18N.tgt?(typeof best==="function"?best(lang):null):null)||voiceFor(lang);if(v){u.voice=v;u.lang=v.lang}
    u.rate=[1,.75,.55][(S&&S.vel)||0];u.onend=go;u.onerror=go;speechSynthesis.speak(u);
    setTimeout(go,Math.min(9000,1500+text.length*130));
  }catch(e){setTimeout(go,1200+text.length*80)}
}
function tgtL(){return lc(I18N.tgt)}
/* ---------- Modo áudio ---------- */
var A={run:0,L:[],i:0,ph:"",ex:S0("ex",1),rec:S0("rec",0),rep:S0("rep",0),sh:0};
function S0(k,d){try{var v=localStorage.getItem("hnp_au_"+k);return v===null?d:+v}catch(e){return d}}
function S1(k,v){try{localStorage.setItem("hnp_au_"+k,v)}catch(e){}}
function auPool(){var n=Date.now(),p=pool(),d=p.filter(function(w){return !S.due[w.id]||S.due[w.id]<=n});var L=(d.length>=10?d:p).slice();return shuf(L).slice(0,30)}
function stopAu(){A.run=0;tok++;try{speechSynthesis.cancel()}catch(e){}}
function auStep(){
  if(!A.run||S.tab!=="Modo áudio")return stopAu();
  if(A.i>=A.L.length){A.run=0;A.ph="end";render();return}
  var w=A.L[A.i],t=tok,n=0,rep=A.rep?2:1;
  var pause=function(ms,f){setTimeout(function(){if(t===tok&&A.run)f()},ms)};
  var seq=[];
  for(var r=0;r<rep;r++)seq.push(["nl",w.nl]);
  if(A.rec)seq.push(["gap",""]);
  seq.push(["pt",w.pt]);
  if(A.ex&&w.ex){seq.push(["nl",w.ex]);seq.push(["pt",w.expt])}
  var k=0;
  function nxt(){
    if(t!==tok||!A.run)return;
    if(k>=seq.length){grade(w,true);try{window.mark&&mark("l")}catch(e){}A.i++;A.ph="nl";render();return pause(900,auStep)}
    var s=seq[k++];A.ph=s[0];paint(w);
    if(s[0]==="gap")return pause(2800,nxt);
    speak(s[1],s[0]==="nl"?tgtL():lc(I18N.lang),function(){pause(s[0]==="nl"?700:600,nxt)});
  }
  A.ph="nl";render();nxt();
}
function paint(w){var e=document.querySelector("#aw");if(!e)return;var ph=A.ph;e.querySelector(".aq").style.opacity=ph==="nl"||ph==="gap"||ph==="pt"||ph==="end"?1:.4;var tr=e.querySelector(".at");if(tr)tr.style.visibility=(ph==="pt"||(ph==="nl"&&A.ex&&false))?"visible":(A.rec&&ph==="gap"?"hidden":"visible")}
function auView(){
  var w=A.L[A.i];
  if(A.ph==="end"){V.innerHTML=lvbar2()+'<div class="c ctr"><div class="emo">🎧</div><div class="big">'+A.L.length+' '+T("w")+'</div><div class="row" style="justify-content:center"><button class="on big" data-w="aug">'+T("again")+'</button></div></div>';return}
  var em=(typeof IM!=="undefined"&&w&&IM.get&&IM.get(w.nl))||"🎧";
  var opts='<div class="row"><button class="'+(A.ex?"on":"")+'" data-w="aux">'+T("ex")+'</button><button class="'+(A.rec?"on":"")+'" data-w="aur">'+T("rec")+'</button><button class="'+(A.rep?"on":"")+'" data-w="aup">'+T("rep")+'</button></div>';
  V.innerHTML='<div class="ph"><span class="pi">🎧</span><div><b>'+tabName()+'</b><div class="mu">'+T("aud_d")+'</div></div></div>'+lvbar2()+opts+
  (w?'<div class="c stage" id="aw"><div class="emo">'+em+'</div><div class="typ aq" style="min-height:0">'+esc(w.nl)+'</div><div class="at" style="font-size:1.25rem">'+esc(w.pt)+'</div>'+(A.ex&&w.ex?'<div class="mu">'+esc(w.ex)+'<br>'+esc(w.expt)+'</div>':'')+'<div class="mu">'+(A.i+1)+'/'+A.L.length+'</div></div>':'<div class="c">…</div>')+
  '<div class="row" style="justify-content:center;gap:14px"><button class="big" data-w="aub">⏮</button><button class="on big" data-w="aut" style="min-width:120px">'+(A.run?"⏸ "+T("pause"):"▶ "+T("play"))+'</button><button class="big" data-w="auf">⏭</button></div>';
}
var TN={"Modo áudio":{pt:"Modo áudio",fr:"Mode audio",en:"Audio mode",es:"Modo audio",it:"Modalità audio",de:"Audiomodus",nl:"Audiomodus"},Temas:{pt:"Temas",fr:"Thèmes",en:"Topics",es:"Temas",it:"Temi",de:"Themen",nl:"Thema’s"},Ditado:{pt:"Ditado",fr:"Dictée",en:"Dictation",es:"Dictado",it:"Dettato",de:"Diktat",nl:"Dictee"}};
function tabName(){var o=TN[S.tab]||{};return o[I18N.lang]||o.en||S.tab}
function Au(){if(!A.L.length||A.ph==="end"&&!A.run&&0)A.L=auPool();auView()}
/* ---------- Temas ---------- */
function Temas(){
  var m={};W.forEach(function(w){var t=w.tema;(m[t]=m[t]||{n:0,k:0,lv:{}});m[t].n++;if(known(w))m[t].k++;m[t].lv[w.lvl]=(m[t].lv[w.lvl]||0)+1});
  var ks=Object.keys(m).sort(function(a,b){return m[b].n-m[a].n});
  V.innerHTML='<div class="ph"><span class="pi">🧩</span><div><b>'+tabName()+'</b><div class="mu">'+T("th_d")+'</div></div></div>'+
  (th?'<div class="row"><button class="on" data-w="tclr">✕ '+esc(th)+'</button></div>':'')+
  '<div class="tiles">'+ks.map(function(t){var o=m[t],p=Math.round(100*o.k/o.n);return'<button class="tile" data-w="th:'+esc(t).replace(/"/g,"&quot;")+'"><span>'+esc(t)+'</span><span class="mu">'+o.n+' '+T("w")+'</span><div class="bar" style="width:100%"><i style="width:'+p+'%"></i></div></button>'}).join("")+'</div>';
}
/* ---------- Ditado ---------- */
var Z=null;
function zStart(){var p=pool().filter(function(w){return w.nl.length<=22&&!/[,/]/.test(w.nl)});if(p.length<4)p=W.filter(function(w){return w.nl.length<=22}).slice(0,200);Z={L:shuf(p).slice(0,10),i:0,sc:0,ans:null,ok:0};}
function Dit(){
  if(!Z)zStart();
  var head='<div class="ph"><span class="pi">✍️</span><div><b>'+tabName()+'</b><div class="mu">'+T("dit_d")+'</div></div></div>'+lvbar2();
  if(Z.i>=Z.L.length){V.innerHTML=head+'<div class="c ctr"><div class="big">'+Z.sc+'/'+Z.L.length+'</div><div class="bar"><i style="width:'+(100*Z.sc/Z.L.length)+'%"></i></div><div class="row" style="justify-content:center"><button class="on big" data-w="zrs">'+T("again")+'</button></div></div>';return}
  var w=Z.L[Z.i];
  V.innerHTML=head+'<div class="mu">'+(Z.i+1)+'/'+Z.L.length+'</div><div class="c ctr"><button class="on big" data-w="zsay">🔊 '+T("lis")+'</button><div class="mu" style="margin-top:8px">'+T("tr")+': '+esc(w.pt)+'</div>'+
  '<input id="zin" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="'+T("ph")+'" '+(Z.ans!=null?'disabled value="'+esc(Z.txt||"")+'"':'')+' style="margin-top:12px;text-align:center;font-size:1.2rem">'+
  (Z.ans==null?'<div class="row" style="justify-content:center"><button data-w="zh">'+T("hint")+'</button><button class="on" data-w="zck">'+T("chk")+'</button></div>':
  '<div class="c '+(Z.ok?"ok":"no")+'" style="margin-top:10px"><b>'+(Z.ok?T("ok"):T("no")+" "+esc(w.nl))+'</b><div class="mu">'+esc(w.ex)+'</div></div><div class="row" style="justify-content:center"><button class="on big" data-w="znx">'+T("next")+'</button></div>')+'</div>';
  var i=document.querySelector("#zin");if(i&&Z.ans==null){i.onkeydown=function(e){if(e.key==="Enter")zCheck()};if(!Z.said){Z.said=1}}
}
function zCheck(){var i=document.querySelector("#zin");if(!i||Z.ans!=null)return;var w=Z.L[Z.i];Z.txt=i.value;Z.ok=nz(i.value)===nz(w.nl)?1:0;Z.ans=1;if(Z.ok)Z.sc++;grade(w,!!Z.ok);try{window.mark&&mark("l")}catch(e){}render()}
document.addEventListener("click",function(e){
  var b=e.target.closest("[data-w]");if(!b)return;e.stopImmediatePropagation();var k=b.dataset.w;
  if(k==="aut"){if(A.run){stopAu();render()}else{if(!A.L.length||A.ph==="end"){A.L=auPool();A.i=0}A.run=1;auStep()}return}
  if(k==="auf"||k==="aub"){var was=A.run;stopAu();A.i=Math.max(0,Math.min(A.L.length-1,A.i+(k==="auf"?1:-1)));A.ph="nl";render();if(was){A.run=1;setTimeout(auStep,200)}return}
  if(k==="aug"){A.L=auPool();A.i=0;A.ph="";A.run=1;auStep();return}
  if(k==="aux"){A.ex=A.ex?0:1;S1("ex",A.ex);render();return}
  if(k==="aur"){A.rec=A.rec?0:1;S1("rec",A.rec);render();return}
  if(k==="aup"){A.rep=A.rep?0:1;S1("rep",A.rep);render();return}
  if(k==="tclr"){th="";render();return}
  if(k.indexOf("th:")===0){th=k.slice(3);var c={};W.forEach(function(w){if(w.tema===th)c[w.lvl]=(c[w.lvl]||0)+1});var b2=Object.keys(c).sort(function(a,b){return c[b]-c[a]})[0];if(b2)S.lv=b2;A.L=[];Z=null;card=null;S.tab="Cartões";render();return}
  if(k==="zsay"){speak(Z.L[Z.i].nl,tgtL());return}
  if(k==="zh"){var w=Z.L[Z.i],i=document.querySelector("#zin");if(i)i.value=w.nl.slice(0,Math.min(w.nl.length,(i.value.length||0)+1));return}
  if(k==="zck"){zCheck();return}
  if(k==="znx"){Z.i++;Z.ans=null;Z.said=0;render();if(Z.i<Z.L.length)setTimeout(function(){speak(Z.L[Z.i].nl,tgtL())},350);return}
  if(k==="zrs"){zStart();render();setTimeout(function(){speak(Z.L[0].nl,tgtL())},350)}
},true);
/* mudar de nível/tema reinicia as listas */
document.addEventListener("click",function(e){if(e.target.closest("[data-l]")){A.L=[];Z=null;A.ph="";stopAu()}},true);
document.addEventListener("click",function(e){var t=e.target.closest("[data-t],[data-sec]");if(t&&A.run)stopAu()},true);
/* registo */
window.XT=Object.assign(window.XT||{},{"Modo áudio":Au,Temas:Temas,Ditado:Dit});
ICO["Modo áudio"]="🎧";ICO.Temas="🧩";ICO.Ditado="✍️";
SECS["Aprender"].push("Modo áudio","Temas");SECS["Praticar"].splice(1,0,"Ditado");
TABS.push("Modo áudio","Temas","Ditado");
})();
