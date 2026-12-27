/* OINARRIZKO HIZTEGIA · Zesarren eta Eutropioren testuetako hitzak (z) eta mitoetakoak (F)
   Lerroa: "enuntziatua | mota | eu¦es¦fr¦ar | hitz-familia eu¦es¦fr ('-' = bat ere ez)"
   mota: n <generoa> <deklinabidea> [pl] · v <jokoa: 1 2 3 4 m -> [dep] · a · num · pr · p <kasua> · c · ad
   Maiztasunak eta adibideak testuak.js-tik kalkulatzen dira (js/app.js, hzInfo). */
(() => {
const S = s => { const p = s.split("¦").map(x => x.trim()); if(p.length !== 4) throw new Error("hiztegia: " + s.slice(0,60)); return {eu:p[0], es:p[1], fr:p[2], ar:p[3]}; };
const G = [
["gerra", "c-rose", "Gerra¦La guerra¦La guerre¦الحرب", `
bellum, -i|n n 2|gerra¦guerra¦guerre¦حرب|errebelde¦bélico, rebelde¦belliqueux, rebelle
miles, militis|n m 3|soldadua¦soldado¦soldat¦جندي|militar¦militar¦militaire
hostis, hostis|n m 3|etsaia (gerran)¦enemigo (en la guerra)¦ennemi (à la guerre)¦عدوّ (في الحرب)|-¦hostil, hueste¦hostile
inimicus, -i|n m 2|etsaia (pertsonala)¦enemigo (personal)¦ennemi (personnel)¦عدوّ (شخصي)|-¦enemigo¦ennemi
exercitus, -us|n m 4|armada, gudarostea¦ejército¦armée¦جيش|-¦ejército¦-
legio, legionis|n f 3|legioa¦legión¦légion¦فيلق|legio¦legión¦légion
castra, -orum|n n 2 pl|kanpamentua¦campamento¦camp¦معسكر|gaztelu¦castro, castillo¦château
dux, ducis|n m 3|buruzagia, jenerala¦jefe, general¦chef, général¦قائد|duke¦duque¦duc
imperator, imperatoris|n m 3|jenerala; enperadorea¦general; emperador¦général ; empereur¦قائد؛ إمبراطور|enperadore¦emperador¦empereur
legatus, -i|n m 2|mandataria, enbaxadorea; legatua¦embajador; legado¦ambassadeur ; légat¦سفير؛ نائب القائد|-¦legado¦légat
eques, equitis|n m 3|zaldizkoa¦jinete¦cavalier¦فارس|-¦ecuestre¦équestre
pedes, peditis|n m 3|oinezko soldadua¦soldado de infantería¦fantassin¦جندي مشاة|peoi¦peón¦piéton
pugna, -ae|n f 1|borroka, gudua¦combate, batalla¦combat¦قتال|-¦pugna¦pugnace
proelium, -ii|n n 2|gudua¦combate, batalla¦combat, bataille¦معركة|-¦-¦-
arma, -orum|n n 2 pl|armak¦armas¦armes¦أسلحة|arma¦arma¦arme
gladius, -ii|n m 2|ezpata¦espada¦épée¦سيف|gladiadore¦gladiador¦gladiateur
signum, -i|n n 2|seinalea; ikurra, estandartea¦señal; estandarte¦signal ; enseigne¦إشارة؛ راية|seinale¦seña, signo¦signe
aquila, -ae|n f 1|arranoa; legioaren ikurra¦águila; insignia de la legión¦aigle ; enseigne de la légion¦نسر؛ راية الفيلق|-¦águila¦aigle
munitio, munitionis|n f 3|gotorlekua, defentsa-lana¦fortificación¦fortification¦تحصين|munizio¦munición¦munition
vallum, -i|n n 2|hesola, harresia¦empalizada, muralla¦palissade, rempart¦سياج، سور|-¦valla, intervalo¦intervalle
virtus, virtutis|n f 3|adorea; bertutea¦valor, valentía; virtud¦courage ; vertu¦شجاعة؛ فضيلة|bertute¦virtud¦vertu
fuga, -ae|n f 1|ihesa¦huida, fuga¦fuite¦هروب|fuga¦fuga¦fugue`],
["jendea", "c-lav", "Jendea eta agintea¦La gente y el poder¦Les gens et le pouvoir¦الناس والسلطة", `
vir, viri|n m 2|gizona¦hombre, varón¦homme¦رجل|biril¦viril¦viril
uxor, uxoris|n f 3|emaztea¦esposa¦épouse¦زوجة|-¦uxoricida¦uxoricide
mater, matris|n f 3|ama¦madre¦mère¦أمّ|matriarkatu¦madre, materno¦mère
filius, -ii|n m 2|semea¦hijo¦fils¦ابن|-¦hijo, filial¦fils
frater, fratris|n m 3|anaia, neba¦hermano¦frère¦أخ|fraide¦fraile, fraterno¦frère
soror, sororis|n f 3|arreba, ahizpa¦hermana¦sœur¦أخت|serora¦sor¦sœur
amicus, -i|n m 2|laguna, adiskidea¦amigo¦ami¦صديق|-¦amigo¦ami
dominus, -i|n m 2|jauna, nagusia¦señor, amo¦maître, seigneur¦سيّد|domeinu¦dueño, dominar¦dominer
deus, -i|n m 2|jainkoa¦dios¦dieu¦إله|-¦dios¦dieu
civis, civis|n m 3|hiritarra¦ciudadano¦citoyen¦مواطن|zibil¦civil¦civil
civitas, civitatis|n f 3|hiria; herria, estatua¦ciudad; pueblo, estado¦cité ; peuple, État¦مدينة؛ شعب، دولة|-¦ciudad¦cité
populus, -i|n m 2|herria¦pueblo¦peuple¦شعب|popular¦pueblo, popular¦peuple
plebs, plebis|n f 3|plebea, herri xehea¦plebe¦plèbe¦عامّة الشعب|plebe¦plebe¦plèbe
senatus, -us|n m 4|senatua¦senado¦sénat¦مجلس الشيوخ|senatu¦senado¦sénat
concilium, -ii|n n 2|batzarra¦asamblea, reunión¦assemblée¦اجتماع، مجلس|kontzilio¦concilio¦concile
princeps, principis|n m 3|nagusia, buruzagia¦jefe, el primero¦chef, le premier¦زعيم|printze¦príncipe¦prince
rex, regis|n m 3|erregea¦rey¦roi¦ملك|errege¦rey¦roi
regnum, -i|n n 2|erresuma¦reino¦royaume¦مملكة|erreinu¦reino¦règne
imperium, -ii|n n 2|agintea, boterea; inperioa¦mando, poder; imperio¦commandement, pouvoir ; empire¦سلطة؛ إمبراطورية|inperio¦imperio¦empire
lex, legis|n f 3|legea¦ley¦loi¦قانون|lege¦ley¦loi
libertas, libertatis|n f 3|askatasuna¦libertad¦liberté¦حرّية|-¦libertad¦liberté
pax, pacis|n f 3|bakea¦paz¦paix¦سلام|bake¦paz¦paix
multitudo, multitudinis|n f 3|jendetza, multzoa¦multitud¦multitude, foule¦حشد، كثرة|-¦multitud¦multitude`],
["mundua", "c-sky", "Lekuak, denbora eta gauzak¦Lugares, tiempo y cosas¦Lieux, temps et choses¦الأماكن والزمن والأشياء", `
urbs, urbis|n f 3|hiria; Erroma¦ciudad; Roma¦ville ; Rome¦مدينة؛ روما|urbano¦urbano¦urbain
oppidum, -i|n n 2|hiri gotortua¦ciudad fortificada¦place forte¦مدينة محصّنة|-¦-¦-
provincia, -ae|n f 1|probintzia¦provincia¦province¦مقاطعة|probintzia¦provincia¦province
flumen, fluminis|n n 3|ibaia¦río¦fleuve¦نهر|-¦fluvial¦fluvial
mare, maris|n n 3|itsasoa¦mar¦mer¦بحر|marinel¦mar, marino¦mer
mons, montis|n m 3|mendia¦monte, montaña¦mont, montagne¦جبل|-¦monte¦mont
ager, agri|n m 2|soroa, landa; lurraldea¦campo; territorio¦champ ; territoire¦حقل؛ أرض|-¦agrario, agricultura¦agraire, agriculture
iter, itineris|n n 3|bidea, bidaia; martxa¦camino, viaje; marcha¦chemin, trajet ; marche¦طريق، مسير|-¦itinerario¦itinéraire
navis, navis|n f 3|ontzia¦nave, barco¦navire¦سفينة|nabigatu¦nave, navegar¦navire, naviguer
equus, -i|n m 2|zaldia¦caballo¦cheval¦حصان|-¦equino, equitación¦équitation
dies, diei|n m 5|eguna¦día¦jour¦يوم|-¦día, diario¦midi
nox, noctis|n f 3|gaua¦noche¦nuit¦ليل|-¦noche, nocturno¦nuit
annus, -i|n m 2|urtea¦año¦an, année¦سنة|-¦año, anual¦an, année
res, rei|n f 5|gauza, kontua¦cosa, asunto¦chose, affaire¦شيء، أمر|errepublika¦república, real¦république, réel
causa, -ae|n f 1|kausa, arrazoia¦causa, motivo¦cause, raison¦سبب|gauza, kausa¦cosa, causa¦chose, cause
pars, partis|n f 3|zatia; aldea¦parte; lado¦partie ; côté¦جزء؛ جهة|parte¦parte¦part
genus, generis|n n 3|mota; leinua¦clase, género; linaje¦genre, espèce ; race¦نوع؛ نسب|genero¦género¦genre
nomen, nominis|n n 3|izena¦nombre¦nom¦اسم|nominatibo¦nombre, nominal¦nom
corpus, corporis|n n 3|gorputza¦cuerpo¦corps¦جسد|gorputz¦cuerpo¦corps
caput, capitis|n n 3|burua¦cabeza¦tête¦رأس|kapital¦cabo, capital¦chef, capital
manus, -us|n f 4|eskua; soldadu-taldea¦mano; grupo de soldados¦main ; troupe¦يد؛ مجموعة جنود|manipulatu¦mano, manual¦main
vox, vocis|n f 3|ahotsa; hitza¦voz; palabra¦voix ; parole¦صوت؛ كلمة|boz¦voz¦voix
lingua, -ae|n f 1|hizkuntza; mihia¦lengua¦langue¦لغة؛ لسان|-¦lengua, lingüística¦langue
anima, -ae|n f 1|arima¦alma¦âme¦روح|arima¦alma, ánima¦âme
mors, mortis|n f 3|heriotza¦muerte¦mort¦موت|-¦muerte, mortal¦mort
voluntas, voluntatis|n f 3|borondatea¦voluntad¦volonté¦إرادة|borondate¦voluntad¦volonté
fames, famis|n f 3|gosea¦hambre¦faim¦جوع|-¦hambre¦faim, famine
aurum, -i|n n 2|urrea¦oro¦or¦ذهب|-¦oro, áureo¦or
frumentum, -i|n n 2|garia, alea¦trigo, grano¦blé¦قمح|-¦-¦froment
spectaculum, -i|n n 2|ikuskizuna¦espectáculo¦spectacle¦عرض، مشهد|espektakulu¦espectáculo¦spectacle`],
["izenondoak", "c-butter", "Izenondoak eta zenbakiak¦Adjetivos y números¦Adjectifs et nombres¦الصفات والأعداد", `
magnus, -a, -um|a|handia¦grande¦grand¦كبير|magnitude¦magno, magnitud¦magnitude
multus, -a, -um|a|asko, ugari¦mucho¦beaucoup de, nombreux¦كثير|multinazional¦mucho, múltiple¦multiple
paucus, -a, -um|a|gutxi¦poco¦peu de, peu nombreux¦قليل|-¦poco¦peu
omnis, -e|a|guztia, osoa¦todo, entero¦tout, entier¦كلّ|autobus¦autobús, omnívoro¦autobus, omnivore
reliquus, -a, -um|a|gainerakoa, beste guztiak¦restante, los demás¦restant, le reste de¦الباقي|erlikia¦reliquia¦relique
alius, alia, aliud|pr|bestea, beste bat¦otro¦autre¦آخر|-¦ajeno, alienar¦aliéner
fortis, -e|a|ausarta; indartsua¦valiente; fuerte¦courageux ; fort¦شجاع؛ قوي|-¦fuerte¦fort
summus, -a, -um|a|gorena, handiena¦el más alto, supremo¦le plus haut, suprême¦الأعلى|suma¦suma, sumo¦somme
communis, -e|a|komuna, guztiona¦común¦commun¦مشترك|komun¦común¦commun
publicus, -a, -um|a|publikoa¦público¦public¦عامّ|publiko¦público¦public
similis, -e|a|antzekoa¦parecido, semejante¦semblable¦شبيه|-¦símil, semejante¦similaire
vicinus, -a, -um|a|hurbila; auzokoa¦cercano; vecino¦proche ; voisin¦قريب؛ جار|-¦vecino¦voisin
humanus, -a, -um|a|gizatiarra, gizakiarena¦humano¦humain¦إنساني|humanismo¦humano¦humain
meus, -a, -um|a|nirea¦mi, mío¦mon, le mien¦لي (ياء المتكلّم)|-¦mío¦mon
noster, nostra, nostrum|a|gurea; (*nostri*) gureak¦nuestro; (*nostri*) los nuestros¦notre ; (*nostri*) les nôtres¦لنا؛ (*nostri*) جنودنا|-¦nuestro¦notre
suus, -a, -um|a|berea, beraiena¦su, suyo¦son, leur¦له، لهم (يعود على الفاعل)|-¦suyo¦son
unus, -a, -um|num|bat¦uno¦un¦واحد|unibertso¦uno, universo¦un
primus, -a, -um|num|lehena¦primero¦premier¦أوّل|-¦primo, primero¦printemps
secundus, -a, -um|num|bigarrena¦segundo¦deuxième, second¦ثانٍ|segundo¦segundo¦second
tres, tria|num|hiru¦tres¦trois¦ثلاثة|-¦tres¦trois
decem|num|hamar¦diez¦dix¦عشرة|dezimal¦diez, decimal¦dix
centum|num|ehun¦cien¦cent¦مئة|zentimo¦cien, céntimo¦cent
mille, (pl.) milia, -ium|num|mila¦mil¦mille¦ألف|mila¦mil¦mille`],
["aditzak", "c-mint", "Aditzak¦Los verbos¦Les verbes¦الأفعال", `
sum, esse, fui|v -|izan, egon¦ser, estar, haber¦être¦كان، يكون|esentzia¦ser, esencia¦essence
absum, abesse, afui|v -|urrun egon, falta izan¦estar lejos, faltar¦être loin, être absent¦ابتعد، غاب|absentzia¦ausencia¦absence
possum, posse, potui|v -|ahal izan¦poder¦pouvoir¦استطاع|botere¦poder¦pouvoir
volo, velle, volui|v -|nahi izan¦querer¦vouloir¦أراد|borondate¦voluntad¦vouloir
nolo, nolle, nolui|v -|nahi ez izan¦no querer¦ne pas vouloir¦لم يُرِد|-¦-¦-
do, dare, dedi, datum|v 1|eman¦dar¦donner¦أعطى|datu¦dar, dato¦date
habeo, -ere, habui, habitum|v 2|eduki, izan¦tener¦avoir¦امتلك|-¦haber, hábito¦avoir
facio, -ere, feci, factum|v m|egin¦hacer¦faire¦فعل، صنع|faktore¦hacer, factor¦faire
ago, -ere, egi, actum|v 3|egin, aritu; eraman¦hacer, tratar; conducir¦faire, agir ; mener¦عمل، قاد|akta, agente¦acta, agente¦agir, acte
gero, -ere, gessi, gestum|v 3|egin, eraman (*bellum*: gerra egin)¦llevar a cabo (*bellum*: hacer la guerra)¦accomplir (*bellum* : faire la guerre)¦أدار (*bellum*: خاض الحرب)|gestio¦gestión, gesto¦geste
dico, -ere, dixi, dictum|v 3|esan¦decir¦dire¦قال|diktadore¦decir, dictar¦dire
inquam, inquit|v -|esan (aipamenetan)¦decir (en citas)¦dire (dans les citations)¦قال (عند الاقتباس)|-¦-¦-
voco, -are, vocavi, vocatum|v 1|deitu¦llamar¦appeler¦دعا، سمّى|bokatibo¦vocación, vocativo¦vocation
appello, -are, appellavi, appellatum|v 1|deitu, izendatu¦llamar, nombrar¦appeler, nommer¦سمّى|apelatu¦apelar, apellido¦appeler
respondeo, -ere, respondi, responsum|v 2|erantzun¦responder¦répondre¦أجاب|-¦responder¦répondre
iubeo, -ere, iussi, iussum|v 2|agindu¦ordenar, mandar¦ordonner¦أمر|-¦-¦-
peto, -ere, petivi, petitum|v 3|eskatu; joan, eraso¦pedir; dirigirse a, atacar¦demander ; gagner, attaquer¦طلب؛ قصد، هاجم|petizio¦pedir, petición¦pétition
iudico, -are, iudicavi, iudicatum|v 1|epaitu, iritzi¦juzgar, considerar¦juger, estimer¦حكم، اعتبر|-¦juzgar, judicial¦juger
cognosco, -ere, cognovi, cognitum|v 3|ezagutu, jakin¦conocer, enterarse de¦connaître, apprendre¦عرف، علم بـ|-¦conocer, cognitivo¦connaître
venio, -ire, veni, ventum|v 4|etorri, iritsi¦venir, llegar¦venir, arriver¦جاء، وصل|abentura¦venir, aventura¦venir, aventure
convenio, -ire, conveni, conventum|v 4|bildu, elkartu¦reunirse¦se réunir¦اجتمع|konbenio¦convenio, convento¦convenir
invenio, -ire, inveni, inventum|v 4|aurkitu¦encontrar¦trouver¦وجد|-¦inventar¦inventer
procedo, -ere, processi, processum|v 3|aurrera egin¦avanzar¦avancer¦تقدّم|prozesu¦proceder, proceso¦procéder, procès
transeo, transire, transii, transitum|v -|zeharkatu, igaro¦cruzar, pasar¦traverser, passer¦عبر|trantsizio¦tránsito, transición¦transition
redeo, redire, redii, reditum|v -|itzuli¦volver, regresar¦revenir¦عاد|-¦-¦-
sequor, sequi, secutus sum|v 3 dep|jarraitu¦seguir¦suivre¦تبع|segitu¦seguir, secuencia¦suivre, séquence
conscendo, -ere, conscendi, conscensum|v 3|igo; ontziratu¦subir; embarcar¦monter ; embarquer¦صعد؛ ركب|-¦ascender¦ascension
fugio, -ere, fugi|v m|ihes egin¦huir¦fuir¦هرب|errefuxiatu¦huir, refugio¦fuir, refuge
mitto, -ere, misi, missum|v 3|bidali¦enviar¦envoyer¦أرسل|meza, misio¦misa, misión¦mettre, mission
duco, -ere, duxi, ductum|v 3|eraman, gidatu¦conducir, llevar¦conduire, mener¦قاد|akueduktu¦conducir, acueducto¦conduire, aqueduc
produco, -ere, produxi, productum|v 3|aurrera atera, aurkeztu¦hacer salir, llevar ante¦faire sortir, amener devant¦أخرج، أحضر أمام|produktu¦producir, producto¦produire
fero, ferre, tuli, latum|v -|eraman, ekarri; jasan¦llevar, traer; soportar¦porter, apporter ; supporter¦حمل؛ تحمّل|transferentzia¦transferir¦transférer
infero, inferre, intuli, illatum|v -|barrura eraman (*bellum*: gerra egin)¦llevar a (*bellum*: declarar la guerra)¦porter dans (*bellum* : faire la guerre à)¦حمل إلى (*bellum*: شنّ الحرب)|-¦inferir¦inférer
capio, -ere, cepi, captum|v m|hartu, harrapatu¦coger, tomar, capturar¦prendre, capturer¦أخذ، أسر، استولى على|kapaz¦captar, capaz¦captif, capable
accipio, -ere, accepi, acceptum|v m|jaso, hartu¦recibir, aceptar¦recevoir, accepter¦تلقّى، قبل|-¦aceptar¦accepter
recipio, -ere, recepi, receptum|v m|jaso; (*se*) atzera egin¦recibir; (*se*) retirarse¦recevoir ; (*se*) se retirer¦تلقّى؛ (*se*) انسحب|errezeta¦recibir, receta¦recevoir, recette
trado, -ere, tradidi, traditum|v 3|entregatu; kontatu¦entregar; transmitir, contar¦livrer ; transmettre, raconter¦سلّم؛ روى|tradizio¦tradición, traición¦tradition, trahison
praesto, -are, praestiti|v 1|eman, bete¦prestar, cumplir¦fournir, accomplir¦أدّى، قدّم|prestatu¦prestar¦prêter
proicio, -ere, proieci, proiectum|v m|jaurti, bota¦lanzar, arrojar¦jeter, lancer¦رمى، قذف|proiektu¦proyecto¦projet
relinquo, -ere, reliqui, relictum|v 3|utzi, abandonatu¦dejar, abandonar¦laisser, abandonner¦ترك|-¦-¦-
paro, -are, paravi, paratum|v 1|prestatu¦preparar¦préparer¦أعدّ|aparatu¦preparar, aparato¦préparer, appareil
laboro, -are, laboravi, laboratum|v 1|lan egin; larri ibili¦trabajar; estar en apuros¦travailler ; être en difficulté¦عمل؛ كان في ضيق|laborari¦labor, labrar¦labourer
divido, -ere, divisi, divisum|v 3|banatu, zatitu¦dividir¦diviser¦قسّم|dibisio¦dividir, división¦diviser
libero, -are, liberavi, liberatum|v 1|askatu¦liberar¦libérer¦حرّر|-¦librar, liberar¦livrer, libérer
defendo, -ere, defendi, defensum|v 3|defendatu¦defender¦défendre¦دافع عن|defendatu¦defender¦défendre
pugno, -are, pugnavi, pugnatum|v 1|borrokatu¦luchar¦combattre¦قاتل|-¦pugnar, impugnar¦répugner
oppugno, -are, oppugnavi, oppugnatum|v 1|eraso (hiri bati, kanpamentu bati)¦atacar, asaltar (una plaza)¦attaquer, assiéger (une place)¦هاجم (مدينة أو معسكرًا)|-¦-¦-
obsideo, -ere, obsedi, obsessum|v 2|setiatu¦sitiar, asediar¦assiéger¦حاصر|obsesio¦obsesión¦obsession
occupo, -are, occupavi, occupatum|v 1|okupatu, hartu¦ocupar, tomar¦occuper, prendre¦احتلّ|okupatu¦ocupar¦occuper
vinco, -ere, vici, victum|v 3|garaitu, irabazi¦vencer¦vaincre¦غلب، انتصر|-¦vencer, invicto¦vaincre
interficio, -ere, interfeci, interfectum|v m|hil¦matar¦tuer¦قتل|-¦-¦-
occido, -ere, occidi, occisum|v 3|hil¦matar¦tuer¦قتل|-¦-¦-
caedo, -ere, cecidi, caesum|v 3|ebaki; hil, suntsitu¦cortar; matar, derrotar¦couper ; tuer, écraser¦قطع؛ قتل، سحق|-¦homicida¦homicide`],
["txikiak", "c-peach", "Hitz txikiak: loturak, izenordainak, adberbioak¦Palabras pequeñas: nexos, pronombres, adverbios¦Petits mots : liaisons, pronoms, adverbes¦الكلمات الصغيرة: روابط وضمائر وظروف", `
et|c|eta¦y¦et¦و
atque (ac)|c|eta, eta gainera¦y, y además¦et, et aussi¦و، وأيضًا
neque (nec)|c|eta ez, ezta ere¦y no, ni¦et ne pas, ni¦ولا
aut|c|edo¦o¦ou¦أو
sed|c|baina; baizik¦pero; sino¦mais¦لكن؛ بل
itaque|ad|beraz, hortaz¦así pues, por tanto¦c’est pourquoi, donc¦لذلك، إذن
ut|c|(+ subj.) -tzeko, -(e)la, non; (+ ind.) bezala, -nean¦(+ subj.) para que, que; (+ ind.) como, cuando¦(+ subj.) pour que, que ; (+ ind.) comme, quand¦(مع Subiunctivus) لكي، أن، حتّى؛ (مع Indicativus) كما، عندما
cum|c|-nean; -nez gero; arren¦cuando; como, porque; aunque¦quand ; comme, puisque ; bien que¦عندما؛ لأنّ؛ مع أنّ
quod|c|-lako; -(e)la¦porque; que, el hecho de que¦parce que ; que, le fait que¦لأنّ؛ أنّ
nisi|c|ez bada; izan ezik¦si no; excepto¦si… ne pas ; sauf¦إن لم؛ إلّا
qui, quae, quod|pr|(zein)… -(e)n¦que, el cual, quien¦qui, que, lequel¦الذي، التي
hic, haec, hoc|pr|hau¦este¦celui-ci, ce… -ci¦هذا
is, ea, id|pr|hura; hori¦ese, aquel; él¦ce ; il, lui¦ذلك؛ هو
ille, illa, illud|pr|hura¦aquel¦celui-là, ce… -là¦ذاك
ipse, ipsa, ipsum|pr|bera¦él mismo, en persona¦lui-même¦هو نفسه
se, sui, sibi|pr|bere burua, bera¦se, sí mismo¦se, soi, lui-même¦نفسه (يعود على الفاعل)
ego, mei, mihi, me|pr|ni¦yo¦je, moi¦أنا
quidam, quaedam, quoddam|pr|bat, halako bat¦un, cierto¦un, un certain¦أحدهم، بعض
nihil|pr|ezer ez¦nada¦rien¦لا شيء
in|p acc abl|(+ abl.) -(e)n; (+ akus.) -(e)ra, aurka¦(+ abl.) en; (+ ac.) a, hacia, contra¦(+ abl.) dans, en ; (+ acc.) vers, contre¦(+ Abl.) في؛ (+ Acc.) إلى، ضدّ
ad|p acc|-(e)ra; ondoan¦a, hacia, hasta; junto a¦à, vers, jusqu’à ; près de¦إلى، حتّى؛ عند
a, ab|p abl|-tik; (pasiboan) -k¦de, desde; (en pasiva) por¦de, depuis ; (au passif) par¦من؛ (في المجهول) من قِبَل
e, ex|p abl|-tik (barrutik)¦de, desde (dentro)¦de, hors de¦من (داخل)
de|p abl|-ri buruz; -tik¦sobre, acerca de; de¦au sujet de ; de¦عن، حول؛ من
cum|p abl|-ekin¦con¦avec¦مع
sine|p abl|gabe¦sin¦sans¦دون
pro|p abl|aurrean; alde¦delante de; en favor de¦devant ; pour, en faveur de¦أمام؛ من أجل
inter|p acc|artean¦entre¦entre, parmi¦بين
intra|p acc|barruan¦dentro de¦à l’intérieur de¦داخل
post|p acc|ondoren; atzean¦después de; detrás de¦après ; derrière¦بعد؛ خلف
propter|p acc|-(r)engatik¦por, a causa de¦à cause de¦بسبب
per|p acc|zehar; bidez¦a través de; por medio de¦à travers ; au moyen de¦عبر؛ بواسطة
apud|p acc|ondoan, etxean¦junto a, en casa de¦auprès de, chez¦عند، لدى
non|ad|ez¦no¦ne… pas¦لا، ليس
ibi|ad|han¦allí¦là, là-bas¦هناك
iam|ad|jada, dagoeneko¦ya¦déjà¦قد، الآن
hodie|ad|gaur¦hoy¦aujourd’hui¦اليوم
tum|ad|orduan¦entonces¦alors¦حينئذ
interea|ad|bitartean¦mientras tanto¦pendant ce temps¦في أثناء ذلك
deinde|ad|gero, ondoren¦después, luego¦ensuite¦بعد ذلك
postea|ad|geroago, gero¦después, más tarde¦après, plus tard¦فيما بعد
diu|ad|denbora luzez¦durante mucho tiempo¦longtemps¦طويلًا
fortiter|ad|kementsu, adorez¦con valentía¦courageusement¦بشجاعة`]
];

const W = [];
const add = (r, id) => {
    const [la, k, m, d] = r.split("|");
    const f = d ? d.split("¦").map(x => x.trim()) : ["-","-","-"];
    if(!m || f.length !== 3) throw new Error("hiztegia: " + r);
    const w = la.split(/[ ,;(]/)[0].toLowerCase();
    W.push({id:W.some(x => x.w === w) ? w+"2" : w, w, la, k:k.split(" "), m:S(m), d:{eu:f[0], es:f[1], fr:f[2]}, g:id});
};
const groups = G.map(([id, c, n, rows]) => { rows.trim().split("\n").forEach(r => add(r, id)); return {id, c, n:S(n)}; });
/* mitoetako hitzak (DBH 4): talde berberetan sartzen dira / palabras de los mitos, en los mismos grupos */
const F = {
gerra:`
scutum, -i|n n 2|ezkutua¦escudo¦bouclier¦ترس|ezkutu¦escudo¦écu
sagitta, -ae|n f 1|gezia¦flecha¦flèche¦سهم|-¦saeta, sagitario¦sagittaire`,
jendea:`
pater, patris|n m 3|aita¦padre¦père¦أب|-¦padre, paterno¦père, paternel
filia, -ae|n f 1|alaba¦hija¦fille¦ابنة|-¦hija, filial¦fille, filial
puer, pueri|n m 2|mutikoa, umea¦niño, muchacho¦garçon, enfant¦صبيّ|-¦pueril¦puéril
puella, -ae|n f 1|neska¦muchacha¦jeune fille¦فتاة
femina, -ae|n f 1|emakumea¦mujer¦femme¦امرأة|feminismo¦hembra, femenino¦femme, féminin
poeta, -ae|n m 1|olerkaria, poeta¦poeta¦poète¦شاعر|poeta¦poeta¦poète
nympha, -ae|n f 1|ninfa¦ninfa¦nymphe¦حورية|ninfa¦ninfa¦nymphe
inferi, -orum|n m 2 pl|infernua, hildakoen mundua¦los infiernos, el mundo de los muertos¦les Enfers, le monde des morts¦العالم السفلي، عالم الأموات|infernu¦infierno, inferior¦enfer, inférieur`,
mundua:`
patria, -ae|n f 1|aberria, sorterria¦patria¦patrie¦وطن|-¦patria¦patrie
insula, -ae|n f 1|uhartea¦isla¦île¦جزيرة|penintsula¦isla, península¦île, péninsule
terra, -ae|n f 1|lurra¦tierra¦terre¦أرض|-¦tierra, terrestre¦terre, terrestre
caelum, -i|n n 2|zerua¦cielo¦ciel¦سماء|zeru¦cielo, celeste¦ciel, céleste
sol, solis|n m 3|eguzkia¦sol¦soleil¦شمس|solstizio¦sol, solsticio¦soleil, solstice
lux, lucis|n f 3|argia¦luz¦lumière¦ضوء|-¦luz, lúcido¦lucide
aqua, -ae|n f 1|ura¦agua¦eau¦ماء|akuario¦agua, acuario¦eau, aquarium
silva, -ae|n f 1|basoa¦bosque¦forêt¦غابة|-¦selva, silvestre¦sylvestre
via, -ae|n f 1|bidea¦camino¦chemin, route¦طريق|-¦vía¦voie
flos, floris|n m 3|lorea¦flor¦fleur¦زهرة|lore¦flor, floral¦fleur, floral
laurus, -i|n f 2|ereinotza¦laurel¦laurier¦شجر الغار|-¦laurel¦laurier
malum, -i|n n 2|sagarra¦manzana¦pomme¦تفّاحة
cera, -ae|n f 1|argizaria¦cera¦cire¦شمع|-¦cera¦cire
penna, -ae|n f 1|luma¦pluma¦plume¦ريشة
ala, -ae|n f 1|hegoa, hegala¦ala¦aile¦جناح|-¦ala¦aile
serpens, serpentis|n f 3|sugea¦serpiente¦serpent¦أفعى|-¦serpiente¦serpent
oculus, -i|n m 2|begia¦ojo¦œil¦عين|okulista¦ojo, ocular¦œil, oculaire
capillus, -i|n m 2|ilea¦cabello, pelo¦cheveu¦شعر|kapilar¦cabello, capilar¦cheveu, capillaire
sanguis, sanguinis|n m 3|odola¦sangre¦sang¦دم|-¦sangre, sanguíneo¦sang, sanguin
saxum, -i|n n 2|harria, haitza¦piedra, roca¦pierre, rocher¦صخرة
speculum, -i|n n 2|ispilua¦espejo¦miroir¦مرآة|ispilu¦espejo¦spéculaire
imago, imaginis|n f 3|irudia¦imagen, reflejo¦image, reflet¦صورة، انعكاس|imajina¦imagen¦image
lyra, -ae|n f 1|lira¦lira¦lyre¦قيثارة|lira¦lira¦lyre
verbum, -i|n n 2|hitza¦palabra¦mot, parole¦كلمة|berba¦verbo¦verbe
mensis, mensis|n m 3|hilabetea¦mes¦mois¦شهر|-¦mes, mensual¦mois, mensuel
auxilium, -ii|n n 2|laguntza¦ayuda, auxilio¦aide, secours¦مساعدة|-¦auxilio¦auxiliaire`,
izenondoak:`
tuus, -a, -um|a|zurea, zure¦tuyo, tu¦ton, le tien¦لكَ، ملكك|-¦tuyo¦ton
liber, libera, liberum|a|askea¦libre¦libre¦حرّ|libre¦libre¦libre
laetus, -a, -um|a|pozik, alaia¦contento, alegre¦joyeux, content¦مسرور
clarus, -a, -um|a|ospetsua; argia¦famoso; claro¦célèbre ; clair¦مشهور؛ واضح|-¦claro¦clair
aureus, -a, -um|a|urrezkoa¦de oro, dorado¦d’or, doré¦ذهبيّ|-¦áureo¦auréole
medius, -a, -um|a|erdikoa¦medio, de en medio¦du milieu¦أوسط|-¦medio¦médian
alatus, -a, -um|a|hegoduna, hegalduna¦alado, con alas¦ailé¦مجنّح|-¦alado¦ailé
sex|num|sei¦seis¦six¦ستّة|-¦seis¦six`,
aditzak:`
amo, -are, amavi, amatum|v 1|maitatu, maite izan¦amar¦aimer¦أحبّ|-¦amar, amante¦aimer, amant
video, -ere, vidi, visum|v 2|ikusi¦ver¦voir¦رأى|bideo¦ver, visión¦voir, vision
vivo, -ere, vixi, victum|v 3|bizi izan¦vivir¦vivre¦عاش|-¦vivir¦vivre
audio, -ire, audivi, auditum|v 4|entzun¦oír, escuchar¦entendre, écouter¦سمع|auditorio¦oír, audición¦audition
specto, -are, spectavi, spectatum|v 1|begiratu¦mirar¦regarder¦نظر إلى|-¦espectador¦spectateur
canto, -are, cantavi, cantatum|v 1|abestu, kantatu¦cantar¦chanter¦غنّى|kantatu¦cantar¦chanter
quaero, -ere, quaesivi, quaesitum|v 3|bilatu; galdetu¦buscar; preguntar¦chercher ; demander¦بحث عن؛ سأل|-¦querer, cuestión¦quérir, question
amitto, -ere, amisi, amissum|v 3|galdu¦perder¦perdre¦فقد
reddo, -ere, reddidi, redditum|v 3|itzuli, bihurtu¦devolver¦rendre¦أعاد|errenta¦rendir, renta¦rendre, rente
rapio, -ere, rapui, raptum|v m|bahitu, eraman¦raptar, llevarse¦enlever, ravir¦خطف|-¦raptar, rapto¦rapt, ravir
muto, -are, mutavi, mutatum|v 1|aldatu, bihurtu¦cambiar, transformar¦changer, transformer¦غيّر، حوّل|mutazio¦mudar, mutación¦muer, mutation
verto, -ere, verti, versum|v 3|biratu, itzuli¦volver, girar¦tourner¦أدار|bertsio¦verter, versión¦verser, version
moveo, -ere, movi, motum|v 2|mugitu; hunkitu¦mover; conmover¦bouger ; émouvoir¦حرّك؛ أثّر في|motore¦mover, motor¦mouvoir, moteur
moneo, -ere, monui, monitum|v 2|ohartarazi, gomendatu¦advertir, aconsejar¦avertir, conseiller¦حذّر، نصح|monitore¦monitor, amonestar¦moniteur
mordeo, -ere, momordi, morsum|v 2|kosk egin¦morder¦mordre¦عضّ|-¦morder¦mordre
curro, -ere, cucurri, cursum|v 3|korrika egin¦correr¦courir¦ركض|kurtso¦correr, curso¦courir, cours
cado, -ere, cecidi, casum|v 3|erori¦caer¦tomber¦سقط|-¦caer, caduco¦caduc
descendo, -ere, descendi, descensum|v 3|jaitsi¦bajar, descender¦descendre¦نزل|-¦descender¦descendre
evolo, -are, evolavi, evolatum|v 1|hegan irten¦salir volando¦s’envoler¦طار خارجًا
debeo, -ere, debui, debitum|v 2|behar izan; zor izan¦deber¦devoir¦وجب عليه؛ دان بـ|-¦deber, débito¦devoir, débit
desidero, -are, desideravi, desideratum|v 1|faltan bota, desiratu¦echar de menos, desear¦regretter, désirer¦اشتاق إلى، رغب في|-¦desiderativo¦désirer
custodio, -ire, custodivi, custoditum|v 4|zaindu¦vigilar, guardar¦garder, surveiller¦حرس|kustodia¦custodiar¦-
solvo, -ere, solvi, solutum|v 3|urtu; askatu¦derretir; soltar¦faire fondre ; délier¦أذاب؛ حلّ|disolbatu¦solución, disolver¦solution, dissoudre
carpo, -ere, carpsi, carptum|v 3|bildu, hartu¦coger, recoger¦cueillir¦قطف
gusto, -are, gustavi, gustatum|v 1|dastatu¦probar¦goûter¦ذاق|gustatu¦gustar¦goûter
fulgeo, -ere, fulsi|v 2|distira egin¦brillar¦briller¦لمع|-¦fulgor¦fulgurant
abscido, -ere, abscidi, abscisum|v 3|moztu¦cortar¦couper¦قطع`,
txikiak:`
autem|c|berriz, ordea¦en cambio, pero¦quant à, mais¦أمّا، لكن
igitur|c|beraz, hortaz¦por tanto, así pues¦donc¦إذن
sicut|c|bezala¦como, igual que¦comme, ainsi que¦كما، مثل
quoque|ad|ere¦también¦aussi¦أيضًا
statim|ad|berehala¦enseguida¦aussitôt¦فورًا
celeriter|ad|azkar, bizkor¦rápidamente¦rapidement¦بسرعة|-¦celeridad, acelerar¦célérité, accélérer
tandem|ad|azkenean¦por fin¦enfin¦أخيرًا
iterum|ad|berriro¦de nuevo, otra vez¦de nouveau¦من جديد|-¦reiterar¦réitérer
prope|p acc|ondoan, hurbil¦cerca de¦près de¦قرب
tu, tui|pr|zu, hi¦tú¦tu, toi¦أنتَ، أنتِ|-¦tú¦tu`
};
const zN = W.length;
Object.entries(F).forEach(([g, rows]) => rows.trim().split("\n").forEach(r => add(r, g)));
W.forEach((x, i) => { x.z = i < zN; });

LATINA.hz = {
 groups, W,
 title:S("Oinarrizko hiztegia¦Vocabulario básico¦Vocabulaire de base¦المفردات الأساسية"),
 short:S("Hiztegia¦Vocabulario¦Vocabulaire¦المفردات"),
 lead:S("Webguneko testuetan gehien agertzen diren hitzak eta azterketarako oinarrizkoak. Bakoitzak bere enuntziatua, esanahia eta hitz-familia ditu.¦Las palabras que más salen en los textos de esta web, con otras básicas para el examen. Cada una lleva su enunciado, su significado y su familia de palabras.¦Les mots les plus fréquents des textes de ce site, et d’autres mots de base pour l’examen. Chacun avec sa forme de dictionnaire, son sens et sa famille de mots.¦أكثر الكلمات ورودًا في نصوص هذا الموقع مع كلمات أساسية أخرى للامتحان. لكلّ كلمة صيغتها المعجمية ومعناها وعائلتها."),
 card:S("Mitoetako, Zesarren eta Eutropioren hitzak, errepaso-kartekin.¦Las palabras de los mitos, de César y de Eutropio, con tarjetas de repaso.¦Les mots des mythes, de César et d’Eutrope, avec des cartes de révision.¦كلمات الأساطير وقيصر وأوتروبيوس مع بطاقات للمراجعة."),
 words:S("hitz¦palabras¦mots¦كلمة"),
 cov:S("{n} hitz hauekin webguneko testuetako 10 hitzetatik {p} inguru ezagutuko dituzu.¦Con estas {n} palabras reconocerás unas {p} de cada 10 palabras de los textos de la web.¦Avec ces {n} mots, tu reconnaîtras environ {p} mots sur 10 dans les textes du site.¦بهذه الكلمات ({n}) ستتعرّف على نحو {p} من كلّ 10 كلمات في نصوص الموقع."),
 dH:S("Zein testutarako?¦¿Para qué textos?¦Pour quels textes ?¦لأيّ نصوص؟"),
 dk:{f:S("Mitoak latin errazean¦Mitos en latín sencillo¦Mythes en latin facile¦أساطير بلاتينية سهلة"), z:S("Zesar eta Eutropio¦César y Eutropio¦César et Eutrope¦قيصر وأوتروبيوس")},
 covF:S("{n} hitz hauekin bost mitoak irakur ditzakezu; izen bereziak bakarrik falta dira.¦Con estas {n} palabras puedes leer los cinco mitos: solo faltan los nombres propios.¦Avec ces {n} mots, tu peux lire les cinq mythes : il ne manque que les noms propres.¦بهذه الكلمات ({n}) تستطيع قراءة الأساطير الخمس: لا ينقص سوى أسماء الأعلام."),
 hF:S("mitoetako hitzak¦palabras de los mitos¦mots des mythes¦كلمات الأساطير"),
 lF:S("Mitoetakoak¦De los mitos¦Des mythes¦كلمات الأساطير"),
 toF:S("Mitoetako hitzak ikasi¦Aprender las palabras de los mitos¦Apprendre les mots des mythes¦تعلّم كلمات الأساطير"),
 hD:S("Latinezko hitz bat, zure hizkuntzako bi¦Una palabra latina, dos palabras tuyas¦Un mot latin, deux mots à toi¦كلمة لاتينية واحدة وكلمتان في لغة اليوم"),
 pD:S("Latinezko hitz bera bi bidetatik irits daiteke hizkuntza erromanikoetara. **Herri-hitza** ahoz ahokoa da: mendez mende aldatu da. **Hitz landua** liburuetatik hartu da beranduago, eta latinezkoaren antz handiagoa du. Euskarak ere latinezko mailegu zaharrak ditu.¦Una misma palabra latina puede llegar a las lenguas románicas por dos caminos. La **palabra patrimonial** pasó de boca en boca y fue cambiando durante siglos. El **cultismo** se tomó más tarde de los libros y se parece más al latín. El euskera también tiene préstamos antiguos del latín.¦Un même mot latin peut arriver dans les langues romanes par deux chemins. Le **mot populaire** est passé de bouche en bouche et a changé au fil des siècles. Le **mot savant** a été pris plus tard dans les livres et ressemble davantage au latin. Le basque a aussi d’anciens emprunts au latin.¦قد تصل الكلمة اللاتينية نفسها إلى اللغات الرومانسية بطريقين. **الكلمة الشعبية** انتقلت من فم إلى فم وتغيّرت عبر القرون. أمّا **الكلمة العالِمة** فأُخذت لاحقًا من الكتب وهي أقرب إلى اللاتينية. وفي الباسكية أيضًا كلمات قديمة مأخوذة من اللاتينية."),
 tD:[S("Latina¦Latín¦Latin¦اللاتينية"), S("Gaztelania: herri-hitza / landua¦Castellano: patrimonial / cultismo¦Espagnol : populaire / savant¦الإسبانية: شعبية / عالِمة"), S("Frantsesa: herri-hitza / landua¦Francés: patrimonial / cultismo¦Français : populaire / savant¦الفرنسية: شعبية / عالِمة"), S("Euskara: mailegu zaharra¦Euskera: préstamo antiguo¦Basque : emprunt ancien¦الباسكية: كلمة مأخوذة قديمًا")],
 D:[["caelum","cielo / celeste","ciel / céleste","zeru"],["flos, floris","flor / floral","fleur / floral","lore"],["speculum","espejo / especular","— / spéculaire","ispilu"],["scutum","escudo / —","écu / —","ezkutu"],["verbum","— / verbo","— / verbe","berba"],["oculus","ojo / ocular","œil / oculaire","—"],["aqua","agua / acuático","eau / aquatique","—"],["capillus","cabello / capilar","cheveu / capillaire","—"],["mensis","mes / mensual","mois / mensuel","—"],["filius, filia","hijo, hija / filial","fils, fille / filial","—"],["pater, patris","padre / paterno","père / paternel","—"]],
 toL:S("Aldaketa horiek, pausoz pauso: Fonetika¦Esos cambios, paso a paso: Fonética¦Ces changements, pas à pas : Phonétique¦هذه التغيّرات خطوة خطوة: الصوتيات"),
 hN:S("Ez nahastu¦No las confundas¦Ne les confonds pas¦لا تخلط بينها"),
 pN:S("<ul><li>*liber, libri*: «liburua» · *liber, libera, liberum*: «askea».</li><li>*malum, -i*: «sagarra» · *malus, -a, -um*: «txarra».</li><li>*moneo*: «ohartarazi» · *moveo*: «mugitu, hunkitu».</li><li>*amo*: «maitatu» · *amitto*: «galdu».</li></ul>¦<ul><li>*liber, libri*: «libro» · *liber, libera, liberum*: «libre».</li><li>*malum, -i*: «manzana» · *malus, -a, -um*: «malo».</li><li>*moneo*: «advertir» · *moveo*: «mover, conmover».</li><li>*amo*: «amar» · *amitto*: «perder».</li></ul>¦<ul><li>*liber, libri* : « livre » · *liber, libera, liberum* : « libre ».</li><li>*malum, -i* : « pomme » · *malus, -a, -um* : « mauvais ».</li><li>*moneo* : « avertir » · *moveo* : « bouger, émouvoir ».</li><li>*amo* : « aimer » · *amitto* : « perdre ».</li></ul>¦<ul><li>*liber, libri*: «كتاب» · *liber, libera, liberum*: «حرّ».</li><li>*malum, -i*: «تفّاحة» · *malus, -a, -um*: «سيّئ».</li><li>*moneo*: «حذّر» · *moveo*: «حرّك، أثّر في».</li><li>*amo*: «أحبّ» · *amitto*: «فقد».</li></ul>"),
 hC:S("Errepaso-kartak¦Tarjetas de repaso¦Cartes de révision¦بطاقات المراجعة"),
 pC:S("Hamarreko txandak. Irakurri hitza, esan esanahia **kartari buelta eman baino lehen**, eta izan zintzoa: huts egindakoak lehenago itzuliko dira. Hitz bat ikasita dago bi txandatan asmatzen duzunean.¦Tandas de diez. Lee la palabra, di el significado **antes de girar la tarjeta** y sé sincero contigo: las falladas vuelven antes. Una palabra está aprendida cuando la aciertas en dos tandas.¦Séries de dix. Lis le mot, dis son sens **avant de retourner la carte** et sois honnête : les mots ratés reviennent plus vite. Un mot est appris quand tu le réussis dans deux séries.¦مجموعات من عشر بطاقات. اقرأ الكلمة وقل معناها **قبل قلب البطاقة** وكن صادقًا مع نفسك: ما أخطأت فيه يعود أسرع. الكلمة محفوظة حين تصيب فيها في مجموعتين."),
 all:S("Guztiak¦Todas¦Tous¦الكلّ"),
 show:S("Ikusi esanahia¦Ver el significado¦Voir le sens¦اعرض المعنى"),
 yes:S("Banekien¦La sabía¦Je le savais¦كنت أعرفها"), no:S("Ez nekien¦No la sabía¦Je ne le savais pas¦لم أكن أعرفها"),
 left:S("Txanda honetan falta direnak¦Quedan en esta tanda¦Il en reste dans cette série¦الباقي في هذه المجموعة"),
 done:S("Txanda amaituta! Lehenengoan asmatuak¦¡Tanda terminada! Acertadas a la primera¦Série terminée ! Réussis du premier coup¦انتهت المجموعة! الصحيحة من أوّل مرّة"),
 rev:S("Errepasatu hauek¦Repasa estas¦Révise ceux-ci¦راجع هذه"),
 again:S("Beste txanda bat¦Otra tanda¦Une autre série¦مجموعة أخرى"),
 learned:S("Ikasita¦Aprendidas¦Appris¦محفوظة"), doing:S("Ikasten¦En repaso¦En cours¦قيد المراجعة"), fresh:S("Berriak¦Nuevas¦Nouveaux¦جديدة"),
 fam:S("Hitz-familia¦Familia de palabras¦Famille de mots¦عائلة الكلمة"),
 inT:S("Testuetan¦En los textos¦Dans les textes¦في النصوص"),
 times:S("aldiz¦veces¦fois¦مرّات"), once:S("behin¦1 vez¦1 fois¦مرّة واحدة"),
 go:S("Joan testura¦Ir al texto¦Aller au texte¦اذهب إلى النصّ"),
 pron:S("izenordaina¦pronombre¦pronom¦ضمير"), num:S("zenbatzailea¦numeral¦numéral¦عدد"), pl:S("plurala¦plural¦pluriel¦جمع"), adj:S("izenondoa¦adjetivo¦adjectif¦صفة"),
 h1:S("Nondik dator?¦¿De dónde viene?¦D’où vient-il ?¦من أين جاءت؟"),
 p1:S("Zure hizkuntzako hitz batek latinezkoa gogoratzen laguntzen dizu.¦Una palabra de tu lengua te ayuda a recordar la latina.¦Un mot de ta langue t’aide à retenir le mot latin.¦كلمة من لغة تعرفها تساعدك على تذكّر الكلمة اللاتينية (الأمثلة هنا بالإسبانية)."),
 h2:S("Zein sarrera bilatu behar dut?¦¿Qué entrada busco?¦Quelle entrée chercher ?¦أيّ مدخل أبحث عنه؟"),
 p2:S("Testuko forma eta hiztegikoa ez dira berdinak. Aukeratu enuntziatu zuzena.¦La forma del texto y la del diccionario no coinciden. Elige el enunciado correcto.¦La forme du texte et celle du dictionnaire sont différentes. Choisis la bonne entrée.¦صيغة النصّ تختلف عن صيغة المعجم. اختر المدخل الصحيح."),
 hL:S("Zerrenda osoa¦La lista completa¦La liste complète¦القائمة الكاملة"),
 find:S("Bilatu hitz bat edo esanahi bat…¦Busca una palabra o un significado…¦Cherche un mot ou un sens…¦ابحث عن كلمة أو معنى…"),
 none:S("Ez dago hitzik.¦No hay ninguna palabra.¦Aucun mot.¦لا توجد كلمات."),
 th:[S("Hitza¦Palabra¦Mot¦الكلمة"), S("Esanahia¦Significado¦Sens¦المعنى"), S("Hitz-familia¦Familia de palabras¦Famille de mots¦عائلة الكلمة"), S("Testuetan¦En los textos¦Dans les textes¦في النصوص")]
};

/* ---------- ariketak ---------- */
const A = LATINA.ariketak, by = id => { const x = W.find(y => y.id === id); if(!x) throw new Error("hiztegia: " + id); return x; };
const LG = ["eu","es","fr","ar"], per = f => Object.fromEntries(LG.map(l => [l, f(l)]));
const Q = {eu:x => `Zein latinezko hitzetatik dator *${x}*?`, es:x => `¿De qué palabra latina viene *${x}*?`, fr:x => `De quel mot latin vient *${x}* ?`, ar:x => `من أيّ كلمة لاتينية جاءت *${x}*؟`};
const H = {eu:x => `Latinezkoak hau esan nahi du: «${x}».`, es:x => `La latina significa «${x}».`, fr:x => `Le mot latin signifie « ${x} ».`, ar:x => `معنى الكلمة اللاتينية: «${x}».`};
/* [zuzena, okerrak, zuzenaren lekua] */
A.hz1 = [["rex","lex regnum res",0],["lex","legio legatus rex",2],["castra","causa caput capio",1],["pax","pars paucus pugna",3],["causa","caedo castra civitas",0],["corpus","caput communis capio",2],["signum","senatus similis summus",1],["frater","fortis fero fames",3],["soror","suus senatus uxor",0],["anima","annus amicus arma",1],["mitto","miles mater mille",3],["voluntas","virtus vox vir",2]].map(([k, o, a]) => {
  const x = by(k), O = o.split(" ").filter(y => W.some(z => z.id === y)).map(y => by(y).la).slice(0,3); O.splice(Math.min(a, O.length), 0, x.la);
  const m = per(l => x.m[l]);
  return {nl:1, s:per(l => Q[l](x.d[l === "ar" ? "es" : l].split(", ")[0])), o:O, a:O.indexOf(x.la), h:per(l => H[l](m[l])), tr:per(l => `«${m[l]}»`)};
});
const E = [
 ["ducum","dux","duco dies",1,"Izen baten genitibo plurala da: *-um*.¦Es un genitivo plural de un nombre: *-um*.¦C’est un génitif pluriel d’un nom : *-um*.¦هو Genitivus جمع لاسم: *-um*."],
 ["duxit","duco","dux dico",0,"Perfektua da: *dux-* erroa eta *-it*.¦Es un perfecto: raíz *dux-* y *-it*.¦C’est un parfait : radical *dux-* et *-it*.¦هو Perfectum: الجذر *dux-* مع *-it*."],
 ["cepit","capio","caput caedo",2,"*cep-*: hirugarren forma nagusia duen aditza bilatu.¦*cep-*: busca el verbo que tiene ese perfecto.¦*cep-* : cherche le verbe qui a ce parfait.¦*cep-*: ابحث عن الفعل الذي له هذا الـPerfectum."],
 ["egit","ago","ager ego",1,"Perfektua da, eta erroko bokala aldatu da: *a* → *e*.¦Es un perfecto y ha cambiado la vocal de la raíz: *a* → *e*.¦C’est un parfait, et la voyelle du radical a changé : *a* → *e*.¦هو Perfectum وتغيّرت حركة الجذر: *a* → *e*."],
 ["agros","ager","ago annus",0,"*-os*: 2. deklinabideko akusatibo plurala.¦*-os*: acusativo plural de la 2.ª declinación.¦*-os* : accusatif pluriel de la 2ᵉ déclinaison.¦*-os*: Accusativus جمع من التصريف الثاني."],
 ["gessit","gero","genus ego",2,"*Bellum gessit*: «gerra egin zuen».¦*Bellum gessit*: «hizo la guerra».¦*Bellum gessit* : « il fit la guerre ».¦*Bellum gessit*: «خاض الحرب»."],
 ["tulit","fero","trado tres",0,"Aditz irregularra da: hiru erro guztiz desberdin ditu.¦Es un verbo irregular, con tres raíces totalmente distintas.¦C’est un verbe irrégulier, avec trois radicaux tout à fait différents.¦هو فعل شاذّ له ثلاثة جذور مختلفة تمامًا."],
 ["misit","mitto","miles mille",1,"Perfektua da: *mis-*. Pentsatu «misio» hitzean.¦Es un perfecto: *mis-*. Piensa en «misión».¦C’est un parfait : *mis-*. Pense à « mission ».¦هو Perfectum: *mis-*. فكّر في الكلمة الإسبانية «misión»."],
 ["itineribus","iter","interea inter",2,"*-ibus*: 3. deklinabideko datibo edo ablatibo plurala. Genitiboa: *itiner-is*.¦*-ibus*: dativo o ablativo plural de la 3.ª. Su genitivo es *itiner-is*.¦*-ibus* : datif ou ablatif pluriel de la 3ᵉ. Son génitif est *itiner-is*.¦*-ibus*: Dativus أو Ablativus جمع من التصريف الثالث. وGenitivus منه *itiner-is*."],
 ["reliquit","relinquo","reliquus res",0,"*-it* aditz-amaiera da; beraz, ez da izenondoa.¦*-it* es una desinencia verbal: no es el adjetivo.¦*-it* est une désinence verbale : ce n’est pas l’adjectif.¦*-it* نهاية فعل: فليست الصفة."],
 ["peditum","pedes","peto pugna",1,"Genitibo plurala da. Zaldirik gabe borrokatzen direnak dira.¦Es un genitivo plural: los que luchan sin caballo.¦C’est un génitif pluriel : ceux qui combattent sans cheval.¦هو Genitivus جمع: من يقاتلون بلا خيل."],
 ["vicerunt","vinco","vicinus vir",2,"*-erunt*: perfektuko 3. pertsona plurala. *Veni, vidi, vici*.¦*-erunt*: 3.ª persona del plural del perfecto. *Veni, vidi, vici*.¦*-erunt* : 3ᵉ personne du pluriel du parfait. *Veni, vidi, vici*.¦*-erunt*: الغائبون في Perfectum. *Veni, vidi, vici*."]
];
const hzE = E => E.map(([f, k, o, a, h]) => { const x = by(k), O = o.split(" ").map(y => by(y).la); O.splice(a, 0, x.la); return {s:f, w:f, o:O, a, h:S(h), tr:x.m}; });
A.hz2 = hzE(E);
/* mitoetako hitzak: hz3 [zuzena, okerrak, lekua, eu¦es¦fr], hz4 */
A.hz3 = [["flos","fulgeo filia",0,"lore¦florero¦fleuriste"],["speculum","specto scutum",2,"ispilu¦espejo¦spéculaire"],["caelum","cera capillus",1,"zeru¦celeste¦céleste"],["aqua","aquila ala",0,"akuario¦acuario¦aquarium"],["scutum","sagitta saxum",2,"ezkutu¦escudo¦écu"],["insula","inferi iterum",1,"penintsula¦península¦péninsule"],["oculus","audio auxilium",1,"okulista¦oculista¦oculaire"],["verbum","verto via",0,"berba¦verbo¦verbe"],["canto","carpo cado",2,"kantari¦cantante¦chanteur"],["capillus","caput carpo",0,"kapilar¦capilar¦capillaire"],["moveo","moneo mordeo",1,"motore¦motor¦moteur"],["sol","solvo silva",2,"solstizio¦solsticio¦solstice"]].map(([k, o, a, d]) => {
  const x = by(k), O = o.split(" ").map(y => by(y).la), D = d.split("¦"); O.splice(a, 0, x.la);
  return {nl:1, s:per(l => Q[l](D[{eu:0, es:1, fr:2, ar:1}[l]])), o:O, a, h:per(l => H[l](x.m[l])), tr:per(l => `«${x.m[l]}»`)};
});
A.hz4 = hzE([
 ["patrem","pater","patria puer",1,"*-em*: 3. deklinabideko akusatibo singularra.¦*-em*: acusativo singular de la 3.ª declinación.¦*-em* : accusatif singulier de la 3ᵉ déclinaison.¦*-em*: Accusativus مفرد من التصريف الثالث."],
 ["vidit","video","vivo verto",0,"Perfektua da: *vid-* erroa eta *-it*. *Veni, vidi, vici*.¦Es un perfecto: raíz *vid-* y *-it*. *Veni, vidi, vici*.¦C’est un parfait : radical *vid-* et *-it*. *Veni, vidi, vici*.¦هو Perfectum: الجذر *vid-* مع *-it*. *Veni, vidi, vici*."],
 ["lucem","lux","lex lyra",2,"Nominatiboko *-x* hizkiaren atzean *-c-* dago: *luc-*.¦Detrás de la *-x* del nominativo está la *-c-*: *luc-*.¦Derrière le *-x* du nominatif se cache le *-c-* : *luc-*.¦خلف *-x* في Nominativus يوجد *-c-*: *luc-*."],
 ["amisit","amitto","amo amicus",0,"Konposatua da: *a-* + *mitto*, *misi*.¦Es un compuesto: *a-* + *mitto*, *misi*.¦C’est un composé : *a-* + *mitto*, *misi*.¦فعل مركّب: *a-* + *mitto*، *misi*."],
 ["menses","mensis","medius mater",1,"*Sex menses*: zenbat denbora egoten da Proserpina infernuan?¦*Sex menses*: ¿cuánto tiempo pasa Proserpina en los infiernos?¦*Sex menses* : combien de temps Proserpine reste-t-elle aux Enfers ?¦*Sex menses*: كم تبقى بروسربينا في العالم السفلي؟"],
 ["rapuit","rapio","reddo rex",2,"*-uit* perfektuaren amaiera da: aditz bat bilatu behar duzu.¦*-uit* es terminación de perfecto: busca un verbo.¦*-uit* est une terminaison de parfait : cherche un verbe.¦*-uit* نهاية Perfectum: ابحث عن فعل."],
 ["reddidit","reddo","rapio descendo",1,"*re-* («atzera») + *do* («eman»): *dedi* → *reddidi*.¦*re-* («hacia atrás») + *do* («dar»): *dedi* → *reddidi*.¦*re-* (« en arrière ») + *do* (« donner ») : *dedi* → *reddidi*.¦*re-* («إلى الوراء») + *do* («أعطى»): *dedi* → *reddidi*."],
 ["sanguine","sanguis","signum saxum",0,"Genitiboari begiratu: *sanguin-is*.¦Fíjate en el genitivo: *sanguin-is*.¦Regarde le génitif : *sanguin-is*.¦انظر إلى Genitivus: *sanguin-is*."],
 ["movit","moveo","moneo mordeo",2,"*moneo* aditzak *monui* egiten du; *mordeo* aditzak, *momordi*.¦*moneo* hace *monui*, y *mordeo* hace *momordi*.¦*moneo* fait *monui*, et *mordeo* fait *momordi*.¦*moneo* يصير *monui*، و*mordeo* يصير *momordi*."],
 ["quaesivit","quaero","quoque curro",0,"Cereresek alaba bilatu zuen: *quaesivit*. Pentsatu «kuestio» hitzean.¦Ceres buscó a su hija: *quaesivit*. Piensa en «cuestión».¦Cérès chercha sa fille : *quaesivit*. Pense à « question ».¦بحثت كيريس عن ابنتها: *quaesivit*. فكّر في الكلمة الإسبانية «cuestión»."],
 ["oculis","oculus","audio ala",1,"*-is*: 2. deklinabideko datibo edo ablatibo plurala.¦*-is*: dativo o ablativo plural de la 2.ª declinación.¦*-is* : datif ou ablatif pluriel de la 2ᵉ déclinaison.¦*-is*: Dativus أو Ablativus جمع من التصريف الثاني."],
 ["momordit","mordeo","moveo moneo",2,"Perfektu bikoiztua: hasierako silaba errepikatzen da (*mo-mord-*).¦Perfecto con reduplicación: se repite la sílaba inicial (*mo-mord-*).¦Parfait à redoublement : la syllabe initiale est répétée (*mo-mord-*).¦Perfectum بتكرار المقطع الأوّل (*mo-mord-*)."]
]);
})();
