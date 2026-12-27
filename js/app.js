{
const L = window.LATINA;
const LANGS = ["eu","es","fr","ar"];
const KEY = "via-latina-v1";
const S = {lang:"eu", r:{}, notes:{}, checks:{}, v:{}, w:{}, last:"", cat:"*", model:0};
const main = document.getElementById("main");

/* ---------- egoera / estado ---------- */
function load(d){
  try{ Object.assign(S, JSON.parse(localStorage.getItem(KEY) || "{}")); }catch(e){}
  if(d && typeof d === "object") Object.assign(S, d);
  if(!LANGS.includes(S.lang)){
    const n = (navigator.language || "eu").slice(0,2);
    S.lang = LANGS.includes(n) ? n : "eu";
  }
}
function save(){
  try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){}
}
window.claude?.hot?.snapshot?.(() => JSON.parse(JSON.stringify(S)));

/* ---------- laguntzaileak / utilidades ---------- */
/* tipografia: frantsesez, zuriune zatiezina « » : ; ? ! ikurrekin; «a. C.» ez dadila lerroz hautsi
   tipografía: en francés, espacio duro con « » : ; ? !; que «a. C.» no se parta entre dos líneas */
const TIPF = {fr:x => x.replace(/« ?/g, "«\u00a0").replace(/ ?»/g, "\u00a0»").replace(/ ([:;?!])/g, "\u00a0$1").replace(/([\p{L}\d)»]):(?=\s|$)/gu, "$1\u00a0:").replace(/((?:av|apr)\.) J/g, "$1\u00a0J"), es:x => x.replace(/([ad]\.) C\./g, "$1\u00a0C.")}, TIPC = new Map();
const tip = s => { const f = TIPF[S.lang]; if(!f || typeof s !== "string") return s; let c = TIPC.get(S.lang + s); if(c == null) TIPC.set(S.lang + s, c = s.split(/(<[^>]*>|&#?\w+;|https?:\S+)/).map((x,i) => i % 2 ? x : f(x)).join("")); return c; };
const kl = () => S.lang === "fr" ? "\u00a0:" : ":";
const qt = x => S.lang === "fr" ? `«\u00a0${x}\u00a0»` : `«${x}»`;
const t = k => tip((L.ui[S.lang] && L.ui[S.lang][k] != null) ? L.ui[S.lang][k] : (L.ui.eu[k] ?? k));
const tx = o => o == null ? "" : typeof o === "string" ? o : tip(o[S.lang] ?? o.es ?? o.eu ?? "");
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* arabieraz: «→» arabiar testuaren ondoan → «←»; latinezko formulak (*x* → y) LTR isolatuan */
const AR = "\u0600-\u06FF";
function arFlow(src){
  src = src.replace(new RegExp(`([${AR}][\\s*]*)→`, "g"), "$1←").replace(new RegExp(`→([\\s*]*[${AR}])`, "g"), "←$1");
  return src.replace(new RegExp(`[^${AR}<>]*→[^${AR}<>]*`, "g"), m => {
    let pre = "", post = "", c = m;
    const lead = c.match(/^[\s.,:;!)]*/)[0]; pre = lead; c = c.slice(lead.length);
    const tail = c.match(/[\s.,:;!(]*$/)[0]; post = tail; c = c.slice(0, c.length - tail.length);
    if(c.startsWith("(") && !c.includes(")")){ pre += "("; c = c.slice(1); }
    while(c.endsWith(")") && (c.split("(").length < c.split(")").length)){ post = ")" + post; c = c.slice(0, -1); }
    return c ? `${pre}<bdi dir="ltr">${c}</bdi>${post}` : m;
  });
}
const md = s => {
  const h = (S.lang === "ar" ? arFlow(tx(s)) : tx(s)).replace(/\(\d+[-–]\d+\)/g,'<span class="nw">$&</span>').replace(/\*\*\*([^*]+)\*\*\*/g,"<b>*$1*</b>").replace(/\*\*(.+?)\*\*/g,(m,x) => /^-\S{1,9}$/.test(x) ? `<b class="nw">${x}</b>` : `<b>${x}</b>`).replace(/\*(.+?)\*/g,(m,x) => `<i lang="la"${x.length < (S.lang === "ar" ? 28 : 14) ? ' class="nw"' : ""}>${x}</i>`);
  /* arabieraz: latinezko laburdurak parentesi artean (+ Abl.) ez daitezen buelta ematen */
  return S.lang === "ar" ? h.replace(/<i lang="la"[^>]*>[^<]*<\/i>(?: \+ <i lang="la"[^>]*>[^<]*<\/i>)+/g, '<bdi dir="ltr">$&</bdi>').replace(/\(([^()؀-ۿ]+)\)/g, '<bdi dir="ltr">($1)</bdi>') : h;
};
const norm = s => String(s).replace(/\u00a0/g, " ").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\u0640\u064b-\u065f]/g,"").replace(/ᵉ/g,"e").replace(/ʳ/g,"r");
const CASES = ["nom","voc","acc","gen","dat","abl"];
const caseName = k => tx(L.cases[k]);
const dName = n => tx({eu:`${n}. deklinabidea`, es:`${n}.ª declinación`, fr:`${n}${n === 1 ? "ʳᵉ" : "ᵉ"} déclinaison`, ar:`التصريف ${n}`});
const DCOL = ["","c-rose","c-sky","c-mint","c-lav","c-butter"];

/* ---------- ikuspegiak / vistas ---------- */
const SEC = {gramatika:["GRAMMATICA","s_gram","c-sky"], ariketak:["EXERCITATIO","s_praktika","c-mint"], itzulpena:["TEXTVS","s_itz","c-peach"], fonetika:["VOX","s_fon","c-butter"],
  mitologia:["FABVLAE","s_mito","c-rose"], literatura:["LITTERAE","s_lit","c-lav"], historia:["HISTORIA","s_hist","c-mint"], artea:["ARS","s_arte","c-peach"],
  hiztegia:["VOCABVLA","","c-butter"], latinismoak:["VERBA","s_latin","c-rose"], ebau:["PROBATIO","s_ebau","c-sky"], bilbo:["OPVS","s_egoera","c-lav"]};
const secName = k => SEC[k][1] ? t(SEC[k][1]) : tx(L.hz.short);
/* zenbat eduki dagoen atal bakoitzean / cuánto hay en cada sección */
const secN = k => { const N = L.web.n, f = (n,u) => `<bdi>${n}</bdi> ${tx(N[u])}`;
  return ({ariketak:() => f(prUnits().find(u => u.href === "ariketak") ? prCat().flatMap(g => g.us).filter(u => u.href === "ariketak").reduce((a,u) => a + prCount(u).n, 0) : 0, "a"), itzulpena:() => f(L.testuak.length,"t"), mitologia:() => f(L.mito.myths.length,"m"), hiztegia:() => f(L.hz.W.length,"h"), latinismoak:() => f(L.latin.length,"l"), ebau:() => f(L.ebau.years.length,"e"), bilbo:() => f(L.bilbo.stops.length,"s")}[k] || (() => f(LIST(k).length,"u")))(); };

/* azaleko arkuak: atal bakoitzaren argazkia, img/argazkiak/arku/ karpetan / arcos de la portada: la foto de cada sección */
const ARK = {gramatika:"bikotea", ariketak:"femina", itzulpena:"armada", fonetika:"apollo", mitologia:"proserpina", literatura:"antzerkia", historia:"augustus", artea:"panteoia", hiztegia:"vergilius", latinismoak:"cicero", ebau:"gaztea", bilbo:"diana"};
/* atal bakoitzaren goiburuko obra (img/argazkiak/buru/ATALA.jpg) eta haren kreditua / obra de la cabecera de cada sección y su crédito */
const BURU = {gramatika:"b-lectio", fonetika:"g-apollo", hiztegia:"b-vocabula", latinismoak:"prosa", mitologia:"m-proserpina", literatura:"antzerkia", historia:"exempla", artea:"arkitektura", ariketak:"b-exercitatio", itzulpena:"b-textus", fabulae:"b-lyra", ebau:"b-probatio", bilbo:"bi-mercurius"};
/* unitateen goiburua: argazkia badu, berea; bestela, atalarena / cabecera de cada unidad: su foto o, si no tiene, la obra de su sección */
const buruU = id => buru(FON.includes(id) ? "fonetika" : HIST.includes(id) ? "historia" : id === "latinpraktika" ? "latinismoak" : ["analisia","idatzi","ordenatu"].includes(id) ? "ariketak" : "gramatika");
const BURF = {gramatika:"gramatika-homero", itzulpena:"itzulpena-poeta", fabulae:"fabulae-safo"};
const buru = k => BURU[k] ? `<figure class="obr"><img src="img/argazkiak/buru/${BURF[k] || k}.jpg" alt=""><figcaption>${L.argOin(BURU[k])}</figcaption></figure>` : "";
L.buru = buru; L.buruU = buruU; /* js/azalak.js */

function home(){
  const W = L.web, T = prTotals(), U = GRAM.length + FON.length + LIT.length + HIST.length + ART.length;
  const val = {ex:nf(T.n), un:U, la:4};
  return `<section class="hero hs"><div class="wrap">
    <div><h1><span lang="la" dir="ltr">${t("heroT")}</span></h1><p>${t("heroL")}</p>
    <div class="btns"><a class="btn" href="#kasuak">${t("heroB1")}</a><a class="btn alt" href="#latinismoak">${t("heroB2")}</a></div>${blForm("blHome")}</div>
    <figure class="arg sf"><img src="img/argazkiak/safo.jpg" srcset="img/argazkiak/safo-m.jpg 640w, img/argazkiak/safo.jpg 1150w" sizes="(max-width:899px) 250px, 560px" alt="${esc(tx(L.argazki.idazleak.o))}" width="1150" height="1150"><figcaption>${L.argOin("idazleak")}</figcaption></figure></div></section>
  <section class="factb"><div class="wrap"><ul class="fct">${W.facts.map(([x,k]) => `<li><b><bdi>${val[k]}</bdi></b> <span>${tx(x)}</span></li>`).join("")}</ul></div></section>
  ${T.any ? prHome() : ""}
  <section class="band"><div class="wrap secs">${W.g.map(([h,ks]) => `<h2>${tx(h)}</h2><ul class="aks">${ks.map(k => `<li><a href="#${k}"><span><img src="img/argazkiak/arku/${ARK[k]}.jpg" alt="" width="480" height="600" loading="lazy" decoding="async"></span><i lang="la">${SEC[k][0]}</i><b>${secName(k)}</b></a><p>${md(W.d[k])}</p><em>${secN(k)}</em></li>`).join("")}</ul>`).join("")}</div></section>`;
}
/* webgune honi buruz / sobre esta web */
function buruz(){
  const A = L.web.about;
  return phead("c-lav", tx(A.t), md(A.lead), "", []) + `<section class="band"><div class="wrap doc">${A.s.map(([h,x],i) => (i ? `<h2>${tx(h)}</h2>` : h2first(tx(h))) + md(x)).join("")}
    <h2>${tx(L.argT.t)}</h2><p>${tx(L.argT.p)}</p><details class="vall exd"><summary><h3>${tx({eu:"Argazki guztien zerrenda", es:"Lista de todas las fotografías", fr:"Liste de toutes les photographies", ar:"قائمة جميع الصور"})}</h3><bdi class="exn">${Object.keys(L.argazki).length}</bdi></summary><ul class="kred">${Object.keys(L.argazki).map(k => { const f = L.argazki[k]; return `<li>${L.argOin(k)}. ${/BY/.test(f.l) ? "" : `${f.a ? `${tx(L.argT.f)}${kl()} <bdi>${esc(f.a)}</bdi>. ` : ""}<small>${argLz(f.l)}</small>`}</li>`; }).join("")}</ul></details></div></section>`;
}

const tags = (lv = ["lvl_dbh","lvl_b1"]) => `<div class="tags">${lv.map(k => `<span class="tag">${t(k)}</span>`).join("")}</div>`;
const phead = (c, title, lead, extra="", lv, ico="") => { const m = extra.match(/^<nav class="crumb".*?<\/nav>/s), cr = m ? m[0] : "", x = extra.slice(cr.length);
  return `<section class="phead ${c}${cr ? " un" : ""}"><div class="wrap">${ico ? `<div class="phi">${ico}</div>` : ""}${cr}${lv && !lv.length ? "" : tags(lv)}<h1>${title}</h1><p class="lead">${lead}</p>${cr ? `<div class="tl">${x}</div>` : x}</div></section>`; };
const h2first = s => `<h2 style="margin-top:0;border:0;padding:0">${s}</h2>`;
function ck(id, label){
  return `<li><label class="ck"><input type="checkbox" id="${id}" data-ck="${id}"${S.checks[id] ? " checked" : ""}><span>${label}</span></label></li>`;
}
const checklist = (pre, items) => `<ul class="check">${items.map((c,i) => ck(pre+i, md(c))).join("")}</ul>`;

/* ---------- teoria: kasuak ---------- */
/* proba: ordena (o) eta amaierak (e) aldatu; m = azken aldaketa */
const KZ = {o:0, e:0, m:""}, KZO = [[0,1,2],[1,0,2],[2,0,1],[1,2,0],[0,2,1],[2,1,0]];
const ksPr = () => { const P = L.kasuak.pr, W = KZ.e ? ["puell|a","puer|um","videt"] : ["puer","puell|am","videt"], c = KZO[KZ.o].map(i => W[i].replace(/\|(.*)$/, '<span class="end">$1</span>')).join(" ");
  return `<p>${tx(P.p)}</p><div aria-live="polite"><p class="kzl" lang="la" dir="ltr"><i>${c.replace(/^(<[^>]*>)?./, x => x.toUpperCase())}.</i></p><p><b>${tx(P.tr[KZ.e])}</b>${KZ.m ? ` ${md(P["m"+KZ.m])}` : ""}</p></div><div class="btns"><button type="button" class="btn alt" data-kz="o">${tx(P.o)}</button><button type="button" class="btn alt" data-kz="e">${tx(P.e)}</button></div>`; };
function theory(){
  const K = L.kasuak;
  const rows = K.cases.map(c => `<tr><td class="k">${caseName(c.k)}</td><td>${md(c.f)}</td><td><i lang="la">${c.ex}</i></td><td>${md(c.tr)}</td></tr>`).join("");
  return phead("c-sky", tx(K.title), md(K.lead), gnav("kasuak") + prtBar(["t","e","k"]), undefined, buruU("kasuak")) + `
  <section class="band"><div class="wrap doc">
    ${h2first(tx(K.h1))}${md(K.p1)}<div class="box kzp" id="kzp">${ksPr()}</div>
    <h2>${tx(K.h2)}</h2>${md(K.p2)}
    <div class="scroll"><table class="stack"><thead><tr>${K.cols.map(c => `<th>${tx(c)}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table></div>${K.p3 ? md(K.p3) : ""}
    <div class="box bridge">${md(K.bridge)}</div>
    <h2>${tx(K.am.h)}</h2>${md(K.am.p)}<div class="tgrid tks">${K.am.m.map(x => paradigm(L.decl.models.find(m => m.la === x), false)).join("")}</div>
    <h3>${tx(K.am.h2)}</h3><div class="scroll"><table class="stack"><thead><tr>${K.am.c.map(c => `<th>${tx(c)}</th>`).join("")}</tr></thead><tbody>${K.am.r.map(r => `<tr><td class="k"><i lang="la" dir="ltr">${r[0]}</i></td><td>${md(r[1])}</td><td>${md(r[2])}</td></tr>`).join("")}</tbody></table></div><div class="box tip"><p style="margin:0">${md(K.am.t)}</p></div>
    <h2>${tx(K.lau.h)}</h2><p>${md(K.lau.p)}</p><div class="box q"><p class="ttext" lang="la" dir="ltr">${K.lau.la}</p></div><ol class="steps">${K.lau.s.map(s => `<li>${md(s)}</li>`).join("")}</ol><p>${md(K.lau.f)}</p>
    <h2>${tx(K.self.h)}</h2>${checklist("th", K.self.items)}
  </div></section>
  <section class="band"><div class="wrap doc">
    ${h2first(tx(K.prT))}${tolP()}${K.ari.map(a => tolEx(...a)).join("")}
    <div class="btns" style="margin-top:20px"><a class="btn" href="#deklinabideak">${t("toDecl")}</a><a class="btn alt" href="#ariketak">${t("toPractice")}</a>${resetBtn("ks1,ks2,ks3")}</div>
  </div></section>`;
}

/* ---------- ariketa-motorra / motor de ejercicios ---------- */
const item = (ex,i) => L.ariketak[ex][i];
/* #hutsak orrian galdera zuri dago berriz / en #hutsak la pregunta vuelve a estar en blanco */
const HU = {q:null, ok:{}, bad:{}, seen:{}};
/* helbidea: #orria edo #orria/ariketa / dirección: #página o #página/ejercicio */
const hid = () => location.hash.slice(1).split("/")[0], hsub = () => location.hash.split("/")[1] || "";
const exDone = key => HU.q ? HU.ok[key] : S.r[key];
function optLabel(ex, it, j){
  if(ex === "e1") return caseName(CASES[j] ?? j);
  const o = it.o[j];
  if(typeof o === "object") return md(o);
  if(ex === "d1") return esc(o);
  return `<span class="la-opt" lang="la">${esc(o)}</span>`;
}
function opts(ex, i, it){
  const done = exDone(ex+"-"+i);
  const list = ex === "e1" ? CASES : it.o;
  return list.map((o,j) => {
    const val = ex === "e1" ? o : String(j);
    const ok = done && val === String(it.a);
    const lab = ex === "e1" ? caseName(o) : optLabel(ex, it, j);
    return `<button type="button" data-ex="${ex}" data-i="${i}" data-v="${val}"${ok ? ' class="ok"' : ""}>${lab}</button>`;
  }).join("");
}
function okText(ex, it){
  const gap = !it.nl && it.s.includes("___");
  let lab = "";
  if(ex === "e1") lab = caseName(it.a);
  else if(!gap && ex !== "d1") lab = optLabel(ex, it, it.a);
  const quote = ex === "e1" || gap;
  const pl = x => String(x ?? "").replace(/[*_]/g, "").trim(), tr = it.tr && pl(it.tr) !== pl(it.o?.[it.a]) ? `<span class="tr">${quote ? qt(md(it.tr)) : md(it.tr)}</span>` : "";
  return `${t("ok")} ${lab ? "<b>"+lab+"</b>" : ""}${tr}${it.x ? `<span class="tr">${md(it.h)}</span>` : ""}`;
}
function exBlock(ex, i){
  const it = item(ex,i), done = exDone(ex+"-"+i);
  let s;
  if(it.nl) s = `<div class="s nl">${md(it.s).replace("___", () => `<mark class="gap" lang="la">${done ? esc(it.o[it.a]) : "_____"}</mark>`)}</div>`;
  else{
    let h = esc(it.s);
    if(h.includes("___")) h = h.replace("___", `<mark class="gap">${done ? esc(it.o[it.a]) : "_____"}</mark>`);
    else if(it.w) h = h.replace(new RegExp("(^|[^\\p{L}])(" + esc(it.w).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?!\\p{L})", "iu"), "$1<mark>$2</mark>");
    s = `<div class="s" lang="la">${ex === "e1" || ex === "e2" ? h : "<i>"+h+"</i>"}</div>`;
  }
  const cue = it.cue ? `<div class="cue">${md(it.cue)}</div>` : "";
  return `<div class="ex" id="${ex}-${i}">${s}${cue}<div class="opts">${opts(ex,i,it)}</div><div class="fb ok" aria-live="polite">${done ? okText(ex,it) : ""}</div></div>`;
}
/* galdera laburrak bi zutabetan, zenbakituta / preguntas cortas en dos columnas, numeradas */
const exBi = ex => L.ariketak[ex].every((_,i) => { const it = item(ex,i); return String(it.s).replace(/[*_]/g,"").length <= 50 && !it.cue && (it.o || []).reduce((n,o) => n + String(tx(o)).length + 4, 0) <= 105; });
const exSet = ex => `${meter(ex, L.ariketak[ex].length)}<div class="exq${exBi(ex) ? " bi" : ""}">${L.ariketak[ex].map((_,i) => exBlock(ex,i)).join("")}</div><div class="exf" data-exf="${ex}" role="status">${exFin(ex)}</div>`;
/* ariketa osatuta: abisua eta hurrengoa / ejercicio completo: aviso y siguiente */
const EXF = {fin:{eu:"Ariketa amaituta.", es:"Ejercicio terminado.", fr:"Exercice terminé.", ar:"انتهى التمرين."}, nx:{eu:"Hurrengoa", es:"Siguiente", fr:"Suivant", ar:"التالي"}, a1:{eu:"Lehenengoan", es:"A la primera", fr:"Du premier coup", ar:"من المحاولة الأولى"}, lk:{eu:"Kopiatu esteka", es:"Copiar enlace", fr:"Copier le lien", ar:"نسخ الرابط"}, lkd:{eu:"Esteka kopiatuta", es:"Enlace copiado", fr:"Lien copié", ar:"نُسخ الرابط"}};
/* lehenengo saiakeran asmatutakoak / aciertos sin ningún fallo antes */
const exA1 = ex => Object.keys(S.r).filter(k => k.startsWith(ex+"-") && !S.w[k]).length;
const exFin = ex => L.ariketak[ex].every((_,i) => S.r[ex+"-"+i]) ? `<p><b lang="la">Optime!</b> ${tx(EXF.fin)} ${tx(EXF.a1)}${kl()} <bdi>${exA1(ex)} / ${L.ariketak[ex].length}</bdi></p><button type="button" class="btn" data-exnx></button>` : "";
const exNext = e => { const d = e.closest("details.exd"), A = [...main.querySelectorAll("details.exd:not(.psd,.prg)")]; return d && A[A.indexOf(d) + 1]; };
const exFinNx = () => main.querySelectorAll("button[data-exnx]").forEach(b => { const n = exNext(b), h = n?.querySelector("summary :is(h2,h3)"); if(h) b.innerHTML = `${tx(EXF.nx)}${kl()} ${h.innerHTML}`; else b.remove(); });
function meter(ex, n){
  const k = Object.keys(S.r).filter(x => x.startsWith(ex+"-")).length;
  return `<div class="score" id="m-${ex}"><b>${t("score")}${kl()} ${k} / ${n}</b><div class="meter"><i style="width:${Math.round(k/n*100)}%"></i></div>${k && ex !== "an" && ex !== "tl" ? `<span class="a1">${tx(EXF.a1)}${kl()} <bdi>${exA1(ex)}</bdi></span>` : ""}${/^mx\d/.test(ex) ? "" : `<button type="button" class="lnk lkb" data-lk="${ex}">${tx(EXF.lk)}</button>`}</div>`;
}
const resetBtn = keys => `<button class="reset" type="button" data-reset="${keys}">${t("reset")}</button>`;
function writing(id, prompt, model, crit){
  return `<div class="box q">${md(prompt)}</div>
    <label for="${id}txt"><b>${t("yours")}</b></label>
    <textarea id="${id}txt" data-note="${id}">${esc(S.notes[id] || "")}</textarea>
    <div class="saved">${t("saved")}</div>
    <details><summary>${t("model")}</summary>${md(model)}</details>
    <p><b>${t("check")}</b></p>${checklist(id+"c", crit)}`;
}

/* ---------- praktika: kasuak ---------- */
/* ---------- esaldien analisia / análisis de oraciones ---------- */
const AFN = ["suj","v","cd","ci","cn","cc","atr","ady","ap","ca","voc","ag","nx"];
const ALIST = {form:CASES, inv:["prep","conj","adv"], pers:["1","2","3"], num:["sg","pl"], gen:["m","f","n"], tense:["pres","impf","fut","perf","pqp"], mood:["ind","subj","imp","inf","ptc"], voice:["act","pas","dep","-"], fn:AFN, stype:["inf","utc","rel","ptc","abl","cumt","cumc","tmp","quod","utf","utk","cond","conc"], sfn:["suj","cd","adj","ptc","adv"]};
/* hitz mota bakoitzari dagozkion laukiak / casillas según el tipo de palabra */
const AIZEN = ["form","num","gen","fn"], AINV = ["form","fn"];
const AKEYS = {n:AIZEN, a:AIZEN, pr:AIZEN, v:["pers","num","tense","mood","voice"], inf:["tense","mood","voice"], pt:["form","num","gen","tense","mood","voice","fn"], p:AINV, c:AINV, ad:AINV};
const aKeys = w => AKEYS[w.code.split(" ")[0]];
const aList = (w, k) => k === "form" && aKeys(w) === AINV ? ALIST.inv : ALIST[k];
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const aClean = w => w.replace(/^«|[,.!?;:»]+$/g,"");
function aLab(k, x){
  const A = L.anL;
  if(x === "-") return tx(A.num["-"]);
  if(k === "form") return CASES.includes(x) ? caseName(x) : tx(A.form[x]);
  if(k === "num") return tx(A.num[x]);
  if(k === "pers") return tx(A.pers[x]);
  if(k === "gen") return cap(tx(A.g[x]));
  if(k === "tense") return cap(tx(A.tense[x]));
  if(k === "mood") return tx(A.moodS[x]);
  if(k === "voice") return cap(tx(A.voice[x]));
  if(k === "stype") return tx(A.sub[x]);
  if(k === "sfn") return tx(A.sfn[x]);
  return tx(A.func[x]);
}
const aGood = (ans, v) => String(ans).split("/").includes(v);
const declName = n => tx({eu:`${n}. deklinabidea`, es:`${n}.ª declinación`, fr:`${n === 1 ? "1ʳᵉ" : n+"ᵉ"} déclinaison`, ar:`التصريف ${n}`});
function anDesc(w){
  const A = L.anL, c = w.code.split(" "), k = c[0], l = S.lang;
  const num = w.num !== "-" ? tx(A.num[w.num]).toLowerCase() : "";
  const lem = `<i lang="la">${esc(w.lem)}</i>`;
  const cs = CASES.includes(w.form) ? `${caseName(w.form)} ${num}` : "";
  if(k === "n") return `${cs} · ${lem} (${[tx(A.g[c[1]]), declName(+c[2])].filter(Boolean).join(", ")})`;
  if(k === "a") return `${cs} ${tx(A.g[c[1]])} · ${tx(A.adj)} ${lem}`;
  if(k === "pr") return `${cs} ${tx(A.g[c[2]])} · ${tx(A.pr[c[1]])} ${lem}`;
  if(k === "pt") return `${cs} ${tx(A.g[c[2]])} · ${tx(A.pt[c[1]])} · ${lem}`;
  if(k === "loc") return `${tx(A.loc)} ${num} · ${lem} (${[tx(A.g[c[1]]), declName(+c[2])].join(", ")})`;
  if(k === "inf") return `${tx(A.inf[c[1]])} · ${lem}`;
  if(k === "p") return `${tx(A.form.prep)} (+ ${caseName(c[1])}) · ${lem}`;
  if(k === "c") return `${tx(A.form.conj)} · ${lem}`;
  if(k === "ad") return `${tx(A.form.adv)} · ${lem}`;
  const [, tn, md_, vc, pe] = c, T = tx(A.tense[tn]), M = tx(A.mood[md_]), V = vc !== "-" ? ` (${tx(A.voice[vc])})` : "";
  const P = {eu:`${pe}. pertsona ${num}`, es:`${pe}.ª persona del ${num}`, fr:`${pe === "1" ? "1ʳᵉ" : pe+"ᵉ"} personne du ${num}`, ar:`الشخص ${pe} ${num}`}[l];
  const TM = {eu:`${M} ${T}`, es:`${T} ${M}`, fr:`${T} ${M}`, ar:`${T} · ${M}`}[l];
  return `${P} · ${TM}${V} · ${lem}`;
}
function aSel(i, j, k, list = ALIST[k]){
  const key = `ans-${i}-${j}-${k}`, v = S.r[key] || "", done = S.r["an-"+i];
  return `<select data-an="${key}" aria-label="${esc(t("an_"+k))}"${done ? ' class="ok"' : ""}><option value="">${t("an_"+k)}…</option>${list.map(x => `<option value="${x}"${x === v ? " selected" : ""}>${aLab(k,x)}</option>`).join("")}</select>`;
}
const aSub = x => tx(L.anL.sub[x.type]) + (x.alt ? " / " + tx(L.anL.sub[x.alt]) : "");
function anBlock(i){
  const it = L.analisia[i], A = L.anL, done = S.r["an-"+i];
  let sent = it.w.map(w => esc(w.f)).join(" "); if(!/[.!?]$/.test(sent)) sent += ".";
  const rows = it.w.map((w,j) => `<div class="aw"><b lang="la" dir="ltr">${esc(aClean(w.f))}</b><div class="af">${aKeys(w).map(k => `<div><span>${t("an_"+k)}</span>${aSel(i,j,k,aList(w,k))}</div>`).join("")}</div></div>`).join("");
  const subs = it.sub.length ? `<h4>${t("an_sub")}</h4><div class="scroll"><table class="atab asub"><thead><tr><th>${t("an_clause")}</th><th>${t("an_stype")}</th><th>${t("an_sfn")}</th></tr></thead><tbody>${it.sub.map((x,m) => `<tr><td lang="la"><i>${esc(x.f)}</i></td><td data-l="${esc(t("an_stype"))}">${aSel(i,"s"+m,"stype")}</td><td data-l="${esc(t("an_sfn"))}">${aSel(i,"s"+m,"sfn")}</td></tr>`).join("")}</tbody></table></div>` : "";
  const subSol = it.sub.map(x => `<li><i lang="la">${esc(x.f)}</i>: ${aSub(x)} — <b>${tx(A.sfn[x.fn])}</b></li>`).join("");
  const sol = it.w.map(w => `<li><b lang="la">${esc(aClean(w.f))}</b>: ${anDesc(w)} — <b>${tx(A.func[w.fn])}</b></li>`).join("");
  return `<details class="vall exd an" id="an-${i}" data-tol="an-${i}"${TOL.has("an-"+i) ? " open" : ""}><summary><span class="ans"><bdi>${anList().indexOf(i)+1}.</bdi> <i lang="la">${sent}</i></span><span class="and"${done ? "" : " hidden"} role="img" aria-label="${esc(tx(L.anP.ok))}">✓</span></summary>
    <div class="aws">${rows}</div>
    ${subs}<div class="btns"><button class="btn" type="button" data-ancheck="${i}">${t("an_check")}</button></div>
    <div class="fb ok" aria-live="polite">${done ? t("an_ok") : ""}</div>
    <details><summary>${t("an_show")}</summary><ul>${sol}</ul>${subSol ? `<p><b>${t("an_sub")}</b></p><ul>${subSol}</ul>` : ""}<div class="box">${md(it.n)}</div><p><b>${t("an_tr")}${kl()}</b> ${qt(md(it.tr))}</p></details></details>`;
}
function anSet(){
  const N = L.analisia;
  /* lauki berriak falta dituen esaldia ez dago eginda / si faltan casillas nuevas, no cuenta como hecha */
  N.forEach((it,i) => { if(S.r["an-"+i] && it.w.some((w,j) => aKeys(w).some(k => !S.r[`ans-${i}-${j}-${k}`]))) delete S.r["an-"+i]; });
  const I = anList(), f = I.find(i => !S.r["an-"+i]);
  if(f !== undefined && !I.some(i => TOL.has("an-"+i))) TOL.add("an-"+f);   /* egin gabeko lehena, zabalik / la primera sin hacer, abierta */
  return anHead() + `<h3>${anName()}</h3>` + tolP() + I.map(anBlock).join("");
}
/* #analisia orria: maila bat aldiko / página #analisia: un nivel cada vez */
/* gaiak: gramatikako unitateen izen berak / temas: los mismos que las unidades de gramática */
const anSub = (...k) => it => it.sub.some(x => k.includes(x.type));
const ANT = {pasiboa:it => it.w.some(w => /^(v|inf)/.test(w.code) && /pas/.test(w.voice)), infinitiboak:anSub("inf"), partizipioak:anSub("ptc"), absolutua:anSub("abl"), erlatiboak:anSub("rel"), cum:anSub("cumt","cumc"), ut:anSub("utc","utf","utk"),
  quod:it => it.sub.some(x => x.type === "quod") || it.w.some(w => w.f.toLowerCase() === "quod"), baldintzak:anSub("cond"), denborazkoak:anSub("cumt","tmp","conc"), kausazkoak:anSub("quod","cumc","utk")};
const anTx = k => L.analisia.map((it,i) => ANT[k](it) ? i : -1).filter(i => i >= 0).sort((a,b) => L.analisia[a].lv - L.analisia[b].lv || a - b);
const anList = () => AN.ty ? anTx(AN.ty) : anIx(AN.lv), anName = () => AN.ty ? gShort(AN.ty) : tx(L.anL.lvl[AN.lv]);
const anGo = id => ANT[id] ? `<div class="btns"><a class="btn alt" href="#analisia" data-anty="${id}">${tx(L.anP.toA)} <bdi>(${anTx(id).length})</bdi></a></div>` : "";
const AN = {lv:0, ty:""}, anIx = lv => L.analisia.map((it,i) => it.lv === lv ? i : -1).filter(i => i >= 0);
const anHead = () => `<div id="anH">${meter("an", L.analisia.length)}<div class="pick anp" role="group" aria-label="${esc(tx(L.anP.hL))}">${L.anL.lvl.map((x,lv) => { const I = anIx(lv); return `<button type="button" class="c-mint" data-anlv="${lv}" aria-pressed="${!AN.ty && AN.lv === lv}">${tx(x)} <bdi>(${I.filter(i => S.r["an-"+i]).length}/${I.length})</bdi></button>`; }).join("")}</div>
  <p class="hzt1"><label for="anTy">${tx(L.anP.tH)}</label> <select id="anTy"><option value="">${tx(L.anP.tA)}</option>${Object.keys(ANT).map(k => { const I = anTx(k); return `<option value="${k}"${AN.ty === k ? " selected" : ""}>${gShort(k).replace(/<[^>]+>/g,"")} (${I.filter(i => S.r["an-"+i]).length}/${I.length})</option>`; }).join("")}</select></p></div>`;
function analisia(){
  const P = L.anP, cr = `<nav class="crumb" aria-label="${esc(tx(L.web.here))}"><a href="#hasiera">${tx(L.web.home)}</a><span aria-hidden="true">›</span><a href="#ariketak">${secName("ariketak")}</a><span aria-hidden="true">›</span><span aria-current="page">${tx(P.title)}</span></nav>`;
  return phead("c-mint", tx(P.title), tx(P.lead), cr + prtBar(["a","ak"]), ["lvl_dbh","lvl_b1","lvl_b2"], buruU("analisia")) + `
  <section class="band"><div class="wrap doc">${h2first(tx(P.hH))}<div class="box tip">${md(tx(P.how))}</div><p>${t("an_D")}</p><div class="btns"><a class="btn alt" href="#gramatika">${tx(P.toM)}</a></div>
    <h2>${tx(P.hL)}</h2><div id="anB">${anSet()}</div>
    <div class="btns" style="margin-top:20px"><a class="btn alt" href="#kasuak">${t("toTheory")}</a><a class="btn alt" href="#deklinabideak">${t("toDecl")}</a><a class="btn alt" href="#aditza">${gShort("aditza")}</a>${resetBtn("an,ans")}</div></div></section>`;
}
/* ---------- ordenatu eta itzuli / ordena y traduce (#ordenatu): data/ordenatu.js ---------- */
const OR = {i:0, st:"a", sel:[], tx:"", l:"", fb:"", ok:"", bad:0}, orIx = lv => L.or.it.map((x,i) => x.lv === lv ? i : -1).filter(i => i >= 0), orK = (st, i) => `or${st === "a" ? 1 : 2}-${i}`;
/* mendeko perpausaren tokia / posición de la subordinada: [primera palabra, última] */
const orSub = (it, x) => { const n = x.f.split(" ").length, a = it.w.findIndex((_,j) => it.w.slice(j, j + n).map(w => w.f).join(" ") === x.f); return [a, a + n - 1]; };
const orLa = it => { const C = new Set(); it.sub.forEach(x => { const [a,b] = orSub(it, x); if(a === 0 || /^(rel|ptc)$/.test(x.type)){ C.add(b); if(a) C.add(a - 1); } }); return it.w.map((w,j) => esc(w.f) + (C.has(j) ? "," : "")).join(" ") + "."; };
/* piezak nahasita, beti ordena berean / piezas mezcladas, siempre en el mismo orden */
function orPcs(i){
  const P = L.or.it[i].p[S.lang], A = P.ok.map((x,j) => ({x, j})).concat(P.no.map((b,j) => ({x:b.x, j:P.ok.length + j, b}))); let r = i * 7 + 3;
  for(let k = A.length - 1; k > 0; k--){ r = (r * 31 + 17) % 101; const m = r % (k + 1); [A[k], A[m]] = [A[m], A[k]]; }
  return A;
}
const orClr = () => { OR.sel = []; OR.tx = ""; OR.fb = ""; OR.ok = ""; OR.bad = 0; OR.l = S.lang; };
const orLem = w => `<i lang="la"><bdi>${esc(w.lem)}</bdi></i>`;
/* okerreko pieza bakoitzaren arrazoia, latinezko formatik / por qué no vale la pieza: lo dice la forma latina */
function orWhy(it, b){
  if(b.a === "s") return `<i lang="la"><bdi>${esc(it.sub[0].f)}</bdi></i>${kl()} ${aSub(it.sub[0])}`;
  const w = it.w[b.i], g = {n:["num"], k:["form","num","fn"], t:["tense","mood"], m:["mood"], v:["voice"], p:["pers","num"]}[b.a];
  return `<i lang="la"><bdi>${esc(w.f)}</bdi></i>${kl()} ${b.a === "w" ? `${orLem(w)}, ${qt(tx(w.m))}` : orLab(w, g)}`;
}
const orLab = (w, g) => g.filter(k => w[k] && w[k] !== "-").map(k => aLab(k, w[k])).join(" · ");
function orChkA(){
  const i = OR.i, it = L.or.it[i], P = it.p[S.lang], n = P.ok.length, U = L.or, bad = OR.sel.filter(j => j >= n), good = OR.sel.filter(j => j < n), key = orK("a", i);
  let h = "";
  if(bad.length) h = `<p><b>${tx(U.bad)}</b></p><ul>${bad.map(j => `<li>${qt(esc(P.no[j-n].x.replace(/,$/, "")))} — ${orWhy(it, P.no[j-n])}</li>`).join("")}</ul>`;
  else if(good.length < n) h = `<p>${tx(U.mis)}</p>`;
  else if(/^(fr|ar)$/.test(S.lang)){ const c = good.filter(j => !P.lib[j]); if(c.some((j,k) => k && j < c[k-1])) h = `<p>${tx(U.ord)}</p>`; }
  orEnd(key, h);
}
/* hitz bat, bere forma onargarriak / una palabra y sus formas válidas: -erunt o -ere, a o ab */
const orForms = f => { const x = wrN(f); return /erunt$/.test(x) ? [x, x.replace(/erunt$/, "ere")] : x === "a" ? ["a","ab"] : [x]; };
function orChkB(){
  const i = OR.i, it = L.or.it[i], U = L.or, key = orK("b", i), T = OR.tx.split(/[^\p{L}\p{M}]+/u).filter(Boolean).map(x => ({x, n:wrN(x)})).filter(y => !(y.n === "cum" && it.w.some(w => w.f === "virtute"))); /* magna (cum) virtute */
  const E = it.w.flatMap((w,j) => w.f.split(" ").map((f,q) => ({w, j, f, F:orForms(f), q}))), ok = [], form = [], lack = []; let h = "";
  E.forEach(e => { const m = T.find(y => !y.e && e.F.includes(y.n)); if(m){ m.e = e; e.t = m; ok.push(e); } });
  E.filter(e => !e.t).forEach(e => {
    const near = y => { let c = 0; while(c < y.n.length && y.n[c] === e.F[0][c]) c++; const lm = norm(e.w.lem).split(/[ ,]+/).map(wrN); return c >= Math.min(3, e.F[0].length - 2) && c >= 2 ? c : lm.includes(y.n) && y.n.length > 2 ? 2 : 0; };
    const m = T.filter(y => !y.e).map(y => [near(y), y]).filter(z => z[0]).sort((a,b) => b[0] - a[0])[0];
    if(m){ m[1].e = e; m[1].no = 1; e.t = m[1]; form.push(e); } else lack.push(e);
  });
  const ex = T.filter(y => !y.e), la = x => `<i lang="la"><bdi>${esc(x)}</bdi></i>`, all = w => orLab(w, ["form","pers","num","gen","tense","mood","voice","fn"].filter(k => !(k === "gen" && w.code[0] === "n") && !(k === "form" && !CASES.includes(w.form)) && !(k === "fn" && w.fn === "v")));
  if(!T.length) h = `<p>${tx(U.pB)}</p>`;
  else if(form.length || lack.length || ex.length){
    if(ok.length) h += `<p class="orok">✓ ${tx(U.good)} ${ok.map(e => la(e.t.x)).join(", ")}</p>`;
    if(form.length) h += `<p><b>${tx(U.form)}</b></p><ul>${form.map(e => `<li>${la(e.t.x)} → ${all(e.w) || orLem(e.w)}</li>`).join("")}</ul>`;
    if(lack.length) h += `<p><b>${tx(U.lack)}</b></p><ul>${lack.map(e => `<li>${orLem(e.w)}, ${qt(tx(e.w.m))}${all(e.w) ? ` → ${all(e.w)}` : ""}</li>`).join("")}</ul>`;
    if(ex.length) h += `<p><b>${tx(U.extra)}</b> ${ex.map(y => la(y.x)).join(", ")}</p>`;
  }else{
    /* elkarrekin joan behar dutenak / lo que tiene que ir junto: preposición y su nombre, subordinadas */
    const pos = T.map(y => y.e.j), G = [];
    it.w.forEach((w,j) => { if(w.form === "prep"){ let k = j + 1; while(k < it.w.length - 1 && it.w[k].code[0] !== "n") k++; G.push([j, k, "p"]); } });
    it.sub.forEach(x => { const [a,b] = orSub(it, x); G.push([a, b, x.type === "rel" || it.w[a].f === "ut" ? "c" : it.w[a].form === "conj" ? "p" : ""]); });
    const wrong = G.find(([a,b,k]) => { const Q = pos.map((j,q) => j >= a && j <= b ? q : -1).filter(q => q >= 0), f = pos.indexOf(a); return Q[Q.length-1] - Q[0] !== Q.length - 1 || (k === "c" && f !== Q[0]) || (k === "p" && f === Q[Q.length-1]); });
    if(wrong) h = `<p>${tx(U.place)} ${la(it.w.slice(wrong[0], wrong[1] + 1).map(w => w.f).join(" "))}</p>`;
  }
  orEnd(key, h, T.length);
}
function orEnd(key, h, any = 1){
  if(h){ if(any){ OR.bad++; prMark(key, 0); } OR.fb = h; OR.ok = ""; }
  else{ S.r[key] = 1; prMark(key, 1); OR.fb = ""; OR.ok = 1; }
  save(); orDraw(h ? "#orM" : "#orN");
}
const orMeter = () => { const N = L.or.it.length * 2, k = Object.keys(S.r).filter(x => /^or[12]-/.test(x)).length; return `<div class="score"><b>${t("score")}${kl()} ${k} / ${N}</b><div class="meter"><i style="width:${Math.round(k/N*100)}%"></i></div>${k ? `<span class="a1">${tx(EXF.a1)}${kl()} <bdi>${exA1("or1") + exA1("or2")}</bdi></span>` : ""}<button type="button" class="lnk lkb" data-lk="or">${tx(EXF.lk)}</button></div>`; };
function orBox(){
  if(OR.l !== S.lang) orClr();
  const U = L.or, i = OR.i, it = U.it[i], lv = it.lv, I = orIx(lv), st = OR.st, key = orK(st, i), done = S.r[key], P = orPcs(i), dn = x => !!S.r[orK("a", x)] + !!S.r[orK("b", x)], q = I[I.indexOf(i) + 1] ?? orIx(lv + 1)[0];
  const cap1 = j => { const x = P.find(p => p.j === OR.sel[j]).x; return esc(j ? x : cap(x)); };
  const head = `${orMeter()}<div class="pick anp" role="group" aria-label="${esc(tx(U.lvH))}">${U.lvl.map((x,k) => { const A = orIx(k); return `<button type="button" class="c-mint" data-orlv="${k}" aria-pressed="${k === lv}">${tx(x)} <bdi>(${A.reduce((a,z) => a + dn(z), 0)}/${A.length * 2})</bdi></button>`; }).join("")}</div>
  <div class="orn" role="group" aria-label="${esc(tx(U.list))}">${I.map((x,n) => `<button type="button" data-ori="${x}" aria-label="${esc(tx(U.nth).replace("{n}", n + 1))}${dn(x) === 2 ? " ✓" : ""}" aria-pressed="${x === i}"${dn(x) ? ` class="${dn(x) === 2 ? "ok" : "half"}"` : ""}>${n + 1}</button>`).join("")}</div>`;
  const voc = `<details class="orv" data-tol="orv"${TOL.has("orv") || st === "b" ? " open" : ""}><summary>${tx(U.voc)}</summary><ul>${it.w.filter((w,j) => it.w.findIndex(y => y.lem === w.lem && y.code[0] === w.code[0]) === j).map(w => `<li>${orLem(w)}${kl()} ${tx(w.m)}</li>`).join("")}</ul></details>`;
  const fb = OR.fb ? `<div class="fb no" id="orM" tabindex="-1">${OR.fb}</div>` : "";
  const nx = q !== undefined ? `<button type="button" class="btn${st === "a" ? " alt" : ""}" data-ori="${q}">${tx(U.nx)}</button>` : "";
  const an = `<details><summary>${tx(U.an)}</summary><ul>${it.w.map(w => `<li><b lang="la"><bdi>${esc(w.f)}</bdi></b>${kl()} ${anDesc(w)} — <b>${tx(L.anL.func[w.fn])}</b></li>`).join("")}${it.sub.map(x => `<li><i lang="la"><bdi>${esc(x.f)}</bdi></i>${kl()} ${aSub(x)} — <b>${tx(L.anL.sfn[x.fn])}</b></li>`).join("")}</ul></details>`;
  let body;
  if(st === "a"){
    body = `<p class="orq" lang="la" dir="ltr"><i>${orLa(it)}</i></p>` + (done ? `<div class="fb ok" id="orN" tabindex="-1">${t("ok")} <span class="tr">${esc(tx(it.tr))}</span></div>${an}<div class="btns"><button type="button" class="btn" data-orst="b">${tx(U.toB)}</button>${nx}</div>`
    : `<p>${tx(U.pA)}</p><div class="ora${OR.fb ? " no" : ""}" role="group" aria-label="${esc(tx(U.ans))}">${OR.sel.length ? OR.sel.map((j,k) => `<button type="button" data-orx="${k}"${OR.fb && j >= it.p[S.lang].ok.length ? ' class="no"' : ""}>${cap1(k)}</button>`).join("") : `<span class="note">${tx(U.emp)}</span>`}</div>
      <div class="orp" role="group" aria-label="${esc(tx(U.pcs))}">${P.map(p => `<button type="button" data-orp="${p.j}"${OR.sel.includes(p.j) ? " disabled" : ""}>${esc(p.x)}</button>`).join("")}</div>${fb}
      <div class="btns"><button type="button" class="btn" data-orc="a"${OR.sel.length ? "" : " disabled"}>${tx(U.chk)}</button><button type="button" class="btn alt" data-orc="x"${OR.sel.length ? "" : " disabled"}>${tx(U.clr)}</button></div>${voc}`);
  }else{
    body = `<p class="orq">${esc(tx(it.tr))}</p>` + (done ? `<div class="fb ok" id="orN" tabindex="-1">${t("ok")} <span class="tr">${tx(U.usual)} <i lang="la"><bdi>${orLa(it)}</bdi></i></span></div>${an}<div class="btns">${nx}</div>`
    : `<p id="orH">${tx(U.pB)}</p><form data-orf><label for="orT"><b>${tx(U.inp)}</b></label><input id="orT" type="text" lang="la" dir="ltr" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-describedby="orH" value="${esc(OR.tx)}">${fb}
      <div class="btns"><button class="btn">${tx(U.chk)}</button>${OR.bad > 1 ? `<button type="button" class="btn alt" data-orc="s">${tx(U.see)}</button>` : ""}</div></form>${OR.ok === "s" ? `<p class="box tip"><b>${tx(U.sol)}${kl()}</b> <i lang="la"><bdi>${orLa(it)}</bdi></i></p>` : ""}${voc}`);
  }
  return `${head}<article class="ex orx" id="${key}"><h3>${tx(U.nth).replace("{n}", I.indexOf(i) + 1)}</h3>
    <div class="pick" role="group" aria-label="${esc(tx(U.dir))}">${["a","b"].map(k => `<button type="button" data-orst="${k}" aria-pressed="${k === st}">${tx(U[k])}${S.r[orK(k, i)] ? " ✓" : ""}</button>`).join("")}</div>${body}</article>`;
}
function orDraw(foc){ document.getElementById("orB").innerHTML = orBox(); if(foc) (document.querySelector("#orB " + foc) || document.querySelector("#orB .orx h3"))?.focus({preventScroll:true}); }
function ordenatu(){
  const U = L.or, cr = `<nav class="crumb" aria-label="${esc(tx(L.web.here))}"><a href="#hasiera">${tx(L.web.home)}</a><span aria-hidden="true">›</span><a href="#ariketak">${secName("ariketak")}</a><span aria-hidden="true">›</span><span aria-current="page">${tx(U.title)}</span></nav>`;
  return phead("c-mint", tx(U.title), tx(U.lead), cr + prtBar(["e","k"]), ["lvl_dbh","lvl_b1","lvl_b2"], buruU("ordenatu")) + `
  <section class="band"><div class="wrap doc">${h2first(tx(U.lvH))}<div id="orB">${orBox()}</div>
    <div class="btns" style="margin-top:20px"><a class="btn alt" href="#analisia">${tx(L.anP.title)}</a><a class="btn alt" href="#idatzi">${tx(L.wr.title)}</a>${resetBtn("or1,or2")}</div></div></section>`;
}
/* klik guztiak / clics; true: hemen amaitu da */
function orClick(e){
  const b = e.target.closest("button[data-orlv],button[data-ori],button[data-orst],button[data-orp],button[data-orx],button[data-orc]"); if(!b) return false; const d = b.dataset;
  if(d.orlv){ const I = orIx(+d.orlv); OR.i = I.find(x => !S.r[orK("a", x)] || !S.r[orK("b", x)]) ?? I[0]; OR.st = S.r[orK("a", OR.i)] && !S.r[orK("b", OR.i)] ? "b" : "a"; orClr(); orDraw(`[data-orlv="${d.orlv}"]`); }
  else if(d.ori){ const nx = b.classList.contains("btn"); OR.i = +d.ori; OR.st = "a"; orClr(); orDraw(nx ? "" : `[data-ori="${d.ori}"]`); if(nx){ const a = document.querySelector(".orx"); a.scrollIntoView({block:"start"}); a.tabIndex = -1; a.focus({preventScroll:true}); } }
  else if(d.orst){ OR.st = d.orst; orClr(); orDraw(d.orst === "b" && !S.r[orK("b", OR.i)] ? "#orT" : `.pick [data-orst="${d.orst}"]`); }
  else if(d.orp){ OR.sel.push(+d.orp); OR.fb = ""; orDraw(".orp button:not([disabled])"); }
  else if(d.orx){ OR.sel.splice(+d.orx, 1); OR.fb = ""; orDraw(OR.sel.length ? `[data-orx="${Math.min(+d.orx, OR.sel.length - 1)}"]` : ".orp button"); }
  else if(d.orc === "a") orChkA();
  else if(d.orc === "x"){ OR.sel = []; OR.fb = ""; orDraw(".orp button"); }
  else if(d.orc === "s"){ OR.ok = "s"; orDraw("#orT"); }
  return true;
}
/* fitxa: aukeratutako maila eta noranzkoa / ficha: el nivel y la dirección elegidos */
const orPrint = key => { const U = L.or, I = orIx(U.it[OR.i].lv), ln = '<p class="wl"></p>';
  return `<h2>${tx(U.lvl[U.it[OR.i].lv])}</h2>${key ? "" : `<p>${tx(OR.st === "a" ? U.pA2 : U.pB2)}</p>`}<ol class="pol">${I.map(i => { const it = U.it[i], la = `<i lang="la"><bdi>${orLa(it)}</bdi></i>`; return `<li>${key ? `${la}<br>${esc(tx(it.tr))}` : OR.st === "a" ? `${la}${prtLines(1)}` : `${esc(tx(it.tr))}<br><small>${it.w.filter(w => w.form !== "prep" || 1).map(orLem).filter((x,j,A) => A.indexOf(x) === j).join(" · ")}</small>${prtLines(1)}`}</li>`; }).join("")}</ol>`; };
function practice(){
  const A = L.ariketak, E3 = A.e3;
  return phead("c-mint", t("p_title"), t("p_lead"), prtBar(["e","k"]), undefined, buru("ariketak")) + `
  <section class="band"><div class="wrap doc">
    ${tolP()}${["e1","kf","e2","kt"].map(k => L.kp[k] ? tolEx(k, ...L.kp[k], "h2") : tolEx(k, t(`p_${k}T`), t(`p_${k}D`), "h2")).join("")}
    ${tolBox("e3", t("p_e3T"), `<p>${t("p_e3D")}</p>${writing("e3", E3.prompt, E3.model, E3.crit)}`, "h2")}
    <div class="trio lau"><section><h2>${t("an_T")}</h2><p>${tx(L.anP.cta)}</p>${meter("an", L.analisia.length)}<div class="btns"><a class="btn" href="#analisia">${tx(L.anP.title)}</a></div></section>
    <section><h2>${tx(L.or.title)}</h2><p>${tx(L.or.cta)}</p><div class="btns"><a class="btn" href="#ordenatu">${tx(L.or.title)}</a></div></section>
    <section><h2>${tx(L.wr.title)}</h2><p>${tx(L.wr.cta)}</p><div class="btns"><a class="btn" href="#idatzi">${tx(L.wr.title)}</a></div></section>
    <section><h2>${tx(L.mx.ui.pT)}</h2><p>${tx(L.mx.ui.pD)}</p><div class="btns"><a class="btn" href="#errepasoa">${tx(L.mx.ui.go)}</a></div></section></div>
    <div class="btns" style="margin-top:20px"><a class="btn alt" href="#kasuak">${t("toTheory")}</a><a class="btn alt" href="#deklinabideak">${t("toDecl")}</a><a class="btn alt" href="#aditza">${gShort("aditza")}</a>${resetBtn("e1,kf,e2,kt,e3")}</div>
  </div></section>`;
}

/* ---------- deklinabideak ---------- */
function paradigm(mi, live = true){
  const D = L.decl, m = mi || D.models[S.model] || D.models[0];
  const f = x => x.includes("|") ? x.replace(/^(.*)\|(.*)$/, '$1<span class="end">$2</span>') : x;
  const rows = CASES.map((c,j) => `<tr><td class="k">${caseName(c)}</td><td><i lang="la">${f(m.sg[j])}</i></td><td><i lang="la">${f(m.pl[j])}</i></td></tr>`).join("");
  return `<div class="paradigm ${DCOL[m.d]}"${live ? ' aria-live="polite"' : ""}><div class="ph"><b><i lang="la">${m.la}</i></b><span>${tx(D.gen[m.g])}${live ? ` · ${dName(m.d)}` : ""} · ${qt(tx(m.m))}</span></div>
    <div class="scroll"><table class="para"><thead><tr><th></th><th>${tx(D.sg)}</th><th>${tx(D.pl)}</th></tr></thead><tbody>${rows}</tbody></table></div></div>`;
}
function decl(){
  const D = L.decl;
  const ids = D.ids.map(d => `<div class="${d.c}"><span class="num"><bdi>${d.n}.</bdi></span><span class="gen" lang="la">${d.gen}</span><i lang="la">${d.ex}</i><small>${md(d.g)}</small></div>`).join("");
  const pick = D.models.map((m,j) => `<button type="button" class="${DCOL[m.d]}" data-model="${j}" aria-pressed="${S.model === j}"><i lang="la">${m.la.split(",")[0]}</i></button>`).join("");
  const notes = D.notes.map(n => `<div class="dcard ${n.c}"><h3>${dName(n.n)}</h3><ul>${n.li.map(l => `<li>${md(l)}</li>`).join("")}</ul></div>`).join("");
  const all = [1,2,3,4,5].map(n => `<h3 class="dhead ${DCOL[n]}">${dName(n)} · <span lang="la">${D.ids[n-1].gen}</span></h3><div class="tgrid tdec">${D.models.filter(m => m.d === n).map(m => paradigm(m, false)).join("")}</div>`).join("");
  return phead("c-peach", tx(D.title), md(D.lead), gnav("deklinabideak") + prtBar(["t","e","k"]), undefined, buruU("deklinabideak")) + `
  <section class="band"><div class="wrap">
    ${h2first(tx(D.hAll))}${md(D.pAll)}${all}
  </div></section>
  <section class="band stone"><div class="wrap doc">
    ${h2first(tx(D.h1))}${md(D.p1)}
    <div class="decl-id">${ids}</div>${D.pScheme ? md(D.pScheme) : ""}
    <h2>${tx(D.h2)}</h2>${md(D.p2)}
    <div class="pick" role="group">${pick}</div>
    <div id="paradigm">${paradigm()}</div>
    <div class="box tip">${md(D.tip)}</div>
    <h2>${tx(D.h3)}</h2><div class="dgrid">${notes}</div>
    <div class="box bridge">${md(D.bridge)}</div>
    <h2>${tx(D.self.h)}</h2>${checklist("dk", D.self.items)}
  </div></section>
  <section class="band"><div class="wrap doc">
    ${h2first(tx(D.pT))}${wrCta("n")}${tolP()}
    ${["d1","d2","d3"].map(k => tolEx(k, D[k+"T"], D[k+"D"])).join("")}
    ${tolBox("d4", D.d4T, `<p>${md(D.d4D)}</p>
    <p class="big" lang="la" style="direction:ltr;text-align:justify;unicode-bidi:isolate"><i>${D.text}</i></p>
    ${writing("d4", D.prompt, D.model, D.crit)}`)}
    <div class="btns" style="margin-top:20px"><a class="btn alt" href="#kasuak">${t("toTheory")}</a>${resetBtn("d1,d2,d3,d4")}</div>
  </div></section>`;
}

/* ---------- gramatika: aurkibidea eta unitateak ---------- */
const GRAM = ["kasuak","deklinabideak","izenondoak","izenordainak","aditza","pasiboa","agintera","infinitiboak","erlatiboak","cum","ut","quod","baldintzak","denborazkoak","kausazkoak","konparaziozkoak","partizipioak","absolutua","gerundioa","eraketa","grekoa","morfologiamix","errepasoa"];
const FON = ["ahoskera","prozesuak","bilakaera","tailerra","hitzak","euskara","fonetikamix"];
const LIT = ["antzerkia","miles","poesia","prosa","idazleak","alegia","epigrama","eleberria","satira","elegia","literaturamix"];
const HIST = ["aroak","exempla","gizartea","zuzenbidea","foroa","armada","erlijioa","bizimodua","egutegia","ikuskizunak","hispania","euskalerroma","historiamix"];
const ART = ["arkitektura","eskultura","pintura"];
const groupOf = id => ART.includes(id) ? "artea" : FON.includes(id) ? "fonetika" : LIT.includes(id) ? "literatura" : HIST.includes(id) ? "historia" : "gramatika";
const LIST = g => ({fonetika:FON, literatura:LIT, historia:HIST, artea:ART})[g] || GRAM;
const GMETA = {kasuak:{ins:"CASVS", c:"c-sky", d:"d_teoria"}, deklinabideak:{ins:"DECLINATIO", c:"c-peach", d:"d_decl"}};
const gShort = id => id === "kasuak" ? t("nav_theory") : id === "deklinabideak" ? t("nav_decl") : md(L.units[id].short);
const gnav = id => { const G = groupOf(id), A = LIST(G), i = A.indexOf(id), W = L.web, un = tx(W.unitN).replace("#", `<bdi>${i+1}</bdi>`).replace("@", `<bdi>${A.length}</bdi>`);
  return `<nav class="crumb" aria-label="${esc(tx(W.here))}"><a href="#hasiera">${tx(W.home)}</a><span aria-hidden="true">›</span><a href="#${G}">${secName(G)}</a><span aria-hidden="true">›</span><span aria-current="page">${gShort(id)}</span></nav><details class="unav"><summary>${un} <span class="mut">· ${tx(W.allU)}</span></summary><ol>${A.map(g => `<li><a href="#${g}"${g === id ? ' aria-current="page"' : ""}>${gShort(g)}${prOf(g)}</a></li>`).join("")}</ol></details>`; };
const prOf = id => { const u = prUnits().find(x => x.id === id), c = u && prCount(u); return c && c.any ? ` · <bdi>${c.k === c.n ? "✓ " : ""}${c.k}/${c.n}</bdi>` : ""; };
/* unitatearen sarreratik, lehen esaldiak / primeras frases de la entradilla */
const brief = o => { const P = md(o).replace(/<(?!\/?i\b)[^>]+>/g, "").replace(/([.?!؟…]»?)\s+(?=\S)/g, "$1\n").split("\n"); let x = P[0]; for(let i = 1; i < P.length && (x + P[i]).replace(/<[^>]+>/g, "").length < 100; i++) x += " " + P[i]; return x; };
/* multzoak: aurkibideko fitxak gaika / bloques: las fichas del índice, por temas */
const GSETS = {
  gramatika:[[4,"Izena|El nombre|Le nom|الاسم"],[4,"Aditza|El verbo|Le verbe|الفعل"],[8,"Menpeko perpausak|Las oraciones subordinadas|Les propositions subordonnées|الجمل التابعة"],[3,"Partizipioak eta gerundioa|Participios y gerundio|Participes et gérondif|اسم الفاعل والمفعول و Gerundium"],[2,"Hitzen eraketa|La formación de las palabras|La formation des mots|تكوين الكلمات"],[2,"Errepasoa|Repaso|Révision|مراجعة"]],
  historia:[[5,"Historia eta politika|Historia y política|Histoire et politique|التاريخ والسياسة"],[5,"Bizitza Erroman|La vida en Roma|La vie à Rome|الحياة في روما"],[2,"Hispania eta euskal lurraldeak|Hispania y las tierras vascas|L’Hispanie et les terres basques|هسبانيا وأراضي الباسك"],[1,"Errepasoa|Repaso|Révision|مراجعة"]]
};
function gsets(grp, cards){
  if(!GSETS[grp]) return `<div class="cards cvs">${cards.join("")}</div>`;
  const X = []; let k = 0;
  GSETS[grp].forEach(([n,T]) => { const p = T.split("|"); X.push({t:{eu:p[0],es:p[1],fr:p[2],ar:p[3]}, a:k, c:cards.slice(k, k += n)}); });
  if(k !== cards.length) throw new Error("GSETS " + grp);
  return X.map(x => `<section class="gset"><h3>${tx(x.t)}</h3><div class="cards cvs">${x.c.join("")}</div></section>`).join("");
}
function gram(grp = "gramatika"){
  const G = {fonetika:L.fon, literatura:L.lit, historia:L.his, artea:L.art}[grp] || L.gram;
  const cards = LIST(grp).map((g,n) => {
    const U = L.units[g], m = GMETA[g];
    const lv = U ? U.lv : ["lvl_dbh","lvl_b1"];
    return `<a class="card ready cvd ${m ? m.c : U.c}" href="#${g}">${L.azala[g]()}<div class="ins">${m ? m.ins : U.ins}</div><div class="tx"><b><bdi>${n+1}.</bdi> ${gShort(g)}</b><span>${m ? t(m.d) : brief(U.lead)}</span><em>${lv.map(t).join(" · ")}${prOf(g)}</em></div></a>`;
  });
  return phead(SEC[grp][2], tx(G.title), md(G.lead), ["historia","literatura","artea"].includes(grp) ? krLink() : "", undefined, buru(grp)) + `
  <section class="band"><div class="wrap">${h2first(tx(G.unitsH))}${gsets(grp, cards)}</div></section>
  <section class="band stone"><div class="wrap doc">${h2first(tx(G.howH))}<div class="box tip">${md(G.how)}</div></div></section>`;
}
function cell(x){
  if(typeof x === "string" && x[0] === "#") return caseName(x.slice(1));
  return md(x).replace(/\|([^<\s|]+)/g, '<span class="end">$1</span>');
}
function utable(T){
  const para = !tx(T.head[0]), n = T.head.length - 1;
  const one = cs => `<div class="scroll"><table class="${para ? "para" : "stack"}"><thead><tr>${cs.map(j => `<th>${cell(T.head[j])}</th>`).join("")}</tr></thead><tbody>${T.rows.map(r => `<tr>${cs.map(j => `<td${j || !para ? "" : ' class="k"'}>${cell(r[j])}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const all = [...T.head.keys()];
  if(!para || n < 4) return one(all);
  /* leiho estuan, taula zabala bitan / en ventana estrecha, la tabla ancha en dos */
  const h = Math.ceil(n/2);
  return `<div class="gt1">${one(all)}</div><div class="ut2">${one([0, ...all.slice(1, h+1)])}${one([0, ...all.slice(h+1)])}</div>`;
}
/* ---------- aditza: taulak eta jokatzailea / tablas y conjugador ---------- */
const CV = {aditza:{voice:"act", v:0, m:"ind"}, pasiboa:{voice:"pas", v:0, m:"ind"}};
const cVerbs = u => L.conj.verbs.map((v,i) => [v,i]).filter(([v]) => u === "aditza" ? !v.dep : v.pas || v.dep);
const pron = () => tx(L.conj.pers).split(",");
const cFx = (voice, k, brk = " · ") => { const C = L.conj, f = C.fx[voice][k];
  return `${tx(f.r)} + ` + f.e.map(([lab, e]) => `${lab ? `<bdi>(${tx(lab)})</bdi> ` : ""}<i lang="la">${voice === "pas" && f.r.es.startsWith("part") ? e.split(" ").join(", ") : C.list(e)}</i>`).join(brk); };
const CX = {
  formula(){
    const C = L.conj, tb = m => `<h3>${tx(C.mood[m])}</h3><div class="scroll"><table class="stack"><thead><tr><th>${t("an_tense")}</th><th>${t("v_formula")}</th>${m === "ind" ? `<th>${t("v_mean")}</th>` : ""}</tr></thead><tbody>${
      C.TENSES[m].map(k => `<tr><td><b>${tx(C.tn[k])}</b></td><td>${cFx("act", k, "<br>")}</td>${m === "ind" ? `<td>${tx(C.tr.act[k])}</td>` : ""}</tr>`).join("")}</tbody></table></div>`;
    return tb("ind") + tb("subj");
  },
  sum(){
    const C = L.conj, v = C.verbs.find(x => x.la.startsWith("sum")), ks = ["pres","impf","fut","perf"], P = pron();
    return utable({head:[""].concat(ks.map(k => C.tn[k])), rows:P.map((p,i) => [p].concat(ks.map(k => "*"+C.forms(v,k,"act")[i]+"*")))});
  },
  all(u){
    const C = L.conj, voice = CV[u].voice, R = C.verbs.filter(v => v.reg), P = pron(), head = [""].concat(R.map(v => v.n === "m" ? C.cj.m : v.n + (S.lang === "es" ? ".ª" : S.lang === "fr" ? (v.n === "1" ? "ʳᵉ" : "ᵉ") : S.lang === "ar" ? "" : ".")));
    const one = k => `<h3 class="vt">${tx(C.tn[k])}</h3><p class="note">${cFx(voice, k)}${C.tr[voice][k] ? ` — ${qt(tx(C.tr[voice][k]))}` : ""}</p>` + utable({head, rows:P.map((p,i) => [p].concat(R.map(v => "*"+C.forms(v,k,voice)[i]+"*")))});
    const nf = R.map(v => C.nonFinite(v, voice));
    const box = (m, body, open) => `<details class="vall"${open ? " open" : ""}><summary>${tx(C.mood[m])}</summary>${body}</details>`;
    return box("ind", C.TENSES.ind.map(one).join(""), 1) + box("subj", C.TENSES.subj.map(one).join("")) +
      box("nf", utable({head, rows:nf[0].map(([k],i) => [C.nf[k]].concat(nf.map(n => "*"+n[i][1]+"*")))}));
  },
  conj(u){
    const C = L.conj, W = CV[u];
    return `<div class="pick" role="group" aria-label="${esc(tx(C.pickV))}">${cVerbs(u).map(([v,i]) => `<button type="button" class="c-butter" data-cv="${u}:v:${i}" aria-pressed="${W.v === i}"><i lang="la">${v.la.split(",")[0]}</i></button>`).join("")}</div>
      <div class="pick" role="group" aria-label="${esc(tx(C.pickM))}">${["ind","subj","nf"].map(m => `<button type="button" class="c-sky" data-cv="${u}:m:${m}" aria-pressed="${W.m === m}">${tx(C.mood[m])}</button>`).join("")}</div>
      <div id="conj" aria-live="polite">${conjOut(u)}</div>`;
  }
};
/* izenondoen eta izenordainen taulak / tablas de adjetivos y pronombres */
const GTS = {izenondoak:0, izenordainak:0};
function gtable(m){
  const T = L.gt, g = tx(T.gen).split(","), parts = ["sg","pl"].filter(n => m[n]), n = m[parts[0]][0].length;
  const cs = n === 6 ? CASES : CASES.filter(c => c !== "voc");
  const tab = ps => `<div class="scroll"><table class="para gt"><thead><tr><th></th>${ps.map(p => `<th colspan="3">${tx(T[p])}</th>`).join("")}</tr><tr><th></th>${ps.map(() => g.map(x => `<th>${x}</th>`).join("")).join("")}</tr></thead><tbody>${
    cs.map((c,i) => `<tr><td class="k">${caseName(c)}</td>${ps.map(p => m[p].map(col => `<td>${cell("*"+col[i]+"*")}</td>`).join("")).join("")}</tr>`).join("")}</tbody></table></div>`;
  /* leiho estuan, singularra eta plurala banatuta / en ventana estrecha, singular y plural por separado */
  return parts.length < 2 ? tab(parts) : `<div class="gt1">${tab(parts)}</div><div class="gt2">${parts.map(p => tab([p])).join("")}</div>`;
}
const gtHead = m => `<div class="paradigm c-butter vhd"><div class="ph"><b><i lang="la">${m.la}</i></b><span>${qt(tx(m.m))}</span></div></div>`;
CX.gtAll = u => [...new Set(L.gt[u].map(m => m.g))].map((g,i) => `<details class="vall"${i ? "" : " open"}><summary>${tx(L.gt.G[g])}</summary>${L.gt[u].filter(m => m.g === g).map(m => gtHead(m) + gtable(m)).join("")}</details>`).join("");
CX.gtPick = u => `<div class="pick" role="group" aria-label="${esc(tx(L.gt.pick))}">${L.gt[u].map((m,i) => `<button type="button" class="c-butter" data-gt="${u}:${i}" aria-pressed="${GTS[u] === i}"><i lang="la">${m.la.split(",")[0]}</i></button>`).join("")}</div><div id="gt" class="vgt" aria-live="polite">${gtOut(u)}</div>`;
function gtOut(u){ const m = L.gt[u][GTS[u]]; return gtHead(m) + gtable(m); }
/* latinetik euskarara: hitz-zerrenda / lista de palabras vascas */
const EHF = {bank:"eh", law:"ini", q:""};
const ehRows = () => { const q = norm(EHF.q.trim());
  return L[EHF.bank].words.filter(w => q ? norm([w.la, w.eu, w.m.eu, tx(w.m), w.cs].join(" ")).includes(q) : EHF.law === "*" || w.st.some(s => s.k === EHF.law)); };
function ehOut(){
  const E = L[EHF.bank], wl = E.wl || "eu", rows = ehRows();
  const mark = s => S.lang === "ar" ? `<bdi dir="ltr">${s}</bdi>` : s;
  const lat = A => `<div class="lat">${A.join("")}</div>`, fold = A => E.ui.rest && A.length > 8 ? `${lat(A.slice(0,6))}<details class="vall"><summary>${tx(E.ui.rest)} <bdi>(${A.length-6})</bdi></summary>${lat(A.slice(6))}</details>` : lat(A);
  return `<p class="count">${rows.length} ${tx(E.ui.n)}</p>` + (rows.length ? fold(rows.map(w => {
    const g = tx(w.m), cs = w.cs && !(S.lang === "es" && w.cs === g) ? w.cs : "";
    return `<article class="lt eh"><h3><span lang="la">${esc(w.la)}</span> → <b lang="${wl}">${esc(w.eu)}</b></h3>
      ${g ? `<div class="lit">${qt(esc(g))}</div>` : ""}
      <ul>${w.st.map(s => `<li${s.k === EHF.law && !EHF.q ? ' class="on"' : ""}>${mark(`<i lang="la">${esc(s.a)}</i>${s.op ? ` ${s.op === "=" ? "=" : "→"} <b>${esc(s.b)}</b>` : ""}`)} · <span>${md(E.law[s.k])}</span></li>`).join("")}</ul>
      ${cs ? `<p class="use">${tx(E.ui.cs)}${kl()} <bdi lang="es">${esc(cs)}</bdi></p>` : ""}${w.q ? `<p class="use">(?) ${tx(E.ui.q)}</p>` : ""}</article>`; })) : `<p class="empty">${tx(E.ui.none)}</p>`);
}
const ehBank = (bank, first) => { const E = L[bank]; if(EHF.bank !== bank){ EHF.bank = bank; EHF.law = first; } EHF.q = "";
  const plain = s => esc(tx(s).replace(/\*/g, ""));
  return `<div class="tools"><select id="ehLaw" aria-label="${esc(tx(E.ui.pick))}"><option value="*"${EHF.law === "*" ? " selected" : ""}>${tx(E.ui.all)}</option>${Object.keys(E.law).map(k => `<option value="${k}"${EHF.law === k ? " selected" : ""}>${plain(E.law[k])}</option>`).join("")}</select>
    <input id="ehFind" type="search" placeholder="${esc(tx(E.ui.find))}" aria-label="${esc(tx(E.ui.find))}" autocomplete="off"></div><div id="ehList" aria-live="polite">${ehOut()}</div>`; };
CX.eh = () => ehBank("eh", "ini");
CX.gz = () => ehBank("gz", "o");
/* prozesu fonetikoak: azalpen-txartelak eta urratsen katea */
const pzChain = ch => `<ol class="chain" dir="ltr">${ch.map(([f,k]) => `<li><i lang="la">${esc(f)}</i><small dir="auto">${k ? md(L.proz.by[k].n) : tx(L.proz.ui.start)}</small></li>`).join("")}</ol>`;
const pzRule = r => typeof r === "string" ? `<bdi dir="ltr">${esc(r)}</bdi>` : md(r);
CX.proz = () => { const Z = L.proz, u = Z.ui, d = (k,p) => `<p><b>${tx(u[k])}.</b> ${md(p[k])}</p>`;
  return Z.groups.map((g,i) => `<h3>${md(g.h)}</h3>${g.it.map((p,j) => `<details class="vall exd proz" id="pz-${p.k}"${i || j ? "" : " open"}><summary><span class="pzn">${md(p.n)}</span> <span class="rule">${pzRule(p.r)}</span></summary>
    ${d("what",p)}${d("why",p)}<p><b>${tx(u.step)}</b></p>${pzChain(p.ch)}
    <p><b>${tx(u.ex)}.</b> ${md(p.ex)}</p>${d("ojo",p)}${d("cmp",p)}${p.law.map(k => `<p class="use"><a href="#bilakaera" data-gzlaw="${k}">${tx(u.list)}${kl()} ${md(L.gz.law[k])}</a></p>`).join("")}</details>`).join("")}`).join(""); };
/* hainbat prozesu hitz berean: urratsak azalpenarekin; {…} = aldatutakoa */
const pzForm = f => esc(f).replace(/\{(.+?)\}/g, '<b class="hl">$1</b>');
const pzLi = ([f,k,e]) => { const Z = L.proz; return `<li><div class="pzf" dir="ltr" lang="la">${pzForm(f)}</div><div>${Z.by[k] ? `<button type="button" class="plink" data-pz="${k}" title="${esc(tx(Z.ui.open))}">${md(Z.by[k].n)}</button>` : `<b>${md(Z.extra[k])}</b>`}<p>${md(e)}</p></div></li>`; };
const pzOpen = k => { const d = document.getElementById("pz-"+k); if(!d) return; for(let p = d; p; p = p.parentElement.closest("details")) p.open = true; const s = d.querySelector("summary"); s.focus({preventScroll:true}); s.scrollIntoView({block:"center"}); };
let PZGO = "";
/* bilakaera-tailerra: ikasleak urrats bakoitza idazten du */
let TL = {};
const tlSt = i => TL[i] ??= {n:S.r["tl-"+i] ? L.tl.all[i].st.length : 0, ph:"", h:0, msg:"", cls:"", val:""};
const tlName = k => (L.proz.by[k]?.n) || L.proz.extra[k];
function tlCard(i){
  const w = L.tl.all[i], u = L.tl.ui, s = tlSt(i), N = w.st.length, done = s.n >= N, cur = w.st[s.n];
  let body = "";
  if(done) body = `<div class="fb ok" role="status"><b>${tx(u.done)}</b> · ${qt(tx(w.m))}</div><p><b>${tx(u.learn)}.</b> ${md(w.key)}</p>
    <details><summary>${tx(u.think)}</summary><p><b>${tx(u.pat)}${kl()}</b> ${w.p ? `<bdi lang="es">${esc(w.p)}</bdi>` : tx(u.none)}<br><b>${tx(u.cul)}${kl()}</b> ${w.c ? `<bdi lang="es">${esc(w.c)}</bdi>` : tx(u.none)}</p></details>
    <button type="button" class="reset" data-tla="${i}:again">${tx(u.again)}</button>`;
  else if(s.ph === "name"){
    const k = cur[1], o = [...L.tl.near[k]]; o.splice((i + s.n) % 3, 0, k);
    body = `<p class="pzf" dir="ltr" lang="la">${pzForm(cur[0])}</p><p><b>${tx(u.name)}</b></p><div class="opts">${o.map(x => `<button type="button" data-tla="${i}:name:${x}">${md(tlName(x))}</button>`).join("")}</div><div class="fb ${s.cls}" role="status">${s.msg}</div>`;
  }else{
    const label = tx(u.step).replace("{i}", s.n+1).replace("{n}", N);
    body = `<form class="tlf" data-tl="${i}"><label for="tli-${i}"><b>${label}.</b> ${w.named ? md(tlName(cur[1])) : tx(u.write)}</label>
      <div class="tlr"><input id="tli-${i}" type="text" lang="la" dir="ltr" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="30" value="${esc(s.val)}" aria-describedby="tlm-${i}"><button type="submit" class="btn">${tx(u.check)}</button><button type="button" class="btn alt" data-tla="${i}:hint">${tx(s.h >= (w.named ? 1 : 2) ? u.show : u.hint)}</button></div></form>
      <div class="fb ${s.cls}" id="tlm-${i}" role="status">${s.msg}</div>`;
  }
  return `<div class="ex tl" id="tl-${i}"><div class="s nl"><bdi dir="ltr"><i lang="la">${w.la}</i> → ${done ? `<b lang="es">${w.es}</b>` : "?"}</bdi></div>${s.n ? `<ol class="pzsteps">${w.st.slice(0, s.n).map(pzLi).join("")}</ol>` : ""}${body}</div>`;
}
function tlDraw(i, focus = true){
  const y = document.getElementById("tl-"+i); y.outerHTML = tlCard(i);
  const el = document.querySelector(`#tl-${i} input, #tl-${i} .opts button, #tl-${i} details summary`);
  if(focus && el) el.focus({preventScroll:true});
  document.getElementById("m-tl").outerHTML = meter("tl", L.tl.all.length); main.querySelectorAll("[data-exn]").forEach(n => n.textContent = exCount(n.dataset.exn));
}
function tlNext(i){
  const s = tlSt(i), w = L.tl.all[i];
  Object.assign(s, {n:s.n+1, ph:"", h:0, msg:"", cls:"", val:""});
  if(s.n >= w.st.length){ S.r["tl-"+i] = 1; prMark("tl-"+i, 1); save(); }
}
function tlTry(i, val){
  const s = tlSt(i), w = L.tl.all[i], u = L.tl.ui, K = L.tl.key, v = K(val), F = w.st.map(x => K(x[0])), at = F.indexOf(v);
  const say = m => Object.assign(s, {msg:m, cls:"no", val});
  if(!v) say(tx(u.empty));
  else if(v === F[s.n]){ if(!w.named && L.tl.near[w.st[s.n][1]]) Object.assign(s, {ph:"name", msg:"", cls:""}); else tlNext(i); }
  else if(v === (s.n ? F[s.n-1] : K(w.la))) say(tx(u.same));
  else if(at === F.length-1) say(tx(u.end));
  else if(at > s.n) say(tx(u.ahead));
  else if(w.alt.some(a => K(a) === v)) say(tx(u.alt));
  else{ say(`${tx(u.no)} `); tlHint(i, true); }
  tlDraw(i);
}
function tlHint(i, soft){
  const s = tlSt(i), w = L.tl.all[i], u = L.tl.ui, [f,k,e] = w.st[s.n], max = w.named ? 1 : 2, pre = soft ? tx(u.no)+" " : "";
  if(!soft && s.h >= max){ tlNext(i); return; }
  if(!soft || !s.h) s.h++;
  const rule = L.proz.by[k] ? ` <span class="rule">${pzRule(L.proz.by[k].r)}</span>` : "";
  s.cls = "no";
  s.msg = pre + (s.h >= max ? `<b>${t("hint")}${kl()}</b> ${md(e)}` : `<b>${tx(u.find)}${kl()}</b> ${md(tlName(k))}${rule}`);
}
CX.tlEx = () => pzChain([["lupum",""],["lupu","m"],["lubu","son"],["lobu","ti"],["lobo","uo"]]);
CX.tl = () => { let i = 0; return meter("tl", L.tl.all.length) + tolP() + L.tl.levels.map((g,n) => { const i0 = i; return tolBox("tlv"+n, tx(g.h), `<p>${md(g.p)}</p>${g.it.map(() => tlCard(i++)).join("")}`, "h3", g.it.map((_,j) => "tl-"+(i0+j))); }).join(""); };
CX.urrats = () => { const Z = L.proz, u = Z.ui; let n = 0;
  return Z.words.map(g => `<h3>${md(g.h)}</h3><p>${md(g.p)}</p>${g.it.map(w => `<details class="vall exd proz"${n++ ? "" : " open"}><summary><bdi dir="ltr"><i lang="la">${w.la}</i> → ${w.es}</bdi> <span class="rule">${qt(tx(w.m))} · ${w.st.length} ${tx(u.st)}</span></summary>
    <ol class="pzsteps">${w.st.map(pzLi).join("")}</ol>
    <p><b>${tx(u.key)}.</b> ${md(w.key)}</p>${w.cu ? `<p class="use">${tx(u.cu)}${kl()} <bdi lang="es">${esc(w.cu)}</bdi></p>` : ""}</details>`).join("")}`).join(""); };
/* literatura: pasarteak / pasajes (latina, testuingurua, itzulpen propioa) */
const pasList = A => `<div class="lat pas">${A.map((p,j) => `${A.length > 2 ? `<details class="vall exd psd" data-tol="ps-${j}"${!j || TOL.has("ps-"+j) ? " open" : ""}><summary><span class="pst2"><h3>${md(p.h)}</h3><span class="use">${md(p.v)}</span></span></summary>` : `<article class="lt eh"><h3>${md(p.h)}</h3><p class="use">${md(p.v)}</p>`}<p class="lv" lang="la" dir="ltr">${p.la.map(esc).join("<br>")}</p><details><summary>${tx(L.lit.trT)}</summary><p>${md(p.tr)}</p></details><p>${md(p.c)}</p>${A.length > 2 ? "</details>" : "</article>"}`).join("")}</div>`;
CX.mil = () => pasList(L.mil);
CX.poe = () => pasList(L.poe);
CX.fer = () => pasList(L.fer);
CX.fed = () => pasList(L.fed);
CX.epf = () => pasList(L.epf);
CX.epb = () => pasList(L.epb);
CX.epm = () => pasList(L.epm);
CX.nvf = () => pasList(L.nvf);
CX.nvp = () => pasList(L.nvp);
CX.nva = () => pasList(L.nva);
CX.stf = () => pasList(L.stf);
CX.sth = () => pasList(L.sth);
CX.stj = () => pasList(L.stj);
CX.elf = () => pasList(L.elf);
CX.elt = () => pasList(L.elt);
CX.elo = () => pasList(L.elo);
CX.pro = () => pasList(L.pro);
CX.ema = () => pasList(L.ema);
/* zenbakiak eta egutegia: bihurgailuak / conversores de números y de fechas (data/egutegia.js) */
CX.egp = () => pasList(L.eg.pas);
const EG = {n:"", d:0, m:0, y:0};
const egP = (x, y) => `${String(x).padStart(2,"0")}/${String(y).padStart(2,"0")}`;
function egNum(){
  const E = L.eg, q = EG.n.trim().toUpperCase().replace(/U/g,"V").replace(/[\s·.]/g,""); if(!q) return "";
  const n = /^\d+$/.test(q) ? +q : E.arab(q);
  if(n > 3999) return `<p>${tx(E.nR)}</p>`;
  if(!n) return `<p>${tx(E.nE)}</p>`;
  const r = E.rom(n), p = E.parts(n);
  return `<p class="egr"><bdi dir="ltr">${n} = <b lang="la">${r}</b></bdi></p>${/^\d/.test(q) || q === r ? "" : `<p>${tx(E.nS)}${kl()} <b lang="la"><bdi>${r}</bdi></b></p>`}
    <p class="egs" dir="ltr">${p.map(([s,v]) => `<span><b lang="la">${s}</b><small>${v}</small></span>`).join("<i>+</i>")}</p>`;
}
CX.egn = () => `<div class="egb"><label for="egN"><b>${tx(L.eg.nL)}</b></label><input id="egN" type="text" dir="ltr" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="18" value="${esc(EG.n)}"><div id="egNo" aria-live="polite">${egNum()}</div></div>`;
function egDat(){
  const E = L.eg, {d,m,y} = EG;
  if(!(y >= 1600 && y <= 2999)) return `<p>${tx(E.yr)}</p>`;
  if(!(d >= 1 && d <= E.len(m,y))) return `<p>${tx(E.no)}</p>`;
  const R = E.dat(d,m,y), mi = L.eg.MN[S.lang], ref = `<i lang="la"><bdi>${R.ref[2]}</bdi></i> (<bdi>${tx(E.fd(R.ref[0], R.ref[1]))}</bdi>)`;
  const why = R.k === "fix" ? [tx(E.fix)] : [`${tx(E.next)}${kl()} ${ref}.`, ...(R.k === "bis" ? [md(E.bis)] : R.k === "pri" ? [md(E.pri)] : [`${tx(E.cnt)}${kl()} <b><bdi>${R.n}</bdi></b>.`])];
  return `<p class="egr" lang="la" dir="ltr"><b>${E.WD[new Date(Date.UTC(y, m-1, d)).getUTCDay()]}, ${R.la}<br>anno ${E.rom(y)}</b></p>
    <p>${tx(E.ab)}${kl()} <b lang="la"><bdi>${R.ab}</bdi></b></p><ul>${why.map(x => `<li>${x}</li>`).join("")}<li>${tx(E.auc)}${kl()} <bdi>${y} + 753 = ${y+753}</bdi> (<bdi lang="la">${E.rom(y+753)}</bdi>).</li></ul>`;
}
CX.egd = () => { const E = L.eg; if(!EG.d){ const n = new Date(); EG.d = n.getDate(); EG.m = n.getMonth()+1; EG.y = n.getFullYear(); }
  return `<div class="egb"><p>${tx(E.dP)}</p><div class="egf"><label>${tx(E.d)}<input id="egD" type="number" inputmode="numeric" min="1" max="31" value="${EG.d}"></label><label>${tx(E.m)}<select id="egM">${E.MN[S.lang].map((x,i) => `<option value="${i+1}"${EG.m === i+1 ? " selected" : ""}>${x}</option>`).join("")}</select></label><label>${tx(E.y)}<input id="egY" type="number" inputmode="numeric" min="1600" max="2999" value="${EG.y}"></label></div><div id="egDo" aria-live="polite">${egDat()}</div></div>`; };
function egInput(el){
  if(el.id === "egN"){ EG.n = el.value; document.getElementById("egNo").innerHTML = egNum(); }
  else{ EG[{egD:"d", egM:"m", egY:"y"}[el.id]] = +el.value || 0; document.getElementById("egDo").innerHTML = egDat(); }
}
/* hitzen eraketa: zatiak eta familiak / piezas y familias */
CX.hkp = () => `<div class="hkp">${L.hkp.map(k => `<div><p class="hkw" lang="la" dir="ltr">${k.w.map(([x,c]) => `<span class="${c}"><b>${x}</b><small>${tx(L.hkL[c])}</small></span>`).join("")}</p><p>${md(k.m)}</p></div>`).join("")}</div>`;
CX.hkf = () => L.hkf.map((g,i) => `<details class="vall"${i ? "" : " open"}><summary><i lang="la"><bdi>${g.la}</bdi></i> ${qt(tx(g.m))}</summary>${utable({head:[L.hkL.w, L.hkL.p, L.hkL.m, L.hkL.t], rows:g.it.map(([w,p,m,d]) => ["**<bdi lang=\"la\">"+w+"</bdi>**", "*"+p+"*", SPLIT(m), `<bdi>${d.replace(/(es|fr|eu) /g, '<small class="hkl">$1</small> ')}</bdi>`])})}</details>`).join("");
CX.gab = () => `<div class="gab" dir="ltr">${L.gab.map(([A,a,t,n]) => `<div><b lang="el">${A} ${a.replace(",", "/")}</b><span>${t}</span><small>${n}</small></div>`).join("")}</div>`;
CX.hkg = () => `<div class="hkp">${L.hkg.map(k => `<div><p class="hkw" dir="ltr">${k.w.map(([x,c,t]) => `<span class="${c}"><b lang="el">${x}</b><small>${t}</small></span>`).join("")}</p><p>${md(k.m)}</p></div>`).join("")}</div>`;
CX.hkr = () => L.hkr.map((g,i) => `<details class="vall"${i ? "" : " open"}><summary>${tx(g.t)}</summary>${utable({head:L.hkrL, rows:g.it.map(([k,t,m,d]) => [`<bdi dir="ltr"><b lang="el">${k}</b> *${t}*</bdi>`, SPLIT(m), `<bdi dir="ltr">${d.replace(/(^| · )(es|fr|eu) /g, '$1<small class="hkl">$2</small> ')}</bdi>`])})}</details>`).join("");
/* historia: pasarteak, denbora-lerroa eta mapa eskematikoak / pasajes, línea del tiempo y mapas esquemáticos */
CX.hsp = () => pasList(L.hsp);
CX.ebp = () => pasList(L.ebp);
CX.arp = () => pasList(L.arp);
CX.gip = () => pasList(L.gip);
CX.zup = () => pasList(L.zup);
CX.cur = () => `<ol class="cur">${L.cur.map((c,i) => `<li style="--s:${i}"><b><i lang="la">${c.la}</i> <span>${tx(c.n)}</span></b><p>${tx(c.d)}</p><small>${tx(L.curL.y).replace("#", c.y)} · ${tx(L.curL.k).replace("#", c.k)}</small></li>`).join("")}</ol>`;
CX.aro = () => `<div class="aro">${L.aro.map(a => `<div style="flex-grow:${a.y};background:${a.c}"><b>${tx(a.n)}</b><span>${tx(a.d)}</span></div>`).join("")}</div>`;
const htDate = (y, ad) => { const c = /^[IVX-]+$/.test(y), two = y.includes("-"), l = S.lang;
  if(ad && +y > 999) return `<bdi>${y}</bdi>`;
  if(!c) return l === "eu" ? `K.${ad ? "o" : "a"}. ${y}` : l === "es" ? `${y} ${ad ? "d" : "a"}. C.` : l === "fr" ? `${y} ${ad ? "apr" : "av"}. J.-C.` : `<bdi>${y}</bdi> ${ad ? "م" : "ق.م."}`;
  return l === "eu" ? `${y}. mende${two ? "ak" : "a"}` : l === "es" ? `siglo${two ? "s" : ""} ${y}` : l === "fr" ? `${y.split("-").map(x => x + (x === "I" ? "ᵉʳ" : "ᵉ")).join("-")} s.` : `${two ? "القرنان" : "القرن"} <bdi>${y}</bdi> م`; };
CX.htl = id => `<ol class="htl">${L.htl[id].map(([y,ad,x]) => `<li${ad ? ' class="ad"' : ""}><b>${htDate(y,ad)}</b><span>${md(SPLIT(x))}</span></li>`).join("")}</ol>${krLink()}`;
const HMK = {hispania:"hs", euskalerroma:"eb"};
function hmapSvg(k, mute){
  const M = L.hmap[k], [x0,y0,x1,y1] = M.box, W = 420, q = Math.cos((y0+y1)/2*Math.PI/180), z = W/((x1-x0)*q), H = Math.round((y1-y0)*z);
  const P = (a, b) => [((a-x0)*q*z).toFixed(1), ((y1-b)*z).toFixed(1)], D = (A, c = "") => "M" + A.map(p => P(...p).join(" ")).join("L") + c;
  const T = (s, x, y, c, r = "") => `<text class="${c}" x="${x}" y="${y}" text-anchor="middle"${r}>${s}</text>`;
  return `<svg class="hmap" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(tx(M.alt))}"><rect class="sea" width="${W}" height="${H}"/>
    <path class="land" d="${M.land.map(a => D(a,"Z")).join("")}"/>${M.eh ? `<clipPath id="ehc${k}${mute ? "m" : ""}"><path d="${M.land.map(a => D(a,"Z")).join("")}"/></clipPath><g clip-path="url(#ehc${k}${mute ? "m" : ""})"><path class="eho" d="${M.eh.map(a => D(a,"Z")).join("")}"/><path class="ehf" d="${M.eh.map(a => D(a,"Z")).join("")}"/></g>${M.ehn.map(([n,a,b]) => T(n, ...P(a,b), "ehn")).join("")}` : ""}${M.bor.map(a => `<path class="bor" d="${D(a)}"/>`).join("")}
    ${M.riv.map(([n,a]) => `<path class="riv" d="${D(a)}"/>`).join("")}${M.road ? `<path class="road" d="${D(M.road)}"/>` : ""}
    ${(M.rn || []).map(([n,a,b]) => T(tx(n), ...P(a,b), "rn")).join("")}
    ${M.tag.map(([n,a,b],i) => { const [x,y] = P(a,b), e = typeof n === "string"; return mute && !e ? `<circle class="lt0" cx="${x}" cy="${y}" r="13"/>` + T("ABCDEF"[i], x, +y+5.5, "let") : T(e ? n : tx(n), x, y, e ? "prov" : "trib"); }).join("")}
    ${M.pin.map(([,,a,b],i) => { const [x,y] = P(a,b); return `<circle class="pin" cx="${x}" cy="${y}" r="9"/>` + T(i+1, x, +y+4.3, "num"); }).join("")}</svg>`;
}
const HMT = {e:O("<b>Gaurko Euskal Herria</b> (mugak: © OpenStreetMap).","<b>Euskal Herria actual</b> (límites: © OpenStreetMap).","<b>Pays basque actuel</b> (limites : © OpenStreetMap).","<b>بلاد الباسك اليوم</b> (الحدود: OpenStreetMap ©)."),
  n:O("Mapa eskematikoa: kokapenak eta mugak gutxi gorabeherakoak dira.","Mapa esquemático: las posiciones y los límites son aproximados.","Carte schématique : les positions et les limites sont approximatives.","خريطة تخطيطية: المواقع والحدود تقريبية."),
  r:O("Marra etena: *Asturica – Burdigala* galtzada.","Línea discontinua: la calzada *Asturica – Burdigala*.","Ligne pointillée : la voie *Asturica – Burdigala*.","الخطّ المتقطّع: طريق *Asturica – Burdigala*.")};
CX.hmap = id => { const k = HMK[id], M = L.hmap[k];
  return figr(`<figure class="hfig">${hmapSvg(k)}<figcaption>${M.eh ? `<span class="ehk"></span>${tx(HMT.e)} ` : ""}${tx(HMT.n)}${M.road ? " " + md(HMT.r) : ""}</figcaption></figure>`, `<ol class="hleg">${M.pin.map(([la,now],i) => `<li><b>${i+1}</b><span><i lang="la">${la}</i><small><bdi>${now}</bdi></small></span></li>`).join("")}</ol>`); };
/* domus: oinplanoa / plano */
function domSvg(mute){
  const D = L.dom, f = L.fig.dm();
  return `<svg class="hmap dom art" viewBox="${f.vb}" role="img" aria-label="${esc(tx(D.alt))}">${f.body}
    ${D.r.map(([n,x,y],i) => `<circle class="pin" cx="${x}" cy="${mute ? y : y-9}" r="10"/><text class="num" x="${x}" y="${(mute ? y : y-9)+4.3}" text-anchor="middle">${i+1}</text>${mute ? "" : `<text class="rl" x="${x}" y="${y+14}" text-anchor="middle">${n}</text>`}`).join("")}
    <text class="sl on" x="210" y="491" text-anchor="middle">${tx(D.k)}</text></svg>`;
}
CX.dom = () => figr(`<figure class="hfig">${domSvg()}<figcaption>${tx(L.dom.cap)}</figcaption></figure>`, `<ol class="hleg">${L.dom.r.map(([n,,,m],i) => `<li><b>${i+1}</b><span><i lang="la">${n}</i><small>${tx(SPLIT(m))}</small></span></li>`).join("")}</ol>`);
CX.vip = () => pasList(L.vip);
/* theatrum eta circus: oinplanoak / planos */
const planPins = D => D.r.map(([,x,y],i) => `<circle class="pin" cx="${x}" cy="${y}" r="10"/><text class="num" x="${x}" y="${y+4.3}" text-anchor="middle">${i+1}</text>`).join("");
/* argazkiz egindako laminak: bisorea eta obren izenak, azalpenean bakarrik / láminas con fotos: visor y nombres solo en la explicación */
const figB = (f,cap) => cap ? f.body : f.body.replace(/ data-big="[^"]*"/g, "");
const figArg = k => { const a = L.fig[k].arg; return a ? ` <span class="lamk">${a.map(x => `<button type="button" class="lnk" data-big="${x}">${esc(tx(L.argazki[x].o))}</button>`).join("")}</span>` : ""; };
/* irudia eta zenbakien azalpena elkarren ondoan, irudia altua bada / figura alta: la leyenda va al lado */
const figr = (f,l) => { const m = f.match(/viewBox="\S+ \S+ (\S+) (\S+)"/); return `<div class="figr${m && m[1]/m[2] < 1.8 ? " alb" : ""}">${f}${l}</div>`; };
const planLeg = D => `<ol class="hleg">${D.r.map(([n,,,m],i) => `<li><b>${i+1}</b><span><i lang="la">${n}</i><small>${md(SPLIT(m))}</small></span></li>`).join("")}</ol>`;
const planFig = (D,k,cap,x = "") => { const f = L.fig[k](); return `<figure class="hfig"><svg class="hmap dom art" viewBox="${f.vb}" role="img" aria-label="${esc(tx(D.alt))}">${figB(f,cap)}${x}${planPins(D)}</svg>${cap ? `<figcaption>${md(D.cap)}${figArg(k)}</figcaption>` : ""}</figure>`; };
const thFig = cap => planFig(L.thp, "th", cap), ciFig = cap => planFig(L.crp, "cr", cap), lgFig = cap => planFig(L.lgp, "lg", cap), rgFig = cap => planFig(L.rgp, "rg", cap);
const foFig = cap => planFig(L.fop, "fo", cap, '<text class="sl" transform="translate(16 119) rotate(-90)" text-anchor="middle">CAPITOLIUM</text><text class="sl" x="362" y="226" text-anchor="middle">PALATIUM</text>');
CX.lgp = () => figr(lgFig(1), planLeg(L.lgp));
CX.lgt = () => pasList(L.lgt);
CX.rgp = () => figr(rgFig(1), planLeg(L.rgp));
CX.rgt = () => pasList(L.rgt);
CX.fop = () => figr(foFig(1), planLeg(L.fop));
CX.lip = () => pasList(L.lip);
CX.fot = () => pasList(L.fot);
CX.thp = () => figr(thFig(1), planLeg(L.thp));
CX.crp = () => figr(ciFig(1), planLeg(L.crp));
CX.ikp = () => pasList(L.ikp);
/* Arteko irudiak: js/artea.js; zenbakiak eta legendak, data/*.js */
const AF = {ak_eg:"eg",ak_ci:"ci",ak_mu:"mu",ak_or:"or",ak_co:"co",ak_tp:"tp",ak_pn:"pn",ak_pf:"pf",ak_ga:"ga",ak_aq:"aq",ek_tp:"et",ek_pp:"pp",ek_bt:"bt",ek_ap:"ap",ek_pr:"pr",ek_cv:"cv",pm_st:"st",pm_fr:"fr",pm_fy:"fy",pm_mo:"mo",pm_pl:"pl",pm_cc:"cc"};
const artD = k => { const [a,b] = k.split("_"); return L[a][b]; };
const artFig = (k,cap) => { const D = artD(k), f = L.fig[AF[k]](); return `<figure class="hfig"><svg class="hmap dom art" viewBox="${f.vb}" role="img" aria-label="${esc(tx(D.alt))}">${figB(f,cap)}${D.k ? `<text class="sl" x="106" y="4" text-anchor="middle">${tx(D.k)}</text><text class="sl" x="322" y="4" text-anchor="middle">${tx(D.k2)}</text>` : ""}${D.t ? `<text class="sl" x="220" y="2" text-anchor="middle">${tx(D.t)}</text><text class="sl" x="220" y="305" text-anchor="middle">${tx(D.t2)}</text>` : ""}${planPins(D)}</svg>${cap ? `<figcaption>${md(D.cap)}${figArg(AF[k])}</figcaption>` : ""}</figure>`; };
for(const k in AF) CX[k] = () => (artD(k).r.length ? figr(artFig(k,1), planLeg(artD(k))) : artFig(k,1)) + (k === "ak_pn" ? artFig("ak_pf",1) : "");
CX.ak_txt = () => pasList(L.ak.txt);
CX.ek_txt = () => pasList(L.ek.txt);
CX.pm_txt = () => pasList(L.pm.txt);
const hmMute = k => AF[k] ? artFig(k) : k === "rg" ? rgFig() : k === "lg" ? lgFig() : k === "fo" ? foFig() : k === "th" ? thFig() : k === "ci" ? ciFig() : k === "dm" ? `<figure class="hfig">${domSvg(1)}</figure>` : `<figure class="hfig">${hmapSvg(k, 1)}${L.hmap[k].eh ? `<figcaption><span class="ehk"></span>${tx(HMT.e)}</figcaption>` : ""}</figure>`;
/* mapa edo plano mutua behar duten ariketak / ejercicios que necesitan el mapa o plano mudo */
const HQ = {lg1:"lg", rg1:"rg", fo1:"fo", ik1:"th", ik2:"ci", ak1:"ak_or", ak2:"ak_eg", ak9:"ak_aq", ek1:"ek_tp", ek2:"ek_ap", ek9:"ek_bt", ek10:"ek_cv", pm1:"pm_st", pm2:"pm_mo", pm9:"pm_fr", hs2:"hs", vi1:"dm", eb1:"eb"};
for(const e in HQ) CX["hq_"+HQ[e]] = () => hmMute(HQ[e]) + exSet(e);
function conjOut(u){
  const C = L.conj, W = CV[u], v = C.verbs[W.v], P = pron();
  const kind = [v.n ? tx(C.cj[v.n]) : tx(C.irr), v.dep ? tx(C.dep) : ""].filter(Boolean).join(" · ");
  const hd = `<div class="paradigm c-butter vhd"><div class="ph"><b><i lang="la">${v.la}</i></b><span>${kind} · ${qt(tx(v.m))}</span></div></div>`;
  if(W.m === "nf") return hd + utable({head:["", ""], rows:C.nonFinite(v, W.voice).map(([k,f]) => [C.nf[k], "*"+f+"*"])});
  return hd + `<div class="tgrid">${C.TENSES[W.m].map(k => `<div class="paradigm c-sky"><div class="ph"><b>${tx(C.tn[k])}</b></div><table class="para"><tbody>${C.forms(v,k,W.voice).map((f,i) => `<tr><td class="k">${P[i]}</td><td>${cell("*"+f+"*")}</td></tr>`).join("")}</tbody></table></div>`).join("")}</div>`;
}
/* ---------- latinismoak lantzen / práctica de latinismos (#latinpraktika) ---------- */
const LNK = ["ln1","ln2","ln3"], LN = {q:[], s:0};
function lnDeal(){ const A = L.ln.ids.filter(i => !LN.q.includes(i)), q = []; while(q.length < 4) q.push(...A.splice(Math.floor(Math.random()*A.length), 1)); LN.q = q; LN.s = q[0]; }
const lnWords = s => (s.trim().match(/\S+/g) || []).length;
const lnCount = id => { const n = lnWords(S.notes[id] || ""); return `<span class="${n >= 20 && n <= 50 ? "hzok" : ""}">${tx(L.ln.n).replace("{n}", `<bdi>${n}</bdi>`)}</span>`; };
function lnBox(){
  const N = L.ln, w = L.latin[LN.s], e = N.ex[LN.s], id = "lnw" + LN.s;
  return `<p>${tx(N.pick)}</p><div class="pick" role="group" aria-label="${esc(tx(N.pick))}">${LN.q.map(i => `<button type="button" class="c-butter" data-ln="${i}" aria-pressed="${LN.s === i}"><i lang="la">${esc(L.latin[i].la)}</i></button>`).join("")}</div>
    <div class="box q">${md(tx(N.ask).replace("{x}", w.la))}</div>
    <label for="${id}txt"><b>${t("yours")}</b></label><textarea id="${id}txt" data-note="${id}" aria-describedby="lnN">${esc(S.notes[id] || "")}</textarea>
    <p class="note" id="lnN">${lnCount(id)} · ${t("saved")}</p>
    <details><summary>${tx(N.help)}</summary><ul><li><b>${tx(N.lit)}${kl()}</b> ${qt(esc(tx(w.lit)))}</li><li><b>${tx(N.use)}${kl()}</b> ${md(w.use)}</li><li><b>${tx(N.eg)}${kl()}</b> ${esc(tx(e.s)).replace("___", `<i lang="la"><bdi>${esc(e.ok)}</bdi></i>`)}</li></ul><p>${tx(N.own)}</p></details>
    <p>${md(N.crit)}</p><div class="btns"><button type="button" class="btn alt" data-ln="*">${tx(N.four)}</button></div>`;
}
function latinpraktika(){
  const N = L.ln; if(!LN.q.length) lnDeal();
  const cr = `<nav class="crumb" aria-label="${esc(tx(L.web.here))}"><a href="#hasiera">${tx(L.web.home)}</a><span aria-hidden="true">›</span><a href="#latinismoak">${secName("latinismoak")}</a><span aria-hidden="true">›</span><span aria-current="page">${tx(N.title)}</span></nav>`;
  return phead("c-butter", tx(N.title), md(N.lead), cr + prtBar(["e","k"]), ["lvl_dbh","lvl_b1","lvl_b2"], buruU("latinpraktika")) + `
  <section class="band"><div class="wrap doc">${tolP()}${LNK.map((k,j) => tolEx(k, N.h[j], N.d, "h2")).join("")}
    <h2>${tx(N.hW)}</h2><div class="box tip">${md(t("l_b2"))}<p style="margin-top:12px"><b>${t("l_b2m")}${kl()}</b> ${md(t("l_b2x"))}</p></div><div id="lnB">${lnBox()}</div>
    <div class="btns" style="margin-top:24px"><a class="btn alt" href="#latinismoak">${tx(N.dict)}</a>${resetBtn(LNK.join(","))}</div></div></section>`;
}
/* ---------- kronologia (#kronologia) ---------- */
const KR = {f:"", q:[], n:0, msg:"", no:""}, krDate = (y, ad) => typeof y === "string" ? htDate(y, ad) : tx(y);
const krSpan = p => { const [a,b,c,d] = p.y; return b ? (c === d && S.lang !== "eu" && S.lang !== "ar" ? htDate(`${a}-${b}`, d) : `${htDate(a, c)} – ${htDate(b, d)}`) : `${htDate(a, c)} →`; };
const krName = id => L.units[id] || GMETA[id] ? gShort(id) : tx(L.itz.groups[id].name);
function krDeal(){ const A = [...L.kr.K], q = []; while(q.length < 5) q.push(...A.splice(Math.floor(Math.random()*A.length), 1)); Object.assign(KR, {q, n:0, msg:"", no:""}); }
function krBox(){
  const N = L.kr, so = [...KR.q].sort((a,b) => a.y - b.y), done = so.slice(0, KR.n), end = KR.n === 5;
  return `${done.length ? `<ol class="kro">${done.map(k => `<li><b>${N.dt[S.lang](k.y)}</b> ${md(tx(k.n))}</li>`).join("")}</ol>` : ""}
    ${end ? "" : `<div class="opts krb">${KR.q.filter(k => !done.includes(k)).map(k => `<button type="button" data-kro="${k.id}"${KR.no === k.id ? ' class="no"' : ""}>${md(tx(k.n))}</button>`).join("")}</div>`}
    <p class="krm" role="status">${end ? `<b>${tx(N.oFin)}</b>` : KR.msg ? tx(N[KR.msg]) : ""}</p><button type="button" class="${end ? "btn" : "reset"}" data-kro="*">${tx(N.oNew)}</button>`;
}
function kronologia(){
  const N = L.kr, cs = Object.keys(N.c); if(!KR.q.length) krDeal();
  const cr = `<nav class="crumb" aria-label="${esc(tx(L.web.here))}"><a href="#hasiera">${tx(L.web.home)}</a><span aria-hidden="true">›</span><a href="#historia">${secName("historia")}</a><span aria-hidden="true">›</span><span aria-current="page">${tx(N.short)}</span></nav>`;
  const per = p => `<section class="krp"><h2>${tx(p.h)}</h2><p class="krd">${krSpan(p)}</p><p>${md(tx(p.p))}</p>${L.argIrudi(p.arg, "cov", 800, 375)}
    <div class="krg">${cs.map(c => { const E = p.e.filter(e => e.c === c); return E.length ? `<div class="krc k-${c}"><p class="krh ${N.col[c]}">${tx(N.c[c])}</p><ul>${E.map(e => `<li><b>${krDate(e.y, e.ad)}</b><span>${md(tx(e.t))}${e.u ? ` <a href="#${e.u}">${krName(e.u)}</a>` : ""}</span></li>`).join("")}</ul></div>` : ""; }).join("")}</div></section>`;
  return phead("c-mint", tx(N.title), md(N.lead), cr + prtBar(["t","e","k"]), ["lvl_dbh","lvl_b1","lvl_b2"], buru("historia")) + `
  <section class="band"><div class="wrap doc">
    <div class="chips krf" role="group" aria-label="${esc(tx(N.f))}">${["", ...cs].map(c => `<button type="button" data-krf="${c}" aria-pressed="${KR.f === c}">${tx(c ? N.c[c] : N.all)}</button>`).join("")}</div>
    <p class="note">${tx(N.note)}</p>
    <div id="krL" class="kr" data-f="${KR.f}">${N.P.map(per).join("")}</div></div></section>
  <section class="band stone"><div class="wrap doc">
    ${h2first(tx(N.oT))}<p>${tx(N.oD)}</p><div class="ex" id="krB">${krBox()}</div>
    ${tolP()}${N.ari.map(([k,h,d]) => tolEx(k, h, d, "h2")).join("")}
    <div class="btns" style="margin-top:24px"><a class="btn alt" href="#historia">${secName("historia")}</a>${resetBtn("kr1,kr2,kr3")}</div></div></section>`;
}
function krClick(b){
  const x = b.dataset.kro, box = document.getElementById("krB");
  if(x === "*") krDeal();
  else { const so = [...KR.q].sort((a,b) => a.y - b.y), ok = so[KR.n].id === x; KR.no = ok ? "" : x; KR.msg = ok ? "oOk" : "oNo"; if(ok) KR.n++; }
  box.innerHTML = krBox();
  (box.querySelector(KR.no ? `[data-kro="${KR.no}"]` : "[data-kro]")).focus({preventScroll:true});
}
const krLink = () => `<p class="btns"><a class="btn alt" href="#kronologia">${tx(L.kr.go)}</a></p>`;
/* ---------- idatzi formak / escribir las formas (#idatzi) ---------- */
const WR = {k:"n", md:"t", n:0, v:0, vo:"act", tn:"pres", a:0, an:"sg", p:0, pn:"sg", dec:0, d:{}, run:null};
const WRU = {a:"izenondoak", p:"izenordainak"}, wrN = s => norm(s).trim().replace(/\s+/g, " ").replace(/j/g, "i").replace(/v/g, "u");
const wrTxt = s => s.replace(/<[^>]+>/g, "").replace(/\*/g, "");
/* beste aldaera zuzenak / otras variantes correctas */
const WRX = {eis:["iis","is"], eisdem:["iisdem","isdem"], iidem:["idem"], eorundem:["eorumdem"], earundem:["earumdem"], eundem:["eumdem"], eandem:["eamdem"], cornui:["cornu"], vult:["volt"], vultis:["voltis"], mavult:["mavolt"], mavultis:["mavoltis"],
  essem:["forem"], esses:["fores"], esset:["foret"], essent:["forent"], duos:["duo"]};
/* taulako katea → [erroa, amaiera] bikoteak: "para|ris / ‑re", "i(v)|i", "ii (ei)", "parat|us sum" */
function wrForms(raw){
  const o = raw.match(/^(\S+) \((\S+)\)$/); if(o) return [[o[1]],[o[2]]].concat((WRX[o[1]] || []).map(x => [x]));
  const [a,b] = raw.split(" / "), [s,e] = a.split("|"); let R = [[s,e]];
  if(b) R.push([s, b.replace(/^[\u2011-]/, "")]);
  if(s.includes("(v)")) R = R.flatMap(([,x]) => [[s.replace("(v)","v"),x], [s.replace("(v)",""),x]].concat(x.startsWith("is") ? [["",x]] : []));
  const g = e?.match(/^(us|i) (.+)$/); if(g) R.push(...(g[1] === "us" ? ["a","um"] : ["ae","a"]).map(x => [s, x + " " + g[2]]));
  return R.concat((WRX[a.replace("|","")] || []).map(x => [x]));
}
const wrShow = raw => raw.replace("i(v)|", "iv|").replace(/\|(.*)$/, '<span class="end">$1</span>');
const wrPlain = raw => raw.replace("i(v)|", "iv|").replace("|", "").split(" / ")[0].replace(/ \(.*/, "");
/* taula bat: n:3 · v:0:act:pres · a:1:sg · p:2:pl */
function wrT(key){
  const [k,i,x,y] = key.split(":"), D = L.decl, C = L.conj;
  let T;
  if(k === "n"){
    const m = D.models[i];
    T = {la:m.la, m:tx(m.m), sub:`${tx(D.gen[m.g])} · ${dName(m.d)}`, c:DCOL[m.d], lv:["lvl_dbh","lvl_b1"], cols:[tx(D.sg), tx(D.pl)], rows:CASES.map(caseName), g:[m.sg, m.pl]};
    if(/\|ium$/.test(m.pl[3])) T.x = {"1:2":m.sg[3].replace("|", "")};
  }else if(k === "v"){
    const v = C.verbs[i], mo = C.TENSES.ind.includes(y) ? "ind" : "subj";
    T = {la:v.la, m:tx(v.m), sub:[tx(C.tn[y]), tx(C.mood[mo]), tx(L.wr.von[v.dep ? "dep" : x])].join(" · "), c:"c-butter", lv:L.units[x === "pas" ? "pasiboa" : "aditza"].lv, cols:[""], rows:pron(), g:[C.forms(v, y, x)]};
  }else{
    const m = L.gt[WRU[k]][i], cs = m[x][0].length === 6 ? CASES : CASES.filter(c => c !== "voc"), ac = cs.indexOf("acc");
    T = {la:m.la, m:tx(m.m), sub:tx(L.gt[x]), c:"c-mint", lv:L.units[WRU[k]].lv, cols:tx(L.gt.gen).split(","), rows:cs.map(caseName), g:m[x]};
    if(k === "a" && x === "pl" && /\|ium$/.test(m.pl[0][3])) T.x = {["0:"+ac]:m.pl[0][3].replace("|ium","is"), ["1:"+ac]:m.pl[0][3].replace("|ium","is")};
    if(k === "p" && m.la.startsWith("alius") && x === "sg") T.x = {"0:2":"alius", "1:2":"alius", "2:2":"alius"};
  }
  T.k = k; T.key = key; T.cells = [];
  T.rows.forEach((r,ri) => T.cols.forEach((c,ci) => { const raw = T.g[ci][ri], f = wrForms(raw); if(T.x?.[ci+":"+ri]) f.push([T.x[ci+":"+ri]]);
    T.cells.push({raw, f, ok:new Set(f.map(p => wrN(p[0] + (p[1] || "")))), lab:[wrTxt(r), c && (k === "n" ? c : `${tx(D.gen["mfn"[ci]])}, ${tx(L.gt[x])}`).toLowerCase()].filter(Boolean).join(S.lang === "ar" ? "، " : ", ")}); }));
  return T;
}
const wrKeys = k => { const C = L.conj; return k === "n" ? L.decl.models.map((_,i) => "n:"+i)
  : k === "v" ? ["act","pas"].flatMap(x => cVerbs(x === "act" ? "aditza" : "pasiboa").flatMap(([,i]) => C.TENSES.ind.concat(C.TENSES.subj).map(y => `v:${i}:${x}:${y}`)))
  : L.gt[WRU[k]].flatMap((m,i) => ["sg","pl"].filter(n => m[n]).map(n => `${k}:${i}:${n}`)); };
const wrAll = () => ["n","v","a","p"].flatMap(wrKeys), wrDone = key => !!S.r["wr-"+key];
function wrKey(){
  if(WR.k === "n") return "n:"+WR.n;
  if(WR.k === "v"){ const vs = cVerbs(WR.vo === "act" ? "aditza" : "pasiboa").map(x => x[1]); if(!vs.includes(WR.v)) WR.v = vs[0]; return `v:${WR.v}:${WR.vo}:${WR.tn || "pres"}`; }
  const k = WR.k, m = L.gt[WRU[k]][WR[k]]; if(!m[WR[k+"n"]]) WR[k+"n"] = m.sg ? "sg" : "pl";
  return `${k}:${WR[k]}:${WR[k+"n"]}`;
}
/* akatsa non dagoen / dónde está el error */
function wrWhy(T, j, val){
  const c = T.cells[j], w = wrN(val), D = L.wr.d, ot = T.cells.find((x,i) => i !== j && x.ok.has(w));
  if(ot) return md(D.other).replace("{w}", esc(val.trim())).replace("{c}", ot.lab);
  const [s,e] = c.f[0], n = x => wrN(x), pairs = c.f.filter(p => p[1]);
  if(e && / /.test(e) && !w.includes(" ")) return md(D.two);
  if(pairs.some(p => p[0] && w.startsWith(n(p[0])))) return md(D.end);
  if(pairs.some(p => w.endsWith(n(p[1])))) return md(D.stem);
  if(!e) return md(T.k === "v" || T.k === "p" ? D.irr : D.dict);
  return md(D.gen);
}
const wrIn = (id, lab, val = "") => `<input id="${id}" type="text" lang="la" dir="ltr" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="${esc(lab)}" value="${esc(val)}">`;
const wrPick = (lab, a, items) => `<div class="wrp"><span class="note">${tx(lab)}</span><div class="pick" role="group" aria-label="${esc(tx(lab))}">${items.map(([v,h,on,c,d]) => `<button type="button" class="${c || "c-sky"}" data-wr="${a}:${v}" aria-pressed="${on}">${h}${d ? ' <span class="wrd">✓</span>' : ""}</button>`).join("")}</div></div>`;
const wrLa = s => `<i lang="la">${s.split(",")[0]}</i>`;
function wrSel(all){
  const C = L.conj;
  return `<div class="wrp"><label class="note" for="wrTn">${tx(L.wr.tense)}</label><select id="wrTn">${all ? `<option value="">${tx(L.wr.allT)}</option>` : ""}${["ind","subj"].map(m => `<optgroup label="${esc(tx(C.mood[m]))}">${C.TENSES[m].map(k => `<option value="${k}"${WR.tn === k ? " selected" : ""}>${tx(C.tn[k])}${m === "subj" ? ` · ${tx(C.mood.subj)}` : ""}</option>`).join("")}</optgroup>`).join("")}</select></div>`;
}
function wrOut(){
  const W = L.wr, k = WR.k, C = L.conj, tab = WR.md === "t"; if(tab && !WR.tn) WR.tn = "pres";
  const key = wrKey(), dn = x => tab && wrDone(x);
  let P = wrPick(W.kind, "k", ["n","v","a","p"].map(x => [x, tx(W.k[x]), k === x, "c-butter"])) + wrPick(W.mode, "md", ["t","r"].map(x => [x, tx(W.md[x]), WR.md === x, "c-mint"]));
  if(k === "n") P += tab ? wrPick(W.model, "n", L.decl.models.map((m,i) => [i, wrLa(m.la), WR.n === i, DCOL[m.d], dn("n:"+i)]))
    : wrPick(W.dec, "dec", [0,1,2,3,4,5].map(n => [n, n ? `<bdi>${n}.</bdi>` : tx(W.all), WR.dec === n, DCOL[n]]));
  if(k === "v"){
    P += wrPick(W.voice, "vo", ["act","pas"].map(x => [x, tx(W.vo[x]), WR.vo === x])) + wrSel(!tab);
    if(tab) P += wrPick(W.model, "v", cVerbs(WR.vo === "act" ? "aditza" : "pasiboa").map(([v,i]) => [i, wrLa(v.la), WR.v === i, "c-butter", dn(`v:${i}:${WR.vo}:${WR.tn}`)]));
  }
  if(tab && WRU[k]){ const M = L.gt[WRU[k]], m = M[WR[k]];
    P += wrPick(W.model, k, M.map((x,i) => [i, wrLa(x.la), WR[k] === i, "c-mint", ["sg","pl"].filter(n => x[n]).every(n => dn(`${k}:${i}:${n}`))]));
    P += wrPick(W.num, k+"n", ["sg","pl"].filter(n => m[n]).map(n => [n, tx(L.gt[n]), WR[k+"n"] === n, "c-sky", dn(`${k}:${WR[k]}:${n}`)]));
  }
  return `<div class="wrps">${P}</div><div id="wrT">${tab ? wrTable(key) : wrRun()}</div>`;
}
/* laguntza hiru urratsetan / ayuda en tres pasos: erroa · kontuz · amaierak (data/idatzigehi.js) */
function wrTips(T){
  const [k,i,x,y] = T.key.split(":"), H = L.wr.h.k, C = L.conj;
  if(k === "n"){ const m = L.decl.models[i], g3 = m.pl[3].split("|")[1], sfx = m.sg[0].split("|")[1];
    return [m.g === "n" && "neu"].concat(m.d === 1 ? ["d1","da2"] : m.d === 2 ? [sfx === "us" ? "us" : !sfx && "er", "da"] : m.d === 3 ? [!sfx && (m.g === "n" ? "d3n" : "d3"), sfx === "e" ? "mare" : g3, "da2"] : m.d === 4 ? [m.g !== "n" && "d4", "uu"] : ["d5"]).filter(Boolean).map(z => H[z]); }
  if(k === "a"){ const la = L.gt[WRU.a][i].la, a3 = /^(fortis|acer|felix)/.test(la);
    return (/^altior/.test(la) ? ["a3m","cmp"] : a3 ? [/^acer/.test(la) && x === "sg" ? "a3s" : "a3m", "a3"] : ["b3", /^pulcher/.test(la) && x === "sg" && "pul"]).concat(x === "pl" && "neu").filter(Boolean).map(z => H[z]); }
  if(k === "p"){ const w = L.gt[WRU.p][i].la.split(",")[0];
    return (w === "hic" ? [x === "sg" ? "hic" : "hicp"] : w === "idem" ? ["idem"] : w === "duo" ? ["duo"] : w === "tres" ? ["tres"] : [x === "sg" ? "psg" : "ppl", x === "sg" && {is:"is", iste:"ud", ille:"ud", alius:"ud"}[w], w === "alius" && x === "sg" && "ali"]).filter(Boolean).map(z => H[z]); }
  const v = C.verbs[i], w = v.la.split(",")[0], raw = T.cells[2].raw;
  if(/ /.test(raw.split("|")[1] || "")){ const au = j => T.cells[j].raw.split(" ").pop(); return [H.part].map(o => Object.fromEntries(Object.entries(o).map(([l,z]) => [l, z.replace("{x}", [0,1,2].map(au).join(", "))]))); }
  const ae = v.c === "a" || v.c === "e" || w === "eo", vol = /^(volo|nolo|malo)$/.test(w), irr = w === "sum" || w === "possum";
  const z = y === "pres" ? (w === "possum" ? ["pos"] : w === "eo" ? ["eo"] : v.c === "x" ? ["irr"] : w === "fero" ? ["prF"] : v.c === "m" ? ["prI", x === "pas" && "prM"] : [{a:"prA", e:"prE", c:"prC", i:"prI"}[v.c], v.c === "c" && x === "pas" && "prP"])
    : y === "fut" ? [irr ? (w === "possum" ? "pos" : "irr") : ae ? "fu1" : "fu3"] : y === "impf" ? [irr ? (w === "possum" ? "pos" : "irr") : ae ? "im1" : "im3"]
    : y === "spres" ? [vol ? "s3" : irr ? (w === "possum" ? "pos" : "irr") : v.c === "a" ? "s1" : "s2", w === "eo" && "eo"] : y === "simpf" ? ["si"] : [{perf:"pe", futp:"fp", pqp:"pp", sperf:"sp", spqp:"sq"}[y]];
  return z.filter(Boolean).map(q => H[q]);
}
function wrRoot(T){
  const [k,i,x,y] = T.key.split(":"), R = L.wr.h.r, C = L.conj, F = T.cells.map(c => c.raw), st = f => f.includes("|") ? f.split("|")[0] : "", G = T.la.split(",").map(z => z.trim());
  if(k === "n") return [R.n, G[1], st(L.decl.models[i].sg[3])];
  if(k === "a") return /^altior/.test(T.la) ? [R.cmp, "", G[0]] : [R.a, G[1], st(T.g[0][3])];
  if(k === "p") return F.filter(f => !f.includes("|")).length > F.length/2 ? [R.irr] : [R.a, G[1], st(T.g[1][1])];
  const v = C.verbs[i], s = st(F[2]);
  if(!s) return [R.irr];
  if(/ /.test(F[2].split("|")[1])) return [R.part, "", s];
  if(["perf","futp","pqp","sperf","spqp"].includes(y)) return [R.perf, G[3], s.replace("i(v)","iv")];
  const inf = G[2] || "";
  if(y === "simpf") return v.dep ? [R.infd, s + "e", s] : [R.inf, inf, s];
  if(G[0] === "possum" || (y === "spres" && /^(volo|nolo|malo|eo)$/.test(G[0]))) return [R.spec, "", s];
  if(v.c === "m") return [R.m, G[0], s];
  return [R.pres, inf, y === "spres" && v.c === "a" ? v.th : s];
}
function wrHelp(key){
  const T = wrT(key), H = L.wr.h, n = T.cols.length, op = WR.op?.key === key ? WR.op.s : [], [r, x, s] = wrRoot(T), end = T.cells.filter(c => c.raw.includes("|")).length > T.cells.length/2;
  const plp = key.startsWith("p:") && key.endsWith("pl"), e = c => c.raw.includes("|") ? "-" + c.raw.split("|")[1] : plp ? c.raw : "—";   /* ii (ei) ez dago enuntziatuan / no está en el enunciado */
  const B = [`<p>${md(tx(r).replace("{x}", x || "").replace(/\{s\}/g, s || ""))}</p>`, wrTips(T).map(q => `<p>${md(q)}</p>`).join(""),
    end && `<table class="para wre">${T.cols[0] ? `<thead><tr><th></th>${T.cols.map(c => `<th>${c}</th>`).join("")}</tr></thead>` : ""}<tbody>${T.rows.map((q,ri) => `<tr><td class="k">${q}</td>${T.cols.map((_,ci) => `<td><i lang="la"><bdi>${e(T.cells[ri*n+ci])}</bdi></i></td>`).join("")}</tr>`).join("")}</tbody></table>${!plp && T.cells.some(c => !c.raw.includes("|")) ? `<p class="note">${tx(H.e0)}</p>` : ""}`];
  return `<aside class="wrh" aria-labelledby="wrH"><h3 id="wrH">${tx(H.t)}</h3><p class="note">${tx(H.p)}</p>${B.map((b,j) => b ? `<details data-wrh="${key}|${j}"${op.includes(j) ? " open" : ""}><summary><bdi>${j+1}.</bdi> ${tx(H.h[j])}</summary>${b}</details>` : "").join("")}</aside>`;
}
function wrTable(key){
  const T = wrT(key), W = L.wr, d = WR.d[key] ||= {val:[], st:[]}, n = T.cols.length;
  const head = T.cols[0] ? `<thead><tr><th></th>${T.cols.map(c => `<th>${c}</th>`).join("")}</tr></thead>` : "";
  return `${tags(T.lv)}<div class="wrg">${wrHelp(key)}<form class="paradigm ${T.c} wrf" data-wrf="${key}"><div class="ph"><b><i lang="la">${T.la}</i></b><span>${qt(T.m)} · ${T.sub}</span></div>
    <table class="para wrt n${n}">${head}<tbody>${T.rows.map((r,ri) => `<tr><td class="k">${r}</td>${T.cols.map((c,ci) => { const j = ri*n + ci; return `<td data-l="${esc(c)}">${wrIn("wr"+j, T.cells[j].lab, d.val[j])}</td>`; }).join("")}</tr>`).join("")}</tbody></table>
    <div class="wrm" id="wrM" role="status"></div>
    <div class="btns"><button class="btn" type="submit">${tx(W.check)}</button><button class="btn alt" type="button" data-wra="show">${tx(W.show)}</button><button class="reset" type="button" data-wra="again">${tx(W.again)}</button></div></form></div>`;
}
/* laukien egoera margotu / pintar el estado de cada casilla: ok · no · seen */
function wrPaint(){
  const f = main.querySelector("form[data-wrf]"); if(!f) return;
  const T = wrT(f.dataset.wrf), d = WR.d[T.key], W = L.wr, bad = [];
  T.cells.forEach((c,j) => { const el = document.getElementById("wr"+j), st = d.st[j] || "";
    el.parentElement.className = st; el.readOnly = st === "seen"; if(st === "no") el.setAttribute("aria-invalid","true"); else el.removeAttribute("aria-invalid");
    if(st === "no") bad.push(`<li><b>${c.lab}:</b> ${wrWhy(T, j, d.val[j])}</li>`); });
  const ok = T.cells.filter((_,j) => d.st[j] === "ok").length, left = T.cells.filter((_,j) => !(d.val[j] || "").trim()).length, all = ok === T.cells.length;
  f.querySelector('[data-wra="show"]').hidden = !d.chk || all || d.st.includes("seen");
  const num = (s, n, m) => tx(s).replace("{n}", `<bdi>${n}</bdi>`).replace("{m}", `<bdi>${m}</bdi>`);
  document.getElementById("wrM").innerHTML = !d.chk ? "" : all ? `<p class="fb ok"><b>${tx(W.done)}</b></p>` : d.st.includes("seen") ? `<p>${num(W.some, ok, T.cells.length)} ${tx(W.shown)}</p>`
    : left === T.cells.length ? `<p>${tx(W.none)}</p>` : `<p><b>${num(W.some, ok, T.cells.length)}</b>${left ? " " + num(W.left, left) : ""}</p>${bad.length ? `<ul>${bad.join("")}</ul>` : ""}`;
}
function wrCheck(key){
  const T = wrT(key), d = WR.d[key];
  T.cells.forEach((c,j) => { if(d.st[j] === "seen") return; const v = d.val[j] = document.getElementById("wr"+j).value; d.st[j] = !v.trim() ? "" : c.ok.has(wrN(v)) ? "ok" : "no"; });
  d.chk = 1;
  if(T.cells.every((_,j) => d.st[j] === "ok") && !wrDone(key)){ S.r["wr-"+key] = 1; save();
    const b = main.querySelector(`.wrps [data-wr="${WR.k === "v" ? "v:"+WR.v : WR.k === "n" ? "n:"+WR.n : `${WR.k}n:${WR[WR.k+"n"]}`}"]`); if(b && !b.querySelector(".wrd")) b.insertAdjacentHTML("beforeend", ' <span class="wrd">✓</span>'); }
  wrPaint();
}
/* hamar forma, zoriz / diez formas al azar */
function wrDeal(){
  let K = wrKeys(WR.k);
  if(WR.k === "n" && WR.dec) K = K.filter((_,i) => L.decl.models[i].d === WR.dec);
  if(WR.k === "v") K = K.filter(x => { const p = x.split(":"); return p[2] === WR.vo && (!WR.tn || p[3] === WR.tn); });
  const seen = new Set(), q = [];
  for(let g = 0; q.length < 10 && g < 600; g++){
    const key = K[Math.floor(Math.random()*K.length)], T = wrT(key), j = Math.floor(Math.random()*T.cells.length), c = T.cells[j];
    if(seen.has(key+j) || (T.k === "n" && j < 2 && g < 300)) continue;   /* izenen nominatibo singularra enuntziatuan dago / el nominativo ya está en el enunciado */
    seen.add(key+j); q.push({key, j});
  }
  WR.run = {q, i:0, tr:0, miss:[], st:"", msg:"", val:""};
}
function wrRun(){
  const W = L.wr, R = WR.run || (wrDeal(), WR.run), num = (s, n) => tx(s).replace("{n}", `<bdi>${n}</bdi>`).replace(/ 10/, " <bdi>10</bdi>");
  if(R.i >= R.q.length) return `<div class="box wrr" role="status" tabindex="-1" id="wrE"><p class="wrq"><b>${num(W.end, R.q.length - R.miss.length)}</b></p>${R.miss.length ? `<h3>${tx(W.rev)}</h3><ul>${R.miss.map(x => { const T = wrT(x.key), c = T.cells[x.j]; return `<li><i lang="la">${T.la.split(",")[0]}</i> · ${c.lab}${T.k === "v" ? ` · ${T.sub}` : ""}: <b><i lang="la"><bdi>${wrShow(c.raw)}</bdi></i></b></li>`; }).join("")}</ul>` : `<p class="fb ok">${tx(W.perf)}</p>`}<div class="btns"><button type="button" class="btn" data-wra="more">${tx(W.more)}</button></div></div>`;
  const x = R.q[R.i], T = wrT(x.key), c = T.cells[x.j], end = R.st === "ok" || R.st === "seen";
  return `<div class="wrg">${wrHelp(x.key)}<form class="box wrr" data-wrr="1"><p class="note"><bdi>${R.i+1} / ${R.q.length}</bdi></p><p class="wrq"><b><i lang="la">${T.la}</i></b> <span>${qt(T.m)}</span></p><p class="wra">${c.lab}${T.k === "v" ? `<br><span class="note">${T.sub}</span>` : ""}</p>
    <label class="note" for="wrI">${tx(W.your)}</label><div class="tlr"><input id="wrI" type="text" lang="la" dir="ltr" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-describedby="wrM" value="${esc(R.val)}"${end ? " readonly" : ""}><button class="btn" type="submit">${tx(end ? W.next : W.check)}</button></div>
    <div id="wrM" role="status" class="fb ${R.st === "ok" ? "ok" : R.st === "no" ? "no" : ""}">${R.msg}</div>${R.tr && !end ? `<button type="button" class="reset" data-wra="seen">${tx(W.seen)}</button>` : ""}</form></div>`;
}
function wrStep(){
  const R = WR.run, W = L.wr;
  if(R.st === "ok" || R.st === "seen"){ WR.op = null; Object.assign(R, {i:R.i+1, tr:0, st:"", msg:"", val:""}); wrDraw(); (document.getElementById("wrI") || document.getElementById("wrE")).focus(); return; }
  const x = R.q[R.i], T = wrT(x.key), c = T.cells[x.j]; R.val = document.getElementById("wrI").value;
  if(!R.val.trim()) return;
  if(c.ok.has(wrN(R.val))) Object.assign(R, {st:"ok", msg:`<b>${tx(W.ok)}${kl()}</b> <i lang="la"><bdi>${wrShow(c.raw)}</bdi></i>`});
  else{ if(!R.tr) R.miss.push(x); R.tr++; Object.assign(R, {st:"no", msg:wrWhy(T, x.j, R.val)}); }
  wrDraw(); const el = document.getElementById("wrI"); if(R.st === "ok") el.form.querySelector("button[type=submit]").focus(); else{ el.focus(); el.select(); }
}
const wrDraw = () => { document.getElementById("wrT").innerHTML = WR.md === "t" ? wrTable(wrKey()) : wrRun(); wrPaint(); };
function wrAct(a){
  if(a === "more"){ wrDeal(); wrDraw(); document.getElementById("wrI").focus(); return; }
  if(a === "seen"){ const R = WR.run, x = R.q[R.i], c = wrT(x.key).cells[x.j]; Object.assign(R, {st:"seen", msg:`<i lang="la"><bdi>${wrShow(c.raw)}</bdi></i>`}); wrDraw(); main.querySelector("form[data-wrr] button[type=submit]").focus(); return; }
  const key = wrKey(), T = wrT(key), d = WR.d[key];
  if(a === "again"){ WR.d[key] = {val:[], st:[]}; wrDraw(); document.getElementById("wr0").focus(); return; }
  T.cells.forEach((c,j) => { if(d.st[j] !== "ok"){ d.st[j] = "seen"; d.val[j] = document.getElementById("wr"+j).value = wrPlain(c.raw); } });
  wrPaint(); main.querySelector('[data-wra="again"]').focus();
}
const wrLink = s => { const [k,vo] = s.split(":"), n = {n:"deklinabideak", a:"izenondoak", p:"izenordainak"}[k] || (vo === "pas" ? "pasiboa" : "aditza"); return n; };
const wrCta = s => `<div class="box wrc"><p><b>${tx(L.wr.title)}</b></p><p>${tx(L.wr.cta)}</p><div class="btns"><a class="btn" href="#idatzi" data-wrgo="${s}">${tx(L.wr.title)}</a></div></div>`;
const WRC = {deklinabideak:"n", aditza:"v:act", pasiboa:"v:pas", izenondoak:"a", izenordainak:"p"};
function idatzi(){
  const W = L.wr, cr = `<nav class="crumb" aria-label="${esc(tx(L.web.here))}"><a href="#hasiera">${tx(L.web.home)}</a><span aria-hidden="true">›</span><a href="#ariketak">${secName("ariketak")}</a><span aria-hidden="true">›</span><span aria-current="page">${tx(W.title)}</span></nav>`;
  return phead("c-mint", tx(W.title), tx(W.lead), cr + prtBar(["e","k"]), undefined, buruU("idatzi")) + `
  <section class="band"><div class="wrap doc">${h2first(tx(W.h1))}<p>${md(W.how)}</p><div id="wrB">${wrOut()}</div>
    <div class="btns" style="margin-top:24px"><a class="btn alt" id="wrS" href="#${wrLink(WR.k+":"+WR.vo)}">${tx(W.see)}</a></div></div></section>`;
}
/* inprimatzeko: eredu beraren taulak / para imprimir: las tablas del mismo modelo */
function wrPrint(key){
  const k = WR.k, md0 = L.conj.TENSES.ind.includes(WR.tn || "pres") ? "ind" : "subj"; wrKey();
  const K = k === "n" ? L.decl.models.map((m,i) => m.d === L.decl.models[WR.n].d ? "n:"+i : "").filter(Boolean) : k === "v" ? L.conj.TENSES[md0].map(y => `v:${WR.v}:${WR.vo}:${y}`) : ["sg","pl"].filter(n => L.gt[WRU[k]][WR[k]][n]).map(n => `${k}:${WR[k]}:${n}`);
  const v = k === "v" && L.conj.verbs[WR.v];   /* enuntziatua behar da erroak ateratzeko / el enunciado hace falta para sacar las raíces */
  return `${v ? `<p><b><i lang="la"><bdi>${v.la}</bdi></i></b> ${qt(tx(v.m))}</p>` : ""}<div class="wrpr${k === "n" || k === "v" ? " two" : ""}">${K.map(x => { const T = wrT(x), n = T.cols.length;
    return `<div class="paradigm ${T.c}"><div class="ph"><b><i lang="la">${k === "v" ? T.la.split(",")[0] : T.la}</i></b><span>${k === "v" ? T.sub : `${qt(T.m)} · ${T.sub}`}</span></div><table class="para">${T.cols[0] ? `<thead><tr><th></th>${T.cols.map(c => `<th>${c}</th>`).join("")}</tr></thead>` : ""}<tbody>${T.rows.map((r,ri) => `<tr><td class="k">${r}</td>${T.cols.map((_,ci) => `<td>${key ? `<i lang="la"><bdi>${wrShow(T.cells[ri*n+ci].raw)}</bdi></i>` : ""}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`; }).join("")}</div>`;
}
/* errepaso mistoak (Historia: hx, Literatura: lx, Fonetika: fx, Morfologia: my): huts egindako unitateak / repasos mixtos: unidades falladas */
const MIXU = {hx:"historiamix", lx:"literaturamix", fx:"fonetikamix", my:"morfologiamix"};
const hxLinks = it => it.u ? ` <span class="hxl">${tx(L.hx.rev)}${kl()} ${it.u.map(u => `<a href="#${u}">${gShort(u)}</a>`).join(" · ")}</span>` : "";
function hxPanel(p){
  const K = L.units[MIXU[p]].ex.map(e => e.k), P = L.hx, C = {}; let n = 0, done = 0;
  K.forEach(k => L.ariketak[k].forEach((q,i) => { const id = k+"-"+i; n++; if(S.r[id]) done++; if(S.w[id]) q.u.forEach(u => C[u] = (C[u] || 0) + 1); }));
  const bad = Object.keys(C).sort((a,b) => C[b] - C[a] || LIST(groupOf(a)).indexOf(a) - LIST(groupOf(b)).indexOf(b));
  const body = bad.length ? `<p>${tx(P.bad)}</p><ol>${bad.map(u => `<li><a href="#${u}">${gShort(u)}</a> — ${tx(P.n)}${kl()} <bdi>${C[u]}</bdi></li>`).join("")}</ol><button type="button" class="reset" data-prtry="${MIXU[p]}">${tx(P.re)}</button>`
    : `<p style="margin-bottom:0">${md(tx(!done ? P.none : done === n ? P.all : P.good))}</p>`;
  return `<h3 style="margin-top:0">${tx(P.pT)}</h3>${body}`;
}
const hxBox = (p, k) => exSet(k) + `<div class="box tip" id="hxP" aria-live="polite">${hxPanel(p)}</div>`;
CX.hx = () => hxBox("hx", "hx4");
CX.lx = () => hxBox("lx", "lx5");
CX.fx = () => hxBox("fx", "fx6");
CX.my = () => hxBox("my", "my6");
const hxDraw = p => { const b = document.getElementById("hxP"); if(b) b.innerHTML = hxPanel(p); };
/* errepaso mistoa: esaldi bakoitza hiru urratsetan / repaso mixto: cada oración en tres pasos */
const mxStep = (k,i) => { const it = item(k,i), done = exDone(k+"-"+i);
    return `<div class="st" id="${k}-${i}"><p class="q">${md(it.s)}</p><div class="opts">${opts(k,i,it)}</div><div class="fb ok" aria-live="polite">${done ? okText(k,it) : ""}</div></div>`; };
CX.mx = lv => { const X = L.mx, K = ["mx1","mx2","mx3"], n = X.it.length;
  const top = lv ? "" : `<div class="mxm">${K.map((k,j) => `<div><b>${tx(X.ui.m[j])}</b>${meter(k,n)}</div>`).join("")}</div>`;
  return top + X.it.map((c,i) => c.lv === lv ? `<div class="ex mx"><div class="s" lang="la"><bdi>${i+1}.</bdi> <i>${esc(c.s)}</i></div>${K.map(k => mxStep(k,i)).join("")}</div>` : "").join("");
};
const pnav = id => { const A = LIST(groupOf(id)), i = A.indexOf(id), k = (g,c,x) => g ? `<a class="${c}" href="#${g}"><small>${t(x)}</small><b>${gShort(g)}</b></a>` : "<span></span>"; return `<nav class="pnav" aria-label="${esc(t("u_next"))}">${k(A[i-1],"pv","u_prev")}${k(A[i+1],"nx","u_next")}</nav>`; };
/* legeak txarteletan: adibide handia, legea eta gainerako hitzak / leyes en tarjetas: un ejemplo grande, la ley y las demás palabras */
const lgW = (x, k, l = "es") => { const [a,b] = x.split(" → ").map(s => esc(s).replace(/\{(.+?)\}/g, "<b>$1</b>")); return `<${k} class="lgw" dir="ltr"><i lang="la">${a}</i> <span>→ <span lang="${l}">${b}</span></span></${k}>`; };
const legeak = p => `<div class="lgs">${p.table.rows.map((r,j) => `<article class="lg">${lgW(p.lg[j][0], "p", p.lgL)}<div><h3>${cell(r[0])}</h3>${p.lg[j][1] ? `<ul>${p.lg[j].slice(1).map(x => lgW(x, "li", p.lgL)).join("")}</ul>` : ""}${r[2] ? `<p class="lgc">${tx(p.table.head[2])}${kl()} <span lang="es">${cell(r[2])}</span></p>` : ""}</div></article>`).join("")}</div>`;
/* ariketa tolestuak: irekita utzitakoak gogoratu, hizkuntza aldatzean ere / ejercicios plegados: se recuerda cuáles están abiertos */
const TOL = new Set(), exCount = ks => { const a = ks.split(","); return `${a.filter(x => S.r[x]).length} / ${a.length}`; };
/* k: ariketa · T: izenburua · H: izenburuaren maila · ks: galderen gakoak (berez, ariketa osoa) */
const tolBox = (k, T, body, H = "h3", ks = Array.isArray(L.ariketak[k]) ? L.ariketak[k].map((_,i) => k+"-"+i) : []) => `<details class="vall exd" data-tol="${k}"${TOL.has(k) ? " open" : ""}><summary><${H}>${md(T)}</${H}>${ks.length ? `<bdi class="exn" data-exn="${ks.join(",")}">${exCount(ks.join(","))}</bdi>` : ""}</summary>${body}</details>`;
const tolEx = (k, T, D, H) => tolBox(k, T, (D ? `<p>${md(D)}</p>` : "") + exSet(k), H), tolP = () => `<p>${tx(L.gz.ui.open)}</p>`;
main.addEventListener("toggle", e => { const q = e.target.dataset?.wrh; if(!q || !e.target.isConnected) return; const [k,j] = q.split("|"); if(WR.op?.key !== k) WR.op = {key:k, s:[]}; WR.op.s = WR.op.s.filter(x => x !== +j).concat(e.target.open ? +j : []); }, true);
main.addEventListener("toggle", e => { const k = e.target.dataset?.tol; if(k) TOL[e.target.open ? "add" : "delete"](k); }, true);
const goQ = id => { const e = document.getElementById(id); if(!e) return; for(let d = e.closest("details"); d; d = d.parentElement.closest("details")) d.open = true; e.scrollIntoView({block:"center"}); };
function unit(id){
  const U = L.units[id], T = U.task;
  const parts = U.parts.map((p,j) => `${j ? `<h2>${md(p.h)}</h2>` : h2first(md(p.h))}${p.p ? md(p.p) : ""}${p.lg ? legeak(p) : p.table ? [].concat(p.table).map(utable).join("") : ""}${p.x ? CX[p.x](id) : ""}${p.p2 ? md(p.p2) : ""}`).join("");
  const mxK = e => L.mx.it.flatMap((c,i) => c.lv === e.lv ? ["mx1","mx2","mx3"].map(k => k+"-"+i) : []);
  const exs = (U.ex.length ? tolP() : "") + U.ex.map(e => tolBox(e.k, e.T, `<p>${md(e.D)}</p>${e.x ? CX[e.x](e.lv) : exSet(e.k)}`, "h3", e.x === "mx" ? mxK(e) : undefined)).join("");
  const tsk = (T.text ? `<p class="big" lang="la" style="direction:ltr;text-align:justify;unicode-bidi:isolate"><i>${T.text}</i></p>` : "") + writing(T.k, T.prompt, T.model, T.crit);
  const keys = U.ex.map(e => e.k).concat(T.k, U.rk || []).join(",");
  return phead(U.c, md(U.title), md(U.lead), gnav(id) + prtBar(["t","e","k"]), U.lv, L.azala[id](true)) + `
  <section class="band"><div class="wrap doc">${parts}
    <div class="box bridge">${md(U.bridge)}</div>
    ${begBox(id)}<h2>${t("u_self")}</h2>${checklist("u"+id, U.self)}
  </div></section>
  <section class="band stone"><div class="wrap doc">
    ${h2first(t("u_prac"))}${WRC[id] ? wrCta(WRC[id]) : ""}${exs}
    ${U.ex.length ? tolBox(T.k, T.T, tsk) : `<h3>${md(T.T)}</h3>${tsk}`}${itzU(id)}${anGo(id)}
    <div class="btns" style="margin-top:20px">${resetBtn(keys)}</div>
    ${pnav(id)}
  </div></section>`;
}

/* ---------- argazkiak ---------- */
/* unitateko argazkia osorik, behaketa-galderarekin / la foto de la unidad entera, con su pregunta */
const begBox = id => { const q = L.begira[id]; return q ? `<h2>${tx(L.argT.look)}</h2><div class="bq">
    <figure class="arg">${L.argBtn(id, `<img src="img/argazkiak/osorik/${id}.jpg" alt="" width="${q[2]}" height="${q[3]}" loading="lazy" decoding="async">`)}<figcaption>${L.argOin(id)}</figcaption></figure>
    <div><p><b>${md(q[0])}</b></p><details><summary>${tx(L.argT.ans)}</summary><p>${md(q[1])}</p></details></div></div>` : ""; };
/* oina: obra (esteka fitxara) · museoa */
const argLz = l => /BY/.test(l) ? `<a href="https://creativecommons.org/licenses/by-sa/${l.slice(-3)}/" target="_blank" rel="noopener license"><bdi>${l}</bdi></a>` : l === "CC0" ? "CC0" : tx(L.argT.pd);
L.argOin = k => { const f = L.argazki[k]; return `<a href="${esc(f.u)}" target="_blank" rel="noopener" title="${esc(tx(L.argT.n))}">${esc(tx(f.o))}</a>${f.m ? ` · ${esc(tx(f.m))}` : ""}${/BY/.test(f.l) ? ` · ${tx(L.argT.f)}${kl()} <bdi>${esc(f.a)}</bdi>, ${argLz(f.l)}` : ""}`; };
L.argIrudi = (k, c, w, h, eager) => `<figure class="arg">${L.argBtn(k, `<img class="${c}" src="${L.argazki[k].src}" alt="" width="${w}" height="${h}"${eager ? "" : ` loading="lazy"`} decoding="async">`)}<figcaption>${L.argOin(k)}</figcaption></figure>`;
/* irudia botoi bat da: sakatuta, obra osorik ikusten da / la imagen es un botón que abre la obra completa */
L.argBtn = (k, img) => `<button type="button" class="big" data-big="${k}" aria-label="${esc(tx(L.argT.big))}: ${esc(tx(L.argazki[k].o))}">${img}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg></button>`;
Object.entries(L.argazki).forEach(([k,f]) => f.img = () => L.argBtn(k, `<img class="emb" src="${f.src}" alt="" width="280" height="280" loading="lazy" decoding="async">`));
const BIG = document.createElement("dialog"); BIG.className = "bigd"; document.body.append(BIG);
let bigL = [], bigI = 0;
function bigDraw(){
  const k = bigL[bigI], f = L.argazki[k], q = L.begira[k], T = L.argT;
  BIG.setAttribute("aria-label", tx(f.o));
  BIG.innerHTML = `<div class="bigb"><span><bdi>${bigL.length > 1 ? `${bigI+1} / ${bigL.length}` : ""}</bdi></span>${bigL.length > 1 ? `<button type="button" class="btn alt" data-bg="-1">${t("u_prev")}</button><button type="button" class="btn alt" data-bg="1">${t("u_next")}</button>` : ""}<button type="button" class="btn" data-bg="0">${tx(T.close)}</button></div>
    <img src="img/argazkiak/osorik/${k}.jpg" alt="${esc(tx(f.o))}"><div class="bigt"><p>${L.argOin(k)}</p>${q ? `<p><b>${tx(T.look)}.</b> ${md(q[0])}</p><details><summary>${tx(T.ans)}</summary><p>${md(q[1])}</p></details>` : ""}</div>`;
  /* konexiorik gabe eta kopiarik ez badago, irudi txikia / sin conexión, la imagen recortada */
  BIG.querySelector("img").addEventListener("error", e => { e.target.src = f.src; }, {once:true});
}
function bigOpen(k){ bigL = [...new Set([...main.querySelectorAll("[data-big]")].map(b => b.dataset.big))]; bigI = Math.max(0, bigL.indexOf(k)); bigDraw(); BIG.showModal(); BIG.querySelector('[data-bg="0"]').focus(); }
function bigGo(n){ bigI = (bigI + n + bigL.length) % bigL.length; bigDraw(); BIG.querySelector(`[data-bg="${n}"]`).focus(); }
BIG.addEventListener("click", e => { const b = e.target.closest("[data-bg]"); if(b) +b.dataset.bg ? bigGo(+b.dataset.bg) : BIG.close(); else if(e.target === BIG) BIG.close(); });
BIG.addEventListener("keydown", e => { const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if(d && bigL.length > 1){ e.preventDefault(); bigGo(document.dir === "rtl" ? -d : d); } });
addEventListener("hashchange", () => BIG.open && BIG.close());

/* mugikorrean, zerrenda luzeen hasiera bakarrik / en el móvil, solo el principio de las listas largas */
const FEW = new Set(), FEWT = {g:{eu:"Ikusi hamabi jainkoak", es:"Ver los doce dioses", fr:"Voir les douze dieux", ar:"عرض الآلهة الاثني عشر"}, m:{eu:"Ikusi hamabi mitoak", es:"Ver los doce mitos", fr:"Voir les douze mythes", ar:"عرض الأساطير الاثنتي عشرة"}};
const few = k => FEW.has(k) ? "" : ` data-few="${k}"`, fewBtn = k => FEW.has(k) ? "" : `<p class="fewb"><button type="button" class="btn alt" data-fewb="${k}">${tx(FEWT[k])}</button></p>`;
const fewOpen = k => { FEW.add(k); main.querySelector(`[data-few="${k}"]`)?.removeAttribute("data-few"); main.querySelector(`[data-fewb="${k}"]`)?.parentElement.remove(); };
/* ---------- mitologia ---------- */
const mitoImg = n => L.mitoArg[n] ? L.argIrudi(L.mitoArg[n], "mi", 900, 506) : "";
function myth(){
  const M = L.mito;
  const gods = M.gods.map(g => `<li class="god">${L.argazki["g-"+g[1].toLowerCase()].img()}<div><h3><i lang="la">${g[1]}</i></h3><p class="gr"><span lang="grc" dir="ltr">${L.web.grc[g[1]]}</span> · <bdi>${g[0]}</bdi></p><p class="am">${md(g[2])}</p><p><b>${tx(M.cols[3])}${kl()}</b> ${md(g[3])}</p><p><b>${tx(M.cols[4])}${kl()}</b> ${md(g[4])}</p><p class="ob">${L.argOin("g-"+g[1].toLowerCase())}</p></div></li>`).join("");
  const cards = M.myths.map(m => `<article class="myth ${m.c}">${mitoImg(m.n)}<div class="mh"><h3>${md(m.t)}</h3><small lang="la">${m.n}</small></div>
    <div class="mb"><p>${md(m.s)}</p>${L.mitoLong?.[m.n] ? `<details class="more"><summary>${t("mFull")}</summary>${md(L.mitoLong[m.n])}</details>` : ""}
    <details class="more"><summary>${tx(M.moreL)}</summary><div class="beg"><b>${tx(L.argT.look)}.</b> ${md(L.begira[L.mitoArg[m.n]][0])} <button type="button" class="lnk" data-big="${L.mitoArg[m.n]}">${tx(L.argT.big)}</button></div>
    <div class="leg"><b>${tx(M.legL)}${kl()}</b> ${md(m.l)}</div>
    <div class="note"><b>${tx(M.srcL)}${kl()}</b> <i lang="la">${m.src}</i></div></details>
    <div class="mq">${md(m.q)}</div>${(i => i < 0 ? "" : `<p class="mla"><button type="button" class="btn alt" data-hzgo="${i}">${tx(L.itz.inLa)}</button></p>`)(L.testuak.findIndex(x => x.arg === L.mitoArg[m.n]))}</div></article>`).join("");
  const gq = `<div class="box q" style="margin-bottom:0"><div class="note" style="font-weight:700">${tx(M.gqL)}</div><p class="big" style="margin:0">${md(M.gq)}</p></div>`;
  return phead("c-rose", tx(M.title), md(M.lead), prtBar(["e","k"]) + gq, undefined, buru("mitologia")) + `
  <section class="band"><div class="wrap">
    ${h2first(tx(M.h1))}${md(M.p1)}
    <ul class="godl"${few("g")}>${gods}</ul>${fewBtn("g")}
    <h2>${tx(M.h2)}</h2>${md(M.p2)}
    <div class="myths"${few("m")}>${cards}</div>${fewBtn("m")}
    <div class="box lav doc">${md(M.cplx)}</div>
  </div></section>
  <section class="band stone"><div class="wrap doc">
    ${h2first(t("u_prac"))}${tolP()}${M.ari.map(([k,T,D]) => tolEx(k, T, D, "h2")).join("")}
    ${tolEx("m1", M.m1T, M.m1D, "h2")}${tolBox("m2", M.m2T, writing("m2", M.m2P, M.m2M, M.m2C), "h2")}
    <div class="btns" style="margin-top:20px"><a class="btn alt" href="#bilbo">${t("nav_sa")}</a>${resetBtn("mi1,mi2,mi3,mi4,m1,m2")}</div>
  </div></section>`;
}

/* ---------- ikas-egoera ---------- */
const BF = {s:0, l:"a"}, bfK = i => `bf${BF.s}${BF.l}${i}`, bfMi = {Ceres:1, Mercurius:1, Minerva:1};
const bfN = () => { const n = [0,1,2,3].reduce((a,i) => a + lnWords(S.notes[bfK(i)] || ""), 0); return `<b${n > 150 ? ' class="hzno"' : ""}>${tx(L.bilbo.u.n).replace("{n}", `<bdi>${n}</bdi>`)}</b>`; };
const saWho = s => `<i lang="la">${esc(s.who)}</i>`, saWhere = s => `${tx(s.place)} · ${esc(s.by)}`;
function bfBox(){
  const B = L.bilbo, U = B.u, s = B.stops[BF.s], bt = (k, v, on, x, al = "") => `<button type="button" class="chip" data-bf="${k}:${v}" aria-pressed="${on}"${al}>${x}</button>`;
  return `<div class="wrp"><span class="note">${tx(U.st)}</span><div class="pick" role="group" aria-label="${esc(tx(U.st))}">${B.stops.map((x,i) => bt("s", i, i === BF.s, x.n, ` title="${esc(x.who)}"`)).join("")}</div></div>
    <div class="wrp"><span class="note">${tx(U.lg)}</span><div class="pick" role="group" aria-label="${esc(tx(U.lg))}">${["a","b"].map(l => bt("l", l, l === BF.l, tx(U["l"+l]))).join("")}</div></div>
    <h3>${s.n}. ${saWho(s)}</h3><p class="note">${saWhere(s)}</p>
    ${B.fl.map((f,i) => `<label for="${bfK(i)}"><b>${tx(f)}</b></label><textarea id="${bfK(i)}" class="tshort" data-note="${bfK(i)}">${esc(S.notes[bfK(i)] || "")}</textarea>`).join("")}
    <p class="note"><span id="bfN" role="status">${bfN()}</span> (${tx(U.ns)}) · ${t("saved")}</p>`;
}
const saHip = () => { const h = (S.notes.hip1 || "").trim(); return h ? `<p><b>${tx(L.bilbo.u.hyp)}${kl()}</b></p><blockquote>${esc(h).replace(/\n/g, "<br>")}</blockquote>` : ""; };
/* papera: ibilbide-orria eta fitxa / papel: hoja de ruta y ficha */
const prtRuta = () => { const B = L.bilbo, U = B.u; return B.stops.map(s => `<div class="pit"><h3>${s.n}. ${saWho(s)} · ${md(s.dom)}</h3><p class="note">${saWhere(s)}</p><p><b>${tx(U.look)}${kl()}</b> ${md(s.look)}</p><p><b>${tx(U.see)}</b></p>${prtLines(2)}<p><b>${tx(U.ver)}</b></p>${prtLines(1)}</div>`).join(""); };
const prtFitxa = () => { const B = L.bilbo, U = B.u, s = B.stops[BF.s], v = (l,i) => (S.notes[`bf${BF.s}${l}${i}`] || "").trim(); return `<p>${saWhere(s)}</p>` + ["a","b"].map(l => `<h2>${tx(U["l"+l])}</h2>${B.fl.map((f,i) => `<div class="pit"><h3>${tx(f)}</h3>${v(l,i) ? `<p dir="auto">${esc(v(l,i)).replace(/\n/g, "<br>")}</p>` : prtLines(2)}</div>`).join("")}`).join(""); };
function sa(){
  const B = L.bilbo, U = B.u, C = B.curr;
  const row = r => `<tr><th scope="row">${tx(r[0])}</th><td>${md(r[1])}</td></tr>`;
  const stops = B.stops.map((s,i) => { const k = "geld"+i; return `<details class="vall exd sag" data-tol="${k}" id="${k}"${TOL.has(k) ? " open" : ""}><summary><span class="n">${s.n}</span><h3>${saWho(s)} <small>${md(s.dom)}</small></h3></summary><div class="sagb${s.arg ? " im" : ""}">${s.arg ? L.argIrudi(s.arg, "", s.arg === "bi-ceres" ? 640 : 480, s.arg === "bi-ceres" ? 533 : 640) : ""}
      <div><p class="gr"><span lang="grc" dir="ltr">${s.gr}</span></p>
      <p><b>${tx(U.whe)}${kl()}</b> ${saWhere(s)}</p><p><b>${tx(U.att)}${kl()}</b> ${md(s.sym)}</p>
      <div class="box q"><p><b>${tx(U.look)}.</b> ${md(s.look)}</p></div>
      <p><b>${tx(U.wrd)}${kl()}</b> <bdi dir="ltr"><i lang="la">${s.la}</i></bdi>. ${tx(U.wrp)}</p>
      <label for="bg${i}"><b>${tx(U.nt)}</b></label><textarea id="bg${i}" class="tshort" data-note="bg${i}">${esc(S.notes["bg"+i] || "")}</textarea>
      ${s.who.split(" · ").some(w => bfMi[w]) ? `<p><a href="#mitologia">${tx(U.myt)}</a></p>` : ""}</div></div></details>`; }).join("");
  const acts = B.acts.map(a => `<li><h4>${md(a.t)}</h4>${md(a.d)}<div class="m">${a.m.map(m => `<span><b>${tx(B.lab[m[0]])}${kl()}</b> ${md(m[1])}</span>`).join("")}</div></li>`).join("");
  const teach = `<p>${md(B.desc)}</p><h3>${tx(B.h.facts)}</h3>
    <div class="facts">${B.facts.map(f => `<div><b>${tx(f[0])}</b>${md(f[1])}</div>`).join("")}</div>
    <h3>${tx(B.h.route)}</h3><div class="scroll"><table class="stack"><tbody>${B.route.map(row).join("")}</tbody></table></div>
    <h3>${tx(B.h.curr)}</h3>
    <div class="cols"><div><h4>${tx(C.keH)}</h4><ul>${C.ke.map(k => `<li>${md(k)}</li>`).join("")}</ul><p class="note">${md(C.critNote)}</p></div>
      <div><h4>${tx(C.sbH)}</h4><ul>${C.sb.map(k => `<li>${md(k)}</li>`).join("")}</ul><h4>${tx(C.iduH)}</h4><p>${md(C.idu)}</p><h4>${tx(C.gjhH)}</h4><p>${md(C.gjh)}</p></div></div>
    <h3>${tx(B.h.stops)}</h3><p>${tx(U.up)}</p>
    <h3>${tx(B.h.acts)}</h3><ol class="steps">${acts}</ol>
    <h3>${tx(B.h.eval)}</h3><p>${md(B.evalP)}</p>
    <h3>${tx(B.h.cred)}</h3><div class="scroll"><table class="stack"><tbody>${B.cred.map(row).join("")}</tbody></table></div>`;
  return phead("c-mint", tx(B.title), tx(U.lead), `<div class="sagq"><b>${tx(B.gqL)}</b><p>${md(B.gq)}</p></div>`, undefined, buru("bilbo")) + `
  <section class="band"><div class="wrap doc">
    ${h2first(tx(U.h1))}<p>${tx(U.p1)}</p>
    <label for="hip1"><b>${md(B.hip1)}</b></label><textarea id="hip1" data-note="hip1">${esc(S.notes.hip1 || "")}</textarea><div class="saved">${t("saved")}</div>
    <h2>${tx(U.h2)}</h2><p>${tx(U.p2)}</p>${prtBar(["h"])}
    ${stops}<p class="vnote"><span class="chk">${t("verify")}</span> ${md(B.stopsNote)}</p>
    <h2>${tx(U.h3)}</h2><p>${tx(U.p3)}</p>${prtBar(["c"])}<div id="bfB" class="bfb">${bfBox()}</div>
    <h2>${tx(U.h4)}</h2><p>${tx(U.p4)}</p>${checklist("sa", B.crit)}
    <div id="saH">${saHip()}</div>
    <label for="hip2"><b>${md(B.hip2)}</b></label><textarea id="hip2" data-note="hip2">${esc(S.notes.hip2 || "")}</textarea><div class="saved">${t("saved")}</div>
  </div></section>
  <section class="band stone"><div class="wrap doc">${tolBox("sat", U.hT, teach, "h2", [])}</div></section>`;
}

/* ---------- latinismoak ---------- */
const CATC = {d:"c-mint", z:"c-sky", e:"c-lav", k:"c-rose"};
function latin(){
  const cats = ["*","p","d","z","e","k"];
  const chips = cats.map(c => `<button type="button" data-cat="${c}" aria-pressed="${S.cat === c}">${c === "*" ? t("l_all") : t("cat_"+c)}</button>`).join("");
  return `<section class="phead c-butter"><div class="wrap"><div class="phi">${buru("latinismoak")}</div><h1>${t("l_title")}</h1><p class="lead">${t("l_lead")}</p>
    <div class="tools"><input id="bilatu" type="search" placeholder="${esc(t("l_search"))}" aria-label="${esc(t("l_search"))}" autocomplete="off"></div>
    <div class="chips" role="group">${chips}</div><div class="btns" style="margin-top:14px"><a class="btn" href="#latinpraktika">${tx(L.ln.title)}</a></div>${prtBar(["l","lp"])}</div></section>
  <section class="band"><div class="wrap"><div class="box tip" id="lpau" hidden>${md(t("l_b2"))}<p style="margin-top:12px"><b>${t("l_b2m")}${kl()}</b> ${md(t("l_b2x"))}</p></div><p class="count" id="lcount" aria-live="polite"></p><h2 class="vh">${t("l_title")}</h2><div id="list"></div><div class="box tip" style="margin-top:24px">${md(t("l_fon"))}</div></div></section>`;
}
function latinRows(){
  const q = norm(document.getElementById("bilatu")?.value || "");
  return L.latin.filter(x => (S.cat === "*" || (S.cat === "p" ? x.pau : x.c === S.cat)) &&
    (!q || norm(x.la + " " + tx(x.lit) + " " + tx(x.use).replace(/\*/g,"")).includes(q)));
}
function drawLatin(){
  const list = document.getElementById("list");
  if(!list) return;
  const rows = latinRows();
  document.getElementById("lpau").hidden = S.cat !== "p";
  document.getElementById("lcount").textContent = rows.length + " " + t("l_count");
  const abc = x => { const c = norm(x.la)[0].toUpperCase(); return ["AB","CD","EFGH","I","JKLM","NO","PQ","RS","TUVXYZ"].find(g => g.includes(c)); }, AB = rows.length > 24 ? [...new Set(rows.map(abc))] : [], abn = g => { const c = rows.filter(x => abc(x) === g).map(x => norm(x.la)[0].toUpperCase()).sort(), a = c[0], z = c[c.length-1]; return a === z ? a : a + " – " + z; };
  const card = x => `<article class="lt"><h3 lang="la">${esc(x.la)}</h3>
    <div class="lit">${qt(esc(tx(x.lit)))}</div><p class="use">${md(esc(tx(x.use)))}</p><p class="lad">${md(esc(tx(x.ad)))}</p>
    <div class="src">${x.pau ? `<span class="cat">${t("cat_p")}</span>` : ""}<span>${t("cat_"+x.c)}</span>${x.src ? `<span class="lsr">${t("l_src")}${kl()} ${esc(x.src)}</span>` : ""}</div></article>`;
  const lat = A => `<div class="lat">${A.map(card).join("")}</div>`;
  list.innerHTML = rows.length ? (AB.length ? `<div class="abc" role="group" aria-label="A–Z" dir="ltr">${AB.map(l => `<button type="button" data-abc="${l}">${abn(l)}</button>`).join("")}</div>${AB.map((l,i) => { const R = rows.filter(x => abc(x) === l); return `<details class="vall exd psd abd" id="abc-${l}" data-tol="abc-${l}"${!i || TOL.has("abc-"+l) ? " open" : ""}><summary><span class="pst2"><h2 dir="ltr">${abn(l)}</h2><span class="use" lang="la" dir="ltr"><i>${R.slice(0,3).map(x => esc(x.la)).join(", ")}${R.length > 3 ? "…" : ""}</i></span></span><bdi class="exn">${R.length}</bdi></summary>${lat(R)}</details>`; }).join("")}` : lat(rows))
    : `<p class="empty">${t("l_none")}</p>`;
}

/* zerrenda inprimatzeko: esamoldea, erabilera eta adibidea / lista para imprimir: expresión, uso y ejemplo */
const latPrint = pau => { const A = L.latin.filter(x => !pau || x.pau); return `<p>${pau ? t("cat_p") + " · " : ""}<bdi>${A.length}</bdi> ${t("l_count")}</p>${tx(PRT.lh).split("|").reduce((h,c,i,H) => h + `<th scope="col">${c}</th>` + (i === H.length-1 ? "</tr></thead><tbody>" : ""), `<table class="ltp"><thead><tr>`)}${A.map(x => `<tr><td><b lang="la" dir="ltr"><i>${esc(x.la)}</i></b><br>${qt(esc(tx(x.lit)))}</td><td>${md(esc(tx(x.use)))}</td><td>${md(esc(tx(x.ad)))}</td></tr>`).join("")}</tbody></table>`; };

/* ---------- EBAU / PAU ---------- */
/* adibide ebatzia: galdera, zure erantzuna, eredua eta berrikuspena / ejemplo resuelto: pregunta, tu respuesta, modelo y repaso */
const ebEredu = () => { const E = L.ebau, V = E.ev, Q = E.qs.flat(); return `<h2>${tx(V.h)}</h2><p>${md(V.p)}</p><p>${md(V.t)}</p>${prtBar(["e","k"])}
    <div class="box q"><p class="ttext" lang="la" dir="ltr">${V.la}</p><p class="note">${md(V.src)}</p></div>
    ${V.it.map((x,i) => { const k = "pb"+i, n = Q[i][0]; return `<details class="vall exd" data-tol="${k}"${!i || TOL.has(k) ? " open" : ""}><summary><h3>${tx(Q[i][1])}</h3><span class="exn"><bdi>${n} ${tx(E.pt[n > 1 ? 0 : 1])}</bdi> · <bdi>${x.m} ${tx(V.min)}</bdi></span></summary>
      <p>${md(x.q)}</p><label for="${k}t"><b>${t("yours")}</b></label><textarea id="${k}t"${i % 5 ? ' class="tshort"' : ""} data-note="${k}t">${esc(S.notes[k+"t"] || "")}</textarea><div class="saved">${t("saved")}</div>
      <details><summary>${tx(V.mod)}</summary>${md(x.a)}<p><b>${tx(i < 5 ? V.rev : V.fin)}</b></p>${checklist(k+"c", x.c)}</details></details>`; }).join("")}`; };
function ebau(){
  const E = L.ebau;
  const lk = (p, lab) => `<a href="${EHU}${p}" target="_blank" rel="noopener">${tx(lab)}</a>`;
  const cell = c => `${lk(c[0], E.exam)}${c[1] ? " · " + lk(c[1], E.sol) : ""}`;
  const rows = Y => Y.map(([y,o,x]) => `<tr><td class="k"><bdi>${y}</bdi></td><td>${cell(o)}</td><td>${cell(x)}</td></tr>`).join("");
  const tab = Y => `<div class="scroll"><table class="stack exams"><thead><tr>${E.cols.map(c => `<th>${tx(c)}</th>`).join("")}</tr></thead><tbody>${rows(Y)}</tbody></table></div>`;
  const qs = A => `<div class="stops ebq">${A.map(q => `<div class="stop"><span class="n"><b>${q[0]}</b> ${tx(E.pt[q[0] > 1 ? 0 : 1])}</span><h4 class="who">${tx(q[1])}</h4><span>${md(q[2])}</span><span class="meta">${md(q[3])}</span></div>`).join("")}</div>`;
  const N = E.years.filter(y => y[0] > 2019), Z = E.years.filter(y => y[0] < 2020);
  return phead("c-sky", tx(E.title), md(E.lead), "", ["lvl_b2"], buru("ebau")) + `
  <section class="band"><div class="wrap doc">
    ${h2first(tx(E.hS))}${md(E.struct)}
    <h3>${tx(E.hB[0])}</h3><p>${md(E.pA)}</p>${qs(E.qs[0])}
    <h3>${tx(E.hB[1])}</h3>${qs(E.qs[1])}
    ${ebEredu()}
    <h2>${tx(E.hG)}</h2>${md(E.gram)}
    <h2>${tx(E.hY)}</h2>
    ${tab(N)}${tolBox("ebz", `${Z[Z.length-1][0]} – ${Z[0][0]}`, tab(Z))}
    ${md(E.note)}
  </div></section>`;
}

/* ---------- itzulpen gidatua / traducción guiada ---------- */
const itzNotes = T => T.s.map((_,p) => (S.notes[`${T.id}t${p}`] || "").trim()).filter(Boolean);
const itzAll = T => { const n = itzNotes(T); return n.length ? `<p>${n.map(esc).join(" ")}</p>` : `<p class="note">${tx(L.itz.empty)}</p>`; };
function itzWord(T, p, j){
  const w = T.s[p].w[j], I = L.itz;
  return `<div><b lang="la" dir="ltr">${esc(/^[A-Z]\.$/.test(w.f) ? w.f : aClean(w.f))}</b> <i lang="la" dir="ltr">${esc(w.lem)}</i> — ${qt(md(w.m))}</div>
    <details><summary>${tx(I.morph)}</summary><p>${anDesc(w)} — <b>${tx(L.anL.func[w.fn])}</b></p>${w.n ? `<p>${md(w.n)}</p>` : ""}</details>`;
}
function itzText(T){
  const I = L.itz, Q = L.ariketak[T.id];
  const parts = T.s.map((P,p) => {
    const nk = `${T.id}t${p}`, lab = S.lang === "eu" ? `${p+1}. ${tx(I.sent)}` : `${tx(I.sent)} ${p+1}`;
    const qk = Q.map((q,i) => q.p === p ? T.id+"-"+i : "").filter(Boolean).join(","), tk = "ts-"+T.id+p;
    return `<details class="vall exd psd tsent" data-tol="${tk}"${!p || TOL.has(tk) ? " open" : ""}><summary><span class="pst2"><h3>${lab}</h3><span class="use" lang="la" dir="ltr"><i>${esc(P.w.slice(0,4).map(w => w.f).join(" ").replace(P.w.length > 4 ? /[,;:.]$/ : /$^/, ""))}${P.w.length > 4 ? "…" : ""}</i></span></span>${qk ? `<bdi class="exn" data-exn="${qk}">${exCount(qk)}</bdi>` : ""}</summary>
    <div class="twords" dir="ltr" lang="la">${P.w.map((w,j) => `<button type="button" data-tw="${T.id}:${p}:${j}" aria-pressed="false">${esc(w.f)}</button>`).join(" ")}</div>
    <div class="tcard" id="tw-${T.id}-${p}" aria-live="polite"><span class="note">${tx(I.tap)}</span></div>
    ${Q.map((q,i) => q.p === p ? exBlock(T.id, i) : "").join("")}
    <details><summary>${tx(I.ord)}</summary><p class="tord" lang="la" dir="ltr"><i>${P.ord}</i></p></details>
    <label for="${nk}"><b>${tx(I.yours)}</b></label>
    <textarea id="${nk}" class="tshort" data-note="${nk}" data-join="${T.id}">${esc(S.notes[nk] || "")}</textarea>
    <div class="saved">${t("saved")}</div>
    <details><summary>${tx(I.sol)}</summary><p><b>${tx(I.lit)}${kl()}</b> ${tx(P.lit)}</p><p><b>${tx(I.free)}${kl()}</b> ${tx(P.free)}</p><div class="box">${md(P.n)}</div></details></details>`;
  }).join("");
  const xk = T.id + "x";
  return `<section class="band stone"><div class="wrap doc">
    ${tags(T.lv)}<h2 id="itzT" style="margin-top:0;border:0;padding:0">${tx(T.title)}</h2><p class="note"${typeof T.src === "string" ? ' dir="ltr" lang="la"' : ""}>${tx(T.src)}</p>${prtBar(["e","k"], T.id)}${T.arg ? L.argIrudi(T.arg, "mi", 900, 506) : ""}${md(T.ctx)}
    <div class="box q"><p class="ttext" lang="la" dir="ltr">${T.s.map(P => P.w.map(w => esc(w.f)).join(" ")).join(" ")}</p></div>
  </div></section>
  <section class="band"><div class="wrap doc">
    ${h2first(tx(I.hF))}${meter(T.id, Q.length)}${parts}
    <h2>${tx(I.hA)}</h2><p>${tx(I.pA)}</p><div class="box lav" id="all-${T.id}">${itzAll(T)}</div>
    <p><b>${t("check")}</b></p>${checklist(T.id+"c", T.crit)}
    <h2>${tx(T.hE || I.hE)}</h2>${md(T.exam.p)}
    <label for="${xk}"><b>${t("yours")}</b></label><textarea id="${xk}" data-note="${xk}">${esc(S.notes[xk] || "")}</textarea><div class="saved">${t("saved")}</div>
    <details><summary>${tx(I.solE)}</summary>${md(T.exam.sol)}</details>
    <div class="btns" style="margin-top:20px">${T.arg ? `<a class="btn" href="#hiztegia" data-hzdk="f">${tx(L.hz.toF)}</a><a class="btn alt" href="#mitologia">${tx(I.toMyth)}</a>` : `<a class="btn" href="#hiztegia" data-hzdk="${T.id}">${tx(L.hz.toT)}</a><a class="btn alt" href="#ebau">${tx(I.next)}</a>`}<a class="btn alt" href="#gramatika">${t("nav_gram")}</a>${resetBtn([T.id, xk, ...T.s.map((_,p) => T.id+"t"+p)].join(","))}</div>
  </div></section>`;
}
const ITX = {};
const itzOf = g => L.testuak.map((T,i) => [T,i]).filter(([T]) => T.g === g);
const itzNav = id => `<nav class="gnav" aria-label="${esc(t("nav_itz"))}"><a href="#itzulpena">${tx(L.itz.title)}</a>${Object.entries(L.itz.groups).map(([g,X]) => `<a href="#${g}"${g === id ? ' aria-current="page"' : ""}>${tx(X.name)}</a>`).join("")}<a href="#hiztegia"${id === "hiztegia" ? ' aria-current="page"' : ""}>${tx(L.hz.short)}</a></nav>`;
function itzuli(){
  const I = L.itz;
  const card = (h, c, img, ins, b, d, n, lv) => `<a class="card ready cvd ${c}" href="#${h}"><img class="cov" src="img/argazkiak/${img}.jpg" alt="" width="800" height="375" loading="lazy" decoding="async"><div class="ins">${ins}</div><div class="tx"><b>${b}</b><span>${d}</span><em>${n} · ${lv.map(t).join(" · ")}</em></div></a>`;
  const cards = Object.entries(I.groups).map(([g,X]) => card(g, X.c, I.ek.im[g], X.ins, tx(X.name), md(X.d), `<bdi>${itzOf(g).length}</bdi> ${tx(I.texts)}`, ["lvl_dbh","lvl_b1","lvl_b2"].filter(l => itzOf(g).some(([T]) => T.lv.includes(l))))).join("") + card("hiztegia", "c-mint", I.ek.im.hiztegia, "VOCABVLA", tx(L.hz.short), tx(L.hz.card), `<bdi>${L.hz.W.length}</bdi> ${tx(L.hz.words)}`, ["lvl_dbh","lvl_b1","lvl_b2"]);
  return phead("c-peach", tx(I.title), tx(I.lead), "", ["lvl_dbh","lvl_b1","lvl_b2"], buru("itzulpena")) + `
  <section class="band"><div class="wrap">${h2first(tx(I.secs))}<div class="cards cvs c22">${cards}</div></div></section>
  <section class="band stone"><div class="wrap doc">${h2first(tx(I.ek.h))}<p>${tx(I.ek.p)}</p><div id="itk">${itzKl()}</div></div></section>
  <section class="band"><div class="wrap doc">${h2first(tx(I.hM))}<div class="box tip">${md(I.method)}</div></div></section>`;
}
/* testu baten lerroa: izenburua, pasartea, egiturak eta asmatuak / fila de un texto: título, pasaje, construcciones y aciertos */
const itzTg = T => L.itz.tg[T.id].split(" ").filter(k => k !== "pas").map(k => tx(L.itz.eg[k+"1"] || L.itz.eg[k])).join(" · ");
const itzRf = T => T.g === "fabulae" || T.g === "narrationes" ? "" : ((/(?:<bdi>|<\/i> )([IVX]+(?:, [\d·\- ]+)?)/.exec(tx(T.src)) || [])[1] || "").trim();
function itzRow(T, attr, n = "", who){
  const q = L.ariketak[T.id].map((_,j) => T.id+"-"+j).join(","), r = itzRf(T);
  return `<button type="button" ${attr}><b>${n}${tx(T.title)}</b><small>${[who ? tx(L.itz.groups[T.g].name) + (r ? `${T.g === "caesar" ? `, <i lang="la" dir="ltr">${T.o === "bc" ? "De bello civili" : "De bello Gallico"}</i>` : ""} <bdi>${r}</bdi>` : "") : r && `<bdi>${r}</bdi>`, !who && md(itzTg(T))].filter(Boolean).join(" · ")}</small><bdi class="exn" data-exn="${q}">${exCount(q)}</bdi></button>`;
}
/* egitura bat duten testuak / textos en los que aparece una construcción */
const ITK = ["aa","pc","rel","cum","inf","ut","quod","pas"], ITU = {absolutua:"aa", partizipioak:"pc", erlatiboak:"rel", cum:"cum", infinitiboak:"inf", ut:"ut", quod:"quod", pasiboa:"pas"};
let itk = "aa";
const itzOn = k => L.testuak.map((T,i) => [T,i]).filter(([T]) => { const g = L.itz.tg[T.id].split(" "); return g.includes(k) || k === "inf" && g.includes("in0"); }).sort((a,b) => ["fabulae","narrationes","eutropius","caesar"].indexOf(a[0].g) - ["fabulae","narrationes","eutropius","caesar"].indexOf(b[0].g));
const itzList = k => `<div class="txl">${itzOn(k).map(([T,i]) => itzRow(T, `data-hzgo="${i}"`, "", 1)).join("")}</div>`;
const itzKn = k => { const x = md(tx(k === "pas" ? L.itz.ek.pas : k === "inf" ? L.itz.eg.inf1 : L.itz.eg[k])); return k === "ut" || k === "cum" ? `<bdi dir="ltr">${x}</bdi>` : x; };
const itzKl = () => `<div class="pick" role="group" aria-label="${esc(tx(L.itz.ek.h))}">${ITK.map(k => `<button type="button" data-itk="${k}" aria-pressed="${k === itk}">${itzKn(k)} <bdi>(${itzOn(k).length})</bdi></button>`).join("")}</div>${itzList(itk)}`;
/* unitatetik testuetara / de la unidad a los textos */
const itzU = id => ITU[id] ? tolBox("utx-"+id, `${tx(L.itz.ek.u)} <bdi>(${itzOn(ITU[id]).length})</bdi>`, `<p>${tx(L.itz.ek.up)}</p>${itzList(ITU[id])}`) : "";
/* egile bakoitzaren egiturak eta ariketa / construcciones que repite cada autor y ejercicio */
function itzRep(E, G){
  const n = G.length;
  return `<details><summary>${tx(E.h)}</summary><p>${md(E.p)}</p><div class="scroll"><table class="stack rept"><thead><tr>${E.c.map(c => `<th>${tx(c)}</th>`).join("")}</tr></thead><tbody>${E.r.map(([k,u,la,tr,nm]) => `<tr><td class="k"><a href="#${u}">${md(nm || L.itz.eg[k])}</a><br><small class="note">${tx(E.n).replace("{k}", G.filter(([T]) => L.itz.tg[T.id].split(" ").includes(k)).length).replace("{n}", n)}</small></td><td><i lang="la" dir="ltr">${la}</i></td><td>${md(tr)}</td></tr>`).join("")}</tbody></table></div></details>
    ${tolBox(E.k, tx(E.T), `<p>${md(E.D)}</p>${prtBar(["e","k"])}${exSet(E.k)}`)}`;
}
function itzGroup(g){
  const I = L.itz, X = I.groups[g], G = itzOf(g);
  ITX[g] ??= G[0][1];
  const bt = X.works.map(([o,n]) => `<h3>${typeof n === "string" ? `<i lang="la">${n}</i>` : md(n)}</h3><div class="txl" role="group" aria-label="${esc((typeof n === "string" ? n : tx(n)).replace(/\*/g, ""))}">${G.map(([T,i],k) => T.o === o ? itzRow(T, `data-itx="${i}" aria-pressed="${ITX[g] === i}"`, `<bdi>${k+1}.</bdi> `) : "").join("")}</div>`).join("");
  return phead(X.c, md(X.title), md(X.d), itzNav(g), ["lvl_dbh","lvl_b1","lvl_b2"].filter(l => G.some(([T]) => T.lv.includes(l))), buru(BURU[g] ? g : "itzulpena")) + `
  <section class="band"><div class="wrap doc">${h2first(tx(g === "fabulae" || g === "narrationes" ? I.whoF : I.who))}${md(X.who)}
    <details><summary>${tx(I.hM)}</summary><div class="box tip">${md(I.method)}</div></details>${I.rep[g] ? itzRep(I.rep[g], G) : ""}
    <h2>${tx(I.pick)}</h2>${bt}</div></section><div id="itzB">${itzText(L.testuak[ITX[g]])}</div>`;
}

/* ---------- oinarrizko hiztegia / vocabulario básico ---------- */
/* S.v[id]: 1 huts egina, 2 behin asmatua, 3 ikasita (bi txandatan asmatua) */
let HZX = null;
const HZ = {d:"z", g:"*", q:"", lg:"*", run:null};
function hzInfo(){
  if(HZX) return HZX;
  const W = L.hz.W, by = {}; W.forEach(x => { (by[x.w] ??= []).push(x); x.n = 0; x.f = 0; x.t = {}; x.ex = x.exf = null; });
  let all = 0, hit = 0;
  L.testuak.forEach((T,i) => T.s.forEach((P,p) => { const len = P.w.length, F = T.g === "fabulae", N = T.g === "narrationes"; P.w.forEach((w,j) => {
    if(!F && !N) all++;
    const c = by[w.lem.split(/[ ,;(]/)[0].toLowerCase()]; if(!c) return;
    const k = w.code.split(" ")[0], x = c.length > 1 ? c.find(y => y.k[0] === k) || c[0] : c[0];
    const q = F ? "exf" : "ex"; if(F) x.f++; else if(!N){ x.z = true; hit++; } x.t[T.id] ??= {i, p, j, len}; x.n++; if(!x[q] || len < x[q].len) x[q] = {i, p, j, len};
  }); }));
  return HZX = {p:hit/all, all, hit};
}
function hzKind(x){
  const Z = L.hz, [k,a,b,c] = x.k, A = L.anL;
  if(k === "n") return `${tx(A.g[a])} · ${declName(+b)}${c ? " · " + tx(Z.pl) : ""}`;
  if(k === "v") return a === "-" ? tx(L.conj.irr) : `${a === "m" ? tx({eu:"3. jokoa (-io)", es:"3.ª conjugación (-io)", fr:"3ᵉ conjugaison (-io)", ar:"التصريف 3 (-io)"}) : tx(L.conj.cj[a])}${b ? " · " + tx(L.conj.dep) : ""}`;
  if(k === "p") return `${tx(A.form.prep)} + ${x.k.slice(1).map(caseName).join(" / ")}`;
  return tx({a:Z.adj, num:Z.num, pr:Z.pron, c:A.form.conj, ad:A.form.adv}[k]);
}
const hzFam = x => ["eu","es","fr"].filter(l => x.d[l] !== "-").map(l => `<span class="hzf"><b>${l}</b> <bdi lang="${l}">${esc(x.d[l])}</bdi></span>`).join(" ");
const hzTimes = x => x.n === 1 ? tx(L.hz.once) : `<bdi>${x.n}</bdi> ${tx(L.hz.times)}`;
/* bi sorta: z = Zesar eta Eutropio, f = mitoak (hitz batzuk bietan daude) / dos colecciones */
const hzDeck = d => { hzInfo(); return L.hz.W.filter(x => d === "f" ? x.f : d === "z" ? x.z : x.t[d]); };
const hzTxt = () => L.testuak.find(T => T.id === HZ.d), hzDk = () => { const T = hzTxt(); return tx(T ? T.title : L.hz.dk[HZ.d]); };
const hzSel = () => `<p class="hzt1"><label for="hzTx">${tx(L.hz.hT)}</label> <select id="hzTx"><option value="">${tx(L.hz.allT)}</option>${["fabulae","narrationes","caesar","eutropius"].map(g => `<optgroup label="${esc(tx(L.itz.groups[g].name))}">${itzOf(g).map(([T]) => `<option value="${T.id}"${HZ.d === T.id ? " selected" : ""}>${esc(tx(T.title).replace(/\*/g, ""))}</option>`).join("")}</optgroup>`).join("")}</select></p>`;
const hzPool = g => hzDeck(HZ.d).filter(x => g === "*" || x.g === g);
const shuf = a => { for(let i = a.length-1; i > 0; i--){ const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]] = [a[j],a[i]]; } return a; };
/* txanda: lehenik huts egindakoak, gero behin asmatuak, gero berriak / primero las falladas, luego las acertadas una vez, luego las nuevas */
function hzDeal(){
  const P = hzPool(HZ.g), of = b => shuf(P.filter(x => (S.v[x.id] || 0) === b)), bad = of(1), mid = of(2), neu = of(0), old = of(3);
  const pick = [...bad.splice(0,5), ...mid.splice(0,3), ...neu, ...mid, ...bad, ...old].slice(0,10);
  HZ.run = {q:shuf(pick), miss:new Set(), n:pick.length, open:false};
}
function hzStat(){
  const Z = L.hz, P = hzPool(HZ.g), c = b => P.filter(x => b.includes(S.v[x.id] || 0)).length, k = c([3]);
  return `<div class="score"><b>${tx(Z.learned)}${kl()} <bdi>${k} / ${P.length}</bdi></b><div class="meter"><i style="width:${Math.round(k/P.length*100)}%"></i></div><span class="note">${tx(Z.doing)}${kl()} ${c([1,2])} · ${tx(Z.fresh)}${kl()} ${c([0])}</span></div>`;
}
function hzCard(){
  const Z = L.hz, R = HZ.run;
  if(!R.q.length){
    const bad = L.hz.W.filter(x => R.miss.has(x.id));
    return `<div class="hzc done"><p><b>${tx(Z.done)}${kl()} <bdi>${R.n - bad.length} / ${R.n}</bdi></b></p>${bad.length ? `<p>${tx(Z.rev)}${kl()}</p><ul>${bad.map(x => `<li><b lang="la" dir="ltr">${esc(x.la)}</b>: ${md(x.m)}</li>`).join("")}</ul>` : ""}<div class="btns"><button class="btn" type="button" data-hz="again">${tx(Z.again)}</button></div></div>`;
  }
  const x = R.q[0], e = x.t[HZ.d] || (HZ.d === "f" ? x.exf : x.ex || x.exf);
  const head = `<p class="note">${tx(Z.left)}${kl()} <bdi>${R.q.length}</bdi></p><p class="hzw" lang="la" dir="ltr">${esc(x.la)}</p><p class="note">${hzKind(x)}</p>`;
  if(!R.open) return `<div class="hzc">${head}<div class="btns"><button class="btn" type="button" data-hz="show">${tx(Z.show)}</button></div></div>`;
  const T = e && L.testuak[e.i], P = e && T.s[e.p], fam = hzFam(x);
  return `<div class="hzc">${head}<p class="hzm">${md(x.m)}</p>${fam ? `<p><b>${tx(Z.fam)}${kl()}</b> ${fam}</p>` : ""}
    ${e ? `<div class="hze"><p><b>${tx(Z.inT)}${kl()}</b> ${hzTimes(x)}</p><p lang="la" dir="ltr"><i>${P.w.map((w,j) => j === e.j ? `<mark>${esc(w.f)}</mark>` : esc(w.f)).join(" ")}</i></p><p>${qt(tx(P.free))}</p><p><button type="button" class="linkb" data-hzgo="${e.i}">${tx(Z.go)}${kl()} ${tx(T.title)}</button></p></div>` : ""}
    <div class="btns"><button class="btn alt" type="button" data-hz="no">${tx(Z.no)}</button><button class="btn" type="button" data-hz="yes">${tx(Z.yes)}</button></div></div>`;
}
function hzAct(a){
  const R = HZ.run;
  if(a === "again") hzDeal();
  else if(a === "show") R.open = true;
  else{
    const x = R.q.shift(); R.open = false;
    if(a === "yes"){ if(!R.miss.has(x.id)) S.v[x.id] = Math.max(2, Math.min(3, (S.v[x.id] || 1) + 1)); }
    else{ R.miss.add(x.id); S.v[x.id] = 1; R.q.splice(Math.min(3, R.q.length), 0, x); }
    save();
  }
  hzDraw();
  document.querySelector("#hzCard .btn:last-child")?.focus({preventScroll:true});
}
function hzDraw(){ document.getElementById("hzStat").innerHTML = hzStat(); document.getElementById("hzCard").innerHTML = hzCard(); }
function hzList(){
  const Z = L.hz, q = norm(HZ.q.trim());
  const rows = Z.W.filter(x => (HZ.lg === "*" || (HZ.lg === "f" ? x.f : x.g === HZ.lg)) && (!q || norm([x.la, tx(x.m), ...Object.values(x.d)].join(" ")).includes(q)));
  if(!rows.length) return `<p class="empty">${tx(Z.none)}</p>`;
  const H = Z.th.map(tx), all = HZ.lg === "*" && !q;
  const hzG = (g, n, tb) => all ? `<details class="vall exd" data-tol="hzg-${g.id}"${TOL.has("hzg-"+g.id) ? " open" : ""}><summary><h3>${tx(g.n)}</h3><span class="exn"><bdi>${n}</bdi> ${tx(Z.words)}</span></summary>${tb}</details>` : `<h3>${tx(g.n)}</h3>${tb}`;
  return `<p class="note"><bdi>${rows.length}</bdi> ${tx(Z.words)}</p>` + Z.groups.map(g => { const R = rows.filter(x => x.g === g.id); return R.length ? hzG(g, R.length, `<div class="scroll"><table class="stack hzt"><thead><tr>${H.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${R.map(x => `<tr><td data-l="${esc(H[0])}"><b lang="la" dir="ltr">${esc(x.la)}</b>${S.v[x.id] === 3 ? ` <span class="hzok" title="${esc(tx(Z.learned))}">✓</span>` : ""}<br><span class="note">${hzKind(x)}</span></td><td data-l="${esc(H[1])}">${md(x.m)}</td><td data-l="${esc(H[2])}">${hzFam(x) || "—"}</td><td data-l="${esc(H[3])}">${x.n ? hzTimes(x) : "—"}</td></tr>`).join("")}</tbody></table></div>`) : ""; }).join("");
}
const hzCov = () => { const Z = L.hz, T = hzTxt(); if(T) return tx(Z.covT).replace("{n}", hzDeck(T.id).length); return HZ.d === "f" ? tx(Z.covF).replace("{n}", hzDeck("f").length) : tx(Z.cov).replace("{n}", hzDeck("z").length).replace("{p}", Math.round(hzInfo().p*10)); };
function hzTo(d){ HZ.d = d; HZ.g = "*"; hzDeal(); }
/* inprimatzeko zerrenda / lista para imprimir */
const hzPrint = () => `<p>${hzDk()}. ${hzCov()}</p>` + L.hz.groups.map(g => { const R = hzDeck(HZ.d).filter(x => x.g === g.id); return R.length ? `<h2>${tx(g.n)}</h2><ul class="phz">${R.map(x => `<li><b lang="la"><bdi>${esc(x.la)}</bdi></b> ${md(x.m)}</li>`).join("")}</ul>` : ""; }).join("");
function hiztegia(){
  const Z = L.hz, I = hzInfo(); if(!HZ.run) hzDeal();
  const pick = (at, cur, more = []) => `<div class="pick" role="group" aria-label="${esc(tx(Z.short))}">${[{id:"*", n:Z.all, c:"c-stone"}, ...Z.groups, ...more].map(g => `<button type="button" class="${g.c}" ${at}="${g.id}" aria-pressed="${cur === g.id}">${tx(g.n)}</button>`).join("")}</div>`;
  return phead("c-mint", tx(Z.title), tx(Z.lead), itzNav("hiztegia") + prtBar(["w","e","k"]), ["lvl_dbh","lvl_b1","lvl_b2"], buru("hiztegia")) + `
  <section class="band"><div class="wrap doc">${h2first(tx(Z.hC))}<p>${md(Z.pC)}</p>
    <h3>${tx(Z.dH)}</h3><div class="pick" role="group" aria-label="${esc(tx(Z.dH))}">${["f","z"].map(d => `<button type="button" class="c-peach" data-hzdk="${d}" aria-pressed="${HZ.d === d}">${tx(Z.dk[d])} <bdi>(${hzDeck(d).length})</bdi></button>`).join("")}</div>${hzSel()}
    <p class="note" id="hzCov">${hzCov()}</p>
    ${hzTxt() ? "" : pick("data-hzg", HZ.g)}<div id="hzStat">${hzStat()}</div><div id="hzCard" aria-live="polite">${hzCard()}</div><div class="btns">${resetBtn("hzv")}</div></div></section>
  <section class="band"><div class="wrap doc">${h2first(tx(Z.hD))}<p>${md(Z.pD)}</p>
    <div class="scroll"><table class="stack"><thead><tr>${Z.tD.map(h => `<th>${tx(h)}</th>`).join("")}</tr></thead><tbody>${Z.D.map(r => `<tr>${r.map((c,j) => `<td data-l="${esc(tx(Z.tD[j]))}" lang="${["la","es","fr","eu"][j]}"><bdi dir="ltr">${j ? esc(c) : `<b>${esc(c)}</b>`}</bdi></td>`).join("")}</tr>`).join("")}</tbody></table></div>
    <p><a href="#prozesuak">${tx(Z.toL)}</a></p>
    <h2>${tx(Z.hN)}</h2>${md(Z.pN)}</div></section>
  <section class="band stone"><div class="wrap doc">${h2first(t("u_prac"))}${tolP()}${tolEx("hz1", Z.h1, Z.p1, "h2")}${tolEx("hz2", Z.h2, Z.p2, "h2")}
    ${tolEx("hz3", `${tx(Z.h1)} (${tx(Z.hF)})`, "", "h2")}${tolEx("hz4", `${tx(Z.h2)} (${tx(Z.hF)})`, "", "h2")}
    <div class="btns" style="margin-top:20px">${resetBtn("hz1,hz2,hz3,hz4")}</div></div></section>
  <section class="band"><div class="wrap doc">${h2first(tx(Z.hL))}
    <div class="tools"><input id="hzFind" type="search" placeholder="${esc(tx(Z.find))}" aria-label="${esc(tx(Z.find))}" autocomplete="off" value="${esc(HZ.q)}"></div>
    ${pick("data-hzl", HZ.lg, [{id:"f", n:Z.lF, c:"c-peach"}])}<div id="hzList">${hzList()}</div></div></section>`;
}

/* ---------- aurrerapena / progreso ---------- */
/* S.r: asmatuak · S.w: huts egindakoak (saiakera kopurua) · S.last: azken unitatea */
let PRC = null, PRGO = "", PRDEL = 0, PRIN = null, PRMS = "";
const nf = n => n.toLocaleString(S.lang === "ar" ? "en" : S.lang === "eu" ? "es" : S.lang, {useGrouping:"always"});
const exSize = k => k === "tl" ? L.tl.all.length : k === "an" ? L.analisia.length : /^or[12]$/.test(k) ? L.or.it.length : L.ariketak[k].length;
function prCat(){
  if(PRC) return PRC;
  const uk = id => L.units[id].ex.map(e => e.k).concat(L.units[id].rk || []).filter(k => k === "tl" || Array.isArray(L.ariketak[k]));
  const un = id => ({id, href:id, keys:id === "kasuak" ? ["ks1","ks2","ks3"] : id === "deklinabideak" ? ["d1","d2","d3"] : uk(id), name:() => gShort(id)});
  const gp = (id, name, us) => ({id, name, us});
  const txt = g => itzOf(g).map(([T,i]) => ({id:T.id, href:g, i, keys:[T.id], name:() => tx(T.title)}));
  const rep = g => ({id:L.itz.rep[g].k, href:g, keys:[L.itz.rep[g].k], name:() => tx(L.itz.rep[g].T)});
  return PRC = [
    gp("gramatika", () => t("s_gram"), GRAM.map(un)),
    gp("ariketak", () => t("s_praktika"), [{id:"e", href:"ariketak", keys:["e1","kf","e2","kt"], name:() => tx(L.pr.forms)}, {id:"an", href:"analisia", keys:["an"], name:() => t("an_T")}, {id:"wr", href:"idatzi", voc:1, wr:1, keys:[], name:() => tx(L.wr.pr)}, {id:"or", href:"ordenatu", keys:["or1","or2"], name:() => tx(L.or.pr)}]),
    gp("fabulae", () => `${t("s_itz")}${kl()} ${tx(L.itz.groups.fabulae.name)}`, txt("fabulae")),
    gp("narrationes", () => `${t("s_itz")}${kl()} ${tx(L.itz.groups.narrationes.name)}`, txt("narrationes")),
    gp("caesar", () => `${t("s_itz")}${kl()} ${tx(L.itz.groups.caesar.name)}`, [rep("caesar"), ...txt("caesar")]),
    gp("eutropius", () => `${t("s_itz")}${kl()} ${tx(L.itz.groups.eutropius.name)}`, [rep("eutropius"), ...txt("eutropius")]),
    gp("hiztegia", () => tx(L.hz.short), [{id:"hzm", href:"hiztegia", voc:"f", keys:[], name:() => `${tx(L.pr.cards)}${kl()} ${tx(L.hz.dk.f)}`}, {id:"hzc", href:"hiztegia", voc:"z", keys:[], name:() => `${tx(L.pr.cards)}${kl()} ${tx(L.hz.dk.z)}`}, {id:"hz", href:"hiztegia", keys:["hz1","hz2","hz3","hz4"], name:() => tx(L.pr.vex)}]),
    gp("latinismoak", () => t("s_latin"), [{id:"ln", href:"latinpraktika", keys:LNK, name:() => tx(L.ln.title)}]),
    gp("fonetika", () => t("s_fon"), FON.map(un)),
    gp("literatura", () => t("s_lit"), LIT.map(un)),
    gp("historia", () => t("s_hist"), [...HIST.map(un), {id:"kr", href:"kronologia", keys:["kr1","kr2","kr3"], name:() => tx(L.kr.short)}]),
    gp("artea", () => t("s_arte"), ART.map(un)),
    gp("mitologia", () => t("s_mito"), [{id:"m", href:"mitologia", keys:["mi1","mi2","mi3","mi4","m1"], name:() => t("s_mito")}])
  ];
}
const prUnits = () => prCat().flatMap(g => g.us);
function prCount(u){
  if(u.wr){ const A = wrAll(), k = A.filter(wrDone).length; return {k, n:A.length, w:0, any:k > 0}; }
  if(u.voc){ const W = u.voc === 1 ? L.hz.W : hzDeck(u.voc), c = b => W.filter(x => S.v[x.id] === b).length; return {k:c(3), n:W.length, w:c(1), any:W.some(x => S.v[x.id])}; }
  let k = 0, n = 0, w = 0;
  u.keys.forEach(x => { const N = exSize(x); n += N; for(let i = 0; i < N; i++){ if(S.r[x+"-"+i]) k++; if(S.w[x+"-"+i]) w++; } });
  return {k, n, w, any:k + w > 0};
}
const prState = c => c.k === c.n ? "done" : c.any ? "half" : "none";
const prBar = (k, n) => `<div class="meter"><i style="width:${n ? Math.round(k/n*100) : 0}%"></i></div>`;
function prTotals(){
  const us = prUnits().filter(u => !u.voc), c = us.map(prCount), s = f => c.reduce((a,x) => a + f(x), 0), v = prCount({voc:1});
  return {k:s(x => x.k), n:s(x => x.n), done:c.filter(x => prState(x) === "done").length, half:c.filter(x => prState(x) === "half").length, none:c.filter(x => prState(x) === "none").length, v, any:v.any || prCount({wr:1}).any || c.some(x => x.any)};
}
/* gomendioak: jarraitu · huts egindakoak · hitzak · hurrengo unitatea (gehienez 3) */
function prRecs(){
  const P = L.pr, U = prUnits().filter(u => !u.voc).map(u => ({u, c:prCount(u)})), v = prCount({voc:1}), R = [], used = new Set();
  const half = U.filter(x => prState(x.c) === "half");
  const last = half.find(x => x.u.id === S.last) || half.slice().sort((a,b) => b.c.k/b.c.n - a.c.k/a.c.n)[0];
  if(last){ R.push({h:P.cont, u:last.u, d:`<bdi>${last.c.k} / ${last.c.n}</bdi>`}); used.add(last.u); }
  const bad = huKeys().length;
  if(bad) R.push({h:P.rev, u:{href:"hutsak", name:() => tx(L.hu.title)}, d:`${tx(P.miss)}${kl()} <bdi>${bad}</bdi>`});
  if(v.w) R.push({h:P.vrev, u:{href:"hiztegia", name:() => tx(L.hz.short)}, d:`${tx(P.words)}${kl()} <bdi>${v.w}</bdi>`});
  if(R.length < 3){
    const at = GRAM.indexOf(S.last), G = U.filter(x => GRAM.includes(x.u.id) && prState(x.c) === "none");
    const nx = G.find(x => GRAM.indexOf(x.u.id) > at) || G[0] || U.find(x => prState(x.c) === "none");
    if(nx) R.push({h:P.next, u:nx.u, d:`<bdi>0 / ${nx.c.n}</bdi>`});
  }
  if(R.length < 3 && !v.w && v.k < v.n) R.push({h:P.cards, u:{href:"hiztegia", name:() => tx(L.hz.short)}, d:`<bdi>${v.k} / ${v.n}</bdi>`});
  return R.slice(0,3);
}
const prLink = (u, cls = "") => u.i != null ? `<button type="button" class="linkb ${cls}" data-hzgo="${u.i}">${u.name()}</button>` : `<a class="${cls}" href="#${u.href}"${typeof u.voc === "string" ? ` data-hzdk="${u.voc}"` : ""}>${u.name()}</a>`;
const prRetry = u => `<button type="button" class="reset" data-prtry="${u.id}">${tx(L.pr.retry)}</button>`;
function prRecsH(){
  const R = prRecs();
  return R.length ? `<div class="prr">${R.map(r => `<div class="prc"><span class="note">${tx(r.h)}</span><b>${prLink(r.u)}</b><span>${r.d}</span></div>`).join("")}</div>` : `<p>${md(L.pr.allok)}</p>`;
}
function prSum(T){
  const P = L.pr;
  return `<div class="prs"><div><b>${tx(P.ex)}${kl()} <bdi>${nf(T.k)} / ${nf(T.n)}</bdi></b>${prBar(T.k, T.n)}</div><div><b>${tx(P.voc)}${kl()} <bdi>${T.v.k} / ${T.v.n}</bdi></b>${prBar(T.v.k, T.v.n)}</div></div>
    <p class="note">${tx(P.done)}${kl()} <bdi>${T.done}</bdi> · ${tx(P.half)}${kl()} <bdi>${T.half}</bdi> · ${tx(P.none)}${kl()} <bdi>${T.none}</bdi></p>`;
}
function prHome(){
  const P = L.pr, T = prTotals();
  return `<section class="band" id="prHome"><div class="wrap"><h2 style="margin-top:0">${tx(P.title)}</h2>${T.any
    ? `${prSum(T)}<h3>${tx(P.now)}</h3>${prRecsH()}<div class="btns" style="margin-top:16px"><a class="btn alt" href="#aurrerapena">${tx(P.see)}</a></div>`
    : `<p>${tx(P.empty)}</p><div class="btns"><a class="btn alt" href="#ariketak">${tx(P.begin)}</a></div>`}</div></section>`;
}
/* kopia: fitxategi batean gorde eta beste gailu batean ireki; kanpotik datorrena garbitu egiten da /
   copia en un archivo para abrirla en otro aparato; lo que llega de fuera se limpia antes de usarlo */
const prHas = () => prTotals().any || Object.values(S.notes).some(x => x && x.trim());
const prCnt = o => ({n:Object.keys(o.r).filter(k => !/^(ans|wr)-/.test(k)).length, m:Object.values(o.notes).filter(x => x.trim()).length});
function prClean(o){
  if(!o || typeof o !== "object" || o.app !== "via-latina" || !o.d || typeof o.d !== "object") return null;
  const f = (x, ok) => Object.fromEntries(Object.entries(x && typeof x === "object" && !Array.isArray(x) ? x : {}).slice(0,20000).filter(([k,v]) => /^[A-Za-z0-9][\w.-]{0,59}$/.test(k) && ok(v))), int = m => v => Number.isInteger(v) && v > 0 && v <= m;
  return {r:f(o.d.r, v => v === 1 || (typeof v === "string" && /^[\p{L}\p{N} ._+-]{1,40}$/u.test(v))), w:f(o.d.w, int(9999)), v:f(o.d.v, int(3)), notes:f(o.d.notes, v => typeof v === "string" && v.length <= 50000), checks:f(o.d.checks, v => v === true || v === 1), last:/^[a-z0-9]{1,30}$/i.test(o.d.last) ? o.d.last : ""};
}
function prSave(){
  const d = new Date(), f = `via-latina-${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}.json`, a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify({app:"via-latina", v:1, d:{r:S.r, w:S.w, v:S.v, notes:S.notes, checks:S.checks, last:S.last}})], {type:"application/json"}));
  a.download = f; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  return tx(L.pr.sav).replace("{f}", `<bdi>${f}</bdi>`);
}
function prJoin(o, only){
  if(only) Object.assign(S, {r:{}, w:{}, v:{}, notes:{}, checks:{}, last:""});
  Object.entries(o.r).forEach(([k,v]) => { if(!S.r[k]) S.r[k] = v; }); Object.assign(S.checks, o.checks);
  ["w","v"].forEach(x => Object.entries(o[x]).forEach(([k,v]) => { S[x][k] = Math.max(S[x][k] || 0, v); }));
  Object.entries(o.notes).forEach(([k,v]) => { const a = S.notes[k] || ""; S.notes[k] = !a.trim() || v.includes(a) ? v : a.includes(v) ? a : a + "\n\n" + v; });
  S.last = o.last || S.last; TL = {}; WR.d = {}; WR.run = null; HZ.run = null; save();
  return tx(L.pr.opn).replace("{n}", `<bdi>${nf(prTotals().k)}</bdi>`);
}
function prRead(file){
  const end = (o, m) => { PRIN = o; PRMS = m; route(false); document.querySelector(o ? "#prAsk button" : "#prMs p")?.focus(); }, no = () => end(null, tx(L.pr.bad));
  if(file.size > 5e6) return no();
  file.text().then(s => { const o = prClean(JSON.parse(s)); if(!o) return no(); prHas() ? end(o, "") : end(null, prJoin(o)); }).catch(no);
}
const prCopy = () => { const P = L.pr, c = PRIN && prCnt(PRIN); return `<h2>${tx(P.hMv)}</h2><p>${tx(P.pMv)}</p>
    ${PRIN ? `<div class="box q" id="prAsk"><p><b>${tx(P.ask).replace("{n}", `<bdi>${nf(c.n)}</bdi>`).replace("{m}", `<bdi>${nf(c.m)}</bdi>`)}</b></p><div class="btns"><button type="button" class="btn" data-prcp="mer">${tx(P.mer)}</button><button type="button" class="btn alt" data-prcp="sub">${tx(P.sub)}</button><button type="button" class="btn alt" data-prcp="no">${tx(P.no)}</button></div></div>`
    : `<div class="btns">${prHas() ? `<button type="button" class="btn" data-prcp="exp">${tx(P.exp)}</button>` : ""}<button type="button" class="btn alt" data-prcp="imp">${tx(P.imp)}</button><input type="file" id="prFile" accept=".json,application/json" aria-label="${esc(tx(P.imp))}" hidden></div>`}
    <div id="prMs" role="status">${PRMS ? `<p tabindex="-1"><b>${PRMS}</b></p>` : ""}</div>`; };
/* inprimatzeko laburpena: hasitako unitateak bakarrik / resumen para imprimir: solo las unidades empezadas */
const prtProg = () => { const P = L.pr, T = prTotals(); return `<p><b>${tx(P.ex)}${kl()}</b> <bdi>${nf(T.k)} / ${nf(T.n)}</bdi> · <b>${tx(P.voc)}${kl()}</b> <bdi>${T.v.k} / ${T.v.n}</bdi></p>` + prCat().map(g => { const R = g.us.map(u => [u, prCount(u)]).filter(([,c]) => c.any); return R.length ? `<h2>${g.name()}</h2><table class="pan prt"><thead><tr><th>${tx(P.rep)}</th><th>${tx(P.done)}</th><th>${tx(P.miss)}</th></tr></thead><tbody>${R.map(([u,c]) => `<tr><td>${u.name()}</td><td><bdi>${c.k} / ${c.n}</bdi></td><td>${c.w || "—"}</td></tr>`).join("")}</tbody></table>` : ""; }).join(""); };
function aurrerapena(){
  const P = L.pr, T = prTotals();
  const groups = prCat().map(g => {
    const C = g.us.map(u => [u, prCount(u)]), ex = C.filter(([u]) => !u.voc), k = ex.reduce((a,[,c]) => a + c.k, 0), n = ex.reduce((a,[,c]) => a + c.n, 0);
    return `<details class="vall exd prg"${C.some(([,c]) => c.any) ? " open" : ""}><summary><span class="prgn">${g.name()}</span> ${prBar(k, n)}<bdi class="exn">${k} / ${n}</bdi></summary>${C.map(([u,c]) => { const s = prState(c);
      return `<div class="prw"><div class="prn">${prLink(u)}</div>${prBar(c.k, c.n)}<bdi class="prk">${c.k} / ${c.n}</bdi><span class="pst ${s}">${tx(P[s])}</span>${c.w ? `<div class="prm"><span>${tx(P.miss)}${kl()} <bdi>${c.w}</bdi></span>${u.voc ? "" : prRetry(u)}</div>` : ""}</div>`; }).join("")}</details>`;
  }).join("");
  return phead("c-butter", tx(P.title), tx(P.lead), T.any ? prtBar(["r"]) : "", ["lvl_dbh","lvl_b1","lvl_b2"]) + `
  <section class="band"><div class="wrap doc">${T.any ? `${prSum(T)}<h2>${tx(P.now)}</h2>${prRecsH()}${huKeys().length ? `<div class="btns" style="margin-top:16px"><a class="btn" href="#hutsak">${tx(L.hu.go)}</a></div>` : ""}` : `<p>${tx(P.empty)}</p>`}
    <h2>${tx(L.gram.unitsH)}</h2><p class="note">${tx(P.retryN)}</p>${groups}
    <p class="note">${tx(P.note)}</p>${prCopy()}</div></section>
  <section class="band stone"><div class="wrap doc">${h2first(tx(P.hDel))}<p>${tx(P.pDel)}</p>
    ${PRDEL ? `<div class="box q" id="prSure"><p><b>${tx(P.sure)}</b></p><div class="btns"><button type="button" class="btn alt" data-prdel="0">${tx(P.no)}</button><button type="button" class="btn" data-prdel="2">${tx(P.yes)}</button></div></div>` : `<button type="button" class="reset" data-prdel="1">${tx(P.del)}</button>`}</div></section>`;
}
/* erantzun bat gorde / anotar una respuesta */
function prMark(key, ok){
  const u = prUnits().find(x => x.keys.includes(key.slice(0, key.lastIndexOf("-"))));
  if(u) S.last = u.id;
  if(!ok && !S.r[key]) S.w[key] = (S.w[key] || 0) + 1;
}
function prTry(id){
  const u = prUnits().find(x => x.id === id), bad = u.keys.flatMap(k => Array.from({length:exSize(k)}, (_,i) => k+"-"+i)).filter(k => S.w[k]);
  bad.forEach(k => { delete S.r[k]; delete S.w[k]; }); save();
  if(u.i != null) ITX[u.href] = u.i;
  PRGO = bad[0] || ""; const o = /^or([12])-(\d+)$/.exec(PRGO); if(o){ OR.i = +o[2]; OR.st = o[1] === "1" ? "a" : "b"; orClr(); }
  if(hid() === u.href && !hsub()){ route(false); goQ(PRGO); PRGO = ""; }
  else location.hash = u.href;
}

/* ---------- hutsak / fallos ---------- */
/* S.w-n dauden galderak, huts gehien dituen unitatetik hasita / las de S.w, empezando por la unidad con más fallos */
const huUnits = () => prUnits().map(u => ({u, ks:u.keys.filter(k => k !== "tl" && k !== "an" && !/^or[12]$/.test(k)).flatMap(k => Array.from({length:exSize(k)}, (_,i) => k+"-"+i).filter(x => S.w[x]))})).filter(x => x.ks.length).sort((a,b) => b.ks.length - a.ks.length);
const huKeys = () => huUnits().flatMap(x => x.ks);
const huCut = key => { const j = key.lastIndexOf("-"); return [key.slice(0,j), +key.slice(j+1)]; };
function huDeal(){
  const K = huKeys(); let q = K.filter(k => !HU.seen[k]);
  if(!q.length){ HU.seen = {}; q = K; }
  HU.q = q.slice(0,10); HU.ok = {}; HU.bad = {}; HU.q.forEach(k => HU.seen[k] = 1);
}
/* galderaren testuingurua: mapa, itzulpeneko esaldia edo aztertzeko perpausa / el contexto que necesita la pregunta */
function huCtx(ex, i, prev){
  const la = s => `<p class="huc" lang="la" dir="ltr"><i>${esc(s)}</i></p>`, T = L.testuak.find(x => x.id === ex);
  if(HQ[ex]) return prev === ex ? "" : hmMute(HQ[ex]);
  if(T) return la(T.s[item(ex,i).p].w.map(w => w.f).join(" "));
  return /^mx[123]$/.test(ex) ? la(L.mx.it[i].s) : "";
}
/* seriearen izenburua eta kontsigna / título y consigna de la serie */
function exTD(ex){
  const e = Object.values(L.units).flatMap(u => u.ex || []).find(x => x.k === ex), M = [...L.mito.ari, ["m1", L.mito.m1T, L.mito.m1D], ...L.kr.ari].find(x => x[0] === ex), Z = L.hz, z = ["hz1","hz2","hz3","hz4"].indexOf(ex), n = LNK.indexOf(ex);
  const [T,D] = e ? [e.T, e.D] : M ? [M[1], M[2]] : L.kp[ex] ? L.kp[ex] : /^e[12]$/.test(ex) ? [t(`p_${ex}T`), t(`p_${ex}D`)] : /^d[123]$/.test(ex) ? [L.decl[ex+"T"], L.decl[ex+"D"]] : z >= 0 ? [z % 2 ? Z.h2 : Z.h1, z % 2 ? Z.p2 : Z.p1] : n >= 0 ? [L.ln.h[n], L.ln.d] : ["", ""];
  return [md(T || "").replace(/^\d+\.\s*/, ""), md(D || "")];
}
const exHead = ex => { const [T,D] = /^mx[123]$/.test(ex) ? ["", ""] : exTD(ex); return T ? `<p class="hut"><b>${T}.</b> ${D}</p>`.replace(/([?!؟…])<\/([a-z]+)>\.<\/b>|([?!؟…])\.<\/b>/, (m,a,g,b) => a ? `${a}</${g}></b>` : `${b}</b>`) : ""; };
/* unitateka / por unidades */
function huList(keys, block){
  const by = new Map(); keys.forEach(k => { const [ex,i] = huCut(k), u = prUnits().find(x => x.keys.includes(ex)); by.has(u) ? by.get(u).push([ex,i]) : by.set(u, [[ex,i]]); });
  return [...by].map(([u,A]) => block(u, A.map(([ex,i],j) => { const p = A[j-1], c = huCtx(ex, i, p?.[0]); return [ex, i, (p?.[0] === ex ? "" : exHead(ex)) + (p && c === huCtx(...p) ? "" : c)]; }))).join("");
}
const huStat = () => `<b>${tx(L.hu.round)}${kl()} <bdi>${Object.keys(HU.ok).length} / ${HU.q.length}</bdi></b>${prBar(Object.keys(HU.ok).length, HU.q.length)}<span class="note">${tx(L.hu.left)}${kl()} <bdi>${huKeys().length}</bdi></span>`;
function hutsak(){
  const P = L.hu, q = HU.q || [];
  const cr = `<nav class="crumb" aria-label="${esc(tx(L.web.here))}"><a href="#hasiera">${tx(L.web.home)}</a><span aria-hidden="true">›</span><a href="#aurrerapena">${tx(L.pr.title)}</a><span aria-hidden="true">›</span><span aria-current="page">${tx(P.title)}</span></nav>`;
  return phead("c-butter", tx(P.title), tx(P.lead), cr + (q.length ? prtBar(["e","k"]) : ""), ["lvl_dbh","lvl_b1","lvl_b2"]) + `
  <section class="band"><div class="wrap doc">${q.length ? `<p>${md(P.how)}</p><div class="score" id="huS">${huStat()}</div>
    ${huList(q, (u,A) => `<h2>${u.name()}</h2><p class="note">${prCat().find(g => g.us.includes(u)).name()} · ${prLink({...u, name:() => tx(P.unit)})}</p>${A.map(([ex,i,c]) => c + (/^mx[123]$/.test(ex) ? `<div class="ex mx">${mxStep(ex,i)}</div>` : exBlock(ex,i))).join("")}`)}
    <div class="btns" style="margin-top:20px"><button type="button" class="btn" data-hunext>${tx(P.next)}</button><a class="btn alt" href="#aurrerapena">${tx(L.pr.title)}</a></div>`
    : `<p><b>${md(P.none)}</b></p><p>${tx(P.noneD)}</p><div class="btns"><a class="btn alt" href="#aurrerapena">${tx(L.pr.title)}</a><a class="btn alt" href="#ariketak">${t("s_praktika")}</a></div>`}</div></section>`;
}
/* erantzuna: lehenengoan asmatuz gero, zerrendatik kanpo / si acierta a la primera, sale de la lista */
function huMark(key, ok){
  if(!ok){ HU.bad[key] = 1; S.w[key] = (S.w[key] || 0) + 1; return ""; }
  if(!HU.ok[key]){ HU.ok[key] = 1; S.r[key] = 1; if(!HU.bad[key]) delete S.w[key]; }
  return `<span class="tr note">${tx(HU.bad[key] ? L.hu.stay : L.hu.out)}</span>`;
}

/* ---------- inprimatzeko orriak / fichas para imprimir ---------- */
/* euskarazko hitz luzeak silabaka zatitzeko marka ikusezinak: nabigatzaile askok ez dakite euskaraz zatitzen (testua justifikatuta dago) /
   guiones opcionales en euskera: muchos navegadores no saben partir palabras en euskera, y el texto va justificado */
const euHy = w => {
  const U = w.match(/tt|ts|tx|tz|dd|ll|rr|[bfgkp][lr]|[dt]r|\p{L}/gu), v = u => /^[aeiouü]$/i.test(u); let o = "", n = 0;
  U.forEach((u,i) => { if(n > 1 && w.length - n > 1 && !v(u) && i && U[i+1] && v(U[i+1])) o += "\u00ad"; o += u; n += u.length; });
  return o;
};
const euHyph = r => { if(S.lang !== "eu" || !r.querySelectorAll) return;
  const w = document.createTreeWalker(r, NodeFilter.SHOW_TEXT), A = [];
  while(w.nextNode()){ const n = w.currentNode, e = n.parentElement; if(/\p{L}{6}/u.test(n.data) && !n.data.includes("\u00ad") && e.closest("p,li,td,dd,blockquote,figcaption,.facts,.opts button,label.ck,.s.nl,.tx") && !e.closest("[lang]:not(html),button:not(.opts button),label:not(.ck),summary,textarea,select,script,.toc,nav,bdi,h1,h2,h3,h4")) A.push(n); }
  A.forEach(n => n.data = n.data.replace(/[\p{L}\p{N}]+/gu, w => /^\p{L}\p{Ll}{5,}$/u.test(w) ? euHy(w) : w)); };
new MutationObserver(M => M.forEach(m => m.addedNodes.forEach(euHyph))).observe(document.body, {childList:true, subtree:true});

const PRT = (S => ({
  b:S("Inprimatu¦Imprimir¦Imprimer¦طباعة"), l:S("Zerrenda osoa¦Lista completa¦Liste complète¦القائمة الكاملة"), lp:S("EBAU 2027ko zerrenda¦Lista de la PAU 2027¦Liste officielle 2027¦قائمة امتحان 2027"), lh:S("Esamoldea|Noiz erabiltzen da?|Adibidea¦Expresión|¿Cuándo se usa?|Ejemplo¦Expression|Quand l’emploie-t-on ?|Exemple¦العبارة|متى تُستعمل؟|مثال"), t:S("Azalpena¦Explicación¦Explication¦الشرح"), e:S("Ariketak¦Ejercicios¦Exercices¦التمارين"), k:S("Erantzunak¦Soluciones¦Corrigé¦الإجابات"),
  a:S("Esaldiak aztertzeko¦Oraciones para analizar¦Phrases à analyser¦جمل للتحليل"), ak:S("Esaldien analisia: erantzunak¦Análisis de las oraciones: soluciones¦Analyse des phrases : corrigé¦تحليل الجمل: الإجابات"),
  n:S("Izena¦Nombre¦Nom¦الاسم"), d:S("Data¦Fecha¦Date¦التاريخ"), x:S("Itxi¦Cerrar¦Fermer¦إغلاق"), w:S("Hiztegia¦Vocabulario¦Vocabulaire¦المفردات"), o:S("Hitza¦Palabra¦Mot¦الكلمة"), r:S("Laburpena¦Resumen¦Résumé¦ملخّص"),
  h:S("Ibilbide-orria¦Hoja de ruta¦Feuille de route¦ورقة المسار"), c:S("Fitxa¦Ficha¦Fiche¦البطاقة")
}))(s => { const p = s.split("¦"); return {eu:p[0], es:p[1], fr:p[2], ar:p[3]}; });
const prtBar = (ks, id = "") => `<div class="prb" role="group" aria-label="${esc(tx(PRT.b))}"><span>${tx(PRT.b)}${kl()}</span>${ks.map(k => `<button type="button" data-prt="${k}:${id}">${tx(PRT[k])}</button>`).join("")}</div>`;
const prtLines = n => `<div class="pln">${"<i></i>".repeat(n)}</div>`;
const prtTask = (k, text, prompt, model) => (text && !k ? `<p class="big" lang="la" dir="ltr"><i>${text}</i></p>` : "") + (k ? md(model) : md(prompt) + prtLines(5));
/* ariketa bat: orrian aukerak laukitxoekin; erantzunetan, zuzena bakarrik */
function prtItem(ex, i, key){
  const it = item(ex,i), lab = optLabel(ex, it, it.a);
  if(key) return `<b>${lab}</b>${it.tr && it.tr !== it.o?.[it.a] ? ` — ${md(it.tr)}` : ""}${it.u ? ` <span class="note">(${it.u.map(gShort).join(" · ")})</span>` : ""}`;
  const h = it.nl ? md(it.s).replace("___", "______________").replace(' loading="lazy"', "") : (() => { let s = esc(it.s);
    if(s.includes("___")) s = s.replace("___", "__________");
    else if(it.w) s = s.replace(new RegExp("(^|[^\\p{L}])(" + esc(it.w).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?!\\p{L})", "iu"), "$1<u>$2</u>");
    return `<bdi lang="la">${ex === "e1" || ex === "e2" ? s : `<i>${s}</i>`}</bdi>`; })();
  const o = ex === "e1" ? ' <span class="pbl"></span>' : `<div class="po">${it.o.map((_,j) => `<span>☐ ${optLabel(ex, it, j)}</span>`).join("")}</div>`;
  return `${h}${it.cue ? ` <span class="note">${md(it.cue)}</span>` : ""}${o}`;
}
const prtSet = (ex, key, is) => `<ol class="pol">${(is || [...L.ariketak[ex].keys()]).map(i => `<li>${prtItem(ex, i, key)}</li>`).join("")}</ol>`;
function prtUnit(id, key){
  const h = (T, D) => `<h2>${md(T)}</h2>${key || !D ? "" : `<p>${md(D)}</p>`}`;
  if(id === "idatzi") return wrPrint(key);
  if(id === "ordenatu") return orPrint(key);
  if(id === "mitologia"){ const M = L.mito; return M.ari.map(([k,T,D]) => h(T, D) + prtSet(k, key)).join("") + h(M.m1T, "") + prtSet("m1", key) + h(M.m2T) + prtTask(key, "", M.m2P, M.m2M); }
  if(id === "hiztegia") return ["hz1","hz2","hz3","hz4"].map((k,i) => h(tx(i % 2 ? L.hz.h2 : L.hz.h1) + (i > 1 ? ` (${tx(L.hz.hF)})` : ""), i < 2 ? tx(i ? L.hz.p2 : L.hz.p1) : "") + prtSet(k, key)).join("");
  if(id === "hutsak") return huList(huKeys(), (u,A) => h(`${prCat().find(g => g.us.includes(u)).name()} · ${u.name()}`, "") + `<ol class="pol">${A.map(([ex,i,c]) => `<li>${key ? "" : c}${prtItem(ex, i, key)}</li>`).join("")}</ol>`);
  if(id === "kronologia") return L.kr.ari.map(([k,T,D]) => h(T, D) + prtSet(k, key)).join("");
  if(id === "latinpraktika") return LNK.map((k,j) => h(L.ln.h[j], tx(L.ln.d).match(/^[^?؟]*[?؟]/)[0]) + prtSet(k, key)).join("") + (key ? "" : h(L.ln.hW) + `<p>${tx(L.ln.pick)} ${LN.q.map(i => `<i lang="la"><bdi>${esc(L.latin[i].la)}</bdi></i>`).join(" · ")}</p>` + prtLines(5));
  if(L.itz.rep[id]){ const E = L.itz.rep[id]; return h(tx(E.T), E.D) + prtSet(E.k, key); }
  if(id === "ebau"){ const V = L.ebau.ev; return (key ? "" : `<p>${md(V.p)}</p><div class="box"><p class="ttext" lang="la" dir="ltr">${V.la}</p><p class="note">${md(V.src)}</p></div>`) + V.it.map((x,i) => `<div class="pit"><h3><bdi>${i+1}.</bdi> ${md(x.q)}${key ? "" : ` <small class="note">(<bdi>${x.m}</bdi> ${tx(V.min)})</small>`}</h3>${key ? md(x.a) : prtLines([9,8,4,5,4,15][i])}</div>`).join(""); }
  if(id === "kasuak") return L.kasuak.ari.map(([k,T,D]) => h(T, D) + prtSet(k, key)).join("");
  if(id === "deklinabideak"){ const D = L.decl; return ["d1","d2","d3"].map(k => h(D[k+"T"], D[k+"D"]) + prtSet(k, key)).join("") + h(D.d4T, D.d4D) + prtTask(key, D.text, D.prompt, D.model); }
  if(id === "ariketak"){ const E = L.ariketak.e3; return ["e1","kf","e2","kt"].map(k => (L.kp[k] ? h(...L.kp[k]) : h(t(`p_${k}T`), t(`p_${k}D`))) + prtSet(k, key)).join("") + h(t("p_e3T"), t("p_e3D")) + prtTask(key, "", E.prompt, E.model); }
  const U = L.units[id], T = U.task;
  return U.ex.map(e => h(e.T, e.D) + (e.x === "mx" ? prtMx(e.lv, key) : e.x === "tl" ? prtTl(key) : (e.x?.startsWith("hq_") && !key ? hmMute(e.x.slice(3)) : "") + prtSet(e.k, key))).join("") + h(T.T) + prtTask(key, T.text, T.prompt, T.model);
}
const prtMx = (lv, key) => L.mx.it.map((c,i) => c.lv !== lv ? "" : `<div class="pit"><p><b>${i+1}.</b> <i lang="la"><bdi>${esc(c.s)}</bdi></i></p>${["mx1","mx2","mx3"].map(k => `<div>${key ? `<span class="note">${md(item(k,i).s)}</span> ` : ""}${prtItem(k, i, key)}</div>`).join("")}</div>`).join("");
const prtTl = key => { let i = 0; return L.tl.levels.map(g => `<h3>${tx(g.h)}</h3><ol class="pol">${g.it.map(() => { const w = L.tl.all[i++];
  return `<li><bdi dir="ltr"><i lang="la">${w.la}</i> → ${key ? w.st.map(x => pzForm(x[0])).join(" → ") : w.st.map(() => '<span class="pbl s"></span>').join(" → ")}</bdi> ${qt(tx(w.m))}</li>`; }).join("")}</ol>`).join(""); };
function prtText(T, key){
  const I = L.itz, Q = L.ariketak[T.id], sn = p => S.lang === "eu" ? `${p+1}. ${tx(I.sent)}` : `${tx(I.sent)} ${p+1}`, seen = new Set();
  const la = P => P.w.map(w => esc(w.f)).join(" ");
  const voc = T.s.flatMap(P => P.w).filter(w => !seen.has(w.lem) && seen.add(w.lem)).map(w => `<span><i lang="la"><bdi>${esc(w.lem)}</bdi></i>: ${md(w.m)}</span>`).join("; ");
  const hz = `<h3>${tx(PRT.w)}</h3><p class="pvo">${voc}</p>`;
  /* A.2: azterketan bezala, laguntzarik gabe / como en el examen, sin ayudas */
  if(T.g === "narrationes" && !key) return `${md(T.ctx)}<div class="box"><p class="ttext" lang="la" dir="ltr">${T.s.map(la).join(" ")}</p></div><h2>${md(L.ebau.ev.it[0].q)}</h2>${prtLines(9)}<h2>${tx(I.hE)}</h2>${md(T.exam.p)}${prtLines(11)}`;
  return (key ? "" : `${md(T.ctx)}<div class="box"><p class="ttext" lang="la" dir="ltr">${T.s.map(la).join(" ")}</p></div>${T.arg ? hz : ""}`) + T.s.map((P,p) => { const is = [...Q.keys()].filter(i => Q[i].p === p);
    return `<div class="pit"><h3>${sn(p)}</h3><p lang="la" dir="ltr"><i>${la(P)}</i></p>${prtSet(T.id, key, is)}${key ? `<p><b>${tx(I.lit)}${kl()}</b> ${tx(P.lit)}</p><p><b>${tx(I.free)}${kl()}</b> ${tx(P.free)}</p>${md(P.n)}` : `<p><b>${tx(I.yours)}</b></p>${prtLines(2)}`}</div>`; }).join("") +
    `<h2>${tx(T.hE || I.hE)}</h2>${key ? md(T.exam.sol) : md(T.exam.p) + prtLines(T.arg ? 4 : 6) + (T.arg ? "" : hz)}`;
}
/* analisia: hitz bakoitzeko lauki hutsak; ez dagozkionak, grisez */
function prtAn(key){
  const A = L.anL, ks = ["form","num","gen","pers","tense","mood","voice","fn"];
  return `<h2>${anName()}</h2>` + anList().map((i,n) => { const it = L.analisia[i];
    let s = it.w.map(w => esc(w.f)).join(" "); if(!/[.!?]$/.test(s)) s += ".";
    const top = `<p><b>${n+1}.</b> <i lang="la"><bdi>${s}</bdi></i></p>`;
    if(key) return `<div class="pit">${top}<ul>${it.w.map(w => `<li><b lang="la">${esc(aClean(w.f))}</b>: ${anDesc(w)} — <b>${tx(A.func[w.fn])}</b></li>`).join("")}${it.sub.map(x => `<li><i lang="la">${esc(x.f)}</i>: ${aSub(x)} — <b>${tx(A.sfn[x.fn])}</b></li>`).join("")}</ul>${md(it.n)}<p><b>${t("an_tr")}${kl()}</b> ${qt(md(it.tr))}</p></div>`;
    return `<div class="pit">${top}<table class="pan"><thead><tr><th>${tx(PRT.o)}</th>${ks.map(k => `<th>${t("an_"+k)}</th>`).join("")}</tr></thead><tbody>${it.w.map(w => `<tr><td lang="la">${esc(aClean(w.f))}</td>${ks.map(k => `<td${aKeys(w).includes(k) ? "" : ' class="na"'}></td>`).join("")}</tr>`).join("")}</tbody></table>${it.sub.length ? `<table class="pan"><thead><tr><th>${t("an_clause")}</th><th>${t("an_stype")}</th><th>${t("an_sfn")}</th></tr></thead><tbody>${"<tr><td></td><td></td><td></td></tr>".repeat(it.sub.length)}</tbody></table>` : ""}<p><b>${t("an_tr")}${kl()}</b></p>${prtLines(1)}</div>`; }).join("");
}
function prtTheory(id){
  const d = document.createElement("div");
  [...main.querySelectorAll("section.band")].slice(0, id === "deklinabideak" ? 2 : 1).forEach(s => d.append(...[...s.querySelector(".wrap").cloneNode(true).childNodes]));
  d.querySelectorAll(".egb").forEach(x => x.previousElementSibling?.matches("h2") && x.previousElementSibling.remove());
  d.querySelectorAll(".pick,.btns,.tools,.egb,.gt2,.ut2,.prb,.kzp,#paradigm,#conj,#gt,button.reset").forEach(x => x.remove());
  d.querySelectorAll(".sekb").forEach(x => x.remove()); d.querySelectorAll("details.sek").forEach(x => { x.firstElementChild.replaceWith(...x.firstElementChild.childNodes); x.replaceWith(...x.childNodes); });
  d.querySelectorAll("details").forEach(x => x.open = true);
  d.querySelectorAll("[id]").forEach(x => x.removeAttribute("id"));
  d.querySelectorAll("input[type=checkbox]").forEach(x => { x.removeAttribute("checked"); x.removeAttribute("data-ck"); x.disabled = true; });
  return d.innerHTML;
}
let PRTY = 0, PRTB = null;
function prtOpen(k, tid, btn){
  const id = hid(), T = tid && L.testuak.find(x => x.id === tid), key = k === "k" || k === "ak";
  const ttl = k === "c" ? saWho(L.bilbo.stops[BF.s]) : T ? tx(T.title) : id === "ebau" ? tx(key ? L.ebau.ev.h : L.ebau.ev.hP) : main.querySelector("h1").innerHTML;
  const body = k === "h" ? prtRuta() : k === "c" ? prtFitxa() : k === "r" ? prtProg() : k === "w" ? hzPrint() : k[0] === "l" ? latPrint(k === "lp") : k === "t" ? prtTheory(id) : k[0] === "a" ? prtAn(key) : T ? prtText(T, key) : prtUnit(id, key);
  const el = document.createElement("div"); el.id = "prn";
  el.innerHTML = `<div class="pbar"><button type="button" class="btn" data-prx="p">${tx(PRT.b)}</button><button type="button" class="btn alt" data-prx="x">${tx(PRT.x)}</button></div>
    <article class="k-${k}"><p class="phd">Via Latina · ${tx(PRT[k])}</p><h1>${ttl}</h1>${["e","a","r","h","c"].includes(k) ? `<p class="pnm">${tx(PRT.n)}${kl()} <span></span> ${tx(PRT.d)}${kl()} <span class="s"></span></p>` : ""}${body}</article>`;
  PRTY = scrollY; PRTB = btn; prtClose(1); document.body.append(el); document.body.classList.add("prn"); scrollTo(0,0);
  el.addEventListener("click", e => { const x = e.target.closest("[data-prx]"); if(x) x.dataset.prx === "p" ? window.print() : prtClose(); else if(e.target.closest("a")) prtClose(1); });
  el.querySelector("button").focus({preventScroll:true});
}
function prtClose(quiet){
  const el = document.getElementById("prn"); if(!el) return;
  el.remove(); document.body.classList.remove("prn");
  scrollTo(0, PRTY); if(!quiet) PRTB?.focus({preventScroll:true});
}
document.addEventListener("keydown", e => { if(e.key === "Escape") prtClose(); });
window.addEventListener("hashchange", () => prtClose(1));

/* ---------- bilaketa orokorra / buscador general ---------- */
/* indizea: orri guztiak uneko hizkuntzan sortzen dira memorian eta izenburuka zatitzen; ariketak eta ereduak kanpo */
const BL = {q:"", lang:"", ix:null, hit:[], go:null}, BLH = "h2,h3:not(.lg h3),h4,.proz>summary";
/* arabieraz izen batzuk bi eratara idazten dira / en árabe algunos nombres se escriben de dos formas */
/* azterketako galderen kodeak (A.2, B.3) hitz bakarra dira / los códigos de pregunta del examen son una sola palabra */
const BLK = /^[abc]\d$/;
const blW = q => norm(q).replace(/هانيبال/g, "حنبعل").replace(/اوغسطس/g, "اغسطس").replace(/(^|[^\p{L}\p{N}])([abc])\.\s?(\d)(?![\p{L}\p{N}])/gu, "$1$2$3").split(/[^\p{L}\p{N}]+/u).filter(Boolean);
const blQ = q => { const a = blW(q), st = L.bl.stop[S.lang].split(" ").map(norm), b = a.filter(x => !st.includes(x)); return b.length ? b : a; };
/* bi hitz «berdinak» dira erroa berdina badute (declinación ~ declinaciones) / dos palabras valen si comparten la raíz */
const blAl = x => x.replace(/^(?:وال|بال|ال)(?=..)/, "");
const blSim = (k, a) => { k = blAl(k); a = blAl(a); if(k === a || (k.length > 3 && a.startsWith(k))) return true; let c = 0; while(c < k.length && k[c] === a[c]) c++; return c >= Math.max(Math.min(4, a.length), Math.max(k.length, a.length) - 3) && a.length > 3; };
const blAlias = ks => { const o = {}; for(const id in L.bl.alias){ let v = 0; const all = new Set(); tx(L.bl.alias[id]).split(/[,،]/).forEach(f => { const p = blW(f); if(!p.length || !p.every(a => ks.some(k => blSim(k, a)))) return; ks.forEach(k => p.some(a => blSim(k, a)) && all.add(k)); v = Math.max(v, p.length * 10 + (p.every(a => ks.includes(a)) ? 2 : 0)); }); if(v) o[id] = v + all.size * 10; } const m = Math.max(0, ...Object.values(o)); return Object.fromEntries(Object.entries(o).filter(x => x[1] >= m - 9).sort((a,b) => b[1] - a[1]).slice(0,4)); };
/* letra bat edo bi oker: webguneko hitzik hurbilena / una o dos letras mal: la palabra más cercana de la web */
const blLev = (a, b, m) => { if(Math.abs(a.length - b.length) > m) return 9; let p = Array.from({length:b.length + 1}, (_,j) => j); for(let i = 1; i <= a.length; i++){ const q = [i]; let lo = i; for(let j = 1; j <= b.length; j++){ q[j] = Math.min(p[j] + 1, q[j-1] + 1, p[j-1] + (a[i-1] === b[j-1] ? 0 : 1)); lo = Math.min(lo, q[j]); } if(lo > m) return 9; p = q; } return p[b.length]; };
function blNear(k){
  const X = blIndex(); if(k.length < 4 || /\d/.test(k)) return k;
  if(!X.voc){ X.voc = new Map(); [...X.pages.flatMap(p => [p.nt, ...p.sec.map(s => s.nh + " " + s.nx)]), ...X.words.map(w => w.n), norm(Object.values(L.bl.alias).map(tx).join(" "))].forEach(t => t.split(/[^\p{L}]+/u).forEach(x => { if(x.length > 3) X.voc.set(x, (X.voc.get(x) || 0) + 1); })); }
  for(const x of X.voc.keys()) if(x.startsWith(k)) return k;
  let best = k, d = 9, n = 0; const m = k.length > 7 ? 2 : 1;
  for(const [x,c] of X.voc){ const e = blLev(k, x, m); if(e < d || (e === d && e < 9 && c > n)){ best = x; d = e; n = c; } }
  return best;
}
function blIndex(){
  if(BL.ix && BL.lang === S.lang) return BL.ix;
  const pages = [], words = [];
  Object.keys(VIEWS).forEach(id => {
    if(["hasiera","bilaketa"].includes(id)) return;
    const T = document.createElement("template"); T.innerHTML = VIEWS[id]();
    const D = T.content, title = D.querySelector("h1").textContent.trim(), sec = [{h:title, i:-1, x:""}], lead = D.querySelector(".lead,h1+p")?.textContent.trim() || "";
    if(["aurrerapena","hutsak","gramatika","fonetika","literatura","historia","artea"].includes(id)){ pages.push({id, title, lead, nt:norm(title), sec:[]}); return; }
    D.querySelectorAll(BLH).forEach((h,i) => h.dataset.hi = i);
    D.querySelectorAll(".cov,.krc li a,.gnav,.crumb,.unav,.pnav,.prb,.pbar,.btns,.ex,.tags,.pick,.score,.chips,.tools,.egb,.check,.saved+details,textarea,button,select,label,svg,h1,.exf,.fewb,#itzB,#hzCard,#hzStat,#hzList,#ehList,.exn").forEach(e => e.remove());
    D.querySelectorAll("p,li,td,th,div,h2,h3,h4,summary,tr,figcaption,br,.hleg b,.hleg i,.htl b,.krc b,.ph b,.ph span,.lgw i,.lgw span,.stop span,.stop b").forEach(e => e.tagName === "BR" ? e.after(" ") : e.append(" "));
    const w = document.createTreeWalker(D, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT); let head = null;
    while(w.nextNode()){
      const n = w.currentNode;
      if(n.nodeType === 1){ if(n.dataset.hi){ head = n; sec.push({h:n.textContent.replace(/\s+/g," ").trim(), i:+n.dataset.hi, x:""}); } }
      else if(!head?.contains(n)) sec[sec.length-1].x += n.data;
    }
    sec.forEach(s => { s.x = s.x.replace(/\s+/g," ").trim(); s.nh = norm(s.h); s.nx = norm(s.x); });
    pages.push({id, title, lead, nt:norm(title), sec});
  });
  const plain = s => tx(s).replace(/\*|<[^>]+>/g, "");
  const add = (k, id, la, x, o, n = "") => words.push({k, id, la, x, o, nl:norm(la), n:norm(`${la} ${x} ${n}`)});
  L.hz.W.forEach(x => add("hz", "hiztegia", x.la, plain(x.m), {inp:"hzFind", v:x.la}));
  L.latin.forEach(x => add("latin", "latinismoak", x.la, plain(x.lit), {inp:"bilatu", v:x.la}));
  ["gz","eh"].forEach(b => L[b].words.forEach(x => add(b, b === "gz" ? "bilakaera" : "euskara", x.la, "→ " + x.eu, {inp:"ehFind", v:x.la})));
  L.testuak.forEach((x,i) => add("txt", x.g, tx(x.title), x.s.map(P => P.w.map(w => w.f).join(" ")).join(" "), {txt:i}));
  BL.lang = S.lang;
  return BL.ix = {pages, words};
}
/* hitz-hasieran bilatzen da; arabieraz, edonon (artikulua itsatsita doa) */
const blRe = k => BLK.test(k) ? new RegExp(`(^|[^\\p{L}\\p{N}])${k[0]}\\.?${k[1]}(?![\\p{L}\\p{N}])`, "gu") : new RegExp((S.lang === "ar" ? "()" : "(^|[^\\p{L}\\p{N}])") + k, "gu");
function blMark(s, ks, len){
  let n = "", at = []; for(let i = 0; i < s.length; i++) for(const c of norm(s[i])){ n += c; at.push(i); }
  const on = new Set(); let first = -1;
  ks.forEach(k => { for(const m of n.matchAll(blRe(k))){ const p = m.index + m[1].length; if(first < 0 || p < first) first = p; for(let j = 0; j < m[0].length - m[1].length; j++) on.add(at[p + j]); } });
  let a = 0, b = s.length;
  if(len && b > len){ a = Math.max(0, (first < 0 ? 0 : at[first]) - 60); if(a) a = s.indexOf(" ", a) + 1; b = Math.min(b, a + len); if(b < s.length) b = Math.max(s.lastIndexOf(" ", b), a + 1); }
  let o = a ? "… " : "", open = false;
  for(let i = a; i < b; i++){ const y = on.has(i); if(y !== open){ o += y ? "<mark>" : "</mark>"; open = y; } o += esc(s[i]); }
  return o + (open ? "</mark>" : "") + (b < s.length ? " …" : "");
}
function blFind(ks, raw, any){
  const {pages, words} = blIndex(), re = ks.map(blRe), cnt = s => re.filter(r => (r.lastIndex = 0, r.test(s))).length, need = any ? 1 : ks.length, has = s => cnt(s) >= need, all = ks.join(" "), al = any ? {} : blAlias(ks);
  const W = any ? [] : words.filter(w => has(w.n)).map(w => ({w, p:(w.nl === all || w.nl === raw ? 0 : w.nl.split(/[ ,]/)[0] === all ? 1 : has(w.nl) ? 2 : 3)})).sort((a,b) => a.p - b.p);
  const P = pages.map(p => {
    const val = s => (s.i < 0 && has(p.nt) ? 90 : 0) + cnt(s.nh) * 40 / ks.length + (s.nx.includes(all) || s.nh.includes(all) || s.nh.includes(raw) || s.nx.includes(raw) ? 20 : 0) + cnt(p.nt) * 10 + (any ? cnt(`${s.nh} ${s.nx}`) * 60 : 0);
    let sec = p.sec.filter(s => has(`${s.nh} ${s.nx}`) || (cnt(s.nh) && has(`${p.nt} ${s.nh}`))).map(s => ({s, v:val(s)})).sort((a,b) => b.v - a.v), v = sec[0]?.v ?? -1;
    if(al[p.id]){ v = 1000 + al[p.id] * 10 + Math.max(0, v); if(!sec.length){ const h = p.sec.filter(s => s.i >= 0 && cnt(s.nh)), g = L.bl.ord.findIndex((o,i) => o.split(" ").map(norm).some(x => ks.includes(x)) || ks.some(k => k.replace(/[ªº]$/, "") === String(i + 1))) + 1, o = g ? h.filter(s => new RegExp(`(^|\\D)${g}(\\D|$)`).test(s.nh)) : []; sec = (o.length ? o : h).slice(0,3).map(s => ({s, v:0})); } if(!sec.length) sec = [{s:{i:-1, x:p.lead}, v:0}]; }
    return {p, sec, v};
  }).filter(x => x.v >= 0).sort((a,b) => b.v - a.v);
  return {W, P, al:Object.keys(al).length, tot:W.length + P.reduce((a,x) => a + x.sec.length, 0)};
}
function blOut(){
  const B = L.bl; let ks = blQ(BL.q), note = ""; BL.hit = [];
  const exs = `<p class="blx">${tx(B.ex)} ${B.exs[S.lang].map(x => `<button type="button" class="reset" data-blq="${esc(x)}">${esc(x)}</button>`).join(" ")}</p>`;
  if(!ks.length || ks.join("").length < 2) return exs;
  const raw = blW(BL.q).join(" "); let R = blFind(ks, raw);
  if(!R.tot){ const k2 = ks.map(blNear); if(k2.join() !== ks.join()){ const R2 = blFind(k2, k2.join(" ")); if(R2.tot || k2.length > 1){ ks = k2; R = R2; note = `${tx(B.fix)} <b>${esc(k2.join(" "))}</b>`; } } }
  if(!R.tot && ks.length > 1){ R = blFind(ks, raw, true); note = tx(B.any); }
  const {W, P, al, tot} = R;
  if(!tot) return `<p class="empty">${tx(B.none)}</p>${exs}`;
  const link = (id, o, h) => `<a href="#${id}" data-bl="${BL.hit.push(o) - 1}">${h}</a>`;
  const hw = W.slice(0,8).map(({w}) => `<li>${link(w.id, w.o, `<bdi${w.k === "txt" ? "" : ' lang="la"'}>${blMark(w.la, ks)}</bdi>`)} <bdi>${blMark(w.x, ks, 110)}</bdi> <small>${tx(B.kind[w.k])}</small></li>`).join("");
  const hp = P.slice(0,15).map(({p, sec}) => `<li><h3>${link(p.id, {}, blMark(p.title, ks))}</h3><ul>${sec.slice(0,3).map(({s}) => `<li>${s.i < 0 ? "" : link(p.id, {i:s.i}, blMark(s.h, ks)) + (s.x ? "<br>" : "")}<span>${blMark(s.x, ks, 170)}</span></li>`).join("")}</ul></li>`).join("");
  const H = [hw ? `<h2>${tx(B.words)}</h2><ul class="blw">${hw}</ul>` : "", hp ? `<h2>${tx(B.pages)}</h2><ul class="blp">${hp}</ul>` : ""]; if(al) H.reverse();
  return `<p class="count" role="status"><bdi>${tot}</bdi> ${tx(tot === 1 ? B.n1 : B.n)}${note ? `<span class="bln">${note}</span>` : ""}</p>${H.join("")}` + (W.length > 8 || P.length > 15 ? `<p class="note">${tx(B.more)}</p>` : "");
}
const blForm = id => `<form class="tools blf" role="search" data-blf><input id="${id}" type="search" placeholder="${esc(tx(L.bl.ph))}" aria-label="${esc(tx(L.bl.title))}" autocomplete="off" value="${id === "blFind" ? esc(BL.q) : ""}"><button class="btn">${tx(L.bl.go)}</button></form>`;
const bilaketa = () => `<section class="phead c-sky"><div class="wrap"><h1>${tx(L.bl.title)}</h1><p class="lead">${tx(L.bl.lead)}</p>${blForm("blFind")}</div></section><section class="band"><div class="wrap doc bl" id="blOut">${blOut()}</div></section>`;
/* emaitza batean sakatu ondoren: leku zehatzera / al pulsar un resultado: al lugar exacto */
const blFlash = e => { const fw = e.closest("[data-few]"); if(fw) fewOpen(fw.dataset.few); for(let d = e.closest("details"); d; d = d.parentElement.closest("details")) d.open = true; e.scrollIntoView({block:"start"}); if(e.tagName !== "SUMMARY") e.tabIndex = -1; e.focus({preventScroll:true}); e.classList.add("blon"); setTimeout(() => e.classList.remove("blon"), 2500); };
function blGo(){
  const o = BL.go; BL.go = null; if(!o) return;
  if(o.inp){ const e = document.getElementById(o.inp); if(e){ e.value = o.v; e.dispatchEvent(new Event("input", {bubbles:true})); e.scrollIntoView({block:"center"}); } }
  else if(o.txt != null) document.getElementById("itzT")?.scrollIntoView();
  else if(o.i != null){ const e = [...main.querySelectorAll(BLH)][o.i]; if(e) blFlash(e); }
}
/* aurkibidea: bakarra eta berdina orrialde guztietan / índice: uno solo e igual en todas las páginas.
   Atal-orrietan, multzoak edo unitateak / en las páginas de sección, los bloques o las unidades */
const PORT = ["fonetika","literatura","artea","itzulpena"];
const tocH = () => [...main.querySelectorAll(main.querySelector(".gset") ? ".gset>h3,.band>.wrap.doc>h2" : main.dataset.port ? ".band>.wrap.doc>h2" : ".band h2")];
const tocLi = H => H.map((h,i) => `<li><button type="button" data-toc="${i}">${h.innerHTML.replace(/^\s*\d+\.\s+/, "")}</button></li>`).join("");
const WIDE = matchMedia("(min-width:1200px)");
/* taula txikiak: mugikorrean ere taula, ez pilatuta / tablas pequeñas: en el móvil siguen siendo tabla */
const tbMini = () => main.querySelectorAll("table.stack:has(thead)").forEach(T => { const w = [], z = []; for(const R of T.rows) [...R.cells].forEach((c,i) => { const m = Math.max(...c.textContent.split(/\s+/).map(x => x.length)); z[i] = Math.max(z[i] || 0, m); w[i] = Math.max(w[i] || 0, R.parentElement.tagName === "THEAD" ? m : c.textContent.trim().length); }); if(!T.matches(".hzt") && w.length > 2 && w.length < 6 && z.reduce((a,b) => a + b, 0) <= 38 && w.reduce((a,b) => a + b, 0) <= 68 && Math.max(...w) <= 36) T.classList.replace("stack", "mini"); });
/* mugikorrean, unitatearen atalak tolestuta: aurkibide gisa balio dute / en el móvil, los apartados de la unidad plegados: sirven de índice */
const NARROW = matchMedia("(max-width:699px)"), SEKT = {o:{eu:"Ireki atal guztiak", es:"Abrir todos los apartados", fr:"Ouvrir toutes les sections", ar:"فتح كلّ الأقسام"}, c:{eu:"Itxi atal guztiak", es:"Cerrar todos los apartados", fr:"Fermer toutes les sections", ar:"إغلاق كلّ الأقسام"}};
function sekOff(){ main.classList.remove("seks"); main.querySelector(".sekb")?.remove(); main.querySelectorAll("details.sek").forEach(d => { d.firstElementChild.replaceWith(...d.firstElementChild.childNodes); d.replaceWith(...d.childNodes); }); }
let SEKL = "";
function sekDraw(id){
  const first = id !== SEKL; SEKL = id; main.classList.remove("seks"); if(!NARROW.matches || !L.units[id]) return;
  const W = main.querySelector(".band:not(.stone)>.wrap"), H = [...W.children].filter(e => e.tagName === "H2"); if(H.length < 4) return;
  if(first) TOL.add("sek0");
  H.forEach((h,i) => { const d = document.createElement("details"), y = document.createElement("summary"); d.className = "sek"; d.dataset.tol = "sek"+i; d.open = TOL.has("sek"+i);
    h.before(d); let e = h.nextSibling; y.append(h); d.append(y); while(e && e.nodeName !== "H2"){ const n = e.nextSibling; d.append(e); e = n; } });
  const b = document.createElement("p"); b.className = "sekb"; b.innerHTML = `<button type="button" class="lnk" data-seka>${tx(SEKT.o)}</button>`; H[0].closest("details").before(b); main.classList.add("seks"); sekLab();
}
const sekAll = () => [...main.querySelectorAll("details.sek")], sekLab = () => { const b = main.querySelector("[data-seka]"); if(b) b.textContent = tx(SEKT[sekAll().every(d => d.open) ? "c" : "o"]); };
main.addEventListener("toggle", e => { if(e.target.matches?.(".sek")) sekLab(); }, true);
NARROW.addEventListener("change", () => { if(NARROW.matches) sekDraw(hid()); else sekOff(); });
function tocDraw(id){
  main.classList.remove("sided"); if(PORT.includes(id)) main.dataset.port = id; else delete main.dataset.port;
  const H = tocH(), A = main.dataset.port ? [...main.querySelectorAll(".band .cards>a.card")] : [];
  if(H.length + A.length < 2 || main.querySelector("#blOut,.hero,#lcount")) return;
  const d = document.createElement("details"), bands = [...main.querySelectorAll(".band")];
  d.className = H.length + A.length < 4 ? "toc few" : "toc"; d.open = WIDE.matches;
  d.innerHTML = `<summary>${tx(L.bl.toc)}</summary><ol>${A.map(a => `<li><a href="${a.getAttribute("href")}">${a.querySelector(".tx b").innerHTML.replace(/^<bdi>\d+\.<\/bdi>\s*/, "")}</a></li>`).join("")}${tocLi(H)}</ol>`;
  /* pantaila zabaletan, alboko zutabe finkoa / en pantallas anchas, columna lateral fija */
  const pg = document.createElement("div"), as = document.createElement("aside"); pg.className = "page"; as.className = "side"; as.append(d);
  const rest = []; for(let e = bands[0]; e; e = e.nextElementSibling) rest.push(e);
  bands[0].before(pg); pg.append(as, ...rest); main.classList.add("sided"); spy();
}
WIDE.addEventListener("change", () => { const d = main.querySelector(".side>.toc"); if(d) d.open = WIDE.matches; });
let SPYT = 0;
function spy(){ SPYT = 0;
  const B = main.querySelectorAll(".side [data-toc]"); if(!B.length || !WIDE.matches) return;
  const H = tocH(); let k = main.dataset.port ? -1 : 0; H.forEach((h,i) => { if(h.getBoundingClientRect().top < 170) k = i; });
  B.forEach((b,i) => { if(i === k){ if(!b.hasAttribute("aria-current")){ b.setAttribute("aria-current","true"); const o = b.closest(".toc"), y = b.offsetTop; if(y < o.scrollTop + 30 || y > o.scrollTop + o.clientHeight - 60) o.scrollTop = y - o.clientHeight/2; } } else b.removeAttribute("aria-current"); });
}
addEventListener("scroll", () => { if(!SPYT) SPYT = requestAnimationFrame(spy); }, {passive:true});

const VIEWS = {hasiera:home, bilaketa, idatzi, analisia, ordenatu, latinpraktika, kronologia, gramatika:() => gram("gramatika"), fonetika:() => gram("fonetika"), literatura:() => gram("literatura"), historia:() => gram("historia"), artea:() => gram("artea"), kasuak:theory, deklinabideak:decl, ariketak:practice, mitologia:myth, bilbo:sa, latinismoak:latin, ebau, itzulpena:itzuli, caesar:() => itzGroup("caesar"), eutropius:() => itzGroup("eutropius"), fabulae:() => itzGroup("fabulae"), narrationes:() => itzGroup("narrationes"), hiztegia, aurrerapena, hutsak, buruz};
Object.keys(L.units).forEach(k => VIEWS[k] = () => unit(k));
/* helbide okerra: abisua eta antzekoena / dirección equivocada: aviso y la página más parecida */
const EZD = {h:{eu:"Orri hau ez dago", es:"Esta página no existe", fr:"Cette page n’existe pas", ar:"هذه الصفحة غير موجودة"}, p:{eu:"Baliteke esteka gaizki idatzita edo osatu gabe egotea.", es:"Puede que el enlace esté mal escrito o incompleto.", fr:"Le lien est peut-être mal écrit ou incomplet.", ar:"قد يكون الرابط مكتوبًا بشكل خاطئ أو ناقصًا."}, n:{eu:"Agian hau bilatzen zenuen:", es:"Quizá buscabas:", fr:"Tu cherchais peut-être :", ar:"ربما كنت تبحث عن:"}, a:{eu:"Azala", es:"Portada", fr:"Accueil", ar:"الصفحة الرئيسية"}};
function ezDago(h){
  let g = "", d = 3; h = norm(h); Object.keys(VIEWS).forEach(k => { const e = blLev(h, k, 2); if(e < d){ d = e; g = k; } });
  if(g){ const T = document.createElement("template"); T.innerHTML = VIEWS[g](); g = `<p>${tx(EZD.n)} <a href="#${g}"><b>${T.content.querySelector("h1").innerHTML}</b></a></p>`; }
  return `<section class="phead c-sky"><div class="wrap"><h1>${tx(EZD.h)}</h1><p class="lead">${tx(EZD.p)}</p>${g}${blForm("nfFind")}<div class="btns" style="margin-top:20px"><a class="btn alt" href="#hasiera">${tx(EZD.a)}</a></div></div></section>`;
}
/* atzera egitean, utzitako lekura itzuli: historiako sarrera bakoitzaren tokia eta irekita zeudenak /
   al volver atrás, al mismo sitio: posición y apartados abiertos de cada entrada del historial */
try{ history.scrollRestoration = "manual"; }catch(e){}
let LK = "", LEKU = {}; try{ LEKU = JSON.parse(sessionStorage.getItem("vl-leku")) || {}; }catch(e){}
const lkKeep = () => { if(LK) LEKU[LK] = {y:document.getElementById("prn") ? PRTY : Math.round(scrollY), t:[...TOL], d:Date.now()}; };
const lkSave = () => { lkKeep(); const K = Object.keys(LEKU).sort((a,b) => LEKU[b].d - LEKU[a].d).slice(0,40); try{ sessionStorage.setItem("vl-leku", JSON.stringify(Object.fromEntries(K.map(k => [k, LEKU[k]])))); }catch(e){} };
function lkIn(){
  TOL.clear(); LK = history.state?.k || ""; const P = LEKU[LK];
  if(!LK){ LK = Date.now().toString(36) + Math.random().toString(36).slice(2,6); try{ history.replaceState({k:LK}, ""); }catch(e){} }
  if(P){ P.t.forEach(x => TOL.add(x)); SEKL = hid(); }
  return P;
}
const lkOut = P => P ? scrollTo({top:P.y, behavior:"instant"}) : subGo();
addEventListener("pagehide", lkSave); document.addEventListener("visibilitychange", () => { if(document.hidden) lkSave(); });
/* ariketa zehatz baterako esteka / enlace a un ejercicio concreto */
function subSet(){
  const s = hsub(), T = s && L.testuak.find(x => s === x.id || s.startsWith(x.id+"-")); if(!s) return;
  if(T) ITX[T.g] = L.testuak.indexOf(T);
  if(hid() === "ordenatu"){ const o = /^or-(\d+)$/.exec(s); if(o && L.or.it[o[1]-1]){ OR.i = o[1]-1; OR.st = "a"; orClr(); } }
  if(hid() === "analisia"){ const q = /^an-(\d+)$/.exec(s), n = /^n([1-9])$/.exec(s); if(ANT[s]) AN.ty = s; else if(q && L.analisia[q[1]]){ AN.ty = ""; AN.lv = L.analisia[q[1]].lv; } else if(n && L.anL.lvl[n[1]-1]){ AN.ty = ""; AN.lv = n[1]-1; } }
}
function subGo(){
  const s = hsub(); if(!s) return;
  if(hid() === "analisia" && !/^an-/.test(s)){ const e = document.getElementById("anH"); if(e) blFlash(e); return; }
  if(hid() === "ordenatu"){ const e = document.querySelector(".orx"); if(e) blFlash(e); return; }
  const q = document.getElementById(s), m = document.getElementById("m-"+s), e = q && main.contains(q) ? q : m && (m.closest("details.exd:not(.psd)")?.querySelector("summary") || m);
  if(e){ const d = e.tagName === "SUMMARY" && e.parentElement; if(d) d.open = true; blFlash(e); }
}
async function lkCopy(b){
  const x = b.dataset.lk, u = location.origin + location.pathname + "#" + hid() + "/" + (x === "or" ? "or-" + (OR.i + 1) : x === "an" ? AN.ty || "n" + (AN.lv + 1) : x);
  try{ await navigator.clipboard.writeText(u); b.textContent = tx(EXF.lkd); }
  catch(e){ const i = document.createElement("input"); i.readOnly = true; i.value = u; i.className = "lki"; i.setAttribute("aria-label", tx(EXF.lk)); b.replaceWith(i); i.focus(); i.select(); }
}
function route(scroll){
  const h = hid(), id = Object.hasOwn(VIEWS, h) ? h : h ? "" : "hasiera";
  if(id !== "hutsak") HU.q = null; else if(!HU.q) huDeal();
  main.innerHTML = id ? VIEWS[id]() : ezDago(h);
  const navId = GRAM.includes(id) ? "gramatika" : FON.includes(id) ? "fonetika" : LIT.includes(id) ? "literatura" : HIST.includes(id) ? "historia" : ART.includes(id) ? "artea" : L.itz.groups[id] || id === "hiztegia" ? "itzulpena" : ["idatzi","analisia","ordenatu"].includes(id) ? "ariketak" : id === "latinpraktika" ? "latinismoak" : id === "kronologia" ? "historia" : id === "hutsak" ? "aurrerapena" : id;
  document.documentElement.dataset.s = id === "hiztegia" ? id : navId; /* atalaren kolorea / color de la sección (css) */
  document.querySelectorAll(".nav a,.util a").forEach(a => {
    if(a.getAttribute("href") === "#"+navId) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current");
  });
  if(id === "latinismoak") drawLatin();
  if(id === "idatzi") wrPaint();
  document.title = id === "hasiera" ? "Via Latina" : `${main.querySelector("h1").textContent.trim().replace(/\u2060/g, "")} · Via Latina`;
  tbMini(); exFinNx(); tocDraw(id); sekDraw(id);
  main.querySelectorAll("table.stack").forEach(tb => {
    const heads = [...tb.querySelectorAll("thead th")].map(th => th.textContent.trim());
    if(heads.length) tb.querySelectorAll("tbody tr").forEach(tr => [...tr.cells].forEach((td, i) => td.dataset.l = heads[i] || ""));
  });
  if(scroll) window.scrollTo(0,0);
}

function footDraw(){
  const W = L.web, F = W.foot, li = (h,x) => `<li><a href="#${h}">${x}</a></li>`;
  document.getElementById("oina").innerHTML = `<div class="fb1"><a class="logo" href="#hasiera">${L.icon.mark}VIA LATINA</a><p>${tx(F.t)}</p></div>
    ${W.g.map(([h,ks]) => `<div><h2>${tx(h)}</h2><ul>${ks.map(k => li(k, secName(k))).join("")}</ul></div>`).join("")}
    <div><h2>${tx(F.m)}</h2><ul>${li("aurrerapena", tx(L.pr.title))}${li("kronologia", tx(L.kr.short))}${li("bilaketa", tx(L.bl.title))}${li("buruz", tx(W.about.t))}</ul></div>
    <p class="lic">${tx(F.lic)}</p>`;
  document.querySelectorAll("[data-w]").forEach(e => e.textContent = e.dataset.w === "pr" ? tx(L.pr.title) : tx(W[e.dataset.w]));
}
const MENU = document.getElementById("menuB"), menuSet = on => { MENU.setAttribute("aria-expanded", on); document.querySelector(".top").classList.toggle("open", on); };
MENU.addEventListener("click", () => menuSet(MENU.getAttribute("aria-expanded") !== "true"));
addEventListener("keydown", e => { if(e.key === "Escape" && MENU.getAttribute("aria-expanded") === "true"){ menuSet(false); MENU.focus(); } });
document.querySelector(".skip").addEventListener("click", e => { e.preventDefault(); main.focus(); });
document.querySelector(".top .logo").insertAdjacentHTML("afterbegin", L.icon.mark);

function setLang(l){
  S.lang = l; save(); Object.values(TL).forEach(s => { s.msg = ""; s.cls = ""; s.h = 0; });
  const h = document.documentElement;
  h.lang = l; h.dir = l === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i]").forEach(e => e.textContent = t(e.dataset.i));
  document.getElementById("goTop").setAttribute("aria-label", tx(L.bl.top));
  document.querySelectorAll(".langs button").forEach(b => b.setAttribute("aria-pressed", b.dataset.l === l));
  footDraw(); padTop(); route(false);
}

/* ---------- ekintzak / eventos ---------- */
document.querySelector(".langs").addEventListener("click", e => {
  const b = e.target.closest("button[data-l]"); if(b) setLang(b.dataset.l);
});
window.addEventListener("hashchange", () => { PRDEL = 0; PRIN = null; PRMS = ""; lkKeep(); const P = lkIn(); if(!P) subSet(); menuSet(false); route(!P); if(PRGO){ goQ(PRGO); PRGO = ""; } if(HZ.go){ HZ.go = 0; document.getElementById("itzT")?.scrollIntoView(); } if(PZGO){ pzOpen(PZGO); PZGO = ""; } if(EHF.go){ EHF.go = 0; document.getElementById("ehLaw")?.scrollIntoView({block:"center"}); } blGo(); lkOut(P); });

main.addEventListener("click", e => {
  const lk = e.target.closest("button[data-lk]"); if(lk){ lkCopy(lk); return; }
  if(orClick(e)) return;
  const bg = e.target.closest("[data-big]"); if(bg) return bigOpen(bg.dataset.big);
  const wg = e.target.closest("a[data-wrgo]"); if(wg){ const [k,vo] = wg.dataset.wrgo.split(":"); WR.k = k; WR.md = "t"; if(vo) WR.vo = vo; if(k === "n") WR.n = S.model; return; }
  const ln = e.target.closest("button[data-ln]");
  if(ln){ const x = ln.dataset.ln; x === "*" ? lnDeal() : LN.s = +x; document.getElementById("lnB").innerHTML = lnBox(); main.querySelector(`[data-ln="${LN.s}"]`).focus({preventScroll:x !== "*"}); return; }
  const wa = e.target.closest("button[data-wra]"); if(wa){ wrAct(wa.dataset.wra); return; }
  const wb = e.target.closest("button[data-wr]");
  if(wb){
    const [a,x] = wb.dataset.wr.split(":"); WR[a] = /^\d+$/.test(x) ? +x : x; if(a !== "n" && a !== "v" && a !== "a" && a !== "p") WR.run = null;
    document.getElementById("wrB").innerHTML = wrOut(); wrPaint(); document.getElementById("wrS").href = "#" + wrLink(WR.k+":"+WR.vo);
    main.querySelector(`[data-wr="${wb.dataset.wr}"]`)?.focus({preventScroll:true}); return;
  }
  const kf = e.target.closest("button[data-krf]"); if(kf){ KR.f = document.getElementById("krL").dataset.f = kf.dataset.krf; main.querySelectorAll("[data-krf]").forEach(b => b.setAttribute("aria-pressed", b === kf)); return; }
  const ko = e.target.closest("button[data-kro]"); if(ko){ krClick(ko); return; }
  const pr = e.target.closest("button[data-prt]"); if(pr){ prtOpen(...pr.dataset.prt.split(":"), pr); return; }
  const pz = e.target.closest("button[data-pz]");
  if(pz){ if(document.getElementById("pz-"+pz.dataset.pz)) pzOpen(pz.dataset.pz); else{ PZGO = pz.dataset.pz; location.hash = "prozesuak"; } return; }
  const ta = e.target.closest("button[data-tla]");
  if(ta){
    const [i,a,x] = ta.dataset.tla.split(":"), s = tlSt(i), u = L.tl.ui;
    if(a === "again"){ delete S.r["tl-"+i]; delete TL[i]; save(); }
    else if(a === "hint"){ s.val = document.getElementById("tli-"+i).value; tlHint(i); }
    else if(x === L.tl.all[i].st[s.n][1]) tlNext(i);
    else Object.assign(s, {msg:tx(u.noName), cls:"no"});
    tlDraw(i); return;
  }
  const bl = e.target.closest("a[data-bl]");
  if(bl){ const o = BL.go = BL.hit[+bl.dataset.bl]; if(o.inp === "bilatu") S.cat = "*"; if(o.inp === "hzFind") HZ.lg = "*"; if(o.txt != null) ITX[L.testuak[o.txt].g] = o.txt; return; }
  const bq = e.target.closest("button[data-blq]"); if(bq){ BL.q = document.getElementById("blFind").value = bq.dataset.blq; document.getElementById("blOut").innerHTML = blOut(); return; }
  const tc = e.target.closest("button[data-toc]"); if(tc){ blFlash(tocH()[+tc.dataset.toc]); return; }
  const gz = e.target.closest("a[data-gzlaw]"); if(gz) Object.assign(EHF, {bank:"gz", law:gz.dataset.gzlaw, q:"", go:1});
  const fe = e.target.closest("button[data-fewb]");
  if(fe){ const n = main.querySelector(`[data-few="${fe.dataset.fewb}"]`).children[4]; fewOpen(fe.dataset.fewb); n.tabIndex = -1; n.focus({preventScroll:true}); return; }
  if(e.target.closest("button[data-seka]")){ const A = sekAll(), on = !A.every(d => d.open); A.forEach(d => d.open = on); return; }
  const nx = e.target.closest("button[data-exnx]");
  if(nx){ const n = exNext(nx); nx.closest("details").open = false; n.open = true; n.scrollIntoView({block:"start"}); n.querySelector("summary").focus({preventScroll:true}); return; }
  const b = e.target.closest("button[data-ex]");
  if(b){
    const ex = b.dataset.ex, i = +b.dataset.i, it = item(ex,i);
    if(b.dataset.v !== String(it.a) && exDone(ex+"-"+i)) return; /* asmatuta dago: azalpena ez da ezabatzen / ya acertada: la explicación se queda */
    const box = document.getElementById(ex+"-"+i), fb = box.querySelector(".fb");
    if(b.dataset.v === String(it.a)){
      box.querySelectorAll("button").forEach(x => x.classList.remove("no"));
      b.classList.add("ok");
      let more = "";
      if(HU.q) more = huMark(ex+"-"+i, 1); else{ S.r[ex+"-"+i] = 1; prMark(ex+"-"+i, 1); }
      save();
      fb.className = "fb ok"; fb.innerHTML = okText(ex,it) + more;
      const gp = box.querySelector("mark.gap"); if(gp) gp.textContent = it.o[it.a];
      if(HU.q) document.getElementById("huS").innerHTML = huStat();
      else{ document.getElementById("m-"+ex).outerHTML = meter(ex, L.ariketak[ex].length); main.querySelectorAll("[data-exn]").forEach(n => n.textContent = exCount(n.dataset.exn)); const xf = main.querySelector(`[data-exf="${ex}"]`); if(xf && !xf.innerHTML){ xf.innerHTML = exFin(ex); exFinNx(); } }
      if(it.u) hxDraw(ex.slice(0,2));
    }else{
      b.classList.add("no"); HU.q ? huMark(ex+"-"+i, 0) : prMark(ex+"-"+i, 0); save();
      fb.className = "fb no"; fb.innerHTML = `<b>${t("hint")}${kl()}</b> ${md(it.h)}${hxLinks(it)}`;
      if(it.u) hxDraw(ex.slice(0,2));
    }
    return;
  }
  const ix = e.target.closest("button[data-itx]");
  if(ix){
    const i = +ix.dataset.itx;
    ITX[L.testuak[i].g] = i;
    document.querySelectorAll("button[data-itx]").forEach(x => x.setAttribute("aria-pressed", x === ix));
    document.getElementById("itzB").innerHTML = itzText(L.testuak[i]); { const o = main.querySelector(".toc ol"); if(o) o.innerHTML = tocLi(tocH()); }
    const h = document.getElementById("itzT"); h.tabIndex = -1; h.focus({preventScroll:true}); h.scrollIntoView();
    return;
  }
  if(e.target.closest("button[data-hunext]")){ huDeal(); route(true); main.querySelector("h1").setAttribute("tabindex","-1"); main.querySelector("h1").focus({preventScroll:true}); return; }
  const pt = e.target.closest("button[data-prtry]"); if(pt){ prTry(pt.dataset.prtry); return; }
  const pd = e.target.closest("button[data-prdel]");
  if(pd){
    PRDEL = pd.dataset.prdel === "1" ? 1 : 0;
    if(pd.dataset.prdel === "2"){ Object.assign(S, {r:{}, w:{}, v:{}, notes:{}, checks:{}, last:""}); TL = {}; WR.d = {}; WR.run = null; HZ.run = null; save(); }
    route(pd.dataset.prdel === "2"); document.querySelector("#prSure button")?.focus(); return;
  }
  const bf = e.target.closest("button[data-bf]");
  if(bf){ const [k,v] = bf.dataset.bf.split(":"); BF[k] = k === "s" ? +v : v; document.getElementById("bfB").innerHTML = bfBox(); document.querySelector(`[data-bf="${k}:${v}"]`).focus({preventScroll:true}); return; }
  const cp = e.target.closest("button[data-prcp]");
  if(cp){ const a = cp.dataset.prcp; if(a === "imp"){ document.getElementById("prFile").click(); return; }
    PRMS = a === "exp" ? prSave() : a === "no" ? "" : prJoin(PRIN, a === "sub"); PRIN = null; route(false); (document.querySelector("#prMs p") || document.querySelector('[data-prcp="imp"]'))?.focus(); return; }
  const dk = e.target.closest("[data-hzdk]");
  if(dk){ hzTo(dk.dataset.hzdk); if(dk.tagName === "BUTTON"){ const at = "data-hzdk"; route(false); document.querySelector(`button[${at}="${HZ.d}"]`)?.focus({preventScroll:true}); } return; }
  const hz = e.target.closest("button[data-hz]"); if(hz){ hzAct(hz.dataset.hz); return; }
  const ab = e.target.closest("button[data-abc]"); if(ab){ const h = document.getElementById("abc-"+ab.dataset.abc); h.open = true; h.scrollIntoView({block:"start"}); h.querySelector("summary").focus({preventScroll:true}); return; }
  const hg = e.target.closest("button[data-hzg],button[data-hzl]");
  if(hg){
    const deck = "hzg" in hg.dataset;
    hg.parentElement.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === hg));
    if(deck){ HZ.g = hg.dataset.hzg; hzDeal(); hzDraw(); }
    else{ HZ.lg = hg.dataset.hzl; document.getElementById("hzList").innerHTML = hzList(); }
    return;
  }
  const hgo = e.target.closest("button[data-hzgo]");
  if(hgo){ const i = +hgo.dataset.hzgo, g = L.testuak[i].g; ITX[g] = i; HZ.go = 1; location.hash = g; return; }
  const tw = e.target.closest("button[data-tw]");
  if(tw){
    const [id,p,j] = tw.dataset.tw.split(":");
    tw.parentElement.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === tw));
    const card = document.getElementById(`tw-${id}-${p}`), open = card.querySelector("details")?.open;
    card.innerHTML = itzWord(L.testuak.find(x => x.id === id), +p, +j);
    if(open) card.querySelector("details").open = true;
    return;
  }
  const at = e.target.closest("a[data-anty]"); if(at) AN.ty = at.dataset.anty;
  const al = e.target.closest("button[data-anlv]");
  if(al){ AN.lv = +al.dataset.anlv; AN.ty = ""; document.getElementById("anB").innerHTML = anSet(); main.querySelector(`[data-anlv="${AN.lv}"]`).focus({preventScroll:true}); return; }
  const ac = e.target.closest("button[data-ancheck]");
  if(ac){
    const i = +ac.dataset.ancheck, it = L.analisia[i], box = document.getElementById("an-"+i), fb = box.querySelector(".fb");
    let ok = 0, all = 0;
    const mark = (key, ans) => {
      const el = box.querySelector(`select[data-an="${key}"]`), good = aGood(ans, el.value);
      all++; if(good) ok++;
      el.classList.toggle("ok", good); el.classList.toggle("no", !!el.value && !good);
    };
    it.w.forEach((w,j) => aKeys(w).forEach(k => mark(`ans-${i}-${j}-${k}`, w[k])));
    it.sub.forEach((x,m) => { mark(`ans-${i}-s${m}-stype`, x.alt ? x.type+"/"+x.alt : x.type); mark(`ans-${i}-s${m}-sfn`, x.fn); });
    if(ok === all){ S.r["an-"+i] = 1; prMark("an-"+i, 1); fb.className = "fb ok"; fb.innerHTML = t("an_ok"); }
    else{ delete S.r["an-"+i]; fb.className = "fb no"; fb.innerHTML = t("an_some").replace("{n}", ok).replace("{m}", all); }
    box.querySelector(".and").hidden = ok !== all;
    save(); document.getElementById("anH").outerHTML = anHead();
    return;
  }
  const mb = e.target.closest("button[data-model]");
  if(mb){
    S.model = +mb.dataset.model; save();
    document.querySelectorAll("button[data-model]").forEach(x => x.setAttribute("aria-pressed", x === mb));
    document.getElementById("paradigm").innerHTML = paradigm();
    return;
  }
  const gt = e.target.closest("button[data-gt]");
  if(gt){
    const [u,i] = gt.dataset.gt.split(":");
    GTS[u] = +i;
    document.querySelectorAll("button[data-gt]").forEach(x => x.setAttribute("aria-pressed", x === gt));
    document.getElementById("gt").innerHTML = gtOut(u);
    return;
  }
  const ik = e.target.closest("button[data-itk]");
  if(ik){ itk = ik.dataset.itk; document.getElementById("itk").innerHTML = itzKl(); document.querySelector(`[data-itk="${itk}"]`).focus({preventScroll:true}); return; }
  const kz = e.target.closest("button[data-kz]");
  if(kz){ const k = kz.dataset.kz; KZ.m = k; if(k === "o") KZ.o = (KZ.o + 1) % 6; else KZ.e ^= 1; document.getElementById("kzp").innerHTML = ksPr(); document.querySelector(`[data-kz="${k}"]`).focus(); return; }
  const cv = e.target.closest("button[data-cv]");
  if(cv){
    const [u,k,val] = cv.dataset.cv.split(":");
    CV[u][k] = k === "v" ? +val : val;
    document.querySelectorAll(`button[data-cv^="${u}:${k}:"]`).forEach(x => x.setAttribute("aria-pressed", x === cv));
    document.getElementById("conj").innerHTML = conjOut(u);
    return;
  }
  const c = e.target.closest("button[data-cat]");
  if(c){
    S.cat = c.dataset.cat; save();
    document.querySelectorAll("button[data-cat]").forEach(x => x.setAttribute("aria-pressed", x === c));
    drawLatin(); return;
  }
  const r = e.target.closest("button[data-reset]");
  if(r){
    const keys = r.dataset.reset.split(",");
    const hit = k => keys.some(p => k.startsWith(p+"-") || k.startsWith(p+"c") || k === p);
    Object.keys(S.r).filter(hit).forEach(k => delete S.r[k]);
    Object.keys(S.w).filter(hit).forEach(k => delete S.w[k]);
    keys.forEach(k => delete S.notes[k]); if(keys.includes("tl")) TL = {}; if(keys.includes("or1")){ OR.i = 0; OR.st = "a"; orClr(); } if(keys.includes("hzv")){ S.v = {}; HZ.run = null; }
    Object.keys(S.checks).filter(hit).forEach(k => delete S.checks[k]);
    save(); route(false);
  }
});
main.addEventListener("submit", e => { if(e.target.closest("form[data-orf]")){ e.preventDefault(); OR.tx = document.getElementById("orT").value; orChkB(); return; } const bf = e.target.closest("form[data-blf]");
  if(bf){ e.preventDefault(); BL.q = bf.querySelector("input").value.trim(); if(document.getElementById("blOut")){ document.getElementById("blOut").innerHTML = blOut(); bf.querySelector("input").blur(); } else location.hash = "bilaketa"; return; }
  const wf = e.target.closest("form[data-wrf]"); if(wf){ e.preventDefault(); wrCheck(wf.dataset.wrf); return; }
  if(e.target.closest("form[data-wrr]")){ e.preventDefault(); wrStep(); return; }
  const f = e.target.closest("form[data-tl]"); if(f){ e.preventDefault(); tlTry(f.dataset.tl, f.querySelector("input").value); } });
