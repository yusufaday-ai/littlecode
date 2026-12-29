/* LittleCode v4.2 — PWA Service Worker Kaydı, Çevrimdışı Durum & Yavaş Ağ Tanı Kartı */
(function () {
  'use strict';
  const SW_CACHE_VERSION = 'littlecode-static-v4.2.1';
  const isSecure = location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  let swRegistered = false;

  if ('serviceWorker' in navigator && isSecure) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { scope: './' })
        .then(() => { swRegistered = true; })
        .catch(() => {});
    });
  }

  function updateOfflineBanner() {
    let bar = document.getElementById('lcOfflineBar');
    if (navigator.onLine) {
      if (bar) bar.hidden = true;
      return;
    }
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'lcOfflineBar';
      bar.className = 'v33-offline-bar';
      bar.setAttribute('role', 'status');
      bar.setAttribute('aria-live', 'polite');
      bar.textContent = '📡 Çevrimdışı moddasın — Ders içerikleri önbellekten çalışır; kod ve ödev taslakların yerel tarayıcıda güvenle saklanır.';
      document.body.prepend(bar);
    }
    bar.hidden = false;
  }

  function getStatus() {
    let localDrafts = 0;
    try {
      const m = JSON.parse(localStorage.getItem('littlecode-v2') || '{}') || {};
      localDrafts += Object.keys(m.drafts || {}).length;
      const cs = JSON.parse(localStorage.getItem('littlecode-studio-v3') || '{}') || {};
      localDrafts += Object.keys(cs.files || {}).length;
    } catch {}
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const netType = conn ? (conn.effectiveType || 'bilinmiyor') + (conn.saveData ? ' · Veri Tasarrufu' : '') : 'Standart';
    return {
      online: navigator.onLine,
      swReady: swRegistered || Boolean(navigator.serviceWorker && navigator.serviceWorker.controller),
      cacheVersion: SW_CACHE_VERSION,
      localDrafts,
      netType
    };
  }

  function renderCard(host) {
    if (!host) return;
    const s = getStatus();
    host.innerHTML =
      '<section class="panel" id="v42OfflineDiagCard">' +
        '<div class="section-head" style="margin-bottom:8px">' +
          '<div><span class="section-kicker">Okul Ortamı &amp; Yavaş İnternet Hazırlığı (v4.2)</span><h2 style="margin:2px 0 0;font-size:18px">📡 Çevrimdışı Çalışma &amp; Taslak Güvenliği</h2></div>' +
          '<span style="padding:4px 10px;border-radius:999px;font-size:12px;font-weight:800;background:' + (s.online ? 'rgba(16,185,129,.15);color:#047857' : 'rgba(245,158,11,.2);color:#92400e') + '">' + (s.online ? '● Çevrimiçi' : '● Çevrimdışı Mod') + '</span>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:8px;font-size:13px">' +
          '<div class="proj-batch-card"><b>Önbellek Sürümü</b><span><code>' + s.cacheVersion + '</code></span></div>' +
          '<div class="proj-batch-card"><b>Bağlantı Profili</b><span>' + s.netType + '</span></div>' +
          '<div class="proj-batch-card"><b>Yerel Taslak / Dosya</b><span>' + s.localDrafts + ' öğe güvende</span></div>' +
          '<div class="proj-batch-card"><b>Gizlilik Koruması</b><span>Sınav anahtarları &amp; Supabase asla önbelleğe alınmaz</span></div>' +
        '</div>' +
      '</section>';
  }

  window.LCPwaDiag = { getStatus, renderCard };
  window.addEventListener('online', updateOfflineBanner);
  window.addEventListener('offline', updateOfflineBanner);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', updateOfflineBanner);
  else updateOfflineBanner();
})();
