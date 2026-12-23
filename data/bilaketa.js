/* BILATZAILE OROKORRA + orrialdeko aurkibidea: testuak. Indizea nabigatzailean bertan egiten da (js/app.js, "bilaketa"). "eu|es|fr|ar" */
(() => {
const S = s => { const p = s.split("|").map(x => x.trim()); if(p.length !== 4) throw new Error("bilaketa: " + s.slice(0,60)); return {eu:p[0], es:p[1], fr:p[2], ar:p[3]}; };
LATINA.bl = {
 nav:S("Bilatu|Buscar|Chercher|بحث"),
 title:S("Bilatu webgunean|Buscar en la web|Chercher sur le site|البحث في الموقع"),
 lead:S("Idatzi hitz bat: kasu bat, egile bat, latinezko hitz bat, prozesu bat… Azalpenetan, testuetan, hiztegian eta latinismoetan bilatzen da. Zuk idatzitakoa ez da inora bidaltzen.|Escribe una palabra: un caso, un autor, una palabra latina, un proceso… Se busca en las explicaciones, los textos, el vocabulario y los latinismos. Lo que escribes no se envía a ningún sitio.|Écris un mot : un cas, un auteur, un mot latin, un processus… La recherche porte sur les explications, les textes, le vocabulaire et les latinismes. Ce que tu écris n’est envoyé nulle part.|اكتب كلمة: حالة إعرابية أو مؤلّفًا أو كلمة لاتينية أو عملية صوتية… يشمل البحث الشروح والنصوص والمفردات والعبارات اللاتينية. ما تكتبه لا يُرسَل إلى أيّ مكان."),
 ph:S("Zer bilatzen ari zara?|¿Qué buscas?|Que cherches-tu ?|عمّ تبحث؟"),
 go:S("Bilatu|Buscar|Chercher|ابحث"),
 ex:S("Adibidez:|Por ejemplo:|Par exemple :|مثلًا:"),
 exs:{eu:["ablatibo absolutua","sinkopa","Plauto","rex","gladiadoreak"], es:["ablativo absoluto","síncopa","Plauto","rex","gladiadores"], fr:["ablatif absolu","syncope","Plaute","rex","gladiateurs"], ar:["الحذف الداخلي","بلاوتوس","rex","المجهول"]},
 words:S("Hitzak eta testuak|Palabras y textos|Mots et textes|كلمات ونصوص"),
 pages:S("Azalpenak|Explicaciones|Explications|شروح"),
 none:S("Ez da ezer aurkitu. Saiatu hitz laburrago batekin edo beste modu batera idatzita.|No se ha encontrado nada. Prueba con una palabra más corta o escrita de otra forma.|Aucun résultat. Essaie avec un mot plus court ou écrit autrement.|لا توجد نتائج. جرّب كلمة أقصر أو كتابة أخرى."),
 n:S("emaitza|resultados|résultats|نتيجة"),
 more:S("Emaitza gehiago daude: idatzi beste hitz bat zehazteko.|Hay más resultados: escribe otra palabra para afinar.|Il y a d’autres résultats : ajoute un mot pour préciser.|هناك نتائج أخرى: أضف كلمة لتضييق البحث."),
 kind:{latin:S("Latinismoa|Latinismo|Latinisme|عبارة لاتينية"), hz:S("Hiztegia|Vocabulario|Vocabulaire|المفردات"), txt:S("Testu gidatua|Texto guiado|Texte guidé|نصّ موجَّه"), gz:S("Latinetik gaztelaniara|Del latín al castellano|Du latin au castillan|من اللاتينية إلى القشتالية"), eh:S("Latinetik euskarara|Del latín al euskera|Du latin au basque|من اللاتينية إلى الباسكية")},
 toc:S("Orri honetan|En esta página|Sur cette page|في هذه الصفحة"),
 top:S("Gora|Subir|Haut de page|إلى الأعلى")
};
const U = LATINA.ui; ["eu","es","fr","ar"].forEach(l => U[l].nav_bil = LATINA.bl.nav[l]);
})();
