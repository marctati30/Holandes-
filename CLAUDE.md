# Projeto: Holandês na Prática (PWA offline, Netlify)
Curso de neerlandês (Países Baixos) A1–C1 para falantes de português. Spec completa: PROMPT_MESTRE.md.

## Estrutura
- index.html — aplicação (não precisa de alterações para crescer o vocabulário).
- data/vocab/*.json — UM ficheiro por nível e tema (ex.: A1-familia.json). Lista de objetos:
  {"lvl":"A1","tema":"Família","nl":"de moeder","pt":"a mãe","pron":"mudêr","cat":"substantivo","info":"pl. de moeders","ex":"Mijn moeder woont in Utrecht.","expt":"A minha mãe vive em Utreque.","ctx":"informal/formal/quotidiano"}
  Verbos: info = "presente · passado · particípio (auxiliar)", ex. "woon · woonde · gewoond (hebben)".
- data/grammar.json, sounds.json, dialogues.json — ver formato existente.
- build.py — junta data/vocab/*.json em data/vocab.json, valida e atualiza a cache offline. Corre-o após cada lote.

## Regras de conteúdo
- Metas: A1 600, A2 800, B1 1000, B2 1000, C1 600 (total ~4000; mínimo 3000). Sem duplicados.
- Neerlandês padrão dos Países Baixos; marcar registo (formal/informal/coloquial) em "ctx".
- Pronúncia aproximada para português (g/ch = rh, ui = êu-i, ij/ei = êi, ou/au = au).
- Não inventar palavras nem traduções; confirmar na internet (Woordenlijst Nederlandse Taal, Van Dale, Taalunie, NT2).
- Trabalhar por lotes de ~100 entradas: escrever ficheiro, correr `python3 build.py`, corrigir erros, repetir.
- Nunca declarar a contagem sem o build.py a confirmar.
- Ao terminar: acrescentar diálogos (20 situações do PROMPT_MESTRE), gramática A2–C1 com exercícios e testes por nível.

## Temas de vocabulário (distribuir pelos níveis; acrescentar outros se necessário)
Cumprimentos; família; números/datas/horas; dias/meses/estações; cores/formas; corpo; saúde; alimentação; restaurante/café; supermercado; vestuário; casa; limpeza; cidade; transportes; automóvel; aeroporto/estação; hotel; trabalho/profissões; escritório; negócios; dinheiro/bancos; educação; escola/universidade; tecnologia; internet; telemóvel; desporto; lazer; música/cinema; natureza; animais; meteorologia; emoções; personalidade; relações sociais; conversação; emergências; serviços públicos; burocracia; expressões idiomáticas; verbos; adjetivos; advérbios/conectores; vocabulário profissional e académico; formal/informal; argumentação; sociedade/economia.

## Gramática a cobrir em data/grammar.json (cada ponto com exemplos NL+PT e exercícios)
A1: pronomes, zijn/hebben, presente, de/het, plural, ordem, perguntas/negação, adjetivos, números/datas. A2: separáveis, modais, perfeito, pretérito simples, possessivos, preposições, comparativo/superlativo, subordinadas. B1: frases complexas, relativas, passiva, conectores, tempos, reflexivos, te+infinitivo, discurso indireto. B2: estruturas complexas, conectores avançados, passiva avançada, condicionais, colocações, registo, idiomáticas. C1: argumentação, nuances, registo académico/profissional, coesão textual.

## Diálogos (data/dialogues.json): pelo menos 20, com pron e PT
Conhecer alguém; apresentar-se; vizinhos; compras; pedir comida; marcar consulta; médico; procurar emprego; entrevista; colegas; burocracia; alugar casa; telefonar; informações; viajar; reclamações; reunião; opiniões; temas sociais; apresentação profissional.

## Funcionalidades já existentes em index.html (não remover)
Painel, vocabulário com filtros/favoritos/pesquisa, cartões com revisão espaçada, exercícios com correção, diálogos, gramática, pronúncia, áudio nl-NL, progresso local, exportar/importar JSON, offline (PWA).
Pode acrescentar: exercícios de gramática, testes por unidade e por nível, compreensão de leitura, completar frases.

## Neerlandês da Bélgica (Flandres)
Decisão atual do utilizador: o objetivo é comunicar em neerlandês da Bélgica (Flandres). Entradas belgas têm ctx "neerlandês da Bélgica (Flandres)" e info "NL: …"; a app usa voz nl-BE nelas. data/belga.json alimenta o separador Belga. Escrever em neerlandês padrão e marcar o coloquial flamengo.

Nota: index.html inclui o separador Quiz (NL→PT, PT→NL, Ouvir; nível atual ou todos).
Nota: o separador Dicionário pesquisa NL/PT em todo o vocabulário e navega por letra A–Z.

Nota: gerar_apostila.py cria a apostila PDF a partir de data/*.json (correr build.py antes).
Nota: index.html inclui o separador Pares (associação de 6 pares NL–PT por rodada).
Nota: data/essenciais.json (palavras e frases mais usadas, dicas) alimenta o separador Essenciais e a apostila.
Nota: data/guia.json (guia mental: regras com exemplos) alimenta o separador Guia e a apostila.
Nota: data/curso.json (lições estilo Assimil) alimenta o separador Curso e o guia PDF. A app tem controlo de velocidade/voz e pronúncia sempre visível (pa() gera aproximação automática quando não existe).
Nota: separador Vídeos (YouTube/Vimeo/.mp4, guardados em localStorage; vídeos da lição aparecem na lição). Ficheiros locais em videos/.
Nota: botão Vídeo-aula nas lições (apresentação animada com voz e pausas para repetir, 100% offline; não é vídeo gravado).
Nota: gerar_audio.py cria MP3 do curso (edge-tts, Piper ou teste); a app tem o separador Áudio (Web Speech).
Nota: separador Professor (aula só áudio estilo Michel Thomas/Pimsleur: apresentar, construir de trás para a frente, pausa para responder, revisão a intervalos crescentes; microfone opcional para verificar). gerar_audio.py usa a mesma estrutura (passos()).
Nota: separador Percurso (estilo Duolingo): unidades de 10 palavras por tema/nível, 10 perguntas, 3 vidas, XP, sequência diária, coroas; desbloqueio sequencial.

Nota: idioma de estudo escolhido no 1.º acesso (🇧🇷 português do Brasil / 🇫🇷 français), guardado em localStorage "hnp_lang". i18n.js traduz a interface e converte o português de Portugal em pt-BR (data/lex_br.json); data/fr.json traz as traduções francesas (glossas, frases, lições). Ao acrescentar vocabulário novo, as entradas sem tradução francesa aparecem em português: gerar as traduções e juntá-las em data/fr.json ("m": {texto PT: texto FR}).
Nota: ecrã Início (continuar lição, meta do dia, palavra do dia) e barra inferior Início/Aprender/Praticar/Consultar/Progresso. Vozes: a app escolhe a melhor voz pt-BR (ou fr) instalada; gerar_audio.py usa pt-BR.
Nota: gerar_pack.py cria audio/nl/<fnv64>.mp3 (+ audio/index.json) com voz neural flamenga; o app (PK/packPlay) toca esses ficheiros e cai para a voz do aparelho se faltarem. .github/workflows/pages.yml gera o pacote e publica no GitHub Pages (ver GITHUB-LEIA-ME.txt).
Nota: separador Imagens (Praticar): cartas, escolher e memória com desenhos emoji (data/imagens.json, chave = campo nl do vocabulário).
Nota: extra.js (script clássico, ligado no fim de index.html) traz os separadores Lacunas, Leitura, Nível (teste de 20 perguntas), Fala (gravar/comparar/avaliar), Conversa (diálogo guiado) e o Lembrete diário (cartão no Início + .ics). São registados em window.XT e no clique [data-x]. Textos novos usam tx(pt,fr).
Nota: gerar_pack.py gera também audio/pt (pt-BR-FranciscaNeural) e audio/fr (fr-FR-DeniseNeural) a partir de data/falas.json; data/falas.json é produzido por tools/colher_falas.py (corre o app em Playwright e colhe os textos falados pelo Professor/Áudio). Regenerar falas.json quando mudarem as lições.
Nota: o botão de velocidade toca uma frase de demonstração; a velocidade usa playbackRate nos MP3 e utterance.rate na voz do aparelho.
Nota: jogo.js (camada lúdica, ligado depois de extra.js): níveis por XP, missões diárias + baú, conquistas, mascote Leo, calendário de 7 dias, sons/vibração/confete. Embrulha grade() e render(); mark("f"|"l"|"d") regista actividade. homeGame()/badgesHTML() são injectados em Início e Painel.
Nota: lote "COT" (data/vocab/COT1–COT4: vocabulário quotidiano e da Flandres, 706 entradas) e data/vocab_fr/*.json (traduções francesas por lote, já fundidas em data/fr.json "m"). 14 secções novas de frases do dia a dia foram acrescentadas a data/essenciais.json (frases_extra*.json são a origem). Total do vocabulário: 3169 (meta mínima atingida).

Nota: data/imagens.json tem 829 emojis (chave = campo nl). Animações CSS (.anim, .emi, .typ) e Imagens > Animação (imShow em jogo.js: palavra animada + voz). decorate() em jogo.js põe o emoji ao lado das palavras NL (usa typeof IM, pois IM é let).

Nota: voz.js (depois de jogo.js): separador Vozes (Praticar) grava frases (Essenciais + Curso) com MediaRecorder, guarda em IndexedDB "hnp_voz" (chave = fnv do texto) e embrulha packPlay() para tocar a gravação antes do pacote neural; exportar/importar JSON.

Nota: visual v4 (bloco <style> antes de </head>): paleta azul/ouro, fundo em malha, modo escuro; planCard() em jogo.js = "Plano de hoje" (4 passos) no Início.

Nota: v5 (estúdio de áudio): classes .stu/.eq/.disc/.ctl/.steps4/.rng em index.html; Áudio e Professor com cabeçalho em gradiente e leitor com disco e equalizador.

Nota: lang.js (depois de voz.js): escolha de duas línguas em dois passos — "Eu falo" (hnp_lang: pt|fr|en|es|it|de|nl) e "Quero aprender" (hnp_tgt, por defeito nl). Com alvo ≠ nl, LG.apply() troca w.nl/w.pt/w.ex/w.expt pelas palavras na língua escolhida (data/tr.json: [en w,en ex,es w,es ex,it w,it ex,de w,de ex] por id = índice+1; fr via data/fr.json m; pt via I18N.cv), esconde as abas só do curso neerlandês (DIS em lang.js), usa progresso separado (K="hnp1_<alvo>") e vozes/áudio da língua alvo. A interface em en/es/it/de/nl usa data/ui.json (chave = texto PT com números trocados por #; valores [en,es,it,de,nl]) através de ux() em i18n.js. gerar_pack.py também gera áudio das palavras em pt/fr/en/es/it/de. Origem das traduções: data/trsrc/*.json e data/tr/*.json (feitas por IA, sem revisão humana).

Nota: wrd.js (depois de lang.js; inspirado no app WRD): separadores Modo áudio (mãos livres: palavra, pausa, tradução, frases; opções guardadas em localStorage hnp_au_*), Temas (conjuntos por tema com progresso → abre Cartões) e Ditado (ouvir e escrever). Funcionam com qualquer língua alvo; textos em 7 línguas no dicionário D de wrd.js; nomes dos separadores em data/ui.json e A() de i18n.js.

Nota: data/cont.json (1468 textos PT do conteúdo do curso → [en,es,it,de]; fonte data/trsrc/cont_*.json, saídas data/tr/cont_*.json, feitas por IA sem revisão humana) é carregado por i18n.js (CONT) e usado por ux() para traduzir lições, diálogos, gramática, guia, belga, pronúncia, essenciais e sons quando a língua nativa é en/es/it/de. icons.js (depois de wrd.js) substitui ICO[...] por ícones SVG em azulejos por secção (visual v6 em index.html) e troca o logótipo do topo.

Nota: visual v7 (substitui o v6): tipografia Inter (rsms/inter, fonts/*.woff2, licença OFL em fonts/Inter-LICENSE.txt) e ícones Lucide (lucide-icons/lucide, licença ISC) em icons.js, que também troca 🔊/★ por botões SVG, limpa a barra de velocidade e substitui emojis do Plano/HUD por ícones. sync_artifact.py junta TODOS os blocos <style> e embute as fontes em data URI no Artifact (antes só copiava o 1.º bloco, por isso o Artifact aparecia sem os estilos novos).

Nota: cenas.js (depois de wrd.js, antes de icons.js): separador "Vídeo interativo" (Aprender; só alvo nl, listado em DIS de lang.js). Cenas animadas e faladas a partir de data/dialogues.json (21) e data/curso.json (126 lições): personagens, balão com realce palavra a palavra, legendas (nenhuma/NL/NL+tradução), toque na palavra = tradução (via W), barra de progresso com pausas de pergunta a cada 2 falas (O que foi dito? / Completar / Ordenar / Repetir em voz alta), estrelas guardadas em S.cenas. 100% offline (voz do aparelho ou MP3 via packPlay).

Nota: gerar_videos.py + tools/cena_video.html criam videos/<id>.mp4/.jpg/index.json (147 vídeos: 21 diálogos d0–d20 e 126 lições c1–c126; 9:16, 1080x1920 (render a 540x960 com device_scale_factor 2), 12 fps, crf 31, cenários e personagens animados, ~300 MB, ~114 min) com voz Piper nl_BE (rhasspy/piper release 2023.11.14-2; vozes vits-piper-nl_BE-nathalie/rdh-medium da release tts-models de k2-fsa/sherpa-onnx), Playwright e ffmpeg. Fluxo: ouvir todas as falas com legenda NL+PT, depois "Sua vez" (fala lenta + pausa com relógio). Legendas em pt-BR gravadas no vídeo. O separador Vídeos mostra a lista (VL() em cenas.js) com leitor e botão Baixar. Refazer após mudar dialogues.json/curso.json: python3 gerar_videos.py (retoma o que já existe se videos/index.json e os ficheiros estiverem lá). No Artifact só vai um subconjunto (d0–d7, c1–c12) por tamanho.
Nota: vídeos v2 (animados): tools/cena_video.html desenha cenário SVG por tema (street/cafe/home/shop/office/clinic/station/school, escolhido por palavras-chave em gerar_videos.py theme()), elementos em movimento (nuvens, bicicleta, vapor, comboio, ECG…) e dois personagens (boca sincronizada com a amplitude do áudio, piscar, olhar, gestos, acenar/saltar com confete) com emoji que salta quando a palavra é dita (data/imagens.json). 12 fps; fotogramas JPEG enviados por pipe ao ffmpeg.
Nota: srs.js (depois de wrd.js): revisão inteligente. Embrulha grade(); grade4(w,1..4) = Errei/Difícil/Bom/Fácil. Agendamento adaptativo FSRS-4.5 (pesos padrão, S.fs[id]={s,d,r,l,t}; mantém S.box/S.due compatíveis, known = estabilidade ≥ 3 dias). SRQ(pool) devolve a fila (atrasadas primeiro + novas até ao limite diário S.ncap, por defeito 10). Cartões mostra 4 botões com o prazo seguinte. Também injecta o cartão "Mapa de fluência" (Início/Painel: % de palavras dominadas por nível A1–C1, nível estimado com limiar 65%) e a proteção de sequência (S.pc.fz, 1 inicial, +1 por semana de sequência, máx. 2; usada em pstreak()/lpend() em index.html). Textos novos: ui.json + A() em i18n.js.
Nota: dialogues.json tem 21 diálogos (13 novos A2–C1; traduções fr/en/es/it/de em fr.json e cont.json, feitas por IA, sem revisão humana); vídeos d0–d20.
Nota: lote IA B2 (data/vocab/zz-B2-ia1..7.json, 665 entradas; prefixo zz- para ficarem no fim e não deslocarem os ids de data/tr.json). Traduções fr (fr.json m) e en/es/it/de (tr.json por id) vieram nos mesmos lotes; feitas por IA, sem revisão humana nem confirmação na Woordenlijst. Total 3834 (B2 838/1000). Falta: ~160 B2 e C1 (meta 600; tem 70). Para novos lotes: usar prefixo zz- e acrescentar tr/fr pela ordem dos ficheiros.
Nota: aventura.js (depois de cenas.js): separador "Aventuras" (Praticar; só alvo nl) com 7 histórias interativas A1–C1 (data/aventuras.json, gerado por tools/mk_aventuras.py; escolha de respostas, 3 corações, estrelas em S.av, XP) e cartão "Sua rota" no Início (ordem: teste de nível → palavras do nível ≥65% → aventura → próximo nível). gerar_pack.py inclui as falas das aventuras. Textos das aventuras só em PT/NL (sem tradução fr/en/es/it/de ainda).
Nota: home.js (depois de aventura.js): Início reorganizado — "Continue de onde parou" (próxima lição + barra, botão "Retomar" da última aba via S.resume), 3 números (lições, palavras dominadas, nível estimado), Plano de hoje, Sua rota, Palavra do dia; Progresso/conquistas, Todas as funções (azulejos) e Voz/lembretes ficam em <details class="fold"> recolhidos.
Nota: learn.js (depois de home.js): fase de apresentação ANTES dos exercícios de cada unidade do Percurso (estilo Assimil: ver/ouvir palavra+pron+tradução+frase, "Já repeti" em voz alta, lista final com "Ouvir tudo", depois os exercícios só com essas palavras). S.pc.seen[id]=1 evita repetir a apresentação; "Já sei" salta a palavra.
Nota: lotes IA B2/C1 fechados (zz-B2-ia8/9, zz-C1-ia1/4/5, zz-C1-ib2/3/6/7): total 4526 (B2 1000/1000, C1 600/600), metas atingidas. Tudo feito por IA, SEM confirmação na Woordenlijst/Van Dale nem revisão humana (alguns marcados "flamengo" por confirmar). Próximos ficheiros novos: prefixo zz-C1-ic… ou zz-… posterior para não deslocar ids.
Nota: polish.js (depois de learn.js): barra de velocidade/voz escondida fora dos separadores de áudio (botão 🎚 no topo a mostra); Percurso = cartão "Próxima unidade" + lista de unidades com estado (✓/n/🔒); Curso = lista compacta "Todas as lições" com a próxima destacada.
Nota: scene3d.js (antes de cenas.js): cenário SVG por tema + 2 personagens animados (boca sincronizada, emoji ao dizer a palavra) extraídos de tools/cena_video.html; cenas.js monta-os em Vídeo interativo (Scene3D.mount/tick).
Nota: Aventuras também usam Scene3D (cenário por tema + NPC e Ana animados) acima do diálogo (aventura.js mount3/lp3).
Nota: avatar3d.js + 3d/ (three.js r188 + TalkingHead MIT + avatar mpfb.glb CC0 (MPFB/MakeHuman, texturas reduzidas a 1024 com PIL)): botão 3D no Vídeo interativo mostra avatar humano 3D com lábios sincronizados (voz de cada fala continua a ser a do app; lábios por texto/tempo estimado, módulo lipsync 'de'). 1 avatar com 2 "looks" por tinta (A3D.look); Aventuras usam o 3D se localStorage.hnp_3d (ligado no botão 3D do Vídeo interativo). Módulos renomeados .mjs→.js (servidor do Artifact pode dar MIME errado a .mjs). A3D.env(tema) constrói cenário 3D (three.js) atrás do avatar; falha de 3D mostra mensagem (A3D_ERR). Importmap no <head> de index.html.
Nota: gram.js + data/gramatica.json (gerado por tools/mk_gramatica.py): separador "Gramática+" (Aprender; só alvo nl) com 19 lições A1–C1 (regra PT, exemplos com áudio, 4 exercícios; estrelas em S.gx). Conteúdo escrito por IA, sem revisão humana; só em PT.

Nota: A3D.env(tema) tenta carregar 3d/bg/<tema>.jpg (cafe, street, home, office, clinic, shop, station, school; 3:4) como fundo fotográfico atrás do avatar; sem o ficheiro usa o cenário de formas simples. Imagens geradas no Lupa (jobs: cafe 00764723, street 737c6825, home a704c73e, office 18c752c2, clinic dcba3f46, shop 90aa2429, station 745425be, school 7d5d43e8) — o servidor do Lupa não é acessível do sandbox; têm de ser descarregadas pelo utilizador e anexadas.
