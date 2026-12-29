/* Service worker: lets the site open without internet after the first visit.
   - The app page, manifest and icons are cached on install.
   - Files the labs load from the internet (e.g. the Python runtime for the CS lab, fonts, libraries)
     are cached the first time they are used, so they also work offline afterwards.
   - YouTube videos are never cached (they always need the internet). */
const V='puc2-app-v28';
const CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
const NEVER=/(youtube\.com|youtube-nocookie\.com|ytimg\.com|googlevideo\.com|google\.com|drive\.google)/;
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET') return; const u=new URL(r.url);
  if(NEVER.test(u.hostname)) return;
  if(r.mode==='navigate'){ // network first for the page, fall back to the cached copy
    e.respondWith(fetch(r).then(res=>{ const cp=res.clone(); caches.open(V).then(c=>c.put('index.html',cp)); return res; }).catch(()=>caches.match('index.html')));
    return; }
  e.respondWith(caches.match(r).then(hit=>{
    const net=fetch(r).then(res=>{ if(res&&(res.ok||res.type==='opaque')){ const cp=res.clone(); caches.open(V).then(c=>c.put(r,cp)); } return res; }).catch(()=>hit);
    return hit||net; }));
});
