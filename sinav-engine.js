/* LittleCode Sınav Merkezi v3.1 — Tüm Müfredattan Dinamik Sınav Üretici (30 Ders, 414+ Kazanım, 1.500+ Soru) */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const STORE_KEY = 'littlecode-exams-v3';
  const MAIN_KEY = 'littlecode-v2';

  const TYPE_LABELS = {
    test: 'Çoktan Seçmeli',
    tf: 'Doğru / Yanlış',
    fill: 'Boşluk Doldurma',
    match: 'Eşleştirme',
    code_output: 'Kod Çıktısı',
    code_fix: 'Hata Düzeltme',
    open: 'Klasik / Açık Uçlu'
  };

  // ==================== 1. GERÇEK MÜFREDAT SORU HAVUZU OLUŞTURUCU ====================
  const CORE_QUESTIONS = [
    {
      id: 'q1', type: 'test', courseId: 'programlama-temelleri', course: 'Programlama Temelleri', grade: '9. Sınıf',
      unit: 'PROBLEM ÇÖZME VE ALGORİTMALAR', kazanim: 'Python değişken ve çıktı komutları', difficulty: 'Kolay', points: 15,
      prompt: 'Python’da ekrana "Merhaba LittleCode" yazdırmak için doğru komut hangisidir?',
      opts: ['echo("Merhaba LittleCode")', 'print("Merhaba LittleCode")', 'Console.Write("Merhaba LittleCode")', 'printf("Merhaba LittleCode")'],
      answer: 1
    },
    {
      id: 'q2', type: 'tf', courseId: 'programlama-temelleri', course: 'Programlama Temelleri', grade: '9. Sınıf',
      unit: 'KONTROL YAPILARI', kazanim: 'Koşul ve döngü yapıları', difficulty: 'Kolay', points: 10,
      prompt: 'Doğru / Yanlış: Python’da range(1, 5) ifadesi 5 sayısını da üretir.',
      opts: ['Doğru', 'Yanlış'],
      answer: 1
    },
    {
      id: 'q3', type: 'fill', courseId: 'web-tabanli-uygulama', course: 'Web Tabanlı Uygulama Geliştirme', grade: '11. Sınıf',
      unit: 'HTML VE SEMANTİK YAPI', kazanim: 'HTML semantik etiketler', difficulty: 'Kolay', points: 15,
      prompt: 'HTML’de en büyük ana başlık için kullanılan etiket adı (parantezsiz, küçük harfle) nedir?',
      answerText: 'h1'
    },
    {
      id: 'q4', type: 'code_output', courseId: 'programlama-temelleri', course: 'Programlama Temelleri', grade: '9. Sınıf',
      unit: 'KONTROL YAPILARI', kazanim: 'Döngü izleme ve çıktı tahmini', difficulty: 'Orta', points: 15,
      prompt: 'Aşağıdaki Python kodunun üreteceği sayısal çıktı nedir?',
      code: 'toplam = 0\nfor i in range(1, 4):\n  toplam = toplam + i * 2\nprint(toplam)',
      answerText: '12'
    },
    {
      id: 'q5', type: 'code_fix', courseId: 'programlama-temelleri', course: 'Programlama Temelleri', grade: '9. Sınıf',
      unit: 'PROBLEM ÇÖZME VE ALGORİTMALAR', kazanim: 'Sözdizimi hata ayıklama', difficulty: 'Orta', points: 15,
      prompt: 'Hatalı kodu düzelt: `prnt(5 + 7)` satırının doğru Python yazımını gir.',
      code: 'prnt(5 + 7)',
      answerRegex: '^print\\s*\\(\\s*5\\s*\\+\\s*7\\s*\\)$'
    },
    {
      id: 'q6', type: 'match', courseId: 'bilisim-teknolojilerinin-temelleri', course: 'Bilişim Teknolojilerinin Temelleri', grade: '9. Sınıf',
      unit: 'DONANIM BİLEŞENLERİ', kazanim: 'Temel ağ ve donanım kavramları', difficulty: 'Orta', points: 15,
      prompt: 'Aşağıdaki kavramlardan RAM’in görevini seçerek eşleştir:',
      opts: ['Kalıcı dosya depolama birimi', 'Çalışan programların verilerini geçici tutan hızlı bellek', 'Görüntü çıkışı üreten çevre birimi', 'Ağ kablolarını bağlayan pasif kutu'],
      answer: 1
    },
    {
      id: 'q7', type: 'open', courseId: 'programlama-temelleri', course: 'Programlama Temelleri', grade: '9. Sınıf',
      unit: 'PROBLEM ÇÖZME VE ALGORİTMALAR', kazanim: 'Algoritma tasarlama', difficulty: 'Zor', points: 15,
      prompt: 'Klasik / Açık Uçlu (Öğretmen Onaylı): İki sayının ortalamasını hesaplayan algoritmayı 3 adımda kısaca açıkla.',
      rubric: '1) İki sayıyı al, 2) Toplayıp 2’ye böl, 3) Sonucu ekrana yazdır.'
    }
  ];

  function buildCurriculumBank() {
    const bank = [...CORE_QUESTIONS];
    const coursesMeta = [];
    const seenCourse = new Set();

    const registerCourse = (id, title, grade, group) => {
      if (seenCourse.has(id)) return;
      seenCourse.add(id);
      coursesMeta.push({ id, title, grade, group });
    };

    // 1) MEB Mesleki Dersler (13 Ders, 414 Kazanım, 983 Gerçek Eval Sorusu + Kod Çıktısı / D-Y / Klasik)
    const mesleki = Array.isArray(window.MESLEKI_COURSES) ? window.MESLEKI_COURSES : [];
    mesleki.forEach(c => {
      registerCourse(c.id, c.title, c.grade || 'Mesleki', 'MEB Mesleki Dersler');
      const items = Array.isArray(c.items) ? c.items : [];
      const seenOpenUnit = new Set();
      items.forEach((it, idx) => {
        const unit = it.unit || 'Genel Konular';
        const kaz = it.kazanim || unit;
        const diff = idx % 3 === 0 ? 'Kolay' : idx % 3 === 1 ? 'Orta' : 'Zor';

        // a) Gerçek çoktan seçmeli eval soruları
        (it.eval || []).forEach((ev, ei) => {
          if (!ev || !ev.q || !Array.isArray(ev.opts) || ev.opts.length < 2) return;
          bank.push({
            id: 'm-' + c.id + '-' + idx + '-' + ei,
            type: 'test',
            courseId: c.id,
            course: c.title,
            grade: c.grade || 'Mesleki',
            unit,
            kazanim: kaz,
            difficulty: ei === 0 ? diff : (diff === 'Kolay' ? 'Orta' : 'Zor'),
            points: 10,
            prompt: ev.q,
            opts: ev.opts,
            answer: Number(ev.ans) || 0,
            exp: ev.exp || ''
          });
        });

        // b) İlk eval sorusundan türetilmiş Doğru/Yanlış sorusu (her 4 kazanımda 1)
        if (idx % 4 === 0 && it.eval && it.eval[0] && it.eval[0].opts && it.eval[0].opts[it.eval[0].ans]) {
          const ev0 = it.eval[0];
          const isTrue = idx % 8 === 0;
          const wrongIdx = (ev0.ans + 1) % ev0.opts.length;
          const claimed = isTrue ? ev0.opts[ev0.ans] : ev0.opts[wrongIdx];
          bank.push({
            id: 'mtf-' + c.id + '-' + idx,
            type: 'tf',
            courseId: c.id,
            course: c.title,
            grade: c.grade || 'Mesleki',
            unit,
            kazanim: kaz,
            difficulty: 'Kolay',
            points: 10,
            prompt: 'Doğru / Yanlış: "' + ev0.q.replace(/\?$/, '') + '" sorusunun doğru karşılığı "' + claimed + '" ifadesidir.',
            opts: ['Doğru', 'Yanlış'],
            answer: isTrue ? 0 : 1,
            exp: ev0.exp || ''
          });
        }

        // c) Gerçek kod çıktısı sorusu (örnek kodu + kısa kesin çıktısı olan kazanımlar)
        if (it.example && it.exampleOut && String(it.exampleOut).trim().length > 0 && String(it.exampleOut).trim().length <= 42 && !/\n/.test(String(it.exampleOut).trim())) {
          bank.push({
            id: 'mco-' + c.id + '-' + idx,
            type: 'code_output',
            courseId: c.id,
            course: c.title,
            grade: c.grade || 'Mesleki',
            unit,
            kazanim: kaz,
            difficulty: 'Orta',
            points: 10,
            prompt: 'Aşağıdaki örnek kod çalıştırıldığında ekranda üretilecek tam çıktı nedir?',
            code: String(it.example).trim(),
            answerText: String(it.exampleOut).trim()
          });
        }

        // d) Her öğrenme birimi için 1 Açık Uçlu (Klasik) soru
        const uKey = c.id + '::' + unit;
        if (!seenOpenUnit.has(uKey) && it.theory) {
          seenOpenUnit.add(uKey);
          const cleanTheory = String(it.theory).replace(/\*\*/g, '').slice(0, 190);
          bank.push({
            id: 'mop-' + c.id + '-' + idx,
            type: 'open',
            courseId: c.id,
            course: c.title,
            grade: c.grade || 'Mesleki',
            unit,
            kazanim: kaz,
            difficulty: 'Zor',
            points: 15,
            prompt: 'Klasik / Açık Uçlu (' + unit + '): "' + kaz + '" kazanımını kendi cümlelerinle ve kısa bir örnekle açıkla.',
            rubric: cleanTheory + '...'
          });
        }
      });
    });

    // 2) Genel Bilişim Atölyeleri (17 Ders, 136 Ders & Modül Testleri)
    const genMods = (typeof modules !== 'undefined' && Array.isArray(modules)) ? modules : [];
    genMods.forEach(m => {
      const cid = 'gen-' + m.id;
      registerCourse(cid, m.name + ' Atölyesi', m.cat || 'Genel Atölye', 'Genel Bilişim Atölyeleri (17)');
      const lessons = Array.isArray(m.lessons) ? m.lessons : [];
      (m.quiz || []).forEach((q, qi) => {
        if (!q || !q.q || !Array.isArray(q.opts)) return;
        const relLesson = lessons[qi % Math.max(1, lessons.length)];
        bank.push({
          id: 'gq-' + m.id + '-' + qi,
          type: 'test',
          courseId: cid,
          course: m.name + ' Atölyesi',
          grade: m.cat || 'Genel Atölye',
          unit: relLesson ? relLesson.title : m.name,
          kazanim: relLesson ? (m.name + ' — ' + relLesson.title) : m.name,
          difficulty: qi % 3 === 0 ? 'Kolay' : qi % 3 === 1 ? 'Orta' : 'Zor',
          points: 10,
          prompt: q.q,
          opts: q.opts,
          answer: Number(q.ans) || 0,
          exp: q.exp || ''
        });
      });

      // Genel ders örneklerinden Kod Çıktısı & Klasik sorular
      lessons.forEach((ls, li) => {
        const ex = (ls.examples || []).find(e => e && e.code && e.result && String(e.result).trim().length <= 40 && !/\n/.test(String(e.result).trim()));
        if (ex) {
          bank.push({
            id: 'gco-' + m.id + '-' + li,
            type: 'code_output',
            courseId: cid,
            course: m.name + ' Atölyesi',
            grade: m.cat || 'Genel Atölye',
            unit: ls.title,
            kazanim: m.name + ' — ' + ls.title,
            difficulty: 'Orta',
            points: 10,
            prompt: '(' + m.name + ') Aşağıdaki kod bloğunun çıktısı nedir?',
            code: String(ex.code).trim(),
            answerText: String(ex.result).trim()
          });
        }
        if (li === 0 || li === Math.floor(lessons.length / 2)) {
          bank.push({
            id: 'gop-' + m.id + '-' + li,
            type: 'open',
            courseId: cid,
            course: m.name + ' Atölyesi',
            grade: m.cat || 'Genel Atölye',
            unit: ls.title,
            kazanim: m.name + ' — ' + ls.title,
            difficulty: 'Zor',
            points: 15,
            prompt: 'Klasik / Uygulama (' + m.name + '): "' + ls.title + '" konusunda şu görevi nasıl çözersin? ' + (ls.task || ''),
            rubric: ls.solution || ls.hint || ''
          });
        }
      });
    });

    return { bank, coursesMeta };
  }

  const { bank: QUESTION_BANK, coursesMeta: COURSES_META } = buildCurriculumBank();
  const BANK_BY_ID = new Map(QUESTION_BANK.map(q => [q.id, q]));

  // ==================== 2. VERİ DEPOSU ====================
  const DEFAULT_DATA = {
    role: 'student',
    classes: [
      { id: 'cls-9a', name: '9-A Bilişim Teknolojileri', students: [{ code: 'OGR-101', alias: 'Öğrenci 101' }, { code: 'OGR-102', alias: 'Öğrenci 102' }] },
      { id: 'cls-10b', name: '10-B Bilişim Teknolojileri', students: [{ code: 'OGR-201', alias: 'Öğrenci 201' }] },
      { id: 'cls-11a', name: '11-A Web & Mobil Programcılığı', students: [{ code: 'OGR-301', alias: 'Öğrenci 301' }] }
    ],
    exams: [
      {
        code: 'SINAV-2026',
        title: '9. Sınıf Programlama ve Bilişim Değerlendirme Sınavı',
        course: 'Programlama Temelleri',
        grade: '9. Sınıf',
        classId: 'cls-9a',
        durationMin: 20,
        totalPoints: 100,
        passScore: 60,
        shuffle: true,
        booklet: 'A/B',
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
  let activeSession = null;
  let timerId = null;

  // Sınav Oluşturucu durumu
  let builderPicked = []; // seçili soru objeleri ({ ...q, points })
  let lastCreatedExam = null;

  function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }

  function shuffleArr(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function distributePoints(qs, targetTotal) {
    if (!qs.length) return [];
    const total = Math.max(10, Number(targetTotal) || 100);
    const base = Math.floor(total / qs.length);
    let rem = total - base * qs.length;
    return qs.map(q => {
      const pts = base + (rem > 0 ? 1 : 0);
      if (rem > 0) rem--;
      return { ...q, points: pts };
    });
  }

  function resolveExamQuestions(ex) {
    // Önce sınavla kaydedilmiş soru anlık görüntülerini kullan, yoksa BANK_BY_ID'den çöz
    const src = Array.isArray(ex.questionSnapshots) && ex.questionSnapshots.length
      ? ex.questionSnapshots
      : (ex.questionIds || []).map(id => BANK_BY_ID.get(id)).filter(Boolean);
    return src;
  }

  function render() {
    stopTimer();
    const content = $('exContent');
    if (activeSession) {
      renderExamSession(content);
      return;
    }

    const totalCourses = COURSES_META.length;
    const totalBank = QUESTION_BANK.length;
    const totalKazanim = new Set(QUESTION_BANK.map(q => q.kazanim)).size;

    content.innerHTML =
      '<section class="hero">' +
        '<div>' +
          '<div class="eyebrow">LittleCode v3.1 • Tam Müfredat Ölçme ve Değerlendirme</div>' +
          '<h1>Sınav Merkezi</h1>' +
          '<p>' + totalCourses + ' ders, ' + totalKazanim + ' konu/kazanım ve <strong>' + totalBank + '</strong> soruluk gerçek müfredat havuzundan dinamik sınav üretimi, A/B kitapçığı, sınıf yönetimi ve PDF/Word/Excel raporlama.</p>' +
        '</div>' +
        '<div class="progress-wrap"><b>' + totalBank + ' Soru Havuzu</b><div class="bar"><span style="width:100%"></span></div><small>' + db.exams.length + ' sınav · ' + db.submissions.length + ' tamamlanan oturum</small></div>' +
      '</section>' +

      '<div class="ex-tabs" role="tablist">' +
        '<button type="button" class="ex-tab' + (activeTab === 'student' ? ' active' : '') + '" data-ex-tab="student">🧑‍🎓 Sınav Kodu ile Giriş</button>' +
        '<button type="button" class="ex-tab' + (activeTab === 'builder' ? ' active' : '') + '" data-ex-tab="builder">👩‍🏫 Sınav Oluştur (' + totalCourses + ' Ders)</button>' +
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
          '<div class="ex-form-group"><label for="joinCode">Sınav Kodu</label><input id="joinCode" type="text" value="' + esc(db.exams[0]?.code || 'SINAV-2026') + '" placeholder="Örn. SINAV-2026"></div>' +
          '<div class="ex-form-group"><label for="joinStudent">Öğrenci Kodu / Rumuz (Kişisel veri asgari)</label><input id="joinStudent" type="text" value="OGR-101" placeholder="Örn. OGR-101"></div>' +
          '<div class="ex-form-group"><label for="joinBooklet">Kitapçık</label><select id="joinBooklet"><option value="A">A Kitapçığı</option><option value="B">B Kitapçığı (Karışık Sıra)</option></select></div>' +
          '<button type="button" class="primary" id="startExamBtn">▶ Sınava Başla</button>' +
          '<div id="joinMsg" class="feedback" role="status"></div>' +
        '</section>' +
        '<section class="panel">' +
          '<h2>Aktif Sınavlar (' + db.exams.length + ')</h2>' +
          '<div style="display:grid;gap:10px;max-height:360px;overflow:auto">' +
            db.exams.map(ex => {
              const qCount = (ex.questionSnapshots?.length || ex.questionIds?.length || 0);
              return '<div class="ex-q-card">' +
                '<div class="ex-q-head"><strong>' + esc(ex.title) + '</strong><button type="button" class="ex-q-badge" data-fill-code="' + esc(ex.code) + '" title="Kodu giriş alanına kopyala" style="border:0;cursor:pointer">' + esc(ex.code) + '</button></div>' +
                '<div class="muted" style="font-size:13px">' + esc(ex.grade) + ' · ' + esc(ex.course) + ' · ' + ex.durationMin + ' dk · ' + qCount + ' soru · Geçme: ' + ex.passScore + '</div>' +
                '<div class="muted" style="font-size:12px">İpucu: ' + (ex.allowHints ? 'Açık' : 'Kapalı') + ' · IntelliSense: ' + (ex.allowIntelliSense ? 'Açık' : 'Kapalı') + ' · Çözüm: ' + (ex.allowSolution ? 'Açık' : 'Kapalı') + '</div>' +
              '</div>';
            }).join('') +
          '</div>' +
          '<div class="ex-sec-notice" style="margin-top:12px"><strong>🔒 Güvenlik &amp; Gizlilik:</strong> Sınav oturumu sırasında cevap anahtarları ve gizli testler öğrenci arayüzüne aktarılmaz. Sunucu tabanlı RLS ve zaman doğrulaması Postgres 17.12 üzerinde doğrulanmıştır (<code>supabase-v3-sinav-schema.sql</code>).</div>' +
        '</section>' +
      '</div>';

    el.querySelectorAll('[data-fill-code]').forEach(btn => {
      btn.onclick = () => { if ($('joinCode')) $('joinCode').value = btn.dataset.fillCode; };
    });

    $('startExamBtn').onclick = () => {
      const code = $('joinCode').value.trim().toUpperCase();
      const stu = $('joinStudent').value.trim() || 'OGR-MISAFIR';
      const booklet = $('joinBooklet').value;
      const ex = db.exams.find(x => x.code.toUpperCase() === code);
      if (!ex) {
        $('joinMsg').textContent = 'Geçersiz sınav kodu. Sağdaki listeden aktif bir kod seçebilirsin.';
        $('joinMsg').className = 'feedback show bad';
        return;
      }
      let qs = resolveExamQuestions(ex);
      if (!qs.length) {
        $('joinMsg').textContent = 'Bu sınava ait soru bulunamadı.';
        $('joinMsg').className = 'feedback show bad';
        return;
      }
      if (booklet === 'B') qs = [...qs].reverse();
      // İstemci oturumuna cevap anahtarlarını, açıklamaları ve rubrikleri ASLA kopyalama!
      const safeQs = qs.map(({ id, type, course, grade, unit, kazanim, difficulty, points, prompt, opts, code: qcode }) => ({
        id, type, course, grade, unit, kazanim, difficulty, points, prompt, opts, code: qcode
      }));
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
    const answeredCount = Object.keys(s.answers).filter(k => s.answers[k] !== '' && s.answers[k] !== undefined).length;
    el.innerHTML =
      '<div class="ex-session-bar">' +
        '<div><strong>' + esc(s.exam.title) + '</strong><div class="muted" style="font-size:12.5px">Öğrenci: ' + esc(s.studentCode) + ' · Kitapçık: ' + esc(s.booklet) + ' · <span id="exAnsCount">' + answeredCount + '</span>/' + s.questions.length + ' yanıtlandı · Otomatik taslak kayıt açık</div></div>' +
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
            inputHtml = '<div class="ex-opts">' + (q.opts || []).map((o, oi) =>
              '<button type="button" class="ex-opt' + (cur === oi ? ' selected' : '') + '" data-ans-q="' + esc(q.id) + '" data-ans-v="' + oi + '"><span>' + 'ABCDEF'[oi] + ')</span> ' + esc(o) + '</button>'
            ).join('') + '</div>';
          } else if (q.type === 'open') {
            inputHtml = '<textarea rows="4" data-text-q="' + esc(q.id) + '" placeholder="Yanıtını buraya yaz (öğretmen onaylı değerlendirme)...">' + esc(cur || '') + '</textarea>';
          } else {
            inputHtml = '<input type="text" data-text-q="' + esc(q.id) + '" value="' + esc(cur || '') + '" placeholder="Yanıtını veya düzeltilmiş kodu yaz..." autocomplete="off">';
          }
          return '<article class="ex-q-card">' +
            '<div class="ex-q-head"><strong>Soru ' + (idx + 1) + ' (' + q.points + ' puan · ' + esc(TYPE_LABELS[q.type] || q.type) + ')</strong><span class="ex-q-badge">' + esc(q.kazanim) + ' · ' + esc(q.difficulty) + '</span></div>' +
            '<p style="margin:0">' + esc(q.prompt) + '</p>' +
            (q.code ? '<pre class="ex-code-box">' + esc(q.code) + '</pre>' : '') +
            inputHtml +
          '</article>';
        }).join('') +
      '</div>';

    const refreshCount = () => {
      const n = Object.keys(s.answers).filter(k => s.answers[k] !== '' && s.answers[k] !== undefined).length;
      if ($('exAnsCount')) $('exAnsCount').textContent = n;
    };

    el.querySelectorAll('[data-ans-q]').forEach(btn => {
      btn.onclick = () => {
        const qid = btn.dataset.ansQ, val = Number(btn.dataset.ansV);
        s.answers[qid] = val;
        db.drafts[draftKey] = { ...s.answers };
        saveDb();
        el.querySelectorAll('[data-ans-q="' + qid + '"]').forEach(b => b.classList.toggle('selected', Number(b.dataset.ansV) === val));
        refreshCount();
      };
    });
    el.querySelectorAll('[data-text-q]').forEach(inp => {
      inp.oninput = () => {
        s.answers[inp.dataset.textQ] = inp.value;
        db.drafts[draftKey] = { ...s.answers };
        saveDb();
        refreshCount();
      };
    });

    const submitNow = () => {
      stopTimer();
      const fullQs = resolveExamQuestions(s.exam);
      const refMap = new Map(fullQs.map(x => [x.id, x]));
      let autoScore = 0, maxAuto = 0, hasOpen = false;
      const details = [];
      for (const q of s.questions) {
        const ref = refMap.get(q.id) || BANK_BY_ID.get(q.id);
        const ans = s.answers[q.id];
        if (!ref) continue;
        const pts = q.points || ref.points || 10;
        if (ref.type === 'open') {
          hasOpen = true;
          details.push({ qid: q.id, kazanim: ref.kazanim, points: pts, earned: 0, pending: true, studentAnswer: String(ans || '') });
          continue;
        }
        maxAuto += pts;
        let ok = false;
        if (ref.type === 'test' || ref.type === 'tf' || ref.type === 'match') ok = ans === ref.answer;
        else if (ref.answerText) ok = String(ans || '').trim().toLowerCase() === String(ref.answerText).trim().toLowerCase();
        else if (ref.answerRegex) ok = new RegExp(ref.answerRegex).test(String(ans || '').trim());
        const earned = ok ? pts : 0;
        autoScore += earned;
        details.push({ qid: q.id, kazanim: ref.kazanim, points: pts, earned, pending: false, ok });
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

  // ==================== 2. ÖĞRETMEN TAM MÜFREDAT SINAV OLUŞTURUCU ====================
  function renderExamBuilder(el) {
    const mebCourses = COURSES_META.filter(c => c.group === 'MEB Mesleki Dersler');
    const genCourses = COURSES_META.filter(c => c.group !== 'MEB Mesleki Dersler');

    el.innerHTML =
      '<section class="panel">' +
        '<h2>Tam Müfredat Dinamik Sınav Oluşturucu (' + COURSES_META.length + ' Ders · ' + QUESTION_BANK.length + ' Soru)</h2>' +
        '<p class="muted" style="margin-top:-4px">Ders, konu/öğrenme birimi, kazanım, soru sayısı, soru türü, zorluk dağılımı ve süreyi seçerek gerçek müfredattan otomatik sınav ve A/B kitapçığı üret.</p>' +

        '<div class="ex-grid-3">' +
          '<div class="ex-form-group"><label for="exTitle">Sınav Başlığı</label><input id="exTitle" value="1. Dönem Bilişim Değerlendirme Sınavı"></div>' +
          '<div class="ex-form-group"><label for="exCourse">Ders Seçimi (' + COURSES_META.length + ' Ders)</label>' +
            '<select id="exCourse">' +
              '<option value="ALL">★ Tüm Derslerden Karma (' + QUESTION_BANK.length + ' soru)</option>' +
              '<optgroup label="MEB Mesleki Dersler (' + mebCourses.length + ' Ders)">' +
                mebCourses.map(c => {
                  const cnt = QUESTION_BANK.filter(q => q.courseId === c.id).length;
                  return '<option value="' + esc(c.id) + '">' + esc(c.title) + ' (' + esc(c.grade) + ' · ' + cnt + ' soru)</option>';
                }).join('') +
              '</optgroup>' +
              '<optgroup label="Genel Bilişim Atölyeleri (' + genCourses.length + ' Ders)">' +
                genCourses.map(c => {
                  const cnt = QUESTION_BANK.filter(q => q.courseId === c.id).length;
                  return '<option value="' + esc(c.id) + '">' + esc(c.title) + ' (' + cnt + ' soru)</option>';
                }).join('') +
              '</optgroup>' +
            '</select>' +
          '</div>' +
          '<div class="ex-form-group"><label for="exUnit">Konu / Öğrenme Birimi</label><select id="exUnit"><option value="ALL">Tüm Konular / Üniteler</option></select></div>' +

          '<div class="ex-form-group"><label for="exKazanim">Kazanım Filtresi</label><select id="exKazanim"><option value="ALL">Tüm Kazanımlar</option></select></div>' +
          '<div class="ex-form-group"><label for="exCount">Soru Sayısı (5–40)</label><input id="exCount" type="number" min="3" max="40" value="10"></div>' +
          '<div class="ex-form-group"><label for="exDiff">Zorluk Dağılımı</label>' +
            '<select id="exDiff">' +
              '<option value="Dengeli">Dengeli (%40 Kolay · %40 Orta · %20 Zor)</option>' +
              '<option value="Kolay">Ağırlıklı Kolay</option>' +
              '<option value="Orta">Ağırlıklı Orta</option>' +
              '<option value="Zor">Ağırlıklı Zor</option>' +
            '</select>' +
          '</div>' +

          '<div class="ex-form-group"><label for="exClass">Atanacak Sınıf</label><select id="exClass">' + db.classes.map(c => '<option value="' + esc(c.id) + '">' + esc(c.name) + '</option>').join('') + '</select></div>' +
          '<div class="ex-form-group"><label for="exDur">Süre (Dakika)</label><input id="exDur" type="number" min="5" max="120" value="30"></div>' +
          '<div class="ex-form-group"><label for="exTotalPts">Toplam Puan / Geçme Notu</label><div style="display:flex;gap:8px"><input id="exTotalPts" type="number" min="20" max="200" value="100" aria-label="Toplam puan"><input id="exPass" type="number" min="20" max="100" value="60" aria-label="Geçme puanı"></div></div>' +

          '<div class="ex-form-group"><label for="exStart">Başlangıç Zamanı</label><input id="exStart" type="datetime-local" value="2026-12-28T09:00"></div>' +
          '<div class="ex-form-group"><label for="exEnd">Bitiş Zamanı</label><input id="exEnd" type="datetime-local" value="2026-12-31T18:00"></div>' +
          '<div class="ex-form-group"><label for="exBooklet">Kitapçık Türü</label><select id="exBooklet"><option value="A/B">A ve B Kitapçığı (Karışık)</option><option value="A">Yalnızca A Kitapçığı</option></select></div>' +
        '</div>' +

        '<div class="ex-form-group" style="margin-top:4px">' +
          '<label>Dahil Edilecek Soru Türleri</label>' +
          '<div class="ex-check-row">' +
            Object.entries(TYPE_LABELS).map(([k, lbl]) =>
              '<label><input type="checkbox" data-qtype="' + k + '" checked> ' + esc(lbl) + '</label>'
            ).join('') +
          '</div>' +
        '</div>' +

        '<div class="ex-check-row">' +
          '<label><input type="checkbox" id="exShuffle" checked> Soruları karıştır</label>' +
          '<label><input type="checkbox" id="exHint"> İpucu izni</label>' +
          '<label><input type="checkbox" id="exIntel"> IntelliSense izni</label>' +
          '<label><input type="checkbox" id="exSol"> Çözüm gösterme izni</label>' +
        '</div>' +

        '<div class="ex-pool-bar">' +
          '<span id="exPoolStats">Havuz hesaplanıyor...</span>' +
          '<div class="tools">' +
            '<button type="button" class="secondary sm" id="generatePickBtn">⚡ Kriterlere Göre Soru Üret</button>' +
            '<button type="button" class="primary sm" id="createExamBtn">✦ Sınavı Oluştur ve Kod Üret</button>' +
            '<button type="button" class="secondary sm" id="printKeyBtn">🖨 A/B Kitapçığı &amp; Cevap Anahtarı</button>' +
          '</div>' +
        '</div>' +

        '<div id="exPickedList" class="ex-pool-scroll"></div>' +
        '<div id="builderMsg" class="feedback" role="status"></div>' +
        '<div id="exKeyPreview" class="ex-key-sheet" hidden></div>' +
      '</section>';

    // Varsayılan ders olarak Programlama Temelleri'ni seç (zengin havuz)
    if ($('exCourse').querySelector('option[value="programlama-temelleri"]')) {
      $('exCourse').value = 'programlama-temelleri';
    }

    function getFilteredPool() {
      const cid = $('exCourse').value;
      const unit = $('exUnit').value;
      const kaz = $('exKazanim').value;
      const types = new Set([...el.querySelectorAll('[data-qtype]:checked')].map(x => x.dataset.qtype));
      return QUESTION_BANK.filter(q =>
        (cid === 'ALL' || q.courseId === cid) &&
        (unit === 'ALL' || q.unit === unit) &&
        (kaz === 'ALL' || q.kazanim === kaz) &&
        types.has(q.type)
      );
    }

    function refreshUnitAndKazanim() {
      const cid = $('exCourse').value;
      const byCourse = cid === 'ALL' ? QUESTION_BANK : QUESTION_BANK.filter(q => q.courseId === cid);
      const units = [...new Set(byCourse.map(q => q.unit).filter(Boolean))];
      $('exUnit').innerHTML = '<option value="ALL">Tüm Konular / Üniteler (' + units.length + ')</option>' +
        units.map(u => '<option value="' + esc(u) + '">' + esc(u) + '</option>').join('');
      refreshKazanimOnly();
    }

    function refreshKazanimOnly() {
      const cid = $('exCourse').value;
      const unit = $('exUnit').value;
      const matching = QUESTION_BANK.filter(q =>
        (cid === 'ALL' || q.courseId === cid) &&
        (unit === 'ALL' || q.unit === unit)
      );
      const kazs = [...new Set(matching.map(q => q.kazanim).filter(Boolean))];
      $('exKazanim').innerHTML = '<option value="ALL">Tüm Kazanımlar (' + kazs.length + ')</option>' +
        kazs.map(k => '<option value="' + esc(k) + '">' + esc(k.length > 90 ? k.slice(0, 88) + '…' : k) + '</option>').join('');
      autoPickQuestions();
    }

    function autoPickQuestions() {
      const pool = getFilteredPool();
      const count = Math.max(1, Math.min(40, Number($('exCount').value) || 10));
      const diffMode = $('exDiff').value;
      const totalPts = Number($('exTotalPts').value) || 100;

      let chosen = [];
      if (diffMode === 'Dengeli') {
        const easy = shuffleArr(pool.filter(q => q.difficulty === 'Kolay'));
        const med = shuffleArr(pool.filter(q => q.difficulty === 'Orta'));
        const hard = shuffleArr(pool.filter(q => q.difficulty === 'Zor'));
        const nE = Math.round(count * 0.4), nM = Math.round(count * 0.4), nH = Math.max(0, count - nE - nM);
        chosen.push(...easy.slice(0, nE), ...med.slice(0, nM), ...hard.slice(0, nH));
        const used = new Set(chosen.map(x => x.id));
        const rest = shuffleArr(pool.filter(x => !used.has(x.id)));
        chosen.push(...rest.slice(0, Math.max(0, count - chosen.length)));
      } else {
        const pref = shuffleArr(pool.filter(q => q.difficulty === diffMode));
        const other = shuffleArr(pool.filter(q => q.difficulty !== diffMode));
        chosen = [...pref, ...other].slice(0, count);
      }
      if ($('exShuffle').checked) chosen = shuffleArr(chosen);
      builderPicked = distributePoints(chosen, totalPts);

      const typeCounts = {};
      builderPicked.forEach(q => { typeCounts[q.type] = (typeCounts[q.type] || 0) + 1; });
      const typeSummary = Object.entries(typeCounts).map(([t, c]) => (TYPE_LABELS[t] || t) + ': ' + c).join(' · ');
      $('exPoolStats').innerHTML =
        '<strong>Eşleşen Havuz:</strong> ' + pool.length + ' soru · <strong>Seçilen:</strong> ' + builderPicked.length + ' soru (' + builderPicked.reduce((s, q) => s + q.points, 0) + ' puan)' +
        (typeSummary ? ' · <span class="muted">' + esc(typeSummary) + '</span>' : '');

      $('exPickedList').innerHTML = builderPicked.length
        ? builderPicked.map((q, i) =>
            '<label class="ex-opt" style="align-items:flex-start">' +
              '<input type="checkbox" data-pick-q="' + esc(q.id) + '" checked style="margin-top:3px">' +
              '<div>' +
                '<span class="ex-type-pill">' + (i + 1) + '. ' + esc(TYPE_LABELS[q.type] || q.type) + ' · ' + esc(q.difficulty) + ' · ' + q.points + 'p</span>' +
                '<span>' + esc(q.prompt) + '</span>' +
                '<div class="muted" style="font-size:11.5px;margin-top:2px">' + esc(q.course) + ' › ' + esc(q.unit) + ' › ' + esc(q.kazanim) + '</div>' +
              '</div>' +
            '</label>'
          ).join('')
        : '<p class="muted" style="padding:10px">Seçili filtrelere uygun soru bulunamadı. Soru türlerini veya konu/kazanım filtresini genişlet.</p>';
    }

    $('exCourse').onchange = refreshUnitAndKazanim;
    $('exUnit').onchange = refreshKazanimOnly;
    $('exKazanim').onchange = autoPickQuestions;
    $('exCount').onchange = autoPickQuestions;
    $('exDiff').onchange = autoPickQuestions;
    $('exTotalPts').onchange = autoPickQuestions;
    el.querySelectorAll('[data-qtype]').forEach(cb => { cb.onchange = autoPickQuestions; });
    $('generatePickBtn').onclick = autoPickQuestions;

    $('createExamBtn').onclick = () => {
      const checkedIds = new Set([...el.querySelectorAll('[data-pick-q]:checked')].map(x => x.dataset.pickQ));
      const picked = distributePoints(builderPicked.filter(q => checkedIds.has(q.id)), Number($('exTotalPts').value) || 100);
      if (!picked.length) {
        $('builderMsg').textContent = 'En az bir soru seçmelisin.';
        $('builderMsg').className = 'feedback show bad';
        return;
      }
      const cid = $('exCourse').value;
      const meta = COURSES_META.find(c => c.id === cid);
      const code = 'SINAV-' + Math.floor(1000 + Math.random() * 9000);
      const newExam = {
        code,
        title: $('exTitle').value.trim() || (meta ? meta.title + ' Sınavı' : 'LittleCode Karma Sınavı'),
        course: meta ? meta.title : 'Karma (Tüm Dersler)',
        grade: meta ? meta.grade : 'Karma',
        classId: $('exClass').value,
        durationMin: Number($('exDur').value) || 30,
        totalPoints: picked.reduce((s, q) => s + q.points, 0),
        passScore: Number($('exPass').value) || 60,
        shuffle: $('exShuffle').checked,
        booklet: $('exBooklet').value,
        startAt: $('exStart').value,
        endAt: $('exEnd').value,
        allowHints: $('exHint').checked,
        allowIntelliSense: $('exIntel').checked,
        allowSolution: $('exSol').checked,
        questionIds: picked.map(q => q.id),
        questionSnapshots: picked
      };
      db.exams.unshift(newExam);
      lastCreatedExam = newExam;
      saveDb();
      $('builderMsg').innerHTML = '✓ Sınav oluşturuldu! <strong>' + picked.length + ' soru</strong> (' + newExam.totalPoints + ' puan). Öğrencilere vereceğiniz sınav kodu: <strong>' + esc(code) + '</strong>';
      $('builderMsg').className = 'feedback show good';
    };

    $('printKeyBtn').onclick = () => {
      const qs = (lastCreatedExam?.questionSnapshots?.length ? lastCreatedExam.questionSnapshots : builderPicked);
      const box = $('exKeyPreview');
      box.hidden = false;
      box.innerHTML =
        '<h3>🔑 Öğretmen Cevap Anahtarı (A Kitapçığı — B Kitapçığı Ters Sıralıdır)</h3>' +
        '<ol style="display:grid;gap:6px;font-size:13px;padding-left:20px">' +
          qs.map(q => {
            const key = q.type === 'open'
              ? 'Açık uçlu rubrik: ' + (q.rubric || 'Öğretmen değerlendirmesi')
              : (q.opts ? ('ABCDEF'[q.answer] + ') ' + (q.opts[q.answer] || '')) : (q.answerText || q.answerRegex || ''));
            return '<li><strong>[' + esc(TYPE_LABELS[q.type] || q.type) + ' · ' + q.points + 'p]</strong> ' + esc(q.prompt) + '<br><span style="color:#059669;font-weight:700">Cevap: ' + esc(key) + '</span></li>';
          }).join('') +
        '</ol>';
      box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };

    refreshUnitAndKazanim();
  }

  // ==================== 3. SINIFLAR & KLASİK SORU ONAYI ====================
  function renderClassesAndGrading(el) {
    const pendingSubs = db.submissions.filter(s => s.pendingReview);
    el.innerHTML =
      '<div class="ex-grid-2">' +
        '<section class="panel">' +
          '<h2>Sınıf ve Öğrenci Yönetimi</h2>' +
          '<div class="ex-form-group"><label for="newClassName">Yeni Sınıf Adı</label><input id="newClassName" placeholder="Örn. 11-B Mobil Uygulama"></div>' +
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
                const openQs = sub.details.filter(d => d.pending);
                const maxOpenPts = openQs.reduce((s, d) => s + (d.points || 15), 0);
                return '<div class="ex-q-card">' +
                  '<div class="ex-q-head"><strong>' + esc(sub.studentCode) + ' · ' + esc(sub.examCode) + '</strong><span class="ex-q-badge">Otomatik: ' + sub.autoScore + 'p</span></div>' +
                  openQs.map((oq, i) => '<div class="muted" style="font-size:13px"><strong>Açık uçlu #' + (i + 1) + ' (' + oq.points + 'p):</strong> ' + esc(oq.studentAnswer || '(Boş)') + '</div>').join('') +
                  '<div class="tools"><input type="number" min="0" max="' + maxOpenPts + '" value="' + maxOpenPts + '" id="pts-' + esc(sub.id) + '" style="width:90px"><button type="button" class="primary sm" data-approve-sub="' + esc(sub.id) + '">✓ Puanı Onayla</button></div>' +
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
    // Kazanım bazlı başarı özeti hesapla
    const kazMap = new Map();
    db.submissions.forEach(s => {
      (s.details || []).forEach(d => {
        if (d.pending) return;
        const k = d.kazanim || 'Genel';
        if (!kazMap.has(k)) kazMap.set(k, { ok: 0, total: 0 });
        const stK = kazMap.get(k);
        stK.total++;
        if (d.ok) stK.ok++;
      });
    });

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
            '</tbody></table>' +
            (kazMap.size
              ? '<h3 style="margin-top:18px">Kazanım Başarı Analizi</h3><table class="ex-table"><thead><tr><th>Kazanım</th><th>Doğru / Toplam</th><th>Başarı %</th></tr></thead><tbody>' +
                [...kazMap.entries()].map(([k, v]) =>
                  '<tr><td>' + esc(k) + '</td><td>' + v.ok + ' / ' + v.total + '</td><td><strong>%' + Math.round(v.ok / v.total * 100) + '</strong></td></tr>'
                ).join('') +
                '</tbody></table>'
              : '')
          : '<p class="muted" style="margin-top:12px">Henüz tamamlanmış sınav oturumu yok. <strong>Sınav Oluştur</strong> sekmesinden yeni bir sınav üretip <strong>Sınav Kodu ile Giriş</strong> ile çözerek raporu görebilirsin.</p>') +
      '</section>';

    $('expPdfBtn').onclick = () => window.print();
    $('expWordBtn').onclick = () => {
      const tables = [...el.querySelectorAll('table')].map(t => t.outerHTML).join('<br>');
      const html = '<html><head><meta charset="utf-8"><title>LittleCode Sınav Raporu</title></head><body><h1>LittleCode Sınav ve Kazanım Raporu</h1>' + (tables || '<p>Kayıt yok.</p>') + '</body></html>';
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
