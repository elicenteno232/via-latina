/* NIRE AURRERAPENA · Azaleko laburpena eta orri osoa (#aurrerapena). Kalkuluak: js/app.js (prCat, prCount, prRecs). "eu¦es¦fr¦ar" */
(() => {
const S = s => { const p = s.split("¦").map(x => x.trim()); if(p.length !== 4) throw new Error("aurrerapena: " + s.slice(0,60)); return {eu:p[0], es:p[1], fr:p[2], ar:p[3]}; };
LATINA.pr = {
 title:S("Nire aurrerapena¦Mi progreso¦Mes progrès¦تقدّمي"),
 lead:S("Zer egin duzun, zer utzi duzun erdizka eta zer komeni zaizun errepasatzea.¦Qué has hecho, qué has dejado a medias y qué te conviene repasar.¦Ce que tu as fait, ce que tu as laissé en cours et ce qu’il te faut réviser.¦ما أنجزته وما تركته في منتصفه وما يحسن أن تراجعه."),
 note:S("Aurrerapena gailu eta nabigatzaile honetan bakarrik gordetzen da: ez da inora bidaltzen. Zuzenketa automatikoa duten ariketak zenbatzen dira; idatzizko zereginak, ez.¦El progreso se guarda solo en este dispositivo y en este navegador: no se envía a ningún sitio. Se cuentan los ejercicios que se corrigen solos; las tareas escritas, no.¦Tes progrès sont enregistrés uniquement sur cet appareil et dans ce navigateur : rien n’est envoyé. Seuls les exercices à correction automatique comptent, pas les tâches écrites.¦يُحفظ تقدّمك في هذا الجهاز وهذا المتصفّح فقط ولا يُرسل إلى أيّ مكان. تُحسب التمارين ذات التصحيح التلقائي، لا المهامّ الكتابية."),
 empty:S("Oraindik ez duzu ariketarik egin. Hasten zarenean, hemen ikusiko duzu zer egin duzun eta zer errepasatu behar duzun.¦Todavía no has hecho ejercicios. Cuando empieces, aquí verás qué llevas hecho y qué te conviene repasar.¦Tu n’as pas encore fait d’exercices. Quand tu commenceras, tu verras ici ce que tu as fait et ce qu’il te faut réviser.¦لم تنجز أيّ تمرين بعد. عندما تبدأ سترى هنا ما أنجزته وما يحسن أن تراجعه."),
 begin:S("Hasi praktikatzen¦Empezar a practicar¦Commencer à pratiquer¦ابدأ التدريب"),
 ex:S("Ariketak eginda¦Ejercicios resueltos¦Exercices réussis¦تمارين منجزة"),
 voc:S("Hitzak ikasita¦Palabras aprendidas¦Mots appris¦كلمات محفوظة"),
 done:S("Eginda¦Hecho¦Terminé¦منجز"), half:S("Erdizka¦A medias¦En cours¦في منتصفه"), none:S("Hasi gabe¦Sin empezar¦Pas commencé¦لم يبدأ"),
 now:S("Zer egin orain?¦¿Qué hago ahora?¦Que faire maintenant ?¦ماذا أفعل الآن؟"),
 cont:S("Jarraitu utzi zenuen lekuan¦Continúa donde lo dejaste¦Reprends où tu en étais¦تابع من حيث توقّفت"),
 rev:S("Errepasatu huts egindakoak¦Repasa lo que has fallado¦Révise ce que tu as raté¦راجع ما أخطأت فيه"),
 vrev:S("Errepasatu huts egindako hitzak¦Repasa las palabras falladas¦Révise les mots ratés¦راجع الكلمات التي أخطأت فيها"),
 next:S("Hurrengo unitatea¦Siguiente unidad¦Unité suivante¦الوحدة التالية"),
 allok:S("Dena eginda. *Macte virtute!*¦Lo tienes todo hecho. *Macte virtute!*¦Tu as tout terminé. *Macte virtute!*¦أنجزت كلّ شيء. *Macte virtute!*"),
 miss:S("Huts egindakoak¦Fallos¦Erreurs¦الأخطاء"),
 words:S("Hitzak¦Palabras¦Mots¦الكلمات"),
 retry:S("Saiatu berriro¦Volver a intentarlos¦Réessayer¦حاول من جديد"),
 see:S("Ikusi dena, unitatez unitate¦Ver todo, unidad por unidad¦Tout voir, unité par unité¦عرض الكلّ وحدةً وحدة"),
 retryN:S("«Saiatu berriro» sakatuz gero, huts egindako galderak zuri geratuko dira berriz erantzuteko; besteak ez dira ukitzen.¦Con «Volver a intentarlos», las preguntas falladas se vacían para contestarlas otra vez; las demás no se tocan.¦Avec « Réessayer », les questions ratées redeviennent vides pour y répondre de nouveau ; les autres ne changent pas.¦عند الضغط على «حاول من جديد» تُفرَغ الأسئلة التي أخطأت فيها لتجيب عنها مرّة أخرى، ولا يتغيّر غيرها."),
 forms:S("Kasuak eta formak¦Casos y formas¦Cas et formes¦الحالات والصيغ"),
 cards:S("Errepaso-kartak¦Tarjetas de repaso¦Cartes de révision¦بطاقات المراجعة"),
 vex:S("Hiztegiko ariketak¦Ejercicios de vocabulario¦Exercices de vocabulaire¦تمارين المفردات"),
 rep:S("Unitatea¦Unidad¦Unité¦الوحدة"),
 hMv:S("Beste gailu batean jarraitu¦Seguir en otro aparato¦Continuer sur un autre appareil¦المتابعة على جهاز آخر"),
 pMv:S("Gorde kopia bat fitxategi batean eta ireki beste ordenagailuan, tabletan edo mugikorrean. Kopian asmatutakoak, hutsegiteak, ikasitako hitzak eta idatzi dituzun testuak daude. Fitxategia ez da inora bidaltzen: zuk eramaten duzu.¦Guarda una copia en un archivo y ábrela en el otro ordenador, tableta o móvil. Lleva tus aciertos, tus fallos, las palabras aprendidas y los textos que has escrito. El archivo no se envía a ningún sitio: lo llevas tú.¦Enregistre une copie dans un fichier et ouvre-la sur l’autre ordinateur, tablette ou téléphone. Elle contient tes réussites, tes erreurs, les mots appris et les textes que tu as écrits. Le fichier n’est envoyé nulle part : c’est toi qui l’emportes.¦احفظ نسخة في ملفّ وافتحها على الحاسوب أو اللوح أو الهاتف الآخر. تضمّ إجاباتك الصحيحة وأخطاءك والكلمات المحفوظة والنصوص التي كتبتها. لا يُرسل الملفّ إلى أيّ مكان: أنت من يحمله."),
 exp:S("Gorde kopia bat¦Guardar una copia¦Enregistrer une copie¦احفظ نسخة"),
 imp:S("Ireki kopia bat¦Abrir una copia¦Ouvrir une copie¦افتح نسخة"),
 sav:S("Kopia deskargetan gorde da: {f}¦La copia está en las descargas: {f}¦La copie est dans les téléchargements : {f}¦النسخة في مجلّد التنزيلات: {f}"),
 bad:S("Fitxategi hori ez da Via Latinaren kopia bat. Ez da ezer aldatu.¦Ese archivo no es una copia de Via Latina. No se ha cambiado nada.¦Ce fichier n’est pas une copie de Via Latina. Rien n’a changé.¦هذا الملفّ ليس نسخة من Via Latina. لم يتغيّر شيء."),
 ask:S("Kopian: {n} ariketa eginda eta {m} testu idatzita. Gailu honetan ere badago lana gordeta. Zer egin nahi duzu?¦En la copia: ejercicios resueltos, {n}; textos escritos, {m}. En este aparato también hay trabajo guardado. ¿Qué quieres hacer?¦Dans la copie : exercices réussis, {n} ; textes écrits, {m}. Il y a aussi du travail enregistré sur cet appareil. Que veux-tu faire ?¦في النسخة: تمارين منجزة {n}، ونصوص مكتوبة {m}. وفي هذا الجهاز أيضًا عمل محفوظ. ماذا تريد أن تفعل؟"),
 mer:S("Biak elkartu¦Juntar los dos¦Réunir les deux¦اجمع الاثنين"),
 sub:S("Kopia bakarrik utzi¦Quedarme solo con la copia¦Garder seulement la copie¦أبقِ النسخة فقط"),
 opn:S("Kopia irekita dago. Ariketak eginda: {n}¦Copia abierta. Ejercicios resueltos: {n}¦Copie ouverte. Exercices réussis : {n}¦فُتحت النسخة. تمارين منجزة: {n}"),
 hDel:S("Ordenagailu partekatua?¦¿Ordenador compartido?¦Ordinateur partagé ?¦حاسوب مشترك؟"),
 pDel:S("Beste norbaitek erabili badu, ezabatu dena eta hasi zerotik.¦Si lo ha usado otra persona, bórralo todo y empieza de cero.¦Si quelqu’un d’autre l’a utilisé, efface tout et repars de zéro.¦إذا استعمله شخص آخر فامحُ كلّ شيء وابدأ من الصفر."),
 del:S("Ezabatu gailu honetako aurrerapena¦Borrar el progreso de este dispositivo¦Effacer les progrès de cet appareil¦امحُ التقدّم المحفوظ في هذا الجهاز"),
 sure:S("Ziur zaude? Asmatutakoak, idatzi dituzun testuak eta ikasitako hitzak ezabatuko dira. Ezin da desegin: gorde nahi baduzu, egin lehenago kopia bat.¦¿Seguro? Se borrarán los aciertos, los textos que has escrito y las palabras aprendidas. No se puede deshacer: si quieres conservarlo, guarda antes una copia.¦Tu es sûr ? Les réponses justes, les textes que tu as écrits et les mots appris seront effacés. C’est irréversible : pour les garder, enregistre d’abord une copie.¦هل أنت متأكّد؟ ستُمحى الإجابات الصحيحة والنصوص التي كتبتها والكلمات المحفوظة. لا يمكن التراجع: إن أردت الاحتفاظ بها فاحفظ نسخة أوّلًا."),
 yes:S("Bai, ezabatu dena¦Sí, borrar todo¦Oui, tout effacer¦نعم، امحُ كلّ شيء"), no:S("Ez, utzi¦No, dejarlo¦Non, annuler¦لا، ألغِ")
};
})();
/* NIRE HUTSAK · #hutsak: huts egindako galderak, hamarnaka / preguntas falladas, de diez en diez */
(() => {
const S = s => { const p = s.split("¦").map(x => x.trim()); if(p.length !== 4) throw new Error("hutsak: " + s.slice(0,60)); return {eu:p[0], es:p[1], fr:p[2], ar:p[3]}; };
LATINA.hu = {
 title:S("Nire hutsegiteak¦Mis fallos¦Mes erreurs¦أخطائي"),
 lead:S("Huts egin dituzun galderak, unitate guztietakoak, toki bakarrean.¦Las preguntas que has fallado, de todas las unidades, en un solo sitio.¦Les questions que tu as ratées, de toutes les unités, au même endroit.¦الأسئلة التي أخطأت فيها من كلّ الوحدات في مكان واحد."),
 how:S("Galderak zuri daude berriz. **Lehenengoan** asmatuz gero, zerrendatik aterako dira; bestela, hurrengorako geratuko dira.¦Las preguntas vuelven a estar en blanco. Si aciertas **a la primera**, salen de la lista; si no, se quedan para la próxima vez.¦Les questions sont de nouveau vides. Si tu réussis **du premier coup**, elles sortent de la liste ; sinon, elles restent pour la prochaine fois.¦الأسئلة فارغة من جديد. إذا أجبت **من المرّة الأولى** خرج السؤال من القائمة، وإلّا بقي للمرّة القادمة."),
 round:S("Txanda honetan¦En esta tanda¦Dans cette série¦في هذه الجولة"),
 left:S("Zerrendan geratzen dira¦Quedan en la lista¦Il en reste dans la liste¦الباقي في القائمة"),
 out:S("Zerrendatik kanpo.¦Fuera de la lista.¦Sorti de la liste.¦خرج من القائمة."),
 stay:S("Zerrendan geratzen da, beste egun batean errepasatzeko.¦Se queda en la lista para repasarla otro día.¦Reste dans la liste pour une autre fois.¦يبقى في القائمة لمراجعته في يوم آخر."),
 unit:S("Joan unitatera¦Ir a la unidad¦Aller à l’unité¦اذهب إلى الوحدة"),
 next:S("Beste txanda bat¦Otra tanda¦Une autre série¦جولة أخرى"),
 none:S("Ez duzu hutsegiterik errepasatzeko. *Optime!*¦No tienes fallos pendientes. *Optime!*¦Tu n’as pas d’erreurs à revoir. *Optime!*¦ليس لديك أخطاء للمراجعة. *Optime!*"),
 noneD:S("Ariketa batean huts egiten duzunean, hemen agertuko da.¦Cuando falles una pregunta en cualquier ejercicio, aparecerá aquí.¦Quand tu rateras une question dans un exercice, elle apparaîtra ici.¦عندما تخطئ في سؤال من أيّ تمرين سيظهر هنا."),
 go:S("Errepasatu nire hutsegiteak¦Repasar mis fallos¦Réviser mes erreurs¦راجع أخطائي")
};
})();
