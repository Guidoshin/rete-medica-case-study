const CACHE='rm-app-v5';
const FILES=['./','index.html','manifest.webmanifest','apple-touch-icon.png','icon-192.png','icon-512.png',
 'fonts/sora-latin-600-normal.woff2','fonts/sora-latin-700-normal.woff2','fonts/ibm-plex-sans-latin-400-normal.woff2',
 'fonts/ibm-plex-sans-latin-600-normal.woff2','fonts/ibm-plex-mono-latin-500-normal.woff2','idp/Logo_CIE_ID.svg','idp/entra_con_cie.svg','idp/social-apple.svg','idp/social-google.svg','idp/spid-ico-circle-bb.svg','idp/spid-idp-arubaid.svg','idp/spid-idp-etnaid.svg','idp/spid-idp-infocamereid.svg','idp/spid-idp-infocertid.svg','idp/spid-idp-intesigroupspid.svg','idp/spid-idp-lepidaid.svg','idp/spid-idp-namirialid.svg','idp/spid-idp-posteid.svg','idp/spid-idp-sielteid.svg','idp/spid-idp-spiditalia.svg','idp/spid-idp-teamsystemid.svg','idp/spid-idp-timid.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put('index.html',c));return r}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
