/* Keeps the app on the device so it opens without the internet. A new version waits until the person says Update. */
importScripts('version.js');
const PREFIX='my-happy-pet-',CACHE=PREFIX+self.APP.version;
const FILES=["./", "index.html", "version.js", "working.js", "saves.js", "working.css", "vote.js", "vote.css", "back.js", "back.css", "kit.js", "kit.css", "snapshot.js", "names.js", "menus.css", "game.js", "qr.svg", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable.png", "fredoka-500.woff2", "fredoka-600.woff2"];
// The recorded voices are large and rarely change, so they're kept apart and stay through updates.
// If a voice file ever changes, raise the number in VOICE_NO, or people will keep the old one.
const VOICE_NO = 1, VOICE = PREFIX + 'voice-' + VOICE_NO, VOICES = ['voice-common.json', 'voice-bella.json', 'voice-stella.json', 'voice-pinto.json', 'voice-mittens.json', 'voice-biscuit.json', 'voice-your-kitty.json', 'voice-your-puppy.json'];
async function keepVoices() {
  const box = await caches.open(VOICE), old = VOICE_NO === 1 ? (await caches.keys()).filter(k => k.startsWith(PREFIX) && k !== CACHE && k !== VOICE) : []; // versions before this one kept these same voices with the app
  for (const f of VOICES) {
    if (await box.match(f)) continue;
    let hit = null; for (const k of old) hit ||= await (await caches.open(k)).match(f);
    if (hit) await box.put(f, hit); else await box.add(new Request(f, { cache: 'reload' }));
  }
}
self.addEventListener('install',e=>e.waitUntil(keepVoices().then(()=>caches.open(CACHE)).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))))));
/* other apps can share this web address, so only this app's own old copies are cleared */
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith(PREFIX)&&n!==CACHE&&n!==VOICE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='about')e.ports[0].postMessage(self.APP);if(e.data==='update')self.skipWaiting()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.searchParams.has('fresh'))return;
  e.respondWith(caches.open(CACHE).then(async c=>await c.match(e.request,{ignoreSearch:true})||await(await caches.open(VOICE)).match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'&&await c.match('index.html'))||fetch(e.request)))});
