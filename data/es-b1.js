window.COURSE_DATA = window.COURSE_DATA || {};
window.COURSE_DATA.es = window.COURSE_DATA.es || {};
window.COURSE_DATA.es.B1 = {
  title: "Intermediário",
  goal: "Ao terminar, você consegue dar opiniões, conselhos e ordens, expressar desejos e hipóteses, narrar histórias com detalhes e se virar no trabalho usando o subjuntivo.",
  units: [
    {
      id: "es-b1-1",
      title: "Trabalho e desejos",
      desc: "Falar da vida profissional, expressar desejos com o presente do subjuntivo e escolher entre por e para.",
      vocab: [
        { w: "el empleo", t: "o emprego", ex: "Busco un empleo a tiempo parcial.", ext: "Procuro um emprego de meio período." },
        { w: "el sueldo", t: "o salário", ex: "El sueldo no es muy alto.", ext: "O salário não é muito alto." },
        { w: "el jefe", t: "o chefe", ex: "Mi jefe quiere que llegue antes.", ext: "Meu chefe quer que eu chegue antes." },
        { w: "la empresa", t: "a empresa", ex: "Trabajo en una empresa de transporte.", ext: "Trabalho em uma empresa de transporte." },
        { w: "la entrevista", t: "a entrevista", ex: "Mañana tengo una entrevista de trabajo.", ext: "Amanhã tenho uma entrevista de emprego." },
        { w: "el currículum", t: "o currículo", ex: "Envié mi currículum por correo.", ext: "Enviei meu currículo por e-mail." },
        { w: "contratar", t: "contratar", ex: "Van a contratar a diez personas.", ext: "Vão contratar dez pessoas." },
        { w: "despedir", t: "demitir; despedir-se (despedirse)", ex: "Despidieron a mi compañero ayer.", ext: "Demitiram meu colega ontem." },
        { w: "el horario", t: "o horário (de trabalho, de funcionamento)", ex: "Tengo un horario flexible.", ext: "Tenho um horário flexível." },
        { w: "la reunión", t: "a reunião", ex: "La reunión empieza a las diez.", ext: "A reunião começa às dez." },
        { w: "el compañero", t: "o colega, o companheiro", ex: "Mis compañeros son muy amables.", ext: "Meus colegas são muito gentis." },
        { w: "el paro", t: "o desemprego (Espanha); a paralisação", ex: "Lleva seis meses en paro.", ext: "Ele está desempregado há seis meses." },
        { w: "jubilarse", t: "aposentar-se", ex: "Mi padre se jubila el año que viene.", ext: "Meu pai se aposenta no ano que vem." },
        { w: "la huelga", t: "a greve", ex: "Los conductores están en huelga.", ext: "Os motoristas estão em greve." }
      ],
      grammar: [
        { title: "Presente do subjuntivo: formação e desejos",
          explain: "Forma-se a partir da primeira pessoa do presente, trocando a vogal: verbos em -ar usam E (hable, hables, hable, hablemos, habléis, hablen) e verbos em -er/-ir usam A (coma, viva). Os irregulares em yo mantêm a irregularidade: tengo → tenga, hago → haga, digo → diga, salgo → salga. Irregulares totais: ser → sea, ir → vaya, haber → haya, estar → esté, saber → sepa, dar → dé. Usa-se depois de verbos de desejo e pedido com sujeito diferente (querer que, esperar que, pedir que) e depois de 'ojalá'. Com o mesmo sujeito, usa-se infinitivo: 'Quiero ir', mas 'Quiero que vayas'.",
          examples: [
            { s: "Quiero que vengas a la reunión.", t: "Quero que você venha à reunião." },
            { s: "Espero que tengas suerte en la entrevista.", t: "Espero que você tenha sorte na entrevista." },
            { s: "Ojalá me contraten.", t: "Tomara que me contratem." },
            { s: "Mi jefe me pide que sea puntual.", t: "Meu chefe me pede que eu seja pontual." }
          ]
        },
        { title: "Por e para",
          explain: "Para indica finalidade, destinatário, destino, prazo e opinião: 'Estudio para aprender', 'Es para ti', 'Salgo para Madrid', 'Para el lunes'. Por indica causa, meio, troca, duração aproximada, lugar de passagem e o agente da passiva: 'Gracias por venir', 'Por teléfono', 'Lo compré por diez euros', 'Paseo por el parque'. Atenção: não existem as contrações do português; diz-se 'por el', 'por la', nunca 'pelo' ou 'pela'. Erro típico de brasileiros: usar 'para' com causa ('gracias para todo'). As partes do dia levam por: 'por la mañana', 'por la tarde'.",
          examples: [
            { s: "Trabajo para una empresa alemana.", t: "Trabalho para uma empresa alemã." },
            { s: "Lo despidieron por llegar tarde.", t: "Ele foi demitido por chegar atrasado." },
            { s: "Necesito el informe para el viernes.", t: "Preciso do relatório para sexta-feira." },
            { s: "Te llamo por la tarde.", t: "Ligo para você à tarde." }
          ]
        }
      ],
      phrases: [
        { s: "¿A qué te dedicas?", t: "Com o que você trabalha?" },
        { s: "Estoy buscando trabajo.", t: "Estou procurando emprego." },
        { s: "Ojalá me llamen pronto.", t: "Tomara que me liguem logo." },
        { s: "Trabajo por cuenta propia.", t: "Trabalho por conta própria." },
        { s: "Espero que todo salga bien.", t: "Espero que dê tudo certo." },
        { s: "Gracias por su tiempo.", t: "Obrigado pelo seu tempo." }
      ],
      quiz: [
        { q: "Complete: Quiero que tú ___ conmigo. (venir)", options: ["vienes", "venir", "vengas", "vendrás"], a: 2, why: "Querer que + sujeito diferente pede subjuntivo: vengas." },
        { q: "Complete: Gracias ___ tu ayuda.", options: ["por", "para", "pela", "de"], a: 0, why: "Causa ou motivo do agradecimento: por." },
        { q: "Complete: Este regalo es ___ mi jefe.", options: ["por", "a", "de", "para"], a: 3, why: "Destinatário: para." },
        { q: "Complete: Ojalá ___ buen tiempo mañana. (hacer)", options: ["hace", "haga", "hará", "hacer"], a: 1, why: "Ojalá sempre pede subjuntivo: haga." },
        { q: "O que significa 'jubilarse'?", options: ["alegrar-se", "demitir-se", "aposentar-se", "festejar"], a: 2, why: "Jubilarse é aposentar-se." },
        { q: "Qual frase está correta?", options: ["Quiero que yo vaya.", "Quiero ir.", "Quiero que ir.", "Quiero vaya."], a: 1, why: "Com o mesmo sujeito usa-se o infinitivo." }
      ]
    },
    {
      id: "es-b1-2",
      title: "Opiniões e sentimentos",
      desc: "Opinar, concordar, duvidar e reagir emocionalmente escolhendo entre indicativo e subjuntivo.",
      vocab: [
        { w: "opinar", t: "opinar, achar", ex: "¿Qué opinas de la nueva ley?", ext: "O que você acha da nova lei?" },
        { w: "estar de acuerdo", t: "concordar, estar de acordo", ex: "Estoy de acuerdo contigo.", ext: "Concordo com você." },
        { w: "la ventaja", t: "a vantagem", ex: "Vivir en el centro tiene muchas ventajas.", ext: "Morar no centro tem muitas vantagens." },
        { w: "la desventaja", t: "a desvantagem", ex: "La única desventaja es el precio.", ext: "A única desvantagem é o preço." },
        { w: "el tema", t: "o tema, o assunto", ex: "Es un tema delicado.", ext: "É um assunto delicado." },
        { w: "la razón", t: "a razão, o motivo", ex: "Creo que tienes razón.", ext: "Acho que você tem razão." },
        { w: "dudar", t: "duvidar", ex: "Dudo que llegue a tiempo.", ext: "Duvido que ele chegue a tempo." },
        { w: "alegrarse", t: "alegrar-se, ficar feliz", ex: "Me alegro de que estés aquí.", ext: "Fico feliz que você esteja aqui." },
        { w: "molestar", t: "incomodar (falso amigo: não é molestar no sentido de abusar)", ex: "Me molesta que fumen aquí.", ext: "Incomoda-me que fumem aqui." },
        { w: "preocupar", t: "preocupar", ex: "Me preocupa que no llame.", ext: "Preocupa-me que ele não ligue." },
        { w: "quizás", t: "talvez", ex: "Quizás tengas razón.", ext: "Talvez você tenha razão." },
        { w: "sin duda", t: "sem dúvida", ex: "Es, sin duda, la mejor opción.", ext: "É, sem dúvida, a melhor opção." },
        { w: "el punto de vista", t: "o ponto de vista", ex: "Desde mi punto de vista, es un error.", ext: "Do meu ponto de vista, é um erro." },
        { w: "extrañar", t: "estranhar; sentir saudade (Am. Lat.)", ex: "Me extraña que no haya venido.", ext: "Estranho que ele não tenha vindo." }
      ],
      grammar: [
        { title: "Opinião: creo que + indicativo, no creo que + subjuntivo",
          explain: "Verbos de opinião e certeza na afirmativa pedem indicativo: creo que, pienso que, me parece que, es verdad que, está claro que. Quando são negados, passam a pedir subjuntivo: no creo que, no pienso que, no es verdad que. Dudar que e expressões de possibilidade (es posible que, puede que) também levam subjuntivo. Erro típico de brasileiros: dizer 'Creo que sea' por influência de 'acho que seja' ou, ao contrário, 'No creo que es'. Juízos de valor impessoais levam subjuntivo: es importante que, es normal que, es mejor que.",
          examples: [
            { s: "Creo que es una buena idea.", t: "Acho que é uma boa ideia." },
            { s: "No creo que sea una buena idea.", t: "Não acho que seja uma boa ideia." },
            { s: "Es posible que llueva mañana.", t: "É possível que chova amanhã." },
            { s: "Es importante que hables con ella.", t: "É importante que você fale com ela." }
          ]
        },
        { title: "Sentimentos e reações + subjuntivo",
          explain: "Quando se reage emocionalmente a algo que outra pessoa faz, usa-se subjuntivo: me alegra que, me molesta que, me preocupa que, me da miedo que, siento que (lamentar), me gusta que. Esses verbos funcionam como gustar. Se o sujeito é o mesmo, usa-se infinitivo: 'Me alegra estar aquí'. Para fatos já ocorridos usa-se o pretérito perfecto de subjuntivo: haya + particípio. Erro típico: usar indicativo ('Me alegra que estás aquí').",
          examples: [
            { s: "Me alegra que estés mejor.", t: "Fico feliz que você esteja melhor." },
            { s: "Me molesta que la gente llegue tarde.", t: "Incomoda-me que as pessoas cheguem atrasadas." },
            { s: "Siento que no puedas venir.", t: "Lamento que você não possa vir." },
            { s: "Me alegra que hayas aprobado.", t: "Fico feliz que você tenha passado." }
          ]
        }
      ],
      phrases: [
        { s: "En mi opinión, no es justo.", t: "Na minha opinião, não é justo." },
        { s: "Estoy totalmente de acuerdo.", t: "Concordo totalmente." },
        { s: "No estoy de acuerdo con eso.", t: "Não concordo com isso." },
        { s: "Depende de la situación.", t: "Depende da situação." },
        { s: "¿Tú qué opinas?", t: "E você, o que acha?" },
        { s: "Puede que tengas razón.", t: "Pode ser que você tenha razão." }
      ],
      quiz: [
        { q: "Complete: No creo que él ___ razón. (tener)", options: ["tiene", "tenga", "tendrá", "tener"], a: 1, why: "Opinião negada pede subjuntivo: tenga." },
        { q: "Complete: Creo que ella ___ en casa. (estar)", options: ["esté", "estar", "estuviera", "está"], a: 3, why: "Opinião afirmativa pede indicativo: está." },
        { q: "Complete: Me alegra que ___ a la fiesta. (tú, venir)", options: ["vengas", "vienes", "venir", "vendrás"], a: 0, why: "Sentimento + que + outro sujeito: subjuntivo." },
        { q: "O que significa 'molestar' em 'Me molesta el ruido'?", options: ["abusar", "machucar", "incomodar", "adoecer"], a: 2, why: "Molestar é incomodar." },
        { q: "Complete: Es importante que nosotros ___ temprano. (salir)", options: ["salimos", "salgamos", "saldremos", "salir"], a: 1, why: "Juízo de valor impessoal + que: subjuntivo (salgamos)." },
        { q: "Qual frase está correta?", options: ["Me alegra que estás bien.", "Dudo que viene.", "Creo que sea verdad.", "Me alegra estar aquí."], a: 3, why: "Mesmo sujeito: infinitivo. As outras exigiriam o modo contrário." }
      ]
    },
    {
      id: "es-b1-3",
      title: "Conselhos, ordens e hábitos saudáveis",
      desc: "Dar instruções e conselhos com o imperativo afirmativo e negativo e colocar os pronomes no lugar certo.",
      vocab: [
        { w: "aconsejar", t: "aconselhar", ex: "Te aconsejo que duermas más.", ext: "Aconselho que você durma mais." },
        { w: "recomendar", t: "recomendar", ex: "El médico me recomendó caminar.", ext: "O médico me recomendou caminhar." },
        { w: "el consejo", t: "o conselho", ex: "Sigue mi consejo.", ext: "Siga o meu conselho." },
        { w: "evitar", t: "evitar", ex: "Evita las bebidas con azúcar.", ext: "Evite as bebidas com açúcar." },
        { w: "intentar", t: "tentar", ex: "Intenta relajarte un poco.", ext: "Tente relaxar um pouco." },
        { w: "cuidar", t: "cuidar", ex: "Cuida tu alimentación.", ext: "Cuide da sua alimentação." },
        { w: "descansar", t: "descansar", ex: "Necesitas descansar el fin de semana.", ext: "Você precisa descansar no fim de semana." },
        { w: "la costumbre", t: "o costume, o hábito", ex: "Tengo la costumbre de cenar tarde.", ext: "Tenho o costume de jantar tarde." },
        { w: "sano", t: "saudável, sadio", ex: "Lleva una vida muy sana.", ext: "Ele leva uma vida muito saudável." },
        { w: "el estrés", t: "o estresse", ex: "El estrés afecta al sueño.", ext: "O estresse afeta o sono." },
        { w: "quitar", t: "tirar, remover (falso amigo: não é quitar uma dívida)", ex: "Quítate los zapatos al entrar.", ext: "Tire os sapatos ao entrar." },
        { w: "tirar", t: "jogar, jogar fora; puxar (de) (falso amigo: não é tirar)", ex: "No tires la comida.", ext: "Não jogue a comida fora." },
        { w: "la basura", t: "o lixo", ex: "Saca la basura, por favor.", ext: "Leve o lixo para fora, por favor." },
        { w: "recoger", t: "recolher, arrumar; buscar (alguém)", ex: "Recoge tu habitación.", ext: "Arrume o seu quarto." }
      ],
      grammar: [
        { title: "Imperativo afirmativo",
          explain: "Para tú, o imperativo regular é igual à terceira pessoa do presente: habla, come, escribe. Há oito irregulares: di (decir), haz (hacer), ve (ir), pon (poner), sal (salir), sé (ser), ten (tener), ven (venir). Para usted e ustedes usa-se a forma do subjuntivo: hable, coma, hablen. Para vosotros (Espanha) troca-se o -r do infinitivo por -d: hablad, comed. Os pronomes vão colados depois do verbo, com acento quando necessário: dime, levántate, cómpralo. Erro típico: colocar o pronome antes ('Me dice' como ordem).",
          examples: [
            { s: "Habla más despacio, por favor.", t: "Fale mais devagar, por favor." },
            { s: "Haz ejercicio tres veces por semana.", t: "Faça exercício três vezes por semana." },
            { s: "Siéntese, por favor.", t: "Sente-se, por favor. (usted)" },
            { s: "Dime la verdad.", t: "Diga-me a verdade." }
          ]
        },
        { title: "Imperativo negativo e posição dos pronomes",
          explain: "O imperativo negativo usa sempre as formas do presente do subjuntivo: no hables, no comas, no escribas, no hable (usted), no habléis (vosotros). Os irregulares seguem o subjuntivo: no digas, no hagas, no vayas, no pongas. Na negativa, os pronomes vêm antes do verbo e separados: 'No me digas', 'No te levantes', 'No lo compres'. Compare: 'Dímelo' e 'No me lo digas'. Erro típico de brasileiros: 'No habla' ou 'No come' como ordem para tú, e 'No dímelo'.",
          examples: [
            { s: "No comas tan rápido.", t: "Não coma tão rápido." },
            { s: "No te preocupes.", t: "Não se preocupe." },
            { s: "No se lo digas a nadie.", t: "Não conte isso a ninguém." },
            { s: "No vayas solo.", t: "Não vá sozinho." }
          ]
        }
      ],
      phrases: [
        { s: "Yo que tú, iría al médico.", t: "Se eu fosse você, iria ao médico." },
        { s: "Deberías descansar más.", t: "Você deveria descansar mais." },
        { s: "No te lo tomes así.", t: "Não leve isso tão a sério." },
        { s: "Ten cuidado.", t: "Tome cuidado." },
        { s: "¿Por qué no pruebas el yoga?", t: "Por que você não experimenta ioga?" },
        { s: "Hazme caso.", t: "Escute o que eu digo." }
      ],
      quiz: [
        { q: "Qual é o imperativo afirmativo de 'hacer' para tú?", options: ["hace", "hagas", "haz", "hazte"], a: 2, why: "Hacer é irregular: haz." },
        { q: "Complete: No ___ eso. (tú, decir)", options: ["di", "dices", "decir", "digas"], a: 3, why: "Imperativo negativo usa subjuntivo: no digas." },
        { q: "Qual é a forma negativa de 'Dímelo'?", options: ["No me lo digas.", "No dímelo.", "No digas me lo.", "No lo me digas."], a: 0, why: "Na negativa os pronomes vêm antes: no + me + lo + digas." },
        { q: "O que significa 'No tires la botella'?", options: ["Não tire a garrafa.", "Não jogue a garrafa fora.", "Não puxe a garrafa para cá.", "Não encha a garrafa."], a: 1, why: "Tirar é jogar (fora); tirar em espanhol é 'quitar' ou 'sacar'." },
        { q: "Complete (usted): ___ aquí, por favor. (firmar)", options: ["Firma", "Firmas", "Firme", "Firmad"], a: 2, why: "Usted usa a forma do subjuntivo: firme." },
        { q: "Complete: ___ temprano mañana. (tú, levantarse)", options: ["Te levanta", "Levántate", "Levántese", "Te levantes"], a: 1, why: "Imperativo afirmativo de tú com pronome colado: levántate." }
      ]
    },
    {
      id: "es-b1-4",
      title: "Sonhos, planos e hipóteses",
      desc: "Falar do que você faria com o condicional e de planos futuros com cuando + subjuntivo.",
      vocab: [
        { w: "el sueño", t: "o sonho; o sono", ex: "Mi sueño es vivir junto al mar.", ext: "Meu sonho é morar perto do mar." },
        { w: "lograr", t: "conseguir, alcançar (falso amigo: não é enganar)", ex: "Logró terminar la carrera.", ext: "Ele conseguiu terminar a faculdade." },
        { w: "el proyecto", t: "o projeto", ex: "Tengo un proyecto nuevo en mente.", ext: "Tenho um projeto novo em mente." },
        { w: "ahorrar", t: "economizar, poupar", ex: "Estoy ahorrando para un piso.", ext: "Estou economizando para um apartamento." },
        { w: "el premio", t: "o prêmio", ex: "Ganó el primer premio.", ext: "Ela ganhou o primeiro prêmio." },
        { w: "la lotería", t: "a loteria", ex: "Si me tocara la lotería, viajaría.", ext: "Se eu ganhasse na loteria, viajaria." },
        { w: "el extranjero", t: "o exterior; o estrangeiro", ex: "Me gustaría estudiar en el extranjero.", ext: "Eu gostaria de estudar no exterior." },
        { w: "quedarse", t: "ficar, permanecer", ex: "Me quedaría aquí para siempre.", ext: "Eu ficaria aqui para sempre." },
        { w: "el éxito", t: "o sucesso (falso amigo: não é saída)", ex: "La película tuvo mucho éxito.", ext: "O filme fez muito sucesso." },
        { w: "fracasar", t: "fracassar", ex: "No tengas miedo de fracasar.", ext: "Não tenha medo de fracassar." },
        { w: "el reto", t: "o desafio", ex: "Aprender japonés es un reto.", ext: "Aprender japonês é um desafio." },
        { w: "la meta", t: "a meta, o objetivo", ex: "Mi meta es hablar con fluidez.", ext: "Minha meta é falar com fluência." },
        { w: "aprovechar", t: "aproveitar", ex: "Aprovecha el tiempo libre.", ext: "Aproveite o tempo livre." },
        { w: "en cuanto", t: "assim que", ex: "Te llamo en cuanto llegue.", ext: "Ligo para você assim que eu chegar." }
      ],
      grammar: [
        { title: "Condicional simple",
          explain: "Forma-se com o infinitivo + -ía, -ías, -ía, -íamos, -íais, -ían: hablaría, comería, viviría. Os irregulares são os mesmos do futuro: tendría, haría, podría, diría, saldría, vendría, querría, sabría, pondría. Usa-se para hipóteses, desejos (me gustaría), conselhos (deberías, yo que tú...) e pedidos corteses (¿podrías...?). Erro típico de brasileiros: usar o imperfecto no lugar do condicional, como no português falado ('Yo iba' no sentido de 'eu iria'), ou dizer 'haría' como 'faria' com raiz errada ('hacería').",
          examples: [
            { s: "Me gustaría vivir en Barcelona.", t: "Eu gostaria de morar em Barcelona." },
            { s: "¿Podrías ayudarme con esto?", t: "Você poderia me ajudar com isto?" },
            { s: "Yo en tu lugar aceptaría el trabajo.", t: "No seu lugar, eu aceitaria o emprego." },
            { s: "Con más dinero, haríamos un viaje largo.", t: "Com mais dinheiro, faríamos uma viagem longa." }
          ]
        },
        { title: "Cuando + subjuntivo para o futuro",
          explain: "Em orações temporais que se referem ao futuro, o espanhol usa o presente do subjuntivo depois de cuando, en cuanto, hasta que, después de que e antes de que. O português usa o futuro do subjuntivo ('quando eu chegar'), que não existe no espanhol atual: diz-se 'cuando llegue', nunca 'cuando llegar' nem 'cuando llegaré'. Para hábitos ou passado, usa-se indicativo: 'Cuando llego a casa, ceno'. Erro típico de brasileiros: 'Cuando yo tener tiempo' ou 'Cuando tendré tiempo'.",
          examples: [
            { s: "Cuando tenga dinero, compraré un coche.", t: "Quando eu tiver dinheiro, comprarei um carro." },
            { s: "Avísame en cuanto llegues.", t: "Avise-me assim que você chegar." },
            { s: "Esperaré hasta que vuelvas.", t: "Vou esperar até você voltar." },
            { s: "Cuando llego a casa, siempre ceno.", t: "Quando chego em casa, sempre janto." }
          ]
        }
      ],
      phrases: [
        { s: "Me encantaría conocer Japón.", t: "Eu adoraria conhecer o Japão." },
        { s: "¿Qué harías en mi lugar?", t: "O que você faria no meu lugar?" },
        { s: "Cuando sea mayor, quiero ser médico.", t: "Quando eu crescer, quero ser médico." },
        { s: "Ya te contaré cuando vuelva.", t: "Eu conto quando voltar." },
        { s: "Vale la pena intentarlo.", t: "Vale a pena tentar." },
        { s: "Poco a poco lo conseguirás.", t: "Aos poucos você vai conseguir." }
      ],
      quiz: [
        { q: "Complete: Cuando ___ tiempo, te visitaré. (yo, tener)", options: ["tener", "tendré", "tengo", "tenga"], a: 3, why: "Cuando + futuro pede presente do subjuntivo: tenga." },
        { q: "Complete: Yo ___ un viaje por el mundo. (hacer, condicional)", options: ["haría", "hacería", "hacía", "haré"], a: 0, why: "Condicional irregular de hacer: haría." },
        { q: "O que significa 'el éxito'?", options: ["a saída", "o sucesso", "a hesitação", "o êxodo"], a: 1, why: "Éxito é sucesso; saída é 'la salida'." },
        { q: "Complete: Te escribiré en cuanto ___ . (yo, llegar)", options: ["llegaré", "llegar", "llegue", "llego"], a: 2, why: "En cuanto + futuro pede subjuntivo: llegue." },
        { q: "Complete: ¿___ abrir la ventana, por favor? (tú, poder, cortês)", options: ["Podías que", "Podrías", "Poderías", "Puedas"], a: 1, why: "Pedido cortês com condicional irregular: podrías." },
        { q: "Complete: Cuando ___ a casa, siempre me ducho. (hábito)", options: ["llego", "llegue", "llegaré", "llegar"], a: 0, why: "Hábito no presente: indicativo depois de cuando." }
      ]
    },
    {
      id: "es-b1-5",
      title: "Contar histórias e anedotas",
      desc: "Narrar com detalhes usando o pluscuamperfecto e os pronomes combinados (se lo, me la).",
      vocab: [
        { w: "la anécdota", t: "a anedota, o caso (história real curiosa)", ex: "Te voy a contar una anécdota.", ext: "Vou te contar um caso." },
        { w: "de pronto", t: "de repente", ex: "De pronto se apagó la luz.", ext: "De repente a luz se apagou." },
        { w: "darse cuenta", t: "perceber, dar-se conta", ex: "Me di cuenta de que había perdido el móvil.", ext: "Percebi que tinha perdido o celular." },
        { w: "acordarse", t: "lembrar-se (falso amigo: não é acordar)", ex: "No me acuerdo de su nombre.", ext: "Não me lembro do nome dele." },
        { w: "olvidar", t: "esquecer", ex: "Olvidé las llaves en la oficina.", ext: "Esqueci as chaves no escritório." },
        { w: "ocurrir", t: "ocorrer, acontecer", ex: "¿Qué ocurrió después?", ext: "O que aconteceu depois?" },
        { w: "el susto", t: "o susto", ex: "¡Qué susto me diste!", ext: "Que susto você me deu!" },
        { w: "la sorpresa", t: "a surpresa", ex: "Fue una sorpresa para todos.", ext: "Foi uma surpresa para todos." },
        { w: "enterarse", t: "ficar sabendo", ex: "Me enteré por la radio.", ext: "Fiquei sabendo pelo rádio." },
        { w: "resulta que", t: "acontece que", ex: "Resulta que el tren ya había salido.", ext: "Acontece que o trem já tinha saído." },
        { w: "al final", t: "no final, no fim das contas", ex: "Al final todo salió bien.", ext: "No final deu tudo certo." },
        { w: "contestar", t: "responder (falso amigo: não é contestar)", ex: "No contestó a mi mensaje.", ext: "Ele não respondeu à minha mensagem." },
        { w: "enfadarse", t: "zangar-se, ficar bravo (Am. Lat.: enojarse)", ex: "Se enfadó conmigo sin motivo.", ext: "Ele ficou bravo comigo sem motivo." },
        { w: "la broma", t: "a brincadeira, a piada", ex: "Solo era una broma.", ext: "Era só uma brincadeira." }
      ],
      grammar: [
        { title: "Pretérito pluscuamperfecto",
          explain: "Expressa uma ação passada anterior a outra ação passada. Forma-se com o imperfecto de haber (había, habías, había, habíamos, habíais, habían) + particípio: 'había salido'. Corresponde a 'tinha saído'; o auxiliar é sempre haber, nunca tener, e nada pode ficar entre o auxiliar e o particípio: 'ya había salido', não 'había ya salido'. O particípio é invariável. Erro típico de brasileiros: 'tenía salido' ou a forma simples 'saliera' no sentido de 'saíra'.",
          examples: [
            { s: "Cuando llegué, el tren ya había salido.", t: "Quando cheguei, o trem já tinha saído." },
            { s: "Nunca había visto algo así.", t: "Eu nunca tinha visto algo assim." },
            { s: "Me dijo que había perdido el trabajo.", t: "Ele me disse que tinha perdido o emprego." },
            { s: "Todavía no habíamos cenado.", t: "Ainda não tínhamos jantado." }
          ]
        },
        { title: "Pronomes combinados: se lo, me la, te los",
          explain: "Quando há objeto indireto e direto juntos, a ordem é indireto + direto: me lo, te la, nos los. Le e les viram SE diante de lo, la, los, las: 'Se lo doy', nunca 'Le lo doy'. Vêm antes do verbo conjugado ou colados a infinitivo, gerúndio e imperativo afirmativo: 'Voy a dártelo', 'Dámelo'. No português brasileiro costumamos omitir esses pronomes ('Já dei para ele'); em espanhol eles são obrigatórios: 'Ya se lo di'. Além disso, o objeto indireto costuma vir duplicado: 'Le di el libro a Juan'.",
          examples: [
            { s: "—¿Me prestas el libro? —Sí, te lo presto.", t: "— Você me empresta o livro? — Sim, empresto." },
            { s: "Se lo conté a mi madre.", t: "Contei isso para a minha mãe." },
            { s: "No puedo decírtelo todavía.", t: "Ainda não posso te dizer isso." },
            { s: "Las fotos, ya se las envié.", t: "As fotos, já enviei para ele(a)." }
          ]
        }
      ],
      phrases: [
        { s: "¿Sabes lo que me pasó ayer?", t: "Sabe o que me aconteceu ontem?" },
        { s: "¡No me digas!", t: "Não me diga!" },
        { s: "¿Y qué pasó después?", t: "E o que aconteceu depois?" },
        { s: "Menos mal.", t: "Ainda bem." },
        { s: "¡Qué vergüenza!", t: "Que vergonha!" },
        { s: "Total, que llegamos tardísimo.", t: "Resumindo, chegamos atrasadíssimos." }
      ],
      quiz: [
        { q: "Complete: Cuando llegamos, la película ya ___ .", options: ["ha empezado", "tenía empezado", "había empezado", "empezaba"], a: 2, why: "Ação anterior a outra passada: había + particípio." },
        { q: "Complete: —¿Le diste el regalo a Ana? —Sí, ___ di.", options: ["le lo", "se lo", "lo le", "se le"], a: 1, why: "Le + lo vira se lo." },
        { q: "O que significa 'No me acuerdo'?", options: ["Não me lembro.", "Não acordo.", "Não concordo.", "Não me importo."], a: 0, why: "Acordarse é lembrar-se; acordar é 'despertarse'." },
        { q: "O que significa 'contestar el teléfono'?", options: ["reclamar do telefone", "desligar o telefone", "discordar ao telefone", "atender o telefone"], a: 3, why: "Contestar é responder ou atender." },
        { q: "Complete: Las llaves, voy a ___ mañana. (dar a ti)", options: ["dártelas", "dártelos", "te las dar", "dárselas te"], a: 0, why: "Indireto (te) + direto (las), colados ao infinitivo." },
        { q: "Qual frase está correta?", options: ["Había ya comido.", "Tenía comido ya.", "Ya había comido.", "Ya había comida."], a: 2, why: "Auxiliar haber, particípio invariável e nada entre os dois." }
      ]
    },
    {
      id: "es-b1-6",
      title: "Sociedade e meio ambiente",
      desc: "Discutir problemas atuais usando orações relativas com subjuntivo e os conectores para que e aunque.",
      vocab: [
        { w: "el medio ambiente", t: "o meio ambiente", ex: "Hay que cuidar el medio ambiente.", ext: "É preciso cuidar do meio ambiente." },
        { w: "la contaminación", t: "a poluição", ex: "La contaminación del aire es grave.", ext: "A poluição do ar é grave." },
        { w: "reciclar", t: "reciclar", ex: "En casa reciclamos el vidrio.", ext: "Em casa reciclamos o vidro." },
        { w: "el cambio climático", t: "a mudança climática", ex: "El cambio climático afecta a todos.", ext: "A mudança climática afeta todos." },
        { w: "la sequía", t: "a seca", ex: "La sequía ha destruido las cosechas.", ext: "A seca destruiu as colheitas." },
        { w: "el desarrollo", t: "o desenvolvimento", ex: "El desarrollo económico debe ser justo.", ext: "O desenvolvimento econômico deve ser justo." },
        { w: "el residuo", t: "o resíduo", ex: "La fábrica produce residuos tóxicos.", ext: "A fábrica produz resíduos tóxicos." },
        { w: "la energía renovable", t: "a energia renovável", ex: "El país invierte en energía renovable.", ext: "O país investe em energia renovável." },
        { w: "proteger", t: "proteger", ex: "Debemos proteger los bosques.", ext: "Devemos proteger as florestas." },
        { w: "el ciudadano", t: "o cidadão", ex: "Los ciudadanos exigen cambios.", ext: "Os cidadãos exigem mudanças." },
        { w: "el gobierno", t: "o governo", ex: "El gobierno aprobó nuevas medidas.", ext: "O governo aprovou novas medidas." },
        { w: "la ley", t: "a lei", ex: "La ley prohíbe fumar en los bares.", ext: "A lei proíbe fumar nos bares." },
        { w: "el derecho", t: "o direito", ex: "Todos tenemos derecho a la educación.", ext: "Todos temos direito à educação." },
        { w: "sostenible", t: "sustentável", ex: "Buscamos un modelo más sostenible.", ext: "Buscamos um modelo mais sustentável." }
      ],
      grammar: [
        { title: "Orações relativas: indicativo ou subjuntivo",
          explain: "Quando o antecedente é conhecido ou concreto, a oração relativa vai no indicativo: 'Tengo un amigo que habla chino'. Quando é desconhecido, hipotético ou negado, vai no subjuntivo: 'Busco a alguien que hable chino', 'No hay nadie que hable chino'. O mesmo vale para donde, como e quien: 'Iremos donde tú quieras'. Erro típico de brasileiros: usar o futuro do subjuntivo português ('alguien que hablar', 'donde tú quisieres'); em espanhol usa-se o presente do subjuntivo.",
          examples: [
            { s: "Vivo en una ciudad que tiene muchos parques.", t: "Moro em uma cidade que tem muitos parques." },
            { s: "Quiero vivir en una ciudad que tenga muchos parques.", t: "Quero morar em uma cidade que tenha muitos parques." },
            { s: "No conozco a nadie que recicle tanto.", t: "Não conheço ninguém que recicle tanto." },
            { s: "Haz lo que quieras.", t: "Faça o que você quiser." }
          ]
        },
        { title: "Para que e aunque",
          explain: "Para que (finalidade com sujeito diferente) sempre pede subjuntivo: 'Te lo explico para que lo entiendas'. Com o mesmo sujeito, usa-se para + infinitivo: 'Estudio para aprender'. Atenção: o espanhol não tem infinitivo flexionado, então 'para eles entenderem' vira 'para que entiendan'. Aunque + indicativo apresenta um fato real (embora, apesar de que): 'Aunque llueve, salgo'. Aunque + subjuntivo apresenta algo hipotético ou que não importa (mesmo que): 'Aunque llueva, saldré'. Note que 'embora' pede subjuntivo em português, mas 'aunque' com fato real pede indicativo.",
          examples: [
            { s: "Hablo despacio para que me entiendan.", t: "Falo devagar para que me entendam." },
            { s: "Reciclamos para reducir los residuos.", t: "Reciclamos para reduzir os resíduos." },
            { s: "Aunque es caro, vale la pena.", t: "Embora seja caro, vale a pena." },
            { s: "Aunque sea caro, lo compraré.", t: "Mesmo que seja caro, vou comprar." }
          ]
        }
      ],
      phrases: [
        { s: "Hay que hacer algo ya.", t: "É preciso fazer alguma coisa já." },
        { s: "Cada uno debe poner de su parte.", t: "Cada um deve fazer a sua parte." },
        { s: "No hay nada que podamos hacer.", t: "Não há nada que possamos fazer." },
        { s: "Es un problema que nos afecta a todos.", t: "É um problema que afeta todos nós." },
        { s: "Aunque no lo parezca, es urgente.", t: "Mesmo que não pareça, é urgente." },
        { s: "Lo digo para que lo sepas.", t: "Digo isso para que você saiba." }
      ],
      quiz: [
        { q: "Complete: Busco un piso que ___ terraza. (tener)", options: ["tiene", "tenga", "tener", "tendrá"], a: 1, why: "Antecedente desconhecido: subjuntivo." },
        { q: "Complete: Te llamo para que ___ la noticia. (tú, saber)", options: ["sabes", "saber", "sepas", "sabrás"], a: 2, why: "Para que sempre pede subjuntivo: sepas." },
        { q: "Complete: Aunque ___ mañana, iremos a la playa. (llover, hipótese)", options: ["llueva", "llueve", "llover", "llovió"], a: 0, why: "Aunque com hipótese futura (mesmo que): subjuntivo." },
        { q: "Como se diz 'para eles entenderem'?", options: ["para ellos entenderen", "para entender ellos", "para que entienden", "para que entiendan"], a: 3, why: "Não há infinitivo flexionado: para que + subjuntivo." },
        { q: "Complete: Tengo un vecino que ___ en el gobierno. (trabajar)", options: ["trabaje", "trabaja", "trabajar", "trabajase"], a: 1, why: "Antecedente conhecido e real: indicativo." },
        { q: "O que significa 'la contaminación'?", options: ["a contagem", "o contágio", "a poluição", "a contenção"], a: 2, why: "Contaminación é poluição." }
      ]
    }
  ]
};
