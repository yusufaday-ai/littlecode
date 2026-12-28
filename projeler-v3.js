/* LittleCode v3.1 — 17 Alanda Doğrulanmış Proje Paketleri (Grup 1: 17 + Grup 2: 34 = 51 Ek + 4 Temel = 55/170 Proje) */
window.LITTLECODE_PROJECT_BATCHES = [
  {
    id: 'core',
    name: 'Temel Örnek Projeler',
    count: 4,
    status: 'approved',
    date: '2026-12-27',
    techAudit: '4/4 çözüm geçti · 4/4 başlangıç kodu reddedildi',
    eduAudit: '4/4 pedagojik & kazanım kontrolü geçti (HTML, Python, Arduino, Fusion 360)',
    domains: 'HTML, Python, Arduino, Fusion 360'
  },
  {
    id: 'batch-1',
    name: 'Grup 1 — 17 Alan Başlangıç & Orta Paketi',
    count: 17,
    status: 'approved',
    date: '2026-12-28',
    techAudit: '17/17 çözüm gerçek motorlarda geçti · 17/17 başlangıç kodu sahte geçiş vermedi',
    eduAudit: '17/17 amaç, ön bilgi, süre, ipucu ve rubrik kontrolü geçti',
    domains: 'Tüm 17 eğitim alanı (alan başına 1 proje)'
  },
  {
    id: 'batch-2',
    name: 'Grup 2 — 17 Alan Orta & İleri Uygulama Paketi (v3.1)',
    count: 34,
    status: 'pending_teacher',
    date: '2026-12-28',
    techAudit: '34/34 çözüm gerçek tarayıcı motorlarında çalıştırılarak doğrulandı (0 hata)',
    eduAudit: '34/34 yaş/seviye, ön bilgi, rubrik ve MEB kazanım uyumu doğrulandı',
    domains: 'Tüm 17 eğitim alanı (alan başına +2 proje: Orta & İleri)'
  }
];

