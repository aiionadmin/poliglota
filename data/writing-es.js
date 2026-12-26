window.WRITING = window.WRITING || {};
window.WRITING.es = {
  alphabet: [
    { l: "A a", name: "a", ex: "amigo", ext: "amigo", tip: "Sempre aberto e nunca nasal: em 'mañana' e 'cantan' o 'a' continua claro, sem virar 'ã'." },
    { l: "B b", name: "be", ex: "boca", ext: "boca", tip: "Tem o mesmo som do 'v'. Entre vogais fica bem suave, com os lábios quase sem se tocar: 'saber', 'trabajo'." },
    { l: "C c", name: "ce (se)", ex: "casa / cine", ext: "casa / cinema", tip: "Som de /k/ antes de a, o, u. Antes de e, i soa como 's' na América Latina e como 'th' do inglês (/θ/) na Espanha." },
    { l: "D d", name: "de", ex: "día", ext: "dia", tip: "Nunca vira 'dj': 'día' é 'dí-a', 'verdad' não tem 'dji'. Entre vogais e no fim da palavra fica muito suave: 'Madrid', 'cansado'." },
    { l: "E e", name: "e", ex: "leche", ext: "leite", tip: "Sempre fechado ('ê'), nunca aberto ('é') e nunca vira 'i' no fim: 'leche' é 'lê-tche', 'café' é 'cafê'." },
    { l: "F f", name: "efe", ex: "familia", ext: "família", tip: "Igual ao português. Muitas palavras com 'f' em português começam com 'h' em espanhol: 'hacer', 'hijo', 'hablar'." },
    { l: "G g", name: "ge (rre)", ex: "gato / gente", ext: "gato / gente", tip: "Som de /g/ antes de a, o, u. Antes de e, i soa como um 'rr' forte e raspado: 'gente' = 'rrênte', 'página' = 'párrina'." },
    { l: "H h", name: "hache (atche)", ex: "hola", ext: "olá", tip: "É sempre mudo: 'hola' = 'ôla', 'hablar' = 'ablar'. Só tem som no dígrafo 'ch'." },
    { l: "I i", name: "i", ex: "isla", ext: "ilha", tip: "Igual ao português. Não nasaliza antes de 'n' ou 'm': 'cinco', 'importante'." },
    { l: "J j", name: "jota (rrota)", ex: "jamón", ext: "presunto", tip: "Sempre um 'rr' forte e raspado na garganta: 'jamón' = 'rramôn', 'trabajo' = 'trabárro'. Nunca soa como o 'j' português." },
    { l: "K k", name: "ka", ex: "kilo", ext: "quilo", tip: "Rara, usada em palavras estrangeiras: 'kilo', 'kiwi', 'karaoke'. O som /k/ normalmente se escreve com 'c' ou 'qu'." },
    { l: "L l", name: "ele", ex: "luna / papel", ext: "lua / papel", tip: "No fim da sílaba nunca vira 'u': em 'papel', 'Brasil' e 'alto' a língua toca atrás dos dentes." },
    { l: "M m", name: "eme", ex: "mesa", ext: "mesa", tip: "Quase nunca aparece no fim da palavra: onde o português tem '-m', o espanhol tem '-n' ('también', 'con', 'bien')." },
    { l: "N n", name: "ene", ex: "noche / pan", ext: "noite / pão", tip: "É pronunciado por inteiro e não nasaliza a vogal anterior: 'pan' é 'pa-n', 'cantan' é 'cán-ta-n'." },
    { l: "Ñ ñ", name: "eñe (ênhe)", ex: "niño", ext: "menino", tip: "É o nosso 'nh': 'niño', 'España', 'mañana'. É uma letra independente e vem depois do 'n' no dicionário." },
    { l: "O o", name: "o", ex: "ocho", ext: "oito", tip: "Sempre fechado ('ô'), nunca aberto ('ó') e nunca vira 'u' no fim: 'como' é 'cômô', 'hora' é 'ôra'." },
    { l: "P p", name: "pe", ex: "padre", ext: "pai", tip: "Igual ao português." },
    { l: "Q q", name: "cu", ex: "queso", ext: "queijo", tip: "Só aparece em 'que' e 'qui', com 'u' mudo. Não existe 'qua' nem 'quo': escreve-se 'cuando', 'cuatro', 'cuota'." },
    { l: "R r", name: "erre", ex: "rojo / pero", ext: "vermelho / mas", tip: "Vibrante forte no início da palavra ('rojo', 'rico') e fraco entre vogais ('pero', 'caro'). Nunca é o 'r' de garganta do português." },
    { l: "S s", name: "ese", ex: "sol / casa", ext: "sol / casa", tip: "Sempre com som de 'ss', nunca de 'z', mesmo entre vogais: 'casa' = 'cássa', 'mesa' = 'mêssa'. Não existe 'ss' na escrita." },
    { l: "T t", name: "te", ex: "tío", ext: "tio", tip: "Nunca vira 'tch': 'tío' é 'tí-o', 'noche' termina em 'tche' só por causa do 'ch'. 'Gente' termina em 'te', não em 'tchi'." },
    { l: "U u", name: "u", ex: "uno", ext: "um", tip: "Igual ao português. É mudo em 'que', 'qui', 'gue', 'gui'; para ser pronunciado depois de 'g', leva trema: 'pingüino'." },
    { l: "V v", name: "uve (ube)", ex: "vaca", ext: "vaca", tip: "Tem o mesmo som do 'b': 'vaca' = 'baca', 'vivir' = 'bibir'. Por isso a ortografia de b/v precisa ser decorada. Na América Latina o nome da letra é 've'." },
    { l: "W w", name: "uve doble (ube doble)", ex: "web", ext: "web", tip: "Só em palavras estrangeiras: 'web', 'kiwi', 'whisky'. Na América Latina também se chama 'doble ve' ou 'doble u'." },
    { l: "X x", name: "equis (ékis)", ex: "examen / México", ext: "prova / México", tip: "Soa /ks/ em 'examen', 'taxi'. Em 'México' e 'Texas' soa como 'j' (rr forte). Nunca soa 'ch' como em 'xícara'." },
    { l: "Y y", name: "ye (iê) / i griega", ex: "yo / hoy", ext: "eu / hoje", tip: "Como consoante soa como um 'i' forte ou 'dj': 'yo', 'ya', 'ayer'. Sozinha é a conjunção 'e' e soa 'i'. No fim da palavra é vogal: 'hoy', 'muy'." },
    { l: "Z z", name: "zeta (seta)", ex: "zapato", ext: "sapato", tip: "Soa 's' na América Latina e 'th' do inglês (/θ/) na Espanha; nunca o 'z' português. Não se usa antes de e, i: 'lápiz' → 'lápices'." }
  ],
  extras: [
    { l: "á é í ó ú", name: "tilde (acento agudo)", ex: "café / canción / música", ext: "café / canção / música", tip: "É o único acento gráfico do espanhol. Marca só a sílaba tônica e não muda o som da vogal: não existem ^, ~ nem ` em espanhol." },
    { l: "ü", name: "diéresis (trema)", ex: "pingüino / vergüenza", ext: "pinguim / vergonha", tip: "Só aparece em 'güe' e 'güi' para avisar que o 'u' é pronunciado. Sem trema o 'u' é mudo: 'guerra', 'guitarra'." },
    { l: "¿ ?", name: "signos de interrogación", ex: "¿Cómo te llamas?", ext: "Como você se chama?", tip: "Toda pergunta abre com '¿' e fecha com '?'. O sinal de abertura fica exatamente onde a pergunta começa, mesmo no meio da frase." },
    { l: "¡ !", name: "signos de exclamación", ex: "¡Qué bueno!", ext: "Que bom!", tip: "Toda exclamação abre com '¡' e fecha com '!'. Omitir o sinal de abertura é erro de ortografia, mesmo em mensagens." },
    { l: "ch", name: "che (tche)", ex: "chico / noche", ext: "menino / noite", tip: "Sempre 'tch': 'chocolate' = 'tchocolate', 'mucho' = 'mútcho'. Nunca soa como o 'ch' de 'chuva'." },
    { l: "ll", name: "elle (êlhe)", ex: "llave / calle", ext: "chave / rua", tip: "Na maior parte dos países soa igual ao 'y' consoante, como 'i' forte ou 'dj': 'calle' = 'cáie' ou 'cádje'. Na Argentina soa quase 'ch'. Não é o 'l' duplo do italiano." },
    { l: "rr", name: "erre doble", ex: "perro / carro", ext: "cachorro / carro", tip: "Vibrante forte, com a ponta da língua, só entre vogais. Diferencia palavras: 'pero' (mas) e 'perro' (cachorro), 'caro' e 'carro'." },
    { l: "qu", name: "u mudo", ex: "que / quien", ext: "que / quem", tip: "Sempre /k/, com 'u' mudo: 'querer', 'aquí'. O som 'ku' se escreve com 'cu': 'cuando', 'cuatro', 'frecuente'." },
    { l: "gu / gü", name: "g suave antes de e, i", ex: "guerra / pingüino", ext: "guerra / pinguim", tip: "Em 'gue', 'gui' o 'u' é mudo e o 'g' é suave: 'guitarra', 'seguir'. Com trema o 'u' soa: 'bilingüe', 'lingüística'. Sem 'u', 'ge' e 'gi' soam como 'j'." },
    { l: "c / z / s", name: "seseo e ceceo", ex: "cena / zapato / sopa", ext: "jantar / sapato / sopa", tip: "Na América Latina os três soam 's' (seseo); na Espanha 'ce', 'ci' e 'z' soam /θ/. Escreve-se 'z' antes de a, o, u e 'c' antes de e, i: 'cruz' → 'cruces', 'empezar' → 'empecé'." },
    { l: "b / v", name: "mesmo som", ex: "beber / vivir", ext: "beber / viver", tip: "Soam igual, então é preciso decorar a escrita. Várias palavras são diferentes do português: 'palabra', 'libro', 'escribir', 'gobierno', 'probar', 'caballo', e o imperfeito em '-aba' ('hablaba')." },
    { l: "g / j", name: "som de 'rr' forte", ex: "gente / jefe", ext: "gente / chefe", tip: "'ge', 'gi' e 'j' têm o mesmo som raspado. Escreve-se com 'j' a terminação '-aje' ('viaje', 'garaje') e formas como 'dije', 'trajo'; com 'g' os verbos em '-ger', '-gir' ('coger', 'elegir'), menos 'tejer' e 'crujir'." },
    { l: "h", name: "letra muda", ex: "hacer / huevo / ahora", ext: "fazer / ovo / agora", tip: "Nunca tem som. Aparece onde o português tem 'f' ('hijo', 'hoja', 'hambre'), antes dos ditongos 'ue' e 'ie' ('huevo', 'hielo') e no verbo 'haber' ('he', 'ha', 'había')." },
    { l: "y", name: "conjunção e consoante", ex: "tú y yo / leyó", ext: "você e eu / leu", tip: "Sozinha é o nosso 'e'. Entre vogais substitui o 'i' em verbos ('leer' → 'leyó', 'oír' → 'oyó') e no plural: 'rey' → 'reyes', 'ley' → 'leyes'." },
    { l: "ñ x nh", name: "nunca 'nh'", ex: "España / año", ext: "Espanha / ano", tip: "O dígrafo 'nh' não existe em espanhol. Cuidado: 'año' (ano) e 'ano' (ânus) são palavras diferentes, então o til faz falta." }
  ],
  rules: [
    {
      title: "Palavras agudas (oxítonas): acento quando terminam em vogal, -n ou -s",
      explain: "As palavras com a sílaba tônica no fim levam acento gráfico só quando terminam em vogal, 'n' ou 's'. Se terminam em outra consoante, não levam acento. Toda palavra em '-ción' e '-sión' é acentuada, mas perde o acento no plural porque deixa de ser aguda: 'canciones'. A armadilha é copiar o acento do português ('você', 'também') ou esquecê-lo em 'está', 'aquí', 'después'.",
      examples: [
        { s: "café, sofá, aquí, está", t: "café, sofá, aqui, está" },
        { s: "canción, también, inglés, después", t: "canção, também, inglês, depois" },
        { s: "hotel, ciudad, feliz, reloj (sin tilde)", t: "hotel, cidade, feliz, relógio (sem acento)" },
        { s: "canción → canciones / inglés → ingleses", t: "canção → canções / inglês → ingleses" }
      ]
    },
    {
      title: "Palavras llanas (paroxítonas): acento quando NÃO terminam em vogal, -n ou -s",
      explain: "É o contrário da regra anterior: as palavras com a tônica na penúltima sílaba só levam acento quando terminam em consoante diferente de 'n' e 's'. A maioria das palavras do espanhol é llana e termina em vogal, 'n' ou 's', por isso não tem acento. Ao passar para o plural, algumas ganham acento porque viram esdrújulas: 'joven' → 'jóvenes'. O erro típico é acentuar 'examen', 'joven', 'imagen' ou 'volumen' no singular.",
      examples: [
        { s: "árbol, fácil, difícil, lápiz, azúcar", t: "árvore, fácil, difícil, lápis, açúcar" },
        { s: "casa, libro, cantan, lunes (sin tilde)", t: "casa, livro, cantam, segunda-feira (sem acento)" },
        { s: "joven → jóvenes / examen → exámenes", t: "jovem → jovens / prova → provas" },
        { s: "fútbol, móvil, carácter", t: "futebol, celular, caráter" }
      ]
    },
    {
      title: "Esdrújulas e sobresdrújulas: sempre com acento",
      explain: "Toda palavra com a tônica na antepenúltima sílaba (esdrújula) ou antes dela (sobresdrújula) leva acento, sem exceção. Isso inclui os dias 'miércoles' e 'sábado' e muitos verbos com pronomes grudados: 'dímelo', 'cuéntamelo'. Os advérbios em '-mente' mantêm o acento do adjetivo de origem: 'fácil' → 'fácilmente'. Em português o acento some em 'facilmente', então atenção a essa diferença.",
      examples: [
        { s: "música, teléfono, rápido, número", t: "música, telefone, rápido, número" },
        { s: "miércoles, sábado, último, médico", t: "quarta-feira, sábado, último, médico" },
        { s: "dímelo, cómpratelo, explícamelo", t: "diga-me isso, compre isso para você, explique-me isso" },
        { s: "fácilmente, rápidamente, últimamente", t: "facilmente, rapidamente, ultimamente" }
      ]
    },
    {
      title: "Hiato, ditongo e monossílabos",
      explain: "Quando 'i' ou 'u' tônicos ficam ao lado de 'a', 'e' ou 'o', levam sempre acento para marcar o hiato: 'día', 'país', 'baúl'. Já os ditongos átonos não levam acento, e aqui o português engana: 'familia', 'historia', 'farmacia', 'secretaria' se escrevem sem acento em espanhol. Os monossílabos também não são acentuados: 'fue', 'fui', 'dio', 'vio', 'fe', 'pie', 'ti'. As únicas exceções são os casos de acento diferencial da regra seguinte.",
      examples: [
        { s: "día, río, país, tenía, María", t: "dia, rio, país, tinha, Maria" },
        { s: "familia, historia, farmacia, agua", t: "família, história, farmácia, água" },
        { s: "fue, dio, vio, fe, pie, ti", t: "foi, deu, viu, fé, pé, ti" },
        { s: "baúl, oír, reír, continúa", t: "baú, ouvir, rir, continua" }
      ]
    },
    {
      title: "Acento diferencial (tilde diacrítica)",
      explain: "Alguns monossílabos levam acento só para se distinguir de outra palavra igual. Os principais pares são: 'él' (ele) e 'el' (o); 'tú' (você) e 'tu' (seu); 'mí' (mim) e 'mi' (meu); 'sí' (sim) e 'si' (se); 'té' (chá) e 'te' (te); 'sé' (sei) e 'se'; 'dé' (dê) e 'de'; 'más' (mais) e 'mas' (mas, literário). O pronome 'ti' nunca leva acento. Segundo a norma atual da RAE, 'solo' e os demonstrativos 'este', 'ese', 'aquel' se escrevem sem acento.",
      examples: [
        { s: "Él es el profesor.", t: "Ele é o professor." },
        { s: "Tú tienes tu libro.", t: "Você está com o seu livro." },
        { s: "Sí, voy si puedo.", t: "Sim, vou se eu puder." },
        { s: "Quiero más té, pero no sé si hay.", t: "Quero mais chá, mas não sei se tem." }
      ]
    },
    {
      title: "Interrogativos e exclamativos sempre com acento",
      explain: "As palavras 'qué', 'quién', 'cómo', 'cuándo', 'dónde', 'cuánto' e 'cuál' levam acento quando perguntam ou exclamam, inclusive em perguntas indiretas, sem pontos de interrogação. Sem acento, são conjunções ou relativos. Atenção ao quarteto: 'por qué' (por que, pergunta), 'porque' (porque, resposta), 'el porqué' (o motivo) e 'por que' (pelo qual, raro). O erro comum é escrever 'porque' na pergunta.",
      examples: [
        { s: "¿Qué quieres? ¡Qué bonito!", t: "O que você quer? Que bonito!" },
        { s: "No sé dónde vive ni cómo se llama.", t: "Não sei onde mora nem como se chama." },
        { s: "¿Por qué no vienes? — Porque estoy cansado.", t: "Por que você não vem? — Porque estou cansado." },
        { s: "Cuando llegues, dime cuándo sales.", t: "Quando você chegar, me diga quando você sai." }
      ]
    },
    {
      title: "Sinais de abertura ¿ e ¡",
      explain: "Em espanhol os sinais de interrogação e exclamação são duplos e obrigatórios: abrem e fecham a pergunta ou a exclamação. O sinal de abertura vai onde a pergunta realmente começa, que pode ser no meio da frase; o que vem antes fica fora e a pergunta começa com minúscula. Depois de '?' e '!' não se põe ponto final, mas pode vir vírgula. Vocativos e conectores no início costumam ficar fora dos sinais.",
      examples: [
        { s: "Hola, ¿cómo estás?", t: "Oi, como você está?" },
        { s: "Si llueve, ¿qué hacemos?", t: "Se chover, o que a gente faz?" },
        { s: "¡Qué sorpresa! No te esperaba.", t: "Que surpresa! Eu não te esperava." },
        { s: "María, ¿vienes mañana?", t: "María, você vem amanhã?" }
      ]
    },
    {
      title: "Maiúsculas e minúsculas",
      explain: "Como em português, dias da semana, meses, línguas e nacionalidades se escrevem com minúscula. Em títulos de livros e filmes, só a primeira palavra e os nomes próprios levam maiúscula. Os tratamentos por extenso ficam em minúscula ('señor', 'doctora'), mas as abreviaturas levam maiúscula: 'Sr.', 'Sra.', 'Dr.', 'Ud.'. As maiúsculas são acentuadas normalmente: 'África', 'Ángel', 'Él'.",
      examples: [
        { s: "Nos vemos el lunes 3 de marzo.", t: "A gente se vê na segunda-feira, 3 de março." },
        { s: "Soy brasileño y hablo español.", t: "Sou brasileiro e falo espanhol." },
        { s: "Cien años de soledad / La casa de papel", t: "Cem Anos de Solidão / La Casa de Papel" },
        { s: "el señor García / el Sr. García", t: "o senhor García / o Sr. García" }
      ]
    },
    {
      title: "Formação do plural",
      explain: "Palavras terminadas em vogal átona recebem '-s'; as terminadas em consoante recebem '-es'. O 'z' final vira 'c': 'lápiz' → 'lápices'. Palavras terminadas em '-s' com a última sílaba átona não mudam: 'el lunes' → 'los lunes', 'la crisis' → 'las crisis'. O plural pode fazer o acento aparecer ou sumir. Erro de brasileiro: fazer o plural de '-ción' como 'ções' ou esquecer o '-es' ('los profesors').",
      examples: [
        { s: "casa → casas / ciudad → ciudades", t: "casa → casas / cidade → cidades" },
        { s: "lápiz → lápices / vez → veces / luz → luces", t: "lápis → lápis / vez → vezes / luz → luzes" },
        { s: "el lunes → los lunes / la crisis → las crisis", t: "a segunda-feira → as segundas-feiras / a crise → as crises" },
        { s: "nación → naciones / joven → jóvenes", t: "nação → nações / jovem → jovens" }
      ]
    },
    {
      title: "Gênero: palavras que mudam em relação ao português",
      explain: "A maioria dos substantivos tem o mesmo gênero nas duas línguas, mas há exceções muito frequentes. São femininas: 'la leche', 'la sangre', 'la nariz', 'la sal', 'la miel', 'la costumbre', 'la sonrisa'. São masculinas: 'el puente', 'el árbol', 'el color', 'el dolor', 'el origen' e todas as palavras em '-aje' ('el viaje', 'el mensaje'). Substantivos femininos que começam com 'a' tônico usam 'el' no singular, mas continuam femininos: 'el agua fría', 'las aguas'.",
      examples: [
        { s: "la leche fría / la nariz roja", t: "o leite frio / o nariz vermelho" },
        { s: "el viaje largo / el paisaje bonito", t: "a viagem longa / a paisagem bonita" },
        { s: "el puente nuevo / el árbol alto", t: "a ponte nova / a árvore alta" },
        { s: "el agua fría / las aguas frías", t: "a água fria / as águas frias" }
      ]
    },
    {
      title: "y → e, o → u e as únicas contrações: al e del",
      explain: "A conjunção 'y' vira 'e' antes de palavra que começa com o som de 'i' ('i-', 'hi-'), mas não antes de 'hie-'. A conjunção 'o' vira 'u' antes de palavra que começa com 'o-' ou 'ho-'. O espanhol só tem duas contrações: 'a + el = al' e 'de + el = del'. Todas as outras ficam separadas: 'en el', 'en la', 'por el', 'de la'. O brasileiro tende a escrever 'no', 'na', 'pelo', que não existem com esse sentido.",
      examples: [
        { s: "Estudio español e inglés.", t: "Estudo espanhol e inglês." },
        { s: "¿Siete u ocho? ¿Minutos u horas?", t: "Sete ou oito? Minutos ou horas?" },
        { s: "Voy al mercado y vuelvo del trabajo.", t: "Vou ao mercado e volto do trabalho." },
        { s: "Estoy en el coche, en la calle.", t: "Estou no carro, na rua." }
      ]
    },
    {
      title: "Pronomes grudados, prefixos e hífen",
      explain: "Os pronomes átonos se juntam ao infinitivo, ao gerúndio e ao imperativo afirmativo sem hífen, formando uma só palavra: 'decirme', 'dímelo'. Isso muitas vezes faz surgir um acento, porque a palavra vira esdrújula. Os prefixos também se escrevem grudados, inclusive 'ex': 'exmarido', 'antivirus', 'vicepresidente'. O hífen fica para unir dois adjetivos ('teórico-práctico') e prefixos antes de sigla, número ou maiúscula ('sub-21', 'anti-OTAN').",
      examples: [
        { s: "Dímelo, por favor.", t: "Diga-me isso, por favor." },
        { s: "Quiero comprarlo. / Estoy leyéndolo.", t: "Quero comprá-lo. / Estou lendo-o." },
        { s: "mi exjefe, el vicepresidente, un antivirus", t: "meu ex-chefe, o vice-presidente, um antivírus" },
        { s: "un curso teórico-práctico", t: "um curso teórico-prático" }
      ]
    },
    {
      title: "Letras do português que não existem em espanhol",
      explain: "O espanhol não tem 'ss', 'ç', 'nh', 'lh' nem vogais com til. O 'ss' vira 's' ('pasar', 'profesor'); o 'ç' vira 'z' ou 'c' ('cabeza', 'corazón'); o 'nh' vira 'ñ' ('España'); o 'lh' costuma virar 'j' ou 'll' ('trabajo', 'hijo', 'caballo'). O '-m' final vira '-n' ('con', 'bien', 'joven') e 'qua' vira 'cua' ('cuando', 'cuatro'). São os erros que mais denunciam o brasileiro na escrita.",
      examples: [
        { s: "pasar, profesor, necesario, posible", t: "passar, professor, necessário, possível" },
        { s: "cabeza, corazón, fuerza, almuerzo", t: "cabeça, coração, força, almoço" },
        { s: "trabajo, hijo, mujer, mejor, ojo", t: "trabalho, filho, mulher, melhor, olho" },
        { s: "con, también, bien, joven, cuando, cuatro", t: "com, também, bem, jovem, quando, quatro" }
      ]
    },
    {
      title: "Terminações e correspondências com o português",
      explain: "Várias terminações se convertem de forma regular: '-ção' → '-ción', '-dade' → '-dad', '-agem' → '-aje', '-vel' → '-ble', '-ão' → '-ón', '-ano' ou '-án'. O imperfeito em '-ava' se escreve com 'b': 'hablaba', 'estaba'. Muitas palavras com 'f' inicial em português têm 'h' em espanhol, e as vogais 'e' e 'o' tônicas frequentemente viram os ditongos 'ie' e 'ue'. Conhecer essas correspondências evita inventar palavras em 'portunhol'.",
      examples: [
        { s: "nación, información, ciudad, universidad", t: "nação, informação, cidade, universidade" },
        { s: "posible, amable, el viaje, el mensaje", t: "possível, amável, a viagem, a mensagem" },
        { s: "hablaba, estaba, trabajaba", t: "falava, estava, trabalhava" },
        { s: "hacer, hablar, hijo / tiempo, puerta, nuevo", t: "fazer, falar, filho / tempo, porta, novo" }
      ]
    },
    {
      title: "Números, datas e horas",
      explain: "Os números até trinta se escrevem em uma só palavra e alguns levam acento: 'dieciséis', 'veintidós', 'veintitrés', 'veintiséis'. A partir de 31 usa-se 'y', mas só entre dezenas e unidades: 'ciento dos', 'doscientos cuarenta y cinco'. A norma recomenda separar os milhares com espaço (12 345) e não separar números de quatro algarismos; a vírgula decimal é usada na Espanha e na América do Sul, o ponto no México. Na data, o mês fica em minúscula e com 'de'. Cuidado: 'mil millones' é um bilhão, e 'un billón' é um trilhão.",
      examples: [
        { s: "dieciséis, veintidós, treinta y uno", t: "dezesseis, vinte e dois, trinta e um" },
        { s: "ciento dos / mil quinientos cuarenta y cinco", t: "cento e dois / mil quinhentos e quarenta e cinco" },
        { s: "Madrid, 25 de diciembre de 2026", t: "Madri, 25 de dezembro de 2026" },
        { s: "Son las tres y media. / La reunión es a las 15:30 h.", t: "São três e meia. / A reunião é às 15h30." }
      ]
    },
    {
      title: "Pontuação: vírgula, dois-pontos, aspas e travessão",
      explain: "Nunca se põe vírgula entre sujeito e verbo, e o vocativo vem sempre separado por vírgula: 'Hola, Ana'. Na saudação de cartas e e-mails usam-se dois-pontos, não vírgula: 'Estimada señora López:'. As aspas podem ser angulares (« »), comuns em textos impressos na Espanha, ou inglesas (“ ”); o ponto final fica depois das aspas de fechamento. Os diálogos em narrativas são marcados com travessão (raya), colado à fala. Antes de 'etc.' vai vírgula.",
      examples: [
        { s: "Hola, Ana: ¿qué tal?", t: "Oi, Ana, tudo bem?" },
        { s: "Estimado señor Pérez:", t: "Prezado senhor Pérez," },
        { s: "Dijo: «Ya voy».", t: "Disse: 'Já vou'." },
        { s: "—¿Vienes? —preguntó Luis.", t: "— Você vem? — perguntou Luis." }
      ]
    }
  ],
  models: [
    {
      title: "Mensagem de WhatsApp para um amigo",
      level: "A1",
      explain: "Para combinar algo rápido. Mesmo em mensagens curtas, mantenha os sinais de abertura '¿' e '¡' e os acentos. 'Vale' é o 'ok' da Espanha; na América Latina usa-se 'dale', 'listo' ou 'está bien'. 'Quedar' significa 'combinar de se encontrar'.",
      text: [
        { s: "¡Hola, Lucía! ¿Qué tal?", t: "Oi, Lucía! Tudo bem?" },
        { s: "¿Estás libre esta tarde?", t: "Você está livre hoje à tarde?" },
        { s: "¿Tomamos un café a las cinco?", t: "Vamos tomar um café às cinco?" },
        { s: "¡Sí, claro! ¿Dónde quedamos?", t: "Sim, claro! Onde a gente se encontra?" },
        { s: "En la cafetería de la plaza.", t: "Na cafeteria da praça." },
        { s: "Vale, perfecto. ¡Hasta luego!", t: "Tá bom, perfeito. Até logo!" },
        { s: "¡Un beso!", t: "Um beijo!" }
      ]
    },
    {
      title: "E-mail informal",
      level: "A2",
      explain: "Para amigos e família. Abra com 'Querido/a + nome:' ou 'Hola, + nome:', sempre com dois-pontos. Use 'tú' e tom de conversa. Fechos comuns: 'Un abrazo,', 'Un beso,', 'Hasta pronto,' e o seu nome na linha de baixo.",
      text: [
        { s: "Asunto: ¡Ya estoy en Madrid!", t: "Assunto: Já estou em Madri!" },
        { s: "Querido Pablo:", t: "Querido Pablo," },
        { s: "Espero que estés muy bien.", t: "Espero que você esteja muito bem." },
        { s: "Te escribo para contarte que llegué a Madrid la semana pasada.", t: "Estou te escrevendo para contar que cheguei a Madri na semana passada." },
        { s: "Vivo en un piso pequeño cerca del centro, con dos compañeros muy simpáticos.", t: "Moro em um apartamento pequeno perto do centro, com dois colegas muito simpáticos." },
        { s: "Ya empecé las clases de español y me gustan mucho.", t: "Já comecei as aulas de espanhol e estou gostando muito." },
        { s: "¿Cuándo vienes a visitarme?", t: "Quando você vem me visitar?" },
        { s: "Escríbeme pronto.", t: "Escreva logo." },
        { s: "Un abrazo,", t: "Um abraço," },
        { s: "Camila", t: "Camila" }
      ]
    },
    {
      title: "Convite",
      level: "A2",
      explain: "Informe o evento, o dia, a hora, o lugar e peça confirmação. Este modelo usa 'vosotros' (invitaros, podéis, confirmad), típico da Espanha; na América Latina troque por 'ustedes': 'invitarlos', 'pueden', 'confirmen'. No endereço, o número vem depois do nome da rua.",
      text: [
        { s: "Queridos amigos:", t: "Queridos amigos," },
        { s: "Tengo el gusto de invitaros a mi fiesta de cumpleaños.", t: "Tenho o prazer de convidar vocês para a minha festa de aniversário." },
        { s: "Será el sábado 14 de junio, a las ocho de la tarde, en mi casa.", t: "Vai ser no sábado, 14 de junho, às oito da noite, na minha casa." },
        { s: "La dirección es calle Mayor, 25, tercer piso.", t: "O endereço é rua Mayor, 25, terceiro andar." },
        { s: "Podéis traer algo de beber o un postre.", t: "Vocês podem trazer algo para beber ou uma sobremesa." },
        { s: "Por favor, confirmad vuestra asistencia antes del día 10.", t: "Por favor, confirmem a presença antes do dia 10." },
        { s: "¡Os espero!", t: "Espero vocês!" },
        { s: "Un abrazo,", t: "Um abraço," },
        { s: "Pedro", t: "Pedro" }
      ]
    },
    {
      title: "E-mail formal",
      level: "B1",
      explain: "Para empresas, escolas e desconhecidos. Abra com 'Estimado/a señor/a + sobrenome:' ou 'Estimados señores:' e trate por 'usted'. Diga o motivo com 'Me pongo en contacto con usted para…' e faça pedidos no condicional ('¿Podría…?'). Feche com 'Quedo a la espera de su respuesta.' e 'Atentamente,' ou 'Un cordial saludo,'.",
      text: [
        { s: "Asunto: Solicitud de información sobre los cursos de español", t: "Assunto: Pedido de informações sobre os cursos de espanhol" },
        { s: "Estimada señora Ramírez:", t: "Prezada senhora Ramírez," },
        { s: "Me pongo en contacto con usted para solicitar información sobre sus cursos de español para extranjeros.", t: "Entro em contato com a senhora para solicitar informações sobre os seus cursos de espanhol para estrangeiros." },
        { s: "Soy brasileño y tengo un nivel intermedio.", t: "Sou brasileiro e tenho nível intermediário." },
        { s: "¿Podría indicarme los horarios y los precios de los cursos intensivos?", t: "A senhora poderia me informar os horários e os preços dos cursos intensivos?" },
        { s: "También me gustaría saber si es necesario hacer una prueba de nivel.", t: "Também gostaria de saber se é necessário fazer um teste de nível." },
        { s: "Le agradezco de antemano su atención.", t: "Agradeço desde já a sua atenção." },
        { s: "Quedo a la espera de su respuesta.", t: "Fico no aguardo da sua resposta." },
        { s: "Atentamente,", t: "Atenciosamente," },
        { s: "Rafael Souza", t: "Rafael Souza" }
      ]
    },
    {
      title: "Carta de reclamação",
      level: "B1",
      explain: "Seja educado e direto. Estrutura: o que aconteceu e quando, qual é o problema, o que você pede ('les solicito el cambio / la devolución del dinero') e um prazo. Mencione anexos com 'Adjunto…'. O fecho 'En espera de…, les saluda atentamente,' é uma fórmula fixa em que a assinatura funciona como sujeito.",
      text: [
        { s: "Asunto: Reclamación por el pedido n.º 48215", t: "Assunto: Reclamação sobre o pedido nº 48215" },
        { s: "Estimados señores:", t: "Prezados senhores," },
        { s: "El pasado 3 de marzo compré un teléfono móvil en su página web.", t: "No último dia 3 de março comprei um celular no site de vocês." },
        { s: "Recibí el paquete ayer, pero el aparato no funciona correctamente.", t: "Recebi o pacote ontem, mas o aparelho não funciona direito." },
        { s: "Además, la caja llegó abierta y sin el cargador.", t: "Além disso, a caixa chegou aberta e sem o carregador." },
        { s: "Por este motivo, les solicito el cambio del producto o la devolución del dinero.", t: "Por esse motivo, solicito a troca do produto ou a devolução do dinheiro." },
        { s: "Adjunto la factura y varias fotografías del paquete.", t: "Anexo a nota fiscal e várias fotos do pacote." },
        { s: "Si no recibo una respuesta en un plazo de quince días, presentaré una reclamación ante la oficina del consumidor.", t: "Se eu não receber uma resposta no prazo de quinze dias, apresentarei uma reclamação ao órgão de defesa do consumidor." },
        { s: "En espera de una pronta solución, les saluda atentamente,", t: "No aguardo de uma solução rápida, cumprimenta-os atenciosamente," },
        { s: "Mariana Costa", t: "Mariana Costa" }
      ]
    },
    {
      title: "Perfil profissional do currículo",
      level: "B2",
      explain: "É o parágrafo de abertura do 'currículum' ou 'CV'. Em três a seis linhas, diga cargo, anos de experiência, especialidades, um resultado com número e o que procura. Os adjetivos concordam com quem escreve ('especializada', 'acostumbrado'). Note o espaço entre o número e o símbolo de porcentagem: 40 %.",
      text: [
        { s: "Responsable de marketing digital con ocho años de experiencia en comercio electrónico.", t: "Responsável de marketing digital com oito anos de experiência em comércio eletrônico." },
        { s: "Especializada en estrategia de contenidos, posicionamiento web y análisis de datos.", t: "Especializada em estratégia de conteúdo, SEO e análise de dados." },
        { s: "He dirigido un equipo de seis personas y he aumentado el tráfico de la web un 40 % en dos años.", t: "Liderei uma equipe de seis pessoas e aumentei o tráfego do site em 40% em dois anos." },
        { s: "Estoy acostumbrada a trabajar en entornos internacionales, en portugués, español e inglés.", t: "Estou acostumada a trabalhar em ambientes internacionais, em português, espanhol e inglês." },
        { s: "Soy una persona organizada, creativa y orientada a resultados.", t: "Sou uma pessoa organizada, criativa e orientada a resultados." },
        { s: "Busco un puesto de responsabilidad en una empresa innovadora.", t: "Procuro um cargo de responsabilidade em uma empresa inovadora." }
      ]
    },
    {
      title: "Carta de apresentação",
      level: "B2",
      explain: "Acompanha o currículo. Partes: a vaga e onde foi publicada, formação e experiência, interesse pela empresa e pedido de entrevista. Fórmulas fixas: 'Me dirijo a usted para presentar mi candidatura…', 'Adjunto mi currículum' e 'Quedo a su disposición'. Mantenha o 'usted' do começo ao fim e não passe de uma página.",
      text: [
        { s: "Asunto: Candidatura al puesto de jefe de proyectos", t: "Assunto: Candidatura à vaga de gerente de projetos" },
        { s: "Estimada señora Gómez:", t: "Prezada senhora Gómez," },
        { s: "Me dirijo a usted para presentar mi candidatura al puesto de jefe de proyectos publicado en su página web.", t: "Dirijo-me à senhora para apresentar a minha candidatura à vaga de gerente de projetos publicada no site da empresa." },
        { s: "Soy licenciado en Administración de Empresas y he trabajado durante cinco años en una empresa de logística en Brasil.", t: "Sou formado em Administração de Empresas e trabalhei por cinco anos em uma empresa de logística no Brasil." },
        { s: "Esta experiencia me ha permitido desarrollar mi capacidad de organización y de liderazgo.", t: "Essa experiência me permitiu desenvolver a minha capacidade de organização e de liderança." },
        { s: "Me interesa especialmente su empresa por su compromiso con la sostenibilidad.", t: "A sua empresa me interessa especialmente pelo compromisso com a sustentabilidade." },
        { s: "Adjunto mi currículum para que pueda valorar mi perfil.", t: "Anexo o meu currículo para que a senhora possa avaliar o meu perfil." },
        { s: "Estaría encantado de ampliar esta información en una entrevista personal.", t: "Eu teria muito prazer em detalhar essas informações em uma entrevista pessoal." },
        { s: "Quedo a su disposición y le agradezco su atención.", t: "Fico à sua disposição e agradeço a sua atenção." },
        { s: "Atentamente,", t: "Atenciosamente," },
        { s: "Lucas Almeida", t: "Lucas Almeida" }
      ]
    },
    {
      title: "Parágrafo de opinião",
      level: "B2",
      explain: "Típico das provas DELE e SIELE. Comece com a tese ('En mi opinión…'), organize os argumentos com conectores ('En primer lugar', 'Además', 'Por otra parte'), admita o outro lado ('Es cierto que… Sin embargo…') e conclua com 'Por todo ello…'. Os conectores no início da frase são seguidos de vírgula.",
      text: [
        { s: "En mi opinión, el teletrabajo tiene más ventajas que inconvenientes.", t: "Na minha opinião, o trabalho remoto tem mais vantagens do que desvantagens." },
        { s: "En primer lugar, permite ahorrar el tiempo que antes se perdía en los desplazamientos.", t: "Em primeiro lugar, permite economizar o tempo que antes se perdia nos deslocamentos." },
        { s: "Además, facilita la conciliación entre la vida laboral y la personal.", t: "Além disso, facilita a conciliação entre a vida profissional e a pessoal." },
        { s: "Es cierto que algunas personas se sienten aisladas cuando trabajan solas en casa.", t: "É verdade que algumas pessoas se sentem isoladas quando trabalham sozinhas em casa." },
        { s: "Sin embargo, este problema puede resolverse con reuniones presenciales periódicas.", t: "No entanto, esse problema pode ser resolvido com reuniões presenciais periódicas." },
        { s: "Por otra parte, las empresas reducen sus gastos de oficina.", t: "Por outro lado, as empresas reduzem os gastos com escritório." },
        { s: "Por todo ello, considero que un modelo híbrido es la mejor solución.", t: "Por tudo isso, considero que um modelo híbrido é a melhor solução." }
      ]
    },
    {
      title: "Relatório (informe)",
      level: "C1",
      explain: "Texto profissional, impessoal e objetivo. Estrutura: objetivo ('El presente informe tiene como objetivo…'), dados, análise, recomendações e conclusão. Prefira construções impessoais com 'se' ('se observa', 'se recomienda') e conectores formais como 'no obstante', 'por consiguiente' e 'asimismo'.",
      text: [
        { s: "Asunto: Informe sobre la satisfacción de los clientes en 2025", t: "Assunto: Relatório sobre a satisfação dos clientes em 2025" },
        { s: "El presente informe tiene como objetivo analizar los resultados de la encuesta de satisfacción realizada en diciembre.", t: "O presente relatório tem como objetivo analisar os resultados da pesquisa de satisfação realizada em dezembro." },
        { s: "Participaron en ella 1200 clientes de las cinco sucursales de la empresa.", t: "Participaram dela 1.200 clientes das cinco filiais da empresa." },
        { s: "Los datos revelan que el 82 % de los encuestados se declara satisfecho con el servicio.", t: "Os dados revelam que 82% dos entrevistados se declaram satisfeitos com o serviço." },
        { s: "No obstante, se observa un descenso de cuatro puntos con respecto al año anterior.", t: "No entanto, observa-se uma queda de quatro pontos em relação ao ano anterior." },
        { s: "Las principales quejas se refieren a los plazos de entrega y a la atención telefónica.", t: "As principais queixas se referem aos prazos de entrega e ao atendimento telefônico." },
        { s: "Por consiguiente, se recomienda reforzar el equipo de atención al cliente.", t: "Consequentemente, recomenda-se reforçar a equipe de atendimento ao cliente." },
        { s: "Asimismo, sería conveniente revisar los acuerdos con las empresas de transporte.", t: "Da mesma forma, seria conveniente rever os acordos com as transportadoras." },
        { s: "En conclusión, los resultados son positivos, aunque existe un claro margen de mejora.", t: "Em conclusão, os resultados são positivos, embora exista uma clara margem de melhoria." }
      ]
    },
    {
      title: "Parágrafo acadêmico",
      level: "C1",
      explain: "Para ensaios, artigos e trabalhos universitários. Começa com a frase-tópico, apresenta o que dizem os autores ('Según…'), traz uma ressalva ('Cabe matizar…') e termina com uma conclusão prudente. O condicional ('contribuirían', 'resultaría') serve para atenuar afirmações. Evite a primeira pessoa do singular e cite sempre as fontes.",
      text: [
        { s: "La influencia de las redes sociales en el debate público ha sido objeto de numerosos estudios.", t: "A influência das redes sociais no debate público tem sido objeto de numerosos estudos." },
        { s: "Según diversos autores, estas plataformas contribuirían a la polarización de las opiniones.", t: "Segundo diversos autores, essas plataformas contribuiriam para a polarização das opiniões." },
        { s: "En efecto, los algoritmos tienden a mostrar a los usuarios contenidos afines a sus convicciones.", t: "De fato, os algoritmos tendem a mostrar aos usuários conteúdos afins às suas convicções." },
        { s: "Cabe matizar, sin embargo, esta afirmación.", t: "Cabe, no entanto, relativizar essa afirmação." },
        { s: "Otras investigaciones señalan que los internautas están expuestos a una diversidad de fuentes mayor de lo que suele suponerse.", t: "Outras pesquisas apontam que os internautas estão expostos a uma diversidade de fontes maior do que se costuma supor." },
        { s: "Por lo tanto, resultaría reduccionista atribuir este fenómeno únicamente a las redes sociales.", t: "Portanto, seria reducionista atribuir esse fenômeno unicamente às redes sociais." },
        { s: "En definitiva, su papel solo puede entenderse a la luz del contexto político y mediático en el que se insertan.", t: "Em suma, o papel delas só pode ser entendido à luz do contexto político e midiático em que se inserem." }
      ]
    }
  ]
};
