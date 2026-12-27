/* EUSKARA · Latinetik euskarara: EBAUko B.1 galdera (euskal hitzak).
   Hitzen zerrenda: UPV/EHUren 2026-09-24ko akta, 2. eranskina. Azalpenak, urratsak eta ariketak geureak dira.
   (O() sintaxia1.js-en eta SPLIT() sintaxia3.js-en daude.) */
LATINA.eh = {
/* legeak / leyes: id → [izena, laburpena] */
law:{
 dip:SPLIT("Diptongorik ez (*e*, *o*)|Sin diptongo (*e*, *o*)|Pas de diphtongue (*e*, *o*)|بلا صائت مزدوج (*e*, *o*)"),
 fu:SPLIT("Amaierako *-u* gordetzen da|La *-u* final se conserva|Le *-u* final se conserve|تبقى *-u* الأخيرة"),
 au:SPLIT("*au* gordetzen da|*au* se conserva|*au* se conserve|يبقى *au*"),
 ae:SPLIT("*ae* → e|*ae* → e|*ae* → e|*ae* → e"),
 yod:SPLIT("Yod: *e, i* + bokala|Yod: *e, i* + vocal|Yod : *e, i* + voyelle|اليود: *e, i* + صائت"),
 vow:SPLIT("Bokalaren tinbre-aldaketa|Cambio de timbre de la vocal|Changement de timbre de la voyelle|تغيّر جرس الصائت"),
 ini:SPLIT("Hasierako ahostunketa: *p, t, c-* → b, d, g-|Sonorización inicial: *p, t, c-* → b, d, g-|Sonorisation initiale : *p, t, c-* → b, d, g-|تجهير أوّل الكلمة: *p, t, c-* → b, d, g-"),
 vl:SPLIT("Bokal arteko *p, t, c* gordetzen dira|*p, t, c* entre vocales se conservan|*p, t, c* entre voyelles se conservent|تبقى *p, t, c* بين صائتين"),
 nl:SPLIT("Ahostunketa *n, m, l* ondoren|Sonorización tras *n, m, l*|Sonorisation après *n, m, l*|التجهير بعد *n, m, l*"),
 ck:SPLIT("*c* + *e, i* = /k/, /g/: mailegu zaharra|*c* + *e, i* = /k/, /g/: préstamo antiguo|*c* + *e, i* = /k/, /g/ : emprunt ancien|*c* + *e, i* = /k/، /g/: اقتراض قديم"),
 pal:SPLIT("*c* + *e, i* → z, tz, ts, tx: mailegu berriagoa|*c* + *e, i* → z, tz, ts, tx: préstamo más reciente|*c* + *e, i* → z, tz, ts, tx : emprunt plus récent|*c* + *e, i* → z, tz, ts, tx: اقتراض أحدث"),
 f:SPLIT("*f-* → p, b, h edo galdu|*f-* → p, b, h o se pierde|*f-* → p, b, h ou disparaît|*f-* → p, b, h أو تسقط"),
 vd:SPLIT("Bokal arteko *b, d, g*: gorde edo galdu|*b, d, g* entre vocales: se conservan o se pierden|*b, d, g* entre voyelles : conservées ou perdues|*b, d, g* بين صائتين: تبقى أو تسقط"),
 pr:SPLIT("Bokal protetikoa *r-* aurrean|Vocal protética ante *r-*|Voyelle prothétique devant *r-*|صائت مضاف قبل *r-*"),
 lr:SPLIT("Bokal arteko *l* → r|*l* entre vocales → r|*l* entre voyelles → r|*l* بين صائتين → r"),
 n:SPLIT("Bokal arteko *n* galtzen da|*n* entre vocales se pierde|*n* entre voyelles tombe|تسقط *n* بين صائتين"),
 ana:SPLIT("Anaptixia: bokal bat tartean|Anaptixis: vocal intercalada|Anaptyxe : voyelle intercalée|إقحام صائت بين صامتين"),
 clu:SPLIT("Kontsonante-taldea sinplifikatzen da|El grupo consonántico se simplifica|Le groupe consonantique se simplifie|تبسيط مجموعة الصوامت"),
 ps:SPLIT("Bokal protetikoa *s* + herskariaren aurrean|Vocal protética ante *s* + oclusiva|Voyelle prothétique devant *s* + occlusive|صائت مضاف قبل *s* + انفجاري"),
 sz:SPLIT("*s* → z|*s* → z|*s* → z|*s* → z"),
 aff:SPLIT("*s* → tz, ts, tx (amaieran edo *r, l, n* ondoren)|*s* → tz, ts, tx (al final o tras *r, l, n*)|*s* → tz, ts, tx (en finale ou après *r, l, n*)|*s* → tz, ts, tx (في الآخر أو بعد *r, l, n*)"),
 gem:SPLIT("Kontsonante bikoitza → bakuna|Geminada → simple|Consonne double → simple|صامت مضاعف → مفرد"),
 oth:SPLIT("Beste aldaketa bat|Otro cambio|Autre changement|تغيّر آخر"),
 rom:SPLIT("Erromantzeetan bezala (mailegu berriagoa)|Como en las lenguas romances (préstamo más reciente)|Comme dans les langues romanes (emprunt plus récent)|كما في اللغات الرومانسية (اقتراض أحدث)")
},
ui:{
 all:O("Lege guztiak","Todas las leyes","Toutes les lois","كلّ القوانين"),
 pick:O("Aukeratu lege bat","Elige una ley","Choisis une loi","اختر قانونًا"),
 find:O("Bilatu hitz bat…","Busca una palabra…","Cherche un mot…","ابحث عن كلمة…"),
 n:O("hitz","palabras","mots","كلمة"),
 cs:O("gaztelaniaz","en castellano","en castillan","بالقشتالية"),
 none:O("Ez dago horrelako hitzik.","No hay ninguna palabra así.","Aucun mot trouvé.","لا توجد كلمة كهذه."),
 q:O("Zerrenda ofizialeko jatorria; ziurtatzeke.","Origen según la lista oficial; sin confirmar.","Origine selon la liste officielle ; à confirmer.","الأصل حسب القائمة الرسمية؛ يحتاج إلى تأكيد.")
}
};
/* latina ¦ euskara ¦ euskarazko azalpena ¦ es ¦ fr ¦ ar ¦ gaztelaniazko ahaidea ¦ urratsak (lege:aldaketa; «=» gorde) ¦ ? zalantza */
LATINA.eh.words = `
altarem¦aldare¦¦altar¦autel¦مذبح¦¦nl:-lt- > -ld-
anatem¦ahate¦¦pato¦canard¦بطّة¦ánade¦n:-n- > h;vl:-t- = t
angelum¦aingeru¦¦ángel¦ange¦ملاك¦¦vow:a > ai;lr:-l- > r;fu:-u = u
apricum¦apiriko¦eguzkitsua¦soleado¦ensoleillé¦مُشمس¦¦ana:-pr- > -pir-;vl:-c- = k;vow:-u > o¦?
aprilem¦apiril(a)¦¦abril¦avril¦أبريل¦¦ana:-pr- > -pir-;oth:-e > ∅
arenam¦area¦hondarra¦arena¦sable¦رمل¦¦n:-n- > ∅
astrum¦asturu¦zoria¦suerte, destino¦chance, destin¦حظّ، نصيب¦astro¦ana:-tr- > -tur-;fu:-u = u
ballenam¦balea¦¦ballena¦baleine¦حوت¦¦gem:-ll- > l;n:-n- > ∅
balneum¦bainu¦¦baño¦bain¦حمّام¦¦yod:-lne- > -in-;fu:-u = u
bestiam¦piztia¦¦fiera, alimaña¦bête sauvage¦وحش¦bestia¦oth:b- > p-;vow:e > i;sz:s > z
bucellam¦okela¦haragia; zatia¦carne; trozo¦viande ; morceau¦لحم؛ قطعة¦¦oth:b- > ∅;vow:u > o;ck:-c- = k;gem:-ll- > l
caelum¦zeru¦¦cielo¦ciel¦سماء¦¦ae:ae > e;pal:c- > z-;lr:-l- > r;fu:-u = u
caeresiam¦gerezi(a)¦¦cereza¦cerise¦كرز¦¦ini:c- > g-;ck:c- = /g/;ae:ae > e;sz:-s- > z
calcium, calcia¦galtza¦¦calza, pantalón¦chausse, pantalon¦سروال¦¦ini:c- > g-;yod:-ci- > tz
calciata¦galtzada¦¦calzada¦chaussée¦طريق مرصوف¦¦ini:c- > g-;yod:-ci- > tz;rom:-t- > d
caldariam¦galdara¦¦caldera¦chaudière, chaudron¦مِرجل¦¦ini:c- > g-;yod:-ria > -ra
camellum¦gamelu¦¦camello¦chameau¦جمل¦¦ini:c- > g-;gem:-ll- > l;fu:-u = u
caminum¦kamio¦errepidea¦carretera¦route¦طريق¦camino¦n:-n- > ∅;vow:-u > o
castaneam¦gaztaina¦¦castaña¦châtaigne¦كستناء¦¦ini:c- > g-;sz:s > z;yod:-ne- > -in-
castellum¦gaztelu¦¦castillo¦château¦قلعة¦¦ini:c- > g-;sz:s > z;gem:-ll- > l;fu:-u = u
catenam¦kate¦¦cadena¦chaîne¦سلسلة¦¦vl:-t- = t;n:-n- > ∅;oth:-ea > -e
catillum¦katilu¦¦tazón, taza¦bol, tasse¦فنجان¦¦vl:-t- = t;gem:-ll- > l;fu:-u = u
cattum¦katu¦¦gato¦chat¦قطّ¦¦gem:-tt- > t;fu:-u = u
causam¦gauza¦¦cosa¦chose¦شيء¦¦ini:c- > g-;au:au = au;sz:-s- > z
causatum¦gozatu¦¦gozar¦jouir, profiter¦تمتّع¦¦ini:c- > g-;rom:au > o;sz:-s- > z;vl:-t- = t;fu:-u = u¦?
caveam¦kabia¦¦nido¦nid¦عشّ¦gavia, jaula¦vd:-v- > b;yod:-ea- > -ia-
cellam¦gela¦¦habitación¦chambre, pièce¦غرفة¦celda¦ini:c- > g-;ck:c- = /g/;gem:-ll- > l
cepullam¦tipula¦¦cebolla¦oignon¦بصل¦¦oth:c- > t-;vow:e > i;vl:-p- = p;gem:-ll- > l
certum¦gertu¦prest; hurbil¦preparado; cerca¦prêt ; proche¦جاهز؛ قريب¦cierto¦ini:c- > g-;ck:c- = /g/;dip:e = e;fu:-u = u
cicerem¦txitxirio, txitxiro¦¦garbanzo¦pois chiche¦حمّص¦¦pal:c > tx;vow:e > i
cogitatum¦gogaitu¦aspertu¦aburrir, hartar¦lasser, ennuyer¦أملّ¦cuidado¦ini:c- > g-;oth:-gita- > -gai-;fu:-u = u¦?
coronam¦koroa¦¦corona¦couronne¦تاج¦¦n:-n- > ∅
corpus¦gorputz¦¦cuerpo¦corps¦جسم¦¦ini:c- > g-;dip:o = o;aff:-s > -tz
crucem¦gurutze¦¦cruz¦croix¦صليب¦¦ini:c- > g-;ana:cr- > gur-;pal:-c- > tz
cupellam¦kupela¦¦tonel, cuba¦tonneau¦برميل¦cubela¦vl:-p- = p;gem:-ll- > l
digitalem¦di(gi)tare¦titarea¦dedal¦dé à coudre¦كُشتبان¦¦vd:-gi- > ∅;vl:-t- = t;lr:-l- > r
dominicam¦domeka¦igandea¦domingo¦dimanche¦الأحد¦¦n:-n- > ∅;oth:-ii- > e;vl:-c- = k
ecclesiam¦eliza, eleiza¦¦iglesia¦église¦كنيسة¦¦clu:-ccl- > l;sz:-s- > z;oth:eleiza > eliza
fagum¦pago¦¦haya¦hêtre¦زان¦¦f:f- > p-;vd:-g- = g;vow:-u > o
festam¦festa, bezta¦jaia¦fiesta¦fête¦عيد¦¦dip:e = e;f:f- > b-;sz:s > z
ficum¦piku, iku¦¦higo¦figue¦تين¦¦f:f- > p- / ∅;vl:-c- = k;fu:-u = u
fidem¦fede¦¦fe¦foi¦إيمان¦¦vow:i > e;vd:-d- = d
florem¦lore¦¦flor¦fleur¦زهرة¦¦clu:fl- > l-
formam¦horma¦pareta¦pared¦mur¦جدار¦forma, horma¦f:f- > h-
fortis¦bortitz¦gogorra, zakarra¦fuerte, violento¦fort, violent¦قويّ، عنيف¦¦f:f- > b-;dip:o = o;aff:-s > -tz
gentem¦jende¦¦gente¦gens¦ناس¦¦oth:g- > j-;nl:-nt- > -nd-
gloriam¦loria¦¦gloria¦gloire¦مجد¦¦clu:gl- > l-
granum¦garau¦alea¦grano¦grain¦حبّة¦¦ana:gr- > gar-;n:-n- > ∅;fu:-u = u
gratiam¦Garazi¦emakume-izena¦Gracia (nombre)¦Grâce (prénom)¦غراسيا (اسم علم)¦¦ana:gr- > gar-;yod:-ti- > z;oth:-a > ∅
gulam¦gura¦nahia¦gana, deseo¦envie¦رغبة¦gula¦lr:-l- > r
habere¦abere¦¦animal, ganado¦bétail¦ماشية¦haber¦oth:h- > ∅;vd:-b- = b
honorem¦ohore¦¦honor¦honneur¦شرف¦¦oth:h- > ∅;n:-n- > h
hortum¦ortu¦baratzea¦huerto¦potager¦بستان¦¦oth:h- > ∅;dip:o = o;fu:-u = u
incensum¦intsentsu¦¦incienso¦encens¦بخور¦¦pal:-c- > ts;aff:-ns- > -nts-;fu:-u = u
insertatum¦txertatu¦¦injertar; insertar¦greffer ; insérer¦طعّم؛ أدرج¦¦oth:in- > ∅;aff:s > tx;vl:-t- = t;fu:-u = u
lacum¦laku¦¦lago¦lac¦بحيرة¦¦vl:-c- = k;fu:-u = u
lapis¦lapitz¦arbela; arkatza¦pizarra; lápiz¦ardoise ; crayon¦أردواز؛ قلم رصاص¦lápiz¦vl:-p- = p;aff:-s > -tz
librum¦liburu¦¦libro¦livre¦كتاب¦¦ana:-br- > -bur-;fu:-u = u
lucanicam¦lukainka¦txistorra modukoa¦longaniza¦saucisse¦نقانق¦¦vl:-c- = k;oth:-ani- > -ain-
lucrum¦lukuru¦interes gehiegizkoa¦usura¦usure¦رِبا¦logro, lucro¦ana:-cr- > -kur-;fu:-u = u
magis¦maiz¦sarri¦a menudo¦souvent¦غالبًا¦más¦vd:-g- > ∅;sz:-s > -z
magister¦maizter¦errentaria¦inquilino, arrendatario¦locataire, métayer¦مستأجر¦maestro¦vd:-g- > ∅;sz:s > z
magistrum¦maisu¦¦maestro¦maître¦معلّم¦¦vd:-g- > ∅;clu:-str- > s;fu:-u = u
mantilem¦maindire¦izara¦sábana¦drap¦ملاءة¦mantel¦vow:a > ai;nl:-nt- > -nd-;lr:-l- > r
martis (dies)¦martitzen¦asteartea¦martes¦mardi¦الثلاثاء¦¦aff:-s > -tz-;oth:∅ > -en
martium¦martxo¦¦marzo¦mars¦مارس¦¦yod:-ti- > tx;vow:-u > o
milvum¦miru¦¦milano¦milan (oiseau)¦حدأة¦¦clu:-lv- > l;lr:-l- > r;fu:-u = u
minacium, minacia¦mehatxu¦¦amenaza¦menace¦تهديد¦¦vow:i > e;n:-n- > h;yod:-ci- > tx;fu:-u = u
missam¦meza¦¦misa¦messe¦قدّاس¦¦vow:i > e;gem:-ss- > s;sz:-s- > z
monetam¦moeta, mueta¦mota¦tipo, clase¦type, sorte¦نوع¦moneda¦n:-n- > ∅;vl:-t- = t
muccum¦muki¦¦moco¦morve¦مخاط¦¦gem:-cc- > k;vow:-u > i
pacem¦bake¦¦paz¦paix¦سلام¦¦ini:p- > b-;ck:-c- = k
parcatum¦barkatu¦¦perdonar¦pardonner¦غفر¦¦ini:p- > b-;vl:-t- = t;fu:-u = u
peccatum¦bekatu¦¦pecado¦péché¦خطيئة¦¦ini:p- > b-;gem:-cc- > k;vl:-t- = t;fu:-u = u
pensatum¦pentsatu¦¦pensar¦penser¦فكّر¦¦aff:-ns- > -nts-;vl:-t- = t;fu:-u = u
pernam¦berna¦zangoa¦pierna, pantorrilla¦jambe, mollet¦ساق¦¦ini:p- > b-;dip:e = e
persicam¦mertxika¦muxika¦melocotón¦pêche¦خوخ¦prisco¦oth:p- > m-;aff:-rs- > -rtx-;vl:-c- = k
personam¦pertsona¦¦persona¦personne¦شخص¦¦aff:-rs- > -rts-
picem¦bike¦galipota modukoa¦pez (brea)¦poix¦زفت¦¦ini:p- > b-;ck:-c- = k
pilum¦bilo¦ilea¦pelo¦poil¦شعر¦¦ini:p- > b-;vow:-u > o
piper¦piper, pipar¦¦pimienta, pimiento¦poivre, piment¦فلفل¦¦vl:-p- = p;vow:e > a
placet¦laket¦gogoko¦gusta, agrada¦cela plaît¦يُعجب¦place¦clu:pl- > l-;ck:-c- = k
planum¦lau¦¦llano¦plat, plan¦مستوٍ¦¦clu:pl- > l-;n:-n- > ∅;fu:-u = u
plateam¦plaza¦¦plaza¦place¦ساحة¦¦yod:-te- > z
plumam¦luma¦¦pluma¦plume¦ريشة¦¦clu:pl- > l-
portam¦borta¦atea¦puerta¦porte¦باب¦¦ini:p- > b-;dip:o = o
pulsatum¦bultzatu¦¦empujar, impulsar¦pousser¦دفع¦¦ini:p- > b-;aff:-ls- > -ltz-;vl:-t- = t;fu:-u = u
puteum¦putzu¦¦pozo¦puits¦بئر¦¦yod:-te- > tz;fu:-u = u
rationem¦arrazoi¦¦razón¦raison¦سبب، عقل¦¦pr:r- > arr-;yod:-ti- > z;n:-n- > ∅
regem¦errege¦¦rey¦roi¦ملك¦¦pr:r- > err-;vd:-g- = g
reginam¦erregina¦¦reina¦reine¦ملكة¦¦pr:r- > err-;vd:-g- = g
regulam¦erregela¦araua¦regla¦règle¦قاعدة¦¦pr:r- > err-;vd:-g- = g;vow:u > e
Romam¦Erroma¦¦Roma¦Rome¦روما¦¦pr:r- > err-
rosam¦arrosa, larrosa¦¦rosa¦rose¦وردة¦¦pr:r- > arr-
rotam¦errota¦¦molino¦moulin¦طاحونة¦rueda¦pr:r- > err-;dip:o = o;vl:-t- = t
sabbatum¦zapatu¦larunbata¦sábado¦samedi¦السبت¦¦sz:s- > z-;gem:-bb- > p;vl:-t- = t;fu:-u = u
saeculum¦sekulu, sekula¦mendea; inoiz¦siglo; jamás¦siècle ; jamais¦قرن؛ أبدًا¦¦ae:ae > e;vl:-c- = k;fu:-u = u
sagmarium¦zamari¦zaldia¦caballería, caballo¦cheval, bête de somme¦دابّة، حصان¦acémila¦sz:s- > z-;clu:-gm- > m;oth:-ium > -i
sanctum¦zaindu¦saindua, santua¦santo¦saint¦قدّيس¦¦sz:s- > z-;nl:-nct- > -ind-;fu:-u = u¦?
saporem¦zapore¦¦sabor¦saveur¦طعم¦¦sz:s- > z-;vl:-p- = p
sartaginem¦zartagin¦¦sartén¦poêle¦مقلاة¦¦sz:s- > z-;vd:-g- = g;oth:-e > ∅
scholam¦eskola¦¦escuela¦école¦مدرسة¦¦ps:sch- > esk-;dip:o = o
secalem¦zekale, zekare¦¦centeno¦seigle¦شيلم¦¦sz:s- > z-;vl:-c- = k;lr:-l- > l / r
sellam¦zela¦¦silla de montar¦selle¦سرج¦silla¦sz:s- > z-;gem:-ll- > l
sensum¦zentzu¦¦sentido, juicio¦sens, bon sens¦رشد، معنى¦seso¦sz:s- > z-;aff:-ns- > -ntz-;fu:-u = u
sigillum¦zigilu¦¦sello¦sceau, timbre¦ختم¦¦sz:s- > z-;vd:-g- = g;gem:-ll- > l;fu:-u = u
solum¦zoru¦¦suelo¦sol¦أرضية¦¦sz:s- > z-;dip:o = o;lr:-l- > r;fu:-u = u
sortem¦zorte¦¦suerte¦chance¦حظّ¦¦sz:s- > z-;dip:o = o
spatham¦ezpata¦¦espada¦épée¦سيف¦¦ps:sp- > ezp-;sz:s > z;vl:-t- = t
speculum¦izpilu¦¦espejo¦miroir¦مرآة¦¦ps:sp- > izp-;sz:s > z;oth:-ecul- > -il-;fu:-u = u
spiritum¦izpiritu¦¦espíritu¦esprit¦روح¦¦ps:sp- > izp-;sz:s > z;vl:-t- = t;fu:-u = u
tempora¦denbora¦¦tiempo¦temps¦زمن¦¦ini:t- > d-;dip:e = e;nl:-mp- > -nb-
tentam¦denda¦¦tienda¦tente ; boutique¦خيمة؛ دكّان¦¦ini:t- > d-;dip:e = e;nl:-nt- > -nd-
turrem¦dorre¦¦torre¦tour¦برج¦¦ini:t- > d-;vow:u > o
villum¦bilo¦ilea¦pelo¦poil¦شعر¦vello¦oth:v- > b-;gem:-ll- > l;vow:-u > o
voluntatem¦borondate¦¦voluntad¦volonté¦إرادة¦¦oth:v- > b-;vow:u > o;lr:-l- > r;nl:-nt- > -nd-;vl:-t- = t
`.trim().split("\n").map(r => { const c = r.split("¦"); return {la:c[0], eu:c[1], m:{eu:c[2], es:c[3], fr:c[4], ar:c[5]}, cs:c[6], q:c[8] === "?",
  st:c[7].split(";").map(s => { const k = s.indexOf(":"), p = s.slice(k+1).split(/ ([>=]) /); return {k:s.slice(0,k), a:p[0], op:p[1], b:p[2]}; })}; });

