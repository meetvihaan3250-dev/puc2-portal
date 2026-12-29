/* Service worker: lets the site open without internet after the first visit.
   - The app page, manifest and icons are cached on install.
   - Files the labs load from the internet (e.g. the Python runtime for the CS lab, fonts, libraries)
     are cached the first time they are used, so they also work offline afterwards.
   - The labs (labs/*.html) are downloaded in the background after the first visit and then work offline.
   - The exam data file (data/exams.json) is always checked online first, so date changes show quickly.
   - YouTube videos are never cached (they always need the internet). */
const V='puc2-app-v29';
const CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
const LABS=['labs/physics.html','labs/chemistry.html','labs/computer-science.html','labs/biology.html','data/exams.json'];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>Promise.all(LABS.map(f=>c.add(f).catch(()=>{})))) ).then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
const NEVER=/(youtube\.com|youtube-nocookie\.com|ytimg\.com|googlevideo\.com|google\.com|drive\.google)/;
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET') return; const u=new URL(r.url);
  if(NEVER.test(u.hostname)) return;
  if(r.mode==='navigate'){ // network first for the page, fall back to the cached copy
    e.respondWith(fetch(r).then(res=>{ const cp=res.clone(); caches.open(V).then(c=>c.put('index.html',cp)); return res; }).catch(()=>caches.match('index.html')));
    return; }
  if(u.origin===location.origin&&/\/data\/[^/]+\.json$/.test(u.pathname)){ // exam data: always try the website first, fall back to the saved copy
    e.respondWith(fetch(r).then(res=>{ if(res&&res.ok){ const cp=res.clone(); caches.open(V).then(c=>c.put(u.pathname,cp)); } return res; }).catch(()=>caches.match(u.pathname)));
    return; }
  e.respondWith(caches.match(r).then(hit=>{
    const net=fetch(r).then(res=>{ if(res&&(res.ok||res.type==='opaque')){ const cp=res.clone(); caches.open(V).then(c=>c.put(r,cp)); } return res; }).catch(()=>hit);
    return hit||net; }));
});
