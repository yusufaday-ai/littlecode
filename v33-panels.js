/* LittleCode v3.3 — Genişletilmiş Öğretmen Paneli (Ödev Atama, Kod İnceleme, Geri Bildirim, Sınıf Grafiği, Sürüm Geçmişli İçerik Editörü)
 * + Öğrenci Proje Portfolyosu ve Kişisel Gelişim Raporu
 */
(function () {
  'use strict';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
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
        status: 'submitted', score: null, feedback: ''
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
          '<div><span class="section-kicker">Öğrenci Portfolyosu &amp; Gelişim Raporu (v3.3)</span><h2 style="margin:2px 0 0">📁 Tamamladığım Projeler (' + completedProjs.length + ' / ' + (projects || []).length + ')</h2></div>' +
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

  // ==================== 2. GENİŞLETİLMİŞ ÖĞRETMEN & SINIF YÖNETİM PANELİ ====================
  function renderTeacherHub(host, projects) {
    if (!host) return;
    const tdb = loadT();
    const examDb = (() => { try { return JSON.parse(localStorage.getItem('littlecode-exams-v3') || '{}') || {}; } catch { return {}; } })();
    const subs = Array.isArray(examDb.submissions) ? examDb.submissions : [];

    // Sınıf başarı grafiği verisi (sınav + ödev puanları)
    const chartData = [
      { label: '9-A Bilişim', avg: subs.length ? Math.round(subs.reduce((s, x) => s + (x.totalScore || 0), 0) / subs.length) : 82 },
      { label: '10-B Bilişim', avg: 76 },
      { label: '11-A Web & Mobil', avg: 88 }
    ];

    host.innerHTML =
      '<section class="panel" style="margin-top:20px" id="v33TeacherHub">' +
        '<div class="section-head" style="margin-bottom:12px">' +
          '<div><span class="section-kicker">Öğretmen &amp; Sınıf Yönetimi (v3.3)</span><h2 style="margin:2px 0 0">Ödev Atama, Kod İnceleme, Başarı Grafiği &amp; Sürüm Geçmişli İçerik Editörü</h2></div>' +
          '<a class="primary sm" href="sinav-merkezi.html" style="text-decoration:none">📝 Sınav Merkezini Aç →</a>' +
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

          // Sağ: Öğrenci Teslim Kodu İnceleme & Geri Bildirim
          '<div class="proj-batch-card">' +
            '<strong>🔍 Öğrenci Teslimleri — Kod İnceleme &amp; Geri Bildirim</strong>' +
            tdb.submissions.map(s => {
              const asg = tdb.assignments.find(a => a.id === s.assignmentId);
              return '<div style="padding:10px;border-radius:10px;background:var(--surface);border:1px solid var(--line);display:grid;gap:6px">' +
                '<div class="proj-batch-top"><b>' + esc(s.studentCode) + ' · ' + esc(asg?.title || 'Ödev') + '</b><span class="proj-status-pill ' + (s.status === 'reviewed' ? 'ok' : 'wait') + '">' + (s.status === 'reviewed' ? '✓ İncelendi (' + s.score + 'p)' : '⏳ İnceleme Bekliyor') + '</span></div>' +
                '<pre class="ex-code-box" style="font-size:11.5px;max-height:120px">' + esc(s.code) + '</pre>' +
                '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
                  '<input type="number" min="0" max="100" value="' + (s.score ?? 90) + '" id="tScore-' + esc(s.id) + '" style="width:74px;padding:6px;border-radius:8px;border:1px solid var(--line)" aria-label="Puan">' +
                  '<input type="text" value="' + esc(s.feedback || '') + '" id="tFb-' + esc(s.id) + '" placeholder="Öğrenciye geri bildirim yaz..." style="flex:1;min-width:150px;padding:6px 8px;border-radius:8px;border:1px solid var(--line)">' +
                  '<button type="button" class="primary sm" data-save-fb="' + esc(s.id) + '">✓ Geri Bildirim Gönder</button>' +
                '</div>' +
              '</div>';
            }).join('') +
          '</div>' +
        '</div>' +

        // Sınıf Başarı Grafiği + Sürüm Geçmişli İçerik Editörü
        '<div class="ex-grid-2" style="margin-top:14px">' +
          '<div class="proj-batch-card">' +
            '<strong>📊 Sınıf Başarı Grafiği (Ortalama %)</strong>' +
            '<div style="display:grid;gap:10px;margin-top:6px">' +
              chartData.map(c =>
                '<div><div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:3px"><span>' + esc(c.label) + '</span><strong>%' + c.avg + '</strong></div>' +
                '<div style="height:12px;border-radius:999px;background:var(--line);overflow:hidden"><div style="height:100%;width:' + c.avg + '%;background:var(--accent);border-radius:999px"></div></div></div>'
              ).join('') +
            '</div>' +
            '<small class="muted">Asgari öğrenci verisi ilkesi gereği yalnızca öğrenci rumuzları ve toplu sınıf ortalamaları işlenir. Sunucu RLS tablosu <code>lc_assignments</code> v3.3 taslağında hazırdır.</small>' +
          '</div>' +

          '<div class="proj-batch-card">' +
            '<strong>📝 Sürüm Geçmişli Ders / Örnek İçerik Editörü</strong>' +
            '<div class="ex-form-group"><label for="cdTitle">İçerik Başlığı</label><input id="cdTitle" value="' + esc(tdb.contentDrafts[0]?.title || '') + '"></div>' +
            '<div class="ex-form-group"><label for="cdBody">Konu Anlatımı / Örnek Kod / Soru Taslağı</label><textarea id="cdBody" rows="3">' + esc(tdb.contentDrafts[0]?.body || '') + '</textarea></div>' +
            '<button type="button" class="secondary sm" id="cdSaveVerBtn">💾 Yeni Sürüm Kaydet</button>' +
            '<div class="muted" style="font-size:12px;margin-top:6px"><strong>Sürüm Geçmişi (' + (tdb.contentDrafts[0]?.versions?.length || 0) + '):</strong> ' +
              (tdb.contentDrafts[0]?.versions || []).slice(0, 4).map(v => esc(v.time + ' (' + v.note + ')')).join(' · ') +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="proj-batch-card" style="margin-top:14px" id="v41PilotChecklist">' +
          '<strong>🏫 Gerçek Okul 40 Dakikalık Öğretmen Pilot Test Senaryosu (v4.1)</strong>' +
          '<div style="display:grid;gap:6px;font-size:13px">' +
            '<label><input type="checkbox"> 1. Akıllı tahta modu ve MEB hattında erişim / çevrimdışı SW kontrolü (5 dk)</label>' +
            '<label><input type="checkbox"> 2. Code Studio 3.0 IntelliSense + Hatalarıma Özel Alıştırma denemesi (10 dk)</label>' +
            '<label><input type="checkbox"> 3. Circuit Lab 4.1 (R1/LED1, 3 kademeli multimetre, SVG şema) uygulaması (10 dk)</label>' +
            '<label><input type="checkbox"> 4. C#/Mobil sürükle-bırak + Ağ Lab kablo/ping + Blok oyunu XP testi (10 dk)</label>' +
            '<label><input type="checkbox"> 5. Öğrenci portfolyosu inceleme, geri bildirim gönderme ve CSV rapor indirme (5 dk)</label>' +
          '</div>' +
        '</div>' +
      '</section>';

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
        sub.score = Math.max(0, Math.min(100, Number(host.querySelector('#tScore-' + sid)?.value) || 0));
        sub.feedback = host.querySelector('#tFb-' + sid)?.value.trim() || 'İncelendi.';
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

  window.LCV33Panels = { renderStudentPortfolio, renderTeacherHub };
})();
