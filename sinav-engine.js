/* LittleCode Sınav Merkezi 2.0 (v3.2) — 30 Ders, 10 Soru Türü (Uygulamalı Kod/Web/Devre), Öğretmen Soru Editörü, Önizleme & Çift Teslim Koruması */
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
    code_write: 'Uygulamalı Kod Yazma',
    web_design: 'Uygulamalı Web Tasarım',
    circuit_task: 'Elektronik Devre Görevi',
    open: 'Klasik / Açık Uçlu'
  };

  // ==================== 1. ÇEKİRDEK & UYGULAMALI SORULAR + GERÇEK MÜFREDAT HAVUZU ====================
  const CORE_QUESTIONS = [
    {
      id: 'q1', type: 'test', courseId: 'programlama-temelleri', course: 'Programlama Temelleri', grade: '9. Sınıf',
      unit: 'PROBLEM ÇÖZME VE ALGORİTMALAR', kazanim: 'Python değişken ve çıktı komutları', difficulty: 'Kolay', points: 10,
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
      unit: 'HTML VE SEMANTİK YAPI', kazanim: 'HTML semantik etiketler', difficulty: 'Kolay', points: 10,
      prompt: 'HTML’de en büyük ana başlık için kullanılan etiket adı (parantezsiz, küçük harfle) nedir?',
      answerText: 'h1'
    },
    {
      id: 'q4', type: 'code_output', courseId: 'programlama-temelleri', course: 'Programlama Temelleri', grade: '9. Sınıf',
      unit: 'KONTROL YAPILARI', kazanim: 'Döngü izleme ve çıktı tahmini', difficulty: 'Orta', points: 10,
      prompt: 'Aşağıdaki Python kodunun üreteceği sayısal çıktı nedir?',
      code: 'toplam = 0\nfor i in range(1, 4):\n  toplam = toplam + i * 2\nprint(toplam)',
      answerText: '12'
    },
    {
      id: 'q5', type: 'code_fix', courseId: 'programlama-temelleri', course: 'Programlama Temelleri', grade: '9. Sınıf',
      unit: 'PROBLEM ÇÖZME VE ALGORİTMALAR', kazanim: 'Sözdizimi hata ayıklama', difficulty: 'Orta', points: 10,
      prompt: 'Hatalı kodu düzelt: `prnt(5 + 7)` satırının doğru Python yazımını gir.',
      code: 'prnt(5 + 7)',
      answerRegex: '^print\\s*\\(\\s*(5\\s*\\+\\s*7|7\\s*\\+\\s*5|12)\\s*\\)$'
    },
    {
      id: 'q6', type: 'match', courseId: 'bilisim-teknolojilerinin-temelleri', course: 'Bilişim Teknolojilerinin Temelleri', grade: '9. Sınıf',
      unit: 'DONANIM BİLEŞENLERİ', kazanim: 'Temel ağ ve donanım kavramları', difficulty: 'Orta', points: 10,
      prompt: 'Aşağıdaki kavramlardan RAM’in görevini seçerek eşleştir:',
      opts: ['Kalıcı dosya depolama birimi', 'Çalışan programların verilerini geçici tutan hızlı bellek', 'Görüntü çıkışı üreten çevre birimi', 'Ağ kablolarını bağlayan pasif kutu'],
      answer: 1
    },
    {
      id: 'q8', type: 'code_write', courseId: 'programlama-temelleri', course: 'Programlama Temelleri', grade: '9. Sınıf',
      unit: 'KONTROL YAPILARI', kazanim: 'Alternatif çözümlerle çift sayı kontrolü yazma', difficulty: 'Orta', points: 15,
      prompt: 'Uygulamalı Kod Yazma (Python): `sayi` değişkeni çiftse "Cift", değilse "Tek" yazdıran Python kodunu yaz (hem `if/else` hem üçlü ifade kabul edilir).',
      altRegexes: [
        'sayi\\s*%\\s*2\\s*==\\s*0[\\s\\S]*print[\\s\\S]*Cift',
        'print\\s*\\(\\s*["\']Cift["\']\\s*if\\s*sayi\\s*%\\s*2\\s*==\\s*0'
      ],
      rubric: 'sayi % 2 == 0 koşulu ile print("Cift") / print("Tek") dallanması kurulur.'
    },
    {
      id: 'q9', type: 'web_design', courseId: 'gen-html', course: 'HTML Atölyesi', grade: 'Web & Mobil',
      unit: 'Erişilebilir Kart Tasarımı', kazanim: 'Semantik HTML kart bileşeni tasarlama', difficulty: 'Orta', points: 15,
      prompt: 'Uygulamalı Web Tasarım: İçinde bir `<h1>` veya `<h2>` başlık, bir `<p>` açıklama ve bir `<button>` bulunan erişilebilir bir duyuru kartı HTML kodu yaz.',
      webChecks: { tags: ['h1,h2', 'p', 'button'] },
      rubric: 'Başlık, paragraf ve etiketli button elemanı geçerli HTML olarak üretilmelidir.'
    },
    {
      id: 'q10', type: 'circuit_task', courseId: 'gen-arduino', course: 'Arduino Atölyesi', grade: 'Donanım & IoT',
      unit: 'LED ve Seri Direnç Devresi', kazanim: 'Breadboard üzerinde güvenli LED devresi planlama', difficulty: 'Orta', points: 10,
      prompt: 'Elektronik Devre Kurma Görevi: 5V Arduino pininden kırmızı LED yakarken akımı sınırlamak için seri kaç Ohm direnç bağlanır ve LED’in uzun bacağı (Anot +) hangi tarafa bağlanır? (Örn: 220 ohm, direnç/pin tarafına)',
      altRegexes: ['(220|330)[\\s\\S]*(anot|pin|artı|\\+|5v|direnç)', '(anot|pin|artı|\\+|5v|direnç)[\\s\\S]*(220|330)'],
      rubric: '220 Ω veya 330 Ω seri direnç + Anot (+) pozitif/GPIO tarafına, Katot (−) GND tarafına.'
    },
    {
      id: 'q7', type: 'open', courseId: 'programlama-temelleri', course: 'Programlama Temelleri', grade: '9. Sınıf',
      unit: 'PROBLEM ÇÖZME VE ALGORİTMALAR', kazanim: 'Algoritma tasarlama', difficulty: 'Zor', points: 15,
      prompt: 'Klasik / Açık Uçlu (Öğretmen Onaylı): İki sayının ortalamasını hesaplayan algoritmayı 3 adımda kısaca açıkla.',
      rubric: '1) İki sayıyı al, 2) Toplayıp 2’ye böl, 3) Sonucu ekrana yazdır.'
    }
  ];

  // ==================== 2. VERİ DEPOSU (ÖĞRETMEN ÖZEL SORULARI + ÇİFT TESLİM KİLİDİ) ====================
  const DEFAULT_DATA = {
    role: 'student',
    customQuestions: [],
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
        durationMin: 25,
        totalPoints: 100,
        passScore: 60,
        shuffle: true,
        booklet: 'A/B',
        startAt: '2026-01-01T08:00',
        endAt: '2026-12-31T23:59',
        allowHints: false,
        allowIntelliSense: false,
        allowSolution: false,
        questionIds: ['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q8', 'q9', 'q10', 'q7']
      }
    ],
    submissions: [],
    drafts: {}
  };

  let db = structuredClone(DEFAULT_DATA);
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
    if (raw && typeof raw === 'object') db = { ...db, ...raw, customQuestions: Array.isArray(raw.customQuestions) ? raw.customQuestions : [] };
  } catch {}
  function saveDb() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(db)); } catch {}
  }

  function buildCurriculumBank() {
    const bank = [...CORE_QUESTIONS, ...(db.customQuestions || [])];
    const coursesMeta = [];
    const seenCourse = new Set();

    const registerCourse = (id, title, grade, group) => {
      if (seenCourse.has(id)) return;
      seenCourse.add(id);
      coursesMeta.push({ id, title, grade, group });
    };

    const mesleki = Array.isArray(window.MESLEKI_COURSES) ? window.MESLEKI_COURSES : [];
    mesleki.forEach(c => {
      registerCourse(c.id, c.title, c.grade || 'Mesleki', 'MEB Mesleki Dersler');
      const items = Array.isArray(c.items) ? c.items : [];
      const seenOpenUnit = new Set();
      items.forEach((it, idx) => {
        const unit = it.unit || 'Genel Konular';
        const kaz = it.kazanim || unit;
        const diff = idx % 3 === 0 ? 'Kolay' : idx % 3 === 1 ? 'Orta' : 'Zor';

        (it.eval || []).forEach((ev, ei) => {
          if (!ev || !ev.q || !Array.isArray(ev.opts) || ev.opts.length < 2) return;
          bank.push({
            id: 'm-' + c.id + '-' + idx + '-' + ei,
            type: 'test',
            courseId: c.id, course: c.title, grade: c.grade || 'Mesleki', unit, kazanim: kaz,
            difficulty: ei === 0 ? diff : (diff === 'Kolay' ? 'Orta' : 'Zor'), points: 10,
            prompt: ev.q, opts: ev.opts, answer: Number(ev.ans) || 0, exp: ev.exp || ''
          });
        });

        if (idx % 4 === 0 && it.eval && it.eval[0] && it.eval[0].opts && it.eval[0].opts[it.eval[0].ans]) {
          const ev0 = it.eval[0];
          const isTrue = idx % 8 === 0;
          const wrongIdx = (ev0.ans + 1) % ev0.opts.length;
          const claimed = isTrue ? ev0.opts[ev0.ans] : ev0.opts[wrongIdx];
          bank.push({
            id: 'mtf-' + c.id + '-' + idx,
            type: 'tf',
            courseId: c.id, course: c.title, grade: c.grade || 'Mesleki', unit, kazanim: kaz,
            difficulty: 'Kolay', points: 10,
            prompt: 'Doğru / Yanlış: "' + ev0.q.replace(/\?$/, '') + '" sorusunun doğru karşılığı "' + claimed + '" ifadesidir.',
            opts: ['Doğru', 'Yanlış'], answer: isTrue ? 0 : 1, exp: ev0.exp || ''
          });
        }

        if (it.example && it.exampleOut && String(it.exampleOut).trim().length > 0 && String(it.exampleOut).trim().length <= 42 && !/\n/.test(String(it.exampleOut).trim())) {
          bank.push({
            id: 'mco-' + c.id + '-' + idx,
            type: 'code_output',
            courseId: c.id, course: c.title, grade: c.grade || 'Mesleki', unit, kazanim: kaz,
            difficulty: 'Orta', points: 10,
            prompt: 'Aşağıdaki örnek kod çalıştırıldığında ekranda üretilecek tam çıktı nedir?',
            code: String(it.example).trim(), answerText: String(it.exampleOut).trim()
          });
        }

        const uKey = c.id + '::' + unit;
        if (!seenOpenUnit.has(uKey) && it.theory) {
          seenOpenUnit.add(uKey);
          const cleanTheory = String(it.theory).replace(/\*\*/g, '').slice(0, 190);
          bank.push({
            id: 'mop-' + c.id + '-' + idx,
            type: 'open',
            courseId: c.id, course: c.title, grade: c.grade || 'Mesleki', unit, kazanim: kaz,
            difficulty: 'Zor', points: 15,
            prompt: 'Klasik / Açık Uçlu (' + unit + '): "' + kaz + '" kazanımını kendi cümlelerinle ve kısa bir örnekle açıkla.',
            rubric: cleanTheory + '...'
          });
        }
      });
    });

    const genMods = (typeof modules !== 'undefined' && Array.isArray(modules)) ? modules : [];
    genMods.forEach(m => {
      const cid = 'gen-' + m.id;
      registerCourse(cid, m.name + ' Atölyesi', m.cat || 'Genel Atölye', 'Genel Bilişim Atölyeleri');
      const lessons = Array.isArray(m.lessons) ? m.lessons : [];
      (m.quiz || []).forEach((q, qi) => {
        if (!q || !q.q || !Array.isArray(q.opts)) return;
        const relLesson = lessons[qi % Math.max(1, lessons.length)];
        bank.push({
          id: 'gq-' + m.id + '-' + qi,
          type: 'test',
          courseId: cid, course: m.name + ' Atölyesi', grade: m.cat || 'Genel Atölye',
          unit: relLesson ? relLesson.title : m.name,
          kazanim: relLesson ? (m.name + ' — ' + relLesson.title) : m.name,
          difficulty: qi % 3 === 0 ? 'Kolay' : qi % 3 === 1 ? 'Orta' : 'Zor', points: 10,
          prompt: q.q, opts: q.opts, answer: Number(q.ans) || 0, exp: q.exp || ''
        });
      });

      lessons.forEach((ls, li) => {
        const ex = (ls.examples || []).find(e => e && e.code && e.result && String(e.result).trim().length <= 40 && !/\n/.test(String(e.result).trim()));
        if (ex) {
          bank.push({
            id: 'gco-' + m.id + '-' + li,
            type: 'code_output',
            courseId: cid, course: m.name + ' Atölyesi', grade: m.cat || 'Genel Atölye',
            unit: ls.title, kazanim: m.name + ' — ' + ls.title,
            difficulty: 'Orta', points: 10,
            prompt: '(' + m.name + ') Aşağıdaki kod bloğunun çıktısı nedir?',
            code: String(ex.code).trim(), answerText: String(ex.result).trim()
          });
        }
        if (li === 0 || li === Math.floor(lessons.length / 2)) {
          bank.push({
            id: 'gop-' + m.id + '-' + li,
            type: 'open',
            courseId: cid, course: m.name + ' Atölyesi', grade: m.cat || 'Genel Atölye',
            unit: ls.title, kazanim: m.name + ' — ' + ls.title,
            difficulty: 'Zor', points: 15,
            prompt: 'Klasik / Uygulama (' + m.name + '): "' + ls.title + '" konusunda şu görevi nasıl çözersin? ' + (ls.task || ''),
            rubric: ls.solution || ls.hint || ''
          });
        }
      });
    });

    return { bank, coursesMeta };
  }

  let QUESTION_BANK = [];
  let COURSES_META = [];
  let BANK_BY_ID = new Map();
  function refreshBank() {
    const built = buildCurriculumBank();
    QUESTION_BANK = built.bank;
    COURSES_META = built.coursesMeta;
    BANK_BY_ID = new Map(QUESTION_BANK.map(q => [q.id, q]));
  }
  refreshBank();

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

  let activeTab = 'student';
  let activeSession = null;
  let timerId = null;
  let builderPicked = [];
  let lastCreatedExam = null;

  function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }
  function shuffleArr(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function distributePoints(qs, targetTotal) {
    if (!qs.length) return [];
    const total = Math.max(10, Number(targetTotal) || 100);
    const base = Math.floor(total / qs.length);
    let rem = total - base * qs.length;
    return qs.map(q => { const pts = base + (rem > 0 ? 1 : 0); if (rem > 0) rem--; return { ...q, points: pts }; });
  }
  function resolveExamQuestions(ex) {
    return (Array.isArray(ex.questionSnapshots) && ex.questionSnapshots.length)
      ? ex.questionSnapshots
      : (ex.questionIds || []).map(id => BANK_BY_ID.get(id)).filter(Boolean);
  }

  function gradeQuestion(ref, ans) {
    // Açık uçlu veya henüz izole sunucu derleyicisi desteklenmeyen diller -> öğretmen değerlendirmesine yönlendir!
    if (ref.type === 'open' || ref.requiresTeacherReview) return { pending: true, ok: false };
    if (ref.type === 'test' || ref.type === 'tf' || ref.type === 'match') return { pending: false, ok: ans === ref.answer };
    const text = String(ans || '').trim();
    if (ref.type === 'web_design' && ref.webChecks) {
      const doc = new DOMParser().parseFromString(text, 'text/html');
      const ok = (ref.webChecks.tags || []).every(sel => !!doc.querySelector(sel));
      return { pending: false, ok };
    }
    if (Array.isArray(ref.altRegexes) && ref.altRegexes.length) {
      return { pending: false, ok: ref.altRegexes.some(rx => new RegExp(rx, 'i').test(text)) };
    }
    if (ref.answerText) return { pending: false, ok: text.toLowerCase() === String(ref.answerText).trim().toLowerCase() };
    if (ref.answerRegex) return { pending: false, ok: new RegExp(ref.answerRegex, 'i').test(text) };
    return { pending: false, ok: false };
  }

  function auditKazanimAlignment() {
    let valid = 0, mebLinked = 0, missingKaz = 0, missingUnit = 0;
    const byCourse = new Map();
    for (const q of QUESTION_BANK) {
      const hasK = Boolean(q.kazanim && String(q.kazanim).trim().length >= 4);
      const hasU = Boolean(q.unit && String(q.unit).trim().length >= 2);
      if (hasK && hasU) valid++;
      if (!hasK) missingKaz++;
      if (!hasU) missingUnit++;
      if (q.id.startsWith('m-') || q.id.startsWith('mtf-') || q.id.startsWith('mco-') || q.id.startsWith('mop-')) mebLinked++;
      byCourse.set(q.course, (byCourse.get(q.course) || 0) + 1);
    }
    return { total: QUESTION_BANK.length, valid, mebLinked, missingKaz, missingUnit, coursesCovered: byCourse.size };
  }

  function render() {
    stopTimer();
    const content = $('exContent');
    if (activeSession) { renderExamSession(content); return; }

    const totalCourses = COURSES_META.length;
    const totalBank = QUESTION_BANK.length;
    const totalKazanim = new Set(QUESTION_BANK.map(q => q.kazanim)).size;

    content.innerHTML =
      '<section class="hero">' +
        '<div>' +
          '<div class="eyebrow">LittleCode Sınav Merkezi 2.0 • Tam Müfredat &amp; Uygulamalı Ölçme</div>' +
          '<h1>Sınav Merkezi</h1>' +
          '<p><strong>' + totalCourses + ' ders</strong>, <strong>' + totalKazanim + ' kazanım</strong> ve <strong>' + totalBank + '</strong> soruluk dinamik havuz; uygulamalı kod, web ve devre soruları, öğretmen soru editörü ve yayımlama öncesi önizleme.</p>' +
        '</div>' +
        '<div class="progress-wrap"><b>' + totalBank + ' Soru Havuzu</b><div class="bar"><span style="width:100%"></span></div><small>' + db.exams.length + ' yerel deneme sınavı · ' + db.submissions.length + ' oturum</small></div>' +
      '</section>' +

      '<div class="ex-mode-strip" role="region" aria-label="Sınav güvenlik modu ayrımı">' +
        '<div class="ex-mode-card local active">' +
          '<div class="ex-q-head"><strong>🧪 Yerel Deneme Sınavı (Aktif — Tarayıcı İçi)</strong><span class="ex-mode-pill local">AKTİF</span></div>' +
          '<p>Alıştırma, soru üretimi, A/B kitapçığı önizleme ve sınıf içi pratik içindir. Veriler bu tarayıcıda tutulur; <strong>resmî karne/not sınavı için kullanılmaz.</strong></p>' +
        '</div>' +
        '<div class="ex-mode-card server">' +
          '<div class="ex-q-head"><strong>🔒 Sunucu Korumalı Okul Sınavı (Supabase RLS — v3.3 Hazırlık)</strong><span class="ex-mode-pill server">GEÇİŞ BEKLİYOR</span></div>' +
          '<p>Cevap anahtarları, gizli testler, sunucu zamanı ve puanlama tamamen sunucuda tutulur. Canlı geçiş, v3.3 istemci + sunucu puanlama doğrulaması ve onayınız sonrası açılacaktır.</p>' +
        '</div>' +
      '</div>' +

      '<div class="ex-tabs" role="tablist">' +
        '<button type="button" class="ex-tab' + (activeTab === 'student' ? ' active' : '') + '" data-ex-tab="student">🧑‍🎓 Sınav Kodu ile Giriş</button>' +
        '<button type="button" class="ex-tab' + (activeTab === 'builder' ? ' active' : '') + '" data-ex-tab="builder">👩‍🏫 Sınav Oluştur &amp; Soru Editörü</button>' +
        '<button type="button" class="ex-tab' + (activeTab === 'classes' ? ' active' : '') + '" data-ex-tab="classes">🏫 Sınıflar &amp; Öğretmen Onayı</button>' +
        '<button type="button" class="ex-tab' + (activeTab === 'reports' ? ' active' : '') + '" data-ex-tab="reports">📊 Kazanım Raporu &amp; PDF/Word/Excel</button>' +
      '</div>' +
      '<div id="exTabPanel"></div>';

    content.querySelectorAll('[data-ex-tab]').forEach(b => { b.onclick = () => { activeTab = b.dataset.exTab; render(); }; });

    const panel = $('exTabPanel');
    if (activeTab === 'student') renderStudentJoin(panel);
    else if (activeTab === 'builder') renderExamBuilder(panel);
    else if (activeTab === 'classes') renderClassesAndGrading(panel);
    else renderReports(panel);
  }

  // ==================== 1. ÖĞRENCİ SINAV GİRİŞİ (ÇİFT TESLİM KİLİTLİ) ====================
  function renderStudentJoin(el) {
    el.innerHTML =
      '<div class="ex-grid-2">' +
        '<section class="panel">' +
          '<h2>Yerel Deneme Sınavına Katıl</h2>' +
          '<p class="muted"><strong>Mod: 🧪 Yerel Deneme Sınavı (Pratik).</strong> Sınav kodunu ve öğrenci rumuzunu gir. Cevapların bağlantı kesintisine karşı otomatik taslak olarak korunur; teslim sonrası ikinci kez gönderim engellenir.</p>' +
          '<div class="ex-form-group"><label for="joinCode">Sınav Kodu</label><input id="joinCode" type="text" value="' + esc(db.exams[0]?.code || 'SINAV-2026') + '" placeholder="Örn. SINAV-2026"></div>' +
          '<div class="ex-form-group"><label for="joinStudent">Öğrenci Kodu / Rumuz (Kişisel veri asgari)</label><input id="joinStudent" type="text" value="OGR-101" placeholder="Örn. OGR-101"></div>' +
          '<div class="ex-form-group"><label for="joinBooklet">Kitapçık</label><select id="joinBooklet"><option value="A">A Kitapçığı</option><option value="B">B Kitapçığı (Karışık Sıra)</option></select></div>' +
          '<button type="button" class="primary" id="startExamBtn">▶ Sınava Başla</button>' +
          '<div id="joinMsg" class="feedback" role="status"></div>' +
        '</section>' +
        '<section class="panel">' +
          '<h2>Aktif Yerel Deneme Sınavları (' + db.exams.length + ')</h2>' +
          '<div style="display:grid;gap:10px;max-height:360px;overflow:auto">' +
            db.exams.map(ex => {
              const qCount = (ex.questionSnapshots?.length || ex.questionIds?.length || 0);
              return '<div class="ex-q-card">' +
                '<div class="ex-q-head"><strong>' + esc(ex.title) + '</strong><span style="display:flex;gap:6px;align-items:center"><span class="ex-mode-pill local">🧪 Yerel Deneme</span><button type="button" class="ex-q-badge" data-fill-code="' + esc(ex.code) + '" title="Kodu giriş alanına kopyala" style="border:0;cursor:pointer">' + esc(ex.code) + '</button></span></div>' +
                '<div class="muted" style="font-size:13px">' + esc(ex.grade) + ' · ' + esc(ex.course) + ' · ' + ex.durationMin + ' dk · ' + qCount + ' soru · Geçme: ' + ex.passScore + '</div>' +
                '<div class="muted" style="font-size:12px">İpucu: ' + (ex.allowHints ? 'Açık' : 'Kapalı') + ' · IntelliSense: ' + (ex.allowIntelliSense ? 'Açık' : 'Kapalı') + ' · Çözüm: ' + (ex.allowSolution ? 'Açık' : 'Kapalı') + '</div>' +
              '</div>';
            }).join('') +
          '</div>' +
          '<div class="ex-sec-notice" style="margin-top:12px"><strong>🔒 Güvenlik Mimarisi:</strong> Bu sayfa şu an yerel/demo modda çalışmaktadır; oturum ekranına cevap anahtarları aktarılmaz. Gerçek okul sınavlarında cevap anahtarları, gizli testler, sunucu zamanı ve çift teslim kilidi <code>supabase-v3-sinav-schema.sql</code> ile sunucu tarafında yürütülür.</div>' +
        '</section>' +
      '</div>';

    el.querySelectorAll('[data-fill-code]').forEach(btn => { btn.onclick = () => { if ($('joinCode')) $('joinCode').value = btn.dataset.fillCode; }; });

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
      // Çift teslim engeli
      if (db.submissions.some(s => s.examCode.toUpperCase() === code && s.studentCode.toUpperCase() === stu.toUpperCase())) {
        $('joinMsg').textContent = '🔒 Çift teslim engellendi: ' + stu + ' öğrencisi ' + code + ' sınavını zaten teslim etti.';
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
      // Cevap anahtarı / regex / rubrik ASLA öğrenci oturumuna kopyalanmaz!
      const safeQs = qs.map(({ id, type, course, grade, unit, kazanim, difficulty, points, prompt, opts, code: qcode }) => ({
        id, type, course, grade, unit, kazanim, difficulty, points, prompt, opts, code: qcode
      }));
      const draftKey = ex.code + ':' + stu;
      const prevAnswers = db.drafts[draftKey] || {};
      activeSession = {
        exam: ex, studentCode: stu, booklet, questions: safeQs,
        answers: { ...prevAnswers }, submitted: false,
        startedAt: Date.now(), endsAt: Date.now() + ex.durationMin * 60 * 1000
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
        '<div><strong>' + esc(s.exam.title) + '</strong><div class="muted" style="font-size:12.5px">Öğrenci: ' + esc(s.studentCode) + ' · Kitapçık: ' + esc(s.booklet) + ' · <span id="exAnsCount">' + answeredCount + '</span>/' + s.questions.length + ' yanıtlandı · Çevrimdışı taslak kayıt aktif</div></div>' +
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
          } else if (q.type === 'open' || q.type === 'code_write' || q.type === 'web_design' || q.type === 'circuit_task') {
            const ph = q.type === 'code_write' ? 'Python / JS kodunu yaz (alternatif doğru çözümler kabul edilir)...'
              : q.type === 'web_design' ? 'HTML / CSS kodunu buraya yaz...'
              : q.type === 'circuit_task' ? 'Direnç değeri, pin bağlantısı ve polarite açıklamanı yaz...'
              : 'Yanıtını buraya yaz (öğretmen onaylı değerlendirme)...';
            inputHtml = (q.type === 'circuit_task' ? '<div style="margin-bottom:6px"><a class="secondary sm" href="circuit-lab/index.html" target="_blank" rel="noopener" style="text-decoration:none">⚡ Circuit Lab 4.1’de Devreyi Dene ↗</a></div>' : '') +
              '<textarea rows="4" data-text-q="' + esc(q.id) + '" placeholder="' + ph + '" style="font-family:' + (q.type === 'open' || q.type === 'circuit_task' ? 'inherit' : 'ui-monospace,Consolas,monospace') + '">' + esc(cur || '') + '</textarea>';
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
        s.answers[qid] = val; db.drafts[draftKey] = { ...s.answers }; saveDb();
        el.querySelectorAll('[data-ans-q="' + qid + '"]').forEach(b => b.classList.toggle('selected', Number(b.dataset.ansV) === val));
        refreshCount();
      };
    });
    el.querySelectorAll('[data-text-q]').forEach(inp => {
      inp.oninput = () => { s.answers[inp.dataset.textQ] = inp.value; db.drafts[draftKey] = { ...s.answers }; saveDb(); refreshCount(); };
    });

    const submitNow = () => {
      if (s.submitted) return; // Çift teslim kilidi
      s.submitted = true;
      if ($('finishExamBtn')) $('finishExamBtn').disabled = true;
      stopTimer();
      const fullQs = resolveExamQuestions(s.exam);
      const refMap = new Map(fullQs.map(x => [x.id, x]));
      let autoScore = 0, hasOpen = false;
      const details = [];
      for (const q of s.questions) {
        const ref = refMap.get(q.id) || BANK_BY_ID.get(q.id);
        const ans = s.answers[q.id];
        if (!ref) continue;
        const pts = q.points || ref.points || 10;
        const res = gradeQuestion(ref, ans);
        if (res.pending) {
          hasOpen = true;
          details.push({ qid: q.id, kazanim: ref.kazanim, rubric: ref.rubric || '', points: pts, earned: 0, pending: true, studentAnswer: String(ans || '') });
        } else {
          const earned = res.ok ? pts : 0;
          autoScore += earned;
          details.push({ qid: q.id, kazanim: ref.kazanim, points: pts, earned, pending: false, ok: res.ok });
        }
      }
      db.submissions.unshift({
        id: 'sub-' + Date.now(), examCode: s.exam.code, examTitle: s.exam.title,
        studentCode: s.studentCode, booklet: s.booklet, submittedAt: new Date().toLocaleString('tr-TR'),
        autoScore, teacherScore: 0, totalScore: autoScore, passScore: s.exam.passScore,
        pendingReview: hasOpen, details
      });
      delete db.drafts[draftKey];
      saveDb();
      activeSession = null;
      activeTab = 'reports';
      render();
    };

    $('finishExamBtn').onclick = submitNow;
    const tick = () => {
      const rem = Math.max(0, Math.floor((s.endsAt - Date.now()) / 1000));
      if ($('exTimer')) $('exTimer').textContent = '⏱ ' + String(Math.floor(rem / 60)).padStart(2, '0') + ':' + String(rem % 60).padStart(2, '0');
      if (rem <= 0) submitNow();
    };
    tick();
    timerId = setInterval(tick, 1000);
  }

  // ==================== 2. ÖĞRETMEN SINAV OLUŞTURUCU + SORU EDİTÖRÜ + ÖNİZLEME ====================
  function renderExamBuilder(el) {
    const mebCourses = COURSES_META.filter(c => c.group === 'MEB Mesleki Dersler');
    const genCourses = COURSES_META.filter(c => c.group !== 'MEB Mesleki Dersler');

    el.innerHTML =
      '<section class="panel">' +
        '<h2>1. Müfredat Havuzundan Dinamik Sınav Oluştur (' + COURSES_META.length + ' Ders · ' + QUESTION_BANK.length + ' Soru)</h2>' +
        '<div class="ex-grid-3">' +
          '<div class="ex-form-group"><label for="exTitle">Sınav Başlığı</label><input id="exTitle" value="1. Dönem Bilişim Uygulama ve Değerlendirme Sınavı"></div>' +
          '<div class="ex-form-group"><label for="exCourse">Ders Seçimi (' + COURSES_META.length + ' Ders)</label>' +
            '<select id="exCourse">' +
              '<option value="ALL">★ Tüm Derslerden Karma (' + QUESTION_BANK.length + ' soru)</option>' +
              '<optgroup label="MEB Mesleki Dersler (' + mebCourses.length + ' Ders)">' +
                mebCourses.map(c => '<option value="' + esc(c.id) + '">' + esc(c.title) + ' (' + esc(c.grade) + ' · ' + QUESTION_BANK.filter(q => q.courseId === c.id).length + ' soru)</option>').join('') +
              '</optgroup>' +
              '<optgroup label="Genel Bilişim Atölyeleri (' + genCourses.length + ' Ders)">' +
                genCourses.map(c => '<option value="' + esc(c.id) + '">' + esc(c.title) + ' (' + QUESTION_BANK.filter(q => q.courseId === c.id).length + ' soru)</option>').join('') +
              '</optgroup>' +
            '</select>' +
          '</div>' +
          '<div class="ex-form-group"><label for="exUnit">Konu / Öğrenme Birimi</label><select id="exUnit"><option value="ALL">Tüm Konular</option></select></div>' +
          '<div class="ex-form-group"><label for="exKazanim">Kazanım Filtresi</label><select id="exKazanim"><option value="ALL">Tüm Kazanımlar</option></select></div>' +
          '<div class="ex-form-group"><label for="exCount">Soru Sayısı (3–40)</label><input id="exCount" type="number" min="3" max="40" value="10"></div>' +
          '<div class="ex-form-group"><label for="exDiff">Zorluk Dağılımı</label><select id="exDiff"><option value="Dengeli">Dengeli (%40 Kolay · %40 Orta · %20 Zor)</option><option value="Kolay">Ağırlıklı Kolay</option><option value="Orta">Ağırlıklı Orta</option><option value="Zor">Ağırlıklı Zor</option></select></div>' +
          '<div class="ex-form-group"><label for="exClass">Atanacak Sınıf</label><select id="exClass">' + db.classes.map(c => '<option value="' + esc(c.id) + '">' + esc(c.name) + '</option>').join('') + '</select></div>' +
          '<div class="ex-form-group"><label for="exDur">Süre (Dakika)</label><input id="exDur" type="number" min="5" max="120" value="30"></div>' +
          '<div class="ex-form-group"><label for="exTotalPts">Toplam Puan / Geçme Notu</label><div style="display:flex;gap:8px"><input id="exTotalPts" type="number" min="20" max="200" value="100" aria-label="Toplam puan"><input id="exPass" type="number" min="20" max="100" value="60" aria-label="Geçme puanı"></div></div>' +
          '<div class="ex-form-group"><label for="exStart">Başlangıç Zamanı</label><input id="exStart" type="datetime-local" value="2026-12-29T09:00"></div>' +
          '<div class="ex-form-group"><label for="exEnd">Bitiş Zamanı</label><input id="exEnd" type="datetime-local" value="2026-12-31T18:00"></div>' +
          '<div class="ex-form-group"><label for="exBooklet">Kitapçık Türü</label><select id="exBooklet"><option value="A/B">A ve B Kitapçığı (Karışık)</option><option value="A">Yalnızca A Kitapçığı</option></select></div>' +
        '</div>' +
        '<div class="ex-form-group"><label>Dahil Edilecek Soru Türleri (10 Tür — Uygulamalı Kod/Web/Devre Dahil)</label><div class="ex-check-row">' +
          Object.entries(TYPE_LABELS).map(([k, lbl]) => '<label><input type="checkbox" data-qtype="' + k + '" checked> ' + esc(lbl) + '</label>').join('') +
        '</div></div>' +
        '<div class="ex-check-row">' +
          '<label><input type="checkbox" id="exShuffle" checked> Soruları karıştır</label>' +
          '<label><input type="checkbox" id="exHint"> İpucu izni</label>' +
          '<label><input type="checkbox" id="exIntel"> IntelliSense izni</label>' +
          '<label><input type="checkbox" id="exSol"> Çözüm gösterme izni</label>' +
        '</div>' +
        '<div class="ex-pool-bar">' +
          '<span id="exPoolStats">Havuz hesaplanıyor...</span>' +
          '<div class="tools">' +
            '<button type="button" class="secondary sm" id="generatePickBtn">⚡ Soruları Yenile</button>' +
            '<button type="button" class="secondary sm" id="previewExamBtn">👁 Yayımlamadan Önce Önizle</button>' +
            '<button type="button" class="primary sm" id="createExamBtn">✦ Sınavı Oluştur ve Kod Üret</button>' +
            '<button type="button" class="secondary sm" id="printKeyBtn">🖨 Cevap Anahtarı (Öğretmen)</button>' +
          '</div>' +
        '</div>' +
        '<div id="exPickedList" class="ex-pool-scroll"></div>' +
        '<div id="builderMsg" class="feedback" role="status"></div>' +
        '<div id="exPreviewSheet" class="ex-key-sheet" hidden></div>' +
        '<div id="exKeyPreview" class="ex-key-sheet" hidden></div>' +
      '</section>' +

      '<section class="panel" style="margin-top:16px">' +
        '<h2>2. Öğretmen Özgün Soru Editörü &amp; YZ Destekli Soru Taslağı (Öğretmen Onaylı)</h2>' +
        '<p class="muted" style="margin-top:-4px">Kendi özgün sorunuzu yazabilir veya seçili kazanımdan öğretmen onaylı taslak soru oluşturup kişisel soru bankanıza (' + db.customQuestions.length + ' soru) ekleyebilirsiniz.</p>' +
        '<div class="ex-grid-3">' +
          '<div class="ex-form-group"><label for="cqType">Soru Türü</label><select id="cqType">' +
            Object.entries(TYPE_LABELS).map(([k, lbl]) => '<option value="' + k + '">' + esc(lbl) + '</option>').join('') +
          '</select></div>' +
          '<div class="ex-form-group"><label for="cqDiff">Zorluk</label><select id="cqDiff"><option>Kolay</option><option selected>Orta</option><option>Zor</option></select></div>' +
          '<div class="ex-form-group"><label for="cqKaz">Kazanım</label><input id="cqKaz" placeholder="Örn. Döngülerle problem çözme" value="Algoritma ve problem çözme"></div>' +
        '</div>' +
        '<div class="ex-form-group"><label for="cqPrompt">Soru Metni</label><textarea id="cqPrompt" rows="2" placeholder="Öğrenciye yöneltilecek soruyu yazın..."></textarea></div>' +
        '<div class="ex-grid-2">' +
          '<div class="ex-form-group"><label for="cqOpts">Seçenekler (Çoktan seçmeli için her satır 1 şık) veya Beklenen Yanıt</label><textarea id="cqOpts" rows="3" placeholder="A şıkkı&#10;B şıkkı&#10;C şıkkı&#10;D şıkkı"></textarea></div>' +
          '<div class="ex-form-group"><label for="cqAnswer">Doğru Şık İndeksi (0-3) / Doğru Yanıt &amp; Rubrik</label><input id="cqAnswer" placeholder="Örn. 1 veya beklenen yanıt"><label for="cqRubric" style="margin-top:6px">Değerlendirme Rubriği</label><input id="cqRubric" placeholder="Örn. Kriter 1: doğru algoritma, Kriter 2: çıktı doğrulaması"></div>' +
        '</div>' +
        '<div class="tools">' +
          '<button type="button" class="secondary sm" id="aiDraftBtn">🤖 Seçili Kazanımdan Taslak Oluştur (Öğretmen Onaylı)</button>' +
          '<button type="button" class="primary sm" id="addCustomQBtn">＋ Soru Bankasına Ekle ve Sınava Dahil Et</button>' +
        '</div>' +
        '<div id="cqMsg" class="feedback" role="status"></div>' +
      '</section>';

    if ($('exCourse').querySelector('option[value="programlama-temelleri"]')) $('exCourse').value = 'programlama-temelleri';

    function getFilteredPool() {
      const cid = $('exCourse').value, unit = $('exUnit').value, kaz = $('exKazanim').value;
      const types = new Set([...el.querySelectorAll('[data-qtype]:checked')].map(x => x.dataset.qtype));
      return QUESTION_BANK.filter(q => (cid === 'ALL' || q.courseId === cid) && (unit === 'ALL' || q.unit === unit) && (kaz === 'ALL' || q.kazanim === kaz) && types.has(q.type));
    }
    function refreshUnitAndKazanim() {
      const cid = $('exCourse').value;
      const byCourse = cid === 'ALL' ? QUESTION_BANK : QUESTION_BANK.filter(q => q.courseId === cid);
      const units = [...new Set(byCourse.map(q => q.unit).filter(Boolean))];
      $('exUnit').innerHTML = '<option value="ALL">Tüm Konular (' + units.length + ')</option>' + units.map(u => '<option value="' + esc(u) + '">' + esc(u) + '</option>').join('');
      refreshKazanimOnly();
    }
    function refreshKazanimOnly() {
      const cid = $('exCourse').value, unit = $('exUnit').value;
      const matching = QUESTION_BANK.filter(q => (cid === 'ALL' || q.courseId === cid) && (unit === 'ALL' || q.unit === unit));
      const kazs = [...new Set(matching.map(q => q.kazanim).filter(Boolean))];
      $('exKazanim').innerHTML = '<option value="ALL">Tüm Kazanımlar (' + kazs.length + ')</option>' + kazs.map(k => '<option value="' + esc(k) + '">' + esc(k.length > 90 ? k.slice(0, 88) + '…' : k) + '</option>').join('');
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
        chosen.push(...shuffleArr(pool.filter(x => !used.has(x.id))).slice(0, Math.max(0, count - chosen.length)));
      } else {
        chosen = [...shuffleArr(pool.filter(q => q.difficulty === diffMode)), ...shuffleArr(pool.filter(q => q.difficulty !== diffMode))].slice(0, count);
      }
      if ($('exShuffle').checked) chosen = shuffleArr(chosen);
      builderPicked = distributePoints(chosen, totalPts);

      const typeCounts = {};
      builderPicked.forEach(q => { typeCounts[q.type] = (typeCounts[q.type] || 0) + 1; });
      $('exPoolStats').innerHTML = '<strong>Eşleşen Havuz:</strong> ' + pool.length + ' soru · <strong>Seçilen:</strong> ' + builderPicked.length + ' soru (' + builderPicked.reduce((s, q) => s + q.points, 0) + ' puan) · <span class="muted">' + esc(Object.entries(typeCounts).map(([t, c]) => (TYPE_LABELS[t] || t) + ': ' + c).join(' · ')) + '</span>';
      $('exPickedList').innerHTML = builderPicked.length
        ? builderPicked.map((q, i) =>
            '<label class="ex-opt" style="align-items:flex-start"><input type="checkbox" data-pick-q="' + esc(q.id) + '" checked style="margin-top:3px"><div>' +
              '<span class="ex-type-pill">' + (i + 1) + '. ' + esc(TYPE_LABELS[q.type] || q.type) + ' · ' + esc(q.difficulty) + ' · ' + q.points + 'p</span>' +
              '<span>' + esc(q.prompt) + '</span>' +
              '<div class="muted" style="font-size:11.5px;margin-top:2px">' + esc(q.course) + ' › ' + esc(q.unit) + ' › ' + esc(q.kazanim) + '</div>' +
            '</div></label>'
          ).join('')
        : '<p class="muted" style="padding:10px">Seçili filtrelere uygun soru bulunamadı.</p>';
    }

    $('exCourse').onchange = refreshUnitAndKazanim;
    $('exUnit').onchange = refreshKazanimOnly;
    $('exKazanim').onchange = autoPickQuestions;
    $('exCount').onchange = autoPickQuestions;
    $('exDiff').onchange = autoPickQuestions;
    $('exTotalPts').onchange = autoPickQuestions;
    el.querySelectorAll('[data-qtype]').forEach(cb => { cb.onchange = autoPickQuestions; });
    $('generatePickBtn').onclick = autoPickQuestions;

    $('previewExamBtn').onclick = () => {
      const checkedIds = new Set([...el.querySelectorAll('[data-pick-q]:checked')].map(x => x.dataset.pickQ));
      const picked = distributePoints(builderPicked.filter(q => checkedIds.has(q.id)), Number($('exTotalPts').value) || 100);
      const box = $('exPreviewSheet');
      box.hidden = false;
      box.innerHTML = '<h3>👁 Yayımlama Öncesi Öğrenci Gözüyle Önizleme (' + picked.length + ' Soru — Cevap Anahtarı Gizli)</h3>' +
        '<ol style="display:grid;gap:8px;padding-left:20px;font-size:13.5px">' +
          picked.map(q => '<li><strong>[' + esc(TYPE_LABELS[q.type] || q.type) + ' · ' + q.points + 'p]</strong> ' + esc(q.prompt) + (q.opts ? '<div class="muted">' + q.opts.map((o, i) => 'ABCD'[i] + ') ' + o).join(' &nbsp;·&nbsp; ') + '</div>' : '') + '</li>').join('') +
        '</ol>';
      box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };

    $('createExamBtn').onclick = () => {
      const checkedIds = new Set([...el.querySelectorAll('[data-pick-q]:checked')].map(x => x.dataset.pickQ));
      const picked = distributePoints(builderPicked.filter(q => checkedIds.has(q.id)), Number($('exTotalPts').value) || 100);
      if (!picked.length) { $('builderMsg').textContent = 'En az bir soru seçmelisin.'; $('builderMsg').className = 'feedback show bad'; return; }
      const cid = $('exCourse').value;
      const meta = COURSES_META.find(c => c.id === cid);
      const code = 'SINAV-' + Math.floor(1000 + Math.random() * 9000);
      const newExam = {
        code, title: $('exTitle').value.trim() || (meta ? meta.title + ' Sınavı' : 'LittleCode Sınavı'),
        course: meta ? meta.title : 'Karma (Tüm Dersler)', grade: meta ? meta.grade : 'Karma',
        classId: $('exClass').value, durationMin: Number($('exDur').value) || 30,
        totalPoints: picked.reduce((s, q) => s + q.points, 0), passScore: Number($('exPass').value) || 60,
        shuffle: $('exShuffle').checked, booklet: $('exBooklet').value,
        startAt: $('exStart').value, endAt: $('exEnd').value,
        allowHints: $('exHint').checked, allowIntelliSense: $('exIntel').checked, allowSolution: $('exSol').checked,
        questionIds: picked.map(q => q.id), questionSnapshots: picked
      };
      db.exams.unshift(newExam); lastCreatedExam = newExam; saveDb();
      $('builderMsg').innerHTML = '✓ Sınav oluşturuldu! <strong>' + picked.length + ' soru</strong> (' + newExam.totalPoints + ' puan). Sınav kodu: <strong>' + esc(code) + '</strong>';
      $('builderMsg').className = 'feedback show good';
    };

    $('printKeyBtn').onclick = () => {
      const qs = (lastCreatedExam?.questionSnapshots?.length ? lastCreatedExam.questionSnapshots : builderPicked);
      const box = $('exKeyPreview');
      box.hidden = false;
      box.innerHTML = '<h3>🔑 Öğretmen Cevap Anahtarı (A Kitapçığı — B Kitapçığı Ters Sıralıdır)</h3><ol style="display:grid;gap:6px;font-size:13px;padding-left:20px">' +
        qs.map(q => {
          const key = q.type === 'open' || q.rubric ? ('Rubrik: ' + (q.rubric || 'Öğretmen onayı'))
            : (q.opts ? ('ABCDEF'[q.answer] + ') ' + (q.opts[q.answer] || '')) : (q.answerText || q.answerRegex || ''));
          return '<li><strong>[' + esc(TYPE_LABELS[q.type] || q.type) + ' · ' + q.points + 'p]</strong> ' + esc(q.prompt) + '<br><span style="color:#059669;font-weight:700">Anahtar: ' + esc(key) + '</span></li>';
        }).join('') + '</ol>';
      box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };

    // YZ Destekli Özgün Soru Taslağı (öğretmen onaylı düzenlenebilir taslak)
    $('aiDraftBtn').onclick = () => {
      const cid = $('exCourse').value;
      const meta = COURSES_META.find(c => c.id === cid) || { title: 'Programlama Temelleri' };
      const kaz = $('exKazanim').value !== 'ALL' ? $('exKazanim').value : (meta.title + ' temel uygulaması');
      $('cqType').value = 'open';
      $('cqKaz').value = kaz;
      $('cqPrompt').value = '[Öğretmen Onaylı Taslak] ' + meta.title + ' kapsamında "' + kaz + '" kazanımını gerçek bir sınıf senaryosuna uygulayan kısa çözümü ve gerekçesini yazınız.';
      $('cqRubric').value = 'Doğru kavram kullanımı (40%), çalışan algoritma/tasarım (40%), açık gerekçelendirme (20%).';
      $('cqMsg').textContent = '🤖 Taslak oluşturuldu. Lütfen öğretmen olarak inceleyip düzenledikten sonra Soru Bankasına ekleyin.';
      $('cqMsg').className = 'feedback show info';
    };

    $('addCustomQBtn').onclick = () => {
      const promptTxt = $('cqPrompt').value.trim();
      if (!promptTxt) { $('cqMsg').textContent = 'Soru metni boş olamaz.'; $('cqMsg').className = 'feedback show bad'; return; }
      const cid = $('exCourse').value === 'ALL' ? 'programlama-temelleri' : $('exCourse').value;
      const meta = COURSES_META.find(c => c.id === cid) || { id: cid, title: 'Özel Ders', grade: 'Özel' };
      const qtype = $('cqType').value;
      const rawOpts = $('cqOpts').value.split('\n').map(x => x.trim()).filter(Boolean);
      const ansRaw = $('cqAnswer').value.trim();
      const unsupportedServerCompiler = ['gen-forms', 'gen-java', 'gen-kotlin', 'gen-php', 'gen-arduino', 'gen-esp'].includes(meta.id);
      const newQ = {
        id: 'cq-' + Date.now(), type: qtype, courseId: meta.id, course: meta.title, grade: meta.grade,
        unit: $('exUnit').value !== 'ALL' ? $('exUnit').value : 'Öğretmen Soru Bankası',
        kazanim: $('cqKaz').value.trim() || 'Özel Kazanım', difficulty: $('cqDiff').value, points: 10,
        prompt: promptTxt, rubric: $('cqRubric').value.trim() || 'Öğretmen rubriği',
        requiresTeacherReview: qtype === 'code_write' && unsupportedServerCompiler
      };
      if (qtype === 'test' || qtype === 'tf' || qtype === 'match') {
        newQ.opts = rawOpts.length >= 2 ? rawOpts : (qtype === 'tf' ? ['Doğru', 'Yanlış'] : ['Seçenek A', 'Seçenek B', 'Seçenek C', 'Seçenek D']);
        newQ.answer = Math.max(0, Math.min(newQ.opts.length - 1, Number(ansRaw) || 0));
      } else if (qtype !== 'open') {
        newQ.answerText = ansRaw || rawOpts[0] || '';
      }
      db.customQuestions.unshift(newQ);
      saveDb();
      refreshBank();
      $('cqPrompt').value = '';
      $('cqMsg').textContent = '✓ Özgün soru bankanıza eklendi! Artık sınav oluşturucuda kullanılabilir.';
      $('cqMsg').className = 'feedback show good';
      autoPickQuestions();
    };

    refreshUnitAndKazanim();
  }

  // ==================== 3. SINIFLAR & KLASİK SORU ONAYI ====================
  function renderClassesAndGrading(el) {
    const pendingSubs = db.submissions.filter(s => s.pendingReview);
    el.innerHTML =
      '<div class="ex-grid-2">' +
        '<section class="panel">' +
          '<h2>Sınıf ve Öğrenci Yönetimi (Asgari Kişisel Veri)</h2>' +
          '<div class="ex-form-group"><label for="newClassName">Yeni Sınıf Adı</label><input id="newClassName" placeholder="Örn. 11-B Mobil Uygulama"></div>' +
          '<button type="button" class="primary sm" id="addClassBtn">＋ Sınıf Ekle</button>' +
          '<div style="display:grid;gap:10px;margin-top:14px">' +
            db.classes.map(c => '<div class="ex-q-card"><strong>' + esc(c.name) + '</strong><small class="muted">' + c.students.length + ' öğrenci kodu: ' + c.students.map(x => esc(x.code)).join(', ') + '</small></div>').join('') +
          '</div>' +
        '</section>' +
        '<section class="panel">' +
          '<h2>Açık Uçlu Soru Rubrik &amp; Öğretmen Onayı</h2>' +
          (pendingSubs.length
            ? pendingSubs.map(sub => {
                const openQs = sub.details.filter(d => d.pending);
                const maxOpenPts = openQs.reduce((s, d) => s + (d.points || 15), 0);
                return '<div class="ex-q-card">' +
                  '<div class="ex-q-head"><strong>' + esc(sub.studentCode) + ' · ' + esc(sub.examCode) + '</strong><span class="ex-q-badge">Otomatik: ' + sub.autoScore + 'p</span></div>' +
                  openQs.map((oq, i) => '<div class="muted" style="font-size:13px"><strong>Yanıt #' + (i + 1) + ' (' + oq.points + 'p):</strong> ' + esc(oq.studentAnswer || '(Boş)') + (oq.rubric ? '<br><small>Rubrik: ' + esc(oq.rubric) + '</small>' : '') + '</div>').join('') +
                  '<div class="tools"><input type="number" min="0" max="' + maxOpenPts + '" value="' + maxOpenPts + '" id="pts-' + esc(sub.id) + '" style="width:90px"><button type="button" class="primary sm" data-approve-sub="' + esc(sub.id) + '">✓ Puanı Onayla</button></div>' +
                '</div>';
              }).join('')
            : '<p class="muted">Öğretmen onayı bekleyen açık uçlu yanıt bulunmuyor.</p>') +
        '</section>' +
      '</div>';

    $('addClassBtn').onclick = () => {
      const nm = $('newClassName').value.trim(); if (!nm) return;
      db.classes.push({ id: 'cls-' + Date.now(), name: nm, students: [{ code: 'OGR-' + Math.floor(300 + Math.random() * 600), alias: 'Öğrenci Kodu' }] });
      saveDb(); render();
    };
    el.querySelectorAll('[data-approve-sub]').forEach(btn => {
      btn.onclick = () => {
        const sub = db.submissions.find(x => x.id === btn.dataset.approveSub); if (!sub) return;
        const pts = Number($('pts-' + sub.id)?.value) || 0;
        sub.teacherScore = pts; sub.totalScore = sub.autoScore + pts; sub.pendingReview = false;
        sub.details.forEach(d => { if (d.pending) { d.earned = pts; d.pending = false; } });
        saveDb(); render();
      };
    });
  }

  // ==================== 4. KAZANIM RAPORLARI & PDF / WORD / EXCEL (ÇOK SAYFALI XML) ====================
  function renderReports(el) {
    const kazAudit = auditKazanimAlignment();
    const kazMap = new Map();
    db.submissions.forEach(s => (s.details || []).forEach(d => {
      if (d.pending) return;
      const k = d.kazanim || 'Genel';
      if (!kazMap.has(k)) kazMap.set(k, { ok: 0, total: 0 });
      kazMap.get(k).total++;
      if (d.ok) kazMap.get(k).ok++;
    }));

    el.innerHTML =
      '<section class="panel" style="margin-bottom:14px">' +
        '<h2>🎯 Soru Havuzu — Kazanım Eşleştirme Denetimi</h2>' +
        '<div class="ex-pool-bar" style="margin-bottom:0">' +
          '<span><strong>Toplam Soru:</strong> ' + kazAudit.total + ' · <strong>Geçerli Kazanım + Ünite Eşleşmesi:</strong> ' + kazAudit.valid + ' / ' + kazAudit.total + ' (%' + Math.round(kazAudit.valid / Math.max(1, kazAudit.total) * 100) + ')</span>' +
          '<span><strong>MEB Kaynaklı:</strong> ' + kazAudit.mebLinked + ' · <strong>Eksik Kazanım:</strong> ' + kazAudit.missingKaz + ' · <strong>Kapsanan Ders:</strong> ' + kazAudit.coursesCovered + '</span>' +
        '</div>' +
      '</section>' +
      '<section class="panel">' +
        '<div class="ex-q-head"><h2>Kazanım Bazlı Sınıf ve Öğrenci Raporları</h2>' +
          '<div class="tools no-print">' +
            '<button type="button" class="primary sm" id="expPdfBtn">📄 PDF Yazdır</button>' +
            '<button type="button" class="secondary sm" id="expWordBtn">📝 Word (.doc) İndir</button>' +
            '<button type="button" class="secondary sm" id="expExcelBtn">📊 Excel (.xls 2 Sayfa) İndir</button>' +
          '</div>' +
        '</div>' +
        (db.submissions.length
          ? '<table class="ex-table" style="margin-top:14px"><thead><tr><th>Öğrenci</th><th>Sınav</th><th>Kitapçık</th><th>Otomatik</th><th>Öğretmen</th><th>Toplam</th><th>Durum</th></tr></thead><tbody>' +
            db.submissions.map(s => '<tr><td>' + esc(s.studentCode) + '</td><td>' + esc(s.examCode) + '</td><td>' + esc(s.booklet) + '</td><td>' + s.autoScore + '</td><td>' + (s.pendingReview ? 'Bekliyor' : s.teacherScore) + '</td><td><strong>' + s.totalScore + '</strong></td><td>' + (s.totalScore >= s.passScore ? '✓ Başarılı' : 'Geliştirilmeli') + '</td></tr>').join('') +
            '</tbody></table>' +
            (kazMap.size
              ? '<h3 style="margin-top:18px">Kazanım Başarı Analizi</h3><table class="ex-table"><thead><tr><th>Kazanım</th><th>Doğru / Toplam</th><th>Başarı %</th></tr></thead><tbody>' +
                [...kazMap.entries()].map(([k, v]) => '<tr><td>' + esc(k) + '</td><td>' + v.ok + ' / ' + v.total + '</td><td><strong>%' + Math.round(v.ok / v.total * 100) + '</strong></td></tr>').join('') +
                '</tbody></table>' : '')
          : '<p class="muted" style="margin-top:12px">Henüz tamamlanmış sınav oturumu yok. <strong>Sınav Kodu ile Giriş</strong> sekmesinden bir sınavı tamamlayarak raporu inceleyebilirsin.</p>') +
      '</section>';

    $('expPdfBtn').onclick = () => window.print();
    $('expWordBtn').onclick = () => {
      const tables = [...el.querySelectorAll('table')].map(t => t.outerHTML).join('<br>');
      const html = '<html><head><meta charset="utf-8"><title>LittleCode Sınav Raporu</title><style>body{font-family:Calibri,sans-serif}table{border-collapse:collapse;width:100%}th,td{border:1px solid #888;padding:6px}</style></head><body><h1>LittleCode Sınav ve Kazanım Raporu</h1>' + (tables || '<p>Kayıt yok.</p>') + '</body></html>';
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([html], { type: 'application/msword;charset=utf-8' })); a.download = 'littlecode-sinav-raporu.doc'; a.click();
    };
    $('expExcelBtn').onclick = () => {
      const xmlEsc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
      const rowXml = cells => '<Row>' + cells.map(c => '<Cell><Data ss:Type="' + (typeof c === 'number' ? 'Number' : 'String') + '">' + xmlEsc(c) + '</Data></Cell>').join('') + '</Row>';
      const s1 = rowXml(['Öğrenci', 'Sınav', 'Kitapçık', 'Otomatik', 'Öğretmen', 'Toplam', 'Durum']) +
        db.submissions.map(s => rowXml([s.studentCode, s.examCode, s.booklet, s.autoScore, s.teacherScore, s.totalScore, s.totalScore >= s.passScore ? 'Başarılı' : 'Geliştirilmeli'])).join('');
      const s2 = rowXml(['Kazanım', 'Doğru', 'Toplam', 'Başarı %']) +
        [...kazMap.entries()].map(([k, v]) => rowXml([k, v.ok, v.total, Math.round(v.ok / v.total * 100)])).join('');
      const xml = '<?xml version="1.0" encoding="UTF-8"?><?mso-application progid="Excel.Sheet"?>' +
        '<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">' +
        '<Worksheet ss:Name="OgrenciSonuclari"><Table>' + s1 + '</Table></Worksheet>' +
        '<Worksheet ss:Name="KazanimAnalizi"><Table>' + s2 + '</Table></Worksheet></Workbook>';
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([xml], { type: 'application/vnd.ms-excel;charset=utf-8' })); a.download = 'littlecode-sinav-raporu.xls'; a.click();
    };
  }

  render();
})();
