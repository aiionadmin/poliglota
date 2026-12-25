window.VERBS = window.VERBS || {};
window.VERBS.fr = {
  persons: ["je","tu","il / elle / on","nous","vous","ils / elles"],
  tenses: [
    { id: "pres", name: "Présent", use: "Ações habituais, fatos e o que acontece agora (não há forma separada para \"estou fazendo\"); também futuro próximo combinado." },
    { id: "imp", name: "Imparfait", use: "Hábitos, descrições e ações em andamento no passado, como o nosso imperfeito (falava, comia); também depois de \"si\" em hipóteses." },
    { id: "fut", name: "Futur simple", use: "Ações futuras, previsões e promessas (falarei, irei); na fala do dia a dia alterna com \"aller + infinitivo\"." },
    { id: "cond", name: "Conditionnel présent", use: "Hipóteses, pedidos educados e conselhos, como o nosso futuro do pretérito (Je voudrais = eu gostaria)." },
    { id: "subj", name: "Subjonctif présent", use: "Desejos, dúvidas, emoções e obrigações depois de \"que\" (Il faut que tu viennes); cobre também o que em português seria o imperfeito do subjuntivo na fala." },
    { id: "ps", name: "Passé simple", use: "Passado concluído usado na escrita literária e formal (romances, contos, história); na fala usa-se o passé composé no lugar." },
    { id: "impv", name: "Impératif", use: "Ordens, pedidos, instruções e conselhos diretos; só existe para tu, nous e vous, sem pronome sujeito (Parle ! Parlons ! Parlez !)." }
  ],
  verbs: [
    { inf: "parler", t: "falar", aux: "avoir", irr: false, ger: "parlant", part: "parlé",
      forms: {
        pres: ["parle","parles","parle","parlons","parlez","parlent"],
        imp: ["parlais","parlais","parlait","parlions","parliez","parlaient"],
        fut: ["parlerai","parleras","parlera","parlerons","parlerez","parleront"],
        cond: ["parlerais","parlerais","parlerait","parlerions","parleriez","parleraient"],
        subj: ["parle","parles","parle","parlions","parliez","parlent"],
        ps: ["parlai","parlas","parla","parlâmes","parlâtes","parlèrent"],
        impv: ["—","parle","—","parlons","parlez","—"]
      } },
    { inf: "finir", t: "terminar; acabar", aux: "avoir", irr: false, ger: "finissant", part: "fini",
      forms: {
        pres: ["finis","finis","finit","finissons","finissez","finissent"],
        imp: ["finissais","finissais","finissait","finissions","finissiez","finissaient"],
        fut: ["finirai","finiras","finira","finirons","finirez","finiront"],
        cond: ["finirais","finirais","finirait","finirions","finiriez","finiraient"],
        subj: ["finisse","finisses","finisse","finissions","finissiez","finissent"],
        ps: ["finis","finis","finit","finîmes","finîtes","finirent"],
        impv: ["—","finis","—","finissons","finissez","—"]
      } },
    { inf: "vendre", t: "vender", aux: "avoir", irr: false, ger: "vendant", part: "vendu",
      forms: {
        pres: ["vends","vends","vend","vendons","vendez","vendent"],
        imp: ["vendais","vendais","vendait","vendions","vendiez","vendaient"],
        fut: ["vendrai","vendras","vendra","vendrons","vendrez","vendront"],
        cond: ["vendrais","vendrais","vendrait","vendrions","vendriez","vendraient"],
        subj: ["vende","vendes","vende","vendions","vendiez","vendent"],
        ps: ["vendis","vendis","vendit","vendîmes","vendîtes","vendirent"],
        impv: ["—","vends","—","vendons","vendez","—"]
      } },
    { inf: "être", t: "ser; estar", aux: "avoir", irr: true, ger: "étant", part: "été",
      forms: {
        pres: ["suis","es","est","sommes","êtes","sont"],
        imp: ["étais","étais","était","étions","étiez","étaient"],
        fut: ["serai","seras","sera","serons","serez","seront"],
        cond: ["serais","serais","serait","serions","seriez","seraient"],
        subj: ["sois","sois","soit","soyons","soyez","soient"],
        ps: ["fus","fus","fut","fûmes","fûtes","furent"],
        impv: ["—","sois","—","soyons","soyez","—"]
      } },
    { inf: "avoir", t: "ter", aux: "avoir", irr: true, ger: "ayant", part: "eu",
      forms: {
        pres: ["ai","as","a","avons","avez","ont"],
        imp: ["avais","avais","avait","avions","aviez","avaient"],
        fut: ["aurai","auras","aura","aurons","aurez","auront"],
        cond: ["aurais","aurais","aurait","aurions","auriez","auraient"],
        subj: ["aie","aies","ait","ayons","ayez","aient"],
        ps: ["eus","eus","eut","eûmes","eûtes","eurent"],
        impv: ["—","aie","—","ayons","ayez","—"]
      } },
    { inf: "aller", t: "ir", aux: "être", irr: true, ger: "allant", part: "allé",
      forms: {
        pres: ["vais","vas","va","allons","allez","vont"],
        imp: ["allais","allais","allait","allions","alliez","allaient"],
        fut: ["irai","iras","ira","irons","irez","iront"],
        cond: ["irais","irais","irait","irions","iriez","iraient"],
        subj: ["aille","ailles","aille","allions","alliez","aillent"],
        ps: ["allai","allas","alla","allâmes","allâtes","allèrent"],
        impv: ["—","va","—","allons","allez","—"]
      } },
    { inf: "faire", t: "fazer", aux: "avoir", irr: true, ger: "faisant", part: "fait",
      forms: {
        pres: ["fais","fais","fait","faisons","faites","font"],
        imp: ["faisais","faisais","faisait","faisions","faisiez","faisaient"],
        fut: ["ferai","feras","fera","ferons","ferez","feront"],
        cond: ["ferais","ferais","ferait","ferions","feriez","feraient"],
        subj: ["fasse","fasses","fasse","fassions","fassiez","fassent"],
        ps: ["fis","fis","fit","fîmes","fîtes","firent"],
        impv: ["—","fais","—","faisons","faites","—"]
      } },
    { inf: "dire", t: "dizer", aux: "avoir", irr: true, ger: "disant", part: "dit",
      forms: {
        pres: ["dis","dis","dit","disons","dites","disent"],
        imp: ["disais","disais","disait","disions","disiez","disaient"],
        fut: ["dirai","diras","dira","dirons","direz","diront"],
        cond: ["dirais","dirais","dirait","dirions","diriez","diraient"],
        subj: ["dise","dises","dise","disions","disiez","disent"],
        ps: ["dis","dis","dit","dîmes","dîtes","dirent"],
        impv: ["—","dis","—","disons","dites","—"]
      } },
    { inf: "pouvoir", t: "poder", aux: "avoir", irr: true, ger: "pouvant", part: "pu",
      forms: {
        pres: ["peux","peux","peut","pouvons","pouvez","peuvent"],
        imp: ["pouvais","pouvais","pouvait","pouvions","pouviez","pouvaient"],
        fut: ["pourrai","pourras","pourra","pourrons","pourrez","pourront"],
        cond: ["pourrais","pourrais","pourrait","pourrions","pourriez","pourraient"],
        subj: ["puisse","puisses","puisse","puissions","puissiez","puissent"],
        ps: ["pus","pus","put","pûmes","pûtes","purent"],
        impv: ["—","—","—","—","—","—"]
      } },
    { inf: "vouloir", t: "querer", aux: "avoir", irr: true, ger: "voulant", part: "voulu",
      forms: {
        pres: ["veux","veux","veut","voulons","voulez","veulent"],
        imp: ["voulais","voulais","voulait","voulions","vouliez","voulaient"],
        fut: ["voudrai","voudras","voudra","voudrons","voudrez","voudront"],
        cond: ["voudrais","voudrais","voudrait","voudrions","voudriez","voudraient"],
        subj: ["veuille","veuilles","veuille","voulions","vouliez","veuillent"],
        ps: ["voulus","voulus","voulut","voulûmes","voulûtes","voulurent"],
        impv: ["—","veuille","—","veuillons","veuillez","—"]
      } },
    { inf: "savoir", t: "saber", aux: "avoir", irr: true, ger: "sachant", part: "su",
      forms: {
        pres: ["sais","sais","sait","savons","savez","savent"],
        imp: ["savais","savais","savait","savions","saviez","savaient"],
        fut: ["saurai","sauras","saura","saurons","saurez","sauront"],
        cond: ["saurais","saurais","saurait","saurions","sauriez","sauraient"],
        subj: ["sache","saches","sache","sachions","sachiez","sachent"],
        ps: ["sus","sus","sut","sûmes","sûtes","surent"],
        impv: ["—","sache","—","sachons","sachez","—"]
      } },
    { inf: "voir", t: "ver", aux: "avoir", irr: true, ger: "voyant", part: "vu",
      forms: {
        pres: ["vois","vois","voit","voyons","voyez","voient"],
        imp: ["voyais","voyais","voyait","voyions","voyiez","voyaient"],
        fut: ["verrai","verras","verra","verrons","verrez","verront"],
        cond: ["verrais","verrais","verrait","verrions","verriez","verraient"],
        subj: ["voie","voies","voie","voyions","voyiez","voient"],
        ps: ["vis","vis","vit","vîmes","vîtes","virent"],
        impv: ["—","vois","—","voyons","voyez","—"]
      } },
    { inf: "devoir", t: "dever", aux: "avoir", irr: true, ger: "devant", part: "dû",
      forms: {
        pres: ["dois","dois","doit","devons","devez","doivent"],
        imp: ["devais","devais","devait","devions","deviez","devaient"],
        fut: ["devrai","devras","devra","devrons","devrez","devront"],
        cond: ["devrais","devrais","devrait","devrions","devriez","devraient"],
        subj: ["doive","doives","doive","devions","deviez","doivent"],
        ps: ["dus","dus","dut","dûmes","dûtes","durent"],
        impv: ["—","dois","—","devons","devez","—"]
      } },
    { inf: "venir", t: "vir", aux: "être", irr: true, ger: "venant", part: "venu",
      forms: {
        pres: ["viens","viens","vient","venons","venez","viennent"],
        imp: ["venais","venais","venait","venions","veniez","venaient"],
        fut: ["viendrai","viendras","viendra","viendrons","viendrez","viendront"],
        cond: ["viendrais","viendrais","viendrait","viendrions","viendriez","viendraient"],
        subj: ["vienne","viennes","vienne","venions","veniez","viennent"],
        ps: ["vins","vins","vint","vînmes","vîntes","vinrent"],
        impv: ["—","viens","—","venons","venez","—"]
      } },
    { inf: "prendre", t: "pegar; tomar", aux: "avoir", irr: true, ger: "prenant", part: "pris",
      forms: {
        pres: ["prends","prends","prend","prenons","prenez","prennent"],
        imp: ["prenais","prenais","prenait","prenions","preniez","prenaient"],
        fut: ["prendrai","prendras","prendra","prendrons","prendrez","prendront"],
        cond: ["prendrais","prendrais","prendrait","prendrions","prendriez","prendraient"],
        subj: ["prenne","prennes","prenne","prenions","preniez","prennent"],
        ps: ["pris","pris","prit","prîmes","prîtes","prirent"],
        impv: ["—","prends","—","prenons","prenez","—"]
      } },
    { inf: "mettre", t: "pôr; colocar", aux: "avoir", irr: true, ger: "mettant", part: "mis",
      forms: {
        pres: ["mets","mets","met","mettons","mettez","mettent"],
        imp: ["mettais","mettais","mettait","mettions","mettiez","mettaient"],
        fut: ["mettrai","mettras","mettra","mettrons","mettrez","mettront"],
        cond: ["mettrais","mettrais","mettrait","mettrions","mettriez","mettraient"],
        subj: ["mette","mettes","mette","mettions","mettiez","mettent"],
        ps: ["mis","mis","mit","mîmes","mîtes","mirent"],
        impv: ["—","mets","—","mettons","mettez","—"]
      } },
    { inf: "croire", t: "crer; acreditar; achar", aux: "avoir", irr: true, ger: "croyant", part: "cru",
      forms: {
        pres: ["crois","crois","croit","croyons","croyez","croient"],
        imp: ["croyais","croyais","croyait","croyions","croyiez","croyaient"],
        fut: ["croirai","croiras","croira","croirons","croirez","croiront"],
        cond: ["croirais","croirais","croirait","croirions","croiriez","croiraient"],
        subj: ["croie","croies","croie","croyions","croyiez","croient"],
        ps: ["crus","crus","crut","crûmes","crûtes","crurent"],
        impv: ["—","crois","—","croyons","croyez","—"]
      } },
    { inf: "tenir", t: "segurar; manter", aux: "avoir", irr: true, ger: "tenant", part: "tenu",
      forms: {
        pres: ["tiens","tiens","tient","tenons","tenez","tiennent"],
        imp: ["tenais","tenais","tenait","tenions","teniez","tenaient"],
        fut: ["tiendrai","tiendras","tiendra","tiendrons","tiendrez","tiendront"],
        cond: ["tiendrais","tiendrais","tiendrait","tiendrions","tiendriez","tiendraient"],
        subj: ["tienne","tiennes","tienne","tenions","teniez","tiennent"],
        ps: ["tins","tins","tint","tînmes","tîntes","tinrent"],
        impv: ["—","tiens","—","tenons","tenez","—"]
      } },
    { inf: "partir", t: "partir; ir embora", aux: "être", irr: true, ger: "partant", part: "parti",
      forms: {
        pres: ["pars","pars","part","partons","partez","partent"],
        imp: ["partais","partais","partait","partions","partiez","partaient"],
        fut: ["partirai","partiras","partira","partirons","partirez","partiront"],
        cond: ["partirais","partirais","partirait","partirions","partiriez","partiraient"],
        subj: ["parte","partes","parte","partions","partiez","partent"],
        ps: ["partis","partis","partit","partîmes","partîtes","partirent"],
        impv: ["—","pars","—","partons","partez","—"]
      } },
    { inf: "sortir", t: "sair", aux: "être", irr: true, ger: "sortant", part: "sorti",
      forms: {
        pres: ["sors","sors","sort","sortons","sortez","sortent"],
        imp: ["sortais","sortais","sortait","sortions","sortiez","sortaient"],
        fut: ["sortirai","sortiras","sortira","sortirons","sortirez","sortiront"],
        cond: ["sortirais","sortirais","sortirait","sortirions","sortiriez","sortiraient"],
        subj: ["sorte","sortes","sorte","sortions","sortiez","sortent"],
        ps: ["sortis","sortis","sortit","sortîmes","sortîtes","sortirent"],
        impv: ["—","sors","—","sortons","sortez","—"]
      } },
    { inf: "connaître", t: "conhecer", aux: "avoir", irr: true, ger: "connaissant", part: "connu",
      forms: {
        pres: ["connais","connais","connaît","connaissons","connaissez","connaissent"],
        imp: ["connaissais","connaissais","connaissait","connaissions","connaissiez","connaissaient"],
        fut: ["connaîtrai","connaîtras","connaîtra","connaîtrons","connaîtrez","connaîtront"],
        cond: ["connaîtrais","connaîtrais","connaîtrait","connaîtrions","connaîtriez","connaîtraient"],
        subj: ["connaisse","connaisses","connaisse","connaissions","connaissiez","connaissent"],
        ps: ["connus","connus","connut","connûmes","connûtes","connurent"],
        impv: ["—","connais","—","connaissons","connaissez","—"]
      } },
    { inf: "comprendre", t: "compreender; entender", aux: "avoir", irr: true, ger: "comprenant", part: "compris",
      forms: {
        pres: ["comprends","comprends","comprend","comprenons","comprenez","comprennent"],
        imp: ["comprenais","comprenais","comprenait","comprenions","compreniez","comprenaient"],
        fut: ["comprendrai","comprendras","comprendra","comprendrons","comprendrez","comprendront"],
        cond: ["comprendrais","comprendrais","comprendrait","comprendrions","comprendriez","comprendraient"],
        subj: ["comprenne","comprennes","comprenne","comprenions","compreniez","comprennent"],
        ps: ["compris","compris","comprit","comprîmes","comprîtes","comprirent"],
        impv: ["—","comprends","—","comprenons","comprenez","—"]
      } },
    { inf: "attendre", t: "esperar; aguardar", aux: "avoir", irr: false, ger: "attendant", part: "attendu",
      forms: {
        pres: ["attends","attends","attend","attendons","attendez","attendent"],
        imp: ["attendais","attendais","attendait","attendions","attendiez","attendaient"],
        fut: ["attendrai","attendras","attendra","attendrons","attendrez","attendront"],
        cond: ["attendrais","attendrais","attendrait","attendrions","attendriez","attendraient"],
        subj: ["attende","attendes","attende","attendions","attendiez","attendent"],
        ps: ["attendis","attendis","attendit","attendîmes","attendîtes","attendirent"],
        impv: ["—","attends","—","attendons","attendez","—"]
      } },
    { inf: "rendre", t: "devolver; tornar", aux: "avoir", irr: false, ger: "rendant", part: "rendu",
      forms: {
        pres: ["rends","rends","rend","rendons","rendez","rendent"],
        imp: ["rendais","rendais","rendait","rendions","rendiez","rendaient"],
        fut: ["rendrai","rendras","rendra","rendrons","rendrez","rendront"],
        cond: ["rendrais","rendrais","rendrait","rendrions","rendriez","rendraient"],
        subj: ["rende","rendes","rende","rendions","rendiez","rendent"],
        ps: ["rendis","rendis","rendit","rendîmes","rendîtes","rendirent"],
        impv: ["—","rends","—","rendons","rendez","—"]
      } },
    { inf: "répondre", t: "responder", aux: "avoir", irr: false, ger: "répondant", part: "répondu",
      forms: {
        pres: ["réponds","réponds","répond","répondons","répondez","répondent"],
        imp: ["répondais","répondais","répondait","répondions","répondiez","répondaient"],
        fut: ["répondrai","répondras","répondra","répondrons","répondrez","répondront"],
        cond: ["répondrais","répondrais","répondrait","répondrions","répondriez","répondraient"],
        subj: ["réponde","répondes","réponde","répondions","répondiez","répondent"],
        ps: ["répondis","répondis","répondit","répondîmes","répondîtes","répondirent"],
        impv: ["—","réponds","—","répondons","répondez","—"]
      } },
    { inf: "écrire", t: "escrever", aux: "avoir", irr: true, ger: "écrivant", part: "écrit",
      forms: {
        pres: ["écris","écris","écrit","écrivons","écrivez","écrivent"],
        imp: ["écrivais","écrivais","écrivait","écrivions","écriviez","écrivaient"],
        fut: ["écrirai","écriras","écrira","écrirons","écrirez","écriront"],
        cond: ["écrirais","écrirais","écrirait","écririons","écririez","écriraient"],
        subj: ["écrive","écrives","écrive","écrivions","écriviez","écrivent"],
        ps: ["écrivis","écrivis","écrivit","écrivîmes","écrivîtes","écrivirent"],
        impv: ["—","écris","—","écrivons","écrivez","—"]
      } },
    { inf: "lire", t: "ler", aux: "avoir", irr: true, ger: "lisant", part: "lu",
      forms: {
        pres: ["lis","lis","lit","lisons","lisez","lisent"],
        imp: ["lisais","lisais","lisait","lisions","lisiez","lisaient"],
        fut: ["lirai","liras","lira","lirons","lirez","liront"],
        cond: ["lirais","lirais","lirait","lirions","liriez","liraient"],
        subj: ["lise","lises","lise","lisions","lisiez","lisent"],
        ps: ["lus","lus","lut","lûmes","lûtes","lurent"],
        impv: ["—","lis","—","lisons","lisez","—"]
      } },
    { inf: "boire", t: "beber", aux: "avoir", irr: true, ger: "buvant", part: "bu",
      forms: {
        pres: ["bois","bois","boit","buvons","buvez","boivent"],
        imp: ["buvais","buvais","buvait","buvions","buviez","buvaient"],
        fut: ["boirai","boiras","boira","boirons","boirez","boiront"],
        cond: ["boirais","boirais","boirait","boirions","boiriez","boiraient"],
        subj: ["boive","boives","boive","buvions","buviez","boivent"],
        ps: ["bus","bus","but","bûmes","bûtes","burent"],
        impv: ["—","bois","—","buvons","buvez","—"]
      } },
    { inf: "vivre", t: "viver", aux: "avoir", irr: true, ger: "vivant", part: "vécu",
      forms: {
        pres: ["vis","vis","vit","vivons","vivez","vivent"],
        imp: ["vivais","vivais","vivait","vivions","viviez","vivaient"],
        fut: ["vivrai","vivras","vivra","vivrons","vivrez","vivront"],
        cond: ["vivrais","vivrais","vivrait","vivrions","vivriez","vivraient"],
        subj: ["vive","vives","vive","vivions","viviez","vivent"],
        ps: ["vécus","vécus","vécut","vécûmes","vécûtes","vécurent"],
        impv: ["—","vis","—","vivons","vivez","—"]
      } },
    { inf: "suivre", t: "seguir", aux: "avoir", irr: true, ger: "suivant", part: "suivi",
      forms: {
        pres: ["suis","suis","suit","suivons","suivez","suivent"],
        imp: ["suivais","suivais","suivait","suivions","suiviez","suivaient"],
        fut: ["suivrai","suivras","suivra","suivrons","suivrez","suivront"],
        cond: ["suivrais","suivrais","suivrait","suivrions","suivriez","suivraient"],
        subj: ["suive","suives","suive","suivions","suiviez","suivent"],
        ps: ["suivis","suivis","suivit","suivîmes","suivîtes","suivirent"],
        impv: ["—","suis","—","suivons","suivez","—"]
      } },
    { inf: "ouvrir", t: "abrir", aux: "avoir", irr: true, ger: "ouvrant", part: "ouvert",
      forms: {
        pres: ["ouvre","ouvres","ouvre","ouvrons","ouvrez","ouvrent"],
        imp: ["ouvrais","ouvrais","ouvrait","ouvrions","ouvriez","ouvraient"],
        fut: ["ouvrirai","ouvriras","ouvrira","ouvrirons","ouvrirez","ouvriront"],
        cond: ["ouvrirais","ouvrirais","ouvrirait","ouvririons","ouvririez","ouvriraient"],
        subj: ["ouvre","ouvres","ouvre","ouvrions","ouvriez","ouvrent"],
        ps: ["ouvris","ouvris","ouvrit","ouvrîmes","ouvrîtes","ouvrirent"],
        impv: ["—","ouvre","—","ouvrons","ouvrez","—"]
      } },
    { inf: "recevoir", t: "receber", aux: "avoir", irr: true, ger: "recevant", part: "reçu",
      forms: {
        pres: ["reçois","reçois","reçoit","recevons","recevez","reçoivent"],
        imp: ["recevais","recevais","recevait","recevions","receviez","recevaient"],
        fut: ["recevrai","recevras","recevra","recevrons","recevrez","recevront"],
        cond: ["recevrais","recevrais","recevrait","recevrions","recevriez","recevraient"],
        subj: ["reçoive","reçoives","reçoive","recevions","receviez","reçoivent"],
        ps: ["reçus","reçus","reçut","reçûmes","reçûtes","reçurent"],
        impv: ["—","reçois","—","recevons","recevez","—"]
      } },
    { inf: "sentir", t: "sentir; cheirar", aux: "avoir", irr: true, ger: "sentant", part: "senti",
      forms: {
        pres: ["sens","sens","sent","sentons","sentez","sentent"],
        imp: ["sentais","sentais","sentait","sentions","sentiez","sentaient"],
        fut: ["sentirai","sentiras","sentira","sentirons","sentirez","sentiront"],
        cond: ["sentirais","sentirais","sentirait","sentirions","sentiriez","sentiraient"],
        subj: ["sente","sentes","sente","sentions","sentiez","sentent"],
        ps: ["sentis","sentis","sentit","sentîmes","sentîtes","sentirent"],
        impv: ["—","sens","—","sentons","sentez","—"]
      } },
    { inf: "dormir", t: "dormir", aux: "avoir", irr: true, ger: "dormant", part: "dormi",
      forms: {
        pres: ["dors","dors","dort","dormons","dormez","dorment"],
        imp: ["dormais","dormais","dormait","dormions","dormiez","dormaient"],
        fut: ["dormirai","dormiras","dormira","dormirons","dormirez","dormiront"],
        cond: ["dormirais","dormirais","dormirait","dormirions","dormiriez","dormiraient"],
        subj: ["dorme","dormes","dorme","dormions","dormiez","dorment"],
        ps: ["dormis","dormis","dormit","dormîmes","dormîtes","dormirent"],
        impv: ["—","dors","—","dormons","dormez","—"]
      } },
    { inf: "courir", t: "correr", aux: "avoir", irr: true, ger: "courant", part: "couru",
      forms: {
        pres: ["cours","cours","court","courons","courez","courent"],
        imp: ["courais","courais","courait","courions","couriez","couraient"],
        fut: ["courrai","courras","courra","courrons","courrez","courront"],
        cond: ["courrais","courrais","courrait","courrions","courriez","courraient"],
        subj: ["coure","coures","coure","courions","couriez","courent"],
        ps: ["courus","courus","courut","courûmes","courûtes","coururent"],
        impv: ["—","cours","—","courons","courez","—"]
      } },
    { inf: "mourir", t: "morrer", aux: "être", irr: true, ger: "mourant", part: "mort",
      forms: {
        pres: ["meurs","meurs","meurt","mourons","mourez","meurent"],
        imp: ["mourais","mourais","mourait","mourions","mouriez","mouraient"],
        fut: ["mourrai","mourras","mourra","mourrons","mourrez","mourront"],
        cond: ["mourrais","mourrais","mourrait","mourrions","mourriez","mourraient"],
        subj: ["meure","meures","meure","mourions","mouriez","meurent"],
        ps: ["mourus","mourus","mourut","mourûmes","mourûtes","moururent"],
        impv: ["—","meurs","—","mourons","mourez","—"]
      } },
    { inf: "naître", t: "nascer", aux: "être", irr: true, ger: "naissant", part: "né",
      forms: {
        pres: ["nais","nais","naît","naissons","naissez","naissent"],
        imp: ["naissais","naissais","naissait","naissions","naissiez","naissaient"],
        fut: ["naîtrai","naîtras","naîtra","naîtrons","naîtrez","naîtront"],
        cond: ["naîtrais","naîtrais","naîtrait","naîtrions","naîtriez","naîtraient"],
        subj: ["naisse","naisses","naisse","naissions","naissiez","naissent"],
        ps: ["naquis","naquis","naquit","naquîmes","naquîtes","naquirent"],
        impv: ["—","nais","—","naissons","naissez","—"]
      } },
    { inf: "plaire", t: "agradar", aux: "avoir", irr: true, ger: "plaisant", part: "plu",
      forms: {
        pres: ["plais","plais","plaît","plaisons","plaisez","plaisent"],
        imp: ["plaisais","plaisais","plaisait","plaisions","plaisiez","plaisaient"],
        fut: ["plairai","plairas","plaira","plairons","plairez","plairont"],
        cond: ["plairais","plairais","plairait","plairions","plairiez","plairaient"],
        subj: ["plaise","plaises","plaise","plaisions","plaisiez","plaisent"],
        ps: ["plus","plus","plut","plûmes","plûtes","plurent"],
        impv: ["—","plais","—","plaisons","plaisez","—"]
      } },
    { inf: "craindre", t: "temer; recear", aux: "avoir", irr: true, ger: "craignant", part: "craint",
      forms: {
        pres: ["crains","crains","craint","craignons","craignez","craignent"],
        imp: ["craignais","craignais","craignait","craignions","craigniez","craignaient"],
        fut: ["craindrai","craindras","craindra","craindrons","craindrez","craindront"],
        cond: ["craindrais","craindrais","craindrait","craindrions","craindriez","craindraient"],
        subj: ["craigne","craignes","craigne","craignions","craigniez","craignent"],
        ps: ["craignis","craignis","craignit","craignîmes","craignîtes","craignirent"],
        impv: ["—","crains","—","craignons","craignez","—"]
      } },
    { inf: "conduire", t: "dirigir (veículo); conduzir", aux: "avoir", irr: true, ger: "conduisant", part: "conduit",
      forms: {
        pres: ["conduis","conduis","conduit","conduisons","conduisez","conduisent"],
        imp: ["conduisais","conduisais","conduisait","conduisions","conduisiez","conduisaient"],
        fut: ["conduirai","conduiras","conduira","conduirons","conduirez","conduiront"],
        cond: ["conduirais","conduirais","conduirait","conduirions","conduiriez","conduiraient"],
        subj: ["conduise","conduises","conduise","conduisions","conduisiez","conduisent"],
        ps: ["conduisis","conduisis","conduisit","conduisîmes","conduisîtes","conduisirent"],
        impv: ["—","conduis","—","conduisons","conduisez","—"]
      } },
    { inf: "envoyer", t: "enviar; mandar", aux: "avoir", irr: true, ger: "envoyant", part: "envoyé",
      forms: {
        pres: ["envoie","envoies","envoie","envoyons","envoyez","envoient"],
        imp: ["envoyais","envoyais","envoyait","envoyions","envoyiez","envoyaient"],
        fut: ["enverrai","enverras","enverra","enverrons","enverrez","enverront"],
        cond: ["enverrais","enverrais","enverrait","enverrions","enverriez","enverraient"],
        subj: ["envoie","envoies","envoie","envoyions","envoyiez","envoient"],
        ps: ["envoyai","envoyas","envoya","envoyâmes","envoyâtes","envoyèrent"],
        impv: ["—","envoie","—","envoyons","envoyez","—"]
      } },
    { inf: "appeler", t: "chamar; ligar (telefonar)", aux: "avoir", irr: true, ger: "appelant", part: "appelé",
      forms: {
        pres: ["appelle","appelles","appelle","appelons","appelez","appellent"],
        imp: ["appelais","appelais","appelait","appelions","appeliez","appelaient"],
        fut: ["appellerai","appelleras","appellera","appellerons","appellerez","appelleront"],
        cond: ["appellerais","appellerais","appellerait","appellerions","appelleriez","appelleraient"],
        subj: ["appelle","appelles","appelle","appelions","appeliez","appellent"],
        ps: ["appelai","appelas","appela","appelâmes","appelâtes","appelèrent"],
        impv: ["—","appelle","—","appelons","appelez","—"]
      } },
    { inf: "acheter", t: "comprar", aux: "avoir", irr: true, ger: "achetant", part: "acheté",
      forms: {
        pres: ["achète","achètes","achète","achetons","achetez","achètent"],
        imp: ["achetais","achetais","achetait","achetions","achetiez","achetaient"],
        fut: ["achèterai","achèteras","achètera","achèterons","achèterez","achèteront"],
        cond: ["achèterais","achèterais","achèterait","achèterions","achèteriez","achèteraient"],
        subj: ["achète","achètes","achète","achetions","achetiez","achètent"],
        ps: ["achetai","achetas","acheta","achetâmes","achetâtes","achetèrent"],
        impv: ["—","achète","—","achetons","achetez","—"]
      } },
    { inf: "préférer", t: "preferir", aux: "avoir", irr: true, ger: "préférant", part: "préféré",
      forms: {
        pres: ["préfère","préfères","préfère","préférons","préférez","préfèrent"],
        imp: ["préférais","préférais","préférait","préférions","préfériez","préféraient"],
        fut: ["préférerai","préféreras","préférera","préférerons","préférerez","préféreront"],
        cond: ["préférerais","préférerais","préférerait","préférerions","préféreriez","préféreraient"],
        subj: ["préfère","préfères","préfère","préférions","préfériez","préfèrent"],
        ps: ["préférai","préféras","préféra","préférâmes","préférâtes","préférèrent"],
        impv: ["—","préfère","—","préférons","préférez","—"]
      } },
    { inf: "manger", t: "comer", aux: "avoir", irr: true, ger: "mangeant", part: "mangé",
      forms: {
        pres: ["mange","manges","mange","mangeons","mangez","mangent"],
        imp: ["mangeais","mangeais","mangeait","mangions","mangiez","mangeaient"],
        fut: ["mangerai","mangeras","mangera","mangerons","mangerez","mangeront"],
        cond: ["mangerais","mangerais","mangerait","mangerions","mangeriez","mangeraient"],
        subj: ["mange","manges","mange","mangions","mangiez","mangent"],
        ps: ["mangeai","mangeas","mangea","mangeâmes","mangeâtes","mangèrent"],
        impv: ["—","mange","—","mangeons","mangez","—"]
      } },
    { inf: "commencer", t: "começar", aux: "avoir", irr: true, ger: "commençant", part: "commencé",
      forms: {
        pres: ["commence","commences","commence","commençons","commencez","commencent"],
        imp: ["commençais","commençais","commençait","commencions","commenciez","commençaient"],
        fut: ["commencerai","commenceras","commencera","commencerons","commencerez","commenceront"],
        cond: ["commencerais","commencerais","commencerait","commencerions","commenceriez","commenceraient"],
        subj: ["commence","commences","commence","commencions","commenciez","commencent"],
        ps: ["commençai","commenças","commença","commençâmes","commençâtes","commencèrent"],
        impv: ["—","commence","—","commençons","commencez","—"]
      } },
    { inf: "payer", t: "pagar", aux: "avoir", irr: true, ger: "payant", part: "payé",
      forms: {
        pres: ["paie","paies","paie","payons","payez","paient"],
        imp: ["payais","payais","payait","payions","payiez","payaient"],
        fut: ["paierai","paieras","paiera","paierons","paierez","paieront"],
        cond: ["paierais","paierais","paierait","paierions","paieriez","paieraient"],
        subj: ["paie","paies","paie","payions","payiez","paient"],
        ps: ["payai","payas","paya","payâmes","payâtes","payèrent"],
        impv: ["—","paie","—","payons","payez","—"]
      } },
    { inf: "s'asseoir", t: "sentar-se", aux: "être", irr: true, ger: "asseyant", part: "assis",
      forms: {
        pres: ["assieds","assieds","assied","asseyons","asseyez","asseyent"],
        imp: ["asseyais","asseyais","asseyait","asseyions","asseyiez","asseyaient"],
        fut: ["assiérai","assiéras","assiéra","assiérons","assiérez","assiéront"],
        cond: ["assiérais","assiérais","assiérait","assiérions","assiériez","assiéraient"],
        subj: ["asseye","asseyes","asseye","asseyions","asseyiez","asseyent"],
        ps: ["assis","assis","assit","assîmes","assîtes","assirent"],
        impv: ["—","assieds","—","asseyons","asseyez","—"]
      } },
    { inf: "falloir", t: "ser preciso; ter de (impessoal: il faut)", aux: "avoir", irr: true, ger: "—", part: "fallu",
      forms: {
        pres: ["—","—","faut","—","—","—"],
        imp: ["—","—","fallait","—","—","—"],
        fut: ["—","—","faudra","—","—","—"],
        cond: ["—","—","faudrait","—","—","—"],
        subj: ["—","—","faille","—","—","—"],
        ps: ["—","—","fallut","—","—","—"],
        impv: ["—","—","—","—","—","—"]
      } },
    { inf: "valoir", t: "valer", aux: "avoir", irr: true, ger: "valant", part: "valu",
      forms: {
        pres: ["vaux","vaux","vaut","valons","valez","valent"],
        imp: ["valais","valais","valait","valions","valiez","valaient"],
        fut: ["vaudrai","vaudras","vaudra","vaudrons","vaudrez","vaudront"],
        cond: ["vaudrais","vaudrais","vaudrait","vaudrions","vaudriez","vaudraient"],
        subj: ["vaille","vailles","vaille","valions","valiez","vaillent"],
        ps: ["valus","valus","valut","valûmes","valûtes","valurent"],
        impv: ["—","vaux","—","valons","valez","—"]
      } }
  ]
};
