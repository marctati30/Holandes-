/* aventura.js — "Aventuras" (histórias interativas em neerlandês flamengo, A1–C1) + cartão "Rota" (ordem de estudo). */
(function(){
"use strict";
var AD=null,AV=null,LVF="all",NLT=!(window.I18N&&I18N.tgt&&I18N.tgt!="nl");
function esc2(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function T(pt,fr){return I18N.lang=="fr"?fr:pt}
function sv(){S.av=S.av||{};return S.av}
function load(cb){if(AD)return cb();fetch("data/aventuras.json").then(function(r){return r.json()}).then(function(d){AD=d;cb()}).catch(function(){AD=[];cb()})}
function shuf(n){var a=[];for(var i=0;i<n;i++)a.push(i);for(i=n-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function done(a){return sv()[a.id]||0}
function next(){var li=Math.max(0,LV.indexOf(S.lv));return(AD||[]).filter(function(a){return!done(a)}).sort(function(x,y){return Math.abs(LV.indexOf(x.lvl)-li)-Math.abs(LV.indexOf(y.lvl)-li)})[0]}
function stars(n){var s="";for(var i=0;i<3;i++)s+=i<n?"★":"☆";return s}
function hearts(n){return"❤️".repeat(n)+"🤍".repeat(3-n)}
function List(){
  var rec=next(),fl=["all"].concat(LV);
  var h='<div class="stu"><div class="eb">'+T("Praticar","Pratiquer")+'</div><h3>'+T("Aventuras","Aventures")+'</h3><p>'+T("Histórias em que você decide o que dizer. Escolha a resposta certa para avançar; cada erro custa um coração.","Des histoires où tu décides quoi dire. Choisis la bonne réponse pour avancer ; chaque erreur coûte un cœur.")+'</p></div>';
  h+='<div class="row">'+fl.map(function(l){return'<button class="'+(LVF==l?"on":"")+'" data-av="f:'+l+'">'+(l=="all"?T("Todas","Toutes"):l)+'</button>'}).join("")+'</div>';
  h+=(AD||[]).filter(function(a){return LVF=="all"||a.lvl==LVF}).map(function(a){
    var d=done(a);
    return'<button class="c opt" style="display:flex;gap:12px;align-items:center" data-av="o:'+a.id+'"><span style="font-size:2rem">'+a.em+'</span><span style="flex:1;min-width:0"><b>'+esc2(a.t)+'</b> <span class="tag">'+a.lvl+'</span>'+(rec&&rec.id==a.id?'<span class="tag" style="color:var(--ac);border-color:var(--ac)">'+T("Recomendada","Recommandée")+'</span>':"")+'<br><small class="mu">'+esc2(a.sub)+' · '+a.scenes.length+' '+T("cenas","scènes")+'</small></span><span style="color:var(--gd);font-size:1.2rem">'+(d?stars(d):"")+'</span></button>'}).join("");
  V.innerHTML=h}
function open(id){var a=AD.find(function(x){return x.id==id});if(!a)return;AV={a:a,i:0,h:3,pick:null,ok:0,ord:a.scenes.map(function(s){return shuf(s.opts.length)}),pt:0,xp:0};say(a.scenes[0].nl)}
function Play(){
  var a=AV.a;
  if(AV.end){var win=AV.end=="win";
    V.innerHTML='<div class="stu ctr"><div class="disc" style="font-size:2.6rem">'+(win?"🏆":"💔")+'</div><h3>'+(win?T("Aventura concluída!","Aventure terminée !"):T("Sem corações…","Plus de cœurs…"))+'</h3><p>'+esc2(win?a.fim:T("Tente de novo: cada tentativa fixa melhor as frases.","Réessaie : chaque tentative fixe mieux les phrases."))+'</p>'+(win?'<div style="font-size:2rem;color:#f2b01e;margin-top:8px">'+stars(AV.h)+'</div><p>+'+AV.xp+' XP</p>':"")+'</div><div class="row"><button class="on big" data-av="o:'+a.id+'">'+T("Jogar de novo","Rejouer")+'</button><button data-av="back">'+T("Todas as aventuras","Toutes les aventures")+'</button></div>';return}
  var s=a.scenes[AV.i],ord=AV.ord[AV.i];
  var opts=ord.map(function(k,n){var o=s.opts[k],cls="";if(AV.pick!=null){if(o.ok&&AV.ok)cls="ok";else if(AV.pick==k)cls="no"}
    return'<button class="opt '+cls+'" data-av="p:'+k+'"'+(AV.ok?" disabled":"")+'>'+esc2(o.nl)+(AV.pt?'<br><small class="mu">'+esc2(o.pt)+'</small>':"")+'</button>'}).join("");
  var fb=AV.pick!=null?'<div class="c '+(AV.ok?"ok":"no")+'">'+esc2(s.opts[AV.pick].fb)+'</div>':"";
  V.innerHTML='<div class="row" style="justify-content:space-between"><b>'+a.em+' '+esc2(a.t)+'</b><span>'+hearts(AV.h)+'</span></div><div class="bar"><i style="width:'+(AV.i/a.scenes.length*100)+'%"></i></div>'+
  (window.Scene3D?'<div class="cn-3d av3"><div class="cn-3dw"><div id="f"></div></div></div>':"")+
  '<div class="c" style="display:flex;gap:12px;align-items:flex-start"><span class="lion" style="font-size:2rem">'+s.e+'</span><div style="flex:1;min-width:0"><div class="mu">'+esc2(s.who)+'</div><div class="nl" style="font-size:1.15rem">'+esc2(s.nl)+'</div>'+(AV.pt?'<div class="mu">'+esc2(s.pt)+'</div>':"")+'<div class="row"><button class="sm" data-av="say" aria-label="ouvir">🔊</button><button class="sm '+(AV.pt?"on":"")+'" data-av="pt">'+T("Tradução","Traduction")+'</button></div></div></div>'+
  '<div class="mu" style="margin:6px 2px">'+T("O que você responde?","Que réponds-tu ?")+'</div>'+opts+fb+
  (AV.ok?'<div class="row"><button class="on big" data-av="nx">'+(AV.i+1>=a.scenes.length?T("Terminar","Terminer"):T("Continuar","Continuer"))+'</button></div>':"")+
  '<div class="row"><button data-av="back">'+T("Sair","Quitter")+'</button></div>'}
var A3={raf:0,t:0,talk:0,sp:0};
function mount3(){
  var box=document.getElementById("f");if(!box||!window.Scene3D||!AV||AV.end)return;
  var a=AV.a,s=a.scenes[AV.i],txt=a.t+" "+a.sub+" "+s.who+" "+s.nl,h=0;for(var i=0;i<a.id.length;i++)h+=a.id.charCodeAt(i)*31;
  Scene3D.mount(box,{id:a.id+AV.i,theme:Scene3D.themeOf(txt),who:[s.who,"Ana"],h:h%360});
  var w=document.querySelector(".av3"),k=w.clientWidth/540;box.style.transform="scale("+k+")";w.style.height=(560*k)+"px";
  if(window.A3D&&A3D.ok()&&(function(){try{return localStorage.hnp_3d!=="0"}catch(e){return true}})()){w.classList.add("d3");w.style.height=(w.clientWidth*1.08)+"px";
    A3D.load().then(function(){if(w.isConnected){A3D.attach(w);A3D.env(Scene3D.themeOf(txt));A3D.say(s.nl,Math.max(1500,s.nl.length*75),0)}}).catch(function(){w.classList.remove("d3")})}
  A3.t=performance.now();A3.talk=A3.t+2600;A3.sp=0;A3.emo=s.e;A3.emw=s.who;
  if(!A3.raf)A3.raf=requestAnimationFrame(lp3)}
function lp3(){A3.raf=0;if(!document.getElementById("f")||S.tab!=="Aventuras"||!AV||AV.end)return;
  try{var n=performance.now(),t=(n-A3.t)/1000+1,sp=n<A3.talk,m=sp?Math.min(1,.25+.75*Math.abs(Math.sin(t*13))*(.55+.45*Math.abs(Math.sin(t*3.1+1)))):0;
    var s=AV.a.scenes[AV.i],show=(n-A3.t)<2400;
    Scene3D.tick({t:t,ph:sp?"talk":"pause",sp:A3.sp,m:m,who:[s.who,"Ana"],em:show?A3.emo:"",emw:show?A3.emw:"",ea:(n-A3.t)/1000,hn:0})}catch(e){}
  A3.raf=requestAnimationFrame(lp3)}
var ro=window.render;window.render=function(){var pk=AV&&AV.pick,prev=A3.lastPick;ro.apply(this,arguments);try{
  if(S.tab==="Aventuras"&&AV&&!AV.end){var key=AV.a.id+":"+AV.i;
    A3.key=key;mount3();
    if(AV.pick!=null){if(window.A3D&&A3D.on&&document.querySelector(".av3.d3")&&A3.said!==key+":"+AV.pick){A3.said=key+":"+AV.pick;var po=AV.a.scenes[AV.i].opts[AV.pick];A3D.say(po.nl,Math.max(1500,po.nl.length*75),1)}A3.sp=1;A3.talk=performance.now()+2600;A3.t=performance.now();A3.emo="";}
  }}catch(e){console.error("av3",e)}};
function AVT(){load(function(){if(AV)Play();else List()})}
document.addEventListener("click",function(e){var b=e.target.closest("[data-av]");if(!b)return;e.stopImmediatePropagation();e.preventDefault();var x=b.dataset.av.split(":"),k=x[0];
  if(k=="f"){LVF=x[1]}else if(k=="o"){open(x[1])}else if(k=="back"){AV=null}
  else if(k=="pt"){AV.pt=!AV.pt}else if(k=="say"){say(AV.a.scenes[AV.i].nl)}
  else if(k=="p"&&!AV.ok){var s=AV.a.scenes[AV.i],o=s.opts[+x[1]];AV.pick=+x[1];say(o.nl);
    if(o.ok){AV.ok=1;AV.xp+=3;if(window.grade&&0)0}else{AV.h--;if(AV.h<=0){AV.end="lose";window.mark&&mark("d")}}}
  else if(k=="nx"){AV.i++;AV.pick=null;AV.ok=0;if(AV.i>=AV.a.scenes.length){AV.end="win";AV.xp+=10+5*AV.h;S.pc.xp+=AV.xp;var m=sv();m[AV.a.id]=Math.max(m[AV.a.id]||0,AV.h);window.mark&&mark("d")}else say(AV.a.scenes[AV.i].nl)}
  else if(k=="rota"){var p=x[1];if(p=="adv"){AV=null;S.tab="Aventuras"}else{S.lv=p;S.tab="Cartões";card=null;flip=0}}
  render()},true);
/* Rota: ordem de estudo por nível */
function rota(){
  if(typeof W=="undefined"||!W.length||!AD)return"";
  var steps=[];
  if(!S.placed)steps.push({k:"Nível",t:T("Descubra o seu nível","Découvre ton niveau"),sub:T("Teste de 3 minutos","Test de 3 minutes"),d:0,go:"x:go:Nível"});
  LV.forEach(function(l){
    var a=W.filter(function(w){return w.lvl==l}),k=a.filter(known).length,p=a.length?k/a.length:0;
    steps.push({k:l,t:T("Palavras ","Mots ")+l,sub:k+"/"+a.length+" ("+Math.round(p*100)+"%) · "+T("meta 65%","objectif 65 %"),d:p>=.65||!a.length,go:"l:"+l});
    var ad=NLT?AD.filter(function(x){return x.lvl==l}):[];
    if(ad.length)steps.push({k:l+"a",t:T("Aventura ","Aventure ")+l,sub:ad.filter(done).length+"/"+ad.length,d:ad.every(done),go:"adv"})});
  var nx=steps.findIndex(function(s){return!s.d});
  var rows=steps.map(function(s,i){var c=s.d?"dn":i==nx?"nx":"";return'<button class="ps '+c+'" '+(i==nx?(s.k=="Nível"?'data-x="go:Nível"':'data-av="rota:'+(s.go=="adv"?"adv":s.go.slice(2))+'"'):"disabled")+'><i>'+(s.d?"✓":i+1)+'</i><span style="flex:1"><b>'+esc2(s.t)+'</b><span>'+esc2(s.sub)+'</span></span></button>'});
  var all=rows,vis=all.slice(Math.max(0,nx-1),Math.max(0,nx-1)+5).join(""),dn=steps.filter(function(x){return x.d}).length;
  return'<div class="c plan" id="rota"><div class="eb">'+T("Sua rota","Ton parcours")+'</div><h4>'+T("Um passo de cada vez","Une étape à la fois")+'</h4><div class="mu">'+T("Siga a ordem: palavras do nível, depois uma aventura para usá-las.","Suis l’ordre : les mots du niveau, puis une aventure pour les utiliser.")+'</div><div class="pl">'+vis+'</div><div class="mu" style="margin-top:8px">'+dn+'/'+steps.length+' '+T("etapas concluídas","étapes terminées")+'</div></div>'}
var or=window.render;
window.render=function(){or.apply(this,arguments);try{if(S.tab=="Início"&&!document.getElementById("rota")){if(!AD){load(function(){if(S.tab=="Início")render()});return}
  var h=rota();if(h){var f=document.getElementById("fluo");if(f)f.insertAdjacentHTML("afterend",h);else V.insertAdjacentHTML("beforeend",h);if(window.I18N&&I18N.walk)I18N.walk(document.getElementById("rota"))}}}catch(e){console.error("rota",e.message)}};
/* separador */
window.XT=Object.assign(window.XT||{},{"Aventuras":AVT});
ICO["Aventuras"]='<span class="ico" style="--h:30"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5 3 6V3h3l11.5 11.5"/><path d="M13 19l6-6M16 16l4 4M19 21l2-2"/></svg></span>';
if(NLT){SECS["Praticar"].splice(2,0,"Aventuras");TABS.push("Aventuras")}
})();
