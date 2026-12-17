/* TEORIA · Bost deklinabideak / Las cinco declinaciones
   Irakaslearen «1-2-3 deklinabideak», «4. deklinabidea» eta «5. deklinabidea» tauletan oinarritua.
   Formak: "erroa|amaiera" (| gabe = forma osoa, nabarmendu gabe). */
LATINA.decl = {
title:{eu:"Bost deklinabideak", es:"Las cinco declinaciones", fr:"Les cinq déclinaisons", ar:"التصريفات الخمسة"},
lead:{
 eu:"Latinezko izen guztiak bost taldetan banatzen dira, amaiera-multzo bakoitzaren arabera. Hemen ikasiko duzu izen bat zein taldetakoa den jakiten, eta haren forma guztiak ezagutzen.",
 es:"Todos los sustantivos latinos se reparten en cinco grupos según el juego de terminaciones que usan. Aquí aprenderás a saber a qué grupo pertenece un sustantivo y a reconocer todas sus formas.",
 fr:"Tous les noms latins se répartissent en cinq groupes selon leur jeu de terminaisons. Ici, tu apprendras à savoir à quel groupe appartient un nom et à reconnaître toutes ses formes.",
 ar:"تنقسم الأسماء اللاتينية كلها إلى خمس مجموعات حسب مجموعة النهايات التي تستعملها. ستتعلّم هنا كيف تعرف إلى أيّ مجموعة ينتمي الاسم وكيف تتعرّف على جميع صيغه."},
h1:{eu:"Giltza: genitibo singularra", es:"La clave: el genitivo singular", fr:"La clé : le génitif singulier", ar:"المفتاح: صيغة Genitivus المفرد"},
p1:{
 eu:"<p>Hiztegiak izen bakoitza bi formarekin ematen du: **nominatiboa** eta **genitiboa** (eta generoa). Adibidez: *rosa, rosae* (f). Nominatiboa bakarrik begiratuz gero, tranpan eror zaitezke: *dominus* eta *manus* berdin amaitzen dira, baina ez dira talde berekoak. **Genitiboak** ez du huts egiten:</p>",
 es:"<p>El diccionario da cada sustantivo con dos formas: el **nominativo** y el **genitivo** (y el género). Por ejemplo: *rosa, rosae* (f). Si miras solo el nominativo puedes caer en la trampa: *dominus* y *manus* terminan igual, pero no son del mismo grupo. El **genitivo** no falla:</p>",
 fr:"<p>Le dictionnaire donne chaque nom sous deux formes : le **nominatif** et le **génitif** (et le genre). Par exemple : *rosa, rosae* (f). Si tu ne regardes que le nominatif, tu peux te tromper : *dominus* et *manus* se terminent pareil, mais n’appartiennent pas au même groupe. Le **génitif**, lui, ne trompe pas :</p>",
 ar:"<p>يذكر المعجم كل اسم بصيغتين: **Nominativus** و**Genitivus** (مع الجنس). مثال: *rosa, rosae* (مؤنث). إذا نظرت إلى الصيغة الأولى وحدها فقد تقع في الفخ: *dominus* و*manus* تنتهيان بالطريقة نفسها، لكنهما من مجموعتين مختلفتين. أمّا **Genitivus** فلا يخطئ:</p>"},
ids:[
 {n:"1", gen:"-ae", ex:"rosa, -ae", c:"c-rose", g:{eu:"Femeninoak gehienbat (baita *nauta*, *poeta*… maskulinoak)", es:"Sobre todo femeninos (también masculinos: *nauta*, *poeta*…)", fr:"Surtout féminins (aussi des masculins : *nauta*, *poeta*…)", ar:"غالبًا مؤنثة (وبعضها مذكّر: *nauta*، *poeta*…)"}},
 {n:"2", gen:"-i", ex:"dominus, -i · templum, -i", c:"c-sky", g:{eu:"Maskulinoak (*-us*, *-er*) eta neutroak (*-um*)", es:"Masculinos (*-us*, *-er*) y neutros (*-um*)", fr:"Masculins (*-us*, *-er*) et neutres (*-um*)", ar:"مذكّرة (*-us*، *-er*) ومحايدة (*-um*)"}},
 {n:"3", gen:"-is", ex:"rex, regis · civis, -is", c:"c-mint", g:{eu:"Hiru generoak; nominatibo oso aldakorra", es:"Los tres géneros; nominativo muy variable", fr:"Les trois genres ; nominatif très variable", ar:"الأجناس الثلاثة؛ وصيغة الرفع متنوّعة جدًا"}},
 {n:"4", gen:"-us", ex:"manus, -us · cornu, -us", c:"c-lav", g:{eu:"Maskulinoak eta femeninoak (*-us*), neutroak (*-u*)", es:"Masculinos y femeninos (*-us*), neutros (*-u*)", fr:"Masculins et féminins (*-us*), neutres (*-u*)", ar:"مذكّرة ومؤنثة (*-us*)، ومحايدة (*-u*)"}},
 {n:"5", gen:"-ei", ex:"dies, diei · res, rei", c:"c-butter", g:{eu:"Femeninoak gehienbat (*dies* maskulinoa da)", es:"Sobre todo femeninos (*dies* es masculino)", fr:"Surtout féminins (*dies* est masculin)", ar:"غالبًا مؤنثة (*dies* مذكّر)"}}
],
hAll:{eu:"Taula guztiak", es:"Todas las tablas", fr:"Tous les tableaux", ar:"كل الجداول"},
pAll:{eu:"<p>Bost deklinabideen eredu guztiak, begirada batean. Kolorez, amaiera.</p>", es:"<p>Todos los modelos de las cinco declinaciones, de un vistazo. En color, la terminación.</p>", fr:"<p>Tous les modèles des cinq déclinaisons, d’un coup d’œil. En couleur, la terminaison.</p>", ar:"<p>كل نماذج التصريفات الخمسة في نظرة واحدة. النهاية ملوّنة.</p>"},
h2:{eu:"Ereduak: aukeratu izen bat", es:"Los modelos: elige un sustantivo", fr:"Les modèles : choisis un nom", ar:"النماذج: اختر اسمًا"},
p2:{eu:"<p>Sakatu izen bat bere paradigma osoa ikusteko. Kolorez, amaiera.</p>", es:"<p>Pulsa un sustantivo para ver su paradigma completo. En color, la terminación.</p>", fr:"<p>Clique sur un nom pour voir son paradigme complet. En couleur, la terminaison.</p>", ar:"<p>اضغط على اسم لترى تصريفه كاملًا. النهاية ملوّنة.</p>"},
sg:{eu:"Singularra", es:"Singular", fr:"Singulier", ar:"المفرد"},
pl:{eu:"Plurala", es:"Plural", fr:"Pluriel", ar:"الجمع"},
gen:{m:{eu:"maskulinoa",es:"masculino",fr:"masculin",ar:"مذكّر"}, f:{eu:"femeninoa",es:"femenino",fr:"féminin",ar:"مؤنث"}, n:{eu:"neutroa",es:"neutro",fr:"neutre",ar:"محايد"}},
models:[
 {d:1, la:"rosa, rosae", g:"f", m:{eu:"arrosa",es:"rosa",fr:"rose",ar:"وردة"},
  sg:["ros|a","ros|a","ros|am","ros|ae","ros|ae","ros|ā"], pl:["ros|ae","ros|ae","ros|as","ros|arum","ros|is","ros|is"]},
 {d:2, la:"dominus, domini", g:"m", m:{eu:"nagusia, jabea",es:"señor, amo",fr:"maître",ar:"سيّد"},
  sg:["domin|us","domin|e","domin|um","domin|i","domin|o","domin|o"], pl:["domin|i","domin|i","domin|os","domin|orum","domin|is","domin|is"]},
 {d:2, la:"puer, pueri", g:"m", m:{eu:"mutila",es:"niño",fr:"garçon",ar:"ولد"},
  sg:["puer","puer","puer|um","puer|i","puer|o","puer|o"], pl:["puer|i","puer|i","puer|os","puer|orum","puer|is","puer|is"]},
 {d:2, la:"vir, viri", g:"m", m:{eu:"gizona",es:"hombre, varón",fr:"homme",ar:"رجل"},
  sg:["vir","vir","vir|um","vir|i","vir|o","vir|o"], pl:["vir|i","vir|i","vir|os","vir|orum","vir|is","vir|is"]},
 {d:2, la:"templum, templi", g:"n", m:{eu:"tenplua",es:"templo",fr:"temple",ar:"معبد"},
  sg:["templ|um","templ|um","templ|um","templ|i","templ|o","templ|o"], pl:["templ|a","templ|a","templ|a","templ|orum","templ|is","templ|is"]},
 {d:3, la:"rex, regis", g:"m", m:{eu:"erregea",es:"rey",fr:"roi",ar:"ملك"},
  sg:["rex","rex","reg|em","reg|is","reg|i","reg|e"], pl:["reg|es","reg|es","reg|es","reg|um","reg|ibus","reg|ibus"]},
 {d:3, la:"corpus, corporis", g:"n", m:{eu:"gorputza",es:"cuerpo",fr:"corps",ar:"جسم"},
  sg:["corpus","corpus","corpus","corpor|is","corpor|i","corpor|e"], pl:["corpor|a","corpor|a","corpor|a","corpor|um","corpor|ibus","corpor|ibus"]},
 {d:3, la:"civis, civis", g:"m", m:{eu:"hiritarra",es:"ciudadano",fr:"citoyen",ar:"مواطن"},
  sg:["civ|is","civ|is","civ|em","civ|is","civ|i","civ|e"], pl:["civ|es","civ|es","civ|es","civ|ium","civ|ibus","civ|ibus"]},
 {d:3, la:"mare, maris", g:"n", m:{eu:"itsasoa",es:"mar",fr:"mer",ar:"بحر"},
  sg:["mar|e","mar|e","mar|e","mar|is","mar|i","mar|i"], pl:["mar|ia","mar|ia","mar|ia","mar|ium","mar|ibus","mar|ibus"]},
 {d:4, la:"manus, manus", g:"f", m:{eu:"eskua",es:"mano",fr:"main",ar:"يد"},
  sg:["man|us","man|us","man|um","man|us","man|ui","man|u"], pl:["man|us","man|us","man|us","man|uum","man|ibus","man|ibus"]},
 {d:4, la:"cornu, cornus", g:"n", m:{eu:"adarra",es:"cuerno",fr:"corne",ar:"قرن"},
  sg:["corn|u","corn|u","corn|u","corn|us","corn|ui","corn|u"], pl:["corn|ua","corn|ua","corn|ua","corn|uum","corn|ibus","corn|ibus"]},
 {d:5, la:"dies, diei", g:"m", m:{eu:"eguna",es:"día",fr:"jour",ar:"يوم"},
  sg:["di|es","di|es","di|em","di|ei","di|ei","di|e"], pl:["di|es","di|es","di|es","di|erum","di|ebus","di|ebus"]},
 {d:5, la:"res, rei", g:"f", m:{eu:"gauza, gaia",es:"cosa, asunto",fr:"chose, affaire",ar:"شيء، أمر"},
  sg:["r|es","r|es","r|em","r|ei","r|ei","r|e"], pl:["r|es","r|es","r|es","r|erum","r|ebus","r|ebus"]}
],
h3:{eu:"Deklinabide bakoitzaren ezaugarriak", es:"Rasgos de cada declinación", fr:"Particularités de chaque déclinaison", ar:"خصائص كل تصريف"},
notes:[
 {n:"1", c:"c-rose", li:[
  {eu:"Genitiboa *-ae*. Femeninoak gehienbat, baina lanbide eta jatorri batzuk maskulinoak dira: *poeta*, *nauta*, *agricola*.", es:"Genitivo *-ae*. Casi todos femeninos, pero algunos oficios y gentilicios son masculinos: *poeta*, *nauta*, *agricola*.", fr:"Génitif *-ae*. Presque tous féminins, mais certains noms de métier ou d’origine sont masculins : *poeta*, *nauta*, *agricola*.", ar:"Genitivus ‎*-ae*. أغلبها مؤنثة، لكن بعض أسماء المهن مذكّرة: *poeta*، *nauta*، *agricola*."},
  {eu:"Hiru bukaerako izenondoen femeninoa: *magnus, magn**a**, magnum*.", es:"El femenino de los adjetivos de tres terminaciones: *magnus, magn**a**, magnum*.", fr:"Le féminin des adjectifs à trois terminaisons : *magnus, magn**a**, magnum*.", ar:"صيغة المؤنث في الصفات ذات النهايات الثلاث: *magnus, magn**a**, magnum*."},
  {eu:"Lokatiboa *-ae* (non?), hiri-izenekin bakarrik: *Romae* = Erroman.", es:"Locativo *-ae* (¿dónde?), solo con nombres de ciudad: *Romae* = en Roma.", fr:"Locatif *-ae* (où ?), seulement avec des noms de villes : *Romae* = à Rome.", ar:"حالة المكان ‎*-ae* (أين؟) مع أسماء المدن فقط: *Romae* = في روما."}]},
 {n:"2", c:"c-sky", li:[
  {eu:"Genitiboa *-i*. Maskulinoak (*-us*, *-er*) eta neutroak (*-um*). Talde txiki bat *-er*-n amaitzen da: *puer, pueri*; *ager, agri*; *vir, viri*.", es:"Genitivo *-i*. Masculinos (*-us*, *-er*) y neutros (*-um*). Un grupo pequeño termina en *-er*: *puer, pueri*; *ager, agri*; *vir, viri*.", fr:"Génitif *-i*. Masculins (*-us*, *-er*) et neutres (*-um*). Un petit groupe se termine en *-er* : *puer, pueri* ; *ager, agri* ; *vir, viri*.", ar:"Genitivus ‎*-i*. مذكّرة (*-us*، *-er*) ومحايدة (*-um*). مجموعة صغيرة تنتهي بـ *-er*: *puer, pueri*؛ *ager, agri*؛ *vir, viri*."},
  {eu:"Hiru bukaerako izenondoen maskulinoa eta neutroa: *magn**us**, magna, magn**um***.", es:"El masculino y el neutro de los adjetivos de tres terminaciones: *magn**us**, magna, magn**um***.", fr:"Le masculin et le neutre des adjectifs à trois terminaisons : *magn**us**, magna, magn**um***.", ar:"صيغتا المذكّر والمحايد في الصفات ذات النهايات الثلاث: *magn**us**, magna, magn**um***."},
  {eu:"Herri-izenak pluralean: *Galli*, *Germani*.", es:"Los gentilicios suelen ir en plural: *Galli*, *Germani*.", fr:"Les noms de peuples vont au pluriel : *Galli*, *Germani*.", ar:"أسماء الشعوب تأتي بصيغة الجمع: *Galli*، *Germani*."}]},
 {n:"3", c:"c-mint", li:[
  {eu:"Genitiboa *-is*. Hiru generoak. Nominatiboa ezin da asmatu: ikasi hiztegiko bi formak (*rex, regis*; *tempus, temporis*).", es:"Genitivo *-is*. Los tres géneros. El nominativo no se puede adivinar: aprende las dos formas del diccionario (*rex, regis*; *tempus, temporis*).", fr:"Génitif *-is*. Les trois genres. Le nominatif ne se devine pas : apprends les deux formes du dictionnaire (*rex, regis* ; *tempus, temporis*).", ar:"Genitivus ‎*-is*. الأجناس الثلاثة. لا يمكن تخمين صيغة الرفع: احفظ صيغتي المعجم (*rex, regis*؛ *tempus, temporis*)."},
  {eu:"**Inparisilaboak** (silaba-kopuru desberdina nominatiboan eta genitiboan: *rex* / *re-gis*) → genitibo plurala *-um*. **Parisilaboak** (kopuru bera: *ci-vis* / *ci-vis*) → *-ium*.", es:"**Imparisílabos** (distinto número de sílabas en nominativo y genitivo: *rex* / *re-gis*) → genitivo plural *-um*. **Parisílabos** (mismo número: *ci-vis* / *ci-vis*) → *-ium*.", fr:"**Imparisyllabiques** (nombre de syllabes différent au nominatif et au génitif : *rex* / *re-gis*) → génitif pluriel *-um*. **Parisyllabiques** (même nombre : *ci-vis* / *ci-vis*) → *-ium*.", ar:"**غير متساوية المقاطع** (عدد مقاطع مختلف بين الصيغتين: *rex* / *re-gis*) ← جمع Genitivus ‏*-um*. **متساوية المقاطع** (العدد نفسه: *ci-vis* / *ci-vis*) ← *-ium*."},
  {eu:"Mistoak: *mons, montis*; *pars, partis*; *dens, dentis* inparisilaboak dirudite, baina pluralean *-ium* hartzen dute.", es:"Mixtos: *mons, montis*; *pars, partis*; *dens, dentis* parecen imparisílabos, pero en plural toman *-ium*.", fr:"Mixtes : *mons, montis* ; *pars, partis* ; *dens, dentis* semblent imparisyllabiques, mais prennent *-ium* au pluriel.", ar:"المختلطة: *mons, montis*؛ *pars, partis*؛ *dens, dentis* تبدو غير متساوية المقاطع، لكنها تأخذ *-ium* في الجمع."},
  {eu:"Bi bukaerako izenondoak (*fortis, forte*) eta bukaera bakarrekoak (*prudens*) parisilaboen eredukoak dira. Irregularrak: *Iuppiter, Iovis*; *iter, itineris*; *vis*.", es:"Los adjetivos de dos terminaciones (*fortis, forte*) y de una (*prudens*) siguen el modelo parisílabo. Irregulares: *Iuppiter, Iovis*; *iter, itineris*; *vis*.", fr:"Les adjectifs à deux terminaisons (*fortis, forte*) et à une (*prudens*) suivent le modèle parisyllabique. Irréguliers : *Iuppiter, Iovis* ; *iter, itineris* ; *vis*.", ar:"الصفات ذات النهايتين (*fortis, forte*) وذات النهاية الواحدة (*prudens*) تتبع نموذج المتساوية المقاطع. ومن الشواذ: *Iuppiter, Iovis*؛ *iter, itineris*؛ *vis*."}]},
 {n:"4", c:"c-lav", li:[
  {eu:"Genitiboa *-us*. Kontuz: *manus* (4.) eta *dominus* (2.) berdin hasten dira, baina genitiboak bereizten ditu (*manus* / *domini*).", es:"Genitivo *-us*. Cuidado: *manus* (4.ª) y *dominus* (2.ª) se parecen en nominativo, pero el genitivo las distingue (*manus* / *domini*).", fr:"Génitif *-us*. Attention : *manus* (4e) et *dominus* (2e) se ressemblent au nominatif, mais le génitif les distingue (*manus* / *domini*).", ar:"Genitivus ‎*-us*. انتبه: *manus* (الرابع) و*dominus* (الثاني) متشابهتان في الرفع، لكن Genitivus يميّز بينهما (*manus* / *domini*)."},
  {eu:"Hitz ugari aditzetatik dator: *exercitus* (armada), *motus* (mugimendua), *senatus*.", es:"Muchas palabras vienen de verbos: *exercitus* (ejército), *motus* (movimiento), *senatus*.", fr:"Beaucoup de mots viennent de verbes : *exercitus* (armée), *motus* (mouvement), *senatus*.", ar:"كثير من الكلمات مشتقّ من أفعال: *exercitus* (الجيش)، *motus* (الحركة)، *senatus*."}]},
 {n:"5", c:"c-butter", li:[
  {eu:"Genitiboa *-ei*. Izen gutxi, baina oso erabiliak: *dies*, *res*, *spes*, *fides*.", es:"Genitivo *-ei*. Pocos sustantivos, pero muy usados: *dies*, *res*, *spes*, *fides*.", fr:"Génitif *-ei*. Peu de noms, mais très fréquents : *dies*, *res*, *spes*, *fides*.", ar:"Genitivus ‎*-ei*. أسماء قليلة لكنها شائعة جدًا: *dies*، *res*، *spes*، *fides*."},
  {eu:"*res publica* («gauza publikoa») → errepublika, república, république.", es:"*res publica* («la cosa pública») → república.", fr:"*res publica* (« la chose publique ») → république.", ar:"*res publica* («الشأن العام») ← الجمهورية (republic)."}]}
],
tip:{
 eu:"<h3>Hiru arau beti betetzen direnak</h3><ul><li>**Neutroak**: nominatiboa = bokatiboa = akusatiboa, eta pluralean *-a* amaiera (*templa*, *corpora*, *maria*, *cornua*).</li><li>**Datiboa eta ablatiboa pluralean** beti berdinak dira (*rosis*, *dominis*, *regibus*, *manibus*, *rebus*).</li><li>**Bokatiboa** nominatiboaren berdina da, 2. deklinabideko *-us* izenetan izan ezik (*domine*, *Marce*).</li></ul>",
 es:"<h3>Tres reglas que siempre se cumplen</h3><ul><li>**Neutros**: nominativo = vocativo = acusativo, y en plural terminan en *-a* (*templa*, *corpora*, *maria*, *cornua*).</li><li>**Dativo y ablativo plural** son siempre iguales (*rosis*, *dominis*, *regibus*, *manibus*, *rebus*).</li><li>**El vocativo** es igual al nominativo, salvo en los sustantivos en *-us* de la 2.ª (*domine*, *Marce*).</li></ul>",
 fr:"<h3>Trois règles toujours vraies</h3><ul><li>**Neutres** : nominatif = vocatif = accusatif, et au pluriel ils se terminent en *-a* (*templa*, *corpora*, *maria*, *cornua*).</li><li>**Le datif et l’ablatif pluriels** sont toujours identiques (*rosis*, *dominis*, *regibus*, *manibus*, *rebus*).</li><li>**Le vocatif** est identique au nominatif, sauf pour les noms en *-us* de la 2e (*domine*, *Marce*).</li></ul>",
 ar:"<h3>ثلاث قواعد صحيحة دائمًا</h3><ul><li>**الأسماء المحايدة**: Nominativus = Vocativus = Accusativus، وتنتهي في الجمع بـ *-a* (*templa*، *corpora*، *maria*، *cornua*).</li><li>**Dativus وAblativus في الجمع** متطابقان دائمًا (*rosis*، *dominis*، *regibus*، *manibus*، *rebus*).</li><li>**Vocativus** مثل Nominativus، إلا في أسماء التصريف الثاني المنتهية بـ *-us* (*domine*، *Marce*).</li></ul>"},
bridge:{
 eu:"<h3>Hitz bizidunak</h3><p>Deklinabide guztiek utzi dute arrastoa gure hizkuntzetan: *rosa* → arrosa · *templum* → tenplua · *rex, regis* → errege · *corpus, corporis* → gorputz, korporazio · *mare* → marinel · *manus* → manual, manikura · *dies* → dieta, diario · *res publica* → errepublika. Ikusten duzu? Askotan **akusatibotik** edo **genitiboaren errotik** datoz, ez nominatibotik: *regem* → errege, *corpor-* → korporazioa.</p>",
 es:"<h3>Palabras vivas</h3><p>Todas las declinaciones han dejado huella en nuestras lenguas: *rosa* → rosa · *templum* → templo · *rex, regis* → rey, regio · *corpus, corporis* → cuerpo, corporal · *mare* → mar, marino · *manus* → mano, manual · *dies* → día, diario · *res publica* → república. ¿Lo ves? A menudo vienen del **acusativo** o de la **raíz del genitivo**, no del nominativo: *regem* → rey, *corpor-* → corporal.</p>",
 fr:"<h3>Des mots vivants</h3><p>Toutes les déclinaisons ont laissé des traces dans nos langues : *rosa* → rose · *templum* → temple · *rex, regis* → roi, royal · *corpus, corporis* → corps, corporel · *mare* → mer, marin · *manus* → main, manuel · *dies* → midi, quotidien · *res publica* → république. Tu vois ? Souvent, les mots viennent de l’**accusatif** ou du **radical du génitif**, pas du nominatif : *corpor-* → corporel.</p>",
 ar:"<h3>كلمات حيّة</h3><p>تركت التصريفات كلها أثرًا في اللغات الأوروبية: *rosa* → rose · *templum* → temple · *rex, regis* → regal · *corpus, corporis* → corporal · *mare* → marine · *manus* → manual · *dies* → diario · *res publica* → république (الجمهورية). لاحظ أنّ الكلمات تأتي غالبًا من **جذر Genitivus**، لا من الصيغة الأولى: *corpor-* → corporal. وفي العربية نفسها كلمات من أصل لاتيني، مثل «قصر» من *castrum* و«صراط» من *strata*.</p>"},
self:{
 h:{eu:"Autoebaluazioa: badakit…", es:"Autoevaluación: sé…", fr:"Autoévaluation : je sais…", ar:"تقييم ذاتي: أستطيع أن…"},
 items:[
  {eu:"…hiztegiko sarrera bat ikusita, zein deklinabidetakoa den esaten (genitiboagatik).", es:"…decir de qué declinación es un sustantivo mirando su entrada de diccionario (por el genitivo).", fr:"…dire à quelle déclinaison appartient un nom d’après son entrée de dictionnaire (grâce au génitif).", ar:"…أحدّد تصريف الاسم من مدخله في المعجم (بواسطة Genitivus)."},
  {eu:"…izen baten forma bat aurkitzen, kasua eta zenbakia emanda.", es:"…encontrar una forma de un sustantivo dados el caso y el número.", fr:"…trouver une forme d’un nom à partir du cas et du nombre.", ar:"…أجد صيغة الاسم إذا عُرفت الحالة والعدد."},
  {eu:"…testu batean aurkitutako forma batetik hiztegiko sarrerara iristen.", es:"…llegar desde una forma encontrada en un texto hasta su entrada en el diccionario.", fr:"…remonter d’une forme trouvée dans un texte à son entrée de dictionnaire.", ar:"…أنتقل من صيغة وجدتها في نصّ إلى مدخلها في المعجم."},
  {eu:"…neutroen araua eta datibo-ablatibo pluralen araua azaltzen.", es:"…explicar la regla de los neutros y la del dativo-ablativo plural.", fr:"…expliquer la règle des neutres et celle du datif-ablatif pluriel.", ar:"…أشرح قاعدة الأسماء المحايدة وقاعدة Dativus وAblativus في الجمع."}]
},
/* ARIKETAK */
pT:{eu:"Praktika: deklinabideak", es:"Práctica: las declinaciones", fr:"Pratique : les déclinaisons", ar:"تمارين: التصريفات"},
d1T:{eu:"1. Zein deklinabidetakoa da?", es:"1. ¿De qué declinación es?", fr:"1. De quelle déclinaison ?", ar:"1. من أيّ تصريف؟"},
d1D:{eu:"Begiratu hiztegiko sarrerari, batez ere genitiboari.", es:"Mira la entrada de diccionario, sobre todo el genitivo.", fr:"Observe l’entrée du dictionnaire, surtout le génitif.", ar:"انظر إلى مدخل المعجم، ولا سيّما صيغة Genitivus."},
d2T:{eu:"2. Aurkitu forma", es:"2. Encuentra la forma", fr:"2. Trouve la forme", ar:"2. جِد الصيغة"},
d2D:{eu:"Aukeratu eskatutako kasuko eta zenbakiko forma (zure ikasgelako ariketa-zerrendetako izenak dira).", es:"Elige la forma del caso y número pedidos (son sustantivos de tus listas de ejercicios de clase).", fr:"Choisis la forme au cas et au nombre demandés (noms tirés des listes d’exercices de la classe).", ar:"اختر الصيغة في الحالة والعدد المطلوبين."},
d3T:{eu:"3. Hiztegi-detektibea", es:"3. Detective del diccionario", fr:"3. Détective du dictionnaire", ar:"3. محقّق المعجم"},
d3D:{eu:"Forma hauek testu batean aurkitu dituzu. Zein da hiztegian bilatu behar duzun sarrera?", es:"Has encontrado estas formas en un texto. ¿Qué entrada tienes que buscar en el diccionario?", fr:"Tu as trouvé ces formes dans un texte. Quelle entrée dois-tu chercher dans le dictionnaire ?", ar:"وجدت هذه الصيغ في نصّ. ما المدخل الذي يجب أن تبحث عنه في المعجم؟"},
d4T:{eu:"4. Testu errealak: Zizeron historiaz", es:"4. Texto real: Cicerón sobre la historia", fr:"4. Texte authentique : Cicéron sur l’histoire", ar:"4. نصّ أصلي: شيشرون عن التاريخ"},
d4D:{eu:"Esaldi ospetsu hau Zizeronen *De oratore* (II, 36) lanekoa da.", es:"Esta frase célebre es de Cicerón, *De oratore* (II, 36).", fr:"Cette phrase célèbre est de Cicéron, *De oratore* (II, 36).", ar:"هذه العبارة الشهيرة لشيشرون في كتاب *De oratore* (II، 36)."},
text:"Historia vero testis temporum, lux veritatis, vita memoriae, magistra vitae, nuntia vetustatis.",
prompt:{
 eu:"<p>(a) Aurkitu esaldiko **hamar izenak** eta esan bakoitzaren deklinabidea eta kasua. (b) Ikusten duzun egitura errepikatzen da: deskribatu. (c) Itzuli esaldia. (d) Zure ustez, «historia bizitzaren irakaslea» al da? Arrazoitu bi lerrotan.</p>",
 es:"<p>(a) Localiza los **diez sustantivos** de la frase e indica la declinación y el caso de cada uno. (b) Hay una estructura que se repite: descríbela. (c) Traduce la frase. (d) ¿Crees que «la historia es maestra de la vida»? Razónalo en dos líneas.</p>",
 fr:"<p>(a) Repère les **dix noms** de la phrase et indique pour chacun la déclinaison et le cas. (b) Une structure se répète : décris-la. (c) Traduis la phrase. (d) Penses-tu que « l’histoire est maîtresse de vie » ? Justifie en deux lignes.</p>",
 ar:"<p>(أ) حدّد **الأسماء العشرة** في الجملة واذكر تصريف كلّ منها وحالته. (ب) هناك بنية تتكرّر: صِفها. (ج) ترجم الجملة. (د) هل تعتقد أنّ «التاريخ معلّم الحياة»؟ علّل في سطرين.</p>"},
model:{
 eu:"<ul><li>Nominatiboak (*historia* subjektua da eta besteak haren atributuak): *historia*, *lux* (3.), *vita*, *magistra*, *nuntia* (1.), *testis* (3.).</li><li>Genitiboak: *temporum* (3., pl.), *veritatis* (3., sg.), *memoriae* (1., sg.), *vitae* (1., sg.), *vetustatis* (3., sg.).</li><li>Egitura: **nominatiboa + genitiboa** bost aldiz (*testis temporum*, *lux veritatis*…).</li><li>Itzulpena: «Historia, ordea, garaien lekukoa da, egiaren argia, oroimenaren bizia, bizitzaren irakaslea, antzinatearen mezularia».</li></ul>",
 es:"<ul><li>Nominativos (*historia* es el sujeto y los demás, atributos): *historia*, *lux* (3.ª), *vita*, *magistra*, *nuntia* (1.ª), *testis* (3.ª).</li><li>Genitivos: *temporum* (3.ª, pl.), *veritatis* (3.ª, sg.), *memoriae* (1.ª, sg.), *vitae* (1.ª, sg.), *vetustatis* (3.ª, sg.).</li><li>Estructura: **nominativo + genitivo**, cinco veces (*testis temporum*, *lux veritatis*…).</li><li>Traducción: «La historia, en verdad, es testigo de los tiempos, luz de la verdad, vida de la memoria, maestra de la vida, mensajera de la antigüedad».</li></ul>",
 fr:"<ul><li>Nominatifs (*historia* est le sujet, les autres sont attributs) : *historia*, *lux* (3e), *vita*, *magistra*, *nuntia* (1re), *testis* (3e).</li><li>Génitifs : *temporum* (3e, plur.), *veritatis* (3e, sing.), *memoriae* (1re, sing.), *vitae* (1re, sing.), *vetustatis* (3e, sing.).</li><li>Structure : **nominatif + génitif**, cinq fois (*testis temporum*, *lux veritatis*…).</li><li>Traduction : « L’histoire, en vérité, est le témoin des temps, la lumière de la vérité, la vie de la mémoire, la maîtresse de la vie, la messagère du passé. »</li></ul>",
 ar:"<ul><li>المرفوعات (*historia* هو المبتدأ والبقية أخبار): *historia*، *lux* (الثالث)، *vita*، *magistra*، *nuntia* (الأول)، *testis* (الثالث).</li><li>المضاف إليه (Genitivus): *temporum* (الثالث، جمع)، *veritatis* (الثالث، مفرد)، *memoriae* (الأول، مفرد)، *vitae* (الأول، مفرد)، *vetustatis* (الثالث، مفرد).</li><li>البنية: **مضاف + مضاف إليه** خمس مرات (*testis temporum*، *lux veritatis*…)، تمامًا كالإضافة في العربية: «شاهدُ العصورِ».</li><li>الترجمة: «التاريخ حقًّا شاهدُ العصور، ونورُ الحقيقة، وحياةُ الذاكرة، ومعلّمُ الحياة، ورسولُ القِدَم».</li></ul>"},
crit:[
 {eu:"Hamar izenak aurkitu ditut.", es:"He localizado los diez sustantivos.", fr:"J’ai repéré les dix noms.", ar:"حدّدت الأسماء العشرة."},
 {eu:"Bakoitzari deklinabidea eta kasua jarri dizkiot, genitiboa erabiliz.", es:"He indicado la declinación y el caso de cada uno usando el genitivo.", fr:"J’ai indiqué la déclinaison et le cas de chacun grâce au génitif.", ar:"ذكرت تصريف كلّ اسم وحالته مستعينًا بـ Genitivus."},
 {eu:"Errepikatzen den egitura deskribatu dut.", es:"He descrito la estructura que se repite.", fr:"J’ai décrit la structure qui se répète.", ar:"وصفت البنية المتكرّرة."},
 {eu:"Nire iritzia arrazoi batekin eman dut.", es:"He dado mi opinión con un argumento.", fr:"J’ai donné mon avis avec un argument.", ar:"قدّمت رأيي مع حجّة."}]
};

