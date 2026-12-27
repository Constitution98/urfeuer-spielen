// Hält die Startseite auf dem Gerät, damit das Spiel auch ohne Internet öffnet. Um die Spieldateien kümmert sich die Seite selbst.
const NAME = 'urfeuer-huelle-1', TEILE = ['./', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'], BASIS = new URL('./', self.location).href;
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(NAME).then(c => c.addAll(TEILE.map(t => new Request(t, { cache: 'reload' }))))); });
self.addEventListener('activate', e => e.waitUntil((async () => { for (const n of await caches.keys()) if (n.startsWith('urfeuer-huelle-') && n !== NAME) await caches.delete(n); await self.clients.claim(); })()));
self.addEventListener('fetch', e => {
  const r = e.request, u = r.url.split(/[?#]/)[0]; if (r.method !== 'GET' || !u.startsWith(BASIS)) return; const p = u.slice(BASIS.length), start = p === '' || p === 'index.html'; if (!start && !TEILE.includes(p)) return;
  const k = start ? BASIS : u; e.respondWith((async () => { const c = await caches.open(NAME), netz = fetch(k, { cache: 'no-cache' }).then(a => { if (a.ok) c.put(k, a.clone()); return a; }); const warte = new Promise(ok => setTimeout(ok, 3500)); try { const a = await Promise.race([netz, warte]); if (a && a.ok) return a; } catch (x) { /* offline */ } netz.catch(() => { }); return await c.match(k) || netz; })());
});
