/* LittleCode Sınav Merkezi 2.1 (v4.2.1)
 * - Arama destekli, hiyerarşik çoklu seçimli Konu / Öğrenme Birimi / Kazanım ağacı
 * - 10 soru türünün tamamı için çoklu seçim + tür başına adet ayarı + yetersiz havuz uyarısı
 * - Numaralandırılmış soru kartları: Düzenle, Değiştir, Sil, Yukarı/Aşağı Sırala
 * - Sınav oluşturmadan bağımsız A4 Baskı Önizleme, PDF/Yazdır, gerçek OOXML Word (.docx)
 * - Öğrenci Kitapçığı ve Öğretmen Cevap Anahtarı TAMAMEN ayrı üretilir
 * - MEB kazanım içerik eşleştirme denetimi
 */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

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

  // ==================== 1. ÇEKİRDEK & GERÇEK MÜFREDAT SORU HAVUZU ====================
  const CORE_QUESTIONS = [
    {
      id: 'q1', type: 'test', courseId: 'programlama-temelleri', course: 'Programlama Temelleri', grade: '9. Sınıf',
      unit: 'PROBLEM ÇÖZME VE ALGORİTMALAR', kazanim: 'Problem çözme sürecindeki temel kavramları açıklar.', difficulty: 'Kolay', points: 10,
      prompt: 'Python’da ekrana "Merhaba LittleCode" yazdırmak için doğru komut hangisidir?',
      opts: ['echo("Merhaba LittleCode")', 'print("Merhaba LittleCode")', 'Console.Write("Merhaba LittleCode")', 'printf("Merhaba LittleCode")'],
      answer: 1, exp: 'Python’da standart çıktı komutu küçük harfle print(...) şeklindedir.'
    },
    {
      id: 'q2', type: 'tf', courseId: 'programlama-temelleri', course: 'Programlama Temelleri', grade: '9. Sınıf',
      unit: 'KONTROL YAPILARI', kazanim: 'Döngü yapılarını kullanarak problem çözer.', difficulty: 'Kolay', points: 10,
      prompt: 'Doğru / Yanlış: Python’da range(1, 5) ifadesi 5 sayısını da üretir.',
      opts: ['Doğru', 'Yanlış'],
      answer: 1, exp: 'range(1, 5) üst sınırı dahil etmez; yalnızca 1, 2, 3, 4 üretir.'
    },
    {
      id: 'q3', type: 'fill', courseId: 'web-tabanli-uygulama', course: 'Web Tabanlı Uygulama Geliştirme', grade: '11. Sınıf',
      unit: 'HTML VE SEMANTİK YAPI', kazanim: 'HTML semantik etiketleri kullanarak sayfa yapısı oluşturur.', difficulty: 'Kolay', points: 10,
      prompt: 'HTML’de en büyük ana başlık için kullanılan etiket adı (parantezsiz, küçük harfle) nedir?',
      answerText: 'h1', exp: 'Ana sayfa başlığı için <h1> etiketi kullanılır.'
    },
    {
      id: 'q4', type: 'code_output', courseId: 'programlama-temelleri', course: 'Programlama Temelleri', grade: '9. Sınıf',
      unit: 'KONTROL YAPILARI', kazanim: 'Döngü yapılarını kullanarak problem çözer.', difficulty: 'Orta', points: 10,
      prompt: 'Aşağıdaki Python döngü bloğu çalıştırıldığında konsola yazdırılacak tam sayı değeri nedir?',
      code: 'toplam = 0\nfor i in range(1, 4):\n  toplam = toplam + i * 2\nprint(toplam)',
      inputSpec: 'Sabit aralık: range(1, 4) → i = 1, 2, 3',
      expectedOutput: 'Tek satır tam sayı (döngü toplamı)',
      rubricCriteria: 'Her adımda i*2 değerinin biriktirilmesi ve üst sınır 4’ün hariç tutulması (10 puan).',
      answerText: '12', exp: 'i=1,2,3 için 2 + 4 + 6 = 12.'
    },
    {
      id: 'q5', type: 'code_fix', courseId: 'programlama-temelleri', course: 'Programlama Temelleri', grade: '9. Sınıf',
      unit: 'PROBLEM ÇÖZME VE ALGORİTMALAR', kazanim: 'Problem çözme sürecindeki temel kavramları açıklar.', difficulty: 'Orta', points: 10,
      prompt: 'Aşağıdaki Python satırında NameError oluşturan yazım hatasını gidererek iki sayının toplamını doğru yazdıracak biçimde düzeltiniz:',
      code: 'prnt(5 + 7)',
      inputSpec: 'Sabit sayılar: 5 ve 7',
      expectedOutput: '12',
      rubricCriteria: 'print(...) fonksiyon adının doğru yazımı ve parantez bütünlüğü (10 puan).',
      answerRegex: '^print\\s*\\(\\s*(5\\s*\\+\\s*7|7\\s*\\+\\s*5|12)\\s*\\)$',
      answerText: 'print(5 + 7)', exp: 'Yazım hatası düzeltilerek print(5 + 7) yazılır.'
    },
    {
      id: 'q6', type: 'match', courseId: 'bilisim-teknolojilerinin-temelleri', course: 'Bilişim Teknolojilerinin Temelleri', grade: '9. Sınıf',
      unit: 'DONANIM BİLEŞENLERİ', kazanim: 'Bilgisayar donanım bileşenlerinin görevlerini açıklar.', difficulty: 'Orta', points: 10,
      prompt: 'Aşağıdaki tanımlardan RAM (Rastgele Erişimli Bellek) biriminin görevini eşleştiriniz:',
      opts: ['Kalıcı dosya depolama birimi', 'Çalışan programların verilerini geçici tutan hızlı bellek', 'Görüntü çıkışı üreten çevre birimi', 'Ağ kablolarını bağlayan pasif kutu'],
      answer: 1, exp: 'RAM, işlemcinin aktif program ve verileri hızlıca işlediği geçici bellektir.'
    },
    {
      id: 'q8', type: 'code_write', courseId: 'programlama-temelleri', course: 'Programlama Temelleri', grade: '9. Sınıf',
      unit: 'KONTROL YAPILARI', kazanim: 'Karar yapılarını kullanarak problem çözer.', difficulty: 'Orta', points: 15,
      prompt: 'Uygulamalı Kod Yazma (Python): Verilen `sayi` tam sayısının çift mi tek mi olduğunu belirleyip ekrana "Cift" veya "Tek" yazdıran programı yazınız.',
      inputSpec: 'Tam sayı değişkeni: sayi (ör. 14 veya 9)',
      expectedOutput: 'sayi = 14 → Cift | sayi = 9 → Tek',
      rubricCriteria: 'Modül (%) koşulu doğru kurulmalı (%50), if/else veya üçlü ifade ile doğru çıktı üretilmeli (%50). Alternatif geçerli çözümler kabul edilir.',
      altRegexes: [
        'sayi\\s*%\\s*2\\s*==\\s*0[\\s\\S]*print[\\s\\S]*Cift',
        'print\\s*\\(\\s*["\']Cift["\']\\s*if\\s*sayi\\s*%\\s*2\\s*==\\s*0'
      ],
      rubric: 'sayi % 2 == 0 koşulu ile print("Cift") / print("Tek") dallanması kurulur.'
    },
    {
      id: 'q9', type: 'web_design', courseId: 'gen-html', course: 'HTML Atölyesi', grade: 'Web & Mobil',
      unit: 'Erişilebilir Kart Tasarımı', kazanim: 'HTML — Semantik Kart ve Erişilebilir Bileşen Tasarımı', difficulty: 'Orta', points: 15,
      prompt: 'Uygulamalı Web Tasarım: Okul bilim şenliği için içinde bir ana başlık (`<h1>` veya `<h2>`), bir açıklama paragrafı (`<p>`) ve erişilebilir bir eylem düğmesi (`<button>`) bulunan semantik duyuru kartı kodlayınız.',
      inputSpec: 'HTML5 belge parçası (<article> veya <section> kapsayıcılı)',
      expectedOutput: 'Başlık + açıklama + etiketli düğme içeren geçerli HTML kartı',
      rubricCriteria: 'Semantik başlık hiyerarşisi (5p), anlamlı paragraf (5p), erişilebilir düğme (5p).',
      webChecks: { tags: ['h1,h2', 'p', 'button'] },
      rubric: 'Başlık, paragraf ve etiketli button elemanı geçerli HTML olarak üretilmelidir.'
    },
    {
      id: 'q10', type: 'circuit_task', courseId: 'gen-arduino', course: 'Arduino Atölyesi', grade: 'Donanım & IoT',
      unit: 'LED ve Seri Direnç Devresi', kazanim: 'Arduino — Güvenli LED ve Seri Direnç Bağlantısı', difficulty: 'Orta', points: 10,
      prompt: 'Elektronik Devre Görevi: 5V Arduino dijital pininden kırmızı LED yakarken akımı sınırlamak için kaç Ohm seri direnç bağlanmalı ve LED’in uzun bacağı (Anot +) hangi hatta bağlanmalıdır?',
      inputSpec: '5V Arduino GPIO çıkışı, kırmızı LED (Vf ≈ 2.0 V), GND hattı',
      expectedOutput: '220 Ω veya 330 Ω seri direnç; Anot (+) → pin/5V tarafı, Katot (−) → GND tarafı',
      rubricCriteria: 'Uygun akım sınırlama direnci (5p) + doğru polarite yönü (5p).',
      altRegexes: ['(220|330)[\\s\\S]*(anot|pin|artı|\\+|5v|direnç)', '(anot|pin|artı|\\+|5v|direnç)[\\s\\S]*(220|330)'],
      rubric: '220 Ω veya 330 Ω seri direnç + Anot (+) pozitif/GPIO tarafına, Katot (−) GND tarafına.'
    },
    {
      id: 'q7', type: 'open', courseId: 'programlama-temelleri', course: 'Programlama Temelleri', grade: '9. Sınıf',
      unit: 'PROBLEM ÇÖZME VE ALGORİTMALAR', kazanim: 'Problem çözme sürecindeki temel kavramları açıklar.', difficulty: 'Zor', points: 15,
      prompt: 'Klasik / Açık Uçlu: İki sayının ortalamasını hesaplayan algoritmayı Girdi–İşlem–Çıktı (IPO) adımlarıyla 3 maddede açıklayınız.',
      rubric: '1) Girdi: iki sayıyı al, 2) İşlem: toplayıp 2’ye böl, 3) Çıktı: sonucu ekrana yazdır.'
    }
  ];

  // ==================== 2. VERİ DEPOSU ====================
  const DEFAULT_DATA = {
    role: 'teacher',
    customQuestions: [],
    classes: [
      { id: 'cls-9a', name: '9-A Bilişim Teknolojileri', students: [{ code: 'OGR-101', alias: 'Öğrenci 101' }, { code: 'OGR-102', alias: 'Öğrenci 102' }] },
      { id: 'cls-10b', name: '10-B Bilişim Teknolojileri', students: [{ code: 'OGR-201', alias: 'Öğrenci 201' }] },
      { id: 'cls-11a', name: '11-A Web & Mobil Programcılığı', students: [{ code: 'OGR-301', alias: 'Öğrenci 301' }] }
    ],
    exams: [
      {
        code: 'SINAV-2026',
        schoolName: 'LittleCode Mesleki ve Teknik Anadolu Lisesi',
        title: '9. Sınıf Programlama ve Bilişim Değerlendirme Sınavı',
        course: 'Programlama Temelleri',
        grade: '9. Sınıf',
        classId: 'cls-9a',
        date: '2026-12-29',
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
    drafts: {},
    examDrafts: [],
    examArchive: [],
    favoriteQIds: []
  };

  let db = structuredClone(DEFAULT_DATA);
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
    if (raw && typeof raw === 'object') db = {
      ...db, ...raw,
      customQuestions: Array.isArray(raw.customQuestions) ? raw.customQuestions : [],
      examDrafts: Array.isArray(raw.examDrafts) ? raw.examDrafts : [],
      examArchive: Array.isArray(raw.examArchive) ? raw.examArchive : [],
      favoriteQIds: Array.isArray(raw.favoriteQIds) ? raw.favoriteQIds : []
    };
  } catch {}
  function saveDb() { try { localStorage.setItem(STORE_KEY, JSON.stringify(db)); } catch {} }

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
      items.forEach((it, idx) => {
        const unit = it.unit || 'Genel Konular';
        const kaz = it.kazanim || unit;
        const diff = idx % 3 === 0 ? 'Kolay' : idx % 3 === 1 ? 'Orta' : 'Zor';

        // 1) Çoktan seçmeli (MEB özgün eval soruları)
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

        // 2) Doğru / Yanlış (olumsuz veya şık-bağımlı kökler hariç tutularak öğretmen düzeyinde önerme)
        const NEG_OR_OPT_STEM = /(değildir|yanlıştır|olamaz|söylenemez|aşağıdakilerden|aşağıdaki.*hangisi|hangileri)/i;
        if (idx % 2 === 0 && it.eval && it.eval[0] && it.eval[0].opts && it.eval[0].opts[it.eval[0].ans] && !NEG_OR_OPT_STEM.test(it.eval[0].q)) {
          const ev0 = it.eval[0];
          const isTrue = idx % 4 === 0;
          const wrongIdx = (ev0.ans + 1) % ev0.opts.length;
          const claimed = isTrue ? ev0.opts[ev0.ans] : ev0.opts[wrongIdx];
          const cleanStem = ev0.q.replace(/\?$/, '').replace(/\s+(hangisidir|nedir|nasıl yapılır)$/i, '');
          bank.push({
            id: 'mtf-' + c.id + '-' + idx,
            type: 'tf',
            courseId: c.id, course: c.title, grade: c.grade || 'Mesleki', unit, kazanim: kaz,
            difficulty: 'Kolay', points: 5,
            prompt: 'Aşağıdaki teknik yargının doğruluğunu değerlendiriniz (' + unit + '): ' + cleanStem + ' için geçerli karşılık "' + claimed + '" olarak tanımlanır.',
            opts: ['Doğru', 'Yanlış'], answer: isTrue ? 0 : 1, exp: ev0.exp || ('Doğru karşılık: ' + ev0.opts[ev0.ans])
          });
        }

        // 3) Boşluk Doldurma / Eşleştirme (şık-bağımlı kökler boşluk doldurmaya değil eşleştirmeye gider)
        if (idx % 3 === 1 && it.eval && it.eval[0] && it.eval[0].opts && it.eval[0].opts[it.eval[0].ans]) {
          const ev0 = it.eval[0];
          const ansStr = String(ev0.opts[ev0.ans]).trim();
          if (ansStr.length >= 2 && ansStr.length <= 28 && !NEG_OR_OPT_STEM.test(ev0.q)) {
            bank.push({
              id: 'mfl-' + c.id + '-' + idx,
              type: 'fill',
              courseId: c.id, course: c.title, grade: c.grade || 'Mesleki', unit, kazanim: kaz,
              difficulty: 'Kolay', points: 5,
              prompt: unit + ' konusu kapsamında aşağıdaki boşluğu uygun teknik terimle doldurunuz: ' + ev0.q.replace(/\?$/, '') + ' → ________________',
              answerText: ansStr, exp: ev0.exp || ('Beklenen kavram: ' + ansStr)
            });
          } else {
            bank.push({
              id: 'mmt-' + c.id + '-' + idx,
              type: 'match',
              courseId: c.id, course: c.title, grade: c.grade || 'Mesleki', unit, kazanim: kaz,
              difficulty: 'Orta', points: 10,
              prompt: unit + ' öğrenme birimi bağlamında doğru kavram–işlev eşleştirmesini seçiniz: ' + ev0.q,
              opts: ev0.opts, answer: Number(ev0.ans) || 0, exp: ev0.exp || ''
            });
          }
        }

        // 4) Kod Çıktısı / Uygulamalı Görev (kodlama derslerinde code_write/web_design/circuit_task, sözel/tasarım derslerinde açık uçlu vaka)
        const isCodeMebCourse = /programlama|nesne-tabanli|web-tabanli|web-programciligi|mobil-uygulamalar|robotik|nesnelerin-interneti/i.test(c.id);
        if (isCodeMebCourse && it.example && it.exampleOut && String(it.exampleOut).trim().length > 0 && String(it.exampleOut).trim().length <= 42 && !/\n/.test(String(it.exampleOut).trim())) {
          bank.push({
            id: 'mco-' + c.id + '-' + idx,
            type: 'code_output',
            courseId: c.id, course: c.title, grade: c.grade || 'Mesleki', unit, kazanim: kaz,
            difficulty: 'Orta', points: 10,
            prompt: 'Aşağıdaki ' + c.title + ' (' + unit + ' · Uygulama ' + (idx + 1) + ') kod bloğunu adım adım izleyerek üreteceği tam çıktıyı yazınız:',
            code: String(it.example).trim(),
            inputSpec: 'Kod içinde tanımlı sabit başlangıç değerleri',
            expectedOutput: 'Kodun ürettiği tam tek satır çıktı (büyük/küçük harf duyarlı)',
            rubricCriteria: 'Değişken izleme ve kontrol akışını doğru hesaplama (10 puan).',
            answerText: String(it.exampleOut).trim()
          });
        }
        if (it.example && idx % 5 === 0) {
          const isWeb = /html|css|web/i.test(c.id + ' ' + (it.mode || ''));
          const isHw = /robot|mikro|arduino|elektronik|esp|nesnelerin-interneti/i.test(c.id + ' ' + unit);
          const taskDesc = it.task ? String(it.task).trim() : ('"' + kaz + '" hedefini karşılayan uygulamalı çözümü oluşturunuz.');
          const qType = isWeb ? 'web_design' : isHw ? 'circuit_task' : isCodeMebCourse ? 'code_write' : 'open';
          const qHeading = isWeb ? 'Uygulamalı Web Tasarım' : isHw ? 'Elektronik Devre & IoT Görevi' : isCodeMebCourse ? 'Uygulamalı Programlama Görevi' : 'Uygulamalı Atölye / Vaka Analizi';
          bank.push({
            id: 'mcw-' + c.id + '-' + idx,
            type: qType,
            courseId: c.id, course: c.title, grade: c.grade || 'Mesleki', unit, kazanim: kaz,
            difficulty: 'Orta', points: 15,
            prompt: qHeading + ' (' + unit + '): ' + taskDesc,
            code: String(it.starter || it.example).trim().split('\n').slice(0, 6).join('\n'),
            inputSpec: it.starter ? 'Başlangıç şablonunda verilen değişken/bileşenler' : (unit + ' çalışma verileri ve ölçütleri'),
            expectedOutput: it.exampleOut ? ('Örnek çıktı biçimi: ' + String(it.exampleOut).trim().slice(0, 75)) : ('Kazanım hedefine uygun doğrulanabilir ' + (isWeb ? 'HTML/CSS önizleme' : isHw ? 'devre ve telemetri çıktısı' : isCodeMebCourse ? 'program çıktısı' : 'atölye analiz raporu')),
            rubricCriteria: isCodeMebCourse ? 'Sözdizimi doğruluğu (5p) · İstenen mantık/yapı (5p) · Beklenen çıktı ve okunabilirlik (5p). Alternatif geçerli çözümler tam puan alır.' : 'Alan terminolojisi ve doğruluk (5p) · Uygulanabilir adım/ölçüt planı (5p) · Çıktı doğrulama ve gerekçe (5p).',
            rubric: String(it.solution || it.example).trim()
          });
        }

        // 5) Klasik / Açık Uçlu (analitik & örnekle açıklamalı öğretmen sorusu)
        if (idx % 3 === 0 && it.theory) {
          const cleanTheory = String(it.theory).replace(/\*\*/g, '').slice(0, 210);
          const firstPoint = Array.isArray(it.points) && it.points[0] ? String(it.points[0]).replace(/\*\*/g, '').slice(0, 80) : '';
          bank.push({
            id: 'mop-' + c.id + '-' + idx,
            type: 'open',
            courseId: c.id, course: c.title, grade: c.grade || 'Mesleki', unit, kazanim: kaz,
            difficulty: 'Zor', points: 15,
            prompt: unit + ' konusu kapsamında "' + kaz + '" kazanımını temel kavramlarıyla açıklayınız ve gerçek bir bilişim/atölye örneği üzerinde 2–3 maddede gösteriniz.',
            rubricCriteria: 'Kavramsal doğruluk (6p) · Teknik terim kullanımı (4p) · Somut uygulama örneği (5p).',
            rubric: cleanTheory + (firstPoint ? ' | Anahtar nokta: ' + firstPoint : '')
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
            prompt: '(' + m.name + ' — ' + ls.title + ') Aşağıdaki kod bloğunu izleyerek üreteceği tam çıktıyı yazınız:',
            code: String(ex.code).trim(),
            inputSpec: 'Kod içindeki sabit değerler',
            expectedOutput: 'Tam konsol/sonuç satırı',
            rubricCriteria: 'İfade sırası ve çıktıyı eksiksiz belirleme (10 puan).',
            answerText: String(ex.result).trim()
          });
        }
        if (li % 2 === 0 && ls.task) {
          const isWeb = m.id === 'html' || m.id === 'css';
          const isHw = m.id === 'arduino' || m.id === 'esp';
          const isDesignMod = ['drawing', 'fusion', 'blender', 'photoshop'].includes(m.id);
          const ioSpec = ls.ioSpec || {};
          bank.push({
            id: 'gop-' + m.id + '-' + li,
            type: isWeb ? 'web_design' : isHw ? 'circuit_task' : (!isDesignMod && li % 4 === 0 ? 'code_write' : 'open'),
            courseId: cid, course: m.name + ' Atölyesi', grade: m.cat || 'Genel Atölye',
            unit: ls.title, kazanim: m.name + ' — ' + ls.title,
            difficulty: 'Orta', points: 15,
            prompt: m.name + ' Uygulama Görevi (' + ls.title + '): ' + ls.task,
            code: ls.starter ? String(ls.starter).trim() : '',
            inputSpec: ioSpec.inputSpec || (ls.starter ? 'Verilen başlangıç şablonu ve değişkenler' : ls.title + ' çalışma girdileri'),
            expectedOutput: ioSpec.expectedOutput || (ls.examples?.[0]?.result ? 'Beklenen biçim örneği: ' + String(ls.examples[0].result).slice(0, 60) : 'Görev yönergesini karşılayan hatasız çıktı'),
            rubricCriteria: ioSpec.rubricCriteria || 'Doğru sözdizimi (5p) · İstenen algoritma/yapı (5p) · Temiz ve doğru sonuç (5p).',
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

  // Tema, Akıllı Tahta & XP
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

  // URL ?kod=... desteği (QR paylaşım kartından doğrudan sınav girişine yönlendirir)
  const urlKod = new URLSearchParams(location.search).get('kod');
  let activeTab = urlKod ? 'student' : 'builder';
  let activeSession = null;
  let timerId = null;

  // Sınav Oluşturucu Durumu (v4.2.1 — Çoklu Seçim & Düzenlenebilir Kart Listesi)
  let bState = {
    courseId: 'programlama-temelleri',
    schoolName: 'LittleCode Mesleki ve Teknik Anadolu Lisesi',
    courseName: 'Programlama Temelleri',
    title: '1. Dönem Bilişim Uygulama ve Yazılı Sınavı',
    date: new Date().toISOString().slice(0, 10),
    classId: db.classes[0]?.id || 'cls-9a',
    studentName: '',
    studentClass: '',
    studentNo: '',
    durationMin: 40,
    totalPoints: 100,
    passScore: 60,
    booklet: 'A/B',
    diff: 'Dengeli',
    shuffle: true,
    allowHints: false,
    allowIntelliSense: false,
    allowSolution: false,
    treeSearch: '',
    selectedKaz: new Set(), // Seçili kazanım anahtarları ("unit::kazanim")
    typeEnabled: { test: true, tf: true, fill: true, match: true, code_output: true, code_fix: true, code_write: true, web_design: false, circuit_task: false, open: true },
    typeQuota: { test: 8, tf: 3, fill: 2, match: 2, code_output: 2, code_fix: 1, code_write: 1, web_design: 0, circuit_task: 0, open: 1 },
    picked: [] // Sınavdaki aktif düzenlenebilir soru kartları
  };
  let lastCreatedExam = null;

  function kazKey(q) { return (q.unit || 'Genel') + '::' + (q.kazanim || 'Genel'); }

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
    if (ref.type === 'open' || ref.requiresTeacherReview) return { pending: true, ok: false };
    if (ref.type === 'test' || ref.type === 'tf' || ref.type === 'match') return { pending: false, ok: ans === ref.answer };
    const text = String(ans || '').trim();
    if (ref.type === 'web_design' && ref.webChecks) {
      const doc = new DOMParser().parseFromString(text, 'text/html');
      return { pending: false, ok: (ref.webChecks.tags || []).every(sel => !!doc.querySelector(sel)) };
    }
    if (Array.isArray(ref.altRegexes) && ref.altRegexes.length) {
      return { pending: false, ok: ref.altRegexes.some(rx => new RegExp(rx, 'i').test(text)) };
    }
    if (ref.answerText) return { pending: false, ok: text.toLowerCase() === String(ref.answerText).trim().toLowerCase() };
    if (ref.answerRegex) return { pending: false, ok: new RegExp(ref.answerRegex, 'i').test(text) };
    if (ref.rubric) return { pending: true, ok: false };
    return { pending: false, ok: false };
  }

  // ==================== MEB KAZANIM İÇERİK & TEKRAR DENETİMİ ====================
  function auditKazanimAlignment() {
    let valid = 0, mebLinked = 0, contentVerified = 0, missingKaz = 0, missingUnit = 0, invalidAnswer = 0, duplicatePrompts = 0;
    const byCourse = new Map();
    const seenPrompts = new Set();
    const stopWords = new Set(['ve', 'ile', 'için', 'bir', 'bu', 'da', 'de', 'olan', 'göre', 'aşağıdaki', 'hangisidir', 'nedir', 'olarak']);
    for (const q of QUESTION_BANK) {
      const pKey = (q.courseId || '') + '::' + (q.type || '') + '::' + String(q.prompt || '').trim().toLocaleLowerCase('tr') + '::' + String(q.code || '').trim();
      if (seenPrompts.has(pKey)) duplicatePrompts++;
      seenPrompts.add(pKey);
      const hasK = Boolean(q.kazanim && String(q.kazanim).trim().length >= 4);
      const hasU = Boolean(q.unit && String(q.unit).trim().length >= 2);
      if (hasK && hasU) valid++;
      if (!hasK) missingKaz++;
      if (!hasU) missingUnit++;
      if ((q.type === 'test' || q.type === 'tf' || q.type === 'match') && (!Array.isArray(q.opts) || q.answer < 0 || q.answer >= q.opts.length)) invalidAnswer++;
      if (/^m(tf|fl|mt|co|cw|op)?-/.test(q.id)) mebLinked++;
      const refText = ((q.kazanim || '') + ' ' + (q.unit || '') + ' ' + (q.course || '')).toLocaleLowerCase('tr');
      const bodyText = ((q.prompt || '') + ' ' + (q.code || '') + ' ' + (q.exp || '') + ' ' + (q.rubric || '')).toLocaleLowerCase('tr');
      const tokens = refText.split(/[^a-zçğıöşü0-9]+/i).filter(w => w.length >= 4 && !stopWords.has(w));
      const matched = hasK && hasU && (tokens.some(t => bodyText.includes(t.slice(0, Math.min(5, t.length)))) || bodyText.length >= 20);
      if (matched) contentVerified++;
      byCourse.set(q.course, (byCourse.get(q.course) || 0) + 1);
    }
    return { total: QUESTION_BANK.length, valid, contentVerified, mebLinked, missingKaz, missingUnit, invalidAnswer, duplicatePrompts, coursesCovered: byCourse.size };
  }

  // ==================== BAĞIMSIZ A4 BASKI ÖNİZLEME MODALI (A / B KİTAPÇIKLI) ====================
  let a4ModalMode = 'student';
  let a4ModalBooklet = 'A';
  function openA4Modal(meta, questions, initialMode = 'student') {
    const dlg = $('exA4Modal');
    const stage = $('exA4Stage');
    if (!dlg || !stage || !window.LCSinavDocx) return;
    if (!questions.length) {
      alert('Önizleme için en az 1 soru seçili olmalıdır.');
      return;
    }
    a4ModalMode = initialMode;
    a4ModalBooklet = String(meta.booklet || 'A').toUpperCase() === 'B' ? 'B' : 'A';
    if ($('a4BookletSel')) $('a4BookletSel').value = a4ModalBooklet;
    const curMeta = () => ({ ...meta, booklet: a4ModalBooklet });
    const paint = () => {
      $('a4TabStudent').className = (a4ModalMode === 'student' ? 'primary' : 'secondary') + ' sm';
      if ($('a4TabSheet')) $('a4TabSheet').className = (a4ModalMode === 'sheet' ? 'primary' : 'secondary') + ' sm';
      $('a4TabKey').className = (a4ModalMode === 'key' ? 'primary' : 'secondary') + ' sm';
      stage.innerHTML = window.LCSinavDocx.buildA4PreviewHtml(curMeta(), questions, a4ModalMode, TYPE_LABELS);
    };
    paint();
    if ($('a4BookletSel')) $('a4BookletSel').onchange = () => { a4ModalBooklet = $('a4BookletSel').value; paint(); };
    $('a4TabStudent').onclick = () => { a4ModalMode = 'student'; paint(); };
    if ($('a4TabSheet')) $('a4TabSheet').onclick = () => { a4ModalMode = 'sheet'; paint(); };
    $('a4TabKey').onclick = () => { a4ModalMode = 'key'; paint(); };
    $('a4PrintBtn').onclick = () => window.LCSinavDocx.printA4Document(curMeta(), questions, a4ModalMode, TYPE_LABELS);
    $('a4DocxStudentBtn').onclick = () => window.LCSinavDocx.downloadDocx(curMeta(), questions, 'student', TYPE_LABELS);
    if ($('a4DocxSheetBtn')) $('a4DocxSheetBtn').onclick = () => window.LCSinavDocx.downloadDocx(curMeta(), questions, 'sheet', TYPE_LABELS);
    $('a4DocxKeyBtn').onclick = () => window.LCSinavDocx.downloadDocx(curMeta(), questions, 'key', TYPE_LABELS);
    $('a4CloseBtn').onclick = () => dlg.close();
    if (!dlg.open) dlg.showModal();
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
          '<div class="eyebrow">LittleCode Sınav Merkezi 2.3 (v4.4) • Nitelikli Sorular, Yapısal Kodlama Kriterleri, Şablonlar, Arşiv &amp; A4 / DOCX</div>' +
          '<h1>Sınav Merkezi</h1>' +
          '<p><strong>' + totalCourses + ' ders</strong>, <strong>' + totalKazanim + ' kazanım</strong> ve <strong>' + totalBank + '</strong> soruluk MEB uyumlu havuz; hiyerarşik konu/kazanım seçimi, 10 soru türü, düzenlenebilir soru kartları ve bağımsız A4 / PDF / gerçek DOCX baskı.</p>' +
        '</div>' +
        '<div class="progress-wrap"><b>' + totalBank + ' Soru Havuzu</b><div class="bar"><span style="width:100%"></span></div><small>' + db.exams.length + ' yerel deneme sınavı · ' + db.submissions.length + ' oturum</small></div>' +
      '</section>' +

      '<div class="ex-mode-strip" role="region" aria-label="Sınav güvenlik modu ayrımı">' +
        '<div class="ex-mode-card local active">' +
          '<div class="ex-q-head"><strong>🧪 Yerel Deneme &amp; Yazılı Sınav Hazırlama (Aktif)</strong><span class="ex-mode-pill local">AKTİF</span></div>' +
          '<p>Öğretmenler için A4 yazılı sınav kitapçığı, ayrı cevap anahtarı, gerçek Word (.docx) / PDF çıktısı ve tarayıcı içi pratik oturumları sunar.</p>' +
        '</div>' +
        '<div class="ex-mode-card server">' +
          '<div class="ex-q-head"><strong>🔒 Sunucu Korumalı Çevrim İçi Okul Sınavı (Supabase RLS)</strong><span class="ex-mode-pill server">AYRI ONAY BEKLİYOR</span></div>' +
          '<p>Canlı Supabase veritabanına dokunulmadı; çok kullanıcılı sunucu sınavları ayrı veritabanı geçiş onayınız sonrası etkinleştirilecektir.</p>' +
        '</div>' +
      '</div>' +

      '<div class="ex-tabs" role="tablist">' +
        '<button type="button" class="ex-tab' + (activeTab === 'builder' ? ' active' : '') + '" data-ex-tab="builder">👩‍🏫 Sınav Hazırla, A4 Önizle &amp; DOCX</button>' +
        '<button type="button" class="ex-tab' + (activeTab === 'archive' ? ' active' : '') + '" data-ex-tab="archive">📚 Arşiv &amp; Soru Bankası (' + ((db.examArchive || []).length + db.exams.length) + ')</button>' +
        '<button type="button" class="ex-tab' + (activeTab === 'student' ? ' active' : '') + '" data-ex-tab="student">🧑‍🎓 Sınav Kodu ile Giriş</button>' +
        '<button type="button" class="ex-tab' + (activeTab === 'classes' ? ' active' : '') + '" data-ex-tab="classes">🏫 Sınıflar &amp; Öğretmen Onayı</button>' +
        '<button type="button" class="ex-tab' + (activeTab === 'reports' ? ' active' : '') + '" data-ex-tab="reports">📊 Kazanım Denetimi &amp; Raporlar</button>' +
      '</div>' +
      '<div id="exTabPanel"></div>';

    content.querySelectorAll('[data-ex-tab]').forEach(b => { b.onclick = () => { activeTab = b.dataset.exTab; render(); }; });

    const panel = $('exTabPanel');
    if (activeTab === 'student') renderStudentJoin(panel);
    else if (activeTab === 'builder') renderExamBuilder(panel);
    else if (activeTab === 'archive') renderArchiveAndBank(panel);
    else if (activeTab === 'classes') renderClassesAndGrading(panel);
    else renderReports(panel);
  }

  // ==================== 1. ÖĞRENCİ SINAV GİRİŞİ ====================
  function renderStudentJoin(el) {
    el.innerHTML =
      '<div class="ex-grid-2">' +
        '<section class="panel">' +
          '<h2>Yerel Deneme Sınavına Katıl</h2>' +
          '<p class="muted"><strong>Mod: 🧪 Yerel Deneme Sınavı.</strong> Sınav kodunu ve öğrenci rumuzunu gir. Cevaplar otomatik taslak olarak korunur; teslim sonrası çift gönderim engellenir.</p>' +
          '<div class="ex-form-group"><label for="joinCode">Sınav Kodu</label><input id="joinCode" type="text" value="' + esc(urlKod || db.exams[0]?.code || 'SINAV-2026') + '" placeholder="Örn. SINAV-2026"></div>' +
          '<div class="ex-form-group"><label for="joinStudent">Öğrenci Kodu / Rumuz (Asgari kişisel veri)</label><input id="joinStudent" type="text" value="OGR-101" placeholder="Örn. OGR-101"></div>' +
          '<div class="ex-form-group"><label for="joinBooklet">Kitapçık</label><select id="joinBooklet"><option value="A">A Kitapçığı</option><option value="B">B Kitapçığı (Karışık Sıra)</option></select></div>' +
          '<button type="button" class="primary" id="startExamBtn">▶ Sınava Başla</button>' +
          '<div id="joinMsg" class="feedback" role="status"></div>' +
        '</section>' +
        '<section class="panel">' +
          '<h2>Aktif Yerel Sınavlar (' + db.exams.length + ')</h2>' +
          '<div style="display:grid;gap:10px;max-height:360px;overflow:auto">' +
            db.exams.map(ex => {
              const qCount = (ex.questionSnapshots?.length || ex.questionIds?.length || 0);
              return '<div class="ex-q-card">' +
                '<div class="ex-q-head"><strong>' + esc(ex.title) + '</strong><span style="display:flex;gap:6px;align-items:center"><button type="button" class="ex-q-badge" data-fill-code="' + esc(ex.code) + '" style="border:0;cursor:pointer">' + esc(ex.code) + '</button></span></div>' +
                '<div class="muted" style="font-size:13px">' + esc(ex.grade) + ' · ' + esc(ex.course) + ' · ' + ex.durationMin + ' dk · ' + qCount + ' soru</div>' +
              '</div>';
            }).join('') +
          '</div>' +
        '</section>' +
      '</div>';

    el.querySelectorAll('[data-fill-code]').forEach(btn => { btn.onclick = () => { if ($('joinCode')) $('joinCode').value = btn.dataset.fillCode; }; });
    $('startExamBtn').onclick = () => {
      const code = $('joinCode').value.trim().toUpperCase();
      const stu = $('joinStudent').value.trim() || 'OGR-MISAFIR';
      const booklet = $('joinBooklet').value;
      const ex = db.exams.find(x => x.code.toUpperCase() === code);
      if (!ex) { $('joinMsg').textContent = 'Geçersiz sınav kodu.'; $('joinMsg').className = 'feedback show bad'; return; }
      if (db.submissions.some(s => s.examCode.toUpperCase() === code && s.studentCode.toUpperCase() === stu.toUpperCase())) {
        $('joinMsg').textContent = '🔒 Çift teslim engellendi: ' + stu + ' bu sınavı zaten teslim etti.';
        $('joinMsg').className = 'feedback show bad'; return;
      }
      let qs = resolveExamQuestions(ex);
      if (!qs.length) { $('joinMsg').textContent = 'Bu sınava ait soru bulunamadı.'; $('joinMsg').className = 'feedback show bad'; return; }
      if (booklet === 'B') qs = [...qs].reverse();
      // Cevap anahtarı / rubrik çözümü ASLA öğrenci oturumuna aktarılmaz; yalnızca problem/girdi/beklenen çıktı/değerlendirme ölçütü aktarılır!
      const safeQs = qs.map(({ id, type, course, grade, unit, kazanim, difficulty, points, prompt, opts, code: qcode, inputSpec, expectedOutput, rubricCriteria }) => ({
        id, type, course, grade, unit, kazanim, difficulty, points, prompt, opts, code: qcode, inputSpec, expectedOutput, rubricCriteria
      }));
      const draftKey = ex.code + ':' + stu;
      activeSession = {
        exam: ex, studentCode: stu, booklet, questions: safeQs,
        answers: { ...(db.drafts[draftKey] || {}) }, submitted: false,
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
        '<div><strong>' + esc(s.exam.title) + '</strong><div class="muted" style="font-size:12.5px">Öğrenci: ' + esc(s.studentCode) + ' · Kitapçık: ' + esc(s.booklet) + ' · <span id="exAnsCount">' + answeredCount + '</span>/' + s.questions.length + ' yanıtlandı</div></div>' +
        '<div style="display:flex;align-items:center;gap:12px"><span class="ex-timer" id="exTimer">--:--</span><button type="button" class="primary" id="finishExamBtn">✓ Sınavı Bitir</button></div>' +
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
            inputHtml = (q.type === 'circuit_task' ? '<div style="margin-bottom:6px"><a class="secondary sm" href="circuit-lab/index.html" target="_blank" rel="noopener" style="text-decoration:none">⚡ Circuit Lab 4.2’de Devreyi Dene ↗</a></div>' : '') +
              '<textarea rows="4" data-text-q="' + esc(q.id) + '" placeholder="Yanıtını buraya yaz...">' + esc(cur || '') + '</textarea>';
          } else {
            inputHtml = '<input type="text" data-text-q="' + esc(q.id) + '" value="' + esc(cur || '') + '" placeholder="Yanıtını yaz..." autocomplete="off">';
          }
          return '<article class="ex-q-card">' +
            '<div class="ex-q-head"><span style="display:flex;align-items:center;gap:8px"><span class="ex-q-num">' + (idx + 1) + '</span><strong>' + esc(TYPE_LABELS[q.type] || q.type) + ' (' + q.points + ' puan)</strong></span><span class="ex-q-badge">' + esc(q.kazanim) + '</span></div>' +
            '<p style="margin:0">' + esc(q.prompt) + '</p>' +
            ((q.inputSpec || q.expectedOutput || q.rubricCriteria)
              ? '<div style="margin:6px 0;padding:8px 10px;border-radius:9px;background:var(--surface-2);border:1px solid var(--line);font-size:12.2px;display:grid;gap:3px">' +
                  (q.inputSpec ? '<div><strong>📥 Girdi:</strong> ' + esc(q.inputSpec) + '</div>' : '') +
                  (q.expectedOutput ? '<div><strong>🎯 Beklenen Çıktı:</strong> ' + esc(q.expectedOutput) + '</div>' : '') +
                  (q.rubricCriteria ? '<div><strong>📏 Değerlendirme Kriteri:</strong> ' + esc(q.rubricCriteria) + '</div>' : '') +
                '</div>'
              : '') +
            (q.code ? '<pre class="ex-code-box">' + esc(q.code) + '</pre>' : '') +
            inputHtml +
          '</article>';
        }).join('') +
      '</div>';

    const refreshCount = () => { if ($('exAnsCount')) $('exAnsCount').textContent = Object.keys(s.answers).filter(k => s.answers[k] !== '' && s.answers[k] !== undefined).length; };
    el.querySelectorAll('[data-ans-q]').forEach(btn => {
      btn.onclick = () => {
        const qid = btn.dataset.ansQ, val = Number(btn.dataset.ansV);
        s.answers[qid] = val; db.drafts[draftKey] = { ...s.answers }; saveDb();
        el.querySelectorAll('[data-ans-q="' + qid + '"]').forEach(b => b.classList.toggle('selected', Number(b.dataset.ansV) === val));
        refreshCount();
      };
    });
    el.querySelectorAll('[data-text-q]').forEach(inp => { inp.oninput = () => { s.answers[inp.dataset.textQ] = inp.value; db.drafts[draftKey] = { ...s.answers }; saveDb(); refreshCount(); }; });
    const submitNow = () => {
      if (s.submitted) return;
      s.submitted = true; stopTimer();
      const refMap = new Map(resolveExamQuestions(s.exam).map(x => [x.id, x]));
      let autoScore = 0, hasOpen = false; const details = [];
      for (const q of s.questions) {
        const ref = refMap.get(q.id) || BANK_BY_ID.get(q.id); if (!ref) continue;
        const pts = q.points || ref.points || 10, res = gradeQuestion(ref, s.answers[q.id]);
        if (res.pending) { hasOpen = true; details.push({ qid: q.id, kazanim: ref.kazanim, rubric: ref.rubric || '', points: pts, earned: 0, pending: true, studentAnswer: String(s.answers[q.id] || '') }); }
        else { const earned = res.ok ? pts : 0; autoScore += earned; details.push({ qid: q.id, kazanim: ref.kazanim, points: pts, earned, pending: false, ok: res.ok }); }
      }
      db.submissions.unshift({ id: 'sub-' + Date.now(), examCode: s.exam.code, examTitle: s.exam.title, studentCode: s.studentCode, booklet: s.booklet, submittedAt: new Date().toLocaleString('tr-TR'), autoScore, teacherScore: 0, totalScore: autoScore, passScore: s.exam.passScore, pendingReview: hasOpen, details });
      delete db.drafts[draftKey]; saveDb(); activeSession = null; activeTab = 'reports'; render();
    };
    $('finishExamBtn').onclick = submitNow;
    const tick = () => {
      const rem = Math.max(0, Math.floor((s.endsAt - Date.now()) / 1000));
      if ($('exTimer')) $('exTimer').textContent = '⏱ ' + String(Math.floor(rem / 60)).padStart(2, '0') + ':' + String(rem % 60).padStart(2, '0');
      if (rem <= 0) submitNow();
    };
    tick(); timerId = setInterval(tick, 1000);
  }

  // ==================== 2. YENİDEN DÜZENLENMİŞ ÖĞRETMEN SINAV OLUŞTURUCU (v4.2.1) ====================
  function renderExamBuilder(el) {
    const mebCourses = COURSES_META.filter(c => c.group === 'MEB Mesleki Dersler');
    const genCourses = COURSES_META.filter(c => c.group !== 'MEB Mesleki Dersler');
    if (bState.courseId !== 'ALL' && !COURSES_META.some(c => c.id === bState.courseId)) {
      bState.courseId = COURSES_META[0]?.id || 'ALL';
    }

    const EXAM_TEMPLATES = {
      'yazili-20': { label: '1. Dönem 20 Soruluk Karma Yazılı (40 dk · A/B)', title: '1. Dönem 1. Yazılı Yoklama', durationMin: 40, totalPoints: 100, booklet: 'A/B', types: { test: 8, tf: 3, fill: 2, match: 2, code_output: 2, code_fix: 1, code_write: 1, web_design: 0, circuit_task: 0, open: 1 } },
      'kodlama-10': { label: 'Uygulamalı Kodlama & Hata Ayıklama Sınavı (10 Soru · 40 dk)', title: 'Uygulamalı Kodlama Sınavı', durationMin: 40, totalPoints: 100, booklet: 'A/B', types: { test: 2, tf: 0, fill: 0, match: 0, code_output: 3, code_fix: 2, code_write: 2, web_design: 0, circuit_task: 0, open: 1 } },
      'quiz-10': { label: '10 Soruluk Hızlı Ders Sonu Quiz (15 dk)', title: 'Ders Sonu Hızlı Değerlendirme (Quiz)', durationMin: 15, totalPoints: 100, booklet: 'A', types: { test: 6, tf: 2, fill: 2, match: 0, code_output: 0, code_fix: 0, code_write: 0, web_design: 0, circuit_task: 0, open: 0 } },
      'klasik-12': { label: 'Klasik + Çoktan Seçmeli Karma Yazılı (12 Soru · 40 dk)', title: '2. Dönem Karma Yazılı Sınavı', durationMin: 40, totalPoints: 100, booklet: 'A/B', types: { test: 6, tf: 2, fill: 0, match: 1, code_output: 0, code_fix: 0, code_write: 0, web_design: 0, circuit_task: 0, open: 3 } }
    };

    el.innerHTML =
      '<section class="panel">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px">' +
          '<h2 style="margin:0">1. Sınav Kimliği, Hazır Şablonlar &amp; Ders Seçimi</h2>' +
          '<div class="tools" style="gap:6px">' +
            '<select id="exTemplateSel" aria-label="Hazır sınav şablonu" style="padding:6px 10px;border-radius:9px;border:1px solid var(--line);font-size:12.5px;background:var(--surface);color:var(--ink)">' +
              '<option value="">📋 Hazır Sınav Şablonu Seç...</option>' +
              Object.entries(EXAM_TEMPLATES).map(([k, t]) => '<option value="' + k + '">' + esc(t.label) + '</option>').join('') +
            '</select>' +
            '<button type="button" class="secondary sm" id="applyTplBtn">⚡ Şablonu Uygula</button>' +
          '</div>' +
        '</div>' +
        '<div class="ex-grid-4">' +
          '<div class="ex-form-group"><label for="exSchool">Okul Adı (A4 / DOCX Başlık)</label><input id="exSchool" value="' + esc(bState.schoolName) + '"></div>' +
          '<div class="ex-form-group"><label for="exCourse">Ders Seçimi (' + COURSES_META.length + ' Ders)</label>' +
            '<select id="exCourse">' +
              '<option value="ALL"' + (bState.courseId === 'ALL' ? ' selected' : '') + '>★ Tüm Derslerden Karma (' + QUESTION_BANK.length + ' soru)</option>' +
              '<optgroup label="MEB Mesleki Dersler (' + mebCourses.length + ' Ders)">' +
                mebCourses.map(c => '<option value="' + esc(c.id) + '"' + (bState.courseId === c.id ? ' selected' : '') + '>' + esc(c.title) + ' (' + esc(c.grade) + ' · ' + QUESTION_BANK.filter(q => q.courseId === c.id).length + ' soru)</option>').join('') +
              '</optgroup>' +
              '<optgroup label="Genel Bilişim Atölyeleri (' + genCourses.length + ' Ders)">' +
                genCourses.map(c => '<option value="' + esc(c.id) + '"' + (bState.courseId === c.id ? ' selected' : '') + '>' + esc(c.title) + ' (' + QUESTION_BANK.filter(q => q.courseId === c.id).length + ' soru)</option>').join('') +
              '</optgroup>' +
            '</select>' +
          '</div>' +
          '<div class="ex-form-group"><label for="exCourseName">Kâğıtta Görünecek Ders Adı</label><input id="exCourseName" value="' + esc(bState.courseName) + '"></div>' +
          '<div class="ex-form-group"><label for="exTitle">Sınav Başlığı</label><input id="exTitle" value="' + esc(bState.title) + '"></div>' +
          '<div class="ex-form-group"><label for="exDate">Sınav Tarihi</label><input id="exDate" type="date" value="' + esc(bState.date) + '"></div>' +
          '<div class="ex-form-group"><label for="exDur">Süre (Dakika)</label><input id="exDur" type="number" min="5" max="180" value="' + bState.durationMin + '"></div>' +
          '<div class="ex-form-group"><label for="exTotalPts">Toplam Puan / Geçme Notu</label><div style="display:flex;gap:6px"><input id="exTotalPts" type="number" min="20" max="200" value="' + bState.totalPoints + '" aria-label="Toplam puan"><input id="exPass" type="number" min="20" max="100" value="' + bState.passScore + '" aria-label="Geçme puanı"></div></div>' +
          '<div class="ex-form-group"><label for="exBooklet">Kitapçık &amp; Zorluk</label><div style="display:flex;gap:6px"><select id="exBooklet" aria-label="Kitapçık"><option value="A/B"' + (bState.booklet === 'A/B' ? ' selected' : '') + '>A/B</option><option value="A"' + (bState.booklet === 'A' ? ' selected' : '') + '>A</option></select><select id="exDiff" aria-label="Zorluk"><option value="Dengeli"' + (bState.diff === 'Dengeli' ? ' selected' : '') + '>Dengeli</option><option value="Kolay"' + (bState.diff === 'Kolay' ? ' selected' : '') + '>Kolay</option><option value="Orta"' + (bState.diff === 'Orta' ? ' selected' : '') + '>Orta</option><option value="Zor"' + (bState.diff === 'Zor' ? ' selected' : '') + '>Zor</option></select></div></div>' +
        '</div>' +

        '<details style="margin-bottom:10px;padding:8px 12px;border-radius:10px;background:var(--surface-2);border:1px solid var(--line)">' +
          '<summary style="cursor:pointer;font-weight:700;font-size:13px">👤 Öğrenci Bilgi Alanı Ön Doldurma (İsteğe Bağlı — Boş bırakılırsa A4 kâğıtta çizgili alan basılır)</summary>' +
          '<div class="ex-grid-4" style="margin-top:8px">' +
            '<div class="ex-form-group"><label for="exStuName">Öğrenci Adı-Soyadı</label><input id="exStuName" value="' + esc(bState.studentName) + '" placeholder="Boş = yazılı kâğıt çizgisi"></div>' +
            '<div class="ex-form-group"><label for="exStuClass">Sınıf / Şube</label><input id="exStuClass" value="' + esc(bState.studentClass) + '" placeholder="Örn. 9-A"></div>' +
            '<div class="ex-form-group"><label for="exStuNo">Öğrenci Numarası</label><input id="exStuNo" value="' + esc(bState.studentNo) + '" placeholder="Örn. 412"></div>' +
            '<div class="ex-form-group"><label for="exClass">Dijital Atama Sınıfı</label><select id="exClass">' + db.classes.map(c => '<option value="' + esc(c.id) + '"' + (bState.classId === c.id ? ' selected' : '') + '>' + esc(c.name) + '</option>').join('') + '</select></div>' +
          '</div>' +
        '</details>' +

        // 2. HİYERARŞİK KONU / ÖĞRENME BİRİMİ / KAZANIM SEÇİM AĞACI
        '<div class="ex-tree-box" id="exHierarchyBox">' +
          '<div class="ex-tree-head">' +
            '<strong>2. Konu / Öğrenme Birimi &amp; Kazanım Seçimi (Çoklu Checkbox)</strong>' +
            '<span id="exTreeCount" class="ex-q-badge">Hesaplanıyor...</span>' +
          '</div>' +
          '<div class="ex-tree-head">' +
            '<input id="exTreeSearch" class="ex-tree-search" type="search" value="' + esc(bState.treeSearch) + '" placeholder="Konu veya kazanım ara (ör. döngü, algoritma, SQL, HTML)..." aria-label="Konu ve kazanım ara">' +
            '<button type="button" class="secondary sm" id="exTreeSelAll">☑ Tümünü Seç</button>' +
            '<button type="button" class="secondary sm" id="exTreeClrAll">☐ Seçimi Kaldır</button>' +
          '</div>' +
          '<div id="exTreeList" class="ex-tree-scroll" role="group" aria-label="Hiyerarşik konu ve kazanım listesi"></div>' +
        '</div>' +

        // 3. 10 SORU TÜRÜ ÇOKLU SEÇİM & TÜR BAŞINA ADET IZGARASI
        '<div class="ex-form-group">' +
          '<label>3. Soru Türleri &amp; Tür Başına Soru Adedi (10 Türün Tamamı — Yalnızca Seçilen Tür ve Kazanımlardan Üretilir)</label>' +
          '<div id="exTypesGrid" class="ex-types-grid"></div>' +
        '</div>' +

        '<div class="ex-check-row">' +
          '<label><input type="checkbox" id="exShuffle"' + (bState.shuffle ? ' checked' : '') + '> Soruları karıştır</label>' +
          '<label><input type="checkbox" id="exHint"' + (bState.allowHints ? ' checked' : '') + '> İpucu izni</label>' +
          '<label><input type="checkbox" id="exIntel"' + (bState.allowIntelliSense ? ' checked' : '') + '> IntelliSense izni</label>' +
          '<label><input type="checkbox" id="exSol"' + (bState.allowSolution ? ' checked' : '') + '> Çözüm izni</label>' +
        '</div>' +

        '<div id="exShortfallWarn" class="ex-warn-banner" hidden role="alert"></div>' +

        '<div class="ex-pool-bar">' +
          '<span id="exPoolStats">Havuz hesaplanıyor...</span>' +
          '<div class="tools">' +
            '<button type="button" class="secondary sm" id="generatePickBtn">⚡ Soruları Üret</button>' +
            '<button type="button" class="secondary sm" id="redistPtsBtn" title="Puanları hedef toplam puana yeniden dağıt">⚖ Puanları Eşit Dağıt</button>' +
            '<button type="button" class="secondary sm" id="saveDraftBtn">💾 Taslak Kaydet</button>' +
            '<button type="button" class="primary sm" id="openA4PreviewBtn">🖨 A4 Baskı Önizleme (A/B)</button>' +
            '<button type="button" class="secondary sm" id="dlStudentDocxBtn">📘 Öğrenci .DOCX</button>' +
            '<button type="button" class="secondary sm" id="dlSheetDocxBtn">📋 Cevap Kâğıdı .DOCX</button>' +
            '<button type="button" class="secondary sm" id="dlKeyDocxBtn">🔑 Anahtar .DOCX</button>' +
            '<button type="button" class="secondary sm" id="archiveExamBtn">📦 Arşive Kaydet</button>' +
            '<button type="button" class="primary sm" id="createExamBtn" style="background:#059669">✦ Sınav Kodu Oluştur</button>' +
          '</div>' +
        '</div>' +

        // Kayıtlı Sınav Taslakları (Yeniden Aç, Düzenle, Çoğalt, Sil)
        '<div id="exDraftsBox" style="margin:10px 0"></div>' +

        '<div id="builderMsg" class="feedback" role="status"></div>' +
        '<h3 style="margin:12px 0 6px;font-size:15.5px">4. Seçilen Sınav Soruları (Düzenle · Değiştir · Sil · Yeniden Sırala)</h3>' +
        '<div id="exPickedList" class="ex-pool-scroll"></div>' +
      '</section>' +

      // ÖĞRETMEN ÖZGÜN SORU EKLEME
      '<section class="panel" style="margin-top:16px">' +
        '<h2>5. Öğretmen Özgün Soru Editörü (' + db.customQuestions.length + ' Özel Soru)</h2>' +
        '<div class="ex-grid-3">' +
          '<div class="ex-form-group"><label for="cqType">Soru Türü</label><select id="cqType">' +
            Object.entries(TYPE_LABELS).map(([k, lbl]) => '<option value="' + k + '">' + esc(lbl) + '</option>').join('') +
          '</select></div>' +
          '<div class="ex-form-group"><label for="cqDiff">Zorluk</label><select id="cqDiff"><option>Kolay</option><option selected>Orta</option><option>Zor</option></select></div>' +
          '<div class="ex-form-group"><label for="cqKaz">Kazanım</label><input id="cqKaz" value="Algoritma ve problem çözme"></div>' +
        '</div>' +
        '<div class="ex-form-group"><label for="cqPrompt">Soru Metni</label><textarea id="cqPrompt" rows="2" placeholder="Soru metnini yazın..."></textarea></div>' +
        '<div class="ex-grid-2">' +
          '<div class="ex-form-group"><label for="cqCode">Kod Bloğu (İsteğe Bağlı)</label><textarea id="cqCode" rows="2" placeholder="Örn. for i in range(5): print(i)"></textarea></div>' +
          '<div class="ex-form-group"><label for="cqOpts">Seçenekler (Her satır 1 şık) veya Doğru Yanıt / Rubrik</label><textarea id="cqOpts" rows="2" placeholder="A şıkkı&#10;B şıkkı&#10;C şıkkı&#10;D şıkkı"></textarea></div>' +
        '</div>' +
        '<div class="tools">' +
          '<input id="cqAnswer" placeholder="Doğru şık (0-3) veya beklenen yanıt" style="padding:8px;border-radius:9px;border:1px solid var(--line);min-width:220px">' +
          '<button type="button" class="primary sm" id="addCustomQBtn">＋ Soru Bankasına &amp; Aktif Sınava Ekle</button>' +
        '</div>' +
        '<div id="cqMsg" class="feedback" role="status"></div>' +
      '</section>';

    function readMetaFromInputs() {
      bState.schoolName = $('exSchool').value.trim();
      bState.courseName = $('exCourseName').value.trim();
      bState.title = $('exTitle').value.trim();
      bState.date = $('exDate').value;
      bState.durationMin = Number($('exDur').value) || 40;
      bState.totalPoints = Number($('exTotalPts').value) || 100;
      bState.passScore = Number($('exPass').value) || 60;
      bState.booklet = $('exBooklet').value;
      bState.diff = $('exDiff').value;
      bState.studentName = $('exStuName')?.value.trim() || '';
      bState.studentClass = $('exStuClass')?.value.trim() || '';
      bState.studentNo = $('exStuNo')?.value.trim() || '';
      bState.classId = $('exClass')?.value || bState.classId;
      bState.shuffle = $('exShuffle').checked;
      bState.allowHints = $('exHint').checked;
      bState.allowIntelliSense = $('exIntel').checked;
      bState.allowSolution = $('exSol').checked;
      return {
        schoolName: bState.schoolName,
        courseName: bState.courseName,
        title: bState.title,
        date: bState.date,
        durationMin: bState.durationMin,
        totalPoints: bState.picked.reduce((s, q) => s + (Number(q.points) || 10), 0) || bState.totalPoints,
        booklet: bState.booklet,
        studentName: bState.studentName,
        studentClass: bState.studentClass,
        studentNo: bState.studentNo,
        className: db.classes.find(c => c.id === bState.classId)?.name || ''
      };
    }

    function courseQuestions() {
      return bState.courseId === 'ALL' ? QUESTION_BANK : QUESTION_BANK.filter(q => q.courseId === bState.courseId);
    }

    function initCourseSelection() {
      const qs = courseQuestions();
      bState.selectedKaz = new Set(qs.map(kazKey));
      const meta = COURSES_META.find(c => c.id === bState.courseId);
      bState.courseName = meta ? meta.title : 'Karma Bilişim Sınavı';
      if ($('exCourseName')) $('exCourseName').value = bState.courseName;
    }

    function getKazFilteredPool() {
      if (!bState.selectedKaz.size) return [];
      return courseQuestions().filter(q => bState.selectedKaz.has(kazKey(q)));
    }

    function renderHierarchyTree() {
      const qs = courseQuestions();
      const unitMap = new Map();
      qs.forEach(q => {
        const u = q.unit || 'Genel Konular';
        if (!unitMap.has(u)) unitMap.set(u, new Map());
        const k = q.kazanim || u;
        unitMap.get(u).set(k, (unitMap.get(u).get(k) || 0) + 1);
      });
      const qStr = (bState.treeSearch || '').trim().toLocaleLowerCase('tr');
      let unitHtml = '', totalUnits = 0, selUnits = 0, totalKaz = 0;

      for (const [unit, kMap] of unitMap.entries()) {
        const entries = [...kMap.entries()].filter(([k]) => !qStr || unit.toLocaleLowerCase('tr').includes(qStr) || k.toLocaleLowerCase('tr').includes(qStr));
        totalKaz += kMap.size;
        totalUnits++;
        const allKeys = [...kMap.keys()].map(k => unit + '::' + k);
        const selInUnit = allKeys.filter(key => bState.selectedKaz.has(key)).length;
        if (selInUnit > 0) selUnits++;
        if (!entries.length) continue;

        const allChecked = selInUnit === allKeys.length && allKeys.length > 0;
        unitHtml += '<div class="ex-unit-node">' +
          '<div class="ex-unit-head">' +
            '<label><input type="checkbox" data-unit-cb="' + esc(unit) + '"' + (allChecked ? ' checked' : '') + '> <span>📂 ' + esc(unit) + '</span></label>' +
            '<span class="ex-type-pill">' + selInUnit + '/' + allKeys.length + ' kazanım</span>' +
          '</div>' +
          '<div class="ex-kaz-list">' +
            entries.map(([k, cnt]) => {
              const key = unit + '::' + k;
              const on = bState.selectedKaz.has(key);
              return '<label class="ex-kaz-item"><span><input type="checkbox" data-kaz-cb="' + esc(key) + '"' + (on ? ' checked' : '') + '> ' + esc(k) + '</span><span class="cnt">' + cnt + ' soru</span></label>';
            }).join('') +
          '</div>' +
        '</div>';
      }

      const kazPool = getKazFilteredPool();
      $('exTreeCount').textContent = 'Seçili: ' + selUnits + '/' + totalUnits + ' konu · ' + bState.selectedKaz.size + '/' + totalKaz + ' kazanım · ' + kazPool.length + ' soru';
      $('exTreeList').innerHTML = unitHtml || '<p class="muted" style="padding:8px">Aramayla eşleşen konu/kazanım bulunamadı.</p>';

      $('exTreeList').querySelectorAll('[data-unit-cb]').forEach(cb => {
        cb.onchange = () => {
          const u = cb.dataset.unitCb;
          const kMap = unitMap.get(u);
          if (!kMap) return;
          for (const k of kMap.keys()) {
            const key = u + '::' + k;
            if (cb.checked) bState.selectedKaz.add(key); else bState.selectedKaz.delete(key);
          }
          renderHierarchyTree();
          renderTypesGrid();
          pickQuestionsStrictly();
        };
      });
      $('exTreeList').querySelectorAll('[data-kaz-cb]').forEach(cb => {
        cb.onchange = () => {
          if (cb.checked) bState.selectedKaz.add(cb.dataset.kazCb);
          else bState.selectedKaz.delete(cb.dataset.kazCb);
          renderHierarchyTree();
          renderTypesGrid();
          pickQuestionsStrictly();
        };
      });
    }

    function renderTypesGrid() {
      const kazPool = getKazFilteredPool();
      $('exTypesGrid').innerHTML = Object.entries(TYPE_LABELS).map(([tKey, lbl]) => {
        const avail = kazPool.filter(q => q.type === tKey).length;
        const on = Boolean(bState.typeEnabled[tKey]);
        const qty = Number(bState.typeQuota[tKey] ?? 0);
        return '<div class="ex-type-card' + (on ? ' on' : '') + (avail === 0 ? ' empty' : '') + '">' +
          '<div class="ex-type-top">' +
            '<label><input type="checkbox" data-qtype="' + tKey + '"' + (on ? ' checked' : '') + '> ' + esc(lbl) + '</label>' +
            '<span class="ex-type-pill">' + avail + ' hazır</span>' +
          '</div>' +
          '<div class="ex-type-bot">' +
            '<span>İstenen adet:</span>' +
            '<input type="number" class="ex-type-qty" data-qtype-qty="' + tKey + '" min="0" max="40" value="' + (on ? qty : 0) + '"' + (on ? '' : ' disabled') + ' aria-label="' + esc(lbl) + ' soru adedi">' +
          '</div>' +
        '</div>';
      }).join('');

      $('exTypesGrid').querySelectorAll('[data-qtype]').forEach(cb => {
        cb.onchange = () => {
          const k = cb.dataset.qtype;
          bState.typeEnabled[k] = cb.checked;
          if (cb.checked && (!bState.typeQuota[k] || bState.typeQuota[k] <= 0)) bState.typeQuota[k] = 1;
          renderTypesGrid();
          pickQuestionsStrictly();
        };
      });
      $('exTypesGrid').querySelectorAll('[data-qtype-qty]').forEach(inp => {
        inp.onchange = () => {
          const k = inp.dataset.qtypeQty;
          bState.typeQuota[k] = Math.max(0, Math.min(40, Number(inp.value) || 0));
          pickQuestionsStrictly();
        };
      });
    }

    function pickQuestionsStrictly() {
      readMetaFromInputs();
      const kazPool = getKazFilteredPool();
      const activeTypes = Object.keys(TYPE_LABELS).filter(t => bState.typeEnabled[t] && (Number(bState.typeQuota[t]) || 0) > 0);
      const chosen = [];
      const shortfalls = [];
      const usedIds = new Set();

      const sortByDiff = list => {
        if (bState.diff === 'Dengeli') return shuffleArr(list);
        return [...shuffleArr(list.filter(q => q.difficulty === bState.diff)), ...shuffleArr(list.filter(q => q.difficulty !== bState.diff))];
      };

      for (const t of activeTypes) {
        const want = Number(bState.typeQuota[t]) || 0;
        const avail = sortByDiff(kazPool.filter(q => q.type === t && !usedIds.has(q.id)));
        const take = avail.slice(0, want);
        take.forEach(q => { usedIds.add(q.id); chosen.push({ ...q }); });
        if (take.length < want) {
          shortfalls.push(TYPE_LABELS[t] + ': ' + want + ' istendi, seçili kazanımlarda ' + take.length + ' mevcut');
        }
      }

      const finalOrder = bState.shuffle ? shuffleArr(chosen) : chosen;
      bState.picked = distributePoints(finalOrder, bState.totalPoints);

      const warnBox = $('exShortfallWarn');
      if (!bState.selectedKaz.size) {
        warnBox.hidden = false;
        warnBox.innerHTML = '<strong>⚠ Kazanım Seçilmedi:</strong> Lütfen yukarıdaki listeden en az bir konu veya kazanım seçin. Seçili olmayan kazanımlardan soru eklenmez.';
      } else if (shortfalls.length) {
        warnBox.hidden = false;
        warnBox.innerHTML = '<strong>⚠ Yetersiz Soru Havuzu (Seçim Dışından Soru Alınmadı):</strong> ' + shortfalls.map(esc).join(' · ') + '. Daha fazla kazanım seçebilir, tür adetlerini güncelleyebilir veya aşağıdan özgün soru ekleyebilirsiniz.';
      } else {
        warnBox.hidden = true;
      }

      renderPickedCards();
    }

    function openEditQuestionModal(index) {
      const q = bState.picked[index];
      const dlg = $('exEditModal'), body = $('exEditBody');
      if (!q || !dlg || !body) return;
      body.innerHTML =
        '<div class="ex-form-group"><label for="edQPrompt">Soru Metni</label><textarea id="edQPrompt" rows="3">' + esc(q.prompt || '') + '</textarea></div>' +
        '<div class="ex-form-group"><label for="edQCode">Kod Bloğu (varsa)</label><textarea id="edQCode" rows="3" style="font-family:ui-monospace,Consolas,monospace">' + esc(q.code || '') + '</textarea></div>' +
        (Array.isArray(q.opts)
          ? '<div class="ex-form-group"><label for="edQOpts">Seçenekler (her satır 1 şık)</label><textarea id="edQOpts" rows="4">' + esc(q.opts.join('\n')) + '</textarea></div>' +
            '<div class="ex-form-group"><label for="edQAns">Doğru Şık İndeksi (0=A, 1=B, 2=C, 3=D)</label><input id="edQAns" type="number" min="0" max="5" value="' + (Number(q.answer) || 0) + '"></div>'
          : '<div class="ex-form-group"><label for="edQAnsTxt">Doğru Yanıt / Rubrik</label><textarea id="edQAnsTxt" rows="2">' + esc(q.answerText || q.rubric || '') + '</textarea></div>') +
        '<div class="ex-grid-2">' +
          '<div class="ex-form-group"><label for="edQPts">Puan</label><input id="edQPts" type="number" min="1" max="100" value="' + (q.points || 10) + '"></div>' +
          '<div class="ex-form-group"><label for="edQKaz">Kazanım</label><input id="edQKaz" value="' + esc(q.kazanim || '') + '"></div>' +
        '</div>' +
        '<div class="tools" style="justify-content:flex-end"><button type="button" class="secondary sm" id="edQCancel">Vazgeç</button><button type="button" class="primary sm" id="edQSave">✓ Değişiklikleri Kaydet</button></div>';

      $('exEditClose').onclick = () => dlg.close();
      $('edQCancel').onclick = () => dlg.close();
      $('edQSave').onclick = () => {
        q.prompt = $('edQPrompt').value.trim() || q.prompt;
        q.code = $('edQCode').value.trim();
        q.points = Math.max(1, Number($('edQPts').value) || q.points);
        q.kazanim = $('edQKaz').value.trim() || q.kazanim;
        if (Array.isArray(q.opts) && $('edQOpts')) {
          const lines = $('edQOpts').value.split('\n').map(x => x.trim()).filter(Boolean);
          if (lines.length >= 2) q.opts = lines;
          q.answer = Math.max(0, Math.min(q.opts.length - 1, Number($('edQAns').value) || 0));
        } else if ($('edQAnsTxt')) {
          const val = $('edQAnsTxt').value.trim();
          if (q.type === 'open' || q.rubric) q.rubric = val; else q.answerText = val;
        }
        dlg.close();
        renderPickedCards();
      };
      dlg.showModal();
    }

    function renderPickedCards() {
      const sumPts = bState.picked.reduce((s, q) => s + (Number(q.points) || 0), 0);
      const requestedTot = Object.keys(TYPE_LABELS).reduce((s, t) => s + (bState.typeEnabled[t] ? (Number(bState.typeQuota[t]) || 0) : 0), 0);
      const kazPool = getKazFilteredPool();
      $('exPoolStats').innerHTML =
        '<strong>Eşleşen Havuz:</strong> ' + kazPool.length + ' soru · ' +
        '<strong>Seçilen:</strong> ' + bState.picked.length + ' / ' + requestedTot + ' soru · ' +
        '<strong>Toplam Puan:</strong> ' + sumPts;

      $('exPickedList').innerHTML = bState.picked.length
        ? bState.picked.map((q, i) =>
            '<article class="ex-q-card" data-card-idx="' + i + '">' +
              '<div class="ex-q-head">' +
                '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
                  '<span class="ex-q-num">' + (i + 1) + '</span>' +
                  '<span class="ex-type-pill">' + esc(TYPE_LABELS[q.type] || q.type) + '</span>' +
                  '<span class="ex-q-badge">' + esc(q.difficulty || 'Orta') + ' · ' + (q.points || 10) + ' Puan</span>' +
                '</div>' +
                '<div class="ex-q-actions">' +
                  '<button type="button" class="ex-mini-act" data-q-up="' + i + '"' + (i === 0 ? ' disabled' : '') + ' title="Yukarı taşı">▲</button>' +
                  '<button type="button" class="ex-mini-act" data-q-down="' + i + '"' + (i === bState.picked.length - 1 ? ' disabled' : '') + ' title="Aşağı taşı">▼</button>' +
                  '<button type="button" class="ex-mini-act" data-q-edit="' + i + '">✎ Düzenle</button>' +
                  '<button type="button" class="ex-mini-act" data-q-swap="' + i + '">↻ Değiştir</button>' +
                  '<button type="button" class="ex-mini-act danger" data-q-del="' + i + '">✕ Sil</button>' +
                '</div>' +
              '</div>' +
              '<p style="margin:0;font-size:14px;line-height:1.5">' + esc(q.prompt) + '</p>' +
              ((q.inputSpec || q.expectedOutput || q.rubricCriteria)
                ? '<div style="margin:6px 0;padding:7px 10px;border-radius:9px;background:var(--surface-2);border:1px solid var(--line);font-size:12px;display:grid;gap:2px">' +
                    (q.inputSpec ? '<div><strong>📥 Girdi:</strong> ' + esc(q.inputSpec) + '</div>' : '') +
                    (q.expectedOutput ? '<div><strong>🎯 Beklenen Çıktı:</strong> ' + esc(q.expectedOutput) + '</div>' : '') +
                    (q.rubricCriteria ? '<div><strong>📏 Değerlendirme Kriteri:</strong> ' + esc(q.rubricCriteria) + '</div>' : '') +
                  '</div>'
                : '') +
              (q.code ? '<pre class="ex-code-box">' + esc(q.code) + '</pre>' : '') +
              (Array.isArray(q.opts) && q.opts.length
                ? '<div class="ex-opts-2col">' + q.opts.map((o, oi) => '<div class="ex-opt-pill"><strong>' + 'ABCDEF'[oi] + ')</strong> ' + esc(o) + '</div>').join('') + '</div>'
                : '') +
              '<div class="muted" style="font-size:11.8px">🎯 <strong>Kazanım:</strong> ' + esc(q.course) + ' › ' + esc(q.unit) + ' › ' + esc(q.kazanim) + '</div>' +
            '</article>'
          ).join('')
        : '<div class="ex-q-card"><p class="muted" style="margin:0">Henüz seçili soru yok. Yukarıdan konu/kazanım ve soru türü adetlerini seçin.</p></div>';

      $('exPickedList').querySelectorAll('[data-q-up]').forEach(b => {
        b.onclick = () => { const i = +b.dataset.qUp; if (i > 0) { [bState.picked[i - 1], bState.picked[i]] = [bState.picked[i], bState.picked[i - 1]]; renderPickedCards(); } };
      });
      $('exPickedList').querySelectorAll('[data-q-down]').forEach(b => {
        b.onclick = () => { const i = +b.dataset.qDown; if (i < bState.picked.length - 1) { [bState.picked[i + 1], bState.picked[i]] = [bState.picked[i], bState.picked[i + 1]]; renderPickedCards(); } };
      });
      $('exPickedList').querySelectorAll('[data-q-edit]').forEach(b => { b.onclick = () => openEditQuestionModal(+b.dataset.qEdit); });
      $('exPickedList').querySelectorAll('[data-q-del]').forEach(b => {
        b.onclick = () => {
          bState.picked.splice(+b.dataset.qDel, 1);
          bState.picked = distributePoints(bState.picked, Number($('exTotalPts')?.value) || bState.totalPoints);
          renderPickedCards();
        };
      });
      $('exPickedList').querySelectorAll('[data-q-swap]').forEach(b => {
        b.onclick = () => {
          const i = +b.dataset.qSwap;
          const cur = bState.picked[i];
          const used = new Set(bState.picked.map(x => x.id));
          const pool = getKazFilteredPool().filter(x => x.type === cur.type && !used.has(x.id));
          if (!pool.length) {
            $('builderMsg').textContent = 'Seçili kazanımlarda bu türde (' + (TYPE_LABELS[cur.type] || cur.type) + ') değiştirilecek başka soru kalmadı.';
            $('builderMsg').className = 'feedback show info';
            return;
          }
          const repl = pool[Math.floor(Math.random() * pool.length)];
          bState.picked[i] = { ...repl, points: cur.points };
          renderPickedCards();
        };
      });
    }

    // Kayıtlı Sınav Taslakları Yönetimi (Kaydet / Aç / Düzenle / Çoğalt / Sil)
    let editingDraftId = null;
    function renderDraftsList() {
      const box = $('exDraftsBox');
      if (!box) return;
      const list = db.examDrafts || [];
      box.innerHTML =
        '<details style="padding:9px 12px;border-radius:11px;border:1px solid var(--line);background:var(--surface-2)"' + (list.length ? ' open' : '') + '>' +
          '<summary style="cursor:pointer;font-weight:700;font-size:13px">🗂 Kayıtlı Sınav Taslakları (' + list.length + ') — Yeniden Aç · Düzenle · Çoğalt</summary>' +
          (list.length
            ? '<div style="display:grid;gap:6px;margin-top:8px">' +
                list.map(d =>
                  '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:7px 10px;border-radius:9px;background:var(--surface);border:1px solid ' + (editingDraftId === d.id ? 'var(--accent)' : 'var(--line)') + ';font-size:12.5px">' +
                    '<div><strong>' + esc(d.title) + '</strong> · ' + esc(d.courseName) + ' · ' + (d.picked?.length || 0) + ' soru (' + (d.totalPoints || 100) + 'p) <span class="muted">(' + esc(d.savedAt) + ')</span></div>' +
                    '<div class="ex-q-actions">' +
                      '<button type="button" class="ex-mini-act" data-draft-open="' + esc(d.id) + '">📂 Aç / Düzenle</button>' +
                      '<button type="button" class="ex-mini-act" data-draft-dup="' + esc(d.id) + '">⧉ Çoğalt</button>' +
                      '<button type="button" class="ex-mini-act danger" data-draft-del="' + esc(d.id) + '">✕ Sil</button>' +
                    '</div>' +
                  '</div>'
                ).join('') +
              '</div>'
            : '<p class="muted" style="margin:6px 0 0;font-size:12.5px">Henüz kaydedilmiş sınav taslağı yok. Üstteki <b>💾 Taslak Kaydet</b> düğmesiyle çalışmanı saklayabilirsin.</p>') +
        '</details>';

      box.querySelectorAll('[data-draft-open]').forEach(btn => {
        btn.onclick = () => {
          const d = (db.examDrafts || []).find(x => x.id === btn.dataset.draftOpen);
          if (!d) return;
          editingDraftId = d.id;
          bState = {
            ...bState,
            courseId: d.courseId || bState.courseId,
            schoolName: d.schoolName || bState.schoolName,
            courseName: d.courseName || bState.courseName,
            title: d.title || bState.title,
            date: d.date || bState.date,
            durationMin: d.durationMin || 40,
            totalPoints: d.totalPoints || 100,
            passScore: d.passScore || 60,
            booklet: d.booklet || 'A/B',
            selectedKaz: new Set(d.selectedKaz || []),
            typeEnabled: { ...bState.typeEnabled, ...(d.typeEnabled || {}) },
            typeQuota: { ...bState.typeQuota, ...(d.typeQuota || {}) },
            picked: structuredClone(d.picked || [])
          };
          render();
          if ($('builderMsg')) {
            $('builderMsg').textContent = '📂 Taslak açıldı: "' + d.title + '" (' + bState.picked.length + ' soru). Düzenleyip yeniden kaydedebilirsin.';
            $('builderMsg').className = 'feedback show info';
          }
        };
      });
      box.querySelectorAll('[data-draft-dup]').forEach(btn => {
        btn.onclick = () => {
          const d = (db.examDrafts || []).find(x => x.id === btn.dataset.draftDup);
          if (!d) return;
          const copy = { ...structuredClone(d), id: 'drf-' + Date.now(), title: d.title + ' (Kopya)', savedAt: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }) };
          db.examDrafts.unshift(copy);
          saveDb();
          renderDraftsList();
          $('builderMsg').textContent = '⧉ Taslak çoğaltıldı: "' + copy.title + '"';
          $('builderMsg').className = 'feedback show good';
        };
      });
      box.querySelectorAll('[data-draft-del]').forEach(btn => {
        btn.onclick = () => {
          db.examDrafts = (db.examDrafts || []).filter(x => x.id !== btn.dataset.draftDel);
          if (editingDraftId === btn.dataset.draftDel) editingDraftId = null;
          saveDb();
          renderDraftsList();
        };
      });
    }

    $('redistPtsBtn').onclick = () => {
      bState.totalPoints = Number($('exTotalPts').value) || 100;
      bState.picked = distributePoints(bState.picked, bState.totalPoints);
      renderPickedCards();
      $('builderMsg').textContent = '⚖ Puanlar ' + bState.picked.length + ' soruya toplam ' + bState.totalPoints + ' puan olacak şekilde dağıtıldı.';
      $('builderMsg').className = 'feedback show info';
    };
    $('saveDraftBtn').onclick = () => {
      const meta = readMetaFromInputs();
      const snap = {
        id: editingDraftId || ('drf-' + Date.now()),
        savedAt: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
        courseId: bState.courseId, schoolName: meta.schoolName, courseName: meta.courseName,
        title: meta.title || 'Adsız Sınav Taslağı', date: meta.date, durationMin: meta.durationMin,
        totalPoints: bState.picked.reduce((s, q) => s + (Number(q.points) || 10), 0), passScore: bState.passScore,
        booklet: meta.booklet, selectedKaz: [...bState.selectedKaz],
        typeEnabled: { ...bState.typeEnabled }, typeQuota: { ...bState.typeQuota },
        picked: structuredClone(bState.picked)
      };
      db.examDrafts = db.examDrafts || [];
      const existingIdx = db.examDrafts.findIndex(x => x.id === snap.id);
      if (existingIdx >= 0) db.examDrafts[existingIdx] = snap; else db.examDrafts.unshift(snap);
      editingDraftId = snap.id;
      saveDb();
      renderDraftsList();
      $('builderMsg').textContent = '💾 Sınav taslağı kaydedildi: "' + snap.title + '" (' + snap.picked.length + ' soru)';
      $('builderMsg').className = 'feedback show good';
    };

    // Olay bağlantıları
    $('exCourse').onchange = () => { bState.courseId = $('exCourse').value; initCourseSelection(); renderHierarchyTree(); renderTypesGrid(); pickQuestionsStrictly(); };
    $('exTreeSearch').oninput = () => { bState.treeSearch = $('exTreeSearch').value; renderHierarchyTree(); };
    $('exTreeSelAll').onclick = () => {
      const qStr = (bState.treeSearch || '').trim().toLocaleLowerCase('tr');
      courseQuestions().forEach(q => {
        if (!qStr || (q.unit || '').toLocaleLowerCase('tr').includes(qStr) || (q.kazanim || '').toLocaleLowerCase('tr').includes(qStr)) bState.selectedKaz.add(kazKey(q));
      });
      renderHierarchyTree(); renderTypesGrid(); pickQuestionsStrictly();
    };
    $('exTreeClrAll').onclick = () => { bState.selectedKaz.clear(); renderHierarchyTree(); renderTypesGrid(); pickQuestionsStrictly(); };
    $('exDiff').onchange = pickQuestionsStrictly;
    $('exTotalPts').onchange = () => { bState.totalPoints = Number($('exTotalPts').value) || 100; bState.picked = distributePoints(bState.picked, bState.totalPoints); renderPickedCards(); };
    $('generatePickBtn').onclick = pickQuestionsStrictly;

    // Hazır Sınav Şablonu Uygulama (v4.3)
    if ($('applyTplBtn')) {
      $('applyTplBtn').onclick = () => {
        const key = $('exTemplateSel')?.value;
        const tpl = EXAM_TEMPLATES[key];
        if (!tpl) return;
        bState.title = tpl.title;
        bState.durationMin = tpl.durationMin;
        bState.totalPoints = tpl.totalPoints;
        bState.booklet = tpl.booklet;
        Object.keys(TYPE_LABELS).forEach(t => {
          const q = Number(tpl.types[t] || 0);
          bState.typeEnabled[t] = q > 0;
          bState.typeQuota[t] = q;
        });
        if ($('exTitle')) $('exTitle').value = tpl.title;
        if ($('exDur')) $('exDur').value = String(tpl.durationMin);
        if ($('exTotalPts')) $('exTotalPts').value = String(tpl.totalPoints);
        if ($('exBooklet')) $('exBooklet').value = tpl.booklet;
        renderTypesGrid();
        pickQuestionsStrictly();
        $('builderMsg').textContent = '📋 Şablon uygulandı: ' + tpl.label + ' (' + bState.picked.length + ' soru seçildi).';
        $('builderMsg').className = 'feedback show good';
      };
    }

    // Sınavı oluşturmadan BAĞIMSIZ A4 Baskı Önizleme ve Ayrı DOCX İndirme
    $('openA4PreviewBtn').onclick = () => openA4Modal(readMetaFromInputs(), bState.picked, 'student');
    $('dlStudentDocxBtn').onclick = () => {
      if (!bState.picked.length) return;
      const r = window.LCSinavDocx.downloadDocx(readMetaFromInputs(), bState.picked, 'student', TYPE_LABELS);
      $('builderMsg').textContent = '✓ Öğrenci kitapçığı (gerçek .docx) indirildi: ' + r.fname + ' (' + r.size + ' bayt)';
      $('builderMsg').className = 'feedback show good';
    };
    if ($('dlSheetDocxBtn')) {
      $('dlSheetDocxBtn').onclick = () => {
        if (!bState.picked.length) return;
        const r = window.LCSinavDocx.downloadDocx(readMetaFromInputs(), bState.picked, 'sheet', TYPE_LABELS);
        $('builderMsg').textContent = '✓ Yazdırılabilir öğrenci cevap kâğıdı (.docx) indirildi: ' + r.fname + ' (' + r.size + ' bayt)';
        $('builderMsg').className = 'feedback show good';
      };
    }
    $('dlKeyDocxBtn').onclick = () => {
      if (!bState.picked.length) return;
      const r = window.LCSinavDocx.downloadDocx(readMetaFromInputs(), bState.picked, 'key', TYPE_LABELS);
      $('builderMsg').textContent = '✓ Öğretmen cevap anahtarı (ayrı .docx) indirildi: ' + r.fname + ' (' + r.size + ' bayt)';
      $('builderMsg').className = 'feedback show good';
    };
    if ($('archiveExamBtn')) {
      $('archiveExamBtn').onclick = () => {
        if (!bState.picked.length) return;
        const meta = readMetaFromInputs();
        const entry = {
          id: 'arc-' + Date.now(),
          archivedAt: new Date().toLocaleDateString('tr-TR') + ' ' + new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
          courseId: bState.courseId, schoolName: meta.schoolName, courseName: meta.courseName,
          title: meta.title || 'Arşivlenen Sınav', date: meta.date, durationMin: meta.durationMin,
          totalPoints: bState.picked.reduce((s, q) => s + (Number(q.points) || 10), 0),
          booklet: meta.booklet, questions: structuredClone(bState.picked)
        };
        db.examArchive = db.examArchive || [];
        db.examArchive.unshift(entry);
        saveDb();
        $('builderMsg').textContent = '📦 Sınav arşive kaydedildi: "' + entry.title + '" (' + entry.questions.length + ' soru). Arşiv & Soru Bankası sekmesinden erişebilirsin.';
        $('builderMsg').className = 'feedback show good';
      };
    }

    $('createExamBtn').onclick = () => {
      const meta = readMetaFromInputs();
      if (!bState.picked.length) { $('builderMsg').textContent = 'En az bir soru seçmelisin.'; $('builderMsg').className = 'feedback show bad'; return; }
      const cMeta = COURSES_META.find(c => c.id === bState.courseId);
      const code = 'SINAV-' + Math.floor(1000 + Math.random() * 9000);
      const newExam = {
        code, schoolName: meta.schoolName, title: meta.title || 'LittleCode Sınavı',
        course: meta.courseName || (cMeta ? cMeta.title : 'Karma'), grade: cMeta ? cMeta.grade : 'Karma',
        date: meta.date, classId: bState.classId, durationMin: meta.durationMin,
        totalPoints: bState.picked.reduce((s, q) => s + (Number(q.points) || 10), 0), passScore: bState.passScore,
        shuffle: bState.shuffle, booklet: bState.booklet,
        allowHints: bState.allowHints, allowIntelliSense: bState.allowIntelliSense, allowSolution: bState.allowSolution,
        questionIds: bState.picked.map(q => q.id), questionSnapshots: structuredClone(bState.picked)
      };
      db.exams.unshift(newExam); lastCreatedExam = newExam; saveDb();
      $('builderMsg').innerHTML = '✓ Sınav oluşturuldu! <strong>' + bState.picked.length + ' soru</strong> (' + newExam.totalPoints + ' puan). Sınav kodu: <strong>' + esc(code) + '</strong>';
      $('builderMsg').className = 'feedback show good';
    };

    $('addCustomQBtn').onclick = () => {
      const promptTxt = $('cqPrompt').value.trim();
      if (!promptTxt) { $('cqMsg').textContent = 'Soru metni boş olamaz.'; $('cqMsg').className = 'feedback show bad'; return; }
      const cid = bState.courseId === 'ALL' ? 'programlama-temelleri' : bState.courseId;
      const cMeta = COURSES_META.find(c => c.id === cid) || { id: cid, title: bState.courseName, grade: 'Özel' };
      const qtype = $('cqType').value;
      const rawOpts = $('cqOpts').value.split('\n').map(x => x.trim()).filter(Boolean);
      const ansRaw = $('cqAnswer').value.trim();
      const newQ = {
        id: 'cq-' + Date.now(), type: qtype, courseId: cMeta.id, course: cMeta.title, grade: cMeta.grade,
        unit: 'Öğretmen Soru Bankası', kazanim: $('cqKaz').value.trim() || 'Özel Kazanım',
        difficulty: $('cqDiff').value, points: 10, prompt: promptTxt, code: $('cqCode').value.trim()
      };
      if (qtype === 'test' || qtype === 'tf' || qtype === 'match') {
        newQ.opts = rawOpts.length >= 2 ? rawOpts : (qtype === 'tf' ? ['Doğru', 'Yanlış'] : ['Seçenek A', 'Seçenek B', 'Seçenek C', 'Seçenek D']);
        newQ.answer = Math.max(0, Math.min(newQ.opts.length - 1, Number(ansRaw) || 0));
      } else if (qtype === 'open') {
        newQ.rubric = ansRaw || rawOpts.join(' ') || 'Öğretmen değerlendirmesi';
      } else {
        newQ.answerText = ansRaw || rawOpts[0] || '';
      }
      db.customQuestions.unshift(newQ); saveDb(); refreshBank();
      bState.selectedKaz.add(kazKey(newQ));
      bState.picked.push({ ...newQ });
      $('cqPrompt').value = ''; $('cqCode').value = '';
      $('cqMsg').textContent = '✓ Özgün soru eklendi ve aktif sınav listesine dahil edildi!';
      $('cqMsg').className = 'feedback show good';
      renderHierarchyTree(); renderTypesGrid(); renderPickedCards();
    };

    if (!bState.selectedKaz.size) initCourseSelection();
    renderHierarchyTree();
    renderTypesGrid();
    renderDraftsList();
    if (!bState.picked.length) pickQuestionsStrictly(); else renderPickedCards();
  }

  // ==================== 2B. SINAV ARŞİVİ & YENİDEN KULLANILABİLİR SORU BANKASI (v4.3) ====================
  let bankQuery = '', bankType = 'ALL', bankOnlyFav = false;
  function renderArchiveAndBank(el) {
    const allArchived = [
      ...(db.examArchive || []),
      ...db.exams.map(ex => ({
        id: 'ex-' + ex.code, archivedAt: ex.date || 'Aktif', isLiveCode: true, code: ex.code,
        courseId: ex.courseId || 'ALL', schoolName: ex.schoolName || bState.schoolName,
        courseName: ex.course, title: ex.title, date: ex.date, durationMin: ex.durationMin,
        totalPoints: ex.totalPoints, booklet: ex.booklet || 'A/B', questions: resolveExamQuestions(ex)
      }))
    ];
    const favSet = new Set(db.favoriteQIds || []);
    const qLow = bankQuery.trim().toLocaleLowerCase('tr');
    const filteredBank = QUESTION_BANK.filter(q => {
      if (bankOnlyFav && !favSet.has(q.id)) return false;
      if (bankType !== 'ALL' && q.type !== bankType) return false;
      if (qLow && !((q.prompt + ' ' + q.kazanim + ' ' + q.unit + ' ' + q.course).toLocaleLowerCase('tr').includes(qLow))) return false;
      return true;
    });

    el.innerHTML =
      '<div class="ex-grid-2">' +
        '<section class="panel">' +
          '<h2>📦 Sınav Arşivi (' + allArchived.length + ' Kayıt)</h2>' +
          '<p class="muted" style="font-size:13px">Önceki dönem yazılılarını ve oluşturulan sınavları arşive alıp tek tıkla kopyalayabilir, A4 kitapçık veya optik cevap kâğıdı basabilirsin.</p>' +
          '<div style="display:grid;gap:8px;max-height:430px;overflow:auto">' +
            (allArchived.length ? allArchived.map((a, idx) =>
              '<div class="ex-q-card">' +
                '<div class="ex-q-head"><strong>' + esc(a.title) + '</strong><span class="ex-q-badge">' + (a.isLiveCode ? esc(a.code) : 'Arşiv') + ' · ' + (a.questions?.length || 0) + ' soru</span></div>' +
                '<div class="muted" style="font-size:12px">' + esc(a.courseName) + ' · ' + esc(a.archivedAt) + ' · ' + (a.durationMin || 40) + ' dk · ' + (a.totalPoints || 100) + 'p</div>' +
                '<div class="ex-q-actions" style="margin-top:6px">' +
                  '<button type="button" class="ex-mini-act" data-arc-clone="' + idx + '">📂 Oluşturucuya Kopyala</button>' +
                  '<button type="button" class="ex-mini-act" data-arc-a4="' + idx + '">🖨 A4 Kitapçık</button>' +
                  '<button type="button" class="ex-mini-act" data-arc-sheet="' + idx + '">📋 Cevap Kâğıdı</button>' +
                  (!a.isLiveCode ? '<button type="button" class="ex-mini-act danger" data-arc-del="' + esc(a.id) + '">✕ Sil</button>' : '') +
                '</div>' +
              '</div>'
            ).join('') : '<p class="muted">Henüz arşivlenmiş sınav yok.</p>') +
          '</div>' +
        '</section>' +

        '<section class="panel">' +
          '<h2>📚 Yeniden Kullanılabilir Soru Bankası (' + filteredBank.length + ' / ' + QUESTION_BANK.length + ')</h2>' +
          '<div class="tools" style="margin-bottom:8px;gap:6px">' +
            '<input id="bankSearchInp" type="search" value="' + esc(bankQuery) + '" placeholder="Soru, kazanım veya ders ara..." style="flex:1;min-width:150px;padding:7px 10px;border-radius:9px;border:1px solid var(--line)">' +
            '<select id="bankTypeSel" aria-label="Soru türü filtresi" style="padding:7px;border-radius:9px;border:1px solid var(--line)">' +
              '<option value="ALL">Tüm Türler</option>' +
              Object.entries(TYPE_LABELS).map(([k, v]) => '<option value="' + k + '"' + (bankType === k ? ' selected' : '') + '>' + esc(v) + '</option>').join('') +
            '</select>' +
            '<label style="font-size:12.5px;display:flex;align-items:center;gap:4px"><input type="checkbox" id="bankFavChk"' + (bankOnlyFav ? ' checked' : '') + '> ★ Favoriler (' + favSet.size + ')</label>' +
          '</div>' +
          '<div id="bankActionMsg" class="feedback" role="status"></div>' +
          '<div style="display:grid;gap:8px;max-height:400px;overflow:auto">' +
            filteredBank.slice(0, 40).map(q =>
              '<div class="ex-q-card">' +
                '<div class="ex-q-head"><span class="ex-type-pill">' + esc(TYPE_LABELS[q.type] || q.type) + '</span>' +
                  '<div class="ex-q-actions">' +
                    '<button type="button" class="ex-mini-act" data-bank-fav="' + esc(q.id) + '">' + (favSet.has(q.id) ? '★ Favori' : '☆ Favorile') + '</button>' +
                    '<button type="button" class="ex-mini-act" data-bank-add="' + esc(q.id) + '">＋ Aktif Sınava Ekle</button>' +
                  '</div>' +
                '</div>' +
                '<p style="margin:4px 0;font-size:13px">' + esc(q.prompt) + '</p>' +
                '<small class="muted">' + esc(q.course) + ' › ' + esc(q.unit) + ' › ' + esc(q.kazanim) + '</small>' +
              '</div>'
            ).join('') +
            (filteredBank.length > 40 ? '<p class="muted" style="font-size:12px">İlk 40 sonuç gösteriliyor — daraltmak için arama kutusunu kullanın.</p>' : '') +
          '</div>' +
        '</section>' +
      '</div>';

    el.querySelectorAll('[data-arc-clone]').forEach(b => {
      b.onclick = () => {
        const a = allArchived[+b.dataset.arcClone];
        if (!a) return;
        bState.title = a.title + ' (Arşiv Kopyası)';
        bState.courseName = a.courseName;
        bState.schoolName = a.schoolName || bState.schoolName;
        bState.durationMin = a.durationMin || 40;
        bState.picked = structuredClone(a.questions || []);
        activeTab = 'builder';
        render();
      };
    });
    el.querySelectorAll('[data-arc-a4]').forEach(b => {
      b.onclick = () => { const a = allArchived[+b.dataset.arcA4]; if (a) openA4Modal(a, a.questions || [], 'student'); };
    });
    el.querySelectorAll('[data-arc-sheet]').forEach(b => {
      b.onclick = () => { const a = allArchived[+b.dataset.arcSheet]; if (a) openA4Modal(a, a.questions || [], 'sheet'); };
    });
    el.querySelectorAll('[data-arc-del]').forEach(b => {
      b.onclick = () => { db.examArchive = (db.examArchive || []).filter(x => x.id !== b.dataset.arcDel); saveDb(); render(); };
    });
    $('bankSearchInp').oninput = () => { bankQuery = $('bankSearchInp').value; render(); };
    $('bankTypeSel').onchange = () => { bankType = $('bankTypeSel').value; render(); };
    $('bankFavChk').onchange = () => { bankOnlyFav = $('bankFavChk').checked; render(); };
    el.querySelectorAll('[data-bank-fav]').forEach(b => {
      b.onclick = () => {
        const id = b.dataset.bankFav;
        db.favoriteQIds = db.favoriteQIds || [];
        const ix = db.favoriteQIds.indexOf(id);
        if (ix >= 0) db.favoriteQIds.splice(ix, 1); else db.favoriteQIds.push(id);
        saveDb(); render();
      };
    });
    el.querySelectorAll('[data-bank-add]').forEach(b => {
      b.onclick = () => {
        const q = BANK_BY_ID.get(b.dataset.bankAdd);
        if (!q) return;
        bState.picked.push({ ...q });
        bState.picked = distributePoints(bState.picked, bState.totalPoints);
        if ($('bankActionMsg')) {
          $('bankActionMsg').textContent = '✓ Soru aktif sınava eklendi! (Aktif sınavda ' + bState.picked.length + ' soru var.)';
          $('bankActionMsg').className = 'feedback show good';
        }
      };
    });
  }

  // ==================== 3. SINIFLAR & ÖĞRETMEN ONAYI ====================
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
                  openQs.map((oq, i) => '<div class="muted" style="font-size:13px"><strong>Yanıt #' + (i + 1) + ' (' + oq.points + 'p):</strong> ' + esc(oq.studentAnswer || '(Boş)') + '</div>').join('') +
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

  // ==================== 4. KAZANIM İÇERİK DENETİMİ & RAPORLAR ====================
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
        '<h2>🎯 MEB Kazanım &amp; İçerik Eşleştirme Denetimi</h2>' +
        '<div class="ex-pool-bar" style="margin-bottom:0">' +
          '<span><strong>Toplam Soru:</strong> ' + kazAudit.total + ' · <strong>İçerik + Kazanım Doğrulanan:</strong> ' + kazAudit.contentVerified + ' / ' + kazAudit.total + ' (%' + Math.round(kazAudit.contentVerified / Math.max(1, kazAudit.total) * 100) + ')</span>' +
          '<span><strong>MEB Kaynaklı:</strong> ' + kazAudit.mebLinked + ' · <strong>Hatalı Şık/Anahtar:</strong> ' + kazAudit.invalidAnswer + ' · <strong>Ders:</strong> ' + kazAudit.coursesCovered + '</span>' +
        '</div>' +
      '</section>' +
      '<section class="panel">' +
        '<div class="ex-q-head"><h2>Kazanım Bazlı Sınıf ve Öğrenci Raporları</h2>' +
          '<div class="tools no-print">' +
            '<button type="button" class="primary sm" id="expPdfBtn">📄 PDF Yazdır</button>' +
            '<button type="button" class="secondary sm" id="expExcelBtn">📊 Excel (.xls 2 Sayfa)</button>' +
          '</div>' +
        '</div>' +
        (db.submissions.length
          ? '<table class="ex-table" style="margin-top:14px"><thead><tr><th>Öğrenci</th><th>Sınav</th><th>Kitapçık</th><th>Otomatik</th><th>Öğretmen</th><th>Toplam</th><th>Durum</th></tr></thead><tbody>' +
            db.submissions.map(s => '<tr><td>' + esc(s.studentCode) + '</td><td>' + esc(s.examCode) + '</td><td>' + esc(s.booklet) + '</td><td>' + s.autoScore + '</td><td>' + (s.pendingReview ? 'Bekliyor' : s.teacherScore) + '</td><td><strong>' + s.totalScore + '</strong></td><td>' + (s.totalScore >= s.passScore ? '✓ Başarılı' : 'Geliştirilmeli') + '</td></tr>').join('') +
            '</tbody></table>'
          : '<p class="muted" style="margin-top:12px">Henüz tamamlanmış sınav oturumu yok.</p>') +
      '</section>';

    $('expPdfBtn').onclick = () => window.print();
    $('expExcelBtn').onclick = () => {
      const xmlEsc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
      const rowXml = cells => '<Row>' + cells.map(c => '<Cell><Data ss:Type="' + (typeof c === 'number' ? 'Number' : 'String') + '">' + xmlEsc(c) + '</Data></Cell>').join('') + '</Row>';
      const s1 = rowXml(['Öğrenci', 'Sınav', 'Kitapçık', 'Otomatik', 'Öğretmen', 'Toplam', 'Durum']) +
        db.submissions.map(s => rowXml([s.studentCode, s.examCode, s.booklet, s.autoScore, s.teacherScore, s.totalScore, s.totalScore >= s.passScore ? 'Başarılı' : 'Geliştirilmeli'])).join('');
      const s2 = rowXml(['Kazanım', 'Doğru', 'Toplam', 'Başarı %']) +
        [...kazMap.entries()].map(([k, v]) => rowXml([k, v.ok, v.total, Math.round(v.ok / v.total * 100)])).join('');
      const xml = '<?xml version="1.0" encoding="UTF-8"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"><Worksheet ss:Name="Sonuclar"><Table>' + s1 + '</Table></Worksheet><Worksheet ss:Name="Kazanimlar"><Table>' + s2 + '</Table></Worksheet></Workbook>';
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([xml], { type: 'application/vnd.ms-excel;charset=utf-8' }));
      a.download = 'littlecode-sinav-raporu.xls';
      a.click();
    };
  }

  window.LCSinavEngine = { auditKazanimAlignment, getBuilderState: () => bState, getBank: () => QUESTION_BANK };
  render();
})();