/* Deklinabideen ariketak (motor bera: a = aukera zuzenaren zenbakia) */
LATINA.ariketak.d1 = [
 ["nauta, nautae (m)",0,{eu:"Genitiboa *-ae*. Maskulinoa izan arren, talde berekoa da (*poeta*, *agricola*).",es:"Genitivo *-ae*. Aunque sea masculino, pertenece al mismo grupo que *poeta* o *agricola*.",fr:"Génitif *-ae*. Bien que masculin, il appartient au même groupe que *poeta* ou *agricola*.",ar:"Genitivus ‎*-ae*. رغم أنه مذكّر فهو من مجموعة *poeta* و*agricola*."}],
 ["templum, templi (n)",1,{eu:"Genitiboa *-i*, eta neutroa *-um*-n.",es:"Genitivo *-i*, neutro en *-um*.",fr:"Génitif *-i*, neutre en *-um*.",ar:"Genitivus ‎*-i*، ومحايد ينتهي بـ *-um*."}],
 ["civis, civis (m)",2,{eu:"Genitiboa *-is*.",es:"Genitivo *-is*.",fr:"Génitif *-is*.",ar:"Genitivus ‎*-is*."}],
 ["exercitus, exercitus (m)",3,{eu:"Nominatiboa *dominus* bezalakoa da… baina begiratu genitiboa: *-us*, ez *-i*.",es:"El nominativo se parece a *dominus*… pero mira el genitivo: *-us*, no *-i*.",fr:"Le nominatif ressemble à *dominus*… mais regarde le génitif : *-us*, pas *-i*.",ar:"صيغة الرفع تشبه *dominus*… لكن انظر إلى Genitivus: ‏*-us* وليس *-i*."}],
 ["res, rei (f)",4,{eu:"Genitiboa *-ei*.",es:"Genitivo *-ei*.",fr:"Génitif *-ei*.",ar:"Genitivus ‎*-ei*."}],
 ["ager, agri (m)",1,{eu:"*-er* amaiera nahasgarria da, baina genitiboa *-i* da.",es:"La terminación *-er* despista, pero el genitivo es *-i*.",fr:"La terminaison *-er* trompe, mais le génitif est en *-i*.",ar:"النهاية *-er* مضلِّلة، لكن Genitivus ينتهي بـ *-i*."}],
 ["tempus, temporis (n)",2,{eu:"*-us* amaiera du, baina genitiboa *-is* da: inparisilaboa.",es:"Termina en *-us*, pero su genitivo es *-is*: imparisílabo.",fr:"Il se termine en *-us*, mais son génitif est en *-is* : imparisyllabique.",ar:"ينتهي بـ *-us*، لكن Genitivus ينتهي بـ *-is*."}],
 ["dies, diei (m)",4,{eu:"Genitiboa *-ei*: talde txikiena.",es:"Genitivo *-ei*: el grupo más pequeño.",fr:"Génitif *-ei* : le plus petit groupe.",ar:"Genitivus ‎*-ei*: أصغر مجموعة."}],
 ["cornu, cornus (n)",3,{eu:"Neutroa *-u*-n eta genitiboa *-us*.",es:"Neutro en *-u* y genitivo *-us*.",fr:"Neutre en *-u* et génitif en *-us*.",ar:"محايد ينتهي بـ *-u*، وGenitivus ‏*-us*."}],
 ["Minerva, Minervae (f)",0,{eu:"Genitiboa *-ae*.",es:"Genitivo *-ae*.",fr:"Génitif *-ae*.",ar:"Genitivus ‎*-ae*."}]
].map(([s,a,h]) => ({s, a, h, o:["1","2","3","4","5"], tr:{eu:(a+1)+". deklinabidea",es:(a+1)+".ª declinación",fr:(a+1)+(a?"e":"re")+" déclinaison",ar:"التصريف "+["الأول","الثاني","الثالث","الرابع","الخامس"][a]}}));