LATINA.units.euskara = {
ins:"VASCONES", c:"c-mint", lv:["lvl_b1","lvl_b2"],
short:O("Latinetik euskarara","Del latín al euskera","Du latin au basque","من اللاتينية إلى الباسكية"),
title:O("Latinetik euskarara: EBAUko B.1 galdera","Del latín al euskera: la pregunta B.1 de la PAU","Du latin au basque : la question B.1 de l’examen","من اللاتينية إلى الباسكية: السؤال B.1 في الامتحان"),
lead:O("Euskara ez dator latinetik, baina mende askoan hitz ugari hartu zizkion. Hitz horiek euskararen ahoskerara moldatu ziren, lege jakin batzuen arabera: haiek ezagututa, *castellum* eta **gaztelu** lotzea erraza da.",
 "El euskera no viene del latín, pero durante siglos tomó de él muchas palabras. Esas palabras se adaptaron a la pronunciación vasca siguiendo unas leyes: si las conoces, unir *castellum* y **gaztelu** es fácil.",
 "Le basque ne vient pas du latin, mais il lui a emprunté beaucoup de mots pendant des siècles. Ces mots se sont adaptés à la prononciation basque selon des lois : si tu les connais, relier *castellum* et **gaztelu** devient facile.",
 "الباسكية ليست من اللاتينية، لكنها أخذت منها كلمات كثيرة طوال قرون. تكيّفت هذه الكلمات مع النطق الباسكي حسب قوانين: إذا عرفتها سهُل عليك ربط *castellum* بـ **gaztelu**."),
parts:[
{h:O("Zer eskatzen da B.1 galderan","Qué se pide en la pregunta B.1","Ce que demande la question B.1","ما المطلوب في السؤال B.1"),
 p:O("<p>Lau aukera ematen dira: bi gaztelaniazko hitzei buruz eta bi euskarazkoei buruz. **Bakarra** aukeratu behar da. Euskarazkoetan, bi latin hitz agertzen dira, eta hauxe egin behar da:</p><ul><li>Bakoitzarentzat, gutxienez **euskal hitz bat** eman: 0,25 puntu hitzeko.</li><li>**Bilakaera fonetikoa** azaldu: 0,5 puntu. Hitz bakoitzean, gutxienez aldaketa bat aipatu.</li></ul><div class=\"box\">**Kontuz:** amaierako *-m* galdu dela esatea **ez da nahikoa**. Beste aldaketa bat behar da.</div><p>Hitz guztiak zerrenda ofizial batetik ateratzen dira: <a href=\"https://www.ehu.eus/documents/d/unibertsitaterako-sarbidea/latin_akta_09-24\" target=\"_blank\" rel=\"noopener\">UPV/EHUren akta (PDF), 2. eranskina</a>. Behean dituzu denak, urratsez urrats azalduta.</p>",
  "<p>Dan cuatro opciones: dos sobre palabras del castellano y dos sobre palabras del euskera. Hay que elegir **una sola**. En las del euskera aparecen dos palabras latinas, y hay que hacer esto:</p><ul><li>Dar al menos **una palabra vasca** para cada una: 0,25 puntos por palabra.</li><li>Explicar la **evolución fonética**: 0,5 puntos. Hay que citar al menos un cambio en cada palabra.</li></ul><div class=\"box\">**Cuidado:** decir que se ha perdido la *-m* final **no basta**. Hace falta otro cambio.</div><p>Todas las palabras salen de una lista oficial: <a href=\"https://www.ehu.eus/documents/d/unibertsitaterako-sarbidea/latin_akta_09-24\" target=\"_blank\" rel=\"noopener\">acta de la UPV/EHU (PDF), apéndice 2</a>. Abajo las tienes todas, explicadas paso a paso.</p>",
  "<p>On propose quatre options : deux sur des mots castillans et deux sur des mots basques. Il faut en choisir **une seule**. Dans celles du basque, on donne deux mots latins, et il faut :</p><ul><li>Donner au moins **un mot basque** pour chacun : 0,25 point par mot.</li><li>Expliquer l’**évolution phonétique** : 0,5 point. Il faut citer au moins un changement pour chaque mot.</li></ul><div class=\"box\">**Attention :** dire que le *-m* final est tombé **ne suffit pas**. Il faut un autre changement.</div><p>Tous les mots viennent d’une liste officielle : <a href=\"https://www.ehu.eus/documents/d/unibertsitaterako-sarbidea/latin_akta_09-24\" target=\"_blank\" rel=\"noopener\">compte rendu de l’UPV/EHU (PDF), annexe 2</a>. Tu les trouveras tous plus bas, expliqués étape par étape.</p>",
  "<p>تُعطى أربعة خيارات: اثنان عن كلمات قشتالية واثنان عن كلمات باسكية. يُختار **واحد فقط**. في خيارَي الباسكية تظهر كلمتان لاتينيتان، والمطلوب:</p><ul><li>إعطاء **كلمة باسكية** واحدة على الأقلّ لكلّ منهما: 0,25 نقطة لكلّ كلمة.</li><li>شرح **التطوّر الصوتي**: 0,5 نقطة. يجب ذكر تغيّر واحد على الأقلّ في كلّ كلمة.</li></ul><div class=\"box\">**انتبه:** القول إنّ *-m* الأخيرة سقطت **لا يكفي**. يلزم تغيّر آخر.</div><p>كلّ الكلمات من قائمة رسمية: <a href=\"https://www.ehu.eus/documents/d/unibertsitaterako-sarbidea/latin_akta_09-24\" target=\"_blank\" rel=\"noopener\">محضر UPV/EHU (PDF)، الملحق 2</a>. تجدها كلّها أدناه مشروحة خطوة خطوة.</p>")},
{h:O("Mailegu zaharrak eta berriak","Préstamos antiguos y recientes","Emprunts anciens et récents","اقتراضات قديمة وحديثة"),
 p:O("<p>Euskarak ez zituen hitz guztiak aldi berean hartu. Hotsek esaten digute noiz sartu ziren, gutxi gorabehera:</p>","<p>El euskera no tomó todas las palabras a la vez. Los sonidos nos dicen, más o menos, cuándo entraron:</p>","<p>Le basque n’a pas emprunté tous les mots en même temps. Les sons nous disent à peu près quand ils sont entrés :</p>","<p>لم تأخذ الباسكية كلّ الكلمات في وقت واحد. الأصوات تدلّنا تقريبًا على زمن دخولها:</p>"),
 table:{head:[O("Hotsa","Sonido","Son","الصوت"),O("Mailegu zaharra","Préstamo antiguo","Emprunt ancien","اقتراض قديم"),O("Mailegu berriagoa","Préstamo más reciente","Emprunt plus récent","اقتراض أحدث")],
 rows:[["*c* + *e, i*",SPLIT("/k/ edo /g/: *pacem* → **bake**, *cellam* → **gela**|/k/ o /g/: *pacem* → **bake**, *cellam* → **gela**|/k/ ou /g/ : *pacem* → **bake**, *cellam* → **gela**|/k/ أو /g/: *pacem* → **bake**، *cellam* → **gela**"),SPLIT("z, tz, ts, tx: *caelum* → **zeru**, *crucem* → **gurutze**|z, tz, ts, tx: *caelum* → **zeru**, *crucem* → **gurutze**|z, tz, ts, tx : *caelum* → **zeru**, *crucem* → **gurutze**|z, tz, ts, tx: *caelum* → **zeru**، *crucem* → **gurutze**")],
  ["*p-, t-, c-*",SPLIT("b-, d-, g-: *portam* → **borta**|b-, d-, g-: *portam* → **borta**|b-, d-, g- : *portam* → **borta**|b-, d-, g-: *portam* → **borta**"),SPLIT("berdin: *portum* → **portu**|igual: *portum* → **portu**|inchangé : *portum* → **portu**|بلا تغيير: *portum* → **portu**")],
  ["*-um*",SPLIT("-u: *librum* → **liburu**|-u: *librum* → **liburu**|-u : *librum* → **liburu**|-u: *librum* → **liburu**"),SPLIT("-o (batzuetan): *martium* → **martxo**|-o (a veces): *martium* → **martxo**|-o (parfois) : *martium* → **martxo**|-o (أحيانًا): *martium* → **martxo**")],
  ["*gratiam*","**Garazi**","**grazia**"]]}},
{h:O("Bokalen legeak","Las leyes de las vocales","Les lois des voyelles","قوانين الصوائت"),
 table:{head:[O("Legea","Ley","Loi","القانون"),O("Euskaraz","En euskera","En basque","في الباسكية"),O("Gaztelaniaz","En castellano","En castillan","في القشتالية")],
 rows:[[SPLIT("*e* eta *o* tonikoak ez dira diptongo bihurtzen|*e* y *o* tónicas no diptongan|*e* et *o* accentués ne deviennent pas des diphtongues|*e* و*o* المنبورتان لا تصيران صائتًا مزدوجًا"),"*rotam* → **errota**, *tempora* → **denbora**","rueda, tiempo"],
  [SPLIT("Amaierako *-u* gordetzen da|La *-u* final se conserva|Le *-u* final se conserve|تبقى *-u* الأخيرة"),"*lacum* → **laku**, *librum* → **liburu**","lago, libro"],
  [SPLIT("*au* gordetzen da|*au* se conserva|*au* se conserve|يبقى *au*"),"*causam* → **gauza**","cosa"],
  ["*ae* → e","*caelum* → **zeru**","cielo"],
  [SPLIT("Yod: *e, i* + bokala; aurreko kontsonantea aldatzen du|Yod: *e, i* + vocal; cambia la consonante anterior|Yod : *e, i* + voyelle ; elle change la consonne précédente|اليود: *e, i* + صائت؛ تغيّر الصامت السابق"),"*puteum* → **putzu**, *castaneam* → **gaztaina**","pozo, castaña"]]}},
{h:O("Kontsonanteen legeak","Las leyes de las consonantes","Les lois des consonnes","قوانين الصوامت"),
 table:{head:[O("Legea","Ley","Loi","القانون"),O("Euskaraz","En euskera","En basque","في الباسكية"),O("Gaztelaniaz","En castellano","En castillan","في القشتالية")],
 rows:[[SPLIT("**Hasierako ahostunketa:** *p, t, c-* → b, d, g-|**Sonorización inicial:** *p, t, c-* → b, d, g-|**Sonorisation initiale :** *p, t, c-* → b, d, g-|**تجهير أوّل الكلمة:** *p, t, c-* → b, d, g-"),"*peccatum* → **bekatu**, *turrem* → **dorre**, *castellum* → **gaztelu**","pecado, torre, castillo"],
  [SPLIT("**Bokal arteko** *p, t, c* gordetzen dira|*p, t, c* **entre vocales** se conservan|*p, t, c* **entre voyelles** se conservent|تبقى *p, t, c* **بين صائتين**"),"*saporem* → **zapore**, *spatham* → **ezpata**, *lacum* → **laku**","sabor, espada, lago"],
  [SPLIT("*n, m, l* **ondoren**, ahostun bihurtzen dira|**Tras** *n, m, l* se sonorizan|**Après** *n, m, l*, elles deviennent sonores|**بعد** *n, m, l* تصير مجهورة"),"*gentem* → **jende**, *altarem* → **aldare**","gente, altar"],
  [SPLIT("*f-* → p, b, h edo galdu|*f-* → p, b, h o se pierde|*f-* → p, b, h ou disparaît|*f-* → p, b, h أو تسقط"),"*fagum* → **pago**, *formam* → **horma**","haya, horma"],
  [SPLIT("**Bokal protetikoa** *r-* aurrean|**Vocal protética** ante *r-*|**Voyelle prothétique** devant *r-*|**صائت مضاف** قبل *r-*"),"*regem* → **errege**, *rationem* → **arrazoi**","rey, razón"],
  [SPLIT("**Bokal protetikoa** *s* + herskariaren aurrean|**Vocal protética** ante *s* + oclusiva|**Voyelle prothétique** devant *s* + occlusive|**صائت مضاف** قبل *s* + انفجاري"),"*scholam* → **eskola**, *speculum* → **izpilu**","escuela, espejo"],
  [SPLIT("Bokal arteko *l* → **r**|*l* entre vocales → **r**|*l* entre voyelles → **r**|*l* بين صائتين → **r**"),"*gulam* → **gura**, *angelum* → **aingeru**","gula, ángel"],
  [SPLIT("Bokal arteko *n* **galtzen da**|*n* entre vocales **se pierde**|*n* entre voyelles **tombe**|تسقط *n* بين صائتين"),"*coronam* → **koroa**, *honorem* → **ohore**","corona, honor"],
  [SPLIT("**Anaptixia:** herskaria + *r* taldean, bokal bat sartzen da|**Anaptixis:** en el grupo oclusiva + *r* entra una vocal|**Anaptyxe :** une voyelle entre dans le groupe occlusive + *r*|**إقحام صائت** في مجموعة انفجاري + *r*"),"*librum* → **liburu**, *crucem* → **gurutze**","libro, cruz"],
  [SPLIT("Herskaria edo *f* + *l*: lehenengoa galtzen da|Oclusiva o *f* + *l*: se pierde la primera|Occlusive ou *f* + *l* : la première tombe|انفجاري أو *f* + *l*: يسقط الأوّل"),"*plumam* → **luma**, *florem* → **lore**","pluma, flor"],
  ["*s* → **z**","*saporem* → **zapore**, *causam* → **gauza**","sabor, cosa"],
  [SPLIT("*s* → **tz, ts, tx** amaieran edo *r, l, n* ondoren|*s* → **tz, ts, tx** al final o tras *r, l, n*|*s* → **tz, ts, tx** en finale ou après *r, l, n*|*s* → **tz, ts, tx** في الآخر أو بعد *r, l, n*"),"*corpus* → **gorputz**, *pensatum* → **pentsatu**","cuerpo, pensar"],
  [SPLIT("**Kontsonante bikoitza** → bakuna; *-ll-* → l, ez r|**Geminada** → simple; *-ll-* → l, no r|**Consonne double** → simple ; *-ll-* → l, pas r|**صامت مضاعف** → مفرد؛ *-ll-* → l لا r"),"*cattum* → **katu**, *castellum* → **gaztelu**","gato, castillo"]]}},
{h:O("Nola erantzun, urratsez urrats","Cómo responder, paso a paso","Comment répondre, étape par étape","كيف نجيب خطوة خطوة"),
 p:O("<p>Idatzi latin hitza, joan ezkerretik eskuinera hotsez hots, eta eman izena aldaketa bakoitzari.</p>","<p>Escribe la palabra latina, recórrela de izquierda a derecha sonido a sonido y pon nombre a cada cambio.</p>","<p>Écris le mot latin, parcours-le de gauche à droite, son par son, et nomme chaque changement.</p>","<p>اكتب الكلمة اللاتينية، وامشِ عليها من اليسار إلى اليمين صوتًا صوتًا، وسمِّ كلّ تغيّر.</p>"),
 table:{head:[O("Urratsa","Paso","Étape","الخطوة"),"*castellum* → gaztelu","*rationem* → arrazoi"],
 rows:[[SPLIT("1. *-m* galtzen da|1. Se pierde la *-m*|1. Le *-m* tombe|1. تسقط *-m*"),"castellu","ratione"],
  [SPLIT("2. Hitz-hasiera|2. Principio de palabra|2. Début du mot|2. أوّل الكلمة"),SPLIT("ahostunketa *c-* → g-: gastellu|sonorización *c-* → g-: gastellu|sonorisation *c-* → g- : gastellu|تجهير *c-* → g-: gastellu"),SPLIT("bokal protetikoa *r-* → arr-: arratione|vocal protética *r-* → arr-: arratione|voyelle prothétique *r-* → arr- : arratione|صائت مضاف *r-* → arr-: arratione")],
  [SPLIT("3. Hitz barrua|3. Interior|3. Milieu du mot|3. وسط الكلمة"),SPLIT("*s* → z: gaztellu|*s* → z: gaztellu|*s* → z : gaztellu|*s* → z: gaztellu"),SPLIT("yod *-ti-* → z: arrazone|yod *-ti-* → z: arrazone|yod *-ti-* → z : arrazone|يود *-ti-* → z: arrazone")],
  [SPLIT("4. Hitz barrua|4. Interior|4. Milieu du mot|4. وسط الكلمة"),SPLIT("*-ll-* → l: **gaztelu**|*-ll-* → l: **gaztelu**|*-ll-* → l : **gaztelu**|*-ll-* → l: **gaztelu**"),SPLIT("*-n-* galtzen da: arrazoe → **arrazoi**|se pierde *-n-*: arrazoe → **arrazoi**|*-n-* tombe : arrazoe → **arrazoi**|تسقط *-n-*: arrazoe → **arrazoi**")]]}},
{h:O("Zerrenda osoa: hitzak eta aldaketak","La lista completa: palabras y cambios","La liste complète : mots et changements","القائمة الكاملة: الكلمات والتغيّرات"),
 p:O("<p>Zerrenda ofizialeko hitz guztiak. Aukeratu lege bat edo bilatu hitz bat. Amaierako *-m* beti galtzen da; horregatik ez dugu errepikatzen. **=** ikurrak esan nahi du hotsa gorde dela.</p>","<p>Todas las palabras de la lista oficial. Elige una ley o busca una palabra. La *-m* final se pierde siempre; por eso no la repetimos. El signo **=** quiere decir que el sonido se conserva.</p>","<p>Tous les mots de la liste officielle. Choisis une loi ou cherche un mot. Le *-m* final tombe toujours ; nous ne le répétons donc pas. Le signe **=** veut dire que le son se conserve.</p>","<p>كلّ كلمات القائمة الرسمية. اختر قانونًا أو ابحث عن كلمة. تسقط *-m* الأخيرة دائمًا، لذلك لا نكرّرها. والعلامة **=** تعني أنّ الصوت بقي.</p>"),
 x:"eh"}
],
bridge:O("<h3>Zergatik ez da euskara hizkuntza erromantzea?</h3><p>Hizkuntza bat ez da bere mailegu-kopuruagatik sailkatzen, gramatikagatik eta oinarrizko lexikoagatik baizik. Euskarak **gaztelu** eta **liburu** hartu zituen latinetik, baina *bat, bi, hiru*, *ama*, *ura* edo *etorri* bereak dira. Hitz batzuk, gainera, latina ondo ezagutzeko leiho bat dira: **bake** hitzak *pacem*-en /k/ zaharra gorde du, hizkuntza erromantze gehienek galdu dutena.</p>",
 "<h3>¿Por qué el euskera no es una lengua romance?</h3><p>Una lengua no se clasifica por sus préstamos, sino por su gramática y su vocabulario básico. El euskera tomó del latín **gaztelu** y **liburu**, pero *bat, bi, hiru* (uno, dos, tres), *ama* (madre), *ura* (el agua) o *etorri* (venir) son propios. Además, algunas palabras son una ventana al latín antiguo: **bake** conserva la /k/ de *pacem*, que casi todas las lenguas romances perdieron.</p>",
 "<h3>Pourquoi le basque n’est-il pas une langue romane ?</h3><p>On ne classe pas une langue d’après ses emprunts, mais d’après sa grammaire et son vocabulaire de base. Le basque a pris **gaztelu** et **liburu** au latin, mais *bat, bi, hiru* (un, deux, trois), *ama* (mère), *ura* (l’eau) ou *etorri* (venir) lui sont propres. Et certains mots ouvrent une fenêtre sur le latin ancien : **bake** garde le /k/ de *pacem*, que presque toutes les langues romanes ont perdu.</p>",
 "<h3>لماذا ليست الباسكية لغة رومانسية؟</h3><p>لا تُصنَّف اللغة بما اقترضته بل بقواعدها ومعجمها الأساسي. أخذت الباسكية **gaztelu** و**liburu** من اللاتينية، لكنّ *bat, bi, hiru* (واحد، اثنان، ثلاثة) و*ama* (أمّ) و*etorri* (جاء) كلماتها الأصلية. كذلك اقترضت لغات كثيرة من العربية دون أن تصير سامية. وتحتفظ **bake** بالصوت /k/ القديم في *pacem* الذي فقدته معظم اللغات الرومانسية.</p>"),
self:[O("…zerrenda ofizialeko latin hitz bati dagokion euskal hitza esaten.","…decir la palabra vasca que corresponde a una palabra latina de la lista oficial.","…donner le mot basque qui correspond à un mot latin de la liste officielle.","…أذكر الكلمة الباسكية المقابلة لكلمة لاتينية من القائمة الرسمية."),
 O("…aldaketa fonetiko nagusiei izena ematen.","…poner nombre a los principales cambios fonéticos.","…nommer les principaux changements phonétiques.","…أسمّي أهمّ التغيّرات الصوتية."),
 O("…mailegu zaharrak eta berriak bereizten.","…distinguir préstamos antiguos y recientes.","…distinguer emprunts anciens et récents.","…أميّز الاقتراضات القديمة من الحديثة."),
 O("…B.1 galderari erantzun osoa ematen.","…responder de forma completa a la pregunta B.1.","…répondre de façon complète à la question B.1.","…أجيب إجابة كاملة عن السؤال B.1.")],
ex:[{k:"eh1", T:O("1. Zein da euskal hitza?","1. ¿Cuál es la palabra vasca?","1. Quel est le mot basque ?","1. ما الكلمة الباسكية؟"), D:O("Aukeratu latin hitz honetatik datorrena.","Elige la que viene de esta palabra latina.","Choisis celui qui vient de ce mot latin.","اختر الكلمة الآتية من هذه الكلمة اللاتينية.")},
 {k:"eh2", T:O("2. Zein lege?","2. ¿Qué ley?","2. Quelle loi ?","2. أيّ قانون؟"), D:O("Zein aldaketa dago hitz honetan? Hiruretatik bat bakarra da zuzena.","¿Qué cambio hay en esta palabra? Solo una de las tres respuestas es correcta.","Quel changement y a-t-il dans ce mot ? Une seule des trois réponses est juste.","أيّ تغيّر يوجد في هذه الكلمة؟ إجابة واحدة فقط صحيحة.")},
 {k:"eh3", T:O("3. Zaharra ala berriagoa?","3. ¿Antiguo o más reciente?","3. Ancien ou plus récent ?","3. قديم أم أحدث؟"), D:O("Begiratu hotsei: noizko mailegua da?","Fíjate en los sonidos: ¿de cuándo es el préstamo?","Observe les sons : de quand date l’emprunt ?","انتبه إلى الأصوات: متى دخلت الكلمة؟")}],
task:{k:"eh4", T:O("4. Zeregina: EBAU motako galdera","4. Tarea: pregunta tipo PAU","4. Tâche : question d’examen","4. مهمة: سؤال من نوع الامتحان"),
 prompt:O("<p>*Voluntatem* eta *librum* latin hitzekin lotutako euskal hitzak. Eman gutxienez adibide bat bakoitzarentzat eta azaldu haien bilakaera fonetikoa.</p>","<p>Palabras del euskera relacionadas con los términos latinos *voluntatem* y *librum*. Da al menos un ejemplo para cada una y explica su evolución fonética.</p>","<p>Mots basques liés aux mots latins *voluntatem* et *librum*. Donne au moins un exemple pour chacun et explique son évolution phonétique.</p>","<p>كلمات باسكية مرتبطة بالكلمتين اللاتينيتين *voluntatem* و*librum*. أعطِ مثالًا واحدًا على الأقلّ لكلّ منهما واشرح تطوّره الصوتي.</p>"),
 model:O("<ul><li>*voluntatem* → **borondate**. *-m* galtzeaz gain: *v-* → b-; *u* → o; bokal arteko *l* → r; *-nt-* → -nd-, ahostunketa *n* ondoren; bokal arteko *t* gordetzen da (gaztelaniaz, *voluntad*). Eratorria: borondatezko.</li><li>*librum* → **liburu**. *-m* galtzeaz gain: anaptixia, *-br-* → -bur-, taldea hausteko; amaierako *-u* gordetzen da (gaztelaniaz, *libro*). Eratorriak: liburutegi, liburuxka.</li></ul>",
  "<ul><li>*voluntatem* → **borondate**. Además de la pérdida de *-m*: *v-* → b-; *u* → o; *l* entre vocales → r; *-nt-* → -nd-, sonorización tras *n*; la *t* entre vocales se conserva (en castellano, *voluntad*). Derivado: borondatezko (voluntario).</li><li>*librum* → **liburu**. Además de la pérdida de *-m*: anaptixis, *-br-* → -bur-, para deshacer el grupo; la *-u* final se conserva (en castellano, *libro*). Derivados: liburutegi (biblioteca), liburuxka (librito).</li></ul>",
  "<ul><li>*voluntatem* → **borondate**. Outre la chute du *-m* : *v-* → b- ; *u* → o ; *l* entre voyelles → r ; *-nt-* → -nd-, sonorisation après *n* ; le *t* entre voyelles se conserve. Dérivé : borondatezko (volontaire).</li><li>*librum* → **liburu**. Outre la chute du *-m* : anaptyxe, *-br-* → -bur-, pour défaire le groupe ; le *-u* final se conserve. Dérivés : liburutegi (bibliothèque), liburuxka (petit livre).</li></ul>",
  "<ul><li>*voluntatem* → **borondate**. إضافة إلى سقوط *-m*:<ol><li>*v-* → b-</li><li>*u* → o</li><li>*l* بين صائتين → r</li><li>*-nt-* → -nd-: تجهير بعد *n*</li><li>تبقى *t* بين صائتين</li></ol>مشتقّ: borondatezko (طوعي).</li><li>*librum* → **liburu**. إضافة إلى سقوط *-m*:<ol><li>إقحام صائت: *-br-* → -bur-</li><li>تبقى *-u* الأخيرة</li></ol>مشتقّات: liburutegi (مكتبة).</li></ul>"),
 crit:[O("Latin hitz bakoitzeko euskal hitz bat eman dut.","He dado una palabra vasca para cada palabra latina.","J’ai donné un mot basque pour chaque mot latin.","أعطيت كلمة باسكية لكلّ كلمة لاتينية."),
  O("Bakoitzean, *-m* galtzeaz gain, beste aldaketa bat azaldu dut gutxienez.","En cada una he explicado al menos un cambio, además de la pérdida de *-m*.","Pour chacun, j’ai expliqué au moins un changement, outre la chute du *-m*.","شرحت في كلّ منهما تغيّرًا واحدًا على الأقلّ غير سقوط *-m*."),
  O("Aldaketei izena eman diet.","He puesto nombre a los cambios.","J’ai nommé les changements.","سمّيت التغيّرات."),
  O("Gaztelaniarekin alderatu dut edo eratorri bat gehitu dut.","He comparado con el castellano o he añadido un derivado.","J’ai comparé avec le castillan ou ajouté un dérivé.","قارنت بالقشتالية أو أضفت مشتقًّا.")]}
};
/* legeen txartelak: {…} = aldatzen diren (edo gordetzen diren) letrak; hitzak taulakoak dira, ordena berean / tarjetas de las leyes */
[[["r{o}tam → err{o}ta","t{e}mpora → d{e}nbora"],["lac{u}m → lak{u}","libr{u}m → libur{u}"],["c{au}sam → g{au}za"],["c{ae}lum → z{e}ru"],["pu{te}um → pu{tz}u","casta{ne}am → gaztai{n}a"]],
 [["{p}eccatum → {b}ekatu","{t}urrem → {d}orre","{c}astellum → {g}aztelu"],["sa{p}orem → za{p}ore","spa{t}ham → ezpa{t}a","la{c}um → la{k}u"],["gen{t}em → jen{d}e","al{t}arem → al{d}are"],["{f}agum → {p}ago","{f}ormam → {h}orma"],["{r}egem → {err}ege","{r}ationem → {arr}azoi"],["{s}cholam → {es}kola","{s}peculum → {iz}pilu"],["gu{l}am → gu{r}a","ange{l}um → ainge{r}u"],["coro{n}am → koroa","ho{n}orem → ohore"],["li{br}um → li{bur}u","{cr}ucem → {gur}utze"],["{p}lumam → luma","{f}lorem → lore"],["{s}aporem → {z}apore","cau{s}am → gau{z}a"],["corpu{s} → gorpu{tz}","pen{s}atum → pen{ts}atu"],["ca{tt}um → ka{t}u","caste{ll}um → gazte{l}u"]]
].forEach((M,k) => Object.assign(LATINA.units.euskara.parts[k+2], {lg:M, lgL:"eu"}));

