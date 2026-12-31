# gera data/aventuras.json (histórias interativas escritas à mão, neerlandês padrão com cor flamenga)
import json
def S(who,e,nl,pt,opts):  # opts: lista de (nl,pt,ok,feedback_pt)
    return {"who":who,"e":e,"nl":nl,"pt":pt,"opts":[{"nl":a,"pt":b,"ok":1 if c else 0,"fb":d} for a,b,c,d in opts]}
A=[]
A.append({"id":"a1","lvl":"A1","t":"Primeiro dia em Gent","em":"🏰","sub":"Chegue, cumprimente e peça um café.","scenes":[
S("Hotelier","🛎️","Goedemiddag! Welkom in Gent. Hoe heet u?","Boa tarde! Bem-vindo a Gent. Como se chama?",[
 ("Ik heet Ana. Aangenaam.","Chamo-me Ana. Prazer.",1,"Perfeito! Em Flandres diz-se muito «Aangenaam»."),
 ("Ik ben een frietje.","Sou uma batata frita.",0,"Haha! O hoteleiro riu-se: «frietje» é batata frita, não pessoa. Use «Ik heet…»."),
 ("Tot ziens!","Até à vista!",0,"Acabou de chegar e já se despede? «Tot ziens» é para sair.")]),
S("Hotelier","🛎️","Aangenaam, Ana. Hier is uw sleutel. Kamer twaalf.","Prazer, Ana. Aqui está a sua chave. Quarto doze.",[
 ("Dank u wel!","Muito obrigada!",1,"Boa! Educado e formal, ideal num hotel."),
 ("Nee, ik wil geen sleutel.","Não, não quero chave.",0,"Sem chave não entra no quarto! Agradeça: «Dank u wel»."),
 ("Goedemorgen!","Bom dia!",0,"São horas de tarde — «goedemiddag». Atenção às horas do dia.")]),
S("Ober","☕","Goedemiddag! Wat wilt u drinken?","Boa tarde! O que deseja beber?",[
 ("Een koffie, alstublieft.","Um café, por favor.",1,"Excelente pedido! «Alstublieft» = por favor."),
 ("Ik drink de stoel.","Bebo a cadeira.",0,"«Stoel» é cadeira! Para beber: koffie, thee, water."),
 ("Ik ben moe.","Estou cansada.",0,"Pode ser verdade, mas ele perguntou o que quer beber.")]),
S("Ober","☕","Natuurlijk. Wilt u ook iets eten?","Claro. Quer também comer alguma coisa?",[
 ("Ja, een koekje graag.","Sim, uma bolacha, por favor.",1,"Muito bem! «Graag» é a forma simpática de pedir."),
 ("Ja, ik ben vijftig jaar oud.","Sim, tenho cinquenta anos.",0,"Não era a pergunta! Responda sobre comer."),
 ("Nee, het café is groot.","Não, o café é grande.",0,"Fora de contexto. «Nee, dank u» seria a recusa educada.")]),
S("Ober","☕","Alstublieft. Dat is drie euro vijftig.","Aqui tem. São três euros e cinquenta.",[
 ("Alstublieft. Tot ziens!","Aqui tem. Até à vista!",1,"Pagou e despediu-se. Bem-vinda a Gent!"),
 ("Dat is te duur voor een boom.","É caro demais para uma árvore.",0,"Ele não percebeu a piada! Pague e agradeça."),
 ("Ik spreek geen water.","Não falo água.",0,"Haha, não! Pague com «Alstublieft».")])],
 "fim":"Parabéns! Cumprimentou, apresentou-se e pediu um café em Gent."})
