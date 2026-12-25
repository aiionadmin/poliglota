window.READINGS = window.READINGS || {};
window.READINGS.zh = (window.READINGS.zh || []).concat([
  {
    id: "zh-r-a1-1", level: "A1", kind: "diálogo", title: "在咖啡店", titlePt: "No café",
    lines: [
      { s: "服务员：你好！你想喝什么？", r: "Fúwùyuán: Nǐ hǎo! Nǐ xiǎng hē shénme?", t: "Atendente: Olá! O que você quer beber?" },
      { s: "李月：我想喝咖啡。", r: "Lǐ Yuè: Wǒ xiǎng hē kāfēi.", t: "Li Yue: Quero tomar café." },
      { s: "服务员：你要大杯的吗？", r: "Fúwùyuán: Nǐ yào dà bēi de ma?", t: "Atendente: Você quer o copo grande?" },
      { s: "李月：不，我要小杯的。", r: "Lǐ Yuè: Bù, wǒ yào xiǎo bēi de.", t: "Li Yue: Não, quero o pequeno." },
      { s: "服务员：你想吃点儿什么吗？", r: "Fúwùyuán: Nǐ xiǎng chī diǎnr shénme ma?", t: "Atendente: Quer comer alguma coisa?" },
      { s: "李月：不吃，谢谢。多少钱？", r: "Lǐ Yuè: Bù chī, xièxie. Duōshao qián?", t: "Li Yue: Não, obrigada. Quanto custa?" },
      { s: "服务员：十八块。", r: "Fúwùyuán: Shíbā kuài.", t: "Atendente: Dezoito yuans." },
      { s: "李月：好，给你钱。", r: "Lǐ Yuè: Hǎo, gěi nǐ qián.", t: "Li Yue: Certo, aqui está o dinheiro." },
      { s: "服务员：谢谢！请坐。", r: "Fúwùyuán: Xièxie! Qǐng zuò.", t: "Atendente: Obrigado! Sente-se, por favor." }
    ],
    words: [
      { w: "咖啡", r: "kāfēi", t: "café" },
      { w: "喝", r: "hē", t: "beber" },
      { w: "杯", r: "bēi", t: "copo, xícara" },
      { w: "多少", r: "duōshao", t: "quanto" },
      { w: "钱", r: "qián", t: "dinheiro" },
      { w: "谢谢", r: "xièxie", t: "obrigado(a)" }
    ],
    quiz: [
      { q: "O que Li Yue quer beber?", options: ["Chá", "Água", "Café", "Leite"], a: 2, why: "Ela diz: “我想喝咖啡。” (Quero tomar café.)" },
      { q: "Que tamanho ela escolhe?", options: ["Pequeno", "Grande", "Médio", "Dois copos grandes"], a: 0, why: "Ela responde: “不，我要小杯的。” (Não, quero o pequeno.)" },
      { q: "Quanto custa o café?", options: ["8 yuans", "10 yuans", "80 yuans", "18 yuans"], a: 3, why: "O atendente diz: “十八块。” (Dezoito yuans.)" },
      { q: "Li Yue pede algo para comer?", options: ["Sim, um bolo", "Não, ela não quer comer", "Sim, pão", "Sim, frutas"], a: 1, why: "Ela diz: “不吃，谢谢。” (Não vou comer, obrigada.)" }
    ]
  },
  {
    id: "zh-r-a1-2", level: "A1", kind: "história", title: "我的家", titlePt: "Minha família",
    lines: [
      { s: "我叫王明，我是中国人。", r: "Wǒ jiào Wáng Míng, wǒ shì Zhōngguó rén.", t: "Eu me chamo Wang Ming, sou chinês." },
      { s: "我家有四个人。", r: "Wǒ jiā yǒu sì gè rén.", t: "Na minha família há quatro pessoas." },
      { s: "爸爸是医生，他在医院工作。", r: "Bàba shì yīshēng, tā zài yīyuàn gōngzuò.", t: "Meu pai é médico, ele trabalha no hospital." },
      { s: "妈妈是老师，她很爱她的学生。", r: "Māma shì lǎoshī, tā hěn ài tā de xuésheng.", t: "Minha mãe é professora, ela ama muito os alunos dela." },
      { s: "我有一个妹妹，她今年六岁。", r: "Wǒ yǒu yí gè mèimei, tā jīnnián liù suì.", t: "Tenho uma irmã mais nova, ela tem seis anos." },
      { s: "我们家有一只小猫。", r: "Wǒmen jiā yǒu yì zhī xiǎo māo.", t: "Na nossa casa há um gatinho." },
      { s: "小猫很漂亮，它喜欢睡觉。", r: "Xiǎo māo hěn piàoliang, tā xǐhuan shuìjiào.", t: "O gatinho é muito bonito, ele gosta de dormir." },
      { s: "星期天，我们一起吃饭。", r: "Xīngqītiān, wǒmen yìqǐ chī fàn.", t: "No domingo, nós comemos juntos." },
      { s: "我很爱我的家。", r: "Wǒ hěn ài wǒ de jiā.", t: "Eu amo muito a minha família." }
    ],
    words: [
      { w: "家", r: "jiā", t: "família, casa" },
      { w: "医生", r: "yīshēng", t: "médico" },
      { w: "老师", r: "lǎoshī", t: "professor(a)" },
      { w: "妹妹", r: "mèimei", t: "irmã mais nova" },
      { w: "猫", r: "māo", t: "gato" },
      { w: "爱", r: "ài", t: "amar" }
    ],
    quiz: [
      { q: "Quantas pessoas há na família de Wang Ming?", options: ["Três", "Quatro", "Cinco", "Seis"], a: 1, why: "O texto diz: “我家有四个人。” (Na minha família há quatro pessoas.)" },
      { q: "Onde o pai trabalha?", options: ["Na escola", "Numa loja", "Em casa", "No hospital"], a: 3, why: "“爸爸是医生，他在医院工作。” (Ele é médico e trabalha no hospital.)" },
      { q: "Quantos anos tem a irmã?", options: ["Seis", "Quatro", "Oito", "Dez"], a: 0, why: "“她今年六岁。” (Ela tem seis anos.)" },
      { q: "Do que o gatinho gosta?", options: ["De comer peixe", "De brincar", "De dormir", "De ver TV"], a: 2, why: "“它喜欢睡觉。” (Ele gosta de dormir.)" }
    ]
  },
  {
    id: "zh-r-a1-3", level: "A1", kind: "diálogo", title: "明天是我的生日", titlePt: "Amanhã é meu aniversário",
    lines: [
      { s: "小东：今天几月几号？", r: "Xiǎo Dōng: Jīntiān jǐ yuè jǐ hào?", t: "Xiao Dong: Que dia é hoje?" },
      { s: "小美：今天八月九号，星期五。", r: "Xiǎo Měi: Jīntiān bā yuè jiǔ hào, xīngqīwǔ.", t: "Xiao Mei: Hoje é 9 de agosto, sexta-feira." },
      { s: "小东：明天是我的生日。", r: "Xiǎo Dōng: Míngtiān shì wǒ de shēngrì.", t: "Xiao Dong: Amanhã é meu aniversário." },
      { s: "小美：是吗？你明天做什么？", r: "Xiǎo Měi: Shì ma? Nǐ míngtiān zuò shénme?", t: "Xiao Mei: É mesmo? O que você vai fazer amanhã?" },
      { s: "小东：我请朋友来我家吃饭。", r: "Xiǎo Dōng: Wǒ qǐng péngyou lái wǒ jiā chī fàn.", t: "Xiao Dong: Vou convidar amigos para comer na minha casa." },
      { s: "小美：我能去吗？", r: "Xiǎo Měi: Wǒ néng qù ma?", t: "Xiao Mei: Eu posso ir?" },
      { s: "小东：能！你几点来？", r: "Xiǎo Dōng: Néng! Nǐ jǐ diǎn lái?", t: "Xiao Dong: Pode! A que horas você vem?" },
      { s: "小美：我下午六点去，好吗？", r: "Xiǎo Měi: Wǒ xiàwǔ liù diǎn qù, hǎo ma?", t: "Xiao Mei: Vou às seis da tarde, pode ser?" },
      { s: "小东：好，明天见！", r: "Xiǎo Dōng: Hǎo, míngtiān jiàn!", t: "Xiao Dong: Combinado, até amanhã!" }
    ],
    words: [
      { w: "今天", r: "jīntiān", t: "hoje" },
      { w: "明天", r: "míngtiān", t: "amanhã" },
      { w: "生日", r: "shēngrì", t: "aniversário" },
      { w: "朋友", r: "péngyou", t: "amigo(a)" },
      { w: "下午", r: "xiàwǔ", t: "tarde" },
      { w: "几点", r: "jǐ diǎn", t: "que horas" }
    ],
    quiz: [
      { q: "Que dia é hoje no diálogo?", options: ["9 de agosto", "8 de setembro", "5 de agosto", "9 de maio"], a: 0, why: "Xiao Mei diz: “今天八月九号，星期五。”" },
      { q: "Que dia da semana é hoje?", options: ["Sábado", "Domingo", "Sexta-feira", "Quinta-feira"], a: 2, why: "“星期五” significa sexta-feira." },
      { q: "O que acontece amanhã?", options: ["Xiao Mei vai viajar", "É o aniversário de Xiao Dong", "Há aula de chinês", "É o aniversário de Xiao Mei"], a: 1, why: "Xiao Dong diz: “明天是我的生日。”" },
      { q: "A que horas Xiao Mei vai à casa de Xiao Dong?", options: ["Às 5 da tarde", "Às 6 da manhã", "Às 8 da noite", "Às 6 da tarde"], a: 3, why: "Ela diz: “我下午六点去。” (Vou às seis da tarde.)" }
    ]
  },
  {
    id: "zh-r-a1-4", level: "A1", kind: "história", title: "我的一天", titlePt: "Meu dia",
    lines: [
      { s: "我是学生，在北京学习汉语。", r: "Wǒ shì xuésheng, zài Běijīng xuéxí Hànyǔ.", t: "Sou estudante, estudo chinês em Pequim." },
      { s: "我早上七点起床。", r: "Wǒ zǎoshang qī diǎn qǐchuáng.", t: "Eu me levanto às sete da manhã." },
      { s: "八点我去学校。", r: "Bā diǎn wǒ qù xuéxiào.", t: "Às oito vou para a escola." },
      { s: "上午我有汉语课。", r: "Shàngwǔ wǒ yǒu Hànyǔ kè.", t: "De manhã tenho aula de chinês." },
      { s: "中午我和同学在学校吃饭。", r: "Zhōngwǔ wǒ hé tóngxué zài xuéxiào chī fàn.", t: "Ao meio-dia almoço na escola com os colegas." },
      { s: "下午我在家看书、写汉字。", r: "Xiàwǔ wǒ zài jiā kàn shū, xiě Hànzì.", t: "À tarde leio e escrevo caracteres em casa." },
      { s: "晚上我看电视。", r: "Wǎnshang wǒ kàn diànshì.", t: "À noite assisto televisão." },
      { s: "有时候我给妈妈打电话。", r: "Yǒu shíhou wǒ gěi māma dǎ diànhuà.", t: "Às vezes ligo para a minha mãe." },
      { s: "我十点睡觉。", r: "Wǒ shí diǎn shuìjiào.", t: "Vou dormir às dez." },
      { s: "我很喜欢我的学校。", r: "Wǒ hěn xǐhuan wǒ de xuéxiào.", t: "Gosto muito da minha escola." }
    ],
    words: [
      { w: "学习", r: "xuéxí", t: "estudar" },
      { w: "学校", r: "xuéxiào", t: "escola" },
      { w: "汉语", r: "Hànyǔ", t: "língua chinesa" },
      { w: "同学", r: "tóngxué", t: "colega de classe" },
      { w: "电视", r: "diànshì", t: "televisão" },
      { w: "睡觉", r: "shuìjiào", t: "dormir" }
    ],
    quiz: [
      { q: "Onde o narrador estuda chinês?", options: ["Em Xangai", "No Brasil", "Em Pequim", "Em casa, pela internet"], a: 2, why: "“我是学生，在北京学习汉语。”" },
      { q: "A que horas ele se levanta?", options: ["Às 6h", "Às 7h", "Às 8h", "Às 10h"], a: 1, why: "“我早上七点起床。” (Levanto às sete da manhã.)" },
      { q: "Com quem ele almoça?", options: ["Com a mãe", "Sozinho", "Com o professor", "Com os colegas"], a: 3, why: "“中午我和同学在学校吃饭。”" },
      { q: "O que ele faz à noite?", options: ["Assiste televisão", "Vai à escola", "Escreve caracteres", "Trabalha"], a: 0, why: "“晚上我看电视。” (À noite assisto televisão.)" }
    ]
  },
  {
    id: "zh-r-a1-5", level: "A1", kind: "diálogo", title: "买水果", titlePt: "Comprando frutas",
    lines: [
      { s: "老板：你好，你想买什么？", r: "Lǎobǎn: Nǐ hǎo, nǐ xiǎng mǎi shénme?", t: "Vendedor: Olá, o que você quer comprar?" },
      { s: "安娜：我想买苹果。苹果怎么卖？", r: "Ānnà: Wǒ xiǎng mǎi píngguǒ. Píngguǒ zěnme mài?", t: "Ana: Quero comprar maçãs. Quanto custam as maçãs?" },
      { s: "老板：五块钱一斤。", r: "Lǎobǎn: Wǔ kuài qián yì jīn.", t: "Vendedor: Cinco yuans o jin (meio quilo)." },
      { s: "安娜：我要两斤。", r: "Ānnà: Wǒ yào liǎng jīn.", t: "Ana: Quero dois jin." },
      { s: "老板：好。你还要什么？", r: "Lǎobǎn: Hǎo. Nǐ hái yào shénme?", t: "Vendedor: Certo. Quer mais alguma coisa?" },
      { s: "安娜：那是什么水果？", r: "Ānnà: Nà shì shénme shuǐguǒ?", t: "Ana: Que fruta é aquela?" },
      { s: "老板：那是西瓜，今天的西瓜很好吃。", r: "Lǎobǎn: Nà shì xīguā, jīntiān de xīguā hěn hǎochī.", t: "Vendedor: Aquilo é melancia; a melancia de hoje está muito gostosa." },
      { s: "安娜：太大了，我不要。一共多少钱？", r: "Ānnà: Tài dà le, wǒ bú yào. Yígòng duōshao qián?", t: "Ana: É grande demais, não quero. Quanto dá no total?" },
      { s: "老板：一共十块。", r: "Lǎobǎn: Yígòng shí kuài.", t: "Vendedor: Dez yuans no total." },
      { s: "安娜：给你，谢谢！再见！", r: "Ānnà: Gěi nǐ, xièxie! Zàijiàn!", t: "Ana: Aqui está, obrigada! Tchau!" }
    ],
    words: [
      { w: "买", r: "mǎi", t: "comprar" },
      { w: "苹果", r: "píngguǒ", t: "maçã" },
      { w: "水果", r: "shuǐguǒ", t: "fruta" },
      { w: "斤", r: "jīn", t: "jin (meio quilo)" },
      { w: "西瓜", r: "xīguā", t: "melancia" },
      { w: "一共", r: "yígòng", t: "no total" }
    ],
    quiz: [
      { q: "O que Ana compra?", options: ["Melancia", "Maçãs", "Maçãs e melancia", "Nada"], a: 1, why: "Ela diz “我想买苹果” e recusa a melancia: “我不要”." },
      { q: "Quanto custa um jin de maçã?", options: ["Cinco yuans", "Dois yuans", "Dez yuans", "Quinze yuans"], a: 0, why: "O vendedor diz: “五块钱一斤。”" },
      { q: "Por que Ana não leva a melancia?", options: ["É cara demais", "Não está gostosa", "Ela não gosta de melancia", "É grande demais"], a: 3, why: "Ela diz: “太大了，我不要。” (É grande demais, não quero.)" },
      { q: "Quanto Ana paga no total?", options: ["Cinco yuans", "Doze yuans", "Dez yuans", "Vinte yuans"], a: 2, why: "Dois jin a cinco yuans: “一共十块。”" }
    ]
  },
  {
    id: "zh-r-a1-6", level: "A1", kind: "diálogo", title: "新同学", titlePt: "A nova colega",
    lines: [
      { s: "大卫：你好！我叫大卫，你叫什么名字？", r: "Dàwèi: Nǐ hǎo! Wǒ jiào Dàwèi, nǐ jiào shénme míngzi?", t: "David: Olá! Eu me chamo David, qual é o seu nome?" },
      { s: "玛丽亚：我叫玛丽亚。认识你很高兴！", r: "Mǎlìyà: Wǒ jiào Mǎlìyà. Rènshi nǐ hěn gāoxìng!", t: "Maria: Eu me chamo Maria. Prazer em conhecer você!" },
      { s: "大卫：你是哪国人？", r: "Dàwèi: Nǐ shì nǎ guó rén?", t: "David: De que país você é?" },
      { s: "玛丽亚：我是巴西人。你呢？", r: "Mǎlìyà: Wǒ shì Bāxī rén. Nǐ ne?", t: "Maria: Sou brasileira. E você?" },
      { s: "大卫：我是美国人。你会说汉语吗？", r: "Dàwèi: Wǒ shì Měiguó rén. Nǐ huì shuō Hànyǔ ma?", t: "David: Sou americano. Você sabe falar chinês?" },
      { s: "玛丽亚：我会说一点儿。汉字不好写！", r: "Mǎlìyà: Wǒ huì shuō yìdiǎnr. Hànzì bù hǎo xiě!", t: "Maria: Sei falar um pouco. Os caracteres são difíceis de escrever!" },
      { s: "大卫：你住在哪儿？", r: "Dàwèi: Nǐ zhù zài nǎr?", t: "David: Onde você mora?" },
      { s: "玛丽亚：我住在学校后面。", r: "Mǎlìyà: Wǒ zhù zài xuéxiào hòumiàn.", t: "Maria: Moro atrás da escola." },
      { s: "大卫：我也是！我们一起去学校吧。", r: "Dàwèi: Wǒ yě shì! Wǒmen yìqǐ qù xuéxiào ba.", t: "David: Eu também! Vamos juntos para a escola." }
    ],
    words: [
      { w: "名字", r: "míngzi", t: "nome" },
      { w: "认识", r: "rènshi", t: "conhecer (alguém)" },
      { w: "高兴", r: "gāoxìng", t: "contente, feliz" },
      { w: "巴西", r: "Bāxī", t: "Brasil" },
      { w: "说", r: "shuō", t: "falar, dizer" },
      { w: "住", r: "zhù", t: "morar" }
    ],
    quiz: [
      { q: "De onde é Maria?", options: ["Dos Estados Unidos", "Da China", "De Portugal", "Do Brasil"], a: 3, why: "Ela diz: “我是巴西人。” (Sou brasileira.)" },
      { q: "De onde é David?", options: ["Dos Estados Unidos", "Do Brasil", "Da China", "Da Inglaterra"], a: 0, why: "Ele diz: “我是美国人。” (Sou americano.)" },
      { q: "O que Maria acha dos caracteres chineses?", options: ["São fáceis", "São difíceis de escrever", "São feios", "Ela não os estuda"], a: 1, why: "Ela diz: “汉字不好写！” (Os caracteres são difíceis de escrever.)" },
      { q: "Onde Maria mora?", options: ["Na frente da escola", "Longe da escola", "Atrás da escola", "Dentro do hospital"], a: 2, why: "“我住在学校后面。” (Moro atrás da escola.)" }
    ]
  },
  {
    id: "zh-r-a2-1", level: "A2", kind: "história", title: "去上海旅游", titlePt: "Viagem a Xangai",
    lines: [
      { s: "上个月，我和姐姐一起去上海旅游了。", r: "Shàng gè yuè, wǒ hé jiějie yìqǐ qù Shànghǎi lǚyóu le.", t: "No mês passado, viajei para Xangai com minha irmã mais velha." },
      { s: "我们是坐火车去的，坐了五个小时。", r: "Wǒmen shì zuò huǒchē qù de, zuò le wǔ gè xiǎoshí.", t: "Fomos de trem; a viagem durou cinco horas." },
      { s: "到上海的时候，已经是晚上了。", r: "Dào Shànghǎi de shíhou, yǐjīng shì wǎnshang le.", t: "Quando chegamos a Xangai, já era noite." },
      { s: "我们住的宾馆离火车站很近。", r: "Wǒmen zhù de bīnguǎn lí huǒchēzhàn hěn jìn.", t: "O hotel em que ficamos era bem perto da estação de trem." },
      { s: "第二天早上，天气非常好。", r: "Dì-èr tiān zǎoshang, tiānqì fēicháng hǎo.", t: "Na manhã seguinte, o tempo estava ótimo." },
      { s: "我们先去了外滩，那儿的人真多。", r: "Wǒmen xiān qù le Wàitān, nàr de rén zhēn duō.", t: "Primeiro fomos ao Bund; havia muita gente lá." },
      { s: "中午，我们吃了有名的小笼包。", r: "Zhōngwǔ, wǒmen chī le yǒumíng de xiǎolóngbāo.", t: "No almoço, comemos os famosos xiaolongbao." },
      { s: "姐姐觉得小笼包比饺子好吃。", r: "Jiějie juéde xiǎolóngbāo bǐ jiǎozi hǎochī.", t: "Minha irmã achou os xiaolongbao mais gostosos que os jiaozi." },
      { s: "下午我们去商店买了一些东西。", r: "Xiàwǔ wǒmen qù shāngdiàn mǎi le yìxiē dōngxi.", t: "À tarde fomos às lojas e compramos algumas coisas." },
      { s: "虽然很累，但是我们玩儿得很高兴。", r: "Suīrán hěn lèi, dànshì wǒmen wánr de hěn gāoxìng.", t: "Embora cansadas, nos divertimos muito." },
      { s: "我希望明年再去一次。", r: "Wǒ xīwàng míngnián zài qù yí cì.", t: "Espero ir de novo no ano que vem." }
    ],
    words: [
      { w: "旅游", r: "lǚyóu", t: "viajar, fazer turismo" },
      { w: "火车", r: "huǒchē", t: "trem" },
      { w: "宾馆", r: "bīnguǎn", t: "hotel" },
      { w: "天气", r: "tiānqì", t: "tempo (clima)" },
      { w: "有名", r: "yǒumíng", t: "famoso" },
      { w: "希望", r: "xīwàng", t: "esperar, desejar" }
    ],
    quiz: [
      { q: "Com quem a narradora viajou?", options: ["Com a mãe", "Com a irmã mais velha", "Com uma amiga", "Sozinha"], a: 1, why: "“我和姐姐一起去上海旅游了。”" },
      { q: "Como elas foram a Xangai?", options: ["De avião, duas horas", "De ônibus, cinco horas", "De trem, cinco horas", "De carro, oito horas"], a: 2, why: "“我们是坐火车去的，坐了五个小时。”" },
      { q: "O que comeram no almoço?", options: ["Xiaolongbao", "Jiaozi", "Peixe", "Macarrão"], a: 0, why: "“中午，我们吃了有名的小笼包。”" },
      { q: "Como elas se sentiram no fim do passeio?", options: ["Tristes e com frio", "Com fome", "Entediadas", "Cansadas, mas contentes"], a: 3, why: "“虽然很累，但是我们玩儿得很高兴。”" }
    ]
  },
  {
    id: "zh-r-a2-2", level: "A2", kind: "diálogo", title: "看医生", titlePt: "Consulta médica",
    lines: [
      { s: "医生：你好，请坐。你哪儿不舒服？", r: "Yīshēng: Nǐ hǎo, qǐng zuò. Nǐ nǎr bù shūfu?", t: "Médica: Olá, sente-se. O que você está sentindo?" },
      { s: "小张：医生，我头疼，身体也很累。", r: "Xiǎo Zhāng: Yīshēng, wǒ tóu téng, shēntǐ yě hěn lèi.", t: "Xiao Zhang: Doutora, estou com dor de cabeça e o corpo muito cansado." },
      { s: "医生：从什么时候开始的？", r: "Yīshēng: Cóng shénme shíhou kāishǐ de?", t: "Médica: Desde quando?" },
      { s: "小张：从昨天晚上开始的。", r: "Xiǎo Zhāng: Cóng zuótiān wǎnshang kāishǐ de.", t: "Xiao Zhang: Começou ontem à noite." },
      { s: "医生：你昨天做什么了？", r: "Yīshēng: Nǐ zuótiān zuò shénme le?", t: "Médica: O que você fez ontem?" },
      { s: "小张：我下雨的时候去跑步了。", r: "Xiǎo Zhāng: Wǒ xià yǔ de shíhou qù pǎobù le.", t: "Xiao Zhang: Fui correr enquanto chovia." },
      { s: "医生：你发烧了，三十八度。", r: "Yīshēng: Nǐ fāshāo le, sānshíbā dù.", t: "Médica: Você está com febre, trinta e oito graus." },
      { s: "小张：我要吃药吗？", r: "Xiǎo Zhāng: Wǒ yào chī yào ma?", t: "Xiao Zhang: Preciso tomar remédio?" },
      { s: "医生：要。这个药一天吃三次。", r: "Yīshēng: Yào. Zhège yào yì tiān chī sān cì.", t: "Médica: Precisa. Tome este remédio três vezes por dia." },
      { s: "医生：你还要多喝水，多休息。", r: "Yīshēng: Nǐ hái yào duō hē shuǐ, duō xiūxi.", t: "Médica: Você também deve beber bastante água e descansar bastante." },
      { s: "小张：我明天可以去上班吗？", r: "Xiǎo Zhāng: Wǒ míngtiān kěyǐ qù shàngbān ma?", t: "Xiao Zhang: Posso ir trabalhar amanhã?" },
      { s: "医生：不可以，你在家休息两天吧。", r: "Yīshēng: Bù kěyǐ, nǐ zài jiā xiūxi liǎng tiān ba.", t: "Médica: Não pode; descanse dois dias em casa." }
    ],
    words: [
      { w: "舒服", r: "shūfu", t: "confortável, bem (de saúde)" },
      { w: "头疼", r: "tóu téng", t: "dor de cabeça" },
      { w: "发烧", r: "fāshāo", t: "ter febre" },
      { w: "药", r: "yào", t: "remédio" },
      { w: "休息", r: "xiūxi", t: "descansar" },
      { w: "上班", r: "shàngbān", t: "ir trabalhar" }
    ],
    quiz: [
      { q: "O que Xiao Zhang está sentindo?", options: ["Dor de barriga", "Dor nas pernas", "Dor de cabeça e cansaço", "Dor de dente"], a: 2, why: "Ele diz: “我头疼，身体也很累。”" },
      { q: "Por que ele provavelmente ficou doente?", options: ["Comeu demais", "Dormiu pouco", "Trabalhou até tarde", "Correu na chuva"], a: 3, why: "“我下雨的时候去跑步了。” (Fui correr enquanto chovia.)" },
      { q: "Quantas vezes por dia ele deve tomar o remédio?", options: ["Três", "Uma", "Duas", "Quatro"], a: 0, why: "A médica diz: “这个药一天吃三次。”" },
      { q: "Ele pode ir trabalhar amanhã?", options: ["Sim, se tomar o remédio", "Não, deve descansar dois dias em casa", "Sim, mas só à tarde", "Não, deve ficar no hospital"], a: 1, why: "“不可以，你在家休息两天吧。”" }
    ]
  },
  {
    id: "zh-r-a2-3", level: "A2", kind: "e-mail", title: "欢迎来我的新家", titlePt: "Venha conhecer minha casa nova",
    lines: [
      { s: "小雨，你好！", r: "Xiǎo Yǔ, nǐ hǎo!", t: "Oi, Xiao Yu!" },
      { s: "好久不见，你最近忙吗？", r: "Hǎojiǔ bú jiàn, nǐ zuìjìn máng ma?", t: "Há quanto tempo! Você tem andado ocupada?" },
      { s: "告诉你一件事：我上个星期搬家了。", r: "Gàosu nǐ yí jiàn shì: wǒ shàng gè xīngqī bānjiā le.", t: "Tenho uma novidade: eu me mudei na semana passada." },
      { s: "我的新房子在公司旁边，走路十分钟就到了。", r: "Wǒ de xīn fángzi zài gōngsī pángbiān, zǒulù shí fēnzhōng jiù dào le.", t: "Minha casa nova fica ao lado da empresa; chego em dez minutos a pé." },
      { s: "房子不大，但是很干净，也很安静。", r: "Fángzi bú dà, dànshì hěn gānjìng, yě hěn ānjìng.", t: "A casa não é grande, mas é bem limpa e também silenciosa." },
      { s: "这个星期六是我的生日。", r: "Zhège xīngqīliù shì wǒ de shēngrì.", t: "Este sábado é meu aniversário." },
      { s: "我想请你和几个朋友来我家吃晚饭。", r: "Wǒ xiǎng qǐng nǐ hé jǐ gè péngyou lái wǒ jiā chī wǎnfàn.", t: "Quero convidar você e alguns amigos para jantar na minha casa." },
      { s: "我准备做鱼和羊肉，你觉得怎么样？", r: "Wǒ zhǔnbèi zuò yú hé yángròu, nǐ juéde zěnmeyàng?", t: "Pretendo fazer peixe e carne de carneiro, o que você acha?" },
      { s: "你可以坐三路公共汽车来。", r: "Nǐ kěyǐ zuò sān lù gōnggòng qìchē lái.", t: "Você pode vir com o ônibus da linha 3." },
      { s: "如果你能来，请给我打电话。", r: "Rúguǒ nǐ néng lái, qǐng gěi wǒ dǎ diànhuà.", t: "Se puder vir, me ligue, por favor." },
      { s: "希望星期六能见到你！", r: "Xīwàng xīngqīliù néng jiàndào nǐ!", t: "Espero ver você no sábado!" },
      { s: "你的朋友：丽丽", r: "Nǐ de péngyou: Lìli", t: "Sua amiga, Lili" }
    ],
    words: [
      { w: "最近", r: "zuìjìn", t: "recentemente, ultimamente" },
      { w: "搬家", r: "bānjiā", t: "mudar de casa" },
      { w: "房子", r: "fángzi", t: "casa, apartamento" },
      { w: "旁边", r: "pángbiān", t: "ao lado" },
      { w: "准备", r: "zhǔnbèi", t: "preparar, pretender" },
      { w: "公共汽车", r: "gōnggòng qìchē", t: "ônibus" }
    ],
    quiz: [
      { q: "Qual é a novidade de Lili?", options: ["Ela se mudou", "Ela trocou de emprego", "Ela vai viajar", "Ela comprou um carro"], a: 0, why: "“我上个星期搬家了。” (Eu me mudei na semana passada.)" },
      { q: "Onde fica a casa nova?", options: ["Longe do centro", "Ao lado da estação", "Atrás da escola", "Ao lado da empresa"], a: 3, why: "“我的新房子在公司旁边。”" },
      { q: "Por que Lili convida Xiao Yu para sábado?", options: ["Para ajudar na mudança", "Para ir ao cinema", "É seu aniversário e ela fará um jantar", "Para estudar juntas"], a: 2, why: "“这个星期六是我的生日。我想请你…来我家吃晚饭。”" },
      { q: "Como Xiao Yu pode chegar lá?", options: ["De metrô, linha 3", "De ônibus, linha 3", "De táxi", "De trem"], a: 1, why: "“你可以坐三路公共汽车来。”" }
    ]
  },
  {
    id: "zh-r-a2-4", level: "A2", kind: "história", title: "我学游泳", titlePt: "Aprendi a nadar",
    lines: [
      { s: "我今年三十岁，在一家公司工作。", r: "Wǒ jīnnián sānshí suì, zài yì jiā gōngsī gōngzuò.", t: "Tenho trinta anos e trabalho numa empresa." },
      { s: "我每天坐在电脑前面，运动很少。", r: "Wǒ měi tiān zuò zài diànnǎo qiánmiàn, yùndòng hěn shǎo.", t: "Fico sentado na frente do computador todos os dias e faço pouco exercício." },
      { s: "去年，医生告诉我要多运动。", r: "Qùnián, yīshēng gàosu wǒ yào duō yùndòng.", t: "No ano passado, o médico me disse que eu precisava me exercitar mais." },
      { s: "所以我开始学游泳。", r: "Suǒyǐ wǒ kāishǐ xué yóuyǒng.", t: "Por isso comecei a aprender a nadar." },
      { s: "第一次下水的时候，我觉得水太冷了。", r: "Dì-yī cì xià shuǐ de shíhou, wǒ juéde shuǐ tài lěng le.", t: "Na primeira vez que entrei na água, achei que estava fria demais." },
      { s: "老师笑着说：“没关系，慢慢来。”", r: "Lǎoshī xiàozhe shuō: “Méi guānxi, mànmàn lái.”", t: "O professor disse sorrindo: “Não tem problema, vá com calma.”" },
      { s: "现在我每个星期游三次。", r: "Xiànzài wǒ měi gè xīngqī yóu sān cì.", t: "Agora nado três vezes por semana." },
      { s: "我游得还不快，但是比以前好多了。", r: "Wǒ yóu de hái bú kuài, dànshì bǐ yǐqián hǎo duō le.", t: "Ainda não nado rápido, mas estou bem melhor do que antes." },
      { s: "我的身体也比去年好了。", r: "Wǒ de shēntǐ yě bǐ qùnián hǎo le.", t: "Minha saúde também está melhor que no ano passado." },
      { s: "妻子说我现在很少生病了。", r: "Qīzi shuō wǒ xiànzài hěn shǎo shēngbìng le.", t: "Minha esposa diz que agora eu raramente fico doente." },
      { s: "我觉得游泳是最好的运动。", r: "Wǒ juéde yóuyǒng shì zuì hǎo de yùndòng.", t: "Acho que a natação é o melhor esporte." }
    ],
    words: [
      { w: "运动", r: "yùndòng", t: "exercício, esporte" },
      { w: "游泳", r: "yóuyǒng", t: "nadar" },
      { w: "开始", r: "kāishǐ", t: "começar" },
      { w: "慢", r: "màn", t: "devagar, lento" },
      { w: "身体", r: "shēntǐ", t: "corpo, saúde" },
      { w: "生病", r: "shēngbìng", t: "ficar doente" }
    ],
    quiz: [
      { q: "Por que ele começou a nadar?", options: ["A esposa pediu", "Ele queria competir", "O médico disse para se exercitar mais", "A empresa oferecia aulas"], a: 2, why: "“医生告诉我要多运动。所以我开始学游泳。”" },
      { q: "O que ele achou na primeira vez na água?", options: ["Que a água estava fria demais", "Que era muito fácil", "Que a piscina era pequena", "Que o professor era bravo"], a: 0, why: "“我觉得水太冷了。”" },
      { q: "Quantas vezes por semana ele nada agora?", options: ["Uma", "Duas", "Todos os dias", "Três"], a: 3, why: "“现在我每个星期游三次。”" },
      { q: "O que a esposa diz sobre ele?", options: ["Que nada muito rápido", "Que agora raramente fica doente", "Que trabalha demais", "Que deveria correr"], a: 1, why: "“妻子说我现在很少生病了。”" }
    ]
  },
  {
    id: "zh-r-a2-5", level: "A2", kind: "diálogo", title: "去火车站怎么走？", titlePt: "Como chego à estação de trem?",
    lines: [
      { s: "游客：你好，请问，去火车站怎么走？", r: "Yóukè: Nǐ hǎo, qǐngwèn, qù huǒchēzhàn zěnme zǒu?", t: "Turista: Olá, com licença, como chego à estação de trem?" },
      { s: "路人：火车站离这儿有点儿远。", r: "Lùrén: Huǒchēzhàn lí zhèr yǒudiǎnr yuǎn.", t: "Pedestre: A estação fica um pouco longe daqui." },
      { s: "游客：我可以走路去吗？", r: "Yóukè: Wǒ kěyǐ zǒulù qù ma?", t: "Turista: Posso ir a pé?" },
      { s: "路人：走路要四十分钟，你最好坐地铁。", r: "Lùrén: Zǒulù yào sìshí fēnzhōng, nǐ zuìhǎo zuò dìtiě.", t: "Pedestre: A pé leva quarenta minutos; é melhor você pegar o metrô." },
      { s: "游客：地铁站在哪儿？", r: "Yóukè: Dìtiězhàn zài nǎr?", t: "Turista: Onde fica a estação de metrô?" },
      { s: "路人：你往前走，到第一个路口向右走。", r: "Lùrén: Nǐ wǎng qián zǒu, dào dì-yī gè lùkǒu xiàng yòu zǒu.", t: "Pedestre: Siga em frente e vire à direita no primeiro cruzamento." },
      { s: "路人：地铁站就在银行的旁边。", r: "Lùrén: Dìtiězhàn jiù zài yínháng de pángbiān.", t: "Pedestre: A estação de metrô fica bem ao lado do banco." },
      { s: "游客：我要坐几号线？", r: "Yóukè: Wǒ yào zuò jǐ hào xiàn?", t: "Turista: Que linha eu devo pegar?" },
      { s: "路人：坐二号线，坐三站就到了。", r: "Lùrén: Zuò èr hào xiàn, zuò sān zhàn jiù dào le.", t: "Pedestre: Pegue a linha 2; são só três estações." },
      { s: "游客：太好了，我的火车十点开。", r: "Yóukè: Tài hǎo le, wǒ de huǒchē shí diǎn kāi.", t: "Turista: Que ótimo, meu trem parte às dez." },
      { s: "路人：现在九点，你还有一个小时。", r: "Lùrén: Xiànzài jiǔ diǎn, nǐ hái yǒu yí gè xiǎoshí.", t: "Pedestre: Agora são nove; você ainda tem uma hora." },
      { s: "游客：非常感谢！", r: "Yóukè: Fēicháng gǎnxiè!", t: "Turista: Muito obrigado!" }
    ],
    words: [
      { w: "火车站", r: "huǒchēzhàn", t: "estação de trem" },
      { w: "远", r: "yuǎn", t: "longe" },
      { w: "地铁", r: "dìtiě", t: "metrô" },
      { w: "路口", r: "lùkǒu", t: "cruzamento" },
      { w: "银行", r: "yínháng", t: "banco" },
      { w: "往", r: "wǎng", t: "em direção a" }
    ],
    quiz: [
      { q: "Para onde o turista quer ir?", options: ["Ao banco", "Ao aeroporto", "Ao hotel", "À estação de trem"], a: 3, why: "Ele pergunta: “去火车站怎么走？”" },
      { q: "Quanto tempo leva a pé?", options: ["Dez minutos", "Quarenta minutos", "Uma hora", "Três minutos"], a: 1, why: "“走路要四十分钟，你最好坐地铁。”" },
      { q: "Onde fica a estação de metrô?", options: ["Ao lado do banco", "Atrás da escola", "Em frente ao hospital", "Dentro do shopping"], a: 0, why: "“地铁站就在银行的旁边。”" },
      { q: "Quantas estações ele precisa percorrer na linha 2?", options: ["Uma", "Duas", "Três", "Dez"], a: 2, why: "“坐二号线，坐三站就到了。”" }
    ]
  },
  {
    id: "zh-r-a2-6", level: "A2", kind: "artigo", title: "春节", titlePt: "O Ano-Novo Chinês",
    lines: [
      { s: "春节是中国最重要的节日。", r: "Chūnjié shì Zhōngguó zuì zhòngyào de jiérì.", t: "A Festa da Primavera é a festa mais importante da China." },
      { s: "春节一般在一月或者二月。", r: "Chūnjié yìbān zài yī yuè huòzhě èr yuè.", t: "Ela geralmente cai em janeiro ou fevereiro." },
      { s: "春节前，人们都要回家。", r: "Chūnjié qián, rénmen dōu yào huí jiā.", t: "Antes da festa, todos querem voltar para casa." },
      { s: "所以这个时候火车票很难买。", r: "Suǒyǐ zhège shíhou huǒchēpiào hěn nán mǎi.", t: "Por isso, nessa época é muito difícil comprar passagem de trem." },
      { s: "大家一起打扫房子。", r: "Dàjiā yìqǐ dǎsǎo fángzi.", t: "Todos limpam a casa juntos." },
      { s: "门上有红色的“福”字。", r: "Mén shàng yǒu hóngsè de “fú” zì.", t: "Na porta há o caractere “福” (felicidade) em vermelho." },
      { s: "除夕晚上，一家人一起吃年夜饭。", r: "Chúxī wǎnshang, yì jiā rén yìqǐ chī niányèfàn.", t: "Na véspera do Ano-Novo, a família toda janta junta." },
      { s: "北方人喜欢吃饺子，南方人常吃鱼。", r: "Běifāng rén xǐhuan chī jiǎozi, nánfāng rén cháng chī yú.", t: "No norte gostam de comer jiaozi; no sul costumam comer peixe." },
      { s: "孩子们最高兴，因为可以拿到红包。", r: "Háizimen zuì gāoxìng, yīnwèi kěyǐ nádào hóngbāo.", t: "As crianças são as mais felizes, porque ganham envelopes vermelhos." },
      { s: "红包里面有钱。", r: "Hóngbāo lǐmiàn yǒu qián.", t: "Dentro do envelope vermelho há dinheiro." },
      { s: "新年的第一天，大家说：“新年快乐！”", r: "Xīnnián de dì-yī tiān, dàjiā shuō: “Xīnnián kuàilè!”", t: "No primeiro dia do ano, todos dizem: “Feliz Ano-Novo!”" }
    ],
    words: [
      { w: "春节", r: "Chūnjié", t: "Festa da Primavera (Ano-Novo Chinês)" },
      { w: "节日", r: "jiérì", t: "festa, feriado" },
      { w: "打扫", r: "dǎsǎo", t: "limpar, varrer" },
      { w: "饺子", r: "jiǎozi", t: "jiaozi (pastelzinho cozido)" },
      { w: "红包", r: "hóngbāo", t: "envelope vermelho com dinheiro" },
      { w: "快乐", r: "kuàilè", t: "feliz" }
    ],
    quiz: [
      { q: "Quando costuma ser a Festa da Primavera?", options: ["Em março ou abril", "Em janeiro ou fevereiro", "Em dezembro", "Em setembro"], a: 1, why: "“春节一般在一月或者二月。”" },
      { q: "Por que é difícil comprar passagens de trem nessa época?", options: ["Porque todos voltam para casa", "Porque os trens param", "Porque ficam mais caras", "Porque as estações fecham"], a: 0, why: "“春节前，人们都要回家。所以这个时候火车票很难买。”" },
      { q: "O que as pessoas do norte gostam de comer?", options: ["Peixe", "Arroz doce", "Jiaozi", "Macarrão"], a: 2, why: "“北方人喜欢吃饺子，南方人常吃鱼。”" },
      { q: "Por que as crianças ficam tão felizes?", options: ["Não têm aula", "Comem doces", "Soltam fogos", "Ganham envelopes vermelhos com dinheiro"], a: 3, why: "“孩子们最高兴，因为可以拿到红包。红包里面有钱。”" }
    ]
  }
]);
