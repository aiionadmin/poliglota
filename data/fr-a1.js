window.COURSE_DATA = window.COURSE_DATA || {};
window.COURSE_DATA.fr = window.COURSE_DATA.fr || {};
window.COURSE_DATA.fr.A1 = {
  title: "Iniciante",
  goal: "Ao terminar este nível, você consegue se apresentar, falar da família, da rotina e da comida, dizer números e horas e se virar em situações simples do dia a dia.",
  units: [
    {
      id: "fr-a1-1",
      title: "Saudações e apresentações",
      desc: "Cumprimentar, despedir-se, dizer o nome e a nacionalidade com o verbo être.",
      vocab: [
        { w: "bonjour", t: "bom dia / olá", ex: "Bonjour, je m'appelle Ana.", ext: "Olá, eu me chamo Ana." },
        { w: "bonsoir", t: "boa noite (ao chegar)", ex: "Bonsoir, madame Dupont.", ext: "Boa noite, senhora Dupont." },
        { w: "salut", t: "oi / tchau (informal)", ex: "Salut, ça va ?", ext: "Oi, tudo bem?" },
        { w: "au revoir", t: "até logo / tchau", ex: "Au revoir et à demain !", ext: "Tchau e até amanhã!" },
        { w: "merci", t: "obrigado(a)", ex: "Merci beaucoup pour ton aide.", ext: "Muito obrigado pela sua ajuda." },
        { w: "s'il vous plaît", t: "por favor (formal)", ex: "Un café, s'il vous plaît.", ext: "Um café, por favor." },
        { w: "pardon", t: "desculpe / com licença", ex: "Pardon, vous êtes monsieur Martin ?", ext: "Desculpe, o senhor é o senhor Martin?" },
        { w: "oui", t: "sim", ex: "Oui, je suis brésilien.", ext: "Sim, eu sou brasileiro." },
        { w: "non", t: "não", ex: "Non, je ne suis pas français.", ext: "Não, eu não sou francês." },
        { w: "monsieur", t: "senhor", ex: "Bonjour, monsieur.", ext: "Bom dia, senhor." },
        { w: "madame", t: "senhora", ex: "Merci, madame.", ext: "Obrigado, senhora." },
        { w: "le prénom", t: "o primeiro nome", ex: "Mon prénom est Lucas.", ext: "Meu primeiro nome é Lucas." },
        { w: "le nom", t: "o nome / o sobrenome", ex: "Quel est votre nom ?", ext: "Qual é o seu nome?" },
        { w: "enchanté", t: "muito prazer", ex: "Enchanté, je suis Pierre.", ext: "Muito prazer, eu sou o Pierre." }
      ],
      grammar: [
        {
          title: "Verbo être no presente e as letras finais mudas",
          explain: "O verbo être (ser/estar) é irregular: je suis, tu es, il/elle est, nous sommes, vous êtes, ils/elles sont. Em francês o pronome sujeito é obrigatório: nunca diga apenas \"Suis brésilien\". Dica de pronúncia: a maioria das consoantes finais não é pronunciada, então \"suis\" soa como \"sui\", \"est\" como \"é\" e \"sont\" como \"son\" (nasal). O -e final sem acento também é mudo. O erro típico do brasileiro é pronunciar todas as letras como em português.",
          examples: [
            { s: "Je suis brésilien.", t: "Eu sou brasileiro." },
            { s: "Elle est professeur.", t: "Ela é professora." },
            { s: "Nous sommes à Paris.", t: "Nós estamos em Paris." },
            { s: "Ils sont français.", t: "Eles são franceses." }
          ]
        },
        {
          title: "Tu ou vous e o verbo s'appeler",
          explain: "Use \"tu\" com amigos, família e crianças; use \"vous\" com desconhecidos, pessoas mais velhas, em situações formais e também para falar com várias pessoas. Na dúvida, comece com \"vous\": tratar um desconhecido por \"tu\" pode soar mal-educado. Para dizer o nome, usa-se s'appeler: je m'appelle, tu t'appelles, il/elle s'appelle, vous vous appelez. As formas appelle, appelles e appellent têm a mesma pronúncia, pois as terminações -e, -es e -ent dos verbos são mudas.",
          examples: [
            { s: "Comment tu t'appelles ?", t: "Como você se chama? (informal)" },
            { s: "Comment vous appelez-vous ?", t: "Como o senhor / a senhora se chama? (formal)" },
            { s: "Je m'appelle Camille.", t: "Eu me chamo Camille." },
            { s: "Il s'appelle Thomas.", t: "Ele se chama Thomas." }
          ]
        }
      ],
      phrases: [
        { s: "Comment ça va ?", t: "Como vai?" },
        { s: "Ça va bien, merci. Et vous ?", t: "Vou bem, obrigado. E o senhor / a senhora?" },
        { s: "Je suis brésilienne.", t: "Eu sou brasileira." },
        { s: "Vous êtes d'où ?", t: "De onde o senhor / a senhora é?" },
        { s: "Je ne comprends pas.", t: "Eu não entendo." },
        { s: "À bientôt !", t: "Até breve!" }
      ],
      quiz: [
        { q: "Complete: Elle ___ médecin.", options: ["suis", "es", "est", "sont"], a: 2, why: "Terceira pessoa do singular de être: elle est." },
        { q: "Como se diz \"muito prazer\" em francês?", options: ["Enchanté", "Pardon", "Salut", "Merci"], a: 0, why: "\"Enchanté\" é a fórmula usada ao conhecer alguém." },
        { q: "Complete: Nous ___ brésiliens.", options: ["êtes", "sont", "suis", "sommes"], a: 3, why: "Com nous, o verbo être fica: nous sommes." },
        { q: "Para falar com um desconhecido mais velho, qual pronome usar?", options: ["tu", "vous", "il", "je"], a: 1, why: "\"Vous\" é o tratamento formal e de respeito." },
        { q: "Complete: Je ___ Paulo.", options: ["m'appelle", "t'appelles", "s'appelle", "vous appelez"], a: 0, why: "Com je, o verbo s'appeler fica: je m'appelle." },
        { q: "Na palavra \"salut\", a letra final t:", options: ["é pronunciada com força", "soa como d", "é muda", "soa como s"], a: 2, why: "A maioria das consoantes finais em francês não é pronunciada." }
      ]
    },
    {
      id: "fr-a1-2",
      title: "Família e pessoas",
      desc: "Apresentar a família usando o verbo avoir, os artigos e o gênero dos substantivos.",
      vocab: [
        { w: "la famille", t: "a família", ex: "Ma famille est grande.", ext: "Minha família é grande." },
        { w: "le père", t: "o pai", ex: "Mon père est médecin.", ext: "Meu pai é médico." },
        { w: "la mère", t: "a mãe", ex: "Ma mère s'appelle Sophie.", ext: "Minha mãe se chama Sophie." },
        { w: "le frère", t: "o irmão", ex: "J'ai un frère.", ext: "Eu tenho um irmão." },
        { w: "la sœur", t: "a irmã", ex: "Ma sœur a dix ans.", ext: "Minha irmã tem dez anos." },
        { w: "le fils", t: "o filho", ex: "Leur fils est étudiant.", ext: "O filho deles é estudante." },
        { w: "la fille", t: "a filha / a menina", ex: "Ils ont une fille.", ext: "Eles têm uma filha." },
        { w: "le mari", t: "o marido", ex: "Son mari est italien.", ext: "O marido dela é italiano." },
        { w: "la femme", t: "a mulher / a esposa", ex: "Sa femme est très sympa.", ext: "A esposa dele é muito simpática." },
        { w: "les parents", t: "os pais", ex: "Mes parents sont à Lyon.", ext: "Meus pais estão em Lyon." },
        { w: "l'enfant", t: "a criança / o filho", ex: "Vous avez des enfants ?", ext: "Vocês têm filhos?" },
        { w: "le grand-père", t: "o avô", ex: "Mon grand-père a un jardin.", ext: "Meu avô tem um jardim." },
        { w: "l'ami", t: "o amigo", ex: "Paul est un ami de mon frère.", ext: "Paul é um amigo do meu irmão." },
        { w: "le chien", t: "o cachorro", ex: "Nous avons un chien.", ext: "Nós temos um cachorro." }
      ],
      grammar: [
        {
          title: "Verbo avoir no presente",
          explain: "O verbo avoir (ter) é irregular: j'ai, tu as, il/elle a, nous avons, vous avez, ils/elles ont. Antes de vogal, \"je\" vira \"j'\" (j'ai). Dica de pronúncia: em \"nous avons\", \"vous avez\" e \"ils ont\" o s final do pronome liga-se à vogal seguinte com som de z (liaison): \"nou-zavon\", \"il-zon\". Cuidado para não confundir \"ils ont\" (eles têm, som de z) com \"ils sont\" (eles são, som de s).",
          examples: [
            { s: "J'ai deux sœurs.", t: "Eu tenho duas irmãs." },
            { s: "Tu as un frère ?", t: "Você tem um irmão?" },
            { s: "Nous avons une grande famille.", t: "Nós temos uma família grande." },
            { s: "Ils ont trois enfants.", t: "Eles têm três filhos." }
          ]
        },
        {
          title: "Artigos definidos e indefinidos e o gênero",
          explain: "Os artigos definidos são le (masculino), la (feminino), l' (antes de vogal ou h mudo) e les (plural). Os indefinidos são un, une e des. O gênero nem sempre coincide com o português: la voiture (o carro), la mer (o mar), le voyage (a viagem), la dent (o dente). Por isso, aprenda cada substantivo já com o artigo. O plural \"des\" é obrigatório em francês, mesmo quando em português não usamos artigo: \"J'ai des amis\" (Tenho amigos).",
          examples: [
            { s: "Le père et la mère de Julie.", t: "O pai e a mãe da Julie." },
            { s: "C'est une amie de ma sœur.", t: "É uma amiga da minha irmã." },
            { s: "L'enfant a un chien.", t: "A criança tem um cachorro." },
            { s: "J'ai des amis à Paris.", t: "Tenho amigos em Paris." }
          ]
        }
      ],
      phrases: [
        { s: "Voici ma famille.", t: "Esta é a minha família." },
        { s: "Tu as des frères et sœurs ?", t: "Você tem irmãos?" },
        { s: "Je suis fils unique.", t: "Eu sou filho único." },
        { s: "Qui est-ce ?", t: "Quem é?" },
        { s: "C'est mon meilleur ami.", t: "É o meu melhor amigo." },
        { s: "Je suis marié.", t: "Eu sou casado." }
      ],
      quiz: [
        { q: "Complete: J'___ deux frères.", options: ["as", "ai", "a", "ont"], a: 1, why: "Primeira pessoa do singular de avoir: j'ai." },
        { q: "Complete: ___ sœur de Paul s'appelle Marie.", options: ["Le", "L'", "Un", "La"], a: 3, why: "Sœur é feminino singular e começa com consoante: la sœur." },
        { q: "O que significa \"le mari\"?", options: ["o marido", "o mar", "a Maria", "o casamento"], a: 0, why: "\"Le mari\" é o marido; o mar é \"la mer\"." },
        { q: "Complete: Ils ___ un chien.", options: ["sont", "avons", "ont", "a"], a: 2, why: "Terceira pessoa do plural de avoir: ils ont." },
        { q: "Qual destes substantivos é feminino em francês?", options: ["voyage", "voiture", "chien", "père"], a: 1, why: "La voiture (o carro) é feminino; le voyage é masculino." },
        { q: "Complete: C'est ___ amie de Julie.", options: ["un", "la", "des", "une"], a: 3, why: "Amie é feminino singular: une amie (com \"la\" seria l'amie, com apóstrofo)." }
      ]
    },
    {
      id: "fr-a1-3",
      title: "Números, idade e tempo",
      desc: "Contar, dizer a idade, os dias e as horas, e formar frases negativas.",
      vocab: [
        { w: "l'âge", t: "a idade", ex: "Quel âge as-tu ?", ext: "Quantos anos você tem?" },
        { w: "l'heure", t: "a hora", ex: "Quelle heure est-il ?", ext: "Que horas são?" },
        { w: "le jour", t: "o dia", ex: "Il y a sept jours dans une semaine.", ext: "Há sete dias em uma semana." },
        { w: "la semaine", t: "a semana", ex: "Cette semaine, je suis à Rio.", ext: "Esta semana estou no Rio." },
        { w: "le mois", t: "o mês", ex: "Janvier est le premier mois.", ext: "Janeiro é o primeiro mês." },
        { w: "l'année", t: "o ano", ex: "Bonne année !", ext: "Feliz ano novo!" },
        { w: "aujourd'hui", t: "hoje", ex: "Aujourd'hui, c'est mardi.", ext: "Hoje é terça-feira." },
        { w: "demain", t: "amanhã", ex: "Demain, j'ai un examen.", ext: "Amanhã eu tenho uma prova." },
        { w: "hier", t: "ontem", ex: "Hier, c'était dimanche.", ext: "Ontem foi domingo." },
        { w: "lundi", t: "segunda-feira", ex: "Lundi, je suis au bureau.", ext: "Na segunda-feira estou no escritório." },
        { w: "le matin", t: "a manhã", ex: "Le matin, je suis fatigué.", ext: "De manhã eu estou cansado." },
        { w: "le soir", t: "a noite (início)", ex: "Le soir, nous sommes à la maison.", ext: "À noite nós estamos em casa." },
        { w: "la nuit", t: "a noite (madrugada)", ex: "Bonne nuit, les enfants !", ext: "Boa noite, crianças!" },
        { w: "le numéro", t: "o número", ex: "Quel est ton numéro de téléphone ?", ext: "Qual é o seu número de telefone?" }
      ],
      grammar: [
        {
          title: "Os números e a idade com avoir",
          explain: "De 0 a 10: zéro, un, deux, trois, quatre, cinq, six, sept, huit, neuf, dix. As dezenas são vingt, trente, quarante, cinquante, soixante. Atenção à lógica diferente a partir de 70: soixante-dix (60+10), soixante et onze (71), quatre-vingts (4x20 = 80), quatre-vingt-dix (90). Para a idade usa-se avoir, como em português, e a palavra \"ans\" é obrigatória: \"J'ai vingt ans\". Dica de pronúncia: em \"six\" e \"dix\" o x soa como s; em \"sept\" o p é mudo.",
          examples: [
            { s: "J'ai vingt-cinq ans.", t: "Eu tenho vinte e cinco anos." },
            { s: "Ma grand-mère a quatre-vingts ans.", t: "Minha avó tem oitenta anos." },
            { s: "Il est neuf heures.", t: "São nove horas." },
            { s: "Soixante-dix plus vingt égale quatre-vingt-dix.", t: "Setenta mais vinte é igual a noventa." }
          ]
        },
        {
          title: "A negação com ne... pas",
          explain: "A negação em francês tem duas partes: \"ne\" antes do verbo e \"pas\" depois dele. Antes de vogal ou h mudo, \"ne\" vira \"n'\". O erro típico do brasileiro é usar só uma palavra, como o \"não\" do português: diga \"Je ne suis pas\" e não \"Je non suis\". Na fala informal os franceses costumam omitir o \"ne\", mas na escrita ele é obrigatório.",
          examples: [
            { s: "Je ne suis pas fatigué.", t: "Eu não estou cansado." },
            { s: "Elle n'a pas vingt ans.", t: "Ela não tem vinte anos." },
            { s: "Nous ne sommes pas en retard.", t: "Nós não estamos atrasados." }
          ]
        }
      ],
      phrases: [
        { s: "Quel âge avez-vous ?", t: "Quantos anos o senhor / a senhora tem?" },
        { s: "Il est midi.", t: "É meio-dia." },
        { s: "Il est trois heures et demie.", t: "São três e meia." },
        { s: "On est quel jour ?", t: "Que dia é hoje?" },
        { s: "À quelle heure ?", t: "A que horas?" },
        { s: "C'est combien ?", t: "Quanto é?" }
      ],
      quiz: [
        { q: "Como se diz 80 em francês (da França)?", options: ["huitante", "octante", "soixante-vingt", "quatre-vingts"], a: 3, why: "80 é quatre-vingts, literalmente \"quatro vintes\"." },
        { q: "Complete: Je ___ parle ___ anglais.", options: ["ne / pas", "non / pas", "pas / ne", "ne / non"], a: 0, why: "A negação tem duas partes: ne antes do verbo e pas depois." },
        { q: "Como se diz 71?", options: ["septante-un", "soixante et onze", "soixante-dix-un", "sept-dix-un"], a: 1, why: "71 = soixante et onze (60 + 11)." },
        { q: "Como dizer \"Eu tenho 25 anos\"?", options: ["Je suis 25 ans.", "J'ai 25.", "J'ai 25 ans.", "Je suis 25."], a: 2, why: "A idade usa avoir e a palavra \"ans\" é obrigatória." },
        { q: "O que significa \"demain\"?", options: ["ontem", "hoje", "de manhã", "amanhã"], a: 3, why: "Demain = amanhã; \"le matin\" é a manhã." },
        { q: "Qual é a negativa correta de \"Il est français\"?", options: ["Il non est français.", "Il n'est pas français.", "Il ne pas est français.", "Il est ne pas français."], a: 1, why: "Ne vira n' antes de vogal e pas vem depois do verbo: il n'est pas." }
      ]
    },
    {
      id: "fr-a1-4",
      title: "Rotina diária",
      desc: "Falar do dia a dia com os verbos regulares em -er, a liaison e as perguntas simples.",
      vocab: [
        { w: "travailler", t: "trabalhar", ex: "Je travaille dans un bureau.", ext: "Eu trabalho em um escritório." },
        { w: "habiter", t: "morar", ex: "Nous habitons à São Paulo.", ext: "Nós moramos em São Paulo." },
        { w: "parler", t: "falar", ex: "Tu parles français ?", ext: "Você fala francês?" },
        { w: "regarder", t: "olhar / assistir", ex: "Ils regardent la télé le soir.", ext: "Eles assistem à TV à noite." },
        { w: "écouter", t: "escutar", ex: "J'écoute de la musique.", ext: "Eu escuto música." },
        { w: "aimer", t: "gostar de / amar", ex: "Elle aime le chocolat.", ext: "Ela gosta de chocolate." },
        { w: "étudier", t: "estudar", ex: "Vous étudiez le français ?", ext: "Vocês estudam francês?" },
        { w: "rentrer", t: "voltar para casa", ex: "Je rentre à six heures.", ext: "Eu volto para casa às seis horas." },
        { w: "le travail", t: "o trabalho", ex: "Mon travail est intéressant.", ext: "Meu trabalho é interessante." },
        { w: "l'école", t: "a escola", ex: "Les enfants sont à l'école.", ext: "As crianças estão na escola." },
        { w: "toujours", t: "sempre", ex: "Il arrive toujours à l'heure.", ext: "Ele sempre chega na hora." },
        { w: "souvent", t: "frequentemente", ex: "Je parle souvent avec ma mère.", ext: "Eu falo frequentemente com a minha mãe." },
        { w: "tôt", t: "cedo", ex: "Je travaille tôt le matin.", ext: "Eu trabalho cedo de manhã." },
        { w: "tard", t: "tarde", ex: "Elle rentre tard le soir.", ext: "Ela volta tarde à noite." }
      ],
      grammar: [
        {
          title: "Presente dos verbos em -er",
          explain: "Cerca de 90% dos verbos franceses terminam em -er e são regulares. Tire o -er e acrescente: je -e, tu -es, il/elle -e, nous -ons, vous -ez, ils/elles -ent. Dica de pronúncia essencial: as terminações -e, -es e -ent são mudas, então \"parle\", \"parles\" e \"parlent\" soam exatamente iguais; só -ons e -ez são pronunciadas. O erro típico do brasileiro é pronunciar o -ent de \"ils parlent\". O presente francês também traduz o nosso \"estou fazendo\": \"Je travaille\" = eu trabalho / estou trabalhando.",
          examples: [
            { s: "Je parle portugais et français.", t: "Eu falo português e francês." },
            { s: "Tu habites où ?", t: "Onde você mora?" },
            { s: "Nous regardons un film.", t: "Nós estamos assistindo a um filme." },
            { s: "Ils travaillent à Lyon.", t: "Eles trabalham em Lyon." }
          ]
        },
        {
          title: "A liaison e as perguntas com est-ce que",
          explain: "Na liaison, uma consoante final normalmente muda passa a ser pronunciada quando a palavra seguinte começa com vogal ou h mudo: \"vous aimez\" soa \"vou-zémê\", \"ils habitent\" soa \"il-zabit\". O s e o x fazem som de z. Para perguntar, o jeito mais simples é subir a entonação (\"Tu travailles ?\") ou colocar \"est-ce que\" no início da frase, sem mudar a ordem. Antes de vogal, \"que\" vira \"qu'\": \"Est-ce qu'il travaille ?\".",
          examples: [
            { s: "Vous aimez le café ?", t: "Vocês gostam de café?" },
            { s: "Est-ce que tu parles anglais ?", t: "Você fala inglês?" },
            { s: "Est-ce qu'elle habite ici ?", t: "Ela mora aqui?" },
            { s: "Ils écoutent la radio.", t: "Eles escutam rádio." }
          ]
        }
      ],
      phrases: [
        { s: "Qu'est-ce que tu fais dans la vie ?", t: "O que você faz da vida?" },
        { s: "Je travaille du lundi au vendredi.", t: "Eu trabalho de segunda a sexta." },
        { s: "J'habite au Brésil.", t: "Eu moro no Brasil." },
        { s: "Je parle un peu français.", t: "Eu falo um pouco de francês." },
        { s: "J'aime beaucoup la musique.", t: "Eu gosto muito de música." },
        { s: "Le week-end, je ne travaille pas.", t: "No fim de semana eu não trabalho." }
      ],
      quiz: [
        { q: "Complete: Nous ___ à Lyon.", options: ["habitez", "habitent", "habitons", "habite"], a: 2, why: "Com nous, a terminação é -ons: nous habitons." },
        { q: "Complete: Tu ___ français ?", options: ["parles", "parle", "parlez", "parlent"], a: 0, why: "Com tu, a terminação é -es: tu parles." },
        { q: "O que significa \"souvent\"?", options: ["sempre", "nunca", "cedo", "frequentemente"], a: 3, why: "Souvent = frequentemente; sempre é \"toujours\"." },
        { q: "Em \"vous aimez\", o s de \"vous\":", options: ["é mudo", "liga-se à vogal com som de z", "soa como s forte", "soa como ch"], a: 1, why: "É a liaison: o s final liga-se à vogal seguinte com som de z." },
        { q: "Complete: Ils ___ la télé.", options: ["regardons", "regardes", "regardent", "regardez"], a: 2, why: "Com ils, a terminação é -ent (muda): ils regardent." },
        { q: "Qual pergunta está correta?", options: ["Est-ce que tu travailles ?", "Est-ce tu travailles ?", "Est que tu travailles ?", "Tu est-ce que travailles ?"], a: 0, why: "A fórmula é est-ce que + sujeito + verbo." }
      ]
    },
    {
      id: "fr-a1-5",
      title: "Comida e bebida",
      desc: "Falar do que se come e bebe usando os artigos partitivos e as quantidades.",
      vocab: [
        { w: "le pain", t: "o pão", ex: "J'achète du pain tous les jours.", ext: "Eu compro pão todos os dias." },
        { w: "le lait", t: "o leite", ex: "Les enfants boivent du lait.", ext: "As crianças bebem leite." },
        { w: "l'eau", t: "a água", ex: "Une bouteille d'eau, s'il vous plaît.", ext: "Uma garrafa de água, por favor." },
        { w: "le fromage", t: "o queijo", ex: "Les Français aiment le fromage.", ext: "Os franceses gostam de queijo." },
        { w: "la viande", t: "a carne", ex: "Je ne mange pas de viande.", ext: "Eu não como carne." },
        { w: "le poisson", t: "o peixe", ex: "Le vendredi, nous mangeons du poisson.", ext: "Às sextas-feiras nós comemos peixe." },
        { w: "les légumes", t: "os legumes / as verduras", ex: "Il mange des légumes à midi.", ext: "Ele come legumes ao meio-dia." },
        { w: "le fruit", t: "a fruta", ex: "La pomme est mon fruit préféré.", ext: "A maçã é a minha fruta preferida." },
        { w: "le café", t: "o café", ex: "Je bois un café le matin.", ext: "Eu tomo um café de manhã." },
        { w: "le vin", t: "o vinho", ex: "Ce vin rouge est très bon.", ext: "Este vinho tinto é muito bom." },
        { w: "le petit-déjeuner", t: "o café da manhã", ex: "Je prends le petit-déjeuner à sept heures.", ext: "Eu tomo o café da manhã às sete horas." },
        { w: "le dîner", t: "o jantar", ex: "Le dîner est à huit heures.", ext: "O jantar é às oito horas." },
        { w: "manger", t: "comer", ex: "Nous mangeons à la maison.", ext: "Nós comemos em casa." },
        { w: "boire", t: "beber", ex: "Tu bois du thé ?", ext: "Você bebe chá?" }
      ],
      grammar: [
        {
          title: "Artigos partitivos: du, de la, de l', des",
          explain: "Para falar de uma quantidade indeterminada de algo que não se conta (comida, bebida), o francês exige o artigo partitivo: du (masculino), de la (feminino), de l' (antes de vogal) e des (plural). Em português não usamos nada: \"Eu como pão\" = \"Je mange du pain\". O erro típico do brasileiro é esquecer o partitivo e dizer \"Je mange pain\". Já com verbos de gosto (aimer, adorer, détester) usa-se o artigo definido: \"J'aime le pain\".",
          examples: [
            { s: "Je mange du fromage.", t: "Eu como queijo." },
            { s: "Elle boit de l'eau.", t: "Ela bebe água." },
            { s: "Tu veux de la viande ?", t: "Você quer carne?" },
            { s: "J'adore le poisson.", t: "Eu adoro peixe." }
          ]
        },
        {
          title: "Negação e quantidades com de",
          explain: "Depois de uma negação, os partitivos e os indefinidos (du, de la, des, un, une) viram simplesmente \"de\" ou \"d'\": \"Je bois du café\" vira \"Je ne bois pas de café\". O mesmo acontece depois de expressões de quantidade: beaucoup de, un peu de, un kilo de, une bouteille de. Nunca diga \"beaucoup du pain\" ou \"pas du lait\". A exceção é o verbo être: \"Ce n'est pas du vin\".",
          examples: [
            { s: "Je ne mange pas de viande.", t: "Eu não como carne." },
            { s: "Il n'y a pas d'eau.", t: "Não há água." },
            { s: "Nous mangeons beaucoup de légumes.", t: "Nós comemos muitos legumes." },
            { s: "Un kilo de pommes, s'il vous plaît.", t: "Um quilo de maçãs, por favor." }
          ]
        }
      ],
      phrases: [
        { s: "J'ai faim.", t: "Estou com fome." },
        { s: "J'ai soif.", t: "Estou com sede." },
        { s: "Bon appétit !", t: "Bom apetite!" },
        { s: "Je voudrais un café, s'il vous plaît.", t: "Eu queria um café, por favor." },
        { s: "C'est très bon !", t: "Está muito bom!" },
        { s: "Je suis végétarien.", t: "Eu sou vegetariano." }
      ],
      quiz: [
        { q: "Complete: Je mange ___ pain.", options: ["de la", "du", "des", "de l'"], a: 1, why: "Pain é masculino: partitivo du." },
        { q: "Complete: Elle boit ___ eau.", options: ["du", "de la", "de", "de l'"], a: 3, why: "Antes de vogal, o partitivo é de l'." },
        { q: "Complete: Je ne bois pas ___ café.", options: ["de", "du", "le", "des"], a: 0, why: "Depois da negação, o partitivo vira de." },
        { q: "Complete: Un kilo ___ pommes.", options: ["des", "du", "de", "les"], a: 2, why: "Depois de expressões de quantidade usa-se apenas de." },
        { q: "O que significa \"le poisson\"?", options: ["o veneno", "o peixe", "a poção", "o porco"], a: 1, why: "Le poisson = o peixe. Veneno é \"le poison\", com um s só." },
        { q: "Complete: Nous ___ de la viande.", options: ["mangons", "mangez", "mangent", "mangeons"], a: 3, why: "Em manger, mantém-se o e antes de -ons para conservar o som: nous mangeons." }
      ]
    },
    {
      id: "fr-a1-6",
      title: "Casa e cidade",
      desc: "Descrever a casa, localizar lugares e dizer aonde se vai com o verbo aller.",
      vocab: [
        { w: "la maison", t: "a casa", ex: "Ma maison est petite.", ext: "Minha casa é pequena." },
        { w: "l'appartement", t: "o apartamento", ex: "J'habite dans un appartement.", ext: "Eu moro em um apartamento." },
        { w: "la chambre", t: "o quarto", ex: "Il y a deux chambres.", ext: "Há dois quartos." },
        { w: "la cuisine", t: "a cozinha", ex: "La cuisine est à côté du salon.", ext: "A cozinha fica ao lado da sala." },
        { w: "la rue", t: "a rua", ex: "J'habite rue Victor Hugo.", ext: "Eu moro na rua Victor Hugo." },
        { w: "la ville", t: "a cidade", ex: "Paris est une belle ville.", ext: "Paris é uma bela cidade." },
        { w: "le magasin", t: "a loja", ex: "Le magasin est fermé le dimanche.", ext: "A loja fica fechada aos domingos." },
        { w: "la gare", t: "a estação de trem", ex: "La gare est près d'ici ?", ext: "A estação fica perto daqui?" },
        { w: "la banque", t: "o banco", ex: "Il y a une banque dans cette rue.", ext: "Há um banco nesta rua." },
        { w: "le restaurant", t: "o restaurante", ex: "Nous allons au restaurant ce soir.", ext: "Nós vamos ao restaurante hoje à noite." },
        { w: "à gauche", t: "à esquerda", ex: "Tournez à gauche.", ext: "Vire à esquerda." },
        { w: "à droite", t: "à direita", ex: "La poste est à droite.", ext: "O correio fica à direita." },
        { w: "près de", t: "perto de", ex: "J'habite près de la gare.", ext: "Eu moro perto da estação." },
        { w: "tout droit", t: "em frente / reto", ex: "Continuez tout droit.", ext: "Continue em frente." }
      ],
      grammar: [
        {
          title: "Il y a e as preposições de lugar",
          explain: "\"Il y a\" significa \"há / tem\" e não muda no plural: \"Il y a une banque\", \"Il y a deux banques\". Na negação fica \"Il n'y a pas de\". As principais preposições de lugar são: dans (dentro de), sur (sobre), sous (embaixo de), devant (na frente de), derrière (atrás de), à côté de (ao lado de), entre (entre). Atenção: \"sur\" significa \"sobre/em cima de\", e não \"sob\". Dica de pronúncia: \"il y a\" soa como \"ilia\", tudo junto.",
          examples: [
            { s: "Il y a un restaurant dans ma rue.", t: "Tem um restaurante na minha rua." },
            { s: "Le chat est sous la table.", t: "O gato está embaixo da mesa." },
            { s: "La banque est à côté de la gare.", t: "O banco fica ao lado da estação." },
            { s: "Il n'y a pas de magasin ici.", t: "Não há loja aqui." }
          ]
        },
        {
          title: "Verbo aller e as contrações au, à la, à l', aux",
          explain: "O verbo aller (ir) é irregular: je vais, tu vas, il/elle va, nous allons, vous allez, ils/elles vont. A preposição à se contrai com os artigos le e les: à + le = au, à + les = aux; com la e l' não há contração (à la, à l'). Nunca diga \"à le restaurant\". Para cidades usa-se à (à Paris); para países, en com femininos (en France) e au com masculinos (au Brésil).",
          examples: [
            { s: "Je vais au restaurant.", t: "Eu vou ao restaurante." },
            { s: "Elle va à la banque.", t: "Ela vai ao banco." },
            { s: "Nous allons à l'école.", t: "Nós vamos à escola." },
            { s: "Ils vont au Brésil en décembre.", t: "Eles vão ao Brasil em dezembro." }
          ]
        }
      ],
      phrases: [
        { s: "Où sont les toilettes ?", t: "Onde fica o banheiro?" },
        { s: "Excusez-moi, où est la gare ?", t: "Com licença, onde fica a estação?" },
        { s: "C'est loin d'ici ?", t: "É longe daqui?" },
        { s: "Prenez la première rue à droite.", t: "Pegue a primeira rua à direita." },
        { s: "Je cherche une pharmacie.", t: "Estou procurando uma farmácia." },
        { s: "Je suis perdu.", t: "Estou perdido." }
      ],
      quiz: [
        { q: "Complete: Je vais ___ restaurant.", options: ["à le", "à la", "au", "aux"], a: 2, why: "à + le se contrai em au." },
        { q: "Complete: ___ une banque dans la rue.", options: ["Il y a", "Il a", "Il est", "Ils ont"], a: 0, why: "\"Il y a\" é a expressão para \"há / tem\"." },
        { q: "Complete: Nous ___ à la gare.", options: ["allez", "allons", "vont", "vais"], a: 1, why: "Com nous, o verbo aller fica: nous allons." },
        { q: "O que significa \"à gauche\"?", options: ["à direita", "em frente", "perto", "à esquerda"], a: 3, why: "À gauche = à esquerda; à droite = à direita." },
        { q: "Complete: Elle va ___ école.", options: ["au", "à l'", "à la", "aux"], a: 1, why: "Antes de vogal usa-se à l', sem contração." },
        { q: "Complete: Tu ___ au magasin ?", options: ["vas", "va", "vais", "allez"], a: 0, why: "Com tu, o verbo aller fica: tu vas." }
      ]
    }
  ]
};
