window.COURSE_DATA.es.A1.units.push(
  {
    id: "es-a1-7",
    title: "O tempo, as estações e as datas",
    desc: "Falar do clima, dos meses e das estações e dizer a data corretamente.",
    vocab: [
      { w: "el tiempo", t: "o tempo (clima e duração)", ex: "¿Qué tiempo hace hoy?", ext: "Como está o tempo hoje?" },
      { w: "el sol", t: "o sol", ex: "Hoy hace sol.", ext: "Hoje está fazendo sol." },
      { w: "la lluvia", t: "a chuva", ex: "No me gusta la lluvia.", ext: "Não gosto da chuva." },
      { w: "el frío", t: "o frio", ex: "En enero hace mucho frío.", ext: "Em janeiro faz muito frio." },
      { w: "el calor", t: "o calor", ex: "Tengo calor.", ext: "Estou com calor." },
      { w: "el viento", t: "o vento", ex: "Hace viento en la playa.", ext: "Está ventando na praia." },
      { w: "la nieve", t: "a neve", ex: "Hay nieve en la montaña.", ext: "Há neve na montanha." },
      { w: "la primavera", t: "a primavera", ex: "En primavera hay muchas flores.", ext: "Na primavera há muitas flores." },
      { w: "el verano", t: "o verão", ex: "En verano voy a la playa.", ext: "No verão vou à praia." },
      { w: "el otoño", t: "o outono", ex: "El otoño es mi estación favorita.", ext: "O outono é a minha estação favorita." },
      { w: "el invierno", t: "o inverno", ex: "El invierno es largo aquí.", ext: "O inverno é longo aqui." },
      { w: "el mes", t: "o mês", ex: "Febrero es un mes corto.", ext: "Fevereiro é um mês curto." },
      { w: "hoy", t: "hoje", ex: "Hoy es martes.", ext: "Hoje é terça-feira." },
      { w: "la semana", t: "a semana", ex: "La semana tiene siete días.", ext: "A semana tem sete dias." }
    ],
    grammar: [
      { title: "Falar do clima: hace, hay, está, llueve",
        explain: "Para o clima, o espanhol usa principalmente hacer: 'Hace frío', 'Hace calor', 'Hace sol', 'Hace viento', 'Hace buen tiempo', 'Hace mal tiempo'. Com hay dizem-se fenômenos como 'Hay niebla' (neblina) e 'Hay tormenta' (tempestade); com estar, 'Está nublado'. Os verbos llover e nevar só se usam na terceira pessoa: 'llueve' (chove) e 'nieva' (neva). Como frío e calor são substantivos, intensificam-se com mucho, não com muy: 'Hace mucho calor'. Para a sensação da pessoa usa-se tener: 'Tengo frío'. Erro típico de brasileiros: 'Está frío hoy' ou 'Estoy con frío'.",
        examples: [
          { s: "Hoy hace mucho calor.", t: "Hoje está fazendo muito calor." },
          { s: "En Galicia llueve mucho.", t: "Na Galícia chove muito." },
          { s: "Está nublado y hace viento.", t: "Está nublado e ventando." },
          { s: "¿Tienes frío?", t: "Você está com frio?" }
        ]
      },
      { title: "Meses e datas",
        explain: "Os meses são: enero, febrero, marzo, abril, mayo, junio, julio, agosto, septiembre, octubre, noviembre, diciembre. Como os dias da semana, escrevem-se com minúscula. A data usa números cardinais e a preposição de: 'Hoy es 3 de mayo'; para dizer 'no dia' basta o artigo: 'el 3 de mayo', nunca 'en el día 3'. Para o dia 1 pode-se dizer 'el uno' ou 'el primero de mayo'. Com meses e estações usa-se en: 'en enero', 'en verano'. Para perguntar: '¿Qué día es hoy?' ou '¿A cuántos estamos?'. O aniversário: 'Mi cumpleaños es el 10 de julio'.",
        examples: [
          { s: "Hoy es 15 de marzo.", t: "Hoje é 15 de março." },
          { s: "Mi cumpleaños es el 2 de agosto.", t: "Meu aniversário é no dia 2 de agosto." },
          { s: "En diciembre es verano en Brasil.", t: "Em dezembro é verão no Brasil." },
          { s: "Estamos a 20 de junio.", t: "Hoje é dia 20 de junho." }
        ]
      }
    ],
    phrases: [
      { s: "¿Qué tiempo hace?", t: "Como está o tempo?" },
      { s: "Hace muy buen tiempo.", t: "O tempo está muito bom." },
      { s: "Está lloviendo.", t: "Está chovendo." },
      { s: "¿Qué día es hoy?", t: "Que dia é hoje?" },
      { s: "¿Cuándo es tu cumpleaños?", t: "Quando é o seu aniversário?" },
      { s: "¡Qué frío hace!", t: "Que frio está fazendo!" }
    ],
    quiz: [
      { q: "Complete: Hoy ___ frío.", options: ["es", "hace", "está con", "tiene"], a: 1, why: "O clima se expressa com hacer: hace frío." },
      { q: "Complete: En verano hace ___ calor.", options: ["muy", "muchos", "mucha", "mucho"], a: 3, why: "Calor é substantivo masculino: mucho calor." },
      { q: "Como se diz 'Estou com frio'?", options: ["Tengo frío.", "Estoy con frío.", "Hago frío.", "Soy frío."], a: 0, why: "A sensação da pessoa usa tener: tengo frío." },
      { q: "Como se diz 'no dia 5 de maio'?", options: ["en el día 5 de mayo", "en 5 de mayo", "el 5 de mayo", "a el 5 de mayo"], a: 2, why: "A data leva apenas o artigo: el 5 de mayo." },
      { q: "Qual é o primeiro mês do ano?", options: ["febrero", "enero", "junio", "julio"], a: 1, why: "Enero é janeiro; febrero é fevereiro." },
      { q: "O que significa 'llueve'?", options: ["neva", "venta", "faz sol", "chove"], a: 3, why: "Llover é chover; nevar é nevar." }
    ]
  },
  {
    id: "es-a1-8",
    title: "Cores, objetos e descrições",
    desc: "Nomear objetos e cores, apontar com este, ese e aquel e fazer o adjetivo concordar.",
    vocab: [
      { w: "rojo", t: "vermelho (falso amigo: não é roxo)", ex: "Tengo un coche rojo.", ext: "Tenho um carro vermelho." },
      { w: "azul", t: "azul", ex: "El cielo es azul.", ext: "O céu é azul." },
      { w: "verde", t: "verde", ex: "La puerta es verde.", ext: "A porta é verde." },
      { w: "amarillo", t: "amarelo", ex: "El taxi es amarillo.", ext: "O táxi é amarelo." },
      { w: "blanco", t: "branco", ex: "La pared es blanca.", ext: "A parede é branca." },
      { w: "negro", t: "preto", ex: "Llevo zapatos negros.", ext: "Estou usando sapatos pretos." },
      { w: "el color", t: "a cor (masculino em espanhol)", ex: "¿De qué color es tu casa?", ext: "De que cor é a sua casa?" },
      { w: "el libro", t: "o livro", ex: "Este libro es interesante.", ext: "Este livro é interessante." },
      { w: "el bolígrafo", t: "a caneta", ex: "¿Tienes un bolígrafo?", ext: "Você tem uma caneta?" },
      { w: "la llave", t: "a chave", ex: "No tengo la llave de casa.", ext: "Não estou com a chave de casa." },
      { w: "el vaso", t: "o copo (falso amigo: não é vaso)", ex: "El vaso está en la mesa.", ext: "O copo está na mesa." },
      { w: "grande", t: "grande", ex: "Es una ciudad grande.", ext: "É uma cidade grande." },
      { w: "pequeño", t: "pequeno", ex: "Vivo en un piso pequeño.", ext: "Moro em um apartamento pequeno." },
      { w: "largo", t: "comprido, longo (falso amigo: não é largo)", ex: "Es un río muy largo.", ext: "É um rio muito comprido." }
    ],
    grammar: [
      { title: "Demonstrativos: este, ese, aquel",
        explain: "Há três graus de distância. Perto de quem fala (aquí): este, esta, estos, estas. Perto de quem ouve ou a média distância (ahí): ese, esa, esos, esas. Longe dos dois (allí): aquel, aquella, aquellos, aquellas. Atenção ao masculino singular: é 'este libro' e 'ese libro', nunca 'esto libro' ou 'eso libro'. Esto, eso e aquello são neutros, usados sozinhos para algo que não se nomeia: '¿Qué es esto?'. Em espanhol não existem as contrações do português: diz-se 'en este', 'de ese', 'en aquel', e não 'neste', 'desse', 'naquele'.",
        examples: [
          { s: "Este libro es mío.", t: "Este livro é meu." },
          { s: "¿Me das ese bolígrafo?", t: "Você me dá essa caneta?" },
          { s: "Aquella casa blanca es de mi abuelo.", t: "Aquela casa branca é do meu avô." },
          { s: "¿Qué es esto?", t: "O que é isto?" }
        ]
      },
      { title: "Concordância e plural dos adjetivos",
        explain: "O adjetivo concorda com o substantivo em gênero e número e normalmente vem depois dele: 'un coche rojo', 'una casa roja'. Adjetivos em -o mudam para -a no feminino; os terminados em -e ou em consoante não mudam de gênero: 'un libro verde', 'una mesa verde', 'una camisa azul'. O plural se forma com -s depois de vogal (rojos, grandes) e com -es depois de consoante (azules). Palavras em -z trocam para -ces: lápiz → lápices, feliz → felices. Adjetivos de nacionalidade em consoante ganham -a: español → española. Erro típico: esquecer o plural do adjetivo ('las casas blanca').",
        examples: [
          { s: "Tengo dos camisas azules.", t: "Tenho duas camisas azuis." },
          { s: "Las llaves pequeñas son de la oficina.", t: "As chaves pequenas são do escritório." },
          { s: "Mis hijos son muy felices.", t: "Meus filhos são muito felizes." },
          { s: "Es una profesora española.", t: "É uma professora espanhola." }
        ]
      }
    ],
    phrases: [
      { s: "¿De qué color es?", t: "De que cor é?" },
      { s: "¿Qué es esto?", t: "O que é isto?" },
      { s: "¿Cómo se dice esto en español?", t: "Como se diz isto em espanhol?" },
      { s: "Mi color favorito es el azul.", t: "Minha cor favorita é o azul." },
      { s: "¿De quién es este libro?", t: "De quem é este livro?" },
      { s: "Es demasiado grande.", t: "É grande demais." }
    ],
    quiz: [
      { q: "O que significa 'rojo'?", options: ["roxo", "rosa", "vermelho", "laranja"], a: 2, why: "Rojo é vermelho; roxo em espanhol é 'morado'." },
      { q: "Complete: ___ libro es muy bueno. (este, perto de mim)", options: ["Este", "Esto", "Esta", "Neste"], a: 0, why: "O masculino singular é 'este'; 'esto' é neutro e nunca vem antes de substantivo." },
      { q: "O que significa 'el vaso'?", options: ["o vaso de flores", "o copo", "a garrafa", "o prato"], a: 1, why: "Vaso é copo; vaso de flores é 'el jarrón' ou 'el florero'." },
      { q: "Qual é o plural de 'azul'?", options: ["azuls", "azulos", "azuis", "azules"], a: 3, why: "Depois de consoante o plural se forma com -es." },
      { q: "Complete: Vivo ___ casa. (naquela)", options: ["naquella", "en aquella", "aquela", "en aquel"], a: 1, why: "Não há contração em espanhol: en + aquella; casa é feminina." },
      { q: "Qual é o plural de 'feliz'?", options: ["felizes", "felizs", "felices", "felizces"], a: 2, why: "Palavras em -z fazem o plural em -ces." }
    ]
  },
  {
    id: "es-a1-9",
    title: "Profissões e perguntas",
    desc: "Dizer o que cada um faz, fazer perguntas com os interrogativos e negar corretamente.",
    vocab: [
      { w: "el médico", t: "o médico", ex: "El médico trabaja en el hospital.", ext: "O médico trabalha no hospital." },
      { w: "el profesor", t: "o professor", ex: "Mi profesor es de Colombia.", ext: "Meu professor é da Colômbia." },
      { w: "el camarero", t: "o garçom", ex: "El camarero trae la carta.", ext: "O garçom traz o cardápio." },
      { w: "el abogado", t: "o advogado", ex: "Mi tío es abogado.", ext: "Meu tio é advogado." },
      { w: "el enfermero", t: "o enfermeiro", ex: "El enfermero es muy amable.", ext: "O enfermeiro é muito gentil." },
      { w: "el cocinero", t: "o cozinheiro", ex: "Mi hermano es cocinero.", ext: "Meu irmão é cozinheiro." },
      { w: "el estudiante", t: "o estudante", ex: "Soy estudiante de español.", ext: "Sou estudante de espanhol." },
      { w: "el hospital", t: "o hospital", ex: "El hospital está cerca.", ext: "O hospital fica perto." },
      { w: "el colegio", t: "a escola, o colégio", ex: "Los niños van al colegio.", ext: "As crianças vão à escola." },
      { w: "el dinero", t: "o dinheiro", ex: "No tengo dinero.", ext: "Não tenho dinheiro." },
      { w: "el trabajo", t: "o trabalho", ex: "Me gusta mi trabajo.", ext: "Gosto do meu trabalho." },
      { w: "qué", t: "o que, que", ex: "¿Qué haces?", ext: "O que você faz?" },
      { w: "quién", t: "quem", ex: "¿Quién es ella?", ext: "Quem é ela?" },
      { w: "cuándo", t: "quando", ex: "¿Cuándo trabajas?", ext: "Quando você trabalha?" }
    ],
    grammar: [
      { title: "Os interrogativos",
        explain: "As palavras de pergunta sempre levam acento: qué, quién/quiénes, dónde, cuándo, cómo, cuánto/cuánta/cuántos/cuántas, cuál/cuáles, por qué. Qué vem antes de substantivo ou de verbo: '¿Qué libro quieres?', '¿Qué haces?'. Cuál vem antes do verbo ser ou de 'de' para escolher entre opções: '¿Cuál es tu nombre?' — erro típico de brasileiros é dizer '¿Qué es tu nombre?'. Cuánto concorda com o substantivo: '¿Cuántas hermanas tienes?'. A pergunta é 'por qué' (separado, com acento) e a resposta é 'porque' (junto, sem acento). Não esqueça o sinal de abertura ¿.",
        examples: [
          { s: "¿Dónde trabajas?", t: "Onde você trabalha?" },
          { s: "¿Cuál es tu profesión?", t: "Qual é a sua profissão?" },
          { s: "¿Cuántos estudiantes hay en la clase?", t: "Quantos estudantes há na turma?" },
          { s: "¿Por qué estudias español? —Porque me gusta.", t: "Por que você estuda espanhol? — Porque eu gosto." }
        ]
      },
      { title: "Profissões sem artigo e a negação",
        explain: "Para dizer a profissão usa-se ser sem artigo: 'Soy médico', não 'Soy un médico'. O feminino troca -o por -a (médica, abogada) ou acrescenta -a à consoante (profesora); as formas em -ista e -ante servem para os dois gêneros: el/la periodista, el/la estudiante. Para negar, coloca-se no antes do verbo: 'No trabajo aquí'. Numa resposta negativa o no aparece duas vezes: 'No, no soy profesor'. Com nada, nadie e nunca depois do verbo, o no é obrigatório (dupla negação): 'No tengo nada', 'No trabajo nunca'. Se nunca vem antes do verbo, não se usa no: 'Nunca trabajo'.",
        examples: [
          { s: "Mi madre es enfermera.", t: "Minha mãe é enfermeira." },
          { s: "No, no soy camarero; soy cocinero.", t: "Não, não sou garçom; sou cozinheiro." },
          { s: "No tengo nada en el bolso.", t: "Não tenho nada na bolsa." },
          { s: "Nunca trabajo los domingos.", t: "Nunca trabalho aos domingos." }
        ]
      }
    ],
    phrases: [
      { s: "¿A qué te dedicas?", t: "O que você faz da vida?" },
      { s: "¿En qué trabajas?", t: "Em que você trabalha?" },
      { s: "Trabajo en un hospital.", t: "Trabalho em um hospital." },
      { s: "Estoy buscando trabajo.", t: "Estou procurando emprego." },
      { s: "No entiendo.", t: "Não entendo." },
      { s: "¿Qué significa esta palabra?", t: "O que significa esta palavra?" }
    ],
    quiz: [
      { q: "Qual frase está correta?", options: ["Soy un médico.", "Soy médico.", "Estoy médico.", "Soy el médico de profesión."], a: 1, why: "A profissão vai com ser e sem artigo." },
      { q: "Complete: ¿___ es tu apellido?", options: ["Qué", "Cuánto", "Cuál", "Quién"], a: 2, why: "Antes do verbo ser, para identificar, usa-se cuál." },
      { q: "Complete: ¿___ hermanas tienes?", options: ["Cuántas", "Cuántos", "Cuánto", "Cuánta"], a: 0, why: "Cuánto concorda com 'hermanas': feminino plural." },
      { q: "Qual frase está correta?", options: ["Tengo nada.", "No tengo nadie dinero.", "Nunca no tengo dinero.", "No tengo nada."], a: 3, why: "Com 'nada' depois do verbo, o 'no' é obrigatório." },
      { q: "O que significa 'el camarero'?", options: ["o camareiro de hotel", "o cozinheiro", "o garçom", "o motorista"], a: 2, why: "Camarero é garçom; cocinero é cozinheiro." },
      { q: "Complete: —¿Por qué no vienes? —___ estoy cansado.", options: ["Por qué", "Porque", "Porqué", "Por que"], a: 1, why: "Na resposta usa-se 'porque', junto e sem acento." }
    ]
  },
  {
    id: "es-a1-10",
    title: "Transportes e deslocamentos",
    desc: "Dizer aonde você vai e como, com o verbo ir e os presentes irregulares mais comuns.",
    vocab: [
      { w: "el coche", t: "o carro", ex: "Voy al trabajo en coche.", ext: "Vou ao trabalho de carro." },
      { w: "el autobús", t: "o ônibus", ex: "El autobús llega a las ocho.", ext: "O ônibus chega às oito." },
      { w: "el tren", t: "o trem", ex: "El tren a Sevilla sale ahora.", ext: "O trem para Sevilha sai agora." },
      { w: "el metro", t: "o metrô", ex: "Tomo el metro todos los días.", ext: "Pego o metrô todos os dias." },
      { w: "el avión", t: "o avião", ex: "Viajamos en avión.", ext: "Viajamos de avião." },
      { w: "la bicicleta", t: "a bicicleta", ex: "Voy al parque en bicicleta.", ext: "Vou ao parque de bicicleta." },
      { w: "la estación", t: "a estação", ex: "La estación de tren está lejos.", ext: "A estação de trem fica longe." },
      { w: "el aeropuerto", t: "o aeroporto", ex: "Vamos al aeropuerto en taxi.", ext: "Vamos ao aeroporto de táxi." },
      { w: "ir", t: "ir", ex: "Voy a la universidad.", ext: "Vou à universidade." },
      { w: "venir", t: "vir", ex: "¿Vienes a mi casa?", ext: "Você vem à minha casa?" },
      { w: "llegar", t: "chegar", ex: "Llego a casa a las seis.", ext: "Chego em casa às seis." },
      { w: "la parada", t: "o ponto (de ônibus), a parada", ex: "La parada está en esa esquina.", ext: "O ponto fica nessa esquina." },
      { w: "el taxi", t: "o táxi", ex: "Necesito un taxi.", ext: "Preciso de um táxi." },
      { w: "andar", t: "andar, caminhar", ex: "Me gusta andar por la ciudad.", ext: "Gosto de andar pela cidade." }
    ],
    grammar: [
      { title: "O verbo ir e as preposições a e en",
        explain: "Ir é irregular: voy, vas, va, vamos, vais, van. O destino leva sempre a preposição a: 'Voy a Madrid', 'Voy al cine', 'Voy a casa'. O meio de transporte leva en: 'en coche', 'en tren', 'en avión', 'en metro'; as exceções são 'a pie' e 'a caballo'. Erro típico de brasileiros: dizer 'Voy de coche' ou 'Voy en la escuela'. O verbo llegar também pede a: 'Llego a Madrid mañana', e não 'Llego en Madrid', como no português falado ('chego em'). Para indicar a origem usa-se de: 'Vengo de la oficina'.",
        examples: [
          { s: "Voy al trabajo en metro.", t: "Vou ao trabalho de metrô." },
          { s: "¿Vas a la playa en coche?", t: "Você vai à praia de carro?" },
          { s: "Vamos a pie porque está cerca.", t: "Vamos a pé porque fica perto." },
          { s: "El tren llega a Barcelona a las diez.", t: "O trem chega em Barcelona às dez." }
        ]
      },
      { title: "Presentes irregulares na primeira pessoa",
        explain: "Vários verbos muito comuns são irregulares só na forma de yo: hacer → hago, poner → pongo, salir → salgo, traer → traigo, saber → sé, ver → veo, dar → doy, conocer → conozco. As outras pessoas são regulares: haces, hace, hacemos. Venir e decir combinam as duas irregularidades: vengo, vienes, viene, venimos, venís, vienen; digo, dices, dice, decimos, decís, dicen. Erro típico de brasileiros: 'yo sabo', 'yo fazo', 'yo salo'. Lembre que 'sé' (eu sei) leva acento para se diferenciar do pronome 'se'.",
        examples: [
          { s: "Salgo de casa a las siete.", t: "Saio de casa às sete." },
          { s: "No sé dónde está la parada.", t: "Não sei onde fica o ponto." },
          { s: "¿Qué haces los sábados?", t: "O que você faz aos sábados?" },
          { s: "Vengo de la estación.", t: "Venho da estação." }
        ]
      }
    ],
    phrases: [
      { s: "¿Cómo vas al trabajo?", t: "Como você vai ao trabalho?" },
      { s: "¿Dónde está la parada de autobús?", t: "Onde fica o ponto de ônibus?" },
      { s: "Un billete para Madrid, por favor.", t: "Uma passagem para Madri, por favor." },
      { s: "¿A qué hora sale el tren?", t: "A que horas sai o trem?" },
      { s: "¿Cuánto tarda?", t: "Quanto tempo demora?" },
      { s: "Voy a pie.", t: "Vou a pé." }
    ],
    quiz: [
      { q: "Complete: Voy al trabajo ___ autobús.", options: ["de", "a", "en", "por"], a: 2, why: "Meios de transporte levam en: en autobús." },
      { q: "Complete: Yo ___ a la universidad. (ir)", options: ["voy", "vo", "va", "iro"], a: 0, why: "A forma de yo do verbo ir é voy." },
      { q: "Complete: Yo ___ de casa a las ocho. (salir)", options: ["salo", "sale", "saio", "salgo"], a: 3, why: "Salir é irregular em yo: salgo." },
      { q: "Qual frase está correta?", options: ["Llego en Madrid mañana.", "Llego a Madrid mañana.", "Llego de Madrid en mañana.", "Llego Madrid mañana."], a: 1, why: "Llegar pede a preposição a." },
      { q: "Complete: Yo no ___ la respuesta. (saber)", options: ["sabo", "sei", "sé", "sabe"], a: 2, why: "A forma de yo de saber é sé, com acento." },
      { q: "Como se diz 'a pé'?", options: ["en pie", "a pie", "de pie", "por pie"], a: 1, why: "A pie é exceção: os demais meios usam en." }
    ]
  },
  {
    id: "es-a1-11",
    title: "No mercado: quantidades e preços",
    desc: "Fazer compras de comida, usar os números até mil e dizer o que está acontecendo agora.",
    vocab: [
      { w: "el mercado", t: "o mercado, a feira", ex: "Compro fruta en el mercado.", ext: "Compro fruta no mercado." },
      { w: "el supermercado", t: "o supermercado", ex: "El supermercado cierra a las diez.", ext: "O supermercado fecha às dez." },
      { w: "el kilo", t: "o quilo", ex: "Un kilo de tomates, por favor.", ext: "Um quilo de tomates, por favor." },
      { w: "la botella", t: "a garrafa", ex: "Quiero una botella de agua.", ext: "Quero uma garrafa de água." },
      { w: "el huevo", t: "o ovo", ex: "Desayuno dos huevos.", ext: "Como dois ovos no café da manhã." },
      { w: "el queso", t: "o queijo", ex: "Me gusta el queso español.", ext: "Gosto do queijo espanhol." },
      { w: "el pollo", t: "o frango", ex: "Hoy comemos pollo.", ext: "Hoje comemos frango." },
      { w: "el tomate", t: "o tomate", ex: "El tomate está muy rojo.", ext: "O tomate está bem vermelho." },
      { w: "la manzana", t: "a maçã", ex: "Como una manzana al día.", ext: "Como uma maçã por dia." },
      { w: "el precio", t: "o preço", ex: "El precio es muy alto.", ext: "O preço é muito alto." },
      { w: "comprar", t: "comprar", ex: "Tengo que comprar leche.", ext: "Tenho que comprar leite." },
      { w: "costar", t: "custar", ex: "¿Cuánto cuesta el queso?", ext: "Quanto custa o queijo?" },
      { w: "treinta", t: "trinta", ex: "Tengo treinta euros.", ext: "Tenho trinta euros." },
      { w: "mil", t: "mil", ex: "El billete cuesta mil pesos.", ext: "A passagem custa mil pesos." }
    ],
    grammar: [
      { title: "Números de 21 a 1000",
        explain: "De 21 a 29 escreve-se uma palavra só: veintiuno, veintidós, veintitrés, veintiséis. A partir de 31 usa-se y: treinta y uno, cuarenta y cinco. O y aparece só entre dezena e unidade: 'ciento cinco' e 'doscientos cuarenta', nunca 'ciento y cinco' como em português. Cien é a forma para 100 exato; ciento usa-se seguido de outro número: ciento veinte. As centenas concordam em gênero: doscientos euros, doscientas personas; são irregulares quinientos (500), setecientos (700) e novecientos (900). Diz-se 'mil', nunca 'un mil'. Uno vira un antes de substantivo masculino: veintiún años.",
        examples: [
          { s: "Tengo veintiún años.", t: "Tenho vinte e um anos." },
          { s: "Son ciento cincuenta euros.", t: "São cento e cinquenta euros." },
          { s: "Hay quinientas personas en la plaza.", t: "Há quinhentas pessoas na praça." },
          { s: "Cuesta treinta y cinco pesos.", t: "Custa trinta e cinco pesos." }
        ]
      },
      { title: "Estar + gerúndio: o que está acontecendo agora",
        explain: "Para ações em andamento usa-se estar + gerúndio. O gerúndio termina em -ando (verbos em -ar: comprando) e em -iendo (verbos em -er e -ir: comiendo, viviendo). Alguns são irregulares: leer → leyendo, ir → yendo, dormir → durmiendo, pedir → pidiendo, decir → diciendo. Nunca se usa a construção portuguesa 'estar a + infinitivo'. Com verbos reflexivos, o pronome vai antes de estar ou colado ao gerúndio: 'Me estoy duchando' ou 'Estoy duchándome'. Para hábitos usa-se o presente simples, não o gerúndio: 'Trabajo en un banco'.",
        examples: [
          { s: "Estoy comprando fruta.", t: "Estou comprando fruta." },
          { s: "¿Qué estás haciendo?", t: "O que você está fazendo?" },
          { s: "Los niños están durmiendo.", t: "As crianças estão dormindo." },
          { s: "Ana está leyendo un libro.", t: "A Ana está lendo um livro." }
        ]
      }
    ],
    phrases: [
      { s: "¿Cuánto cuesta?", t: "Quanto custa?" },
      { s: "¿Cuánto es todo?", t: "Quanto deu tudo?" },
      { s: "Medio kilo de queso, por favor.", t: "Meio quilo de queijo, por favor." },
      { s: "¿Algo más?", t: "Mais alguma coisa?" },
      { s: "Nada más, gracias.", t: "Mais nada, obrigado." },
      { s: "Es muy caro.", t: "É muito caro." }
    ],
    quiz: [
      { q: "Como se escreve 105?", options: ["ciento y cinco", "cien cinco", "ciento cinco", "cien y cinco"], a: 2, why: "O 'y' só aparece entre dezena e unidade." },
      { q: "Como se escreve 500?", options: ["quinientos", "cincocientos", "quiñentos", "cinco cientos"], a: 0, why: "Quinientos é irregular." },
      { q: "Complete: Estoy ___ un libro. (leer)", options: ["leendo", "leyendo", "leiendo", "a leer"], a: 1, why: "O gerúndio de leer é irregular: leyendo." },
      { q: "Complete: Tengo ___ años. (21)", options: ["veintiuno", "veinte y uno", "veinte y un", "veintiún"], a: 3, why: "Antes de substantivo masculino, uno vira un: veintiún." },
      { q: "Complete: ¿Cuánto ___ las manzanas?", options: ["cuesta", "cuestan", "costan", "costa"], a: 1, why: "Costar muda O para UE e concorda com 'las manzanas': cuestan." },
      { q: "Complete: Los niños están ___. (dormir)", options: ["dormiendo", "dormindo", "durmiendo", "duermiendo"], a: 2, why: "Dormir muda O para U no gerúndio: durmiendo." }
    ]
  },
  {
    id: "es-a1-12",
    title: "Amigos, convites e ortografia",
    desc: "Combinar programas, ligar ideias com conectores simples e escrever sem os vícios do português.",
    vocab: [
      { w: "el amigo", t: "o amigo", ex: "Pablo es mi mejor amigo.", ext: "O Pablo é meu melhor amigo." },
      { w: "la fiesta", t: "a festa", ex: "El sábado hay una fiesta.", ext: "No sábado tem uma festa." },
      { w: "el cine", t: "o cinema", ex: "¿Vamos al cine esta noche?", ext: "Vamos ao cinema hoje à noite?" },
      { w: "el parque", t: "o parque", ex: "Los niños juegan en el parque.", ext: "As crianças brincam no parque." },
      { w: "la música", t: "a música", ex: "Escucho música en el metro.", ext: "Escuto música no metrô." },
      { w: "invitar", t: "convidar", ex: "Te invito a mi cumpleaños.", ext: "Convido você para o meu aniversário." },
      { w: "llamar", t: "ligar (telefonar), chamar", ex: "Te llamo mañana.", ext: "Eu ligo para você amanhã." },
      { w: "hablar", t: "falar", ex: "Hablamos por teléfono.", ext: "Falamos por telefone." },
      { w: "ahora", t: "agora", ex: "Ahora no puedo.", ext: "Agora não posso." },
      { w: "después", t: "depois", ex: "Después de cenar vemos una película.", ext: "Depois de jantar assistimos a um filme." },
      { w: "contento", t: "contente", ex: "Estoy muy contento hoy.", ext: "Estou muito contente hoje." },
      { w: "triste", t: "triste", ex: "¿Por qué estás triste?", ext: "Por que você está triste?" },
      { w: "cansado", t: "cansado", ex: "Estoy cansada, me voy a casa.", ext: "Estou cansada, vou para casa." },
      { w: "la ciudad", t: "a cidade", ex: "Madrid es una ciudad muy bonita.", ext: "Madri é uma cidade muito bonita." }
    ],
    grammar: [
      { title: "Conectores básicos: y, o, pero, porque, también",
        explain: "Y (e) muda para e antes de palavras que começam com o som i: 'padre e hijo', 'español e inglés'. O (ou) muda para u antes do som o: 'siete u ocho', 'mujeres u hombres'. Para contrastar usa-se pero: 'Quiero ir, pero estoy cansado'. Cuidado: 'mas' sem acento quase não se usa; 'más' com acento significa 'mais'. Porque introduz a causa e también significa 'também'. O 'e' do português nunca se usa como conjunção em espanhol: diz-se 'Ana y Luis', não 'Ana e Luis'.",
        examples: [
          { s: "Hablo portugués e inglés.", t: "Falo português e inglês." },
          { s: "¿Quieres café o té?", t: "Você quer café ou chá?" },
          { s: "Quiero ir a la fiesta, pero tengo que trabajar.", t: "Quero ir à festa, mas tenho que trabalhar." },
          { s: "No salgo porque estoy cansado.", t: "Não saio porque estou cansado." }
        ]
      },
      { title: "Ortografia: o que muda em relação ao português",
        explain: "O espanhol só tem um acento gráfico, o agudo (´): não existem til sobre vogal, circunflexo, crase nem cedilha. Também não existem ss, nh e lh: usa-se s, ñ e ll (pasar, mañana, calle). Onde o português tem -ção, o espanhol tem -ción (canción, estación); onde tem -dade, tem -dad (ciudad, universidad). Perguntas e exclamações levam sinal no início e no fim: ¿...? e ¡...!. O acento também diferencia palavras iguais: tú (você) e tu (seu), él (ele) e el (o), sí (sim) e si (se), más (mais) e mas (mas), qué (pergunta) e que. A conjunção 'e' se escreve y, e palavras como hoy, muy e soy terminam em y.",
        examples: [
          { s: "¿Tú vienes con tu hermano?", t: "Você vem com o seu irmão?" },
          { s: "Él vive en el centro de la ciudad.", t: "Ele mora no centro da cidade." },
          { s: "Sí, voy si tengo tiempo.", t: "Sim, vou se tiver tempo." },
          { s: "¡Qué canción más bonita!", t: "Que música tão bonita!" }
        ]
      }
    ],
    phrases: [
      { s: "¿Quieres venir a mi fiesta?", t: "Você quer vir à minha festa?" },
      { s: "¿Quedamos el sábado?", t: "Vamos nos encontrar no sábado?" },
      { s: "¡Claro que sí!", t: "Claro que sim!" },
      { s: "Lo siento, no puedo.", t: "Sinto muito, não posso." },
      { s: "¿A qué hora quedamos?", t: "A que horas nos encontramos?" },
      { s: "¡Nos vemos!", t: "A gente se vê!" }
    ],
    quiz: [
      { q: "Complete: Padre ___ hijo.", options: ["y", "e", "i", "u"], a: 1, why: "Antes do som i (hijo), y vira e." },
      { q: "Complete: Siete ___ ocho.", options: ["o", "e", "ou", "u"], a: 3, why: "Antes do som o (ocho), o vira u." },
      { q: "Qual palavra está escrita corretamente em espanhol?", options: ["canción", "cançión", "canção", "cansión"], a: 0, why: "O português -ção corresponde a -ción, sem cedilha." },
      { q: "Complete: ___ es mi amigo. (ele)", options: ["El", "Ele", "Él", "Lo"], a: 2, why: "O pronome 'ele' é él, com acento; 'el' sem acento é o artigo." },
      { q: "Como se diz 'mas' (contraste) em espanhol?", options: ["más", "pero", "porque", "también"], a: 1, why: "Pero é a conjunção de contraste; más significa mais." },
      { q: "O que significa 'llamar' em 'Te llamo mañana'?", options: ["chegar", "queimar", "convidar", "ligar"], a: 3, why: "Llamar é chamar ou telefonar; convidar é invitar." }
    ]
  }
);
