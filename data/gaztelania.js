/* GAZTELANIA · Latinetik gaztelaniara: hitzen zerrenda, legeak eta praktika («bilakaera» unitatea osatzen du).
   Hitz gehienak ikasgelako fitxetakoak dira; urratsak, azalpenak eta ariketak geureak.
   (O() sintaxia1.js-en, SPLIT() sintaxia3.js-en eta W() fonetika.js-en daude.) */
LATINA.gz = {
law:{
 o:SPLIT("Diptongazioa: *ŏ* tonikoa → ue|Diptongación: *ŏ* tónica → ue|Diphtongaison : *ŏ* accentué → ue|صائت مزدوج: *ŏ* المنبورة → ue"),
 e:SPLIT("Diptongazioa: *ĕ* tonikoa → ie|Diptongación: *ĕ* tónica → ie|Diphtongaison : *ĕ* accentué → ie|صائت مزدوج: *ĕ* المنبورة → ie"),
 i:SPLIT("*ĭ* → e|*ĭ* → e|*ĭ* → e|*ĭ* → e"),
 u:SPLIT("*ŭ* → o|*ŭ* → o|*ŭ* → o|*ŭ* → o"),
 uo:SPLIT("Amaierako *-u* → o|*-u* final → o|*-u* final → o|*-u* الأخيرة → o"),
 ae:SPLIT("*ae, oe* → e, ie|*ae, oe* → e, ie|*ae, oe* → e, ie|*ae, oe* → e, ie"),
 au:SPLIT("*au* → o|*au* → o|*au* → o|*au* → o"),
 sin:SPLIT("Sinkopa: barneko bokal atonoa galtzen da|Síncopa: se pierde la vocal átona interior|Syncope : la voyelle atone intérieure tombe|حذف داخلي: تسقط الصائتة غير المنبورة"),
 apo:SPLIT("Apokopea: amaierako *-e* galtzen da|Apócope: se pierde la *-e* final|Apocope : le *-e* final tombe|حذف الآخر: تسقط *-e*"),
 pro:SPLIT("*e-* protetikoa *s* + kontsonantearen aurrean|*e-* protética ante *s* + consonante|*e-* prothétique devant *s* + consonne|إضافة *e-* قبل *s* + صامت"),
 f:SPLIT("Hasierako *f-* → h-|*f-* inicial → h-|*f-* initial → h-|*f-* في البداية → h-"),
 son:SPLIT("Ahostunketa: *p, t, c, qu* bokal artean → b, d, g, gu|Sonorización: *p, t, c, qu* entre vocales → b, d, g, gu|Sonorisation : *p, t, c, qu* entre voyelles → b, d, g, gu|التجهير: *p, t, c, qu* بين صائتين → b, d, g, gu"),
 vd:SPLIT("Bokal arteko *d, g* galtzen dira|*d, g* entre vocales se pierden|*d, g* entre voyelles tombent|تسقط *d, g* بين صائتين"),
 ll:SPLIT("*pl-, cl-, fl-* → ll-|*pl-, cl-, fl-* → ll-|*pl-, cl-, fl-* → ll-|*pl-, cl-, fl-* → ll-"),
 ct:SPLIT("*-ct-, -ult-* → ch|*-ct-, -ult-* → ch|*-ct-, -ult-* → ch|*-ct-, -ult-* → ch"),
 j:SPLIT("*-li-, -c’l-, -g’l-, -t’l-, x* → j|*-li-, -c’l-, -g’l-, -t’l-, x* → j|*-li-, -c’l-, -g’l-, -t’l-, x* → j|*-li-, -c’l-, -g’l-, -t’l-, x* → j"),
 n:SPLIT("*-ni-, -ne-, -gn-, -mn-, -nn-* → ñ|*-ni-, -ne-, -gn-, -mn-, -nn-* → ñ|*-ni-, -ne-, -gn-, -mn-, -nn-* → ñ|*-ni-, -ne-, -gn-, -mn-, -nn-* → ñ"),
 yz:SPLIT("Yod: *ti, te, ci, ce* + bokala → z|Yod: *ti, te, ci, ce* + vocal → z|Yod : *ti, te, ci, ce* + voyelle → z|اليود: *ti, te, ci, ce* + صائت → z"),
 ari:SPLIT("*-ari-* → -er-|*-ari-* → -er-|*-ari-* → -er-|*-ari-* → -er-"),
 gem:SPLIT("Kontsonante bikoitza → bakuna|Geminada → simple|Consonne double → simple|صامت مضاعف → مفرد"),
 red:SPLIT("Taldea sinplifikatzen da: *ns, rs* → s; *pt* → t; *mb* → m; *nct* → nt|Grupo simplificado: *ns, rs* → s; *pt* → t; *mb* → m; *nct* → nt|Groupe simplifié : *ns, rs* → s ; *pt* → t ; *mb* → m ; *nct* → nt|تبسيط المجموعة: *ns, rs* → s؛ *pt* → t؛ *mb* → m؛ *nct* → nt"),
 epe:SPLIT("Talde erromantzea sinkoparen ondoren: *m’n* → mbr, *m’l* → mbl, *m’t* → nd…|Grupo romance tras la síncopa: *m’n* → mbr, *m’l* → mbl, *m’t* → nd…|Groupe roman après la syncope : *m’n* → mbr, *m’l* → mbl, *m’t* → nd…|مجموعة جديدة بعد الحذف: *m’n* → mbr، *m’l* → mbl، *m’t* → nd…"),
 met:SPLIT("Metatesia: soinu bat lekuz aldatzen da|Metátesis: un sonido cambia de sitio|Métathèse : un son change de place|القلب المكاني: صوت يغيّر موضعه"),
 ig:SPLIT("Hasierako *i-, g-* → j-, y-, h-|*i-, g-* iniciales → j-, y-, h-|*i-, g-* initiaux → j-, y-, h-|*i-, g-* في البداية → j-, y-, h-"),
 fin:SPLIT("Amaierako kontsonantea galdu edo aldatzen da|La consonante final se pierde o cambia|La consonne finale tombe ou change|يسقط الصامت الأخير أو يتغيّر"),
 oth:SPLIT("Beste aldaketa bat|Otro cambio|Autre changement|تغيّر آخر")
},
wl:"es",
ui:Object.assign({}, LATINA.eh.ui, {
 cs:O("familia bereko kultismoa","cultismo de la misma familia","mot savant de la même famille","كلمة عالِمة من العائلة نفسها")
})
};
/* latina ¦ gaztelania ¦ kultismoa ¦ fr ¦ ar ¦ urratsak (lege:aldaketa). «-m» ez da errepikatzen. */
LATINA.gz.words = `
acucŭlam¦aguja¦acupuntura¦aiguille¦إبرة¦son:-c- > g;sin:acuc’la > ac’la;j:-c’l- > j
aetatem¦edad¦etario¦âge¦عمر¦ae:ae > e;son:-t- > d;apo:-e > ∅
alienum¦ajeno¦alienígena, alienar¦d’autrui¦غريب، للغير¦j:-li- > j;uo:-u > o
alium¦ajo¦aliáceo¦ail¦ثوم¦j:-li- > j;uo:-u > o
amicum¦amigo¦¦ami¦صديق¦son:-c- > g;uo:-u > o
annum¦año¦anual¦an¦سنة¦n:-nn- > ñ;uo:-u > o
aperire¦abrir¦aperitivo¦ouvrir¦فتح¦sin:ap’rire;son:-p- > b;apo:-e > ∅
apĕrtum¦abierto¦apertura¦ouvert¦مفتوح¦son:-p- > b;e:ĕ > ie;uo:-u > o
apicŭlam¦abeja¦apicultura¦abeille¦نحلة¦son:-p- > b;i:i > e;sin:apic’la;j:-c’l- > j
aquam¦agua¦acuático¦eau¦ماء¦son:-qu- > gu
aquilam¦águila¦aquilino¦aigle¦نسر¦son:-qu- > gu
asĭnum¦asno¦asinino¦âne¦حمار¦sin:as’nu;uo:-u > o
auditum¦oído¦auditivo¦ouïe¦سمع¦au:au > o;vd:-d- > ∅;son:-t- > d;uo:-u > o
audire¦oír¦audición¦entendre¦سمع (يسمع)¦au:au > o;vd:-d- > ∅;apo:-e > ∅
auricŭlam¦oreja¦auricular¦oreille¦أذن¦au:au > o;i:i > e;sin:auric’la;j:-c’l- > j
aurum¦oro¦áureo¦or¦ذهب¦au:au > o;uo:-u > o
autŭmnum¦otoño¦autumnal¦automne¦خريف¦au:au > o;u:ŭ > o;n:-mn- > ñ;uo:-u > o
bĕne¦bien¦beneficio¦bien¦جيّدًا¦e:ĕ > ie;apo:-e > ∅
bĭbĕre¦beber¦¦boire¦شرب¦i:ĭ > e;apo:-e > ∅
bonitatem¦bondad¦¦bonté¦طيبة¦sin:bon’tate;son:-t- > d;apo:-e > ∅
bŭccam¦boca¦bucal¦bouche¦فم¦u:ŭ > o;gem:-cc- > c
cadĕre¦caer¦caduco¦tomber¦سقط¦vd:-d- > ∅;apo:-e > ∅
caecum¦ciego¦obcecar¦aveugle¦أعمى¦ae:ae > ie;son:-c- > g;uo:-u > o
caelum¦cielo¦celeste¦ciel¦سماء¦ae:ae > ie;uo:-u > o
calceare¦calzar¦¦chausser¦انتعل¦yz:-ce- > z;apo:-e > ∅
calĭdum¦caldo¦cálido¦bouillon¦مرق¦sin:cal’du;uo:-u > o
campum¦campo¦campestre¦champ, campagne¦حقل¦uo:-u > o
capĭllum¦cabello¦capilar¦cheveu¦شعر¦son:-p- > b;i:ĭ > e;uo:-u > o
capram¦cabra¦caprino¦chèvre¦عنزة¦son:-p- > b
caput¦cabo¦capital¦bout, cap¦رأس، طرف¦son:-p- > b;fin:-t > ∅;uo:-u > o
castaneam¦castaña¦¦châtaigne¦كستناء¦n:-ne- > ñ
castĕllum¦castillo¦¦château¦قلعة¦e:ĕ > ie;oth:ie > i;uo:-u > o
catenam¦cadena¦concatenar¦chaîne¦سلسلة¦son:-t- > d
causam¦cosa¦causa¦chose¦شيء¦au:au > o
cĭbum¦cebo¦¦appât¦طُعم¦i:ĭ > e;uo:-u > o
cilia¦ceja¦superciliar¦sourcil¦حاجب¦i:ĭ > e;j:-li- > j
cĭrcum¦cerco¦circo¦cercle, siège¦طوق، حصار¦i:ĭ > e;uo:-u > o
civĭtatem¦ciudad¦cívico¦ville¦مدينة¦sin:civ’tate;oth:v > u;son:-t- > d;apo:-e > ∅
clamare¦llamar¦clamar¦appeler¦نادى¦ll:cl- > ll-;apo:-e > ∅
clavem¦llave¦clave¦clé¦مفتاح¦ll:cl- > ll-
collocare¦colgar¦colocar¦accrocher¦علّق¦gem:-ll- > l;sin:coll’care;son:-c- > g;apo:-e > ∅
cŏllum¦cuello¦¦cou¦عنق¦o:ŏ > ue;uo:-u > o
comĭtem¦conde¦comitiva¦comte¦كونت¦sin:com’te;epe:-m’t- > nd
compŏsĭtum¦compuesto¦compósito¦composé¦مركّب¦o:ŏ > ue;sin:compos’tu;uo:-u > o
compŭtare¦contar¦computar¦compter¦عدّ¦sin:comp’tare;red:-mpt- > nt;apo:-e > ∅
cŏrnu¦cuerno¦córnea¦corne¦قرن¦o:ŏ > ue;uo:-u > o
cŏrpus¦cuerpo¦corporal¦corps¦جسم¦o:ŏ > ue;fin:-s > ∅;uo:-u > o
crudelem¦cruel¦¦cruel¦قاسٍ¦vd:-d- > ∅;apo:-e > ∅
cŭm¦con¦¦avec¦مع¦u:ŭ > o;fin:-m > n
cunicŭlum¦conejo¦cunicultura¦lapin¦أرنب¦u:u > o;i:i > e;sin:cunic’lu;j:-c’l- > j;uo:-u > o
cupam¦cuba¦¦cuve¦برميل¦son:-p- > b
cŭppam¦copa¦¦coupe¦كأس¦u:ŭ > o;gem:-pp- > p
damnum¦daño¦damnificado¦dommage¦ضرر¦n:-mn- > ñ;uo:-u > o
debĭtam¦deuda¦débito¦dette¦دَين¦sin:deb’ta;epe:-b’t- > ud
delicatum¦delgado¦delicado¦mince¦نحيف¦sin:del’catu;son:-c-, -t- > g, d;uo:-u > o
dĕntem¦diente¦dental¦dent¦سنّ¦e:ĕ > ie
desĕrtum¦desierto¦desértico¦désert¦صحراء¦e:ĕ > ie;uo:-u > o
despoliare¦despojar¦expoliar¦dépouiller¦جرّد، سلب¦j:-li- > j;apo:-e > ∅
diabŏlum¦diablo¦diabólico¦diable¦شيطان¦sin:diab’lu;uo:-u > o
dĭgĭtum¦dedo¦dígito¦doigt¦إصبع¦i:ĭ > e;vd:-g- > ∅;son:-t- > d;uo:-u > o
directum¦derecho¦directo¦droit¦مستقيم، حقّ¦i:i > e;ct:-ct- > ch;uo:-u > o
dolorem¦dolor¦¦douleur¦ألم¦apo:-e > ∅
dŏmĭnum¦dueño¦dominio¦maître¦سيّد، مالك¦o:ŏ > ue;sin:dom’nu;n:-m’n- > ñ;uo:-u > o
fabam¦haba¦¦fève¦فول¦f:f- > h-
fabŭlam¦habla¦fábula¦parole, langue¦كلام¦f:f- > h-;sin:fab’la
facĕre¦hacer¦factor¦faire¦فعل، صنع¦f:f- > h-;apo:-e > ∅
factum¦hecho¦factible¦fait¦فعل، واقعة¦f:f- > h-;ct:-act- > ech;uo:-u > o
fĕbrem¦fiebre¦febril¦fièvre¦حمّى¦e:ĕ > ie
fĕrrarium¦herrero¦¦forgeron¦حدّاد¦f:f- > h-;ari:-ari- > er;uo:-u > o
fĕrrum¦hierro¦férreo¦fer¦حديد¦f:f- > h-;e:ĕ > ie;uo:-u > o
fĭbram¦hebra¦fibra¦fil, brin¦خيط، ليف¦f:f- > h-;i:ĭ > e
ficatum¦hígado¦¦foie¦كبد¦f:f- > h-;son:-c-, -t- > g, d;uo:-u > o
ficum¦higo¦¦figue¦تين¦f:f- > h-;son:-c- > g;uo:-u > o
fidelem¦fiel¦fidelidad¦fidèle¦وفيّ¦vd:-d- > ∅;apo:-e > ∅
filium¦hijo¦filial¦fils¦ابن¦f:f- > h-;j:-li- > j;uo:-u > o
filum¦hilo¦filamento¦fil¦خيط¦f:f- > h-;uo:-u > o
fixum¦fijo¦¦fixe¦ثابت¦j:-x- > j;uo:-u > o
flammam¦llama¦inflamar¦flamme¦لهب¦ll:fl- > ll-;gem:-mm- > m
foedum¦feo¦¦laid¦قبيح¦ae:oe > e;vd:-d- > ∅;uo:-u > o
fŏlia¦hoja¦folio¦feuille¦ورقة¦f:f- > h-;j:-li- > j
fŏntem¦fuente¦fontana¦source, fontaine¦نبع¦o:ŏ > ue
formam¦horma¦forma¦forme, moule¦قالب¦f:f- > h-
formicam¦hormiga¦fórmico¦fourmi¦نملة¦f:f- > h-;son:-c- > g
fŏrtem¦fuerte¦fortificar¦fort¦قويّ¦o:ŏ > ue
fŏrtia¦fuerza¦¦force¦قوّة¦o:ŏ > ue;yz:-ti- > z
frĭcare¦fregar¦fricción¦frotter¦فرك، غسل¦i:ĭ > e;son:-c- > g;apo:-e > ∅
frigĭdum¦frío¦frígido¦froid¦بارد¦vd:-g-, -d- > ∅;uo:-u > o
fumum¦humo¦fumigar¦fumée¦دخان¦f:f- > h-;uo:-u > o
fŭrcam¦horca¦bifurcar¦fourche, potence¦مذراة، مشنقة¦f:f- > h-;u:ŭ > o
gĕnĕrum¦yerno¦¦gendre¦صهر¦ig:g- > y-;sin:gen’ru;met:-n’r- > rn;uo:-u > o
germanum¦hermano¦germano¦frère¦أخ¦ig:g- > h-;uo:-u > o
granarium¦granero¦¦grenier¦مخزن حبوب¦ari:-ari- > er;uo:-u > o
gŭrdum¦gordo¦¦gros¦سمين¦u:ŭ > o;uo:-u > o
hĕdĕram¦hiedra¦¦lierre¦لبلاب¦e:ĕ > ie;sin:hed’ra
hĕrbam¦hierba¦herbívoro¦herbe¦عشب¦e:ĕ > ie
Hĭspaniam¦España¦hispánico¦Espagne¦إسبانيا¦i:ĭ > e;n:-ni- > ñ
homĭnem¦hombre¦homicida¦homme¦رجل، إنسان¦sin:hom’ne;epe:-m’n- > mbr
hŭmĕrum¦hombro¦húmero¦épaule¦كتف¦u:ŭ > o;sin:hum’ru;epe:-m’r- > mbr;uo:-u > o
inimicum¦enemigo¦¦ennemi¦عدوّ¦i:i > e;son:-c- > g;uo:-u > o
insŭlam¦isla¦insular¦île¦جزيرة¦red:-ns- > s;sin:is’la
intĕgrum¦entero¦íntegro¦entier¦كامل¦i:ĭ > e;vd:-g- > ∅;uo:-u > o
ĭnter¦entre¦¦entre¦بين¦i:ĭ > e;met:-ter > tre
ĭntrare¦entrar¦¦entrer¦دخل¦i:ĭ > e;apo:-e > ∅
iurare¦jurar¦¦jurer¦أقسم¦ig:i- > j-;apo:-e > ∅
iŭvĕnem¦joven¦juvenil¦jeune¦شابّ¦ig:i- > j-;u:ŭ > o;apo:-e > ∅
laborare¦labrar¦laborar¦labourer¦حرث¦sin:lab’rare;apo:-e > ∅
lacrimam¦lágrima¦lacrimal¦larme¦دمعة¦son:-c- > g
lactem¦leche¦lácteo¦lait¦حليب¦ct:-act- > ech
lacum¦lago¦lacustre¦lac¦بحيرة¦son:-c- > g;uo:-u > o
lancea¦lanza¦¦lance¦رمح¦yz:-ce- > z
latronem¦ladrón¦latrocinio¦voleur¦لصّ¦son:-t- > d;apo:-e > ∅
laudare¦loar¦laudable¦louer, vanter¦مدح¦au:au > o;vd:-d- > ∅;apo:-e > ∅
lĕctum¦lecho¦¦lit¦فراش¦ct:-ct- > ch;uo:-u > o
legalem¦leal¦legal¦loyal¦وفيّ، مخلص¦vd:-g- > ∅;apo:-e > ∅
legĕre¦leer¦legible¦lire¦قرأ¦vd:-g- > ∅;apo:-e > ∅
legumĭnem¦legumbre¦leguminosa¦légume¦بقول¦sin:legum’ne;epe:-m’n- > mbr
lĕpŏrem¦liebre¦leporino¦lièvre¦أرنب بريّ¦e:ĕ > ie;sin:lep’re;son:-p- > b
lĭgna¦leña¦lignito¦bois de chauffage¦حطب¦i:ĭ > e;n:-gn- > ñ
lĭnguam¦lengua¦lingüista¦langue¦لسان، لغة¦i:ĭ > e
lĭttĕram¦letra¦literal¦lettre¦حرف¦i:ĭ > e;gem:-tt- > t;sin:litt’ra
lŭmbum¦lomo¦lumbar¦dos, échine¦ظهر، صلب¦u:ŭ > o;red:-mb- > m;uo:-u > o
lŭpum¦lobo¦lupino¦loup¦ذئب¦u:ŭ > o;son:-p- > b;uo:-u > o
magĭstrum¦maestro¦magisterio¦maître¦معلّم¦vd:-g- > ∅;i:ĭ > e;uo:-u > o
manum¦mano¦manual¦main¦يد¦uo:-u > o
martium¦marzo¦marcial¦mars¦مارس¦yz:-ti- > z;uo:-u > o
materiam¦madera¦materia¦bois¦خشب¦son:-t- > d;oth:-ria > ra
maxĭllam¦mejilla¦maxilar¦joue¦خدّ¦oth:a > e;j:-x- > j
meliorem¦mejor¦meliorativo¦meilleur¦أفضل¦j:-li- > j;apo:-e > ∅
mensam¦mesa¦comensal¦table¦مائدة¦red:-ns- > s
mensem¦mes¦mensual¦mois¦شهر¦red:-ns- > s;apo:-e > ∅
mĭnorem¦menor¦minoría¦plus petit¦أصغر¦i:ĭ > e;apo:-e > ∅
mĭnus¦menos¦minúsculo¦moins¦أقلّ¦i:ĭ > e;u:ŭ > o
mĭnutum¦menudo¦minuto¦menu, petit¦صغير، دقيق¦i:ĭ > e;son:-t- > d;uo:-u > o
monetam¦moneda¦monetario¦monnaie¦عملة¦son:-t- > d
monstrare¦mostrar¦¦montrer¦أظهر¦red:-ns- > s;apo:-e > ∅
mŏrtem¦muerte¦mortal¦mort¦موت¦o:ŏ > ue
muliĕrem¦mujer¦¦femme¦امرأة¦j:-li- > j;apo:-e > ∅
mŭltum¦mucho¦multitud¦beaucoup¦كثير¦ct:-ult- > uch;uo:-u > o
mutare¦mudar¦mutación¦changer, muer¦غيّر¦son:-t- > d;apo:-e > ∅
nebŭlam¦niebla¦nebuloso¦brouillard¦ضباب¦e:ĕ > ie;sin:neb’la
nobĭlem¦noble¦nobiliario¦noble¦نبيل¦sin:nob’le
nŏctem¦noche¦nocturno¦nuit¦ليل¦ct:-ct- > ch
nomĭnare¦nombrar¦nominar¦nommer¦سمّى¦sin:nom’nare;epe:-m’n- > mbr;apo:-e > ∅
nŏvem¦nueve¦¦neuf (9)¦تسعة¦o:ŏ > ue
nŏvum¦nuevo¦innovar¦nouveau¦جديد¦o:ŏ > ue;uo:-u > o
ŏcto¦ocho¦octogenario¦huit¦ثمانية¦ct:-ct- > ch
ŏcŭlum¦ojo¦ocular¦œil¦عين¦sin:oc’lu;j:-c’l- > j;uo:-u > o
ŏpĕram¦obra¦operario¦œuvre¦عمل، أثر¦sin:op’ra;son:-p- > b
ŏssum¦hueso¦óseo¦os¦عظم¦o:ŏ > ue;gem:-ss- > s;uo:-u > o
ovicŭlam¦oveja¦ovino¦brebis¦نعجة¦i:i > e;sin:ovic’la;j:-c’l- > j
ŏvum¦huevo¦óvulo¦œuf¦بيضة¦o:ŏ > ue;uo:-u > o
patrem¦padre¦paterno¦père¦أب¦son:-t- > d
paucum¦poco¦¦peu¦قليل¦au:au > o;uo:-u > o
paupĕrem¦pobre¦paupérrimo¦pauvre¦فقير¦au:au > o;sin:paup’re;son:-p- > b
pausare¦posar¦pausa¦poser¦وضع، حطّ¦au:au > o;apo:-e > ∅
pĕctus¦pecho¦pectoral¦poitrine¦صدر¦ct:-ct- > ch;fin:-s > ∅;uo:-u > o
pĕdem¦pie¦pedal¦pied¦قدم¦e:ĕ > ie;vd:-d- > ∅;apo:-e > ∅
pĕtram¦piedra¦pétreo¦pierre¦حجر¦e:ĕ > ie;son:-t- > d
petitum¦pedido¦petición¦commande¦طلب¦son:-t- > d;uo:-u > o
pĭcare¦pegar¦¦coller, frapper¦ألصق، ضرب¦i:ĭ > e;son:-c- > g;apo:-e > ∅
pĭlum¦pelo¦depilar¦poil, cheveu¦شعر¦i:ĭ > e;uo:-u > o
planum¦llano¦plano¦plat, plaine¦مستوٍ¦ll:pl- > ll-;uo:-u > o
plateam¦plaza¦¦place¦ساحة¦yz:-te- > z
plenum¦lleno¦pleno¦plein¦مملوء¦ll:pl- > ll-;uo:-u > o
plĭcare¦llegar¦aplicar¦arriver¦وصل¦ll:pl- > ll-;i:ĭ > e;son:-c- > g;apo:-e > ∅
plorare¦llorar¦implorar¦pleurer¦بكى¦ll:pl- > ll-;apo:-e > ∅
plŭmbum¦plomo¦plúmbeo¦plomb¦رصاص¦u:ŭ > o;red:-mb- > m;uo:-u > o
pluviam¦lluvia¦pluvial¦pluie¦مطر¦ll:pl- > ll-
poenam¦pena¦penal¦peine¦عقوبة، حزن¦ae:oe > e
pŏpŭlum¦pueblo¦popular¦peuple, village¦شعب، قرية¦o:ŏ > ue;sin:pop’lu;son:-p- > b;uo:-u > o
pŏrtam¦puerta¦pórtico¦porte¦باب¦o:ŏ > ue
primarium¦primero¦primario¦premier¦أوّل¦ari:-ari- > er;uo:-u > o
proxĭmum¦prójimo¦próximo¦prochain¦القريب، الغير¦j:-x- > j;uo:-u > o
pŭgnum¦puño¦¦poing¦قبضة¦n:-gn- > ñ;uo:-u > o
quĕm¦quien¦¦qui¦مَن¦e:ĕ > ie;fin:-m > n
radium¦rayo¦radio¦rayon¦شعاع¦oth:-di- > y;uo:-u > o
rationem¦razón¦racional¦raison¦عقل، حجّة¦yz:-ti- > z;apo:-e > ∅
reginam¦reina¦¦reine¦ملكة¦vd:-g- > ∅
regŭlam¦reja¦regla, regular¦grille¦شبّاك حديديّ¦sin:reg’la;j:-g’l- > j
rotundam¦redonda¦rotunda¦ronde¦مستديرة¦oth:o > e;son:-t- > d;u:u > o
rŏtam¦rueda¦rotar¦roue¦عجلة¦o:ŏ > ue;son:-t- > d
sanctum¦santo¦¦saint¦قدّيس¦red:-nct- > nt;uo:-u > o
sapĕre¦saber¦sapiencia¦savoir¦عرف¦son:-p- > b;apo:-e > ∅
saporem¦sabor¦¦saveur¦مذاق¦son:-p- > b;apo:-e > ∅
scholam¦escuela¦escolar¦école¦مدرسة¦pro:s- > es-;o:ŏ > ue
scutum¦escudo¦¦bouclier¦ترس¦pro:s- > es-;son:-t- > d;uo:-u > o
secare¦segar¦sección¦faucher¦حصد¦son:-c- > g;apo:-e > ∅
secundum¦segundo¦secundario¦second¦ثانٍ¦son:-c- > g;uo:-u > o
sĕmper¦siempre¦sempiterno¦toujours¦دائمًا¦e:ĕ > ie;met:-per > pre
seniorem¦señor¦sénior¦monsieur, seigneur¦سيّد¦n:-ni- > ñ;apo:-e > ∅
sensum¦seso¦sensorial¦cervelle¦عقل، دماغ¦red:-ns- > s;uo:-u > o
sĕptem¦siete¦séptimo¦sept¦سبعة¦e:ĕ > ie;red:-pt- > t
sĭgna¦seña¦signo¦signe¦علامة¦i:ĭ > e;n:-gn- > ñ
sĭlvam¦selva¦silvestre¦forêt¦غابة¦i:ĭ > e
solitarium¦soltero¦solitario¦célibataire¦أعزب¦sin:sol’tariu;ari:-ari- > er;uo:-u > o
sŏmnum¦sueño¦somnífero¦sommeil, rêve¦نوم، حلم¦o:ŏ > ue;n:-mn- > ñ;uo:-u > o
specŭlum¦espejo¦especular¦miroir¦مرآة¦pro:s- > es-;sin:spec’lu;j:-c’l- > j;uo:-u > o
sponsum¦esposo¦esponsales¦époux¦زوج¦pro:s- > es-;red:-ns- > s;uo:-u > o
spŏrtam¦espuerta¦¦panier¦قفّة¦pro:s- > es-;o:ŏ > ue
spumam¦espuma¦¦écume¦رغوة¦pro:s- > es-
stellam¦estrella¦estelar¦étoile¦نجمة¦pro:s- > es-;oth:st- > str-
strĭctum¦estrecho¦estricto¦étroit¦ضيّق¦pro:s- > es-;i:ĭ > e;ct:-ct- > ch;uo:-u > o
superare¦sobrar¦superar¦être en trop¦فاض، زاد¦u:ŭ > o;sin:sup’rare;son:-p- > b;apo:-e > ∅
tabŭlam¦tabla¦tabular¦planche, table¦لوح¦sin:tab’la
taurum¦toro¦tauromaquia¦taureau¦ثور¦au:au > o;uo:-u > o
tegŭlam¦teja¦¦tuile¦قرميدة¦sin:teg’la;j:-g’l- > j
tĕmpus¦tiempo¦temporal¦temps¦زمن¦e:ĕ > ie;fin:-s > ∅;uo:-u > o
tĕnĕrum¦tierno¦¦tendre¦طريّ، رقيق¦e:ĕ > ie;sin:ten’ru;met:-n’r- > rn;uo:-u > o
tĕrram¦tierra¦terrestre¦terre¦أرض¦e:ĕ > ie
tĭmere¦temer¦tímido¦craindre¦خاف¦i:ĭ > e;apo:-e > ∅
totum¦todo¦total¦tout¦كلّ¦son:-t- > d;uo:-u > o
tremulare¦temblar¦trémulo¦trembler¦ارتجف¦sin:trem’lare;epe:-m’l- > mbl;oth:tr- > t-;apo:-e > ∅
ŭlmum¦olmo¦¦orme¦دردار¦u:ŭ > o;uo:-u > o
ŭrsum¦oso¦¦ours¦دبّ¦u:ŭ > o;red:-rs- > s;uo:-u > o
urticam¦ortiga¦urticaria¦ortie¦قرّاص¦u:u > o;son:-c- > g
verĭtatem¦verdad¦verídico¦vérité¦حقيقة¦sin:ver’tate;son:-t- > d;apo:-e > ∅
vĕtŭlum¦viejo¦¦vieux¦قديم، شيخ¦e:ĕ > ie;sin:vet’lu;j:-t’l- > j;uo:-u > o
vĭncĕre¦vencer¦invicto¦vaincre¦هزم، انتصر¦i:ĭ > e;apo:-e > ∅
vineam¦viña¦¦vigne¦كرم¦n:-ne- > ñ
vĭrtutem¦virtud¦¦vertu¦فضيلة¦son:-t- > d;apo:-e > ∅
vitam¦vida¦vital¦vie¦حياة¦son:-t- > d
vota¦boda¦voto¦noce¦عرس¦oth:v- > b-;son:-t- > d
`.trim().split("\n").map(l => { const c = l.split("¦");
  if(c.length !== 6) throw new Error("gz " + l);
  return {la:c[0], eu:c[1], cs:c[2], m:{eu:"", es:"", fr:c[3], ar:c[4]},
    st:c[5].split(";").map(s => { const i = s.indexOf(":"), k = s.slice(0,i), r = s.slice(i+1).split(" > ");
      if(!LATINA.gz.law[k]) throw new Error("gz lege " + l);
      return {k, a:r[0], op:r.length > 1 ? ">" : "", b:r[1] || ""}; })}; });