/* 1. ariketa: pista eta azalpena hitzaren urratsetatik ateratzen dira */
const ehW = la => LATINA.eh.words.find(w => w.la === la);
const ehStep = s => s.op === "=" ? `*${s.a}* = **${s.b}**` : `*${s.a}* → **${s.b}**`;
const ehAll = (w, l) => w.st.map(s => ehStep(s) + (l ? ` (${LATINA.eh.law[s.k][l].replace(/\*/g,"")})` : "")).join(" · ");
LATINA.ariketak.eh1 = [
 ["pacem",["poz","bake","baso"],1],["castellum",["gaztelu","gaztaina","gazta"],0],["regem",["arraio","errege","erregai"],1],
 ["florem",["lore","poz","lur"],0],["honorem",["oinordeko","ohore","ohitura"],1],["librum",["libera","lubaki","liburu"],2],
 ["scholam",["eskola","eskaler","isil"],0],["angelum",["angelu","aingeru","aingira"],1],["corpus",["korapilo","gorputz","gorri"],1],
 ["causam",["gau","kaiola","gauza"],2],["cellam",["zelai","gela","gerla"],1],["caelum",["zeru","gela","zilar"],0],
 ["puteum",["putzu","putre","botoi"],0],["ecclesiam",["eleberri","eskela","eliza"],2],["turrem",["turuta","dorre","iturri"],1],["fagum",["pago","haga","pagatu"],0]
].map(([la,o,a]) => { const w = ehW(la), f = w.st[0], g = {};
  ["eu","es","fr","ar"].forEach(l => g[l] = {eu:"Begiratu lege honi: ",es:"Fíjate en esta ley: ",fr:"Pense à cette loi : ",ar:"انتبه إلى هذا القانون: "}[l] + LATINA.eh.law[f.k][l] + ".");
  return {s:la, o, a, h:g, tr:{eu:ehAll(w,"eu"),es:ehAll(w,"es"),fr:ehAll(w,"fr"),ar:ehAll(w)}}; });
