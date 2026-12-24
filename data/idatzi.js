/* IDATZI FORMAK (#idatzi) · Deklinazioak eta aditzak idatziz lantzeko. Taulak ez daude hemen: deklinabideak.js, aditza.js eta izenondoak.js
   fitxategietakoak dira. Kalkuluak: js/app.js (wr...). "eu¦es¦fr¦ar" */
(() => {
const S = s => { const p = s.split("¦").map(x => x.trim()); if(p.length !== 4) throw new Error("idatzi: " + s.slice(0,60)); return {eu:p[0], es:p[1], fr:p[2], ar:p[3]}; };
LATINA.wr = {
 title:S("Idatzi formak¦Escribe las formas¦Écris les formes¦اكتب الصيغ"),
 lead:S("Taula bat irakurtzea ez da nahikoa: formak benetan ikasteko, buruz idatzi behar dira. Aukeratu eredu bat eta bete taula.¦Leer una tabla no basta: las formas se aprenden de verdad cuando las escribes de memoria. Elige un modelo y completa la tabla.¦Lire un tableau ne suffit pas : on apprend vraiment les formes quand on les écrit de mémoire. Choisis un modèle et complète le tableau.¦قراءة الجدول لا تكفي: نتعلّم الصيغ حقًّا عندما نكتبها من الذاكرة. اختر نموذجًا وأكمل الجدول."),
 h1:S("Zer landu nahi duzu?¦¿Qué quieres practicar?¦Que veux-tu travailler ?¦ماذا تريد أن تتدرّب عليه؟"),
 how:S("Ez dira beharrezkoak ez maiuskulak ez bokal luzeen markak (*rosa = rosā*). Bi forma zuzen daudenean, biak onartzen dira: *paraverunt* eta *paravere*.¦No hacen falta mayúsculas ni marcas de vocal larga (*rosa = rosā*). Cuando hay dos formas correctas, se aceptan las dos: *paraverunt* y *paravere*.¦Ni majuscules ni marques de voyelle longue (*rosa = rosā*). Quand deux formes sont correctes, les deux sont acceptées : *paraverunt* et *paravere*.¦لا حاجة إلى الأحرف الكبيرة ولا إلى علامات الحركة الطويلة (*rosa = rosā*). وعندما توجد صيغتان صحيحتان تُقبل كلتاهما: *paraverunt* و*paravere*."),
 kind:S("Hitz mota¦Clase de palabra¦Classe de mot¦نوع الكلمة"), mode:S("Nola landu¦Cómo practicar¦Comment s’entraîner¦طريقة التدريب"), model:S("Eredua¦Modelo¦Modèle¦النموذج"),
 k:{n:S("Izenak¦Sustantivos¦Noms¦الأسماء"), v:S("Aditzak¦Verbos¦Verbes¦الأفعال"), a:S("Izenondoak¦Adjetivos¦Adjectifs¦الصفات"), p:S("Izenordainak¦Pronombres¦Pronoms¦الضمائر")},
 md:{t:S("Taula osoa¦Tabla completa¦Tableau complet¦الجدول كاملًا"), r:S("Hamar forma, banan-banan¦Diez formas, una a una¦Dix formes, une à une¦عشر صيغ، واحدة واحدة")},
 voice:S("Boza¦Voz¦Voix¦البناء"), vo:{act:S("aktiboa¦activa¦active¦المبني للمعلوم"), pas:S("pasiboa eta deponenteak¦pasiva y deponentes¦passive et déponents¦المبني للمجهول وDeponens")},
 von:{act:S("aktiboa¦activa¦active¦المبني للمعلوم"), pas:S("pasiboa¦pasiva¦passive¦المبني للمجهول"), dep:S("deponentea¦deponente¦déponent¦Deponens")},
 tense:S("Denbora¦Tiempo¦Temps¦الزمن"), num:S("Zenbakia¦Número¦Nombre¦العدد"), dec:S("Deklinabidea¦Declinación¦Déclinaison¦التصريف"), all:S("denak¦todas¦toutes¦الكل"), allT:S("denbora guztiak¦todos los tiempos¦tous les temps¦كل الأزمنة"),
 check:S("Zuzendu¦Corregir¦Corriger¦صحّح"), show:S("Ikusi falta direnak¦Ver las que faltan¦Voir celles qui manquent¦أظهر ما ينقص"), again:S("Hasi berriro¦Empezar de nuevo¦Recommencer¦ابدأ من جديد"),
 seen:S("Ikusi erantzuna¦Ver la respuesta¦Voir la réponse¦أظهر الإجابة"), next:S("Hurrengoa¦Siguiente¦Suivante¦التالي"), more:S("Beste hamar forma¦Otras diez formas¦Dix autres formes¦عشر صيغ أخرى"), your:S("Idatzi forma¦Escribe la forma¦Écris la forme¦اكتب الصيغة"),
 none:S("Oraindik ez duzu ezer idatzi.¦Todavía no has escrito nada.¦Tu n’as encore rien écrit.¦لم تكتب شيئًا بعد."),
 some:S("Zuzen: {n} / {m}.¦Correctas: {n} de {m}.¦Correctes : {n} sur {m}.¦الصحيح: {n} من {m}."), left:S("Idazteko: {n}.¦Por escribir: {n}.¦À écrire : {n}.¦المتبقّي: {n}."),
 done:S("Taula osoa zuzen!¦¡Tabla completa y correcta!¦Tableau complet et correct !¦الجدول كامل وصحيح!"), shown:S("Falta zirenak kolore grisez agertzen dira. Irakurri eta hasi berriro.¦Las que faltaban aparecen en gris. Léelas y empieza de nuevo.¦Celles qui manquaient apparaissent en gris. Lis-les et recommence.¦تظهر الصيغ الناقصة باللون الرمادي. اقرأها ثم ابدأ من جديد."),
 ok:S("Zuzena¦Correcto¦Correct¦صحيح"),
 d:{other:S("*{w}* beste forma bat da: {c}.¦*{w}* es otra forma: {c}.¦*{w}* est une autre forme : {c}.¦*{w}* صيغة أخرى: {c}."),
  end:S("Erroa ondo dago; begiratu amaiera.¦La raíz está bien; revisa la terminación.¦Le radical est bon ; vérifie la terminaison.¦الجذع صحيح؛ راجع النهاية."),
  stem:S("Amaiera ondo dago; begiratu erroa.¦La terminación está bien; revisa la raíz.¦La terminaison est bonne ; vérifie le radical.¦النهاية صحيحة؛ راجع الجذع."),
  dict:S("Forma hori enuntziatuan bertan dago.¦Esa forma está en el propio enunciado.¦Cette forme se trouve dans l’entrée du dictionnaire.¦هذه الصيغة موجودة في مدخل المعجم نفسه."),
  two:S("Bi hitz behar dira: partizipio perfektua eta *sum* aditza.¦Hacen falta dos palabras: el participio perfecto y el verbo *sum*.¦Il faut deux mots : le participe parfait et le verbe *sum*.¦نحتاج إلى كلمتين: اسم المفعول والفعل *sum*."),
  irr:S("Ez da hori. Forma irregularra da: buruz ikasi behar da.¦No es esa. Es una forma irregular: hay que saberla de memoria.¦Ce n’est pas ça. C’est une forme irrégulière : il faut la savoir par cœur.¦ليست هذه. إنها صيغة شاذّة يجب حفظها."),
  gen:S("Ez da hori. Pentsatu lehenengo erroan, eta gero amaieran.¦No es esa. Piensa primero en la raíz y después en la terminación.¦Ce n’est pas ça. Pense d’abord au radical, puis à la terminaison.¦ليست هذه. فكّر أولًا في الجذع ثم في النهاية.")},
 end:S("Lehenengoan asmatuta: {n} / 10¦A la primera: {n} de 10¦Du premier coup : {n} sur 10¦من المحاولة الأولى: {n} من 10"), rev:S("Errepasatzeko¦Para repasar¦À réviser¦للمراجعة"), perf:S("Hamarrak lehenengoan!¦¡Las diez a la primera!¦Les dix du premier coup !¦العشر كلها من المحاولة الأولى!"),
 see:S("Ikusi taulak¦Ver las tablas¦Voir les tableaux¦انظر الجداول"),
 cta:S("Gai zara taulak buruz idazteko? Saiatu: idatzi formak eta webguneak esango dizu non dagoen akatsa, erroan ala amaieran.¦¿Sabes escribir las tablas de memoria? Inténtalo: escribe las formas y la web te dirá dónde está el error, en la raíz o en la terminación.¦Sais-tu écrire les tableaux de mémoire ? Essaie : écris les formes et le site te dira où est l’erreur, dans le radical ou dans la terminaison.¦هل تستطيع كتابة الجداول من الذاكرة؟ جرّب: اكتب الصيغ وسيخبرك الموقع أين الخطأ، في الجذع أم في النهاية."),
 pr:S("Idatzitako taulak¦Tablas escritas¦Tableaux écrits¦الجداول المكتوبة")
};
})();
