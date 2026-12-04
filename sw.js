const CACHE='donald-surfers-v28';
const ASSETS=['./','./index.html','./manifest.webmanifest','./assets/bg.jpg','./assets/train.png','./assets/barrier.png','./assets/coin.png','./assets/runner.png','./assets/jump.png','./assets/slide.png','./assets/runner2.png','./icon-192.png','./icon-512.png','./icon-180.png','./icon-maskable-512.png','./icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(k=>k.put('./index.html',c)).catch(()=>{});return res;}).catch(()=>caches.match('./index.html',{ignoreSearch:true}).then(x=>x||caches.match('./',{ignoreSearch:true}))));return;}
 if(new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(x=>x||fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(k=>k.put(r,c)).catch(()=>{});return res;})));});
