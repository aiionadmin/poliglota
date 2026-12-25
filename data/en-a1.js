window.COURSE_DATA = window.COURSE_DATA || {};
window.COURSE_DATA.en = window.COURSE_DATA.en || {};
window.COURSE_DATA.en.A1 = {
  title: "Iniciante",
  goal: "Ao terminar, você consegue se apresentar, falar da família, da rotina e da comida, e entender frases simples do dia a dia.",
  units: [
    {
      id: "en-a1-1",
      title: "Saudações e apresentações",
      desc: "Cumprimentar, dizer seu nome, de onde você é e usar o verbo to be.",
      vocab: [
        { w: "hello", t: "olá", ex: "Hello, my name is Ana.", ext: "Olá, meu nome é Ana." },
        { w: "goodbye", t: "tchau, adeus", ex: "Goodbye, see you tomorrow!", ext: "Tchau, até amanhã!" },
        { w: "good morning", t: "bom dia", ex: "Good morning, Mr. Smith.", ext: "Bom dia, Sr. Smith." },
        { w: "good night", t: "boa noite (despedida)", ex: "Good night, sleep well.", ext: "Boa noite, durma bem." },
        { w: "name", t: "nome", ex: "What is your name?", ext: "Qual é o seu nome?" },
        { w: "please", t: "por favor", ex: "Repeat, please.", ext: "Repita, por favor." },
        { w: "thank you", t: "obrigado(a)", ex: "Thank you for your help.", ext: "Obrigado pela sua ajuda." },
        { w: "sorry", t: "desculpe", ex: "Sorry, I am late.", ext: "Desculpe, estou atrasado." },
        { w: "friend", t: "amigo(a)", ex: "This is my friend Paulo.", ext: "Este é meu amigo Paulo." },
        { w: "teacher", t: "professor(a)", ex: "She is my English teacher.", ext: "Ela é minha professora de inglês." },
        { w: "student", t: "aluno(a), estudante", ex: "I am a student.", ext: "Eu sou estudante." },
        { w: "country", t: "país", ex: "Brazil is a big country.", ext: "O Brasil é um país grande." },
        { w: "city", t: "cidade", ex: "My city is beautiful.", ext: "Minha cidade é bonita." },
        { w: "happy", t: "feliz", ex: "I am happy today.", ext: "Estou feliz hoje." }
      ],
      grammar: [
        { title: "Verbo to be no presente (afirmativo)",
          explain: "O verbo to be significa tanto \"ser\" quanto \"estar\". Ele tem três formas no presente: I am, he/she/it is e you/we/they are. Na fala é comum contrair: I'm, you're, he's, she's, it's, we're, they're. Em inglês o sujeito é obrigatório: não se diz \"Am happy\", e sim \"I am happy\". Outro erro típico de brasileiros é dizer \"I have 20 years\"; a idade usa to be: \"I am 20 years old\".",
          examples: [
            { s: "I am a teacher.", t: "Eu sou professor." },
            { s: "She is from Brazil.", t: "Ela é do Brasil." },
            { s: "We are friends.", t: "Nós somos amigos." },
            { s: "I am 25 years old.", t: "Eu tenho 25 anos." }
          ]
        },
        { title: "To be: negativa e perguntas",
          explain: "Para negar, coloque not depois do verbo: I am not, he is not (isn't), they are not (aren't). Para perguntar, inverta a ordem: o verbo vem antes do sujeito (Are you...? Is she...?). Não se usa do/does com o verbo to be. Nas respostas curtas, repete-se o verbo: Yes, I am. / No, she isn't. Atenção: na resposta curta afirmativa não se contrai (Yes, I am, nunca \"Yes, I'm\").",
          examples: [
            { s: "I am not tired.", t: "Eu não estou cansado." },
            { s: "Are you a student?", t: "Você é estudante?" },
            { s: "Is he your friend? Yes, he is.", t: "Ele é seu amigo? Sim, é." },
            { s: "They aren't from here.", t: "Eles não são daqui." }
          ]
        }
      ],
      phrases: [
        { s: "Nice to meet you.", t: "Prazer em conhecer você." },
        { s: "How are you?", t: "Como vai você?" },
        { s: "I'm fine, thanks. And you?", t: "Estou bem, obrigado. E você?" },
        { s: "Where are you from?", t: "De onde você é?" },
        { s: "I'm from Brazil.", t: "Eu sou do Brasil." },
        { s: "See you later!", t: "Até mais tarde!" }
      ],
      quiz: [
        { q: "Complete: She ___ a doctor.", options: ["am", "is", "are", "be"], a: 1, why: "Com he/she/it usamos is." },
        { q: "Complete: We ___ from Brazil.", options: ["are", "is", "am", "be"], a: 0, why: "Com we/you/they usamos are." },
        { q: "Como se diz \"Eu tenho 30 anos\" em inglês?", options: ["I have 30 years.", "I am 30 years.", "I have 30 years old.", "I am 30 years old."], a: 3, why: "A idade usa o verbo to be: I am ... years old." },
        { q: "Qual é a pergunta correta?", options: ["You are a student?", "Do you are a student?", "Are you a student?", "Is you a student?"], a: 2, why: "Com to be, a pergunta é feita invertendo verbo e sujeito: Are you...?" },
        { q: "O que significa \"Nice to meet you\"?", options: ["Até logo.", "Prazer em conhecer você.", "Como vai você?", "De onde você é?"], a: 1, why: "É a expressão usada ao conhecer alguém pela primeira vez." },
        { q: "Complete: He ___ my teacher. (negativa)", options: ["aren't", "not is", "don't", "isn't"], a: 3, why: "A negativa de is é is not ou isn't." }
      ]
    },
    {
      id: "en-a1-2",
      title: "Números, dias e horas",
      desc: "Contar, dizer a hora, os dias da semana e usar artigos e plurais.",
      vocab: [
        { w: "one", t: "um", ex: "I have one brother.", ext: "Eu tenho um irmão." },
        { w: "ten", t: "dez", ex: "The class has ten students.", ext: "A turma tem dez alunos." },
        { w: "twenty", t: "vinte", ex: "She is twenty years old.", ext: "Ela tem vinte anos." },
        { w: "hundred", t: "cem, cento", ex: "The book has one hundred pages.", ext: "O livro tem cem páginas." },
        { w: "day", t: "dia", ex: "Today is a beautiful day.", ext: "Hoje é um dia bonito." },
        { w: "week", t: "semana", ex: "A week has seven days.", ext: "Uma semana tem sete dias." },
        { w: "month", t: "mês", ex: "December is my favorite month.", ext: "Dezembro é meu mês favorito." },
        { w: "year", t: "ano", ex: "This year is very good.", ext: "Este ano está muito bom." },
        { w: "Monday", t: "segunda-feira", ex: "I work on Monday.", ext: "Eu trabalho na segunda-feira." },
        { w: "Saturday", t: "sábado", ex: "The party is on Saturday.", ext: "A festa é no sábado." },
        { w: "today", t: "hoje", ex: "Today is my birthday.", ext: "Hoje é meu aniversário." },
        { w: "tomorrow", t: "amanhã", ex: "The test is tomorrow.", ext: "A prova é amanhã." },
        { w: "time", t: "hora, tempo", ex: "What time is it?", ext: "Que horas são?" },
        { w: "o'clock", t: "hora(s) em ponto", ex: "It is seven o'clock.", ext: "São sete horas." }
      ],
      grammar: [
        { title: "Artigos a / an / the",
          explain: "A e an significam \"um/uma\" e são usados com substantivos contáveis no singular. Use a antes de som de consoante (a book, a university) e an antes de som de vogal (an apple, an hour). The significa \"o, a, os, as\" e serve para algo específico ou já mencionado. Em inglês, profissões levam artigo: \"I am a teacher\", não \"I am teacher\". O que conta é o som, não a letra.",
          examples: [
            { s: "I have a book and an apple.", t: "Eu tenho um livro e uma maçã." },
            { s: "She is an engineer.", t: "Ela é engenheira." },
            { s: "The book is on the table.", t: "O livro está na mesa." }
          ]
        },
        { title: "Plural dos substantivos",
          explain: "A regra geral é acrescentar -s: book → books. Palavras terminadas em s, sh, ch, x levam -es (bus → buses, watch → watches). Consoante + y vira -ies (city → cities). Alguns plurais são irregulares: man → men, woman → women, child → children, person → people. Diferente do português, os adjetivos não vão para o plural: \"two big houses\", nunca \"two bigs houses\".",
          examples: [
            { s: "I have two brothers.", t: "Eu tenho dois irmãos." },
            { s: "There are three buses.", t: "Há três ônibus." },
            { s: "The children are happy.", t: "As crianças estão felizes." },
            { s: "They are good students.", t: "Eles são bons alunos." }
          ]
        }
      ],
      phrases: [
        { s: "What time is it?", t: "Que horas são?" },
        { s: "It's half past eight.", t: "São oito e meia." },
        { s: "What day is it today?", t: "Que dia é hoje?" },
        { s: "How old are you?", t: "Quantos anos você tem?" },
        { s: "My phone number is 555-0199.", t: "Meu número de telefone é 555-0199." },
        { s: "See you on Friday.", t: "Vejo você na sexta-feira." }
      ],
      quiz: [
        { q: "Complete: She is ___ engineer.", options: ["a", "the a", "an", "(nada)"], a: 2, why: "Engineer começa com som de vogal, então usamos an." },
        { q: "Qual é o plural de \"child\"?", options: ["children", "childs", "childes", "childrens"], a: 0, why: "Child tem plural irregular: children." },
        { q: "Qual frase está correta?", options: ["Two bigs houses.", "Two big houses.", "Two bigs house.", "Two house bigs."], a: 1, why: "Em inglês o adjetivo não vai para o plural e vem antes do substantivo." },
        { q: "Como se diz \"São três horas\"?", options: ["They are three hours.", "Are three o'clock.", "It has three hours.", "It is three o'clock."], a: 3, why: "Para dizer as horas usamos It is + hora (+ o'clock)." },
        { q: "Complete: I work ___ Monday.", options: ["in", "at", "on", "to"], a: 2, why: "Com dias da semana usamos a preposição on." },
        { q: "Qual é o plural de \"city\"?", options: ["citys", "cities", "cityes", "citis"], a: 1, why: "Consoante + y: troca-se o y por -ies." }
      ]
    },
    {
      id: "en-a1-3",
      title: "Família e pessoas",
      desc: "Falar sobre parentes, descrever pessoas e indicar posse.",
      vocab: [
        { w: "family", t: "família", ex: "My family is big.", ext: "Minha família é grande." },
        { w: "mother", t: "mãe", ex: "My mother is a nurse.", ext: "Minha mãe é enfermeira." },
        { w: "father", t: "pai", ex: "His father works in a bank.", ext: "O pai dele trabalha em um banco." },
        { w: "brother", t: "irmão", ex: "My brother is tall.", ext: "Meu irmão é alto." },
        { w: "sister", t: "irmã", ex: "Her sister lives in London.", ext: "A irmã dela mora em Londres." },
        { w: "son", t: "filho", ex: "Their son is five years old.", ext: "O filho deles tem cinco anos." },
        { w: "daughter", t: "filha", ex: "Our daughter loves music.", ext: "Nossa filha ama música." },
        { w: "husband", t: "marido", ex: "Her husband is a cook.", ext: "O marido dela é cozinheiro." },
        { w: "wife", t: "esposa", ex: "My wife is from Recife.", ext: "Minha esposa é de Recife." },
        { w: "parents", t: "pais (pai e mãe)", ex: "My parents live in Bahia.", ext: "Meus pais moram na Bahia." },
        { w: "grandmother", t: "avó", ex: "My grandmother is ninety.", ext: "Minha avó tem noventa anos." },
        { w: "child", t: "criança, filho(a)", ex: "The child is at school.", ext: "A criança está na escola." },
        { w: "tall", t: "alto(a)", ex: "My father is very tall.", ext: "Meu pai é muito alto." },
        { w: "young", t: "jovem", ex: "Her parents are young.", ext: "Os pais dela são jovens." }
      ],
      grammar: [
        { title: "Adjetivos possessivos e 's",
          explain: "Os possessivos são: my (meu), your (seu), his (dele), her (dela), its (dele/dela, para coisas e animais), our (nosso) e their (deles). Eles não mudam no plural: my book, my books. His e her concordam com o dono, não com a coisa possuída: \"her brother\" é \"o irmão dela\". Para indicar posse com nomes, use 's: Ana's car (o carro da Ana). Cuidado com o falso cognato: parents são \"pais\"; \"parentes\" é relatives.",
          examples: [
            { s: "This is my sister.", t: "Esta é minha irmã." },
            { s: "His wife is a doctor.", t: "A esposa dele é médica." },
            { s: "Maria's brother is tall.", t: "O irmão da Maria é alto." },
            { s: "Their house is small.", t: "A casa deles é pequena." }
          ]
        },
        { title: "Have / has (ter)",
          explain: "O verbo have indica posse e relações de família. Use have com I, you, we, they e has com he, she, it. Na negativa usa-se don't have / doesn't have, e na pergunta Do you have...? / Does she have...?. Depois de does e doesn't o verbo volta para a forma have. Lembre-se: have não é usado para idade nem para \"há/existe\".",
          examples: [
            { s: "I have two sisters.", t: "Eu tenho duas irmãs." },
            { s: "She has a big family.", t: "Ela tem uma família grande." },
            { s: "Do you have children?", t: "Você tem filhos?" },
            { s: "He doesn't have a brother.", t: "Ele não tem irmão." }
          ]
        }
      ],
      phrases: [
        { s: "Do you have any brothers or sisters?", t: "Você tem irmãos ou irmãs?" },
        { s: "I'm an only child.", t: "Sou filho único." },
        { s: "This is my family.", t: "Esta é minha família." },
        { s: "Are you married?", t: "Você é casado(a)?" },
        { s: "I live with my parents.", t: "Eu moro com meus pais." },
        { s: "She looks like her mother.", t: "Ela se parece com a mãe." }
      ],
      quiz: [
        { q: "Complete: Maria loves ___ husband.", options: ["his", "she", "your", "her"], a: 3, why: "O possessivo concorda com o dono (Maria = her)." },
        { q: "O que significa \"parents\"?", options: ["parentes", "pais (pai e mãe)", "padrinhos", "avós"], a: 1, why: "Parents é um falso cognato: significa pai e mãe. Parentes é relatives." },
        { q: "Complete: He ___ two daughters.", options: ["has", "have", "haves", "is"], a: 0, why: "Com he/she/it o verbo have vira has." },
        { q: "Como se diz \"o carro do Pedro\"?", options: ["The car of the Pedro", "Pedro car's", "Pedro's car", "Pedros car"], a: 2, why: "A posse com nomes é feita com 's depois do dono." },
        { q: "Complete: She ___ have a sister.", options: ["don't", "doesn't", "isn't", "hasn't not"], a: 1, why: "Com she, a negativa do presente usa doesn't + verbo na forma base." },
        { q: "Complete: We love ___ grandmother.", options: ["our", "we", "us", "ours"], a: 0, why: "O adjetivo possessivo de we é our." }
      ]
    },
    {
      id: "en-a1-4",
      title: "Rotina diária",
      desc: "Descrever o dia a dia com o present simple e advérbios de frequência.",
      vocab: [
        { w: "wake up", t: "acordar", ex: "I wake up at six.", ext: "Eu acordo às seis." },
        { w: "get up", t: "levantar-se", ex: "He gets up early.", ext: "Ele se levanta cedo." },
        { w: "breakfast", t: "café da manhã", ex: "I have breakfast at seven.", ext: "Eu tomo café da manhã às sete." },
        { w: "work", t: "trabalhar; trabalho", ex: "She works in a hospital.", ext: "Ela trabalha em um hospital." },
        { w: "study", t: "estudar", ex: "We study English at night.", ext: "Nós estudamos inglês à noite." },
        { w: "school", t: "escola", ex: "The children go to school by bus.", ext: "As crianças vão para a escola de ônibus." },
        { w: "home", t: "casa, lar", ex: "I get home at six.", ext: "Eu chego em casa às seis." },
        { w: "sleep", t: "dormir", ex: "I sleep eight hours.", ext: "Eu durmo oito horas." },
        { w: "always", t: "sempre", ex: "She always drinks coffee.", ext: "Ela sempre toma café." },
        { w: "usually", t: "geralmente", ex: "I usually walk to work.", ext: "Eu geralmente vou a pé para o trabalho." },
        { w: "never", t: "nunca", ex: "He never watches TV.", ext: "Ele nunca assiste TV." },
        { w: "early", t: "cedo", ex: "They arrive early.", ext: "Eles chegam cedo." },
        { w: "late", t: "tarde, atrasado", ex: "I go to bed late.", ext: "Eu vou dormir tarde." },
        { w: "take a shower", t: "tomar banho", ex: "I take a shower in the morning.", ext: "Eu tomo banho de manhã." }
      ],
      grammar: [
        { title: "Present simple (afirmativo)",
          explain: "O present simple fala de hábitos, rotinas e fatos. Com I, you, we, they o verbo fica na forma base: I work. Com he, she, it acrescenta-se -s: she works; verbos terminados em o, s, sh, ch, x levam -es (he goes, she watches) e consoante + y vira -ies (study → studies). O erro mais comum de brasileiros é esquecer esse -s da terceira pessoa. Advérbios de frequência (always, usually, never) vêm antes do verbo principal, mas depois do to be.",
          examples: [
            { s: "I work from Monday to Friday.", t: "Eu trabalho de segunda a sexta." },
            { s: "She gets up at seven.", t: "Ela se levanta às sete." },
            { s: "He always goes to work by bus.", t: "Ele sempre vai trabalhar de ônibus." },
            { s: "My brother studies at night.", t: "Meu irmão estuda à noite." }
          ]
        },
        { title: "Present simple: do / does em negativas e perguntas",
          explain: "Para negar, use don't (I, you, we, they) ou doesn't (he, she, it) antes do verbo na forma base. Para perguntar, comece com Do ou Does: Do you work? Does she work?. Depois de does/doesn't o verbo perde o -s: \"Does she work?\", nunca \"Does she works?\". As respostas curtas usam o auxiliar: Yes, I do. / No, he doesn't. Em português não existe auxiliar, por isso é comum esquecê-lo.",
          examples: [
            { s: "I don't work on Sundays.", t: "Eu não trabalho aos domingos." },
            { s: "Does he live here?", t: "Ele mora aqui?" },
            { s: "She doesn't drink coffee.", t: "Ela não toma café." },
            { s: "What time do you get up?", t: "A que horas você se levanta?" }
          ]
        }
      ],
      phrases: [
        { s: "What do you do?", t: "O que você faz? (profissão)" },
        { s: "I go to work by bus.", t: "Eu vou para o trabalho de ônibus." },
        { s: "What time do you get up?", t: "A que horas você se levanta?" },
        { s: "I have lunch at noon.", t: "Eu almoço ao meio-dia." },
        { s: "I go to bed at eleven.", t: "Eu vou dormir às onze." },
        { s: "On weekends, I stay home.", t: "Nos fins de semana, eu fico em casa." }
      ],
      quiz: [
        { q: "Complete: She ___ in a bank.", options: ["work", "works", "working", "is work"], a: 1, why: "Com he/she/it o verbo recebe -s no present simple." },
        { q: "Complete: ___ he live in São Paulo?", options: ["Do", "Is", "Does", "Are"], a: 2, why: "Perguntas no present simple com he/she/it usam Does." },
        { q: "Qual frase está correta?", options: ["I always get up early.", "I get always up early.", "Always I get up early.", "I get up always early."], a: 0, why: "O advérbio de frequência vem antes do verbo principal." },
        { q: "Complete: They ___ work on Sundays.", options: ["doesn't", "aren't", "not", "don't"], a: 3, why: "Com they, a negativa usa don't + verbo." },
        { q: "Complete: Does she ___ English?", options: ["studies", "study", "studying", "studys"], a: 1, why: "Depois de does o verbo fica na forma base, sem -s." },
        { q: "O que significa \"wake up\"?", options: ["dormir", "tomar banho", "acordar", "chegar"], a: 2, why: "Wake up significa acordar." }
      ]
    },
    {
      id: "en-a1-5",
      title: "Comida e bebida",
      desc: "Nomear alimentos, pedir em um restaurante e falar de gostos.",
      vocab: [
        { w: "food", t: "comida", ex: "I love Brazilian food.", ext: "Eu amo comida brasileira." },
        { w: "water", t: "água", ex: "Can I have some water?", ext: "Posso tomar um pouco de água?" },
        { w: "bread", t: "pão", ex: "I eat bread in the morning.", ext: "Eu como pão de manhã." },
        { w: "rice", t: "arroz", ex: "We eat rice every day.", ext: "Nós comemos arroz todo dia." },
        { w: "beans", t: "feijão", ex: "Rice and beans is a typical dish.", ext: "Arroz com feijão é um prato típico." },
        { w: "meat", t: "carne", ex: "He doesn't eat meat.", ext: "Ele não come carne." },
        { w: "chicken", t: "frango", ex: "I want chicken, please.", ext: "Eu quero frango, por favor." },
        { w: "fruit", t: "fruta", ex: "Fruit is good for you.", ext: "Fruta faz bem para você." },
        { w: "milk", t: "leite", ex: "The baby drinks milk.", ext: "O bebê toma leite." },
        { w: "coffee", t: "café", ex: "I drink coffee without sugar.", ext: "Eu tomo café sem açúcar." },
        { w: "eat", t: "comer", ex: "What do you eat for lunch?", ext: "O que você come no almoço?" },
        { w: "drink", t: "beber; bebida", ex: "I drink a lot of juice.", ext: "Eu bebo muito suco." },
        { w: "hungry", t: "com fome", ex: "I am very hungry.", ext: "Estou com muita fome." },
        { w: "delicious", t: "delicioso", ex: "This cake is delicious.", ext: "Este bolo está delicioso." }
      ],
      grammar: [
        { title: "Like, love, hate + substantivo ou verbo com -ing",
          explain: "Para falar de gostos usamos like (gostar), love (amar), don't like (não gostar) e hate (odiar). Depois desses verbos pode vir um substantivo (I like pizza) ou um verbo com -ing (I like cooking). Atenção: like não leva preposição — dizer \"I like of pizza\" é um erro muito comum de brasileiros. Na terceira pessoa, lembre-se do -s: She likes coffee.",
          examples: [
            { s: "I like fruit.", t: "Eu gosto de fruta." },
            { s: "She loves cooking.", t: "Ela ama cozinhar." },
            { s: "We don't like fish.", t: "Nós não gostamos de peixe." },
            { s: "Do you like coffee?", t: "Você gosta de café?" }
          ]
        },
        { title: "Would like para pedir com educação",
          explain: "Would like significa \"gostaria de\" e é a forma educada de pedir algo; a contração é I'd like. Depois dele vem um substantivo (I'd like a coffee) ou to + verbo (I'd like to order). É mais educado do que I want, que pode soar ríspido em restaurantes e lojas. Para oferecer algo, pergunte: Would you like...?. Não confunda: I like = eu gosto (em geral); I'd like = eu quero (agora).",
          examples: [
            { s: "I'd like a glass of water, please.", t: "Eu gostaria de um copo de água, por favor." },
            { s: "Would you like some coffee?", t: "Você gostaria de um café?" },
            { s: "We'd like to order now.", t: "Nós gostaríamos de pedir agora." }
          ]
        }
      ],
      phrases: [
        { s: "I'm hungry.", t: "Estou com fome." },
        { s: "Can I see the menu, please?", t: "Posso ver o cardápio, por favor?" },
        { s: "I'd like the chicken with rice.", t: "Eu gostaria do frango com arroz." },
        { s: "The bill, please.", t: "A conta, por favor." },
        { s: "Enjoy your meal!", t: "Bom apetite!" },
        { s: "It's delicious!", t: "Está delicioso!" }
      ],
      quiz: [
        { q: "Qual frase está correta?", options: ["I like of pizza.", "I like pizza.", "I like from pizza.", "I am like pizza."], a: 1, why: "Like não leva preposição em inglês." },
        { q: "Qual é a forma mais educada de pedir?", options: ["I want a coffee.", "Give me a coffee.", "I like a coffee.", "I'd like a coffee, please."], a: 3, why: "I'd like (I would like) é a forma educada de pedir." },
        { q: "Complete: She loves ___.", options: ["cooking", "cooks", "cook", "to cooking"], a: 0, why: "Depois de love usamos o verbo com -ing (ou to + verbo)." },
        { q: "Como se diz \"Estou com fome\"?", options: ["I have hungry.", "I am with hungry.", "I am hungry.", "I have hunger."], a: 2, why: "Em inglês usamos to be + adjetivo: I am hungry." },
        { q: "O que significa \"beans\"?", options: ["pão", "feijão", "carne", "arroz"], a: 1, why: "Beans significa feijão." },
        { q: "Complete: ___ you like some water?", options: ["Do", "Are", "Would", "Does"], a: 2, why: "Para oferecer algo usamos Would you like...?" }
      ]
    },
    {
      id: "en-a1-6",
      title: "Casa, cidade e habilidades",
      desc: "Descrever lugares com there is/are, localizar objetos e falar do que você sabe fazer com can.",
      vocab: [
        { w: "house", t: "casa", ex: "Their house has a garden.", ext: "A casa deles tem um jardim." },
        { w: "room", t: "quarto, cômodo", ex: "There are four rooms in my apartment.", ext: "Há quatro cômodos no meu apartamento." },
        { w: "kitchen", t: "cozinha", ex: "The kitchen is small.", ext: "A cozinha é pequena." },
        { w: "bathroom", t: "banheiro", ex: "Where is the bathroom?", ext: "Onde fica o banheiro?" },
        { w: "bed", t: "cama", ex: "There is a bed in the room.", ext: "Há uma cama no quarto." },
        { w: "table", t: "mesa", ex: "The keys are on the table.", ext: "As chaves estão na mesa." },
        { w: "chair", t: "cadeira", ex: "There are six chairs.", ext: "Há seis cadeiras." },
        { w: "street", t: "rua", ex: "I live on this street.", ext: "Eu moro nesta rua." },
        { w: "store", t: "loja", ex: "There is a store near here.", ext: "Há uma loja perto daqui." },
        { w: "near", t: "perto (de)", ex: "The bank is near the park.", ext: "O banco fica perto do parque." },
        { w: "swim", t: "nadar", ex: "I can swim very well.", ext: "Eu sei nadar muito bem." },
        { w: "drive", t: "dirigir", ex: "Can you drive?", ext: "Você sabe dirigir?" },
        { w: "speak", t: "falar", ex: "She can speak three languages.", ext: "Ela sabe falar três idiomas." },
        { w: "cook", t: "cozinhar; cozinheiro(a)", ex: "He can't cook.", ext: "Ele não sabe cozinhar." }
      ],
      grammar: [
        { title: "There is / There are",
          explain: "There is (singular) e there are (plural) significam \"há, existe(m), tem\". Na negativa: there isn't / there aren't; na pergunta inverte-se: Is there...? Are there...?. O erro clássico de brasileiros é usar have: \"Have a bank here\" está errado; o correto é \"There is a bank here\". Em perguntas e negativas no plural, é comum usar any: Are there any chairs?",
          examples: [
            { s: "There is a bank on this street.", t: "Há um banco nesta rua." },
            { s: "There are two bathrooms.", t: "Há dois banheiros." },
            { s: "Is there a store near here?", t: "Tem uma loja perto daqui?" },
            { s: "There aren't any chairs.", t: "Não há cadeiras." }
          ]
        },
        { title: "Can / can't (habilidade e pedidos)",
          explain: "Can expressa habilidade (saber fazer) e possibilidade, e também serve para pedir coisas. Ele é igual para todas as pessoas: não leva -s (she can, nunca \"she cans\"). O verbo seguinte vem na forma base, sem to: \"I can swim\", não \"I can to swim\". A negativa é can't (cannot) e a pergunta se faz por inversão: Can you...?. Repare que \"saber fazer algo\" em inglês é can, não know.",
          examples: [
            { s: "I can speak English.", t: "Eu sei falar inglês." },
            { s: "She can't drive.", t: "Ela não sabe dirigir." },
            { s: "Can you help me?", t: "Você pode me ajudar?" },
            { s: "Can I open the window?", t: "Posso abrir a janela?" }
          ]
        }
      ],
      phrases: [
        { s: "Is there a bank near here?", t: "Tem um banco perto daqui?" },
        { s: "Where is the bathroom?", t: "Onde fica o banheiro?" },
        { s: "It's next to the kitchen.", t: "Fica ao lado da cozinha." },
        { s: "Can you help me, please?", t: "Você pode me ajudar, por favor?" },
        { s: "I can't understand.", t: "Eu não consigo entender." },
        { s: "Can you speak slowly, please?", t: "Você pode falar devagar, por favor?" }
      ],
      quiz: [
        { q: "Como se diz \"Tem um banco aqui\"?", options: ["Have a bank here.", "It has a bank here.", "There is a bank here.", "There are a bank here."], a: 2, why: "\"Tem/há\" no sentido de existir é there is (singular)." },
        { q: "Complete: There ___ three chairs in the kitchen.", options: ["are", "is", "have", "has"], a: 0, why: "Com substantivo no plural usamos there are." },
        { q: "Qual frase está correta?", options: ["She cans swim.", "She can to swim.", "She can swims.", "She can swim."], a: 3, why: "Can não leva -s e é seguido do verbo na forma base, sem to." },
        { q: "Complete: ___ you drive?", options: ["Do can", "Can", "Are", "Does"], a: 1, why: "A pergunta com can é feita por inversão: Can you...?" },
        { q: "O que significa \"near\"?", options: ["longe", "dentro", "perto", "atrás"], a: 2, why: "Near significa perto (de)." },
        { q: "Complete: ___ there a bathroom here?", options: ["Are", "Has", "Does", "Is"], a: 3, why: "No singular, a pergunta é Is there...?" }
      ]
    }
  ]
};