window.LITTLECODE_EXTRA_PROJECTS = [
  /* ===================== GRUP 1 (17 PROJE) ===================== */
  {
    id: 'p-css-card', batch: 'batch-1', title: 'Duyarlı Kulüp Kartı', cat: 'CSS', modId: 'css', mode: 'css', color: '#264de4',
    level: 'Başlangıç', duration: '15 dk', prereq: 'CSS Kutu Modeli',
    goal: 'Padding, border-radius ve renk kontrastı kullanarak modern bir kart bileşeni stillendir.',
    desc: '.kart sınıfına en az 16px padding, 14px border-radius ve belirgin bir background rengi uygula.',
    theory: 'Kullanıcı arayüzü kartlarında iç boşluk (padding) metnin kenarlara yapışmasını önler, border-radius yumuşak köşeler verir.',
    example: '.kart {\n  padding: 18px;\n  border-radius: 14px;\n  background: #ede9fe;\n}',
    starter: '.kart {\n  padding: 4px;\n}',
    solution: '.kart {\n  padding: 20px;\n  border-radius: 16px;\n  background: #eef2ff;\n  border: 2px solid #6845e5;\n}',
    hint: '.kart bloğunun içine padding: 20px; border-radius: 16px; background: #eef2ff; kurallarını yaz.',
    rubric: ['İç boşluk >= 16px', 'Köşe yuvarlaklığı >= 12px', 'Arka plan rengi tanımlı'],
    check(code) { return /padding\s*:\s*(1[6-9]|[2-9]\d)px/i.test(code) && /border-radius\s*:\s*(1[2-9]|[2-9]\d)px/i.test(code) && /background/i.test(code); }
  },
  {
    id: 'p-js-avg', batch: 'batch-1', title: 'Sınav Ortalaması Hesaplayıcı', cat: 'JavaScript', modId: 'js', mode: 'js', color: '#d97706',
    level: 'Başlangıç', duration: '15 dk', prereq: 'JS Diziler ve Döngüler',
    goal: 'JavaScript dizisindeki notların aritmetik ortalamasını hesaplayıp konsola yazdır.',
    desc: 'notlar = [70, 85, 95, 90] dizisinin ortalamasını (85) console.log() ile yazdır.',
    theory: 'Bir dizideki sayıların toplamını eleman sayısına (notlar.length) bölerek ortalama elde edilir.',
    example: 'const a = [10, 20, 30];\nconsole.log((10 + 20 + 30) / a.length);',
    exampleResult: '20',
    starter: 'const notlar = [70, 85, 95, 90];\nlet toplam = 0;\n// Döngü veya reduce ile toplayıp ortalamayı yazdır\n',
    solution: 'const notlar = [70, 85, 95, 90];\nlet toplam = 0;\nfor (const n of notlar) toplam += n;\nconsole.log(toplam / notlar.length);',
    hint: 'Dizideki tüm sayıları toplayıp notlar.length değerine bölerek console.log() ile yazdır.',
    rubric: ['Dizi elemanları doğru toplanır', 'Ortalama 85 olarak yazdırılır'],
    check(code, out) { return String(out || '').trim().split('\n').pop() === '85'; }
  },
  {
    id: 'p-esp-wifi', batch: 'batch-1', title: 'Akıllı Sera Wi-Fi Düğümü', cat: 'ESP32 IoT', modId: 'esp', mode: 'board', color: '#0284c7',
    level: 'Orta', duration: '20 dk', prereq: 'ESP32 Wi-Fi STA',
    goal: 'ESP32 kartını istasyon (WIFI_STA) modunda okul IoT ağına bağlayacak temel başlatma kodunu yaz.',
    desc: 'WiFi.mode(WIFI_STA); ve WiFi.begin("LittleCodeLab", "12345678"); komutlarıyla istasyon bağlantısını başlat.',
    theory: 'ESP32 IoT sensör düğümleri yerel bir erişim noktasına bağlanırken WIFI_STA (Station) modunu kullanır.',
    example: 'WiFi.mode(WIFI_STA);\nWiFi.begin("OkulAg", "sifre123");',
    exampleResult: 'İstasyon modu • OkulAg',
    starter: '// ESP32 Wi-Fi istasyon bağlantısını tamamla\nWiFi.mode(WIFI_STA);\n',
    solution: 'WiFi.mode(WIFI_STA);\nWiFi.begin("LittleCodeLab", "12345678");',
    hint: 'WiFi.begin("LittleCodeLab", "12345678"); satırını ekle.',
    rubric: ['WIFI_STA modu seçili', 'WiFi.begin() ile ağ adı tanımlı'],
    check(code, out) { return /WiFi\.mode\(\s*WIFI_STA\s*\)/.test(code) && /WiFi\.begin\(\s*"[^"]+"/.test(code) && /İstasyon modu/.test(out); }
  },
  {
    id: 'p-sql-club', batch: 'batch-1', title: 'Kulüp Başarı Raporu', cat: 'SQL Veritabanı', modId: 'sql', mode: 'sql', color: '#7c3aed',
    level: 'Orta', duration: '15 dk', prereq: 'SQL WHERE ve ORDER BY',
    goal: 'Öğrenci tablosundan yüksek notlu öğrencileri sorgulayıp azalan sırada raporla.',
    desc: 'ogrenciler tablosundan notu >= 80 olan öğrencilerin ad ve notu sütunlarını notu DESC sırasıyla listele.',
    theory: 'WHERE satırları koşula göre eler, ORDER BY ... DESC ise en yüksek değerin üstte görünmesini sağlar.',
    example: 'SELECT ad, notu FROM ogrenciler ORDER BY notu DESC;',
    exampleResult: 'ad | notu\n...',
    starter: 'SELECT ad, notu\nFROM ogrenciler\n',
    solution: 'SELECT ad, notu\nFROM ogrenciler\nWHERE notu >= 80\nORDER BY notu DESC;',
    hint: 'WHERE notu >= 80 ve ORDER BY notu DESC ifadelerini ekle.',
    rubric: ['WHERE notu >= 80 doğru', 'ORDER BY notu DESC uygulandı'],
    check(code, out) { return /where\s+notu\s*>=\s*80/i.test(code) && /order\s+by\s+notu\s+desc/i.test(code) && String(out || '').split('\n').length >= 3; }
  },
  {
    id: 'p-csharp-form', batch: 'batch-1', title: 'Kütüphane Üye Karşılama Formu', cat: 'C# Formlar', modId: 'forms', mode: 'forms', color: '#6d28d9',
    level: 'Başlangıç', duration: '15 dk', prereq: 'C# Windows Forms Kontrolleri',
    goal: 'Label, Button ve Click olayıyla etkileşimli bir masaüstü karşılama ekranı tasarla.',
    desc: 'button1.Text = "Giriş"; ve tıklandığında label1.Text = "Hoş geldiniz"; olacak şekilde kodu tamamla.',
    theory: 'Windows Forms uygulamalarında kullanıcı bir düğmeye bastığında button1.Click olay işleyicisi tetiklenir.',
    example: 'label1.Text = "Hazır";\nbutton1.Text = "Başla";\nbutton1.Click += () => { label1.Text = "Açıldı"; };',
    starter: 'label1.Text = "Kütüphane";\nbutton1.Text = "";\n',
    solution: 'label1.Text = "Kütüphane";\nbutton1.Text = "Giriş";\nbutton1.Click += () => { label1.Text = "Hoş geldiniz"; };',
    hint: 'button1.Text = "Giriş"; ve button1.Click += () => { label1.Text = "Hoş geldiniz"; }; satırlarını ekle.',
    rubric: ['Düğme metni tanımlı', 'Click olayı etiketi günceller'],
    check(code) { return /button1\.Text\s*=\s*"Giriş"/i.test(code) && /button1\.Click/.test(code) && /Hoş geldiniz/i.test(code); }
  },
  {
    id: 'p-php-discount', batch: 'batch-1', title: 'E-Ticaret İndirim Hesaplayıcı', cat: 'PHP', modId: 'php', mode: 'php', color: '#4f46e5',
    level: 'Orta', duration: '15 dk', prereq: 'PHP Değişkenler ve echo',
    goal: 'Sunucu tarafı PHP betiğiyle ürün fiyatına %25 indirim uygulayıp sonucu ekrana yazdır.',
    desc: '$fiyat = 200; için %25 indirimli fiyatı (150) echo ile yazdır.',
    theory: 'PHP’de değişkenler $ işaretiyle başlar ve sonuçlar echo komutuyla HTML çıktısına yazılır.',
    example: '$ucret = 100;\necho $ucret - 10;',
    exampleResult: '90',
    starter: '$fiyat = 200;\n// %25 indirimli fiyatı hesapla ve yazdır\n',
    solution: '$fiyat = 200;\n$indirimli = $fiyat * 0.75;\necho $indirimli;',
    hint: '$fiyat * 0.75 veya $fiyat - ($fiyat * 25 / 100) değerini echo ile yazdır.',
    rubric: ['Değişken aritmetiği doğru', 'Çıktı 150'],
    check(code, out) { return String(out || '').trim() === '150'; }
  },
  {
    id: 'p-java-temp', batch: 'batch-1', title: 'Sıcaklık Dönüştürücü (Java)', cat: 'Java', modId: 'java', mode: 'java', color: '#ea580c',
    level: 'Başlangıç', duration: '15 dk', prereq: 'Java Değişkenler',
    goal: 'Celsius sıcaklığını Fahrenheit değerine çeviren Java ifadesini yaz.',
    desc: 'int c = 25; için Fahrenheit değerini (c * 9 / 5 + 32 = 77) System.out.println() ile yazdır.',
    theory: 'Java güçlü tipli bir dildir; tamsayı değişkenler int ile tanımlanır ve System.out.println() ile yazdırılır.',
    example: 'int x = 10;\nSystem.out.println(x * 2);',
    exampleResult: '20',
    starter: 'int c = 25;\n// Fahrenheit = c * 9 / 5 + 32\n',
    solution: 'int c = 25;\nint f = c * 9 / 5 + 32;\nSystem.out.println(f);',
    hint: 'int f = c * 9 / 5 + 32; ardından System.out.println(f); yaz.',
    rubric: ['Formül doğru', 'Çıktı 77'],
    check(code, out) { return String(out || '').trim() === '77'; }
  },
  {
    id: 'p-kotlin-badge', batch: 'batch-1', title: 'Oyun Seviye Kartı (Kotlin)', cat: 'Kotlin', modId: 'kotlin', mode: 'kotlin', color: '#9333ea',
    level: 'Başlangıç', duration: '15 dk', prereq: 'Kotlin val ve Metin Şablonları',
    goal: 'Kotlin metin şablonu ($degisken) kullanarak oyuncu puan özetini yazdır.',
    desc: 'val ad = "Ada" ve val puan = 120 tanımlayıp println("Ada: 120") çıktısını üret.',
    theory: 'Kotlin’de val ile değiştirilemez sabit referans tanımlanır ve metin içine $ad biçiminde yerleştirilir.',
    example: 'val oyun = "Kod"\nprintln("Oyun: $oyun")',
    exampleResult: 'Oyun: Kod',
    starter: 'val ad = "Ada"\nval puan = 120\n',
    solution: 'val ad = "Ada"\nval puan = 120\nprintln("$ad: $puan")',
    hint: 'println("$ad: $puan") komutunu ekle.',
    rubric: ['val kullanımı doğru', 'Çıktı "Ada: 120"'],
    check(code, out) { return String(out || '').trim() === 'Ada: 120'; }
  },
  {
    id: 'p-mobile-screen', batch: 'batch-1', title: 'Mobil Etkinlik Kartı Arayüzü', cat: 'Mobil Uygulamalar', modId: 'mobile', mode: 'html', color: '#059669',
    level: 'Orta', duration: '20 dk', prereq: 'Mobil Arayüz Yerleşimi',
    goal: '320px telefon ekranına uyumlu başlık, açıklama ve tam genişlikli eylem düğmesi tasarla.',
    desc: 'Telefon önizlemesinde taşmayan bir <h2> başlık, <p> açıklama ve <button> içeren mobil kart oluştur.',
    theory: 'Mobil arayüzlerde dokunma hedefleri rahat tıklanabilir boyutta olmalı ve tek sütun dikey akış kullanılmalıdır.',
    example: '<div style="padding:14px;border-radius:14px;background:#eef2ff"><h2>Ders Programı</h2><p>Bugün 3 ders var.</p><button>Aç</button></div>',
    starter: '<div style="padding:14px">\n  <h2></h2>\n  <p></p>\n  <button></button>\n</div>',
    solution: '<div style="padding:16px;border-radius:16px;background:#eef2ff;font-family:system-ui"><h2>Okul Duyurusu</h2><p>Robotik kulübü yarın 15:00’te başlıyor.</p><button style="width:100%;padding:12px;border:0;border-radius:10px;background:#6845e5;color:#fff;font-weight:700">Katıl</button></div>',
    hint: '<h2>, <p> ve <button> içlerini doldur; düğmeye width:100% ver.',
    rubric: ['Başlık ve açıklama dolu', 'Dokunmaya uygun düğme mevcut'],
    check(code) { const d = new DOMParser().parseFromString(code, 'text/html'); return (d.querySelector('h2')?.textContent.trim().length || 0) >= 3 && (d.querySelector('p')?.textContent.trim().length || 0) >= 5 && (d.querySelector('button')?.textContent.trim().length || 0) >= 2; }
  },
  {
    id: 'p-drawing-plate', batch: 'batch-1', title: 'Delikli Montaj Plakası', cat: 'Teknik Resim', modId: 'drawing', mode: 'drawing', color: '#0284c7',
    level: 'Başlangıç', duration: '15 dk', prereq: 'Teknik Resim Ölçülendirme',
    goal: 'Verilen milimetre ölçülerinde ortası delikli teknik montaj plakası çiz.',
    desc: 'genislik=120, yukseklik=70 ve delik=24 parametreleriyle montaj plakasını oluştur.',
    theory: 'Teknik resimlerde dış ölçüler mm cinsinden verilir, dairesel delikler Ø çap işaretiyle eksen çizgisi üzerinde gösterilir.',
    example: 'genislik=100\nyukseklik=60\ndelik=20',
    starter: 'genislik=80\nyukseklik=50\ndelik=10',
    solution: 'genislik=120\nyukseklik=70\ndelik=24',
    hint: 'genislik=120, yukseklik=70 ve delik=24 yazıp çalıştır.',
    rubric: ['Ölçüler 120×70 mm', 'Delik çapı Ø24 mm'],
    check(code, out) { return String(out || '').trim() === '120×70;24'; }
  },
  {
    id: 'p-blender-stage', batch: 'batch-1', title: '3B Robot Gövde Bloğu', cat: 'Blender', modId: 'blender', mode: 'blender', color: '#f97316',
    level: 'Başlangıç', duration: '15 dk', prereq: '3B Eksen ve Ölçekleme',
    goal: 'X, Y, Z eksen ölçüleri ve materyal rengiyle 3B temel blok oluştur.',
    desc: 'x=50, y=30, z=40 ve renk=mavi parametreleriyle 3B sahne bloğunu modelle.',
    theory: 'Blender’da her 3B nesnenin X (genişlik), Y (derinlik), Z (yükseklik) eksen ölçeği ve bir yüzey materyali vardır.',
    example: 'x=40\ny=40\nz=40\nrenk=turuncu',
    starter: 'x=20\ny=20\nz=20\nrenk=yesil',
    solution: 'x=50\ny=30\nz=40\nrenk=mavi',
    hint: 'x=50, y=30, z=40 ve renk=mavi yaz.',
    rubric: ['3B eksen ölçüleri doğru', 'Materyal rengi mavi'],
    check(code, out) { return String(out || '').trim() === '50×30×40;mavi'; }
  },
  {
    id: 'p-ps-poster', batch: 'batch-1', title: 'Afiş Renk ve Kontrast Ayarı', cat: 'Photoshop', modId: 'photoshop', mode: 'photoshop', color: '#2563eb',
    level: 'Başlangıç', duration: '15 dk', prereq: 'Katman Opaklığı ve Tonlama',
    goal: 'Bir afiş görselinde katman opaklığı, parlaklık ve kontrast dengesini ayarla.',
    desc: 'opaklik=35, parlaklik=110, kontrast=120 ve renk=mor parametrelerini uygula.',
    theory: 'Düşük opaklıklı renk katmanları arka plan görüntüsünü kapatmadan tutarlı bir marka tonu kazandırır.',
    example: 'opaklik=25\nparlaklik=105\nkontrast=110\nrenk=mavi',
    starter: 'opaklik=50\nparlaklik=100\nkontrast=100\nrenk=yesil',
    solution: 'opaklik=35\nparlaklik=110\nkontrast=120\nrenk=mor',
    hint: 'opaklik=35, parlaklik=110, kontrast=120 ve renk=mor değerlerini gir.',
    rubric: ['Opaklık %35', 'Parlaklık %110 & Kontrast %120', 'Renk mor'],
    check(code, out) { return String(out || '').trim() === '35;110;120;mor'; }
  },
  {
    id: 'p-ai-mae', batch: 'batch-1', title: 'Yapay Zekâ Tahmin Hatası (MAE)', cat: 'Yapay Zekâ', modId: 'ai', mode: 'python', color: '#8b5cf6',
    level: 'İleri', duration: '20 dk', prereq: 'Python Listeler ve Hata Ölçümü',
    goal: 'Bir regresyon modelinin gerçek ve tahmin değerleri arasındaki Ortalama Mutlak Hatayı (MAE) hesapla.',
    desc: 'gercek = [80, 90, 70] ve tahmin = [76, 94, 74] için ortalama mutlak hatayı (4.0 veya 4) yazdır.',
    theory: 'MAE = (|80-76| + |90-94| + |70-74|) / 3 formülü modelin ortalama kaç puan sapma yaptığını gösterir.',
    example: 'print(abs(10 - 13))',
    exampleResult: '3',
    starter: 'h1 = abs(80 - 76)\nh2 = abs(90 - 94)\nh3 = abs(70 - 74)\n# Ortalama mutlak hatayı yazdır\n',
    solution: 'h1 = abs(80 - 76)\nh2 = abs(90 - 94)\nh3 = abs(70 - 74)\nprint((h1 + h2 + h3) / 3)',
    hint: 'Üç mutlak hatayı toplayıp 3’e bölerek print() ile yazdır.',
    rubric: ['Mutlak farklar pozitif alınır', 'MAE sonucu 4 olarak hesaplanır'],
    check(code, out) { const v = parseFloat(String(out || '').trim()); return Math.abs(v - 4) < 0.001; }
  },
  {
    id: 'p-py-menu', batch: 'batch-1', title: 'Konsol Menü Uygulaması', cat: 'Python', modId: 'python', mode: 'python', color: '#3776ab',
    level: 'Orta', duration: '20 dk', prereq: 'Python if/elif/else',
    goal: 'Seçilen işlem koduna göre karar veren mini hesaplama modülü yaz.',
    desc: 'secim = 2, a = 12, b = 5 iken secim == 1 ise a+b, secim == 2 ise a*b sonucunu (60) yazdır.',
    theory: 'Menü tabanlı uygulamalarda kullanıcının seçtiği numara if/elif/else yapısıyla ilgili işleme yönlendirilir.',
    example: 'secim = 1\nif secim == 1:\n  print("Toplama")',
    exampleResult: 'Toplama',
    starter: 'secim = 2\na = 12\nb = 5\n# if / elif ile işlemi seç ve yazdır\n',
    solution: 'secim = 2\na = 12\nb = 5\nif secim == 1:\n  print(a + b)\nelif secim == 2:\n  print(a * b)',
    hint: 'if secim == 1: print(a + b) ve elif secim == 2: print(a * b) yaz.',
    rubric: ['Koşul dallanması doğru', 'Çıktı 60'],
    check(code, out) { return String(out || '').trim() === '60' && /if\s+secim/.test(code); }
  },
  {
    id: 'p-html-form', batch: 'batch-1', title: 'Erişilebilir Kayıt Formu', cat: 'HTML', modId: 'html', mode: 'html', color: '#e34f26',
    level: 'Orta', duration: '20 dk', prereq: 'HTML Form ve Label',
    goal: 'Ekran okuyucu uyumlu etiketli (<label for>) bir öğrenci kayıt formu tasarla.',
    desc: '<form> içinde <label for="ad"> ile bağlı bir <input id="ad"> ve <button type="submit"> ekle.',
    theory: 'Erişilebilir formlarda her girdi alanının for/id eşleşmesiyle bağlı bir <label> etiketi bulunmalıdır.',
    example: '<form><label for="eposta">E-posta</label><input id="eposta" type="email"><button type="submit">Gönder</button></form>',
    starter: '<form>\n  <!-- label, input ve submit button ekle -->\n</form>',
    solution: '<form>\n  <label for="ad">Ad Soyad</label>\n  <input id="ad" type="text" required>\n  <button type="submit">Kaydol</button>\n</form>',
    hint: '<label for="ad">Ad Soyad</label> ve <input id="ad" type="text"> ile <button type="submit">Kaydol</button> ekle.',
    rubric: ['Form etiketi var', 'label[for="ad"] ve input#ad eşleşiyor', 'Submit düğmesi mevcut'],
    check(code) { const d = new DOMParser().parseFromString(code, 'text/html'); return !!(d.querySelector('form') && d.querySelector('label[for="ad"]') && d.querySelector('input#ad') && d.querySelector('button[type="submit"],button')); }
  },
  {
    id: 'p-js-filter', batch: 'batch-1', title: 'Geçen Öğrencileri Filtrele (JS)', cat: 'JavaScript', modId: 'js', mode: 'js', color: '#d97706',
    level: 'İleri', duration: '20 dk', prereq: 'Array.filter()',
    goal: 'Modern JavaScript dizi metotlarıyla 50 ve üzeri not alan öğrenci sayısını bul.',
    desc: 'puanlar = [42, 68, 91, 35, 74, 50] dizisinde >= 50 olanların sayısını (4) console.log() ile yazdır.',
    theory: 'filter() metodu koşulu sağlayan elemanlardan yeni bir dizi döndürür; .length ile eleman sayısı alınır.',
    example: 'console.log([10, 60, 80].filter(x => x >= 50).length);',
    exampleResult: '2',
    starter: 'const puanlar = [42, 68, 91, 35, 74, 50];\n// >= 50 olanların sayısını yazdır\n',
    solution: 'const puanlar = [42, 68, 91, 35, 74, 50];\nconst gecenler = puanlar.filter(p => p >= 50);\nconsole.log(gecenler.length);',
    hint: 'puanlar.filter(p => p >= 50).length değerini console.log() ile yazdır.',
    rubric: ['Koşul >= 50 sınırını dahil eder', 'Sonuç 4'],
    check(code, out) { return String(out || '').trim().split('\n').pop() === '4'; }
  },
  {
    id: 'p-arduino-pwm', batch: 'batch-1', title: 'LED Parlaklık Dimmer (PWM)', cat: 'Arduino', modId: 'arduino', mode: 'board', color: '#00979d',
    level: 'Orta', duration: '20 dk', prereq: 'Arduino PWM analogWrite',
    goal: 'PWM sinyaliyle LED parlaklığını %75 düzeyine (192/255) ayarla.',
    desc: 'Pin 9 üzerinden analogWrite(9, 192); komutunu çalıştırıp LED parlaklık simülasyonunu doğrula.',
    theory: 'analogWrite(pin, 0..255) komutu darbe genişlik modülasyonu (PWM) ile LED parlaklığını kademeli kontrol eder.',
    example: 'analogWrite(9, 128);',
    exampleResult: 'PWM:9:128',
    starter: '// Pin 9 için %75 PWM parlaklığı (192) uygula\nanalogWrite(9, 64);',
    solution: 'analogWrite(9, 192);',
    hint: 'analogWrite(9, 192); yaz ve Çalıştır’a bas.',
    rubric: ['Pin 9 PWM kullanıldı', 'Görev oranı 192/255'],
    check(code, out) { return String(out || '').trim() === 'PWM:9:192'; }
  },

  /* ===================== GRUP 2 (34 YENİ PROJE — 17 ALAN × 2 PROJE) ===================== */
  // 1. HTML (2 proje)
  {
    id: 'p2-html-table', batch: 'batch-2', title: 'Haftalık Ders Programı Tablosu', cat: 'HTML', modId: 'html', mode: 'html', color: '#e34f26',
    level: 'Başlangıç', duration: '15 dk', prereq: 'HTML Tablo Etiketleri',
    goal: 'Semantik <table>, <thead>, <th> ve <tbody> etiketleriyle erişilebilir bir ders programı kur.',
    desc: 'En az 3 başlık hücresi (<th>) ve 2 veri satırı (<tr><td>) içeren düzenli bir <table> oluştur.',
    theory: 'Tablolarda sütun başlıkları <th> ile işaretlendiğinde ekran okuyucular ve arama motorları hücre ilişkilerini doğru algılar.',
    example: '<table><thead><tr><th>Gün</th><th>Ders</th><th>Saat</th></tr></thead><tbody><tr><td>Pazartesi</td><td>Python</td><td>09:00</td></tr></tbody></table>',
    starter: '<table>\n  <thead><tr><th>Gün</th></tr></thead>\n  <tbody></tbody>\n</table>',
    solution: '<table>\n  <thead><tr><th>Gün</th><th>Ders</th><th>Saat</th></tr></thead>\n  <tbody>\n    <tr><td>Pazartesi</td><td>Python</td><td>09:00</td></tr>\n    <tr><td>Salı</td><td>Web Tasarım</td><td>10:30</td></tr>\n  </tbody>\n</table>',
    hint: '<thead> içine 3 adet <th>, <tbody> içine 2 adet <tr> satırı ekle.',
    rubric: ['table ve thead yapısı mevcut', 'En az 3 <th> sütun başlığı', 'En az 2 veri satırı'],
    check(code) { const d = new DOMParser().parseFromString(code, 'text/html'); return d.querySelectorAll('table th').length >= 3 && d.querySelectorAll('tbody tr').length >= 2 && d.querySelectorAll('tbody td').length >= 4; }
  },
  {
    id: 'p2-html-portfolio', batch: 'batch-2', title: 'Semantik Kişisel Portfolyo İskeleti', cat: 'HTML', modId: 'html', mode: 'html', color: '#e34f26',
    level: 'İleri', duration: '25 dk', prereq: 'HTML5 Semantik Etiketler',
    goal: 'Header, nav, main, article ve footer etiketleriyle modern erişilebilir bir portfolyo sayfası kur.',
    desc: '<header>, <nav> (en az 2 <a>), <main> içinde <article> ve <footer> bölümlerini eksiksiz oluştur.',
    theory: 'HTML5 landmark etiketleri (<header>, <nav>, <main>, <footer>) klavye kullanıcılarının sayfa bölümlerine doğrudan atlamasını sağlar.',
    example: '<header><h1>Ada</h1><nav><a href="#p">Projeler</a><a href="#i">İletişim</a></nav></header><main><article><h2>Proje 1</h2></article></main><footer>© 2026</footer>',
    starter: '<header>\n  <h1>Portfolyo</h1>\n</header>\n',
    solution: '<header>\n  <h1>Ada Yılmaz</h1>\n  <nav><a href="#hakkimda">Hakkımda</a> <a href="#projeler">Projeler</a></nav>\n</header>\n<main>\n  <article><h2>LittleCode Projelerim</h2><p>Web ve Python uygulamaları.</p></article>\n</main>\n<footer>2026 LittleCode</footer>',
    hint: '<header>, <nav> içinde 2 <a>, <main> içinde <article> ve <footer> etiketlerini ekle.',
    rubric: ['Tüm HTML5 landmark etiketleri mevcut', 'Navigasyonda en az 2 bağlantı var', 'Main içinde article bulunuyor'],
    check(code) { const d = new DOMParser().parseFromString(code, 'text/html'); return !!(d.querySelector('header') && d.querySelectorAll('nav a').length >= 2 && d.querySelector('main article') && d.querySelector('footer')); }
  },

  // 2. CSS (2 proje)
  {
    id: 'p2-css-flex', batch: 'batch-2', title: 'Flexbox Üst Gezinme Çubuğu', cat: 'CSS', modId: 'css', mode: 'css', color: '#264de4',
    level: 'Orta', duration: '20 dk', prereq: 'CSS Flexbox',
    goal: 'display: flex, justify-content ve align-items kullanarak hizalı bir menü çubuğu oluştur.',
    desc: '.menu sınıfına display: flex, justify-content: space-between, align-items: center ve gap: 12px kurallarını tanımla.',
    theory: 'Flexbox tek eksende öğeleri esnek biçimde hizalamak için idealdir; space-between ilk ve son öğeyi iki uca yaslar.',
    example: '.menu {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n}',
    starter: '.menu {\n  background: #f5f3ff;\n}',
    solution: '.menu {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n  background: #f5f3ff;\n  padding: 12px 16px;\n}',
    hint: 'display: flex; justify-content: space-between; align-items: center; gap: 12px; ekle.',
    rubric: ['display: flex tanımlı', 'justify-content: space-between ve align-items: center doğru', 'gap özelliği mevcut'],
    check(code) { return /display\s*:\s*flex/i.test(code) && /justify-content\s*:\s*space-between/i.test(code) && /align-items\s*:\s*center/i.test(code) && /gap\s*:/i.test(code); }
  },
  {
    id: 'p2-css-grid', batch: 'batch-2', title: 'CSS Grid 3 Sütunlu Galeri', cat: 'CSS', modId: 'css', mode: 'css', color: '#264de4',
    level: 'İleri', duration: '20 dk', prereq: 'CSS Grid & Medya Sorguları',
    goal: 'CSS Grid ile 3 sütunlu bir kart ızgarası ve mobil ekran için @media kuralı yaz.',
    desc: '.galeri için display: grid, grid-template-columns: repeat(3, 1fr), gap ve dar ekran @media (max-width: 600px) ekle.',
    theory: 'CSS Grid iki boyutlu yerleşim sunar; medya sorgusuyla mobilde tek sütuna düşürülerek taşma önlenir.',
    example: '.galeri { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }\n@media (max-width: 600px) { .galeri { grid-template-columns: 1fr; } }',
    starter: '.galeri {\n  gap: 12px;\n}',
    solution: '.galeri {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;\n}\n@media (max-width: 600px) {\n  .galeri { grid-template-columns: 1fr; }\n}',
    hint: 'display: grid; grid-template-columns: repeat(3, 1fr); ve @media (max-width: 600px) bloğunu yaz.',
    rubric: ['Grid 3 sütun tanımlı', 'gap tanımlı', '@media responsive kırılımı eklendi'],
    check(code) { return /display\s*:\s*grid/i.test(code) && /grid-template-columns\s*:[^;]*repeat\s*\(\s*3/i.test(code) && /@media/i.test(code); }
  },

  // 3. JavaScript (2 proje)
  {
    id: 'p2-js-cart', batch: 'batch-2', title: 'Alışveriş Sepeti Toplamı (reduce)', cat: 'JavaScript', modId: 'js', mode: 'js', color: '#d97706',
    level: 'Orta', duration: '20 dk', prereq: 'JS Nesne Dizileri ve reduce',
    goal: 'Ürün nesnelerinden oluşan sepetin toplam tutarını hesapla.',
    desc: 'sepet = [{ad:"Defter",fiyat:45,adet:2},{ad:"Kalem",fiyat:20,adet:3}] için toplam tutarı (150) console.log() ile yazdır.',
    theory: 'Her ürünün satır tutarı fiyat * adet formülüyle bulunur; reduce() tüm satırları tek bir toplamda birleştirir.',
    example: 'const s = [{f:10,a:2},{f:5,a:4}];\nconsole.log(s.reduce((t,x)=>t+x.f*x.a, 0));',
    exampleResult: '40',
    starter: 'const sepet = [\n  { ad: "Defter", fiyat: 45, adet: 2 },\n  { ad: "Kalem", fiyat: 20, adet: 3 }\n];\n// Toplam tutarı yazdır\n',
    solution: 'const sepet = [\n  { ad: "Defter", fiyat: 45, adet: 2 },\n  { ad: "Kalem", fiyat: 20, adet: 3 }\n];\nconst toplam = sepet.reduce((t, u) => t + u.fiyat * u.adet, 0);\nconsole.log(toplam);',
    hint: 'sepet.reduce((t, u) => t + u.fiyat * u.adet, 0) sonucunu console.log() ile yazdır.',
    rubric: ['Fiyat × adet çarpımı doğru', 'Toplam 150 olarak hesaplandı'],
    check(code, out) { return String(out || '').trim().split('\n').pop() === '150'; }
  },
  {
    id: 'p2-js-palindrome', batch: 'batch-2', title: 'Palindrom Kelime Kontrolü', cat: 'JavaScript', modId: 'js', mode: 'js', color: '#d97706',
    level: 'İleri', duration: '20 dk', prereq: 'JS Fonksiyonlar ve Metin Metotları',
    goal: 'Bir kelimenin tersten okunuşunun aynı olup olmadığını belirleyen fonksiyon yaz.',
    desc: 'palindromMu(kelime) fonksiyonunu yazıp "radar" ve "kod" için sonuçları sırayla true ve false yazdır.',
    theory: 'split("").reverse().join("") zinciri bir metni ters çevirir; küçük harfe indirgemek karşılaştırmayı tutarlı kılar.',
    example: 'const ters = s => s.split("").reverse().join("");\nconsole.log(ters("aba") === "aba");',
    exampleResult: 'true',
    starter: 'function palindromMu(kelime) {\n  // Metni tersiyle karşılaştır\n}\nconsole.log(palindromMu("radar"));\nconsole.log(palindromMu("kod"));',
    solution: 'function palindromMu(kelime) {\n  const k = kelime.toLowerCase();\n  return k === k.split("").reverse().join("");\n}\nconsole.log(palindromMu("radar"));\nconsole.log(palindromMu("kod"));',
    hint: 'kelime.split("").reverse().join("") ile tersini bulup kelimeyle karşılaştır.',
    rubric: ['palindromMu fonksiyonu çalışır', 'Çıktı sırasıyla true ve false'],
    check(code, out) { return String(out || '').trim() === 'true\nfalse'; }
  },

  // 4. Python (2 proje)
  {
    id: 'p2-py-even-sum', batch: 'batch-2', title: '1–20 Arası Çift Sayı Toplamı', cat: 'Python', modId: 'python', mode: 'python', color: '#3776ab',
    level: 'Başlangıç', duration: '15 dk', prereq: 'Python for Döngüsü ve range()',
    goal: 'range() ve döngü kullanarak 1’den 20’ye (dahil) kadar çift sayıların toplamını hesapla.',
    desc: 'for döngüsüyle 2’den 20’ye (dahil) çift sayıları toplayıp sonucu (110) print() ile yazdır.',
    theory: 'range(2, 21, 2) adımlı üretimi sayesinde 2, 4, ..., 20 sayılarını sırayla üretir.',
    example: 't = 0\nfor i in range(2, 11, 2):\n  t = t + i\nprint(t)',
    exampleResult: '30',
    starter: 'toplam = 0\n# 2..20 arasındaki çift sayıları topla\n',
    solution: 'toplam = 0\nfor i in range(2, 21, 2):\n  toplam = toplam + i\nprint(toplam)',
    hint: 'for i in range(2, 21, 2): döngüsünde toplam = toplam + i yaz ve print(toplam) ile yazdır.',
    rubric: ['Döngü 20 sınırını dahil eder', 'Çıktı 110'],
    check(code, out) { return String(out || '').trim() === '110' && /for\s+/.test(code); }
  },
  {
    id: 'p2-py-fact', batch: 'batch-2', title: 'Faktöriyel Hesaplama Fonksiyonu', cat: 'Python', modId: 'python', mode: 'python', color: '#3776ab',
    level: 'İleri', duration: '20 dk', prereq: 'Python Fonksiyonlar ve Döngüler',
    goal: 'Bir tam sayının faktöriyelini hesaplayan yeniden kullanılabilir fonksiyon tasarla.',
    desc: 'faktoriyel(n) fonksiyonunu tanımla ve faktoriyel(6) sonucunu (720) yazdır.',
    theory: 'n! = 1 × 2 × ... × n çarpımıdır; fonksiyon olarak yazmak aynı hesabı farklı sayılar için çağırmayı kolaylaştırır.',
    example: 'def kare(x):\n  return x * x\nprint(kare(5))',
    exampleResult: '25',
    starter: 'def faktoriyel(n):\n  sonuc = 1\n  # döngüyü tamamla\n  return sonuc\n\nprint(faktoriyel(6))',
    solution: 'def faktoriyel(n):\n  sonuc = 1\n  for i in range(1, n + 1):\n    sonuc = sonuc * i\n  return sonuc\n\nprint(faktoriyel(6))',
    hint: 'for i in range(1, n + 1): içinde sonuc = sonuc * i yaz.',
    rubric: ['def faktoriyel(n) tanımlı', '6! = 720 doğru hesaplandı'],
    check(code, out) { return String(out || '').trim() === '720' && /def\s+faktoriyel/.test(code); }
  },

  // 5. Arduino (2 proje)
  {
    id: 'p2-ard-lcd-temp', batch: 'batch-2', title: 'LCD Termometre Ekranı', cat: 'Arduino', modId: 'arduino', mode: 'board', color: '#00979d',
    level: 'Orta', duration: '20 dk', prereq: 'Arduino LCD 16x2',
    goal: '16×2 LCD ekranın ilk satırına başlık, ikinci satırına sıcaklık ölçümü yazdır.',
    desc: 'lcd.setCursor(0, 0); ile "SICAKLIK" ve lcd.setCursor(0, 1); ile "24 C NORMAL" metinlerini ekrana yaz.',
    theory: 'lcd.setCursor(sutun, satir) imleci 0 tabanlı konuma taşır; satır 0 üst, satır 1 alt satırdır.',
    example: 'lcd.begin(16, 2);\nlcd.setCursor(0, 0);\nlcd.print("MERHABA");',
    exampleResult: 'MERHABA\n',
    starter: 'lcd.begin(16, 2);\nlcd.setCursor(0, 0);\nlcd.print("SICAKLIK");\n',
    solution: 'lcd.begin(16, 2);\nlcd.setCursor(0, 0);\nlcd.print("SICAKLIK");\nlcd.setCursor(0, 1);\nlcd.print("24 C NORMAL");',
    hint: 'lcd.setCursor(0, 1); ardından lcd.print("24 C NORMAL"); komutlarını ekle.',
    rubric: ['Üst satır SICAKLIK', 'Alt satır 24 C NORMAL'],
    check(code, out) { return /SICAKLIK/.test(out) && /24 C NORMAL/.test(out); }
  },
  {
    id: 'p2-ard-pot', batch: 'batch-2', title: 'Analog Potansiyometre Okuyucu', cat: 'Arduino', modId: 'arduino', mode: 'board', color: '#00979d',
    level: 'İleri', duration: '20 dk', prereq: 'Arduino ADC analogRead',
    goal: 'A0 analog girişinden potansiyometre değerini (0–1023) okuyan kodu oluştur.',
    desc: 'analogRead(A0) komutunu kullanarak A0 potansiyometre simülasyonunu etkinleştir.',
    theory: 'Arduino UNO 10-bit ADC birimi 0–5 V gerilimi 0 ile 1023 arasında sayısal değere dönüştürür.',
    example: 'int v = analogRead(A0);\nSerial.println(v);',
    exampleResult: '512',
    starter: '// A0 analog girişini oku\nint deger = 0;\n',
    solution: 'int deger = analogRead(A0);\nSerial.println(deger);',
    hint: 'analogRead(A0) çağrısını koda ekle.',
    rubric: ['analogRead(A0) kullanıldı', 'Analog simülasyon 0–1023 okuma verir'],
    check(code, out) { return /analogRead\(\s*A0\s*\)/.test(code) && String(out || '').trim() === '512'; }
  },

  // 6. ESP32 IoT (2 proje)
  {
    id: 'p2-esp-pwm', batch: 'batch-2', title: 'ESP32 LEDC Akıllı Aydınlatma', cat: 'ESP32 IoT', modId: 'esp', mode: 'board', color: '#0284c7',
    level: 'Orta', duration: '20 dk', prereq: 'ESP32 LEDC PWM',
    goal: 'ESP32 GPIO 5 pini üzerinde LEDC PWM çıkışını %50 (128/255) düzeyine ayarla.',
    desc: 'ledcWrite(5, 128); komutuyla ESP32 PWM parlaklık çıkışını oluştur.',
    theory: 'ESP32 donanımsal LEDC kanalları ile titreşimsiz yüksek frekanslı PWM sinyali üretir.',
    example: 'ledcWrite(2, 200);',
    exampleResult: 'PWM:2:200',
    starter: '// GPIO 5 için %50 PWM (128) uygula\nledcWrite(5, 32);',
    solution: 'ledcWrite(5, 128);',
    hint: 'ledcWrite(5, 128); yazarak çalıştır.',
    rubric: ['GPIO 5 seçili', 'PWM değeri 128'],
    check(code, out) { return String(out || '').trim() === 'PWM:5:128'; }
  },
  {
    id: 'p2-esp-lcd', batch: 'batch-2', title: 'IoT Sera Durum Panosu', cat: 'ESP32 IoT', modId: 'esp', mode: 'board', color: '#0284c7',
    level: 'İleri', duration: '20 dk', prereq: 'ESP32 I2C LCD Gösterge',
    goal: 'IoT sera verilerini 2 satırlı LCD panelde düzenli biçimde görüntüle.',
    desc: 'LCD 0. satırda "SERA IOT", 1. satırda "NEM %65" yazacak komutları tamamla.',
    theory: 'IoT düğümlerinde yerel ekran eklemek internet kesildiğinde bile sahada anlık ölçüm okumayı sağlar.',
    example: 'lcd.begin(16, 2);\nlcd.setCursor(0, 0);\nlcd.print("IOT HAZIR");',
    exampleResult: 'IOT HAZIR\n',
    starter: 'lcd.begin(16, 2);\nlcd.setCursor(0, 0);\nlcd.print("SERA IOT");\n',
    solution: 'lcd.begin(16, 2);\nlcd.setCursor(0, 0);\nlcd.print("SERA IOT");\nlcd.setCursor(0, 1);\nlcd.print("NEM %65");',
    hint: 'İkinci satır için lcd.setCursor(0, 1); ve lcd.print("NEM %65"); ekle.',
    rubric: ['İlk satır SERA IOT', 'İkinci satır NEM %65'],
    check(code, out) { return /SERA IOT/.test(out) && /NEM %65/.test(out); }
  },

  // 7. SQL Veritabanı (2 proje)
  {
    id: 'p2-sql-count', batch: 'batch-2', title: 'Sınıf Bazlı Öğrenci Sayımı (GROUP BY)', cat: 'SQL Veritabanı', modId: 'sql', mode: 'sql', color: '#7c3aed',
    level: 'Orta', duration: '20 dk', prereq: 'SQL GROUP BY ve COUNT',
    goal: 'ogrenciler tablosunu sınıflara göre gruplayıp her sınıftaki öğrenci sayısını hesapla.',
    desc: 'SELECT sinif, COUNT(*) FROM ogrenciler GROUP BY sinif; sorgusunu yaz.',
    theory: 'GROUP BY aynı değere sahip satırları özetler; COUNT(*) her gruptaki kayıt adedini döndürür.',
    example: 'SELECT kulup, COUNT(*) FROM ogrenciler GROUP BY kulup;',
    exampleResult: 'kulup | COUNT(*)',
    starter: 'SELECT sinif\nFROM ogrenciler\n',
    solution: 'SELECT sinif, COUNT(*)\nFROM ogrenciler\nGROUP BY sinif;',
    hint: 'SELECT listesine COUNT(*) ekle ve sona GROUP BY sinif; yaz.',
    rubric: ['COUNT(*) kümeleme fonksiyonu kullanıldı', 'GROUP BY sinif doğru'],
    check(code, out) { return /count\s*\(\s*\*\s*\)/i.test(code) && /group\s+by\s+sinif/i.test(code) && String(out || '').split('\n').length >= 3; }
  },
  {
    id: 'p2-sql-top3', batch: 'batch-2', title: 'Onur Listesi İlk 3 Öğrenci (LIMIT)', cat: 'SQL Veritabanı', modId: 'sql', mode: 'sql', color: '#7c3aed',
    level: 'İleri', duration: '20 dk', prereq: 'SQL ORDER BY ve LIMIT',
    goal: 'En yüksek not alan ilk 3 öğrenciyi azalan sırada raporlayan sorguyu yaz.',
    desc: 'ogrenciler tablosundan ad ve notu sütunlarını notu DESC sırasıyla ilk 3 kayıt (LIMIT 3) olacak şekilde getir.',
    theory: 'ORDER BY ... DESC + LIMIT N kalıbı liderlik tablosu ve en yüksek/en düşük raporlarının temelidir.',
    example: 'SELECT ad, notu FROM ogrenciler ORDER BY notu DESC LIMIT 2;',
    exampleResult: 'ad | notu',
    starter: 'SELECT ad, notu\nFROM ogrenciler\n',
    solution: 'SELECT ad, notu\nFROM ogrenciler\nORDER BY notu DESC\nLIMIT 3;',
    hint: 'ORDER BY notu DESC LIMIT 3; ifadelerini ekle.',
    rubric: ['Azalan sıralama (DESC)', 'LIMIT 3 ile tam 3 kayıt'],
    check(code, out) { return /order\s+by\s+notu\s+desc/i.test(code) && /limit\s+3\b/i.test(code) && String(out || '').trim().split('\n').length >= 4; }
  },

  // 8. Yapay Zekâ (2 proje)
  {
    id: 'p2-ai-sentiment', batch: 'batch-2', title: 'Kural Tabanlı Duygu Analizi (NLP)', cat: 'Yapay Zekâ', modId: 'ai', mode: 'js', color: '#8b5cf6',
    level: 'Orta', duration: '20 dk', prereq: 'Doğal Dil İşleme (Tokenization)',
    goal: 'Yorum metnini kelimelere ayırıp olumlu/olumsuz puanına göre duygu sınıfı üret.',
    desc: '"Bu ders çok harika ve öğretici" metnini puanlayıp "Olumlu" çıktısını console.log() ile yazdır.',
    theory: 'Metin sınıflandırmada metin küçük harfe çevrilir, kelimelere (token) bölünür ve sözlük ağırlıkları toplanır.',
    example: 'const k = "hızlı harika".split(" ");\nconsole.log(k.length);',
    exampleResult: '2',
    starter: 'const olumlu = ["harika", "öğretici", "güzel"];\nconst olumsuz = ["kötü", "yavaş"];\nconst metin = "Bu ders çok harika ve öğretici";\nlet skor = 0;\n// Kelimeleri tara ve Olumlu / Olumsuz yazdır\n',
    solution: 'const olumlu = ["harika", "öğretici", "güzel"];\nconst olumsuz = ["kötü", "yavaş"];\nconst metin = "Bu ders çok harika ve öğretici";\nlet skor = 0;\nfor (const k of metin.toLowerCase().split(" ")) {\n  if (olumlu.includes(k)) skor++;\n  if (olumsuz.includes(k)) skor--;\n}\nconsole.log(skor > 0 ? "Olumlu" : "Olumsuz");',
    hint: 'metin.toLowerCase().split(" ") ile kelimeleri gez, olumlu eşleşmede skor artır ve "Olumlu" yazdır.',
    rubric: ['Tokenization yapıldı', 'Duygu etiketi Olumlu olarak üretildi'],
    check(code, out) { return String(out || '').trim().split('\n').pop() === 'Olumlu'; }
  },
  {
    id: 'p2-ai-norm', batch: 'batch-2', title: 'Min-Max Özellik Normalizasyonu', cat: 'Yapay Zekâ', modId: 'ai', mode: 'python', color: '#8b5cf6',
    level: 'İleri', duration: '20 dk', prereq: 'Makine Öğrenmesi Ön İşleme',
    goal: 'Farklı ölçekteki sensör verisini [0, 1] aralığına normalize et.',
    desc: 'x = 75, mn = 50, mx = 100 için (x - mn) / (mx - mn) değerini (0.5) print() ile yazdır.',
    theory: 'Min-Max normalizasyonu (x - min) / (max - min) formülüyle tüm öznitelikleri aynı ölçeğe getirir; KNN ve yapay sinir ağlarının doğruluğunu artırır.',
    example: 'print((15 - 10) / (20 - 10))',
    exampleResult: '0.5',
    starter: 'x = 75\nmn = 50\nmx = 100\n# Normalize edilmiş değeri yazdır\n',
    solution: 'x = 75\nmn = 50\nmx = 100\nnorm = (x - mn) / (mx - mn)\nprint(norm)',
    hint: 'norm = (x - mn) / (mx - mn) hesaplayıp print(norm) yaz.',
    rubric: ['Min-Max formülü doğru', 'Çıktı 0.5'],
    check(code, out) { const v = parseFloat(String(out || '').trim()); return Math.abs(v - 0.5) < 0.001; }
  },

  // 9. C# Formlar (2 proje)
  {
    id: 'p2-cs-greet', batch: 'batch-2', title: 'TextBox Kişisel Selamlama Formu', cat: 'C# Formlar', modId: 'forms', mode: 'forms', color: '#6d28d9',
    level: 'Orta', duration: '15 dk', prereq: 'C# TextBox ve Click Olayı',
    goal: 'Kullanıcının textBox1’e yazdığı adı alıp düğmeye tıklanınca label1’de göster.',
    desc: 'button1.Click içinde label1.Text = "Merhaba " + textBox1.Text; davranışını ekle.',
    theory: 'TextBox.Text özelliği kullanıcının forma girdiği metni taşır ve + operatörüyle diğer metinlerle birleştirilebilir.',
    example: 'label1.Text = "Adını yaz";\nbutton1.Text = "Selamla";\nbutton1.Click += () => { label1.Text = "Selam " + textBox1.Text; };',
    starter: 'label1.Text = "Adınızı girin";\nbutton1.Text = "Selamla";\n',
    solution: 'label1.Text = "Adınızı girin";\nbutton1.Text = "Selamla";\nbutton1.Click += () => { label1.Text = "Merhaba " + textBox1.Text; };',
    hint: 'button1.Click += () => { label1.Text = "Merhaba " + textBox1.Text; }; ekle.',
    rubric: ['TextBox girdisi okundu', 'Tıklama sonucu "Merhaba Ada"'],
    check(code, out) { return String(out || '').trim() === 'Merhaba Ada'; }
  },
  {
    id: 'p2-cs-calc', batch: 'batch-2', title: 'İki Sayılı Masaüstü Toplama Formu', cat: 'C# Formlar', modId: 'forms', mode: 'forms', color: '#6d28d9',
    level: 'İleri', duration: '20 dk', prereq: 'C# int.Parse ve Aritmetik',
    goal: 'İki TextBox’taki metinleri tam sayıya çevirip toplamını etikette göster.',
    desc: 'int.Parse(textBox1.Text) + int.Parse(textBox2.Text) ile "Toplam: " + sonucu label1.Text’e ata.',
    theory: 'Metin kutularından gelen veriler string türündedir; matematiksel toplama için int.Parse() ile tam sayıya dönüştürülür.',
    example: 'label1.Text = "Sonuç";\nbutton1.Text = "Çarp";\nbutton1.Click += () => { label1.Text = "Çarpım: " + (int.Parse(textBox1.Text) * int.Parse(textBox2.Text)); };',
    starter: 'label1.Text = "Sayıları topla";\nbutton1.Text = "Topla";\n',
    solution: 'label1.Text = "Sayıları topla";\nbutton1.Text = "Topla";\nbutton1.Click += () => { label1.Text = "Toplam: " + (int.Parse(textBox1.Text) + int.Parse(textBox2.Text)); };',
    hint: 'button1.Click += () => { label1.Text = "Toplam: " + (int.Parse(textBox1.Text) + int.Parse(textBox2.Text)); }; yaz.',
    rubric: ['int.Parse dönüşümü doğru', '12 + 18 = 30 çıktısı "Toplam: 30"'],
    check(code, out) { return String(out || '').trim() === 'Toplam: 30'; }
  },

  // 10. PHP (2 proje)
  {
    id: 'p2-php-pass', batch: 'batch-2', title: 'PHP Not Durumu Karar Betiği', cat: 'PHP', modId: 'php', mode: 'php', color: '#4f46e5',
    level: 'Başlangıç', duration: '15 dk', prereq: 'PHP if / else',
    goal: 'Öğrenci notuna göre sunucu tarafında "Geçti" veya "Kaldı" kararı üret.',
    desc: '$not = 78; için not >= 50 ise "Geçti", değilse "Kaldı" çıktısını echo ile yazdır.',
    theory: 'PHP’de koşullu ifadeler if (...) { ... } else { ... } bloklarıyla yazılır.',
    example: '$yas = 16;\nif ($yas >= 15) {\n  echo "Lise";\n}',
    exampleResult: 'Lise',
    starter: '$not = 78;\n// if / else yapısını yaz\n',
    solution: '$not = 78;\nif ($not >= 50) {\n  echo "Geçti";\n} else {\n  echo "Kaldı";\n}',
    hint: 'if ($not >= 50) { echo "Geçti"; } else { echo "Kaldı"; } ekle.',
    rubric: ['if/else bloğu doğru', 'Çıktı Geçti'],
    check(code, out) { return /if\s*\(/.test(code) && String(out || '').trim() === 'Geçti'; }
  },
  {
    id: 'p2-php-loop', batch: 'batch-2', title: 'PHP For Döngüsüyle 1–5 Toplamı', cat: 'PHP', modId: 'php', mode: 'php', color: '#4f46e5',
    level: 'İleri', duration: '20 dk', prereq: 'PHP for Döngüsü',
    goal: 'for döngüsüyle ardışık sayıların toplamını hesaplayıp echo ile yazdır.',
    desc: 'for ($i = 1; $i <= 5; $i++) döngüsüyle $toplam değerini (15) hesaplayıp yazdır.',
    theory: 'for döngüsü sayaç başlangıcı, devam koşulu ve artış adımını tek satırda toplar.',
    example: '$t = 0;\nfor ($i = 1; $i <= 3; $i++) {\n  $t = $t + $i;\n}\necho $t;',
    exampleResult: '6',
    starter: '$toplam = 0;\n// 1..5 arası topla ve echo ile yazdır\n',
    solution: '$toplam = 0;\nfor ($i = 1; $i <= 5; $i++) {\n  $toplam = $toplam + $i;\n}\necho $toplam;',
    hint: 'for ($i = 1; $i <= 5; $i++) { $toplam = $toplam + $i; } ardından echo $toplam; yaz.',
    rubric: ['for döngüsü doğru', 'Çıktı 15'],
    check(code, out) { return /for\s*\(/.test(code) && String(out || '').trim() === '15'; }
  },

  // 11. Java (2 proje)
  {
    id: 'p2-java-if', batch: 'batch-2', title: 'Java Ehliyet Yaş Kontrolü', cat: 'Java', modId: 'java', mode: 'java', color: '#ea580c',
    level: 'Orta', duration: '15 dk', prereq: 'Java if / else',
    goal: 'Yaş değişkenine göre uygunluk mesajı veren Java koşul bloğu yaz.',
    desc: 'int yas = 19; için yas >= 18 ise "Uygun", değilse "Beklemeli" yazdır.',
    theory: 'Java’da koşul ifadeleri parantez içinde boolean sonuç döndürmelidir.',
    example: 'int puan = 90;\nif (puan >= 85) {\n  System.out.println("Takdir");\n}',
    exampleResult: 'Takdir',
    starter: 'int yas = 19;\n// if / else yaz\n',
    solution: 'int yas = 19;\nif (yas >= 18) {\n  System.out.println("Uygun");\n} else {\n  System.out.println("Beklemeli");\n}',
    hint: 'if (yas >= 18) { System.out.println("Uygun"); } else { System.out.println("Beklemeli"); } yaz.',
    rubric: ['Koşul ifadesi doğru', 'Çıktı Uygun'],
    check(code, out) { return /if\s*\(/.test(code) && String(out || '').trim() === 'Uygun'; }
  },
  {
    id: 'p2-java-loop', batch: 'batch-2', title: 'Java For Döngüsüyle Toplam', cat: 'Java', modId: 'java', mode: 'java', color: '#ea580c',
    level: 'İleri', duration: '20 dk', prereq: 'Java for Döngüsü',
    goal: '1’den 10’a kadar tam sayıların toplamını Java for döngüsüyle hesapla.',
    desc: 'for (int i = 1; i <= 10; i++) kullanarak toplamı (55) System.out.println() ile yazdır.',
    theory: 'Sayaçlı for döngüsü belirli sayıda tekrarlanan birikimli hesaplamalar için standart yapıdır.',
    example: 'int t = 0;\nfor (int i = 1; i <= 4; i++) {\n  t = t + i;\n}\nSystem.out.println(t);',
    exampleResult: '10',
    starter: 'int toplam = 0;\n// 1..10 arası sayıları topla\n',
    solution: 'int toplam = 0;\nfor (int i = 1; i <= 10; i++) {\n  toplam = toplam + i;\n}\nSystem.out.println(toplam);',
    hint: 'for (int i = 1; i <= 10; i++) { toplam = toplam + i; } ardından System.out.println(toplam); yaz.',
    rubric: ['Java for döngüsü doğru', 'Çıktı 55'],
    check(code, out) { return /for\s*\(/.test(code) && String(out || '').trim() === '55'; }
  },

  // 12. Kotlin (2 proje)
  {
    id: 'p2-kt-fun', batch: 'batch-2', title: 'Kotlin Alan Hesaplama Fonksiyonu', cat: 'Kotlin', modId: 'kotlin', mode: 'kotlin', color: '#9333ea',
    level: 'Orta', duration: '15 dk', prereq: 'Kotlin fun Fonksiyonlar',
    goal: 'Dikdörtgen alanını hesaplayan Kotlin fonksiyonu tanımlayıp çağır.',
    desc: 'fun alan(en: Int, boy: Int): Int fonksiyonunu yaz ve println(alan(7, 8)) ile 56 yazdır.',
    theory: 'Kotlin’de fonksiyonlar fun anahtar sözcüğüyle başlar, parametre tipleri iki noktadan sonra belirtilir.',
    example: 'fun ikiKat(x: Int): Int {\n  return x * 2\n}\nprintln(ikiKat(9))',
    exampleResult: '18',
    starter: 'fun alan(en: Int, boy: Int): Int {\n  // çarpımı döndür\n}\nprintln(alan(7, 8))',
    solution: 'fun alan(en: Int, boy: Int): Int {\n  return en * boy\n}\nprintln(alan(7, 8))',
    hint: 'Fonksiyon gövdesine return en * boy yaz.',
    rubric: ['fun alan tanımlı', 'Çıktı 56'],
    check(code, out) { return /fun\s+alan/.test(code) && String(out || '').trim() === '56'; }
  },
  {
    id: 'p2-kt-range', batch: 'batch-2', title: 'Kotlin Aralık Döngüsüyle Puan Toplamı', cat: 'Kotlin', modId: 'kotlin', mode: 'kotlin', color: '#9333ea',
    level: 'İleri', duration: '20 dk', prereq: 'Kotlin for (i in 1..N)',
    goal: 'Kotlin aralık (..) operatörüyle 1’den 6’ya kadar sayıların toplamını hesapla.',
    desc: 'var toplam = 0 ve for (i in 1..6) döngüsüyle toplamı (21) println() ile yazdır.',
    theory: 'Kotlin’de 1..6 kapalı aralığı 1’den 6’ya kadar tüm tam sayıları kapsar; değişen değerler var ile tanımlanır.',
    example: 'var s = 0\nfor (i in 1..3) {\n  s = s + i\n}\nprintln(s)',
    exampleResult: '6',
    starter: 'var toplam = 0\n// for (i in 1..6) döngüsünü yaz\n',
    solution: 'var toplam = 0\nfor (i in 1..6) {\n  toplam = toplam + i\n}\nprintln(toplam)',
    hint: 'for (i in 1..6) { toplam = toplam + i } ardından println(toplam) yaz.',
    rubric: ['1..6 aralığı doğru', 'Çıktı 21'],
    check(code, out) { return /1\s*\.\.\s*6/.test(code) && String(out || '').trim() === '21'; }
  },

  // 13. Mobil Uygulamalar (2 proje)
  {
    id: 'p2-mob-login', batch: 'batch-2', title: 'Mobil Oturum Açma Ekranı', cat: 'Mobil Uygulamalar', modId: 'mobile', mode: 'html', color: '#059669',
    level: 'Başlangıç', duration: '20 dk', prereq: 'Mobil Form Tasarımı',
    goal: 'Telefon ekranına uygun e-posta, parola girdileri ve tam genişlikli giriş düğmesi tasarla.',
    desc: 'E-posta (<input type="email">), parola (<input type="password">) ve giriş düğmesi (<button>) içeren mobil giriş ekranı yap.',
    theory: 'Mobil giriş ekranlarında doğru input type (email, password) seçimi telefonda uygun klavyenin açılmasını sağlar.',
    example: '<form style="display:grid;gap:10px;padding:16px"><h2>Giriş</h2><input type="email" placeholder="E-posta"><input type="password" placeholder="Parola"><button>Giriş Yap</button></form>',
    starter: '<form style="display:grid;gap:10px;padding:16px">\n  <h2>Giriş</h2>\n</form>',
    solution: '<form style="display:grid;gap:10px;padding:16px;font-family:system-ui">\n  <h2>LittleCode Mobil</h2>\n  <input type="email" placeholder="E-posta" required>\n  <input type="password" placeholder="Parola" required>\n  <button type="submit" style="padding:12px;border:0;border-radius:10px;background:#059669;color:#fff;font-weight:700">Giriş Yap</button>\n</form>',
    hint: 'input[type="email"], input[type="password"] ve button ekle.',
    rubric: ['E-posta ve parola alanları doğru tipte', 'Eylem düğmesi mevcut'],
    check(code) { const d = new DOMParser().parseFromString(code, 'text/html'); return !!(d.querySelector('input[type="email"]') && d.querySelector('input[type="password"]') && d.querySelector('button')); }
  },
  {
    id: 'p2-mob-tabbar', batch: 'batch-2', title: 'Mobil Alt Sekme Çubuğu (Bottom Nav)', cat: 'Mobil Uygulamalar', modId: 'mobile', mode: 'html', color: '#059669',
    level: 'İleri', duration: '20 dk', prereq: 'Mobil Navigasyon Kalıpları',
    goal: 'Başparmak erişimine uygun 3 sekmeli mobil alt gezinme çubuğu (Bottom Navigation Bar) oluştur.',
    desc: '<nav> içinde display: flex veya grid ile yan yana dizilmiş en az 3 sekme bağlantısı (<a> veya <button>) oluştur.',
    theory: 'Android ve iOS uygulamalarında en sık kullanılan 3–5 ana bölüm ekranın alt kenarındaki sekme çubuğuna yerleştirilir.',
    example: '<nav style="display:flex;justify-content:space-around;padding:10px;background:#f1f5f9"><button>Ana</button><button>Ara</button><button>Profil</button></nav>',
    starter: '<nav>\n  <!-- 3 mobil sekme ekle -->\n</nav>',
    solution: '<nav style="display:flex;justify-content:space-around;gap:8px;padding:10px;background:#eef2ff;border-radius:14px">\n  <button type="button">Ana Sayfa</button>\n  <button type="button">Dersler</button>\n  <button type="button">Profil</button>\n</nav>',
    hint: '<nav style="display:flex;justify-content:space-around"> içine 3 adet <button> veya <a> koy.',
    rubric: ['nav kapsayıcı flex/grid düzeninde', 'En az 3 sekme öğesi bulunuyor'],
    check(code) { const d = new DOMParser().parseFromString(code, 'text/html'); return /display\s*:\s*(flex|grid)/i.test(code) && d.querySelectorAll('nav button, nav a').length >= 3; }
  },

  // 14. Teknik Resim (2 proje)
  {
    id: 'p2-draw-flange', batch: 'batch-2', title: 'Kare Flanş Bağlantı Plakası', cat: 'Teknik Resim', modId: 'drawing', mode: 'drawing', color: '#0284c7',
    level: 'Orta', duration: '15 dk', prereq: 'Eşit Kenarlı Ölçülendirme',
    goal: '90×90 mm kare flanş gövdesi ve Ø30 mm merkez mil deliğini ölçülendir.',
    desc: 'genislik=90, yukseklik=90 ve delik=30 parametreleriyle kare flanşı çiz.',
    theory: 'Flanş bağlantılarında merkez deliği eksen çizgilerinin kesişiminde yer alır ve çapı duvar kalınlığı bırakacak şekilde seçilir.',
    example: 'genislik=80\nyukseklik=80\ndelik=25',
    starter: 'genislik=60\nyukseklik=60\ndelik=15',
    solution: 'genislik=90\nyukseklik=90\ndelik=30',
    hint: 'genislik=90, yukseklik=90 ve delik=30 değerlerini gir.',
    rubric: ['90×90 mm kare profil', 'Ø30 mm merkez deliği'],
    check(code, out) { return String(out || '').trim() === '90×90;30'; }
  },
  {
    id: 'p2-draw-bracket', batch: 'batch-2', title: 'Servo Motor Destek Braketi', cat: 'Teknik Resim', modId: 'drawing', mode: 'drawing', color: '#0284c7',
    level: 'İleri', duration: '15 dk', prereq: 'Delik Tolerans ve Oranlama',
    goal: '160×50 mm ince uzun braket plakasında Ø18 mm kablo geçiş deliği oluştur.',
    desc: 'genislik=160, yukseklik=50 ve delik=18 parametreleriyle braket teknik çizimini tamamla.',
    theory: 'İnce parçalarda delik çapının kısa kenardan yeterince küçük tutulması mekanik dayanımı korur.',
    example: 'genislik=140\nyukseklik=45\ndelik=14',
    starter: 'genislik=100\nyukseklik=40\ndelik=10',
    solution: 'genislik=160\nyukseklik=50\ndelik=18',
    hint: 'genislik=160, yukseklik=50 ve delik=18 yaz.',
    rubric: ['160×50 mm dış ölçü', 'Ø18 mm delik'],
    check(code, out) { return String(out || '').trim() === '160×50;18'; }
  },

  // 15. Fusion 360 (2 proje)
  {
    id: 'p2-fus-battery', batch: 'batch-2', title: '9V Pil Yuvası 3B Kutusu', cat: 'Fusion 360', modId: 'fusion', mode: 'fusion', color: '#ea580c',
    level: 'Orta', duration: '15 dk', prereq: 'Fusion 360 Extrude ve Hacim',
    goal: '9V pil ölçülerine uygun 3B muhafaza bloğunu milimetre cinsinden modelle.',
    desc: 'genislik=54, derinlik=30 ve yukseklik=22 parametreleriyle pil yuvasını oluştur.',
    theory: '3B yazıcı muhafazalarında bileşenin gerçek ölçüsüne her kenardan 1–2 mm montaj payı (tolerans) eklenir.',
    example: 'genislik=60\nderinlik=35\nyukseklik=25',
    starter: 'genislik=40\nderinlik=20\nyukseklik=15',
    solution: 'genislik=54\nderinlik=30\nyukseklik=22',
    hint: 'genislik=54, derinlik=30 ve yukseklik=22 yazıp çalıştır.',
    rubric: ['54×30×22 mm ölçüler doğru', 'Hacim 35.640 mm³ hesaplandı'],
    check(code, out) { return String(out || '').trim() === '54×30×22'; }
  },
  {
    id: 'p2-fus-chassis', batch: 'batch-2', title: 'Mini Robot Şasi Tabanı', cat: 'Fusion 360', modId: 'fusion', mode: 'fusion', color: '#ea580c',
    level: 'İleri', duration: '20 dk', prereq: '3B Katı Modelleme Ölçüleri',
    goal: 'Çizgi izleyen robot için 140×95×8 mm boyutlarında hafif şasi plakası modelle.',
    desc: 'genislik=140, derinlik=95 ve yukseklik=8 parametreleriyle robot şasisini oluştur.',
    theory: 'Robot şasilerinde 6–8 mm kalınlık hem bükülmeyi önler hem 3B baskı süresini dengeli tutar.',
    example: 'genislik=120\nderinlik=80\nyukseklik=6',
    starter: 'genislik=90\nderinlik=60\nyukseklik=10',
    solution: 'genislik=140\nderinlik=95\nyukseklik=8',
    hint: 'genislik=140, derinlik=95 ve yukseklik=8 yaz.',
    rubric: ['140×95×8 mm şasi ölçüleri doğru', 'İzometrik model üretildi'],
    check(code, out) { return String(out || '').trim() === '140×95×8'; }
  },

  // 16. Blender (2 proje)
  {
    id: 'p2-bl-tower', batch: 'batch-2', title: 'Oyun Kulesi Sahne Bloğu', cat: 'Blender', modId: 'blender', mode: 'blender', color: '#f97316',
    level: 'Orta', duration: '15 dk', prereq: 'Blender Ölçekleme (Scale)',
    goal: 'Z ekseninde yükselen dikey kule bloğu ve turuncu materyal tanımla.',
    desc: 'x=25, y=25, z=90 ve renk=turuncu parametreleriyle kule modelini oluştur.',
    theory: '3B oyun sahnelerinde dikey oran (Z >> X, Y) nesnenin kule veya sütun olarak algılanmasını sağlar.',
    example: 'x=20\ny=20\nz=70\nrenk=mavi',
    starter: 'x=30\ny=30\nz=30\nrenk=yesil',
    solution: 'x=25\ny=25\nz=90\nrenk=turuncu',
    hint: 'x=25, y=25, z=90 ve renk=turuncu değerlerini gir.',
    rubric: ['25×25×90 dikey oran doğru', 'Turuncu materyal seçili'],
    check(code, out) { return String(out || '').trim() === '25×25×90;turuncu'; }
  },
  {
    id: 'p2-bl-platform', batch: 'batch-2', title: 'Oyun Zemin Platformu', cat: 'Blender', modId: 'blender', mode: 'blender', color: '#f97316',
    level: 'İleri', duration: '15 dk', prereq: 'Blender 3B Sahne Kompozisyonu',
    goal: 'Geniş yatay platform ve yeşil çimen tonunda 3B zemin bloğu üret.',
    desc: 'x=110, y=75, z=12 ve renk=yesil parametreleriyle zemin platformunu modelle.',
    theory: 'Platform oyunlarında zemin nesneleri geniş X/Y tabanına ve düşük Z kalınlığına sahiptir.',
    example: 'x=100\ny=60\nz=10\nrenk=yesil',
    starter: 'x=40\ny=40\nz=40\nrenk=mor',
    solution: 'x=110\ny=75\nz=12\nrenk=yesil',
    hint: 'x=110, y=75, z=12 ve renk=yesil yaz.',
    rubric: ['110×75×12 platform ölçüleri doğru', 'Yeşil materyal uygulandı'],
    check(code, out) { return String(out || '').trim() === '110×75×12;yesil'; }
  },

  // 17. Photoshop (2 proje)
  {
    id: 'p2-ps-night', batch: 'batch-2', title: 'Gece Sinematik Tonlama Filtresi', cat: 'Photoshop', modId: 'photoshop', mode: 'photoshop', color: '#2563eb',
    level: 'Orta', duration: '15 dk', prereq: 'Parlaklık ve Renk Katmanı',
    goal: 'Gündüz manzarasına düşük parlaklık ve mavi katmanla gece atmosferi ver.',
    desc: 'opaklik=45, parlaklik=70, kontrast=125 ve renk=mavi ayarlarını uygula.',
    theory: 'Parlaklığı %70’e düşürüp mavi renk katmanı eklemek sinematik gece görünümü (day-for-night) oluşturur.',
    example: 'opaklik=40\nparlaklik=75\nkontrast=120\nrenk=mavi',
    starter: 'opaklik=10\nparlaklik=100\nkontrast=100\nrenk=turuncu',
    solution: 'opaklik=45\nparlaklik=70\nkontrast=125\nrenk=mavi',
    hint: 'opaklik=45, parlaklik=70, kontrast=125 ve renk=mavi yaz.',
    rubric: ['Opaklık %45, parlaklık %70', 'Kontrast %125 ve mavi ton'],
    check(code, out) { return String(out || '').trim() === '45;70;125;mavi'; }
  },
  {
    id: 'p2-ps-sunset', batch: 'batch-2', title: 'Gün Batımı Sıcak Renk Derecelendirme', cat: 'Photoshop', modId: 'photoshop', mode: 'photoshop', color: '#2563eb',
    level: 'İleri', duration: '15 dk', prereq: 'Renk Derecelendirme (Color Grading)',
    goal: 'Sıcak turuncu ton katmanı ve dengeli kontrast ile gün batımı afişi hazırla.',
    desc: 'opaklik=30, parlaklik=115, kontrast=115 ve renk=turuncu ayarlarını uygula.',
    theory: 'Sıcak renk derecelendirmesinde %25–35 opaklıkta turuncu katman doğal ışık sıcaklığı kazandırır.',
    example: 'opaklik=25\nparlaklik=110\nkontrast=110\nrenk=turuncu',
    starter: 'opaklik=60\nparlaklik=90\nkontrast=90\nrenk=mavi',
    solution: 'opaklik=30\nparlaklik=115\nkontrast=115\nrenk=turuncu',
    hint: 'opaklik=30, parlaklik=115, kontrast=115 ve renk=turuncu yaz.',
    rubric: ['Opaklık %30', 'Parlaklık %115, kontrast %115 ve turuncu katman'],
    check(code, out) { return String(out || '').trim() === '30;115;115;turuncu'; }
  }
];
