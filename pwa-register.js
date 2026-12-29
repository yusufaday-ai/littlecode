/* LittleCode v3.3 — PWA Service Worker Kaydı & Çevrimdışı Taslak Durum Bildirimi */
(function () {
  'use strict';
  const isSecure = location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  if ('serviceWorker' in navigator && isSecure) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {});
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

  window.addEventListener('online', updateOfflineBanner);
  window.addEventListener('offline', updateOfflineBanner);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', updateOfflineBanner);
  else updateOfflineBanner();
})();
