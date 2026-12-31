/* lang.js — escolha de duas línguas: "Eu falo" (nativa, I18N.lang) e "Quero aprender" (alvo, I18N.tgt).
   Línguas: pt, fr, en, es, it, de, nl (neerlandês da Flandres). Com alvo ≠ nl o app usa o vocabulário (3169 palavras)
   na língua escolhida; o curso completo (lições, áudio, gramática) existe só para o neerlandês. */
(function(){
"use strict";
var NAME={pt:["🇧🇷","Português (Brasil)"],fr:["🇫🇷","Français"],en:["🇬🇧","English"],es:["🇪🇸","Español"],it:["🇮🇹","Italiano"],de:["🇩🇪","Deutsch"],nl:["🇧🇪","Nederlands (Vlaams)"]};
var WANT={pt:"Quero aprender",fr:"Je veux apprendre",en:"I want to learn",es:"Quiero aprender",it:"Voglio imparare",de:"Ich möchte lernen",nl:"Ik wil leren"};
var FULL={pt:"curso completo",fr:"cours complet",en:"full course",es:"curso completo",it:"corso completo",de:"voller Kurs",nl:"volledige cursus"};
var VOC={pt:"vocabulário e prática",fr:"vocabulaire et pratique",en:"vocabulary and practice",es:"vocabulario y práctica",it:"vocabolario e pratica",de:"Vokabeln und Übungen",nl:"woordenschat en oefenen"};
var ORDER=["nl","pt","fr","en","es","it","de"],DIS=["Curso","Professor","Áudio","Leitura","Nível","Lacunas","Fala","Conversa","Vozes","Diálogos","Gramática","Pronúncia","Guia","Essenciais","Belga","Vídeos","Vídeo interativo","Aventuras"];
var TRD=null,FRM={},nat=I18N.lang,tgt=I18N.tgt,pick=null;
function same(){return nat&&(nat==="pt"||nat==="fr")&&tgt==="nl"}
function btn(a,lg,sub){return'<button data-'+a+'="'+lg+'" class="lgbtn"><span class="fl">'+NAME[lg][0]+'</span><span><b>'+NAME[lg][1]+'</b>'+(sub?'<small>'+sub+'</small>':'')+'</span></button>'}
function gate(step,n){
  var bx=document.querySelector("#lg .bx");if(!bx)return;
  if(step===1){bx.innerHTML='<div style="font-size:2.6rem">🌍</div><h2>Holandês na Prática</h2><p>Qual é a sua língua? · Your language? · Votre langue ?</p><div class="lgl">'+ORDER.map(function(l){return btn("nat",l)}).join("")+'</div>'+(nat?'<button id="lgx" class="lgx">✕</button>':'')}
  else{bx.innerHTML='<div style="font-size:2.6rem">'+NAME[n][0]+'</div><h2>'+WANT[n]+'…</h2><p>'+NAME[n][1]+'</p><div class="lgl">'+ORDER.filter(function(l){return l!==n}).map(function(l){return btn("tgt",l,l==="nl"?FULL[n]:VOC[n])}).join("")+'</div><button class="lgx2" data-lgback="1">←</button>'}
}
var chosen=null;
document.addEventListener("click",function(e){
  var b=e.target.closest("[data-nat],[data-tgt],[data-lgback],[data-langopen]");if(!b)return;
  if(b.dataset.nat){e.stopImmediatePropagation();chosen=b.dataset.nat;gate(2,chosen);return}
  if(b.dataset.tgt){e.stopImmediatePropagation();I18N.set(chosen||nat||"pt",b.dataset.tgt);return}
  if(b.dataset.lgback){e.stopImmediatePropagation();gate(1);return}
  if(b.dataset.langopen){gate(1)}
},true);
gate(1);
function need(l){return l==="en"||l==="es"||l==="it"||l==="de"}
window.LG={
  name:NAME,
  flags:function(){return NAME[nat][0]+(tgt!=="nl"?"→"+NAME[tgt][0]:"")},
  load:function(){
    if(!nat||same())return Promise.resolve();
    var p=[];
    if(need(nat)||need(tgt))p.push(fetch("data/tr.json").then(function(r){return r.json()}).then(function(j){TRD=j}));
    if(nat==="fr"||tgt==="fr")p.push(fetch("data/fr.json").then(function(r){return r.json()}).then(function(j){FRM=j.m||{}}));
    return Promise.all(p).catch(function(){});
  },
  apply:function(){
    if(!nat||same())return;
    var off={en:0,es:2,it:4,de:6};
    pick=function(lg,w,i,f){
      switch(lg){
        case"nl":return f?w.ex:w.nl;
        case"pt":return I18N.cv(f?w.expt:w.pt);
        case"fr":return f?(FRM[w.expt]||w.expt):(FRM[w.pt]||w.pt);
        default:var r=TRD&&TRD[String(i+1)];return r?r[off[lg]+f]:""
      }
    };
    var old=(typeof IM!=="undefined")?IM:null,ni=new Map();
    W.forEach(function(w,i){
      var o={nl:w.nl,pt:w.pt,ex:w.ex,expt:w.expt,pron:w.pron,info:w.info,ctx:w.ctx};w._o=o;
      var t0=pick(tgt,o,i,0),t1=pick(tgt,o,i,1),n0=pick(nat,o,i,0),n1=pick(nat,o,i,1);
      w.nl=t0||o.nl;w.ex=t1||"";w.pt=n0||o.pt;w.expt=n1||"";
      if(tgt!=="nl"){w.pron="";w.info="";w.ctx=""}
      if(old&&old.get(o.nl))ni.set(w.nl,old.get(o.nl));
    });
    if(old&&typeof IM!=="undefined")IM=ni;
    if(tgt!=="nl"){
      Object.keys(SECS).forEach(function(k){SECS[k]=SECS[k].filter(function(t){return DIS.indexOf(t)<0})});
      TABS.splice(0,TABS.length,...TABS.filter(function(t){return DIS.indexOf(t)<0}));
    }
  },
  restricted:function(){return tgt!=="nl"}
};
})();
