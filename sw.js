/* 電波が無くても開く。開く時は先に置き場の新しい版を 3 秒まで待ち、来なければ端末の中の版で開く */
const HAN='aruku-v0.3-0a0e18',FILES=['./','./manifest.webmanifest','./icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(HAN).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(a=>Promise.all(a.filter(n=>n.startsWith('aruku-')&&n!==HAN).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
async function atarashii(){const r=await fetch('./',{cache:'no-store'});if(!r.ok||r.redirected||r.type!=='basic')throw 0;const t=await r.clone().text();if(!t.includes('name="aruku-han"')||!t.trimEnd().endsWith('</html>'))throw 0;await (await caches.open(HAN)).put('./',r.clone());return r}
async function hiraku(){const mae=await caches.match('./'),n=atarashii();if(!mae)return n;try{return await Promise.race([n,new Promise((_,x)=>setTimeout(x,3000))])}catch(e){n.catch(()=>{});return mae}}
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin)return;e.respondWith(e.request.mode==='navigate'?hiraku():caches.match(e.request).then(r=>r||fetch(e.request)))});
