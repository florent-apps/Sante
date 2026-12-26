/* Ma santé : fonctionnement hors ligne */
const V='ms-09b6037634',SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'}))))));
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x.startsWith('ms-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('push',e=>e.waitUntil(self.registration.showNotification('Prévois tes repas',{body:'De samedi à vendredi, avant ta commande de courses.',icon:'./icon-192.png',tag:'repas',renotify:true})));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const c=l.find(c=>c.url.startsWith(self.registration.scope));return c?c.focus().then(()=>c.postMessage('sem')):self.clients.openWindow('./#sem')}))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  if(u.origin===location.origin)return e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>c.match('./index.html')))));
  if(/fonts\.(googleapis|gstatic)\.com$/.test(u.host))e.respondWith(caches.open('ms-'+V.slice(3)).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(f=>{if(f.ok||f.type==='opaque')c.put(e.request,f.clone());return f}))))});
