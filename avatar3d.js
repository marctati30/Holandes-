/* avatar3d.js — avatar humano 3D (TalkingHead, MIT + three.js) para o Vídeo interativo. Carrega só quando o modo 3D é ligado. */
(function(){
var H=null,root=null,loading=null,sil=null,cur=-1,orig=new Map();
var LOOKS=[{skin:[1,1,1],hair:[1,1,1],cloth:[1,1,1]},{skin:[.72,.56,.47],hair:[.35,.3,.3],cloth:[.55,.9,.6]},{skin:[1.02,.92,.88],hair:[1.7,1.35,.8],cloth:[.95,.6,.6]}];
function look(k){if(!H||k===cur)return;cur=k;var L=LOOKS[k%LOOKS.length];
  H.armature.traverse(function(o){if(!o.isMesh||!o.material)return;var n=(o.name||"").toLowerCase(),m=o.material,c=m.color;if(!c)return;
    if(!orig.has(m))orig.set(m,c.clone());var b=orig.get(m),t=/ponytail|hair/.test(n)?L.hair:/suit|cloth/.test(n)?L.cloth:/^human$|base|body|head/.test(n)?L.skin:null;if(t)c.setRGB(b.r*t[0],b.g*t[1],b.b*t[2])})}
function ok(){try{var c=document.createElement("canvas");return!!(c.getContext("webgl2")||c.getContext("webgl"))}catch(e){return false}}
function load(){
  if(loading)return loading;
  root=document.createElement("div");root.id="a3root";root.style.cssText="position:absolute;inset:0";
  loading=import("./3d/th/talkinghead.mjs").then(function(m){
    H=new m.TalkingHead(root,{lipsyncModules:["de","en"],cameraView:"upper",modelFPS:30,cameraRotateEnable:false,cameraPanEnable:false,cameraZoomEnable:false});
    return H.showAvatar({url:"./3d/avatars/mpfb.glb",body:"F",avatarMood:"happy",lipsyncLang:"de"})}).then(function(){return H}).catch(function(e){console.error("A3D",e);H=null;loading=null;throw e});
  return loading}
function attach(box){if(!root)return;if(root.parentNode!==box)box.appendChild(root);try{H&&H.onResize&&H.onResize()}catch(e){}}
function say(text,ms,sp){
  if(!H)return;if(sp!=null)look(sp);try{
    var ac=H.audioCtx,w=String(text).replace(/[.,!?;:]/g,"").split(/\s+/).filter(Boolean),tot=w.reduce(function(a,x){return a+x.length+1},0),t=0,wt=[],wd=[];
    ms=Math.max(800,ms||tot*70);w.forEach(function(x){var d=ms*(x.length+1)/tot;wt.push(Math.round(t));wd.push(Math.round(d*.9));t+=d});
    var buf=ac.createBuffer(1,Math.ceil(ac.sampleRate*ms/1000),ac.sampleRate);
    H.speakAudio({audio:buf,words:w,wtimes:wt,wdurations:wd},{lipsyncLang:"de"})}catch(e){console.error("A3D say",e)}}
function stop(){try{H&&H.stopSpeaking&&H.stopSpeaking()}catch(e){}}
window.A3D={look:look,ok:ok,load:load,attach:attach,say:say,stop:stop,get on(){return!!H}};
})();
