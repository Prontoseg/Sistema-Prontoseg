// Service worker mínimo: não guarda nada em cache. Existe só para o navegador oferecer "Instalar app".
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
