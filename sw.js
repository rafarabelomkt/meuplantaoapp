// Guarda o app no celular para abrir mesmo sem internet.
// Ao publicar uma versão nova, troque o número abaixo.
const VERSAO = "meu-plantao-v1";
const ARQUIVOS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./apple-touch-icon.png",
  "./favicon-32.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSAO).then((c) => c.addAll(ARQUIVOS)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((nomes) => Promise.all(nomes.filter((n) => n !== VERSAO).map((n) => caches.delete(n))))
  );
  self.clients.claim();
});

// Abre o que está guardado na hora e, em segundo plano, busca a versão nova para a próxima abertura.
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.open(VERSAO).then((cache) =>
      cache.match(e.request, { ignoreSearch: true }).then((guardado) => {
        const daRede = fetch(e.request)
          .then((resp) => {
            if (resp && resp.ok && new URL(e.request.url).origin === location.origin) cache.put(e.request, resp.clone());
            return resp;
          })
          .catch(() => guardado);
        return guardado || daRede;
      })
    )
  );
});