/* 2. ariketa: hitza, lege zuzena, bi distraigarri (ez dira hitz horretan gertatzen) */
LATINA.ariketak.eh2 = [
 ["turrem","ini",["pr","n"]],["rotam","pr",["lr","sz"]],["gulam","lr",["n","ana"]],["coronam","n",["ini","gem"]],["crucem","ana",["clu","aff"]],
 ["plumam","clu",["ana","f"]],["altarem","nl",["vl","ps"]],["lacum","vl",["ini","nl"]],["puteum","yod",["pal","gem"]],["fagum","f",["ini","clu"]],
 ["corpus","aff",["sz","pal"]],["saporem","sz",["aff","nl"]],["cattum","gem",["ini","ana"]],["scholam","ps",["pr","clu"]],["hortum","dip",["lr","ae"]],["pacem","ck",["pal","gem"]]
].map(([la,k,d],i) => { const w = ehW(la), L4 = LATINA.eh.law, ks = [d[0], d[1]]; ks.splice(i % 3, 0, k);
  if(!w.st.some(s => s.k === k) || w.st.some(s => d.includes(s.k))) throw new Error("eh2 " + la);
  const st = w.st.find(s => s.k === k);
  return {s:`*${la}* → **${w.eu}**`, nl:1, o:ks.map(x => L4[x]), a:i % 3,
    h:SPLIT(`Alderatu hotsak: ${ehStep(st)}.|Compara los sonidos: ${ehStep(st)}.|Compare les sons : ${ehStep(st)}.|قارن الأصوات: ${ehStep(st)}.`),
    tr:ehStep(st)}; });
