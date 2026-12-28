/* LittleCode Sınav Merkezi v3.0 — Öğretmen Sınav Oluşturma, Öğrenci Oturumu, Sınıf Yönetimi & Raporlar */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const STORE_KEY = 'littlecode-exams-v3';
  const MAIN_KEY = 'littlecode-v2';

  // Örnek hazır soru havuzu (tüm soru türleri kapsanır)
  const QUESTION_BANK = [
    {
      id: 'q1', type: 'test', course: 'Programlama Temelleri', grade: '9. Sınıf', kazanim: 'Python değişken ve çıktı komutları', difficulty: 'Kolay', points: 15,
      prompt: 'Python’da ekrana "Merhaba LittleCode" yazdırmak için doğru komut hangisidir?',
      opts: ['echo("Merhaba LittleCode")', 'print("Merhaba LittleCode")', 'Console.Write("Merhaba LittleCode")', 'printf("Merhaba LittleCode")'],
      answer: 1
    },
    {
      id: 'q2', type: 'tf', course: 'Programlama Temelleri', grade: '9. Sınıf', kazanim: 'Koşul ve döngü yapıları', difficulty: 'Kolay', points: 10,
      prompt: 'Doğru / Yanlış: Python’da range(1, 5) ifadesi 5 sayısını da üretir.',
      opts: ['Doğru', 'Yanlış'],
      answer: 1
    },
    {
      id: 'q3', type: 'fill', course: 'Web Tabanlı Uygulama', grade: '11. Sınıf', kazanim: 'HTML semantik etiketler', difficulty: 'Kolay', points: 15,
      prompt: 'HTML’de en büyük ana başlık için kullanılan etiket adı (parantezsiz, küçük harfle) nedir?',
      answerText: 'h1'
    },
    {
      id: 'q4', type: 'code_output', course: 'Programlama Temelleri', grade: '9. Sınıf', kazanim: 'Döngü izleme ve çıktı tahmini', difficulty: 'Orta', points: 15,
      prompt: 'Aşağıdaki Python kodunun üreteceği sayısal çıktı nedir?',
      code: 'toplam = 0\nfor i in range(1, 4):\n  toplam = toplam + i * 2\nprint(toplam)',
      answerText: '12'
    },
    {
      id: 'q5', type: 'code_fix', course: 'Programlama Temelleri', grade: '9. Sınıf', kazanim: 'Sözdizimi hata ayıklama', difficulty: 'Orta', points: 15,
      prompt: 'Hatalı kodu düzelt: `prnt(5 + 7)` satırının doğru Python yazımını gir.',
      code: 'prnt(5 + 7)',
      answerRegex: '^print\\s*\\(\\s*5\\s*\\+\\s*7\\s*\\)$'
    },
    {
      id: 'q6', type: 'match', course: 'Bilişim Temelleri', grade: '9. Sınıf', kazanim: 'Temel ağ ve donanım kavramları', difficulty: 'Orta', points: 15,
      prompt: 'Aşağıdaki kavramlardan RAM’in görevini seçerek eşleştir:',
      opts: ['Kalıcı dosya depolama birimi', 'Çalışan programların verilerini geçici tutan hızlı bellek', 'Görüntü çıkışı üreten çevre birimi', 'Ağ kablolarını bağlayan pasif kutu'],
      answer: 1
    },
    {
      id: 'q7', type: 'open', course: 'Programlama Temelleri', grade: '9. Sınıf', kazanim: 'Algoritma tasarlama', difficulty: 'Zor', points: 15,
      prompt: 'Klasik / Açık Uçlu (Öğretmen Onaylı): İki sayının ortalamasını hesaplayan algoritmayı 3 adımda kısaca açıkla.',
      rubric: '1) İki sayıyı al, 2) Toplayıp 2’ye böl, 3) Sonucu ekrana yazdır.'
    }
  ];

  const DEFAULT_DATA = {
    role: 'student', // 'student' | 'teacher'
    classes: [
      { id: 'cls-9a', name: '9-A Bilişim Teknolojileri', students: [{ code: 'OGR-101', alias: 'Öğrenci 101' }, { code: 'OGR-102', alias: 'Öğrenci 102' }] },
      { id: 'cls-10b', name: '10-B Bilişim Teknolojileri', students: [{ code: 'OGR-201', alias: 'Öğrenci 201' }] }
    ],
    exams: [
      {
        code: 'SINAV-2026',
        title: '9. Sınıf Programlama ve Bilişim Değerlendirme Sınavı',
        course: 'Programlama Temelleri',
        grade: '9. Sınıf',
        classId: 'cls-9a',
        durationMin: 20,
        passScore: 60,
        shuffle: true,
        booklet: 'A',
        startAt: '2026-01-01T08:00',
        endAt: '2026-12-31T23:59',
        allowHints: false,
        allowIntelliSense: false,
        allowSolution: false,
        questionIds: ['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7']
      }
    ],
    submissions: [],
    drafts: {}
  };

  let db = structuredClone(DEFAULT_DATA);
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
    if (raw && typeof raw === 'object') db = { ...db, ...raw };
  } catch {}
  function saveDb() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(db)); } catch {}
  }

  // Tema & Akıllı Tahta & XP
  function applyTheme(t) {
    document.documentElement.dataset.theme = t;
    if ($('exThemeBtn')) { $('exThemeBtn').textContent = t === 'dark' ? '☀' : '☾'; $('exThemeBtn').setAttribute('aria-pressed', String(t === 'dark')); }
  }
  applyTheme(document.documentElement.dataset.theme || 'light');
  $('exThemeBtn').onclick = () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    try { const m = JSON.parse(localStorage.getItem(MAIN_KEY) || '{}') || {}; m.theme = next; localStorage.setItem(MAIN_KEY, JSON.stringify(m)); } catch {}
    applyTheme(next);
  };
  let boardOn = false;
  $('exBoardBtn').onclick = () => { boardOn = !boardOn; document.body.classList.toggle('board-active', boardOn); };
  try {
    const m = JSON.parse(localStorage.getItem(MAIN_KEY) || '{}') || {};
    if ($('exXp')) $('exXp').textContent = Object.values(m.done || {}).filter(Boolean).length * 25 + Object.values(m.quiz || {}).filter(Boolean).length * 10 + (m.studioXp || 0);
  } catch {}

  let activeTab = 'student'; // 'student' | 'builder' | 'classes' | 'reports'
  let activeSession = null; // { exam, studentCode, booklet, answers, startedAt, endsAt, questions }
  let timerId = null;

  function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }

  function render() {
    stopTimer();
    const content = $('exContent');
    if (activeSession) {
      renderExamSession(content);
      return;
    }

    content.innerHTML =
      '<section class="hero">' +
        '<div>' +
          '<div class="eyebrow">LittleCode v3.0 • Ölçme ve Değerlendirme</div>' +
          '<h1>Sınav Merkezi</h1>' +
          '<p>Sınav koduyla güvenli öğrenci oturumu, öğretmen sınav oluşturucu (A/B kitapçığı), sınıf yönetimi, kazanım raporları ve PDF/Word/Excel dışa aktarma.</p>' +
        '</div>' +
        '<div class="progress-wrap"><b>' + db.exams.length + ' Sınav</b><div class="bar"><span style="width:100%"></span></div><small>' + db.submissions.length + ' tamamlanan oturum</small></div>' +
      '</section>' +

      '<div class="ex-tabs" role="tablist">' +
        '<button type="button" class="ex-tab' + (activeTab === 'student' ? ' active' : '') + '" data-ex-tab="student">🧑‍🎓 Sınav Kodu ile Giriş</button>' +
        '<button type="button" class="ex-tab' + (activeTab === 'builder' ? ' active' : '') + '" data-ex-tab="builder">👩‍🏫 Sınav Oluştur (Öğretmen)</button>' +
        '<button type="button" class="ex-tab' + (activeTab === 'classes' ? ' active' : '') + '" data-ex-tab="classes">🏫 Sınıflar &amp; Öğretmen Onayı</button>' +
        '<button type="button" class="ex-tab' + (activeTab === 'reports' ? ' active' : '') + '" data-ex-tab="reports">📊 Kazanım Raporu &amp; PDF/Word/Excel</button>' +
      '</div>' +
      '<div id="exTabPanel"></div>';

    content.querySelectorAll('[data-ex-tab]').forEach(b => {
      b.onclick = () => { activeTab = b.dataset.exTab; render(); };
    });

    const panel = $('exTabPanel');
    if (activeTab === 'student') renderStudentJoin(panel);
    else if (activeTab === 'builder') renderExamBuilder(panel);
    else if (activeTab === 'classes') renderClassesAndGrading(panel);
    else renderReports(panel);
  }

  // ==================== 1. ÖĞRENCİ SINAV GİRİŞİ ====================
  function renderStudentJoin(el) {
    el.innerHTML =
      '<div class="ex-grid-2">' +
        '<section class="panel">' +
          '<h2>Sınav Koduyla Oturuma Katıl</h2>' +
          '<p class="muted">Öğretmeninin paylaştığı sınav kodunu ve okul/öğrenci kodunu gir. Cevapların internet kesintisine karşı otomatik yedeklenir.</p>' +
          '<div class="ex-form-group"><label for="joinCode">Sınav Kodu</label><input id="joinCode" type="text" value="SINAV-2026" placeholder="Örn. SINAV-2026"></div>' +
          '<div class="ex-form-group"><label for="joinStudent">Öğrenci Kodu / Rumuz (Kişisel veri asgari)</label><input id="joinStudent" type="text" value="OGR-101" placeholder="Örn. OGR-101"></div>' +
          '<div class="ex-form-group"><label for="joinBooklet">Kitapçık</label><select id="joinBooklet"><option value="A">A Kitapçığı</option><option value="B">B Kitapçığı (Karışık Sıra)</option></select></div>' +
          '<button type="button" class="primary" id="startExamBtn">▶ Sınava Başla</button>' +
          '<div id="joinMsg" class="feedback" role="status"></div>' +
        '</section>' +
        '<section class="panel">' +
          '<h2>Aktif Sınavlar</h2>' +
          '<div style="display:grid;gap:10px">' +
            db.exams.map(ex =>
              '<div class="ex-q-card">' +
                '<div class="ex-q-head"><strong>' + esc(ex.title) + '</strong><span class="ex-q-badge">' + esc(ex.code) + '</span></div>' +
                '<div class="muted" style="font-size:13px">' + esc(ex.grade) + ' · ' + esc(ex.course) + ' · ' + ex.durationMin + ' dk · ' + ex.questionIds.length + ' soru · Geçme: ' + ex.passScore + '</div>' +
                '<div class="muted" style="font-size:12px">İpucu: ' + (ex.allowHints ? 'Açık' : 'Kapalı') + ' · IntelliSense: ' + (ex.allowIntelliSense ? 'Açık' : 'Kapalı') + ' · Çözüm: ' + (ex.allowSolution ? 'Açık' : 'Kapalı') + '</div>' +
              '</div>'
            ).join('') +
          '</div>' +
          '<div class="ex-sec-notice" style="margin-top:12px"><strong>🔒 Güvenlik &amp; Gizlilik:</strong> Sınav oturumu sırasında cevap anahtarları ve gizli testler öğrenci arayüzünde gösterilmez. Sunucu tabanlı RLS ve zaman doğrulaması için <code>supabase-v3-sinav-schema.sql</code> geçiş dosyası hazırdır.</div>' +
        '</section>' +
      '</div>';

    $('startExamBtn').onclick = () => {
      const code = $('joinCode').value.trim().toUpperCase();
      const stu = $('joinStudent').value.trim() || 'OGR-MISAFIR';
      const booklet = $('joinBooklet').value;
      const ex = db.exams.find(x => x.code.toUpperCase() === code);
      if (!ex) {
        $('joinMsg').textContent = 'Geçersiz sınav kodu. Örnek sınav için SINAV-2026 deneyebilirsin.';
        $('joinMsg').className = 'feedback show bad';
        return;
      }
      let qs = ex.questionIds.map(id => QUESTION_BANK.find(q => q.id === id)).filter(Boolean);
      if (booklet === 'B' || ex.shuffle) qs = [...qs].reverse();
      // İstemci oturumuna cevap anahtarlarını kopyalamadan temiz kopya aktar
      const safeQs = qs.map(({ id, type, course, grade, kazanim, difficulty, points, prompt, opts, code: qcode }) => ({ id, type, course, grade, kazanim, difficulty, points, prompt, opts, code: qcode }));
      const draftKey = ex.code + ':' + stu;
      const prevAnswers = db.drafts[draftKey] || {};
      activeSession = {
        exam: ex,
        studentCode: stu,
        booklet,
        questions: safeQs,
        answers: { ...prevAnswers },
        startedAt: Date.now(),
        endsAt: Date.now() + ex.durationMin * 60 * 1000
      };
      render();
    };
  }

  function renderExamSession(el) {
    const s = activeSession;
    const draftKey = s.exam.code + ':' + s.studentCode;
    el.innerHTML =
      '<div class="ex-session-bar">' +
        '<div><strong>' + esc(s.exam.title) + '</strong><div class="muted" style="font-size:12.5px">Öğrenci: ' + esc(s.studentCode) + ' · Kitapçık: ' + esc(s.booklet) + ' · Otomatik taslak kayıt açık</div></div>' +
        '<div style="display:flex;align-items:center;gap:12px">' +
          '<span class="ex-timer" id="exTimer">--:--</span>' +
          '<button type="button" class="primary" id="finishExamBtn">✓ Sınavı Bitir ve Gönder</button>' +
        '</div>' +
      '</div>' +
      '<div style="display:grid;gap:14px">' +
        s.questions.map((q, idx) => {
          const cur = s.answers[q.id];
          let inputHtml = '';
          if (q.type === 'test' || q.type === 'tf' || q.type === 'match') {
            inputHtml = '<div class="ex-opts">' + q.opts.map((o, oi) =>
              '<button type="button" class="ex-opt' + (cur === oi ? ' selected' : '') + '" data-ans-q="' + q.id + '" data-ans-v="' + oi + '"><span>' + 'ABCD'[oi] + ')</span> ' + esc(o) + '</button>'
            ).join('') + '</div>';
          } else if (q.type === 'open') {
            inputHtml = '<textarea rows="4" data-text-q="' + q.id + '" placeholder="Yanıtını buraya yaz (öğretmen onaylı değerlendirme)...">' + esc(cur || '') + '</textarea>';
          } else {
            inputHtml = '<input type="text" data-text-q="' + q.id + '" value="' + esc(cur || '') + '" placeholder="Yanıtını veya düzeltilmiş kodu yaz..." autocomplete="off">';
          }
          return '<article class="ex-q-card">' +
            '<div class="ex-q-head"><strong>Soru ' + (idx + 1) + ' (' + q.points + ' puan)</strong><span class="ex-q-badge">' + esc(q.kazanim) + ' · ' + esc(q.difficulty) + '</span></div>' +
            '<p style="margin:0">' + esc(q.prompt) + '</p>' +
            (q.code ? '<pre class="ex-code-box">' + esc(q.code) + '</pre>' : '') +
            inputHtml +
          '</article>';
        }).join('') +
      '</div>';

    el.querySelectorAll('[data-ans-q]').forEach(btn => {
      btn.onclick = () => {
        const qid = btn.dataset.ansQ, val = Number(btn.dataset.ansV);
        s.answers[qid] = val;
        db.drafts[draftKey] = { ...s.answers };
        saveDb();
        el.querySelectorAll('[data-ans-q="' + qid + '"]').forEach(b => b.classList.toggle('selected', Number(b.dataset.ansV) === val));
      };
    });
    el.querySelectorAll('[data-text-q]').forEach(inp => {
      inp.oninput = () => {
        s.answers[inp.dataset.textQ] = inp.value;
        db.drafts[draftKey] = { ...s.answers };
        saveDb();
      };
    });

    const submitNow = () => {
      stopTimer();
      let autoScore = 0, maxAuto = 0, hasOpen = false;
      const details = [];
      for (const q of s.questions) {
        const ref = QUESTION_BANK.find(x => x.id === q.id);
        const ans = s.answers[q.id];
        if (!ref) continue;
        if (ref.type === 'open') {
          hasOpen = true;
          details.push({ qid: q.id, kazanim: ref.kazanim, points: ref.points, earned: 0, pending: true, studentAnswer: String(ans || '') });
          continue;
        }
        maxAuto += ref.points;
        let ok = false;
        if (ref.type === 'test' || ref.type === 'tf' || ref.type === 'match') ok = ans === ref.answer;
        else if (ref.answerText) ok = String(ans || '').trim().toLowerCase() === ref.answerText.toLowerCase();
        else if (ref.answerRegex) ok = new RegExp(ref.answerRegex).test(String(ans || '').trim());
        const earned = ok ? ref.points : 0;
        autoScore += earned;
        details.push({ qid: q.id, kazanim: ref.kazanim, points: ref.points, earned, pending: false, ok });
      }
      const sub = {
        id: 'sub-' + Date.now(),
        examCode: s.exam.code,
        examTitle: s.exam.title,
        studentCode: s.studentCode,
        booklet: s.booklet,
        submittedAt: new Date().toLocaleString('tr-TR'),
        autoScore,
        teacherScore: 0,
        totalScore: autoScore,
        passScore: s.exam.passScore,
        pendingReview: hasOpen,
        details
      };
      db.submissions.unshift(sub);
      delete db.drafts[draftKey];
      saveDb();
      activeSession = null;
      activeTab = 'reports';
      render();
    };

    $('finishExamBtn').onclick = submitNow;
    const tick = () => {
      const rem = Math.max(0, Math.floor((s.endsAt - Date.now()) / 1000));
      const mm = String(Math.floor(rem / 60)).padStart(2, '0');
      const ss = String(rem % 60).padStart(2, '0');
      if ($('exTimer')) $('exTimer').textContent = '⏱ ' + mm + ':' + ss;
      if (rem <= 0) submitNow();
    };
    tick();
    timerId = setInterval(tick, 1000);
  }

  // ==================== 2. ÖĞRETMEN SINAV OLUŞTURUCU ====================
  function renderExamBuilder(el) {
    el.innerHTML =
      '<section class="panel">' +
        '<h2>Yeni Sınav Oluştur ve A/B Kitapçığı Üret</h2>' +
        '<div class="ex-grid-3">' +
          '<div class="ex-form-group"><label for="exTitle">Sınav Başlığı</label><input id="exTitle" value="1. Dönem 2. Bilişim Uygulama Sınavı"></div>' +
          '<div class="ex-form-group"><label for="exCourse">Ders</label><select id="exCourse"><option>Programlama Temelleri</option><option>Bilişim Teknolojilerinin Temelleri</option><option>Web Tabanlı Uygulama</option><option>Robotik ve Kodlama</option></select></div>' +
          '<div class="ex-form-group"><label for="exGrade">Sınıf Düzeyi</label><select id="exGrade"><option>9. Sınıf</option><option>10. Sınıf</option><option>11. Sınıf</option><option>Seçmeli</option></select></div>' +
          '<div class="ex-form-group"><label for="exClass">Atanacak Sınıf</label><select id="exClass">' + db.classes.map(c => '<option value="' + esc(c.id) + '">' + esc(c.name) + '</option>').join('') + '</select></div>' +
          '<div class="ex-form-group"><label for="exDur">Süre (Dakika)</label><input id="exDur" type="number" min="5" max="120" value="25"></div>' +
          '<div class="ex-form-group"><label for="exPass">Başarı Puanı</label><input id="exPass" type="number" min="20" max="100" value="60"></div>' +
          '<div class="ex-form-group"><label for="exStart">Başlangıç Zamanı</label><input id="exStart" type="datetime-local" value="2026-12-28T09:00"></div>' +
          '<div class="ex-form-group"><label for="exEnd">Bitiş Zamanı</label><input id="exEnd" type="datetime-local" value="2026-12-31T18:00"></div>' +
          '<div class="ex-form-group"><label for="exBooklet">Kitapçık Türü</label><select id="exBooklet"><option value="A/B">A ve B Kitapçığı (Karışık)</option><option value="A">Yalnızca A Kitapçığı</option></select></div>' +
        '</div>' +
        '<div class="ex-check-row">' +
          '<label><input type="checkbox" id="exShuffle" checked> Soruları karıştır</label>' +
          '<label><input type="checkbox" id="exHint"> İpucu izni</label>' +
          '<label><input type="checkbox" id="exIntel"> IntelliSense izni</label>' +
          '<label><input type="checkbox" id="exSol"> Çözüm gösterme izni</label>' +
        '</div>' +
        '<div style="margin:12px 0"><strong>Dahil Edilecek Sorular (7 soru türü):</strong><div style="display:grid;gap:6px;margin-top:8px">' +
          QUESTION_BANK.map(q =>
            '<label class="ex-opt"><input type="checkbox" data-pick-q="' + q.id + '" checked> <span>[' + esc(q.type.toUpperCase()) + ' · ' + q.points + 'p] ' + esc(q.prompt) + '</span></label>'
          ).join('') +
        '</div></div>' +
        '<div class="tools">' +
          '<button type="button" class="primary" id="createExamBtn">✦ Sınavı Oluştur ve Kod Üret</button>' +
          '<button type="button" class="secondary" id="printKeyBtn">🖨 A/B Kitapçığı &amp; Cevap Anahtarı (Öğretmen)</button>' +
        '</div>' +
        '<div id="builderMsg" class="feedback" role="status"></div>' +
      '</section>';

    $('createExamBtn').onclick = () => {
      const qIds = [...el.querySelectorAll('[data-pick-q]:checked')].map(x => x.dataset.pickQ);
      if (!qIds.length) { $('builderMsg').textContent = 'En az bir soru seçmelisin.'; $('builderMsg').className = 'feedback show bad'; return; }
      const code = 'SINAV-' + Math.floor(1000 + Math.random() * 9000);
      db.exams.unshift({
        code,
        title: $('exTitle').value.trim() || 'LittleCode Sınavı',
        course: $('exCourse').value,
        grade: $('exGrade').value,
        classId: $('exClass').value,
        durationMin: Number($('exDur').value) || 20,
        passScore: Number($('exPass').value) || 60,
        shuffle: $('exShuffle').checked,
        booklet: $('exBooklet').value,
        startAt: $('exStart').value,
        endAt: $('exEnd').value,
        allowHints: $('exHint').checked,
        allowIntelliSense: $('exIntel').checked,
        allowSolution: $('exSol').checked,
        questionIds: qIds
      });
      saveDb();
      $('builderMsg').textContent = '✓ Sınav oluşturuldu! Öğrencilere vereceğiniz sınav kodu: ' + code;
      $('builderMsg').className = 'feedback show good';
    };
    $('printKeyBtn').onclick = () => window.print();
  }

  // ==================== 3. SINIFLAR & KLASİK SORU ONAYI ====================
  function renderClassesAndGrading(el) {
    const pendingSubs = db.submissions.filter(s => s.pendingReview);
    el.innerHTML =
      '<div class="ex-grid-2">' +
        '<section class="panel">' +
          '<h2>Sınıf ve Öğrenci Yönetimi</h2>' +
          '<div class="ex-form-group"><label for="newClassName">Yeni Sınıf Adı</label><input id="newClassName" placeholder="Örn. 11-A Web Programcılığı"></div>' +
          '<button type="button" class="primary sm" id="addClassBtn">＋ Sınıf Ekle</button>' +
          '<div style="display:grid;gap:10px;margin-top:14px">' +
            db.classes.map(c =>
              '<div class="ex-q-card"><strong>' + esc(c.name) + '</strong><small class="muted">' + c.students.length + ' öğrenci: ' + c.students.map(x => esc(x.code)).join(', ') + '</small></div>'
            ).join('') +
          '</div>' +
        '</section>' +
        '<section class="panel">' +
          '<h2>Açık Uçlu Soru Öğretmen Onayı</h2>' +
          (pendingSubs.length
            ? pendingSubs.map(sub => {
                const openQ = sub.details.find(d => d.pending);
                return '<div class="ex-q-card">' +
                  '<div class="ex-q-head"><strong>' + esc(sub.studentCode) + ' · ' + esc(sub.examCode) + '</strong><span class="ex-q-badge">Otomatik: ' + sub.autoScore + 'p</span></div>' +
                  '<div class="muted" style="font-size:13px">Açık uçlu yanıt: ' + esc(openQ?.studentAnswer || '(Boş)') + '</div>' +
                  '<div class="tools"><input type="number" min="0" max="' + (openQ?.points || 15) + '" value="' + (openQ?.points || 15) + '" id="pts-' + sub.id + '" style="width:90px"><button type="button" class="primary sm" data-approve-sub="' + sub.id + '">✓ Puanı Onayla</button></div>' +
                '</div>';
              }).join('')
            : '<p class="muted">Öğretmen onayı bekleyen açık uçlu yanıt bulunmuyor.</p>') +
        '</section>' +
      '</div>';

    $('addClassBtn').onclick = () => {
      const nm = $('newClassName').value.trim();
      if (!nm) return;
      db.classes.push({ id: 'cls-' + Date.now(), name: nm, students: [{ code: 'OGR-' + Math.floor(300 + Math.random() * 600), alias: 'Yeni Öğrenci' }] });
      saveDb();
      render();
    };
    el.querySelectorAll('[data-approve-sub]').forEach(btn => {
      btn.onclick = () => {
        const sub = db.submissions.find(x => x.id === btn.dataset.approveSub);
        if (!sub) return;
        const pts = Number($('pts-' + sub.id)?.value) || 0;
        sub.teacherScore = pts;
        sub.totalScore = sub.autoScore + pts;
        sub.pendingReview = false;
        sub.details.forEach(d => { if (d.pending) { d.earned = pts; d.pending = false; } });
        saveDb();
        render();
      };
    });
  }

  // ==================== 4. KAZANIM RAPORLARI & PDF / WORD / EXCEL ====================
  function renderReports(el) {
    el.innerHTML =
      '<section class="panel">' +
        '<div class="ex-q-head"><h2>Kazanım Bazlı Sınıf ve Öğrenci Raporları</h2>' +
          '<div class="tools no-print">' +
            '<button type="button" class="primary sm" id="expPdfBtn">📄 PDF Yazdır</button>' +
            '<button type="button" class="secondary sm" id="expWordBtn">📝 Word (.doc) İndir</button>' +
            '<button type="button" class="secondary sm" id="expExcelBtn">📊 Excel (.csv) İndir</button>' +
          '</div>' +
        '</div>' +
        (db.submissions.length
          ? '<table class="ex-table" style="margin-top:14px"><thead><tr><th>Öğrenci</th><th>Sınav</th><th>Kitapçık</th><th>Otomatik</th><th>Öğretmen</th><th>Toplam</th><th>Durum</th></tr></thead><tbody>' +
            db.submissions.map(s =>
              '<tr><td>' + esc(s.studentCode) + '</td><td>' + esc(s.examCode) + '</td><td>' + esc(s.booklet) + '</td><td>' + s.autoScore + '</td><td>' + (s.pendingReview ? 'Bekliyor' : s.teacherScore) + '</td><td><strong>' + s.totalScore + '</strong></td><td>' + (s.totalScore >= s.passScore ? '✓ Başarılı' : 'Geliştirilmeli') + '</td></tr>'
            ).join('') +
            '</tbody></table>'
          : '<p class="muted" style="margin-top:12px">Henüz tamamlanmış sınav oturumu yok. <strong>Sınav Kodu ile Giriş</strong> sekmesinden <code>SINAV-2026</code> kodunu deneyerek ilk raporu oluşturabilirsin.</p>') +
      '</section>';

    $('expPdfBtn').onclick = () => window.print();
    $('expWordBtn').onclick = () => {
      const html = '<html><head><meta charset="utf-8"><title>LittleCode Sınav Raporu</title></head><body><h1>LittleCode Sınav Raporu</h1>' + (el.querySelector('table')?.outerHTML || '<p>Kayıt yok.</p>') + '</body></html>';
      const blob = new Blob([html], { type: 'application/msword;charset=utf-8' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'littlecode-sinav-raporu.doc'; a.click();
    };
    $('expExcelBtn').onclick = () => {
      const rows = ['Ogrenci;Sinav;Kitapcik;Otomatik;Ogretmen;Toplam;Durum', ...db.submissions.map(s => [s.studentCode, s.examCode, s.booklet, s.autoScore, s.teacherScore, s.totalScore, s.totalScore >= s.passScore ? 'Basarili' : 'Gelistirilmeli'].join(';'))];
      const blob = new Blob(['\ufeff' + rows.join('\n')], { type: 'text/csv;charset=utf-8' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'littlecode-sinav-raporu.csv'; a.click();
    };
  }

  render();
})();
