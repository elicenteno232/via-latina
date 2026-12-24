/* Konexiorik gabe erabiltzeko kopia / copia para usar la web sin conexión.
   Bertsio bakoitzak bere kopia du: app.js-ek sw.js?v=BERTSIOA erregistratzen du. */
/* argazkiek beren kopia dute, bertsio batetik bestera gordetzen dena; argazki bat izen berarekin aldatuz gero, igo zenbakia
   las fotos tienen copia propia, que se conserva entre versiones; si una foto cambia con el mismo nombre, subir el número */
const V = new URL(self.location).searchParams.get("v") || "0", PRE = "via-latina-", CACHE = PRE + V, PHOTOS = PRE + "argazkiak-1";
const ROOT = new URL("./", self.location).href;

async function fill(){
  const c = await caches.open(CACHE), pics = new Set(), res = await fetch(ROOT, {cache:"reload"});
  if(!res.ok) throw new Error("index " + res.status);
  const html = await res.clone().text(), urls = new Set();
  for(const m of html.matchAll(/(?:src|href)="((?:js|data|css|img|fonts)\/[^"]+|manifest\.webmanifest)"/g)) urls.add(new URL(m[1], ROOT).href);
  const css = [...urls].find(u => u.includes("/css/"));
  if(css){ const t = await (await fetch(css)).text(); for(const m of t.matchAll(/url\(\.\.\/(fonts\/[^)]+)\)/g)) urls.add(new URL(m[1], ROOT).href); }
  /* argazkiak / fotografías: data/argazkiak.js fitxategiko gakoak */
  const arg = [...urls].find(u => u.includes("/data/argazkiak.js"));
  if(arg){ const t = await (await fetch(arg)).text(); for(const m of t.matchAll(/^ "([a-z-]+)":\[/gm)) pics.add(new URL(`img/argazkiak/${m[1]}.jpg`, ROOT).href);
    for(const n of ["h-hasiera","h-gramatika","h-bilbo","l-toga","l-lar"]) pics.add(new URL(`img/argazkiak/${n}.jpg`, ROOT).href); }
  await c.addAll([...urls]);
  await c.put(ROOT, res);
  /* datuak aurrezteko moduan, ikusten diren argazkiak bakarrik gordetzen dira / con ahorro de datos, solo las fotos que se ven */
  if(self.navigator.connection?.saveData) return;
  const p = await caches.open(PHOTOS);
  await Promise.allSettled([...pics].map(async u => { if(await p.match(u)) return; const old = await caches.match(u); if(old) await p.put(u, old); else await p.add(u); }));
}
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
