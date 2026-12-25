window.COURSE_DATA = window.COURSE_DATA || {};
window.COURSE_DATA.fr = window.COURSE_DATA.fr || {};
window.COURSE_DATA.fr.B2 = {
  title: "Intermediário avançado",
  goal: "Ao terminar este nível, você consegue argumentar com clareza, relatar o que outros disseram, formular hipóteses sobre o passado, acompanhar notícias e debater temas de sociedade com fluidez.",
  units: [
    {
      id: "fr-b2-1",
      title: "Relatos e ocorrências",
      desc: "Narrar acontecimentos com o plus-que-parfait e dominar a concordância do particípio passado.",
      vocab: [
        { w: "le témoin", t: "a testemunha", ex: "Un témoin a vu la scène depuis sa fenêtre.", ext: "Uma testemunha viu a cena da janela." },
        { w: "le vol", t: "o roubo / o furto", ex: "Le vol a eu lieu pendant la nuit.", ext: "O roubo aconteceu durante a noite." },
        { w: "l'enquête", t: "a investigação", ex: "La police a ouvert une enquête.", ext: "A polícia abriu uma investigação." },
        { w: "le cambrioleur", t: "o arrombador / o ladrão de casas", ex: "Les cambrioleurs étaient entrés par le toit.", ext: "Os ladrões tinham entrado pelo telhado." },
        { w: "l'accident", t: "o acidente", ex: "L'accident s'est produit sur l'autoroute.", ext: "O acidente ocorreu na rodovia." },
        { w: "la victime", t: "a vítima", ex: "La victime a été transportée à l'hôpital.", ext: "A vítima foi levada ao hospital." },
        { w: "le procès", t: "o julgamento / o processo", ex: "Le procès durera trois semaines.", ext: "O julgamento durará três semanas." },
        { w: "avouer", t: "confessar", ex: "Le suspect a fini par avouer.", ext: "O suspeito acabou confessando." },
        { w: "soupçonner", t: "suspeitar de", ex: "La police soupçonne un ancien employé.", ext: "A polícia suspeita de um ex-funcionário." },
        { w: "arrêter", t: "prender / parar", ex: "Deux hommes ont été arrêtés hier.", ext: "Dois homens foram presos ontem." },
        { w: "la preuve", t: "a prova", ex: "Il n'y a aucune preuve contre lui.", ext: "Não há nenhuma prova contra ele." },
        { w: "s'enfuir", t: "fugir", ex: "Le voleur s'est enfui à moto.", ext: "O ladrão fugiu de moto." },
        { w: "le tribunal", t: "o tribunal", ex: "L'affaire sera jugée par le tribunal de Lyon.", ext: "O caso será julgado pelo tribunal de Lyon." },
        { w: "le coupable", t: "o culpado", ex: "On n'a jamais retrouvé le coupable.", ext: "Nunca encontraram o culpado." }
      ],
      grammar: [
        {
          title: "Plus-que-parfait",
          explain: "O plus-que-parfait expressa uma ação anterior a outra ação passada, como o nosso \"tinha feito\". Forma-se com o auxiliar avoir ou être no imparfait + particípio passado: j'avais vu, elle était partie. A escolha do auxiliar e as regras de concordância são as mesmas do passé composé. É indispensável nas narrativas para voltar no tempo e também no discurso indireto. Evite o erro de usar o passé composé para as duas ações quando há claramente uma anterior à outra.",
          examples: [
            { s: "Quand la police est arrivée, le voleur s'était déjà enfui.", t: "Quando a polícia chegou, o ladrão já tinha fugido." },
            { s: "Elle a reconnu l'homme qu'elle avait vu la veille.", t: "Ela reconheceu o homem que tinha visto na véspera." },
            { s: "Nous n'avions jamais entendu une histoire pareille.", t: "Nós nunca tínhamos ouvido uma história assim." },
            { s: "Il a avoué qu'il avait menti.", t: "Ele confessou que tinha mentido." }
          ]
        },
        {
          title: "Concordância do particípio com o objeto direto anteposto",
          explain: "Com o auxiliar avoir, o particípio não concorda com o sujeito, mas concorda com o objeto direto quando este aparece antes do verbo, seja como pronome (le, la, les, me, te), seja como relativo que, seja em perguntas com quel ou combien de. Assim: \"J'ai vu les photos\" (sem concordância), mas \"Les photos que j'ai vues\" e \"Je les ai vues\". Com en não há concordância. Na maioria dos casos a diferença só aparece na escrita, mas ela se ouve em particípios terminados em consoante: \"la lettre que j'ai écrite\".",
          examples: [
            { s: "Les preuves que la police a trouvées sont solides.", t: "As provas que a polícia encontrou são sólidas." },
            { s: "La victime ? Je ne l'ai jamais rencontrée.", t: "A vítima? Eu nunca a encontrei." },
            { s: "Quelle décision le juge a-t-il prise ?", t: "Que decisão o juiz tomou?" },
            { s: "Les témoins ont décrit la scène.", t: "As testemunhas descreveram a cena." }
          ]
        }
      ],
      phrases: [
        { s: "Que s'est-il passé exactement ?", t: "O que aconteceu exatamente?" },
        { s: "Je n'avais rien remarqué d'anormal.", t: "Eu não tinha notado nada de anormal." },
        { s: "Je voudrais porter plainte.", t: "Eu gostaria de registrar uma queixa." },
        { s: "Tout s'est passé très vite.", t: "Tudo aconteceu muito rápido." },
        { s: "D'après les premiers éléments de l'enquête...", t: "De acordo com os primeiros elementos da investigação..." },
        { s: "Il a été pris en flagrant délit.", t: "Ele foi pego em flagrante." }
      ],
      quiz: [
        { q: "Complete: Quand la police est arrivée, le cambrioleur ___.", options: ["s'enfuit déjà", "s'était déjà enfui", "s'enfuira déjà", "s'est déjà enfuir"], a: 1, why: "Ação anterior a outra no passado: plus-que-parfait com être." },
        { q: "Complete: Les preuves que la police a ___ sont solides.", options: ["trouvé", "trouvés", "trouver", "trouvées"], a: 3, why: "O objeto direto (que = les preuves, feminino plural) vem antes: trouvées." },
        { q: "Complete: La police a ___ les témoins.", options: ["interrogé", "interrogés", "interrogée", "interrogées"], a: 0, why: "O objeto direto vem depois do verbo: sem concordância." },
        { q: "O que significa \"avouer\"?", options: ["avisar", "evitar", "confessar", "acusar"], a: 2, why: "Avouer é admitir, confessar." },
        { q: "Complete: Le témoin a dit qu'il ___ le coupable la veille.", options: ["voit", "avait vu", "verra", "a voir"], a: 1, why: "Fato anterior ao momento de \"a dit\": plus-que-parfait." },
        { q: "Complete: Les lettres ? Je les ai ___ hier.", options: ["lu", "lus", "lire", "lues"], a: 3, why: "Les (= les lettres, feminino plural) antes do verbo: lues." }
      ]
    },
    {
      id: "fr-b2-2",
      title: "Escolhas e arrependimentos",
      desc: "Formular hipóteses sobre o presente e o passado e expressar arrependimento com o conditionnel passé.",
      vocab: [
        { w: "le regret", t: "o arrependimento", ex: "Je n'ai aucun regret.", ext: "Não tenho nenhum arrependimento." },
        { w: "regretter", t: "arrepender-se / lamentar", ex: "Je regrette d'avoir quitté ce poste.", ext: "Eu me arrependo de ter deixado esse cargo." },
        { w: "le choix", t: "a escolha", ex: "Tu as fait le bon choix.", ext: "Você fez a escolha certa." },
        { w: "renoncer à", t: "desistir de / renunciar a", ex: "Elle a renoncé à son projet de voyage.", ext: "Ela desistiu do projeto de viagem." },
        { w: "l'occasion", t: "a oportunidade / a ocasião", ex: "C'est une occasion à ne pas manquer.", ext: "É uma oportunidade imperdível." },
        { w: "rater", t: "perder / errar / ser reprovado", ex: "J'ai raté mon train ce matin.", ext: "Perdi meu trem hoje de manhã." },
        { w: "la décision", t: "a decisão", ex: "C'est une décision difficile à prendre.", ext: "É uma decisão difícil de tomar." },
        { w: "hésiter", t: "hesitar", ex: "J'hésite entre ces deux offres.", ext: "Estou em dúvida entre essas duas ofertas." },
        { w: "le risque", t: "o risco", ex: "Il faut parfois prendre des risques.", ext: "Às vezes é preciso correr riscos." },
        { w: "oser", t: "ousar / ter coragem de", ex: "Je n'ai pas osé lui dire la vérité.", ext: "Não tive coragem de lhe dizer a verdade." },
        { w: "la conséquence", t: "a consequência", ex: "Ce choix aura des conséquences graves.", ext: "Essa escolha terá consequências graves." },
        { w: "assumer", t: "assumir (responsabilidade)", ex: "Il faut assumer ses erreurs.", ext: "É preciso assumir os próprios erros." },
        { w: "le hasard", t: "o acaso", ex: "Nous nous sommes rencontrés par hasard.", ext: "Nós nos encontramos por acaso." },
        { w: "autrement", t: "de outro modo / senão", ex: "J'aurais dû agir autrement.", ext: "Eu deveria ter agido de outro modo." }
      ],
      grammar: [
        {
          title: "Os três tipos de frases com si",
          explain: "Hipótese real ou provável: si + présent, com futur, présent ou impératif na consequência (\"Si tu viens, nous irons\"). Hipótese irreal no presente: si + imparfait, com conditionnel présent (\"Si j'étais riche, je voyagerais\"). Hipótese irreal no passado: si + plus-que-parfait, com conditionnel passé (\"Si j'avais su, je serais venu\"). O português usa o subjuntivo nessas condições (se você vier, se eu fosse, se eu tivesse sabido), mas o francês usa sempre o indicativo depois de si, e nunca o futuro nem o conditionnel.",
          examples: [
            { s: "Si tu viens demain, nous irons au marché.", t: "Se você vier amanhã, iremos à feira." },
            { s: "Si j'étais toi, je saisirais cette occasion.", t: "Se eu fosse você, aproveitaria essa oportunidade." },
            { s: "Si j'avais su, je ne serais pas venu.", t: "Se eu soubesse, não teria vindo." },
            { s: "Si elle avait osé, elle aurait gagné.", t: "Se ela tivesse ousado, teria ganhado." }
          ]
        },
        {
          title: "Conditionnel passé",
          explain: "O conditionnel passé forma-se com avoir ou être no conditionnel présent + particípio passado: j'aurais fait, je serais allé. Corresponde ao nosso \"teria feito\". Além das hipóteses, serve para expressar arrependimento e censura com devoir e pouvoir: \"J'aurais dû accepter\" (Eu deveria ter aceitado), \"Tu aurais pu me prévenir\" (Você poderia ter me avisado). Na imprensa, indica também uma informação não confirmada: \"Le ministre aurait démissionné\" (O ministro teria renunciado).",
          examples: [
            { s: "J'aurais aimé étudier la médecine.", t: "Eu teria gostado de estudar medicina." },
            { s: "Tu aurais dû m'en parler avant.", t: "Você deveria ter me falado disso antes." },
            { s: "Nous serions arrivés plus tôt sans les embouteillages.", t: "Teríamos chegado mais cedo sem os engarrafamentos." },
            { s: "Elle aurait pu réussir.", t: "Ela poderia ter conseguido." }
          ]
        }
      ],
      phrases: [
        { s: "Si c'était à refaire, je ne changerais rien.", t: "Se fosse para fazer de novo, eu não mudaria nada." },
        { s: "J'aurais dû y penser plus tôt.", t: "Eu deveria ter pensado nisso antes." },
        { s: "Tant pis, c'est trop tard.", t: "Paciência, é tarde demais." },
        { s: "Je n'avais pas le choix.", t: "Eu não tinha escolha." },
        { s: "Avec des si, on mettrait Paris en bouteille.", t: "Com \"se\" tudo seria possível. (Não adianta ficar supondo.)" },
        { s: "Ça valait le coup d'essayer.", t: "Valia a pena tentar." }
      ],
      quiz: [
        { q: "Complete: Si j'avais su, je ___.", options: ["serais venu", "viendrais", "viendrai", "étais venu"], a: 0, why: "Si + plus-que-parfait pede o conditionnel passé." },
        { q: "Complete: Si tu viens demain, nous ___ au marché.", options: ["irions", "serions allés", "irons", "allions"], a: 2, why: "Si + présent pede o futur simple na consequência." },
        { q: "Complete: Si j'étais toi, je ___ cette occasion.", options: ["saisirai", "saisirais", "saisis", "avais saisi"], a: 1, why: "Si + imparfait pede o conditionnel présent." },
        { q: "Complete: Si elle ___ osé, elle aurait gagné.", options: ["aurait", "a", "aura", "avait"], a: 3, why: "Hipótese irreal no passado: si + plus-que-parfait (avait osé)." },
        { q: "O que significa \"rater son train\"?", options: ["pegar o trem", "perder o trem", "pagar o trem", "esperar o trem"], a: 1, why: "Rater é não conseguir, perder (transporte, ocasião, prova)." },
        { q: "Complete (\"Eu deveria ter aceitado\"): J'___ dû accepter.", options: ["avais", "aurai", "aurais", "ai"], a: 2, why: "Arrependimento: conditionnel passé de devoir, j'aurais dû." }
      ]
    },
    {
      id: "fr-b2-3",
      title: "Política e imprensa",
      desc: "Acompanhar a vida política e relatar declarações com o discurso indireto.",
      vocab: [
        { w: "le gouvernement", t: "o governo", ex: "Le gouvernement a présenté sa réforme.", ext: "O governo apresentou sua reforma." },
        { w: "la loi", t: "a lei", ex: "La loi entrera en vigueur en janvier.", ext: "A lei entrará em vigor em janeiro." },
        { w: "l'élection", t: "a eleição", ex: "Les élections auront lieu en mai.", ext: "As eleições acontecerão em maio." },
        { w: "voter", t: "votar", ex: "Il faut avoir dix-huit ans pour voter.", ext: "É preciso ter dezoito anos para votar." },
        { w: "le citoyen", t: "o cidadão", ex: "Chaque citoyen a des droits et des devoirs.", ext: "Cada cidadão tem direitos e deveres." },
        { w: "le député", t: "o deputado", ex: "Les députés ont adopté le texte.", ext: "Os deputados aprovaram o texto." },
        { w: "la grève", t: "a greve", ex: "Les cheminots sont en grève.", ext: "Os ferroviários estão em greve." },
        { w: "la manifestation", t: "a manifestação / o protesto", ex: "La manifestation a réuni dix mille personnes.", ext: "A manifestação reuniu dez mil pessoas." },
        { w: "le syndicat", t: "o sindicato", ex: "Le syndicat réclame une hausse des salaires.", ext: "O sindicato reivindica um aumento dos salários." },
        { w: "annoncer", t: "anunciar", ex: "Le ministre a annoncé de nouvelles mesures.", ext: "O ministro anunciou novas medidas." },
        { w: "affirmer", t: "afirmar", ex: "Elle affirme qu'elle n'était pas au courant.", ext: "Ela afirma que não estava sabendo." },
        { w: "déclarer", t: "declarar", ex: "Le président a déclaré qu'il se représenterait.", ext: "O presidente declarou que se candidataria de novo." },
        { w: "prétendre", t: "alegar / afirmar (sem prova)", ex: "Il prétend qu'il n'a rien vu.", ext: "Ele alega que não viu nada." },
        { w: "le sondage", t: "a pesquisa de opinião", ex: "Selon un sondage, la majorité est contre.", ext: "Segundo uma pesquisa, a maioria é contra." }
      ],
      grammar: [
        {
          title: "Discurso indireto e concordância dos tempos",
          explain: "Quando o verbo introdutor está no passado (il a dit que, elle a affirmé que), os tempos da fala original recuam: présent vira imparfait, passé composé vira plus-que-parfait e futur vira conditionnel. Imparfait, plus-que-parfait e conditionnel não mudam. Se o verbo introdutor está no presente, nada muda. Os pronomes e possessivos se adaptam à nova perspectiva (je vira il/elle). Atenção ao falso cognato: prétendre significa alegar, e não \"pretender\", que é avoir l'intention de.",
          examples: [
            { s: "Il a dit : « Je suis fatigué. » Il a dit qu'il était fatigué.", t: "Ele disse: \"Estou cansado.\" Ele disse que estava cansado." },
            { s: "Elle a affirmé qu'elle avait voté.", t: "Ela afirmou que tinha votado." },
            { s: "Le ministre a annoncé qu'il démissionnerait.", t: "O ministro anunciou que renunciaria." },
            { s: "Il dit qu'il viendra.", t: "Ele diz que virá." }
          ]
        },
        {
          title: "Perguntas indiretas, ordens e marcadores de tempo",
          explain: "As perguntas de sim ou não são introduzidas por si (\"Il demande si tu viens\"); \"qu'est-ce que\" vira ce que e \"qu'est-ce qui\" vira ce qui; as demais palavras interrogativas se mantêm (où, quand, pourquoi). Não há inversão nem \"est-ce que\" na pergunta indireta. O imperativo vira de + infinitivo: \"Il m'a dit de partir\". Com verbo introdutor no passado, os marcadores de tempo mudam: aujourd'hui vira ce jour-là, demain vira le lendemain, hier vira la veille, la semaine prochaine vira la semaine suivante.",
          examples: [
            { s: "Elle m'a demandé si je viendrais.", t: "Ela me perguntou se eu viria." },
            { s: "Il veut savoir ce que tu fais.", t: "Ele quer saber o que você está fazendo." },
            { s: "Le journaliste a demandé où se trouvait le député.", t: "O jornalista perguntou onde estava o deputado." },
            { s: "Elle a dit qu'elle partirait le lendemain.", t: "Ela disse que partiria no dia seguinte." }
          ]
        }
      ],
      phrases: [
        { s: "D'après le porte-parole du gouvernement...", t: "Segundo o porta-voz do governo..." },
        { s: "Il paraît que la réforme sera retirée.", t: "Parece que a reforma será retirada." },
        { s: "Qu'est-ce qu'il a dit, au juste ?", t: "O que foi que ele disse, exatamente?" },
        { s: "Le taux d'abstention a battu un record.", t: "A taxa de abstenção bateu um recorde." },
        { s: "Le texte a été adopté à une large majorité.", t: "O texto foi aprovado por ampla maioria." },
        { s: "Je n'ai pas suivi l'actualité cette semaine.", t: "Não acompanhei as notícias esta semana." }
      ],
      quiz: [
        { q: "Passe para o discurso indireto: Il a dit : « Je suis fatigué. »", options: ["Il a dit qu'il est fatigué.", "Il a dit qu'il serait fatigué.", "Il a dit qu'il était fatigué.", "Il a dit que je suis fatigué."], a: 2, why: "Com verbo introdutor no passado, o présent vira imparfait." },
        { q: "Passe para o discurso indireto: Elle m'a demandé : « Tu viendras ? »", options: ["Elle m'a demandé si je viendrais.", "Elle m'a demandé que je viendrai.", "Elle m'a demandé est-ce que je viens.", "Elle m'a demandé si viendrais-je."], a: 0, why: "Pergunta de sim ou não: si; futur vira conditionnel." },
        { q: "Complete: Il demande ___ je fais.", options: ["qu'est-ce que", "quoi", "que", "ce que"], a: 3, why: "\"Qu'est-ce que\" vira ce que na pergunta indireta." },
        { q: "No discurso indireto no passado, \"demain\" vira:", options: ["la veille", "le lendemain", "ce jour-là", "hier"], a: 1, why: "Demain vira le lendemain; hier vira la veille." },
        { q: "O que significa \"prétendre\"?", options: ["pretender (ter intenção)", "prender", "alegar", "preferir"], a: 2, why: "Falso cognato: prétendre é afirmar algo, muitas vezes sem prova." },
        { q: "Passe para o discurso indireto: Il a affirmé : « J'ai voté. »", options: ["Il a affirmé qu'il a voté.", "Il a affirmé qu'il avait voté.", "Il a affirmé qu'il voterait.", "Il a affirmé qu'il votait."], a: 1, why: "O passé composé vira plus-que-parfait: avait voté." }
      ]
    },
    {
      id: "fr-b2-4",
      title: "Conectores lógicos",
      desc: "Organizar o raciocínio com conectores de causa, consequência, oposição, concessão e finalidade.",
      vocab: [
        { w: "néanmoins", t: "não obstante / ainda assim", ex: "Le projet est risqué ; néanmoins, il mérite d'être tenté.", ext: "O projeto é arriscado; ainda assim, merece ser tentado." },
        { w: "toutefois", t: "todavia", ex: "Je comprends ; toutefois, je ne partage pas votre avis.", ext: "Eu entendo; todavia, não compartilho da sua opinião." },
        { w: "en revanche", t: "em contrapartida / por outro lado", ex: "Il parle mal anglais ; en revanche, son espagnol est parfait.", ext: "Ele fala mal inglês; em contrapartida, seu espanhol é perfeito." },
        { w: "par conséquent", t: "por conseguinte / portanto", ex: "Il a neigé ; par conséquent, les routes sont fermées.", ext: "Nevou; portanto, as estradas estão fechadas." },
        { w: "c'est pourquoi", t: "é por isso que", ex: "Il était malade, c'est pourquoi il n'est pas venu.", ext: "Ele estava doente, é por isso que não veio." },
        { w: "bien que", t: "embora", ex: "Bien qu'il soit jeune, il a beaucoup d'expérience.", ext: "Embora seja jovem, ele tem muita experiência." },
        { w: "afin que", t: "a fim de que", ex: "Parlez plus fort afin que tout le monde entende.", ext: "Fale mais alto a fim de que todos ouçam." },
        { w: "à condition que", t: "contanto que / desde que", ex: "Je viendrai à condition que tu m'attendes.", ext: "Eu irei, contanto que você me espere." },
        { w: "puisque", t: "já que / visto que", ex: "Puisque tu insistes, j'accepte.", ext: "Já que você insiste, eu aceito." },
        { w: "étant donné que", t: "dado que", ex: "Étant donné qu'il pleut, le match est annulé.", ext: "Dado que está chovendo, o jogo foi cancelado." },
        { w: "d'ailleurs", t: "aliás", ex: "Il est très compétent ; d'ailleurs, tout le monde le dit.", ext: "Ele é muito competente; aliás, todo mundo diz isso." },
        { w: "en effet", t: "de fato / com efeito", ex: "Il avait raison : en effet, les prix ont baissé.", ext: "Ele tinha razão: de fato, os preços caíram." },
        { w: "or", t: "ora / acontece que", ex: "Il disait être chez lui ; or, personne ne l'a vu.", ext: "Ele dizia estar em casa; ora, ninguém o viu." },
        { w: "quoique", t: "ainda que / se bem que", ex: "Quoiqu'il fasse froid, elle sort sans manteau.", ext: "Ainda que faça frio, ela sai sem casaco." }
      ],
      grammar: [
        {
          title: "Causa, consequência e oposição",
          explain: "Para a causa: parce que (resposta neutra a \"por quê\"), puisque (causa já conhecida do interlocutor), comme (sempre no início da frase), car (escrita), grâce à (causa positiva) e à cause de (causa negativa) + substantivo. Para a consequência: donc, alors, c'est pourquoi, par conséquent, si bien que. Para a oposição: mais, pourtant, cependant, toutefois, néanmoins, en revanche. Cuidado com dois falsos cognatos: \"or\" introduz um fato novo que contraria o esperado, e \"en effet\" confirma o que foi dito, não significa \"na verdade\" (que é en fait).",
          examples: [
            { s: "Comme il pleuvait, nous sommes restés à l'intérieur.", t: "Como estava chovendo, ficamos dentro de casa." },
            { s: "Elle a réussi grâce à son travail.", t: "Ela conseguiu graças ao seu trabalho." },
            { s: "Le vol a été annulé à cause de la grève.", t: "O voo foi cancelado por causa da greve." },
            { s: "Il a beaucoup révisé, si bien qu'il a réussi.", t: "Ele estudou muito, de modo que passou." }
          ]
        },
        {
          title: "Conjunções que pedem o subjonctif",
          explain: "Várias conjunções exigem o subjonctif: bien que e quoique (concessão), pour que e afin que (finalidade), à condition que e pourvu que (condição), avant que (anterioridade), sans que, à moins que e jusqu'à ce que. Atenção: après que pede, na norma culta, o indicativo, e parce que, puisque e pendant que também. Quando o sujeito é o mesmo nas duas orações, prefere-se o infinitivo: \"Je travaille pour réussir\" e não \"pour que je réussisse\". O brasileiro costuma acertar o modo, pois o português também usa subjuntivo com embora e para que.",
          examples: [
            { s: "Bien qu'il soit malade, il travaille.", t: "Embora esteja doente, ele trabalha." },
            { s: "Je t'explique pour que tu comprennes.", t: "Eu te explico para que você entenda." },
            { s: "Rentrons avant qu'il pleuve.", t: "Vamos voltar antes que chova." },
            { s: "Il est parti sans que personne le voie.", t: "Ele foi embora sem que ninguém o visse." }
          ]
        }
      ],
      phrases: [
        { s: "D'une part... d'autre part...", t: "Por um lado... por outro lado..." },
        { s: "Tout d'abord, je voudrais préciser que...", t: "Antes de tudo, eu gostaria de esclarecer que..." },
        { s: "En d'autres termes...", t: "Em outras palavras..." },
        { s: "Il n'en reste pas moins que le problème existe.", t: "Isso não impede que o problema exista." },
        { s: "Pour conclure, je dirais que...", t: "Para concluir, eu diria que..." },
        { s: "Cela dit, il faut rester prudent.", t: "Dito isso, é preciso continuar prudente." }
      ],
      quiz: [
        { q: "Complete: Bien qu'il ___ malade, il travaille.", options: ["est", "était", "sera", "soit"], a: 3, why: "Bien que exige o subjonctif: qu'il soit." },
        { q: "Complete: Il pleut ; ___, je reste à la maison.", options: ["par conséquent", "pourtant", "bien que", "quoique"], a: 0, why: "Relação de consequência: par conséquent." },
        { q: "O que significa \"en revanche\"?", options: ["por vingança", "em contrapartida", "de fato", "por isso"], a: 1, why: "En revanche marca oposição: por outro lado, em contrapartida." },
        { q: "Complete: Je t'explique pour que tu ___.", options: ["comprends", "comprendras", "comprennes", "comprenais"], a: 2, why: "Pour que exige o subjonctif: que tu comprennes." },
        { q: "Complete: ___ tu es là, aide-moi à porter ça.", options: ["Bien que", "Puisque", "Afin que", "Quoique"], a: 1, why: "Causa evidente para o interlocutor: puisque + indicativo." },
        { q: "Como conjunção, \"or\" significa:", options: ["ouro", "ou", "portanto", "ora / acontece que"], a: 3, why: "\"Or\" introduz um fato novo que contrasta com o que foi dito." }
      ]
    },
    {
      id: "fr-b2-5",
      title: "Ciência e economia",
      desc: "Falar de pesquisa e economia usando a voz passiva e os pronomes relativos compostos.",
      vocab: [
        { w: "la recherche", t: "a pesquisa", ex: "La recherche médicale avance rapidement.", ext: "A pesquisa médica avança rapidamente." },
        { w: "le chercheur", t: "o pesquisador", ex: "Les chercheurs ont publié leurs résultats.", ext: "Os pesquisadores publicaram seus resultados." },
        { w: "la découverte", t: "a descoberta", ex: "Cette découverte a changé la médecine.", ext: "Essa descoberta mudou a medicina." },
        { w: "le progrès", t: "o progresso", ex: "Les progrès techniques sont impressionnants.", ext: "Os progressos técnicos são impressionantes." },
        { w: "la croissance", t: "o crescimento", ex: "La croissance économique ralentit.", ext: "O crescimento econômico está desacelerando." },
        { w: "la hausse", t: "a alta / o aumento", ex: "On observe une hausse des prix de l'énergie.", ext: "Observa-se uma alta dos preços da energia." },
        { w: "la baisse", t: "a queda / a baixa", ex: "Le chômage est en baisse depuis un an.", ext: "O desemprego está em queda há um ano." },
        { w: "l'impôt", t: "o imposto", ex: "Les impôts ont été augmentés l'an dernier.", ext: "Os impostos foram aumentados no ano passado." },
        { w: "la dette", t: "a dívida", ex: "La dette publique dépasse cent pour cent du PIB.", ext: "A dívida pública ultrapassa cem por cento do PIB." },
        { w: "le pouvoir d'achat", t: "o poder de compra", ex: "L'inflation réduit le pouvoir d'achat.", ext: "A inflação reduz o poder de compra." },
        { w: "investir", t: "investir", ex: "L'État va investir dans les énergies vertes.", ext: "O Estado vai investir nas energias verdes." },
        { w: "la concurrence", t: "a concorrência", ex: "La concurrence est rude dans ce secteur.", ext: "A concorrência é dura nesse setor." },
        { w: "la mondialisation", t: "a globalização", ex: "La mondialisation a transformé le commerce.", ext: "A globalização transformou o comércio." },
        { w: "le brevet", t: "a patente", ex: "L'entreprise a déposé un brevet.", ext: "A empresa registrou uma patente." }
      ],
      grammar: [
        {
          title: "A voz passiva",
          explain: "A passiva forma-se com être conjugado no tempo desejado + particípio passado, que concorda com o sujeito; o agente é introduzido por par (ou por de com verbos de sentimento e descrição: aimé de tous). Exemplo: \"Les chercheurs ont découvert un vaccin\" vira \"Un vaccin a été découvert par les chercheurs\". Só o objeto direto pode virar sujeito da passiva. O francês evita muitas vezes a passiva usando on (\"On a déposé un brevet\") ou a forma pronominal (\"Ce produit se vend bien\").",
          examples: [
            { s: "Le vaccin a été découvert par une équipe française.", t: "A vacina foi descoberta por uma equipe francesa." },
            { s: "Les impôts seront réduits l'année prochaine.", t: "Os impostos serão reduzidos no ano que vem." },
            { s: "La loi est votée par les députés.", t: "A lei é votada pelos deputados." },
            { s: "Ce médicament se prend avant les repas.", t: "Este remédio é tomado antes das refeições." }
          ]
        },
        {
          title: "Pronomes relativos compostos: lequel, auquel, duquel",
          explain: "Depois de uma preposição, usa-se lequel, laquelle, lesquels, lesquelles para coisas (para pessoas, prefere-se qui: \"la collègue avec qui je travaille\"). Com à, há contração: auquel, à laquelle, auxquels, auxquelles; com de em locuções prepositivas (près de, à cause de, au cours de), fica duquel, de laquelle, desquels, desquelles. Com a preposição de sozinha, usa-se dont. Em português dizemos \"no qual, com a qual, ao qual\", então a lógica é parecida; o difícil é lembrar a concordância e as contrações.",
          examples: [
            { s: "C'est le projet auquel je pense.", t: "É o projeto no qual estou pensando." },
            { s: "Voici la raison pour laquelle il a démissionné.", t: "Esta é a razão pela qual ele pediu demissão." },
            { s: "Les entreprises avec lesquelles nous travaillons sont étrangères.", t: "As empresas com as quais trabalhamos são estrangeiras." },
            { s: "C'est le laboratoire près duquel j'habite.", t: "É o laboratório perto do qual eu moro." }
          ]
        }
      ],
      phrases: [
        { s: "Les chiffres parlent d'eux-mêmes.", t: "Os números falam por si mesmos." },
        { s: "Selon une étude récente...", t: "Segundo um estudo recente..." },
        { s: "Le taux de chômage a reculé de deux points.", t: "A taxa de desemprego recuou dois pontos." },
        { s: "Les résultats restent à confirmer.", t: "Os resultados ainda precisam ser confirmados." },
        { s: "Il s'agit d'une avancée majeure.", t: "Trata-se de um avanço importante." },
        { s: "Le marché est en pleine expansion.", t: "O mercado está em plena expansão." }
      ],
      quiz: [
        { q: "Complete: Les impôts ont été ___ par le gouvernement.", options: ["augmenté", "augmentés", "augmenter", "augmentée"], a: 1, why: "Na passiva, o particípio concorda com o sujeito masculino plural." },
        { q: "Qual é a voz passiva de \"On a déposé un brevet\"?", options: ["Un brevet a déposé.", "Un brevet est déposant.", "Un brevet a été déposé.", "Un brevet avait déposé."], a: 2, why: "Passiva no passé composé: a été + particípio." },
        { q: "Complete: C'est le projet ___ je pense.", options: ["auquel", "duquel", "lequel", "dont"], a: 0, why: "Penser à: à + lequel = auquel." },
        { q: "Complete: Voici la raison pour ___ il est parti.", options: ["lequel", "qui", "dont", "laquelle"], a: 3, why: "Preposição pour + relativo feminino singular: laquelle." },
        { q: "O que significa \"la hausse\"?", options: ["a queda", "a casa", "a alta", "a pressa"], a: 2, why: "La hausse = aumento; o contrário é la baisse." },
        { q: "Complete: Les entreprises avec ___ nous travaillons.", options: ["lesquels", "lesquelles", "laquelle", "auxquelles"], a: 1, why: "Entreprises é feminino plural: avec lesquelles." }
      ]
    },
    {
      id: "fr-b2-6",
      title: "Debater e defender um ponto de vista",
      desc: "Argumentar com nuance, usar o subjonctif passé e destacar ideias com a mise en relief.",
      vocab: [
        { w: "l'enjeu", t: "o que está em jogo / o desafio", ex: "L'enjeu de cette réforme est considérable.", ext: "O que está em jogo nessa reforma é considerável." },
        { w: "le point de vue", t: "o ponto de vista", ex: "Je comprends ton point de vue.", ext: "Eu entendo o seu ponto de vista." },
        { w: "nuancer", t: "matizar / relativizar", ex: "Il faudrait nuancer cette affirmation.", ext: "Seria preciso matizar essa afirmação." },
        { w: "remettre en question", t: "questionar / pôr em dúvida", ex: "Cette étude remet en question nos certitudes.", ext: "Esse estudo põe em dúvida as nossas certezas." },
        { w: "souligner", t: "ressaltar / sublinhar", ex: "Je tiens à souligner l'importance de ce point.", ext: "Faço questão de ressaltar a importância desse ponto." },
        { w: "constater", t: "constatar", ex: "On constate une nette amélioration.", ext: "Constata-se uma nítida melhora." },
        { w: "s'opposer à", t: "opor-se a", ex: "Les habitants s'opposent à la construction.", ext: "Os moradores se opõem à construção." },
        { w: "soutenir", t: "apoiar / sustentar", ex: "Je soutiens cette proposition.", ext: "Eu apoio essa proposta." },
        { w: "l'argument", t: "o argumento", ex: "Ton argument ne me convainc pas.", ext: "Seu argumento não me convence." },
        { w: "la polémique", t: "a polêmica", ex: "Ses propos ont déclenché une polémique.", ext: "As declarações dele desencadearam uma polêmica." },
        { w: "le préjugé", t: "o preconceito", ex: "Il faut lutter contre les préjugés.", ext: "É preciso lutar contra os preconceitos." },
        { w: "en ce qui concerne", t: "no que diz respeito a", ex: "En ce qui concerne le budget, rien n'est décidé.", ext: "No que diz respeito ao orçamento, nada está decidido." },
        { w: "quant à", t: "quanto a", ex: "Quant à moi, je préfère attendre.", ext: "Quanto a mim, prefiro esperar." },
        { w: "force est de constater", t: "é forçoso reconhecer", ex: "Force est de constater que la situation s'aggrave.", ext: "É forçoso reconhecer que a situação está se agravando." }
      ],
      grammar: [
        {
          title: "Subjonctif passé",
          explain: "O subjonctif passé forma-se com avoir ou être no subjonctif présent + particípio passado: que j'aie fait, qu'elle soit venue. Usa-se nas mesmas situações do subjonctif présent, quando a ação da oração subordinada é anterior à da principal ou está concluída. Compare: \"Je suis content que tu viennes\" (que você venha) e \"Je suis content que tu sois venu\" (que você tenha vindo). Em português é o equivalente a \"tenha feito\".",
          examples: [
            { s: "Je suis content que tu sois venu.", t: "Fico feliz que você tenha vindo." },
            { s: "Bien qu'il ait beaucoup travaillé, il a échoué.", t: "Embora tenha trabalhado muito, ele fracassou." },
            { s: "Je doute qu'elle ait compris l'enjeu.", t: "Duvido que ela tenha entendido o que está em jogo." },
            { s: "C'est dommage que vous soyez partis si tôt.", t: "É uma pena que vocês tenham ido embora tão cedo." }
          ]
        },
        {
          title: "Mise en relief: ce qui, ce que, ce dont... c'est",
          explain: "Para destacar uma ideia, o francês usa a estrutura ce qui / ce que / ce dont + frase + c'est + elemento destacado. Ce qui é sujeito (\"Ce qui m'inquiète, c'est le chômage\"), ce que é objeto direto (\"Ce que je veux dire, c'est que...\") e ce dont acompanha verbos com de (\"Ce dont j'ai besoin, c'est de temps\"). Também se usa c'est... qui / c'est... que para destacar um único elemento: \"C'est lui qui a raison\". Essas construções são muito mais frequentes em francês do que em português e dão naturalidade ao discurso.",
          examples: [
            { s: "Ce qui me dérange, c'est son attitude.", t: "O que me incomoda é a atitude dele." },
            { s: "Ce que je propose, c'est de reporter le vote.", t: "O que eu proponho é adiar a votação." },
            { s: "Ce dont nous avons besoin, c'est d'un vrai débat.", t: "O que nós precisamos é de um verdadeiro debate." },
            { s: "C'est toi qui as soulevé la question.", t: "Foi você quem levantou a questão." }
          ]
        }
      ],
      phrases: [
        { s: "Je ne partage pas ce point de vue.", t: "Não compartilho desse ponto de vista." },
        { s: "Permettez-moi de vous contredire.", t: "Permita-me contradizê-lo." },
        { s: "Vous marquez un point.", t: "Nisso o senhor tem razão." },
        { s: "Là n'est pas la question.", t: "A questão não é essa." },
        { s: "Je vous laisse terminer.", t: "Vou deixar o senhor terminar." },
        { s: "Revenons à nos moutons.", t: "Voltemos ao assunto." }
      ],
      quiz: [
        { q: "Complete: Je suis content que tu ___ venu.", options: ["es", "sois", "aies", "étais"], a: 1, why: "Subjonctif passé de venir, com être: que tu sois venu." },
        { q: "Complete: ___ m'inquiète, c'est le chômage.", options: ["Ce que", "Ce dont", "Ce qui", "Celui"], a: 2, why: "O relativo é sujeito de \"inquiète\": ce qui." },
        { q: "Complete: ___ je veux souligner, c'est l'urgence.", options: ["Ce que", "Ce qui", "Ce dont", "Quoi"], a: 0, why: "Objeto direto de \"souligner\": ce que." },
        { q: "Complete: Bien qu'il ___ beaucoup travaillé, il a échoué.", options: ["a", "avait", "soit", "ait"], a: 3, why: "Bien que + subjonctif passé com avoir: qu'il ait travaillé." },
        { q: "O que significa \"l'enjeu\"?", options: ["o jogo", "o que está em jogo", "a brincadeira", "o engano"], a: 1, why: "L'enjeu é aquilo que se pode ganhar ou perder, o desafio central." },
        { q: "Complete: ___ j'ai besoin, c'est de temps.", options: ["Ce que", "Ce qui", "Ce dont", "Ce à quoi"], a: 2, why: "Avoir besoin de: o relativo é ce dont." }
      ]
    }
  ]
};
