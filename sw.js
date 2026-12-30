/* LittleCode v3.3 — Sürümlü ve Güvenlik Bilinçli PWA Service Worker
 * KRİTİK GÜVENLİK KURALI:
 * - Supabase API, auth token, sınav cevap anahtarları, öğrenci teslimleri ve POST/PUT/PATCH/DELETE istekleri
 *   KESİNLİKLE önbelleğe alınmaz (network-only).
 * - Yalnızca aynı kökenli (same-origin) kamuya açık statik uygulama dosyaları sürümlü önbellekte tutulur.
 */
const CACHE_NAME = 'littlecode-static-v4.6';

const STATIC_SHELL = [
  './',
  './index.html',
  './style.css?v=4.4',
  './favicon.svg',
  './manifest.json',
  './lessons.js?v=3.4',
  './extra-lessons.js?v=3.4',
  './new-lessons.js?v=3.4',
  './labs.js?v=3.4',
  './projeler-v3.js?v=3.4',
  './projeler-grup3.js?v=3.4',
  './projeler-grup4.js?v=3.4',
  './projeler-grup5.js?v=3.4',
  './interaktif-animasyonlar.js?v=4.2',
  './studio-persistence.js?v=4.2',
  './v34-studios.js?v=4.2',
  './v40-labs.js?v=4.3',
  './v42-pedagogy.js?v=4.4',
  './v44-curriculum-quality.js?v=4.4',
  './v42-assistant.js?v=4.2',
  './v33-panels.js?v=4.6',
  './auth-admin.js?v=4.2',
  './code-assist.js?v=4.2.1',
  './littlecode-live-adapter.js?v=3.4',
  './pwa-register.js?v=4.6',
  './app.js?v=4.4',
  './sinav-supabase-client.js?v=3.4',
  './circuit-lab/v4-tools.js?v=4.3',
  './code-studio.html',
  './code-studio.css?v=4.6',
  './tasks-v45-web-py.js?v=4.5',
  './tasks-v45-sql-hw.js?v=4.5',
  './tasks-v45-sim.js?v=4.5',
  './tasks-v46-web-py.js?v=4.6',
  './tasks-v46-sql-hw.js?v=4.6',
  './tasks-v46-sim.js?v=4.6',
  './code-studio.js?v=4.6',
  './sinav-merkezi.html',
  './sinav-style.css?v=4.3',
  './sinav-docx.js?v=4.4',
  './sinav-engine.js?v=4.4',
  './mesleki-dersler.html',
  './mesleki-engine.js?v=4.3',
  './circuit-lab/index.html',
  './circuit-lab/style.css?v=4.2',
  './circuit-lab/app.js?v=4.5'
];

const NEVER_CACHE_RE = /supabase\.co|\/rest\/v1\/|\/auth\/v1\/|\/functions\/v1\/|answer_key|lc_exam|lc_submission|lc_assignment|rpc\//i;

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => Promise.allSettled(STATIC_SHELL.map(u => cache.add(u))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Harici kökenler, Supabase veya sınav/özel veri uçları ASLA önbelleğe alınmaz
  if (url.origin !== self.location.origin || NEVER_CACHE_RE.test(req.url)) return;

  // Statik varlıklar: ağ öncelikli (güncel sürüm anında gelsin), çevrimdışında önbellekten dön
  event.respondWith(
    fetch(req)
      .then(resp => {
        if (resp && resp.ok && resp.type === 'basic') {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, clone)).catch(() => {});
        }
        return resp;
      })
      .catch(() => caches.match(req).then(hit => hit || (req.mode === 'navigate' ? caches.match('./index.html') : undefined)))
  );
});
