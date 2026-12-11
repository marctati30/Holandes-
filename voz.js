/* Vozes reais: gravar frases com a voz de uma pessoa (ex.: falante flamengo). Guardadas no aparelho (IndexedDB);
   o app toca-as antes da voz neural. Exportar/importar para passar a outro aparelho. */
(function(){
const T=tx,REC=new Map(),UNI=new Map();let DB=null,VR={f:"Frases",q:"",rec:null,err:""};
function idb(){return new Promise(r=>{try{const q=indexedDB.open("hnp_voz",1);q.onupgradeneeded=()=>q.result.createObjectStore("r");q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)}catch(e){r(null)}})}
function put(h,b){return new Promise(r=>{if(!DB)return r();const t=DB.transaction("r","readwrite");t.objectStore("r").put(b,h);t.oncomplete=()=>r();t.onerror=()=>r()})}
function del(h){return new Promise(r=>{if(!DB)return r();const t=DB.transaction("r","readwrite");t.objectStore("r").delete(h);t.oncomplete=()=>r()})}
function setRec(h,b){if(UNI.has(h))try{URL.revokeObjectURL(UNI.get(h))}catch(e){}REC.set(h,b);UNI.set(h,URL.createObjectURL(b))}
function loadAll(){return new Promise(r=>{if(!DB)return r();const q=DB.transaction("r").objectStore("r").openCursor();q.onsuccess=()=>{const c=q.result;if(c){try{setRec(c.key,c.value)}catch(e){}c.continue()}else r()};q.onerror=()=>r()})}
const ready=idb().then(d=>{DB=d;return loadAll()}).then(()=>{try{if(S&&S.tab=="Vozes")render()}catch(e){}});
/* toca gravações antes do pacote/voz do aparelho */
const orig=window.packPlay;
window.packPlay=function(u,sp){try{const lg=((u.lang||"").slice(0,2)).toLowerCase();if(lg=="nl"){const h=fnv(u.text||"");if(UNI.has(h)){const t=++PK.tok,a=new Audio(UNI.get(h));try{a.preservesPitch=true;a.webkitPreservesPitch=true}catch(e){}a.playbackRate=Math.min(1.5,Math.max(.5,u.rate||1));try{if(PK.au)PK.au.pause()}catch(e){}PK.au=a;a.onended=()=>{if(t==PK.tok&&u.onend)u.onend(new Event("end"))};a.onerror=()=>{PK.au=null;if(orig&&!orig(u,sp))sp(u)};a.play().catch(()=>{if(orig&&!orig(u,sp))sp(u)});return true}}}catch(e){}return orig?orig(u,sp):false};
function fontes(){const L={},add=(g,t)=>{t=(t||"").trim();if(t.length>1&&!/^(de|het|een)$/i.test(t)){(L[g]=L[g]||new Map()).set(fnv(t),t)}};
 try{(W||[]).slice(0,0)}catch(e){}
 try{for(const l of CU)for(const x of l.l)add("Curso",x[1])}catch(e){}
 return L}
let ESS=null;
function essenciais(cb){if(ESS)return cb(ESS);fetch("data/essenciais.json").then(r=>r.json()).then(e=>{ESS=e;cb(e)}).catch(()=>cb({palavras:[],frases:[]}))}
function lista(){const L=fontes();if(ESS){for(const p of ESS.palavras){const t=(p[0]||"").trim();if(t.length>1&&!/^(de|het|een)$/i.test(t))(L.Palavras=L.Palavras||new Map()).set(fnv(t),t)}
  for(const s of ESS.frases)for(const i of s.itens){const t=(i[0]||"").trim();if(t)(L.Frases=L.Frases||new Map()).set(fnv(t),t)}}
 return L}
function Vozes(){
 if(!ESS){V.innerHTML=`<div class="c">…</div>`;essenciais(()=>{if(S.tab=="Vozes")render()});return}
 const L=lista(),ks=Object.keys(L);if(!L[VR.f])VR.f=ks[0];
 const all=[...L[VR.f]],tot=all.length,q=VR.q.toLowerCase(),done=all.filter(([h])=>REC.has(h)).length;
 const sh=all.filter(([h,t])=>!q||t.toLowerCase().includes(q)).slice(0,60);
 V.innerHTML=`<div class="ph"><span class="pi">🎙️</span><div><b>${T("Vozes reais","Voix réelles")}</b><div class="mu">${T("Grave frases com a voz de um falante flamengo. O app toca a gravação em vez da voz de computador.","Enregistre des phrases avec la voix d’un locuteur flamand. L’app joue l’enregistrement à la place de la voix synthétique.")}</div></div></div>
 <div class="row"><select id="vrf" style="flex:1;min-width:0">${ks.map(k=>`<option ${k==VR.f?"selected":""}>${k}</option>`).join("")}</select><input id="vrq" placeholder="${T("Procurar","Chercher")}" value="${esc(VR.q)}" style="flex:1;min-width:0;padding:8px;border-radius:10px;border:1px solid var(--bd);background:var(--card);color:var(--tx)"></div>
 <div class="mu">${done}/${tot} ${T("gravadas","enregistrées")} · ${REC.size} ${T("no total","au total")}</div><div class="bar"><i style="width:${tot?100*done/tot:0}%"></i></div>
 ${VR.err?`<div class="c no">${esc(VR.err)}</div>`:""}
 ${sh.map(([h,t])=>`<div class="c"><div class="nl">${esc(t)}</div><div class="row"><button data-vr="p:${h}" data-s="${esc(t)}">🔊 ${REC.has(h)?T("Voz real","Voix réelle"):T("Voz do app","Voix de l’app")}</button><button class="${VR.rec==h?"on rec":""}" data-vr="r:${h}">${VR.rec==h?"⏹ "+T("Parar","Arrêter"):"🎤 "+T("Gravar","Enregistrer")}</button>${REC.has(h)?`<button data-vr="d:${h}">🗑</button>`:""}</div></div>`).join("")}
 <div class="c"><b>${T("Passar para outro aparelho","Transférer vers un autre appareil")}</b><div class="mu">${T("Exporte as gravações num ficheiro e importe-as no outro aparelho.","Exporte les enregistrements dans un fichier et importe-les sur l’autre appareil.")}</div><div class="row"><button data-vr="x">⬇ ${T("Exportar","Exporter")}</button><label class="btn" style="cursor:pointer"><span>⬆ ${T("Importar","Importer")}</span><input type="file" id="vri" accept=".json" hidden></label></div></div>`;
 const f=$("#vrf");if(f)f.onchange=()=>{VR.f=f.value;render()};const q2=$("#vrq");if(q2)q2.onchange=()=>{VR.q=q2.value;render()};const im=$("#vri");if(im)im.onchange=imp}
let MR=null,CH=[];
async function rec(h){
 if(VR.rec){try{MR.stop()}catch(e){}return}
 try{const st=await navigator.mediaDevices.getUserMedia({audio:true});CH=[];MR=new MediaRecorder(st);VR.rec=h;VR.err="";
  MR.ondataavailable=e=>{if(e.data.size)CH.push(e.data)};
  MR.onstop=async()=>{st.getTracks().forEach(t=>t.stop());const b=new Blob(CH,{type:MR.mimeType||"audio/mp4"});VR.rec=null;if(b.size>500){setRec(h,b);await put(h,b)}render()};
  MR.start();render();setTimeout(()=>{try{if(VR.rec==h)MR.stop()}catch(e){}},12000)}
 catch(e){VR.rec=null;VR.err=T("Não foi possível usar o microfone. Permita o acesso nas definições do navegador (no Artifact o microfone não funciona; abra o app instalado ou no GitHub Pages).","Micro inaccessible. Autorise l’accès dans les réglages (dans l’Artifact le micro ne marche pas ; ouvre l’app installée ou GitHub Pages).");render()}}
function b64(b){return new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)})}
async function exp(){const o={};for(const[h,b]of REC)o[h]=await b64(b);const bl=new Blob([JSON.stringify({v:1,r:o})],{type:"application/json"});
 try{const u=URL.createObjectURL(bl),a=document.createElement("a");a.href=u;a.download="vozes-reais.json";a.click()}catch(e){VR.err="Exportar não é suportado aqui.";render()}}
async function imp(e){const f=e.target.files[0];if(!f)return;try{const j=JSON.parse(await f.text());for(const h in j.r){const b=await (await fetch(j.r[h])).blob();setRec(h,b);await put(h,b)}}catch(x){VR.err=T("Ficheiro inválido.","Fichier invalide.")}render()}
document.addEventListener("click",e=>{const b=e.target.closest("[data-vr]");if(!b)return;e.stopImmediatePropagation();e.preventDefault();const[k,h]=b.dataset.vr.split(":");
 if(k=="p"){try{say(b.dataset.s)}catch(x){}}else if(k=="r")rec(h);else if(k=="d"){REC.delete(h);if(UNI.has(h)){URL.revokeObjectURL(UNI.get(h));UNI.delete(h)}del(h).then(render)}else if(k=="x")exp()},true);
window.XT=window.XT||{};window.XT.Vozes=Vozes;window.__vozReady=ready;
})();
