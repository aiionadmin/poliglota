window.COURSE_DATA = window.COURSE_DATA || {};
window.COURSE_DATA.ja = window.COURSE_DATA.ja || {};
window.COURSE_DATA.ja.A2 = {
  title: "Básico (JLPT N4)",
  goal: "Ao terminar, você consegue conversar no dia a dia em estilo simples e educado, contar experiências, viajar, fazer compras, falar de saúde e expressar opiniões, desejos e condições.",
  units: [
    {
      id: "ja-a2-1",
      title: "Forma simples e opiniões",
      desc: "A forma de dicionário e a forma ない, base da fala casual, e como citar e opinar com と.",
      vocab: [
        { w: "思う", k: "おもう", r: "omou", t: "achar, pensar", ex: "明日は雨が降ると思います。", exr: "Ashita wa ame ga furu to omoimasu.", ext: "Acho que amanhã vai chover." },
        { w: "言う", k: "いう", r: "iu", t: "dizer", ex: "先生は「テストは来週だ」と言いました。", exr: "Sensei wa 'tesuto wa raishū da' to iimashita.", ext: "O professor disse: 'a prova é na semana que vem'." },
        { w: "知る", k: "しる", r: "shiru", t: "saber, conhecer", ex: "田中さんの電話番号を知っていますか。", exr: "Tanaka-san no denwa bangō o shitte imasu ka.", ext: "Você sabe o telefone do Sr. Tanaka?" },
        { w: "分かる", k: "わかる", r: "wakaru", t: "entender", ex: "日本語が少し分かります。", exr: "Nihongo ga sukoshi wakarimasu.", ext: "Entendo um pouco de japonês." },
        { w: "使う", k: "つかう", r: "tsukau", t: "usar", ex: "このパソコンを使ってもいいですか。", exr: "Kono pasokon o tsukatte mo ii desu ka.", ext: "Posso usar este computador?" },
        { w: "作る", k: "つくる", r: "tsukuru", t: "fazer, preparar", ex: "週末によくカレーを作る。", exr: "Shūmatsu ni yoku karē o tsukuru.", ext: "No fim de semana costumo fazer curry." },
        { w: "忘れる", k: "わすれる", r: "wasureru", t: "esquecer", ex: "傘を忘れないでください。", exr: "Kasa o wasurenaide kudasai.", ext: "Não esqueça o guarda-chuva, por favor." },
        { w: "覚える", k: "おぼえる", r: "oboeru", t: "memorizar, lembrar", ex: "毎日、新しい単語を五つ覚える。", exr: "Mainichi, atarashii tango o itsutsu oboeru.", ext: "Memorizo cinco palavras novas por dia." },
        { w: "意味", k: "いみ", r: "imi", t: "significado", ex: "この文の意味が分かりません。", exr: "Kono bun no imi ga wakarimasen.", ext: "Não entendo o significado desta frase." },
        { w: "言葉", k: "ことば", r: "kotoba", t: "palavra; linguagem", ex: "この言葉は辞書にない。", exr: "Kono kotoba wa jisho ni nai.", ext: "Esta palavra não está no dicionário." },
        { w: "漢字", k: "かんじ", r: "kanji", t: "kanji (ideograma)", ex: "漢字を書くのは難しい。", exr: "Kanji o kaku no wa muzukashii.", ext: "Escrever kanji é difícil." },
        { w: "質問", k: "しつもん", r: "shitsumon", t: "pergunta", ex: "何か質問はありますか。", exr: "Nanika shitsumon wa arimasu ka.", ext: "Há alguma pergunta?" },
        { w: "答える", k: "こたえる", r: "kotaeru", t: "responder", ex: "学生は大きい声で答えた。", exr: "Gakusei wa ōkii koe de kotaeta.", ext: "O aluno respondeu em voz alta." },
        { w: "説明", k: "せつめい", r: "setsumei", t: "explicação", ex: "もう一度説明してください。", exr: "Mō ichido setsumei shite kudasai.", ext: "Explique mais uma vez, por favor." }
      ],
      grammar: [
        { title: "Forma simples: dicionário e 〜ない",
          explain: "A forma simples (普通形) é usada com amigos e família e dentro de muitas estruturas gramaticais. O afirmativo é a forma de dicionário (行く, 食べる). Para o negativo ない: no grupo 1, a vogal final u vira a + ない (書く→書かない, 飲む→飲まない; verbos em う fazem わない: 買う→買わない); no grupo 2, troca-se る por ない (食べる→食べない); irregulares: する→しない, 来る→こない, e ある→ない. Erro típico: dizer 買あない ou あらない.",
          examples: [
            { s: "明日、映画を見る。", r: "Ashita, eiga o miru.", t: "Amanhã vou ver um filme." },
            { s: "私は肉を食べない。", r: "Watashi wa niku o tabenai.", t: "Eu não como carne." },
            { s: "今日は学校に行かない。", r: "Kyō wa gakkō ni ikanai.", t: "Hoje não vou à escola." },
            { s: "今、時間がない。", r: "Ima, jikan ga nai.", t: "Agora não tenho tempo." }
          ]
        },
        { title: "〜と思う e 〜と言う",
          explain: "Para dar opinião ou citar o que alguém disse, usa-se a forma simples + と + 思う/言う. A polidez da frase fica só no verbo final (思います, 言いました). Substantivos e adjetivos な precisam de だ antes de と: 学生だと思います, 静かだと思います. Para dizer 'acho que não', o natural é negar a oração interna: 来ないと思います. Erro típico de brasileiros: colocar forma ます antes de と (✗ 行きますと思います) ou esquecer o だ.",
          examples: [
            { s: "日本語は面白いと思います。", r: "Nihongo wa omoshiroi to omoimasu.", t: "Acho que japonês é interessante." },
            { s: "彼は来ないと思う。", r: "Kare wa konai to omou.", t: "Acho que ele não vem." },
            { s: "田中さんは明日休むと言いました。", r: "Tanaka-san wa ashita yasumu to iimashita.", t: "O Sr. Tanaka disse que vai faltar amanhã." },
            { s: "あの人は先生だと思います。", r: "Ano hito wa sensei da to omoimasu.", t: "Acho que aquela pessoa é professor." }
          ]
        }
      ],
      phrases: [
        { s: "どう思いますか。", r: "Dō omoimasu ka.", t: "O que você acha?" },
        { s: "私もそう思います。", r: "Watashi mo sō omoimasu.", t: "Eu também acho." },
        { s: "これは日本語で何と言いますか。", r: "Kore wa nihongo de nan to iimasu ka.", t: "Como se diz isto em japonês?" },
        { s: "よく分かりません。", r: "Yoku wakarimasen.", t: "Não entendo bem." },
        { s: "すみません、知りません。", r: "Sumimasen, shirimasen.", t: "Desculpe, não sei." },
        { s: "この言葉の意味を教えてください。", r: "Kono kotoba no imi o oshiete kudasai.", t: "Por favor, me diga o significado desta palavra." }
      ],
      quiz: [
        { q: "Qual é a forma ない de 「書く」?", options: ["書きない", "書かない", "書くない", "書けない"], a: 1, why: "Grupo 1: く → か + ない." },
        { q: "Qual é a forma ない de 「買う」?", options: ["買あない", "買いない", "買わない", "買うない"], a: 2, why: "Verbos em う fazem わない." },
        { q: "Complete: 明日は雨が降る___思います。", options: ["と", "を", "に", "が"], a: 0, why: "と marca o conteúdo do pensamento ou da fala." },
        { q: "Qual frase está correta?", options: ["田中さんは学生と思います。", "田中さんは学生ですと思います。", "田中さんは学生なと思います。", "田中さんは学生だと思います。"], a: 3, why: "Substantivo precisa de だ antes de と思います." },
        { q: "Qual é a forma simples negativa de 「来ます」?", options: ["きない", "くない", "こない", "こらない"], a: 2, why: "来る é irregular: こない." },
        { q: "O que significa 「覚える」?", options: ["memorizar", "esquecer", "responder", "explicar"], a: 0, why: "覚える (おぼえる) = memorizar, lembrar." }
      ]
    },
    {
      id: "ja-a2-2",
      title: "Permissões, proibições e sequências",
      desc: "Usos da forma て: pedir permissão, proibir, encadear ações e descrever estados.",
      vocab: [
        { w: "開ける", k: "あける", r: "akeru", t: "abrir", ex: "暑いので、ドアを開けてください。", exr: "Atsui node, doa o akete kudasai.", ext: "Está quente, então abra a porta, por favor." },
        { w: "閉める", k: "しめる", r: "shimeru", t: "fechar", ex: "カーテンを閉めてもいいですか。", exr: "Kāten o shimete mo ii desu ka.", ext: "Posso fechar a cortina?" },
        { w: "座る", k: "すわる", r: "suwaru", t: "sentar-se", ex: "ここに座ってもいいですか。", exr: "Koko ni suwatte mo ii desu ka.", ext: "Posso me sentar aqui?" },
        { w: "立つ", k: "たつ", r: "tatsu", t: "ficar em pé", ex: "電車の中でずっと立っていました。", exr: "Densha no naka de zutto tatte imashita.", ext: "Fiquei em pé o tempo todo no trem." },
        { w: "入る", k: "はいる", r: "hairu", t: "entrar", ex: "靴を脱いでから、部屋に入ります。", exr: "Kutsu o nuide kara, heya ni hairimasu.", ext: "Entro no quarto depois de tirar os sapatos." },
        { w: "出る", k: "でる", r: "deru", t: "sair", ex: "毎朝七時に家を出ます。", exr: "Maiasa shichiji ni ie o demasu.", ext: "Saio de casa às sete toda manhã." },
        { w: "借りる", k: "かりる", r: "kariru", t: "pegar emprestado", ex: "図書館で本を借りました。", exr: "Toshokan de hon o karimashita.", ext: "Peguei um livro emprestado na biblioteca." },
        { w: "貸す", k: "かす", r: "kasu", t: "emprestar", ex: "ペンを貸してください。", exr: "Pen o kashite kudasai.", ext: "Empreste-me uma caneta, por favor." },
        { w: "手伝う", k: "てつだう", r: "tetsudau", t: "ajudar", ex: "毎晩、母の料理を手伝います。", exr: "Maiban, haha no ryōri o tetsudaimasu.", ext: "Toda noite ajudo minha mãe a cozinhar." },
        { w: "吸う", k: "すう", r: "suu", t: "fumar; aspirar", ex: "ここでたばこを吸ってはいけません。", exr: "Koko de tabako o sutte wa ikemasen.", ext: "Não é permitido fumar aqui." },
        { w: "写真", k: "しゃしん", r: "shashin", t: "fotografia", ex: "ここで写真を撮ってもいいですか。", exr: "Koko de shashin o totte mo ii desu ka.", ext: "Posso tirar fotos aqui?" },
        { w: "窓", k: "まど", r: "mado", t: "janela", ex: "窓から富士山が見えます。", exr: "Mado kara Fujisan ga miemasu.", ext: "Da janela dá para ver o Monte Fuji." },
        { w: "電気", k: "でんき", r: "denki", t: "luz; eletricidade", ex: "寝る前に電気を消してください。", exr: "Neru mae ni denki o keshite kudasai.", ext: "Apague a luz antes de dormir, por favor." },
        { w: "急ぐ", k: "いそぐ", r: "isogu", t: "apressar-se", ex: "時間がないから、急いでください。", exr: "Jikan ga nai kara, isoide kudasai.", ext: "Não temos tempo, então se apresse, por favor." }
      ],
      grammar: [
        { title: "〜てもいいです, 〜てはいけません e 〜ないでください",
          explain: "Forma て + もいいです dá ou pede permissão ('pode...', 'posso...?'). Forma て + はいけません expressa proibição ('não pode'). Para pedir que alguém não faça algo, use a forma ない + でください. Para recusar uma permissão com delicadeza, os japoneses evitam o いけません direto e preferem すみません、ちょっと…. Erro típico: formar o pedido negativo a partir da forma て (✗ 吸ってないでください) em vez de 吸わないでください.",
          examples: [
            { s: "ここに座ってもいいですか。", r: "Koko ni suwatte mo ii desu ka.", t: "Posso me sentar aqui?" },
            { s: "教室で食べてはいけません。", r: "Kyōshitsu de tabete wa ikemasen.", t: "Não se pode comer na sala de aula." },
            { s: "ここに荷物を置かないでください。", r: "Koko ni nimotsu o okanaide kudasai.", t: "Por favor, não coloque bagagem aqui." },
            { s: "窓を開けてもいいですよ。", r: "Mado o akete mo ii desu yo.", t: "Pode abrir a janela." }
          ]
        },
        { title: "Sequência com 〜て e 〜てから; estado com 〜ている",
          explain: "A forma て encadeia ações na ordem em que acontecem: 起きて、顔を洗って、出かけます. 〜てから enfatiza 'depois de fazer A, faço B'. O tempo da frase inteira é dado só pelo último verbo. Além de ação em andamento, 〜ている também indica estado resultante ou situação estável: 結婚しています (sou casado), 住んでいます (moro), 知っています (sei). Erro típico: dizer 結婚します para 'sou casado' ou 知ります para 'sei'.",
          examples: [
            { s: "朝ご飯を食べて、会社へ行きます。", r: "Asagohan o tabete, kaisha e ikimasu.", t: "Tomo café da manhã e vou para a empresa." },
            { s: "手を洗ってから、食べましょう。", r: "Te o aratte kara, tabemashō.", t: "Vamos comer depois de lavar as mãos." },
            { s: "兄は大阪に住んでいます。", r: "Ani wa Ōsaka ni sunde imasu.", t: "Meu irmão mais velho mora em Osaka." },
            { s: "窓が開いています。", r: "Mado ga aite imasu.", t: "A janela está aberta." }
          ]
        }
      ],
      phrases: [
        { s: "入ってもいいですか。", r: "Haitte mo ii desu ka.", t: "Posso entrar?" },
        { s: "ちょっと手伝ってくれませんか。", r: "Chotto tetsudatte kuremasen ka.", t: "Pode me ajudar um pouquinho?" },
        { s: "ここに車を止めてはいけません。", r: "Koko ni kuruma o tomete wa ikemasen.", t: "Não se pode estacionar aqui." },
        { s: "心配しないでください。", r: "Shinpai shinaide kudasai.", t: "Não se preocupe." },
        { s: "すみません、ちょっと…。", r: "Sumimasen, chotto...", t: "Desculpe, é que... (recusa delicada)" },
        { s: "私は結婚しています。", r: "Watashi wa kekkon shite imasu.", t: "Eu sou casado(a)." }
      ],
      quiz: [
        { q: "Complete: ここで写真を撮って___いいですか。", options: ["は", "も", "を", "に"], a: 1, why: "〜てもいいですか pede permissão." },
        { q: "Como se diz 'Não fume, por favor'?", options: ["たばこを吸ってください。", "たばこを吸ってないでください。", "たばこを吸いませんください。", "たばこを吸わないでください。"], a: 3, why: "Pedido negativo: forma ない + でください." },
        { q: "Complete: 手を___から、食べます。", options: ["洗って", "洗う", "洗い", "洗った"], a: 0, why: "〜てから = depois de fazer." },
        { q: "Como se diz 'Moro em Tóquio'?", options: ["東京に住みます。", "東京で住みました。", "東京に住んでいます。", "東京を住んでいます。"], a: 2, why: "Estado estável usa 〜ています, com に para o lugar de residência." },
        { q: "Qual é a diferença entre 借りる e 貸す?", options: ["借りる = emprestar; 貸す = pegar emprestado", "借りる = pegar emprestado; 貸す = emprestar", "São sinônimos", "借りる = comprar; 貸す = vender"], a: 1, why: "借りる é receber emprestado; 貸す é ceder emprestado." },
        { q: "Qual é a forma て de 「急ぐ」?", options: ["急いて", "急って", "急んで", "急いで"], a: 3, why: "Verbos em ぐ fazem いで." }
      ]
    },
    {
      id: "ja-a2-3",
      title: "Viagens e experiências",
      desc: "Contar o que já fez com a forma た e 〜たことがある, e listar atividades com 〜たり.",
      vocab: [
        { w: "旅行", k: "りょこう", r: "ryokō", t: "viagem", ex: "夏休みに北海道を旅行しました。", exr: "Natsuyasumi ni Hokkaidō o ryokō shimashita.", ext: "Nas férias de verão viajei por Hokkaido." },
        { w: "空港", k: "くうこう", r: "kūkō", t: "aeroporto", ex: "空港までバスで一時間かかります。", exr: "Kūkō made basu de ichijikan kakarimasu.", ext: "Leva uma hora de ônibus até o aeroporto." },
        { w: "飛行機", k: "ひこうき", r: "hikōki", t: "avião", ex: "飛行機で沖縄へ行きました。", exr: "Hikōki de Okinawa e ikimashita.", ext: "Fui a Okinawa de avião." },
        { w: "切符", k: "きっぷ", r: "kippu", t: "bilhete, passagem", ex: "駅で新幹線の切符を買いました。", exr: "Eki de shinkansen no kippu o kaimashita.", ext: "Comprei a passagem do trem-bala na estação." },
        { w: "予約", k: "よやく", r: "yoyaku", t: "reserva", ex: "ホテルを予約しましたか。", exr: "Hoteru o yoyaku shimashita ka.", ext: "Você reservou o hotel?" },
        { w: "泊まる", k: "とまる", r: "tomaru", t: "hospedar-se", ex: "京都の旅館に泊まったことがあります。", exr: "Kyōto no ryokan ni tomatta koto ga arimasu.", ext: "Já me hospedei numa pousada tradicional em Quioto." },
        { w: "荷物", k: "にもつ", r: "nimotsu", t: "bagagem", ex: "荷物が多いので、タクシーで行きます。", exr: "Nimotsu ga ōi node, takushī de ikimasu.", ext: "Tenho muita bagagem, então vou de táxi." },
        { w: "地図", k: "ちず", r: "chizu", t: "mapa", ex: "地図を見ながら歩きました。", exr: "Chizu o minagara arukimashita.", ext: "Caminhei olhando o mapa." },
        { w: "海", k: "うみ", r: "umi", t: "mar", ex: "ホテルの部屋から海が見えます。", exr: "Hoteru no heya kara umi ga miemasu.", ext: "Do quarto do hotel dá para ver o mar." },
        { w: "山", k: "やま", r: "yama", t: "montanha", ex: "日曜日に友達と山に登りました。", exr: "Nichiyōbi ni tomodachi to yama ni noborimashita.", ext: "No domingo subi uma montanha com amigos." },
        { w: "温泉", k: "おんせん", r: "onsen", t: "termas, águas termais", ex: "日本の温泉に入ったことがありますか。", exr: "Nihon no onsen ni haitta koto ga arimasu ka.", ext: "Você já entrou numa terma japonesa?" },
        { w: "外国", k: "がいこく", r: "gaikoku", t: "país estrangeiro, exterior", ex: "まだ外国へ行ったことがありません。", exr: "Mada gaikoku e itta koto ga arimasen.", ext: "Ainda nunca fui ao exterior." },
        { w: "案内", k: "あんない", r: "annai", t: "guia, orientação", ex: "友達が町を案内してくれました。", exr: "Tomodachi ga machi o annai shite kuremashita.", ext: "Um amigo me mostrou a cidade." },
        { w: "乗る", k: "のる", r: "noru", t: "embarcar, andar de (veículo)", ex: "東京駅で電車に乗りました。", exr: "Tōkyō-eki de densha ni norimashita.", ext: "Embarquei no trem na estação de Tóquio." }
      ],
      grammar: [
        { title: "Forma た e 〜たことがあります",
          explain: "A forma た é o passado simples e se forma exatamente como a forma て, trocando て/で por た/だ (行って→行った, 飲んで→飲んだ, 食べて→食べた). Forma た + ことがあります expressa experiência de vida: 'já fiz alguma vez'. O negativo 〜たことがありません significa 'nunca fiz'. Não se usa para fatos recentes com data definida: para 'ontem comi sushi' diga apenas 昨日すしを食べました. Erro típico: usar a forma de dicionário (✗ 行くことがあります), que significa 'às vezes vou'.",
          examples: [
            { s: "日本へ行ったことがあります。", r: "Nihon e itta koto ga arimasu.", t: "Já fui ao Japão." },
            { s: "納豆を食べたことがありません。", r: "Nattō o tabeta koto ga arimasen.", t: "Nunca comi nattō." },
            { s: "富士山に登ったことがありますか。", r: "Fujisan ni nobotta koto ga arimasu ka.", t: "Você já subiu o Monte Fuji?" },
            { s: "昨日、友達と映画を見た。", r: "Kinō, tomodachi to eiga o mita.", t: "Ontem vi um filme com um amigo." }
          ]
        },
        { title: "〜たり〜たりします",
          explain: "Para citar algumas ações como exemplos, sem ordem definida, usa-se forma た + り, repetida, e a frase termina com する: 買い物をしたり、映画を見たりします. Dá a ideia de 'fazer coisas como A e B, entre outras'. O tempo e a polidez ficam só no する final (しました, したいです). Erro típico: esquecer o する no fim, ou usar 〜て、〜て quando as ações não acontecem em sequência.",
          examples: [
            { s: "週末は本を読んだり、音楽を聞いたりします。", r: "Shūmatsu wa hon o yondari, ongaku o kiitari shimasu.", t: "No fim de semana leio livros, ouço música etc." },
            { s: "京都でお寺を見たり、買い物をしたりしました。", r: "Kyōto de o-tera o mitari, kaimono o shitari shimashita.", t: "Em Quioto visitei templos, fiz compras etc." },
            { s: "休みの日は泳いだり、散歩したりします。", r: "Yasumi no hi wa oyoidari, sanpo shitari shimasu.", t: "Nos dias de folga nado, passeio etc." }
          ]
        }
      ],
      phrases: [
        { s: "日本へ行ったことがありますか。", r: "Nihon e itta koto ga arimasu ka.", t: "Você já foi ao Japão?" },
        { s: "チェックインをお願いします。", r: "Chekkuin o onegai shimasu.", t: "Gostaria de fazer o check-in." },
        { s: "この電車は京都に止まりますか。", r: "Kono densha wa Kyōto ni tomarimasu ka.", t: "Este trem para em Quioto?" },
        { s: "窓側の席をお願いします。", r: "Madogawa no seki o onegai shimasu.", t: "Um assento na janela, por favor." },
        { s: "駅までどうやって行きますか。", r: "Eki made dō yatte ikimasu ka.", t: "Como faço para chegar à estação?" },
        { s: "写真を撮っていただけませんか。", r: "Shashin o totte itadakemasen ka.", t: "Poderia tirar uma foto, por favor?" }
      ],
      quiz: [
        { q: "Qual é a forma た de 「飲む」?", options: ["飲んだ", "飲った", "飲みた", "飲いた"], a: 0, why: "Como a forma て (飲んで), com だ: 飲んだ." },
        { q: "Complete: 日本へ___ことがあります。", options: ["行く", "行って", "行った", "行き"], a: 2, why: "Experiência: forma た + ことがあります." },
        { q: "Complete: 電車___乗ります。", options: ["を", "に", "で", "が"], a: 1, why: "乗る pede に para o veículo em que se embarca." },
        { q: "Complete: 日曜日は掃除をしたり、テレビを見たり___。", options: ["です", "あります", "います", "します"], a: 3, why: "A estrutura 〜たり〜たり termina com する." },
        { q: "O que significa 「すしを食べたことがありません」?", options: ["Não comi sushi ontem.", "Nunca comi sushi.", "Não quero comer sushi.", "Não posso comer sushi."], a: 1, why: "〜たことがありません = nunca ter feito." },
        { q: "Qual é a leitura de 「切符」?", options: ["きって", "きりふ", "せっぷ", "きっぷ"], a: 3, why: "切符 lê-se きっぷ (kippu). きって é 'selo'." }
      ]
    },
    {
      id: "ja-a2-4",
      title: "Compras e comparações",
      desc: "Comparar produtos, escolher o melhor e dizer que algo é 'demais'.",
      vocab: [
        { w: "値段", k: "ねだん", r: "nedan", t: "preço", ex: "このかばんの値段はいくらですか。", exr: "Kono kaban no nedan wa ikura desu ka.", ext: "Qual é o preço desta bolsa?" },
        { w: "店員", k: "てんいん", r: "ten'in", t: "atendente, vendedor", ex: "店員にサイズを聞きました。", exr: "Ten'in ni saizu o kikimashita.", ext: "Perguntei o tamanho ao atendente." },
        { w: "財布", k: "さいふ", r: "saifu", t: "carteira", ex: "財布を家に忘れました。", exr: "Saifu o ie ni wasuremashita.", ext: "Esqueci a carteira em casa." },
        { w: "選ぶ", k: "えらぶ", r: "erabu", t: "escolher", ex: "好きなものを一つ選んでください。", exr: "Suki na mono o hitotsu erande kudasai.", ext: "Escolha um de que você goste." },
        { w: "払う", k: "はらう", r: "harau", t: "pagar", ex: "カードで払ってもいいですか。", exr: "Kādo de haratte mo ii desu ka.", ext: "Posso pagar com cartão?" },
        { w: "売る", k: "うる", r: "uru", t: "vender", ex: "あの店は古い本を売っています。", exr: "Ano mise wa furui hon o utte imasu.", ext: "Aquela loja vende livros antigos." },
        { w: "服", k: "ふく", r: "fuku", t: "roupa", ex: "新しい服を買いたいです。", exr: "Atarashii fuku o kaitai desu.", ext: "Quero comprar roupa nova." },
        { w: "靴", k: "くつ", r: "kutsu", t: "sapatos", ex: "この靴は私には小さすぎます。", exr: "Kono kutsu wa watashi ni wa chiisasugimasu.", ext: "Estes sapatos são pequenos demais para mim." },
        { w: "色", k: "いろ", r: "iro", t: "cor", ex: "ほかの色はありますか。", exr: "Hoka no iro wa arimasu ka.", ext: "Tem em outra cor?" },
        { w: "軽い", k: "かるい", r: "karui", t: "leve", ex: "このかばんは軽くて使いやすいです。", exr: "Kono kaban wa karukute tsukaiyasui desu.", ext: "Esta bolsa é leve e fácil de usar." },
        { w: "重い", k: "おもい", r: "omoi", t: "pesado", ex: "この箱はあの箱より重いです。", exr: "Kono hako wa ano hako yori omoi desu.", ext: "Esta caixa é mais pesada que aquela." },
        { w: "便利", k: "べんり", r: "benri", t: "prático, conveniente", ex: "地下鉄はバスより便利です。", exr: "Chikatetsu wa basu yori benri desu.", ext: "O metrô é mais prático que o ônibus." },
        { w: "品物", k: "しなもの", r: "shinamono", t: "mercadoria, artigo", ex: "この店は品物が多いです。", exr: "Kono mise wa shinamono ga ōi desu.", ext: "Esta loja tem muita mercadoria." },
        { w: "試着", k: "しちゃく", r: "shichaku", t: "prova (de roupa)", ex: "このシャツを試着してもいいですか。", exr: "Kono shatsu o shichaku shite mo ii desu ka.", ext: "Posso provar esta camisa?" }
      ],
      grammar: [
        { title: "Comparativo: A は B より / B より A のほうが",
          explain: "より significa 'do que' e vem depois do termo de comparação: A は B より高い = A é mais caro que B. O adjetivo não muda — não existe palavra para 'mais'. Outra forma muito comum é A のほうが (B より) + adjetivo, que destaca o lado vencedor. Para perguntar entre dois, use A と B と、どちらが〜ですか. Erro típico de brasileiros: tentar traduzir 'mais' com もっと em toda comparação, ou colocar より depois do termo errado.",
          examples: [
            { s: "東京は大阪より大きいです。", r: "Tōkyō wa Ōsaka yori ōkii desu.", t: "Tóquio é maior que Osaka." },
            { s: "バスより電車のほうが速いです。", r: "Basu yori densha no hō ga hayai desu.", t: "O trem é mais rápido que o ônibus." },
            { s: "肉と魚と、どちらが好きですか。", r: "Niku to sakana to, dochira ga suki desu ka.", t: "De qual você gosta mais, carne ou peixe?" },
            { s: "魚のほうが好きです。", r: "Sakana no hō ga suki desu.", t: "Gosto mais de peixe." }
          ]
        },
        { title: "Superlativo com 一番 e excesso com 〜すぎる",
          explain: "一番 (いちばん, 'número um') antes do adjetivo forma o superlativo: 一番高い = o mais caro. O grupo comparado é marcado com で (ou の中で): 日本で一番高い山. Para dizer 'demais', junta-se すぎる à raiz: verbos na forma ます sem ます (食べすぎる), adjetivos い sem o い (高すぎる), adjetivos な direto (静かすぎる). すぎる sempre tem sentido negativo, de excesso indesejado. Erro típico: usar すぎる como elogio ('gostoso demais') em contexto formal.",
          examples: [
            { s: "富士山は日本で一番高い山です。", r: "Fujisan wa Nihon de ichiban takai yama desu.", t: "O Monte Fuji é a montanha mais alta do Japão." },
            { s: "果物の中で、いちごが一番好きです。", r: "Kudamono no naka de, ichigo ga ichiban suki desu.", t: "Entre as frutas, a que mais gosto é morango." },
            { s: "このシャツは大きすぎます。", r: "Kono shatsu wa ōkisugimasu.", t: "Esta camisa é grande demais." },
            { s: "昨日は食べすぎました。", r: "Kinō wa tabesugimashita.", t: "Ontem comi demais." }
          ]
        }
      ],
      phrases: [
        { s: "見ているだけです。", r: "Mite iru dake desu.", t: "Só estou olhando." },
        { s: "もう少し大きいサイズはありますか。", r: "Mō sukoshi ōkii saizu wa arimasu ka.", t: "Tem um tamanho um pouco maior?" },
        { s: "カードは使えますか。", r: "Kādo wa tsukaemasu ka.", t: "Aceita cartão?" },
        { s: "袋は要りません。", r: "Fukuro wa irimasen.", t: "Não preciso de sacola." },
        { s: "全部でいくらですか。", r: "Zenbu de ikura desu ka.", t: "Quanto fica tudo?" },
        { s: "これにします。", r: "Kore ni shimasu.", t: "Vou levar este." }
      ],
      quiz: [
        { q: "Complete: 東京は大阪___大きいです。", options: ["ほど", "より", "まで", "から"], a: 1, why: "より = 'do que' na comparação." },
        { q: "Complete: バスより電車の___が速いです。", options: ["ほう", "より", "一番", "もの"], a: 0, why: "〜のほうが destaca o lado que 'ganha' a comparação." },
        { q: "Complete: 富士山は日本___一番高い山です。", options: ["に", "を", "で", "より"], a: 2, why: "O âmbito do superlativo é marcado com で." },
        { q: "Como se diz 'caro demais'?", options: ["高いすぎます", "高くすぎます", "高だすぎます", "高すぎます"], a: 3, why: "Adjetivo い perde o い antes de すぎる." },
        { q: "O que significa 「払う」?", options: ["vender", "escolher", "pagar", "provar"], a: 2, why: "払う (はらう) = pagar." },
        { q: "Como se pergunta 'Qual é mais barato, este ou aquele?'", options: ["これとあれと、どちらが安いですか。", "これとあれと、何が安いですか。", "これはあれが安いですか。", "これよりあれより安いですか。"], a: 0, why: "Entre dois itens usa-se A と B と、どちらが〜." }
      ]
    },
    {
      id: "ja-a2-5",
      title: "Saúde, habilidades e desejos",
      desc: "Falar de sintomas, do que consegue fazer (forma potencial), do que quer e dar conselhos.",
      vocab: [
        { w: "病気", k: "びょうき", r: "byōki", t: "doença", ex: "祖父は病気で入院しています。", exr: "Sofu wa byōki de nyūin shite imasu.", ext: "Meu avô está internado por doença." },
        { w: "病院", k: "びょういん", r: "byōin", t: "hospital", ex: "駅の近くに大きい病院があります。", exr: "Eki no chikaku ni ōkii byōin ga arimasu.", ext: "Há um hospital grande perto da estação." },
        { w: "医者", k: "いしゃ", r: "isha", t: "médico", ex: "姉は医者になりたいと言っています。", exr: "Ane wa isha ni naritai to itte imasu.", ext: "Minha irmã mais velha diz que quer ser médica." },
        { w: "薬", k: "くすり", r: "kusuri", t: "remédio", ex: "一日に三回、この薬を飲んでください。", exr: "Ichinichi ni sankai, kono kusuri o nonde kudasai.", ext: "Tome este remédio três vezes ao dia." },
        { w: "熱", k: "ねつ", r: "netsu", t: "febre", ex: "昨日の夜から熱があります。", exr: "Kinō no yoru kara netsu ga arimasu.", ext: "Estou com febre desde ontem à noite." },
        { w: "風邪", k: "かぜ", r: "kaze", t: "resfriado, gripe", ex: "風邪をひいて、学校を休みました。", exr: "Kaze o hiite, gakkō o yasumimashita.", ext: "Peguei um resfriado e faltei à escola." },
        { w: "頭", k: "あたま", r: "atama", t: "cabeça", ex: "朝から頭が重いです。", exr: "Asa kara atama ga omoi desu.", ext: "Estou com a cabeça pesada desde a manhã." },
        { w: "お腹", k: "おなか", r: "onaka", t: "barriga, estômago", ex: "お腹がすきました。", exr: "Onaka ga sukimashita.", ext: "Estou com fome." },
        { w: "痛い", k: "いたい", r: "itai", t: "dolorido, que dói", ex: "歯が痛くて、何も食べられません。", exr: "Ha ga itakute, nani mo taberaremasen.", ext: "Estou com dor de dente e não consigo comer nada." },
        { w: "治る", k: "なおる", r: "naoru", t: "sarar, curar-se", ex: "けがは一週間で治りました。", exr: "Kega wa isshūkan de naorimashita.", ext: "O machucado sarou em uma semana." },
        { w: "運動", k: "うんどう", r: "undō", t: "exercício físico", ex: "週に三回、運動しています。", exr: "Shū ni sankai, undō shite imasu.", ext: "Faço exercício três vezes por semana." },
        { w: "泳ぐ", k: "およぐ", r: "oyogu", t: "nadar", ex: "私は一キロ泳げます。", exr: "Watashi wa ichi-kiro oyogemasu.", ext: "Eu consigo nadar um quilômetro." },
        { w: "走る", k: "はしる", r: "hashiru", t: "correr", ex: "毎朝、公園を走っています。", exr: "Maiasa, kōen o hashitte imasu.", ext: "Corro no parque toda manhã." },
        { w: "疲れる", k: "つかれる", r: "tsukareru", t: "cansar-se", ex: "今日はたくさん歩いて疲れました。", exr: "Kyō wa takusan aruite tsukaremashita.", ext: "Hoje andei muito e fiquei cansado." }
      ],
      grammar: [
        { title: "Forma potencial: conseguir fazer",
          explain: "A forma potencial expressa capacidade ou possibilidade. Grupo 1: a vogal final u vira e + る (書く→書ける, 飲む→飲める, 話す→話せる). Grupo 2: troca-se る por られる (食べる→食べられる). Irregulares: する→できる, 来る→こられる. O resultado se conjuga como verbo do grupo 2 (書けます, 書けない). O objeto normalmente passa de を para が: 漢字が書けます. Erro típico: usar を com できる (✗ 日本語をできます) ou dizer 分かれる — 分かる já indica capacidade.",
          examples: [
            { s: "私は漢字が少し読めます。", r: "Watashi wa kanji ga sukoshi yomemasu.", t: "Eu consigo ler um pouco de kanji." },
            { s: "辛い物が食べられません。", r: "Karai mono ga taberaremasen.", t: "Não consigo comer coisas apimentadas." },
            { s: "明日、八時に来られますか。", r: "Ashita, hachiji ni koraremasu ka.", t: "Você consegue vir amanhã às oito?" },
            { s: "田中さんは車の運転ができます。", r: "Tanaka-san wa kuruma no unten ga dekimasu.", t: "O Sr. Tanaka sabe dirigir." }
          ]
        },
        { title: "〜たい (querer) e 〜たほうがいい (conselho)",
          explain: "Para dizer o que você quer fazer, tire o ます e acrescente たい: 行きます→行きたい. O resultado se conjuga como adjetivo い (行きたくない, 行きたかった). たい só se usa para o próprio desejo ou em perguntas; para terceiros usa-se 〜たがっている ou 〜たいと言っている. Para aconselhar, use forma た + ほうがいいです ('é melhor fazer') e forma ない + ほうがいいです ('é melhor não fazer'). Erro típico: usar forma de dicionário no conselho afirmativo (✗ 行くほうがいい para um conselho específico).",
          examples: [
            { s: "冷たい水が飲みたいです。", r: "Tsumetai mizu ga nomitai desu.", t: "Quero beber água gelada." },
            { s: "今日はどこにも行きたくないです。", r: "Kyō wa doko ni mo ikitakunai desu.", t: "Hoje não quero ir a lugar nenhum." },
            { s: "早く病院へ行ったほうがいいですよ。", r: "Hayaku byōin e itta hō ga ii desu yo.", t: "É melhor você ir logo ao hospital." },
            { s: "今日はお風呂に入らないほうがいいです。", r: "Kyō wa o-furo ni hairanai hō ga ii desu.", t: "Hoje é melhor não tomar banho de banheira." }
          ]
        }
      ],
      phrases: [
        { s: "どうしましたか。", r: "Dō shimashita ka.", t: "O que houve? / O que você está sentindo?" },
        { s: "お大事に。", r: "O-daiji ni.", t: "Melhoras." },
        { s: "気分が悪いです。", r: "Kibun ga warui desu.", t: "Estou me sentindo mal." },
        { s: "のどが痛いです。", r: "Nodo ga itai desu.", t: "Estou com dor de garganta." },
        { s: "ゆっくり休んでください。", r: "Yukkuri yasunde kudasai.", t: "Descanse bem." },
        { s: "薬のアレルギーがあります。", r: "Kusuri no arerugī ga arimasu.", t: "Tenho alergia a remédios." }
      ],
      quiz: [
        { q: "Qual é a forma potencial de 「読む」?", options: ["読まれる", "読める", "読みえる", "読むられる"], a: 1, why: "Grupo 1: む → め + る = 読める." },
        { q: "Qual é a forma potencial de 「する」?", options: ["しられる", "すれる", "される", "できる"], a: 3, why: "する é irregular: できる." },
        { q: "Complete: 私は日本語___話せます。", options: ["が", "に", "で", "へ"], a: 0, why: "Com a forma potencial, o objeto geralmente é marcado por が." },
        { q: "Complete: 熱があるなら、病院へ___ほうがいいです。", options: ["行って", "行き", "行った", "行きたい"], a: 2, why: "Conselho afirmativo: forma た + ほうがいい." },
        { q: "Como se diz 'não quero comer'?", options: ["食べたいないです", "食べたくないです", "食べないたいです", "食べたいじゃないです"], a: 1, why: "たい se conjuga como adjetivo い: たくない." },
        { q: "O que significa 「風邪をひく」?", options: ["ter febre", "tomar remédio", "ir ao médico", "pegar um resfriado"], a: 3, why: "風邪をひく = pegar resfriado/gripe." }
      ]
    },
    {
      id: "ja-a2-6",
      title: "Presentes, favores e condições",
      desc: "Dar e receber com あげる・くれる・もらう e expressar condições com と e たら.",
      vocab: [
        { w: "あげる", k: "あげる", r: "ageru", t: "dar (para outra pessoa)", ex: "母の日に花をあげました。", exr: "Haha no hi ni hana o agemashita.", ext: "Dei flores no Dia das Mães." },
        { w: "くれる", k: "くれる", r: "kureru", t: "dar (para mim)", ex: "友達がチョコレートをくれました。", exr: "Tomodachi ga chokorēto o kuremashita.", ext: "Um amigo me deu chocolate." },
        { w: "もらう", k: "もらう", r: "morau", t: "receber, ganhar", ex: "父に時計をもらいました。", exr: "Chichi ni tokei o moraimashita.", ext: "Ganhei um relógio do meu pai." },
        { w: "プレゼント", k: "プレゼント", r: "purezento", t: "presente", ex: "これは妹へのプレゼントです。", exr: "Kore wa imōto e no purezento desu.", ext: "Este é um presente para minha irmã mais nova." },
        { w: "誕生日", k: "たんじょうび", r: "tanjōbi", t: "aniversário", ex: "誕生日おめでとうございます。", exr: "Tanjōbi omedetō gozaimasu.", ext: "Feliz aniversário." },
        { w: "送る", k: "おくる", r: "okuru", t: "enviar", ex: "国の家族に写真を送りました。", exr: "Kuni no kazoku ni shashin o okurimashita.", ext: "Enviei fotos para minha família no meu país." },
        { w: "届く", k: "とどく", r: "todoku", t: "chegar (encomenda, mensagem)", ex: "昨日、注文した本が届きました。", exr: "Kinō, chūmon shita hon ga todokimashita.", ext: "Ontem chegou o livro que encomendei." },
        { w: "教える", k: "おしえる", r: "oshieru", t: "ensinar; informar", ex: "田中さんが漢字を教えてくれました。", exr: "Tanaka-san ga kanji o oshiete kuremashita.", ext: "O Sr. Tanaka me ensinou kanji." },
        { w: "招待", k: "しょうたい", r: "shōtai", t: "convite", ex: "友達をパーティーに招待しました。", exr: "Tomodachi o pātī ni shōtai shimashita.", ext: "Convidei amigos para a festa." },
        { w: "お礼", k: "おれい", r: "orei", t: "agradecimento", ex: "手伝ってもらったので、お礼を言いました。", exr: "Tetsudatte moratta node, orei o iimashita.", ext: "Como me ajudaram, agradeci." },
        { w: "手紙", k: "てがみ", r: "tegami", t: "carta", ex: "祖母から手紙が来ました。", exr: "Sobo kara tegami ga kimashita.", ext: "Chegou uma carta da minha avó." },
        { w: "喜ぶ", k: "よろこぶ", r: "yorokobu", t: "ficar contente", ex: "花をあげたら、母はとても喜びました。", exr: "Hana o agetara, haha wa totemo yorokobimashita.", ext: "Quando dei flores, minha mãe ficou muito contente." },
        { w: "押す", k: "おす", r: "osu", t: "apertar, empurrar", ex: "このボタンを押すと、ドアが開きます。", exr: "Kono botan o osu to, doa ga akimasu.", ext: "Apertando este botão, a porta abre." },
        { w: "曲がる", k: "まがる", r: "magaru", t: "virar, dobrar", ex: "次の角を右に曲がると、銀行があります。", exr: "Tsugi no kado o migi ni magaru to, ginkō ga arimasu.", ext: "Virando à direita na próxima esquina, há um banco." }
      ],
      grammar: [
        { title: "あげる, くれる e もらう (e 〜てあげる/〜てくれる/〜てもらう)",
          explain: "O japonês tem três verbos para 'dar/receber', conforme a direção. あげる: eu (ou alguém) dou para outra pessoa. くれる: alguém dá para mim ou para o meu grupo — o sujeito é quem dá. もらう: recebo de alguém — quem dá é marcado com に ou から. Com a forma て, os mesmos verbos indicam favores: 教えてくれる (fazer o favor de me ensinar), 教えてもらう (receber o favor). Erro típico de brasileiros: usar あげる quando o receptor sou eu (✗ 友達が私にあげました); o certo é くれました.",
          examples: [
            { s: "私は友達に本をあげました。", r: "Watashi wa tomodachi ni hon o agemashita.", t: "Dei um livro a um amigo." },
            { s: "兄が自転車をくれました。", r: "Ani ga jitensha o kuremashita.", t: "Meu irmão mais velho me deu uma bicicleta." },
            { s: "先生にペンをもらいました。", r: "Sensei ni pen o moraimashita.", t: "Ganhei uma caneta do professor." },
            { s: "友達に駅まで送ってもらいました。", r: "Tomodachi ni eki made okutte moraimashita.", t: "Um amigo me levou até a estação." }
          ]
        },
        { title: "Condicionais 〜と e 〜たら",
          explain: "Forma de dicionário + と indica consequência natural ou automática: 'sempre que A, acontece B' — usado para máquinas, caminhos e fatos. Depois de と não se pode ter pedido, vontade ou convite. Forma た + ら é o condicional mais versátil: significa 'se' ou 'quando/depois que', e aceita pedidos e intenções na segunda parte. Negativo: 〜なかったら. Com adjetivos: 安かったら, 暇だったら. Erro típico: ✗ 駅に着くと、電話してください; com pedido use 着いたら.",
          examples: [
            { s: "春になると、桜が咲きます。", r: "Haru ni naru to, sakura ga sakimasu.", t: "Quando chega a primavera, as cerejeiras florescem." },
            { s: "雨が降ったら、行きません。", r: "Ame ga futtara, ikimasen.", t: "Se chover, não vou." },
            { s: "安かったら、買います。", r: "Yasukattara, kaimasu.", t: "Se for barato, eu compro." },
            { s: "家に帰ったら、すぐ寝ます。", r: "Ie ni kaettara, sugu nemasu.", t: "Quando chegar em casa, vou dormir logo." }
          ]
        }
      ],
      phrases: [
        { s: "つまらないものですが、どうぞ。", r: "Tsumaranai mono desu ga, dōzo.", t: "É uma lembrancinha simples, mas aceite, por favor." },
        { s: "手伝ってくれてありがとう。", r: "Tetsudatte kurete arigatō.", t: "Obrigado por me ajudar." },
        { s: "駅に着いたら、電話してください。", r: "Eki ni tsuitara, denwa shite kudasai.", t: "Quando chegar à estação, me ligue." },
        { s: "まっすぐ行くと、左にあります。", r: "Massugu iku to, hidari ni arimasu.", t: "Indo reto, fica à esquerda." },
        { s: "時間があったら、遊びに来てください。", r: "Jikan ga attara, asobi ni kite kudasai.", t: "Se tiver tempo, venha me visitar." },
        { s: "ご結婚おめでとうございます。", r: "Go-kekkon omedetō gozaimasu.", t: "Parabéns pelo casamento." }
      ],
      quiz: [
        { q: "Complete: 友達が私にプレゼントを___。", options: ["あげました", "もらいました", "くれました", "やりました"], a: 2, why: "Quando alguém dá para mim, usa-se くれる." },
        { q: "Complete: 私は先生___本をもらいました。", options: ["に", "を", "が", "で"], a: 0, why: "Com もらう, quem dá é marcado por に (ou から)." },
        { q: "Complete: このボタンを押す___、水が出ます。", options: ["たら", "と", "ので", "が"], a: 1, why: "Forma de dicionário + と: resultado automático." },
        { q: "Qual frase está correta?", options: ["駅に着くと、電話してください。", "駅に着いたと、電話してください。", "駅に着くたら、電話してください。", "駅に着いたら、電話してください。"], a: 3, why: "Com pedido na segunda parte usa-se 〜たら (forma た + ら)." },
        { q: "O que significa 「田中さんが教えてくれました」?", options: ["Eu ensinei ao Sr. Tanaka.", "O Sr. Tanaka (me fez o favor de) me ensinar.", "O Sr. Tanaka quer aprender.", "Eu pedi para ensinar o Sr. Tanaka."], a: 1, why: "〜てくれる = alguém faz um favor para mim." },
        { q: "Qual é a forma 〜たら de 「安い」?", options: ["安いたら", "安くたら", "安かったら", "安だったら"], a: 2, why: "Adjetivo い: passado かった + ら." }
      ]
    }
  ]
};
