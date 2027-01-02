/* gram.js — "Gramática+" : 19 lições A1–C1 com regra, exemplos (com áudio) e 4 exercícios cada (data/gramatica.json). */
(function(){
"use strict";
var GD=null,GS=null,NLT=!(window.I18N&&I18N.tgt&&I18N.tgt!="nl");
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function sv(){S.gx=S.gx||{};return S.gx}
function load(cb){if(GD)return cb();fetch("data/gramatica.json").then(function(r){return r.json()}).then(function(d){GD=d;cb()}).catch(function(){GD=[];cb()})}
function stars(n){return"★★★★".slice(0,n)+"☆☆☆☆".slice(0,4-n)}
function List(){
  var lv=["A1","A2","B1","B2","C1"],done=Object.keys(sv()).length;
  var h='<div class="stu"><div class="eb">Aprender</div><h3>Gramática+</h3><p>Regra curta, exemplos com áudio e 4 exercícios por lição. '+done+'/'+GD.length+' lições feitas.</p><div class="bar"><i style="width:'+(done/Math.max(1,GD.length)*100)+'%"></i></div></div>';
  lv.forEach(function(l){var it=GD.map(function(g,i){return[g,i]}).filter(function(x){return x[0].lvl==l});if(!it.length)return;
    h+='<h3 class="sh">'+l+'</h3>'+it.map(function(x){var g=x[0],i=x[1],s=sv()[i];
      return'<button class="c opt" style="display:flex;gap:12px;align-items:center" data-gx="o:'+i+'"><span style="flex:1;min-width:0"><b>'+esc(g.t)+'</b></span><span style="color:var(--gd)">'+(s==null?"":stars(s))+'</span></button>'}).join("")});
  V.innerHTML=h}
function Lesson(){
  var g=GD[GS.i];
  var h='<div class="row"><button data-gx="b">←</button><span class="tag">'+g.lvl+'</span></div><div class="c"><h3 style="margin:0 0 6px">'+esc(g.t)+'</h3><p style="margin:0">'+esc(g.regra)+'</p></div>';
  h+=g.ex.map(function(e,k){return'<div class="c" style="display:flex;gap:10px;align-items:center"><button data-gx="s:'+k+'" aria-label="ouvir">🔊</button><div style="min-width:0"><div class="nl">'+esc(e.nl)+'</div><div class="mu">'+esc(e.pt)+'</div></div></div>'}).join("");
  h+='<button class="on big" style="width:100%;margin-top:8px" data-gx="p">Praticar (4 exercícios)</button>';
  V.innerHTML=h}
function Quiz(){
  var g=GD[GS.i],q=g.q[GS.q];
  if(!q){var n=GS.ok;sv()[GS.i]=Math.max(sv()[GS.i]||0,n);try{if(S.pc)S.pc.xp=(S.pc.xp||0)+n*3;if(typeof mark=="function")mark("d");save()}catch(e){}
    V.innerHTML='<div class="c ctr"><div class="big">'+n+'/'+g.q.length+'</div><p>'+(n==g.q.length?"Perfeito! 🎉":n>=2?"Bom trabalho!":"Releia a regra e tente de novo.")+'</p><button class="on big" data-gx="p">Repetir</button> <button class="big" data-gx="o:'+GS.i+'">Regra</button> <button class="big" data-gx="b">Lições</button></div>';return}
  var h='<div class="bar"><i style="width:'+(GS.q/g.q.length*100)+'%"></i></div><div class="c"><div class="mu">'+esc(g.t)+' · '+(GS.q+1)+'/'+g.q.length+'</div><div class="nl" style="margin:8px 0">'+esc(q.q)+'</div></div>';
  h+=GS.ord.map(function(k){var cls=GS.pick==null?"":(k==q.a?"ok":(k==GS.pick?"no":""));return'<button class="opt '+cls+'" data-gx="a:'+k+'"'+(GS.pick!=null?" disabled":"")+'>'+esc(q.o[k])+'</button>'}).join("");
  if(GS.pick!=null)h+='<div class="c '+(GS.pick==q.a?"ok":"warn")+'"><b>'+(GS.pick==q.a?"Certo!":"Quase…")+'</b> '+esc(q.w)+'</div><button class="on big" style="width:100%" data-gx="n">Continuar</button>';
  V.innerHTML=h}
function shuf(n){var a=[];for(var i=0;i<n;i++)a.push(i);for(i=n-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function GRX(){load(function(){if(!GS)List();else if(GS.mode=="l")Lesson();else Quiz()})}
document.addEventListener("click",function(e){var b=e.target.closest("[data-gx]");if(!b)return;e.stopImmediatePropagation();e.preventDefault();var x=b.dataset.gx.split(":"),k=x[0];
  if(k=="o"){GS={i:+x[1],mode:"l"}}
  else if(k=="b"){GS=null}
  else if(k=="s"){try{say(GD[GS.i].ex[+x[1]].nl)}catch(er){}return}
  else if(k=="p"){GS={i:GS.i,mode:"q",q:0,ok:0,pick:null,ord:shuf(GD[GS.i].q[0].o.length)}}
  else if(k=="a"){if(GS.pick!=null)return;GS.pick=+x[1];if(GS.pick==GD[GS.i].q[GS.q].a)GS.ok++}
  else if(k=="n"){GS.q++;GS.pick=null;var q=GD[GS.i].q[GS.q];GS.ord=q?shuf(q.o.length):[]}
  GRX();if(window.I18N&&I18N.walk)try{I18N.walk(V)}catch(er){}window.scrollTo(0,0)},true);
window.XT=Object.assign(window.XT||{},{"Gramática+":GRX});
try{ICO["Gramática+"]=ICO["Gramática"]||""}catch(e){}
if(NLT){SECS["Aprender"].push("Gramática+");TABS.push("Gramática+")}
})();
