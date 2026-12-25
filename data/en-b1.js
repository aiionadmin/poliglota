window.COURSE_DATA = window.COURSE_DATA || {};
window.COURSE_DATA.en = window.COURSE_DATA.en || {};
window.COURSE_DATA.en.B1 = {
  title: "Intermediário",
  goal: "Ao terminar, você consegue conversar sobre experiências, trabalho e opiniões, lidar com a maioria das situações de viagem e escrever textos simples e conectados.",
  units: [
    {
      id: "en-b1-1",
      title: "Experiências de vida",
      desc: "Falar de experiências e resultados com o present perfect e diferenciá-lo do past simple.",
      vocab: [
        { w: "experience", t: "experiência", ex: "It was an unforgettable experience.", ext: "Foi uma experiência inesquecível." },
        { w: "ever", t: "alguma vez, já", ex: "Have you ever been to Japan?", ext: "Você já esteve no Japão?" },
        { w: "already", t: "já", ex: "I have already finished the report.", ext: "Eu já terminei o relatório." },
        { w: "yet", t: "ainda (negativas), já (perguntas)", ex: "She hasn't called yet.", ext: "Ela ainda não ligou." },
        { w: "just", t: "acabar de; apenas", ex: "He has just left.", ext: "Ele acabou de sair." },
        { w: "since", t: "desde", ex: "I have lived here since 2015.", ext: "Eu moro aqui desde 2015." },
        { w: "recently", t: "recentemente", ex: "Have you seen her recently?", ext: "Você a viu recentemente?" },
        { w: "abroad", t: "no exterior", ex: "He has never lived abroad.", ext: "Ele nunca morou no exterior." },
        { w: "achieve", t: "alcançar, conquistar", ex: "She has achieved all her goals.", ext: "Ela alcançou todos os seus objetivos." },
        { w: "improve", t: "melhorar", ex: "My English has improved a lot.", ext: "Meu inglês melhorou muito." },
        { w: "decide", t: "decidir", ex: "We have decided to move.", ext: "Nós decidimos nos mudar." },
        { w: "lose", t: "perder", ex: "I have lost my wallet.", ext: "Perdi minha carteira." },
        { w: "challenge", t: "desafio", ex: "Learning a language is a challenge.", ext: "Aprender um idioma é um desafio." },
        { w: "so far", t: "até agora", ex: "So far, everything has gone well.", ext: "Até agora, tudo correu bem." }
      ],
      grammar: [
        { title: "Present perfect (have/has + particípio)",
          explain: "O present perfect liga o passado ao presente. Usa-se para experiências de vida sem data definida (I have been to Chile), ações recentes com resultado agora (I have lost my keys) e situações que começaram no passado e continuam (I have lived here for ten years). Forma-se com have/has + particípio passado. Não existe equivalente exato em português, por isso o erro típico é traduzir \"Eu moro aqui há dez anos\" como \"I live here for ten years\"; o correto é I have lived here for ten years. Use for com duração e since com o ponto de início.",
          examples: [
            { s: "I have visited London twice.", t: "Eu visitei Londres duas vezes." },
            { s: "She has worked here since March.", t: "Ela trabalha aqui desde março." },
            { s: "Have you ever eaten sushi?", t: "Você já comeu sushi?" },
            { s: "We haven't finished yet.", t: "Nós ainda não terminamos." }
          ]
        },
        { title: "Present perfect x past simple",
          explain: "Use o past simple quando o momento é definido e terminado (yesterday, in 2010, last week, when I was a child). Use o present perfect quando o tempo não é mencionado ou o período ainda não acabou (today, this week, so far, ever, never). Não se usa present perfect com expressões de tempo terminado: \"I have seen him yesterday\" está errado. Em uma conversa, é comum começar com o perfect e passar para o simple ao dar detalhes.",
          examples: [
            { s: "I have been to Paris. I went there in 2019.", t: "Eu já estive em Paris. Fui para lá em 2019." },
            { s: "Did you see the game last night?", t: "Você viu o jogo ontem à noite?" },
            { s: "I have had three meetings today.", t: "Tive três reuniões hoje." },
            { s: "She lived in Rome for two years, but now she lives in Lisbon.", t: "Ela morou em Roma por dois anos, mas agora mora em Lisboa." }
          ]
        }
      ],
      phrases: [
        { s: "Have you ever been abroad?", t: "Você já esteve no exterior?" },
        { s: "I've never tried it before.", t: "Nunca experimentei antes." },
        { s: "How long have you lived here?", t: "Há quanto tempo você mora aqui?" },
        { s: "I've just finished.", t: "Acabei de terminar." },
        { s: "It's the best film I've ever seen.", t: "É o melhor filme que já vi." },
        { s: "I haven't seen you for ages!", t: "Faz um tempão que não te vejo!" }
      ],
      quiz: [
        { q: "Complete: I ___ here since 2018.", options: ["live", "have lived", "am living", "lived"], a: 1, why: "Situação que começou no passado e continua: present perfect + since." },
        { q: "Qual frase está correta?", options: ["I have seen him yesterday.", "I seen him yesterday.", "I saw him yesterday.", "I have saw him yesterday."], a: 2, why: "Com tempo definido e terminado (yesterday), usa-se past simple." },
        { q: "Complete: She has worked here ___ five years.", options: ["for", "since", "ago", "during"], a: 0, why: "For indica duração; since indica o ponto de início." },
        { q: "Complete: Have you ___ been to Canada?", options: ["yet", "already ever", "since", "ever"], a: 3, why: "Ever (alguma vez) é usado em perguntas sobre experiências." },
        { q: "Complete: He hasn't arrived ___.", options: ["already", "yet", "just", "ever"], a: 1, why: "Yet é usado no fim de frases negativas com o sentido de \"ainda\"." },
        { q: "O que significa \"He has just left\"?", options: ["Ele apenas esquerdo.", "Ele saiu justo.", "Ele acabou de sair.", "Ele ainda não saiu."], a: 2, why: "Have just + particípio = acabar de fazer algo." }
      ]
    },
    {
      id: "en-b1-2",
      title: "Trabalho e carreira",
      desc: "Falar de emprego, entrevistas, regras e deveres com verbos modais.",
      vocab: [
        { w: "job interview", t: "entrevista de emprego", ex: "I have a job interview tomorrow.", ext: "Tenho uma entrevista de emprego amanhã." },
        { w: "salary", t: "salário", ex: "The salary is good, but the hours are long.", ext: "O salário é bom, mas a jornada é longa." },
        { w: "employee", t: "funcionário(a)", ex: "The company has 200 employees.", ext: "A empresa tem 200 funcionários." },
        { w: "manager", t: "gerente", ex: "My manager is very supportive.", ext: "Minha gerente me apoia muito." },
        { w: "deadline", t: "prazo final", ex: "We must meet the deadline.", ext: "Precisamos cumprir o prazo." },
        { w: "meeting", t: "reunião", ex: "The meeting was cancelled.", ext: "A reunião foi cancelada." },
        { w: "skill", t: "habilidade, competência", ex: "Communication is an important skill.", ext: "Comunicação é uma habilidade importante." },
        { w: "apply for", t: "candidatar-se a", ex: "She applied for the position.", ext: "Ela se candidatou à vaga." },
        { w: "hire", t: "contratar", ex: "They hired three new engineers.", ext: "Eles contrataram três novos engenheiros." },
        { w: "resign", t: "pedir demissão", ex: "He resigned last month.", ext: "Ele pediu demissão no mês passado." },
        { w: "promotion", t: "promoção (no trabalho)", ex: "She got a promotion.", ext: "Ela recebeu uma promoção." },
        { w: "colleague", t: "colega de trabalho", ex: "My colleagues are friendly.", ext: "Meus colegas são simpáticos." },
        { w: "overtime", t: "hora extra", ex: "I worked overtime this week.", ext: "Fiz hora extra esta semana." },
        { w: "be in charge of", t: "ser responsável por", ex: "She is in charge of the sales team.", ext: "Ela é responsável pela equipe de vendas." }
      ],
      grammar: [
        { title: "Modais de obrigação, permissão e habilidade",
          explain: "Must e have to indicam obrigação; must costuma expressar a visão de quem fala e have to uma regra externa. Para passado e futuro só have to funciona: had to, will have to. Can e be allowed to indicam permissão; could é o passado de can para habilidade geral, mas para um feito específico usa-se was able to. Todos os modais são seguidos do verbo na forma base. Lembre-se: mustn't (proibido) é diferente de don't have to (não é necessário).",
          examples: [
            { s: "Employees must wear a badge.", t: "Os funcionários devem usar crachá." },
            { s: "I had to work late yesterday.", t: "Tive que trabalhar até tarde ontem." },
            { s: "We are allowed to work from home on Fridays.", t: "Temos permissão para trabalhar de casa às sextas." },
            { s: "She was able to finish before the deadline.", t: "Ela conseguiu terminar antes do prazo." }
          ]
        },
        { title: "Modais de possibilidade e dedução: may, might, must, can't",
          explain: "Para falar de possibilidade usamos may, might e could (talvez). Para deduções lógicas usamos must (tenho quase certeza de que sim) e can't (tenho quase certeza de que não). Atenção: o oposto de must na dedução é can't, não mustn't. Esses modais traduzem bem o nosso \"deve\" e \"pode ser que\": He must be tired = Ele deve estar cansado.",
          examples: [
            { s: "She might be in a meeting.", t: "Pode ser que ela esteja em reunião." },
            { s: "He must be the new manager.", t: "Ele deve ser o novo gerente." },
            { s: "That can't be true.", t: "Isso não pode ser verdade." },
            { s: "I may apply for that job.", t: "Talvez eu me candidate a essa vaga." }
          ]
        }
      ],
      phrases: [
        { s: "What do you do for a living?", t: "Com o que você trabalha?" },
        { s: "I'm responsible for customer service.", t: "Sou responsável pelo atendimento ao cliente." },
        { s: "Could you send me the report by Friday?", t: "Você poderia me enviar o relatório até sexta?" },
        { s: "I'm looking forward to hearing from you.", t: "Aguardo seu retorno." },
        { s: "I'm afraid I can't make it to the meeting.", t: "Infelizmente não vou conseguir ir à reunião." },
        { s: "Let's get down to business.", t: "Vamos ao que interessa." }
      ],
      quiz: [
        { q: "Complete: I ___ work late yesterday.", options: ["must", "had to", "must to", "have to"], a: 1, why: "Must não tem passado; usa-se had to." },
        { q: "As luzes estão apagadas. Complete: They ___ be at home.", options: ["mustn't", "don't have to", "can't", "shouldn't"], a: 2, why: "Para dedução negativa usamos can't." },
        { q: "O que significa \"deadline\"?", options: ["prazo final", "linha morta", "demissão", "horário de almoço"], a: 0, why: "Deadline é o prazo final para entregar algo." },
        { q: "Complete: She applied ___ the job.", options: ["to", "at", "in", "for"], a: 3, why: "A regência é apply for a job." },
        { q: "Complete: He's yawning. He ___ be tired.", options: ["can't", "must", "has", "is able to"], a: 1, why: "Must expressa dedução lógica afirmativa: ele deve estar cansado." },
        { q: "Qual frase significa \"Não é necessário usar gravata\"?", options: ["You mustn't wear a tie.", "You can't wear a tie.", "You don't have to wear a tie.", "You shouldn't wear a tie."], a: 2, why: "Don't have to = ausência de obrigação." }
      ]
    },
    {
      id: "en-b1-3",
      title: "Hipóteses e consequências",
      desc: "Falar de situações reais e imaginárias com as condicionais zero, 1 e 2.",
      vocab: [
        { w: "unless", t: "a menos que", ex: "I won't go unless you come.", ext: "Não vou a menos que você venha." },
        { w: "as long as", t: "desde que, contanto que", ex: "You can stay as long as you are quiet.", ext: "Você pode ficar, desde que fique quieto." },
        { w: "in case", t: "caso, para o caso de", ex: "Take an umbrella in case it rains.", ext: "Leve um guarda-chuva caso chova." },
        { w: "win", t: "ganhar, vencer", ex: "If I won the lottery, I would travel.", ext: "Se eu ganhasse na loteria, viajaria." },
        { w: "afford", t: "ter condições de pagar", ex: "I can't afford a new car.", ext: "Não tenho condições de comprar um carro novo." },
        { w: "save", t: "economizar, salvar", ex: "If you save money, you'll be able to travel.", ext: "Se você economizar, vai poder viajar." },
        { w: "borrow", t: "pegar emprestado", ex: "Can I borrow your pen?", ext: "Posso pegar sua caneta emprestada?" },
        { w: "lend", t: "emprestar", ex: "I would lend you the money if I had it.", ext: "Eu te emprestaria o dinheiro se tivesse." },
        { w: "miss", t: "perder (transporte); sentir falta", ex: "If we don't hurry, we'll miss the train.", ext: "Se não nos apressarmos, vamos perder o trem." },
        { w: "wish", t: "desejar; desejo", ex: "I wish I had more time.", ext: "Quem me dera ter mais tempo." },
        { w: "advice", t: "conselho(s)", ex: "Can you give me some advice?", ext: "Você pode me dar um conselho?" },
        { w: "choice", t: "escolha", ex: "You have no choice.", ext: "Você não tem escolha." },
        { w: "opportunity", t: "oportunidade", ex: "It's a great opportunity.", ext: "É uma ótima oportunidade." },
        { w: "regret", t: "arrepender-se; arrependimento", ex: "You won't regret it.", ext: "Você não vai se arrepender." }
      ],
      grammar: [
        { title: "Zero e first conditional",
          explain: "A zero conditional fala de verdades gerais: If + present simple, present simple (If you heat ice, it melts). A first conditional fala de situações reais ou prováveis no futuro: If + present simple, will + verbo. O erro mais comum de brasileiros é usar will depois de if por causa do nosso futuro do subjuntivo (\"se chover\"): diga \"If it rains\", nunca \"If it will rain\". A mesma regra vale para when, as soon as, unless e before. Unless equivale a if not.",
          examples: [
            { s: "If it rains, we will stay at home.", t: "Se chover, ficaremos em casa." },
            { s: "If you study, you will pass.", t: "Se você estudar, vai passar." },
            { s: "I'll call you when I arrive.", t: "Eu te ligo quando chegar." },
            { s: "Unless you hurry, you'll be late.", t: "A menos que você se apresse, vai se atrasar." }
          ]
        },
        { title: "Second conditional",
          explain: "A second conditional fala de situações imaginárias ou improváveis no presente e no futuro: If + past simple, would + verbo. O passado aqui não indica tempo passado, e sim irrealidade, equivalendo ao nosso \"se eu tivesse... eu faria\". Com o verbo to be, usa-se were para todas as pessoas no registro formal: If I were you (se eu fosse você). Não coloque would na oração com if: \"If I would have money\" está errado.",
          examples: [
            { s: "If I had more time, I would learn French.", t: "Se eu tivesse mais tempo, aprenderia francês." },
            { s: "If I were you, I would accept the offer.", t: "Se eu fosse você, aceitaria a oferta." },
            { s: "What would you do if you won the lottery?", t: "O que você faria se ganhasse na loteria?" },
            { s: "She would travel more if she could afford it.", t: "Ela viajaria mais se tivesse condições." }
          ]
        }
      ],
      phrases: [
        { s: "If I were you, I'd talk to her.", t: "Se eu fosse você, falaria com ela." },
        { s: "What would you do in my place?", t: "O que você faria no meu lugar?" },
        { s: "It depends on the price.", t: "Depende do preço." },
        { s: "I'll let you know as soon as I can.", t: "Eu te aviso assim que puder." },
        { s: "Just in case.", t: "Só por precaução." },
        { s: "I wish I could help.", t: "Quem me dera poder ajudar." }
      ],
      quiz: [
        { q: "Complete: If it ___ tomorrow, we'll cancel the trip.", options: ["will rain", "rains", "rained", "would rain"], a: 1, why: "Na first conditional, a oração com if fica no present simple." },
        { q: "Complete: If I ___ rich, I would buy a house by the sea.", options: ["am", "would be", "will be", "were"], a: 3, why: "Second conditional: if + passado (were para todas as pessoas)." },
        { q: "Complete: If I had a car, I ___ you to the airport.", options: ["would drive", "will drive", "drove", "drive"], a: 0, why: "Second conditional: would + verbo na oração principal." },
        { q: "\"Unless you study\" significa:", options: ["Se você estudar", "Quando você estudar", "A menos que você estude", "Desde que você estude"], a: 2, why: "Unless = a menos que (if not)." },
        { q: "Complete: Can you ___ me your pen?", options: ["borrow", "lend", "loan to", "owe"], a: 1, why: "Lend = emprestar (dar); borrow = pegar emprestado." },
        { q: "Complete: I'll phone you when I ___ home.", options: ["will get", "would get", "get", "got"], a: 2, why: "Depois de when com sentido futuro usa-se o present simple." }
      ]
    },
    {
      id: "en-b1-4",
      title: "Phrasal verbs do dia a dia",
      desc: "Entender e usar os phrasal verbs mais comuns e os padrões de gerúndio e infinitivo.",
      vocab: [
        { w: "give up", t: "desistir; largar (um hábito)", ex: "Don't give up now.", ext: "Não desista agora." },
        { w: "find out", t: "descobrir", ex: "I found out the truth.", ext: "Eu descobri a verdade." },
        { w: "turn on", t: "ligar (aparelho)", ex: "Can you turn on the light?", ext: "Você pode ligar a luz?" },
        { w: "turn off", t: "desligar (aparelho)", ex: "Turn off your phone, please.", ext: "Desligue o celular, por favor." },
        { w: "pick up", t: "buscar; pegar", ex: "I'll pick you up at seven.", ext: "Eu te busco às sete." },
        { w: "run out of", t: "ficar sem", ex: "We ran out of gas.", ext: "Ficamos sem gasolina." },
        { w: "look after", t: "cuidar de", ex: "She looks after her grandfather.", ext: "Ela cuida do avô." },
        { w: "get along with", t: "dar-se bem com", ex: "I get along with my neighbors.", ext: "Eu me dou bem com meus vizinhos." },
        { w: "put off", t: "adiar", ex: "They put off the meeting.", ext: "Eles adiaram a reunião." },
        { w: "carry on", t: "continuar", ex: "Carry on with your work.", ext: "Continue com o seu trabalho." },
        { w: "show up", t: "aparecer, comparecer", ex: "He didn't show up.", ext: "Ele não apareceu." },
        { w: "break down", t: "quebrar (máquina, carro)", ex: "The car broke down on the road.", ext: "O carro quebrou na estrada." },
        { w: "grow up", t: "crescer (pessoa)", ex: "I grew up in a small town.", ext: "Eu cresci em uma cidade pequena." },
        { w: "set up", t: "montar, abrir (negócio); configurar", ex: "She set up her own company.", ext: "Ela abriu a própria empresa." }
      ],
      grammar: [
        { title: "Phrasal verbs separáveis e inseparáveis",
          explain: "Phrasal verbs são verbos + partícula (up, off, out...) cujo sentido muitas vezes não é literal. Nos separáveis, o objeto pode vir no meio ou depois: turn off the TV / turn the TV off. Se o objeto for um pronome, ele vai obrigatoriamente no meio: turn it off, nunca \"turn off it\". Nos inseparáveis, o objeto sempre vem depois: look after the kids / look after them. Os de três partes (run out of, get along with) são sempre inseparáveis.",
          examples: [
            { s: "Please turn it off.", t: "Por favor, desligue isso." },
            { s: "I'll pick the children up at school.", t: "Vou buscar as crianças na escola." },
            { s: "She looks after them every day.", t: "Ela cuida deles todos os dias." },
            { s: "We've run out of milk.", t: "Ficamos sem leite." }
          ]
        },
        { title: "Gerúndio ou infinitivo depois de verbos",
          explain: "Alguns verbos são seguidos de -ing: enjoy, finish, avoid, mind, keep, suggest, give up. Outros pedem to + verbo: want, decide, hope, plan, need, promise, agree. Depois de preposição, o verbo vai sempre para -ing: \"I'm interested in learning\", \"before leaving\". Em português usamos infinitivo depois de preposição, e daí vêm erros como \"before to leave\". Verbos como like, love e start aceitam as duas formas.",
          examples: [
            { s: "I enjoy cooking.", t: "Eu gosto de cozinhar." },
            { s: "We decided to stay.", t: "Decidimos ficar." },
            { s: "He gave up smoking.", t: "Ele parou de fumar." },
            { s: "Thank you for helping me.", t: "Obrigado por me ajudar." }
          ]
        }
      ],
      phrases: [
        { s: "Hold on a second.", t: "Espere um segundo." },
        { s: "I'm looking forward to seeing you.", t: "Estou ansioso para te ver." },
        { s: "Come on, hurry up!", t: "Vamos, depressa!" },
        { s: "Can you turn the music down?", t: "Você pode abaixar a música?" },
        { s: "I can't figure it out.", t: "Não consigo entender isso." },
        { s: "Let's hang out this weekend.", t: "Vamos sair juntos neste fim de semana." }
      ],
      quiz: [
        { q: "Qual frase está correta?", options: ["Turn off it.", "Turn it off.", "Turn it of.", "Turn off the it."], a: 1, why: "Com pronome, o objeto vai entre o verbo e a partícula." },
        { q: "O que significa \"put off\"?", options: ["colocar fora", "desligar", "adiar", "vestir"], a: 2, why: "Put off = adiar. Vestir é put on." },
        { q: "Complete: I enjoy ___ to music.", options: ["listening", "to listen", "listen", "listened"], a: 0, why: "Enjoy é seguido de verbo com -ing." },
        { q: "Complete: We decided ___ a taxi.", options: ["taking", "take", "took", "to take"], a: 3, why: "Decide é seguido de to + verbo." },
        { q: "Complete: She is interested in ___ abroad.", options: ["to study", "study", "studying", "studies"], a: 2, why: "Depois de preposição (in), o verbo vai para -ing." },
        { q: "Complete: We've run ___ coffee.", options: ["off of", "out of", "away with", "over"], a: 1, why: "Run out of = ficar sem." }
      ]
    },
    {
      id: "en-b1-5",
      title: "Opiniões e descrições",
      desc: "Dar opinião, concordar, discordar e descrever pessoas e coisas com orações relativas.",
      vocab: [
        { w: "opinion", t: "opinião", ex: "In my opinion, it's a good idea.", ext: "Na minha opinião, é uma boa ideia." },
        { w: "agree", t: "concordar", ex: "I agree with you.", ext: "Eu concordo com você." },
        { w: "disagree", t: "discordar", ex: "I'm sorry, but I disagree.", ext: "Desculpe, mas eu discordo." },
        { w: "believe", t: "acreditar", ex: "I believe she is right.", ext: "Acredito que ela esteja certa." },
        { w: "point of view", t: "ponto de vista", ex: "I understand your point of view.", ext: "Entendo seu ponto de vista." },
        { w: "reason", t: "razão, motivo", ex: "What is the reason for the delay?", ext: "Qual é o motivo do atraso?" },
        { w: "advantage", t: "vantagem", ex: "Living downtown has many advantages.", ext: "Morar no centro tem muitas vantagens." },
        { w: "disadvantage", t: "desvantagem", ex: "The main disadvantage is the noise.", ext: "A principal desvantagem é o barulho." },
        { w: "however", t: "no entanto, porém", ex: "It's expensive. However, it's worth it.", ext: "É caro. No entanto, vale a pena." },
        { w: "although", t: "embora", ex: "Although it was late, we kept talking.", ext: "Embora fosse tarde, continuamos conversando." },
        { w: "actually", t: "na verdade", ex: "Actually, I prefer tea.", ext: "Na verdade, prefiro chá." },
        { w: "fair", t: "justo(a)", ex: "That's not fair!", ext: "Isso não é justo!" },
        { w: "reliable", t: "confiável", ex: "He is a reliable person.", ext: "Ele é uma pessoa confiável." },
        { w: "argue", t: "discutir; argumentar", ex: "They argue about money all the time.", ext: "Eles discutem por dinheiro o tempo todo." }
      ],
      grammar: [
        { title: "Orações relativas (who, which, that, where, whose)",
          explain: "As orações relativas dão informações sobre um substantivo. Use who ou that para pessoas, which ou that para coisas, where para lugares e whose para posse (cujo). Quando o pronome relativo é o objeto da oração, ele pode ser omitido: The book (that) I bought. Não repita o pronome: \"The man who he lives here\" está errado. Cuidado com actually, que é falso cognato: significa \"na verdade\", não \"atualmente\" (currently).",
          examples: [
            { s: "The woman who lives next door is a lawyer.", t: "A mulher que mora ao lado é advogada." },
            { s: "This is the phone that I bought yesterday.", t: "Este é o celular que comprei ontem." },
            { s: "That's the town where I grew up.", t: "Aquela é a cidade onde eu cresci." },
            { s: "He's the writer whose book won the prize.", t: "Ele é o escritor cujo livro ganhou o prêmio." }
          ]
        },
        { title: "Concordar e discordar: so do I / neither do I",
          explain: "Para concordar com uma frase afirmativa usamos So + auxiliar + sujeito: \"I like jazz.\" \"So do I.\" (Eu também). Para concordar com uma negativa usamos Neither + auxiliar + sujeito: \"I don't smoke.\" \"Neither do I.\" (Eu também não). O auxiliar acompanha o tempo e o verbo da frase original (am, do, did, have, can, will). Note também a regência: agree with someone, sem to be — \"I am agree\" é um erro clássico de brasileiros.",
          examples: [
            { s: "\"I love this city.\" \"So do I.\"", t: "\"Eu amo esta cidade.\" \"Eu também.\"" },
            { s: "\"I can't swim.\" \"Neither can I.\"", t: "\"Eu não sei nadar.\" \"Eu também não.\"" },
            { s: "\"I've finished.\" \"So have I.\"", t: "\"Eu terminei.\" \"Eu também.\"" },
            { s: "I agree with you.", t: "Eu concordo com você." }
          ]
        }
      ],
      phrases: [
        { s: "As far as I'm concerned, it's a mistake.", t: "No que me diz respeito, é um erro." },
        { s: "I see what you mean, but...", t: "Entendo o que você quer dizer, mas..." },
        { s: "I couldn't agree more.", t: "Concordo plenamente." },
        { s: "That's a good point.", t: "Esse é um bom argumento." },
        { s: "I'm not sure about that.", t: "Não tenho certeza disso." },
        { s: "It depends on your point of view.", t: "Depende do seu ponto de vista." }
      ],
      quiz: [
        { q: "Complete: The man ___ lives here is a doctor.", options: ["which", "who", "where", "whose"], a: 1, why: "Para pessoas usamos who (ou that)." },
        { q: "Qual frase está correta?", options: ["I am agree with you.", "I agree to you.", "I am agreed with you.", "I agree with you."], a: 3, why: "Agree é verbo e não usa to be: I agree with you." },
        { q: "Responda concordando: \"I don't like horror films.\"", options: ["Neither do I.", "So do I.", "So am I.", "Neither I do."], a: 0, why: "Para concordar com uma negativa: Neither + auxiliar + sujeito." },
        { q: "O que significa \"actually\"?", options: ["atualmente", "ativamente", "na verdade", "em breve"], a: 2, why: "Actually é falso cognato: significa \"na verdade\"." },
        { q: "Complete: That's the girl ___ father is a pilot.", options: ["who", "whose", "which", "that"], a: 1, why: "Whose indica posse (cujo pai)." },
        { q: "Complete: That's the restaurant ___ we met.", options: ["which", "who", "whose", "where"], a: 3, why: "Para lugares usamos where." }
      ]
    },
    {
      id: "en-b1-6",
      title: "Fatos e processos",
      desc: "Descrever como as coisas são feitas com a voz passiva e narrar acontecimentos com o past continuous.",
      vocab: [
        { w: "build", t: "construir", ex: "The bridge was built in 1930.", ext: "A ponte foi construída em 1930." },
        { w: "invent", t: "inventar", ex: "The telephone was invented by Bell.", ext: "O telefone foi inventado por Bell." },
        { w: "discover", t: "descobrir (algo novo)", ex: "Penicillin was discovered by accident.", ext: "A penicilina foi descoberta por acaso." },
        { w: "produce", t: "produzir", ex: "Coffee is produced in Brazil.", ext: "Café é produzido no Brasil." },
        { w: "deliver", t: "entregar", ex: "The package will be delivered tomorrow.", ext: "O pacote será entregue amanhã." },
        { w: "steal", t: "roubar", ex: "My bike was stolen last night.", ext: "Minha bicicleta foi roubada ontem à noite." },
        { w: "repair", t: "consertar", ex: "The car is being repaired.", ext: "O carro está sendo consertado." },
        { w: "environment", t: "meio ambiente", ex: "We must protect the environment.", ext: "Precisamos proteger o meio ambiente." },
        { w: "pollution", t: "poluição", ex: "Pollution is a serious problem.", ext: "A poluição é um problema sério." },
        { w: "recycle", t: "reciclar", ex: "Glass can be recycled.", ext: "O vidro pode ser reciclado." },
        { w: "factory", t: "fábrica", ex: "The factory was closed in 2020.", ext: "A fábrica foi fechada em 2020." },
        { w: "accident", t: "acidente", ex: "Two people were injured in the accident.", ext: "Duas pessoas ficaram feridas no acidente." },
        { w: "suddenly", t: "de repente", ex: "Suddenly, the lights went out.", ext: "De repente, as luzes se apagaram." },
        { w: "while", t: "enquanto", ex: "While I was cooking, the phone rang.", ext: "Enquanto eu cozinhava, o telefone tocou." }
      ],
      grammar: [
        { title: "Voz passiva (presente e passado)",
          explain: "Usamos a voz passiva quando o foco está na ação ou em quem a sofre, e não em quem a pratica. Forma-se com to be no tempo desejado + particípio passado: is made, was built, will be delivered. O agente, quando mencionado, vem com by: It was written by Shakespeare. A passiva é muito comum em notícias, textos formais e descrições de processos. Atenção: o tempo verbal fica no to be, e o verbo principal vai sempre no particípio.",
          examples: [
            { s: "English is spoken all over the world.", t: "O inglês é falado no mundo todo." },
            { s: "This house was built in 1900.", t: "Esta casa foi construída em 1900." },
            { s: "The results will be announced tomorrow.", t: "Os resultados serão anunciados amanhã." },
            { s: "The song was written by a Brazilian composer.", t: "A música foi escrita por um compositor brasileiro." }
          ]
        },
        { title: "Past continuous e used to",
          explain: "O past continuous (was/were + verbo-ing) descreve uma ação em andamento no passado, geralmente interrompida por outra no past simple: I was sleeping when you called. Use while com a ação longa e when com a ação curta. Já used to + verbo fala de hábitos ou estados passados que não existem mais, como o nosso pretérito imperfeito (eu costumava, eu morava). Na negativa e na pergunta a forma é use to: didn't use to, Did you use to...?.",
          examples: [
            { s: "I was watching TV when she arrived.", t: "Eu estava assistindo TV quando ela chegou." },
            { s: "While we were talking, it started to rain.", t: "Enquanto conversávamos, começou a chover." },
            { s: "I used to play soccer every day.", t: "Eu jogava futebol todos os dias." },
            { s: "She didn't use to like coffee.", t: "Ela não gostava de café." }
          ]
        }
      ],
      phrases: [
        { s: "It's made of wood.", t: "É feito de madeira." },
        { s: "I was told to wait here.", t: "Disseram-me para esperar aqui." },
        { s: "What were you doing at that time?", t: "O que você estava fazendo naquela hora?" },
        { s: "It used to be cheaper.", t: "Costumava ser mais barato." },
        { s: "Smoking is not allowed here.", t: "Não é permitido fumar aqui." },
        { s: "You'll never guess what happened.", t: "Você nunca vai adivinhar o que aconteceu." }
      ],
      quiz: [
        { q: "Complete: Coffee ___ in Brazil.", options: ["grows by", "is grown", "is grow", "grown"], a: 1, why: "Passiva no presente: is + particípio (grown)." },
        { q: "Complete: The telephone ___ invented by Bell.", options: ["is", "has", "was", "did"], a: 2, why: "Fato passado: was + particípio." },
        { q: "Complete: I ___ dinner when the phone rang.", options: ["was cooking", "cooked", "am cooking", "have cooked"], a: 0, why: "Ação em andamento interrompida no passado: past continuous." },
        { q: "Complete: I ___ live in Recife, but now I live in Curitiba.", options: ["was used", "use to", "am used to", "used to"], a: 3, why: "Used to + verbo indica um estado passado que não existe mais." },
        { q: "Complete: The book was written ___ a young author.", options: ["for", "by", "from", "of"], a: 1, why: "O agente da passiva é introduzido por by." },
        { q: "Complete: The package will ___ tomorrow.", options: ["deliver", "be deliver", "be delivered", "delivered"], a: 2, why: "Passiva no futuro: will be + particípio." }
      ]
    }
  ]
};