/* ---------- unitatea osatu ---------- */
{ const U = LATINA.units.bilakaera;
U.short = O("Latinetik gaztelaniara","Del latín al castellano","Du latin au castillan","من اللاتينية إلى القشتالية");
U.title = O("Latinetik gaztelaniara: bilakaera fonetikoa","Del latín al castellano: la evolución fonética","Du latin au castillan : l’évolution phonétique","من اللاتينية إلى القشتالية: التطوّر الصوتي");
const iSteps = U.parts.findIndex(p => p.table && p.table.head && p.table.head[1] === "*oculum* → ojo");
if(iSteps < 0) throw new Error("bilakaera: urratsen taula");
const row = (r, ex) => [SPLIT(r), ex];
U.parts.splice(iSteps, 0, {
 h:O("Beste lege batzuk","Otras leyes que conviene saber","D’autres lois utiles","قوانين أخرى مفيدة"),
 table:{head:[O("Legea","Ley","Loi","القانون"),O("Adibideak","Ejemplos","Exemples","أمثلة")], rows:[
  row("Yod: *ti, te, ci, ce* + bokala → **z**|Yod: *ti, te, ci, ce* + vocal → **z**|Yod : *ti, te, ci, ce* + voyelle → **z**|اليود: *ti, te, ci, ce* + صائت → **z**","*plateam* → plaza, *rationem* → razón, *lancea* → lanza"),
  row("*x* → **j**|*x* → **j**|*x* → **j**|*x* → **j**","*fixum* → fijo, *proximum* → prójimo"),
  row("*-ult-* → **uch**|*-ult-* → **uch**|*-ult-* → **uch**|*-ult-* → **uch**","*multum* → mucho"),
  row("*-ns-, -rs-* → **s**|*-ns-, -rs-* → **s**|*-ns-, -rs-* → **s**|*-ns-, -rs-* → **s**","*mensam* → mesa, *ursum* → oso"),
  row("*-mb-* → **m**; *-pt-* → **t**; *-nct-* → **nt**|*-mb-* → **m**; *-pt-* → **t**; *-nct-* → **nt**|*-mb-* → **m** ; *-pt-* → **t** ; *-nct-* → **nt**|*-mb-* → **m**؛ *-pt-* → **t**؛ *-nct-* → **nt**","*plumbum* → plomo, *septem* → siete, *sanctum* → santo"),
  row("*-ari-* → **er**|*-ari-* → **er**|*-ari-* → **er**|*-ari-* → **er**","*primarium* → primero, *ferrarium* → herrero"),
  row("Sinkoparen ondoren talde berriak: *m’n* → **mbr**, *m’l* → **mbl**, *m’r* → **mbr**|Grupos nuevos tras la síncopa: *m’n* → **mbr**, *m’l* → **mbl**, *m’r* → **mbr**|Groupes nés de la syncope : *m’n* → **mbr**, *m’l* → **mbl**, *m’r* → **mbr**|مجموعات جديدة بعد الحذف: *m’n* → **mbr**، *m’l* → **mbl**، *m’r* → **mbr**","*hominem* → hombre, *tremulare* → temblar, *humerum* → hombro"),
  row("Metatesia: soinu bat lekuz aldatzen da|Metátesis: un sonido cambia de sitio|Métathèse : un son change de place|القلب المكاني: صوت يغيّر موضعه","*inter* → entre, *semper* → siempre, *tenerum* → tierno"),
  row("Hasierako *i-* → **j-**; *g-* + *e* → **y-** edo **h-**|*i-* inicial → **j-**; *g-* + *e* → **y-** o **h-**|*i-* initial → **j-** ; *g-* + *e* → **y-** ou **h-**|*i-* في البداية → **j-**؛ *g-* + *e* → **y-** أو **h-**","*iuvenem* → joven, *generum* → yerno, *germanum* → hermano"),
  row("Amaieran *-s* eta *-l* baino ez dira gordetzen; silaba bakarrekoetan *-m* → **n**|Al final solo se conservan *-s* y *-l*; en los monosílabos, *-m* → **n**|En finale, seuls *-s* et *-l* se conservent ; dans les monosyllabes, *-m* → **n**|في الآخر لا يبقى إلا *-s* و*-l*؛ وفي الكلمات ذات المقطع الواحد *-m* → **n**","*amas* → amas, *mel* → miel, *amat* → ama, *cum* → con, *quem* → quien")]}
});
U.parts.push({
 h:O("Zerrenda: hitzak eta aldaketak","Lista: palabras y cambios","Liste : mots et changements","القائمة: الكلمات والتغيّرات"),
 p:O("<p>Aukeratu lege bat eta ikusi zein hitzetan betetzen den, edo bilatu hitz bat. Txartel bakoitzean, aldaketak eta familia bereko **kultismo** bat daude: hori ere eskatzen du EBAUko B.1 galderak (bi hitz herrikoi eta bi kultismo).</p><p>**Kontuz:** *-m* beti galtzen da; horregatik ez dugu errepikatzen. EBAUn ez da nahikoa hori esatea, ezta infinitiboen *-e* galdu dela esatea ere: beste aldaketa bat azaldu behar da gutxienez.</p>",
  "<p>Elige una ley y mira en qué palabras se cumple, o busca una palabra. En cada ficha están los cambios y un **cultismo** de la misma familia: también lo pide la pregunta B.1 de la PAU (dos palabras patrimoniales y dos cultismos).</p><p>**Cuidado:** la *-m* se pierde siempre; por eso no la repetimos. En la PAU no basta con decir eso, ni que se ha perdido la *-e* del infinitivo: hay que explicar al menos otro cambio.</p>",
  "<p>Choisis une loi et regarde dans quels mots elle s’applique, ou cherche un mot. Chaque fiche donne les changements et un **mot savant** de la même famille : la question B.1 de l’examen le demande aussi (deux mots populaires et deux mots savants).</p><p>**Attention :** le *-m* tombe toujours ; nous ne le répétons donc pas. À l’examen, il ne suffit pas de dire cela, ni que le *-e* de l’infinitif est tombé : il faut expliquer au moins un autre changement.</p>",
  "<p>اختر قانونًا وانظر في أيّ كلمات يتحقّق، أو ابحث عن كلمة. في كلّ بطاقة التغيّراتُ و**كلمة عالِمة** من العائلة نفسها، وهذا مطلوب أيضًا في السؤال B.1 من الامتحان (كلمتان موروثتان وكلمتان عالِمتان).</p><p>**انتبه:** تسقط *-m* دائمًا، ولذلك لا نكرّرها. ولا يكفي في الامتحان ذكر ذلك ولا ذكر سقوط *-e* من المصدر: يجب شرح تغيّر آخر على الأقلّ.</p>"),
 x:"gz"});
U.self.push(O("…hitz bakoitzari familia bereko kultismo bat lotzen.","…relacionar cada palabra con un cultismo de la misma familia.","…relier chaque mot à un mot savant de la même famille.","…أربط كلّ كلمة بكلمة عالِمة من عائلتها."));
U.ex.push(
 {k:"gz1", T:O("3. Aurkitu hitza","3. Encuentra la palabra","3. Trouve le mot","3. جد الكلمة"), D:O("Hogei hitz gehiago: zein da bilakaera osoa izan duen hitza?","Veinte palabras más: ¿cuál es la que ha tenido la evolución completa?","Vingt mots de plus : lequel a connu l’évolution complète ?","عشرون كلمة أخرى: ما الكلمة التي تطوّرت تطوّرًا كاملًا؟")},
 {k:"gz2", T:O("4. Zein lege bete da?","4. ¿Qué ley se ha cumplido?","4. Quelle loi s’applique ?","4. أيّ قانون تحقّق؟"), D:O("Hiru legeetatik bakarra gertatzen da hitz horretan.","De las tres leyes, solo una se da en esa palabra.","Des trois lois, une seule s’applique à ce mot.","من القوانين الثلاثة يتحقّق واحد فقط في هذه الكلمة.")},
 {k:"gz3", T:O("5. Alderantziz: zein hitzetan?","5. Al revés: ¿en qué palabra?","5. À l’envers : dans quel mot ?","5. بالعكس: في أيّ كلمة؟"), D:O("Lege bat emanda, aukeratu hori betetzen duen hitza.","Dada una ley, elige la palabra en la que se cumple.","À partir d’une loi, choisis le mot où elle s’applique.","لديك قانون: اختر الكلمة التي يتحقّق فيها.")},
 {k:"gz4", T:O("6. Zein da kultismoa?","6. ¿Cuál es el cultismo?","6. Quel est le mot savant ?","6. ما الكلمة العالِمة؟"), D:O("Hiru hitzak familia berekoak dira. Zeinek gorde du latinezko erroa ia aldatu gabe?","Las tres palabras son de la misma familia. ¿Cuál conserva la raíz latina casi sin cambios?","Les trois mots sont de la même famille. Lequel garde la racine latine presque intacte ?","الكلمات الثلاث من عائلة واحدة. أيّها حافظ على الجذر اللاتيني دون تغيير تقريبًا؟")}
);
U.task.T = O("7. Zeregina: hitz-detektibea","7. Tarea: detective de palabras","7. Tâche : détective des mots","7. مهمة: محقّق الكلمات");
}

