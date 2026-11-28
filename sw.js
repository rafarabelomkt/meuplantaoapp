// Guarda o app no celular para abrir mesmo sem internet.
// Com internet, sempre busca a versão mais nova; sem internet, usa a cópia guardada.
// Ao publicar uma versão nova, troque o número abaixo.
const VERSAO = "meu-plantao-v14";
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
  e.waitUntil(caches.open(VERSAO).then((c) => c.addAll(ARQUIVOS.map((u) => new Request(u, { cache: "reload" })))));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((nomes) => Promise.all(nomes.filter((n) => n !== VERSAO).map((n) => caches.delete(n))))
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  if (new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    caches.open(VERSAO).then((cache) =>
      fetch(e.request, { cache: "no-cache" })
        .then((resp) => {
          if (resp && resp.ok) cache.put(e.request, resp.clone());
          return resp;
        })
        .catch(() => cache.match(e.request, { ignoreSearch: true }).then((g) => g || cache.match("./index.html")))
    )
  );
});
