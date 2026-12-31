const C='cabine-7',F=['./','index.html','prise.js','manifest.webmanifest','icone-180.png','icone-192.png','icone-512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(async f=>{const r=await fetch(f,{cache:'reload'});if(!r.ok)throw Error(f);await c.put(f,r)}))).then(()=>skipWaiting())));
/* une ancienne version etait la : on recharge la page ouverte pour afficher la nouvelle */
addEventListener('activate',e=>e.waitUntil((async()=>{const k=(await caches.keys()).filter(x=>/^cabine-/.test(x)&&x!==C),vieux=k.some(x=>+x.slice(7)<7);await Promise.all(k.map(x=>caches.delete(x)));await clients.claim();if(vieux)for(const c of await clients.matchAll({type:'window'}))c.navigate(c.url).catch(()=>{})})()));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('version.json'))return;
 if(e.request.mode!=='navigate'){e.respondWith(caches.open(C).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));return}
 const net=fetch(u.pathname+u.search,{cache:'no-store'}).then(async r=>{if(r.ok)await (await caches.open(C)).put('index.html',r.clone());return r});e.waitUntil(net.catch(()=>{}));
 e.respondWith(Promise.race([net,new Promise((_,n)=>setTimeout(n,4000))]).catch(async()=>await (await caches.open(C)).match('index.html')||net))});