/* ---------- ariketak: pistak eta azalpenak hitzaren urratsetatik ateratzen dira ---------- */
const gzN = s => s.normalize("NFD").replace(/[\u0304\u0306]/g, "").normalize("NFC");
const gzW = la => { const w = LATINA.gz.words.find(w => gzN(w.la) === la); if(!w) throw new Error("gz hitza " + la); return w; };
const gzStep = s => s.op ? `*${s.a}* → **${s.b}**` : `*${s.a}*`;
const gzAll = w => w.st.map(gzStep).join("; ");
const gzHint = k => { const g = {}; ["eu","es","fr","ar"].forEach(l => g[l] = {eu:"Begiratu lege honi: ",es:"Fíjate en esta ley: ",fr:"Pense à cette loi : ",ar:"انتبه إلى هذا القانون: "}[l] + LATINA.gz.law[k][l] + "."); return g; };
LATINA.ariketak.gz1 = [
 ["populum",["pueblo","pópulo","puepo"],0],["auriculam",["aurícula","oreja","orella"],1],["dominum",["domino","dono","dueño"],2],
 ["hominem",["homne","hombre","hueme"],1],["lactem",["leche","lache","lacte"],0],["speculum",["espéculo","espejo","especo"],1],
 ["frigidum",["frío","frígido","frigo"],0],["veritatem",["veridad","vertad","verdad"],2],["plorare",["plorar","llorar","florar"],1],
 ["filum",["hijo","filo","hilo"],2],["plateam",["plaza","llatea","placha"],0],["caecum",["ceco","ciego","cego"],1],
 ["iuvenem",["yuvén","juven","joven"],2],["semper",["siempre","semper","siemper"],0],["tremulare",["tremolar","temblar","tremblar"],1],
 ["mensam",["mensa","miesa","mesa"],2],["multum",["mucho","multo","molto"],0],["somnum",["somno","sueño","soño"],1],
 ["integrum",["íntegro","entegro","entero"],2],["civitatem",["ciudad","civitad","cividad"],0]
].map(([la,o,a]) => { const w = gzW(la); if(w.eu !== o[a]) throw new Error("gz1 " + la);
  return {s:w.la, o:o.map(W), a, h:gzHint((w.st.find(s => !["uo","apo"].includes(s.k)) || w.st[0]).k), tr:gzAll(w)}; });
