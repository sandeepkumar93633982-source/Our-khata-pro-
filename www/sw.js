const C='mero-khata-v1';
const F=['./','index.html','mero-khata.html','mero-khata-saman.html','mero-salary.html','din-rakam.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).catch(()=>caches.match(e.request))));