const CN = {
 gs:{eu:"genitibo singularra",es:"genitivo singular",fr:"génitif singulier",ar:"Genitivus مفرد"},
 gp:{eu:"genitibo plurala",es:"genitivo plural",fr:"génitif pluriel",ar:"Genitivus جمع"},
 np:{eu:"nominatibo plurala",es:"nominativo plural",fr:"nominatif pluriel",ar:"Nominativus جمع"},
 as:{eu:"akusatibo singularra",es:"acusativo singular",fr:"accusatif singulier",ar:"Accusativus مفرد"},
 ap:{eu:"akusatibo plurala",es:"acusativo plural",fr:"accusatif pluriel",ar:"Accusativus جمع"},
 dp:{eu:"datibo plurala",es:"dativo plural",fr:"datif pluriel",ar:"Dativus جمع"},
 bs:{eu:"ablatibo singularra",es:"ablativo singular",fr:"ablatif singulier",ar:"Ablativus مفرد"}
};
LATINA.ariketak.d2 = [
 ["rex, regis (m)","gp",["regum","regium","regorum"],0,{eu:"Inparisilaboa da (*rex* / *re-gis*) → *-um*.",es:"Es imparisílabo (*rex* / *re-gis*) → *-um*.",fr:"Imparisyllabique (*rex* / *re-gis*) → *-um*.",ar:"غير متساوي المقاطع (*rex* / *re-gis*) ← *-um*."}],
 ["civis, civis (m)","gp",["civum","civium","civorum"],1,{eu:"Parisilaboa da (*ci-vis* / *ci-vis*) → *-ium*.",es:"Es parisílabo (*ci-vis* / *ci-vis*) → *-ium*.",fr:"Parisyllabique (*ci-vis* / *ci-vis*) → *-ium*.",ar:"متساوي المقاطع (*ci-vis* / *ci-vis*) ← *-ium*."}],
 ["verbum, verbi (n)","np",["verbi","verbos","verba"],2,{eu:"Neutroa da: pluraleko nominatiboa *-a*-n.",es:"Es neutro: nominativo plural en *-a*.",fr:"C’est un neutre : nominatif pluriel en *-a*.",ar:"اسم محايد: الجمع في الرفع ينتهي بـ *-a*."}],
 ["tempus, temporis (n)","as",["tempus","temporem","temporum"],0,{eu:"Neutroetan akusatiboa = nominatiboa.",es:"En los neutros el acusativo es igual al nominativo.",fr:"Pour les neutres, l’accusatif est identique au nominatif.",ar:"في المحايد يكون Accusativus مثل Nominativus."}],
 ["poeta, poetae (m)","ap",["poetos","poetas","poetae"],1,{eu:"Maskulinoa da baina 1. deklinabidekoa: amaierak 1.arenak dira.",es:"Es masculino pero de la 1.ª: usa las terminaciones de la 1.ª.",fr:"Masculin mais de la 1re déclinaison : il en prend les terminaisons.",ar:"مذكّر لكنه من التصريف الأول، فيأخذ نهاياته."}],
 ["manus, manus (f)","dp",["manis","manibus","manuis"],1,{eu:"4. deklinabidean datibo-ablatibo plurala *-ibus* da.",es:"En la 4.ª el dativo-ablativo plural es *-ibus*.",fr:"À la 4e, le datif-ablatif pluriel est *-ibus*.",ar:"في التصريف الرابع ينتهي Dativus/Ablativus الجمع بـ *-ibus*."}],
 ["res, rei (f)","gp",["rerum","reium","rum"],0,{eu:"5. deklinabidea: *-erum*.",es:"5.ª declinación: *-erum*.",fr:"5e déclinaison : *-erum*.",ar:"التصريف الخامس: *-erum*."}],
 ["mare, maris (n)","bs",["mare","mari","maro"],1,{eu:"*-e*-n amaitzen diren neutro parisilaboek ablatiboa *-i*-n egiten dute.",es:"Los neutros parisílabos en *-e* hacen el ablativo en *-i*.",fr:"Les neutres parisyllabiques en *-e* font l’ablatif en *-i*.",ar:"المحايد المتساوي المقاطع المنتهي بـ *-e* يأتي في Ablativus بـ *-i*."}]
].map(([lem,k,o,a,h]) => ({s:lem, cue:CN[k], o, a, h, tr:CN[k], la:1}));

