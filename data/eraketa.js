/* GRAMATIKA · Hitzen eraketa: aurrizkiak, atzizkiak, konposizioa eta hitz-familiak (DBH 4 eta Latina I).
   Azalpenak, taulak, adibideen itzulpenak eta ariketak geureak. (O() sintaxia1.js-en eta SPLIT() sintaxia3.js-en daude.) */
/* zatiak: a = aurrizkia, r = erroa, s = atzizkia, x = amaiera */
LATINA.hkp = [
 {w:[["in","a"],["spect","r"],["or","s"]], m:SPLIT("barrura begiratzen duena → ikuskatzailea|el que mira hacia dentro → inspector|celui qui regarde à l’intérieur → inspecteur|من ينظر إلى الداخل ← مفتّش")},
 {w:[["trans","a"],["port","r"],["are","x"]], m:SPLIT("beste aldera eraman → garraiatu|llevar al otro lado → transportar|porter de l’autre côté → transporter|حمل إلى الجانب الآخر ← نقل")},
 {w:[["in","a"],["cred","r"],["ibilis","s"]], m:SPLIT("ezin sinetsizkoa → sinesgaitza|que no se puede creer → increíble|qu’on ne peut croire → incroyable|ما لا يُصدَّق")}
];
LATINA.hkL = {a:SPLIT("aurrizkia|prefijo|préfixe|سابقة"), r:SPLIT("erroa|raíz|racine|جذر"), s:SPLIT("atzizkia|sufijo|suffixe|لاحقة"), x:SPLIT("amaiera|terminación|terminaison|نهاية"),
 w:SPLIT("Hitza|Palabra|Mot|الكلمة"), p:SPLIT("Zatiak|Piezas|Éléments|الأجزاء"), m:SPLIT("Esanahia|Significado|Sens|المعنى"), t:SPLIT("Gaur|Hoy|Aujourd’hui|اليوم")};

/* hitz-familiak: hitza | zatiak | eu | es | fr | ar | gaurko hitzak */
LATINA.hkf = [
 {la:"duco, -ere, duxi, ductum", m:SPLIT("gidatu, eraman|guiar, llevar|conduire, mener|قاد"), it:[
  ["conduco","cum + duco","bildu, elkarrekin eraman|reunir, llevar juntos|rassembler, mener ensemble|جمع، قاد معًا","es conducir · fr conduire"],
  ["induco","in + duco","barrura eraman|llevar hacia dentro|mener dans|أدخل","es inducir · fr induire"],
  ["produco","pro + duco","aurrera eraman|hacer avanzar|mener en avant|أخرج إلى الأمام","es producir · fr produire · eu produktu"],
  ["reduco","re + duco","atzera eraman|llevar de vuelta|ramener|أعاد","es reducir · fr réduire"],
  ["traduco","trans + duco","beste aldera eraman|llevar al otro lado|faire passer de l’autre côté|عبَر بـ","es traducir · fr traduire"],
  ["aquaeductus","aqua + ductus","ur-bidea|conducción de agua|conduite d’eau|قناة ماء","es acueducto · fr aqueduc · eu akueduktu"]]},
 {la:"fero, ferre, tuli, latum", m:SPLIT("eraman, ekarri|llevar, traer|porter|حمل"), it:[
  ["affero","ad + fero","ekarri|traer|apporter|أحضر","—"],
  ["confero","cum + fero","bildu; alderatu|reunir; comparar|réunir ; comparer|جمع؛ قارن","es conferencia · fr conférence · eu konferentzia"],
  ["differo","dis + fero","sakabanatu; atzeratu|dispersar; aplazar|disperser ; différer|فرّق؛ أجّل","es diferir · fr différer"],
  ["offero","ob + fero","aurrean jarri, eskaini|poner delante, ofrecer|présenter, offrir|عرض، قدّم","es oferta · fr offrir · eu oferta"],
  ["refero","re + fero","itzuli; kontatu|devolver; contar|rapporter|أعاد؛ روى","es referir, relato · fr référer"],
  ["transfero","trans + fero","beste leku batera eraman|llevar a otro lugar|transporter ailleurs|نقل","es transferir · fr transférer · eu transferentzia"]]},
 {la:"mitto, -ere, misi, missum", m:SPLIT("bidali|enviar|envoyer|أرسل"), it:[
  ["admitto","ad + mitto","barrura utzi|dejar entrar|laisser entrer|سمح بالدخول","es admitir · fr admettre"],
  ["committo","cum + mitto","elkartu; eman|juntar; confiar|réunir ; confier|جمع؛ أوكل","es cometer · fr commettre"],
  ["omitto","ob + mitto","alde batera utzi|dejar a un lado|laisser de côté|ترك جانبًا","es omitir · fr omettre"],
  ["permitto","per + mitto","utzi, baimendu|dejar, permitir|laisser, permettre|سمح","es permitir · fr permettre"],
  ["promitto","pro + mitto","agindu, hitzeman|prometer|promettre|وعد","es prometer · fr promettre · eu promes"],
  ["transmitto","trans + mitto","beste aldera bidali|enviar al otro lado|envoyer de l’autre côté|أرسل إلى الجانب الآخر","es transmitir · fr transmettre"]]},
 {la:"scribo, -ere, scripsi, scriptum", m:SPLIT("idatzi|escribir|écrire|كتب"), it:[
  ["describo","de + scribo","kopiatu; deskribatu|copiar; describir|copier ; décrire|نسخ؛ وصف","es describir · fr décrire · eu deskribatu"],
  ["inscribo","in + scribo","gainean idatzi|escribir encima|écrire sur|كتب على","es inscribir · fr inscrire · eu inskripzio"],
  ["praescribo","prae + scribo","aurretik idatzi; agindu|escribir antes; ordenar|écrire en tête ; ordonner|كتب قبل؛ أمر","es prescribir · fr prescrire"],
  ["subscribo","sub + scribo","azpian idatzi, sinatu|escribir debajo, firmar|écrire dessous, signer|كتب تحت، وقّع","es suscribir · fr souscrire"],
  ["transcribo","trans + scribo","beste toki batera kopiatu|copiar en otro sitio|recopier ailleurs|نسخ في موضع آخر","es transcribir · fr transcrire · eu transkribatu"],
  ["manu scriptus","manu + scriptus","eskuz idatzia|escrito a mano|écrit à la main|مكتوب باليد","es manuscrito · fr manuscrit"]]},
 {la:"pono, -ere, posui, positum", m:SPLIT("jarri|poner|poser|وضع"), it:[
  ["compono","cum + pono","elkarrekin jarri|poner junto|mettre ensemble|وضع معًا","es componer · fr composition · eu konposizio"],
  ["dispono","dis + pono","banatu, antolatu|distribuir, ordenar|répartir, ordonner|وزّع، رتّب","es disponer · fr disposition"],
  ["expono","ex + pono","kanpoan jarri; azaldu|poner fuera; explicar|mettre dehors ; expliquer|وضع في الخارج؛ شرح","es exponer · fr exposition"],
  ["oppono","ob + pono","aurrez aurre jarri|poner enfrente|placer en face|وضع في المواجهة","es oponer · fr opposition · eu oposizio"],
  ["propono","pro + pono","aurrean jarri|poner delante|mettre devant|وضع في الأمام","es proponer · fr proposition"],
  ["suppono","sub + pono","azpian jarri|poner debajo|mettre dessous|وضع تحت","es suponer · fr supposition"]]},
 {la:"capio, -ere, cepi, captum", m:SPLIT("hartu, harrapatu|coger, capturar|prendre|أخذ"), it:[
  ["accipio","ad + capio","jaso|recibir|recevoir|تلقّى","es aceptar · fr accepter"],
  ["concipio","cum + capio","bildu; pentsatu|recoger; concebir|recueillir ; concevoir|جمع؛ تصوّر","es concebir, concepto · fr concevoir · eu kontzeptu"],
  ["incipio","in + capio","hasi|empezar|commencer|بدأ","es incipiente · fr incipit"],
  ["percipio","per + capio","erabat hartu; ohartu|coger del todo; percibir|saisir ; percevoir|أمسك تمامًا؛ أدرك","es percibir · fr percevoir · eu pertzepzio"],
  ["recipio","re + capio","atzera hartu; hartu|recuperar; acoger|reprendre ; accueillir|استعاد؛ استقبل","es recibir · fr recevoir · eu errezeta"]]},
 {la:"facio, -ere, feci, factum", m:SPLIT("egin|hacer|faire|فعل"), it:[
  ["conficio","cum + facio","amaitu, burutu|terminar, llevar a cabo|achever|أنجز","es confección · fr confection"],
  ["deficio","de + facio","falta izan; huts egin|faltar; fallar|manquer ; faire défaut|نقص؛ خذل","es déficit, deficiente · fr déficit · eu defizit"],
  ["efficio","ex + facio","lortu, eragin|conseguir, producir|réaliser, produire|حقّق، أحدث","es eficaz · fr efficace"],
  ["interficio","inter + facio","hil|matar|tuer|قتل","—"],
  ["perficio","per + facio","erabat egin, bukatu|hacer del todo, acabar|achever|أتمّ","es perfecto · fr parfait · eu perfektu"],
  ["satisfacio","satis + facio","nahikoa egin, bete|hacer lo suficiente, cumplir|faire assez, satisfaire|أدّى ما يكفي، أرضى","es satisfacer · fr satisfaire"]]},
 {la:"venio, -ire, veni, ventum", m:SPLIT("etorri|venir|venir|جاء"), it:[
  ["advenio","ad + venio","iritsi|llegar|arriver|وصل","es Adviento · fr Avent"],
  ["circumvenio","circum + venio","inguratu|rodear|encercler|أحاط بـ","es circunvenir · fr circonvenir"],
  ["convenio","cum + venio","elkartu; ados jarri|reunirse; ponerse de acuerdo|se réunir ; s’accorder|اجتمع؛ اتّفق","es convenir, convenio · fr convenir"],
  ["invenio","in + venio","aurkitu|encontrar|trouver|وجد","es inventar · fr inventer · eu inbentatu"],
  ["pervenio","per + venio","iritsi, heldu|llegar hasta el final|parvenir|بلغ","fr parvenir"]]}
];

