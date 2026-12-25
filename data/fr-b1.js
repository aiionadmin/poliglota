window.COURSE_DATA = window.COURSE_DATA || {};
window.COURSE_DATA.fr = window.COURSE_DATA.fr || {};
window.COURSE_DATA.fr.B1 = {
  title: "Intermediário",
  goal: "Ao terminar este nível, você consegue contar histórias no passado, falar de projetos e hipóteses, dar opiniões, lidar com trabalho e burocracia e conversar com autonomia sobre temas do cotidiano.",
  units: [
    {
      id: "fr-b1-1",
      title: "Lembranças e infância",
      desc: "Descrever o passado com o imparfait e alterná-lo com o passé composé.",
      vocab: [
        { w: "l'enfance", t: "a infância", ex: "J'ai passé mon enfance à la campagne.", ext: "Passei minha infância no campo." },
        { w: "le souvenir", t: "a lembrança", ex: "C'est un de mes meilleurs souvenirs.", ext: "É uma das minhas melhores lembranças." },
        { w: "autrefois", t: "antigamente", ex: "Autrefois, les gens écrivaient des lettres.", ext: "Antigamente as pessoas escreviam cartas." },
        { w: "à l'époque", t: "naquela época", ex: "À l'époque, nous n'avions pas Internet.", ext: "Naquela época nós não tínhamos internet." },
        { w: "la jeunesse", t: "a juventude", ex: "Pendant sa jeunesse, il voyageait beaucoup.", ext: "Durante a juventude ele viajava muito." },
        { w: "se souvenir de", t: "lembrar-se de", ex: "Je me souviens de mon premier jour d'école.", ext: "Eu me lembro do meu primeiro dia de aula." },
        { w: "grandir", t: "crescer", ex: "Elle a grandi à Marseille.", ext: "Ela cresceu em Marselha." },
        { w: "déménager", t: "mudar de casa", ex: "Nous avons déménagé quand j'avais dix ans.", ext: "Nós nos mudamos quando eu tinha dez anos." },
        { w: "le quartier", t: "o bairro", ex: "Tout le monde se connaissait dans le quartier.", ext: "Todo mundo se conhecia no bairro." },
        { w: "le voisin", t: "o vizinho", ex: "Notre voisin avait un grand jardin.", ext: "Nosso vizinho tinha um jardim grande." },
        { w: "l'habitude", t: "o hábito / o costume", ex: "J'avais l'habitude de lire avant de dormir.", ext: "Eu tinha o costume de ler antes de dormir." },
        { w: "soudain", t: "de repente", ex: "Soudain, quelqu'un a frappé à la porte.", ext: "De repente alguém bateu à porta." },
        { w: "pendant que", t: "enquanto", ex: "Pendant que je cuisinais, il lisait.", ext: "Enquanto eu cozinhava, ele lia." },
        { w: "le jouet", t: "o brinquedo", ex: "Mon jouet préféré était un petit train.", ext: "Meu brinquedo preferido era um trenzinho." }
      ],
      grammar: [
        {
          title: "Formação e uso do imparfait",
          explain: "O imparfait corresponde ao nosso pretérito imperfeito (\"eu falava\"). Forma-se com o radical de nous no presente (nous parlons - parl-) mais as terminações -ais, -ais, -ait, -ions, -iez, -aient; a única exceção é être, com radical ét- (j'étais). Usa-se para descrições, hábitos e ações em andamento no passado. Dica de pronúncia: -ais, -ait e -aient soam todos iguais, como \"é\" aberto. Cuidado com verbos em -ger e -cer: je mangeais, je commençais.",
          examples: [
            { s: "Quand j'étais petit, j'habitais à Recife.", t: "Quando eu era pequeno, eu morava em Recife." },
            { s: "Nous jouions dans la rue tous les jours.", t: "Nós brincávamos na rua todos os dias." },
            { s: "Il faisait beau et les oiseaux chantaient.", t: "O tempo estava bom e os pássaros cantavam." },
            { s: "Mes grands-parents avaient une ferme.", t: "Meus avós tinham uma fazenda." }
          ]
        },
        {
          title: "Imparfait ou passé composé?",
          explain: "O passé composé apresenta ações pontuais e concluídas, que fazem a história avançar; o imparfait mostra o cenário, os hábitos e as ações em curso. A lógica é parecida com perfeito e imperfeito em português, o que ajuda o brasileiro. Numa mesma frase, a ação que estava acontecendo vai para o imparfait e a que a interrompe vai para o passé composé. Atenção: com duração delimitada (pendant deux ans, toute la journée) usa-se o passé composé: \"J'ai habité deux ans à Lyon\".",
          examples: [
            { s: "Je dormais quand le téléphone a sonné.", t: "Eu estava dormindo quando o telefone tocou." },
            { s: "Il pleuvait, alors nous sommes restés à la maison.", t: "Estava chovendo, então ficamos em casa." },
            { s: "Avant, je fumais, mais j'ai arrêté en 2020.", t: "Antes eu fumava, mas parei em 2020." },
            { s: "Elle a vécu dix ans au Canada.", t: "Ela viveu dez anos no Canadá." }
          ]
        }
      ],
      phrases: [
        { s: "Quand j'étais enfant...", t: "Quando eu era criança..." },
        { s: "Je m'en souviens très bien.", t: "Eu me lembro muito bem disso." },
        { s: "C'était le bon temps !", t: "Eram bons tempos!" },
        { s: "Ça me rappelle mon enfance.", t: "Isso me lembra a minha infância." },
        { s: "Un jour, tout a changé.", t: "Um dia, tudo mudou." },
        { s: "Je n'en ai aucun souvenir.", t: "Não tenho nenhuma lembrança disso." }
      ],
      quiz: [
        { q: "Complete: Quand j'étais petit, je ___ au foot tous les jours.", options: ["ai joué", "jouais", "joue", "jouerai"], a: 1, why: "Hábito no passado pede o imparfait: je jouais." },
        { q: "Complete: Je regardais la télé quand le téléphone ___.", options: ["sonnait", "sonne", "a sonné", "sonnera"], a: 2, why: "A ação pontual que interrompe vai para o passé composé." },
        { q: "Qual é o imparfait de \"faire\" com nous?", options: ["nous faisions", "nous faisons", "nous ferions", "nous faitions"], a: 0, why: "Radical fais- (de nous faisons) + -ions: nous faisions." },
        { q: "O que significa \"déménager\"?", options: ["administrar", "desarrumar", "mudar de casa", "viajar"], a: 2, why: "Déménager é mudar de residência." },
        { q: "Complete: Autrefois, il y ___ beaucoup de neige en hiver.", options: ["a eu", "a", "aura", "avait"], a: 3, why: "Descrição habitual do passado: imparfait, il y avait." },
        { q: "Complete: Hier, nous ___ au cinéma à vingt heures.", options: ["allions", "sommes allés", "allons", "irons"], a: 1, why: "Ação pontual e concluída ontem: passé composé com être." }
      ]
    },
    {
      id: "fr-b1-2",
      title: "Trabalho e carreira",
      desc: "Falar de emprego e do futuro profissional com o futur simple e os pronomes relativos.",
      vocab: [
        { w: "l'entreprise", t: "a empresa", ex: "Elle travaille dans une grande entreprise.", ext: "Ela trabalha em uma grande empresa." },
        { w: "le poste", t: "o cargo / a vaga", ex: "J'ai postulé pour ce poste.", ext: "Eu me candidatei a essa vaga." },
        { w: "l'entretien", t: "a entrevista (de emprego)", ex: "J'ai un entretien demain matin.", ext: "Tenho uma entrevista amanhã de manhã." },
        { w: "le salaire", t: "o salário", ex: "Le salaire est versé à la fin du mois.", ext: "O salário é pago no fim do mês." },
        { w: "le collègue", t: "o colega de trabalho", ex: "Mes collègues sont très sympathiques.", ext: "Meus colegas são muito simpáticos." },
        { w: "le patron", t: "o chefe / o patrão", ex: "Le patron veut nous parler.", ext: "O chefe quer falar conosco." },
        { w: "embaucher", t: "contratar", ex: "L'entreprise va embaucher dix personnes.", ext: "A empresa vai contratar dez pessoas." },
        { w: "licencier", t: "demitir", ex: "Ils ont licencié vingt employés.", ext: "Eles demitiram vinte funcionários." },
        { w: "le chômage", t: "o desemprego", ex: "Il est au chômage depuis six mois.", ext: "Ele está desempregado há seis meses." },
        { w: "la réunion", t: "a reunião", ex: "La réunion commencera à neuf heures.", ext: "A reunião começará às nove horas." },
        { w: "le stage", t: "o estágio", ex: "Elle fait un stage dans une banque.", ext: "Ela faz um estágio em um banco." },
        { w: "le CV", t: "o currículo", ex: "Envoyez votre CV par courriel.", ext: "Envie seu currículo por e-mail." },
        { w: "démissionner", t: "pedir demissão", ex: "Il a démissionné pour créer sa société.", ext: "Ele pediu demissão para abrir a própria empresa." },
        { w: "l'expérience", t: "a experiência", ex: "Vous avez de l'expérience dans ce domaine ?", ext: "O senhor tem experiência nessa área?" }
      ],
      grammar: [
        {
          title: "Futur simple",
          explain: "O futur simple forma-se com o infinitivo + as terminações -ai, -as, -a, -ons, -ez, -ont (verbos em -re perdem o e: prendre - je prendrai). Os irregulares mais comuns mudam o radical: être - ser-, avoir - aur-, aller - ir-, faire - fer-, pouvoir - pourr-, venir - viendr-, voir - verr-, vouloir - voudr-, devoir - devr-, savoir - saur-. É usado para previsões, promessas e planos mais distantes. Depois de quand, o francês usa o futuro, e não o subjuntivo como em português: \"Quand j'aurai le temps\" (Quando eu tiver tempo).",
          examples: [
            { s: "Je commencerai mon nouveau travail lundi.", t: "Começarei meu novo trabalho na segunda-feira." },
            { s: "Nous aurons une réunion demain.", t: "Teremos uma reunião amanhã." },
            { s: "Quand tu seras prêt, nous partirons.", t: "Quando você estiver pronto, partiremos." },
            { s: "Elle fera un stage à Bruxelles.", t: "Ela fará um estágio em Bruxelas." }
          ]
        },
        {
          title: "Pronomes relativos: qui, que, où, dont",
          explain: "Qui substitui o sujeito e que substitui o objeto direto, tanto para pessoas quanto para coisas: \"le collègue qui travaille\" (ele trabalha), \"le collègue que je connais\" (eu o conheço). O erro típico do brasileiro é usar sempre \"que\", como em português. Où indica lugar ou tempo (la ville où j'habite, le jour où). Dont substitui um complemento com de (parler de, avoir besoin de) e também indica posse, como \"cujo\": \"le poste dont je t'ai parlé\".",
          examples: [
            { s: "C'est le collègue qui m'a aidé.", t: "É o colega que me ajudou." },
            { s: "Le poste que tu veux est déjà pris.", t: "A vaga que você quer já foi preenchida." },
            { s: "Voici l'entreprise où je travaille.", t: "Esta é a empresa onde eu trabalho." },
            { s: "C'est le projet dont je suis responsable.", t: "É o projeto pelo qual sou responsável." }
          ]
        }
      ],
      phrases: [
        { s: "Qu'est-ce que vous faites comme travail ?", t: "Com o que o senhor trabalha?" },
        { s: "Je suis à la recherche d'un emploi.", t: "Estou à procura de emprego." },
        { s: "J'ai cinq ans d'expérience.", t: "Tenho cinco anos de experiência." },
        { s: "Je vous rappellerai dans la semaine.", t: "Eu ligarei de volta durante a semana." },
        { s: "Quelles sont vos prétentions salariales ?", t: "Qual é a sua pretensão salarial?" },
        { s: "Je travaille à temps partiel.", t: "Eu trabalho meio período." }
      ],
      quiz: [
        { q: "Complete: Demain, nous ___ une réunion.", options: ["avons eu", "avions", "aurons", "aurions"], a: 2, why: "Futur simple de avoir com nous: nous aurons." },
        { q: "Complete: C'est le collègue ___ travaille avec moi.", options: ["qui", "que", "dont", "où"], a: 0, why: "O relativo é sujeito de \"travaille\": qui." },
        { q: "Complete: Le poste ___ je t'ai parlé est intéressant.", options: ["que", "qui", "où", "dont"], a: 3, why: "Parler de algo: o relativo que substitui \"de\" é dont." },
        { q: "Qual é o futur simple de \"être\" com je?", options: ["j'êtrai", "je serai", "je serais", "j'étais"], a: 1, why: "Être tem radical irregular ser-: je serai." },
        { q: "O que significa \"licencier\"?", options: ["licenciar", "formar-se", "demitir", "contratar"], a: 2, why: "Falso cognato: licencier é demitir; contratar é embaucher." },
        { q: "Complete: L'entreprise ___ je travaille est à Lyon.", options: ["qui", "où", "que", "dont"], a: 1, why: "Relativo de lugar: où." }
      ]
    },
    {
      id: "fr-b1-3",
      title: "Opiniões e discussões",
      desc: "Expressar opinião, concordar, discordar e usar o subjonctif présent.",
      vocab: [
        { w: "l'avis", t: "a opinião", ex: "Quel est ton avis sur ce sujet ?", ext: "Qual é a sua opinião sobre esse assunto?" },
        { w: "à mon avis", t: "na minha opinião", ex: "À mon avis, c'est une bonne idée.", ext: "Na minha opinião, é uma boa ideia." },
        { w: "croire", t: "acreditar / achar", ex: "Je crois qu'il a compris.", ext: "Acho que ele entendeu." },
        { w: "penser", t: "pensar / achar", ex: "Qu'est-ce que tu en penses ?", ext: "O que você acha disso?" },
        { w: "être d'accord", t: "concordar", ex: "Je suis d'accord avec toi.", ext: "Eu concordo com você." },
        { w: "avoir raison", t: "ter razão", ex: "Tu as raison, c'est trop cher.", ext: "Você tem razão, é caro demais." },
        { w: "avoir tort", t: "estar errado", ex: "Je pense que vous avez tort.", ext: "Acho que o senhor está errado." },
        { w: "le débat", t: "o debate", ex: "Le débat a duré deux heures.", ext: "O debate durou duas horas." },
        { w: "convaincre", t: "convencer", ex: "Il a réussi à me convaincre.", ext: "Ele conseguiu me convencer." },
        { w: "douter", t: "duvidar", ex: "Je doute qu'il vienne.", ext: "Duvido que ele venha." },
        { w: "la raison", t: "a razão / o motivo", ex: "Pour quelle raison es-tu parti ?", ext: "Por que motivo você foi embora?" },
        { w: "pourtant", t: "no entanto", ex: "Il est fatigué, pourtant il continue.", ext: "Ele está cansado, no entanto continua." },
        { w: "cependant", t: "contudo / entretanto", ex: "L'idée est bonne ; cependant, elle coûte cher.", ext: "A ideia é boa; contudo, custa caro." },
        { w: "selon", t: "segundo / de acordo com", ex: "Selon les experts, les prix vont baisser.", ext: "Segundo os especialistas, os preços vão cair." }
      ],
      grammar: [
        {
          title: "Formação do subjonctif présent",
          explain: "Para a maioria dos verbos, toma-se o radical de ils no presente (ils parlent - parl-, ils finissent - finiss-) e acrescenta-se -e, -es, -e, -ions, -iez, -ent. As formas de nous e vous são iguais às do imparfait (que nous parlions). Os irregulares essenciais são: être - que je sois, avoir - que j'aie, aller - que j'aille, faire - que je fasse, pouvoir - que je puisse, savoir - que je sache, vouloir - que je veuille. O subjonctif quase sempre vem depois de \"que\".",
          examples: [
            { s: "Il faut que tu parles au directeur.", t: "É preciso que você fale com o diretor." },
            { s: "Je veux que vous soyez à l'heure.", t: "Quero que vocês cheguem na hora." },
            { s: "Il faut que j'aille à la banque.", t: "Preciso ir ao banco." },
            { s: "Elle veut que nous fassions un effort.", t: "Ela quer que façamos um esforço." }
          ]
        },
        {
          title: "Quando usar subjonctif ou indicatif",
          explain: "Usa-se o subjonctif depois de expressões de necessidade (il faut que), vontade (vouloir que), sentimento (être content que, avoir peur que) e dúvida (douter que). Já os verbos de opinião na forma afirmativa pedem o indicativo: \"Je pense qu'il a raison\"; na negativa passam em geral ao subjonctif: \"Je ne pense pas qu'il ait raison\". Atenção, brasileiros: espérer que pede o indicativo (\"J'espère qu'il viendra\"), ao contrário do português. Se o sujeito das duas orações for o mesmo, usa-se o infinitivo: \"Je veux partir\".",
          examples: [
            { s: "Je crois qu'elle est d'accord.", t: "Acho que ela concorda." },
            { s: "Je ne crois pas qu'elle soit d'accord.", t: "Não acho que ela concorde." },
            { s: "Je suis content que tu viennes.", t: "Fico feliz que você venha." },
            { s: "J'espère que tu as raison.", t: "Espero que você tenha razão." }
          ]
        }
      ],
      phrases: [
        { s: "Je ne suis pas du tout d'accord.", t: "Não concordo de jeito nenhum." },
        { s: "Tu as tout à fait raison.", t: "Você tem toda a razão." },
        { s: "Ça dépend.", t: "Depende." },
        { s: "Je vois ce que tu veux dire, mais...", t: "Entendo o que você quer dizer, mas..." },
        { s: "D'un côté... de l'autre...", t: "Por um lado... por outro..." },
        { s: "Il me semble que c'est faux.", t: "Parece-me que isso é falso." }
      ],
      quiz: [
        { q: "Complete: Il faut que tu ___ demain.", options: ["viens", "viendras", "venais", "viennes"], a: 3, why: "Il faut que pede o subjonctif: que tu viennes." },
        { q: "Complete: Je pense qu'il ___ raison.", options: ["a", "ait", "aie", "avoir"], a: 0, why: "Verbo de opinião na afirmativa pede o indicativo: il a." },
        { q: "Complete: Je ne crois pas qu'elle ___ d'accord.", options: ["est", "soit", "sera", "être"], a: 1, why: "Opinião na negativa pede o subjonctif: qu'elle soit." },
        { q: "O que significa \"avoir tort\"?", options: ["ter sorte", "ter razão", "estar errado", "estar torto"], a: 2, why: "Avoir tort é o contrário de avoir raison." },
        { q: "Complete: Je veux que vous ___ la vérité.", options: ["savez", "saurez", "saviez", "sachiez"], a: 3, why: "Vouloir que pede o subjonctif de savoir: que vous sachiez." },
        { q: "Complete: J'espère qu'il ___ demain.", options: ["vienne", "viendra", "soit venu", "venir"], a: 1, why: "Espérer que pede o indicativo (aqui, futuro), não o subjonctif." }
      ]
    },
    {
      id: "fr-b1-4",
      title: "Projetos, sonhos e hipóteses",
      desc: "Falar de desejos, dar conselhos e imaginar situações com o conditionnel.",
      vocab: [
        { w: "le projet", t: "o projeto / o plano", ex: "Quels sont tes projets pour l'année prochaine ?", ext: "Quais são seus planos para o ano que vem?" },
        { w: "le rêve", t: "o sonho", ex: "Mon rêve serait de vivre au bord de la mer.", ext: "Meu sonho seria morar à beira-mar." },
        { w: "souhaiter", t: "desejar", ex: "Je vous souhaite beaucoup de succès.", ext: "Desejo-lhe muito sucesso." },
        { w: "espérer", t: "esperar (ter esperança)", ex: "J'espère trouver un travail bientôt.", ext: "Espero encontrar um trabalho em breve." },
        { w: "l'avenir", t: "o futuro", ex: "Il faut penser à l'avenir.", ext: "É preciso pensar no futuro." },
        { w: "réussir", t: "conseguir / ter sucesso", ex: "Elle a réussi son examen.", ext: "Ela passou na prova." },
        { w: "échouer", t: "fracassar / ser reprovado", ex: "Il a échoué deux fois avant de réussir.", ext: "Ele fracassou duas vezes antes de conseguir." },
        { w: "le but", t: "o objetivo / a meta", ex: "Mon but est de parler couramment.", ext: "Meu objetivo é falar fluentemente." },
        { w: "le défi", t: "o desafio", ex: "Apprendre une langue est un vrai défi.", ext: "Aprender um idioma é um verdadeiro desafio." },
        { w: "la chance", t: "a sorte", ex: "Tu as de la chance d'habiter ici.", ext: "Você tem sorte de morar aqui." },
        { w: "économiser", t: "economizar", ex: "J'économise pour acheter une voiture.", ext: "Estou economizando para comprar um carro." },
        { w: "le conseil", t: "o conselho", ex: "Je peux te donner un conseil ?", ext: "Posso te dar um conselho?" },
        { w: "réaliser", t: "realizar / concretizar", ex: "Elle a réalisé son rêve d'enfant.", ext: "Ela realizou seu sonho de criança." },
        { w: "prévoir", t: "prever / planejar", ex: "Nous prévoyons de partir en juillet.", ext: "Nós planejamos partir em julho." }
      ],
      grammar: [
        {
          title: "Conditionnel présent",
          explain: "O conditionnel forma-se com o radical do futur simple + as terminações do imparfait: -ais, -ais, -ait, -ions, -iez, -aient (je parlerais, je serais, j'aurais, j'irais, je ferais, je pourrais, je voudrais, je devrais). Corresponde ao nosso futuro do pretérito (\"eu falaria\"). Usa-se para pedir com educação (je voudrais, pourriez-vous), dar conselhos (tu devrais) e expressar desejos (j'aimerais). Dica de pronúncia: \"je parlerai\" (futuro) e \"je parlerais\" (condicional) soam quase iguais, então capriche na escrita.",
          examples: [
            { s: "Je voudrais changer de travail.", t: "Eu gostaria de mudar de trabalho." },
            { s: "Tu devrais te reposer un peu.", t: "Você deveria descansar um pouco." },
            { s: "Pourriez-vous m'aider, s'il vous plaît ?", t: "O senhor poderia me ajudar, por favor?" },
            { s: "Nous aimerions visiter le Japon.", t: "Nós gostaríamos de visitar o Japão." }
          ]
        },
        {
          title: "Hipótese: si + imparfait, conditionnel",
          explain: "Para uma hipótese irreal ou pouco provável no presente, usa-se si + imparfait na condição e o conditionnel présent na consequência: \"Si j'avais de l'argent, je voyagerais\". Em português usamos o imperfeito do subjuntivo (\"se eu tivesse\"), mas em francês é o imparfait do indicativo. Regra de ouro: nunca se coloca conditionnel nem futuro logo depois de si; \"Si j'aurais\" é um erro clássico. Antes de il, si vira s' (s'il), mas não antes de elle (si elle).",
          examples: [
            { s: "Si j'avais le temps, j'apprendrais le piano.", t: "Se eu tivesse tempo, aprenderia piano." },
            { s: "Si tu travaillais plus, tu réussirais.", t: "Se você trabalhasse mais, teria sucesso." },
            { s: "S'il faisait beau, nous irions à la plage.", t: "Se o tempo estivesse bom, iríamos à praia." },
            { s: "Que ferais-tu si tu gagnais au loto ?", t: "O que você faria se ganhasse na loteria?" }
          ]
        }
      ],
      phrases: [
        { s: "À ta place, je n'hésiterais pas.", t: "No seu lugar, eu não hesitaria." },
        { s: "J'aimerais bien, mais je ne peux pas.", t: "Eu gostaria muito, mas não posso." },
        { s: "Ce serait génial !", t: "Seria ótimo!" },
        { s: "Bonne chance pour ton examen !", t: "Boa sorte na sua prova!" },
        { s: "On pourrait aller au cinéma.", t: "A gente poderia ir ao cinema." },
        { s: "Ça vaudrait la peine d'essayer.", t: "Valeria a pena tentar." }
      ],
      quiz: [
        { q: "Complete: Si j'avais de l'argent, je ___ autour du monde.", options: ["voyagerais", "voyagerai", "voyageais", "voyage"], a: 0, why: "Si + imparfait pede o conditionnel na consequência: je voyagerais." },
        { q: "Qual é a forma mais educada de pedir um café?", options: ["Je veux un café.", "Donne-moi un café.", "Je voudrais un café.", "Un café, vite."], a: 2, why: "O conditionnel de vouloir (je voudrais) é a fórmula de cortesia." },
        { q: "Complete: Si tu ___ plus, tu réussirais.", options: ["travaillerais", "travailles", "travailleras", "travaillais"], a: 3, why: "Depois de si usa-se o imparfait, nunca o conditionnel." },
        { q: "Complete: À ta place, j'___ ce poste.", options: ["accepte", "accepterais", "acceptais", "ai accepté"], a: 1, why: "Conselho hipotético com \"à ta place\" pede o conditionnel." },
        { q: "O que significa \"échouer\"?", options: ["ecoar", "escolher", "fracassar", "escutar"], a: 2, why: "Échouer é não ter sucesso; o contrário é réussir." },
        { q: "Qual é o conditionnel de \"pouvoir\" com nous?", options: ["nous pourrions", "nous pouvions", "nous pourrons", "nous puissions"], a: 0, why: "Radical do futuro pourr- + terminação do imparfait -ions." }
      ]
    },
    {
      id: "fr-b1-5",
      title: "Moradia, banco e burocracia",
      desc: "Resolver assuntos práticos e dominar os pronomes y e en e a ordem dos pronomes duplos.",
      vocab: [
        { w: "le loyer", t: "o aluguel", ex: "Le loyer est de huit cents euros par mois.", ext: "O aluguel é de oitocentos euros por mês." },
        { w: "le propriétaire", t: "o proprietário", ex: "Le propriétaire habite au premier étage.", ext: "O proprietário mora no primeiro andar." },
        { w: "le locataire", t: "o inquilino", ex: "Les locataires doivent payer les charges.", ext: "Os inquilinos devem pagar o condomínio." },
        { w: "la facture", t: "a fatura / a conta", ex: "J'ai reçu la facture d'électricité.", ext: "Recebi a conta de luz." },
        { w: "l'abonnement", t: "a assinatura", ex: "J'ai pris un abonnement de transport.", ext: "Fiz uma assinatura de transporte." },
        { w: "le compte", t: "a conta (bancária)", ex: "Je voudrais ouvrir un compte.", ext: "Eu gostaria de abrir uma conta." },
        { w: "retirer", t: "sacar / retirar", ex: "Je dois retirer de l'argent.", ext: "Preciso sacar dinheiro." },
        { w: "emprunter", t: "pedir emprestado", ex: "J'ai emprunté de l'argent à la banque.", ext: "Peguei dinheiro emprestado do banco." },
        { w: "prêter", t: "emprestar", ex: "Tu peux me prêter ton stylo ?", ext: "Você pode me emprestar sua caneta?" },
        { w: "rembourser", t: "reembolsar / devolver o dinheiro", ex: "Je te rembourserai la semaine prochaine.", ext: "Eu te pago na semana que vem." },
        { w: "le formulaire", t: "o formulário", ex: "Veuillez remplir ce formulaire.", ext: "Queira preencher este formulário." },
        { w: "le guichet", t: "o guichê", ex: "Adressez-vous au guichet numéro trois.", ext: "Dirija-se ao guichê número três." },
        { w: "s'inscrire", t: "inscrever-se / matricular-se", ex: "Je me suis inscrit à un cours de français.", ext: "Eu me matriculei em um curso de francês." },
        { w: "le dossier", t: "o processo / a pasta de documentos", ex: "Votre dossier est incomplet.", ext: "A sua documentação está incompleta." }
      ],
      grammar: [
        {
          title: "Os pronomes y e en",
          explain: "Esses pronomes não existem em português, e por isso o brasileiro tende a esquecê-los. Y substitui um lugar (à, dans, chez, en + lugar) ou um complemento de coisa introduzido por à: \"Tu vas à la banque ? Oui, j'y vais\"; \"Je pense à mon dossier - J'y pense\". En substitui complementos introduzidos por de, partitivos e quantidades: \"Tu as des factures ? Oui, j'en ai trois\". Com quantidades, a quantidade é repetida depois do verbo. Ambos ficam antes do verbo, e em francês a resposta sem pronome (\"Oui, j'ai\") é incorreta.",
          examples: [
            { s: "Tu vas souvent à Paris ? Oui, j'y vais chaque mois.", t: "Você vai sempre a Paris? Sim, vou todo mês." },
            { s: "Vous avez des enfants ? Oui, j'en ai deux.", t: "Vocês têm filhos? Sim, tenho dois." },
            { s: "Il parle de son travail ? Oui, il en parle tout le temps.", t: "Ele fala do trabalho? Sim, fala o tempo todo." },
            { s: "Je n'ai plus de monnaie. Tu en as ?", t: "Não tenho mais trocado. Você tem?" }
          ]
        },
        {
          title: "Ordem dos pronomes duplos",
          explain: "Quando há dois pronomes antes do verbo, a ordem é fixa: me/te/se/nous/vous, depois le/la/les, depois lui/leur, depois y, depois en. Assim: \"Il me le donne\" (Ele me dá isso), mas \"Il le lui donne\" (Ele o dá a ele/ela). Com dois verbos, ambos os pronomes ficam antes do infinitivo: \"Je vais le lui dire\". Em português essas combinações quase desapareceram, mas em francês são obrigatórias e muito usadas na fala.",
          examples: [
            { s: "Il prête sa voiture à Paul. Il la lui prête.", t: "Ele empresta o carro ao Paul. Ele o empresta a ele." },
            { s: "Tu me le rembourseras demain ?", t: "Você vai me devolver isso amanhã?" },
            { s: "Je vais leur en parler.", t: "Vou falar disso com eles." },
            { s: "Elle ne nous l'a pas dit.", t: "Ela não nos disse isso." }
          ]
        }
      ],
      phrases: [
        { s: "Je voudrais ouvrir un compte bancaire.", t: "Eu gostaria de abrir uma conta bancária." },
        { s: "Les charges sont comprises ?", t: "O condomínio está incluído?" },
        { s: "Quels documents faut-il fournir ?", t: "Quais documentos é preciso apresentar?" },
        { s: "J'y vais tout de suite.", t: "Vou lá agora mesmo." },
        { s: "Je m'en occupe.", t: "Eu cuido disso." },
        { s: "Il n'y en a plus.", t: "Não tem mais." }
      ],
      quiz: [
        { q: "Complete: Tu vas à la banque ? Oui, j'___ vais.", options: ["en", "y", "le", "lui"], a: 1, why: "Y substitui o lugar introduzido por à." },
        { q: "Complete: Tu as des factures ? Oui, j'___ ai trois.", options: ["y", "les", "leur", "en"], a: 3, why: "En substitui o substantivo quando há uma quantidade (trois)." },
        { q: "Substitua: Il prête sa voiture à Paul.", options: ["Il la lui prête.", "Il lui la prête.", "Il le lui prête.", "Il la leur prête."], a: 0, why: "Ordem: la (objeto direto) antes de lui (indireto)." },
        { q: "Complete: Tu penses à ton dossier ? Oui, j'___ pense.", options: ["en", "le", "y", "lui"], a: 2, why: "Penser à + coisa: pronome y." },
        { q: "O que significa \"emprunter\"?", options: ["emprestar a alguém", "pedir emprestado", "imprimir", "devolver"], a: 1, why: "Emprunter é pegar emprestado; emprestar é prêter." },
        { q: "Substitua: Je n'ai pas de monnaie.", options: ["Je n'y ai pas.", "Je ne l'ai pas.", "Je n'ai pas en.", "Je n'en ai pas."], a: 3, why: "En substitui \"de monnaie\" e fica antes do verbo." }
      ]
    },
    {
      id: "fr-b1-6",
      title: "Mídia e meio ambiente",
      desc: "Falar de atualidades e ecologia, situar ações no tempo e usar o superlativo.",
      vocab: [
        { w: "l'environnement", t: "o meio ambiente", ex: "Il faut protéger l'environnement.", ext: "É preciso proteger o meio ambiente." },
        { w: "la pollution", t: "a poluição", ex: "La pollution de l'air augmente en ville.", ext: "A poluição do ar aumenta nas cidades." },
        { w: "le réchauffement climatique", t: "o aquecimento global", ex: "Le réchauffement climatique menace les glaciers.", ext: "O aquecimento global ameaça as geleiras." },
        { w: "les déchets", t: "o lixo / os resíduos", ex: "Nous trions nos déchets.", ext: "Nós separamos o nosso lixo." },
        { w: "recycler", t: "reciclar", ex: "On peut recycler le verre et le papier.", ext: "Pode-se reciclar o vidro e o papel." },
        { w: "gaspiller", t: "desperdiçar", ex: "Il ne faut pas gaspiller l'eau.", ext: "Não se deve desperdiçar água." },
        { w: "l'énergie", t: "a energia", ex: "L'énergie solaire est renouvelable.", ext: "A energia solar é renovável." },
        { w: "protéger", t: "proteger", ex: "Cette loi protège les forêts.", ext: "Esta lei protege as florestas." },
        { w: "la planète", t: "o planeta", ex: "Nous n'avons qu'une seule planète.", ext: "Só temos um planeta." },
        { w: "le journal", t: "o jornal", ex: "Je lis le journal chaque matin.", ext: "Eu leio o jornal toda manhã." },
        { w: "les informations", t: "as notícias / o noticiário", ex: "Tu as regardé les informations hier soir ?", ext: "Você assistiu ao noticiário ontem à noite?" },
        { w: "l'écran", t: "a tela", ex: "Les enfants passent trop de temps devant les écrans.", ext: "As crianças passam tempo demais diante das telas." },
        { w: "le réseau social", t: "a rede social", ex: "Elle a partagé la photo sur un réseau social.", ext: "Ela compartilhou a foto em uma rede social." },
        { w: "télécharger", t: "baixar (da internet)", ex: "J'ai téléchargé l'application.", ext: "Baixei o aplicativo." }
      ],
      grammar: [
        {
          title: "Expressões de tempo: depuis, il y a, pendant, dans, en",
          explain: "Depuis indica uma ação que começou no passado e continua, com o verbo no presente: \"J'habite ici depuis trois ans\" (Moro aqui há três anos). Il y a + duração situa um fato concluído no passado: \"Il est parti il y a deux jours\". O brasileiro confunde os dois porque em português usamos \"há\" para ambos. Pendant indica a duração total de uma ação; dans indica quando algo começará no futuro (dans une heure = daqui a uma hora); en indica o tempo gasto para fazer algo (en dix minutes).",
          examples: [
            { s: "Je travaille ici depuis 2019.", t: "Trabalho aqui desde 2019." },
            { s: "J'ai lu cet article il y a une semaine.", t: "Li esse artigo há uma semana." },
            { s: "Il a plu pendant trois jours.", t: "Choveu durante três dias." },
            { s: "Le journal télévisé commence dans cinq minutes.", t: "O telejornal começa daqui a cinco minutos." }
          ]
        },
        {
          title: "O superlativo",
          explain: "O superlativo forma-se com le/la/les + plus ou moins + adjetivo, e o complemento é introduzido por de (e não por \"en\" ou \"dans\"): \"la plus grande ville du pays\". Se o adjetivo vem depois do substantivo, repete-se o artigo: \"le problème le plus grave\". As formas irregulares são le meilleur (o melhor, adjetivo), le mieux (o melhor, advérbio) e le pire (o pior). Nunca diga \"le plus bon\".",
          examples: [
            { s: "C'est la ville la plus polluée du pays.", t: "É a cidade mais poluída do país." },
            { s: "C'est le meilleur journal de la région.", t: "É o melhor jornal da região." },
            { s: "Le plastique est le déchet le moins recyclé.", t: "O plástico é o resíduo menos reciclado." },
            { s: "C'est le pire été depuis vingt ans.", t: "É o pior verão em vinte anos." }
          ]
        }
      ],
      phrases: [
        { s: "Tu as vu les nouvelles ?", t: "Você viu as notícias?" },
        { s: "Ça fait longtemps que je ne lis plus la presse.", t: "Faz tempo que não leio mais a imprensa." },
        { s: "Chacun peut faire un geste pour la planète.", t: "Cada um pode fazer um gesto pelo planeta." },
        { s: "Je l'ai lu sur Internet.", t: "Li isso na internet." },
        { s: "Il faut réduire notre consommation.", t: "É preciso reduzir o nosso consumo." },
        { s: "C'est une fausse information.", t: "É uma notícia falsa." }
      ],
      quiz: [
        { q: "Complete: J'habite ici ___ trois ans.", options: ["il y a", "dans", "depuis", "en"], a: 2, why: "Ação que começou no passado e continua: depuis + presente." },
        { q: "Complete (\"há dois dias\"): Il est parti ___ deux jours.", options: ["il y a", "depuis", "pendant", "dans"], a: 0, why: "Fato concluído situado no passado: il y a + duração." },
        { q: "Complete: C'est le problème ___ grave de notre époque.", options: ["plus", "le plus", "plus que", "très"], a: 1, why: "Adjetivo depois do substantivo: repete-se o artigo, le plus grave." },
        { q: "Complete (\"daqui a uma hora\"): Je reviens ___ une heure.", options: ["en", "depuis", "il y a", "dans"], a: 3, why: "Dans indica o momento futuro em que algo acontecerá." },
        { q: "O que significa \"gaspiller\"?", options: ["gastar dinheiro", "desperdiçar", "reciclar", "economizar"], a: 1, why: "Gaspiller é usar mal ou em excesso, desperdiçar." },
        { q: "Qual é o superlativo de \"bon\"?", options: ["le plus bon", "le mieux bon", "le meilleur", "le pire"], a: 2, why: "Bon tem superlativo irregular: le meilleur." }
      ]
    }
  ]
};
