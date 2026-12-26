/* icons.js — conjunto de ícones SVG (traço) em azulejos coloridos por secção; substitui os emojis dos separadores. */
(function(){
var P={
"Curso":"M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2zM22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z",
"Percurso":"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14",
"Professor":"M3 14v-2a9 9 0 0 1 18 0v2M3 14h3a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2zM21 14h-3a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h1a2 2 0 0 0 2-2z",
"Áudio":"M11 5 6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13",
"Leitura":"M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5",
"Nível":"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
"Modo áudio":"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM10 8l6 4-6 4z",
"Temas":"M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z",
"Cartões":"M12 2 2 7l10 5 10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
"Imagens":"M3 3h18v18H3zM8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM21 15l-5-5L5 21",
"Lacunas":"M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z",
"Fala":"M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2M12 19v3",
"Vozes":"M2 10v3M6 6v11M10 3v18M14 8v8M18 5v14M22 10v3",
"Conversa":"M21 11.5a8.4 8.4 0 0 1-9 8.4 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.7A8.4 8.4 0 1 1 21 11.5z",
"Ditado":"M2 6h20v12H2zM6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10",
"Exercícios":"M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11",
"Quiz":"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01",
"Pares":"M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7",
"Vocabulário":"M4 19.5V5a2 2 0 0 1 2-2h14v18H6a2 2 0 0 1-2-1.5zM8 7h8M8 11h8",
"Dicionário":"M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3",
"Diálogos":"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2zM8 9h8M8 13h5",
"Gramática":"M4 7V4h16v3M9 20h6M12 4v16",
"Pronúncia":"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01",
"Guia":"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM16.2 7.8l-2.1 6.3-6.3 2.1 2.1-6.3z",
"Essenciais":"M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.9L12 17.8 5.8 21.1 7 14.2 2 9.3l6.9-1z",
"Belga":"M4 22V4M4 4h13l-2 4 2 4H4",
"Vídeos":"M3 5h18v14H3zM10 9l5 3-5 3z",
"Painel":"M4 20V10M10 20V4M16 20v-7M22 20H2"
};
var H={Aprender:222,Praticar:28,Consultar:172,Progresso:272};
function svg(d){return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>'}
Object.keys(P).forEach(function(t){var s=typeof secOf==="function"?secOf(t):null;ICO[t]='<span class="ico" style="--h:'+(H[s]||222)+'">'+svg(P[t])+'</span>'});
function logo(){var e=document.querySelector(".top>span");if(e&&!e.dataset.lg){e.dataset.lg=1;e.className="logo";e.removeAttribute("style");e.innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="lgg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2f6bff"/><stop offset="1" stop-color="#0b1b44"/></linearGradient></defs><rect width="32" height="32" rx="9" fill="url(#lgg)"/><path d="M8 11a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-6l-5 4v-4a3 3 0 0 1-2-3z" fill="#fff"/><rect x="11" y="12" width="3" height="5" rx="1.5" fill="#111"/><rect x="14.5" y="12" width="3" height="5" rx="1.5" fill="#f2b01e"/><rect x="18" y="12" width="3" height="5" rx="1.5" fill="#c8102e"/></svg>'}}
logo();document.addEventListener("DOMContentLoaded",logo);setTimeout(logo,300);
})();
