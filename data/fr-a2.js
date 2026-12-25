window.COURSE_DATA = window.COURSE_DATA || {};
window.COURSE_DATA.fr = window.COURSE_DATA.fr || {};
window.COURSE_DATA.fr.A2 = {
  title: "Básico",
  goal: "Ao terminar este nível, você consegue contar o que fez, falar de planos próximos, viajar, fazer compras, ir ao médico e pedir em restaurantes com frases simples e corretas.",
  units: [
    {
      id: "fr-a2-1",
      title: "O fim de semana passado",
      desc: "Contar o que você fez usando o passé composé com avoir.",
      vocab: [
        { w: "le week-end", t: "o fim de semana", ex: "Qu'est-ce que tu as fait ce week-end ?", ext: "O que você fez neste fim de semana?" },
        { w: "les vacances", t: "as férias", ex: "J'ai passé mes vacances en Bretagne.", ext: "Passei minhas férias na Bretanha." },
        { w: "le cinéma", t: "o cinema", ex: "Nous avons vu ce film au cinéma.", ext: "Nós vimos esse filme no cinema." },
        { w: "le film", t: "o filme", ex: "J'ai adoré le film.", ext: "Eu adorei o filme." },
        { w: "la fête", t: "a festa", ex: "Ils ont organisé une fête samedi.", ext: "Eles organizaram uma festa no sábado." },
        { w: "le concert", t: "o show / o concerto", ex: "Le concert a commencé à vingt heures.", ext: "O show começou às vinte horas." },
        { w: "le musée", t: "o museu", ex: "Vous avez aimé le musée ?", ext: "Vocês gostaram do museu?" },
        { w: "la plage", t: "a praia", ex: "On a mangé sur la plage.", ext: "A gente comeu na praia." },
        { w: "visiter", t: "visitar (um lugar)", ex: "Nous avons visité le Louvre.", ext: "Nós visitamos o Louvre." },
        { w: "acheter", t: "comprar", ex: "J'ai acheté un livre.", ext: "Eu comprei um livro." },
        { w: "voir", t: "ver", ex: "Tu as vu Marie hier ?", ext: "Você viu a Marie ontem?" },
        { w: "prendre", t: "pegar / tomar", ex: "Elle a pris des photos.", ext: "Ela tirou fotos." },
        { w: "faire", t: "fazer", ex: "J'ai fait du sport dimanche.", ext: "Eu pratiquei esporte no domingo." },
        { w: "la semaine dernière", t: "na semana passada", ex: "La semaine dernière, j'ai beaucoup travaillé.", ext: "Na semana passada eu trabalhei muito." }
      ],
      grammar: [
        {
          title: "Passé composé com avoir",
          explain: "O passé composé é o passado mais usado na fala e corresponde ao nosso pretérito perfeito (\"eu falei\"). Forma-se com o presente de avoir + particípio passado: j'ai parlé, tu as parlé, il a parlé. Os verbos em -er fazem o particípio em -é, os em -ir em -i (fini) e muitos em -re em -u (vendu). Na negação, ne e pas ficam em volta do auxiliar: \"Je n'ai pas parlé\". O erro típico do brasileiro é esquecer o auxiliar e dizer apenas \"Je parlé\".",
          examples: [
            { s: "J'ai regardé un film hier soir.", t: "Eu assisti a um filme ontem à noite." },
            { s: "Nous avons mangé au restaurant.", t: "Nós comemos no restaurante." },
            { s: "Tu as fini ton travail ?", t: "Você terminou seu trabalho?" },
            { s: "Elle n'a pas acheté de pain.", t: "Ela não comprou pão." }
          ]
        },
        {
          title: "Particípios passados irregulares",
          explain: "Muitos verbos frequentes têm particípio irregular e precisam ser memorizados: avoir - eu, être - été, faire - fait, voir - vu, prendre - pris, boire - bu, lire - lu, pouvoir - pu, vouloir - voulu, mettre - mis, dire - dit, écrire - écrit. Dica de pronúncia: \"eu\" (de avoir) soa apenas como o u francês; em \"pris\" e \"mis\" o s é mudo, e em \"fait\", \"dit\" e \"écrit\" o t é mudo. Com avoir, o particípio normalmente não concorda com o sujeito: \"Elle a pris\", sem e.",
          examples: [
            { s: "J'ai fait un gâteau.", t: "Eu fiz um bolo." },
            { s: "Nous avons vu un bon film.", t: "Nós vimos um bom filme." },
            { s: "Il a pris le bus.", t: "Ele pegou o ônibus." },
            { s: "Vous avez eu de la chance.", t: "Vocês tiveram sorte." }
          ]
        }
      ],
      phrases: [
        { s: "Qu'est-ce que tu as fait hier ?", t: "O que você fez ontem?" },
        { s: "J'ai passé un bon week-end.", t: "Eu tive um bom fim de semana." },
        { s: "C'était super !", t: "Foi ótimo!" },
        { s: "Je n'ai rien fait de spécial.", t: "Não fiz nada de especial." },
        { s: "On a bien mangé.", t: "A gente comeu bem." },
        { s: "Ça t'a plu ?", t: "Você gostou?" }
      ],
      quiz: [
        { q: "Complete: Hier, j'___ regardé un film.", options: ["suis", "ai", "as", "a"], a: 1, why: "Regarder usa avoir no passé composé: j'ai regardé." },
        { q: "Qual é o particípio passado de \"prendre\"?", options: ["prendu", "prené", "pris", "prit"], a: 2, why: "Prendre tem particípio irregular: pris." },
        { q: "Complete: Nous avons ___ un musée.", options: ["visité", "visiter", "visitons", "visitez"], a: 0, why: "Depois do auxiliar vem o particípio: visité." },
        { q: "Qual frase negativa está correta?", options: ["Je n'ai vu pas ce film.", "Je ne pas ai vu ce film.", "J'ai ne pas vu ce film.", "Je n'ai pas vu ce film."], a: 3, why: "Ne e pas ficam em volta do auxiliar: n'ai pas vu." },
        { q: "Qual é o particípio passado de \"faire\"?", options: ["faisé", "fait", "fais", "faité"], a: 1, why: "Faire tem particípio irregular: fait." },
        { q: "O que significa \"la semaine dernière\"?", options: ["na semana passada", "na última hora", "na próxima semana", "no fim de semana"], a: 0, why: "Dernière = passada / última; \"la semaine prochaine\" é a próxima." }
      ]
    },
    {
      id: "fr-a2-2",
      title: "Viagens",
      desc: "Falar de deslocamentos com o passé composé com être e de planos com o futur proche.",
      vocab: [
        { w: "le voyage", t: "a viagem", ex: "Le voyage a duré trois heures.", ext: "A viagem durou três horas." },
        { w: "le billet", t: "a passagem / o bilhete", ex: "J'ai acheté mon billet en ligne.", ext: "Comprei minha passagem pela internet." },
        { w: "le train", t: "o trem", ex: "Le train part à midi.", ext: "O trem parte ao meio-dia." },
        { w: "l'avion", t: "o avião", ex: "Nous allons prendre l'avion.", ext: "Nós vamos pegar o avião." },
        { w: "l'aéroport", t: "o aeroporto", ex: "Elle est arrivée à l'aéroport en taxi.", ext: "Ela chegou ao aeroporto de táxi." },
        { w: "la valise", t: "a mala", ex: "Ma valise est trop lourde.", ext: "Minha mala está pesada demais." },
        { w: "le passeport", t: "o passaporte", ex: "N'oublie pas ton passeport !", ext: "Não esqueça o seu passaporte!" },
        { w: "l'hôtel", t: "o hotel", ex: "Nous sommes restés dans un petit hôtel.", ext: "Nós ficamos em um hotel pequeno." },
        { w: "la réservation", t: "a reserva", ex: "J'ai une réservation au nom de Silva.", ext: "Tenho uma reserva em nome de Silva." },
        { w: "partir", t: "partir / ir embora", ex: "Ils sont partis hier matin.", ext: "Eles partiram ontem de manhã." },
        { w: "arriver", t: "chegar", ex: "Je suis arrivé en retard.", ext: "Eu cheguei atrasado." },
        { w: "le départ", t: "a partida / a saída", ex: "Le départ est prévu à huit heures.", ext: "A partida está prevista para as oito horas." },
        { w: "le retard", t: "o atraso", ex: "Le train a vingt minutes de retard.", ext: "O trem está com vinte minutos de atraso." },
        { w: "le quai", t: "a plataforma", ex: "Le train arrive au quai numéro cinq.", ext: "O trem chega à plataforma número cinco." }
      ],
      grammar: [
        {
          title: "Passé composé com être e concordância",
          explain: "Alguns verbos, quase todos de movimento ou mudança de estado, formam o passé composé com être: aller, venir, arriver, partir, entrer, sortir, monter, descendre, rester, tomber, naître, mourir, retourner, e seus derivados (revenir, devenir, rentrer). Com être, o particípio concorda com o sujeito em gênero e número: acrescenta-se -e no feminino e -s no plural. O erro típico do brasileiro é usar avoir com todos os verbos e dizer \"J'ai allé\"; o correto é \"Je suis allé\". Essa concordância geralmente não muda a pronúncia, mas é obrigatória na escrita.",
          examples: [
            { s: "Je suis allé à Paris.", t: "Eu fui a Paris. (homem falando)" },
            { s: "Elle est arrivée hier.", t: "Ela chegou ontem." },
            { s: "Nous sommes partis à six heures.", t: "Nós partimos às seis horas." },
            { s: "Elles sont restées à l'hôtel.", t: "Elas ficaram no hotel." }
          ]
        },
        {
          title: "Futur proche: aller + infinitivo",
          explain: "Para falar de planos e de um futuro próximo, use o presente de aller + infinitivo, igual ao nosso \"vou viajar\": je vais partir, tu vas partir, il va partir, nous allons partir. Na negação, ne e pas ficam em volta de aller: \"Je ne vais pas partir\". Não coloque preposição entre aller e o infinitivo: \"Je vais à voyager\" está errado. É a forma de futuro mais comum na conversa.",
          examples: [
            { s: "Je vais acheter un billet.", t: "Eu vou comprar uma passagem." },
            { s: "Nous allons visiter Rome cet été.", t: "Nós vamos visitar Roma neste verão." },
            { s: "Il ne va pas prendre l'avion.", t: "Ele não vai pegar o avião." },
            { s: "Qu'est-ce que tu vas faire demain ?", t: "O que você vai fazer amanhã?" }
          ]
        }
      ],
      phrases: [
        { s: "Un aller-retour pour Lyon, s'il vous plaît.", t: "Uma ida e volta para Lyon, por favor." },
        { s: "À quelle heure part le train ?", t: "A que horas parte o trem?" },
        { s: "J'ai réservé une chambre pour deux nuits.", t: "Reservei um quarto para duas noites." },
        { s: "Bon voyage !", t: "Boa viagem!" },
        { s: "Où est-ce que je peux acheter un billet ?", t: "Onde posso comprar uma passagem?" },
        { s: "Le vol est annulé.", t: "O voo foi cancelado." }
      ],
      quiz: [
        { q: "Complete: Elle est ___ à Paris.", options: ["allé", "allés", "aller", "allée"], a: 3, why: "Com être, o particípio concorda com o sujeito feminino: allée." },
        { q: "Complete: Ils ___ partis hier.", options: ["ont", "sont", "vont", "est"], a: 1, why: "Partir forma o passé composé com être: ils sont partis." },
        { q: "Complete: Je ___ acheter un billet demain.", options: ["vais", "vas", "suis", "ai"], a: 0, why: "Futur proche: aller no presente + infinitivo: je vais acheter." },
        { q: "Qual destes verbos forma o passé composé com être?", options: ["manger", "voir", "arriver", "acheter"], a: 2, why: "Arriver é verbo de movimento e usa être: je suis arrivé." },
        { q: "Complete: Nous allons ___ en train.", options: ["voyagé", "voyageons", "voyagent", "voyager"], a: 3, why: "Depois de aller no futur proche vem o infinitivo: voyager." },
        { q: "O que significa \"le retard\"?", options: ["o retorno", "o atraso", "a reserva", "a partida"], a: 1, why: "Le retard = o atraso; a partida é \"le départ\"." }
      ]
    },
    {
      id: "fr-a2-3",
      title: "Compras e roupas",
      desc: "Comprar roupas, comparar produtos e apontar o que você quer.",
      vocab: [
        { w: "le vêtement", t: "a roupa", ex: "J'ai besoin de vêtements chauds.", ext: "Preciso de roupas quentes." },
        { w: "la chemise", t: "a camisa", ex: "Cette chemise est trop petite.", ext: "Esta camisa está pequena demais." },
        { w: "le pantalon", t: "a calça", ex: "Il porte un pantalon noir.", ext: "Ele está usando uma calça preta." },
        { w: "la robe", t: "o vestido", ex: "Elle a acheté une robe rouge.", ext: "Ela comprou um vestido vermelho." },
        { w: "les chaussures", t: "os sapatos", ex: "Ces chaussures sont confortables.", ext: "Estes sapatos são confortáveis." },
        { w: "le manteau", t: "o casaco", ex: "Mets ton manteau, il fait froid.", ext: "Vista seu casaco, está frio." },
        { w: "la taille", t: "o tamanho", ex: "Quelle est votre taille ?", ext: "Qual é o seu tamanho?" },
        { w: "le prix", t: "o preço", ex: "Le prix est sur l'étiquette.", ext: "O preço está na etiqueta." },
        { w: "cher", t: "caro", ex: "Ce manteau est trop cher.", ext: "Este casaco é caro demais." },
        { w: "bon marché", t: "barato", ex: "Ce magasin est bon marché.", ext: "Esta loja é barata." },
        { w: "essayer", t: "experimentar / tentar", ex: "Je peux essayer cette robe ?", ext: "Posso experimentar este vestido?" },
        { w: "payer", t: "pagar", ex: "Vous payez comment ?", ext: "Como o senhor vai pagar?" },
        { w: "la carte bancaire", t: "o cartão do banco", ex: "Je paie par carte bancaire.", ext: "Eu pago com cartão." },
        { w: "les soldes", t: "a liquidação", ex: "Les soldes commencent en janvier.", ext: "A liquidação começa em janeiro." }
      ],
      grammar: [
        {
          title: "Comparativos",
          explain: "Para comparar, use plus... que (mais... que), moins... que (menos... que) e aussi... que (tão... quanto) com adjetivos e advérbios. Atenção: o segundo termo é sempre introduzido por \"que\", nunca por \"comme\" nem \"de\". Há formas irregulares: bon vira meilleur (melhor, adjetivo) e bien vira mieux (melhor, advérbio); nunca diga \"plus bon\". Com substantivos usa-se plus de, moins de, autant de.",
          examples: [
            { s: "Cette robe est plus chère que le pantalon.", t: "Este vestido é mais caro que a calça." },
            { s: "Paul est aussi grand que son père.", t: "Paul é tão alto quanto o pai." },
            { s: "Ce magasin est meilleur que l'autre.", t: "Esta loja é melhor que a outra." },
            { s: "Elle parle mieux que moi.", t: "Ela fala melhor do que eu." }
          ]
        },
        {
          title: "Adjetivos demonstrativos: ce, cet, cette, ces",
          explain: "Os demonstrativos concordam com o substantivo: ce (masculino), cette (feminino), ces (plural dos dois gêneros). Antes de substantivo masculino que começa com vogal ou h mudo usa-se cet, para facilitar a pronúncia: cet homme, cet hôtel. O francês não distingue \"este\", \"esse\" e \"aquele\" como o português; quando necessário, acrescenta-se -ci (perto) ou -là (longe) depois do substantivo: ce pull-ci, ce pull-là.",
          examples: [
            { s: "Ce manteau est très beau.", t: "Este casaco é muito bonito." },
            { s: "Cet hôtel est cher.", t: "Este hotel é caro." },
            { s: "Je prends cette chemise.", t: "Vou levar esta camisa." },
            { s: "Ces chaussures sont en solde.", t: "Estes sapatos estão em liquidação." }
          ]
        }
      ],
      phrases: [
        { s: "Je peux vous aider ?", t: "Posso ajudar?" },
        { s: "Je regarde seulement, merci.", t: "Só estou olhando, obrigado." },
        { s: "Vous avez la taille au-dessus ?", t: "Tem um tamanho maior?" },
        { s: "Ça coûte combien ?", t: "Quanto custa?" },
        { s: "Où sont les cabines d'essayage ?", t: "Onde ficam os provadores?" },
        { s: "Je le prends.", t: "Vou levar." }
      ],
      quiz: [
        { q: "Complete: Cette robe est ___ chère que le manteau.", options: ["plus", "très", "beaucoup", "meilleur"], a: 0, why: "Comparativo de superioridade: plus + adjetivo + que." },
        { q: "Complete: ___ pantalon est trop grand.", options: ["Cette", "Cet", "Ce", "Ces"], a: 2, why: "Pantalon é masculino e começa com consoante: ce pantalon." },
        { q: "Qual é o comparativo de \"bon\"?", options: ["plus bon", "meilleur", "mieux", "plus bien"], a: 1, why: "Bon tem comparativo irregular: meilleur." },
        { q: "Complete: ___ homme est le vendeur.", options: ["Ce", "Cette", "Ces", "Cet"], a: 3, why: "Antes de masculino com vogal ou h mudo usa-se cet." },
        { q: "O que significa \"les soldes\"?", options: ["os soldados", "a liquidação", "os saldos bancários", "os salários"], a: 1, why: "Les soldes são as promoções de fim de estação." },
        { q: "Complete: Paul est aussi grand ___ Marc.", options: ["comme", "de", "que", "à"], a: 2, why: "O segundo termo da comparação é sempre introduzido por que." }
      ]
    },
    {
      id: "fr-a2-4",
      title: "Saúde e cuidados diários",
      desc: "Descrever sintomas, ir ao médico e falar da rotina com verbos pronominais.",
      vocab: [
        { w: "la tête", t: "a cabeça", ex: "J'ai mal à la tête.", ext: "Estou com dor de cabeça." },
        { w: "le ventre", t: "a barriga", ex: "L'enfant a mal au ventre.", ext: "A criança está com dor de barriga." },
        { w: "le dos", t: "as costas", ex: "Mon dos me fait mal.", ext: "Minhas costas estão doendo." },
        { w: "la jambe", t: "a perna", ex: "Il s'est cassé la jambe.", ext: "Ele quebrou a perna." },
        { w: "la main", t: "a mão", ex: "Lave-toi les mains avant de manger.", ext: "Lave as mãos antes de comer." },
        { w: "le médecin", t: "o médico", ex: "Je dois aller chez le médecin.", ext: "Preciso ir ao médico." },
        { w: "la pharmacie", t: "a farmácia", ex: "La pharmacie ferme à dix-neuf heures.", ext: "A farmácia fecha às dezenove horas." },
        { w: "le médicament", t: "o remédio", ex: "Prenez ce médicament trois fois par jour.", ext: "Tome este remédio três vezes por dia." },
        { w: "malade", t: "doente", ex: "Elle est malade depuis lundi.", ext: "Ela está doente desde segunda-feira." },
        { w: "la fièvre", t: "a febre", ex: "Tu as de la fièvre ?", ext: "Você está com febre?" },
        { w: "l'ordonnance", t: "a receita médica", ex: "Le médecin m'a donné une ordonnance.", ext: "O médico me deu uma receita." },
        { w: "se lever", t: "levantar-se", ex: "Je me lève à sept heures.", ext: "Eu me levanto às sete horas." },
        { w: "se coucher", t: "deitar-se / ir dormir", ex: "Les enfants se couchent tôt.", ext: "As crianças vão dormir cedo." },
        { w: "se laver", t: "lavar-se", ex: "Il se lave les cheveux tous les jours.", ext: "Ele lava o cabelo todos os dias." }
      ],
      grammar: [
        {
          title: "Verbos pronominais",
          explain: "Os verbos pronominais levam um pronome reflexivo antes do verbo: je me lève, tu te lèves, il/elle se lève, nous nous levons, vous vous levez, ils/elles se lèvent. Diferente do português falado no Brasil, o pronome nunca pode ser omitido nem vir depois do verbo: \"Je lève\" ou \"Je lève-me\" estão errados. Na negação: \"Je ne me lève pas\". No passé composé, todos usam être e o particípio em geral concorda com o sujeito: \"Elle s'est levée\".",
          examples: [
            { s: "Je me couche à onze heures.", t: "Eu vou dormir às onze horas." },
            { s: "Tu te lèves tôt ?", t: "Você se levanta cedo?" },
            { s: "Nous ne nous reposons pas assez.", t: "Nós não descansamos o suficiente." },
            { s: "Elle s'est levée tard dimanche.", t: "Ela se levantou tarde no domingo." }
          ]
        },
        {
          title: "Avoir mal à e as partes do corpo",
          explain: "Para dizer que algo dói, usa-se avoir mal à + artigo definido + parte do corpo, com as contrações: au (à + le), à la, à l', aux (à + les). Em francês não se usa o possessivo com partes do corpo quando o dono é evidente: \"J'ai mal à la tête\" e não \"à ma tête\"; \"Je me lave les mains\" e não \"mes mains\". O erro típico do brasileiro é traduzir literalmente \"estou com dor de\" usando être.",
          examples: [
            { s: "J'ai mal au dos.", t: "Estou com dor nas costas." },
            { s: "Elle a mal à la gorge.", t: "Ela está com dor de garganta." },
            { s: "Il a mal aux dents.", t: "Ele está com dor de dente." },
            { s: "Où est-ce que vous avez mal ?", t: "Onde o senhor sente dor?" }
          ]
        }
      ],
      phrases: [
        { s: "Je ne me sens pas bien.", t: "Não estou me sentindo bem." },
        { s: "Je voudrais prendre rendez-vous avec le docteur.", t: "Eu gostaria de marcar uma consulta com o doutor." },
        { s: "J'ai de la fièvre et je tousse.", t: "Estou com febre e tossindo." },
        { s: "Je suis allergique à la pénicilline.", t: "Sou alérgico à penicilina." },
        { s: "Soigne-toi bien !", t: "Cuide-se bem!" },
        { s: "Appelez une ambulance !", t: "Chamem uma ambulância!" }
      ],
      quiz: [
        { q: "Complete: Je ___ lève à sept heures.", options: ["se", "te", "me", "nous"], a: 2, why: "O pronome reflexivo de je é me." },
        { q: "Complete: J'ai mal ___ tête.", options: ["à la", "au", "à ma", "de"], a: 0, why: "Tête é feminino: avoir mal à la tête, sem possessivo." },
        { q: "Complete: Elle s'est ___ tard.", options: ["couché", "coucher", "couchés", "couchée"], a: 3, why: "Com verbo pronominal usa-se être e o particípio concorda com o sujeito feminino." },
        { q: "Complete: Il a mal ___ dos.", options: ["à le", "au", "à la", "aux"], a: 1, why: "à + le dos = au dos." },
        { q: "Qual frase negativa está correta?", options: ["Je ne me lève pas tôt.", "Je me ne lève pas tôt.", "Je ne lève me pas tôt.", "Je me lève ne pas tôt."], a: 0, why: "Ne vem antes do pronome reflexivo e pas depois do verbo." },
        { q: "O que significa \"l'ordonnance\"?", options: ["a ordem", "a ambulância", "a receita médica", "a consulta"], a: 2, why: "L'ordonnance é o documento com os remédios prescritos pelo médico." }
      ]
    },
    {
      id: "fr-a2-5",
      title: "Restaurante e convites",
      desc: "Pedir no restaurante, convidar, aceitar e recusar, usando os pronomes de objeto direto.",
      vocab: [
        { w: "la carte", t: "o cardápio", ex: "La carte, s'il vous plaît.", ext: "O cardápio, por favor." },
        { w: "le plat", t: "o prato (comida)", ex: "Quel est le plat du jour ?", ext: "Qual é o prato do dia?" },
        { w: "l'entrée", t: "a entrada", ex: "Comme entrée, je prends la soupe.", ext: "De entrada, vou querer a sopa." },
        { w: "le dessert", t: "a sobremesa", ex: "Vous voulez un dessert ?", ext: "Vocês querem uma sobremesa?" },
        { w: "l'addition", t: "a conta", ex: "L'addition, s'il vous plaît.", ext: "A conta, por favor." },
        { w: "le serveur", t: "o garçom", ex: "Le serveur apporte les plats.", ext: "O garçom traz os pratos." },
        { w: "commander", t: "pedir (no restaurante)", ex: "Vous êtes prêts à commander ?", ext: "Vocês estão prontos para pedir?" },
        { w: "le pourboire", t: "a gorjeta", ex: "J'ai laissé un pourboire.", ext: "Eu deixei uma gorjeta." },
        { w: "la boisson", t: "a bebida", ex: "Et comme boisson ?", ext: "E para beber?" },
        { w: "délicieux", t: "delicioso", ex: "Ce gâteau est délicieux.", ext: "Este bolo está delicioso." },
        { w: "inviter", t: "convidar", ex: "Je t'invite à dîner samedi.", ext: "Eu te convido para jantar no sábado." },
        { w: "accepter", t: "aceitar", ex: "Elle a accepté l'invitation.", ext: "Ela aceitou o convite." },
        { w: "refuser", t: "recusar", ex: "Il a refusé de venir.", ext: "Ele recusou vir." },
        { w: "le rendez-vous", t: "o encontro / o compromisso", ex: "J'ai rendez-vous à midi.", ext: "Tenho um compromisso ao meio-dia." }
      ],
      grammar: [
        {
          title: "Pronomes de objeto direto: le, la, l', les",
          explain: "Para não repetir um substantivo que é objeto direto, usa-se le (masculino), la (feminino), l' (antes de vogal) ou les (plural); para pessoas também me, te, nous, vous. O pronome fica antes do verbo conjugado: \"Je la connais\". Com dois verbos, fica antes do infinitivo: \"Je vais le prendre\". No português do Brasil dizemos \"eu conheço ela\" ou simplesmente omitimos o objeto, mas em francês \"Je connais elle\" é erro e o pronome não pode ser omitido.",
          examples: [
            { s: "Tu connais Marie ? Oui, je la connais.", t: "Você conhece a Marie? Sim, eu a conheço." },
            { s: "Le dessert ? Je le prends.", t: "A sobremesa? Eu quero." },
            { s: "Les clés, je ne les trouve pas.", t: "As chaves, não as encontro." },
            { s: "Je vais l'inviter demain.", t: "Vou convidá-lo amanhã." }
          ]
        },
        {
          title: "Vouloir, pouvoir e devoir",
          explain: "Esses três verbos são irregulares e seguidos de infinitivo, sem preposição. Vouloir (querer): je veux, tu veux, il veut, nous voulons, vous voulez, ils veulent. Pouvoir (poder): je peux, tu peux, il peut, nous pouvons, vous pouvez, ils peuvent. Devoir (dever): je dois, tu dois, il doit, nous devons, vous devez, ils doivent. Para pedir com educação, prefira \"je voudrais\" a \"je veux\", que soa brusco.",
          examples: [
            { s: "Je voudrais une table pour deux.", t: "Eu gostaria de uma mesa para dois." },
            { s: "Tu peux venir ce soir ?", t: "Você pode vir hoje à noite?" },
            { s: "Nous devons partir tôt.", t: "Nós precisamos sair cedo." },
            { s: "Ils veulent commander.", t: "Eles querem pedir." }
          ]
        }
      ],
      phrases: [
        { s: "Vous avez choisi ?", t: "Já escolheram?" },
        { s: "Je vais prendre le plat du jour.", t: "Vou querer o prato do dia." },
        { s: "Ça te dit d'aller au restaurant ?", t: "Que tal irmos ao restaurante?" },
        { s: "Avec plaisir !", t: "Com prazer!" },
        { s: "Désolé, je ne suis pas libre.", t: "Desculpe, não estou livre." },
        { s: "On se retrouve à quelle heure ?", t: "A que horas a gente se encontra?" }
      ],
      quiz: [
        { q: "Complete: Tu connais Marie ? Oui, je ___ connais.", options: ["le", "la", "les", "elle"], a: 1, why: "Marie é feminino singular: pronome la, antes do verbo." },
        { q: "Complete: Nous ___ commander.", options: ["voulez", "veulent", "veux", "voulons"], a: 3, why: "Com nous, vouloir fica: nous voulons." },
        { q: "Qual frase está correta?", options: ["Je vais le prendre.", "Je le vais prendre.", "Je vais prendre le.", "Je vais prendre il."], a: 0, why: "Com dois verbos, o pronome fica antes do infinitivo." },
        { q: "Complete: L'addition ? Je ___ paie.", options: ["le", "les", "la", "lui"], a: 2, why: "L'addition é feminino: je la paie." },
        { q: "Complete: Ils ___ partir tôt.", options: ["devons", "doivent", "doit", "devez"], a: 1, why: "Com ils, devoir fica: ils doivent." },
        { q: "O que significa \"le pourboire\"?", options: ["a bebida", "a conta", "o brinde", "a gorjeta"], a: 3, why: "Le pourboire é o dinheiro deixado para o garçom." }
      ]
    },
    {
      id: "fr-a2-6",
      title: "Clima e estações",
      desc: "Falar do tempo, das estações e usar os pronomes indiretos e outras negações.",
      vocab: [
        { w: "le temps", t: "o tempo (clima)", ex: "Quel temps fait-il aujourd'hui ?", ext: "Como está o tempo hoje?" },
        { w: "le soleil", t: "o sol", ex: "Il y a du soleil ce matin.", ext: "Está fazendo sol hoje de manhã." },
        { w: "la pluie", t: "a chuva", ex: "Je n'aime pas la pluie.", ext: "Eu não gosto de chuva." },
        { w: "la neige", t: "a neve", ex: "Les enfants jouent dans la neige.", ext: "As crianças brincam na neve." },
        { w: "le vent", t: "o vento", ex: "Il y a beaucoup de vent.", ext: "Está ventando muito." },
        { w: "chaud", t: "quente", ex: "Il fait chaud en été.", ext: "Faz calor no verão." },
        { w: "froid", t: "frio", ex: "Il fait très froid ce soir.", ext: "Está muito frio hoje à noite." },
        { w: "la saison", t: "a estação do ano", ex: "Quelle est ta saison préférée ?", ext: "Qual é a sua estação preferida?" },
        { w: "l'été", t: "o verão", ex: "En été, nous allons à la mer.", ext: "No verão nós vamos à praia." },
        { w: "l'hiver", t: "o inverno", ex: "En hiver, il neige souvent ici.", ext: "No inverno neva com frequência aqui." },
        { w: "le printemps", t: "a primavera", ex: "Au printemps, les arbres sont en fleurs.", ext: "Na primavera as árvores ficam floridas." },
        { w: "l'automne", t: "o outono", ex: "En automne, les feuilles tombent.", ext: "No outono as folhas caem." },
        { w: "le nuage", t: "a nuvem", ex: "Il y a de gros nuages gris.", ext: "Há grandes nuvens cinzentas." },
        { w: "l'orage", t: "a tempestade (com trovões)", ex: "Un orage est annoncé pour ce soir.", ext: "Está prevista uma tempestade para hoje à noite." }
      ],
      grammar: [
        {
          title: "Pronomes de objeto indireto: lui e leur",
          explain: "Quando o verbo pede a preposição à + pessoa (parler à, téléphoner à, donner à, écrire à, dire à), substitui-se o complemento por lui (singular, masculino ou feminino) ou leur (plural); nas outras pessoas usa-se me, te, nous, vous. O pronome fica antes do verbo: \"Je lui parle\" (Eu falo com ele/ela). Atenção: lui serve para os dois gêneros, e leur como pronome nunca leva s. O erro típico do brasileiro é dizer \"Je téléphone lui\" ou usar le/la com esses verbos.",
          examples: [
            { s: "Je téléphone à Paul. Je lui téléphone.", t: "Eu telefono para o Paul. Eu telefono para ele." },
            { s: "Elle écrit à ses parents. Elle leur écrit.", t: "Ela escreve para os pais. Ela escreve para eles." },
            { s: "Tu lui as dit la vérité ?", t: "Você disse a verdade a ele/ela?" },
            { s: "Il me donne son parapluie.", t: "Ele me dá o guarda-chuva dele." }
          ]
        },
        {
          title: "Outras negações: ne... plus, jamais, rien, personne",
          explain: "Além de ne... pas, existem: ne... plus (não... mais), ne... jamais (nunca), ne... rien (nada), ne... personne (ninguém). Elas substituem o pas: nunca use pas junto com jamais, rien ou personne. No passé composé, plus, jamais e rien ficam entre o auxiliar e o particípio (\"Je n'ai rien vu\"), mas personne vem depois do particípio (\"Je n'ai vu personne\"). Para falar do tempo usa-se o impessoal \"il\": il pleut, il neige, il fait beau.",
          examples: [
            { s: "Il ne pleut plus.", t: "Não está mais chovendo." },
            { s: "Il ne neige jamais à Rio.", t: "Nunca neva no Rio." },
            { s: "Je ne vois rien avec ce brouillard.", t: "Não vejo nada com esta neblina." },
            { s: "Il n'y a personne dans la rue.", t: "Não há ninguém na rua." }
          ]
        }
      ],
      phrases: [
        { s: "Il fait beau aujourd'hui.", t: "O tempo está bom hoje." },
        { s: "Il pleut des cordes.", t: "Está chovendo muito forte." },
        { s: "Quel temps de chien !", t: "Que tempo horrível!" },
        { s: "Il fait combien dehors ?", t: "Quantos graus está fazendo lá fora?" },
        { s: "Prends un parapluie.", t: "Leve um guarda-chuva." },
        { s: "J'ai froid.", t: "Estou com frio." }
      ],
      quiz: [
        { q: "Substitua: Je téléphone à Paul. Je ___ téléphone.", options: ["le", "la", "lui", "leur"], a: 2, why: "Téléphoner à + pessoa no singular: pronome lui." },
        { q: "Complete (\"não chove mais\"): Il ne pleut ___.", options: ["plus", "rien", "personne", "pas plus"], a: 0, why: "Ne... plus = não... mais." },
        { q: "Substitua: Je parle à mes parents. Je ___ parle.", options: ["les", "lui", "leurs", "leur"], a: 3, why: "Plural indireto: leur, sem s." },
        { q: "Complete (\"não vejo nada\"): Je ne vois ___.", options: ["jamais", "rien", "personne", "pas rien"], a: 1, why: "Ne... rien = nada; não se usa pas junto." },
        { q: "O que significa \"l'orage\"?", options: ["a laranja", "o orvalho", "a tempestade com trovões", "a neblina"], a: 2, why: "L'orage é a tempestade com raios e trovões." },
        { q: "Complete (\"nunca\"): Elle ne sort ___ en hiver.", options: ["jamais", "pas jamais", "rien", "personne"], a: 0, why: "Ne... jamais = nunca, sem pas." }
      ]
    }
  ]
};
