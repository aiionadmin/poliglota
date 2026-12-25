window.COURSE_DATA = window.COURSE_DATA || {};
window.COURSE_DATA.es = window.COURSE_DATA.es || {};
window.COURSE_DATA.es.A1 = {
  title: "Iniciante",
  goal: "Ao terminar, você consegue se apresentar, falar da família, da casa, da rotina e da comida, e fazer perguntas simples no presente.",
  units: [
    {
      id: "es-a1-1",
      title: "Saudações e apresentações",
      desc: "Cumprimentar, despedir-se, dizer o nome e escolher entre tú e usted.",
      vocab: [
        { w: "hola", t: "olá, oi", ex: "Hola, ¿qué tal?", ext: "Oi, tudo bem?" },
        { w: "buenos días", t: "bom dia", ex: "Buenos días, señora García.", ext: "Bom dia, senhora García." },
        { w: "buenas tardes", t: "boa tarde", ex: "Buenas tardes a todos.", ext: "Boa tarde a todos." },
        { w: "buenas noches", t: "boa noite", ex: "Buenas noches, hasta mañana.", ext: "Boa noite, até amanhã." },
        { w: "adiós", t: "tchau, adeus", ex: "Adiós, Pedro.", ext: "Tchau, Pedro." },
        { w: "hasta luego", t: "até logo", ex: "Me voy, hasta luego.", ext: "Vou embora, até logo." },
        { w: "por favor", t: "por favor", ex: "Un café, por favor.", ext: "Um café, por favor." },
        { w: "gracias", t: "obrigado, obrigada", ex: "Muchas gracias por tu ayuda.", ext: "Muito obrigado pela sua ajuda." },
        { w: "de nada", t: "de nada", ex: "—Gracias. —De nada.", ext: "— Obrigado. — De nada." },
        { w: "el nombre", t: "o nome", ex: "Mi nombre es Lucas.", ext: "Meu nome é Lucas." },
        { w: "el apellido", t: "o sobrenome (falso amigo: não é apelido)", ex: "Mi apellido es Silva.", ext: "Meu sobrenome é Silva." },
        { w: "perdón", t: "desculpe, perdão", ex: "Perdón, ¿cómo te llamas?", ext: "Desculpe, como você se chama?" },
        { w: "encantado / encantada", t: "prazer (em conhecer)", ex: "Soy Marta, encantada.", ext: "Sou a Marta, prazer." },
        { w: "el señor", t: "o senhor", ex: "El señor López es mi profesor.", ext: "O senhor López é meu professor." }
      ],
      grammar: [
        { title: "Pronomes pessoais e o verbo ser",
          explain: "Os pronomes são yo, tú, él/ella/usted, nosotros/nosotras, vosotros/vosotras (só na Espanha), ellos/ellas/ustedes. O verbo ser no presente: soy, eres, es, somos, sois, son. Usa-se ser para identidade, nacionalidade e profissão. Em espanhol o pronome sujeito quase sempre é omitido: diga 'Soy brasileño', não precisa de 'Yo soy'. Erro típico de brasileiros: dizer 'yo sou' ou 'yo es'; a forma de yo é sempre 'soy'.",
          examples: [
            { s: "Soy brasileña.", t: "Sou brasileira." },
            { s: "¿Eres estudiante?", t: "Você é estudante?" },
            { s: "Ella es Ana y él es Pablo.", t: "Ela é a Ana e ele é o Pablo." },
            { s: "Somos amigos.", t: "Somos amigos." }
          ]
        },
        { title: "Llamarse e a escolha entre tú e usted",
          explain: "Para dizer o nome usa-se o verbo reflexivo llamarse: me llamo, te llamas, se llama. Tú é o tratamento informal (amigos, família, jovens) e usted é o formal (idosos, clientes, desconhecidos); usted conjuga na terceira pessoa. O 'você' brasileiro corresponde na maioria das situações a tú, não a usted. Em espanhol as perguntas e exclamações levam sinal também no começo: ¿...? e ¡...!. Erro típico: dizer 'Me llamo es Ana' ou 'Mi llamo'; o correto é 'Me llamo Ana'.",
          examples: [
            { s: "¿Cómo te llamas?", t: "Como você se chama? (informal)" },
            { s: "¿Cómo se llama usted?", t: "Como o senhor / a senhora se chama? (formal)" },
            { s: "Me llamo Carlos.", t: "Eu me chamo Carlos." },
            { s: "Ella se llama Lucía.", t: "Ela se chama Lucía." }
          ]
        }
      ],
      phrases: [
        { s: "Mucho gusto.", t: "Muito prazer." },
        { s: "¿Cómo estás?", t: "Como você está?" },
        { s: "Muy bien, gracias. ¿Y tú?", t: "Muito bem, obrigado. E você?" },
        { s: "¿De dónde eres?", t: "De onde você é?" },
        { s: "Soy de Brasil.", t: "Sou do Brasil." },
        { s: "Hasta mañana.", t: "Até amanhã." }
      ],
      quiz: [
        { q: "Complete: Ella ___ médica.", options: ["soy", "eres", "es", "son"], a: 2, why: "Terceira pessoa do singular de ser: es." },
        { q: "Qual é a tradução de 'el apellido'?", options: ["o sobrenome", "o apelido", "o nome", "o endereço"], a: 0, why: "Apellido é sobrenome; apelido em espanhol é 'apodo'." },
        { q: "Complete: Yo ___ llamo Marcos.", options: ["se", "te", "mi", "me"], a: 3, why: "Llamarse com yo: me llamo." },
        { q: "Qual pergunta é formal (usted)?", options: ["¿Cómo te llamas?", "¿Cómo se llama usted?", "¿Cómo estás?", "¿De dónde eres?"], a: 1, why: "Usted usa o verbo na terceira pessoa: se llama." },
        { q: "Complete: Nosotros ___ brasileños.", options: ["somos", "son", "sois", "soy"], a: 0, why: "Nosotros + ser = somos." },
        { q: "Como se responde a 'Gracias'?", options: ["Por favor", "Perdón", "De nada", "Adiós"], a: 2, why: "A resposta padrão a 'gracias' é 'de nada'." }
      ]
    },
    {
      id: "es-a1-2",
      title: "Números, idade, países e pronúncia",
      desc: "Contar, dizer a idade e a nacionalidade e pronunciar os sons que não existem em português.",
      vocab: [
        { w: "cero", t: "zero", ex: "Mi número empieza por cero.", ext: "Meu número começa com zero." },
        { w: "uno", t: "um", ex: "Solo tengo uno.", ext: "Só tenho um." },
        { w: "dos", t: "dois, duas", ex: "Tengo dos hermanos.", ext: "Tenho dois irmãos." },
        { w: "tres", t: "três", ex: "Hablo tres idiomas.", ext: "Falo três idiomas." },
        { w: "cinco", t: "cinco", ex: "Son cinco euros.", ext: "São cinco euros." },
        { w: "diez", t: "dez", ex: "Mi hijo tiene diez años.", ext: "Meu filho tem dez anos." },
        { w: "veinte", t: "vinte", ex: "Tengo veinte años.", ext: "Tenho vinte anos." },
        { w: "cien", t: "cem", ex: "El libro tiene cien páginas.", ext: "O livro tem cem páginas." },
        { w: "el año", t: "o ano", ex: "Este año estudio español.", ext: "Este ano estudo espanhol." },
        { w: "el país", t: "o país", ex: "Brasil es un país grande.", ext: "O Brasil é um país grande." },
        { w: "brasileño", t: "brasileiro", ex: "Mi amigo es brasileño.", ext: "Meu amigo é brasileiro." },
        { w: "español", t: "espanhol", ex: "El profesor es español.", ext: "O professor é espanhol." },
        { w: "la edad", t: "a idade", ex: "¿Qué edad tiene tu madre?", ext: "Que idade tem a sua mãe?" },
        { w: "el teléfono", t: "o telefone", ex: "¿Cuál es tu teléfono?", ext: "Qual é o seu telefone?" }
      ],
      grammar: [
        { title: "Tener para idade e posse",
          explain: "O verbo tener (ter) no presente: tengo, tienes, tiene, tenemos, tenéis, tienen. A idade se diz com tener, como em português: 'Tengo treinta años'. A palavra 'años' é obrigatória e leva ñ; sem o til vira outra palavra. Erro típico: usar 'ter' como auxiliar ou dizer 'yo teno'; a forma de yo é irregular: tengo. Os países normalmente não levam artigo: 'Soy de Brasil', não 'del Brasil'.",
          examples: [
            { s: "Tengo veinticinco años.", t: "Tenho vinte e cinco anos." },
            { s: "¿Cuántos años tienes?", t: "Quantos anos você tem?" },
            { s: "Mi hermana tiene dos hijos.", t: "Minha irmã tem dois filhos." }
          ]
        },
        { title: "Pronúncia: os sons que enganam o brasileiro",
          explain: "As vogais espanholas são sempre claras e nunca nasais: 'pan' não soa como 'pão'. O J (e o G antes de e/i) é aspirado, parecido com o R de 'rato': 'gente' soa quase como 'rrente'. O V se pronuncia igual ao B. O Z (e o C antes de e/i) soa como S na América Latina e como o 'th' inglês na Espanha; nunca soa como o Z do português. LL soa aproximadamente como 'i' ou 'dj', CH como 'tch' e o R inicial é sempre vibrante forte. D e T nunca viram 'dji' e 'tchi': 'día' é [dí-a].",
          examples: [
            { s: "La gente joven vive en la ciudad.", t: "As pessoas jovens moram na cidade." },
            { s: "Me llamo Jorge y vivo en Sevilla.", t: "Eu me chamo Jorge e moro em Sevilha." },
            { s: "El niño tiene diez años.", t: "O menino tem dez anos." }
          ]
        }
      ],
      phrases: [
        { s: "¿Cuántos años tienes?", t: "Quantos anos você tem?" },
        { s: "Tengo treinta años.", t: "Tenho trinta anos." },
        { s: "¿Cuál es tu número de teléfono?", t: "Qual é o seu número de telefone?" },
        { s: "Soy brasileño, de São Paulo.", t: "Sou brasileiro, de São Paulo." },
        { s: "¿Puedes repetir, por favor?", t: "Você pode repetir, por favor?" },
        { s: "¿Cómo se escribe?", t: "Como se escreve?" }
      ],
      quiz: [
        { q: "Complete: Yo ___ veinte años.", options: ["soy", "tengo", "tiene", "estoy"], a: 1, why: "A idade usa tener; a forma de yo é tengo." },
        { q: "Como se diz 'dez' em espanhol?", options: ["dos", "cien", "diez", "tres"], a: 2, why: "Dez é diez; dos é dois e cien é cem." },
        { q: "Na pronúncia, a letra J de 'joven' soa como:", options: ["o J de 'janela'", "o som aspirado, parecido com o R de 'rato'", "o som de 'i'", "é muda"], a: 1, why: "O J espanhol é aspirado, nunca como o J português." },
        { q: "Complete: Mi padre ___ cincuenta años.", options: ["tiene", "tienes", "tengo", "es"], a: 0, why: "Terceira pessoa do singular de tener: tiene." },
        { q: "Qual frase está correta?", options: ["Soy del Brasil.", "Yo teno veinte años.", "Tengo veinte anos.", "Soy de Brasil."], a: 3, why: "País sem artigo, e 'años' sempre com ñ; a forma de yo é tengo." },
        { q: "Quanto é 'cien'?", options: ["5", "10", "20", "100"], a: 3, why: "Cien é cem." }
      ]
    },
    {
      id: "es-a1-3",
      title: "Família e descrições",
      desc: "Falar dos parentes, descrever pessoas e dominar artigos, gênero e possessivos.",
      vocab: [
        { w: "el padre", t: "o pai", ex: "Mi padre es ingeniero.", ext: "Meu pai é engenheiro." },
        { w: "la madre", t: "a mãe", ex: "Mi madre se llama Rosa.", ext: "Minha mãe se chama Rosa." },
        { w: "el hermano", t: "o irmão", ex: "Tengo un hermano mayor.", ext: "Tenho um irmão mais velho." },
        { w: "la hermana", t: "a irmã", ex: "Mi hermana vive en Madrid.", ext: "Minha irmã mora em Madri." },
        { w: "el hijo", t: "o filho", ex: "Su hijo tiene tres años.", ext: "O filho dele tem três anos." },
        { w: "el abuelo", t: "o avô", ex: "Mi abuelo es muy simpático.", ext: "Meu avô é muito simpático." },
        { w: "el tío", t: "o tio", ex: "Mi tío vive en Chile.", ext: "Meu tio mora no Chile." },
        { w: "el primo", t: "o primo", ex: "Mi primo es mi mejor amigo.", ext: "Meu primo é meu melhor amigo." },
        { w: "el marido", t: "o marido", ex: "Su marido es argentino.", ext: "O marido dela é argentino." },
        { w: "la mujer", t: "a mulher, a esposa", ex: "Mi mujer es profesora.", ext: "Minha esposa é professora." },
        { w: "alto", t: "alto", ex: "Mi hermano es muy alto.", ext: "Meu irmão é muito alto." },
        { w: "bajo", t: "baixo", ex: "El niño es bajo.", ext: "O menino é baixo." },
        { w: "joven", t: "jovem", ex: "Mi madre es joven.", ext: "Minha mãe é jovem." },
        { w: "simpático", t: "simpático", ex: "Tu padre es simpático.", ext: "Seu pai é simpático." }
      ],
      grammar: [
        { title: "Artigos e gênero: cuidado com os heterogenéricos",
          explain: "Os artigos definidos são el, la, los, las e os indefinidos un, una, unos, unas. Não existe o artigo 'lo' antes de substantivo masculino: é 'el libro', nunca 'lo libro'. Muitas palavras mudam de gênero em relação ao português (heterogenéricos): el puente, el árbol, el color, el viaje, el dolor são masculinas; la leche, la sangre, la nariz, la sal, la costumbre são femininas. Em geral, palavras em -aje são masculinas (el viaje) e em -umbre são femininas (la costumbre). As contrações são só duas: a + el = al e de + el = del.",
          examples: [
            { s: "El viaje es largo.", t: "A viagem é longa." },
            { s: "La leche está fría.", t: "O leite está frio." },
            { s: "Vamos al parque del barrio.", t: "Vamos ao parque do bairro." },
            { s: "Unos amigos de la familia.", t: "Uns amigos da família." }
          ]
        },
        { title: "Possessivos: mi, tu, su, nuestro",
          explain: "Antes do substantivo usam-se mi(s), tu(s), su(s), nuestro/a(s), vuestro/a(s), su(s). Eles nunca levam artigo: 'mi casa', e não 'la mi casa' — erro muito comum de brasileiros, que dizem 'a minha casa'. Mi, tu e su não mudam de gênero, só de número: mi hermano, mi hermana, mis hermanos. Su pode significar dele, dela, deles, delas ou do senhor; o contexto esclarece. 'Tu' sem acento é possessivo; 'tú' com acento é o pronome.",
          examples: [
            { s: "Mi familia es grande.", t: "A minha família é grande." },
            { s: "¿Cómo se llama tu hermana?", t: "Como se chama a sua irmã?" },
            { s: "Nuestros abuelos viven aquí.", t: "Os nossos avós moram aqui." },
            { s: "Sus hijos son altos.", t: "Os filhos dele(a) são altos." }
          ]
        }
      ],
      phrases: [
        { s: "¿Tienes hermanos?", t: "Você tem irmãos?" },
        { s: "Soy hijo único.", t: "Sou filho único." },
        { s: "Estoy casado.", t: "Sou casado." },
        { s: "Esta es mi familia.", t: "Esta é a minha família." },
        { s: "¿Cómo es tu padre?", t: "Como é o seu pai?" },
        { s: "Se parece a su madre.", t: "Ele(a) se parece com a mãe." }
      ],
      quiz: [
        { q: "Escolha o artigo correto: ___ leche.", options: ["el", "lo", "la", "un"], a: 2, why: "Leche é feminina em espanhol: la leche." },
        { q: "Qual frase está correta?", options: ["La mi casa es grande.", "Mi casa es grande.", "A mi casa es grande.", "Lo mi casa es grande."], a: 1, why: "Possessivo antes do substantivo nunca leva artigo." },
        { q: "Escolha o artigo correto: ___ viaje.", options: ["el", "la", "las", "una"], a: 0, why: "Palavras em -aje são masculinas: el viaje." },
        { q: "Complete: Vamos ___ parque.", options: ["a el", "en el", "ao", "al"], a: 3, why: "A + el contrai obrigatoriamente em al." },
        { q: "Como se diz 'o avô'?", options: ["el tío", "el abuelo", "el primo", "el padre"], a: 1, why: "Abuelo é avô; tío é tio." },
        { q: "Complete: ___ hermanos son altos. (meus)", options: ["Mi", "Mío", "Mis", "Los mis"], a: 2, why: "Substantivo no plural pede 'mis', sem artigo." }
      ]
    },
    {
      id: "es-a1-4",
      title: "Casa e cidade",
      desc: "Descrever a casa, localizar coisas e diferenciar ser, estar e hay.",
      vocab: [
        { w: "la casa", t: "a casa", ex: "Mi casa es pequeña.", ext: "Minha casa é pequena." },
        { w: "la habitación", t: "o quarto", ex: "La habitación tiene dos camas.", ext: "O quarto tem duas camas." },
        { w: "la cocina", t: "a cozinha", ex: "Estoy en la cocina.", ext: "Estou na cozinha." },
        { w: "el baño", t: "o banheiro", ex: "¿Dónde está el baño?", ext: "Onde fica o banheiro?" },
        { w: "la calle", t: "a rua", ex: "Vivo en la calle Mayor.", ext: "Moro na rua Mayor." },
        { w: "la tienda", t: "a loja", ex: "Hay una tienda cerca de aquí.", ext: "Há uma loja perto daqui." },
        { w: "la plaza", t: "a praça", ex: "La plaza está en el centro.", ext: "A praça fica no centro." },
        { w: "el puente", t: "a ponte", ex: "El puente es muy antiguo.", ext: "A ponte é muito antiga." },
        { w: "la mesa", t: "a mesa", ex: "El libro está en la mesa.", ext: "O livro está na mesa." },
        { w: "la silla", t: "a cadeira", ex: "Hay cuatro sillas.", ext: "Há quatro cadeiras." },
        { w: "la ventana", t: "a janela", ex: "La ventana está abierta.", ext: "A janela está aberta." },
        { w: "cerca", t: "perto", ex: "El metro está cerca.", ext: "O metrô fica perto." },
        { w: "lejos", t: "longe", ex: "Mi trabajo está lejos de casa.", ext: "Meu trabalho fica longe de casa." },
        { w: "la oficina", t: "o escritório (falso amigo: não é oficina mecânica)", ex: "Mi oficina está en el centro.", ext: "Meu escritório fica no centro." }
      ],
      grammar: [
        { title: "Ser e estar",
          explain: "Ser indica características permanentes: identidade, profissão, origem, material, hora. Estar (estoy, estás, está, estamos, estáis, están) indica localização e estados temporários. A lógica é parecida com a do português, mas há diferenças: para localizar algo fixo, o espanhol usa estar, onde o brasileiro diz 'fica' ou 'é': 'El banco está en la plaza'. O estado civil costuma ir com estar: 'Estoy casado'. Erro típico: dizer 'El baño es allí' em vez de 'El baño está allí'.",
          examples: [
            { s: "Madrid es la capital de España.", t: "Madri é a capital da Espanha." },
            { s: "Madrid está en el centro del país.", t: "Madri fica no centro do país." },
            { s: "Estoy cansado hoy.", t: "Estou cansado hoje." },
            { s: "La mesa es de madera.", t: "A mesa é de madeira." }
          ]
        },
        { title: "Hay ou está(n)?",
          explain: "Hay (há, tem) indica a existência de algo indeterminado e é invariável: 'Hay un banco', 'Hay dos bancos'. Vem seguido de un/una, números ou substantivo sem artigo definido. Está/están localiza algo já conhecido, com el/la/mi: 'El banco está allí'. Erro típico de brasileiros: usar 'tiene' no sentido de existir ('Tiene un banco aquí'); em espanhol só se usa hay. Também é erro dizer 'Hay el banco'.",
          examples: [
            { s: "Hay una farmacia en esta calle.", t: "Tem uma farmácia nesta rua." },
            { s: "La farmacia está al lado del banco.", t: "A farmácia fica ao lado do banco." },
            { s: "¿Hay sillas en la cocina?", t: "Tem cadeiras na cozinha?" },
            { s: "Mis llaves están en la mesa.", t: "Minhas chaves estão na mesa." }
          ]
        }
      ],
      phrases: [
        { s: "¿Dónde está el baño?", t: "Onde fica o banheiro?" },
        { s: "¿Hay un supermercado por aquí?", t: "Tem um supermercado por aqui?" },
        { s: "Está a la derecha.", t: "Fica à direita." },
        { s: "Todo recto y luego a la izquierda.", t: "Sempre em frente e depois à esquerda." },
        { s: "Vivo en un piso pequeño.", t: "Moro em um apartamento pequeno." },
        { s: "Está muy cerca de aquí.", t: "Fica muito perto daqui." }
      ],
      quiz: [
        { q: "Complete: El museo ___ en la plaza.", options: ["es", "hay", "está", "tiene"], a: 2, why: "Localização de algo determinado usa estar." },
        { q: "Complete: ___ dos tiendas en mi calle.", options: ["Hay", "Están", "Tiene", "Son"], a: 0, why: "Existência de algo indeterminado: hay (invariável)." },
        { q: "O que significa 'la oficina'?", options: ["a oficina mecânica", "o escritório", "a cozinha", "a loja"], a: 1, why: "Oficina é escritório; oficina mecânica é 'el taller'." },
        { q: "Escolha o artigo correto: ___ puente.", options: ["la", "las", "una", "el"], a: 3, why: "Puente é masculino em espanhol." },
        { q: "Complete: Yo ___ profesor.", options: ["estoy", "soy", "hay", "está"], a: 1, why: "Profissão usa ser: soy profesor." },
        { q: "Qual frase está correta?", options: ["Hay el banco en la plaza.", "Tiene un banco en la plaza.", "Hay un banco en la plaza.", "Es un banco en la plaza."], a: 2, why: "Hay + artigo indefinido para indicar existência." }
      ]
    },
    {
      id: "es-a1-5",
      title: "Rotina e horários",
      desc: "Contar o dia a dia com o presente dos verbos regulares, os reflexivos e as horas.",
      vocab: [
        { w: "levantarse", t: "levantar-se", ex: "Me levanto a las siete.", ext: "Eu me levanto às sete." },
        { w: "desayunar", t: "tomar café da manhã", ex: "Desayuno en casa.", ext: "Tomo café da manhã em casa." },
        { w: "trabajar", t: "trabalhar", ex: "Trabajo en un banco.", ext: "Trabalho em um banco." },
        { w: "almorzar", t: "almoçar", ex: "Almuerzo a las dos.", ext: "Almoço às duas." },
        { w: "cenar", t: "jantar", ex: "Cenamos a las nueve.", ext: "Jantamos às nove." },
        { w: "dormir", t: "dormir", ex: "Duermo ocho horas.", ext: "Durmo oito horas." },
        { w: "ducharse", t: "tomar banho (de chuveiro)", ex: "Me ducho por la mañana.", ext: "Tomo banho de manhã." },
        { w: "estudiar", t: "estudar", ex: "Estudio español todos los días.", ext: "Estudo espanhol todos os dias." },
        { w: "la mañana", t: "a manhã", ex: "Por la mañana bebo café.", ext: "De manhã bebo café." },
        { w: "la tarde", t: "a tarde", ex: "Por la tarde voy al gimnasio.", ext: "À tarde vou à academia." },
        { w: "temprano", t: "cedo", ex: "Me levanto temprano.", ext: "Eu me levanto cedo." },
        { w: "siempre", t: "sempre", ex: "Siempre llego a tiempo.", ext: "Sempre chego na hora." },
        { w: "el lunes", t: "a segunda-feira", ex: "El lunes tengo clase.", ext: "Na segunda-feira tenho aula." },
        { w: "la hora", t: "a hora", ex: "¿Qué hora es?", ext: "Que horas são?" }
      ],
      grammar: [
        { title: "Presente dos verbos regulares",
          explain: "Há três conjugações. Verbos em -ar (hablar): hablo, hablas, habla, hablamos, habláis, hablan. Em -er (comer): como, comes, come, comemos, coméis, comen. Em -ir (vivir): vivo, vives, vive, vivimos, vivís, viven. Atenção à forma de nosotros: é 'hablamos' e 'vivimos', nunca 'hablemos' ou 'vivemos' como em português. O presente também serve para falar de hábitos e do futuro próximo.",
          examples: [
            { s: "Hablo español y portugués.", t: "Falo espanhol e português." },
            { s: "¿Dónde vives?", t: "Onde você mora?" },
            { s: "Comemos en casa los domingos.", t: "Comemos em casa aos domingos." },
            { s: "Ellos trabajan mucho.", t: "Eles trabalham muito." }
          ]
        },
        { title: "Verbos reflexivos, horas e dias da semana",
          explain: "Nos reflexivos, o pronome (me, te, se, nos, os, se) vem antes do verbo conjugado: 'Me levanto', nunca 'Levanto-me'. Para a hora: 'Es la una', mas 'Son las dos, las tres...'; os minutos: 'y cuarto', 'y media', 'menos cuarto'. 'Às oito' é 'a las ocho'. Os dias da semana são masculinos e usam o artigo no lugar da preposição: 'el lunes' (na segunda), 'los lunes' (às segundas) — nunca 'en el lunes'. Os dias: lunes, martes, miércoles, jueves, viernes, sábado, domingo.",
          examples: [
            { s: "Me acuesto a las once.", t: "Eu me deito às onze." },
            { s: "Son las tres y media.", t: "São três e meia." },
            { s: "Los sábados nos levantamos tarde.", t: "Aos sábados nos levantamos tarde." },
            { s: "Es la una menos cuarto.", t: "São quinze para a uma." }
          ]
        }
      ],
      phrases: [
        { s: "¿Qué hora es?", t: "Que horas são?" },
        { s: "¿A qué hora te levantas?", t: "A que horas você se levanta?" },
        { s: "Normalmente desayuno a las ocho.", t: "Normalmente tomo café da manhã às oito." },
        { s: "Trabajo de lunes a viernes.", t: "Trabalho de segunda a sexta." },
        { s: "Por la noche veo la tele.", t: "À noite assisto TV." },
        { s: "Nunca llego tarde.", t: "Nunca chego atrasado." }
      ],
      quiz: [
        { q: "Complete: Nosotros ___ en Brasil. (vivir)", options: ["vivemos", "vivimos", "viven", "vivís"], a: 1, why: "Nosotros + vivir = vivimos (não 'vivemos')." },
        { q: "Complete: Yo ___ levanto temprano.", options: ["me", "se", "te", "mi"], a: 0, why: "Reflexivo de yo: me, antes do verbo." },
        { q: "Como se diz 'É uma hora'?", options: ["Son la una.", "Es las una.", "Son las unas.", "Es la una."], a: 3, why: "Com 'una' o verbo fica no singular: Es la una." },
        { q: "Como se diz 'Na segunda-feira tenho aula'?", options: ["En el lunes tengo clase.", "En lunes tengo clase.", "El lunes tengo clase.", "A lunes tengo clase."], a: 2, why: "Os dias usam apenas o artigo: el lunes." },
        { q: "O que significa 'desayunar'?", options: ["jantar", "tomar café da manhã", "almoçar", "descansar"], a: 1, why: "Desayunar é tomar café da manhã; cenar é jantar." },
        { q: "Complete: Ella ___ en una oficina. (trabajar)", options: ["trabaja", "trabajo", "trabajas", "trabajan"], a: 0, why: "Terceira pessoa do singular de -ar: trabaja." }
      ]
    },
    {
      id: "es-a1-6",
      title: "Comida e restaurante",
      desc: "Pedir no restaurante, falar de alimentos e usar querer, poder, muy e mucho.",
      vocab: [
        { w: "la leche", t: "o leite", ex: "Bebo leche por la mañana.", ext: "Bebo leite de manhã." },
        { w: "el pan", t: "o pão", ex: "Compro pan todos los días.", ext: "Compro pão todos os dias." },
        { w: "el agua", t: "a água", ex: "Quiero un vaso de agua fría.", ext: "Quero um copo de água fria." },
        { w: "la carne", t: "a carne", ex: "No como carne.", ext: "Não como carne." },
        { w: "el pescado", t: "o peixe (como alimento)", ex: "El pescado está fresco.", ext: "O peixe está fresco." },
        { w: "la fruta", t: "a fruta", ex: "Como fruta de postre.", ext: "Como fruta de sobremesa." },
        { w: "la verdura", t: "a verdura, os legumes", ex: "La verdura es sana.", ext: "A verdura é saudável." },
        { w: "el arroz", t: "o arroz", ex: "Hoy comemos arroz con pollo.", ext: "Hoje comemos arroz com frango." },
        { w: "el café", t: "o café", ex: "Un café con leche, por favor.", ext: "Um café com leite, por favor." },
        { w: "la cuenta", t: "a conta", ex: "La cuenta, por favor.", ext: "A conta, por favor." },
        { w: "beber", t: "beber", ex: "¿Qué quieres beber?", ext: "O que você quer beber?" },
        { w: "querer", t: "querer", ex: "Quiero una ensalada.", ext: "Quero uma salada." },
        { w: "rico", t: "gostoso (comida); rico", ex: "La sopa está muy rica.", ext: "A sopa está muito gostosa." },
        { w: "exquisito", t: "delicioso, requintado (falso amigo: não é esquisito)", ex: "Este plato está exquisito.", ext: "Este prato está delicioso." }
      ],
      grammar: [
        { title: "Verbos com mudança de vogal: querer, poder, pedir",
          explain: "Muitos verbos mudam a vogal da raiz no presente, em todas as pessoas menos nosotros e vosotros. E vira IE: querer → quiero, quieres, quiere, queremos, queréis, quieren. O vira UE: poder → puedo, puedes, puede, podemos, podéis, pueden. E vira I: pedir → pido, pides, pide, pedimos, pedís, piden. Erro típico de brasileiros: dizer 'yo quero' ou 'yo podo', copiando o português.",
          examples: [
            { s: "Quiero un café solo.", t: "Quero um café puro." },
            { s: "¿Puedes traer la carta?", t: "Você pode trazer o cardápio?" },
            { s: "Siempre pido pescado.", t: "Sempre peço peixe." },
            { s: "No podemos pagar con tarjeta.", t: "Não podemos pagar com cartão." }
          ]
        },
        { title: "Muy e mucho",
          explain: "Muy é invariável e vem antes de adjetivos e advérbios: muy bueno, muy bien, muy tarde. Mucho/mucha/muchos/muchas vem antes de substantivos e concorda com eles: mucha hambre, muchos amigos. Mucho, invariável, também vem depois de verbos: 'Como mucho'. Erro típico: dizer 'mucho bueno' ou 'muy amigos'. Exceções: antes de mejor, peor, más e menos usa-se mucho: 'mucho mejor'.",
          examples: [
            { s: "La comida está muy buena.", t: "A comida está muito boa." },
            { s: "Tengo mucha hambre.", t: "Estou com muita fome." },
            { s: "Mi hermano come mucho.", t: "Meu irmão come muito." },
            { s: "Este restaurante es mucho mejor.", t: "Este restaurante é muito melhor." }
          ]
        }
      ],
      phrases: [
        { s: "¿Qué desea tomar?", t: "O que deseja pedir?" },
        { s: "De primero, quiero una sopa.", t: "De entrada, quero uma sopa." },
        { s: "¿Me trae la cuenta, por favor?", t: "Pode me trazer a conta, por favor?" },
        { s: "Tengo hambre y sed.", t: "Estou com fome e com sede." },
        { s: "¡Qué rico!", t: "Que gostoso!" },
        { s: "Soy vegetariano.", t: "Sou vegetariano." }
      ],
      quiz: [
        { q: "Complete: La paella está ___ buena.", options: ["mucho", "mucha", "muy", "muchos"], a: 2, why: "Antes de adjetivo usa-se muy." },
        { q: "Complete: Yo ___ un vaso de agua. (querer)", options: ["quero", "quiero", "quiere", "queremos"], a: 1, why: "Querer muda E para IE: quiero." },
        { q: "O que significa 'exquisito'?", options: ["esquisito", "estragado", "barato", "delicioso"], a: 3, why: "Exquisito é delicioso; esquisito em espanhol é 'raro'." },
        { q: "Complete: Tengo ___ sed.", options: ["mucha", "muy", "mucho", "muchas"], a: 0, why: "Sed é substantivo feminino singular: mucha sed." },
        { q: "Complete: Nosotros ___ ir al restaurante. (poder)", options: ["puedemos", "pueden", "podemos", "puedo"], a: 2, why: "Em nosotros a vogal não muda: podemos." },
        { q: "Escolha o artigo correto: ___ leche fría.", options: ["el", "la", "lo", "los"], a: 1, why: "Leche é feminina em espanhol." }
      ]
    }
  ]
};
