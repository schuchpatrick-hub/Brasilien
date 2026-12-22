// Service Worker der Reise-App (von tools/build.py erzeugt)
const V = 'br26-5c5d90ba97', CORE = ["index.html", "manifest.webmanifest", "brasilien-reise.pdf", "audio/01de698ec3.mp3", "audio/01f028c488.mp3", "audio/03a1c24707.mp3", "audio/052f3f7fae.mp3", "audio/055ba29d31.mp3", "audio/061589cd66.mp3", "audio/09ef685e87.mp3", "audio/0a8aeed371.mp3", "audio/0b35d09e5a.mp3", "audio/0da96972a5.mp3", "audio/11f46bd5cf.mp3", "audio/14e8d0250d.mp3", "audio/18342d5d8c.mp3", "audio/1a31ebd40f.mp3", "audio/1cc7453d4a.mp3", "audio/1d70c0d39e.mp3", "audio/2115ce16b0.mp3", "audio/2a8c3d9539.mp3", "audio/44c236a43b.mp3", "audio/4bdbf50e7b.mp3", "audio/4db81ac46c.mp3", "audio/5049c81f0a.mp3", "audio/53b0e790d9.mp3", "audio/575039be6c.mp3", "audio/5ce7e82248.mp3", "audio/5d0e4a7fa8.mp3", "audio/5f15998960.mp3", "audio/5f4adb9d58.mp3", "audio/6e41bea3fb.mp3", "audio/7589f33f14.mp3", "audio/79da206649.mp3", "audio/7a377b1d56.mp3", "audio/8ca4404625.mp3", "audio/915bc28fe9.mp3", "audio/97419936f1.mp3", "audio/9bc7503a85.mp3", "audio/a0f0838ca3.mp3", "audio/a1cdf82728.mp3", "audio/a3754852ed.mp3", "audio/a878ca78fd.mp3", "audio/ad3b2ba79a.mp3", "audio/b1d186310f.mp3", "audio/b659f73ddf.mp3", "audio/c06acfefcf.mp3", "audio/c218beb0db.mp3", "audio/c5bf40d88d.mp3", "audio/cf5e7944da.mp3", "audio/e5ad566278.mp3", "audio/ed3af0a9c8.mp3", "audio/f560047866.mp3", "audio/f735b78f30.mp3", "audio/f7c1745323.mp3", "audio/f7ecf464d2.mp3", "audio/f8d56c1d8c.mp3", "audio/ff9d69a434.mp3", "crew/dajo.jpg", "crew/greisel.jpg", "crew/jonas.jpg", "crew/marco.jpg", "crew/patrick.jpg", "crew/simon.jpg", "fotos/copacabana.jpg", "fotos/guaruja.jpg", "fotos/iguacu.jpg", "fotos/ilha.jpg", "fotos/juma.jpg", "fotos/manaus.jpg", "fotos/paraty.jpg", "fotos/rio.jpg", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  // Seite: erst Netz (neuer Stand), ohne Netz der gespeicherte Stand
  if (r.mode === 'navigate' || u.pathname.endsWith('/') || u.pathname.endsWith('index.html')) {
    e.respondWith(fetch(r).then(res => { const c = res.clone(); caches.open(V).then(x => x.put('index.html', c)); return res; }).catch(() => caches.match('index.html')));
    return;
  }
  // Rest: aus dem Speicher, sonst laden und merken (Filme, Kart-Ton usw. erst beim ersten Abspielen)
  e.respondWith(caches.match(r, {ignoreSearch: true}).then(hit => hit || fetch(r).then(res => {
    if (res.ok && res.status === 200) { const c = res.clone(); caches.open(V).then(x => x.put(r, c)); }
    return res;
  })));
});
