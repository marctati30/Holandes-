/* avatar3d.js — avatar humano 3D (TalkingHead, MIT + three.js) para o Vídeo interativo. Carrega só quando o modo 3D é ligado. */
(function(){
var H=null,root=null,loading=null,sil=null;
function ok(){try{var c=document.createElement("canvas");return!!(c.getContext("webgl2")||c.getContext("webgl"))}catch(e){return false}}
function load(){
  if(loading)return loading;
  root=document.createElement("div");root.id="a3root";root.style.cssText="position:absolute;inset:0";
  loading=import("./3d/th/talkinghead.mjs").then(function(m){
    H=new m.TalkingHead(root,{lipsyncModules:["de","en"],cameraView:"upper",modelFPS:30,cameraRotateEnable:false,cameraPanEnable:false,cameraZoomEnable:false});
    return H.showAvatar({url:"./3d/avatars/brunette.glb",body:"F",avatarMood:"happy",lipsyncLang:"de"})}).then(function(){return H}).catch(function(e){console.error("A3D",e);H=null;loading=null;throw e});
  return loading}
function attach(box){if(!root)return;if(root.parentNode!==box)box.appendChild(root);try{H&&H.onResize&&H.onResize()}catch(e){}}
function say(text,ms){
  if(!H)return;try{
    var ac=H.audioCtx,w=String(text).replace(/[.,!?;:]/g,"").split(/\s+/).filter(Boolean),tot=w.reduce(function(a,x){return a+x.length+1},0),t=0,wt=[],wd=[];
    ms=Math.max(800,ms||tot*70);w.forEach(function(x){var d=ms*(x.length+1)/tot;wt.push(Math.round(t));wd.push(Math.round(d*.9));t+=d});
    var buf=ac.createBuffer(1,Math.ceil(ac.sampleRate*ms/1000),ac.sampleRate);
    H.speakAudio({audio:buf,words:w,wtimes:wt,wdurations:wd},{lipsyncLang:"de"})}catch(e){console.error("A3D say",e)}}
function stop(){try{H&&H.stopSpeaking&&H.stopSpeaking()}catch(e){}}
window.A3D={ok:ok,load:load,attach:attach,say:say,stop:stop,get on(){return!!H}};
})();
