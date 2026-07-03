// Service Worker — Camelot, c'est nul. RPG
// Cache simple "network-first" : on sert le réseau quand dispo, le cache en secours (offline).
const CACHE_NAME = "camelot-rpg-v1";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
];

// Installation : on met en cache les fichiers de base
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

// Activation : on nettoie les anciens caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Requêtes : network-first, fallback cache
self.addEventListener("fetch", (event) => {
  // On ne gère que les GET http(s) (on laisse passer Supabase, fonts, etc. normalement)
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  // Ne pas mettre en cache les appels API externes (Supabase, etc.)
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        // Mettre à jour le cache avec la nouvelle réponse
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
        return response;
      })
      .catch(() => caches.match(event.request).then((r) => r || caches.match("./index.html")))
  );
});
