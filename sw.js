/* =====================================================================
   [OFFLINE]  Service worker: the site keeps working without internet.
   IMPORTANT: change VERSION every time you publish an update, so phones
   download the new files (README → "قاعدة الرفع").
   ===================================================================== */
const VERSION='salt-v2.0.0';
const CORE=['./','index.html','manifest.webmanifest',
  'css/colors.css','css/base.css','css/sections.css','css/motion.css',
  'js/data.js','js/data-course.js','js/text.js','js/draw.js','js/map.js','js/lab.js','js/tests.js','js/study.js','js/course.js','js/extras.js','js/app.js',
  'img/icon-192.png','img/icon-512.png'];

self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});

// show the cached copy at once, refresh it in the background (fonts and the QR library too)
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET') return;
  const url=new URL(r.url);
  const ok=url.origin===location.origin||/fonts\.(googleapis|gstatic)\.com|cdnjs\.cloudflare\.com/.test(url.host);
  if(!ok) return;
  e.respondWith(caches.open(VERSION).then(async cache=>{
    const hit=await cache.match(r,{ignoreSearch:url.origin===location.origin});
    const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque'))cache.put(r,res.clone());return res}).catch(()=>hit);
    return hit||net;
  }));
});
