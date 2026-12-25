window.READINGS = window.READINGS || {};
window.READINGS.ja = (window.READINGS.ja || []).concat([
  {
    id: "ja-r-a1-1",
    level: "A1",
    kind: "diálogo",
    title: "カフェで",
    titlePt: "No café",
    lines: [
      { s: "店員：いらっしゃいませ。ご注文は？", r: "Ten'in: Irasshaimase. Gochūmon wa?", t: "Atendente: Seja bem-vinda. Qual é o seu pedido?" },
      { s: "アナ：カフェオレを一つください。", r: "Ana: Kafeore o hitotsu kudasai.", t: "Ana: Um café com leite, por favor." },
      { s: "店員：あついのですか、つめたいのですか。", r: "Ten'in: Atsui no desu ka, tsumetai no desu ka.", t: "Atendente: Quente ou gelado?" },
      { s: "アナ：つめたいのをおねがいします。", r: "Ana: Tsumetai no o onegai shimasu.", t: "Ana: Gelado, por favor." },
      { s: "店員：ケーキはいかがですか。", r: "Ten'in: Kēki wa ikaga desu ka.", t: "Atendente: Que tal um bolo?" },
      { s: "アナ：じゃあ、チーズケーキもください。", r: "Ana: Jā, chīzukēki mo kudasai.", t: "Ana: Então, um cheesecake também, por favor." },
      { s: "店員：ぜんぶで八百円です。", r: "Ten'in: Zenbu de happyaku en desu.", t: "Atendente: No total são oitocentos ienes." },
      { s: "アナ：はい、千円でおねがいします。", r: "Ana: Hai, sen en de onegai shimasu.", t: "Ana: Certo, vou pagar com mil ienes." },
      { s: "店員：二百円のおつりです。ありがとうございます。", r: "Ten'in: Nihyaku en no otsuri desu. Arigatō gozaimasu.", t: "Atendente: Aqui estão duzentos ienes de troco. Muito obrigado." }
    ],
    words: [
      { w: "注文", r: "ちゅうもん · chūmon", t: "pedido" },
      { w: "つめたい", r: "つめたい · tsumetai", t: "gelado, frio (ao toque)" },
      { w: "あつい", r: "あつい · atsui", t: "quente" },
      { w: "ぜんぶで", r: "ぜんぶで · zenbu de", t: "no total" },
      { w: "おつり", r: "おつり · otsuri", t: "troco" },
      { w: "店員", r: "てんいん · ten'in", t: "atendente, funcionário de loja" }
    ],
    quiz: [
      { q: "O que a Ana pede para beber?", options: ["Chá verde", "Café com leite gelado", "Suco de laranja", "Café com leite quente"], a: 1, why: "Ela pede 「カフェオレ」 e depois diz 「つめたいのをおねがいします」." },
      { q: "O que mais ela pede?", options: ["Um cheesecake", "Um sanduíche", "Um bolo de chocolate", "Nada"], a: 0, why: "Ela diz: 「チーズケーキもください。」" },
      { q: "Quanto custa tudo?", options: ["200 ienes", "1.000 ienes", "800 ienes", "600 ienes"], a: 2, why: "O atendente diz: 「ぜんぶで八百円です。」" },
      { q: "Quanto ela recebe de troco?", options: ["100 ienes", "800 ienes", "500 ienes", "200 ienes"], a: 3, why: "「二百円のおつりです。」 — ela pagou com mil ienes." }
    ]
  },
  {
    id: "ja-r-a1-2",
    level: "A1",
    kind: "história",
    title: "わたしの一日",
    titlePt: "O meu dia",
    lines: [
      { s: "わたしはまいあさ六時におきます。", r: "Watashi wa maiasa rokuji ni okimasu.", t: "Eu acordo todos os dias às seis da manhã." },
      { s: "あさごはんはパンとたまごです。", r: "Asagohan wa pan to tamago desu.", t: "O café da manhã é pão e ovo." },
      { s: "七時半に電車で会社へ行きます。", r: "Shichiji han ni densha de kaisha e ikimasu.", t: "Às sete e meia vou para a empresa de trem." },
      { s: "しごとは九時から五時までです。", r: "Shigoto wa kuji kara goji made desu.", t: "O trabalho é das nove às cinco." },
      { s: "ひるごはんは会社の食堂で食べます。", r: "Hirugohan wa kaisha no shokudō de tabemasu.", t: "Almoço no refeitório da empresa." },
      { s: "しごとのあとで、スーパーで買いものをします。", r: "Shigoto no ato de, sūpā de kaimono o shimasu.", t: "Depois do trabalho, faço compras no supermercado." },
      { s: "うちでばんごはんを作ります。", r: "Uchi de bangohan o tsukurimasu.", t: "Faço o jantar em casa." },
      { s: "よるはテレビを見ます。それから、本を読みます。", r: "Yoru wa terebi o mimasu. Sorekara, hon o yomimasu.", t: "À noite assisto à televisão. Depois, leio um livro." },
      { s: "十一時にねます。", r: "Jūichiji ni nemasu.", t: "Durmo às onze horas." }
    ],
    words: [
      { w: "まいあさ", r: "まいあさ · maiasa", t: "toda manhã" },
      { w: "電車", r: "でんしゃ · densha", t: "trem" },
      { w: "会社", r: "かいしゃ · kaisha", t: "empresa" },
      { w: "食堂", r: "しょくどう · shokudō", t: "refeitório" },
      { w: "買いもの", r: "かいもの · kaimono", t: "compras" },
      { w: "おきます", r: "おきます · okimasu", t: "acordar, levantar-se" }
    ],
    quiz: [
      { q: "A que horas a pessoa acorda?", options: ["Às sete e meia", "Às nove", "Às seis", "Às cinco"], a: 2, why: "「まいあさ六時におきます。」" },
      { q: "Como ela vai para a empresa?", options: ["De trem", "De ônibus", "De carro", "A pé"], a: 0, why: "「電車で会社へ行きます。」" },
      { q: "Onde ela almoça?", options: ["Em casa", "Em um restaurante", "No supermercado", "No refeitório da empresa"], a: 3, why: "「ひるごはんは会社の食堂で食べます。」" },
      { q: "O que ela faz à noite, depois de ver televisão?", options: ["Faz compras", "Lê um livro", "Vai ao trabalho", "Toma café da manhã"], a: 1, why: "「それから、本を読みます。」" }
    ]
  },
  {
    id: "ja-r-a1-3",
    level: "A1",
    kind: "apresentação",
    title: "わたしのかぞく",
    titlePt: "A minha família",
    lines: [
      { s: "わたしのかぞくは四人です。", r: "Watashi no kazoku wa yonin desu.", t: "A minha família tem quatro pessoas." },
      { s: "父と母とあねとわたしです。", r: "Chichi to haha to ane to watashi desu.", t: "Meu pai, minha mãe, minha irmã mais velha e eu." },
      { s: "父は五十さいで、いしゃです。", r: "Chichi wa gojissai de, isha desu.", t: "Meu pai tem cinquenta anos e é médico." },
      { s: "母は小学校の先生です。", r: "Haha wa shōgakkō no sensei desu.", t: "Minha mãe é professora de escola primária." },
      { s: "あねは大学生で、いま東京にいます。", r: "Ane wa daigakusei de, ima Tōkyō ni imasu.", t: "Minha irmã é universitária e agora está em Tóquio." },
      { s: "うちには犬もいます。名前はポチです。", r: "Uchi ni wa inu mo imasu. Namae wa Pochi desu.", t: "Em casa também temos um cachorro. O nome dele é Pochi." },
      { s: "ポチは小さくて、とてもかわいいです。", r: "Pochi wa chiisakute, totemo kawaii desu.", t: "O Pochi é pequeno e muito fofo." },
      { s: "日よう日は、みんなでこうえんへ行きます。", r: "Nichiyōbi wa, minna de kōen e ikimasu.", t: "Aos domingos, vamos todos juntos ao parque." },
      { s: "わたしはかぞくが大すきです。", r: "Watashi wa kazoku ga daisuki desu.", t: "Eu amo a minha família." }
    ],
    words: [
      { w: "かぞく", r: "かぞく · kazoku", t: "família" },
      { w: "父", r: "ちち · chichi", t: "(meu) pai" },
      { w: "母", r: "はは · haha", t: "(minha) mãe" },
      { w: "あね", r: "あね · ane", t: "(minha) irmã mais velha" },
      { w: "いしゃ", r: "いしゃ · isha", t: "médico" },
      { w: "犬", r: "いぬ · inu", t: "cachorro" }
    ],
    quiz: [
      { q: "Quantas pessoas há na família?", options: ["Três", "Cinco", "Seis", "Quatro"], a: 3, why: "「わたしのかぞくは四人です。」" },
      { q: "Qual é a profissão do pai?", options: ["Professor", "Médico", "Estudante", "Funcionário de empresa"], a: 1, why: "「父は五十さいで、いしゃです。」" },
      { q: "Onde a irmã está agora?", options: ["Em Tóquio", "Em casa", "No parque", "Na escola primária"], a: 0, why: "「あねは大学生で、いま東京にいます。」" },
      { q: "O que a família faz aos domingos?", options: ["Vai ao hospital", "Fica em casa", "Vai ao parque", "Viaja para Tóquio"], a: 2, why: "「日よう日は、みんなでこうえんへ行きます。」" }
    ]
  },
  {
    id: "ja-r-a1-4",
    level: "A1",
    kind: "diálogo",
    title: "えきで",
    titlePt: "Na estação",
    lines: [
      { s: "ルカス：すみません、京都行きの電車はどこですか。", r: "Rukasu: Sumimasen, Kyōto yuki no densha wa doko desu ka.", t: "Lucas: Com licença, onde fica o trem para Quioto?" },
      { s: "駅員：三ばんせんです。", r: "Ekiin: Sanbansen desu.", t: "Funcionário: É na plataforma três." },
      { s: "ルカス：つぎの電車は何時ですか。", r: "Rukasu: Tsugi no densha wa nanji desu ka.", t: "Lucas: A que horas é o próximo trem?" },
      { s: "駅員：十時十五分です。", r: "Ekiin: Jūji jūgofun desu.", t: "Funcionário: Às dez e quinze." },
      { s: "ルカス：京都までどのくらいかかりますか。", r: "Rukasu: Kyōto made dono kurai kakarimasu ka.", t: "Lucas: Quanto tempo leva até Quioto?" },
      { s: "駅員：三十分ぐらいです。", r: "Ekiin: Sanjippun gurai desu.", t: "Funcionário: Uns trinta minutos." },
      { s: "ルカス：きっぷはいくらですか。", r: "Rukasu: Kippu wa ikura desu ka.", t: "Lucas: Quanto custa a passagem?" },
      { s: "駅員：五百八十円です。あそこで買ってください。", r: "Ekiin: Gohyaku hachijū en desu. Asoko de katte kudasai.", t: "Funcionário: Quinhentos e oitenta ienes. Compre ali, por favor." },
      { s: "ルカス：わかりました。ありがとうございます。", r: "Rukasu: Wakarimashita. Arigatō gozaimasu.", t: "Lucas: Entendi. Muito obrigado." }
    ],
    words: [
      { w: "駅員", r: "えきいん · ekiin", t: "funcionário da estação" },
      { w: "〜行き", r: "ゆき · yuki", t: "com destino a…" },
      { w: "つぎ", r: "つぎ · tsugi", t: "próximo" },
      { w: "きっぷ", r: "きっぷ · kippu", t: "passagem, bilhete" },
      { w: "かかります", r: "かかります · kakarimasu", t: "levar (tempo), custar" },
      { w: "〜ばんせん", r: "ばんせん · bansen", t: "plataforma número…" }
    ],
    quiz: [
      { q: "Para onde o Lucas quer ir?", options: ["Quioto", "Tóquio", "Osaka", "Nara"], a: 0, why: "Ele pergunta: 「京都行きの電車はどこですか。」" },
      { q: "De qual plataforma sai o trem?", options: ["Plataforma 1", "Plataforma 5", "Plataforma 3", "Plataforma 10"], a: 2, why: "「三ばんせんです。」" },
      { q: "A que horas sai o próximo trem?", options: ["10h30", "10h15", "10h00", "15h10"], a: 1, why: "「十時十五分です。」" },
      { q: "Quanto custa a passagem?", options: ["850 ienes", "500 ienes", "380 ienes", "580 ienes"], a: 3, why: "「五百八十円です。」" }
    ]
  },
  {
    id: "ja-r-a1-5",
    level: "A1",
    kind: "artigo",
    title: "日本のはる",
    titlePt: "A primavera no Japão",
    lines: [
      { s: "日本のはるは三月から五月までです。", r: "Nihon no haru wa sangatsu kara gogatsu made desu.", t: "A primavera no Japão vai de março a maio." },
      { s: "はるはあたたかくて、天気がいいです。", r: "Haru wa atatakakute, tenki ga ii desu.", t: "A primavera é amena e o tempo é bom." },
      { s: "四月にさくらの花がさきます。", r: "Shigatsu ni sakura no hana ga sakimasu.", t: "Em abril as flores de cerejeira desabrocham." },
      { s: "さくらはピンクで、とてもきれいです。", r: "Sakura wa pinku de, totemo kirei desu.", t: "As cerejeiras são cor-de-rosa e muito bonitas." },
      { s: "日本人はさくらの木の下でおべんとうを食べます。", r: "Nihonjin wa sakura no ki no shita de obentō o tabemasu.", t: "Os japoneses comem marmita debaixo das cerejeiras." },
      { s: "これは「花見」です。", r: "Kore wa \"hanami\" desu.", t: "Isso é o \"hanami\"." },
      { s: "ともだちやかぞくといっしょに行きます。", r: "Tomodachi ya kazoku to issho ni ikimasu.", t: "As pessoas vão com amigos e com a família." },
      { s: "四月は学校と会社がはじまります。", r: "Shigatsu wa gakkō to kaisha ga hajimarimasu.", t: "Em abril começam as aulas e o ano nas empresas." },
      { s: "はるは新しい生活のきせつです。", r: "Haru wa atarashii seikatsu no kisetsu desu.", t: "A primavera é a estação da vida nova." }
    ],
    words: [
      { w: "はる", r: "はる · haru", t: "primavera" },
      { w: "さくら", r: "さくら · sakura", t: "cerejeira, flor de cerejeira" },
      { w: "花見", r: "はなみ · hanami", t: "contemplação das flores" },
      { w: "あたたかい", r: "あたたかい · atatakai", t: "ameno, morno" },
      { w: "さきます", r: "さきます · sakimasu", t: "florescer" },
      { w: "きせつ", r: "きせつ · kisetsu", t: "estação do ano" }
    ],
    quiz: [
      { q: "Quando é a primavera no Japão?", options: ["De janeiro a março", "De março a maio", "De abril a junho", "De maio a julho"], a: 1, why: "「日本のはるは三月から五月までです。」" },
      { q: "Em que mês as cerejeiras florescem?", options: ["Março", "Maio", "Junho", "Abril"], a: 3, why: "「四月にさくらの花がさきます。」" },
      { q: "O que é o \"hanami\"?", options: ["Comer debaixo das cerejeiras", "Plantar árvores", "Uma festa na escola", "Comprar flores"], a: 0, why: "「さくらの木の下でおべんとうを食べます。これは「花見」です。」" },
      { q: "O que começa em abril?", options: ["As férias de verão", "O inverno", "As aulas e o ano nas empresas", "A estação das chuvas"], a: 2, why: "「四月は学校と会社がはじまります。」" }
    ]
  },
  {
    id: "ja-r-a1-6",
    level: "A1",
    kind: "história",
    title: "ねこのタマ",
    titlePt: "O gato Tama",
    lines: [
      { s: "うちにねこがいます。名前はタマです。", r: "Uchi ni neko ga imasu. Namae wa Tama desu.", t: "Temos um gato em casa. O nome dele é Tama." },
      { s: "タマは白くて、大きいねこです。", r: "Tama wa shirokute, ōkii neko desu.", t: "O Tama é um gato branco e grande." },
      { s: "タマは魚が大すきです。", r: "Tama wa sakana ga daisuki desu.", t: "O Tama adora peixe." },
      { s: "きのう、母はばんごはんに魚を買いました。", r: "Kinō, haha wa bangohan ni sakana o kaimashita.", t: "Ontem, minha mãe comprou peixe para o jantar." },
      { s: "魚はテーブルの上にありました。", r: "Sakana wa tēburu no ue ni arimashita.", t: "O peixe estava em cima da mesa." },
      { s: "母はでんわで話していました。", r: "Haha wa denwa de hanashite imashita.", t: "Minha mãe estava falando ao telefone." },
      { s: "五分あと、魚はもうありませんでした。", r: "Gofun ato, sakana wa mō arimasen deshita.", t: "Cinco minutos depois, o peixe já não estava mais lá." },
      { s: "タマはいすの下でねていました。", r: "Tama wa isu no shita de nete imashita.", t: "O Tama estava dormindo debaixo da cadeira." },
      { s: "わたしたちのばんごはんは、やさいだけでした。", r: "Watashitachi no bangohan wa, yasai dake deshita.", t: "O nosso jantar foi só legumes." }
    ],
    words: [
      { w: "ねこ", r: "ねこ · neko", t: "gato" },
      { w: "魚", r: "さかな · sakana", t: "peixe" },
      { w: "白い", r: "しろい · shiroi", t: "branco" },
      { w: "きのう", r: "きのう · kinō", t: "ontem" },
      { w: "やさい", r: "やさい · yasai", t: "legumes, verduras" },
      { w: "いす", r: "いす · isu", t: "cadeira" }
    ],
    quiz: [
      { q: "Como é o Tama?", options: ["Preto e pequeno", "Branco e pequeno", "Branco e grande", "Preto e grande"], a: 2, why: "「タマは白くて、大きいねこです。」" },
      { q: "Onde estava o peixe?", options: ["Em cima da mesa", "Debaixo da cadeira", "Na geladeira", "No supermercado"], a: 0, why: "「魚はテーブルの上にありました。」" },
      { q: "O que a mãe estava fazendo?", options: ["Cozinhando", "Dormindo", "Vendo televisão", "Falando ao telefone"], a: 3, why: "「母はでんわで話していました。」" },
      { q: "O que a família jantou?", options: ["Peixe", "Só legumes", "Pão e ovo", "Nada"], a: 1, why: "「わたしたちのばんごはんは、やさいだけでした。」 — o gato comeu o peixe." }
    ]
  },
  {
    id: "ja-r-a2-1",
    level: "A2",
    kind: "e-mail",
    title: "夏休みの旅行",
    titlePt: "A viagem das férias de verão",
    lines: [
      { s: "けんじさん、お元気ですか。", r: "Kenji-san, ogenki desu ka.", t: "Kenji, tudo bem com você?" },
      { s: "先週、家族と北海道へ旅行に行ってきました。", r: "Senshū, kazoku to Hokkaidō e ryokō ni itte kimashita.", t: "Na semana passada, viajei para Hokkaido com a minha família." },
      { s: "東京は毎日暑いですが、北海道はすずしかったです。", r: "Tōkyō wa mainichi atsui desu ga, Hokkaidō wa suzushikatta desu.", t: "Em Tóquio faz calor todos os dias, mas em Hokkaido estava fresco." },
      { s: "一日目は札幌で有名なラーメンを食べました。", r: "Ichinichime wa Sapporo de yūmei na rāmen o tabemashita.", t: "No primeiro dia, comemos o famoso lámen em Sapporo." },
      { s: "二日目は車を借りて、富良野まで行きました。", r: "Futsukame wa kuruma o karite, Furano made ikimashita.", t: "No segundo dia, alugamos um carro e fomos até Furano." },
      { s: "ラベンダーの花がたくさんさいていて、とてもきれいでした。", r: "Rabendā no hana ga takusan saite ite, totemo kirei deshita.", t: "Havia muitas flores de lavanda desabrochadas, e estava muito bonito." },
      { s: "写真をたくさんとったので、今度見せますね。", r: "Shashin o takusan totta node, kondo misemasu ne.", t: "Tirei muitas fotos, então vou te mostrar da próxima vez." },
      { s: "ホテルの温泉も気持ちがよかったです。", r: "Hoteru no onsen mo kimochi ga yokatta desu.", t: "As águas termais do hotel também eram muito agradáveis." },
      { s: "でも、三日間は短すぎました。", r: "Demo, mikkakan wa mijikasugimashita.", t: "Mas três dias foram curtos demais." },
      { s: "来年はけんじさんもいっしょに行きませんか。", r: "Rainen wa Kenji-san mo issho ni ikimasen ka.", t: "No ano que vem, você não quer ir com a gente?" },
      { s: "おみやげのチョコレートを送りますから、楽しみにしていてください。", r: "Omiyage no chokorēto o okurimasu kara, tanoshimi ni shite ite kudasai.", t: "Vou te mandar chocolate de lembrança, então fique na expectativa." }
    ],
    words: [
      { w: "旅行", r: "りょこう · ryokō", t: "viagem" },
      { w: "すずしい", r: "すずしい · suzushii", t: "fresco (clima)" },
      { w: "借りる", r: "かりる · kariru", t: "pegar emprestado, alugar" },
      { w: "温泉", r: "おんせん · onsen", t: "águas termais" },
      { w: "おみやげ", r: "おみやげ · omiyage", t: "lembrança de viagem" },
      { w: "有名", r: "ゆうめい · yūmei", t: "famoso" }
    ],
    quiz: [
      { q: "Como estava o clima em Hokkaido?", options: ["Muito quente", "Chuvoso", "Fresco", "Nevando"], a: 2, why: "「北海道はすずしかったです。」" },
      { q: "Como a família foi até Furano?", options: ["De trem", "De carro alugado", "De ônibus", "De avião"], a: 1, why: "「車を借りて、富良野まで行きました。」" },
      { q: "Quantos dias durou a viagem?", options: ["Três dias", "Dois dias", "Uma semana", "Cinco dias"], a: 0, why: "「三日間は短すぎました。」" },
      { q: "O que o Kenji vai receber?", options: ["Fotos pelo correio", "Lámen", "Flores de lavanda", "Chocolate"], a: 3, why: "「おみやげのチョコレートを送ります」." }
    ]
  },
  {
    id: "ja-r-a2-2",
    level: "A2",
    kind: "diálogo",
    title: "病院で",
    titlePt: "No hospital",
    lines: [
      { s: "医者：今日はどうしましたか。", r: "Isha: Kyō wa dō shimashita ka.", t: "Médico: O que o traz aqui hoje?" },
      { s: "ペドロ：きのうの夜からのどが痛くて、熱もあるんです。", r: "Pedoro: Kinō no yoru kara nodo ga itakute, netsu mo aru n desu.", t: "Pedro: Desde ontem à noite estou com dor de garganta e também com febre." },
      { s: "医者：熱は何度ぐらいですか。", r: "Isha: Netsu wa nando gurai desu ka.", t: "Médico: De quantos graus é a febre?" },
      { s: "ペドロ：今朝はかったら、三十八度でした。", r: "Pedoro: Kesa hakattara, sanjūhachido deshita.", t: "Pedro: Quando medi hoje de manhã, estava com trinta e oito graus." },
      { s: "医者：せきは出ますか。", r: "Isha: Seki wa demasu ka.", t: "Médico: Está com tosse?" },
      { s: "ペドロ：少し出ます。頭も痛いです。", r: "Pedoro: Sukoshi demasu. Atama mo itai desu.", t: "Pedro: Um pouco. Também estou com dor de cabeça." },
      { s: "医者：口を大きく開けてください。", r: "Isha: Kuchi o ōkiku akete kudasai.", t: "Médico: Abra bem a boca, por favor." },
      { s: "医者：かぜですね。薬を出しますから、一日三回、食事のあとで飲んでください。", r: "Isha: Kaze desu ne. Kusuri o dashimasu kara, ichinichi sankai, shokuji no ato de nonde kudasai.", t: "Médico: É um resfriado. Vou receitar um remédio; tome três vezes ao dia, depois das refeições." },
      { s: "ペドロ：あした、仕事に行ってもいいですか。", r: "Pedoro: Ashita, shigoto ni itte mo ii desu ka.", t: "Pedro: Posso ir trabalhar amanhã?" },
      { s: "医者：いいえ、二、三日は休んだほうがいいですよ。", r: "Isha: Iie, ni, sannichi wa yasunda hō ga ii desu yo.", t: "Médico: Não, é melhor descansar por dois ou três dias." },
      { s: "医者：今晩はおふろに入らないで、早く寝てください。", r: "Isha: Konban wa ofuro ni hairanaide, hayaku nete kudasai.", t: "Médico: Hoje à noite, não tome banho de imersão e durma cedo." },
      { s: "ペドロ：わかりました。ありがとうございました。", r: "Pedoro: Wakarimashita. Arigatō gozaimashita.", t: "Pedro: Entendi. Muito obrigado." }
    ],
    words: [
      { w: "のど", r: "のど · nodo", t: "garganta" },
      { w: "熱", r: "ねつ · netsu", t: "febre" },
      { w: "せき", r: "せき · seki", t: "tosse" },
      { w: "薬", r: "くすり · kusuri", t: "remédio" },
      { w: "かぜ", r: "かぜ · kaze", t: "resfriado" },
      { w: "休む", r: "やすむ · yasumu", t: "descansar, faltar" }
    ],
    quiz: [
      { q: "Desde quando o Pedro está doente?", options: ["Desde ontem à noite", "Desde hoje de manhã", "Há três dias", "Há uma semana"], a: 0, why: "「きのうの夜からのどが痛くて」." },
      { q: "Qual era a temperatura dele de manhã?", options: ["37 graus", "39 graus", "36 graus", "38 graus"], a: 3, why: "「今朝はかったら、三十八度でした。」" },
      { q: "Como ele deve tomar o remédio?", options: ["Uma vez ao dia, antes de dormir", "Três vezes ao dia, depois das refeições", "Duas vezes ao dia, antes das refeições", "Só quando tiver febre"], a: 1, why: "「一日三回、食事のあとで飲んでください。」" },
      { q: "O que o médico diz sobre o trabalho?", options: ["Pode ir amanhã", "Deve trabalhar de casa", "É melhor descansar dois ou três dias", "Deve tirar uma semana de folga"], a: 2, why: "「二、三日は休んだほうがいいですよ。」" }
    ]
  },
  {
    id: "ja-r-a2-3",
    level: "A2",
    kind: "artigo",
    title: "日本の家に入るとき",
    titlePt: "Ao entrar em uma casa japonesa",
    lines: [
      { s: "日本の家に入るときは、玄関でくつをぬぎます。", r: "Nihon no ie ni hairu toki wa, genkan de kutsu o nugimasu.", t: "Ao entrar em uma casa japonesa, tiram-se os sapatos na entrada." },
      { s: "くつをはいたまま部屋に入ってはいけません。", r: "Kutsu o haita mama heya ni haitte wa ikemasen.", t: "Não se pode entrar nos cômodos de sapato." },
      { s: "ぬいだくつは、ドアのほうに向けてならべます。", r: "Nuida kutsu wa, doa no hō ni mukete narabemasu.", t: "Os sapatos tirados são arrumados com a ponta virada para a porta." },
      { s: "家の中では、スリッパをはくことが多いです。", r: "Ie no naka de wa, surippa o haku koto ga ōi desu.", t: "Dentro de casa, é comum usar chinelos." },
      { s: "でも、たたみの部屋ではスリッパもぬぎます。", r: "Demo, tatami no heya de wa surippa mo nugimasu.", t: "Mas, nos cômodos de tatame, tiram-se também os chinelos." },
      { s: "トイレには、トイレ用のスリッパがあります。", r: "Toire ni wa, toire-yō no surippa ga arimasu.", t: "No banheiro, há chinelos próprios para o banheiro." },
      { s: "トイレを出るときに、はきかえるのをわすれないでください。", r: "Toire o deru toki ni, hakikaeru no o wasurenaide kudasai.", t: "Ao sair do banheiro, não se esqueça de trocar de chinelo." },
      { s: "友だちの家に行くときは、小さいおみやげを持っていきましょう。", r: "Tomodachi no ie ni iku toki wa, chiisai omiyage o motte ikimashō.", t: "Quando for à casa de um amigo, leve uma pequena lembrança." },
      { s: "おかしやくだものがよろこばれます。", r: "Okashi ya kudamono ga yorokobaremasu.", t: "Doces e frutas são bem recebidos." },
      { s: "入るときは「おじゃまします」と言います。", r: "Hairu toki wa \"ojama shimasu\" to iimasu.", t: "Ao entrar, diz-se \"ojama shimasu\" (com licença)." },
      { s: "帰るときは「おじゃましました」と言いましょう。", r: "Kaeru toki wa \"ojama shimashita\" to iimashō.", t: "Ao ir embora, diga \"ojama shimashita\"." }
    ],
    words: [
      { w: "玄関", r: "げんかん · genkan", t: "entrada da casa" },
      { w: "ぬぐ", r: "ぬぐ · nugu", t: "tirar (roupa, sapato)" },
      { w: "はく", r: "はく · haku", t: "calçar, vestir (da cintura para baixo)" },
      { w: "たたみ", r: "たたみ · tatami", t: "tatame" },
      { w: "ならべる", r: "ならべる · naraberu", t: "alinhar, arrumar em fila" },
      { w: "おじゃまします", r: "おじゃまします · ojama shimasu", t: "com licença (ao entrar na casa de alguém)" }
    ],
    quiz: [
      { q: "Onde se tiram os sapatos?", options: ["No quarto", "Na entrada", "No banheiro", "No jardim"], a: 1, why: "「玄関でくつをぬぎます。」" },
      { q: "O que se faz em um cômodo de tatame?", options: ["Usa-se chinelo de banheiro", "Entra-se de sapato", "Tiram-se também os chinelos", "Usam-se dois pares de chinelos"], a: 2, why: "「たたみの部屋ではスリッパもぬぎます。」" },
      { q: "O que é bom levar à casa de um amigo?", options: ["Doces ou frutas", "Chinelos novos", "Dinheiro", "Flores de cerejeira"], a: 0, why: "「おかしやくだものがよろこばれます。」" },
      { q: "O que se diz ao ir embora?", options: ["いただきます", "おじゃまします", "いらっしゃいませ", "おじゃましました"], a: 3, why: "「帰るときは「おじゃましました」と言いましょう。」" }
    ]
  },
  {
    id: "ja-r-a2-4",
    level: "A2",
    kind: "história",
    title: "アルバイトの初日",
    titlePt: "O primeiro dia no trabalho de meio período",
    lines: [
      { s: "先月から、駅前のコンビニでアルバイトを始めました。", r: "Sengetsu kara, ekimae no konbini de arubaito o hajimemashita.", t: "Desde o mês passado, comecei a trabalhar meio período na loja de conveniência em frente à estação." },
      { s: "初めての日は、とてもきんちょうしました。", r: "Hajimete no hi wa, totemo kinchō shimashita.", t: "No primeiro dia, fiquei muito nervoso." },
      { s: "店長がレジの使い方を教えてくれました。", r: "Tenchō ga reji no tsukaikata o oshiete kuremashita.", t: "O gerente me ensinou a usar o caixa." },
      { s: "でも、ボタンが多くて、なかなかおぼえられませんでした。", r: "Demo, botan ga ōkute, nakanaka oboeraremasen deshita.", t: "Mas havia muitos botões, e eu não conseguia decorá-los." },
      { s: "お客さんに「おべんとうを温めますか」と聞くのもわすれました。", r: "Okyakusan ni \"obentō o atatamemasu ka\" to kiku no mo wasuremashita.", t: "Também me esqueci de perguntar ao cliente: \"Quer que esquente a marmita?\"" },
      { s: "おつりをまちがえて、お客さんにあやまりました。", r: "Otsuri o machigaete, okyakusan ni ayamarimashita.", t: "Errei o troco e pedi desculpas ao cliente." },
      { s: "店長は「だいじょうぶ、みんな初めはそうだよ」と言いました。", r: "Tenchō wa \"daijōbu, minna hajime wa sō da yo\" to iimashita.", t: "O gerente disse: \"Tudo bem, todo mundo é assim no começo\"." },
      { s: "その言葉を聞いて、少し安心しました。", r: "Sono kotoba o kiite, sukoshi anshin shimashita.", t: "Ao ouvir essas palavras, fiquei um pouco mais tranquilo." },
      { s: "一か月たって、今は一人でレジができるようになりました。", r: "Ikkagetsu tatte, ima wa hitori de reji ga dekiru yō ni narimashita.", t: "Passado um mês, agora já consigo operar o caixa sozinho." },
      { s: "お客さんに「ありがとう」と言われると、うれしくなります。", r: "Okyakusan ni \"arigatō\" to iwareru to, ureshiku narimasu.", t: "Quando um cliente me diz \"obrigado\", fico feliz." },
      { s: "アルバイトは大変ですが、日本語の勉強にもなります。", r: "Arubaito wa taihen desu ga, nihongo no benkyō ni mo narimasu.", t: "O trabalho é puxado, mas também serve para estudar japonês." }
    ],
    words: [
      { w: "アルバイト", r: "アルバイト · arubaito", t: "trabalho de meio período" },
      { w: "店長", r: "てんちょう · tenchō", t: "gerente da loja" },
      { w: "きんちょうする", r: "きんちょうする · kinchō suru", t: "ficar nervoso, tenso" },
      { w: "あやまる", r: "あやまる · ayamaru", t: "pedir desculpas" },
      { w: "安心する", r: "あんしんする · anshin suru", t: "ficar tranquilo, aliviado" },
      { w: "おぼえる", r: "おぼえる · oboeru", t: "memorizar, aprender" }
    ],
    quiz: [
      { q: "Onde o narrador trabalha?", options: ["Em um restaurante", "Em uma livraria", "Em uma estação de trem", "Em uma loja de conveniência"], a: 3, why: "「駅前のコンビニでアルバイトを始めました。」" },
      { q: "Por que ele pediu desculpas ao cliente?", options: ["Porque errou o troco", "Porque chegou atrasado", "Porque queimou a marmita", "Porque não falava japonês"], a: 0, why: "「おつりをまちがえて、お客さんにあやまりました。」" },
      { q: "O que o gerente disse a ele?", options: ["Que ele devia estudar mais", "Que todo mundo é assim no começo", "Que ele estava demitido", "Que o cliente estava errado"], a: 1, why: "「だいじょうぶ、みんな初めはそうだよ」." },
      { q: "O que mudou depois de um mês?", options: ["Ele virou gerente", "Ele largou o trabalho", "Ele consegue operar o caixa sozinho", "Ele mudou de loja"], a: 2, why: "「今は一人でレジができるようになりました。」" }
    ]
  },
  {
    id: "ja-r-a2-5",
    level: "A2",
    kind: "diálogo",
    title: "道をたずねる",
    titlePt: "Pedindo informações na rua",
    lines: [
      { s: "マリア：すみません、ちょっとうかがってもいいですか。", r: "Maria: Sumimasen, chotto ukagatte mo ii desu ka.", t: "Maria: Com licença, posso fazer uma pergunta?" },
      { s: "女の人：はい、何でしょうか。", r: "Onna no hito: Hai, nan deshō ka.", t: "Mulher: Sim, o que seria?" },
      { s: "マリア：市立図書館へ行きたいんですが、道がわからなくて。", r: "Maria: Shiritsu toshokan e ikitai n desu ga, michi ga wakaranakute.", t: "Maria: Quero ir à biblioteca municipal, mas não sei o caminho." },
      { s: "女の人：図書館ですね。この道をまっすぐ行ってください。", r: "Onna no hito: Toshokan desu ne. Kono michi o massugu itte kudasai.", t: "Mulher: A biblioteca, certo? Siga reto por esta rua." },
      { s: "女の人：二つ目の信号を右にまがると、郵便局があります。", r: "Onna no hito: Futatsume no shingō o migi ni magaru to, yūbinkyoku ga arimasu.", t: "Mulher: Virando à direita no segundo semáforo, há uma agência dos correios." },
      { s: "女の人：図書館はそのとなりですよ。", r: "Onna no hito: Toshokan wa sono tonari desu yo.", t: "Mulher: A biblioteca fica ao lado dela." },
      { s: "マリア：ここから歩いて何分ぐらいかかりますか。", r: "Maria: Koko kara aruite nanpun gurai kakarimasu ka.", t: "Maria: Quantos minutos leva a pé daqui?" },
      { s: "女の人：十分ぐらいだと思います。", r: "Onna no hito: Jippun gurai da to omoimasu.", t: "Mulher: Acho que uns dez minutos." },
      { s: "女の人：でも、今日は月曜日だから、休みかもしれませんよ。", r: "Onna no hito: Demo, kyō wa getsuyōbi da kara, yasumi kamo shiremasen yo.", t: "Mulher: Mas, como hoje é segunda-feira, talvez esteja fechada." },
      { s: "マリア：えっ、そうなんですか。知りませんでした。", r: "Maria: E, sō na n desu ka. Shirimasen deshita.", t: "Maria: Ah, é mesmo? Eu não sabia." },
      { s: "マリア：じゃあ、行く前に電話で聞いてみます。ご親切にありがとうございました。", r: "Maria: Jā, iku mae ni denwa de kiite mimasu. Goshinsetsu ni arigatō gozaimashita.", t: "Maria: Então vou ligar para perguntar antes de ir. Muito obrigada pela gentileza." }
    ],
    words: [
      { w: "図書館", r: "としょかん · toshokan", t: "biblioteca" },
      { w: "信号", r: "しんごう · shingō", t: "semáforo" },
      { w: "まがる", r: "まがる · magaru", t: "virar, dobrar" },
      { w: "郵便局", r: "ゆうびんきょく · yūbinkyoku", t: "agência dos correios" },
      { w: "となり", r: "となり · tonari", t: "ao lado, vizinho" },
      { w: "まっすぐ", r: "まっすぐ · massugu", t: "reto, em frente" }
    ],
    quiz: [
      { q: "Aonde a Maria quer ir?", options: ["Aos correios", "À estação", "À biblioteca municipal", "Ao hospital"], a: 2, why: "「市立図書館へ行きたいんですが」." },
      { q: "Onde ela deve virar à direita?", options: ["No segundo semáforo", "No primeiro semáforo", "Em frente aos correios", "Na terceira esquina"], a: 0, why: "「二つ目の信号を右にまがると」." },
      { q: "Quanto tempo leva a pé?", options: ["Dois minutos", "Cerca de dez minutos", "Meia hora", "Cinco minutos"], a: 1, why: "「十分ぐらいだと思います。」" },
      { q: "Por que a biblioteca talvez esteja fechada?", options: ["Porque é feriado nacional", "Porque está em reforma", "Porque já é tarde", "Porque é segunda-feira"], a: 3, why: "「今日は月曜日だから、休みかもしれませんよ。」" }
    ]
  },
  {
    id: "ja-r-a2-6",
    level: "A2",
    kind: "história",
    title: "かさの話",
    titlePt: "A história do guarda-chuva",
    lines: [
      { s: "わたしはよくかさをなくします。", r: "Watashi wa yoku kasa o nakushimasu.", t: "Eu perco guarda-chuvas com frequência." },
      { s: "今年はもう三本もなくしてしまいました。", r: "Kotoshi wa mō sanbon mo nakushite shimaimashita.", t: "Este ano já perdi nada menos que três." },
      { s: "電車の中や店に、いつもわすれてしまうのです。", r: "Densha no naka ya mise ni, itsumo wasurete shimau no desu.", t: "Sempre acabo esquecendo no trem ou em lojas." },
      { s: "それで先週、少し高くていいかさを買いました。", r: "Sorede senshū, sukoshi takakute ii kasa o kaimashita.", t: "Por isso, na semana passada comprei um guarda-chuva bom e um pouco caro." },
      { s: "「高いかさなら、ぜったいにわすれない」と思ったからです。", r: "\"Takai kasa nara, zettai ni wasurenai\" to omotta kara desu.", t: "É que pensei: \"Se for um guarda-chuva caro, com certeza não vou esquecer\"." },
      { s: "きのうは朝から雨がふっていました。", r: "Kinō wa asa kara ame ga futte imashita.", t: "Ontem estava chovendo desde a manhã." },
      { s: "わたしは新しいかさを持って、会社へ行きました。", r: "Watashi wa atarashii kasa o motte, kaisha e ikimashita.", t: "Peguei o guarda-chuva novo e fui para a empresa." },
      { s: "電車の中でも、かさをずっと手に持っていました。", r: "Densha no naka de mo, kasa o zutto te ni motte imashita.", t: "Mesmo dentro do trem, fiquei o tempo todo com o guarda-chuva na mão." },
      { s: "会社に着いて、「今日はわすれなかった」とよろこびました。", r: "Kaisha ni tsuite, \"kyō wa wasurenakatta\" to yorokobimashita.", t: "Ao chegar à empresa, fiquei contente: \"Hoje eu não esqueci\"." },
      { s: "でも、そのとき気がつきました。", r: "Demo, sono toki ki ga tsukimashita.", t: "Mas foi aí que eu percebi." },
      { s: "かばんを電車にわすれていたのです。", r: "Kaban o densha ni wasurete ita no desu.", t: "Eu tinha esquecido a bolsa no trem." }
    ],
    words: [
      { w: "かさ", r: "かさ · kasa", t: "guarda-chuva" },
      { w: "なくす", r: "なくす · nakusu", t: "perder (um objeto)" },
      { w: "わすれる", r: "わすれる · wasureru", t: "esquecer" },
      { w: "ぜったいに", r: "ぜったいに · zettai ni", t: "com certeza, de jeito nenhum" },
      { w: "気がつく", r: "きがつく · ki ga tsuku", t: "perceber, dar-se conta" },
      { w: "着く", r: "つく · tsuku", t: "chegar" }
    ],
    quiz: [
      { q: "Quantos guarda-chuvas o narrador perdeu este ano?", options: ["Um", "Três", "Dois", "Cinco"], a: 1, why: "「今年はもう三本もなくしてしまいました。」" },
      { q: "Por que ele comprou um guarda-chuva caro?", options: ["Porque era bonito", "Porque estava em promoção", "Porque era presente para alguém", "Porque achou que assim não o esqueceria"], a: 3, why: "「高いかさなら、ぜったいにわすれない」と思ったからです。" },
      { q: "O que ele fez com o guarda-chuva no trem?", options: ["Segurou-o na mão o tempo todo", "Colocou-o no chão", "Guardou-o na bolsa", "Emprestou-o a alguém"], a: 0, why: "「かさをずっと手に持っていました。」" },
      { q: "O que aconteceu no final?", options: ["Ele perdeu o guarda-chuva de novo", "Parou de chover", "Ele esqueceu a bolsa no trem", "Ele chegou atrasado"], a: 2, why: "「かばんを電車にわすれていたのです。」" }
    ]
  }
]);
