/* Unitateen azalak: argazkiak (data/argazkiak.js) eta latinezko inskripzioak / Portadas de las unidades: fotografías e inscripciones latinas.
   LATINA.azala[unitatea](head): head = true → orriaren goiburuan, oinarekin / en la cabecera, con pie de foto */
(() => {
const T = {
kasuak:["puell|a| · puell|am|","Puella videt"], deklinabideak:["ros|a|, ros|ae|","domin|us|, domin|i|"], izenondoak:["alt|us|","alt|ior|, alt|issimus|"], izenordainak:["|hic|, haec, hoc","ille, illa, illud"], aditza:["am|o|, am|as|","am|at|, am|amus|…"],
pasiboa:["ama|t|","ama|tur|"], agintera:["am|a|!","am|ate|!"], infinitiboak:["ama|re|","ama|visse|"], erlatiboak:["|qui|","quae, quod"], cum:["|cum|","cum videret…"], ut:["|ut|","ut veniat · ne veniat"], quod:["|quod|","quod dicis…"],
baldintzak:["|si| vales","bene est"], denborazkoak:["|dum| spiro","spero"], kausazkoak:["|quia|","quod, quoniam, ut"], konparaziozkoak:["|tam|…","…|quam|"], partizipioak:["ama|ns|","ama|tus|, ama|turus|"], absolutua:["urb|e| capt|a|","ablativus absolutus"], gerundioa:["ama|ndi|","ama|ndo|, ama|ndum|"],
eraketa:["|con|duc|tor|","con- · duc- · -tor"], grekoa:["|φιλο|σοφία","philosophia"], morfologiamix:["ros|am| am|at|","nomina · verba"], errepasoa:["ut · cum · si","quod · dum · quia"],
egutegia:["a. d. |XI| Kal. Mai.","I · V · X · L · C · D · |M|"],
latinpraktika:["carpe |diem|","in |extremis| · |quid| pro quo"], analisia:["Puell|am| vid|et|","quis? · quid?"], idatzi:["rex → reg|ibus|","par|at| → par|abat|"], ahoskera:["|C|i|c|ero","[ˈkikeroː]"], prozesuak:["vi|t|a → vi|d|a","t > d"], bilakaera:["|f|i|li|um","→ |h|i|j|o"], tailerra:["no|ct|em","→ no|ch|e"], hitzak:["oculum","→ o|j|o · o|cul|ar"], euskara:["|p|acem","→ |b|ake"], fonetikamix:["p > b · t > d","ct > ch · li > j"]
};
const hi = s => s.split("|").map((x,i) => i%2 ? `<b>${x}</b>` : x).join("");
LATINA.azala = {};
Object.keys(LATINA.argazki).filter(k => !/^[mg]-/.test(k)).forEach(k => LATINA.azala[k] = head => head ? k === "miles" ? LATINA.buru("literatura") : `<figure class="obr">${LATINA.argBtn(k, `<img class="o-${k}" src="${k === "idazleak" ? "img/argazkiak/safo.jpg" : LATINA.argazki[k].src}" alt="">`)}<figcaption>${LATINA.argOin(k)}</figcaption></figure>` : `<img class="cov" src="${LATINA.argazki[k].src}" alt="" width="800" height="375" loading="lazy" decoding="async">`);
Object.keys(T).forEach(k => LATINA.azala[k] = head => head ? LATINA.buruU(k) : `<div class="cov insc" aria-hidden="true" lang="la" dir="ltr"><div><span>${hi(T[k][0])}</span><small>${hi(T[k][1])}</small></div></div>`);
})();
