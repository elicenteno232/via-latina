/* Konexiorik gabe erabiltzeko kopia / copia para usar la web sin conexión.
   Bertsio bakoitzak bere kopia du: app.js-ek sw.js?v=BERTSIOA erregistratzen du (index.html, data-v).
   Fitxategien ?v= edukiaren araberakoa da: aldatu ez direnak aurreko kopiatik hartzen dira.
   El ?v= de cada archivo depende de su contenido: los que no han cambiado se toman de la copia anterior. */
/* argazkiek beren kopia dute, bertsio batetik bestera gordetzen dena; argazki bat izen berarekin aldatuz gero, igo zenbakia
   las fotos tienen copia propia, que se conserva entre versiones; si una foto cambia con el mismo nombre, subir el número */
const V = new URL(self.location).searchParams.get("v") || "0", PRE = "via-latina-", CACHE = PRE + V, PHOTOS = PRE + "argazkiak-1";
const ROOT = new URL("./", self.location).href;

async function fill(){
  const c = await caches.open(CACHE), res = await fetch(ROOT, {cache:"reload"});
  if(!res.ok) throw new Error("index " + res.status);
  const html = await res.clone().text(), urls = new Set();
  for(const m of html.matchAll(/(?:src|href)="((?:js|data|css|img|fonts)\/[^"]+|manifest\.webmanifest)"/g)) if(!m[1].includes("argazkiak/")) urls.add(new URL(m[1], ROOT).href);
  const css = [...urls].find(u => u.includes("/css/"));
  if(css){ const t = await (await fetch(css)).text(); for(const m of t.matchAll(/url\(\.\.\/(fonts\/[^)]+)\)/g)) urls.add(new URL(m[1], ROOT).href); }
  await Promise.all([...urls].map(async u => {
    const old = /\?v=|\/fonts\//.test(u) && await caches.match(u);
    if(old) return c.put(u, old);
    const r = await fetch(u); if(!r.ok) throw new Error(u + " " + r.status);
    return c.put(u, r);
  }));
  await c.put(ROOT, res);
}
/* argazki guztiak, banaka / todas las fotos, de una en una: data/argazkiak.js fitxategiko gakoak */
async function photos(){
  const c = await caches.open(CACHE), p = await caches.open(PHOTOS), k = (await c.keys()).find(r => r.url.includes("/data/argazkiak.js"));
  if(!k) return;
  const t = await (await c.match(k)).text(), N = [...t.matchAll(/^ "([a-z-]+)":\[/gm)].map(m => m[1]);
  for(const n of [...N, "safo","safo-m","arku/bikotea","arku/femina","arku/armada","arku/apollo","arku/proserpina","arku/antzerkia","arku/augustus","arku/panteoia","arku/vergilius","arku/cicero","arku/gaztea","arku/diana","buru/gramatika-homero","buru/fonetika","buru/hiztegia","buru/latinismoak","buru/mitologia","buru/literatura","buru/historia","buru/artea","buru/ariketak","buru/itzulpena-poeta","buru/fabulae-safo","buru/ebau","l-toga","l-lar"]){
    const u = new URL(`img/argazkiak/${n}.jpg`, ROOT).href;
    if(!await p.match(u)) await p.add(u).catch(() => {});
  }
}
self.addEventListener("message", e => { if(e.data === "argazkiak") e.waitUntil(photos()); });
self.addEventListener("install", e => e.waitUntil(fill().then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k.startsWith(PRE) && k !== CACHE && k !== PHOTOS).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));

self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if(r.method !== "GET" || u.origin !== self.location.origin || !u.href.startsWith(ROOT)) return;
  if(r.mode === "navigate"){
    if(u.pathname !== new URL(ROOT).pathname && !u.pathname.endsWith("/index.html")) return;
    /* orria: lehenengo sarea, bestela kopia / primero la red y, si falla, la copia */
    e.respondWith(fetch(r).catch(async () => (await (await caches.open(CACHE)).match(ROOT)) || Response.error()));
    return;
  }
  if(!/\/(js|data|css|img|fonts)\//.test(u.pathname)) return;
  e.respondWith((async () => {
    const c = await caches.open(u.pathname.includes("/img/argazkiak/") ? PHOTOS : CACHE), hit = await c.match(r);
    if(hit) return hit;
    const res = await fetch(r); if(res.ok) c.put(r, res.clone()); return res;
  })());
});