A.append({"id":"a2","lvl":"A1","t":"Frietkot e novos amigos","em":"🍟","sub":"Peça batatas fritas e comece uma conversa.","scenes":[
S("Lotte","🍟","Hoi! Ben je nieuw hier? Ik ben Lotte.","Olá! És novo aqui? Eu sou a Lotte.",[
 ("Hoi Lotte! Ja, ik woon sinds gisteren in Antwerpen.","Olá, Lotte! Sim, vivo em Antuérpia desde ontem.",1,"Boa! Já conta onde vive."),
 ("Hoi! Ik ben een auto.","Olá! Sou um carro.",0,"Hmm… «Ik ben nieuw» ou «Ja, ik ben nieuw» serve."),
 ("Nee, dank u wel.","Não, obrigado.",0,"Respondeu a uma pergunta de sim/não com uma fórmula de cortesia estranha.")]),
S("Verkoper","🍟","Dag! Wat mag het zijn?","Olá! O que vai ser?",[
 ("Een grote friet met mayonaise, alstublieft.","Uma dose grande de batatas com maionese, por favor.",1,"A combinação flamenga clássica!"),
 ("Een grote friet met chocolade.","Uma dose grande com chocolate.",0,"A Lotte fez uma careta… Em Flandres é maionese!"),
 ("Ik heb honger niet.","Eu fome não tenho.",0,"A ordem das palavras falhou: «Ik heb honger» (tenho fome).")]),
S("Lotte","🍟","Lekker! Wat doe je in het dagelijks leven?","Que bom! O que fazes na vida?",[
 ("Ik ben leraar. En jij?","Sou professor. E tu?",1,"Boa! Devolveu a pergunta com «En jij?»."),
 ("Ik ben donderdag.","Sou quinta-feira.",0,"Profissão: «Ik ben leraar/verpleger/ingenieur»."),
 ("Ik eet de friet niet.","Não como as batatas.",0,"Mas acabou de as pedir!")]),
S("Lotte","🍟","Leuk! Zullen we morgen samen koffie drinken?","Que giro! Vamos beber um café juntos amanhã?",[
 ("Ja, graag! Hoe laat?","Sim, com prazer! A que horas?",1,"Perguntou a hora. Marcar encontro com sucesso!"),
 ("Nee, ik drink geen morgen.","Não, não bebo amanhã.",0,"«Morgen» é amanhã. Quer dizer «não posso»? «Sorry, ik kan niet»."),
 ("Ik heet Lotte.","Chamo-me Lotte.",0,"A Lotte é ela! Responda ao convite.")]),
S("Lotte","🍟","Om tien uur, bij het station. Tot morgen!","Às dez horas, na estação. Até amanhã!",[
 ("Perfect. Tot morgen, Lotte!","Perfeito. Até amanhã, Lotte!",1,"Combinado! Primeira amizade feita."),
 ("Tot nooit!","Até nunca!",0,"Ui! «Tot nooit» é sarcástico. Diga «Tot morgen»."),
 ("Welkom in België!","Bem-vinda à Bélgica!",0,"É você que é nova aqui, lembra-se?")])],
 "fim":"Fez uma amiga e combinou café! Em Flandres, as batatas fritas unem as pessoas."})