main.addEventListener("input", e => {
  const el = e.target;
  const wf = el.closest("form[data-wrf]");
  if(wf){ const d = WR.d[wf.dataset.wrf], j = +el.id.slice(2); d.val[j] = el.value; if(d.st[j]){ d.st[j] = ""; el.parentElement.className = ""; el.removeAttribute("aria-invalid"); } }
  if(el.dataset.note){ S.notes[el.dataset.note] = el.value; save(); if(/^bf\d/.test(el.dataset.note)) document.getElementById("bfN").innerHTML = bfN(); if(el.dataset.note === "hip1") document.getElementById("saH").innerHTML = saHip(); if(el.dataset.note.startsWith("lnw")) document.getElementById("lnN").firstElementChild.outerHTML = lnCount(el.dataset.note); }
  if(el.dataset.join) document.getElementById("all-"+el.dataset.join).innerHTML = itzAll(L.testuak.find(x => x.id === el.dataset.join));
  if(el.id === "blFind"){ BL.q = el.value; document.getElementById("blOut").innerHTML = blOut(); }
  if(el.id === "bilatu") drawLatin();
  if(/^eg[NDMY]$/.test(el.id)) return egInput(el);
  if(el.id === "hzTx"){ hzTo(el.value || "z"); route(false); document.getElementById("hzTx").focus({preventScroll:true}); return; }
  if(el.id === "hzFind"){ HZ.q = el.value; document.getElementById("hzList").innerHTML = hzList(); }
  if(el.id === "ehFind"){ EHF.q = el.value; document.getElementById("ehList").innerHTML = ehOut(); }
});
main.addEventListener("change", e => {
  const el = e.target;
  if(el.id === "prFile"){ if(el.files[0]) prRead(el.files[0]); el.value = ""; return; }
  if(el.id === "wrTn"){ WR.tn = el.value; WR.run = null; document.getElementById("wrB").innerHTML = wrOut(); wrPaint(); document.getElementById("wrTn").focus({preventScroll:true}); return; }
  if(el.id === "ehLaw"){ EHF.law = el.value; EHF.q = document.getElementById("ehFind").value = ""; document.getElementById("ehList").innerHTML = ehOut(); }
  if(el.dataset.ck){ S.checks[el.dataset.ck] = el.checked; save(); }
  if(el.id === "anTy"){ AN.ty = el.value; document.getElementById("anB").innerHTML = anSet(); document.getElementById("anTy").focus({preventScroll:true}); return; }
  if(el.dataset.an){ if(el.value) S.r[el.dataset.an] = el.value; else delete S.r[el.dataset.an]; el.classList.remove("ok","no"); save(); }
});
/* geziak: lauki batetik bestera / flechas: de una casilla a otra */
main.addEventListener("keydown", e => {
  if((e.key !== "ArrowDown" && e.key !== "ArrowUp") || !/^wr\d+$/.test(e.target.id)) return;
  const n = e.target.closest("tr").cells.length - 1, o = document.getElementById("wr" + (+e.target.id.slice(2) + (e.key === "ArrowDown" ? n : -n)));
  if(o){ e.preventDefault(); o.focus(); o.select(); }
});
addEventListener("claude:export", e => {
  if(document.getElementById("list")) e.detail.setRows("#list", latinRows().map(x => ({Latin:x.la, [t("l_title")]:tx(x.lit), Use:tx(x.use).replace(/\*/g,""), [t("l_src")]:x.src || "", Cat:t("cat_"+x.c)})));
});

