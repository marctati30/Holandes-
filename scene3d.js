/* scene3d.js — cenário SVG com personagens animados (mesmo motor dos vídeos gerados; tools/cena_video.html). Uso: Scene3D.mount(el,{theme,who,g,h}); Scene3D.tick(estado). */
(function(){"use strict";
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const PI2=Math.PI*2,sn=(a,t)=>a[0]*Math.sin(PI2*(t/a[1]+(a[2]||0))),cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),md=(x,m)=>((x%m)+m)%m;
const eo=x=>{x=cl(x);return 1-Math.pow(1-x,3)},ob=x=>{x=cl(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
/* ---------- elementos animados ---------- */
const A=(x,y,m,i)=>`<g class="an" data-b="${x},${y}" data-m='${JSON.stringify(m)}'>${i}</g>`;
let ANS=[];
function anim(t){for(const e of ANS){const b=e._b,m=e._m;let x=b[0],y=b[1],r=0,s=1,k=1;
 if(m.l)x=md(b[0]+m.l[2]+m.l[0]*t,m.l[1])-(m.l[3]||0);
 if(m.ly)y=md(b[1]+m.ly[2]+m.ly[0]*t,m.ly[1])-(m.ly[3]||0);
 if(m.sx)x+=sn(m.sx,t);if(m.sy)y+=sn(m.sy,t);if(m.r)r+=sn(m.r,t);if(m.sp)r+=m.sp*t;
 if(m.s)s=1+sn(m.s,t);if(m.k)k=1+sn(m.k,t);
 e.setAttribute("transform","translate("+x.toFixed(1)+" "+y.toFixed(1)+") rotate("+r.toFixed(2)+") scale("+s.toFixed(3)+" "+(s*k).toFixed(3)+")");
 if(m.o)e.setAttribute("opacity",(m.o[0]+(m.o[1]-m.o[0])*(.5+.5*Math.sin(PI2*(t/m.o[2]+(m.o[3]||0))))).toFixed(2));
 if(m.d)e.setAttribute("stroke-dashoffset",(-m.d*t).toFixed(1));}}
/* ---------- cenários ---------- */
const sky=(a,b)=>`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="540" height="960" fill="url(#sk)"/>`;
const cloud=(x,y,s,v,o,c="#fff")=>A(x,y,{l:[v,760,o,170]},`<g transform="scale(${s})" fill="${c}" opacity=".92"><ellipse cx="0" cy="0" rx="58" ry="22"/><ellipse cx="-26" cy="-14" rx="30" ry="22"/><ellipse cx="14" cy="-24" rx="34" ry="26"/></g>`);
const dust=n=>{let h="";for(let i=0;i<n;i++){const x=(i*97)%540,y=(i*163)%700,r=2+i%3;h+=A(x,y,{ly:[-(9+i%5*4),760,i*53,30],sx:[10+i%4*5,5+i%3,i/7],o:[.15,.55,3+i%3,i/5]},`<circle r="${r}" fill="#fff"/>`)}return h};
function house(x,w,h,c,lit){const sw=w/8,sh=15;let p=`${x},520 ${x},${520-h}`,n=3;for(let i=0;i<n;i++)p+=` ${x+i*sw+sw},${520-h-i*sh} ${x+i*sw+sw},${520-h-i*sh-sh}`;
 p+=` ${x+w/2},${520-h-n*sh}`;let q="";for(let i=n;i>=0;i--)q+=` ${x+w-i*sw},${520-h-i*sh-(i<n?sh:0)}`;
 let s=`<polygon points="${p} ${x+w/2},${520-h-n*sh-sh} ${q} ${x+w},520" fill="${c}"/>`;
 for(let r=0;r<2;r++)for(let k=0;k<2;k++){const wx=x+w*(.2+.4*k),wy=520-h+14+r*54;const on=(lit+r+k)%3==0;
  s+=`<rect x="${wx}" y="${wy}" width="${w*.2}" height="36" rx="${w*.1}" fill="${on?"#ffe08a":"#9fc3e6"}"/>`+(on?A(wx+w*.1,wy+18,{o:[.75,1,2.5+k,r/3]},`<circle r="${w*.16}" fill="#ffd96666"/>`):"")}
 return s+`<rect x="${x+w*.4}" y="${520-48}" width="${w*.2}" height="48" rx="6" fill="#5a3a2a"/>`}
function bunting(){let s=`<path d="M0 205 Q270 262 540 205" stroke="#5b4636" stroke-width="3" fill="none"/>`;const C=["#ff5a5f","#ffd23f","#3bceac","#4d8bff"];
 for(let i=0;i<13;i++){const x=20+i*40,y=205+ (1-Math.pow((x-270)/270,2))*55*.98+0;s+=A(x,y-2,{r:[9,2.4+i%3*.3,i/6]},`<polygon points="-10,0 10,0 0,24" fill="${C[i%4]}"/>`)}return s}
const bike=()=>A(0,860,{l:[95,820,0,170]},`<g>${[-38,38].map(x=>A(x,-26,{sp:330},`<circle r="26" fill="none" stroke="#222" stroke-width="5"/><path d="M-26 0H26M0 -26V26M-18 -18L18 18M18 -18L-18 18" stroke="#999" stroke-width="2"/>`)).join("")}<path d="M-38 -26L-8 -26L12 -62L-18 -62M-8 -26L16 -62L38 -26M12 -62L24 -66" stroke="#e24a4a" stroke-width="6" fill="none" stroke-linecap="round"/>
 ${A(0,0,{sy:[2,.7]},`<path d="M-6 -66L-14 -108M-14 -108L16 -100" stroke="#2d5bd6" stroke-width="13" stroke-linecap="round"/><circle cx="18" cy="-124" r="14" fill="#f1c7a3"/><path d="M6 -132Q18 -146 30 -132" fill="#3a2a1a"/>`)}${A(-6,-52,{r:[40,.7]},`<path d="M0 0L10 34" stroke="#334" stroke-width="9" stroke-linecap="round"/>`)}</g>`);
const bird=(x,y,v,o)=>A(x,y,{l:[v,700,o,100],sy:[10,5,o/90]},A(0,0,{k:[.55,.5,0]},`<path d="M-15 0Q-7 -10 0 0Q7 -10 15 0" stroke="#33476b" stroke-width="3.5" fill="none" stroke-linecap="round"/>`));
const clk=(x,y,r,s=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fffdf4" stroke="#40342a" stroke-width="${r/9}"/>`+A(x,y,{sp:6*s},`<path d="M0 0V${-r*.82}" stroke="#c0392b" stroke-width="2.2"/>`)+A(x,y,{sp:.5*s},`<path d="M0 0V${-r*.55}" stroke="#222" stroke-width="${r/8}" stroke-linecap="round"/>`)+A(x,y,{sp:.04*s},`<path d="M0 0L${r*.3} ${-r*.2}" stroke="#222" stroke-width="${r/6}" stroke-linecap="round"/>`);
const steam=(x,y)=>[0,1,2].map(i=>A(x+(i-1)*14,y,{ly:[-26,70,i*23,0],sx:[6,1.6,i/3],o:[0,.7,2.3,i/3]},`<path d="M0 0Q-8 -14 0 -28T0 -56" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>`)).join("");
const plant=(x,y,c="#3f9a5b")=>`<path d="M${x-26} ${y}h52l-8 56h-36z" fill="#b86a3d"/>`+[-34,-14,12,32].map((a,i)=>A(x,y,{r:[5,3+i*.4,i/4]},`<path d="M0 0Q${a*1.2} -${46+i*7} ${a*.5} -${70+i*5}Q${a*.1} -${40} 0 0Z" fill="${i%2?c:"#2f8049"}"/>`)).join("");
const TH={
street:()=>sky("#7cc8ff","#fdf1d8")+A(440,150,{s:[.05,4]},`<circle r="70" fill="#fff6c8" opacity=".5"/>${A(0,0,{sp:9},[...Array(10).keys()].map(i=>`<rect x="-3" y="-66" width="6" height="18" rx="3" fill="#ffd95a" transform="rotate(${i*36})"/>`).join(""))}<circle r="44" fill="#ffd95a"/>`)+
 cloud(80,120,1.1,9,0)+cloud(330,70,.9,6,200)+cloud(200,190,.7,12,420)+
 `<g opacity=".55"><rect x="30" y="250" width="44" height="270" fill="#9fb2d6"/><polygon points="26,250 52,170 78,250" fill="#8a9fcb"/></g>`+clk(52,290,16,40)+
 house(0,112,170,"#b5543f",0)+house(112,104,220,"#e3b45b",1)+house(216,116,180,"#d9d0bd",2)+house(332,100,230,"#9b4a3a",3)+house(432,112,190,"#7f9ec2",4)+
 `<rect y="520" width="540" height="440" fill="#8a7a6a"/><rect y="520" width="540" height="14" fill="#a99a88"/>`+[...Array(16).keys()].map(i=>`<rect x="${(i%8)*70-(i>7?35:0)}" y="${590+Math.floor(i/8)*90}" width="64" height="28" rx="8" fill="#9a8a78" opacity=".6"/>`).join("")+
 bunting()+bike()+bird(40,300,38,0)+bird(300,340,30,260)+dust(8),
cafe:()=>`<rect width="540" height="960" fill="#6b4630"/>`+[...Array(14).keys()].map(i=>`<rect x="${i*40}" y="0" width="20" height="520" fill="#00000012"/>`).join("")+
 `<rect y="380" width="540" height="140" fill="#4b2f20"/><rect y="372" width="540" height="12" fill="#c79a62"/>`+
 `<rect x="320" y="150" width="190" height="220" rx="16" fill="#8fd0ff" stroke="#c79a62" stroke-width="10"/>`+cloud(360,200,.5,8,0)+[...Array(14).keys()].map(i=>A(335+(i*37)%170,170,{ly:[260+i%4*40,230,i*31,0]},`<rect width="3" height="16" rx="2" fill="#fff" opacity=".7"/>`)).join("")+
 `<path d="M320 260H510M415 150V370" stroke="#c79a62" stroke-width="6"/>`+
 `<rect x="30" y="140" width="220" height="150" rx="10" fill="#26352f" stroke="#c79a62" stroke-width="9"/><text x="140" y="190" font-size="34" fill="#f5f0dc" text-anchor="middle" font-family="Inter" font-weight="700">MENU</text><path d="M60 215H220M60 245H190M60 270H210" stroke="#f5f0dc" stroke-width="5" opacity=".75" stroke-linecap="round"/>`+
 [90,270,440].map((x,i)=>`<path d="M${x} 0V70" stroke="#222" stroke-width="3"/>`+A(x,70,{r:[6,3.4,i/3]},`<path d="M-26 0L26 0L16 -34Q0 -44 -16 -34Z" transform="translate(0 40) scale(1 -1)" fill="#e9a23b"/><circle cy="44" r="20" fill="#ffe9a8" opacity=".5"/>`)).join("")+
 `<rect y="520" width="540" height="440" fill="#3a2418"/><rect y="760" width="540" height="200" fill="#c0392b"/>`+[...Array(14).keys()].map(i=>`<rect x="${i*40}" y="760" width="20" height="200" fill="#fff" opacity=".35"/>`).join("")+
 `<ellipse cx="110" cy="810" rx="56" ry="14" fill="#fff"/><path d="M70 770h80l-10 40a30 24 0 0 1-60 0z" fill="#fff" stroke="#d8c9b8" stroke-width="3"/>`+steam(110,766)+
 `<ellipse cx="430" cy="840" rx="52" ry="13" fill="#fff"/><path d="M392 800h76l-9 38a30 24 0 0 1-58 0z" fill="#fffaf0" stroke="#d8c9b8" stroke-width="3"/>`+steam(430,796)+
 A(300,780,{s:[.12,.35],k:[.1,.5]},`<ellipse cy="-14" rx="7" ry="14" fill="#ffb12e"/><ellipse cy="-12" rx="3" ry="8" fill="#fff3b0"/>`)+`<rect x="288" y="780" width="24" height="46" rx="4" fill="#f5efe1"/>`+dust(10),
home:()=>`<rect width="540" height="960" fill="#e9dcc4"/>`+[...Array(9).keys()].map(i=>`<circle cx="${30+i*62}" cy="${60+(i%2)*60}" r="6" fill="#d8c8a8"/>`).join("")+`<rect y="430" width="540" height="90" fill="#c9b08a"/>`+
 `<rect x="36" y="130" width="190" height="230" rx="8" fill="#9ed4ff" stroke="#fff" stroke-width="12"/>`+cloud(90,200,.5,6,0)+cloud(170,270,.4,9,120)+`<path d="M131 130V360M36 245H226" stroke="#fff" stroke-width="8"/>`+
 A(30,126,{r:[2,5]},`<path d="M0 0H70L52 245H0Z" fill="#d46a6a"/>`)+A(232,126,{r:[-2,5,.2]},`<path d="M0 0H-70L-52 245H0Z" fill="#d46a6a"/>`)+
 clk(330,150,44,1)+`<rect x="390" y="120" width="110" height="80" rx="6" fill="#fff" stroke="#8a6a44" stroke-width="8"/><path d="M400 190l26-40 20 24 18-30 30 46z" fill="#7bbf8a"/>`+
 `<rect x="300" y="260" width="200" height="14" fill="#8a6a44"/>`+[0,1,2,3,4,5].map(i=>`<rect x="${308+i*30}" y="${228+(i%2)*8}" width="24" height="${46-(i%2)*8}" fill="${["#c0392b","#2d6cdf","#e9a23b","#3f9a5b","#8e44ad","#16a085"][i]}"/>`).join("")+
 plant(480,470)+A(270,300,{o:[.5,.9,3]},`<circle r="0"/>`)+
 `<rect y="520" width="540" height="440" fill="#a9754a"/>`+[...Array(8).keys()].map(i=>`<rect y="${520+i*60}" width="540" height="3" fill="#00000018"/>`).join("")+
 `<ellipse cx="270" cy="850" rx="250" ry="52" fill="#4d7cc9" opacity=".85"/>`+
 A(400,845,{k:[.05,3.2],sy:[1.5,3.2]},`<ellipse rx="64" ry="24" fill="#f0a64a"/><circle cx="-52" cy="-6" r="22" fill="#f0a64a"/><path d="M-62 -24l4 -14 10 10zM-46 -26l8 -12 6 14z" fill="#f0a64a"/><path d="M-62 -4q6 4 12 0" stroke="#5a3a1a" stroke-width="3" fill="none"/>`+A(58,-6,{r:[18,2.4]},`<path d="M0 0Q30 -10 38 -40" stroke="#f0a64a" stroke-width="12" fill="none" stroke-linecap="round"/>`))+
 `<rect x="40" y="440" width="12" height="80" fill="#6a4a2a"/>`+A(46,430,{s:[.05,3]},`<path d="M-30 0L30 0L18 -50Q0 -60 -18 -50Z" fill="#ffd36a"/><ellipse cy="-26" rx="70" ry="50" fill="#ffd36a" opacity=".25"/>`)+dust(8),
shop:()=>sky("#ffe7b8","#fff7e6")+`<rect y="150" width="540" height="370" fill="#fff0d6"/>`+
 [0,1,2].map(r=>`<rect x="20" y="${190+r*110}" width="500" height="10" fill="#8a6a44"/>`+[...Array(10).keys()].map(i=>`<rect x="${34+i*48}" y="${150+r*110}" width="34" height="${38+(i*7+r*5)%14}" rx="5" fill="${["#e74c3c","#3498db","#f1c40f","#2ecc71","#9b59b6","#e67e22"][(i+r*2)%6]}"/>`).join("")).join("")+
 A(270,0,{},[...Array(12).keys()].map(i=>A(i*45+22,0,{r:[4,2.6,i/5]},`<path d="M-22 0H22V40a11 11 0 0 1-22 0a11 11 0 0 1-22 0z" fill="${i%2?"#e74c3c":"#fff"}"/>`)).join(""))+
 `<rect y="520" width="540" height="440" fill="#d9c3a0"/><rect y="760" width="540" height="200" fill="#9a6b3f"/><rect y="752" width="540" height="14" fill="#c99a62"/>`+
 [["🍎",70],["🥕",190],["🍞",310],["🧀",430]].map(([e,x],i)=>A(x,830,{sy:[3,2.2,i/4]},`<rect x="-46" y="0" width="92" height="52" rx="6" fill="#b8844f"/><text y="6" font-size="52" text-anchor="middle" font-family="Noto Color Emoji">${e}</text>`)).join("")+
 A(0,0,{},[0,1,2].map(i=>A(90+i*180,330+i%2*20,{r:[10,2.2,i/3]},`<path d="M0 0v-30" stroke="#333" stroke-width="2"/><rect x="-26" y="0" width="52" height="30" rx="6" fill="#fff" stroke="#e74c3c" stroke-width="3"/><text y="22" font-size="19" text-anchor="middle" font-family="Inter" font-weight="700" fill="#e74c3c">€ ${[1.99,0.99,2.49][i]}</text>`)).join(""))+dust(6),
office:()=>sky("#a8d8ff","#eaf6ff")+`<rect width="540" height="520" fill="#dfe7f2"/><rect x="30" y="120" width="480" height="260" rx="10" fill="#8fd0ff" stroke="#fff" stroke-width="12"/>`+cloud(110,200,.7,7,0)+cloud(360,170,.55,5,200)+
 [...Array(9).keys()].map(i=>`<rect x="${44+i*52}" y="${380-60-(i*37)%110}" width="42" height="${60+(i*37)%110}" fill="${["#5f7fb0","#7893c0","#4f6c9b"][i%3]}"/>`).join("")+`<path d="M270 120V380M30 250H510" stroke="#fff" stroke-width="8"/>`+
 A(0,300,{l:[34,700,0,120],sy:[10,4]},`<path d="M0 0L52 -12L0 -24L10 -12Z" fill="#fff" stroke="#9db4d8" stroke-width="2"/>`)+clk(450,70,34,1)+
 `<rect y="520" width="540" height="440" fill="#c5ced9"/><rect y="760" width="540" height="200" fill="#6d5a47"/><rect y="750" width="540" height="14" fill="#8a7358"/>`+
 `<rect x="60" y="640" width="190" height="110" rx="8" fill="#2a3042"/><rect x="72" y="652" width="166" height="86" rx="4" fill="#1d2a44"/>`+[0,1,2,3,4].map(i=>A(86,670+i*14,{o:[.2,1,1.4+i*.2,i/5]},`<rect width="${60+(i*29)%80}" height="6" rx="3" fill="#6fe0a0"/>`)).join("")+`<rect x="40" y="750" width="230" height="10" rx="5" fill="#3a4258"/>`+
 `<rect x="330" y="560" width="170" height="110" rx="6" fill="#fff" stroke="#8a93a6" stroke-width="6"/>`+[0,1,2,3].map(i=>A(358+i*38,650,{k:[.35,2.4+i*.3,i/4]},`<rect y="-70" width="24" height="70" rx="3" fill="${["#3b73ff","#f2b01e","#2ecc71","#e74c3c"][i]}" style="transform-origin:12px 70px"/>`)).join("")+
 `<rect x="380" y="790" width="60" height="56" rx="8" fill="#fff"/>`+steam(410,788)+plant(490,690)+dust(8),
clinic:()=>`<rect width="540" height="960" fill="#e4f6f4"/>`+`<rect y="430" width="540" height="90" fill="#bfe6e1"/>`+
 A(270,150,{s:[.08,1.6]},`<circle r="70" fill="#fff" stroke="#2bb3a3" stroke-width="8"/><path d="M-12 -40h24v28h28v24h-28v28h-24v-28h-28v-24h28z" fill="#e74c3c"/>`)+
 `<rect x="40" y="260" width="460" height="120" rx="14" fill="#0e2a30"/><path d="M52 320H130L150 280L175 358L200 300L215 320H330L350 270L378 360L400 320H490" fill="none" stroke="#4dffb0" stroke-width="5" stroke-linejoin="round" stroke-dasharray="150 590" class="ecg"/>`+
 A(0,0,{d:240},`<path d="M52 320H130L150 280L175 358L200 300L215 320H330L350 270L378 360L400 320H490" fill="none" stroke="#4dffb0" stroke-width="6" stroke-linejoin="round" stroke-dasharray="120 610" />`)+
 [...Array(6).keys()].map(i=>A(40+i*90,400,{ly:[-22,520,i*70,0],sx:[8,3,i/5],o:[.1,.6,4,i/6]},`<path d="M-8 -3h6v-6h4v6h6v4h-6v6h-4v-6h-6z" fill="#2bb3a3"/>`)).join("")+
 `<rect y="520" width="540" height="440" fill="#cfd9dc"/><rect y="780" width="540" height="180" fill="#2bb3a3"/>`+
 A(90,690,{r:[3,5]},`<path d="M0 0H-6V-110" stroke="#aaa" stroke-width="6" fill="none"/>`)+plant(470,700,"#3f9a5b")+
 `<rect x="40" y="800" width="130" height="90" rx="10" fill="#fff"/><path d="M60 845h90M105 820v50" stroke="#e74c3c" stroke-width="12"/>`+dust(8),
station:()=>sky("#ff9a6b","#ffe3b0")+A(150,330,{s:[.04,5]},`<circle r="70" fill="#ffd98a" opacity=".8"/>`)+cloud(90,110,1,8,0,"#ffe9d6")+cloud(380,160,.8,5,300,"#ffe9d6")+
 `<path d="M0 420L40 370L70 400L120 330L160 390L220 350L260 410L330 340L380 400L430 360L480 410L540 380V520H0Z" fill="#6c5b8f" opacity=".6"/>`+
 `<rect y="470" width="540" height="50" fill="#9aa0ad"/><rect y="508" width="540" height="12" fill="#f2c230"/>`+
 A(0,436,{l:[150,1600,0,700]},[...Array(7).keys()].map(i=>`<rect x="${i*150}" y="-86" width="142" height="86" rx="12" fill="${i%3?"#e8ecf4":"#3b73ff"}"/><rect x="${i*150+12}" y="-72" width="38" height="34" rx="4" fill="#7fb5e6"/><rect x="${i*150+60}" y="-72" width="38" height="34" rx="4" fill="#7fb5e6"/><rect x="${i*150+106}" y="-72" width="26" height="34" rx="4" fill="#7fb5e6"/>`).join("")+`<circle cx="30" cy="4" r="9" fill="#333"/><circle cx="1000" cy="4" r="9" fill="#333"/>`)+
 clk(110,230,42,1)+`<rect x="320" y="200" width="170" height="70" rx="10" fill="#1b4fbf"/><text x="405" y="248" font-size="32" fill="#fff" text-anchor="middle" font-family="Inter" font-weight="700">PERRON 3</text>`+
 `<rect y="520" width="540" height="440" fill="#5a5f6b"/><rect y="800" width="540" height="40" fill="#3d414a"/>`+[...Array(10).keys()].map(i=>A(i*70,860,{l:[-60,700,0,60]},`<rect width="50" height="14" rx="3" fill="#6a4a2a"/>`)).join("")+`<rect y="830" width="540" height="7" fill="#c9ced8"/><rect y="880" width="540" height="7" fill="#c9ced8"/>`+
 bird(260,720,-25,0)+dust(6),
school:()=>`<rect width="540" height="960" fill="#f3e6c8"/>`+`<rect x="30" y="120" width="480" height="270" rx="12" fill="#2f5d4a" stroke="#a9763f" stroke-width="14"/>`+
 `<text x="90" y="230" font-size="86" fill="#fff" font-family="Inter" font-weight="700" opacity=".9">A B C</text><text x="90" y="330" font-size="60" fill="#ffe08a" font-family="Inter" font-weight="700" opacity=".9">1 + 1 = 2</text>`+
 A(430,300,{sx:[18,2.4],sy:[6,1.2]},`<path d="M0 0l30 -12" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`)+
 [..."ABCDEFGHIJ"].map((c,i)=>A(30+i*52,520,{ly:[-18-(i%3)*6,640,i*55,60],sx:[10,3+i%3,i/9],r:[14,3+i%2,i/9]},`<text font-size="${36+(i%3)*8}" font-weight="700" font-family="Inter" fill="${["#e74c3c","#3b73ff","#f2b01e","#2ecc71","#9b59b6"][i%5]}" opacity=".75" text-anchor="middle">${c}</text>`)).join("")+
 `<rect y="520" width="540" height="440" fill="#c79a62"/><rect y="770" width="540" height="190" fill="#8a5a2a"/>`+
 A(90,850,{r:[14,4]},`<circle r="48" fill="#3b82d8"/><path d="M-48 0H48M0 -48V48" stroke="#2a62a8" stroke-width="3"/><ellipse rx="22" ry="48" fill="none" stroke="#2a62a8" stroke-width="3"/><path d="M-30 -20Q-6 -34 8 -8Q-12 10 -30 4Z" fill="#6fcf7a"/>`)+
 `<rect x="190" y="790" width="190" height="24" rx="4" fill="#e74c3c"/><rect x="200" y="818" width="170" height="24" rx="4" fill="#3b73ff"/><rect x="195" y="846" width="180" height="24" rx="4" fill="#f2b01e"/>`+
 A(470,840,{r:[4,2.8]},`<rect x="-30" y="-10" width="60" height="70" rx="8" fill="#e9a23b"/><path d="M-14 -10l-6 -36M0 -10l2 -40M14 -10l8 -34" stroke="#3b73ff" stroke-width="8" stroke-linecap="round"/>`)+dust(6)
};
/* ---------- personagens ---------- */
const SK=[["#f6d0b0","#e6b891"],["#e8b48a","#d49a70"],["#c68a62","#ad7249"],["#8d5a3b","#744628"],["#f1c7a3","#dcae86"]],HR=["#2b1d14","#6b4226","#c9a05a","#1c1c1c","#8d8d8d","#a0522d"];
const hs=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h};
function person(k,name,g,hue){const h=hs(name),sk=SK[h%5],hr=HR[(h>>3)%6],sh=`hsl(${hue} 62% 46%)`,sh2=`hsl(${hue} 62% 36%)`,fem=g==="f",glasses=!fem&&h%3==0||fem&&h%4==0,beard=!fem&&h%5<2,iris=["#5b8fd6","#4f9a68","#8a5a2d","#6b4a2a","#7a8aa6"][(h>>5)%5];
 const arm=(sx,sc)=>`<g transform="translate(${sx} 262) scale(${sc} 1)"><g class="up"><path d="M0 0V58" stroke="${sh}" stroke-width="30" stroke-linecap="round"/><g transform="translate(0 58)"><g class="fo"><path d="M0 0V54" stroke="${sh2}" stroke-width="25" stroke-linecap="round"/><circle cy="56" r="15" fill="${sk[0]}"/></g></g></g></g>`;
 return `<g class="px" id="P${k}"><g class="bd">
 ${fem?`<path d="M58 130Q44 250 62 300L198 300Q216 250 202 130Z" fill="${hr}"/>`:""}
 ${arm(52,1)}${arm(208,-1)}
 <path d="M16 332Q20 252 80 238L180 238Q240 252 244 332Z" fill="${sh}"/><path d="M16 332Q20 252 80 238L180 238Q240 252 244 332Z" fill="url(#sf${k})"/><path d="M60 300Q70 270 84 256M200 300Q190 270 176 256" stroke="#00000022" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M104 238L130 276L156 238Z" fill="${sk[1]}"/><path d="M96 240L130 284L164 240" fill="none" stroke="${sh2}" stroke-width="7" stroke-linejoin="round"/>
 <rect x="112" y="190" width="36" height="56" fill="${sk[1]}"/>
 <g class="hd"><circle cx="67" cy="142" r="12" fill="${sk[0]}"/><circle cx="193" cy="142" r="12" fill="${sk[0]}"/>
 <ellipse cx="130" cy="136" rx="64" ry="72" fill="${sk[0]}"/><ellipse cx="130" cy="136" rx="64" ry="72" fill="url(#hl${k})"/><ellipse cx="130" cy="136" rx="64" ry="72" fill="url(#sd${k})"/>
 ${beard?`<path d="M68 150Q70 214 130 214Q190 214 192 150Q180 190 130 190Q80 190 68 150Z" fill="${hr}"/>`:""}
 <path d="${fem?"M62 138Q54 52 130 52Q206 52 198 138Q196 96 160 84Q110 112 70 98Q64 112 62 138Z":"M64 124Q58 56 130 54Q202 56 196 124Q186 88 130 86Q76 88 64 124Z"}" fill="${hr}"/><path d="M84 92Q130 70 176 92" stroke="#ffffff" stroke-opacity=".22" stroke-width="7" fill="none" stroke-linecap="round"/>
 <circle cx="88" cy="172" r="11" fill="#ff7a7a" opacity=".28"/><circle cx="172" cy="172" r="11" fill="#ff7a7a" opacity=".28"/>
 ${[102,158].map((x,i)=>`<g class="ey${i}"><ellipse cx="${x}" cy="140" rx="13" ry="15" fill="#fff"/><g class="pu${i}"><circle cx="${x}" cy="141" r="10.5" fill="${iris}"/><circle cx="${x}" cy="141" r="10.5" fill="url(#ir)" /><circle cx="${x}" cy="141" r="5.6" fill="#140b08"/></g>${fem?`<path d="M${x-14} 132Q${x} 122 ${x+14} 132" stroke="#1a1110" stroke-width="3.6" fill="none" stroke-linecap="round"/>`:""}<circle cx="${x+2}" cy="137" r="2.2" fill="#fff"/></g><path class="br${i}" d="M${x-14} 117Q${x} 108 ${x+14} 117" stroke="${hr}" stroke-width="6" fill="none" stroke-linecap="round"/>`).join("")}
 <path d="M130 150Q121 168 131 171" stroke="${sk[1]}" stroke-width="4" fill="none" stroke-linecap="round"/>
 ${glasses?`<g fill="#ffffff22" stroke="#2a2a35" stroke-width="4"><circle cx="102" cy="140" r="20"/><circle cx="158" cy="140" r="20"/><path d="M122 138h16"/></g>`:""}
 <g class="mo" transform="translate(130 190)"><path class="mc" d="M-16 0Q0 11 16 0" stroke="#a84848" stroke-width="5" fill="none" stroke-linecap="round"/><g class="mop" style="display:none"><path class="mp" fill="#4a1218" stroke="#7a2a2a" stroke-width="3" stroke-linejoin="round"/><ellipse class="tg" fill="#e86a7a"/></g></g>
 </g></g></g>`}
const CH=[];let CFG=null;const R=(e,q)=>e.querySelector(q);
function setup(cfg){CFG=cfg;const f=document.getElementById("f");ANS=[];CH.length=0;
 f.innerHTML=`<svg id="bg" width="540" height="960" viewBox="0 0 540 960">${(TH[cfg.theme]||TH.street)()}</svg><svg id="cs" width="540" height="960" viewBox="0 0 540 960"><defs><radialGradient id="ir" cx=".5" cy=".5" r=".5"><stop offset=".55" stop-color="#0000"/><stop offset="1" stop-color="#0007"/></radialGradient>${cfg.who.slice(0,2).map((n,k)=>`<radialGradient id="hl${k}" cx=".34" cy=".26" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></radialGradient><linearGradient id="sd${k}" x1="0" y1=".2" x2="1" y2="1"><stop offset=".55" stop-color="#6a3a20" stop-opacity="0"/><stop offset="1" stop-color="#6a3a20" stop-opacity=".28"/></linearGradient><linearGradient id="sf${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>`).join("")}</defs><ellipse id="gl0" cx="140" cy="360" rx="150" ry="190" fill="#fff" opacity="0"/><ellipse id="gl1" cx="400" cy="360" rx="150" ry="190" fill="#fff" opacity="0"/>${cfg.who.slice(0,2).map((n,k)=>person(k,n,cfg.g[k],(cfg.h+k*150)%360)).join("")}<g id="cf"></g></svg><div id="hz"></div><div id="vg"></div><div id="scr"></div><div class="top"><div class="brand"><i></i>Holandês na Prática</div><div id="tg"></div></div><div id="em"></div><div id="ov"></div><div id="hud"></div>`;
 document.getElementById("tg").textContent=cfg.tag||"";
 ANS=[...f.querySelectorAll(".an")];ANS.forEach(e=>{e._b=e.dataset.b.split(",").map(Number);e._m=JSON.parse(e.dataset.m)});
 const cf=document.getElementById("cf");let h="";for(let i=0;i<34;i++)h+=`<rect class="cc" width="10" height="16" rx="2" fill="${["#ff5a5f","#ffd23f","#3bceac","#4d8bff","#fff"][i%5]}"/>`;cf.innerHTML=h;
 cfg.who.slice(0,2).forEach((n,k)=>{const e=document.getElementById("P"+k);CH[k]={e,bd:R(e,".bd"),hd:R(e,".hd"),pu:[R(e,".pu0"),R(e,".pu1")],ey:[R(e,".ey0"),R(e,".ey1")],br:[R(e,".br0"),R(e,".br1")],up:[...e.querySelectorAll(".up")],fo:[...e.querySelectorAll(".fo")],mc:R(e,".mc"),mop:R(e,".mop"),mp:R(e,".mp"),tg:R(e,".tg"),act:0,a:[[6,4],[6,4]],m:0,gl:document.getElementById("gl"+k)}});
 CUR.key="";CUR.em="";}
const CUR={};
function updChar(k,s){const c=CH[k];if(!c)return;const t=s.t,n=Math.min(2,s.who.length),ph=s.ph,sp=(ph==="talk"||ph==="rep")&&s.sp===k;
 const cx=n===1?270:(k?400:140),e=eo((t-.15-k*.3)/.7),dx=(k?1:-1)*(1-e)*330;
 const tgt=ph==="intro"||ph==="end"?.6:sp?1:0;c.act+=(tgt-c.act)*.35;
 const mt=sp?s.m:0;c.m+=(mt-c.m)*.7;const m=c.m,ac=c.act;
 let jump=ph==="end"?Math.abs(Math.sin(t*7+k*1.3))*26:0;
 const bob=Math.sin(t*1.9+k)*2.2+Math.sin(t*3.8)*.8*ac;
 const scl=1.04+.035*ac;
 c.e.setAttribute("transform",`translate(${(cx+dx).toFixed(1)} ${(522+bob-jump).toFixed(1)}) scale(${scl.toFixed(3)}) translate(-130 -332)`);
 // cabeça
 const nod=sp?Math.sin(t*5.2)*2.2*m+Math.sin(t*2.4)*1.2:(ph==="rep"?Math.sin(t*2.1+k)*3:Math.sin(t*2.6+k*2)*4.2*(1-ac)+(s.hn?Math.sin((t-s.hn)*9)*5*Math.exp(-(t-s.hn)*2.5):0));
 const tilt=(sp?Math.sin(t*1.7)*3:Math.sin(t*1.3+k)*2)+(ph==="end"?Math.sin(t*5+k)*6:0);
 c.hd.setAttribute("transform",`rotate(${tilt.toFixed(2)} 130 215) translate(0 ${(nod*.8).toFixed(2)})`);
 // olhar e piscar
 const dir=k?-1:1;let lx=sp?dir*2.5:dir*4.5,ly=sp?2:0;if(ph==="rep"||ph==="intro"||ph==="end"){lx=0;ly=1}
 const bt=md(t+k*1.37,3.6),bl=bt<.14?Math.sin(bt/.14*Math.PI):0,ey=1-.94*bl;
 for(let i=0;i<2;i++){const x=i?158:102;c.pu[i].setAttribute("transform",`translate(${lx} ${ly})`);c.ey[i].setAttribute("transform",`translate(0 140) scale(1 ${ey.toFixed(3)}) translate(0 -140)`);
  c.br[i].setAttribute("transform",`translate(0 ${(-(m*5+(s.em?6:0)+(ph==="end"?6:0))).toFixed(1)})`)}
 // boca
 const sm=ph==="end"||ph==="intro"?1:0;
 if(m>.07){c.mc.style.display="none";c.mop.style.display="";const w=15+8*m,h=4+26*m;c.mp.setAttribute("d",`M${-w} 0Q0 -4 ${w} 0Q${w*.8} ${h} 0 ${h+2}Q${-w*.8} ${h} ${-w} 0Z`);c.tg.setAttribute("cx",0);c.tg.setAttribute("cy",h*.78);c.tg.setAttribute("rx",w*.5);c.tg.setAttribute("ry",Math.max(1,h*.22))}
 else{c.mc.style.display="";c.mop.style.display="none";c.mc.setAttribute("d",sm||c.act>.5?"M-20 -2Q0 18 20 -2":"M-16 0Q0 11 16 0")}
 // braços
 let L=[6,4],Rr=[6,4];
 if(ph==="intro"){Rr=[168+Math.sin(t*3)*4,24*Math.sin(t*11+k)];L=[6,4]}
 else if(ph==="end"){Rr=[172+Math.sin(t*9+k)*8,14*Math.sin(t*9)];L=[172+Math.sin(t*9+1+k)*8,14*Math.sin(t*9+2)]}
 else if(sp){const g=m>.05?1:.5;Rr=[-14+10*Math.sin(t*3.3+k)*g,128+(s.em?34:22)*Math.sin(t*5.1+k)*g];L=[6,4]}
 else if(ph==="rep"&&!sp&&s.pz){L=[6,4];Rr=[-6,118+10*Math.sin(t*4)]}
 const tg=[L,Rr];for(let i=0;i<2;i++){c.a[i][0]+=(tg[i][0]-c.a[i][0])*.4;c.a[i][1]+=(tg[i][1]-c.a[i][1])*.4;c.up[i].setAttribute("transform",`rotate(${c.a[i][0].toFixed(1)})`);c.fo[i].setAttribute("transform",`rotate(${c.a[i][1].toFixed(1)})`)}
 c.gl.setAttribute("opacity",(ac*.16*(1+.25*Math.sin(t*6))).toFixed(3));c.gl.setAttribute("cx",cx);}
function conf(t,on){const cs=document.querySelectorAll("#cf .cc");cs.forEach((r,i)=>{if(!on){r.setAttribute("opacity",0);return}
 const x=md(i*61+Math.sin(t*2+i)*30,540),y=md((t-2.6*0)*140*(.6+i%4*.25)+i*53,980)-20;r.setAttribute("transform",`translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${(t*180*(1+i%3)+i*40)%360})`);r.setAttribute("opacity",1)})}
var TH_RX=[["clinic", "dokter|ziek|pijn|apotheek|gezond|ziekenhuis|tandarts|arts\\b"], ["cafe", "café|restaurant|bestel|koffie|ober\\b|menu|eten|drinken|bier|rekening|kelner|lekker"], ["shop", "winkel|supermarkt|kopen|boodschap|prijs|markt|kassa|bakker|euro|betalen"], ["station", "trein|station|bus\\b|tram|reis|vliegtuig|luchthaven|ticket|taxi|hotel|vertrek|perron"], ["office", "werk|kantoor|vergadering|baas|collega|sollicit|bedrijf|presentatie|computer|e-mail|telefoon|afspraak"], ["school", "school|leer|\\bles\\b|student|taal|boek|universiteit|bibliotheek|cursus"], ["home", "huis|woon|familie|buur|keuken|kamer|thuis|moeder|vader|kinder|huur|slaap"]],FEM=["Ana", "Assistente", "Bakker", "Balie", "Bibliothecaris", "Caixa", "Candidata", "Cliente", "Kapper", "Kassa", "Lisa", "Mevrouw Peeters", "Oma", "Receptie", "Receptionist", "Secretaresse", "Transeunte"],MAS=["Agent", "Baas", "Buurman", "Chauffeur", "Docent", "Dokter", "Empregado", "Entrevistador", "Funcionário", "Jan", "Leraar", "Monteur", "Ober", "Paciente", "Peeters", "Tandarts", "Taxichauffeur", "Tom", "Turista"];
function themeOf(t){t=String(t).toLowerCase();for(var i=0;i<TH_RX.length;i++){if(new RegExp(TH_RX[i][1]).test(t))return TH_RX[i][0]}return"street"}
function genders(w){var g=w.slice(0,2).map(function(n){return FEM.indexOf(n)>=0?"f":MAS.indexOf(n)>=0?"m":null});if(g[0]==null&&(g.length<2||g[1]==null))g[0]="m";if(g[0]==null)g[0]=g[1]=="m"?"f":"m";if(g.length>1&&g[1]==null)g[1]=g[0]=="m"?"f":"m";return g}
function mount(el,cfg){el.id="f";el.classList.add("s3");var tg=document.getElementById("tg");cfg.g=cfg.g||genders(cfg.who);setup(cfg)}
function tick(s){anim(s.t);updChar(0,s);updChar(1,s);conf(s.t,s.ph==="end");var em=document.getElementById("em");if(!em)return;
 if(s.em){var age=s.ea,sc=ob(age/.35),px=s.who.length===1?195:(s.sp===0?175:215);em.style.left=px+"px";em.style.top=(138+Math.sin(s.t*4)*5)+"px";em.style.opacity=cl(age/.12);em.style.transform="scale("+sc.toFixed(3)+")";if(CUR.em!==s.em+s.emw){CUR.em=s.em+s.emw;em.innerHTML='<div class="e">'+s.em+'</div><small>'+E(s.emw)+'</small>'}}
 else{em.style.opacity=0;CUR.em=""}}
window.Scene3D={mount:mount,tick:tick,themeOf:themeOf,genders:genders};
})();