LATINA.units.eraketa = {
ins:"VERBA COMPOSITA", c:"c-mint", lv:["lvl_dbh","lvl_b1"],
short:O("Hitzen eraketa","Formación de palabras","Formation des mots","تكوين الكلمات"),
title:O("Hitzen eraketa: aurrizkiak, atzizkiak eta familiak","Formación de palabras: prefijos, sufijos y familias","Formation des mots : préfixes, suffixes et familles","تكوين الكلمات: السوابق واللواحق والعائلات"),
lead:O("Latinezko hitz asko pieza gutxirekin eginda daude. **Hogei aurrizki eta hamabi atzizki ezagututa, ehunka hitz uler ditzakezu** hiztegirik ireki gabe.",
 "Muchas palabras latinas están hechas con pocas piezas. **Con unos veinte prefijos y una docena de sufijos puedes entender cientos de palabras** sin abrir el diccionario.",
 "Bien des mots latins sont faits de quelques éléments. **Avec une vingtaine de préfixes et une douzaine de suffixes, tu peux comprendre des centaines de mots** sans ouvrir le dictionnaire.",
 "كلمات لاتينية كثيرة مكوّنة من أجزاء قليلة. **بنحو عشرين سابقة واثنتي عشرة لاحقة تفهم مئات الكلمات** دون فتح المعجم."),
parts:[
 {h:O("Hitz bat, piezaka","Una palabra, por piezas","Un mot, pièce par pièce","الكلمة جزءًا جزءًا"),
  p:O("<p>**Erroak** esanahia ematen du. Bi modu daude hitz berriak egiteko:</p><ul><li>**Eratorpena**: erroari **aurrizki** bat (aurrean) edo **atzizki** bat (atzean) jartzea.</li><li>**Konposizioa**: bi erro elkartzea: *agri-cola*, soroa lantzen duena.</li></ul>",
   "<p>La **raíz** da el significado. Hay dos maneras de crear palabras:</p><ul><li>**Derivación**: añadir a la raíz un **prefijo** (delante) o un **sufijo** (detrás).</li><li>**Composición**: unir dos raíces: *agri-cola*, el que cultiva el campo.</li></ul>",
   "<p>La **racine** donne le sens. Il y a deux façons de créer des mots :</p><ul><li>**Dérivation** : ajouter à la racine un **préfixe** (devant) ou un **suffixe** (derrière).</li><li>**Composition** : unir deux racines : *agri-cola*, celui qui cultive le champ.</li></ul>",
   "<p>**الجذر** يعطي المعنى. وهناك طريقتان لتكوين الكلمات:</p><ul><li>**الاشتقاق**: إضافة **سابقة** (قبل الجذر) أو **لاحقة** (بعده).</li><li>**التركيب**: جمع جذرين: *agri-cola*، من يزرع الحقل.</li></ul>"), x:"hkp"},
 {h:O("Aurrizkiak","Los prefijos","Les préfixes","السوابق"),
  p:O("<p>Ia guztiak **preposizioak** ere badira: *ad*, *ex*, *sub*… Beraz, erdiak badakizkizu.</p>",
   "<p>Casi todos son también **preposiciones**: *ad*, *ex*, *sub*… Así que ya conoces la mitad.</p>",
   "<p>Presque tous sont aussi des **prépositions** : *ad*, *ex*, *sub*… Tu en connais donc déjà la moitié.</p>",
   "<p>معظمها **حروف جرّ** أيضًا: *ad*، *ex*، *sub*… فأنت تعرف نصفها.</p>"),
  table:{head:[SPLIT("Aurrizkia|Prefijo|Préfixe|السابقة"),SPLIT("Esanahia|Significado|Sens|المعنى"),SPLIT("Latinez|En latín|En latin|باللاتينية"),SPLIT("Gaur|Hoy|Aujourd’hui|اليوم")], rows:[
   ["ab-, abs-, a-","-tik urrun|lejos de|loin de|بعيدًا عن","*absum*: kanpo egon|*absum*: estar ausente|*absum* : être absent|*absum*: غاب","ausente · absent"],
   ["ad- (ac-, af-…)","-rantz|hacia|vers|نحو","*advenio*: iritsi|*advenio*: llegar|*advenio* : arriver|*advenio*: وصل","admitir · admettre"],
   ["ante-","aurretik|antes, delante|avant|قبل","*antecedo*: aurretik joan|*antecedo*: ir delante|*antecedo* : précéder|*antecedo*: تقدّم","antecedente · antécédent"],
   ["circum-","inguruan|alrededor|autour|حول","*circumdo*: inguratu|*circumdo*: rodear|*circumdo* : entourer|*circumdo*: أحاط","circunferencia · circonférence"],
   ["con- (com-, col-…)","elkarrekin; erabat|junto; del todo|ensemble ; tout à fait|معًا؛ تمامًا","*convoco*: elkarrengana deitu|*convoco*: llamar juntos|*convoco* : appeler ensemble|*convoco*: دعا معًا","convocar · convoquer"],
   ["contra-","kontra|contra|contre|ضدّ","*contradico*: kontra esan|*contradico*: hablar en contra|*contradico* : parler contre|*contradico*: قال ضدّ","contradecir · contredire"],
   ["de-","goitik behera; -tik|de arriba abajo; desde|de haut en bas ; de|من الأعلى إلى الأسفل؛ من","*descendo*: jaitsi|*descendo*: bajar|*descendo* : descendre|*descendo*: نزل","descender · descendre"],
   ["dis-, di-","bereiz, alde banatara|separación|séparation|التفريق","*discedo*: alde egin|*discedo*: marcharse|*discedo* : s’éloigner|*discedo*: انصرف","distribuir · distribuer"],
   ["ex-, e-","kanpora|hacia fuera|hors de|إلى الخارج","*exeo*: irten|*exeo*: salir|*exeo* : sortir|*exeo*: خرج","exportar · exporter"],
   ["in- (im-, il-, ir-) ①","barrura, gainera|hacia dentro, sobre|dans, sur|إلى الداخل، على","*importo*: barrura ekarri|*importo*: traer dentro|*importo* : apporter dans|*importo*: جلب إلى الداخل","importar · importer"],
   ["in- (im-, il-, ir-) ②","ez-, -gabea|no, sin|non, sans|نفي","*iniustus*: bidegabea|*iniustus*: injusto|*iniustus* : injuste|*iniustus*: ظالم","injusto · injuste"],
   ["inter-","artean|entre|entre|بين","*intercedo*: artean jarri|*intercedo*: ponerse en medio|*intercedo* : s’interposer|*intercedo*: توسّط","intervenir · intervenir"],
   ["ob- (oc-, of-, op-)","aurrez aurre|enfrente|en face|في المواجهة","*obsto*: oztopatu|*obsto*: ser obstáculo|*obsto* : faire obstacle|*obsto*: أعاق","obstáculo · obstacle"],
   ["per-","zehar; erabat|a través; del todo|à travers ; complètement|عبر؛ تمامًا","*perlego*: osorik irakurri|*perlego*: leer entero|*perlego* : lire en entier|*perlego*: قرأ كاملًا","perfecto · parfait"],
   ["post-","ondoren|después|après|بعد","*postpono*: atzean utzi|*postpono*: poner detrás|*postpono* : placer après|*postpono*: أخّر","posponer · postérieur"],
   ["prae-","aurrean, aurretik|delante, antes|devant, avant|أمام، قبل","*praevideo*: aurreikusi|*praevideo*: ver antes|*praevideo* : voir d’avance|*praevideo*: توقّع","prever · prévoir"],
   ["pro-","aurrera; alde|hacia delante; a favor|en avant ; pour|إلى الأمام؛ لصالح","*procedo*: aurrera egin|*procedo*: avanzar|*procedo* : avancer|*procedo*: تقدّم","proceder · procéder"],
   ["re-, red-","atzera; berriz|hacia atrás; de nuevo|en arrière ; de nouveau|إلى الوراء؛ من جديد","*redeo*: itzuli|*redeo*: volver|*redeo* : revenir|*redeo*: عاد","revocar · révoquer"],
   ["sub- (suc-, suf-, sup-)","azpian|debajo|sous|تحت","*subeo*: azpian sartu|*subeo*: ponerse debajo|*subeo* : aller sous|*subeo*: دخل تحت","subterráneo · souterrain"],
   ["super-","gainean|encima|au-dessus|فوق","*supersum*: bizirik geratu|*supersum*: sobrevivir|*supersum* : survivre|*supersum*: بقي حيًّا","superior · supérieur"],
   ["trans-, tra-","beste aldera|al otro lado|de l’autre côté|إلى الجانب الآخر","*transeo*: zeharkatu|*transeo*: cruzar|*transeo* : traverser|*transeo*: عبَر","tránsito · transit"]
  ].map(([a,b,c,d]) => ["**"+a+"**", SPLIT(b), SPLIT(c), d])},
  p2:O("<div class=\"box tip\"><b>Bi tranpa.</b><ul><li>**Asimilazioa**: aurrizkiaren kontsonantea hurrengoaren antzekoa egiten da. *ad + fero* → *affero*; *in + mortalis* → *immortalis*; *sub + pono* → *suppono*.</li><li>**Bokal-aldaketa**: erroaren *a* edo *e* laburra ahuldu egiten da. *facio* → *conficio*; *capio* → *accipio*; *teneo* → *contineo*. Partizipioan, *e*: *confectus*, *acceptus*.</li></ul></div>",
   "<div class=\"box tip\"><b>Dos trampas.</b><ul><li>**Asimilación**: la consonante del prefijo se parece a la siguiente. *ad + fero* → *affero*; *in + mortalis* → *immortalis*; *sub + pono* → *suppono*.</li><li>**Cambio de vocal**: la *a* o la *e* breve de la raíz se debilita. *facio* → *conficio*; *capio* → *accipio*; *teneo* → *contineo*. En el participio, *e*: *confectus*, *acceptus*.</li></ul></div>",
   "<div class=\"box tip\"><b>Deux pièges.</b><ul><li>**Assimilation** : la consonne du préfixe ressemble à la suivante. *ad + fero* → *affero* ; *in + mortalis* → *immortalis* ; *sub + pono* → *suppono*.</li><li>**Changement de voyelle** : le *a* ou le *e* bref de la racine s’affaiblit. *facio* → *conficio* ; *capio* → *accipio* ; *teneo* → *contineo*. Au participe, *e* : *confectus*, *acceptus*.</li></ul></div>",
   "<div class=\"box tip\"><b>فخّان.</b><ul><li>**الإدغام**: يتشابه صامت السابقة مع ما بعده. *ad + fero* → *affero*؛ *in + mortalis* → *immortalis*؛ *sub + pono* → *suppono*.</li><li>**تغيّر الصائت**: تضعف *a* أو *e* القصيرة في الجذر. *facio* → *conficio*؛ *capio* → *accipio*؛ *teneo* → *contineo*. وفي اسم المفعول *e*: *confectus*، *acceptus*.</li></ul></div>")},
 {h:O("Atzizkiak","Los sufijos","Les suffixes","اللواحق"),
  p:O("<p>Atzizkiak **zer motatako hitza** den esaten du: egilea, ekintza, nolakotasuna…</p>",
   "<p>El sufijo dice **qué clase de palabra** es: quien hace, acción, cualidad…</p>",
   "<p>Le suffixe indique **de quel type de mot** il s’agit : agent, action, qualité…</p>",
   "<p>تدلّ اللاحقة على **نوع الكلمة**: فاعل أو فعل أو صفة…</p>"),
  table:{head:[SPLIT("Atzizkia|Sufijo|Suffixe|اللاحقة"),SPLIT("Zer da?|¿Qué indica?|Qu’indique-t-il ?|على ماذا تدلّ؟"),SPLIT("Latinez|En latín|En latin|باللاتينية"),SPLIT("Gaur: es · fr · eu|Hoy: es · fr · eu|Aujourd’hui : es · fr · eu|اليوم: es · fr · eu")], rows:[
   ["-tor, -trix","egilea|quien hace|agent|الفاعل","*victor*, *victrix*: irabazlea|*victor*, *victrix*: vencedor, vencedora|*victor*, *victrix* : vainqueur|*victor*، *victrix*: منتصر، منتصرة","-dor, -triz · -teur, -trice · -dore (enperadore)"],
   ["-tio, -sio","ekintza|acción|action|الفعل (مصدر)","*oratio*: hitzaldia|*oratio*: discurso|*oratio* : discours|*oratio*: خطبة","-ción · -tion · -zio (nazio)"],
   ["-tas","nolakotasuna|cualidad|qualité|الصفة المجرّدة","*libertas*: askatasuna|*libertas*: libertad|*libertas* : liberté|*libertas*: حرّية","-dad, -tad · -té · -tate (borondate)"],
   ["-tudo","nolakotasuna|cualidad|qualité|الصفة المجرّدة","*magnitudo*: handitasuna|*magnitudo*: grandeza|*magnitudo* : grandeur|*magnitudo*: عِظَم","-tud · -tude"],
   ["-ia, -itia","nolakotasuna|cualidad|qualité|الصفة المجرّدة","*amicitia*: adiskidetasuna|*amicitia*: amistad|*amicitia* : amitié|*amicitia*: صداقة","-ia, -cia, -eza · -ie, -ce, -esse"],
   ["-mentum","tresna edo emaitza|medio o resultado|moyen ou résultat|الأداة أو النتيجة","*ornamentum*: apaingarria|*ornamentum*: adorno|*ornamentum* : ornement|*ornamentum*: زينة","-mento, -miento · -ment · -mentu (monumentu)"],
   ["-arius, -arium","lanbidea; lekua|oficio; lugar|métier ; lieu|المهنة؛ المكان","*librarius*: kopiatzailea|*librarius*: copista|*librarius* : copiste|*librarius*: ناسخ","-ario, -ero · -aire, -ier"],
   ["-ulus, -ellus","txikigarria|diminutivo|diminutif|التصغير","*rivulus*: errekatxoa|*rivulus*: arroyuelo|*rivulus* : petit ruisseau|*rivulus*: جدول صغير","-ulo, -illo · -ule, -eau · gaztelu (*castellum*)"],
   ["-bilis","egin daitekeena|que se puede|qu’on peut|ما يمكن","*mobilis*: mugikorra|*mobilis*: que se puede mover|*mobilis* : qu’on peut mouvoir|*mobilis*: قابل للحركة","-ble · -ble"],
   ["-osus","betea|lleno de|plein de|مليء بـ","*periculosus*: arriskutsua|*periculosus*: peligroso|*periculosus* : dangereux|*periculosus*: خطير","-oso · -eux"],
   ["-alis, -aris","dagokiona|relativo a|relatif à|المتعلّق بـ","*navalis*: ontziena|*navalis*: de los barcos|*navalis* : des navires|*navalis*: بحري","-al, -ar · -al, -aire"],
   ["-anus, -inus","jatorria|origen|origine|الأصل","*Romanus*: erromatarra|*Romanus*: romano|*Romanus* : romain|*Romanus*: روماني","-ano, -ino · -ain, -in"],
   ["-sco (aditza)¦-sco (verbo)¦-sco (verbe)¦-sco (فعل)","hastea|empezar a|commencer à|البدء","*senesco*: zahartzen hasi|*senesco*: empezar a envejecer|*senesco* : commencer à vieillir|*senesco*: بدأ يشيخ","-ecer (envejecer)"]
  ].map(([a,b,c,d]) => [a.includes("¦") ? SPLIT(a.split("¦").map(x => "**"+x+"**").join("|")) : "**"+a+"**", SPLIT(b), SPLIT(c), d])},
  p2:O("<p>Atzizki berak bi emaitza eman ditzake gaztelaniaz: *-arium* → **-ero** (herrikoia) eta **-ario** (kultismoa). Ikusi <a href=\"#hitzak\">Hitz herrikoiak eta kultismoak</a>.</p>",
   "<p>Un mismo sufijo puede dar dos resultados: *-arium* → **-ero** (patrimonial) y **-ario** (cultismo). Mira <a href=\"#hitzak\">Palabras patrimoniales y cultismos</a>.</p>",
   "<p>Un même suffixe peut donner deux résultats : *-arium* → **-ier** (populaire) et **-aire** (savant). Voir <a href=\"#hitzak\">Mots populaires et mots savants</a>.</p>",
   "<p>قد تعطي اللاحقة نفسها نتيجتين في الإسبانية: *-arium* → **-ero** (شعبية) و**-ario** (عالِمة). انظر <a href=\"#hitzak\">الكلمات الشعبية والعالِمة</a>.</p>")},
 {h:O("Konposizioa: bi erro","Composición: dos raíces","Composition : deux racines","التركيب: جذران"),
  table:{head:[SPLIT("Hitza|Palabra|Mot|الكلمة"),SPLIT("Zatiak|Piezas|Éléments|الأجزاء"),SPLIT("Esanahia|Significado|Sens|المعنى")], rows:[
   ["*agricola*","*ager* + *colo*","soroa + landu: nekazaria|campo + cultivar: campesino|champ + cultiver : paysan|حقل + زرع: فلّاح"],
   ["*signifer*","*signum* + *fero*","ikurra + eraman: banderaria|insignia + llevar: portaestandarte|enseigne + porter : porte-enseigne|راية + حمل: حامل الراية"],
   ["*aedificium*","*aedes* + *facio*","etxea + egin: eraikina|casa + hacer: edificio|maison + faire : édifice|بيت + صنع: مبنى"],
   ["*naufragium*","*navis* + *frango*","ontzia + hautsi: naufragioa|barco + romper: naufragio|navire + briser : naufrage|سفينة + كسر: غرق السفينة"],
   ["*aequinoctium*","*aequus* + *nox*","berdina + gaua: ekinozioa|igual + noche: equinoccio|égal + nuit : équinoxe|متساوٍ + ليل: اعتدال"],
   ["*respublica*","*res* + *publica*","gauza publikoa: estatua|la cosa pública: el Estado|la chose publique : l’État|الشأن العامّ: الدولة"]
  ].map(([a,b,c]) => [a, b, SPLIT(c)])}},
 {h:O("Zortzi familia","Ocho familias","Huit familles","ثماني عائلات"),
  p:O("<p>Testuetan gehien agertzen diren aditzak dira. Ireki familia bat, estali esanahia eta asmatu piezetatik.</p>",
   "<p>Son los verbos que más salen en los textos. Abre una familia, tapa el significado y dedúcelo por las piezas.</p>",
   "<p>Ce sont les verbes les plus fréquents dans les textes. Ouvre une famille, cache le sens et devine-le d’après les éléments.</p>",
   "<p>هي أكثر الأفعال ورودًا في النصوص. افتح عائلة وغطِّ المعنى واستنتجه من الأجزاء.</p>"), x:"hkf",
  p2:O("<div class=\"box tip\"><b>Hitz ezezagun bat itzulpen batean?</b><ol><li>Kendu amaiera.</li><li>Kendu aurrizkia (desegin asimilazioa: *affero* → *ad-fero*).</li><li>Bilatu erroa (desegin bokal-aldaketa: *-ficio* → *facio*).</li><li>Elkartu eta egiaztatu testuinguruarekin.</li></ol>Kontuz: batzuetan esanahia urrundu egin da: *inter-ficio* ez da «artean egin», «hil» baizik.</div>",
   "<div class=\"box tip\"><b>¿Una palabra desconocida en una traducción?</b><ol><li>Quita la terminación.</li><li>Quita el prefijo (deshaz la asimilación: *affero* → *ad-fero*).</li><li>Busca la raíz (deshaz el cambio de vocal: *-ficio* → *facio*).</li><li>Júntalo y compruébalo con el contexto.</li></ol>Cuidado: a veces el significado se ha alejado: *inter-ficio* no es «hacer entre», sino «matar».</div>",
   "<div class=\"box tip\"><b>Un mot inconnu dans une version ?</b><ol><li>Enlève la terminaison.</li><li>Enlève le préfixe (défais l’assimilation : *affero* → *ad-fero*).</li><li>Cherche la racine (défais le changement de voyelle : *-ficio* → *facio*).</li><li>Réunis le tout et vérifie avec le contexte.</li></ol>Attention : parfois le sens s’est éloigné : *inter-ficio* n’est pas « faire entre », mais « tuer ».</div>",
   "<div class=\"box tip\"><b>كلمة مجهولة في الترجمة؟</b><ol><li>احذف النهاية.</li><li>احذف السابقة (فُكّ الإدغام: *affero* → *ad-fero*).</li><li>ابحث عن الجذر (أعد الصائت: *-ficio* → *facio*).</li><li>اجمع الأجزاء وتحقّق من السياق.</li></ol>انتبه: قد يبتعد المعنى أحيانًا: *inter-ficio* ليست «فعل بين» بل «قتل».</div>")}
],
bridge:O("<h3>Euskaraz: lehengo piezak, beste ordena batean</h3><p>Euskarak ere hitzak piezaz pieza egiten ditu, eta batzuk latinaren kopia zuzena dira: *prae-video* → **aurre-ikusi**; *contra-dico* → **kontra-esan**; *sub-terraneus* → **lur-azpi-ko**. Baina euskarak atzizkiak nahiago ditu: *in-iustus* → bide-**gabe**; *liber-tas* → aska-**tasun**; *vic-tor* → irabaz-**le**.</p>",
 "<h3>Y en tus lenguas</h3><p>El castellano sigue usando estas piezas para inventar palabras: *super-mercado*, *inter-net*, *re-tuitear*. El euskera prefiere los sufijos, pero también ha copiado el modelo latino: *prae-video* → **aurre-ikusi** «prever»; *contra-dico* → **kontra-esan** «contradecir».</p>",
 "<h3>Et dans tes langues</h3><p>Le français se sert encore de ces éléments pour inventer des mots : *super-marché*, *inter-net*, *re-tweeter*. Le basque préfère les suffixes, mais il a aussi copié le modèle latin : *prae-video* → **aurre-ikusi** « prévoir » ; *contra-dico* → **kontra-esan** « contredire ».</p>",
 "<h3>وبالعربية؟</h3><p>العربية تبني الكلمات بطريقة أخرى: جذر من ثلاثة أحرف يدخل في أوزان. قارن مع *scribo*: **كتب** *scripsit*، **كاتب** *scriptor*، **مكتوب** *scriptum*. الفكرة واحدة: جذر واحد وعائلة كاملة. اللاتينية تضيف قبل الجذر وبعده، والعربية تغيّر داخله أيضًا.</p>"),
self:[O("…hitz bat aurrizki, erro eta atzizkitan banatzen.","…dividir una palabra en prefijo, raíz y sufijo.","…découper un mot en préfixe, racine et suffixe.","…أقسّم الكلمة إلى سابقة وجذر ولاحقة."),
 O("…hamabost aurrizkiren esanahia esaten.","…decir el significado de quince prefijos.","…donner le sens de quinze préfixes.","…أذكر معنى خمس عشرة سابقة."),
 O("…*affero* eta *conficio* hitzetan erroa aurkitzen.","…encontrar la raíz en *affero* y *conficio*.","…retrouver la racine dans *affero* et *conficio*.","…أجد الجذر في *affero* و*conficio*."),
 O("…hitz ezezagun baten esanahia piezetatik asmatzen.","…deducir por las piezas el significado de una palabra desconocida.","…déduire le sens d’un mot inconnu d’après ses éléments.","…أستنتج معنى كلمة مجهولة من أجزائها.")],
ex:[{k:"hk1", T:O("1. Zer gehitzen du aurrizkiak?","1. ¿Qué añade el prefijo?","1. Qu’ajoute le préfixe ?","1. ماذا تضيف السابقة؟"), D:O("Erroa ezaguna da. Asmatu hitz osoaren esanahia.","La raíz es conocida. Deduce el significado de la palabra.","La racine est connue. Déduis le sens du mot.","الجذر معروف. استنتج معنى الكلمة.")},
 {k:"hk2", T:O("2. Zer motatako hitza da?","2. ¿Qué clase de palabra es?","2. Quel type de mot est-ce ?","2. ما نوع الكلمة؟"), D:O("Begiratu atzizkia.","Fíjate en el sufijo.","Observe le suffixe.","انظر إلى اللاحقة.")},
 {k:"hk3", T:O("3. Banatu piezatan","3. Separa las piezas","3. Sépare les éléments","3. افصل الأجزاء"), D:O("Kontuz asimilazioarekin eta bokal-aldaketarekin.","Cuidado con la asimilación y el cambio de vocal.","Attention à l’assimilation et au changement de voyelle.","انتبه للإدغام وتغيّر الصائت.")},
 {k:"hk4", T:O("4. Sartutako arrotza","4. La palabra intrusa","4. L’intrus","4. الكلمة الدخيلة"), D:O("Hitz bat **ez da** familia horretakoa. Zein?","Una palabra **no es** de la familia. ¿Cuál?","Un mot **n’appartient pas** à la famille. Lequel ?","كلمة واحدة **ليست** من العائلة. ما هي؟")},
 {k:"hk5", T:O("5. Hitz konposatuak","5. Palabras compuestas","5. Mots composés","5. كلمات مركّبة"), D:O("Bi erro, esanahi bat.","Dos raíces, un significado.","Deux racines, un sens.","جذران ومعنى واحد.")}],
task:{k:"hk6", T:O("6. Zeregina: familia baten zuhaitza","6. Tarea: el árbol de una familia","6. Tâche : l’arbre d’une famille","6. مهمة: شجرة عائلة لغوية"),
 prompt:O("<p>Aukeratu erro bat: *dico*, *curro*, *video* edo *voco*. Egin haren zuhaitza **sei hitzekin**: (1) latinezko hiru eratorri, piezatan banatuta; (2) gaurko hiru hitz, zuk nahi duzun hizkuntzan; (3) bakoitzaren esanahia; (4) esaldi bat, horietako birekin.</p>",
  "<p>Elige una raíz: *dico*, *curro*, *video* o *voco*. Haz su árbol con **seis palabras**: (1) tres derivados latinos, separados en piezas; (2) tres palabras de hoy, en la lengua que quieras; (3) el significado de cada una; (4) una frase con dos de ellas.</p>",
  "<p>Choisis une racine : *dico*, *curro*, *video* ou *voco*. Fais son arbre avec **six mots** : (1) trois dérivés latins, découpés en éléments ; (2) trois mots d’aujourd’hui, dans la langue de ton choix ; (3) le sens de chacun ; (4) une phrase avec deux d’entre eux.</p>",
  "<p>اختر جذرًا: *dico* أو *curro* أو *video* أو *voco*. ارسم شجرته **بستّ كلمات**: (1) ثلاثة مشتقّات لاتينية مقسّمة إلى أجزاء؛ (2) ثلاث كلمات من اليوم باللغة التي تريدها؛ (3) معنى كلّ منها؛ (4) جملة فيها اثنتان منها.</p>"),
 model:O("<p>**Erroa: *curro* «korrika egin»**</p><ul><li>*con-curro*: elkarrekin korrika joan, bildu.</li><li>*suc-curro* (*sub + curro*): laguntzera joan.</li><li>*curs-or*: korrikalaria.</li><li>**Gaur:** *kurtso* (bidea, ikasturtea), *concurso* (norgehiagoka), *socorrer* (lagundu).</li></ul><p>Esaldia: «Kurtso amaieran, ipuin-*concurso* bat egin genuen.»</p>",
  "<p>**Raíz: *curro* «correr»**</p><ul><li>*con-curro*: correr juntos, acudir.</li><li>*suc-curro* (*sub + curro*): correr en ayuda.</li><li>*curs-or*: corredor.</li><li>**Hoy:** *curso* (recorrido, año escolar), *concurso* (competición), *socorrer* (ayudar).</li></ul><p>Frase: «Al final del curso hicimos un concurso de cuentos.»</p>",
  "<p>**Racine : *curro* « courir »**</p><ul><li>*con-curro* : courir ensemble, accourir.</li><li>*suc-curro* (*sub + curro*) : courir au secours.</li><li>*curs-or* : coureur.</li><li>**Aujourd’hui :** *cours* (trajet, leçon), *concours* (compétition), *secourir* (aider).</li></ul><p>Phrase : « À la fin du cours, on a organisé un concours de contes. »</p>",
  "<p>**الجذر: *curro* «ركض»**</p><ul><li>*con-curro*: ركض معًا، تجمّع.</li><li>*suc-curro* (*sub + curro*): هرع للمساعدة.</li><li>*curs-or*: عدّاء.</li><li>**اليوم:** بالإسبانية *curso* (دورة، سنة دراسية) و*concurso* (مسابقة) و*socorrer* (أغاث).</li></ul><p>الجملة: «Al final del curso hicimos un concurso de cuentos» (في نهاية السنة الدراسية أقمنا مسابقة قصص).</p>"),
 crit:[O("Latinezko hiru hitzak ondo banatu ditut.","He separado bien las tres palabras latinas.","J’ai bien découpé les trois mots latins.","قسّمت الكلمات اللاتينية الثلاث جيّدًا."),
  O("Sei hitzak familia berekoak dira.","Las seis palabras son de la misma familia.","Les six mots sont de la même famille.","الكلمات الستّ من عائلة واحدة."),
  O("Esanahiak argi idatzi ditut.","He escrito con claridad los significados.","J’ai écrit clairement les sens.","كتبت المعاني بوضوح."),
  O("Esaldiak zentzua du eta bi hitz ditu.","La frase tiene sentido e incluye dos palabras.","La phrase a du sens et contient deux des mots.","الجملة مفهومة وفيها كلمتان.")]}
};

