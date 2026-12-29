/* LittleCode v3.3 — 6 Konuda İnteraktif Pedagojik Animasyon Laboratuvarı
 * Konular: Döngüler, Diziler, Fonksiyonlar, Algoritmalar, SQL Sorgu Akışı, Elektronik Devre (Ohm Kanunu)
 */
(function () {
  'use strict';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const TOPICS = [
    { id: 'loops', icon: '🔁', title: 'Döngüler (for / while)' },
    { id: 'arrays', icon: '📦', title: 'Diziler & İndeks' },
    { id: 'functions', icon: '🧩', title: 'Fonksiyon Çağrı Yığını' },
    { id: 'algorithms', icon: '📊', title: 'Algoritmalar (Sıralama)' },
    { id: 'sql', icon: '🗄', title: 'SQL Sorgu Akışı' },
    { id: 'electronics', icon: '⚡', title: 'Elektronik (Ohm & LED)' }
  ];

  let activeTopic = 'loops';
  let animTimer = null;
  function stopAnim() { if (animTimer) { clearInterval(animTimer); animTimer = null; } }

  function renderStudio(container, initialTopic) {
    if (initialTopic && TOPICS.some(t => t.id === initialTopic)) activeTopic = initialTopic;
    stopAnim();
    container.innerHTML =
      '<section class="panel v33-anim-shell" aria-label="İnteraktif konu animasyonları">' +
        '<div class="section-head" style="margin-bottom:12px">' +
          '<div><span class="section-kicker">İnteraktif Görselleştirme Laboratuvarı (v3.3)</span><h2 style="margin:2px 0 0">Kavramları Adım Adım Canlandır</h2></div>' +
        '</div>' +
        '<div class="home-filters" role="tablist" aria-label="Animasyon konuları" style="margin-bottom:14px">' +
          TOPICS.map(t => '<button type="button" role="tab" class="filter-pill' + (activeTopic === t.id ? ' active' : '') + '" data-anim-topic="' + t.id + '" aria-selected="' + String(activeTopic === t.id) + '">' + t.icon + ' ' + esc(t.title) + '</button>').join('') +
        '</div>' +
        '<div id="v33AnimStage" class="v33-anim-stage"></div>' +
      '</section>';

    container.querySelectorAll('[data-anim-topic]').forEach(b => {
      b.onclick = () => { activeTopic = b.dataset.animTopic; renderStudio(container, activeTopic); };
    });

    const stage = container.querySelector('#v33AnimStage');
    if (activeTopic === 'loops') mountLoops(stage);
    else if (activeTopic === 'arrays') mountArrays(stage);
    else if (activeTopic === 'functions') mountFunctions(stage);
    else if (activeTopic === 'algorithms') mountAlgorithms(stage);
    else if (activeTopic === 'sql') mountSql(stage);
    else mountElectronics(stage);
  }

  // 1) DÖNGÜLER
  function mountLoops(el) {
    let i = 0, sum = 0, maxN = 5;
    const draw = () => {
      el.innerHTML =
        '<div class="v33-anim-grid">' +
          '<pre class="ex-code-box" style="margin:0">toplam = 0\nfor i in range(1, ' + (maxN + 1) + '):\n    toplam = toplam + i   # Adım ' + (i || '-') + '\nprint(toplam)</pre>' +
          '<div class="v33-anim-vis">' +
            '<div class="v33-var-boxes">' +
              '<div class="v33-vbox"><span>Sayaç (i)</span><strong>' + (i === 0 ? 'Başlamadı' : i) + '</strong></div>' +
              '<div class="v33-vbox accent"><span>Toplam</span><strong>' + sum + '</strong></div>' +
              '<div class="v33-vbox"><span>Koşul i &lt;= ' + maxN + '</span><strong>' + (i <= maxN ? 'True ✓' : 'Bitti') + '</strong></div>' +
            '</div>' +
            '<div class="v33-loop-track">' + Array.from({ length: maxN }, (_, k) => '<span class="v33-slot' + (k + 1 === i ? ' cur' : k + 1 < i ? ' done' : '') + '">' + (k + 1) + '</span>').join('') + '</div>' +
            '<div class="tools">' +
              '<button type="button" class="primary sm" id="lpStep">⏭ 1 Adım İlerle</button>' +
              '<button type="button" class="secondary sm" id="lpPlay">▶ Otomatik Oynat</button>' +
              '<button type="button" class="secondary sm" id="lpReset">↺ Sıfırla</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      el.querySelector('#lpStep').onclick = () => { if (i < maxN) { i++; sum += i; draw(); } };
      el.querySelector('#lpReset').onclick = () => { stopAnim(); i = 0; sum = 0; draw(); };
      el.querySelector('#lpPlay').onclick = () => {
        stopAnim(); i = 0; sum = 0; draw();
        animTimer = setInterval(() => { if (i < maxN) { i++; sum += i; draw(); } else stopAnim(); }, 650);
      };
    };
    draw();
  }

  // 2) DİZİLER
  function mountArrays(el) {
    let arr = [72, 88, 64, 95], filterOn = false;
    const draw = () => {
      el.innerHTML =
        '<div class="v33-anim-vis">' +
          '<p class="muted" style="margin:0 0 8px">Bellekte ardışık indeksler (`0`’dan başlar). Eleman ekle, çıkar veya `&gt;= 80` filtresini canlandır:</p>' +
          '<div class="v33-arr-row">' +
            arr.map((v, idx) => '<div class="v33-arr-cell' + (filterOn ? (v >= 80 ? ' pass' : ' dim') : '') + '"><small>[' + idx + ']</small><strong>' + v + '</strong></div>').join('') +
          '</div>' +
          '<div class="tools" style="margin-top:10px">' +
            '<button type="button" class="primary sm" id="arPush">＋ push() Rastgele Ekle</button>' +
            '<button type="button" class="secondary sm" id="arPop">− pop() Sonuncuyu Çıkar</button>' +
            '<button type="button" class="secondary sm" id="arFilt">' + (filterOn ? '✓ Filtreyi Kaldır' : '🔎 filter(x >= 80)') + '</button>' +
          '</div>' +
          '<div class="muted" style="font-size:12.5px;margin-top:6px">Uzunluk (len): <strong>' + arr.length + '</strong>' + (filterOn ? ' · Eşik üstü (>=80): <strong>' + arr.filter(x => x >= 80).length + ' eleman</strong>' : '') + '</div>' +
        '</div>';
      el.querySelector('#arPush').onclick = () => { if (arr.length < 8) { arr.push(Math.floor(55 + Math.random() * 45)); draw(); } };
      el.querySelector('#arPop').onclick = () => { if (arr.length > 1) { arr.pop(); draw(); } };
      el.querySelector('#arFilt').onclick = () => { filterOn = !filterOn; draw(); };
    };
    draw();
  }

  // 3) FONKSİYONLAR
  function mountFunctions(el) {
    let a = 6, b = 4, stage = 0;
    const steps = ['Çağrı bekleniyor: alan(en, boy)', '1) Parametreler kopyalandı: en=' + a + ', boy=' + b, '2) Fonksiyon gövdesi hesapladı: ' + a + ' × ' + b + ' = ' + (a * b), '3) return ' + (a * b) + ' çağırana döndü!'];
    const draw = () => {
      el.innerHTML =
        '<div class="v33-anim-grid">' +
          '<pre class="ex-code-box" style="margin:0">def alan(en, boy):\n    sonuc = en * boy\n    return sonuc\n\nx = alan(' + a + ', ' + b + ')</pre>' +
          '<div class="v33-anim-vis">' +
            '<div class="tools" style="margin-bottom:10px">' +
              '<label style="font-size:13px;font-weight:700">en <input type="number" id="fnA" value="' + a + '" min="1" max="50" style="width:60px"></label>' +
              '<label style="font-size:13px;font-weight:700">boy <input type="number" id="fnB" value="' + b + '" min="1" max="50" style="width:60px"></label>' +
              '<button type="button" class="primary sm" id="fnRun">▶ Çağrı Yığınını Canlandır</button>' +
            '</div>' +
            '<div class="v33-var-boxes">' +
              '<div class="v33-vbox' + (stage === 1 ? ' accent' : '') + '"><span>Girdi (Parametre)</span><strong>en=' + a + ', boy=' + b + '</strong></div>' +
              '<div class="v33-vbox' + (stage === 2 ? ' accent' : '') + '"><span>İşlem (Frame)</span><strong>' + (stage >= 2 ? a + ' × ' + b : '…') + '</strong></div>' +
              '<div class="v33-vbox' + (stage === 3 ? ' accent' : '') + '"><span>Dönüş (return)</span><strong>' + (stage >= 3 ? (a * b) : '…') + '</strong></div>' +
            '</div>' +
            '<div class="muted" style="font-size:13px;margin-top:8px">' + esc(steps[stage]) + '</div>' +
          '</div>' +
        '</div>';
      el.querySelector('#fnA').onchange = e => { a = Math.max(1, Number(e.target.value) || 1); stage = 0; mountFunctions(el); };
      el.querySelector('#fnB').onchange = e => { b = Math.max(1, Number(e.target.value) || 1); stage = 0; mountFunctions(el); };
      el.querySelector('#fnRun').onclick = () => {
        stopAnim(); a = Math.max(1, Number(el.querySelector('#fnA').value) || 6); b = Math.max(1, Number(el.querySelector('#fnB').value) || 4);
        stage = 1; draw();
        animTimer = setInterval(() => { if (stage < 3) { stage++; draw(); } else stopAnim(); }, 700);
      };
    };
    draw();
  }

  // 4) ALGORİTMALAR (KABARCIK SIRALAMA)
  function mountAlgorithms(el) {
    let arr = [48, 22, 74, 15, 60, 33], hi = [-1, -1], done = false;
    const draw = () => {
      el.innerHTML =
        '<div class="v33-anim-vis">' +
          '<div class="v33-bars">' +
            arr.map((v, idx) => '<div class="v33-bar' + (done ? ' done' : hi.includes(idx) ? ' cmp' : '') + '" style="height:' + (v * 1.5 + 24) + 'px">' + v + '</div>').join('') +
          '</div>' +
          '<div class="tools" style="margin-top:10px">' +
            '<button type="button" class="primary sm" id="alPlay">▶ Kabarcık Sıralamayı Oynat</button>' +
            '<button type="button" class="secondary sm" id="alShuf">🔀 Karıştır</button>' +
          '</div>' +
        '</div>';
      el.querySelector('#alShuf').onclick = () => { stopAnim(); arr = Array.from({ length: 6 }, () => Math.floor(15 + Math.random() * 75)); hi = [-1, -1]; done = false; draw(); };
      el.querySelector('#alPlay').onclick = () => {
        stopAnim(); done = false;
        const frames = [], a = [...arr];
        for (let i = 0; i < a.length; i++) {
          for (let j = 0; j < a.length - 1 - i; j++) {
            frames.push({ a: [...a], hi: [j, j + 1], done: false });
            if (a[j] > a[j + 1]) { [a[j], a[j + 1]] = [a[j + 1], a[j]]; frames.push({ a: [...a], hi: [j, j + 1], done: false }); }
          }
        }
        frames.push({ a: [...a], hi: [-1, -1], done: true });
        let f = 0;
        animTimer = setInterval(() => {
          if (f >= frames.length) { stopAnim(); return; }
          arr = frames[f].a; hi = frames[f].hi; done = frames[f].done; f++; draw();
        }, 320);
      };
    };
    draw();
  }

  // 5) SQL SORGU AKIŞI
  function mountSql(el) {
    const base = [
      { ad: 'Ada', sinif: '9A', notu: 92 },
      { ad: 'Mert', sinif: '10B', notu: 64 },
      { ad: 'Zeynep', sinif: '10B', notu: 96 },
      { ad: 'Kerem', sinif: '9A', notu: 76 },
      { ad: 'Elif', sinif: '11A', notu: 88 }
    ];
    let step = 0;
    const labels = [
      '1. FROM ogrenciler — Tüm 5 satır okunur',
      '2. WHERE notu >= 80 — 80 altı satırlar elenir (3 satır kalır)',
      '3. ORDER BY notu DESC — Büyükten küçüğe sıralanır',
      '4. LIMIT 2 — İlk 2 öğrenci sonuç olarak döner'
    ];
    const getRows = () => {
      let r = [...base];
      if (step >= 1) r = r.filter(x => x.notu >= 80);
      if (step >= 2) r.sort((a, b) => b.notu - a.notu);
      if (step >= 3) r = r.slice(0, 2);
      return r;
    };
    const draw = () => {
      const rows = getRows();
      el.innerHTML =
        '<div class="v33-anim-vis">' +
          '<div class="v33-sql-pills">' + labels.map((l, idx) => '<button type="button" class="filter-pill' + (step === idx ? ' active' : '') + '" data-sql-st="' + idx + '">' + (idx + 1) + '. Aşama</button>').join('') + '</div>' +
          '<p style="margin:8px 0;font-weight:700;font-size:13.5px">' + esc(labels[step]) + '</p>' +
          '<table class="ex-table"><thead><tr><th>ad</th><th>sinif</th><th>notu</th></tr></thead><tbody>' +
            rows.map(r => '<tr><td>' + esc(r.ad) + '</td><td>' + esc(r.sinif) + '</td><td><strong>' + r.notu + '</strong></td></tr>').join('') +
          '</tbody></table>' +
        '</div>';
      el.querySelectorAll('[data-sql-st]').forEach(b => { b.onclick = () => { step = Number(b.dataset.sqlSt); draw(); }; });
    };
    draw();
  }

  // 6) ELEKTRONİK (OHM KANUNU & LED AKIM AKIŞI)
  function mountElectronics(el) {
    let v = 5, r = 220;
    const draw = () => {
      const vf = 2.0;
      const ma = Math.max(0, ((v - vf) / r) * 1000);
      const glow = Math.min(1, ma / 18);
      const safe = ma <= 25 ? '✓ Güvenli LED akımı (5–20 mA önerilir)' : '⚠ Akım yüksek (>25 mA)! Direnci artır.';
      el.innerHTML =
        '<div class="v33-anim-grid">' +
          '<svg viewBox="0 0 320 155" style="width:100%;max-width:340px;background:#0f172a;border-radius:12px" role="img" aria-label="Ohm kanunu LED devresi">' +
            '<rect x="20" y="50" width="46" height="55" rx="6" fill="#2563eb"/><text x="43" y="82" fill="#fff" font-size="13" font-weight="700" text-anchor="middle">' + v + 'V</text>' +
            '<line x1="66" y1="62" x2="125" y2="62" stroke="#ef4444" stroke-width="3"/>' +
            '<rect x="125" y="50" width="66" height="24" rx="6" fill="#d6b482"/><text x="158" y="66" fill="#1e293b" font-size="11" font-weight="700" text-anchor="middle">' + r + ' Ω</text>' +
            '<line x1="191" y1="62" x2="255" y2="62" stroke="#38bdf8" stroke-width="3"/>' +
            '<circle cx="255" cy="78" r="18" fill="rgba(239,68,68,' + (0.2 + glow * 0.8).toFixed(2) + ')" stroke="#fca5a5" stroke-width="2"/>' +
            '<text x="255" y="82" fill="#fff" font-size="10" font-weight="700" text-anchor="middle">LED</text>' +
            '<line x1="255" y1="96" x2="255" y2="125" stroke="#94a3b8" stroke-width="3"/>' +
            '<line x1="43" y1="105" x2="43" y2="125" stroke="#94a3b8" stroke-width="3"/>' +
            '<line x1="43" y1="125" x2="255" y2="125" stroke="#94a3b8" stroke-width="3"/>' +
            '<text x="160" y="144" fill="#a7f3d0" font-size="12" font-weight="700" text-anchor="middle">I = (' + v + 'V − 2.0V) / ' + r + 'Ω = ' + ma.toFixed(1) + ' mA</text>' +
          '</svg>' +
          '<div class="v33-anim-vis">' +
            '<label style="display:block;font-size:13px;font-weight:700;margin-bottom:8px">Kaynak Gerilimi: <strong>' + v + ' V</strong><br><input id="elV" type="range" min="3.3" max="9" step="0.1" value="' + v + '" style="width:100%"></label>' +
            '<label style="display:block;font-size:13px;font-weight:700;margin-bottom:8px">Seri Direnç (R): <strong>' + r + ' Ω</strong><br><input id="elR" type="range" min="50" max="1000" step="10" value="' + r + '" style="width:100%"></label>' +
            '<div style="font-size:13px;font-weight:700;color:' + (ma > 25 ? '#dc2626' : '#059669') + '">' + safe + '</div>' +
            '<small class="muted">Eğitim amaçlı doğrusal LED (Vf = 2.0 V) DC modelidir. Tam devre kurulumu için <a href="circuit-lab/index.html">Circuit Lab 4.0</a> kullan.</small>' +
          '</div>' +
        '</div>';
      el.querySelector('#elV').oninput = e => { v = Number(e.target.value); draw(); };
      el.querySelector('#elR').oninput = e => { r = Number(e.target.value); draw(); };
    };
    draw();
  }

  window.LCAnimations = { renderStudio, TOPICS };
})();
