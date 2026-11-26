/* Art History app: offline cache.
   On every release bump V. When the icon changes, also bump ICON in index.html and rename the icon files (-vN). */
const V="ah-v5";
const CORE=["./","index.html","manifest.webmanifest","og.jpg","icon-192-v4.png","icon-512-v4.png","apple-touch-icon-v4.png","img/caillebotte-rain.jpg","img/cassatt-letter.jpg","img/degas-absinthe.jpg","img/hiro-ohashi.jpg","img/hokusai-wave.jpg","img/lautrec-divan.jpg","img/monet-impression.jpg","img/monet-japonaise.jpg","img/monet-saintlazare.jpg","img/morisot-berceau.jpg","img/pissarro-gelee.jpg","img/renoir-canotiers.jpg","img/renoir-moulin.jpg","img/vg-plum.jpg","img/vg-tanguy.jpg","img/whistler-nocturne.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const fresh=(r,key)=>fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(key||r,cp))}return res}).catch(()=>caches.match(key||r));
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  const u=new URL(r.url);
  if(r.mode==="navigate"&&u.origin===location.origin){e.respondWith(fresh(r,"index.html"));return}
  if(u.origin===location.origin&&/(\.webmanifest|\.png|sw\.js)$/.test(u.pathname)){e.respondWith(fresh(r));return}
  if(u.origin===location.origin){
    e.respondWith(caches.match(r).then(hit=>hit||fresh(r)));return}
  if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.open(V).then(c=>c.match(r).then(hit=>{const net=fetch(r).then(res=>{c.put(r,res.clone());return res}).catch(()=>hit);return hit||net})))}
});
