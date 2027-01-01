/*
 * Guarda a "casca" do app para ele abrir rápido e também sem internet.
 * build/seoPlugin.ts preenche a versão e a lista de arquivos a cada build.
 */
const CACHE = 'viva-pane-__VERSION__';
const FILES = __FILES__;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(FILES.map((url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(
          names
            .filter((name) => name.startsWith('viva-pane-') && name !== CACHE)
            .map((name) => caches.delete(name))
        )
      )
      .then(() => self.clients.claim())
  );
});

async function fromCacheFirst(request) {
  const cache = await caches.open(CACHE);
  const saved = await cache.match(request);
  if (saved) return saved;
  const response = await fetch(request);
  if (response.ok) await cache.put(request, response.clone());
  return response;
}

async function fromNetworkFirst(request, page) {
  try {
    return await fetch(request);
  } catch (error) {
    const saved = await caches.match(page);
    if (saved) return saved;
    throw error;
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    // O painel e a API nunca vêm do cache
    if (url.pathname === '/' || url.pathname === '/encomendas') {
      event.respondWith(fromNetworkFirst(request, url.pathname));
    }
    return;
  }
  // Arquivos de /assets têm hash no nome: nunca mudam de conteúdo
  if (url.pathname.startsWith('/assets/')) event.respondWith(fromCacheFirst(request));
});
