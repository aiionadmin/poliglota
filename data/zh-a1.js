window.COURSE_DATA = window.COURSE_DATA || {};
window.COURSE_DATA.zh = window.COURSE_DATA.zh || {};
window.COURSE_DATA.zh.A1 = {
  title: "Iniciante (HSK 1)",
  goal: "Ao terminar, você consegue se apresentar, fazer perguntas simples, dizer números, horas e datas, falar da família, pedir comida e dizer onde as coisas estão.",
  units: [
    {
      id: "zh-a1-1",
      title: "Saudações e apresentações",
      desc: "Os tons, os pronomes e as primeiras frases para cumprimentar e dizer seu nome.",
      vocab: [
        { w: "你好", r: "nǐ hǎo", t: "olá", ex: "你好,我叫安娜。", exr: "Nǐ hǎo, wǒ jiào Ānnà.", ext: "Olá, eu me chamo Ana." },
        { w: "您", r: "nín", t: "o senhor / a senhora (você, formal)", ex: "您好,王老师!", exr: "Nín hǎo, Wáng lǎoshī!", ext: "Olá, professor Wang!" },
        { w: "我", r: "wǒ", t: "eu", ex: "我是学生。", exr: "Wǒ shì xuésheng.", ext: "Eu sou estudante." },
        { w: "你", r: "nǐ", t: "você", ex: "你是老师吗?", exr: "Nǐ shì lǎoshī ma?", ext: "Você é professor?" },
        { w: "他", r: "tā", t: "ele", ex: "他叫大卫。", exr: "Tā jiào Dàwèi.", ext: "Ele se chama Davi." },
        { w: "她", r: "tā", t: "ela", ex: "她是老师。", exr: "Tā shì lǎoshī.", ext: "Ela é professora." },
        { w: "我们", r: "wǒmen", t: "nós", ex: "我们是学生。", exr: "Wǒmen shì xuésheng.", ext: "Nós somos estudantes." },
        { w: "叫", r: "jiào", t: "chamar-se", ex: "我叫保罗。", exr: "Wǒ jiào Bǎoluó.", ext: "Eu me chamo Paulo." },
        { w: "名字", r: "míngzi", t: "nome", ex: "你叫什么名字?", exr: "Nǐ jiào shénme míngzi?", ext: "Qual é o seu nome?" },
        { w: "老师", r: "lǎoshī", t: "professor(a)", ex: "老师好!", exr: "Lǎoshī hǎo!", ext: "Olá, professor(a)!" },
        { w: "学生", r: "xuésheng", t: "estudante, aluno", ex: "他是学生。", exr: "Tā shì xuésheng.", ext: "Ele é estudante." },
        { w: "谢谢", r: "xièxie", t: "obrigado(a)", ex: "谢谢你!", exr: "Xièxie nǐ!", ext: "Obrigado a você!" },
        { w: "再见", r: "zàijiàn", t: "tchau, até logo", ex: "老师,再见!", exr: "Lǎoshī, zàijiàn!", ext: "Tchau, professor!" },
        { w: "对不起", r: "duìbuqǐ", t: "desculpe", ex: "对不起,我不是老师。", exr: "Duìbuqǐ, wǒ bù shì lǎoshī.", ext: "Desculpe, eu não sou professor." }
      ],
      grammar: [
        { title: "Os tons: a melodia de cada sílaba",
          explain: "Cada sílaba do mandarim tem um tom, e o tom muda o significado: mā (mãe), má (cânhamo), mǎ (cavalo), mà (xingar). São quatro tons mais um tom neutro, leve e curto, como o 'ma' de 妈妈 (māma). Quando dois terceiros tons aparecem juntos, o primeiro é pronunciado como segundo tom: 你好 se escreve nǐ hǎo, mas se fala 'ní hǎo'. O erro típico de brasileiros é usar a entonação de pergunta do português, subindo a voz no fim da frase e trocando o tom da última sílaba.",
          examples: [
            { s: "妈妈", r: "māma", t: "mamãe (1º tom + tom neutro)" },
            { s: "你好", r: "nǐ hǎo", t: "olá (dois terceiros tons: fala-se 'ní hǎo')" },
            { s: "谢谢", r: "xièxie", t: "obrigado (4º tom + tom neutro)" },
            { s: "老师", r: "lǎoshī", t: "professor (3º tom + 1º tom)" }
          ]
        },
        { title: "Frases com 是 (shì) e 叫 (jiào)",
          explain: "是 liga o sujeito a um substantivo: A 是 B (A é B). O verbo não muda conforme a pessoa nem o tempo: 我是, 你是, 他是 usam sempre a mesma forma. Para dizer o nome, use 叫: 我叫安娜. Atenção: 是 não é usado antes de adjetivos; 'eu estou feliz' não leva 是. A negação é sempre com 不: 不是.",
          examples: [
            { s: "我是学生。", r: "Wǒ shì xuésheng.", t: "Eu sou estudante." },
            { s: "她是我们的老师。", r: "Tā shì wǒmen de lǎoshī.", t: "Ela é a nossa professora." },
            { s: "我叫玛丽亚。", r: "Wǒ jiào Mǎlìyà.", t: "Eu me chamo Maria." },
            { s: "他不是老师。", r: "Tā bù shì lǎoshī.", t: "Ele não é professor." }
          ]
        }
      ],
      phrases: [
        { s: "你好!", r: "Nǐ hǎo!", t: "Olá!" },
        { s: "你叫什么名字?", r: "Nǐ jiào shénme míngzi?", t: "Como você se chama?" },
        { s: "很高兴认识你。", r: "Hěn gāoxìng rènshi nǐ.", t: "Muito prazer em conhecer você." },
        { s: "不客气。", r: "Bù kèqi.", t: "De nada." },
        { s: "没关系。", r: "Méi guānxi.", t: "Não tem problema." },
        { s: "明天见!", r: "Míngtiān jiàn!", t: "Até amanhã!" }
      ],
      quiz: [
        { q: "Complete: 我___学生。", options: ["叫", "是", "好", "您"], a: 1, why: "是 liga o sujeito a um substantivo: 'eu sou estudante'." },
        { q: "Como se diz 'obrigado' em mandarim?", options: ["再见", "对不起", "谢谢", "你好"], a: 2, why: "谢谢 (xièxie) significa obrigado." },
        { q: "Qual é o pinyin correto de 老师?", options: ["lǎoshī", "láoshì", "lāoshí", "làoshǐ"], a: 0, why: "老 é 3º tom (lǎo) e 师 é 1º tom (shī)." },
        { q: "Complete: 我___保罗。(Eu me chamo Paulo.)", options: ["你", "他", "好", "叫"], a: 3, why: "叫 é o verbo usado para dizer o nome." },
        { q: "Qual palavra é a forma respeitosa de 'você'?", options: ["他", "您", "她", "我们"], a: 1, why: "您 (nín) é a forma de respeito de 你." },
        { q: "Na fala, como se pronuncia 你好 (nǐ hǎo)?", options: ["ní hǎo", "nǐ háo", "nì hǎo", "nī hǎo"], a: 0, why: "Dois terceiros tons seguidos: o primeiro vira segundo tom." }
      ]
    },
    {
      id: "zh-a1-2",
      title: "Perguntas, países e negação",
      desc: "Perguntar com 吗 e com palavras interrogativas, dizer a nacionalidade e negar com 不.",
      vocab: [
        { w: "是", r: "shì", t: "ser", ex: "我是巴西人。", exr: "Wǒ shì Bāxī rén.", ext: "Eu sou brasileiro." },
        { w: "不", r: "bù", t: "não", ex: "我不是中国人。", exr: "Wǒ bù shì Zhōngguó rén.", ext: "Eu não sou chinês." },
        { w: "中国", r: "Zhōngguó", t: "China", ex: "他是中国人。", exr: "Tā shì Zhōngguó rén.", ext: "Ele é chinês." },
        { w: "巴西", r: "Bāxī", t: "Brasil", ex: "巴西很大。", exr: "Bāxī hěn dà.", ext: "O Brasil é grande." },
        { w: "人", r: "rén", t: "pessoa", ex: "你是哪国人?", exr: "Nǐ shì nǎ guó rén?", ext: "De que país você é?" },
        { w: "朋友", r: "péngyou", t: "amigo(a)", ex: "她是我的朋友。", exr: "Tā shì wǒ de péngyou.", ext: "Ela é minha amiga." },
        { w: "什么", r: "shénme", t: "o quê, qual", ex: "这是什么?", exr: "Zhè shì shénme?", ext: "O que é isto?" },
        { w: "谁", r: "shéi", t: "quem", ex: "他是谁?", exr: "Tā shì shéi?", ext: "Quem é ele?" },
        { w: "哪", r: "nǎ", t: "qual", ex: "你是哪国人?", exr: "Nǐ shì nǎ guó rén?", ext: "Você é de qual país?" },
        { w: "认识", r: "rènshi", t: "conhecer (alguém)", ex: "我认识他。", exr: "Wǒ rènshi tā.", ext: "Eu o conheço." },
        { w: "高兴", r: "gāoxìng", t: "contente, feliz", ex: "我很高兴。", exr: "Wǒ hěn gāoxìng.", ext: "Estou contente." },
        { w: "很", r: "hěn", t: "muito", ex: "老师很好。", exr: "Lǎoshī hěn hǎo.", ext: "O professor é (muito) bom." },
        { w: "也", r: "yě", t: "também", ex: "我也是学生。", exr: "Wǒ yě shì xuésheng.", ext: "Eu também sou estudante." },
        { w: "都", r: "dōu", t: "todos, ambos", ex: "我们都是巴西人。", exr: "Wǒmen dōu shì Bāxī rén.", ext: "Todos nós somos brasileiros." }
      ],
      grammar: [
        { title: "Perguntas com 吗 (ma) e palavras interrogativas",
          explain: "Para fazer uma pergunta de sim ou não, basta colocar 吗 no fim da frase afirmativa, sem mudar a ordem das palavras: 你是学生。 → 你是学生吗? Com palavras interrogativas (什么, 谁, 哪), a palavra fica no mesmo lugar onde estaria a resposta e NÃO se usa 吗: 他是谁? (literalmente 'ele é quem?'). O erro típico de brasileiros é levar a palavra interrogativa para o começo da frase ou colocar 吗 junto com 什么 ou 谁.",
          examples: [
            { s: "你是巴西人吗?", r: "Nǐ shì Bāxī rén ma?", t: "Você é brasileiro?" },
            { s: "她是谁?", r: "Tā shì shéi?", t: "Quem é ela?" },
            { s: "你叫什么名字?", r: "Nǐ jiào shénme míngzi?", t: "Qual é o seu nome?" },
            { s: "你是哪国人?", r: "Nǐ shì nǎ guó rén?", t: "De que país você é?" }
          ]
        },
        { title: "Negação com 不 e os advérbios 也, 都, 很",
          explain: "不 vem sempre antes do verbo ou do adjetivo: 不是, 不好, 不高兴. Os advérbios 也 (também), 都 (todos) e 很 (muito) também ficam antes do verbo ou adjetivo, nunca no fim da frase como em português; a ordem é 也 + 都 + 不/很. Com adjetivos não se usa 是: diz-se 我很高兴, e não 我是高兴; nesse caso 很 quase não tem o peso de 'muito', só liga o sujeito ao adjetivo. Na fala, 不 passa a 2º tom antes de um 4º tom (bú shì), embora o dicionário registre bù.",
          examples: [
            { s: "我不是老师。", r: "Wǒ bù shì lǎoshī.", t: "Eu não sou professor." },
            { s: "他也是中国人。", r: "Tā yě shì Zhōngguó rén.", t: "Ele também é chinês." },
            { s: "我们都很高兴。", r: "Wǒmen dōu hěn gāoxìng.", t: "Todos nós estamos contentes." },
            { s: "他们也都不是学生。", r: "Tāmen yě dōu bù shì xuésheng.", t: "Eles também não são estudantes (nenhum deles)." }
          ]
        }
      ],
      phrases: [
        { s: "你是哪国人?", r: "Nǐ shì nǎ guó rén?", t: "De que país você é?" },
        { s: "我是巴西人。", r: "Wǒ shì Bāxī rén.", t: "Eu sou brasileiro(a)." },
        { s: "这是我的朋友。", r: "Zhè shì wǒ de péngyou.", t: "Este é meu amigo." },
        { s: "你好吗?", r: "Nǐ hǎo ma?", t: "Como vai você?" },
        { s: "我很好,你呢?", r: "Wǒ hěn hǎo, nǐ ne?", t: "Estou bem, e você?" },
        { s: "认识你很高兴。", r: "Rènshi nǐ hěn gāoxìng.", t: "Prazer em conhecer você." }
      ],
      quiz: [
        { q: "Transforme em pergunta: 你是中国人___?", options: ["不", "也", "吗", "很"], a: 2, why: "吗 no fim da frase forma perguntas de sim ou não." },
        { q: "Qual frase está correta?", options: ["我也是学生。", "我是也学生。", "我是学生也。", "也我是学生。"], a: 0, why: "也 vem antes do verbo." },
        { q: "Complete: 他是___?(Quem é ele?)", options: ["什么", "哪", "吗", "谁"], a: 3, why: "谁 (shéi) significa 'quem' e fica no lugar da resposta." },
        { q: "Qual frase está correta para 'Estou contente'?", options: ["我是高兴。", "我很高兴。", "我高兴很。", "很我高兴。"], a: 1, why: "Adjetivos não usam 是; usa-se 很 antes do adjetivo." },
        { q: "O que significa 朋友?", options: ["professor", "pessoa", "amigo", "país"], a: 2, why: "朋友 (péngyou) é amigo." },
        { q: "Qual pergunta está correta?", options: ["你叫什么名字吗?", "什么你叫名字?", "你什么叫名字?", "你叫什么名字?"], a: 3, why: "Com 什么 não se usa 吗, e a palavra interrogativa fica no lugar da resposta." }
      ]
    },
    {
      id: "zh-a1-3",
      title: "Números e classificadores",
      desc: "Contar, perguntar quantidades, idade e preço usando classificadores como 个.",
      vocab: [
        { w: "一", r: "yī", t: "um", ex: "我有一个朋友。", exr: "Wǒ yǒu yī gè péngyou.", ext: "Eu tenho um amigo." },
        { w: "二", r: "èr", t: "dois (ao contar)", ex: "一、二、三!", exr: "Yī, èr, sān!", ext: "Um, dois, três!" },
        { w: "三", r: "sān", t: "três", ex: "我有三本书。", exr: "Wǒ yǒu sān běn shū.", ext: "Eu tenho três livros." },
        { w: "十", r: "shí", t: "dez", ex: "他有十块钱。", exr: "Tā yǒu shí kuài qián.", ext: "Ele tem dez yuans." },
        { w: "几", r: "jǐ", t: "quantos (número pequeno)", ex: "你有几个朋友?", exr: "Nǐ yǒu jǐ gè péngyou?", ext: "Quantos amigos você tem?" },
        { w: "多少", r: "duōshao", t: "quanto, quantos", ex: "这个多少钱?", exr: "Zhège duōshao qián?", ext: "Quanto custa isto?" },
        { w: "个", r: "gè", t: "classificador geral", ex: "三个人", exr: "sān gè rén", ext: "três pessoas" },
        { w: "两", r: "liǎng", t: "dois (antes de classificador)", ex: "我有两个老师。", exr: "Wǒ yǒu liǎng gè lǎoshī.", ext: "Eu tenho dois professores." },
        { w: "本", r: "běn", t: "classificador de livros", ex: "这本书很好。", exr: "Zhè běn shū hěn hǎo.", ext: "Este livro é muito bom." },
        { w: "书", r: "shū", t: "livro", ex: "这是我的书。", exr: "Zhè shì wǒ de shū.", ext: "Este é o meu livro." },
        { w: "钱", r: "qián", t: "dinheiro", ex: "我没有钱。", exr: "Wǒ méiyǒu qián.", ext: "Eu não tenho dinheiro." },
        { w: "块", r: "kuài", t: "yuan (moeda, coloquial)", ex: "这本书二十块。", exr: "Zhè běn shū èrshí kuài.", ext: "Este livro custa vinte yuans." },
        { w: "岁", r: "suì", t: "anos de idade", ex: "我二十岁。", exr: "Wǒ èrshí suì.", ext: "Eu tenho vinte anos." },
        { w: "百", r: "bǎi", t: "cem", ex: "这个一百块。", exr: "Zhège yībǎi kuài.", ext: "Isto custa cem yuans." }
      ],
      grammar: [
        { title: "Número + classificador + substantivo",
          explain: "Em mandarim não se pode ligar um número diretamente a um substantivo: é preciso um classificador (palavra de medida) entre eles. O mais comum é 个 (gè), usado para pessoas e muitos objetos; livros usam 本 (běn). O mesmo vale depois de 这 (este) e 那 (aquele): 这本书, 那个人. O erro típico de brasileiros é dizer 三人 ou 一书, sem classificador. Os números se formam de modo regular: 十一 (11), 二十 (20), 二十五 (25), 一百 (100).",
          examples: [
            { s: "三个学生", r: "sān gè xuésheng", t: "três estudantes" },
            { s: "一本书", r: "yī běn shū", t: "um livro" },
            { s: "这个人是谁?", r: "Zhège rén shì shéi?", t: "Quem é esta pessoa?" },
            { s: "我有二十五块钱。", r: "Wǒ yǒu èrshíwǔ kuài qián.", t: "Eu tenho vinte e cinco yuans." }
          ]
        },
        { title: "二 ou 两? 几 ou 多少?",
          explain: "Para a quantidade 'dois' antes de um classificador usa-se 两: 两个人, 两本书. 二 é usado ao contar, em números maiores (十二, 二十) e em datas. Para perguntar quantidade, 几 espera um número pequeno (até uns dez) e exige classificador: 几个人? Já 多少 serve para qualquer quantidade e o classificador é opcional: 多少钱? Para a idade de crianças pergunta-se 你几岁?, e para adultos 你多大?",
          examples: [
            { s: "我有两个中国朋友。", r: "Wǒ yǒu liǎng gè Zhōngguó péngyou.", t: "Eu tenho dois amigos chineses." },
            { s: "你有几本书?", r: "Nǐ yǒu jǐ běn shū?", t: "Quantos livros você tem?" },
            { s: "这本书多少钱?", r: "Zhè běn shū duōshao qián?", t: "Quanto custa este livro?" },
            { s: "他十二岁。", r: "Tā shí'èr suì.", t: "Ele tem doze anos." }
          ]
        }
      ],
      phrases: [
        { s: "多少钱?", r: "Duōshao qián?", t: "Quanto custa?" },
        { s: "你多大?", r: "Nǐ duō dà?", t: "Quantos anos você tem?" },
        { s: "我三十岁。", r: "Wǒ sānshí suì.", t: "Eu tenho trinta anos." },
        { s: "一共五十块。", r: "Yīgòng wǔshí kuài.", t: "No total, cinquenta yuans." },
        { s: "太贵了!", r: "Tài guì le!", t: "Está caro demais!" },
        { s: "你家有几个人?", r: "Nǐ jiā yǒu jǐ gè rén?", t: "Quantas pessoas há na sua família?" }
      ],
      quiz: [
        { q: "Complete: 我有三___书。", options: ["个", "块", "本", "岁"], a: 2, why: "Livros usam o classificador 本." },
        { q: "Como se diz 'duas pessoas'?", options: ["二个人", "两个人", "两人个", "二人个"], a: 1, why: "Antes de classificador usa-se 两, não 二." },
        { q: "Qual é o número 二十五?", options: ["25", "52", "15", "205"], a: 0, why: "二十 = 20, mais 五 = 5: 25." },
        { q: "Complete: 这个___钱?(Quanto custa isto?)", options: ["几", "什么", "两", "多少"], a: 3, why: "多少钱 é a pergunta padrão para preço." },
        { q: "Qual frase está correta?", options: ["我有三朋友。", "我有三个朋友。", "我有个三朋友。", "我三个有朋友。"], a: 1, why: "A ordem é número + classificador + substantivo." },
        { q: "Complete: 我二十___。(Eu tenho vinte anos.)", options: ["块", "个", "岁", "本"], a: 2, why: "岁 (suì) indica anos de idade." }
      ]
    },
    {
      id: "zh-a1-4",
      title: "Horas, dias e datas",
      desc: "Dizer as horas, os dias da semana e as datas, e colocar o tempo no lugar certo da frase.",
      vocab: [
        { w: "今天", r: "jīntiān", t: "hoje", ex: "今天是星期一。", exr: "Jīntiān shì xīngqīyī.", ext: "Hoje é segunda-feira." },
        { w: "明天", r: "míngtiān", t: "amanhã", ex: "明天我不工作。", exr: "Míngtiān wǒ bù gōngzuò.", ext: "Amanhã eu não trabalho." },
        { w: "昨天", r: "zuótiān", t: "ontem", ex: "昨天是八号。", exr: "Zuótiān shì bā hào.", ext: "Ontem foi dia oito." },
        { w: "现在", r: "xiànzài", t: "agora", ex: "现在几点?", exr: "Xiànzài jǐ diǎn?", ext: "Que horas são agora?" },
        { w: "点", r: "diǎn", t: "hora (do relógio)", ex: "现在三点。", exr: "Xiànzài sān diǎn.", ext: "Agora são três horas." },
        { w: "分钟", r: "fēnzhōng", t: "minuto (duração)", ex: "我等你十分钟。", exr: "Wǒ děng nǐ shí fēnzhōng.", ext: "Eu espero você dez minutos." },
        { w: "年", r: "nián", t: "ano", ex: "今年是二〇二六年。", exr: "Jīnnián shì èr líng èr liù nián.", ext: "Este ano é 2026." },
        { w: "月", r: "yuè", t: "mês", ex: "现在是五月。", exr: "Xiànzài shì wǔ yuè.", ext: "Agora é maio." },
        { w: "号", r: "hào", t: "dia (do mês)", ex: "今天几号?", exr: "Jīntiān jǐ hào?", ext: "Que dia é hoje?" },
        { w: "星期", r: "xīngqī", t: "semana", ex: "今天星期几?", exr: "Jīntiān xīngqī jǐ?", ext: "Que dia da semana é hoje?" },
        { w: "时候", r: "shíhou", t: "momento, quando", ex: "你什么时候来?", exr: "Nǐ shénme shíhou lái?", ext: "Quando você vem?" },
        { w: "上午", r: "shàngwǔ", t: "manhã (antes do meio-dia)", ex: "我上午学习。", exr: "Wǒ shàngwǔ xuéxí.", ext: "Eu estudo de manhã." },
        { w: "下午", r: "xiàwǔ", t: "tarde", ex: "下午三点见。", exr: "Xiàwǔ sān diǎn jiàn.", ext: "Até as três da tarde." },
        { w: "晚上", r: "wǎnshang", t: "noite", ex: "晚上我看书。", exr: "Wǎnshang wǒ kàn shū.", ext: "À noite eu leio." }
      ],
      grammar: [
        { title: "O tempo vem antes do verbo",
          explain: "A palavra de tempo fica logo depois do sujeito ou no começo da frase, sempre antes do verbo: 我明天去 ou 明天我去. Nunca no fim, como em português ('eu vou amanhã'). O verbo não muda de forma para indicar passado ou futuro; é a palavra de tempo que dá essa informação. Para perguntar 'quando', use 什么时候 na mesma posição. Para as horas: 三点 (3h), 三点十分 (3h10), 三点半 (3h30).",
          examples: [
            { s: "我明天去学校。", r: "Wǒ míngtiān qù xuéxiào.", t: "Eu vou à escola amanhã." },
            { s: "我们下午三点见。", r: "Wǒmen xiàwǔ sān diǎn jiàn.", t: "Nós nos vemos às três da tarde." },
            { s: "你什么时候去中国?", r: "Nǐ shénme shíhou qù Zhōngguó?", t: "Quando você vai à China?" },
            { s: "现在八点半。", r: "Xiànzài bā diǎn bàn.", t: "Agora são oito e meia." }
          ]
        },
        { title: "Datas e dias da semana: do maior para o menor",
          explain: "As datas seguem a ordem ano, mês, dia: 二〇二六年五月八号. Os meses são número + 月 (一月 = janeiro, 十二月 = dezembro) e os dias da semana são 星期 + número de 一 a 六 (星期一 = segunda-feira, 星期六 = sábado); o domingo é 星期天 ou 星期日. A parte do dia vem antes da hora: 下午三点, e não 三点下午. Em frases de data, idade ou hora, o verbo 是 pode ser omitido: 今天星期五.",
          examples: [
            { s: "今天是五月八号。", r: "Jīntiān shì wǔ yuè bā hào.", t: "Hoje é dia oito de maio." },
            { s: "明天星期天。", r: "Míngtiān xīngqītiān.", t: "Amanhã é domingo." },
            { s: "我的生日是十月二号。", r: "Wǒ de shēngrì shì shí yuè èr hào.", t: "Meu aniversário é dia dois de outubro." },
            { s: "今天星期几?", r: "Jīntiān xīngqī jǐ?", t: "Que dia da semana é hoje?" }
          ]
        }
      ],
      phrases: [
        { s: "现在几点?", r: "Xiànzài jǐ diǎn?", t: "Que horas são?" },
        { s: "今天几月几号?", r: "Jīntiān jǐ yuè jǐ hào?", t: "Qual é a data de hoje?" },
        { s: "今天星期几?", r: "Jīntiān xīngqī jǐ?", t: "Que dia da semana é hoje?" },
        { s: "明天见!", r: "Míngtiān jiàn!", t: "Até amanhã!" },
        { s: "晚上好!", r: "Wǎnshang hǎo!", t: "Boa noite! (ao chegar)" },
        { s: "等一下。", r: "Děng yīxià.", t: "Espere um pouquinho." }
      ],
      quiz: [
        { q: "Qual frase está correta?", options: ["我去学校明天。", "我明天去学校。", "明天去我学校。", "我去明天学校。"], a: 1, why: "A palavra de tempo vem antes do verbo." },
        { q: "O que significa 星期三?", options: ["terça-feira", "março", "quarta-feira", "dia três"], a: 2, why: "星期一 é segunda-feira, então 星期三 é quarta-feira." },
        { q: "Como se diz '8 de maio'?", options: ["八号五月", "五号八月", "八月五号", "五月八号"], a: 3, why: "A ordem é mês e depois dia: 五月 (maio) 八号 (dia 8)." },
        { q: "Complete: 现在几___?(Que horas são?)", options: ["点", "号", "月", "年"], a: 0, why: "点 é usado para as horas do relógio." },
        { q: "Como se diz 'três da tarde'?", options: ["三点下午", "下午三点", "三下午点", "点三下午"], a: 1, why: "A parte do dia vem antes da hora." },
        { q: "O que significa 昨天?", options: ["hoje", "amanhã", "agora", "ontem"], a: 3, why: "昨天 (zuótiān) é ontem." }
      ]
    },
    {
      id: "zh-a1-5",
      title: "Família, posse e descrições",
      desc: "Falar da família com 有 e 没有, indicar posse com 的 e descrever com adjetivos.",
      vocab: [
        { w: "家", r: "jiā", t: "casa, família", ex: "我家有四个人。", exr: "Wǒ jiā yǒu sì gè rén.", ext: "Na minha família há quatro pessoas." },
        { w: "爸爸", r: "bàba", t: "pai", ex: "我爸爸是医生。", exr: "Wǒ bàba shì yīshēng.", ext: "Meu pai é médico." },
        { w: "妈妈", r: "māma", t: "mãe", ex: "我妈妈很忙。", exr: "Wǒ māma hěn máng.", ext: "Minha mãe é muito ocupada." },
        { w: "儿子", r: "érzi", t: "filho", ex: "他有一个儿子。", exr: "Tā yǒu yī gè érzi.", ext: "Ele tem um filho." },
        { w: "女儿", r: "nǚ'ér", t: "filha", ex: "她的女儿五岁。", exr: "Tā de nǚ'ér wǔ suì.", ext: "A filha dela tem cinco anos." },
        { w: "哥哥", r: "gēge", t: "irmão mais velho", ex: "我哥哥在北京。", exr: "Wǒ gēge zài Běijīng.", ext: "Meu irmão mais velho está em Pequim." },
        { w: "有", r: "yǒu", t: "ter, haver", ex: "我有一个哥哥。", exr: "Wǒ yǒu yī gè gēge.", ext: "Eu tenho um irmão mais velho." },
        { w: "没有", r: "méiyǒu", t: "não ter, não haver", ex: "我没有女儿。", exr: "Wǒ méiyǒu nǚ'ér.", ext: "Eu não tenho filha." },
        { w: "的", r: "de", t: "partícula de posse (de)", ex: "这是我的书。", exr: "Zhè shì wǒ de shū.", ext: "Este é o meu livro." },
        { w: "狗", r: "gǒu", t: "cachorro", ex: "我家有一只狗。", exr: "Wǒ jiā yǒu yī zhī gǒu.", ext: "Na minha casa há um cachorro." },
        { w: "猫", r: "māo", t: "gato", ex: "她的猫很小。", exr: "Tā de māo hěn xiǎo.", ext: "O gato dela é pequeno." },
        { w: "大", r: "dà", t: "grande", ex: "他的家很大。", exr: "Tā de jiā hěn dà.", ext: "A casa dele é grande." },
        { w: "小", r: "xiǎo", t: "pequeno", ex: "这个学校很小。", exr: "Zhège xuéxiào hěn xiǎo.", ext: "Esta escola é pequena." },
        { w: "漂亮", r: "piàoliang", t: "bonito(a)", ex: "你的女儿很漂亮。", exr: "Nǐ de nǚ'ér hěn piàoliang.", ext: "Sua filha é muito bonita." }
      ],
      grammar: [
        { title: "有 (ter, haver) e a negação 没有",
          explain: "有 expressa posse (我有一只猫) e existência (我家有四个人: 'na minha família há quatro pessoas'). A negação de 有 é sempre 没有, nunca 不有: esse é o erro mais comum de quem está começando. Para perguntar, use 吗 no fim ou a forma 有没有: 你有没有哥哥? Animais pequenos usam o classificador 只 (zhī): 一只狗, 两只猫.",
          examples: [
            { s: "我有两个哥哥。", r: "Wǒ yǒu liǎng gè gēge.", t: "Eu tenho dois irmãos mais velhos." },
            { s: "他没有钱。", r: "Tā méiyǒu qián.", t: "Ele não tem dinheiro." },
            { s: "你有没有狗?", r: "Nǐ yǒu méiyǒu gǒu?", t: "Você tem cachorro?" },
            { s: "我家有五个人。", r: "Wǒ jiā yǒu wǔ gè rén.", t: "Na minha família há cinco pessoas." }
          ]
        },
        { title: "A partícula 的 (de): posse e descrição",
          explain: "的 liga o possuidor à coisa possuída, na ordem inversa do português: 我的书 (meu livro), 老师的名字 (o nome do professor). Com parentes e pessoas próximas é comum omitir 的: 我妈妈, 我朋友, 我家. Também se usa 的 depois de um adjetivo com 很 ou de duas sílabas antes do substantivo: 很大的家, 漂亮的猫. O erro típico é seguir a ordem do português e dizer 书的我.",
          examples: [
            { s: "这是我朋友的狗。", r: "Zhè shì wǒ péngyou de gǒu.", t: "Este é o cachorro do meu amigo." },
            { s: "你爸爸的名字是什么?", r: "Nǐ bàba de míngzi shì shénme?", t: "Qual é o nome do seu pai?" },
            { s: "她有一只很漂亮的猫。", r: "Tā yǒu yī zhī hěn piàoliang de māo.", t: "Ela tem um gato muito bonito." },
            { s: "这本书是谁的?", r: "Zhè běn shū shì shéi de?", t: "De quem é este livro?" }
          ]
        }
      ],
      phrases: [
        { s: "你家有几个人?", r: "Nǐ jiā yǒu jǐ gè rén?", t: "Quantas pessoas há na sua família?" },
        { s: "我家有四个人。", r: "Wǒ jiā yǒu sì gè rén.", t: "Somos quatro na minha família." },
        { s: "你有孩子吗?", r: "Nǐ yǒu háizi ma?", t: "Você tem filhos?" },
        { s: "这是我妈妈。", r: "Zhè shì wǒ māma.", t: "Esta é minha mãe." },
        { s: "你的狗真漂亮!", r: "Nǐ de gǒu zhēn piàoliang!", t: "Seu cachorro é lindo mesmo!" },
        { s: "我没有时间。", r: "Wǒ méiyǒu shíjiān.", t: "Eu não tenho tempo." }
      ],
      quiz: [
        { q: "Qual é a negação correta de 我有哥哥?", options: ["我不有哥哥。", "我有不哥哥。", "我没有哥哥。", "我没是哥哥。"], a: 2, why: "有 só se nega com 没: 没有." },
        { q: "Como se diz 'o livro do professor'?", options: ["老师的书", "书的老师", "老师书的", "的老师书"], a: 0, why: "A ordem é possuidor + 的 + coisa possuída." },
        { q: "Complete: 我家有一___狗。", options: ["本", "只", "岁", "块"], a: 1, why: "Animais pequenos usam o classificador 只 (zhī)." },
        { q: "O que significa 女儿?", options: ["mãe", "filho", "irmão mais velho", "filha"], a: 3, why: "女儿 (nǚ'ér) é filha; filho é 儿子." },
        { q: "Complete: 我___三个朋友。", options: ["是", "的", "有", "很"], a: 2, why: "有 expressa posse: 'eu tenho três amigos'." },
        { q: "Qual é o pinyin de 漂亮?", options: ["piāoliáng", "piàoliang", "piǎoliàng", "piáoliang"], a: 1, why: "漂 é 4º tom e 亮 fica com tom neutro: piàoliang." }
      ]
    },
    {
      id: "zh-a1-6",
      title: "Comida, lugares e 在",
      desc: "Pedir comida e bebida, dizer do que gosta e indicar onde algo está ou acontece com 在.",
      vocab: [
        { w: "吃", r: "chī", t: "comer", ex: "我吃米饭。", exr: "Wǒ chī mǐfàn.", ext: "Eu como arroz." },
        { w: "喝", r: "hē", t: "beber", ex: "你喝什么?", exr: "Nǐ hē shénme?", ext: "O que você bebe?" },
        { w: "米饭", r: "mǐfàn", t: "arroz cozido", ex: "中国人喜欢吃米饭。", exr: "Zhōngguó rén xǐhuan chī mǐfàn.", ext: "Os chineses gostam de comer arroz." },
        { w: "茶", r: "chá", t: "chá", ex: "我喜欢喝茶。", exr: "Wǒ xǐhuan hē chá.", ext: "Eu gosto de beber chá." },
        { w: "水", r: "shuǐ", t: "água", ex: "我喝水。", exr: "Wǒ hē shuǐ.", ext: "Eu bebo água." },
        { w: "水果", r: "shuǐguǒ", t: "fruta", ex: "巴西的水果很好吃。", exr: "Bāxī de shuǐguǒ hěn hǎochī.", ext: "As frutas do Brasil são muito gostosas." },
        { w: "饭店", r: "fàndiàn", t: "restaurante", ex: "我们去饭店吃饭。", exr: "Wǒmen qù fàndiàn chī fàn.", ext: "Nós vamos ao restaurante comer." },
        { w: "在", r: "zài", t: "estar em, em", ex: "我在家。", exr: "Wǒ zài jiā.", ext: "Eu estou em casa." },
        { w: "哪儿", r: "nǎr", t: "onde", ex: "你在哪儿?", exr: "Nǐ zài nǎr?", ext: "Onde você está?" },
        { w: "学校", r: "xuéxiào", t: "escola", ex: "老师在学校。", exr: "Lǎoshī zài xuéxiào.", ext: "O professor está na escola." },
        { w: "去", r: "qù", t: "ir", ex: "你去哪儿?", exr: "Nǐ qù nǎr?", ext: "Aonde você vai?" },
        { w: "菜", r: "cài", t: "prato, comida; verdura", ex: "中国菜很好吃。", exr: "Zhōngguó cài hěn hǎochī.", ext: "A comida chinesa é muito gostosa." },
        { w: "喜欢", r: "xǐhuan", t: "gostar de", ex: "我喜欢猫。", exr: "Wǒ xǐhuan māo.", ext: "Eu gosto de gatos." },
        { w: "好吃", r: "hǎochī", t: "gostoso (de comer)", ex: "这个菜很好吃。", exr: "Zhège cài hěn hǎochī.", ext: "Este prato é muito gostoso." }
      ],
      grammar: [
        { title: "在 (zài): estar em um lugar e fazer algo em um lugar",
          explain: "Como verbo, 在 indica onde alguém ou algo está: 我在学校 (estou na escola). Não se usa 是 nesse caso: 我是在家 está errado para 'estou em casa'. Para dizer onde uma ação acontece, a ordem é sujeito + 在 + lugar + verbo: 我在家吃饭. O lugar vem ANTES da ação, ao contrário do português ('eu como em casa'). Para perguntar, use 哪儿 no lugar da resposta: 你在哪儿?",
          examples: [
            { s: "妈妈在家。", r: "Māma zài jiā.", t: "A mamãe está em casa." },
            { s: "我在饭店吃饭。", r: "Wǒ zài fàndiàn chī fàn.", t: "Eu como no restaurante." },
            { s: "你在哪儿工作?", r: "Nǐ zài nǎr gōngzuò?", t: "Onde você trabalha?" },
            { s: "他不在学校。", r: "Tā bù zài xuéxiào.", t: "Ele não está na escola." }
          ]
        },
        { title: "不 ou 没? Dois tipos de negação",
          explain: "不 nega hábitos, vontades, o presente e o futuro, além de adjetivos e de 是: 我不喝茶 (não bebo chá, não quero), 明天我不去. 没 (ou 没有) nega que uma ação tenha acontecido: 我没吃 (não comi), 他昨天没去. Além disso, 有 só aceita 没. O erro típico é usar 不 para o passado: para 'ontem eu não fui' diga 我昨天没去, e não 我昨天不去.",
          examples: [
            { s: "我不喜欢喝茶。", r: "Wǒ bù xǐhuan hē chá.", t: "Eu não gosto de beber chá." },
            { s: "我今天没吃水果。", r: "Wǒ jīntiān méi chī shuǐguǒ.", t: "Hoje eu não comi fruta." },
            { s: "他昨天没去学校。", r: "Tā zuótiān méi qù xuéxiào.", t: "Ele não foi à escola ontem." },
            { s: "明天我不去饭店。", r: "Míngtiān wǒ bù qù fàndiàn.", t: "Amanhã eu não vou ao restaurante." }
          ]
        }
      ],
      phrases: [
        { s: "你想吃什么?", r: "Nǐ xiǎng chī shénme?", t: "O que você quer comer?" },
        { s: "我要一杯茶。", r: "Wǒ yào yī bēi chá.", t: "Eu quero uma xícara de chá." },
        { s: "很好吃!", r: "Hěn hǎochī!", t: "Está muito gostoso!" },
        { s: "洗手间在哪儿?", r: "Xǐshǒujiān zài nǎr?", t: "Onde fica o banheiro?" },
        { s: "服务员,买单!", r: "Fúwùyuán, mǎidān!", t: "Garçom, a conta!" },
        { s: "我不吃肉。", r: "Wǒ bù chī ròu.", t: "Eu não como carne." }
      ],
      quiz: [
        { q: "Qual frase está correta?", options: ["我吃饭在家。", "我在家吃饭。", "在我家吃饭。", "我吃在家饭。"], a: 1, why: "A ordem é sujeito + 在 + lugar + verbo." },
        { q: "Complete: 我昨天___去学校。(Ontem eu não fui à escola.)", options: ["不", "很", "没", "也"], a: 2, why: "Ação que não aconteceu no passado se nega com 没." },
        { q: "Complete: 你在___?(Onde você está?)", options: ["哪儿", "什么", "谁", "几"], a: 0, why: "哪儿 (nǎr) significa 'onde'." },
        { q: "O que significa 好吃?", options: ["comer bem", "restaurante", "gostar", "gostoso"], a: 3, why: "好吃 (hǎochī) é 'gostoso', para comida." },
        { q: "Complete: 我___喜欢喝茶。(Eu não gosto de chá.)", options: ["没", "不", "没有", "吗"], a: 1, why: "Gostos e hábitos se negam com 不." },
        { q: "Qual é o pinyin de 水果?", options: ["shuíguō", "shuìguò", "shuǐguǒ", "shuīguó"], a: 2, why: "Os dois caracteres são de 3º tom no dicionário: shuǐguǒ." }
      ]
    }
  ]
};
