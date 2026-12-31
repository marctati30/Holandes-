/* home.js — Início simplificado: "Continue de onde parou", progresso em 3 números, Plano/Rota e o resto recolhido. */
(function(){
"use strict";
function T(pt,fr){return I18N.lang=="fr"?fr:pt}
function e2(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var NOTRK={"Início":1,"Painel":1};
var or0=window.render;
window.render=function(){
  try{if(!NOTRK[S.tab]){S.resume={tab:S.tab,t:Date.now()}}}catch(e){}
  or0.apply(this,arguments);
  try{if(S.tab=="Início")build()}catch(err){console.error("home",err.message)}
};
function level(){var est="A0",ok=1;LV.forEach(function(l){var a=W.filter(function(w){return w.lvl==l});var p=a.length?a.filter(known).length/a.length:0;if(ok&&p>=.65)est=l;else ok=0});return est}
function find(re){return[].slice.call(V.children).find(function(n){return re.test(n.innerText||"")})}
function det(title,sub,nodes,open){var d=document.createElement("details");d.className="fold";if(open)d.open=true;d.innerHTML='<summary><span><b>'+title+'</b><small>'+sub+'</small></span></summary><div class="fb"></div>';var b=d.querySelector(".fb");nodes.forEach(function(n){if(n)b.appendChild(n)});return d}
function build(){
  if(typeof W=="undefined"||!W.length||document.getElementById("home2"))return;
  var R=window.LG&&LG.restricted&&LG.restricted();
  var ch=[].slice.call(V.children);
  var hero=V.querySelector(".hero"),hud=V.querySelector(".hud"),plan=ch.find(function(n){return n.classList.contains("plan")&&n.id!="rota"}),rota=document.getElementById("rota"),fluo=document.getElementById("fluo"),mas=V.querySelector(".mas"),
    mis=mas&&mas.nextElementSibling&&/Miss/.test(mas.nextElementSibling.innerText)?mas.nextElementSibling:null,
    old=find(/^\s*Continuar a aprender/),voice=find(/Voz natural/),cta=V.querySelector(".cta"),rem=find(/Lembrete di/),wd=find(/^\s*Palavra do dia/);
  var tiles=ch.filter(function(n){return n.classList.contains("sh")||n.classList.contains("tiles")});
  var nx=CU.find(function(l){return!S.cd.includes(l.n)}),done=S.cd.length,tot=CU.length||1,pc=Math.round(done*100/tot),started=done>0||S.placed||(S.pc&&S.pc.xp>0);
  var wk=W.filter(known).length,lv=level();
  var rs=S.resume&&S.resume.tab&&S.resume.tab!="Curso"?S.resume.tab:"";
  var h='<div id="home2" class="h2"><div class="hh"><div><div class="eb">'+(started?T("Bem-vindo de volta","Bon retour"):T("Vamos começar","On commence"))+'</div><h2>'+(R?e2(LG.name[I18N.tgt][1]):T("Neerlandês da Bélgica","Néerlandais de Belgique"))+'</h2></div><div class="chips">'+
  '<span class="chip"><i>🔥</i>'+(window.pstreak?pstreak():0)+'</span><span class="chip"><i>⚡</i>'+((S.pc&&S.pc.xp)||0)+' XP</span></div></div>';
  if(!R&&nx){h+='<div class="go2"><div class="eb">'+(started?T("Continue de onde parou","Reprends où tu t’es arrêté"):T("Comece aqui","Commence ici"))+'</div><h3>'+T("Lição ","Leçon ")+nx.n+' · '+e2(nx.t)+'</h3>'+
  '<div class="pb"><i style="width:'+Math.max(3,pc)+'%"></i></div><div class="sub">'+done+'/'+tot+' '+T("lições","leçons")+' · '+pc+'%</div>'+
  '<div class="row"><button class="cta2" data-go="'+nx.n+'">'+(started?T("Continuar","Continuer"):T("Começar o curso","Commencer le cours"))+' →</button>'+(rs?'<button class="ghost" data-t="'+e2(rs)+'">'+T("Retomar: ","Reprendre : ")+e2(rs)+'</button>':"")+'</div></div>'}
  h+='<div class="st3"><div><b>'+done+'<small>/'+tot+'</small></b><span>'+T("Lições","Leçons")+'</span></div><div><b>'+wk+'</b><span>'+T("Palavras dominadas","Mots maîtrisés")+'</span></div><div><b>'+lv+'</b><span>'+T("Nível estimado","Niveau estimé")+'</span></div></div></div>';
  V.insertAdjacentHTML("afterbegin",h);
  var H=document.getElementById("home2");
  
  [plan,rota,wd].forEach(function(n){if(n)H.appendChild(n)});
  var A2=[hud,mas,mis];
  H.appendChild(det(T("Progresso e conquistas","Progrès et succès"),T("Mapa de fluência, missões, conquistas","Carte de fluidité, missions, succès"),[fluo].concat(A2)));
  H.appendChild(det(T("Todas as funções","Toutes les fonctions"),T("Aprender, praticar e consultar","Apprendre, pratiquer et consulter"),tiles));
  H.appendChild(det(T("Voz e lembretes","Voix et rappels"),T("Voz natural e lembrete diário","Voix naturelle et rappel quotidien"),[voice,rem]));
  [hero,old,cta].forEach(function(n){if(n&&n.parentNode)n.remove()});
  if(window.I18N&&I18N.walk)I18N.walk(H);
}
var css=document.createElement("style");css.textContent=`
.h2{display:flex;flex-direction:column;gap:14px}
.h2>.c{margin:0}
.hh{display:flex;justify-content:space-between;align-items:flex-end;gap:10px;padding:4px 2px 0}
.hh .eb{font-size:.72rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--mu)}
.hh h2{margin:2px 0 0;font-size:1.55rem;line-height:1.15;letter-spacing:-.025em;font-weight:750}
.chips{display:flex;gap:6px}.chip{white-space:nowrap;display:inline-flex;align-items:center;gap:4px;padding:6px 10px;border-radius:999px;background:var(--card);border:1px solid var(--bd);font-weight:650;font-size:.85rem;font-variant-numeric:tabular-nums}.chip i{font-style:normal}
.go2{position:relative;overflow:hidden;border-radius:24px;padding:20px;color:#fff;background:radial-gradient(120% 120% at 100% 0,rgba(242,176,30,.35),transparent 55%),linear-gradient(145deg,#0b1b44,#1f3fbf);box-shadow:0 18px 40px -16px rgba(31,63,191,.55)}
.go2 .eb{font-size:.7rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#f6c75a}
.go2 h3{margin:6px 0 14px;font-size:1.3rem;line-height:1.25;letter-spacing:-.02em;font-weight:700;text-wrap:balance}
.go2 .pb{height:6px;border-radius:99px;background:rgba(255,255,255,.2);overflow:hidden}.go2 .pb i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#f6c75a,#fff)}
.go2 .sub{font-size:.82rem;opacity:.85;margin:8px 0 14px;font-variant-numeric:tabular-nums}
.go2 .row{margin:0;gap:10px}
.cta2{background:#fff;color:#0b1b44;border:0;border-radius:14px;padding:13px 20px;font-weight:700;font-size:1rem;box-shadow:0 6px 16px rgba(0,0,0,.25)}
.ghost{background:rgba(255,255,255,.14);color:#fff;border:1px solid rgba(255,255,255,.28);border-radius:14px;padding:13px 16px;font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis}
.st3{display:grid;grid-template-columns:repeat(3,1fr);background:var(--card);border:1px solid var(--bd);border-radius:20px;box-shadow:var(--sh)}
.st3>div{padding:14px 6px;text-align:center;min-width:0}.st3>div+div{border-left:1px solid var(--bd)}
.st3 b{display:block;font-size:1.45rem;letter-spacing:-.02em;color:var(--ac2);font-variant-numeric:tabular-nums}.st3 b small{font-size:.8rem;color:var(--mu);font-weight:600}
.st3 span{font-size:.72rem;color:var(--mu);font-weight:600}
.nudge{border-radius:18px;padding:14px 16px;background:color-mix(in srgb,var(--gd) 18%,var(--card));border:1px solid color-mix(in srgb,var(--gd) 45%,var(--bd))}
.nudge .c{all:unset}
details.fold{margin:0;padding:0;border-radius:18px;overflow:hidden;background:var(--card);border:1px solid var(--bd);box-shadow:var(--sh)}
details.fold>summary{list-style:none;display:flex;align-items:center;justify-content:space-between;padding:14px 16px;cursor:pointer;font-weight:600}
details.fold>summary::-webkit-details-marker{display:none}
details.fold>summary::after{content:"";width:8px;height:8px;border-right:2px solid var(--mu);border-bottom:2px solid var(--mu);transform:rotate(45deg);transition:transform .2s;margin-right:4px}
details.fold[open]>summary::after{transform:rotate(-135deg)}
details.fold summary b{display:block;font-size:.98rem}details.fold summary small{display:block;font-weight:500;color:var(--mu);font-size:.78rem;margin-top:1px}
details.fold>.fb{padding:2px 12px 14px;display:flex;flex-direction:column;gap:12px}
details.fold>.fb>.c,details.fold>.fb>.hud{margin:0;box-shadow:none;border:1px solid var(--bd)}
details.fold .tiles{gap:8px}details.fold .tile{padding:12px 6px;font-size:.8rem;box-shadow:none;border:1px solid var(--bd);border-radius:16px}details.fold .tile i{width:42px;height:42px;line-height:42px;font-size:1.4rem}
details.fold h3.sh{margin:6px 2px 0;font-size:.7rem}
.plan{box-shadow:var(--sh)}
`;document.head.appendChild(css);
})();
