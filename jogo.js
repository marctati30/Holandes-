/* Camada lúdica: níveis, missões diárias, baú, conquistas, mascote, sons, confete. Script clássico (usa S, td, tx, esc, render, grade, known, W, pstreak...). */
(function(){
const T=tx;
const LVL=x=>Math.floor(Math.sqrt((x||0)/25))+1,XPL=l=>(l-1)*(l-1)*25;
let AC=null;
function tone(f,d,t,v,ty){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const n=AC.currentTime+(t||0),o=AC.createOscillator(),g=AC.createGain();o.type=ty||"sine";o.frequency.value=f;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v||.08,n+.01);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g);g.connect(AC.destination);o.start(n);o.stop(n+d+.02)}catch(e){}}
const snd=()=>!S||S.snd!==0;
function fx(ok){if(snd()){if(ok){tone(660,.12);tone(880,.2,.1)}else tone(170,.25,0,.1,"triangle")}try{navigator.vibrate&&navigator.vibrate(ok?15:[25,40,25])}catch(e){}}
function toast(m){const d=document.createElement("div");d.className="toast";d.textContent=m;document.body.appendChild(d);setTimeout(()=>d.remove(),2800)}
function confetti(){if(snd()){[523,659,784,1047].forEach((f,i)=>tone(f,.18,i*.1))}const c=document.createElement("canvas");c.className="cf";c.width=innerWidth;c.height=innerHeight;document.body.appendChild(c);const x=c.getContext("2d"),cs=["#f2b01e","#1d4ed8","#c8102e","#16a34a","#fff"],P=Array.from({length:90},()=>({x:innerWidth/2,y:innerHeight*.35,vx:(Math.random()-.5)*12,vy:-Math.random()*12-3,r:3+Math.random()*4,c:cs[Math.random()*5|0],a:Math.random()*6}));let t=0;(function f(){x.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.35;p.a+=.2;x.fillStyle=p.c;x.fillRect(p.x,p.y,p.r*1.6,p.r)});if(++t<85)requestAnimationFrame(f);else c.remove()})()}
window.mark=function(k){if(!S)return;const d=td();if(!S.dq||S.dq.d!=d)S.dq={d};if(k=="d"){S.days=S.days||[];if(!S.days.includes(d)){S.days.push(d);S.days=S.days.slice(-60)}}else{S.dq[k]=1;if(k=="f")S.fe=1;mark("d")}};
function stk(){const D=new Set(S.days||[]);let n=0,d=Date.now();if(!D.has(new Date(d).toISOString().slice(0,10)))d-=864e5;while(D.has(new Date(d).toISOString().slice(0,10))){n++;d-=864e5}return Math.max(n,pstreak())}
const dq=()=>S.dq&&S.dq.d==td()?S.dq:{};
function quests(){const g=S.goal||10,n=S.n||0,q=dq();return[
 {i:"✏️",t:T("Responder "+g+" perguntas","Répondre à "+g+" questions"),ok:n>=g,p:Math.min(n,g)+"/"+g,go:"Percurso"},
 {i:"🗺️",t:T("Concluir uma unidade ou lição","Terminer une unité ou une leçon"),ok:S.pc.ld==td()||!!q.l,p:"",go:"Percurso"},
 {i:"🎤",t:T("Praticar fala ou conversa","Pratiquer l’oral ou dialoguer"),ok:!!q.f,p:"",go:"Conversa"}]}
function badges(){const k=W.filter(known).length,st=stk(),x=S.pc.xp||0;return[
 ["🔥",T("3 dias seguidos","3 jours d’affilée"),st>=3],["🔥",T("7 dias seguidos","7 jours d’affilée"),st>=7],["🔥",T("30 dias seguidos","30 jours d’affilée"),st>=30],
 ["⭐","100 XP",x>=100],["🌟","500 XP",x>=500],["💫","1000 XP",x>=1000],
 ["📚",T("25 palavras","25 mots"),k>=25],["📖",T("100 palavras","100 mots"),k>=100],["🎓",T("500 palavras","500 mots"),k>=500],
 ["🎯",T("Teste de nível","Test de niveau"),!!S.placed],["🎤",T("Primeira fala","Premier oral"),!!S.fe],["🎁",T("Primeiro baú","Premier coffre"),!!S.chestN]]}
function check(){if(!S||!S.pc)return;const l=LVL(S.pc.xp);if(S.lvl==null)S.lvl=l;else if(l>S.lvl){S.lvl=l;confetti();toast("⭐ "+T("Nível "+l+"! Parabéns!","Niveau "+l+" ! Bravo !"))}
 const nb=badges().filter(b=>b[2]).length;if(S.bdn==null)S.bdn=nb;else if(nb>S.bdn){S.bdn=nb;confetti();toast("🏅 "+T("Nova conquista!","Nouveau badge !"))}
 const c=(S.cd||[]).length;if(S.cdn==null)S.cdn=c;else if(c>S.cdn){S.cdn=c;mark("l");confetti();toast("📘 "+T("Lição concluída!","Leçon terminée !"))}}
