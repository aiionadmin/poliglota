window.COURSE_DATA = window.COURSE_DATA || {};
window.COURSE_DATA.en = window.COURSE_DATA.en || {};
window.COURSE_DATA.en.A2 = {
  title: "Básico",
  goal: "Ao terminar, você consegue contar o que fez, falar de planos, viajar, fazer compras e resolver situações simples do cotidiano.",
  units: [
    {
      id: "en-a2-1",
      title: "Falando do passado",
      desc: "Contar o que aconteceu usando o past simple de verbos regulares, irregulares e do to be.",
      vocab: [
        { w: "yesterday", t: "ontem", ex: "I worked a lot yesterday.", ext: "Eu trabalhei muito ontem." },
        { w: "last night", t: "ontem à noite", ex: "We watched a movie last night.", ext: "Nós assistimos a um filme ontem à noite." },
        { w: "ago", t: "atrás (tempo)", ex: "She arrived two days ago.", ext: "Ela chegou dois dias atrás." },
        { w: "went", t: "foi, fui (passado de go)", ex: "They went to the beach.", ext: "Eles foram à praia." },
        { w: "saw", t: "viu, vi (passado de see)", ex: "I saw your brother at the mall.", ext: "Eu vi seu irmão no shopping." },
        { w: "bought", t: "comprou (passado de buy)", ex: "He bought a new phone.", ext: "Ele comprou um celular novo." },
        { w: "had", t: "teve, tinha (passado de have)", ex: "We had a great time.", ext: "Nós nos divertimos muito." },
        { w: "made", t: "fez (passado de make)", ex: "My mother made a cake.", ext: "Minha mãe fez um bolo." },
        { w: "took", t: "pegou, levou (passado de take)", ex: "I took a taxi to the airport.", ext: "Eu peguei um táxi para o aeroporto." },
        { w: "visit", t: "visitar", ex: "We visited our grandparents.", ext: "Nós visitamos nossos avós." },
        { w: "remember", t: "lembrar", ex: "I don't remember his name.", ext: "Eu não lembro o nome dele." },
        { w: "forget", t: "esquecer", ex: "She forgot her keys.", ext: "Ela esqueceu as chaves." },
        { w: "weekend", t: "fim de semana", ex: "How was your weekend?", ext: "Como foi seu fim de semana?" },
        { w: "birthday", t: "aniversário", ex: "My birthday was last week.", ext: "Meu aniversário foi semana passada." }
      ],
      grammar: [
        { title: "Past simple: verbos regulares e irregulares",
          explain: "O past simple é usado para ações terminadas em um momento definido do passado (yesterday, last week, two years ago). Verbos regulares recebem -ed: work → worked, study → studied. Verbos irregulares têm forma própria que precisa ser memorizada: go → went, see → saw, buy → bought. A forma é a mesma para todas as pessoas. O passado do to be é was (I, he, she, it) e were (you, we, they).",
          examples: [
            { s: "I worked late yesterday.", t: "Eu trabalhei até tarde ontem." },
            { s: "She went to Rio last year.", t: "Ela foi ao Rio no ano passado." },
            { s: "We were at home.", t: "Nós estávamos em casa." },
            { s: "He bought a car two months ago.", t: "Ele comprou um carro dois meses atrás." }
          ]
        },
        { title: "Past simple: did em negativas e perguntas",
          explain: "Para negar no passado usamos didn't + verbo na forma base; para perguntar, Did + sujeito + verbo na forma base. Como did já marca o passado, o verbo principal volta ao infinitivo: \"Did you go?\", nunca \"Did you went?\". Esse é um dos erros mais frequentes de brasileiros. Com o verbo to be não se usa did: Was she there? / They weren't happy.",
          examples: [
            { s: "I didn't see the message.", t: "Eu não vi a mensagem." },
            { s: "Did you like the movie?", t: "Você gostou do filme?" },
            { s: "Where did they go?", t: "Aonde eles foram?" },
            { s: "Was it expensive? No, it wasn't.", t: "Foi caro? Não, não foi." }
          ]
        }
      ],
      phrases: [
        { s: "How was your weekend?", t: "Como foi seu fim de semana?" },
        { s: "What did you do yesterday?", t: "O que você fez ontem?" },
        { s: "I had a great time.", t: "Eu me diverti muito." },
        { s: "I was born in 1995.", t: "Eu nasci em 1995." },
        { s: "It was amazing!", t: "Foi incrível!" },
        { s: "I didn't have time.", t: "Eu não tive tempo." }
      ],
      quiz: [
        { q: "Complete: Did you ___ to the party?", options: ["went", "go", "goes", "going"], a: 1, why: "Depois de did o verbo fica na forma base." },
        { q: "Qual é o passado de \"buy\"?", options: ["buyed", "bought", "brought", "buied"], a: 1, why: "Buy é irregular: bought. (Brought é o passado de bring.)" },
        { q: "Complete: They ___ at home last night.", options: ["was", "did", "are", "were"], a: 3, why: "O passado de to be com they é were." },
        { q: "Complete: She ___ see the email.", options: ["didn't", "doesn't", "wasn't", "not"], a: 0, why: "A negativa do past simple é didn't + verbo na forma base." },
        { q: "Como se diz \"Eu cheguei três dias atrás\"?", options: ["I arrived ago three days.", "I arrived there is three days.", "I arrived three days ago.", "I arrive three days behind."], a: 2, why: "Ago vem depois da expressão de tempo: three days ago." },
        { q: "Como se diz \"Eu nasci em 2000\"?", options: ["I born in 2000.", "I am born in 2000.", "I did born in 2000.", "I was born in 2000."], a: 3, why: "A expressão é to be born, no passado: I was born." }
      ]
    },
    {
      id: "en-a2-2",
      title: "Acontecendo agora",
      desc: "Descrever ações em andamento, roupas e clima com o present continuous.",
      vocab: [
        { w: "now", t: "agora", ex: "I am studying now.", ext: "Estou estudando agora." },
        { w: "wear", t: "vestir, usar (roupa)", ex: "She is wearing a blue dress.", ext: "Ela está usando um vestido azul." },
        { w: "shirt", t: "camisa", ex: "He is wearing a white shirt.", ext: "Ele está usando uma camisa branca." },
        { w: "shoes", t: "sapatos", ex: "These shoes are comfortable.", ext: "Estes sapatos são confortáveis." },
        { w: "jacket", t: "jaqueta, casaco", ex: "Take a jacket; it's cold.", ext: "Leve um casaco; está frio." },
        { w: "rain", t: "chover; chuva", ex: "It is raining a lot.", ext: "Está chovendo muito." },
        { w: "sunny", t: "ensolarado", ex: "It's sunny today.", ext: "Está ensolarado hoje." },
        { w: "cold", t: "frio", ex: "It's very cold outside.", ext: "Está muito frio lá fora." },
        { w: "hot", t: "quente", ex: "Summer is hot here.", ext: "O verão é quente aqui." },
        { w: "wait", t: "esperar", ex: "I am waiting for the bus.", ext: "Estou esperando o ônibus." },
        { w: "listen", t: "escutar", ex: "They are listening to music.", ext: "Eles estão escutando música." },
        { w: "look for", t: "procurar", ex: "I am looking for my keys.", ext: "Estou procurando minhas chaves." },
        { w: "busy", t: "ocupado(a)", ex: "Sorry, I am busy right now.", ext: "Desculpe, estou ocupado agora." },
        { w: "at the moment", t: "no momento", ex: "He is working at the moment.", ext: "Ele está trabalhando no momento." }
      ],
      grammar: [
        { title: "Present continuous (am/is/are + verbo-ing)",
          explain: "O present continuous descreve ações que estão acontecendo agora ou neste período. Forma-se com to be + verbo com -ing: I am working, she is reading. Na negativa, acrescenta-se not ao to be (isn't, aren't) e, na pergunta, inverte-se: Are you working?. Atenção à ortografia: make → making (cai o e), run → running (dobra a consoante). O erro típico é esquecer o to be: \"I working\" está errado.",
          examples: [
            { s: "I am reading a book.", t: "Estou lendo um livro." },
            { s: "She isn't working today.", t: "Ela não está trabalhando hoje." },
            { s: "What are you doing?", t: "O que você está fazendo?" },
            { s: "It is raining.", t: "Está chovendo." }
          ]
        },
        { title: "Present simple x present continuous",
          explain: "Use o present simple para hábitos e fatos permanentes (I work in a bank) e o present continuous para o que acontece agora ou é temporário (I am working from home this week). Palavras como always, usually, every day pedem o simple; now, at the moment, today pedem o continuous. Alguns verbos de estado normalmente não aceitam -ing: like, love, want, need, know, understand. Por isso se diz \"I want a coffee\", não \"I am wanting a coffee\".",
          examples: [
            { s: "I usually drink coffee, but today I am drinking tea.", t: "Eu geralmente tomo café, mas hoje estou tomando chá." },
            { s: "He works in a bank.", t: "Ele trabalha em um banco." },
            { s: "He is working at home this week.", t: "Ele está trabalhando em casa esta semana." },
            { s: "I know the answer.", t: "Eu sei a resposta." }
          ]
        }
      ],
      phrases: [
        { s: "What are you doing?", t: "O que você está fazendo?" },
        { s: "I'm just looking, thanks.", t: "Estou só olhando, obrigado." },
        { s: "What's the weather like?", t: "Como está o tempo?" },
        { s: "It's raining cats and dogs.", t: "Está chovendo canivetes." },
        { s: "I'm on my way.", t: "Estou a caminho." },
        { s: "Who are you waiting for?", t: "Quem você está esperando?" }
      ],
      quiz: [
        { q: "Complete: She ___ a book now.", options: ["reads", "is reading", "reading", "are reading"], a: 1, why: "Ação acontecendo agora: is + verbo-ing." },
        { q: "Qual frase está correta?", options: ["I am wanting a coffee.", "I wanting a coffee.", "I want a coffee.", "I am want a coffee."], a: 2, why: "Want é verbo de estado e não se usa no continuous." },
        { q: "Complete: He usually ___ to work by car.", options: ["goes", "is going", "going", "go"], a: 0, why: "Usually indica hábito: present simple com -s na terceira pessoa." },
        { q: "Qual é a forma -ing de \"run\"?", options: ["runing", "runeing", "runnying", "running"], a: 3, why: "Verbos curtos terminados em consoante-vogal-consoante dobram a consoante final." },
        { q: "Complete: ___ they listening to music?", options: ["Do", "Is", "Are", "Does"], a: 2, why: "A pergunta no continuous usa o to be: Are they...?" },
        { q: "O que significa \"look for\"?", options: ["olhar para", "procurar", "cuidar de", "esperar"], a: 1, why: "Look for significa procurar. Olhar para é look at." }
      ]
    },
    {
      id: "en-a2-3",
      title: "Planos e futuro",
      desc: "Falar de planos, previsões e decisões com going to e will.",
      vocab: [
        { w: "next", t: "próximo(a)", ex: "I start a course next month.", ext: "Eu começo um curso no mês que vem." },
        { w: "soon", t: "em breve, logo", ex: "See you soon!", ext: "Até breve!" },
        { w: "plan", t: "plano; planejar", ex: "Do you have plans for tonight?", ext: "Você tem planos para hoje à noite?" },
        { w: "travel", t: "viajar", ex: "We are going to travel in July.", ext: "Nós vamos viajar em julho." },
        { w: "stay", t: "ficar, hospedar-se", ex: "I'm going to stay at home.", ext: "Eu vou ficar em casa." },
        { w: "meet", t: "encontrar, conhecer", ex: "I'll meet you at the station.", ext: "Eu encontro você na estação." },
        { w: "invite", t: "convidar", ex: "They are going to invite everyone.", ext: "Eles vão convidar todo mundo." },
        { w: "party", t: "festa", ex: "The party will be on Friday.", ext: "A festa vai ser na sexta." },
        { w: "holiday", t: "feriado, férias", ex: "Monday is a holiday.", ext: "Segunda-feira é feriado." },
        { w: "maybe", t: "talvez", ex: "Maybe I'll call her later.", ext: "Talvez eu ligue para ela mais tarde." },
        { w: "probably", t: "provavelmente", ex: "It will probably rain.", ext: "Provavelmente vai chover." },
        { w: "hope", t: "esperar (ter esperança)", ex: "I hope you'll come.", ext: "Espero que você venha." },
        { w: "promise", t: "prometer; promessa", ex: "I promise I'll help.", ext: "Prometo que vou ajudar." },
        { w: "tonight", t: "hoje à noite", ex: "What are you doing tonight?", ext: "O que você vai fazer hoje à noite?" }
      ],
      grammar: [
        { title: "Be going to (planos e intenções)",
          explain: "Be going to + verbo expressa planos já decididos e previsões baseadas em evidências. A estrutura é am/is/are + going to + verbo na forma base: I am going to travel. Na negativa nega-se o to be (I'm not going to) e na pergunta inverte-se (Are you going to...?). Corresponde ao nosso \"vou fazer\". Não esqueça o to be: \"I going to travel\" está errado.",
          examples: [
            { s: "I am going to visit my parents.", t: "Eu vou visitar meus pais." },
            { s: "She isn't going to come.", t: "Ela não vai vir." },
            { s: "Are you going to buy the tickets?", t: "Você vai comprar as passagens?" },
            { s: "Look at the sky! It's going to rain.", t: "Olhe o céu! Vai chover." }
          ]
        },
        { title: "Will (decisões na hora, promessas e previsões)",
          explain: "Will + verbo na forma base é usado para decisões tomadas no momento da fala, promessas, ofertas e previsões baseadas em opinião (I think, probably). A contração é 'll e a negativa é won't (will not). Will é igual para todas as pessoas e nunca é seguido de to. Compare: \"I'm going to buy a car\" (já planejei) e \"The phone is ringing. I'll get it!\" (decidi agora).",
          examples: [
            { s: "I'll help you with that.", t: "Eu ajudo você com isso." },
            { s: "I think it will be a great day.", t: "Acho que vai ser um ótimo dia." },
            { s: "She won't be late.", t: "Ela não vai se atrasar." },
            { s: "Will you be at home tomorrow?", t: "Você vai estar em casa amanhã?" }
          ]
        }
      ],
      phrases: [
        { s: "What are you going to do this weekend?", t: "O que você vai fazer neste fim de semana?" },
        { s: "I'll call you later.", t: "Eu te ligo mais tarde." },
        { s: "I'll be right back.", t: "Eu já volto." },
        { s: "Don't worry, I won't forget.", t: "Não se preocupe, eu não vou esquecer." },
        { s: "Let's meet at eight.", t: "Vamos nos encontrar às oito." },
        { s: "I hope so.", t: "Espero que sim." }
      ],
      quiz: [
        { q: "Complete: I ___ going to travel in July.", options: ["will", "am", "do", "go"], a: 1, why: "Be going to exige o verbo to be: I am going to." },
        { q: "O telefone toca. O que você diz?", options: ["I'll get it!", "I'm going to get it!", "I get it!", "I getting it!"], a: 0, why: "Decisão tomada no momento da fala usa will." },
        { q: "Qual é a negativa de \"will\"?", options: ["willn't", "don't will", "not will", "won't"], a: 3, why: "Will not se contrai em won't." },
        { q: "Qual frase está correta?", options: ["She will to come.", "She wills come.", "She will come.", "She will comes."], a: 2, why: "Will é seguido do verbo na forma base, sem to e sem -s." },
        { q: "Complete: Look at those clouds! It ___ rain.", options: ["going to", "is going to", "will going to", "is go to"], a: 1, why: "Previsão com evidência presente: is going to." },
        { q: "O que significa \"soon\"?", options: ["tarde", "nunca", "talvez", "em breve"], a: 3, why: "Soon significa em breve, logo." }
      ]
    },
    {
      id: "en-a2-4",
      title: "Viagens e direções",
      desc: "Comparar lugares, pedir informações e se virar em aeroportos e hotéis.",
      vocab: [
        { w: "airport", t: "aeroporto", ex: "The airport is far from downtown.", ext: "O aeroporto fica longe do centro." },
        { w: "flight", t: "voo", ex: "Our flight leaves at nine.", ext: "Nosso voo sai às nove." },
        { w: "ticket", t: "passagem, ingresso", ex: "I need a ticket to London.", ext: "Preciso de uma passagem para Londres." },
        { w: "luggage", t: "bagagem", ex: "My luggage is very heavy.", ext: "Minha bagagem está muito pesada." },
        { w: "passport", t: "passaporte", ex: "Don't forget your passport.", ext: "Não esqueça seu passaporte." },
        { w: "hotel", t: "hotel", ex: "The hotel is near the beach.", ext: "O hotel fica perto da praia." },
        { w: "station", t: "estação", ex: "Where is the train station?", ext: "Onde fica a estação de trem?" },
        { w: "map", t: "mapa", ex: "Can you show me on the map?", ext: "Você pode me mostrar no mapa?" },
        { w: "far", t: "longe", ex: "Is it far from here?", ext: "É longe daqui?" },
        { w: "cheap", t: "barato", ex: "The bus is cheaper than the taxi.", ext: "O ônibus é mais barato que o táxi." },
        { w: "expensive", t: "caro", ex: "This is the most expensive hotel.", ext: "Este é o hotel mais caro." },
        { w: "turn", t: "virar", ex: "Turn left at the corner.", ext: "Vire à esquerda na esquina." },
        { w: "straight ahead", t: "sempre em frente", ex: "Go straight ahead for two blocks.", ext: "Siga em frente por dois quarteirões." },
        { w: "arrive", t: "chegar", ex: "We arrive in Paris at noon.", ext: "Chegamos a Paris ao meio-dia." }
      ],
      grammar: [
        { title: "Comparativos",
          explain: "Para comparar duas coisas, adjetivos curtos recebem -er + than: cheap → cheaper than. Adjetivos terminados em y trocam por -ier (easy → easier) e os curtos com consoante-vogal-consoante dobram a letra (big → bigger). Adjetivos longos usam more + adjetivo + than: more expensive than. Os irregulares são good → better, bad → worse, far → farther/further. Nunca misture as duas formas: \"more cheaper\" está errado.",
          examples: [
            { s: "The train is faster than the bus.", t: "O trem é mais rápido que o ônibus." },
            { s: "This hotel is more expensive than that one.", t: "Este hotel é mais caro que aquele." },
            { s: "My English is better than last year.", t: "Meu inglês está melhor que no ano passado." },
            { s: "Rio is bigger than Salvador.", t: "O Rio é maior que Salvador." }
          ]
        },
        { title: "Superlativos",
          explain: "O superlativo destaca um elemento dentro de um grupo. Adjetivos curtos: the + adjetivo + -est (the cheapest); adjetivos longos: the most + adjetivo (the most beautiful). Os irregulares são the best, the worst, the farthest/furthest. Depois do superlativo usamos in para lugares e grupos: \"the tallest building in the city\", e não \"of the city\". O artigo the é obrigatório.",
          examples: [
            { s: "It is the cheapest ticket.", t: "É a passagem mais barata." },
            { s: "This is the most beautiful beach in Brazil.", t: "Esta é a praia mais bonita do Brasil." },
            { s: "It was the best trip of my life.", t: "Foi a melhor viagem da minha vida." }
          ]
        }
      ],
      phrases: [
        { s: "Excuse me, how do I get to the station?", t: "Com licença, como eu chego à estação?" },
        { s: "Turn right at the traffic lights.", t: "Vire à direita no semáforo." },
        { s: "I'd like to check in, please.", t: "Eu gostaria de fazer o check-in, por favor." },
        { s: "How long does it take?", t: "Quanto tempo leva?" },
        { s: "A round-trip ticket, please.", t: "Uma passagem de ida e volta, por favor." },
        { s: "I'm lost.", t: "Estou perdido(a)." }
      ],
      quiz: [
        { q: "Complete: The bus is ___ than the taxi.", options: ["more cheap", "cheaper", "more cheaper", "cheapest"], a: 1, why: "Adjetivo curto: -er + than. Nunca more + -er." },
        { q: "Qual é o comparativo de \"good\"?", options: ["gooder", "more good", "better", "best"], a: 2, why: "Good é irregular: better (comparativo), the best (superlativo)." },
        { q: "Complete: It's the tallest building ___ the city.", options: ["in", "of", "than", "from"], a: 0, why: "Depois do superlativo, usa-se in para lugares." },
        { q: "Complete: This is ___ hotel in town.", options: ["the more expensive", "most expensive", "the expensivest", "the most expensive"], a: 3, why: "Adjetivo longo: the most + adjetivo." },
        { q: "O que significa \"luggage\"?", options: ["passagem", "voo", "bagagem", "alfândega"], a: 2, why: "Luggage significa bagagem." },
        { q: "Qual é o superlativo de \"bad\"?", options: ["the baddest", "the worst", "the worse", "the most bad"], a: 1, why: "Bad → worse → the worst." }
      ]
    },
    {
      id: "en-a2-5",
      title: "Compras e quantidades",
      desc: "Comprar roupas e comida, perguntar preços e usar contáveis e incontáveis.",
      vocab: [
        { w: "price", t: "preço", ex: "What's the price of this bag?", ext: "Qual é o preço desta bolsa?" },
        { w: "money", t: "dinheiro", ex: "I don't have much money.", ext: "Eu não tenho muito dinheiro." },
        { w: "cash", t: "dinheiro vivo", ex: "Can I pay in cash?", ext: "Posso pagar em dinheiro?" },
        { w: "credit card", t: "cartão de crédito", ex: "Do you accept credit cards?", ext: "Vocês aceitam cartão de crédito?" },
        { w: "size", t: "tamanho", ex: "What size do you wear?", ext: "Que tamanho você usa?" },
        { w: "try on", t: "experimentar (roupa)", ex: "Can I try on this jacket?", ext: "Posso experimentar esta jaqueta?" },
        { w: "sale", t: "liquidação, venda", ex: "These jeans are on sale.", ext: "Este jeans está em liquidação." },
        { w: "discount", t: "desconto", ex: "Is there a discount for students?", ext: "Tem desconto para estudantes?" },
        { w: "receipt", t: "recibo, nota", ex: "Here is your receipt.", ext: "Aqui está o seu recibo." },
        { w: "change", t: "troco; mudar", ex: "Keep the change.", ext: "Fique com o troco." },
        { w: "bottle", t: "garrafa", ex: "I need a bottle of water.", ext: "Preciso de uma garrafa de água." },
        { w: "sugar", t: "açúcar", ex: "How much sugar do you want?", ext: "Quanto açúcar você quer?" },
        { w: "egg", t: "ovo", ex: "We need a few eggs.", ext: "Precisamos de alguns ovos." },
        { w: "enough", t: "suficiente, bastante", ex: "We have enough food.", ext: "Temos comida suficiente." }
      ],
      grammar: [
        { title: "Contáveis e incontáveis: some / any",
          explain: "Substantivos contáveis têm plural (an egg, two eggs); os incontáveis não têm plural nem aceitam a/an (water, money, bread, information, advice). Use some em frases afirmativas e em ofertas ou pedidos; use any em negativas e perguntas em geral. Cuidado: em inglês não se diz \"informations\" nem \"an advice\"; diga some information, a piece of advice. Para contar incontáveis, usamos unidades: a bottle of water, a slice of bread.",
          examples: [
            { s: "I need some eggs and some milk.", t: "Preciso de alguns ovos e de um pouco de leite." },
            { s: "We don't have any sugar.", t: "Não temos açúcar nenhum." },
            { s: "Do you have any questions?", t: "Você tem alguma pergunta?" },
            { s: "Would you like some coffee?", t: "Você aceita um café?" }
          ]
        },
        { title: "How much / how many, much / many / a lot of",
          explain: "Use how many e many com contáveis no plural e how much e much com incontáveis. A lot of serve para os dois e é o mais comum em frases afirmativas; much e many aparecem mais em perguntas e negativas. Para pequenas quantidades, use a few (contáveis) e a little (incontáveis). Para perguntar o preço diz-se sempre How much is it?.",
          examples: [
            { s: "How many eggs do we need?", t: "De quantos ovos precisamos?" },
            { s: "How much money do you have?", t: "Quanto dinheiro você tem?" },
            { s: "She has a lot of friends.", t: "Ela tem muitos amigos." },
            { s: "I only have a little time.", t: "Eu só tenho um pouco de tempo." }
          ]
        }
      ],
      phrases: [
        { s: "How much is this?", t: "Quanto custa isto?" },
        { s: "Do you have this in a larger size?", t: "Você tem isto em um tamanho maior?" },
        { s: "Where are the fitting rooms?", t: "Onde ficam os provadores?" },
        { s: "I'll take it.", t: "Vou levar." },
        { s: "Can I pay by card?", t: "Posso pagar com cartão?" },
        { s: "It's too expensive.", t: "É caro demais." }
      ],
      quiz: [
        { q: "Complete: How ___ water do you drink?", options: ["many", "much", "lot", "few"], a: 1, why: "Water é incontável, então usamos how much." },
        { q: "Complete: We don't have ___ eggs.", options: ["some", "a", "much", "any"], a: 3, why: "Em frases negativas usamos any." },
        { q: "Qual frase está correta?", options: ["I need some information.", "I need an information.", "I need some informations.", "I need many informations."], a: 0, why: "Information é incontável: sem a/an e sem plural." },
        { q: "Complete: How ___ friends do you have?", options: ["much", "a lot", "many", "little"], a: 2, why: "Friends é contável no plural: how many." },
        { q: "O que significa \"try on\"?", options: ["tentar de novo", "experimentar (roupa)", "devolver", "pagar"], a: 1, why: "Try on é experimentar uma peça de roupa." },
        { q: "Complete: I have ___ little money.", options: ["few", "any", "many", "a"], a: 3, why: "A little é usado com incontáveis para pequena quantidade." }
      ]
    },
    {
      id: "en-a2-6",
      title: "Saúde e corpo",
      desc: "Descrever sintomas, ir ao médico e dar conselhos e obrigações.",
      vocab: [
        { w: "head", t: "cabeça", ex: "My head hurts.", ext: "Minha cabeça dói." },
        { w: "stomach", t: "estômago, barriga", ex: "I have a stomach ache.", ext: "Estou com dor de barriga." },
        { w: "back", t: "costas", ex: "My back hurts when I sit.", ext: "Minhas costas doem quando eu sento." },
        { w: "leg", t: "perna", ex: "He broke his leg.", ext: "Ele quebrou a perna." },
        { w: "headache", t: "dor de cabeça", ex: "I have a terrible headache.", ext: "Estou com uma dor de cabeça terrível." },
        { w: "fever", t: "febre", ex: "The child has a fever.", ext: "A criança está com febre." },
        { w: "cough", t: "tosse; tossir", ex: "I have a bad cough.", ext: "Estou com uma tosse forte." },
        { w: "sick", t: "doente", ex: "She is sick today.", ext: "Ela está doente hoje." },
        { w: "medicine", t: "remédio", ex: "Take this medicine twice a day.", ext: "Tome este remédio duas vezes ao dia." },
        { w: "doctor", t: "médico(a)", ex: "You should see a doctor.", ext: "Você deveria ir ao médico." },
        { w: "hurt", t: "doer, machucar", ex: "Where does it hurt?", ext: "Onde dói?" },
        { w: "rest", t: "descansar; descanso", ex: "You need to rest.", ext: "Você precisa descansar." },
        { w: "healthy", t: "saudável", ex: "I try to eat healthy food.", ext: "Eu tento comer comida saudável." },
        { w: "appointment", t: "consulta, horário marcado", ex: "I have an appointment at three.", ext: "Tenho uma consulta às três." }
      ],
      grammar: [
        { title: "Should / shouldn't (conselhos)",
          explain: "Should significa \"deveria\" e é usado para dar conselhos e opiniões. Como todo verbo modal, é igual para todas as pessoas e é seguido do verbo na forma base, sem to: You should rest. A negativa é shouldn't e a pergunta é feita por inversão: Should I go?. Evite \"You should to rest\", um erro bem comum.",
          examples: [
            { s: "You should drink more water.", t: "Você deveria beber mais água." },
            { s: "He shouldn't work so much.", t: "Ele não deveria trabalhar tanto." },
            { s: "Should I take this medicine?", t: "Devo tomar este remédio?" }
          ]
        },
        { title: "Have to / don't have to / must",
          explain: "Have to expressa obrigação ou necessidade (ter que): I have to work; she has to study. Don't have to significa \"não precisa\", ou seja, ausência de obrigação. Já mustn't significa proibição: You mustn't smoke here. Confundir don't have to com mustn't é um erro frequente. Must também indica obrigação forte, geralmente vinda de quem fala, e não é seguido de to.",
          examples: [
            { s: "I have to go to the doctor.", t: "Eu tenho que ir ao médico." },
            { s: "You don't have to pay now.", t: "Você não precisa pagar agora." },
            { s: "You mustn't drive after taking this.", t: "Você não pode dirigir depois de tomar isto." },
            { s: "She has to take the medicine every day.", t: "Ela tem que tomar o remédio todos os dias." }
          ]
        }
      ],
      phrases: [
        { s: "I don't feel well.", t: "Não estou me sentindo bem." },
        { s: "What's the matter?", t: "Qual é o problema?" },
        { s: "I have a sore throat.", t: "Estou com dor de garganta." },
        { s: "I'd like to make an appointment.", t: "Eu gostaria de marcar uma consulta." },
        { s: "Get well soon!", t: "Melhoras!" },
        { s: "I'm allergic to penicillin.", t: "Sou alérgico a penicilina." }
      ],
      quiz: [
        { q: "Qual frase está correta?", options: ["You should to rest.", "You should rest.", "You should resting.", "You shoulds rest."], a: 1, why: "Should é seguido do verbo na forma base, sem to." },
        { q: "O que significa \"You don't have to come\"?", options: ["Você não pode vir.", "Você não deve vir.", "Você não precisa vir.", "Você não vai vir."], a: 2, why: "Don't have to indica ausência de obrigação." },
        { q: "Complete: She ___ to take the medicine every day.", options: ["has", "have", "must", "should"], a: 0, why: "Com she usamos has to. Must e should não são seguidos de to." },
        { q: "Como se diz \"Estou com dor de cabeça\"?", options: ["I am with headache.", "I have pain of head.", "My head is pain.", "I have a headache."], a: 3, why: "Usamos have a + sintoma: I have a headache." },
        { q: "Qual frase expressa proibição?", options: ["You don't have to park here.", "You mustn't park here.", "You shouldn't have to park here.", "You needn't park here."], a: 1, why: "Mustn't indica proibição." },
        { q: "O que significa \"appointment\"?", options: ["apontamento", "receita", "consulta marcada", "remédio"], a: 2, why: "Appointment é um horário marcado, como uma consulta." }
      ]
    }
  ]
};
