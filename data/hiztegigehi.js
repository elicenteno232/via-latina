/* HIZTEGIA, 2. ZATIA · Zesarren eta Eutropioren testuetan ageri ziren eta zerrendan falta ziren hitzak + ariketa gehiago (hz1, hz2).
   Lerroen formatua: hiztegia.js. Beti zerrendaren amaieran gehitu: aurrerapena id bidez gordetzen da. */
(() => {
const S = s => { const p = s.split("¦").map(x => x.trim()); if(p.length !== 4) throw new Error("hiztegigehi: " + s.slice(0,60)); return {eu:p[0], es:p[1], fr:p[2], ar:p[3]}; };
const Z = LATINA.hz, W = Z.W, N = {
gerra:`
tribunus, -i|n m 2|tribunoa¦tribuno¦tribun¦تريبون (قائد أو ممثّل الشعب)|tribuna¦tribuno, tribuna¦tribun, tribune
centurio, centurionis|n m 3|zenturioia¦centurión¦centurion¦قائد مئة|zenturioi¦centurión¦centurion
ordo, ordinis|n m 3|lerroa, ilara; ordena¦fila; orden¦rang ; ordre¦صفّ؛ ترتيب|ordena¦orden, ordinal¦ordre, ordinal
cornu, -us|n n 4|adarra; armadaren hegala¦cuerno; ala del ejército¦corne ; aile de l’armée¦قرن؛ جناح الجيش|-¦cuerno, cornamenta¦corne
certamen, certaminis|n n 3|borroka, lehia¦combate, certamen¦combat, concours¦قتال، منافسة|-¦certamen¦-
oppugnatio, oppugnationis|n f 3|erasoa¦ataque, asalto¦attaque, assaut¦هجوم|-¦-¦-
victoria, -ae|n f 1|garaipena¦victoria¦victoire¦نصر|-¦victoria¦victoire
gloria, -ae|n f 1|ospea, loria¦gloria¦gloire¦مجد|loria¦gloria¦gloire
insidiae, -arum|n f 1 pl|segada, tranpa¦emboscada, trampa¦embuscade, piège¦كمين، فخّ|-¦insidia, insidioso¦insidieux
captivus, -i|n m 2|presoa, gatibua¦prisionero, cautivo¦prisonnier, captif¦أسير|gatibu¦cautivo¦captif, chétif
hiberna, -orum|n n 2 pl|neguko kanpalekua¦campamento de invierno¦quartiers d’hiver¦معسكر الشتاء|-¦invierno, hibernar¦hiver, hiberner
lorica, -ae|n f 1|bular-babesa, korazea¦coraza¦cuirasse¦درع الصدر|-¦loriga¦-
praedo, praedonis|n m 3|pirata, lapurra¦pirata, ladrón¦pirate, brigand¦قرصان، لصّ|-¦depredador¦prédateur
supplicium, -ii|n n 2|zigorra, tortura¦suplicio, castigo¦supplice, châtiment¦عذاب، عقوبة|-¦suplicio¦supplice
aquilifer, aquiliferi|n m 2|aquilifera, arranoaren eramailea¦aquilífero, portador del águila¦porte-aigle¦حامل راية النسر|-¦-¦-
evocatus, -i|n m 2|berriz deitutako beteranoa¦veterano reenganchado¦vétéran rengagé¦جندي قديم أُعيد استدعاؤه|-¦evocar¦évoquer
manipularis, -is|n m 3|manipuluko kidea¦compañero de manípulo¦camarade de manipule¦رفيق في السريّة|-¦manípulo¦manipule
comitatus, -us|n m 4|segizioa, eskolta¦escolta, séquito¦escorte, suite¦حاشية، موكب|-¦comitiva¦-
insigne, insignis|n n 3|intsignia, ikurra¦insignia, distintivo¦insigne¦شارة|intsignia¦insignia, enseña¦insigne, enseigne
spolium, -ii|n n 2|gerra-harrapakina¦botín, despojo¦butin, dépouille¦غنيمة|-¦expolio, despojo¦spolier, dépouille`,
jendea:`
dictator, dictatoris|n m 3|diktadorea¦dictador¦dictateur¦دكتاتور|diktadore¦dictador¦dictateur
senator, senatoris|n m 3|senataria¦senador¦sénateur¦عضو مجلس الشيوخ|senatari¦senador¦sénateur
privatus, -i|n m 2|partikularra, herritar arrunta¦particular, ciudadano corriente¦simple particulier¦مواطن عادي|pribatu¦privado¦privé
medicus, -i|n m 2|medikua¦médico¦médecin¦طبيب|mediku¦médico¦médecin
virgo, virginis|n f 3|neska gaztea, birjina¦muchacha, doncella¦jeune fille, vierge¦فتاة، عذراء|birjina¦virgen¦vierge
iuvenis, -is|n m 3|gaztea¦joven¦jeune homme¦شابّ|-¦joven, juvenil¦jeune, juvénile
senior, senioris|n m 3|zaharra, adinekoa¦anciano, mayor¦ancien, vieillard¦شيخ، أكبر سنًّا|-¦señor, senil¦seigneur, senior
senectus, senectutis|n f 3|zahartzaroa¦vejez¦vieillesse¦شيخوخة|-¦senectud¦sénescence
avunculus, -i|n m 2|osaba (amaren anaia)¦tío (hermano de la madre)¦oncle (frère de la mère)¦خال|-¦avuncular¦oncle
posteri, -orum|n m 2 pl|ondorengoak¦descendientes¦descendants¦الذرّية، الأحفاد|-¦posteridad¦postérité
natio, nationis|n f 3|herria, nazioa¦pueblo, nación¦peuple, nation¦شعب، أمّة|nazio¦nación¦nation
cognomen, cognominis|n n 3|ezizena, goitizena¦sobrenombre¦surnom¦لقب|-¦cognomento¦-
potestas, potestatis|n f 3|boterea, agintea¦poder¦pouvoir¦سلطة|-¦potestad¦-
officium, -ii|n n 2|betebeharra¦deber¦devoir¦واجب|ofizio¦oficio, oficina¦office
humanitas, humanitatis|n f 3|gizatasuna; zibilizazioa¦humanidad; civilización¦humanité ; civilisation¦إنسانية؛ حضارة|-¦humanidad¦humanité
honestas, honestatis|n f 3|zintzotasuna¦honradez¦honnêteté¦نزاهة|-¦honestidad¦honnêteté
moderatio, moderationis|n f 3|neurria, moderazioa¦moderación¦modération¦اعتدال|moderazio¦moderación¦modération
laus, laudis|n f 3|laudorioa, goraipamena¦alabanza¦louange¦مديح|laudorio¦laudatorio¦louange
amor, amoris|n m 3|maitasuna¦amor¦amour¦حبّ|amodio¦amor¦amour
gratia, -ae|n f 1|esker ona; mesedea¦agradecimiento; favor¦reconnaissance ; faveur¦امتنان؛ معروف|grazia¦gracia, gratis¦grâce
disciplina, -ae|n f 1|irakaskuntza, diziplina¦enseñanza, disciplina¦enseignement, discipline¦تعليم، انضباط|diziplina¦disciplina¦discipline
opera, -ae|n f 1|lana, ahalegina¦trabajo, esfuerzo¦travail, effort¦عمل، جهد|obra¦obra, operario¦œuvre, opérer
controversia, -ae|n f 1|eztabaida, liskarra¦disputa¦dispute¦نزاع|-¦controversia¦controverse
druides, -um|n m 3 pl|druidak¦druidas¦druides¦الدرويد (كهنة الغال)|druida¦druida¦druide
divus, -i|n m 2|jainkoa, jainkotua¦dios, divinizado¦dieu, divinisé¦إله، مؤلَّه|-¦divo, divino¦divin
civilitas, civilitatis|n f 3|adeitasuna, gizalegea¦afabilidad, cortesía¦affabilité, courtoisie¦دماثة، لطف|-¦civilidad¦civilité
parricidium, -ii|n n 2|senide baten hilketa¦asesinato de un familiar¦meurtre d’un proche¦قتل قريب|-¦parricidio¦parricide
deliciae, -arum|n f 1 pl|gozamena, maitea¦delicia, encanto¦délices¦بهجة|-¦delicia¦délice
consul, consulis|n m 3|kontsula¦cónsul¦consul¦قنصل|kontsul¦cónsul, consulado¦consul, consulat
honor, honoris|n m 3|ohorea, errespetua¦honor, respeto¦honneur, respect¦شرف، احترام|ohore¦honor, honrar¦honneur, honorer
fletus, -us|n m 4|negarra¦llanto¦larmes, pleurs¦بكاء|-¦-¦-`,
mundua:`
fluvius, -ii|n m 2|ibaia¦río¦fleuve¦نهر|-¦fluvial¦fleuve, fluvial
porta, -ae|n f 1|atea¦puerta¦porte¦باب|portale¦puerta, portal¦porte, portail
altitudo, altitudinis|n f 3|sakonera; altuera¦profundidad; altura¦profondeur ; hauteur¦عمق؛ ارتفاع|-¦altitud¦altitude
celeritas, celeritatis|n f 3|azkartasuna¦rapidez¦rapidité¦سرعة|-¦celeridad¦célérité
numerus, -i|n m 2|kopurua, zenbakia¦número, cantidad¦nombre, quantité¦عدد|numeral¦número, numeroso¦nombre, numéro
cursus, -us|n m 4|ibilbidea, lasterketa¦curso, carrera¦cours, course¦مسار، جري|kurtso¦curso¦cours
versus, -us|n m 4|bertso-lerroa¦verso¦vers¦بيت شعر|bertso¦verso¦vers
cultus, -us|n m 4|kultura, bizimodua¦cultura, modo de vida¦culture, mode de vie¦ثقافة، نمط حياة|kultu¦culto, cultura¦culte, culture
aspectus, -us|n m 4|itxura¦aspecto¦aspect¦مظهر|-¦aspecto¦aspect
institutum, -i|n n 2|ohitura, erakundea¦costumbre, institución¦coutume, institution¦عُرف، مؤسّسة|institutu¦instituto¦institut
notitia, -ae|n f 1|ezagutza¦conocimiento, trato¦connaissance¦معرفة|-¦noticia¦notice
necessitas, necessitatis|n f 3|beharra¦necesidad¦nécessité¦ضرورة|-¦necesidad¦nécessité
tributum, -i|n n 2|zerga¦tributo, impuesto¦tribut, impôt¦ضريبة|-¦tributo¦tribut
color, coloris|n m 3|kolorea¦color¦couleur¦لون|kolore¦color¦couleur
os, oris|n n 3|ahoa; aurpegia¦boca; cara¦bouche ; visage¦فم؛ وجه|-¦oral, orificio¦oral, orifice
collum, -i|n n 2|lepoa¦cuello¦cou¦رقبة|-¦cuello, collar¦cou, collier
bracchium, -ii|n n 2|besoa¦brazo¦bras¦ذراع|-¦brazo, braquial¦bras, brachial
unguis, -is|n m 3|azkazala; atzaparra¦uña; garra¦ongle ; griffe¦ظفر؛ مخلب|-¦uña, ungulado¦ongle, ongulé
sudor, sudoris|n m 3|izerdia¦sudor¦sueur¦عرق|-¦sudor¦sueur
pellis, -is|n f 3|larrua, azala¦piel¦peau¦جلد|-¦piel, película¦peau, pellicule
caro, carnis|n f 3|haragia¦carne¦viande, chair¦لحم|-¦carne, carnívoro¦chair, carnivore
lac, lactis|n n 3|esnea¦leche¦lait¦حليب|-¦leche, lácteo¦lait, lacté
venenum, -i|n n 2|pozoia¦veneno¦poison¦سمّ|-¦veneno¦venin
cena, -ae|n f 1|afaria¦cena¦dîner¦عشاء|-¦cena¦cène
ludus, -i|n m 2|jokoa¦juego¦jeu¦لعبة|ludopatia¦lúdico¦ludique
toga, -ae|n f 1|toga¦toga¦toge¦توغا|toga¦toga¦toge
anulus, -i|n m 2|eraztuna¦anillo¦anneau¦خاتم|-¦anillo¦anneau
torques, torquis|n m 3|lepokoa (galiarrena)¦collar (galo)¦torque (collier gaulois)¦طوق غالي|-¦torques¦torque
corvus, -i|n m 2|belea¦cuervo¦corbeau¦غراب|-¦cuervo¦corbeau
elephantus, -i|n m 2|elefantea¦elefante¦éléphant¦فيل|elefante¦elefante¦éléphant
amphitheatrum, -i|n n 2|anfiteatroa¦anfiteatro¦amphithéâtre¦مدرّج|anfiteatro¦anfiteatro¦amphithéâtre
labrum, -i|n n 2|ezpaina¦labio¦lèvre¦شفة|-¦labio, labial¦lèvre, labial
vitrum, -i|n n 2|urdin-belarra (tindagaia); beira¦glasto (tinte azul); vidrio¦guède (teinture bleue) ; verre¦نيلة (صبغة زرقاء)؛ زجاج|-¦vidrio, vítreo¦verre, vitre
navicula, -ae|n f 1|ontzitxoa¦barquita¦petite barque¦زورق صغير|-¦naveta¦nacelle
iugerum, -i|n n 2|iugerum: hektarea-laurden bat¦yugada: un cuarto de hectárea¦jugère : un quart d’hectare¦يوغيروم: ربع هكتار|-¦-¦-
modius, -ii|n m 2|modioa: 9 litro inguru¦modio: unos 9 litros¦boisseau : environ 9 litres¦مكيال من نحو 9 لترات|-¦moyo¦muid
orbis, orbis|n m 3|mundua; zirkulua¦mundo, orbe; círculo¦monde ; cercle¦العالم؛ دائرة|orbita¦orbe, órbita¦orbe, orbite
campus, -i|n m 2|zelaia¦campo, llanura¦champ, plaine¦ساحة، سهل|kanpo¦campo¦champ, camp
miliarium, -ii|n n 2|miliarria; milia¦miliario; milla¦borne milliaire ; mille¦حجر المسافة؛ ميل|miliarri¦miliario¦milliaire`,
izenondoak:`
quattuor|num|lau¦cuatro¦quatre¦أربعة|-¦cuatro¦quatre
septem|num|zazpi¦siete¦sept¦سبعة|-¦siete, septiembre¦sept, septembre
triginta|num|hogeita hamar¦treinta¦trente¦ثلاثون|-¦treinta¦trente
octoginta|num|laurogei¦ochenta¦quatre-vingts¦ثمانون|-¦ochenta¦octogénaire
tertius, -a, -um|num|hirugarrena¦tercero¦troisième¦ثالث|terziario¦tercero, terciario¦tiers, tertiaire
decimus, -a, -um|num|hamargarrena¦décimo¦dixième¦عاشر|dezimal¦diezmo, décimo¦dîme
ambo, -ae, -o|num|biak¦ambos¦tous les deux¦كلاهما|-¦ambos¦ambidextre
superior, -ius|a|goragokoa; aurrekoa¦superior; anterior¦supérieur ; précédent¦أعلى؛ سابق|-¦superior¦supérieur
interior, -ius|a|barrualdekoa¦del interior¦de l’intérieur¦داخلي|-¦interior¦intérieur
posterus, -a, -um|a|hurrengoa¦siguiente¦suivant¦تالٍ|-¦póstumo¦postérieur
adversus, -a, -um|a|aurrez aurrekoa; aurkakoa¦de frente; contrario¦de face ; contraire¦مواجه؛ معاكس|-¦adverso, adversario¦adverse
dexter, -tra, -trum|a|eskuinekoa¦derecho¦droit (côté)¦أيمن|-¦diestro, destreza¦dextérité
vivus, -a, -um|a|bizirik dagoena¦vivo¦vivant¦حيّ|-¦vivo¦vif
mortuus, -a, -um|a|hildakoa¦muerto¦mort¦ميت|-¦muerto¦mort
incolumis, -e|a|onik, osorik¦sano y salvo¦sain et sauf¦سالم|-¦incólume¦-
armatus, -a, -um|a|armatua¦armado¦armé¦مسلّح|armatu¦armado, armada¦armé
militaris, -e|a|militarra¦militar¦militaire¦عسكري|militar¦militar¦militaire
nobilis, -e|a|ospetsua; noblea¦famoso; noble¦célèbre ; noble¦مشهور؛ نبيل|noble¦noble¦noble
singularis, -e|a|bakarra, apartekoa¦único, extraordinario¦unique, exceptionnel¦فريد، استثنائي|singular¦singular¦singulier
mirabilis, -e|a|miragarria¦admirable¦admirable¦رائع|-¦maravilla¦merveille
aequalis, -e|a|berdina¦igual¦égal¦مساوٍ|-¦igual¦égal
necessarius, -a, -um|a|beharrezkoa¦necesario¦nécessaire¦ضروري|-¦necesario¦nécessaire
perpetuus, -a, -um|a|etengabea¦continuo, perpetuo¦continuel, perpétuel¦دائم|-¦perpetuo¦perpétuel
finitimus, -a, -um|a|mugakidea, auzokoa¦vecino, limítrofe¦voisin, limitrophe¦مجاور|-¦-¦-
nocturnus, -a, -um|a|gauekoa¦nocturno¦nocturne¦ليلي|-¦nocturno¦nocturne
vester, -tra, -trum|a|zuena¦vuestro¦votre, le vôtre¦لكم|-¦vuestro¦votre
complures, -a|a|hainbat, zenbait¦bastantes, varios¦plusieurs, un certain nombre de¦عدّة|-¦-¦-
nonnullus, -a, -um|a|(pl.) batzuk¦(pl.) algunos¦(pl.) quelques¦(في الجمع) بعض|-¦-¦-
plerique, -aeque, -aque|a|gehienak¦la mayoría¦la plupart¦معظم|-¦-¦-
solus, -a, -um|a|bakarra, bakarrik¦solo, único¦seul¦وحيد|-¦solo, solitario¦seul, solitaire
talis, -e|a|halakoa¦tal¦tel¦مثل هذا|-¦tal¦tel
qualis, -e|a|nolakoa; bezalakoa¦cuál; como¦quel ; tel que¦أيّ؛ مثل|kalitate¦cual, calidad¦quel, qualité
parvulus, -a, -um|a|oso txikia¦muy pequeño¦tout petit¦صغير جدًّا|-¦párvulo¦-
viceni, -ae, -a|num|hogeina¦veinte cada uno¦vingt chacun¦عشرون لكلّ واحد|-¦-¦-
horridus, -a, -um|a|beldurgarria, latza¦terrible, áspero¦effrayant, hérissé¦مرعب، خشن|-¦hórrido¦horrible
caeruleus, -a, -um|a|urdina¦azul¦bleu¦أزرق|-¦cerúleo¦céruléen
promissus, -a, -um|a|luzea, hazten utzia¦largo, dejado crecer¦long, qu’on laisse pousser¦طويل، متروك لينمو|-¦-¦-
citatus, -a, -um|a|bizkorra¦rápido, lanzado¦rapide, lancé¦سريع|-¦-¦-
invius, -a, -um|a|biderik gabea¦sin caminos, impracticable¦sans chemin, impraticable¦بلا طرق، وعر|-¦-¦-
frumentarius, -a, -um|a|gariarena, garia garraiatzen duena¦de trigo, que transporta trigo¦de blé, qui transporte du blé¦خاصّ بالقمح|-¦-¦-
decumanus, -a, -um|a|dekumanoa: kanpalekuaren atzeko atea¦decumano: la puerta trasera del campamento¦décumane : la porte arrière du camp¦الباب الخلفي للمعسكر|-¦decumano¦décumane
praetextus, -a, -um|a|purpuraz apaindua¦bordado de púrpura¦bordé de pourpre¦مطرّز بالأرجوان|-¦-¦prétexte (toge)
totus, -a, -um|a|osoa¦todo, entero¦tout entier¦كلّ، كامل|-¦todo, total¦tout, total
cunctus, -a, -um|a|guztiak, osoa¦todo, todos¦tout, tous¦جميع|-¦-¦-
iratus, -a, -um|a|haserre¦airado, furioso¦irrité, furieux¦غاضب|-¦ira, airado¦ire, irascible
transmarinus, -a, -um|a|itsasoz bestaldekoa¦de ultramar¦d’outre-mer¦من وراء البحر|-¦marino, ultramarino¦marin, outremer
incognitus, -a, -um|a|ezezaguna¦desconocido¦inconnu¦مجهول|inkognita¦incógnita, incógnito¦incognito
liberalis, -e|a|eskuzabala¦generoso¦généreux¦كريم|liberal¦liberal¦libéral
fidus, -a, -um|a|leiala¦fiel, leal¦fidèle, loyal¦وفيّ|-¦fiel, fidelidad¦fidèle, fidélité
quintus, -a, -um|num|bosgarrena¦quinto¦cinquième¦خامس|-¦quinto¦quinte
sextus, -a, -um|num|seigarrena¦sexto¦sixième¦سادس|-¦sexto¦sextuor
quadraginta|num|berrogei¦cuarenta¦quarante¦أربعون|-¦cuarenta¦quarante
septuagesimus, -a, -um|num|hirurogeita hamargarrena¦septuagésimo¦soixante-dixième¦السبعون (ترتيبي)|-¦septuagésimo¦septuagésime
septingentesimus, -a, -um|num|zazpiehungarrena¦septingentésimo¦sept-centième¦السبعمئة (ترتيبي)|-¦-¦-`,
aditzak:`
fio, fieri, factus sum|v -|egin, bihurtu; izendatua izan¦hacerse, convertirse; ser nombrado¦devenir ; être nommé¦صار؛ عُيّن|-¦-¦-
coepi, coepisse, coeptum|v -|hasi¦empezar¦commencer¦بدأ|-¦-¦-
desino, -ere, desii, desitum|v 3|utzi, amaitu¦dejar de, cesar¦cesser¦كفّ عن|-¦desinencia¦désinence
incolo, -ere, incolui, incultum|v 3|bizi izan (leku batean)¦habitar¦habiter¦سكن|-¦íncola¦-
colo, -ere, colui, cultum|v 3|landu; gurtu¦cultivar; venerar¦cultiver ; honorer¦زرع؛ عبد|kultura, kultu¦cultivo, culto¦culture, culte
aro, -are, aravi, aratum|v 1|goldatu¦arar¦labourer¦حرث|-¦arar, arado¦aratoire
sero, -ere, sevi, satum|v 3|erein¦sembrar¦semer¦بذر|-¦-¦-
possideo, -ere, possedi, possessum|v 2|eduki, jabe izan¦poseer¦posséder¦ملك|-¦poseer, posesión¦posséder
differo, differre, distuli, dilatum|v -|desberdina izan; atzeratu¦diferenciarse; aplazar¦être différent ; remettre¦اختلف؛ أجّل|diferentzia¦diferir, diferencia¦différer, différence
offero, offerre, obtuli, oblatum|v -|eskaini¦ofrecer¦offrir¦قدّم، عرض|ofertorio¦ofrecer, oferta¦offrir
transfero, transferre, transtuli, translatum|v -|eraman, aldatu lekuz¦trasladar¦transférer¦نقل|transferentzia¦transferir, traslado¦transférer
pereo, perire, perii, peritum|v -|hil, galdu¦morir, perecer¦mourir, périr¦هلك|-¦perecer¦périr
intereo, interire, interii, interitum|v -|desagertu, hil¦desaparecer, morir¦disparaître, mourir¦اختفى، مات|-¦-¦-
condo, -ere, condidi, conditum|v 3|sortu, fundatu; gorde¦fundar; guardar¦fonder ; mettre en réserve¦أسّس؛ خبّأ|-¦esconder¦abscons
dedo, -ere, dedidi, deditum|v 3|entregatu, errendatu¦entregar, rendir¦livrer, rendre¦سلّم|-¦-¦-
prodo, -ere, prodidi, proditum|v 3|entregatu, traizionatu¦entregar, traicionar¦livrer, trahir¦سلّم، خان|-¦-¦-
perdo, -ere, perdidi, perditum|v 3|galdu¦perder¦perdre¦أضاع|-¦perder, perdición¦perdre, perte
lego, -ere, legi, lectum|v 3|irakurri; aukeratu¦leer; elegir¦lire ; choisir¦قرأ؛ اختار|lektore, legenda¦leer, lección¦lire, leçon
colligo, -ere, collegi, collectum|v 3|bildu¦reunir, recoger¦réunir, recueillir¦جمع|kolekta¦coger, colección¦cueillir, collection
nomino, -are, nominavi, nominatum|v 1|izendatu, deitu¦nombrar, llamar¦nommer¦سمّى|-¦nombrar, nominar¦nommer
convoco, -are, convocavi, convocatum|v 1|deitu, bildu¦convocar¦convoquer¦استدعى|-¦convocar¦convoquer
revoco, -are, revocavi, revocatum|v 1|atzera deitu; berreskuratu¦hacer volver; recuperar¦rappeler ; recouvrer¦استعاد|-¦revocar¦révoquer
evoco, -are, evocavi, evocatum|v 1|deitu, etorrarazi¦llamar, hacer venir¦appeler, faire venir¦استدعى|-¦evocar¦évoquer
provoco, -are, provocavi, provocatum|v 1|erronka bota¦desafiar¦défier¦تحدّى|probokatu¦provocar¦provoquer
invito, -are, invitavi, invitatum|v 1|gonbidatu¦invitar¦inviter¦دعا|-¦invitar¦inviter
persuadeo, -ere, persuasi, persuasum|v 2|konbentzitu¦convencer, persuadir¦persuader¦أقنع|-¦persuadir¦persuader
suadeo, -ere, suasi, suasum|v 2|aholkatu¦aconsejar¦conseiller¦نصح|-¦disuadir¦dissuader
demonstro, -are, demonstravi, demonstratum|v 1|erakutsi, azaldu¦mostrar, explicar¦montrer, expliquer¦بيّن|-¦demostrar¦démontrer
promitto, -ere, promisi, promissum|v 3|agindu, hitz eman¦prometer¦promettre¦وعد|promes¦prometer, promesa¦promettre
committo, -ere, commisi, commissum|v 3|egin (hutsa, krimena); hasi (*proelium*)¦cometer; entablar (*proelium*)¦commettre ; engager (*proelium*)¦ارتكب؛ بدأ (*proelium*)|-¦cometer, comisión¦commettre
admitto, -ere, admisi, admissum|v 3|onartu, hartu¦admitir, recibir¦admettre, recevoir¦قبل، استقبل|-¦admitir¦admettre
intermitto, -ere, intermisi, intermissum|v 3|eten¦interrumpir¦interrompre¦قطع، أوقف|-¦intermitente¦intermittent
adduco, -ere, adduxi, adductum|v 3|ekarri, eraman¦llevar, traer¦amener¦جلب|-¦aducir¦-
reduco, -ere, reduxi, reductum|v 3|itzularazi¦llevar de vuelta¦ramener¦أعاد|-¦reducir¦réduire
induco, -ere, induxi, inductum|v 3|barrura eraman¦introducir¦introduire¦أدخل|-¦inducir¦induire
transduco, -ere, transduxi, transductum|v 3|beste aldera eraman¦hacer pasar al otro lado¦faire passer de l’autre côté¦عبَر بـ|-¦traducir¦traduire
pervenio, -ire, perveni, perventum|v 4|iritsi¦llegar¦arriver¦وصل|-¦-¦parvenir
evenio, -ire, eveni, eventum|v 4|gertatu¦suceder¦arriver, se produire¦حدث|-¦evento¦événement
subvenio, -ire, subveni, subventum|v 4|laguntzera etorri¦acudir en ayuda¦venir en aide¦هبّ للنجدة|-¦subvención¦subvenir
succurro, -ere, succurri, succursum|v 3|laguntzera joan¦socorrer¦secourir¦أغاث|-¦socorrer¦secourir
proficiscor, proficisci, profectus sum|v 3 dep|abiatu, irten¦partir, ponerse en marcha¦partir, se mettre en route¦انطلق|-¦-¦-
egredior, egredi, egressus sum|v m dep|irten¦salir¦sortir¦خرج|-¦egreso¦-
progredior, progredi, progressus sum|v m dep|aurrera egin¦avanzar¦avancer¦تقدّم|progresu¦progreso¦progrès
aggredior, aggredi, aggressus sum|v m dep|eraso; ekin¦atacar; emprender¦attaquer ; entreprendre¦هاجم؛ شرع في|-¦agredir, agresión¦agresser
transgredior, transgredi, transgressus sum|v m dep|zeharkatu¦cruzar, atravesar¦franchir¦عبر|-¦transgredir¦transgresser
subsequor, subsequi, subsecutus sum|v 3 dep|hurbiletik jarraitu¦seguir de cerca¦suivre de près¦تبع عن قرب|-¦subsiguiente¦subséquent
nanciscor, nancisci, nactus sum|v 3 dep|lortu, aurkitu¦conseguir, encontrar¦obtenir, trouver¦حصل على|-¦-¦-
potior, potiri, potitus sum|v 4 dep|jabetu (+ abl.)¦apoderarse de (+ abl.)¦s’emparer de (+ abl.)¦استولى على (+ Abl.)|-¦-¦-
admiror, admirari, admiratus sum|v 1 dep|miretsi¦admirar¦admirer¦أُعجب بـ|-¦admirar¦admirer
recordor, recordari, recordatus sum|v 1 dep|gogoratu¦recordar¦se rappeler¦تذكّر|-¦recordar, récord¦-
cunctor, cunctari, cunctatus sum|v 1 dep|zalantza izan, luzatu¦vacilar, demorarse¦hésiter, tarder¦تردّد، تباطأ|-¦-¦-
dubito, -are, dubitavi, dubitatum|v 1|zalantza izan¦dudar¦douter, hésiter¦شكّ، تردّد|duda¦dudar, indudable¦douter
simulo, -are, simulavi, simulatum|v 1|itxurak egin¦fingir, simular¦feindre, simuler¦تظاهر|-¦simular¦simuler
profugio, -ere, profugi|v m|ihes egin, babestu¦huir, refugiarse¦s’enfuir, se réfugier¦فرّ، لجأ|-¦prófugo¦-
recedo, -ere, recessi, recessum|v 3|atzera egin, alde egin¦retirarse¦se retirer¦تراجع|-¦retroceder, receso¦récession
suscipio, -ere, suscepi, susceptum|v m|bere gain hartu¦emprender, asumir¦entreprendre, assumer¦تولّى|-¦susceptible¦susceptible
respicio, -ere, respexi, respectum|v m|atzera begiratu¦mirar atrás¦regarder derrière soi¦التفت، نظر وراءه|errespetu¦respeto¦respect
conicio, -ere, conieci, coniectum|v m|jaurti¦lanzar¦lancer¦رمى|-¦conjetura¦conjecture
eicio, -ere, eieci, eiectum|v m|bota, kanporatu¦echar fuera¦jeter dehors, chasser¦طرد|-¦eyectar¦éjecter
efficio, -ere, effeci, effectum|v m|eragin, lortu¦producir, lograr¦produire, réaliser¦أنتج، حقّق|efektu¦efecto, eficaz¦effet, efficace
patefacio, -ere, patefeci, patefactum|v m|ireki, zabaldu¦abrir¦ouvrir¦فتح|-¦patente¦patent
detraho, -ere, detraxi, detractum|v 3|kendu¦quitar, arrancar¦enlever, arracher¦نزع|-¦detractor¦détracteur
tollo, -ere, sustuli, sublatum|v 3|altxatu; kendu¦levantar; quitar¦lever ; enlever¦رفع؛ أزال|-¦-¦-
impono, -ere, imposui, impositum|v 3|gainean jarri, ezarri¦poner encima, imponer¦poser sur, imposer¦وضع فوق، فرض|-¦imponer, impuesto¦imposer, impôt
constituo, -ere, constitui, constitutum|v 3|erabaki; ezarri¦decidir; establecer¦décider ; établir¦قرّر؛ أقام|konstituzio¦constituir¦constituer
consisto, -ere, constiti|v 3|gelditu¦detenerse¦s’arrêter¦توقّف|-¦consistir¦consister
consido, -ere, consedi, consessum|v 3|eseri; kanpatu¦sentarse; acampar¦s’asseoir ; camper¦جلس؛ عسكر|-¦-¦-
sedeo, -ere, sedi, sessum|v 2|eserita egon¦estar sentado¦être assis¦كان جالسًا|sedentario¦sede, sedentario¦siéger, sédentaire
contendo, -ere, contendi, contentum|v 3|arin joan; borrokatu¦ir deprisa; luchar¦aller vite ; lutter¦أسرع؛ تنازع|-¦contender, contienda¦-
permaneo, -ere, permansi, permansum|v 2|geratu, iraun¦permanecer¦rester, demeurer¦بقي|-¦permanecer¦permanent
sustineo, -ere, sustinui, sustentum|v 2|eutsi, jasan¦resistir, aguantar¦soutenir, résister¦صمد، تحمّل|-¦sostener¦soutenir
abstineo, -ere, abstinui, abstentum|v 2|abstenitu, uko egin¦abstenerse¦s’abstenir¦امتنع|-¦abstenerse, abstinencia¦s’abstenir
premo, -ere, pressi, pressum|v 3|estutu, zapaldu¦apretar, acosar¦presser, serrer de près¦ضغط، ضيّق على|presio¦presión, prensa¦presser, pression
vincio, -ire, vinxi, vinctum|v 4|lotu, kateatu¦atar, encadenar¦attacher, enchaîner¦قيّد|-¦vínculo¦-
coniungo, -ere, coniunxi, coniunctum|v 3|elkartu, batu¦unir¦unir, joindre¦وحّد، ضمّ|-¦conjunción, cónyuge¦joindre, conjonction
averto, -ere, averti, aversum|v 3|aldendu, desbideratu¦apartar, desviar¦détourner¦أبعد، حوّل|-¦aversión¦aversion
pendo, -ere, pependi, pensum|v 3|pisatu; ordaindu¦pesar; pagar¦peser ; payer¦وزن؛ دفع|pentsio¦pensar, pensión¦penser, pension
redimo, -ere, redemi, redemptum|v 3|erosi, erreskatatu¦comprar, rescatar¦racheter¦افتدى|-¦redimir, redención¦rédemption, rançon
pareo, -ere, parui, paritum|v 2|obeditu¦obedecer¦obéir¦أطاع|-¦-¦-
supero, -are, superavi, superatum|v 1|gainditu, garaitu¦superar, vencer¦surpasser, vaincre¦تفوّق على، غلب|-¦superar¦surmonter
armo, -are, armavi, armatum|v 1|armatu¦armar¦armer¦سلّح|armatu¦armar¦armer
verbero, -are, verberavi, verberatum|v 1|jo, kolpatu¦golpear¦frapper¦ضرب|-¦reverberar¦réverbérer
vestio, -ire, vestivi, vestitum|v 4|jantzi¦vestir¦vêtir¦ألبس|-¦vestir, vestido¦vêtir, vêtement
aedifico, -are, aedificavi, aedificatum|v 1|eraiki¦construir¦construire¦بنى|-¦edificar, edificio¦édifier
incendo, -ere, incendi, incensum|v 3|su eman¦incendiar¦incendier¦أحرق|intsentsu¦incendio, encender¦incendie, encens
ardeo, -ere, arsi|v 2|erre, sutan egon¦arder¦brûler, être en feu¦اشتعل|-¦arder, ardiente¦ardent
exstinguo, -ere, exstinxi, exstinctum|v 3|itzali; hil¦apagar; matar¦éteindre ; faire périr¦أطفأ؛ أهلك|-¦extinguir, extintor¦éteindre, extinction
deminuo, -ere, deminui, deminutum|v 3|gutxitu¦disminuir¦diminuer¦أنقص|-¦disminuir¦diminuer
cerno, -ere, crevi, cretum|v 3|ikusi, bereizi¦ver, distinguir¦voir, distinguer¦رأى، ميّز|-¦discernir, concernir¦discerner
consuesco, -ere, consuevi, consuetum|v 3|ohitu; (perfektuan) ohi izan¦acostumbrarse; (en perfecto) soler¦s’habituer ; (au parfait) avoir coutume¦اعتاد|-¦consuetudinario¦-
refero, referre, rettuli, relatum|v -|atzera eraman; kontatu; zerrendan sartu¦devolver; contar; incluir (en una lista)¦rapporter ; raconter ; inscrire (sur une liste)¦أعاد؛ روى؛ أدرج|-¦referir, relato¦référer, relation
opto, -are, optavi, optatum|v 1|desiratu, aukeratu¦desear, elegir¦souhaiter, choisir¦تمنّى، اختار|-¦optar, opción¦opter
culpo, -are, culpavi, culpatum|v 1|errua bota¦culpar, reprochar¦blâmer, reprocher¦لام|kulpa¦culpar¦coupable
exhibeo, -ere, exhibui, exhibitum|v 2|erakutsi¦mostrar¦montrer¦أظهر|-¦exhibir¦exhiber
sepelio, -ire, sepelivi, sepultum|v 4|lurperatu, ehortzi¦enterrar, sepultar¦enterrer, ensevelir¦دفن|-¦sepultar, sepelio¦sépulture
deformo, -are, deformavi, deformatum|v 1|itsustu, desohoratu¦afear, deshonrar¦enlaidir, déshonorer¦شوّه|deformatu¦deformar¦déformer
denuntio, -are, denuntiavi, denuntiatum|v 1|ohartarazi, exijitu¦notificar, exigir¦notifier, sommer¦أنذر|-¦denunciar¦dénoncer
detergeo, -ere, detersi, detersum|v 2|garbitu, lehortu¦limpiar, secar¦essuyer, nettoyer¦مسح، نظّف|detergente¦detergente¦détergent
rado, -ere, rasi, rasum|v 3|bizarra kendu, arraspatu¦afeitar, raspar¦raser, racler¦حلق|-¦raer, rasurar¦raser
inficio, -ere, infeci, infectum|v m|tindatu¦teñir¦teindre, imprégner¦صبغ|infekzio¦infectar¦infecter
edisco, -ere, edidici|v 3|buruz ikasi¦aprender de memoria¦apprendre par cœur¦حفظ عن ظهر قلب|-¦-¦-
procurro, -ere, procucurri, procursum|v 3|aurrera korrika egin¦lanzarse a la carrera¦s’élancer en courant¦اندفع راكضًا|-¦-¦-
desilio, -ire, desilui, desultum|v 4|behera jauzi egin¦saltar abajo¦sauter à bas¦قفز إلى الأسفل|-¦-¦-
versor, versari, versatus sum|v 1 dep|ibili, egon¦moverse, estar¦se trouver, circuler¦تحرّك، كان موجودًا|-¦versar¦-
obtestor, obtestari, obtestatus sum|v 1 dep|erregutu, lekuko jarri¦suplicar, poner por testigo¦supplier, prendre à témoin¦توسّل، أشهد|-¦-¦-
dimico, -are, dimicavi, dimicatum|v 1|borrokatu¦luchar, combatir¦combattre¦قاتل|-¦-¦-
tracto, -are, tractavi, tractatum|v 1|tratatu¦tratar¦traiter¦عامل|tratatu, tratu¦tratar, trato¦traiter, traitement
removeo, -ere, removi, remotum|v 2|atzera eraman, kendu¦retirar, apartar¦retirer, écarter¦سحب، أبعد|-¦remover, remoto¦-
deleo, -ere, delevi, deletum|v 2|suntsitu¦destruir¦détruire¦دمّر|-¦indeleble¦indélébile
expello, -ere, expuli, expulsum|v 3|bota, kanporatu¦expulsar¦expulser, chasser¦طرد|-¦expeler, expulsar¦expulser, expulsion
accedo, -ere, accessi, accessum|v 3|hurbildu¦acercarse¦s’approcher¦اقترب|-¦acceder, acceso¦accéder, accès
expavesco, -ere, expavi|v 3|izutu, beldurtu¦asustarse de¦s’effrayer de¦ارتعب من|-¦pavor, despavorido¦-
contingo, -ere, contigi, contactum|v 3|egokitu, suertatu; ukitu¦tocar en suerte; tocar¦échoir ; toucher¦كان من نصيب؛ لمس|kontaktu¦contacto, contingente¦contact, contingent
diruo, -ere, dirui, dirutum|v 3|eraitsi, suntsitu¦derribar, arrasar¦démolir, raser¦هدم|-¦derruir¦-
recognosco, -ere, recognovi, recognitum|v 3|ezagutu, onartu¦reconocer¦reconnaître¦تعرّف على|-¦reconocer¦reconnaître
conficio, -ere, confeci, confectum|v m|amaitu, burutu¦terminar, llevar a cabo¦achever, accomplir¦أنهى، أتمّ|-¦confección¦confection
obeo, obire, obii, obitum|v -|hil¦morir, fallecer¦mourir¦توفّي|-¦óbito, obituario¦-`,
txikiak:`
nam|c|izan ere, -eta¦pues, porque¦car, en effet¦لأنّ، إذ
ne|c|(+ subj.) ez -tzeko, ez -(e)la¦(+ subj.) para que no, que no¦(+ subj.) pour que… ne pas, que… ne pas¦(مع Subiunctivus) لئلّا، ألّا
quam|c|baino (konparazioa); zein¦que (comparación); qué, cuán¦que (comparaison) ; combien¦من (في المقارنة)؛ كم
etiam|ad|ere, baita… ere¦también, incluso¦aussi, même¦أيضًا، حتّى
vero|ad|egiaz; berriz¦en verdad; por su parte¦en vérité ; quant à¦حقًّا؛ أمّا|-¦verosímil, veraz¦vraiment
ita|ad|horrela, hala¦así¦ainsi¦هكذا
adeo|ad|hain, hainbesteraino¦tan, hasta tal punto¦tellement, à tel point¦إلى حدّ أنّ
simul|ad|aldi berean¦al mismo tiempo¦en même temps¦في الوقت نفسه|-¦simultáneo¦simultané
una|ad|batera (*una cum*: -ekin batera)¦juntamente (*una cum*: junto con)¦ensemble (*una cum* : avec)¦معًا (*una cum*: برفقة)
mox|ad|laster, gero¦pronto, después¦bientôt, ensuite¦قريبًا، ثمّ
adhuc|ad|oraindik, ordura arte¦todavía, hasta entonces¦encore, jusqu’alors¦حتّى الآن، ما زال
olim|ad|behinola, lehen¦en otro tiempo¦autrefois¦فيما مضى
longe|ad|urrun; askoz¦lejos; con mucho¦loin ; de beaucoup¦بعيدًا؛ بكثير|-¦longevo, longitud¦longitude
unde|ad|nondik¦de donde¦d’où¦من أين، من حيث
solum|ad|bakarrik¦solamente¦seulement¦فقط|-¦solo¦seulement
maxime|ad|batez ere, oso¦sobre todo, muchísimo¦surtout, très¦خصوصًا، جدًّا|-¦máximo¦maximum
certe|ad|zalantzarik gabe; behintzat¦desde luego; al menos¦certes ; du moins¦بالتأكيد؛ على الأقلّ|-¦cierto¦certes
acriter|ad|gogor, kementsu¦con dureza, con ardor¦avec ardeur, vivement¦بشدّة|-¦acre, acritud¦âcre
aegre|ad|nekez¦a duras penas¦à grand-peine¦بصعوبة
feliciter|ad|zoriontsu, arrakastaz¦felizmente, con éxito¦heureusement, avec succès¦بسعادة، بنجاح|-¦feliz¦félicité
propterea|ad|horregatik¦por eso¦pour cela¦لذلك
idem, eadem, idem|pr|bera, berbera¦el mismo¦le même¦نفسه، ذاته|identitate¦ídem, identidad¦identique
quis, quid|pr|nor, zer¦quién, qué¦qui, quoi¦مَن، ماذا|-¦quid¦-
quisquam, quicquam|pr|inor, ezer¦alguien, nadie; algo, nada¦quelqu’un, personne ; quelque chose, rien¦أحد، شيء
adversus|p acc|aurka¦contra¦contre¦ضدّ|-¦adversario¦adversaire
trans|p acc|bestaldean, haraindi¦al otro lado de¦au-delà de¦وراء، عبر|transatlantiko¦tras, trans-¦très, trans-
praeter|p acc|izan ezik, salbu¦excepto¦excepté¦ما عدا|-¦pretérito¦prétérit
extra|p acc|kanpoan¦fuera de¦hors de¦خارج|-¦extra, extranjero¦extra, étranger
supra|p acc|gainean¦encima de¦au-dessus de¦فوق|-¦sobre, supranacional¦sur
eo|ad|hara, leku hartara¦allí, a ese lugar¦là, vers cet endroit¦إلى هناك
protinus|ad|berehala¦enseguida¦aussitôt¦على الفور
nimium|ad|gehiegi¦demasiado¦trop¦أكثر من اللازم|-¦nimio¦-
difficile|ad|zailtasunez¦difícilmente¦difficilement¦بصعوبة|-¦difícil¦difficile
liberaliter|ad|adeitasunez, eskuzabal¦amablemente, con generosidad¦aimablement, généreusement¦بلطف وكرم|-¦liberal¦libéral
contra|p acc|aurka¦contra¦contre¦ضدّ|kontra¦contra, contrario¦contre, contraire
si|c|baldin eta, ba-¦si¦si¦إذا، لو
saepe|ad|askotan¦a menudo¦souvent¦غالبًا
usque|ad|-raino¦hasta¦jusque¦حتّى
primum|ad|lehenik; lehen aldiz¦en primer lugar; por primera vez¦d’abord ; pour la première fois¦أوّلًا؛ لأوّل مرّة|-¦primero¦premier
civiliter|ad|adeitasunez, hiritar gisa¦con sencillez, como un ciudadano¦simplement, en citoyen¦بلطف، كمواطن|zibil¦civil, civilmente¦civil, civilement`
};

/* EBAUko A.2 aukerako kontakizunetako hitzak (narrationes.js): ez dira Zesarren eta Eutropioren sortakoak (z gabe) / palabras de los relatos de A.2 */
const N2 = {
gerra:`
latro, latronis|n m 3|lapurra, gaizkilea¦ladrón, bandido¦brigand¦لصّ، قاطع طريق|-¦ladrón, latrocinio¦larron`,
jendea:`
homo, hominis|n m 3|gizakia, gizona¦ser humano, hombre¦être humain, homme¦إنسان، رجل|-¦hombre, homínido¦homme, hominidé
servus, -i|n m 2|esklaboa¦esclavo¦esclave¦عبد|-¦siervo, servicio¦serf, service
pastor, pastoris|n m 3|artzaina¦pastor¦berger¦راعٍ|-¦pastor, pastoral¦pasteur, pâtre
geminus, -i|n m 2|bikia¦gemelo¦jumeau¦توأم|-¦gemelo, geminado¦jumeau, gémeau
senex, senis|n m 3|zaharra, agurea¦anciano¦vieillard¦شيخ مسنّ|-¦senil, senado¦sénile, sénat
hospes, hospitis|n m 3|gonbidatua, atzerritarra¦huésped, forastero¦hôte, étranger¦ضيف، غريب|ospitale¦huésped, hospital¦hôte, hôpital
mortalis, -is|n m 3|hilkorra, gizakia¦mortal, ser humano¦mortel, être humain¦فانٍ، إنسان|-¦mortal¦mortel
maritus, -i|n m 2|senarra¦marido¦mari¦زوج|-¦marido, marital¦mari, marital
procus, -i|n m 2|ezkongaia¦pretendiente¦prétendant¦خاطب|-¦-¦-`,
mundua:`
domus, -us|n f 4|etxea¦casa¦maison¦بيت|domestiko¦doméstico, domicilio¦domestique, domicile
casa, -ae|n f 1|etxola¦choza, cabaña¦cabane¦كوخ|kasino¦casa¦chez, case
pons, pontis|n m 3|zubia¦puente¦pont¦جسر|-¦puente, pontífice¦pont, pontife
templum, -i|n n 2|tenplua¦templo¦temple¦معبد|tenplu¦templo, contemplar¦temple, contempler
periculum, -i|n n 2|arriskua¦peligro¦danger¦خطر|-¦peligro¦péril
ripa, -ae|n f 1|ibaiertza¦orilla¦rive¦ضفّة|-¦riba, ribera¦rive, rivière
spelunca, -ae|n f 1|leizea, kobazuloa¦cueva¦grotte¦كهف|-¦espelunca, espeleología¦spéléologie
arena, -ae|n f 1|area; hondarra (anfiteatrokoa)¦arena¦sable ; arène¦رمل؛ ساحة|harea¦arena¦arène
leo, leonis|n m 3|lehoia¦león¦lion¦أسد|lehoi¦león, leonino¦lion, léonin
lupa, -ae|n f 1|otsemea¦loba¦louve¦ذئبة|-¦loba, lobo¦louve, loup
grex, gregis|n m 3|artaldea¦rebaño¦troupeau¦قطيع|-¦grey, gregario¦grégaire
pes, pedis|n m 3|oina, hanka¦pie, pata¦pied, patte¦قدم، ساق|pedal¦pie, pedal¦pied, pédale
tergum, -i|n n 2|bizkarra, atzealdea¦espalda¦dos¦ظهر|-¦tergiversar¦tergiverser
spina, -ae|n f 1|arantza¦espina¦épine¦شوكة|-¦espina¦épine
tela, -ae|n f 1|oihala, ehuna¦tela¦toile¦نسيج|-¦tela¦toile
opus, operis|n n 3|lana, obra¦obra, trabajo¦œuvre, ouvrage¦عمل|obra¦obra, operar¦œuvre, opérer
forma, -ae|n f 1|itxura, forma¦forma, aspecto¦forme, apparence¦شكل، هيئة|forma¦forma, horma¦forme
hospitium, -ii|n n 2|ostatua, abegia¦hospitalidad, alojamiento¦hospitalité¦ضيافة|-¦hospicio¦hospice`,
izenondoak:`
parvus, -a, -um|a|txikia¦pequeño¦petit¦صغير|-¦párvulo¦-
pauper, pauperis|a|txiroa¦pobre¦pauvre¦فقير|-¦pobre, depauperado¦pauvre, paupérisme
beatus, -a, -um|a|zoriontsua¦feliz, dichoso¦heureux¦سعيد|-¦beato¦béat
absens, absentis|a|kanpoan dagoena¦ausente¦absent¦غائب|-¦ausente, absentismo¦absent
viginti|num|hogei¦veinte¦vingt¦عشرون|-¦veinte¦vingt`,
aditzak:`
credo, -ere, credidi, creditum|v 3|sinetsi, uste izan¦creer¦croire¦صدّق، اعتقد|-¦creer, crédito¦croire, crédit
intellego, -ere, intellexi, intellectum|v 3|ulertu¦comprender¦comprendre¦فهم|-¦inteligente, intelecto¦intelligent, intellect
porto, -are, portavi, portatum|v 1|eraman¦llevar¦porter¦حمل|-¦portar, portátil¦porter, portable
nutrio, -ire, nutrivi, nutritum|v 4|elikatu¦alimentar, criar¦nourrir¦غذّى|-¦nutrir, nodriza¦nourrir, nutrition
sumo, -ere, sumpsi, sumptum|v 3|hartu¦tomar¦prendre¦أخذ|-¦asumir, consumir¦assumer, consommer
sto, stare, steti, statum|v 1|zutik egon¦estar de pie¦se tenir debout¦وقف|-¦estar, estable¦stable, station
rescindo, -ere, rescidi, rescissum|v 3|moztu, bota¦cortar, derribar¦couper, abattre¦قطع، هدم|-¦rescindir¦rescinder
trano, -are, tranavi, tranatum|v 1|igeri zeharkatu¦cruzar a nado¦traverser à la nage¦عبر سباحةً|-¦nadar¦natation
suspendo, -ere, suspendi, suspensum|v 3|zintzilikatu¦colgar¦suspendre¦علّق|-¦suspender¦suspendre
vulnero, -are, vulneravi, vulneratum|v 1|zauritu¦herir¦blesser¦جرح|-¦vulnerar, vulnerable¦vulnérable
extraho, -ere, extraxi, extractum|v 3|atera¦sacar, extraer¦extraire, retirer¦انتزع|-¦extraer¦extraire
parco, -ere, peperci|v 3|(+ dat.) barkatu, kalterik ez egin¦(+ dat.) perdonar, no hacer daño¦(+ dat.) épargner¦(مع Dativus) عفا عن|-¦parco¦-
agnosco, -ere, agnovi, agnitum|v 3|ezagutu¦reconocer¦reconnaître¦تعرّف على|-¦-¦-
postulo, -are, postulavi, postulatum|v 1|eskatu, exijitu¦pedir, exigir¦demander, exiger¦طالب|-¦postular¦postuler
exspecto, -are, exspectavi, exspectatum|v 1|itxaron¦esperar¦attendre¦انتظر|-¦expectativa¦expectative
nubo, -ere, nupsi, nuptum|v 3|(+ dat.) ezkondu (emakumea)¦(+ dat.) casarse (la mujer)¦(+ dat.) épouser (la femme)¦(مع Dativus) تزوّجت|-¦nupcias, nupcial¦noces, nuptial
texo, -ere, texui, textum|v 3|ehundu¦tejer¦tisser¦نسج|testu¦tejer, texto¦tisser, texte
perficio, -ere, perfeci, perfectum|v m|burutu, amaitu¦acabar, terminar¦achever¦أنجز، أتمّ|-¦perfecto¦parfait
perago, -ere, peregi, peractum|v 3|bete, igaro¦completar, pasar¦accomplir, écouler¦أكمل، أمضى|-¦-¦-
punio, -ire, punivi, punitum|v 4|zigortu¦castigar¦punir¦عاقب|-¦punible, impune¦punir, impuni`,
txikiak:`
postquam|c|ondoren, -nean¦después de que¦après que¦بعد أن
semper|ad|beti¦siempre¦toujours¦دائمًا|-¦siempre, sempiterno¦sempiternel
frustra|ad|alferrik¦en vano¦en vain¦عبثًا|-¦frustrar¦frustrer
umquam|ad|inoiz¦alguna vez, nunca¦jamais¦أبدًا
interdiu|ad|egunez¦de día¦le jour¦نهارًا
noctu|ad|gauez¦de noche¦la nuit¦ليلًا`
};
const seen = new Set(W.map(x => x.id)), G = Z.groups.map(g => g.id);
[[N, true], [N2, false]].forEach(([X, z]) => Object.entries(X).forEach(([g, rows]) => { if(!G.includes(g)) throw new Error("hiztegigehi: " + g);
  rows.trim().split("\n").forEach(r => {
    const [la, k, m, d] = r.split("|"), f = d ? d.split("¦").map(x => x.trim()) : ["-","-","-"], w = la.split(/[ ,;(]/)[0].toLowerCase();
    if(!m || f.length !== 3) throw new Error("hiztegigehi: " + r);
    const id = seen.has(w) ? w+"2" : w; if(seen.has(id)) throw new Error("hiztegigehi, bikoitza: " + id); seen.add(id);
    W.push({id, w, la, k:k.split(" "), m:S(m), d:{eu:f[0], es:f[1], fr:f[2]}, g, ...(z && {z})});
  }); }));

Object.assign(Z, {
 hT:S("Testu bakarra¦Un solo texto¦Un seul texte¦نصّ واحد"),
 allT:S("Aukeratu testu bat…¦Elige un texto…¦Choisis un texte…¦اختر نصًّا…"),
 covT:S("{n} hitz hauekin testu hau irakur dezakezu; izen bereziak bakarrik falta dira.¦Con estas {n} palabras puedes leer este texto: solo faltan los nombres propios.¦Avec ces {n} mots, tu peux lire ce texte : il ne manque que les noms propres.¦بهذه الكلمات ({n}) تستطيع قراءة هذا النصّ: لا ينقص سوى أسماء الأعلام."),
 toT:S("Ikasi testu honetako hitzak¦Aprender las palabras de este texto¦Apprendre les mots de ce texte¦تعلّم كلمات هذا النصّ")
});
Z.pN = (a => Object.fromEntries(Object.entries(Z.pN).map(([l, s]) => [l, s.replace("</ul>", a[l] + "</ul>")])))(
 S("<li>*capio, cepi*: «hartu» · *coepi*: «hasi».</li><li>*vinco, vici*: «garaitu» · *vincio, vinxi*: «lotu» · *vivo, vixi*: «bizi».</li><li>*paro, -are*: «prestatu» · *pareo, -ere*: «obeditu».</li>¦<li>*capio, cepi*: «coger» · *coepi*: «empezar».</li><li>*vinco, vici*: «vencer» · *vincio, vinxi*: «atar» · *vivo, vixi*: «vivir».</li><li>*paro, -are*: «preparar» · *pareo, -ere*: «obedecer».</li>¦<li>*capio, cepi* : « prendre » · *coepi* : « commencer ».</li><li>*vinco, vici* : « vaincre » · *vincio, vinxi* : « attacher » · *vivo, vixi* : « vivre ».</li><li>*paro, -are* : « préparer » · *pareo, -ere* : « obéir ».</li>¦<li>*capio, cepi*: «أخذ» · *coepi*: «بدأ».</li><li>*vinco, vici*: «غلب» · *vincio, vinxi*: «قيّد» · *vivo, vixi*: «عاش».</li><li>*paro, -are*: «أعدّ» · *pareo, -ere*: «أطاع».</li>"));

/* ---------- ariketa gehiago: hz1 eta hz2 zerrenden amaieran ---------- */
const A = LATINA.ariketak, by = id => { const x = W.find(y => y.id === id); if(!x) throw new Error("hiztegigehi: " + id); return x; };
const per = f => Object.fromEntries(["eu","es","fr","ar"].map(l => [l, f(l)]));
const Q = {eu:x => `Zein latinezko hitzetatik dator *${x}*?`, es:x => `¿De qué palabra latina viene *${x}*?`, fr:x => `De quel mot latin vient *${x}* ?`, ar:x => `من أيّ كلمة لاتينية جاءت *${x}*؟`};
const H = {eu:x => `Latinezkoak hau esan nahi du: «${x}».`, es:x => `La latina significa «${x}».`, fr:x => `Le mot latin signifie « ${x} ».`, ar:x => `معنى الكلمة اللاتينية: «${x}».`};
const opt = (x, o, a) => { const O = o.split(" ").map(y => by(y).la); O.splice(a, 0, x.la); return O; };
A.hz1.push(...[["porta","premo pareo",1,"portale¦puerta¦porte"],["tertius","terra tres",0,"terziario¦tercero¦tertiaire"],["medicus","medius mensis",2,"mediku¦médico¦médecin"],["virgo","vir virtus",1,"birjina¦virgen¦vierge"],["color","colo collum",2,"kolore¦color¦couleur"],["numerus","nomen nomino",0,"numeral¦número¦numéro"],["ludus","laus lego",2,"ludopatia¦lúdico¦ludique"],["cursus","corvus cornu",1,"kurtso¦curso¦cours"],["ordo","os opera",0,"ordena¦orden¦ordre"],["lego","legio lex",1,"lektore¦lector¦lecteur"],["sedeo","sero senior",0,"sedentario¦sedentario¦sédentaire"],["dubito","debeo duco",2,"duda¦duda¦doute"]].map(([k, o, a, d]) => {
  const x = by(k), D = d.split("¦");
  return {nl:1, s:per(l => Q[l](D[{eu:0, es:1, fr:2, ar:1}[l]])), o:opt(x, o, a), a, h:per(l => H[l](x.m[l])), tr:per(l => `«${x.m[l]}»`)};
}));
A.hz2.push(...[
 ["sustulit","tollo","sustineo supero",1,"Erro guztiz desberdina du perfektuan. Torkuatok galiarraren lepokoa kendu zuen.¦En el perfecto cambia por completo la raíz. Es lo que hizo Torcuato con el collar del galo: quitárselo.¦Au parfait, le radical change complètement. C’est ce que fit Torquatus avec le collier du Gaulois : il l’enleva.¦يتغيّر الجذر كلّيًّا في Perfectum. هذا ما فعله توركواتوس بطوق الغالي: نزعه."],
 ["obtulit","offero","obsideo occupo",0,"*-tulit* ikusita, *fero* aditzaren konposatu bat bilatu: *ob-* + *fero*.¦Si ves *-tulit*, busca un compuesto de *fero*: *ob-* + *fero*.¦Si tu vois *-tulit*, cherche un composé de *fero* : *ob-* + *fero*.¦إذا رأيت *-tulit* فابحث عن مركّب من *fero*: *ob-* + *fero*."],
 ["coepit","coepi","capio cado",2,"*coep-*, *-oe-* diptongoarekin: perfektuan bakarrik erabiltzen da. Ez da *cepit*.¦*coep-*, con el diptongo *-oe-*: solo se usa en perfecto. No es *cepit*.¦*coep-*, avec la diphtongue *-oe-* : ne s’emploie qu’au parfait. Ce n’est pas *cepit*.¦*coep-* بالحركة المركّبة *-oe-*: لا يُستعمل إلّا في Perfectum. وليس *cepit*."],
 ["profectus est","proficiscor","profugio procedo",0,"Aditz deponentea da: perfektua bi hitzekoa du, eta esanahia aktiboa.¦Es un verbo deponente: su perfecto tiene dos palabras y significado activo.¦C’est un verbe déponent : son parfait a deux mots et un sens actif.¦هو فعل Deponens: صيغة Perfectum من كلمتين ومعناها معلوم."],
 ["carnem","caro","carpo clarus",1,"*-em*: akusatibo singularra, 3. deklinabidekoa. Genitiboa: *carn-is*.¦*-em*: acusativo singular de la 3.ª. Su genitivo es *carn-is*.¦*-em* : accusatif singulier de la 3ᵉ. Son génitif est *carn-is*.¦*-em*: Accusativus مفرد من التصريف الثالث. وGenitivus منه *carn-is*."],
 ["ore","os","ordo opera",2,"Ablatibo singularra da; genitiboa, *or-is*. Pentsatu «oral» hitzean.¦Es un ablativo singular; su genitivo es *or-is*. Piensa en «oral».¦C’est un ablatif singulier ; son génitif est *or-is*. Pense à « oral ».¦هو Ablativus مفرد، وGenitivus منه *or-is*. فكّر في «oral»."],
 ["perierunt","pereo","peto paro",0,"*per-* + *eo* («joan»): perfektua *-ii* da.¦*per-* + *eo* («ir»): su perfecto acaba en *-ii*.¦*per-* + *eo* (« aller ») : son parfait est en *-ii*.¦*per-* + *eo* («ذهب»): ينتهي Perfectum منه بـ *-ii*."],
 ["constituit","constituo","consisto consido",2,"*-u-* hori erroarena da: «erabaki zuen».¦Esa *-u-* es de la raíz: «decidió».¦Ce *-u-* appartient au radical : « il décida ».¦حرف *-u-* هذا من الجذر: «قرّر»."],
 ["legerunt","lego","legio lex",1,"*-erunt* aditz-amaiera da; beste bi hitzak izenak dira.¦*-erunt* es una terminación verbal; las otras dos palabras son nombres.¦*-erunt* est une terminaison verbale ; les deux autres mots sont des noms.¦*-erunt* نهاية فعل، أمّا الكلمتان الأخريان فاسمان."],
 ["condidit","condo","consido do",1,"*con-* + *-didit*: *do* aditzaren konposatua. *Romulus urbem condidit*.¦*con-* + *-didit*: es un compuesto de *do*. *Romulus urbem condidit*.¦*con-* + *-didit* : c’est un composé de *do*. *Romulus urbem condidit*.¦*con-* + *-didit*: مركّب من *do*. *Romulus urbem condidit*."],
 ["potestate","potestas","possum potior",0,"*-tat-* + *-e*: 3. deklinabideko izen baten ablatiboa.¦*-tat-* + *-e*: ablativo de un nombre de la 3.ª declinación.¦*-tat-* + *-e* : ablatif d’un nom de la 3ᵉ déclinaison.¦*-tat-* + *-e*: Ablativus لاسم من التصريف الثالث."],
 ["egressus","egredior","ego gero",2,"Deponente baten partizipioa da: *e-* («kanpora») + *gressus* («urratsa»).¦Es el participio de un deponente: *e-* («fuera») + *gressus* («paso»).¦C’est le participe d’un déponent : *e-* (« dehors ») + *gressus* (« pas »).¦هو Participium لفعل Deponens: *e-* («خارجًا») + *gressus* («خطوة»)."]
].map(([f, k, o, a, h]) => { const x = by(k); return {s:f, w:f, o:opt(x, o, a), a, h:S(h), tr:x.m}; }));
})();
