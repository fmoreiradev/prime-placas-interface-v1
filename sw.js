/* Prime Placas — Service Worker PWA */
const CACHE_NAME = "prime-placas-v1";
const APP_SHELL = [
  "./",
  "./index.html",
  "./style.css",
  "./manifest.webmanifest",
  "./img/prime-placas.jpg",
  "./img/img-principal.png",
  "./img/img-principal.jpeg",
  "./img/img-fundo.jpg",
  "./img/img-fundo-sobre.jpg",
  "./img/Pinsbroches.jpg",
  "./img/chaveiroAco.jpg",
  "./img/crachaAco.jpg",
  "./img/img-francesco.jpeg",
  "./img/img-base-aerea.jpeg",
  "./img/img- latao.jpeg",
  "./img/img-placa-latao.jpeg",
  "./img/placasEmAcoEscovado.jpg",
  "./img/img-placa-aco-new.jpeg",
  "./img/img-cliente-aeronautica.jpeg",
  "./img/img-cliente-tino.png",
  "./img/img-cliente-impacto.jpeg",
  "./img/whatsapp.png",
  "./img/pwa-icon.svg"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(caches.match(request).then(cached => cached || fetch(request).then(response => {
    if (response && response.status === 200) {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
    }
    return response;
  }).catch(() => caches.match("./index.html"))));
});
