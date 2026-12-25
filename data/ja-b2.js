window.COURSE_DATA = window.COURSE_DATA || {};
window.COURSE_DATA.ja = window.COURSE_DATA.ja || {};
window.COURSE_DATA.ja.B2 = {
  title: "Intermediário avançado (JLPT N2)",
  goal: "Ao terminar, você consegue argumentar com nuances (わけ, はず, もの, こと), usar conectores formais, entender notícias e se comunicar em ambiente profissional com keigo básico.",
  units: [
    {
      id: "ja-b2-1",
      title: "Obrigações: causativa-passiva e 〜べきだ",
      desc: "Dizer que foi obrigado a fazer algo e o que se deve ou não fazer.",
      vocab: [
        { w: "我慢", k: "がまん", r: "gaman", t: "aguentar, ter paciência", ex: "子供のころ、嫌いな物も我慢して食べさせられた。", exr: "Kodomo no koro, kirai na mono mo gaman shite tabesaserareta.", ext: "Quando criança, eu era obrigado a aguentar e comer até o que não gostava." },
        { w: "強制", k: "きょうせい", r: "kyōsei", t: "coerção, obrigatoriedade", ex: "この研修への参加は強制ではありません。", exr: "Kono kenshū e no sanka wa kyōsei dewa arimasen.", ext: "A participação neste treinamento não é obrigatória." },
        { w: "義務", k: "ぎむ", r: "gimu", t: "dever, obrigação", ex: "税金を払うのは国民の義務だ。", exr: "Zeikin o harau no wa kokumin no gimu da.", ext: "Pagar impostos é dever do cidadão." },
        { w: "責任", k: "せきにん", r: "sekinin", t: "responsabilidade", ex: "部下のミスの責任を取らされた。", exr: "Buka no misu no sekinin o torasareta.", ext: "Fui obrigado a assumir a responsabilidade pelo erro do subordinado." },
        { w: "担当", k: "たんとう", r: "tantō", t: "encarregado, responsável por", ex: "新しいプロジェクトを担当させられることになった。", exr: "Atarashii purojekuto o tantō saserareru koto ni natta.", ext: "Acabei sendo encarregado do novo projeto." },
        { w: "命令", k: "めいれい", r: "meirei", t: "ordem", ex: "上司の命令で、休日も働かされた。", exr: "Jōshi no meirei de, kyūjitsu mo hatarakasareta.", ext: "Por ordem do chefe, fui obrigado a trabalhar até no feriado." },
        { w: "従う", k: "したがう", r: "shitagau", t: "obedecer, seguir", ex: "会社の方針には従うべきだ。", exr: "Kaisha no hōshin ni wa shitagau beki da.", ext: "Deve-se seguir a política da empresa." },
        { w: "断る", k: "ことわる", r: "kotowaru", t: "recusar", ex: "断ることができず、幹事をやらされた。", exr: "Kotowaru koto ga dekizu, kanji o yarasareta.", ext: "Não consegui recusar e me fizeram ser o organizador." },
        { w: "謝る", k: "あやまる", r: "ayamaru", t: "pedir desculpas", ex: "悪いと思ったら、すぐに謝るべきだ。", exr: "Warui to omottara, sugu ni ayamaru beki da.", ext: "Se achar que errou, deve pedir desculpas logo." },
        { w: "文句", k: "もんく", r: "monku", t: "reclamação, queixa", ex: "何もしないで文句ばかり言うべきではない。", exr: "Nani mo shinaide monku bakari iu beki dewa nai.", ext: "Não se deve só reclamar sem fazer nada." },
        { w: "不満", k: "ふまん", r: "fuman", t: "insatisfação", ex: "毎日残業をさせられて、社員は不満を持っている。", exr: "Mainichi zangyō o saserarete, shain wa fuman o motte iru.", ext: "Obrigados a fazer hora extra todo dia, os funcionários estão insatisfeitos." },
        { w: "飲み会", k: "のみかい", r: "nomikai", t: "confraternização com bebidas", ex: "飲み会でカラオケを歌わされた。", exr: "Nomikai de karaoke o utawasareta.", ext: "Na confraternização me fizeram cantar no karaokê." },
        { w: "新入社員", k: "しんにゅうしゃいん", r: "shinnyū shain", t: "funcionário recém-contratado", ex: "新入社員は一か月の研修を受けさせられる。", exr: "Shinnyū shain wa ikkagetsu no kenshū o ukesaserareru.", ext: "Os recém-contratados são obrigados a fazer um mês de treinamento." },
        { w: "引き受ける", k: "ひきうける", r: "hikiukeru", t: "aceitar (uma tarefa), assumir", ex: "誰もやりたがらない仕事を引き受けさせられた。", exr: "Daremo yaritagaranai shigoto o hikiukesaserareta.", ext: "Fui obrigado a assumir um trabalho que ninguém queria." }
      ],
      grammar: [
        { title: "Causativa-passiva: 〜させられる / 〜される",
          explain: "A causativa-passiva expressa que alguém foi obrigado a fazer algo contra a vontade: 'me fizeram fazer'. Forma-se colocando a causativa na passiva. Grupo 2: 食べる→食べさせられる. Grupo 1: 行く→行かせられる, quase sempre encurtado para 行かされる (飲む→飲まされる, 待つ→待たされる); verbos terminados em す não encurtam (話す→話させられる). Irregulares: する→させられる, 来る→こさせられる. Quem obriga é marcado por に. Erro típico: confundir com a passiva simples — 待たれた não significa 'me fizeram esperar'; o certo é 待たされた.",
          examples: [
            { s: "子供のとき、母にピアノを習わされた。", r: "Kodomo no toki, haha ni piano o narawasareta.", t: "Quando criança, minha mãe me obrigou a aprender piano." },
            { s: "病院で二時間も待たされた。", r: "Byōin de nijikan mo matasareta.", t: "Me fizeram esperar duas horas no hospital." },
            { s: "先輩にお酒を飲まされた。", r: "Senpai ni o-sake o nomasareta.", t: "Meu veterano me fez beber." },
            { s: "会議で意見を言わされた。", r: "Kaigi de iken o iwasareta.", t: "Fui obrigado a dar minha opinião na reunião." }
          ]
        },
        { title: "〜べきだ / 〜べきではない",
          explain: "Forma de dicionário + べきだ expressa o que, na opinião de quem fala, é o certo ou o dever moral: 'deve-se', 'deveria'. O negativo é 〜べきではない (nunca ✗ 〜ないべきだ). Com する, tanto するべき quanto すべき são corretos. 〜べきだった expressa arrependimento: 'deveria ter feito'. Não se usa para regras e leis (para isso, 〜なければならない) e, dito diretamente a um superior, soa como sermão. Erro típico de brasileiros: usar べき para simples conselhos do dia a dia, onde 〜たほうがいい é mais natural.",
          examples: [
            { s: "約束は守るべきだ。", r: "Yakusoku wa mamoru beki da.", t: "Promessas devem ser cumpridas." },
            { s: "人の悪口を言うべきではない。", r: "Hito no warukuchi o iu beki dewa nai.", t: "Não se deve falar mal dos outros." },
            { s: "もっと早く相談すべきだった。", r: "Motto hayaku sōdan subeki datta.", t: "Eu deveria ter pedido conselho mais cedo." },
            { s: "学生はもっと本を読むべきだと思う。", r: "Gakusei wa motto hon o yomu beki da to omou.", t: "Acho que os estudantes deveriam ler mais livros." }
          ]
        }
      ],
      phrases: [
        { s: "仕方がありません。", r: "Shikata ga arimasen.", t: "Não tem jeito." },
        { s: "長い時間待たされました。", r: "Nagai jikan matasaremashita.", t: "Me fizeram esperar muito tempo." },
        { s: "もっと早く言うべきでした。", r: "Motto hayaku iu beki deshita.", t: "Eu deveria ter dito antes." },
        { s: "それは私の責任です。", r: "Sore wa watashi no sekinin desu.", t: "Isso é responsabilidade minha." },
        { s: "申し訳ありませんが、お断りします。", r: "Mōshiwake arimasen ga, o-kotowari shimasu.", t: "Sinto muito, mas vou recusar." },
        { s: "いろいろ考えさせられました。", r: "Iroiro kangaesaseraremashita.", t: "Isso me fez refletir bastante." }
      ],
      quiz: [
        { q: "Qual é a causativa-passiva (forma curta) de 「待つ」?", options: ["待たれる", "待たせる", "待たされる", "待てられる"], a: 2, why: "待つ → 待たせる → 待たせられる → forma curta 待たされる." },
        { q: "Qual é a causativa-passiva de 「食べる」?", options: ["食べさせられる", "食べされる", "食べらせる", "食べられさせる"], a: 0, why: "Grupo 2: 〜させられる." },
        { q: "Qual é o negativo correto de 「言うべきだ」?", options: ["言わないべきだ", "言うべきではない", "言うべきない", "言うないべきだ"], a: 1, why: "Nega-se o べき: 〜べきではない." },
        { q: "O que significa 「先輩にお酒を飲まされた」?", options: ["Fiz meu veterano beber.", "Bebi com meu veterano.", "Meu veterano bebeu minha bebida.", "Meu veterano me obrigou a beber."], a: 3, why: "Causativa-passiva: fui obrigado por (に) alguém." },
        { q: "Qual verbo NÃO pode usar a forma curta 〜される?", options: ["飲む", "話す", "行く", "書く"], a: 1, why: "Verbos em す só fazem 話させられる." },
        { q: "Complete: もっと勉強___だった。(arrependimento)", options: ["すべき", "しべき", "したべき", "せべき"], a: 0, why: "する + べき = すべき (ou するべき); べきだった = deveria ter feito." }
      ]
    },
    {
      id: "ja-b2-2",
      title: "Lógica e certeza: わけ e はず",
      desc: "Explicar razões, negar parcialmente e expressar expectativa fundamentada.",
      vocab: [
        { w: "理由", k: "りゆう", r: "riyū", t: "razão, motivo", ex: "彼が理由もなく怒るわけがない。", exr: "Kare ga riyū mo naku okoru wake ga nai.", ext: "Não há como ele se irritar sem motivo." },
        { w: "原因", k: "げんいん", r: "gen'in", t: "causa", ex: "火事の原因はまだ分かっていない。", exr: "Kaji no gen'in wa mada wakatte inai.", ext: "A causa do incêndio ainda não é conhecida." },
        { w: "結果", k: "けっか", r: "kekka", t: "resultado", ex: "毎日練習したのだから、いい結果が出るはずだ。", exr: "Mainichi renshū shita no da kara, ii kekka ga deru hazu da.", ext: "Como treinei todos os dias, deve sair um bom resultado." },
        { w: "当然", k: "とうぜん", r: "tōzen", t: "natural, óbvio", ex: "あんなに働けば、疲れるのは当然だ。", exr: "Anna ni hatarakeba, tsukareru no wa tōzen da.", ext: "Trabalhando daquele jeito, é natural ficar cansado." },
        { w: "事情", k: "じじょう", r: "jijō", t: "circunstâncias", ex: "事情があって、今日は参加するわけにはいかない。", exr: "Jijō ga atte, kyō wa sanka suru wake ni wa ikanai.", ext: "Por certas circunstâncias, hoje não posso participar." },
        { w: "納得", k: "なっとく", r: "nattoku", t: "convencimento, aceitação", ex: "彼の説明では納得できない。", exr: "Kare no setsumei de wa nattoku dekinai.", ext: "Com a explicação dele não me convenço." },
        { w: "確か", k: "たしか", r: "tashika", t: "certo, seguro", ex: "鍵は確かにかばんに入れたはずだ。", exr: "Kagi wa tashika ni kaban ni ireta hazu da.", ext: "Tenho certeza de que coloquei a chave na bolsa." },
        { w: "誤解", k: "ごかい", r: "gokai", t: "mal-entendido", ex: "誤解しないでください。嫌いなわけではありません。", exr: "Gokai shinaide kudasai. Kirai na wake dewa arimasen.", ext: "Não me entenda mal. Não é que eu não goste." },
        { w: "勘違い", k: "かんちがい", r: "kanchigai", t: "engano, confusão", ex: "会議は明日だと勘違いしていた。", exr: "Kaigi wa ashita da to kanchigai shite ita.", ext: "Eu achava, por engano, que a reunião era amanhã." },
        { w: "証拠", k: "しょうこ", r: "shōko", t: "prova, evidência", ex: "証拠がないのだから、彼が犯人のはずがない。", exr: "Shōko ga nai no da kara, kare ga hannin no hazu ga nai.", ext: "Como não há provas, ele não pode ser o culpado." },
        { w: "判断", k: "はんだん", r: "handan", t: "julgamento, avaliação", ex: "見た目だけで人を判断するわけにはいかない。", exr: "Mitame dake de hito o handan suru wake ni wa ikanai.", ext: "Não se pode julgar as pessoas só pela aparência." },
        { w: "疑う", k: "うたがう", r: "utagau", t: "duvidar, suspeitar", ex: "君を疑うわけではないが、もう一度確認させてほしい。", exr: "Kimi o utagau wake dewa nai ga, mō ichido kakunin sasete hoshii.", ext: "Não é que eu duvide de você, mas deixe-me confirmar mais uma vez." },
        { w: "信じる", k: "しんじる", r: "shinjiru", t: "acreditar", ex: "あの正直な彼が嘘をつくなんて、信じられない。", exr: "Ano shōjiki na kare ga uso o tsuku nante, shinjirarenai.", ext: "Não dá para acreditar que ele, tão honesto, mentiria." },
        { w: "状況", k: "じょうきょう", r: "jōkyō", t: "situação", ex: "状況が変わったので、計画を変えることにした。", exr: "Jōkyō ga kawatta node, keikaku o kaeru koto ni shita.", ext: "Como a situação mudou, decidi alterar o plano." }
      ],
      grammar: [
        { title: "A família わけ: わけだ, わけではない, わけがない, わけにはいかない",
          explain: "わけ significa 'razão, lógica'. 〜わけだ indica conclusão lógica: 'então é por isso que...'. 〜わけではない é negação parcial: 'não é que...', 'não necessariamente'. 〜わけがない nega com força a possibilidade: 'não há como'. 〜わけにはいかない indica que algo não pode ser feito por razões sociais ou morais (não por incapacidade); com forma ない (〜ないわけにはいかない) significa 'não posso deixar de fazer'. Erro típico de brasileiros: confundir わけではない (negação suave) com わけがない (impossibilidade total).",
          examples: [
            { s: "十年も日本に住んでいたのか。日本語が上手なわけだ。", r: "Jūnen mo Nihon ni sunde ita no ka. Nihongo ga jōzu na wake da.", t: "Morou dez anos no Japão? Então é por isso que fala bem japonês." },
            { s: "肉を食べないわけではないが、あまり好きではない。", r: "Niku o tabenai wake dewa nai ga, amari suki dewa nai.", t: "Não é que eu não coma carne, mas não gosto muito." },
            { s: "こんなに難しい問題が子供に解けるわけがない。", r: "Konna ni muzukashii mondai ga kodomo ni tokeru wake ga nai.", t: "Não há como uma criança resolver um problema tão difícil." },
            { s: "大事な会議だから、休むわけにはいかない。", r: "Daiji na kaigi da kara, yasumu wake ni wa ikanai.", t: "É uma reunião importante, então não posso faltar." }
          ]
        },
        { title: "〜はずだ / 〜はずがない",
          explain: "はず expressa uma expectativa baseada em fundamentos objetivos: 'deve', 'era para'. Forma simples + はずだ; substantivo + の + はず; adjetivo な + な + はず. 〜はずがない (ou 〜はずはない) significa 'não é possível que'. 〜はずだった indica algo esperado que não ocorreu: 'era para ter...'. Não se usa はず para falar da própria intenção (use つもり) nem para obrigação moral (use べき). Erro típico: traduzir todo 'deve' do português por はず — 'você deve estudar' é べきだ ou なければならない.",
          examples: [
            { s: "田中さんはもうすぐ来るはずです。", r: "Tanaka-san wa mō sugu kuru hazu desu.", t: "O Sr. Tanaka deve chegar daqui a pouco." },
            { s: "今日は日曜日だから、銀行は休みのはずだ。", r: "Kyō wa nichiyōbi da kara, ginkō wa yasumi no hazu da.", t: "Hoje é domingo, então o banco deve estar fechado." },
            { s: "あの真面目な人が遅刻するはずがない。", r: "Ano majime na hito ga chikoku suru hazu ga nai.", t: "Não é possível que aquela pessoa tão séria se atrase." },
            { s: "荷物は昨日届くはずだったのに、まだ来ない。", r: "Nimotsu wa kinō todoku hazu datta noni, mada konai.", t: "A encomenda era para ter chegado ontem, mas ainda não veio." }
          ]
        }
      ],
      phrases: [
        { s: "そんなわけがない。", r: "Sonna wake ga nai.", t: "Não pode ser. / Impossível." },
        { s: "なるほど、そういうわけですか。", r: "Naruhodo, sō iu wake desu ka.", t: "Ah, então é por isso." },
        { s: "そんなはずはありません。", r: "Sonna hazu wa arimasen.", t: "Isso não pode estar certo." },
        { s: "行かないわけにはいきません。", r: "Ikanai wake ni wa ikimasen.", t: "Não posso deixar de ir." },
        { s: "どういうわけか、うまくいきません。", r: "Dō iu wake ka, umaku ikimasen.", t: "Não sei por quê, não dá certo." },
        { s: "確かにここに置いたはずなんですが。", r: "Tashika ni koko ni oita hazu na n desu ga.", t: "Tenho certeza de que deixei aqui..." }
      ],
      quiz: [
        { q: "Complete: 嫌いな___が、あまり食べません。(não é que eu não goste)", options: ["わけがない", "わけではない", "わけにはいかない", "わけだ"], a: 1, why: "わけではない = negação parcial, 'não é que'." },
        { q: "Complete: 明日は試験だから、遊ぶ___。", options: ["わけだ", "はずだ", "わけではない", "わけにはいかない"], a: 3, why: "わけにはいかない = não posso, por razões de dever." },
        { q: "Complete: 彼は昨日出発したから、もう着いている___。", options: ["はずだ", "べきだ", "つもりだ", "わけにはいかない"], a: 0, why: "はずだ = expectativa com base em fatos." },
        { q: "Complete: 今日は祝日だから、学校は休み___はずだ。", options: ["な", "だ", "の", "に"], a: 2, why: "Substantivo + の + はず." },
        { q: "O que significa 「行かないわけにはいかない」?", options: ["Não posso ir.", "Não posso deixar de ir.", "Não é que eu não vá.", "Não há como ir."], a: 1, why: "Dupla negação: sou obrigado (socialmente) a ir." },
        { q: "O que significa 「誤解」?", options: ["prova", "causa", "resultado", "mal-entendido"], a: 3, why: "誤解 (ごかい) = mal-entendido." }
      ]
    },
    {
      id: "ja-b2-3",
      title: "Sentimentos e valores: もの e こと",
      desc: "Expressar verdades gerais, lembranças, conselhos e emoções com もの e こと.",
      vocab: [
        { w: "思い出", k: "おもいで", r: "omoide", t: "lembrança, recordação", ex: "子供のころの思い出は一生の宝物だ。", exr: "Kodomo no koro no omoide wa isshō no takaramono da.", ext: "As lembranças da infância são um tesouro para a vida toda." },
        { w: "懐かしい", k: "なつかしい", r: "natsukashii", t: "nostálgico, que dá saudade", ex: "この歌を聞くと、学生時代が懐かしくなる。", exr: "Kono uta o kiku to, gakusei jidai ga natsukashiku naru.", ext: "Quando ouço esta música, sinto saudade dos tempos de estudante." },
        { w: "常識", k: "じょうしき", r: "jōshiki", t: "senso comum, bom senso", ex: "電車の中で大声で話さないのは常識だ。", exr: "Densha no naka de ōgoe de hanasanai no wa jōshiki da.", ext: "Não falar alto no trem é questão de bom senso." },
        { w: "礼儀", k: "れいぎ", r: "reigi", t: "boas maneiras, etiqueta", ex: "年上の人には礼儀正しく話すものだ。", exr: "Toshiue no hito ni wa reigi tadashiku hanasu mono da.", ext: "Com pessoas mais velhas, fala-se com boas maneiras." },
        { w: "感謝", k: "かんしゃ", r: "kansha", t: "gratidão", ex: "育ててくれた両親に感謝している。", exr: "Sodatete kureta ryōshin ni kansha shite iru.", ext: "Sou grato aos meus pais, que me criaram." },
        { w: "後悔", k: "こうかい", r: "kōkai", t: "arrependimento", ex: "後悔したくなければ、今、努力することだ。", exr: "Kōkai shitakunakereba, ima, doryoku suru koto da.", ext: "Se não quiser se arrepender, o melhor é se esforçar agora." },
        { w: "人生", k: "じんせい", r: "jinsei", t: "vida (trajetória)", ex: "人生は思い通りにならないものだ。", exr: "Jinsei wa omoidōri ni naranai mono da.", ext: "A vida não sai como a gente quer." },
        { w: "価値", k: "かち", r: "kachi", t: "valor", ex: "この絵には一億円の価値があるということだ。", exr: "Kono e ni wa ichioku-en no kachi ga aru to iu koto da.", ext: "Dizem que este quadro vale cem milhões de ienes." },
        { w: "態度", k: "たいど", r: "taido", t: "atitude, postura", ex: "面接では、話の内容だけでなく態度も大切だ。", exr: "Mensetsu de wa, hanashi no naiyō dake de naku taido mo taisetsu da.", ext: "Na entrevista, importa não só o conteúdo da fala, mas também a postura." },
        { w: "守る", k: "まもる", r: "mamoru", t: "cumprir; proteger", ex: "一度決めたことは最後まで守るものだ。", exr: "Ichido kimeta koto wa saigo made mamoru mono da.", ext: "O que se decidiu uma vez deve-se cumprir até o fim." },
        { w: "規則", k: "きそく", r: "kisoku", t: "regra, regulamento", ex: "規則だからといって、何も考えずに従うことはない。", exr: "Kisoku da kara to itte, nani mo kangaezu ni shitagau koto wa nai.", ext: "Só porque é regra, não é preciso obedecer sem pensar." },
        { w: "驚く", k: "おどろく", r: "odoroku", t: "surpreender-se", ex: "合格の知らせを聞いて、どんなに驚いたことか。", exr: "Gōkaku no shirase o kiite, donna ni odoroita koto ka.", ext: "Como fiquei surpreso ao receber a notícia da aprovação!" },
        { w: "感動", k: "かんどう", r: "kandō", t: "emoção, comoção", ex: "あの映画の最後の場面には本当に感動した。", exr: "Ano eiga no saigo no bamen ni wa hontō ni kandō shita.", ext: "A última cena daquele filme me emocionou de verdade." },
        { w: "幸せ", k: "しあわせ", r: "shiawase", t: "felicidade; feliz", ex: "家族が元気なら、それだけで幸せだ。", exr: "Kazoku ga genki nara, sore dake de shiawase da.", ext: "Se a família está bem, só isso já é felicidade." }
      ],
      grammar: [
        { title: "〜ものだ e 〜ものだから",
          explain: "ものだ tem vários usos. (1) Verdade geral ou natureza das coisas: 'é assim mesmo' (人は忘れるものだ). (2) Norma social: 'deve-se' (約束は守るものだ). (3) Forma た + ものだ: recordação saudosa de algo habitual no passado ('eu costumava...'). (4) Emoção profunda: 時間がたつのは早いものだ. Já 〜ものだから (casual: もんだから) apresenta um motivo pessoal como justificativa ou desculpa. Erro típico: usar ものだ para um conselho específico a uma pessoa — nesse caso use ことだ ou たほうがいい.",
          examples: [
            { s: "誰でも失敗はするものだ。", r: "Dare demo shippai wa suru mono da.", t: "Qualquer um erra; é assim mesmo." },
            { s: "子供のころ、よくこの川で泳いだものだ。", r: "Kodomo no koro, yoku kono kawa de oyoida mono da.", t: "Quando criança, eu costumava nadar neste rio." },
            { s: "人の話は最後まで聞くものだ。", r: "Hito no hanashi wa saigo made kiku mono da.", t: "Deve-se ouvir o que os outros dizem até o fim." },
            { s: "道が込んでいたものですから、遅くなりました。", r: "Michi ga konde ita mono desu kara, osoku narimashita.", t: "É que o trânsito estava ruim, por isso me atrasei." }
          ]
        },
        { title: "〜ことだ, 〜ことはない, 〜ということだ, 〜ことか",
          explain: "Forma de dicionário/ない + ことだ dá um conselho direto: 'o melhor a fazer é...'. 〜ことはない significa 'não há necessidade de'. 〜ということだ (ou 〜とのことだ) transmite uma informação ouvida ('dizem que') ou tira uma conclusão ('quer dizer que'). Com palavras como どんなに, なんと, 何度, a forma 〜ことか exprime emoção intensa: 'como...!', 'quantas vezes...!'. Erro típico: confundir ことだ (conselho) com ものだ (verdade geral) e usar ことだ com superiores, o que soa como dar lição.",
          examples: [
            { s: "早く元気になりたければ、よく寝ることだ。", r: "Hayaku genki ni naritakereba, yoku neru koto da.", t: "Se quer melhorar logo, o negócio é dormir bem." },
            { s: "君が謝ることはないよ。", r: "Kimi ga ayamaru koto wa nai yo.", t: "Você não precisa pedir desculpas." },
            { s: "来月から電気料金が上がるということだ。", r: "Raigetsu kara denki ryōkin ga agaru to iu koto da.", t: "Dizem que a tarifa de luz sobe a partir do mês que vem." },
            { s: "この日をどんなに待っていたことか。", r: "Kono hi o donna ni matte ita koto ka.", t: "Como esperei por este dia!" }
          ]
        }
      ],
      phrases: [
        { s: "時間がたつのは早いものですね。", r: "Jikan ga tatsu no wa hayai mono desu ne.", t: "Como o tempo passa rápido, não é?" },
        { s: "心配することはありませんよ。", r: "Shinpai suru koto wa arimasen yo.", t: "Não precisa se preocupar." },
        { s: "とにかく無理をしないことです。", r: "Tonikaku muri o shinai koto desu.", t: "De qualquer forma, o importante é não exagerar." },
        { s: "昔はよく一緒に遊んだものです。", r: "Mukashi wa yoku issho ni asonda mono desu.", t: "Antigamente brincávamos muito juntos." },
        { s: "電車が遅れたものですから。", r: "Densha ga okureta mono desu kara.", t: "É que o trem atrasou..." },
        { s: "心から感謝しております。", r: "Kokoro kara kansha shite orimasu.", t: "Agradeço de coração." }
      ],
      quiz: [
        { q: "Complete: 子供のころ、よく公園で遊んだ___。(recordação)", options: ["ことだ", "ものだ", "はずだ", "わけだ"], a: 1, why: "Forma た + ものだ = recordação de hábito passado." },
        { q: "Complete: 風邪を早く治したいなら、ゆっくり休む___。(conselho)", options: ["ことか", "ものだから", "ことだ", "ことはない"], a: 2, why: "Forma de dicionário + ことだ = conselho direto." },
        { q: "O que significa 「君が謝ることはない」?", options: ["Você não precisa pedir desculpas.", "Você nunca pede desculpas.", "Você deve pedir desculpas.", "Dizem que você pediu desculpas."], a: 0, why: "〜ことはない = não há necessidade de." },
        { q: "Complete: どんなに心配した___。(emoção intensa)", options: ["ものだ", "ことだ", "わけか", "ことか"], a: 3, why: "どんなに〜ことか exprime emoção forte." },
        { q: "「道が込んでいたものですから」 expressa:", options: ["um conselho", "uma justificativa/desculpa", "uma lembrança", "uma ordem"], a: 1, why: "〜ものだから apresenta um motivo como justificativa." },
        { q: "O que significa 「懐かしい」?", options: ["arrependido", "surpreso", "nostálgico", "grato"], a: 2, why: "懐かしい (なつかしい) = que dá saudade, nostálgico." }
      ]
    },
    {
      id: "ja-b2-4",
      title: "Conectores formais e dados",
      desc: "Organizar argumentos, contrastar, citar fontes e descrever tendências em textos e relatórios.",
      vocab: [
        { w: "一方", k: "いっぽう", r: "ippō", t: "por outro lado", ex: "都市の人口は増えている。一方、地方では減り続けている。", exr: "Toshi no jinkō wa fuete iru. Ippō, chihō de wa heritsuzukete iru.", ext: "A população das cidades cresce. Por outro lado, no interior continua caindo." },
        { w: "従って", k: "したがって", r: "shitagatte", t: "portanto, por conseguinte", ex: "予算が足りない。従って、この計画は中止する。", exr: "Yosan ga tarinai. Shitagatte, kono keikaku wa chūshi suru.", ext: "O orçamento é insuficiente. Portanto, este plano será cancelado." },
        { w: "更に", k: "さらに", r: "sarani", t: "além disso, ainda mais", ex: "物価が上がり、更に税金も高くなった。", exr: "Bukka ga agari, sarani zeikin mo takaku natta.", ext: "Os preços subiram e, além disso, os impostos também aumentaram." },
        { w: "要するに", k: "ようするに", r: "yōsuruni", t: "em suma, resumindo", ex: "要するに、準備が足りなかったということだ。", exr: "Yōsuruni, junbi ga tarinakatta to iu koto da.", ext: "Em suma, faltou preparação." },
        { w: "影響", k: "えいきょう", r: "eikyō", t: "influência, impacto", ex: "円安は輸入品の価格に大きな影響を与えている。", exr: "En'yasu wa yunyūhin no kakaku ni ōkina eikyō o ataete iru.", ext: "O iene fraco tem grande impacto no preço dos importados." },
        { w: "傾向", k: "けいこう", r: "keikō", t: "tendência", ex: "若者は新聞を読まない傾向がある。", exr: "Wakamono wa shinbun o yomanai keikō ga aru.", ext: "Os jovens tendem a não ler jornal." },
        { w: "割合", k: "わりあい", r: "wariai", t: "proporção, percentual", ex: "高齢者の割合は年々高くなっている。", exr: "Kōreisha no wariai wa nennen takaku natte iru.", ext: "A proporção de idosos aumenta ano a ano." },
        { w: "増加", k: "ぞうか", r: "zōka", t: "aumento", ex: "外国人労働者の数は増加している。", exr: "Gaikokujin rōdōsha no kazu wa zōka shite iru.", ext: "O número de trabalhadores estrangeiros está aumentando." },
        { w: "減少", k: "げんしょう", r: "genshō", t: "redução, queda", ex: "人口の減少に伴って、空き家が増えている。", exr: "Jinkō no genshō ni tomonatte, akiya ga fuete iru.", ext: "Com a queda da população, as casas vazias estão aumentando." },
        { w: "調査", k: "ちょうさ", r: "chōsa", t: "pesquisa, levantamento", ex: "調査によると、七割の人が賛成している。", exr: "Chōsa ni yoru to, nanawari no hito ga sansei shite iru.", ext: "Segundo a pesquisa, setenta por cento das pessoas são a favor." },
        { w: "対象", k: "たいしょう", r: "taishō", t: "alvo, público-alvo", ex: "このアンケートは大学生を対象に行われた。", exr: "Kono ankēto wa daigakusei o taishō ni okonawareta.", ext: "Este questionário foi aplicado a universitários." },
        { w: "比較", k: "ひかく", r: "hikaku", t: "comparação", ex: "去年と比較して、売り上げが二割伸びた。", exr: "Kyonen to hikaku shite, uriage ga niwari nobita.", ext: "Em comparação com o ano passado, as vendas cresceram vinte por cento." },
        { w: "述べる", k: "のべる", r: "noberu", t: "declarar, expor", ex: "社長は会見で今後の方針を述べた。", exr: "Shachō wa kaiken de kongo no hōshin o nobeta.", ext: "O presidente expôs as diretrizes futuras na coletiva." },
        { w: "示す", k: "しめす", r: "shimesu", t: "mostrar, indicar", ex: "このグラフは気温の変化を示している。", exr: "Kono gurafu wa kion no henka o shimeshite iru.", ext: "Este gráfico mostra a variação da temperatura." }
      ],
      grammar: [
        { title: "Contraste: 〜に対して, 〜一方(で), 〜反面",
          explain: "〜に対して tem dois usos: indicar o alvo de uma atitude ('em relação a', 'para com') e contrastar dois elementos ('ao passo que'). 〜一方(で) apresenta dois aspectos paralelos ou opostos de um tema: 'por um lado... por outro'. 〜反面 mostra duas faces opostas da mesma coisa: 'mas, em contrapartida'. Todos se ligam à forma simples; substantivos e adjetivos な usam である/な antes de 一方 e 反面 e の antes de に対して. Erro típico de brasileiros: usar に対して no sentido de 'sobre' (o correto é について).",
          examples: [
            { s: "兄が静かなのに対して、弟はよくしゃべる。", r: "Ani ga shizuka na no ni taishite, otōto wa yoku shaberu.", t: "Enquanto o irmão mais velho é quieto, o mais novo fala muito." },
            { s: "お客様に対して失礼なことを言ってはいけない。", r: "O-kyaku-sama ni taishite shitsurei na koto o itte wa ikenai.", t: "Não se pode dizer coisas grosseiras ao cliente." },
            { s: "彼は会社で働く一方で、小説も書いている。", r: "Kare wa kaisha de hataraku ippō de, shōsetsu mo kaite iru.", t: "Ele trabalha numa empresa e, por outro lado, também escreve romances." },
            { s: "都会の生活は便利な反面、ストレスも多い。", r: "Tokai no seikatsu wa benri na hanmen, sutoresu mo ōi.", t: "A vida na cidade grande é prática, mas, em contrapartida, tem muito estresse." }
          ]
        },
        { title: "Fonte e mudança: 〜によると, 〜によって, 〜に伴って, 〜につれて",
          explain: "〜によると ('segundo') cita a fonte e costuma terminar com そうだ ou ということだ. 〜によって indica meio, causa, agente da passiva ou variação ('dependendo de'). 〜に伴って e 〜につれて indicam mudanças que acontecem juntas: 'à medida que'. につれて pede uma mudança gradual nos dois lados; に伴って é mais formal e aceita mudanças pontuais. Erro típico: terminar uma frase com によると sem marca de citação (✗ 天気予報によると、雨が降ります) e confundir によって com によると.",
          examples: [
            { s: "ニュースによると、来週は寒くなるそうだ。", r: "Nyūsu ni yoru to, raishū wa samuku naru sō da.", t: "Segundo o noticiário, a semana que vem vai esfriar." },
            { s: "習慣は国によって違う。", r: "Shūkan wa kuni ni yotte chigau.", t: "Os costumes variam conforme o país." },
            { s: "年を取るにつれて、体力が落ちてきた。", r: "Toshi o toru ni tsurete, tairyoku ga ochite kita.", t: "À medida que envelheço, meu vigor físico vem caindo." },
            { s: "経済の発展に伴って、環境問題が深刻になった。", r: "Keizai no hatten ni tomonatte, kankyō mondai ga shinkoku ni natta.", t: "Com o desenvolvimento econômico, os problemas ambientais se agravaram." }
          ]
        }
      ],
      phrases: [
        { s: "以上の理由から、この案に賛成です。", r: "Ijō no riyū kara, kono an ni sansei desu.", t: "Pelas razões acima, sou a favor desta proposta." },
        { s: "結論から申し上げます。", r: "Ketsuron kara mōshiagemasu.", t: "Vou começar pela conclusão." },
        { s: "具体的に言うと、次の通りです。", r: "Gutaiteki ni iu to, tsugi no tōri desu.", t: "Concretamente, é o seguinte." },
        { s: "その点については、後ほど説明します。", r: "Sono ten ni tsuite wa, nochihodo setsumei shimasu.", t: "Sobre esse ponto, explico mais adiante." },
        { s: "言い換えれば、まだ時間があるということです。", r: "Iikaereba, mada jikan ga aru to iu koto desu.", t: "Em outras palavras, ainda há tempo." },
        { s: "まとめると、次の三点です。", r: "Matomeru to, tsugi no santen desu.", t: "Resumindo, são os três pontos a seguir." }
      ],
      quiz: [
        { q: "Complete: 天気予報___、明日は雨が降るそうだ。", options: ["によると", "によって", "に対して", "につれて"], a: 0, why: "〜によると cita a fonte da informação." },
        { q: "Complete: 考え方は人___違う。", options: ["によると", "に伴って", "によって", "に対して"], a: 2, why: "〜によって = varia conforme, dependendo de." },
        { q: "Complete: 日本語が上手になる___、友達が増えた。", options: ["に対して", "につれて", "によると", "反面"], a: 1, why: "〜につれて = à medida que (mudança gradual)." },
        { q: "Qual conector significa 'portanto'?", options: ["一方", "更に", "要するに", "従って"], a: 3, why: "従って (したがって) = portanto, por conseguinte." },
        { q: "Complete: この薬はよく効く___、副作用も強い。", options: ["反面", "によって", "従って", "について"], a: 0, why: "〜反面 mostra o lado oposto da mesma coisa." },
        { q: "O que significa 「傾向」?", options: ["proporção", "tendência", "comparação", "pesquisa"], a: 1, why: "傾向 (けいこう) = tendência." }
      ]
    },
    {
      id: "ja-b2-5",
      title: "Keigo básico e japonês de negócios",
      desc: "Linguagem de respeito (尊敬語) e de humildade (謙譲語) para clientes e superiores.",
      vocab: [
        { w: "御社", k: "おんしゃ", r: "onsha", t: "sua empresa (respeitoso)", ex: "御社の製品に大変興味を持っております。", exr: "Onsha no seihin ni taihen kyōmi o motte orimasu.", ext: "Tenho grande interesse nos produtos de sua empresa." },
        { w: "弊社", k: "へいしゃ", r: "heisha", t: "nossa empresa (humilde)", ex: "弊社の田中がご案内いたします。", exr: "Heisha no Tanaka ga go-annai itashimasu.", ext: "O Tanaka, da nossa empresa, irá acompanhá-los." },
        { w: "取引先", k: "とりひきさき", r: "torihikisaki", t: "cliente, parceiro comercial", ex: "午後は取引先を訪問する予定です。", exr: "Gogo wa torihikisaki o hōmon suru yotei desu.", ext: "À tarde está programada uma visita a um cliente." },
        { w: "見積もり", k: "みつもり", r: "mitsumori", t: "orçamento, cotação", ex: "本日中に見積もりをお送りいたします。", exr: "Honjitsuchū ni mitsumori o o-okuri itashimasu.", ext: "Enviarei o orçamento ainda hoje." },
        { w: "契約", k: "けいやく", r: "keiyaku", t: "contrato", ex: "来週、正式に契約を結ぶことになりました。", exr: "Raishū, seishiki ni keiyaku o musubu koto ni narimashita.", ext: "Ficou decidido que assinaremos o contrato formalmente na semana que vem." },
        { w: "打ち合わせ", k: "うちあわせ", r: "uchiawase", t: "reunião de alinhamento", ex: "明日の打ち合わせは十時からでよろしいでしょうか。", exr: "Ashita no uchiawase wa jūji kara de yoroshii deshō ka.", ext: "A reunião de amanhã pode ser a partir das dez?" },
        { w: "承知", k: "しょうち", r: "shōchi", t: "ciência, concordância", ex: "承知いたしました。すぐに確認いたします。", exr: "Shōchi itashimashita. Sugu ni kakunin itashimasu.", ext: "Entendido. Vou verificar imediatamente." },
        { w: "拝見", k: "はいけん", r: "haiken", t: "ver, ler (humilde)", ex: "お送りいただいたメールを拝見しました。", exr: "O-okuri itadaita mēru o haiken shimashita.", ext: "Li o e-mail que o senhor enviou." },
        { w: "伺う", k: "うかがう", r: "ukagau", t: "visitar; perguntar (humilde)", ex: "明日の三時にそちらに伺います。", exr: "Ashita no sanji ni sochira ni ukagaimasu.", ext: "Irei até aí amanhã às três." },
        { w: "申し上げる", k: "もうしあげる", r: "mōshiageru", t: "dizer (humilde)", ex: "心よりお礼を申し上げます。", exr: "Kokoro yori orei o mōshiagemasu.", ext: "Expresso meus sinceros agradecimentos." },
        { w: "いらっしゃる", k: "いらっしゃる", r: "irassharu", t: "estar, ir, vir (respeitoso)", ex: "社長は今、会議室にいらっしゃいます。", exr: "Shachō wa ima, kaigishitsu ni irasshaimasu.", ext: "O presidente está agora na sala de reuniões." },
        { w: "召し上がる", k: "めしあがる", r: "meshiagaru", t: "comer, beber (respeitoso)", ex: "どうぞ、冷めないうちに召し上がってください。", exr: "Dōzo, samenai uchi ni meshiagatte kudasai.", ext: "Por favor, sirva-se antes que esfrie." },
        { w: "ご覧になる", k: "ごらんになる", r: "goran ni naru", t: "ver (respeitoso)", ex: "資料はもうご覧になりましたか。", exr: "Shiryō wa mō goran ni narimashita ka.", ext: "O senhor já viu o material?" },
        { w: "恐れ入る", k: "おそれいる", r: "osoreiru", t: "sentir-se constrangido (fórmula de cortesia)", ex: "恐れ入りますが、少々お待ちください。", exr: "Osoreirimasu ga, shōshō o-machi kudasai.", ext: "Desculpe o incômodo, mas aguarde um momento, por favor." }
      ],
      grammar: [
        { title: "尊敬語 (sonkeigo): elevar as ações do outro",
          explain: "O sonkeigo é usado para as ações de clientes, superiores e pessoas a quem se deve respeito — nunca para as próprias. Há três maneiras: (1) verbos especiais: いる/行く/来る→いらっしゃる, 言う→おっしゃる, 食べる/飲む→召し上がる, 見る→ご覧になる, する→なさる, くれる→くださる, 知っている→ご存じだ; (2) お + raiz do verbo + になる (お待ちになる, お帰りになる); (3) a forma passiva usada como respeito leve (行かれる, 読まれる). Pedidos respeitosos: お + raiz + ください (お待ちください). Erro típico: usar sonkeigo para falar de si ou de colegas da própria empresa diante de um cliente.",
          examples: [
            { s: "先生は何とおっしゃいましたか。", r: "Sensei wa nan to osshaimashita ka.", t: "O que o professor disse?" },
            { s: "部長はもうお帰りになりました。", r: "Buchō wa mō o-kaeri ni narimashita.", t: "O gerente já foi embora." },
            { s: "お客様は何時にいらっしゃいますか。", r: "O-kyaku-sama wa nanji ni irasshaimasu ka.", t: "A que horas o cliente virá?" },
            { s: "こちらにお名前をお書きください。", r: "Kochira ni o-namae o o-kaki kudasai.", t: "Por favor, escreva seu nome aqui." }
          ]
        },
        { title: "謙譲語 (kenjōgo): rebaixar as próprias ações",
          explain: "O kenjōgo descreve com humildade as ações de quem fala (ou do seu grupo) para elevar o interlocutor. Formas: (1) verbos especiais: 行く/来る→参る, 訪ねる/聞く→伺う, 言う→申す/申し上げる, する→いたす, 見る→拝見する, 食べる/もらう→いただく, いる→おる, 会う→お目にかかる, 知っている→存じている; (2) お + raiz + する/いたす (お持ちします, お送りいたします) e ご + substantivo + する (ご連絡します). Diante de clientes, até o próprio chefe é tratado com kenjōgo e sem título honorífico. Erro típico: ✗ 部長の田中さんがいらっしゃいます ao falar com um cliente — o certo é 部長の田中が参ります.",
          examples: [
            { s: "私がお荷物をお持ちします。", r: "Watashi ga o-nimotsu o o-mochi shimasu.", t: "Eu levo a sua bagagem." },
            { s: "田中と申します。", r: "Tanaka to mōshimasu.", t: "Chamo-me Tanaka." },
            { s: "明日、こちらからご連絡いたします。", r: "Ashita, kochira kara go-renraku itashimasu.", t: "Amanhã entraremos em contato." },
            { s: "先日、社長にお目にかかりました。", r: "Senjitsu, shachō ni o-me ni kakarimashita.", t: "Outro dia tive a honra de encontrar o presidente." }
          ]
        }
      ],
      phrases: [
        { s: "いつもお世話になっております。", r: "Itsumo o-sewa ni natte orimasu.", t: "Agradecemos sempre a sua atenção. (abertura padrão)" },
        { s: "お名前を伺ってもよろしいでしょうか。", r: "O-namae o ukagatte mo yoroshii deshō ka.", t: "Posso perguntar o seu nome?" },
        { s: "ただいま席を外しております。", r: "Tadaima seki o hazushite orimasu.", t: "No momento ele(a) não está na mesa." },
        { s: "後ほどこちらからお電話いたします。", r: "Nochihodo kochira kara o-denwa itashimasu.", t: "Retornaremos a ligação mais tarde." },
        { s: "ご確認をお願いいたします。", r: "Go-kakunin o onegai itashimasu.", t: "Peço a gentileza de verificar." },
        { s: "今後ともよろしくお願いいたします。", r: "Kongo tomo yoroshiku onegai itashimasu.", t: "Contamos com sua colaboração daqui em diante." }
      ],
      quiz: [
        { q: "Qual é a forma respeitosa (尊敬語) de 「言う」?", options: ["申す", "おっしゃる", "申し上げる", "伺う"], a: 1, why: "おっしゃる é sonkeigo; 申す e 申し上げる são kenjōgo." },
        { q: "Qual é a forma humilde (謙譲語) de 「見る」?", options: ["ご覧になる", "見られる", "お見えになる", "拝見する"], a: 3, why: "拝見する é kenjōgo; ご覧になる é sonkeigo." },
        { q: "Ao falar com um cliente sobre a própria empresa, usa-se:", options: ["弊社", "御社", "貴社", "会社様"], a: 0, why: "弊社 é a forma humilde para 'nossa empresa'." },
        { q: "Qual frase é adequada para dizer a um cliente que seu chefe irá visitá-lo?", options: ["部長の田中さんがいらっしゃいます。", "田中部長がおいでになります。", "部長の田中が参ります。", "田中部長様が行かれます。"], a: 2, why: "Diante de clientes, o próprio chefe é tratado com kenjōgo e sem honorífico." },
        { q: "Qual é a forma respeitosa de 「食べる」?", options: ["いただく", "召し上がる", "拝見する", "参る"], a: 1, why: "召し上がる é sonkeigo; いただく é kenjōgo." },
        { q: "Complete com kenjōgo: 私がお荷物を___。", options: ["お持ちになります", "持たれます", "お持ちください", "お持ちします"], a: 3, why: "お + raiz + する é o padrão humilde para a própria ação." }
      ]
    },
    {
      id: "ja-b2-6",
      title: "Notícias e atualidades",
      desc: "Vocabulário de política, economia e sociedade e as estruturas típicas do noticiário.",
      vocab: [
        { w: "政府", k: "せいふ", r: "seifu", t: "governo", ex: "政府は来年度の予算案をまとめた。", exr: "Seifu wa rainendo no yosan'an o matometa.", ext: "O governo fechou a proposta de orçamento do próximo ano fiscal." },
        { w: "経済", k: "けいざい", r: "keizai", t: "economia", ex: "日本経済は少しずつ回復しつつある。", exr: "Nihon keizai wa sukoshi zutsu kaifuku shitsutsu aru.", ext: "A economia japonesa está se recuperando aos poucos." },
        { w: "選挙", k: "せんきょ", r: "senkyo", t: "eleição", ex: "来月、市長を選ぶ選挙が行われる。", exr: "Raigetsu, shichō o erabu senkyo ga okonawareru.", ext: "No mês que vem será realizada a eleição para prefeito." },
        { w: "首相", k: "しゅしょう", r: "shushō", t: "primeiro-ministro", ex: "首相は来週、アメリカを訪問するとのことだ。", exr: "Shushō wa raishū, Amerika o hōmon suru to no koto da.", ext: "Informa-se que o primeiro-ministro visitará os Estados Unidos na semana que vem." },
        { w: "事件", k: "じけん", r: "jiken", t: "caso, incidente (crime)", ex: "警察は事件の詳しい経緯を調べている。", exr: "Keisatsu wa jiken no kuwashii keii o shirabete iru.", ext: "A polícia investiga os detalhes de como o caso ocorreu." },
        { w: "事故", k: "じこ", r: "jiko", t: "acidente", ex: "高速道路で事故があり、三人がけがをした。", exr: "Kōsoku dōro de jiko ga ari, sannin ga kega o shita.", ext: "Houve um acidente na rodovia e três pessoas ficaram feridas." },
        { w: "被害", k: "ひがい", r: "higai", t: "danos, prejuízos", ex: "大雨による被害が広がる恐れがある。", exr: "Ōame ni yoru higai ga hirogaru osore ga aru.", ext: "Há risco de que os danos causados pelas chuvas fortes se ampliem." },
        { w: "逮捕", k: "たいほ", r: "taiho", t: "prisão, detenção", ex: "警察は男を詐欺の疑いで逮捕した。", exr: "Keisatsu wa otoko o sagi no utagai de taiho shita.", ext: "A polícia prendeu um homem por suspeita de fraude." },
        { w: "容疑者", k: "ようぎしゃ", r: "yōgisha", t: "suspeito", ex: "容疑者は犯行を認めているという。", exr: "Yōgisha wa hankō o mitomete iru to iu.", ext: "Diz-se que o suspeito admite o crime." },
        { w: "発表", k: "はっぴょう", r: "happyō", t: "anúncio, divulgação", ex: "会社は新製品の発売日を発表した。", exr: "Kaisha wa shinseihin no hatsubaibi o happyō shita.", ext: "A empresa anunciou a data de lançamento do novo produto." },
        { w: "景気", k: "けいき", r: "keiki", t: "conjuntura econômica", ex: "景気は来年も悪化すると見られている。", exr: "Keiki wa rainen mo akka suru to mirarete iru.", ext: "Prevê-se que a conjuntura econômica piore também no ano que vem." },
        { w: "物価", k: "ぶっか", r: "bukka", t: "preços (custo de vida)", ex: "物価の上昇が家計を苦しめている。", exr: "Bukka no jōshō ga kakei o kurushimete iru.", ext: "A alta dos preços está apertando o orçamento das famílias." },
        { w: "少子化", k: "しょうしか", r: "shōshika", t: "queda da natalidade", ex: "少子化が進み、学校の数が減りつつある。", exr: "Shōshika ga susumi, gakkō no kazu ga heritsutsu aru.", ext: "A natalidade segue caindo e o número de escolas vem diminuindo." },
        { w: "環境", k: "かんきょう", r: "kankyō", t: "meio ambiente", ex: "環境を守るために、ごみを減らす必要がある。", exr: "Kankyō o mamoru tame ni, gomi o herasu hitsuyō ga aru.", ext: "Para proteger o meio ambiente, é preciso reduzir o lixo." }
      ],
      grammar: [
        { title: "Relato jornalístico: 〜とのことだ, 〜という, 〜と見られている",
          explain: "O noticiário evita afirmar diretamente o que não foi confirmado e recorre a formas de relato. 〜とのことだ e 〜ということだ transmitem informação recebida: 'informa-se que'. 〜という no fim da frase é o 'diz-se que' da escrita. As passivas impessoais 〜と見られている ('acredita-se, prevê-se que'), 〜と考えられている e 〜とされている apresentam avaliações sem indicar o autor. Todas vêm depois da forma simples. Erro típico: tratar essas passivas como ação sofrida por alguém — elas são apenas uma forma de dar objetividade ao texto.",
          examples: [
            { s: "この事故によるけが人はいないとのことだ。", r: "Kono jiko ni yoru keganin wa inai to no koto da.", t: "Informa-se que não há feridos neste acidente." },
            { s: "男は容疑を否認しているという。", r: "Otoko wa yōgi o hinin shite iru to iu.", t: "Diz-se que o homem nega a acusação." },
            { s: "火事の原因はたばこの火だと見られている。", r: "Kaji no gen'in wa tabako no hi da to mirarete iru.", t: "Acredita-se que a causa do incêndio tenha sido um cigarro aceso." },
            { s: "この寺は八世紀に建てられたとされている。", r: "Kono tera wa hasseiki ni taterareta to sarete iru.", t: "Considera-se que este templo foi construído no século VIII." }
          ]
        },
        { title: "〜恐れがある e 〜つつある",
          explain: "〜恐れがある (forma de dicionário ou substantivo + の) indica risco de que algo ruim aconteça: 'há perigo de'. É linguagem formal, típica de alertas e notícias, e só se usa para coisas negativas. 〜つつある (raiz da forma ます + つつある) descreve uma mudança em curso: 'está em processo de', com tom escrito; usa-se com verbos de mudança (増える, 変わる, 回復する). Erro típico de brasileiros: usar つつある como simples 'estar fazendo' no lugar de 〜ている (✗ 今、食べつつある) e usar 恐れがある para possibilidades boas.",
          examples: [
            { s: "台風が上陸する恐れがあります。", r: "Taifū ga jōriku suru osore ga arimasu.", t: "Há risco de o tufão atingir a costa." },
            { s: "このままでは会社が倒れる恐れがある。", r: "Kono mama de wa kaisha ga taoreru osore ga aru.", t: "Do jeito que está, há risco de a empresa quebrar." },
            { s: "人々の働き方は変わりつつある。", r: "Hitobito no hatarakikata wa kawaritsutsu aru.", t: "A forma de trabalhar das pessoas está mudando." },
            { s: "地方の人口は減りつつある。", r: "Chihō no jinkō wa heritsutsu aru.", t: "A população do interior vem diminuindo." }
          ]
        }
      ],
      phrases: [
        { s: "詳しいことはまだ分かっていません。", r: "Kuwashii koto wa mada wakatte imasen.", t: "Os detalhes ainda não são conhecidos." },
        { s: "警察が原因を調べています。", r: "Keisatsu ga gen'in o shirabete imasu.", t: "A polícia está investigando a causa." },
        { s: "次のニュースです。", r: "Tsugi no nyūsu desu.", t: "Vamos à próxima notícia." },
        { s: "今後の動きが注目されます。", r: "Kongo no ugoki ga chūmoku saremasu.", t: "Os próximos desdobramentos merecem atenção." },
        { s: "最新の情報にご注意ください。", r: "Saishin no jōhō ni go-chūi kudasai.", t: "Fiquem atentos às informações mais recentes." },
        { s: "今朝のニュースをご覧になりましたか。", r: "Kesa no nyūsu o goran ni narimashita ka.", t: "O senhor viu o noticiário desta manhã?" }
      ],
      quiz: [
        { q: "Complete: 大雨で川があふれる___。", options: ["つつある", "恐れがある", "ことになっている", "べきだ"], a: 1, why: "〜恐れがある = há risco de (algo ruim)." },
        { q: "Complete: 景気は回復し___。", options: ["つつある", "恐れがある", "とのことだ", "ものだ"], a: 0, why: "Raiz do verbo + つつある = mudança em curso." },
        { q: "O que expressa 「〜と見られている」?", options: ["Que alguém foi visto fisicamente.", "Uma ordem do governo.", "Uma avaliação ou previsão apresentada de forma impessoal.", "Um desejo de quem fala."], a: 2, why: "É uma passiva impessoal: 'acredita-se/prevê-se que'." },
        { q: "Qual frase está INCORRETA?", options: ["人口は減りつつある。", "被害が広がる恐れがある。", "けが人はいないとのことだ。", "試験に合格する恐れがある。"], a: 3, why: "恐れがある só se usa para acontecimentos negativos." },
        { q: "O que significa 「容疑者」?", options: ["vítima", "suspeito", "primeiro-ministro", "testemunha"], a: 1, why: "容疑者 (ようぎしゃ) = suspeito." },
        { q: "O que significa 「物価」?", options: ["danos", "eleição", "preços, custo de vida", "meio ambiente"], a: 2, why: "物価 (ぶっか) = nível de preços." }
      ]
    }
  ]
};