A.append({"id":"a3","lvl":"A2","t":"Perdido em Antuérpia","em":"🚆","sub":"Peça direções e compre bilhete.","scenes":[
S("Passante","🧭","Kan ik u helpen? U ziet er verloren uit.","Posso ajudá-lo? Parece perdido.",[
 ("Ja, graag. Waar is het Centraal Station?","Sim, por favor. Onde fica a estação central?",1,"Pergunta clara e educada."),
 ("Nee, ik ben zeker niet verloren, ik ben blij.","Não, não estou perdido, estou feliz.",0,"Divertido, mas precisa mesmo de ajuda!"),
 ("Ik heb een fiets gekocht.","Comprei uma bicicleta.",0,"Não responde à oferta de ajuda.")]),
S("Passante","🧭","Het is niet ver. Ga rechtdoor en neem de tweede straat links.","Não é longe. Siga em frente e vire na segunda rua à esquerda.",[
 ("Rechtdoor en dan de tweede straat links. Dank u!","Em frente e depois a segunda rua à esquerda. Obrigado!",1,"Repetir confirma que percebeu."),
 ("Dus ik moet naar rechts, de eerste straat?","Então devo ir para a direita, primeira rua?",0,"Errou: era «links» (esquerda) e a «tweede» (segunda)."),
 ("Ik begrijp u niet. Ik spreek Chinees.","Não o compreendo. Falo chinês.",0,"Mas você falou neerlandês até agora!")]),
S("Loket","🎫","Goedemorgen. Waarheen reist u?","Bom dia. Para onde viaja?",[
 ("Een enkele reis naar Gent, alstublieft.","Um bilhete simples para Gent, por favor.",1,"«Enkele reis» = ida; «heen en terug» = ida e volta."),
 ("Ik reis naar het weekend.","Viajo para o fim de semana.",0,"Destino = cidade. Ex.: «naar Gent»."),
 ("Ik wil een pizza met kaas.","Quero uma pizza com queijo.",0,"Está na bilheteira, não na pizzaria!")]),
S("Loket","🎫","Dat is elf euro twintig. Het vertrekt van spoor vier.","São onze euros e vinte. Parte da linha quatro.",[
 ("Kan ik met de kaart betalen?","Posso pagar com cartão?",1,"Pergunta útil em qualquer loja."),
 ("Spoor vier is een lekker spoor.","A linha quatro é uma linha saborosa.",0,"«Lekker» é para comida. Pague!"),
 ("Tot ziens, ik blijf hier.","Até à vista, fico aqui.",0,"E o comboio?")]),
S("Conducteur","🚆","Goedemorgen. Uw biljet, alstublieft.","Bom dia. O seu bilhete, por favor.",[
 ("Alstublieft. Stopt deze trein in Mechelen?","Aqui está. Este comboio pára em Mechelen?",1,"Verificar a paragem é inteligente."),
 ("Ik heb geen biljet, maar wel een hond.","Não tenho bilhete, mas tenho um cão.",0,"O revisor não ficou impressionado!"),
 ("Het regent veel vandaag.","Chove muito hoje.",0,"Verdade, mas ele pediu o bilhete.")])],
 "fim":"Chegou ao destino sem se perder! Perguntar direções é meio caminho andado."})
A.append({"id":"a4","lvl":"A2","t":"A casa nova em Leuven","em":"🏠","sub":"Visite um apartamento e negoceie a renda.","scenes":[
S("Verhuurder","🔑","Welkom! Dit is het appartement. Het heeft twee slaapkamers.","Bem-vindo! Este é o apartamento. Tem dois quartos.",[
 ("Mooi! Is de keuken ook nieuw?","Bonito! A cozinha também é nova?",1,"Pergunta natural durante uma visita."),
 ("Ik slaap in de badkamer.","Durmo na casa de banho.",0,"Confundiu quarto e casa de banho."),
 ("Ik ben getrouwd met de huur.","Sou casado com a renda.",0,"Humor à parte, faça uma pergunta sobre o apartamento.")]),
S("Verhuurder","🔑","Ja, de keuken is vorig jaar vernieuwd. De huur is zeshonderd euro per maand.","Sim, a cozinha foi renovada no ano passado. A renda é seiscentos euros por mês.",[
 ("Zijn de kosten voor water en elektriciteit inbegrepen?","Estão incluídas as despesas de água e eletricidade?",1,"Pergunta essencial ao arrendar."),
 ("Zeshonderd euro? Dat is mijn schoenmaat!","Seiscentos euros? É o meu número de sapato!",0,"Criativo, mas a pergunta financeira é mais útil."),
 ("Ik wil een rood appartement.","Quero um apartamento vermelho.",0,"A cor não vem no contrato.")]),
S("Verhuurder","🔑","De kosten zijn niet inbegrepen. Dat is ongeveer honderd euro extra.","As despesas não estão incluídas. São cerca de cem euros a mais.",[
 ("Dan is het mij iets te duur. Kunt u de prijs verlagen?","Então é um pouco caro para mim. Pode baixar o preço?",1,"Negociação educada com «kunt u»."),
 ("Prima, ik teken nu met mijn kat.","Ótimo, assino agora com o meu gato.",0,"Sem pensar? Cuidado com as despesas!"),
 ("Nee, ik huur nooit iets.","Não, nunca alugo nada.",0,"Veio visitar para quê?")]),
S("Verhuurder","🔑","Hmm. Ik kan tien euro minder vragen als u voor een jaar tekent.","Hmm. Posso pedir dez euros a menos se assinar por um ano.",[
 ("Akkoord. Wanneer kan ik het contract tekenen?","De acordo. Quando posso assinar o contrato?",1,"Fechou o negócio!"),
 ("Een jaar is te lang voor een dinsdag.","Um ano é muito para uma terça-feira.",0,"Não faz sentido… «Akkoord» fecha o negócio."),
 ("Ik begrijp niets, sorry.","Não percebo nada, desculpe.",0,"Você acabou de negociar tão bem!")])],
 "fim":"Parabéns! Negociou a renda e já tem casa em Leuven."})