const EHAGE = [O("Zaharra","Antiguo","Ancien","قديم"),O("Berriagoa","Más reciente","Plus récent","أحدث")];
LATINA.ariketak.eh3 = [
 ["*picem* → **bike**",0,"*c* + *e* /k/ da oraindik.|La *c* + *e* sigue siendo /k/.|*c* + *e* est encore /k/.|ما زالت *c* + *e* تُنطق /k/."],
 ["*caelum* → **zeru**",1,"*c* + *e* z bihurtu da, erromantzeetan bezala.|La *c* + *e* ha pasado a z, como en las lenguas romances.|*c* + *e* est devenu z, comme dans les langues romanes.|صارت *c* + *e* z كما في اللغات الرومانسية."],
 ["*portam* → **borta**",0,"*p-* b- bihurtu da: hasierako ahostunketa.|*p-* ha pasado a b-: sonorización inicial.|*p-* est devenu b- : sonorisation initiale.|*p-* → b-: تجهير أوّل الكلمة."],
 ["*portum* → **portu**",1,"*p-* ez da aldatu.|La *p-* no ha cambiado.|Le *p-* n’a pas changé.|لم تتغيّر *p-*."],
 ["*cellam* → **gela**",0,"*c* + *e* /g/ da: /k/ zaharretik dator.|*c* + *e* es /g/: viene de la /k/ antigua.|*c* + *e* est /g/ : il vient du /k/ ancien.|*c* + *e* هي /g/: من /k/ القديمة."],
 ["*gratiam* → **grazia**",1,"*gr-* taldea osorik dago; zaharra **Garazi** da.|El grupo *gr-* está entero; el antiguo es **Garazi**.|Le groupe *gr-* est intact ; l’ancien est **Garazi**.|المجموعة *gr-* سليمة؛ والقديمة **Garazi**."],
 ["*causam* → **gauza**",0,"*c-* → g- eta *s* → z: bi lege zahar.|*c-* → g- y *s* → z: dos leyes antiguas.|*c-* → g- et *s* → z : deux lois anciennes.|*c-* → g- و*s* → z: قانونان قديمان."],
 ["*causam* → **kausa**",1,"Ia aldatu gabe: idatziz sartutako kultismoa da.|Casi sin cambios: es un cultismo que entró por escrito.|Presque inchangé : c’est un mot savant entré par l’écrit.|بلا تغيير تقريبًا: كلمة عالِمة دخلت عبر الكتابة."]
].map(([s,a,h]) => ({s, nl:1, o:EHAGE, a, h:SPLIT(h)}));
