/* polish.js — interface mais intuitiva: barra de voz só onde faz falta, Percurso e Curso como listas claras com "próximo passo". */
(function(){
"use strict";
function T(pt,fr){return I18N.lang=="fr"?fr:pt}
function e2(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var AUD={"Áudio":1,"Professor":1,"Modo áudio":1,"Ditado":1,"Fala":1,"Conversa":1,"Vozes":1,"Vídeo interativo":1};
var or=window.render;
window.render=function(){
  or.apply(this,arguments);
  try{
    var vb=document.getElementById("vb");
    if(vb&&S.tab!="Início"&&S.tab!="Painel"&&S.tab!="Nível"){var inLesson=S.tab=="Curso"&&typeof cs!="undefined"&&cs;vb.style.display=(AUD[S.tab]||inLesson||S.vbo)?"":"none"}
    var b=document.getElementById("vbt");if(!b){var top=document.querySelector(".top");if(top){b=document.createElement("button");b.id="vbt";b.className="lg";b.setAttribute("aria-label","Voz e velocidade");b.innerHTML="🎚️";b.onclick=function(){S.vbo=!S.vbo;render()};top.insertBefore(b,top.querySelector(".lg"))}}
    if(S.tab=="Percurso"&&!(typeof lp!="undefined"&&lp))perc();
    if(S.tab=="Curso"&&!(typeof cs!="undefined"&&cs))curso();
  }catch(e){console.error("polish",e.message)}
};
function perc(){
  if(typeof PN=="undefined"||!PN.length)return;
  var list=PN.map(function(n,i){return{n:n,i:i}}).filter(function(o){return o.n.l==S.lv});
  var nx=list.find(function(o){return punl(o.i)&&pcr(o.n.id)<1})||list[list.length-1];
  var done=list.filter(function(o){return pcr(o.n.id)>=1}).length;
  var kids=[].slice.call(V.children),lvb=kids[0],info=kids[1],path=kids[2];
  if(!info||!path||document.getElementById("pc2"))return;
  var h='<div id="pc2"><div class="go2 sm2"><div class="eb">'+T("Próxima unidade","Prochaine unité")+'</div><h3>'+(nx?e2(nx.n.t):"")+'</h3><div class="sub">'+done+'/'+list.length+' '+T("unidades concluídas","unités terminées")+' · 🔥 '+pstreak()+' · ⭐ '+S.pc.xp+' XP</div>'+
    (nx?'<div class="row"><button class="cta2" data-lp="'+nx.i+'">'+T("Começar","Commencer")+' →</button></div>':"")+'</div><div class="ulist">'+
    list.map(function(o){var c=pcr(o.n.id),op=punl(o.i),cur=nx&&nx.i==o.i;var st=Math.min(3,c);
      return'<button class="unit '+(c?"dn":cur?"nx":op?"":"lk")+'" '+(op?'data-lp="'+o.i+'"':"disabled")+'><i>'+(c?"✓":op?(list.indexOf(o)+1):"🔒")+'</i><span><b>'+e2(o.n.t)+'</b><small>'+o.n.ws.length+' '+T("palavras","mots")+' · '+"★".repeat(st)+"☆".repeat(3-st)+'</small></span></button>'}).join("")+'</div></div>';
  info.remove();path.remove();V.insertAdjacentHTML("beforeend",h);if(I18N.walk)I18N.walk(document.getElementById("pc2"));
}
function curso(){
  var cards=[].slice.call(V.children);
  var rows=cards.filter(function(c){return c.querySelector&&c.querySelector("button[data-c]")&&/Lição \d+ —/.test(c.innerText)});
  if(rows.length<3||document.getElementById("cl2"))return;
  var nxn=(CU.find(function(l){return!S.cd.includes(l.n)})||{}).n;
  var h='<div class="c" id="cl2"><b>'+T("Todas as lições","Toutes les leçons")+'</b><div class="ulist" style="margin-top:8px">'+CU.map(function(l){var d=S.cd.includes(l.n);return'<button class="unit '+(d?"dn":l.n==nxn?"nx":"")+'" data-c="'+l.n+'"><i>'+(d?"✓":l.n)+'</i><span><b>'+e2(l.t)+'</b>'+(l.tipo=="revisao"?'<small>'+T("revisão","révision")+'</small>':"")+'</span></button>'}).join("")+'</div></div>';
  rows.forEach(function(r){if(!/Lição 0 —/.test(r.innerText))r.remove()});
  V.insertAdjacentHTML("beforeend",h);if(I18N.walk)I18N.walk(document.getElementById("cl2"));
}
var css=document.createElement("style");css.textContent=`
#vbt{margin-left:0;font-size:1.05rem}
.sm2{padding:18px}.sm2 h3{margin-bottom:8px}.sm2 .sub{margin:4px 0 14px}
#pc2{display:flex;flex-direction:column;gap:14px}
.ulist{display:flex;flex-direction:column;gap:8px}
.unit{display:flex;align-items:center;gap:14px;width:100%;text-align:left;padding:12px 14px;border-radius:18px;background:var(--card);border:1px solid var(--bd);box-shadow:var(--sh);white-space:normal}
.unit i{flex:none;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:700;background:var(--bg);border:2px solid var(--bd);color:var(--mu)}
.unit span{flex:1;min-width:0}.unit b{display:block;font-size:.98rem;letter-spacing:-.01em}.unit small{display:block;color:var(--mu);font-size:.78rem;margin-top:2px}
.unit.dn i{background:linear-gradient(135deg,#16a34a,#34d399);border-color:transparent;color:#fff}
.unit.nx{border-color:var(--ac);box-shadow:0 0 0 3px color-mix(in srgb,var(--ac) 18%,transparent)}.unit.nx i{border-color:var(--ac);color:var(--ac)}
.unit.lk{opacity:.55}.unit:disabled{cursor:default}
nav{mask-image:linear-gradient(90deg,#000 88%,transparent);-webkit-mask-image:linear-gradient(90deg,#000 88%,transparent)}
button{min-height:38px}button.sm{min-height:0}
`;document.head.appendChild(css);
})();
