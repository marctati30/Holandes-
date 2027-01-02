/* avatar3d.js — avatar humano 3D (TalkingHead, MIT + three.js) para o Vídeo interativo. Carrega só quando o modo 3D é ligado. */
(function(){
var TH=null,H=null,envG=null,envT=null,H=null,root=null,loading=null,sil=null,cur=-1,orig=new Map();
var LOOKS=[{skin:[1,1,1],hair:[1,1,1],cloth:[1,1,1]},{skin:[.72,.56,.47],hair:[.35,.3,.3],cloth:[.55,.9,.6]},{skin:[1.02,.92,.88],hair:[1.7,1.35,.8],cloth:[.95,.6,.6]}];
function look(k){if(!H||k===cur)return;cur=k;var L=LOOKS[k%LOOKS.length];
  H.armature.traverse(function(o){if(!o.isMesh||!o.material)return;var n=(o.name||"").toLowerCase(),m=o.material,c=m.color;if(!c)return;
    if(!orig.has(m))orig.set(m,c.clone());var b=orig.get(m),t=/ponytail|hair/.test(n)?L.hair:/suit|cloth/.test(n)?L.cloth:/^human$|base|body|head/.test(n)?L.skin:null;if(t)c.setRGB(b.r*t[0],b.g*t[1],b.b*t[2])})}
function ok(){try{var c=document.createElement("canvas");return!!(c.getContext("webgl2")||c.getContext("webgl"))}catch(e){return false}}
function load(){
  if(loading)return loading;
  root=document.createElement("div");root.id="a3root";root.style.cssText="position:absolute;inset:0";
  loading=import("three").then(function(t){TH=t;return import("./3d/th/talkinghead.js")}).then(function(m){
    H=new m.TalkingHead(root,{lipsyncModules:["de","en"],cameraView:"mid",modelFPS:30,cameraRotateEnable:false,cameraPanEnable:false,cameraZoomEnable:false});
    return H.showAvatar({url:"./3d/avatars/mpfb.glb",body:"F",avatarMood:"happy",lipsyncLang:"de"})}).then(function(){return H}).catch(function(e){console.error("A3D",e);window.A3D_ERR=String(e&&e.message||e);H=null;loading=null;throw e});
  return loading}
function attach(box){if(!root)return;if(root.parentNode!==box)box.appendChild(root);try{H&&H.onResize&&H.onResize()}catch(e){}}

function mat(c,o){o=o||{};return new TH.MeshStandardMaterial(Object.assign({color:c,roughness:.7,metalness:.05},o))}
function bx(g,w,h,d,c,x,y,z,o){var m=new TH.Mesh(new TH.BoxGeometry(w,h,d),mat(c,o));m.position.set(x,y,z);g.add(m);return m}
function cy(g,r,h,c,x,y,z,o){var m=new TH.Mesh(new TH.CylinderGeometry(r,r,h,24),mat(c,o));m.position.set(x,y,z);g.add(m);return m}
function sp(g,r,c,x,y,z,o){var m=new TH.Mesh(new TH.SphereGeometry(r,20,16),mat(c,o));m.position.set(x,y,z);g.add(m);return m}
function glow(g,w,h,c,x,y,z){return bx(g,w,h,.04,c,x,y,z,{emissive:c,emissiveIntensity:1.1,roughness:.3})}
function lamp(g,x,y,z,c){cy(g,.008,2.6-y,0x222222,x,(2.6+y)/2,z);var m=sp(g,.13,c||0xffd9a0,x,y,z,{emissive:c||0xffd9a0,emissiveIntensity:1.6});var l=new TH.PointLight(c||0xffd9a0,.9,4);l.position.set(x,y-.1,z+.1);g.add(l)}
function plant(g,x,z){cy(g,.16,.3,0xb5651d,x,.15,z);sp(g,.28,0x2f8f4e,x,.55,z);sp(g,.2,0x3aa15c,x+.12,.75,z)}
function books(g,x,y,z,n){var cs=[0xc0392b,0x2980b9,0x27ae60,0xf1c40f,0x8e44ad,0xe67e22];for(var i=0;i<n;i++)bx(g,.05,.22+(i%3)*.03,.16,cs[i%6],x+i*.06,y,z)}
function build(theme){
  if(!H||!TH)return;if(envG){H.scene.remove(envG);envG=null}
  var g=new TH.Group(),T=theme||"street";envT=T;try{H.lightAmbient.intensity=.75;H.setView("mid",{cameraDistance:2.6,cameraY:-.05})}catch(e){}
  var wall={cafe:0x8b5a3c,home:0xe8dcc8,office:0xdfe6ee,clinic:0xf1f6f8,shop:0xf0e2c0,school:0xe9e3c8,station:0xb9c2cc,street:0x000000}[T];
  var floor={cafe:0x5a3a22,home:0x9c7b55,office:0x6e7480,clinic:0xd6dde0,shop:0xbfb8aa,school:0xa78a60,station:0x8a9098,street:0x4a4f57}[T];
  bx(g,14,.05,10,floor,0,-.025,-2,{roughness:.55});
  if(T==="street"){
    H.scene.background=new TH.Color(0x9ad0f5);
    var cols=[0xd9a066,0xc96f5a,0xe8d4a2,0x8fb2c9,0xb98e6b];
    for(var i=-3;i<=3;i++){var h=2.4+(i&1)*.8+Math.abs(i%2)*.4,c=cols[(i+3)%5];bx(g,1.2,h,.8,c,i*1.3,h/2,-2.6);
      for(var r=0;r<2;r++)for(var k=0;k<2;k++)glow(g,.28,.38,0xffe7a8,i*1.3-.3+k*.6,.9+r*.9,-2.19)}
    bx(g,14,.08,2.2,0x3a3f46,0,.04,-.5);bx(g,14,.3,.4,0xbdbdbd,0,.15,-1.7);
    cy(g,.03,2.4,0x333333,1.3,1.2,-1.4);lamp(g,1.3,2.35,-1.38,0xfff2c0);
    cy(g,.07,.9,0x6b4a2b,-1.5,.45,-1.3);sp(g,.55,0x3b9d50,-1.5,1.3,-1.3);sp(g,.4,0x48b05c,-1.2,1.7,-1.3);
  }else{
    H.scene.background=new TH.Color(0x0f1426);
    bx(g,14,4,.1,wall,0,2,-1.7);bx(g,.1,4,10,wall,-3.2,2,-2);bx(g,.1,4,10,wall,3.2,2,-2);bx(g,14,.1,10,0xf4f4f4,0,3.6,-2);
    bx(g,14,.12,.05,0x3a2a1a,0,.06,-1.63);
  }
  if(T==="cafe"){
    bx(g,2.8,1,.6,0x3b2414,0,.5,-1.25);bx(g,2.9,.06,.7,0xd9c2a0,0,1.03,-1.25,{roughness:.3});
    bx(g,.5,.4,.35,0x9aa0a6,-.6,1.26,-1.25,{metalness:.8,roughness:.3});bx(g,.3,.25,.3,0x222,-.2,1.17,-1.25);
    for(var i=0;i<4;i++)cy(g,.05,.09,0xffffff,.4+i*.15,1.1,-1.15);
    bx(g,2.6,.04,.25,0x2a190d,0,1.7,-1.58);bx(g,2.6,.04,.25,0x2a190d,0,2.15,-1.58);
    for(var i=0;i<9;i++){cy(g,.045,.09,i%2?0xf2efe6:0xd98c5f,-1.1+i*.27,1.76,-1.58);cy(g,.045,.09,0xf2efe6,-1.1+i*.27,2.21,-1.58)}
    bx(g,1.2,.8,.05,0x1c2b25,-2,1.7,-1.6);glow(g,.95,.05,0xf5f0e0,-2,1.9,-1.56);glow(g,.7,.04,0xf5f0e0,-2,1.7,-1.56);glow(g,.8,.04,0xf5f0e0,-2,1.5,-1.56);
    glow(g,1,1.3,0xbfe3ff,2.1,1.6,-1.62);lamp(g,-.8,2.3,-.9);lamp(g,.8,2.3,-.9);plant(g,2.5,-1.1);
    cy(g,.5,.05,0x6b4a2b,-1.8,.75,-.3);cy(g,.04,.72,0x333,-1.8,.38,-.3);cy(g,.05,.08,0xffffff,-1.75,.82,-.28);
  }else if(T==="home"){
    bx(g,2.2,.5,.9,0x8a6a7a,0,.25,-1.1);bx(g,2.2,.55,.18,0x7a5a6a,0,.7,-1.45);bx(g,.3,.6,.9,0x7a5a6a,-1.15,.3,-1.1);bx(g,.3,.6,.9,0x7a5a6a,1.15,.3,-1.1);
    bx(g,1.2,2.2,.35,0x6b4a2b,2.3,1.1,-1.5);for(var r=0;r<4;r++)books(g,1.8,.3+r*.5,-1.5,7);
    glow(g,1.2,1.2,0xbfe3ff,-2.2,1.7,-1.62);bx(g,2.6,.02,1.8,0xb44a4a,0,.01,-.3);lamp(g,-1.6,1.9,-1.3);plant(g,-2.7,-1.2);
  }else if(T==="office"){
    bx(g,1.8,.05,.8,0x8b6a47,0,.75,-1.2);bx(g,.05,.75,.7,0x444,-.85,.37,-1.2);bx(g,.05,.75,.7,0x444,.85,.37,-1.2);
    bx(g,.7,.42,.03,0x111418,0,1.15,-1.3,{metalness:.6});glow(g,.64,.36,0x6ab7ff,0,1.15,-1.28);bx(g,.08,.2,.08,0x222,0,.9,-1.3);
    bx(g,.45,.03,.15,0x222,0,.79,-1.0);glow(g,1.6,1.2,0xcfe8ff,2,1.7,-1.62);bx(g,1,1.8,.3,0x6b7686,-2.2,.9,-1.5);for(var r=0;r<3;r++)books(g,-2.6,.35+r*.55,-1.45,9);
    lamp(g,0,2.3,-.8,0xffffff);plant(g,-1.5,-1.2);
  }else if(T==="clinic"){
    bx(g,2,.5,.9,0xe6e9ee,0,.45,-1.1);bx(g,2,.12,.95,0x8ec5d6,0,.75,-1.1);bx(g,.05,.8,.05,0x999,-.9,.4,-.7);
    bx(g,.6,.2,.04,0xffffff,1.9,2,-1.62);bx(g,.4,.08,.05,0xd9313a,1.9,2,-1.6);bx(g,.08,.4,.05,0xd9313a,1.9,2,-1.6);
    bx(g,1,1.6,.4,0xdfe5ea,-2.2,.8,-1.5);glow(g,1.2,1,0xd8eeff,0,2,-1.62);lamp(g,0,2.5,-.8,0xffffff);plant(g,2.5,-1.2);
  }else if(T==="shop"){
    for(var r=0;r<4;r++){bx(g,4,.04,.4,0x6b4a2b,0,.4+r*.5,-1.5);
      var cs=[0xe74c3c,0xf1c40f,0x2ecc71,0x3498db,0xe67e22,0x9b59b6];for(var i=0;i<14;i++)bx(g,.14,.22,.14,cs[(i+r)%6],-1.8+i*.28,.53+r*.5,-1.5)}
    bx(g,1.6,.9,.6,0x4a3b2b,2.4,.45,-.6);bx(g,1.7,.05,.7,0xd9c2a0,2.4,.92,-.6);lamp(g,-.9,2.4,-.9,0xfff0c8);lamp(g,.9,2.4,-.9,0xfff0c8);
  }else if(T==="school"){
    bx(g,3,1.2,.06,0x25473a,0,1.6,-1.62);bx(g,3.1,.05,.08,0x8b6a47,0,1,-1.6);glow(g,2.4,.03,0xf5f5f5,0,1.7,-1.58);glow(g,1.6,.03,0xf5f5f5,-.3,1.45,-1.58);
    for(var i=-1;i<=1;i++){bx(g,.8,.05,.5,0xa7804f,i*1.3,.72,-.7);cy(g,.02,.7,0x555,i*1.3-.3,.36,-.55);cy(g,.02,.7,0x555,i*1.3+.3,.36,-.55)}
    glow(g,1,1.2,0xcfe8ff,2.3,1.7,-1.62);lamp(g,0,2.4,-.9,0xffffff);
  }else if(T==="station"){
    bx(g,14,1.1,.5,0x6e7a86,0,.55,-1.5);bx(g,5,1.5,.15,0x2b3b55,0,2.2,-1.55);glow(g,4.4,.5,0x9ad0ff,0,2.3,-1.47);
    bx(g,1.6,.45,.5,0x8b6a47,1.6,.4,-.6);for(var i=-2;i<=2;i+=2)cy(g,.16,3.6,0xb8bec6,i*1.4-.5,1.8,-1.2);lamp(g,0,3,-.9,0xffffff);
  }
  H.scene.add(g);envG=g;
  try{new TH.TextureLoader().load("./3d/bg/"+T+".jpg",function(tx){if(envT!==T||envG!==g)return;tx.colorSpace=TH.SRGBColorSpace;
    var p=new TH.Mesh(new TH.PlaneGeometry(4.6,6.13),new TH.MeshBasicMaterial({map:tx,toneMapped:false}));p.position.set(0,1.25,-2.3);
    g.children.slice().forEach(function(c){if(!c.isLight)c.visible=false});g.add(p);H.scene.background=new TH.Color(0x000000)},undefined,function(){})}catch(e){}}
function say(text,ms,sp){
  if(!H)return;if(sp!=null)look(sp);try{
    var ac=H.audioCtx,w=String(text).replace(/[.,!?;:]/g,"").split(/\s+/).filter(Boolean),tot=w.reduce(function(a,x){return a+x.length+1},0),t=0,wt=[],wd=[];
    ms=Math.max(800,ms||tot*70);w.forEach(function(x){var d=ms*(x.length+1)/tot;wt.push(Math.round(t));wd.push(Math.round(d*.9));t+=d});
    var buf=ac.createBuffer(1,Math.ceil(ac.sampleRate*ms/1000),ac.sampleRate);
    H.speakAudio({audio:buf,words:w,wtimes:wt,wdurations:wd},{lipsyncLang:"de"})}catch(e){console.error("A3D say",e)}}
function stop(){try{H&&H.stopSpeaking&&H.stopSpeaking()}catch(e){}}
window.A3D={env:build,look:look,ok:ok,load:load,attach:attach,say:say,stop:stop,get on(){return!!H}};
})();
