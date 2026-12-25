window.COURSE_DATA = window.COURSE_DATA || {};
window.COURSE_DATA.es = window.COURSE_DATA.es || {};
window.COURSE_DATA.es.A2 = {
  title: "Básico",
  goal: "Ao terminar, você consegue contar fatos do passado, fazer planos, comparar, comprar, viajar e falar de gostos e de saúde em situações do dia a dia.",
  units: [
    {
      id: "es-a2-1",
      title: "Gostos e tempo livre",
      desc: "Dizer do que você gosta com gustar e concordar ou discordar dos gostos dos outros.",
      vocab: [
        { w: "gustar", t: "gostar (agradar)", ex: "Me gusta el cine español.", ext: "Gosto do cinema espanhol." },
        { w: "encantar", t: "adorar", ex: "Me encanta bailar salsa.", ext: "Adoro dançar salsa." },
        { w: "el ocio", t: "o lazer", ex: "Tengo poco tiempo de ocio.", ext: "Tenho pouco tempo de lazer." },
        { w: "la película", t: "o filme", ex: "Vemos una película esta noche.", ext: "Vamos ver um filme hoje à noite." },
        { w: "la canción", t: "a canção, a música", ex: "Esta canción es muy famosa.", ext: "Esta música é muito famosa." },
        { w: "bailar", t: "dançar", ex: "No sé bailar tango.", ext: "Não sei dançar tango." },
        { w: "nadar", t: "nadar", ex: "Nado en la piscina los martes.", ext: "Nado na piscina às terças." },
        { w: "el fútbol", t: "o futebol", ex: "Juego al fútbol con mis amigos.", ext: "Jogo futebol com meus amigos." },
        { w: "leer", t: "ler", ex: "Leo antes de dormir.", ext: "Leio antes de dormir." },
        { w: "el fin de semana", t: "o fim de semana", ex: "El fin de semana voy al campo.", ext: "No fim de semana vou para o campo." },
        { w: "divertido", t: "divertido", ex: "El juego es muy divertido.", ext: "O jogo é muito divertido." },
        { w: "aburrido", t: "chato, entediante; entediado", ex: "La clase es aburrida.", ext: "A aula é chata." },
        { w: "el rato", t: "o momento, um tempinho (falso amigo: não é o animal)", ex: "Voy a descansar un rato.", ext: "Vou descansar um pouquinho." },
        { w: "salir", t: "sair", ex: "Salgo con mis amigos los viernes.", ext: "Saio com meus amigos às sextas." }
      ],
      grammar: [
        { title: "O verbo gustar",
          explain: "Gustar funciona como 'agradar': a coisa de que se gosta é o sujeito, e a pessoa é indicada pelos pronomes me, te, le, nos, os, les. Usa-se 'gusta' com substantivo singular ou infinitivo e 'gustan' com plural: 'Me gusta el café', 'Me gustan los gatos'. O substantivo leva artigo e não se usa a preposição 'de'. Erro típico de brasileiros: 'Yo gusto de café' ou 'Me gusto el café'. Para enfatizar ou esclarecer, acrescenta-se 'a mí, a ti, a él': 'A Juan le gusta leer'. Encantar, interesar e molestar funcionam do mesmo modo.",
          examples: [
            { s: "Me gusta la música brasileña.", t: "Gosto da música brasileira." },
            { s: "¿Te gustan las películas de terror?", t: "Você gosta de filmes de terror?" },
            { s: "A mi hermana le encanta nadar.", t: "Minha irmã adora nadar." },
            { s: "No nos gusta nada el frío.", t: "Não gostamos nem um pouco do frio." }
          ]
        },
        { title: "También, tampoco, a mí sí, a mí no",
          explain: "Para concordar com uma frase afirmativa usa-se también; com uma negativa, tampoco (também não). Com gustar, a resposta leva 'a mí': 'A mí también', 'A mí tampoco'. Para discordar: 'A mí no' (depois de afirmativa) e 'A mí sí' (depois de negativa). Com verbos normais usa-se yo: 'Yo también', 'Yo tampoco'. Erro típico: dizer 'también no' em vez de 'tampoco', ou responder 'Yo también' a 'Me gusta'.",
          examples: [
            { s: "—Me gusta el fútbol. —A mí también.", t: "— Gosto de futebol. — Eu também." },
            { s: "—No me gusta bailar. —A mí tampoco.", t: "— Não gosto de dançar. — Eu também não." },
            { s: "—No me gusta el pescado. —A mí sí.", t: "— Não gosto de peixe. — Eu gosto." },
            { s: "—Vivo en Lima. —Yo también.", t: "— Moro em Lima. — Eu também." }
          ]
        }
      ],
      phrases: [
        { s: "¿Qué te gusta hacer en tu tiempo libre?", t: "O que você gosta de fazer no seu tempo livre?" },
        { s: "Me encanta ir al cine.", t: "Adoro ir ao cinema." },
        { s: "No me gusta nada madrugar.", t: "Não gosto nem um pouco de acordar cedo." },
        { s: "¿Quedamos el sábado?", t: "Vamos marcar no sábado?" },
        { s: "Prefiero quedarme en casa.", t: "Prefiro ficar em casa." },
        { s: "¡Qué divertido!", t: "Que divertido!" }
      ],
      quiz: [
        { q: "Complete: Me ___ los perros.", options: ["gusta", "gusto", "gustan", "gustas"], a: 2, why: "O sujeito 'los perros' é plural: gustan." },
        { q: "Qual frase está correta?", options: ["Yo gusto de café.", "Me gusta el café.", "Me gusto café.", "Yo me gusta de café."], a: 1, why: "Gustar: pronome + gusta + artigo + substantivo, sem 'de'." },
        { q: "Responda concordando: —No me gusta el frío. — ___", options: ["A mí también.", "Yo también.", "A mí sí.", "A mí tampoco."], a: 3, why: "Concordância com negativa e verbo gustar: A mí tampoco." },
        { q: "Complete: A Pedro ___ encanta leer.", options: ["le", "se", "lo", "les"], a: 0, why: "Terceira pessoa do singular: le." },
        { q: "O que significa 'un rato'?", options: ["um rato", "um tempinho", "um erro", "um amigo"], a: 1, why: "Rato é um período curto de tempo; o animal é 'ratón'." },
        { q: "Complete: Nos ___ bailar y cantar.", options: ["gustan", "gustamos", "gusta", "gustáis"], a: 2, why: "Com infinitivos, mesmo vários, usa-se o singular: gusta." }
      ]
    },
    {
      id: "es-a2-2",
      title: "Contar o passado: pretérito indefinido",
      desc: "Narrar fatos concluídos e biografias com o pretérito indefinido regular e irregular.",
      vocab: [
        { w: "ayer", t: "ontem", ex: "Ayer trabajé hasta tarde.", ext: "Ontem trabalhei até tarde." },
        { w: "anoche", t: "ontem à noite", ex: "Anoche cené con mis padres.", ext: "Ontem à noite jantei com meus pais." },
        { w: "la semana pasada", t: "a semana passada", ex: "La semana pasada fui a Lima.", ext: "Na semana passada fui a Lima." },
        { w: "nacer", t: "nascer", ex: "Nací en Recife en 1995.", ext: "Nasci no Recife em 1995." },
        { w: "conocer", t: "conhecer", ex: "Conocí a mi mujer en la universidad.", ext: "Conheci minha esposa na universidade." },
        { w: "casarse", t: "casar-se", ex: "Se casaron en mayo.", ext: "Eles se casaram em maio." },
        { w: "empezar", t: "começar", ex: "Empecé a estudiar español en enero.", ext: "Comecei a estudar espanhol em janeiro." },
        { w: "terminar", t: "terminar", ex: "Terminó la carrera hace dos años.", ext: "Ele terminou a faculdade há dois anos." },
        { w: "el recuerdo", t: "a lembrança", ex: "Tengo buenos recuerdos de ese viaje.", ext: "Tenho boas lembranças dessa viagem." },
        { w: "la vida", t: "a vida", ex: "Vivió toda su vida en México.", ext: "Ele viveu a vida toda no México." },
        { w: "la escuela", t: "a escola", ex: "Fui a una escuela pública.", ext: "Frequentei uma escola pública." },
        { w: "la universidad", t: "a universidade", ex: "Estudió Medicina en la universidad.", ext: "Ela estudou Medicina na universidade." },
        { w: "ganar", t: "ganhar, vencer", ex: "Mi equipo ganó el partido.", ext: "Meu time ganhou o jogo." },
        { w: "perder", t: "perder", ex: "Perdí las llaves ayer.", ext: "Perdi as chaves ontem." }
      ],
      grammar: [
        { title: "Pretérito indefinido: verbos regulares",
          explain: "É o equivalente ao pretérito perfeito do português ('falei, comi') e narra ações concluídas em um momento passado. Verbos em -ar: hablé, hablaste, habló, hablamos, hablasteis, hablaron. Verbos em -er e -ir: comí, comiste, comió, comimos, comisteis, comieron. O acento é essencial: 'hablo' (eu falo) é diferente de 'habló' (ele falou). Erro típico: usar as terminações do português ('yo hablei', 'él comeu'). Marcadores comuns: ayer, anoche, el año pasado, hace dos días, en 2010.",
          examples: [
            { s: "Ayer hablé con mi jefe.", t: "Ontem falei com meu chefe." },
            { s: "Comieron paella el domingo.", t: "Eles comeram paella no domingo." },
            { s: "¿Dónde viviste de niño?", t: "Onde você morou quando criança?" },
            { s: "Ellos llegaron hace una hora.", t: "Eles chegaram há uma hora." }
          ]
        },
        { title: "Pretérito indefinido: irregulares mais usados",
          explain: "Ser e ir têm a mesma forma: fui, fuiste, fue, fuimos, fuisteis, fueron. Outros verbos têm raiz irregular e terminações sem acento (-e, -iste, -o, -imos, -isteis, -ieron): tener → tuve, estar → estuve, hacer → hice (él hizo), poder → pude, venir → vine, decir → dije (ellos dijeron). Erro típico de brasileiros: 'yo fue' e 'él fui', invertendo as pessoas — em espanhol é 'yo fui' e 'él fue'. Também é erro acentuar: 'tuvé', 'hizó'.",
          examples: [
            { s: "Fui al médico y él fue muy amable.", t: "Fui ao médico e ele foi muito gentil." },
            { s: "Tuvimos un problema con el coche.", t: "Tivemos um problema com o carro." },
            { s: "¿Qué hiciste el sábado?", t: "O que você fez no sábado?" },
            { s: "Me dijeron la verdad.", t: "Eles me disseram a verdade." }
          ]
        }
      ],
      phrases: [
        { s: "¿Qué hiciste ayer?", t: "O que você fez ontem?" },
        { s: "Nací en Brasil.", t: "Nasci no Brasil." },
        { s: "Hace dos años empecé a trabajar aquí.", t: "Há dois anos comecei a trabalhar aqui." },
        { s: "Lo pasé muy bien.", t: "Eu me diverti muito." },
        { s: "¿Cuándo llegaste?", t: "Quando você chegou?" },
        { s: "No pude ir a la fiesta.", t: "Não pude ir à festa." }
      ],
      quiz: [
        { q: "Complete: Ayer yo ___ con Marta. (hablar)", options: ["hablo", "habló", "hablé", "hablei"], a: 2, why: "Primeira pessoa do indefinido de -ar: hablé." },
        { q: "Complete: Él ___ al cine anoche. (ir)", options: ["fue", "fui", "iba", "fuiste"], a: 0, why: "Terceira pessoa de ir: fue. 'Fui' é a forma de yo." },
        { q: "Complete: Nosotros ___ una fiesta. (hacer)", options: ["hacimos", "hicimos", "hizimos", "hacemos"], a: 1, why: "Hacer tem raiz irregular hic-: hicimos." },
        { q: "Complete: Ellos ___ la verdad. (decir)", options: ["dicieron", "dijieron", "decieron", "dijeron"], a: 3, why: "Decir: dijeron, sem o 'i' de -ieron." },
        { q: "Qual é a tradução de 'anoche'?", options: ["hoje à noite", "ontem à noite", "anteontem", "amanhã à noite"], a: 1, why: "Anoche é ontem à noite." },
        { q: "Complete: Mi abuela ___ en 1940. (nacer)", options: ["nació", "nací", "nace", "naciste"], a: 0, why: "Terceira pessoa do indefinido de -er: nació." }
      ]
    },
    {
      id: "es-a2-3",
      title: "Viagens e experiências",
      desc: "Organizar uma viagem e escolher entre pretérito perfecto e indefinido; falar de planos com ir a.",
      vocab: [
        { w: "el billete", t: "a passagem, o bilhete (Am. Lat.: el boleto, el pasaje)", ex: "Compré el billete de avión por internet.", ext: "Comprei a passagem de avião pela internet." },
        { w: "el equipaje", t: "a bagagem", ex: "Solo llevo equipaje de mano.", ext: "Só levo bagagem de mão." },
        { w: "la maleta", t: "a mala", ex: "Mi maleta pesa veinte kilos.", ext: "Minha mala pesa vinte quilos." },
        { w: "el vuelo", t: "o voo", ex: "El vuelo sale a las seis.", ext: "O voo sai às seis." },
        { w: "el andén", t: "a plataforma (de trem)", ex: "El tren sale del andén tres.", ext: "O trem sai da plataforma três." },
        { w: "el alojamiento", t: "a hospedagem", ex: "Busco alojamiento barato.", ext: "Procuro hospedagem barata." },
        { w: "la reserva", t: "a reserva", ex: "Tengo una reserva a nombre de Silva.", ext: "Tenho uma reserva em nome de Silva." },
        { w: "el pasaporte", t: "o passaporte", ex: "No encuentro mi pasaporte.", ext: "Não encontro meu passaporte." },
        { w: "la aduana", t: "a alfândega", ex: "Pasamos la aduana sin problemas.", ext: "Passamos pela alfândega sem problemas." },
        { w: "el retraso", t: "o atraso", ex: "El tren lleva una hora de retraso.", ext: "O trem está com uma hora de atraso." },
        { w: "alquilar", t: "alugar", ex: "Vamos a alquilar un coche.", ext: "Vamos alugar um carro." },
        { w: "la playa", t: "a praia", ex: "Pasamos el día en la playa.", ext: "Passamos o dia na praia." },
        { w: "el viaje", t: "a viagem", ex: "El viaje fue muy largo.", ext: "A viagem foi muito longa." },
        { w: "todavía", t: "ainda (falso amigo: não é todavia)", ex: "Todavía no he visitado Perú.", ext: "Ainda não visitei o Peru." }
      ],
      grammar: [
        { title: "Pretérito perfecto e a diferença para o indefinido",
          explain: "O pretérito perfecto se forma com haber (he, has, ha, hemos, habéis, han) + particípio (-ado, -ido): 'he viajado'. Na Espanha, usa-se para ações em um período ainda não terminado (hoy, esta semana, este año) e para experiências (alguna vez, nunca, ya, todavía no); o indefinido fica para períodos encerrados (ayer, el año pasado). Na América Latina prefere-se o indefinido em quase todos os casos: 'Hoy comí'. Erro típico: usar 'tener' como auxiliar ('tengo viajado') ou interpretar 'he viajado' como 'tenho viajado' — significa simplesmente 'viajei'. Particípios irregulares: hecho, dicho, visto, escrito, puesto, vuelto, abierto.",
          examples: [
            { s: "Esta semana he trabajado mucho.", t: "Esta semana trabalhei muito." },
            { s: "¿Has estado alguna vez en Cuba?", t: "Você já esteve em Cuba alguma vez?" },
            { s: "El año pasado estuve en Cuba.", t: "No ano passado estive em Cuba." },
            { s: "Todavía no hemos hecho la maleta.", t: "Ainda não fizemos a mala." }
          ]
        },
        { title: "Planos: ir a + infinitivo",
          explain: "Para falar de planos e intenções usa-se ir (voy, vas, va, vamos, vais, van) + a + infinitivo. A preposição 'a' é obrigatória, e esquecê-la é o erro mais comum de brasileiros: 'Voy a viajar', nunca 'Voy viajar'. A mesma regra vale para deslocamento: 'Voy a Madrid'. Marcadores: mañana, la semana que viene, el próximo mes. Os pronomes podem vir antes de ir ou colados ao infinitivo: 'Lo voy a comprar' ou 'Voy a comprarlo'.",
          examples: [
            { s: "Mañana voy a visitar el museo.", t: "Amanhã vou visitar o museu." },
            { s: "¿Qué vas a hacer en vacaciones?", t: "O que você vai fazer nas férias?" },
            { s: "Vamos a alquilar un piso en la playa.", t: "Vamos alugar um apartamento na praia." },
            { s: "No van a llegar a tiempo.", t: "Eles não vão chegar a tempo." }
          ]
        }
      ],
      phrases: [
        { s: "Un billete de ida y vuelta, por favor.", t: "Uma passagem de ida e volta, por favor." },
        { s: "¿A qué hora sale el tren?", t: "A que horas sai o trem?" },
        { s: "Tengo una habitación reservada.", t: "Tenho um quarto reservado." },
        { s: "¿Has estado alguna vez en España?", t: "Você já esteve na Espanha?" },
        { s: "He perdido mi maleta.", t: "Perdi minha mala." },
        { s: "¿Cuánto cuesta la noche?", t: "Quanto custa a diária?" }
      ],
      quiz: [
        { q: "Complete: Este año ___ dos veces a Chile. (viajar, uso da Espanha)", options: ["he viajado", "tengo viajado", "ha viajado", "he viajando"], a: 0, why: "Período não terminado: haber + particípio; yo = he viajado." },
        { q: "Qual frase está correta?", options: ["Voy viajar mañana.", "Voy a viajar mañana.", "Voy de viajar mañana.", "Voy viajando mañana."], a: 1, why: "Ir + a + infinitivo: a preposição é obrigatória." },
        { q: "O que significa 'todavía'?", options: ["todavia, porém", "sempre", "ainda", "já"], a: 2, why: "Todavía é ainda; 'todavia' em espanhol é 'sin embargo'." },
        { q: "Qual é o particípio de 'hacer'?", options: ["hacido", "hizo", "haciendo", "hecho"], a: 3, why: "Hacer tem particípio irregular: hecho." },
        { q: "Complete: Ayer ___ el billete. (comprar)", options: ["he comprado", "compré", "compro", "voy a comprar"], a: 1, why: "Com 'ayer' (período encerrado) usa-se o indefinido." },
        { q: "O que é 'el equipaje'?", options: ["a equipe", "o equipamento", "a bagagem", "a tripulação"], a: 2, why: "Equipaje é bagagem; equipe é 'el equipo'." }
      ]
    },
    {
      id: "es-a2-4",
      title: "Compras e roupas",
      desc: "Comprar roupas, perguntar preços, comparar e substituir nomes por lo, la, los, las.",
      vocab: [
        { w: "la ropa", t: "a roupa", ex: "Necesito ropa de invierno.", ext: "Preciso de roupa de inverno." },
        { w: "la camisa", t: "a camisa", ex: "Esta camisa es de algodón.", ext: "Esta camisa é de algodão." },
        { w: "los pantalones", t: "a calça", ex: "Estos pantalones me quedan grandes.", ext: "Esta calça fica grande em mim." },
        { w: "la falda", t: "a saia", ex: "La falda roja es más bonita.", ext: "A saia vermelha é mais bonita." },
        { w: "los zapatos", t: "os sapatos", ex: "Me he comprado unos zapatos negros.", ext: "Comprei uns sapatos pretos." },
        { w: "barato", t: "barato", ex: "Este mercado es muy barato.", ext: "Este mercado é muito barato." },
        { w: "caro", t: "caro", ex: "El abrigo es demasiado caro.", ext: "O casaco é caro demais." },
        { w: "la talla", t: "o tamanho (de roupa)", ex: "¿Qué talla usas?", ext: "Que tamanho você usa?" },
        { w: "el probador", t: "o provador", ex: "El probador está al fondo.", ext: "O provador fica no fundo." },
        { w: "las rebajas", t: "a liquidação", ex: "En enero empiezan las rebajas.", ext: "Em janeiro começa a liquidação." },
        { w: "pagar", t: "pagar", ex: "¿Puedo pagar con tarjeta?", ext: "Posso pagar com cartão?" },
        { w: "el efectivo", t: "o dinheiro em espécie", ex: "Solo aceptamos efectivo.", ext: "Só aceitamos dinheiro." },
        { w: "la tarjeta", t: "o cartão", ex: "He olvidado la tarjeta en casa.", ext: "Esqueci o cartão em casa." },
        { w: "el bolso", t: "a bolsa (falso amigo: não é bolso de roupa)", ex: "Llevo el móvil en el bolso.", ext: "Levo o celular na bolsa." }
      ],
      grammar: [
        { title: "Comparativos e superlativos",
          explain: "Superioridade e inferioridade: más/menos + adjetivo + que. Igualdade: tan + adjetivo + como, e tanto/a/os/as + substantivo + como. Erro típico de brasileiros: dizer 'más ... do que' ou 'tan ... cuanto'; em espanhol é sempre 'que' e 'como'. Irregulares: mejor, peor, mayor (mais velho/maior), menor; não se diz 'más bueno' para qualidade nem 'más grande' para idade. O superlativo usa el/la más ... de, ou o sufixo -ísimo: carísimo.",
          examples: [
            { s: "Esta camisa es más barata que aquella.", t: "Esta camisa é mais barata do que aquela." },
            { s: "Los zapatos son tan caros como las botas.", t: "Os sapatos são tão caros quanto as botas." },
            { s: "Mi hermano es mayor que yo.", t: "Meu irmão é mais velho do que eu." },
            { s: "Es la tienda más cara de la ciudad.", t: "É a loja mais cara da cidade." }
          ]
        },
        { title: "Pronomes de objeto direto: lo, la, los, las",
          explain: "Substituem um substantivo já mencionado: lo (masculino), la (feminino), los, las. Vêm antes do verbo conjugado: 'La compro'. Com infinitivo ou gerúndio podem ir colados no final: 'Quiero comprarla'. Erro típico de brasileiros: omitir o pronome ('—¿Quieres la falda? —Sí, quiero') ou usar 'él/ella' como objeto ('Compro ella'). Em espanhol o pronome é praticamente obrigatório: 'Sí, la quiero'.",
          examples: [
            { s: "—¿Compras el bolso? —Sí, lo compro.", t: "— Você compra a bolsa? — Sim, compro." },
            { s: "Me gustan estos zapatos. ¿Puedo probármelos?", t: "Gosto destes sapatos. Posso prová-los?" },
            { s: "La falda es bonita, pero no la necesito.", t: "A saia é bonita, mas não preciso dela." },
            { s: "Las camisas, las tengo en casa.", t: "As camisas, eu tenho em casa." }
          ]
        }
      ],
      phrases: [
        { s: "¿Cuánto cuesta?", t: "Quanto custa?" },
        { s: "¿Puedo probármelo?", t: "Posso experimentar?" },
        { s: "¿Tiene una talla más grande?", t: "Tem um tamanho maior?" },
        { s: "Me lo llevo.", t: "Vou levar." },
        { s: "Solo estoy mirando, gracias.", t: "Só estou olhando, obrigado." },
        { s: "Me queda bien.", t: "Fica bem em mim." }
      ],
      quiz: [
        { q: "Complete: Este abrigo es más caro ___ ese.", options: ["do que", "como", "de", "que"], a: 3, why: "Comparativo de superioridade: más ... que." },
        { q: "Complete: —¿Quieres la camisa? —Sí, ___ quiero.", options: ["lo", "la", "le", "ella"], a: 1, why: "Camisa é feminino singular: la." },
        { q: "Complete: Juan es ___ alto como Pedro.", options: ["tan", "tanto", "más", "muy"], a: 0, why: "Igualdade com adjetivo: tan ... como." },
        { q: "O que significa 'el bolso'?", options: ["o bolso da calça", "o bolo", "a bolsa", "a carteira de dinheiro"], a: 2, why: "Bolso é bolsa; bolso de roupa é 'el bolsillo'." },
        { q: "Qual é o comparativo correto de 'bueno'?", options: ["más bueno que", "mejor que", "más mejor que", "bueno que"], a: 1, why: "Bueno tem comparativo irregular: mejor." },
        { q: "Complete: Los zapatos, quiero ___ ahora. (comprar + pronome)", options: ["comprarlos", "comprarlas", "comprarlo", "los comprar"], a: 0, why: "Zapatos é masculino plural e o pronome vai colado ao infinitivo." }
      ]
    },
    {
      id: "es-a2-5",
      title: "Saúde e corpo",
      desc: "Explicar sintomas ao médico com doler e expressar obrigação e conselhos.",
      vocab: [
        { w: "la cabeza", t: "a cabeça", ex: "Me duele la cabeza.", ext: "Estou com dor de cabeça." },
        { w: "el estómago", t: "o estômago", ex: "Tengo dolor de estómago.", ext: "Estou com dor de estômago." },
        { w: "la espalda", t: "as costas", ex: "Me duele la espalda de estar sentado.", ext: "Minhas costas doem de ficar sentado." },
        { w: "la garganta", t: "a garganta", ex: "Tengo la garganta irritada.", ext: "Estou com a garganta irritada." },
        { w: "la fiebre", t: "a febre", ex: "El niño tiene fiebre.", ext: "O menino está com febre." },
        { w: "el resfriado", t: "o resfriado", ex: "Tengo un resfriado terrible.", ext: "Estou com um resfriado terrível." },
        { w: "la receta", t: "a receita", ex: "El médico me dio una receta.", ext: "O médico me deu uma receita." },
        { w: "la farmacia", t: "a farmácia", ex: "La farmacia abre a las nueve.", ext: "A farmácia abre às nove." },
        { w: "el dolor", t: "a dor", ex: "El dolor es muy fuerte.", ext: "A dor é muito forte." },
        { w: "enfermo", t: "doente", ex: "Mi padre está enfermo.", ext: "Meu pai está doente." },
        { w: "la cita", t: "a consulta marcada, o horário; o encontro", ex: "Tengo cita con el dentista a las diez.", ext: "Tenho horário com o dentista às dez." },
        { w: "embarazada", t: "grávida (falso amigo: não é embaraçada)", ex: "Mi hermana está embarazada de cinco meses.", ext: "Minha irmã está grávida de cinco meses." },
        { w: "la pastilla", t: "o comprimido", ex: "Tomo una pastilla cada ocho horas.", ext: "Tomo um comprimido a cada oito horas." },
        { w: "el cuello", t: "o pescoço (falso amigo: não é coelho)", ex: "Me duele el cuello desde ayer.", ext: "Meu pescoço dói desde ontem." }
      ],
      grammar: [
        { title: "O verbo doler e os sintomas",
          explain: "Doler funciona como gustar: me duele + singular, me duelen + plural. A parte do corpo leva artigo definido, não possessivo: 'Me duele la cabeza', e não 'Me duele mi cabeza'. Outra forma é 'tener dolor de': 'Tengo dolor de cabeza'. Para estados usa-se estar (estar enfermo, estar resfriado) e para sintomas tener (tener fiebre, tener tos). Erro típico de brasileiros: 'Estoy con dolor de cabeza' ou 'Mi cabeza duele', que soam pouco naturais.",
          examples: [
            { s: "Me duele mucho el estómago.", t: "Meu estômago dói muito." },
            { s: "¿Te duelen los pies?", t: "Seus pés estão doendo?" },
            { s: "A mi abuela le duele la espalda.", t: "Minha avó está com dor nas costas." },
            { s: "Tengo fiebre y tos.", t: "Estou com febre e tosse." }
          ]
        },
        { title: "Obrigação e conselho: tener que, hay que, deber",
          explain: "Tener que + infinitivo expressa obrigação pessoal: 'Tengo que ir al médico'. Hay que + infinitivo é impessoal, vale para todos: 'Hay que beber agua'. Deber + infinitivo (sem preposição) indica dever ou conselho: 'Debes descansar'. Erro típico de brasileiros: dizer 'tengo de ir' ou 'tengo ir'; a partícula é sempre 'que'. 'Deber de' + infinitivo expressa suposição, não obrigação.",
          examples: [
            { s: "Tienes que tomar esta pastilla.", t: "Você tem que tomar este comprimido." },
            { s: "Hay que pedir cita antes.", t: "É preciso marcar horário antes." },
            { s: "Debes dormir más.", t: "Você deve dormir mais." },
            { s: "No tengo que trabajar mañana.", t: "Não preciso trabalhar amanhã." }
          ]
        }
      ],
      phrases: [
        { s: "No me encuentro bien.", t: "Não estou me sentindo bem." },
        { s: "¿Qué le pasa?", t: "O que o senhor / a senhora tem?" },
        { s: "Necesito ir al médico.", t: "Preciso ir ao médico." },
        { s: "Soy alérgico a la penicilina.", t: "Sou alérgico a penicilina." },
        { s: "¡Que te mejores!", t: "Melhoras!" },
        { s: "Estoy resfriado.", t: "Estou resfriado." }
      ],
      quiz: [
        { q: "Complete: Me ___ los ojos.", options: ["duele", "dolen", "duelen", "duelo"], a: 2, why: "Sujeito plural (los ojos): duelen." },
        { q: "O que significa 'embarazada'?", options: ["envergonhada", "atrapalhada", "confusa", "grávida"], a: 3, why: "Embarazada é grávida; envergonhada é 'avergonzada'." },
        { q: "Qual frase está correta?", options: ["Me duele la cabeza.", "Me duele mi cabeza.", "Yo duelo la cabeza.", "Me duelen la cabeza."], a: 0, why: "Doler + artigo definido, verbo no singular." },
        { q: "Complete: Tengo ___ ir al dentista.", options: ["de", "que", "a", "para"], a: 1, why: "Obrigação pessoal: tener que + infinitivo." },
        { q: "Complete (obrigação geral): ___ que lavarse las manos.", options: ["Tiene", "Debe", "Hay", "Es"], a: 2, why: "Obrigação impessoal: hay que." },
        { q: "O que é 'el cuello'?", options: ["o coelho", "o pescoço", "o cotovelo", "o joelho"], a: 1, why: "Cuello é pescoço; coelho é 'conejo'." }
      ]
    },
    {
      id: "es-a2-6",
      title: "Lembranças e planos",
      desc: "Descrever como as coisas eram com o imperfecto e falar do futuro com o futuro simple.",
      vocab: [
        { w: "la infancia", t: "a infância", ex: "Tuve una infancia feliz.", ext: "Tive uma infância feliz." },
        { w: "el pueblo", t: "a cidadezinha, o povoado; o povo", ex: "Mis abuelos vivían en un pueblo.", ext: "Meus avós moravam em uma cidadezinha." },
        { w: "el juguete", t: "o brinquedo", ex: "Mi juguete favorito era un tren.", ext: "Meu brinquedo favorito era um trem." },
        { w: "antes", t: "antes, antigamente", ex: "Antes no había internet.", ext: "Antigamente não havia internet." },
        { w: "de repente", t: "de repente", ex: "De repente empezó a llover.", ext: "De repente começou a chover." },
        { w: "mientras", t: "enquanto", ex: "Mientras cocinaba, sonó el teléfono.", ext: "Enquanto eu cozinhava, o telefone tocou." },
        { w: "mañana", t: "amanhã", ex: "Mañana lloverá en el norte.", ext: "Amanhã vai chover no norte." },
        { w: "la boda", t: "o casamento (a cerimônia e a festa)", ex: "La boda será en junio.", ext: "O casamento será em junho." },
        { w: "el cumpleaños", t: "o aniversário", ex: "Mi cumpleaños es en marzo.", ext: "Meu aniversário é em março." },
        { w: "mudarse", t: "mudar-se", ex: "Nos mudaremos a Valencia.", ext: "Vamos nos mudar para Valência." },
        { w: "soler", t: "costumar", ex: "Solía jugar en la calle.", ext: "Eu costumava brincar na rua." },
        { w: "entonces", t: "então; naquela época", ex: "Entonces vivíamos en el campo.", ext: "Naquela época morávamos no campo." },
        { w: "el vecino", t: "o vizinho", ex: "Mi vecino tocaba el piano.", ext: "Meu vizinho tocava piano." },
        { w: "el sitio", t: "o lugar (falso amigo: não é sítio rural)", ex: "Es un sitio muy tranquilo.", ext: "É um lugar muito tranquilo." }
      ],
      grammar: [
        { title: "Pretérito imperfecto e o contraste com o indefinido",
          explain: "O imperfecto descreve hábitos, cenários e ações em andamento no passado. Verbos em -ar: hablaba, hablabas, hablaba, hablábamos, hablabais, hablaban; em -er/-ir: comía, comías, comía, comíamos, comíais, comían. Só há três irregulares: ser (era), ir (iba) e ver (veía). O indefinido conta o fato pontual que interrompe ou acontece: 'Dormía cuando llamaste'. Atenção: é 'hablaba' com B (não 'hablava'), 'tenía' (não 'tinha') e 'iba' (não 'ia').",
          examples: [
            { s: "De niño jugaba en la calle.", t: "Quando criança eu brincava na rua." },
            { s: "Mi casa era pequeña y tenía un jardín.", t: "Minha casa era pequena e tinha um jardim." },
            { s: "Veía la tele cuando llegó mi padre.", t: "Eu estava vendo TV quando meu pai chegou." },
            { s: "Íbamos a la playa todos los veranos.", t: "Íamos à praia todos os verões." }
          ]
        },
        { title: "Futuro simple",
          explain: "Forma-se com o infinitivo inteiro + as terminações -é, -ás, -á, -emos, -éis, -án, iguais para as três conjugações: hablaré, comerás, vivirá. Irregulares mudam a raiz: tener → tendré, hacer → haré, poder → podré, decir → diré, salir → saldré, venir → vendré, querer → querré, saber → sabré, poner → pondré. Usa-se para previsões, promessas e planos mais formais; na fala, 'ir a + infinitivo' é mais frequente. Erro típico: copiar o português em 'farei', 'direi' ('haceré', 'deciré' não existem).",
          examples: [
            { s: "Mañana hablaré con el vecino.", t: "Amanhã falarei com o vizinho." },
            { s: "El año que viene tendremos más tiempo.", t: "No ano que vem teremos mais tempo." },
            { s: "¿Vendrás a mi cumpleaños?", t: "Você virá ao meu aniversário?" },
            { s: "Te prometo que lo haré.", t: "Prometo que vou fazer isso." }
          ]
        }
      ],
      phrases: [
        { s: "Cuando era pequeño, vivía en un pueblo.", t: "Quando eu era pequeno, morava em uma cidadezinha." },
        { s: "Antes no me gustaba el pescado.", t: "Antes eu não gostava de peixe." },
        { s: "¡Feliz cumpleaños!", t: "Feliz aniversário!" },
        { s: "Ya veremos.", t: "Vamos ver." },
        { s: "¿Qué harás el año que viene?", t: "O que você fará no ano que vem?" },
        { s: "En aquella época todo era diferente.", t: "Naquela época tudo era diferente." }
      ],
      quiz: [
        { q: "Complete: De niño, yo ___ mucho al fútbol. (jugar)", options: ["jugué", "jugaba", "jugava", "juego"], a: 1, why: "Hábito no passado: imperfecto, escrito com B: jugaba." },
        { q: "Complete: Yo ___ cuando sonó el teléfono. (dormir)", options: ["dormí", "duermo", "dormiré", "dormía"], a: 3, why: "Ação em andamento interrompida: imperfecto (dormía)." },
        { q: "Complete: Mañana nosotros ___ una fiesta. (hacer)", options: ["haremos", "haceremos", "hicimos", "hacíamos"], a: 0, why: "Futuro irregular de hacer: har- → haremos." },
        { q: "Qual é o imperfecto de 'ir' para yo?", options: ["ia", "fui", "iba", "voy"], a: 2, why: "Ir é irregular no imperfecto: iba." },
        { q: "O que significa 'el sitio'?", options: ["o sítio rural", "o lugar", "o cerco", "a sede"], a: 1, why: "Sitio é lugar; sítio rural é 'la finca' ou 'la granja'." },
        { q: "Complete: Ella ___ que estudiar más el próximo año. (tener)", options: ["tenerá", "tiendrá", "tenía", "tendrá"], a: 3, why: "Futuro irregular de tener: tendr- → tendrá." }
      ]
    }
  ]
};
