window.WRITING = window.WRITING || {};
window.WRITING.zh = {
  strokes: [
    { s: "一", name: "横 héng", desc: "Traço horizontal, da esquerda para a direita, levemente inclinado para cima.", ex: "三" },
    { s: "丨", name: "竖 shù", desc: "Traço vertical, de cima para baixo.", ex: "十" },
    { s: "丿", name: "撇 piě", desc: "Diagonal que desce da direita para a esquerda, afinando no final.", ex: "人" },
    { s: "㇏", name: "捺 nà", desc: "Diagonal que desce da esquerda para a direita, engrossando no final.", ex: "大" },
    { s: "丶", name: "点 diǎn", desc: "Ponto: um toque curto, em geral de cima para baixo e para a direita.", ex: "主" },
    { s: "㇀", name: "提 tí", desc: "Traço ascendente, de baixo à esquerda para cima à direita, afinando no final.", ex: "打" },
    { s: "㇕", name: "横折 héngzhé", desc: "Horizontal que dobra para baixo em ângulo, sem levantar a caneta; conta como um só traço.", ex: "口" },
    { s: "㇗", name: "竖折 shùzhé", desc: "Vertical que dobra para a direita em ângulo, num só movimento.", ex: "山" },
    { s: "乛", name: "横钩 hénggōu", desc: "Horizontal que termina com um pequeno gancho para baixo e para a esquerda.", ex: "买" },
    { s: "亅", name: "竖钩 shùgōu", desc: "Vertical que termina com um gancho para a esquerda.", ex: "小" },
    { s: "㇂", name: "斜钩 xiégōu", desc: "Curva longa que desce para a direita e termina com um gancho para cima.", ex: "我" },
    { s: "乚", name: "竖弯钩 shùwāngōu", desc: "Vertical que faz a curva para a direita e termina com um gancho para cima.", ex: "儿" }
  ],
  rules: [
    {
      title: "Ordem 1: horizontal antes do vertical (先横后竖)",
      explain: "Quando um traço horizontal cruza um vertical, o horizontal é escrito primeiro. Esta é a regra mais frequente e aparece dentro de inúmeros caracteres compostos. Se houver vários horizontais cruzados por um mesmo vertical, escrevem-se os horizontais e depois o vertical. A ordem correta dá equilíbrio ao caractere e é exigida pela escrita à mão no celular.",
      examples: [
        { s: "十", r: "shí", t: "dez (横, depois 竖)" },
        { s: "干", r: "gàn", t: "fazer (dois horizontais, depois o vertical)" },
        { s: "木", r: "mù", t: "árvore, madeira (横, 竖, 撇, 捺)" },
        { s: "丰", r: "fēng", t: "abundante (três horizontais, depois o vertical)" }
      ]
    },
    {
      title: "Ordem 2: diagonal esquerda antes da direita (先撇后捺)",
      explain: "Quando há um traço que cai para a esquerda (撇) e outro que cai para a direita (捺), o da esquerda vem primeiro. Isso vale tanto quando os dois se tocam no alto quanto quando se cruzam. A regra explica a forma de caracteres muito comuns, como 人, 八 e 文.",
      examples: [
        { s: "人", r: "rén", t: "pessoa" },
        { s: "八", r: "bā", t: "oito" },
        { s: "大", r: "dà", t: "grande (横, 撇, 捺)" },
        { s: "文", r: "wén", t: "escrita, cultura" }
      ]
    },
    {
      title: "Ordem 3: de cima para baixo (从上到下)",
      explain: "Os traços e os componentes de cima são escritos antes dos de baixo. Em caracteres de estrutura superior-inferior, termina-se toda a parte de cima antes de começar a de baixo. É o princípio geral que organiza a escrita, junto com o da esquerda para a direita.",
      examples: [
        { s: "三", r: "sān", t: "três" },
        { s: "二", r: "èr", t: "dois" },
        { s: "是", r: "shì", t: "ser (日 em cima, depois a parte de baixo)" },
        { s: "京", r: "jīng", t: "capital" }
      ]
    },
    {
      title: "Ordem 4: da esquerda para a direita (从左到右)",
      explain: "Os traços e os componentes da esquerda são escritos antes dos da direita. Em caracteres de estrutura esquerda-direita, escreve-se primeiro o componente esquerdo inteiro (muitas vezes o radical) e só depois o direito. Em caracteres de três partes, a ordem é esquerda, centro, direita.",
      examples: [
        { s: "川", r: "chuān", t: "rio" },
        { s: "你", r: "nǐ", t: "você (亻 primeiro, depois 尔)" },
        { s: "好", r: "hǎo", t: "bom (女 primeiro, depois 子)" },
        { s: "谢", r: "xiè", t: "agradecer (讠, 身, 寸)" }
      ]
    },
    {
      title: "Ordem 5: de fora para dentro (先外后内)",
      explain: "Quando um componente envolve outro por cima e pelos lados, escreve-se primeiro a moldura e depois o que está dentro. Isso vale para as molduras abertas embaixo, como 月, 同 e 门. A exceção importante são os componentes que envolvem por baixo, como 辶 e 廴: neles, escreve-se primeiro o conteúdo e por último a base (这, 远, 建).",
      examples: [
        { s: "月", r: "yuè", t: "lua, mês" },
        { s: "同", r: "tóng", t: "igual, junto" },
        { s: "问", r: "wèn", t: "perguntar (门 primeiro, depois 口)" },
        { s: "这", r: "zhè", t: "este (exceção: 文 primeiro, 辶 por último)" }
      ]
    },
    {
      title: "Ordem 6: entrar antes de fechar a porta (先进人后关门)",
      explain: "Nos caracteres totalmente fechados, escreve-se a moldura pela esquerda e por cima, depois o conteúdo, e só então o traço horizontal de baixo que fecha a caixa. Os chineses memorizam a regra com a imagem de uma casa: primeiro a pessoa entra, depois se fecha a porta. Se o traço de baixo fosse escrito antes, o conteúdo ficaria apertado e torto.",
      examples: [
        { s: "国", r: "guó", t: "país" },
        { s: "日", r: "rì", t: "sol, dia" },
        { s: "回", r: "huí", t: "voltar" },
        { s: "四", r: "sì", t: "quatro" }
      ]
    },
    {
      title: "Ordem 7: centro antes dos lados (先中间后两边)",
      explain: "Em formas simétricas com um traço central vertical dominante, o centro é escrito primeiro e depois os lados, da esquerda para a direita. O traço central serve de eixo e garante a simetria. Atenção às exceções: em 火 e no radical 忄 escrevem-se primeiro os pontos laterais.",
      examples: [
        { s: "小", r: "xiǎo", t: "pequeno" },
        { s: "水", r: "shuǐ", t: "água" },
        { s: "办", r: "bàn", t: "tratar, resolver (力 primeiro, depois os dois pontos)" },
        { s: "火", r: "huǒ", t: "fogo (exceção: os dois pontos vêm primeiro)" }
      ]
    },
    {
      title: "Estruturas do caractere: esquerda-direita, cima-baixo, moldura",
      explain: "Todo caractere cabe em um quadrado imaginário do mesmo tamanho, tenha 1 ou 20 traços. Dentro dele, os componentes se organizam em poucas estruturas: esquerda-direita (左右), cima-baixo (上下), moldura total (全包围) e moldura parcial (半包围); há também caracteres indivisíveis (独体字), como 人 e 水. Reconhecer a estrutura ajuda a ajustar as proporções: os componentes se estreitam ou se achatam para caber no quadrado. É por isso que 女 fica fino em 好 e 日 fica achatado em 是.",
      examples: [
        { s: "好", r: "hǎo", t: "bom (esquerda-direita: 女 + 子)" },
        { s: "是", r: "shì", t: "ser (cima-baixo: 日 + 疋)" },
        { s: "国", r: "guó", t: "país (moldura total: 囗 + 玉)" },
        { s: "床", r: "chuáng", t: "cama (moldura parcial: 广 + 木)" }
      ]
    },
    {
      title: "Componente de sentido + componente de som (形声字)",
      explain: "Mais de 80% dos caracteres são compostos fonossemânticos: uma parte sugere o campo de sentido (o radical) e a outra sugere a pronúncia. O radical costuma ficar à esquerda ou em cima, e o componente fonético à direita ou embaixo. A pista de som é aproximada, porque a língua mudou ao longo dos séculos: muitas vezes só a final ou só o tom coincide. Mesmo assim, conhecer os componentes transforma a memorização de traços soltos em combinação de peças conhecidas.",
      examples: [
        { s: "妈", r: "mā", t: "mãe (女 mulher + 马 mǎ)" },
        { s: "请", r: "qǐng", t: "pedir, por favor (讠 fala + 青 qīng)" },
        { s: "河", r: "hé", t: "rio (氵 água + 可 kě)" },
        { s: "菜", r: "cài", t: "verdura, prato (艹 planta + 采 cǎi)" }
      ]
    },
    {
      title: "Simplificados × tradicionais (简体字 / 繁体字)",
      explain: "A China continental, Singapura e a Malásia usam os caracteres simplificados, oficializados a partir dos anos 1950; Taiwan, Hong Kong e Macau usam os tradicionais. A simplificação reduziu traços de cerca de 2.000 caracteres, muitas vezes simplificando um componente inteiro: 言 virou 讠, 門 virou 门, 馬 virou 马. A língua é a mesma; muda apenas a forma gráfica. Este curso usa os simplificados, e quem os domina reconhece a maioria dos tradicionais pelo contexto e pelos componentes.",
      examples: [
        { s: "学", r: "xué", t: "estudar (tradicional: 學)" },
        { s: "马", r: "mǎ", t: "cavalo (tradicional: 馬)" },
        { s: "国", r: "guó", t: "país (tradicional: 國)" },
        { s: "爱", r: "ài", t: "amar (tradicional: 愛)" }
      ]
    },
    {
      title: "Pontuação: ， 。 、 ？ ！ “” 《》",
      explain: "Cada sinal de pontuação chinês ocupa o espaço de um caractere inteiro. O ponto final é um círculo 。 e a vírgula ， separa orações. Existe uma vírgula especial, 、 (顿号), usada apenas para separar itens de uma enumeração. As aspas são “ ” e os títulos de livros, filmes e músicas vão entre 《 》. Os sinais ？ e ！ são usados como em português, e dois-pontos ： introduzem falas e vêm depois do vocativo em cartas.",
      examples: [
        { s: "我买了苹果、香蕉和牛奶。", r: "Wǒ mǎile píngguǒ, xiāngjiāo hé niúnǎi.", t: "Comprei maçãs, bananas e leite. (、 na enumeração)" },
        { s: "他说：“你好吗？”", r: "Tā shuō: “Nǐ hǎo ma?”", t: "Ele disse: «Como vai?»" },
        { s: "我在看《西游记》。", r: "Wǒ zài kàn «Xīyóujì».", t: "Estou lendo «Jornada ao Oeste»." },
        { s: "太好了！", r: "Tài hǎo le!", t: "Que ótimo!" }
      ]
    },
    {
      title: "Sem espaços entre as palavras",
      explain: "O chinês é escrito sem espaços: os caracteres se sucedem a intervalos iguais e só a pontuação separa as frases. Cada caractere é uma sílaba, mas a maioria das palavras modernas tem dois caracteres, e cabe ao leitor agrupar as sílabas em palavras. Por isso aprender vocabulário em palavras inteiras, e não em caracteres isolados, torna a leitura muito mais rápida. Na transcrição em pinyin, ao contrário, as sílabas de uma mesma palavra são escritas juntas.",
      examples: [
        { s: "我是巴西人。", r: "Wǒ shì Bāxī rén.", t: "Eu sou brasileiro. (我 / 是 / 巴西 / 人)" },
        { s: "我喜欢学习中文。", r: "Wǒ xǐhuan xuéxí Zhōngwén.", t: "Gosto de estudar chinês. (我 / 喜欢 / 学习 / 中文)" },
        { s: "今天天气很好。", r: "Jīntiān tiānqì hěn hǎo.", t: "Hoje o tempo está muito bom. (今天 / 天气 / 很 / 好)" }
      ]
    },
    {
      title: "Números: 二 × 两 e a contagem por 万",
      explain: "Os números são escritos em caracteres (一, 二, 三… 十, 百, 千, 万) ou em algarismos arábicos, que predominam em datas, preços e dados. Para dizer «dois» de alguma coisa, antes de classificador, usa-se 两 (liǎng); 二 (èr) fica para contar, para ordinais, dezenas e números de telefone. Os números grandes são agrupados de quatro em quatro casas: 一万 é 10.000 e 一亿 é 100.000.000, de modo que 100.000 se diz 十万. O zero interno de um número é lido 零 (líng), e em cheques e contratos usam-se as formas antifraude 壹, 贰, 叁.",
      examples: [
        { s: "两个人", r: "liǎng ge rén", t: "duas pessoas (两 antes de classificador)" },
        { s: "第二课", r: "dì-èr kè", t: "segunda lição (二 nos ordinais)" },
        { s: "二十二", r: "èrshí'èr", t: "vinte e dois (二 nas dezenas e unidades)" },
        { s: "十万", r: "shí wàn", t: "cem mil (10 × 10.000)" }
      ]
    },
    {
      title: "Datas, horas e endereços: do maior para o menor",
      explain: "O chinês ordena as informações da unidade maior para a menor. A data é ano, mês, dia (年、月、日) e depois o dia da semana; a hora vem em seguida, com o período do dia antes do número. Os endereços começam pelo país e pela cidade e terminam no número do apartamento. Na frase, a expressão de tempo vem antes do verbo, logo depois do sujeito ou antes dele. Os anos são lidos algarismo por algarismo.",
      examples: [
        { s: "2026年12月25日", r: "èr líng èr liù nián shí'èr yuè èrshíwǔ rì", t: "25 de dezembro de 2026" },
        { s: "星期五下午三点半", r: "xīngqīwǔ xiàwǔ sān diǎn bàn", t: "sexta-feira, três e meia da tarde" },
        { s: "中国北京市朝阳区", r: "Zhōngguó Běijīng Shì Cháoyáng Qū", t: "distrito de Chaoyang, cidade de Pequim, China" },
        { s: "我明天早上八点上课。", r: "Wǒ míngtiān zǎoshang bā diǎn shàngkè.", t: "Amanhã às oito da manhã eu tenho aula." }
      ]
    },
    {
      title: "Digitar em chinês: entrada por pinyin (拼音输入法)",
      explain: "No celular e no computador, digita-se o pinyin sem tons e escolhe-se o caractere na lista de candidatos, com a barra de espaço ou o número correspondente. Digitar palavras e frases inteiras («nihao», «xiexie») dá sugestões muito mais precisas do que digitar sílaba por sílaba. A letra ü é digitada como «v» depois de n e l («nv» para 女, «lv» para 绿). O apóstrofo separa sílabas ambíguas, como em «xi'an» para 西安. Como há muitos homófonos, sempre confira o caractere escolhido antes de enviar.",
      examples: [
        { s: "你好", r: "nihao", t: "olá (digite a palavra inteira, sem tons)" },
        { s: "女儿", r: "nv'er", t: "filha (ü se digita com a tecla v)" },
        { s: "西安", r: "xi'an", t: "Xi'an (o apóstrofo separa as sílabas; sem ele sairia 先 xian)" },
        { s: "他 / 她 / 它", r: "ta", t: "ele / ela / isso (mesmo pinyin: escolha o caractere certo)" }
      ]
    },
    {
      title: "Caracteres parecidos (形近字)",
      explain: "Vários caracteres diferem apenas pelo comprimento de um traço, por um ponto ou por uma abertura. Em 己, 已 e 巳, a diferença é o quanto o último traço sobe: aberto, meio fechado e fechado. Em 未 e 末, e em 土 e 士, o que muda é qual traço horizontal é o mais longo. 日 é estreito e alto, 曰 é largo e baixo. Compare sempre os pares lado a lado e aprenda cada um dentro de uma palavra.",
      examples: [
        { s: "己 · 已 · 巳", r: "jǐ · yǐ · sì", t: "si mesmo (自己) · já (已经) · 6º ramo terrestre" },
        { s: "未 · 末", r: "wèi · mò", t: "ainda não (未来: traço de cima curto) · fim (周末: traço de cima longo)" },
        { s: "日 · 曰", r: "rì · yuē", t: "sol, dia (estreito) · dizer, em chinês clássico (largo)" },
        { s: "土 · 士", r: "tǔ · shì", t: "terra (traço de baixo longo) · soldado, letrado (traço de cima longo)" }
      ]
    }
  ],
  radicals: [
    { rad: "亻", name: "dān rén páng", mean: "pessoa", ex: [["你","nǐ","você"],["他","tā","ele"],["住","zhù","morar"]] },
    { rad: "氵", name: "sān diǎn shuǐ", mean: "água", ex: [["河","hé","rio"],["海","hǎi","mar"],["洗","xǐ","lavar"]] },
    { rad: "扌", name: "tí shǒu páng", mean: "mão", ex: [["打","dǎ","bater, jogar"],["找","zhǎo","procurar"],["推","tuī","empurrar"]] },
    { rad: "口", name: "kǒu zì páng", mean: "boca", ex: [["吃","chī","comer"],["喝","hē","beber"],["叫","jiào","chamar(-se)"]] },
    { rad: "女", name: "nǚ zì páng", mean: "mulher", ex: [["妈","mā","mãe"],["她","tā","ela"],["姐姐","jiějie","irmã mais velha"]] },
    { rad: "木", name: "mù zì páng", mean: "árvore, madeira", ex: [["树","shù","árvore"],["林","lín","bosque"],["桌子","zhuōzi","mesa"]] },
    { rad: "讠", name: "yán zì páng", mean: "fala, palavra", ex: [["说","shuō","falar"],["话","huà","fala, palavras"],["请","qǐng","pedir, por favor"]] },
    { rad: "纟", name: "jiǎo sī páng", mean: "seda, fio", ex: [["红","hóng","vermelho"],["给","gěi","dar"],["绿","lǜ","verde"]] },
    { rad: "忄", name: "shù xīn páng", mean: "coração, sentimento", ex: [["忙","máng","ocupado"],["快","kuài","rápido"],["怕","pà","ter medo"]] },
    { rad: "心", name: "xīn zì dǐ", mean: "coração, mente", ex: [["想","xiǎng","pensar, querer"],["忘","wàng","esquecer"],["意思","yìsi","significado"]] },
    { rad: "日", name: "rì zì páng", mean: "sol, dia", ex: [["明","míng","claro"],["时","shí","tempo, hora"],["晚","wǎn","tarde, noite"]] },
    { rad: "月", name: "yuè zì páng", mean: "lua; carne, corpo", ex: [["朋友","péngyou","amigo"],["脸","liǎn","rosto"],["衣服","yīfu","roupa"]] },
    { rad: "火", name: "huǒ zì páng", mean: "fogo", ex: [["烧","shāo","queimar"],["灯","dēng","lâmpada"],["烟","yān","fumaça, cigarro"]] },
    { rad: "灬", name: "sì diǎn dǐ", mean: "fogo (embaixo)", ex: [["热","rè","quente"],["点","diǎn","ponto; hora"],["照","zhào","iluminar, fotografar"]] },
    { rad: "土", name: "tí tǔ páng", mean: "terra", ex: [["地","dì","chão, terra"],["城","chéng","cidade"],["场","chǎng","praça, campo"]] },
    { rad: "钅", name: "jīn zì páng", mean: "metal, ouro", ex: [["钱","qián","dinheiro"],["银","yín","prata"],["错","cuò","errado"]] },
    { rad: "饣", name: "shí zì páng", mean: "comida", ex: [["饭","fàn","arroz cozido, refeição"],["饿","è","com fome"],["饺子","jiǎozi","jiaozi (pastelzinho chinês)"]] },
    { rad: "车", name: "chē zì páng", mean: "carro, veículo", ex: [["辆","liàng","classificador de veículos"],["轻","qīng","leve"],["转","zhuǎn","virar"]] },
    { rad: "足", name: "zú zì páng", mean: "pé", ex: [["跑","pǎo","correr"],["跳","tiào","pular"],["路","lù","caminho, rua"]] },
    { rad: "目", name: "mù zì páng", mean: "olho", ex: [["眼睛","yǎnjing","olhos"],["睡","shuì","dormir"],["看","kàn","olhar, ver"]] },
    { rad: "石", name: "shí zì páng", mean: "pedra", ex: [["碗","wǎn","tigela"],["号码","hàomǎ","número"],["硬","yìng","duro"]] },
    { rad: "禾", name: "hé mù páng", mean: "cereal", ex: [["秋","qiū","outono"],["种","zhòng","plantar"],["租","zū","alugar"]] },
    { rad: "米", name: "mǐ zì páng", mean: "arroz", ex: [["糖","táng","açúcar, bala"],["粉","fěn","pó, farinha"],["精彩","jīngcǎi","excelente, brilhante"]] },
    { rad: "⺮", name: "zhú zì tóu", mean: "bambu", ex: [["笔","bǐ","caneta, pincel"],["筷子","kuàizi","palitinhos (hashi)"],["篮球","lánqiú","basquete"]] },
    { rad: "艹", name: "cǎo zì tóu", mean: "grama, planta", ex: [["花","huā","flor"],["茶","chá","chá"],["菜","cài","verdura, prato"]] },
    { rad: "宀", name: "bǎo gài tóu", mean: "teto, casa", ex: [["家","jiā","casa, família"],["教室","jiàoshì","sala de aula"],["安","ān","paz, seguro"]] },
    { rad: "穴", name: "xué bǎo gài", mean: "caverna, buraco", ex: [["空","kōng","vazio"],["穿","chuān","vestir, atravessar"],["窗","chuāng","janela"]] },
    { rad: "雨", name: "yǔ zì tóu", mean: "chuva", ex: [["雪","xuě","neve"],["零","líng","zero"],["需要","xūyào","precisar"]] },
    { rad: "辶", name: "zǒu zhī páng", mean: "caminhar, movimento", ex: [["这","zhè","este"],["进","jìn","entrar"],["远","yuǎn","longe"]] },
    { rad: "彳", name: "shuāng rén páng", mean: "passo, caminho", ex: [["很","hěn","muito"],["往","wǎng","em direção a"],["得","děi","ter de"]] },
    { rad: "阝", name: "zuǒ ěr páng (à esquerda)", mean: "colina, monte", ex: [["院","yuàn","pátio, instituição"],["阳","yáng","sol; yang"],["除","chú","exceto, remover"]] },
    { rad: "阝", name: "yòu ěr páng (à direita)", mean: "cidade, vila", ex: [["都","dōu","todos"],["那","nà","aquele"],["邮局","yóujú","correio"]] },
    { rad: "刂", name: "lì dāo páng", mean: "faca, cortar", ex: [["到","dào","chegar"],["别","bié","não (faça); outro"],["刻","kè","quarto de hora; gravar"]] },
    { rad: "力", name: "lì zì páng", mean: "força", ex: [["动","dòng","mover"],["帮助","bāngzhù","ajudar"],["努力","nǔlì","esforçar-se"]] },
    { rad: "冫", name: "liǎng diǎn shuǐ", mean: "gelo", ex: [["冷","lěng","frio"],["冰","bīng","gelo"],["凉","liáng","fresco"]] },
    { rad: "广", name: "guǎng zì tóu", mean: "construção, abrigo", ex: [["店","diàn","loja"],["床","chuáng","cama"],["座","zuò","assento"]] },
    { rad: "疒", name: "bìng zì tóu", mean: "doença", ex: [["病","bìng","doença"],["疼","téng","doer"],["瘦","shòu","magro"]] },
    { rad: "厂", name: "chǎng zì tóu", mean: "penhasco, galpão", ex: [["餐厅","cāntīng","restaurante"],["历史","lìshǐ","história"],["厨房","chúfáng","cozinha"]] },
    { rad: "尸", name: "shī zì tóu", mean: "corpo deitado, telhado", ex: [["屋","wū","casa, cômodo"],["层","céng","andar, camada"],["邻居","línjū","vizinho"]] },
    { rad: "门", name: "mén zì kuàng", mean: "porta", ex: [["问","wèn","perguntar"],["间","jiān","entre; cômodo"],["新闻","xīnwén","notícia"]] },
    { rad: "囗", name: "guó zì kuàng", mean: "cerco, limite", ex: [["国","guó","país"],["公园","gōngyuán","parque"],["回","huí","voltar"]] },
    { rad: "山", name: "shān zì páng", mean: "montanha", ex: [["岛","dǎo","ilha"],["岁","suì","ano (de idade)"],["岸","àn","margem"]] },
    { rad: "田", name: "tián zì páng", mean: "campo cultivado", ex: [["男","nán","masculino"],["留","liú","ficar, deixar"],["世界","shìjiè","mundo"]] },
    { rad: "贝", name: "bèi zì páng", mean: "concha, dinheiro", ex: [["贵","guì","caro"],["费","fèi","taxa; gastar"],["购物","gòuwù","fazer compras"]] },
    { rad: "衤", name: "yī zì páng", mean: "roupa", ex: [["衬衫","chènshān","camisa"],["裤子","kùzi","calça"],["被","bèi","por (passiva); cobertor"]] },
    { rad: "礻", name: "shì zì páng", mean: "altar, divindade", ex: [["礼物","lǐwù","presente"],["祝","zhù","desejar (votos)"],["社会","shèhuì","sociedade"]] },
    { rad: "犭", name: "fǎn quǎn páng", mean: "animal, cão", ex: [["狗","gǒu","cachorro"],["猫","māo","gato"],["猪","zhū","porco"]] },
    { rad: "牜", name: "niú zì páng", mean: "boi, vaca", ex: [["动物","dòngwù","animal"],["特别","tèbié","especial"]] },
    { rad: "马", name: "mǎ zì páng", mean: "cavalo", ex: [["骑","qí","montar, andar de (bicicleta)"],["经验","jīngyàn","experiência"],["骗","piàn","enganar"]] },
    { rad: "鱼", name: "yú zì páng", mean: "peixe", ex: [["新鲜","xīnxiān","fresco"],["鲸鱼","jīngyú","baleia"]] },
    { rad: "鸟", name: "niǎo zì páng", mean: "ave", ex: [["鸡","jī","galinha, frango"],["鸭","yā","pato"],["鹅","é","ganso"]] },
    { rad: "虫", name: "chóng zì páng", mean: "inseto, bicho", ex: [["蛇","shé","cobra"],["虾","xiā","camarão"],["蚊子","wénzi","mosquito"]] },
    { rad: "页", name: "yè zì páng", mean: "cabeça; página", ex: [["题","tí","questão, tema"],["颜色","yánsè","cor"],["顶","dǐng","topo"]] },
    { rad: "攵", name: "fǎn wén páng", mean: "ação, golpear", ex: [["教","jiāo","ensinar"],["数","shù","número"],["放","fàng","pôr, soltar"]] },
    { rad: "欠", name: "qiàn zì páng", mean: "bocejo; dever, faltar", ex: [["歌","gē","canção"],["次","cì","vez"],["欧洲","Ōuzhōu","Europa"]] },
    { rad: "隹", name: "zhuī zì páng", mean: "ave de cauda curta", ex: [["难","nán","difícil"],["集合","jíhé","reunir-se"],["英雄","yīngxióng","herói"]] },
    { rad: "弓", name: "gōng zì páng", mean: "arco", ex: [["张","zhāng","abrir; classificador de folhas"],["弯","wān","curva"],["强","qiáng","forte"]] },
    { rad: "巾", name: "jīn zì páng", mean: "pano", ex: [["帽子","màozi","chapéu"],["带","dài","levar; faixa"],["帮","bāng","ajudar"]] },
    { rad: "王", name: "wáng zì páng (xié yù páng)", mean: "jade, rei", ex: [["现在","xiànzài","agora"],["球","qiú","bola"],["玩","wán","brincar, divertir-se"]] },
    { rad: "大", name: "dà zì tóu", mean: "grande", ex: [["太","tài","demais"],["天","tiān","céu, dia"],["奇怪","qíguài","estranho"]] },
    { rad: "子", name: "zǐ zì páng", mean: "criança", ex: [["孩子","háizi","criança"],["学","xué","estudar"],["字","zì","caractere"]] },
    { rad: "人", name: "rén zì tóu", mean: "pessoa (em cima)", ex: [["今天","jīntiān","hoje"],["会","huì","saber, poder; reunião"],["介绍","jièshào","apresentar"]] },
    { rad: "走", name: "zǒu zì páng", mean: "andar", ex: [["起","qǐ","levantar-se"],["超市","chāoshì","supermercado"],["赶","gǎn","apressar-se, alcançar"]] },
    { rad: "酉", name: "yǒu zì páng", mean: "jarro de vinho, fermentação", ex: [["醒","xǐng","acordar"],["酸","suān","azedo"],["醉","zuì","bêbado"]] },
    { rad: "耳", name: "ěr zì páng", mean: "orelha", ex: [["聊天","liáotiān","bater papo"],["聪明","cōngming","inteligente"]] },
    { rad: "又", name: "yòu zì páng", mean: "mão direita; de novo", ex: [["友","yǒu","amigo"],["双","shuāng","par"],["叔叔","shūshu","tio"]] },
    { rad: "白", name: "bái zì páng", mean: "branco", ex: [["的","de","partícula de posse/atributo"],["百","bǎi","cem"]] },
    { rad: "立", name: "lì zì páng", mean: "ficar em pé", ex: [["站","zhàn","ficar em pé; estação"],["儿童","értóng","criança"]] },
    { rad: "彡", name: "sān piě", mean: "enfeite, pelos", ex: [["电影","diànyǐng","filme"],["形状","xíngzhuàng","forma"],["彩色","cǎisè","colorido"]] },
    { rad: "方", name: "fāng zì páng", mean: "quadrado, direção", ex: [["旅游","lǚyóu","viajar a passeio"],["民族","mínzú","etnia, nação"],["旁边","pángbiān","ao lado"]] }
  ],
  models: [
    {
      title: "Autoapresentação (自我介绍)",
      level: "A1",
      explain: "Use na primeira aula, em um grupo novo ou no início de uma entrevista. A ordem habitual é: saudação (大家好), nome com 我叫…, nacionalidade com 我是…人, idade, onde mora e o que faz, gostos com 我喜欢… e um fecho cordial (认识你们很高兴 / 请多关照). Frases curtas com sujeito + verbo + objeto bastam.",
      text: [
        { s: "大家好！", r: "Dàjiā hǎo!", t: "Olá a todos!" },
        { s: "我叫卢卡斯，是巴西人。", r: "Wǒ jiào Lúkǎsī, shì Bāxī rén.", t: "Eu me chamo Lucas e sou brasileiro." },
        { s: "我今年二十八岁。", r: "Wǒ jīnnián èrshíbā suì.", t: "Tenho 28 anos." },
        { s: "我住在圣保罗，是一名工程师。", r: "Wǒ zhù zài Shèngbǎoluó, shì yì míng gōngchéngshī.", t: "Moro em São Paulo e sou engenheiro." },
        { s: "我喜欢听音乐和做饭。", r: "Wǒ xǐhuan tīng yīnyuè hé zuò fàn.", t: "Gosto de ouvir música e de cozinhar." },
        { s: "我学中文学了一年了。", r: "Wǒ xué Zhōngwén xuéle yì nián le.", t: "Estudo chinês há um ano." },
        { s: "我的中文还不太好。", r: "Wǒ de Zhōngwén hái bú tài hǎo.", t: "Meu chinês ainda não é muito bom." },
        { s: "认识你们很高兴，请多关照！", r: "Rènshi nǐmen hěn gāoxìng, qǐng duō guānzhào!", t: "É um prazer conhecer vocês; conto com a ajuda de todos!" }
      ]
    },
    {
      title: "Mensagem no WeChat (微信)",
      level: "A1",
      explain: "Mensagens entre amigos são curtas e diretas, com partículas de tom no final: 吧 para sugerir, 吗 para perguntar, 啊 para dar leveza. Para propor algo use 我们一起…吧 e, para confirmar, …怎么样？ As respostas típicas são 好啊, 没问题 e 好的. Chamar o amigo por 小 + sobrenome é carinhoso e muito comum.",
      text: [
        { s: "小王，你好！", r: "Xiǎo Wáng, nǐ hǎo!", t: "Oi, Xiao Wang!" },
        { s: "这个周六你有空吗？", r: "Zhège zhōuliù nǐ yǒu kòng ma?", t: "Você está livre neste sábado?" },
        { s: "我们一起去看电影吧！", r: "Wǒmen yìqǐ qù kàn diànyǐng ba!", t: "Vamos ver um filme juntos!" },
        { s: "好啊！几点？在哪儿见？", r: "Hǎo a! Jǐ diǎn? Zài nǎr jiàn?", t: "Boa! A que horas? Onde a gente se encontra?" },
        { s: "下午两点，在地铁站门口，怎么样？", r: "Xiàwǔ liǎng diǎn, zài dìtiězhàn ménkǒu, zěnmeyàng?", t: "Às duas da tarde, na entrada da estação de metrô, que tal?" },
        { s: "没问题！到时候见。", r: "Méi wèntí! Dào shíhou jiàn.", t: "Sem problema! Até lá." },
        { s: "好的，周六见！", r: "Hǎo de, zhōuliù jiàn!", t: "Combinado, até sábado!" }
      ]
    },
    {
      title: "Página de diário (日记)",
      level: "A2",
      explain: "A primeira linha traz a data (ano, mês, dia), o dia da semana e o tempo, tudo na mesma linha. O corpo conta os fatos em ordem cronológica, com 了 para ações concluídas e conectivos como 但是 e 虽然…但是…. A última frase costuma ser uma impressão pessoal sobre o dia. Cada parágrafo começa com recuo de dois caracteres.",
      text: [
        { s: "2026年10月3日　星期六　晴", r: "Èr líng èr liù nián shí yuè sān rì, xīngqīliù, qíng", t: "3 de outubro de 2026, sábado, sol" },
        { s: "今天是国庆假期，我和朋友去了长城。", r: "Jīntiān shì Guóqìng jiàqī, wǒ hé péngyou qùle Chángchéng.", t: "Hoje é feriado do Dia Nacional; fui à Grande Muralha com um amigo." },
        { s: "我们早上六点就起床了，坐了两个小时的车。", r: "Wǒmen zǎoshang liù diǎn jiù qǐchuáng le, zuòle liǎng ge xiǎoshí de chē.", t: "Acordamos já às seis da manhã e andamos duas horas de ônibus." },
        { s: "长城上人很多，但是风景非常美。", r: "Chángchéng shang rén hěn duō, dànshì fēngjǐng fēicháng měi.", t: "Havia muita gente na Muralha, mas a paisagem é lindíssima." },
        { s: "我们拍了很多照片。", r: "Wǒmen pāile hěn duō zhàopiàn.", t: "Tiramos muitas fotos." },
        { s: "中午我们吃了自己带的面包和水果。", r: "Zhōngwǔ wǒmen chīle zìjǐ dài de miànbāo hé shuǐguǒ.", t: "Ao meio-dia comemos o pão e as frutas que tínhamos levado." },
        { s: "回到家的时候，我累极了。", r: "Huí dào jiā de shíhou, wǒ lèi jí le.", t: "Quando cheguei em casa, estava exausto." },
        { s: "虽然很累，但是今天过得很开心。", r: "Suīrán hěn lèi, dànshì jīntiān guò de hěn kāixīn.", t: "Apesar do cansaço, o dia foi muito feliz." }
      ]
    },
    {
      title: "Convite (邀请信)",
      level: "A2",
      explain: "O convite escrito segue o formato de carta: vocativo seguido de dois-pontos na primeira linha, saudação 你好！ na linha seguinte e assinatura no final, à direita. O conteúdo responde a quatro perguntas: qual é a ocasião, quando, onde e o que haverá. Fórmulas úteis: 我想请你…, 你能来吗？ e 希望你能来！",
      text: [
        { s: "亲爱的李明：", r: "Qīn'ài de Lǐ Míng:", t: "Querido Li Ming," },
        { s: "你好！", r: "Nǐ hǎo!", t: "Olá!" },
        { s: "下个星期六是我的生日。", r: "Xià ge xīngqīliù shì wǒ de shēngrì.", t: "No próximo sábado é o meu aniversário." },
        { s: "我想请你来我家参加生日晚会。", r: "Wǒ xiǎng qǐng nǐ lái wǒ jiā cānjiā shēngrì wǎnhuì.", t: "Quero convidar você para a festa de aniversário na minha casa." },
        { s: "时间是晚上七点，地点是我家。", r: "Shíjiān shì wǎnshang qī diǎn, dìdiǎn shì wǒ jiā.", t: "O horário é às sete da noite e o local é a minha casa." },
        { s: "我会准备很多好吃的菜，还有蛋糕。", r: "Wǒ huì zhǔnbèi hěn duō hǎochī de cài, hái yǒu dàngāo.", t: "Vou preparar muitos pratos gostosos e também terá bolo." },
        { s: "你能来吗？请早点儿告诉我。", r: "Nǐ néng lái ma? Qǐng zǎodiǎnr gàosu wǒ.", t: "Você pode vir? Por favor, me avise o quanto antes." },
        { s: "希望你能来！", r: "Xīwàng nǐ néng lái!", t: "Espero que você possa vir!" },
        { s: "你的朋友：卢卡斯", r: "Nǐ de péngyou: Lúkǎsī", t: "Seu amigo, Lucas" }
      ]
    },
    {
      title: "E-mail formal de trabalho (正式邮件)",
      level: "B1",
      explain: "O e-mail formal abre com 尊敬的 + sobrenome + cargo e dois-pontos, seguido de 您好！ em linha própria. Usa-se sempre 您 em vez de 你 e vocabulário mais escrito: 与 no lugar de 和, 是否 no lugar de 吗, 如有 no lugar de 如果有. Depois de se identificar, vá direto ao assunto, mencione os anexos (请见附件) e peça resposta (期待您的回复). O fecho clássico é 此致 em uma linha e 敬礼！ na linha seguinte, seguido de nome e data.",
      text: [
        { s: "尊敬的王经理：", r: "Zūnjìng de Wáng jīnglǐ:", t: "Prezado gerente Wang," },
        { s: "您好！", r: "Nín hǎo!", t: "Olá! (forma respeitosa)" },
        { s: "我是ABC贸易公司的卢卡斯·席尔瓦。", r: "Wǒ shì ABC Màoyì Gōngsī de Lúkǎsī Xí'ěrwǎ.", t: "Sou Lucas Silva, da empresa ABC Comércio." },
        { s: "非常感谢您上周抽出时间与我们见面。", r: "Fēicháng gǎnxiè nín shàng zhōu chōuchū shíjiān yǔ wǒmen jiànmiàn.", t: "Agradeço muito por ter reservado um tempo para nos receber na semana passada." },
        { s: "关于下一次会议，我们希望安排在5月10日（星期五）下午两点。", r: "Guānyú xià yí cì huìyì, wǒmen xīwàng ānpái zài wǔ yuè shí rì (xīngqīwǔ) xiàwǔ liǎng diǎn.", t: "Quanto à próxima reunião, gostaríamos de marcá-la para 10 de maio (sexta-feira), às 14h." },
        { s: "不知您是否方便？", r: "Bù zhī nín shìfǒu fāngbiàn?", t: "Esse horário seria conveniente para o senhor?" },
        { s: "相关资料请见附件。", r: "Xiāngguān zīliào qǐng jiàn fùjiàn.", t: "O material correspondente segue em anexo." },
        { s: "如有任何问题，请随时与我联系。", r: "Rú yǒu rènhé wèntí, qǐng suíshí yǔ wǒ liánxì.", t: "Em caso de qualquer dúvida, entre em contato comigo a qualquer momento." },
        { s: "期待您的回复。", r: "Qīdài nín de huífù.", t: "Aguardo a sua resposta." },
        { s: "此致　敬礼！", r: "Cǐzhì jìnglǐ!", t: "Atenciosamente. (fecho formal fixo)" }
      ]
    },
    {
      title: "Pedido de dispensa (请假条)",
      level: "B1",
      explain: "O 请假条 é o bilhete padrão para pedir dispensa da aula ou do trabalho, e tem formato fixo: título centralizado, vocativo, motivo, período exato, pedido de aprovação (请您批准), fecho 此致 敬礼 e, no canto inferior direito, quem pede e a data. Seja breve e objetivo: motivo, datas e como vai compensar a ausência. Entre datas usa-se 至 («até») no registro escrito.",
      text: [
        { s: "请假条", r: "Qǐngjià tiáo", t: "Pedido de dispensa" },
        { s: "张老师：", r: "Zhāng lǎoshī:", t: "Professor(a) Zhang," },
        { s: "您好！", r: "Nín hǎo!", t: "Olá!" },
        { s: "我昨天晚上开始发烧、头疼。", r: "Wǒ zuótiān wǎnshang kāishǐ fāshāo, tóuténg.", t: "Ontem à noite comecei a ter febre e dor de cabeça." },
        { s: "医生说我需要在家休息两天。", r: "Yīshēng shuō wǒ xūyào zài jiā xiūxi liǎng tiān.", t: "O médico disse que preciso descansar em casa por dois dias." },
        { s: "因此，我想向您请假两天（3月12日至13日）。", r: "Yīncǐ, wǒ xiǎng xiàng nín qǐngjià liǎng tiān (sān yuè shí'èr rì zhì shísān rì).", t: "Por isso, gostaria de pedir dois dias de dispensa (de 12 a 13 de março)." },
        { s: "落下的课，我会找同学借笔记补上。", r: "Là xià de kè, wǒ huì zhǎo tóngxué jiè bǐjì bǔ shàng.", t: "Vou pedir as anotações a um colega para recuperar as aulas perdidas." },
        { s: "请您批准。", r: "Qǐng nín pīzhǔn.", t: "Peço a sua aprovação." },
        { s: "此致　敬礼！", r: "Cǐzhì jìnglǐ!", t: "Atenciosamente." },
        { s: "学生：卢卡斯　3月11日", r: "Xuésheng: Lúkǎsī, sān yuè shíyī rì", t: "Aluno: Lucas, 11 de março" }
      ]
    },
    {
      title: "Carta de agradecimento (感谢信)",
      level: "B2",
      explain: "A carta de agradecimento formal tem quatro movimentos: contexto, o que a pessoa fez por você (com exemplos concretos), a expressão solene de gratidão e os votos finais. Estruturas valorizadas: 不仅…还… (não só… mas também), 多亏了… (graças a), 在此，我向您表示衷心的感谢 (fórmula solene). Termina-se com votos introduzidos por 祝您… e com a assinatura indicando a relação (您的学生).",
      text: [
        { s: "尊敬的陈老师：", r: "Zūnjìng de Chén lǎoshī:", t: "Prezada professora Chen," },
        { s: "您好！", r: "Nín hǎo!", t: "Olá!" },
        { s: "时间过得真快，我在北京的留学生活就要结束了。", r: "Shíjiān guò de zhēn kuài, wǒ zài Běijīng de liúxué shēnghuó jiù yào jiéshù le.", t: "O tempo passa muito rápido: minha vida de intercambista em Pequim está prestes a terminar." },
        { s: "这一年里，您不仅耐心地教我中文，还在生活上给了我很多帮助。", r: "Zhè yì nián lǐ, nín bùjǐn nàixīn de jiāo wǒ Zhōngwén, hái zài shēnghuó shang gěile wǒ hěn duō bāngzhù.", t: "Neste ano, a senhora não só me ensinou chinês com paciência, como também me ajudou muito no dia a dia." },
        { s: "我刚来的时候，一句完整的话都说不好。", r: "Wǒ gāng lái de shíhou, yí jù wánzhěng de huà dōu shuō bu hǎo.", t: "Quando cheguei, não conseguia dizer direito nem uma frase completa." },
        { s: "多亏了您的鼓励，我才有信心坚持下来。", r: "Duōkuīle nín de gǔlì, wǒ cái yǒu xìnxīn jiānchí xiàlái.", t: "Foi graças ao seu incentivo que tive confiança para persistir." },
        { s: "在此，我向您表示衷心的感谢。", r: "Zài cǐ, wǒ xiàng nín biǎoshì zhōngxīn de gǎnxiè.", t: "Por meio desta, expresso à senhora a minha sincera gratidão." },
        { s: "回国以后，我一定会继续努力学习中文。", r: "Huíguó yǐhòu, wǒ yídìng huì jìxù nǔlì xuéxí Zhōngwén.", t: "Depois de voltar ao meu país, com certeza continuarei estudando chinês com empenho." },
        { s: "祝您身体健康，工作顺利！", r: "Zhù nín shēntǐ jiànkāng, gōngzuò shùnlì!", t: "Desejo-lhe saúde e sucesso no trabalho!" },
        { s: "您的学生：卢卡斯", r: "Nín de xuésheng: Lúkǎsī", t: "Seu aluno, Lucas" }
      ]
    },
    {
      title: "Redação de opinião (议论文)",
      level: "B2",
      explain: "É o formato da redação do HSK 5 e de trabalhos escolares: apresentar o tema, declarar a tese (我认为…), dar argumentos ordenados (首先…其次…), admitir uma objeção e respondê-la (当然…然而…) e concluir (总之…因此…). Use conectivos escritos como 从而, 然而, 既…又… e 只要…就…. Na folha quadriculada, cada parágrafo começa com dois quadrados em branco e cada sinal de pontuação ocupa um quadrado.",
      text: [
        { s: "近年来，越来越多的公司开始实行在家办公。", r: "Jìnnián lái, yuè lái yuè duō de gōngsī kāishǐ shíxíng zài jiā bàngōng.", t: "Nos últimos anos, cada vez mais empresas começaram a adotar o trabalho em casa." },
        { s: "我认为，在家办公利大于弊，值得推广。", r: "Wǒ rènwéi, zài jiā bàngōng lì dà yú bì, zhídé tuīguǎng.", t: "Considero que o trabalho em casa tem mais vantagens do que desvantagens e merece ser difundido." },
        { s: "首先，员工不用每天花时间上下班，可以把精力放在工作和家庭上。", r: "Shǒuxiān, yuángōng búyòng měi tiān huā shíjiān shàngxiàbān, kěyǐ bǎ jīnglì fàng zài gōngzuò hé jiātíng shang.", t: "Em primeiro lugar, os funcionários não precisam gastar tempo todo dia indo e voltando do trabalho e podem concentrar a energia no trabalho e na família." },
        { s: "其次，公司可以节省办公室的租金，从而降低成本。", r: "Qícì, gōngsī kěyǐ jiéshěng bàngōngshì de zūjīn, cóng'ér jiàngdī chéngběn.", t: "Em segundo lugar, a empresa pode economizar o aluguel do escritório e, assim, reduzir custos." },
        { s: "当然，在家办公也有缺点，比如同事之间的交流会减少。", r: "Dāngrán, zài jiā bàngōng yě yǒu quēdiǎn, bǐrú tóngshì zhījiān de jiāoliú huì jiǎnshǎo.", t: "É claro que o trabalho em casa também tem pontos fracos; por exemplo, a comunicação entre colegas diminui." },
        { s: "然而，只要每周安排一两天到公司开会，这个问题就能得到解决。", r: "Rán'ér, zhǐyào měi zhōu ānpái yì-liǎng tiān dào gōngsī kāihuì, zhège wèntí jiù néng dédào jiějué.", t: "No entanto, basta reservar um ou dois dias por semana para reuniões na empresa e esse problema pode ser resolvido." },
        { s: "总之，在家办公既提高了效率，又改善了生活质量。", r: "Zǒngzhī, zài jiā bàngōng jì tígāole xiàolǜ, yòu gǎishànle shēnghuó zhìliàng.", t: "Em suma, o trabalho em casa tanto aumenta a eficiência quanto melhora a qualidade de vida." },
        { s: "因此，我相信它会成为未来重要的工作方式之一。", r: "Yīncǐ, wǒ xiāngxìn tā huì chéngwéi wèilái zhòngyào de gōngzuò fāngshì zhī yī.", t: "Por isso, acredito que ele se tornará uma das formas de trabalho importantes do futuro." }
      ]
    }
  ]
};
