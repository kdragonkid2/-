// JARVIS Mk.5.1 — 오프라인 캐싱 서비스워커
// GitHub Pages(https)나 localhost에서만 index.html 쪽에서 등록합니다. file:// 나 미니앱 샌드박스에서는 등록하지 않아요.
const JARVIS_CACHE = "jarvis-mk5.1-cache-1";
const JARVIS_CORE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(JARVIS_CACHE)
      .then(cache => cache.addAll(JARVIS_CORE))
      .catch(() => {})
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== JARVIS_CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  let url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return; // 외부 요청은 건드리지 않아요

  // 페이지 이동은 네트워크 우선 → 성공하면 캐시 갱신, 오프라인이면 캐시로
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(JARVIS_CACHE).then(cache => cache.put("./index.html", copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match("./index.html").then(hit => hit || caches.match("./")))
    );
    return;
  }

  // 정적 파일은 캐시 우선 → 없으면 네트워크에서 받아 캐시에 저장
  event.respondWith(
    caches.match(req).then(hit => {
      if (hit) return hit;
      return fetch(req)
        .then(res => {
          if (res && res.status === 200 && res.type === "basic") {
            const copy = res.clone();
            caches.open(JARVIS_CACHE).then(cache => cache.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match("./index.html"));
    })
  );
});
