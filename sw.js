/* Step 1 Pharm offline cache. Built by build/standalone.py; the version changes with every content change. */
const VERSION = "s1p-9f406187d4";
const FONTS = "s1p-fonts";
const APP = [
  "./",
  "data/auto.js",
  "data/cardio.js",
  "data/endo.js",
  "data/gi.js",
  "data/heme.js",
  "data/immuno.js",
  "data/micro.js",
  "data/msk.js",
  "data/neuro.js",
  "data/psych.js",
  "data/quiz.js",
  "data/renal.js",
  "data/repro.js",
  "data/resp.js",
  "icons/apple-touch-icon.png",
  "icons/favicon-32.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
];
const FONT_CSS = "https://fonts.googleapis.com/css2?family=Barlow+Semi+Condensed:wght@500;600;700&family=Source+Sans+3:wght@400;600;700&display=swap";
// save the web fonts too, so the very first install already works offline (never blocks the install if it fails)
async function saveFonts(){
  try {
    const c = await caches.open(FONTS);
    if (await c.match(FONT_CSS, {ignoreVary: true})) return;
    const res = await fetch(FONT_CSS, {mode: "cors"}); if (!res.ok) return;
    const css = await res.clone().text(); await c.put(FONT_CSS, res);
    const urls = [...css.matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g)].map(m => m[1]);
    await Promise.all(urls.map(u => fetch(u, {mode: "cors"}).then(r => r.ok ? c.put(u, r) : 0).catch(() => 0)));
  } catch (e) {}
}
self.addEventListener("install", e => {
  e.waitUntil(Promise.all([caches.open(VERSION).then(c => c.addAll(APP.map(u => new Request(u, {cache: "reload"})))), saveFonts()])
    .then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== FONTS).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request; if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (u.origin === location.origin){
    // the app's own files: from this version's cache, so every file always matches; the network only as a fallback
    e.respondWith(caches.open(VERSION).then(c => c.match(r, {ignoreSearch: true})
      .then(hit => hit || (r.mode === "navigate" ? c.match("./") : undefined))
      .then(hit => hit || fetch(r))));
  } else if (u.hostname === "fonts.googleapis.com" || u.hostname === "fonts.gstatic.com"){
    // web fonts: use the saved copy, refresh it in the background
    e.respondWith(caches.open(FONTS).then(c => c.match(r, {ignoreVary: true}).then(hit => {
      const net = fetch(r).then(res => { if (res && (res.ok || res.type === "opaque")) c.put(r, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    })));
  }
});
