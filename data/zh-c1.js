window.COURSE_DATA = window.COURSE_DATA || {};
window.COURSE_DATA.zh = window.COURSE_DATA.zh || {};
window.COURSE_DATA.zh.C1 = {
  title: "Avançado (HSK 5)",
  goal: "Ao terminar, você consegue argumentar com conectores sofisticados, alternar entre o registro falado e o escrito, usar chengyu comuns, negociar em contexto profissional e distinguir palavras de sentido próximo.",
  units: [
    {
      id: "zh-c1-1",
      title: "Conectores avançados",
      desc: "Expressar preferência, condição extrema, consequência e concessão com conectores de nível avançado.",
      vocab: [
        { w: "何况", r: "hékuàng", t: "quanto mais, que dirá", ex: "大人都搬不动,何况孩子?", exr: "Dàrén dōu bān bu dòng, hékuàng háizi?", ext: "Nem um adulto consegue carregar, que dirá uma criança." },
        { w: "不然", r: "bùrán", t: "senão, do contrário", ex: "快走吧,不然赶不上火车了。", exr: "Kuài zǒu ba, bùrán gǎn bu shàng huǒchē le.", ext: "Vamos logo, senão perdemos o trem." },
        { w: "以及", r: "yǐjí", t: "bem como", ex: "他去过北京、上海以及广州。", exr: "Tā qù guo Běijīng, Shànghǎi yǐjí Guǎngzhōu.", ext: "Ele já esteve em Pequim, Xangai e também Cantão." },
        { w: "从而", r: "cóng'ér", t: "e assim, com isso", ex: "公司改进了技术,从而提高了效率。", exr: "Gōngsī gǎijìn le jìshù, cóng'ér tígāo le xiàolǜ.", ext: "A empresa aprimorou a tecnologia e, com isso, aumentou a eficiência." },
        { w: "于是", r: "yúshì", t: "então, e por isso", ex: "雨停了,于是我们出发了。", exr: "Yǔ tíng le, yúshì wǒmen chūfā le.", ext: "A chuva parou, e então partimos." },
        { w: "反而", r: "fǎn'ér", t: "pelo contrário, em vez disso", ex: "吃了药,病反而更重了。", exr: "Chī le yào, bìng fǎn'ér gèng zhòng le.", ext: "Tomou o remédio e a doença, pelo contrário, piorou." },
        { w: "固然", r: "gùrán", t: "é verdade que, sem dúvida", ex: "钱固然重要,但健康更重要。", exr: "Qián gùrán zhòngyào, dàn jiànkāng gèng zhòngyào.", ext: "O dinheiro é importante, sem dúvida, mas a saúde é mais." },
        { w: "与其", r: "yǔqí", t: "em vez de (preferência)", ex: "与其抱怨,不如行动。", exr: "Yǔqí bàoyuàn, bùrú xíngdòng.", ext: "Em vez de reclamar, é melhor agir." },
        { w: "宁可", r: "nìngkě", t: "preferir (mesmo com custo)", ex: "我宁可走路,也不坐他的车。", exr: "Wǒ nìngkě zǒulù, yě bù zuò tā de chē.", ext: "Prefiro ir a pé a andar no carro dele." },
        { w: "哪怕", r: "nǎpà", t: "mesmo que, ainda que", ex: "哪怕失败,我也要试一试。", exr: "Nǎpà shībài, wǒ yě yào shì yi shì.", ext: "Mesmo que eu fracasse, quero tentar." },
        { w: "除非", r: "chúfēi", t: "a não ser que, só se", ex: "除非你去,否则我不去。", exr: "Chúfēi nǐ qù, fǒuzé wǒ bù qù.", ext: "A não ser que você vá, eu não vou." },
        { w: "既然", r: "jìrán", t: "já que, uma vez que", ex: "既然来了,就多住几天吧。", exr: "Jìrán lái le, jiù duō zhù jǐ tiān ba.", ext: "Já que veio, fique mais uns dias." },
        { w: "假如", r: "jiǎrú", t: "caso, supondo que", ex: "假如我是你,我会接受。", exr: "Jiǎrú wǒ shì nǐ, wǒ huì jiēshòu.", ext: "Se eu fosse você, aceitaria." },
        { w: "一旦", r: "yīdàn", t: "uma vez que, assim que (se acontecer)", ex: "一旦决定了,就不要后悔。", exr: "Yīdàn juédìng le, jiù bùyào hòuhuǐ.", ext: "Uma vez decidido, não se arrependa." }
      ],
      grammar: [
        { title: "Preferência: 与其 A,不如 B e 宁可 A,也不 B",
          explain: "与其 A 不如 B compara duas opções e recomenda B: 'em vez de A, é melhor B'. A opção rejeitada vem primeiro. Já 宁可 A 也不 B mostra que quem fala aceita A, que é ruim ou custoso, para evitar B, que considera pior: 我宁可饿着,也不吃这个. Existe ainda 宁可 A 也要 B (aceito o sacrifício A para conseguir B). O erro típico é inverter os termos, por influência do 'prefiro A a B' do português.",
          examples: [
            { s: "与其在家看电视,不如出去走走。", r: "Yǔqí zài jiā kàn diànshì, bùrú chūqù zǒuzou.", t: "Em vez de ficar em casa vendo TV, é melhor sair para dar uma volta." },
            { s: "与其说他聪明,不如说他努力。", r: "Yǔqí shuō tā cōngming, bùrú shuō tā nǔlì.", t: "Mais do que inteligente, é mais exato dizer que ele é esforçado." },
            { s: "我宁可多花点儿钱,也不买质量差的。", r: "Wǒ nìngkě duō huā diǎnr qián, yě bù mǎi zhìliàng chà de.", t: "Prefiro gastar um pouco mais a comprar algo de má qualidade." },
            { s: "他宁可不睡觉,也要把工作做完。", r: "Tā nìngkě bù shuìjiào, yě yào bǎ gōngzuò zuò wán.", t: "Ele prefere ficar sem dormir, mas termina o trabalho." }
          ]
        },
        { title: "Condições: 除非…否则…, 哪怕…也…, 既然…就…, 一旦…就…",
          explain: "除非 apresenta a ÚNICA condição que muda o resultado: 除非 A,否则 B (a não ser que A, B) ou 除非 A,才 B (só se A, então B). 哪怕 é uma concessão hipotética e extrema, sempre seguida de 也 ou 都: 'mesmo que'. 既然 parte de um fato já aceito para tirar uma conclusão, 'já que', e não se confunde com 因为, que apenas explica a causa. 一旦 introduz um evento possível que, se ocorrer, traz consequência imediata. Em todos os pares, o advérbio da segunda oração (就, 也, 才) vem depois do sujeito.",
          examples: [
            { s: "除非你亲自去请,否则他不会来。", r: "Chúfēi nǐ qīnzì qù qǐng, fǒuzé tā bù huì lái.", t: "A não ser que você vá convidá-lo pessoalmente, ele não virá." },
            { s: "哪怕只有一个观众,我也要演下去。", r: "Nǎpà zhǐ yǒu yī gè guānzhòng, wǒ yě yào yǎn xiàqù.", t: "Mesmo que haja um só espectador, continuarei a apresentação." },
            { s: "既然你已经决定了,我就不多说了。", r: "Jìrán nǐ yǐjīng juédìng le, wǒ jiù bù duō shuō le.", t: "Já que você decidiu, não digo mais nada." },
            { s: "一旦发现问题,请马上告诉我。", r: "Yīdàn fāxiàn wèntí, qǐng mǎshàng gàosu wǒ.", t: "Assim que descobrir algum problema, avise-me imediatamente." }
          ]
        }
      ],
      phrases: [
        { s: "既然如此,那就算了。", r: "Jìrán rúcǐ, nà jiù suàn le.", t: "Sendo assim, deixa para lá." },
        { s: "求人不如求己。", r: "Qiú rén bùrú qiú jǐ.", t: "Melhor contar consigo mesmo do que pedir aos outros." },
        { s: "话虽如此,可是……", r: "Huà suī rúcǐ, kěshì……", t: "Por mais que seja assim, ainda…" },
        { s: "不管怎么说,我们得试试。", r: "Bùguǎn zěnme shuō, wǒmen děi shìshi.", t: "Seja como for, temos de tentar." },
        { s: "更何况他还是个新手。", r: "Gèng hékuàng tā háishi gè xīnshǒu.", t: "Ainda mais que ele é um novato." },
        { s: "万一出了问题怎么办?", r: "Wànyī chū le wèntí zěnme bàn?", t: "E se, por acaso, der algum problema?" }
      ],
      quiz: [
        { q: "Complete: 与其抱怨,___行动。", options: ["也不", "不如", "否则", "反而"], a: 1, why: "与其 A 不如 B: em vez de A, melhor B." },
        { q: "Complete: ___只有一个人,我也要讲。", options: ["既然", "除非", "哪怕", "于是"], a: 2, why: "哪怕…也… expressa concessão hipotética extrema." },
        { q: "Complete: ___你已经来了,就坐一会儿吧。", options: ["既然", "哪怕", "除非", "与其"], a: 0, why: "既然 parte de um fato aceito: 'já que'." },
        { q: "O que significa 我宁可走路,也不坐他的车?", options: ["Vou a pé porque ele não tem carro.", "Prefiro o carro dele a andar.", "Ando e também vou no carro dele.", "Prefiro ir a pé a andar no carro dele."], a: 3, why: "宁可 A 也不 B: aceito A para evitar B." },
        { q: "Complete: 吃了药,病___更重了。", options: ["从而", "反而", "于是", "以及"], a: 1, why: "反而 indica resultado contrário ao esperado." },
        { q: "Complete: 除非你去,___我不去。", options: ["不如", "也要", "否则", "何况"], a: 2, why: "除非…否则…: a não ser que…, (senão)…" }
      ]
    },
    {
      id: "zh-c1-2",
      title: "Registro escrito e registro falado",
      desc: "Reconhecer e usar as palavras formais da escrita (书面语) no lugar das coloquiais (口语).",
      vocab: [
        { w: "购买", r: "gòumǎi", t: "adquirir, comprar (formal de 买)", ex: "顾客可以在网上购买门票。", exr: "Gùkè kěyǐ zài wǎngshang gòumǎi ménpiào.", ext: "Os clientes podem adquirir ingressos pela internet." },
        { w: "询问", r: "xúnwèn", t: "indagar, consultar (formal de 问)", ex: "记者向他询问了事故的原因。", exr: "Jìzhě xiàng tā xúnwèn le shìgù de yuányīn.", ext: "O repórter indagou-lhe a causa do acidente." },
        { w: "告知", r: "gàozhī", t: "informar, comunicar (formal de 告诉)", ex: "如有变化,请及时告知。", exr: "Rú yǒu biànhuà, qǐng jíshí gàozhī.", ext: "Havendo alteração, favor comunicar prontamente." },
        { w: "抵达", r: "dǐdá", t: "chegar a (formal de 到)", ex: "代表团已于昨日抵达北京。", exr: "Dàibiǎotuán yǐ yú zuórì dǐdá Běijīng.", ext: "A delegação chegou ontem a Pequim." },
        { w: "前往", r: "qiánwǎng", t: "dirigir-se a (formal de 去)", ex: "他将前往上海参加会议。", exr: "Tā jiāng qiánwǎng Shànghǎi cānjiā huìyì.", ext: "Ele seguirá para Xangai para participar da reunião." },
        { w: "协助", r: "xiézhù", t: "auxiliar, prestar assistência (formal de 帮)", ex: "请协助我们完成调查。", exr: "Qǐng xiézhù wǒmen wánchéng diàochá.", ext: "Pedimos que nos auxilie a concluir a pesquisa." },
        { w: "具备", r: "jùbèi", t: "possuir (requisitos, condições)", ex: "他具备当经理的条件。", exr: "Tā jùbèi dāng jīnglǐ de tiáojiàn.", ext: "Ele possui os requisitos para ser gerente." },
        { w: "缺乏", r: "quēfá", t: "carecer de", ex: "年轻人往往缺乏经验。", exr: "Niánqīngrén wǎngwǎng quēfá jīngyàn.", ext: "Os jovens costumam carecer de experiência." },
        { w: "予以", r: "yǔyǐ", t: "conceder, dar (+ ação formal)", ex: "对优秀员工予以奖励。", exr: "Duì yōuxiù yuángōng yǔyǐ jiǎnglì.", ext: "Concede-se premiação aos funcionários de destaque." },
        { w: "进行", r: "jìnxíng", t: "realizar, proceder a", ex: "双方进行了友好的讨论。", exr: "Shuāngfāng jìnxíng le yǒuhǎo de tǎolùn.", ext: "As duas partes realizaram uma discussão amistosa." },
        { w: "加以", r: "jiāyǐ", t: "submeter a (+ ação formal)", ex: "这个问题需要加以解决。", exr: "Zhège wèntí xūyào jiāyǐ jiějué.", ext: "Este problema precisa ser solucionado." },
        { w: "此外", r: "cǐwài", t: "ademais, além disso", ex: "此外,还有两点需要说明。", exr: "Cǐwài, hái yǒu liǎng diǎn xūyào shuōmíng.", ext: "Ademais, há dois pontos a esclarecer." },
        { w: "如何", r: "rúhé", t: "como (formal de 怎么 / 怎么样)", ex: "我们应该如何面对压力?", exr: "Wǒmen yīnggāi rúhé miànduì yālì?", ext: "Como devemos encarar a pressão?" },
        { w: "是否", r: "shìfǒu", t: "se (ou não) (formal de 是不是)", ex: "请确认您是否参加。", exr: "Qǐng quèrèn nín shìfǒu cānjiā.", ext: "Favor confirmar se o senhor participará." }
      ],
      grammar: [
        { title: "Verbos de apoio formais: 进行, 加以, 予以 + ação de duas sílabas",
          explain: "Na escrita formal, em vez de usar diretamente um verbo, é comum usar um verbo 'vazio' seguido de uma ação de DUAS sílabas tratada como substantivo: 进行调查 (proceder a uma investigação), 加以分析 (submeter a análise), 予以支持 (conceder apoio). Regras: depois deles não entra verbo de uma sílaba (não existe 进行查), e a ação não leva objeto depois dela; o objeto é introduzido antes, com 对: 对这个问题进行研究. 进行 é para atividades formais e que duram; não se diz 进行吃饭.",
          examples: [
            { s: "警方正在对此事进行调查。", r: "Jǐngfāng zhèngzài duì cǐ shì jìnxíng diàochá.", t: "A polícia está procedendo à investigação do caso." },
            { s: "对这些数据要加以分析。", r: "Duì zhèxiē shùjù yào jiāyǐ fēnxī.", t: "Estes dados devem ser submetidos a análise." },
            { s: "对违反规定的行为予以处罚。", r: "Duì wéifǎn guīdìng de xíngwéi yǔyǐ chǔfá.", t: "Aplica-se punição às condutas que violem o regulamento." },
            { s: "两国领导人进行了会谈。", r: "Liǎng guó lǐngdǎorén jìnxíng le huìtán.", t: "Os líderes dos dois países realizaram conversações." }
          ]
        },
        { title: "Pares falado → escrito: 怎么 → 如何, 是不是 → 是否, 买 → 购买",
          explain: "O chinês escrito formal prefere palavras de duas sílabas e vocabulário próprio. Pares frequentes: 买 → 购买, 问 → 询问, 到 → 抵达, 去 → 前往, 帮 → 协助, 有 → 具备, 没有 → 缺乏, 怎么 → 如何, 是不是 → 是否, 还有 → 此外. Há também uma regra de ritmo: verbo de duas sílabas pede objeto de duas sílabas (购买书籍, e não 购买书). Atenção: 是否 é advérbio e vem antes do verbo, sem 吗 no fim. Usar essas palavras em conversa informal soa pedante; usá-las em e-mails, relatórios e redações do HSK é o esperado.",
          examples: [
            { s: "我不知道他是否同意。", r: "Wǒ bù zhīdào tā shìfǒu tóngyì.", t: "Não sei se ele concorda." },
            { s: "如何提高学习效率?", r: "Rúhé tígāo xuéxí xiàolǜ?", t: "Como aumentar a eficiência nos estudos?" },
            { s: "旅客请于八点前抵达机场。", r: "Lǚkè qǐng yú bā diǎn qián dǐdá jīchǎng.", t: "Solicita-se aos passageiros que cheguem ao aeroporto antes das oito." },
            { s: "该地区缺乏水资源。", r: "Gāi dìqū quēfá shuǐ zīyuán.", t: "A referida região carece de recursos hídricos." }
          ]
        }
      ],
      phrases: [
        { s: "如有疑问,请随时联系我们。", r: "Rú yǒu yíwèn, qǐng suíshí liánxì wǒmen.", t: "Em caso de dúvida, entre em contato a qualquer momento." },
        { s: "感谢您的理解与支持。", r: "Gǎnxiè nín de lǐjiě yǔ zhīchí.", t: "Agradecemos a sua compreensão e o seu apoio." },
        { s: "请于周五之前回复。", r: "Qǐng yú zhōuwǔ zhīqián huífù.", t: "Favor responder até sexta-feira." },
        { s: "特此通知。", r: "Tècǐ tōngzhī.", t: "Fica aqui a comunicação. (fecho de aviso)" },
        { s: "给您带来不便,敬请谅解。", r: "Gěi nín dàilái bùbiàn, jìng qǐng liàngjiě.", t: "Pedimos desculpas pelo transtorno causado." },
        { s: "期待您的回复。", r: "Qīdài nín de huífù.", t: "Aguardamos o seu retorno." }
      ],
      quiz: [
        { q: "Qual é o equivalente formal de 怎么?", options: ["是否", "如何", "此外", "予以"], a: 1, why: "如何 é a forma escrita de 怎么 / 怎么样." },
        { q: "Qual frase está correta?", options: ["我们进行查。", "我们进行调查这个问题。", "我们对这个问题进行调查。", "我们进行吃饭。"], a: 2, why: "进行 + ação de duas sílabas, com o objeto introduzido por 对." },
        { q: "Qual frase está correta?", options: ["我不知道他是否同意。", "我不知道他是否同意吗。", "我不知道是否他同意吗。", "我不知道他同意是否。"], a: 0, why: "是否 vem antes do verbo e dispensa 吗." },
        { q: "Qual é o equivalente coloquial de 抵达?", options: ["买", "去", "问", "到"], a: 3, why: "抵达 é a forma formal de 到 (chegar)." },
        { q: "Qual combinação respeita o ritmo da escrita formal?", options: ["购买书", "购买书籍", "购买买", "买购书籍"], a: 1, why: "Verbo de duas sílabas pede objeto de duas sílabas." },
        { q: "O que significa 缺乏?", options: ["possuir", "auxiliar", "carecer de", "informar"], a: 2, why: "缺乏 (quēfá) é carecer de; possuir é 具备." }
      ]
    },
    {
      id: "zh-c1-3",
      title: "Chengyu do dia a dia",
      desc: "As expressões de quatro caracteres mais comuns, o que significam e como encaixá-las na frase.",
      vocab: [
        { w: "一举两得", r: "yī jǔ liǎng dé", t: "matar dois coelhos com uma cajadada só", ex: "骑车上班既省钱又锻炼身体,一举两得。", exr: "Qí chē shàngbān jì shěng qián yòu duànliàn shēntǐ, yī jǔ liǎng dé.", ext: "Ir de bicicleta ao trabalho economiza dinheiro e exercita o corpo: dois ganhos de uma vez." },
        { w: "半途而废", r: "bàn tú ér fèi", t: "desistir no meio do caminho", ex: "学语言不能半途而废。", exr: "Xué yǔyán bù néng bàn tú ér fèi.", ext: "Não se pode largar o estudo de uma língua pela metade." },
        { w: "自相矛盾", r: "zì xiāng máo dùn", t: "contradizer-se", ex: "他的话自相矛盾。", exr: "Tā de huà zì xiāng máo dùn.", ext: "O que ele diz se contradiz." },
        { w: "画蛇添足", r: "huà shé tiān zú", t: "estragar algo acrescentando o supérfluo (desenhar a cobra e pôr pés)", ex: "这句话是画蛇添足,删掉吧。", exr: "Zhè jù huà shì huà shé tiān zú, shān diào ba.", ext: "Esta frase é um acréscimo desnecessário, corte-a." },
        { w: "亡羊补牢", r: "wáng yáng bǔ láo", t: "remediar depois do prejuízo (consertar o curral depois de perder a ovelha)", ex: "亡羊补牢,为时未晚。", exr: "Wáng yáng bǔ láo, wéi shí wèi wǎn.", ext: "Consertar o curral depois de perder a ovelha ainda não é tarde demais." },
        { w: "井底之蛙", r: "jǐng dǐ zhī wā", t: "pessoa de visão limitada (rã no fundo do poço)", ex: "多出去看看,别做井底之蛙。", exr: "Duō chūqù kànkan, bié zuò jǐng dǐ zhī wā.", ext: "Saia mais e veja o mundo, não seja uma rã no fundo do poço." },
        { w: "守株待兔", r: "shǒu zhū dài tù", t: "esperar que as coisas caiam do céu (vigiar o toco à espera do coelho)", ex: "机会要自己找,不能守株待兔。", exr: "Jīhuì yào zìjǐ zhǎo, bù néng shǒu zhū dài tù.", ext: "É preciso ir atrás das oportunidades, não ficar esperando que caiam do céu." },
        { w: "对牛弹琴", r: "duì niú tán qín", t: "falar para quem não entende (tocar cítara para um boi)", ex: "跟他讲艺术简直是对牛弹琴。", exr: "Gēn tā jiǎng yìshù jiǎnzhí shì duì niú tán qín.", ext: "Falar de arte com ele é simplesmente tocar cítara para um boi." },
        { w: "入乡随俗", r: "rù xiāng suí sú", t: "em Roma, faça como os romanos", ex: "到了国外要入乡随俗。", exr: "Dào le guówài yào rù xiāng suí sú.", ext: "No exterior, é preciso seguir os costumes locais." },
        { w: "一帆风顺", r: "yī fān fēng shùn", t: "de vento em popa, sem contratempos", ex: "祝你工作一帆风顺!", exr: "Zhù nǐ gōngzuò yī fān fēng shùn!", ext: "Que o seu trabalho vá de vento em popa!" },
        { w: "乱七八糟", r: "luàn qī bā zāo", t: "uma bagunça total", ex: "他的房间乱七八糟的。", exr: "Tā de fángjiān luàn qī bā zāo de.", ext: "O quarto dele está uma bagunça total." },
        { w: "莫名其妙", r: "mò míng qí miào", t: "sem pé nem cabeça, inexplicável", ex: "他莫名其妙地生气了。", exr: "Tā mò míng qí miào de shēngqì le.", ext: "Ele se zangou sem motivo aparente." },
        { w: "理所当然", r: "lǐ suǒ dāng rán", t: "natural, como é de se esperar", ex: "孩子照顾父母是理所当然的。", exr: "Háizi zhàogù fùmǔ shì lǐ suǒ dāng rán de.", ext: "É natural que os filhos cuidem dos pais." },
        { w: "迫不及待", r: "pò bù jí dài", t: "não ver a hora, mal poder esperar", ex: "孩子们迫不及待地打开了礼物。", exr: "Háizimen pò bù jí dài de dǎkāi le lǐwù.", ext: "As crianças abriram os presentes sem conseguir esperar." }
      ],
      grammar: [
        { title: "Como um chengyu entra na frase",
          explain: "Chengyu (成语) são expressões fixas, quase sempre de quatro caracteres, que funcionam como uma única palavra. Podem ser predicado (他的话自相矛盾), vir depois de 是 (这是画蛇添足), modificar um substantivo com 的 (莫名其妙的问题), modificar um verbo com 地 (迫不及待地打开) ou ser complemento com 得 (房间乱得乱七八糟). Não se troca nenhum caractere, não se muda a ordem e, em geral, não se usa 很 antes deles, porque o grau já está embutido. Na escrita em pinyin, costuma-se separar as sílabas ou agrupá-las de duas em duas.",
          examples: [
            { s: "他迫不及待地想知道结果。", r: "Tā pò bù jí dài de xiǎng zhīdào jiéguǒ.", t: "Ele não vê a hora de saber o resultado." },
            { s: "这是一个莫名其妙的决定。", r: "Zhè shì yī gè mò míng qí miào de juédìng.", t: "Esta é uma decisão sem pé nem cabeça." },
            { s: "桌子上乱七八糟的,快收拾一下。", r: "Zhuōzi shang luàn qī bā zāo de, kuài shōushi yīxià.", t: "A mesa está uma bagunça, arrume logo." },
            { s: "你这样做是画蛇添足。", r: "Nǐ zhèyàng zuò shì huà shé tiān zú.", t: "Fazendo assim, você estraga com o supérfluo." }
          ]
        },
        { title: "Chengyu com história: sentido literal e sentido real",
          explain: "Muitos chengyu vêm de fábulas antigas e o sentido real não é o literal. 守株待兔: um camponês viu um coelho morrer ao bater em um toco e passou a esperar ali por outro; a expressão critica quem espera ganhar sem esforço. 亡羊补牢: consertar o curral depois de perder a ovelha; diferente do nosso 'depois da casa arrombada', o tom é positivo, pois ainda há tempo de corrigir. 画蛇添足: quem desenhou pés na cobra perdeu a aposta. Use-os com parcimônia e no contexto certo: a maioria tem carga de crítica ou de elogio já definida.",
          examples: [
            { s: "虽然出了错,但亡羊补牢还来得及。", r: "Suīrán chū le cuò, dàn wáng yáng bǔ láo hái láidejí.", t: "Embora tenha havido um erro, ainda dá tempo de corrigir." },
            { s: "找工作不能守株待兔,要主动联系公司。", r: "Zhǎo gōngzuò bù néng shǒu zhū dài tù, yào zhǔdòng liánxì gōngsī.", t: "Para achar emprego não se pode ficar esperando; é preciso procurar as empresas." },
            { s: "不出国看看,容易成为井底之蛙。", r: "Bù chūguó kànkan, róngyì chéngwéi jǐng dǐ zhī wā.", t: "Sem conhecer outros países, é fácil ficar com a visão limitada." }
          ]
        }
      ],
      phrases: [
        { s: "祝你一帆风顺!", r: "Zhù nǐ yī fān fēng shùn!", t: "Que tudo corra bem para você!" },
        { s: "真是莫名其妙!", r: "Zhēn shì mò míng qí miào!", t: "Que coisa sem sentido!" },
        { s: "这不是自相矛盾吗?", r: "Zhè bù shì zì xiāng máo dùn ma?", t: "Isso não é uma contradição?" },
        { s: "入乡随俗嘛。", r: "Rù xiāng suí sú ma.", t: "Em Roma, como os romanos, ora." },
        { s: "千万别半途而废。", r: "Qiānwàn bié bàn tú ér fèi.", t: "Não desista no meio de jeito nenhum." },
        { s: "这可是一举两得的好事。", r: "Zhè kě shì yī jǔ liǎng dé de hǎoshì.", t: "Isto é mesmo uma coisa boa em dobro." }
      ],
      quiz: [
        { q: "Qual chengyu significa 'desistir no meio do caminho'?", options: ["一帆风顺", "半途而废", "入乡随俗", "理所当然"], a: 1, why: "半途而废: abandonar (废) no meio do caminho (半途)." },
        { q: "Complete: 他莫名其妙___生气了。", options: ["的", "得", "地", "了"], a: 2, why: "Para modificar um verbo, o chengyu é seguido de 地." },
        { q: "Qual é o sentido de 对牛弹琴?", options: ["falar para quem não entende", "ter talento musical", "tratar bem os animais", "trabalhar no campo"], a: 0, why: "Tocar cítara para um boi: desperdiçar palavras com quem não compreende." },
        { q: "Qual é o tom de 亡羊补牢?", options: ["É tarde demais, não adianta.", "Elogia quem previne antes.", "Critica quem cria ovelhas.", "Ainda dá tempo de corrigir o erro."], a: 3, why: "O dito completo é 亡羊补牢,为时未晚: ainda não é tarde." },
        { q: "Qual chengyu equivale a 'matar dois coelhos com uma cajadada'?", options: ["守株待兔", "一举两得", "画蛇添足", "井底之蛙"], a: 1, why: "一举两得: uma ação (一举), dois ganhos (两得)." },
        { q: "Qual frase está correta?", options: ["他的房间很乱七八糟。", "他的房间乱八七糟。", "他的房间乱七八糟的。", "他的房间乱七糟八。"], a: 2, why: "Um chengyu não muda de ordem e, em geral, não recebe 很." }
      ]
    },
    {
      id: "zh-c1-4",
      title: "Negócios e negociação",
      desc: "Vocabulário de contratos e mercado e estruturas formais como 以…为… e 就…而言.",
      vocab: [
        { w: "合同", r: "hétong", t: "contrato", ex: "我们明天签合同。", exr: "Wǒmen míngtiān qiān hétong.", ext: "Assinamos o contrato amanhã." },
        { w: "谈判", r: "tánpàn", t: "negociação; negociar", ex: "双方的谈判很顺利。", exr: "Shuāngfāng de tánpàn hěn shùnlì.", ext: "A negociação entre as partes correu bem." },
        { w: "利润", r: "lìrùn", t: "lucro", ex: "今年的利润增长了百分之二十。", exr: "Jīnnián de lìrùn zēngzhǎng le bǎi fēn zhī èrshí.", ext: "O lucro deste ano cresceu vinte por cento." },
        { w: "投资", r: "tóuzī", t: "investir; investimento", ex: "他在这家公司投资了很多钱。", exr: "Tā zài zhè jiā gōngsī tóuzī le hěn duō qián.", ext: "Ele investiu muito dinheiro nesta empresa." },
        { w: "市场", r: "shìchǎng", t: "mercado", ex: "这种产品在市场上很受欢迎。", exr: "Zhè zhǒng chǎnpǐn zài shìchǎng shang hěn shòu huānyíng.", ext: "Este tipo de produto faz muito sucesso no mercado." },
        { w: "客户", r: "kèhù", t: "cliente", ex: "我下午要见一个重要客户。", exr: "Wǒ xiàwǔ yào jiàn yī gè zhòngyào kèhù.", ext: "À tarde vou me reunir com um cliente importante." },
        { w: "合作", r: "hézuò", t: "cooperar; parceria", ex: "希望我们合作愉快。", exr: "Xīwàng wǒmen hézuò yúkuài.", ext: "Espero que tenhamos uma boa parceria." },
        { w: "签", r: "qiān", t: "assinar", ex: "请在这里签字。", exr: "Qǐng zài zhèlǐ qiānzì.", ext: "Assine aqui, por favor." },
        { w: "风险", r: "fēngxiǎn", t: "risco", ex: "投资股票有风险。", exr: "Tóuzī gǔpiào yǒu fēngxiǎn.", ext: "Investir em ações tem risco." },
        { w: "成本", r: "chéngběn", t: "custo", ex: "我们必须降低成本。", exr: "Wǒmen bìxū jiàngdī chéngběn.", ext: "Precisamos reduzir os custos." },
        { w: "贸易", r: "màoyì", t: "comércio (entre países, empresas)", ex: "中巴两国的贸易发展很快。", exr: "Zhōng Bā liǎng guó de màoyì fāzhǎn hěn kuài.", ext: "O comércio entre a China e o Brasil cresce rapidamente." },
        { w: "股票", r: "gǔpiào", t: "ação (da bolsa)", ex: "他买了一些科技公司的股票。", exr: "Tā mǎi le yīxiē kējì gōngsī de gǔpiào.", ext: "Ele comprou ações de empresas de tecnologia." },
        { w: "企业", r: "qǐyè", t: "empresa, empreendimento", ex: "这是一家国有企业。", exr: "Zhè shì yī jiā guóyǒu qǐyè.", ext: "Esta é uma empresa estatal." },
        { w: "报价", r: "bàojià", t: "cotação, orçamento; cotar", ex: "请把报价发给我。", exr: "Qǐng bǎ bàojià fā gěi wǒ.", ext: "Por favor, envie-me a cotação." }
      ],
      grammar: [
        { title: "以 A 为 B (tomar A como B)",
          explain: "以…为… é uma estrutura de origem clássica muito usada em textos formais e de negócios: 以客户为中心 (ter o cliente como centro), 以质量为主 (priorizar a qualidade), 以北京时间为准 (vale o horário de Pequim). Aqui 以 equivale a 把 / 拿 e 为 (wéi, 2º tom) equivale a 当作 / 作为. O B costuma ser 中心, 主, 基础, 目标, 准, 例. Cuidado com a leitura: neste uso é wéi; wèi, no 4º tom, é o 为 de 'para, por'.",
          examples: [
            { s: "我们公司以客户为中心。", r: "Wǒmen gōngsī yǐ kèhù wéi zhōngxīn.", t: "Nossa empresa tem o cliente como centro." },
            { s: "这家企业以出口为主。", r: "Zhè jiā qǐyè yǐ chūkǒu wéi zhǔ.", t: "Esta empresa trabalha principalmente com exportação." },
            { s: "价格以合同为准。", r: "Jiàgé yǐ hétong wéi zhǔn.", t: "Quanto ao preço, prevalece o contrato." },
            { s: "以去年为例,利润增长了一倍。", r: "Yǐ qùnián wéi lì, lìrùn zēngzhǎng le yī bèi.", t: "Tomando o ano passado como exemplo, o lucro dobrou." }
          ]
        },
        { title: "Delimitar o assunto: 就…而言, 在…方面, 至于",
          explain: "就 + tema + 而言 (ou 来说) significa 'no que diz respeito a' e restringe o alcance da afirmação: 就价格而言. 在…方面 / 上 indica o aspecto considerado: 在技术方面 (no aspecto técnico). 至于 introduz um NOVO tópico relacionado, 'quanto a', depois de se ter falado de outro; por isso não abre um texto. Em negociações, esses recortes permitem concordar em um ponto e discordar em outro sem confronto direto.",
          examples: [
            { s: "就质量而言,这个产品没有问题。", r: "Jiù zhìliàng ér yán, zhège chǎnpǐn méiyǒu wèntí.", t: "No que diz respeito à qualidade, este produto não tem problema." },
            { s: "在价格方面,我们还可以再谈。", r: "Zài jiàgé fāngmiàn, wǒmen hái kěyǐ zài tán.", t: "Quanto ao preço, ainda podemos conversar." },
            { s: "合同明天签,至于付款方式,以后再商量。", r: "Hétong míngtiān qiān, zhìyú fùkuǎn fāngshì, yǐhòu zài shāngliang.", t: "O contrato se assina amanhã; quanto à forma de pagamento, combinamos depois." },
            { s: "就目前的市场而言,风险比较大。", r: "Jiù mùqián de shìchǎng ér yán, fēngxiǎn bǐjiào dà.", t: "Considerando o mercado atual, o risco é relativamente alto." }
          ]
        }
      ],
      phrases: [
        { s: "合作愉快!", r: "Hézuò yúkuài!", t: "A uma boa parceria!" },
        { s: "价格还能再优惠一点儿吗?", r: "Jiàgé hái néng zài yōuhuì yīdiǎnr ma?", t: "Dá para melhorar um pouco mais o preço?" },
        { s: "这是我们的最低报价。", r: "Zhè shì wǒmen de zuì dī bàojià.", t: "Esta é a nossa menor cotação." },
        { s: "我们需要再考虑一下。", r: "Wǒmen xūyào zài kǎolǜ yīxià.", t: "Precisamos pensar mais um pouco." },
        { s: "请多多关照。", r: "Qǐng duōduō guānzhào.", t: "Conto com a sua atenção. (fórmula de cortesia)" },
        { s: "那就这么定了。", r: "Nà jiù zhème dìng le.", t: "Então está combinado." }
      ],
      quiz: [
        { q: "Complete: 我们公司以客户___中心。", options: ["是", "为", "把", "作"], a: 1, why: "A estrutura fixa é 以 A 为 B." },
        { q: "Em 以质量为主, como se lê 为?", options: ["wèi", "wěi", "wéi", "wēi"], a: 2, why: "No sentido de 'tomar como', 为 se lê wéi (2º tom)." },
        { q: "Complete: ___价格而言,我们还可以再谈。", options: ["就", "把", "被", "连"], a: 0, why: "就…而言: no que diz respeito a…" },
        { q: "Qual expressão introduz um novo tópico relacionado ('quanto a')?", options: ["由于", "于是", "以及", "至于"], a: 3, why: "至于 muda para um novo tópico ligado ao anterior." },
        { q: "O que significa 利润?", options: ["custo", "lucro", "risco", "cotação"], a: 1, why: "利润 (lìrùn) é lucro; custo é 成本." },
        { q: "Qual é o classificador usual de 企业 e 公司?", options: ["个只", "条", "家", "本"], a: 2, why: "Empresas, lojas e restaurantes usam 家 (jiā)." }
      ]
    },
    {
      id: "zh-c1-5",
      title: "Temas abstratos",
      desc: "Discutir valores, ideias e conceitos e definir termos com 所谓 e 之所以…是因为.",
      vocab: [
        { w: "价值", r: "jiàzhí", t: "valor", ex: "这本书很有价值。", exr: "Zhè běn shū hěn yǒu jiàzhí.", ext: "Este livro tem muito valor." },
        { w: "观念", r: "guānniàn", t: "concepção, mentalidade", ex: "年轻人的观念跟父母不同。", exr: "Niánqīngrén de guānniàn gēn fùmǔ bùtóng.", ext: "A mentalidade dos jovens é diferente da dos pais." },
        { w: "意义", r: "yìyì", t: "significado, sentido", ex: "这项工作很有意义。", exr: "Zhè xiàng gōngzuò hěn yǒu yìyì.", ext: "Este trabalho tem muito sentido." },
        { w: "自由", r: "zìyóu", t: "liberdade; livre", ex: "每个人都有选择的自由。", exr: "Měi gè rén dōu yǒu xuǎnzé de zìyóu.", ext: "Todos têm liberdade de escolha." },
        { w: "命运", r: "mìngyùn", t: "destino", ex: "知识可以改变命运。", exr: "Zhīshi kěyǐ gǎibiàn mìngyùn.", ext: "O conhecimento pode mudar o destino." },
        { w: "本质", r: "běnzhì", t: "essência, natureza", ex: "我们要看到问题的本质。", exr: "Wǒmen yào kàndào wèntí de běnzhì.", ext: "Precisamos enxergar a essência do problema." },
        { w: "现象", r: "xiànxiàng", t: "fenômeno", ex: "这是一种普遍的社会现象。", exr: "Zhè shì yī zhǒng pǔbiàn de shèhuì xiànxiàng.", ext: "Este é um fenômeno social generalizado." },
        { w: "概念", r: "gàiniàn", t: "conceito", ex: "这两个概念容易混淆。", exr: "Zhè liǎng gè gàiniàn róngyì hùnxiáo.", ext: "Estes dois conceitos se confundem facilmente." },
        { w: "道德", r: "dàodé", t: "moral, ética", ex: "这种行为不道德。", exr: "Zhè zhǒng xíngwéi bù dàodé.", ext: "Este tipo de conduta é imoral." },
        { w: "精神", r: "jīngshén", t: "espírito, mente", ex: "我们要学习他的奋斗精神。", exr: "Wǒmen yào xuéxí tā de fèndòu jīngshén.", ext: "Devemos aprender com o espírito de luta dele." },
        { w: "理想", r: "lǐxiǎng", t: "ideal, sonho; ideal (adj.)", ex: "他的理想是当医生。", exr: "Tā de lǐxiǎng shì dāng yīshēng.", ext: "O sonho dele é ser médico." },
        { w: "现实", r: "xiànshí", t: "realidade; realista", ex: "理想和现实有差距。", exr: "Lǐxiǎng hé xiànshí yǒu chājù.", ext: "Há distância entre o ideal e a realidade." },
        { w: "逻辑", r: "luóji", t: "lógica", ex: "你的话不合逻辑。", exr: "Nǐ de huà bù hé luóji.", ext: "O que você diz não tem lógica." },
        { w: "智慧", r: "zhìhuì", t: "sabedoria", ex: "这些故事充满了智慧。", exr: "Zhèxiē gùshi chōngmǎn le zhìhuì.", ext: "Estas histórias são cheias de sabedoria." }
      ],
      grammar: [
        { title: "所谓… (o chamado…, aquilo que se chama de…)",
          explain: "所谓 vem antes de um termo para defini-lo ou para questioná-lo. Na definição, o padrão é 所谓 X,(就)是指… / 就是…: 所谓成功,就是实现自己的目标. Com tom irônico, indica que quem fala não aceita o rótulo, como as nossas aspas: 他所谓的'朋友' (os tais 'amigos' dele). Nesse uso costuma vir 的 depois de 所谓. Não confunda com 无所谓 (tanto faz, não me importa).",
          examples: [
            { s: "所谓幸福,就是做自己喜欢的事。", r: "Suǒwèi xìngfú, jiù shì zuò zìjǐ xǐhuan de shì.", t: "A chamada felicidade é fazer aquilo de que se gosta." },
            { s: "所谓'代沟',是指两代人观念上的差异。", r: "Suǒwèi 'dàigōu', shì zhǐ liǎng dài rén guānniàn shang de chāyì.", t: "O chamado 'conflito de gerações' refere-se às diferenças de mentalidade entre duas gerações." },
            { s: "他所谓的自由,其实是不负责任。", r: "Tā suǒwèi de zìyóu, qíshí shì bù fù zérèn.", t: "A tal 'liberdade' dele é, na verdade, irresponsabilidade." }
          ]
        },
        { title: "之所以…是因为… (se… é porque…)",
          explain: "Esta estrutura inverte a ordem normal de causa e efeito para destacar a CAUSA: primeiro vem o resultado, com 之所以 depois do sujeito, e depois a explicação, com 是因为 (ou 是由于). Compare: 因为他努力,所以成功了 (neutro) e 他之所以成功,是因为他努力 (foco no motivo). É típica de textos argumentativos e de respostas a 'por quê?'. Os erros comuns são colocar 之所以 antes do sujeito e esquecer o 是 antes de 因为.",
          examples: [
            { s: "他之所以成功,是因为他从不放弃。", r: "Tā zhīsuǒyǐ chénggōng, shì yīnwèi tā cóng bù fàngqì.", t: "Se ele teve sucesso, é porque nunca desiste." },
            { s: "我之所以选择这份工作,是因为它有意义。", r: "Wǒ zhīsuǒyǐ xuǎnzé zhè fèn gōngzuò, shì yīnwèi tā yǒu yìyì.", t: "Se escolhi este emprego, foi porque ele tem sentido." },
            { s: "这种现象之所以普遍,是由于竞争太激烈。", r: "Zhè zhǒng xiànxiàng zhīsuǒyǐ pǔbiàn, shì yóuyú jìngzhēng tài jīliè.", t: "Se este fenômeno é tão comum, é devido à concorrência acirrada demais." }
          ]
        }
      ],
      phrases: [
        { s: "从某种意义上说……", r: "Cóng mǒu zhǒng yìyì shang shuō……", t: "Em certo sentido…" },
        { s: "理想很丰满,现实很骨感。", r: "Lǐxiǎng hěn fēngmǎn, xiànshí hěn gǔgǎn.", t: "O ideal é farto, a realidade é magra. (dito popular)" },
        { s: "我无所谓。", r: "Wǒ wúsuǒwèi.", t: "Para mim tanto faz." },
        { s: "这不合逻辑。", r: "Zhè bù hé luóji.", t: "Isso não tem lógica." },
        { s: "归根到底……", r: "Guī gēn dào dǐ……", t: "No fim das contas…" },
        { s: "换句话说……", r: "Huàn jù huà shuō……", t: "Em outras palavras…" }
      ],
      quiz: [
        { q: "Complete: 他___成功,是因为他努力。", options: ["所谓", "之所以", "无所谓", "所以之"], a: 1, why: "之所以 (resultado) faz par com 是因为 (causa)." },
        { q: "Qual frase está correta?", options: ["之所以他成功,因为他努力。", "他之所以成功,因为是他努力。", "他之所以成功,是因为他努力。", "他所以之成功,是因为他努力。"], a: 2, why: "Sujeito + 之所以 + resultado, 是因为 + causa." },
        { q: "O que 所谓的 sugere em 他所谓的'朋友'?", options: ["Quem fala não aceita o rótulo.", "São amigos de verdade.", "São amigos antigos.", "Ele não tem amigos."], a: 0, why: "所谓的 pode ter tom irônico, como aspas." },
        { q: "O que significa 无所谓?", options: ["o chamado", "sem dúvida", "sem sentido", "tanto faz"], a: 3, why: "无所谓 expressa indiferença." },
        { q: "O que significa 本质?", options: ["fenômeno", "essência", "conceito", "destino"], a: 1, why: "本质 (běnzhì) é essência; fenômeno é 现象." },
        { q: "Complete: 所谓成功,___实现自己的目标。", options: ["之所以", "是因为", "就是", "何况"], a: 2, why: "Na definição: 所谓 X,就是…" }
      ]
    },
    {
      id: "zh-c1-6",
      title: "Quase-sinônimos e nuances",
      desc: "Distinguir pares de advérbios parecidos, como 往往 e 常常, 刚 e 刚才, 毕竟 e 到底.",
      vocab: [
        { w: "往往", r: "wǎngwǎng", t: "costuma, em geral (regularidade observada)", ex: "周末他往往睡到中午。", exr: "Zhōumò tā wǎngwǎng shuì dào zhōngwǔ.", ext: "No fim de semana ele costuma dormir até o meio-dia." },
        { w: "常常", r: "chángcháng", t: "frequentemente", ex: "我们常常一起吃午饭。", exr: "Wǒmen chángcháng yīqǐ chī wǔfàn.", ext: "Nós almoçamos juntos com frequência." },
        { w: "忽然", r: "hūrán", t: "subitamente (só advérbio)", ex: "灯忽然灭了。", exr: "Dēng hūrán miè le.", ext: "A luz se apagou subitamente." },
        { w: "刚才", r: "gāngcái", t: "agora há pouco (substantivo de tempo)", ex: "刚才谁来过电话?", exr: "Gāngcái shéi lái guo diànhuà?", ext: "Quem telefonou agora há pouco?" },
        { w: "刚刚", r: "gānggāng", t: "acabar de; por pouco (advérbio)", ex: "我刚刚到家。", exr: "Wǒ gānggāng dào jiā.", ext: "Acabei de chegar em casa." },
        { w: "的确", r: "díquè", t: "de fato, realmente", ex: "这个办法的确不错。", exr: "Zhège bànfǎ díquè bùcuò.", ext: "Esta solução é de fato boa." },
        { w: "毕竟", r: "bìjìng", t: "afinal de contas", ex: "别怪他,他毕竟还是个孩子。", exr: "Bié guài tā, tā bìjìng háishi gè háizi.", ext: "Não o culpe; afinal, ele ainda é uma criança." },
        { w: "到底", r: "dàodǐ", t: "afinal (em perguntas insistentes); até o fim", ex: "你到底去不去?", exr: "Nǐ dàodǐ qù bu qù?", ext: "Afinal, você vai ou não vai?" },
        { w: "难免", r: "nánmiǎn", t: "é inevitável que, é difícil evitar", ex: "刚开始工作,难免会出错。", exr: "Gāng kāishǐ gōngzuò, nánmiǎn huì chūcuò.", ext: "No começo do trabalho, é inevitável cometer erros." },
        { w: "未必", r: "wèibì", t: "não necessariamente", ex: "贵的东西未必好。", exr: "Guì de dōngxi wèibì hǎo.", ext: "O que é caro não é necessariamente bom." },
        { w: "曾经", r: "céngjīng", t: "outrora, já (no passado)", ex: "我曾经在上海工作过两年。", exr: "Wǒ céngjīng zài Shànghǎi gōngzuò guo liǎng nián.", ext: "Já trabalhei dois anos em Xangai." },
        { w: "再三", r: "zàisān", t: "repetidas vezes, insistentemente", ex: "我考虑再三,决定不去了。", exr: "Wǒ kǎolǜ zàisān, juédìng bù qù le.", ext: "Pensei e repensei e decidi não ir." },
        { w: "偶尔", r: "ǒu'ěr", t: "de vez em quando", ex: "我偶尔也喝点儿酒。", exr: "Wǒ ǒu'ěr yě hē diǎnr jiǔ.", ext: "De vez em quando eu também bebo um pouco." },
        { w: "始终", r: "shǐzhōng", t: "do começo ao fim, sempre", ex: "他始终没有改变主意。", exr: "Tā shǐzhōng méiyǒu gǎibiàn zhǔyi.", ext: "Ele nunca mudou de ideia." }
      ],
      grammar: [
        { title: "往往 e 常常; 刚 / 刚刚 e 刚才",
          explain: "常常 indica apenas frequência e serve para passado, futuro e desejos: 以后请常常来. 往往 resume uma regularidade observada, em geral ligada a uma condição, e não se usa para o futuro nem para planos: 以后请往往来 está errado. 刚 e 刚刚 são advérbios, vêm depois do sujeito e indicam que a ação acabou de ocorrer; aceitam duração depois do verbo (刚来三天) e não se negam diretamente. 刚才 é substantivo de tempo ('agora há pouco'), pode vir antes do sujeito e aceita negação: 刚才我没看见.",
          examples: [
            { s: "压力大的时候,人往往容易生病。", r: "Yālì dà de shíhou, rén wǎngwǎng róngyì shēngbìng.", t: "Quando a pressão é grande, as pessoas costumam adoecer com facilidade." },
            { s: "希望你以后常常来看我们。", r: "Xīwàng nǐ yǐhòu chángcháng lái kàn wǒmen.", t: "Espero que no futuro você venha nos ver com frequência." },
            { s: "他刚来中国三个月。", r: "Tā gāng lái Zhōngguó sān gè yuè.", t: "Ele chegou à China há apenas três meses." },
            { s: "刚才你为什么不说?", r: "Gāngcái nǐ wèi shénme bù shuō?", t: "Por que você não disse agora há pouco?" }
          ]
        },
        { title: "毕竟, 到底 e 究竟; 突然 e 忽然",
          explain: "到底 e 究竟 em perguntas cobram a resposta final ('afinal…?') e só aparecem em perguntas com palavra interrogativa ou forma afirmativo-negativa, nunca com 吗. 毕竟 não é usado em perguntas: aponta o fato essencial que justifica algo ('afinal de contas'). Em afirmações, 到底 pode ainda significar 'por fim' ou 'até o fim' (坚持到底). Já 突然 é adjetivo e advérbio (很突然, 突然的消息), enquanto 忽然 é só advérbio: 这件事很忽然 está errado.",
          examples: [
            { s: "你到底想说什么?", r: "Nǐ dàodǐ xiǎng shuō shénme?", t: "Afinal, o que você quer dizer?" },
            { s: "他毕竟是专家,看问题比我们深。", r: "Tā bìjìng shì zhuānjiā, kàn wèntí bǐ wǒmen shēn.", t: "Afinal, ele é especialista; enxerga os problemas com mais profundidade que nós." },
            { s: "这个消息来得太突然了。", r: "Zhège xiāoxi lái de tài tūrán le.", t: "Esta notícia veio de forma repentina demais." },
            { s: "我们一定要坚持到底。", r: "Wǒmen yīdìng yào jiānchí dàodǐ.", t: "Temos de persistir até o fim." }
          ]
        }
      ],
      phrases: [
        { s: "到底怎么回事?", r: "Dàodǐ zěnme huí shì?", t: "Afinal, o que está acontecendo?" },
        { s: "那倒未必。", r: "Nà dào wèibì.", t: "Não necessariamente." },
        { s: "这也是难免的。", r: "Zhè yě shì nánmiǎn de.", t: "Isso também é inevitável." },
        { s: "的确如此。", r: "Díquè rúcǐ.", t: "De fato, é assim." },
        { s: "我刚到,你呢?", r: "Wǒ gāng dào, nǐ ne?", t: "Acabei de chegar, e você?" },
        { s: "毕竟是一家人嘛。", r: "Bìjìng shì yī jiā rén ma.", t: "Afinal, somos da mesma família." }
      ],
      quiz: [
        { q: "Complete: 以后请___来玩儿。", options: ["往往", "常常", "曾经", "刚才"], a: 1, why: "往往 não se usa para o futuro; 常常 sim." },
        { q: "Qual frase está correta?", options: ["你到底去吗?", "你毕竟去不去?", "你到底去不去?", "你毕竟去吗?"], a: 2, why: "到底 pede pergunta afirmativo-negativa ou com palavra interrogativa, sem 吗." },
        { q: "Complete: 这件事很___。", options: ["突然", "忽然", "往往", "偶尔"], a: 0, why: "Só 突然 funciona como adjetivo." },
        { q: "Complete: ___我没看见你。", options: ["刚", "刚刚地", "始终地", "刚才"], a: 3, why: "刚才 é substantivo de tempo, pode abrir a frase e aceita negação." },
        { q: "O que significa 未必?", options: ["inevitavelmente", "não necessariamente", "de fato", "outrora"], a: 1, why: "未必 equivale a 不一定." },
        { q: "Complete: 别怪他,他___还是个孩子。", options: ["到底吗", "再三", "毕竟", "偶尔"], a: 2, why: "毕竟 aponta o fato essencial que justifica a tolerância." }
      ]
    }
  ]
};