LATINA.ariketak.d3 = [
 ["carmina",["carmen, carminis (n)","carmina, carminae (f)","carminus, carmini (m)"],0,{eu:"*-a* pluraleko neutroa izan daiteke: bilatu *-men, -minis* motako izen bat (3.).",es:"Un *-a* puede ser neutro plural: busca un sustantivo en *-men, -minis* (3.ª).",fr:"Un *-a* peut être un neutre pluriel : cherche un nom en *-men, -minis* (3e).",ar:"قد تكون *-a* جمعًا محايدًا: ابحث عن اسم على وزن *-men, -minis* (الثالث)."},{eu:"neutroa, nom./ak. plurala",es:"neutro, nom./ac. plural",fr:"neutre, nom./acc. pluriel",ar:"محايد، جمع رفع/نصب"}],
 ["veritatem",["veritatus, veritati (m)","veritas, veritatis (f)","veritatem, veritatis (n)"],1,{eu:"*-em* 3. deklinabideko akusatiboa da; nominatiboa ezin da asmatu: *-tas, -tatis*.",es:"*-em* es acusativo de la 3.ª; el nominativo hay que buscarlo: *-tas, -tatis*.",fr:"*-em* est un accusatif de la 3e ; le nominatif est en *-tas, -tatis*.",ar:"*-em* نصب في التصريف الثالث؛ والرفع على وزن *-tas, -tatis*."},{eu:"akusatibo singularra",es:"acusativo singular",fr:"accusatif singulier",ar:"Accusativus مفرد"}],
 ["virorum",["vira, virae (f)","virus, viri (n)","vir, viri (m)"],2,{eu:"*-orum* 2. deklinabideko genitibo plurala da; gogoratu *-er/-ir* taldea.",es:"*-orum* es genitivo plural de la 2.ª; recuerda el grupo en *-er/-ir*.",fr:"*-orum* est un génitif pluriel de la 2e ; pense au groupe en *-er/-ir*.",ar:"*-orum* جمع Genitivus في التصريف الثاني؛ تذكّر مجموعة *-er/-ir*."},{eu:"genitibo plurala",es:"genitivo plural",fr:"génitif pluriel",ar:"Genitivus جمع"}],
 ["matres",["mater, matris (f)","matra, matrae (f)","matres, matrei (f)"],0,{eu:"*-es* 3. deklinabideko plurala izan ohi da (nom./ak.).",es:"*-es* suele ser plural de la 3.ª (nom./ac.).",fr:"*-es* est souvent un pluriel de la 3e (nom./acc.).",ar:"*-es* غالبًا جمع في التصريف الثالث (رفع/نصب)."},{eu:"nominatibo/akusatibo plurala",es:"nominativo/acusativo plural",fr:"nominatif/accusatif pluriel",ar:"جمع رفع/نصب"}],
 ["diebus",["dius, dii (m)","dies, diei (m)","dis, dibis (f)"],1,{eu:"*-ebus* amaiera 5. deklinabidekoa da.",es:"La terminación *-ebus* es de la 5.ª.",fr:"La terminaison *-ebus* est celle de la 5e.",ar:"النهاية *-ebus* من التصريف الخامس."},{eu:"datibo/ablatibo plurala",es:"dativo/ablativo plural",fr:"datif/ablatif pluriel",ar:"جمع Dativus/Ablativus"}]
].map(([s,o,a,h,tr]) => ({s, o, a, h, tr, la:1}));
