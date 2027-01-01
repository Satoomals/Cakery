'use strict';
// Cache hanya untuk aset dan kode aplikasi, tidak untuk API atau catatan usaha.
const scope=self.registration.scope;
const prefix='dapur-manis:'+scope+':';
const version=prefix+'f80be3f927b7';
const files=['index.html', 'model.js', 'sync.js', 'app.js', 'style.css', 'manifest.webmanifest', 'assets/Fraunces_700Bold.woff', 'assets/Nunito_400Regular.woff', 'assets/Nunito_700Bold.woff', 'assets/bakery.webp', 'assets/icon-192.png', 'assets/icon-512.png', 'assets/icon-maskable.png', 'assets/puding.webp', 'assets/menus.webp'].map(f=>new URL(f,scope).href);
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(version);
  await cache.addAll(files.map(url=>new Request(url,{cache:'reload'})));
  await self.skipWaiting()
 })())
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const names=await caches.keys();
  await Promise.all(names.filter(n=>n.startsWith(prefix)&&n!==version).map(n=>caches.delete(n)));
  await self.clients.claim()
 })())
});
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);
 url.search='';url.hash='';
 const key=url.href===scope?files[0]:url.href;
 if(!files.includes(key))return;
 event.respondWith((async()=>{
  const cache=await caches.open(version);
  const saved=await cache.match(key);
  if(saved&&key.includes('/assets/'))return saved;
  try{
   const response=await fetch(event.request,{cache:'no-cache'});
   if(!response.ok)return saved||response;
   await cache.put(key,response.clone()).catch(()=>{});
   return response
  }catch(err){
   if(saved)return saved;
   throw err
  }
 })())
});
