/* LittleCode v4.2 — Kişisel Öğrenme Asistanı
 * - Öğrencinin hata geçmişi (Code Studio errorLog), ders/test ilerlemesi ve adaptiveStreak verisine göre:
 *   1) Otomatik zorluk seviyesi (Başlangıç / Orta / İleri)
 *   2) Eksik konu tespiti + doğrudan ders / alıştırma / proje önerileri
 *   3) Kişiselleştirilmiş 7-Günlük Haftalık Çalışma Programı (yerel takip)
 */
(function () {
  'use strict';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const PLAN_KEY = 'littlecode-weekly-plan-v42';
  const DAYS = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];

  const ERR_META = {
    syntax: { label: 'Sözdizimi & Girinti', modId: 'python', tip: 'İki nokta (:), girinti ve yazım kuralları pratiği', projCat: 'Python' },
    zero_div: { label: 'Sıfıra Bölme & Koşul Koruması', modId: 'python', tip: 'Koşullu bölme ve try/except alıştırması', projCat: 'Python' },
    name_err: { label: 'Değişken Tanımlama & Kapsam', modId: 'python', tip: 'Değişken adlandırma ve ilk değer atama', projCat: 'Python' },
    type_err: { label: 'Tip Dönüşümü (int / str)', modId: 'python', tip: 'f-string ve güvenli tür dönüşümü', projCat: 'Python' },
    loop_logic: { label: 'Döngüler & Sınır Değerleri', modId: 'python', tip: 'range() sınırları ve biriktirme döngüleri', projCat: 'Python' },
    cond_logic: { label: 'Koşul Yapıları (if / elif)', modId: 'python', tip: 'Karşılaştırma ve mantıksal operatörler', projCat: 'Python' },
    sql_where: { label: 'SQL WHERE & Sıralama', modId: 'sql', tip: 'Koşullu SQL sorguları ve ORDER BY', projCat: 'SQL' }
  };

  function computeAdaptiveLevel(doneRatio, studioData) {
    const streak = Number(studioData.adaptiveStreak || 0);
    const totalErrs = Object.values(studioData.errorLog || {}).reduce((a, b) => a + b, 0);
    if (doneRatio >= 0.55 || streak >= 3) return { level: 'İleri', color: '#7c3aed', reason: 'Yüksek tamamlama/başarı serisi — çok aşamalı ve zorlu görevler öneriliyor.' };
    if (doneRatio >= 0.18 || (streak >= 1 && totalErrs < 4)) return { level: 'Orta', color: '#f59e0b', reason: 'Temel kavramlar oturmuş — uygulamalı proje ve orta seviye görevlere geçiş öneriliyor.' };
    return { level: 'Başlangıç', color: '#10b981', reason: 'Adım adım rehberli dersler, satır satır açıklamalar ve temel alıştırmalar önceliklendirildi.' };
  }

  function loadChecks() {
    try { return JSON.parse(localStorage.getItem(PLAN_KEY) || '{}') || {}; } catch { return {}; }
  }
  function saveChecks(obj) {
    try { localStorage.setItem(PLAN_KEY, JSON.stringify(obj)); } catch {}
  }

  function renderPersonalAssistant(host, saved, projects, modules, onOpenLesson, onOpenProject) {
    if (!host) return;
    const mods = Array.isArray(modules) ? modules : [];
    const projs = Array.isArray(projects) ? projects : [];
    const studioData = (() => { try { return JSON.parse(localStorage.getItem('littlecode-studio-v3') || '{}') || {}; } catch { return {}; } })();

    const totalLessons = mods.reduce((s, m) => s + m.lessons.length, 0) || 1;
    const doneCount = mods.reduce((s, m) => s + m.lessons.filter((_, i) => saved.done[m.id + '-' + i]).length, 0);
    const doneRatio = doneCount / totalLessons;
    const adapt = computeAdaptiveLevel(doneRatio, studioData);

    // Eksik modülleri bul (en az tamamlananlardan ilk 3)
    const modProgress = mods.map((m, mi) => {
      const done = m.lessons.filter((_, li) => saved.done[m.id + '-' + li]).length;
      const nextLi = m.lessons.findIndex((_, li) => !saved.done[m.id + '-' + li]);
      return { m, mi, done, total: m.lessons.length, pct: Math.round((done / Math.max(1, m.lessons.length)) * 100), nextLi: nextLi >= 0 ? nextLi : 0 };
    });
    const missingMods = [...modProgress].filter(x => x.pct < 100).sort((a, b) => a.pct - b.pct).slice(0, 3);
    const errEntries = Object.entries(studioData.errorLog || {}).sort((a, b) => b[1] - a[1]);
    const topErr = errEntries[0] ? ERR_META[errEntries[0][0]] : null;

    // Seviyeye uygun tamamlanmamış proje öner
    const recProj = projs.find(p => !saved.done['proj-' + p.id] && (p.level || 'Başlangıç') === adapt.level)
      || projs.find(p => !saved.done['proj-' + p.id])
      || projs[0];

    // 7-Günlük Kişisel Çalışma Programı oluştur
    const checks = loadChecks();
    const weekPlan = DAYS.map((day, di) => {
      if (di === 0 && topErr) {
        return { day, focus: 'Hata Pekiştirme: ' + topErr.label, task: topErr.tip + ' (Code Studio 3.1)', mins: '20 dk', href: 'code-studio.html', kind: 'link' };
      }
      if (di === 5 && recProj) {
        return { day, focus: 'Hafta Sonu Projesi (' + adapt.level + ')', task: recProj.cat + ' — ' + recProj.title, mins: '30 dk', projId: recProj.id, kind: 'proj' };
      }
      if (di === 6) {
        return { day, focus: 'Tekrar & Kendini Sına', task: 'Haftalık kazanım tekrar testi (Sınav Merkezi)', mins: '20 dk', href: 'sinav-merkezi.html', kind: 'link' };
      }
      const pick = missingMods[di % Math.max(1, missingMods.length)] || modProgress[0];
      const les = pick?.m?.lessons?.[pick.nextLi];
      return {
        day,
        focus: (pick?.m?.name || 'Kodlama') + ' · ' + adapt.level,
        task: les ? ('Ders ' + (pick.nextLi + 1) + ': ' + les.title) : 'Uygulamalı tekrar',
        mins: '25 dk',
        mi: pick?.mi ?? 0,
        li: pick?.nextLi ?? 0,
        kind: 'lesson'
      };
    });

    const completedDays = weekPlan.filter((_, i) => checks['d' + i]).length;

    host.innerHTML =
      '<section class="panel" style="margin-top:18px" id="v42PersonalAssistant">' +
        '<div class="section-head" style="margin-bottom:12px">' +
          '<div>' +
            '<span class="section-kicker">Kişisel Öğrenme Asistanı (v4.2)</span>' +
            '<h2 style="margin:2px 0 0">🧭 Haftalık Çalışma Programım &amp; Akıllı Öneriler</h2>' +
          '</div>' +
          '<span style="padding:6px 12px;border-radius:999px;font-weight:800;font-size:12.5px;color:#fff;background:' + adapt.color + '">Otomatik Zorluk: ' + adapt.level + '</span>' +
        '</div>' +
        '<p class="muted" style="margin-top:0;font-size:13.5px">' + esc(adapt.reason) + '</p>' +

        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;margin-bottom:14px">' +
          '<div class="proj-batch-card">' +
            '<strong>📉 Öncelikli Eksik Konular</strong>' +
            (missingMods.length
              ? missingMods.map(x =>
                  '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:13px">' +
                    '<span>' + esc(x.m.name) + ' (%' + x.pct + ')</span>' +
                    '<button type="button" class="secondary sm" data-ast-mi="' + x.mi + '" data-ast-li="' + x.nextLi + '">Derse Git →</button>' +
                  '</div>'
                ).join('')
              : '<div class="muted">Tüm dersleri tamamladın! Harika bir başarı.</div>') +
          '</div>' +
          '<div class="proj-batch-card">' +
            '<strong>🎯 Sana Özel Alıştırma &amp; Proje</strong>' +
            '<div style="font-size:13px">' +
              (topErr
                ? '<div><b>Hata odağın:</b> ' + esc(topErr.label) + ' (' + errEntries[0][1] + ' kayıt) — <a href="code-studio.html">Code Studio’da çalış →</a></div>'
                : '<div><b>Code Studio:</b> <a href="code-studio.html">' + adapt.level + ' seviye akıllı görev çöz →</a></div>') +
              (recProj
                ? '<div style="margin-top:6px"><b>Önerilen Proje:</b> ' + esc(recProj.title) + ' (' + esc(recProj.level || adapt.level) + ') <button type="button" class="primary sm" data-ast-proj="' + esc(recProj.id) + '" style="margin-left:4px">Projeyi Aç</button></div>'
                : '') +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:6px">' +
          '<strong style="font-size:14px">🗓 7-Günlük Kişisel Çalışma Programı (' + completedDays + '/7 gün tamamlandı)</strong>' +
          '<small class="muted">İlerleme yalnızca bu cihazda yerel saklanır.</small>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:8px">' +
          weekPlan.map((w, i) => {
            const done = Boolean(checks['d' + i]);
            return '<div style="padding:10px;border-radius:10px;border:1px solid ' + (done ? '#10b981' : 'var(--line)') + ';background:' + (done ? 'rgba(16,185,129,.08)' : 'var(--surface)') + ';display:grid;gap:5px;font-size:12.5px">' +
              '<div style="display:flex;justify-content:space-between;align-items:center"><b>' + esc(w.day) + '</b><span class="muted">' + esc(w.mins) + '</span></div>' +
              '<div style="font-weight:700;color:var(--accent)">' + esc(w.focus) + '</div>' +
              '<div>' + esc(w.task) + '</div>' +
              '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px">' +
                '<label style="display:flex;align-items:center;gap:4px;cursor:pointer;font-size:12px"><input type="checkbox" data-plan-day="' + i + '"' + (done ? ' checked' : '') + '> Tamam</label>' +
                (w.kind === 'lesson'
                  ? '<button type="button" class="secondary sm" data-ast-mi="' + w.mi + '" data-ast-li="' + w.li + '" style="font-size:11px;padding:3px 7px">Aç</button>'
                  : w.kind === 'proj'
                    ? '<button type="button" class="secondary sm" data-ast-proj="' + esc(w.projId) + '" style="font-size:11px;padding:3px 7px">Aç</button>'
                    : '<a class="secondary sm" href="' + esc(w.href) + '" style="text-decoration:none;font-size:11px;padding:3px 7px">Aç</a>') +
              '</div>' +
            '</div>';
          }).join('') +
        '</div>' +
      '</section>';

    host.querySelectorAll('[data-plan-day]').forEach(cb => {
      cb.onchange = () => {
        const next = loadChecks();
        next['d' + cb.dataset.planDay] = cb.checked;
        saveChecks(next);
        renderPersonalAssistant(host, saved, projects, modules, onOpenLesson, onOpenProject);
      };
    });
    host.querySelectorAll('[data-ast-mi]').forEach(btn => {
      btn.onclick = () => { if (typeof onOpenLesson === 'function') onOpenLesson(Number(btn.dataset.astMi), Number(btn.dataset.astLi)); };
    });
    host.querySelectorAll('[data-ast-proj]').forEach(btn => {
      btn.onclick = () => { if (typeof onOpenProject === 'function') onOpenProject(btn.dataset.astProj); };
    });
  }

  window.LCV42Assistant = { renderPersonalAssistant, computeAdaptiveLevel };
})();
