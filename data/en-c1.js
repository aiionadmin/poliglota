window.COURSE_DATA = window.COURSE_DATA || {};
window.COURSE_DATA.en = window.COURSE_DATA.en || {};
window.COURSE_DATA.en.C1 = {
  title: "Avançado",
  goal: "Ao terminar, você consegue se expressar com fluência e precisão em contextos acadêmicos e profissionais, entender textos longos e exigentes e captar sentidos implícitos.",
  units: [
    {
      id: "en-c1-1",
      title: "Ênfase e inversão",
      desc: "Dar força e elegância às frases com inversão e condicionais formais.",
      vocab: [
        { w: "seldom", t: "raramente", ex: "Seldom have I seen such dedication.", ext: "Raramente vi tamanha dedicação." },
        { w: "scarcely", t: "mal, quase não", ex: "Scarcely had we sat down when the alarm went off.", ext: "Mal tínhamos nos sentado quando o alarme disparou." },
        { w: "unprecedented", t: "sem precedentes", ex: "The country faces an unprecedented crisis.", ext: "O país enfrenta uma crise sem precedentes." },
        { w: "overwhelming", t: "esmagador, avassalador", ex: "The response was overwhelming.", ext: "A resposta foi avassaladora." },
        { w: "striking", t: "marcante, notável", ex: "There is a striking contrast between the two reports.", ext: "Há um contraste marcante entre os dois relatórios." },
        { w: "utterly", t: "completamente", ex: "The plan was utterly unrealistic.", ext: "O plano era completamente irrealista." },
        { w: "underscore", t: "sublinhar, ressaltar", ex: "The figures underscore the need for reform.", ext: "Os números ressaltam a necessidade de reforma." },
        { w: "compelling", t: "convincente, irresistível", ex: "She made a compelling case for change.", ext: "Ela apresentou argumentos convincentes a favor da mudança." },
        { w: "profound", t: "profundo", ex: "The book had a profound effect on me.", ext: "O livro teve um efeito profundo em mim." },
        { w: "sheer", t: "puro, absoluto", ex: "They won through sheer determination.", ext: "Eles venceram por pura determinação." },
        { w: "on no account", t: "em hipótese alguma", ex: "On no account should you sign that contract.", ext: "Em hipótese alguma você deve assinar esse contrato." },
        { w: "paramount", t: "primordial, de suma importância", ex: "Safety is of paramount importance.", ext: "A segurança é de suma importância." },
        { w: "foremost", t: "principal, mais importante", ex: "He is one of the foremost experts in the field.", ext: "Ele é um dos principais especialistas da área." },
        { w: "resounding", t: "retumbante", ex: "The launch was a resounding success.", ext: "O lançamento foi um sucesso retumbante." }
      ],
      grammar: [
        { title: "Inversão depois de expressões negativas",
          explain: "Quando uma expressão negativa ou restritiva abre a frase, o auxiliar vem antes do sujeito, como em uma pergunta: Never have I seen... / Rarely does he... / Not only did she..., but... Se não houver auxiliar, usa-se do/does/did. As expressões mais comuns são never, rarely, seldom, hardly/scarcely...when, no sooner...than, not only, little, under no circumstances, on no account e not until. É um recurso formal e enfático, típico de discursos e textos escritos. O erro típico é manter a ordem normal: \"Never I have seen\" está incorreto.",
          examples: [
            { s: "Never have I heard such nonsense.", t: "Nunca ouvi tamanho absurdo." },
            { s: "Not only did he apologize, but he also offered to pay.", t: "Ele não só se desculpou, como também se ofereceu para pagar." },
            { s: "No sooner had I left than it started to rain.", t: "Mal eu tinha saído, começou a chover." },
            { s: "Little did they know what was coming.", t: "Mal sabiam eles o que estava por vir." }
          ]
        },
        { title: "Inversão em condicionais formais",
          explain: "Em registro formal, pode-se omitir if e inverter sujeito e auxiliar. Should substitui a first conditional: Should you need help, call me (Caso precise de ajuda...). Were substitui a second: Were I in your position, I would resign. Had substitui a third: Had I known, I would have acted differently. Na negativa, not vem depois do sujeito e não se contrai: Had he not intervened, nunca \"Hadn't he intervened\". Essas formas são comuns em correspondência comercial e textos jurídicos.",
          examples: [
            { s: "Should you have any questions, do not hesitate to contact us.", t: "Caso tenha alguma dúvida, não hesite em nos contatar." },
            { s: "Were the company to fail, thousands would lose their jobs.", t: "Se a empresa viesse a falir, milhares perderiam o emprego." },
            { s: "Had we left earlier, we would have caught the flight.", t: "Se tivéssemos saído mais cedo, teríamos pegado o voo." },
            { s: "Had it not been for your help, I would have failed.", t: "Não fosse a sua ajuda, eu teria fracassado." }
          ]
        }
      ],
      phrases: [
        { s: "Under no circumstances will we accept these terms.", t: "Sob nenhuma circunstância aceitaremos esses termos." },
        { s: "Not until later did I realize my mistake.", t: "Só mais tarde percebi meu erro." },
        { s: "Only then did it dawn on me.", t: "Só então me dei conta." },
        { s: "Should you require further information, please let me know.", t: "Caso necessite de mais informações, por favor me avise." },
        { s: "Rarely do we get such an opportunity.", t: "Raramente temos uma oportunidade assim." },
        { s: "Such was the demand that tickets sold out in minutes.", t: "Tamanha foi a procura que os ingressos se esgotaram em minutos." }
      ],
      quiz: [
        { q: "Complete: Never ___ such a beautiful sunset.", options: ["I have seen", "have I seen", "I saw", "did I seen"], a: 1, why: "Depois de never no início, há inversão: auxiliar + sujeito." },
        { q: "Complete: No sooner had we arrived ___ the phone rang.", options: ["when", "that", "then", "than"], a: 3, why: "A estrutura é no sooner...than (já hardly/scarcely pedem when)." },
        { q: "Complete: ___ I known the truth, I would have told you.", options: ["Had", "If", "Should", "Were"], a: 0, why: "Inversão da third conditional: Had + sujeito + particípio." },
        { q: "Complete: Not only ___ late, but he also forgot the documents.", options: ["he arrived", "arrived he", "did he arrive", "he did arrive"], a: 2, why: "Not only no início pede inversão com did + sujeito + verbo base." },
        { q: "Qual frase formal equivale a \"If you need help, call me\"?", options: ["Would you need help, call me.", "Should you need help, call me.", "Had you need help, call me.", "Were you need help, call me."], a: 1, why: "Should + sujeito + verbo substitui if na first conditional formal." },
        { q: "O que significa \"paramount\"?", options: ["montanhoso", "paralelo", "de suma importância", "secundário"], a: 2, why: "Paramount = primordial, mais importante que tudo." }
      ]
    },
    {
      id: "en-c1-2",
      title: "Foco e clareza: cleft sentences",
      desc: "Destacar a informação mais importante com frases clivadas e estruturas de ênfase.",
      vocab: [
        { w: "highlight", t: "destacar; ponto alto", ex: "The report highlights three key problems.", ext: "O relatório destaca três problemas centrais." },
        { w: "pinpoint", t: "identificar com precisão", ex: "It is hard to pinpoint the exact cause.", ext: "É difícil identificar a causa exata." },
        { w: "clarify", t: "esclarecer", ex: "Let me clarify what I meant.", ext: "Deixe-me esclarecer o que eu quis dizer." },
        { w: "crucial", t: "crucial", ex: "Timing is crucial in negotiations.", ext: "O momento certo é crucial em negociações." },
        { w: "the crux", t: "o cerne, o ponto central", ex: "That is the crux of the matter.", ext: "Esse é o cerne da questão." },
        { w: "single out", t: "destacar, escolher entre vários", ex: "She was singled out for praise.", ext: "Ela foi destacada para receber elogios." },
        { w: "overlook", t: "ignorar, deixar passar", ex: "We overlooked an important detail.", ext: "Deixamos passar um detalhe importante." },
        { w: "misleading", t: "enganoso", ex: "The advertisement was misleading.", ext: "O anúncio era enganoso." },
        { w: "straightforward", t: "simples, direto", ex: "The process is quite straightforward.", ext: "O processo é bem simples." },
        { w: "convey", t: "transmitir (ideia, sentimento)", ex: "Words can't convey how grateful I am.", ext: "Palavras não conseguem transmitir minha gratidão." },
        { w: "ambiguous", t: "ambíguo", ex: "The wording of the clause is ambiguous.", ext: "A redação da cláusula é ambígua." },
        { w: "elaborate on", t: "detalhar, desenvolver", ex: "Could you elaborate on that point?", ext: "Você poderia desenvolver esse ponto?" },
        { w: "grasp", t: "compreender, captar", ex: "He quickly grasped the main idea.", ext: "Ele captou rapidamente a ideia principal." },
        { w: "nuance", t: "nuance, sutileza", ex: "The translation misses the nuances of the original.", ext: "A tradução perde as nuances do original." }
      ],
      grammar: [
        { title: "Cleft sentences com it e what",
          explain: "As cleft sentences dividem a frase em duas partes para destacar um elemento. Com it: It + be + elemento enfatizado + that/who... (It was John who called = Foi o John que ligou). Com what: What + oração + be + elemento (What I need is a holiday = O que eu preciso é de férias). Para enfatizar a ação, usa-se What...do/did + be + (to) infinitivo: What she did was (to) resign. Em português temos estruturas parecidas (\"foi... que\", \"o que... é\"), então o desafio é a concordância e a ordem: \"It was yesterday that I saw him\", não \"Was yesterday that...\".",
          examples: [
            { s: "It was the price that put me off.", t: "Foi o preço que me desanimou." },
            { s: "What I really want is some peace and quiet.", t: "O que eu quero mesmo é um pouco de paz e sossego." },
            { s: "What he did was call the police.", t: "O que ele fez foi chamar a polícia." },
            { s: "It wasn't until midnight that they arrived.", t: "Foi só à meia-noite que eles chegaram." }
          ]
        },
        { title: "Outras estruturas de ênfase: do enfático, all, the reason why",
          explain: "O auxiliar do/does/did pode ser usado em frases afirmativas para dar ênfase ou contrastar: I do understand (Eu entendo, sim). Estruturas como All (that) I want is..., The thing (that)... is..., The reason (why)... is that... e The person who... is... também colocam o foco onde queremos. Depois de The reason why... is, o padrão formal é that, não because. Na fala, a ênfase recai sobre o auxiliar, que é pronunciado com força.",
          examples: [
            { s: "I do appreciate your help.", t: "Eu realmente agradeço a sua ajuda." },
            { s: "All I'm asking for is a little patience.", t: "Tudo o que peço é um pouco de paciência." },
            { s: "The reason why I left is that I was exhausted.", t: "O motivo pelo qual saí é que eu estava exausto." },
            { s: "She did warn us, to be fair.", t: "Ela nos avisou, sim, para ser justo." }
          ]
        }
      ],
      phrases: [
        { s: "What I mean is that we need more time.", t: "O que eu quero dizer é que precisamos de mais tempo." },
        { s: "The thing is, I can't afford it.", t: "A questão é que não tenho como pagar." },
        { s: "It's not that I don't care.", t: "Não é que eu não me importe." },
        { s: "What matters most is your health.", t: "O que mais importa é a sua saúde." },
        { s: "To put it bluntly, the project has failed.", t: "Para ser bem direto, o projeto fracassou." },
        { s: "All I can say is that I did my best.", t: "Tudo o que posso dizer é que fiz o meu melhor." }
      ],
      quiz: [
        { q: "Complete: ___ was Maria who solved the problem.", options: ["She", "It", "What", "There"], a: 1, why: "Cleft com it: It + be + elemento enfatizado + who/that." },
        { q: "Complete: ___ I need is a good night's sleep.", options: ["That", "It", "Which", "What"], a: 3, why: "Cleft com what: What + oração + be + elemento." },
        { q: "Qual frase usa corretamente o do enfático?", options: ["I do like your idea.", "I do liked your idea.", "I does like your idea.", "I do to like your idea."], a: 0, why: "Do enfático + verbo na forma base." },
        { q: "Complete: What she did ___ resign.", options: ["is that", "were", "was", "did"], a: 2, why: "What + sujeito + did + was + (to) infinitivo." },
        { q: "O que significa \"overlook a detail\"?", options: ["examinar um detalhe", "deixar passar um detalhe", "supervisionar um detalhe", "exagerar um detalhe"], a: 1, why: "Overlook = não notar, ignorar. Supervisionar é oversee." },
        { q: "Complete: The reason why he left is ___ he was unhappy.", options: ["because of", "why", "due to", "that"], a: 3, why: "O padrão formal é The reason why... is that..." }
      ]
    },
    {
      id: "en-c1-3",
      title: "Registro acadêmico e formal",
      desc: "Escrever e falar com cautela e objetividade usando hedging e nominalização.",
      vocab: [
        { w: "arguably", t: "possivelmente, pode-se argumentar que", ex: "It is arguably the best novel of the decade.", ext: "É possivelmente o melhor romance da década." },
        { w: "presumably", t: "presumivelmente", ex: "Presumably, the results will be published soon.", ext: "Presumivelmente, os resultados serão publicados em breve." },
        { w: "tentative", t: "provisório, hesitante", ex: "These are only tentative conclusions.", ext: "Estas são apenas conclusões provisórias." },
        { w: "findings", t: "resultados, conclusões (de pesquisa)", ex: "The findings suggest a link between diet and mood.", ext: "Os resultados sugerem uma ligação entre dieta e humor." },
        { w: "framework", t: "arcabouço, estrutura conceitual", ex: "The study adopts a theoretical framework.", ext: "O estudo adota um arcabouço teórico." },
        { w: "hypothesis", t: "hipótese", ex: "The data do not support the hypothesis.", ext: "Os dados não sustentam a hipótese." },
        { w: "albeit", t: "embora, ainda que", ex: "It was a useful, albeit brief, meeting.", ext: "Foi uma reunião útil, ainda que breve." },
        { w: "thereby", t: "desse modo, com isso", ex: "He cut costs, thereby increasing profits.", ext: "Ele cortou custos, aumentando assim os lucros." },
        { w: "notwithstanding", t: "não obstante, apesar de", ex: "Notwithstanding the difficulties, the project succeeded.", ext: "Não obstante as dificuldades, o projeto teve êxito." },
        { w: "account for", t: "explicar; representar", ex: "Exports account for 40% of revenue.", ext: "As exportações representam 40% da receita." },
        { w: "stem from", t: "originar-se de", ex: "The problem stems from poor planning.", ext: "O problema se origina de um planejamento ruim." },
        { w: "shortcoming", t: "deficiência, falha", ex: "The method has several shortcomings.", ext: "O método tem várias deficiências." },
        { w: "scope", t: "escopo, alcance", ex: "That question is beyond the scope of this paper.", ext: "Essa questão está fora do escopo deste artigo." },
        { w: "comprehensive", t: "abrangente", ex: "She wrote a comprehensive review of the literature.", ext: "Ela escreveu uma revisão abrangente da literatura." }
      ],
      grammar: [
        { title: "Hedging: linguagem de cautela",
          explain: "Em textos acadêmicos e profissionais, evita-se afirmar algo de forma categórica quando não há certeza absoluta. Para isso usam-se verbos como seem, appear, tend, suggest e indicate; modais como may, might e could; advérbios como arguably, presumably e apparently; e expressões como to some extent e it would seem that. Compare: \"This proves that...\" (forte demais) e \"This suggests that...\" (cauteloso). Brasileiros costumam soar diretos demais em inglês formal; o hedging transmite rigor e respeito pelo leitor. Cuidado com comprehensive, que significa \"abrangente\", e não \"compreensivo\".",
          examples: [
            { s: "The results appear to confirm the theory.", t: "Os resultados parecem confirmar a teoria." },
            { s: "This may be due to a lack of funding.", t: "Isso pode se dever à falta de financiamento." },
            { s: "It could be argued that the policy has failed.", t: "Pode-se argumentar que a política fracassou." },
            { s: "Prices tend to rise in December.", t: "Os preços tendem a subir em dezembro." }
          ]
        },
        { title: "Nominalização e estilo impessoal",
          explain: "O registro formal prefere substantivos a verbos e adjetivos: em vez de \"The company decided to expand, and this surprised investors\", escreve-se \"The company's decision to expand surprised investors\". A nominalização torna o texto mais denso e objetivo e permite retomar ideias com precisão. Outras marcas de formalidade são a passiva (It was found that...), a ausência de contrações e de phrasal verbs coloquiais (investigate em vez de look into) e o uso de sujeitos impessoais como This paper argues. O exagero, porém, deixa o texto pesado.",
          examples: [
            { s: "The implementation of the policy led to a reduction in crime.", t: "A implementação da política levou a uma redução da criminalidade." },
            { s: "There has been a sharp increase in demand.", t: "Houve um aumento acentuado da demanda." },
            { s: "This paper examines the impact of remote work.", t: "Este artigo examina o impacto do trabalho remoto." },
            { s: "It was found that participants performed better after rest.", t: "Constatou-se que os participantes tiveram melhor desempenho após o descanso." }
          ]
        }
      ],
      phrases: [
        { s: "It would appear that the data are incomplete.", t: "Aparentemente, os dados estão incompletos." },
        { s: "This essay will argue that reform is overdue.", t: "Este ensaio defenderá que a reforma já deveria ter ocorrido." },
        { s: "The evidence suggests otherwise.", t: "As evidências indicam o contrário." },
        { s: "With regard to funding, three options exist.", t: "No que diz respeito ao financiamento, existem três opções." },
        { s: "To a large extent, the criticism is justified.", t: "Em grande medida, a crítica é justificada." },
        { s: "Further studies are needed to confirm these findings.", t: "São necessários mais estudos para confirmar esses resultados." }
      ],
      quiz: [
        { q: "Qual frase é mais adequada a um texto acadêmico?", options: ["This totally proves the theory.", "The data suggest that the theory may be valid.", "Everybody knows the theory is right.", "The theory is obviously true, no doubt."], a: 1, why: "O hedging (suggest, may) é a marca do registro acadêmico." },
        { q: "O que significa \"comprehensive\"?", options: ["compreensivo", "compreensível", "abrangente", "comprimido"], a: 2, why: "Comprehensive é falso cognato: abrangente. Compreensivo é understanding." },
        { q: "Complete: The problem stems ___ a lack of communication.", options: ["from", "of", "by", "at"], a: 0, why: "A regência é stem from (originar-se de)." },
        { q: "Qual é a versão nominalizada de \"Prices rose sharply\"?", options: ["Prices were rising sharp.", "Prices have sharply risen up.", "Prices rise sharply.", "There was a sharp rise in prices."], a: 3, why: "A nominalização transforma o verbo rose no substantivo rise." },
        { q: "\"A useful, albeit brief, meeting\" significa:", options: ["uma reunião útil e, portanto, breve", "uma reunião útil, ainda que breve", "uma reunião útil porque foi breve", "uma reunião nem útil nem breve"], a: 1, why: "Albeit = embora, ainda que." },
        { q: "Complete: Women account ___ 60% of graduates.", options: ["to", "with", "for", "in"], a: 2, why: "Account for = representar, corresponder a." }
      ]
    },
    {
      id: "en-c1-4",
      title: "Expressões idiomáticas e nuance",
      desc: "Soar natural com idioms frequentes e escolher bem entre gerúndio, infinitivo e particípio.",
      vocab: [
        { w: "a blessing in disguise", t: "um mal que vem para o bem", ex: "Losing that job was a blessing in disguise.", ext: "Perder aquele emprego foi um mal que veio para o bem." },
        { w: "beat around the bush", t: "fazer rodeios", ex: "Stop beating around the bush and tell me.", ext: "Pare de fazer rodeios e me conte." },
        { w: "hit the nail on the head", t: "acertar em cheio", ex: "You hit the nail on the head with that comment.", ext: "Você acertou em cheio com esse comentário." },
        { w: "the last straw", t: "a gota d'água", ex: "His rude email was the last straw.", ext: "O e-mail grosseiro dele foi a gota d'água." },
        { w: "a piece of cake", t: "moleza, muito fácil", ex: "The exam was a piece of cake.", ext: "A prova foi moleza." },
        { w: "under the weather", t: "indisposto, meio doente", ex: "I'm feeling a bit under the weather.", ext: "Estou me sentindo meio indisposto." },
        { w: "once in a blue moon", t: "muito raramente", ex: "We eat out once in a blue moon.", ext: "Comemos fora muito raramente." },
        { w: "bite the bullet", t: "encarar algo difícil de uma vez", ex: "I bit the bullet and asked for a raise.", ext: "Criei coragem e pedi um aumento." },
        { w: "on the fence", t: "em cima do muro", ex: "He's still on the fence about the offer.", ext: "Ele ainda está em cima do muro quanto à oferta." },
        { w: "cut corners", t: "economizar fazendo malfeito", ex: "The builder cut corners to save money.", ext: "O construtor fez o serviço malfeito para economizar." },
        { w: "the tip of the iceberg", t: "a ponta do iceberg", ex: "These complaints are just the tip of the iceberg.", ext: "Essas reclamações são só a ponta do iceberg." },
        { w: "get cold feet", t: "amarelar, perder a coragem", ex: "She got cold feet before the wedding.", ext: "Ela amarelou antes do casamento." },
        { w: "see eye to eye", t: "concordar plenamente", ex: "We don't always see eye to eye.", ext: "Nem sempre concordamos." },
        { w: "a long shot", t: "um tiro no escuro, algo improvável", ex: "It's a long shot, but it might work.", ext: "É um tiro no escuro, mas pode funcionar." }
      ],
      grammar: [
        { title: "Gerúndio x infinitivo com mudança de sentido",
          explain: "Alguns verbos mudam de sentido conforme o complemento. Remember/forget + -ing referem-se a uma lembrança do passado; + to referem-se a uma tarefa a cumprir. Stop + -ing é parar de fazer; stop + to é parar para fazer outra coisa. Try + -ing é experimentar algo como teste; try + to é esforçar-se. Regret + -ing é arrepender-se do que fez; regret + to é lamentar ter de informar. Mean + -ing é implicar; mean + to é ter a intenção. Em português essas diferenças são feitas com preposições ou outros verbos, por isso exigem atenção.",
          examples: [
            { s: "I remember locking the door.", t: "Eu me lembro de ter trancado a porta." },
            { s: "Remember to lock the door.", t: "Lembre-se de trancar a porta." },
            { s: "He stopped to answer the phone.", t: "Ele parou para atender o telefone." },
            { s: "We regret to inform you that your application was unsuccessful.", t: "Lamentamos informar que sua candidatura não foi aprovada." }
          ]
        },
        { title: "Orações reduzidas de particípio",
          explain: "As participle clauses condensam informação e são típicas de textos mais elaborados. O particípio presente (-ing) tem sentido ativo: Feeling tired, I went to bed (Como estava cansado...). O particípio passado tem sentido passivo: Written in 1850, the novel is still popular. Having + particípio indica ação anterior: Having finished the report, she left. O sujeito implícito deve ser o mesmo da oração principal; do contrário surge o erro chamado dangling participle, como em \"Walking down the street, the rain started\".",
          examples: [
            { s: "Not knowing what to say, he remained silent.", t: "Sem saber o que dizer, ele ficou em silêncio." },
            { s: "Built in the 18th century, the church attracts many visitors.", t: "Construída no século XVIII, a igreja atrai muitos visitantes." },
            { s: "Having lived abroad, she understands other cultures.", t: "Tendo morado no exterior, ela entende outras culturas." },
            { s: "The man sitting by the window is my boss.", t: "O homem sentado perto da janela é meu chefe." }
          ]
        }
      ],
      phrases: [
        { s: "Let's call it a day.", t: "Vamos encerrar por hoje." },
        { s: "It's not my cup of tea.", t: "Não é a minha praia." },
        { s: "I'll keep my fingers crossed for you.", t: "Vou ficar na torcida por você." },
        { s: "That rings a bell.", t: "Isso não me é estranho." },
        { s: "Better late than never.", t: "Antes tarde do que nunca." },
        { s: "You can say that again!", t: "Pode apostar! (Concordo totalmente.)" }
      ],
      quiz: [
        { q: "Complete: I'll never forget ___ the ocean for the first time.", options: ["to see", "seeing", "see", "to seeing"], a: 1, why: "Forget + -ing refere-se a uma lembrança do passado." },
        { q: "\"He stopped to smoke\" significa:", options: ["Ele parou de fumar.", "Ele nunca fumou.", "Ele parou para fumar.", "Ele continuou fumando."], a: 2, why: "Stop + to = parar para fazer algo. Parar de fumar seria stopped smoking." },
        { q: "O que significa \"the last straw\"?", options: ["a gota d'água", "o último canudo", "a última chance", "o melhor momento"], a: 0, why: "The last straw é o equivalente de \"a gota d'água\"." },
        { q: "Complete: ___ in 1920, the house needs a lot of repairs.", options: ["Building", "Having built", "To build", "Built"], a: 3, why: "Sentido passivo (a casa foi construída): particípio passado." },
        { q: "Qual frase está correta?", options: ["Walking home, the rain started.", "Walking home, I got caught in the rain.", "Walking home, my phone rang.", "Walking home, it was dark."], a: 1, why: "O sujeito do particípio deve ser o mesmo da oração principal (I)." },
        { q: "\"She's on the fence\" significa que ela:", options: ["está em perigo", "está muito segura", "está indecisa", "está zangada"], a: 2, why: "On the fence = em cima do muro, sem tomar partido." }
      ]
    },
    {
      id: "en-c1-5",
      title: "Phrasal verbs avançados",
      desc: "Dominar phrasal verbs de sentido abstrato e os substantivos e adjetivos derivados deles.",
      vocab: [
        { w: "come up with", t: "ter (uma ideia), bolar", ex: "She came up with a brilliant solution.", ext: "Ela bolou uma solução brilhante." },
        { w: "put up with", t: "aguentar, tolerar", ex: "I can't put up with this noise any longer.", ext: "Não aguento mais esse barulho." },
        { w: "rule out", t: "descartar", ex: "The police have ruled out foul play.", ext: "A polícia descartou a hipótese de crime." },
        { w: "bring about", t: "provocar, ocasionar", ex: "The crisis brought about major reforms.", ext: "A crise provocou grandes reformas." },
        { w: "fall through", t: "fracassar, não dar certo (plano)", ex: "The deal fell through at the last minute.", ext: "O negócio fracassou no último minuto." },
        { w: "live up to", t: "corresponder a, estar à altura de", ex: "The film didn't live up to my expectations.", ext: "O filme não correspondeu às minhas expectativas." },
        { w: "get away with", t: "safar-se, sair impune", ex: "He cheated and got away with it.", ext: "Ele trapaceou e saiu impune." },
        { w: "brush up on", t: "desenferrujar, revisar", ex: "I need to brush up on my French.", ext: "Preciso desenferrujar meu francês." },
        { w: "phase out", t: "eliminar gradualmente", ex: "The old model will be phased out by 2027.", ext: "O modelo antigo será eliminado gradualmente até 2027." },
        { w: "boil down to", t: "resumir-se a", ex: "It all boils down to money.", ext: "Tudo se resume a dinheiro." },
        { w: "crack down on", t: "reprimir com rigor", ex: "The city is cracking down on illegal parking.", ext: "A cidade está reprimindo o estacionamento ilegal." },
        { w: "come across", t: "deparar-se com; dar a impressão", ex: "I came across an interesting article.", ext: "Deparei-me com um artigo interessante." },
        { w: "drawback", t: "desvantagem, inconveniente", ex: "The only drawback is the cost.", ext: "O único inconveniente é o custo." },
        { w: "setback", t: "revés, contratempo", ex: "The team suffered a serious setback.", ext: "A equipe sofreu um sério revés." }
      ],
      grammar: [
        { title: "Phrasal verbs de três partes, sentidos múltiplos e registro",
          explain: "Os phrasal verbs de três partes (put up with, look forward to, come up with) são sempre inseparáveis, e o objeto vem no fim. Quando a última partícula é a preposição to, o verbo seguinte vai para -ing: I look forward to meeting you. Muitos phrasal verbs têm vários sentidos (take off: decolar, tirar a roupa, deslanchar) e só o contexto os distingue. Em registro formal, costuma-se preferir o verbo de origem latina: tolerate em vez de put up with, postpone em vez de put off. Por isso, falantes de português tendem a soar formais demais na conversa ao evitar phrasal verbs.",
          examples: [
            { s: "I look forward to hearing from you.", t: "Aguardo o seu retorno." },
            { s: "We need to come up with a plan.", t: "Precisamos bolar um plano." },
            { s: "Her career took off after that film.", t: "A carreira dela deslanchou depois daquele filme." },
            { s: "He comes across as arrogant.", t: "Ele passa a impressão de ser arrogante." }
          ]
        },
        { title: "Substantivos e adjetivos derivados de phrasal verbs",
          explain: "Muitos phrasal verbs geram substantivos, escritos em uma palavra ou com hífen: break down → a breakdown, set back → a setback, take over → a takeover, turn out → the turnout. Em alguns, a partícula vem antes: outbreak, outcome, downfall, upbringing, input. Na pronúncia, o substantivo é acentuado na primeira parte (a BREAKdown), enquanto o verbo acentua a partícula (to break DOWN). Há também adjetivos derivados: a run-down building, an outgoing person, a made-up story.",
          examples: [
            { s: "There was a breakdown in communication.", t: "Houve uma falha de comunicação." },
            { s: "The takeover was announced on Monday.", t: "A aquisição foi anunciada na segunda-feira." },
            { s: "Voter turnout was surprisingly high.", t: "O comparecimento dos eleitores foi surpreendentemente alto." },
            { s: "An outbreak of flu closed the school.", t: "Um surto de gripe fechou a escola." }
          ]
        }
      ],
      phrases: [
        { s: "It all comes down to trust.", t: "No fim das contas, tudo depende de confiança." },
        { s: "I'll get back to you on that.", t: "Eu te dou um retorno sobre isso." },
        { s: "Let's not get carried away.", t: "Não vamos nos empolgar demais." },
        { s: "Something has come up.", t: "Surgiu um imprevisto." },
        { s: "I won't stand for it.", t: "Não vou tolerar isso." },
        { s: "Don't let me down.", t: "Não me decepcione." }
      ],
      quiz: [
        { q: "Complete: I look forward to ___ you next week.", options: ["see", "seeing", "have seen", "be seeing"], a: 1, why: "Em look forward to, to é preposição e pede verbo com -ing." },
        { q: "O que significa \"The deal fell through\"?", options: ["O negócio foi fechado.", "O negócio foi adiado.", "O negócio caiu de preço.", "O negócio não deu certo."], a: 3, why: "Fall through = fracassar, não se concretizar." },
        { q: "Qual é o equivalente formal de \"put up with\"?", options: ["tolerate", "postpone", "establish", "accommodate"], a: 0, why: "Put up with = tolerate (tolerar)." },
        { q: "Complete: The police have ruled ___ terrorism as a motive.", options: ["off", "over", "out", "away"], a: 2, why: "Rule out = descartar." },
        { q: "Qual substantivo significa \"surto\" (de doença)?", options: ["breakout", "outbreak", "breakdown", "outcome"], a: 1, why: "Outbreak = surto. Breakdown é pane ou colapso; outcome é resultado." },
        { q: "\"He got away with it\" significa que ele:", options: ["fugiu com o dinheiro", "foi punido", "saiu impune", "desistiu"], a: 2, why: "Get away with = fazer algo errado e não ser punido." }
      ]
    },
    {
      id: "en-c1-6",
      title: "Inglês para negócios",
      desc: "Negociar, apresentar e escrever com profissionalismo em ambientes corporativos.",
      vocab: [
        { w: "stakeholder", t: "parte interessada", ex: "We consulted all the stakeholders.", ext: "Consultamos todas as partes interessadas." },
        { w: "leverage", t: "alavancar; alavancagem, vantagem", ex: "We can leverage our brand to enter new markets.", ext: "Podemos alavancar nossa marca para entrar em novos mercados." },
        { w: "turnover", t: "faturamento; rotatividade de pessoal", ex: "Annual turnover reached ten million.", ext: "O faturamento anual chegou a dez milhões." },
        { w: "merger", t: "fusão (de empresas)", ex: "The merger created the largest bank in the region.", ext: "A fusão criou o maior banco da região." },
        { w: "outsource", t: "terceirizar", ex: "They outsource their customer service.", ext: "Eles terceirizam o atendimento ao cliente." },
        { w: "benchmark", t: "referência, padrão de comparação", ex: "This product set the benchmark for the industry.", ext: "Este produto estabeleceu a referência do setor." },
        { w: "bottom line", t: "resultado final (lucro); o essencial", ex: "The changes improved the bottom line.", ext: "As mudanças melhoraram o resultado final." },
        { w: "streamline", t: "otimizar, simplificar", ex: "We need to streamline our processes.", ext: "Precisamos otimizar nossos processos." },
        { w: "feasible", t: "viável", ex: "Is the plan financially feasible?", ext: "O plano é financeiramente viável?" },
        { w: "liability", t: "passivo; responsabilidade legal", ex: "The firm denied liability for the damage.", ext: "A empresa negou responsabilidade pelo dano." },
        { w: "shareholder", t: "acionista", ex: "Shareholders approved the proposal.", ext: "Os acionistas aprovaram a proposta." },
        { w: "forecast", t: "previsão; prever", ex: "The sales forecast is optimistic.", ext: "A previsão de vendas é otimista." },
        { w: "bargaining power", t: "poder de barganha", ex: "Large retailers have strong bargaining power.", ext: "Os grandes varejistas têm forte poder de barganha." },
        { w: "downsize", t: "reduzir o quadro de funcionários", ex: "The company had to downsize after the crisis.", ext: "A empresa precisou reduzir o quadro depois da crise." }
      ],
      grammar: [
        { title: "Linguagem diplomática e distanciamento",
          explain: "Em negociações e reuniões, o inglês profissional suaviza a mensagem com vários recursos: tempos passados e contínuos (I was wondering if..., We were hoping to...), modais (would, could, might), negativas com adjetivo positivo (That's not very convenient em vez de That's inconvenient) e atenuadores como a bit, slightly, somewhat. Introduções como I'm afraid e With respect preparam a discordância. Traduzir literalmente a franqueza do português (\"I want\", \"You are wrong\") pode soar agressivo. O objetivo é discordar sem confrontar.",
          examples: [
            { s: "I was wondering if we could reschedule.", t: "Eu queria saber se poderíamos remarcar." },
            { s: "I'm afraid that won't be possible.", t: "Receio que isso não seja possível." },
            { s: "That might be slightly over our budget.", t: "Isso talvez fique um pouco acima do nosso orçamento." },
            { s: "With respect, I see it rather differently.", t: "Com todo o respeito, vejo a questão de forma bem diferente." }
          ]
        },
        { title: "Formas avançadas de futuro",
          explain: "Além de will e going to, o inglês avançado usa outras formas. O future continuous (will be + -ing) indica ação em andamento no futuro ou algo já previsto, e é uma forma educada de perguntar sobre planos: Will you be attending?. Be due to indica algo programado; be about to, algo iminente; be to + verbo, um arranjo oficial, comum em notícias (The CEO is to step down). Be likely to e be bound to expressam probabilidade e certeza. O future perfect continuous (will have been + -ing) destaca a duração até um ponto futuro.",
          examples: [
            { s: "This time next week, I'll be presenting to the board.", t: "A esta hora na semana que vem, estarei apresentando para o conselho." },
            { s: "The new plant is due to open in March.", t: "A nova fábrica tem inauguração prevista para março." },
            { s: "Prices are bound to rise.", t: "Os preços com certeza vão subir." },
            { s: "By June, she will have been running the firm for ten years.", t: "Em junho, fará dez anos que ela dirige a empresa." }
          ]
        }
      ],
      phrases: [
        { s: "Let's touch base next week.", t: "Vamos nos falar na semana que vem." },
        { s: "Could you walk me through the figures?", t: "Você poderia me explicar os números passo a passo?" },
        { s: "We're not quite on the same page.", t: "Não estamos exatamente alinhados." },
        { s: "I'd like to flag a potential issue.", t: "Gostaria de sinalizar um possível problema." },
        { s: "Let's take this offline.", t: "Vamos tratar disso separadamente, fora da reunião." },
        { s: "Please find attached the revised proposal.", t: "Segue em anexo a proposta revisada." }
      ],
      quiz: [
        { q: "Qual é a forma mais diplomática de discordar?", options: ["You are wrong.", "I'm afraid I see it slightly differently.", "That is a bad idea.", "No, I disagree completely."], a: 1, why: "I'm afraid e slightly suavizam a discordância." },
        { q: "Complete: The meeting is ___ to start at nine.", options: ["bound", "about of", "due", "going"], a: 2, why: "Be due to = estar programado para." },
        { q: "O que significa \"outsource\"?", options: ["terceirizar", "demitir", "exportar", "superar"], a: 0, why: "Outsource = contratar terceiros para fazer um serviço." },
        { q: "Complete: This time tomorrow, we ___ over the Atlantic.", options: ["fly", "will have flown", "are flown", "will be flying"], a: 3, why: "Ação em andamento em um momento futuro: future continuous." },
        { q: "\"Turnover\" pode significar:", options: ["virada de jogo", "faturamento", "lucro líquido", "dívida"], a: 1, why: "Turnover é o faturamento (ou a rotatividade de pessoal)." },
        { q: "Complete: With so much rain, the river is ___ to flood.", options: ["due", "about", "bound", "to"], a: 2, why: "Be bound to = com certeza vai acontecer." }
      ]
    }
  ]
};