const gzQ = (id, la, k, d) => { const w = gzW(la); if(!w.st.some(s => s.k === k) || w.st.some(s => d.includes(s.k))) throw new Error(id + " " + la); return w; };
LATINA.ariketak.gz2 = [
 ["novum","o",["e","son"]],["terram","e",["o","i"]],["linguam","i",["u","e"]],["furcam","u",["o","son"]],["taurum","au",["ae","u"]],
 ["poenam","ae",["au","e"]],["insulam","sin",["pro","gem"]],["spumam","pro",["sin","f"]],["formicam","f",["ig","vd"]],["catenam","son",["vd","gem"]],
 ["cadere","vd",["son","sin"]],["planum","ll",["gem","f"]],["octo","ct",["j","red"]],["mulierem","j",["n","yz"]],["annum","n",["f","j"]],
 ["lancea","yz",["j","ct"]],["primarium","ari",["yz","ct"]],["cuppam","gem",["son","red"]],["sponsum","red",["ct","son"]],["inter","met",["epe","apo"]]
].map(([la,k,d],i) => { const w = gzQ("gz2", la, k, d), L4 = LATINA.gz.law, ks = [...d]; ks.splice((i*2)%3, 0, k); const st = w.st.find(s => s.k === k);
  return {s:`*${w.la}* → **${w.eu}**`, nl:1, o:ks.map(x => L4[x]), a:(i*2)%3,
   h:SPLIT(`Alderatu hotsak: ${gzStep(st)}.|Compara los sonidos: ${gzStep(st)}.|Compare les sons : ${gzStep(st)}.|قارن الأصوات: ${gzStep(st)}.`), tr:gzAll(w)}; });
