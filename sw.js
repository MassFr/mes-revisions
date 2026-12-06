/* Hors ligne : copie de l'appli. Change VERSION à chaque mise à jour. */
const VERSION='v10';
const FILES=['./','index.html','exos.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','manrope-latin.woff2','manrope-latin-ext.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  // réseau d'abord, sans le cache du navigateur (pour avoir tout de suite les mises à jour) ; copie locale si pas de connexion
  e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))));
});
