const C='cabine-4',F=['./','index.html','prise.js','manifest.webmanifest','icone-180.png','icone-192.png','icone-512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cabine-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(e.request.mode!=='navigate'){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));return}
 const net=fetch(e.request).then(async r=>{if(r.ok)await (await caches.open(C)).put('index.html',r.clone());return r});e.waitUntil(net.catch(()=>{}));
 e.respondWith(Promise.race([net,new Promise((_,n)=>setTimeout(n,3000))]).catch(async()=>await caches.match('index.html')||net))});
