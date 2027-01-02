/* cenas.js — "Vídeo interativo": cenas animadas e faladas (diálogos e lições), com legendas, toque nas palavras e pausas com perguntas. 100% offline. */
(function(){
"use strict";
var D={
t:{pt:"Vídeo interativo",fr:"Vidéo interactive",en:"Interactive video",es:"Vídeo interactivo",it:"Video interattivo",de:"Interaktives Video",nl:"Interactieve video"},
d:{pt:"Cenas faladas com pausas para responder: ouça, toque nas palavras e fale.",fr:"Scènes parlées avec pauses pour répondre : écoute, touche les mots et parle.",en:"Spoken scenes with pauses to answer: listen, tap words and speak.",es:"Escenas habladas con pausas para responder: escucha, toca las palabras y habla.",it:"Scene parlate con pause per rispondere: ascolta, tocca le parole e parla.",de:"Gesprochene Szenen mit Pausen zum Antworten: hören, Wörter antippen, sprechen.",nl:"Gesproken scènes met pauzes om te antwoorden: luister, tik op woorden en spreek."},
all:{pt:"Todas",fr:"Toutes",en:"All",es:"Todas",it:"Tutte",de:"Alle",nl:"Alle"},
dl:{pt:"Diálogos",fr:"Dialogues",en:"Dialogues",es:"Diálogos",it:"Dialoghi",de:"Dialoge",nl:"Dialogen"},
ls:{pt:"Lições",fr:"Leçons",en:"Lessons",es:"Lecciones",it:"Lezioni",de:"Lektionen",nl:"Lessen"},
ln:{pt:"falas",fr:"répliques",en:"lines",es:"líneas",it:"battute",de:"Zeilen",nl:"regels"},
play:{pt:"Tocar",fr:"Lire",en:"Play",es:"Reproducir",it:"Riproduci",de:"Abspielen",nl:"Afspelen"},
pause:{pt:"Pausar",fr:"Pause",en:"Pause",es:"Pausa",it:"Pausa",de:"Pause",nl:"Pauze"},
sub0:{pt:"Sem legenda",fr:"Sans sous-titres",en:"No subtitles",es:"Sin subtítulos",it:"Senza sottotitoli",de:"Ohne Untertitel",nl:"Geen ondertitels"},
sub1:{pt:"Neerlandês",fr:"Néerlandais",en:"Dutch",es:"Neerlandés",it:"Olandese",de:"Niederländisch",nl:"Nederlands"},
sub2:{pt:"Neerlandês + tradução",fr:"Néerlandais + traduction",en:"Dutch + translation",es:"Neerlandés + traducción",it:"Olandese + traduzione",de:"Niederländisch + Übersetzung",nl:"Nederlands + vertaling"},
q1:{pt:"O que foi dito?",fr:"Qu’est-ce qui a été dit ?",en:"What was said?",es:"¿Qué se dijo?",it:"Che cosa è stato detto?",de:"Was wurde gesagt?",nl:"Wat werd er gezegd?"},
q2:{pt:"Complete a frase",fr:"Complète la phrase",en:"Complete the sentence",es:"Completa la frase",it:"Completa la frase",de:"Ergänze den Satz",nl:"Vul de zin aan"},
q3:{pt:"Coloque as palavras em ordem",fr:"Remets les mots dans l’ordre",en:"Put the words in order",es:"Ordena las palabras",it:"Metti le parole in ordine",de:"Bring die Wörter in Reihenfolge",nl:"Zet de woorden in volgorde"},
q4:{pt:"Repita em voz alta",fr:"Répète à voix haute",en:"Say it out loud",es:"Repítelo en voz alta",it:"Ripetilo ad alta voce",de:"Sprich es laut nach",nl:"Zeg het hardop na"},
done:{pt:"Repeti",fr:"J’ai répété",en:"I said it",es:"Lo repetí",it:"Ho ripetuto",de:"Gesagt",nl:"Gedaan"},
ok:{pt:"Certo!",fr:"Correct !",en:"Correct!",es:"¡Correcto!",it:"Corretto!",de:"Richtig!",nl:"Juist!"},
no:{pt:"Quase. Resposta:",fr:"Presque. Réponse :",en:"Almost. Answer:",es:"Casi. Respuesta:",it:"Quasi. Risposta:",de:"Fast. Antwort:",nl:"Bijna. Antwoord:"},
cont:{pt:"Continuar",fr:"Continuer",en:"Continue",es:"Continuar",it:"Continua",de:"Weiter",nl:"Doorgaan"},
rep:{pt:"Rever cena",fr:"Revoir la scène",en:"Replay scene",es:"Repetir escena",it:"Rivedi la scena",de:"Szene wiederholen",nl:"Scène herhalen"},
nxt:{pt:"Próxima cena",fr:"Scène suivante",en:"Next scene",es:"Siguiente escena",it:"Scena successiva",de:"Nächste Szene",nl:"Volgende scène"},
back:{pt:"Todas as cenas",fr:"Toutes les scènes",en:"All scenes",es:"Todas las escenas",it:"Tutte le scene",de:"Alle Szenen",nl:"Alle scènes"},
tap:{pt:"Toque numa palavra para ver a tradução.",fr:"Touche un mot pour voir la traduction.",en:"Tap a word to see its translation.",es:"Toca una palabra para ver su traducción.",it:"Tocca una parola per vedere la traduzione.",de:"Tippe auf ein Wort für die Übersetzung.",nl:"Tik op een woord voor de vertaling."},
right:{pt:"acertos",fr:"bonnes réponses",en:"correct",es:"aciertos",it:"corrette",de:"richtig",nl:"goed"}
};
function T(k){var o=D[k]||{};return o[I18N.lang]||o.en||o.pt||k}
function ic(p){return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'}
var I={play:'<polygon points="6 3 20 12 6 21 6 3"/>',pause:'<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',prev:'<polygon points="19 20 9 12 19 4 19 20"/><line x1="5" x2="5" y1="19" y2="5"/>',next:'<polygon points="5 4 15 12 5 20 5 4"/><line x1="19" x2="19" y1="5" y2="19"/>',rep:'<path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M8 16H3v5"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',star:'<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.9L12 17.8 5.8 21.1 7 14.2 2 9.3l6.9-1z"/>',check:'<path d="M20 6 9 17l-5-5"/>'};
/* estilos */
var st=document.createElement("style");st.textContent=
".cn-top{display:flex;gap:8px;margin:2px 0 12px;overflow-x:auto}.cn-top button{white-space:nowrap}"+
".cn-card{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:10px;border-radius:16px;background:var(--card);border:1px solid var(--bd);margin:0 0 8px}"+
".cn-th{flex:none;width:76px;height:56px;border-radius:12px;display:grid;place-items:center;color:#fff;position:relative;overflow:hidden}.cn-th svg{width:24px;height:24px;opacity:.95}"+
".cn-card>span:nth-child(2){min-width:0;flex:1}.cn-card b{display:block;font-size:.95rem;line-height:1.25}.cn-card small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cn-st{flex:none}.cn-card small{color:var(--mu);font-size:.78rem}.cn-st{margin-left:auto;display:flex;gap:1px;color:#e8a900}.cn-st svg{width:13px;height:13px}.cn-st .e{color:var(--bd)}"+
".cn-stage{position:relative;border-radius:22px;color:#fff;overflow:hidden;min-height:330px;padding:14px;display:flex;flex-direction:column;box-shadow:0 14px 34px #0003}"+
".cn-stage:before{content:'';position:absolute;inset:0;background:radial-gradient(70% 50% at 50% 0,#ffffff22,transparent 70%);pointer-events:none}"+
".cn-hd{display:flex;justify-content:space-between;align-items:center;font-size:.78rem;opacity:.85;position:relative}"+
".cn-3d.d3 #f{display:none}.cn-3d.d3{background:radial-gradient(90% 70% at 50% 30%,#2a3d7a,#0a1230)}#a3root canvas{display:block}"+
".cn-3d{position:relative;width:100%;overflow:hidden;border-radius:22px;margin-top:10px;background:#0a1230}.cn-3dw{position:relative}.cn-3d #f{position:relative;width:540px;height:960px;transform-origin:0 0;overflow:hidden}.cn-3d #f svg{position:absolute;left:0;top:0;display:block}"+
".cn-3d #vg{position:absolute;inset:0;pointer-events:none;background:radial-gradient(120% 90% at 50% 38%,transparent 52%,#0a102e66 100%)}.cn-3d #hz{position:absolute;left:0;right:0;top:420px;height:130px;pointer-events:none;background:linear-gradient(#ffffff00,#ffffff22 60%,#ffffff00)}.cn-3d #scr{position:absolute;left:0;top:0;width:540px;height:130px;background:linear-gradient(#0a1230cc,#0a123000);pointer-events:none}"+
".cn-3d .top,.cn-3d #ov,.cn-3d #hud{display:none!important}.cn-3d #em{position:absolute;top:150px;width:150px;text-align:center;opacity:0;pointer-events:none}.cn-3d #em .e{display:grid;place-items:center;width:120px;height:120px;margin:0 auto;border-radius:50%;background:#ffffffee;font-size:76px;box-shadow:0 10px 26px #0005}.cn-3d #em small{display:inline-block;margin-top:8px;background:#0f1729e0;color:#fff;padding:4px 14px;border-radius:99px;font-size:22px;font-weight:700}"+
".cn-3d svg *{aspect-ratio:auto!important}"+
".cn-chars{display:flex;justify-content:space-around;align-items:flex-end;margin-top:14px;position:relative;flex:none}"+
".cn-ch{display:flex;flex-direction:column;align-items:center;gap:6px;opacity:.55;transition:transform .3s,opacity .3s}.cn-ch.on{opacity:1;transform:translateY(-6px) scale(1.07)}"+
".cn-av{width:74px;height:74px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(145deg,hsl(var(--c) 75% 62%),hsl(var(--c) 70% 38%));box-shadow:0 8px 20px #0004,inset 0 1px 0 #fff6}.cn-av svg{width:40px;height:40px}"+
".cn-ch.on .cn-av{box-shadow:0 0 0 4px #ffffff55,0 0 0 10px #ffffff18,0 8px 20px #0004;animation:cnp 1.2s ease-in-out infinite}@keyframes cnp{50%{box-shadow:0 0 0 6px #ffffff40,0 0 0 16px #ffffff0c,0 8px 20px #0004}}"+
".cn-nm{font-size:.8rem;font-weight:600}"+
".cn-bub{position:relative;margin:16px 4px 0;background:#fff;color:#0f1729;border-radius:20px;padding:14px 16px;min-height:92px;box-shadow:0 8px 22px #0003;animation:cnb .25s}@keyframes cnb{from{opacity:0;transform:translateY(8px) scale(.97)}}"+
".cn-bub:before{content:'';position:absolute;top:-8px;width:18px;height:18px;background:#fff;transform:rotate(45deg);border-radius:4px;left:var(--ax,25%)}"+
".cn-nl{font-size:1.28rem;font-weight:700;line-height:1.35;letter-spacing:-.01em}.cn-nl span{padding:1px 2px;border-radius:6px;cursor:pointer;transition:background .15s}.cn-nl span.hl{background:#f2b01e55}.cn-nl span.tp{background:#2352e822;outline:1px solid #2352e855}"+
".cn-pt{margin-top:6px;font-size:.92rem;color:#5b6479}"+
".cn-tip{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(100% + 6px);background:#0f1729;color:#fff;border-radius:10px;padding:6px 10px;font-size:.82rem;white-space:nowrap;z-index:3}"+
".cn-pg{display:flex;gap:3px;margin:14px 0 4px;position:relative}.cn-pg i{flex:1;height:5px;border-radius:5px;background:#ffffff30;cursor:pointer;position:relative}.cn-pg i.d{background:#fff}.cn-pg i.c{background:#f2b01e}.cn-pg i.q:after{content:'';position:absolute;right:-3px;top:-3px;width:8px;height:8px;background:#f2b01e;transform:rotate(45deg);border-radius:2px}"+
".cn-ctl{display:flex;justify-content:center;align-items:center;gap:14px;margin:12px 0 4px;position:relative}.cn-ctl button{width:46px;height:46px;border-radius:50%;padding:0;display:grid;place-items:center;border:0;background:#ffffff22;color:#fff}.cn-ctl button svg{width:20px;height:20px}.cn-ctl button.main{width:62px;height:62px;background:#fff;color:#0f1729;box-shadow:0 8px 20px #0004}.cn-ctl button.main svg{width:26px;height:26px;fill:currentColor}.cn-ctl button svg[data-f]{fill:currentColor}"+
".cn-q{position:absolute;inset:0;background:linear-gradient(180deg,#0f1838,#0a1022);border-radius:22px;padding:16px;display:flex;flex-direction:column;justify-content:center;gap:10px;animation:cnb .25s;z-index:4;overflow:auto}.cn-q h4{margin:0;font-size:.74rem;letter-spacing:.14em;text-transform:uppercase;color:#f2b01e}.cn-q .qt{font-size:1.05rem;font-weight:600;line-height:1.35}"+
".cn-q button.op{background:#ffffff18;border:1px solid #ffffff30;color:#fff;border-radius:14px;text-align:left;padding:12px 14px;font-weight:500;white-space:normal}.cn-q button.op.ok{background:#16a34a55;border-color:#4ade80}.cn-q button.op.no{background:#dc262655;border-color:#f87171}"+
".cn-q .wd{display:flex;flex-wrap:wrap;gap:8px}.cn-q .wd button{background:#ffffff18;border:1px solid #ffffff30;color:#fff;border-radius:12px;padding:8px 12px}.cn-q .pk{min-height:46px;border:1px dashed #ffffff55;border-radius:12px;padding:8px;font-weight:600}"+
".cn-q .fb{font-weight:600}.cn-q .go{background:#f2b01e;color:#1a1300;border:0;border-radius:14px;padding:12px;font-weight:700}"+
".cn-end{text-align:center;padding:14px 4px}.cn-end .st{display:flex;justify-content:center;gap:6px;color:#f2b01e;margin:6px 0}.cn-end .st svg{width:36px;height:36px}.cn-end .st .e{color:#ffffff40}";
document.head.appendChild(st);
/* dados */
var SC=null,N=null;
function scenes(){
  if(SC)return SC;SC=[];
  (typeof DL!=="undefined"?DL:[]).forEach(function(d,k){SC.push({id:"d"+k,k:"d",t:d.t,sub:d.ctx,lvl:d.lvl,who:d.who,L:d.l.map(function(l){return{s:l[0],nl:l[1],pr:l[2],pt:l[3]}}),n:d.n})});
  (typeof CU!=="undefined"?CU:[]).forEach(function(l){var who=[];l.l.forEach(function(r){if(who.indexOf(r[0])<0)who.push(r[0])});SC.push({id:"c"+l.n,k:"l",t:l.t,sub:(typeof tx==="function"?tx("Lição","Leçon"):"")+" "+l.n,who:who,L:l.l.map(function(r){return{s:who.indexOf(r[0]),nl:r[1],pr:r[2],pt:r[3]}}),n:(l.notas||[])[0]||""})});
  return SC;
}
function nz(s){return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}
function dict(){if(N)return N;N=new Map();(typeof W!=="undefined"?W:[]).forEach(function(w){var k=nz(String(w.nl).replace(/^(de|het|een)\s+/,""));if(k&&!/\s/.test(String(w.nl).replace(/^(de|het|een)\s+/,""))&&!N.has(k))N.set(k,w.pt)});return N}
function hue(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))%360;return h}
function H(a){return a.sort(function(){return Math.random()-.5})}
/* estado */
var C={v:"list",f:"all",sc:null,i:0,run:0,sub:2,tok:0,q:null,right:0,tot:0,hl:-1,tip:null};
function sav(){return(S.cenas=S.cenas||{})}
/* fala */
function say1(text,sp,done){
  var t=C.tok,fin=false,go=function(){if(fin)return;fin=true;if(t===C.tok&&done)done()};
  try{speechSynthesis.cancel();var u=mkU(text,"nl-BE");u.pitch=sp?1.18:.92;u.onend=go;u.onerror=go;speechSynthesis.speak(u);setTimeout(go,Math.min(12000,1800+text.length*150/(([1,.75,.55][(S&&S.vel)||0]))))}catch(e){setTimeout(go,1500+text.length*80)}
}
function stop(){C.run=0;C.tok++;try{speechSynthesis.cancel()}catch(e){}}
/* lista */
function List(){
  var all=scenes();
  var L=all.filter(function(s){return C.f==="all"||(C.f==="d"&&s.k==="d")||(C.f==="l"&&s.k==="l")});
  var seg=[["all",T("all")],["d",T("dl")],["l",T("ls")]].map(function(a){return'<button class="'+(C.f===a[0]?"on":"")+'" data-cn="f:'+a[0]+'">'+a[1]+'</button>'}).join("");
  V.innerHTML='<div class="ph"><span class="pi">🎬</span><div><b>'+T("t")+'</b><div class="mu">'+T("d")+'</div></div></div><div class="cn-top">'+seg+'</div>'+
  L.map(function(s){var h=hue(s.t),r=sav()[s.id]||0,stars="";for(var i=0;i<3;i++)stars+='<span class="'+(i<r?"":"e")+'">'+ic(I.star).replace('<svg ','<svg '+(i<r?'fill="currentColor" ':''))+'</span>';
    return'<button class="cn-card" data-cn="o:'+s.id+'"><span class="cn-th" style="background:linear-gradient(150deg,hsl('+h+' 65% 42%),hsl('+(h+40)+' 65% 24%))">'+ic(I.play).replace('<svg ','<svg fill="currentColor" ')+'</span><span><b>'+esc(s.t)+'</b><small>'+esc(s.sub||"")+' · '+s.L.length+' '+T("ln")+'</small></span><span class="cn-st">'+stars+'</span></button>'}).join("");
}
/* player */
function cur(){return C.sc.L[C.i]}
function cpAt(i){return (i+1)%2===0||i===C.sc.L.length-1}
function Play(){
  var s=C.sc,l=cur(),h=hue(s.t);
  if(C.v==="end"){var pc=C.tot?C.right/C.tot:1,r=pc>=.85?3:pc>=.6?2:1;
    V.innerHTML='<div class="cn-stage" style="background:linear-gradient(160deg,hsl('+h+' 60% 26%),hsl('+(h+40)+' 60% 12%))"><div class="cn-end"><div class="cn-hd"><span>'+esc(s.t)+'</span></div><div class="st">'+[0,1,2].map(function(i){return'<span class="'+(i<r?"":"e")+'">'+ic(I.star).replace('<svg ','<svg '+(i<r?'fill="currentColor" ':''))+'</span>'}).join("")+'</div><div style="font-size:1.6rem;font-weight:700">'+C.right+'/'+C.tot+' '+T("right")+'</div></div><div class="cn-q" style="position:static;background:none;padding:6px 0"><button class="go" data-cn="again">'+T("rep")+'</button><button class="op" data-cn="nextsc" style="background:#ffffff18;border:1px solid #ffffff30;color:#fff;border-radius:14px;padding:12px">'+T("nxt")+'</button><button class="op" data-cn="list" style="background:none;border:0;color:#ffffffaa;padding:8px">'+T("back")+'</button></div></div>';return}
  var ch=s.who.slice(0,2).map(function(n,k){return'<div class="cn-ch'+(l.s%2===k?" on":"")+'" data-k="'+k+'"><div class="cn-av" style="--c:'+((h+k*150)%360)+'">'+ic(I.user)+'</div><div class="cn-nm">'+esc(n)+'</div></div>'}).join("");
  var words=l.nl.split(/(\s+)/).map(function(w,i){return /\s/.test(w)||!w?w:'<span data-w="'+i+'">'+esc(w)+'</span>'}).join("");
  V.innerHTML='<div class="cn-stage" style="background:linear-gradient(160deg,hsl('+h+' 60% 26%),hsl('+(h+40)+' 60% 12%))"><div class="cn-hd"><span>'+esc(s.t)+'</span><span><b id="a3st" style="font-weight:600;opacity:.85;margin-right:8px"></b>'+(C.i+1)+'/'+s.L.length+'</span></div>'+(window.Scene3D?'<div class="cn-3d"><div class="cn-3dw"><div id="f"></div></div></div>':'<div class="cn-chars">'+ch+'</div>')+
  '<div class="cn-bub" style="--ax:'+(l.s%2?"75%":"25%")+'">'+(C.sub?'<div class="cn-nl">'+words+'</div>':'<div class="cn-nl" style="opacity:.25">• • •</div>')+(C.sub===2?'<div class="cn-pt">'+esc(l.pt)+'</div>':'')+'</div>'+
  '<div class="cn-pg">'+s.L.map(function(_,i){return'<i class="'+(i<C.i?"d":i===C.i?"c":"")+(cpAt(i)?" q":"")+'" data-cn="j:'+i+'"></i>'}).join("")+'</div>'+
  '<div class="cn-ctl"><button data-cn="prev" aria-label="prev">'+ic(I.prev)+'</button><button class="main" data-cn="pp" aria-label="play">'+ic(C.run?I.pause:I.play)+'</button><button data-cn="next" aria-label="next">'+ic(I.next)+'</button><button data-cn="repl" aria-label="replay">'+ic(I.rep)+'</button></div></div>'+
  '<div class="row" style="margin-top:12px">'+[0,1,2].map(function(k){return'<button class="'+(C.sub===k?"on":"")+'" data-cn="sub:'+k+'">'+T("sub"+k)+'</button>'}).join("")+(window.A3D&&A3D.ok()?'<button class="'+(C.d3?"on":"")+'" data-cn="d3">3D</button>':"")+'</div><div class="mu">'+T("tap")+'</div><div class="row"><button data-cn="list">← '+T("back")+'</button></div>';
  if(window.Scene3D)mount3d(s);
  if(C.d3&&window.A3D&&A3D.ok())show3d();
  if(C.q)quiz();
}
try{C.d3=localStorage.hnp_3d!=="0"}catch(e){C.d3=true}
var R3=null,M3={raf:0,t0:performance.now(),emo:null};
function mount3d(s){
  var box=document.getElementById("f");if(!box)return;
  Scene3D.mount(box,{id:s.id,theme:Scene3D.themeOf(s.t+" "+s.L.map(function(x){return x.nl}).join(" ")),who:s.who.slice(0,2),h:(function(){var h=0;for(var i=0;i<s.t.length;i++)h+=s.t.charCodeAt(i);return h*7%360})()});
  fit3d();if(!M3.raf)M3.raf=requestAnimationFrame(loop3);
}
function st3(t){var e=document.getElementById("a3st");if(e)e.textContent=t}
function show3d(){var w=document.querySelector(".cn-3d");if(!w)return;st3(window.A3D&&A3D.on?"3D ✓":"3D a carregar…");w.classList.add("d3");w.style.height=(w.clientWidth*1.08)+"px";
  A3D.load().then(function(){if(w.isConnected){st3("3D ✓");A3D.attach(w);A3D.env(Scene3D.themeOf(C.sc.t+" "+C.sc.L.map(function(x){return x.nl}).join(" ")))}}).catch(function(){C.d3=0;w.classList.remove("d3");fit3d();var m=document.createElement("div");m.style.cssText="color:#fff;font-size:.72rem;opacity:.8;padding:6px 2px";st3("3D ✗");m.textContent="3D indisponível neste aparelho: "+(window.A3D_ERR||"erro");w.parentNode.insertBefore(m,w.nextSibling)})}
function fit3d(){if(C.d3&&document.querySelector(".cn-3d.d3"))return;var w=document.querySelector(".cn-3d"),f=document.getElementById("f");if(!w||!f)return;var k=w.clientWidth/540;f.style.transform="scale("+k+")";w.style.height=(560*k)+"px"}
window.addEventListener("resize",fit3d);
function loop3(){
  M3.raf=0;if(!document.getElementById("f")||S.tab!=="Vídeo interativo"||!C.sc)return;
  try{
    var t=(performance.now()-M3.t0)/1000+1,l=C.sc.L[C.i]||{s:0},speak=C.run&&!C.q,m=speak?Math.min(1,.25+.75*Math.abs(Math.sin(t*13))*(.55+.45*Math.abs(Math.sin(t*3.1+1)))):0,e=M3.emo,now=performance.now();
    if(e&&now-e.t>1600)e=M3.emo=null;
    Scene3D.tick({t:t,ph:speak?"talk":"pause",sp:l.s%2,m:m,who:C.sc.who.slice(0,2),em:e?e.e:"",emw:e?e.w:"",ea:e?(now-e.t)/1000:0,hn:0});
  }catch(err){}
  M3.raf=requestAnimationFrame(loop3);
}
function emoFor(w){
  try{var k=w.toLowerCase().replace(/[^\wÀ-ÿ'-]/g,"");if(typeof IM==="undefined"||!k)return;var c=[k,"de "+k,"het "+k];for(var i=0;i<c.length;i++)if(IM[c[i]]){M3.emo={e:IM[c[i]],w:k,t:performance.now()};return}}catch(e){}
}
function hlWords(dur){
  var sp=document.querySelectorAll(".cn-nl span[data-w]");if(!sp.length)return;var t=C.tok,n=sp.length,tot=sp.length&&[].reduce.call(sp,function(a,e){return a+e.textContent.length+1},0),acc=0;
  [].forEach.call(sp,function(e,k){var at=dur*acc/tot;acc+=e.textContent.length+1;setTimeout(function(){if(t!==C.tok||!C.run)return;sp.forEach?0:0;[].forEach.call(document.querySelectorAll(".cn-nl span.hl"),function(x){x.classList.remove("hl")});e.classList.add("hl");emoFor(e.textContent)},at)})
}
function line(){
  if(!C.run||S.tab!=="Vídeo interativo")return stop();
  var l=cur(),t=C.tok;Play();
  var dur=Math.max(900,l.nl.length*(62/([1,.75,.55][(S&&S.vel)||0])*.9));hlWords(dur*1.0);if(C.d3&&window.A3D&&A3D.on)A3D.say(l.nl,dur,l.s%2);
  say1(l.nl,l.s%2,function(){
    if(t!==C.tok)return;
    setTimeout(function(){
      if(t!==C.tok)return;
      if(cpAt(C.i)){C.run=0;mkQ()}else{C.i++;line()}
    },C.sub===2?900:550);
  });
}
/* perguntas */
function mkQ(){
  var l=cur(),all=scenes(),ty=(C.i+Math.floor(C.i/2))%3,ws=l.nl.split(/\s+/);
  if(C.i===C.sc.L.length-1&&C.sc.L.length>2)ty=3;
  if(ty===2&&(ws.length<3||ws.length>8))ty=0;
  var pool=[];all.forEach(function(s){s.L.forEach(function(x){if(x!==l)pool.push(x)})});
  if(ty===0){var o=H(pool).slice(0,2).map(function(x){return x.pt});C.q={ty:0,ans:l.pt,opts:H([l.pt].concat(o)),p:"",hear:1}}
  else if(ty===1){
    var cand=ws.map(function(w,i){return[w.replace(/[.,!?;:]/g,""),i]}).filter(function(a){return a[0].length>=3});
    if(!cand.length){C.q={ty:0,ans:l.pt,opts:H([l.pt].concat(H(pool).slice(0,2).map(function(x){return x.pt}))),p:"",hear:1}}
    else{var pick=cand[Math.floor(Math.random()*cand.length)],other=[];H(pool).forEach(function(x){x.nl.split(/\s+/).forEach(function(w){w=w.replace(/[.,!?;:]/g,"");if(w.length>=3&&w!==pick[0]&&other.indexOf(w)<0)other.push(w)})});
      var fr=ws.slice();fr[pick[1]]="_____";C.q={ty:1,ans:pick[0],opts:H([pick[0]].concat(H(other).slice(0,2))),p:fr.join(" ")}}}
  else if(ty===2){C.q={ty:2,ans:ws.join(" "),bank:H(ws.map(function(w,i){return{w:w,i:i}})),pick:[],p:""}}
  else{C.q={ty:3,ans:l.nl,p:""}}
  C.q.done=0;Play();
}
function quiz(){
  var q=C.q,l=cur(),el=document.createElement("div");el.className="cn-q";
  var h='<h4>'+(q.ty===0?T("q1"):q.ty===1?T("q2"):q.ty===2?T("q3"):T("q4"))+'</h4>';
  if(q.ty===0){h+='<div class="qt"><button class="op" data-cn="hear" style="display:inline-flex;gap:8px;align-items:center;background:#ffffff18;border:1px solid #ffffff30;color:#fff;border-radius:99px;padding:8px 14px">'+ic('<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/>')+'</button></div>'+q.opts.map(function(o,i){return'<button class="op'+(q.done?(o===q.ans?" ok":q.sel===i?" no":""):"")+'" data-cn="a:'+i+'">'+esc(o)+'</button>'}).join("")}
  else if(q.ty===1){h+='<div class="qt">'+esc(q.p)+'</div><div class="mu" style="color:#ffffffaa">'+esc(l.pt)+'</div>'+q.opts.map(function(o,i){return'<button class="op'+(q.done?(o===q.ans?" ok":q.sel===i?" no":""):"")+'" data-cn="a:'+i+'">'+esc(o)+'</button>'}).join("")}
  else if(q.ty===2){h+='<div class="mu" style="color:#ffffffaa">'+esc(l.pt)+'</div><div class="pk">'+q.pick.map(function(p){return esc(p.w)}).join(" ")+'</div><div class="wd">'+q.bank.map(function(b,k){return q.pick.indexOf(b)>=0?'':'<button data-cn="w:'+k+'">'+esc(b.w)+'</button>'}).join("")+'</div>'+(q.done?'':'<div class="wd"><button data-cn="wclr">↺</button></div>')}
  else{h+='<div class="qt">'+esc(l.nl)+'</div><div class="mu" style="color:#ffffffaa">'+esc(l.pt)+'</div><button class="op" data-cn="hear">▶ '+T("play")+'</button>'+(q.done?'':'<button class="go" data-cn="spoke">'+T("done")+'</button>')}
  if(q.done){h+='<div class="fb">'+(q.ok?T("ok"):T("no")+' '+esc(q.ty===0?q.ans:q.ty===3?"":q.ans))+'</div><button class="go" data-cn="cont">'+T("cont")+'</button>'}
  el.innerHTML=h;var st=document.querySelector(".cn-stage");st.appendChild(el);
}
function fin(ok){var q=C.q;q.done=1;q.ok=ok;C.tot++;if(ok)C.right++;try{if(ok&&window.mark)mark("l")}catch(e){}render()}
function finishScene(){
  stop();C.v="end";var pc=C.tot?C.right/C.tot:1,r=pc>=.85?3:pc>=.6?2:1,o=sav();if((o[C.sc.id]||0)<r)o[C.sc.id]=r;save();try{window.mark&&mark("d")}catch(e){}render();
}
function open(id){stop();C.sc=scenes().filter(function(s){return s.id===id})[0];C.i=0;C.right=0;C.tot=0;C.q=null;C.v="play";render()}
/* eventos */
document.addEventListener("click",function(e){
  var b=e.target.closest("[data-cn]");
  if(b){e.stopImmediatePropagation();var k=b.dataset.cn,x=k.split(":");
    if(x[0]==="f"){C.f=x[1];render();return}
    if(x[0]==="o"){open(x[1]);return}
    if(k==="list"){stop();C.v="list";C.q=null;render();return}
    if(k==="d3"){C.d3=!C.d3;try{localStorage.hnp_3d=C.d3?"1":"0"}catch(e){}if(!C.d3&&window.A3D)A3D.stop();render();return}
    if(x[0]==="sub"){C.sub=+x[1];render();return}
    if(k==="pp"){if(C.q)return;if(C.run){stop();render()}else{C.run=1;line()}return}
    if(k==="prev"||k==="next"){if(C.q)return;var was=C.run;stop();C.i=Math.max(0,Math.min(C.sc.L.length-1,C.i+(k==="next"?1:-1)));render();if(was){C.run=1;setTimeout(line,150)}return}
    if(x[0]==="j"){if(C.q)return;var was2=C.run;stop();C.i=+x[1];render();if(was2){C.run=1;setTimeout(line,150)}return}
    if(k==="repl"){if(C.q)return;stop();C.run=1;line();return}
    if(k==="again"){open(C.sc.id);return}
    if(k==="nextsc"){var a=scenes(),ix=a.indexOf(C.sc);open(a[(ix+1)%a.length].id);return}
    if(k==="hear"){say1(cur().nl,cur().s%2,function(){});return}
    if(x[0]==="a"){var q=C.q;if(q.done)return;q.sel=+x[1];fin(q.opts[+x[1]]===q.ans);return}
    if(x[0]==="w"){var q2=C.q;if(q2.done)return;var it=q2.bank.filter(function(z){return q2.pick.indexOf(z)<0})[+x[1]];q2.pick.push(it);if(q2.pick.length===q2.bank.length){q2.sel=-1;fin(q2.pick.map(function(p){return p.w}).join(" ")===q2.ans)}else quiz2();return}
    if(k==="wclr"){C.q.pick=[];quiz2();return}
    if(k==="spoke"){fin(true);return}
    if(k==="cont"){C.q=null;if(C.i>=C.sc.L.length-1){finishScene()}else{C.i++;C.run=1;line()}return}
    return}
  var w=e.target.closest(".cn-nl span[data-w]");
  if(w&&document.querySelector(".cn-stage")){var d=dict(),tr=d.get(nz(w.textContent));[].forEach.call(document.querySelectorAll(".cn-tip"),function(z){z.remove()});[].forEach.call(document.querySelectorAll(".cn-nl span.tp"),function(z){z.classList.remove("tp")});
    w.classList.add("tp");var tip=document.createElement("div");tip.className="cn-tip";tip.textContent=w.textContent.replace(/[.,!?;:]/g,"")+" → "+(tr||"—");var bub=document.querySelector(".cn-bub");bub.appendChild(tip);var r=w.getBoundingClientRect(),br=bub.getBoundingClientRect();tip.style.left=Math.max(60,Math.min(br.width-60,r.left-br.left+r.width/2))+"px";
    say1(w.textContent.replace(/[.,!?;:]/g,""),cur().s%2,function(){});setTimeout(function(){tip.remove();w.classList.remove("tp")},2600)}
},true);
function quiz2(){var o=document.querySelector(".cn-q");if(o)o.remove();quiz()}

/* ---------- Vídeo-aulas prontas (MP4 gerados por gerar_videos.py) no separador Vídeos ---------- */
var D2={
vt:{pt:"Vídeo-aulas com voz flamenga",fr:"Vidéo-leçons avec voix flamande",en:"Video lessons with a Flemish voice",es:"Vídeo-lecciones con voz flamenca",it:"Video-lezioni con voce fiamminga",de:"Videolektionen mit flämischer Stimme",nl:"Videolessen met Vlaamse stem"},
vd:{pt:"Vídeos MP4 prontos: escute, leia a tradução e repita na sua vez. Podem ser baixados.",fr:"Vidéos MP4 prêtes : écoute, lis la traduction et répète à ton tour. Téléchargeables.",en:"Ready-made MP4 videos: listen, read the translation and repeat on your turn. You can download them.",es:"Vídeos MP4 listos: escucha, lee la traducción y repite en tu turno. Se pueden descargar.",it:"Video MP4 pronti: ascolta, leggi la traduzione e ripeti al tuo turno. Si possono scaricare.",de:"Fertige MP4-Videos: hören, Übersetzung lesen und beim Zug nachsprechen. Zum Herunterladen.",nl:"Kant-en-klare mp4-video’s: luister, lees de vertaling en herhaal als jij aan de beurt bent. Te downloaden."},
dn:{pt:"Baixar",fr:"Télécharger",en:"Download",es:"Descargar",it:"Scarica",de:"Herunterladen",nl:"Downloaden"},
more:{pt:"Mostrar mais",fr:"Afficher plus",en:"Show more",es:"Mostrar más",it:"Mostra altro",de:"Mehr anzeigen",nl:"Meer tonen"},
none:{pt:"Os vídeos ainda não estão neste pacote.",fr:"Les vidéos ne sont pas encore dans ce paquet.",en:"The videos are not in this package yet.",es:"Los vídeos aún no están en este paquete.",it:"I video non sono ancora in questo pacchetto.",de:"Die Videos sind noch nicht in diesem Paket.",nl:"De video’s zitten nog niet in dit pakket."},
min:{pt:"min",fr:"min",en:"min",es:"min",it:"min",de:"Min.",nl:"min"}};
function T2(k){var o=D2[k]||{};return o[I18N.lang]||o.en||o.pt||k}
var VL={idx:null,f:"all",open:null,n:24,ld:0};
function fmt(s){var m=Math.floor(s/60),x=s%60;return m+":"+(x<10?"0":"")+x}
window.VL=function(){
  if(VL.idx===null&&!VL.ld){VL.ld=1;fetch("videos/index.json").then(function(r){return r.ok?r.json():[]}).then(function(a){VL.idx=a;if(S.tab==="Vídeos")render()}).catch(function(){VL.idx=[];if(S.tab==="Vídeos")render()})}
  var h='<div class="ph"><span class="pi">🎬</span><div><b>'+T2("vt")+'</b><div class="mu">'+T2("vd")+'</div></div></div>';
  if(VL.idx===null)return h;
  if(!VL.idx.length)return h+'<div class="c mu">'+T2("none")+'</div>';
  var seg=[["all",T("all")],["d",T("dl")],["l",T("ls")]].map(function(a){return'<button class="'+(VL.f===a[0]?"on":"")+'" data-vl="f:'+a[0]+'">'+a[1]+'</button>'}).join("");
  var L=VL.idx.filter(function(v){return VL.f==="all"||(VL.f==="d"&&v.id[0]==="d")||(VL.f==="l"&&v.id[0]==="c")});
  var more=L.length>VL.n;L=L.slice(0,VL.n);
  return h+'<div class="cn-top">'+seg+'</div>'+L.map(function(v){
    var op=VL.open===v.id;
    return'<div class="c" style="padding:10px"><div class="cn-card" style="border:0;margin:0;padding:0;background:none" data-vl="o:'+v.id+'" role="button"><span class="cn-th" style="width:60px;height:84px;background:#0b1b44 url(videos/'+v.id+'.jpg) center/cover"></span><span><b>'+esc(v.t)+'</b><small>'+esc(v.sub||"")+' · '+fmt(v.dur)+' · '+Math.round(v.size/1024)+' KB</small></span></div>'+
    (op?'<video controls playsinline autoplay preload="auto" poster="videos/'+v.id+'.jpg" src="videos/'+v.id+'.mp4" style="width:100%;max-height:70vh;border-radius:14px;margin-top:10px;background:#000"></video><div class="row"><a class="big" style="text-decoration:none;display:inline-block;padding:10px 16px;border-radius:12px;border:1px solid var(--bd)" href="videos/'+v.id+'.mp4" download="'+esc(v.id)+'.mp4">⬇ '+T2("dn")+'</a></div>':'')+'</div>'}).join("")+(more?'<div class="row" style="justify-content:center"><button data-vl="more">'+T2("more")+'</button></div>':'');
};
document.addEventListener("click",function(e){var b=e.target.closest("[data-vl]");if(!b)return;e.stopImmediatePropagation();var x=b.dataset.vl.split(":");
  if(x[0]==="f"){VL.f=x[1];VL.n=24}else if(x[0]==="o"){VL.open=VL.open===x[1]?null:x[1]}else if(x[0]==="more"){VL.n+=24}
  render()},true);

/* separador */
function VI(){if(C.v==="list"){List();return}Play()}
window.XT=Object.assign(window.XT||{},{"Vídeo interativo":VI});
ICO["Vídeo interativo"]='<span class="ico" style="--h:222">'+ic('<polygon points="6 3 20 12 6 21 6 3"/>')+'</span>';
SECS["Aprender"].splice(1,0,"Vídeo interativo");TABS.push("Vídeo interativo");
document.addEventListener("click",function(e){var t=e.target.closest("[data-t],[data-sec]");if(t&&C.run)stop()},true);
})();