function msg(){const h=new Date().getHours(),st=stk(),g=S.goal||10,n=S.n||0,sd=h<12?T("Bom dia","Bonjour"):h<18?T("Boa tarde","Bon après-midi"):T("Boa noite","Bonsoir");
 if(n>=g)return T("Meta de hoje batida! Que tal uma conversa guiada para fechar o dia?","Objectif du jour atteint ! Et si on faisait une conversation guidée ?");
 if(n==0)return sd+"! "+(st>=3?T("Você está com "+st+" dias seguidos. Vamos manter?","Tu es à "+st+" jours d’affilée. On continue ?"):T("Vamos começar com 5 minutinhos?","On commence par 5 petites minutes ?"));
 return T("Faltam "+(g-n)+" respostas para a meta de hoje. Você consegue!","Il reste "+(g-n)+" réponses pour l’objectif. Tu peux le faire !")}
window.planCard=function(){const q=dq(),g=S.goal||10,n=S.n||0,R=window.LG&&LG.restricted(),nx=(CU.find(l=>!S.cd.includes(l.n))||CU[0]),
 st=R?[{i:"🃏",t:tx("Aquecer","Échauffement"),d:tx("Revise cartões","Révise les cartes"),go:"Cartões",ok:n>0},
 {i:"🖼️",t:tx("Imagens","Images"),d:tx("Veja e ouça as palavras","Vois et écoute les mots"),go:"Imagens",ok:n>=Math.ceil(g/2)},
 {i:"🗺️",t:tx("Praticar","Pratiquer"),d:n+"/"+g+" "+tx("perguntas","questions"),go:"Percurso",ok:n>=g},
 {i:"❓",t:"Quiz",d:tx("Teste o que aprendeu","Teste ce que tu as appris"),go:"Quiz",ok:!!q.d}]:[{i:"🃏",t:tx("Aquecer","Échauffement"),d:tx("Revise cartões","Révise les cartes"),go:"Cartões",ok:!!S.fe||n>0},
 {i:"📘",t:tx("Lição","Leçon")+" "+nx.n,d:nx.t,go:"Curso",ok:!!q.l},
 {i:"🗺️",t:tx("Praticar","Pratiquer"),d:n+"/"+g+" "+tx("perguntas","questions"),go:"Percurso",ok:n>=g},
 {i:"🎤",t:tx("Falar","Parler"),d:tx("Repita em voz alta","Répète à voix haute"),go:"Fala",ok:!!q.f}],
 i0=st.findIndex(x=>!x.ok),dn=st.filter(x=>x.ok).length;
 return`<div class="c plan"><div class="eb">${tx("Plano de hoje","Plan du jour")} · ${dn}/4</div><h4>${dn==4?tx("Dia completo! 🎉","Journée complète ! 🎉"):tx("Quatro passos, 15 minutos","Quatre étapes, 15 minutes")}</h4><div class="pl">${st.map((x,k)=>`<button class="ps ${x.ok?"dn":k==i0?"nx":""}" data-x="go:${x.go}"><i>${x.ok?"✓":x.i}</i><div><b>${esc(x.t)}</b><span>${esc(x.d)}</span></div></button>`).join("")}</div></div>`};
