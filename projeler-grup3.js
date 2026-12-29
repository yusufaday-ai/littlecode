/* LittleCode v3.2 — Projeler Merkezi Grup 3: 17 Eğitim Alanı × 2 Çok Aşamalı Proje = +34 Proje (Toplam 89 / 170)
 * Durum: pending_teacher (Öğretmen onayı olmadan onaylı gösterilmez!)
 */
(function () {
  window.LITTLECODE_PROJECT_BATCHES = window.LITTLECODE_PROJECT_BATCHES || [];
  window.LITTLECODE_EXTRA_PROJECTS = window.LITTLECODE_EXTRA_PROJECTS || [];

  window.LITTLECODE_PROJECT_BATCHES.push({
    id: 'batch-3',
    name: 'Grup 3 — 17 Alan Çok Aşamalı Proje Paketi (v3.2: 89/170)',
    count: 34,
    status: 'pending_teacher',
    date: '2026-12-29',
    techAudit: '34/34 ana çözüm + 34/34 alternatif çözüm geçti · 34/34 başlangıç kodu sahte geçiş vermedi',
    eduAudit: '34/34 proje ≥3 aşamalı görev, MEB kazanım eşleşmesi, 3 kademeli ipucu ve rubrik kontrolünden geçti',
    domains: 'Tüm 17 eğitim alanı (alan başına +2 çok aşamalı proje)'
  });

  const G3 = [
    /* ===================== 1. HTML (2 Çok Aşamalı Proje) ===================== */
    {
      id: 'p3-html-event', batch: 'batch-3', title: 'Okul Teknoloji Zirvesi Etkinlik Sayfası', cat: 'HTML', modId: 'html', mode: 'html', color: '#e34f26',
      level: 'Orta', duration: '25 dk', prereq: 'HTML5 Semantik Etiketler ve Listeler',
      kazanim: 'MEB 11. Sınıf Web Tabanlı Uygulama: Semantik HTML5 sayfa iskeleti kurar.',
      goal: 'Başlık, oturum takvimi listesi, konuşmacı özeti ve kayıt bağlantısı içeren erişilebilir bir etkinlik sayfası kur.',
      visualTarget: 'Üstte <header> içinde <h1> etkinlik adı, <main> içinde en az 3 maddeli <ol> program akışı, <section> içinde kayıt <a href="#kayit"> bağlantısı.',
      desc: 'Semantik <header>, <main>, <ol> (en az 3 <li> oturum), <section> ve bir kayıt bağlantısı (<a href>) ile okul teknoloji zirvesi sayfası oluştur.',
      theory: 'Çok bölümlü etkinlik sayfalarında başlık hiyerarşisi (h1 -> h2), sıralı oturum listesi (<ol>) ve anlamlı bağlantı metinleri hem erişilebilirliği hem okunabilirliği artırır.',
      tasks: [
        '1. <header> içine <h1> ile etkinlik adını ve kısa tarih paragrafını yaz.',
        '2. <main> içinde <ol> etiketiyle en az 3 oturum saati (<li>) sırala.',
        '3. Bir <section> içine kayıt veya program detayı için açıklayıcı <a href="..."> bağlantısı ekle.'
      ],
      hints: [
        'Sayfayı üst bilgi (<header>), ana içerik (<main>) ve alt bölüm (<section>) olarak üçe böl.',
        'Oturum sırasını göstermek için <ol> içinde en az 3 adet <li> elemanı ve bir <a href="#kayit"> bağlantısı tanımla.',
        'Örnek çözümü inceleyip kendi okul etkinliğine göre başlık ve saatleri uyarlayabilirsin.'
      ],
      hint: '<header><h1>...</h1></header>, <main><ol><li>...</li> (3 adet)</ol><section><a href="#kayit">Kayıt</a></section></main> yapısını kur.',
      example: '<header><h1>Bilişim Günü</h1></header><main><ol><li>Açılış</li><li>Python</li><li>Robotik</li></ol><section><a href="#kayit">Kayıt Ol</a></section></main>',
      starter: '<header>\n  <h1>Teknoloji Zirvesi</h1>\n</header>\n<main>\n  <!-- 1) Oturum listesi (ol > 3 li) ve 2) kayıt bağlantısı (section > a) ekle -->\n</main>',
      solution: '<header>\n  <h1>LittleCode Teknoloji Zirvesi</h1>\n  <p>15 Mayıs · Okul Konferans Salonu</p>\n</header>\n<main>\n  <h2>Program Akışı</h2>\n  <ol>\n    <li>09:30 — Açılış ve Yapay Zekâ Sunumu</li>\n    <li>11:00 — Web ve Mobil Atölyesi</li>\n    <li>14:00 — Robotik Proje Sergisi</li>\n  </ol>\n  <section id="kayit">\n    <h2>Katılım</h2>\n    <a href="#form">Ücretsiz Kayıt Formuna Git</a>\n  </section>\n</main>',
      altSolution: '<header><h1>Okul Bilişim Zirvesi</h1></header><main><section><ol><li>Kodlama</li><li>Elektronik</li><li>Tasarım</li></ol><a href="https://littlecode.com.tr">Detaylı Program</a></section></main>',
      rubric: ['Semantik header ve main kullanıldı', 'En az 3 oturumlu <ol> listesi mevcut', 'Section içinde geçerli <a href> bağlantısı var'],
      check(code) { const d = new DOMParser().parseFromString(code, 'text/html'); return !!(d.querySelector('header h1') && d.querySelectorAll('main ol li').length >= 3 && d.querySelector('section a[href]')); }
    },
    {
      id: 'p3-html-faq', batch: 'batch-3', title: 'Etkileşimli Sık Sorulan Sorular (details/summary)', cat: 'HTML', modId: 'html', mode: 'html', color: '#e34f26',
      level: 'İleri', duration: '25 dk', prereq: 'HTML5 Etkileşimli Etiketler ve Erişilebilirlik',
      kazanim: 'MEB Web Tasarım: JavaScript gerektirmeden erişilebilir açılır-kapanır içerik bileşenleri oluşturur.',
      goal: 'Yalnızca semantik HTML5 <details> ve <summary> etiketleriyle 3 sorulu, klavye erişilebilir bir SSS (FAQ) sayfası kur.',
      visualTarget: '<h1> başlık altında tıklanınca açılan 3 adet <details><summary>...</summary><p>...</p></details> bloğu ve <footer>.',
      desc: 'Bir <h1> başlık, her birinde <summary> ve <p> yanıtı bulunan en az 3 adet <details> bloğu ve bir <footer> ile SSS sayfası oluştur.',
      theory: 'HTML5 <details> ve <summary> etiketleri yerel tarayıcı klavye erişimi (Enter/Space) ve ekran okuyucu durum duyurusu sunar.',
      tasks: [
        '1. Ana başlık olarak <h1> ve kısa giriş paragrafı ekle.',
        '2. En az 3 farklı soru için <details> kapsayıcısı, <summary> başlığı ve <p> açıklaması yaz.',
        '3. Sayfa sonuna iletişim bilgisi içeren <footer> ekle.'
      ],
      hints: [
        'Açılır-kapanır kutular için HTML5’in yerleşik <details> ve <summary> etiketlerini kullan.',
        'Her <details> içinde mutlaka bir <summary> soru başlığı ve bir <p> yanıt paragrafı olsun.',
        '3 soru bloğundan sonra <footer> eklemeyi unutma.'
      ],
      hint: '3 adet <details><summary>Soru</summary><p>Yanıt</p></details> ve <footer> ekle.',
      example: '<h1>SSS</h1><details><summary>Ücretsiz mi?</summary><p>Evet, tamamen ücretsiz.</p></details><footer>LittleCode</footer>',
      starter: '<h1>Sık Sorulan Sorular</h1>\n<details>\n  <summary>İlk soru</summary>\n  <p>İlk yanıt</p>\n</details>\n',
      solution: '<h1>LittleCode Sık Sorulan Sorular</h1>\n<details open>\n  <summary>Derslere nereden başlamalıyım?</summary>\n  <p>Kademeler veya HTML/Python temel atölyesinden başlayabilirsin.</p>\n</details>\n<details>\n  <summary>Kurulum gerekiyor mu?</summary>\n  <p>Hayır, Code Studio ve Circuit Lab doğrudan tarayıcıda çalışır.</p>\n</details>\n<details>\n  <summary>İlerlemem nasıl saklanır?</summary>\n  <p>Hesabınla giriş yaptığında tüm cihazlarda eşitlenir.</p>\n</details>\n<footer>Destek: littlecode.com.tr</footer>',
      altSolution: '<main><h1>Yardım Merkezi</h1><details><summary>S1</summary><p>C1</p></details><details><summary>S2</summary><p>C2</p></details><details><summary>S3</summary><p>C3</p></details></main><footer>Okul Bilişim</footer>',
      rubric: ['<h1> ana başlığı tanımlı', 'En az 3 adet <details> + <summary> + <p> bloğu mevcut', '<footer> eklendi'],
      check(code) { const d = new DOMParser().parseFromString(code, 'text/html'); const dets = [...d.querySelectorAll('details')]; return !!(d.querySelector('h1') && dets.length >= 3 && dets.every(x => x.querySelector('summary') && x.querySelector('p')) && d.querySelector('footer')); }
    },

    /* ===================== 2. CSS (2 Çok Aşamalı Proje) ===================== */
    {
      id: 'p3-css-pricing', batch: 'batch-3', title: 'Öne Çıkan Kartlı Çoklu Plan Bileşeni', cat: 'CSS', modId: 'css', mode: 'css', color: '#264de4',
      level: 'Orta', duration: '25 dk', prereq: 'CSS Değişkenleri, Grid ve Hover Geçişleri',
      kazanim: 'MEB Web Tabanlı Uygulama: CSS özel değişkenleri (--var) ve geçiş efektleriyle duyarlı arayüz bileşeni stillendirir.',
      goal: ':root CSS değişkenleri, yumuşak hover geçişi (transition) ve gölge ile profesyonel bir kart bileşeni oluştur.',
      visualTarget: ':root üzerinde --ana-renk değişkeni, .kart üzerinde border-radius, box-shadow, transition ve .kart:hover üzerinde transform etkisi.',
      desc: ':root içinde en az bir CSS değişkeni (--), .kart sınıfında box-shadow ve transition, .kart:hover seçicisinde transform kuralı tanımla.',
      theory: 'CSS özel özellikleri (:root { --renk: ... }) tema tutarlılığı sağlar; transition ile transform birleştiğinde akıcı etkileşim elde edilir.',
      tasks: [
        '1. :root bloğunda marka rengi için bir CSS değişkeni (--ana) tanımla.',
        '2. .kart sınıfına padding, border-radius, box-shadow ve transition özellikleri ver.',
        '3. .kart:hover seçicisinde transform: translateY(-4px) (veya scale) geçişi ekle.'
      ],
      hints: [
        'Değişkenler :root seçicisi içinde iki tire (--) ile tanımlanır ve var(--ad) ile kullanılır.',
        'Yumuşak yükselme efekti için .kart üzerinde transition, .kart:hover üzerinde transform kullan.',
        'box-shadow değerini hafif bir rgba gölgeyle ver.'
      ],
      hint: ':root { --ana: #6845e5; }, .kart { transition: ...; box-shadow: ...; } ve .kart:hover { transform: translateY(-4px); } yaz.',
      example: ':root { --ana: #6845e5; }\n.kart { padding: 18px; border-radius: 14px; box-shadow: 0 8px 20px rgba(0,0,0,.1); transition: transform .2s; }\n.kart:hover { transform: translateY(-4px); }',
      starter: '.kart {\n  padding: 16px;\n  border-radius: 12px;\n}',
      solution: ':root {\n  --ana: #6845e5;\n}\n.kart {\n  padding: 20px;\n  border-radius: 16px;\n  border: 2px solid var(--ana);\n  box-shadow: 0 10px 24px rgba(104, 69, 229, 0.14);\n  transition: transform 0.2s ease;\n}\n.kart:hover {\n  transform: translateY(-4px);\n}',
      altSolution: ':root { --vurgu: #059669; }\n.kart { background: #fff; border: 1px solid var(--vurgu); box-shadow: 0 6px 18px #0002; transition: all .25s; }\n.kart:hover { transform: scale(1.03); }',
      rubric: [':root CSS değişkeni tanımlı ve var() ile kullanıldı', 'box-shadow ve transition tanımlı', ':hover üzerinde transform etkisi var'],
      check(code) { return /:root\s*\{[^}]*--[\w-]+\s*:/i.test(code) && /var\(--[\w-]+\)/i.test(code) && /box-shadow\s*:/i.test(code) && /transition\s*:/i.test(code) && /:hover\s*\{[^}]*transform\s*:/i.test(code); }
    },
    {
      id: 'p3-css-darkmode', batch: 'batch-3', title: 'Koyu Tema & Erişilebilir Odak (focus-visible) Sistemi', cat: 'CSS', modId: 'css', mode: 'css', color: '#264de4',
      level: 'İleri', duration: '25 dk', prereq: 'CSS Tema Değişkenleri ve WCAG Odak Göstergesi',
      kazanim: 'MEB Web Tasarım & WCAG 2.2 AA: Açık/koyu tema geçişi ve klavye odak halkası tasarlar.',
      goal: 'data-theme="dark" seçicisiyle koyu tema değişkenleri ve :focus-visible ile yüksek kontrastlı klavye odak halkası yaz.',
      visualTarget: 'Açık tema :root değişkenleri, [data-theme="dark"] koyu arka plan/metin değişkenleri ve :focus-visible üzerinde net outline.',
      desc: ':root açık tema değişkenleri, [data-theme="dark"] koyu tema bloğu ve klavye erişimi için :focus-visible { outline: ... } kurallarını tanımla.',
      theory: 'WCAG 2.2 AA erişilebilirliği için klavye kullanıcılarının hangi öğede olduğunu net görmesi gerekir; :focus-visible fare tıklamasında kalabalık yapmadan klavye odağını vurgular.',
      tasks: [
        '1. :root içinde --bg ve --ink açık tema değişkenlerini tanımla.',
        '2. [data-theme="dark"] bloğunda koyu arka plan ve açık metin değişkenlerini güncelle.',
        '3. :focus-visible seçicisinde en az 2px kalınlığında görünür outline ve outline-offset belirle.'
      ],
      hints: [
        'Tema değiştirmek için [data-theme="dark"] seçicisi içinde aynı CSS değişken adlarını koyu renklere ata.',
        'Klavye erişimi için button:focus-visible veya :focus-visible içine outline: 3px solid ... ekle.',
        'body içinde background: var(--bg); color: var(--ink); kullan.'
      ],
      hint: ':root, [data-theme="dark"] ve :focus-visible { outline: 3px solid #6845e5; } kurallarını yaz.',
      example: ':root{--bg:#fff;--ink:#111}[data-theme="dark"]{--bg:#0f172a;--ink:#f8fafc}:focus-visible{outline:3px solid #7c3aed;outline-offset:2px}',
      starter: ':root {\n  --bg: #ffffff;\n  --ink: #1e293b;\n}\nbody {\n  background: var(--bg);\n  color: var(--ink);\n}',
      solution: ':root {\n  --bg: #ffffff;\n  --ink: #1e293b;\n}\n[data-theme="dark"] {\n  --bg: #0f172a;\n  --ink: #f8fafc;\n}\nbody {\n  background: var(--bg);\n  color: var(--ink);\n}\n:focus-visible {\n  outline: 3px solid #6845e5;\n  outline-offset: 2px;\n}',
      altSolution: ':root{--zemin:#f8fafc;--yazi:#0f172a}html[data-theme="dark"]{--zemin:#111827;--yazi:#f9fafb}body{background:var(--zemin);color:var(--yazi)}a:focus-visible,button:focus-visible{outline:2px solid #38bdf8}',
      rubric: ['Açık ve koyu tema değişkenleri tanımlı', '[data-theme="dark"] bloğu değişkenleri geçersiz kılar', ':focus-visible erişilebilir outline içerir'],
      check(code) { return /:root\s*\{[^}]*--[\w-]+/i.test(code) && /\[data-theme=["']dark["']\]\s*\{[^}]*--[\w-]+/i.test(code) && /:focus-visible\s*\{[^}]*outline\s*:/i.test(code); }
    },

    /* ===================== 3. JAVASCRIPT (2 Çok Aşamalı Proje) ===================== */
    {
      id: 'p3-js-gradebook', batch: 'batch-3', title: 'Sınıf Not Analiz ve Harf Notu Motoru', cat: 'JavaScript', modId: 'js', mode: 'js', color: '#d97706',
      level: 'Orta', duration: '25 dk', prereq: 'JS Fonksiyonlar, map/filter ve Koşullar',
      kazanim: 'MEB Web Programcılığı: Nesne dizilerini işleyip özet rapor üreten modüler fonksiyonlar yazar.',
      goal: 'Öğrenci nesnelerinden oluşan dizide geçenleri bul, en yüksek notlu öğrenciyi tespit et ve özet rapor yazdır.',
      visualTarget: 'İlk satırda geçen sayısı (3), ikinci satırda en yüksek notlu öğrenci adı ("Zeynep").',
      desc: 'ogrenciler dizisinde not >= 60 olanların sayısını (3) ve en yüksek notlu öğrencinin adını ("Zeynep") iki satırda console.log() ile yazdır.',
      theory: 'Gerçek uygulamalarda veri işleme tek bir satır değil; filtreleme, sıralama/en büyük bulma ve raporlama adımlarından oluşan bir boru hattıdır.',
      tasks: [
        '1. not >= 60 koşulunu sağlayan öğrencileri filtreleyip adetini bul.',
        '2. Tüm öğrenciler arasında en yüksek nota sahip öğrenciyi tespit et.',
        '3. İlk satırda geçen sayısını (3), ikinci satırda birincinin adını ("Zeynep") yazdır.'
      ],
      hints: [
        'filter(o => o.not >= 60).length ile geçen öğrenci sayısını elde edebilirsin.',
        'En yüksek notlu öğrenci için reduce veya döngüyle en büyük nesneyi takip et.',
        'İki ayrı console.log() ile sırasıyla 3 ve Zeynep yazdır.'
      ],
      hint: 'Geçenleri filter ile say, en yüksek notlu öğrenciyi reduce/döngü ile bul ve ikisini ayrı console.log ile yazdır.',
      example: 'const a=[{ad:"Ece",not:80},{ad:"Can",not:50}];\nconsole.log(a.filter(x=>x.not>=60).length);',
      exampleResult: '1',
      starter: 'const ogrenciler = [\n  { ad: "Ada", not: 78 },\n  { ad: "Mert", not: 52 },\n  { ad: "Zeynep", not: 96 },\n  { ad: "Kerem", not: 84 }\n];\n// 1) Geçen sayısını (>=60) bul\n// 2) En yüksek notlu öğrenciyi bul\n// 3) Sırayla yazdır\n',
      solution: 'const ogrenciler = [\n  { ad: "Ada", not: 78 },\n  { ad: "Mert", not: 52 },\n  { ad: "Zeynep", not: 96 },\n  { ad: "Kerem", not: 84 }\n];\nconst gecenSayisi = ogrenciler.filter(o => o.not >= 60).length;\nconst birinci = ogrenciler.reduce((en, o) => o.not > en.not ? o : en, ogrenciler[0]);\nconsole.log(gecenSayisi);\nconsole.log(birinci.ad);',
      altSolution: 'const ogrenciler = [{ ad: "Ada", not: 78 }, { ad: "Mert", not: 52 }, { ad: "Zeynep", not: 96 }, { ad: "Kerem", not: 84 }];\nlet g = 0, top = ogrenciler[0];\nfor (const o of ogrenciler) { if (o.not >= 60) g++; if (o.not > top.not) top = o; }\nconsole.log(g);\nconsole.log(top.ad);',
      rubric: ['Geçen sayısı doğru filtrelendi (3)', 'En yüksek notlu öğrenci doğru bulundu (Zeynep)', 'Kod veri dizisi üzerinde dinamik çalışır'],
      check(code, out) { return String(out || '').trim() === '3\nZeynep' && /(filter|for\s*\()/i.test(code); }
    },
    {
      id: 'p3-js-freq', batch: 'batch-3', title: 'Kelime Frekans Sayacı (Nesne Haritası)', cat: 'JavaScript', modId: 'js', mode: 'js', color: '#d97706',
      level: 'İleri', duration: '30 dk', prereq: 'JS Nesneler, Döngüler ve Metin İşleme',
      kazanim: 'MEB Algoritma & JS: Frekans tablosu (hash map) kurarak en sık geçen öğeyi belirler.',
      goal: 'Bir metindeki kelimelerin kaç kez geçtiğini nesne/Map üzerinde say ve en sık geçen kelime ile sayısını yazdır.',
      visualTarget: 'Çıktı: "kod:3" ("kod html kod css kod js" metninde en sık geçen kelime).',
      desc: 'metin = "kod html kod css kod js" içindeki kelimelerin frekans haritasını çıkarıp en çok geçen kelime ve adedini "kod:3" biçiminde yazdır.',
      theory: 'Frekans haritası (sayac[k] = (sayac[k] || 0) + 1) O(n) zamanda tekrar analizleri yapmanın temel algoritma desenidir.',
      tasks: [
        '1. Metni split(" ") ile kelimeler dizisine ayır.',
        '2. Bir sayac nesnesi (veya Map) oluşturup her kelimenin geçiş sayısını artır.',
        '3. En yüksek frekansa sahip kelimeyi bulup "kelime:sayi" biçiminde console.log() ile yazdır.'
      ],
      hints: [
        'Her kelime için sayac[k] = (sayac[k] || 0) + 1 kalıbını kullan.',
        'Object.entries(sayac) üzerinde dolaşarak en büyük sayıyı tutan anahtarı seç.',
        'Sonucu enCok + ":" + maxSayi biçiminde yazdır.'
      ],
      hint: 'Kelimeleri split(" ") ile ayır, sayac[k] = (sayac[k] || 0) + 1 ile say ve en büyüğü "kod:3" olarak yazdır.',
      example: 'const s={}; for(const k of "a b a".split(" ")) s[k]=(s[k]||0)+1; console.log(s.a);',
      exampleResult: '2',
      starter: 'const metin = "kod html kod css kod js";\nconst sayac = {};\n// 1) Kelimeleri say\n// 2) En sık geçeni bul\n// 3) "kelime:sayi" yazdır\n',
      solution: 'const metin = "kod html kod css kod js";\nconst sayac = {};\nfor (const k of metin.split(" ")) {\n  sayac[k] = (sayac[k] || 0) + 1;\n}\nlet enCok = "", max = 0;\nfor (const [k, v] of Object.entries(sayac)) {\n  if (v > max) { max = v; enCok = k; }\n}\nconsole.log(enCok + ":" + max);',
      altSolution: 'const metin = "kod html kod css kod js";\nconst m = new Map();\nmetin.split(" ").forEach(k => m.set(k, (m.get(k) || 0) + 1));\nconst best = [...m.entries()].sort((a, b) => b[1] - a[1])[0];\nconsole.log(`${best[0]}:${best[1]}`);',
      rubric: ['Metin kelimelere bölündü', 'Frekans tablosu dinamik oluşturuldu', 'En sık kelime ve sayısı "kod:3" olarak üretildi'],
      check(code, out) { return String(out || '').trim() === 'kod:3' && /split\(/.test(code); }
    },

    /* ===================== 4. PYTHON (2 Çok Aşamalı Proje) ===================== */
    {
      id: 'p3-py-stats', batch: 'batch-3', title: 'Sıcaklık Sensörü Haftalık Analiz Betiği', cat: 'Python', modId: 'python', mode: 'python', color: '#3776ab',
      level: 'Orta', duration: '25 dk', prereq: 'Python Listeler, Döngüler ve Koşullar',
      kazanim: 'MEB 9. Sınıf Programlama Temelleri: Liste üzerinde en yüksek, en düşük ve eşik üstü sayım yapar.',
      goal: 'Haftalık sıcaklık listesinde 25°C üstü gün sayısını, en yüksek sıcaklığı ve tam sayı ortalamayı hesapla.',
      visualTarget: '3 satır çıktı: 25°C üstü gün sayısı (3), en yüksek (30), tam sayı ortalama (24).',
      desc: 'veriler = [20, 26, 22, 30, 28, 21, 21] listesi için sırasıyla: 25’ten büyük gün sayısını (3), en yüksek değeri (30) ve tam sayı ortalamayı (24) yazdır.',
      theory: 'Sensör verisi analizinde bir dizi üzerinden eşik sayımı, maksimum bulma ve ortalama alma adımları bir arada çalışır.',
      tasks: [
        '1. Bir döngüyle veriler içindeki 25’ten büyük değerleri say.',
        '2. En yüksek sıcaklığı (max veya döngüyle) bul.',
        '3. Toplamı eleman sayısına // ile bölüp 3 sonucu sırayla print() ile yazdır.'
      ],
      hints: [
        'Sıcaklık listesini gezerken sicak_gun sayacını v > 25 olduğunda 1 artır.',
        'En büyük değer için max(veriler), tam sayı ortalama için sum(veriler) // len(veriler) kullanabilirsin.',
        'Çıktılar üç ayrı print() satırında sırasıyla 3, 30 ve 24 olmalıdır.'
      ],
      hint: '25 üstü sayacı, max(veriler) ve sum(veriler) // len(veriler) değerlerini 3 satırda yazdır.',
      example: 'd = [10, 30, 20]\nprint(max(d))\nprint(sum(d) // len(d))',
      exampleResult: '30\n20',
      starter: 'veriler = [20, 26, 22, 30, 28, 21, 21]\nsicak_gun = 0\n# 1) 25 üstü günleri say\n# 2) En yüksek ve ortalamayı hesapla\n',
      solution: 'veriler = [20, 26, 22, 30, 28, 21, 21]\nsicak_gun = 0\nfor v in veriler:\n  if v > 25:\n    sicak_gun = sicak_gun + 1\nprint(sicak_gun)\nprint(max(veriler))\nprint(sum(veriler) // len(veriler))',
      altSolution: 'veriler = [20, 26, 22, 30, 28, 21, 21]\nsay = 0\nenb = veriler[0]\ntop = 0\nfor v in veriler:\n  if v > 25:\n    say = say + 1\n  if v > enb:\n    enb = v\n  top = top + v\nprint(say)\nprint(enb)\nprint(top // 7)',
      rubric: ['Eşik sayımı doğru (3)', 'En yüksek değer doğru (30)', 'Tam sayı ortalama doğru (24)'],
      check(code, out) { return String(out || '').trim() === '3\n30\n24' && /for\s+/.test(code); }
    },
    {
      id: 'p3-py-prime', batch: 'batch-3', title: 'Asal Sayı Bulucu Fonksiyon ve Aralık Sayımı', cat: 'Python', modId: 'python', mode: 'python', color: '#3776ab',
      level: 'İleri', duration: '30 dk', prereq: 'Python Fonksiyonlar, İç İçe Döngüler ve Mod (%)',
      kazanim: 'MEB 9. Sınıf Programlama Temelleri: Yardımcı fonksiyon ve döngülerle matematiksel algoritma geliştirir.',
      goal: 'Bir sayının asal olup olmadığını döndüren asal_mi(n) fonksiyonunu yaz ve 2–20 arasındaki asal sayıların adedini (8) ve toplamını (77) bul.',
      visualTarget: 'İlk satırda asal sayısı (8), ikinci satırda asalların toplamı (77).',
      desc: 'asal_mi(n) fonksiyonunu yazıp 2’den 20’ye kadar olan asalların sayısını (8) ve toplamını (77) sırayla yazdır.',
      theory: 'Bir n > 1 sayısı 2 ile n-1 arasındaki hiçbir sayıya tam bölünmüyorsa (n % k == 0 değilse) asaldır.',
      tasks: [
        '1. def asal_mi(n): fonksiyonunu yaz (n < 2 ise False, bölen varsa False, yoksa True).',
        '2. 2..20 aralığında döngü kurup asal_mi(x) doğruysa sayacı ve toplamı güncelle.',
        '3. Sırayla asal adedini (8) ve toplamını (77) yazdır.'
      ],
      hints: [
        'asal_mi(n) içinde for k in range(2, n): ile n % k == 0 kontrolü yap.',
        'Ana döngüde for x in range(2, 21): kullanarak adet ve toplam değişkenlerini artır.',
        '2+3+5+7+11+13+17+19 = 77 ve adet = 8 olmalıdır.'
      ],
      hint: 'def asal_mi(n) tanımla, 2..20 arasında sayıp toplayarak 8 ve 77 yazdır.',
      example: 'def cift_mi(n):\n  return n % 2 == 0\nprint(cift_mi(4))',
      exampleResult: 'True',
      starter: 'def asal_mi(n):\n  if n < 2:\n    return False\n  # bölen kontrolü ekle\n  return True\n\nadet = 0\ntoplam = 0\n# 2..20 aralığını tara\n',
      solution: 'def asal_mi(n):\n  if n < 2:\n    return False\n  for k in range(2, n):\n    if n % k == 0:\n      return False\n  return True\n\nadet = 0\ntoplam = 0\nfor x in range(2, 21):\n  if asal_mi(x):\n    adet = adet + 1\n    toplam = toplam + x\nprint(adet)\nprint(toplam)',
      altSolution: 'def asal_mi(n):\n  bolen = 0\n  for k in range(1, n + 1):\n    if n % k == 0:\n      bolen = bolen + 1\n  return bolen == 2\n\ns = 0\nt = 0\nfor i in range(2, 21):\n  if asal_mi(i):\n    s = s + 1\n    t = t + i\nprint(s)\nprint(t)',
      rubric: ['asal_mi fonksiyonu doğru çalışır', '2–20 arası 8 asal tespit edildi', 'Asalların toplamı 77 olarak hesaplandı'],
      check(code, out) { return String(out || '').trim() === '8\n77' && /def\s+asal_mi/.test(code); }
    },

    /* ===================== 5. ARDUINO (2 Çok Aşamalı Proje) ===================== */
    {
      id: 'p3-ard-alarm', batch: 'batch-3', title: 'Akıllı Sınıf Bilgilendirme & Uyarı LCD Panosu', cat: 'Arduino', modId: 'arduino', mode: 'board', color: '#00979d',
      level: 'Orta', duration: '20 dk', prereq: 'Arduino LCD 16x2 İmleç Konumlandırma',
      kazanim: 'MEB Robotik ve Kodlama: İki satırlı LCD ekranda biçimlendirilmiş durum bilgisi üretir.',
      goal: '16×2 LCD panelde ilk satırda ders adı, ikinci satırda sensör eşik uyarısı gösterecek kodu 3 adımda oluştur.',
      visualTarget: 'Satır 0: "LAB GUVENLIK", Satır 1: "KAPI: KAPALI".',
      desc: 'lcd.begin(16, 2) ile ekranı başlat; satır 0’a "LAB GUVENLIK", satır 1’e "KAPI: KAPALI" yazdır.',
      theory: 'Endüstriyel ve okul laboratuvarı panolarında 16 karakter sınırına sığan kısa, net durum etiketleri kullanılır.',
      tasks: [
        '1. lcd.begin(16, 2); ile 16 sütun 2 satırlı ekranı başlat.',
        '2. lcd.setCursor(0, 0); ile üst satıra "LAB GUVENLIK" başlığını yaz.',
        '3. lcd.setCursor(0, 1); ile alt satıra "KAPI: KAPALI" durumunu yaz.'
      ],
      hints: [
        'İmleç koordinatları (sütun, satır) sırasıyla verilir ve 0’dan başlar.',
        'Üst satır için (0, 0), alt satır için (0, 1) konumuna geçip lcd.print(...) çağır.',
        'Her iki metnin de 16 karakteri aşmadığından emin ol.'
      ],
      hint: 'lcd.begin(16, 2); lcd.setCursor(0, 0); lcd.print("LAB GUVENLIK"); lcd.setCursor(0, 1); lcd.print("KAPI: KAPALI"); yaz.',
      example: 'lcd.begin(16, 2);\nlcd.setCursor(0, 0);\nlcd.print("SISTEM");',
      exampleResult: 'SISTEM\n',
      starter: '// 1) LCD başlat\n// 2) Satır 0: LAB GUVENLIK\n// 3) Satır 1: KAPI: KAPALI\nlcd.begin(16, 2);\n',
      solution: 'lcd.begin(16, 2);\nlcd.setCursor(0, 0);\nlcd.print("LAB GUVENLIK");\nlcd.setCursor(0, 1);\nlcd.print("KAPI: KAPALI");',
      altSolution: 'lcd.begin(16, 2);\nlcd.setCursor(0, 0);\nlcd.print("LAB ");\nlcd.print("GUVENLIK");\nlcd.setCursor(0, 1);\nlcd.print("KAPI: KAPALI");',
      rubric: ['lcd.begin(16, 2) çağrıldı', 'Satır 0 tam olarak LAB GUVENLIK', 'Satır 1 tam olarak KAPI: KAPALI'],
      check(code, out) { const lines = String(out || '').split('\n'); return /lcd\.begin/.test(code) && (lines[0] || '').includes('LAB GUVENLIK') && (lines[1] || '').includes('KAPI: KAPALI'); }
    },
    {
      id: 'p3-ard-dimmer', batch: 'batch-3', title: 'Kademeli Gece Lambası PWM Kontrolü', cat: 'Arduino', modId: 'arduino', mode: 'board', color: '#00979d',
      level: 'İleri', duration: '25 dk', prereq: 'Arduino UNO PWM Pinleri (~3,~5,~6,~9,~10,~11)',
      kazanim: 'MEB Robotik ve Kodlama: PWM çıkış pinlerini ve görev oranını (duty cycle) doğru yapılandırır.',
      goal: 'Arduino UNO PWM destekli Pin 11 üzerinde %40 gece lambası parlaklığı (102/255) üreten kodu yapılandır.',
      visualTarget: 'Pin 11 OUTPUT olarak tanımlı, analogWrite(11, 102) ile %40 parlaklık aktif.',
      desc: 'pinMode(11, OUTPUT); ve analogWrite(11, 102); komutlarıyla Pin 11 gece lambası PWM çıkışını yapılandır.',
      theory: 'Arduino UNO’da yalnızca ~ işaretli pinler (3, 5, 6, 9, 10, 11) donanımsal PWM destekler; %40 görev oranı round(255 * 0.40) = 102 değerine karşılık gelir.',
      tasks: [
        '1. Sabit pin numarasını (11) ve hedef parlaklık değerini (%40 -> 102) belirle.',
        '2. setup() içinde pinMode(11, OUTPUT); ile pini çıkış yap.',
        '3. analogWrite(11, 102); komutuyla %40 PWM çıkışını uygula.'
      ],
      hints: [
        '%40 PWM görev oranı 255 × 0.40 = 102 tam sayı değerine karşılık gelir.',
        'Pin 11’i pinMode(11, OUTPUT); ile tanımlayıp analogWrite(11, 102); çağır.',
        'Simülasyon çıktısında PWM:11:102 görünmelidir.'
      ],
      hint: 'pinMode(11, OUTPUT); ve analogWrite(11, 102); yaz.',
      example: 'pinMode(9, OUTPUT);\nanalogWrite(9, 128);',
      exampleResult: 'PWM:9:128',
      starter: '// Pin 11 için %40 PWM (102) gece lambası kur\npinMode(11, OUTPUT);\nanalogWrite(11, 255);',
      solution: 'const int LED_PIN = 11;\nvoid setup() {\n  pinMode(11, OUTPUT);\n}\nvoid loop() {\n  analogWrite(11, 102);\n}',
      altSolution: 'pinMode(11, OUTPUT);\nanalogWrite(11, 102);',
      rubric: ['Pin 11 OUTPUT yapılandırıldı', 'PWM görev oranı 102 (%40) doğru hesaplandı', 'Simülasyon PWM:11:102 doğrulandı'],
      check(code, out) { return /pinMode\(\s*11\s*,\s*OUTPUT\s*\)/.test(code) && String(out || '').trim() === 'PWM:11:102'; }
    },

    /* ===================== 6. ESP32 IoT (2 Çok Aşamalı Proje) ===================== */
    {
      id: 'p3-esp-apsta', batch: 'batch-3', title: 'Akıllı Okul IoT Telemetri Düğümü', cat: 'ESP32 IoT', modId: 'esp', mode: 'board', color: '#0284c7',
      level: 'Orta', duration: '25 dk', prereq: 'ESP32 Wi-Fi STA ve Seri Haberleşme',
      kazanim: 'MEB Nesnelerin İnterneti: ESP32 kablosuz ağ istasyon kurulumu ve seri hata ayıklama çıktısı oluşturur.',
      goal: 'Serial.begin(115200), WiFi.mode(WIFI_STA) ve WiFi.begin("OkulIoT", "Sifre2026") adımlarıyla ESP32 telemetri düğümünü başlat.',
      visualTarget: 'İstasyon modu • OkulIoT aktif, seri hız 115200 baud tanımlı.',
      desc: 'Serial.begin(115200); ile seri portu aç, WIFI_STA modunu etkinleştir ve "OkulIoT" ağına bağlan.',
      theory: 'IoT düğümlerinde seri monitör başlatmak bağlantı sorunlarını sahada teşhis etmek için standart uygulamadır.',
      tasks: [
        '1. Serial.begin(115200); ile ESP32 standart seri haberleşme hızını başlat.',
        '2. WiFi.mode(WIFI_STA); ile istasyon (istemci) modunu seç.',
        '3. WiFi.begin("OkulIoT", "Sifre2026"); ile yerel IoT ağına bağlan.'
      ],
      hints: [
        'ESP32 kartlarında varsayılan seri hız 115200 baud’dur.',
        'İstasyon modu için WiFi.mode(WIFI_STA); ardından WiFi.begin("OkulIoT", "..."); kullan.',
        'SSID adını tam olarak "OkulIoT" yaz.'
      ],
      hint: 'Serial.begin(115200); WiFi.mode(WIFI_STA); WiFi.begin("OkulIoT", "Sifre2026"); yaz.',
      example: 'Serial.begin(115200);\nWiFi.mode(WIFI_STA);\nWiFi.begin("Lab", "12345678");',
      exampleResult: 'İstasyon modu • Lab',
      starter: '// 1) Serial.begin(115200)\n// 2) WIFI_STA modu\n// 3) OkulIoT ağına bağlan\n',
      solution: 'void setup() {\n  Serial.begin(115200);\n  WiFi.mode(WIFI_STA);\n  WiFi.begin("OkulIoT", "Sifre2026");\n}',
      altSolution: 'Serial.begin(115200);\nWiFi.mode(WIFI_STA);\nWiFi.begin("OkulIoT", "LittleCode2026");',
      rubric: ['Serial.begin(115200) tanımlı', 'WIFI_STA modu aktif', 'OkulIoT SSID doğrulandı'],
      check(code, out) { return /Serial\.begin\(\s*115200\s*\)/.test(code) && /WiFi\.mode\(\s*WIFI_STA\s*\)/.test(code) && String(out || '').trim() === 'İstasyon modu • OkulIoT'; }
    },
    {
      id: 'p3-esp-fan', batch: 'batch-3', title: 'ESP32 LEDC Akıllı Fan Hız Kontrolü', cat: 'ESP32 IoT', modId: 'esp', mode: 'board', color: '#0284c7',
      level: 'İleri', duration: '25 dk', prereq: 'ESP32 LEDC PWM ve Görev Oranı Hesabı',
      kazanim: 'MEB Nesnelerin İnterneti: ESP32 LEDC PWM sinyaliyle aktüatör hız kontrolü tasarlar.',
      goal: 'ESP32 GPIO 18 üzerinde %80 fan hızı (204/255) üretecek LEDC PWM çıkışını yapılandır.',
      visualTarget: 'GPIO 18 OUTPUT + ledcWrite(18, 204) -> PWM:18:204 (%80).',
      desc: 'pinMode(18, OUTPUT); ve ledcWrite(18, 204); komutlarıyla GPIO 18 fan çıkışını %80 hızda çalıştır.',
      theory: 'DC fan ve motor sürücülerde PWM görev oranı ortalama gücü kontrol eder; %80 için round(255 * 0.80) = 204 kullanılır.',
      tasks: [
        '1. %80 görev oranını 8-bit PWM ölçeğine (0–255) dönüştür (204).',
        '2. GPIO 18 pinini pinMode(18, OUTPUT); ile çıkış olarak tanımla.',
        '3. ledcWrite(18, 204); komutuyla fan hız çıkışını doğrula.'
      ],
      hints: [
        '8-bit PWM’de maksimum 255’tir; %80 hız 255 × 0.8 = 204 değeridir.',
        'Önce pinMode(18, OUTPUT); ardından ledcWrite(18, 204); yaz.',
        'Çıktı PWM:18:204 (%80) olmalıdır.'
      ],
      hint: 'pinMode(18, OUTPUT); ve ledcWrite(18, 204); komutlarını yaz.',
      example: 'pinMode(5, OUTPUT);\nledcWrite(5, 128);',
      exampleResult: 'PWM:5:128',
      starter: '// GPIO 18 için %80 fan PWM (204) kur\npinMode(18, OUTPUT);\nledcWrite(18, 50);',
      solution: 'void setup() {\n  pinMode(18, OUTPUT);\n}\nvoid loop() {\n  ledcWrite(18, 204);\n}',
      altSolution: 'pinMode(18, OUTPUT);\nledcWrite(18, 204);',
      rubric: ['GPIO 18 çıkış tanımlı', '%80 = 204 PWM hesaplandı', 'Simülasyon PWM:18:204 doğrulandı'],
      check(code, out) { return /pinMode\(\s*18\s*,\s*OUTPUT\s*\)/.test(code) && String(out || '').trim() === 'PWM:18:204'; }
    },

    /* ===================== 7. SQL VERİTABANI (2 Çok Aşamalı Proje) ===================== */
    {
      id: 'p3-sql-avg-class', batch: 'batch-3', title: 'Sınıf Başarı Ortalaması Raporu (AVG + ORDER BY)', cat: 'SQL Veritabanı', modId: 'sql', mode: 'sql', color: '#7c3aed',
      level: 'Orta', duration: '20 dk', prereq: 'SQL GROUP BY, AVG ve Sıralama',
      kazanim: 'MEB 11. Sınıf Veritabanı Organizasyonu: Kümeleme fonksiyonlarıyla sınıfların başarı ortalamalarını raporlar.',
      goal: 'ogrenciler tablosunda her sınıfın ortalama notunu hesaplayıp en başarılı sınıftan başlayarak sırala.',
      visualTarget: 'sinif ve AVG(notu) sütunları, ortalamaya göre azalan sıralı özet tablo.',
      desc: 'SELECT sinif, AVG(notu) AS ortalama FROM ogrenciler GROUP BY sinif ORDER BY ortalama DESC; sorgusunu yaz.',
      theory: 'GROUP BY ile özetlenen gruplarda AVG() aritmetik ortalama üretir; AS takma adı (alias) ORDER BY aşamasında okunabilir sıralama sağlar.',
      tasks: [
        '1. SELECT listesinde sinif ve AVG(notu) sütunlarını seç.',
        '2. GROUP BY sinif ile kayıtları sınıflara göre grupla.',
        '3. ORDER BY ile en yüksek ortalamayı en üste sırala (DESC).'
      ],
      hints: [
        'Ortalama almak için AVG(notu) kümeleme fonksiyonunu kullan.',
        'Sınıf bazlı özet için GROUP BY sinif, yüksekten düşüğe sıralamak için ORDER BY ... DESC ekle.',
        'AVG(notu) AS ortalama takma adını verebilirsin.'
      ],
      hint: 'SELECT sinif, AVG(notu) AS ortalama FROM ogrenciler GROUP BY sinif ORDER BY ortalama DESC;',
      example: 'SELECT kulup, AVG(notu) FROM ogrenciler GROUP BY kulup;',
      exampleResult: 'kulup | AVG(notu)',
      starter: 'SELECT sinif\nFROM ogrenciler\n',
      solution: 'SELECT sinif, AVG(notu) AS ortalama\nFROM ogrenciler\nGROUP BY sinif\nORDER BY ortalama DESC;',
      altSolution: 'SELECT sinif, AVG(notu) AS ort FROM ogrenciler GROUP BY sinif ORDER BY ort DESC;',
      rubric: ['AVG(notu) kümeleme fonksiyonu kullanıldı', 'GROUP BY sinif doğru', 'DESC ile azalan sıralama eklendi'],
      check(code, out) { return /avg\s*\(\s*notu\s*\)/i.test(code) && /group\s+by\s+sinif/i.test(code) && /order\s+by/i.test(code) && /desc/i.test(code) && String(out || '').split('\n').length >= 3; }
    },
    {
      id: 'p3-sql-club-filter', batch: 'batch-3', title: 'Yüksek Başarılı Kulüp Üyeleri Sorgusu', cat: 'SQL Veritabanı', modId: 'sql', mode: 'sql', color: '#7c3aed',
      level: 'İleri', duration: '25 dk', prereq: 'SQL Çoklu Koşul (WHERE + AND + ORDER BY)',
      kazanim: 'MEB Veritabanı Organizasyonu: Bileşik WHERE koşullarıyla hedef kayıt kümesini süzer ve sıralar.',
      goal: 'Belirli not aralığındaki (notu >= 75) öğrencileri ad, sinif, notu sütunlarıyla çekip notu DESC ve LIMIT 5 ile raporla.',
      visualTarget: 'ad, sinif, notu sütunları; notu >= 75 filtresi; azalan sıralı en fazla 5 kayıt.',
      desc: 'ogrenciler tablosundan notu >= 75 olan öğrencilerin ad, sinif, notu bilgilerini notu DESC sırasıyla ilk 5 kayıt (LIMIT 5) olarak listele.',
      theory: 'Seçici sütun listesi (SELECT * yerine ad, sinif, notu), indeks dostu WHERE filtresi ve LIMIT sınırı performanslı SQL sorgularının temelidir.',
      tasks: [
        '1. Yalnızca ad, sinif ve notu sütunlarını seç.',
        '2. WHERE notu >= 75 koşuluyla başarılı öğrencileri süz.',
        '3. ORDER BY notu DESC LIMIT 5 ile ilk 5 öğrenciyi sırala.'
      ],
      hints: [
        'SELECT * yerine yalnızca istenen üç sütunu virgülle ayırarak yaz.',
        'WHERE notu >= 75 satırından sonra ORDER BY notu DESC ekle.',
        'Sonuna LIMIT 5 ekleyerek çıktıyı ilk 5 kayıtla sınırla.'
      ],
      hint: 'SELECT ad, sinif, notu FROM ogrenciler WHERE notu >= 75 ORDER BY notu DESC LIMIT 5;',
      example: 'SELECT ad, sinif, notu FROM ogrenciler WHERE notu >= 80 LIMIT 3;',
      exampleResult: 'ad | sinif | notu',
      starter: 'SELECT *\nFROM ogrenciler\n',
      solution: 'SELECT ad, sinif, notu\nFROM ogrenciler\nWHERE notu >= 75\nORDER BY notu DESC\nLIMIT 5;',
      altSolution: 'SELECT ad, sinif, notu FROM ogrenciler WHERE notu >= 75 ORDER BY notu DESC LIMIT 5;',
      rubric: ['3 hedef sütun seçildi (SELECT * yok)', 'WHERE notu >= 75 doğru', 'ORDER BY notu DESC ve LIMIT 5 uygulandı'],
      check(code, out) { return !/select\s+\*/i.test(code) && /select\s+ad\s*,\s*sinif\s*,\s*notu/i.test(code) && /where\s+notu\s*>=\s*75/i.test(code) && /order\s+by\s+notu\s+desc/i.test(code) && /limit\s+5\b/i.test(code) && String(out || '').split('\n').length >= 3; }
    },

    /* ===================== 8. YAPAY ZEKÂ (2 Çok Aşamalı Proje) ===================== */
    {
      id: 'p3-ai-knn', batch: 'batch-3', title: '1-NN Öklid Mesafeli Bitki Sınıflandırıcı', cat: 'Yapay Zekâ', modId: 'ai', mode: 'js', color: '#8b5cf6',
      level: 'Orta', duration: '25 dk', prereq: 'Makine Öğrenmesi KNN ve Öklid Mesafesi',
      kazanim: 'MEB Yapay Zekâ ve Makine Öğrenmesi: İki boyutlu özellik uzayında en yakın komşu sınıflandırması yapar.',
      goal: 'Yaprak boyu (x) ve eni (y) verilen bilinmeyen bir örneği 2B Öklid mesafesiyle en yakın sınıfa ata.',
      visualTarget: 'Çıktı: "B" (yeni nokta [7, 8] noktasına en yakın sınıf).',
      desc: 'veri = [{x:2,y:2,tur:"A"},{x:8,y:7,tur:"B"},{x:1,y:9,tur:"C"}] için yeni = {x:7,y:8} örneğinin en yakın komşusunun türünü ("B") yazdır.',
      theory: 'KNN sınıflandırıcı, yeni gözlemin eğitim örneklerine olan √((x1-x2)² + (y1-y2)²) mesafesini hesaplayarak en yakın etiketi seçer.',
      tasks: [
        '1. İki nokta arası Öklid uzaklığını hesaplayan mesafe(p, q) fonksiyonunu yaz.',
        '2. Tüm eğitim örneklerinin yeni noktaya uzaklığını hesapla.',
        '3. En küçük uzaklığa sahip örneğin tur özelliğini ("B") console.log() ile yazdır.'
      ],
      hints: [
        'Math.hypot(p.x - q.x, p.y - q.y) ile 2B Öklid mesafesini kolayca hesaplayabilirsin.',
        'Diziyi mesafeye göre sırala veya en küçük mesafeli örneği döngüyle seç.',
        'Sonuç olarak en yakın örneğin .tur değerini yazdır.'
      ],
      hint: 'Math.hypot ile mesafeleri hesaplayıp en yakın örneğin tur değerini ("B") yazdır.',
      example: 'console.log(Math.hypot(3 - 0, 4 - 0));',
      exampleResult: '5',
      starter: 'const veri = [\n  { x: 2, y: 2, tur: "A" },\n  { x: 8, y: 7, tur: "B" },\n  { x: 1, y: 9, tur: "C" }\n];\nconst yeni = { x: 7, y: 8 };\n// En yakın komşuyu bul ve tur bilgisini yazdır\n',
      solution: 'const veri = [\n  { x: 2, y: 2, tur: "A" },\n  { x: 8, y: 7, tur: "B" },\n  { x: 1, y: 9, tur: "C" }\n];\nconst yeni = { x: 7, y: 8 };\nconst dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);\nconst enYakin = [...veri].sort((a, b) => dist(a, yeni) - dist(b, yeni))[0];\nconsole.log(enYakin.tur);',
      altSolution: 'const veri = [{ x: 2, y: 2, tur: "A" }, { x: 8, y: 7, tur: "B" }, { x: 1, y: 9, tur: "C" }];\nconst yeni = { x: 7, y: 8 };\nlet best = veri[0], minD = 9999;\nfor (const v of veri) { const d = Math.sqrt((v.x - yeni.x)**2 + (v.y - yeni.y)**2); if (d < minD) { minD = d; best = v; } }\nconsole.log(best.tur);',
      rubric: ['Öklid uzaklığı doğru hesaplandı', 'En yakın komşu seçildi', 'Tahmin sınıfı "B" olarak yazdırıldı'],
      check(code, out) { return String(out || '').trim() === 'B' && /(hypot|sqrt|\*\*)/.test(code); }
    },
    {
      id: 'p3-ai-metrics', batch: 'batch-3', title: 'Sınıflandırma Doğruluk ve Hassasiyet (Precision) Hesabı', cat: 'Yapay Zekâ', modId: 'ai', mode: 'python', color: '#8b5cf6',
      level: 'İleri', duration: '25 dk', prereq: 'Karışıklık Matrisi (TP, FP, TN, FN)',
      kazanim: 'MEB Yapay Zekâ Uygulamaları: Karışıklık matrisinden Accuracy ve Precision metriklerini hesaplar.',
      goal: 'Verilen TP, FP, TN, FN değerlerinden modelin Doğruluk (Accuracy %) ve Kesinlik (Precision %) skorlarını hesapla.',
      visualTarget: 'İlk satırda Accuracy (85), ikinci satırda Precision (80).',
      desc: 'tp = 40, fp = 10, tn = 45, fn = 5 için yüzde tam sayı Accuracy ((tp+tn)*100//toplam = 85) ve Precision (tp*100//(tp+fp) = 80) değerlerini yazdır.',
      theory: 'Dengesiz veri setlerinde yalnızca Accuracy yeterli değildir; yanlış pozitiflerin maliyetini ölçmek için Precision = TP / (TP + FP) birlikte incelenir.',
      tasks: [
        '1. Toplam örnek sayısını (tp + fp + tn + fn) hesapla.',
        '2. Yüzde tam sayı Accuracy değerini ((tp + tn) * 100 // toplam) bul.',
        '3. Yüzde tam sayı Precision değerini (tp * 100 // (tp + fp)) hesaplayıp ikisini sırayla yazdır.'
      ],
      hints: [
        'Accuracy tüm doğru tahminlerin (TP + TN) toplam örneğe oranıdır.',
        'Precision yalnızca pozitif tahminler (TP + FP) içindeki gerçek pozitif (TP) oranıdır.',
        'Yüzde tam sayı için * 100 // payda kullan.'
      ],
      hint: 'acc = (tp + tn) * 100 // (tp + fp + tn + fn) ve prec = tp * 100 // (tp + fp) hesaplayıp yazdır.',
      example: 'tp = 8\nfp = 2\nprint(tp * 100 // (tp + fp))',
      exampleResult: '80',
      starter: 'tp = 40\nfp = 10\ntn = 45\nfn = 5\n# 1) Accuracy (%) ve 2) Precision (%) hesapla\n',
      solution: 'tp = 40\nfp = 10\ntn = 45\nfn = 5\ntoplam = tp + fp + tn + fn\naccuracy = (tp + tn) * 100 // toplam\nprecision = tp * 100 // (tp + fp)\nprint(accuracy)\nprint(precision)',
      altSolution: 'tp = 40\nfp = 10\ntn = 45\nfn = 5\nprint(int((tp + tn) / (tp + fp + tn + fn) * 100))\nprint(int(tp / (tp + fp) * 100))',
      rubric: ['Toplam örnek sayısı doğru', 'Accuracy = 85 hesaplandı', 'Precision = 80 hesaplandı'],
      check(code, out) { return String(out || '').trim() === '85\n80' && /tp/.test(code) && /fp/.test(code); }
    },

    /* ===================== 9. C# FORMLAR (2 Çok Aşamalı Proje) ===================== */
    {
      id: 'p3-cs-consent', batch: 'batch-3', title: 'CheckBox Kurallı Kayıt Onay Formu', cat: 'C# Formlar', modId: 'forms', mode: 'forms', color: '#6d28d9',
      level: 'Orta', duration: '20 dk', prereq: 'C# CheckBox ve Üçlü Koşul (?:)',
      kazanim: 'MEB 10. Sınıf Nesne Tabanlı Programlama: CheckBox onay durumuna göre form davranışı geliştirir.',
      goal: 'CheckBox seçiliyse "Kayıt Onaylandı", değilse "Onay Gerekli" yazan etkileşimli Windows Forms ekranı kur.',
      visualTarget: 'Başlık, onay kutusu (checkBox1) ve tıklanınca onay durumunu yazan button1.',
      desc: 'checkBox1.Text = "Kuralları kabul ediyorum"; ve button1.Click içinde checkBox1.Checked ? "Kayıt Onaylandı" : "Onay Gerekli" atamasını yap.',
      theory: 'Onay kutuları (CheckBox) boolean Checked özelliği taşır; kullanıcı tıklamadan işlem başlatılmaması veri bütünlüğü için önemlidir.',
      tasks: [
        '1. label1.Text, checkBox1.Text ve button1.Text başlangıç metinlerini tanımla.',
        '2. button1.Click olay işleyicisini bağla.',
        '3. checkBox1.Checked ? "Kayıt Onaylandı" : "Onay Gerekli" ifadesiyle label1.Text’i güncelle.'
      ],
      hints: [
        'Onay kutusunun metni checkBox1.Text = "..."; ile belirlenir.',
        'Tıklama olayında üçlü operatör (koşul ? doğru : yanlış) kullan.',
        'Doğru metin "Kayıt Onaylandı", yanlış metin "Onay Gerekli" olmalıdır.'
      ],
      hint: 'checkBox1.Text ve button1.Click += () => { label1.Text = checkBox1.Checked ? "Kayıt Onaylandı" : "Onay Gerekli"; }; yaz.',
      example: 'label1.Text = "Durum";\ncheckBox1.Text = "Onay";\nbutton1.Text = "Kontrol";\nbutton1.Click += () => { label1.Text = checkBox1.Checked ? "Tamam" : "Bekliyor"; };',
      starter: 'label1.Text = "Kulüp Kaydı";\nbutton1.Text = "Kaydet";\n',
      solution: 'label1.Text = "Kulüp Kaydı";\ncheckBox1.Text = "Kuralları kabul ediyorum";\nbutton1.Text = "Kaydet";\nbutton1.Click += () => { label1.Text = checkBox1.Checked ? "Kayıt Onaylandı" : "Onay Gerekli"; };',
      altSolution: 'label1.Text = "Başvuru";\ncheckBox1.Text = "Onaylıyorum";\nbutton1.Text = "Gönder";\nbutton1.Click += () => { label1.Text = checkBox1.Checked ? "Kayıt Onaylandı" : "Onay Gerekli"; };',
      rubric: ['CheckBox metni tanımlı', 'Click olayında Checked kontrolü var', 'Onaylı sonuç "Kayıt Onaylandı"'],
      check(code, out) { return /checkBox1\.Text/.test(code) && /checkBox1\.Checked/.test(code) && String(out || '').trim() === 'Kayıt Onaylandı'; }
    },
    {
      id: 'p3-cs-mult', batch: 'batch-3', title: 'İki Sayılı Masaüstü Çarpım & Alan Hesaplayıcı', cat: 'C# Formlar', modId: 'forms', mode: 'forms', color: '#6d28d9',
      level: 'İleri', duration: '25 dk', prereq: 'C# TextBox, int.Parse ve Aritmetik Olaylar',
      kazanim: 'MEB Nesne Tabanlı Programlama: Çoklu metin kutusu girdisini sayıya çevirip hesaplama sonucu üretir.',
      goal: 'İki metin kutusundaki en ve boy değerlerini int.Parse ile okuyup çarpımını "Alan: " etiketiyle gösteren form yap.',
      visualTarget: '2 sayısal giriş + Hesapla düğmesi; varsayılan 12×18 için çıktı "Alan: 216".',
      desc: 'int.Parse(textBox1.Text) * int.Parse(textBox2.Text) ile label1.Text = "Alan: " + (...) sonucunu (Alan: 216) üret.',
      theory: 'Form uygulamalarında tip dönüşümü ve operatör önceliği için parantez içine alınmış aritmetik ifade kullanılır.',
      tasks: [
        '1. label1.Text ve button1.Text başlangıç metinlerini ayarla.',
        '2. button1.Click olayında iki TextBox değerini int.Parse() ile tam sayıya çevir.',
        '3. Çarpımı "Alan: " ön ekiyle label1.Text’e yaz.'
      ],
      hints: [
        'Aritmetik çarpımı metinle birleştirmeden önce parantez içine al.',
        'int.Parse(textBox1.Text) * int.Parse(textBox2.Text) kalıbını kullan.',
        'Beklenen test çıktısı (12 × 18): "Alan: 216".'
      ],
      hint: 'button1.Click += () => { label1.Text = "Alan: " + (int.Parse(textBox1.Text) * int.Parse(textBox2.Text)); }; yaz.',
      example: 'label1.Text = "Fark";\nbutton1.Text = "Hesapla";\nbutton1.Click += () => { label1.Text = "Fark: " + (int.Parse(textBox1.Text) - int.Parse(textBox2.Text)); };',
      starter: 'label1.Text = "Alan Hesaplayıcı";\nbutton1.Text = "Hesapla";\n',
      solution: 'label1.Text = "Alan Hesaplayıcı";\nbutton1.Text = "Hesapla";\nbutton1.Click += () => { label1.Text = "Alan: " + (int.Parse(textBox1.Text) * int.Parse(textBox2.Text)); };',
      altSolution: 'label1.Text = "Dikdörtgen";\nbutton1.Text = "Çarp";\nbutton1.Click += () => { label1.Text = "Alan: " + (int.Parse(textBox1.Text) * int.Parse(textBox2.Text)); };',
      rubric: ['int.Parse her iki kutuya uygulandı', 'Çarpma operatörü doğru', 'Çıktı "Alan: 216"'],
      check(code, out) { return /int\.Parse/.test(code) && String(out || '').trim() === 'Alan: 216'; }
    },

    /* ===================== 10. PHP (2 Çok Aşamalı Proje) ===================== */
    {
      id: 'p3-php-kdv', batch: 'batch-3', title: 'Kargo ve KDV Dahil Sepet Faturası (PHP)', cat: 'PHP', modId: 'php', mode: 'php', color: '#4f46e5',
      level: 'Orta', duration: '20 dk', prereq: 'PHP Değişkenler, Koşullar ve Aritmetik',
      kazanim: 'MEB Web Tabanlı Uygulama: Sunucu tarafı PHP ile koşullu ücret ve vergi hesabı yapar.',
      goal: 'Ara toplam 300 TL altıysa 40 TL kargo ekleyen, üstüyse ücretsiz kargo uygulayıp %20 KDV dahil faturayı yazdıran PHP kodu yaz.',
      visualTarget: '$tutar = 250 için kargo dahil (250*1.2 + 40 = 340) çıktı: 340.',
      desc: '$tutar = 250; için %20 KDV ekle, $tutar < 300 ise 40 TL kargo ekleyip toplamı (340) echo ile yazdır.',
      theory: 'E-ticaret arka uçlarında vergi ve kargo eşikleri ayrı değişkenlerle hesaplandığında kampanya kuralları kolayca güncellenir.',
      tasks: [
        '1. $tutar = 250; için $kdvli = $tutar * 1.20; hesabını yap.',
        '2. if ($tutar < 300) koşuluyla $kargo = 40; else $kargo = 0; belirle.',
        '3. $kdvli + $kargo toplamını (340) echo ile yazdır.'
      ],
      hints: [
        '%20 KDV eklemek için $tutar * 1.20 veya $tutar + $tutar * 0.20 kullanabilirsin.',
        'Kargo eşiği için if ($tutar < 300) bloğunu ekle.',
        'Son satırda echo ile toplamı (340) yazdır.'
      ],
      hint: '$kdvli = $tutar * 1.20; if ($tutar < 300) { $kargo = 40; } else { $kargo = 0; } echo $kdvli + $kargo;',
      example: '$a = 100;\nif ($a < 200) {\n  $a = $a + 20;\n}\necho $a;',
      exampleResult: '120',
      starter: '$tutar = 250;\n$kargo = 0;\n// 1) %20 KDV ekle 2) <300 ise 40 TL kargo ekle 3) Yazdır\n',
      solution: '$tutar = 250;\n$kdvli = $tutar * 1.20;\nif ($tutar < 300) {\n  $kargo = 40;\n} else {\n  $kargo = 0;\n}\necho $kdvli + $kargo;',
      altSolution: '$tutar = 250;\n$sonuc = $tutar + ($tutar * 20 / 100);\nif ($tutar < 300) {\n  $sonuc = $sonuc + 40;\n}\necho $sonuc;',
      rubric: ['KDV hesabı doğru', 'Koşullu kargo eşiği (<300) uygulandı', 'Sonuç 340 olarak yazdırıldı'],
      check(code, out) { return /if\s*\(/.test(code) && parseFloat(String(out || '').trim()) === 340; }
    },
    {
      id: 'p3-php-even', batch: 'batch-3', title: 'PHP Çift Sayı Toplamı ve Sayaç Raporu', cat: 'PHP', modId: 'php', mode: 'php', color: '#4f46e5',
      level: 'İleri', duration: '25 dk', prereq: 'PHP for Döngüsü, if Koşulu ve Mod (%)',
      kazanim: 'MEB Web Programcılığı: Döngü içinde koşullu biriktirme yaparak çok satırlı sunucu çıktısı üretir.',
      goal: '1’den 10’a kadar çift sayıların hem adedini (5) hem toplamını (30) tek bir PHP döngüsünde hesapla.',
      visualTarget: 'İlk satır: 5, İkinci satır: 30.',
      desc: 'for ($i = 1; $i <= 10; $i++) içinde $i % 2 == 0 olanların adedini (5) ve toplamını (30) iki satırda echo ile yazdır.',
      theory: 'Döngü içinde hem sayaç hem toplam tutmak, tek geçişte (O(n)) birden fazla özet metrik üretir.',
      tasks: [
        '1. $adet = 0; ve $toplam = 0; başlangıç değişkenlerini tanımla.',
        '2. for ($i = 1; $i <= 10; $i++) içinde if ($i % 2 == 0) kontrolü ekle.',
        '3. Döngü sonunda sırayla $adet (5) ve $toplam (30) değerlerini echo ile yazdır.'
      ],
      hints: [
        'Çift sayı kontrolü için $i % 2 == 0 koşulunu kullan.',
        'Koşul sağlandığında hem $adet = $adet + 1; hem $toplam = $toplam + $i; yap.',
        'İki ayrı echo satırıyla 5 ve 30 yazdır.'
      ],
      hint: 'for ($i = 1; $i <= 10; $i++) içinde if ($i % 2 == 0) ile say ve topla; echo $adet; echo $toplam;',
      example: '$s = 0;\nfor ($i = 1; $i <= 4; $i++) {\n  if ($i % 2 == 0) {\n    $s = $s + 1;\n  }\n}\necho $s;',
      exampleResult: '2',
      starter: '$adet = 0;\n$toplam = 0;\n// 1..10 arası çiftleri say ve topla\n',
      solution: '$adet = 0;\n$toplam = 0;\nfor ($i = 1; $i <= 10; $i++) {\n  if ($i % 2 == 0) {\n    $adet = $adet + 1;\n    $toplam = $toplam + $i;\n  }\n}\necho $adet;\necho $toplam;',
      altSolution: '$a = 0;\n$t = 0;\nfor ($i = 1; $i <= 10; $i++) {\n  if ($i % 2 == 0) {\n    $a = $a + 1;\n    $t = $t + $i;\n  }\n}\necho $a;\necho $t;',
      rubric: ['for döngüsü 1–10 aralığını kapsar', 'Mod (%) ile çift filtresi kuruldu', 'Çıktı 5 ve 30'],
      check(code, out) { return /for\s*\(/.test(code) && /%\s*2/.test(code) && String(out || '').trim() === '5\n30'; }
    },

    /* ===================== 11. JAVA (2 Çok Aşamalı Proje) ===================== */
    {
      id: 'p3-java-bmi', batch: 'batch-3', title: 'Java Performans Puanı ve Seviye Sınıflandırıcı', cat: 'Java', modId: 'java', mode: 'java', color: '#ea580c',
      level: 'Orta', duration: '20 dk', prereq: 'Java Değişkenler ve Çoklu if/else',
      kazanim: 'MEB Nesne Tabanlı Programlama: Ağırlıklı ortalama hesaplayıp başarı kademesi belirler.',
      goal: 'Vize (%40) ve final (%60) notlarından ağırlıklı ortalama hesapla ve >= 85 ise "Pekiyi", değilse "Gecti" yazdır.',
      visualTarget: 'İlk satırda ortalama (86), ikinci satırda "Pekiyi".',
      desc: 'int vize = 80; int fin = 90; için ort = (vize * 40 + fin * 60) / 100 (86) değerini ve >= 85 durumunu ("Pekiyi") yazdır.',
      theory: 'Tam sayı aritmetiğinde bölmeden önce çarpmak ((vize*40 + fin*60)/100) hassasiyet kaybını önler.',
      tasks: [
        '1. vize = 80 ve fin = 90 değişkenlerinden ağırlıklı ortalamayı hesapla.',
        '2. Ortalamayı ilk satırda System.out.println() ile yazdır.',
        '3. if (ort >= 85) koşuluyla "Pekiyi" veya "Gecti" çıktısını yazdır.'
      ],
      hints: [
        'Ağırlıklı ortalama: (vize * 40 + fin * 60) / 100.',
        'İlk olarak ortalama sayısını, ikinci olarak koşul sonucunu yazdır.',
        '86 >= 85 olduğu için ikinci satır "Pekiyi" olmalıdır.'
      ],
      hint: 'int ort = (vize * 40 + fin * 60) / 100; System.out.println(ort); ardından if (ort >= 85) ...',
      example: 'int n = 90;\nif (n >= 85) {\n  System.out.println("Pekiyi");\n}',
      exampleResult: 'Pekiyi',
      starter: 'int vize = 80;\nint fin = 90;\n// 1) Ağırlıklı ortalamayı hesapla ve yazdır\n// 2) >= 85 ise Pekiyi yazdır\n',
      solution: 'int vize = 80;\nint fin = 90;\nint ort = (vize * 40 + fin * 60) / 100;\nSystem.out.println(ort);\nif (ort >= 85) {\n  System.out.println("Pekiyi");\n} else {\n  System.out.println("Gecti");\n}',
      altSolution: 'int vize = 80;\nint fin = 90;\nint ort = vize * 4 / 10 + fin * 6 / 10;\nSystem.out.println(ort);\nif (ort >= 85) {\n  System.out.println("Pekiyi");\n}',
      rubric: ['Ağırlıklı ortalama doğru (86)', 'Koşul >= 85 doğru', 'Çıktı 86 ve Pekiyi'],
      check(code, out) { return /if\s*\(/.test(code) && String(out || '').trim() === '86\nPekiyi'; }
    },
    {
      id: 'p3-java-mult3', batch: 'batch-3', title: 'Java 3’ün Katları Toplamı ve Sayacı', cat: 'Java', modId: 'java', mode: 'java', color: '#ea580c',
      level: 'İleri', duration: '25 dk', prereq: 'Java for Döngüsü, Mod (%) ve Sayaç',
      kazanim: 'MEB Nesne Tabanlı Programlama: Belirli bölünebilme kuralına uyan elemanları döngüyle analiz eder.',
      goal: '1’den 15’e kadar 3’e tam bölünen sayıların adedini (5) ve toplamını (45) Java döngüsüyle hesapla.',
      visualTarget: 'İlk satır: 5, İkinci satır: 45.',
      desc: 'for (int i = 1; i <= 15; i++) içinde i % 3 == 0 olanların sayısını (5) ve toplamını (45) yazdır.',
      theory: 'Bölünebilme filtreleri (i % k == 0) periyodik zamanlama, gruplama ve kriptografi algoritmalarının temelidir.',
      tasks: [
        '1. int adet = 0; ve int toplam = 0; değişkenlerini tanımla.',
        '2. 1–15 döngüsünde i % 3 == 0 koşulunu kontrol edip ikisini güncelle.',
        '3. Döngü bitiminde adet (5) ve toplam (45) değerlerini sırayla yazdır.'
      ],
      hints: [
        '3’e tam bölünme koşulu: i % 3 == 0.',
        '3 + 6 + 9 + 12 + 15 = 45 ve toplam 5 sayı vardır.',
        'İki ayrı System.out.println() ile sonuçları yazdır.'
      ],
      hint: 'for (int i = 1; i <= 15; i++) içinde if (i % 3 == 0) ile adet ve toplamı güncelle.',
      example: 'int t = 0;\nfor (int i = 1; i <= 6; i++) {\n  if (i % 3 == 0) {\n    t = t + i;\n  }\n}\nSystem.out.println(t);',
      exampleResult: '9',
      starter: 'int adet = 0;\nint toplam = 0;\n// 1..15 arası 3’ün katlarını say ve topla\n',
      solution: 'int adet = 0;\nint toplam = 0;\nfor (int i = 1; i <= 15; i++) {\n  if (i % 3 == 0) {\n    adet = adet + 1;\n    toplam = toplam + i;\n  }\n}\nSystem.out.println(adet);\nSystem.out.println(toplam);',
      altSolution: 'int s = 0;\nint top = 0;\nfor (int i = 1; i <= 15; i++) {\n  if (i % 3 == 0) {\n    s = s + 1;\n    top = top + i;\n  }\n}\nSystem.out.println(s);\nSystem.out.println(top);',
      rubric: ['for döngüsü 1–15 aralığında', 'i % 3 == 0 filtresi doğru', 'Çıktı 5 ve 45'],
      check(code, out) { return /for\s*\(/.test(code) && /%\s*3/.test(code) && String(out || '').trim() === '5\n45'; }
    },

    /* ===================== 12. KOTLIN (2 Çok Aşamalı Proje) ===================== */
    {
      id: 'p3-kt-discount', batch: 'batch-3', title: 'Kotlin Kampanya Fiyat Fonksiyonu', cat: 'Kotlin', modId: 'kotlin', mode: 'kotlin', color: '#9333ea',
      level: 'Orta', duration: '20 dk', prereq: 'Kotlin fun Fonksiyonlar ve Koşullar',
      kazanim: 'MEB Mobil Uygulama Geliştirme: Koşullu iş kuralı barındıran Kotlin fonksiyonu yazar.',
      goal: 'Fiyat 100 ve üzeriyse 20 TL indirim uygulayan indirimliFiyat(fiyat) Kotlin fonksiyonunu yaz ve iki örnekte test et.',
      visualTarget: 'İlk satır: 130 (150 için), İkinci satır: 80 (80 için).',
      desc: 'fun indirimliFiyat(fiyat: Int): Int fonksiyonunu yazıp 150 (130) ve 80 (80) için sonuçları println() ile yazdır.',
      theory: 'İş kurallarını fonksiyonlara kapsüllemek, Android uygulamalarında sepet ve ödeme ekranlarının hatasız test edilmesini sağlar.',
      tasks: [
        '1. fun indirimliFiyat(fiyat: Int): Int fonksiyonunu tanımla.',
        '2. if (fiyat >= 100) ise fiyat - 20, değilse fiyat döndür.',
        '3. Fonksiyonu 150 ve 80 ile çağırıp iki satırda yazdır.'
      ],
      hints: [
        'Fonksiyon içinde if (fiyat >= 100) { return fiyat - 20 } else { return fiyat } kullan.',
        'Hem indirim uygulanan (150 -> 130) hem uygulanmayan (80 -> 80) durumu test et.',
        'İki ayrı println(...) satırı ekle.'
      ],
      hint: 'fun indirimliFiyat(fiyat: Int): Int içine if/else yaz ve 150 ile 80 için çağır.',
      example: 'fun artir(x: Int): Int {\n  return x + 5\n}\nprintln(artir(10))',
      exampleResult: '15',
      starter: 'fun indirimliFiyat(fiyat: Int): Int {\n  // >= 100 ise 20 düş, değilse aynen döndür\n}\nprintln(indirimliFiyat(150))\nprintln(indirimliFiyat(80))',
      solution: 'fun indirimliFiyat(fiyat: Int): Int {\n  if (fiyat >= 100) {\n    return fiyat - 20\n  } else {\n    return fiyat\n  }\n}\nprintln(indirimliFiyat(150))\nprintln(indirimliFiyat(80))',
      altSolution: 'fun indirimliFiyat(fiyat: Int): Int {\n  if (fiyat >= 100) {\n    return fiyat - 20\n  }\n  return fiyat\n}\nprintln(indirimliFiyat(150))\nprintln(indirimliFiyat(80))',
      rubric: ['fun indirimliFiyat tanımlı', 'Eşik >= 100 doğru', 'Çıktı 130 ve 80'],
      check(code, out) { return /fun\s+indirimliFiyat/.test(code) && String(out || '').trim() === '130\n80'; }
    },
    {
      id: 'p3-kt-squares', batch: 'batch-3', title: 'Kotlin Kareler Toplamı ve Fonksiyon Birleşimi', cat: 'Kotlin', modId: 'kotlin', mode: 'kotlin', color: '#9333ea',
      level: 'İleri', duration: '25 dk', prereq: 'Kotlin fun ve for (i in 1..N)',
      kazanim: 'MEB Mobil Uygulama Geliştirme: Yardımcı fonksiyonu aralık döngüsü içinde çağırarak birikimli hesap yapar.',
      goal: 'kare(n) yardımcı fonksiyonunu yaz ve 1..5 aralığındaki sayıların kareleri toplamını (55) hesapla.',
      visualTarget: 'Çıktı: "Toplam: 55" (1²+2²+3²+4²+5² = 55).',
      desc: 'fun kare(n: Int): Int fonksiyonunu yaz, for (i in 1..5) ile kareleri topla ve "Toplam: 55" yazdır.',
      theory: 'Küçük yardımcı fonksiyonları döngülerle birleştirmek okunabilir ve bakımı kolay Kotlin kodu üretir.',
      tasks: [
        '1. fun kare(n: Int): Int { return n * n } fonksiyonunu tanımla.',
        '2. var toplam = 0 ve for (i in 1..5) döngüsünde toplam = toplam + kare(i) yap.',
        '3. Metin şablonuyla println("Toplam: $toplam") yazdır.'
      ],
      hints: [
        '1+4+9+16+25 = 55 sonucunu elde etmelisin.',
        'Döngü içinde kare(i) fonksiyonunu çağır.',
        'Kotlin metin şablonu: println("Toplam: $toplam").'
      ],
      hint: 'fun kare(n: Int) + for (i in 1..5) + println("Toplam: $toplam") yaz.',
      example: 'fun iki(x: Int): Int {\n  return x * 2\n}\nprintln("Sonuc: ${iki(4)}")',
      exampleResult: 'Sonuc: 8',
      starter: 'fun kare(n: Int): Int {\n  return 0\n}\nvar toplam = 0\n// 1..5 karelerini topla ve "Toplam: $toplam" yazdır\n',
      solution: 'fun kare(n: Int): Int {\n  return n * n\n}\nvar toplam = 0\nfor (i in 1..5) {\n  toplam = toplam + kare(i)\n}\nprintln("Toplam: $toplam")',
      altSolution: 'fun kare(n: Int): Int {\n  return n * n\n}\nvar s = 0\nfor (k in 1..5) {\n  s = s + kare(k)\n}\nprintln("Toplam: $s")',
      rubric: ['fun kare doğru çalışır', '1..5 aralığı döngüyle gezildi', 'Çıktı "Toplam: 55"'],
      check(code, out) { return /fun\s+kare/.test(code) && /1\s*\.\.\s*5/.test(code) && String(out || '').trim() === 'Toplam: 55'; }
    },

    /* ===================== 13. MOBİL UYGULAMALAR (2 Çok Aşamalı Proje) ===================== */
    {
      id: 'p3-mob-profile', batch: 'batch-3', title: 'Mobil Öğrenci Profil ve İstatistik Ekranı', cat: 'Mobil Uygulamalar', modId: 'mobile', mode: 'html', color: '#059669',
      level: 'Orta', duration: '25 dk', prereq: 'Mobil Kart Yerleşimi ve Grid',
      kazanim: 'MEB 11. Sınıf Mobil Uygulamalar: Dar ekrana uyumlu profil başlığı, 3 metrik kartı ve eylem düğmesi tasarlar.',
      goal: 'Telefon ekranı için avatar/başlık, 3 istatistik kutusu (XP, Ders, Rozet) ve profil düzenle düğmesi tasarla.',
      visualTarget: 'Üstte <h2> öğrenci adı, ortada display:grid/flex 3 metrik kutusu, altta tam genişlikli <button>.',
      desc: 'Başlık (<h2>), en az 3 istatistik bloğu içeren flex/grid satırı ve bir eylem <button> içeren mobil profil ekranı oluştur.',
      theory: 'Mobil profil ekranlarında kullanıcı özeti üstte, temel sayısal metrikler tek bakışta okunabilir 3’lü ızgarada sunulur.',
      tasks: [
        '1. Profil başlığı (<h2>) ve sınıf/alan alt metni (<p>) ekle.',
        '2. display: grid veya flex kullanan kapsayıcı içinde en az 3 istatistik kutusu oluştur.',
        '3. Altta dokunmaya uygun tam genişlikli bir <button> ekle.'
      ],
      hints: [
        '3 istatistik kutusunu display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; ile dizebilirsin.',
        'Her kutuda bir sayı (<strong>) ve küçük açıklama etiketi olsun.',
        'En altta width: 100% düğme ekle.'
      ],
      hint: '<h2>, grid/flex içinde 3 istatistik <div> ve <button> içeren mobil ekran tasarla.',
      example: '<section><h2>Ada</h2><div style="display:grid;grid-template-columns:repeat(3,1fr)"><div><b>120</b></div><div><b>8</b></div><div><b>3</b></div></div><button>Düzenle</button></section>',
      starter: '<section style="padding:14px">\n  <h2>Öğrenci</h2>\n</section>',
      solution: '<section style="padding:16px;font-family:system-ui;background:#f8fafc;border-radius:16px">\n  <h2>Ada Yılmaz</h2>\n  <p>10-A Bilişim Teknolojileri</p>\n  <div class="stats" style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0">\n    <div class="stat"><strong>450</strong><span>XP</span></div>\n    <div class="stat"><strong>18</strong><span>Ders</span></div>\n    <div class="stat"><strong>5</strong><span>Rozet</span></div>\n  </div>\n  <button type="button" style="width:100%;padding:12px;border:0;border-radius:10px;background:#059669;color:#fff;font-weight:700">Profili Düzenle</button>\n</section>',
      altSolution: '<main style="padding:12px"><h2>Kerem</h2><p>Lise</p><div style="display:flex;gap:8px"><article><b>200</b></article><article><b>9</b></article><article><b>2</b></article></div><button>Ayarlar</button></main>',
      rubric: ['Başlık ve alt bilgi mevcut', 'Grid/flex içinde en az 3 istatistik kutusu', 'Eylem düğmesi eklendi'],
      check(code) { const d = new DOMParser().parseFromString(code, 'text/html'); return !!(d.querySelector('h2') && /display\s*:\s*(grid|flex)/i.test(code) && d.querySelectorAll('strong, b').length >= 3 && d.querySelector('button')); }
    },
    {
      id: 'p3-mob-todo', batch: 'batch-3', title: 'Mobil Etkileşimli Ödev Listesi Ekranı', cat: 'Mobil Uygulamalar', modId: 'mobile', mode: 'html', color: '#059669',
      level: 'İleri', duration: '25 dk', prereq: 'Mobil Form Elemanları ve Liste Erişilebilirliği',
      kazanim: 'MEB Mobil Uygulamalar: Onay kutulu yapılacaklar listesi ve yeni görev ekleme arayüzü kurar.',
      goal: 'Yeni görev giriş kutusu, Ekle düğmesi ve en az 3 checkbox’lı ödev maddesi içeren mobil ekran oluştur.',
      visualTarget: 'Üstte <h2> başlık + input/button ekleme satırı, altta 3 adet <label><input type="checkbox">...</label> ödev satırı.',
      desc: 'Başlık (<h2>), metin girişi (<input type="text">), <button> ve en az 3 adet <input type="checkbox"> içeren mobil ödev listesi tasarla.',
      theory: 'Her checkbox’ı bir <label> içine almak mobilde dokunma alanını tüm satıra genişleterek kullanım kolaylığı sağlar.',
      tasks: [
        '1. Mobil başlık (<h2>) ve yeni görev eklemek için <input type="text"> + <button> satırı ekle.',
        '2. En az 3 görev maddesi için <label> içinde <input type="checkbox"> oluştur.',
        '3. Maddeleri dikey boşluklu (gap) düzenli bir liste içine yerleştir.'
      ],
      hints: [
        'Ekleme satırı için display: flex; gap: 8px; içinde input ve button kullan.',
        'Her yapılacak iş için <label><input type="checkbox"> Görev metni</label> yapısını kur.',
        'En az 3 farklı ödev maddesi eklemeyi unutma.'
      ],
      hint: '<h2>, <input type="text">, <button> ve en az 3 <input type="checkbox"> içeren mobil ekran yaz.',
      example: '<h2>Ödevler</h2><div><input type="text"><button>Ekle</button></div><label><input type="checkbox">HTML</label>',
      starter: '<main style="padding:14px">\n  <h2>Ödev Listem</h2>\n</main>',
      solution: '<main style="padding:16px;font-family:system-ui;display:grid;gap:12px">\n  <h2>Ödev Listem</h2>\n  <div style="display:flex;gap:8px">\n    <input type="text" placeholder="Yeni görev..." style="flex:1;padding:10px">\n    <button type="button" style="padding:10px 14px;background:#059669;color:#fff;border:0;border-radius:8px">Ekle</button>\n  </div>\n  <div style="display:grid;gap:8px">\n    <label><input type="checkbox" checked> Python döngü alıştırması</label>\n    <label><input type="checkbox"> Circuit Lab LED devresi</label>\n    <label><input type="checkbox"> SQL GROUP BY sorgusu</label>\n  </div>\n</main>',
      altSolution: '<section><h2>Görevler</h2><input type="text"><button>＋</button><ul><li><label><input type="checkbox">A</label></li><li><label><input type="checkbox">B</label></li><li><label><input type="checkbox">C</label></li></ul></section>',
      rubric: ['Yeni görev girişi ve düğmesi mevcut', 'En az 3 checkbox maddesi var', 'Checkbox’lar erişilebilir label içinde'],
      check(code) { const d = new DOMParser().parseFromString(code, 'text/html'); return !!(d.querySelector('h2') && d.querySelector('input[type="text"]') && d.querySelector('button') && d.querySelectorAll('label input[type="checkbox"]').length >= 3); }
    },

    /* ===================== 14. TEKNİK RESİM (2 Çok Aşamalı Proje) ===================== */
    {
      id: 'p3-draw-sensor', batch: 'batch-3', title: 'HC-SR04 Ultrasonik Sensör Ön Paneli', cat: 'Teknik Resim', modId: 'drawing', mode: 'drawing', color: '#0284c7',
      level: 'Orta', duration: '20 dk', prereq: 'Teknik Resim Ölçülendirme ve Çap Toleransı',
      kazanim: 'MEB Teknik Resim: Standart sensör gövdesine uygun montaj paneli ve delik çapı hesaplar.',
      goal: 'Sensör gövdesine uygun 110×55 mm panel üzerinde Ø16 mm transdüser açıklığını ölçülendir.',
      visualTarget: '110 mm genişlik, 55 mm yükseklik, merkezde Ø16 mm eksenli delik.',
      desc: 'genislik=110, yukseklik=55 ve delik=16 parametreleriyle sensör ön panelini çiz.',
      theory: 'Ultrasonik modül transdüserleri ~16 mm çapındadır; ön panel deliğinin kısa kenara göre yeterli et kalınlığı bırakması gerekir.',
      tasks: [
        '1. Panel dış genişliğini 110 mm olarak ayarla.',
        '2. Panel yüksekliğini 55 mm olarak belirle.',
        '3. Merkez sensör açıklığını Ø16 mm (delik=16) yapıp teknik çizimi doğrula.'
      ],
      hints: [
        'Parametreler genislik, yukseklik ve delik adlarıyla alt alta yazılır.',
        'Delik çapı kısa kenardan (55 mm) küçük olmalıdır; hedef çap 16 mm’dir.',
        'genislik=110, yukseklik=55, delik=16 değerlerini gir.'
      ],
      hint: 'genislik=110, yukseklik=55 ve delik=16 yaz.',
      example: 'genislik=100\nyukseklik=50\ndelik=16',
      starter: 'genislik=70\nyukseklik=40\ndelik=8',
      solution: 'genislik=110\nyukseklik=55\ndelik=16',
      altSolution: '# HC-SR04 Panel\ngenislik=110\nyukseklik=55\ndelik=16',
      rubric: ['Dış ölçü 110×55 mm', 'Sensör açıklığı Ø16 mm', 'Eksen çizgili teknik çizim üretildi'],
      check(code, out) { return String(out || '').trim() === '110×55;16'; }
    },
    {
      id: 'p3-draw-bearing', batch: 'batch-3', title: 'Rulman Yatak Gövdesi Teknik Çizimi', cat: 'Teknik Resim', modId: 'drawing', mode: 'drawing', color: '#0284c7',
      level: 'İleri', duration: '20 dk', prereq: 'Makine Elemanları Ölçülendirme',
      kazanim: 'MEB Teknik Resim: 608 rulman dış çapına uygun yatak bloğunu milimetrik ölçülendirir.',
      goal: '608 tipi (Ø22 mm) rulman için 75×75 mm kare yatak bloğu ve Ø22 mm merkez yuvası çiz.',
      visualTarget: '75×75 mm simetrik kare blok, merkezde Ø22 mm rulman deliği.',
      desc: 'genislik=75, yukseklik=75 ve delik=22 parametreleriyle 608 rulman yatak gövdesini oluştur.',
      theory: 'Standart 608 rulmanların dış çapı 22 mm’dir; simetrik kare yatak gövdesi yükü dört yönde dengeli dağıtır.',
      tasks: [
        '1. Yatak bloğu için eşit kare ölçüler (75×75 mm) tanımla.',
        '2. 608 rulman dış çapı olan Ø22 mm merkez deliğini (delik=22) ekle.',
        '3. Çizim önizlemesinde et kalınlığının dengeli olduğunu kontrol et.'
      ],
      hints: [
        'Kare gövde için genislik ve yukseklik eşit (75) olmalıdır.',
        '608 rulman dış çapı 22 mm’dir (delik=22).',
        'Çıktı 75×75;22 olmalıdır.'
      ],
      hint: 'genislik=75, yukseklik=75 ve delik=22 yaz.',
      example: 'genislik=60\nyukseklik=60\ndelik=20',
      starter: 'genislik=50\nyukseklik=50\ndelik=10',
      solution: 'genislik=75\nyukseklik=75\ndelik=22',
      altSolution: '// 608 Rulman Yatagi\ngenislik=75\nyukseklik=75\ndelik=22',
      rubric: ['75×75 mm simetrik gövde', 'Ø22 mm standart 608 yuvası', 'Teknik çizim doğrulandı'],
      check(code, out) { return String(out || '').trim() === '75×75;22'; }
    },

    /* ===================== 15. FUSION 360 (2 Çok Aşamalı Proje) ===================== */
    {
      id: 'p3-fus-espbox', batch: 'batch-3', title: 'ESP32 DevKit Koruyucu 3B Muhafaza', cat: 'Fusion 360', modId: 'fusion', mode: 'fusion', color: '#ea580c',
      level: 'Orta', duration: '20 dk', prereq: 'Fusion 360 Katı Modelleme ve Tolerans',
      kazanim: 'MEB 3B Tasarım: Elektronik kart ölçülerine montaj payı ekleyerek 3B kutu hacmi hesaplar.',
      goal: '55×28 mm ESP32 kartı için her kenardan toleranslı 62×36×24 mm 3B muhafaza bloğunu modelle.',
      visualTarget: '62 × 36 × 24 mm izometrik katı model, Hacim: 53.568 mm³.',
      desc: 'genislik=62, derinlik=36 ve yukseklik=24 parametreleriyle ESP32 muhafazasını oluştur.',
      theory: 'FDM 3B yazıcılar için elektronik muhafaza tasarlarken kart ölçüsüne duvar kalınlığı (2×2 mm) + boşluk payı (3 mm) eklenir.',
      tasks: [
        '1. Kart uzunluğu (55 mm) + pay ile genislik=62 mm belirle.',
        '2. Kart eni (28 mm) + pay ile derinlik=36 mm belirle.',
        '3. Pin yüksekliği için yukseklik=24 mm verip hacmi doğrula.'
      ],
      hints: [
        'Fusion 360 atölyesinde parametre adları genislik, derinlik ve yukseklik’tir.',
        'Hedef ölçüler sırasıyla 62, 36 ve 24 mm’dir.',
        'Çıktıda 62×36×24 doğrulanmalıdır.'
      ],
      hint: 'genislik=62, derinlik=36 ve yukseklik=24 yaz.',
      example: 'genislik=60\nderinlik=35\nyukseklik=20',
      starter: 'genislik=50\nderinlik=25\nyukseklik=15',
      solution: 'genislik=62\nderinlik=36\nyukseklik=24',
      altSolution: '// ESP32 Muhafaza\ngenislik=62\nderinlik=36\nyukseklik=24',
      rubric: ['Montaj paylı 62×36×24 mm ölçüler doğru', 'Hacim 53.568 mm³ hesaplandı', 'İzometrik model üretildi'],
      check(code, out) { return String(out || '').trim() === '62×36×24'; }
    },
    {
      id: 'p3-fus-stand', batch: 'batch-3', title: 'Akıllı Telefon Masaüstü Stand Bloğu', cat: 'Fusion 360', modId: 'fusion', mode: 'fusion', color: '#ea580c',
      level: 'İleri', duration: '25 dk', prereq: 'Ergonomik Ölçülendirme ve Kütle/Hacim Dengesi',
      kazanim: 'MEB 3B Modelleme: Devrilme dengesini koruyacak taban oranıyla ürün bloğu tasarlar.',
      goal: 'Telefonun devrilmemesi için geniş tabanlı 80×90×18 mm masaüstü stand tabanını modelle.',
      visualTarget: '80 × 90 × 18 mm dengeli taban bloğu, Hacim: 129.600 mm³.',
      desc: 'genislik=80, derinlik=90 ve yukseklik=18 parametreleriyle ergonomik telefon stand tabanını oluştur.',
      theory: 'Destek standlarında derinliğin genişlikten büyük olması ağırlık merkezini taban içinde tutarak devrilmeyi önler.',
      tasks: [
        '1. Telefon genişliğine uygun genislik=80 mm ayarla.',
        '2. Devrilme dengesi için derinlik=90 mm belirle.',
        '3. Kanal derinliği için yukseklik=18 mm vererek katı modeli üret.'
      ],
      hints: [
        'Derinlik (90 mm) genişlikten (80 mm) büyük seçilerek denge sağlanır.',
        'Yükseklik değerini 18 mm yap.',
        'genislik=80, derinlik=90, yukseklik=18 yaz.'
      ],
      hint: 'genislik=80, derinlik=90 ve yukseklik=18 yaz.',
      example: 'genislik=75\nderinlik=85\nyukseklik=16',
      starter: 'genislik=50\nderinlik=40\nyukseklik=10',
      solution: 'genislik=80\nderinlik=90\nyukseklik=18',
      altSolution: '# Telefon Standi\ngenislik=80\nderinlik=90\nyukseklik=18',
      rubric: ['80×90 mm dengeli taban oranı', '18 mm kanal yüksekliği', 'Hacim doğru hesaplandı'],
      check(code, out) { return String(out || '').trim() === '80×90×18'; }
    },

    /* ===================== 16. BLENDER (2 Çok Aşamalı Proje) ===================== */
    {
      id: 'p3-bl-bridge', batch: 'batch-3', title: '3B Oyun Köprüsü Modüler Bloğu', cat: 'Blender', modId: 'blender', mode: 'blender', color: '#f97316',
      level: 'Orta', duration: '20 dk', prereq: 'Blender X-Y-Z Oranları ve Materyal',
      kazanim: 'MEB 3B Oyun Tasarımı: Modüler sahne parçası için X-Y-Z eksen oranları ve materyal seçer.',
      goal: 'X ekseninde uzun, Y ekseninde dar, Z ekseninde ince bir 3B köprü bloğu (130×35×10, kirmizi) oluştur.',
      visualTarget: '130 × 35 × 10 birim yatay köprü, kırmızı materyal.',
      desc: 'x=130, y=35, z=10 ve renk=kirmizi parametreleriyle 3B köprü sahne bloğunu modelle.',
      theory: 'Modüler seviye tasarımında köprü ve koridor parçaları belirli ızgara katlarına göre ölçeklenerek uç uca eklenir.',
      tasks: [
        '1. Uzun açıklık için x=130 birim ayarla.',
        '2. Geçiş eni için y=35 ve tabliye kalınlığı için z=10 belirle.',
        '3. Vurgu materyali olarak renk=kirmizi seç.'
      ],
      hints: [
        'Blender atölyesi parametreleri x, y, z ve renk’tir.',
        'Renk değeri Türkçe karakter olmadan kirmizi yazılmalıdır.',
        'x=130, y=35, z=10, renk=kirmizi gir.'
      ],
      hint: 'x=130, y=35, z=10 ve renk=kirmizi yaz.',
      example: 'x=100\ny=30\nz=10\nrenk=turuncu',
      starter: 'x=40\ny=40\nz=40\nrenk=mavi',
      solution: 'x=130\ny=35\nz=10\nrenk=kirmizi',
      altSolution: '// Oyun Koprusu\nx=130\ny=35\nz=10\nrenk=kirmizi',
      rubric: ['130×35×10 köprü oranı doğru', 'Kırmızı materyal uygulandı', '3B izometrik sahne üretildi'],
      check(code, out) { return String(out || '').trim() === '130×35×10;kirmizi'; }
    },
    {
      id: 'p3-bl-portal', batch: 'batch-3', title: 'Bilim Kurgu Portal Monolit Bloğu', cat: 'Blender', modId: 'blender', mode: 'blender', color: '#f97316',
      level: 'İleri', duration: '20 dk', prereq: 'Blender Kompozisyon ve Renk Psikolojisi',
      kazanim: 'MEB 3B Görselleştirme: Sahne odak noktası (focal point) için yüksek kontrastlı 3B anıt oranlar.',
      goal: 'Bilim kurgu sahnesi için ince, yüksek mor monolit bloğu (45×15×115, mor) oluştur.',
      visualTarget: '45 × 15 × 115 birim dikey monolit, mor materyal.',
      desc: 'x=45, y=15, z=115 ve renk=mor parametreleriyle portal monolitini oluştur.',
      theory: 'Oyun ortamlarında ince-uzun dikey formlar ve mor/cyan renkler oyuncunun dikkatini hedef noktaya çeker.',
      tasks: [
        '1. Monolit genişliğini x=45 ve ince derinliğini y=15 ayarla.',
        '2. Görkemli dikey oran için z=115 belirle.',
        '3. Bilim kurgu tonu olarak renk=mor uygula.'
      ],
      hints: [
        'Derinlik (y=15) ince, yükseklik (z=115) belirgin şekilde uzun olmalıdır.',
        'Materyal rengi olarak mor seç.',
        'Beklenen çıktı 45×15×115;mor olmalıdır.'
      ],
      hint: 'x=45, y=15, z=115 ve renk=mor yaz.',
      example: 'x=40\ny=15\nz=100\nrenk=mor',
      starter: 'x=30\ny=30\nz=30\nrenk=yesil',
      solution: 'x=45\ny=15\nz=115\nrenk=mor',
      altSolution: '# Portal Monolit\nx=45\ny=15\nz=115\nrenk=mor',
      rubric: ['45×15×115 dikey monolit oranı doğru', 'Mor materyal seçili', '3B sahne doğrulandı'],
      check(code, out) { return String(out || '').trim() === '45×15×115;mor'; }
    },

    /* ===================== 17. PHOTOSHOP (2 Çok Aşamalı Proje) ===================== */
    {
      id: 'p3-ps-eco', batch: 'batch-3', title: 'Doğa ve Sürdürülebilirlik Kampanya Afişi', cat: 'Photoshop', modId: 'photoshop', mode: 'photoshop', color: '#2563eb',
      level: 'Orta', duration: '20 dk', prereq: 'Photoshop Renk Katmanı ve Kontrast',
      kazanim: 'MEB Grafik ve Animasyon: Tema mesajına uygun renk derecelendirme ve katman opaklığı ayarlar.',
      goal: 'Doğa temalı afişte ferah yeşil tonlama, dengeli parlaklık (%108) ve canlı kontrast (%118) uygula.',
      visualTarget: 'Opaklık %28, Parlaklık %108, Kontrast %118, Yeşil katman.',
      desc: 'opaklik=28, parlaklik=108, kontrast=118 ve renk=yesil parametreleriyle doğa afişini derecelendir.',
      theory: '%20–30 aralığındaki yeşil ton katmanı fotoğraf detaylarını boğmadan çevre ve doğa vurgusu oluşturur.',
      tasks: [
        '1. Katman opaklığını %28 (opaklik=28) olarak dengele.',
        '2. Parlaklığı %108 ve kontrastı %118 düzeyine getir.',
        '3. Tema rengi olarak renk=yesil seçip sonucu incele.'
      ],
      hints: [
        'Parametre adları opaklik, parlaklik, kontrast ve renk’tir.',
        'Renk değeri Türkçe karakter olmadan yesil yazılmalıdır.',
        '28, 108, 118 ve yesil değerlerini gir.'
      ],
      hint: 'opaklik=28, parlaklik=108, kontrast=118 ve renk=yesil yaz.',
      example: 'opaklik=25\nparlaklik=105\nkontrast=115\nrenk=yesil',
      starter: 'opaklik=60\nparlaklik=100\nkontrast=100\nrenk=mavi',
      solution: 'opaklik=28\nparlaklik=108\nkontrast=118\nrenk=yesil',
      altSolution: '// Doga Kampanyasi\nopaklik=28\nparlaklik=108\nkontrast=118\nrenk=yesil',
      rubric: ['Opaklık %28 dengeli', 'Parlaklık %108 & Kontrast %118', 'Yeşil katman uygulandı'],
      check(code, out) { return String(out || '').trim() === '28;108;118;yesil'; }
    },
    {
      id: 'p3-ps-drama', batch: 'batch-3', title: 'Yüksek Kontrastlı Sinema Afişi Derecelendirme', cat: 'Photoshop', modId: 'photoshop', mode: 'photoshop', color: '#2563eb',
      level: 'İleri', duration: '20 dk', prereq: 'Photoshop Dramatik Kontrast ve Tonlama',
      kazanim: 'MEB Grafik ve Animasyon: Düşük anahtarlı (low-key) dramatik afiş tonlaması uygular.',
      goal: 'Dramatik bilim kurgu/aksiyon afişi için düşük parlaklık (%82), yüksek kontrast (%140) ve kırmızı vurgu katmanı (%32) kur.',
      visualTarget: 'Opaklık %32, Parlaklık %82, Kontrast %140, Kırmızı katman.',
      desc: 'opaklik=32, parlaklik=82, kontrast=140 ve renk=kirmizi ayarlarıyla dramatik afiş filtresini oluştur.',
      theory: 'Low-key afiş tasarımında parlaklığın 100’ün altına çekilip kontrastın artırılması dramatik derinlik yaratır.',
      tasks: [
        '1. Dramatik gölge yoğunluğu için parlaklik=82 ayarla.',
        '2. Güçlü ışık-gölge ayrımı için kontrast=140 belirle.',
        '3. opaklik=32 ve renk=kirmizi ile vurgu tonlamasını tamamla.'
      ],
      hints: [
        'Low-key tonlamada parlaklık 100’ün altında (82), kontrast 100’ün üstünde (140) olur.',
        'Renk parametresi kirmizi olarak yazılır.',
        'opaklik=32, parlaklik=82, kontrast=140, renk=kirmizi gir.'
      ],
      hint: 'opaklik=32, parlaklik=82, kontrast=140 ve renk=kirmizi yaz.',
      example: 'opaklik=30\nparlaklik=85\nkontrast=135\nrenk=kirmizi',
      starter: 'opaklik=50\nparlaklik=120\nkontrast=90\nrenk=mor',
      solution: 'opaklik=32\nparlaklik=82\nkontrast=140\nrenk=kirmizi',
      altSolution: '# Sinema Afisi\nopaklik=32\nparlaklik=82\nkontrast=140\nrenk=kirmizi',
      rubric: ['Low-key parlaklık %82', 'Yüksek kontrast %140', 'Kırmızı %32 katman doğrulandı'],
      check(code, out) { return String(out || '').trim() === '32;82;140;kirmizi'; }
    }
  ];

  window.LITTLECODE_EXTRA_PROJECTS.push(...G3);
})();
