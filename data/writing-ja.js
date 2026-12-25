window.WRITING = window.WRITING || {};
window.WRITING.ja = {
  rules: [
    {
      title: "Três escritas: hiragana, katakana e kanji",
      explain: "O japonês mistura três escritas na mesma frase. O kanji escreve o núcleo de sentido das palavras (substantivos, radicais de verbos e adjetivos). O hiragana escreve as partículas, as terminações gramaticais e as palavras sem kanji usual. O katakana escreve palavras de origem estrangeira, nomes estrangeiros, onomatopeias e termos que se quer destacar. Como não há espaços, é essa alternância de escritas que mostra onde cada palavra começa e termina.",
      examples: [
        { s: "私はコーヒーを飲みます。", r: "Watashi wa kōhī o nomimasu.", t: "Eu bebo café. (kanji 私/飲, hiragana は/を/みます, katakana コーヒー)" },
        { s: "食べる", r: "taberu", t: "comer (kanji para o sentido + hiragana para a terminação)" },
        { s: "ブラジル", r: "Burajiru", t: "Brasil (nome estrangeiro em katakana)" },
        { s: "ワンワン", r: "wanwan", t: "au-au (onomatopeia em katakana)" }
      ]
    },
    {
      title: "Ordem dos traços 1: de cima para baixo, da esquerda para a direita",
      explain: "Todo caractere japonês tem uma ordem fixa de traços (kakijun). O princípio mais geral é começar pelo alto e descer, e começar pela esquerda e ir para a direita. Em kanji compostos, escreve-se primeiro a parte de cima ou a parte esquerda inteira e só depois a outra. Seguir a ordem deixa a letra equilibrada, facilita a escrita rápida e ajuda os aplicativos de reconhecimento de escrita à mão.",
      examples: [
        { s: "三", r: "san", t: "três (três traços horizontais, de cima para baixo)" },
        { s: "川", r: "kawa", t: "rio (três traços verticais, da esquerda para a direita)" },
        { s: "言", r: "gen", t: "palavra, dizer (do traço superior até a boca 口 embaixo)" },
        { s: "林", r: "hayashi", t: "bosque (primeiro a árvore da esquerda, depois a da direita)" }
      ]
    },
    {
      title: "Ordem dos traços 2: horizontal antes do vertical",
      explain: "Quando um traço horizontal e um vertical se cruzam, em geral o horizontal vem primeiro. Isso vale para 十, 木, 土 e para a maioria dos kanji que contêm essas formas. Há exceções que precisam ser memorizadas: em 田, por exemplo, o traço vertical do meio é escrito antes do horizontal do meio. Na dúvida, consulte um dicionário com animação dos traços.",
      examples: [
        { s: "十", r: "jū", t: "dez (horizontal, depois vertical)" },
        { s: "木", r: "ki", t: "árvore (horizontal, vertical, depois os dois traços diagonais)" },
        { s: "土", r: "tsuchi", t: "terra (horizontal, vertical, horizontal de baixo)" },
        { s: "田", r: "ta", t: "arrozal (exceção: o vertical interno vem antes do horizontal interno)" }
      ]
    },
    {
      title: "Ordem dos traços 3: centro, diagonais e fechamento",
      explain: "Em formas simétricas, o traço central vem antes dos laterais (小, 水). O traço diagonal para a esquerda vem antes do diagonal para a direita (人, 文). Nos kanji com moldura, escreve-se a moldura, depois o conteúdo, e o traço que fecha embaixo fica por último (国, 日). Um traço que atravessa o caractere inteiro, na vertical ou na horizontal, é o último (中, 車, 女).",
      examples: [
        { s: "小", r: "shō", t: "pequeno (centro primeiro, depois esquerda e direita)" },
        { s: "人", r: "hito", t: "pessoa (diagonal esquerda antes da direita)" },
        { s: "国", r: "kuni", t: "país (moldura, conteúdo 玉, e só então o traço de baixo)" },
        { s: "中", r: "naka", t: "meio (o traço vertical que atravessa é o último)" }
      ]
    },
    {
      title: "Dakuten ( ゛) e handakuten ( ゜)",
      explain: "Os dois tracinhos (dakuten) no canto superior direito tornam a consoante sonora: k→g, s→z, t→d, h→b. O circulinho (handakuten) só aparece na linha do H e produz o som de P. Atenção às pronúncias irregulares: じ e ぢ soam «ji», ず e づ soam «zu». O mesmo sistema vale para o katakana.",
      examples: [
        { s: "か → が", r: "ka → ga", t: "k passa a g" },
        { s: "は → ば → ぱ", r: "ha → ba → pa", t: "h passa a b (dakuten) ou p (handakuten)" },
        { s: "でんわ", r: "denwa", t: "telefone" },
        { s: "えんぴつ", r: "enpitsu", t: "lápis" }
      ]
    },
    {
      title: "Yōon: ゃ ゅ ょ pequenos",
      explain: "Um kana da coluna do I (き, し, ち, に, ひ, み, り, ぎ, じ, び, ぴ) seguido de ゃ, ゅ ou ょ em tamanho pequeno forma uma única sílaba: きゃ kya, しゅ shu, ちょ cho. O tamanho muda o sentido: com o kana grande, são duas sílabas separadas. Na escrita à mão, o kana pequeno ocupa mais ou menos um quarto do quadrado, embaixo à esquerda na escrita horizontal. No katakana funciona igual: キャ, シュ, チョ.",
      examples: [
        { s: "しゃしん", r: "shashin", t: "fotografia" },
        { s: "りょこう", r: "ryokō", t: "viagem" },
        { s: "びょういん", r: "byōin", t: "hospital (ょ pequeno)" },
        { s: "びよういん", r: "biyōin", t: "salão de beleza (よ grande: outra palavra!)" }
      ]
    },
    {
      title: "O っ pequeno (sokuon)",
      explain: "O っ pequeno não é pronunciado como «tsu»: ele indica uma pequena pausa que dobra a consoante seguinte. Na romanização, isso aparece como consoante dupla: きって = kitte. Ele ocorre antes de sons como k, s, t e p; no katakana (ッ) também aparece antes de outras consoantes em palavras estrangeiras. Esquecer o っ muda a palavra, então ouça e escreva com atenção.",
      examples: [
        { s: "きって", r: "kitte", t: "selo (compare: きて kite = venha)" },
        { s: "がっこう", r: "gakkō", t: "escola" },
        { s: "ざっし", r: "zasshi", t: "revista" },
        { s: "ベッド", r: "beddo", t: "cama" }
      ]
    },
    {
      title: "Vogais longas: hiragana × ー do katakana",
      explain: "No hiragana, a vogal longa é escrita acrescentando outro kana de vogal: ああ, いい, うう. O «ē» longo normalmente se escreve えい e o «ō» longo se escreve おう; em poucas palavras nativas usa-se ええ e おお (おねえさん, おおきい). No katakana, usa-se o traço ー para qualquer vogal longa; na escrita vertical esse traço também fica vertical. A duração distingue palavras: おばさん (tia) × おばあさん (avó).",
      examples: [
        { s: "おかあさん", r: "okāsan", t: "mãe (ā = あ + あ)" },
        { s: "せんせい", r: "sensei", t: "professor (えい soa como ē longo)" },
        { s: "とうきょう", r: "Tōkyō", t: "Tóquio (ō = お + う)" },
        { s: "コーヒー", r: "kōhī", t: "café (ー alonga a vogal no katakana)" }
      ]
    },
    {
      title: "Partículas escritas は, へ e を",
      explain: "Três partículas têm grafia histórica diferente da pronúncia. A partícula de tópico soa «wa», mas se escreve は. A partícula de direção soa «e», mas se escreve へ. A partícula de objeto direto soa «o» e se escreve を, um kana usado praticamente só para isso. Por isso こんにちは e こんばんは terminam em は: a origem é a partícula de tópico.",
      examples: [
        { s: "わたしは がくせいです。", r: "Watashi wa gakusei desu.", t: "Eu sou estudante." },
        { s: "がっこうへ いきます。", r: "Gakkō e ikimasu.", t: "Vou à escola." },
        { s: "みずを のみます。", r: "Mizu o nomimasu.", t: "Bebo água." },
        { s: "こんにちは", r: "konnichiwa", t: "olá, boa tarde" }
      ]
    },
    {
      title: "Okurigana: o hiragana que acompanha o kanji",
      explain: "Okurigana é o trecho em hiragana que vem depois do kanji em verbos e adjetivos. O kanji carrega o sentido e o okurigana mostra a flexão: tempo, negação, polidez. Ao conjugar, só o okurigana muda; o kanji permanece. Ele também ajuda a saber qual leitura usar: 行く é «iku», 行う é «okonau».",
      examples: [
        { s: "食べる → 食べた", r: "taberu → tabeta", t: "comer → comeu" },
        { s: "高い → 高くない", r: "takai → takakunai", t: "alto/caro → não é alto/caro" },
        { s: "行く / 行う", r: "iku / okonau", t: "ir / realizar (mesmo kanji, okurigana diferente)" },
        { s: "明るい", r: "akarui", t: "claro, iluminado" }
      ]
    },
    {
      title: "On'yomi e kun'yomi: as duas leituras do kanji",
      explain: "A maioria dos kanji tem pelo menos duas leituras. A kun'yomi é a leitura japonesa nativa, comum quando o kanji aparece sozinho ou com okurigana. A on'yomi vem do chinês antigo e predomina nas palavras formadas por dois ou mais kanji. Há exceções nos dois sentidos, então o mais eficiente é aprender cada kanji dentro de palavras reais, e não como lista de leituras soltas.",
      examples: [
        { s: "山 / 富士山", r: "yama / Fujisan", t: "montanha (kun) / Monte Fuji (on)" },
        { s: "水 / 水曜日", r: "mizu / suiyōbi", t: "água (kun) / quarta-feira (on)" },
        { s: "人 / 日本人", r: "hito / Nihonjin", t: "pessoa (kun) / japonês (on)" },
        { s: "新しい / 新聞", r: "atarashii / shinbun", t: "novo (kun) / jornal (on)" }
      ]
    },
    {
      title: "Pontuação: 。 、 「」 ・",
      explain: "O ponto final é o círculo 。 (kuten) e a vírgula é 、 (tōten); cada sinal ocupa um quadrado inteiro. As aspas são os colchetes 「」; para citar dentro de uma citação e para títulos de obras usa-se 『』. O ponto médio ・ separa itens de uma lista e as partes de nomes estrangeiros em katakana. Em textos formais, a pergunta termina com か。 sem ponto de interrogação; ？ e ！ aparecem em mensagens e textos informais.",
      examples: [
        { s: "今日は、雨です。", r: "Kyō wa, ame desu.", t: "Hoje está chovendo." },
        { s: "「おはよう」と言いました。", r: "«Ohayō» to iimashita.", t: "Disse «bom dia»." },
        { s: "ルーカス・シルバ", r: "Rūkasu Shiruba", t: "Lucas Silva (ponto médio entre nome e sobrenome)" },
        { s: "どこへ行きますか。", r: "Doko e ikimasu ka.", t: "Aonde você vai? (sem ？ no texto formal)" }
      ]
    },
    {
      title: "Direção da escrita: tategaki e yokogaki",
      explain: "O japonês pode ser escrito de duas maneiras. No tategaki (vertical), lê-se de cima para baixo e as colunas avançam da direita para a esquerda; é o padrão de romances, jornais, mangás e cartas tradicionais. No yokogaki (horizontal), lê-se da esquerda para a direita, como em português; é o padrão da internet, de e-mails e de textos técnicos. No vertical, os kana pequenos ficam no canto superior direito do quadrado e o traço ー fica em pé. Livros em tategaki abrem ao contrário dos nossos: a capa fica do lado que para nós seria o verso.",
      examples: [
        { s: "縦書き", r: "tategaki", t: "escrita vertical" },
        { s: "横書き", r: "yokogaki", t: "escrita horizontal" },
        { s: "原稿用紙", r: "genkō yōshi", t: "papel quadriculado para redação (um caractere por quadrado)" }
      ]
    },
    {
      title: "Números e contadores na escrita",
      explain: "Na escrita horizontal usam-se normalmente algarismos arábicos (３人, 2026年); na vertical e em textos tradicionais, os numerais em kanji (一, 二, 三… 十, 百, 千, 万). Os números grandes são agrupados de quatro em quatro casas: 一万 é 10.000 e 一億 é 100.000.000. O número quase sempre vem seguido de um contador conforme o tipo de coisa: 人 para pessoas, 枚 para objetos planos, 本 para objetos compridos, 個 para objetos pequenos. Algumas leituras são irregulares e precisam ser decoradas, como 一人 (hitori), 二人 (futari) e 二十日 (hatsuka).",
      examples: [
        { s: "三人", r: "sannin", t: "três pessoas" },
        { s: "切手を五枚", r: "kitte o gomai", t: "cinco selos (枚: objetos planos)" },
        { s: "一万円", r: "ichiman-en", t: "dez mil ienes" },
        { s: "十二月二十日", r: "jūnigatsu hatsuka", t: "20 de dezembro (leitura irregular de 二十日)" }
      ]
    },
    {
      title: "Furigana: a leitura ao lado do kanji",
      explain: "Furigana são kana pequenos colocados acima do kanji (na escrita horizontal) ou à direita dele (na vertical) para indicar a leitura. Aparecem em livros infantis, mangás, materiais para estudantes e sempre que um kanji é raro ou um nome próprio tem leitura incomum. Em formulários, o campo フリガナ pede que você escreva a leitura do seu nome em katakana. Em texto simples, costuma-se pôr a leitura entre parênteses depois da palavra.",
      examples: [
        { s: "漢字（かんじ）", r: "kanji", t: "kanji, caractere chinês" },
        { s: "薔薇（ばら）", r: "bara", t: "rosa (kanji raro, quase sempre com furigana)" },
        { s: "大人（おとな）", r: "otona", t: "adulto (leitura especial da palavra inteira)" },
        { s: "フリガナ：シルバ", r: "furigana: Shiruba", t: "campo de leitura do nome em formulários" }
      ]
    },
    {
      title: "Digitar em japonês: entrada por rōmaji (IME)",
      explain: "No computador e no celular, o mais comum é digitar em letras latinas e o IME converte para kana. Depois aperta-se a barra de espaço para escolher o kanji correto e Enter para confirmar. Digita-se a grafia, não a pronúncia: a partícula は é «ha», を é «wo» e へ é «he». O ん sozinho ou antes de vogal e de N pede «nn»; o っ sai ao dobrar a consoante («kitte»); os kana pequenos isolados saem com «x» ou «l» na frente («xtu» = っ, «xya» = ゃ). A tecla F7 (ou a opção equivalente) converte o trecho para katakana.",
      examples: [
        { s: "こんにちは", r: "konnnichiha", t: "ん antes de に pede «nn»; a partícula は se digita «ha»" },
        { s: "きって", r: "kitte", t: "consoante dobrada produz o っ pequeno" },
        { s: "しゃしんをとる", r: "shashinwotoru", t: "を se digita «wo»; depois, espaço para converter em 写真を撮る" },
        { s: "つづく", r: "tuduku", t: "づ se digita «du» (continua)" }
      ]
    }
  ],
  radicals: [
    { rad: "亻", name: "ninben", mean: "pessoa", ex: [["休む","やすむ","descansar"],["体","からだ","corpo"],["作る","つくる","fazer"]] },
    { rad: "氵", name: "sanzui", mean: "água", ex: [["海","うみ","mar"],["泳ぐ","およぐ","nadar"],["池","いけ","lago"]] },
    { rad: "扌", name: "tehen", mean: "mão", ex: [["持つ","もつ","segurar, ter"],["押す","おす","empurrar"],["指","ゆび","dedo"]] },
    { rad: "口", name: "kuchihen", mean: "boca", ex: [["味","あじ","sabor"],["呼ぶ","よぶ","chamar"],["吸う","すう","aspirar"]] },
    { rad: "女", name: "onnahen", mean: "mulher", ex: [["姉","あね","irmã mais velha"],["妹","いもうと","irmã mais nova"],["好き","すき","gostar"]] },
    { rad: "木", name: "kihen", mean: "árvore, madeira", ex: [["林","はやし","bosque"],["村","むら","aldeia"],["机","つくえ","escrivaninha"]] },
    { rad: "言", name: "gonben", mean: "fala, palavra", ex: [["話す","はなす","falar"],["読む","よむ","ler"],["説明","せつめい","explicação"]] },
    { rad: "糸", name: "itohen", mean: "fio", ex: [["紙","かみ","papel"],["線","せん","linha"],["結ぶ","むすぶ","amarrar"]] },
    { rad: "忄", name: "risshinben", mean: "coração, sentimento", ex: [["忙しい","いそがしい","ocupado"],["性格","せいかく","personalidade"],["慣れる","なれる","acostumar-se"]] },
    { rad: "心", name: "kokoro", mean: "coração, mente", ex: [["思う","おもう","pensar, achar"],["悪い","わるい","ruim"],["急ぐ","いそぐ","apressar-se"]] },
    { rad: "日", name: "hihen (nichihen)", mean: "sol, dia", ex: [["明るい","あかるい","claro"],["時間","じかん","tempo, hora"],["晴れ","はれ","tempo bom"]] },
    { rad: "月", name: "tsukihen", mean: "lua, mês", ex: [["服","ふく","roupa"],["朝","あさ","manhã"],["期間","きかん","período"]] },
    { rad: "月", name: "nikuzuki", mean: "carne, parte do corpo", ex: [["腕","うで","braço"],["胸","むね","peito"],["背","せ","costas, estatura"]] },
    { rad: "火", name: "hihen", mean: "fogo", ex: [["焼く","やく","assar, queimar"],["燃える","もえる","pegar fogo"],["煙","けむり","fumaça"]] },
    { rad: "灬", name: "rekka (renga)", mean: "fogo (embaixo)", ex: [["熱い","あつい","quente"],["点","てん","ponto"],["無理","むり","impossível"]] },
    { rad: "土", name: "tsuchihen", mean: "terra", ex: [["地図","ちず","mapa"],["場所","ばしょ","lugar"],["坂","さか","ladeira"]] },
    { rad: "金", name: "kanehen", mean: "metal, ouro", ex: [["銀行","ぎんこう","banco"],["鉄","てつ","ferro"],["針","はり","agulha"]] },
    { rad: "飠", name: "shokuhen", mean: "comida", ex: [["飲む","のむ","beber"],["ご飯","ごはん","arroz cozido, refeição"],["図書館","としょかん","biblioteca"]] },
    { rad: "車", name: "kurumahen", mean: "carro, roda", ex: [["転ぶ","ころぶ","cair"],["軽い","かるい","leve"],["輸入","ゆにゅう","importação"]] },
    { rad: "足", name: "ashihen", mean: "pé", ex: [["道路","どうろ","estrada"],["踊る","おどる","dançar"],["距離","きょり","distância"]] },
    { rad: "目", name: "mehen", mean: "olho", ex: [["眠い","ねむい","com sono"],["眼鏡","めがね","óculos"],["瞳","ひとみ","pupila"]] },
    { rad: "石", name: "ishihen", mean: "pedra", ex: [["砂","すな","areia"],["確か","たしか","certo, seguro"],["研究","けんきゅう","pesquisa"]] },
    { rad: "禾", name: "nogihen", mean: "cereal, espiga", ex: [["秋","あき","outono"],["私","わたし","eu"],["科学","かがく","ciência"]] },
    { rad: "米", name: "komehen", mean: "arroz", ex: [["粉","こな","farinha, pó"],["砂糖","さとう","açúcar"],["精神","せいしん","espírito, mente"]] },
    { rad: "⺮", name: "takekanmuri", mean: "bambu", ex: [["箱","はこ","caixa"],["答え","こたえ","resposta"],["筆","ふで","pincel"]] },
    { rad: "艹", name: "kusakanmuri", mean: "grama, planta", ex: [["花","はな","flor"],["薬","くすり","remédio"],["お茶","おちゃ","chá"]] },
    { rad: "宀", name: "ukanmuri", mean: "teto, casa", ex: [["家","いえ","casa"],["教室","きょうしつ","sala de aula"],["安い","やすい","barato"]] },
    { rad: "雨", name: "amekanmuri", mean: "chuva", ex: [["雪","ゆき","neve"],["雲","くも","nuvem"],["電気","でんき","eletricidade"]] },
    { rad: "辶", name: "shinnyō", mean: "caminhar, movimento", ex: [["道","みち","caminho"],["近い","ちかい","perto"],["送る","おくる","enviar"]] },
    { rad: "彳", name: "gyōninben", mean: "ir, caminho", ex: [["待つ","まつ","esperar"],["後ろ","うしろ","atrás"],["往復","おうふく","ida e volta"]] },
    { rad: "阝", name: "kozatohen (à esquerda)", mean: "colina, barranco", ex: [["階段","かいだん","escada"],["病院","びょういん","hospital"],["降りる","おりる","descer"]] },
    { rad: "阝", name: "ōzato (à direita)", mean: "vila, cidade", ex: [["都","みやこ","capital"],["部屋","へや","quarto"],["郵便","ゆうびん","correio"]] },
    { rad: "刂", name: "rittō", mean: "faca, cortar", ex: [["別れる","わかれる","separar-se"],["割る","わる","quebrar, dividir"],["利用","りよう","uso"]] },
    { rad: "力", name: "chikara", mean: "força", ex: [["動く","うごく","mover-se"],["助ける","たすける","ajudar"],["勉強","べんきょう","estudo"]] },
    { rad: "冫", name: "nisui", mean: "gelo", ex: [["冷たい","つめたい","gelado"],["凍る","こおる","congelar"]] },
    { rad: "广", name: "madare", mean: "construção, abrigo", ex: [["店","みせ","loja"],["広い","ひろい","amplo"],["庭","にわ","jardim"]] },
    { rad: "疒", name: "yamaidare", mean: "doença", ex: [["病気","びょうき","doença"],["痛い","いたい","dolorido"],["疲れる","つかれる","cansar-se"]] },
    { rad: "尸", name: "shikabane", mean: "corpo deitado, telhado", ex: [["屋根","やね","telhado"],["届く","とどく","chegar, ser entregue"],["居る","いる","estar (seres vivos)"]] },
    { rad: "門", name: "mongamae", mean: "portão", ex: [["開ける","あける","abrir"],["閉める","しめる","fechar"],["間","あいだ","intervalo, entre"]] },
    { rad: "囗", name: "kunigamae", mean: "cerco, limite", ex: [["国","くに","país"],["公園","こうえん","parque"],["困る","こまる","ficar em apuros"]] },
    { rad: "山", name: "yamahen", mean: "montanha", ex: [["岩","いわ","rocha"],["島","しま","ilha"],["岸","きし","margem"]] },
    { rad: "田", name: "ta", mean: "arrozal, campo", ex: [["町","まち","cidade, bairro"],["男","おとこ","homem"],["番号","ばんごう","número"]] },
    { rad: "貝", name: "kaihen", mean: "concha, dinheiro", ex: [["買う","かう","comprar"],["貯金","ちょきん","poupança"],["財布","さいふ","carteira"]] },
    { rad: "衤", name: "koromohen", mean: "roupa", ex: [["複雑","ふくざつ","complicado"],["補う","おぎなう","complementar"],["袖","そで","manga (de roupa)"]] },
    { rad: "礻", name: "shimesuhen", mean: "altar, divindade", ex: [["神","かみ","deus"],["社会","しゃかい","sociedade"],["祝う","いわう","celebrar"]] },
    { rad: "犭", name: "kemonohen", mean: "animal", ex: [["猫","ねこ","gato"],["狭い","せまい","estreito"],["独り","ひとり","sozinho"]] },
    { rad: "牛", name: "ushihen", mean: "boi, vaca", ex: [["物","もの","coisa"],["特別","とくべつ","especial"],["牧場","ぼくじょう","fazenda de gado"]] },
    { rad: "馬", name: "umahen", mean: "cavalo", ex: [["駅","えき","estação"],["試験","しけん","prova, exame"],["騒ぐ","さわぐ","fazer barulho"]] },
    { rad: "魚", name: "uohen", mean: "peixe", ex: [["鮭","さけ","salmão"],["鯨","くじら","baleia"],["鮮やか","あざやか","vívido"]] },
    { rad: "鳥", name: "tori", mean: "ave", ex: [["鳴く","なく","cantar (animal)"],["鶏","にわとり","galinha"],["鳩","はと","pombo"]] },
    { rad: "虫", name: "mushihen", mean: "inseto, bicho", ex: [["蚊","か","mosquito"],["蛇","へび","cobra"],["虹","にじ","arco-íris"]] },
    { rad: "頁", name: "ōgai", mean: "cabeça", ex: [["頭","あたま","cabeça"],["顔","かお","rosto"],["願う","ねがう","desejar, pedir"]] },
    { rad: "攵", name: "nobun (bokuzukuri)", mean: "ação, golpear", ex: [["教える","おしえる","ensinar"],["数","かず","número"],["放す","はなす","soltar"]] },
    { rad: "欠", name: "akubi", mean: "bocejo, falta", ex: [["歌","うた","canção"],["次","つぎ","próximo"],["欲しい","ほしい","querer (algo)"]] },
    { rad: "隹", name: "furutori", mean: "ave de cauda curta", ex: [["難しい","むずかしい","difícil"],["集める","あつめる","reunir"],["雑誌","ざっし","revista"]] },
    { rad: "弓", name: "yumihen", mean: "arco", ex: [["引く","ひく","puxar"],["強い","つよい","forte"],["弱い","よわい","fraco"]] },
    { rad: "巾", name: "habahen", mean: "pano", ex: [["帽子","ぼうし","chapéu"],["布","ぬの","tecido"],["手帳","てちょう","agenda"]] },
    { rad: "王", name: "ōhen (tamahen)", mean: "jade, rei", ex: [["現在","げんざい","atualmente"],["地球","ちきゅう","Terra (planeta)"],["理由","りゆう","motivo"]] },
    { rad: "大", name: "dai", mean: "grande", ex: [["太い","ふとい","grosso"],["天気","てんき","tempo (clima)"],["奥","おく","fundo, interior"]] },
    { rad: "子", name: "kohen", mean: "criança", ex: [["学ぶ","まなぶ","aprender"],["字","じ","letra, caractere"],["孫","まご","neto"]] }
  ],
  models: [
    {
      title: "Autoapresentação (自己紹介)",
      level: "A1",
      explain: "Use ao conhecer colegas, professores ou um grupo novo. A estrutura é fixa: saudação はじめまして, nome com ～と申します (humilde) ou ～です, origem com ～から来ました, ocupação, gostos e o fecho obrigatório よろしくお願いします. Todo o texto fica no estilo polido です・ます.",
      text: [
        { s: "はじめまして。", r: "Hajimemashite.", t: "Muito prazer." },
        { s: "ルーカス・シルバと申します。", r: "Rūkasu Shiruba to mōshimasu.", t: "Eu me chamo Lucas Silva." },
        { s: "ブラジルのサンパウロから来ました。", r: "Burajiru no San Pauro kara kimashita.", t: "Vim de São Paulo, no Brasil." },
        { s: "今、会社員です。", r: "Ima, kaishain desu.", t: "Atualmente trabalho em uma empresa." },
        { s: "趣味は音楽を聞くことと料理です。", r: "Shumi wa ongaku o kiku koto to ryōri desu.", t: "Meus hobbies são ouvir música e cozinhar." },
        { s: "日本語を勉強して一年になります。", r: "Nihongo o benkyō shite ichinen ni narimasu.", t: "Faz um ano que estudo japonês." },
        { s: "まだ上手ではありませんが、がんばります。", r: "Mada jōzu dewa arimasen ga, ganbarimasu.", t: "Ainda não falo bem, mas vou me esforçar." },
        { s: "どうぞよろしくお願いします。", r: "Dōzo yoroshiku onegaishimasu.", t: "Conto com vocês. (fecho padrão)" }
      ]
    },
    {
      title: "Mensagem de texto entre amigos (LINE)",
      level: "A1",
      explain: "Entre amigos usa-se a forma simples (sem です・ます), frases curtas e partículas omitidas. O convite informal é feito com o negativo em tom de pergunta: ～ない？ Fórmulas úteis: ひま？ (está livre?), いいね！ (boa!), またね (até mais). Não use esse estilo com chefes, professores ou desconhecidos.",
      text: [
        { s: "ゆきさん、こんにちは！", r: "Yuki-san, konnichiwa!", t: "Oi, Yuki!" },
        { s: "土曜日、ひま？", r: "Doyōbi, hima?", t: "Você está livre no sábado?" },
        { s: "よかったら、いっしょに映画を見に行かない？", r: "Yokattara, issho ni eiga o mi ni ikanai?", t: "Se quiser, vamos ver um filme juntos?" },
        { s: "いいね！何時にどこで会う？", r: "Ii ne! Nanji ni doko de au?", t: "Boa! A que horas e onde a gente se encontra?" },
        { s: "２時に渋谷駅のハチ公前はどう？", r: "Niji ni Shibuya-eki no Hachikō-mae wa dō?", t: "Que tal às duas, em frente ao Hachikō, na estação de Shibuya?" },
        { s: "オッケー！じゃあ、土曜日にね。", r: "Okkē! Jā, doyōbi ni ne.", t: "Combinado! Então até sábado." },
        { s: "楽しみ！またね。", r: "Tanoshimi! Mata ne.", t: "Mal posso esperar! Até mais." }
      ]
    },
    {
      title: "Página de diário (日記)",
      level: "A2",
      explain: "O diário é escrito para si mesmo, por isso usa a forma simples no passado (～た, ～だった). Começa com data, dia da semana e tempo. Depois vêm os fatos em ordem, ligados por ～て, ～てから e ～ので, e termina com uma impressão pessoal (～と思う, ～たい).",
      text: [
        { s: "７月１５日（土）晴れのちくもり", r: "Shichigatsu jūgonichi (do) hare nochi kumori", t: "15 de julho (sábado), sol e depois nublado" },
        { s: "今日は友だちと鎌倉へ行った。", r: "Kyō wa tomodachi to Kamakura e itta.", t: "Hoje fui a Kamakura com um amigo." },
        { s: "朝早く起きて、電車に乗った。", r: "Asa hayaku okite, densha ni notta.", t: "Acordei cedo e peguei o trem." },
        { s: "大仏を見てから、海の近くで昼ご飯を食べた。", r: "Daibutsu o mite kara, umi no chikaku de hirugohan o tabeta.", t: "Depois de ver o Grande Buda, almoçamos perto do mar." },
        { s: "しらす丼はとてもおいしかった。", r: "Shirasu-don wa totemo oishikatta.", t: "A tigela de arroz com shirasu estava muito gostosa." },
        { s: "午後は雨が降りそうだったので、早めに帰った。", r: "Gogo wa ame ga furisō datta node, hayame ni kaetta.", t: "À tarde parecia que ia chover, então voltamos mais cedo." },
        { s: "少し疲れたけれど、楽しい一日だった。", r: "Sukoshi tsukareta keredo, tanoshii ichinichi datta.", t: "Fiquei um pouco cansado, mas foi um dia divertido." },
        { s: "また行きたいと思う。", r: "Mata ikitai to omou.", t: "Quero ir de novo." }
      ]
    },
    {
      title: "Bilhete de agradecimento (お礼のカード)",
      level: "A2",
      explain: "Escreva depois de receber um presente, um favor ou um convite. A abertura é o nome com ～へ e o fecho é o seu nome com ～より. O miolo segue três passos: agradecer (先日は～ありがとうございました), dizer concretamente como aquilo foi útil e projetar o futuro (これからもよろしくお願いします). Os verbos de recebimento いただく e ～てくださる mostram respeito por quem ajudou.",
      text: [
        { s: "田中さんへ", r: "Tanaka-san e", t: "Para o(a) Sr.(a) Tanaka" },
        { s: "先日はすてきなプレゼントをありがとうございました。", r: "Senjitsu wa suteki na purezento o arigatō gozaimashita.", t: "Muito obrigado pelo lindo presente do outro dia." },
        { s: "とてもうれしかったです。", r: "Totemo ureshikatta desu.", t: "Fiquei muito feliz." },
        { s: "いただいたマグカップは、毎朝使っています。", r: "Itadaita magukappu wa, maiasa tsukatte imasu.", t: "Uso todas as manhãs a caneca que recebi." },
        { s: "また、引っ越しのときも手伝ってくださって、本当に助かりました。", r: "Mata, hikkoshi no toki mo tetsudatte kudasatte, hontō ni tasukarimashita.", t: "Além disso, a sua ajuda na mudança foi realmente valiosa." },
        { s: "今度、ぜひ家に遊びに来てください。", r: "Kondo, zehi ie ni asobi ni kite kudasai.", t: "Venha nos visitar em casa em breve, por favor." },
        { s: "これからもよろしくお願いします。", r: "Korekara mo yoroshiku onegaishimasu.", t: "Conto com a sua amizade daqui em diante também." },
        { s: "ルーカスより", r: "Rūkasu yori", t: "De Lucas" }
      ]
    },
    {
      title: "E-mail formal de trabalho (com keigo)",
      level: "B1",
      explain: "O e-mail comercial japonês tem ordem fixa: assunto claro (件名), destinatário com empresa, setor e 様, a saudação いつもお世話になっております, identificação, o assunto e o fecho よろしくお願い申し上げます. Usa-se linguagem humilde para si (～でございます, ～いたします, 存じます, 弊社) e de respeito para o outro (ご都合, ご確認, いただく). Frases curtas e uma ideia por parágrafo.",
      text: [
        { s: "件名：打ち合わせ日程のご連絡", r: "Kenmei: Uchiawase nittei no go-renraku", t: "Assunto: Aviso sobre a data da reunião" },
        { s: "株式会社さくら商事　営業部　山田様", r: "Kabushikigaisha Sakura Shōji, eigyōbu, Yamada-sama", t: "Sakura Shōji S.A., Departamento Comercial, Sr.(a) Yamada" },
        { s: "いつもお世話になっております。", r: "Itsumo osewa ni natte orimasu.", t: "Agradeço sempre pela sua atenção. (abertura padrão)" },
        { s: "ABC貿易のシルバでございます。", r: "Ē-bī-shī Bōeki no Shiruba de gozaimasu.", t: "Aqui é Silva, da ABC Comércio Exterior." },
        { s: "先日はお忙しい中、お時間をいただき、誠にありがとうございました。", r: "Senjitsu wa oisogashii naka, ojikan o itadaki, makoto ni arigatō gozaimashita.", t: "Muito obrigado por nos ceder seu tempo outro dia, mesmo estando tão ocupado(a)." },
        { s: "次回の打ち合わせは、５月１０日（金）午後２時から弊社にて行いたいと存じます。", r: "Jikai no uchiawase wa, gogatsu tōka (kin) gogo niji kara heisha nite okonaitai to zonjimasu.", t: "Gostaríamos de realizar a próxima reunião em 10 de maio (sexta), a partir das 14h, em nossa empresa." },
        { s: "ご都合はいかがでしょうか。", r: "Go-tsugō wa ikaga deshō ka.", t: "Essa data seria conveniente para o(a) senhor(a)?" },
        { s: "資料を添付いたしましたので、ご確認いただければ幸いです。", r: "Shiryō o tenpu itashimashita node, go-kakunin itadakereba saiwai desu.", t: "Anexei o material; ficaria grato se pudesse verificá-lo." },
        { s: "ご不明な点がございましたら、お気軽にご連絡ください。", r: "Go-fumei na ten ga gozaimashitara, okigaru ni go-renraku kudasai.", t: "Se houver qualquer dúvida, entre em contato à vontade." },
        { s: "何卒よろしくお願い申し上げます。", r: "Nanitozo yoroshiku onegai mōshiagemasu.", t: "Conto com a sua gentil colaboração. (fecho formal)" }
      ]
    },
    {
      title: "Cartão de Ano-Novo (年賀状)",
      level: "B1",
      explain: "O nengajō é enviado para chegar no dia 1º de janeiro a parentes, amigos, professores e contatos de trabalho. A estrutura é: saudação de Ano-Novo, agradecimento pelo ano que passou, votos para o novo ano e a data na era japonesa com 元旦 (manhã de 1º de janeiro). Nos cartões mais tradicionais a pontuação 、。 é omitida; aqui ela foi mantida para facilitar a leitura. Não se envia nengajō a quem está de luto na família.",
      text: [
        { s: "あけましておめでとうございます。", r: "Akemashite omedetō gozaimasu.", t: "Feliz Ano-Novo." },
        { s: "旧年中は大変お世話になりました。", r: "Kyūnenchū wa taihen osewa ni narimashita.", t: "Muito obrigado por toda a atenção no ano que passou." },
        { s: "おかげさまで、家族みな元気に新年を迎えることができました。", r: "Okagesama de, kazoku mina genki ni shinnen o mukaeru koto ga dekimashita.", t: "Graças a todos, minha família inteira pôde receber o novo ano com saúde." },
        { s: "本年もどうぞよろしくお願いいたします。", r: "Honnen mo dōzo yoroshiku onegai itashimasu.", t: "Conto com a sua consideração também neste ano." },
        { s: "皆様のご健康とご多幸を心よりお祈り申し上げます。", r: "Minasama no go-kenkō to go-takō o kokoro yori oinori mōshiagemasu.", t: "Desejo de coração saúde e muita felicidade a todos." },
        { s: "またお会いできる日を楽しみにしております。", r: "Mata oai dekiru hi o tanoshimi ni shite orimasu.", t: "Aguardo com alegria o dia em que nos veremos de novo." },
        { s: "令和九年　元旦", r: "Reiwa kyūnen gantan", t: "1º de janeiro do ano 9 da era Reiwa (2027)" }
      ]
    },
    {
      title: "E-mail de pedido a um professor (依頼メール)",
      level: "B2",
      explain: "Para pedir um favor a um superior, o japonês amortece o pedido em várias etapas: desculpar-se pelo contato (突然のご連絡、失礼いたします), identificar-se, explicar a situação, fazer o pedido em forma de pergunta negativa (～ていただけないでしょうか), informar o prazo e reconhecer o incômodo (お忙しいところ恐縮ですが). O assunto do e-mail já deve dizer o pedido e quem escreve. つきましては («por esse motivo») faz a ponte entre a explicação e o pedido.",
      text: [
        { s: "件名：推薦状ご執筆のお願い（経済学部３年　シルバ）", r: "Kenmei: Suisenjō go-shippitsu no onegai (keizai gakubu sannen Shiruba)", t: "Assunto: Pedido de carta de recomendação (Silva, 3º ano de Economia)" },
        { s: "佐藤先生", r: "Satō-sensei", t: "Professor(a) Satō," },
        { s: "突然のご連絡、失礼いたします。", r: "Totsuzen no go-renraku, shitsurei itashimasu.", t: "Peço desculpas por escrever de repente." },
        { s: "経済学部３年のルーカス・シルバと申します。", r: "Keizai gakubu sannen no Rūkasu Shiruba to mōshimasu.", t: "Sou Lucas Silva, do 3º ano da Faculdade de Economia." },
        { s: "このたび、大学院の奨学金に応募することになりました。", r: "Kono tabi, daigakuin no shōgakukin ni ōbo suru koto ni narimashita.", t: "Vou me candidatar a uma bolsa de pós-graduação." },
        { s: "つきましては、先生に推薦状を書いていただけないでしょうか。", r: "Tsukimashite wa, sensei ni suisenjō o kaite itadakenai deshō ka.", t: "Por isso, gostaria de saber se o(a) senhor(a) poderia me escrever uma carta de recomendação." },
        { s: "締め切りは来月２０日でございます。", r: "Shimekiri wa raigetsu hatsuka de gozaimasu.", t: "O prazo é o dia 20 do mês que vem." },
        { s: "お忙しいところ大変恐縮ですが、ご検討いただけますと幸いです。", r: "Oisogashii tokoro taihen kyōshuku desu ga, go-kentō itadakemasu to saiwai desu.", t: "Sei que está muito ocupado(a), mas ficaria grato se pudesse considerar o pedido." },
        { s: "必要な書類は、改めてお持ちいたします。", r: "Hitsuyō na shorui wa, aratamete omochi itashimasu.", t: "Levarei pessoalmente os documentos necessários em outra ocasião." },
        { s: "どうぞよろしくお願い申し上げます。", r: "Dōzo yoroshiku onegai mōshiagemasu.", t: "Desde já agradeço a atenção." }
      ]
    },
    {
      title: "Redação de opinião (意見文): です・ます × である",
      level: "B2",
      explain: "Redações, relatórios e provas pedem o estilo である (forma simples escrita: ～である, ～と考える, ～だろう), mais objetivo que o です・ます usado em cartas e apresentações orais. Nunca misture os dois estilos no mesmo texto. A estrutura clássica é: tema, opinião, razões (第一に, 第二に), concessão e resposta (確かに～。しかし～) e conclusão (以上の理由から). A última linha mostra a mesma tese no estilo です・ます para comparação.",
      text: [
        { s: "近年、在宅勤務を取り入れる会社が増えている。", r: "Kinnen, zaitaku kinmu o toriireru kaisha ga fuete iru.", t: "Nos últimos anos, vem aumentando o número de empresas que adotam o trabalho em casa." },
        { s: "私は、在宅勤務をもっと広げるべきだと考える。", r: "Watashi wa, zaitaku kinmu o motto hirogeru beki da to kangaeru.", t: "Considero que o trabalho em casa deveria ser mais difundido." },
        { s: "第一に、通勤時間がなくなり、その分を家族や趣味に使えるからである。", r: "Daiichi ni, tsūkin jikan ga nakunari, sono bun o kazoku ya shumi ni tsukaeru kara de aru.", t: "Em primeiro lugar, porque o tempo de deslocamento desaparece e pode ser usado com a família e os hobbies." },
        { s: "第二に、地方に住みながら都市の会社で働くことが可能になる。", r: "Daini ni, chihō ni suminagara toshi no kaisha de hataraku koto ga kanō ni naru.", t: "Em segundo lugar, torna-se possível morar no interior e trabalhar para uma empresa da cidade grande." },
        { s: "確かに、同僚と直接話す機会が減るという問題もある。", r: "Tashika ni, dōryō to chokusetsu hanasu kikai ga heru to iu mondai mo aru.", t: "É verdade que também existe o problema de haver menos oportunidades de conversar diretamente com os colegas." },
        { s: "しかし、週に数日だけ出社する方法をとれば、この問題は解決できるだろう。", r: "Shikashi, shū ni sūjitsu dake shussha suru hōhō o toreba, kono mondai wa kaiketsu dekiru darō.", t: "Porém, adotando o sistema de ir à empresa apenas alguns dias por semana, esse problema provavelmente pode ser resolvido." },
        { s: "以上の理由から、在宅勤務は働き方の選択肢として重要であると言える。", r: "Ijō no riyū kara, zaitaku kinmu wa hatarakikata no sentakushi to shite jūyō de aru to ieru.", t: "Pelas razões acima, pode-se dizer que o trabalho em casa é importante como opção de modo de trabalhar." },
        { s: "【です・ます体】私は、在宅勤務をもっと広げるべきだと考えます。", r: "[Desu-masu-tai] Watashi wa, zaitaku kinmu o motto hirogeru beki da to kangaemasu.", t: "[Estilo polido] Considero que o trabalho em casa deveria ser mais difundido." }
      ]
    }
  ]
};