window.homeGame=function(){const x=S.pc.xp||0,l=LVL(x),a=XPL(l),b=XPL(l+1),p=Math.round(100*(x-a)/(b-a)),g=S.goal||10,gp=Math.min(100,Math.round(100*(S.n||0)/g)),st=stk(),
 days=Array.from({length:7},(_,i)=>{const d=new Date(Date.now()-(6-i)*864e5),k=d.toISOString().slice(0,10);return`<span class="dy${(S.days||[]).includes(k)?" on":""}${i==6?" td":""}"><i>${"DSTQQSS"[d.getDay()]}</i></span>`}).join(""),
 q=quests(),all=q.every(z=>z.ok),open=S.chest!==td()&&all;
 return`<div class="hud"><div class="hs1"><b>🔥 ${st}</b><span>${T("dias","jours")}</span></div><div class="hs2"><b>⭐ ${T("Nível","Niveau")} ${l}</b><div class="bar"><i style="width:${p}%"></i></div><span>${x} XP</span></div><div class="ring" style="--p:${gp}"><b>${S.n||0}/${g}</b></div></div>
<div class="c mas"><div class="lion">🦁</div><div class="bubl">${esc(msg())}<div class="dys">${days}</div></div></div>
<div class="c"><b>🎯 ${T("Missões de hoje","Missions du jour")}</b>${q.map(z=>`<div class="qs ${z.ok?"ok2":""}" ${z.ok?"":`data-j="go:${z.go}"`}><span>${z.ok?"✅":z.i}</span><span>${esc(z.t)}</span><span class="mu">${z.p}</span></div>`).join("")}
${open?`<div class="row"><button class="on big" data-j="chest">🎁 ${T("Abrir o baú (+50 XP)","Ouvrir le coffre (+50 XP)")}</button></div>`:S.chest===td()?`<div class="mu">🎁 ${T("Baú de hoje já aberto.","Coffre du jour déjà ouvert.")}</div>`:`<div class="mu">🎁 ${T("Complete as 3 missões para abrir o baú.","Termine les 3 missions pour ouvrir le coffre.")}</div>`}</div>`};
window.badgesHTML=function(){const B=badges();return`<div class="c"><b>🏅 ${T("Conquistas","Succès")} ${B.filter(x=>x[2]).length}/${B.length}</b><div class="bdg">${B.map(([i,t,ok])=>`<div class="bd ${ok?"":"lk"}"><span>${i}</span><small>${esc(t)}</small></div>`).join("")}</div><div class="row"><button data-j="snd">${snd()?"🔊 ":"🔇 "}${T("Sons de jogo","Sons du jeu")}: ${snd()?"on":"off"}</button></div></div>`};
const g0=window.grade;window.grade=function(w,ok){g0.apply(this,arguments);fx(ok);mark("d")};
const r0=window.render;window.render=function(){r0.apply(this,arguments);check()};

/* ---------- imagens + animações ---------- */
let SH=null,LT=null;const TM=[];const clr=()=>{while(TM.length)clearTimeout(TM.pop());};
window.imShow=function(bar,pool){clr();if(!SH||SH.lv!=S.lv||SH.L.length!=pool.length)SH={lv:S.lv,L:shuf(pool),i:0,play:SH?SH.play:false};
 const w=SH.L[SH.i%SH.L.length],txt=w.nl;
 V.innerHTML=bar+`<div class="c stage"><div class="emo">${IM.get(w.nl)}</div><div class="typ" id="typ"></div><div class="pr fade" id="shp" style="opacity:0">${esc(w.pron||"")}</div><div class="mu fade" id="shg" style="opacity:0;font-size:1.1rem">${esc(w.pt)}</div></div><div class="row" style="justify-content:center"><button data-sh="prev">‹</button><button class="on big" data-sh="play">${SH.play?"⏸":"▶"} ${SH.play?T("Pausar","Pause"):T("Auto","Auto")}</button><button data-sh="next">›</button></div><div class="mu ctr">${SH.i%SH.L.length+1}/${SH.L.length}</div>`;
 const el=$("#typ");let k=0;const step=()=>{if(!$("#typ"))return;k++;el.textContent=txt.slice(0,k);if(k<txt.length)TM.push(setTimeout(step,65));else{["#shp","#shg"].forEach((q,n)=>{TM.push(setTimeout(()=>{const e=$(q);if(e)e.style.opacity=1},250+n*350))});TM.push(setTimeout(()=>say(txt),150));if(SH.play)TM.push(setTimeout(()=>{SH.i++;render()},3600))}};TM.push(setTimeout(step,500))};
document.addEventListener("click",e=>{const b=e.target.closest("[data-sh]");if(!b||!SH)return;e.stopImmediatePropagation();const a=b.dataset.sh;if(a=="play")SH.play=!SH.play;else if(a=="next")SH.i++;else SH.i=Math.max(0,SH.i-1);render()},true);
let lastTab=null;
function decorate(){if(S.tab=="Imagens"||typeof IM=="undefined"||!IM.size)return;V.querySelectorAll(".nl").forEach(el=>{if(el.dataset.em)return;el.dataset.em=1;const n=el.firstChild&&el.firstChild.nodeType==3?el.firstChild.nodeValue.trim():"";const e=n&&IM.get(n);if(e){const s=document.createElement("span");s.className="emi";s.textContent=e;el.insertBefore(s,el.firstChild)}})}
const r1=window.render;window.render=function(){r1.apply(this,arguments);if(S.tab!="Imagens")clr();decorate();if(lastTab!==S.tab){lastTab=S.tab;V.classList.add("anim");setTimeout(()=>V.classList.remove("anim"),800)}};
document.addEventListener("click",e=>{const b=e.target.closest("[data-j]");if(!b)return;e.stopImmediatePropagation();e.preventDefault();const[k,a]=b.dataset.j.split(":");
 if(k=="snd"){S.snd=snd()?0:1;save();if(snd())fx(1)}else if(k=="chest"){if(S.chest!==td()){S.chest=td();S.chestN=(S.chestN||0)+1;S.pc.xp=(S.pc.xp||0)+50;save();confetti();toast("🎁 +50 XP")}}else if(k=="go"){S.tab=a}
 render()},true);
})();
