window.COURSE_DATA = window.COURSE_DATA || {};
window.COURSE_DATA.ja = window.COURSE_DATA.ja || {};
window.COURSE_DATA.ja.B1 = {
  title: "Intermediário (JLPT N3)",
  goal: "Ao terminar, você consegue narrar acontecimentos com voz passiva e causativa, falar de planos e hábitos, relatar o que ouviu ou supõe e alternar entre fala casual e educada, inclusive no trabalho.",
  units: [
    {
      id: "ja-b1-1",
      title: "Voz passiva: o que fizeram comigo",
      desc: "Contar o que lhe aconteceu com a forma passiva, incluindo a passiva de incômodo.",
      vocab: [
        { w: "叱る", k: "しかる", r: "shikaru", t: "repreender, dar bronca", ex: "子供のころ、よく母に叱られました。", exr: "Kodomo no koro, yoku haha ni shikararemashita.", ext: "Quando criança, eu levava muita bronca da minha mãe." },
        { w: "褒める", k: "ほめる", r: "homeru", t: "elogiar", ex: "先生に作文を褒められました。", exr: "Sensei ni sakubun o homeraremashita.", ext: "O professor elogiou minha redação." },
        { w: "盗む", k: "ぬすむ", r: "nusumu", t: "roubar, furtar", ex: "電車の中で財布を盗まれました。", exr: "Densha no naka de saifu o nusumaremashita.", ext: "Roubaram minha carteira no trem." },
        { w: "踏む", k: "ふむ", r: "fumu", t: "pisar", ex: "満員電車で足を踏まれました。", exr: "Man'in densha de ashi o fumaremashita.", ext: "Pisaram no meu pé no trem lotado." },
        { w: "壊す", k: "こわす", r: "kowasu", t: "quebrar (algo)", ex: "弟にカメラを壊されました。", exr: "Otōto ni kamera o kowasaremashita.", ext: "Meu irmão mais novo quebrou minha câmera." },
        { w: "頼む", k: "たのむ", r: "tanomu", t: "pedir (um favor)", ex: "友達に引っ越しの手伝いを頼まれました。", exr: "Tomodachi ni hikkoshi no tetsudai o tanomaremashita.", ext: "Um amigo me pediu ajuda com a mudança." },
        { w: "誘う", k: "さそう", r: "sasou", t: "convidar, chamar", ex: "先輩に食事に誘われました。", exr: "Senpai ni shokuji ni sasowaremashita.", ext: "Meu veterano me convidou para comer." },
        { w: "笑う", k: "わらう", r: "warau", t: "rir", ex: "変な日本語を話して、みんなに笑われました。", exr: "Hen na nihongo o hanashite, minna ni warawaremashita.", ext: "Falei um japonês estranho e todos riram de mim." },
        { w: "泥棒", k: "どろぼう", r: "dorobō", t: "ladrão", ex: "留守の間に泥棒に入られました。", exr: "Rusu no aida ni dorobō ni hairaremashita.", ext: "Um ladrão entrou em casa enquanto eu estava fora." },
        { w: "上司", k: "じょうし", r: "jōshi", t: "chefe, superior", ex: "上司に呼ばれて、会議室へ行きました。", exr: "Jōshi ni yobarete, kaigishitsu e ikimashita.", ext: "Fui chamado pelo chefe e fui à sala de reuniões." },
        { w: "部下", k: "ぶか", r: "buka", t: "subordinado", ex: "田中さんは部下に信頼されています。", exr: "Tanaka-san wa buka ni shinrai sarete imasu.", ext: "O Sr. Tanaka tem a confiança dos subordinados." },
        { w: "迷惑", k: "めいわく", r: "meiwaku", t: "incômodo, transtorno", ex: "夜遅く電話をかけるのは迷惑です。", exr: "Yoru osoku denwa o kakeru no wa meiwaku desu.", ext: "Telefonar tarde da noite é um incômodo." },
        { w: "経験", k: "けいけん", r: "keiken", t: "experiência", ex: "海外で働いた経験があります。", exr: "Kaigai de hataraita keiken ga arimasu.", ext: "Tenho experiência de trabalho no exterior." },
        { w: "失敗", k: "しっぱい", r: "shippai", t: "fracasso, erro", ex: "失敗を恐れないで、挑戦してください。", exr: "Shippai o osorenaide, chōsen shite kudasai.", ext: "Não tenha medo de errar; tente." }
      ],
      grammar: [
        { title: "Passiva direta: 〜れる / 〜られる",
          explain: "A passiva coloca como sujeito quem sofre a ação; quem pratica é marcado por に. Grupo 1: a vogal final u vira a + れる (叱る→叱られる, 読む→読まれる, 言う→言われる). Grupo 2: る → られる (褒める→褒められる). Irregulares: する→される, 来る→こられる. O resultado se conjuga como verbo do grupo 2. Em japonês a passiva é muito usada para manter o ponto de vista de quem fala. Erro típico: confundir com a potencial do grupo 2 (食べられる serve para as duas — o contexto decide) e marcar o agente com を.",
          examples: [
            { s: "私は先生に褒められました。", r: "Watashi wa sensei ni homeraremashita.", t: "Fui elogiado pelo professor." },
            { s: "田中さんは部長に呼ばれました。", r: "Tanaka-san wa buchō ni yobaremashita.", t: "O Sr. Tanaka foi chamado pelo gerente." },
            { s: "この本は世界中で読まれています。", r: "Kono hon wa sekaijū de yomarete imasu.", t: "Este livro é lido no mundo inteiro." },
            { s: "このお寺は三百年前に建てられました。", r: "Kono o-tera wa sanbyakunen mae ni tateraremashita.", t: "Este templo foi construído há trezentos anos." }
          ]
        },
        { title: "Passiva de incômodo (迷惑の受身)",
          explain: "O japonês usa a passiva para mostrar que a ação de outra pessoa prejudicou ou incomodou quem fala — algo sem equivalente direto em português. Quando algo que é meu sofre a ação, eu sou o sujeito e a coisa continua com を: 私は財布を盗まれた ('fui roubado em minha carteira'). Funciona até com verbos intransitivos: 雨に降られた (a chuva caiu 'em mim'), 子供に泣かれた. Erro típico de brasileiros: traduzir literalmente ✗ 私の財布が盗まれました — gramaticalmente possível, mas soa impessoal e menos natural.",
          examples: [
            { s: "電車で隣の人に足を踏まれました。", r: "Densha de tonari no hito ni ashi o fumaremashita.", t: "No trem, a pessoa ao lado pisou no meu pé." },
            { s: "帰る途中で雨に降られました。", r: "Kaeru tochū de ame ni furaremashita.", t: "Peguei chuva no caminho de volta." },
            { s: "夜中に赤ちゃんに泣かれて、眠れませんでした。", r: "Yonaka ni akachan ni nakarete, nemuremasen deshita.", t: "O bebê chorou de madrugada e não consegui dormir." },
            { s: "母に日記を読まれました。", r: "Haha ni nikki o yomaremashita.", t: "Minha mãe leu meu diário (e isso me incomodou)." }
          ]
        }
      ],
      phrases: [
        { s: "ご迷惑をおかけして、すみません。", r: "Go-meiwaku o okake shite, sumimasen.", t: "Desculpe pelo transtorno." },
        { s: "誰に言われたんですか。", r: "Dare ni iwareta n desu ka.", t: "Quem foi que lhe disse isso?" },
        { s: "いい経験になりました。", r: "Ii keiken ni narimashita.", t: "Foi uma boa experiência." },
        { s: "雨に降られて、大変でした。", r: "Ame ni furarete, taihen deshita.", t: "Peguei chuva e foi um sufoco." },
        { s: "失敗しても大丈夫ですよ。", r: "Shippai shite mo daijōbu desu yo.", t: "Tudo bem se você errar." },
        { s: "褒められると、やる気が出ます。", r: "Homerareru to, yaruki ga demasu.", t: "Quando sou elogiado, fico motivado." }
      ],
      quiz: [
        { q: "Qual é a forma passiva de 「言う」?", options: ["言える", "言われる", "言わせる", "言いられる"], a: 1, why: "Grupo 1: う → わ + れる = 言われる." },
        { q: "Complete: 私は母___叱られました。", options: ["を", "が", "で", "に"], a: 3, why: "Na passiva, quem pratica a ação é marcado por に." },
        { q: "Qual frase expressa naturalmente 'Roubaram minha bicicleta'?", options: ["私は自転車を盗まれました。", "私は自転車に盗みました。", "自転車は私を盗まれました。", "私が自転車を盗みました。"], a: 0, why: "Passiva de incômodo: a vítima é o sujeito e o objeto mantém を." },
        { q: "Qual é a forma passiva de 「する」?", options: ["させる", "できる", "される", "しられる"], a: 2, why: "する é irregular: される." },
        { q: "O que significa 「雨に降られました」?", options: ["Fiz chover.", "Peguei chuva (e foi ruim para mim).", "Parou de chover.", "Parece que vai chover."], a: 1, why: "Passiva de incômodo com verbo intransitivo." },
        { q: "O que significa 「褒める」?", options: ["repreender", "pisar", "roubar", "elogiar"], a: 3, why: "褒める (ほめる) = elogiar." }
      ]
    },
    {
      id: "ja-b1-2",
      title: "Causativa: mandar e deixar fazer",
      desc: "Dizer que alguém obriga ou permite algo e pedir permissão com 〜させてください.",
      vocab: [
        { w: "習う", k: "ならう", r: "narau", t: "aprender (com alguém)", ex: "子供のとき、ピアノを習っていました。", exr: "Kodomo no toki, piano o naratte imashita.", ext: "Quando criança, eu fazia aula de piano." },
        { w: "通う", k: "かよう", r: "kayou", t: "frequentar", ex: "週に二回、英会話教室に通っています。", exr: "Shū ni nikai, eikaiwa kyōshitsu ni kayotte imasu.", ext: "Frequento aulas de conversação em inglês duas vezes por semana." },
        { w: "育てる", k: "そだてる", r: "sodateru", t: "criar, educar", ex: "祖母は五人の子供を育てました。", exr: "Sobo wa gonin no kodomo o sodatemashita.", ext: "Minha avó criou cinco filhos." },
        { w: "掃除", k: "そうじ", r: "sōji", t: "limpeza, faxina", ex: "母は私に部屋を掃除させました。", exr: "Haha wa watashi ni heya o sōji sasemashita.", ext: "Minha mãe me fez limpar o quarto." },
        { w: "洗濯", k: "せんたく", r: "sentaku", t: "lavagem de roupa", ex: "天気がいいので、洗濯をしました。", exr: "Tenki ga ii node, sentaku o shimashita.", ext: "Como o tempo está bom, lavei roupa." },
        { w: "片付ける", k: "かたづける", r: "katazukeru", t: "arrumar, guardar", ex: "遊んだ後で、子供におもちゃを片付けさせます。", exr: "Asonda ato de, kodomo ni omocha o katazukesasemasu.", ext: "Depois de brincar, faço as crianças guardarem os brinquedos." },
        { w: "宿題", k: "しゅくだい", r: "shukudai", t: "lição de casa", ex: "先生は学生に毎日宿題を出します。", exr: "Sensei wa gakusei ni mainichi shukudai o dashimasu.", ext: "O professor passa lição de casa todos os dias." },
        { w: "練習", k: "れんしゅう", r: "renshū", t: "treino, prática", ex: "コーチは選手に毎日練習させます。", exr: "Kōchi wa senshu ni mainichi renshū sasemasu.", ext: "O técnico faz os atletas treinarem todos os dias." },
        { w: "親", k: "おや", r: "oya", t: "pais (pai ou mãe)", ex: "親に留学を反対されました。", exr: "Oya ni ryūgaku o hantai saremashita.", ext: "Meus pais foram contra o meu intercâmbio." },
        { w: "息子", k: "むすこ", r: "musuko", t: "filho", ex: "息子を買い物に行かせました。", exr: "Musuko o kaimono ni ikasemashita.", ext: "Mandei meu filho ir às compras." },
        { w: "娘", k: "むすめ", r: "musume", t: "filha", ex: "娘には好きな道を選ばせたいです。", exr: "Musume ni wa suki na michi o erabasetai desu.", ext: "Quero deixar minha filha escolher o caminho que quiser." },
        { w: "許す", k: "ゆるす", r: "yurusu", t: "permitir; perdoar", ex: "父は一人暮らしを許してくれませんでした。", exr: "Chichi wa hitorigurashi o yurushite kuremasen deshita.", ext: "Meu pai não me permitiu morar sozinho." },
        { w: "厳しい", k: "きびしい", r: "kibishii", t: "rigoroso, severo", ex: "高校の先生はとても厳しかったです。", exr: "Kōkō no sensei wa totemo kibishikatta desu.", ext: "O professor do ensino médio era muito rigoroso." },
        { w: "自由", k: "じゆう", r: "jiyū", t: "liberdade; livre", ex: "子供を公園で自由に遊ばせています。", exr: "Kodomo o kōen de jiyū ni asobasete imasu.", ext: "Deixo as crianças brincarem livremente no parque." }
      ],
      grammar: [
        { title: "Causativa: 〜せる / 〜させる",
          explain: "A causativa indica que alguém faz (obriga) ou deixa (permite) outra pessoa fazer algo; o contexto decide o sentido. Grupo 1: a vogal final u vira a + せる (行く→行かせる, 飲む→飲ませる, 買う→買わせる). Grupo 2: る → させる (食べる→食べさせる). Irregulares: する→させる, 来る→こさせる. Com verbo intransitivo, quem executa leva を (子供を行かせる); com verbo transitivo, leva に, porque を já marca o objeto (子供に野菜を食べさせる). Erro típico: usar a causativa em relação a superiores — soa arrogante.",
          examples: [
            { s: "母は弟に野菜を食べさせました。", r: "Haha wa otōto ni yasai o tabesasemashita.", t: "Minha mãe fez meu irmão mais novo comer verduras." },
            { s: "部長は田中さんを出張に行かせました。", r: "Buchō wa Tanaka-san o shutchō ni ikasemashita.", t: "O gerente mandou o Sr. Tanaka viajar a trabalho." },
            { s: "先生は学生に作文を書かせました。", r: "Sensei wa gakusei ni sakubun o kakasemashita.", t: "O professor fez os alunos escreverem uma redação." },
            { s: "父は私に好きなことをさせてくれました。", r: "Chichi wa watashi ni suki na koto o sasete kuremashita.", t: "Meu pai me deixou fazer o que eu gostava." }
          ]
        },
        { title: "Pedir permissão: 〜させてください / 〜させていただけませんか",
          explain: "A forma て da causativa + ください é uma maneira educada de pedir licença para fazer algo: 'deixe-me fazer'. Mais formal ainda é 〜させていただけませんか ('será que eu poderia...?'), muito usado no trabalho. 〜させてもらう/〜させていただく indica que você faz algo com a permissão ou por benefício de alguém e é extremamente comum em linguagem de negócios. Erro típico: confundir com 〜てください — 待ってください é 'espere'; 待たせてください é 'deixe-me esperar'.",
          examples: [
            { s: "少し考えさせてください。", r: "Sukoshi kangaesasete kudasai.", t: "Deixe-me pensar um pouco." },
            { s: "明日、休ませていただけませんか。", r: "Ashita, yasumasete itadakemasen ka.", t: "Será que eu poderia faltar amanhã?" },
            { s: "その仕事は私にやらせてください。", r: "Sono shigoto wa watashi ni yarasete kudasai.", t: "Deixe esse trabalho comigo." },
            { s: "ここで写真を撮らせてもらいました。", r: "Koko de shashin o torasete moraimashita.", t: "Me deixaram tirar fotos aqui." }
          ]
        }
      ],
      phrases: [
        { s: "お待たせしました。", r: "O-matase shimashita.", t: "Desculpe a espera." },
        { s: "今日は早く帰らせていただけませんか。", r: "Kyō wa hayaku kaerasete itadakemasen ka.", t: "Será que eu poderia ir embora mais cedo hoje?" },
        { s: "私にやらせてください。", r: "Watashi ni yarasete kudasai.", t: "Deixe que eu faço." },
        { s: "ここは私に払わせてください。", r: "Koko wa watashi ni harawasete kudasai.", t: "Deixe que eu pago esta." },
        { s: "子供のころ、何を習っていましたか。", r: "Kodomo no koro, nani o naratte imashita ka.", t: "O que você aprendia quando criança?" },
        { s: "ご両親は厳しかったですか。", r: "Go-ryōshin wa kibishikatta desu ka.", t: "Seus pais eram rigorosos?" }
      ],
      quiz: [
        { q: "Qual é a forma causativa de 「飲む」?", options: ["飲ませる", "飲まれる", "飲める", "飲みさせる"], a: 0, why: "Grupo 1: む → ま + せる = 飲ませる." },
        { q: "Qual é a forma causativa de 「食べる」?", options: ["食べらせる", "食べせる", "食べさせる", "食べられる"], a: 2, why: "Grupo 2: る → させる." },
        { q: "Complete: 母は弟___野菜を食べさせました。", options: ["を", "に", "が", "で"], a: 1, why: "Com verbo transitivo, quem executa a ação leva に." },
        { q: "O que significa 「少し考えさせてください」?", options: ["Pense um pouco, por favor.", "Fui obrigado a pensar.", "Não me faça pensar.", "Deixe-me pensar um pouco."], a: 3, why: "〜させてください = peço permissão para eu fazer." },
        { q: "Qual é a forma causativa de 「来る」?", options: ["きさせる", "こさせる", "くらせる", "こられる"], a: 1, why: "来る é irregular: こさせる." },
        { q: "O que significa 「許す」?", options: ["permitir, perdoar", "criar, educar", "frequentar", "arrumar"], a: 0, why: "許す (ゆるす) = permitir; perdoar." }
      ]
    },
    {
      id: "ja-b1-3",
      title: "Planos, intenções e futuro",
      desc: "Falar de decisões e projetos com a forma volitiva, 〜つもり e 〜予定.",
      vocab: [
        { w: "予定", k: "よてい", r: "yotei", t: "plano, programação", ex: "来月、国へ帰る予定です。", exr: "Raigetsu, kuni e kaeru yotei desu.", ext: "Está programado eu voltar ao meu país no mês que vem." },
        { w: "計画", k: "けいかく", r: "keikaku", t: "plano, projeto", ex: "夏休みの旅行の計画を立てましょう。", exr: "Natsuyasumi no ryokō no keikaku o tatemashō.", ext: "Vamos fazer o plano da viagem das férias de verão." },
        { w: "決める", k: "きめる", r: "kimeru", t: "decidir", ex: "進学するかどうか、まだ決めていません。", exr: "Shingaku suru ka dō ka, mada kimete imasen.", ext: "Ainda não decidi se vou continuar os estudos." },
        { w: "将来", k: "しょうらい", r: "shōrai", t: "futuro (pessoal)", ex: "将来、自分の店を持ちたいです。", exr: "Shōrai, jibun no mise o mochitai desu.", ext: "No futuro, quero ter minha própria loja." },
        { w: "夢", k: "ゆめ", r: "yume", t: "sonho", ex: "私の夢は通訳になることです。", exr: "Watashi no yume wa tsūyaku ni naru koto desu.", ext: "Meu sonho é ser intérprete." },
        { w: "目標", k: "もくひょう", r: "mokuhyō", t: "meta, objetivo", ex: "今年の目標は試験に合格することです。", exr: "Kotoshi no mokuhyō wa shiken ni gōkaku suru koto desu.", ext: "A meta deste ano é passar na prova." },
        { w: "留学", k: "りゅうがく", r: "ryūgaku", t: "intercâmbio, estudo no exterior", ex: "来年、日本に留学しようと思っています。", exr: "Rainen, Nihon ni ryūgaku shiyō to omotte imasu.", ext: "Estou pensando em fazer intercâmbio no Japão no ano que vem." },
        { w: "卒業", k: "そつぎょう", r: "sotsugyō", t: "formatura", ex: "大学を卒業したら、働くつもりです。", exr: "Daigaku o sotsugyō shitara, hataraku tsumori desu.", ext: "Pretendo trabalhar depois de me formar na universidade." },
        { w: "就職", k: "しゅうしょく", r: "shūshoku", t: "conseguir emprego", ex: "兄は銀行に就職しました。", exr: "Ani wa ginkō ni shūshoku shimashita.", ext: "Meu irmão mais velho conseguiu emprego num banco." },
        { w: "貯金", k: "ちょきん", r: "chokin", t: "poupança, economias", ex: "車を買うために貯金しています。", exr: "Kuruma o kau tame ni chokin shite imasu.", ext: "Estou juntando dinheiro para comprar um carro." },
        { w: "引っ越す", k: "ひっこす", r: "hikkosu", t: "mudar-se (de casa)", ex: "来月、新しいアパートに引っ越すつもりです。", exr: "Raigetsu, atarashii apāto ni hikkosu tsumori desu.", ext: "Pretendo me mudar para um apartamento novo no mês que vem." },
        { w: "始める", k: "はじめる", r: "hajimeru", t: "começar (algo)", ex: "来月からダイエットを始めよう。", exr: "Raigetsu kara daietto o hajimeyō.", ext: "Vou começar a dieta no mês que vem." },
        { w: "続ける", k: "つづける", r: "tsuzukeru", t: "continuar", ex: "日本語の勉強を続けるつもりです。", exr: "Nihongo no benkyō o tsuzukeru tsumori desu.", ext: "Pretendo continuar estudando japonês." },
        { w: "辞める", k: "やめる", r: "yameru", t: "largar, pedir demissão", ex: "今の会社を辞めようかと考えています。", exr: "Ima no kaisha o yameyō ka to kangaete imasu.", ext: "Estou pensando se largo a empresa atual." }
      ],
      grammar: [
        { title: "Forma volitiva e 〜ようと思う",
          explain: "A forma volitiva é o equivalente simples de 〜ましょう: 'vamos...' ou 'vou...'. Grupo 1: a vogal final u vira ō (行く→行こう, 飲む→飲もう, 買う→買おう). Grupo 2: る → よう (食べる→食べよう). Irregulares: する→しよう, 来る→こよう. Sozinha, convida ou anuncia uma decisão em fala casual. Com と思う expressa uma intenção: 〜ようと思います é uma decisão do momento; 〜ようと思っています é algo que você já vem pensando. Erro típico: usar forma de dicionário + と思う para intenção própria (行くと思います soa como previsão sobre outra pessoa).",
          examples: [
            { s: "疲れたね。少し休もう。", r: "Tsukareta ne. Sukoshi yasumō.", t: "Cansamos, né? Vamos descansar um pouco." },
            { s: "今晩は早く寝ようと思います。", r: "Konban wa hayaku neyō to omoimasu.", t: "Acho que vou dormir cedo hoje à noite." },
            { s: "来年、車を買おうと思っています。", r: "Rainen, kuruma o kaō to omotte imasu.", t: "Estou pensando em comprar um carro no ano que vem." },
            { s: "一緒に映画を見に行こうよ。", r: "Issho ni eiga o mi ni ikō yo.", t: "Vamos ver um filme juntos!" }
          ]
        },
        { title: "〜つもりです e 〜予定です",
          explain: "Forma de dicionário (ou forma ない) + つもりです indica intenção firme e pessoal: 'pretendo'. Para a intenção de não fazer, use 〜ないつもりです; 〜つもりはありません é uma negação mais enfática. Forma de dicionário + 予定です indica algo já agendado ou combinado, com tom mais objetivo, e também aceita substantivo + の (出張の予定です). Erro típico: usar つもり para falar dos planos de um superior, ou para decisões tomadas na hora (nesse caso, use a volitiva + と思います).",
          examples: [
            { s: "夏休みに国へ帰るつもりです。", r: "Natsuyasumi ni kuni e kaeru tsumori desu.", t: "Pretendo voltar ao meu país nas férias de verão." },
            { s: "もうお酒は飲まないつもりです。", r: "Mō o-sake wa nomanai tsumori desu.", t: "Pretendo não beber mais álcool." },
            { s: "飛行機は午後三時に着く予定です。", r: "Hikōki wa gogo sanji ni tsuku yotei desu.", t: "O avião está previsto para chegar às três da tarde." },
            { s: "会社を辞めるつもりはありません。", r: "Kaisha o yameru tsumori wa arimasen.", t: "Não tenho a menor intenção de sair da empresa." }
          ]
        }
      ],
      phrases: [
        { s: "将来、何になりたいですか。", r: "Shōrai, nani ni naritai desu ka.", t: "O que você quer ser no futuro?" },
        { s: "週末は何をするつもりですか。", r: "Shūmatsu wa nani o suru tsumori desu ka.", t: "O que você pretende fazer no fim de semana?" },
        { s: "そろそろ帰ろうか。", r: "Sorosoro kaerō ka.", t: "Vamos indo embora?" },
        { s: "一緒に頑張ろう。", r: "Issho ni ganbarō.", t: "Vamos nos esforçar juntos." },
        { s: "まだ決めていません。", r: "Mada kimete imasen.", t: "Ainda não decidi." },
        { s: "夢がかなうといいですね。", r: "Yume ga kanau to ii desu ne.", t: "Tomara que seu sonho se realize." }
      ],
      quiz: [
        { q: "Qual é a forma volitiva de 「行く」?", options: ["行くよう", "行こう", "行かう", "行きよう"], a: 1, why: "Grupo 1: く → こう." },
        { q: "Qual é a forma volitiva de 「食べる」?", options: ["食べろう", "食べおう", "食べよう", "食べこう"], a: 2, why: "Grupo 2: る → よう." },
        { q: "Complete: 来年、日本に留学___と思っています。", options: ["しよう", "しろう", "します", "して"], a: 0, why: "Intenção própria: forma volitiva + と思っています." },
        { q: "Complete: 夏休みに国へ___つもりです。", options: ["帰って", "帰り", "帰ろう", "帰る"], a: 3, why: "つもり vem depois da forma de dicionário." },
        { q: "Qual frase indica algo já agendado, de modo objetivo?", options: ["三時に着こう。", "三時に着く予定です。", "三時に着きたいです。", "三時に着こうと思う。"], a: 1, why: "〜予定です indica programação definida." },
        { q: "O que significa 「貯金」?", options: ["formatura", "meta", "poupança", "emprego"], a: 2, why: "貯金 (ちょきん) = poupança, economias." }
      ]
    },
    {
      id: "ja-b1-4",
      title: "Hábitos, saúde e condições",
      desc: "Condicionais com 〜ば e 〜なら, e mudanças de hábito com 〜ようにする/〜ようになる.",
      vocab: [
        { w: "健康", k: "けんこう", r: "kenkō", t: "saúde", ex: "健康のために、毎日歩くようにしています。", exr: "Kenkō no tame ni, mainichi aruku yō ni shite imasu.", ext: "Pela saúde, procuro caminhar todos os dias." },
        { w: "習慣", k: "しゅうかん", r: "shūkan", t: "hábito, costume", ex: "早寝早起きはいい習慣です。", exr: "Hayane hayaoki wa ii shūkan desu.", ext: "Dormir e acordar cedo é um bom hábito." },
        { w: "野菜", k: "やさい", r: "yasai", t: "verduras, legumes", ex: "野菜をたくさん食べれば、体にいいですよ。", exr: "Yasai o takusan tabereba, karada ni ii desu yo.", ext: "Se comer bastante verdura, faz bem ao corpo." },
        { w: "気をつける", k: "きをつける", r: "ki o tsukeru", t: "tomar cuidado", ex: "風邪をひかないように気をつけてください。", exr: "Kaze o hikanai yō ni ki o tsukete kudasai.", ext: "Tome cuidado para não pegar um resfriado." },
        { w: "慣れる", k: "なれる", r: "nareru", t: "acostumar-se", ex: "日本の生活にもう慣れましたか。", exr: "Nihon no seikatsu ni mō naremashita ka.", ext: "Já se acostumou com a vida no Japão?" },
        { w: "太る", k: "ふとる", r: "futoru", t: "engordar", ex: "甘い物を食べすぎて、太ってしまいました。", exr: "Amai mono o tabesugite, futotte shimaimashita.", ext: "Comi doce demais e acabei engordando." },
        { w: "痩せる", k: "やせる", r: "yaseru", t: "emagrecer", ex: "毎日走れば、痩せますよ。", exr: "Mainichi hashireba, yasemasu yo.", ext: "Se correr todos os dias, você emagrece." },
        { w: "増える", k: "ふえる", r: "fueru", t: "aumentar", ex: "この町は外国人の観光客が増えました。", exr: "Kono machi wa gaikokujin no kankōkyaku ga fuemashita.", ext: "Nesta cidade aumentaram os turistas estrangeiros." },
        { w: "減る", k: "へる", r: "heru", t: "diminuir", ex: "最近、体重が三キロ減りました。", exr: "Saikin, taijū ga san-kiro herimashita.", ext: "Recentemente meu peso diminuiu três quilos." },
        { w: "無理", k: "むり", r: "muri", t: "impossível; esforço excessivo", ex: "疲れているなら、無理をしないでください。", exr: "Tsukarete iru nara, muri o shinaide kudasai.", ext: "Se está cansado, não se force." },
        { w: "必要", k: "ひつよう", r: "hitsuyō", t: "necessário", ex: "外国へ行くなら、パスポートが必要です。", exr: "Gaikoku e iku nara, pasupōto ga hitsuyō desu.", ext: "Se vai ao exterior, é necessário passaporte." },
        { w: "努力", k: "どりょく", r: "doryoku", t: "esforço", ex: "努力すれば、きっと合格できます。", exr: "Doryoku sureba, kitto gōkaku dekimasu.", ext: "Se você se esforçar, com certeza consegue passar." },
        { w: "上達", k: "じょうたつ", r: "jōtatsu", t: "progresso, aperfeiçoamento", ex: "日本人の友達ができて、会話が上達しました。", exr: "Nihonjin no tomodachi ga dekite, kaiwa ga jōtatsu shimashita.", ext: "Fiz amigos japoneses e minha conversação progrediu." },
        { w: "睡眠", k: "すいみん", r: "suimin", t: "sono", ex: "最近、睡眠が足りていません。", exr: "Saikin, suimin ga tarite imasen.", ext: "Ultimamente não tenho dormido o suficiente." }
      ],
      grammar: [
        { title: "Condicionais 〜ば e 〜なら",
          explain: "A forma ば expressa uma condição geral ou hipotética: 'se A, então B'. Verbos: a vogal final u vira e + ば (行く→行けば, 食べる→食べれば, する→すれば, 来る→くれば). Adjetivos い: い → ければ (安ければ; いい→よければ). Negativo: 〜なければ. Já なら vem depois da forma simples ou do substantivo e retoma algo que o outro disse ou uma suposição, para dar conselho ou opinião: 'se é o caso de...'. Erro típico: usar ば para conselhos baseados no que o interlocutor acabou de dizer (prefira なら), ou conjugar ✗ 安いば.",
          examples: [
            { s: "この薬を飲めば、治りますよ。", r: "Kono kusuri o nomeba, naorimasu yo.", t: "Se tomar este remédio, você sara." },
            { s: "安ければ、買います。", r: "Yasukereba, kaimasu.", t: "Se for barato, eu compro." },
            { s: "京都へ行くなら、秋がいいですよ。", r: "Kyōto e iku nara, aki ga ii desu yo.", t: "Se você vai a Quioto, o outono é uma boa época." },
            { s: "急がなければ、間に合いませんよ。", r: "Isoganakereba, maniaimasen yo.", t: "Se não se apressar, não vai dar tempo." }
          ]
        },
        { title: "〜ようにする e 〜ようになる",
          explain: "Forma de dicionário ou forma ない + ようにする significa 'procurar fazer / fazer o possível para' — um esforço consciente; 〜ようにしています indica um hábito que você mantém. 〜ようになる indica mudança gradual de estado ou capacidade: 'passar a...'; é muito usado com a forma potencial (話せるようになった = passei a conseguir falar). Para 'deixar de fazer' usa-se 〜なくなる. Erro típico de brasileiros: usar ようにする para algo que acontece sozinho, ou esquecer a forma potencial em 'consegui aprender a...'.",
          examples: [
            { s: "毎日、野菜を食べるようにしています。", r: "Mainichi, yasai o taberu yō ni shite imasu.", t: "Procuro comer verduras todos os dias." },
            { s: "夜遅く食べないようにしています。", r: "Yoru osoku tabenai yō ni shite imasu.", t: "Procuro não comer tarde da noite." },
            { s: "日本語の新聞が読めるようになりました。", r: "Nihongo no shinbun ga yomeru yō ni narimashita.", t: "Passei a conseguir ler jornal em japonês." },
            { s: "最近、自分で料理をするようになりました。", r: "Saikin, jibun de ryōri o suru yō ni narimashita.", t: "Ultimamente passei a cozinhar eu mesmo." }
          ]
        }
      ],
      phrases: [
        { s: "どうすればいいですか。", r: "Dō sureba ii desu ka.", t: "O que devo fazer?" },
        { s: "無理しないでね。", r: "Muri shinaide ne.", t: "Não se esforce demais, tá?" },
        { s: "体に気をつけてください。", r: "Karada ni ki o tsukete kudasai.", t: "Cuide-se." },
        { s: "時間があれば、ぜひ。", r: "Jikan ga areba, zehi.", t: "Se houver tempo, com certeza." },
        { s: "それなら、電車のほうがいいですよ。", r: "Sore nara, densha no hō ga ii desu yo.", t: "Nesse caso, é melhor ir de trem." },
        { s: "もう日本の生活に慣れました。", r: "Mō Nihon no seikatsu ni naremashita.", t: "Já me acostumei com a vida no Japão." }
      ],
      quiz: [
        { q: "Qual é a forma ば de 「行く」?", options: ["行けば", "行かば", "行きば", "行くば"], a: 0, why: "A vogal final u vira e + ば: 行けば." },
        { q: "Qual é a forma ば de 「安い」?", options: ["安いば", "安くば", "安ければ", "安けば"], a: 2, why: "Adjetivo い: い → ければ." },
        { q: "A: 『来月、京都へ行きます。』 B: 『京都へ行く___、秋がいいですよ。』", options: ["と", "なら", "ば", "ても"], a: 1, why: "なら retoma o que o outro disse para dar um conselho." },
        { q: "Complete: 日本語が話せる___なりました。", options: ["ことを", "ために", "そうに", "ように"], a: 3, why: "〜ようになる = passar a (conseguir) fazer." },
        { q: "O que significa 「野菜を食べるようにしています」?", options: ["Passei a conseguir comer verduras.", "Procuro comer verduras (como hábito).", "Parece que como verduras.", "Fui obrigado a comer verduras."], a: 1, why: "〜ようにしている = esforço habitual." },
        { q: "O que significa 「慣れる」?", options: ["diminuir", "engordar", "acostumar-se", "aumentar"], a: 2, why: "慣れる (なれる) = acostumar-se." }
      ]
    },
    {
      id: "ja-b1-5",
      title: "Aparência, boatos e suposições",
      desc: "Dizer o que parece, o que ouviu dizer e o que supõe com そうだ, らしい, みたい e ようだ.",
      vocab: [
        { w: "噂", k: "うわさ", r: "uwasa", t: "boato, rumor", ex: "噂によると、あの二人は結婚するらしいです。", exr: "Uwasa ni yoru to, ano futari wa kekkon suru rashii desu.", ext: "Segundo os boatos, parece que aqueles dois vão se casar." },
        { w: "様子", k: "ようす", r: "yōsu", t: "aspecto, estado, jeito", ex: "子供は疲れた様子で帰ってきました。", exr: "Kodomo wa tsukareta yōsu de kaette kimashita.", ext: "A criança voltou com ar de cansada." },
        { w: "雰囲気", k: "ふんいき", r: "fun'iki", t: "atmosfera, clima (de um lugar)", ex: "この喫茶店は雰囲気がいいですね。", exr: "Kono kissaten wa fun'iki ga ii desu ne.", ext: "Este café tem um clima agradável, né?" },
        { w: "天気予報", k: "てんきよほう", r: "tenki yohō", t: "previsão do tempo", ex: "天気予報によると、明日は雪が降るそうです。", exr: "Tenki yohō ni yoru to, ashita wa yuki ga furu sō desu.", ext: "Segundo a previsão do tempo, dizem que amanhã vai nevar." },
        { w: "台風", k: "たいふう", r: "taifū", t: "tufão", ex: "台風が近づいているようです。", exr: "Taifū ga chikazuite iru yō desu.", ext: "Parece que um tufão está se aproximando." },
        { w: "地震", k: "じしん", r: "jishin", t: "terremoto", ex: "昨夜、北海道で大きい地震があったそうです。", exr: "Sakuya, Hokkaidō de ōkii jishin ga atta sō desu.", ext: "Dizem que ontem à noite houve um grande terremoto em Hokkaido." },
        { w: "雨", k: "あめ", r: "ame", t: "chuva", ex: "空が暗いですね。雨が降りそうです。", exr: "Sora ga kurai desu ne. Ame ga furisō desu.", ext: "O céu está escuro, né? Parece que vai chover." },
        { w: "曇る", k: "くもる", r: "kumoru", t: "ficar nublado", ex: "午後から曇るらしいですよ。", exr: "Gogo kara kumoru rashii desu yo.", ext: "Parece que vai nublar a partir da tarde." },
        { w: "晴れる", k: "はれる", r: "hareru", t: "fazer sol, abrir o tempo", ex: "明日は晴れるみたいです。", exr: "Ashita wa hareru mitai desu.", ext: "Parece que amanhã vai fazer sol." },
        { w: "嬉しい", k: "うれしい", r: "ureshii", t: "feliz, contente", ex: "彼女は花をもらって、嬉しそうです。", exr: "Kanojo wa hana o moratte, ureshisō desu.", ext: "Ela ganhou flores e parece contente." },
        { w: "悲しい", k: "かなしい", r: "kanashii", t: "triste", ex: "その映画はとても悲しい話だそうです。", exr: "Sono eiga wa totemo kanashii hanashi da sō desu.", ext: "Dizem que esse filme é uma história muito triste." },
        { w: "寂しい", k: "さびしい", r: "sabishii", t: "solitário, com saudade", ex: "友達が帰って、彼は寂しそうでした。", exr: "Tomodachi ga kaette, kare wa sabishisō deshita.", ext: "Os amigos foram embora e ele parecia sozinho." },
        { w: "怖い", k: "こわい", r: "kowai", t: "assustador; ter medo", ex: "あの先生は怖そうですが、実は優しいです。", exr: "Ano sensei wa kowasō desu ga, jitsu wa yasashii desu.", ext: "Aquele professor parece assustador, mas na verdade é gentil." },
        { w: "人気", k: "にんき", r: "ninki", t: "popularidade", ex: "このアニメは海外でも人気があるらしいです。", exr: "Kono anime wa kaigai de mo ninki ga aru rashii desu.", ext: "Parece que este anime é popular também no exterior." }
      ],
      grammar: [
        { title: "Os dois そうだ: aparência e 'ouvi dizer'",
          explain: "Existem dois そうだ com formação e sentido diferentes. Aparência ('parece que', pelo que eu vejo): raiz do verbo (forma ます sem ます) ou adjetivo sem い/な + そう — 降りそう, おいしそう, 元気そう; いい vira よさそう e ない vira なさそう. Informação de terceiros ('dizem que'): forma simples completa + そうだ — 降るそうだ, おいしいそうだ, 元気だそうだ. Erro típico de brasileiros: trocar as duas formas (雨が降りそうです = parece que vai chover; 雨が降るそうです = ouvi dizer que vai chover) e usar そう de aparência com adjetivos evidentes como きれい.",
          examples: [
            { s: "このケーキはおいしそうですね。", r: "Kono kēki wa oishisō desu ne.", t: "Este bolo parece gostoso, né?" },
            { s: "あ、荷物が落ちそうですよ。", r: "A, nimotsu ga ochisō desu yo.", t: "Ei, sua bagagem está quase caindo." },
            { s: "田中さんは来月結婚するそうです。", r: "Tanaka-san wa raigetsu kekkon suru sō desu.", t: "Dizem que o Sr. Tanaka vai se casar no mês que vem." },
            { s: "あの店のラーメンはおいしいそうです。", r: "Ano mise no rāmen wa oishii sō desu.", t: "Dizem que o lámen daquela loja é gostoso." }
          ]
        },
        { title: "〜らしい, 〜みたい e 〜ようだ",
          explain: "Os três expressam suposição. らしい baseia-se em informação externa (o que se ouviu ou leu) e mantém certa distância: 'parece que, pelo que dizem'. ようだ e みたいだ baseiam-se na percepção ou no raciocínio de quem fala; みたい é coloquial e ようだ é mais formal. Também servem para comparar: 夢みたいだ / 夢のようだ ('parece um sonho'). Na formação, みたい e らしい ligam-se direto ao substantivo (学生みたい), enquanto よう pede の (学生のよう) e な após adjetivo な (静かなよう). Erro típico: ✗ 学生のみたい ou ✗ 学生だらしい.",
          examples: [
            { s: "田中さんは会社を辞めるらしいです。", r: "Tanaka-san wa kaisha o yameru rashii desu.", t: "Parece que o Sr. Tanaka vai sair da empresa (pelo que ouvi)." },
            { s: "風邪をひいたみたいです。", r: "Kaze o hiita mitai desu.", t: "Acho que peguei um resfriado." },
            { s: "誰か来たようです。", r: "Dareka kita yō desu.", t: "Parece que chegou alguém." },
            { s: "彼は子供みたいに喜びました。", r: "Kare wa kodomo mitai ni yorokobimashita.", t: "Ele ficou contente como uma criança." }
          ]
        }
      ],
      phrases: [
        { s: "おいしそうですね。", r: "Oishisō desu ne.", t: "Parece gostoso, né?" },
        { s: "お元気そうですね。", r: "O-genki sō desu ne.", t: "Você parece bem." },
        { s: "ニュースで見たんですが、本当だそうです。", r: "Nyūsu de mita n desu ga, hontō da sō desu.", t: "Vi no noticiário; dizem que é verdade." },
        { s: "道に迷ったみたいです。", r: "Michi ni mayotta mitai desu.", t: "Acho que me perdi." },
        { s: "まるで夢みたいです。", r: "Marude yume mitai desu.", t: "Parece até um sonho." },
        { s: "どうやら雨はやんだようです。", r: "Dōyara ame wa yanda yō desu.", t: "Ao que parece, a chuva parou." }
      ],
      quiz: [
        { q: "Qual frase significa 'Ouvi dizer que vai chover'?", options: ["雨が降りそうです。", "雨が降るそうです。", "雨が降りたいです。", "雨が降ろうです。"], a: 1, why: "Forma simples + そうです = informação de terceiros." },
        { q: "Como se diz 'parece bom' (aparência) a partir de いい?", options: ["いそう", "いいそう", "よそう", "よさそう"], a: 3, why: "いい é irregular com そう de aparência: よさそう." },
        { q: "Complete: このケーキは___そうですね。(parece gostoso)", options: ["おいし", "おいしい", "おいしく", "おいしいだ"], a: 0, why: "Aparência: adjetivo い sem o い + そう." },
        { q: "Qual frase está correta?", options: ["彼は学生のみたいです。", "彼は学生だみたいです。", "彼は学生みたいです。", "彼は学生なみたいです。"], a: 2, why: "みたい liga-se diretamente ao substantivo." },
        { q: "Complete: あの人は学生___ようです。", options: ["だ", "の", "な", "に"], a: 1, why: "Substantivo + の + ようだ." },
        { q: "O que significa 「噂」?", options: ["tufão", "previsão", "atmosfera", "boato"], a: 3, why: "噂 (うわさ) = boato, rumor." }
      ]
    },
    {
      id: "ja-b1-6",
      title: "Trabalho: fala casual e fala educada",
      desc: "Vocabulário do escritório, contrações da fala casual e decisões com 〜ことにする/〜ことになる.",
      vocab: [
        { w: "会議", k: "かいぎ", r: "kaigi", t: "reunião", ex: "会議は三時から始まることになっています。", exr: "Kaigi wa sanji kara hajimaru koto ni natte imasu.", ext: "A reunião está marcada para começar às três." },
        { w: "残業", k: "ざんぎょう", r: "zangyō", t: "hora extra", ex: "今日は残業しないことにしました。", exr: "Kyō wa zangyō shinai koto ni shimashita.", ext: "Decidi não fazer hora extra hoje." },
        { w: "給料", k: "きゅうりょう", r: "kyūryō", t: "salário", ex: "来月から給料が上がることになりました。", exr: "Raigetsu kara kyūryō ga agaru koto ni narimashita.", ext: "Ficou decidido que o salário aumenta a partir do mês que vem." },
        { w: "同僚", k: "どうりょう", r: "dōryō", t: "colega de trabalho", ex: "同僚と昼ご飯を食べに行った。", exr: "Dōryō to hirugohan o tabe ni itta.", ext: "Fui almoçar com um colega de trabalho." },
        { w: "出張", k: "しゅっちょう", r: "shutchō", t: "viagem a trabalho", ex: "来週、福岡に出張することになりました。", exr: "Raishū, Fukuoka ni shutchō suru koto ni narimashita.", ext: "Ficou decidido que viajo a trabalho para Fukuoka na semana que vem." },
        { w: "連絡", k: "れんらく", r: "renraku", t: "contato, aviso", ex: "遅れる場合は、必ず連絡してください。", exr: "Okureru baai wa, kanarazu renraku shite kudasai.", ext: "Caso vá se atrasar, avise sem falta." },
        { w: "報告", k: "ほうこく", r: "hōkoku", t: "relatório, informe", ex: "結果を上司に報告しなければなりません。", exr: "Kekka o jōshi ni hōkoku shinakereba narimasen.", ext: "Preciso relatar o resultado ao chefe." },
        { w: "相談", k: "そうだん", r: "sōdan", t: "consulta, pedir conselho", ex: "ちょっと相談したいことがあるんですが。", exr: "Chotto sōdan shitai koto ga aru n desu ga.", ext: "Queria lhe pedir um conselho sobre uma coisa." },
        { w: "締め切り", k: "しめきり", r: "shimekiri", t: "prazo final", ex: "レポートの締め切りは金曜日です。", exr: "Repōto no shimekiri wa kin'yōbi desu.", ext: "O prazo do relatório é sexta-feira." },
        { w: "資料", k: "しりょう", r: "shiryō", t: "material, documentos", ex: "会議の前に資料を読んでおいてください。", exr: "Kaigi no mae ni shiryō o yonde oite kudasai.", ext: "Leia o material antes da reunião, por favor." },
        { w: "名刺", k: "めいし", r: "meishi", t: "cartão de visita", ex: "初めて会った人と名刺を交換します。", exr: "Hajimete atta hito to meishi o kōkan shimasu.", ext: "Trocamos cartões de visita com quem encontramos pela primeira vez." },
        { w: "面接", k: "めんせつ", r: "mensetsu", t: "entrevista (de emprego)", ex: "明日、会社の面接を受けます。", exr: "Ashita, kaisha no mensetsu o ukemasu.", ext: "Amanhã faço uma entrevista numa empresa." },
        { w: "忙しい", k: "いそがしい", r: "isogashii", t: "ocupado, atarefado", ex: "今週は忙しくて、全然休めない。", exr: "Konshū wa isogashikute, zenzen yasumenai.", ext: "Esta semana estou tão ocupado que não consigo descansar nada." },
        { w: "遅刻", k: "ちこく", r: "chikoku", t: "atraso", ex: "電車が遅れて、会社に遅刻しちゃった。", exr: "Densha ga okurete, kaisha ni chikoku shichatta.", ext: "O trem atrasou e acabei chegando atrasado à empresa." }
      ],
      grammar: [
        { title: "Fala casual: forma simples e contrações",
          explain: "Com amigos, família e colegas próximos usa-se a forma simples no fim da frase, e muitas partículas (は, を, が) caem. Há contrações típicas: 〜ている → 〜てる, 〜ておく → 〜とく, 〜てしまう → 〜ちゃう (〜でしまう → 〜じゃう), 〜なければ → 〜なきゃ, 〜のです → 〜んだ. Perguntas se fazem só com entonação ou com の: 行く？／行くの？. Com chefes, clientes e desconhecidos mantém-se です/ます. Erro típico de brasileiros: misturar os dois estilos na mesma conversa ou usar a fala casual com alguém mais velho por se sentir 'íntimo'.",
          examples: [
            { s: "今、何してるの？", r: "Ima, nani shiteru no?", t: "O que você está fazendo agora?" },
            { s: "宿題、忘れちゃった。", r: "Shukudai, wasurechatta.", t: "Esqueci a lição de casa." },
            { s: "もう帰らなきゃ。", r: "Mō kaeranakya.", t: "Já tenho que ir embora." },
            { s: "ビール、買っとくね。", r: "Bīru, kattoku ne.", t: "Vou deixar a cerveja comprada, tá?" }
          ]
        },
        { title: "〜ことにする e 〜ことになる",
          explain: "Forma de dicionário ou forma ない + ことにする indica uma decisão tomada por quem fala: 'decidi fazer'. 〜ことにしている indica uma regra pessoal que se mantém. 〜ことになる indica que algo foi decidido por outros ou pelas circunstâncias: 'ficou decidido que'; é também um jeito modesto de anunciar notícias próprias (結婚することになりました). 〜ことになっている expressa regras e combinados. Erro típico: usar ことにする para decisões da empresa, o que soa como se você mandasse em tudo.",
          examples: [
            { s: "来月、会社を辞めることにしました。", r: "Raigetsu, kaisha o yameru koto ni shimashita.", t: "Decidi sair da empresa no mês que vem." },
            { s: "四月から大阪で働くことになりました。", r: "Shigatsu kara Ōsaka de hataraku koto ni narimashita.", t: "Ficou decidido que vou trabalhar em Osaka a partir de abril." },
            { s: "毎朝、三十分歩くことにしています。", r: "Maiasa, sanjippun aruku koto ni shite imasu.", t: "Tenho como regra caminhar trinta minutos toda manhã." },
            { s: "ここでは靴を脱ぐことになっています。", r: "Koko de wa kutsu o nugu koto ni natte imasu.", t: "Aqui a regra é tirar os sapatos." }
          ]
        }
      ],
      phrases: [
        { s: "お疲れ様でした。", r: "Otsukaresama deshita.", t: "Bom trabalho. (ao fim do expediente)" },
        { s: "お先に失礼します。", r: "O-saki ni shitsurei shimasu.", t: "Com licença, vou saindo antes." },
        { s: "今、ちょっとよろしいですか。", r: "Ima, chotto yoroshii desu ka.", t: "Tem um minutinho agora?" },
        { s: "後で連絡するね。", r: "Ato de renraku suru ne.", t: "Depois eu te aviso, tá?" },
        { s: "かしこまりました。", r: "Kashikomarimashita.", t: "Entendido. (muito educado)" },
        { s: "今、忙しい？", r: "Ima, isogashii?", t: "Tá ocupado agora?" }
      ],
      quiz: [
        { q: "Qual é a contração casual de 「忘れてしまった」?", options: ["忘れてた", "忘れちゃった", "忘れとった", "忘れなきゃ"], a: 1, why: "〜てしまう → 〜ちゃう; passado: 〜ちゃった." },
        { q: "「もう帰らなきゃ」 equivale a:", options: ["もう帰らなければ(ならない)", "もう帰らないで", "もう帰っておく", "もう帰っている"], a: 0, why: "〜なきゃ é a contração de 〜なければ (ならない)." },
        { q: "Complete: 会社の決定で、来月から東京で働く___。", options: ["ことにしました", "ことがあります", "ことになりました", "ことができます"], a: 2, why: "Decisão externa (da empresa): 〜ことになりました." },
        { q: "Complete: 健康のために、たばこをやめる___。(decisão minha)", options: ["ことになっています", "ことがあります", "ことです", "ことにしました"], a: 3, why: "Decisão própria: 〜ことにしました." },
        { q: "Qual expressão se diz ao sair do trabalho antes dos colegas?", options: ["いただきます。", "お先に失礼します。", "お待たせしました。", "お大事に。"], a: 1, why: "お先に失礼します = 'com licença, vou saindo antes'." },
        { q: "O que significa 「締め切り」?", options: ["prazo final", "hora extra", "salário", "entrevista"], a: 0, why: "締め切り (しめきり) = prazo final." }
      ]
    }
  ]
};
