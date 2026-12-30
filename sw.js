const V='menueplan-d3d44512fa',D=['./','index.html','app.js','aushang.js','aushang-kopf.woff2','aushang-tag.woff2','aushang-hand.woff2','data.js','logic.js','web.js','jspdf.umd.min.js','schrift.woff2','manifest.webmanifest','icon-192.png','icon-512.png','icon-maske.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(D.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('menueplan-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
  e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
