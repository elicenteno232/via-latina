/* GRAMATIKA · Grekozko piezak: aurrizkiak, erroak eta atzizkiak, latinezko bikoteekin (DBH 4 eta Latina I).
   Azalpenak, taulak, itzulpenak eta ariketak geureak. Horazioren aipua: Epistulae II 1, 156-157. */
(() => {
const same = x => Array(4).fill(x).join("|");
const G = (g,t) => `<bdi dir="ltr"><span lang="el">${g}</span> *${t}*</bdi>`;
const W = s => `<bdi dir="ltr">${s.replace(/(^| · )(es|fr|eu) /g, '$1<small class="hkl">$2</small> ')}</bdi>`;

LATINA.gab = [["Α","α","a","alpha"],["Β","β","b","beta"],["Γ","γ","g","gamma"],["Δ","δ","d","delta"],["Ε","ε","e","epsilon"],["Ζ","ζ","z","zeta"],["Η","η","ē","eta"],["Θ","θ","th","theta"],["Ι","ι","i","iota"],["Κ","κ","k","kappa"],["Λ","λ","l","lambda"],["Μ","μ","m","mu"],["Ν","ν","n","nu"],["Ξ","ξ","x","xi"],["Ο","ο","o","omicron"],["Π","π","p","pi"],["Ρ","ρ","r","rho"],["Σ","σ,ς","s","sigma"],["Τ","τ","t","tau"],["Υ","υ","y","upsilon"],["Φ","φ","ph","phi"],["Χ","χ","kh","khi"],["Ψ","ψ","ps","psi"],["Ω","ω","ō","omega"]];
LATINA.hkg = [
 {w:[["δῆμος","r","dêmos"],["κράτος","r","krátos"]], m:SPLIT("herria + boterea → demokrazia|pueblo + poder → democracia|peuple + pouvoir → démocratie|شعب + سلطة ← ديمقراطية")},
 {w:[["ἀ","a","a-"],["φωνή","r","phōnḗ"]], m:SPLIT("gabe + ahotsa → afonia|sin + voz → afonía|sans + voix → aphonie|بلا + صوت ← فقدان الصوت")},
 {w:[["ὀδοντ","r","odont-"],["λογία","s","-logía"]], m:SPLIT("hortza + azterketa → odontologia|diente + estudio → odontología|dent + étude → odontologie|سنّ + علم ← طبّ الأسنان")}
];

/* erroak gaika: grekoz | transkripzioa | eu | es | fr | ar | gaurko hitzak */
LATINA.hkr = [
 {t:SPLIT("Gorputza eta osasuna|Cuerpo y salud|Corps et santé|الجسم والصحّة"), it:[
  ["καρδία","kardía","bihotza|corazón|cœur|قلب","es cardiólogo · fr cardiologue · eu kardiologo"],
  ["κεφαλή","kephalḗ","burua|cabeza|tête|رأس","es encéfalo · fr encéphale · eu entzefalo"],
  ["δέρμα","dérma","azala|piel|peau|جلد","es dermatólogo · fr dermatologue · eu dermatologo"],
  ["αἷμα","haîma","odola|sangre|sang|دم","es hemorragia · fr hémorragie · eu hemorragia"],
  ["νεῦρον","neûron","nerbioa|nervio|nerf|عصب","es neurona · fr neurone · eu neurona"],
  ["ὀδούς, ὀδόντος","odoús, odóntos","hortza|diente|dent|سنّ","es odontólogo · fr odontologue · eu odontologo"],
  ["ψυχή","psychḗ","arima, gogoa|alma, mente|âme, esprit|نفس","es psicología · fr psychologie · eu psikologia"],
  ["πάθος","páthos","sufrimendua, sentimendua|sufrimiento, sentimiento|souffrance, sentiment|معاناة، شعور","es patología, simpatía · fr pathologie · eu patologia"]]},
 {t:SPLIT("Natura|Naturaleza|Nature|الطبيعة"), it:[
  ["βίος","bíos","bizitza|vida|vie|حياة","es biología · fr biologie · eu biologia"],
  ["ζῷον","zôion","animalia|animal|animal|حيوان","es zoológico · fr zoologie · eu zoologiko"],
  ["ἵππος","híppos","zaldia|caballo|cheval|حصان","es hipódromo · fr hippodrome · eu hipodromo"],
  ["φυτόν","phytón","landarea|planta|plante|نبات","es fitoterapia · fr phytothérapie · eu fitoterapia"],
  ["ὕδωρ","hýdōr","ura|agua|eau|ماء","es hidráulico · fr hydraulique · eu hidrauliko"],
  ["πῦρ","pŷr","sua|fuego|feu|نار","es pirómano · fr pyromane · eu piromano"],
  ["γῆ","gê","lurra|tierra|terre|أرض","es geografía · fr géographie · eu geografia"],
  ["ἥλιος","hḗlios","eguzkia|sol|soleil|شمس","es heliocéntrico · fr héliocentrique · eu heliozentriko"],
  ["ἀστήρ, ἄστρον","astḗr, ástron","izarra|estrella|étoile|نجم","es astronauta · fr astronaute · eu astronauta"]]},
 {t:SPLIT("Jendea eta gizartea|Personas y sociedad|Les gens et la société|الناس والمجتمع"), it:[
  ["ἄνθρωπος","ánthrōpos","gizakia|ser humano|être humain|إنسان","es antropología · fr anthropologie · eu antropologia"],
  ["γυνή, γυναικός","gynḗ, gynaikós","emakumea|mujer|femme|امرأة","es ginecólogo · fr gynécologue · eu ginekologo"],
  ["παῖς, παιδός","paîs, paidós","haurra|niño, niña|enfant|طفل","es pedagogía, pediatra · fr pédagogie, pédiatre · eu pedagogia, pediatra"],
  ["δῆμος","dêmos","herria|pueblo|peuple|شعب","es demografía · fr démographie · eu demografia"],
  ["πόλις","pólis","hiria|ciudad|cité|مدينة","es política, metrópoli · fr politique, métropole · eu politika, metropoli"],
  ["ξένος","xénos","atzerritarra|extranjero|étranger|أجنبي","es xenofobia · fr xénophobie · eu xenofobia"],
  ["θεός","theós","jainkoa|dios|dieu|إله","es teología · fr théologie · eu teologia"],
  ["ὄνομα","ónoma","izena|nombre|nom|اسم","es sinónimo · fr synonyme · eu sinonimo"]]},
 {t:SPLIT("Zientzia eta tresnak|Ciencia e instrumentos|Sciences et instruments|العلوم والأدوات"), it:[
  ["λόγος","lógos","hitza, arrazoia|palabra, razón|parole, raison|كلمة، عقل","es diálogo · fr dialogue · eu dialogo"],
  ["γράφω","gráphō","idatzi|escribir|écrire|كتب","es bolígrafo, ortografía · fr orthographe · eu boligrafo, ortografia"],
  ["μέτρον","métron","neurria|medida|mesure|قياس","es termómetro · fr thermomètre · eu termometro"],
  ["σκοπέω","skopéō","begiratu, aztertu|observar|observer|راقب","es telescopio · fr télescope · eu teleskopio"],
  ["φωνή","phōnḗ","ahotsa, hotsa|voz, sonido|voix, son|صوت","es teléfono · fr téléphone · eu telefono"],
  ["φῶς, φωτός","phôs, phōtós","argia|luz|lumière|ضوء","es fotografía · fr photographie · eu fotografia"],
  ["χρόνος","khrónos","denbora|tiempo|temps|زمن","es cronología · fr chronologie · eu kronologia"],
  ["τόπος","tópos","lekua|lugar|lieu|مكان","es topónimo · fr toponyme · eu toponimo"],
  ["βιβλίον","biblíon","liburua|libro|livre|كتاب","es biblioteca · fr bibliothèque · eu biblioteka"]]},
 {t:SPLIT("Nolakoa da?|¿Cómo es?|Comment est-ce ?|كيف هو؟"), it:[
  ["νέος","néos","berria|nuevo|nouveau|جديد","es neolítico · fr néolithique · eu neolito"],
  ["παλαιός","palaiós","zaharra, antzinakoa|antiguo|ancien|قديم","es paleolítico · fr paléolithique · eu paleolito"],
  ["μικρός","mikrós","txikia|pequeño|petit|صغير","es microscopio · fr microscope · eu mikroskopio"],
  ["μέγας, μεγάλη","mégas, megálē","handia|grande|grand|كبير","es megáfono · fr mégaphone · eu megafono"],
  ["πολύς","polýs","asko|mucho|nombreux|كثير","es políglota · fr polyglotte · eu poliglota"],
  ["μόνος","mónos","bakarra|único, solo|seul|وحيد","es monólogo · fr monologue · eu monologo"],
  ["αὐτός","autós","bera, norbera|uno mismo|soi-même|ذات","es autógrafo · fr autographe · eu autografo"],
  ["ὁμός","homós","berdina|igual|semblable|مماثل","es homogéneo · fr homogène · eu homogeneo"],
  ["ὀρθός","orthós","zuzena|recto, correcto|droit, correct|مستقيم، صحيح","es ortografía · fr orthographe · eu ortografia"],
  ["θερμός","thermós","beroa|caliente|chaud|حارّ","es termo, termostato · fr thermostat · eu termostato"],
  ["ψευδής","pseudḗs","faltsua|falso|faux|كاذب","es seudónimo · fr pseudonyme · eu pseudonimo"]]}
];

const LT = SPLIT("Latinez|En latín|En latin|باللاتينية"), MN = SPLIT("Esanahia|Significado|Sens|المعنى"), TD = SPLIT("Gaur|Hoy|Aujourd’hui|اليوم"), GR = SPLIT("Grekoz|En griego|En grec|باليونانية");
LATINA.hkrL = [GR, MN, TD];
const letra = (g,l,h,d) => [g ? `<b lang="el">${g}</b>` : "", `**${l}**`, h, W(d)];

LATINA.units.grekoa = {
ins:"GRAECIA CAPTA", c:"c-sky", lv:["lvl_dbh","lvl_b1"],
short:O("Grekozko piezak","Piezas griegas","Éléments grecs","أجزاء يونانية"),
title:O("Grekozko aurrizkiak, erroak eta atzizkiak","Prefijos, raíces y sufijos griegos","Préfixes, racines et suffixes grecs","السوابق والجذور واللواحق اليونانية"),
lead:O("Medikuntzako, zientziako eta politikako hitz asko grekozko piezekin eginda daude. Eta ia pieza bakoitzak **latinezko bikote bat** du: ὕδωρ (*hýdōr*) eta *aqua*, ὑπέρ (*hypér*) eta *super*. Bikoteka ikasiz gero, errazagoa da.",
 "Muchas palabras de la medicina, la ciencia y la política están hechas con piezas griegas. Y casi todas tienen una **pareja latina**: ὕδωρ (*hýdōr*) y *aqua*, ὑπέρ (*hypér*) y *super*. Por parejas se aprenden mejor.",
 "Bien des mots de la médecine, des sciences et de la politique sont faits d’éléments grecs. Et presque tous ont un **équivalent latin** : ὕδωρ (*hýdōr*) et *aqua*, ὑπέρ (*hypér*) et *super*. Par paires, on les apprend mieux.",
 "كثير من كلمات الطبّ والعلوم والسياسة مكوّن من أجزاء يونانية. ولكلّ جزء تقريبًا **نظير لاتيني**: ὕδωρ (*hýdōr*) و*aqua*، ὑπέρ (*hypér*) و*super*. تعلّمها أزواجًا أسهل."),
parts:[
 {h:O("Zergatik grekoa latineko eskolan?","¿Por qué griego en clase de latín?","Pourquoi du grec en cours de latin ?","لماذا اليونانية في درس اللاتينية؟"),
  p:O("<p>Erromak Grezia konkistatu zuen, baina greziar kultura bereganatu zuen: filosofia, antzerkia, medikuntza… Horaziok honela esan zuen:</p><p class=\"la-h\">*Graecia capta ferum victorem cepit et artes intulit agresti Latio.*</p><p>«Grezia konkistatuak bere garaile basatia konkistatu zuen, eta arteak eraman zituen Lazio landatarrera.» (*Epistulae* II 1, 156-157)</p><p>Horregatik, grekozko hitzak **latinetik pasata** iritsi zaizkigu. Erromatarrek grekozko letrak honela idatzi zituzten:</p>",
   "<p>Roma conquistó Grecia, pero hizo suya la cultura griega: filosofía, teatro, medicina… Horacio lo dijo así:</p><p class=\"la-h\">*Graecia capta ferum victorem cepit et artes intulit agresti Latio.*</p><p>«La Grecia conquistada conquistó a su fiero vencedor y llevó las artes al rústico Lacio.» (*Epistulae* II 1, 156-157)</p><p>Por eso las palabras griegas nos han llegado **a través del latín**. Los romanos escribieron así las letras griegas:</p>",
   "<p>Rome a conquis la Grèce, mais elle a adopté la culture grecque : philosophie, théâtre, médecine… Horace l’a dit ainsi :</p><p class=\"la-h\">*Graecia capta ferum victorem cepit et artes intulit agresti Latio.*</p><p>« La Grèce conquise a conquis son farouche vainqueur et a porté les arts dans le rustique Latium. » (*Epistulae* II 1, 156-157)</p><p>C’est pourquoi les mots grecs nous sont parvenus **à travers le latin**. Les Romains écrivaient ainsi les lettres grecques :</p>",
   "<p>غزت روما اليونان، لكنّها تبنّت ثقافتها: الفلسفة والمسرح والطبّ… وقد قال هوراتيوس:</p><p class=\"la-h\">*Graecia capta ferum victorem cepit et artes intulit agresti Latio.*</p><p>«اليونان المغلوبة غلبت قاهرها الشرس، وحملت الفنون إلى لاتيوم الريفية.» (*Epistulae* II 1, 156-157)</p><p>لذلك وصلتنا الكلمات اليونانية **عبر اللاتينية**. وهكذا كتب الرومان الحروف اليونانية:</p>"),
  table:{head:[GR, LT, SPLIT("Adibidea|Ejemplo|Exemple|مثال"), TD], rows:[
   letra("φ","ph",G("φιλοσοφία","philosophia"),"es filosofía · fr philosophie · eu filosofia"),
   letra("θ","th",G("θέατρον","theatrum"),"es teatro · fr théâtre · eu teatro"),
   letra("χ","ch",G("χορός","chorus"),"es coro · fr chœur · eu koru"),
   letra("υ","y",G("μυστήριον","mysterium"),"es misterio · fr mystère · eu misterio"),
   letra("ῥ","rh",G("ῥυθμός","rhythmus"),"es ritmo · fr rythme · eu erritmo"),
   letra("ψ","ps",G("ψαλμός","psalmus"),"es salmo · fr psaume · eu salmo")]},
  p2:O("<p>Aztarna erraza: frantsesez (eta ingelesez) **ph, th, ch, y, rh** ikusten badituzu, hitza grekotik dator ia beti.</p>",
   "<p>Una pista fácil: si en francés (o en inglés) ves **ph, th, ch, y, rh**, la palabra suele venir del griego.</p>",
   "<p>Un indice facile : si tu vois **ph, th, rh, y** à l’intérieur d’un mot, ou **ch** prononcé « k », le mot vient souvent du grec.</p>",
   "<p>دليل سهل: إذا رأيت في الفرنسية (أو الإنجليزية) **ph, th, ch, y, rh** فالكلمة غالبًا من أصل يوناني.</p>")},
 {h:O("Greziar alfabetoa","El alfabeto griego","L’alphabet grec","الأبجدية اليونانية"),
  p:O("<p>24 letra ditu. Unitate honetan, grekozko hitzak **bi alfabetoetan** daude: greziar letrekin eta gureekin.</p>","<p>Tiene 24 letras. En esta unidad, las palabras griegas aparecen **en los dos alfabetos**: con letras griegas y con las nuestras.</p>","<p>Il a 24 lettres. Dans cette unité, les mots grecs apparaissent **dans les deux alphabets** : en lettres grecques et avec les nôtres.</p>","<p>فيها 24 حرفًا. وفي هذه الوحدة تظهر الكلمات اليونانية **بالأبجديتين**: بالحروف اليونانية وبالحروف اللاتينية.</p>"), x:"gab",
  p2:O("<ul><li>**ε / η** eta **ο / ω**: *e* eta *o* laburrak / luzeak (*ē*, *ō*).</li><li>**σ** hitz barruan, **ς** amaieran: κόσμος.</li><li>Bokal gaineko **῾** ikurra *h* bat da (ὕδωρ, *hýdōr*); **᾿** ikurrak ez du soinurik (ἀήρ, *aḗr*).</li><li>**γγ** *ng* irakurtzen da: ἄγγελος, *ángelos*.</li></ul>",
   "<ul><li>**ε / η** y **ο / ω**: *e* y *o* breves / largas (*ē*, *ō*).</li><li>**σ** dentro de palabra, **ς** al final: κόσμος.</li><li>El signo **῾** sobre una vocal es una *h* (ὕδωρ, *hýdōr*); el signo **᾿** no suena (ἀήρ, *aḗr*).</li><li>**γγ** se lee *ng*: ἄγγελος, *ángelos*.</li></ul>",
   "<ul><li>**ε / η** et **ο / ω** : *e* et *o* brefs / longs (*ē*, *ō*).</li><li>**σ** à l’intérieur du mot, **ς** à la fin : κόσμος.</li><li>Le signe **῾** sur une voyelle est un *h* (ὕδωρ, *hýdōr*) ; le signe **᾿** ne se prononce pas (ἀήρ, *aḗr*).</li><li>**γγ** se lit *ng* : ἄγγελος, *ángelos*.</li></ul>",
   "<ul><li>**ε / η** و**ο / ω**: صائتان قصيران / طويلان (*ē*، *ō*).</li><li>**σ** داخل الكلمة و**ς** في آخرها: κόσμος.</li><li>العلامة **῾** فوق الصائت هي *h* (ὕδωρ, *hýdōr*)، والعلامة **᾿** لا تُنطق (ἀήρ, *aḗr*).</li><li>**γγ** تُقرأ *ng*: ἄγγελος, *ángelos*.</li></ul>")},
 {h:O("Hitz bat, piezaka","Una palabra, por piezas","Un mot, pièce par pièce","الكلمة جزءًا جزءًا"),
  p:O("<p>Grekoak asko erabiltzen du **konposizioa**: bi erro elkartzea.</p>","<p>El griego usa mucho la **composición**: unir dos raíces.</p>","<p>Le grec emploie beaucoup la **composition** : l’union de deux racines.</p>","<p>تُكثر اليونانية من **التركيب**: جمع جذرين.</p>"), x:"hkg"},
 {h:O("Aurrizkiak, latinezkoekin alderatuta","Los prefijos, comparados con los latinos","Les préfixes, comparés aux latins","السوابق مقارنةً باللاتينية"),
  p:O("<p>Ὑπέρ (*hypér*) eta *super*, ὑπό (*hypó*) eta *sub*: antzekoak dira, greko eta latina ahaideak direlako.</p>","<p>Ὑπέρ (*hypér*) y *super*, ὑπό (*hypó*) y *sub* se parecen porque el griego y el latín son lenguas emparentadas.</p>","<p>Ὑπέρ (*hypér*) et *super*, ὑπό (*hypó*) et *sub* se ressemblent parce que le grec et le latin sont des langues parentes.</p>","<p>تتشابه ὑπέρ (*hypér*) و*super*، وὑπό (*hypó*) و*sub*، لأنّ اليونانية واللاتينية لغتان قريبتان.</p>"),
  table:{head:[SPLIT("Grekozkoa|Griego|Grec|اليونانية"), SPLIT("Latinezkoa|Latino|Latin|اللاتينية"), MN, TD], rows:[
   ["ἀ-, ἀν-","a-, an-","in-","gabe, ez|sin, no|sans, non|بلا، نفي","es anónimo · fr anonyme · eu anonimo"],
   ["ἀντι-","anti-","contra-","kontra|contra|contre|ضدّ","es antídoto · fr antidote · eu antidoto"],
   ["ἀπο-","apo-","ab-","-tik urrun|lejos de|loin de|بعيدًا عن","es apogeo · fr apogée · eu apogeo"],
   ["δια-","dia-","per-, trans-","zehar|a través de|à travers|عبر","es diámetro · fr diamètre · eu diametro"],
   ["δυσ-","dys-","male-","gaizki|mal|mal|سيّئ","es dislexia · fr dyslexie · eu dislexia"],
   ["ἐκ-, ἐξ-","ek-, ex-","ex-","kanpora|hacia fuera|hors de|إلى الخارج","es éxodo · fr exode · eu exodo"],
   ["ἐνδο-","endo-","intra-","barruan|dentro|dedans|داخل","es endogamia · fr endogamie · eu endogamia"],
   ["ἐπι-","epi-","super-","gainean|encima|sur|فوق","es epidermis · fr épiderme · eu epidermis"],
   ["εὐ-","eu-","bene-","ongi|bien|bien|حسن","es eufonía · fr euphonie · eu eufonia"],
   ["ὑπερ-","hyper-","super-","gainetik; gehiegi|por encima; demasiado|au-dessus ; trop|فوق؛ مفرط","es hipérbole · fr hyperbole · eu hiperbole"],
   ["ὑπο-","hypo-","sub-","azpian; gutxiegi|debajo; demasiado poco|sous ; trop peu|تحت؛ ناقص","es hipotermia · fr hypothermie · eu hipotermia"],
   ["μετα-","meta-","trans-, post-","aldaketa; ondoren|cambio; después|changement ; après|تحوّل؛ بعد","es metamorfosis · fr métamorphose · eu metamorfosi"],
   ["παρα-","para-","iuxta","ondoan; aurka|al lado; contra|à côté ; contre|بجانب؛ ضدّ","es paralelo · fr parallèle · eu paralelo"],
   ["περι-","peri-","circum-","inguruan|alrededor|autour|حول","es perímetro · fr périmètre · eu perimetro"],
   ["προ-","pro-","prae-, pro-","aurretik|antes, delante|avant, devant|قبل، أمام","es prólogo · fr prologue · eu prologo"],
   ["συν-, συμ-","syn-, sym-","con-","elkarrekin|con, junto|avec, ensemble|معًا","es sinfonía · fr symphonie · eu sinfonia"]
  ].map(([g,t,l,m,d]) => [`<bdi dir="ltr">**${t}** <span lang="el">${g}</span></bdi>`, `<bdi dir="ltr">*${l}*</bdi>`, SPLIT(m), W(d)])}},
 {h:O("Erroak, gaika","Las raíces, por temas","Les racines, par thèmes","الجذور بحسب الموضوع"),
  p:O("<p>Ireki gai bat. Estali esanahia eta asmatu gaurko hitzetatik.</p>","<p>Abre un tema. Tapa el significado y dedúcelo por las palabras de hoy.</p>","<p>Ouvre un thème. Cache le sens et devine-le d’après les mots d’aujourd’hui.</p>","<p>افتح موضوعًا. غطِّ المعنى واستنتجه من كلمات اليوم.</p>"), x:"hkr"},
 {h:O("Hitz-bukaerak","Los finales de palabra","Les fins de mot","نهايات الكلمات"),
  table:{head:[SPLIT("Bukaera|Final|Fin|النهاية"), MN, TD], rows:[
   ["-λογία","-logía","azterketa, zientzia|estudio, ciencia|étude, science|علم","es geología · fr géologie · eu geologia"],
   ["-νομία","-nomía","legea, antolaketa|ley, organización|loi, organisation|قانون، تنظيم","es economía · fr économie · eu ekonomia"],
   ["-κρατία","-kratía","boterea|poder, gobierno|pouvoir|سلطة","es aristocracia · fr aristocratie · eu aristokrazia"],
   ["-αρχία","-arkhía","agintea|mando|commandement|حكم","es monarquía · fr monarchie · eu monarkia"],
   ["-φιλία","-philía","zaletasuna|amor, afición|amour, goût|حبّ","es bibliofilia · fr bibliophilie · eu bibliofilia"],
   ["-φοβία","-phobía","beldurra|miedo|peur|خوف","es claustrofobia · fr claustrophobie · eu klaustrofobia"],
   ["-θήκη","-thḗkē","gordelekua|lugar donde se guarda|lieu où l’on range|مكان الحفظ","es discoteca · fr discothèque · eu diskoteka"],
   ["-αλγία","-algía","mina|dolor|douleur|ألم","es neuralgia · fr névralgie · eu neuralgia"],
   ["-ῖτις","-îtis","hantura|inflamación|inflammation|التهاب","es otitis · fr otite · eu otitis"],
   ["-θεραπεία","-therapeía","tratamendua|tratamiento|traitement|علاج","es fisioterapia · fr physiothérapie · eu fisioterapia"],
   ["-ισμός","-ismós","doktrina, jarduera|doctrina, actividad|doctrine, activité|مذهب، نشاط","es ostracismo · fr ostracisme · eu ostrazismo"]
  ].map(([g,t,m,d]) => [`<bdi dir="ltr">**${t}** <span lang="el">${g}</span></bdi>`, SPLIT(m), W(d)])}},
 {h:O("Bikote handia: grekoa eta latina","La gran pareja: griego y latín","Le grand duo : grec et latin","الثنائي الكبير: اليونانية واللاتينية"),
  p:O("<p>Gauza bera, bi errorekin. Horregatik esaten dugu «**akua**tikoa» eta «**hidrau**likoa».</p>","<p>La misma cosa, con dos raíces. Por eso decimos «**acuá**tico» y también «**hidrá**ulico».</p>","<p>La même chose, avec deux racines. C’est pourquoi on dit « **aqua**tique » et aussi « **hydrau**lique ».</p>","<p>الشيء نفسه بجذرين. لذلك نجد بالإسبانية *acuático* وأيضًا *hidráulico*.</p>"),
  table:{head:[MN, GR, LT, SPLIT("Bi hitz|Dos palabras|Deux mots|كلمتان")], rows:[
   ["ura|agua|eau|ماء","ὕδωρ","hýdōr","aqua","hidroterapia / akuario|hidroterapia / acuario|hydrothérapie / aquarium|hidroterapia / acuario"],
   ["lurra|tierra|terre|أرض","γῆ","gê","terra","geologia / territorio|geología / territorio|géologie / territoire|geología / territorio"],
   ["eguzkia|sol|soleil|شمس","ἥλιος","hḗlios","sol","heliozentriko / solstizio|heliocéntrico / solar|héliocentrique / solaire|heliocéntrico / solar"],
   ["bizitza|vida|vie|حياة","βίος","bíos","vita","biologia / bitamina|biología / vital|biologie / vital|biología / vital"],
   ["zaldia|caballo|cheval|حصان","ἵππος","híppos","equus","hipiko / ekuestre|hípico / ecuestre|hippique / équestre|hípico / ecuestre"],
   ["hortza|diente|dent|سنّ","ὀδούς","odoús","dens","odontologo / dentista|odontólogo / dentista|odontologue / dentiste|odontólogo / dentista"],
   ["oina|pie|pied|قدم","πούς, ποδός","poús, podós","pes, pedis","podologo / pedal|podólogo / pedal|podologue / pédale|podólogo / pedal"],
   ["bihotza|corazón|cœur|قلب","καρδία","kardía","cor","kardiako / kordial|cardíaco / cordial|cardiaque / cordial|cardíaco / cordial"]
  ].map(([m,g,t,l,d]) => [SPLIT(m), G(g,t), `<bdi dir="ltr">*${l}*</bdi>`, SPLIT(d)])}},
 {h:O("Zenbakiak","Los números","Les nombres","الأعداد"),
  table:{head:["", SPLIT("Grekozkoa|Griego|Grec|اليونانية"), LT, SPLIT("Adibideak|Ejemplos|Exemples|أمثلة")], rows:[
   ["1","μονο- *mono-*","uni-","monologo / uniforme|monólogo / uniforme|monologue / uniforme"],
   ["2","δι- *di-*","bi-","diptongo / bipedo|diptongo / bípedo|diphtongue / bipède"],
   ["3","τρι- *tri-*","tri-","tripode / triangelu|trípode / triángulo|trépied / triangle"],
   ["4","τετρα- *tetra-*","quadri-","tetraedro / kuadrupedo|tetraedro / cuadrúpedo|tétraèdre / quadrupède"],
   ["5","πεντα- *penta-*","quinque-","pentagono / kinteto|pentágono / quinteto|pentagone / quintette"],
   ["6","ἑξα- *hexa-*","sex-","hexagono / sexteto|hexágono / sexteto|hexagone / sextuor"],
   ["7","ἑπτα- *hepta-*","septem-","heptagono / septeto|heptágono / septiembre|heptagone / septembre"],
   ["8","ὀκτω- *okto-*","octo-","oktogono / oktabilla|octógono / octubre|octogone / octobre"],
   ["10","δεκα- *deka-*","decem-","dekalogo / dezimal|decálogo / decimal|décalogue / décimal"],
   ["100","ἑκατόν → *hecto-*","centum-","hektometro / zentimetro|hectómetro / centímetro|hectomètre / centimètre"],
   ["1000","χίλιοι → *kilo-*","mille-","kilometro / milimetro|kilómetro / milímetro|kilomètre / millimètre"]
  ].map(([n,g,l,d]) => { const p = d.split("|"); return [`**${n}**`, `<bdi dir="ltr">${g}</bdi>`, `<bdi dir="ltr">*${l}*</bdi>`, SPLIT([...p, p[1]].join("|"))]; })},
  p2:O("<div class=\"box tip\"><b>Sistema metrikoaren sekretua.</b> Grekozkoek **biderkatu** egiten dute (*deka-, hekto-, kilo-*: 10, 100, 1000 metro). Latinezkoek **zatitu** (*dezi-, zenti-, mili-*: metroaren hamarrena, ehunena, milarena).</div><div class=\"box tip\"><b>Kontuz: pieza berdinak, jatorri ezberdinak.</b><ul><li>**hipo-**: ὑπό «azpian» (*hipotermia*) edo ἵππος «zaldia» (*hipodromo*).</li><li>**ped-**: παῖς «haurra» (*pediatra*) edo latinezko *pes* «oina» (*pedal*).</li><li>**homo-**: ὁμός «berdina» (*homogeneo*) edo latinezko *homo* «gizakia» (*homizida*).</li></ul><b>Hibridoak:</b> pieza bat grekoa, bestea latina: τῆλε (*têle*) + *visio* → telebista; *socius* + -λογία (*logía*) → soziologia.</div>",
   "<div class=\"box tip\"><b>El secreto del sistema métrico.</b> Los prefijos griegos **multiplican** (*deca-, hecto-, kilo-*: 10, 100, 1000 metros). Los latinos **dividen** (*deci-, centi-, mili-*: la décima, centésima o milésima parte del metro).</div><div class=\"box tip\"><b>Cuidado: piezas iguales, orígenes distintos.</b><ul><li>**hipo-**: ὑπό «debajo» (*hipotermia*) o ἵππος «caballo» (*hipódromo*).</li><li>**ped-**: παῖς «niño» (*pediatra*) o el latín *pes* «pie» (*pedal*).</li><li>**homo-**: ὁμός «igual» (*homogéneo*) o el latín *homo* «ser humano» (*homicida*).</li></ul><b>Híbridos:</b> una pieza griega y otra latina: τῆλε (*têle*) + *visio* → televisión; *socius* + -λογία (*logía*) → sociología.</div>",
   "<div class=\"box tip\"><b>Le secret du système métrique.</b> Les préfixes grecs **multiplient** (*déca-, hecto-, kilo-* : 10, 100, 1000 mètres). Les latins **divisent** (*déci-, centi-, milli-* : le dixième, le centième, le millième du mètre).</div><div class=\"box tip\"><b>Attention : éléments semblables, origines différentes.</b><ul><li>**hypo- / hippo-** : ὑπό « sous » (*hypothermie*) ou ἵππος « cheval » (*hippodrome*). Le français les distingue par l’orthographe.</li><li>**péd-** : παῖς « enfant » (*pédiatre*) ou le latin *pes* « pied » (*pédale*).</li><li>**homo-** : ὁμός « semblable » (*homogène*) ou le latin *homo* « être humain » (*homicide*).</li></ul><b>Hybrides :</b> un élément grec et un latin : τῆλε (*têle*) + *visio* → télévision ; *socius* + -λογία (*logía*) → sociologie.</div>",
   "<div class=\"box tip\"><b>سرّ النظام المتري.</b> السوابق اليونانية **تضرب** (<bdi dir=\"ltr\">*deca-, hecto-, kilo-*</bdi>: 10 و100 و1000 متر)، واللاتينية **تقسم** (<bdi dir=\"ltr\">*deci-, centi-, mili-*</bdi>: عُشر المتر وجزء من مئة وجزء من ألف).</div><div class=\"box tip\"><b>انتبه: أجزاء متشابهة وأصول مختلفة.</b><ul><li><bdi dir=\"ltr\">**hipo-**</bdi>: ὑπό «تحت» (*hipotermia*) أو ἵππος «حصان» (*hipódromo*).</li><li><bdi dir=\"ltr\">**ped-**</bdi>: παῖς «طفل» (*pediatra*) أو اللاتينية *pes* «قدم» (*pedal*).</li><li><bdi dir=\"ltr\">**homo-**</bdi>: ὁμός «مماثل» (*homogéneo*) أو اللاتينية *homo* «إنسان» (*homicida*).</li></ul><b>كلمات هجينة:</b> جزء يوناني وآخر لاتيني: τῆλε (*têle*) مع *visio* (تلفزيون)، و*socius* مع -λογία (*logía*) (علم الاجتماع).</div>")}
],
bridge:O("<h3>Euskaraz: bi garaitako hitzak</h3><p>Grekozko hitz batzuk **oso aspaldi** sartu ziren euskaran, latinaren bidez, eta aldatu egin dira: ἐκκλησία → *ecclesia* → **eliza**; ἄγγελος → *angelus* → **aingeru**; διάβολος → *diabolus* → **deabru**; σχολή → *schola* → **eskola**. Beste batzuk berriak dira eta ia ez dira aldatu: *biologia*, *demokrazia*, *telefono*.</p>",
 "<h3>Y en tus lenguas: palabras de dos épocas</h3><p>Algunas palabras griegas entraron **hace mucho**, a través del latín, y han cambiado: ἐκκλησία → *ecclesia* → **iglesia**; ἄγγελος → *angelus* → **ángel**; διάβολος → *diabolus* → **diablo**; σχολή → *schola* → **escuela**. Otras son recientes y casi no han cambiado: *biología*, *telescopio*, *teléfono*.</p>",
 "<h3>Et dans tes langues : des mots de deux époques</h3><p>Certains mots grecs sont entrés **il y a longtemps**, par le latin, et ils ont changé : ἐκκλησία → *ecclesia* → **église** ; ἄγγελος → *angelus* → **ange** ; διάβολος → *diabolus* → **diable** ; σχολή → *schola* → **école**. D’autres sont récents et n’ont presque pas changé : *biologie*, *télescope*, *téléphone*.</p>",
 "<h3>وبالعربية؟</h3><p>أخذت العربية أيضًا كلمات من اليونانية، وبعضها منذ العصور الوسطى حين تُرجمت كتب الفلسفة والعلوم: φιλοσοφία ← **فلسفة**، μουσική ← **موسيقى**، γεωγραφία ← **جغرافيا**. وبفضل تلك الترجمات العربية وصل إلى أوروبا جزء من علم اليونان.</p>"),
self:[O("…hamar aurrizki greko latinezko bikotearekin lotzen.","…unir diez prefijos griegos con su pareja latina.","…associer dix préfixes grecs à leur équivalent latin.","…أربط عشر سوابق يونانية بنظيرها اللاتيني."),
 O("…hogei erro grekoren esanahia esaten.","…decir el significado de veinte raíces griegas.","…donner le sens de vingt racines grecques.","…أذكر معنى عشرين جذرًا يونانيًا."),
 O("…hitz zientifiko bat piezetatik ulertzen.","…entender una palabra científica por sus piezas.","…comprendre un mot scientifique d’après ses éléments.","…أفهم كلمة علمية من أجزائها."),
 O("…*hipodromo* eta *hipotermia* hitzetako *hipo-* bereizten.","…distinguir el *hipo-* de *hipódromo* y el de *hipotermia*.","…distinguer *hippo-* et *hypo-*.","…أميّز بين *hipo* في *hipódromo* و*hipotermia*.")],
ex:[{k:"gk1", T:O("1. Zer gehitzen du aurrizkiak?","1. ¿Qué añade el prefijo?","1. Qu’ajoute le préfixe ?","1. ماذا تضيف السابقة؟"), D:O("Grekozko hitzak dira, bi alfabetoetan idatzita.","Son palabras griegas, escritas en los dos alfabetos.","Ce sont des mots grecs, écrits dans les deux alphabets.","كلمات يونانية مكتوبة بالأبجديتين.")},
 {k:"gk2", T:O("2. Zer esan nahi du?","2. ¿Qué significa?","2. Que veut dire ce mot ?","2. ماذا تعني؟"), D:O("Hiztegirik gabe: piezak batu.","Sin diccionario: suma las piezas.","Sans dictionnaire : additionne les éléments.","دون معجم: اجمع الأجزاء.")},
 {k:"gk3", T:O("3. Bilatu latinezko bikotea","3. Busca la pareja latina","3. Trouve l’équivalent latin","3. ابحث عن النظير اللاتيني"), D:O("Zein latinezko hitzek esan nahi du gauza bera?","¿Qué palabra latina significa lo mismo?","Quel mot latin a le même sens ?","أيّ كلمة لاتينية لها المعنى نفسه؟")},
 {k:"gk4", T:O("4. Pieza bera, bi jatorri","4. La misma pieza, dos orígenes","4. Un élément, deux origines","4. جزء واحد وأصلان"), D:O("Nondik dator letra lodiz dagoen pieza?","¿De dónde viene la pieza en negrita?","D’où vient l’élément en gras ?","من أين جاء الجزء المكتوب بخطّ عريض؟")},
 {k:"gk5", T:O("5. Zein da hibridoa?","5. ¿Cuál es el híbrido?","5. Lequel est hybride ?","5. ما الكلمة الهجينة؟"), D:O("Hitz batek pieza greko bat eta latinezko bat ditu. Besteak greko hutsak dira.","Una palabra mezcla griego y latín. Las otras son griegas del todo.","Un mot mélange le grec et le latin. Les autres sont entièrement grecs.","كلمة واحدة تمزج اليونانية باللاتينية، والأخريان يونانيتان بالكامل.")}],
task:{k:"gk6", T:O("6. Zeregina: hitz-asmatzaileak","6. Tarea: inventores de palabras","6. Tâche : inventeurs de mots","6. مهمة: مخترعو الكلمات"),
 prompt:O("<p>Asmatu **hiru hitz berri** grekozko piezekin: (1) zientzia bat, (2) beldur edo zaletasun bat, (3) tresna bat. Bakoitzean: (a) idatzi piezak eta esanahia; (b) egin hiztegiko definizio bat; (c) idatzi esaldi bat. Gero, eman hitzak ikaskide bati, esanahia asma dezan.</p>",
  "<p>Inventa **tres palabras nuevas** con piezas griegas: (1) una ciencia, (2) un miedo o una afición, (3) un instrumento. De cada una: (a) escribe las piezas y su significado; (b) redacta una definición de diccionario; (c) escribe una frase. Después, da las palabras a otra persona de clase para que adivine qué significan.</p>",
  "<p>Invente **trois mots nouveaux** avec des éléments grecs : (1) une science, (2) une peur ou une passion, (3) un instrument. Pour chacun : (a) écris les éléments et leur sens ; (b) rédige une définition de dictionnaire ; (c) écris une phrase. Ensuite, donne les mots à quelqu’un de la classe, qui devra deviner leur sens.</p>",
  "<p>اخترع **ثلاث كلمات جديدة** بأجزاء يونانية: (1) علم، (2) خوف أو هواية، (3) أداة. لكلّ كلمة: (أ) اكتب أجزاءها ومعانيها؛ (ب) اكتب تعريفًا كما في المعجم؛ (ج) اكتب جملة. ثم أعطِ الكلمات لشخص من الصفّ ليخمّن معناها.</p>"),
 model:O("<ul><li>**hipnologia** (ὕπνος (*hýpnos*) «loa» + -λογία (*-logía*)): loaren zientzia. «Hipnologiako ikasgelan denak lo zeuden.»</li><li>**kronofobia** (χρόνος (*khrónos*) «denbora» + -φοβία (*-phobía*)): denborarik ez izateko beldurra. «Azterketa-astean kronofobia dut.»</li><li>**megaloskopio** (μέγας (*mégas*) «handia» + σκοπέω (*skopéō*) «begiratu»): gauza handiak txiki ikusteko tresna. «Megaloskopioarekin, eskola etxetxo bat da.»</li></ul>",
  "<ul><li>**hipnología** (ὕπνος (*hýpnos*) «sueño» + -λογία (*-logía*)): ciencia del sueño. «En clase de hipnología todo el mundo dormía.»</li><li>**cronofobia** (χρόνος (*khrónos*) «tiempo» + -φοβία (*-phobía*)): miedo a quedarse sin tiempo. «En semana de exámenes tengo cronofobia.»</li><li>**megaloscopio** (μέγας (*mégas*) «grande» + σκοπέω (*skopéō*) «observar»): instrumento para ver pequeñas las cosas grandes. «Con el megaloscopio, el instituto parece una casita.»</li></ul>",
  "<ul><li>**hypnologie** (ὕπνος (*hýpnos*) « sommeil » + -λογία (*-logía*)) : science du sommeil. « En cours d’hypnologie, tout le monde dormait. »</li><li>**chronophobie** (χρόνος (*khrónos*) « temps » + -φοβία (*-phobía*)) : peur de manquer de temps. « Pendant les examens, je souffre de chronophobie. »</li><li>**mégaloscope** (μέγας (*mégas*) « grand » + σκοπέω (*skopéō*) « observer ») : instrument pour voir petites les grandes choses. « Au mégaloscope, le lycée ressemble à une maisonnette. »</li></ul>",
  "<ul><li>**hipnología** (ὕπνος (*hýpnos*) «نوم» مع -λογία (*logía*)): علم النوم. «في درس علم النوم كان الجميع نائمين.»</li><li>**cronofobia** (χρόνος (*khrónos*) «زمن» مع -φοβία (*-phobía*)): الخوف من نفاد الوقت. «في أسبوع الامتحانات أصاب بها.»</li><li>**megaloscopio** (μέγας (*mégas*) «كبير» مع σκοπέω (*skopéō*) «راقب»): أداة لرؤية الأشياء الكبيرة صغيرة. «تبدو المدرسة بها بيتًا صغيرًا.»</li></ul>"),
 crit:[O("Hiru hitzek grekozko bi pieza dituzte gutxienez.","Las tres palabras tienen al menos dos piezas griegas.","Les trois mots ont au moins deux éléments grecs.","في كلّ كلمة جزءان يونانيان على الأقلّ."),
  O("Piezen esanahia ondo idatzi dut.","He escrito bien el significado de las piezas.","J’ai bien écrit le sens des éléments.","كتبت معاني الأجزاء بشكل صحيح."),
  O("Definizioa argia da.","La definición es clara.","La définition est claire.","التعريف واضح."),
  O("Beste norbaitek esanahia asmatu du.","Otra persona ha adivinado el significado.","Quelqu’un d’autre a deviné le sens.","خمّن شخص آخر المعنى.")]}
};

const A = LATINA.ariketak;
/* grekozko hitza | oinarria | aukerak | erantzuna | laguntza */
A.gk1 = [
 ["ἄνυδρος","ánhydros","ὕδωρ","hýdōr","ura|agua|eau|ماء",["urez betea|lleno de agua|plein d’eau|مليء بالماء","urik gabea|sin agua|sans eau|بلا ماء","ur azpian|bajo el agua|sous l’eau|تحت الماء"],1,"*An-*: gabe.|*An-*: sin.|*An-* : sans.|*an-*: بلا."],
 ["περίμετρος","perímetros","μέτρον","métron","neurria|medida|mesure|قياس",["inguruko neurria|medida alrededor|mesure du tour|قياس المحيط","barruko neurria|medida interior|mesure intérieure|قياس الداخل","neurri txikia|medida pequeña|petite mesure|قياس صغير"],0,"*Peri-* = *circum*.|*Peri-* = *circum*.|*Peri-* = *circum*.|*peri-* = *circum*."],
 ["ἔξοδος","éxodos","ὁδός","hodós","bidea|camino|chemin|طريق",["elkarrekin egindako bidea|camino en común|chemin commun|طريق مشترك","bide zaila|camino difícil|chemin difficile|طريق صعب","irteera|salida|sortie|خروج"],2,"*Ex-* = *ex*: kanpora.|*Ex-* = *ex*: hacia fuera.|*Ex-* = *ex* : hors de.|*ex-* = *ex*: إلى الخارج."],
 ["σύμφωνος","sýmphōnos","φωνή","phōnḗ","ahotsa, hotsa|voz, sonido|voix, son|صوت",["ahotsik gabea|sin voz|sans voix|بلا صوت","hotsak bat datozena|que suena a la vez, en armonía|qui sonne ensemble, en accord|متناغم الأصوات","gaizki entzuten dena|que suena mal|qui sonne mal|سيّئ الصوت"],1,"*Syn-* = *cum*: elkarrekin.|*Syn-* = *cum*: juntos.|*Syn-* = *cum* : ensemble.|*syn-* = *cum*: معًا."],
 ["ἐπιτάφιος","epitáphios","τάφος","táphos","hilobia|tumba|tombeau|قبر",["hilobi gainekoa|que está sobre la tumba|qui est sur le tombeau|ما على القبر","hilobi azpikoa|que está bajo la tumba|qui est sous le tombeau|ما تحت القبر","hilobitik urrun|lejos de la tumba|loin du tombeau|بعيد عن القبر"],0,"*Epi-*: gainean. Hortik, epitafioa.|*Epi-*: encima. De ahí, el epitafio.|*Epi-* : sur. D’où l’épitaphe.|*epi-*: فوق. ومنه نقش القبر."],
 ["εὔφωνος","eúphōnos","φωνή","phōnḗ","ahotsa, hotsa|voz, sonido|voix, son|صوت",["ozenegia|demasiado fuerte|trop fort|عالٍ جدًّا","urrunekoa|que suena lejos|qui sonne au loin|بعيد","ongi entzuten dena, gozoa|que suena bien|qui sonne bien|حسن الصوت"],2,"*Eu-* = *bene*.|*Eu-* = *bene*.|*Eu-* = *bene*.|*eu-* = *bene*."],
 ["ὑπόγειος","hypógeios","γῆ","gê","lurra|tierra|terre|أرض",["lur gainekoa|que está sobre la tierra|qui est sur la terre|ما فوق الأرض","lurpekoa|subterráneo|souterrain|ما تحت الأرض","lurraren ingurukoa|que rodea la tierra|qui entoure la terre|ما يحيط بالأرض"],1,"*Hypo-* = *sub*. Bilatu: hipogeoa.|*Hypo-* = *sub*. Busca: hipogeo.|*Hypo-* = *sub*. Cherche : hypogée.|*hypo-* = *sub*."],
 ["ἀντίδοτον","antídoton","δοτός","dotós","emana|dado|donné|مُعطى",["kontra ematen dena|lo que se da en contra|ce qu’on donne contre|ما يُعطى ضدّ شيء","aurretik ematen dena|lo que se da antes|ce qu’on donne avant|ما يُعطى مسبقًا","berriz ematen dena|lo que se da otra vez|ce qu’on redonne|ما يُعطى من جديد"],0,"*Anti-* = *contra*. Pozoiaren kontra.|*Anti-* = *contra*. Contra el veneno.|*Anti-* = *contra*. Contre le poison.|*anti-* = *contra*. ضدّ السمّ."]
].map(([g,w,gb,b,m,o,a,h]) => { const M = m.split("|"); return {s:SPLIT(M.map((x,i) => `${G(g,w)} (${G(gb,b)}${i === 2 ? "\u00a0" : ""}: ${x})`).join("|")), nl:1, o:o.map(SPLIT), a, h:SPLIT(h)}; });
A.gk2 = [
 ["hidrofobia|hidrofobia|hydrophobie|hidrofobia",["urarekiko beldurra|miedo al agua|peur de l’eau|الخوف من الماء","uraren azterketa|estudio del agua|étude de l’eau|علم الماء","ura maite izatea|amor al agua|amour de l’eau|حبّ الماء"],0,"ὕδωρ (*hýdōr*) + φόβος (*phóbos*)"],
 ["dermatitisa|dermatitis|dermatite|dermatitis",["azalaren zientzia|ciencia de la piel|science de la peau|علم الجلد","azaleko mina kentzea|quitar el dolor de piel|ôter le mal de peau|إزالة ألم الجلد","azalaren hantura|inflamación de la piel|inflammation de la peau|التهاب الجلد"],2,"δέρμα (*dérma*) + -ῖτις (*-îtis*)"],
 ["politeismoa|politeísmo|polythéisme|politeísmo",["jainkorik ez onartzea|no creer en dioses|ne croire en aucun dieu|عدم الإيمان بإله","jainko askotan sinestea|creer en muchos dioses|croire en plusieurs dieux|الإيمان بآلهة كثيرة","jainko bakarrean sinestea|creer en un solo dios|croire en un seul dieu|الإيمان بإله واحد"],1,"πολύς (*polýs*) + θεός (*theós*) + -ισμός (*-ismós*)"],
 ["paleografia|paleografía|paléographie|paleografía",["antzinako idazkeren azterketa|estudio de las escrituras antiguas|étude des écritures anciennes|دراسة الكتابات القديمة","antzinako harrien azterketa|estudio de las piedras antiguas|étude des pierres anciennes|دراسة الأحجار القديمة","idazkera azkarra|escritura rápida|écriture rapide|كتابة سريعة"],0,"παλαιός (*palaiós*) + γράφω (*gráphō*)"],
 ["zefalalgia|cefalalgia|céphalalgie|cefalalgia",["buru handia|cabeza grande|grosse tête|رأس كبير","bururik gabea|sin cabeza|sans tête|بلا رأس","buruko mina|dolor de cabeza|mal de tête|صداع"],2,"κεφαλή (*kephalḗ*) + -αλγία (*-algía*)"],
 ["xenofilia|xenofilia|xénophilie|xenofilia",["atzerritarrekiko gorrotoa|odio a lo extranjero|haine de l’étranger|كره الأجانب","atzerritarrekiko zaletasuna|simpatía por lo extranjero|goût pour l’étranger|حبّ الأجنبي","atzerrian bizitzea|vivir en el extranjero|vivre à l’étranger|العيش في الخارج"],1,"ξένος (*xénos*) + -φιλία (*-philía*)"],
 ["hemeroteka|hemeroteca|hémérothèque|hemeroteca",["egunkariak gordetzeko lekua|lugar donde se guardan los periódicos|lieu où l’on garde les journaux|مكان حفظ الصحف","odola gordetzeko lekua|lugar donde se guarda la sangre|lieu où l’on garde le sang|مكان حفظ الدم","liburuekiko beldurra|miedo a los libros|peur des livres|الخوف من الكتب"],0,"ἡμέρα (*hēméra*) + -θήκη (*-thḗkē*)"],
 ["ortodontzia|ortodoncia|orthodontie|ortodoncia",["hortzak ateratzea|sacar los dientes|arracher les dents|خلع الأسنان","hortzak zuritzea|blanquear los dientes|blanchir les dents|تبييض الأسنان","hortzak zuzentzea|enderezar los dientes|redresser les dents|تقويم الأسنان"],2,"ὀρθός (*orthós*) + ὀδούς (*odoús*)"],
 ["geozentrismoa|geocentrismo|géocentrisme|geocentrismo",["eguzkia erdian dagoela uste izatea|creer que el Sol está en el centro|croire que le Soleil est au centre|الاعتقاد بأنّ الشمس في المركز","lurra erdian dagoela uste izatea|creer que la Tierra está en el centro|croire que la Terre est au centre|الاعتقاد بأنّ الأرض في المركز","lurraren barrua aztertzea|estudiar el interior de la Tierra|étudier l’intérieur de la Terre|دراسة باطن الأرض"],1,"γῆ (*gê*) + κέντρον (*kéntron*) + -ισμός (*-ismós*)"]
].map(([w,o,a,h]) => ({s:SPLIT(w.split("|").map(x => `**${x}**`).join("|")), nl:1, o:o.map(SPLIT), a, h:SPLIT(same(`<bdi dir="ltr">${h}</bdi>`))}));
A.gk3 = [
 ["ἥλιος","hḗlios","luna sol stella",1,"Heliozentrikoa.|Heliocéntrico.|Héliocentrique.|heliocéntrico."],
 ["πῦρ","pŷr","ignis fumus lux",0,"Piromanoa.|Pirómano.|Pyromane.|pirómano."],
 ["ἵππος","híppos","canis bos equus",2,"Hipodromoa.|Hipódromo.|Hippodrome.|hipódromo."],
 ["ὑπέρ","hypér","super sub inter",0,"Hiperbolea.|Hipérbole.|Hyperbole.|hipérbole."],
 ["σύν","sýn","sine cum contra",1,"Sinfonia.|Sinfonía.|Symphonie.|sinfonía."],
 ["ὀδούς","odoús","oculus digitus dens",2,"Odontologoa.|Odontólogo.|Odontologue.|odontólogo."],
 ["ἄνθρωπος","ánthrōpos","vir homo puer",1,"Antropologia. *Vir* gizonezkoa da.|Antropología. *Vir* es el varón.|Anthropologie. *Vir*, c’est l’homme mâle.|antropología. *vir* هو الرجل الذكر."],
 ["περί","perí","trans ex circum",2,"Perimetroa.|Perímetro.|Périmètre.|perímetro."],
 ["νέος","néos","novus vetus magnus",0,"Neolitoa.|Neolítico.|Néolithique.|neolítico."]
].map(([g,t,o,a,h]) => ({s:SPLIT(same(G(g,t))), nl:1, o:o.split(" ").map(x => SPLIT(same(`*${x}*`))), a, h:SPLIT(h)}));
const HP = ["ἵππος: zaldia|ἵππος: caballo|ἵππος : cheval|ἵππος: حصان","ὑπό: azpian|ὑπό: debajo|ὑπό : sous|ὑπό: تحت"], PD = ["παῖς: haurra|παῖς: niño|παῖς : enfant|παῖς: طفل","*pes*: oina (latina)|*pes*: pie (latín)|*pes* : pied (latin)|*pes*: قدم (لاتينية)"], HM = ["ὁμός: berdina|ὁμός: igual|ὁμός : semblable|ὁμός: مماثل","*homo*: gizakia (latina)|*homo*: ser humano (latín)|*homo* : être humain (latin)|*homo*: إنسان (لاتينية)"];
A.gk4 = [
 ["**hipo**potamoa|**hipo**pótamo|**hippo**potame|**hipo**pótamo",HP,0,"Ibaiko zaldia: ποταμός (*potamós*) «ibaia».|Caballo de río: ποταμός (*potamós*) «río».|Cheval de fleuve : ποταμός (*potamós*) « fleuve ».|حصان النهر: ποταμός (*potamós*) «نهر»."],
 ["**hipo**tesia|**hipó**tesis|**hypo**thèse|**hipó**tesis",HP,1,"Azpian jarritakoa, oinarria. Latinez: *suppositio*.|Lo puesto debajo, la base. En latín: *suppositio*.|Ce qu’on pose dessous, la base. En latin : *suppositio*.|ما يوضع تحت، الأساس. باللاتينية: *suppositio*."],
 ["**ped**agogia|**ped**agogía|**péd**agogie|**ped**agogía",PD,0,"Haurrak gidatzea (ἄγω, *ágō*).|Guiar a los niños (ἄγω, *ágō*).|Conduire les enfants (ἄγω, *ágō*).|قيادة الأطفال (ἄγω, *ágō*)."],
 ["bi**ped**oa|bí**ped**o|bi**pèd**e|bí**ped**o",PD,1,"*Bi-* ere latina da: bi oin.|*Bi-* también es latín: dos pies.|*Bi-* est aussi latin : deux pieds.|*bi-* لاتينية أيضًا: قدمان."],
 ["**homo**nimoa|**homó**nimo|**homo**nyme|**homó**nimo",HM,0,"Izen berekoa (ὄνομα, *ónoma*).|Del mismo nombre (ὄνομα, *ónoma*).|Du même nom (ὄνομα, *ónoma*).|له الاسم نفسه (ὄνομα, *ónoma*)."],
 ["**hom**izida|**hom**icida|**hom**icide|**hom**icida",HM,1,"*Homo* + *caedo* «hil».|*Homo* + *caedo* «matar».|*Homo* + *caedo* « tuer ».|*homo* مع *caedo* «قتل»."]
].map(([w,o,a,h]) => ({s:SPLIT(w), nl:1, o:o.map(SPLIT), a, h:SPLIT(h)}));
A.gk5 = [
 [["telefonoa|teléfono|téléphone|teléfono","telebista|televisión|télévision|televisión","teleskopioa|telescopio|télescope|telescopio"],1,"τῆλε (*têle*) + *visio* (latina)|τῆλε (*têle*) + *visio* (latín)|τῆλε (*têle*) + *visio* (latin)|τῆλε (*têle*) مع *visio* (لاتينية)"],
 [["soziologia|sociología|sociologie|sociología","biologia|biología|biologie|biología","teologia|teología|théologie|teología"],0,"*socius* (latina) + -λογία (*-logía*)|*socius* (latín) + -λογία (*-logía*)|*socius* (latin) + -λογία (*-logía*)|*socius* (لاتينية) مع *logía*"],
 [["autografoa|autógrafo|autographe|autógrafo","autonomia|autonomía|autonomie|autonomía","automobila|automóvil|automobile|automóvil"],2,"αὐτός (*autós*) + *mobilis* (latina)|αὐτός (*autós*) + *mobilis* (latín)|αὐτός (*autós*) + *mobilis* (latin)|αὐτός (*autós*) مع *mobilis* (لاتينية)"],
 [["monokuloa|monóculo|monocle|monóculo","monarkia|monarquía|monarchie|monarquía","monologoa|monólogo|monologue|monólogo"],0,"μόνος (*mónos*) + *oculus* (latina)|μόνος (*mónos*) + *oculus* (latín)|μόνος (*mónos*) + *oculus* (latin)|μόνος (*mónos*) مع *oculus* (لاتينية)"],
 [["poligonoa|polígono|polygone|polígono","poliglota|políglota|polyglotte|políglota","polibalentea|polivalente|polyvalent|polivalente"],2,"πολύς (*polýs*) + *valens* (latina)|πολύς (*polýs*) + *valens* (latín)|πολύς (*polýs*) + *valens* (latin)|πολύς (*polýs*) مع *valens* (لاتينية)"],
 [["hiperbolea|hipérbole|hyperbole|hipérbole","hipertentsioa|hipertensión|hypertension|hipertensión","hiperbatona|hipérbaton|hyperbate|hipérbaton"],1,"ὑπέρ (*hypér*) + *tensio* (latina)|ὑπέρ (*hypér*) + *tensio* (latín)|ὑπέρ (*hypér*) + *tensio* (latin)|ὑπέρ (*hypér*) مع *tensio* (لاتينية)"]
].map(([o,a,h]) => ({s:O("Zein da hibridoa?","¿Cuál es el híbrido?","Lequel est hybride ?","ما الكلمة الهجينة؟"), nl:1, o:o.map(SPLIT), a, h:SPLIT(h)}));
})();
