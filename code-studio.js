/* LittleCode Code Studio v3.1 — Gerçek Pyodide WASM + Eğitim Motoru, Çok Dosyalı & Akıllı Görevli Stüdyo */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ==================== KALICI DEPOLAMA (v4.2.1 — MERKEZİ activeLanguage & DİL BAZLI TASLAKLAR) ====================
  const STORE_KEY = 'littlecode-studio-v3';
  const MAIN_KEY = 'littlecode-v2';
  let langSessionSeq = 0;
  let st = {
    projectName: 'Hesap Makinesi Projesi',
    lang: 'python',
    activeLanguage: 'python',
    pyEngine: 'pyodide', // 'pyodide' (Gerçek CPython WASM) | 'edu' (Hızlı Çevrimdışı Eğitim Yorumlayıcısı)
    mode: 'free',
    activeFile: 'main.py',
    files: {
      'main.py': '# LittleCode Code Studio — Python\nsayi1 = 24\nsayi2 = 8\n\nsonuc = sayi1 + sayi2\nprint("Toplam:", sonuc)\n'
    },
    langDrafts: {}, // { [lang]: { projectName, activeFile, files } }
    savedProjects: {},
    history: [],
    mastery: {}, // { topic: { pass: 0, fail: 0 } }
    errorLog: {}, // { syntax, name_err, zero_div, type_err, loop_logic, cond_logic, sql_where }
    activity: {}, // { 'YYYY-MM-DD': { runs: 0, passed: 0 } }
    completedTasks: {}, // v4.6: { [taskId]: { solvedAt, lang, level } }
    adaptiveStreak: 0, // + ardışık başarı -> zorlaştır, - ardışık hata -> destekleyici görev
    fontSize: 15
  };
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
    if (raw && typeof raw === 'object') {
      st = {
        ...st,
        ...raw,
        langDrafts: (raw.langDrafts && typeof raw.langDrafts === 'object') ? raw.langDrafts : {},
        completedTasks: (raw.completedTasks && typeof raw.completedTasks === 'object') ? raw.completedTasks : {}
      };
      st.activeLanguage = st.activeLanguage || st.lang || 'python';
      st.lang = st.activeLanguage;
    }
  } catch {}
  let activeBannerRefresh = null;
  function isTaskCompleted(taskId) {
    return Boolean(taskId && st.completedTasks && st.completedTasks[taskId]);
  }
  function getCompletionKind(taskId) {
    if (!taskId || !st.completedTasks || !st.completedTasks[taskId]) return null;
    const rec = st.completedTasks[taskId];
    if (rec.verificationKind === 'engine' || rec.verificationKind === 'simulator') return rec.verificationKind;
    const t = TASKS.find(x => x.id === taskId);
    const isSim = Boolean(t?.simulatorOnly || LANG_CONFIG[t?.lang || rec.lang]?.isSimulator);
    return isSim ? 'simulator' : 'engine';
  }
  function markTaskCompleted(task) {
    if (!task || !task.id) return;
    st.completedTasks = st.completedTasks || {};
    const isSim = Boolean(task.simulatorOnly || LANG_CONFIG[task.lang]?.isSimulator);
    st.completedTasks[task.id] = {
      solvedAt: todayKey(),
      lang: task.lang || st.activeLanguage,
      level: task.level || 'Başlangıç',
      verificationKind: isSim ? 'simulator' : 'engine'
    };
    saveStore();
    if (typeof activeBannerRefresh === 'function') {
      try { activeBannerRefresh(); } catch {}
    }
  }

  // Her dilin desteklediği çalışma modları ve yürütme meta verileri (Tek Doğru Kaynak)
  const LANG_CONFIG = {
    python: {
      name: 'Python', defaultFile: 'main.py', isSimulator: false,
      badge: '🐍 Gerçek Python (Pyodide WASM / Eğitim)',
      outTab: '▶ Terminal / Çıktı',
      modes: ['free', 'smart', 'bug', 'fill', 'predict', 'project', 'exam', 'algo']
    },
    html: {
      name: 'HTML / CSS / JS', defaultFile: 'index.html', isSimulator: false,
      badge: '🌐 Canlı Sandbox Önizleme (CSP Korumalı)',
      outTab: '🌐 Canlı Önizleme',
      modes: ['free', 'smart', 'visual', 'bug', 'fill', 'project', 'exam']
    },
    js: {
      name: 'JavaScript', defaultFile: 'app.js', isSimulator: false,
      badge: '⚡ İzole JavaScript Web Worker',
      outTab: '▶ Konsol Çıktısı',
      modes: ['free', 'smart', 'bug', 'fill', 'predict', 'project', 'exam', 'algo']
    },
    sql: {
      name: 'SQL', defaultFile: 'sorgu.sql', isSimulator: false,
      badge: '🗄 İzole Tarayıcı İçi SQL Motoru',
      outTab: '🗄 Tablo Sonuçları',
      modes: ['free', 'smart', 'bug', 'fill', 'project', 'exam']
    },
    board: {
      name: 'Arduino / ESP32', defaultFile: 'sketch.ino', isSimulator: true,
      badge: '🔌 Eğitim Motoru (Gerçek Donanım Derleyicisi Değil)',
      outTab: '🔌 Seri Monitör (Eğitim)',
      modes: ['free', 'smart', 'bug', 'fill', 'project']
    },
    forms: {
      name: 'C#', defaultFile: 'Program.cs', isSimulator: true,
      badge: '⚙ C# Eğitim Simülatörü (Sunucu derleyicisi değil)',
      outTab: '⚙ Simülatör Çıktısı',
      modes: ['free', 'smart', 'bug', 'fill', 'predict', 'project', 'algo']
    },
    java: {
      name: 'Java', defaultFile: 'Main.java', isSimulator: true,
      badge: '☕ Java Eğitim Simülatörü (Sunucu derleyicisi değil)',
      outTab: '☕ Simülatör Çıktısı',
      modes: ['free', 'smart', 'bug', 'fill', 'predict', 'project', 'algo']
    },
    kotlin: {
      name: 'Kotlin', defaultFile: 'Main.kt', isSimulator: true,
      badge: '🟣 Kotlin Eğitim Simülatörü (Sunucu derleyicisi değil)',
      outTab: '🟣 Simülatör Çıktısı',
      modes: ['free', 'smart', 'bug', 'fill', 'predict', 'project', 'algo']
    },
    php: {
      name: 'PHP', defaultFile: 'index.php', isSimulator: true,
      badge: '🐘 PHP Eğitim Simülatörü (Sunucu derleyicisi değil)',
      outTab: '🐘 Simülatör Çıktısı',
      modes: ['free', 'smart', 'bug', 'fill', 'predict', 'project', 'algo']
    }
  };
  const MODE_REASONS = {
    visual: 'Görselden Kodlama yalnızca HTML / CSS / JS dilinde desteklenir.',
    predict: 'Kod Çıktısı tahmini bu dilde devre dışıdır; Akıllı Görev veya Hata Avı seçebilirsin.',
    algo: 'Algoritma Lab yalnızca programlama dillerinde (Python, JS, C#, Java, Kotlin, PHP) aktiftir.',
    exam: 'Sınav modu gerçek yürütme motoru bulunan dillerde aktiftir.'
  };
  function saveStore() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch {}
    if ($('csSaveStatus')) $('csSaveStatus').textContent = '● Kaydedildi (' + new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }) + ')';
  }
  function addMainXp(delta) {
    try {
      const m = JSON.parse(localStorage.getItem(MAIN_KEY) || '{}') || {};
      m.studioXp = (m.studioXp || 0) + delta;
      localStorage.setItem(MAIN_KEY, JSON.stringify(m));
      syncHeaderXp();
    } catch {}
  }
  function syncHeaderXp() {
    try {
      const m = JSON.parse(localStorage.getItem(MAIN_KEY) || '{}') || {};
      const done = Object.values(m.done || {}).filter(Boolean).length;
      const q = Object.values(m.quiz || {}).filter(Boolean).length;
      const total = done * 25 + q * 10 + (m.studioXp || 0);
      if ($('csXp')) $('csXp').textContent = total;
    } catch {}
  }
  const todayKey = () => new Date().toISOString().slice(0, 10);
  function trackActivity(passed) {
    const d = todayKey();
    if (!st.activity[d]) st.activity[d] = { runs: 0, passed: 0 };
    st.activity[d].runs++;
    if (passed) st.activity[d].passed++;
    saveStore();
  }
  function recordMastery(topic, ok) {
    if (!topic) return;
    if (!st.mastery[topic]) st.mastery[topic] = { pass: 0, fail: 0 };
    if (ok) st.mastery[topic].pass++; else st.mastery[topic].fail++;
    saveStore();
  }
  function recordErrorCategory(errMsg, topicHint = '') {
    st.errorLog = st.errorLog || {};
    const m = String(errMsg || '');
    let cat = 'syntax';
    if (/ZeroDivisionError/i.test(m)) cat = 'zero_div';
    else if (/NameError/i.test(m)) cat = 'name_err';
    else if (/TypeError|ValueError/i.test(m)) cat = 'type_err';
    else if (/IndentationError|SyntaxError/i.test(m)) cat = 'syntax';
    else if (/Döngü/i.test(topicHint)) cat = 'loop_logic';
    else if (/Koşul/i.test(topicHint)) cat = 'cond_logic';
    else if (/SQL/i.test(topicHint) || /SELECT|WHERE/i.test(m)) cat = 'sql_where';
    st.errorLog[cat] = (st.errorLog[cat] || 0) + 1;
    saveStore();
  }

  const REMEDIAL_TASKS = {
    syntax: {
      id: 'rem-syntax', lang: 'python', level: 'Başlangıç', mode: 'smart', topic: 'Sözdizimi & Girinti',
      title: 'Kişisel Alıştırma: Sözdizimi ve İki Nokta (:) Düzeltme',
      desc: 'Sık karşılaştığın sözdizimi/girinti hatalarını pekiştirmek için: girilen tam sayı 10’dan büyükse "Buyuk", değilse "Kucuk" yazdıran temiz Python kodunu yaz.',
      starter: 'n = int(input())\n# if ve else satırlarının sonuna : koymayı ve girintiyi unutma\n',
      solution: 'n = int(input())\nif n > 10:\n    print("Buyuk")\nelse:\n    print("Kucuk")\n',
      hints: ['Koşul satırları iki nokta (:) ile biter ve alt blok girintilenir.', 'if n > 10: ve else: bloklarını 4 boşluk içeriden yaz.', 'if n > 10:\n    print("Buyuk")\nelse:\n    print("Kucuk")'],
      tests: [{ name: 'Görünür test (15)', stdin: '15', expected: 'Buyuk', hidden: false }, { name: 'Gizli test (7)', stdin: '7', expected: 'Kucuk', hidden: true }]
    },
    zero_div: {
      id: 'rem-zdiv', lang: 'python', level: 'Orta', mode: 'smart', topic: 'Sıfıra Bölme Koruması',
      title: 'Kişisel Alıştırma: Güvenli Bölme (ZeroDivisionError)',
      desc: 'Son çalıştırmalarda sıfıra bölme hatası tespit edildi. İki tam sayı (a, b) al; b == 0 ise "Hata", değilse a // b sonucunu yazdır.',
      starter: 'a = int(input())\nb = int(input())\n# b == 0 durumunu koru\n',
      solution: 'a = int(input())\nb = int(input())\nif b == 0:\n    print("Hata")\nelse:\n    print(a // b)\n',
      hints: ['Bölme yapmadan önce bölenin 0 olup olmadığını kontrol et.', 'if b == 0: print("Hata") else: print(a // b) yapısını kur.', 'Alternatif olarak try/except ZeroDivisionError da kullanabilirsin.'],
      tests: [{ name: 'Normal bölme (20, 4)', stdin: '20\n4', expected: '5', hidden: false }, { name: 'Sıfır koruması (20, 0)', stdin: '20\n0', expected: 'Hata', hidden: true }]
    },
    name_err: {
      id: 'rem-name', lang: 'python', level: 'Başlangıç', mode: 'smart', topic: 'Değişken Tanımlama',
      title: 'Kişisel Alıştırma: Değişken Kapsamı ve Adlandırma',
      desc: 'Tanımsız değişken (NameError) hatalarını gidermek için: girdi olarak alınan iki sayının toplamını `toplam` değişkeninde saklayıp yazdır.',
      starter: 'x = int(input())\ny = int(input())\n# Önce toplam değişkenini tanımla, sonra yazdır\n',
      solution: 'x = int(input())\ny = int(input())\ntoplam = x + y\nprint(toplam)\n',
      hints: ['Bir değişkeni print() içinde kullanmadan önce mutlaka = ile tanımla.', 'Türkçe karakter ve büyük/küçük harf tutarlılığına dikkat et (toplam != Toplam).', 'toplam = x + y\nprint(toplam)'],
      tests: [{ name: 'Test (6 ve 9)', stdin: '6\n9', expected: '15', hidden: false }, { name: 'Gizli test (100 ve 25)', stdin: '100\n25', expected: '125', hidden: true }]
    },
    type_err: {
      id: 'rem-type', lang: 'python', level: 'Orta', mode: 'smart', topic: 'Tip Dönüşümü',
      title: 'Kişisel Alıştırma: Güvenli Metin-Sayı Dönüşümü',
      desc: 'Tip dönüşümü (TypeError/ValueError) alıştırması: girilen sayının 3 katını "Sonuc: X" biçiminde yazdır.',
      starter: 's = int(input())\n# Sayıyı metinle birleştirirken str() veya f-string kullan\n',
      solution: 's = int(input())\nprint(f"Sonuc: {s * 3}")\n',
      hints: ['Python’da str + int doğrudan toplanamaz; str(...) veya f"..." kullan.', 'f"Sonuc: {s * 3}" veya print("Sonuc:", s * 3) ikisi de çalışır.', 'print(f"Sonuc: {s * 3}")'],
      tests: [{ name: 'Test (7 -> Sonuc: 21)', stdin: '7', expected: 'Sonuc: 21', hidden: false }, { name: 'Gizli test (12 -> Sonuc: 36)', stdin: '12', expected: 'Sonuc: 36', hidden: true }]
    },
    loop_logic: {
      id: 'rem-loop', lang: 'python', level: 'Orta', mode: 'smart', topic: 'Döngü Sınırları',
      title: 'Kişisel Alıştırma: range() Üst Sınır ve Biriktirme',
      desc: 'Döngü mantığını güçlendirmek için: 1’den N’ye (N dahil) tüm tek sayıların toplamını yazdır.',
      starter: 'n = int(input())\nt = 0\n# 1..n arasındaki tek sayıları topla\n',
      solution: 'n = int(input())\nt = 0\nfor i in range(1, n + 1, 2):\n    t += i\nprint(t)\n',
      hints: ['range() üst sınırı dahil etmediği için n + 1 yaz.', 'Adımı 2 vererek (range(1, n + 1, 2)) veya i % 2 == 1 ile tekleri seç.', 'for i in range(1, n + 1, 2):\n    t += i\nprint(t)'],
      tests: [{ name: 'N=5 (1+3+5=9)', stdin: '5', expected: '9', hidden: false }, { name: 'Gizli test N=9 (25)', stdin: '9', expected: '25', hidden: true }]
    }
  };

  // ==================== TEMA & AKILLI TAHTA ====================
  function getTheme() {
    try {
      const m = JSON.parse(localStorage.getItem(MAIN_KEY) || '{}') || {};
      if (m.theme === 'dark' || m.theme === 'light') return m.theme;
    } catch {}
    return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function applyTheme(t) {
    document.documentElement.dataset.theme = t;
    if ($('csThemeBtn')) {
      $('csThemeBtn').textContent = t === 'dark' ? '☀' : '☾';
      $('csThemeBtn').setAttribute('aria-pressed', String(t === 'dark'));
    }
  }
  applyTheme(getTheme());
  $('csThemeBtn').onclick = () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    try {
      const m = JSON.parse(localStorage.getItem(MAIN_KEY) || '{}') || {};
      m.theme = next;
      localStorage.setItem(MAIN_KEY, JSON.stringify(m));
    } catch {}
    applyTheme(next);
  };
  let boardOn = false;
  $('csBoardBtn').onclick = () => {
    boardOn = !boardOn;
    document.body.classList.toggle('board-active', boardOn);
    st.fontSize = boardOn ? 20 : 15;
    applyFontSize();
  };

  // ==================== CODE STUDIO 3.3: DİLE ÖZEL HAZIR ÖRNEKLER & MİNİ KONU ÖZETLERİ ====================
  const LANG_EXAMPLES = {
    python: [
      { id: 'py-ex-1', title: 'Not Ortalaması & Harf Notu', file: 'main.py', code: '# Python Koşul & Ortalama Örneği\nnotlar = [84, 92, 76, 88]\nort = sum(notlar) / len(notlar)\nif ort >= 85:\n    derece = "Pekiyi"\nelif ort >= 70:\n    derece = "İyi"\nelse:\n    derece = "Geliştirilmeli"\nprint(f"Ortalama: {ort:.1f} → {derece}")\n' },
      { id: 'py-ex-2', title: 'Çarpım Tablosu (İç İçe Döngü)', file: 'main.py', code: '# 1-5 arası çarpım tablosu\nfor i in range(1, 6):\n    satir = [f"{i}x{j}={i*j}" for j in range(1, 6)]\n    print(" | ".join(satir))\n' },
      { id: 'py-ex-3', title: 'Sözlük ile Envanter Hesabı', file: 'main.py', code: '# Sözlük (dict) ve Fonksiyon Örneği\ndepo = {"Arduino": 12, "LED": 45, "Direnç": 120}\ndef toplam_parca(d):\n    return sum(d.values())\nfor ad, adet in depo.items():\n    print(f"- {ad}: {adet} adet")\nprint("Toplam bileşen:", toplam_parca(depo))\n' }
    ],
    html: [
      { id: 'ht-ex-1', title: 'Duyarlı 3 Kartlı Okul Duyuru Panosu', file: 'index.html', code: '<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><style>body{font-family:system-ui;padding:16px;background:#f8fafc}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px}.card{background:#fff;padding:14px;border-radius:12px;border:1px solid #cbd5e1;box-shadow:0 2px 6px rgba(0,0,0,.05)}h3{margin:0 0 6px;color:#4f46e5}</style></head><body><h2>📢 Bilişim Panosu</h2><div class="grid"><article class="card"><h3>🤖 Robotik</h3><p>Salı 15:00 Atölye-2</p></article><article class="card"><h3>🐍 Python</h3><p>Çarşamba Algoritma Kulübü</p></article><article class="card"><h3>🌐 Web</h3><p>Cuma Proje Sunumu</p></article></div></body></html>' },
      { id: 'ht-ex-2', title: 'Erişilebilir Öğrenci Kayıt Formu', file: 'index.html', code: '<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><style>body{font-family:system-ui;padding:16px}form{max-width:340px;display:grid;gap:10px;padding:16px;border:1px solid #cbd5e1;border-radius:12px}label{font-weight:700;font-size:13px}input,select,button{padding:8px;border-radius:8px;border:1px solid #94a3b8}button{background:#4f46e5;color:#fff;border:0;font-weight:700;cursor:pointer}</style></head><body><form onsubmit="event.preventDefault();document.getElementById(\'sonuc\').textContent=\'✓ Kayıt alındı: \'+ad.value"><h3>Kulüp Başvuru Formu</h3><label for="ad">Ad Soyad</label><input id="ad" required placeholder="Ada Yılmaz"><label for="alan">Kulüp</label><select id="alan"><option>Yazılım</option><option>Robotik</option></select><button type="submit">Başvur</button><output id="sonuc"></output></form></body></html>' },
      { id: 'ht-ex-3', title: 'Canlı Sayaç (HTML + JS)', file: 'index.html', code: '<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><style>body{font-family:system-ui;display:grid;place-items:center;min-height:180px}.box{text-align:center;padding:20px;border-radius:14px;background:#eef2ff}b{font-size:32px;display:block;margin:8px 0}button{padding:8px 14px;border-radius:8px;border:0;background:#4f46e5;color:#fff;font-weight:700;margin:0 4px;cursor:pointer}</style></head><body><div class="box"><h3>Etkileşimli Sayaç</h3><b id="n">0</b><button onclick="deg(-1)">−1</button><button onclick="deg(1)">+1</button></div><script>let s=0;function deg(d){s+=d;document.getElementById("n").textContent=s;}</script></body></html>' }
    ],
    js: [
      { id: 'js-ex-1', title: 'Dizi Filtreleme (filter & map)', file: 'app.js', code: 'const puanlar = [45, 72, 91, 58, 84, 39];\nconst gecenler = puanlar.filter(p => p >= 50);\nconst ort = gecenler.reduce((a, b) => a + b, 0) / gecenler.length;\nconsole.log("Geçenler:", gecenler.join(", "));\nconsole.log("Geçenlerin ortalaması:", ort.toFixed(1));\n' },
      { id: 'js-ex-2', title: 'Nesne Listesi Sıralama', file: 'app.js', code: 'const takim = [\n  { ad: "Ada", xp: 420 },\n  { ad: "Kerem", xp: 510 },\n  { ad: "Elif", xp: 390 }\n];\ntakim.sort((a, b) => b.xp - a.xp);\ntakim.forEach((o, i) => console.log(`${i + 1}. ${o.ad} (${o.xp} XP)`));\n' },
      { id: 'js-ex-3', title: 'Asal Sayı Bulucu Fonksiyon', file: 'app.js', code: 'function asalMi(n) {\n  if (n < 2) return false;\n  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;\n  return true;\n}\nconst asallar = [];\nfor (let k = 2; k <= 30; k++) if (asalMi(k)) asallar.push(k);\nconsole.log("2-30 arası asallar:", asallar.join(", "));\n' }
    ],
    sql: [
      { id: 'sql-ex-1', title: 'Başarılı Öğrencileri Sırala (WHERE + ORDER BY)', file: 'sorgu.sql', code: '-- Notu 80 ve üzeri öğrencileri yüksekten düşüğe listele\nSELECT ad, sinif, notu\nFROM ogrenciler\nWHERE notu >= 80\nORDER BY notu DESC;\n' },
      { id: 'sql-ex-2', title: 'Sınıf Bazlı Ortalama (GROUP BY)', file: 'sorgu.sql', code: '-- Her sınıfın öğrenci sayısı ve not ortalaması\nSELECT sinif, COUNT(*) AS kisi, AVG(notu) AS ortalama\nFROM ogrenciler\nGROUP BY sinif;\n' },
      { id: 'sql-ex-3', title: 'Yeni Kayıt Ekle ve Listele (INSERT + SELECT)', file: 'sorgu.sql', code: 'INSERT INTO ogrenciler (id, ad, sinif, notu, kulup) VALUES (7, \'Ege\', \'9A\', 95, \'Robotik\');\nSELECT ad, sinif, notu, kulup FROM ogrenciler WHERE sinif = \'9A\' ORDER BY notu DESC;\n' }
    ],
    board: [
      { id: 'ino-ex-1', title: 'D13 LED Yak-Söndür (Blink)', file: 'sketch.ino', code: '// Arduino UNO Dahili LED Blink\nvoid setup() {\n  pinMode(13, OUTPUT);\n  Serial.begin(9600);\n}\nvoid loop() {\n  digitalWrite(13, HIGH);\n  Serial.println("LED ACIK");\n  delay(500);\n  digitalWrite(13, LOW);\n  Serial.println("LED KAPALI");\n  delay(500);\n}\n' },
      { id: 'ino-ex-2', title: 'Sıcaklık Eşik Uyarısı (Serial)', file: 'sketch.ino', code: 'const int LED_PIN = 8;\nvoid setup() {\n  pinMode(LED_PIN, OUTPUT);\n  Serial.begin(9600);\n}\nvoid loop() {\n  int sensor = analogRead(A0);\n  if (sensor > 600) {\n    digitalWrite(LED_PIN, HIGH);\n    Serial.println("UYARI: Yuksek deger!");\n  } else {\n    digitalWrite(LED_PIN, LOW);\n    Serial.println("Normal");\n  }\n  delay(400);\n}\n' },
      { id: 'ino-ex-3', title: 'PWM Parlaklık Artırma (analogWrite)', file: 'sketch.ino', code: 'void setup() {\n  pinMode(9, OUTPUT);\n  Serial.begin(9600);\n}\nvoid loop() {\n  for (int p = 0; p <= 255; p += 51) {\n    analogWrite(9, p);\n    Serial.println(p);\n    delay(200);\n  }\n}\n' }
    ],
    forms: [
      { id: 'cs-ex-1', title: 'C# Sınıf & Metot (Öğrenci Notu)', file: 'Program.cs', code: 'using System;\nclass Program {\n  static void Main() {\n    int notu = 85;\n    string durum = notu >= 50 ? "Geçti" : "Kaldı";\n    Console.WriteLine("Not: " + notu + " -> " + durum);\n  }\n}\n' },
      { id: 'cs-ex-2', title: 'C# For Döngüsü ile Toplam', file: 'Program.cs', code: 'using System;\nclass Program {\n  static void Main() {\n    int toplam = 0;\n    for (int i = 1; i <= 10; i++) toplam += i;\n    Console.WriteLine("1-10 Toplamı: " + toplam);\n  }\n}\n' }
    ],
    java: [
      { id: 'jv-ex-1', title: 'Java Metot & Koşul Örneği', file: 'Main.java', code: 'public class Main {\n  public static void main(String[] args) {\n    int puan = 90;\n    System.out.println("Durum: " + (puan >= 50 ? "Başarılı" : "Tekrar"));\n  }\n}\n' },
      { id: 'jv-ex-2', title: 'Java Dizi Ortalaması', file: 'Main.java', code: 'public class Main {\n  public static void main(String[] args) {\n    int[] notlar = {80, 90, 85};\n    int t = 0;\n    for (int n : notlar) t += n;\n    System.out.println("Ortalama: " + (t / notlar.length));\n  }\n}\n' }
    ],
    kotlin: [
      { id: 'kt-ex-1', title: 'Kotlin when Koşul İfadesi', file: 'Main.kt', code: 'fun main() {\n  val puan = 88\n  val notHarfi = when {\n    puan >= 85 -> "AA"\n    puan >= 70 -> "BB"\n    else -> "CC"\n  }\n  println("Harf Notu: $notHarfi")\n}\n' },
      { id: 'kt-ex-2', title: 'Kotlin Liste Filtreleme', file: 'Main.kt', code: 'fun main() {\n  val sayilar = listOf(12, 5, 24, 9, 30)\n  val buyuk = sayilar.filter { it >= 10 }\n  println("10+ Sayılar: $buyuk")\n}\n' }
    ],
    php: [
      { id: 'php-ex-1', title: 'PHP Dizi & Foreach Döngüsü', file: 'index.php', code: '<?php\n$dersler = ["Python", "SQL", "HTML"];\nforeach ($dersler as $d) {\n  echo "Ders: $d\\n";\n}\n?>\n' },
      { id: 'php-ex-2', title: 'PHP KDV Hesaplama Fonksiyonu', file: 'index.php', code: '<?php\nfunction kdvliFiyat($fiyat) {\n  return $fiyat * 1.20;\n}\necho "Toplam: " . kdvliFiyat(250) . " TL";\n?>\n' }
    ]
  };

  const MINI_TOPICS = {
    python: { title: '🐍 Python Mini Konu Özeti', bullets: ['<b>Değişken & Girdi:</b> <code>ad = input()</code>, tam sayı için <code>int(input())</code>.', '<b>Koşul & Döngü:</b> Blok sonuna <code>:</code> koy ve 4 boşluk girintile (<code>if x >= 50:</code>, <code>for i in range(1, n+1):</code>).', '<b>Sık Hata:</b> <code>range(1, 5)</code> 5’i dahil etmez; metin + sayı birleştirmede <code>f"{x}"</code> kullan.'] },
    html: { title: '🌐 HTML / CSS / JS Mini Konu Özeti', bullets: ['<b>Semantik İskelet:</b> <code>&lt;header&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;article&gt;</code>, <code>&lt;footer&gt;</code>.', '<b>Duyarlı Düzen:</b> <code>display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));</code>.', '<b>Erişilebilirlik:</b> Her <code>&lt;img&gt;</code> için <code>alt</code>, her form girdisi için <code>&lt;label for="..."&gt;</code> yaz.'] },
    js: { title: '⚡ JavaScript Mini Konu Özeti', bullets: ['<b>Tanımlama:</b> Değişmeyenler için <code>const</code>, değişenler için <code>let</code> kullan.', '<b>Dizi Metotları:</b> <code>.filter()</code> seçer, <code>.map()</code> dönüştürür, <code>.reduce()</code> toplar.', '<b>Sık Hata:</b> Eşitlikte tip güvenli <code>===</code> kullan; konsol çıktısı için <code>console.log(...)</code>.'] },
    sql: { title: '🗄 SQL Mini Konu Özeti & Motor Sınırları', bullets: ['<b>Desteklenen Sorgular:</b> <code>SELECT</code>, <code>FROM</code>, <code>WHERE</code> (<code>= != &lt;&gt; &gt; &lt; &gt;= &lt;= LIKE AND OR</code>), <code>GROUP BY</code>, <code>COUNT/AVG/SUM/MIN/MAX</code>, <code>AS</code>, <code>ORDER BY ASC/DESC</code>, <code>LIMIT</code>, <code>CREATE TABLE</code>, <code>INSERT INTO</code>.', '<b>Hazır Tablolar:</b> <code>ogrenciler</code> (id, ad, sinif, notu, kulup), <code>dersler</code> (kod, ders_adi, seviye, kredi, alan), <code>projeler</code> (pid, proje_adi, ogrenci_ad, kategori, puan, durum).', '<b>Motor Sınırları (Eğitim Motoru):</b> <code>JOIN</code>, <code>HAVING</code>, alt sorgular (subquery), <code>UPDATE</code> ve <code>DELETE</code> bu tarayıcı içi hafif eğitim motorunda desteklenmez.'] },
    board: { title: '🔌 Arduino / ESP32 Mini Konu Özeti', bullets: ['<b>Yaşam Döngüsü:</b> <code>setup()</code> bir kez çalışır (<code>pinMode</code>, <code>Serial.begin</code>); <code>loop()</code> sürekli tekrar eder.', '<b>Pin İşlemleri:</b> Dijital <code>digitalWrite(pin, HIGH)</code>, PWM <code>analogWrite(9, 128)</code>, analog <code>analogRead(A0)</code>.', '<b>Donanım Notu:</b> LED’e seri 220–330 Ω direnç bağla; etkileşimli devre simülasyonu için Circuit Lab 4.3’ü aç.'] },
    forms: { title: '⚙ C# Mini Konu Özeti', bullets: ['<b>Yapı:</b> <code>using System;</code> ve <code>static void Main()</code> giriş noktası; her ifade <code>;</code> ile biter.', '<b>Tipler:</b> <code>int</code>, <code>double</code>, <code>string</code>, <code>bool</code>.', '<b>Not:</b> Statik tarayıcı ortamında eğitim simülatörü kullanılır.'] },
    java: { title: '☕ Java Mini Konu Özeti', bullets: ['<b>Sınıf Yapısı:</b> <code>public class Main { public static void main(String[] args) { ... } }</code>.', '<b>Çıktı:</b> <code>System.out.println("Metin");</code> satır sonlu yazdırır.', '<b>Not:</b> Statik tarayıcı ortamında eğitim simülatörü kullanılır.'] },
    kotlin: { title: '🟣 Kotlin Mini Konu Özeti', bullets: ['<b>Değişkenler:</b> <code>val</code> sabit (önerilen), <code>var</code> değiştirilebilir.', '<b>Koşul & Yazdırma:</b> <code>when { ... }</code> ve şablon <code>println("Sonuç: $x")</code>.', '<b>Not:</b> Statik tarayıcı ortamında eğitim simülatörü kullanılır.'] },
    php: { title: '🐘 PHP Mini Konu Özeti', bullets: ['<b>Etiket & Değişken:</b> Kod <code>&lt;?php ... ?&gt;</code> içinde yazılır, değişkenler <code>$ad</code> ile başlar.', '<b>Birleştirme:</b> Metin birleştirmek için nokta (<code>.</code>) operatörü kullanılır.', '<b>Not:</b> Statik tarayıcı ortamında eğitim simülatörü kullanılır.'] }
  };

  function getAdaptiveLevel() {
    const s = Number(st.adaptiveStreak || 0);
    if (s >= 2) return 'İleri';
    if (s <= -2) return 'Başlangıç';
    return s >= 1 ? 'Orta' : 'Başlangıç';
  }
  function updateAdaptiveBadge() {
    const b = $('csAdaptiveBadge');
    if (!b) return;
    const lv = getAdaptiveLevel();
    const s = Number(st.adaptiveStreak || 0);
    b.textContent = '🎯 Seviye: ' + lv + (s >= 2 ? ' (↑ Yükseldi)' : s <= -2 ? ' (↓ Destek)' : '');
  }
  function renderLangExamplesSelect(lang) {
    const sel = $('csLangExamplesSel');
    if (!sel) return;
    const list = LANG_EXAMPLES[lang] || [];
    sel.innerHTML = '<option value="">📚 ' + esc(LANG_CONFIG[lang]?.name || lang) + ' Hazır Örnekler (' + list.length + ')...</option>' +
      list.map(ex => '<option value="' + esc(ex.id) + '">' + esc(ex.title) + '</option>').join('');
  }
  function renderMiniTopicDrawer(lang) {
    const box = $('csMiniTopicDrawer');
    if (!box) return;
    const info = MINI_TOPICS[lang] || MINI_TOPICS.python;
    box.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px">' +
        '<strong>' + info.title + '</strong>' +
        '<button type="button" class="secondary sm" id="csMiniTopicClose">✕ Kapat</button>' +
      '</div>' +
      '<ul style="margin:0;padding-left:18px;display:grid;gap:4px;font-size:12.8px">' +
        info.bullets.map(b => '<li>' + b + '</li>').join('') +
      '</ul>';
    const cls = $('csMiniTopicClose');
    if (cls) cls.onclick = () => { box.hidden = true; };
  }
  function buildOutputDiffHtml(expected, actual) {
    const eLines = String(expected ?? '').trim().split('\n');
    const aLines = String(actual ?? '').trim().split('\n');
    const maxL = Math.max(eLines.length, aLines.length, 1);
    let rows = '';
    for (let i = 0; i < maxL; i++) {
      const e = eLines[i] ?? '(yok)';
      const a = aLines[i] ?? '(boş)';
      const eq = e === a;
      rows += '<tr style="background:' + (eq ? 'rgba(16,185,129,.10)' : 'rgba(239,68,68,.12)') + '">' +
        '<td style="padding:3px 6px;font-weight:700">' + (eq ? '✓' : '✕') + ' ' + (i + 1) + '</td>' +
        '<td style="padding:3px 6px;font-family:ui-monospace,Consolas,monospace">' + esc(e) + '</td>' +
        '<td style="padding:3px 6px;font-family:ui-monospace,Consolas,monospace">' + esc(a) + '</td>' +
      '</tr>';
    }
    return '<table style="width:100%;border-collapse:collapse;font-size:11.5px;margin-top:6px;border:1px solid var(--line)">' +
      '<thead><tr style="background:var(--surface-2)"><th style="padding:4px 6px;text-align:left">Satır</th><th style="padding:4px 6px;text-align:left">🎯 Hedef Çıktı</th><th style="padding:4px 6px;text-align:left">▶ Gerçek Çıktı</th></tr></thead>' +
      '<tbody>' + rows + '</tbody></table>';
  }

  // ==================== AKILLI GÖREV BANKASI (ÇOKLU TEST SENARYOLU) ====================
  const TASKS = [
    // PYTHON — Başlangıç / Orta / İleri
    {
      id: 'py-calc', lang: 'python', level: 'Başlangıç', mode: 'smart', topic: 'Aritmetik ve Girdi',
      title: 'İki Sayının Toplamı ve Farkı',
      desc: 'Kullanıcıdan iki tam sayı (input()) al. İlk satırda toplamlarını, ikinci satırda farklarını (birinci - ikinci) yazdır.',
      starter: 'a = int(input())\nb = int(input())\n# Toplam ve farkı yazdır\n',
      solution: 'a = int(input())\nb = int(input())\nprint(a + b)\nprint(a - b)\n',
      hints: [
        'İki tam sayıyı toplamak için a + b, farkını almak için a - b kullan.',
        'Her sonucu ayrı print(...) satırıyla yazdırırsan iki satır çıktı oluşur.',
        'print(a + b)\nprint(a - b)'
      ],
      tests: [
        { name: 'Görünür test (10 ve 4)', stdin: '10\n4', expected: '14\n6', hidden: false },
        { name: 'Gizli test (25 ve 10)', stdin: '25\n10', expected: '35\n15', hidden: true },
        { name: 'Gizli test (Negatif fark: 3 ve 9)', stdin: '3\n9', expected: '12\n-6', hidden: true }
      ]
    },
    {
      id: 'py-grade', lang: 'python', level: 'Başlangıç', mode: 'smart', topic: 'Koşul Yapıları',
      title: 'Not Durumu Değerlendirici',
      desc: 'Girdi olarak alınan 0–100 arasındaki sınav notu 50 ve üzerindeyse "Geçti", 50’den küçükse "Kaldı" yazdır.',
      starter: 'notu = int(input())\n# Koşul yapısını kur\n',
      solution: 'notu = int(input())\nif notu >= 50:\n  print("Geçti")\nelse:\n  print("Kaldı")\n',
      hints: [
        'if notu >= 50: koşulunu kullanarak iki durumu ayır.',
        'if ve else satırlarının sonuna : eklemeyi ve alt satırları 2 boşluk girintilemeyi unutma.',
        'if notu >= 50:\n  print("Geçti")\nelse:\n  print("Kaldı")'
      ],
      tests: [
        { name: 'Görünür test (72)', stdin: '72', expected: 'Geçti', hidden: false },
        { name: 'Görünür test (40)', stdin: '40', expected: 'Kaldı', hidden: false },
        { name: 'Gizli sınır testi (50)', stdin: '50', expected: 'Geçti', hidden: true }
      ]
    },
    {
      id: 'py-loop-sum', lang: 'python', level: 'Orta', mode: 'smart', topic: 'Döngüler',
      title: '1’den N’ye Çift Sayıların Toplamı',
      desc: 'Girdi olarak alınan N tam sayısına kadar (N dahil) olan tüm çift sayıların toplamını hesaplayıp yazdır. İster döngü ister formül kullanabilirsin; tüm doğru çözümler kabul edilir.',
      starter: 'n = int(input())\ntoplam = 0\n# 1..n arasındaki çift sayıları topla\nprint(toplam)\n',
      solution: 'n = int(input())\ntoplam = 0\nfor i in range(2, n + 1, 2):\n  toplam = toplam + i\nprint(toplam)\n',
      hints: [
        'range(2, n + 1, 2) veya i % 2 == 0 koşuluyla çift sayıları seçebilirsin.',
        'Her çift sayıyı toplam değişkenine ekle ve döngü bitince print(toplam) yazdır.',
        'for i in range(2, n + 1, 2):\n  toplam = toplam + i\nprint(toplam)'
      ],
      tests: [
        { name: 'Görünür test (N=10 -> 30)', stdin: '10', expected: '30', hidden: false },
        { name: 'Gizli test (N=7 -> 12)', stdin: '7', expected: '12', hidden: true },
        { name: 'Gizli test (N=20 -> 110)', stdin: '20', expected: '110', hidden: true }
      ]
    },
    {
      id: 'py-list-stats', lang: 'python', level: 'İleri', mode: 'smart', topic: 'Listeler ve Fonksiyonlar',
      title: 'Liste En Büyük ve Ortalama',
      desc: 'İlk satırda N, sonraki N satırda tam sayılar verilir. İlk satırda en büyük sayıyı, ikinci satırda tam sayı ortalamasını (//) yazdır.',
      starter: 'n = int(input())\nsayilar = []\nfor i in range(n):\n  sayilar.append(int(input()))\n# En büyük ve tam sayı ortalamayı yazdır\n',
      solution: 'n = int(input())\nsayilar = []\nfor i in range(n):\n  sayilar.append(int(input()))\nprint(max(sayilar))\nprint(sum(sayilar) // n)\n',
      hints: [
        'max(sayilar) en büyük elemanı, sum(sayilar) elemanların toplamını verir.',
        'Tam sayı bölmesi için // operatörünü kullan: sum(sayilar) // n',
        'print(max(sayilar))\nprint(sum(sayilar) // n)'
      ],
      tests: [
        { name: 'Görünür test (3 sayı: 10, 20, 30)', stdin: '3\n10\n20\n30', expected: '30\n20', hidden: false },
        { name: 'Gizli test (4 sayı: 5, 15, 25, 35)', stdin: '4\n5\n15\n25\n35', expected: '35\n20', hidden: true }
      ]
    },
    // HATA AVI
    {
      id: 'py-bug-1', lang: 'python', level: 'Başlangıç', mode: 'bug', topic: 'Hata Ayıklama',
      title: 'Hata Avı: KDV Hesaplama Hatası',
      desc: 'Aşağıdaki kodda hem sözdizimi hem mantık hatası var. Girdi olarak verilen fiyatın %20 KDV eklenmiş hâlini (tam sayı) doğru yazdıracak şekilde düzelt.',
      starter: 'fiyat = int(input())\nkdv = fiyat * 20\n# Hatalı print yazımı ve yanlış KDV oranı!\nprnt(fiyat + kdv)\n',
      solution: 'fiyat = int(input())\nkdv = fiyat * 20 // 100\nprint(fiyat + kdv)\n',
      hints: [
        'Satır 4’teki prnt yazım hatasını print olarak düzelt.',
        '%20 KDV için fiyat * 20 yerine fiyat * 20 // 100 (veya int(fiyat * 1.2)) kullan.',
        'fiyat = int(input())\nkdv = fiyat * 20 // 100\nprint(fiyat + kdv)'
      ],
      tests: [
        { name: 'Görünür test (100 -> 120)', stdin: '100', expected: '120', hidden: false },
        { name: 'Gizli test (250 -> 300)', stdin: '250', expected: '300', hidden: true }
      ]
    },
    // EKSİK KOD
    {
      id: 'py-fill-1', lang: 'python', level: 'Başlangıç', mode: 'fill', topic: 'Döngüler',
      title: 'Eksik Kod: Faktöriyel Hesaplama',
      desc: 'Yarım bırakılmış faktöriyel kodundaki ___ bölümlerini tamamlayarak girilen N sayısının faktöriyelini (N!) yazdır.',
      starter: 'n = int(input())\nsonuc = 1\nfor i in range(1, ___):\n  sonuc = sonuc * ___\nprint(sonuc)\n',
      solution: 'n = int(input())\nsonuc = 1\nfor i in range(1, n + 1):\n  sonuc = sonuc * i\nprint(sonuc)\n',
      hints: [
        'range() üst sınırı dahil etmediği için n + 1 yazmalısın.',
        'Her turda sonuc değişkenini sayaç i ile çarp.',
        'for i in range(1, n + 1):\n  sonuc = sonuc * i'
      ],
      tests: [
        { name: 'Görünür test (5! = 120)', stdin: '5', expected: '120', hidden: false },
        { name: 'Gizli test (6! = 720)', stdin: '6', expected: '720', hidden: true }
      ]
    },
    // KOD ÇIKTISI TAHMİN
    {
      id: 'py-predict-1', lang: 'python', level: 'Orta', mode: 'predict', topic: 'Döngü İzleme',
      title: 'Kod Çıktısını Tahmin Et',
      desc: 'Aşağıdaki Python programını çalıştırmadan önce zihninde izle ve üreteceği çıktıyı tahmin alanına yaz.',
      starter: 'toplam = 0\nfor k in range(1, 5):\n  if k % 2 == 1:\n    toplam = toplam + k * 2\nprint(toplam)\n',
      solution: '8',
      expectedPredict: '8',
      hints: [
        'range(1, 5) sırasıyla 1, 2, 3, 4 değerlerini üretir.',
        'Yalnızca tek sayılar (k=1 ve k=3) koşula girer: (1*2) + (3*2) = 8.',
        'Doğru çıktı: 8'
      ],
      tests: []
    },
    // GÖRSELDEN KODLAMA (HTML/CSS)
    {
      id: 'html-card', lang: 'html', level: 'Başlangıç', mode: 'visual', topic: 'HTML/CSS Arayüz Tasarımı',
      title: 'Görselden Kodlama: Duyuru Kartı',
      desc: 'Sağdaki "Hedef Tasarım" sekmesinde gösterilen mor vurgulu duyuru kartını oluştur. <h1> başlık, <p> açıklama, erişilebilir <button> ve yuvarlatılmış .kart sınıfı içermelidir.',
      targetHtml: '<style>body{margin:0;padding:24px;font:16px/1.5 system-ui;background:#f4f3ff;color:#1a203a}.kart{max-width:360px;margin:auto;background:#ffffff;border:1px solid #dfd8fb;border-radius:18px;padding:22px;box-shadow:0 10px 24px rgba(104,69,229,.12)}.etiket{display:inline-block;padding:4px 10px;border-radius:999px;background:#efeaff;color:#6845e5;font-size:12px;font-weight:700}h1{margin:10px 0 8px;font-size:22px}p{margin:0 0 16px;color:#5a647d}button{width:100%;padding:11px 16px;border:0;border-radius:11px;background:#6845e5;color:#fff;font-weight:700;font-size:15px}</style><article class="kart"><span class="etiket">YENİ DÖNEM</span><h1>Kodlama Kulübü</h1><p>Her Çarşamba 15:30’da Bilişim Laboratuvarında proje geliştiriyoruz.</p><button type="button">Kayıt Ol</button></article>',
      starter: '<style>\n  body { font-family: system-ui; padding: 20px; background: #f4f3ff; }\n  .kart { background: white; padding: 20px; border-radius: 16px; max-width: 360px; }\n  button { background: #6845e5; color: white; border: 0; padding: 10px 16px; border-radius: 10px; }\n</style>\n<article class="kart">\n  <h1></h1>\n  <p></p>\n  <button type="button"></button>\n</article>\n',
      solution: '<style>\n  body { font-family: system-ui; padding: 24px; background: #f4f3ff; color: #1a203a; }\n  .kart { max-width: 360px; margin: auto; background: #fff; border: 1px solid #dfd8fb; border-radius: 18px; padding: 22px; }\n  h1 { margin: 8px 0; font-size: 22px; }\n  p { color: #5a647d; margin: 0 0 16px; }\n  button { width: 100%; padding: 11px 16px; border: 0; border-radius: 11px; background: #6845e5; color: #fff; font-weight: 700; }\n</style>\n<article class="kart">\n  <h1>Kodlama Kulübü</h1>\n  <p>Her Çarşamba Bilişim Laboratuvarında proje geliştiriyoruz.</p>\n  <button type="button">Kayıt Ol</button>\n</article>\n',
      hints: [
        '<h1> içine başlık, <p> içine açıklama ve <button> içine eylem metni yaz.',
        'Kartın hem masaüstünde hem dar ekranda taşmaması için max-width ve border-radius tanımla.',
        'Örnek çözümü inceleyip kendi renk ve metinlerinle geliştirebilirsin.'
      ],
      visualChecks(code) {
        const doc = new DOMParser().parseFromString(code, 'text/html');
        const h1 = doc.querySelector('h1')?.textContent.trim() || '';
        const p = doc.querySelector('p')?.textContent.trim() || '';
        const btn = doc.querySelector('button');
        const hasCard = !!doc.querySelector('.kart, article, section');
        const hasRadius = /border-radius\s*:/i.test(code);
        const hasResponsive = /max-width\s*:|width\s*:\s*100%|min\(/i.test(code);
        return [
          { name: 'Semantik yapı (kart/article kapsayıcı)', ok: hasCard, detail: hasCard ? 'Uygun kapsayıcı bulundu.' : '.kart veya <article> kapsayıcısı ekle.' },
          { name: 'Başlık (<h1>) içeriği', ok: h1.length >= 3, detail: h1 ? 'Başlık: ' + h1 : '<h1> boş bırakılmamalı.' },
          { name: 'Açıklama paragrafı (<p>)', ok: p.length >= 8, detail: p ? 'Açıklama mevcut.' : 'En az kısa bir açıklama cümlesi ekle.' },
          { name: 'Erişilebilir düğme (<button>)', ok: !!(btn && btn.textContent.trim().length >= 2), detail: btn ? 'Düğme metni: ' + btn.textContent.trim() : 'Etiketli bir <button> ekle.' },
          { name: 'Kart köşe yuvarlaklığı (border-radius)', ok: hasRadius, detail: hasRadius ? 'CSS border-radius tanımlı.' : 'Karta border-radius özelliği ekle.' },
          { name: 'Duyarlı genişlik (max-width / %)', ok: hasResponsive, detail: hasResponsive ? 'Responsive genişlik kuralı var.' : 'max-width veya % genişlik kullan.' }
        ];
      }
    },
    // SQL GÖREVİ
    {
      id: 'sql-top', lang: 'sql', level: 'Başlangıç', mode: 'smart', topic: 'SQL Sorgulama',
      title: 'Başarılı Öğrencileri Listele',
      desc: 'ogrenciler tablosundan notu 80 ve üzeri olan öğrencilerin ad ve notu sütunlarını nota göre büyükten küçüğe (DESC) sırala.',
      starter: '-- Tablo: ogrenciler (id, ad, sinif, notu, kulup)\nSELECT ad, notu\nFROM ogrenciler\n',
      solution: 'SELECT ad, notu\nFROM ogrenciler\nWHERE notu >= 80\nORDER BY notu DESC;\n',
      hints: [
        'Satırları filtrelemek için WHERE notu >= 80 koşulunu ekle.',
        'Büyükten küçüğe sıralamak için ORDER BY notu DESC kullan.',
        'SELECT ad, notu FROM ogrenciler WHERE notu >= 80 ORDER BY notu DESC;'
      ],
      sqlCheck(rows) {
        if (!Array.isArray(rows) || rows.length !== 4) return { ok: false, detail: '4 kayıt dönmeli (notu >= 80), dönen: ' + (rows ? rows.length : 0) };
        const okOrder = rows[0].ad === 'Zeynep' && rows[0].notu === 96 && rows[rows.length - 1].notu >= 80;
        return { ok: okOrder, detail: okOrder ? 'Tüm kayıtlar ve azalan sıralama doğru!' : 'Sonuçlar notu büyükten küçüğe sıralı olmalı (ilk kayıt Zeynep, 96).' };
      }
    },
    // SQL Hata Avı & Eksik Kod
    {
      id: 'sql-bug-1', lang: 'sql', level: 'Başlangıç', mode: 'bug', topic: 'SQL Sözdizimi',
      title: 'SQL Hata Avı: Tablo Adı ve Sıralama Hatası',
      desc: 'Aşağıdaki sorgudaki yazım hatasını düzeltip notu 80 üstü öğrencileri büyükten küçüğe (DESC) sırala.',
      starter: 'SELEC ad, notu\nFROM ogrenciler\nWHERE notu >= 80\nORDER BY notu DESC;\n',
      solution: 'SELECT ad, notu\nFROM ogrenciler\nWHERE notu >= 80\nORDER BY notu DESC;\n',
      hints: ['İlk anahtar sözcük SELEC değil SELECT olmalıdır.', 'SELECT ad, notu FROM ogrenciler WHERE notu >= 80 ORDER BY notu DESC;', 'SELECT ad, notu\nFROM ogrenciler\nWHERE notu >= 80\nORDER BY notu DESC;'],
      sqlCheck(rows) {
        const ok = Array.isArray(rows) && rows.length === 4 && rows[0].notu === 96;
        return { ok, detail: ok ? 'SQL sorgusu hatasız çalıştı!' : '4 kayıt ve azalan not sırası bekleniyor.' };
      }
    },
    {
      id: 'sql-fill-1', lang: 'sql', level: 'Orta', mode: 'fill', topic: 'SQL Gruplama',
      title: 'SQL Eksik Kod: Sınıf Ortalamaları',
      desc: 'Eksik ___ bölümlerini tamamlayarak her sınıfın ortalama notunu (AVG) hesapla.',
      starter: 'SELECT sinif, ___(notu) AS ortalama\nFROM ogrenciler\nGROUP BY ___;\n',
      solution: 'SELECT sinif, AVG(notu) AS ortalama\nFROM ogrenciler\nGROUP BY sinif;\n',
      hints: ['Ortalama fonksiyonu AVG(notu) şeklindedir.', 'Sınıflara göre gruplamak için GROUP BY sinif yaz.', 'SELECT sinif, AVG(notu) AS ortalama FROM ogrenciler GROUP BY sinif;'],
      sqlCheck(rows) {
        const ok = Array.isArray(rows) && rows.length === 3 && rows.every(r => r.sinif && r.ortalama);
        return { ok, detail: ok ? '3 sınıfın ortalaması doğru hesaplandı!' : '3 sınıf grubu ve ortalama sütunu bekleniyor.' };
      }
    },
    // HTML Smart, Bug, Fill
    {
      id: 'html-smart-1', lang: 'html', level: 'Başlangıç', mode: 'smart', topic: 'Semantik HTML',
      title: 'HTML Akıllı Görev: Okul Duyuru Kutusu',
      desc: '<h1> başlık, <p> açıklama ve <button> içeren temiz bir duyuru kutusu oluştur.',
      targetHtml: '<style>body{margin:0;padding:20px;font:15px/1.5 system-ui;background:#f8fafc;color:#0f172a}.kart{max-width:360px;margin:auto;background:#fff;border:1px solid #cbd5e1;border-radius:14px;padding:18px;box-shadow:0 4px 12px rgba(15,23,42,.08)}h1{margin:0 0 8px;font-size:20px;color:#4f46e5}p{margin:0 0 14px;color:#475569}button{background:#4f46e5;color:#fff;border:0;padding:9px 14px;border-radius:9px;font-weight:700}</style><section class="kart"><h1>Bilişim Haftası</h1><p>Cuma günü konferans salonunda proje sergisi var.</p><button type="button">Detayları Gör</button></section>',
      starter: '<section class="kart">\n  <h1></h1>\n  <p></p>\n  <button type="button"></button>\n</section>\n',
      solution: '<section class="kart">\n  <h1>Bilişim Haftası</h1>\n  <p>Cuma günü konferans salonunda proje sergisi var.</p>\n  <button type="button">Detayları Gör</button>\n</section>\n',
      hints: ['<h1>, <p> ve <button> etiketlerinin içine anlamlı metinler yaz.', 'Kapsayıcı olarak <section> veya <article> kullan.', 'Örnek çözümü inceleyebilirsin.'],
      visualChecks(code) {
        const doc = new DOMParser().parseFromString(code, 'text/html');
        return [
          { name: 'Başlık (<h1>)', ok: (doc.querySelector('h1')?.textContent.trim().length || 0) >= 3, detail: 'En az 3 karakterlik başlık.' },
          { name: 'Paragraf (<p>)', ok: (doc.querySelector('p')?.textContent.trim().length || 0) >= 8, detail: 'Kısa duyuru metni.' },
          { name: 'Düğme (<button>)', ok: (doc.querySelector('button')?.textContent.trim().length || 0) >= 2, detail: 'Eylem düğmesi metni.' }
        ];
      }
    },
    {
      id: 'html-bug-1', lang: 'html', level: 'Başlangıç', mode: 'bug', topic: 'HTML Hata Avı',
      title: 'HTML Hata Avı: Kapanmayan Etiket & Alt Metni',
      desc: 'Kapanmamış <h1> etiketini düzelt ve <img> etiketine erişilebilir alt="..." açıklaması ekle.',
      starter: '<h1>LittleCode Sergisi\n<img src="data:image/svg+xml,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'60\' height=\'60\'><rect width=\'60\' height=\'60\' fill=\'%236845e5\'/></svg>">\n<p>Hoş geldiniz.</p>\n',
      solution: '<h1>LittleCode Sergisi</h1>\n<img src="data:image/svg+xml,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'60\' height=\'60\'><rect width=\'60\' height=\'60\' fill=\'%236845e5\'/></svg>" alt="LittleCode logosu">\n<p>Hoş geldiniz.</p>\n',
      hints: ['<h1> etiketini </h1> ile kapat.', '<img> içine alt="LittleCode logosu" özniteliğini ekle.', '<h1>LittleCode Sergisi</h1>'],
      visualChecks(code) {
        const doc = new DOMParser().parseFromString(code, 'text/html');
        const img = doc.querySelector('img');
        return [
          { name: '</h1> kapanış etiketi', ok: /<\/h1>/i.test(code), detail: '<h1> düzgün kapatılmalı.' },
          { name: '<img> erişilebilir alt niteliği', ok: Boolean(img && (img.getAttribute('alt') || '').trim().length >= 3), detail: 'alt="..." açıklaması bulunmalı.' }
        ];
      }
    },
    {
      id: 'html-fill-1', lang: 'html', level: 'Başlangıç', mode: 'fill', topic: 'HTML Listeler',
      title: 'HTML Eksik Kod: Ders Listesi',
      desc: '___ etiketlerini tamamlayarak 3 maddelik sırasız liste (<ul> ve <li>) oluştur.',
      starter: '<___>\n  <___>Python</___>\n  <li>HTML</li>\n  <li>SQL</li>\n</___>\n',
      solution: '<ul>\n  <li>Python</li>\n  <li>HTML</li>\n  <li>SQL</li>\n</ul>\n',
      hints: ['Sırasız liste <ul> ile açılır, </ul> ile kapanır.', 'Liste maddesi <li>...</li> etiketidir.', '<ul><li>Python</li>...</ul>'],
      visualChecks(code) {
        const doc = new DOMParser().parseFromString(code, 'text/html');
        return [
          { name: '<ul> kapsayıcısı', ok: !!doc.querySelector('ul'), detail: '<ul> etiketi bulunmalı.' },
          { name: 'En az 3 <li> maddesi', ok: doc.querySelectorAll('ul li').length >= 3, detail: '3 liste öğesi bekleniyor.' }
        ];
      }
    },
    // JAVASCRIPT (Smart, Bug, Fill, Predict)
    {
      id: 'js-smart-1', lang: 'js', level: 'Başlangıç', mode: 'smart', topic: 'JavaScript Diziler',
      title: 'JS Akıllı Görev: Çift Sayıların Toplamı',
      desc: '[4, 7, 10, 3, 6] dizisindeki çift sayıların toplamını (20) console.log() ile yazdır.',
      starter: 'const sayilar = [4, 7, 10, 3, 6];\n// Çift sayıların toplamını hesaplayıp console.log ile yazdır\n',
      solution: 'const sayilar = [4, 7, 10, 3, 6];\nconst toplam = sayilar.filter(x => x % 2 === 0).reduce((a, b) => a + b, 0);\nconsole.log(toplam);\n',
      hints: ['x % 2 === 0 ile çift sayıları seçebilirsin.', 'for döngüsü veya .filter().reduce() ikisi de geçerlidir.', 'console.log(20) üretecek toplamı yazdır.'],
      expectedOut: '20'
    },
    {
      id: 'js-bug-1', lang: 'js', level: 'Başlangıç', mode: 'bug', topic: 'JS Hata Avı',
      title: 'JS Hata Avı: const Yeniden Atama Hatası',
      desc: 'Aşağıdaki koddaki const hatasını düzeltip sonucun 15 olarak yazdırılmasını sağla.',
      starter: 'const puan = 10;\npuan = puan + 5;\nconsole.log(puan);\n',
      solution: 'let puan = 10;\npuan = puan + 5;\nconsole.log(puan);\n',
      hints: ['const ile tanımlanan değişkene sonradan değer atanamaz.', 'const yerine let kullan.', 'let puan = 10;\npuan = puan + 5;\nconsole.log(puan);'],
      expectedOut: '15'
    },
    {
      id: 'js-fill-1', lang: 'js', level: 'Başlangıç', mode: 'fill', topic: 'JS Fonksiyonlar',
      title: 'JS Eksik Kod: Kare Hesaplama Fonksiyonu',
      desc: '___ bölümlerini tamamlayarak kare(6) sonucunu (36) konsola yazdır.',
      starter: 'function kare(x) {\n  ___ x * x;\n}\nconsole.___(kare(6));\n',
      solution: 'function kare(x) {\n  return x * x;\n}\nconsole.log(kare(6));\n',
      hints: ['Fonksiyondan değer döndürmek için return kullanılır.', 'Konsola yazdırmak için console.log(...) kullanılır.', 'return x * x; / console.log(kare(6));'],
      expectedOut: '36'
    },
    {
      id: 'js-predict-1', lang: 'js', level: 'Orta', mode: 'predict', topic: 'JS Çıktı Tahmini',
      title: 'JavaScript Çıktısını Tahmin Et',
      desc: 'Aşağıdaki JS kodunun konsola yazacağı sayıyı tahmin et:',
      starter: 'const a = [2, 4, 6];\nconsole.log(a.map(x => x + 1)[1]);\n',
      solution: '5', expectedPredict: '5',
      hints: ['map her elemana 1 ekler: [3, 5, 7].', 'İndeks 1 ikinci elemandır: 5.', 'Doğru çıktı: 5']
    },
    // ARDUINO / ESP32 (Smart, Bug, Fill)
    {
      id: 'board-smart-1', lang: 'board', level: 'Başlangıç', mode: 'smart', topic: 'Arduino Dijital Çıkış',
      title: 'Arduino/ESP32 Görev: LED Yak ve Seri Bildir',
      desc: 'GPIO 2 pinini OUTPUT yap, HIGH ile yak ve Seri Monitöre "LED HAZIR" yazdır.',
      starter: 'void setup() {\n  Serial.begin(115200);\n  // pinMode ve digitalWrite ekle\n}\nvoid loop() {}\n',
      solution: 'void setup() {\n  Serial.begin(115200);\n  pinMode(2, OUTPUT);\n  digitalWrite(2, HIGH);\n  Serial.println("LED HAZIR");\n}\nvoid loop() {}\n',
      hints: ['setup() içinde pinMode(2, OUTPUT); yaz.', 'digitalWrite(2, HIGH); ve Serial.println("LED HAZIR"); ekle.', 'Örnek çözümü inceleyebilirsin.'],
      simChecks: [/pinMode\s*\(\s*\w+\s*,\s*OUTPUT\s*\)/, /digitalWrite\s*\(\s*\w+\s*,\s*HIGH\s*\)/, /Serial\.println?\s*\(\s*"LED HAZIR"\s*\)/]
    },
    {
      id: 'board-bug-1', lang: 'board', level: 'Başlangıç', mode: 'bug', topic: 'Arduino Hata Avı',
      title: 'Arduino Hata Avı: Büyük/Küçük Harf & Noktalı Virgül',
      desc: 'Yanlış yazılmış digitalwrite komutunu ve eksik ";" işaretini düzelt.',
      starter: 'void setup() {\n  pinMode(13, OUTPUT)\n  digitalwrite(13, HIGH);\n  Serial.println("OK");\n}\nvoid loop() {}\n',
      solution: 'void setup() {\n  pinMode(13, OUTPUT);\n  digitalWrite(13, HIGH);\n  Serial.println("OK");\n}\nvoid loop() {}\n',
      hints: ['pinMode satırının sonuna ";" ekle.', 'digitalwrite yerine digitalWrite yaz (büyük W).', 'pinMode(13, OUTPUT);\ndigitalWrite(13, HIGH);'],
      simChecks: [/pinMode\s*\(\s*13\s*,\s*OUTPUT\s*\)\s*;/, /digitalWrite\s*\(\s*13\s*,\s*HIGH\s*\)\s*;/]
    },
    {
      id: 'board-fill-1', lang: 'board', level: 'Başlangıç', mode: 'fill', topic: 'Arduino Zamanlama',
      title: 'Arduino Eksik Kod: 500 ms Blink',
      desc: '___ bölümlerini tamamlayarak LED’i yakıp 500 ms beklet.',
      starter: 'void setup() {\n  ___(2, OUTPUT);\n}\nvoid loop() {\n  digitalWrite(2, HIGH);\n  ___(500);\n}\n',
      solution: 'void setup() {\n  pinMode(2, OUTPUT);\n}\nvoid loop() {\n  digitalWrite(2, HIGH);\n  delay(500);\n}\n',
      hints: ['Pin yönü pinMode(2, OUTPUT) ile ayarlanır.', 'Milisaniye bekleme komutu delay(500) şeklindedir.', 'pinMode(2, OUTPUT); / delay(500);'],
      simChecks: [/pinMode\s*\(\s*2\s*,\s*OUTPUT\s*\)/, /delay\s*\(\s*500\s*\)/]
    },
    // C# (Smart, Bug, Fill, Predict)
    {
      id: 'cs-smart-1', lang: 'forms', level: 'Başlangıç', mode: 'smart', topic: 'C# Konsol & Değişken',
      title: 'C# Görev (Simülatör): Merhaba ve Sınıf Çıktısı',
      desc: 'Console.WriteLine kullanarak "Merhaba C#" satırını yazdıran temiz C# kodunu tamamla.',
      starter: 'using System;\nclass Program {\n  static void Main() {\n    // Console.WriteLine ile "Merhaba C#" yazdır\n  }\n}\n',
      solution: 'using System;\nclass Program {\n  static void Main() {\n    Console.WriteLine("Merhaba C#");\n  }\n}\n',
      hints: ['C# dilinde satır yazdırma metodu Console.WriteLine(...) şeklindedir.', 'Satır sonuna noktalı virgül (;) koymayı unutma.', 'Console.WriteLine("Merhaba C#");'],
      simChecks: [/Console\.WriteLine\s*\(\s*"Merhaba C#"\s*\)\s*;/]
    },
    {
      id: 'cs-bug-1', lang: 'forms', level: 'Başlangıç', mode: 'bug', topic: 'C# Hata Avı',
      title: 'C# Hata Avı: Eksik Noktalı Virgül',
      desc: 'Console.WriteLine satırındaki yazım ve noktalı virgül hatasını düzelt.',
      starter: 'Console.writeline("LittleCode C#")\n',
      solution: 'Console.WriteLine("LittleCode C#");\n',
      hints: ['C# büyük/küçük harfe duyarlıdır: WriteLine.', 'Komutun sonuna ";" ekle.', 'Console.WriteLine("LittleCode C#");'],
      simChecks: [/Console\.WriteLine\s*\(\s*"LittleCode C#"\s*\)\s*;/]
    },
    {
      id: 'cs-fill-1', lang: 'forms', level: 'Başlangıç', mode: 'fill', topic: 'C# Metotlar',
      title: 'C# Eksik Kod: Tam Sayı Dönüşümü',
      desc: '___ kısmını int.Parse veya int.TryParse ile tamamla.',
      starter: 'string metin = "42";\nint sayi = int.___(metin);\nConsole.WriteLine("Tamam");\n',
      solution: 'string metin = "42";\nint sayi = int.Parse(metin);\nConsole.WriteLine("Tamam");\n',
      hints: ['Metni tam sayıya çevirmek için int.Parse(metin) kullanılır.', 'int sayi = int.Parse(metin);', 'int sayi = int.Parse(metin);'],
      simChecks: [/int\.(?:Parse|TryParse)\s*\(/]
    },
    {
      id: 'cs-predict-1', lang: 'forms', level: 'Başlangıç', mode: 'predict', topic: 'C# Çıktı',
      title: 'C# Çıktısını Tahmin Et',
      desc: 'Aşağıdaki C# kodunun üreteceği tam çıktıyı tahmin et:',
      starter: 'int a = 7, b = 3;\nConsole.WriteLine(a * b);\n',
      solution: '21', expectedPredict: '21',
      hints: ['7 * 3 çarpımı hesaplanır.', 'Doğru çıktı: 21', '21']
    },
    // JAVA (Smart, Bug, Fill, Predict)
    {
      id: 'java-smart-1', lang: 'java', level: 'Başlangıç', mode: 'smart', topic: 'Java Temelleri',
      title: 'Java Görev (Simülatör): Main Sınıfı ve Çıktı',
      desc: 'System.out.println kullanarak ekrana "Merhaba Java" yazdıran Java kodunu yaz.',
      starter: 'public class Main {\n  public static void main(String[] args) {\n    // Ekrana "Merhaba Java" yazdır\n  }\n}\n',
      solution: 'public class Main {\n  public static void main(String[] args) {\n    System.out.println("Merhaba Java");\n  }\n}\n',
      hints: ['Java’da konsola yazdırmak için System.out.println(...) kullanılır.', 'Satır sonuna ";" ekle.', 'System.out.println("Merhaba Java");'],
      simChecks: [/System\.out\.println\s*\(\s*"Merhaba Java"\s*\)\s*;/]
    },
    {
      id: 'java-bug-1', lang: 'java', level: 'Başlangıç', mode: 'bug', topic: 'Java Hata Avı',
      title: 'Java Hata Avı: System Büyük Harf Hatası',
      desc: 'system.out.println satırındaki büyük/küçük harf ve ";" hatasını düzelt.',
      starter: 'system.out.println("Java Hazir")\n',
      solution: 'System.out.println("Java Hazir");\n',
      hints: ['System sınıfı büyük "S" ile başlar.', 'Satır sonuna ";" ekle.', 'System.out.println("Java Hazir");'],
      simChecks: [/System\.out\.println\s*\(\s*"Java Hazir"\s*\)\s*;/]
    },
    {
      id: 'java-fill-1', lang: 'java', level: 'Başlangıç', mode: 'fill', topic: 'Java Döngü',
      title: 'Java Eksik Kod: for Döngüsü',
      desc: '___ bölümlerini tamamlayarak 0’dan 4’e kadar dönen Java for döngüsünü tamamla.',
      starter: '___ (int i = 0; i < 5; i++) {\n  System.out.___("Adim");\n}\n',
      solution: 'for (int i = 0; i < 5; i++) {\n  System.out.println("Adim");\n}\n',
      hints: ['Döngü anahtar sözcüğü for şeklindedir.', 'Yazdırma metodu println şeklindedir.', 'for (int i = 0; i < 5; i++) { System.out.println("Adim"); }'],
      simChecks: [/\bfor\s*\(\s*int\s+i/, /System\.out\.println\s*\(/]
    },
    {
      id: 'java-predict-1', lang: 'java', level: 'Başlangıç', mode: 'predict', topic: 'Java Çıktı',
      title: 'Java Çıktısını Tahmin Et',
      desc: 'Aşağıdaki Java kodunun üreteceği tam sayı çıktısı nedir?',
      starter: 'int x = 10, y = 4;\nSystem.out.println(x + y * 2);\n',
      solution: '18', expectedPredict: '18',
      hints: ['Çarpma toplama işleminden önceliklidir: 4 * 2 = 8.', '10 + 8 = 18.', '18']
    },
    // KOTLIN (Smart, Bug, Fill, Predict)
    {
      id: 'kt-smart-1', lang: 'kotlin', level: 'Başlangıç', mode: 'smart', topic: 'Kotlin Temelleri',
      title: 'Kotlin Görev (Simülatör): fun main() ve println',
      desc: 'Kotlin main fonksiyonu içinde "Merhaba Kotlin" yazdır.',
      starter: 'fun main() {\n  // println ile "Merhaba Kotlin" yazdır\n}\n',
      solution: 'fun main() {\n  println("Merhaba Kotlin")\n}\n',
      hints: ['Kotlin’de ekrana yazdırmak için println("...") kullanılır.', 'Noktalı virgül zorunlu değildir.', 'println("Merhaba Kotlin")'],
      simChecks: [/println\s*\(\s*"Merhaba Kotlin"\s*\)/]
    },
    {
      id: 'kt-bug-1', lang: 'kotlin', level: 'Başlangıç', mode: 'bug', topic: 'Kotlin Hata Avı',
      title: 'Kotlin Hata Avı: val Değiştirilemez Hatası',
      desc: 'Yeniden atanan sayac değişkenini val yerine var olarak düzelt.',
      starter: 'fun main() {\n  val sayac = 1\n  sayac = 2\n  println("Hazir")\n}\n',
      solution: 'fun main() {\n  var sayac = 1\n  sayac = 2\n  println("Hazir")\n}\n',
      hints: ['val salt okunurdur; değişen değerler için var kullanılır.', 'var sayac = 1 yaz.', 'var sayac = 1'],
      simChecks: [/\bvar\s+sayac\s*=\s*1/]
    },
    {
      id: 'kt-fill-1', lang: 'kotlin', level: 'Başlangıç', mode: 'fill', topic: 'Kotlin Fonksiyon',
      title: 'Kotlin Eksik Kod: fun Tanımı',
      desc: '___ kısmını Kotlin fonksiyon anahtar sözcüğü ile tamamla.',
      starter: '___ main() {\n  ___("Kotlin Tamam")\n}\n',
      solution: 'fun main() {\n  println("Kotlin Tamam")\n}\n',
      hints: ['Kotlin’de fonksiyonlar fun ile tanımlanır.', 'Yazdırma fonksiyonu println şeklindedir.', 'fun main() { println("Kotlin Tamam") }'],
      simChecks: [/\bfun\s+main\s*\(/, /println\s*\(/]
    },
    {
      id: 'kt-predict-1', lang: 'kotlin', level: 'Başlangıç', mode: 'predict', topic: 'Kotlin Çıktı',
      title: 'Kotlin Çıktısını Tahmin Et',
      desc: 'Aşağıdaki Kotlin kodunun çıktısı nedir?',
      starter: 'val liste = listOf(3, 6, 9)\nprintln(liste.size)\n',
      solution: '3', expectedPredict: '3',
      hints: ['listOf(3, 6, 9) içinde 3 eleman vardır.', 'liste.size eleman sayısını verir.', '3']
    },
    // PHP (Smart, Bug, Fill, Predict)
    {
      id: 'php-smart-1', lang: 'php', level: 'Başlangıç', mode: 'smart', topic: 'PHP Temelleri',
      title: 'PHP Görev (Simülatör): echo Çıktısı',
      desc: 'PHP echo komutuyla ekrana "Merhaba PHP" yazdır.',
      starter: '<?php\n// echo ile "Merhaba PHP" yazdır\n?>\n',
      solution: '<?php\necho "Merhaba PHP";\n?>\n',
      hints: ['PHP’de çıktı için echo "..."; kullanılır.', 'Satır sonuna ";" ekle.', 'echo "Merhaba PHP";'],
      simChecks: [/echo\s+"Merhaba PHP"\s*;/]
    },
    {
      id: 'php-bug-1', lang: 'php', level: 'Başlangıç', mode: 'bug', topic: 'PHP Hata Avı',
      title: 'PHP Hata Avı: Eksik $ ve Noktalı Virgül',
      desc: 'PHP değişkeninin başına "$" koy ve satır sonuna ";" ekle.',
      starter: '<?php\nad = "Ada"\necho "Hazir";\n?>\n',
      solution: '<?php\n$ad = "Ada";\necho "Hazir";\n?>\n',
      hints: ['PHP’de tüm değişkenler $ ile başlar: $ad.', 'Satır sonuna ";" ekle.', '$ad = "Ada";'],
      simChecks: [/\$ad\s*=\s*"Ada"\s*;/]
    },
    {
      id: 'php-fill-1', lang: 'php', level: 'Başlangıç', mode: 'fill', topic: 'PHP Fonksiyon',
      title: 'PHP Eksik Kod: echo ve Değişken',
      desc: '___ bölümlerini tamamlayarak PHP çıktısını üret.',
      starter: '<?php\n___mesaj = "PHP Tamam";\n___ "PHP Tamam";\n?>\n',
      solution: '<?php\n$mesaj = "PHP Tamam";\necho "PHP Tamam";\n?>\n',
      hints: ['Değişken öneki $ işaretidir.', 'Ekrana yazdırma komutu echo şeklindedir.', '$mesaj = "PHP Tamam"; echo "PHP Tamam";'],
      simChecks: [/\$mesaj\s*=/, /\becho\b/]
    },
    {
      id: 'php-predict-1', lang: 'php', level: 'Başlangıç', mode: 'predict', topic: 'PHP Çıktı',
      title: 'PHP Çıktısını Tahmin Et',
      desc: 'Aşağıdaki PHP kodunun çıktısı nedir?',
      starter: '<?php\n$a = 5; $b = 4;\necho $a + $b;\n?>\n',
      solution: '9', expectedPredict: '9',
      hints: ['5 + 4 toplanır.', 'Doğru çıktı: 9', '9']
    },
    // ==================== v4.4 GENİŞLETİLMİŞ 9 DİL × SEVİYE GÖREV BANKASI (ORTA & İLERİ) ====================
    // HTML Orta & İleri
    {
      id: 'html-smart-2', lang: 'html', level: 'Orta', mode: 'smart', topic: 'Duyarlı Grid Düzeni',
      title: 'HTML/CSS Görev (Orta): 3 Kartlı Duyarlı Grid',
      desc: 'CSS Grid (display: grid) kullanarak 3 adet <article> kartını yan yana yerleştiren duyarlı galeri oluştur.',
      targetHtml: '<style>body{margin:0;padding:16px;font:14px/1.45 system-ui;background:#f8fafc;color:#0f172a}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:12px}article{background:#fff;padding:12px;border:1px solid #cbd5e1;border-radius:10px}h2{margin:0 0 4px;font-size:15px;color:#4f46e5}p{margin:0;color:#475569}</style><section class="grid"><article><h2>Kart 1</h2><p>Python</p></article><article><h2>Kart 2</h2><p>HTML</p></article><article><h2>Kart 3</h2><p>SQL</p></article></section>',
      inputSpec: '3 <article> kartı içeren .grid kapsayıcısı',
      expectedOutput: 'Masaüstünde yan yana, mobilde alta geçen 3 kartlı duyarlı grid',
      criteria: 'display: grid (35p) · en az 3 <article> kartı (35p) · gap ve responsive kural (30p)',
      starter: '<style>\n  .grid { /* display: grid ve gap ekle */ }\n  article { padding: 12px; border: 1px solid #cbd5e1; border-radius: 10px; }\n</style>\n<section class="grid">\n  <article><h2>Kart 1</h2></article>\n</section>\n',
      solution: '<style>\n  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 12px; }\n  article { padding: 12px; border: 1px solid #cbd5e1; border-radius: 10px; }\n</style>\n<section class="grid">\n  <article><h2>Kart 1</h2><p>Python</p></article>\n  <article><h2>Kart 2</h2><p>HTML</p></article>\n  <article><h2>Kart 3</h2><p>SQL</p></article>\n</section>\n',
      hints: ['.grid kuralına display: grid; gap: 12px; ekle.', 'grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); kullan ve 3 <article> yaz.', 'Örnek çözümü inceleyebilirsin.'],
      visualChecks(code) {
        const doc = new DOMParser().parseFromString(code, 'text/html');
        return [
          { name: 'CSS display: grid', ok: /display\s*:\s*grid/i.test(code), detail: '.grid kapsayıcısında display: grid olmalı.' },
          { name: 'En az 3 <article> kartı', ok: doc.querySelectorAll('article').length >= 3, detail: '3 kart bekleniyor.' },
          { name: 'Boşluk (gap) tanımı', ok: /\bgap\s*:/i.test(code), detail: 'Kartlar arası gap boşluğu tanımlanmalı.' }
        ];
      }
    },
    {
      id: 'html-smart-3', lang: 'html', level: 'İleri', mode: 'smart', topic: 'Erişilebilir Form Tasarımı',
      title: 'HTML/CSS Görev (İleri): Erişilebilir Öğrenci Formu',
      desc: '<form> içinde <label for="..."> ile bağlı <input required> ve <button type="submit"> bulunan erişilebilir kayıt formu oluştur.',
      targetHtml: '<style>body{margin:0;padding:18px;font:14px/1.5 system-ui;background:#f8fafc;color:#0f172a}form{max-width:320px;margin:auto;background:#fff;padding:16px;border:1px solid #cbd5e1;border-radius:12px;display:grid;gap:8px}label{font-weight:700}input{padding:8px;border:1px solid #94a3b8;border-radius:8px}button{padding:9px;border:0;border-radius:8px;background:#4f46e5;color:#fff;font-weight:700}</style><form><label for="ad">Ad Soyad</label><input id="ad" type="text" required placeholder="Ada Yılmaz"><button type="submit">Kaydet</button></form>',
      inputSpec: 'Semantik <form>, <label for>, <input id required>, <button type="submit">',
      expectedOutput: 'Ekran okuyucu uyumlu doğrulamalı öğrenci kayıt formu',
      criteria: '<form> + <label for> eşleşmesi (40p) · required doğrulaması (30p) · submit düğmesi (30p)',
      starter: '<form>\n  <!-- label, required input ve submit button ekle -->\n</form>\n',
      solution: '<form>\n  <label for="ad">Ad Soyad</label>\n  <input id="ad" type="text" required placeholder="Ada Yılmaz">\n  <button type="submit">Kaydet</button>\n</form>\n',
      hints: ['<label for="ad"> ile <input id="ad" required> öğelerini eşleştir.', '<button type="submit">Kaydet</button> ekle.', 'Örnek çözümü inceleyebilirsin.'],
      visualChecks(code) {
        const doc = new DOMParser().parseFromString(code, 'text/html');
        const lbl = doc.querySelector('label[for]');
        const inp = lbl && doc.getElementById(lbl.getAttribute('for'));
        return [
          { name: '<form> kapsayıcısı', ok: !!doc.querySelector('form'), detail: 'Geçerli <form> etiketi olmalı.' },
          { name: '<label for> ↔ <input id> bağı', ok: Boolean(lbl && inp), detail: 'label for özniteliği input id ile eşleşmeli.' },
          { name: 'required + submit düğmesi', ok: Boolean(doc.querySelector('input[required]') && doc.querySelector('button[type="submit"]')), detail: 'required girdi ve submit düğmesi bulunmalı.' }
        ];
      }
    },
    // JS Orta & İleri
    {
      id: 'js-smart-2', lang: 'js', level: 'Orta', mode: 'smart', topic: 'JS Dizi Dönüşümü',
      title: 'JS Görev (Orta): KDV Dahil Toplam Hesabı',
      desc: '[100, 200, 50] fiyat dizisindeki tüm ürünlerin %20 KDV dahil toplam tutarını (420) console.log() ile yazdır.',
      inputSpec: 'fiyatlar = [100, 200, 50], KDV = %20',
      expectedOutput: '420',
      criteria: 'Doğru toplam ve %20 KDV hesabı (100p — döngü veya reduce kabul edilir)',
      starter: 'const fiyatlar = [100, 200, 50];\n// %20 KDV dahil toplamı (420) yazdır\n',
      solution: 'const fiyatlar = [100, 200, 50];\nconst toplam = fiyatlar.reduce((s, f) => s + f * 1.2, 0);\nconsole.log(Math.round(toplam));\n',
      hints: ['Önce fiyatları topla (350), sonra 1.2 ile çarp (420).', 'Math.round(...) ondalık sapmaları önler.', 'console.log(Math.round(fiyatlar.reduce((s,f)=>s+f,0)*1.2));'],
      expectedOut: '420'
    },
    {
      id: 'js-smart-3', lang: 'js', level: 'İleri', mode: 'smart', topic: 'JS Nesne Analizi',
      title: 'JS Görev (İleri): En Yüksek Puanlı Öğrenciyi Bul',
      desc: 'Verilen öğrenci nesne dizisinde notu en yüksek öğrencinin adını ("Zeynep") console.log() ile yazdır.',
      inputSpec: 'ogrenciler = [{ad:"Ada",not:88},{ad:"Zeynep",not:96},{ad:"Mert",not:74}]',
      expectedOutput: 'Zeynep',
      criteria: 'Nesne dizisinde maksimum notlu kaydın dinamik bulunması (100p)',
      starter: 'const ogrenciler = [{ ad: "Ada", not: 88 }, { ad: "Zeynep", not: 96 }, { ad: "Mert", not: 74 }];\n// En yüksek notlu öğrencinin adını yazdır\n',
      solution: 'const ogrenciler = [{ ad: "Ada", not: 88 }, { ad: "Zeynep", not: 96 }, { ad: "Mert", not: 74 }];\nconst birinci = ogrenciler.reduce((a, b) => b.not > a.not ? b : a);\nconsole.log(birinci.ad);\n',
      hints: ['reduce veya for döngüsüyle en yüksek .not değerine sahip nesneyi tut.', 'Sonunda nesnenin .ad özelliğini yazdır.', 'console.log(birinci.ad);'],
      expectedOut: 'Zeynep'
    },
    // SQL Orta & İleri
    {
      id: 'sql-smart-2', lang: 'sql', level: 'Orta', mode: 'smart', topic: 'SQL Gruplama (GROUP BY)',
      title: 'SQL Görev (Orta): Kulüp Bazlı Öğrenci Sayısı',
      desc: 'ogrenciler tablosunda her kulüpteki (kulup) öğrenci sayısını COUNT(*) AS kisi şeklinde GROUP BY ile listele.',
      inputSpec: 'Tablo: ogrenciler (id, ad, sinif, notu, kulup)',
      expectedOutput: '4 farklı kulüp satırı (kulup, kisi)',
      criteria: 'GROUP BY kulup ve COUNT(*) toplulaştırması (100p)',
      starter: 'SELECT kulup, COUNT(*) AS kisi\nFROM ogrenciler\n-- Gruplama ekle\n',
      solution: 'SELECT kulup, COUNT(*) AS kisi\nFROM ogrenciler\nGROUP BY kulup;\n',
      hints: ['Sütuna göre gruplamak için GROUP BY kulup ekle.', 'SELECT kulup, COUNT(*) AS kisi FROM ogrenciler GROUP BY kulup;', 'GROUP BY kulup;'],
      sqlCheck(rows) {
        const ok = Array.isArray(rows) && rows.length === 4 && rows.every(r => r.kulup && Number(r.kisi) >= 1);
        return { ok, detail: ok ? '4 kulüp ve öğrenci sayıları doğru gruplandı!' : '4 kulüp satırı ve kisi sütunu bekleniyor.' };
      }
    },
    {
      id: 'sql-smart-3', lang: 'sql', level: 'İleri', mode: 'smart', topic: 'SQL Filtreleme + Sıralama + Limit',
      title: 'SQL Görev (İleri): 80+ Notlu En Başarılı İlk 2 Öğrenci',
      desc: 'ogrenciler tablosundan notu 80 ve üzeri (WHERE notu >= 80) olan öğrenciler arasından en yüksek puanlı ilk 2 öğrencinin ad ve notu sütunlarını ORDER BY + LIMIT ile getir.',
      inputSpec: 'Tablo: ogrenciler (6 kayıt — WHERE notu >= 80, ORDER BY notu DESC, LIMIT 2)',
      expectedOutput: '2 satır: Zeynep (96), Ada (92)',
      criteria: 'WHERE notu >= 80 filtresi (35p) · ORDER BY notu DESC (35p) · LIMIT 2 (30p)',
      starter: 'SELECT ad, notu\nFROM ogrenciler\n-- WHERE, ORDER BY ve LIMIT ekle\n',
      solution: 'SELECT ad, notu\nFROM ogrenciler\nWHERE notu >= 80\nORDER BY notu DESC\nLIMIT 2;\n',
      hints: ['Önce WHERE notu >= 80 ile filtrele.', 'Ardından ORDER BY notu DESC ve LIMIT 2 ekle.', 'SELECT ad, notu FROM ogrenciler WHERE notu >= 80 ORDER BY notu DESC LIMIT 2;'],
      sqlCheck(rows) {
        const curCode = ($('csCode')?.value || '');
        const hasWhere = /\bWHERE\b/i.test(curCode);
        const ok = hasWhere && Array.isArray(rows) && rows.length === 2 && rows[0].ad === 'Zeynep' && rows[1].ad === 'Ada';
        return { ok, detail: ok ? 'WHERE filtresi + azalan sıralama + LIMIT 2 tam doğrulukla çalıştı!' : (!hasWhere ? 'İleri seviye gereği WHERE filtresi de eklemelisin.' : 'WHERE notu >= 80 ORDER BY notu DESC LIMIT 2 ile Zeynep ve Ada bekleniyor.') };
      }
    },
    // ARDUINO/ESP32 Orta & İleri
    {
      id: 'board-smart-2', lang: 'board', level: 'Orta', mode: 'smart', topic: 'Arduino PWM Kontrolü',
      title: 'Arduino/ESP32 Görev (Orta): Potansiyometre ile PWM Parlaklık',
      desc: 'A0 pininden analogRead ile okunan değeri map(val, 0, 1023, 0, 255) ile dönüştürüp D9 pinine analogWrite ile uygula.',
      inputSpec: 'A0 analog sensör (0–1023), D9 PWM LED çıkışı (0–255)',
      expectedOutput: 'analogRead(A0) → map(...) → analogWrite(9, ...)',
      criteria: 'pinMode(9, OUTPUT) (30p) · analogRead + map (40p) · analogWrite (30p)',
      starter: 'void setup() {\n  pinMode(9, OUTPUT);\n}\nvoid loop() {\n  // analogRead, map ve analogWrite ekle\n}\n',
      solution: 'void setup() {\n  pinMode(9, OUTPUT);\n}\nvoid loop() {\n  int v = analogRead(A0);\n  int pwm = map(v, 0, 1023, 0, 255);\n  analogWrite(9, pwm);\n}\n',
      hints: ['int v = analogRead(A0); ile analog değeri oku.', 'map(v, 0, 1023, 0, 255) ve analogWrite(9, pwm); ekle.', 'Örnek çözümü inceleyebilirsin.'],
      simChecks: [/analogRead\s*\(/, /map\s*\(/, /analogWrite\s*\(\s*9\s*,/]
    },
    {
      id: 'board-smart-3', lang: 'board', level: 'İleri', mode: 'smart', topic: 'Millis Gecikmesiz Zamanlama',
      title: 'Arduino/ESP32 Görev (İleri): millis() ile Gecikmesiz Blink',
      desc: 'delay() kullanmadan millis() farkı >= 500 olduğunda LED durumunu tersleyen bloklamasız zamanlayıcı yaz.',
      inputSpec: 'unsigned long son = 0; bool durum = false; LED = 2',
      expectedOutput: 'delay() olmadan 500 ms periyotlu digitalWrite(2, durum)',
      criteria: 'millis() fark koşulu (50p) · durum tersleme ve digitalWrite (50p)',
      starter: 'unsigned long son = 0;\nbool durum = false;\nvoid setup() { pinMode(2, OUTPUT); }\nvoid loop() {\n  // millis() - son >= 500 koşulunu kur\n}\n',
      solution: 'unsigned long son = 0;\nbool durum = false;\nvoid setup() { pinMode(2, OUTPUT); }\nvoid loop() {\n  if (millis() - son >= 500) {\n    son = millis();\n    durum = !durum;\n    digitalWrite(2, durum);\n  }\n}\n',
      hints: ['if (millis() - son >= 500) koşulunu kur.', 'Koşul içinde son = millis(); durum = !durum; digitalWrite(2, durum); yaz.', 'Örnek çözümü inceleyebilirsin.'],
      simChecks: [/millis\s*\(\s*\)/, /digitalWrite\s*\(/, /!durum|durum\s*=\s*!/]
    },
    // C# Orta & İleri
    {
      id: 'cs-smart-2', lang: 'forms', level: 'Orta', mode: 'smart', topic: 'C# Koşul & Ortalama',
      title: 'C# Görev (Orta): Sınav Ortalaması ve Geçti/Kaldı',
      desc: 'İki sınav notunun ortalamasını hesaplayıp 50 ve üzeriyse "Geçti", değilse "Kaldı" yazdıran C# karar yapısını kur.',
      inputSpec: 'int n1 = 60, n2 = 80;',
      expectedOutput: 'Geçti',
      criteria: 'Ortalama hesabı (40p) · if/else koşulu (30p) · Console.WriteLine (30p)',
      starter: 'using System;\nclass Program {\n  static void Main() {\n    int n1 = 60, n2 = 80;\n    // Ortalama ve if/else ekle\n  }\n}\n',
      solution: 'using System;\nclass Program {\n  static void Main() {\n    int n1 = 60, n2 = 80;\n    int ort = (n1 + n2) / 2;\n    Console.WriteLine(ort >= 50 ? "Geçti" : "Kaldı");\n  }\n}\n',
      hints: ['Parantez önceliğine dikkat et: (n1 + n2) / 2.', 'if (ort >= 50) veya üçlü operatör kullan.', 'Console.WriteLine(ort >= 50 ? "Geçti" : "Kaldı");'],
      simChecks: [/\+\s*n2|\/\s*2/, /50/, /Console\.WriteLine\s*\(/]
    },
    {
      id: 'cs-smart-3', lang: 'forms', level: 'İleri', mode: 'smart', topic: 'C# Sınıf & Metot',
      title: 'C# Görev (İleri): Ogrenci Sınıfı ve Durum Metodu',
      desc: 'Ad ve Notu özellikleri ile Durum() metodu olan Ogrenci sınıfı tanımlayıp new Ogrenci() ile nesne oluştur.',
      inputSpec: 'class Ogrenci { string Ad; int Notu; string Durum() }',
      expectedOutput: 'Nesne oluşturulup Console.WriteLine ile durum yazdırılır',
      criteria: 'class Ogrenci tanımı (40p) · metot/özellik (30p) · new ile örnekleme (30p)',
      starter: 'using System;\nclass Ogrenci {\n  // Ad, Notu ve Durum() metodu ekle\n}\nclass Program {\n  static void Main() {\n    // new Ogrenci() oluştur\n  }\n}\n',
      solution: 'using System;\nclass Ogrenci {\n  public string Ad = "Ada";\n  public int Notu = 90;\n  public string Durum() => Notu >= 50 ? "Geçti" : "Kaldı";\n}\nclass Program {\n  static void Main() {\n    var o = new Ogrenci();\n    Console.WriteLine(o.Ad + ": " + o.Durum());\n  }\n}\n',
      hints: ['class Ogrenci içine public string Ad ve public int Notu ekle.', 'Main içinde new Ogrenci() ile nesne üret.', 'Örnek çözümü inceleyebilirsin.'],
      simChecks: [/class\s+Ogrenci/, /new\s+Ogrenci\s*\(/, /Console\.WriteLine\s*\(/]
    },
    // JAVA Orta & İleri
    {
      id: 'java-smart-2', lang: 'java', level: 'Orta', mode: 'smart', topic: 'Java Döngü & Toplam',
      title: 'Java Görev (Orta): 1–20 Çift Sayılar Toplamı',
      desc: 'for döngüsüyle 1’den 20’ye (20 dahil) çift sayıların toplamını hesaplayıp System.out.println() ile yazdır.',
      inputSpec: 'Aralık: 1..20 (çift sayılar)',
      expectedOutput: '110',
      criteria: 'for döngüsü (40p) · çift kontrolü/2 adım (30p) · System.out.println (30p)',
      starter: 'public class Main {\n  public static void main(String[] args) {\n    int toplam = 0;\n    // 1..20 çift sayı toplamını yazdır\n  }\n}\n',
      solution: 'public class Main {\n  public static void main(String[] args) {\n    int toplam = 0;\n    for (int i = 2; i <= 20; i += 2) toplam += i;\n    System.out.println(toplam);\n  }\n}\n',
      hints: ['for (int i = 2; i <= 20; i += 2) veya i % 2 == 0 kullan.', 'Döngü bitince System.out.println(toplam); yaz.', 'Örnek çözümü inceleyebilirsin.'],
      simChecks: [/\bfor\s*\(/, /20/, /System\.out\.println\s*\(/]
    },
    {
      id: 'java-smart-3', lang: 'java', level: 'İleri', mode: 'smart', topic: 'Java Metot & Dizi',
      title: 'Java Görev (İleri): Ortalama Hesaplayan Statik Metot',
      desc: 'int[] dizisi alıp double ortalama döndüren static double ortalama(int[] d) metodunu yaz ve main içinden çağır.',
      inputSpec: 'int[] notlar = {80, 90, 100};',
      expectedOutput: '90.0',
      criteria: 'static double metot imzası (40p) · döngü/return (40p) · main çağrısı (20p)',
      starter: 'public class Main {\n  // static double ortalama(int[] d) yaz\n  public static void main(String[] args) {\n    int[] notlar = {80, 90, 100};\n  }\n}\n',
      solution: 'public class Main {\n  static double ortalama(int[] d) {\n    double t = 0;\n    for (int x : d) t += x;\n    return t / d.length;\n  }\n  public static void main(String[] args) {\n    int[] notlar = {80, 90, 100};\n    System.out.println(ortalama(notlar));\n  }\n}\n',
      hints: ['static double ortalama(int[] d) metodunu tanımla.', 'return t / d.length; ile sonucu döndür.', 'System.out.println(ortalama(notlar));'],
      simChecks: [/static\s+double\s+ortalama/, /\breturn\b/, /System\.out\.println\s*\(/]
    },
    // KOTLIN Orta & İleri
    {
      id: 'kt-smart-2', lang: 'kotlin', level: 'Orta', mode: 'smart', topic: 'Kotlin when Koşulu',
      title: 'Kotlin Görev (Orta): when ile Harf Notu',
      desc: 'puan = 85 için when ifadesiyle 85+ "AA", 70+ "BB", diğerleri "CC" döndürüp println() ile yazdır.',
      inputSpec: 'val puan = 85',
      expectedOutput: 'AA',
      criteria: 'when ifadesi (50p) · sınır değerleri (>=85, >=70) (30p) · println (20p)',
      starter: 'fun main() {\n  val puan = 85\n  // when ile harf notunu hesaplayıp yazdır\n}\n',
      solution: 'fun main() {\n  val puan = 85\n  val harf = when {\n    puan >= 85 -> "AA"\n    puan >= 70 -> "BB"\n    else -> "CC"\n  }\n  println(harf)\n}\n',
      hints: ['val harf = when { puan >= 85 -> "AA" ... else -> "CC" } yapısını kullan.', 'println(harf) ile sonucu yazdır.', 'Örnek çözümü inceleyebilirsin.'],
      simChecks: [/\bwhen\b/, /->/, /println\s*\(/]
    },
    {
      id: 'kt-smart-3', lang: 'kotlin', level: 'İleri', mode: 'smart', topic: 'Kotlin Koleksiyon Zinciri',
      title: 'Kotlin Görev (İleri): Liste Filtrele ve Topla',
      desc: 'listOf(40, 75, 90, 30, 85) listesindeki 50 ve üzeri notları .filter { ... } ile seçip .sum() toplamını yazdır.',
      inputSpec: 'notlar = listOf(40, 75, 90, 30, 85)',
      expectedOutput: '250',
      criteria: 'listOf tanımı (25p) · .filter { it >= 50 } (45p) · .sum() ve println (30p)',
      starter: 'fun main() {\n  val notlar = listOf(40, 75, 90, 30, 85)\n  // filter ve sum ile 50+ toplamını yazdır\n}\n',
      solution: 'fun main() {\n  val notlar = listOf(40, 75, 90, 30, 85)\n  val toplam = notlar.filter { it >= 50 }.sum()\n  println(toplam)\n}\n',
      hints: ['notlar.filter { it >= 50 } geçen notları seçer.', '.sum() ile toplayıp println() yap.', 'println(notlar.filter { it >= 50 }.sum())'],
      simChecks: [/\.filter\s*\{/, /\.sum\s*\(\s*\)/, /println\s*\(/]
    },
    // PHP Orta & İleri
    {
      id: 'php-smart-2', lang: 'php', level: 'Orta', mode: 'smart', topic: 'PHP Dizi & Foreach',
      title: 'PHP Görev (Orta): Foreach ile Toplam Hesapla',
      desc: '$fiyatlar = [20, 35, 45]; dizisindeki tüm değerleri foreach döngüsüyle toplayıp echo ile yazdır.',
      inputSpec: '$fiyatlar = [20, 35, 45]',
      expectedOutput: '100',
      criteria: 'foreach döngüsü (50p) · $toplam biriktirme ve echo (50p)',
      starter: '<?php\n$fiyatlar = [20, 35, 45];\n$toplam = 0;\n// foreach ile toplayıp echo yap\n?>\n',
      solution: '<?php\n$fiyatlar = [20, 35, 45];\n$toplam = 0;\nforeach ($fiyatlar as $f) { $toplam += $f; }\necho $toplam;\n?>\n',
      hints: ['foreach ($fiyatlar as $f) { $toplam += $f; } yaz.', 'Döngü sonrası echo $toplam; ekle.', 'Örnek çözümü inceleyebilirsin.'],
      simChecks: [/\bforeach\s*\(/, /\$toplam/, /\becho\b/]
    },
    {
      id: 'php-smart-3', lang: 'php', level: 'İleri', mode: 'smart', topic: 'PHP Fonksiyon & Güvenli Çıktı',
      title: 'PHP Görev (İleri): XSS Korumalı Karşılama Fonksiyonu',
      desc: 'Kullanıcı adını htmlspecialchars() ile temizleyip döndüren function selamla($ad) fonksiyonunu yaz ve echo ile çağır.',
      inputSpec: '$ad = "Ada"',
      expectedOutput: 'Merhaba, Ada!',
      criteria: 'function tanımı (35p) · htmlspecialchars() güvenliği (40p) · return/echo (25p)',
      starter: '<?php\n// function selamla($ad) tanımla (htmlspecialchars kullan)\n?>\n',
      solution: '<?php\nfunction selamla($ad) {\n  return "Merhaba, " . htmlspecialchars($ad, ENT_QUOTES, "UTF-8") . "!";\n}\necho selamla("Ada");\n?>\n',
      hints: ['function selamla($ad) { ... } içinde htmlspecialchars($ad) kullan.', 'Metinleri PHP’de nokta (.) operatörüyle birleştir.', 'echo selamla("Ada");'],
      simChecks: [/\bfunction\s+selamla\s*\(/, /htmlspecialchars\s*\(/, /\becho\b/]
    }
  ];

  // v4.5 / v4.6: Harici modüler görev paketlerini (tasks-v45-*.js, tasks-v46-*.js) tekilleştirerek birleştir ve MEB / süre / Circuit Lab / simülatör meta verilerini standartlaştır
  (function mergeExternalTasks() {
    const seen = new Set(TASKS.map(t => t.id));
    [window.LC_TASKS_V45, window.LC_TASKS_V46].forEach(pack => {
      if (Array.isArray(pack)) {
        pack.forEach(t => {
          if (t && t.id && !seen.has(t.id)) { seen.add(t.id); TASKS.push(t); }
        });
      }
    });
    const boardExpMap = {
      'board-smart-1': 'LED Blink',
      'board-bug-1': 'Dahili LED Blink',
      'board-fill-1': 'LED Blink',
      'board-smart-2': 'Potansiyometre / PWM',
      'board-smart-3': 'Millis ile gecikmesiz LED'
    };
    // Resmî MEB Bilişim Teknolojileri Alanı (Planlar.rar / mesleki-data-*.js) ders & sınıf eşleşmesi.
    // DÜRÜSTLÜK KURALI: Otomatik üretilmiş sentetik kodlar (BT.x.y.z, NTP.x vb.) resmî doğrulanmış MEB kodu olarak sunulmaz!
    const officialMebCourseByLang = {
      python: 'Programlama Temelleri (9. Sınıf)',
      html: 'Web Tabanlı Uygulama Geliştirme (11. Sınıf)',
      js: 'Web Tabanlı Uygulama Geliştirme (11. Sınıf)',
      sql: 'Web Tabanlı Uygulama Geliştirme (11. Sınıf) · Veri Tabanı',
      board: 'Robotik ve Kodlama (10. Sınıf) / Nesnelerin İnterneti (Seçmeli)',
      forms: 'Nesne Tabanlı Programlama (10. Sınıf)',
      java: 'Nesne Tabanlı Programlama (10. Sınıf)',
      kotlin: 'Mobil Uygulamalar (11. Sınıf)',
      php: 'Web Programcılığı (Seçmeli)'
    };
    const syntheticCodeRe = /^(?:BT|NTP|VTYS|MU|WP|PT|RK|IOT|WT|AR|SQL|PY)\.\d+(?:\.\d+)*\s*(?:[—–-]\s*)?/i;
    const defaultDur = { Başlangıç: 10, Orta: 15, İleri: 20 };
    const simLangs = new Set(['board', 'forms', 'java', 'kotlin', 'php']);
    TASKS.forEach(t => {
      if (t.lang === 'board' && !t.circuitExp) t.circuitExp = boardExpMap[t.id] || 'LED Blink';
      if (simLangs.has(t.lang)) t.simulatorOnly = true;
      if (!t.durationMin) t.durationMin = defaultDur[t.level] || 15;
      t.mebCourse = officialMebCourseByLang[t.lang] || 'Bilişim Teknolojileri Alanı';
      if (!t.mebVerified) {
        // Sentetik otomatik kod öneklerini temizle; yalnızca doğrulanmış ders + konu eşleşmesini göster
        const cleaned = String(t.mebCode || '').replace(syntheticCodeRe, '').trim();
        t.mebVerified = false;
        t.mebCode = t.mebCourse + ' — ' + (cleaned || t.topic || 'Uygulamalı Beceri');
      }
    });
  })();

  // ==================== ÇOK DOSYALI PROJE ŞABLONLARI (9 DİLİN TAMAMI) ====================
  const PROJECT_TEMPLATES = {
    python: {
      name: 'Python Projesi',
      active: 'main.py',
      files: {
        'main.py': '# LittleCode Code Studio — Python\nsayi1 = 24\nsayi2 = 8\n\nsonuc = sayi1 + sayi2\nprint("Toplam:", sonuc)\nprint("Çarpım:", sayi1 * sayi2)\n',
        'notlar.txt': 'Proje Notları:\n- sayi1 ve sayi2 değerlerini değiştirip deneyebilirsin.\n'
      }
    },
    html: {
      name: 'Mini Web Sitesi Projesi',
      active: 'index.html',
      files: {
        'index.html': '<!DOCTYPE html>\n<html lang="tr">\n<head>\n  <meta charset="utf-8">\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <main class="kutu">\n    <h1>LittleCode Web Stüdyosu</h1>\n    <p id="mesaj">Düğmeye tıklayarak etkileşimi dene.</p>\n    <button id="btn" type="button">Selamla</button>\n  </main>\n  <script src="script.js"></script>\n</body>\n</html>\n',
        'style.css': 'body {\n  font-family: system-ui, sans-serif;\n  background: #f3f1ff;\n  padding: 28px;\n  color: #1a203a;\n}\n.kutu {\n  max-width: 420px;\n  margin: auto;\n  background: #fff;\n  padding: 24px;\n  border-radius: 18px;\n  box-shadow: 0 10px 25px rgba(104,69,229,.12);\n}\nbutton {\n  background: #6845e5;\n  color: #fff;\n  border: 0;\n  padding: 10px 18px;\n  border-radius: 10px;\n  font-weight: 700;\n  cursor: pointer;\n}\n',
        'script.js': 'let sayac = 0;\ndocument.getElementById("btn").onclick = function () {\n  sayac++;\n  document.getElementById("mesaj").textContent = "Tıklama sayısı: " + sayac;\n};\n'
      }
    },
    js: {
      name: 'JavaScript Algoritma Projesi',
      active: 'app.js',
      files: {
        'app.js': '// İzole Web Worker JavaScript Ortamı\nconst puanlar = [82, 95, 74, 100, 88];\nconst toplam = puanlar.reduce((a, b) => a + b, 0);\nconsole.log("Ortalama:", toplam / puanlar.length);\n'
      }
    },
    sql: {
      name: 'Okul Veritabanı Projesi',
      active: 'sorgu.sql',
      files: {
        'sorgu.sql': '-- Hazır Tablo: ogrenciler (id, ad, sinif, notu, kulup)\nSELECT sinif, COUNT(*) AS kisi, AVG(notu) AS ortalama\nFROM ogrenciler\nGROUP BY sinif\nORDER BY ortalama DESC;\n'
      }
    },
    board: {
      name: 'Arduino / ESP32 LED Projesi',
      active: 'sketch.ino',
      files: {
        'sketch.ino': '// Eğitim Amaçlı Arduino/ESP32 Simülasyonu (Tam devre için Circuit Lab 4.3)\nconst int LED_PIN = 2;\nvoid setup() {\n  pinMode(LED_PIN, OUTPUT);\n  Serial.begin(115200);\n}\nvoid loop() {\n  digitalWrite(LED_PIN, HIGH);\n  Serial.println("LED acik");\n  delay(500);\n}\n'
      }
    },
    forms: {
      name: 'C# Konsol Projesi (Simülatör)',
      active: 'Program.cs',
      files: {
        'Program.cs': '// C# Eğitim Simülatörü (Sunucu derleyicisi değil)\nusing System;\nclass Program {\n  static void Main() {\n    Console.WriteLine("Merhaba LittleCode C#");\n  }\n}\n'
      }
    },
    java: {
      name: 'Java Konsol Projesi (Simülatör)',
      active: 'Main.java',
      files: {
        'Main.java': '// Java Eğitim Simülatörü (Sunucu derleyicisi değil)\npublic class Main {\n  public static void main(String[] args) {\n    System.out.println("Merhaba LittleCode Java");\n  }\n}\n'
      }
    },
    kotlin: {
      name: 'Kotlin Projesi (Simülatör)',
      active: 'Main.kt',
      files: {
        'Main.kt': '// Kotlin Eğitim Simülatörü (Sunucu derleyicisi değil)\nfun main() {\n  println("Merhaba LittleCode Kotlin")\n}\n'
      }
    },
    php: {
      name: 'PHP Projesi (Simülatör)',
      active: 'index.php',
      files: {
        'index.php': '<?php\n// PHP Eğitim Simülatörü (Sunucu derleyicisi değil)\necho "Merhaba LittleCode PHP";\n?>\n'
      }
    }
  };

  // ==================== SÖZDİZİMİ RENKLENDİRME & EDİTÖR ====================
  function langForFile(fname) {
    const ext = (fname.split('.').pop() || '').toLowerCase();
    return { py: 'python', html: 'html', htm: 'html', css: 'css', js: 'js', sql: 'sql', ino: 'board', cs: 'forms', java: 'java', kt: 'kotlin', php: 'php' }[ext] || st.lang;
  }

  function highlightCode(src, lang) {
    let s = esc(src);
    if (lang === 'html') {
      return s
        .replace(/(&lt;!--[\s\S]*?--&gt;)/g, '<span class="tok-com">$1</span>')
        .replace(/(&lt;\/?[a-zA-Z][\w-]*)([\s\S]*?)(&gt;)/g, '<span class="tok-tag">$1</span>$2<span class="tok-tag">$3</span>');
    }
    const kw = {
      python: /\b(def|return|if|elif|else|for|while|in|range|import|from|as|class|try|except|break|continue|pass|True|False|None|and|or|not|print|input|int|float|str|len|sum|min|max|list)\b/g,
      js: /\b(const|let|var|function|return|if|else|for|while|class|try|catch|true|false|null|new|async|await|console)\b/g,
      sql: /\b(SELECT|FROM|WHERE|ORDER BY|GROUP BY|HAVING|LIMIT|INSERT|INTO|VALUES|CREATE|TABLE|UPDATE|SET|DELETE|AND|OR|AS|ASC|DESC|COUNT|AVG|SUM|MIN|MAX|DISTINCT|JOIN|ON|LIKE|BETWEEN)\b/gi,
      board: /\b(void|int|float|bool|const|String|if|else|for|while|return|HIGH|LOW|INPUT|OUTPUT|INPUT_PULLUP|setup|loop|pinMode|digitalWrite|digitalRead|analogRead|analogWrite|delay|Serial)\b/g
    }[lang] || /\b(if|else|for|while|return|int|string|String|void|public|private|class|function|val|var|fun|echo)\b/g;

    const placeholders = [];
    const stash = (m, cls) => {
      const idx = placeholders.length;
      placeholders.push('<span class="' + cls + '">' + m + '</span>');
      return '\u0001TOK' + idx.toString(36).toUpperCase().replace(/\d/g, d => 'GHIJKLMNOP'[Number(d)]) + '\u0002';
    };
    const tokenMap = new Map();
    const stashSafe = (m, cls) => {
      const k = '\u0001T' + String.fromCharCode(65 + Math.floor(placeholders.length / 26)) + String.fromCharCode(65 + (placeholders.length % 26)) + '\u0002';
      placeholders.push(k);
      tokenMap.set(k, '<span class="' + cls + '">' + m + '</span>');
      return k;
    };
    s = s.replace(/(&quot;(?:\\.|[^&]|&(?!quot;))*?&quot;|&#39;(?:\\.|[^&]|&(?!#39;))*?&#39;)/g, m => stashSafe(m, 'tok-str'));
    if (lang === 'python') s = s.replace(/(#[^\n]*)/g, m => stashSafe(m, 'tok-com'));
    else if (lang === 'sql') s = s.replace(/(--[^\n]*)/g, m => stashSafe(m, 'tok-com'));
    else s = s.replace(/(\/\/[^\n]*)/g, m => stashSafe(m, 'tok-com'));
    s = s.replace(kw, '<span class="tok-kw">$1</span>');
    s = s.replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="tok-num">$1</span>');
    return s.replace(/\u0001T[A-Z]{2}\u0002/g, k => tokenMap.get(k) || k);
  }

  let curTask = null;
  let examTimerInt = null;
  let examSecondsLeft = 0;
  let examLocks = { hints: false, intellisense: false, solution: false };
  let folded = false;
  let activeWorker = null;
  let runSeq = 0;
  const breakpoints = {}; // { filename: Set<lineNumber> }
  let dbgSteps = [];
  let dbgIndex = -1;

  function getFileBps(fn) {
    if (!breakpoints[fn]) breakpoints[fn] = new Set();
    return breakpoints[fn];
  }

  function applyFontSize() {
    document.documentElement.style.setProperty('--cs-fs', st.fontSize + 'px');
    if ($('csFontSize')) $('csFontSize').value = st.fontSize;
  }

  function renderGutter() {
    const code = st.files[st.activeFile] ?? '';
    const lines = Math.max(1, code.split('\n').length);
    const bps = getFileBps(st.activeFile);
    const curDbgLine = dbgSteps[dbgIndex]?.line || -1;
    let html = '';
    for (let i = 1; i <= lines; i++) {
      html += '<div class="cs-gline' + (bps.has(i) ? ' bp' : '') + (curDbgLine === i ? ' dbg-cur' : '') + '" data-gline="' + i + '" title="Breakpoint ekle/kaldır (Satır ' + i + ')">' + i + '</div>';
    }
    $('csGutter').innerHTML = html;
  }

  function renderEditorState() {
    const ed = $('csCode');
    const code = st.files[st.activeFile] ?? '';
    if (ed.value !== code) ed.value = code;
    const fl = langForFile(st.activeFile);
    $('csHighlight').innerHTML = highlightCode(code + '\n', fl);
    renderGutter();
    $('csLangBadge').textContent = ({ python: 'Python', html: 'HTML', css: 'CSS', js: 'JavaScript', sql: 'SQL', board: 'Arduino C++', forms: 'C#', java: 'Java', kotlin: 'Kotlin', php: 'PHP' }[fl] || fl);
    updateCursorStatus();
    if (!examLocks.intellisense && window.LCCodeAssist) {
      window.LCCodeAssist.attach(ed, fl, () => 'esp');
    }
  }

  function updateCursorStatus() {
    const ed = $('csCode');
    const before = ed.value.slice(0, ed.selectionStart);
    const parts = before.split('\n');
    $('csCursorPos').textContent = 'Satır ' + parts.length + ', Sütun ' + (parts[parts.length - 1].length + 1);
  }

  function renderFileTreeAndTabs() {
    const names = Object.keys(st.files);
    if (!names.length) { st.files['main.py'] = ''; st.activeFile = 'main.py'; }
    if (!st.files.hasOwnProperty(st.activeFile)) st.activeFile = Object.keys(st.files)[0];

    $('csProjectName').value = st.projectName;
    $('csFileList').innerHTML = Object.keys(st.files).map(fn =>
      '<div class="cs-file-item' + (fn === st.activeFile ? ' active' : '') + '" data-open-file="' + esc(fn) + '">' +
        '<span>📄 ' + esc(fn) + '</span>' +
        (Object.keys(st.files).length > 1 ? '<button type="button" class="cs-file-del" data-del-file="' + esc(fn) + '" title="Dosyayı sil">✕</button>' : '') +
      '</div>'
    ).join('');

    $('csTabsBar').innerHTML = Object.keys(st.files).map(fn =>
      '<button type="button" class="cs-tab' + (fn === st.activeFile ? ' active' : '') + '" data-tab-file="' + esc(fn) + '">' + esc(fn) + '</button>'
    ).join('');

    $('csFileList').querySelectorAll('[data-open-file]').forEach(el => {
      el.onclick = e => {
        if (e.target.closest('[data-del-file]')) return;
        st.activeFile = el.dataset.openFile;
        saveStore();
        renderFileTreeAndTabs();
        renderEditorState();
      };
    });
    $('csFileList').querySelectorAll('[data-del-file]').forEach(btn => {
      btn.onclick = () => {
        const fn = btn.dataset.delFile;
        if (Object.keys(st.files).length <= 1) return;
        delete st.files[fn];
        if (st.activeFile === fn) st.activeFile = Object.keys(st.files)[0];
        saveStore();
        renderFileTreeAndTabs();
        renderEditorState();
      };
    });
    $('csTabsBar').querySelectorAll('[data-tab-file]').forEach(btn => {
      btn.onclick = () => {
        st.activeFile = btn.dataset.tabFile;
        saveStore();
        renderFileTreeAndTabs();
        renderEditorState();
      };
    });
  }

  function updateEngineInfo() {
    const lang = st.activeLanguage || st.lang || 'python';
    const cfg = LANG_CONFIG[lang] || LANG_CONFIG.python;
    const pyMode = st.pyEngine === 'edu'
      ? '⚡ Eğitim Yorumlayıcısı (Hızlı / Çevrimdışı — kısıtlı Python alt kümesi)'
      : (pyodideReady
        ? '🐍 Gerçek Pyodide 0.27.4 (CPython WASM — Web Worker hazır)'
        : '🐍 Gerçek Pyodide 0.27.4 (CPython WASM — ilk çalıştırmada yüklenir)');
    $('csEngineLabel').textContent = lang === 'python' ? pyMode : cfg.badge;
    if ($('csLangEngineBadge')) $('csLangEngineBadge').textContent = lang === 'python' ? (st.pyEngine === 'edu' ? '⚡ Python Eğitim Motoru' : '🐍 Python (Pyodide WASM)') : cfg.badge;
    $('csStdinWrap').hidden = lang !== 'python';
    $('csPreviewDevices').hidden = lang !== 'html';
    if ($('csPyEngineWrap')) $('csPyEngineWrap').hidden = lang !== 'python';
    if ($('csPySampleBtn')) $('csPySampleBtn').hidden = lang !== 'python';
    if ($('csCircuitLabLink')) {
      $('csCircuitLabLink').hidden = lang !== 'board';
      const expQ = (lang === 'board' && curTask?.circuitExp) ? ('?exp=' + encodeURIComponent(curTask.circuitExp)) : '';
      $('csCircuitLabLink').href = 'circuit-lab/index.html' + expQ;
      $('csCircuitLabLink').textContent = (lang === 'board' && curTask?.circuitExp)
        ? ('⚡ Circuit Lab: ' + curTask.circuitExp + ' →')
        : '⚡ Circuit Lab 4.3’te Devreyi Kur →';
    }
    if ($('csPersonalBtn')) $('csPersonalBtn').hidden = lang !== 'python';
    if ($('csDebugBtn')) $('csDebugBtn').hidden = !['python', 'js'].includes(lang);
    if ($('csPyEngine')) $('csPyEngine').value = st.pyEngine === 'edu' ? 'edu' : 'pyodide';
    const outTabBtn = document.querySelector('.cs-rtab[data-rtab="output"]');
    if (outTabBtn) outTabBtn.textContent = cfg.outTab;
    if ($('csLang')) $('csLang').value = lang;
    document.querySelectorAll('[data-cs-lang]').forEach(btn => {
      const on = btn.dataset.csLang === lang;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-checked', String(on));
    });
    document.querySelectorAll('.cs-mode-btn').forEach(btn => {
      const m = btn.dataset.csMode;
      const supported = cfg.modes.includes(m);
      btn.disabled = !supported;
      btn.title = supported ? '' : (MODE_REASONS[m] || (cfg.name + ' dilinde bu mod desteklenmiyor.'));
    });
    renderLangExamplesSelect(lang);
    updateAdaptiveBadge();
    if ($('csMiniTopicDrawer') && !$('csMiniTopicDrawer').hidden) renderMiniTopicDrawer(lang);
  }

  function saveCurrentLangDraft() {
    if (st.mode !== 'free' && st.mode !== 'project') return;
    const lang = st.activeLanguage || st.lang || 'python';
    st.langDrafts = st.langDrafts || {};
    st.langDrafts[lang] = {
      projectName: st.projectName,
      activeFile: st.activeFile,
      files: { ...st.files }
    };
  }

  function resetTransientPanelsForLanguage(lang) {
    const cfg = LANG_CONFIG[lang] || LANG_CONFIG.python;
    curTask = null;
    curTaskFails = 0;
    dbgSteps = [];
    dbgIndex = -1;
    if ($('csDebugBadge')) $('csDebugBadge').textContent = '0';
    if ($('csDbgLineBox')) $('csDbgLineBox').textContent = 'Hata ayıklamak için ▶ İzlemeyi Başlat düğmesine bas.';
    if ($('csDbgVars')) $('csDbgVars').innerHTML = '';
    if ($('csTestBadge')) $('csTestBadge').textContent = '0';
    if ($('csTestsBody')) $('csTestsBody').innerHTML = '<p class="muted">' + esc(cfg.name) + ' görev test sonuçları burada listelenir.</p>';
    if ($('csHintOut')) $('csHintOut').textContent = '';
    if ($('csQualityOut')) $('csQualityOut').innerHTML = '';
    if ($('csTargetTab')) $('csTargetTab').hidden = true;
    if ($('csTargetBody')) $('csTargetBody').innerHTML = '';
    if ($('csErrSummary')) $('csErrSummary').textContent = '✓ Sözdizimi temiz';
    if ($('csOutStatus')) { $('csOutStatus').textContent = 'Hazır (' + cfg.name + ')'; $('csOutStatus').className = 'cs-out-status'; }
    if ($('csOutputArea')) {
      $('csOutputArea').innerHTML = '<pre class="cs-console">' + esc(cfg.name) + ' çalışma alanı hazır. Çalıştırmak için ▶ Çalıştır (Ctrl+Enter) düğmesine bas.' + (cfg.isSimulator ? '\n[Not: ' + cfg.badge + ']' : '') + '</pre>';
    }
    if (window.LCCodeAssist && $('csCode')) {
      window.LCCodeAssist.attach($('csCode'), lang, () => 'esp');
    }
  }

  function switchLanguage(nextLang) {
    if (!LANG_CONFIG[nextLang]) return;
    const prevLang = st.activeLanguage || st.lang || 'python';
    langSessionSeq++;
    stopExecution(true);
    if (prevLang !== nextLang) saveCurrentLangDraft();
    st.activeLanguage = nextLang;
    st.lang = nextLang;
    const savedDraft = st.langDrafts && st.langDrafts[nextLang];
    if (savedDraft && savedDraft.files && Object.keys(savedDraft.files).length) {
      st.projectName = savedDraft.projectName || (PROJECT_TEMPLATES[nextLang]?.name || nextLang);
      st.files = { ...savedDraft.files };
      st.activeFile = savedDraft.activeFile && st.files[savedDraft.activeFile] !== undefined ? savedDraft.activeFile : Object.keys(st.files)[0];
    } else {
      const tpl = PROJECT_TEMPLATES[nextLang] || PROJECT_TEMPLATES.python;
      st.projectName = tpl.name;
      st.files = { ...tpl.files };
      st.activeFile = tpl.active;
    }
    resetTransientPanelsForLanguage(nextLang);
    updateEngineInfo();
    renderFileTreeAndTabs();
    renderEditorState();
    saveStore();
    const cfg = LANG_CONFIG[nextLang];
    const targetMode = cfg.modes.includes(st.mode) ? st.mode : 'free';
    setMode(targetMode);
    if (nextLang === 'html' && (targetMode === 'free' || targetMode === 'project')) {
      renderHtmlPreview(buildHtmlBundle());
      $('csOutStatus').textContent = '✓ Canlı HTML/CSS/JS önizleme hazır';
      $('csOutStatus').className = 'cs-out-status ok';
    }
  }

  // ==================== GERÇEK PYODIDE 0.27.4 (CPYTHON WASM) WEB WORKER ====================
  const PYODIDE_INDEX_URL = 'https://cdn.jsdelivr.net/pyodide/v0.27.4/full/';
  const PYODIDE_WORKER_SRC = `
'use strict';
let pyodide = null;
let bootPromise = null;

async function ensurePyodide() {
  if (pyodide) return pyodide;
  if (!bootPromise) {
    bootPromise = (async () => {
      self.postMessage({ type: 'status', msg: '🐍 Pyodide 0.27.4 (CPython WASM) indiriliyor ve hazırlanıyor...' });
      importScripts('${PYODIDE_INDEX_URL}pyodide.js');
      const py = await loadPyodide({ indexURL: '${PYODIDE_INDEX_URL}' });
      // Pyodide yüklendikten sonra öğrenci kodunun dış ağ erişimini engelle (sandbox sıkılaştırma)
      try {
        self.fetch = () => Promise.reject(new Error('Sandbox güvenlik kısıtı: Öğrenci kodunda ağ erişimi kapalıdır.'));
        self.XMLHttpRequest = function () { throw new Error('Sandbox güvenlik kısıtı: XMLHttpRequest kapalıdır.'); };
        self.WebSocket = function () { throw new Error('Sandbox güvenlik kısıtı: WebSocket kapalıdır.'); };
        self.EventSource = function () { throw new Error('Sandbox güvenlik kısıtı: EventSource kapalıdır.'); };
        self.importScripts = function () { throw new Error('Sandbox güvenlik kısıtı: importScripts kapalıdır.'); };
      } catch {}
      pyodide = py;
      self.postMessage({ type: 'ready', version: py.version || '0.27.4' });
      return py;
    })();
  }
  return bootPromise;
}

self.onmessage = async function (e) {
  const { id, code, files, stdin, trace } = e.data || {};
  try {
    const py = await ensurePyodide();
    // Çok dosyalı proje dosyalarını sanal MEMFS çalışma dizinine yaz (modül import & dosya okuma desteği)
    const modNames = [];
    if (files && typeof files === 'object') {
      for (const [rawName, content] of Object.entries(files)) {
        const clean = String(rawName || '').trim();
        if (!clean || clean.includes('/') || clean.includes('\\\\') || clean.includes('..')) continue;
        try { py.FS.writeFile(clean, String(content ?? ''), { encoding: 'utf8' }); } catch {}
        if (clean.endsWith('.py') && clean !== 'main.py') modNames.push(clean.slice(0, -3));
      }
    }
    py.globals.set('__lc_code', String(code || ''));
    py.globals.set('__lc_stdin', String(stdin || ''));
    py.globals.set('__lc_trace_on', Boolean(trace));
    py.globals.set('__lc_user_mods', JSON.stringify(modNames));
    const runner = [
      'import sys, os, io, builtins, traceback, json, importlib',
      'if os.getcwd() not in sys.path: sys.path.insert(0, os.getcwd())',
      'for _mn in json.loads(__lc_user_mods): sys.modules.pop(_mn, None)',
      'importlib.invalidate_caches()',
      'MAX_OUT = 65536',
      'class _BoundedIO(io.StringIO):',
      '    def write(self, s):',
      '        if self.tell() + len(s) > MAX_OUT:',
      '            super().write(s[:max(0, MAX_OUT - self.tell())] + chr(10) + "[Cikti 64 KB guvenlik sinirina ulasti]")',
      '            raise RuntimeError("OutputLimitError: Çıktı boyutu 64 KB sınırını aştı.")',
      '        return super().write(s)',
      '_lc_out = _BoundedIO()',
      '_lc_err = _BoundedIO()',
      '_lc_lines = __lc_stdin.splitlines()',
      '_lc_idx = [0]',
      '_lc_steps = []',
      'def _lc_input(prompt=""):',
      '    if prompt:',
      '        _lc_out.write(str(prompt))',
      '    if _lc_idx[0] < len(_lc_lines):',
      '        v = _lc_lines[_lc_idx[0]]',
      '        _lc_idx[0] += 1',
      '        return v',
      '    return ""',
      'def _lc_tracer(frame, event, arg):',
      '    if frame.f_code.co_filename == "main.py" and event == "line" and len(_lc_steps) < 300:',
      '        snap = {}',
      '        for k, v in list(frame.f_locals.items()):',
      '            if k.startswith("__"): continue',
      '            try:',
      '                r = repr(v)',
      '                snap[k] = {"t": type(v).__name__, "v": r[:80]}',
      '            except Exception:',
      '                snap[k] = {"t": type(v).__name__, "v": "<nesne>"}',
      '        stk = []',
      '        f = frame',
      '        while f and len(stk) < 8:',
      '            if f.f_code.co_filename == "main.py": stk.append(f.f_code.co_name)',
      '            f = f.f_back',
      '        _lc_steps.append({"line": frame.f_lineno, "vars": snap, "stack": list(reversed(stk))})',
      '    return _lc_tracer',
      '_orig_out, _orig_err, _orig_in = sys.stdout, sys.stderr, builtins.input',
      'sys.stdout, sys.stderr, builtins.input = _lc_out, _lc_err, _lc_input',
      '_lc_ok = True',
      '_lc_kind = ""',
      '_lc_error = ""',
      'try:',
      '    _compiled = compile(__lc_code, "main.py", "exec")',
      '    _ns = {"__name__": "__main__"}',
      '    if __lc_trace_on: sys.settrace(_lc_tracer)',
      '    exec(_compiled, _ns)',
      'except (SyntaxError, IndentationError) as _ex:',
      '    _lc_ok = False',
      '    _lc_kind = "syntax"',
      '    _ln = getattr(_ex, "lineno", None)',
      '    _lc_error = f"{type(_ex).__name__}" + (f" (Satir {_ln})" if _ln else "") + f": {_ex.msg}"',
      'except Exception as _ex:',
      '    _lc_ok = False',
      '    _lc_kind = "runtime"',
      '    _tb = traceback.extract_tb(_ex.__traceback__)',
      '    _user_frames = [f for f in _tb if f.filename == "main.py"]',
      '    _ln = _user_frames[-1].lineno if _user_frames else None',
      '    _lc_error = f"{type(_ex).__name__}" + (f" (Satir {_ln})" if _ln else "") + f": {_ex}"',
      'finally:',
      '    sys.settrace(None)',
      '    sys.stdout, sys.stderr, builtins.input = _orig_out, _orig_err, _orig_in',
      '(_lc_ok, _lc_out.getvalue(), _lc_err.getvalue(), _lc_kind, _lc_error, json.dumps(_lc_steps))'
    ].join('\\n');
    const res = py.runPython(runner).toJs();
    const ok = Boolean(res[0]);
    const stdout = String(res[1] || '').replace(/\\n$/, '');
    const stderr = String(res[2] || '').trim();
    const kind = String(res[3] || '');
    const errMsg = String(res[4] || '');
    let traceSteps = [];
    try { traceSteps = JSON.parse(String(res[5] || '[]')); } catch {}
    if (ok) {
      self.postMessage({ type: 'result', id, ok: true, engine: 'pyodide', version: py.version || '0.27.4', out: stderr ? (stdout ? stdout + '\\n' + stderr : stderr) : stdout, trace: traceSteps });
    } else {
      self.postMessage({ type: 'result', id, ok: false, engine: 'pyodide', version: py.version || '0.27.4', kind: kind || 'runtime', error: errMsg || stderr || 'Python hatasi', trace: traceSteps });
    }
  } catch (err) {
    self.postMessage({ type: 'boot_error', id, error: err && err.message ? err.message : String(err) });
  }
};
`;

  let pyodideWorker = null;
  let pyodideBlobUrl = null;
  let pyodideReady = false;
  let pyodidePending = null;

  function killPyodideWorker() {
    if (pyodidePending) {
      clearTimeout(pyodidePending.timer);
      pyodidePending = null;
    }
    if (pyodideWorker) {
      try { pyodideWorker.terminate(); } catch {}
      pyodideWorker = null;
    }
    if (pyodideBlobUrl) {
      try { URL.revokeObjectURL(pyodideBlobUrl); } catch {}
      pyodideBlobUrl = null;
    }
    pyodideReady = false;
    updateEngineInfo();
  }

  function runPyodideIsolated(code, stdinText, timeoutMs = 6000, trace = false) {
    if (location.protocol === 'file:') {
      return Promise.resolve({
        ok: false,
        bootFailed: true,
        engine: 'pyodide',
        kind: 'runtime',
        error: 'Pyodide WASM güvenlik politikası nedeniyle yerel file:// protokolünde yüklenemez (HTTPS sunucuda çalışır).'
      });
    }
    return new Promise(resolve => {
      if (activeWorker) { try { activeWorker.terminate(); } catch {} activeWorker = null; }
      const id = ++runSeq;
      $('csStopBtn').disabled = false;

      if (!pyodideWorker) {
        try {
          const blob = new Blob([PYODIDE_WORKER_SRC], { type: 'application/javascript' });
          pyodideBlobUrl = URL.createObjectURL(blob);
          pyodideWorker = new Worker(pyodideBlobUrl);
        } catch (err) {
          $('csStopBtn').disabled = true;
          resolve({ ok: false, bootFailed: true, engine: 'pyodide', kind: 'runtime', error: 'Pyodide Web Worker başlatılamadı: ' + err.message });
          return;
        }
      }

      const startTimer = ms => setTimeout(() => {
        const wasReady = pyodideReady;
        killPyodideWorker();
        $('csStopBtn').disabled = true;
        resolve({
          ok: false,
          bootFailed: !wasReady,
          engine: 'pyodide',
          kind: 'runtime',
          error: wasReady
            ? 'TimeoutError: Kod ' + (timeoutMs / 1000).toFixed(1) + ' saniyede tamamlanmadı (Pyodide Worker sonlandırıldı — sonsuz döngü koruması).'
            : 'Pyodide WASM 35 saniyede indirilemedi (ağ bağlantısı veya CDN kısıtı olabilir).'
        });
      }, ms);

      let timer = startTimer(pyodideReady ? timeoutMs : 35000);
      pyodidePending = { id, timer, resolve };

      pyodideWorker.onmessage = ev => {
        const d = ev.data || {};
        if (d.type === 'status') {
          if ($('csOutStatus')) $('csOutStatus').textContent = d.msg;
          return;
        }
        if (d.type === 'ready') {
          pyodideReady = true;
          updateEngineInfo();
          // WASM hazırlandı — şimdi gerçek kod yürütme zaman aşımını başlat
          clearTimeout(timer);
          timer = startTimer(timeoutMs);
          if (pyodidePending) pyodidePending.timer = timer;
          if ($('csOutStatus')) $('csOutStatus').textContent = '🐍 Pyodide ' + (d.version || '0.27.4') + ' kodu çalıştırıyor...';
          return;
        }
        if (d.type === 'boot_error') {
          clearTimeout(timer);
          killPyodideWorker();
          $('csStopBtn').disabled = true;
          if (id !== runSeq) return;
          resolve({ ok: false, bootFailed: true, engine: 'pyodide', kind: 'runtime', error: 'Pyodide yüklenemedi: ' + (d.error || 'CDN erişim hatası') });
          return;
        }
        if (d.type === 'result' && d.id === id) {
          clearTimeout(timer);
          pyodidePending = null;
          $('csStopBtn').disabled = true;
          if (id !== runSeq) return;
          if (d.ok) resolve({ ok: true, engine: 'pyodide', version: d.version || '0.27.4', out: d.out, trace: d.trace || [] });
          else resolve({ ok: false, engine: 'pyodide', version: d.version || '0.27.4', kind: d.kind || 'runtime', error: d.error, trace: d.trace || [] });
        }
      };

      pyodideWorker.onerror = err => {
        clearTimeout(timer);
        killPyodideWorker();
        $('csStopBtn').disabled = true;
        if (id !== runSeq) return;
        resolve({ ok: false, bootFailed: true, engine: 'pyodide', kind: 'runtime', error: 'Pyodide Worker hatası: ' + (err.message || 'Bilinmeyen hata') });
      };

      pyodideWorker.postMessage({ id, code, files: { ...st.files, [st.activeFile]: code }, stdin: stdinText, trace });
    });
  }

  // ==================== HIZLI / ÇEVRİMDIŞI EĞİTİM YORUMLAYICISI WORKER ====================
  const PY_WORKER_SRC = `
'use strict';
function evalExpr(expr, env, inputs) {
  let e = expr.trim();
  if (/^input\\s*\\([^)]*\\)$/.test(e)) return inputs.length ? inputs.shift() : '';
  if (/^int\\s*\\(\\s*input\\s*\\([^)]*\\)\\s*\\)$/.test(e)) {
    const v = inputs.length ? inputs.shift() : '0';
    const n = parseInt(v, 10);
    if (Number.isNaN(n)) throw new Error('ValueError: int() için geçersiz sayı: ' + v);
    return n;
  }
  if (/^float\\s*\\(\\s*input\\s*\\([^)]*\\)\\s*\\)$/.test(e)) {
    const v = inputs.length ? inputs.shift() : '0';
    const n = parseFloat(v);
    if (Number.isNaN(n)) throw new Error('ValueError: float() için geçersiz sayı: ' + v);
    return n;
  }
  // f-string
  if (/^f(["'])(.*)\\1$/.test(e)) {
    const inner = e.slice(2, -1);
    return inner.replace(/\\{([^}]+)\\}/g, (_, k) => String(evalExpr(k, env, inputs)));
  }
  if ((e.startsWith('"') && e.endsWith('"')) || (e.startsWith("'") && e.endsWith("'"))) return e.slice(1, -1);
  if (e === 'True') return true;
  if (e === 'False') return false;
  if (e === 'None') return null;
  if (/^-?\\d+(?:\\.\\d+)?$/.test(e)) return Number(e);
  if (e.startsWith('[') && e.endsWith(']')) {
    const inner = e.slice(1, -1).trim();
    return inner ? splitArgs(inner).map(x => evalExpr(x, env, inputs)) : [];
  }
  // Built-in functions (parantez dengesi kontrolü: max(a) - min(a) açgözlü yakalanmaz)
  const fnM = e.match(/^(int|float|str|len|sum|min|max|abs|round|sorted|list)\\((.*)\\)$/);
  let fnBalanced = false;
  if (fnM) {
    let d = 0, q = '';
    const openAt = e.indexOf('(');
    fnBalanced = true;
    for (let idx = openAt; idx < e.length; idx++) {
      const ch = e[idx];
      if (q) { if (ch === q && e[idx - 1] !== '\\\\') q = ''; continue; }
      if (ch === '"' || ch === "'") { q = ch; continue; }
      if (ch === '(') d++;
      else if (ch === ')') { d--; if (d === 0 && idx < e.length - 1) { fnBalanced = false; break; } }
    }
    if (d !== 0) fnBalanced = false;
  }
  if (fnM && fnBalanced) {
    const fn = fnM[1], arg = evalExpr(fnM[2], env, inputs);
    if (fn === 'int') return Math.trunc(Number(arg));
    if (fn === 'float') return Number(arg);
    if (fn === 'str') return String(arg);
    if (fn === 'len') return arg.length;
    if (fn === 'sum') return arg.reduce((a, b) => a + b, 0);
    if (fn === 'min') return Math.min(...arg);
    if (fn === 'max') return Math.max(...arg);
    if (fn === 'abs') return Math.abs(arg);
    if (fn === 'round') return Math.round(arg);
    if (fn === 'sorted') return [...arg].sort((a, b) => a - b);
    if (fn === 'list') return Array.from(arg);
  }
  // Method calls: x.upper(), x.lower()
  const meth = e.match(/^([A-Za-z_]\\w*)\\.(upper|lower|strip)\\(\\)$/);
  if (meth && Object.prototype.hasOwnProperty.call(env, meth[1])) {
    const s = String(env[meth[1]]);
    return meth[2] === 'upper' ? s.toUpperCase() : meth[2] === 'lower' ? s.toLowerCase() : s.trim();
  }
  // Safe expression tokenizer & recursive evaluator (supports +,-,*,/,//,%,**,==,!=,<=,>=,<,>,and,or,not)
  return evalSafeArith(e, env, inputs);
}
function splitArgs(s) {
  const out = []; let cur = '', d = 0, q = '';
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (q) { cur += c; if (c === q && s[i - 1] !== '\\\\') q = ''; continue; }
    if (c === '"' || c === "'") { q = c; cur += c; continue; }
    if ('([{'.includes(c)) d++;
    else if (')]}'.includes(c)) d--;
    if (c === ',' && d === 0) { out.push(cur.trim()); cur = ''; } else cur += c;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
function evalSafeArith(e, env, inputs) {
  // Logical or / and / not
  const toks = []; let i = 0;
  while (i < e.length) {
    if (/\\s/.test(e[i])) { i++; continue; }
    if (e[i] === '"' || e[i] === "'") {
      let q = e[i], j = i + 1, s = '';
      while (j < e.length && e[j] !== q) { if (e[j] === '\\\\') j++; s += e[j++]; }
      toks.push({ t: 'val', v: s }); i = j + 1; continue;
    }
    const two = e.slice(i, i + 2);
    if (['//', '**', '==', '!=', '<=', '>='].includes(two)) { toks.push({ t: 'op', v: two }); i += 2; continue; }
    if ('+-*/%()<>'.includes(e[i])) { toks.push({ t: 'op', v: e[i] }); i++; continue; }
    if (/\\d/.test(e[i])) {
      let j = i; while (j < e.length && /[\\d.]/.test(e[j])) j++;
      toks.push({ t: 'val', v: Number(e.slice(i, j)) }); i = j; continue;
    }
    if (/[A-Za-z_]/.test(e[i])) {
      let j = i; while (j < e.length && /[A-Za-z0-9_]/.test(e[j])) j++;
      const w = e.slice(i, j);
      if (['and', 'or', 'not'].includes(w)) { toks.push({ t: 'op', v: w }); i = j; continue; }
      if (w === 'True' || w === 'False') { toks.push({ t: 'val', v: w === 'True' }); i = j; continue; }
      if (e[j] === '(') {
        let d = 1, k = j + 1;
        while (k < e.length && d > 0) { if (e[k] === '(') d++; else if (e[k] === ')') d--; k++; }
        toks.push({ t: 'val', v: evalExpr(e.slice(i, k), env, inputs) }); i = k; continue;
      }
      if (e[j] === '[') {
        let k = e.indexOf(']', j);
        const idx = evalExpr(e.slice(j + 1, k), env, inputs);
        const arr = env[w];
        toks.push({ t: 'val', v: arr[idx < 0 ? arr.length + idx : idx] }); i = k + 1; continue;
      }
      if (!Object.prototype.hasOwnProperty.call(env, w)) throw new Error('NameError: "' + w + '" tanımlı değil.');
      toks.push({ t: 'val', v: env[w] }); i = j; continue;
    }
    throw new Error('SyntaxError: Beklenmeyen karakter "' + e[i] + '"');
  }
  let pos = 0;
  const peek = () => toks[pos];
  const take = () => toks[pos++];
  function parseOr() { let l = parseAnd(); while (peek()?.v === 'or') { take(); const r = parseAnd(); l = l || r; } return l; }
  function parseAnd() { let l = parseNot(); while (peek()?.v === 'and') { take(); const r = parseNot(); l = l && r; } return l; }
  function parseNot() { if (peek()?.v === 'not') { take(); return !parseNot(); } return parseCmp(); }
  function parseCmp() {
    let l = parseAdd();
    while (['==', '!=', '<', '>', '<=', '>='].includes(peek()?.v)) {
      const op = take().v, r = parseAdd();
      l = op === '==' ? l === r : op === '!=' ? l !== r : op === '<' ? l < r : op === '>' ? l > r : op === '<=' ? l <= r : l >= r;
    }
    return l;
  }
  function parseAdd() {
    let l = parseMul();
    while (peek()?.v === '+' || peek()?.v === '-') {
      const op = take().v, r = parseMul();
      l = op === '+' ? (typeof l === 'string' || typeof r === 'string' ? String(l) + String(r) : l + r) : l - r;
    }
    return l;
  }
  function parseMul() {
    let l = parsePow();
    while (['*', '/', '//', '%'].includes(peek()?.v)) {
      const op = take().v, r = parsePow();
      if ((op === '/' || op === '//' || op === '%') && r === 0) throw new Error('ZeroDivisionError: Sıfıra bölme hatası.');
      l = op === '*' ? l * r : op === '/' ? l / r : op === '//' ? Math.floor(l / r) : l % r;
    }
    return l;
  }
  function parsePow() {
    let l = parseUnary();
    if (peek()?.v === '**') { take(); l = Math.pow(l, parsePow()); }
    return l;
  }
  function parseUnary() {
    if (peek()?.v === '-') { take(); return -parseUnary(); }
    if (peek()?.v === '+') { take(); return +parseUnary(); }
    if (peek()?.v === '(') { take(); const v = parseOr(); if (take()?.v !== ')') throw new Error('SyntaxError: Kapanmayan parantez.'); return v; }
    const tk = take();
    if (!tk || tk.t !== 'val') throw new Error('SyntaxError: Geçersiz ifade.');
    return tk.v;
  }
  return parseOr();
}
function runPython(code, stdinText) {
  const inputs = String(stdinText || '').split(/\\r?\\n/);
  const lines = code.replace(/\\r/g, '').split('\\n');
  const out = [], env = {};
  let steps = 0;
  function indentOf(s) { return (s.match(/^ */) || [''])[0].length; }
  function findBlockEnd(from, parentInd) {
    let j = from;
    while (j < lines.length) {
      const t = lines[j].trim();
      if (!t || t.startsWith('#')) { j++; continue; }
      if (indentOf(lines[j]) <= parentInd) break;
      j++;
    }
    return j;
  }
  function execBlock(start, stop) {
    for (let i = start; i < stop; i++) {
      if (++steps > 80000) throw new Error('TimeoutError: Sonsuz döngü veya işlem sınırı aşıldı (Satır ' + (i + 1) + ').');
      const raw = lines[i], t = raw.trim();
      if (!t || t.startsWith('#') || t === 'pass') continue;
      const ind = indentOf(raw);
      if (/^(prnt|Print|prin)\\s*\\(/.test(t)) throw new Error('SyntaxError (Satır ' + (i + 1) + '): Ekrana yazdırmak için print(...) kullan.');
      const pm = t.match(/^print\\s*\\((.*)\\)$/);
      if (pm) {
        const vals = pm[1].trim() ? splitArgs(pm[1]).map(a => evalExpr(a, env, inputs)) : [''];
        out.push(vals.map(v => v === true ? 'True' : v === false ? 'False' : v === null ? 'None' : String(v)).join(' '));
        continue;
      }
      const appM = t.match(/^([A-Za-z_]\\w*)\\.append\\((.*)\\)$/);
      if (appM) {
        if (!Array.isArray(env[appM[1]])) throw new Error('TypeError (Satır ' + (i + 1) + '): ' + appM[1] + ' bir liste değil.');
        env[appM[1]].push(evalExpr(appM[2], env, inputs));
        continue;
      }
      const forM = t.match(/^for\\s+([A-Za-z_]\\w*)\\s+in\\s+range\\((.*)\\)\\s*:$/);
      if (forM) {
        const end = findBlockEnd(i + 1, ind);
        const args = splitArgs(forM[2]).map(a => evalExpr(a, env, inputs));
        let a = args.length === 1 ? 0 : args[0], b = args.length === 1 ? args[0] : args[1], step = args.length === 3 ? args[2] : 1;
        if (step === 0) throw new Error('ValueError: range() adımı 0 olamaz.');
        for (let k = a; step > 0 ? k < b : k > b; k += step) {
          env[forM[1]] = k;
          const r = execBlock(i + 1, end);
          if (r === 'break') break;
        }
        i = end - 1; continue;
      }
      const whM = t.match(/^while\\s+(.+):$/);
      if (whM) {
        const end = findBlockEnd(i + 1, ind);
        while (evalExpr(whM[1], env, inputs)) {
          if (++steps > 80000) throw new Error('TimeoutError: Sonsuz döngü tespit edildi (Satır ' + (i + 1) + ').');
          const r = execBlock(i + 1, end);
          if (r === 'break') break;
        }
        i = end - 1; continue;
      }
      const ifM = t.match(/^if\\s+(.+):$/);
      if (ifM) {
        let matched = Boolean(evalExpr(ifM[1], env, inputs));
        let end = findBlockEnd(i + 1, ind);
        let broke = false;
        if (matched && execBlock(i + 1, end) === 'break') broke = true;
        let cur = end;
        while (cur < lines.length && indentOf(lines[cur]) === ind) {
          const ct = lines[cur].trim();
          const elifM = ct.match(/^elif\\s+(.+):$/);
          if (elifM) {
            const e2 = findBlockEnd(cur + 1, ind);
            if (!matched && evalExpr(elifM[1], env, inputs)) { matched = true; if (execBlock(cur + 1, e2) === 'break') broke = true; }
            cur = e2;
          } else if (/^else\\s*:$/.test(ct)) {
            const e2 = findBlockEnd(cur + 1, ind);
            if (!matched) { matched = true; if (execBlock(cur + 1, e2) === 'break') broke = true; }
            cur = e2; break;
          } else break;
        }
        if (broke) return 'break';
        i = cur - 1; continue;
      }
      if (t === 'break') return 'break';
      const aug = t.match(/^([A-Za-z_]\\w*)\\s*(\\+|-|\\*|\\/)?=\\s*(.+)$/);
      if (aug && !/^(==|!=|<=|>=)/.test(t)) {
        const vr = aug[1], op = aug[2], val = evalExpr(aug[3], env, inputs);
        env[vr] = !op ? val : op === '+' ? env[vr] + val : op === '-' ? env[vr] - val : op === '*' ? env[vr] * val : env[vr] / val;
        continue;
      }
      throw new Error('SyntaxError (Satır ' + (i + 1) + '): Anlaşılamayan ifade: ' + t);
    }
  }
  execBlock(0, lines.length);
  return out.join('\\n');
}
self.onmessage = function (e) {
  try {
    const out = runPython(e.data.code, e.data.stdin);
    self.postMessage({ ok: true, out });
  } catch (err) {
    self.postMessage({ ok: false, error: err.message });
  }
};
`;

  function stopExecution(silent = false) {
    runSeq++;
    if (activeWorker) {
      activeWorker.terminate();
      activeWorker = null;
    }
    if (pyodidePending) {
      const rej = pyodidePending.resolve;
      killPyodideWorker();
      rej({ ok: false, cancelled: silent, engine: 'pyodide', kind: 'runtime', error: 'Çalıştırma durduruldu (Pyodide Worker sonlandırıldı).' });
    }
    if ($('csStopBtn')) $('csStopBtn').disabled = true;
  }

  // Yerel file:// bağlamında Worker kısıtlıysa çalışan, eval'siz adım-sınırlı güvenli Python motoru
  function runPythonSafeDirect(code, stdinText) {
    const inputs = String(stdinText || '').split(/\r?\n/);
    const lines = code.replace(/\r/g, '').split('\n');
    const out = [], env = {};
    let steps = 0;
    const indentOf = s => (s.match(/^ */) || [''])[0].length;
    function splitArgs(s) {
      const res = []; let cur = '', d = 0, q = '';
      for (let i = 0; i < s.length; i++) {
        const c = s[i];
        if (q) { cur += c; if (c === q && s[i - 1] !== '\\') q = ''; continue; }
        if (c === '"' || c === "'") { q = c; cur += c; continue; }
        if ('([{'.includes(c)) d++; else if (')]}'.includes(c)) d--;
        if (c === ',' && d === 0) { res.push(cur.trim()); cur = ''; } else cur += c;
      }
      if (cur.trim()) res.push(cur.trim());
      return res;
    }
    function evalExpr(expr) {
      const e = expr.trim();
      if (/^input\s*\([^)]*\)$/.test(e)) return inputs.length ? inputs.shift() : '';
      if (/^int\s*\(\s*input\s*\([^)]*\)\s*\)$/.test(e)) { const v = inputs.length ? inputs.shift() : '0'; const n = parseInt(v, 10); if (Number.isNaN(n)) throw new Error('ValueError: Geçersiz sayı: ' + v); return n; }
      if (/^float\s*\(\s*input\s*\([^)]*\)\s*\)$/.test(e)) { const v = inputs.length ? inputs.shift() : '0'; const n = parseFloat(v); if (Number.isNaN(n)) throw new Error('ValueError: Geçersiz sayı: ' + v); return n; }
      if (/^f(["'])(.*)\1$/.test(e)) return e.slice(2, -1).replace(/\{([^}]+)\}/g, (_, k) => String(evalExpr(k)));
      if ((e.startsWith('"') && e.endsWith('"')) || (e.startsWith("'") && e.endsWith("'"))) return e.slice(1, -1);
      if (e === 'True') return true;
      if (e === 'False') return false;
      if (e === 'None') return null;
      if (/^-?\d+(?:\.\d+)?$/.test(e)) return Number(e);
      if (e.startsWith('[') && e.endsWith(']')) { const inner = e.slice(1, -1).trim(); return inner ? splitArgs(inner).map(evalExpr) : []; }
      const fnM = e.match(/^(int|float|str|len|sum|min|max|abs|round|sorted|list)\((.*)\)$/);
      let fnBal = false;
      if (fnM) {
        let d = 0, q = '';
        fnBal = true;
        for (let idx = e.indexOf('('); idx < e.length; idx++) {
          const ch = e[idx];
          if (q) { if (ch === q && e[idx - 1] !== '\\') q = ''; continue; }
          if (ch === '"' || ch === "'") { q = ch; continue; }
          if (ch === '(') d++;
          else if (ch === ')') { d--; if (d === 0 && idx < e.length - 1) { fnBal = false; break; } }
        }
        if (d !== 0) fnBal = false;
      }
      if (fnM && fnBal) {
        const fn = fnM[1], arg = evalExpr(fnM[2]);
        if (fn === 'int') return Math.trunc(Number(arg));
        if (fn === 'float') return Number(arg);
        if (fn === 'str') return String(arg);
        if (fn === 'len') return arg.length;
        if (fn === 'sum') return arg.reduce((a, b) => a + b, 0);
        if (fn === 'min') return Math.min(...arg);
        if (fn === 'max') return Math.max(...arg);
        if (fn === 'abs') return Math.abs(arg);
        if (fn === 'round') return Math.round(arg);
        if (fn === 'sorted') return [...arg].sort((a, b) => a - b);
        if (fn === 'list') return Array.from(arg);
      }
      const toks = []; let i = 0;
      while (i < e.length) {
        if (/\s/.test(e[i])) { i++; continue; }
        if (e[i] === '"' || e[i] === "'") { let q = e[i], j = i + 1, s = ''; while (j < e.length && e[j] !== q) { if (e[j] === '\\') j++; s += e[j++]; } toks.push({ t: 'val', v: s }); i = j + 1; continue; }
        const two = e.slice(i, i + 2);
        if (['//', '**', '==', '!=', '<=', '>='].includes(two)) { toks.push({ t: 'op', v: two }); i += 2; continue; }
        if ('+-*/%()<>'.includes(e[i])) { toks.push({ t: 'op', v: e[i] }); i++; continue; }
        if (/\d/.test(e[i])) { let j = i; while (j < e.length && /[\d.]/.test(e[j])) j++; toks.push({ t: 'val', v: Number(e.slice(i, j)) }); i = j; continue; }
        if (/[A-Za-z_]/.test(e[i])) {
          let j = i; while (j < e.length && /[A-Za-z0-9_]/.test(e[j])) j++;
          const w = e.slice(i, j);
          if (['and', 'or', 'not'].includes(w)) { toks.push({ t: 'op', v: w }); i = j; continue; }
          if (w === 'True' || w === 'False') { toks.push({ t: 'val', v: w === 'True' }); i = j; continue; }
          if (e[j] === '(') { let d = 1, k = j + 1; while (k < e.length && d > 0) { if (e[k] === '(') d++; else if (e[k] === ')') d--; k++; } toks.push({ t: 'val', v: evalExpr(e.slice(i, k)) }); i = k; continue; }
          if (!Object.prototype.hasOwnProperty.call(env, w)) throw new Error('NameError: "' + w + '" tanımlı değil.');
          toks.push({ t: 'val', v: env[w] }); i = j; continue;
        }
        throw new Error('SyntaxError: Beklenmeyen karakter "' + e[i] + '"');
      }
      let pos = 0; const peek = () => toks[pos], take = () => toks[pos++];
      const pOr = () => { let l = pAnd(); while (peek()?.v === 'or') { take(); l = l || pAnd(); } return l; };
      const pAnd = () => { let l = pNot(); while (peek()?.v === 'and') { take(); l = l && pNot(); } return l; };
      const pNot = () => peek()?.v === 'not' ? (take(), !pNot()) : pCmp();
      const pCmp = () => { let l = pAdd(); while (['==', '!=', '<', '>', '<=', '>='].includes(peek()?.v)) { const op = take().v, r = pAdd(); l = op === '==' ? l === r : op === '!=' ? l !== r : op === '<' ? l < r : op === '>' ? l > r : op === '<=' ? l <= r : l >= r; } return l; };
      const pAdd = () => { let l = pMul(); while (peek()?.v === '+' || peek()?.v === '-') { const op = take().v, r = pMul(); l = op === '+' ? (typeof l === 'string' || typeof r === 'string' ? String(l) + String(r) : l + r) : l - r; } return l; };
      const pMul = () => { let l = pPow(); while (['*', '/', '//', '%'].includes(peek()?.v)) { const op = take().v, r = pPow(); if ((op === '/' || op === '//' || op === '%') && r === 0) throw new Error('ZeroDivisionError: Sıfıra bölme hatası.'); l = op === '*' ? l * r : op === '/' ? l / r : op === '//' ? Math.floor(l / r) : l % r; } return l; };
      const pPow = () => { let l = pUn(); if (peek()?.v === '**') { take(); l = Math.pow(l, pPow()); } return l; };
      const pUn = () => { if (peek()?.v === '-') { take(); return -pUn(); } if (peek()?.v === '(') { take(); const v = pOr(); take(); return v; } const tk = take(); if (!tk || tk.t !== 'val') throw new Error('SyntaxError: Geçersiz ifade.'); return tk.v; };
      return pOr();
    }
    function findEnd(from, parentInd) { let j = from; while (j < lines.length) { const t = lines[j].trim(); if (!t || t.startsWith('#')) { j++; continue; } if (indentOf(lines[j]) <= parentInd) break; j++; } return j; }
    function exec(start, stop) {
      for (let i = start; i < stop; i++) {
        if (++steps > 80000) throw new Error('TimeoutError: Sonsuz döngü tespit edildi ve durduruldu (Satır ' + (i + 1) + ').');
        const raw = lines[i], t = raw.trim();
        if (!t || t.startsWith('#') || t === 'pass') continue;
        const ind = indentOf(raw);
        if (/^(prnt|Print|prin)\s*\(/.test(t)) throw new Error('SyntaxError (Satır ' + (i + 1) + '): print(...) kullan.');
        const pm = t.match(/^print\s*\((.*)\)$/);
        if (pm) { const vals = pm[1].trim() ? splitArgs(pm[1]).map(evalExpr) : ['']; out.push(vals.map(v => v === true ? 'True' : v === false ? 'False' : v === null ? 'None' : String(v)).join(' ')); continue; }
        const appM = t.match(/^([A-Za-z_]\w*)\.append\((.*)\)$/);
        if (appM) { env[appM[1]].push(evalExpr(appM[2])); continue; }
        const forM = t.match(/^for\s+([A-Za-z_]\w*)\s+in\s+range\((.*)\)\s*:$/);
        if (forM) { const end = findEnd(i + 1, ind), args = splitArgs(forM[2]).map(evalExpr); let a = args.length === 1 ? 0 : args[0], b = args.length === 1 ? args[0] : args[1], sp = args.length === 3 ? args[2] : 1; for (let k = a; sp > 0 ? k < b : k > b; k += sp) { env[forM[1]] = k; if (exec(i + 1, end) === 'break') break; } i = end - 1; continue; }
        const whM = t.match(/^while\s+(.+):$/);
        if (whM) { const end = findEnd(i + 1, ind); while (evalExpr(whM[1])) { if (++steps > 80000) throw new Error('TimeoutError: Sonsuz döngü durduruldu (Satır ' + (i + 1) + ').'); if (exec(i + 1, end) === 'break') break; } i = end - 1; continue; }
        const ifM = t.match(/^if\s+(.+):$/);
        if (ifM) { let matched = Boolean(evalExpr(ifM[1])), end = findEnd(i + 1, ind), broke = false; if (matched && exec(i + 1, end) === 'break') broke = true; let cur = end; while (cur < lines.length && indentOf(lines[cur]) === ind) { const ct = lines[cur].trim(), em = ct.match(/^elif\s+(.+):$/); if (em) { const e2 = findEnd(cur + 1, ind); if (!matched && evalExpr(em[1])) { matched = true; if (exec(cur + 1, e2) === 'break') broke = true; } cur = e2; } else if (/^else\s*:$/.test(ct)) { const e2 = findEnd(cur + 1, ind); if (!matched) { matched = true; if (exec(cur + 1, e2) === 'break') broke = true; } cur = e2; break; } else break; } if (broke) return 'break'; i = cur - 1; continue; }
        if (t === 'break') return 'break';
        const aug = t.match(/^([A-Za-z_]\w*)\s*(\+|-|\*|\/)?=\s*(.+)$/);
        if (aug && !/^(==|!=|<=|>=)/.test(t)) { const vr = aug[1], op = aug[2], val = evalExpr(aug[3]); env[vr] = !op ? val : op === '+' ? env[vr] + val : op === '-' ? env[vr] - val : op === '*' ? env[vr] * val : env[vr] / val; continue; }
        throw new Error('SyntaxError (Satır ' + (i + 1) + '): Anlaşılamayan ifade: ' + t);
      }
    }
    exec(0, lines.length);
    return out.join('\n');
  }

  function runPythonEduWorker(code, stdinText, timeoutMs = 3500) {
    // file:// ortamında tarayıcı Blob Worker'ı engelleyebildiği için adım-sınırlı güvenli motoru kullan
    if (location.protocol === 'file:') {
      try {
        return Promise.resolve({ ok: true, engine: 'edu', out: runPythonSafeDirect(code, stdinText) });
      } catch (err) {
        return Promise.resolve({ ok: false, engine: 'edu', kind: /SyntaxError/i.test(err.message) ? 'syntax' : 'runtime', error: err.message });
      }
    }
    return new Promise(resolve => {
      stopExecution();
      const seq = ++runSeq;
      $('csStopBtn').disabled = false;
      let w = null, url = null;
      try {
        const blob = new Blob([PY_WORKER_SRC], { type: 'application/javascript' });
        url = URL.createObjectURL(blob);
        w = new Worker(url);
      } catch {
        $('csStopBtn').disabled = true;
        try { resolve({ ok: true, engine: 'edu', out: runPythonSafeDirect(code, stdinText) }); }
        catch (err) { resolve({ ok: false, engine: 'edu', kind: /SyntaxError/i.test(err.message) ? 'syntax' : 'runtime', error: err.message }); }
        return;
      }
      activeWorker = w;
      const timer = setTimeout(() => {
        if (activeWorker === w) { w.terminate(); activeWorker = null; }
        URL.revokeObjectURL(url);
        $('csStopBtn').disabled = true;
        resolve({ ok: false, engine: 'edu', kind: 'runtime', error: 'TimeoutError: Kod 3.5 saniyede tamamlanmadı (sonsuz döngü durduruldu).' });
      }, timeoutMs);
      w.onmessage = ev => {
        clearTimeout(timer);
        w.terminate();
        if (activeWorker === w) activeWorker = null;
        URL.revokeObjectURL(url);
        $('csStopBtn').disabled = true;
        if (seq !== runSeq) return;
        if (ev.data.ok) resolve({ ok: true, engine: 'edu', out: ev.data.out });
        else {
          const isSyntax = /SyntaxError/i.test(ev.data.error);
          resolve({ ok: false, engine: 'edu', kind: isSyntax ? 'syntax' : 'runtime', error: ev.data.error });
        }
      };
      w.onerror = () => {
        clearTimeout(timer);
        w.terminate();
        if (activeWorker === w) activeWorker = null;
        URL.revokeObjectURL(url);
        $('csStopBtn').disabled = true;
        try { resolve({ ok: true, engine: 'edu', out: runPythonSafeDirect(code, stdinText) }); }
        catch (err) { resolve({ ok: false, engine: 'edu', kind: /SyntaxError/i.test(err.message) ? 'syntax' : 'runtime', error: err.message }); }
      };
      w.postMessage({ code, stdin: stdinText });
    });
  }

  async function runPythonIsolated(code, stdinText, timeoutMs = 6000) {
    if (st.pyEngine === 'edu') {
      return runPythonEduWorker(code, stdinText, Math.min(timeoutMs, 3500));
    }
    const r = await runPyodideIsolated(code, stdinText, timeoutMs);
    if (!r.bootFailed) return r;
    // Pyodide yüklenemediyse asla Pyodide gibi gösterme: ileri Python sözdizimi varsa açıkça bildir; basit kodsaysa şeffaf biçimde Eğitim Yorumlayıcısına düş
    const needsRealPython = /^\s*(import\s+|from\s+\S+\s+import|def\s+|class\s+)/m.test(code) || /\[[^\]]+\bfor\b[^\]]+\bin\b[^\]]+\]/.test(code) || /\{[^}]*:[^}]*\}/.test(code);
    if (needsRealPython) {
      return {
        ok: false,
        engine: 'pyodide',
        kind: 'runtime',
        error: r.error + '\nBu kod import / def / class / sözlük / list comprehension içerdiği için gerçek Pyodide WASM gerektirir (çevrimdışı Eğitim Yorumlayıcısında çalıştırılmadı).'
      };
    }
    const fb = await runPythonEduWorker(code, stdinText, Math.min(timeoutMs, 3500));
    fb.fallbackNote = 'Pyodide WASM erişilemediği için Eğitim Yorumlayıcısı (kısıtlı çevrimdışı motor) kullanıldı.';
    return fb;
  }

  function runJsIsolated(code, timeoutMs = 2500) {
    return new Promise(resolve => {
      stopExecution();
      $('csStopBtn').disabled = false;
      const workerCode = `'use strict';self.fetch=()=>{throw new Error('Sandbox: ağ erişimi kapalı')};self.XMLHttpRequest=function(){throw new Error('Sandbox: XHR kapalı')};const lines=[];let outLen=0;const push=s=>{outLen+=s.length;if(outLen>65536)throw new Error('OutputLimitError: 64 KB çıktı sınırı aşıldı');lines.push(s)};const console={log:(...a)=>push(a.map(x=>typeof x==='object'?JSON.stringify(x):String(x)).join(' ')),error:(...a)=>push('Hata: '+a.join(' '))};try{\n${code}\n;self.postMessage({ok:true,out:lines.join('\\n')});}catch(e){self.postMessage({ok:false,error:e.name+': '+e.message});}`;
      const blob = new Blob([workerCode], { type: 'application/javascript' });
      const url = URL.createObjectURL(blob);
      const w = new Worker(url);
      activeWorker = w;
      const timer = setTimeout(() => {
        if (activeWorker === w) { w.terminate(); activeWorker = null; }
        URL.revokeObjectURL(url);
        $('csStopBtn').disabled = true;
        resolve({ ok: false, kind: 'runtime', error: 'TimeoutError: JavaScript çalışma süresi aşıldı (durduruldu).' });
      }, timeoutMs);
      w.onmessage = ev => {
        clearTimeout(timer); w.terminate(); if (activeWorker === w) activeWorker = null; URL.revokeObjectURL(url); $('csStopBtn').disabled = true;
        if (ev.data.ok) resolve({ ok: true, out: ev.data.out });
        else resolve({ ok: false, kind: /SyntaxError/i.test(ev.data.error) ? 'syntax' : 'runtime', error: ev.data.error });
      };
      w.onerror = err => {
        clearTimeout(timer); w.terminate(); if (activeWorker === w) activeWorker = null; URL.revokeObjectURL(url); $('csStopBtn').disabled = true;
        resolve({ ok: false, kind: 'syntax', error: err.message || 'Sözdizimi hatası.' });
      };
    });
  }

  // ==================== İZOLE TARAYICI İÇİ SQL MOTORU (v4.5: 3 TABLO + AND + TABLO DIFF) ====================
  function createDefaultSqlDb() {
    return {
      ogrenciler: [
        { id: 1, ad: 'Ada', sinif: '9A', notu: 92, kulup: 'Robotik' },
        { id: 2, ad: 'Kerem', sinif: '9A', notu: 76, kulup: 'Yazılım' },
        { id: 3, ad: 'Zeynep', sinif: '10B', notu: 96, kulup: 'Yapay Zeka' },
        { id: 4, ad: 'Mert', sinif: '10B', notu: 64, kulup: 'Robotik' },
        { id: 5, ad: 'Elif', sinif: '11A', notu: 88, kulup: 'Yazılım' },
        { id: 6, ad: 'Deniz', sinif: '11A', notu: 82, kulup: 'Tasarım' }
      ],
      dersler: [
        { kod: 'PY101', ders_adi: 'Python Programlama', seviye: 'Başlangıç', kredi: 4, alan: 'Yazılım' },
        { kod: 'WB102', ders_adi: 'Web Tasarımı', seviye: 'Başlangıç', kredi: 3, alan: 'Web' },
        { kod: 'DB201', ders_adi: 'SQL Veritabanı', seviye: 'Orta', kredi: 4, alan: 'Veri' },
        { kod: 'RB202', ders_adi: 'Arduino Robotik', seviye: 'Orta', kredi: 3, alan: 'Donanım' },
        { kod: 'AI301', ders_adi: 'Yapay Zeka Atölyesi', seviye: 'İleri', kredi: 5, alan: 'Yapay Zeka' },
        { kod: 'AG302', ders_adi: 'Ağ Teknolojileri', seviye: 'İleri', kredi: 4, alan: 'Ağ' }
      ],
      projeler: [
        { pid: 1, proje_adi: 'Akıllı Sera', ogrenci_ad: 'Ada', kategori: 'Donanım', puan: 95, durum: 'Tamamlandı' },
        { pid: 2, proje_adi: 'Okul Panosu', ogrenci_ad: 'Kerem', kategori: 'Web', puan: 84, durum: 'Tamamlandı' },
        { pid: 3, proje_adi: 'Sohbet Botu', ogrenci_ad: 'Zeynep', kategori: 'Yapay Zeka', puan: 98, durum: 'Tamamlandı' },
        { pid: 4, proje_adi: 'Çizgi İzleyen', ogrenci_ad: 'Mert', kategori: 'Donanım', puan: 72, durum: 'Devam' },
        { pid: 5, proje_adi: 'Not Analizi', ogrenci_ad: 'Elif', kategori: 'Yazılım', puan: 91, durum: 'Tamamlandı' },
        { pid: 6, proje_adi: 'Afiş Stüdyosu', ogrenci_ad: 'Deniz', kategori: 'Tasarım', puan: 86, durum: 'Devam' }
      ]
    };
  }
  function evalSqlClause(row, clause) {
    const clean = clause.trim().replace(/^\(+/, '').replace(/\)+$/, '').trim();
    const cond = clean.match(/^(\w+)\s*(>=|<=|!=|<>|=|>|<|LIKE)\s*(.+)$/i);
    if (!cond) throw new Error('WHERE koşulu çözümlenemedi: ' + clause);
    const [, col, op, rhsRaw] = cond;
    const rhs = /^['"].*['"]$/.test(rhsRaw.trim()) ? rhsRaw.trim().slice(1, -1) : Number(rhsRaw.trim());
    const v = row[col];
    if (op.toUpperCase() === 'LIKE') return String(v ?? '').toLocaleLowerCase('tr').includes(String(rhs).replace(/%/g, '').toLocaleLowerCase('tr'));
    return op === '=' ? v == rhs : (op === '!=' || op === '<>') ? v != rhs : op === '>' ? v > rhs : op === '<' ? v < rhs : op === '>=' ? v >= rhs : v <= rhs;
  }
  function renderSqlTableHtml(rows) {
    if (!Array.isArray(rows) || !rows.length) return '<div class="muted" style="font-size:12px">(0 kayıt)</div>';
    const cols = Object.keys(rows[0]);
    return '<table class="cs-sql-table"><thead><tr>' + cols.map(c => '<th>' + esc(c) + '</th>').join('') + '</tr></thead><tbody>' +
      rows.map(r => '<tr>' + cols.map(c => '<td>' + esc(r[c]) + '</td>').join('') + '</tr>').join('') +
      '</tbody></table>';
  }
  function compareSqlResultTables(actualRows, expectedRows, orderMatters = false) {
    if (!Array.isArray(actualRows)) return { ok: false, detail: 'Geçerli sonuç tablosu üretilemedi.' };
    if (actualRows.length !== expectedRows.length) {
      return { ok: false, detail: 'Satır sayısı farklı: Beklenen ' + expectedRows.length + ', üretilen ' + actualRows.length + '.' };
    }
    if (!expectedRows.length) return { ok: true, detail: 'Boş sonuç kümesi eşleşti.' };
    const normCell = v => (typeof v === 'number' && !Number.isInteger(v)) ? Number(v.toFixed(1)) : String(v ?? '').trim();
    const expKeys = Object.keys(expectedRows[0]);
    const actKeys = Object.keys(actualRows[0] || {});
    if (actKeys.length !== expKeys.length) {
      return { ok: false, detail: 'Sütun sayısı farklı: Beklenen (' + expKeys.join(', ') + '), üretilen (' + actKeys.join(', ') + ').' };
    }
    const toRowTuple = (row, keys) => keys.map(k => String(normCell(row[k]))).join('||');
    // Sütun adları birebir eşleşmiyorsa (ör. farklı alias) sütun sırası üzerinden de karşılaştırılabilir
    const exactKeyMatch = expKeys.every(k => actKeys.includes(k));
    const actTuples = actualRows.map(r => toRowTuple(r, exactKeyMatch ? expKeys : actKeys));
    const expTuples = expectedRows.map(r => toRowTuple(r, expKeys));
    if (orderMatters) {
      const ok = expTuples.every((t, i) => t === actTuples[i]);
      return { ok, detail: ok ? 'Beklenen ve üretilen sonuç tabloları satır sırası dahil birebir eşleşti! (+30 XP)' : 'Satır değerleri veya ORDER BY sıralaması beklenen tablo ile uyuşmuyor.' };
    }
    const sA = [...actTuples].sort();
    const sE = [...expTuples].sort();
    const ok = sE.every((t, i) => t === sA[i]);
    return { ok, detail: ok ? 'Gerçek sonuç tablosu beklenen kayıtlarla birebir eşleşti (sorgu metni yerine tablo doğrulaması)! (+30 XP)' : 'Üretilen kayıtlar beklenen sonuç tablosuyla uyuşmuyor.' };
  }
  function runSqlEngine(sqlText) {
    const db = createDefaultSqlDb();
    const stmts = sqlText.replace(/--[^\n]*/g, '').split(';').map(s => s.trim()).filter(Boolean);
    if (!stmts.length) throw new Error('Sözdizimi hatası: Çalıştırılacak SQL sorgusu bulunamadı.');
    let lastRows = [];
    for (const q of stmts) {
      const mCreate = q.match(/^CREATE\s+TABLE\s+(\w+)\s*\((.+)\)$/i);
      if (mCreate) { db[mCreate[1].toLowerCase()] = []; continue; }
      const mIns = q.match(/^INSERT\s+INTO\s+(\w+)\s*\(([^)]+)\)\s*VALUES\s*\(([^)]+)\)$/i);
      if (mIns) {
        const tbl = mIns[1].toLowerCase();
        if (!db[tbl]) throw new Error('Tablo bulunamadı: ' + tbl);
        const cols = mIns[2].split(',').map(x => x.trim());
        const vals = mIns[3].split(',').map(x => { const s = x.trim(); return /^['"].*['"]$/.test(s) ? s.slice(1, -1) : Number(s); });
        const row = {}; cols.forEach((c, i) => { row[c] = vals[i]; });
        db[tbl].push(row);
        continue;
      }
      const mSel = q.match(/^SELECT\s+(.+?)\s+FROM\s+(\w+)(?:\s+WHERE\s+(.+?))?(?:\s+GROUP\s+BY\s+(\w+))?(?:\s+ORDER\s+BY\s+(\w+)(?:\s+(ASC|DESC))?)?(?:\s+LIMIT\s+(\d+))?$/is);
      if (!mSel) throw new Error('Sözdizimi hatası: Desteklenen yapı: SELECT ... FROM tablo [WHERE ...] [GROUP BY ...] [ORDER BY ...] [LIMIT ...]');
      const [, colsRaw, tblRaw, whereRaw, groupCol, orderCol, orderDir, limRaw] = mSel;
      const tbl = db[tblRaw.toLowerCase()];
      if (!tbl) throw new Error('Tablo bulunamadı: ' + tblRaw + ' (Hazır tablolar: ogrenciler, dersler, projeler)');
      let rows = tbl.map(r => ({ ...r }));
      if (whereRaw) {
        const orGroups = whereRaw.split(/\s+OR\s+/i);
        rows = rows.filter(r => orGroups.some(og => og.split(/\s+AND\s+/i).every(part => evalSqlClause(r, part))));
      }
      const colSpecs = colsRaw.split(',').map(s => s.trim());
      if (groupCol) {
        const map = new Map();
        rows.forEach(r => { const k = r[groupCol]; if (!map.has(k)) map.set(k, []); map.get(k).push(r); });
        rows = [...map.entries()].map(([k, grp]) => {
          const obj = {};
          for (const spec of colSpecs) {
            const asM = spec.match(/^(.+?)\s+AS\s+(\w+)$/i);
            const expr = (asM ? asM[1] : spec).trim();
            const alias = asM ? asM[2] : expr;
            if (expr.toLowerCase() === groupCol.toLowerCase()) obj[alias] = k;
            else if (/^COUNT\(\*\)$/i.test(expr)) obj[alias] = grp.length;
            else if (/^AVG\((\w+)\)$/i.test(expr)) { const c = expr.match(/\w+/g)[1]; obj[alias] = Number((grp.reduce((a, x) => a + Number(x[c]), 0) / grp.length).toFixed(1)); }
            else if (/^SUM\((\w+)\)$/i.test(expr)) { const c = expr.match(/\w+/g)[1]; obj[alias] = grp.reduce((a, x) => a + Number(x[c]), 0); }
            else if (/^MAX\((\w+)\)$/i.test(expr)) { const c = expr.match(/\w+/g)[1]; obj[alias] = Math.max(...grp.map(x => Number(x[c]))); }
            else if (/^MIN\((\w+)\)$/i.test(expr)) { const c = expr.match(/\w+/g)[1]; obj[alias] = Math.min(...grp.map(x => Number(x[c]))); }
          }
          return obj;
        });
      } else if (colSpecs[0] !== '*') {
        rows = rows.map(r => {
          const o = {};
          colSpecs.forEach(sp => {
            const asM = sp.match(/^(\w+)\s+AS\s+(\w+)$/i);
            const c = asM ? asM[1] : sp, al = asM ? asM[2] : sp;
            o[al] = r[c];
          });
          return o;
        });
      }
      if (orderCol) {
        const mul = (orderDir || 'ASC').toUpperCase() === 'DESC' ? -1 : 1;
        rows.sort((a, b) => (a[orderCol] > b[orderCol] ? 1 : a[orderCol] < b[orderCol] ? -1 : 0) * mul);
      }
      if (limRaw) rows = rows.slice(0, Number(limRaw));
      lastRows = rows;
    }
    return lastRows;
  }

  // ==================== ÇALIŞTIRMA VE SANDBOX ÖNİZLEME ====================
  function buildHtmlBundle() {
    let html = st.files['index.html'] ?? st.files[st.activeFile] ?? '';
    const css = st.files['stil.css'] || st.files['style.css'] || '';
    const js = st.files['script.js'] || st.files['app.js'] || '';
    if (css) html = html.replace(/<link[^>]+href=["'](?:stil|style)\.css["'][^>]*>/i, '<style>' + css.replace(/<\/style/gi, '') + '</style>');
    if (js) html = html.replace(/<script[^>]+src=["'](?:script|app)\.js["'][^>]*>\s*<\/script>/i, '<script>' + js.replace(/<\/script/gi, '') + '<\/script>');
    const csp = '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; script-src \'unsafe-inline\'; img-src data:; form-action \'none\'; base-uri \'none\'; connect-src \'none\'">';
    return csp + html;
  }

  let previewWidth = '100%';
  function renderHtmlPreview(codeHtml) {
    const f = document.createElement('iframe');
    f.setAttribute('sandbox', 'allow-scripts');
    f.setAttribute('title', 'Güvenli canlı önizleme');
    f.style.width = previewWidth;
    f.srcdoc = codeHtml;
    $('csOutputArea').replaceChildren(f);
  }

  function showConsole(text, isError = false, kind = '', engineInfo = null) {
    const frag = document.createDocumentFragment();
    if (engineInfo && engineInfo.engine) {
      const pill = document.createElement('div');
      pill.className = 'cs-engine-pill ' + (engineInfo.engine === 'pyodide' ? 'pyodide' : 'edu');
      pill.textContent = engineInfo.engine === 'pyodide'
        ? '🐍 Gerçek Python Motoru: Pyodide ' + (engineInfo.version || '0.27.4') + ' (CPython WASM)'
        : '⚡ Eğitim Yorumlayıcısı (Hızlı / Çevrimdışı alt küme)' + (engineInfo.fallbackNote ? ' — ' + engineInfo.fallbackNote : '');
      frag.appendChild(pill);
    }
    const pre = document.createElement('pre');
    pre.className = 'cs-console' + (isError ? ' invalid' : '');
    pre.textContent = (isError ? '❌ ' + (kind === 'syntax' ? '[Sözdizimi Hatası] ' : kind === 'logic' ? '[Mantık Hatası] ' : '[Çalışma Zamanı Hatası] ') : '') + (text || 'Çıktı yok.');
    frag.appendChild(pre);
    $('csOutputArea').replaceChildren(frag);
    const engTag = engineInfo?.engine === 'pyodide' ? ' (Pyodide WASM)' : engineInfo?.engine === 'edu' ? ' (Eğitim Yorumlayıcısı)' : '';
    $('csOutStatus').textContent = isError ? 'Hata — önceki çıktı geçersiz kılındı' + engTag : '✓ Başarıyla çalıştırıldı' + engTag;
    $('csOutStatus').className = 'cs-out-status ' + (isError ? 'err' : 'ok');
    $('csErrSummary').textContent = isError ? '⚠ Hata var' : '✓ Sözdizimi temiz';
  }

  async function runActiveCode() {
    const mySession = langSessionSeq;
    const activeLang = st.activeLanguage || st.lang || 'python';
    switchRightTab('output');
    const code = $('csCode').value;
    st.files[st.activeFile] = code;
    saveCurrentLangDraft();
    saveStore();
    trackActivity(false);
    // Hata durumunda eski başarılı çıktıyı anında temizle!
    $('csOutStatus').textContent = 'Çalıştırılıyor...';
    $('csOutStatus').className = 'cs-out-status';
    $('csOutputArea').innerHTML = '<pre class="cs-console">Çalıştırılıyor...</pre>';
    if (window.LCCodeAssist) window.LCCodeAssist.report($('csCode'));

    if (activeLang === 'python') {
      const r = await runPythonIsolated(code, $('csStdin').value);
      if (mySession !== langSessionSeq || r.cancelled) return { ok: false, cancelled: true };
      if (r.ok) showConsole(r.out, false, '', r);
      else {
        recordErrorCategory(r.error, curTask?.topic || '');
        showConsole(r.error, true, r.kind, r);
        if (window.LCCodeAssist) window.LCCodeAssist.report($('csCode'), r.error);
      }
      analyzeQuality(code, 'python');
      return r;
    }
    if (activeLang === 'html') {
      renderHtmlPreview(buildHtmlBundle());
      $('csOutStatus').textContent = '✓ Kısıtlı Sandbox önizleme güncellendi';
      $('csOutStatus').className = 'cs-out-status ok';
      analyzeQuality(code, 'html');
      return { ok: true, out: code };
    }
    if (activeLang === 'js') {
      const r = await runJsIsolated(code);
      if (mySession !== langSessionSeq) return { ok: false, cancelled: true };
      if (r.ok) showConsole(r.out, false);
      else {
        showConsole(r.error, true, r.kind);
        if (window.LCCodeAssist) window.LCCodeAssist.report($('csCode'), r.error);
      }
      analyzeQuality(code, 'js');
      return r;
    }
    if (activeLang === 'sql') {
      const sqlCapsBanner =
        '<div id="csSqlCapsNotice" style="font-size:11.8px;padding:7px 10px;border-radius:8px;background:var(--surface-2);border:1px solid var(--line);margin-bottom:8px;line-height:1.45">' +
          '<strong>🗄 İzole SQL Eğitim Motoru — Desteklenenler:</strong> <code>SELECT</code>, <code>WHERE</code> (<code>= != &lt;&gt; &gt; &lt; &gt;= &lt;= LIKE AND OR</code>), <code>GROUP BY</code>, <code>COUNT/AVG/SUM/MIN/MAX</code>, <code>AS</code>, <code>ORDER BY</code>, <code>LIMIT</code>, <code>CREATE TABLE</code>, <code>INSERT INTO</code> · ' +
          '<strong>Sınırlar:</strong> <code>JOIN</code>, <code>HAVING</code>, alt sorgu (subquery), <code>UPDATE</code>/<code>DELETE</code> desteklenmez.' +
        '</div>';
      try {
        const rows = runSqlEngine(code);
        if (!rows.length) {
          $('csOutputArea').innerHTML = sqlCapsBanner + '<pre class="cs-console">Sorgu çalıştı, 0 kayıt döndü.</pre>';
          $('csOutStatus').textContent = '✓ Sorgu çalıştı (0 kayıt)';
          $('csOutStatus').className = 'cs-out-status ok';
        } else {
          const cols = Object.keys(rows[0]);
          $('csOutputArea').innerHTML =
            sqlCapsBanner +
            '<div class="muted" style="font-size:12px">' + rows.length + ' kayıt döndü (İzole SQL Eğitim Motoru · Tablolar: ogrenciler, dersler, projeler)</div>' +
            '<table class="cs-sql-table"><thead><tr>' + cols.map(c => '<th>' + esc(c) + '</th>').join('') + '</tr></thead><tbody>' +
            rows.map(r => '<tr>' + cols.map(c => '<td>' + esc(r[c]) + '</td>').join('') + '</tr>').join('') +
            '</tbody></table>';
          $('csOutStatus').textContent = '✓ ' + rows.length + ' kayıt döndü';
          $('csOutStatus').className = 'cs-out-status ok';
        }
        return { ok: true, rows };
      } catch (err) {
        showConsole(err.message + '\n[Not: Desteklenenler: SELECT/WHERE(AND,OR,LIKE)/GROUP BY/ORDER BY/LIMIT/INSERT/CREATE. JOIN, HAVING, alt sorgu ve UPDATE/DELETE desteklenmez.]', true, 'syntax');
        return { ok: false, kind: 'syntax', error: err.message };
      }
    }
    if (activeLang === 'board') {
      const logs = [...code.matchAll(/Serial\.println?\(\s*"([^"]*)"\s*\)/g)].map(m => m[1]);
      const writes = [...code.matchAll(/digitalWrite\(\s*(\w+)\s*,\s*(HIGH|LOW)\s*\)/g)].map(m => 'GPIO ' + m[1] + ' -> ' + m[2]);
      const expHref = 'circuit-lab/index.html' + (curTask?.circuitExp ? ('?exp=' + encodeURIComponent(curTask.circuitExp)) : '');
      const msg = (writes.length ? 'Pin İşlemleri (statik tarama): ' + writes.join(', ') + '\n' : '') +
        (logs.length ? 'Seri Monitör (metin sabiti):\n' + logs.join('\n') : 'Seri çıktı komutu bulunamadı. Canlı devre ve sensör akışı için Circuit Lab 4.3’ü aç.');
      $('csOutputArea').innerHTML =
        '<div class="cs-sim-honesty"><strong>🔌 Arduino / ESP32 Eğitim Simülatörü (Gerçek Donanım Derleyicisi Değildir)</strong><br>Bu panel gerçek avr-gcc / ESP-IDF derlemesi yapmaz; kod yalnızca statik olarak taranır. Etkileşimli devre için <a href="' + expHref + '"><strong>Circuit Lab 4.3 deneyini aç →</strong></a></div>' +
        '<pre class="cs-console">' + esc(msg) + '</pre>';
      $('csOutStatus').textContent = '⚙ Eğitim Simülatörü — Gerçek derleme yapılmadı';
      $('csOutStatus').className = 'cs-out-status';
      return { ok: true, simulatorOnly: true, out: msg };
    }
    const prints = [...code.matchAll(/(?:Console\.WriteLine|System\.out\.println|println|echo)\s*\(?\s*"([^"]*)"\s*\)?/g)].map(m => m[1]);
    const simName = LANG_CONFIG[activeLang]?.name || activeLang;
    const simOut = prints.length ? prints.join('\n') : 'Statik sabit metin çıktısı bulunamadı (değişken/ifade hesaplamaları gerçek derleyici gerektirir).';
    $('csOutputArea').innerHTML =
      '<div class="cs-sim-honesty"><strong>⚙ ' + esc(simName) + ' Eğitim Simülatörü — Gerçek Derleyici Değildir</strong><br>Statik tarayıcı ortamında sunucu tarafı ' + esc(simName) + ' derleyicisi çalışmaz. Gerçek çalıştırma yapılmaz; yalnızca sabit çıktı metinleri ve yapısal kurallar önizlenir.</div>' +
      '<pre class="cs-console">' + esc(simOut) + '</pre>';
    $('csOutStatus').textContent = '⚙ ' + simName + ' Simülatör Ön İnceleme (Derleme Değildir)';
    $('csOutStatus').className = 'cs-out-status';
    return { ok: true, simulatorOnly: true, out: prints.join('\n') };
  }

  let curTaskFails = 0;
  function updateAdaptiveAndProgressiveHint(allOk) {
    if (allOk) {
      curTaskFails = 0;
      st.adaptiveStreak = Math.max(1, (st.adaptiveStreak || 0) + 1);
      saveStore();
      return st.adaptiveStreak >= 2 ? '<div class="cs-test-row pass"><span>🚀</span><div><b>Otomatik Zorluk Önerisi:</b> Üst üste ' + st.adaptiveStreak + ' görevde başarılı oldun! Bir üst seviyeye (Orta/İleri) geçebilirsin.</div></div>' : '';
    }
    curTaskFails++;
    st.adaptiveStreak = Math.min(-1, (st.adaptiveStreak || 0) - 1);
    saveStore();
    updateAdaptiveBadge();
    if (examLocks.hints || !curTask || !Array.isArray(curTask.hints)) return '';
    // Çözümü ASLA doğrudan açma; yalnızca kademeli ipucu 1 -> 2 göster
    const hintIdx = Math.min(curTaskFails - 1, 1);
    const label = hintIdx === 0 ? 'Aşamalı İpucu 1/2 (Küçük İpucu)' : 'Aşamalı İpucu 2/2 (Detaylı Açıklama)';
    const hintText = curTask.hints[hintIdx] || curTask.hints[0] || '';
    if ($('csHintOut')) $('csHintOut').textContent = label + ': ' + hintText;
    return '<div class="cs-test-row" style="border-left:4px solid #f59e0b;background:rgba(245,158,11,.08)"><span>💡</span><div><b>' + esc(label) + '</b><div>' + esc(hintText) + '</div>' +
      (curTaskFails >= 2 && !examLocks.solution ? '<small class="muted">İstersen sağdaki <b>💡 Asistan → 3. Örnek Çözüm</b> düğmesiyle çözümü kendin açabilirsin.</small>' : '<small class="muted">Çözüm doğrudan gösterilmez; önce küçük ipucuyla tekrar dene.</small>') +
      '</div></div>';
  }

  // ==================== AKILLI TEST & DEĞERLENDİRME ====================
  async function runTaskTests() {
    switchRightTab('tests');
    const body = $('csTestsBody');
    if (!curTask) {
      body.innerHTML = '<p class="muted">Aktif görev yok. Üstteki mod çubuğundan <strong>Akıllı Görev</strong>, <strong>Görselden Kodlama</strong>, <strong>Hata Avı</strong> veya <strong>Eksik Kod</strong> seç.</p>';
      return;
    }
    const code = $('csCode').value;
    st.files[st.activeFile] = code;
    if (curTask.visualChecks) {
      const checks = curTask.visualChecks(code);
      const passed = checks.filter(c => c.ok).length;
      const allOk = passed === checks.length;
      $('csTestBadge').textContent = passed + '/' + checks.length;
      const hintBanner = updateAdaptiveAndProgressiveHint(allOk);
      body.innerHTML =
        '<div class="cs-test-row ' + (allOk ? 'pass' : 'fail') + '"><strong>' + (allOk ? '🎉 Tüm tasarım, yerleşim ve erişilebilirlik kriterleri geçti! (+30 XP)' : '⚠ ' + passed + ' / ' + checks.length + ' kriter geçti') + '</strong></div>' +
        (curTask.targetHtml ? '<div id="csVisualCompareMount"></div>' : '') +
        hintBanner +
        checks.map(c => '<div class="cs-test-row ' + (c.ok ? 'pass' : 'fail') + '"><span>' + (c.ok ? '✓' : '✕') + '</span><div><b>' + esc(c.name) + '</b><div>' + esc(c.detail) + '</div></div></div>').join('');
      if (curTask.targetHtml) {
        const mnt = $('csVisualCompareMount');
        if (mnt) mnt.replaceChildren(buildVisualCompareNode(curTask.targetHtml, buildHtmlBundle()));
      }
      recordMastery(curTask.topic, allOk);
      if (allOk) { trackActivity(true); addMainXp(30); markTaskCompleted(curTask); }
      return;
    }
    if (Array.isArray(curTask.expectedRows) || curTask.sqlCheck) {
      try {
        const rows = runSqlEngine(code);
        const res = Array.isArray(curTask.expectedRows)
          ? compareSqlResultTables(rows, curTask.expectedRows, Boolean(curTask.orderMatters))
          : curTask.sqlCheck(rows);
        $('csTestBadge').textContent = res.ok ? '1/1' : '0/1';
        const hintBanner = updateAdaptiveAndProgressiveHint(res.ok);
        const diffHtml = Array.isArray(curTask.expectedRows)
          ? '<div class="cs-sql-diff-grid">' +
              '<div class="cs-sql-diff-box"><h5>🎯 Beklenen Sonuç Tablosu (' + curTask.expectedRows.length + ' kayıt)</h5>' + renderSqlTableHtml(curTask.expectedRows) + '</div>' +
              '<div class="cs-sql-diff-box"><h5>▶ Senin Sorgunun Sonucu (' + rows.length + ' kayıt)</h5>' + renderSqlTableHtml(rows) + '</div>' +
            '</div>'
          : '<div class="cs-sql-diff-box" style="margin-top:6px"><h5>▶ Üretilen Sonuç Tablosu (' + rows.length + ' kayıt)</h5>' + renderSqlTableHtml(rows) + '</div>';
        body.innerHTML = '<div class="cs-test-row ' + (res.ok ? 'pass' : 'fail') + '"><span>' + (res.ok ? '✓' : '✕') + '</span><div style="flex:1"><b>SQL Sonuç Tablosu Doğrulaması</b><div>' + esc(res.detail) + '</div>' + diffHtml + '</div></div>' + hintBanner;
        recordMastery(curTask.topic, res.ok);
        if (res.ok) { trackActivity(true); addMainXp(30); markTaskCompleted(curTask); }
      } catch (err) {
        $('csTestBadge').textContent = '0/1';
        const hintBanner = updateAdaptiveAndProgressiveHint(false);
        body.innerHTML = '<div class="cs-test-row fail"><span>✕</span><div><b>SQL Sözdizimi Hatası</b><div>' + esc(err.message) + '</div></div></div>' + hintBanner;
      }
      return;
    }
    if (curTask.expectedOut !== undefined) {
      const mySession = langSessionSeq;
      const r = await runJsIsolated(code);
      if (mySession !== langSessionSeq) return;
      const ok = r.ok && String(r.out || '').trim() === String(curTask.expectedOut).trim();
      $('csTestBadge').textContent = ok ? '1/1' : '0/1';
      const hintBanner = updateAdaptiveAndProgressiveHint(ok);
      body.innerHTML = '<div class="cs-test-row ' + (ok ? 'pass' : 'fail') + '"><span>' + (ok ? '✓' : '✕') + '</span><div style="flex:1"><b>JavaScript Çıktı Testi</b><div>' + esc(ok ? 'Beklenen çıktı ile birebir eşleşti — farklı geçerli çözümler kabul edilir! (+30 XP)' : (r.ok ? 'Hedef ve gerçek çıktı karşılaştırması aşağıdadır:' : r.error)) + '</div>' + (r.ok ? buildOutputDiffHtml(curTask.expectedOut, r.out) : '') + '</div></div>' + hintBanner;
      recordMastery(curTask.topic, ok);
      if (ok) { trackActivity(true); addMainXp(30); markTaskCompleted(curTask); }
      return;
    }
    if (Array.isArray(curTask.simChecks)) {
      const results = curTask.simChecks.map((item, i) => {
        const isObj = item && !(item instanceof RegExp) && item.re;
        const rx = isObj ? item.re : item;
        const label = isObj ? item.label : ('Yapısal Ölçüt ' + (i + 1));
        return { name: label, ok: rx instanceof RegExp ? rx.test(code) : false };
      });
      const passed = results.filter(x => x.ok).length;
      const allOk = passed === results.length;
      const simName = LANG_CONFIG[curTask.lang]?.name || curTask.lang;
      $('csTestBadge').textContent = passed + '/' + results.length;
      const hintBanner = updateAdaptiveAndProgressiveHint(allOk);
      const simScope = curTask.lang === 'board'
        ? 'Bu dilde gerçek donanım derlemesi (avr-gcc / ESP-IDF) yapılmaz; aşağıda yalnızca kodunuzun gömülü yapı ve sözdizimi ölçütlerine uygunluğu kontrol edilir.'
        : 'Bu dilde gerçek sunucu derlemesi yapılmaz; aşağıda yalnızca kodunuzun sözdizimi ve yapısal kurallara uygunluğu kontrol edilir. Gerçek derleme için yerel IDE veya öğretmen değerlendirmesi önerilir.';
      const honestyNotice =
        '<div class="cs-sim-honesty"><strong>⚙ ' + esc(simName) + ' Eğitim Simülatörü Sınırı (Gerçek Derleme Değildir)</strong><br>' +
        simScope +
        (curTask.circuitExp ? ' <a href="circuit-lab/index.html?exp=' + encodeURIComponent(curTask.circuitExp) + '"><strong>⚡ İlgili Circuit Lab 4.3 deneyini aç (' + esc(curTask.circuitExp) + ') →</strong></a>' : '') +
        '</div>';
      body.innerHTML =
        honestyNotice +
        '<div class="cs-test-row ' + (allOk ? 'pass' : 'fail') + '"><strong>' + (allOk ? '✓ Yapısal simülatör ölçütleri sağlandı (gerçek derleme değildir · +30 XP)' : '⚠ ' + passed + ' / ' + results.length + ' yapısal ölçüt sağlandı') + '</strong></div>' +
        hintBanner +
        results.map(x => '<div class="cs-test-row ' + (x.ok ? 'pass' : 'fail') + '"><span>' + (x.ok ? '✓' : '✕') + '</span><div><b>' + esc(x.name) + '</b></div></div>').join('');
      recordMastery(curTask.topic, allOk);
      if (allOk) { trackActivity(true); addMainXp(30); markTaskCompleted(curTask); }
      return;
    }
    if (!curTask.tests || !curTask.tests.length) return;
    const mySession = langSessionSeq;
    body.innerHTML = '<p class="muted">Görünür ve gizli test senaryoları çalıştırılıyor...</p>';
    const rows = [];
    for (const tc of curTask.tests) {
      const r = await runPythonIsolated(code, tc.stdin);
      if (mySession !== langSessionSeq || r.cancelled) return;
      if (!r.ok) {
        rows.push({ name: tc.name, ok: false, kind: r.kind, detail: r.error, hidden: tc.hidden });
      } else {
        const got = String(r.out || '').trim();
        const exp = String(tc.expected || '').trim();
        const ok = got === exp;
        rows.push({
          name: tc.name, ok, kind: ok ? '' : 'logic', hidden: tc.hidden,
          exp, got,
          detail: ok ? 'Beklenen çıktı ile eşleşti.' : (tc.hidden ? 'Gizli test girdisinde mantık hatası oluştu (çıktı eşleşmedi).' : 'Hedef çıktı ile üretilen çıktı arasında fark var:')
        });
      }
    }
    const passed = rows.filter(x => x.ok).length;
    const allOk = passed === rows.length;
    $('csTestBadge').textContent = passed + '/' + rows.length;
    const hintBanner = updateAdaptiveAndProgressiveHint(allOk);
    const pyoNote = (curTask.requiresPyodide && st.pyEngine === 'edu')
      ? '<div class="cs-sim-honesty">ℹ Bu ileri görev <code>def</code> / sözlük / list comprehension içerdiği için üst araç çubuğundan <strong>🐍 Gerçek Python (Pyodide WASM)</strong> motorunu seçmen önerilir.</div>'
      : '';
    body.innerHTML =
      pyoNote +
      '<div class="cs-test-row ' + (allOk ? 'pass' : 'fail') + '"><strong>' + (allOk ? '🎉 Tüm görünür ve gizli testler geçti! Farklı geçerli algoritmalar ve fonksiyonlar çıktı tabanlı kabul edildi (+30 XP)' : '⚠ ' + passed + ' / ' + rows.length + ' test geçti') + '</strong></div>' +
      hintBanner +
      rows.map(r => '<div class="cs-test-row ' + (r.ok ? 'pass' : 'fail') + '"><span>' + (r.ok ? '✓' : '✕') + '</span><div style="flex:1"><b>' + esc(r.name) + (r.hidden ? ' 🔒' : '') + '</b><div>' + esc(r.detail) + '</div>' + (!r.hidden && r.exp !== undefined ? buildOutputDiffHtml(r.exp, r.got) : '') + '</div></div>').join('');
    recordMastery(curTask.topic, allOk);
    if (allOk) { trackActivity(true); addMainXp(30); markTaskCompleted(curTask); }
  }

  function analyzeQuality(code, lang) {
    const tips = [];
    if (code.split('\n').length > 3 && !/(#|\/\/|\/\*|<!--)/.test(code)) tips.push('Okunabilirlik: Kodunun amacını özetleyen kısa bir yorum satırı ekle.');
    if (lang === 'python' && /\bprint\s*\(/.test(code) && /==\s*True/.test(code)) tips.push('Verimlilik: `if x == True:` yerine doğrudan `if x:` yazabilirsin.');
    if (lang === 'html' && /<img(?![^>]*\balt=)/i.test(code)) tips.push('Erişilebilirlik: <img> etiketlerine açıklayıcı alt="" niteliği ekle.');
    $('csQualityOut').innerHTML = tips.length
      ? '<strong>📋 Okunabilirlik &amp; Verimlilik Önerileri</strong>' + tips.map(t => '<div>• ' + esc(t) + '</div>').join('')
      : '<strong>📋 Kod Kalitesi</strong><div>✓ Kodun temiz ve okunabilir görünüyor.</div>';
  }

  // ==================== MOD YÖNETİMİ ====================
  function switchRightTab(tab) {
    document.querySelectorAll('.cs-rtab').forEach(b => {
      const on = b.dataset.rtab === tab;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', String(on));
    });
    document.querySelectorAll('.cs-rpanel').forEach(p => p.classList.toggle('active', p.dataset.rpanel === tab));
  }

  function buildVisualCompareNode(targetHtml, studentBundleHtml) {
    const wrap = document.createElement('div');
    wrap.className = 'cs-visual-compare';
    const cspStatic = '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src data:">';
    const makeCol = (title, html, allowScripts) => {
      const col = document.createElement('div');
      col.className = 'cs-vc-col';
      const hd = document.createElement('div');
      hd.className = 'cs-vc-head';
      hd.textContent = title;
      const f = document.createElement('iframe');
      f.className = 'cs-vc-frame';
      f.setAttribute('sandbox', allowScripts ? 'allow-scripts' : '');
      f.setAttribute('title', title);
      f.srcdoc = allowScripts ? html : (cspStatic + html);
      col.append(hd, f);
      return col;
    };
    wrap.append(
      makeCol('🎯 Hedef Tasarım', targetHtml, false),
      makeCol('🧑‍💻 Senin Tasarımın', studentBundleHtml, true)
    );
    return wrap;
  }

  function loadTask(task) {
    if (!task) return;
    curTask = task;
    curTaskFails = 0;
    const lang = task.lang || st.activeLanguage || 'python';
    st.activeLanguage = lang;
    st.lang = lang;
    const fname = LANG_CONFIG[lang]?.defaultFile || 'main.py';
    st.files = { [fname]: task.starter };
    st.activeFile = fname;
    updateEngineInfo();
    renderFileTreeAndTabs();
    renderEditorState();
    $('csTargetTab').hidden = !task.targetHtml;
    if (task.targetHtml) {
      $('csTargetBody').replaceChildren(buildVisualCompareNode(task.targetHtml, buildHtmlBundle()));
    }
    $('csHintSteps').hidden = examLocks.hints;
    $('csHint3Btn').hidden = examLocks.solution;
    $('csHintOut').textContent = '';
    $('csTestBadge').textContent = '0';
  }

  function pickAdaptiveTask(lang, level, mode) {
    const byLang = TASKS.filter(t => t.lang === lang);
    let pool = byLang.filter(t => (!mode || mode === 'smart' ? t.mode === 'smart' : t.mode === mode));
    if (level && level !== 'Tümü') { const lv = pool.filter(t => t.level === level); if (lv.length) pool = lv; }
    if (!pool.length) pool = byLang;
    if (!pool.length) return null;
    pool.sort((a, b) => {
      const ma = st.mastery[a.topic] || { pass: 0, fail: 0 };
      const mb = st.mastery[b.topic] || { pass: 0, fail: 0 };
      return (mb.fail - mb.pass) - (ma.fail - ma.pass);
    });
    return pool[0];
  }

  function stopExamTimer() {
    if (examTimerInt) { clearInterval(examTimerInt); examTimerInt = null; }
    $('csExamTimer').hidden = true;
  }

  function setMode(mode) {
    const lang = st.activeLanguage || st.lang || 'python';
    const cfg = LANG_CONFIG[lang] || LANG_CONFIG.python;
    if (!cfg.modes.includes(mode)) mode = 'free';
    if ((st.mode === 'free' || st.mode === 'project') && mode !== 'free' && mode !== 'project') {
      saveCurrentLangDraft();
    }
    st.mode = mode;
    stopExamTimer();
    examLocks = { hints: false, intellisense: false, solution: false };
    document.querySelectorAll('.cs-mode-btn').forEach(b => {
      const on = b.dataset.csMode === mode;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', String(on));
    });
    const tb = $('csTaskBanner');
    $('csAlgoPanel').hidden = mode !== 'algo';
    $('csIdeGrid').hidden = mode === 'algo';

    if (mode === 'free') {
      curTask = null;
      tb.hidden = true;
      tb.innerHTML = '';
      $('csTargetTab').hidden = true;
      $('csHintSteps').hidden = true;
      const savedDraft = st.langDrafts && st.langDrafts[lang];
      if (savedDraft && savedDraft.files && Object.keys(savedDraft.files).length) {
        st.projectName = savedDraft.projectName || (PROJECT_TEMPLATES[lang]?.name || lang);
        st.files = { ...savedDraft.files };
        st.activeFile = savedDraft.activeFile && st.files[savedDraft.activeFile] !== undefined ? savedDraft.activeFile : Object.keys(st.files)[0];
        renderFileTreeAndTabs();
        renderEditorState();
      }
      return;
    }
    if (mode === 'algo') {
      tb.hidden = true;
      renderAlgoLab();
      return;
    }
    if (mode === 'project') {
      curTask = null;
      tb.hidden = false;
      tb.innerHTML =
        '<div class="cs-task-desc-row"><div><h3>📁 ' + esc(cfg.name) + ' — Çok Dosyalı Proje Geliştirme</h3><p>Aktif dil (<strong>' + esc(cfg.name) + '</strong>) için dosyalarını düzenle, kaydet veya tek tıkla <strong>ZIP</strong> olarak indir.</p></div>' +
        '<div class="cs-task-controls">' +
          '<button type="button" class="primary sm" id="csTplActiveLang">📦 ' + esc(cfg.name) + ' Başlangıç Şablonunu Yükle</button>' +
          (lang === 'board' ? '<a class="secondary sm" href="circuit-lab/index.html" style="text-decoration:none">⚡ Circuit Lab 4.3’ü Aç →</a>' : '') +
        '</div></div>';
      $('csTplActiveLang').onclick = () => loadTemplate(lang);
      return;
    }
    if (mode === 'predict') {
      const t = TASKS.find(x => x.lang === lang && x.mode === 'predict');
      if (!t) { setMode('free'); return; }
      loadTask(t);
      tb.hidden = false;
      tb.innerHTML =
        '<div class="cs-task-desc-row"><div><h3>🔮 ' + esc(cfg.name) + ' — ' + esc(t.title) + '</h3><p>' + esc(t.desc) + '</p></div>' +
        '<div class="cs-task-controls"><input id="csPredictIn" type="text" placeholder="Tahmin ettiğin çıktı..." aria-label="Çıktı tahmini"><button type="button" class="primary sm" id="csPredictCheck">✓ Tahmini Kontrol Et</button><span id="csPredictRes" style="font-weight:700"></span></div></div>';
      $('csPredictCheck').onclick = () => {
        const ok = $('csPredictIn').value.trim() === t.expectedPredict;
        $('csPredictRes').textContent = ok ? '✓ Doğru tahmin! (+20 XP)' : '✕ Tekrar izle veya Akıllı Asistan’dan ipucu al.';
        $('csPredictRes').style.color = ok ? '#059669' : '#dc2626';
        recordMastery(t.topic, ok);
        if (ok) { trackActivity(true); addMainXp(20); markTaskCompleted(t); }
      };
      return;
    }
    if (mode === 'exam') {
      examLocks = { hints: true, intellisense: true, solution: true };
      const t = pickAdaptiveTask(lang, 'Başlangıç', 'smart');
      if (!t) { setMode('free'); return; }
      loadTask(t);
      examSecondsLeft = 15 * 60;
      $('csExamTimer').hidden = false;
      const tick = () => {
        const mm = String(Math.floor(examSecondsLeft / 60)).padStart(2, '0');
        const ss = String(examSecondsLeft % 60).padStart(2, '0');
        $('csExamTimer').textContent = '⏱ ' + mm + ':' + ss;
        if (examSecondsLeft > 0) examSecondsLeft--;
      };
      tick();
      examTimerInt = setInterval(tick, 1000);
      tb.hidden = false;
      tb.innerHTML =
        '<div class="cs-task-desc-row"><div><h3>⏱ Sınav Modu (' + esc(cfg.name) + ') — ' + esc(t.title) + '</h3><p>' + esc(t.desc) + '</p>' +
        '<div class="cs-task-badges"><span class="cs-badge accent">🔒 İpuçları ve Örnek Çözüm Kapalı</span><span class="cs-badge">Süre: 15 dk</span></div></div>' +
        '<a class="secondary sm" href="sinav-merkezi.html" style="text-decoration:none">Sınav Merkezine Git →</a></div>';
      return;
    }

    const taskFilter = { level: 'Tümü', topic: 'Tümü', dur: 'Tümü', status: 'Tümü' };
    function filterLangTasks(baseList, f) {
      return baseList.filter(t => {
        if (f.level !== 'Tümü' && t.level !== f.level) return false;
        if (f.topic !== 'Tümü' && t.topic !== f.topic) return false;
        const d = Number(t.durationMin || 15);
        if (f.dur === '10' && d > 10) return false;
        if (f.dur === '15' && d > 15) return false;
        if (f.dur === '20+' && d < 20) return false;
        const kind = getCompletionKind(t.id);
        const solved = Boolean(kind);
        if (f.status === 'solved' && !solved) return false;
        if (f.status === 'unsolved' && solved) return false;
        if (f.status === 'engine' && kind !== 'engine') return false;
        if (f.status === 'simulator' && kind !== 'simulator') return false;
        return true;
      });
    }

    function renderSmartTaskBanner(activeTask) {
      const langTasks = TASKS.filter(x => x.lang === lang && (mode === 'smart' ? x.mode === 'smart' : x.mode === mode));
      const topics = [...new Set(langTasks.map(x => x.topic).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'tr'));
      const filtered = filterLangTasks(langTasks, taskFilter);
      const solvedInLang = langTasks.filter(x => isTaskCompleted(x.id)).length;
      const allCompletedIds = Object.keys(st.completedTasks || {}).filter(id => TASKS.some(t => t.id === id));
      const engineSolvedTotal = allCompletedIds.filter(id => getCompletionKind(id) === 'engine').length;
      const simSolvedTotal = allCompletedIds.filter(id => getCompletionKind(id) === 'simulator').length;
      const weakest = Object.entries(st.mastery).sort((a, b) => (b[1].fail - b[1].pass) - (a[1].fail - a[1].pass))[0];
      const activeKind = getCompletionKind(activeTask.id);
      const activeSolvedPill = activeKind === 'engine'
        ? ' <span class="cs-solved-pill" title="Gerçek yürütme motorunda doğrulandı">✓ Motor Doğrulamalı</span>'
        : activeKind === 'simulator'
          ? ' <span class="cs-solved-pill sim" title="Tarayıcı içi eğitim simülatöründe yapısal ölçütleri geçti (gerçek derleme değildir)">⚙ Simülatör Onaylı</span>'
          : '';
      tb.hidden = false;
      tb.innerHTML =
        (mode === 'smart'
          ? '<div class="cs-task-controls">' +
              '<span class="cs-badge accent">Aktif Dil: ' + esc(cfg.name) + ' (' + langTasks.length + ' görev)</span>' +
              '<span class="cs-badge" title="270 özgün görev hedefine giden doğrulanmış aşama sayısı">📚 Görev Bankası: ' + TASKS.length + ' / 270</span>' +
              '<span class="cs-solved-pill' + (cfg.isSimulator ? ' sim' : '') + '" id="csSolvedSummaryPill" title="Gerçek kod motorunda doğrulananlar ile eğitim simülatöründe tamamlananlar ayrı takip edilir">' +
                (cfg.isSimulator ? '⚙' : '✓') + ' Bu dil: ' + solvedInLang + '/' + langTasks.length + ' · ✓ Motor: ' + engineSolvedTotal + ' · ⚙ Simülatör: ' + simSolvedTotal +
              '</span>' +
              '<button type="button" class="secondary sm" id="csBannerWsBtn">📄 Çalışma Kâğıdı</button>' +
              (weakest ? '<span class="cs-badge">Uyarlamalı öneri: ' + esc(weakest[0]) + '</span>' : '') +
            '</div>' +
            '<div class="cs-filter-row" aria-label="Görev filtreleri">' +
              '<select id="csGenLevel" aria-label="Zorluk seviyesi">' +
                ['Tümü', 'Başlangıç', 'Orta', 'İleri'].map(lv => '<option value="' + lv + '"' + (taskFilter.level === lv ? ' selected' : '') + '>' + (lv === 'Tümü' ? 'Zorluk: Tümü' : lv) + '</option>').join('') +
              '</select>' +
              '<select id="csFilterTopic" aria-label="Konu filtresi">' +
                '<option value="Tümü"' + (taskFilter.topic === 'Tümü' ? ' selected' : '') + '>Konu: Tümü (' + topics.length + ')</option>' +
                topics.map(tp => '<option value="' + esc(tp) + '"' + (taskFilter.topic === tp ? ' selected' : '') + '>' + esc(tp) + '</option>').join('') +
              '</select>' +
              '<select id="csFilterDur" aria-label="Süre filtresi">' +
                '<option value="Tümü"' + (taskFilter.dur === 'Tümü' ? ' selected' : '') + '>Süre: Tümü</option>' +
                '<option value="10"' + (taskFilter.dur === '10' ? ' selected' : '') + '>≤ 10 dk (Hızlı)</option>' +
                '<option value="15"' + (taskFilter.dur === '15' ? ' selected' : '') + '>≤ 15 dk (Standart)</option>' +
                '<option value="20+"' + (taskFilter.dur === '20+' ? ' selected' : '') + '>20+ dk (Derin)</option>' +
              '</select>' +
              '<select id="csFilterStatus" aria-label="Tamamlanma durumu filtresi">' +
                '<option value="Tümü"' + (taskFilter.status === 'Tümü' ? ' selected' : '') + '>Durum: Tümü</option>' +
                '<option value="unsolved"' + (taskFilter.status === 'unsolved' ? ' selected' : '') + '>○ Çözülmemiş (' + (langTasks.length - solvedInLang) + ')</option>' +
                '<option value="solved"' + (taskFilter.status === 'solved' ? ' selected' : '') + '>✓ Tamamlananlar (' + solvedInLang + ')</option>' +
                '<option value="engine"' + (taskFilter.status === 'engine' ? ' selected' : '') + '>✓ Motor Doğrulamalı</option>' +
                '<option value="simulator"' + (taskFilter.status === 'simulator' ? ' selected' : '') + '>⚙ Simülatör Onaylı</option>' +
              '</select>' +
              '<select id="csTaskPickerSel" class="cs-task-picker" aria-label="Görev seç">' +
                (filtered.length
                  ? filtered.map(t => {
                      const k = getCompletionKind(t.id);
                      const ico = k === 'engine' ? '✓ ' : k === 'simulator' ? '⚙ ' : '○ ';
                      return '<option value="' + esc(t.id) + '"' + (t.id === activeTask.id ? ' selected' : '') + '>' + ico + '[' + esc(t.level) + ' · ' + Number(t.durationMin || 15) + 'dk] ' + esc(t.title) + '</option>';
                    }).join('')
                  : '<option value="">Filtreye uyan görev yok</option>') +
              '</select>' +
              '<button type="button" class="primary sm" id="csGenBtn">✦ Sonraki (' + filtered.length + ')</button>' +
            '</div>'
          : '') +
        '<div class="cs-task-desc-row"><div><h3>🎯 ' + esc(cfg.name) + ' — ' + esc(activeTask.title) + activeSolvedPill + '</h3><p>' + esc(activeTask.desc) + '</p>' +
        ((activeTask.mebCode || activeTask.realLife)
          ? '<div class="cs-meb-box">' +
              (activeTask.mebCode ? '<div><strong>📘 Müfredat Eşleşmesi (MEB Bilişim Alanı):</strong> ' + esc(activeTask.mebCode) + (activeTask.mebVerified ? ' <span style="color:#047857;font-weight:700">(Resmî Kazanım)</span>' : ' <span class="muted">(Ders/konu eşleşmesi · otomatik kod üretilmez)</span>') + '</div>' : '') +
              (activeTask.realLife ? '<div><strong>🌍 Gerçek Hayat Bağlamı:</strong> ' + esc(activeTask.realLife) + '</div>' : '') +
            '</div>'
          : '') +
        ((activeTask.inputSpec || activeTask.expectedOutput || activeTask.criteria)
          ? '<div style="margin:6px 0;padding:7px 10px;border-radius:9px;background:var(--surface-2);border:1px solid var(--line);font-size:12px;display:grid;gap:2px">' +
              (activeTask.inputSpec ? '<div><strong>📥 Girdi:</strong> ' + esc(activeTask.inputSpec) + '</div>' : '') +
              (activeTask.expectedOutput ? '<div><strong>🎯 Beklenen Çıktı:</strong> ' + esc(activeTask.expectedOutput) + '</div>' : '') +
              (activeTask.criteria ? '<div><strong>📏 Değerlendirme Kriteri:</strong> ' + esc(activeTask.criteria) + '</div>' : '') +
            '</div>'
          : '') +
        '<div class="cs-task-badges"><span class="cs-badge accent">' + esc(activeTask.level) + '</span><span class="cs-badge">' + esc(activeTask.topic) + '</span><span class="cs-badge">⏱ ' + (activeTask.durationMin || 15) + ' dk</span>' +
        (activeTask.requiresPyodide ? '<span class="cs-badge">🐍 Pyodide WASM Önerilir</span>' : '') +
        (cfg.isSimulator || activeTask.simulatorOnly ? '<span class="cs-badge">⚙ Eğitim Simülatörü (Derleyici Değil)</span>' : '') +
        '</div></div>' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">' +
          (activeTask.targetHtml ? '<button type="button" class="secondary sm" id="csOpenTargetBtn">🎯 Hedef vs Senin Tasarımın</button>' : '') +
          (activeTask.circuitExp ? '<a class="primary sm" id="csTaskCircuitLink" href="circuit-lab/index.html?exp=' + encodeURIComponent(activeTask.circuitExp) + '" style="text-decoration:none">⚡ Circuit Lab: ' + esc(activeTask.circuitExp) + ' →</a>' : '') +
        '</div>' +
        '</div>';

      activeBannerRefresh = () => { if (curTask && st.mode === mode) renderSmartTaskBanner(curTask); };

      const applyFiltersAndPick = () => {
        const pool = filterLangTasks(langTasks, taskFilter);
        const nxt = pool.find(x => x.id === curTask?.id) || pool[0] || activeTask;
        if (nxt && nxt.id !== curTask?.id) loadTask(nxt);
        renderSmartTaskBanner(nxt || activeTask);
      };
      if ($('csGenLevel')) $('csGenLevel').onchange = () => { taskFilter.level = $('csGenLevel').value; applyFiltersAndPick(); };
      if ($('csFilterTopic')) $('csFilterTopic').onchange = () => { taskFilter.topic = $('csFilterTopic').value; applyFiltersAndPick(); };
      if ($('csFilterDur')) $('csFilterDur').onchange = () => { taskFilter.dur = $('csFilterDur').value; applyFiltersAndPick(); };
      if ($('csFilterStatus')) $('csFilterStatus').onchange = () => { taskFilter.status = $('csFilterStatus').value; applyFiltersAndPick(); };
      if ($('csBannerWsBtn')) $('csBannerWsBtn').onclick = openWorksheetBuilder;
      if ($('csTaskPickerSel')) {
        $('csTaskPickerSel').onchange = () => {
          const picked = TASKS.find(x => x.id === $('csTaskPickerSel').value);
          if (picked) { loadTask(picked); renderSmartTaskBanner(picked); }
        };
      }
      if ($('csGenBtn')) {
        $('csGenBtn').onclick = () => {
          const pool = filterLangTasks(langTasks, taskFilter);
          if (!pool.length) return;
          const idx = pool.findIndex(x => x.id === curTask?.id);
          const nxt = pool[(idx + 1) % pool.length];
          loadTask(nxt);
          renderSmartTaskBanner(nxt);
        };
      }
      if ($('csOpenTargetBtn')) $('csOpenTargetBtn').onclick = () => {
        if (curTask?.targetHtml) $('csTargetBody').replaceChildren(buildVisualCompareNode(curTask.targetHtml, buildHtmlBundle()));
        switchRightTab('target');
      };
    }

    const task = pickAdaptiveTask(lang, 'Tümü', mode);
    if (!task) { setMode('free'); return; }
    loadTask(task);
    renderSmartTaskBanner(task);
  }

  function loadTemplate(lang) {
    const tpl = PROJECT_TEMPLATES[lang] || PROJECT_TEMPLATES.python;
    st.activeLanguage = lang;
    st.lang = lang;
    st.projectName = tpl.name;
    st.files = { ...tpl.files };
    st.activeFile = tpl.active;
    saveCurrentLangDraft();
    saveStore();
    updateEngineInfo();
    renderFileTreeAndTabs();
    renderEditorState();
  }

  // ==================== ALGORİTMA LABORATUVARI ====================
  let algoArr = [42, 18, 65, 29, 84, 15, 53, 37];
  let algoTimer = null;
  function renderAlgoLab() {
    const p = $('csAlgoPanel');
    p.innerHTML =
      '<div class="lesson-top"><span class="step">📊</span><h2>Algoritma Laboratuvarı — Adım Adım Görselleştirme</h2><small>Kabarcık Sıralama (Bubble Sort) &amp; İkili Arama</small></div>' +
      '<div class="tools" style="margin-top:10px">' +
        '<button type="button" class="primary sm" id="algoPlayBtn">▶ Sıralamayı Oynat</button>' +
        '<button type="button" class="secondary sm" id="algoShuffleBtn">🔀 Yeni Rastgele Dizi</button>' +
        '<span id="algoStatus" class="muted" style="font-weight:700">Hazır — Adımları görmek için başlat.</span>' +
      '</div>' +
      '<div class="cs-algo-bars" id="algoBars"></div>';
    drawAlgoBars();
    $('algoShuffleBtn').onclick = () => {
      if (algoTimer) { clearInterval(algoTimer); algoTimer = null; }
      algoArr = Array.from({ length: 8 }, () => Math.floor(Math.random() * 80) + 12);
      drawAlgoBars();
      $('algoStatus').textContent = 'Yeni dizi oluşturuldu.';
    };
    $('algoPlayBtn').onclick = () => {
      if (algoTimer) { clearInterval(algoTimer); algoTimer = null; return; }
      const steps = [];
      const a = [...algoArr];
      for (let i = 0; i < a.length; i++) {
        for (let j = 0; j < a.length - 1 - i; j++) {
          steps.push({ arr: [...a], cmp: [j, j + 1], msg: 'Karşılaştırılıyor: ' + a[j] + ' ve ' + a[j + 1] });
          if (a[j] > a[j + 1]) {
            [a[j], a[j + 1]] = [a[j + 1], a[j]];
            steps.push({ arr: [...a], swp: [j, j + 1], msg: 'Yer değiştirildi: ' + a[j] + ' ↔ ' + a[j + 1] });
          }
        }
      }
      steps.push({ arr: [...a], done: true, msg: '✓ Dizi küçükten büyüğe sıralandı!' });
      let si = 0;
      algoTimer = setInterval(() => {
        if (si >= steps.length) { clearInterval(algoTimer); algoTimer = null; return; }
        const cur = steps[si++];
        algoArr = cur.arr;
        drawAlgoBars(cur.cmp || [], cur.swp || [], cur.done);
        if ($('algoStatus')) $('algoStatus').textContent = cur.msg;
      }, 360);
    };
  }
  function drawAlgoBars(cmp = [], swp = [], done = false) {
    const box = $('algoBars');
    if (!box) return;
    box.innerHTML = algoArr.map((v, i) => {
      const cls = done ? 'done' : swp.includes(i) ? 'swp' : cmp.includes(i) ? 'cmp' : '';
      return '<div class="cs-algo-bar ' + cls + '" style="height:' + (v * 1.8 + 20) + 'px">' + v + '</div>';
    }).join('');
  }

  // ==================== SAF JS ZIP DIŞA AKTARIM (SIFIR HARİCİ KÜTÜPHANE) ====================
  function createZipBlob(filesMap) {
    const enc = new TextEncoder();
    const parts = [], central = [];
    let offset = 0;
    const crcTable = new Uint32Array(256);
    for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1); crcTable[n] = c; }
    const crc32 = buf => { let c = 0xffffffff; for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
    for (const [name, text] of Object.entries(filesMap)) {
      const nameB = enc.encode(name), dataB = enc.encode(String(text || '')), crc = crc32(dataB);
      const lh = new DataView(new ArrayBuffer(30));
      lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint32(14, crc, true);
      lh.setUint32(18, dataB.length, true); lh.setUint32(22, dataB.length, true); lh.setUint16(26, nameB.length, true);
      parts.push(new Uint8Array(lh.buffer), nameB, dataB);
      const ch = new DataView(new ArrayBuffer(46));
      ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint32(16, crc, true);
      ch.setUint32(20, dataB.length, true); ch.setUint32(24, dataB.length, true); ch.setUint16(28, nameB.length, true); ch.setUint32(42, offset, true);
      central.push(new Uint8Array(ch.buffer), nameB);
      offset += 30 + nameB.length + dataB.length;
    }
    const cdSize = central.reduce((s, u) => s + u.length, 0);
    const eocd = new DataView(new ArrayBuffer(22));
    eocd.setUint32(0, 0x06054b50, true);
    eocd.setUint16(8, Object.keys(filesMap).length, true);
    eocd.setUint16(10, Object.keys(filesMap).length, true);
    eocd.setUint32(12, cdSize, true);
    eocd.setUint32(16, offset, true);
    return new Blob([...parts, ...central, new Uint8Array(eocd.buffer)], { type: 'application/zip' });
  }

  // ==================== OLAY BAĞLANTILARI ====================
  const ed = $('csCode');
  ed.addEventListener('input', () => {
    st.files[st.activeFile] = ed.value;
    saveCurrentLangDraft();
    saveStore();
    renderEditorState();
  });
  ed.addEventListener('scroll', () => {
    $('csHighlight').scrollTop = ed.scrollTop;
    $('csHighlight').scrollLeft = ed.scrollLeft;
    $('csGutter').scrollTop = ed.scrollTop;
  });
  ed.addEventListener('click', updateCursorStatus);
  ed.addEventListener('keyup', updateCursorStatus);
  ed.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); runActiveCode(); }
    else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'f') { e.preventDefault(); $('csFindBar').hidden = false; $('csFindInput').focus(); }
    else if (e.key === 'Tab') { e.preventDefault(); ed.setRangeText('  ', ed.selectionStart, ed.selectionEnd, 'end'); ed.dispatchEvent(new Event('input')); }
  });

  $('csLang').value = st.activeLanguage || st.lang;
  $('csLang').onchange = () => switchLanguage($('csLang').value);
  document.querySelectorAll('[data-cs-lang]').forEach(btn => {
    btn.onclick = () => switchLanguage(btn.dataset.csLang);
  });
  if ($('csPyEngine')) {
    $('csPyEngine').value = st.pyEngine === 'edu' ? 'edu' : 'pyodide';
    $('csPyEngine').onchange = () => {
      st.pyEngine = $('csPyEngine').value;
      saveStore();
      updateEngineInfo();
    };
  }
  if ($('csPySampleBtn')) {
    $('csPySampleBtn').onclick = () => {
      st.lang = 'python';
      st.pyEngine = 'pyodide';
      $('csLang').value = 'python';
      if ($('csPyEngine')) $('csPyEngine').value = 'pyodide';
      st.files['pyodide_demo.py'] = [
        '# LittleCode Code Studio 3.5 — Gerçek Python (Pyodide WASM) Tam Testi',
        'import math',
        '',
        'def hipotenus(a, b):',
        '    return round(math.sqrt(a**2 + b**2), 2)',
        '',
        'class Ogrenci:',
        '    def __init__(self, ad, notlar):',
        '        self.ad = ad',
        '        self.notlar = notlar',
        '    def ortalama(self):',
        '        return round(sum(self.notlar) / len(self.notlar), 1)',
        '',
        'ogr = Ogrenci("Ada", [88, 94, 76, 98])',
        'profil = {"ad": ogr.ad, "ders": "Python", "ortalama": ogr.ortalama()}',
        'yuksek_notlar = [n for n in ogr.notlar if n >= 85]',
        '',
        '# Sanal MEMFS dosya yazma / okuma ve hata yakalama',
        'with open("rapor.txt", "w") as f:',
        '    f.write(f"{ogr.ad}:{ogr.ortalama()}")',
        'with open("rapor.txt") as f:',
        '    dosya_icerik = f.read()',
        'try:',
        '    _ = 10 / 0',
        'except ZeroDivisionError:',
        '    hata_yakalandi = True',
        '',
        'print("Hipotenüs (3,4):", hipotenus(3, 4))',
        'print("5! =", math.factorial(5))',
        'print("Profil:", profil)',
        'print("85+ Notlar (comprehension):", yuksek_notlar)',
        'print("Sanal dosya:", dosya_icerik, "| Hata yakalama:", hata_yakalandi)'
      ].join('\n') + '\n';
      st.activeFile = 'pyodide_demo.py';
      saveStore();
      updateEngineInfo();
      renderFileTreeAndTabs();
      renderEditorState();
    };
  }
  if ($('csPersonalBtn')) {
    $('csPersonalBtn').onclick = () => {
      const errs = Object.entries(st.errorLog || {}).sort((a, b) => b[1] - a[1]);
      const topCat = errs[0]?.[0] || 'syntax';
      const topCnt = errs[0]?.[1] || 0;
      const task = REMEDIAL_TASKS[topCat] || REMEDIAL_TASKS.syntax;
      loadTask(task);
      const tb = $('csTaskBanner');
      tb.hidden = false;
      tb.innerHTML =
        '<div class="cs-task-desc-row"><div><h3>🧠 ' + esc(task.title) + '</h3><p>' + esc(task.desc) + '</p>' +
        '<div class="cs-task-badges"><span class="cs-badge accent">Kişiselleştirilmiş Öneri</span><span class="cs-badge">Tespit edilen hata odağı: ' + esc(topCat) + ' (' + topCnt + ' kez)</span><span class="cs-badge">' + esc(task.level) + '</span></div></div>' +
        '<button type="button" class="primary sm" id="csRunPersonalTest">✓ Alıştırmayı Test Et</button></div>';
      if ($('csRunPersonalTest')) $('csRunPersonalTest').onclick = runTaskTests;
    };
  }
  $('csRunBtn').onclick = runActiveCode;
  $('csStopBtn').onclick = () => { stopExecution(); showConsole('Çalıştırma kullanıcı tarafından durduruldu.', true, 'runtime'); };
  $('csTestBtn').onclick = runTaskTests;
  $('csClearOutBtn').onclick = () => { $('csOutputArea').innerHTML = '<pre class="cs-console">Konsol temizlendi.</pre>'; };

  // Kademeli 3 Seviyeli İpucu
  $('csHint1Btn').onclick = () => { if (curTask && !examLocks.hints) $('csHintOut').textContent = '1. İpucu: ' + (curTask.hints?.[0] || ''); };
  $('csHint2Btn').onclick = () => { if (curTask && !examLocks.hints) $('csHintOut').textContent = '2. Açıklama: ' + (curTask.hints?.[1] || ''); };
  $('csHint3Btn').onclick = () => { if (curTask && !examLocks.solution) $('csHintOut').textContent = '3. Örnek Çözüm:\n' + (curTask.solution || ''); };

  // ==================== v4.2 ÇOK DOSYALI GERÇEK PROJE ŞABLONLARI ====================
  const MULTI_TEMPLATES = {
    'web-card': {
      lang: 'html', name: 'Okul Kulübü Web Kartı', active: 'index.html',
      files: {
        'index.html': '<!DOCTYPE html>\n<html lang="tr">\n<head>\n  <meta charset="utf-8">\n  <link rel="stylesheet" href="stil.css">\n</head>\n<body>\n  <article class="kart">\n    <span class="rozet">BİLİŞİM KULÜBÜ</span>\n    <h1>Robotik &amp; Yazılım Günü</h1>\n    <p id="durum">Katılımcı sayısı: 0</p>\n    <button id="katilBtn" type="button">+ Katılım Ekle</button>\n  </article>\n  <script src="app.js"></script>\n</body>\n</html>\n',
        'stil.css': 'body{font-family:system-ui;background:#f3f1ff;padding:24px;color:#1a203a}.kart{max-width:380px;margin:auto;background:#fff;padding:22px;border-radius:18px;box-shadow:0 10px 24px rgba(104,69,229,.14)}.rozet{display:inline-block;padding:4px 10px;border-radius:999px;background:#efeaff;color:#6845e5;font-size:12px;font-weight:700}button{background:#6845e5;color:#fff;border:0;padding:10px 16px;border-radius:10px;font-weight:700;cursor:pointer}\n',
        'app.js': 'let sayi = 0;\ndocument.getElementById("katilBtn").onclick = () => {\n  sayi++;\n  document.getElementById("durum").textContent = "Katılımcı sayısı: " + sayi;\n};\n'
      }
    },
    'py-grade': {
      lang: 'python', name: 'Python Modüllü Not Sistemi', active: 'main.py',
      files: {
        'main.py': '# Çok Dosyalı Python Projesi — Modül Import + Dosya Okuma (Pyodide MEMFS)\nimport hesap\n\nwith open("notlar.txt", "r", encoding="utf-8") as f:\n  ham = f.read().strip()\n\nnotlar = [int(x.strip()) for x in ham.split(",") if x.strip()]\nort = hesap.ortalama_hesapla(notlar)\ngecen = hesap.gecen_sayisi(notlar, 70)\n\nprint("Dosyadan okunan notlar:", notlar)\nprint("Ortalama (hesap modülü):", round(ort, 1))\nprint("70+ Geçen Sayısı:", gecen)\nprint("Derece:", hesap.harf_notu(ort))\n',
        'hesap.py': '# Yardımcı modül (main.py tarafından import edilir)\ndef ortalama_hesapla(liste):\n  return sum(liste) / len(liste) if liste else 0\n\ndef gecen_sayisi(liste, esik=50):\n  return sum(1 for n in liste if n >= esik)\n\ndef harf_notu(ort):\n  if ort >= 85:\n    return "Pekiyi (AA)"\n  elif ort >= 70:\n    return "İyi (BB)"\n  return "Geliştirilmeli"\n',
        'notlar.txt': '88, 94, 72, 100, 81\n'
      }
    },
    'sql-school': {
      lang: 'sql', name: 'SQL Okul Veritabanı', active: 'sorgular.sql',
      files: {
        'sorgular.sql': '-- Notu 80 ve üzeri öğrencileri sırala\nSELECT ad, sinif, notu, kulup\nFROM ogrenciler\nWHERE notu >= 80\nORDER BY notu DESC;\n',
        'schema.sql': '-- Referans Tablo Şeması\n-- CREATE TABLE ogrenciler (id INT, ad TEXT, sinif TEXT, notu INT, kulup TEXT);\n'
      }
    },
    'arduino-iot': {
      lang: 'board', name: 'ESP32 Akıllı Sensör Düğümü', active: 'sketch.ino',
      files: {
        'sketch.ino': '#include "config.h"\nvoid setup() {\n  pinMode(LED_PIN, OUTPUT);\n  Serial.begin(115200);\n  Serial.println("ESP32 dugumu hazir");\n}\nvoid loop() {\n  digitalWrite(LED_PIN, HIGH);\n  Serial.println("Sensor okundu");\n  delay(500);\n}\n',
        'config.h': '// Sabit Pin Tanımları\nconst int LED_PIN = 2;\nconst int SENSOR_PIN = 34;\n'
      }
    }
  };
  if ($('csTemplateSel')) {
    $('csTemplateSel').onchange = () => {
      const k = $('csTemplateSel').value;
      const tpl = MULTI_TEMPLATES[k];
      if (!tpl) return;
      saveCurrentLangDraft();
      langSessionSeq++;
      stopExecution(true);
      st.activeLanguage = tpl.lang;
      st.lang = tpl.lang;
      st.projectName = tpl.name;
      st.files = { ...tpl.files };
      st.activeFile = tpl.active;
      st.mode = 'free';
      saveCurrentLangDraft();
      saveStore();
      resetTransientPanelsForLanguage(tpl.lang);
      updateEngineInfo();
      renderFileTreeAndTabs();
      renderEditorState();
      setMode('free');
      $('csOutStatus').textContent = '✓ Çok dosyalı şablon yüklendi (' + Object.keys(tpl.files).length + ' dosya)';
      $('csOutStatus').className = 'cs-out-status ok';
      $('csTemplateSel').value = '';
    };
  }

  // Kod Biçimlendir & Katla (v4.2: elif/else/except girinti düzeltmeli)
  $('csFormatBtn').onclick = () => {
    const lines = ed.value.replace(/\r/g, '').split('\n');
    let ind = 0;
    const fl = langForFile(st.activeFile);
    const formatted = lines.map(raw => {
      const t = raw.trim();
      if (!t) return '';
      if (/^[}\])]/.test(t) || (fl === 'python' && /^(elif|else|except|finally)\b/.test(t))) ind = Math.max(0, ind - 1);
      const res = '  '.repeat(ind) + t;
      if (/[{(:]$/.test(t) && !t.startsWith('#') && !t.startsWith('//') && !t.startsWith('--')) ind++;
      return res;
    }).join('\n');
    ed.value = formatted;
    ed.dispatchEvent(new Event('input'));
  };
  $('csFoldBtn').onclick = () => {
    folded = !folded;
    $('csFoldBtn').textContent = folded ? '▸ Aç' : '▾ Katla';
    if (folded) {
      st._unfolded = ed.value;
      const collapsed = ed.value.split('\n').filter((l, i, arr) => i === 0 || !/^  +/.test(l) || /^  +/.test(arr[i - 1]) === false);
      ed.value = collapsed.map(l => (/^  +/.test(l) ? '  # ... (katlandı)' : l)).join('\n');
    } else if (st._unfolded !== undefined) {
      ed.value = st._unfolded;
      delete st._unfolded;
    }
    renderEditorState();
  };

  // Bul / Değiştir
  $('csFindBtn').onclick = () => { $('csFindBar').hidden = !$('csFindBar').hidden; if (!$('csFindBar').hidden) $('csFindInput').focus(); };
  $('csFindCloseBtn').onclick = () => { $('csFindBar').hidden = true; };
  $('csFindNextBtn').onclick = () => {
    const q = $('csFindInput').value;
    if (!q) return;
    const from = ed.selectionEnd;
    let idx = ed.value.indexOf(q, from);
    if (idx < 0) idx = ed.value.indexOf(q, 0);
    if (idx >= 0) { ed.focus(); ed.setSelectionRange(idx, idx + q.length); $('csFindStatus').textContent = 'Bulundu'; }
    else $('csFindStatus').textContent = 'Bulunamadı';
  };
  $('csReplaceOneBtn').onclick = () => {
    const q = $('csFindInput').value, r = $('csReplaceInput').value;
    if (!q) return;
    if (ed.value.slice(ed.selectionStart, ed.selectionEnd) === q) { ed.setRangeText(r, ed.selectionStart, ed.selectionEnd, 'end'); ed.dispatchEvent(new Event('input')); }
    $('csFindNextBtn').click();
  };
  $('csReplaceAllBtn').onclick = () => {
    const q = $('csFindInput').value, r = $('csReplaceInput').value;
    if (!q) return;
    const cnt = ed.value.split(q).length - 1;
    ed.value = ed.value.split(q).join(r);
    ed.dispatchEvent(new Event('input'));
    $('csFindStatus').textContent = cnt + ' eşleşme değiştirildi';
  };

  // Dosya Ekle, Kaydet, Geçmiş, İçe/Dışa Aktar
  $('csProjectName').oninput = () => { st.projectName = $('csProjectName').value; saveStore(); };
  $('csNewFileBtn').onclick = () => {
    const name = prompt('Yeni dosya adı (örn. yardimci.py veya stil.css):', 'yeni.py');
    if (!name || !name.trim()) return;
    const clean = name.trim().replace(/[\\/:*?"<>|]/g, '_');
    st.files[clean] = '';
    st.activeFile = clean;
    saveStore();
    renderFileTreeAndTabs();
    renderEditorState();
  };
  $('csSaveBtn').onclick = () => {
    const snap = { time: new Date().toLocaleTimeString('tr-TR'), name: st.projectName, lang: st.lang, activeFile: st.activeFile, files: { ...st.files } };
    st.savedProjects[st.projectName] = snap;
    st.history.unshift(snap);
    st.history = st.history.slice(0, 15);
    saveStore();
    $('csOutStatus').textContent = '✓ Proje ve sürüm kaydedildi';
    $('csOutStatus').className = 'cs-out-status ok';
  };
  function openModal(title, html) {
    $('csModalTitle').textContent = title;
    $('csModalBody').innerHTML = html;
    $('csModal').showModal();
  }
  $('csModalClose').onclick = () => $('csModal').close();
  $('csProjectsBtn').onclick = () => {
    const keys = Object.keys(st.savedProjects);
    openModal('Kayıtlı Projelerim', keys.length
      ? keys.map(k => '<div class="cs-test-row"><div><b>' + esc(k) + '</b><div class="muted">' + Object.keys(st.savedProjects[k].files).join(', ') + '</div></div><button type="button" class="primary sm" data-load-proj="' + esc(k) + '" style="margin-left:auto">Aç</button></div>').join('')
      : '<p class="muted">Henüz kaydedilmiş proje yok. Üstteki <strong>▣ Kaydet</strong> düğmesiyle projeyi kaydedebilirsin.</p>');
    $('csModalBody').querySelectorAll('[data-load-proj]').forEach(b => {
      b.onclick = () => {
        const p = st.savedProjects[b.dataset.loadProj];
        st.projectName = p.name; st.lang = p.lang; st.files = { ...p.files }; st.activeFile = p.activeFile;
        $('csLang').value = st.lang;
        saveStore(); updateEngineInfo(); renderFileTreeAndTabs(); renderEditorState(); $('csModal').close();
      };
    });
  };
  $('csHistoryBtn').onclick = () => {
    openModal('Sürüm Geçmişi', st.history.length
      ? st.history.map((h, i) => '<div class="cs-test-row"><div><b>' + esc(h.name) + '</b> · ' + esc(h.time) + '<div class="muted">' + Object.keys(h.files).join(', ') + '</div></div><button type="button" class="secondary sm" data-rest-h="' + i + '" style="margin-left:auto">Geri Yükle</button></div>').join('')
      : '<p class="muted">Henüz kayıtlı sürüm yok.</p>');
    $('csModalBody').querySelectorAll('[data-rest-h]').forEach(b => {
      b.onclick = () => {
        const h = st.history[Number(b.dataset.restH)];
        st.files = { ...h.files }; st.activeFile = h.activeFile;
        saveStore(); renderFileTreeAndTabs(); renderEditorState(); $('csModal').close();
      };
    });
  };
  $('csReportBtn').onclick = () => {
    const days = Object.entries(st.activity).slice(-7);
    const mast = Object.entries(st.mastery);
    openModal('Günlük & Haftalık Gelişim Raporu',
      '<div><strong>Son 7 Gün Aktivitesi</strong>' +
      (days.length ? days.map(([d, v]) => '<div class="cs-test-row"><b>' + esc(d) + '</b><span style="margin-left:auto">' + v.runs + ' çalıştırma · ' + v.passed + ' başarılı görev</span></div>').join('') : '<p class="muted">Henüz aktivite kaydı yok.</p>') +
      '</div><div><strong>Konu Bazlı Ustalık (Uyarlamalı Öneri)</strong>' +
      (mast.length ? mast.map(([t, v]) => '<div class="cs-test-row"><b>' + esc(t) + '</b><span style="margin-left:auto">✓ ' + v.pass + ' · ✕ ' + v.fail + '</span></div>').join('') : '<p class="muted">Akıllı görevleri tamamladıkça konu bazlı ustalık analizi burada oluşur.</p>') +
      '</div>');
  };
  $('csImportBtn').onclick = () => $('csFileInput').click();
  $('csFileInput').onchange = e => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      st.files[file.name] = String(reader.result || '');
      st.activeFile = file.name;
      saveStore(); renderFileTreeAndTabs(); renderEditorState();
    };
    reader.readAsText(file);
    e.target.value = '';
  };
  $('csExportZipBtn').onclick = () => {
    const blob = createZipBlob(st.files);
    const u = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = u;
    a.download = (st.projectName || 'littlecode-projesi').replace(/[^\w-]+/g, '_') + '.zip';
    a.click();
    setTimeout(() => URL.revokeObjectURL(u), 1500);
  };

  $('csFontSize').oninput = () => { st.fontSize = Number($('csFontSize').value); applyFontSize(); saveStore(); };
  $('csSplitBtn').onclick = () => $('csIdeGrid').classList.toggle('split-vertical');
  $('csFullscreenBtn').onclick = () => document.body.classList.toggle('cs-fullscreen');

  document.querySelectorAll('.cs-mode-btn').forEach(b => { b.onclick = () => setMode(b.dataset.csMode); });
  document.querySelectorAll('.cs-rtab').forEach(b => { b.onclick = () => switchRightTab(b.dataset.rtab); });
  document.querySelectorAll('[data-pdev]').forEach(b => {
    b.onclick = () => {
      previewWidth = b.dataset.pdev;
      document.querySelectorAll('[data-pdev]').forEach(x => x.classList.toggle('active', x === b));
      const ifr = $('csOutputArea').querySelector('iframe');
      if (ifr) ifr.style.width = previewWidth;
    };
  });

  // ==================== ADIM ADIM HATA AYIKLAYICI & BREAKPOINT (CODE STUDIO 2.0) ====================
  $('csGutter').addEventListener('click', e => {
    const gl = e.target.closest('[data-gline]');
    if (!gl) return;
    const ln = Number(gl.dataset.gline);
    const bps = getFileBps(st.activeFile);
    if (bps.has(ln)) bps.delete(ln); else bps.add(ln);
    renderGutter();
  });

  function renderDebugStep() {
    const badge = $('csDebugBadge');
    const lineBox = $('csDbgLineBox');
    const varsEl = $('csDbgVars');
    if (badge) badge.textContent = dbgSteps.length ? (dbgIndex + 1) + '/' + dbgSteps.length : '0';
    $('csDbgPrev').disabled = dbgIndex <= 0;
    $('csDbgStep').disabled = dbgIndex < 0 || dbgIndex >= dbgSteps.length - 1;
    $('csDbgNextBp').disabled = dbgIndex < 0 || dbgIndex >= dbgSteps.length - 1;
    renderGutter();
    if (dbgIndex < 0 || !dbgSteps[dbgIndex]) return;
    const cur = dbgSteps[dbgIndex];
    const prev = dbgIndex > 0 ? (dbgSteps[dbgIndex - 1]?.vars || {}) : {};
    const codeLines = ($('csCode').value || '').split('\n');
    const srcLine = (codeLines[cur.line - 1] || '').trim();
    const bps = getFileBps(st.activeFile);
    const stackArr = Array.isArray(cur.stack) && cur.stack.length ? cur.stack : ['<module>'];
    lineBox.innerHTML =
      '<strong>Adım ' + (dbgIndex + 1) + ' / ' + dbgSteps.length + ' · Satır ' + cur.line + (bps.has(cur.line) ? ' 🔴 Breakpoint' : '') + '</strong>' +
      '<div style="font-size:11.5px;margin-top:4px;color:var(--accent);font-weight:700">📚 Çağrı Yığını: ' + stackArr.map(esc).join(' → ') + '</div>' +
      '<div style="font-family:ui-monospace,Consolas,monospace;margin-top:4px">' + esc(srcLine || '(boş satır)') + '</div>';
    const entries = Object.entries(cur.vars || {});
    varsEl.innerHTML = entries.length
      ? '<table><thead><tr><th>Değişken</th><th>Tür</th><th>Değer</th><th>Durum</th></tr></thead><tbody>' +
        entries.map(([k, info]) => {
          const valStr = String(info.v ?? info);
          const prevStr = prev[k] ? String(prev[k].v ?? prev[k]) : null;
          const isNew = prevStr === null;
          const isChg = !isNew && prevStr !== valStr;
          const rowBg = isNew ? 'background:rgba(16,185,129,.12)' : isChg ? 'background:rgba(245,158,11,.14)' : '';
          const stateTxt = isNew ? '✨ Yeni' : isChg ? 'Δ ' + esc(prevStr) + ' →' : '—';
          return '<tr style="' + rowBg + '"><td><strong>' + esc(k) + '</strong></td><td>' + esc(info.t || typeof info) + '</td><td><code>' + esc(valStr) + '</code></td><td style="font-size:11px">' + stateTxt + '</td></tr>';
        }).join('') +
        '</tbody></table>'
      : '<p class="muted" style="font-size:12.5px">Bu adımda yerel değişken henüz tanımlı değil.</p>';
  }

  function traceEduPythonLocal(code) {
    const lines = code.replace(/\r/g, '').split('\n');
    const steps = [];
    const env = {};
    let curFn = '<module>';
    lines.forEach((raw, idx) => {
      const t = raw.trim();
      if (!t || t.startsWith('#')) return;
      const df = t.match(/^(?:def|function)\s+([A-Za-z_]\w*)\s*\(/);
      if (df) curFn = df[1] + '()';
      else if (raw.match(/^\s*/)[0].length === 0) curFn = '<module>';
      const m = t.match(/^(?:(?:let|const|var)\s+)?([A-Za-z_]\w*)\s*=\s*(.+)$/);
      if (m) {
        const valRaw = m[2].trim().replace(/;$/, '');
        let computed = valRaw;
        if (/^\d+\s*[+\-*/]\s*\d+$/.test(valRaw)) {
          try {
            const p = valRaw.match(/^(\d+)\s*([+\-*/])\s*(\d+)$/);
            const a = +p[1], b = +p[3];
            computed = String(p[2] === '+' ? a + b : p[2] === '-' ? a - b : p[2] === '*' ? a * b : b ? +(a / b).toFixed(2) : 'ERR');
          } catch {}
        }
        env[m[1]] = { t: /^\d+(\.\d+)?$/.test(computed) ? 'number' : /^["']/.test(valRaw) ? 'str' : 'expr', v: computed.slice(0, 60) };
      }
      steps.push({ line: idx + 1, vars: JSON.parse(JSON.stringify(env)), stack: curFn === '<module>' ? ['<module>'] : ['<module>', curFn] });
    });
    return steps;
  }

  async function startDebugger() {
    switchRightTab('debug');
    const code = $('csCode').value;
    const fl = langForFile(st.activeFile);
    $('csDbgLineBox').textContent = 'İzleme (trace) çalıştırılıyor...';
    dbgSteps = [];
    dbgIndex = -1;
    if (fl === 'python' && st.pyEngine === 'pyodide' && location.protocol !== 'file:') {
      const r = await runPyodideIsolated(code, $('csStdin').value, 6000, true);
      dbgSteps = Array.isArray(r.trace) ? r.trace : [];
      if (!dbgSteps.length && !r.ok) {
        $('csDbgLineBox').textContent = 'Hata: ' + r.error;
        renderDebugStep();
        return;
      }
    } else if (fl === 'python' || fl === 'js') {
      dbgSteps = traceEduPythonLocal(code);
    } else {
      $('csDbgLineBox').textContent = 'Adım adım hata ayıklayıcı Python (Pyodide sys.settrace) ve JavaScript dosyalarında desteklenir.';
      renderDebugStep();
      return;
    }
    if (!dbgSteps.length) {
      $('csDbgLineBox').textContent = 'İzlenecek çalıştırılabilir satır bulunamadı.';
      renderDebugStep();
      return;
    }
    const bps = getFileBps(st.activeFile);
    const firstBp = dbgSteps.findIndex(s => bps.has(s.line));
    dbgIndex = firstBp >= 0 ? firstBp : 0;
    renderDebugStep();
  }

  if ($('csDebugBtn')) $('csDebugBtn').onclick = startDebugger;
  if ($('csDbgStart')) $('csDbgStart').onclick = startDebugger;
  if ($('csDbgPrev')) $('csDbgPrev').onclick = () => { if (dbgIndex > 0) { dbgIndex--; renderDebugStep(); } };
  if ($('csDbgStep')) $('csDbgStep').onclick = () => { if (dbgIndex < dbgSteps.length - 1) { dbgIndex++; renderDebugStep(); } };
  if ($('csDbgNextBp')) $('csDbgNextBp').onclick = () => {
    const bps = getFileBps(st.activeFile);
    let nxt = -1;
    for (let i = dbgIndex + 1; i < dbgSteps.length; i++) { if (bps.has(dbgSteps[i].line)) { nxt = i; break; } }
    dbgIndex = nxt >= 0 ? nxt : dbgSteps.length - 1;
    renderDebugStep();
  };

  // ==================== IDE ÜST MENÜ ÇUBUĞU (DOSYA / DÜZENLE / GÖRÜNÜM / ÇALIŞTIR / GÖREVLER / AYARLAR) ====================
  function closeAllMenus() {
    document.querySelectorAll('.cs-menu-drop').forEach(d => { d.hidden = true; });
    document.querySelectorAll('.cs-menu-trigger').forEach(t => t.setAttribute('aria-expanded', 'false'));
  }
  document.querySelectorAll('.cs-menu-trigger').forEach(tr => {
    tr.onclick = e => {
      e.stopPropagation();
      const key = tr.dataset.csMenu;
      const drop = document.querySelector('[data-cs-drop="' + key + '"]');
      const willOpen = drop && drop.hidden;
      closeAllMenus();
      if (willOpen) { drop.hidden = false; tr.setAttribute('aria-expanded', 'true'); }
    };
  });
  document.addEventListener('click', closeAllMenus);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAllMenus(); });
  document.querySelectorAll('[data-cs-mode-pick]').forEach(btn => {
    btn.onclick = () => { closeAllMenus(); setMode(btn.dataset.csModePick); };
  });
  document.querySelectorAll('[data-cs-act]').forEach(btn => {
    btn.onclick = () => {
      closeAllMenus();
      const act = btn.dataset.csAct;
      const actions = {
        newFile: () => $('csNewFileBtn')?.click(),
        save: () => $('csSaveBtn')?.click(),
        projects: () => $('csProjectsBtn')?.click(),
        history: () => $('csHistoryBtn')?.click(),
        import: () => $('csImportBtn')?.click(),
        exportZip: () => $('csExportZipBtn')?.click(),
        worksheet: () => openWorksheetBuilder(),
        find: () => $('csFindBtn')?.click(),
        format: () => $('csFormatBtn')?.click(),
        fold: () => $('csFoldBtn')?.click(),
        clearBp: () => { getFileBps(st.activeFile).clear(); renderGutter(); },
        split: () => $('csSplitBtn')?.click(),
        fullscreen: () => $('csFullscreenBtn')?.click(),
        board: () => $('csBoardBtn')?.click(),
        theme: () => $('csThemeBtn')?.click(),
        run: () => runActiveCode(),
        debug: () => startDebugger(),
        stop: () => $('csStopBtn')?.click(),
        test: () => runTaskTests(),
        pySample: () => $('csPySampleBtn')?.click(),
        fontUp: () => { st.fontSize = Math.min(24, st.fontSize + 2); applyFontSize(); saveStore(); },
        fontDown: () => { st.fontSize = Math.max(12, st.fontSize - 2); applyFontSize(); saveStore(); },
        report: () => $('csReportBtn')?.click(),
        sandboxInfo: () => openModal('Yürütme Limitleri ve Güvenlik Mimarisi',
          '<ul style="display:grid;gap:8px;padding-left:18px;font-size:13.5px">' +
            '<li><strong>Python (Pyodide 0.27.4 WASM):</strong> İzole Web Worker içinde çalışır; Pyodide açıldıktan sonra <code>fetch</code>/<code>XHR</code>/<code>WebSocket</code> kapatılır, dosya sistemi yalnızca sanal MEMFS ile sınırlıdır, çıktı <strong>64 KB</strong>, yürütme süresi <strong>6 sn</strong> ile sınırlandırılmıştır.</li>' +
            '<li><strong>HTML / CSS / JS Önizleme:</strong> <code>sandbox="allow-scripts"</code> ve sıkı CSP (<code>connect-src \'none\'</code>, <code>form-action \'none\'</code>) ile ana pencereden yalıtılmıştır.</li>' +
            '<li><strong>JavaScript Worker:</strong> Ana sayfa bağlamında <code>eval</code> kullanılmaz; izole Worker içinde <strong>2.5 sn</strong> süre ve <strong>64 KB</strong> çıktı sınırı uygulanır.</li>' +
            '<li><strong>C# / Java / Kotlin / PHP:</strong> GitHub Pages statik barındırma olduğu için şeffaf eğitim simülatörü kullanılır; gerçek sunucu yürütmesi için izole konteyner/Judge0 mimarisi planlanmıştır.</li>' +
          '</ul>')
      };
      if (actions[act]) actions[act]();
    };
  });

  if ($('csLangExamplesSel')) {
    $('csLangExamplesSel').onchange = () => {
      const id = $('csLangExamplesSel').value;
      if (!id) return;
      const lang = st.activeLanguage || st.lang || 'python';
      const ex = (LANG_EXAMPLES[lang] || []).find(x => x.id === id);
      if (!ex) return;
      saveCurrentLangDraft();
      st.files = { ...st.files, [ex.file]: ex.code };
      st.activeFile = ex.file;
      saveStore();
      renderFileTreeAndTabs();
      renderEditorState();
      if ($('csOutStatus')) $('csOutStatus').textContent = '📚 Örnek yüklendi: ' + ex.title;
      $('csLangExamplesSel').value = '';
    };
  }
  if ($('csMiniTopicBtn')) {
    $('csMiniTopicBtn').onclick = () => {
      const box = $('csMiniTopicDrawer');
      if (!box) return;
      const willOpen = box.hidden;
      if (willOpen) renderMiniTopicDrawer(st.activeLanguage || st.lang || 'python');
      box.hidden = !willOpen;
    };
  }

  // ==================== v4.6 ÖĞRETMEN UYGULAMA ÇALIŞMA KÂĞIDI OLUŞTURUCU ====================
  function buildWorksheetHtml(selectedTasks, meta = {}, isTeacherKey = false) {
    const school = esc(meta.school || 'Bilişim Teknolojileri Laboratuvarı');
    const title = esc(meta.title || 'Uygulamalı Kodlama Çalışma Kâğıdı');
    const cls = esc(meta.className || '9A / 10B');
    const teacher = esc(meta.teacher || '');
    const dateStr = esc(meta.date || new Date().toLocaleDateString('tr-TR'));
    const totalMin = selectedTasks.reduce((s, t) => s + Number(t.durationMin || 15), 0);
    const itemsHtml = selectedTasks.map((t, i) => {
      const langLabel = LANG_CONFIG[t.lang]?.name || t.lang;
      const boxHeight = t.level === 'İleri' ? 165 : t.level === 'Orta' ? 125 : 85;
      const starterLbl = t.mode === 'predict' ? 'İzlenecek Kod:' : 'Başlangıç Şablonu:';
      return '<article style="border:1px solid #cbd5e1;border-radius:10px;padding:12px 14px;margin-bottom:12px;break-inside:avoid">' +
        '<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;border-bottom:1px solid #e2e8f0;padding-bottom:6px;margin-bottom:8px">' +
          '<strong>' + (i + 1) + '. ' + esc(t.title) + '</strong>' +
          '<span style="font-size:11.5px;color:#475569">' + esc(langLabel) + ' · ' + esc(t.level) + ' · ⏱ ' + (t.durationMin || 15) + ' dk · <strong>Puan: ___ / 100</strong></span>' +
        '</div>' +
        (t.mebCode ? '<div style="font-size:11.5px;color:#4338ca;margin-bottom:4px"><strong>Müfredat Eşleşmesi (MEB Bilişim Alanı):</strong> ' + esc(t.mebCode) + '</div>' : '') +
        ((t.simulatorOnly || t.circuitExp)
          ? '<div style="font-size:11.5px;color:#92400e;background:#fffbeb;border:1px solid #fde68a;border-radius:6px;padding:4px 8px;margin-bottom:5px">' +
              (t.simulatorOnly ? '<strong>⚙ Eğitim Simülatörü (Gerçek Derleyici Değildir)</strong>' : '') +
              (t.circuitExp ? (t.simulatorOnly ? ' · ' : '') + '<strong>⚡ Circuit Lab Devresi:</strong> ' + esc(t.circuitExp) : '') +
            '</div>'
          : '') +
        (t.realLife ? '<div style="font-size:11.5px;color:#334155;margin-bottom:6px"><em>Bağlam: ' + esc(t.realLife) + '</em></div>' : '') +
        '<p style="margin:0 0 8px">' + esc(t.desc) + '</p>' +
        (t.inputSpec ? '<div style="font-size:12px"><strong>Girdi:</strong> ' + esc(t.inputSpec) + '</div>' : '') +
        (t.expectedOutput ? '<div style="font-size:12px"><strong>Beklenen Çıktı:</strong> ' + esc(t.expectedOutput) + '</div>' : '') +
        (t.criteria ? '<div style="font-size:12px;margin-bottom:6px"><strong>Değerlendirme Kriteri:</strong> ' + esc(t.criteria) + '</div>' : '') +
        (t.starter ? '<div style="margin-top:6px"><small style="font-weight:700;color:#475569">' + starterLbl + '</small><pre style="margin:4px 0 0;padding:8px;border-radius:6px;background:#f8fafc;border:1px solid #e2e8f0;font:11.5px/1.4 Consolas,monospace;white-space:pre-wrap">' + esc(t.starter) + '</pre></div>' : '') +
        (isTeacherKey
          ? '<div style="margin-top:8px;padding:8px;border-radius:6px;background:#ecfdf5;border:1px solid #a7f3d0">' +
              '<strong style="color:#047857;font-size:12px">🔑 Öğretmen Örnek Çözümü &amp; İpuçları:</strong>' +
              '<pre style="margin:4px 0 6px;padding:8px;border-radius:6px;background:#fff;border:1px solid #d1fae5;font:11.5px/1.4 Consolas,monospace;white-space:pre-wrap">' + esc(t.solution || '') + '</pre>' +
              (Array.isArray(t.hints) && t.hints.length ? '<div style="font-size:11.5px"><strong>Kademeli İpuçları:</strong> ' + t.hints.map((h, hi) => '(' + (hi + 1) + ') ' + esc(h)).join(' · ') + '</div>' : '') +
            '</div>'
          : '<div style="margin-top:8px;border:1px dashed #94a3b8;border-radius:6px;min-height:' + boxHeight + 'px;padding:6px 8px;color:#64748b;font-size:11px">Öğrenci Kod / Algoritma Çözüm Alanı:</div>') +
      '</article>';
    }).join('');
    return '<div class="lc-ws-doc" data-ws-kind="' + (isTeacherKey ? 'teacher-key' : 'student') + '">' +
      '<header style="border-bottom:2px solid #4f46e5;padding-bottom:10px;margin-bottom:12px;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap">' +
        '<div><div style="font-size:11.5px;font-weight:700;color:#4f46e5">' + school + '</div><h2 style="margin:2px 0;font-size:17px">' + title + (isTeacherKey ? ' — ÖĞRETMEN ÇÖZÜM KÂĞIDI' : '') + '</h2>' +
        '<div style="font-size:12px;color:#475569">Sınıf: ' + cls + (teacher ? ' · Öğretmen: ' + teacher : '') + ' · Tarih: ' + dateStr + ' · Toplam: ' + selectedTasks.length + ' Görev (~' + totalMin + ' dk)</div></div>' +
        (!isTeacherKey ? '<div style="font-size:12px;text-align:right;line-height:1.7">Ad Soyad: ___________________<br>Numara: ________ Puan: _____</div>' : '<div style="font-size:12px;font-weight:700;color:#047857">🔑 Gizli Öğretmen Kopyası</div>') +
      '</header>' +
      (selectedTasks.length ? itemsHtml : '<p>Henüz görev seçilmedi.</p>') +
      '<footer style="margin-top:10px;padding-top:6px;border-top:1px dashed #cbd5e1;font-size:10.5px;color:#64748b">LittleCode Code Studio 3.6 · littlecode.com.tr · A4 Uygulama Çalışma Kâğıdı · Not: Ders/konu eşleşmeleri MEB Bilişim Teknolojileri Alanı derslerine dayanır; otomatik kazanım kodu üretilmez.</footer>' +
    '</div>';
  }

  function openWorksheetBuilder() {
    const curLang = st.activeLanguage || st.lang || 'python';
    const pickedIds = new Set(TASKS.filter(t => t.lang === curLang && t.mode === 'smart').slice(0, 3).map(t => t.id));
    openModal('📄 Öğretmen Uygulama Çalışma Kâğıdı Hazırlayıcı',
      '<div class="cs-ws-grid">' +
        '<label style="font-size:12px;display:grid;gap:3px"><b>Okul / Laboratuvar Adı</b><input id="wsSchool" value="LittleCode Bilişim Teknolojileri Laboratuvarı" style="padding:6px 8px;border-radius:8px;border:1px solid var(--line)"></label>' +
        '<label style="font-size:12px;display:grid;gap:3px"><b>Çalışma Kâğıdı Başlığı</b><input id="wsTitle" value="Haftalık Uygulamalı Kodlama Çalışması" style="padding:6px 8px;border-radius:8px;border:1px solid var(--line)"></label>' +
        '<label style="font-size:12px;display:grid;gap:3px"><b>Sınıf / Şube</b><input id="wsClass" value="10-A" style="padding:6px 8px;border-radius:8px;border:1px solid var(--line)"></label>' +
        '<label style="font-size:12px;display:grid;gap:3px"><b>Öğretmen Adı</b><input id="wsTeacher" placeholder="Örn. Bilişim Öğretmeni" style="padding:6px 8px;border-radius:8px;border:1px solid var(--line)"></label>' +
      '</div>' +
      '<div class="cs-filter-row" style="margin-top:4px">' +
        '<select id="wsLangSel" aria-label="Dil filtresi"><option value="Tümü">Tüm Diller (9)</option>' +
          Object.entries(LANG_CONFIG).map(([k, v]) => '<option value="' + k + '"' + (k === curLang ? ' selected' : '') + '>' + esc(v.name) + '</option>').join('') +
        '</select>' +
        '<select id="wsLevelSel" aria-label="Seviye filtresi"><option value="Tümü">Tüm Seviyeler</option><option value="Başlangıç">Başlangıç</option><option value="Orta">Orta</option><option value="İleri">İleri</option></select>' +
        '<input id="wsQuery" type="search" placeholder="Konu / kazanım ara..." style="flex:1;min-width:130px;padding:5px 8px;border-radius:8px;border:1px solid var(--line)">' +
        '<button type="button" class="secondary sm" id="wsSelAllBtn">✓ İlk 10 Görevi Seç</button>' +
        '<button type="button" class="secondary sm" id="wsClearBtn">✕ Temizle</button>' +
      '</div>' +
      '<div id="wsSummaryRow" style="font-size:12px;font-weight:700;color:var(--accent)"></div>' +
      '<div id="wsTaskList" class="cs-ws-list"></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">' +
        '<label style="font-size:12.5px;display:flex;align-items:center;gap:5px"><input type="radio" name="wsKind" value="student" checked> 📝 Öğrenci Kâğıdı (Çözümsüz)</label>' +
        '<label style="font-size:12.5px;display:flex;align-items:center;gap:5px"><input type="radio" name="wsKind" value="teacher"> 🔑 Öğretmen Çözüm Kâğıdı</label>' +
        '<button type="button" class="secondary sm" id="wsPreviewBtn" style="margin-left:auto">👁 A4 Önizle</button>' +
        '<button type="button" class="primary sm" id="wsPrintBtn">🖨 A4 Yazdır / PDF</button>' +
      '</div>' +
      '<div id="wsPreviewHost" class="cs-ws-preview" hidden></div>'
    );

    const getVisible = () => {
      const lg = $('wsLangSel')?.value || 'Tümü';
      const lv = $('wsLevelSel')?.value || 'Tümü';
      const q = ($('wsQuery')?.value || '').trim().toLocaleLowerCase('tr');
      return TASKS.filter(t => {
        if (lg !== 'Tümü' && t.lang !== lg) return false;
        if (lv !== 'Tümü' && t.level !== lv) return false;
        if (q) {
          const hay = (t.title + ' ' + t.topic + ' ' + (t.mebCode || '') + ' ' + t.desc).toLocaleLowerCase('tr');
          if (!hay.includes(q)) return false;
        }
        return true;
      });
    };
    const renderList = () => {
      const vis = getVisible();
      const picked = TASKS.filter(t => pickedIds.has(t.id));
      const totMin = picked.reduce((s, t) => s + Number(t.durationMin || 15), 0);
      if ($('wsSummaryRow')) $('wsSummaryRow').textContent = 'Seçili Görev: ' + picked.length + ' · Tahmini Süre: ~' + totMin + ' dk · Listelenen: ' + vis.length + ' / ' + TASKS.length;
      const host = $('wsTaskList');
      if (!host) return;
      host.innerHTML = vis.length
        ? vis.map(t =>
            '<label class="cs-ws-item"><input type="checkbox" data-ws-id="' + esc(t.id) + '"' + (pickedIds.has(t.id) ? ' checked' : '') + '>' +
            '<div><strong>[' + esc(LANG_CONFIG[t.lang]?.name || t.lang) + ' · ' + esc(t.level) + ' · ' + (t.durationMin || 15) + ' dk]</strong> ' + esc(t.title) +
            '<div class="muted" style="font-size:11.5px">' + esc(t.mebCode || t.topic) + '</div></div></label>'
          ).join('')
        : '<div class="muted" style="font-size:12px">Arama/filtreye uygun görev bulunamadı.</div>';
      host.querySelectorAll('[data-ws-id]').forEach(cb => {
        cb.onchange = () => {
          if (cb.checked) pickedIds.add(cb.dataset.wsId); else pickedIds.delete(cb.dataset.wsId);
          renderList();
        };
      });
    };
    const buildCurrent = () => {
      const picked = TASKS.filter(t => pickedIds.has(t.id));
      const isKey = document.querySelector('input[name="wsKind"]:checked')?.value === 'teacher';
      return buildWorksheetHtml(picked, {
        school: $('wsSchool')?.value,
        title: $('wsTitle')?.value,
        className: $('wsClass')?.value,
        teacher: $('wsTeacher')?.value
      }, isKey);
    };
    renderList();
    if ($('wsLangSel')) $('wsLangSel').onchange = renderList;
    if ($('wsLevelSel')) $('wsLevelSel').onchange = renderList;
    if ($('wsQuery')) $('wsQuery').oninput = renderList;
    if ($('wsSelAllBtn')) $('wsSelAllBtn').onclick = () => { getVisible().slice(0, 10).forEach(t => pickedIds.add(t.id)); renderList(); };
    if ($('wsClearBtn')) $('wsClearBtn').onclick = () => { pickedIds.clear(); renderList(); };
    if ($('wsPreviewBtn')) $('wsPreviewBtn').onclick = () => {
      const p = $('wsPreviewHost');
      if (!p) return;
      p.innerHTML = buildCurrent();
      p.hidden = false;
    };
    if ($('wsPrintBtn')) $('wsPrintBtn').onclick = () => {
      const docBody = buildCurrent();
      const fullHtml = '<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><title>LittleCode A4 Çalışma Kâğıdı</title><style>@page{size:A4 portrait;margin:14mm}body{font:10.5pt/1.45 "Segoe UI",Arial,sans-serif;color:#0f172a;margin:0}</style></head><body>' + docBody + '</body></html>';
      const w = window.open('', '_blank', 'width=860,height=1020');
      if (w) { w.document.open(); w.document.write(fullHtml); w.document.close(); setTimeout(() => { try { w.print(); } catch {} }, 250); }
      else window.print();
    };
  }
  if ($('csWorksheetBtn')) $('csWorksheetBtn').onclick = openWorksheetBuilder;

  if ($('csFocusBtn')) {
    $('csFocusBtn').onclick = () => {
      const on = document.body.classList.toggle('cs-classroom-focus');
      $('csFocusBtn').setAttribute('aria-pressed', String(on));
      $('csFocusBtn').textContent = on ? '🎓 Normal Görünüm' : '🎓 Odak';
    };
  }

  // İlk yükleme
  applyFontSize();
  syncHeaderXp();
  updateEngineInfo();
  renderFileTreeAndTabs();
  renderEditorState();
  const h = (location.hash || '').replace(/^#\/?/, '');
  if (h === 'worksheet') openWorksheetBuilder();
  else if (LANG_CONFIG[h]) switchLanguage(h);
  else if (['free', 'smart', 'visual', 'bug', 'fill', 'predict', 'project', 'exam', 'algo'].includes(h)) setMode(h);

  function getTaskStats() {
    const byLang = {};
    TASKS.forEach(t => {
      if (!byLang[t.lang]) byLang[t.lang] = { total: 0, Başlangıç: 0, Orta: 0, İleri: 0 };
      byLang[t.lang].total++;
      if (byLang[t.lang][t.level] !== undefined) byLang[t.lang][t.level]++;
    });
    const validIds = Object.keys(st.completedTasks || {}).filter(id => TASKS.some(t => t.id === id));
    const solvedEngine = validIds.filter(id => getCompletionKind(id) === 'engine').length;
    const solvedSimulator = validIds.filter(id => getCompletionKind(id) === 'simulator').length;
    return { total: TASKS.length, roadmapGoal: 270, byLang, solvedTotal: validIds.length, solvedEngine, solvedSimulator };
  }

  function filterTasks(opts = {}) {
    return TASKS.filter(t => {
      if (opts.lang && opts.lang !== 'Tümü' && t.lang !== opts.lang) return false;
      if (opts.level && opts.level !== 'Tümü' && t.level !== opts.level) return false;
      if (opts.topic && opts.topic !== 'Tümü' && t.topic !== opts.topic) return false;
      const d = Number(t.durationMin || 15);
      if (opts.dur === '10' && d > 10) return false;
      if (opts.dur === '15' && d > 15) return false;
      if (opts.dur === '20+' && d < 20) return false;
      const kind = getCompletionKind(t.id);
      const solved = Boolean(kind);
      if (opts.status === 'solved' && !solved) return false;
      if (opts.status === 'unsolved' && solved) return false;
      if (opts.status === 'engine' && kind !== 'engine') return false;
      if (opts.status === 'simulator' && kind !== 'simulator') return false;
      return true;
    });
  }

  window.LCCodeStudio = { getState: () => st, switchLanguage, setMode, runActiveCode, runTaskTests, loadTask, getActiveTask: () => curTask, LANG_CONFIG, LANG_EXAMPLES, MINI_TOPICS, TASKS, getTaskStats, filterTasks, markTaskCompleted, isTaskCompleted, getCompletionKind, openWorksheetBuilder, buildWorksheetHtml, getAdaptiveLevel, runSqlEngine, compareSqlResultTables };
})();
