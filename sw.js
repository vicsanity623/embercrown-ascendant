const CACHE='embercrown-v56-balance';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
/* network-first with revalidation: bypass the HTTP cache so GitHub Pages'
   10-minute cache headers never serve a stale frontend; cache = offline only */
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const sameOrigin=new URL(e.request.url).origin===self.location.origin;
 e.respondWith(fetch(e.request,sameOrigin?{cache:'no-cache'}:undefined).then(r=>{
   const copy=r.clone();
   caches.open(CACHE).then(c=>c.put(e.request,copy));
   return r;
 }).catch(()=>caches.match(e.request)));
});
