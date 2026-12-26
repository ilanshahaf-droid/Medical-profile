const C='medprof-v1.6.4';
const FILES=['./','index.html','manifest.json','icon2.svg','icon2-192.png','icon2-512.png','icon2-maskable-512.png','index.handlers.js','index.inline1.js','vendor/supabase.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){d={title:'הפרופיל הרפואי שלי',body:e.data?e.data.text():''}}
 const o={body:d.body||'',tag:d.tag||'med',renotify:true,requireInteraction:!!d.take,icon:'icon2-192.png',badge:'icon2-192.png',dir:'rtl',lang:'he',vibrate:[200,100,200],data:{url:d.url||'./',take:d.take||null}};
 if(d.take)o.actions=[{action:'taken',title:'✓ לקחתי'},{action:'open',title:'פתיחה'}];
 e.waitUntil(self.registration.showNotification(d.title||'💊',o))});
self.addEventListener('notificationclick',e=>{e.notification.close();const D=e.notification.data||{};
 let url=D.url||'./';if(e.action==='taken'&&D.take)url='./?take='+encodeURIComponent(D.take.pid+'~'+D.take.keys.join(','));
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus' in c){c.postMessage({type:'nav',url});return c.focus()}}return clients.openWindow(url)}))});

self.addEventListener('pushsubscriptionchange',e=>{const o=e.oldSubscription&&e.oldSubscription.options;if(!o)return;
 e.waitUntil(self.registration.pushManager.subscribe(o).catch(()=>{}))});