LATINA.ariketak.gz3 = [
 ["o","rotam",["dentem","mensam"]],["e","petram",["noctem","portam"]],["son","lupum",["filum","annum"]],["vd","reginam",["vitam","capram"]],
 ["ll","clavem",["florem","collum"]],["j","oculum",["octo","tabulam"]],["n","castaneam",["plateam","manum"]],["ct","factum",["fixum","septem"]],
 ["f","fabulam",["fontem","febrem"]],["sin","nobilem",["dolorem","crudelem"]],["pro","scholam",["sensum","silvam"]],["au","aurum",["aquam","urticam"]],
 ["epe","leguminem",["lumbum","manum"]],["red","ursum",["terram","corpus"]],["yz","martium",["mortem","filium"]],["met","tenerum",["terram","manum"]]
].map(([k,la,d],i) => { const w = gzQ("gz3", la, k, []), p = (i*2+1)%3, st = w.st.find(s => s.k === k);
  const o = d.map(x => { if(x === "florem") return "*florem* → flor"; const v = gzW(x); if(v.st.some(s => s.k === k)) throw new Error("gz3 " + x); return `*${v.la}* → ${v.eu}`; });
  o.splice(p, 0, `*${w.la}* → ${w.eu}`);
  return {s:LATINA.gz.law[k], nl:1, o:o.map(W), a:p,
   h:SPLIT(`Bilatu aldaketa hau: ${gzStep(st)}.|Busca este cambio: ${gzStep(st)}.|Cherche ce changement : ${gzStep(st)}.|ابحث عن هذا التغيّر: ${gzStep(st)}.`), tr:gzAll(w)}; });
