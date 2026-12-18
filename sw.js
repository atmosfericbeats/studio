const V='studio-v326',SHELL=['./','index.html','fonts/Inter.woff2','fonts/Anton-Regular.woff2','fonts/PermanentMarker-Regular.woff2','logo-atm.png?v=49','logo-t.png','logo-mark.png?v=49','icon-192.png?v=49','icon-512.png?v=49'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
  if(u.pathname.includes('/bx/')||u.pathname.includes('/kit/')||u.pathname.includes('/beats/'))return; /* los beats nunca se guardan en el dispositivo */
  if(r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('.html')){e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put('index.html',c));return res;}).catch(()=>caches.match('index.html')));return;}
  if(/\/(cv|fonts)\/|\.(png|webp|jpg|ico|woff2|json)(\?|$)/.test(u.pathname+u.search)&&!/(sales|hot)\.json/.test(u.pathname)){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res&&res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res})));return}
  if(/(sales|hot)\.json/.test(u.pathname)){e.respondWith(fetch(r).then(res=>{if(res&&res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res}).catch(()=>caches.match(r)));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r)));});
