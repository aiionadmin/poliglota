window.READINGS = window.READINGS || {};
window.READINGS.fr = (window.READINGS.fr || []).concat([
  {
    id: "fr-r-a1-1",
    level: "A1",
    kind: "diálogo",
    title: "Au café",
    titlePt: "No café",
    lines: [
      { s: "Serveur : Bonjour madame ! Vous désirez ?", t: "Garçom: Bom dia, senhora! O que deseja?" },
      { s: "Cliente : Bonjour ! Un café au lait, s'il vous plaît.", t: "Cliente: Bom dia! Um café com leite, por favor." },
      { s: "Serveur : Très bien. Et avec ça ?", t: "Garçom: Muito bem. E mais alguma coisa?" },
      { s: "Cliente : Vous avez des croissants ?", t: "Cliente: Vocês têm croissants?" },
      { s: "Serveur : Oui, ils sont très bons.", t: "Garçom: Sim, eles são muito bons." },
      { s: "Cliente : Alors, un croissant aussi.", t: "Cliente: Então, um croissant também." },
      { s: "Serveur : Voilà votre café et votre croissant.", t: "Garçom: Aqui estão o seu café e o seu croissant." },
      { s: "Cliente : Merci ! C'est combien ?", t: "Cliente: Obrigada! Quanto é?" },
      { s: "Serveur : Ça fait quatre euros.", t: "Garçom: São quatro euros." },
      { s: "Cliente : Voilà. Bonne journée !", t: "Cliente: Aqui está. Tenha um bom dia!" }
    ],
    words: [
      { w: "désirer", t: "desejar" },
      { w: "un café au lait", t: "um café com leite" },
      { w: "s'il vous plaît", t: "por favor" },
      { w: "aussi", t: "também" },
      { w: "C'est combien ?", t: "Quanto é?" },
      { w: "Bonne journée !", t: "Tenha um bom dia!" }
    ],
    quiz: [
      { q: "O que a cliente pede para beber?", options: ["Um chá", "Um café com leite", "Um suco de laranja", "Uma água"], a: 1, why: "Ela diz: « Un café au lait, s'il vous plaît. »" },
      { q: "O que ela pede para comer?", options: ["Um croissant", "Um sanduíche", "Um bolo", "Nada"], a: 0, why: "Ela diz: « Alors, un croissant aussi. »" },
      { q: "Como são os croissants, segundo o garçom?", options: ["Caros", "Pequenos", "Quentes", "Muito bons"], a: 3, why: "O garçom diz: « Oui, ils sont très bons. »" },
      { q: "Quanto a cliente paga?", options: ["Dois euros", "Três euros", "Quatro euros", "Cinco euros"], a: 2, why: "O garçom diz: « Ça fait quatre euros. »" }
    ]
  },
  {
    id: "fr-r-a1-2",
    level: "A1",
    kind: "história",
    title: "Ma famille",
    titlePt: "Minha família",
    lines: [
      { s: "Je m'appelle Camille et j'ai vingt ans.", t: "Eu me chamo Camille e tenho vinte anos." },
      { s: "J'habite à Bordeaux avec ma famille.", t: "Moro em Bordeaux com a minha família." },
      { s: "Mon père s'appelle Paul, il est professeur.", t: "Meu pai se chama Paul, ele é professor." },
      { s: "Ma mère travaille dans un hôpital.", t: "Minha mãe trabalha em um hospital." },
      { s: "J'ai un frère et une sœur.", t: "Tenho um irmão e uma irmã." },
      { s: "Mon frère a quinze ans.", t: "Meu irmão tem quinze anos." },
      { s: "Ma petite sœur aime beaucoup les animaux.", t: "Minha irmãzinha gosta muito de animais." },
      { s: "Nous avons un chien noir.", t: "Nós temos um cachorro preto." },
      { s: "Le dimanche, nous mangeons chez ma grand-mère.", t: "Aos domingos, comemos na casa da minha avó." }
    ],
    words: [
      { w: "habiter", t: "morar" },
      { w: "le père", t: "o pai" },
      { w: "la sœur", t: "a irmã" },
      { w: "travailler", t: "trabalhar" },
      { w: "le chien", t: "o cachorro" },
      { w: "le dimanche", t: "aos domingos" }
    ],
    quiz: [
      { q: "Onde Camille mora?", options: ["Em Paris", "Em Lyon", "Em Bordeaux", "Em Marselha"], a: 2, why: "Ela diz: « J'habite à Bordeaux avec ma famille. »" },
      { q: "Qual é a profissão do pai?", options: ["Professor", "Médico", "Padeiro", "Motorista"], a: 0, why: "O texto diz: « Mon père s'appelle Paul, il est professeur. »" },
      { q: "Quantos anos tem o irmão?", options: ["Dez", "Doze", "Vinte", "Quinze"], a: 3, why: "O texto diz: « Mon frère a quinze ans. »" },
      { q: "Onde a família come aos domingos?", options: ["No restaurante", "Na casa da avó", "No parque", "No hospital"], a: 1, why: "O texto diz: « Le dimanche, nous mangeons chez ma grand-mère. »" }
    ]
  },
  {
    id: "fr-r-a1-3",
    level: "A1",
    kind: "diálogo",
    title: "À la boulangerie",
    titlePt: "Na padaria",
    lines: [
      { s: "Boulangère : Bonjour monsieur !", t: "Padeira: Bom dia, senhor!" },
      { s: "Client : Bonjour ! Je voudrais une baguette.", t: "Cliente: Bom dia! Eu queria uma baguete." },
      { s: "Boulangère : Une baguette, d'accord. C'est tout ?", t: "Padeira: Uma baguete, certo. É só isso?" },
      { s: "Client : Non, je voudrais aussi deux pains au chocolat.", t: "Cliente: Não, eu queria também dois pães de chocolate." },
      { s: "Boulangère : Désolée, il y a un seul pain au chocolat.", t: "Padeira: Desculpe, só tem um pão de chocolate." },
      { s: "Client : Alors, un pain au chocolat et une tarte aux pommes.", t: "Cliente: Então, um pão de chocolate e uma torta de maçã." },
      { s: "Boulangère : Très bien. Ça fait six euros cinquante.", t: "Padeira: Muito bem. São seis euros e cinquenta." },
      { s: "Client : Je peux payer par carte ?", t: "Cliente: Posso pagar com cartão?" },
      { s: "Boulangère : Bien sûr. Merci et à demain !", t: "Padeira: Claro. Obrigada e até amanhã!" }
    ],
    words: [
      { w: "je voudrais", t: "eu queria / eu gostaria" },
      { w: "C'est tout ?", t: "É só isso?" },
      { w: "désolé(e)", t: "desculpe" },
      { w: "la tarte aux pommes", t: "a torta de maçã" },
      { w: "payer par carte", t: "pagar com cartão" },
      { w: "à demain", t: "até amanhã" }
    ],
    quiz: [
      { q: "O que o cliente pede primeiro?", options: ["Um croissant", "Uma torta", "Um café", "Uma baguete"], a: 3, why: "Ele diz: « Je voudrais une baguette. »" },
      { q: "Quantos pães de chocolate há na padaria?", options: ["Um", "Dois", "Três", "Nenhum"], a: 0, why: "A padeira diz: « Il y a un seul pain au chocolat. »" },
      { q: "Quanto custa a compra?", options: ["Cinco euros", "Seis euros", "Seis euros e cinquenta", "Sete euros"], a: 2, why: "A padeira diz: « Ça fait six euros cinquante. »" },
      { q: "Como o cliente quer pagar?", options: ["Em dinheiro", "Com cartão", "Com cheque", "Amanhã"], a: 1, why: "Ele pergunta: « Je peux payer par carte ? »" }
    ]
  },
  {
    id: "fr-r-a1-4",
    level: "A1",
    kind: "história",
    title: "La journée de Thomas",
    titlePt: "O dia de Thomas",
    lines: [
      { s: "Thomas se lève à sept heures.", t: "Thomas se levanta às sete horas." },
      { s: "Il prend une douche et il s'habille.", t: "Ele toma um banho e se veste." },
      { s: "Au petit-déjeuner, il mange du pain avec du beurre.", t: "No café da manhã, ele come pão com manteiga." },
      { s: "Il va au travail en métro.", t: "Ele vai para o trabalho de metrô." },
      { s: "Il travaille dans un bureau au centre-ville.", t: "Ele trabalha em um escritório no centro da cidade." },
      { s: "À midi, il déjeune avec ses collègues.", t: "Ao meio-dia, ele almoça com os colegas." },
      { s: "Il finit son travail à dix-huit heures.", t: "Ele termina o trabalho às dezoito horas." },
      { s: "Le soir, il regarde un film.", t: "À noite, ele assiste a um filme." },
      { s: "Il se couche vers onze heures.", t: "Ele vai dormir por volta das onze horas." }
    ],
    words: [
      { w: "se lever", t: "levantar-se" },
      { w: "le petit-déjeuner", t: "o café da manhã" },
      { w: "le bureau", t: "o escritório" },
      { w: "déjeuner", t: "almoçar" },
      { w: "le soir", t: "à noite" },
      { w: "se coucher", t: "deitar-se, ir dormir" }
    ],
    quiz: [
      { q: "A que horas Thomas se levanta?", options: ["Às seis", "Às sete", "Às oito", "Às nove"], a: 1, why: "O texto diz: « Thomas se lève à sept heures. »" },
      { q: "Como ele vai para o trabalho?", options: ["De metrô", "De carro", "De ônibus", "A pé"], a: 0, why: "O texto diz: « Il va au travail en métro. »" },
      { q: "Com quem ele almoça?", options: ["Sozinho", "Com a família", "Com os colegas", "Com um amigo de infância"], a: 2, why: "O texto diz: « À midi, il déjeune avec ses collègues. »" },
      { q: "O que ele faz à noite?", options: ["Lê um livro", "Cozinha", "Pratica esporte", "Assiste a um filme"], a: 3, why: "O texto diz: « Le soir, il regarde un film. »" }
    ]
  },
  {
    id: "fr-r-a1-5",
    level: "A1",
    kind: "mensagem",
    title: "Un message à Léa",
    titlePt: "Uma mensagem para Léa",
    lines: [
      { s: "Salut Léa ! Ça va ?", t: "Oi, Léa! Tudo bem?" },
      { s: "Samedi, c'est mon anniversaire.", t: "Sábado é o meu aniversário." },
      { s: "Je fais une petite fête chez moi.", t: "Vou fazer uma festinha na minha casa." },
      { s: "La fête commence à vingt heures.", t: "A festa começa às vinte horas." },
      { s: "Mon adresse est douze, rue des Lilas.", t: "Meu endereço é rua des Lilas, número doze." },
      { s: "Il y a de la musique et un gros gâteau.", t: "Tem música e um bolo grande." },
      { s: "Tu peux venir avec ton copain.", t: "Você pode vir com o seu namorado." },
      { s: "Réponds-moi vite, s'il te plaît !", t: "Me responda logo, por favor!" },
      { s: "Bisous, Hugo.", t: "Beijos, Hugo." }
    ],
    words: [
      { w: "l'anniversaire", t: "o aniversário" },
      { w: "la fête", t: "a festa" },
      { w: "chez moi", t: "na minha casa" },
      { w: "le gâteau", t: "o bolo" },
      { w: "venir", t: "vir" },
      { w: "bisous", t: "beijos" }
    ],
    quiz: [
      { q: "Quando é o aniversário de Hugo?", options: ["Sexta-feira", "Domingo", "Sábado", "Hoje"], a: 2, why: "Ele escreve: « Samedi, c'est mon anniversaire. »" },
      { q: "Onde é a festa?", options: ["Em um restaurante", "Na casa de Léa", "Em um bar", "Na casa de Hugo"], a: 3, why: "Ele escreve: « Je fais une petite fête chez moi. »" },
      { q: "A que horas a festa começa?", options: ["Às vinte horas", "Às dezoito horas", "Às doze horas", "Às vinte e duas horas"], a: 0, why: "Ele escreve: « La fête commence à vingt heures. »" },
      { q: "Com quem Léa pode ir?", options: ["Com a irmã", "Com o namorado", "Com os pais", "Com o cachorro"], a: 1, why: "Ele escreve: « Tu peux venir avec ton copain. »" }
    ]
  },
  {
    id: "fr-r-a1-6",
    level: "A1",
    kind: "diálogo",
    title: "Où est la gare ?",
    titlePt: "Onde fica a estação?",
    lines: [
      { s: "Touriste : Excusez-moi, où est la gare ?", t: "Turista: Com licença, onde fica a estação de trem?" },
      { s: "Passante : La gare ? Ce n'est pas loin.", t: "Pedestre: A estação? Não é longe." },
      { s: "Passante : Vous allez tout droit.", t: "Pedestre: O senhor segue em frente." },
      { s: "Passante : Après la banque, vous tournez à gauche.", t: "Pedestre: Depois do banco, o senhor vira à esquerda." },
      { s: "Touriste : À gauche après la banque, d'accord.", t: "Turista: À esquerda depois do banco, certo." },
      { s: "Passante : La gare est en face du parc.", t: "Pedestre: A estação fica em frente ao parque." },
      { s: "Touriste : C'est à combien de minutes à pied ?", t: "Turista: Fica a quantos minutos a pé?" },
      { s: "Passante : Dix minutes, pas plus.", t: "Pedestre: Dez minutos, não mais que isso." },
      { s: "Touriste : Merci beaucoup, madame !", t: "Turista: Muito obrigado, senhora!" },
      { s: "Passante : De rien. Bon voyage !", t: "Pedestre: De nada. Boa viagem!" }
    ],
    words: [
      { w: "la gare", t: "a estação de trem" },
      { w: "loin", t: "longe" },
      { w: "tout droit", t: "em frente, reto" },
      { w: "à gauche", t: "à esquerda" },
      { w: "en face de", t: "em frente a" },
      { w: "à pied", t: "a pé" }
    ],
    quiz: [
      { q: "O que o turista procura?", options: ["A estação de trem", "O banco", "O parque", "Um hotel"], a: 0, why: "Ele pergunta: « Excusez-moi, où est la gare ? »" },
      { q: "Onde ele deve virar à esquerda?", options: ["Antes do parque", "Depois da padaria", "Depois do banco", "Na primeira rua"], a: 2, why: "A pedestre diz: « Après la banque, vous tournez à gauche. »" },
      { q: "Onde fica a estação?", options: ["Ao lado do banco", "Em frente ao parque", "Atrás da igreja", "Longe do centro"], a: 1, why: "A pedestre diz: « La gare est en face du parc. »" },
      { q: "Quanto tempo leva a pé?", options: ["Cinco minutos", "Vinte minutos", "Meia hora", "Dez minutos"], a: 3, why: "A pedestre diz: « Dix minutes, pas plus. »" }
    ]
  },
  {
    id: "fr-r-a2-1",
    level: "A2",
    kind: "e-mail",
    title: "Un week-end à Lyon",
    titlePt: "Um fim de semana em Lyon",
    lines: [
      { s: "Chère Sophie, j'espère que tu vas bien.", t: "Querida Sophie, espero que você esteja bem." },
      { s: "Le week-end dernier, je suis allée à Lyon avec Marc.", t: "No fim de semana passado, fui a Lyon com o Marc." },
      { s: "Nous avons pris le train samedi matin.", t: "Pegamos o trem no sábado de manhã." },
      { s: "Le voyage a duré seulement deux heures.", t: "A viagem durou apenas duas horas." },
      { s: "Nous avons visité la vieille ville à pied.", t: "Visitamos a cidade velha a pé." },
      { s: "Le soir, nous avons dîné dans un petit restaurant typique.", t: "À noite, jantamos em um pequeno restaurante típico." },
      { s: "J'ai goûté des quenelles et c'était délicieux.", t: "Provei quenelles e estava delicioso." },
      { s: "Dimanche, il a plu toute la journée.", t: "No domingo, choveu o dia inteiro." },
      { s: "Alors nous sommes restés longtemps au musée des Beaux-Arts.", t: "Então ficamos muito tempo no museu de Belas-Artes." },
      { s: "Nous sommes rentrés fatigués mais très contents.", t: "Voltamos cansados, mas muito contentes." },
      { s: "La prochaine fois, tu dois venir avec nous !", t: "Da próxima vez, você tem que vir conosco!" }
    ],
    words: [
      { w: "le week-end dernier", t: "o fim de semana passado" },
      { w: "durer", t: "durar" },
      { w: "goûter", t: "provar" },
      { w: "il a plu", t: "choveu" },
      { w: "rentrer", t: "voltar para casa" },
      { w: "la prochaine fois", t: "da próxima vez" }
    ],
    quiz: [
      { q: "Como eles foram a Lyon?", options: ["De carro", "De avião", "De trem", "De ônibus"], a: 2, why: "O texto diz: « Nous avons pris le train samedi matin. »" },
      { q: "Quanto tempo durou a viagem?", options: ["Duas horas", "Uma hora", "Quatro horas", "Meio dia"], a: 0, why: "O texto diz: « Le voyage a duré seulement deux heures. »" },
      { q: "Como estava o tempo no domingo?", options: ["Fez sol", "Nevou", "Fez muito calor", "Choveu o dia todo"], a: 3, why: "O texto diz: « Dimanche, il a plu toute la journée. »" },
      { q: "O que eles fizeram no domingo?", options: ["Passearam no parque", "Ficaram no museu", "Voltaram cedo para casa", "Fizeram compras"], a: 1, why: "O texto diz: « Nous sommes restés longtemps au musée des Beaux-Arts. »" }
    ]
  },
  {
    id: "fr-r-a2-2",
    level: "A2",
    kind: "diálogo",
    title: "Chez le médecin",
    titlePt: "No médico",
    lines: [
      { s: "Médecin : Bonjour, asseyez-vous. Qu'est-ce qui ne va pas ?", t: "Médico: Bom dia, sente-se. O que está acontecendo?" },
      { s: "Patient : J'ai mal à la gorge depuis trois jours.", t: "Paciente: Estou com dor de garganta há três dias." },
      { s: "Médecin : Vous avez de la fièvre ?", t: "Médico: O senhor está com febre?" },
      { s: "Patient : Oui, un peu, surtout le soir.", t: "Paciente: Sim, um pouco, principalmente à noite." },
      { s: "Médecin : Et vous toussez beaucoup ?", t: "Médico: E o senhor tosse muito?" },
      { s: "Patient : Oui, je tousse la nuit et je dors mal.", t: "Paciente: Sim, eu tusso à noite e durmo mal." },
      { s: "Médecin : Ouvrez la bouche, je vais regarder.", t: "Médico: Abra a boca, vou dar uma olhada." },
      { s: "Médecin : Ce n'est pas grave, c'est un gros rhume.", t: "Médico: Não é grave, é um resfriado forte." },
      { s: "Médecin : Prenez ce sirop trois fois par jour.", t: "Médico: Tome este xarope três vezes por dia." },
      { s: "Médecin : Et surtout, reposez-vous et buvez beaucoup d'eau.", t: "Médico: E, principalmente, descanse e beba bastante água." },
      { s: "Patient : Est-ce que je peux aller travailler demain ?", t: "Paciente: Posso ir trabalhar amanhã?" },
      { s: "Médecin : Non, restez à la maison jusqu'à vendredi.", t: "Médico: Não, fique em casa até sexta-feira." }
    ],
    words: [
      { w: "avoir mal à la gorge", t: "estar com dor de garganta" },
      { w: "la fièvre", t: "a febre" },
      { w: "tousser", t: "tossir" },
      { w: "un rhume", t: "um resfriado" },
      { w: "le sirop", t: "o xarope" },
      { w: "se reposer", t: "descansar" }
    ],
    quiz: [
      { q: "Há quanto tempo o paciente está com dor de garganta?", options: ["Um dia", "Três dias", "Uma semana", "Duas semanas"], a: 1, why: "Ele diz: « J'ai mal à la gorge depuis trois jours. »" },
      { q: "Qual é o diagnóstico do médico?", options: ["Uma gripe grave", "Uma alergia", "Uma infecção no ouvido", "Um resfriado forte"], a: 3, why: "O médico diz: « Ce n'est pas grave, c'est un gros rhume. »" },
      { q: "Quantas vezes por dia ele deve tomar o xarope?", options: ["Três vezes", "Uma vez", "Duas vezes", "Quatro vezes"], a: 0, why: "O médico diz: « Prenez ce sirop trois fois par jour. »" },
      { q: "Até quando ele deve ficar em casa?", options: ["Até amanhã", "Até segunda-feira", "Até sexta-feira", "Até o fim do mês"], a: 2, why: "O médico diz: « Restez à la maison jusqu'à vendredi. »" }
    ]
  },
  {
    id: "fr-r-a2-3",
    level: "A2",
    kind: "história",
    title: "Le nouvel appartement",
    titlePt: "O apartamento novo",
    lines: [
      { s: "Le mois dernier, Inès a déménagé à Nantes.", t: "No mês passado, Inès se mudou para Nantes." },
      { s: "Son nouvel appartement est au troisième étage, sans ascenseur.", t: "O apartamento novo dela fica no terceiro andar, sem elevador." },
      { s: "Il est petit, mais il a un grand balcon.", t: "Ele é pequeno, mas tem uma varanda grande." },
      { s: "La cuisine est plus moderne que dans son ancien logement.", t: "A cozinha é mais moderna do que na antiga moradia dela." },
      { s: "Le premier jour, elle a monté tous les cartons toute seule.", t: "No primeiro dia, ela subiu todas as caixas sozinha." },
      { s: "Le lendemain, elle avait mal partout.", t: "No dia seguinte, ela estava com dor no corpo todo." },
      { s: "Heureusement, son voisin l'a aidée à installer les meubles.", t: "Felizmente, o vizinho a ajudou a instalar os móveis." },
      { s: "Il s'appelle Karim et il est très sympathique.", t: "Ele se chama Karim e é muito simpático." },
      { s: "Pour le remercier, Inès a préparé un couscous.", t: "Para agradecer, Inès preparou um cuscuz marroquino." },
      { s: "Maintenant, ils prennent souvent le café ensemble sur le balcon.", t: "Agora, eles tomam café juntos na varanda com frequência." },
      { s: "Inès se sent déjà chez elle dans ce quartier.", t: "Inès já se sente em casa nesse bairro." }
    ],
    words: [
      { w: "déménager", t: "mudar-se (de casa)" },
      { w: "l'étage", t: "o andar" },
      { w: "l'ascenseur", t: "o elevador" },
      { w: "le carton", t: "a caixa de papelão" },
      { w: "le voisin", t: "o vizinho" },
      { w: "remercier", t: "agradecer" }
    ],
    quiz: [
      { q: "Em que andar fica o apartamento?", options: ["No térreo", "No primeiro", "No segundo", "No terceiro"], a: 3, why: "O texto diz: « Son nouvel appartement est au troisième étage, sans ascenseur. »" },
      { q: "O que o apartamento tem de bom?", options: ["Um elevador", "Uma varanda grande", "Um jardim", "Dois banheiros"], a: 1, why: "O texto diz: « Il est petit, mais il a un grand balcon. »" },
      { q: "Quem ajudou Inès com os móveis?", options: ["O vizinho Karim", "O irmão dela", "Uma empresa", "Ninguém"], a: 0, why: "O texto diz: « Son voisin l'a aidée à installer les meubles. »" },
      { q: "Como Inès agradeceu?", options: ["Deu um presente", "Pagou em dinheiro", "Preparou um cuscuz", "Escreveu uma carta"], a: 2, why: "O texto diz: « Pour le remercier, Inès a préparé un couscous. »" }
    ]
  },
  {
    id: "fr-r-a2-4",
    level: "A2",
    kind: "artigo",
    title: "Le marché du samedi",
    titlePt: "A feira de sábado",
    lines: [
      { s: "En France, presque chaque ville a son marché.", t: "Na França, quase toda cidade tem a sua feira." },
      { s: "Dans mon village, il a lieu le samedi matin sur la place.", t: "No meu vilarejo, ela acontece no sábado de manhã, na praça." },
      { s: "Les marchands arrivent très tôt pour installer leurs stands.", t: "Os feirantes chegam bem cedo para montar suas barracas." },
      { s: "On y trouve des fruits, des légumes, du fromage et du poisson.", t: "Lá se encontram frutas, legumes, queijo e peixe." },
      { s: "Les produits sont plus frais qu'au supermarché.", t: "Os produtos são mais frescos do que no supermercado." },
      { s: "Ils sont parfois un peu plus chers, mais ils ont plus de goût.", t: "Às vezes são um pouco mais caros, mas têm mais sabor." },
      { s: "Les gens aiment discuter avec les producteurs de la région.", t: "As pessoas gostam de conversar com os produtores da região." },
      { s: "Le fromager propose toujours un morceau à goûter.", t: "O queijeiro sempre oferece um pedaço para provar." },
      { s: "Après les courses, beaucoup de clients boivent un verre au café.", t: "Depois das compras, muitos clientes tomam alguma coisa no café." },
      { s: "Vers treize heures, les marchands rangent tout et la place redevient calme.", t: "Por volta das treze horas, os feirantes guardam tudo e a praça volta a ficar calma." }
    ],
    words: [
      { w: "le marché", t: "a feira, o mercado" },
      { w: "avoir lieu", t: "acontecer, realizar-se" },
      { w: "le marchand", t: "o feirante, o comerciante" },
      { w: "frais / fraîche", t: "fresco / fresca" },
      { w: "le goût", t: "o sabor, o gosto" },
      { w: "faire les courses", t: "fazer as compras" }
    ],
    quiz: [
      { q: "Quando acontece a feira do vilarejo?", options: ["No domingo à tarde", "No sábado de manhã", "Todos os dias", "Na sexta à noite"], a: 1, why: "O texto diz: « Il a lieu le samedi matin sur la place. »" },
      { q: "Como são os produtos em comparação com o supermercado?", options: ["Mais frescos", "Mais baratos", "Piores", "Iguais"], a: 0, why: "O texto diz: « Les produits sont plus frais qu'au supermarché. »" },
      { q: "O que o queijeiro sempre faz?", options: ["Dá descontos", "Chega atrasado", "Vende peixe também", "Oferece um pedaço para provar"], a: 3, why: "O texto diz: « Le fromager propose toujours un morceau à goûter. »" },
      { q: "O que muitos clientes fazem depois das compras?", options: ["Voltam direto para casa", "Vão ao supermercado", "Tomam alguma coisa no café", "Ajudam os feirantes"], a: 2, why: "O texto diz: « Beaucoup de clients boivent un verre au café. »" }
    ]
  },
  {
    id: "fr-r-a2-5",
    level: "A2",
    kind: "diálogo",
    title: "Réserver une chambre",
    titlePt: "Reservar um quarto",
    lines: [
      { s: "Réceptionniste : Hôtel du Port, bonjour !", t: "Recepcionista: Hôtel du Port, bom dia!" },
      { s: "Cliente : Bonjour, je voudrais réserver une chambre pour deux personnes.", t: "Cliente: Bom dia, eu gostaria de reservar um quarto para duas pessoas." },
      { s: "Réceptionniste : Pour quelles dates, madame ?", t: "Recepcionista: Para quais datas, senhora?" },
      { s: "Cliente : Du cinq au huit août, donc trois nuits.", t: "Cliente: Do dia cinco ao dia oito de agosto, então três noites." },
      { s: "Réceptionniste : Il nous reste une chambre avec vue sur la mer.", t: "Recepcionista: Ainda temos um quarto com vista para o mar." },
      { s: "Cliente : Parfait ! Quel est le prix par nuit ?", t: "Cliente: Perfeito! Qual é o preço por noite?" },
      { s: "Réceptionniste : Quatre-vingt-dix euros, petit-déjeuner compris.", t: "Recepcionista: Noventa euros, com café da manhã incluído." },
      { s: "Cliente : Est-ce qu'il y a un parking ?", t: "Cliente: Tem estacionamento?" },
      { s: "Réceptionniste : Oui, mais il coûte dix euros par jour.", t: "Recepcionista: Sim, mas custa dez euros por dia." },
      { s: "Cliente : Ce n'est pas nécessaire, nous viendrons en train.", t: "Cliente: Não é necessário, nós iremos de trem." },
      { s: "Réceptionniste : Très bien, c'est à quel nom ?", t: "Recepcionista: Muito bem, em nome de quem?" },
      { s: "Cliente : Au nom de Claire Dubois.", t: "Cliente: Em nome de Claire Dubois." }
    ],
    words: [
      { w: "réserver", t: "reservar" },
      { w: "la chambre", t: "o quarto" },
      { w: "il nous reste", t: "ainda temos, resta-nos" },
      { w: "la vue sur la mer", t: "a vista para o mar" },
      { w: "compris", t: "incluído" },
      { w: "C'est à quel nom ?", t: "Em nome de quem?" }
    ],
    quiz: [
      { q: "Quantas noites a cliente quer ficar?", options: ["Duas", "Quatro", "Três", "Cinco"], a: 2, why: "Ela diz: « Du cinq au huit août, donc trois nuits. »" },
      { q: "O que o quarto disponível oferece?", options: ["Vista para o mar", "Uma banheira", "Uma cozinha", "Vista para a montanha"], a: 0, why: "A recepcionista diz: « Il nous reste une chambre avec vue sur la mer. »" },
      { q: "O que está incluído no preço?", options: ["O estacionamento", "O café da manhã", "O jantar", "O transporte"], a: 1, why: "A recepcionista diz: « Quatre-vingt-dix euros, petit-déjeuner compris. »" },
      { q: "Por que a cliente não precisa de estacionamento?", options: ["Porque é caro demais", "Porque ela mora perto", "Porque vai de táxi", "Porque vai de trem"], a: 3, why: "Ela diz: « Ce n'est pas nécessaire, nous viendrons en train. »" }
    ]
  },
  {
    id: "fr-r-a2-6",
    level: "A2",
    kind: "história",
    title: "Le chat de la voisine",
    titlePt: "O gato da vizinha",
    lines: [
      { s: "Madame Leroy est partie en vacances pendant une semaine.", t: "A senhora Leroy saiu de férias por uma semana." },
      { s: "Elle m'a demandé de nourrir son chat, Gaston.", t: "Ela me pediu para alimentar o gato dela, o Gaston." },
      { s: "Le premier soir, je suis entré chez elle avec la clé.", t: "Na primeira noite, entrei na casa dela com a chave." },
      { s: "J'ai appelé Gaston, mais il n'est pas venu.", t: "Chamei o Gaston, mas ele não veio." },
      { s: "J'ai cherché partout : sous le lit, dans les placards, derrière le canapé.", t: "Procurei por toda parte: debaixo da cama, nos armários, atrás do sofá." },
      { s: "J'étais très inquiet et j'ai pensé qu'il était parti.", t: "Eu estava muito preocupado e pensei que ele tinha ido embora." },
      { s: "Je suis rentré chez moi pour téléphoner à madame Leroy.", t: "Voltei para casa para telefonar para a senhora Leroy." },
      { s: "Et là, j'ai vu Gaston qui dormait sur mon lit !", t: "E aí vi o Gaston dormindo na minha cama!" },
      { s: "Il était passé par la fenêtre de ma cuisine.", t: "Ele tinha passado pela janela da minha cozinha." },
      { s: "Depuis ce jour, il vient chez moi tous les soirs.", t: "Desde aquele dia, ele vem à minha casa todas as noites." },
      { s: "Je crois que j'ai un chat, maintenant.", t: "Acho que agora eu tenho um gato." }
    ],
    words: [
      { w: "nourrir", t: "alimentar" },
      { w: "la clé", t: "a chave" },
      { w: "chercher partout", t: "procurar por toda parte" },
      { w: "inquiet / inquiète", t: "preocupado / preocupada" },
      { w: "la fenêtre", t: "a janela" },
      { w: "depuis ce jour", t: "desde aquele dia" }
    ],
    quiz: [
      { q: "O que a vizinha pediu ao narrador?", options: ["Para alimentar o gato", "Para regar as plantas", "Para buscar as cartas", "Para limpar a casa"], a: 0, why: "O texto diz: « Elle m'a demandé de nourrir son chat, Gaston. »" },
      { q: "Como o narrador se sentiu ao não encontrar o gato?", options: ["Feliz", "Com raiva", "Muito preocupado", "Indiferente"], a: 2, why: "O texto diz: « J'étais très inquiet et j'ai pensé qu'il était parti. »" },
      { q: "Onde o gato estava?", options: ["Debaixo da cama da vizinha", "Dormindo na cama do narrador", "No jardim", "Dentro de um armário"], a: 1, why: "O texto diz: « J'ai vu Gaston qui dormait sur mon lit ! »" },
      { q: "Por onde o gato entrou?", options: ["Pela porta", "Pela varanda", "Pela chaminé", "Pela janela da cozinha"], a: 3, why: "O texto diz: « Il était passé par la fenêtre de ma cuisine. »" }
    ]
  }
]);
