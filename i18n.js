/* i18n.js — idioma de estudo: "pt" (português do Brasil) ou "fr" (français).
   - D: dicionário exato  chave (texto original em português de Portugal) -> [pt-BR, fr]
   - PT: padrões com números/variáveis
   - LEX: regras PT-PT -> PT-BR (data/lex_br.json, partilhadas com os geradores de áudio)
   Tudo o que não tem tradução cai para português do Brasil. */
(function(){
"use strict";
var KEY="hnp_lang",L=null;
var TG="nl";
try{L=localStorage.getItem(KEY);TG=localStorage.getItem("hnp_tgt")||"nl"}catch(e){}
var LANGS={pt:"pt-BR",fr:"fr-FR",en:"en-GB",es:"es-ES",it:"it-IT",de:"de-DE",nl:"nl-BE"};
if(!LANGS[L])L=null;
if(!LANGS[TG]||TG===L)TG=(L==="nl"?"en":"nl");
var LF=L==="fr",NEWL=L==="en"||L==="es"||L==="it"||L==="de"||L==="nl",NIDX={en:0,es:1,it:2,de:3,nl:4},UIX=null,CONT=null;
function nrm(s){return s.replace(/\d+/g,"#")}
function ux(t,base){
  if(!UIX)return base;
  var ds=t.match(/\d+/g)||[],k=nrm(base),e=UIX[k]||UIX[nrm(t)],th=null;
  if(!e){var m=/^(🔒 )?(.+?)( \d+)?$/.exec(base);if(m&&UIX[m[2]]){e=UIX[m[2]];return(m[1]||"")+e[NIDX[L]]+(m[3]||"")}var c=CONT&&NIDX[L]<4&&CONT[t.trim()];return c&&c[NIDX[L]]?c[NIDX[L]]:base}
  var r=e[NIDX[L]];if(!r)return base;var i=0;return r.replace(/#/g,function(){return ds[i]!==undefined?ds[i++]:"#"})
}
function setUIX(j){UIX=j;cache.clear()}
function setCONT(j){CONT=j;cache.clear()}
var LEX=[],EXA={},cache=new Map();
var LET="A-Za-zÀ-ÿ";
function esc(s){return s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}
function cap(src,dst){return src.charAt(0)!==src.charAt(0).toLowerCase()&&src.charAt(0)===src.charAt(0).toUpperCase()?dst.charAt(0).toUpperCase()+dst.slice(1):dst}
function setLex(j){
  EXA=j.exatas||{};
  LEX=(j.pares||[]).slice().sort(function(a,b){return b[0].length-a[0].length}).map(function(p){
    return{re:new RegExp("(^|[^"+LET+"-])("+esc(p[0])+")(?![A-Za-zÀ-ÿ])","gi"),to:p[1]}});
  cache.clear();
}
function lex(s){
  if(!s||!LEX.length)return s;
  var k=s.trim().toLowerCase();
  if(EXA[k]!==undefined)return cap(s.trim(),EXA[k]);
  for(var i=0;i<LEX.length;i++){var r=LEX[i];s=s.replace(r.re,function(m,a,w){return a+cap(w,r.to)})}
  s=s.replace(/(^|[^A-Za-zÀ-ÿ])(estou|estás|está|estamos|estão) a ([a-zà-ÿ]+)(ar|er|ir)(?![A-Za-zÀ-ÿ])/gi,function(m,a,v,st,t){return a+v+" "+st+({ar:"ando",er:"endo",ir:"indo"})[t.toLowerCase()]});
  return s;
}
/* pronúncia: aproximação em português -> aproximação para francófonos (automática, aproximada) */
function frp2(p){
  if(!p)return p;
  p=p.replace(/êu/g,"\u0002").replace(/ou|au/g,"\u0004").replace(/ü|û/g,"\u0001").replace(/ú|u/g,"ou").replace(/\u0001/g,"u");
  p=p.replace(/ê/g,"\u0003").replace(/é/g,"è").replace(/\u0003/g,"é").replace(/\u0002/g,"eui").replace(/\u0004/g,"aou");
  return p.replace(/â/g,"eu").replace(/á/g,"a").replace(/ó/g,"o").replace(/[íî]/g,"i").replace(/ý/g,"i").replace(/rh/g,"kh");
}
var D={},PT=[];
function A(k,br,fr){D[k]=[br,fr]}
function P(re,br,fr){PT.push([re,br,fr])}
/* ---------- abas e navegação ---------- */
A("Para rever",null,"À revoir");A("Novas hoje",null,"Nouvelles aujourd’hui");A("Retenção estimada",null,"Rétention estimée");A("Difícil",null,"Difficile");A("Bom",null,"Bien");A("Fácil",null,"Facile");A("Mais novas",null,"Plus de nouvelles");A("Mapa de fluência",null,"Carte de fluidité");A("Nível estimado",null,"Niveau estimé");A("Palavras dominadas",null,"Mots maîtrisés");A("Faltam",null,"Il manque");A("palavras para",null,"mots pour");A("Proteção de sequência",null,"Protection de série");A("ganhe uma a cada semana de sequência.",null,"gagnez-en une chaque semaine de série.");A("Estimativa pelas palavras dominadas; não substitui exame oficial.",null,"Estimation selon les mots maîtrisés ; ne remplace pas un examen officiel.");A("Revisão inteligente",null,"Révision intelligente");A("Interlocutores",null,"Interlocuteurs");A("Nota",null,"Note");A("Modo áudio",null,"Mode audio");A("Vídeo interativo",null,"Vidéo interactive");A("Temas",null,"Thèmes");A("Ditado",null,"Dictée");A("Aventuras",null,"Aventures");A("Bem-vindo de volta",null,"Bon retour");A("etapas concluídas",null,"étapes terminées");
A("Início",null,"Accueil");A("Curso",null,"Cours");A("Percurso",null,"Parcours");A("Professor",null,"Professeur");A("Áudio",null,"Audio");
A("Painel",null,"Tableau de bord");A("Essenciais",null,"Essentiels");A("Guia",null,"Guide");A("Vídeos",null,"Vidéos");A("Belga",null,"Belge");
A("Vocabulário",null,"Vocabulaire");A("Dicionário",null,"Dictionnaire");A("Cartões",null,"Cartes");A("Exercícios",null,"Exercices");A("Quiz",null,"Quiz");
A("Pares",null,"Paires");A("Diálogos",null,"Dialogues");A("Gramática",null,"Grammaire");A("Pronúncia",null,"Prononciation");
A("Mais",null,"Plus");A("Aprender",null,"Apprendre");A("Praticar",null,"S’entraîner");A("Consultar",null,"Consulter");A("Meu progresso",null,"Ma progression");
A("A carregar…","Carregando…","Chargement…");
/* ---------- início ---------- */
A("Aprenda neerlandês da Bélgica, passo a passo.",null,"Apprends le néerlandais de Belgique, pas à pas.");
A("Neerlandês da Bélgica",null,"Néerlandais de Belgique");
A("Continuar a aprender",null,"Continuer à apprendre");
A("Palavra do dia",null,"Mot du jour");
A("Meta de hoje",null,"Objectif du jour");
A("Toque numa seção para começar.",null,"Touche une section pour commencer.");
A("Idioma",null,"Langue");
A("Escolha o seu idioma",null,"Choisis ta langue");
A("Vou aprender neerlandês da Bélgica a partir do…",null,"Je veux apprendre le néerlandais de Belgique à partir du…");
A("Português (Brasil)",null,"Portugais (Brésil)");A("Français",null,"Français");
A("Cursos, áudio, exercícios e jogos, tudo no seu celular.",null,"Cours, audio, exercices et jeux, tout sur ton téléphone.");
A("Hoje: continue a lição",null,"Aujourd’hui : continue la leçon");
P(/^Hoje: lição (\d+)( \+ onda ativa da lição (\d+))?\.$/,function(m){return"Hoje: lição "+m[1]+(m[3]?" + onda ativa da lição "+m[3]:"")+"."},function(m){return"Aujourd’hui : leçon "+m[1]+(m[3]?" + vague active de la leçon "+m[3]:"")+"."});
A("Curso concluído: continua a rever as lições.","Curso concluído: continue revisando as lições.","Cours terminé : continue à réviser les leçons.");
P(/^Continuar: lição (\d+)$/,null,"Continuer : leçon $1");P(/^Rever a lição (\d+)$/,"Revisar a lição $1","Revoir la leçon $1");
/* ---------- painel ---------- */
A("Meta de hoje:",null,"Objectif du jour :");P(/^(\d+)\/(\d+) respostas$/,null,"$1/$2 réponses");
A("Objetivo diário",null,"Objectif quotidien");P(/^palavras aprendidas de (\d+)$/,null,"mots appris sur $1");
A("(base atual abaixo da meta de 3.000)",null,"(base actuelle sous l’objectif de 3 000)");
A("Erros por rever:","Erros para revisar:","Erreurs à revoir :");A("Rever erros","Revisar erros","Revoir les erreurs");
A("Continuar onde parei","Continuar de onde parei","Reprendre où j’en étais");A("Histórico",null,"Historique");A("Ainda vazio.",null,"Encore vide.");
A("Exportar progresso (JSON)",null,"Exporter la progression (JSON)");A("Importar",null,"Importer");A("Apagar progresso",null,"Effacer la progression");
A("Apagar todo o progresso?",null,"Effacer toute la progression ?");A("Ficheiro inválido.","Arquivo inválido.","Fichier invalide.");
/* ---------- vocabulário / níveis ---------- */
P(/^(\d+) entradas neste nível$/,null,"$1 entrées à ce niveau");P(/^(\d+) no total$/,null,"$1 au total");
A("Todos os temas",null,"Tous les thèmes");A("Todas as categorias",null,"Toutes les catégories");A("★ Favoritos",null,"★ Favoris");
A("Pesquisar em todo o vocabulário…",null,"Rechercher dans tout le vocabulaire…");A("Sem resultados.",null,"Aucun résultat.");
A("Ouvir",null,"Écouter");A("Ouvir frase",null,"Écouter la phrase");A("Resposta:",null,"Réponse :");
P(/^🔒 (.*)$/,null,function(m){return"🔒 "+tr(m[1])});
/* ---------- cartões ---------- */
P(/^nova: (\d+)$/,"novas: $1","nouvelles : $1");P(/^em aprendizagem: (\d+)$/,"aprendendo: $1","en apprentissage : $1");
P(/^conhecida: (\d+)$/,"conhecidas: $1","connues : $1");P(/^a rever: (\d+)$/,"para revisar: $1","à revoir : $1");
A("toca para ver a tradução","toque para ver a tradução","touche pour voir la traduction");
A("Errei",null,"Raté");A("Acertei",null,"Réussi");A("🔊 Ouvir",null,"🔊 Écouter");
A("Ouvir → ler a pronúncia → repetir em voz alta → ver a tradução → repetir sem consultar. A aplicação não avalia a tua pronúncia.",
  "Ouvir → ler a pronúncia → repetir em voz alta → ver a tradução → repetir sem consultar. O aplicativo não avalia a sua pronúncia.",
  "Écouter → lire la prononciation → répéter à voix haute → voir la traduction → répéter sans regarder. L’application n’évalue pas ta prononciation.");
A("Nada para rever agora neste filtro. Volta mais tarde ou escolhe outro nível.","Nada para revisar agora neste filtro. Volte mais tarde ou escolha outro nível.","Rien à revoir pour l’instant avec ce filtre. Reviens plus tard ou choisis un autre niveau.");
/* ---------- exercícios ---------- */
A("Sessão de 10 perguntas: escolha múltipla, tradução escrita e ordenar palavras, com correção automática.","Sessão de 10 perguntas: múltipla escolha, tradução escrita e ordenação de palavras, com correção automática.","Séance de 10 questions : choix multiple, traduction écrite et mots à remettre en ordre, avec correction automatique.");
A("Começar",null,"Commencer");P(/^Só os meus erros \((\d+)\)$/,"Só os meus erros ($1)","Seulement mes erreurs ($1)");
P(/^Pergunta (\d+)\/(\d+)$/,null,"Question $1/$2");P(/^Pergunta (\d+)\/(\d+) · certas: (\d+) · sequência: (\d+)$/,null,"Question $1/$2 · bonnes : $3 · série : $4");
A("Qual é a tradução?",null,"Quelle est la traduction ?");
A("Escreve em neerlandês (artigo opcional)","Escreva em neerlandês (artigo opcional)","Écris en néerlandais (article facultatif)");
A("Escreve em neerlandês","Escreva em neerlandês","Écris en néerlandais");
A("Verificar",null,"Vérifier");P(/^Ordena a frase: (.*)$/,"Ordene a frase: $1","Remets la phrase dans l’ordre : $1");
A("Ordena a frase em neerlandês:","Ordene a frase em neerlandês:","Remets la phrase en néerlandais dans l’ordre :");
A("Limpar",null,"Effacer");A("Correto!",null,"Correct !");A("Não está certo.",null,"Ce n’est pas correct.");
A("Seguinte",null,"Suivant");A("Seguinte ▶",null,"Suivant ▶");A("◀ Anterior",null,"◀ Précédent");A("Repetir",null,"Répéter");A("Sair",null,"Quitter");
P(/^(\d+)\/(\d+) certas$/,"$1/$2 certas","$1/$2 bonnes réponses");
A("Sem palavras disponíveis.",null,"Aucun mot disponible.");A("Poucas palavras neste nível.",null,"Trop peu de mots à ce niveau.");
/* ---------- quiz ---------- */
A("Modo quiz",null,"Mode quiz");A("Tipo de pergunta",null,"Type de question");A("NL → PT",null,"NL → FR");A("PT → NL",null,"FR → NL");A("Palavras",null,"Mots");
P(/^Nível (A1|A2|B1|B2|C1)$/,null,"Niveau $1");A("Todos os níveis",null,"Tous les niveaux");A("Começar (10 perguntas)",null,"Commencer (10 questions)");
P(/^Melhor pontuação: (\d+)\/10$/,null,"Meilleur score : $1/10");P(/^Melhor sequência: (\d+)$/,null,"Meilleure série : $1");
A("Como se diz em neerlandês?",null,"Comment dit-on en néerlandais ?");A("O que ouviste?","O que você ouviu?","Qu’as-tu entendu ?");A("🔊 Ouvir a palavra",null,"🔊 Écouter le mot");
A("Ver resultado",null,"Voir le résultat");A("Sem erros. 🎉",null,"Aucune erreur. 🎉");A("A rever:","Para revisar:","À revoir :");A("Jogar de novo",null,"Rejouer");
A("Praticar erros",null,"S’entraîner sur les erreurs");
/* ---------- dicionário / pares ---------- */
A("Pesquisar em neerlandês ou português…",null,"Rechercher en néerlandais ou en français…");
P(/^Escreve uma palavra em neerlandês ou português, ou escolhe uma letra\. O dicionário tem (\d+) entradas, com acentos e artigos ignorados na pesquisa\.$/,"Escreva uma palavra em neerlandês ou português, ou escolha uma letra. O dicionário tem $1 entradas, e a pesquisa ignora acentos e artigos.","Écris un mot en néerlandais ou en français, ou choisis une lettre. Le dictionnaire compte $1 entrées ; la recherche ignore les accents et les articles.");
P(/^(\d+) resultado\(s\)( \(a mostrar 80\))?$/,null,function(m){return m[1]+" résultat(s)"+(m[2]?" (80 affichés)":"")});
A("Associação de pares",null,"Association de paires");
P(/^Toca numa palavra em neerlandês e depois na tradução certa\. Cada rodada tem 6 pares do nível (\w+)\.$/,"Toque numa palavra em neerlandês e depois na tradução certa. Cada rodada tem 6 pares do nível $1.","Touche un mot néerlandais puis sa traduction. Chaque manche contient 6 paires du niveau $1.");
P(/^Pares feitos: (\d+)\/(\d+)$/,null,"Paires faites : $1/$2");P(/^erros: (\d+)$/,null,"erreurs : $1");
A("Rodada completa!",null,"Manche terminée !");P(/^Tentativas erradas: (\d+)$/,null,"Tentatives ratées : $1");A("Nova rodada",null,"Nouvelle manche");
A("Escolhe primeiro a palavra em neerlandês (ouves a pronúncia) e depois a tradução.","Escolha primeiro a palavra em neerlandês (você ouve a pronúncia) e depois a tradução.","Choisis d’abord le mot néerlandais (tu entends la prononciation), puis sa traduction.");
/* ---------- essenciais / guia / belga ---------- */
A("Palavras mais usadas",null,"Mots les plus utilisés");A("Frases mais usadas",null,"Phrases les plus utilisées");A("Dicas",null,"Conseils");
A("Guia mental",null,"Guide mental");
A("Um mapa simples de como o neerlandês funciona. Lê uma secção de cada vez e repete os exemplos em voz alta.","Um mapa simples de como o neerlandês funciona. Leia uma seção de cada vez e repita os exemplos em voz alta.","Une carte simple du fonctionnement du néerlandais. Lis une section à la fois et répète les exemples à voix haute.");
A("🇧🇪 Neerlandês da Bélgica (Flandres)",null,"🇧🇪 Néerlandais de Belgique (Flandre)");
A("O curso usa o neerlandês padrão, com as variantes belgas assinaladas. Aqui ficam as diferenças principais.","O curso usa o neerlandês padrão, com as variantes belgas assinaladas. Aqui estão as principais diferenças.","Le cours utilise le néerlandais standard, avec les variantes belges signalées. Voici les différences principales.");
A("Português · Países Baixos · Flandres",null,"Français · Pays-Bas · Flandre");A("Expressões flamengas",null,"Expressions flamandes");
/* ---------- voz ---------- */
A("🔊 Velocidade:",null,"🔊 Vitesse :");A("Normal",null,"Normale");A("Devagar",null,"Lente");A("Muito devagar",null,"Très lente");
A("Melhor voz automática",null,"Meilleure voix automatique");A("▶ Testar",null,"▶ Tester");
A("Voz do neerlandês",null,"Voix du néerlandais");A("Voz do professor (português)",null,"Voix du professeur (français)");
A("Voz do professor",null,"Voix du professeur");A("⚙ Vozes",null,"⚙ Voix");
A("Sem voz neerlandesa neste aparelho: instale uma nas configurações de voz do sistema.",null,"Aucune voix néerlandaise sur cet appareil : installe-en une dans les réglages vocaux du système.");
A("Sem voz neerlandesa neste aparelho: instala uma nas definições de voz do sistema.","Sem voz neerlandesa neste aparelho: instale uma nas configurações de voz do sistema.","Aucune voix néerlandaise sur cet appareil : installe-en une dans les réglages vocaux du système.");
A("Para uma voz mais natural, baixe a versão Aprimorada ou Premium nas configurações de voz do aparelho.",null,"Pour une voix plus naturelle, télécharge la version Améliorée ou Premium dans les réglages vocaux de l’appareil.");
A("iPhone: Ajustes → Acessibilidade → Conteúdo Falado → Vozes. Escolha Português (Brasil) → Luciana, Neerlandês (Bélgica) e Francês, e toque em Aprimorada/Premium.",null,"iPhone : Réglages → Accessibilité → Contenu énoncé → Voix. Choisis Portugais (Brésil), Néerlandais (Belgique) et Français, puis Améliorée/Premium.");
A("Android: Configurações → Sistema → Idiomas → Saída de texto para voz → motor Google → Instalar dados de voz (Português do Brasil, Neerlandês da Bélgica).",null,"Android : Paramètres → Système → Langues → Synthèse vocale → moteur Google → Installer les données vocales (néerlandais de Belgique, français).");
A("Vozes baixadas funcionam sem internet.",null,"Les voix téléchargées fonctionnent sans internet.");
A("O aplicativo escolhe sozinho a melhor voz instalada. Ele não cria voz própria: a qualidade depende do aparelho.",null,"L’application choisit toute seule la meilleure voix installée. Elle ne crée pas sa propre voix : la qualité dépend de l’appareil.");
/* ---------- curso ---------- */
A("Curso guiado",null,"Cours guidé");A("Lição 0 — Sons e regras mínimas",null,"Leçon 0 — Sons et règles minimales");
P(/^Lição (\d+) — (.+)$/,null,function(m){return"Leçon "+m[1]+" — "+tr(m[2])});P(/^Lição (\d+)$/,null,"Leçon $1");P(/^lição (\d+)$/,null,"leçon $1");P(/^lição (\d+) de (\d+)$/,null,"leçon $1 sur $2");
A("revisão",null,"révision");A("Abrir",null,"Ouvrir");A("Lê antes de começar.","Leia antes de começar.","Lis ceci avant de commencer.");A("← Lições",null,"← Leçons");
A("Lê isto antes da lição 1 e volta cá sempre que tiveres dúvidas.","Leia isto antes da lição 1 e volte aqui sempre que tiver dúvidas.","Lis ceci avant la leçon 1 et reviens-y chaque fois que tu as un doute.");
P(/^Método inspirado no Assimil[\s\S]*Lições concluídas: (\d+)\/(\d+)\.$/,
 "Método inspirado no Assimil (onda passiva e onda ativa), com antecipação oral e repetição espaçada. Uma lição por dia, cerca de 25 minutos: 1) ouça com o texto escondido; 2) leia, compare e repita em voz alta; 3) leia as notas; 4) antecipe: veja o português, diga a frase em voz alta e só depois ouça a resposta; 5) faça o exercício. Você não precisa decorar: o objetivo da onda passiva é absorver. A partir da lição 8, faça também a onda ativa (traduzir a lição de 7 dias antes, do português para o neerlandês). Lições concluídas: $1/$2.",
 "Méthode inspirée d’Assimil (vague passive et vague active), avec anticipation orale et répétition espacée. Une leçon par jour, environ 25 minutes : 1) écoute avec le texte caché ; 2) lis, compare et répète à voix haute ; 3) lis les notes ; 4) anticipe : regarde le français, dis la phrase à voix haute et seulement ensuite écoute la réponse ; 5) fais l’exercice. Pas besoin d’apprendre par cœur : la vague passive sert à s’imprégner. À partir de la leçon 8, fais aussi la vague active (traduire la leçon d’il y a 7 jours, du français vers le néerlandais). Leçons terminées : $1/$2.");
A("1 · Só ouvir",null,"1 · Écouter seulement");A("2 · Ler e repetir",null,"2 · Lire et répéter");A("3 · Antecipar e falar",null,"3 · Anticiper et parler");
A("▶ Ouvir tudo",null,"▶ Tout écouter");A("🎧 Ouvir e repetir (com pausas)",null,"🎧 Écouter et répéter (avec pauses)");A("🎬 Vídeo-aula",null,"🎬 Cours animé");
A("📋 Copiar texto (para criar áudio)",null,"📋 Copier le texte (pour créer l’audio)");A("📋 Copiar com pausas",null,"📋 Copier avec pauses");
P(/^🔊 Linha (\d+)$/,null,"🔊 Ligne $1");A("Diz em voz alta e mostra a resposta","Diga em voz alta e mostre a resposta","Dis à voix haute puis montre la réponse");
A("Onda ativa",null,"Vague active");A("Notas",null,"Notes");A("Fazer o exercício",null,"Faire l’exercice");A("Marcar como concluída",null,"Marquer comme terminée");A("Já concluída ✓",null,"Déjà terminée ✓");
P(/^Antes de continuar, revê a lição (\d+): passa do português para o neerlandês\.$/,"Antes de continuar, revise a lição $1: passe do português para o neerlandês.","Avant de continuer, révise la leçon $1 : passe du français au néerlandais.");
P(/^Fazer a onda ativa \(lição (\d+)\)$/,null,"Faire la vague active (leçon $1)");
A("Passa para neerlandês","Passe para o neerlandês","Traduis en néerlandais");A("onda ativa",null,"vague active");
P(/^Exercício concluído: (\d+)\/(\d+)$/,null,"Exercice terminé : $1/$2");A("Voltar à lição",null,"Retour à la leçon");A("Fim da vídeo-aula",null,"Fin du cours animé");
A("Repete em voz alta",null,"Répète à voix haute");A("Ouve",null,"Écoute");A("🗣 Repete em voz alta","🗣 Repita em voz alta","🗣 Répète à voix haute");A("🔊 Ouve","🔊 Ouça","🔊 Écoute");
A("⏸ Pausar",null,"⏸ Pause");A("▶ Continuar",null,"▶ Continuer");A("Continuar",null,"Continuer");
/* ---------- professor / áudio ---------- */
A("👩‍🏫 Professor (só áudio)",null,"👩‍🏫 Professeur (audio seulement)");
A("Aula falada, como um professor: ele apresenta uma frase, ensina-a por partes (de trás para a frente), faz uma pausa para repetires em voz alta e volta a perguntar mais tarde, a intervalos crescentes. Inspirado nos métodos de áudio Michel Thomas e Pimsleur: pensas e respondes, sem decorar nem escrever. Cada aula dura cerca de 5 a 10 minutos.",
  "Aula falada, como com um professor: ele apresenta uma frase, ensina por partes (de trás para a frente), faz uma pausa para você repetir em voz alta e volta a perguntar mais tarde, em intervalos crescentes. Inspirado nos métodos de áudio Michel Thomas e Pimsleur: você pensa e responde, sem decorar nem escrever. Cada aula dura cerca de 5 a 10 minutos.",
  "Un cours parlé, comme avec un professeur : il présente une phrase, l’enseigne par morceaux (de la fin vers le début), fait une pause pour que tu répètes à voix haute, puis te la redemande plus tard à intervalles croissants. Inspiré des méthodes audio Michel Thomas et Pimsleur : tu réfléchis et tu réponds, sans apprendre par cœur ni écrire. Chaque cours dure environ 5 à 10 minutes.");
A("De",null,"De");A("até",null,"à");
A("Usar o microfone para verificar as minhas respostas (precisa de internet e de permissão; só vê se reconhece as palavras certas, não avalia a pronúncia)","Usar o microfone para verificar minhas respostas (precisa de internet e de permissão; só vê se reconhece as palavras certas, não avalia a pronúncia)","Utiliser le micro pour vérifier mes réponses (internet et autorisation requis ; il vérifie seulement si les bons mots sont reconnus, il n’évalue pas la prononciation)");
A("Este navegador não tem reconhecimento de voz: as pausas servem para responderes de memória.","Este navegador não tem reconhecimento de voz: as pausas servem para você responder de memória.","Ce navigateur n’a pas de reconnaissance vocale : les pauses servent à répondre de mémoire.");
A("▶ Começar a aula",null,"▶ Commencer le cours");
A("Deixa a aplicação aberta e o ecrã ligado. Não manuseies o telemóvel enquanto conduzes. A voz é a do aparelho; para MP3 com ecrã bloqueado usa o caderno do Colab.","Deixe o aplicativo aberto e a tela ligada. Não mexa no celular enquanto dirige. A voz é a do aparelho; para MP3 com a tela bloqueada, use o caderno do Colab.","Laisse l’application ouverte et l’écran allumé. Ne manipule pas ton téléphone en conduisant. La voix est celle de l’appareil ; pour des MP3 écran verrouillé, utilise le carnet Colab.");
A("Deixa a aplicação aberta e o ecrã ligado. Não manuseies o telemóvel enquanto conduzes.","Deixe o aplicativo aberto e a tela ligada. Não mexa no celular enquanto dirige.","Laisse l’application ouverte et l’écran allumé. Ne manipule pas ton téléphone en conduisant.");
P(/^Professor · lição (\d+) de (\d+)$/,null,"Professeur · leçon $1 sur $2");
A("Aula concluída 🎉",null,"Cours terminé 🎉");A("Outra aula",null,"Un autre cours");
P(/^Respostas reconhecidas: (\d+)$/,null,"Réponses reconnues : $1");P(/^a melhorar: (\d+)$/,null,"à améliorer : $1");
A("A tua vez: diz em voz alta","A sua vez: diga em voz alta","À toi : dis à voix haute");A("O professor fala",null,"Le professeur parle");
A("↺ Repetir este ponto",null,"↺ Répéter ce passage");A("■ Parar",null,"■ Arrêter");
A("🎧 Modo áudio (fones de ouvido ou carro)",null,"🎧 Mode audio (écouteurs ou voiture)");
A("Ouve o curso sem olhar para o ecrã. Cada lição tem: apresentação, diálogo, repetição com pausas e antecipação (português, tu dizes em neerlandês, ouves a resposta). Usa as vozes do aparelho (neerlandês e português). Começa antes de arrancar: não manuseies o telemóvel enquanto conduzes. A aplicação tem de ficar aberta e o ecrã ligado; se o telemóvel bloquear, o áudio pode parar. Para áudio em ficheiros MP3 (que funcionam com o ecrã bloqueado), usa o script gerar_audio.py no teu computador.",
  "Ouça o curso sem olhar para a tela. Cada lição tem: apresentação, diálogo, repetição com pausas e antecipação (em português, você diz em neerlandês e ouve a resposta). Usa as vozes do aparelho (neerlandês e português). Comece antes de sair: não mexa no celular enquanto dirige. O aplicativo precisa ficar aberto e a tela ligada; se o celular bloquear, o áudio pode parar. Para áudio em arquivos MP3 (que funcionam com a tela bloqueada), use o caderno do Colab ou o script gerar_audio.py no computador.",
  "Écoute le cours sans regarder l’écran. Chaque leçon comprend : présentation, dialogue, répétition avec pauses et anticipation (en français, tu dis en néerlandais et tu écoutes la réponse). Utilise les voix de l’appareil (néerlandais et français). Commence avant de partir : ne manipule pas ton téléphone en conduisant. L’application doit rester ouverte et l’écran allumé ; si le téléphone se verrouille, l’audio peut s’arrêter. Pour des fichiers MP3 (qui marchent écran verrouillé), utilise le carnet Colab ou le script gerar_audio.py sur ordinateur.");
P(/^Modo áudio · lição (\d+) de (\d+)$/,null,"Mode audio · leçon $1 sur $2");A("Fim",null,"Fin");
/* falas do professor / áudio */
P(/^Lição (\d+)\. (.*)\.$/,null,"Leçon $1. $2.");
A("Ouve o diálogo.","Ouça o diálogo.","Écoute le dialogue.");
A("Agora repete cada frase depois de a ouvires.","Agora repita cada frase depois de ouvi-la.","Maintenant, répète chaque phrase après l’avoir entendue.");
A("Agora diz a frase em neerlandês antes de a ouvires.","Agora diga a frase em neerlandês antes de ouvi-la.","Maintenant, dis la phrase en néerlandais avant de l’entendre.");
P(/^Lição (\d+): (.*)\. Vou ser o teu professor\. Ouve, pensa e responde em voz alta\. Não precisas de decorar\.$/,"Lição $1: $2. Eu vou ser o seu professor. Ouça, pense e responda em voz alta. Você não precisa decorar.","Leçon $1 : $2. Je vais être ton professeur. Écoute, réfléchis et réponds à voix haute. Pas besoin d’apprendre par cœur.");
P(/^Como se diz: (.*)\?$/,null,"Comment dit-on : $1 ?");P(/^Vamos aprender: (.*)$/,null,"Apprenons : $1");
A("Em neerlandês diz-se:","Em neerlandês, se diz:","En néerlandais, on dit :");A("Vamos por partes.",null,"Allons-y par morceaux.");A("Agora tu.","Agora é a sua vez.","À toi maintenant.");
A("Revisão final.",null,"Révision finale.");A("Agora ouve o diálogo completo.","Agora ouça o diálogo completo.","Maintenant, écoute le dialogue complet.");
P(/^Muito bem! Fim da lição (\d+)\.$/,null,"Très bien ! Fin de la leçon $1.");
A("Muito bem!",null,"Très bien !");A("Excelente!",null,"Excellent !");A("Perfeito!",null,"Parfait !");A("Isso mesmo!",null,"Exactement !");A("Boa!",null,"Bravo !");
A("Quase. A resposta certa é:",null,"Presque. La bonne réponse est :");A("Ouve a resposta.","Ouça a resposta.","Écoute la réponse.");
/* ---------- vídeos ---------- */
A("Título",null,"Titre");A("Ligação (YouTube, Vimeo ou .mp4)","Link (YouTube, Vimeo ou .mp4)","Lien (YouTube, Vimeo ou .mp4)");
A("Número da lição (opcional)",null,"Numéro de la leçon (facultatif)");A("Abrir noutra janela","Abrir em outra janela","Ouvrir dans une autre fenêtre");A("Remover",null,"Supprimer");
A("Ligação não reconhecida. Usa um link do YouTube, do Vimeo ou um ficheiro .mp4.","Link não reconhecido. Use um link do YouTube, do Vimeo ou um arquivo .mp4.","Lien non reconnu. Utilise un lien YouTube, Vimeo ou un fichier .mp4.");
A("Adiciona ligações do YouTube, do Vimeo ou ficheiros de vídeo (.mp4). Os vídeos ficam guardados neste aparelho e precisam de internet para reproduzir, exceto ficheiros .mp4 que ponhas na pasta videos/ do pacote (por exemplo, videos/licao1.mp4). Só adiciona vídeos que tenhas permissão para ver e partilhar.",
  "Adicione links do YouTube, do Vimeo ou arquivos de vídeo (.mp4). Os vídeos ficam salvos neste aparelho e precisam de internet para reproduzir, exceto arquivos .mp4 que você colocar na pasta videos/ do pacote (por exemplo, videos/licao1.mp4). Só adicione vídeos que você tenha permissão para ver e compartilhar.",
  "Ajoute des liens YouTube ou Vimeo, ou des fichiers vidéo (.mp4). Les vidéos sont enregistrées sur cet appareil et nécessitent internet pour être lues, sauf les fichiers .mp4 que tu places dans le dossier videos/ du paquet (par exemple videos/licao1.mp4). N’ajoute que des vidéos que tu as le droit de regarder et de partager.");
A("Adicionar vídeo",null,"Ajouter la vidéo");
/* ---------- percurso ---------- */
A("Continuar o percurso",null,"Continuer le parcours");
P(/^Percurso do nível (\w+): completa cada unidade \(10 perguntas, 3 vidas\) para desbloquear a seguinte\. Acertar dá 10 XP; errar custa uma vida\.$/,"Percurso do nível $1: complete cada unidade (10 perguntas, 3 vidas) para desbloquear a seguinte. Acertar dá 10 XP; errar custa uma vida.","Parcours du niveau $1 : termine chaque unité (10 questions, 3 vies) pour débloquer la suivante. Une bonne réponse rapporte 10 XP ; une erreur coûte une vie.");
P(/^🔥 (\d+) dia\(s\)$/,null,"🔥 $1 jour(s)");P(/^([★☆]+) · (\d+) palavras$/,null,"$1 · $2 mots");
A("Unidade concluída! 🎉",null,"Unité terminée ! 🎉");P(/^\+(\d+) XP$/,null,"+$1 XP");P(/^acertos: (\d+)$/,null,"réussites : $1");
A("Próxima unidade",null,"Unité suivante");A("Ficaste sem vidas 💔","Você ficou sem vidas 💔","Tu n’as plus de vies 💔");A("Revê as palavras e tenta outra vez.","Revise as palavras e tente outra vez.","Révise les mots et réessaie.");
A("Tentar outra vez","Tentar de novo","Réessayer");
/* ---------- diálogos / gramática / pronúncia ---------- */
P(/^(.*) Interlocutores: (.*)$/,null,function(m){return tr(m[1])+" Interlocuteurs : "+m[2]});P(/^Nota: (.*)$/,null,function(m){return"Note : "+tr(m[1])});
P(/^Revisão \(lições (\d+)–(\d+)\)$/,"Revisão (lições $1–$2)","Révision (leçons $1–$2)");P(/^(\d+) — (Revisão .*)$/,function(m){return m[1]+" — "+tr(m[2])},function(m){return m[1]+" — "+tr(m[2])});
A("▶ Começar",null,"▶ Commencer");A("Ainda não há vídeos.",null,"Pas encore de vidéos.");A("Progresso",null,"Progrès");A("Imagens",null,"Images");A("Lacunas",null,"Phrases à trous");A("Leitura",null,"Lecture");A("Nível",null,"Niveau");A("Fala",null,"Oral");A("Conversa",null,"Dialogue");
A("1. Começa por “u” e “je”","1. Comece por “u” e “je”","1. Commence par « u » et « je »");A("3. Padrão para escrever, flamengo para ouvir","3. Padrão para escrever, flamengo para ouvir","3. Néerlandais standard pour écrire, flamand pour comprendre");A("4. Aprende o par BE/NL","4. Aprenda o par BE/NL","4. Apprends la paire BE/NL");A("5. Em Bruxelas ouve-se muito francês","5. Em Bruxelas ouve-se muito francês","5. À Bruxelles, on entend beaucoup de français");
A("Sem notas para este nível.",null,"Pas de notes pour ce niveau.");
A("Resumo de referência. Os exercícios de vocabulário estão no separador Exercícios.","Resumo de referência. Os exercícios de vocabulário estão na aba Exercícios.","Résumé de référence. Les exercices de vocabulaire sont dans l’onglet Exercices.");
A("Fonética: como se pronunciam os sons",null,"Phonétique : comment se prononcent les sons");
A("Resumo e guia detalhado. Toca em 🔊 para ouvir cada exemplo.","Resumo e guia detalhado. Toque em 🔊 para ouvir cada exemplo.","Résumé et guide détaillé. Touche 🔊 pour écouter chaque exemple.");
A("A pronúncia escrita é aproximada. A aplicação não avalia a tua pronúncia.","A pronúncia escrita é aproximada. O aplicativo não avalia a sua pronúncia.","La prononciation écrite est approximative. L’application n’évalue pas ta prononciation.");
A("Não foi possível carregar os dados. Abre a aplicação através de um servidor (Netlify) e não diretamente do ficheiro.","Não foi possível carregar os dados. Abra o aplicativo por um servidor (Netlify) e não diretamente do arquivo.","Impossible de charger les données. Ouvre l’application via un serveur (Netlify) et non directement depuis le fichier.");
A("Não consegui copiar. Seleciona e copia o texto manualmente.","Não consegui copiar. Selecione e copie o texto manualmente.","Impossible de copier. Sélectionne et copie le texte manuellement.");A("Não consegui copiar.",null,"Impossible de copier.");
A("Texto copiado. Cola-o numa aplicação de texto para voz e exporta o áudio.","Texto copiado. Cole-o em um aplicativo de texto para voz e exporte o áudio.","Texte copié. Colle-le dans une application de synthèse vocale et exporte l’audio.");
/* categorias */
var CAT={"substantivo":["substantivo","nom"],"verbo":["verbo","verbe"],"adjetivo":["adjetivo","adjectif"],"advérbio":["advérbio","adverbe"],"expressão":["expressão","expression"],"conjunção":["conjunção","conjonction"],"preposição":["preposição","préposition"],"verbo reflexivo":["verbo reflexivo","verbe pronominal"],"numeral":["numeral","numéral"],"pronome pessoal":["pronome pessoal","pronom personnel"],"pronome interrogativo":["pronome interrogativo","pronom interrogatif"],"pronome possessivo":["pronome possessivo","pronom possessif"],"nome próprio":["nome próprio","nom propre"],"variante belga":["variante belga","variante belge"],"interjeição / expressão":["interjeição / expressão","interjection / expression"],"interjeição":["interjeição","interjection"]};
var TEMA={};
var FRDATA=null;
function setFR(j){FRDATA=j;if(j&&j.tema)TEMA=j.tema;cache.clear()}
function themeFR(s){
  var m=/^(🔒 )?(.+?)( \d+)?$/.exec(s);if(!m)return null;
  var k=m[2],t=TEMA[k];if(t)return(m[1]||"")+t+(m[3]||"");
  return null;
}
function fill(tpl,m){return tpl.replace(/\$(\d)/g,function(_,i){return m[+i]===undefined?"":m[+i]})}
function trCore(s){
  var e=D[s];if(e){var r=LF?e[1]:e[0];if(r===null||r===undefined)r=LF?s:lex(s);return r}
  if(LF&&FRDATA&&FRDATA.m){var hm=FRDATA.m[s];if(hm!==undefined)return hm}
  for(var i=0;i<PT.length;i++){var m=PT[i][0].exec(s);if(m){var o=LF?PT[i][2]:PT[i][1];if(o===null||o===undefined){if(LF)continue;return lex(s)}return typeof o==="function"?o(m):fill(o,m)}}
  if(LF){var c=CAT[s];if(c)return c[1];var t=themeFR(s);if(t)return t}
  else{var c2=CAT[s];if(c2)return c2[0]}
  return null;
}
function tr(s){
  if(s==null||L===null)return s;
  s=String(s);var t=s.trim();if(!t)return s;
  var hit=cache.get(t);
  if(hit===undefined){
    var r=trCore(t);
    if(r===null&&t.indexOf(" · ")>0){
      var parts=t.split(" · "),ch=false,out=parts.map(function(p){var q=trCore(p);if(q===null){q=lex(p)}if(q!==p)ch=true;return q});
      r=ch?out.join(" · "):null;
    }
    if(r===null){var mm=/^(.+?)(\s*·\s*)$/.exec(t);if(mm){var q0=trCore(mm[1]);if(q0!==null)r=q0+mm[2]}}
    if(NEWL){var base=r===null?lex(t):r;var xr=ux(t,base);r=(xr===base&&r===null)?t:xr}
    else if(r===null)r=LF?t:lex(t);
    hit=r;cache.set(t,hit);
  }
  if(hit===t)return s;
  return s.replace(t,function(){return hit});
}
/* conteúdo: conversão PT-PT->BR (e francês quando existir) */
function cv(s){return s?lex(s):s}
function pr(s){return LF?frp2(s):s}
/* ---------- DOM ---------- */
var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1};
var DONE=new WeakMap();
function doText(n){
  var p=n.parentNode;if(!p||SKIP[p.nodeName])return;
  var v=n.nodeValue;if(DONE.get(n)===v)return;
  if(p.closest&&p.closest("[data-nt]"))return;
  if(TG!=="nl"&&p.closest&&p.closest(".nl"))return;
  if(p.closest&&p.closest(".pr")){if(LF){var q=frp2(v);if(q!==v){n.nodeValue=q;DONE.set(n,q);return}}DONE.set(n,v);return}
  var r=tr(v);if(r!==v)n.nodeValue=r;DONE.set(n,r);
}
function doEl(el){
  if(el.nodeType!==1)return;
  if(el.closest&&el.closest("[data-nt]"))return;
  var a=el.getAttribute&&el.getAttribute("placeholder");if(a){var r=tr(a);if(r!==a)el.setAttribute("placeholder",r)}
  a=el.getAttribute&&el.getAttribute("aria-label");if(a){var r2=tr(a);if(r2!==a)el.setAttribute("aria-label",r2)}
  a=el.getAttribute&&el.getAttribute("title");if(a){var r3=tr(a);if(r3!==a)el.setAttribute("title",r3)}
  if(el.nodeName==="OPTION"&&!el.hasAttribute("value"))el.setAttribute("value",el.textContent);
}
function walk(root){
  if(!root)return;
  if(root.nodeType===3){doText(root);return}
  if(root.nodeType!==1)return;
  doEl(root);
  var els=root.querySelectorAll?root.querySelectorAll("[placeholder],[aria-label],[title],option"):[];
  for(var i=0;i<els.length;i++)doEl(els[i]);
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n;
  var list=[];while(n=w.nextNode())list.push(n);
  for(i=0;i<list.length;i++)doText(list[i]);
}
var obs=null;
function start(){
  if(L===null||obs)return;
  document.documentElement.lang=LANGS[L].slice(0,2);
  walk(document.body);
  obs=new MutationObserver(function(ms){
    for(var i=0;i<ms.length;i++){var m=ms[i];
      if(m.type==="characterData")doText(m.target);
      else for(var j=0;j<m.addedNodes.length;j++)walk(m.addedNodes[j]);
    }
  });
  obs.observe(document.body,{childList:true,subtree:true,characterData:true});
}
var _al=window.alert.bind(window),_cf=window.confirm.bind(window);
window.alert=function(m){return _al(tr(m))};window.confirm=function(m){return _cf(tr(m))};
window.I18N={
  get lang(){return L},
  get loc(){return LANGS[L]||"pt-BR"},get tgt(){return TG},LANGS:LANGS,
  tl:function(l){return TG!=="nl"&&/^nl/i.test(l||"")?LANGS[TG]:l},
  get ttsLang(){return LANGS[L]||"pt-BR"},
  set:function(l,t){try{localStorage.setItem(KEY,l);if(t)localStorage.setItem("hnp_tgt",t)}catch(e){}location.reload()},
  tr:tr,cv:cv,pr:pr,lex:lex,start:start,walk:walk,setLex:setLex,setFR:setFR,
  loadAux:function(){
    var p=[fetch("data/lex_br.json").then(function(r){return r.json()}).then(setLex).catch(function(){})];
    if(LF)p.push(fetch("data/fr.json").then(function(r){return r.json()}).then(setFR).catch(function(){}));
    if(NEWL)p.push(fetch("data/cont.json").then(function(r){return r.json()}).then(setCONT).catch(function(){}));if(NEWL)p.push(fetch("data/ui.json").then(function(r){return r.json()}).then(setUIX).catch(function(){}));
    return Promise.all(p);
  },
  get fr(){return FRDATA}
};
})();
