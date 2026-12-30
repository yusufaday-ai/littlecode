/* LittleCode v4.2 — Öğretmen & Sınıf Yönetimi + Öğrenci Portfolyosu
 * v4.2 Yenilikleri:
 * - Yerel Örnek Sınıf Verisi <-> Canlı Sunucu Verisi açık görsel ayrımı
 * - Kazanım Başarı Isı Haritası (MEB kazanımları bazlı yeşil/kehribar/kırmızı)
 * - Öğrenci Kod İnceleme & 3-Kriterli Rubrik Puanlama (Kod Doğruluğu /40, Algoritma /35, Okunabilirlik /25)
 * - Güvenli QR Paylaşım Kartı Üretici (Ders / Proje / Sınav Kodu — gizli anahtar ve PII KESİNLİKLE yasak)
 */
(function () {
  'use strict';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const T_KEY = 'littlecode-teacher-v33';

  const DEFAULT_T = {
    assignments: [
      {
        id: 'asg-py-1', className: '9-A Bilişim Teknolojileri', title: 'Sıcaklık Sensörü Haftalık Analiz',
        course: 'Python', projectId: 'p3-py-stats', dueDate: '2027-01-10',
        instructions: '25°C üstü gün sayısını, en yüksek değeri ve tam sayı ortalamayı hesaplayıp teslim edin.'
      }
    ],
    submissions: [
      {
        id: 'sub-demo-1', assignmentId: 'asg-py-1', studentCode: 'OGR-101',
        code: 'veriler = [20, 26, 22, 30, 28, 21, 21]\nsicak_gun = sum(1 for v in veriler if v > 25)\nprint(sicak_gun)\nprint(max(veriler))\nprint(sum(veriler) // len(veriler))',
        status: 'submitted', score: null, rubric: { accuracy: 36, logic: 32, readability: 22 }, feedback: ''
      }
    ],
    contentDrafts: [
      {
        id: 'cd-1', title: 'Döngülerde Sınır Değeri Hatası', course: 'Python',
        body: 'range(1, n + 1) kullanımında üst sınırın neden +1 artırıldığını sınıf örneğiyle açıklar.',
        versions: [{ time: '2026-12-29 09:30', note: 'İlk sürüm' }]
      }
    ]
  };

  function loadT() {
    try {
      const r = JSON.parse(localStorage.getItem(T_KEY) || 'null');
      if (r && typeof r === 'object') return { ...structuredClone(DEFAULT_T), ...r };
    } catch {}
    return structuredClone(DEFAULT_T);
  }
  function saveT(d) { try { localStorage.setItem(T_KEY, JSON.stringify(d)); } catch {} }

  // ==================== GÜVENLİ QR PAYLAŞIM YARDIMCILARI ====================
  const FORBIDDEN_QR_RE = /(answer_?key|secret|token|student_?id|email|password|apikey|jwt|auth_?key|private)/i;
  function sanitizeShareUrl(rawUrl) {
    try {
      const base = (typeof location !== 'undefined' && /^https?:/.test(location.origin)) ? location.origin + location.pathname.replace(/[^/]*$/, '') : 'https://littlecode.com.tr/';
      const u = new URL(rawUrl, base);
      for (const k of [...u.searchParams.keys()]) {
        if (FORBIDDEN_QR_RE.test(k) || FORBIDDEN_QR_RE.test(u.searchParams.get(k) || '')) u.searchParams.delete(k);
      }
      if (FORBIDDEN_QR_RE.test(u.hash)) u.hash = '';
      return u.toString();
    } catch {
      return 'https://littlecode.com.tr/';
    }
  }

  // ==================== GERÇEK ISO/IEC 18004 QR KOD ÜRETİCİ (ÇEVRİMDIŞI, REED-SOLOMON) ====================
  const QR_SPEC = [
    null,
    { v: 1, n: 21, dc: 19, ec: 7, bl: 1, al: [] },
    { v: 2, n: 25, dc: 34, ec: 10, bl: 1, al: [6, 18] },
    { v: 3, n: 29, dc: 55, ec: 15, bl: 1, al: [6, 22] },
    { v: 4, n: 33, dc: 80, ec: 20, bl: 1, al: [6, 26] },
    { v: 5, n: 37, dc: 108, ec: 26, bl: 1, al: [6, 30] },
    { v: 6, n: 41, dc: 136, ec: 18, bl: 2, al: [6, 34] }
  ];
  const GF_EXP = new Uint8Array(512), GF_LOG = new Uint8Array(256);
  (function initGF() {
    let x = 1;
    for (let i = 0; i < 255; i++) { GF_EXP[i] = x; GF_LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11d; }
    for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
  })();
  const gfMul = (a, b) => (a && b) ? GF_EXP[GF_LOG[a] + GF_LOG[b]] : 0;
  function rsEncode(data, ecLen) {
    let gen = [1];
    for (let i = 0; i < ecLen; i++) {
      const nxt = new Array(gen.length + 1).fill(0);
      for (let j = 0; j < gen.length; j++) { nxt[j] ^= gen[j]; nxt[j + 1] ^= gfMul(gen[j], GF_EXP[i]); }
      gen = nxt;
    }
    const rem = new Array(ecLen).fill(0);
    for (const byte of data) {
      const factor = byte ^ rem.shift();
      rem.push(0);
      for (let j = 0; j < ecLen; j++) rem[j] ^= gfMul(gen[j + 1], factor);
    }
    return rem;
  }
  function formatBits(mask) {
    // EC Level L = 01
    const data = (1 << 3) | mask;
    let rem = data << 10;
    for (let i = 14; i >= 10; i--) if ((rem >>> i) & 1) rem ^= 0x537 << (i - 10);
    return ((data << 10) | rem) ^ 0x5412;
  }
  function encodeQrMatrix(text) {
    const bytes = Array.from(new TextEncoder().encode(text));
    const spec = QR_SPEC.slice(1).find(s => bytes.length + 2 <= s.dc) || QR_SPEC[6];
    const usedBytes = bytes.slice(0, spec.dc - 2);
    const bits = [];
    const pushBits = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
    pushBits(0b0100, 4); // Byte mode
    pushBits(usedBytes.length, 8);
    usedBytes.forEach(b => pushBits(b, 8));
    const capBits = spec.dc * 8;
    pushBits(0, Math.min(4, capBits - bits.length));
    while (bits.length % 8 !== 0) bits.push(0);
    const dataCws = [];
    for (let i = 0; i < bits.length; i += 8) {
      let v = 0; for (let j = 0; j < 8; j++) v = (v << 1) | bits[i + j]; dataCws.push(v);
    }
    for (let padIdx = 0; dataCws.length < spec.dc; padIdx++) dataCws.push(padIdx % 2 === 0 ? 0xec : 0x11);

    const bSize = spec.dc / spec.bl;
    const dBlocks = [], eBlocks = [];
    for (let b = 0; b < spec.bl; b++) {
      const slice = dataCws.slice(b * bSize, (b + 1) * bSize);
      dBlocks.push(slice);
      eBlocks.push(rsEncode(slice, spec.ec));
    }
    const finalBits = [];
    for (let i = 0; i < bSize; i++) for (let b = 0; b < spec.bl; b++) { const v = dBlocks[b][i]; for (let k = 7; k >= 0; k--) finalBits.push((v >>> k) & 1); }
    for (let i = 0; i < spec.ec; i++) for (let b = 0; b < spec.bl; b++) { const v = eBlocks[b][i]; for (let k = 7; k >= 0; k--) finalBits.push((v >>> k) & 1); }

    const N = spec.n;
    const grid = Array.from({ length: N }, () => Array(N).fill(0));
    const func = Array.from({ length: N }, () => Array(N).fill(false));
    const setF = (r, c, v) => { if (r >= 0 && r < N && c >= 0 && c < N) { grid[r][c] = v ? 1 : 0; func[r][c] = true; } };
    const finder = (r0, c0) => {
      for (let r = -1; r <= 7; r++) for (let c = -1; c <= 7; c++) {
        const inside = r >= 0 && r <= 6 && c >= 0 && c <= 6;
        const dark = inside && (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
        setF(r0 + r, c0 + c, dark);
      }
    };
    finder(0, 0); finder(0, N - 7); finder(N - 7, 0);
    for (let i = 8; i < N - 8; i++) { setF(6, i, i % 2 === 0); setF(i, 6, i % 2 === 0); }
    for (const r0 of spec.al) for (const c0 of spec.al) {
      if (func[r0][c0]) continue;
      for (let dr = -2; dr <= 2; dr++) for (let dc = -2; dc <= 2; dc++) {
        setF(r0 + dr, c0 + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
      }
    }
    // Format bölgelerini rezerve et + dark module
    for (let i = 0; i <= 8; i++) { if (!func[8][i]) func[8][i] = true; if (!func[i][8]) func[i][8] = true; }
    for (let i = N - 8; i < N; i++) { if (!func[8][i]) func[8][i] = true; if (!func[i][8]) func[i][8] = true; }
    setF(4 * spec.v + 9, 8, 1);

    // Veri bitlerini zig-zag yerleştir
    let bi = 0, up = true;
    for (let right = N - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let k = 0; k < N; k++) {
        const r = up ? (N - 1 - k) : k;
        for (let dx = 0; dx < 2; dx++) {
          const c = right - dx;
          if (!func[r][c]) grid[r][c] = bi < finalBits.length ? finalBits[bi++] : 0;
        }
      }
      up = !up;
    }

    const maskFns = [
      (r, c) => (r + c) % 2 === 0,
      (r) => r % 2 === 0,
      (_, c) => c % 3 === 0,
      (r, c) => (r + c) % 3 === 0,
      (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
      (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
      (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
      (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0
    ];
    let bestGrid = null, bestScore = Infinity;
    for (let m = 0; m < 8; m++) {
      const g = grid.map((row, r) => row.map((v, c) => (!func[r][c] && maskFns[m](r, c)) ? (v ^ 1) : v));
      const fmt = formatBits(m);
      const b = i => (fmt >>> i) & 1;
      const c1 = [[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],[7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]];
      c1.forEach(([r, c], idx) => { g[r][c] = b(14 - idx); });
      for (let i = 0; i < 7; i++) g[N - 1 - i][8] = b(14 - i);
      for (let i = 0; i < 8; i++) g[8][N - 8 + i] = b(7 - i);
      // Basit ceza puanı: uzun ardışık aynı renk + karanlık dengesi
      let score = 0, dark = 0;
      for (let r = 0; r < N; r++) {
        let run = 1;
        for (let c = 0; c < N; c++) {
          if (g[r][c]) dark++;
          if (c > 0 && g[r][c] === g[r][c - 1]) { run++; if (run === 5) score += 3; else if (run > 5) score += 1; }
          else run = 1;
        }
      }
      score += Math.abs(Math.round((dark * 100) / (N * N)) - 50) * 2;
      if (score < bestScore) { bestScore = score; bestGrid = g; }
    }
    return bestGrid;
  }

  function buildSafeQrSvg(urlText) {
    const safe = sanitizeShareUrl(urlText);
    const grid = encodeQrMatrix(safe);
    const N = grid.length;
    const quiet = 4, cell = 5, size = (N + quiet * 2) * cell;
    let rects = '<rect width="' + size + '" height="' + size + '" fill="#ffffff"/>';
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        if (grid[r][c]) rects += '<rect x="' + ((quiet + c) * cell) + '" y="' + ((quiet + r) * cell) + '" width="' + cell + '" height="' + cell + '" fill="#000000"/>';
      }
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + size + ' ' + size + '" width="180" height="180" shape-rendering="crispEdges" role="img" aria-label="ISO 18004 Paylaşım QR kodu">' + rects + '</svg>';
  }

  // ==================== 1. ÖĞRENCİ PROJE PORTFOLYOSU & GELİŞİM RAPORU ====================
  function renderStudentPortfolio(host, saved, projects, modules) {
    if (!host) return;
    const completedProjs = (projects || []).filter(p => saved.done['proj-' + p.id]);
    const studioData = (() => { try { return JSON.parse(localStorage.getItem('littlecode-studio-v3') || '{}') || {}; } catch { return {}; } })();
    const errEntries = Object.entries(studioData.errorLog || {}).sort((a, b) => b[1] - a[1]);
    const doneModules = (modules || []).map(m => {
      const d = m.lessons.filter((_, j) => saved.done[m.id + '-' + j]).length;
      return { name: m.name, pct: Math.round((d / Math.max(1, m.lessons.length)) * 100), d, tot: m.lessons.length };
    });
    const strongest = [...doneModules].sort((a, b) => b.pct - a.pct).slice(0, 3);

    host.innerHTML =
      '<section class="panel" style="margin-top:18px" id="studentPortfolioSec">' +
        '<div class="section-head" style="margin-bottom:12px">' +
          '<div><span class="section-kicker">Öğrenci Portfolyosu &amp; Gelişim Raporu (v4.2)</span><h2 style="margin:2px 0 0">📁 Tamamladığım Projeler (' + completedProjs.length + ' / ' + (projects || []).length + ')</h2></div>' +
          '<div class="tools">' +
            '<a class="secondary sm" href="code-studio.html" style="text-decoration:none">🧠 Hatalarıma Özel Alıştırma →</a>' +
            '<button type="button" class="primary sm" id="exportPortfolioBtn">📄 Portfolyo Raporu İndir</button>' +
          '</div>' +
        '</div>' +
        (completedProjs.length
          ? '<div class="v33-port-grid">' + completedProjs.map(p => {
              const codeSnap = saved.drafts['proj-' + p.id] || p.solution || '';
              return '<article class="proj-batch-card approved">' +
                '<div class="proj-batch-top"><strong>' + esc(p.title) + '</strong><span class="proj-status-pill ok">' + esc(p.cat) + ' · ' + esc(p.level || 'Orta') + '</span></div>' +
                '<small class="muted">' + esc(p.goal || p.desc) + '</small>' +
                '<pre class="ex-code-box" style="max-height:110px;font-size:11.5px">' + esc(codeSnap.slice(0, 260)) + '</pre>' +
              '</article>';
            }).join('') + '</div>'
          : '<p class="muted">Henüz tamamladığın proje yok. <a href="#/projeler">Projeler Merkezi</a> üzerinden bir projeyi tamamlayarak portfolyona ekleyebilirsin.</p>') +
        '<div class="v33-growth-row" style="margin-top:14px">' +
          '<div class="proj-batch-card"><strong>🏆 En Güçlü Alanların</strong>' +
            strongest.map(s => '<div>' + esc(s.name) + ': <strong>%' + s.pct + '</strong> (' + s.d + '/' + s.tot + ')</div>').join('') +
          '</div>' +
          '<div class="proj-batch-card"><strong>🧠 Code Studio Hata &amp; Gelişim Analizi</strong>' +
            (errEntries.length
              ? errEntries.slice(0, 3).map(([k, v]) => '<div>Odak alanı <code>' + esc(k) + '</code>: ' + v + ' kayıt — <a href="code-studio.html">Özel alıştırmaya git</a></div>').join('')
              : '<div class="muted">Henüz hata kaydı yok; Code Studio’da çalıştırdıkça kişiselleştirilmiş öneriler burada oluşur.</div>') +
          '</div>' +
        '</div>' +
      '</section>';

    const expBtn = host.querySelector('#exportPortfolioBtn');
    if (expBtn) {
      expBtn.onclick = () => {
        const html = '<html><head><meta charset="utf-8"><title>LittleCode Öğrenci Portfolyosu</title></head><body><h1>LittleCode Öğrenci Proje Portfolyosu</h1><p>Tamamlanan proje: ' + completedProjs.length + '</p>' +
          completedProjs.map(p => '<h3>' + esc(p.title) + ' (' + esc(p.cat) + ')</h3><pre>' + esc(saved.drafts['proj-' + p.id] || p.solution || '') + '</pre>').join('') + '</body></html>';
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }));
        a.download = 'littlecode-ogrenci-portfolyosu.html';
        a.click();
      };
    }
  }

  // ==================== 2. ÖĞRETMEN & SINIF YÖNETİM PANELİ (v4.2) ====================
  function renderTeacherHub(host, projects) {
    if (!host) return;
    const tdb = loadT();
    const examDb = (() => { try { return JSON.parse(localStorage.getItem('littlecode-exams-v3') || '{}') || {}; } catch { return {}; } })();
    const subs = Array.isArray(examDb.submissions) ? examDb.submissions : [];
    const hasLiveServer = typeof authState !== 'undefined' && Boolean(authState.user) && Boolean(window.LCSupabaseExam?.isLiveConnected?.());

    const chartData = [
      { label: '9-A Bilişim (Örnek)', avg: subs.length ? Math.round(subs.reduce((s, x) => s + (x.totalScore || 0), 0) / subs.length) : 82 },
      { label: '10-B Bilişim (Örnek)', avg: 76 },
      { label: '11-A Web & Mobil (Örnek)', avg: 88 }
    ];

    const heatmapData = [
      { code: 'BT.9.1.2', name: 'Algoritma & Akış Şeması', pct: 89, note: 'Hedef üstü' },
      { code: 'BT.9.2.1', name: 'Python Koşul & Döngüler', pct: 74, note: 'Tekrar önerilir' },
      { code: 'BT.10.1.3', name: 'HTML5 & Duyarlı CSS Grid', pct: 84, note: 'Başarılı' },
      { code: 'BT.10.2.2', name: 'SQL Sorgulama & GROUP BY', pct: 58, note: 'Ek etüt gerekli' },
      { code: 'BT.11.1.1', name: 'Arduino/ESP32 Sensör & PWM', pct: 81, note: 'Başarılı' },
      { code: 'BT.11.3.1', name: 'Ağ Temelleri, IP & Alt Ağ', pct: 65, note: 'Ağ Lab pratiği' }
    ];

    host.innerHTML =
      '<section class="panel" style="margin-top:20px" id="v33TeacherHub">' +
        '<div class="section-head" style="margin-bottom:10px">' +
          '<div><span class="section-kicker">Öğretmen &amp; Sınıf Yönetimi (v4.2)</span><h2 style="margin:2px 0 0">Kazanım Haritası, Rubrik İnceleme, Güvenli QR &amp; Ödev Yönetimi</h2></div>' +
          '<a class="primary sm" href="sinav-merkezi.html" style="text-decoration:none">📝 Sınav Merkezini Aç →</a>' +
        '</div>' +

        // Veri Kaynağı Şeffaflık Şeridi (Yerel Örnek vs Canlı Sunucu)
        '<div id="v42DataSourceBanner" role="note" style="margin-bottom:14px;padding:10px 14px;border-radius:12px;font-size:13px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;' +
          (hasLiveServer
            ? 'background:rgba(16,185,129,.12);border:1px solid rgba(16,185,129,.35);color:#065f46'
            : 'background:rgba(245,158,11,.12);border:1px solid rgba(245,158,11,.42);color:#92400e') + '">' +
          '<span>' + (hasLiveServer
            ? '<strong>🟢 Canlı Sunucu Verisi Bağlı:</strong> Sınıf ve sınav kayıtları RLS korumalı Supabase sunucusundan okunmaktadır.'
            : '<strong>⚠ Yerel Örnek Sınıf Verisi (Canlı Sunucu Bağlı Değil):</strong> Aşağıdaki sınıf ortalamaları, ısı haritası ve teslimler bu tarayıcıdaki örnek/yerel kayıtlardır; gerçek öğrenci verisi içermez.') + '</span>' +
          '<span style="font-weight:800;font-size:11.5px;padding:3px 9px;border-radius:999px;background:rgba(0,0,0,.08)">' + (hasLiveServer ? 'SUNUCU MODU' : 'YEREL ÖRNEK MOD') + '</span>' +
        '</div>' +

        // Kazanım Başarı Isı Haritası
        '<div class="proj-batch-card" style="margin-bottom:14px" id="v42KazanimHeatmap">' +
          '<div class="proj-batch-top"><strong>🔥 MEB Kazanım Başarı Isı Haritası (Yerel Örnek Sınıf)</strong><small class="muted">🟢 %80+ · 🟡 %60–79 · 🔴 &lt;%60</small></div>' +
          '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:8px;margin-top:6px">' +
            heatmapData.map(h => {
              const bg = h.pct >= 80 ? 'rgba(16,185,129,.14)' : h.pct >= 60 ? 'rgba(245,158,11,.15)' : 'rgba(239,68,68,.14)';
              const bd = h.pct >= 80 ? '#10b981' : h.pct >= 60 ? '#f59e0b' : '#ef4444';
              return '<div style="padding:9px 11px;border-radius:10px;background:' + bg + ';border:1px solid ' + bd + ';font-size:12.5px">' +
                '<div style="display:flex;justify-content:space-between;font-weight:800"><span>' + esc(h.code) + '</span><span>%' + h.pct + '</span></div>' +
                '<div style="margin-top:3px;font-weight:600">' + esc(h.name) + '</div>' +
                '<small class="muted">' + esc(h.note) + '</small>' +
              '</div>';
            }).join('') +
          '</div>' +
        '</div>' +

        '<div class="ex-grid-2">' +
          // Sol: Sınıfa Ödev / Proje Atama
          '<div class="proj-batch-card">' +
            '<strong>📌 Sınıfa Yeni Ödev / Proje Ata</strong>' +
            '<div class="ex-form-group"><label for="tAsgClass">Sınıf</label><select id="tAsgClass"><option>9-A Bilişim Teknolojileri</option><option>10-B Bilişim Teknolojileri</option><option>11-A Web &amp; Mobil</option></select></div>' +
            '<div class="ex-form-group"><label for="tAsgTitle">Ödev / Proje Başlığı</label><input id="tAsgTitle" placeholder="Örn. Python Asal Sayı Fonksiyonu"></div>' +
            '<div class="ex-form-group"><label for="tAsgProj">Bağlı Proje (İsteğe Bağlı)</label><select id="tAsgProj"><option value="">Serbest Görev</option>' +
              (projects || []).slice(0, 30).map(p => '<option value="' + esc(p.id) + '">' + esc(p.cat + ' — ' + p.title) + '</option>').join('') +
            '</select></div>' +
            '<div class="ex-form-group"><label for="tAsgInst">Yönerge</label><textarea id="tAsgInst" rows="2" placeholder="Teslim kriterlerini yazın..."></textarea></div>' +
            '<button type="button" class="primary sm" id="tAddAsgBtn">＋ Ödevi Sınıfa Ata</button>' +
            '<div style="display:grid;gap:6px;margin-top:8px">' +
              tdb.assignments.map(a => '<div style="padding:8px;border-radius:8px;background:var(--surface);border:1px solid var(--line);font-size:12.5px"><b>' + esc(a.title) + '</b> · ' + esc(a.className) + '<div class="muted">' + esc(a.instructions) + '</div></div>').join('') +
            '</div>' +
          '</div>' +

          // Sağ: Öğrenci Teslim Kodu İnceleme & 3-Kriterli Rubrik Değerlendirme
          '<div class="proj-batch-card">' +
            '<strong>🔍 Öğrenci Kodu İnceleme &amp; Rubrik Değerlendirme</strong>' +
            tdb.submissions.map(s => {
              const asg = tdb.assignments.find(a => a.id === s.assignmentId);
              const rb = s.rubric || { accuracy: 36, logic: 32, readability: 22 };
              const tot = (rb.accuracy || 0) + (rb.logic || 0) + (rb.readability || 0);
              return '<div style="padding:10px;border-radius:10px;background:var(--surface);border:1px solid var(--line);display:grid;gap:6px">' +
                '<div class="proj-batch-top"><b>' + esc(s.studentCode) + ' · ' + esc(asg?.title || 'Ödev') + '</b><span class="proj-status-pill ' + (s.status === 'reviewed' ? 'ok' : 'wait') + '">' + (s.status === 'reviewed' ? '✓ İncelendi (' + s.score + '/100)' : '⏳ İnceleme Bekliyor') + '</span></div>' +
                '<pre class="ex-code-box" style="font-size:11.5px;max-height:120px">' + esc(s.code) + '</pre>' +
                '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;font-size:11.5px">' +
                  '<label>Doğruluk (/40)<input type="number" min="0" max="40" value="' + rb.accuracy + '" id="tRbAcc-' + esc(s.id) + '" style="width:100%;padding:4px;border-radius:6px;border:1px solid var(--line)"></label>' +
                  '<label>Algoritma (/35)<input type="number" min="0" max="35" value="' + rb.logic + '" id="tRbLog-' + esc(s.id) + '" style="width:100%;padding:4px;border-radius:6px;border:1px solid var(--line)"></label>' +
                  '<label>Okunabilirlik (/25)<input type="number" min="0" max="25" value="' + rb.readability + '" id="tRbRead-' + esc(s.id) + '" style="width:100%;padding:4px;border-radius:6px;border:1px solid var(--line)"></label>' +
                '</div>' +
                '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">' +
                  '<span style="font-size:12px;font-weight:800">Toplam: <b id="tScoreLbl-' + esc(s.id) + '">' + (s.score ?? tot) + '</b>/100</span>' +
                  '<input type="text" value="' + esc(s.feedback || '') + '" id="tFb-' + esc(s.id) + '" placeholder="Öğrenciye geri bildirim yaz..." style="flex:1;min-width:140px;padding:6px 8px;border-radius:8px;border:1px solid var(--line)">' +
                  '<button type="button" class="primary sm" data-save-fb="' + esc(s.id) + '">✓ Rubrikle Kaydet</button>' +
                '</div>' +
              '</div>';
            }).join('') +
          '</div>' +
        '</div>' +

        // Güvenli QR Paylaşım Kartı Üretici + Sınıf Başarı Grafiği
        '<div class="ex-grid-2" style="margin-top:14px">' +
          '<div class="proj-batch-card" id="v42QrCard">' +
            '<strong>📱 Güvenli QR Paylaşım Kartı (Ders / Proje / Sınav Kodu)</strong>' +
            '<small class="muted">QR adreslerinde asla cevap anahtarı, token veya öğrenci verisi bulunmaz.</small>' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
              '<select id="v42QrType" aria-label="Paylaşım türü" style="flex:1;min-width:120px;padding:6px;border-radius:8px;border:1px solid var(--line)">' +
                '<option value="lesson">Ders Bağlantısı</option>' +
                '<option value="project">Proje Bağlantısı</option>' +
                '<option value="exam">Sınav Kodu (Cevap Anahtarsız)</option>' +
              '</select>' +
              '<input id="v42QrTarget" value="python/1" aria-label="Hedef yol veya sınav kodu" style="flex:1;min-width:130px;padding:6px 8px;border-radius:8px;border:1px solid var(--line)" placeholder="python/1 veya SINAV-9A">' +
              '<button type="button" class="primary sm" id="v42QrGenBtn">QR Üret</button>' +
            '</div>' +
            '<div id="v42QrPreview" style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;padding:10px;border-radius:10px;background:var(--surface);border:1px solid var(--line)"></div>' +
          '</div>' +

          '<div class="proj-batch-card">' +
            '<strong>📊 Sınıf Başarı Grafiği &amp; Sürüm Geçmişli İçerik Editörü</strong>' +
            '<div style="display:grid;gap:8px;margin-top:4px">' +
              chartData.map(c =>
                '<div><div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:3px"><span>' + esc(c.label) + '</span><strong>%' + c.avg + '</strong></div>' +
                '<div style="height:10px;border-radius:999px;background:var(--line);overflow:hidden"><div style="height:100%;width:' + c.avg + '%;background:var(--accent);border-radius:999px"></div></div></div>'
              ).join('') +
            '</div>' +
            '<hr style="border:0;border-top:1px solid var(--line);margin:8px 0">' +
            '<div class="ex-form-group"><label for="cdTitle">İçerik Taslağı Başlığı</label><input id="cdTitle" value="' + esc(tdb.contentDrafts[0]?.title || '') + '"></div>' +
            '<div class="ex-form-group"><label for="cdBody">Not / Örnek Kod</label><textarea id="cdBody" rows="2">' + esc(tdb.contentDrafts[0]?.body || '') + '</textarea></div>' +
            '<button type="button" class="secondary sm" id="cdSaveVerBtn">💾 Yeni Sürüm Kaydet (' + (tdb.contentDrafts[0]?.versions?.length || 0) + ')</button>' +
          '</div>' +
        '</div>' +

        '<div class="proj-batch-card" style="margin-top:14px" id="v43LessonPlansBox">' +
          '<div class="proj-batch-top"><strong>📋 40 Dakikalık Hazır Uygulama &amp; Ders Planları (12 Konu · A4 Yazdırılabilir — v4.6)</strong>' +
            '<div class="tools" style="gap:6px">' +
              '<a class="secondary sm" href="code-studio.html#worksheet" style="text-decoration:none">📄 Uygulama Çalışma Kâğıdı Oluştur (215 Görev) →</a>' +
              '<select id="v43PlanSel" aria-label="Ders planı seçimi" style="padding:6px 10px;border-radius:8px;border:1px solid var(--line);font-size:12.5px">' +
                '<option value="python">🐍 Python: Koşullar &amp; Döngüler (9. Sınıf · 40 dk)</option>' +
                '<option value="html">🌐 HTML/CSS: Duyarlı Kart &amp; Grid Tasarımı (10. Sınıf · 40 dk)</option>' +
                '<option value="js">⚡ JavaScript: Diziler, Fonksiyonlar &amp; DOM (10. Sınıf · 40 dk)</option>' +
                '<option value="sql">🗄 SQL: WHERE, GROUP BY &amp; Tablo Analizi (10. Sınıf · 40 dk)</option>' +
                '<option value="circuit">⚡ Circuit Lab 4.3: Breadboard, LED &amp; Multimetre (11. Sınıf · 40 dk)</option>' +
                '<option value="esp32">📡 ESP32 IoT: Sensör Okuma &amp; Sanal MQTT (11. Sınıf · 40 dk)</option>' +
                '<option value="network">🌐 Ağ Lab 4.3: IP, Alt Ağ, DHCP &amp; DNS (11. Sınıf · 40 dk)</option>' +
                '<option value="csharp">⚙ C#: Formlar, Olaylar &amp; Nesne Temelleri (10. Sınıf · 40 dk)</option>' +
                '<option value="java">☕ Java: Metotlar, Diziler &amp; Kapsülleme (11. Sınıf · 40 dk)</option>' +
                '<option value="kotlin">🟣 Kotlin &amp; Mobil: when, Null Güvenliği &amp; Arayüz (11. Sınıf · 40 dk)</option>' +
                '<option value="ai">🤖 Yapay Zekâ: Prompt Mühendisliği &amp; Etik Doğrulama (12. Sınıf · 40 dk)</option>' +
                '<option value="cad3d">🧊 3B Modelleme &amp; Teknik Resim: Ölçülendirme &amp; STL (10. Sınıf · 40 dk)</option>' +
              '</select>' +
              '<button type="button" class="primary sm" id="v43PrintPlanBtn">🖨 A4 Ders Planı Yazdır</button>' +
            '</div>' +
          '</div>' +
          '<div id="v43PlanBody" style="margin-top:8px"></div>' +
        '</div>' +

        '<div class="proj-batch-card" style="margin-top:14px" id="v41PilotChecklist">' +
          '<strong>🏫 Gerçek Okul 40 Dakikalık Öğretmen Pilot Test Senaryosu (v4.5)</strong>' +
          '<div style="display:grid;gap:6px;font-size:13px">' +
            '<label><input type="checkbox"> 1. Akıllı tahta modu, QR ders paylaşımı ve çevrimdışı SW tanı kontrolü (5 dk)</label>' +
            '<label><input type="checkbox"> 2. Code Studio 3.5 görev bankası, görsel/tablo karşılaştırma &amp; aşamalı ipucu (10 dk)</label>' +
            '<label><input type="checkbox"> 3. Circuit Lab 4.3 (benzersiz R1/R2, paralel V / seri mA / enerjisiz Ω multimetre) (10 dk)</label>' +
            '<label><input type="checkbox"> 4. Ağ Lab L2 Switch (yönlendiricisiz aynı alt ağ) + L3 Router ARP/DHCP/DNS simülasyonu (10 dk)</label>' +
            '<label><input type="checkbox"> 5. Ders sonunda ortak PC "🧹 Oturumu Temizle" dışa aktarım ve güvenli sıfırlama (5 dk)</label>' +
          '</div>' +
        '</div>' +
      '</section>';

    function renderQr() {
      const type = host.querySelector('#v42QrType')?.value || 'lesson';
      const val = (host.querySelector('#v42QrTarget')?.value || 'python/1').trim().replace(/[^A-Za-z0-9/_-]/g, '');
      const rawUrl = type === 'lesson'
        ? 'https://littlecode.com.tr/#/ders/' + (val || 'python/1')
        : type === 'project'
          ? 'https://littlecode.com.tr/#/proje/' + (val || 'html-bilim')
          : 'https://littlecode.com.tr/sinav-merkezi.html?kod=' + encodeURIComponent(val || 'LC-SINAV-1');
      const safeUrl = sanitizeShareUrl(rawUrl);
      const box = host.querySelector('#v42QrPreview');
      if (!box) return;
      box.innerHTML =
        buildSafeQrSvg(safeUrl) +
        '<div style="flex:1;min-width:170px;display:grid;gap:6px;font-size:12.5px">' +
          '<span style="font-weight:800;color:#059669">✓ Gizli anahtar ve kişisel veri yok</span>' +
          '<code id="v42QrUrlText" style="word-break:break-all;font-size:11.5px;padding:6px;border-radius:6px;background:var(--surface-2)">' + esc(safeUrl) + '</code>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
            '<button type="button" class="secondary sm" id="v42QrCopyBtn">📋 Adresi Kopyala</button>' +
            '<button type="button" class="primary sm" id="v42QrPrintBtn">🖨 A4 QR İstasyon Kartı Yazdır</button>' +
          '</div>' +
        '</div>';
      const cbtn = box.querySelector('#v42QrCopyBtn');
      if (cbtn) cbtn.onclick = () => { navigator.clipboard?.writeText(safeUrl).catch(() => {}); cbtn.textContent = '✓ Kopyalandı'; };
      const pbtn = box.querySelector('#v42QrPrintBtn');
      if (pbtn) pbtn.onclick = () => {
        const qrSvg = buildSafeQrSvg(safeUrl);
        const cardHtml = '<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><title>LittleCode A4 QR Ders İstasyon Kartı</title><style>@page{size:A4 portrait;margin:16mm}body{font:12pt/1.5 "Segoe UI",Arial,sans-serif;color:#0f172a;margin:0}.card{border:2px solid #4f46e5;border-radius:16px;padding:22px;display:grid;gap:14px}.head{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #e2e8f0;padding-bottom:10px}.qr-row{display:flex;gap:22px;align-items:center}.steps{background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:12px 16px}.foot{font-size:10pt;color:#475569;border-top:1px dashed #cbd5e1;padding-top:8px}</style></head><body>' +
          '<div class="card"><div class="head"><div><strong style="font-size:16pt;color:#4f46e5">LittleCode — A4 QR Ders İstasyon Kartı</strong><div>Hedef: ' + esc(type === 'lesson' ? 'Ders Bağlantısı' : type === 'project' ? 'Proje Görevi' : 'Sınav Girişi') + ' · <code>' + esc(val || 'python/1') + '</code></div></div><span>Tarih: ' + new Date().toLocaleDateString('tr-TR') + '</span></div>' +
          '<div class="qr-row"><div>' + qrSvg + '</div><div><h3 style="margin:0 0 6px">📱 Telefon / Tablet / Akıllı Tahta ile Okut</h3><p style="margin:0 0 8px"><code>' + esc(safeUrl) + '</code></p><p style="margin:0;color:#047857;font-weight:700">✓ Gizli anahtar, cevap anahtarı ve kişisel öğrenci verisi içermez.</p></div></div>' +
          '<div class="steps"><strong>Öğrenci İstasyon Adımları:</strong><ol style="margin:6px 0 0"><li>QR kodu okutup bağlantıyı aç.</li><li>A. Konu Anlatımı ve B. Uygulamalı Örnekleri incele.</li><li>C. Sıra Sizde görevini tamamla ve sonucunu öğretmeninle paylaş.</li><li>Ders sonunda ortak bilgisayar kullanıyorsan sağ üstten <b>🧹 Oturumu Temizle</b> ile çıkış yap.</li></ol></div>' +
          '<div class="foot">LittleCode Bilişim Teknolojileri Akademisi · littlecode.com.tr · A4 Baskı Formatı</div></div></body></html>';
        const w = window.open('', '_blank', 'width=840,height=980');
        if (w) { w.document.open(); w.document.write(cardHtml); w.document.close(); setTimeout(() => { try { w.print(); } catch {} }, 250); }
        else window.print();
      };
    }
    renderQr();
    host.querySelector('#v42QrGenBtn').onclick = renderQr;
    host.querySelector('#v42QrType').onchange = () => {
      const t = host.querySelector('#v42QrType').value;
      host.querySelector('#v42QrTarget').value = t === 'lesson' ? 'python/1' : t === 'project' ? 'html-bilim' : 'LC-9A-TEST';
      renderQr();
    };

    // 40 Dakikalık Hazır Uygulama & Ders Planı Oluşturucu (v4.5 — 12 Konu)
    const PLANS_40 = {
      python: { title: 'Python Koşul ve Döngü Yapıları', grade: '9. Sınıf · Programlama Temelleri', kazanim: 'BT.9.2.1 — Karar ve döngü yapılarını kullanarak problem çözer.', qr: 'https://littlecode.com.tr/#/ders/python/2', phases: [['0–5 dk', 'Giriş & Isınma', 'Akıllı tahtada QR kart paylaşılır; günlük hayattan karar örneği (not >= 50) tartışılır.'], ['5–15 dk', 'Kavram & İzleme', 'A. Konu Anlatımı üzerindeki sık yapılan hatalar (: ve girinti) ile adım adım döngü izleyici incelenir.'], ['15–30 dk', 'Uygulamalı Kodlama', 'Code Studio 3.5 Python görev bankasında Başlangıç/Orta görevler çözülür; farklı doğru algoritmalar test edilir.'], ['30–40 dk', 'Değerlendirme & Çıkış', 'Görünür + gizli test doğrulaması ve ortak PC "🧹 Oturumu Temizle" adımı tamamlanır.']] },
      html: { title: 'HTML5 & Duyarlı CSS Grid Tasarımı', grade: '10. Sınıf · Web Tabanlı Uygulama', kazanim: 'BT.10.1.3 — Semantik HTML ve duyarlı CSS Grid yerleşimi uygular.', qr: 'https://littlecode.com.tr/#/ders/html/1', phases: [['0–5 dk', 'Giriş', 'Mobil (375 px) ve masaüstü ekran farkı canlı sandbox önizleme ile gösterilir.'], ['5–15 dk', 'Kavram & Erişilebilirlik', 'Semantik etiketler (<header>, <article>, <figure>) ve erişilebilir alt / label öznitelikleri işlenir.'], ['15–30 dk', 'Görsel Karşılaştırma', 'Code Studio 3.5 HTML görevinde Hedef Tasarım vs Senin Tasarımın yan yana karşılaştırılarak kart/grid tasarlanır.'], ['30–40 dk', 'Değerlendirme', 'Otomatik DOM + CSS + erişilebilirlik kontrolü ve proje portfolyosu kaydı.']] },
      js: { title: 'JavaScript Diziler, Fonksiyonlar ve Filtreleme', grade: '10. Sınıf · Web Tabanlı Uygulama', kazanim: 'BT.10.1.5 — JavaScript fonksiyonları ve dizi metotlarıyla istemci tarafı mantık geliştirir.', qr: 'https://littlecode.com.tr/code-studio.html#js', phases: [['0–5 dk', 'Giriş', 'Sepet toplamı ve filtreleme senaryosu üzerinden const/let ve dizi kavramı hatırlatılır.'], ['5–15 dk', 'Kavram & İzleme', 'for döngüsü ile filter/map/reduce arasındaki eşdeğerlik çözümlü örneklerle karşılaştırılır.'], ['15–30 dk', 'Uygulamalı Kodlama', 'Code Studio 3.5 izole JavaScript Worker ortamında Başlangıç ve Orta görevler çözülür.'], ['30–40 dk', 'Değerlendirme', 'Alternatif çözüm karşılaştırması, konsol çıktı farkı (diff) kontrolü ve kapanış.']] },
      sql: { title: 'SQL Filtreleme, Gruplama ve Sonuç Tablosu Analizi', grade: '10. Sınıf · Veri Tabanı Organizasyonu', kazanim: 'BT.10.2.2 — SQL SELECT, WHERE, GROUP BY ve ORDER BY sorgularıyla veri analiz eder.', qr: 'https://littlecode.com.tr/code-studio.html#sql', phases: [['0–5 dk', 'Giriş', 'ogrenciler, dersler ve projeler tablolarının şeması akıllı tahtada incelenir.'], ['5–15 dk', 'Kavram & İzleme', 'WHERE satır filtresi ile GROUP BY toplulaştırma farkı adım adım örneklerle gösterilir.'], ['15–30 dk', 'Uygulamalı Sorgu', 'Code Studio 3.5 SQL motorunda sorgular yazılır; Hedef Tablo vs Üretilen Tablo karşılaştırmasıyla doğrulanır.'], ['30–40 dk', 'Değerlendirme', 'Sınav Merkezi’nden seçilen 5 SQL kazanım sorusuyla sınıf değerlendirmesi yapılır.']] },
      circuit: { title: 'Breadboard Devresi & Doğrudan Pin Probuyla Ölçüm', grade: '11. Sınıf · Robotik & Kodlama', kazanim: 'BT.11.1.1 — Seri dirençli LED devresi kurar ve multimetreyle ölçüm yapar.', qr: 'https://littlecode.com.tr/circuit-lab/index.html?exp=LED+Blink', phases: [['0–5 dk', 'Giriş', 'Breadboard orta kanal yalıtımı ve güç rayları gösterilir.'], ['5–15 dk', 'Kavram & Güvenlik', 'Ohm Yasası (V=I·R), paralel voltaj, seri akım ve enerjisiz direnç ölçüm kuralları anlatılır.'], ['15–30 dk', 'Uygulama (Circuit Lab 4.3)', 'LED + 220 Ω direnç kurulur; doğrudan bileşen pinlerine kırmızı/siyah prob yerleştirilerek V, mA ve Ω okunur.'], ['30–40 dk', 'Değerlendirme', 'Devre kontrolü (✓) ve JSON devre kaydı dışa aktarılır.']] },
      esp32: { title: 'ESP32 Akıllı Sensör Okuma ve Sanal MQTT Telemetri', grade: '11. Sınıf · Nesnelerin İnterneti (IoT)', kazanim: 'BT.11.2.3 — Mikrodenetleyici ile sensör verisi okur ve IoT haberleşme mantığını uygular.', qr: 'https://littlecode.com.tr/circuit-lab/index.html?exp=DHT22', phases: [['0–5 dk', 'Giriş', 'Akıllı sera örneği üzerinden sensör → işlemci → aktüatör döngüsü tartışılır.'], ['5–15 dk', 'Kavram & Donanım', 'DHT22, HC-SR04 ve röle pin bağlantıları ile Code Studio Arduino görevleri incelenir.'], ['15–30 dk', 'Uygulama (Code Studio ↔ Circuit Lab)', 'Code Studio’daki ilgili Arduino/ESP32 görevinden tek tıkla Circuit Lab deneyi açılır, seri monitör izlenir.'], ['30–40 dk', 'Değerlendirme', 'Eğitim simülasyonu sınırları vurgulanır, seri grafik verileri yorumlanır.']] },
      network: { title: 'IPv4, Alt Ağ, DHCP ve DNS Sorun Giderme', grade: '11. Sınıf · Ağ Sistemleri', kazanim: 'BT.11.3.1 — Aynı/farklı alt ağ iletişimini, DHCP ve DNS çalışma mantığını uygular.', qr: 'https://littlecode.com.tr/#/ag-lab', phases: [['0–5 dk', 'Giriş', 'Aynı sınıftaki iki PC ile okul dışı sunucuya erişim farkı tartışılır.'], ['5–15 dk', 'Kavram & Paket İzleme', 'L2 Switch (ARP) vs L3 Router (Gateway) ve DHCP DORA adımları canlı gösterilir.'], ['15–30 dk', 'Sorun Giderme (Ağ Lab 4.3)', 'Öğrenciler 3 etkileşimli arıza görevini (DHCP, Gateway, DNS) çözerek doğrular.'], ['30–40 dk', 'Değerlendirme', 'Çözülen görev sayısı kontrol edilir ve ortak PC temizliği yapılır.']] },
      csharp: { title: 'C# Olay Tabanlı Programlama ve Form Tasarımı', grade: '10. Sınıf · Nesne Tabanlı Programlama', kazanim: 'BT.10.3.2 — C# karar, döngü, metot ve form bileşenleriyle uygulama geliştirir.', qr: 'https://littlecode.com.tr/code-studio.html#forms', phases: [['0–5 dk', 'Giriş', 'Masaüstü form uygulamasında buton tıklama (Click) olayı ve sınıf kavramı tanıtılır.'], ['5–15 dk', 'Kavram & Yapı', 'using System, veri tipleri, if/switch ve try/catch yapısı çözümlü örneklerle anlatılır.'], ['15–30 dk', 'Uygulama (C# Eğitim Simülatörü)', 'Code Studio C# görevleri ve C# Form Tasarımcısı üzerinden yapısal kodlama alıştırması yapılır.'], ['30–40 dk', 'Değerlendirme', 'Eğitim simülatörünün yapısal denetim sonuçları incelenir, yerel derleme (Visual Studio/.NET) farkı açıklanır.']] },
      java: { title: 'Java Metotlar, Diziler ve Nesne Kapsülleme', grade: '11. Sınıf · Nesne Tabanlı Programlama', kazanim: 'BT.11.4.1 — Java dilinde sınıf, metot, dizi ve kapsülleme ilkelerini uygular.', qr: 'https://littlecode.com.tr/code-studio.html#java', phases: [['0–5 dk', 'Giriş', 'public class Main ve static void main imzası ile tip güvenliği vurgulanır.'], ['5–15 dk', 'Kavram & İzleme', 'Dizi gezme, ArrayList ve private/getter-setter kapsülleme örneği tahtada adım adım izlenir.'], ['15–30 dk', 'Uygulama (Java Eğitim Simülatörü)', 'Code Studio 3.5 Java görev bankasından seviyeye uygun 2 görev çözülür.'], ['30–40 dk', 'Değerlendirme', 'Yapısal simülatör ölçütleri gözden geçirilir ve Sınıf Odağı moduyla özet yapılır.']] },
      kotlin: { title: 'Kotlin Null Güvenliği, when ve Mobil Arayüz Akışı', grade: '11. Sınıf · Mobil Uygulama Geliştirme', kazanim: 'BT.11.5.2 — Kotlin dilinde güvenli değişkenler, when ifadesi ve ekran bileşenleri geliştirir.', qr: 'https://littlecode.com.tr/code-studio.html#kotlin', phases: [['0–5 dk', 'Giriş', 'Android uygulamalarında NullPointerException riskinin Kotlin ?. ve ?: ile nasıl önlendiği konuşulur.'], ['5–15 dk', 'Kavram & Örnek', 'val/var ayrımı, when ifadesi ve data class yapısı çözümlü örneklerle işlenir.'], ['15–30 dk', 'Uygulama (Kotlin + Mobil Tasarımcı)', 'Code Studio Kotlin görevleri tamamlanır, ardından Mobil Uygulama Tasarımcısında örnek ekran prototiplenir.'], ['30–40 dk', 'Değerlendirme', 'Yapısal kontrol listesi değerlendirilir ve ekran akışı sınıfça paylaşılır.']] },
      ai: { title: 'Yapay Zekâ Araçları, Prompt Mühendisliği ve Doğrulama', grade: '12. Sınıf · Yapay Zekâ Uygulamaları', kazanim: 'BT.12.1.2 — Yapay zekâ araçlarına yapılandırılmış istem yazar ve çıktıları eleştirel doğrular.', qr: 'https://littlecode.com.tr/#/ders/ai/1', phases: [['0–5 dk', 'Giriş', 'Belirsiz istem ile rol-bağlam-kısıt içeren yapılandırılmış istem çıktıları karşılaştırılır.'], ['5–15 dk', 'Kavram & Etik', 'Halüsinasyon riski, kaynak doğrulama, telif ve kişisel veri gizliliği kuralları tartışılır.'], ['15–30 dk', 'Uygulama (Yapay Zekâ Atölyesi)', 'Öğrenciler ders/proje senaryosu için yapılandırılmış prompt tasarlar ve çıktıyı 3 kontrol ölçütüyle sınar.'], ['30–40 dk', 'Değerlendirme', 'En iyi doğrulama örnekleri paylaşılır, etik kontrol listesi tamamlanır.']] },
      cad3d: { title: '3B Modelleme, Teknik Resim Ölçülendirme ve STL Hazırlığı', grade: '10. Sınıf · Bilgisayarlı Tasarım', kazanim: 'BT.10.4.2 — 2B ölçülü teknik çizim ve 3B parametrik model oluşturup üretim dosyasına dönüştürür.', qr: 'https://littlecode.com.tr/#/ders/fusion/1', phases: [['0–5 dk', 'Giriş', 'Gerçek sensör kutusu üzerinden X-Y-Z eksenleri ve milimetre toleransları gösterilir.'], ['5–15 dk', 'Kavram & Görsel', 'Ön/üst/yan görünüşler, izometrik çizim ve katı model birleştirme kuralları anlatılır.'], ['15–30 dk', 'Uygulama (3B & Teknik Resim Stüdyosu)', 'Öğrenciler çoklu nesne ile temel gövde tasarlar, ölçülendirir ve STL/SVG dışa aktarımını sınar.'], ['30–40 dk', 'Değerlendirme', 'Ölçü doğruluğu ve 3B baskı uygunluğu (taban teması, et kalınlığı) değerlendirilir.']] }
    };
    function renderLessonPlan40() {
      const k = host.querySelector('#v43PlanSel')?.value || 'python';
      const p = PLANS_40[k] || PLANS_40.python;
      const box = host.querySelector('#v43PlanBody');
      if (!box) return;
      box.innerHTML =
        '<div style="font-size:12.8px;margin-bottom:6px"><strong>' + esc(p.title) + '</strong> · <span class="muted">' + esc(p.grade) + '</span> · <em>' + esc(p.kazanim) + '</em></div>' +
        '<table class="ex-table" style="font-size:12px"><thead><tr><th style="width:76px">Süre</th><th style="width:155px">Aşama</th><th>Öğretmen &amp; Öğrenci Etkinliği</th></tr></thead><tbody>' +
          p.phases.map(([t, stg, desc]) => '<tr><td><strong>' + esc(t) + '</strong></td><td>' + esc(stg) + '</td><td>' + esc(desc) + '</td></tr>').join('') +
        '</tbody></table>';
    }
    renderLessonPlan40();
    host.querySelector('#v43PlanSel')?.addEventListener('change', renderLessonPlan40);
    host.querySelector('#v43PrintPlanBtn')?.addEventListener('click', () => {
      const k = host.querySelector('#v43PlanSel')?.value || 'python';
      const p = PLANS_40[k] || PLANS_40.python;
      const qr = buildSafeQrSvg(p.qr);
      const html = '<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><title>40 Dakikalık Ders Planı — ' + esc(p.title) + '</title><style>@page{size:A4 portrait;margin:15mm}body{font:11pt/1.5 "Segoe UI",Arial,sans-serif;color:#0f172a}table{width:100%;border-collapse:collapse;margin-top:12px}th,td{border:1px solid #94a3b8;padding:8px;text-align:left}th{background:#f1f5f9}.top{display:flex;justify-content:space-between;align-items:center;gap:16px;border-bottom:2px solid #4f46e5;padding-bottom:10px}</style></head><body>' +
        '<div class="top"><div><h2 style="margin:0;color:#4f46e5">LittleCode — 40 Dakikalık Ders Planı</h2><p style="margin:4px 0"><strong>Ders:</strong> ' + esc(p.title) + ' (' + esc(p.grade) + ')</p><p style="margin:0"><strong>Kazanım:</strong> ' + esc(p.kazanim) + '</p></div><div>' + qr + '</div></div>' +
        '<table><thead><tr><th>Süre</th><th>Aşama</th><th>Etkinlik Akışı</th></tr></thead><tbody>' +
          p.phases.map(([t, stg, desc]) => '<tr><td><b>' + esc(t) + '</b></td><td>' + esc(stg) + '</td><td>' + esc(desc) + '</td></tr>').join('') +
        '</tbody></table></body></html>';
      const w = window.open('', '_blank', 'width=860,height=1000');
      if (w) { w.document.open(); w.document.write(html); w.document.close(); setTimeout(() => { try { w.print(); } catch {} }, 250); }
      else window.print();
    });

    host.querySelector('#tAddAsgBtn').onclick = () => {
      const title = host.querySelector('#tAsgTitle').value.trim();
      if (!title) return;
      tdb.assignments.unshift({
        id: 'asg-' + Date.now(), className: host.querySelector('#tAsgClass').value,
        title, course: 'Bilişim', projectId: host.querySelector('#tAsgProj').value || null,
        instructions: host.querySelector('#tAsgInst').value.trim() || 'Görev adımlarını tamamlayıp teslim ediniz.'
      });
      saveT(tdb); renderTeacherHub(host, projects);
    };

    host.querySelectorAll('[data-save-fb]').forEach(btn => {
      btn.onclick = () => {
        const sid = btn.dataset.saveFb;
        const sub = tdb.submissions.find(x => x.id === sid);
        if (!sub) return;
        const acc = Math.max(0, Math.min(40, Number(host.querySelector('#tRbAcc-' + sid)?.value) || 0));
        const log = Math.max(0, Math.min(35, Number(host.querySelector('#tRbLog-' + sid)?.value) || 0));
        const rd = Math.max(0, Math.min(25, Number(host.querySelector('#tRbRead-' + sid)?.value) || 0));
        sub.rubric = { accuracy: acc, logic: log, readability: rd };
        sub.score = acc + log + rd;
        sub.feedback = host.querySelector('#tFb-' + sid)?.value.trim() || ('Rubrik: Doğruluk ' + acc + '/40, Algoritma ' + log + '/35, Okunabilirlik ' + rd + '/25.');
        sub.status = 'reviewed';
        saveT(tdb); renderTeacherHub(host, projects);
      };
    });

    host.querySelector('#cdSaveVerBtn').onclick = () => {
      const d0 = tdb.contentDrafts[0] || { id: 'cd-1', title: '', body: '', versions: [] };
      d0.title = host.querySelector('#cdTitle').value.trim() || 'Taslak';
      d0.body = host.querySelector('#cdBody').value;
      d0.versions.unshift({ time: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }), note: 'v' + (d0.versions.length + 1) });
      tdb.contentDrafts[0] = d0;
      saveT(tdb); renderTeacherHub(host, projects);
    };
  }

  window.LCV33Panels = { renderStudentPortfolio, renderTeacherHub, sanitizeShareUrl, buildSafeQrSvg };
})();
