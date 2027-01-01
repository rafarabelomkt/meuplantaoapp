// Guarda o app no celular para abrir mesmo sem internet.
// A página tenta a versão nova por até 3 segundos; sem resposta (sem internet, sinal fraco,
// Wi-Fi sem conexão), abre na hora a cópia guardada. O resto abre da cópia e se atualiza por trás.
// Ao publicar uma versão nova, troque o número abaixo.
const VERSAO = "meu-plantao-v24";
const ESPERA = 3000;
const ARQUIVOS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./privacidade.html",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./icon.svg",
  "./apple-touch-icon.png",
  "./favicon-32.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(VERSAO).then((c) =>
      Promise.all(ARQUIVOS.map((u) => c.add(new Request(u, { cache: "reload" })).catch(() => {})))
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((nomes) => Promise.all(nomes.filter((n) => n !== VERSAO).map((n) => caches.delete(n))))
  );
  self.clients.claim();
});

function guardada(cache, req) {
  return cache.match(req, { ignoreSearch: true, ignoreVary: true })
    .then((g) => g || cache.match("./index.html"))
    .then((g) => g || cache.match("./"));
}

function daRede(cache, req) {
  return fetch(req, { cache: "no-cache" }).then((resp) => {
    if (resp && resp.ok && resp.type === "basic") cache.put(req, resp.clone());
    return resp;
  });
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  const pagina = req.mode === "navigate";
  e.respondWith(
    caches.open(VERSAO).then((cache) => {
      const rede = daRede(cache, req);
      if (!pagina) {
        // ícones e arquivos: a cópia na hora; sem cópia, a rede
        return cache.match(req, { ignoreSearch: true }).then((g) => {
          rede.catch(() => {});
          return g || rede.catch(() => guardada(cache, req));
        });
      }
      // a página: a versão nova se vier em até 3 s; senão, a cópia guardada
      return new Promise((ok) => {
        let feito = false;
        const usaCopia = () => guardada(cache, req).then((g) => {
          if (feito) return;
          if (g) { feito = true; ok(g); }
        });
        const t = setTimeout(usaCopia, ESPERA);
        rede.then((resp) => {
          if (feito) return;
          if (resp && resp.ok) { feito = true; clearTimeout(t); ok(resp); }
          else usaCopia().then(() => { if (!feito) { feito = true; ok(resp); } });
        }).catch(() => {
          clearTimeout(t);
          usaCopia().then(() => {
            if (!feito) { feito = true; ok(new Response("<meta charset=utf-8><p style='font-family:system-ui;padding:24px'>Abra o Meu Plantão uma vez com internet para ele funcionar sem internet.</p>", { headers: { "Content-Type": "text/html; charset=utf-8" } })); }
          });
        });
      });
    })
  );
});
