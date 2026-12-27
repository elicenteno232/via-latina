/* ORDENATU ETA ITZULI (#ordenatu) · Esaldi bakoitza bi noranzkotan: latinetik (piezak ordenatuta) eta latinera (idatziz).
   Esaldi berriak, webgune honetarako idatziak. Kalkuluak: js/app.js (or…).
   Hitza: "forma|kasua, v, inf, prep, conj, adv|zenbakia|funtzioa|lema (hiztegiko hitza)|kodea (izenek ez dute behar)" — analisia.js-ren kodeak.
   Piezak: "a / b / ~c + okerra@0n / okerra@s"; ~ = edozein tokitan (fr, ar: gainerakoek ordena finkoa dute; eu, es: ordena librea).
   Okerra: hitzaren zenbakia + n zenbakia · k kasua · t denbora · m modua · v boza · p pertsona · w esanahia; s = menpeko perpausa.
   Oraciones nuevas, escritas para esta web. Las nuevas, SIEMPRE AL FINAL: el progreso se guarda por posición. */
(() => {
const S = s => { const p = s.split("¦").map(x => x.trim()); if(p.length !== 4) throw new Error("ordenatu: " + s.slice(0,60)); return {eu:p[0], es:p[1], fr:p[2], ar:p[3]}; };
const LG = ["eu","es","fr","ar"];
/* oinarrizko hiztegian ez daudenak / las que no están en el vocabulario básico */
const X = `
magister, magistri|n m 2|irakaslea¦maestro¦maître¦معلّم
servus, -i|n m 2|esklaboa¦esclavo¦esclave¦عبد
villa, -ae|n f 1|landetxea¦villa, casa de campo¦villa, maison de campagne¦فيلا، بيت ريفي
hortus, -i|n m 2|lorategia¦jardín, huerto¦jardin¦حديقة
canis, canis|n m 3|txakurra¦perro¦chien¦كلب
fabula, -ae|n f 1|istorioa¦historia, cuento¦histoire, récit¦قصّة
longus, -a, -um|a|luzea¦largo¦long¦طويل
narro, -are, -avi, -atum|v 1|kontatu¦contar, narrar¦raconter¦روى
templum, -i|n n 2|tenplua¦templo¦temple¦معبد
forum, -i|n n 2|foroa¦foro¦forum¦فوروم
nauta, -ae|n m 1|marinela¦marinero¦marin¦بحّار
navigo, -are, -avi, -atum|v 1|nabigatu¦navegar¦naviguer¦أبحر
novus, -a, -um|a|berria¦nuevo¦nouveau¦جديد
epistula, -ae|n f 1|gutuna¦carta¦lettre¦رسالة
cras|ad|bihar¦mañana¦demain¦غدًا
Romani, -orum|n m 2|erromatarrak¦los romanos¦les Romains¦الرومان
Galli, -orum|n m 2|galiarrak¦los galos¦les Gaulois¦الغاليّون
pulcher, pulchra, pulchrum|a|ederra¦hermoso¦beau¦جميل
tempestas, tempestatis|n f 3|ekaitza¦tormenta¦tempête¦عاصفة
homo, hominis|n m 3|gizakia, gizona¦hombre, ser humano¦homme, être humain¦إنسان
ignis, ignis|n m 3|sua¦fuego¦feu¦نار
bene|ad|ondo¦bien¦bien¦جيّدًا
timeo, -ere, timui|v 2|beldur izan¦temer¦craindre¦خاف
porto, -are, -avi, -atum|v 1|eraman¦llevar¦porter¦حمل
ambulo, -are, -avi, -atum|v 1|paseatu¦pasear¦se promener¦تنزّه
rosa, -ae|n f 1|arrosa¦rosa¦rose¦وردة
Caesar, Caesaris|n m 3|Zesar¦César¦César¦قيصر
Prometheus, -i|n m 2|Prometeo¦Prometeo¦Prométhée¦بروميثيوس
liber, libri|n m 2|liburua¦libro¦livre¦كتاب
discipulus, -i|n m 2|ikaslea¦alumno¦élève¦تلميذ
ubi|c|-nean; non¦cuando; donde¦quand ; où¦عندما؛ حيث`.trim().split("\n").map(r => { const [la, k, m] = r.split("|"); return {la, k, m:S(m)}; });
const W = LATINA.hz.W.map(x => ({la:x.la, k:x.k.join(" "), m:x.m})), key = la => la.split(/[ ,]/)[0];
const lem = (w, c) => { const x = X.find(y => key(y.la) === w) || W.find(y => key(y.la) === w && (!c || y.k[0] === c)) || W.find(y => key(y.la) === w); if(!x) throw new Error("ordenatu, lema: " + w); return x; };

LATINA.or = {
 title:S("Ordenatu eta itzuli¦Ordena y traduce¦Remets en ordre et traduis¦رتّب وترجم"),
 lead:S("Esaldi bakoitza bi noranzkotan: lehenik latinetik zure hizkuntzara, piezak ordenatuz; gero, zure hizkuntzatik latinera, hitzak zuk idatzita.¦Cada oración, en las dos direcciones: primero del latín a tu lengua, ordenando las piezas; después de tu lengua al latín, escribiendo tú las palabras.¦Chaque phrase dans les deux sens : d’abord du latin vers ta langue, en remettant les pièces en ordre ; ensuite de ta langue vers le latin, en écrivant toi-même les mots.¦كلّ جملة في الاتّجاهين: أوّلًا من اللاتينية إلى لغتك بترتيب القطع، ثم من لغتك إلى اللاتينية بكتابة الكلمات بنفسك."),
 cta:S("Eraiki itzulpena piezaka eta gero idatzi esaldia latinez. Hitz bakoitza zuzentzen da.¦Construye la traducción por piezas y después escribe la frase en latín. Se corrige palabra por palabra.¦Construis la traduction pièce par pièce, puis écris la phrase en latin. Chaque mot est corrigé.¦ابنِ الترجمة قطعةً قطعة، ثم اكتب الجملة باللاتينية. يجري التصحيح كلمةً كلمة."),
 lvH:S("Aukeratu maila¦Elige el nivel¦Choisis le niveau¦اختر المستوى"),
 lvl:[S("1. maila: kasuak¦Nivel 1: los casos¦Niveau 1 : les cas¦المستوى 1: الحالات"), S("2. maila: denborak eta boza¦Nivel 2: tiempos y voz¦Niveau 2 : temps et voix¦المستوى 2: الأزمنة والبناء"), S("3. maila: menpekoak¦Nivel 3: subordinadas¦Niveau 3 : subordonnées¦المستوى 3: الجمل التابعة")],
 nth:S("{n}. esaldia¦Oración {n}¦Phrase {n}¦الجملة {n}"),
 list:S("Mailako esaldiak¦Oraciones del nivel¦Phrases du niveau¦جمل المستوى"),
 dir:S("Noranzkoa¦Dirección¦Sens¦الاتّجاه"),
 a:S("1. Latinetik¦1. Del latín¦1. Du latin¦1. من اللاتينية"),
 b:S("2. Latinera¦2. Al latín¦2. Vers le latin¦2. إلى اللاتينية"),
 pA:S("Sakatu piezak itzulpena osatzeko. Kontuz: pieza batzuk soberan daude.¦Toca las piezas para formar la traducción. Cuidado: sobran algunas.¦Touche les pièces pour former la traduction. Attention : certaines sont en trop.¦انقر القطع لتكوين الترجمة. انتبه: بعض القطع زائدة."),
 pB:S("Idatzi esaldia latinez. Hitzen ordena librea da; maiuskulek eta puntuazioak ez dute axola.¦Escribe la oración en latín. El orden de las palabras es libre; no importan las mayúsculas ni la puntuación.¦Écris la phrase en latin. L’ordre des mots est libre ; majuscules et ponctuation ne comptent pas.¦اكتب الجملة باللاتينية. ترتيب الكلمات حرّ، ولا أهمّية للأحرف الكبيرة ولا لعلامات الترقيم."),
 ans:S("Zure itzulpena¦Tu traducción¦Ta traduction¦ترجمتك"),
 pcs:S("Piezak¦Piezas¦Pièces¦القطع"),
 emp:S("Hemen agertuko dira aukeratutako piezak.¦Aquí aparecerán las piezas que elijas.¦Les pièces choisies apparaîtront ici.¦ستظهر هنا القطع التي تختارها."),
 inp:S("Esaldia latinez¦La oración en latín¦La phrase en latin¦الجملة باللاتينية"),
 chk:S("Zuzendu¦Corregir¦Corriger¦صحّح"),
 clr:S("Ezabatu¦Borrar¦Effacer¦امسح"),
 voc:S("Hitzak¦Vocabulario¦Vocabulaire¦المفردات"),
 see:S("Erakutsi erantzuna¦Ver la solución¦Voir la solution¦عرض الحلّ"),
 sol:S("Erantzuna¦Solución¦Solution¦الحلّ"),
 an:S("Esaldiaren analisia¦Análisis de la oración¦Analyse de la phrase¦تحليل الجملة"),
 toB:S("Orain, latinera¦Ahora, al latín¦Maintenant, vers le latin¦والآن إلى اللاتينية"),
 nx:S("Hurrengo esaldia¦Siguiente oración¦Phrase suivante¦الجملة التالية"),
 bad:S("Begiratu berriro pieza hauek:¦Revisa estas piezas:¦Revois ces pièces :¦راجع هذه القطع:"),
 mis:S("Pieza bat edo gehiago falta da.¦Falta alguna pieza.¦Il manque une ou plusieurs pièces.¦تنقص قطعة أو أكثر."),
 ord:S("Piezak zuzenak dira, baina aldatu ordena.¦Las piezas son correctas, pero cambia el orden.¦Les pièces sont bonnes, mais change l’ordre.¦القطع صحيحة، لكن غيّر ترتيبها."),
 good:S("Zuzen daude:¦Están bien:¦C’est juste :¦صحيح:"),
 form:S("Hitza hori da, baina hemen beste forma bat behar da:¦La palabra es esa, pero aquí hace falta otra forma:¦C’est le bon mot, mais il faut ici une autre forme :¦الكلمة صحيحة، لكن المطلوب هنا صيغة أخرى:"),
 lack:S("Falta da:¦Falta:¦Il manque :¦ينقص:"),
 extra:S("Soberan dago:¦Sobra:¦En trop :¦زائد:"),
 place:S("Hitzak zuzenak dira, baina hauek elkarrekin joan behar dute, ordena honetan hasita:¦Las palabras son correctas, pero estas tienen que ir juntas, empezando por la primera:¦Les mots sont justes, mais ceux-ci doivent rester ensemble, en commençant par le premier :¦الكلمات صحيحة، لكن يجب أن تبقى هذه معًا بدءًا بأولاها:"),
 usual:S("Latinezko ohiko ordena:¦Orden habitual en latín:¦Ordre habituel en latin :¦الترتيب المعتاد باللاتينية:"),
 pr:S("Ordenatu eta itzuli¦Ordena y traduce¦Ordre et traduction¦رتّب وترجم"),
 pA2:S("Itzuli esaldiak.¦Traduce las oraciones.¦Traduis les phrases.¦ترجم الجمل."),
 pB2:S("Idatzi latinez.¦Escribe en latín.¦Écris en latin.¦اكتب باللاتينية.")
};

LATINA.or.it = [
/* ---------- 1. maila / nivel 1 ---------- */
[0,"Puellae|nom|pl|suj|puella; rosas|acc|pl|cd|rosa; magistro|dat|sg|ci|magister; dant|v|pl|v|do|pres ind act 3",
 "neskek / arrosak / irakasleari / ematen dizkiote + neskak@0n / irakaslearen@2k / eman zizkioten@3t",
 "las niñas / dan / rosas / al maestro + la niña@0n / del maestro@2k / daban@3t",
 "les filles / donnent / des roses / ~au maître + la fille@0n / du maître@2k / donnaient@3t",
 "تعطي / البنات / ورودًا / ~للمعلّم + البنت@0n / المعلّمُ@2k / أعطت@3t"],
[0,"Servus|nom|sg|suj|servus; aquam|acc|sg|cd|aqua; in|prep|-|nx|in|p acc; villam|acc|sg|cc|villa; portat|v|sg|v|porto|pres ind act 3",
 "esklaboak / ura / landetxera / eramaten du + esklaboek@0n / landetxean@3k / eraman zuen@4t",
 "el esclavo / lleva / agua / a la villa + los esclavos@0n / en la villa@3k / llevó@4t",
 "l’esclave / porte / de l’eau / ~à la villa + les esclaves@0n / de la villa@3k / porta@4t",
 "يحمل / العبد / الماء / ~إلى الفيلا + العبيد@0n / في الفيلا@3k / حمل@4t"],
[0,"Amici|nom|pl|suj|amicus; in|prep|-|nx|in|p abl; horto|abl|sg|cc|hortus; ambulant|v|pl|v|ambulo|pres ind act 3",
 "lagunak / lorategian / paseatzen dira + laguna@0n / lorategira@2k / paseatuko dira@3t",
 "los amigos / pasean / por el jardín + el amigo@0n / hacia el jardín@2k / pasearán@3t",
 "les amis / se promènent / ~dans le jardin + l’ami@0n / vers le jardin@2k / se promèneront@3t",
 "يتنزّه / الأصدقاء / ~في الحديقة + الصديق@0n / إلى الحديقة@2k / سيتنزّه@3t"],
[0,"Canem|acc|sg|cd|canis; pueri|nom|pl|suj|puer; timent|v|pl|v|timeo|pres ind act 3",
 "haurrak / txakurraren / beldur dira + txakurrak@0k / haurren@1k / beldur ziren@2t",
 "los niños / temen / al perro + el perro@0k / a los niños@1k / temían@2t",
 "les enfants / craignent / le chien + les chiens@0n / l’enfant@1n / craignaient@2t",
 "يخاف / الأطفال / ~من الكلب + الكلبُ@0k / الطفل@1n / خاف@2t"],
[0,"Domini|gen|sg|cn|dominus; filia|nom|sg|suj|filia; servos|acc|pl|cd|servus; vocat|v|sg|v|voco|pres ind act 3",
 "jaunaren alabak / esklaboei / deitzen die + alabaren jaunak@0k / esklaboari@2n / deitu zien@3t",
 "la hija del señor / llama / a los esclavos + el señor de la hija@0k / al esclavo@2n / llamaba@3t",
 "la fille du maître / appelle / les esclaves + le maître de la fille@0k / l’esclave@2n / appelait@3t",
 "تنادي / ابنة السيّد / العبيد + سيّد الابنة@0k / العبد@2n / نادت@3t"],
[0,"Mater|nom|sg|suj|mater; filiis|dat|pl|ci|filius; fabulam|acc|sg|cd|fabula; longam|acc|sg|ady|longus|a f; narrat|v|sg|v|narro|pres ind act 3",
 "amak / semeei / istorio luze bat / kontatzen die + semeek@1k / istorio luze batzuk@2n / kontatu zien@4t",
 "la madre / cuenta / una historia larga / a sus hijos + sus hijos@1k / unas historias largas@2n / contó@4t",
 "la mère / raconte / une longue histoire / ~à ses fils + ses fils@1k / de longues histoires@2n / racontait@4t",
 "تروي / الأمّ / قصّة طويلة / ~لأبنائها + أبناؤها@1k / قصصًا طويلة@2n / روت@4t"],
[0,"Templum|acc|sg|cd|templum; magnum|acc|sg|ady|magnus|a n; in|prep|-|nx|in|p abl; foro|abl|sg|cc|forum; videmus|v|pl|v|video|pres ind act 1",
 "tenplu handi bat / foroan / ikusten dugu + forora@3k / ikusten dute@4p / ikusi genuen@4t",
 "vemos / un templo grande / en el foro + hacia el foro@3k / ven@4p / vimos@4t",
 "nous voyons / un grand temple / ~sur le forum + vers le forum@3k / ils voient@4p / nous vîmes@4t",
 "نرى / معبدًا كبيرًا / ~في الفوروم + نحو الفوروم@3k / يرون@4p / رأينا@4t"],
[0,"Milites|nom|pl|suj|miles; gladiis|abl|pl|cc|gladius; oppidum|acc|sg|cd|oppidum; defendunt|v|pl|v|defendo|pres ind act 3",
 "soldaduek / hiria / ezpatekin / defendatzen dute + soldaduak@0n / ezpatak@1k / defendatu zuten@3t",
 "los soldados / defienden / la ciudad / con espadas + el soldado@0n / las espadas@1k / defendieron@3t",
 "les soldats / défendent / la ville / ~avec des épées + le soldat@0n / des épées@1k / défendirent@3t",
 "يدافع / الجنود / ~عن المدينة / ~بالسيوف + الجنديّ@0n / السيوف@1k / دافع@3t"],
[0,"Nautae|nom|pl|suj|nauta; cum|prep|-|nx|cum|p abl; pueris|abl|pl|cc|puer; ad|prep|-|nx|ad|p acc; insulam|acc|sg|cc|insula; navigant|v|pl|v|navigo|pres ind act 3",
 "marinelek / haurrekin / uharterantz / nabigatzen dute + marinelak@0n / haurrak@2k / uhartean@4k",
 "los marineros / navegan / con los niños / hacia la isla + el marinero@0n / los niños@2k / en la isla@4k",
 "les marins / naviguent / ~avec les enfants / ~vers l’île + le marin@0n / les enfants@2k / sur l’île@4k",
 "يبحر / البحّارة / ~مع الأطفال / ~نحو الجزيرة + البحّار@0n / الأطفال@2k / في الجزيرة@4k"],
[0,"Poeta|nom|sg|suj|poeta; regi|dat|sg|ci|rex; librum|acc|sg|cd|liber; novum|acc|sg|ady|novus|a m; mittit|v|sg|v|mitto|pres ind act 3",
 "poetak / erregeari / liburu berri bat / bidaltzen dio + erregearen@1k / liburu berri batzuk@2n / bidaliko dio@4t",
 "el poeta / envía / un libro nuevo / al rey + del rey@1k / unos libros nuevos@2n / enviará@4t",
 "le poète / envoie / un nouveau livre / ~au roi + du roi@1k / de nouveaux livres@2n / enverra@4t",
 "يرسل / الشاعر / كتابًا جديدًا / ~إلى الملك + الملكُ@1k / كتبًا جديدة@2n / سيرسل@4t"],
/* ---------- 2. maila / nivel 2 ---------- */
[1,"Hostes|nom|pl|suj|hostis; urbem|acc|sg|cd|urbs; nostram|acc|sg|ady|noster|a f; oppugnabant|v|pl|v|oppugno|impf ind act 3",
 "etsaiek / gure hiriari / erasotzen zioten + etsaiak@0n / zuen hiriari@2w / erasotzen diote@3t",
 "los enemigos / atacaban / nuestra ciudad + el enemigo@0n / vuestra ciudad@2w / atacan@3t",
 "les ennemis / attaquaient / notre ville + l’ennemi@0n / votre ville@2w / attaquent@3t",
 "كان الأعداء / يهاجمون / مدينتنا + كان العدوّ@0n / مدينتكم@2w / سيهاجمون@3t"],
[1,"Caesar|nom|sg|suj|Caesar; multas|acc|pl|ady|multus|a f; epistulas|acc|pl|cd|epistula; ad|prep|-|nx|ad|p acc; amicos|acc|pl|cc|amicus; misit|v|sg|v|mitto|perf ind act 3",
 "Zesarrek / gutun asko / lagunei / bidali zizkien + gutun bat@2n / lagunari@4n / bidaltzen dizkie@5t",
 "César / envió / muchas cartas / a sus amigos + una carta@2n / a su amigo@4n / envía@5t",
 "César / envoya / beaucoup de lettres / ~à ses amis + une lettre@2n / à son ami@4n / envoie@5t",
 "أرسل / قيصر / رسائل كثيرة / ~إلى أصدقائه + رسالة@2n / إلى صديقه@4n / يرسل@5t"],
[1,"Cras|adv|-|cc|cras|ad; novos|acc|pl|ady|novus|a m; libros|acc|pl|cd|liber; legemus|v|pl|v|lego|fut ind act 1",
 "bihar / liburu berriak / irakurriko ditugu + liburu berri bat@2n / irakurriko dituzte@3p / irakurtzen ditugu@3t",
 "mañana / leeremos / libros nuevos + un libro nuevo@2n / leerán@3p / leemos@3t",
 "~demain / nous lirons / de nouveaux livres + un nouveau livre@2n / ils liront@3p / nous lisons@3t",
 "~غدًا / سنقرأ / كتبًا جديدة + كتابًا جديدًا@2n / سيقرؤون@3p / قرأنا@3t"],
[1,"Oppidum|nom|sg|suj|oppidum; a|prep|-|nx|a|p abl; Romanis|abl|pl|ag|Romani; captum est|v|sg|v|capio|perf ind pas 3",
 "hiria / erromatarrek / hartua izan zen + erromatarrei@2k / hartu zuen@3v / hartua da@3t",
 "la ciudad / fue tomada / por los romanos + a los romanos@2k / tomó@3v / es tomada@3t",
 "la ville / fut prise / ~par les Romains + aux Romains@2k / prit@3v / sera prise@3t",
 "أُخذت / المدينة / ~من قِبَل الرومان + إلى الرومان@2k / أَخذت@3v / ستُؤخذ@3t"],
[1,"Liber|nom|sg|suj|liber; a|prep|-|nx|a|p abl; discipulis|abl|pl|ag|discipulus; legitur|v|sg|v|lego|pres ind pas 3",
 "liburua / ikasleek / irakurria da + ikasle batek@2n / irakurtzen du@3v / irakurria izan zen@3t",
 "el libro / es leído / por los alumnos + por el alumno@2n / lee@3v / fue leído@3t",
 "le livre / est lu / ~par les élèves + par l’élève@2n / lit@3v / fut lu@3t",
 "يُقرأ / الكتاب / ~من قِبَل التلاميذ + من قِبَل التلميذ@2n / يَقرأ@3v / قُرئ@3t"],
[1,"Milites|nom|pl|suj|miles; fortes|nom|pl|ady|fortis|a m; magna|abl|sg|ady|magnus|a f; virtute|abl|sg|cc|virtus; pugnaverunt|v|pl|v|pugno|perf ind act 3",
 "soldadu ausartak / adore handiz / borrokatu ziren + soldadu ausarta@0n / adore handia@3k / borrokatzen dira@4t",
 "los soldados valientes / lucharon / con gran valor + el soldado valiente@0n / un gran valor@3k / luchan@4t",
 "les soldats courageux / combattirent / ~avec un grand courage + le soldat courageux@0n / un grand courage@3k / combattent@4t",
 "قاتل / الجنود الشجعان / ~بشجاعة عظيمة + الجنديّ الشجاع@0n / شجاعةٌ عظيمة@3k / يقاتل@4t"],
[1,"Regis|gen|sg|cn|rex; filia|nom|sg|suj|filia; pulchra|nom|sg|atr|pulcher|a f; erat|v|sg|v|sum|impf ind - 3",
 "erregearen alaba / ederra / zen + alabaren erregea@0k / ederrak@2n / da@3t",
 "la hija del rey / era / hermosa + el rey de la hija@0k / hermosas@2n / es@3t",
 "la fille du roi / était / belle + le roi de la fille@0k / belles@2n / est@3t",
 "كانت / ابنة الملك / جميلة + ملك الابنة@0k / جميلات@2n / ستكون@3t"],
[1,"Post|prep|-|nx|post|p acc; bellum|acc|sg|cc|bellum; nautae|nom|pl|suj|nauta; in|prep|-|nx|in|p acc; patriam|acc|sg|cc|patria; redierunt|v|pl|v|redeo|perf ind act 3",
 "gerraren ondoren / marinelak / aberrira / itzuli ziren + gerraren aurretik@0w / aberrian@4k / itzuliko dira@5t",
 "después de la guerra / los marineros / volvieron / a su patria + antes de la guerra@0w / en su patria@4k / volverán@5t",
 "~après la guerre / les marins / revinrent / ~dans leur patrie + avant la guerre@0w / de leur patrie@4k / reviendront@5t",
 "~بعد الحرب / عاد / البحّارة / ~إلى وطنهم + قبل الحرب@0w / في وطنهم@4k / سيعود@5t"],
[1,"Magna|nom|sg|ady|magnus|a f; tempestas|nom|sg|suj|tempestas; naves|acc|pl|cd|navis; delevit|v|sg|v|deleo|perf ind act 3",
 "ekaitz handi batek / ontziak / suntsitu zituen + ekaitz handi batzuek@1n / ontzia@2n / suntsitzen ditu@3t",
 "una gran tormenta / destruyó / las naves + unas grandes tormentas@1n / la nave@2n / destruye@3t",
 "une grande tempête / détruisit / les navires + de grandes tempêtes@1n / le navire@2n / détruit@3t",
 "دمّرت / عاصفة عظيمة / السفن + عواصف عظيمة@1n / السفينة@2n / تدمّر@3t"],
[1,"Prometheus|nom|sg|suj|Prometheus; ignem|acc|sg|cd|ignis; hominibus|dat|pl|ci|homo; dedit|v|sg|v|do|perf ind act 3",
 "Prometeok / sua / gizakiei / eman zien + gizakiek@2k / gizakiari@2n / ematen die@3t",
 "Prometeo / dio / el fuego / a los hombres + de los hombres@2k / al hombre@2n / da@3t",
 "Prométhée / donna / le feu / ~aux hommes + des hommes@2k / à l’homme@2n / donne@3t",
 "أعطى / بروميثيوس / النار / ~للبشر + البشرُ@2k / للإنسان@2n / يعطي@3t"],
/* ---------- 3. maila / nivel 3 ---------- */
[2,"Puella|nom|sg|suj|puella; quam|acc|sg|cd|qui|pr rel f; vides|v|sg|v|video|pres ind act 2; soror|nom|sg|atr|soror; mea|nom|sg|ady|meus|a f; est|v|sg|v|sum|pres ind - 3",
 "ikusten duzun neska / nire arreba / da + ikusten zaituen neska@1k / ikusi zenuen neska@2t / zure arreba@4w",
 "la niña que ves / es / mi hermana + la niña que te ve@1k / la niña que viste@2t / tu hermana@4w",
 "la fille que tu vois / est / ma sœur + la fille qui te voit@1k / la fille que tu as vue@2t / ta sœur@4w",
 "الفتاة التي تراها / هي / أختي + الفتاة التي تراك@1k / الفتاة التي رأيتها@2t / أختك@4w", "quam vides|rel|adj"],
[2,"Urbe|abl|sg|suj|urbs; capta|abl|sg|v|capio|pt perf f; hostes|nom|pl|suj|hostis; fugerunt|v|pl|v|fugio|perf ind act 3",
 "hiria hartu ondoren, / etsaiek / ihes egin zuten + hiria hartzen ari zirela,@1t / etsaiak@2n / ihes egiten dute@3t",
 "una vez tomada la ciudad, / los enemigos / huyeron + tomando la ciudad,@1t / el enemigo@2n / huyen@3t",
 "~une fois la ville prise, / les ennemis / s’enfuirent + en prenant la ville,@1t / l’ennemi@2n / s’enfuient@3t",
 "~بعد الاستيلاء على المدينة / هرب / الأعداء + أثناء الاستيلاء على المدينة@1t / العدوّ@2n / يهرب@3t", "Urbe capta|abl|adv"],
[2,"Caesare|abl|sg|suj|Caesar; duce|abl|sg|atr|dux; Romani|nom|pl|suj|Romani; vicerunt|v|pl|v|vinco|perf ind act 3",
 "Zesar buruzagi zela, / erromatarrek / irabazi zuten + Zesar buruzagiaren aurka,@s / erromatarrak@2n / irabazten dute@3t",
 "siendo César el jefe, / los romanos / vencieron + contra César, el jefe,@s / el romano@2n / vencen@3t",
 "~César étant le chef, / les Romains / vainquirent + contre César, le chef,@s / le Romain@2n / vainquent@3t",
 "انتصر / الرومان / ~بقيادة قيصر + على القائد قيصر@s / الرومانيّ@2n / ينتصر@3t", "Caesare duce|abl|adv"],
[2,"Legati|nom|pl|suj|legatus; venerunt|v|pl|v|venio|perf ind act 3; ut|conj|-|nx|ut|c; pacem|acc|sg|cd|pax; peterent|v|pl|v|peto|impf subj act 3",
 "mandatariak / bakea eskatzeko / etorri ziren + mandataria@0n / etorriko dira@1t / bakea eskatu zutenean@s",
 "los embajadores / vinieron / para pedir la paz + el embajador@0n / vendrán@1t / cuando pidieron la paz@s",
 "les ambassadeurs / vinrent / ~pour demander la paix + l’ambassadeur@0n / viendront@1t / quand ils demandèrent la paix@s",
 "جاء / السفراء / ~ليطلبوا السلم + السفير@0n / سيأتي@1t / حين طلبوا السلم@s", "ut pacem peterent|utf|adv"],
[2,"Cum|conj|-|nx|cum|c; Caesar|nom|sg|suj|Caesar; venisset|v|sg|v|venio|pqp subj act 3; Galli|nom|pl|suj|Galli; fugerunt|v|pl|v|fugio|perf ind act 3",
 "Zesar iritsi zenean, / galiarrek / ihes egin zuten + Zesarrekin,@s / galiarrak@3n / ihes egingo dute@4t",
 "al llegar César, / los galos / huyeron + con César,@s / el galo@3n / huirán@4t",
 "~quand César fut arrivé, / les Gaulois / s’enfuirent + avec César,@s / le Gaulois@3n / s’enfuiront@4t",
 "~لمّا وصل قيصر / هرب / الغاليّون + مع قيصر@s / الغاليّ@3n / سيهرب@4t", "Cum Caesar venisset|cumt|adv"],
[2,"Magister|nom|sg|suj|magister; dicit|v|sg|v|dico|pres ind act 3; pueros|acc|pl|suj|puer; bene|adv|-|cc|bene|ad; legere|inf|-|v|lego|inf pres",
 "irakasleak / esaten du / haurrek ondo irakurtzen dutela + esan zuen@1t / haurrei ondo irakurtzeko@s / haurrek ondo irakurri zutela@4t",
 "el maestro / dice / que los niños leen bien + dijo@1t / a los niños que lean bien@s / que los niños leyeron bien@4t",
 "le maître / dit / que les enfants lisent bien + dira@1t / aux enfants de bien lire@s / que les enfants ont bien lu@4t",
 "يقول / المعلّم / إنّ الأطفال يقرؤون جيّدًا + قال@1t / للأطفال أن يقرؤوا جيّدًا@s / إنّ الأطفال قرؤوا جيّدًا@4t", "pueros bene legere|inf|cd"],
[2,"Servus|nom|sg|suj|servus; a|prep|-|nx|a|p abl; domino|abl|sg|ag|dominus; vocatus|nom|sg|v|voco|pt perf m; cucurrit|v|sg|v|curro|perf ind act 3",
 "jaunak deitutako / esklaboak / korrika egin zuen + jaunari deitutako@2k / esklaboek@0n / korrika egiten du@4t",
 "el esclavo, / llamado por su señor, / corrió + los esclavos,@0n / llamando a su señor,@3v / corre@4t",
 "l’esclave, / appelé par son maître, / courut + les esclaves,@0n / appelant son maître,@3v / court@4t",
 "ركض / العبد / الذي ناداه سيّده + العبيد@0n / الذي نادى سيّده@3v / يركض@4t", "a domino vocatus|ptc|adj"],
[2,"Milites|nom|pl|suj|miles; urbem|acc|sg|cd|urbs; defendentes|nom|pl|v|defendo|pt pres m; fortiter|adv|-|cc|fortiter|ad; pugnaverunt|v|pl|v|pugno|perf ind act 3",
 "soldaduak / hiria defendatzen zuten bitartean / ausarki / borrokatu ziren + soldadua@0n / hiria defendatu ondoren@2t / borrokatzen dira@4t",
 "los soldados, / mientras defendían la ciudad, / lucharon / con valentía + el soldado,@0n / una vez defendida la ciudad,@2t / luchan@4t",
 "les soldats, / ~tandis qu’ils défendaient la ville, / combattirent / ~courageusement + le soldat,@0n / une fois la ville défendue,@2t / combattent@4t",
 "قاتل / الجنود / ~بشجاعة / ~وهم يدافعون عن المدينة + الجنديّ@0n / بعد أن دافعوا عن المدينة@2t / يقاتل@4t", "urbem defendentes|ptc|adj"],
[2,"Si|conj|-|nx|si|c; vis|v|sg|v|volo|pres ind act 2; pacem|acc|sg|cd|pax; para|v|sg|v|paro|pres imp act 2; bellum|acc|sg|cd|bellum",
 "bakea nahi baduzu, / prestatu / gerra + bakea nahi duzulako,@s / bakea nahi bazenu,@1m / prestatzen duzu@3m",
 "si quieres la paz, / prepara / la guerra + como quieres la paz,@s / si quisieras la paz,@1m / preparas@3m",
 "~si tu veux la paix, / prépare / la guerre + comme tu veux la paix,@s / si tu voulais la paix,@1m / tu prépares@3m",
 "~إذا أردت السلم / فاستعدّ / للحرب + لأنّك تريد السلم@s / لو أردت السلم@1m / فأنت تستعدّ@3m", "Si vis pacem|cond|adv"],
[2,"Ubi|conj|-|nx|ubi|c; signum|acc|sg|cd|signum; vidit|v|sg|v|video|perf ind act 3; miles|nom|sg|suj|miles; statim|adv|-|cc|statim|ad; cucurrit|v|sg|v|curro|perf ind act 3",
 "seinalea ikusi zuenean, / soldaduak / berehala / korrika egin zuen + seinalea ikusi zuen lekuan@s / soldaduek@3n / korrika egingo du@5t",
 "cuando vio la señal, / el soldado / corrió / enseguida + donde vio la señal,@s / los soldados@3n / correrá@5t",
 "~quand il vit le signal, / le soldat / courut / ~aussitôt + là où il vit le signal,@s / les soldats@3n / courra@5t",
 "~حين رأى الإشارة / ركض / الجنديّ / ~على الفور + حيث رأى الإشارة@s / الجنود@3n / سيركض@5t", "Ubi signum vidit|tmp|adv"]
].map(([lv, ws, eu, es, fr, ar, sb]) => {
  const w = ws.split(";").map(x => {
    const [f, form, num, fn, k, cd = ""] = x.trim().split("|"), v = form === "v", d = lem(k, v || /^(inf|pt)/.test(cd) ? "v" : cd[0] === "p" && cd[1] === " " ? "p" : cd === "c" ? "c" : cd ? "" : "n");
    const code = v ? "v " + cd : cd || d.k.replace(/ pl$/, ""), c = code.split(" "), t = c[0];
    if(!cd && t !== "n") throw new Error("ordenatu, kodea: " + x);
    return {f, form, num, fn, lem:d.la, m:d.m, code, gen:t === "n" || t === "a" ? c[1] : t === "pr" || t === "pt" ? c[2] : "-", tense:/^(v|pt|inf)$/.test(t) ? c[1] : "-", mood:t === "v" ? c[2] : t === "pt" ? "ptc" : t === "inf" ? "inf" : "-",
      voice:t === "v" ? c[3] : t === "pt" ? (c[1] === "pres" ? "act" : "pas") : t === "inf" ? "act" : "-", pers:t === "v" ? c[4] : "-"};
  });
  const p = {}; [eu,es,fr,ar].forEach((s,j) => {
    const [g, b] = s.split(" + "), q = g.split(" / ").map(x => x.trim()), l = LG[j];
    p[l] = {ok:q.map(x => x.replace(/^~/, "")), lib:q.map(x => x[0] === "~"), no:b.split(" / ").map(x => { const m = /^(.+)@(\d*)([nktmvpws])$/.exec(x.trim()); if(!m || (m[3] !== "s" && !w[m[2]])) throw new Error("ordenatu, pieza: " + x); return {x:m[1], i:m[2] === "" ? -1 : +m[2], a:m[3]}; })};
  });
  const tr = Object.fromEntries(LG.map(l => { const s = p[l].ok.join(" "); return [l, s[0].toUpperCase() + s.slice(1) + "."]; }));
  const [sf, type, fn] = (sb || "").split("|");
  return {lv, w, p, tr, sub:sb ? [{f:sf, type, fn}] : []};
});
})();
