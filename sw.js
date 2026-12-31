// Network first; cache is for offline use only.
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||!r.url.startsWith(self.location.origin))return;
e.respondWith(fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open('at2').then(k=>k.put(r,c))}return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./index.html'))))});