A.append({"id":"a5","lvl":"B1","t":"O mistério da bicicleta roubada","em":"🚲","sub":"Faça queixa à polícia e explique o que aconteceu.","scenes":[
S("Agent","👮","Goedemorgen. Wat is er gebeurd?","Bom dia. O que aconteceu?",[
 ("Mijn fiets is gisteravond gestolen terwijl ik in het café zat.","A minha bicicleta foi roubada ontem à noite enquanto estava no café.",1,"Frase com «terwijl» e voz passiva simples: nível B1!"),
 ("Mijn fiets is gelukkig heel blij.","A minha bicicleta está felizmente muito feliz.",0,"O agente ficou confuso. Descreva o roubo."),
 ("Ik heb een nieuwe fiets gekocht.","Comprei uma bicicleta nova.",0,"Isso é o contrário do problema.")]),
S("Agent","👮","Kunt u de fiets beschrijven? Welk merk was het?","Pode descrever a bicicleta? Que marca era?",[
 ("Het was een blauwe stadsfiets van het merk Gazelle, met een mandje vooraan.","Era uma bicicleta urbana azul da marca Gazelle, com um cesto à frente.",1,"Descrição rica: cor, tipo, marca, detalhe."),
 ("Ze was groot. En rond.","Era grande. E redonda.",0,"Precisa de mais detalhes úteis."),
 ("Ik weet het niet, ik rijd nooit fiets.","Não sei, nunca ando de bicicleta.",0,"Então porque faz queixa?")]),
S("Agent","👮","Was de fiets op slot? En heeft u een bewijs van aankoop?","A bicicleta estava trancada? E tem comprovativo de compra?",[
 ("Ja, met een kettingslot. Het bewijs van aankoop heb ik thuis, ik stuur het vandaag door.","Sim, com cadeado de corrente. O comprovativo tenho em casa, envio-o hoje.",1,"Boa resposta dupla e promessa clara."),
 ("Het slot was gestolen, de fiets bleef staan.","O cadeado foi roubado, a bicicleta ficou.",0,"Contradição! Se ficou, não foi roubada."),
 ("Wat is een bewijs? Ik heb honger.","O que é um comprovativo? Tenho fome.",0,"Foque-se no processo!")]),
S("Agent","👮","Goed. We maken een proces-verbaal op. Is er iets wat u nog wilt toevoegen?","Bom. Vamos lavrar um auto. Quer acrescentar algo?",[
 ("Ja, er hangt een bewakingscamera bij het café. Misschien heeft die iets gefilmd.","Sim, há uma câmara de vigilância junto ao café. Talvez tenha filmado algo.",1,"Pista inteligente! O caso avança."),
 ("Nee, ik denk dat het een geest was.","Não, acho que foi um fantasma.",0,"Um fantasma não está coberto pelo seguro."),
 ("Ik wil mijn geld terug van de agent.","Quero o meu dinheiro de volta do agente.",0,"Não é culpa do agente!")]),
S("Agent","👮","Uitstekend. We nemen contact met u op zodra we meer weten.","Excelente. Contactamos assim que soubermos mais.",[
 ("Dank u wel. Hier is mijn telefoonnummer, u kunt me altijd bereiken.","Obrigado. Aqui está o meu número de telefone, pode sempre contactar-me.",1,"Fecho profissional e útil."),
 ("Ik bel u liever nooit meer.","Prefiro nunca mais lhe ligar.",0,"Mas quer a bicicleta de volta!"),
 ("Ik ga nu naar Spanje.","Vou agora para Espanha.",0,"E a investigação?")])],
 "fim":"Queixa registada com sucesso! Talvez a câmara resolva o mistério da bicicleta."})
