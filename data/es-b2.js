window.COURSE_DATA = window.COURSE_DATA || {};
window.COURSE_DATA.es = window.COURSE_DATA.es || {};
window.COURSE_DATA.es.B2 = {
  title: "Intermediário avançado",
  goal: "Ao terminar, você consegue argumentar em debates, formular hipóteses irreais, relatar o que outros disseram e ligar ideias com conectores variados, com fluência e poucos erros.",
  units: [
    {
      id: "es-b2-1",
      title: "Relações, sentimentos e hipóteses",
      desc: "Falar de relações pessoais usando o imperfecto de subjuntivo e as condicionais irreais do presente.",
      vocab: [
        { w: "la confianza", t: "a confiança", ex: "La confianza es la base de la amistad.", ext: "A confiança é a base da amizade." },
        { w: "el rencor", t: "o rancor", ex: "No le guardo rencor.", ext: "Não guardo rancor dele." },
        { w: "echar de menos", t: "sentir saudade, sentir falta", ex: "Echo de menos a mi familia.", ext: "Sinto saudade da minha família." },
        { w: "arrepentirse", t: "arrepender-se", ex: "Me arrepiento de lo que dije.", ext: "Eu me arrependo do que disse." },
        { w: "la envidia", t: "a inveja", ex: "Le tiene envidia a su hermano.", ext: "Ele tem inveja do irmão." },
        { w: "los celos", t: "o ciúme", ex: "Tiene celos de su compañera.", ext: "Ele tem ciúme da colega." },
        { w: "apoyar", t: "apoiar", ex: "Mis padres siempre me apoyaron.", ext: "Meus pais sempre me apoiaram." },
        { w: "discutir", t: "brigar, discutir (em geral com conflito)", ex: "Discutieron por una tontería.", ext: "Eles brigaram por uma bobagem." },
        { w: "reconciliarse", t: "reconciliar-se, fazer as pazes", ex: "Se reconciliaron al día siguiente.", ext: "Eles fizeram as pazes no dia seguinte." },
        { w: "la pareja", t: "o casal; o parceiro, a parceira", ex: "Vive con su pareja desde hace años.", ext: "Ela mora com o parceiro há anos." },
        { w: "soportar", t: "suportar, aguentar", ex: "No soporto que me mientan.", ext: "Não suporto que mintam para mim." },
        { w: "la vergüenza", t: "a vergonha", ex: "Me dio vergüenza hablar en público.", ext: "Fiquei com vergonha de falar em público." },
        { w: "el cariño", t: "o carinho", ex: "Le tengo mucho cariño a esta ciudad.", ext: "Tenho muito carinho por esta cidade." },
        { w: "decepcionar", t: "decepcionar", ex: "No quiero decepcionar a nadie.", ext: "Não quero decepcionar ninguém." }
      ],
      grammar: [
        { title: "Imperfecto de subjuntivo: formação e usos",
          explain: "Forma-se a partir da terceira pessoa do plural do indefinido, trocando -ron por -ra ou -se: hablaron → hablara/hablase; tuvieron → tuviera/tuviese; fueron → fuera/fuese; dijeron → dijera. As duas séries são equivalentes; -ra é mais frequente. Usa-se nos mesmos contextos do presente do subjuntivo quando o verbo principal está no passado ou no condicional: 'Quería que vinieras', 'Me gustaría que vinieras'. A forma de nosotros leva acento: habláramos, tuviéramos. Erro típico de brasileiros: copiar o português ('falasse' → 'hablasse', 'tivesse' → 'tuvesse') ou manter o presente ('Quería que vengas').",
          examples: [
            { s: "Quería que me dijeras la verdad.", t: "Eu queria que você me dissesse a verdade." },
            { s: "Me gustaría que fuéramos más sinceros.", t: "Eu gostaria que fôssemos mais sinceros." },
            { s: "No creía que fuera tan difícil.", t: "Eu não achava que fosse tão difícil." },
            { s: "Le pedí que me apoyara.", t: "Pedi a ele que me apoiasse." }
          ]
        },
        { title: "Orações condicionais irreais do presente",
          explain: "Para hipóteses improváveis ou contrárias à realidade atual: si + imperfecto de subjuntivo, condicional simple. 'Si tuviera tiempo, iría'. Depois de 'si' condicional nunca se usa condicional, futuro nem presente do subjuntivo: 'si tendría', 'si tendré' e 'si tenga' são erros. Para condições reais usa-se si + presente de indicativo: 'Si tengo tiempo, voy'. Erro típico de brasileiros: 'Si yo tener tiempo' ou 'Si yo tuvesse'. A fórmula 'Yo que tú' ou 'Yo en tu lugar' + condicional serve para aconselhar.",
          examples: [
            { s: "Si tuviera más confianza, se lo diría.", t: "Se eu tivesse mais confiança, diria a ele." },
            { s: "Si no discutierais tanto, seríais más felices.", t: "Se vocês não brigassem tanto, seriam mais felizes." },
            { s: "¿Qué harías si te mintiera tu pareja?", t: "O que você faria se o seu parceiro mentisse para você?" },
            { s: "Si puedo, te llamo esta noche.", t: "Se eu puder, ligo para você hoje à noite." }
          ]
        }
      ],
      phrases: [
        { s: "Si yo fuera tú, hablaría con él.", t: "Se eu fosse você, falaria com ele." },
        { s: "Me gustaría que me escucharas.", t: "Eu gostaria que você me escutasse." },
        { s: "No es para tanto.", t: "Não é para tanto." },
        { s: "Te echo mucho de menos.", t: "Sinto muito a sua falta." },
        { s: "Hicieron las paces.", t: "Fizeram as pazes." },
        { s: "Me sacas de quicio.", t: "Você me tira do sério." }
      ],
      quiz: [
        { q: "Complete: Si ___ dinero, viajaría más. (yo, tener)", options: ["tendría", "tuviera", "tengo", "tuvesse"], a: 1, why: "Hipótese irreal: si + imperfecto de subjuntivo." },
        { q: "Complete: Quería que tú ___ conmigo. (venir)", options: ["vengas", "venías", "vinieras", "vendrías"], a: 2, why: "Verbo principal no passado: imperfecto de subjuntivo." },
        { q: "Complete: Si fuera rico, ___ una casa en la playa. (comprar)", options: ["compraría", "comprara", "compraré", "compraba"], a: 0, why: "A oração principal vai no condicional simple." },
        { q: "O que significa 'echar de menos'?", options: ["jogar fora", "menosprezar", "diminuir", "sentir saudade"], a: 3, why: "Echar de menos é sentir falta de alguém ou de algo." },
        { q: "Qual é o imperfecto de subjuntivo de 'decir' (yo)?", options: ["diciera", "dijera", "dijiera", "decira"], a: 1, why: "De 'dijeron': dijera." },
        { q: "Qual frase está correta?", options: ["Si tendría tiempo, iría.", "Si tenga tiempo, voy.", "Si tengo tiempo, voy.", "Si tendré tiempo, iré."], a: 2, why: "Condição real: si + presente de indicativo." }
      ]
    },
    {
      id: "es-b2-2",
      title: "Arrependimentos e passados alternativos",
      desc: "Imaginar como o passado poderia ter sido com as condicionais do terceiro tipo, como si e ojalá.",
      vocab: [
        { w: "equivocarse", t: "enganar-se, errar", ex: "Me equivoqué de calle.", ext: "Errei de rua." },
        { w: "el remordimiento", t: "o remorso", ex: "Siente remordimientos por lo que hizo.", ext: "Ele sente remorso pelo que fez." },
        { w: "la oportunidad", t: "a oportunidade", ex: "Perdí una gran oportunidad.", ext: "Perdi uma grande oportunidade." },
        { w: "desperdiciar", t: "desperdiçar", ex: "No desperdicies tu talento.", ext: "Não desperdice o seu talento." },
        { w: "la culpa", t: "a culpa", ex: "No fue culpa tuya.", ext: "Não foi culpa sua." },
        { w: "asumir", t: "assumir (responsabilidade, risco)", ex: "Tienes que asumir las consecuencias.", ext: "Você tem que assumir as consequências." },
        { w: "el acierto", t: "o acerto", ex: "Contratarla fue un acierto.", ext: "Contratá-la foi um acerto." },
        { w: "el fallo", t: "a falha, o erro; a sentença (judicial)", ex: "Fue un fallo del sistema.", ext: "Foi uma falha do sistema." },
        { w: "la consecuencia", t: "a consequência", ex: "Toda decisión tiene consecuencias.", ext: "Toda decisão tem consequências." },
        { w: "de haberlo sabido", t: "se eu soubesse, se tivesse sabido", ex: "De haberlo sabido, no habría venido.", ext: "Se eu soubesse, não teria vindo." },
        { w: "atreverse", t: "atrever-se, ter coragem", ex: "No me atreví a decírselo.", ext: "Não tive coragem de dizer a ele." },
        { w: "la suerte", t: "a sorte", ex: "Tuviste mucha suerte.", ext: "Você teve muita sorte." },
        { w: "el azar", t: "o acaso (falso amigo: não é azar no sentido de má sorte)", ex: "Nos conocimos por azar.", ext: "Nós nos conhecemos por acaso." },
        { w: "lamentar", t: "lamentar", ex: "Lamento no haber estado allí.", ext: "Lamento não ter estado lá." }
      ],
      grammar: [
        { title: "Condicionais irreais do passado",
          explain: "Para hipóteses sobre o que não aconteceu: si + pluscuamperfecto de subjuntivo (hubiera/hubiese + particípio), condicional compuesto (habría + particípio). 'Si hubiera estudiado, habría aprobado'. Na fala também se ouve 'hubiera' na oração principal ('hubiera aprobado'), o que é aceito. Se a consequência é presente, usa-se o condicional simple: 'Si hubiera dormido, ahora no estaría cansado'. Erro típico de brasileiros: usar tener como auxiliar ('si tuviera estudiado', 'tendría aprobado') por influência de 'se tivesse estudado'.",
          examples: [
            { s: "Si me hubieras avisado, habría ido.", t: "Se você tivesse me avisado, eu teria ido." },
            { s: "Si no hubiera llovido, habríamos salido.", t: "Se não tivesse chovido, teríamos saído." },
            { s: "Si hubiera ahorrado, ahora tendría un piso.", t: "Se eu tivesse economizado, agora teria um apartamento." },
            { s: "¿Qué habrías hecho tú en mi lugar?", t: "O que você teria feito no meu lugar?" }
          ]
        },
        { title: "Como si e ojalá com tempos do passado",
          explain: "Como si (como se) sempre pede imperfecto ou pluscuamperfecto de subjuntivo, nunca presente: 'Habla como si lo supiera todo'. Ojalá + presente de subjuntivo expressa um desejo possível ('Ojalá venga'); com imperfecto, um desejo improvável ou irreal no presente ('Ojalá viniera'); com pluscuamperfecto, um desejo impossível sobre o passado ('Ojalá hubiera venido'). Ojalá não leva 'que' obrigatório e nunca se combina com indicativo. Erro típico: 'como si sabe' ou 'ojalá viene'.",
          examples: [
            { s: "Me trata como si fuera un niño.", t: "Ele me trata como se eu fosse uma criança." },
            { s: "Ojalá tuviera más tiempo libre.", t: "Quem dera eu tivesse mais tempo livre." },
            { s: "Ojalá no hubiera dicho nada.", t: "Quem dera eu não tivesse dito nada." },
            { s: "Actúa como si no hubiera pasado nada.", t: "Ele age como se nada tivesse acontecido." }
          ]
        }
      ],
      phrases: [
        { s: "Tendría que haberlo pensado mejor.", t: "Eu deveria ter pensado melhor." },
        { s: "A lo hecho, pecho.", t: "O que está feito, está feito." },
        { s: "No sirve de nada lamentarse.", t: "Não adianta nada se lamentar." },
        { s: "Menos mal que no fui.", t: "Ainda bem que não fui." },
        { s: "Si lo llego a saber, no vengo.", t: "Se eu soubesse, não teria vindo. (coloquial)" },
        { s: "Podría haber sido peor.", t: "Poderia ter sido pior." }
      ],
      quiz: [
        { q: "Complete: Si ___ antes, habríamos llegado a tiempo. (nosotros, salir)", options: ["saldríamos", "hubiéramos salido", "tuviéramos salido", "habíamos salido"], a: 1, why: "Hipótese irreal no passado: si + hubiera + particípio." },
        { q: "Complete: Habla como si ___ el jefe. (ser)", options: ["es", "sea", "sería", "fuera"], a: 3, why: "Como si pede imperfecto de subjuntivo." },
        { q: "Complete: Si hubiera estudiado, ___ el examen. (aprobar)", options: ["habría aprobado", "tendría aprobado", "aprobaré", "apruebe"], a: 0, why: "Consequência passada irreal: condicional compuesto com haber." },
        { q: "O que significa 'por azar'?", options: ["por má sorte", "por castigo", "por acaso", "por erro"], a: 2, why: "Azar em espanhol é acaso; má sorte é 'mala suerte'." },
        { q: "'Ojalá hubiera aceptado el trabajo' expressa:", options: ["um plano futuro", "um desejo impossível sobre o passado", "uma ordem", "um hábito"], a: 1, why: "Ojalá + pluscuamperfecto de subjuntivo: desejo sobre algo que não ocorreu." },
        { q: "Complete: Si hubiera dormido bien, ahora no ___ cansado. (estar)", options: ["estuviera", "habría estado", "estaría", "estaré"], a: 2, why: "Consequência no presente: condicional simple." }
      ]
    },
    {
      id: "es-b2-3",
      title: "Mídia e discurso indireto",
      desc: "Relatar notícias, declarações, perguntas e ordens ajustando tempos verbais e referências.",
      vocab: [
        { w: "el titular", t: "a manchete", ex: "El titular de hoy es alarmante.", ext: "A manchete de hoje é alarmante." },
        { w: "la noticia", t: "a notícia", ex: "La noticia se publicó ayer.", ext: "A notícia foi publicada ontem." },
        { w: "el periodista", t: "o jornalista", ex: "El periodista entrevistó al ministro.", ext: "O jornalista entrevistou o ministro." },
        { w: "la rueda de prensa", t: "a coletiva de imprensa", ex: "El entrenador dio una rueda de prensa.", ext: "O treinador deu uma coletiva de imprensa." },
        { w: "afirmar", t: "afirmar", ex: "El testigo afirmó que no vio nada.", ext: "A testemunha afirmou que não viu nada." },
        { w: "negar", t: "negar", ex: "Negó haber recibido el dinero.", ext: "Ele negou ter recebido o dinheiro." },
        { w: "advertir", t: "advertir, avisar; notar", ex: "Nos advirtieron de que había riesgo.", ext: "Avisaram-nos de que havia risco." },
        { w: "asegurar", t: "garantir, assegurar", ex: "Aseguró que dimitiría.", ext: "Ele garantiu que renunciaria." },
        { w: "la fuente", t: "a fonte", ex: "Según fuentes oficiales, no hay heridos.", ext: "Segundo fontes oficiais, não há feridos." },
        { w: "el rumor", t: "o boato", ex: "Corre el rumor de que van a cerrar.", ext: "Corre o boato de que vão fechar." },
        { w: "desmentir", t: "desmentir", ex: "La empresa desmintió la información.", ext: "A empresa desmentiu a informação." },
        { w: "difundir", t: "divulgar, difundir", ex: "El vídeo se difundió por las redes.", ext: "O vídeo foi divulgado pelas redes." },
        { w: "la portada", t: "a capa, a primeira página", ex: "Salió en la portada del periódico.", ext: "Saiu na primeira página do jornal." },
        { w: "según", t: "segundo, de acordo com", ex: "Según el informe, el paro ha bajado.", ext: "Segundo o relatório, o desemprego caiu." }
      ],
      grammar: [
        { title: "Estilo indireto: mudança de tempos",
          explain: "Quando o verbo introdutor está no passado (dijo, afirmó, explicó), os tempos recuam: presente → imperfecto; indefinido e perfecto → pluscuamperfecto (o indefinido também pode se manter); futuro → condicional. O imperfecto e o pluscuamperfecto não mudam. Também mudam as referências: hoy → ese día, mañana → al día siguiente, aquí → allí, este → ese/aquel. As perguntas são introduzidas por 'si' ou pelo interrogativo, que mantém o acento: 'Me preguntó dónde vivía'. Se o verbo introdutor está no presente (dice que), nada muda.",
          examples: [
            { s: "Dijo que estaba cansado.", t: "Ele disse que estava cansado. (original: 'Estoy cansado')" },
            { s: "Aseguró que vendría al día siguiente.", t: "Ele garantiu que viria no dia seguinte. (original: 'Vendré mañana')" },
            { s: "Me preguntó si había leído la noticia.", t: "Ele me perguntou se eu tinha lido a notícia." },
            { s: "Explicó que ya había terminado el informe.", t: "Ele explicou que já tinha terminado o relatório." }
          ]
        },
        { title: "Ordens e pedidos em estilo indireto",
          explain: "O imperativo vira subjuntivo no estilo indireto. Com verbo introdutor no presente, usa-se presente de subjuntivo: 'Dice que vengas'. Com verbo no passado, imperfecto de subjuntivo: 'Dijo que vinieras'. O mesmo acontece com pedir, ordenar, aconsejar, rogar e recomendar. O português admite 'ele disse para eu vir'; em espanhol culto essa construção com para + infinitivo não funciona: usa-se 'me dijo que viniera'. Atenção: 'decir que + indicativo' informa, 'decir que + subjuntivo' ordena.",
          examples: [
            { s: "Me dijo que lo llamara más tarde.", t: "Ele me disse para ligar para ele mais tarde." },
            { s: "El médico me aconsejó que descansara.", t: "O médico me aconselhou a descansar." },
            { s: "Dice que esperes aquí.", t: "Ele está dizendo para você esperar aqui." },
            { s: "Nos pidieron que no difundiéramos el rumor.", t: "Pediram que não divulgássemos o boato." }
          ]
        }
      ],
      phrases: [
        { s: "Según tengo entendido...", t: "Pelo que eu sei..." },
        { s: "Por lo visto, van a subir los precios.", t: "Pelo visto, vão aumentar os preços." },
        { s: "Me han contado que te vas.", t: "Contaram-me que você vai embora." },
        { s: "Dicen que es verdad.", t: "Dizem que é verdade." },
        { s: "¿Te has enterado de lo que ha pasado?", t: "Você ficou sabendo do que aconteceu?" },
        { s: "No me lo puedo creer.", t: "Não dá para acreditar." }
      ],
      quiz: [
        { q: "Passe para o estilo indireto: 'Estoy enfermo'. → Dijo que ___ enfermo.", options: ["está", "estaba", "estuviera", "estaría"], a: 1, why: "Presente recua para imperfecto de indicativo." },
        { q: "Passe para o estilo indireto: 'Llegaré tarde'. → Dijo que ___ tarde.", options: ["llegará", "llegue", "llegaría", "llegara"], a: 2, why: "Futuro recua para condicional." },
        { q: "Passe para o estilo indireto: '¡Ven aquí!' → Me dijo que ___ allí.", options: ["fuera", "iba", "iría", "voy"], a: 0, why: "Imperativo vira imperfecto de subjuntivo; 'venir aquí' vira 'ir allí'." },
        { q: "O que é 'el titular'?", options: ["o dono", "o título de eleitor", "o titular da conta", "a manchete"], a: 3, why: "No jornalismo, titular é a manchete." },
        { q: "Complete: Me preguntó ___ quería café.", options: ["que", "si", "se", "cuál"], a: 1, why: "Pergunta sem interrogativo é introduzida por 'si'." },
        { q: "Em estilo indireto no passado, 'mañana' vira:", options: ["hoy", "ayer", "al día siguiente", "el día anterior"], a: 2, why: "Mañana → al día siguiente." }
      ]
    },
    {
      id: "es-b2-4",
      title: "Conectores e coesão do texto",
      desc: "Organizar ideias com conectores de contraste, causa, consequência e condição.",
      vocab: [
        { w: "sin embargo", t: "no entanto, porém", ex: "Es caro; sin embargo, vale la pena.", ext: "É caro; no entanto, vale a pena." },
        { w: "no obstante", t: "não obstante, contudo", ex: "Llovía; no obstante, salimos.", ext: "Chovia; contudo, saímos." },
        { w: "a pesar de", t: "apesar de", ex: "A pesar del frío, fuimos a la playa.", ext: "Apesar do frio, fomos à praia." },
        { w: "por lo tanto", t: "portanto", ex: "No hay pruebas; por lo tanto, es inocente.", ext: "Não há provas; portanto, ele é inocente." },
        { w: "puesto que", t: "visto que, já que", ex: "Puesto que no vienes, iré solo.", ext: "Já que você não vem, irei sozinho." },
        { w: "ya que", t: "já que", ex: "Ya que estás aquí, ayúdame.", ext: "Já que você está aqui, me ajude." },
        { w: "en cambio", t: "em compensação, já (contraste)", ex: "Él es tímido; ella, en cambio, es muy abierta.", ext: "Ele é tímido; já ela é muito extrovertida." },
        { w: "además", t: "além disso", ex: "Es barato y, además, está cerca.", ext: "É barato e, além disso, fica perto." },
        { w: "es decir", t: "ou seja, isto é", ex: "Llega el lunes, es decir, pasado mañana.", ext: "Ele chega na segunda, ou seja, depois de amanhã." },
        { w: "por un lado", t: "por um lado", ex: "Por un lado me gusta; por otro, me asusta.", ext: "Por um lado eu gosto; por outro, me assusta." },
        { w: "en resumen", t: "em resumo", ex: "En resumen, el plan no funcionó.", ext: "Em resumo, o plano não funcionou." },
        { w: "de hecho", t: "de fato, na verdade", ex: "No es difícil; de hecho, es muy fácil.", ext: "Não é difícil; na verdade, é muito fácil." },
        { w: "así que", t: "então, por isso", ex: "Estaba cerrado, así que volvimos a casa.", ext: "Estava fechado, então voltamos para casa." },
        { w: "siempre que", t: "desde que (condição); sempre que", ex: "Puedes salir siempre que vuelvas pronto.", ext: "Você pode sair desde que volte cedo." }
      ],
      grammar: [
        { title: "Contraste e causa: pero, sino, aunque, a pesar de, porque, como",
          explain: "Pero acrescenta uma restrição; sino corrige uma negação anterior ('No es rojo, sino azul') e vira 'sino que' diante de verbo conjugado. A pesar de vai com substantivo ou infinitivo, e 'a pesar de que' com oração. Para a causa: porque vem no meio da frase; como, com valor causal, vem obrigatoriamente no início ('Como llovía, no salí'); ya que e puesto que são mais formais. Erro típico de brasileiros: usar 'pero' onde cabe 'sino' (o português usa 'mas' nos dois casos) e escrever 'mas' — em espanhol 'mas' sem acento é arcaico; 'más' com acento é 'mais'.",
          examples: [
            { s: "No quiero té, sino café.", t: "Não quero chá, mas sim café." },
            { s: "No solo llegó tarde, sino que además no avisó.", t: "Ele não só chegou atrasado como também não avisou." },
            { s: "Como no tenía dinero, me quedé en casa.", t: "Como eu não tinha dinheiro, fiquei em casa." },
            { s: "A pesar de que estaba enfermo, fue a trabajar.", t: "Apesar de estar doente, ele foi trabalhar." }
          ]
        },
        { title: "Conectores condicionais e finais com subjuntivo",
          explain: "Além de 'si', há conectores condicionais que sempre pedem subjuntivo: siempre que e con tal de que (desde que), a no ser que e a menos que (a não ser que), en caso de que (caso), salvo que. Também pedem subjuntivo: sin que, antes de que, a fin de que, con el fin de que. A concordância temporal se mantém: presente de subjuntivo com verbo principal no presente ou futuro; imperfecto com passado ou condicional. Erro típico de brasileiros: usar infinitivo flexionado ('sin ellos saberen') ou indicativo depois desses conectores.",
          examples: [
            { s: "Iré, a no ser que llueva.", t: "Irei, a não ser que chova." },
            { s: "Te lo presto con tal de que me lo devuelvas.", t: "Empresto desde que você me devolva." },
            { s: "En caso de que haya problemas, llámame.", t: "Caso haja problemas, me ligue." },
            { s: "Salió sin que nadie lo viera.", t: "Ele saiu sem que ninguém o visse." }
          ]
        }
      ],
      phrases: [
        { s: "En primer lugar, hay que definir el problema.", t: "Em primeiro lugar, é preciso definir o problema." },
        { s: "Por otro lado, no podemos ignorar los costes.", t: "Por outro lado, não podemos ignorar os custos." },
        { s: "Dicho de otro modo, no es viable.", t: "Em outras palavras, não é viável." },
        { s: "En cuanto a los plazos, no hay cambios.", t: "Quanto aos prazos, não há mudanças." },
        { s: "Para terminar, quiero dar las gracias.", t: "Para terminar, quero agradecer." },
        { s: "Al fin y al cabo, es tu decisión.", t: "Afinal de contas, a decisão é sua." }
      ],
      quiz: [
        { q: "Complete: No es español, ___ argentino.", options: ["pero", "sino", "mas", "aunque"], a: 1, why: "Correção de uma negação: sino." },
        { q: "Complete: ___ llovía mucho, cancelaron el partido. (causa no início)", options: ["Porque", "Sino", "Como", "Así que"], a: 2, why: "Como causal vem no início da frase." },
        { q: "Complete: Iremos a la playa a no ser que ___ . (llover)", options: ["llueva", "llueve", "lloverá", "llover"], a: 0, why: "A no ser que sempre pede subjuntivo." },
        { q: "Qual conector expressa consequência?", options: ["sin embargo", "a pesar de", "puesto que", "por lo tanto"], a: 3, why: "Por lo tanto introduz a consequência." },
        { q: "Complete: Puedes usar mi coche ___ lo cuides. (condição)", options: ["sin embargo", "siempre que", "de hecho", "en cambio"], a: 1, why: "Siempre que + subjuntivo = desde que." },
        { q: "Complete: No solo cocina, ___ también limpia.", options: ["sino", "pero que", "sino que", "aunque"], a: 2, why: "Diante de verbo conjugado usa-se sino que." }
      ]
    },
    {
      id: "es-b2-5",
      title: "Debate e argumentação",
      desc: "Defender posições, usar construções passivas e impessoais e expressar mudanças com os verbos de cambio.",
      vocab: [
        { w: "debatir", t: "debater", ex: "Hoy debatimos sobre la educación pública.", ext: "Hoje debatemos sobre a educação pública." },
        { w: "el argumento", t: "o argumento; o enredo", ex: "Su argumento no me convence.", ext: "O argumento dele não me convence." },
        { w: "plantear", t: "levantar, propor (uma questão)", ex: "Quiero plantear una pregunta.", ext: "Quero levantar uma questão." },
        { w: "rebatir", t: "rebater, refutar", ex: "Rebatió todas las críticas.", ext: "Ele rebateu todas as críticas." },
        { w: "la postura", t: "a posição, a postura (opinião)", ex: "Mantiene una postura muy firme.", ext: "Ele mantém uma posição muito firme." },
        { w: "la desigualdad", t: "a desigualdade", ex: "La desigualdad sigue aumentando.", ext: "A desigualdade continua aumentando." },
        { w: "el prejuicio", t: "o preconceito (falso amigo: não é prejuízo)", ex: "Hay muchos prejuicios sobre este tema.", ext: "Há muitos preconceitos sobre este tema." },
        { w: "la polémica", t: "a polêmica", ex: "La ley ha generado mucha polémica.", ext: "A lei gerou muita polêmica." },
        { w: "reivindicar", t: "reivindicar", ex: "Reivindican mejores condiciones laborales.", ext: "Reivindicam melhores condições de trabalho." },
        { w: "la cifra", t: "o número, o dado estatístico", ex: "Las cifras del paro son preocupantes.", ext: "Os números do desemprego são preocupantes." },
        { w: "la encuesta", t: "a pesquisa (de opinião), a enquete", ex: "Según la encuesta, la mayoría está a favor.", ext: "Segundo a pesquisa, a maioria é a favor." },
        { w: "cuestionar", t: "questionar, pôr em dúvida", ex: "Nadie cuestiona su honestidad.", ext: "Ninguém questiona a honestidade dele." },
        { w: "la propuesta", t: "a proposta", ex: "La propuesta fue rechazada.", ext: "A proposta foi rejeitada." },
        { w: "respaldar", t: "respaldar, apoiar", ex: "Los datos respaldan esta teoría.", ext: "Os dados respaldam esta teoria." }
      ],
      grammar: [
        { title: "Voz passiva, passiva refleja e se impessoal",
          explain: "A passiva com ser + particípio (concordando com o sujeito) existe, mas é bem menos usada do que em português e fica restrita à linguagem escrita: 'La ley fue aprobada por el Congreso'. Na fala prefere-se a passiva refleja, com se + verbo concordando com o substantivo: 'Se aprobó la ley', 'Se venden pisos'. O se impessoal fica sempre no singular e aparece com verbos sem objeto ou com objeto de pessoa introduzido por 'a': 'Se vive bien aquí', 'Se busca a los culpables'. Erro típico de brasileiros: abusar da passiva com ser e não concordar o verbo ('Se vende pisos').",
          examples: [
            { s: "La propuesta fue rechazada por la oposición.", t: "A proposta foi rejeitada pela oposição." },
            { s: "Se han publicado nuevas cifras.", t: "Foram publicados novos números." },
            { s: "En España se cena muy tarde.", t: "Na Espanha janta-se muito tarde." },
            { s: "Se respeta a los mayores.", t: "Respeitam-se os mais velhos." }
          ]
        },
        { title: "Verbos de cambio: equivalentes de ficar, virar e tornar-se",
          explain: "O espanhol não tem um verbo único para 'ficar' ou 'tornar-se'. Ponerse + adjetivo indica mudança rápida e passageira de humor ou aspecto: ponerse nervioso, rojo, triste. Volverse indica mudança profunda de caráter, geralmente involuntária: volverse loco, desconfiado. Hacerse indica mudança voluntária ou gradual de profissão, ideologia ou condição: hacerse médico, rico, vegetariano. Quedarse indica o estado resultante de algo: quedarse solo, sin trabajo, embarazada, sorprendido. Convertirse en e llegar a ser acompanham substantivos e indicam transformação ou conquista. Erro típico: usar 'quedar' ou 'ficar' para tudo.",
          examples: [
            { s: "Se puso rojo cuando lo criticaron.", t: "Ele ficou vermelho quando o criticaram." },
            { s: "Con los años se ha vuelto muy desconfiado.", t: "Com os anos ele ficou muito desconfiado." },
            { s: "Se hizo abogada a los treinta años.", t: "Ela se tornou advogada aos trinta anos." },
            { s: "Me quedé sin palabras.", t: "Fiquei sem palavras." }
          ]
        }
      ],
      phrases: [
        { s: "Desde mi punto de vista, la medida es injusta.", t: "Do meu ponto de vista, a medida é injusta." },
        { s: "No comparto esa opinión.", t: "Não compartilho dessa opinião." },
        { s: "Hasta cierto punto tienes razón, pero...", t: "Até certo ponto você tem razão, mas..." },
        { s: "Eso no tiene nada que ver.", t: "Isso não tem nada a ver." },
        { s: "Permíteme que te interrumpa.", t: "Permita que eu o interrompa." },
        { s: "Volviendo al tema...", t: "Voltando ao assunto..." }
      ],
      quiz: [
        { q: "Complete: Se ___ muchos pisos en este barrio. (vender)", options: ["vende", "venden", "vendido", "es vendido"], a: 1, why: "Na passiva refleja o verbo concorda com 'pisos': se venden." },
        { q: "Complete: Al oír la noticia, ___ muy nervioso.", options: ["se hizo", "se volvió", "se puso", "llegó a ser"], a: 2, why: "Mudança rápida e passageira de humor: ponerse." },
        { q: "O que significa 'el prejuicio'?", options: ["o preconceito", "o prejuízo", "o processo", "o juízo"], a: 0, why: "Prejuicio é preconceito; prejuízo é 'perjuicio' ou 'pérdida'." },
        { q: "Complete: Después del accidente ___ ciego.", options: ["se puso", "se hizo", "se convirtió", "se quedó"], a: 3, why: "Estado resultante de um fato: quedarse." },
        { q: "Complete: Estudió mucho y ___ ingeniero.", options: ["se puso", "se hizo", "se quedó", "se volvió en"], a: 1, why: "Mudança voluntária de profissão: hacerse." },
        { q: "Qual frase é a mais natural na fala?", options: ["La ley es aprobada ayer.", "Se aprobaron la ley ayer.", "Se aprobó la ley ayer.", "Aprobose por ellos la ley."], a: 2, why: "Passiva refleja com concordância no singular." }
      ]
    },
    {
      id: "es-b2-6",
      title: "Tecnologia e suposições",
      desc: "Falar do mundo digital, fazer suposições com futuro e condicional e dominar adjetivos que mudam com ser e estar.",
      vocab: [
        { w: "el dispositivo", t: "o dispositivo, o aparelho", ex: "Puedes verlo en cualquier dispositivo.", ext: "Você pode ver em qualquer dispositivo." },
        { w: "la pantalla", t: "a tela", ex: "Paso demasiadas horas frente a la pantalla.", ext: "Passo horas demais em frente à tela." },
        { w: "la red", t: "a rede", ex: "Las redes sociales han cambiado la comunicación.", ext: "As redes sociais mudaram a comunicação." },
        { w: "descargar", t: "baixar (arquivos); descarregar", ex: "Descargué la aplicación gratis.", ext: "Baixei o aplicativo de graça." },
        { w: "el usuario", t: "o usuário", ex: "La plataforma tiene millones de usuarios.", ext: "A plataforma tem milhões de usuários." },
        { w: "la contraseña", t: "a senha", ex: "He olvidado mi contraseña.", ext: "Esqueci minha senha." },
        { w: "el enlace", t: "o link; a ligação", ex: "Te mando el enlace por correo.", ext: "Mando o link por e-mail." },
        { w: "la herramienta", t: "a ferramenta", ex: "Es una herramienta muy útil.", ext: "É uma ferramenta muito útil." },
        { w: "el correo electrónico", t: "o e-mail", ex: "Escríbeme un correo electrónico.", ext: "Escreva-me um e-mail." },
        { w: "el archivo", t: "o arquivo", ex: "No puedo abrir el archivo.", ext: "Não consigo abrir o arquivo." },
        { w: "actualizar", t: "atualizar", ex: "Tengo que actualizar el sistema.", ext: "Tenho que atualizar o sistema." },
        { w: "la inteligencia artificial", t: "a inteligência artificial", ex: "La inteligencia artificial avanza muy rápido.", ext: "A inteligência artificial avança muito rápido." },
        { w: "la privacidad", t: "a privacidade", ex: "Me preocupa la privacidad de mis datos.", ext: "Preocupa-me a privacidade dos meus dados." },
        { w: "el avance", t: "o avanço", ex: "Es un gran avance científico.", ext: "É um grande avanço científico." }
      ],
      grammar: [
        { title: "Futuro e condicional de probabilidade",
          explain: "O futuro simple pode expressar suposição sobre o presente: 'Serán las diez' (devem ser dez horas). O futuro perfecto (habrá + particípio) supõe sobre um passado recente: 'Habrá perdido el tren'. O condicional simple supõe sobre o passado: 'Tendría unos veinte años' (devia ter uns vinte anos). O português prefere 'deve' e 'devia'; em espanhol, 'deber de + infinitivo' também existe, mas o futuro de probabilidade é muito mais idiomático. Erro típico de brasileiros: interpretar '¿Dónde estará?' como futuro real, quando significa 'Onde será que ele está?'.",
          examples: [
            { s: "No contesta; estará ocupado.", t: "Ele não atende; deve estar ocupado." },
            { s: "¿Quién será a estas horas?", t: "Quem será a esta hora?" },
            { s: "Se habrá quedado sin batería.", t: "Ele deve ter ficado sem bateria." },
            { s: "Serían las tres cuando llegó.", t: "Deviam ser três horas quando ele chegou." }
          ]
        },
        { title: "Adjetivos que mudam de sentido com ser e estar",
          explain: "Alguns adjetivos têm significados diferentes conforme o verbo. Ser listo é ser esperto; estar listo é estar pronto. Ser malo é ser mau ou ruim; estar malo é estar doente. Ser aburrido é ser chato; estar aburrido é estar entediado. Ser rico é ter dinheiro; estar rico é estar gostoso. Ser verde é ter a cor verde; estar verde é não estar maduro. Ser atento é ser atencioso; estar atento é prestar atenção. Ser vivo é ser esperto; estar vivo é estar com vida. Erro típico de brasileiros: dizer 'Estoy pronto' (pronto em espanhol significa 'logo, cedo') em vez de 'Estoy listo'.",
          examples: [
            { s: "Tu hija es muy lista.", t: "Sua filha é muito esperta." },
            { s: "¿Estáis listos para salir?", t: "Vocês estão prontos para sair?" },
            { s: "La película es aburrida y yo estoy aburrido.", t: "O filme é chato e eu estou entediado." },
            { s: "El niño está malo y no va al colegio.", t: "O menino está doente e não vai à escola." }
          ]
        }
      ],
      phrases: [
        { s: "Se me ha colgado el ordenador.", t: "Meu computador travou." },
        { s: "¿Me pasas el enlace?", t: "Você me passa o link?" },
        { s: "No tengo cobertura.", t: "Estou sem sinal." },
        { s: "Supongo que tendrás razón.", t: "Suponho que você tenha razão." },
        { s: "Habrá que esperar.", t: "Vai ser preciso esperar." },
        { s: "Estoy enganchado a esta serie.", t: "Estou viciado nesta série." }
      ],
      quiz: [
        { q: "'No ha venido. Estará enfermo.' O futuro aqui expressa:", options: ["um plano", "uma promessa", "uma suposição sobre o presente", "uma ordem"], a: 2, why: "Futuro de probabilidade: ele deve estar doente." },
        { q: "Como se diz 'Estou pronto'?", options: ["Estoy pronto.", "Soy listo.", "Soy pronto.", "Estoy listo."], a: 3, why: "Estar listo = estar pronto; ser listo = ser esperto." },
        { q: "Complete (suposição sobre o passado): Cuando se casó, ___ unos treinta años.", options: ["tendría", "tendrá", "tenga", "tuviera"], a: 0, why: "Condicional de probabilidade para o passado." },
        { q: "O que significa 'la contraseña'?", options: ["o contrato", "a senha", "o contrassenso", "a assinatura"], a: 1, why: "Contraseña é senha." },
        { q: "O que significa 'La sopa está rica'?", options: ["A sopa é cara.", "A sopa tem muito dinheiro.", "A sopa está gostosa.", "A sopa está farta."], a: 2, why: "Estar rico, falando de comida, é estar gostoso." },
        { q: "Complete (suposição sobre passado recente): No está su coche; ya se ___ .", options: ["irá", "habrá ido", "iría", "vaya"], a: 1, why: "Futuro perfecto de probabilidade: habrá ido." }
      ]
    }
  ]
};