{ const A = LATINA.ariketak;
const mk = a => a.map(([s,m,o,k,h]) => { const M = m.split("|"); return {s:SPLIT(["«","«","« ","«"].map((q,i) => M[i] ? `*${s}* (${M[i].replace(/^[a-z]+(?= ?:)|^[a-z]+( \+ [a-z]+)?$/, "*$&*")})` : `*${s}*`).join("|")), nl:1, o:o.map(SPLIT), a:k, h:SPLIT(h)}; });
A.hk1 = mk([
 ["revoco","voco: deitu|voco: llamar|voco : appeler|voco: نادى",["atzera deitu|llamar para que vuelva|rappeler|نادى ليرجع","elkarrengana deitu|llamar juntos|appeler ensemble|دعا معًا","kanpora deitu|llamar hacia fuera|appeler dehors|دعا إلى الخارج"],0,"*Re-*: atzera, berriz.|*Re-*: hacia atrás, de nuevo.|*Re-* : en arrière, de nouveau.|*re-*: إلى الوراء، من جديد."],
 ["interpono","pono: jarri|pono: poner|pono : poser|pono: وضع",["azpian jarri|poner debajo|poser dessous|وضع تحت","artean jarri|poner en medio|placer entre|وضع بين","aurretik jarri|poner antes|placer avant|وضع قبل"],1,"*Inter*: artean.|*Inter*: entre.|*Inter* : entre.|*inter*: بين."],
 ["exporto","porto: eraman|porto: llevar|porto : porter|porto: حمل",["barrura eraman|llevar adentro|porter dedans|حمل إلى الداخل","berriz eraman|llevar de nuevo|porter à nouveau|حمل من جديد","kanpora eraman|llevar fuera|porter dehors|حمل إلى الخارج"],2,"*Ex*: kanpora.|*Ex*: hacia fuera.|*Ex* : hors de.|*ex*: إلى الخارج."],
 ["praedico","dico: esan|dico: decir|dico : dire|dico: قال",["aurretik esan|decir antes|dire d’avance|قال مسبقًا","kontra esan|decir en contra|dire contre|قال ضدّ","ez esan|no decir|ne pas dire|لم يقل"],0,"*Prae*: aurretik.|*Prae*: antes.|*Prae* : avant.|*prae*: قبل."],
 ["subscribo","scribo: idatzi|scribo: escribir|scribo : écrire|scribo: كتب",["gainean idatzi|escribir encima|écrire au-dessus|كتب فوق","azpian idatzi|escribir debajo|écrire dessous|كتب تحت","inguruan idatzi|escribir alrededor|écrire autour|كتب حول"],1,"*Sub*: azpian. Hortik, sinatu.|*Sub*: debajo. De ahí, firmar.|*Sub* : sous. D’où signer.|*sub*: تحت. ومنه: وقّع."],
 ["circumeo","eo: joan|eo: ir|eo : aller|eo: ذهب",["beste aldera joan|ir al otro lado|aller de l’autre côté|ذهب إلى الجانب الآخر","elkarrekin joan|ir juntos|aller ensemble|ذهبوا معًا","inguruan ibili|ir alrededor|aller autour|دار حول"],2,"*Circum*: inguruan.|*Circum*: alrededor.|*Circum* : autour.|*circum*: حول."],
 ["inutilis","utilis: erabilgarria|utilis: útil|utilis : utile|utilis: نافع",["ez-erabilgarria|que no sirve|qui ne sert à rien|غير نافع","oso erabilgarria|muy útil|très utile|نافع جدًّا","barrutik erabilgarria|útil por dentro|utile à l’intérieur|نافع من الداخل"],0,"Izenondo batekin, *in-* ezezkoa da ia beti.|Con un adjetivo, *in-* es casi siempre negativo.|Avec un adjectif, *in-* est presque toujours négatif.|مع الصفة تكون *in-* للنفي غالبًا."],
 ["concurro","curro: korrika egin|curro: correr|curro : courir|curro: ركض",["korrika alde egin|irse corriendo|s’enfuir en courant|هرب راكضًا","elkarrekin korrika joan|correr juntos|courir ensemble|ركضوا معًا","atzera korrika egin|correr hacia atrás|courir en arrière|ركض إلى الوراء"],1,"*Con-* = *cum*: elkarrekin.|*Con-* = *cum*: juntos.|*Con-* = *cum* : ensemble.|*con-* = *cum*: معًا."]
]);
A.hk2 = mk([
 ["scriptor","scribo|scribo|scribo|scribo",["idazlea|escritor|écrivain|كاتب","idazkia|escrito|écrit|مكتوب","idatz daitekeena|que se puede escribir|qu’on peut écrire|قابل للكتابة"],0,"*-tor*: egilea.|*-tor*: quien hace.|*-tor* : agent.|*-tor*: الفاعل."],
 ["lectio","lego|lego|lego|lego",["irakurlea|lector|lecteur|قارئ","irakurketa|lectura|lecture|قراءة","irakurtzen hasi|empezar a leer|commencer à lire|بدأ يقرأ"],1,"*-tio*: ekintza.|*-tio*: acción.|*-tio* : action.|*-tio*: الفعل."],
 ["credibilis","credo|credo|credo|credo",["sinesten duena|el que cree|celui qui croit|المؤمن","sinesmena|creencia|croyance|إيمان","sinets daitekeena|que se puede creer|qu’on peut croire|قابل للتصديق"],2,"*-bilis*: egin daitekeena.|*-bilis*: que se puede.|*-bilis* : qu’on peut.|*-bilis*: ما يمكن."],
 ["bonitas","bonus|bonus|bonus|bonus",["ontasuna|bondad|bonté|طيبة","onena|el mejor|le meilleur|الأفضل","ona egiten duena|el que hace el bien|celui qui fait le bien|فاعل الخير"],0,"*-tas*: nolakotasuna.|*-tas*: cualidad.|*-tas* : qualité.|*-tas*: صفة مجرّدة."],
 ["filiola","filia|filia|filia|filia",["alaba guztiak|todas las hijas|toutes les filles|كلّ البنات","alabatxoa|hijita|fillette chérie|بُنيّة","alabaren etxea|la casa de la hija|la maison de la fille|بيت البنت"],1,"*-ola*, *-ula*: txikigarria.|*-ola*, *-ula*: diminutivo.|*-ola*, *-ula* : diminutif.|*-ola*، *-ula*: تصغير."],
 ["ventosus","ventus|ventus|ventus|ventus",["haizerik gabea|sin viento|sans vent|بلا ريح","haizea egiten duena|el que hace viento|celui qui fait du vent|مُحدث الريح","haizetsua|ventoso|venteux|كثير الريح"],2,"*-osus*: betea.|*-osus*: lleno de.|*-osus* : plein de.|*-osus*: مليء بـ."],
 ["venatrix","venor|venor|venor|venor",["ehiztaria (emakumea)|cazadora|chasseresse|صيّادة","ehiza|la caza|la chasse|الصيد","ehizatutako animalia|animal cazado|animal chassé|حيوان مصيد"],0,"*-trix*: egilea, femeninoa.|*-trix*: quien hace, femenino.|*-trix* : agent, féminin.|*-trix*: الفاعلة."],
 ["argentarius","argentum|argentum|argentum|argentum",["zilarrezkoa|de plata|en argent|من فضّة","diru-trukatzailea, bankaria|cambista, banquero|changeur, banquier|صرّاف","zilar txikia|platita|petite pièce d’argent|فضّة صغيرة"],1,"*-arius*: lanbidea. (*Argenteus*: zilarrezkoa.)|*-arius*: oficio. (*Argenteus*: de plata.)|*-arius* : métier. (*Argenteus* : en argent.)|*-arius*: المهنة. (*argenteus*: من فضّة.)"],
 ["rubesco","ruber|ruber|ruber|ruber",["gorritasuna|rojez|rougeur|حُمرة","gorri dena|que es rojo|qui est rouge|أحمر","gorritzen hasi|empezar a ponerse rojo|commencer à rougir|بدأ يحمرّ"],2,"*-sco*: hastea.|*-sco*: empezar.|*-sco* : commencer.|*-sco*: البدء."]
]);
const all = x => SPLIT(Array(4).fill(x).join("|"));
A.hk3 = [
 ["illegitimus",["in + legitimus","ille + legitimus","illic + timeo"],0,"*n* + *l* → *ll*.|*n* + *l* → *ll*.|*n* + *l* → *ll*.|*n* + *l* → *ll*."],
 ["accipio",["a + cibus","ad + capio","ac + pius"],1,"*d* + *c* → *cc*; *a* → *i*.|*d* + *c* → *cc*; *a* → *i*.|*d* + *c* → *cc* ; *a* → *i*.|*d* + *c* → *cc*؛ *a* → *i*."],
 ["conficio",["con + figo","cum + fido","cum + facio"],2,"*a* → *i*: *facio* → *-ficio*.|*a* → *i*: *facio* → *-ficio*.|*a* → *i* : *facio* → *-ficio*.|*a* → *i*: *facio* → *-ficio*."],
 ["suffero",["sub + fero","super + fero","suus + ferrum"],0,"*b* + *f* → *ff*. Azpitik eraman: jasan.|*b* + *f* → *ff*. Llevar por debajo: soportar.|*b* + *f* → *ff*. Porter par-dessous : supporter.|*b* + *f* → *ff*. حمل من تحت: تحمّل."],
 ["educo",["et + duco","ex + duco","de + duco"],1,"*ex-* → *e-* kontsonante ahostun baten aurrean.|*ex-* → *e-* ante consonante sonora.|*ex-* → *e-* devant consonne sonore.|*ex-* → *e-* قبل صامت مجهور."],
 ["irrumpo",["iter + rumpo","ira + rumpo","in + rumpo"],2,"*n* + *r* → *rr*. Indarrez sartu.|*n* + *r* → *rr*. Entrar por la fuerza.|*n* + *r* → *rr*. Entrer de force.|*n* + *r* → *rr*. اقتحم."],
 ["trado",["trans + do","traho + do","tres + do"],0,"*trans-* → *tra-*. Beste bati eman.|*trans-* → *tra-*. Dar a otro, entregar.|*trans-* → *tra-*. Donner à un autre, livrer.|*trans-* → *tra-*. سلّم إلى آخر."],
 ["contineo",["contra + eo","cum + teneo","cum + tango"],1,"*e* → *i*: *teneo* → *-tineo*.|*e* → *i*: *teneo* → *-tineo*.|*e* → *i* : *teneo* → *-tineo*.|*e* → *i*: *teneo* → *-tineo*."]
].map(([s,o,a,h]) => ({s:"*"+s+"*", nl:1, o:o.map(x => all("*"+x+"*")), a, h:SPLIT(h)}));
A.hk4 = [
 ["duco","eraman, gidatu|llevar, guiar|mener, guider|قاد","aquaeductus dulcis reduco",1,"*Dulcis*: gozoa.|*Dulcis*: dulce.|*Dulcis* : doux.|*dulcis*: حلو."],
 ["scribo","idatzi|escribir|écrire|كتب","scriba inscriptio scutum",2,"*Scutum*: ezkutua.|*Scutum*: escudo.|*Scutum* : bouclier.|*scutum*: ترس."],
 ["capio","hartu|tomar, coger|prendre|أخذ","caput accipio captivus",0,"*Caput, capitis*: burua.|*Caput, capitis*: cabeza.|*Caput, capitis* : tête.|*caput, capitis*: رأس."],
 ["fero","eraman, ekarri|llevar, traer|porter|حمل","ferrum signifer offero",0,"*Ferrum*: burdina.|*Ferrum*: hierro.|*Ferrum* : fer.|*ferrum*: حديد."],
 ["facio","egin|hacer|faire|فعل","efficio facilis fax",2,"*Fax*: zuzia. *Facilis*: egin daitekeena.|*Fax*: antorcha. *Facilis*: que se puede hacer.|*Fax* : torche. *Facilis* : qu’on peut faire.|*fax*: شعلة. *facilis*: ما يمكن فعله."],
 ["venio","etorri|venir|venir|أتى","adventus ventus convenio",1,"*Ventus*: haizea.|*Ventus*: viento.|*Ventus* : vent.|*ventus*: ريح."],
 ["mitto","bidali|enviar|envoyer|أرسل","missio promitto mitis",2,"*Mitis*: otzana, leuna.|*Mitis*: manso, suave.|*Mitis* : doux.|*mitis*: وديع."],
 ["pono","jarri|poner|poser|وضع","positio pons oppono",1,"*Pons, pontis*: zubia.|*Pons, pontis*: puente.|*Pons, pontis* : pont.|*pons, pontis*: جسر."]
].map(([s,m,o,a,h]) => { const [eu,es,fr,ar] = m.split("|"); return {s:"*"+s+"*", nl:1, o:o.split(" ").map(x => all("*"+x+"*")), a, tr:SPLIT(h),
  h:SPLIT(`*${s}* «${eu}» da. Pentsatu zer esan nahi duen hitz bakoitzak: zeinek ez du horrekin zerikusirik?|*${s}* es «${es}». Piensa qué significa cada palabra: ¿cuál no tiene que ver con eso?|*${s}* veut dire « ${fr} ». Pense au sens de chaque mot : lequel n’a rien à voir ?|*${s}* تعني «${ar}». فكّر في معنى كلّ كلمة: أيّها لا علاقة لها بذلك؟`)}; });
A.hk5 = mk([
 ["armiger","arma + gero|arma + gero|arma + gero|arma + gero",["armak daramatzana|el que lleva las armas|celui qui porte les armes|حامل السلاح","armak egiten eta saltzen dituena|el que hace y vende armas|celui qui fabrique et vend des armes|من يصنع الأسلحة ويبيعها","armarik gabea|sin armas|sans armes|بلا سلاح"],0,"*Gero*: eraman.|*Gero*: llevar.|*Gero* : porter.|*gero*: حمل."],
 ["omnipotens","omnis + potens|omnis + potens|omnis + potens|omnis + potens",["denek nahi dutena|que todos quieren|que tous veulent|ما يريده الجميع","dena egin dezakeena|que lo puede todo|qui peut tout|القادر على كلّ شيء","ia ezer ezin duena|que apenas puede nada|qui ne peut presque rien|العاجز"],1,"*Potens*: ahal duena (*possum*).|*Potens*: que puede (*possum*).|*Potens* : qui peut (*possum*).|*potens*: القادر (*possum*)."],
 ["homicida","homo + caedo|homo + caedo|homo + caedo|homo + caedo",["gizakia zaintzen duena|el que cuida a las personas|celui qui soigne les gens|راعي الناس","gizaki eroria|persona caída|personne tombée|شخص ساقط","gizakia hiltzen duena|el que mata a una persona|celui qui tue un être humain|قاتل إنسان"],2,"*Caedo* «hil, moztu»; ez *cado* «erori».|*Caedo* «matar, cortar»; no *cado* «caer».|*Caedo* « tuer, couper » ; non *cado* « tomber ».|*caedo* «قتل، قطع» لا *cado* «سقط»."],
 ["beneficium","bene + facio|bene + facio|bene + facio|bene + facio",["mesedea|favor, buena acción|bienfait|معروف","opari garestia|regalo caro|cadeau cher|هدية ثمينة","lan luze eta zaila|trabajo largo y difícil|travail long et difficile|عمل طويل وصعب"],0,"Ongi egindako gauza.|Cosa bien hecha.|Chose bien faite.|شيء حسن الصنع."],
 ["tergeminus","ter + geminus|ter + geminus|ter + geminus|ter + geminus",["bizkarrekoa|de la espalda|du dos|ظهري","hirukoitza|trillizo, triple|triple, triplé|ثلاثي (توأم)","lurrekoa|de la tierra|de la terre|أرضي"],1,"*Ter*: hiru aldiz; *geminus*: bikia.|*Ter*: tres veces; *geminus*: gemelo.|*Ter* : trois fois ; *geminus* : jumeau.|*ter*: ثلاث مرّات؛ *geminus*: توأم."],
 ["magnanimus","magnus + animus|magnus + animus|magnus + animus|magnus + animus",["basoko animalia handia|animal grande del bosque|grand animal de la forêt|حيوان كبير في الغابة","zaharra|muy viejo|très vieux|طاعن في السنّ","bihotz handikoa|de gran corazón|au grand cœur|كبير القلب"],2,"*Animus*: gogoa, kemena.|*Animus*: ánimo, espíritu.|*Animus* : esprit, courage.|*animus*: روح وعزم."]
]);
/* arabieraz: latinezko kateak ezkerretik eskuinera / en árabe, las cadenas latinas van de izquierda a derecha */
const ltr = o => { if(Array.isArray(o)) o.forEach(ltr); else if(o && typeof o === "object") for(const k in o) if(k === "ar" && typeof o[k] === "string") o[k] = o[k].replace(/\*+[^*]+\*+(?: (?:[+→]|→) \*+[^*]+\*+)+/g, '<bdi dir="ltr">$&</bdi>'); else ltr(o[k]); };
LATINA.units.eraketa.parts[3].table.rows.forEach(r => { r[1] = `<bdi dir="ltr">${r[1]}</bdi>`; });
[1,2].forEach(i => LATINA.units.eraketa.parts[i].table.rows.forEach(r => [0,3].forEach(j => { if(typeof r[j] === "string") r[j] = `<bdi dir="ltr">${r[j]}</bdi>`; else r[j].ar = r[j].ar.replace("-sco", '<bdi dir="ltr">-sco</bdi>'); })));
ltr(LATINA.units.eraketa); ltr(A.hk3);
}
