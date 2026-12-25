window.READINGS = window.READINGS || {};
window.READINGS.fr = (window.READINGS.fr || []).concat([
  {
    id: "fr-r-b1-1",
    level: "B1",
    kind: "diálogo",
    title: "Un entretien d'embauche",
    titlePt: "Uma entrevista de emprego",
    lines: [
      { s: "Recruteuse : Bonjour monsieur Morel, merci d'être venu.", t: "Recrutadora: Bom dia, senhor Morel, obrigada por ter vindo." },
      { s: "Candidat : Bonjour madame, merci de me recevoir.", t: "Candidato: Bom dia, senhora, obrigado por me receber." },
      { s: "Recruteuse : Pourriez-vous vous présenter en quelques mots ?", t: "Recrutadora: O senhor poderia se apresentar em poucas palavras?" },
      { s: "Candidat : J'ai trente ans et je travaille dans le commerce depuis six ans.", t: "Candidato: Tenho trinta anos e trabalho no comércio há seis anos." },
      { s: "Candidat : Après mes études à Lille, j'ai été embauché dans une entreprise de transport.", t: "Candidato: Depois dos meus estudos em Lille, fui contratado por uma empresa de transporte." },
      { s: "Recruteuse : Pourquoi souhaitez-vous quitter votre poste actuel ?", t: "Recrutadora: Por que o senhor deseja deixar o seu cargo atual?" },
      { s: "Candidat : J'aimerais avoir plus de responsabilités et diriger une équipe.", t: "Candidato: Eu gostaria de ter mais responsabilidades e de liderar uma equipe." },
      { s: "Recruteuse : Quelle est, selon vous, votre principale qualité ?", t: "Recrutadora: Qual é, na sua opinião, a sua principal qualidade?" },
      { s: "Candidat : Je pense que je sais écouter les clients et trouver des solutions rapidement.", t: "Candidato: Acho que sei ouvir os clientes e encontrar soluções rapidamente." },
      { s: "Recruteuse : Et votre plus grand défaut ?", t: "Recrutadora: E o seu maior defeito?" },
      { s: "Candidat : Je suis parfois trop perfectionniste, mais j'apprends à déléguer.", t: "Candidato: Às vezes sou perfeccionista demais, mas estou aprendendo a delegar." },
      { s: "Recruteuse : Ce poste demande de voyager une semaine par mois.", t: "Recrutadora: Este cargo exige viajar uma semana por mês." },
      { s: "Candidat : Cela ne me pose aucun problème, au contraire.", t: "Candidato: Isso não é nenhum problema para mim, pelo contrário." },
      { s: "Recruteuse : Très bien, nous vous donnerons une réponse avant la fin de la semaine.", t: "Recrutadora: Muito bem, daremos uma resposta ao senhor antes do fim da semana." }
    ],
    words: [
      { w: "un entretien d'embauche", t: "uma entrevista de emprego" },
      { w: "être embauché", t: "ser contratado" },
      { w: "le poste", t: "o cargo, a vaga" },
      { w: "diriger une équipe", t: "liderar uma equipe" },
      { w: "le défaut", t: "o defeito" },
      { w: "déléguer", t: "delegar" }
    ],
    quiz: [
      { q: "Há quanto tempo o candidato trabalha no comércio?", options: ["Três anos", "Dez anos", "Seis anos", "Um ano"], a: 2, why: "Ele diz: « Je travaille dans le commerce depuis six ans. »" },
      { q: "Por que ele quer mudar de emprego?", options: ["Quer mais responsabilidades", "Quer ganhar mais", "Não gosta do chefe", "Quer morar em outra cidade"], a: 0, why: "Ele diz: « J'aimerais avoir plus de responsabilités et diriger une équipe. »" },
      { q: "Que defeito ele menciona?", options: ["É desorganizado", "Chega atrasado", "É tímido", "É perfeccionista demais"], a: 3, why: "Ele diz: « Je suis parfois trop perfectionniste, mais j'apprends à déléguer. »" },
      { q: "O que o cargo exige?", options: ["Trabalhar aos sábados", "Viajar uma semana por mês", "Falar alemão", "Mudar para Lille"], a: 1, why: "A recrutadora diz: « Ce poste demande de voyager une semaine par mois. »" }
    ]
  },
  {
    id: "fr-r-b1-2",
    level: "B1",
    kind: "artigo",
    title: "Le télétravail, pour ou contre ?",
    titlePt: "Trabalho remoto: a favor ou contra?",
    lines: [
      { s: "Depuis quelques années, de plus en plus de Français travaillent depuis chez eux.", t: "Há alguns anos, cada vez mais franceses trabalham de casa." },
      { s: "Pour beaucoup de salariés, le premier avantage est le temps gagné.", t: "Para muitos funcionários, a primeira vantagem é o tempo ganho." },
      { s: "Ils n'ont plus besoin de passer deux heures par jour dans les transports.", t: "Eles não precisam mais passar duas horas por dia no transporte." },
      { s: "Certains en profitent pour faire du sport ou s'occuper de leurs enfants.", t: "Alguns aproveitam para praticar esporte ou cuidar dos filhos." },
      { s: "D'autres ont même quitté les grandes villes pour s'installer à la campagne.", t: "Outros até deixaram as grandes cidades para se instalar no campo." },
      { s: "Cependant, le télétravail n'a pas que des avantages.", t: "No entanto, o trabalho remoto não tem só vantagens." },
      { s: "Quand on travaille seul, on peut vite se sentir isolé.", t: "Quando se trabalha sozinho, é fácil se sentir isolado." },
      { s: "Il est aussi plus difficile de séparer la vie professionnelle de la vie privée.", t: "Também é mais difícil separar a vida profissional da vida pessoal." },
      { s: "Beaucoup de gens avouent qu'ils répondent à leurs messages tard le soir.", t: "Muita gente admite que responde às mensagens tarde da noite." },
      { s: "C'est pourquoi de nombreuses entreprises ont choisi une solution mixte.", t: "É por isso que muitas empresas escolheram uma solução mista." },
      { s: "Les employés viennent au bureau deux ou trois jours par semaine.", t: "Os funcionários vão ao escritório dois ou três dias por semana." },
      { s: "Le reste du temps, ils organisent leur journée comme ils le veulent.", t: "No resto do tempo, organizam o dia como quiserem." },
      { s: "Cette formule semble satisfaire à la fois les patrons et les salariés.", t: "Essa fórmula parece satisfazer tanto os patrões quanto os funcionários." }
    ],
    words: [
      { w: "le télétravail", t: "o trabalho remoto" },
      { w: "le salarié", t: "o funcionário, o assalariado" },
      { w: "profiter de", t: "aproveitar" },
      { w: "cependant", t: "no entanto" },
      { w: "se sentir isolé", t: "sentir-se isolado" },
      { w: "à la fois", t: "ao mesmo tempo, tanto... quanto" }
    ],
    quiz: [
      { q: "Qual é a primeira vantagem citada do trabalho remoto?", options: ["O salário maior", "O tempo ganho", "O silêncio", "A comida caseira"], a: 1, why: "O texto diz: « Le premier avantage est le temps gagné. »" },
      { q: "O que alguns trabalhadores fizeram graças ao trabalho remoto?", options: ["Mudaram de profissão", "Abriram empresas", "Pararam de trabalhar", "Mudaram-se para o campo"], a: 3, why: "O texto diz: « D'autres ont même quitté les grandes villes pour s'installer à la campagne. »" },
      { q: "Que desvantagem o texto menciona?", options: ["O isolamento", "O custo da internet", "A falta de computadores", "O barulho dos vizinhos"], a: 0, why: "O texto diz: « Quand on travaille seul, on peut vite se sentir isolé. »" },
      { q: "Que solução muitas empresas escolheram?", options: ["Proibir o trabalho remoto", "Fechar os escritórios", "Um modelo misto", "Reduzir os salários"], a: 2, why: "O texto diz: « De nombreuses entreprises ont choisi une solution mixte. »" }
    ]
  },
  {
    id: "fr-r-b1-3",
    level: "B1",
    kind: "e-mail",
    title: "Nouvelles de Montréal",
    titlePt: "Notícias de Montreal",
    lines: [
      { s: "Salut Julien, ça fait déjà trois mois que je suis arrivée au Québec !", t: "Oi, Julien, já faz três meses que cheguei ao Quebec!" },
      { s: "Je voulais t'écrire plus tôt, mais j'ai été débordée par mon nouveau travail.", t: "Eu queria ter escrito antes, mas fiquei atolada com o meu novo trabalho." },
      { s: "Montréal est une ville étonnante, où tout le monde passe du français à l'anglais sans effort.", t: "Montreal é uma cidade surpreendente, onde todo mundo passa do francês para o inglês sem esforço." },
      { s: "Au début, j'avais du mal à comprendre l'accent québécois.", t: "No começo, eu tinha dificuldade para entender o sotaque quebequense." },
      { s: "Ici, on dit « magasiner » pour faire les magasins et « un char » pour une voiture.", t: "Aqui se diz « magasiner » para ir às compras e « un char » para carro." },
      { s: "Mes collègues se moquent gentiment de moi quand je ne comprends pas une expression.", t: "Meus colegas zombam de mim com carinho quando não entendo uma expressão." },
      { s: "Ce qui me plaît le plus, c'est la gentillesse des gens.", t: "O que mais me agrada é a gentileza das pessoas." },
      { s: "En revanche, l'hiver me fait un peu peur.", t: "Por outro lado, o inverno me dá um pouco de medo." },
      { s: "On m'a dit que la température pouvait descendre jusqu'à moins trente degrés.", t: "Disseram-me que a temperatura pode cair até trinta graus negativos." },
      { s: "J'ai déjà acheté un énorme manteau et des bottes fourrées.", t: "Já comprei um casaco enorme e botas forradas." },
      { s: "Si tu viens me voir en février, je t'emmènerai goûter la tire d'érable sur la neige.", t: "Se você vier me ver em fevereiro, vou levar você para provar a bala de xarope de bordo na neve." },
      { s: "Donne-moi vite de tes nouvelles et embrasse tes parents pour moi.", t: "Mande notícias logo e dê um beijo nos seus pais por mim." },
      { s: "Je t'embrasse, Manon.", t: "Um beijo, Manon." }
    ],
    words: [
      { w: "être débordé(e)", t: "estar atolado(a), sobrecarregado(a)" },
      { w: "avoir du mal à", t: "ter dificuldade para" },
      { w: "se moquer de", t: "zombar de" },
      { w: "en revanche", t: "por outro lado" },
      { w: "le manteau", t: "o casaco" },
      { w: "donner de ses nouvelles", t: "mandar notícias" }
    ],
    quiz: [
      { q: "Há quanto tempo Manon está no Quebec?", options: ["Três meses", "Um mês", "Um ano", "Três semanas"], a: 0, why: "Ela escreve: « Ça fait déjà trois mois que je suis arrivée au Québec ! »" },
      { q: "O que foi difícil para ela no começo?", options: ["Encontrar moradia", "Fazer amigos", "Entender o sotaque quebequense", "Aprender inglês"], a: 2, why: "Ela escreve: « J'avais du mal à comprendre l'accent québécois. »" },
      { q: "O que ela mais gosta em Montreal?", options: ["A comida", "A gentileza das pessoas", "O clima", "Os preços"], a: 1, why: "Ela escreve: « Ce qui me plaît le plus, c'est la gentillesse des gens. »" },
      { q: "O que a preocupa?", options: ["O trabalho", "O custo de vida", "A saudade", "O inverno"], a: 3, why: "Ela escreve: « En revanche, l'hiver me fait un peu peur. »" }
    ]
  },
  {
    id: "fr-r-b1-4",
    level: "B1",
    kind: "história",
    title: "Le train de nuit",
    titlePt: "O trem noturno",
    lines: [
      { s: "Ce soir-là, Élise a failli rater le train de nuit pour Nice.", t: "Naquela noite, Élise quase perdeu o trem noturno para Nice." },
      { s: "Elle a couru sur le quai avec sa valise et elle est montée au dernier moment.", t: "Ela correu pela plataforma com a mala e subiu no último instante." },
      { s: "Dans son compartiment, un vieil homme lisait déjà, installé près de la fenêtre.", t: "Na cabine dela, um senhor idoso já estava lendo, instalado perto da janela." },
      { s: "Ils ont échangé un sourire, puis le train a démarré lentement.", t: "Eles trocaram um sorriso, e então o trem partiu lentamente." },
      { s: "Comme elle n'arrivait pas à dormir, Élise a commencé à discuter avec lui.", t: "Como não conseguia dormir, Élise começou a conversar com ele." },
      { s: "Il lui a raconté qu'il faisait ce voyage chaque année depuis quarante ans.", t: "Ele contou que fazia essa viagem todos os anos havia quarenta anos." },
      { s: "Autrefois, il le faisait avec sa femme, qui adorait voir la mer au réveil.", t: "Antigamente, fazia a viagem com a esposa, que adorava ver o mar ao acordar." },
      { s: "Depuis qu'elle était morte, il continuait seul, pour ne pas oublier.", t: "Desde que ela tinha morrido, ele continuava sozinho, para não esquecer." },
      { s: "Élise a été touchée par cette histoire et ils ont parlé pendant des heures.", t: "Élise ficou comovida com essa história, e eles conversaram por horas." },
      { s: "Elle s'est finalement endormie alors que le train traversait la Provence.", t: "Ela finalmente adormeceu enquanto o trem atravessava a Provença." },
      { s: "Quand elle s'est réveillée, le soleil se levait sur la Méditerranée.", t: "Quando acordou, o sol nascia sobre o Mediterrâneo." },
      { s: "Le vieil homme avait disparu, mais il avait laissé son livre sur le siège.", t: "O senhor tinha desaparecido, mas tinha deixado o livro dele no assento." },
      { s: "Sur la première page, il avait écrit : « Pour la jeune fille qui sait écouter. »", t: "Na primeira página, ele tinha escrito: « Para a moça que sabe escutar. »" }
    ],
    words: [
      { w: "faillir + infinitif", t: "quase (fazer algo)" },
      { w: "le quai", t: "a plataforma" },
      { w: "démarrer", t: "partir, dar a partida" },
      { w: "autrefois", t: "antigamente" },
      { w: "être touché(e)", t: "ficar comovido(a)" },
      { w: "s'endormir", t: "adormecer" }
    ],
    quiz: [
      { q: "O que quase aconteceu com Élise no início?", options: ["Ela perdeu a mala", "Ela quase perdeu o trem", "Ela pegou o trem errado", "Ela esqueceu a passagem"], a: 1, why: "O texto diz: « Élise a failli rater le train de nuit pour Nice. »" },
      { q: "Há quanto tempo o senhor fazia essa viagem?", options: ["Quarenta anos", "Dez anos", "Vinte anos", "Era a primeira vez"], a: 0, why: "O texto diz: « Il faisait ce voyage chaque année depuis quarante ans. »" },
      { q: "Por que ele continuava viajando sozinho?", options: ["Para trabalhar", "Para visitar os filhos", "Porque gostava de trens", "Para não esquecer a esposa"], a: 3, why: "O texto diz: « Depuis qu'elle était morte, il continuait seul, pour ne pas oublier. »" },
      { q: "O que o senhor deixou para Élise?", options: ["Uma carta", "O endereço dele", "O livro com uma dedicatória", "Uma fotografia"], a: 2, why: "O texto diz: « Il avait laissé son livre sur le siège » com a frase « Pour la jeune fille qui sait écouter. »" }
    ]
  },
  {
    id: "fr-r-b1-5",
    level: "B1",
    kind: "notícia",
    title: "Un centre-ville sans voitures",
    titlePt: "Um centro sem carros",
    lines: [
      { s: "À partir du premier septembre, les voitures seront interdites dans le centre de Valmont.", t: "A partir de primeiro de setembro, os carros serão proibidos no centro de Valmont." },
      { s: "La mairie a annoncé cette décision hier, après plusieurs mois de discussions.", t: "A prefeitura anunciou essa decisão ontem, depois de vários meses de discussões." },
      { s: "Seuls les bus, les vélos et les véhicules de secours pourront encore circuler.", t: "Somente os ônibus, as bicicletas e os veículos de emergência ainda poderão circular." },
      { s: "Selon la maire, l'objectif est de réduire la pollution et le bruit.", t: "Segundo a prefeita, o objetivo é reduzir a poluição e o barulho." },
      { s: "Trois parkings gratuits seront construits à l'entrée de la ville.", t: "Três estacionamentos gratuitos serão construídos na entrada da cidade." },
      { s: "Une navette électrique reliera ces parkings au centre toutes les dix minutes.", t: "Um micro-ônibus elétrico ligará esses estacionamentos ao centro a cada dez minutos." },
      { s: "Les habitants que nous avons rencontrés ont des avis très différents.", t: "Os moradores que encontramos têm opiniões bem diferentes." },
      { s: "« Enfin, mes enfants pourront jouer dans la rue », se réjouit une mère de famille.", t: "« Finalmente meus filhos vão poder brincar na rua », comemora uma mãe de família." },
      { s: "Les commerçants, eux, craignent de perdre une partie de leurs clients.", t: "Já os comerciantes temem perder parte dos clientes." },
      { s: "« Les gens n'aiment pas porter leurs achats sur un kilomètre », explique un libraire.", t: "« As pessoas não gostam de carregar as compras por um quilômetro », explica um livreiro." },
      { s: "Pour les rassurer, la mairie promet un service de livraison à vélo.", t: "Para tranquilizá-los, a prefeitura promete um serviço de entrega de bicicleta." },
      { s: "Un premier bilan sera présenté aux habitants au bout de six mois.", t: "Um primeiro balanço será apresentado aos moradores ao fim de seis meses." }
    ],
    words: [
      { w: "interdit", t: "proibido" },
      { w: "la mairie", t: "a prefeitura" },
      { w: "la navette", t: "o micro-ônibus (de ligação)" },
      { w: "se réjouir", t: "alegrar-se, comemorar" },
      { w: "craindre", t: "temer" },
      { w: "rassurer", t: "tranquilizar" }
    ],
    quiz: [
      { q: "Qual é o objetivo da medida, segundo a prefeita?", options: ["Atrair turistas", "Economizar dinheiro", "Reduzir a poluição e o barulho", "Vender mais bicicletas"], a: 2, why: "O texto diz: « L'objectif est de réduire la pollution et le bruit. »" },
      { q: "Que veículos ainda poderão circular?", options: ["Táxis e motos", "Ônibus, bicicletas e veículos de emergência", "Apenas carros elétricos", "Nenhum"], a: 1, why: "O texto diz: « Seuls les bus, les vélos et les véhicules de secours pourront encore circuler. »" },
      { q: "Do que os comerciantes têm medo?", options: ["De perder clientes", "Do aumento dos impostos", "Do barulho das obras", "De assaltos"], a: 0, why: "O texto diz: « Les commerçants, eux, craignent de perdre une partie de leurs clients. »" },
      { q: "O que a prefeitura promete aos comerciantes?", options: ["Aluguel mais barato", "Mais vagas na frente das lojas", "Um novo shopping", "Um serviço de entrega de bicicleta"], a: 3, why: "O texto diz: « La mairie promet un service de livraison à vélo. »" }
    ]
  },
  {
    id: "fr-r-b1-6",
    level: "B1",
    kind: "história",
    title: "La recette de ma grand-mère",
    titlePt: "A receita da minha avó",
    lines: [
      { s: "Quand j'étais enfant, je passais tous mes étés chez ma grand-mère, en Bretagne.", t: "Quando eu era criança, passava todos os verões na casa da minha avó, na Bretanha." },
      { s: "Chaque dimanche, elle préparait des crêpes pour toute la famille.", t: "Todo domingo, ela preparava crepes para a família inteira." },
      { s: "Elle n'utilisait jamais de balance et mesurait tout à l'œil.", t: "Ela nunca usava balança e media tudo no olho." },
      { s: "Je la regardais faire pendant des heures, assis sur un tabouret.", t: "Eu ficava horas olhando ela cozinhar, sentado em um banquinho." },
      { s: "Un jour, je lui ai demandé de m'écrire sa recette.", t: "Um dia, pedi a ela que escrevesse a receita para mim." },
      { s: "Elle a ri et m'a répondu que les bonnes recettes ne s'écrivaient pas.", t: "Ela riu e respondeu que as boas receitas não se escrevem." },
      { s: "Des années plus tard, j'ai voulu faire des crêpes pour mes propres enfants.", t: "Anos mais tarde, eu quis fazer crepes para os meus próprios filhos." },
      { s: "J'ai suivi une recette trouvée sur Internet, mais le goût n'était pas le même.", t: "Segui uma receita encontrada na internet, mas o sabor não era o mesmo." },
      { s: "J'ai essayé dix fois, en changeant la farine, le lait, le beurre.", t: "Tentei dez vezes, trocando a farinha, o leite, a manteiga." },
      { s: "Puis ma mère m'a rappelé un détail que j'avais complètement oublié.", t: "Então minha mãe me lembrou de um detalhe que eu tinha esquecido completamente." },
      { s: "Ma grand-mère ajoutait toujours une cuillère de cidre dans la pâte.", t: "Minha avó sempre acrescentava uma colher de sidra na massa." },
      { s: "Le dimanche suivant, toute la maison sentait comme autrefois.", t: "No domingo seguinte, a casa inteira tinha o cheiro de antigamente." },
      { s: "Mes enfants m'ont demandé la recette, et j'ai ri à mon tour.", t: "Meus filhos me pediram a receita, e foi a minha vez de rir." }
    ],
    words: [
      { w: "la recette", t: "a receita" },
      { w: "mesurer à l'œil", t: "medir no olho" },
      { w: "le goût", t: "o sabor" },
      { w: "la farine", t: "a farinha" },
      { w: "la pâte", t: "a massa" },
      { w: "à mon tour", t: "por minha vez" }
    ],
    quiz: [
      { q: "Onde o narrador passava os verões?", options: ["Na Provença", "Em Paris", "Na Normandia", "Na Bretanha"], a: 3, why: "O texto diz: « Je passais tous mes étés chez ma grand-mère, en Bretagne. »" },
      { q: "O que a avó respondeu quando ele pediu a receita?", options: ["Que as boas receitas não se escrevem", "Que era um segredo de família", "Que não sabia escrever", "Que escreveria depois"], a: 0, why: "O texto diz: « Elle m'a répondu que les bonnes recettes ne s'écrivaient pas. »" },
      { q: "Qual era o ingrediente esquecido?", options: ["Açúcar de baunilha", "Uma colher de sidra", "Manteiga salgada", "Um pouco de rum"], a: 1, why: "O texto diz: « Ma grand-mère ajoutait toujours une cuillère de cidre dans la pâte. »" },
      { q: "O que o narrador fez quando os filhos pediram a receita?", options: ["Escreveu no caderno", "Mandou por mensagem", "Riu, como a avó", "Ficou irritado"], a: 2, why: "O texto diz: « Mes enfants m'ont demandé la recette, et j'ai ri à mon tour. »" }
    ]
  },
  {
    id: "fr-r-b2-1",
    level: "B2",
    kind: "artigo",
    title: "La baguette, un patrimoine vivant",
    titlePt: "A baguete, um patrimônio vivo",
    lines: [
      { s: "Peu d'objets incarnent la France aussi bien que la baguette de pain.", t: "Poucos objetos encarnam a França tão bem quanto a baguete." },
      { s: "Contrairement à ce que l'on croit souvent, elle n'est pourtant pas si ancienne.", t: "Ao contrário do que se costuma pensar, ela não é, porém, tão antiga assim." },
      { s: "Sa forme allongée ne s'est vraiment imposée qu'au début du vingtième siècle.", t: "Seu formato alongado só se impôs de fato no início do século vinte." },
      { s: "Depuis, elle rythme la vie quotidienne de millions de personnes.", t: "Desde então, ela marca o ritmo do cotidiano de milhões de pessoas." },
      { s: "On l'achète le matin ou en rentrant du travail, et il est rare qu'elle arrive entière à la maison.", t: "Compra-se a baguete de manhã ou na volta do trabalho, e é raro que ela chegue inteira em casa." },
      { s: "En 2022, les savoir-faire artisanaux liés à la baguette ont été inscrits au patrimoine immatériel de l'humanité.", t: "Em 2022, os saberes artesanais ligados à baguete foram inscritos no patrimônio imaterial da humanidade." },
      { s: "Cette reconnaissance arrive toutefois à un moment où le métier de boulanger traverse une crise.", t: "Esse reconhecimento chega, contudo, em um momento em que a profissão de padeiro atravessa uma crise." },
      { s: "Dans les campagnes, des centaines de boulangeries ferment chaque année, faute de repreneur.", t: "No interior, centenas de padarias fecham todos os anos por falta de quem assuma o negócio." },
      { s: "Les horaires sont pénibles, puisqu'il faut se lever en pleine nuit pour pétrir la pâte.", t: "Os horários são penosos, já que é preciso levantar no meio da noite para sovar a massa." },
      { s: "Par ailleurs, la concurrence des supermarchés, qui vendent du pain industriel à bas prix, est féroce.", t: "Além disso, a concorrência dos supermercados, que vendem pão industrial a preço baixo, é feroz." },
      { s: "Pourtant, une nouvelle génération d'artisans redonne de l'espoir à la profession.", t: "No entanto, uma nova geração de artesãos devolve a esperança à profissão." },
      { s: "Beaucoup sont d'anciens cadres qui ont abandonné leur bureau pour apprendre à faire du pain.", t: "Muitos são ex-executivos que abandonaram o escritório para aprender a fazer pão." },
      { s: "Ils privilégient les farines locales et le levain naturel, quitte à vendre leur pain un peu plus cher.", t: "Eles privilegiam as farinhas locais e o fermento natural, mesmo que tenham de vender o pão um pouco mais caro." },
      { s: "Les clients, de leur côté, semblent prêts à payer davantage pour un produit de qualité.", t: "Os clientes, por sua vez, parecem dispostos a pagar mais por um produto de qualidade." },
      { s: "La baguette n'est donc pas une pièce de musée, mais une tradition qui continue de se réinventer.", t: "A baguete não é, portanto, uma peça de museu, e sim uma tradição que continua a se reinventar." }
    ],
    words: [
      { w: "incarner", t: "encarnar, simbolizar" },
      { w: "le savoir-faire", t: "o saber-fazer, a técnica" },
      { w: "faute de", t: "por falta de" },
      { w: "pétrir", t: "sovar, amassar" },
      { w: "le levain", t: "o fermento natural" },
      { w: "quitte à", t: "mesmo que isso signifique" }
    ],
    quiz: [
      { q: "O que o texto afirma sobre a idade da baguete?", options: ["Existe desde a Idade Média", "Foi criada por Napoleão", "Não é tão antiga quanto se pensa", "Surgiu depois de 1950"], a: 2, why: "O texto diz: « Elle n'est pourtant pas si ancienne » e que a forma só se impôs « au début du vingtième siècle »." },
      { q: "Por que muitas padarias do interior fecham?", options: ["Por falta de quem assuma o negócio", "Por falta de farinha", "Por causa de novas leis", "Porque as pessoas não comem mais pão"], a: 0, why: "O texto diz: « Des centaines de boulangeries ferment chaque année, faute de repreneur. »" },
      { q: "Quem são muitos dos novos padeiros artesanais?", options: ["Filhos de padeiros", "Estrangeiros recém-chegados", "Estudantes de gastronomia", "Ex-executivos que mudaram de carreira"], a: 3, why: "O texto diz: « Beaucoup sont d'anciens cadres qui ont abandonné leur bureau pour apprendre à faire du pain. »" },
      { q: "Qual é a conclusão do autor?", options: ["A baguete vai desaparecer", "A baguete é uma tradição que se reinventa", "O pão industrial é melhor", "A UNESCO errou ao reconhecê-la"], a: 1, why: "O texto conclui: « Une tradition qui continue de se réinventer. »" }
    ]
  },
  {
    id: "fr-r-b2-2",
    level: "B2",
    kind: "artigo",
    title: "Pourquoi dormons-nous ?",
    titlePt: "Por que dormimos?",
    lines: [
      { s: "Nous passons environ un tiers de notre vie à dormir, et pourtant le sommeil garde une part de mystère.", t: "Passamos cerca de um terço da vida dormindo e, no entanto, o sono conserva uma parcela de mistério." },
      { s: "Pendant longtemps, on a cru que le cerveau se mettait simplement au repos pendant la nuit.", t: "Durante muito tempo, acreditou-se que o cérebro simplesmente entrava em repouso durante a noite." },
      { s: "Or, les recherches récentes montrent qu'il reste au contraire extrêmement actif.", t: "Ora, as pesquisas recentes mostram que ele permanece, ao contrário, extremamente ativo." },
      { s: "C'est pendant le sommeil profond que les souvenirs de la journée sont triés et consolidés.", t: "É durante o sono profundo que as lembranças do dia são triadas e consolidadas." },
      { s: "Les informations jugées utiles sont transférées vers la mémoire à long terme, tandis que les autres sont effacées.", t: "As informações consideradas úteis são transferidas para a memória de longo prazo, enquanto as outras são apagadas." },
      { s: "Voilà pourquoi un étudiant qui révise toute la nuit retient généralement moins bien qu'un autre qui a dormi.", t: "É por isso que um estudante que revisa a noite inteira geralmente retém menos do que outro que dormiu." },
      { s: "Le sommeil joue également un rôle de nettoyage.", t: "O sono desempenha também um papel de limpeza." },
      { s: "Un liquide circule entre les neurones et évacue les déchets accumulés pendant les heures d'éveil.", t: "Um líquido circula entre os neurônios e elimina os resíduos acumulados durante as horas de vigília." },
      { s: "Si ce processus est perturbé de façon répétée, le risque de maladies neurologiques pourrait augmenter.", t: "Se esse processo for perturbado repetidamente, o risco de doenças neurológicas poderia aumentar." },
      { s: "Malheureusement, nous dormons en moyenne une heure de moins que nos grands-parents.", t: "Infelizmente, dormimos em média uma hora a menos do que os nossos avós." },
      { s: "Les écrans sont souvent mis en cause, car leur lumière retarde la production de mélatonine.", t: "As telas são frequentemente apontadas como culpadas, pois a luz delas retarda a produção de melatonina." },
      { s: "Les spécialistes conseillent donc d'éteindre son téléphone au moins une heure avant de se coucher.", t: "Os especialistas aconselham, portanto, desligar o celular pelo menos uma hora antes de se deitar." },
      { s: "Ils rappellent aussi qu'une sieste de vingt minutes suffit à améliorer la concentration.", t: "Eles lembram também que um cochilo de vinte minutos basta para melhorar a concentração." },
      { s: "Bien qu'elle soit mal vue dans certaines entreprises, cette habitude gagne peu à peu du terrain.", t: "Embora seja malvista em algumas empresas, essa prática ganha terreno pouco a pouco." },
      { s: "Dormir n'est donc pas une perte de temps, mais un investissement dont dépend notre santé.", t: "Dormir não é, portanto, perda de tempo, mas um investimento do qual depende a nossa saúde." }
    ],
    words: [
      { w: "le sommeil", t: "o sono" },
      { w: "or", t: "ora, acontece que" },
      { w: "trier", t: "triar, selecionar" },
      { w: "les déchets", t: "os resíduos" },
      { w: "mettre en cause", t: "apontar como culpado, responsabilizar" },
      { w: "la sieste", t: "o cochilo, a sesta" }
    ],
    quiz: [
      { q: "O que as pesquisas recentes mostram sobre o cérebro durante o sono?", options: ["Ele desliga completamente", "Ele permanece muito ativo", "Ele encolhe", "Ele só sonha"], a: 1, why: "O texto diz: « Il reste au contraire extrêmement actif. »" },
      { q: "O que acontece com as lembranças durante o sono profundo?", options: ["São triadas e consolidadas", "São todas apagadas", "São transformadas em sonhos", "Ficam inalteradas"], a: 0, why: "O texto diz: « Les souvenirs de la journée sont triés et consolidés. »" },
      { q: "Por que as telas prejudicam o sono?", options: ["Porque fazem barulho", "Porque cansam os olhos", "Porque causam dor de cabeça", "Porque a luz retarda a produção de melatonina"], a: 3, why: "O texto diz: « Leur lumière retarde la production de mélatonine. »" },
      { q: "Quanto tempo de cochilo basta para melhorar a concentração?", options: ["Cinco minutos", "Uma hora", "Vinte minutos", "Duas horas"], a: 2, why: "O texto diz: « Une sieste de vingt minutes suffit à améliorer la concentration. »" }
    ]
  },
  {
    id: "fr-r-b2-3",
    level: "B2",
    kind: "diálogo",
    title: "Faut-il quitter les réseaux sociaux ?",
    titlePt: "Devemos sair das redes sociais?",
    lines: [
      { s: "Nadia : Tu sais que j'ai supprimé tous mes comptes sur les réseaux sociaux le mois dernier ?", t: "Nadia: Sabia que eu apaguei todas as minhas contas nas redes sociais no mês passado?" },
      { s: "Bastien : Sérieusement ? Je me demandais justement pourquoi tu ne publiais plus rien.", t: "Bastien: Sério? Eu estava justamente me perguntando por que você não postava mais nada." },
      { s: "Nadia : Je me suis rendu compte que j'y passais près de trois heures par jour.", t: "Nadia: Percebi que eu passava quase três horas por dia nelas." },
      { s: "Bastien : D'accord, mais tu ne crains pas de te couper du monde ?", t: "Bastien: Tudo bem, mas você não tem medo de se isolar do mundo?" },
      { s: "Nadia : Au contraire, j'ai l'impression d'avoir retrouvé du temps pour mes vrais amis.", t: "Nadia: Pelo contrário, tenho a impressão de ter recuperado tempo para os meus amigos de verdade." },
      { s: "Bastien : Moi, sans les réseaux, je n'aurais jamais trouvé mon emploi actuel.", t: "Bastien: Eu, sem as redes, nunca teria encontrado o meu emprego atual." },
      { s: "Nadia : Je ne nie pas qu'ils soient utiles, je dis simplement qu'ils sont conçus pour nous rendre dépendants.", t: "Nadia: Não nego que sejam úteis, só digo que são concebidas para nos tornar dependentes." },
      { s: "Bastien : Tu exagères un peu, chacun est libre de poser son téléphone.", t: "Bastien: Você está exagerando um pouco, cada um é livre para largar o celular." },
      { s: "Nadia : En théorie, oui, mais des milliers d'ingénieurs travaillent pour que tu n'y arrives pas.", t: "Nadia: Em teoria, sim, mas milhares de engenheiros trabalham para que você não consiga." },
      { s: "Bastien : Admettons, mais c'est aussi grâce à ces plateformes que certaines causes se font entendre.", t: "Bastien: Vá lá, mas é também graças a essas plataformas que certas causas se fazem ouvir." },
      { s: "Nadia : C'est vrai, à condition que l'information soit fiable, ce qui est loin d'être toujours le cas.", t: "Nadia: É verdade, desde que a informação seja confiável, o que está longe de ser sempre o caso." },
      { s: "Bastien : Là-dessus, je te rejoins : j'ai moi-même partagé une fausse nouvelle la semaine dernière.", t: "Bastien: Nisso eu concordo com você: eu mesmo compartilhei uma notícia falsa na semana passada." },
      { s: "Nadia : Tu vois ! Essaie au moins une semaine sans, juste pour voir ce que ça change.", t: "Nadia: Está vendo! Tente pelo menos uma semana sem, só para ver o que muda." },
      { s: "Bastien : Une semaine, c'est beaucoup… disons un week-end, et on en reparle lundi.", t: "Bastien: Uma semana é muito… digamos um fim de semana, e a gente conversa de novo na segunda." },
      { s: "Nadia : Marché conclu, mais je te préviens : je vérifierai auprès de ta sœur !", t: "Nadia: Negócio fechado, mas já aviso: vou conferir com a sua irmã!" }
    ],
    words: [
      { w: "se rendre compte", t: "perceber, dar-se conta" },
      { w: "se couper du monde", t: "isolar-se do mundo" },
      { w: "être conçu pour", t: "ser concebido para" },
      { w: "admettons", t: "vá lá, suponhamos" },
      { w: "fiable", t: "confiável" },
      { w: "marché conclu", t: "negócio fechado" }
    ],
    quiz: [
      { q: "Por que Nadia apagou as contas?", options: ["Foi vítima de um golpe", "O celular quebrou", "Brigou com amigos", "Percebeu que passava quase três horas por dia nelas"], a: 3, why: "Ela diz: « Je me suis rendu compte que j'y passais près de trois heures par jour. »" },
      { q: "Que argumento Bastien usa a favor das redes?", options: ["Elas são gratuitas", "Ele encontrou o emprego atual graças a elas", "Elas ajudam a dormir", "Ele ganha dinheiro postando"], a: 1, why: "Ele diz: « Sans les réseaux, je n'aurais jamais trouvé mon emploi actuel. »" },
      { q: "Em que ponto Bastien concorda com Nadia?", options: ["Sobre as notícias falsas", "Sobre a perda de tempo", "Sobre os engenheiros", "Sobre os amigos de verdade"], a: 0, why: "Ele diz: « Là-dessus, je te rejoins : j'ai moi-même partagé une fausse nouvelle. »" },
      { q: "O que Bastien aceita fazer no final?", options: ["Apagar todas as contas", "Ficar uma semana sem redes", "Ficar um fim de semana sem redes", "Nada"], a: 2, why: "Ele diz: « Disons un week-end, et on en reparle lundi. »" }
    ]
  },
  {
    id: "fr-r-b2-4",
    level: "B2",
    kind: "história",
    title: "Le gardien du phare",
    titlePt: "O guardião do farol",
    lines: [
      { s: "Yann avait gardé le phare de l'île pendant trente-deux ans lorsqu'on lui annonça qu'il serait automatisé.", t: "Yann tinha cuidado do farol da ilha por trinta e dois anos quando lhe anunciaram que ele seria automatizado." },
      { s: "La lettre de l'administration, sèche et polie, tenait en quatre lignes.", t: "A carta da administração, seca e educada, cabia em quatro linhas." },
      { s: "On le remerciait pour ses services et on l'invitait à quitter les lieux avant la fin du mois.", t: "Agradeciam-lhe pelos serviços e o convidavam a deixar o local antes do fim do mês." },
      { s: "Il relut le papier trois fois, puis le plia soigneusement et le glissa dans sa poche.", t: "Ele releu o papel três vezes, depois o dobrou cuidadosamente e o enfiou no bolso." },
      { s: "Ce soir-là, comme tous les soirs, il monta les deux cent douze marches pour allumer la lampe.", t: "Naquela noite, como todas as noites, ele subiu os duzentos e doze degraus para acender a lâmpada." },
      { s: "Du sommet, il regarda les bateaux de pêche qui rentraient au port avant la tempête.", t: "Do alto, ele observou os barcos de pesca que voltavam ao porto antes da tempestade." },
      { s: "Il connaissait chacun d'eux par son nom, et la plupart des marins lui devaient au moins une nuit paisible.", t: "Ele conhecia cada um deles pelo nome, e a maioria dos marinheiros lhe devia pelo menos uma noite tranquila." },
      { s: "Qu'allait-il faire de ses journées, lui qui n'avait jamais vécu ailleurs que face à l'océan ?", t: "O que ele ia fazer dos seus dias, ele que nunca tinha vivido em outro lugar que não diante do oceano?" },
      { s: "Sa fille lui avait proposé de venir s'installer chez elle, à Rennes, dans un appartement sans horizon.", t: "A filha lhe havia proposto ir morar com ela, em Rennes, em um apartamento sem horizonte." },
      { s: "Il avait répondu qu'il réfléchirait, tout en sachant qu'il n'en ferait rien.", t: "Ele tinha respondido que ia pensar, mesmo sabendo que não faria nada disso." },
      { s: "Le dernier jour, les pêcheurs vinrent le chercher avec une proposition inattendue.", t: "No último dia, os pescadores vieram buscá-lo com uma proposta inesperada." },
      { s: "Ils avaient racheté la vieille maison du port et voulaient en faire un petit musée de la mer.", t: "Eles tinham comprado a velha casa do porto e queriam transformá-la em um pequeno museu do mar." },
      { s: "Il leur fallait quelqu'un qui sache raconter les tempêtes, les naufrages et les nuits de brouillard.", t: "Precisavam de alguém que soubesse contar as tempestades, os naufrágios e as noites de neblina." },
      { s: "Yann ne dit rien, mais ses yeux brillèrent comme la lampe qu'il avait tant de fois allumée.", t: "Yann não disse nada, mas seus olhos brilharam como a lâmpada que ele tantas vezes havia acendido." },
      { s: "Aujourd'hui encore, les visiteurs l'écoutent, et le phare, lui, continue de tourner tout seul.", t: "Ainda hoje, os visitantes o escutam, e o farol, por sua vez, continua a girar sozinho." }
    ],
    words: [
      { w: "le phare", t: "o farol" },
      { w: "plier", t: "dobrar" },
      { w: "la marche", t: "o degrau" },
      { w: "paisible", t: "tranquilo, pacífico" },
      { w: "le naufrage", t: "o naufrágio" },
      { w: "le brouillard", t: "a neblina" }
    ],
    quiz: [
      { q: "O que a carta anunciava a Yann?", options: ["Que o farol seria automatizado", "Que ele seria promovido", "Que o farol seria demolido", "Que ele receberia um prêmio"], a: 0, why: "O texto diz: « On lui annonça qu'il serait automatisé. »" },
      { q: "O que a filha lhe propôs?", options: ["Comprar um barco", "Ficar na ilha com ela", "Ir morar com ela em Rennes", "Viajar pelo mundo"], a: 2, why: "O texto diz: « Sa fille lui avait proposé de venir s'installer chez elle, à Rennes. »" },
      { q: "O que os pescadores queriam fazer com a casa do porto?", options: ["Um restaurante", "Um pequeno museu do mar", "Um hotel", "Uma escola de pesca"], a: 1, why: "O texto diz: « Voulaient en faire un petit musée de la mer. »" },
      { q: "Como Yann reagiu à proposta?", options: ["Recusou educadamente", "Chorou e foi embora", "Pediu tempo para pensar", "Não disse nada, mas os olhos brilharam"], a: 3, why: "O texto diz: « Yann ne dit rien, mais ses yeux brillèrent. »" }
    ]
  },
  {
    id: "fr-r-b2-5",
    level: "B2",
    kind: "e-mail",
    title: "Lettre de réclamation",
    titlePt: "Carta de reclamação",
    lines: [
      { s: "Madame, Monsieur, je me permets de vous écrire au sujet de ma commande du 3 mars.", t: "Prezados senhores, tomo a liberdade de lhes escrever a respeito do meu pedido de 3 de março." },
      { s: "J'avais commandé sur votre site un lave-linge qui devait être livré sous cinq jours.", t: "Eu havia encomendado no seu site uma máquina de lavar que deveria ser entregue em até cinco dias." },
      { s: "Or, l'appareil n'est arrivé que trois semaines plus tard, sans que j'aie été prévenue du retard.", t: "Ora, o aparelho só chegou três semanas depois, sem que eu tivesse sido avisada do atraso." },
      { s: "J'ai dû prendre deux jours de congé pour attendre un livreur qui ne s'est jamais présenté.", t: "Tive de tirar dois dias de folga para esperar um entregador que nunca apareceu." },
      { s: "Lorsque la machine a enfin été livrée, j'ai constaté que la porte était fissurée.", t: "Quando a máquina finalmente foi entregue, constatei que a porta estava trincada." },
      { s: "J'ai immédiatement signalé le problème à votre service client, photos à l'appui.", t: "Comuniquei imediatamente o problema ao seu serviço de atendimento, com fotos como prova." },
      { s: "On m'a alors assuré qu'un technicien me rappellerait dans les quarante-huit heures.", t: "Garantiram-me então que um técnico me ligaria de volta em até quarenta e oito horas." },
      { s: "Dix jours se sont écoulés depuis, et je n'ai toujours reçu aucun appel.", t: "Passaram-se dez dias desde então, e eu ainda não recebi nenhuma ligação." },
      { s: "Vous comprendrez que je sois particulièrement déçue par la qualité de votre service.", t: "Os senhores compreenderão que eu esteja particularmente decepcionada com a qualidade do seu serviço." },
      { s: "Je vous demande donc de procéder à l'échange de l'appareil dans les plus brefs délais.", t: "Peço, portanto, que procedam à troca do aparelho o mais rápido possível." },
      { s: "Je souhaiterais également obtenir un dédommagement pour les deux journées de travail perdues.", t: "Eu gostaria também de obter uma indenização pelos dois dias de trabalho perdidos." },
      { s: "À défaut de réponse sous quinze jours, je me verrai contrainte de saisir une association de consommateurs.", t: "Na falta de resposta em até quinze dias, serei obrigada a recorrer a uma associação de consumidores." },
      { s: "Vous trouverez ci-joint la facture ainsi que les photographies du produit endommagé.", t: "Seguem em anexo a nota fiscal e as fotografias do produto danificado." },
      { s: "Dans l'attente de votre réponse, je vous prie d'agréer, Madame, Monsieur, mes salutations distinguées.", t: "No aguardo de sua resposta, queiram aceitar, prezados senhores, as minhas cordiais saudações." }
    ],
    words: [
      { w: "la commande", t: "o pedido, a encomenda" },
      { w: "livrer", t: "entregar" },
      { w: "prévenir", t: "avisar" },
      { w: "le dédommagement", t: "a indenização" },
      { w: "dans les plus brefs délais", t: "o mais rápido possível" },
      { w: "ci-joint", t: "em anexo" }
    ],
    quiz: [
      { q: "Qual foi o primeiro problema com o pedido?", options: ["O preço estava errado", "Chegou o produto errado", "Chegou com três semanas de atraso, sem aviso", "O pedido foi cancelado"], a: 2, why: "O texto diz: « L'appareil n'est arrivé que trois semaines plus tard, sans que j'aie été prévenue du retard. »" },
      { q: "Que defeito a máquina apresentava?", options: ["Não ligava", "A porta estava trincada", "Fazia muito barulho", "Vazava água"], a: 1, why: "O texto diz: « J'ai constaté que la porte était fissurée. »" },
      { q: "O que a cliente exige, além da troca?", options: ["Um pedido de desculpas público", "Um desconto na próxima compra", "A demissão do entregador", "Uma indenização pelos dois dias de trabalho perdidos"], a: 3, why: "O texto diz: « Obtenir un dédommagement pour les deux journées de travail perdues. »" },
      { q: "O que ela fará se não houver resposta em quinze dias?", options: ["Recorrerá a uma associação de consumidores", "Irá à loja pessoalmente", "Publicará nas redes sociais", "Desistirá da reclamação"], a: 0, why: "O texto diz: « Je me verrai contrainte de saisir une association de consommateurs. »" }
    ]
  },
  {
    id: "fr-r-b2-6",
    level: "B2",
    kind: "reportagem",
    title: "Dakar, capitale créative",
    titlePt: "Dacar, capital criativa",
    lines: [
      { s: "Il suffit de se promener dans les rues de Dakar pour comprendre que la ville vit au rythme de la création.", t: "Basta passear pelas ruas de Dacar para compreender que a cidade vive no ritmo da criação." },
      { s: "Les murs du quartier de la Médina sont couverts de fresques aux couleurs éclatantes.", t: "Os muros do bairro da Medina são cobertos de afrescos de cores vibrantes." },
      { s: "Tous les deux ans, la Biennale d'art contemporain attire des artistes venus de tout le continent.", t: "A cada dois anos, a Bienal de arte contemporânea atrai artistas vindos de todo o continente." },
      { s: "Mais c'est peut-être dans la mode que le dynamisme sénégalais est le plus visible.", t: "Mas é talvez na moda que o dinamismo senegalês é mais visível." },
      { s: "De jeunes stylistes revisitent les tissus traditionnels, comme le wax ou le bazin, avec des coupes résolument modernes.", t: "Jovens estilistas revisitam os tecidos tradicionais, como o wax ou o bazin, com cortes decididamente modernos." },
      { s: "Leurs collections se vendent désormais à Paris, à New York et à Lagos.", t: "As coleções deles agora são vendidas em Paris, Nova York e Lagos." },
      { s: "La musique n'est pas en reste : le mbalax, popularisé dans les années quatre-vingt, se mêle aujourd'hui au rap et à l'électro.", t: "A música não fica atrás: o mbalax, popularizado nos anos oitenta, mistura-se hoje ao rap e à música eletrônica." },
      { s: "Dans cette ville, on passe sans cesse du wolof au français, parfois au milieu d'une même phrase.", t: "Nessa cidade, passa-se sem parar do wolof ao francês, às vezes no meio de uma mesma frase." },
      { s: "Ce mélange des langues nourrit une littérature et un cinéma d'une grande originalité.", t: "Essa mistura de línguas alimenta uma literatura e um cinema de grande originalidade." },
      { s: "Tout n'est pas rose pour autant : les artistes manquent souvent de lieux pour exposer et de financements.", t: "Nem por isso tudo são flores: os artistas muitas vezes carecem de lugares para expor e de financiamento." },
      { s: "Beaucoup doivent exercer un second métier pour pouvoir continuer à créer.", t: "Muitos precisam exercer uma segunda profissão para poder continuar criando." },
      { s: "Certains ont donc choisi de s'unir et de transformer d'anciens entrepôts en ateliers collectifs.", t: "Alguns escolheram então se unir e transformar antigos galpões em ateliês coletivos." },
      { s: "« Ici, personne ne nous attend, alors nous inventons nos propres règles », résume une jeune peintre.", t: "« Aqui ninguém está nos esperando, então inventamos as nossas próprias regras », resume uma jovem pintora." },
      { s: "Cette énergie fait de Dakar l'une des scènes culturelles les plus passionnantes du monde francophone.", t: "Essa energia faz de Dacar uma das cenas culturais mais apaixonantes do mundo francófono." }
    ],
    words: [
      { w: "la fresque", t: "o afresco, o mural" },
      { w: "éclatant", t: "vibrante, brilhante" },
      { w: "le tissu", t: "o tecido" },
      { w: "ne pas être en reste", t: "não ficar atrás" },
      { w: "pour autant", t: "nem por isso" },
      { w: "l'entrepôt", t: "o galpão, o armazém" }
    ],
    quiz: [
      { q: "Com que frequência acontece a Bienal de arte contemporânea?", options: ["Todo ano", "A cada dois anos", "A cada cinco anos", "Todo mês"], a: 1, why: "O texto diz: « Tous les deux ans, la Biennale d'art contemporain attire des artistes. »" },
      { q: "O que os jovens estilistas fazem?", options: ["Copiam a moda europeia", "Abandonam os tecidos locais", "Trabalham só para turistas", "Revisitam tecidos tradicionais com cortes modernos"], a: 3, why: "O texto diz: « De jeunes stylistes revisitent les tissus traditionnels […] avec des coupes résolument modernes. »" },
      { q: "Que dificuldade os artistas enfrentam?", options: ["Falta de lugares para expor e de financiamento", "Censura do governo", "Falta de público", "Excesso de concorrência estrangeira"], a: 0, why: "O texto diz: « Les artistes manquent souvent de lieux pour exposer et de financements. »" },
      { q: "Que solução alguns artistas encontraram?", options: ["Emigrar para a França", "Parar de criar", "Transformar galpões em ateliês coletivos", "Vender apenas pela internet"], a: 2, why: "O texto diz: « Transformer d'anciens entrepôts en ateliers collectifs. »" }
    ]
  }
]);