A.append({"id":"a6","lvl":"B2","t":"Entrevista de emprego em Bruxelas","em":"💼","sub":"Mostre competência e negoceie as condições.","scenes":[
S("Mevrouw Peeters","👩‍💼","Welkom. Vertelt u eens: waarom wilt u bij ons werken?","Bem-vindo. Diga-me: porque quer trabalhar connosco?",[
 ("Uw bedrijf staat bekend om zijn innovatieve aanpak, en ik zou graag mijn ervaring in projectbeheer inzetten voor die groei.","A vossa empresa é conhecida pela abordagem inovadora e eu gostaria de pôr a minha experiência em gestão de projetos ao serviço desse crescimento.",1,"Resposta preparada, ligada à empresa."),
 ("Omdat ik een job nodig heb, om het even welke.","Porque preciso de um emprego, qualquer um.",0,"Sinceridade excessiva! Mostre motivação específica."),
 ("Mijn vriend werkt hier en hij zei dat het makkelijk is.","O meu amigo trabalha cá e disse que é fácil.",0,"Má ideia numa entrevista.")]),
S("Mevrouw Peeters","👩‍💼","Wat zou u uw grootste zwakte noemen?","Qual diria ser a sua maior fraqueza?",[
 ("Ik neem soms te veel hooi op mijn vork, maar ik leer prioriteiten stellen en taken delegeren.","Por vezes assumo trabalho a mais, mas estou a aprender a definir prioridades e delegar.",1,"Idiomática («hooi op zijn vork nemen») e construtiva."),
 ("Ik heb geen zwaktes. Ik ben perfect.","Não tenho fraquezas. Sou perfeito.",0,"Arrogância soa a falta de autocrítica."),
 ("Ik kom altijd te laat, maar dat is oké.","Chego sempre atrasado, mas não faz mal.",0,"Pontualidade é valorizada na Bélgica!")]),
S("Mevrouw Peeters","👩‍💼","Kunt u een situatie beschrijven waarin u een conflict met een collega hebt opgelost?","Pode descrever uma situação em que resolveu um conflito com um colega?",[
 ("Jazeker. We waren het oneens over de deadline; ik heb een gesprek georganiseerd waarin we beide standpunten bespraken en tot een compromis kwamen.","Claro. Discordávamos sobre o prazo; organizei uma conversa onde discutimos os dois pontos de vista e chegámos a um compromisso.",1,"Estrutura STAR: situação, ação, resultado."),
 ("Ik heb hem gewoon genegeerd tot hij vertrok.","Ignorei-o até ele sair.",0,"Evitar o conflito não é resolvê-lo."),
 ("Ik heb nooit conflicten, ik werk alleen.","Nunca tenho conflitos, trabalho sozinho.",0,"Equipa é essencial aqui.")]),
S("Mevrouw Peeters","👩‍💼","Dan het salaris. Wat verwacht u?","Passemos ao salário. O que espera?",[
 ("Op basis van mijn ervaring en de marktwaarde denk ik aan een bruto maandsalaris tussen drie- en vierduizend euro, maar ik sta open voor overleg.","Com base na experiência e no valor de mercado penso num salário bruto entre três e quatro mil euros, mas estou aberto a discussão.",1,"Faixa justificada e flexível."),
 ("Zoveel mogelijk. Een miljoen?","O máximo possível. Um milhão?",0,"Irrealista. Use uma faixa justificada."),
 ("Dat maakt mij niets uit, ik werk gratis.","Para mim tanto faz, trabalho de graça.",0,"Desvaloriza-se e levanta suspeitas.")])],
 "fim":"Entrevista dominada! Respostas estruturadas e vocabulário profissional fazem a diferença."})