LATINA.ariketak.gz4 = [
 ["oculum",["ojera","ocular","ojeada"],1],["noctem",["nocturno","anochecer","trasnochar"],0],["filium",["ahijado","hijastro","filial"],2],["aurum",["dorado","áureo","desdorar"],1],
 ["lactem",["lácteo","lechero","lechal"],0],["ovum",["huevera","óvulo","huevería"],1],["plenum",["llenar","relleno","plenitud"],2],["aquam",["acuático","aguacero","desagüe"],0],
 ["mortem",["muerto","mortal","muerte"],1],["pluviam",["llovizna","lluvioso","pluvial"],2],["capillum",["capilar","cabellera","descabellado"],0],["populum",["pueblerino","popular","poblado"],1],
 ["ferrum",["herradura","herrumbre","férreo"],2],["digitum",["digital","dedal","dedazo"],0],["somnum",["soñar","somnífero","ensueño"],1],["insulam",["isleño","islote","península"],2]
].map(([la,o,a]) => { const w = gzW(la);
  return {s:w.la, cue:"→ **"+w.eu+"**", o:o.map(W), a,
   h:SPLIT(`Bilatu *${w.la}* hitzetik gertuen dagoen forma: gaztelaniazko aldaketarik gabe.|Busca la forma más cercana a *${w.la}*: sin los cambios del castellano.|Cherche la forme la plus proche de *${w.la}* : sans les changements du castillan.|ابحث عن الصيغة الأقرب إلى *${w.la}*: بلا تغيّرات القشتالية.`),
   tr:SPLIT(`Beste biek bilakaera osoa erakusten dute: ${gzAll(w)}.|Las otras dos muestran la evolución completa: ${gzAll(w)}.|Les deux autres montrent l’évolution complète : ${gzAll(w)}.|الأخريان تُظهران التطوّر الكامل: ${gzAll(w)}.`)}; });
