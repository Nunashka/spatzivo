/* Offline-Speicher: Hauptpaket zuerst aus dem Speicher, kleine Dateien zuerst aus dem Netz (höchstens 4 Sekunden warten), Musikpakete verwaltet die App selbst */
const C='spatzivo2-5045ebce6f',F=["datenschutz.html", "icon-192.png", "icon-512.png", "icon-maskable.png", "index.html", "logo-violett.webp", "manifest.webmanifest", "spatz-5045ebce6f.bin", "spatzivo-icon-180.png", "zugang.json"];
const holen=async c=>{for(const f of F){if(await c.match(f))continue;if(f.endsWith('.bin')){const o=await caches.match(f);if(o){await c.put(f,o);continue}}const r=await fetch(f,{cache:'no-cache'});if(!r.ok)throw 0;await c.put(f,r)}};
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(holen).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&/^spatzivo[12]-/.test(x)).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='alles')e.waitUntil(caches.open(C).then(holen).catch(()=>{}))});
const lager=async r=>(await caches.match(r,{ignoreSearch:true}))||(r.mode==='navigate'?caches.match('index.html'):undefined);
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||/\/musik-[^/]+\.bin$/.test(u.pathname))return;
 if(u.pathname.endsWith('.bin')){e.respondWith(lager(r).then(m=>m||fetch(r).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,y)))}return x})));return}
 e.respondWith((async()=>{const netz=fetch(r).then(x=>{if(x.ok&&!x.redirected){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r.mode==='navigate'?'index.html':u.pathname.split('/').pop()||'index.html',y)))}return x});netz.catch(()=>{});
  const x=await Promise.race([netz.catch(()=>null),new Promise(z=>setTimeout(z,4000,null))]);if(x)return x;const m=await lager(r);return m||netz})())});
