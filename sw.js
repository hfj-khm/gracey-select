// Offline cache for the Gracey curette guide. CACHE changes whenever any file changes.
const CACHE="gracey-7d2e1b0fe8";
const FILES=["index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("gracey-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  const r=e.request;
  if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  const hit=caches.open(CACHE).then(c=>c.match(r.mode==="navigate"?"index.html":r,{ignoreSearch:true}));
  e.respondWith(hit.then(m=>m||fetch(r)));
});
