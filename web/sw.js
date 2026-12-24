/* çevrimdışı çalışma: bütün dosyalar kurulumda indirilir; yeni sürüm kullanıcı onaylayınca devreye girer */
const AD='basamak-__SURUM__',D=__DOSYALAR__;
addEventListener('install',e=>e.waitUntil(caches.open(AD).then(c=>c.addAll(D.map(u=>new Request(u,{cache:'reload'}))))));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(L=>Promise.all(L.filter(k=>k.startsWith('basamak-')&&k!==AD).map(k=>caches.delete(k)))).then(()=>clients.claim())));
addEventListener('message',e=>{if(e.data==='gec')skipWaiting()});
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('/surum.json'))return;e.respondWith(caches.open(AD).then(async c=>await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?await c.match('./'):null)||fetch(e.request)))});
