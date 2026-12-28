/* srs.js — revisão inteligente (agendamento adaptativo estilo FSRS-4.5, pesos padrão), mapa de fluência CEFR e proteção de sequência.
   Carrega depois de wrd.js. Usa S, W, V, LV, known, grade, render, td, save (globais do index.html). */
(function(){
"use strict";
const w_=[0.4872,1.4003,3.7145,13.8206,5.1618,1.2298,0.8975,0.031,1.6474,0.1367,1.0461,2.2481,0.0779,0.4732,1.4358,0.2307,2.9898];
const F=19/81,DEC=-.5,DAY=864e5,cl=(x,a,b)=>Math.min(b,Math.max(a,x));
const Rr=(t,s)=>Math.pow(1+F*t/s,DEC);                       // retrievability
const IV=s=>Math.max(1,Math.round(s/F*(Math.pow(.9,1/DEC)-1))); // dias para 90% de retenção
const FS=()=>(S.fs=S.fs||{});
const dayKey=()=>new Date().toISOString().slice(0,10);
function init(w){let f=FS()[w.id];if(f)return f;const b=S.box[w.id];if(!b)return null;
 const iv=[0,1,3,7,14,30][b]||1;f={s:Math.max(.5,iv),d:5.2,r:b,l:0,t:(S.due[w.id]||Date.now())-iv*DAY};FS()[w.id]=f;return f}
function step(f,g,now){
 if(!f)return{s:w_[g-1],d:cl(w_[4]-w_[5]*(g-3),1,10),r:1,l:g==1?1:0,t:now};
 const t=Math.max(0,(now-f.t)/DAY),r=Rr(t,f.s),d=cl(w_[7]*w_[4]+(1-w_[7])*(f.d-w_[6]*(g-3)),1,10);let s;
 if(g==1){s=w_[11]*Math.pow(d,-w_[12])*(Math.pow(f.s+1,w_[13])-1)*Math.exp((1-r)*w_[14]);s=Math.max(.2,Math.min(s,f.s))}
 else s=f.s*(1+Math.exp(w_[8])*(11-d)*Math.pow(f.s,-w_[9])*(Math.exp((1-r)*w_[10])-1)*(g==2?w_[15]:1)*(g==4?w_[16]:1));
 return{s,d,r:f.r+1,l:f.l+(g==1?1:0),t:now}}
function plan(w,now){now=now||Date.now();const f=FS()[w.id]||(S.box[w.id]?init(w):null),o=[1,2,3,4].map(g=>step(f,g,now));
 const iv=o.map((x,i)=>i==0?0:IV(x.s));iv[2]=Math.max(iv[2],iv[1]+1);iv[3]=Math.max(iv[3],iv[2]+1);return{f,o,iv}}
const boxOf=(s,lap)=>lap?1:s<1?1:s<3?2:s<8?3:s<21?4:5;
let FSR=0;
const og=window.grade;
window.grade=function(w,ok){
 const f0=init(w),isNew=!f0&&!S.box[w.id],now=Date.now(),g=FSR||(ok?3:1);
 og(w,ok);
 try{const p=plan(w,now),x=p.o[g-1],iv=p.iv[g-1];
  FS()[w.id]={s:x.s,d:x.d,r:x.r,l:x.l,t:now};
  S.due[w.id]=g==1?now+6e5:now+iv*DAY;S.box[w.id]=boxOf(x.s,g==1);
  if(isNew&&FSR){const k=dayKey();S.nw=S.nw&&S.nw.d==k?S.nw:{d:k,n:0};S.nw.n++}}catch(e){}
};
window.grade4=function(w,g){FSR=g;try{window.grade(w,g>1)}finally{FSR=0}};
window.SRQ=function(p){const n=Date.now(),k=dayKey(),cap=S.ncap||10,used=S.nw&&S.nw.d==k?S.nw.n:0,allow=Math.max(0,cap-used);
 const rev=p.filter(w=>S.box[w.id]&&(S.due[w.id]||0)<=n).sort((a,b)=>S.due[a.id]-S.due[b.id]);
 const nw=p.filter(w=>!S.box[w.id]);const nl=nw.slice().sort(()=>Math.random()-.5).slice(0,allow);
 return{q:rev.concat(nl),nrev:rev.length,nnew:nl.length,nmore:Math.max(0,nw.length-nl.length),ret:retention(p)}};
function retention(p){const n=Date.now();let a=0,c=0;for(const w of p){const f=FS()[w.id];if(f){a+=Rr(Math.max(0,(n-f.t)/DAY),f.s);c++}}return c?Math.round(100*a/c):0}
const fmt=d=>d<=0?"<10m":d<30?d+"d":d<365?Math.round(d/30)+"mo":(d/365).toFixed(1)+"y";
window.SRH=function(Q){return`<div class="mu srh"><span>Para rever</span>: <b>${Q.nrev}</b> · <span>Novas hoje</span>: <b>${Q.nnew}</b> · <span>Retenção estimada</span>: <b>${Q.ret?Q.ret+"%":"—"}</b></div>`};
window.SRB=function(w){const p=plan(w),L=["Errei","Difícil","Bom","Fácil"],c=["#e5484d","#f2a33a","#2f9e6a","#3b73ff"];
 return L.map((t,i)=>`<button class="srb${i==2?" on":""}" data-g="${i+1}" style="--sc:${c[i]}"><span>${t}</span><small>${fmt(p.iv[i])}</small></button>`).join("")};
/* ---------- mapa de fluência ---------- */
const THR=.65;
function fluency(){const rows=LV.map(l=>{const a=W.filter(w=>w.lvl==l),k=a.filter(known).length;return{l,n:a.length,k,p:a.length?k/a.length:0}});
 let est="A0",nxt=null;for(let i=0;i<rows.length;i++){if(rows[i].p>=THR&&rows.slice(0,i).every(r=>r.p>=THR))est=rows[i].l;else{if(!nxt)nxt=rows[i];}}
 return{rows,est,nxt,tot:rows.reduce((a,r)=>a+r.k,0)}}
const snow='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-3px"><path d="m10 20-1.25-2.5L6 18M10 4 8.75 6.5 6 6M14 20l1.25-2.5L18 18M14 4l1.25 2.5L18 6M17 21l-3-6h-4M17 3l-3 6 1.5 3M2 12h6.5L10 9M20 14.5 18 12l2-2.5M22 12h-6.5L14 15M4 10l2 2-2 2.5M7 3l3 6-1.5 3"/></svg>';
function card(){if(!W.length||!S||!S.pc)return"";const f=fluency(),fz=S.pc.fz??1,n=Date.now(),due=W.filter(w=>S.box[w.id]&&(S.due[w.id]||0)<=n).length;
 const bars=f.rows.map(r=>`<div class="fl-r"><b>${r.l}</b><div class="fl-b"><i style="width:${Math.round(r.p*100)}%"></i></div><span class="mu">${Math.round(r.p*100)}%</span></div>`).join("");
 const nx=f.nxt?`<div class="mu"><span>Faltam</span> <b>${Math.max(0,Math.ceil(f.nxt.n*THR)-f.nxt.k)}</b> <span>palavras para</span> <b>${f.nxt.l}</b></div>`:"";
 return`<div class="c" id="fluo"><b>Mapa de fluência</b><div class="fl">${bars}</div>
 <div class="mu" style="margin-top:10px"><span>Nível estimado</span>: <b>${f.est}</b> · <span>Palavras dominadas</span>: <b>${f.tot}</b></div>${nx}
 <div class="mu">${snow} <span>Proteção de sequência</span>: <b>${fz}</b> — <span>ganhe uma a cada semana de sequência.</span></div>
 <div class="mu" style="font-size:.78rem;margin-top:6px"><span>Estimativa pelas palavras dominadas; não substitui exame oficial.</span></div>
 ${due?`<div class="row"><button class="on" data-t="Cartões"><span>Revisão inteligente</span> · <b>${due}</b></button></div>`:""}</div>`}
const st=document.createElement("style");st.textContent=`.fl{display:grid;gap:8px;margin-top:10px}.fl-r{display:grid;grid-template-columns:34px 1fr 44px;gap:8px;align-items:center}.fl-b{height:10px;border-radius:9px;background:var(--bd);overflow:hidden}.fl-b i{display:block;height:100%;background:linear-gradient(90deg,var(--ac),var(--ac2,var(--ac)));border-radius:9px;transition:width .4s}
.srb{display:flex;flex-direction:column;align-items:center;gap:2px;flex:1;min-width:70px;border-bottom:3px solid var(--sc)}.srb small{opacity:.75;font-size:.72rem}.srh b{color:var(--tx)}.row:has(.srb){display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.row:has(.srb)>button:not(.srb){grid-column:1/-1}.srb{min-width:0;padding:10px 4px}`;document.head.appendChild(st);
const or=window.render;
window.render=function(){or.apply(this,arguments);try{if((S.tab=="Início"||S.tab=="Painel")&&!document.getElementById("fluo")&&W.length){const h=card();if(h){const go=S.tab=="Início"&&V.querySelector("[data-go]"),cc=go&&go.closest(".c");if(cc)cc.insertAdjacentHTML("beforebegin",h);else V.insertAdjacentHTML("beforeend",h);if(window.I18N&&I18N.walk)I18N.walk(document.getElementById("fluo"))}}}catch(e){}};
document.addEventListener("click",e=>{const b=e.target.closest("[data-srs]");if(!b)return;e.stopImmediatePropagation();if(b.dataset.srs=="more"){S.ncap=(S.ncap||10)+5;save();render()}},true);
})();