A.append({"id":"a7","lvl":"C1","t":"O debate na câmara municipal","em":"🏛️","sub":"Argumente, concorde parcialmente e conclua.","scenes":[
S("Burgemeester","🏛️","Collega's, het voorstel om het stadscentrum autovrij te maken ligt op tafel. Wie wil het woord?","Colegas, a proposta de tornar o centro da cidade livre de carros está em cima da mesa. Quem pede a palavra?",[
 ("Dank u, voorzitter. Ik sta in principe achter het voorstel, mits er een degelijk alternatief voor het openbaar vervoer komt.","Obrigado, presidente. Em princípio apoio a proposta, desde que haja uma alternativa sólida nos transportes públicos.",1,"«Mits» (desde que) é conector típico de registo formal."),
 ("Ik vind het voorstel stom, punt.","Acho a proposta estúpida, ponto.",0,"Registo errado e sem argumentos."),
 ("Mag ik even naar het toilet?","Posso ir à casa de banho?",0,"Pode, mas perdeu a palavra!")]),
S("Raadslid","🗣️","Maar de handelaars vrezen een omzetdaling. Hoe antwoordt u daarop?","Mas os comerciantes temem uma queda no volume de negócios. Como responde?",[
 ("Die zorg is begrijpelijk, al tonen ervaringen in andere steden aan dat de voetgangersstroom op termijn juist toeneemt.","A preocupação é compreensível, embora experiências noutras cidades mostrem que o fluxo de peões aumenta a prazo.",1,"Concessão («al») + contra-argumento com evidência."),
 ("Handelaars hebben altijd ongelijk.","Os comerciantes estão sempre errados.",0,"Generalização que enfraquece o argumento."),
 ("Ik koop nooit iets in het centrum.","Nunca compro nada no centro.",0,"Argumento pessoal, irrelevante.")]),
S("Raadslid","🗣️","En wat met de bewoners die slecht te been zijn?","E os moradores com mobilidade reduzida?",[
 ("Daarvoor moeten we uitzonderingen en een aangepast deelvervoer voorzien; inclusiviteit mag geen bijzaak zijn.","Para isso devemos prever exceções e um transporte partilhado adaptado; a inclusão não pode ser acessória.",1,"Concreto e com princípio."),
 ("Zij kunnen toch gewoon sneller lopen?","Não podem simplesmente andar mais depressa?",0,"Insensível e desadequado."),
 ("Dat is hun probleem, niet het onze.","É problema deles, não nosso.",0,"Fatal num debate público.")]),
S("Burgemeester","🏛️","Ik stel voor dat we afronden. Heeft u een slotwoord?","Proponho que concluamos. Tem uma palavra final?",[
 ("Laten we een proefperiode van zes maanden afspreken, met een grondige evaluatie achteraf. Zo zetten we een voorzichtige maar ambitieuze stap.","Acordemos um período experimental de seis meses, com avaliação rigorosa depois. Assim damos um passo prudente mas ambicioso.",1,"Compromisso pragmático, o fecho perfeito."),
 ("Alles of niets. Ik stem tegen alles.","Tudo ou nada. Voto contra tudo.",0,"Bloqueio sem proposta."),
 ("Ik heb niets te zeggen.","Nada a dizer.",0,"Oportunidade desperdiçada.")])],
 "fim":"Debate vencido com argumentos! Registo formal, concessões e compromisso: eis o C1."})
json.dump(A,open("data/aventuras.json","w"),ensure_ascii=False,separators=(",",":"))
print(len(A),sum(len(a["scenes"]) for a in A))
