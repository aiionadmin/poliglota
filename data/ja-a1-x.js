window.COURSE_DATA.ja.A1.units.push(
  {
    id: "ja-a1-7",
    title: "Comida e restaurante",
    desc: "Pedir comida e bebida, dizer o que você quer e escolher no cardápio.",
    vocab: [
      { w: "ご飯", k: "ごはん", r: "gohan", t: "arroz cozido; refeição", ex: "毎朝ご飯を食べます。", exr: "Maiasa gohan o tabemasu.", ext: "Como arroz toda manhã." },
      { w: "パン", k: "パン", r: "pan", t: "pão", ex: "朝はパンを食べます。", exr: "Asa wa pan o tabemasu.", ext: "De manhã eu como pão." },
      { w: "肉", k: "にく", r: "niku", t: "carne", ex: "私は肉が好きです。", exr: "Watashi wa niku ga suki desu.", ext: "Eu gosto de carne." },
      { w: "魚", k: "さかな", r: "sakana", t: "peixe", ex: "日本人はよく魚を食べます。", exr: "Nihonjin wa yoku sakana o tabemasu.", ext: "Os japoneses comem peixe com frequência." },
      { w: "卵", k: "たまご", r: "tamago", t: "ovo", ex: "卵を二つください。", exr: "Tamago o futatsu kudasai.", ext: "Dois ovos, por favor." },
      { w: "果物", k: "くだもの", r: "kudamono", t: "fruta", ex: "ブラジルの果物はおいしいです。", exr: "Burajiru no kudamono wa oishii desu.", ext: "As frutas do Brasil são gostosas." },
      { w: "お茶", k: "おちゃ", r: "ocha", t: "chá (verde)", ex: "お茶を飲みませんか。", exr: "Ocha o nomimasen ka.", ext: "Não quer tomar um chá?" },
      { w: "コーヒー", k: "コーヒー", r: "kōhī", t: "café", ex: "コーヒーを一つお願いします。", exr: "Kōhī o hitotsu onegai shimasu.", ext: "Um café, por favor." },
      { w: "牛乳", k: "ぎゅうにゅう", r: "gyūnyū", t: "leite (de vaca)", ex: "子供は毎日牛乳を飲みます。", exr: "Kodomo wa mainichi gyūnyū o nomimasu.", ext: "A criança toma leite todos os dias." },
      { w: "朝ご飯", k: "あさごはん", r: "asagohan", t: "café da manhã", ex: "七時に朝ご飯を食べます。", exr: "Shichi-ji ni asagohan o tabemasu.", ext: "Tomo café da manhã às sete." },
      { w: "レストラン", k: "レストラン", r: "resutoran", t: "restaurante", ex: "駅の前にレストランがあります。", exr: "Eki no mae ni resutoran ga arimasu.", ext: "Há um restaurante em frente à estação." },
      { w: "甘い", k: "あまい", r: "amai", t: "doce", ex: "このケーキはとても甘いです。", exr: "Kono kēki wa totemo amai desu.", ext: "Este bolo é muito doce." },
      { w: "辛い", k: "からい", r: "karai", t: "apimentado, picante", ex: "このカレーは辛いですか。", exr: "Kono karē wa karai desu ka.", ext: "Este curry é apimentado?" },
      { w: "メニュー", k: "メニュー", r: "menyū", t: "cardápio", ex: "すみません、メニューをください。", exr: "Sumimasen, menyū o kudasai.", ext: "Com licença, o cardápio, por favor." }
    ],
    grammar: [
      { title: "Pedir: 〜をください, 〜をお願いします, 〜にします",
        explain: "Para pedir algo, use [coisa] を ください ('me dê, por favor') ou, um pouco mais polido, [coisa] を お願いします. A quantidade vem depois de を, sem partícula: コーヒーを二つください. Para anunciar o que você escolheu, use [coisa] に します ('vou querer...'). Erro típico de brasileiros: pôr a quantidade antes do substantivo com を (二つをコーヒー) ou usar ください sozinho com verbo na forma ます — com verbos usa-se a forma て + ください.",
        examples: [
          { s: "水をください。", r: "Mizu o kudasai.", t: "Água, por favor." },
          { s: "コーヒーを二つお願いします。", r: "Kōhī o futatsu onegai shimasu.", t: "Dois cafés, por favor." },
          { s: "私は魚にします。", r: "Watashi wa sakana ni shimasu.", t: "Eu vou querer o peixe." },
          { s: "何にしますか。", r: "Nan ni shimasu ka.", t: "O que você vai querer?" }
        ]
      },
      { title: "〜がほしいです e listas com と / や",
        explain: "ほしい é um adjetivo い que significa 'querer (ter) algo'; a coisa desejada leva が: 新しい車がほしいです. A negação segue os adjetivos い: ほしくないです. Para listar substantivos, と liga todos os itens ('A e B', lista completa) e や dá apenas exemplos ('A, B, entre outros'). Erro típico: usar ほしい para ações (✗食べるがほしい) — para 'querer fazer' existe outra forma, 〜たい — e usar と para ligar frases ou adjetivos.",
        examples: [
          { s: "冷たい水がほしいです。", r: "Tsumetai mizu ga hoshii desu.", t: "Quero água gelada." },
          { s: "今は何もほしくないです。", r: "Ima wa nani mo hoshikunai desu.", t: "Agora não quero nada." },
          { s: "パンと卵を食べました。", r: "Pan to tamago o tabemashita.", t: "Comi pão e ovo." },
          { s: "肉や魚を買いました。", r: "Niku ya sakana o kaimashita.", t: "Comprei carne, peixe e outras coisas." }
        ]
      }
    ],
    phrases: [
      { s: "いらっしゃいませ。", r: "Irasshaimase.", t: "Seja bem-vindo(a). (dito pelo atendente)" },
      { s: "いただきます。", r: "Itadakimasu.", t: "Bom apetite. (dito antes de comer)" },
      { s: "ごちそうさまでした。", r: "Gochisōsama deshita.", t: "Obrigado pela refeição. (dito depois de comer)" },
      { s: "お会計をお願いします。", r: "O-kaikei o onegai shimasu.", t: "A conta, por favor." },
      { s: "これは何ですか。", r: "Kore wa nan desu ka.", t: "O que é isto?" },
      { s: "とてもおいしかったです。", r: "Totemo oishikatta desu.", t: "Estava muito gostoso." }
    ],
    quiz: [
      { q: "Complete: コーヒー___ください。", options: ["が", "に", "を", "で"], a: 2, why: "A coisa pedida leva を: 〜をください." },
      { q: "Como dizer 'Vou querer o peixe'?", options: ["魚にします。", "魚がします。", "魚をあります。", "魚でいます。"], a: 0, why: "〜にします indica a escolha feita." },
      { q: "Complete: 新しい車___ほしいです。", options: ["を", "に", "へ", "が"], a: 3, why: "Com ほしい, a coisa desejada leva が." },
      { q: "O que significa 「辛い」 (からい)?", options: ["doce", "apimentado", "gelado", "caro"], a: 1, why: "辛い (からい) = apimentado; doce é 甘い." },
      { q: "「肉や魚を買いました」 indica que a pessoa comprou:", options: ["só carne e peixe", "carne ou peixe", "carne, peixe e outras coisas", "nem carne nem peixe"], a: 2, why: "や dá exemplos de uma lista incompleta." },
      { q: "O que se diz antes de começar a comer?", options: ["ごちそうさまでした", "いらっしゃいませ", "おはようございます", "いただきます"], a: 3, why: "いただきます se diz antes; ごちそうさまでした, depois." }
    ]
  },
  {
    id: "ja-a1-8",
    title: "Cidade, transporte e direções",
    desc: "Dizer como você se desloca, quanto tempo leva e pedir ou dar direções na rua.",
    vocab: [
      { w: "道", k: "みち", r: "michi", t: "rua, caminho", ex: "この道をまっすぐ行ってください。", exr: "Kono michi o massugu itte kudasai.", ext: "Siga em frente por esta rua." },
      { w: "右", k: "みぎ", r: "migi", t: "direita", ex: "右に曲がってください。", exr: "Migi ni magatte kudasai.", ext: "Vire à direita." },
      { w: "左", k: "ひだり", r: "hidari", t: "esquerda", ex: "銀行は左にあります。", exr: "Ginkō wa hidari ni arimasu.", ext: "O banco fica à esquerda." },
      { w: "近い", k: "ちかい", r: "chikai", t: "perto", ex: "家は駅から近いです。", exr: "Ie wa eki kara chikai desu.", ext: "Minha casa é perto da estação." },
      { w: "遠い", k: "とおい", r: "tōi", t: "longe", ex: "学校は家から遠いです。", exr: "Gakkō wa ie kara tōi desu.", ext: "A escola é longe de casa." },
      { w: "銀行", k: "ぎんこう", r: "ginkō", t: "banco", ex: "銀行は九時から三時までです。", exr: "Ginkō wa ku-ji kara san-ji made desu.", ext: "O banco funciona das nove às três." },
      { w: "郵便局", k: "ゆうびんきょく", r: "yūbinkyoku", t: "agência dos correios", ex: "郵便局はどこですか。", exr: "Yūbinkyoku wa doko desu ka.", ext: "Onde fica o correio?" },
      { w: "図書館", k: "としょかん", r: "toshokan", t: "biblioteca", ex: "図書館で本を読みます。", exr: "Toshokan de hon o yomimasu.", ext: "Leio livros na biblioteca." },
      { w: "公園", k: "こうえん", r: "kōen", t: "parque", ex: "公園に犬がいます。", exr: "Kōen ni inu ga imasu.", ext: "Há um cachorro no parque." },
      { w: "バス", k: "バス", r: "basu", t: "ônibus", ex: "バスで学校へ行きます。", exr: "Basu de gakkō e ikimasu.", ext: "Vou à escola de ônibus." },
      { w: "自転車", k: "じてんしゃ", r: "jitensha", t: "bicicleta", ex: "新しい自転車を買いました。", exr: "Atarashii jitensha o kaimashita.", ext: "Comprei uma bicicleta nova." },
      { w: "車", k: "くるま", r: "kuruma", t: "carro", ex: "父の車は古いです。", exr: "Chichi no kuruma wa furui desu.", ext: "O carro do meu pai é velho." },
      { w: "歩く", k: "あるく", r: "aruku", t: "andar, caminhar", ex: "駅まで歩きます。", exr: "Eki made arukimasu.", ext: "Vou andando até a estação." },
      { w: "隣", k: "となり", r: "tonari", t: "ao lado (vizinho imediato)", ex: "銀行は郵便局の隣です。", exr: "Ginkō wa yūbinkyoku no tonari desu.", ext: "O banco fica ao lado do correio." }
    ],
    grammar: [
      { title: "Meio de transporte com で e duração com かかります",
        explain: "A partícula で marca o meio usado: バスで行きます = 'vou de ônibus'. A exceção é 'a pé', que se diz 歩いて (forma て de 歩く), sem で. Para perguntar o tempo use どのくらい かかりますか; a resposta traz a duração seguida de かかります, sem partícula: 三十分かかります. O trajeto se marca com から ('de') e まで ('até'). Erro típico de brasileiros: dizer ✗歩いてで ou ✗足で para 'a pé', e pôr に depois da duração (✗三十分にかかります).",
        examples: [
          { s: "電車で会社へ行きます。", r: "Densha de kaisha e ikimasu.", t: "Vou para a empresa de trem." },
          { s: "学校まで歩いて行きます。", r: "Gakkō made aruite ikimasu.", t: "Vou a pé até a escola." },
          { s: "家から駅までどのくらいかかりますか。", r: "Ie kara eki made dono kurai kakarimasu ka.", t: "Quanto tempo leva de casa até a estação?" },
          { s: "自転車で十分かかります。", r: "Jitensha de juppun kakarimasu.", t: "Leva dez minutos de bicicleta." }
        ]
      },
      { title: "Dar direções: 〜を + verbo de movimento, 〜に曲がる",
        explain: "Com verbos de movimento, を marca o lugar por onde se passa: この道を行く ('ir por esta rua'), 公園を歩く ('andar pelo parque'). A direção da virada leva に: 右に曲がる. Para instruções educadas use a forma て + ください. Posições se expressam com [referência] の + 隣 / 近く / 右 / 左 + に あります. Erro típico: usar で para o lugar atravessado (✗道で行く) ou esquecer の entre a referência e a posição (✗銀行隣).",
        examples: [
          { s: "この道をまっすぐ行ってください。", r: "Kono michi o massugu itte kudasai.", t: "Siga reto por esta rua." },
          { s: "あの銀行の前を左に曲がってください。", r: "Ano ginkō no mae o hidari ni magatte kudasai.", t: "Vire à esquerda em frente àquele banco." },
          { s: "図書館は公園の隣にあります。", r: "Toshokan wa kōen no tonari ni arimasu.", t: "A biblioteca fica ao lado do parque." },
          { s: "駅の近くに郵便局があります。", r: "Eki no chikaku ni yūbinkyoku ga arimasu.", t: "Há um correio perto da estação." }
        ]
      }
    ],
    phrases: [
      { s: "すみません、駅はどこですか。", r: "Sumimasen, eki wa doko desu ka.", t: "Com licença, onde fica a estação?" },
      { s: "ここから近いですか。", r: "Koko kara chikai desu ka.", t: "É perto daqui?" },
      { s: "歩いて五分ぐらいです。", r: "Aruite go-fun gurai desu.", t: "São uns cinco minutos a pé." },
      { s: "このバスは空港へ行きますか。", r: "Kono basu wa kūkō e ikimasu ka.", t: "Este ônibus vai para o aeroporto?" },
      { s: "ここで止めてください。", r: "Koko de tomete kudasai.", t: "Pare aqui, por favor. (no táxi)" },
      { s: "道に迷いました。", r: "Michi ni mayoimashita.", t: "Eu me perdi." }
    ],
    quiz: [
      { q: "Complete: バス___学校へ行きます。", options: ["で", "を", "が", "に"], a: 0, why: "で marca o meio de transporte." },
      { q: "Como se diz 'vou a pé'?", options: ["歩くで行きます", "足で行きます", "歩いて行きます", "歩いてで行きます"], a: 2, why: "'A pé' é 歩いて, sem a partícula で." },
      { q: "Complete: 右___曲がってください。", options: ["を", "に", "で", "の"], a: 1, why: "A direção da virada leva に: 右に曲がる." },
      { q: "Complete: この道___まっすぐ行ってください。", options: ["で", "が", "と", "を"], a: 3, why: "を marca o lugar por onde se passa." },
      { q: "O que significa 「遠い」?", options: ["longe", "perto", "à esquerda", "ao lado"], a: 0, why: "遠い (とおい) = longe; perto é 近い." },
      { q: "Qual é a leitura de 「左」?", options: ["みぎ", "ひだり", "となり", "みち"], a: 1, why: "左 lê-se ひだり (esquerda); 右 é みぎ." }
    ]
  },
  {
    id: "ja-a1-9",
    title: "Estações, clima e datas",
    desc: "Falar do tempo e das estações, dizer datas e ligar frases com 'porque' e 'mas'.",
    vocab: [
      { w: "春", k: "はる", r: "haru", t: "primavera", ex: "春は桜がきれいです。", exr: "Haru wa sakura ga kirei desu.", ext: "Na primavera as cerejeiras são bonitas." },
      { w: "夏", k: "なつ", r: "natsu", t: "verão", ex: "日本の夏はとても暑いです。", exr: "Nihon no natsu wa totemo atsui desu.", ext: "O verão do Japão é muito quente." },
      { w: "秋", k: "あき", r: "aki", t: "outono", ex: "秋は果物がおいしいです。", exr: "Aki wa kudamono ga oishii desu.", ext: "No outono as frutas são gostosas." },
      { w: "冬", k: "ふゆ", r: "fuyu", t: "inverno", ex: "冬は寒いですから、好きではありません。", exr: "Fuyu wa samui desu kara, suki dewa arimasen.", ext: "Não gosto do inverno porque é frio." },
      { w: "雪", k: "ゆき", r: "yuki", t: "neve", ex: "昨日、雪が降りました。", exr: "Kinō, yuki ga furimashita.", ext: "Ontem nevou." },
      { w: "風", k: "かぜ", r: "kaze", t: "vento", ex: "今日は風が強いです。", exr: "Kyō wa kaze ga tsuyoi desu.", ext: "Hoje o vento está forte." },
      { w: "今年", k: "ことし", r: "kotoshi", t: "este ano", ex: "今年、日本へ行きます。", exr: "Kotoshi, Nihon e ikimasu.", ext: "Este ano vou ao Japão." },
      { w: "来年", k: "らいねん", r: "rainen", t: "ano que vem", ex: "来年、大学に入ります。", exr: "Rainen, daigaku ni hairimasu.", ext: "Ano que vem entro na universidade." },
      { w: "去年", k: "きょねん", r: "kyonen", t: "ano passado", ex: "去年の冬は寒かったです。", exr: "Kyonen no fuyu wa samukatta desu.", ext: "O inverno do ano passado foi frio." },
      { w: "来週", k: "らいしゅう", r: "raishū", t: "semana que vem", ex: "来週の月曜日に会いましょう。", exr: "Raishū no getsuyōbi ni aimashō.", ext: "Vamos nos ver na segunda-feira da semana que vem." },
      { w: "朝", k: "あさ", r: "asa", t: "manhã", ex: "朝は涼しいです。", exr: "Asa wa suzushii desu.", ext: "De manhã está fresco." },
      { w: "夜", k: "よる", r: "yoru", t: "noite", ex: "夜、日本語を勉強します。", exr: "Yoru, nihongo o benkyō shimasu.", ext: "À noite estudo japonês." },
      { w: "涼しい", k: "すずしい", r: "suzushii", t: "fresco (clima agradável)", ex: "秋は涼しいです。", exr: "Aki wa suzushii desu.", ext: "O outono é fresco." },
      { w: "暖かい", k: "あたたかい", r: "atatakai", t: "morno, ameno (clima)", ex: "今日は暖かいですね。", exr: "Kyō wa atatakai desu ne.", ext: "Hoje está ameno, né?" }
    ],
    grammar: [
      { title: "Datas: 〜月 e 〜日 com leituras especiais",
        explain: "Os meses são número + 月 (がつ), com três leituras a decorar: 四月 (しがつ), 七月 (しちがつ) e 九月 (くがつ). Os dias de 1 a 10 têm leituras próprias: ついたち, ふつか, みっか, よっか, いつか, むいか, なのか, ようか, ここのか, とおか; também 十四日 (じゅうよっか), 二十日 (はつか) e 二十四日 (にじゅうよっか). Os demais são número + にち. A ordem é do maior para o menor: ano, mês, dia. Datas levam に; palavras relativas como 今日, 明日, 来週, 来年 não levam. Erro típico de brasileiros: dizer ✗よんがつ ou ✗いちにち para o dia 1º (いちにち significa 'um dia inteiro').",
        examples: [
          { s: "今日は四月一日です。", r: "Kyō wa shi-gatsu tsuitachi desu.", t: "Hoje é 1º de abril." },
          { s: "誕生日は九月二十日です。", r: "Tanjōbi wa ku-gatsu hatsuka desu.", t: "Meu aniversário é dia 20 de setembro." },
          { s: "七月十四日に日本へ行きます。", r: "Shichi-gatsu jūyokka ni Nihon e ikimasu.", t: "Vou ao Japão no dia 14 de julho." },
          { s: "お誕生日は何月何日ですか。", r: "O-tanjōbi wa nan-gatsu nan-nichi desu ka.", t: "Em que dia e mês é o seu aniversário?" }
        ]
      },
      { title: "Ligar frases: 〜から (porque) e 〜が (mas)",
        explain: "から depois de uma frase indica o motivo, e a causa vem antes da consequência — o contrário da ordem mais comum em português: 寒いですから、窓を閉めます = 'Como está frio, fecho a janela'. Para perguntar o motivo use どうして. が no fim de uma frase significa 'mas' e liga duas ideias contrastantes; também suaviza a introdução de um pedido (すみませんが…). Erro típico: colocar から no início da oração, como o 'porque' do português (✗から寒いです).",
        examples: [
          { s: "暑いですから、窓を開けてください。", r: "Atsui desu kara, mado o akete kudasai.", t: "Como está quente, abra a janela, por favor." },
          { s: "どうして行きませんか。忙しいですから。", r: "Dōshite ikimasen ka. Isogashii desu kara.", t: "Por que você não vai? Porque estou ocupado." },
          { s: "日本語は難しいですが、面白いです。", r: "Nihongo wa muzukashii desu ga, omoshiroi desu.", t: "Japonês é difícil, mas é interessante." },
          { s: "冬は寒いですが、雪がきれいです。", r: "Fuyu wa samui desu ga, yuki ga kirei desu.", t: "O inverno é frio, mas a neve é bonita." }
        ]
      }
    ],
    phrases: [
      { s: "いい天気ですね。", r: "Ii tenki desu ne.", t: "Que tempo bom, né?" },
      { s: "今日は何日ですか。", r: "Kyō wa nan-nichi desu ka.", t: "Que dia é hoje?" },
      { s: "毎日暑いですね。", r: "Mainichi atsui desu ne.", t: "Tem feito calor todo dia, né?" },
      { s: "雨が降っています。", r: "Ame ga futte imasu.", t: "Está chovendo." },
      { s: "どの季節が好きですか。", r: "Dono kisetsu ga suki desu ka.", t: "De que estação você gosta?" },
      { s: "お誕生日おめでとうございます。", r: "O-tanjōbi omedetō gozaimasu.", t: "Feliz aniversário." }
    ],
    quiz: [
      { q: "Qual é a leitura de 「一日」 quando significa 'dia 1º'?", options: ["いちにち", "ついたち", "ひとひ", "いちじつ"], a: 1, why: "O dia 1º do mês lê-se ついたち." },
      { q: "Qual é a leitura de 「四月」?", options: ["よんがつ", "よがつ", "しげつ", "しがつ"], a: 3, why: "Abril é しがつ, nunca よんがつ." },
      { q: "Complete: 寒いです___、窓を閉めます。", options: ["から", "が", "を", "も"], a: 0, why: "から indica o motivo: 'como está frio...'." },
      { q: "Complete: 日本語は難しいです___、面白いです。", options: ["から", "に", "が", "で"], a: 2, why: "が liga ideias contrastantes: 'mas'." },
      { q: "Qual é a leitura de 「二十日」 (dia 20)?", options: ["はつか", "にじゅうにち", "ふつか", "ようか"], a: 0, why: "O dia 20 tem leitura especial: はつか." },
      { q: "Qual palavra NÃO leva a partícula に?", options: ["七月", "三時", "十日", "来週"], a: 3, why: "Palavras relativas ao momento da fala (来週, 明日, 今年) dispensam に." }
    ]
  },
  {
    id: "ja-a1-10",
    title: "Corpo, cores e roupas",
    desc: "Descrever a aparência das pessoas, dizer o que alguém está vestindo e juntar adjetivos.",
    vocab: [
      { w: "目", k: "め", r: "me", t: "olho", ex: "妹は目が大きいです。", exr: "Imōto wa me ga ōkii desu.", ext: "Minha irmã mais nova tem olhos grandes." },
      { w: "耳", k: "みみ", r: "mimi", t: "orelha, ouvido", ex: "この犬は耳が長いです。", exr: "Kono inu wa mimi ga nagai desu.", ext: "Este cachorro tem orelhas compridas." },
      { w: "口", k: "くち", r: "kuchi", t: "boca", ex: "口を開けてください。", exr: "Kuchi o akete kudasai.", ext: "Abra a boca, por favor." },
      { w: "手", k: "て", r: "te", t: "mão", ex: "手がきれいですね。", exr: "Te ga kirei desu ne.", ext: "Suas mãos são bonitas, né?" },
      { w: "足", k: "あし", r: "ashi", t: "pé, perna", ex: "兄は足が長いです。", exr: "Ani wa ashi ga nagai desu.", ext: "Meu irmão mais velho tem pernas compridas." },
      { w: "顔", k: "かお", r: "kao", t: "rosto", ex: "あの人の顔を知っています。", exr: "Ano hito no kao o shitte imasu.", ext: "Conheço o rosto daquela pessoa." },
      { w: "髪", k: "かみ", r: "kami", t: "cabelo", ex: "母は髪が黒いです。", exr: "Haha wa kami ga kuroi desu.", ext: "Minha mãe tem cabelo preto." },
      { w: "赤い", k: "あかい", r: "akai", t: "vermelho", ex: "赤い靴を買いました。", exr: "Akai kutsu o kaimashita.", ext: "Comprei sapatos vermelhos." },
      { w: "青い", k: "あおい", r: "aoi", t: "azul", ex: "今日は空が青いです。", exr: "Kyō wa sora ga aoi desu.", ext: "Hoje o céu está azul." },
      { w: "白い", k: "しろい", r: "shiroi", t: "branco", ex: "白い猫がいます。", exr: "Shiroi neko ga imasu.", ext: "Há um gato branco." },
      { w: "黒い", k: "くろい", r: "kuroi", t: "preto", ex: "黒い服を着ています。", exr: "Kuroi fuku o kite imasu.", ext: "Está vestindo roupa preta." },
      { w: "着る", k: "きる", r: "kiru", t: "vestir (parte de cima ou corpo todo)", ex: "毎日、白いシャツを着ます。", exr: "Mainichi, shiroi shatsu o kimasu.", ext: "Visto camisa branca todos os dias." },
      { w: "帽子", k: "ぼうし", r: "bōshi", t: "chapéu, boné", ex: "この帽子は安いです。", exr: "Kono bōshi wa yasui desu.", ext: "Este chapéu é barato." },
      { w: "長い", k: "ながい", r: "nagai", t: "comprido, longo", ex: "この道は長いです。", exr: "Kono michi wa nagai desu.", ext: "Esta rua é longa." }
    ],
    grammar: [
      { title: "Descrever com 〜は〜が e juntar adjetivos com 〜くて / 〜で",
        explain: "Para descrever uma característica de alguém, o japonês diz [pessoa] は [parte] が [adjetivo]: 妹は目が大きいです, literalmente 'quanto à minha irmã, os olhos são grandes'. Para juntar adjetivos na mesma frase, o adjetivo い troca い por くて (大きい → 大きくて; いい → よくて) e o adjetivo な e o substantivo recebem で (きれいで, 学生で). Erro típico de brasileiros: traduzir o verbo 'ter' (✗妹は大きい目があります) e ligar adjetivos com と (✗大きいと新しい).",
        examples: [
          { s: "山田さんは髪が長いです。", r: "Yamada-san wa kami ga nagai desu.", t: "A Sra. Yamada tem cabelo comprido." },
          { s: "この部屋は広くて、明るいです。", r: "Kono heya wa hirokute, akarui desu.", t: "Este quarto é amplo e claro." },
          { s: "田中さんは親切で、面白いです。", r: "Tanaka-san wa shinsetsu de, omoshiroi desu.", t: "O Sr. Tanaka é gentil e divertido." },
          { s: "このレストランは安くて、おいしいです。", r: "Kono resutoran wa yasukute, oishii desu.", t: "Este restaurante é barato e gostoso." }
        ]
      },
      { title: "Verbos de vestir: 着る, はく, かぶる, かける + 〜ています",
        explain: "O verbo 'vestir' depende da parte do corpo: 着る (きる) para a parte de cima ou o corpo todo (シャツ, コート, 着物); はく para o que entra pelas pernas ou pés (ズボン, スカート, 靴); かぶる para a cabeça (帽子); かける para óculos (めがね). Para dizer o que a pessoa está usando agora, emprega-se a forma て + います, que aqui indica estado. Erro típico: usar 着る para tudo (✗靴を着ます) e dizer 着ます quando se quer dizer 'está de...' — o correto é 着ています.",
        examples: [
          { s: "田中さんは青いシャツを着ています。", r: "Tanaka-san wa aoi shatsu o kite imasu.", t: "O Sr. Tanaka está de camisa azul." },
          { s: "妹は白い靴をはいています。", r: "Imōto wa shiroi kutsu o haite imasu.", t: "Minha irmã mais nova está de sapatos brancos." },
          { s: "あの人は帽子をかぶっています。", r: "Ano hito wa bōshi o kabutte imasu.", t: "Aquela pessoa está de chapéu." },
          { s: "父はめがねをかけています。", r: "Chichi wa megane o kakete imasu.", t: "Meu pai usa óculos." }
        ]
      }
    ],
    phrases: [
      { s: "どんな人ですか。", r: "Donna hito desu ka.", t: "Que tipo de pessoa é? / Como ela é?" },
      { s: "背が高いですね。", r: "Se ga takai desu ne.", t: "Você é alto(a), né?" },
      { s: "何色が好きですか。", r: "Nani-iro ga suki desu ka.", t: "De que cor você gosta?" },
      { s: "その服、いいですね。", r: "Sono fuku, ii desu ne.", t: "Bonita essa roupa, hein?" },
      { s: "よく似合います。", r: "Yoku niaimasu.", t: "Fica muito bem em você." },
      { s: "足が痛いです。", r: "Ashi ga itai desu.", t: "Estou com dor no pé (ou na perna)." }
    ],
    quiz: [
      { q: "Complete: 妹は目___大きいです。", options: ["を", "に", "が", "で"], a: 2, why: "Estrutura 〜は〜が: a parte descrita leva が." },
      { q: "Qual verbo se usa com 靴 (sapatos)?", options: ["着る", "はく", "かぶる", "かける"], a: 1, why: "O que se põe pelos pés ou pernas usa はく." },
      { q: "Como juntar 安い + おいしい?", options: ["安いとおいしい", "安いでおいしい", "安くでおいしい", "安くておいしい"], a: 3, why: "Adjetivo い: troca-se い por くて." },
      { q: "Complete: この町は静か___、きれいです。", options: ["で", "くて", "と", "に"], a: 0, why: "Adjetivo な liga-se com で." },
      { q: "Qual é a leitura de 「髪」?", options: ["かお", "あし", "みみ", "かみ"], a: 3, why: "髪 lê-se かみ (cabelo)." },
      { q: "Como dizer 'Está de chapéu'?", options: ["帽子をかぶっています。", "帽子を着ています。", "帽子をはいています。", "帽子がいます。"], a: 0, why: "Para a cabeça usa-se かぶる; o estado pede 〜ています." }
    ]
  },
  {
    id: "ja-a1-11",
    title: "Passatempos e convites",
    desc: "Falar de hobbies e habilidades, dizer com que frequência faz algo e convidar alguém.",
    vocab: [
      { w: "音楽", k: "おんがく", r: "ongaku", t: "música", ex: "毎晩、音楽を聞きます。", exr: "Maiban, ongaku o kikimasu.", ext: "Ouço música toda noite." },
      { w: "映画", k: "えいが", r: "eiga", t: "filme, cinema", ex: "週末に映画を見ました。", exr: "Shūmatsu ni eiga o mimashita.", ext: "Vi um filme no fim de semana." },
      { w: "歌う", k: "うたう", r: "utau", t: "cantar", ex: "友達と歌を歌います。", exr: "Tomodachi to uta o utaimasu.", ext: "Canto músicas com meus amigos." },
      { w: "スポーツ", k: "スポーツ", r: "supōtsu", t: "esporte", ex: "どんなスポーツが好きですか。", exr: "Donna supōtsu ga suki desu ka.", ext: "De que esporte você gosta?" },
      { w: "料理", k: "りょうり", r: "ryōri", t: "culinária, prato; cozinhar", ex: "母は料理が上手です。", exr: "Haha wa ryōri ga jōzu desu.", ext: "Minha mãe cozinha bem." },
      { w: "絵", k: "え", r: "e", t: "desenho, pintura", ex: "妹は絵をかきます。", exr: "Imōto wa e o kakimasu.", ext: "Minha irmã mais nova desenha." },
      { w: "遊ぶ", k: "あそぶ", r: "asobu", t: "brincar, divertir-se, passear", ex: "日曜日に友達と遊びます。", exr: "Nichiyōbi ni tomodachi to asobimasu.", ext: "No domingo saio com meus amigos." },
      { w: "会う", k: "あう", r: "au", t: "encontrar (alguém)", ex: "明日、友達に会います。", exr: "Ashita, tomodachi ni aimasu.", ext: "Amanhã vou encontrar um amigo." },
      { w: "休み", k: "やすみ", r: "yasumi", t: "folga, descanso, férias", ex: "休みの日は何をしますか。", exr: "Yasumi no hi wa nani o shimasu ka.", ext: "O que você faz nos dias de folga?" },
      { w: "上手", k: "じょうず", r: "jōzu", t: "habilidoso, bom em", ex: "田中さんは英語が上手です。", exr: "Tanaka-san wa eigo ga jōzu desu.", ext: "O Sr. Tanaka é bom em inglês." },
      { w: "下手", k: "へた", r: "heta", t: "sem habilidade, ruim em", ex: "私は歌が下手です。", exr: "Watashi wa uta ga heta desu.", ext: "Eu canto mal." },
      { w: "時々", k: "ときどき", r: "tokidoki", t: "às vezes", ex: "時々、公園を歩きます。", exr: "Tokidoki, kōen o arukimasu.", ext: "Às vezes caminho pelo parque." },
      { w: "一緒に", k: "いっしょに", r: "issho ni", t: "junto(s)", ex: "一緒に昼ご飯を食べませんか。", exr: "Issho ni hirugohan o tabemasen ka.", ext: "Não quer almoçar comigo?" },
      { w: "趣味", k: "しゅみ", r: "shumi", t: "hobby, passatempo", ex: "趣味は音楽です。", exr: "Shumi wa ongaku desu.", ext: "Meu hobby é música." }
    ],
    grammar: [
      { title: "Convites: 〜ませんか, 〜ましょう e 〜ましょうか",
        explain: "Para convidar com delicadeza, use a forma negativa interrogativa: 〜ませんか ('não quer...?'). Para propor algo já combinado ou aceitar com entusiasmo, use 〜ましょう ('vamos...'). 〜ましょうか oferece ajuda ('quer que eu...?') ou sugere suavemente. Para recusar sem ser rude, evita-se o 'não' direto: すみません、ちょっと… Erro típico de brasileiros: convidar com 〜ますか (soa como simples pergunta sobre hábito) e recusar com いいえ、行きません, que é seco demais.",
        examples: [
          { s: "一緒に映画を見ませんか。", r: "Issho ni eiga o mimasen ka.", t: "Não quer ver um filme comigo?" },
          { s: "いいですね。見ましょう。", r: "Ii desu ne. Mimashō.", t: "Boa ideia. Vamos ver." },
          { s: "窓を開けましょうか。", r: "Mado o akemashō ka.", t: "Quer que eu abra a janela?" },
          { s: "すみません、土曜日はちょっと…。", r: "Sumimasen, doyōbi wa chotto...", t: "Desculpe, sábado fica meio difícil..." }
        ]
      },
      { title: "Frequência (よく, 時々, あまり, 全然) e もう / まだ",
        explain: "Os advérbios de frequência vêm antes do verbo: いつも (sempre), よく (com frequência), 時々 (às vezes). あまり ('não muito') e 全然 ('de jeito nenhum') exigem verbo na forma negativa. もう + passado significa 'já': もう食べました. まだ + negativo significa 'ainda não': まだです ou まだ食べていません. Erro típico: usar あまり com verbo afirmativo (✗あまり見ます) e responder 'ainda não' com ✗まだ食べませんでした.",
        examples: [
          { s: "よく音楽を聞きます。", r: "Yoku ongaku o kikimasu.", t: "Ouço música com frequência." },
          { s: "あまりテレビを見ません。", r: "Amari terebi o mimasen.", t: "Não vejo muita televisão." },
          { s: "お酒は全然飲みません。", r: "O-sake wa zenzen nomimasen.", t: "Não bebo nada de álcool." },
          { s: "もう昼ご飯を食べましたか。いいえ、まだです。", r: "Mō hirugohan o tabemashita ka. Iie, mada desu.", t: "Já almoçou? Não, ainda não." }
        ]
      }
    ],
    phrases: [
      { s: "趣味は何ですか。", r: "Shumi wa nan desu ka.", t: "Qual é o seu hobby?" },
      { s: "いいですね。行きましょう。", r: "Ii desu ne. Ikimashō.", t: "Que bom. Vamos!" },
      { s: "また今度お願いします。", r: "Mata kondo onegai shimasu.", t: "Fica para a próxima, por favor." },
      { s: "何時に会いましょうか。", r: "Nan-ji ni aimashō ka.", t: "A que horas vamos nos encontrar?" },
      { s: "楽しかったです。", r: "Tanoshikatta desu.", t: "Foi divertido." },
      { s: "日本語が上手ですね。", r: "Nihongo ga jōzu desu ne.", t: "Você fala bem japonês, hein?" }
    ],
    quiz: [
      { q: "Qual é a forma mais delicada de convidar?", options: ["映画を見ますか。", "映画を見ませんか。", "映画を見ました。", "映画を見てください。"], a: 1, why: "〜ませんか é o convite educado ('não quer...?')." },
      { q: "Complete: あまりテレビを___。", options: ["見ます", "見ました", "見ましょう", "見ません"], a: 3, why: "あまり exige verbo na forma negativa." },
      { q: "Complete: 母は料理___上手です。", options: ["が", "を", "に", "へ"], a: 0, why: "Com 上手/下手, a habilidade leva が." },
      { q: "「もう食べましたか」 — como responder 'ainda não'?", options: ["いいえ、もうです。", "いいえ、食べます。", "いいえ、まだです。", "はい、まだです。"], a: 2, why: "まだです = 'ainda não'." },
      { q: "Complete: 明日、友達___会います。", options: ["を", "に", "で", "が"], a: 1, why: "会う pede に para a pessoa encontrada (ou と)." },
      { q: "「窓を開けましょうか」 expressa:", options: ["uma ordem", "uma proibição", "um pedido de desculpas", "uma oferta de ajuda"], a: 3, why: "〜ましょうか oferece fazer algo pelo outro." }
    ]
  },
  {
    id: "ja-a1-12",
    title: "Grupos de verbos e mais contadores",
    desc: "Dominar os três grupos de verbos, as regras da forma て e contar animais, livros, máquinas e vezes.",
    vocab: [
      { w: "帰る", k: "かえる", r: "kaeru", t: "voltar (para casa)", ex: "六時に家へ帰ります。", exr: "Roku-ji ni ie e kaerimasu.", ext: "Volto para casa às seis." },
      { w: "働く", k: "はたらく", r: "hataraku", t: "trabalhar", ex: "父は銀行で働いています。", exr: "Chichi wa ginkō de hataraite imasu.", ext: "Meu pai trabalha num banco." },
      { w: "休む", k: "やすむ", r: "yasumu", t: "descansar; faltar", ex: "少し休んでください。", exr: "Sukoshi yasunde kudasai.", ext: "Descanse um pouco, por favor." },
      { w: "洗う", k: "あらう", r: "arau", t: "lavar", ex: "手を洗ってください。", exr: "Te o aratte kudasai.", ext: "Lave as mãos, por favor." },
      { w: "持つ", k: "もつ", r: "motsu", t: "segurar, carregar; ter", ex: "この荷物を持ってください。", exr: "Kono nimotsu o motte kudasai.", ext: "Segure esta bagagem, por favor." },
      { w: "取る", k: "とる", r: "toru", t: "pegar", ex: "その本を取ってください。", exr: "Sono hon o totte kudasai.", ext: "Pegue esse livro para mim, por favor." },
      { w: "置く", k: "おく", r: "oku", t: "colocar, deixar (em um lugar)", ex: "かばんを机の上に置きます。", exr: "Kaban o tsukue no ue ni okimasu.", ext: "Coloco a bolsa em cima da mesa." },
      { w: "呼ぶ", k: "よぶ", r: "yobu", t: "chamar", ex: "タクシーを呼んでください。", exr: "Takushī o yonde kudasai.", ext: "Chame um táxi, por favor." },
      { w: "消す", k: "けす", r: "kesu", t: "apagar, desligar", ex: "電気を消してください。", exr: "Denki o keshite kudasai.", ext: "Apague a luz, por favor." },
      { w: "つける", k: "つける", r: "tsukeru", t: "acender, ligar", ex: "テレビをつけます。", exr: "Terebi o tsukemasu.", ext: "Ligo a televisão." },
      { w: "始まる", k: "はじまる", r: "hajimaru", t: "começar (algo começa)", ex: "映画は七時に始まります。", exr: "Eiga wa shichi-ji ni hajimarimasu.", ext: "O filme começa às sete." },
      { w: "終わる", k: "おわる", r: "owaru", t: "terminar, acabar", ex: "仕事は五時に終わります。", exr: "Shigoto wa go-ji ni owarimasu.", ext: "O trabalho termina às cinco." },
      { w: "撮る", k: "とる", r: "toru", t: "tirar (foto), filmar", ex: "ここで写真を撮ってもいいですか。", exr: "Koko de shashin o totte mo ii desu ka.", ext: "Posso tirar foto aqui?" },
      { w: "住む", k: "すむ", r: "sumu", t: "morar", ex: "私はサンパウロに住んでいます。", exr: "Watashi wa Sanpauro ni sunde imasu.", ext: "Eu moro em São Paulo." }
    ],
    grammar: [
      { title: "Os três grupos de verbos e as regras da forma て",
        explain: "Grupo 1 (godan): a forma て depende da última sílaba do dicionário — う・つ・る → って (買う → 買って, 待つ → 待って, 帰る → 帰って); む・ぶ・ぬ → んで (飲む → 飲んで, 呼ぶ → 呼んで); く → いて (書く → 書いて); ぐ → いで (泳ぐ → 泳いで); す → して (話す → 話して). Exceção: 行く → 行って. Grupo 2 (ichidan, terminados em -iru/-eru): troca-se る por て (食べる → 食べて, 見る → 見て). Grupo 3, irregulares: する → して, 来る → 来て (きて). Erro típico de brasileiros: tratar como grupo 2 verbos do grupo 1 que terminam em -iru/-eru, como 帰る, 入る, 走る e 知る (✗帰て; o certo é 帰って).",
        examples: [
          { s: "手を洗って、ご飯を食べます。", r: "Te o aratte, gohan o tabemasu.", t: "Lavo as mãos e como." },
          { s: "家に帰って、少し休みます。", r: "Ie ni kaette, sukoshi yasumimasu.", t: "Volto para casa e descanso um pouco." },
          { s: "友達を呼んで、一緒に遊びました。", r: "Tomodachi o yonde, issho ni asobimashita.", t: "Chamei um amigo e nos divertimos juntos." },
          { s: "電気を消して、寝ました。", r: "Denki o keshite, nemashita.", t: "Apaguei a luz e dormi." }
        ]
      },
      { title: "Contadores: 〜匹, 〜冊, 〜台, 〜個, 〜杯, 〜回",
        explain: "Além de 〜つ, 〜人, 〜枚 e 〜本, usam-se: 〜匹 (ひき) para animais pequenos, 〜冊 (さつ) para livros e cadernos, 〜台 (だい) para máquinas e veículos, 〜個 (こ) para objetos pequenos, 〜杯 (はい) para copos e xícaras cheios, 〜回 (かい) para vezes. Há mudanças de som com 1, 3, 6, 8 e 10: いっぴき, さんびき, ろっぴき, はっぴき, じゅっぴき; いっさつ, はっさつ; いっこ, ろっこ; いっぱい, さんばい; いっかい. A frequência se diz [período] に [número]回: 一週間に二回. Erro típico: colocar o contador antes do substantivo sem の (✗三匹猫) — diga 猫が三匹います ou 三匹の猫.",
        examples: [
          { s: "家に猫が三匹います。", r: "Ie ni neko ga san-biki imasu.", t: "Há três gatos em casa." },
          { s: "本を二冊借りました。", r: "Hon o ni-satsu karimashita.", t: "Peguei dois livros emprestados." },
          { s: "コーヒーを一杯飲みませんか。", r: "Kōhī o ippai nomimasen ka.", t: "Não quer tomar uma xícara de café?" },
          { s: "一週間に二回、日本語を勉強します。", r: "Isshūkan ni ni-kai, nihongo o benkyō shimasu.", t: "Estudo japonês duas vezes por semana." }
        ]
      }
    ],
    phrases: [
      { s: "ちょっと待ってください。", r: "Chotto matte kudasai.", t: "Espere um pouquinho, por favor." },
      { s: "もう一度言ってください。", r: "Mō ichido itte kudasai.", t: "Diga mais uma vez, por favor." },
      { s: "どこに住んでいますか。", r: "Doko ni sunde imasu ka.", t: "Onde você mora?" },
      { s: "お先に失礼します。", r: "O-saki ni shitsurei shimasu.", t: "Com licença, vou indo na frente. (ao sair do trabalho)" },
      { s: "お疲れ様でした。", r: "O-tsukaresama deshita.", t: "Bom trabalho. / Obrigado pelo esforço." },
      { s: "ただいま。", r: "Tadaima.", t: "Cheguei! (ao voltar para casa)" }
    ],
    quiz: [
      { q: "Qual é a forma て de 「帰る」?", options: ["帰て", "帰りて", "帰って", "帰んで"], a: 2, why: "帰る é do grupo 1, apesar de terminar em -eru: 帰って." },
      { q: "Qual é a forma て de 「呼ぶ」?", options: ["呼んで", "呼って", "呼いて", "呼して"], a: 0, why: "Verbos em む・ぶ・ぬ fazem んで." },
      { q: "Qual é a forma て de 「行く」?", options: ["行いて", "行って", "行んで", "行きて"], a: 1, why: "行く é exceção entre os verbos em く: 行って." },
      { q: "Qual contador se usa para livros?", options: ["〜匹", "〜台", "〜杯", "〜冊"], a: 3, why: "〜冊 (さつ) conta livros e cadernos." },
      { q: "Como se lê 「三匹」?", options: ["さんひき", "さんぴき", "さんびき", "みっぴき"], a: 2, why: "Com 3, ひき vira びき: さんびき." },
      { q: "Complete: 一週間___二回、勉強します。", options: ["に", "で", "を", "が"], a: 0, why: "Frequência: [período] に [número]回." }
    ]
  }
);
