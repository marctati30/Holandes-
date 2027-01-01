/* learn.js — Percurso: ANTES dos exercícios de cada unidade há uma fase de apresentação (estilo Assimil: ouvir, ler, repetir;
   depois o Duolingo: exercícios só com as palavras já vistas). S.pc.seen[id]=1 depois de apresentada. */
(function(){
"use strict";
function T(pt,fr){return I18N.lang=="fr"?fr:pt}
function e2(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var ol=window.lpstart;
window.lpstart=function(i){ol(i);try{S.pc.seen=S.pc.seen||{};if(!S.pc.seen[lp.n.id]){lp.learn=0;lp.rep={}}}catch(e){}};
function card(){
  var n=lp.n,ws=n.ws,i=lp.learn,N=ws.length;
  var hd='<div class="row"><b>'+T("Aprender as palavras","Apprendre les mots")+'</b><div class="bar" style="flex:1"><i style="width:'+Math.round(i/(N+1)*100)+'%"></i></div><button data-lrn="x">✕</button></div>';
  if(i>=N){
    return hd+'<div class="c"><b>'+T("Revisão das ","Révision des ")+N+T(" palavras"," mots")+'</b><div class="mu">'+T("Ouça a lista uma vez, sem pressa. Depois vêm os exercícios, só com estas palavras.","Écoute la liste une fois, sans te presser. Ensuite viennent les exercices, uniquement avec ces mots.")+'</div>'+
    ws.map(function(w){return'<div class="rl"><div style="flex:1;min-width:0"><span class="nl" style="font-size:1.05rem">'+e2(w.nl)+'</span> <button class="sm" data-s="'+e2(w.nl)+'">🔊</button><div class="mu">'+e2(w.pt)+'</div></div></div>'}).join("")+
    '<div class="row"><button data-lrn="all"><span>🔊</span> '+T("Ouvir tudo","Tout écouter")+'</button></div></div><div class="row"><button data-lrn="prev">←</button><button class="on big" data-lrn="go">'+T("Começar os exercícios","Commencer les exercices")+' →</button></div>'}
  var w=ws[i],em=(typeof IM!="undefined"&&IM[w.nl])||"";
  var step=lp.rep[i]?2:1;
  return hd+'<div class="c stage" style="min-height:260px">'+(em?'<div class="emo">'+em+'</div>':"")+
    '<div class="nl" style="font-size:1.7rem">'+e2(w.nl)+' <button class="sm" data-s="'+e2(w.nl)+'">🔊</button></div><div class="pr">'+e2(w.pron)+'</div><div style="font-size:1.15rem;font-weight:600">'+e2(w.pt)+'</div>'+
    (w.info?'<div class="mu">'+e2(w.info)+'</div>':"")+
    '<div style="margin-top:6px"><span class="nl" style="font-size:1rem">'+e2(w.ex)+'</span> <button class="sm" data-s="'+e2(w.ex)+'">🔊</button><div class="mu">'+e2(w.expt)+'</div></div></div>'+
    '<div class="mu" style="text-align:center;margin:4px 0">'+(step==1?T("1. Ouça e leia. 2. Repita em voz alta.","1. Écoute et lis. 2. Répète à voix haute."):T("Boa! Agora siga para a próxima.","Bien ! Passe à la suivante."))+'</div>'+
    '<div class="row"><button data-lrn="prev"'+(i?"":" disabled")+'>←</button>'+(step==1?'<button class="on big" data-lrn="rep"><span>🗣️</span> '+T("Já repeti","J’ai répété")+'</button>':'<button class="on big" data-lrn="next">'+T("Próxima","Suivante")+' →</button>')+'<button data-lrn="skip">'+T("Já sei","Je sais déjà")+'</button></div>'+
    '<div class="mu" style="text-align:center">'+(i+1)+' / '+N+'</div>'}
var or=window.render;
window.render=function(){
  or.apply(this,arguments);
  try{if(S.tab=="Percurso"&&typeof lp!="undefined"&&lp&&!lp.fim&&lp.learn!=null&&lp.learn<=lp.n.ws.length){V.innerHTML=card();if(I18N.walk)I18N.walk(V);
    if(lp.learn<lp.n.ws.length&&lp.said!==lp.learn){lp.said=lp.learn;var tw=lp.n.ws[lp.learn].nl;setTimeout(function(){say(tw)},250)}}}catch(e){console.error("learn",e.message)}};
document.addEventListener("click",function(e){var b=e.target.closest("[data-lrn]");if(!b||typeof lp=="undefined"||!lp)return;e.stopImmediatePropagation();e.preventDefault();
  var k=b.dataset.lrn,N=lp.n.ws.length;
  if(k=="x"){lp=null}else if(k=="rep"){lp.rep[lp.learn]=1;window.mark&&0}else if(k=="next"){lp.learn++}else if(k=="skip"){lp.rep[lp.learn]=1;lp.learn++}else if(k=="prev"){lp.learn=Math.max(0,lp.learn-1)}
  else if(k=="all"){lp.n.ws.forEach(function(w,i){setTimeout(function(){say(w.nl)},i*1800)})}
  else if(k=="go"){S.pc.seen[lp.n.id]=1;lp.learn=null;save()}
  render()},true);
})();
