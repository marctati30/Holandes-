const V="holandes-7b450c5e";
const FILES=["./","./index.html","./i18n.js","./extra.js","./jogo.js","./voz.js","./lang.js","./wrd.js","./icons.js","./data/ui.json","./data/cont.json","./data/tr.json","./manifest.webmanifest","./data/vocab.json","./data/grammar.json","./data/sounds.json","./data/dialogues.json","./data/fonetica.json","./data/essenciais.json","./data/guia.json","./data/belga.json","./data/curso.json","./data/fr.json","./data/imagens.json","./data/lex_br.json","./icons/icon.svg","./icons/icon-180.png","./icons/icon-192.png","./icons/icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put(e.request,c));return n}).catch(()=>caches.match("./index.html"))))});
