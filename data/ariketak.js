/* PRAKTIKA · Kasuak
   e1: s = esaldia, w = nabarmendutako hitza, a = kasua (nom, voc, acc, gen, dat, abl)
   e2: s = esaldia (___ hutsunea), o = aukerak, a = aukera zuzenaren zenbakia (0tik hasita)
   h = pista (ez erantzuna) · tr = itzulpena */
LATINA.ariketak = {
e1:[
 {s:"Puer est probus.", w:"Puer", a:"nom",
  h:{eu:"Nor da ona? Bilatu *est* aditzaren subjektua.", es:"¿De quién se dice que es bueno? Busca el sujeto de *est*.", fr:"De qui dit-on qu’il est bon ? Cherche le sujet de *est*.", ar:"مَن الذي يوصَف بأنه طيّب؟ ابحث عن فاعل الفعل *est*."},
  tr:{eu:"Mutila ona da.", es:"El niño es bueno.", fr:"Le garçon est bon.", ar:"الولدُ طيّب."}},
 {s:"Manete, pueri, hic.", w:"pueri", a:"voc",
  h:{eu:"Koma artean dago eta aditza agintera da (*manete*): zer egiten ari gara pertsona horiekin?", es:"Está entre comas y el verbo es imperativo (*manete*): ¿qué hacemos con esas personas?", fr:"Le mot est entre virgules et le verbe est à l’impératif (*manete*) : que fait-on avec ces personnes ?", ar:"الكلمة بين فاصلتين والفعل أمر (*manete*): ماذا نفعل مع هؤلاء الأشخاص؟"},
  tr:{eu:"Geldi zaitezte hemen, mutilak.", es:"Permaneced, niños, aquí.", fr:"Restez ici, les garçons.", ar:"ابقوا هنا يا أولاد."}},
 {s:"Puella rosam amat.", w:"rosam", a:"acc",
  h:{eu:"Begiratu *-am* amaierari. Zer maite du neskak? Ekintza jasotzen duena da.", es:"Fíjate en la terminación *-am*. ¿Qué ama la niña? Es lo que recibe la acción.", fr:"Observe la terminaison *-am*. Qu’aime la fille ? C’est ce qui reçoit l’action.", ar:"لاحظ النهاية *-am*. ماذا تحبّ البنت؟ إنه ما يقع عليه الفعل."},
  tr:{eu:"Neskak arrosa maite du.", es:"La niña ama la rosa.", fr:"La fille aime la rose.", ar:"البنتُ تحبّ الوردةَ."}},
 {s:"Servus dominum salutat.", w:"Servus", a:"nom",
  h:{eu:"Nork agurtzen du nor? *-us* amaiera eta *-um* amaiera alderatu: zein da ekintza egiten duena?", es:"¿Quién saluda a quién? Compara *-us* y *-um*: ¿cuál realiza la acción?", fr:"Qui salue qui ? Compare *-us* et *-um* : lequel fait l’action ?", ar:"مَن يحيّي مَن؟ قارن بين *-us* و*-um*: أيّهما يقوم بالفعل؟"},
  tr:{eu:"Esklaboak nagusia agurtzen du.", es:"El esclavo saluda al amo.", fr:"L’esclave salue le maître.", ar:"العبدُ يحيّي سيّدَه."}},
 {s:"Puer it ad canem.", w:"canem", a:"acc",
  h:{eu:"*ad* preposizioak beti kasu bera eskatzen du, norabidea adierazteko (nora?).", es:"La preposición *ad* exige siempre el mismo caso para expresar dirección (¿adónde?).", fr:"La préposition *ad* exige toujours le même cas pour exprimer la direction (où va-t-on ?).", ar:"حرف *ad* يطلب دائمًا الحالة نفسها للدلالة على الاتجاه (إلى أين؟)."},
  tr:{eu:"Mutila txakurrarengana doa.", es:"El niño va junto al perro.", fr:"Le garçon va vers le chien.", ar:"الولدُ يذهب نحو الكلب."}},
 {s:"Puer videt canem puellae.", w:"puellae", a:"gen",
  h:{eu:"Hitz hau beste izen bati lotuta dago (*canem*): noren txakurra?", es:"Esta palabra depende de otro sustantivo (*canem*): ¿el perro de quién?", fr:"Ce mot dépend d’un autre nom (*canem*) : le chien de qui ?", ar:"هذه الكلمة مرتبطة باسم آخر (*canem*): كلبُ مَن؟"},
  tr:{eu:"Mutilak neskaren txakurra ikusten du.", es:"El niño ve al perro de la niña.", fr:"Le garçon voit le chien de la fille.", ar:"الولدُ يرى كلبَ البنتِ."}},
 {s:"Puer dat malum puellae.", w:"puellae", a:"dat",
  h:{eu:"Forma bera, beste funtzio bat! *dat* aditzak (ematen du) zer eta nori eskatzen ditu. *malum* da «zer».", es:"¡Misma forma, otra función! El verbo *dat* (da) pide qué y a quién. *malum* es el «qué».", fr:"Même forme, autre fonction ! Le verbe *dat* (donne) demande quoi et à qui. *malum* est le « quoi ».", ar:"الصيغة نفسها ووظيفة أخرى! الفعل *dat* (يعطي) يحتاج إلى «ماذا» و«لِمَن». *malum* هو «ماذا»."},
  tr:{eu:"Mutilak sagar bat ematen dio neskari.", es:"El niño da una manzana a la niña.", fr:"Le garçon donne une pomme à la fille.", ar:"يعطي الولدُ تفاحةً للبنتِ."}},
 {s:"Marcus cum amico ambulat.", w:"amico", a:"abl",
  h:{eu:"*cum* preposizioak konpainia adierazten du (norekin?). Zein kasu eskatzen du?", es:"*cum* expresa compañía (¿con quién?). ¿Qué caso exige?", fr:"*cum* exprime l’accompagnement (avec qui ?). Quel cas exige-t-il ?", ar:"*cum* يدلّ على المصاحبة (مع مَن؟). أيّ حالة يطلب؟"},
  tr:{eu:"Markok lagun batekin paseatzen du.", es:"Marco pasea con un amigo.", fr:"Marcus se promène avec un ami.", ar:"يتنزّه ماركوس مع صديق."}},
 {s:"Romani pugnant gladiis.", w:"gladiis", a:"abl",
  h:{eu:"Zerekin borrokatzen dira? Tresna adierazten du, eta latinak preposiziorik gabe adierazten du.", es:"¿Con qué luchan? Expresa el instrumento, y el latín lo hace sin preposición.", fr:"Avec quoi combattent-ils ? C’est le moyen, que le latin exprime sans préposition.", ar:"بماذا يقاتلون؟ الكلمة تدلّ على الأداة، واللاتينية تعبّر عنها بلا حرف جرّ."},
  tr:{eu:"Erromatarrek ezpatekin borrokatzen dute.", es:"Los romanos luchan con espadas.", fr:"Les Romains combattent avec des épées.", ar:"يقاتل الرومانُ بالسيوف."}},
 {s:"Puer sub arbore dormit.", w:"arbore", a:"abl",
  h:{eu:"*sub* + lekua: non? Ez dago mugimendurik, egoera baizik. (*arbor* 3. deklinabidekoa da.)", es:"*sub* + lugar: ¿dónde? No hay movimiento, sino situación. (*arbor* es de la 3.ª declinación.)", fr:"*sub* + lieu : où ? Il n’y a pas de mouvement, seulement une position. (*arbor* est de la 3e déclinaison.)", ar:"*sub* + مكان: أين؟ لا توجد حركة بل موضع ثابت. (*arbor* من التصريف الثالث.)"},
  tr:{eu:"Mutilak zuhaitzaren azpian lo egiten du.", es:"El niño duerme bajo el árbol.", fr:"Le garçon dort sous l’arbre.", ar:"ينام الولدُ تحت الشجرة."}}
],
e2:[
 {s:"Puer ___ videt.", o:["puella","puellam","puellae"], a:1,
  cue:{eu:"«neska» · osagarri zuzena", es:"«a la niña» · complemento directo", fr:"« la fille » · COD", ar:"«البنتَ» · مفعول به"},
  h:{eu:"Osagarri zuzena behar dugu. Zein da akusatiboaren amaiera 1. deklinabidean?", es:"Necesitamos el complemento directo. ¿Cuál es la terminación del acusativo en la 1.ª declinación?", fr:"Il faut un COD. Quelle est la terminaison de l’accusatif à la 1re déclinaison ?", ar:"نحتاج إلى مفعول به. ما نهاية حالة Accusativus في التصريف الأول؟"},
  tr:{eu:"Mutilak neska ikusten du.", es:"El niño ve a la niña.", fr:"Le garçon voit la fille.", ar:"الولدُ يرى البنتَ."}},
 {s:"___ rosas amat.", o:["puellam","puella","puellis"], a:1,
  cue:{eu:"«neskak» · subjektua", es:"«la niña» · sujeto", fr:"« la fille » · sujet", ar:"«البنتُ» · فاعل"},
  h:{eu:"Subjektua da eta aditza singularrean dago (*amat*). Zein kasu eta zein zenbaki?", es:"Es el sujeto y el verbo está en singular (*amat*). ¿Qué caso y qué número?", fr:"C’est le sujet et le verbe est au singulier (*amat*). Quel cas, quel nombre ?", ar:"إنها الفاعل والفعل مفرد (*amat*). أيّ حالة وأيّ عدد؟"},
  tr:{eu:"Neskak arrosak maite ditu.", es:"La niña ama las rosas.", fr:"La fille aime les roses.", ar:"البنتُ تحبّ الورود."}},
 {s:"Marcus librum ___ dat.", o:["dominum","domini","domino"], a:2,
  cue:{eu:"«nagusiari» · zehar-osagarria", es:"«al amo» · complemento indirecto", fr:"« au maître » · complément d’objet second", ar:"«للسيّد» · مفعول غير مباشر"},
  h:{eu:"Nori ematen dio liburua? Datiboa behar da, 2. deklinabidean.", es:"¿A quién da el libro? Hace falta el dativo de la 2.ª declinación.", fr:"À qui donne-t-il le livre ? Il faut le datif de la 2e déclinaison.", ar:"لِمَن يعطي الكتاب؟ نحتاج إلى Dativus في التصريف الثاني."},
  tr:{eu:"Markok liburua ematen dio nagusiari.", es:"Marco da el libro al amo.", fr:"Marcus donne le livre au maître.", ar:"يعطي ماركوس الكتابَ للسيّد."}},
 {s:"Canis cum ___ ludit.", o:["pueros","pueris","puerorum"], a:1,
  cue:{eu:"«mutilekin» · konpainia, plurala", es:"«con los niños» · compañía, plural", fr:"« avec les garçons » · accompagnement, pluriel", ar:"«مع الأولاد» · مصاحبة، جمع"},
  h:{eu:"*cum* + ablatiboa. Begiratu taulan 2. deklinabideko ablatibo plurala.", es:"*cum* + ablativo. Busca en la tabla el ablativo plural de la 2.ª declinación.", fr:"*cum* + ablatif. Cherche dans le tableau l’ablatif pluriel de la 2e déclinaison.", ar:"*cum* + Ablativus. ابحث في الجدول عن جمع Ablativus في التصريف الثاني."},
  tr:{eu:"Txakurrak mutilekin jolasten du.", es:"El perro juega con los niños.", fr:"Le chien joue avec les garçons.", ar:"يلعب الكلبُ مع الأولاد."}},
 {s:"Villa ___ magna est.", o:["domino","dominum","domini"], a:2,
  cue:{eu:"«nagusiaren» · izenaren osagarria", es:"«del amo» · complemento del nombre", fr:"« du maître » · complément du nom", ar:"«السيّدِ» · مضاف إليه"},
  h:{eu:"Noren etxaldea? Genitibo singularra behar da.", es:"¿La casa de campo de quién? Hace falta el genitivo singular.", fr:"La villa de qui ? Il faut le génitif singulier.", ar:"بيتُ مَن؟ نحتاج إلى Genitivus المفرد."},
  tr:{eu:"Nagusiaren etxaldea handia da.", es:"La casa de campo del amo es grande.", fr:"La villa du maître est grande.", ar:"بيتُ السيّدِ الريفيّ كبير."}},
 {s:"___, veni!", o:["Marcus","Marce","Marcum"], a:1,
  cue:{eu:"«Marko!» · deia", es:"«¡Marco!» · llamada", fr:"« Marcus ! » · interpellation", ar:"«يا ماركوس!» · نداء"},
  h:{eu:"Norbaiti deitzen diogu: bokatiboa. 2. deklinabidean, *-us* amaiera aldatu egiten da.", es:"Llamamos a alguien: vocativo. En la 2.ª declinación, la terminación *-us* cambia.", fr:"On appelle quelqu’un : vocatif. À la 2e déclinaison, la terminaison *-us* change.", ar:"نحن ننادي شخصًا: Vocativus. في التصريف الثاني تتغيّر النهاية *-us*."},
  tr:{eu:"Marko, zatoz!", es:"¡Marco, ven!", fr:"Marcus, viens !", ar:"يا ماركوس، تعالَ!"}}
],
e3:{
 prompt:{
  eu:"<p>*puellae* forma hiru esalditan agertzen da:</p><p>(a) *Puer videt canem puellae.* &nbsp; (b) *Puer dat malum puellae.* &nbsp; (c) *Puellae in horto ambulant.*</p><p>Esaldi bakoitzean, **zein kasutan dago *puellae*, eta esaldiko zein arrastok (ebidentziak) erakusten du?** Ondoren, asmatu laugarren esaldi bat non *puellae* beste modu batean ulertu daitekeen, eta azaldu nola erabakiko zenukeen.</p>",
  es:"<p>La forma *puellae* aparece en tres frases:</p><p>(a) *Puer videt canem puellae.* &nbsp; (b) *Puer dat malum puellae.* &nbsp; (c) *Puellae in horto ambulant.*</p><p>En cada frase, **¿en qué caso está *puellae* y qué pista (evidencia) de la frase lo demuestra?** Después, inventa una cuarta frase en la que *puellae* pueda entenderse de otra manera y explica cómo lo decidirías.</p>",
  fr:"<p>La forme *puellae* apparaît dans trois phrases :</p><p>(a) *Puer videt canem puellae.* &nbsp; (b) *Puer dat malum puellae.* &nbsp; (c) *Puellae in horto ambulant.*</p><p>Dans chaque phrase, **à quel cas est *puellae* et quel indice de la phrase le prouve ?** Ensuite, invente une quatrième phrase où *puellae* pourrait se comprendre autrement, et explique comment tu trancherais.</p>",
  ar:"<p>تظهر الصيغة *puellae* في ثلاث جمل:</p><p>(a) *Puer videt canem puellae.* &nbsp; (b) *Puer dat malum puellae.* &nbsp; (c) *Puellae in horto ambulant.*</p><p>في كل جملة: **في أيّ حالة تقع *puellae*، وما الدليل في الجملة على ذلك؟** ثم اكتب جملة رابعة يمكن أن تُفهم فيها *puellae* بطريقة أخرى، واشرح كيف تحسم الأمر.</p>"},
 model:{
  eu:"<ul><li>(a) **Genitiboa**: *canem* izenari lotuta dago (noren txakurra?). «Mutilak neskaren txakurra ikusten du».</li><li>(b) **Datiboa**: *dat* aditzak nori eskatzen du, eta *malum* da osagarri zuzena. «Mutilak sagar bat ematen dio neskari».</li><li>(c) **Nominatibo plurala**: aditza plurala da (*ambulant*, -nt) eta ez dago beste subjekturik. «Neskak baratzean paseatzen dute».</li></ul><p>Giltza: aditza (zer eskatzen duen eta zein zenbakitan dagoen) eta inguruko hitzak.</p>",
  es:"<ul><li>(a) **Genitivo**: depende del sustantivo *canem* (¿el perro de quién?). «El niño ve al perro de la niña».</li><li>(b) **Dativo**: el verbo *dat* pide un «a quién» y *malum* ya es el complemento directo. «El niño da una manzana a la niña».</li><li>(c) **Nominativo plural**: el verbo está en plural (*ambulant*, -nt) y no hay otro sujeto. «Las niñas pasean por el huerto».</li></ul><p>La clave: el verbo (qué pide y en qué número está) y las palabras que rodean a la forma.</p>",
  fr:"<ul><li>(a) **Génitif** : le mot dépend du nom *canem* (le chien de qui ?). « Le garçon voit le chien de la fille ».</li><li>(b) **Datif** : le verbe *dat* demande un « à qui », et *malum* est déjà le COD. « Le garçon donne une pomme à la fille ».</li><li>(c) **Nominatif pluriel** : le verbe est au pluriel (*ambulant*, -nt) et il n’y a pas d’autre sujet. « Les filles se promènent dans le jardin ».</li></ul><p>La clé : le verbe (ce qu’il demande et son nombre) et les mots qui entourent la forme.</p>",
  ar:"<ul><li>(a) **Genitivus**: الكلمة مرتبطة بالاسم *canem* (كلبُ مَن؟). «الولدُ يرى كلبَ البنتِ».</li><li>(b) **Dativus**: الفعل *dat* يحتاج إلى «لِمَن»، و*malum* هو المفعول به. «يعطي الولدُ تفاحةً للبنتِ».</li><li>(c) **Nominativus الجمع**: الفعل في صيغة الجمع (*ambulant*، ‎-nt) ولا يوجد فاعل آخر. «البناتُ يتنزّهن في البستان».</li></ul><p>المفتاح: الفعل (ماذا يطلب وما عدده) والكلمات المحيطة بالصيغة.</p>"},
 crit:[
  {eu:"Esaldi bakoitzean kasua adierazi dut.", es:"He indicado el caso en cada frase.", fr:"J’ai indiqué le cas dans chaque phrase.", ar:"حدّدت الحالة في كل جملة."},
  {eu:"Kasu bakoitza esaldiko arrasto batekin justifikatu dut (aditza, beste hitz bat, amaiera).", es:"He justificado cada caso con una pista de la frase (verbo, otra palabra, terminación).", fr:"J’ai justifié chaque cas par un indice de la phrase (verbe, autre mot, terminaison).", ar:"علّلت كل حالة بدليل من الجملة (الفعل، كلمة أخرى، النهاية)."},
  {eu:"Termino egokiak erabili ditut (subjektua, osagarri zuzena, zehar-osagarria, izenaren osagarria).", es:"He usado los términos adecuados (sujeto, CD, CI, complemento del nombre).", fr:"J’ai employé les bons termes (sujet, COD, COS, complément du nom).", ar:"استعملت المصطلحات المناسبة (الفاعل، المفعول به، المفعول غير المباشر، المضاف إليه)."},
  {eu:"Eredua irakurri ondoren, nire erantzunaren zati bat hobetu dut eta badakit zergatik.", es:"Tras leer el modelo, he mejorado una parte de mi respuesta y sé por qué.", fr:"Après avoir lu le modèle, j’ai amélioré une partie de ma réponse et je sais pourquoi.", ar:"بعد قراءة النموذج حسّنت جزءًا من إجابتي وأعرف السبب."}]
}
};
