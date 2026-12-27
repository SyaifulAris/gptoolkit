// Change V whenever a file changes, so installed apps update.
const V='gptoolkit-8bec763c',F=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "tools/alvarado.html", "tools/bmi.html", "tools/epworth.html", "tools/fagerstrom.html", "tools/framingham.html", "tools/herba-melayu.html", "tools/ipss.html", "tools/mmse.html", "tools/paediatric.html", "tools/phq9.html", "tools/stopbang.html", "tools/tcm-cina.html", "tools/tool.css", "tools/tool.js", "tools/whodas.html"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('gptoolkit-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put(e.request,c)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
