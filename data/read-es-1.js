window.READINGS = window.READINGS || {};
window.READINGS.es = (window.READINGS.es || []).concat([
  {
    id: "es-r-a1-1", level: "A1", kind: "diálogo", title: "En la cafetería", titlePt: "Na cafeteria",
    lines: [
      { s: "Camarero: ¡Buenos días! ¿Qué desea?", t: "Garçom: Bom dia! O que deseja?" },
      { s: "Laura: Un café con leche, por favor.", t: "Laura: Um café com leite, por favor." },
      { s: "Camarero: ¿Quiere algo para comer?", t: "Garçom: Quer algo para comer?" },
      { s: "Laura: Sí, una tostada con tomate.", t: "Laura: Sim, uma torrada com tomate." },
      { s: "Camarero: ¿Con azúcar o sin azúcar?", t: "Garçom: Com açúcar ou sem açúcar?" },
      { s: "Laura: Sin azúcar, gracias.", t: "Laura: Sem açúcar, obrigada." },
      { s: "Laura: ¿Cuánto es todo?", t: "Laura: Quanto é tudo?" },
      { s: "Camarero: Son tres euros con cincuenta.", t: "Garçom: São três euros e cinquenta." },
      { s: "Laura: Aquí tiene. ¡Hasta luego!", t: "Laura: Aqui está. Até logo!" }
    ],
    words: [
      { w: "camarero", t: "garçom" },
      { w: "leche", t: "leite" },
      { w: "tostada", t: "torrada" },
      { w: "azúcar", t: "açúcar" },
      { w: "¿cuánto es?", t: "quanto é?" },
      { w: "hasta luego", t: "até logo" }
    ],
    quiz: [
      { q: "O que a Laura pede para beber?", options: ["Um chá", "Um suco de laranja", "Um café com leite", "Água"], a: 2, why: "Ela diz: 'Un café con leche, por favor.'" },
      { q: "O que ela pede para comer?", options: ["Uma torrada com tomate", "Um bolo", "Um sanduíche", "Nada"], a: 0, why: "Ela diz: 'Sí, una tostada con tomate.'" },
      { q: "Ela quer açúcar?", options: ["Sim, muito", "Não, sem açúcar", "Só um pouco", "Ela pede adoçante"], a: 1, why: "Ela diz: 'Sin azúcar, gracias.'" },
      { q: "Quanto custa tudo?", options: ["Dois euros", "Cinco euros", "Três euros", "Três euros e cinquenta"], a: 3, why: "O garçom diz: 'Son tres euros con cincuenta.'" }
    ]
  },
  {
    id: "es-r-a1-2", level: "A1", kind: "história", title: "Mi familia", titlePt: "Minha família",
    lines: [
      { s: "Me llamo Pablo y tengo doce años.", t: "Eu me chamo Pablo e tenho doze anos." },
      { s: "Vivo en Sevilla con mi familia.", t: "Moro em Sevilha com a minha família." },
      { s: "Mi padre es cocinero en un restaurante.", t: "Meu pai é cozinheiro em um restaurante." },
      { s: "Mi madre es profesora de música.", t: "Minha mãe é professora de música." },
      { s: "Tengo una hermana pequeña.", t: "Tenho uma irmã pequena." },
      { s: "Se llama Lucía y tiene cinco años.", t: "Ela se chama Lucía e tem cinco anos." },
      { s: "Mi abuela vive con nosotros.", t: "Minha avó mora com a gente." },
      { s: "Ella cuenta historias muy divertidas.", t: "Ela conta histórias muito divertidas." },
      { s: "Los domingos comemos paella en casa.", t: "Aos domingos comemos paella em casa." },
      { s: "Mi familia es pequeña pero muy alegre.", t: "Minha família é pequena, mas muito alegre." }
    ],
    words: [
      { w: "me llamo", t: "eu me chamo" },
      { w: "cocinero", t: "cozinheiro" },
      { w: "hermana", t: "irmã" },
      { w: "abuela", t: "avó" },
      { w: "con nosotros", t: "conosco, com a gente" },
      { w: "los domingos", t: "aos domingos" }
    ],
    quiz: [
      { q: "Onde o Pablo mora?", options: ["Em Madri", "Em Sevilha", "Em Barcelona", "Em Lima"], a: 1, why: "Ele diz: 'Vivo en Sevilla con mi familia.'" },
      { q: "Qual é a profissão da mãe?", options: ["Cozinheira", "Médica", "Motorista", "Professora de música"], a: 3, why: "O texto diz: 'Mi madre es profesora de música.'" },
      { q: "Quantos anos tem a Lucía?", options: ["Cinco", "Doze", "Sete", "Dez"], a: 0, why: "O texto diz: 'Se llama Lucía y tiene cinco años.'" },
      { q: "O que a família come aos domingos?", options: ["Pizza", "Peixe", "Paella", "Tortilla"], a: 2, why: "O texto diz: 'Los domingos comemos paella en casa.'" }
    ]
  },
  {
    id: "es-r-a1-3", level: "A1", kind: "diálogo", title: "¿Dónde está el museo?", titlePt: "Onde fica o museu?",
    lines: [
      { s: "Bruno: Perdone, ¿dónde está el museo?", t: "Bruno: Com licença, onde fica o museu?" },
      { s: "Señora: Está cerca de la plaza Mayor.", t: "Senhora: Fica perto da Plaza Mayor." },
      { s: "Bruno: ¿Está lejos de aquí?", t: "Bruno: É longe daqui?" },
      { s: "Señora: No, está a cinco minutos a pie.", t: "Senhora: Não, fica a cinco minutos a pé." },
      { s: "Señora: Siga todo recto por esta calle.", t: "Senhora: Siga sempre em frente por esta rua." },
      { s: "Señora: Después gire a la derecha.", t: "Senhora: Depois vire à direita." },
      { s: "Bruno: ¿El museo abre hoy?", t: "Bruno: O museu abre hoje?" },
      { s: "Señora: Sí, abre a las diez.", t: "Senhora: Sim, abre às dez." },
      { s: "Bruno: Muchas gracias, señora.", t: "Bruno: Muito obrigado, senhora." },
      { s: "Señora: De nada. ¡Buen viaje!", t: "Senhora: De nada. Boa viagem!" }
    ],
    words: [
      { w: "cerca de", t: "perto de" },
      { w: "lejos", t: "longe" },
      { w: "a pie", t: "a pé" },
      { w: "todo recto", t: "sempre em frente" },
      { w: "calle", t: "rua" },
      { w: "a la derecha", t: "à direita" }
    ],
    quiz: [
      { q: "O que o Bruno procura?", options: ["O museu", "A estação", "Um hotel", "A praça"], a: 0, why: "Ele pergunta: '¿dónde está el museo?'" },
      { q: "A que distância fica o museu?", options: ["A vinte minutos de ônibus", "A uma hora", "A cinco minutos a pé", "A dez minutos de táxi"], a: 2, why: "A senhora diz: 'está a cinco minutos a pie.'" },
      { q: "Para que lado ele deve virar?", options: ["À esquerda", "À direita", "Não deve virar", "Deve voltar"], a: 1, why: "Ela diz: 'Después gire a la derecha.'" },
      { q: "A que horas o museu abre?", options: ["Às oito", "Às nove", "Ao meio-dia", "Às dez"], a: 3, why: "Ela diz: 'Sí, abre a las diez.'" }
    ]
  },
  {
    id: "es-r-a1-4", level: "A1", kind: "história", title: "Un día normal", titlePt: "Um dia normal",
    lines: [
      { s: "Me levanto a las siete de la mañana.", t: "Eu me levanto às sete da manhã." },
      { s: "Me ducho y desayuno pan con mantequilla.", t: "Tomo banho e como pão com manteiga no café da manhã." },
      { s: "Voy al trabajo en metro.", t: "Vou para o trabalho de metrô." },
      { s: "Trabajo en una oficina del centro.", t: "Trabalho em um escritório no centro." },
      { s: "A las dos como con mis compañeros.", t: "Às duas almoço com meus colegas." },
      { s: "Por la tarde hablo con muchos clientes.", t: "À tarde falo com muitos clientes." },
      { s: "Salgo del trabajo a las seis.", t: "Saio do trabalho às seis." },
      { s: "Luego paseo con mi perro.", t: "Depois passeio com meu cachorro." },
      { s: "Ceno a las nueve y media.", t: "Janto às nove e meia." },
      { s: "Me acuesto a las once.", t: "Vou me deitar às onze." }
    ],
    words: [
      { w: "me levanto", t: "eu me levanto" },
      { w: "desayuno", t: "tomo café da manhã / café da manhã" },
      { w: "oficina", t: "escritório" },
      { w: "compañeros", t: "colegas" },
      { w: "perro", t: "cachorro" },
      { w: "me acuesto", t: "eu me deito" }
    ],
    quiz: [
      { q: "Como a pessoa vai para o trabalho?", options: ["De carro", "De ônibus", "A pé", "De metrô"], a: 3, why: "O texto diz: 'Voy al trabajo en metro.'" },
      { q: "Onde ela trabalha?", options: ["Em uma escola", "Em um escritório no centro", "Em um hospital", "Em casa"], a: 1, why: "O texto diz: 'Trabajo en una oficina del centro.'" },
      { q: "A que horas ela almoça?", options: ["Às duas", "Ao meio-dia", "À uma", "Às três"], a: 0, why: "O texto diz: 'A las dos como con mis compañeros.'" },
      { q: "O que ela faz depois do trabalho?", options: ["Vai à academia", "Estuda inglês", "Passeia com o cachorro", "Vai ao cinema"], a: 2, why: "O texto diz: 'Luego paseo con mi perro.'" }
    ]
  },
  {
    id: "es-r-a1-5", level: "A1", kind: "e-mail", title: "Una postal desde México", titlePt: "Um cartão-postal do México",
    lines: [
      { s: "¡Hola, mamá!", t: "Oi, mãe!" },
      { s: "Estoy en Ciudad de México con Sofía.", t: "Estou na Cidade do México com a Sofía." },
      { s: "La ciudad es enorme y muy bonita.", t: "A cidade é enorme e muito bonita." },
      { s: "Hace sol todos los días.", t: "Faz sol todos os dias." },
      { s: "La comida es rica pero muy picante.", t: "A comida é gostosa, mas muito apimentada." },
      { s: "Hoy comemos tacos en el mercado.", t: "Hoje comemos tacos no mercado." },
      { s: "Mañana visitamos las pirámides.", t: "Amanhã visitamos as pirâmides." },
      { s: "La gente aquí es muy amable.", t: "As pessoas aqui são muito gentis." },
      { s: "Te quiero mucho.", t: "Te amo muito." },
      { s: "Un beso, Diego.", t: "Um beijo, Diego." }
    ],
    words: [
      { w: "hace sol", t: "faz sol" },
      { w: "rica", t: "gostosa" },
      { w: "picante", t: "apimentada, picante" },
      { w: "mañana", t: "amanhã" },
      { w: "la gente", t: "as pessoas" },
      { w: "amable", t: "gentil, amável" }
    ],
    quiz: [
      { q: "Com quem o Diego está no México?", options: ["Com a mãe", "Sozinho", "Com a Sofía", "Com o pai"], a: 2, why: "Ele escreve: 'Estoy en Ciudad de México con Sofía.'" },
      { q: "Como é a comida?", options: ["Gostosa, mas muito apimentada", "Sem graça", "Cara", "Muito doce"], a: 0, why: "Ele escreve: 'La comida es rica pero muy picante.'" },
      { q: "O que eles vão visitar amanhã?", options: ["O mercado", "A praia", "Um museu", "As pirâmides"], a: 3, why: "Ele escreve: 'Mañana visitamos las pirámides.'" },
      { q: "Como são as pessoas, segundo o Diego?", options: ["Sérias", "Muito gentis", "Apressadas", "Tímidas"], a: 1, why: "Ele escreve: 'La gente aquí es muy amable.'" }
    ]
  },
  {
    id: "es-r-a1-6", level: "A1", kind: "diálogo", title: "En el mercado", titlePt: "No mercado",
    lines: [
      { s: "Vendedor: ¡Hola! ¿Qué le pongo?", t: "Vendedor: Olá! O que vai querer?" },
      { s: "Marta: Quiero un kilo de naranjas.", t: "Marta: Quero um quilo de laranjas." },
      { s: "Vendedor: Muy bien. ¿Algo más?", t: "Vendedor: Muito bem. Mais alguma coisa?" },
      { s: "Marta: ¿Tiene fresas?", t: "Marta: Tem morangos?" },
      { s: "Vendedor: Sí, son muy dulces.", t: "Vendedor: Sim, estão muito doces." },
      { s: "Marta: ¿Cuánto cuestan?", t: "Marta: Quanto custam?" },
      { s: "Vendedor: Dos euros la caja.", t: "Vendedor: Dois euros a caixa." },
      { s: "Marta: Vale, quiero dos cajas.", t: "Marta: Tá bom, quero duas caixas." },
      { s: "Vendedor: Son seis euros en total.", t: "Vendedor: São seis euros no total." },
      { s: "Marta: Aquí tiene. ¡Gracias!", t: "Marta: Aqui está. Obrigada!" }
    ],
    words: [
      { w: "naranjas", t: "laranjas" },
      { w: "¿algo más?", t: "mais alguma coisa?" },
      { w: "fresas", t: "morangos" },
      { w: "dulces", t: "doces" },
      { w: "caja", t: "caixa" },
      { w: "vale", t: "tá bom, combinado (Espanha)" }
    ],
    quiz: [
      { q: "Quanto de laranja a Marta quer?", options: ["Meio quilo", "Um quilo", "Dois quilos", "Três laranjas"], a: 1, why: "Ela diz: 'Quiero un kilo de naranjas.'" },
      { q: "Como estão os morangos?", options: ["Verdes", "Caros", "Muito doces", "Em falta"], a: 2, why: "O vendedor diz: 'Sí, son muy dulces.'" },
      { q: "Quantas caixas de morango ela compra?", options: ["Uma", "Três", "Nenhuma", "Duas"], a: 3, why: "Ela diz: 'Vale, quiero dos cajas.'" },
      { q: "Quanto ela paga no total?", options: ["Seis euros", "Dois euros", "Quatro euros", "Dez euros"], a: 0, why: "O vendedor diz: 'Son seis euros en total.'" }
    ]
  },
  {
    id: "es-r-a2-1", level: "A2", kind: "história", title: "El tren equivocado", titlePt: "O trem errado",
    lines: [
      { s: "El sábado pasado quise visitar a mi tía en Toledo.", t: "No sábado passado eu quis visitar minha tia em Toledo." },
      { s: "Llegué a la estación de Madrid con mucha prisa.", t: "Cheguei à estação de Madri com muita pressa." },
      { s: "Compré el billete y corrí hasta el andén.", t: "Comprei a passagem e corri até a plataforma." },
      { s: "Subí al tren un minuto antes de la salida.", t: "Subi no trem um minuto antes da partida." },
      { s: "Me senté, cerré los ojos y me dormí enseguida.", t: "Sentei, fechei os olhos e dormi logo em seguida." },
      { s: "Cuando me desperté, vi el mar por la ventana.", t: "Quando acordei, vi o mar pela janela." },
      { s: "¡Pero en Toledo no hay mar!", t: "Mas em Toledo não tem mar!" },
      { s: "Le pregunté a un señor y él se rio.", t: "Perguntei a um senhor e ele riu." },
      { s: "\"Este tren va a Valencia\", me dijo.", t: "\"Este trem vai para Valência\", ele me disse." },
      { s: "Llamé a mi tía y le expliqué todo.", t: "Liguei para minha tia e expliquei tudo." },
      { s: "Ella me contestó: \"Pues cómete una paella y vuelve mañana\".", t: "Ela me respondeu: \"Então coma uma paella e volte amanhã\"." },
      { s: "Fue el mejor error de mi vida.", t: "Foi o melhor erro da minha vida." }
    ],
    words: [
      { w: "prisa", t: "pressa" },
      { w: "billete", t: "passagem, bilhete" },
      { w: "andén", t: "plataforma (de trem)" },
      { w: "enseguida", t: "logo em seguida" },
      { w: "me desperté", t: "acordei" },
      { w: "se rio", t: "riu" }
    ],
    quiz: [
      { q: "Aonde o narrador queria ir?", options: ["A Valência", "A Madri", "A Sevilha", "A Toledo"], a: 3, why: "Ele diz: 'quise visitar a mi tía en Toledo.'" },
      { q: "O que ele fez logo depois de se sentar no trem?", options: ["Dormiu", "Leu um livro", "Ligou para a tia", "Comeu"], a: 0, why: "Ele diz: 'cerré los ojos y me dormí enseguida.'" },
      { q: "Como ele percebeu que estava no trem errado?", options: ["O fiscal avisou", "Viu o mar pela janela", "Leu uma placa", "A tia ligou"], a: 1, why: "Ele diz: 'vi el mar por la ventana. ¡Pero en Toledo no hay mar!'" },
      { q: "O que a tia sugeriu?", options: ["Que ele voltasse imediatamente", "Que ele pegasse um táxi", "Que ele comesse uma paella e voltasse no dia seguinte", "Que ele nunca mais viajasse"], a: 2, why: "Ela diz: 'Pues cómete una paella y vuelve mañana.'" }
    ]
  },
  {
    id: "es-r-a2-2", level: "A2", kind: "diálogo", title: "En la recepción del hotel", titlePt: "Na recepção do hotel",
    lines: [
      { s: "Recepcionista: Buenas tardes. ¿En qué puedo ayudarle?", t: "Recepcionista: Boa tarde. Em que posso ajudá-la?" },
      { s: "Carla: Tengo una reserva a nombre de Carla Souza.", t: "Carla: Tenho uma reserva em nome de Carla Souza." },
      { s: "Recepcionista: Sí, una habitación doble para cuatro noches.", t: "Recepcionista: Sim, um quarto duplo por quatro noites." },
      { s: "Carla: Exacto. ¿El desayuno está incluido?", t: "Carla: Exato. O café da manhã está incluído?" },
      { s: "Recepcionista: Sí, se sirve de siete a diez y media.", t: "Recepcionista: Sim, é servido das sete às dez e meia." },
      { s: "Carla: Perfecto. ¿La habitación tiene aire acondicionado?", t: "Carla: Perfeito. O quarto tem ar-condicionado?" },
      { s: "Recepcionista: Claro, y también tiene un balcón pequeño.", t: "Recepcionista: Claro, e também tem uma varandinha." },
      { s: "Carla: ¡Qué bien! ¿Hay una farmacia por aquí cerca?", t: "Carla: Que bom! Tem uma farmácia aqui perto?" },
      { s: "Recepcionista: Hay una en la esquina, al lado del banco.", t: "Recepcionista: Tem uma na esquina, ao lado do banco." },
      { s: "Recepcionista: Su habitación es la 305, en el tercer piso.", t: "Recepcionista: Seu quarto é o 305, no terceiro andar." },
      { s: "Carla: Gracias. ¿Dónde está el ascensor?", t: "Carla: Obrigada. Onde fica o elevador?" },
      { s: "Recepcionista: Al fondo del pasillo, a la izquierda.", t: "Recepcionista: No fim do corredor, à esquerda." }
    ],
    words: [
      { w: "habitación", t: "quarto" },
      { w: "a nombre de", t: "em nome de" },
      { w: "esquina", t: "esquina" },
      { w: "piso", t: "andar" },
      { w: "ascensor", t: "elevador" },
      { w: "pasillo", t: "corredor" }
    ],
    quiz: [
      { q: "Por quantas noites é a reserva?", options: ["Duas", "Três", "Quatro", "Cinco"], a: 2, why: "A recepcionista diz: 'una habitación doble para cuatro noches.'" },
      { q: "Até que horas o café da manhã é servido?", options: ["Até as dez e meia", "Até as nove", "Até as sete", "Até o meio-dia"], a: 0, why: "Ela diz: 'se sirve de siete a diez y media.'" },
      { q: "Onde fica a farmácia?", options: ["Dentro do hotel", "Em frente à praça", "Longe, no centro", "Na esquina, ao lado do banco"], a: 3, why: "Ela diz: 'Hay una en la esquina, al lado del banco.'" },
      { q: "Em que andar fica o quarto?", options: ["No primeiro", "No terceiro", "No quinto", "No térreo"], a: 1, why: "Ela diz: 'Su habitación es la 305, en el tercer piso.'" }
    ]
  },
  {
    id: "es-r-a2-3", level: "A2", kind: "e-mail", title: "Mi nueva vida en Buenos Aires", titlePt: "Minha nova vida em Buenos Aires",
    lines: [
      { s: "Querida Fernanda: ¿cómo estás?", t: "Querida Fernanda: como você está?" },
      { s: "Ya llevo un mes viviendo en Buenos Aires.", t: "Já faz um mês que estou morando em Buenos Aires." },
      { s: "Al principio fue difícil porque no conocía a nadie.", t: "No começo foi difícil porque eu não conhecia ninguém." },
      { s: "Ahora tengo dos amigas argentinas en la clase de español.", t: "Agora tenho duas amigas argentinas na aula de espanhol." },
      { s: "Vivo en un piso pequeño cerca del barrio de San Telmo.", t: "Moro em um apartamento pequeno perto do bairro de San Telmo." },
      { s: "Los domingos hay un mercado de antigüedades precioso.", t: "Aos domingos tem uma feira de antiguidades linda." },
      { s: "Aquí la gente cena muy tarde, a las diez de la noche.", t: "Aqui as pessoas jantam muito tarde, às dez da noite." },
      { s: "Ya probé el mate, pero todavía no me gusta mucho.", t: "Já provei o mate, mas ainda não gosto muito." },
      { s: "La semana pasada fui a una clase de tango y fue muy divertido.", t: "Na semana passada fui a uma aula de tango e foi muito divertido." },
      { s: "Bailo fatal, pero el profesor tiene mucha paciencia.", t: "Danço muito mal, mas o professor tem muita paciência." },
      { s: "¿Cuándo vienes a visitarme?", t: "Quando você vem me visitar?" },
      { s: "Un abrazo fuerte, Beatriz.", t: "Um abraço forte, Beatriz." }
    ],
    words: [
      { w: "llevo un mes", t: "faz um mês que estou" },
      { w: "al principio", t: "no começo" },
      { w: "nadie", t: "ninguém" },
      { w: "barrio", t: "bairro" },
      { w: "todavía", t: "ainda" },
      { w: "fatal", t: "muito mal, pessimamente" }
    ],
    quiz: [
      { q: "Há quanto tempo a Beatriz mora em Buenos Aires?", options: ["Uma semana", "Um mês", "Um ano", "Seis meses"], a: 1, why: "Ela escreve: 'Ya llevo un mes viviendo en Buenos Aires.'" },
      { q: "Por que foi difícil no começo?", options: ["Porque fazia frio", "Porque não tinha dinheiro", "Porque não entendia a língua", "Porque não conhecia ninguém"], a: 3, why: "Ela escreve: 'fue difícil porque no conocía a nadie.'" },
      { q: "O que ela acha do mate?", options: ["Ainda não gosta muito", "Adora", "Nunca provou", "Acha muito doce"], a: 0, why: "Ela escreve: 'Ya probé el mate, pero todavía no me gusta mucho.'" },
      { q: "Como ela dança tango?", options: ["Muito bem", "Como profissional", "Muito mal", "Ela não dança"], a: 2, why: "Ela escreve: 'Bailo fatal, pero el profesor tiene mucha paciencia.'" }
    ]
  },
  {
    id: "es-r-a2-4", level: "A2", kind: "artigo", title: "La siesta: ¿mito o realidad?", titlePt: "A sesta: mito ou realidade?",
    lines: [
      { s: "Muchos extranjeros piensan que todos los españoles duermen la siesta.", t: "Muitos estrangeiros pensam que todos os espanhóis fazem a sesta." },
      { s: "La verdad es un poco diferente.", t: "A verdade é um pouco diferente." },
      { s: "Hoy la mayoría de los españoles no tiene tiempo para dormir después de comer.", t: "Hoje a maioria dos espanhóis não tem tempo para dormir depois de almoçar." },
      { s: "En las ciudades grandes, la gente trabaja lejos de casa.", t: "Nas cidades grandes, as pessoas trabalham longe de casa." },
      { s: "Sin embargo, en los pueblos pequeños la tradición sigue viva.", t: "No entanto, nos povoados pequenos a tradição continua viva." },
      { s: "Allí muchas tiendas cierran de dos a cinco de la tarde.", t: "Lá muitas lojas fecham das duas às cinco da tarde." },
      { s: "En verano hace tanto calor que es difícil estar en la calle.", t: "No verão faz tanto calor que é difícil ficar na rua." },
      { s: "Por eso la gente descansa en casa y sale más tarde.", t: "Por isso as pessoas descansam em casa e saem mais tarde." },
      { s: "Los médicos dicen que una siesta corta es buena para la salud.", t: "Os médicos dizem que uma sesta curta faz bem à saúde." },
      { s: "Lo ideal es dormir solo veinte minutos.", t: "O ideal é dormir só vinte minutos." },
      { s: "Si duermes más, te levantas más cansado que antes.", t: "Se você dorme mais, levanta mais cansado do que antes." }
    ],
    words: [
      { w: "extranjeros", t: "estrangeiros" },
      { w: "sin embargo", t: "no entanto" },
      { w: "pueblos", t: "povoados, cidadezinhas" },
      { w: "tiendas", t: "lojas" },
      { w: "por eso", t: "por isso" },
      { w: "salud", t: "saúde" }
    ],
    quiz: [
      { q: "O que muitos estrangeiros pensam?", options: ["Que todos os espanhóis fazem a sesta", "Que os espanhóis não dormem", "Que a sesta é proibida", "Que a sesta dura a tarde toda"], a: 0, why: "O texto diz: 'Muchos extranjeros piensan que todos los españoles duermen la siesta.'" },
      { q: "Por que a maioria não faz a sesta hoje?", options: ["Porque os médicos proíbem", "Porque não gostam", "Porque não tem tempo e trabalha longe de casa", "Porque faz frio"], a: 2, why: "O texto diz: 'no tiene tiempo para dormir después de comer' e 'la gente trabaja lejos de casa.'" },
      { q: "Onde a tradição continua viva?", options: ["Nas cidades grandes", "Nos povoados pequenos", "Só no norte", "Em lugar nenhum"], a: 1, why: "O texto diz: 'en los pueblos pequeños la tradición sigue viva.'" },
      { q: "Quanto tempo deve durar a sesta ideal?", options: ["Duas horas", "Uma hora", "Cinco minutos", "Vinte minutos"], a: 3, why: "O texto diz: 'Lo ideal es dormir solo veinte minutos.'" }
    ]
  },
  {
    id: "es-r-a2-5", level: "A2", kind: "história", title: "El paraguas amarillo", titlePt: "O guarda-chuva amarelo",
    lines: [
      { s: "Aquella mañana llovía mucho en Bogotá.", t: "Naquela manhã chovia muito em Bogotá." },
      { s: "Andrés salió de casa sin paraguas, como siempre.", t: "Andrés saiu de casa sem guarda-chuva, como sempre." },
      { s: "En la parada del autobús, una chica le ofreció un lugar bajo su paraguas amarillo.", t: "No ponto de ônibus, uma moça lhe ofereceu um lugar embaixo do guarda-chuva amarelo dela." },
      { s: "Hablaron de la lluvia, del tráfico y de sus trabajos.", t: "Conversaram sobre a chuva, o trânsito e seus trabalhos." },
      { s: "Ella se llamaba Valentina y era enfermera.", t: "Ela se chamava Valentina e era enfermeira." },
      { s: "Cuando llegó el autobús de Andrés, ella le dio el paraguas.", t: "Quando o ônibus do Andrés chegou, ela lhe deu o guarda-chuva." },
      { s: "\"Yo trabajo aquí al lado; me lo devuelves otro día\", dijo.", t: "\"Eu trabalho aqui do lado; você me devolve outro dia\", disse." },
      { s: "Pero Andrés olvidó preguntarle su número de teléfono.", t: "Mas Andrés esqueceu de pedir o número de telefone dela." },
      { s: "Durante dos semanas volvió a la misma parada a la misma hora.", t: "Durante duas semanas ele voltou ao mesmo ponto na mesma hora." },
      { s: "Por fin, un viernes de sol, la vio otra vez.", t: "Finalmente, numa sexta-feira de sol, ele a viu de novo." },
      { s: "\"Hoy no llueve, pero aquí tienes tu paraguas\", dijo él.", t: "\"Hoje não está chovendo, mas aqui está o seu guarda-chuva\", disse ele." },
      { s: "Ella sonrió y lo invitó a tomar un café.", t: "Ela sorriu e o convidou para tomar um café." }
    ],
    words: [
      { w: "paraguas", t: "guarda-chuva" },
      { w: "llovía", t: "chovia" },
      { w: "parada del autobús", t: "ponto de ônibus" },
      { w: "enfermera", t: "enfermeira" },
      { w: "me lo devuelves", t: "você me devolve" },
      { w: "por fin", t: "finalmente" }
    ],
    quiz: [
      { q: "O que a moça ofereceu ao Andrés no ponto de ônibus?", options: ["Um café", "Uma carona", "Um lugar embaixo do guarda-chuva", "Um casaco"], a: 2, why: "O texto diz: 'una chica le ofreció un lugar bajo su paraguas amarillo.'" },
      { q: "Qual é a profissão da Valentina?", options: ["Professora", "Enfermeira", "Motorista", "Médica"], a: 1, why: "O texto diz: 'Ella se llamaba Valentina y era enfermera.'" },
      { q: "O que o Andrés esqueceu de fazer?", options: ["Pedir o telefone dela", "Agradecer", "Pagar o ônibus", "Devolver o guarda-chuva na hora"], a: 0, why: "O texto diz: 'Andrés olvidó preguntarle su número de teléfono.'" },
      { q: "Como a história termina?", options: ["Ele perde o guarda-chuva", "Ela se muda de cidade", "Ele nunca mais a vê", "Ela o convida para tomar um café"], a: 3, why: "O texto diz: 'Ella sonrió y lo invitó a tomar un café.'" }
    ]
  },
  {
    id: "es-r-a2-6", level: "A2", kind: "diálogo", title: "En el médico", titlePt: "No médico",
    lines: [
      { s: "Doctora: Buenos días. ¿Qué le pasa?", t: "Doutora: Bom dia. O que o senhor está sentindo?" },
      { s: "Rafael: Me duele mucho la garganta desde el lunes.", t: "Rafael: Minha garganta dói muito desde segunda-feira." },
      { s: "Doctora: ¿Ha tenido fiebre?", t: "Doutora: O senhor teve febre?" },
      { s: "Rafael: Sí, anoche tuve treinta y ocho y medio.", t: "Rafael: Sim, ontem à noite tive trinta e oito e meio." },
      { s: "Doctora: ¿También tiene tos?", t: "Doutora: Também está com tosse?" },
      { s: "Rafael: Un poco, sobre todo por la noche.", t: "Rafael: Um pouco, principalmente à noite." },
      { s: "Doctora: Abra la boca, por favor... Sí, está muy roja.", t: "Doutora: Abra a boca, por favor... Sim, está muito vermelha." },
      { s: "Doctora: Tiene que tomar estas pastillas tres veces al día.", t: "Doutora: O senhor tem de tomar estes comprimidos três vezes ao dia." },
      { s: "Rafael: ¿Puedo ir a trabajar mañana?", t: "Rafael: Posso ir trabalhar amanhã?" },
      { s: "Doctora: No, es mejor quedarse en casa dos días y beber mucha agua.", t: "Doutora: Não, é melhor ficar em casa dois dias e beber muita água." },
      { s: "Rafael: De acuerdo. Mi jefe no va a estar contento.", t: "Rafael: Está bem. Meu chefe não vai ficar contente." },
      { s: "Doctora: Su jefe tampoco quiere su gripe, créame.", t: "Doutora: Seu chefe também não quer a sua gripe, acredite." }
    ],
    words: [
      { w: "me duele", t: "dói-me, está doendo" },
      { w: "garganta", t: "garganta" },
      { w: "fiebre", t: "febre" },
      { w: "tos", t: "tosse" },
      { w: "pastillas", t: "comprimidos" },
      { w: "jefe", t: "chefe" }
    ],
    quiz: [
      { q: "O que dói no Rafael?", options: ["A garganta", "A cabeça", "As costas", "O estômago"], a: 0, why: "Ele diz: 'Me duele mucho la garganta desde el lunes.'" },
      { q: "Quando ele tem mais tosse?", options: ["De manhã", "Depois de comer", "O dia todo", "À noite"], a: 3, why: "Ele diz: 'Un poco, sobre todo por la noche.'" },
      { q: "Quantas vezes por dia ele deve tomar os comprimidos?", options: ["Uma", "Duas", "Três", "Quatro"], a: 2, why: "A doutora diz: 'tomar estas pastillas tres veces al día.'" },
      { q: "O que a doutora recomenda?", options: ["Ir trabalhar normalmente", "Ficar dois dias em casa e beber muita água", "Fazer exercícios", "Ir ao hospital"], a: 1, why: "Ela diz: 'es mejor quedarse en casa dos días y beber mucha agua.'" }
    ]
  }
]);