/* izenburuak ez geratzeko goiburuaren azpian / para que los títulos no queden bajo la cabecera */
function padTop(){ const n = document.querySelector(".nav"), h = document.querySelector(".top"); const y = innerWidth >= 1000 ? n.offsetHeight : h.offsetHeight, r = document.documentElement.style; r.scrollPaddingTop = y + 18 + "px"; r.setProperty("--navh", y + "px"); }
addEventListener("resize", padTop);

/* gora itzultzeko botoia / botón para subir */
const TOP = document.getElementById("goTop");
addEventListener("scroll", () => { TOP.hidden = scrollY < 1400; }, {passive:true});
TOP.addEventListener("click", () => { scrollTo(0,0); main.focus({preventScroll:true}); });

/* ---------- abiarazi / arranque ---------- */
const start = d => { load(d); const P = lkIn(); subSet(); setLang(S.lang); lkOut(P); if(P){ const y = scrollY; document.fonts?.ready.then(() => requestAnimationFrame(() => { if(Math.abs(scrollY - y) < 3) lkOut(P); })); } };
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});

/* ---------- konexiorik gabe / sin conexión ---------- */
if("serviceWorker" in navigator && (location.hostname.endsWith(".github.io") || /[?&]sw=1/.test(location.search))){
  const v = document.documentElement.dataset.v, C = navigator.connection || {};
  /* argazkiak gero eta banaka gordetzen dira, datu-sare motel edo mugatuetan izan ezik / las fotos se guardan después y poco a poco, salvo con datos móviles o red lenta */
  const pics = () => { if(!C.saveData && C.type !== "cellular" && !/2g|3g/.test(C.effectiveType || "")) navigator.serviceWorker.ready.then(r => r.active?.postMessage("argazkiak")); };
  addEventListener("load", () => setTimeout(() => navigator.serviceWorker.register("sw.js?v=" + v, {updateViaCache:"none"}).then(() => setTimeout(pics, 12000)).catch(() => {}), 1500));
}
}
