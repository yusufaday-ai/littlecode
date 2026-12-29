/* LittleCode v3.3 — Projeler Merkezi Grup 4: 17 Eğitim Alanı × 2 Çok Aşamalı Proje = +34 Proje (Toplam 123 / 170)
 * Durum: pending_teacher (Öğretmen onayı olmadan onaylı gösterilmez!)
 */
(function () {
  window.LITTLECODE_PROJECT_BATCHES = window.LITTLECODE_PROJECT_BATCHES || [];
  window.LITTLECODE_EXTRA_PROJECTS = window.LITTLECODE_EXTRA_PROJECTS || [];

  window.LITTLECODE_PROJECT_BATCHES.push({
    id: 'batch-4',
    name: 'Grup 4 — 17 Alan Çok Aşamalı Proje Paketi (v3.3: 123/170)',
    count: 34,
    status: 'pending_teacher',
    date: '2026-12-29',
    techAudit: '34/34 ana çözüm + 34/34 alternatif çözüm geçti · 34/34 başlangıç kodu sahte geçiş vermedi',
    eduAudit: '34/34 proje ≥3 aşamalı görev, MEB kazanım eşleşmesi, 3 kademeli ipucu ve rubrik kontrolünden geçti',
    domains: 'Tüm 17 eğitim alanı (alan başına +2 çok aşamalı proje · toplam 123/170)'
  });

  const G4 = [
    /* ===================== 1. HTML (2 Çok Aşamalı Proje) ===================== */
    {
      id: 'p4-html-timetable', batch: 'batch-4', title: 'Erişilebilir Haftalık Ders Programı Tablosu', cat: 'HTML', modId: 'html', mode: 'html', color: '#e34f26',
      level: 'Orta', duration: '25 dk', prereq: 'HTML5 Tablolar (caption, thead, tbody, scope)',
      kazanim: 'MEB Web Tabanlı Uygulama: Ekran okuyucu dostu semantik HTML5 veri tablosu oluşturur.',
      goal: '<caption> başlığı, <thead> sütun başlıkları (th) ve en az 3 ders satırı içeren erişilebilir bir ders programı tablosu kur.',
      visualTarget: '<table> içinde <caption>, <thead> (3+ <th>) ve <tbody> içinde 3+ ders satırı (<tr>).',
      desc: '<table> içinde <caption>, <thead> (en az 3 <th>) ve <tbody> içinde en az 3 <tr> ders satırı bulunan haftalık ders programı oluştur.',
      theory: 'Veri tablolarında <caption> tablonun amacını özetler, <thead> ve <th scope="col"> ise yardımcı teknolojilerin hücre-başlık eşleşmesini kurmasını sağlar.',
      tasks: [
        '1. <table> içine <caption> etiketiyle tablo başlığını ekle.',
        '2. <thead> içinde Gün, Saat ve Ders olmak üzere en az 3 <th> başlık hücresi tanımla.',
        '3. <tbody> içinde en az 3 ders satırı (<tr> ve <td> hücreleri) oluştur.'
      ],
      hints: [
        'Tabloyu <caption>, <thead> ve <tbody> bölümlerine ayır.',
        'Başlık satırında <th>, veri satırlarında <td> etiketlerini kullan.',
        'tbody içinde en az 3 ayrı <tr> satırı olduğundan emin ol.'
      ],
      hint: '<table><caption>...</caption><thead><tr><th>...</th></tr></thead><tbody>3 adet <tr>...</tr></tbody></table> kur.',
      example: '<table><caption>Program</caption><thead><tr><th>Gün</th><th>Saat</th><th>Ders</th></tr></thead><tbody><tr><td>Pzt</td><td>09:00</td><td>Python</td></tr></tbody></table>',
      starter: '<table>\n  <caption>Haftalık Ders Programı</caption>\n  <!-- thead ve tbody (en az 3 satır) ekle -->\n</table>',
      solution: '<table>\n  <caption>10-A Bilişim Ders Programı</caption>\n  <thead>\n    <tr><th scope="col">Gün</th><th scope="col">Saat</th><th scope="col">Ders</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>Pazartesi</td><td>09:00</td><td>Programlama Temelleri</td></tr>\n    <tr><td>Salı</td><td>10:30</td><td>Web Tasarımı</td></tr>\n    <tr><td>Çarşamba</td><td>13:30</td><td>Robotik ve Kodlama</td></tr>\n  </tbody>\n</table>',
      altSolution: '<main><table><caption>Dersler</caption><thead><tr><th>Gün</th><th>Ders</th><th>Lab</th></tr></thead><tbody><tr><td>Pzt</td><td>HTML</td><td>Lab 1</td></tr><tr><td>Sal</td><td>SQL</td><td>Lab 2</td></tr><tr><td>Çar</td><td>Python</td><td>Lab 1</td></tr></tbody></table></main>',
      rubric: ['<caption> başlığı mevcut', '<thead> içinde ≥3 <th> başlık var', '<tbody> içinde ≥3 veri satırı mevcut'],
      check(code) { const d = new DOMParser().parseFromString(code, 'text/html'); return !!(d.querySelector('table caption') && d.querySelectorAll('thead th').length >= 3 && d.querySelectorAll('tbody tr').length >= 3); }
    },
    {
      id: 'p4-html-feedback', batch: 'batch-4', title: 'Erişilebilir Öğrenci Geri Bildirim Formu', cat: 'HTML', modId: 'html', mode: 'html', color: '#e34f26',
      level: 'İleri', duration: '25 dk', prereq: 'HTML5 Form Doğrulama ve label/for Eşleşmesi',
      kazanim: 'MEB Web Tabanlı Uygulama: Erişilebilir etiketli, alan kümeli ve tarayıcı doğrulamalı form tasarlar.',
      goal: '<fieldset>, <legend>, <label>, <select>, <textarea> ve gönder düğmesiyle eksiksiz geri bildirim formu oluştur.',
      visualTarget: '<form> içinde <fieldset><legend>, en az 2 <label>, <select> (2+ <option>), <textarea required> ve <button type="submit">.',
      desc: '<form> içine <fieldset>, <legend>, en az 2 <label>, <select> (≥2 option), <textarea> ve <button type="submit"> ekleyerek ders değerlendirme formu tasarla.',
      theory: 'Form alanlarını <fieldset> ile gruplamak ve <label> ile bağlamak klavye ve ekran okuyucu kullanıcıları için zorunlu erişilebilirlik standardıdır.',
      tasks: [
        '1. <form> içinde <fieldset> ve <legend> ile form bölüm başlığını oluştur.',
        '2. Ders seçimi için <select> (en az 2 <option>) ve yorum için <textarea> ekle; her ikisine <label> bağla.',
        '3. Form sonuna <button type="submit"> gönder düğmesi yerleştir.'
      ],
      hints: [
        'Alanları <form><fieldset><legend>...</legend>...</fieldset></form> içine yerleştir.',
        '<select> içinde en az 2 adet <option> ve bir <textarea> bulunsun.',
        'Gönder düğmesini <button type="submit"> olarak tanımla.'
      ],
      hint: '<form><fieldset><legend>, 2 <label>, <select>(2 option), <textarea> ve <button type="submit"> ekle.',
      example: '<form><fieldset><legend>Anket</legend><label>Ders<select><option>HTML</option><option>Python</option></select></label><label>Not<textarea></textarea></label><button type="submit">Gönder</button></fieldset></form>',
      starter: '<form>\n  <fieldset>\n    <legend>Ders Geri Bildirimi</legend>\n    <!-- label, select, textarea ve submit button ekle -->\n  </fieldset>\n</form>',
      solution: '<form>\n  <fieldset>\n    <legend>Atölye Değerlendirme Formu</legend>\n    <label for="ders">Atölye Seçimi</label>\n    <select id="ders" required>\n      <option value="python">Python Atölyesi</option>\n      <option value="web">Web Tasarımı</option>\n      <option value="iot">Circuit Lab</option>\n    </select>\n    <label for="yorum">Görüşün</label>\n    <textarea id="yorum" rows="3" required></textarea>\n    <button type="submit">Geri Bildirimi Gönder</button>\n  </fieldset>\n</form>',
      altSolution: '<form><fieldset><legend>Anket</legend><label>Ders <select><option>SQL</option><option>JS</option></select></label><label>Mesaj <textarea></textarea></label><button type="submit">Kaydet</button></fieldset></form>',
      rubric: ['<fieldset> ve <legend> kullanıldı', 'En az 2 <label>, <select> ve <textarea> mevcut', '<button type="submit"> tanımlı'],
      check(code) { const d = new DOMParser().parseFromString(code, 'text/html'); return !!(d.querySelector('form fieldset legend') && d.querySelectorAll('label').length >= 2 && d.querySelectorAll('select option').length >= 2 && d.querySelector('textarea') && d.querySelector('button[type="submit"]')); }
    },

    /* ===================== 2. CSS (2 Çok Aşamalı Proje) ===================== */
    {
      id: 'p4-css-navbar', batch: 'batch-4', title: 'Yapışkan (Sticky) Üst Gezinme Çubuğu Stili', cat: 'CSS', modId: 'css', mode: 'css', color: '#264de4',
      level: 'Orta', duration: '25 dk', prereq: 'CSS Flexbox, position: sticky ve gap',
      kazanim: 'MEB Web Tasarım: Flexbox ve sticky konumlandırmayla sabit üst gezinme çubuğu stillendirir.',
      goal: 'Sayfa kaydırılsa da üstte kalan, esnek aralıklı ve yuvarlatılmış bağlantılı modern bir .navbar CSS kuralı yaz.',
      visualTarget: '.navbar üzerinde position: sticky; top: 0; display: flex; justify-content: space-between; ve .navbar a:hover stili.',
      desc: '.navbar için position: sticky, top: 0, display: flex, justify-content: space-between ve .navbar a:hover kuralı tanımla.',
      theory: 'position: sticky; top: 0 kuralı normal akışı bozmadan gezinme çubuğunu ekranın üst kenarına sabitler; Flexbox ise logo ile menüyü hizalar.',
      tasks: [
        '1. .navbar seçicisine position: sticky; top: 0; z-index: 20; ekle.',
        '2. display: flex; align-items: center; justify-content: space-between; ile hizalama kur.',
        '3. .navbar a:hover için belirgin arka plan veya renk geçişi tanımla.'
      ],
      hints: [
        'Üstte sabitlemek için position: sticky ve top: 0 birlikte yazılır.',
        'İki uca yaslamak için display: flex ve justify-content: space-between kullan.',
        'Bağlantı üzerine gelindiğinde vurgu için .navbar a:hover bloğu ekle.'
      ],
      hint: '.navbar { position: sticky; top: 0; display: flex; justify-content: space-between; } ve .navbar a:hover { ... } yaz.',
      example: '.navbar { position: sticky; top: 0; display: flex; justify-content: space-between; }',
      starter: '.navbar {\n  padding: 12px 20px;\n  background: #ffffff;\n}\n',
      solution: '.navbar {\n  position: sticky;\n  top: 0;\n  z-index: 20;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 12px 20px;\n  background: #ffffff;\n  border-bottom: 1px solid #e2e8f0;\n}\n.navbar a:hover {\n  color: #6845e5;\n  background: #f1edff;\n}',
      altSolution: '.navbar{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;gap:12px;background:#fff}.navbar a:hover{color:#2563eb}',
      rubric: ['position: sticky ve top: 0 tanımlı', 'Flexbox space-between hizalaması kuruldu', 'Hover etkileşimi eklendi'],
      check(code) { return /position\s*:\s*sticky/i.test(code) && /top\s*:\s*0/i.test(code) && /display\s*:\s*flex/i.test(code) && /justify-content\s*:\s*space-between/i.test(code) && /:hover/i.test(code); }
    },
    {
      id: 'p4-css-grid-dash', batch: 'batch-4', title: 'Duyarlı Çok Sütunlu Pano Izgarası (auto-fit)', cat: 'CSS', modId: 'css', mode: 'css', color: '#264de4',
      level: 'İleri', duration: '25 dk', prereq: 'CSS Grid repeat(auto-fit, minmax()) ve @media',
      kazanim: 'MEB Web Tasarım: Farklı ekran genişliklerine otomatik uyum sağlayan CSS Grid yerleşimi oluşturur.',
      goal: 'Kart genişliği en az 220px olacak şekilde otomatik sütun sayısını ayarlayan .pano-grid ve mobil @media kuralı yaz.',
      visualTarget: 'display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap ve @media (max-width: 600px).',
      desc: '.pano-grid için display: grid, repeat(auto-fit, minmax(...)), gap ve @media (max-width: ...) mobil kırılım kuralı tanımla.',
      theory: 'repeat(auto-fit, minmax(220px, 1fr)) ekran daraldıkça sütunları otomatik alt satıra indirir; @media ile dar telefon boşlukları inceltilir.',
      tasks: [
        '1. .pano-grid içine display: grid; ve gap: 16px; tanımla.',
        '2. grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); ekle.',
        '3. @media (max-width: 600px) içinde dar ekran boşluğunu düzenle.'
      ],
      hints: [
        'Otomatik sütunlar için repeat(auto-fit, minmax(220px, 1fr)) sözdizimini kullan.',
        'Kartlar arası boşluk için gap özelliği ekle.',
        'Son bölümde @media (max-width: 600px) bloğu tanımla.'
      ],
      hint: '.pano-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; } + @media ekle.',
      example: '.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; }',
      starter: '.pano-grid {\n  padding: 12px;\n}\n',
      solution: '.pano-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 16px;\n  padding: 16px;\n}\n@media (max-width: 600px) {\n  .pano-grid {\n    gap: 10px;\n    padding: 8px;\n  }\n}',
      altSolution: '.pano-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px}@media(max-width:640px){.pano-grid{grid-template-columns:1fr}}',
      rubric: ['display: grid ve gap tanımlı', 'repeat(auto-fit, minmax(...)) kullanıldı', '@media mobil kırılımı mevcut'],
      check(code) { return /display\s*:\s*grid/i.test(code) && /repeat\s*\(\s*auto-fit\s*,\s*minmax/i.test(code) && /gap\s*:/i.test(code) && /@media/i.test(code); }
    },

    /* ===================== 3. JAVASCRIPT (2 Çok Aşamalı Proje) ===================== */
    {
      id: 'p4-js-cart-discount', batch: 'batch-4', title: 'Sepet İndirim ve KDV Hesaplama Motoru', cat: 'JavaScript', modId: 'js', mode: 'js', color: '#eab308',
      level: 'Orta', duration: '25 dk', prereq: 'JS Dizi Metotları (reduce, filter) ve Fonksiyonlar',
      kazanim: 'MEB Web Tabanlı Uygulama: Nesne dizisi üzerinde filtreleme ve indirimli toplam hesabı yapar.',
      goal: 'Stokta olan (stok: true) ürünlerin fiyatlarını topla, toplam >= 200 ise %10 indirim uygula ve sonucu tam sayı yazdır.',
      visualTarget: 'Çıktı: 270 (stoktaki ürünler: 120 + 180 = 300 -> %10 indirim = 270).',
      desc: 'urunler dizisinde stok: true olanları süzüp toplamı hesapla; >= 200 ise %10 düşerek 270 sonucunu console.log() ile yazdır.',
      theory: 'filter() + reduce() zinciri e-ticaret sepet toplamlarını yan etkisiz (pure) ve test edilebilir biçimde hesaplar.',
      tasks: [
        '1. urunler dizisinden yalnızca stok === true olan ürünleri filtrele.',
        '2. Kalan ürünlerin fiyatlarını topla (300).',
        '3. Toplam >= 200 ise * 0.90 indirimini uygula ve 270 çıktısını yazdır.'
      ],
      hints: [
        'urunler.filter(u => u.stok) ile stokta olanları ayır.',
        'Toplam 300 çıktığında >= 200 koşulu sağlanır ve %10 indirimle 270 olur.',
        'Sonucu console.log(sonuc) ile yazdır.'
      ],
      hint: 'Stoktakileri filtrele, topla, >= 200 ise 0.9 ile çarp ve console.log ile yazdır.',
      example: 'const a = [100, 100]; const t = a.reduce((s, x) => s + x, 0); console.log(t * 0.9);',
      exampleResult: '180',
      starter: 'const urunler = [\n  { ad: "Klavye", fiyat: 120, stok: true },\n  { ad: "Kulaklık", fiyat: 180, stok: true },\n  { ad: "Kamera", fiyat: 250, stok: false }\n];\n// Stoktakileri topla, >= 200 ise %10 indirim uygula\n',
      solution: 'const urunler = [\n  { ad: "Klavye", fiyat: 120, stok: true },\n  { ad: "Kulaklık", fiyat: 180, stok: true },\n  { ad: "Kamera", fiyat: 250, stok: false }\n];\nconst araToplam = urunler.filter(u => u.stok).reduce((s, u) => s + u.fiyat, 0);\nconst odenecek = araToplam >= 200 ? araToplam * 0.9 : araToplam;\nconsole.log(odenecek);',
      altSolution: 'const urunler = [{ ad: "Klavye", fiyat: 120, stok: true }, { ad: "Kulaklık", fiyat: 180, stok: true }, { ad: "Kamera", fiyat: 250, stok: false }];\nlet top = 0;\nfor (const u of urunler) if (u.stok) top += u.fiyat;\nif (top >= 200) top = top - top * 0.1;\nconsole.log(top);',
      rubric: ['Stok filtresi doğru uygulandı', 'Toplam dinamik hesaplandı', 'İndirimli çıktı 270 üretildi'],
      check(code, out) { return String(out || '').trim() === '270' && /(filter|if)/.test(code) && /(stok)/.test(code); }
    },
    {
      id: 'p4-js-palindrome', batch: 'batch-4', title: 'Palindrom Kelime Denetleyici ve Sayaç', cat: 'JavaScript', modId: 'js', mode: 'js', color: '#eab308',
      level: 'İleri', duration: '25 dk', prereq: 'JS Metin İşleme ve Fonksiyonlar',
      kazanim: 'MEB Programlama: Metin tersleme algoritması yazarak dizi içindeki palindrom kelimeleri sayar.',
      goal: 'Bir kelimenin tersten okunuşuyla aynı olup olmadığını kontrol eden palindromMu(k) fonksiyonunu yaz ve listedeki palindrom sayısını (3) bul.',
      visualTarget: 'Çıktı: 3 ("kazak", "kabak", "ada" palindromdur).',
      desc: 'kelimeler = ["kazak", "kod", "kabak", "python", "ada"] içinde kaç palindrom kelime olduğunu (3) palindromMu fonksiyonuyla bulup yazdır.',
      theory: 'Büyük-küçük harf normalleştirmesi ve karakter tersleme (split/reverse/join veya çift işaretçi) temel metin algoritmalarıdır.',
      tasks: [
        '1. function palindromMu(kelime) fonksiyonunu yaz.',
        '2. Kelimeyi küçük harfe çevirip tersiyle eşitliğini kontrol et.',
        '3. Dizideki palindrom kelimelerin sayısını (3) console.log() ile yazdır.'
      ],
      hints: [
        'Bir metni ters çevirmek için kelime.split("").reverse().join("") kullanabilirsin.',
        'kelimeler.filter(palindromMu).length ile sayıyı bulabilirsin.',
        'Beklenen çıktı 3 olmalıdır.'
      ],
      hint: 'palindromMu fonksiyonu yazıp kelimeler dizisindeki palindrom adedini (3) yazdır.',
      example: 'const ters = s => s.split("").reverse().join(""); console.log(ters("ada") === "ada");',
      exampleResult: 'true',
      starter: 'const kelimeler = ["kazak", "kod", "kabak", "python", "ada"];\nfunction palindromMu(k) {\n  // tersiyle eşitse true döndür\n}\n',
      solution: 'const kelimeler = ["kazak", "kod", "kabak", "python", "ada"];\nfunction palindromMu(k) {\n  const s = k.toLowerCase();\n  return s === s.split("").reverse().join("");\n}\nconsole.log(kelimeler.filter(palindromMu).length);',
      altSolution: 'const kelimeler = ["kazak", "kod", "kabak", "python", "ada"];\nfunction palindromMu(k) {\n  let t = "";\n  for (let i = k.length - 1; i >= 0; i--) t += k[i];\n  return t === k;\n}\nlet say = 0;\nfor (const x of kelimeler) if (palindromMu(x)) say++;\nconsole.log(say);',
      rubric: ['palindromMu fonksiyonu tanımlı', 'Tersleme mantığı doğru', 'Çıktı 3 doğrulandı'],
      check(code, out) { return /function\s+palindromMu|palindromMu\s*=/.test(code) && String(out || '').trim() === '3'; }
    },

    /* ===================== 4. PYTHON (2 Çok Aşamalı Proje) ===================== */
    {
      id: 'p4-py-pass-check', batch: 'batch-4', title: 'Sınıf Başarı ve Geçme Durumu Analizi (Python)', cat: 'Python', modId: 'python', mode: 'python', color: '#3776ab',
      level: 'Orta', duration: '25 dk', prereq: 'Python Listeler, Döngüler ve Sayaçlar',
      kazanim: 'MEB 9. Sınıf Programlama Temelleri: Not listesinden geçen, kalan ve en düşük not analizini yapar.',
      goal: 'notlar = [45, 78, 92, 30, 65, 84] listesinde 50 ve üzeri geçenlerin sayısını (4), kalanları (2) ve en düşük notu (30) yazdır.',
      visualTarget: '3 satır çıktı: 4 (geçen), 2 (kalan), 30 (en düşük).',
      desc: 'notlar listesinde >= 50 geçen sayısını (4), < 50 kalan sayısını (2) ve en düşük notu (30) 3 ayrı satırda print() ile yazdır.',
      theory: 'Sınıflandırma sayaçları eğitim analitiğinde sınıf geçme oranını ve destek gereken öğrencileri belirlemek için kullanılır.',
      tasks: [
        '1. gecen = 0 ve kalan = 0 sayaçlarını tanımla.',
        '2. for döngüsüyle her notu 50 eşiğine göre sınıflandır.',
        '3. Sırayla geçen sayısını (4), kalan sayısını (2) ve min(notlar) değerini (30) yazdır.'
      ],
      hints: [
        'n >= 50 koşuluyla gecen, else dalıyla kalan sayacını artır.',
        'En düşük değer için min(notlar) fonksiyonunu kullanabilirsin.',
        'Çıktılar sırayla 4, 2 ve 30 olmalıdır.'
      ],
      hint: 'for n in notlar ile >=50 geçen, <50 kalan say; sonra print(gecen), print(kalan), print(min(notlar)).',
      example: 'd = [40, 80]\nprint(min(d))',
      exampleResult: '40',
      starter: 'notlar = [45, 78, 92, 30, 65, 84]\ngecen = 0\nkalan = 0\n# Döngüyle geçen ve kalanları say, en düşük notu yazdır\n',
      solution: 'notlar = [45, 78, 92, 30, 65, 84]\ngecen = 0\nkalan = 0\nfor n in notlar:\n  if n >= 50:\n    gecen = gecen + 1\n  else:\n    kalan = kalan + 1\nprint(gecen)\nprint(kalan)\nprint(min(notlar))',
      altSolution: 'notlar = [45, 78, 92, 30, 65, 84]\ng = 0\nk = 0\nenk = notlar[0]\nfor x in notlar:\n  if x >= 50:\n    g = g + 1\n  else:\n    k = k + 1\n  if x < enk:\n    enk = x\nprint(g)\nprint(k)\nprint(enk)',
      rubric: ['Geçen sayısı doğru (4)', 'Kalan sayısı doğru (2)', 'En düşük not doğru (30)'],
      check(code, out) { return /for\s+/.test(code) && String(out || '').trim() === '4\n2\n30'; }
    },
    {
      id: 'p4-py-fibonacci', batch: 'batch-4', title: 'Fibonacci Dizisi Üretici ve Toplam Fonksiyonu', cat: 'Python', modId: 'python', mode: 'python', color: '#3776ab',
      level: 'İleri', duration: '30 dk', prereq: 'Python Fonksiyonlar, while/for ve Değişken Güncelleme',
      kazanim: 'MEB Programlama Temelleri: Özyinelemeli mantığı yinelemeli (iterative) fonksiyonla kurar.',
      goal: 'İlk n Fibonacci teriminin (1, 1, 2, 3, 5, 8, 13) son terimini (13) ve tüm terimlerin toplamını (33) hesaplayan fib_ozet(7) algoritması yaz.',
      visualTarget: 'İlk satır: 13 (7. terim), İkinci satır: 33 (ilk 7 terim toplamı).',
      desc: 'def fib_toplam(n): fonksiyonunu yazarak ilk 7 Fibonacci sayısının (1,1,2,3,5,8,13) 7. terimini (13) ve toplamını (33) yazdır.',
      theory: 'Fibonacci dizisinde her yeni terim önceki iki terimin toplamıdır (a, b -> b, a+b); yinelemeli döngü O(n) zamanda bellek dostu çalışır.',
      tasks: [
        '1. a = 1, b = 1 başlangıç değerleriyle Fibonacci dizisini üreten fonksiyon yaz.',
        '2. 7 adım boyunca terimleri biriktirerek toplamı (33) ve 7. terimi (13) hesapla.',
        '3. Önce 7. terimi (13), sonra toplamı (33) print() ile yazdır.'
      ],
      hints: [
        'İlk 7 terim: 1, 1, 2, 3, 5, 8, 13 (toplam = 33).',
        'Her adımda yeni = a + b; a = b; b = yeni şeklinde ilerleyebilirsin.',
        'Fonksiyon içinde print veya return kullanarak 13 ve 33 değerlerini üret.'
      ],
      hint: 'def fib_toplam(n) içinde a=1, b=1 ile 7 terimi topla; 13 ve 33 yazdır.',
      example: 'a = 1\nb = 1\nc = a + b\nprint(c)',
      exampleResult: '2',
      starter: 'def fib_n(n):\n  a = 1\n  b = 1\n  # n. Fibonacci terimini döndür, sonra 1..7 toplamını hesapla\n',
      solution: 'def fib_n(n):\n  a = 1\n  b = 1\n  for i in range(n - 1):\n    yeni = a + b\n    a = b\n    b = yeni\n  return a\n\ntoplam = 0\nfor k in range(1, 8):\n  son = fib_n(k)\n  toplam = toplam + son\nprint(son)\nprint(toplam)',
      altSolution: 'def fib_n(n):\n  d = [1, 1]\n  for i in range(2, n):\n    d.append(d[i - 1] + d[i - 2])\n  return d[n - 1]\n\nt = 0\nfor i in range(1, 8):\n  t = t + fib_n(i)\nprint(fib_n(7))\nprint(t)',
      rubric: ['def fib_n tanımlı', '7. terim = 13 doğru', 'İlk 7 terim toplamı = 33 doğru'],
      check(code, out) { return /def\s+fib_n/.test(code) && String(out || '').trim() === '13\n33'; }
    },

    /* ===================== 5. ARDUINO (2 Çok Aşamalı Proje) ===================== */
    {
      id: 'p4-ard-temp-lcd', batch: 'batch-4', title: 'Sera Sıcaklık & Nem İzleme LCD Ekranı', cat: 'Arduino', modId: 'arduino', mode: 'board', color: '#00979d',
      level: 'Orta', duration: '20 dk', prereq: 'Arduino 16x2 LCD Satır Biçimlendirme',
      kazanim: 'MEB Robotik ve Kodlama: Akıllı tarım/sera sensör verilerini 16×2 LCD panelde düzenli biçimde sunar.',
      goal: '16×2 LCD panelin ilk satırında "SERA: 24C", ikinci satırında "NEM: %58 OK" bilgisini gösterecek Arduino kodunu yaz.',
      visualTarget: 'Satır 0: "SERA: 24C", Satır 1: "NEM: %58 OK".',
      desc: 'lcd.begin(16, 2); ardından satır 0’a "SERA: 24C", satır 1’e "NEM: %58 OK" yazdır.',
      theory: 'Sera otomasyonlarında LCD paneller ağ bağlantısı olmasa bile yerel operatöre anlık sıcaklık ve nem durumunu gösterir.',
      tasks: [
        '1. lcd.begin(16, 2); ile LCD ekranı başlat.',
        '2. lcd.setCursor(0, 0); ile "SERA: 24C" metnini üst satıra yaz.',
        '3. lcd.setCursor(0, 1); ile "NEM: %58 OK" bilgisini alt satıra yaz.'
      ],
      hints: [
        'Önce lcd.begin(16, 2); komutunu çağır.',
        'Üst satır (0, 0), alt satır (0, 1) koordinatıyla seçilir.',
        'Metinlerin harf/boşluk eşleşmesine dikkat et.'
      ],
      hint: 'lcd.begin(16, 2); lcd.setCursor(0, 0); lcd.print("SERA: 24C"); lcd.setCursor(0, 1); lcd.print("NEM: %58 OK");',
      example: 'lcd.begin(16, 2);\nlcd.setCursor(0, 0);\nlcd.print("SERA: 24C");',
      exampleResult: 'SERA: 24C\n',
      starter: '// Sera LCD panelini 2 satır olarak kur\nlcd.begin(16, 2);\n',
      solution: 'lcd.begin(16, 2);\nlcd.setCursor(0, 0);\nlcd.print("SERA: 24C");\nlcd.setCursor(0, 1);\nlcd.print("NEM: %58 OK");',
      altSolution: 'void setup() {\n  lcd.begin(16, 2);\n  lcd.setCursor(0, 0);\n  lcd.print("SERA: 24C");\n  lcd.setCursor(0, 1);\n  lcd.print("NEM: %58 OK");\n}',
      rubric: ['lcd.begin(16, 2) çağrıldı', 'Satır 0: SERA: 24C', 'Satır 1: NEM: %58 OK'],
      check(code, out) { const lines = String(out || '').split('\n'); return /lcd\.begin/.test(code) && (lines[0] || '').includes('SERA: 24C') && (lines[1] || '').includes('NEM: %58 OK'); }
    },
    {
      id: 'p4-ard-pwm-motor', batch: 'batch-4', title: 'DC Motor %60 Hız PWM Sürücü Kontrolü', cat: 'Arduino', modId: 'arduino', mode: 'board', color: '#00979d',
      level: 'İleri', duration: '25 dk', prereq: 'Arduino UNO PWM Pinleri ve Görev Oranı',
      kazanim: 'MEB Robotik ve Kodlama: PWM çıkışıyla motor hız yüzdesini 8-bit kontrol değerine dönüştürür.',
      goal: 'Arduino UNO Pin 6 (~PWM) üzerinde %60 motor hızı (153/255) üreten PWM çıkışını yapılandır.',
      visualTarget: 'Pin 6 OUTPUT + analogWrite(6, 153) -> PWM:6:153.',
      desc: 'pinMode(6, OUTPUT); ve analogWrite(6, 153); ile Pin 6 motor sürücü çıkışını %60 görev oranına ayarla.',
      theory: '8-bit PWM çözünürlüğünde (0–255) %60 hız round(255 × 0.60) = 153 değerine eşittir; gerçek devrede motor doğrudan pine değil sürücüye (L298N/MOSFET) bağlanır.',
      tasks: [
        '1. %60 görev oranının 8-bit karşılığını (255 × 0.60 = 153) hesapla.',
        '2. pinMode(6, OUTPUT); ile PWM pinini çıkış yap.',
        '3. analogWrite(6, 153); komutuyla motor sürücü sinyalini üret.'
      ],
      hints: [
        '255 × 0.60 = 153 değerini kullan.',
        'Pin 6 Arduino UNO’da donanımsal PWM destekler (~6).',
        'pinMode(6, OUTPUT); ardından analogWrite(6, 153); yaz.'
      ],
      hint: 'pinMode(6, OUTPUT); ve analogWrite(6, 153); yaz.',
      example: 'pinMode(6, OUTPUT);\nanalogWrite(6, 128);',
      exampleResult: 'PWM:6:128',
      starter: '// Pin 6 için %60 PWM (153) ayarla\npinMode(6, OUTPUT);\nanalogWrite(6, 0);',
      solution: 'void setup() {\n  pinMode(6, OUTPUT);\n}\nvoid loop() {\n  analogWrite(6, 153);\n}',
      altSolution: 'pinMode(6, OUTPUT);\nanalogWrite(6, 153);',
      rubric: ['Pin 6 OUTPUT tanımlı', '%60 = 153 PWM doğru', 'Simülasyon PWM:6:153 doğrulandı'],
      check(code, out) { return /pinMode\(\s*6\s*,\s*OUTPUT\s*\)/.test(code) && String(out || '').trim() === 'PWM:6:153'; }
    },

    /* ===================== 6. ESP32 IoT (2 Çok Aşamalı Proje) ===================== */
    {
      id: 'p4-esp-weather-sta', batch: 'batch-4', title: 'ESP32 Meteoroloji İstasyonu Wi-Fi Kurulumu', cat: 'ESP32 IoT', modId: 'esp', mode: 'board', color: '#0284c7',
      level: 'Orta', duration: '25 dk', prereq: 'ESP32 Wi-Fi STA ve Seri Monitör',
      kazanim: 'MEB Nesnelerin İnterneti: ESP32 sensör düğümünü belirlenen kablosuz ağa istasyon modunda bağlar.',
      goal: '115200 baud seri port, WIFI_STA modu ve "HavaLab" ağına bağlantıyı üç aşamada kur.',
      visualTarget: 'İstasyon modu • HavaLab aktif.',
      desc: 'Serial.begin(115200);, WiFi.mode(WIFI_STA); ve WiFi.begin("HavaLab", "Meteor2026"); ile meteoroloji düğümünü başlat.',
      theory: 'Dış ortam IoT istasyonlarında istasyon (STA) modu, sensör verilerini yerel yönlendirici üzerinden sunucuya aktarmak için kullanılır.',
      tasks: [
        '1. Serial.begin(115200); ile seri hata ayıklama hattını aç.',
        '2. WiFi.mode(WIFI_STA); ile istasyon modunu etkinleştir.',
        '3. WiFi.begin("HavaLab", "Meteor2026"); ile kablosuz ağa bağlan.'
      ],
      hints: [
        'ESP32 standart seri hızı 115200’dür.',
        'WiFi.mode(WIFI_STA); sonrası WiFi.begin("HavaLab", "...") çağrılır.',
        'SSID adının tam olarak "HavaLab" olduğunu kontrol et.'
      ],
      hint: 'Serial.begin(115200); WiFi.mode(WIFI_STA); WiFi.begin("HavaLab", "Meteor2026"); yaz.',
      example: 'Serial.begin(115200);\nWiFi.mode(WIFI_STA);\nWiFi.begin("HavaLab", "12345678");',
      exampleResult: 'İstasyon modu • HavaLab',
      starter: '// 1) Serial 115200\n// 2) WIFI_STA\n// 3) HavaLab ağına bağlan\n',
      solution: 'void setup() {\n  Serial.begin(115200);\n  WiFi.mode(WIFI_STA);\n  WiFi.begin("HavaLab", "Meteor2026");\n}',
      altSolution: 'Serial.begin(115200);\nWiFi.mode(WIFI_STA);\nWiFi.begin("HavaLab", "Pass2026");',
      rubric: ['Serial.begin(115200) tanımlı', 'WIFI_STA aktif', 'HavaLab SSID doğrulandı'],
      check(code, out) { return /Serial\.begin\(\s*115200\s*\)/.test(code) && /WiFi\.mode\(\s*WIFI_STA\s*\)/.test(code) && String(out || '').trim() === 'İstasyon modu • HavaLab'; }
    },
    {
      id: 'p4-esp-ledc-grow', batch: 'batch-4', title: 'ESP32 Akıllı Bitki Işığı %50 PWM Kontrolü', cat: 'ESP32 IoT', modId: 'esp', mode: 'board', color: '#0284c7',
      level: 'İleri', duration: '25 dk', prereq: 'ESP32 GPIO ve LEDC PWM',
      kazanim: 'MEB Nesnelerin İnterneti: ESP32 LEDC PWM kanalıyla aydınlatma şiddetini hassas kontrol eder.',
      goal: 'ESP32 GPIO 19 pininde %50 ışık yoğunluğu (128/255) üreten LEDC çıkışını yapılandır.',
      visualTarget: 'GPIO 19 OUTPUT + ledcWrite(19, 128) -> PWM:19:128.',
      desc: 'pinMode(19, OUTPUT); ve ledcWrite(19, 128); ile GPIO 19 bitki aydınlatmasını %50 güce ayarla.',
      theory: 'Akıllı seralarda gün ışığına göre LED şiddetini PWM ile %50’ye çekmek enerji tasarrufu ve bitki sağlığı sağlar.',
      tasks: [
        '1. %50 PWM görev oranı için 128 değerini belirle.',
        '2. GPIO 19 pinini pinMode(19, OUTPUT); ile çıkış tanımla.',
        '3. ledcWrite(19, 128); ile çıkışı etkinleştir ve doğrula.'
      ],
      hints: [
        '255’in yarısı tam sayı olarak 128 alınır.',
        'GPIO 19’u çıkış yapıp ledcWrite(19, 128); çağır.',
        'Simülasyon çıktısı PWM:19:128 olmalıdır.'
      ],
      hint: 'pinMode(19, OUTPUT); ve ledcWrite(19, 128); yaz.',
      example: 'pinMode(19, OUTPUT);\nledcWrite(19, 128);',
      exampleResult: 'PWM:19:128',
      starter: '// GPIO 19 için %50 PWM (128) kur\npinMode(19, OUTPUT);\nledcWrite(19, 255);',
      solution: 'void setup() {\n  pinMode(19, OUTPUT);\n}\nvoid loop() {\n  ledcWrite(19, 128);\n}',
      altSolution: 'pinMode(19, OUTPUT);\nledcWrite(19, 128);',
      rubric: ['GPIO 19 çıkış tanımlı', '%50 = 128 PWM doğru', 'PWM:19:128 doğrulandı'],
      check(code, out) { return /pinMode\(\s*19\s*,\s*OUTPUT\s*\)/.test(code) && String(out || '').trim() === 'PWM:19:128'; }
    },

    /* ===================== 7. SQL VERİTABANI (2 Çok Aşamalı Proje) ===================== */
    {
      id: 'p4-sql-club-count', batch: 'batch-4', title: 'Kulüp Bazlı Öğrenci Sayısı Raporu (COUNT + GROUP BY)', cat: 'SQL Veritabanı', modId: 'sql', mode: 'sql', color: '#7c3aed',
      level: 'Orta', duration: '20 dk', prereq: 'SQL COUNT, GROUP BY ve ORDER BY',
      kazanim: 'MEB Veritabanı Organizasyonu: Gruplama ve sayma fonksiyonlarıyla kulüp dağılım raporu üretir.',
      goal: 'ogrenciler tablosunda her kulüpteki öğrenci sayısını COUNT(ad) ile hesaplayıp en kalabalık kulüpten sırala.',
      visualTarget: 'kulup ve sayi sütunları, COUNT ile hesaplanıp azalan sıralanmış özet tablo.',
      desc: 'SELECT kulup, COUNT(ad) AS sayi FROM ogrenciler GROUP BY kulup ORDER BY sayi DESC; sorgusunu yaz.',
      theory: 'COUNT() ile GROUP BY birleşimi kategorik dağılım raporları (kulüp üye sayısı, sınıf mevcudu) oluşturmanın temel SQL desenidir.',
      tasks: [
        '1. SELECT listesinde kulup ve COUNT(ad) AS sayi sütunlarını tanımla.',
        '2. GROUP BY kulup ile kayıtları kulüplere göre grupla.',
        '3. ORDER BY sayi DESC ile en yoğun kulübü üste sırala.'
      ],
      hints: [
        'Gruplanan satırları saymak için COUNT(ad) AS sayi kullan.',
        'Gruplama sütunu GROUP BY kulup olmalıdır.',
        'Sıralama için takma adı (ORDER BY sayi DESC) kullan.'
      ],
      hint: 'SELECT kulup, COUNT(ad) AS sayi FROM ogrenciler GROUP BY kulup ORDER BY sayi DESC;',
      example: 'SELECT sinif, COUNT(ad) AS adet FROM ogrenciler GROUP BY sinif;',
      exampleResult: 'sinif | adet',
      starter: 'SELECT kulup\nFROM ogrenciler\n',
      solution: 'SELECT kulup, COUNT(ad) AS sayi\nFROM ogrenciler\nGROUP BY kulup\nORDER BY sayi DESC;',
      altSolution: 'SELECT kulup, COUNT(*) AS uye FROM ogrenciler GROUP BY kulup ORDER BY uye DESC;',
      rubric: ['COUNT kümeleme fonksiyonu kullanıldı', 'GROUP BY kulup doğru', 'DESC ile azalan sıralama eklendi'],
      check(code, out) { return /count\s*\(/i.test(code) && /group\s+by\s+kulup/i.test(code) && /order\s+by/i.test(code) && /desc/i.test(code) && String(out || '').split('\n').length >= 3; }
    },
    {
      id: 'p4-sql-top-honor', batch: 'batch-4', title: 'Onur Listesi İlk 3 Öğrenci Sorgusu', cat: 'SQL Veritabanı', modId: 'sql', mode: 'sql', color: '#7c3aed',
      level: 'İleri', duration: '25 dk', prereq: 'SQL WHERE, ORDER BY DESC ve LIMIT',
      kazanim: 'MEB Veritabanı Organizasyonu: Belirli başarı eşiğini geçen en yüksek kayıtları sınırlandırarak listeler.',
      goal: 'Notu 85 ve üzeri olan öğrencilerin ad, kulup, notu sütunlarını notu DESC sırasıyla ilk 3 kayıt (LIMIT 3) olarak getir.',
      visualTarget: 'ad, kulup, notu sütunları; WHERE notu >= 85; ORDER BY notu DESC LIMIT 3.',
      desc: 'ogrenciler tablosundan notu >= 85 olan öğrencilerin ad, kulup, notu sütunlarını notu DESC ve LIMIT 3 ile raporla.',
      theory: 'Büyük tablolarda yalnızca gerekli sütunları seçip WHERE + ORDER BY + LIMIT kullanmak sorgu hızını kat kat artırır.',
      tasks: [
        '1. SELECT ad, kulup, notu sütunlarını seç (SELECT * kullanma).',
        '2. WHERE notu >= 85 filtresini ekle.',
        '3. ORDER BY notu DESC LIMIT 3 ile ilk 3 onur öğrencisini getir.'
      ],
      hints: [
        'İstenen sütunlar: ad, kulup, notu.',
        'Eşik koşulu: WHERE notu >= 85.',
        'Sıralama ve sınır: ORDER BY notu DESC LIMIT 3.'
      ],
      hint: 'SELECT ad, kulup, notu FROM ogrenciler WHERE notu >= 85 ORDER BY notu DESC LIMIT 3;',
      example: 'SELECT ad, kulup, notu FROM ogrenciler WHERE notu >= 80 LIMIT 2;',
      exampleResult: 'ad | kulup | notu',
      starter: 'SELECT *\nFROM ogrenciler\n',
      solution: 'SELECT ad, kulup, notu\nFROM ogrenciler\nWHERE notu >= 85\nORDER BY notu DESC\nLIMIT 3;',
      altSolution: 'SELECT ad, kulup, notu FROM ogrenciler WHERE notu >= 85 ORDER BY notu DESC LIMIT 3;',
      rubric: ['3 hedef sütun seçildi', 'WHERE notu >= 85 doğru', 'ORDER BY notu DESC ve LIMIT 3 uygulandı'],
      check(code, out) { return !/select\s+\*/i.test(code) && /select\s+ad\s*,\s*kulup\s*,\s*notu/i.test(code) && /where\s+notu\s*>=\s*85/i.test(code) && /order\s+by\s+notu\s+desc/i.test(code) && /limit\s+3\b/i.test(code) && String(out || '').split('\n').length >= 3; }
    },

    /* ===================== 8. YAPAY ZEKÂ (2 Çok Aşamalı Proje) ===================== */
    {
      id: 'p4-ai-minmax-norm', batch: 'batch-4', title: 'Min-Max Özellik Ölçekleme (Normalizasyon)', cat: 'Yapay Zekâ', modId: 'ai', mode: 'python', color: '#8b5cf6',
      level: 'Orta', duration: '25 dk', prereq: 'Makine Öğrenmesi Veri Ön İşleme',
      kazanim: 'MEB Yapay Zekâ: Özellik değerlerini 0–100 ölçeğine Min-Max normalizasyonuyla dönüştürür.',
      goal: 'veri = [20, 40, 60, 100] listesinde en küçük (20) ve en büyük (100) değerleri kullanarak x = 60 değerinin 0–100 ölçeğindeki karşılığını (50) hesapla.',
      visualTarget: 'Çıktı: 50 ((60 - 20) * 100 // (100 - 20) = 50).',
      desc: 'veri = [20, 40, 60, 100] için x = 60 değerinin Min-Max yüzde ölçeğini ((x - mn) * 100 // (mx - mn) = 50) hesaplayıp yazdır.',
      theory: 'Farklı birimlerdeki sensör veya tablo sütunlarını aynı aralığa çekmek (Min-Max normalizasyon), mesafe tabanlı YZ modellerinin dengeli öğrenmesini sağlar.',
      tasks: [
        '1. mn = min(veri) ve mx = max(veri) sınırlarını bul.',
        '2. (x - mn) * 100 // (mx - mn) formülüyle ölçeklenmiş değeri hesapla.',
        '3. Sonucu (50) print() ile yazdır.'
      ],
      hints: [
        'Min-Max formülü: (x - min) / (max - min).',
        '0–100 tam sayı ölçeği için (x - mn) * 100 // (mx - mn) yaz.',
        'x = 60, mn = 20, mx = 100 için çıktı 50 olmalıdır.'
      ],
      hint: 'mn = min(veri), mx = max(veri), print((x - mn) * 100 // (mx - mn)) yaz.',
      example: 'v = [10, 50]\nprint((30 - min(v)) * 100 // (max(v) - min(v)))',
      exampleResult: '50',
      starter: 'veri = [20, 40, 60, 100]\nx = 60\n# Min-Max 0..100 ölçekleme değerini hesapla\n',
      solution: 'veri = [20, 40, 60, 100]\nx = 60\nmn = min(veri)\nmx = max(veri)\nnorm = (x - mn) * 100 // (mx - mn)\nprint(norm)',
      altSolution: 'veri = [20, 40, 60, 100]\nx = 60\nprint(int((x - min(veri)) / (max(veri) - min(veri)) * 100))',
      rubric: ['min ve max dinamik hesaplandı', 'Min-Max formülü doğru', 'Çıktı 50 doğrulandı'],
      check(code, out) { return /min\(|max\(/.test(code) && String(out || '').trim() === '50'; }
    },
    {
      id: 'p4-ai-prompt-score', batch: 'batch-4', title: 'Prompt Kalite Puanlayıcı Fonksiyon (JS)', cat: 'Yapay Zekâ', modId: 'ai', mode: 'js', color: '#8b5cf6',
      level: 'İleri', duration: '25 dk', prereq: 'Prompt Mühendisliği Bileşenleri ve JS Fonksiyonlar',
      kazanim: 'MEB Yapay Zekâ Uygulamaları: Rol, bağlam, kısıt ve çıktı biçimi içeren istemleri kural tabanlı değerlendirir.',
      goal: 'Verilen istem nesnesinin (rol, gorev, kisit, format) dolu alanlarına 25’er puan verip >= 75 ise "GUCLU" etiketi üreten fonksiyon yaz.',
      visualTarget: 'Çıktı: "100:GUCLU" (4 bileşenin tamamı dolu).',
      desc: 'istem nesnesindeki 4 alanın her biri için 25 puan toplayıp ">=75 ise GUCLU" kuralıyla "100:GUCLU" yazdır.',
      theory: 'Rol + Görev + Kısıt + Çıktı Biçimi kontrol listesi, üretken yapay zekâ modellerinden tutarlı ve doğrulanabilir yanıtlar almayı sağlar.',
      tasks: [
        '1. puanla(p) fonksiyonunda rol, gorev, kisit ve format alanlarını kontrol et.',
        '2. Dolu her alan için puana 25 ekle.',
        '3. Puan >= 75 ise "GUCLU" değilse "GELISTIR" etiketiyle "puan:ETIKET" yazdır.'
      ],
      hints: [
        'Her alan için if (p.rol) puan += 25; şeklinde 4 kontrol yazabilirsin.',
        'Etiket için const durum = puan >= 75 ? "GUCLU" : "GELISTIR"; kullan.',
        'Sonucu console.log(puan + ":" + durum) ile yazdır.'
      ],
      hint: 'puanla fonksiyonuyla 4 alanı 25 puanla değerlendirip "100:GUCLU" yazdır.',
      example: 'const p = { rol: "Eğitmen" }; console.log(p.rol ? 25 : 0);',
      exampleResult: '25',
      starter: 'const istem = {\n  rol: "Bilişim öğretmeni",\n  gorev: "Python döngü sorusu üret",\n  kisit: "9. sınıf seviyesi",\n  format: "JSON"\n};\n// puanla(istem) ile "100:GUCLU" yazdır\n',
      solution: 'const istem = {\n  rol: "Bilişim öğretmeni",\n  gorev: "Python döngü sorusu üret",\n  kisit: "9. sınıf seviyesi",\n  format: "JSON"\n};\nfunction puanla(p) {\n  let s = 0;\n  if (p.rol) s += 25;\n  if (p.gorev) s += 25;\n  if (p.kisit) s += 25;\n  if (p.format) s += 25;\n  return s + ":" + (s >= 75 ? "GUCLU" : "GELISTIR");\n}\nconsole.log(puanla(istem));',
      altSolution: 'const istem = { rol: "Öğretmen", gorev: "Soru", kisit: "Kısa", format: "Liste" };\nconst alanlar = ["rol", "gorev", "kisit", "format"];\nconst s = alanlar.filter(k => Boolean(istem[k])).length * 25;\nconsole.log(`${s}:${s >= 75 ? "GUCLU" : "GELISTIR"}`);',
      rubric: ['4 prompt bileşeni kontrol edildi', '75 puan eşiği doğru uygulandı', 'Çıktı 100:GUCLU doğrulandı'],
      check(code, out) { return String(out || '').trim() === '100:GUCLU' && /(75)/.test(code) && /(rol|gorev)/.test(code); }
    },

    /* ===================== 9. C# FORMLAR (2 Çok Aşamalı Proje) ===================== */
    {
      id: 'p4-cs-perimeter', batch: 'batch-4', title: 'C# İki Kenar Toplamı (Yarı Çevre) Hesaplama Formu', cat: 'C# Formlar', modId: 'csharp', mode: 'forms', color: '#7e22ce',
      level: 'Orta', duration: '25 dk', prereq: 'C# Windows Forms int.Parse ve Toplama Olayı',
      kazanim: 'MEB Nesne Tabanlı Programlama: İki TextBox girdisini tam sayıya çevirip toplamı etikette gösterir.',
      goal: 'textBox1 (12) ve textBox2 (18) kenarlarının toplamını (yarı çevre = 30) hesaplayıp "Yarı Çevre: 30" olarak label1’e yaz.',
      visualTarget: 'Düğmeye basıldığında label1.Text -> "Yarı Çevre: 30".',
      desc: 'button1.Click olayında (int.Parse(textBox1.Text) + int.Parse(textBox2.Text)) sonucunu "Yarı Çevre: " ön ekiyle label1.Text’e yaz.',
      theory: 'Windows Forms arayüzünde TextBox verileri metin (string) tipindedir; sayısal toplama yapmak için int.Parse() ile dönüştürülüp paranteze alınmalıdır.',
      tasks: [
        '1. label1.Text ve button1.Text başlangıç metinlerini ayarla.',
        '2. button1.Click içinde iki kutuyu int.Parse() ile tam sayıya çevir.',
        '3. Toplamı "Yarı Çevre: " ön ekiyle label1.Text’e ata.'
      ],
      hints: [
        'Parantez olmadan + operatörü iki metni yan yana birleştirir (1218).',
        'Test girdileri 12 ve 18 için (int.Parse(textBox1.Text) + int.Parse(textBox2.Text)) = 30 olur.',
        'Çıktı tam olarak "Yarı Çevre: 30" olmalıdır.'
      ],
      hint: 'button1.Click += () => { label1.Text = "Yarı Çevre: " + (int.Parse(textBox1.Text) + int.Parse(textBox2.Text)); };',
      example: 'label1.Text = "Toplam";\nbutton1.Text = "Hesapla";\nbutton1.Click += () => { label1.Text = "Toplam: " + (int.Parse(textBox1.Text) + int.Parse(textBox2.Text)); };',
      starter: 'label1.Text = "Yarı Çevre";\nbutton1.Text = "Hesapla";\n',
      solution: 'label1.Text = "Yarı Çevre";\nbutton1.Text = "Hesapla";\nbutton1.Click += () => { label1.Text = "Yarı Çevre: " + (int.Parse(textBox1.Text) + int.Parse(textBox2.Text)); };',
      altSolution: 'label1.Text = "Kenar Formu";\nbutton1.Text = "Topla";\nbutton1.Click += () => { label1.Text = "Yarı Çevre: " + (int.Parse(textBox1.Text) + int.Parse(textBox2.Text)); };',
      rubric: ['int.Parse her iki kutuda kullanıldı', 'Toplama önceliği parantezle korundu', 'Çıktı "Yarı Çevre: 30"'],
      check(code, out) { return /int\.Parse/.test(code) && String(out || '').trim() === 'Yarı Çevre: 30'; }
    },
    {
      id: 'p4-cs-avg-form', batch: 'batch-4', title: 'C# Onay Kutulu (CheckBox) Ders Kayıt Formu', cat: 'C# Formlar', modId: 'csharp', mode: 'forms', color: '#7e22ce',
      level: 'İleri', duration: '25 dk', prereq: 'C# Windows Forms CheckBox ve Üçlü Koşul (?:)',
      kazanim: 'MEB Nesne Tabanlı Programlama: CheckBox.Checked durumuna göre dinamik kayıt onayı üretir.',
      goal: 'checkBox1.Text ile kuralları onaylat, düğmeye tıklanınca checkBox1.Checked ? "Kayıt Onaylandı" : "Onay Gerekli" çıktısını label1’e yaz.',
      visualTarget: 'Onay kutusu işaretliyken düğmeye basıldığında label1.Text -> "Kayıt Onaylandı".',
      desc: 'checkBox1.Text = "Kuralları okudum"; ve button1.Click içinde checkBox1.Checked ? "Kayıt Onaylandı" : "Onay Gerekli" yapısını kur.',
      theory: 'Kullanıcı sözleşmesi ve laboratuvar güvenlik onayı formlarında CheckBox.Checked (bool) değeri üçlü koşul operatörüyle (?:) anlık geri bildirim verir.',
      tasks: [
        '1. label1.Text, button1.Text ve checkBox1.Text başlangıç metinlerini ayarla.',
        '2. button1.Click olay işleyicisini tanımla.',
        '3. checkBox1.Checked ? "Kayıt Onaylandı" : "Onay Gerekli" ifadesini label1.Text’e ata.'
      ],
      hints: [
        'Onay kutusunun metni için checkBox1.Text = "..."; özelliğini kullan.',
        'Click içinde label1.Text = checkBox1.Checked ? "Kayıt Onaylandı" : "Onay Gerekli"; yaz.',
        'İşaretli durumda çıktı "Kayıt Onaylandı" olmalıdır.'
      ],
      hint: 'checkBox1.Text = "Kuralları okudum"; button1.Click += () => { label1.Text = checkBox1.Checked ? "Kayıt Onaylandı" : "Onay Gerekli"; };',
      example: 'checkBox1.Text = "Onay";\nbutton1.Click += () => { label1.Text = checkBox1.Checked ? "Açık" : "Kapalı"; };',
      starter: 'label1.Text = "Atölye Kaydı";\nbutton1.Text = "Kaydol";\n',
      solution: 'label1.Text = "Atölye Kaydı";\nbutton1.Text = "Kaydol";\ncheckBox1.Text = "Laboratuvar kurallarını okudum";\nbutton1.Click += () => { label1.Text = checkBox1.Checked ? "Kayıt Onaylandı" : "Onay Gerekli"; };',
      altSolution: 'label1.Text = "Kayıt";\nbutton1.Text = "Gönder";\ncheckBox1.Text = "Onaylıyorum";\nbutton1.Click += () => { label1.Text = checkBox1.Checked ? "Kayıt Onaylandı" : "Onay Gerekli"; };',
      rubric: ['checkBox1.Text tanımlı', 'checkBox1.Checked üçlü koşulu kuruldu', 'Çıktı "Kayıt Onaylandı"'],
      check(code, out) { return /checkBox1\.Checked/.test(code) && String(out || '').trim() === 'Kayıt Onaylandı'; }
    },

    /* ===================== 10. PHP (2 Çok Aşamalı Proje) ===================== */
    {
      id: 'p4-php-grade-tier', batch: 'batch-4', title: 'PHP Belge ve Takdir/Teşekkür Hesaplayıcı', cat: 'PHP', modId: 'php', mode: 'php', color: '#4f46e5',
      level: 'Orta', duration: '20 dk', prereq: 'PHP if/elseif/else Koşul Zinciri',
      kazanim: 'MEB Web Programcılığı: Sunucu tarafı PHP ile çok dallı başarı değerlendirme kuralı yazar.',
      goal: '$ort = 88; için >= 85 ise "Takdir", >= 70 ise "Tesekkur", değilse "Belgesiz" yazdıran PHP kodu yaz.',
      visualTarget: '$ort = 88 için çıktı: "Takdir".',
      desc: '$ort = 88; değişkenini if/elseif/else ile değerlendirip 85 üstünde "Takdir", 70 üstünde "Tesekkur" yazdır.',
      theory: 'Çok dallı koşullarda en yüksek eşikten (85) aşağıya doğru sıralama yapmak mantık çakışmalarını önler.',
      tasks: [
        '1. $ort = 88; değişkenini tanımla.',
        '2. if ($ort >= 85) ve elseif ($ort >= 70) dallarını kur.',
        '3. Uygun belge adını ("Takdir") echo ile yazdır.'
      ],
      hints: [
        'İlk koşul olarak $ort >= 85 yazmalısın.',
        '85–100 arası için "Takdir", 70–84 arası için "Tesekkur" kullan.',
        'Sonucu echo "Takdir"; ile yazdır.'
      ],
      hint: 'if ($ort >= 85) { echo "Takdir"; } elseif ($ort >= 70) { echo "Tesekkur"; } else { echo "Belgesiz"; }',
      example: '$p = 90;\nif ($p >= 85) {\n  echo "Takdir";\n}',
      exampleResult: 'Takdir',
      starter: '$ort = 88;\n// >=85 Takdir, >=70 Tesekkur, aksi Belgesiz yazdır\n',
      solution: '$ort = 88;\nif ($ort >= 85) {\n  echo "Takdir";\n} else {\n  if ($ort >= 70) {\n    echo "Tesekkur";\n  } else {\n    echo "Belgesiz";\n  }\n}',
      altSolution: '$ort = 88;\n$sonuc = "Belgesiz";\nif ($ort >= 70) {\n  $sonuc = "Tesekkur";\n}\nif ($ort >= 85) {\n  $sonuc = "Takdir";\n}\necho $sonuc;',
      rubric: ['Koşul eşiği >= 85 doğru', 'elseif/else yapısı kuruldu', 'Çıktı "Takdir"'],
      check(code, out) { return /if\s*\(/.test(code) && /85/.test(code) && String(out || '').trim() === 'Takdir'; }
    },
    {
      id: 'p4-php-factorial', batch: 'batch-4', title: 'PHP Faktöriyel (5!) Çarpım Döngüsü', cat: 'PHP', modId: 'php', mode: 'php', color: '#4f46e5',
      level: 'İleri', duration: '25 dk', prereq: 'PHP for Döngüsü ve Çarpım Biriktirme',
      kazanim: 'MEB Web Programcılığı: Çarpım biriktirme (accumulator = 1) deseniyle faktöriyel hesaplar.',
      goal: '1’den 5’e kadar sayıların çarpımını (5! = 120) PHP for döngüsüyle hesaplayıp echo ile yazdır.',
      visualTarget: 'Çıktı: 120 (1 × 2 × 3 × 4 × 5).',
      desc: '$f = 1; başlangıcıyla for ($i = 1; $i <= 5; $i++) döngüsünde 5! (120) değerini hesaplayıp yazdır.',
      theory: 'Toplama döngüsünde etkisiz eleman 0, çarpma döngüsünde (faktöriyel/kuvvet) etkisiz eleman 1 olarak başlatılır.',
      tasks: [
        '1. Çarpım biriktiricisi için $f = 1; tanımla.',
        '2. for ($i = 1; $i <= 5; $i++) içinde $f = $f * $i; uygula.',
        '3. Döngü sonunda $f değerini (120) echo ile yazdır.'
      ],
      hints: [
        'Çarpma işleminin etkisiz elemanı 1 olduğu için $f = 1; ile başla.',
        '1 * 2 * 3 * 4 * 5 = 120 olmalıdır.',
        'Döngü bittikten sonra echo $f; yaz.'
      ],
      hint: '$f = 1; for ($i = 1; $i <= 5; $i++) { $f = $f * $i; } echo $f;',
      example: '$p = 1;\nfor ($i = 1; $i <= 4; $i++) {\n  $p = $p * $i;\n}\necho $p;',
      exampleResult: '24',
      starter: '$f = 1;\n// 1..5 çarpımını (5!) hesapla ve yazdır\n',
      solution: '$f = 1;\nfor ($i = 1; $i <= 5; $i++) {\n  $f = $f * $i;\n}\necho $f;',
      altSolution: '$sonuc = 1;\nfor ($k = 2; $k <= 5; $k++) {\n  $sonuc = $sonuc * $k;\n}\necho $sonuc;',
      rubric: ['Etkisiz eleman 1 ile başlatıldı', 'for döngüsü 5’e kadar çalışır', 'Çıktı 120 doğrulandı'],
      check(code, out) { return /for\s*\(/.test(code) && /\*/.test(code) && String(out || '').trim() === '120'; }
    },

    /* ===================== 11. JAVA (2 Çok Aşamalı Proje) ===================== */
    {
      id: 'p4-java-shipping', batch: 'batch-4', title: 'Java Dinamik Kargo Ücreti Hesaplayıcı', cat: 'Java', modId: 'java', mode: 'java', color: '#ea580c',
      level: 'Orta', duration: '20 dk', prereq: 'Java Değişkenler ve Koşullu Aritmetik',
      kazanim: 'MEB Nesne Tabanlı Programlama: Ağırlık eşiğine göre kademeli kargo tarifesi hesaplar.',
      goal: 'int kg = 7; için ilk 5 kg 60 TL, 5 kg üstü her kg için +15 TL ekleyen Java kodunu yaz ve toplamı (90) yazdır.',
      visualTarget: 'kg = 7 için çıktı: 90 (60 + 2 * 15 = 90).',
      desc: 'int kg = 7; için 5 kg’a kadar 60 TL, 5 kg fazlası her kg için +15 TL ekleyerek 90 sonucunu yazdır.',
      theory: 'Kademeli tarifelerde eşik değerini aşan fark (kg - 5) ayrı hesaplanarak doğru fiyatlandırma yapılır.',
      tasks: [
        '1. int kg = 7; ve int ucret = 60; başlangıç değerlerini tanımla.',
        '2. if (kg > 5) bloğunda (kg - 5) * 15 ek ücreti ucret’e ekle.',
        '3. Toplam ücreti (90) System.out.println(ucret); ile yazdır.'
      ],
      hints: [
        '7 kg için 5 kg üstü fazlalık 7 - 5 = 2 kg’dır.',
        '2 × 15 = 30 TL eklenir; 60 + 30 = 90 TL olur.',
        'if (kg > 5) koşulunu mutlaka kodda kullan.'
      ],
      hint: 'int ucret = 60; if (kg > 5) { ucret = ucret + (kg - 5) * 15; } System.out.println(ucret);',
      example: 'int kg = 6;\nint u = 60;\nif (kg > 5) {\n  u = u + (kg - 5) * 15;\n}\nSystem.out.println(u);',
      exampleResult: '75',
      starter: 'int kg = 7;\nint ucret = 60;\n// kg > 5 ise her fazla kg için +15 ekle\n',
      solution: 'int kg = 7;\nint ucret = 60;\nif (kg > 5) {\n  ucret = ucret + (kg - 5) * 15;\n}\nSystem.out.println(ucret);',
      altSolution: 'int kg = 7;\nint toplam = 60;\nif (kg > 5) {\n  int fazla = kg - 5;\n  toplam = toplam + fazla * 15;\n}\nSystem.out.println(toplam);',
      rubric: ['if (kg > 5) koşulu kuruldu', 'Fazla ağırlık (kg - 5) doğru hesaplandı', 'Çıktı 90 doğrulandı'],
      check(code, out) { return /if\s*\(/.test(code) && String(out || '').trim() === '90'; }
    },
    {
      id: 'p4-java-oddsum', batch: 'batch-4', title: 'Java Tek Sayılar Toplamı ve Sayacı (1–19)', cat: 'Java', modId: 'java', mode: 'java', color: '#ea580c',
      level: 'İleri', duration: '25 dk', prereq: 'Java for Döngüsü ve Mod (%)',
      kazanim: 'MEB Nesne Tabanlı Programlama: 1–19 aralığındaki tek sayıların adedini ve toplamını döngüyle bulur.',
      goal: '1’den 19’a kadar tek sayıların adedini (10) ve toplamını (100) hesaplayıp iki satırda yazdır.',
      visualTarget: 'İlk satır: 10, İkinci satır: 100 (ilk 10 tek sayının toplamı = 10² = 100).',
      desc: 'for (int i = 1; i <= 19; i++) içinde i % 2 != 0 olanların adedini (10) ve toplamını (100) yazdır.',
      theory: 'Matematikte ilk n tek sayının toplamı her zaman n²’ye eşittir (10² = 100); bu kural algoritmanın doğruluğunu hızlıca kontrol etmeyi sağlar.',
      tasks: [
        '1. int adet = 0; ve int toplam = 0; sayaçlarını başlat.',
        '2. for (int i = 1; i <= 19; i++) içinde tek sayı koşulunu (i % 2 != 0 veya == 1) kontrol et.',
        '3. Döngü sonunda adet (10) ve toplam (100) değerlerini yazdır.'
      ],
      hints: [
        'Tek sayı kontrolü için i % 2 == 1 veya i % 2 != 0 kullanabilirsin.',
        '1+3+5+...+19 = 100 ve toplam 10 adet tek sayı vardır.',
        'Önce adet (10), sonra toplam (100) yazdır.'
      ],
      hint: 'for (int i = 1; i <= 19; i++) içinde if (i % 2 == 1) ile say ve topla; 10 ve 100 yazdır.',
      example: 'int s = 0;\nfor (int i = 1; i <= 5; i++) {\n  if (i % 2 == 1) {\n    s = s + i;\n  }\n}\nSystem.out.println(s);',
      exampleResult: '9',
      starter: 'int adet = 0;\nint toplam = 0;\n// 1..19 arası tek sayıları say ve topla\n',
      solution: 'int adet = 0;\nint toplam = 0;\nfor (int i = 1; i <= 19; i++) {\n  if (i % 2 == 1) {\n    adet = adet + 1;\n    toplam = toplam + i;\n  }\n}\nSystem.out.println(adet);\nSystem.out.println(toplam);',
      altSolution: 'int c = 0;\nint t = 0;\nfor (int i = 1; i <= 19; i++) {\n  if (i % 2 != 0) {\n    c = c + 1;\n    t = t + i;\n  }\n}\nSystem.out.println(c);\nSystem.out.println(t);',
      rubric: ['1–19 döngüsü doğru', 'Mod 2 tek sayı filtresi doğru', 'Çıktı 10 ve 100'],
      check(code, out) { return /for\s*\(/.test(code) && /%\s*2/.test(code) && String(out || '').trim() === '10\n100'; }
    },

    /* ===================== 12. KOTLIN (2 Çok Aşamalı Proje) ===================== */
    {
      id: 'p4-kt-temp-conv', batch: 'batch-4', title: 'Kotlin Celsius-Fahrenheit Dönüşüm Fonksiyonu', cat: 'Kotlin', modId: 'kotlin', mode: 'kotlin', color: '#9333ea',
      level: 'Orta', duration: '20 dk', prereq: 'Kotlin fun Fonksiyonlar ve Aritmetik',
      kazanim: 'MEB Mobil Uygulama Geliştirme: Parametreli Kotlin dönüşüm fonksiyonu yazar ve çoklu girdide doğrular.',
      goal: 'fahrenheit(c) = c * 9 / 5 + 32 fonksiyonunu Kotlin ile yazıp 0°C (32) ve 25°C (77) değerlerini test et.',
      visualTarget: 'İlk satır: 32, İkinci satır: 77.',
      desc: 'fun fahrenheit(c: Int): Int fonksiyonunu yaz ve 0 (32) ile 25 (77) için çıktıları println() ile yazdır.',
      theory: 'Tam sayı dönüşümünde önce 9 ile çarpıp sonra 5’e bölmek (c * 9 / 5 + 32) sıfırlanma hatasını önler.',
      tasks: [
        '1. fun fahrenheit(c: Int): Int fonksiyonunu tanımla.',
        '2. Gövdede return c * 9 / 5 + 32 hesaplamasını döndür.',
        '3. Fonksiyonu 0 ve 25 değerleriyle çağırıp 32 ve 77 yazdır.'
      ],
      hints: [
        'Formül: c * 9 / 5 + 32.',
        '0 * 9 / 5 + 32 = 32 ve 25 * 9 / 5 + 32 = 77 olmalıdır.',
        'İki ayrı println(fahrenheit(...)) satırı yaz.'
      ],
      hint: 'fun fahrenheit(c: Int): Int { return c * 9 / 5 + 32 } ve 0 ile 25 için çağır.',
      example: 'fun ikiKat(x: Int): Int {\n  return x * 2\n}\nprintln(ikiKat(6))',
      exampleResult: '12',
      starter: 'fun fahrenheit(c: Int): Int {\n  return 0\n}\nprintln(fahrenheit(0))\nprintln(fahrenheit(25))',
      solution: 'fun fahrenheit(c: Int): Int {\n  return c * 9 / 5 + 32\n}\nprintln(fahrenheit(0))\nprintln(fahrenheit(25))',
      altSolution: 'fun fahrenheit(c: Int): Int {\n  val f = (c * 9) / 5 + 32\n  return f\n}\nprintln(fahrenheit(0))\nprintln(fahrenheit(25))',
      rubric: ['fun fahrenheit tanımlı', 'Formül önceliği doğru', 'Çıktı 32 ve 77'],
      check(code, out) { return /fun\s+fahrenheit/.test(code) && String(out || '').trim() === '32\n77'; }
    },
    {
      id: 'p4-kt-cubes', batch: 'batch-4', title: 'Kotlin Küpler Toplamı (1..4) Fonksiyon Zinciri', cat: 'Kotlin', modId: 'kotlin', mode: 'kotlin', color: '#9333ea',
      level: 'İleri', duration: '25 dk', prereq: 'Kotlin fun ve for (i in 1..N)',
      kazanim: 'MEB Mobil Uygulama Geliştirme: Yardımcı matematik fonksiyonunu aralık döngüsüyle birleştirir.',
      goal: 'kup(n) fonksiyonunu yaz ve 1..4 sayılarının küpleri toplamını (1+8+27+64 = 100) "KupToplam: 100" olarak yazdır.',
      visualTarget: 'Çıktı: "KupToplam: 100".',
      desc: 'fun kup(n: Int): Int yaz, for (i in 1..4) ile küpleri toplayıp println("KupToplam: $toplam") ile 100 sonucunu yazdır.',
      theory: '1³+2³+3³+4³ = (1+2+3+4)² = 100 özdeşliği, fonksiyon + döngü sonuçlarını zihinden doğrulamak için harika bir testtir.',
      tasks: [
        '1. fun kup(n: Int): Int { return n * n * n } fonksiyonunu yaz.',
        '2. for (i in 1..4) döngüsünde toplam = toplam + kup(i) biriktir.',
        '3. println("KupToplam: $toplam") ile "KupToplam: 100" yazdır.'
      ],
      hints: [
        'Bir sayının küpü n * n * n olarak hesaplanır.',
        '1 + 8 + 27 + 64 = 100 sonucunu bulmalısın.',
        'Metin şablonu: println("KupToplam: $toplam").'
      ],
      hint: 'fun kup(n: Int) + for (i in 1..4) + println("KupToplam: $toplam") yaz.',
      example: 'fun kup(n: Int): Int {\n  return n * n * n\n}\nprintln(kup(3))',
      exampleResult: '27',
      starter: 'fun kup(n: Int): Int {\n  return 0\n}\nvar toplam = 0\n// 1..4 küplerini topla ve "KupToplam: $toplam" yazdır\n',
      solution: 'fun kup(n: Int): Int {\n  return n * n * n\n}\nvar toplam = 0\nfor (i in 1..4) {\n  toplam = toplam + kup(i)\n}\nprintln("KupToplam: $toplam")',
      altSolution: 'fun kup(n: Int): Int {\n  return n * n * n\n}\nvar t = 0\nfor (x in 1..4) {\n  t = t + kup(x)\n}\nprintln("KupToplam: $t")',
      rubric: ['fun kup doğru çalışır', '1..4 aralığı gezildi', 'Çıktı "KupToplam: 100"'],
      check(code, out) { return /fun\s+kup/.test(code) && /1\s*\.\.\s*4/.test(code) && String(out || '').trim() === 'KupToplam: 100'; }
    },

    /* ===================== 13. MOBİL UYGULAMALAR (2 Çok Aşamalı Proje) ===================== */
    {
      id: 'p4-mob-bottomnav', batch: 'batch-4', title: 'Alt Sekme Çubuklu (Bottom Nav) Mobil Ekran', cat: 'Mobil Uygulamalar', modId: 'mobile', mode: 'html', color: '#059669',
      level: 'Orta', duration: '25 dk', prereq: 'Mobil Gezinme Mimarisi ve Flexbox',
      kazanim: 'MEB Mobil Uygulamalar: Başparmak erişim bölgesine uygun 4 sekmeli alt gezinme çubuğu tasarlar.',
      goal: 'Ana içerik alanı (<main>) ve en altta 4 gezinme düğmesi içeren <nav> alt çubuklu mobil uygulama kabuğu tasarla.',
      visualTarget: '<main> içinde <h2> başlık + içerik kartı ve <nav> içinde display: flex/grid ile dizilmiş 4 <button> veya <a>.',
      desc: '<main> içinde <h2> başlık ve altta display: flex/grid kullanan <nav> içinde en az 4 sekme (<button> veya <a>) oluştur.',
      theory: 'Mobil uygulamalarda alt gezinme çubuğu (Bottom Navigation) tek elle kullanımda en sık gidilen 3–5 ana ekrana hızlı erişim sağlar.',
      tasks: [
        '1. <main> içinde <h2> ekran başlığı ve kısa bir özet kartı oluştur.',
        '2. Alt kısma display: flex veya grid kullanan <nav> çubuğu ekle.',
        '3. <nav> içine Ana Sayfa, Dersler, Görevler ve Profil olmak üzere en az 4 düğme/bağlantı koy.'
      ],
      hints: [
        '<nav style="display:grid;grid-template-columns:repeat(4,1fr)"> ile 4 eşit sekme oluşturabilirsin.',
        'Her sekme için <button> veya <a> etiketi kullan.',
        'Üstte <main> içinde <h2> başlığı unutma.'
      ],
      hint: '<main><h2>...</h2></main> ve <nav style="display:flex"> içinde 4 sekme düğmesi yaz.',
      example: '<main><h2>Uygulama</h2></main><nav style="display:flex"><button>Ev</button><button>Ders</button><button>Test</button><button>Profil</button></nav>',
      starter: '<main style="padding:14px">\n  <h2>Mobil Ana Ekran</h2>\n</main>\n<!-- 4 sekmeli alt <nav> ekle -->\n',
      solution: '<main style="padding:16px;font-family:system-ui">\n  <h2>LittleCode Mobil</h2>\n  <p>Bugünkü hedefin: 2 kodlama görevi tamamla.</p>\n</main>\n<nav style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:10px;background:#f1f5f9;border-top:1px solid #cbd5e1">\n  <button type="button">Ana Sayfa</button>\n  <button type="button">Dersler</button>\n  <button type="button">Görevler</button>\n  <button type="button">Profil</button>\n</nav>',
      altSolution: '<main><h2>Okul Mobil</h2></main><nav style="display:flex;justify-content:space-around"><a href="#a">Ev</a><a href="#b">Ders</a><a href="#c">Ödev</a><a href="#d">Ben</a></nav>',
      rubric: ['<main> ve <h2> mevcut', '<nav> içinde flex/grid kullanıldı', 'En az 4 alt sekme düğmesi var'],
      check(code) { const d = new DOMParser().parseFromString(code, 'text/html'); return !!(d.querySelector('main h2') && /display\s*:\s*(grid|flex)/i.test(code) && d.querySelectorAll('nav button, nav a').length >= 4); }
    },
    {
      id: 'p4-mob-settings', batch: 'batch-4', title: 'Mobil Uygulama Ayarlar ve Bildirim Ekranı', cat: 'Mobil Uygulamalar', modId: 'mobile', mode: 'html', color: '#059669',
      level: 'İleri', duration: '25 dk', prereq: 'Mobil Ayar Satırları ve Erişilebilir Form Kontrolleri',
      kazanim: 'MEB Mobil Uygulamalar: Tercih anahtarları ve tema seçimi içeren kullanıcı ayarları ekranı geliştirir.',
      goal: 'En az 2 onay anahtarı (checkbox), dil/tema seçimi (<select>) ve Kaydet düğmesi içeren mobil ayarlar ekranı kur.',
      visualTarget: '<h2> Ayarlar, 2+ <label><input type="checkbox">, 1 <select> (2+ option) ve 1 <button>.',
      desc: 'Başlık (<h2>), en az 2 <label> içinde checkbox, bir <select> (≥2 option) ve <button> içeren mobil ayarlar ekranı tasarla.',
      theory: 'Mobil ayar ekranlarında tercihler mantıksal gruplara ayrılır ve her seçenek geniş dokunma alanlı <label> ile sarılır.',
      tasks: [
        '1. <h2> Ayarlar başlığı ekle.',
        '2. Bildirimler ve Koyu Tema gibi en az 2 <label><input type="checkbox"> satırı ekle.',
        '3. Yazı boyutu/tema için <select> (en az 2 <option>) ve Kaydet <button> ekle.'
      ],
      hints: [
        'Her anahtar satırını <label style="display:flex;justify-content:space-between"> içine koyabilirsin.',
        '<select> içinde en az 2 <option> bulunsun.',
        'Altta ayarları kaydetmek için <button> ekle.'
      ],
      hint: '<h2>, 2 <label><input type="checkbox">, <select>(2 option) ve <button> ekle.',
      example: '<h2>Ayarlar</h2><label><input type="checkbox">Ses</label><label><input type="checkbox">Bildirim</label><select><option>Açık</option><option>Koyu</option></select><button>Kaydet</button>',
      starter: '<section style="padding:14px">\n  <h2>Uygulama Ayarları</h2>\n</section>',
      solution: '<section style="padding:16px;font-family:system-ui;display:grid;gap:12px">\n  <h2>Uygulama Ayarları</h2>\n  <label><input type="checkbox" checked> Ders hatırlatıcı bildirimleri</label>\n  <label><input type="checkbox"> Otomatik çevrimdışı önbellek</label>\n  <label>Tema Seçimi <select><option>Açık Tema</option><option>Koyu Tema</option></select></label>\n  <button type="button" style="padding:10px;background:#059669;color:#fff;border:0;border-radius:8px">Ayarları Kaydet</button>\n</section>',
      altSolution: '<main><h2>Tercihler</h2><label><input type="checkbox">A</label><label><input type="checkbox">B</label><select><option>TR</option><option>EN</option></select><button>Uygula</button></main>',
      rubric: ['En az 2 erişilebilir checkbox satırı', 'En az 2 seçenekli <select>', 'Kaydet düğmesi eklendi'],
      check(code) { const d = new DOMParser().parseFromString(code, 'text/html'); return !!(d.querySelector('h2') && d.querySelectorAll('label input[type="checkbox"]').length >= 2 && d.querySelectorAll('select option').length >= 2 && d.querySelector('button')); }
    },

    /* ===================== 14. TEKNİK RESİM (2 Çok Aşamalı Proje) ===================== */
    {
      id: 'p4-draw-motor-mount', batch: 'batch-4', title: 'NEMA-17 Step Motor Montaj Plakası', cat: 'Teknik Resim', modId: 'drawing', mode: 'drawing', color: '#0284c7',
      level: 'Orta', duration: '20 dk', prereq: 'Teknik Resim Standart Flans Ölçüleri',
      kazanim: 'MEB Teknik Resim: NEMA-17 motor merkez kılavuz çapına uygun montaj plakası ölçülendirir.',
      goal: 'NEMA-17 step motorun Ø22 mm merkez kılavuz çıkıntısı için 60×60 mm kare montaj plakası çiz.',
      visualTarget: '60×60 mm kare plaka, merkezde Ø22 mm kılavuz deliği.',
      desc: 'genislik=60, yukseklik=60 ve delik=22 parametreleriyle NEMA-17 montaj plakasını oluştur.',
      theory: 'NEMA-17 step motorların standart kılavuz halkası Ø22 mm çapındadır; montaj plakasının simetrik eksenle çizilmesi titreşimi azaltır.',
      tasks: [
        '1. Plaka genişliğini 60 mm ve yüksekliğini 60 mm olarak belirle.',
        '2. Merkez kılavuz açıklığını delik=22 mm ayarla.',
        '3. Çıktının 60×60;22 olduğunu teknik önizlemede doğrula.'
      ],
      hints: [
        'Kare montaj plakası için genislik=60 ve yukseklik=60 gir.',
        'NEMA-17 merkez halka çapı 22 mm’dir (delik=22).',
        '3 parametreyi alt alta yaz.'
      ],
      hint: 'genislik=60, yukseklik=60 ve delik=22 yaz.',
      example: 'genislik=55\nyukseklik=55\ndelik=20',
      starter: 'genislik=40\nyukseklik=40\ndelik=10',
      solution: 'genislik=60\nyukseklik=60\ndelik=22',
      altSolution: '// NEMA-17 Plaka\ngenislik=60\nyukseklik=60\ndelik=22',
      rubric: ['60×60 mm kare plaka', 'Ø22 mm NEMA-17 merkez deliği', 'Teknik çizim doğrulandı'],
      check(code, out) { return String(out || '').trim() === '60×60;22'; }
    },
    {
      id: 'p4-draw-camera-plate', batch: 'batch-4', title: 'Raspberry Pi Kamera Modülü Ön Plakası', cat: 'Teknik Resim', modId: 'drawing', mode: 'drawing', color: '#0284c7',
      level: 'İleri', duration: '20 dk', prereq: 'Optik Açıklık ve Panel Ölçülendirme',
      kazanim: 'MEB Teknik Resim: Optik sensör merceği için et kalınlığı korumalı ön panel ölçülendirir.',
      goal: '85×50 mm kamera ön kapağı üzerinde Ø14 mm lens açıklığı çiz.',
      visualTarget: '85 mm genişlik, 50 mm yükseklik, merkezde Ø14 mm lens deliği.',
      desc: 'genislik=85, yukseklik=50 ve delik=14 parametreleriyle kamera ön plakasını oluştur.',
      theory: 'Kamera lens açıklığında mercek görüş açısını (FOV) daraltmamak için yeterli çap ve merkez simetrisi şarttır.',
      tasks: [
        '1. Ön kapak ölçülerini genislik=85 ve yukseklik=50 mm ayarla.',
        '2. Mercek açıklığını delik=14 mm olarak belirle.',
        '3. Teknik önizlemede 85×50;14 çıktısını doğrula.'
      ],
      hints: [
        'Genişlik 85, yükseklik 50 ve delik 14 mm’dir.',
        'Parametre adlarında Türkçe karakter kullanma (genislik, yukseklik, delik).',
        'Üç satırda değerleri eşitle.'
      ],
      hint: 'genislik=85, yukseklik=50 ve delik=14 yaz.',
      example: 'genislik=80\nyukseklik=45\ndelik=12',
      starter: 'genislik=60\nyukseklik=35\ndelik=8',
      solution: 'genislik=85\nyukseklik=50\ndelik=14',
      altSolution: '# Kamera Plakasi\ngenislik=85\nyukseklik=50\ndelik=14',
      rubric: ['85×50 mm panel ölçüsü doğru', 'Ø14 mm lens açıklığı', 'Önizleme doğrulandı'],
      check(code, out) { return String(out || '').trim() === '85×50;14'; }
    },

    /* ===================== 15. FUSION 360 (2 Çok Aşamalı Proje) ===================== */
    {
      id: 'p4-fus-battery-case', batch: 'batch-4', title: '18650 Pil Yuvası 3B Koruma Kutusu', cat: 'Fusion 360', modId: 'fusion', mode: 'fusion', color: '#ea580c',
      level: 'Orta', duration: '20 dk', prereq: 'Fusion 360 Katı Kutu ve Montaj Toleransı',
      kazanim: 'MEB 3B Tasarım: Silindirik batarya ölçüsüne duvar payı ekleyerek 3B baskı kutusu modeller.',
      goal: 'Çift 18650 pil tutucu için 78×44×26 mm 3B baskı kutusu bloğunu oluştur.',
      visualTarget: '78 × 44 × 26 mm izometrik kutu bloğu.',
      desc: 'genislik=78, derinlik=44 ve yukseklik=26 parametreleriyle pil muhafazasını modelle.',
      theory: '18650 piller 65 mm uzunluk ve 18 mm çapa sahiptir; çift pil tutucu + 2 mm duvar kalınlığı için 78×44×26 mm güvenli dış zarf sağlar.',
      tasks: [
        '1. Uzunluk payıyla genislik=78 mm belirle.',
        '2. İki pil yan yana eni için derinlik=44 mm ayarla.',
        '3. Kapak payı dahil yukseklik=26 mm verip 3B modeli doğrula.'
      ],
      hints: [
        'Parametre adları genislik, derinlik ve yukseklik şeklindedir.',
        'Hedef ölçüler 78, 44 ve 26 mm’dir.',
        'Çıktıda 78×44×26 görünmelidir.'
      ],
      hint: 'genislik=78, derinlik=44 ve yukseklik=26 yaz.',
      example: 'genislik=76\nderinlik=42\nyukseklik=24',
      starter: 'genislik=60\nderinlik=30\nyukseklik=18',
      solution: 'genislik=78\nderinlik=44\nyukseklik=26',
      altSolution: '// 18650 Pil Kutusu\ngenislik=78\nderinlik=44\nyukseklik=26',
      rubric: ['78×44×26 mm dış zarf doğru', '3B hacim hesaplandı', 'İzometrik önizleme üretildi'],
      check(code, out) { return String(out || '').trim() === '78×44×26'; }
    },
    {
      id: 'p4-fus-cable-org', batch: 'batch-4', title: 'Masa Kenarı Kablo Düzenleyici Bloğu', cat: 'Fusion 360', modId: 'fusion', mode: 'fusion', color: '#ea580c',
      level: 'İleri', duration: '25 dk', prereq: 'Ergonomik 3B Ürün Ölçülendirme',
      kazanim: 'MEB 3B Modelleme: Günlük kullanım aparatları için dar, uzun 3B baskı geometrisi tasarlar.',
      goal: '5 USB kablosunu tutacak 95×28×20 mm masaüstü kablo düzenleyici tabanını modelle.',
      visualTarget: '95 × 28 × 20 mm uzun ince kablo düzenleyici bloğu.',
      desc: 'genislik=95, derinlik=28 ve yukseklik=20 parametreleriyle kablo düzenleyici bloğunu oluştur.',
      theory: '5 kablo yuvası arasında en az 15–18 mm merkez aralığı bırakmak için 95 mm genişlik ergonomi sağlar.',
      tasks: [
        '1. 5 kanal yerleşimi için genislik=95 mm tanımla.',
        '2. Masa kenarı uyumu için derinlik=28 mm ayarla.',
        '3. Kablo kanal yüksekliği için yukseklik=20 mm belirle.'
      ],
      hints: [
        'Genişlik 95, derinlik 28, yükseklik 20 mm olmalıdır.',
        'Üç parametreyi satır satır yaz.',
        'Önizlemede 95×28×20 çıktısını kontrol et.'
      ],
      hint: 'genislik=95, derinlik=28 ve yukseklik=20 yaz.',
      example: 'genislik=90\nderinlik=25\nyukseklik=18',
      starter: 'genislik=50\nderinlik=20\nyukseklik=12',
      solution: 'genislik=95\nderinlik=28\nyukseklik=20',
      altSolution: '# Kablo Duzenleyici\ngenislik=95\nderinlik=28\nyukseklik=20',
      rubric: ['95×28×20 mm oranlar doğru', '5 kanallı ergonomi', 'Katı model doğrulandı'],
      check(code, out) { return String(out || '').trim() === '95×28×20'; }
    },

    /* ===================== 16. BLENDER (2 Çok Aşamalı Proje) ===================== */
    {
      id: 'p4-bl-tower', batch: 'batch-4', title: '3B Gözetleme Kulesi Ana Gövde Bloğu', cat: 'Blender', modId: 'blender', mode: 'blender', color: '#f97316',
      level: 'Orta', duration: '20 dk', prereq: 'Blender Eksen Ölçekleme ve Materyal',
      kazanim: 'MEB 3B Oyun Tasarımı: Dikey mimari blokaj (greyboxing) için X-Y-Z eksen oranlarını belirler.',
      goal: 'Kare tabanlı ve yüksek bir 3B kule gövdesi (38×38×120, mavi) oluştur.',
      visualTarget: '38 × 38 × 120 birim kule bloğu, mavi materyal.',
      desc: 'x=38, y=38, z=120 ve renk=mavi parametreleriyle 3B kule ana gövdesini modelle.',
      theory: 'Oyun haritası blokajında (greyboxing) kule gibi nirengi noktaları önce basit prizmalarla oranlanarak oyuncu görüş hattı test edilir.',
      tasks: [
        '1. Kare kule tabanı için x=38 ve y=38 belirle.',
        '2. Kule yüksekliği için z=120 ayarla.',
        '3. Materyal rengini renk=mavi olarak uygula.'
      ],
      hints: [
        'Kare taban için x ve y eşit (38) olmalıdır.',
        'Dikey yükseklik z=120, renk=mavi gir.',
        'Beklenen çıktı 38×38×120;mavi.'
      ],
      hint: 'x=38, y=38, z=120 ve renk=mavi yaz.',
      example: 'x=35\ny=35\nz=100\nrenk=mavi',
      starter: 'x=40\ny=40\nz=40\nrenk=turuncu',
      solution: 'x=38\ny=38\nz=120\nrenk=mavi',
      altSolution: '// Gozetleme Kulesi\nx=38\ny=38\nz=120\nrenk=mavi',
      rubric: ['38×38 kare taban', 'z=120 kule yüksekliği', 'Mavi materyal uygulandı'],
      check(code, out) { return String(out || '').trim() === '38×38×120;mavi'; }
    },
    {
      id: 'p4-bl-stage', batch: 'batch-4', title: '3B Robot Yarışması Arena Platformu', cat: 'Blender', modId: 'blender', mode: 'blender', color: '#f97316',
      level: 'İleri', duration: '20 dk', prereq: 'Blender Sahne Zemini ve Oranlama',
      kazanim: 'MEB 3B Görselleştirme: Geniş yatay platform ve kontrast materyal ile sahne zemini oluşturur.',
      goal: 'Geniş yatay robotik arena platformunu (140×100×12, yesil) Blender sahnesinde modelle.',
      visualTarget: '140 × 100 × 12 birim yatay arena, yeşil materyal.',
      desc: 'x=140, y=100, z=12 ve renk=yesil parametreleriyle 3B arena zeminini oluştur.',
      theory: 'Geniş X-Y tabanı ve düşük Z kalınlığı, sahne üstüne yerleştirilecek robot ve engel modelleri için dengeli zemin referansı sağlar.',
      tasks: [
        '1. Arena eni ve boyu için x=140 ve y=100 belirle.',
        '2. Platform kalınlığı için z=12 ayarla.',
        '3. Saha rengi olarak renk=yesil uygula.'
      ],
      hints: [
        'Zemin bloğunda z değeri küçük (12), x ve y büyük (140, 100) olur.',
        'Renk değeri Türkçe karakter olmadan yesil yazılır.',
        'Çıktı 140×100×12;yesil olmalıdır.'
      ],
      hint: 'x=140, y=100, z=12 ve renk=yesil yaz.',
      example: 'x=120\ny=90\nz=10\nrenk=yesil',
      starter: 'x=50\ny=50\nz=50\nrenk=mor',
      solution: 'x=140\ny=100\nz=12\nrenk=yesil',
      altSolution: '# Robot Arenasi\nx=140\ny=100\nz=12\nrenk=yesil',
      rubric: ['140×100 geniş arena tabanı', 'z=12 kalınlık', 'Yeşil materyal doğrulandı'],
      check(code, out) { return String(out || '').trim() === '140×100×12;yesil'; }
    },

    /* ===================== 17. PHOTOSHOP (2 Çok Aşamalı Proje) ===================== */
    {
      id: 'p4-ps-cyber', batch: 'batch-4', title: 'Siber Güvenlik Semineri Neon Afiş Tonlaması', cat: 'Photoshop', modId: 'photoshop', mode: 'photoshop', color: '#2563eb',
      level: 'Orta', duration: '20 dk', prereq: 'Photoshop Katman Opaklığı ve Kontrast',
      kazanim: 'MEB Grafik ve Animasyon: Teknoloji temalı afiş için soğuk renk derecelendirmesi yapar.',
      goal: 'Siber güvenlik afişinde opaklik=35, parlaklik=92, kontrast=130 ve renk=mor ayarlarıyla neon atmosfer kur.',
      visualTarget: 'Opaklık %35, Parlaklık %92, Kontrast %130, Mor katman.',
      desc: 'opaklik=35, parlaklik=92, kontrast=130 ve renk=mor parametreleriyle seminer afişini derecelendir.',
      theory: 'Hafif düşük parlaklık (%90–95) ile yüksek kontrast (%125–135) mor tonla birleştiğinde siber teknoloji estetiği oluşturur.',
      tasks: [
        '1. Katman opaklığını 35 olarak ayarla.',
        '2. Parlaklığı 92, kontrastı 130 düzeyine getir.',
        '3. Katman rengini renk=mor seçip önizlemeyi doğrula.'
      ],
      hints: [
        'Parametre adları opaklik, parlaklik, kontrast, renk şeklindedir.',
        'Değerler sırasıyla 35, 92, 130 ve mor’dur.',
        'Çıktı 35;92;130;mor olmalıdır.'
      ],
      hint: 'opaklik=35, parlaklik=92, kontrast=130 ve renk=mor yaz.',
      example: 'opaklik=30\nparlaklik=95\nkontrast=125\nrenk=mor',
      starter: 'opaklik=50\nparlaklik=100\nkontrast=100\nrenk=mavi',
      solution: 'opaklik=35\nparlaklik=92\nkontrast=130\nrenk=mor',
      altSolution: '// Siber Guvenlik Afisi\nopaklik=35\nparlaklik=92\nkontrast=130\nrenk=mor',
      rubric: ['Opaklık %35', 'Parlaklık %92 & Kontrast %130', 'Mor katman doğrulandı'],
      check(code, out) { return String(out || '').trim() === '35;92;130;mor'; }
    },
    {
      id: 'p4-ps-vintage', batch: 'batch-4', title: 'Sıcak Gün Batımı Fotoğraf Derecelendirme', cat: 'Photoshop', modId: 'photoshop', mode: 'photoshop', color: '#2563eb',
      level: 'İleri', duration: '20 dk', prereq: 'Photoshop Sıcak Tonlama ve Pozlama Dengesi',
      kazanim: 'MEB Grafik ve Animasyon: Sıcak renk katmanı ve dengeli parlaklıkla fotoğraf atmosferi oluşturur.',
      goal: 'Gün batımı fotoğrafı için opaklik=24, parlaklik=112, kontrast=114 ve renk=turuncu ayarlarını uygula.',
      visualTarget: 'Opaklık %24, Parlaklık %112, Kontrast %114, Turuncu katman.',
      desc: 'opaklik=24, parlaklik=112, kontrast=114 ve renk=turuncu parametreleriyle sıcak gün batımı filtresini oluştur.',
      theory: 'Düşük opaklıklı (%20–25) turuncu katman, parlaklığı hafifçe yükselterek fotoğrafı bozmadan altın saat (golden hour) sıcaklığı verir.',
      tasks: [
        '1. Doğal görünüm için opaklik=24 belirle.',
        '2. Altın saat ışığı için parlaklik=112 ve kontrast=114 ayarla.',
        '3. Sıcak ton olarak renk=turuncu uygula.'
      ],
      hints: [
        'Düşük opaklık (24) fotoğraf detaylarını korur.',
        'Renk parametresi turuncu olmalıdır.',
        'Çıktı 24;112;114;turuncu olmalıdır.'
      ],
      hint: 'opaklik=24, parlaklik=112, kontrast=114 ve renk=turuncu yaz.',
      example: 'opaklik=20\nparlaklik=110\nkontrast=110\nrenk=turuncu',
      starter: 'opaklik=60\nparlaklik=90\nkontrast=90\nrenk=mavi',
      solution: 'opaklik=24\nparlaklik=112\nkontrast=114\nrenk=turuncu',
      altSolution: '# Gun Batimi\nopaklik=24\nparlaklik=112\nkontrast=114\nrenk=turuncu',
      rubric: ['Opaklık %24 doğal dengede', 'Parlaklık %112 & Kontrast %114', 'Turuncu tonlama doğrulandı'],
      check(code, out) { return String(out || '').trim() === '24;112;114;turuncu'; }
    }
  ];

  window.LITTLECODE_EXTRA_PROJECTS.push(...G4);
})();
