window.COURSE_DATA = window.COURSE_DATA || {};
window.COURSE_DATA.ja = window.COURSE_DATA.ja || {};
window.COURSE_DATA.ja.A1 = {
  title: "Iniciante (JLPT N5)",
  goal: "Ao terminar, você consegue se apresentar, falar da família e da rotina, dizer horas e preços, descrever coisas e fazer pedidos simples em japonês educado.",
  units: [
    {
      id: "ja-a1-1",
      title: "Saudações e apresentações",
      desc: "Cumprimentar, dizer nome, país e profissão com a estrutura A は B です.",
      vocab: [
        { w: "私", k: "わたし", r: "watashi", t: "eu", ex: "私はマリアです。", exr: "Watashi wa Maria desu.", ext: "Eu sou a Maria." },
        { w: "名前", k: "なまえ", r: "namae", t: "nome", ex: "お名前は何ですか。", exr: "O-namae wa nan desu ka.", ext: "Qual é o seu nome?" },
        { w: "先生", k: "せんせい", r: "sensei", t: "professor(a)", ex: "田中さんは先生です。", exr: "Tanaka-san wa sensei desu.", ext: "O Sr. Tanaka é professor." },
        { w: "学生", k: "がくせい", r: "gakusei", t: "estudante", ex: "山田さんは学生ですか。", exr: "Yamada-san wa gakusei desu ka.", ext: "A Sra. Yamada é estudante?" },
        { w: "日本", k: "にほん", r: "Nihon", t: "Japão", ex: "ここは日本です。", exr: "Koko wa Nihon desu.", ext: "Aqui é o Japão." },
        { w: "ブラジル", k: "ブラジル", r: "Burajiru", t: "Brasil", ex: "私はブラジルから来ました。", exr: "Watashi wa Burajiru kara kimashita.", ext: "Eu vim do Brasil." },
        { w: "人", k: "ひと", r: "hito", t: "pessoa", ex: "あの人は田中さんです。", exr: "Ano hito wa Tanaka-san desu.", ext: "Aquela pessoa é o Sr. Tanaka." },
        { w: "友達", k: "ともだち", r: "tomodachi", t: "amigo(a)", ex: "パウロさんは私の友達です。", exr: "Pauro-san wa watashi no tomodachi desu.", ext: "O Paulo é meu amigo." },
        { w: "会社員", k: "かいしゃいん", r: "kaishain", t: "funcionário de empresa", ex: "私は会社員です。", exr: "Watashi wa kaishain desu.", ext: "Eu sou funcionário de empresa." },
        { w: "国", k: "くに", r: "kuni", t: "país", ex: "お国はどちらですか。", exr: "O-kuni wa dochira desu ka.", ext: "De que país você é?" },
        { w: "大学", k: "だいがく", r: "daigaku", t: "universidade", ex: "山田さんは大学の先生です。", exr: "Yamada-san wa daigaku no sensei desu.", ext: "A Sra. Yamada é professora universitária." },
        { w: "日本語", k: "にほんご", r: "nihongo", t: "língua japonesa", ex: "これは日本語の本です。", exr: "Kore wa nihongo no hon desu.", ext: "Este é um livro de japonês." },
        { w: "英語", k: "えいご", r: "eigo", t: "língua inglesa", ex: "スミスさんは英語の先生です。", exr: "Sumisu-san wa eigo no sensei desu.", ext: "O Sr. Smith é professor de inglês." },
        { w: "仕事", k: "しごと", r: "shigoto", t: "trabalho, profissão", ex: "お仕事は何ですか。", exr: "O-shigoto wa nan desu ka.", ext: "Qual é a sua profissão?" }
      ],
      grammar: [
        { title: "A は B です (afirmação, negação e pergunta)",
          explain: "は (lido 'wa' quando é partícula) marca o tópico da frase e です equivale a 'é/sou/são' em estilo educado. Para negar, troque です por ではありません (ou じゃありません, mais coloquial). Para perguntar, basta acrescentar か no final, sem mudar a ordem das palavras. O japonês não tem artigo, gênero nem plural obrigatório, e o sujeito costuma ser omitido quando é óbvio. Erro típico de brasileiros: repetir 私は em toda frase e usar さん com o próprio nome — さん só se usa para os outros.",
          examples: [
            { s: "私は学生です。", r: "Watashi wa gakusei desu.", t: "Eu sou estudante." },
            { s: "田中さんは先生ではありません。", r: "Tanaka-san wa sensei dewa arimasen.", t: "O Sr. Tanaka não é professor." },
            { s: "マリアさんはブラジル人ですか。", r: "Maria-san wa Burajiru-jin desu ka.", t: "A Maria é brasileira?" },
            { s: "はい、そうです。", r: "Hai, sō desu.", t: "Sim, é isso." }
          ]
        },
        { title: "Partículas の (posse) e も (também)",
          explain: "の liga dois substantivos: o primeiro qualifica ou possui o segundo, na ordem inversa do português (私の名前 = 'meu nome', literalmente 'eu-de nome'). Também indica origem ou tipo: 日本語の先生 = professor de japonês. も substitui は e significa 'também'. Erro típico: dizer 私はも — は e も não aparecem juntos; use apenas 私も.",
          examples: [
            { s: "これは私の本です。", r: "Kore wa watashi no hon desu.", t: "Este é o meu livro." },
            { s: "山田さんは日本語の先生です。", r: "Yamada-san wa nihongo no sensei desu.", t: "A Sra. Yamada é professora de japonês." },
            { s: "私も学生です。", r: "Watashi mo gakusei desu.", t: "Eu também sou estudante." },
            { s: "パウロさんもブラジル人です。", r: "Pauro-san mo Burajiru-jin desu.", t: "O Paulo também é brasileiro." }
          ]
        }
      ],
      phrases: [
        { s: "はじめまして。", r: "Hajimemashite.", t: "Muito prazer. (ao conhecer alguém)" },
        { s: "よろしくおねがいします。", r: "Yoroshiku onegai shimasu.", t: "Conto com você. / Prazer em conhecê-lo." },
        { s: "おはようございます。", r: "Ohayō gozaimasu.", t: "Bom dia." },
        { s: "こんにちは。", r: "Konnichiwa.", t: "Olá. / Boa tarde." },
        { s: "ありがとうございます。", r: "Arigatō gozaimasu.", t: "Muito obrigado(a)." },
        { s: "すみません。", r: "Sumimasen.", t: "Com licença. / Desculpe." }
      ],
      quiz: [
        { q: "Complete: 私___学生です。", options: ["を", "は", "に", "で"], a: 1, why: "は marca o tópico da frase." },
        { q: "Como se nega 'です' de forma educada?", options: ["ではありません", "でした", "ですか", "でしょう"], a: 0, why: "ではありません é a forma negativa educada de です." },
        { q: "Complete: これは私___本です。", options: ["は", "も", "の", "か"], a: 2, why: "の indica posse: 'meu livro'." },
        { q: "O que significa 「会社員」?", options: ["estudante", "professor", "amigo", "funcionário de empresa"], a: 3, why: "会社 (empresa) + 員 (membro) = funcionário de empresa." },
        { q: "Complete: マリアさんはブラジル人です。パウロさん___ブラジル人です。", options: ["も", "の", "を", "か"], a: 0, why: "も significa 'também' e substitui は." },
        { q: "Qual é a leitura de 「先生」?", options: ["がくせい", "せんせ", "せんせい", "さんせい"], a: 2, why: "先生 lê-se せんせい (sensei)." }
      ]
    },
    {
      id: "ja-a1-2",
      title: "Números, horas e dias",
      desc: "Contar, dizer as horas, os dias da semana e perguntar preços.",
      vocab: [
        { w: "一つ", k: "ひとつ", r: "hitotsu", t: "um (objeto)", ex: "りんごを一つください。", exr: "Ringo o hitotsu kudasai.", ext: "Uma maçã, por favor." },
        { w: "時間", k: "じかん", r: "jikan", t: "tempo, hora", ex: "今日は時間がありません。", exr: "Kyō wa jikan ga arimasen.", ext: "Hoje não tenho tempo." },
        { w: "今", k: "いま", r: "ima", t: "agora", ex: "今、何時ですか。", exr: "Ima, nanji desu ka.", ext: "Que horas são agora?" },
        { w: "今日", k: "きょう", r: "kyō", t: "hoje", ex: "今日は火曜日です。", exr: "Kyō wa kayōbi desu.", ext: "Hoje é terça-feira." },
        { w: "明日", k: "あした", r: "ashita", t: "amanhã", ex: "明日は休みです。", exr: "Ashita wa yasumi desu.", ext: "Amanhã é folga." },
        { w: "昨日", k: "きのう", r: "kinō", t: "ontem", ex: "昨日は日曜日でした。", exr: "Kinō wa nichiyōbi deshita.", ext: "Ontem foi domingo." },
        { w: "午前", k: "ごぜん", r: "gozen", t: "de manhã (a.m.)", ex: "午前九時に会社へ行きます。", exr: "Gozen kuji ni kaisha e ikimasu.", ext: "Vou para a empresa às nove da manhã." },
        { w: "午後", k: "ごご", r: "gogo", t: "à tarde (p.m.)", ex: "テストは午後三時からです。", exr: "Tesuto wa gogo sanji kara desu.", ext: "A prova é a partir das três da tarde." },
        { w: "月曜日", k: "げつようび", r: "getsuyōbi", t: "segunda-feira", ex: "月曜日に学校へ行きます。", exr: "Getsuyōbi ni gakkō e ikimasu.", ext: "Vou à escola na segunda-feira." },
        { w: "毎日", k: "まいにち", r: "mainichi", t: "todos os dias", ex: "毎日、日本語をべんきょうします。", exr: "Mainichi, nihongo o benkyō shimasu.", ext: "Estudo japonês todos os dias." },
        { w: "円", k: "えん", r: "en", t: "iene", ex: "これは五百円です。", exr: "Kore wa gohyaku-en desu.", ext: "Isto custa quinhentos ienes." },
        { w: "何", k: "なに", r: "nani / nan", t: "o quê", ex: "これは何ですか。", exr: "Kore wa nan desu ka.", ext: "O que é isto?" },
        { w: "半", k: "はん", r: "han", t: "meia (hora), metade", ex: "今、七時半です。", exr: "Ima, shichiji han desu.", ext: "Agora são sete e meia." },
        { w: "週末", k: "しゅうまつ", r: "shūmatsu", t: "fim de semana", ex: "週末は何をしますか。", exr: "Shūmatsu wa nani o shimasu ka.", ext: "O que você faz no fim de semana?" }
      ],
      grammar: [
        { title: "Horas com に e intervalo com から〜まで",
          explain: "As horas são número + 時 (ji) e os minutos número + 分 (fun/pun). Atenção às leituras irregulares: 4時 = yoji, 7時 = shichiji, 9時 = kuji. A partícula に marca o momento exato em que algo acontece (七時に = às sete) e também vai com dias da semana. から significa 'a partir de' e まで 'até'. Erro típico: usar に com 今日, 明日, 毎日 — essas palavras de tempo relativo não levam partícula.",
          examples: [
            { s: "七時におきます。", r: "Shichiji ni okimasu.", t: "Acordo às sete." },
            { s: "学校は九時から三時までです。", r: "Gakkō wa kuji kara sanji made desu.", t: "A escola é das nove às três." },
            { s: "土曜日に友だちに会います。", r: "Doyōbi ni tomodachi ni aimasu.", t: "No sábado encontro um amigo." },
            { s: "明日、東京へ行きます。", r: "Ashita, Tōkyō e ikimasu.", t: "Amanhã vou a Tóquio." }
          ]
        },
        { title: "Contadores: 〜つ, 〜人, 〜まい, 〜本",
          explain: "Em japonês não se conta só com o número: acrescenta-se um contador conforme o tipo de coisa. 〜つ é o contador geral (ひとつ, ふたつ, みっつ... até とお); 〜人 conta pessoas (ひとり e ふたり são irregulares, depois さんにん, よにん); 〜まい conta coisas planas como papel e camisetas; 〜本 conta coisas compridas como canetas e garrafas (いっぽん, にほん, さんぼん). O contador vem depois da partícula: りんごを二つ買います. Erro típico: dizer 二りんご, colando o número direto no substantivo.",
          examples: [
            { s: "コーヒーを二つください。", r: "Kōhī o futatsu kudasai.", t: "Dois cafés, por favor." },
            { s: "学生が三人います。", r: "Gakusei ga sannin imasu.", t: "Há três estudantes." },
            { s: "きってを五まい買いました。", r: "Kitte o gomai kaimashita.", t: "Comprei cinco selos." },
            { s: "ペンを一本ください。", r: "Pen o ippon kudasai.", t: "Uma caneta, por favor." }
          ]
        }
      ],
      phrases: [
        { s: "いくらですか。", r: "Ikura desu ka.", t: "Quanto custa?" },
        { s: "これをください。", r: "Kore o kudasai.", t: "Quero este, por favor." },
        { s: "今日は何曜日ですか。", r: "Kyō wa nan'yōbi desu ka.", t: "Que dia da semana é hoje?" },
        { s: "たんじょうびはいつですか。", r: "Tanjōbi wa itsu desu ka.", t: "Quando é o seu aniversário?" },
        { s: "もういちどおねがいします。", r: "Mō ichido onegai shimasu.", t: "Mais uma vez, por favor." },
        { s: "何時から何時までですか。", r: "Nanji kara nanji made desu ka.", t: "É de que horas até que horas?" }
      ],
      quiz: [
        { q: "Como se lê 「四時」 (quatro horas)?", options: ["よんじ", "しじ", "よじ", "よっじ"], a: 2, why: "4時 tem leitura irregular: よじ (yoji)." },
        { q: "Complete: 七時___おきます。", options: ["に", "を", "は", "の"], a: 0, why: "に marca o horário exato da ação." },
        { q: "Complete: 会社は九時___五時までです。", options: ["まで", "に", "へ", "から"], a: 3, why: "から = 'a partir de'; から〜まで = 'de... até'." },
        { q: "Como se diz 'duas pessoas'?", options: ["ににん", "ふたり", "ふたつ", "にほん"], a: 1, why: "ふたり é a forma irregular para duas pessoas." },
        { q: "O que significa 「昨日」?", options: ["ontem", "hoje", "amanhã", "todos os dias"], a: 0, why: "昨日 (きのう) = ontem." },
        { q: "Qual frase está correta?", options: ["明日に行きます。", "二りんごをください。", "りんごを二つください。", "七時を行きます。"], a: 2, why: "O contador vem depois de を; 明日 não leva に." }
      ]
    },
    {
      id: "ja-a1-3",
      title: "Família e pessoas",
      desc: "Falar da família, apontar coisas e pessoas com これ・それ・あれ.",
      vocab: [
        { w: "家族", k: "かぞく", r: "kazoku", t: "família", ex: "私の家族は四人です。", exr: "Watashi no kazoku wa yonin desu.", ext: "Minha família tem quatro pessoas." },
        { w: "父", k: "ちち", r: "chichi", t: "pai (o meu)", ex: "父は六十さいです。", exr: "Chichi wa rokujussai desu.", ext: "Meu pai tem sessenta anos." },
        { w: "母", k: "はは", r: "haha", t: "mãe (a minha)", ex: "母はりょうりがじょうずです。", exr: "Haha wa ryōri ga jōzu desu.", ext: "Minha mãe cozinha bem." },
        { w: "兄", k: "あに", r: "ani", t: "irmão mais velho (o meu)", ex: "兄は東京にいます。", exr: "Ani wa Tōkyō ni imasu.", ext: "Meu irmão mais velho está em Tóquio." },
        { w: "姉", k: "あね", r: "ane", t: "irmã mais velha (a minha)", ex: "姉は大学生です。", exr: "Ane wa daigakusei desu.", ext: "Minha irmã mais velha é universitária." },
        { w: "弟", k: "おとうと", r: "otōto", t: "irmão mais novo", ex: "弟は高校生です。", exr: "Otōto wa kōkōsei desu.", ext: "Meu irmão mais novo é aluno do ensino médio." },
        { w: "妹", k: "いもうと", r: "imōto", t: "irmã mais nova", ex: "妹は十さいです。", exr: "Imōto wa jussai desu.", ext: "Minha irmã mais nova tem dez anos." },
        { w: "子供", k: "こども", r: "kodomo", t: "criança, filho(a)", ex: "子供が二人います。", exr: "Kodomo ga futari imasu.", ext: "Tenho dois filhos." },
        { w: "男", k: "おとこ", r: "otoko", t: "homem", ex: "あの男の人は私の先生です。", exr: "Ano otoko no hito wa watashi no sensei desu.", ext: "Aquele homem é meu professor." },
        { w: "女", k: "おんな", r: "onna", t: "mulher", ex: "あの女の人はだれですか。", exr: "Ano onna no hito wa dare desu ka.", ext: "Quem é aquela mulher?" },
        { w: "犬", k: "いぬ", r: "inu", t: "cachorro", ex: "うちに犬がいます。", exr: "Uchi ni inu ga imasu.", ext: "Tenho um cachorro em casa." },
        { w: "猫", k: "ねこ", r: "neko", t: "gato", ex: "猫が一ぴきいます。", exr: "Neko ga ippiki imasu.", ext: "Há um gato." },
        { w: "家", k: "いえ", r: "ie", t: "casa", ex: "私の家は学校のちかくです。", exr: "Watashi no ie wa gakkō no chikaku desu.", ext: "Minha casa fica perto da escola." },
        { w: "部屋", k: "へや", r: "heya", t: "quarto, cômodo", ex: "この部屋は私のです。", exr: "Kono heya wa watashi no desu.", ext: "Este quarto é meu." }
      ],
      grammar: [
        { title: "こ・そ・あ・ど: これ, この, ここ",
          explain: "Os demonstrativos seguem quatro séries: こ (perto de quem fala), そ (perto de quem ouve), あ (longe dos dois) e ど (pergunta). これ/それ/あれ/どれ são pronomes e ficam sozinhos; この/その/あの/どの sempre vêm antes de um substantivo; ここ/そこ/あそこ/どこ indicam lugar. Erro típico de brasileiros: dizer これ本 em vez de この本, ou usar それ para algo longe dos dois (o certo é あれ).",
          examples: [
            { s: "これは私のかばんです。", r: "Kore wa watashi no kaban desu.", t: "Esta é a minha bolsa." },
            { s: "その本は先生のです。", r: "Sono hon wa sensei no desu.", t: "Esse livro é do professor." },
            { s: "あの人はだれですか。", r: "Ano hito wa dare desu ka.", t: "Quem é aquela pessoa?" },
            { s: "トイレはあそこです。", r: "Toire wa asoko desu.", t: "O banheiro é ali." }
          ]
        },
        { title: "Família: a minha (父・母) e a dos outros (お父さん・お母さん)",
          explain: "O japonês usa palavras diferentes para falar da própria família e da família de outra pessoa. Para a sua, use formas humildes: 父, 母, 兄, 姉, 弟, 妹. Para a família dos outros (e para chamar os seus próprios parentes), use as formas respeitosas: お父さん, お母さん, お兄さん, お姉さん, 弟さん, 妹さん. Erro típico: dizer 私のお母さんは... para um desconhecido; em contexto educado o natural é 母は....",
          examples: [
            { s: "父は会社員です。", r: "Chichi wa kaishain desu.", t: "Meu pai é funcionário de empresa." },
            { s: "お父さんはお元気ですか。", r: "Otōsan wa o-genki desu ka.", t: "Seu pai está bem?" },
            { s: "田中さんのお姉さんは先生です。", r: "Tanaka-san no onēsan wa sensei desu.", t: "A irmã mais velha do Sr. Tanaka é professora." },
            { s: "姉は二十五さいです。", r: "Ane wa nijūgosai desu.", t: "Minha irmã mais velha tem vinte e cinco anos." }
          ]
        }
      ],
      phrases: [
        { s: "ごかぞくは何人ですか。", r: "Go-kazoku wa nannin desu ka.", t: "Quantas pessoas há na sua família?" },
        { s: "きょうだいがいますか。", r: "Kyōdai ga imasu ka.", t: "Você tem irmãos?" },
        { s: "こちらは母です。", r: "Kochira wa haha desu.", t: "Esta é a minha mãe." },
        { s: "おいくつですか。", r: "O-ikutsu desu ka.", t: "Quantos anos você tem? (educado)" },
        { s: "どこにすんでいますか。", r: "Doko ni sunde imasu ka.", t: "Onde você mora?" },
        { s: "サンパウロにすんでいます。", r: "Sanpauro ni sunde imasu.", t: "Moro em São Paulo." }
      ],
      quiz: [
        { q: "Complete: ___本は私のです。", options: ["これ", "ここ", "この", "どれ"], a: 2, why: "Antes de substantivo usa-se この, não これ." },
        { q: "Como você se refere à SUA mãe ao falar com um desconhecido?", options: ["お母さん", "母", "お母さま", "母さん"], a: 1, why: "Para a própria família usa-se a forma humilde 母 (はは)." },
        { q: "O que significa 「弟」?", options: ["irmã mais nova", "irmão mais velho", "irmã mais velha", "irmão mais novo"], a: 3, why: "弟 (おとうと) = irmão mais novo." },
        { q: "Para algo longe de quem fala e de quem ouve, usa-se:", options: ["あれ", "これ", "それ", "どれ"], a: 0, why: "A série あ indica algo distante dos dois." },
        { q: "Qual é a leitura de 「姉」?", options: ["あに", "いもうと", "あね", "はは"], a: 2, why: "姉 lê-se あね (ane), irmã mais velha." },
        { q: "Complete: トイレは___ですか。", options: ["だれ", "どこ", "なに", "いつ"], a: 1, why: "どこ pergunta o lugar: 'onde'." }
      ]
    },
    {
      id: "ja-a1-4",
      title: "Rotina e verbos na forma ます",
      desc: "Descrever o dia a dia com verbos educados e as partículas を, に, へ e で.",
      vocab: [
        { w: "行く", k: "いく", r: "iku", t: "ir", ex: "明日、東京へ行きます。", exr: "Ashita, Tōkyō e ikimasu.", ext: "Amanhã vou a Tóquio." },
        { w: "来る", k: "くる", r: "kuru", t: "vir", ex: "友だちがうちに来ます。", exr: "Tomodachi ga uchi ni kimasu.", ext: "Um amigo vem à minha casa." },
        { w: "食べる", k: "たべる", r: "taberu", t: "comer", ex: "あさごはんを食べます。", exr: "Asagohan o tabemasu.", ext: "Tomo café da manhã." },
        { w: "飲む", k: "のむ", r: "nomu", t: "beber", ex: "毎あさコーヒーを飲みます。", exr: "Maiasa kōhī o nomimasu.", ext: "Bebo café toda manhã." },
        { w: "見る", k: "みる", r: "miru", t: "ver, assistir", ex: "よるテレビを見ます。", exr: "Yoru terebi o mimasu.", ext: "À noite assisto televisão." },
        { w: "聞く", k: "きく", r: "kiku", t: "ouvir; perguntar", ex: "おんがくを聞きます。", exr: "Ongaku o kikimasu.", ext: "Ouço música." },
        { w: "読む", k: "よむ", r: "yomu", t: "ler", ex: "しんぶんを読みます。", exr: "Shinbun o yomimasu.", ext: "Leio o jornal." },
        { w: "書く", k: "かく", r: "kaku", t: "escrever", ex: "友だちにメールを書きます。", exr: "Tomodachi ni mēru o kakimasu.", ext: "Escrevo um e-mail para um amigo." },
        { w: "買う", k: "かう", r: "kau", t: "comprar", ex: "スーパーでパンを買います。", exr: "Sūpā de pan o kaimasu.", ext: "Compro pão no supermercado." },
        { w: "起きる", k: "おきる", r: "okiru", t: "acordar, levantar-se", ex: "毎あさ六時に起きます。", exr: "Maiasa rokuji ni okimasu.", ext: "Acordo às seis toda manhã." },
        { w: "寝る", k: "ねる", r: "neru", t: "dormir, deitar-se", ex: "十一時に寝ます。", exr: "Jūichiji ni nemasu.", ext: "Vou dormir às onze." },
        { w: "勉強する", k: "べんきょうする", r: "benkyō suru", t: "estudar", ex: "としょかんで勉強します。", exr: "Toshokan de benkyō shimasu.", ext: "Estudo na biblioteca." },
        { w: "学校", k: "がっこう", r: "gakkō", t: "escola", ex: "学校は八時からです。", exr: "Gakkō wa hachiji kara desu.", ext: "A escola começa às oito." },
        { w: "電車", k: "でんしゃ", r: "densha", t: "trem", ex: "電車で会社へ行きます。", exr: "Densha de kaisha e ikimasu.", ext: "Vou de trem para a empresa." }
      ],
      grammar: [
        { title: "Forma ます: presente/futuro, negativo e passado",
          explain: "A forma ます é o estilo educado dos verbos e serve tanto para o presente habitual quanto para o futuro. São quatro terminações: 〜ます (afirmativo), 〜ません (negativo), 〜ました (passado) e 〜ませんでした (passado negativo). O verbo não muda conforme a pessoa: 食べます vale para eu, você, ele, nós. O verbo vai sempre no fim da frase. Erro típico de brasileiros: colocar o verbo no meio, como em português (私は食べますパン).",
          examples: [
            { s: "毎日、日本語をべんきょうします。", r: "Mainichi, nihongo o benkyō shimasu.", t: "Estudo japonês todos os dias." },
            { s: "私はおさけを飲みません。", r: "Watashi wa o-sake o nomimasen.", t: "Eu não bebo álcool." },
            { s: "昨日、えいがを見ました。", r: "Kinō, eiga o mimashita.", t: "Ontem vi um filme." },
            { s: "けさは何も食べませんでした。", r: "Kesa wa nani mo tabemasen deshita.", t: "Hoje de manhã não comi nada." }
          ]
        },
        { title: "Partículas を, に/へ e で",
          explain: "を (lido 'o') marca o objeto direto: o que se come, lê, compra. へ (lido 'e') e に marcam o destino com verbos de movimento como 行きます, 来ます e かえります. で marca o lugar onde a ação acontece e também o meio ou instrumento (電車で = de trem, はしで = com hashi). Erro típico: usar に para o lugar da ação (✗ としょかんに勉強します); com ações o correto é で.",
          examples: [
            { s: "パンを食べます。", r: "Pan o tabemasu.", t: "Como pão." },
            { s: "日曜日にデパートへ行きます。", r: "Nichiyōbi ni depāto e ikimasu.", t: "No domingo vou à loja de departamentos." },
            { s: "うちでえいがを見ます。", r: "Uchi de eiga o mimasu.", t: "Vejo um filme em casa." },
            { s: "バスで学校に行きます。", r: "Basu de gakkō ni ikimasu.", t: "Vou à escola de ônibus." }
          ]
        }
      ],
      phrases: [
        { s: "何を食べますか。", r: "Nani o tabemasu ka.", t: "O que você vai comer?" },
        { s: "どこへ行きますか。", r: "Doko e ikimasu ka.", t: "Aonde você vai?" },
        { s: "いっしょに行きませんか。", r: "Issho ni ikimasen ka.", t: "Não quer ir junto comigo?" },
        { s: "いただきます。", r: "Itadakimasu.", t: "(dito antes de comer) Bom apetite." },
        { s: "ごちそうさまでした。", r: "Gochisōsama deshita.", t: "(dito depois de comer) Obrigado pela refeição." },
        { s: "行ってきます。", r: "Itte kimasu.", t: "Estou saindo. (vou e volto)" }
      ],
      quiz: [
        { q: "Complete: コーヒー___飲みます。", options: ["に", "で", "へ", "を"], a: 3, why: "を marca o objeto direto do verbo." },
        { q: "Qual é o passado de 「食べます」?", options: ["食べません", "食べました", "食べます", "食べましょう"], a: 1, why: "〜ました é a terminação do passado educado." },
        { q: "Complete: としょかん___本を読みます。", options: ["で", "に", "を", "へ"], a: 0, why: "で marca o lugar onde a ação acontece." },
        { q: "Complete: 電車___会社へ行きます。", options: ["を", "に", "で", "の"], a: 2, why: "で indica o meio de transporte." },
        { q: "Como se diz 'não bebi'?", options: ["飲みません", "飲みました", "飲みます", "飲みませんでした"], a: 3, why: "〜ませんでした é o passado negativo." },
        { q: "O que significa 「起きる」?", options: ["dormir", "acordar", "comprar", "escrever"], a: 1, why: "起きる (おきる) = acordar, levantar-se." }
      ]
    },
    {
      id: "ja-a1-5",
      title: "Adjetivos e descrições",
      desc: "Descrever coisas, clima e gostos com adjetivos い e な.",
      vocab: [
        { w: "大きい", k: "おおきい", r: "ōkii", t: "grande", ex: "東京は大きいまちです。", exr: "Tōkyō wa ōkii machi desu.", ext: "Tóquio é uma cidade grande." },
        { w: "小さい", k: "ちいさい", r: "chiisai", t: "pequeno", ex: "この小さいかばんは私のです。", exr: "Kono chiisai kaban wa watashi no desu.", ext: "Esta bolsa pequena é minha." },
        { w: "新しい", k: "あたらしい", r: "atarashii", t: "novo", ex: "新しい車を買いました。", exr: "Atarashii kuruma o kaimashita.", ext: "Comprei um carro novo." },
        { w: "古い", k: "ふるい", r: "furui", t: "velho, antigo", ex: "これは古いおてらです。", exr: "Kore wa furui o-tera desu.", ext: "Este é um templo antigo." },
        { w: "高い", k: "たかい", r: "takai", t: "caro; alto", ex: "このとけいは高いです。", exr: "Kono tokei wa takai desu.", ext: "Este relógio é caro." },
        { w: "安い", k: "やすい", r: "yasui", t: "barato", ex: "このくつは安いです。", exr: "Kono kutsu wa yasui desu.", ext: "Estes sapatos são baratos." },
        { w: "おいしい", k: "おいしい", r: "oishii", t: "gostoso", ex: "このラーメンはおいしいです。", exr: "Kono rāmen wa oishii desu.", ext: "Este lámen é gostoso." },
        { w: "暑い", k: "あつい", r: "atsui", t: "quente (clima)", ex: "今日は暑いですね。", exr: "Kyō wa atsui desu ne.", ext: "Hoje está quente, né?" },
        { w: "寒い", k: "さむい", r: "samui", t: "frio (clima)", ex: "ふゆは寒いです。", exr: "Fuyu wa samui desu.", ext: "O inverno é frio." },
        { w: "静か", k: "しずか", r: "shizuka", t: "silencioso, tranquilo", ex: "ここは静かなこうえんです。", exr: "Koko wa shizuka na kōen desu.", ext: "Este é um parque tranquilo." },
        { w: "きれい", k: "きれい", r: "kirei", t: "bonito; limpo", ex: "この花はきれいです。", exr: "Kono hana wa kirei desu.", ext: "Esta flor é bonita." },
        { w: "好き", k: "すき", r: "suki", t: "gostar (de)", ex: "私はすしが好きです。", exr: "Watashi wa sushi ga suki desu.", ext: "Eu gosto de sushi." },
        { w: "元気", k: "げんき", r: "genki", t: "bem, com saúde, animado", ex: "お元気ですか。", exr: "O-genki desu ka.", ext: "Você está bem?" },
        { w: "天気", k: "てんき", r: "tenki", t: "tempo (clima)", ex: "今日はいい天気です。", exr: "Kyō wa ii tenki desu.", ext: "Hoje o tempo está bom." }
      ],
      grammar: [
        { title: "Adjetivos い: presente, negativo e passado",
          explain: "Os adjetivos い terminam em い e vêm direto antes do substantivo (大きい家). Eles se conjugam sozinhos: para negar, troque い por くない (高くない); para o passado, troque por かった (高かった); passado negativo é くなかった. O です só acrescenta polidez e não muda. O adjetivo いい (bom) é irregular: よくない, よかった. Erro típico: dizer 高いでした ou 高いじゃありません — o tempo e a negação ficam no próprio adjetivo.",
          examples: [
            { s: "このかばんは高くないです。", r: "Kono kaban wa takakunai desu.", t: "Esta bolsa não é cara." },
            { s: "昨日は寒かったです。", r: "Kinō wa samukatta desu.", t: "Ontem estava frio." },
            { s: "えいがはよかったです。", r: "Eiga wa yokatta desu.", t: "O filme foi bom." },
            { s: "新しいパソコンを買います。", r: "Atarashii pasokon o kaimasu.", t: "Vou comprar um computador novo." }
          ]
        },
        { title: "Adjetivos な e 〜が好きです",
          explain: "Os adjetivos な precisam de な antes do substantivo (静かな部屋) e, no fim da frase, funcionam como substantivos: 静かです, 静かではありません, 静かでした. Cuidado: きれい e きらい terminam em い mas são do tipo な. 好き (gostar) e きらい (não gostar) também são adjetivos な, e a coisa de que se gosta é marcada por が, não por を. Erro típico de brasileiros: ✗ すしを好きです; o correto é すしが好きです.",
          examples: [
            { s: "ここは静かなまちです。", r: "Koko wa shizuka na machi desu.", t: "Esta é uma cidade tranquila." },
            { s: "この部屋はきれいではありません。", r: "Kono heya wa kirei dewa arimasen.", t: "Este quarto não está limpo." },
            { s: "私は日本のおんがくが好きです。", r: "Watashi wa Nihon no ongaku ga suki desu.", t: "Eu gosto de música japonesa." },
            { s: "こうえんは静かでした。", r: "Kōen wa shizuka deshita.", t: "O parque estava tranquilo." }
          ]
        }
      ],
      phrases: [
        { s: "いい天気ですね。", r: "Ii tenki desu ne.", t: "Que tempo bom, né?" },
        { s: "とてもおいしいです。", r: "Totemo oishii desu.", t: "Está muito gostoso." },
        { s: "ちょっと高いですね。", r: "Chotto takai desu ne.", t: "Está um pouco caro, né?" },
        { s: "もう少し安いのはありますか。", r: "Mō sukoshi yasui no wa arimasu ka.", t: "Tem um um pouco mais barato?" },
        { s: "日本のたべものが好きです。", r: "Nihon no tabemono ga suki desu.", t: "Gosto de comida japonesa." },
        { s: "日本語はむずかしくないです。", r: "Nihongo wa muzukashikunai desu.", t: "Japonês não é difícil." }
      ],
      quiz: [
        { q: "Qual é o negativo de 「高いです」?", options: ["高いじゃありません", "高くないです", "高いくないです", "高ではありません"], a: 1, why: "Adjetivo い: troca-se い por くない." },
        { q: "Qual é o passado de 「いいです」?", options: ["いかったです", "いいでした", "よいでした", "よかったです"], a: 3, why: "いい é irregular: passado よかった." },
        { q: "Complete: 静か___部屋", options: ["な", "い", "の", "に"], a: 0, why: "Adjetivos な levam な antes do substantivo." },
        { q: "Complete: 私はねこ___好きです。", options: ["を", "に", "が", "で"], a: 2, why: "Com 好き, o objeto do gosto é marcado por が." },
        { q: "Qual destes é um adjetivo な?", options: ["おいしい", "きれい", "新しい", "寒い"], a: 1, why: "きれい termina em い mas é adjetivo な (きれいな花)." },
        { q: "O que significa 「安い」?", options: ["barato", "caro", "novo", "velho"], a: 0, why: "安い (やすい) = barato." }
      ]
    },
    {
      id: "ja-a1-6",
      title: "Lugares, existência e forma て",
      desc: "Dizer onde as coisas estão com あります/います e fazer pedidos com 〜てください.",
      vocab: [
        { w: "ある", k: "ある", r: "aru", t: "haver, existir (coisas)", ex: "あそこにぎんこうがあります。", exr: "Asoko ni ginkō ga arimasu.", ext: "Ali há um banco." },
        { w: "いる", k: "いる", r: "iru", t: "haver, estar (pessoas e animais)", ex: "こうえんに子どもがいます。", exr: "Kōen ni kodomo ga imasu.", ext: "Há crianças no parque." },
        { w: "上", k: "うえ", r: "ue", t: "em cima", ex: "テーブルの上にかぎがあります。", exr: "Tēburu no ue ni kagi ga arimasu.", ext: "Há uma chave em cima da mesa." },
        { w: "下", k: "した", r: "shita", t: "embaixo", ex: "いすの下にねこがいます。", exr: "Isu no shita ni neko ga imasu.", ext: "Há um gato embaixo da cadeira." },
        { w: "中", k: "なか", r: "naka", t: "dentro", ex: "かばんの中に何がありますか。", exr: "Kaban no naka ni nani ga arimasu ka.", ext: "O que há dentro da bolsa?" },
        { w: "前", k: "まえ", r: "mae", t: "frente; antes", ex: "学校の前で会いましょう。", exr: "Gakkō no mae de aimashō.", ext: "Vamos nos encontrar em frente à escola." },
        { w: "後ろ", k: "うしろ", r: "ushiro", t: "atrás", ex: "私の後ろに田中さんがいます。", exr: "Watashi no ushiro ni Tanaka-san ga imasu.", ext: "O Sr. Tanaka está atrás de mim." },
        { w: "駅", k: "えき", r: "eki", t: "estação", ex: "駅はどこですか。", exr: "Eki wa doko desu ka.", ext: "Onde fica a estação?" },
        { w: "店", k: "みせ", r: "mise", t: "loja", ex: "あの店でパンを買いました。", exr: "Ano mise de pan o kaimashita.", ext: "Comprei pão naquela loja." },
        { w: "本", k: "ほん", r: "hon", t: "livro", ex: "この本はおもしろいです。", exr: "Kono hon wa omoshiroi desu.", ext: "Este livro é interessante." },
        { w: "水", k: "みず", r: "mizu", t: "água", ex: "水を飲んでください。", exr: "Mizu o nonde kudasai.", ext: "Beba água, por favor." },
        { w: "机", k: "つくえ", r: "tsukue", t: "escrivaninha, carteira", ex: "机の上にパソコンがあります。", exr: "Tsukue no ue ni pasokon ga arimasu.", ext: "Há um computador em cima da escrivaninha." },
        { w: "待つ", k: "まつ", r: "matsu", t: "esperar", ex: "ちょっと待ってください。", exr: "Chotto matte kudasai.", ext: "Espere um pouco, por favor." },
        { w: "話す", k: "はなす", r: "hanasu", t: "falar, conversar", ex: "日本語で話してください。", exr: "Nihongo de hanashite kudasai.", ext: "Fale em japonês, por favor." }
      ],
      grammar: [
        { title: "あります e います: lugar に + coisa が",
          explain: "あります indica a existência de coisas inanimadas e plantas; います, de pessoas e animais. A estrutura básica é [lugar] に [coisa/pessoa] が あります/います. O lugar exato se diz com の + palavra de posição: つくえの上に (em cima da escrivaninha). Também servem para 'ter': 時間があります (tenho tempo), あにがいます (tenho um irmão). Erro típico: usar あります para pessoas (✗ 先生があります) ou trocar に por で.",
          examples: [
            { s: "机の上に本があります。", r: "Tsukue no ue ni hon ga arimasu.", t: "Há um livro em cima da escrivaninha." },
            { s: "へやにねこがいます。", r: "Heya ni neko ga imasu.", t: "Há um gato no quarto." },
            { s: "駅の前にコンビニがあります。", r: "Eki no mae ni konbini ga arimasu.", t: "Há uma loja de conveniência em frente à estação." },
            { s: "田中さんは今、会社にいます。", r: "Tanaka-san wa ima, kaisha ni imasu.", t: "O Sr. Tanaka está na empresa agora." }
          ]
        },
        { title: "Forma て: 〜てください e 〜ています",
          explain: "A forma て liga verbos e serve de base para muitas estruturas. Verbos em る do grupo 2 trocam る por て (食べる→食べて). No grupo 1 depende do final: う・つ・る→って (買う→買って, 待つ→待って), む・ぶ・ぬ→んで (飲む→飲んで), く→いて (書く→書いて), ぐ→いで, す→して (話す→話して). Irregulares: する→して, 来る→きて, 行く→行って. 〜てください faz um pedido educado e 〜ています indica ação em andamento. Erro típico: aplicar a regra de く a 行く (✗ 行いて).",
          examples: [
            { s: "ここに名前を書いてください。", r: "Koko ni namae o kaite kudasai.", t: "Escreva seu nome aqui, por favor." },
            { s: "今、ごはんを食べています。", r: "Ima, gohan o tabete imasu.", t: "Estou comendo agora." },
            { s: "あそこで待ってください。", r: "Asoko de matte kudasai.", t: "Espere ali, por favor." },
            { s: "父は今、しんぶんを読んでいます。", r: "Chichi wa ima, shinbun o yonde imasu.", t: "Meu pai está lendo o jornal agora." }
          ]
        }
      ],
      phrases: [
        { s: "トイレはどこですか。", r: "Toire wa doko desu ka.", t: "Onde fica o banheiro?" },
        { s: "もう少しゆっくり話してください。", r: "Mō sukoshi yukkuri hanashite kudasai.", t: "Fale um pouco mais devagar, por favor." },
        { s: "これを見てください。", r: "Kore o mite kudasai.", t: "Olhe isto, por favor." },
        { s: "今、何をしていますか。", r: "Ima, nani o shite imasu ka.", t: "O que você está fazendo agora?" },
        { s: "ちかくにコンビニがありますか。", r: "Chikaku ni konbini ga arimasu ka.", t: "Há uma loja de conveniência por perto?" },
        { s: "わかりました。", r: "Wakarimashita.", t: "Entendi." }
      ],
      quiz: [
        { q: "Complete: こうえんに犬が___。", options: ["あります", "います", "です", "します"], a: 1, why: "Para animais e pessoas usa-se います." },
        { q: "Complete: 机の上___本があります。", options: ["で", "を", "に", "へ"], a: 2, why: "に marca o lugar onde algo existe." },
        { q: "Qual é a forma て de 「飲む」?", options: ["飲んで", "飲って", "飲みて", "飲いて"], a: 0, why: "Verbos terminados em む fazem んで." },
        { q: "Qual é a forma て de 「行く」?", options: ["行いて", "行きて", "行んで", "行って"], a: 3, why: "行く é exceção: 行って." },
        { q: "O que significa 「今、本を読んでいます」?", options: ["Vou ler um livro.", "Li um livro.", "Estou lendo um livro agora.", "Leia o livro, por favor."], a: 2, why: "〜ています indica ação em andamento." },
        { q: "O que significa 「後ろ」?", options: ["atrás", "em cima", "dentro", "embaixo"], a: 0, why: "後ろ (うしろ) = atrás." }
      ]
    }
  ]
};
