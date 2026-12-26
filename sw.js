/* Keeps the app on the device so it opens without the internet. A new version waits until the person says Update. */
importScripts('version.js');
const PRE='my-happy-pet-',CACHE=PRE+self.APP.version;
const FILES=["./", "index.html", "version.js", "working.js", "working.css", "kit.js", "kit.css", "game.js", "qr.svg", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable.png", "fredoka-500.woff2", "fredoka-600.woff2", "voice-common.json", "voice-bella.json", "voice-stella.json", "voice-pinto.json", "voice-mittens.json", "voice-biscuit.json", "voice-your-kitty.json", "voice-your-puppy.json"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))))));
/* other apps can share this web address, so only this app's own old copies are cleared */
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith(PRE)&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='about')e.ports[0].postMessage(self.APP);if(e.data==='update')self.skipWaiting()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.searchParams.has('fresh'))return;
  e.respondWith(caches.open(CACHE).then(async c=>await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'&&await c.match('index.html'))||fetch(e.request)))});
