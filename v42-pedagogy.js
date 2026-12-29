/* LittleCode v4.2 — Konuya Özgü Pedagojik Zenginleştirme Modülü
 * 1) A. Konu Anlatımı: Derse & Konuya Özgü Sık Yapılan Hatalar + Alternatif Doğru Çözümler
 * 2) B. Uygulamalı Örnekler: Tıklanabilir Satır Satır Kod Açıklayıcı
 * 3) C. Sıra Sizde: Dersin Gerçek Konusuna ve Koduna Özgü Kolay · Orta · İleri Alıştırmalar
 */
(function () {
  'use strict';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Konuya özgü bilgi bankası (ders başlığı + modül eşleşmesi)
  const TOPIC_BANK = [
    {
      re: /python.*(değişken|print|giriş|yazdır|veri)/i,
      mistakes: [
        'print() içinde metni tırnak ("...") içine almamak veya Print() şeklinde büyük harfle yazmak.',
        'Değişken adında boşluk bırakmak veya sayı ile başlatmak (ör. 1not yerine not_1 yazılmalı).'
      ],
      alternatives: [
        'print("Not:", puan) yerine f-string ile print(f"Not: {puan}") yazmak da aynı sonucu üretir.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Kendi Profil Çıktın', desc: 'ad ve sinif değişkenlerini tanımlayıp tek satırda f-string ile yazdır.' },
        { lvl: 'Orta', title: 'Çoklu Değer ve Biçimlendirme', desc: 'Üç sınav notunu değişkenlerde tutup ortalamasını round(..., 1) ile yazdır.' },
        { lvl: 'İleri', title: 'Biçimli Rapor Satırı', desc: 'print(..., sep=" | ") parametresiyle öğrenci özet kartını tek print çağrısında üret.' }
      ]
    },
    {
      re: /python.*(koşul|if|elif|karar)/i,
      mistakes: [
        'if koşulunun sonuna iki nokta (:) koymamak veya alt satırları girintilememek.',
        'Eşitlik kontrolünde "==" yerine atama operatörü "=" yazmak; sınır değerini (>= ile >) karıştırmak.'
      ],
      alternatives: [
        'İç içe if-else yerine düz if / elif / else zinciri veya kısa üçlü ifade ("Geçti" if notu >= 50 else "Kaldı") kullanılabilir.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Sınır Değeri Kontrolü', desc: 'Notu 50 yapıp >= 50 koşulunun tam sınırda doğru dalı seçtiğini doğrula.' },
        { lvl: 'Orta', title: '4 Kademeli Harf Notu', desc: '85+, 70+, 50+ ve 50 altı için if / elif / else zinciri kur.' },
        { lvl: 'İleri', title: 'Bileşik Mantıksal Koşul', desc: 'Hem notu >= 50 hem devamsizlik <= 10 şartını "and" ile tek koşulda denetle.' }
      ]
    },
    {
      re: /python.*(döngü|for|while|range)/i,
      mistakes: [
        'range(1, 10) ifadesinin 10’u dahil ettiğini sanmak (10 dahil olsun istiyorsan range(1, 11) yaz).',
        'while döngüsünde sayaç değişkenini artırmayı (sayac += 1) unutarak sonsuz döngü oluşturmak.'
      ],
      alternatives: [
        'Toplam hesaplamada klasik for döngüsü yerine sum(range(1, n + 1)) veya [i for i in range(...)] liste üreteci de geçerlidir.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Üst Sınır Deneyi', desc: 'range(1, 6) döngüsünü değiştirip 1’den 10’a (10 dahil) sayıları yazdır.' },
        { lvl: 'Orta', title: 'Çift Sayı Biriktirme', desc: 'Adım parametresi (range(2, 21, 2)) kullanarak 1–20 arası çift sayıların toplamını bul.' },
        { lvl: 'İleri', title: 'Koşullu break Kontrolü', desc: 'Toplam 30’u aştığı anda döngüyü break ile durdurup kaçıncı adımda durduğunu yazdır.' }
      ]
    },
    {
      re: /python.*(liste|dizi|append|koleksiyon)/i,
      mistakes: [
        'Listenin ilk elemanının 1 değil 0 indeksinde olduğunu unutmak (liste[0] ilk elemandır).',
        'Liste uzunluğuna eşit indekse erişmeye çalışmak (IndexError: liste[len(liste)] yerine liste[-1] kullan).'
      ],
      alternatives: [
        'Döngüyle en büyük/toplam bulmak yerine yerleşik max(liste), min(liste), sum(liste) ve len(liste) fonksiyonları kullanılabilir.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Eleman Ekle ve Say', desc: 'Listeye .append() ile yeni bir öğe ekleyip len() ile güncel uzunluğu yazdır.' },
        { lvl: 'Orta', title: 'Eşik Üstü Filtreleme', desc: 'Listedeki 80 ve üzeri notları yeni bir listeye toplayıp ortalamasını hesapla.' },
        { lvl: 'İleri', title: 'Sıralı İlk 3 Derece', desc: 'sorted(notlar, reverse=True) ile en yüksek 3 puanı dilimleme ([:3]) kullanarak yazdır.' }
      ]
    },
    {
      re: /python.*(fonksiyon|def|return)/i,
      mistakes: [
        'Fonksiyon içinde sonucu return ile döndürmek yerine yalnızca print() yazıp dışarıda None almak.',
        'Fonksiyonu tanımlamadan önceki satırda çağırmak veya parametre sayısını eksik göndermek.'
      ],
      alternatives: [
        'Varsayılan parametre (def kdv(fiyat, oran=0.20):) kullanarak hem tek hem çift argümanla çalışan esnek fonksiyonlar yazabilirsin.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'İkinci Çağrı Testi', desc: 'Tanımladığın fonksiyonu iki farklı argümanla çağırıp sonuçlarını yazdır.' },
        { lvl: 'Orta', title: 'Varsayılan Parametre', desc: 'Fonksiyona varsayılan değer alan ikinci bir parametre ekleyip iki şekilde test et.' },
        { lvl: 'İleri', title: 'Fonksiyon İçinden Fonksiyon', desc: 'İki yardımcı fonksiyon yazıp birinin return çıktısını diğerine girdi olarak aktar.' }
      ]
    },
    {
      re: /html.*(başlık|paragraf|metin|temel|etiket|sayfa)/i,
      mistakes: [
        'Açılan <h1> veya <p> etiketini kapatmayı (</h1>, </p>) unutarak sonraki öğelerin stilini bozmak.',
        'Görsel boyutu büyütmek için birden fazla alakasız <h1> kullanmak yerine h1 → h2 → h3 hiyerarşisini korumamak.'
      ],
      alternatives: [
        'Vurgu için <b> yerine anlamsal <strong>, italik vurgu için <i> yerine <em> kullanmak ekran okuyucular için daha doğrudur.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Başlık Hiyerarşisi', desc: 'Sayfaya bir <h2> alt başlık ve <strong> vurgulu yeni bir <p> paragraf ekle.' },
        { lvl: 'Orta', title: 'Anlamsal Bölümleme', desc: 'İçeriği <header>, <main> ve <footer> anlamsal kapsayıcılarına ayır.' },
        { lvl: 'İleri', title: 'Erişilebilir Kart Yapısı', desc: '<article> içinde başlık, açıklama, görsel (alt öznitelikli) ve eylem bağlantısı kur.' }
      ]
    },
    {
      re: /html.*(liste|bağlantı|link|görsel|img|tablo|form)/i,
      mistakes: [
        '<img> etiketinde erişilebilirlik için zorunlu alt="..." açıklamasını boş bırakmak.',
        '<ul> veya <ol> dışına doğrudan <li> yazmak ya da <a href="..."> yerine src="..." yazmak.'
      ],
      alternatives: [
        'Form alanlarında <label for="id"> kullanarak etikete tıklandığında ilgili giriş kutusuna odaklanılmasını sağlayabilirsin.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Yeni Öğe Ekleme', desc: 'Mevcut liste/tablo/form yapısına anlamlı bir satır veya madde daha ekle.' },
        { lvl: 'Orta', title: 'Erişilebilirlik Denetimi', desc: 'Tüm görsellere açıklayıcı alt, bağlantılara net metin, girdilere <label> bağla.' },
        { lvl: 'İleri', title: 'İç İçe Yapı Kurma', desc: 'Başlık + liste + eylem düğmesi içeren mini bir okul etkinlik bileşeni oluştur.' }
      ]
    },
    {
      re: /css.*(flex|grid|yerleşim|hizala|duyarlı|responsive)/i,
      mistakes: [
        'display: flex veya display: grid kuralını çocuk öğelere değil, kapsayıcı (ebeveyn) öğeye vermeyi unutmak.',
        'Sabit px genişlik verip 320px telefon görünümünde yatay taşmaya sebep olmak.'
      ],
      alternatives: [
        'Tek boyutlu hizalamada Flexbox (gap + justify-content), iki boyutlu kart ızgarasında grid-template-columns: repeat(auto-fit, minmax(...)) kullanabilirsin.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Boşluk ve Hizalama', desc: 'gap değerini 16px yapıp öğeleri yatayda ortala ve ▯ telefon görünümünde test et.' },
        { lvl: 'Orta', title: 'Esnek Satır Sarma', desc: 'flex-wrap: wrap veya auto-fit Grid ekleyerek dar ekranda kartların alta geçmesini sağla.' },
        { lvl: 'İleri', title: 'Kırılım Noktası Tasarımı', desc: 'Kart genişliklerini max-width ve % ile kurarak hem 320px hem 100% önizlemede taşmasız düzen oluştur.' }
      ]
    },
    {
      re: /css/i,
      mistakes: [
        'CSS özellik satırının sonuna noktalı virgül (;) koymamak veya sınıf seçicisinde baştaki noktayı (.) unutmak.',
        'padding (iç boşluk) ile margin (dış boşluk) etkisini karıştırmak.'
      ],
      alternatives: [
        'Renklerde düz renk adı yerine HEX (#6845e5), rgb() veya hsl() notasyonları aynı şekilde geçerlidir.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Renk ve Köşe Stili', desc: '.kart arka plan rengini ve border-radius değerini değiştirip kontrastı koru.' },
        { lvl: 'Orta', title: 'Kutu Modeli Dengesi', desc: 'padding, border ve box-shadow ekleyerek kart derinliğini artır.' },
        { lvl: 'İleri', title: 'Duyarlı Kart Bileşeni', desc: 'Mobil (▯) ve masaüstü (▣) önizlemede dengeli görünen tam bir kart stili yaz.' }
      ]
    },
    {
      re: /sql.*(group|avg|count|sum|min|max|toplama|özet)/i,
      mistakes: [
        'GROUP BY kullanırken SELECT listesindeki gruplanmamış sütunu GROUP BY içine eklemeyi unutmak.',
        'WHERE ile toplama fonksiyonunu (AVG/COUNT) filtrelemeye çalışmak (satırlar WHERE ile, gruplar GROUP BY sonrası).'
      ],
      alternatives: [
        'COUNT(*) tüm satırları sayar; ORDER BY ile grupları ortalama veya sayıya göre sıralayabilirsin.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Sınıf Bazlı Sayım', desc: 'SELECT sinif, COUNT(*) FROM ogrenciler GROUP BY sinif sorgusunu çalıştır.' },
        { lvl: 'Orta', title: 'Kulüp Ortalaması', desc: 'Her kulübün ortalama ve en yüksek notunu (AVG, MAX) aynı sorguda listele.' },
        { lvl: 'İleri', title: 'Filtreli Grup Özeti', desc: 'WHERE notu >= 60 ile geçenleri süzüp kulüplere göre ortalama notu hesapla.' }
      ]
    },
    {
      re: /sql/i,
      mistakes: [
        'Sorgu sırasını karıştırmak — doğru sıra her zaman: SELECT → FROM → WHERE → GROUP BY → ORDER BY → LIMIT.',
        'Metin filtrelerinde (ör. sinif = \'10-A\') tek tırnak kullanmayı unutmak.'
      ],
      alternatives: [
        'Aralık filtresinde notu >= 70 AND notu <= 90 yerine notu BETWEEN 70 AND 90 yazmak da aynı satırları döndürür.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Sütun Seçimi', desc: 'ogrenciler tablosundan yalnızca ad ve kulup sütunlarını listele.' },
        { lvl: 'Orta', title: 'Koşullu Sıralama', desc: 'WHERE notu >= 75 koşulunu ekleyip ORDER BY notu DESC ile büyükten küçüğe sırala.' },
        { lvl: 'İleri', title: 'Çoklu Koşul & Sınır', desc: 'AND/OR veya LIKE \'A%\' filtresi ile ilk 3 kaydı (LIMIT 3) getir.' }
      ]
    },
    {
      re: /(arduino|esp).*(pwm|analog|potansiyometre|adc|sensör)/i,
      mistakes: [
        'ESP32 ADC (0–4095, 12-bit) ile Arduino UNO ADC (0–1023, 10-bit) aralığını karıştırmak.',
        'PWM çıkışını (analogWrite / ledcWrite) 0–255 aralığı dışına taşırmak veya analog pinle dijital pini karıştırmak.'
      ],
      alternatives: [
        'Sensör değerini PWM aralığına çevirmek için map(deger, 0, 1023, 0, 255) fonksiyonu doğrudan bölme (deger / 4) yerine kullanılabilir.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Seri Monitörde Oku', desc: 'Sensör değerini Serial.println(...) ile yazdırıp sürgüyü değiştirerek gözlemle.' },
        { lvl: 'Orta', title: 'Eşik Kontrollü Uyarı', desc: 'Sensör değeri yarı eşiği geçtiğinde LED pinini HIGH, altında LOW yap.' },
        { lvl: 'İleri', title: 'Orantılı Parlaklık', desc: 'Okunan analog değeri map() ile 0–255 aralığına ölçekleyip PWM çıkışına aktar.' }
      ]
    },
    {
      re: /(arduino|esp)/i,
      mistakes: [
        'setup() içinde pinMode(pin, OUTPUT) tanımlamadan digitalWrite() çağırmak.',
        'Komut sonunda noktalı virgül (;) unutmak veya digitalwrite şeklinde küçük harfle yazmak.'
      ],
      alternatives: [
        'Sabit pin numarasını her satırda tekrarlamak yerine const int LED_PIN = 13; tanımlamak bakımı kolaylaştırır.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Süre Değişimi', desc: 'delay(...) süresini değiştirerek LED yanıp sönme ritmini hızlandır.' },
        { lvl: 'Orta', title: 'Seri Durum Bildirimi', desc: 'LED açıldığında ve kapandığında Serial.println() ile durum mesajı yazdır.' },
        { lvl: 'İleri', title: 'Çift Durumlu Döngü', desc: 'İki farklı gecikme süresiyle SOS veya uyarı sinyali deseni oluştur.' }
      ]
    },
    {
      re: /js|javascript/i,
      mistakes: [
        'const ile tanımlanan bir sabite tekrar atama yapmaya çalışmak (değişecek değerler için let kullan).',
        'Süslü parantez { } veya parantez eşleşmesini eksik bırakmak.'
      ],
      alternatives: [
        'Diziler üzerinde döngü kurarken klasik for yerine .map(), .filter() ve .reduce() yöntemleri de geçerli çözümlerdir.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Değişken & Konsol', desc: 'İki değişken tanımlayıp sonucu şablon metin (`Sonuç: ${x}`) ile console.log() yap.' },
        { lvl: 'Orta', title: 'Dizi İşleme', desc: 'Bir sayı dizisinden .filter() ile eşik üstü elemanları seçip konsola yazdır.' },
        { lvl: 'İleri', title: 'Yeniden Kullanılabilir Fonksiyon', desc: 'Ok fonksiyonu (=>) ile parametreli hesaplama fonksiyonu yazıp 2 farklı veriyle test et.' }
      ]
    }
  ];

  function matchTopic(mod, lesson) {
    const key = (mod.id || '') + ' ' + (mod.name || '') + ' ' + (lesson?.title || '') + ' ' + (lesson?.theory || '').slice(0, 120);
    return TOPIC_BANK.find(t => t.re.test(key)) || null;
  }

  function extractLessonSpecifics(mod, lesson) {
    const title = lesson?.title || mod.name;
    const pts = Array.isArray(lesson?.points) ? lesson.points : [];
    const hint = lesson?.hint || '';
    const topic = matchTopic(mod, lesson);

    const mistakes = [];
    if (topic) mistakes.push(...topic.mistakes);
    if (hint) mistakes.push('"' + title + '" görevi için kritik nokta: ' + hint);
    if (mistakes.length < 2) {
      mistakes.push('"' + title + '" konusunda sözdizimi, büyük/küçük harf ve parantez eşleşmesini kontrol etmeden çalıştırmak.');
      if (pts[0]) mistakes.push('Temel kuralı gözden kaçırmak: ' + pts[0]);
    }

    const alternatives = [];
    if (topic) alternatives.push(...topic.alternatives);
    if (pts[1]) alternatives.push('Konu kavramı ("' + title + '"): ' + pts[1]);
    if (!alternatives.length) {
      alternatives.push('"' + title + '" hedef çıktısını üreten farklı değişken adları ve temiz alternatif yapılar geçerli kabul edilir.');
    }

    return { mistakes: mistakes.slice(0, 3), alternatives: alternatives.slice(0, 2), topic };
  }

  function explainLine(rawLine, mode) {
    const t = String(rawLine || '').trim();
    if (!t) return 'Okunabilirliği artırmak için bırakılmış boş satır.';
    if (/^(#|\/\/|--|<!--)/.test(t)) return 'Yorum satırı: bilgisayar tarafından çalıştırılmaz, kodu okuyan kişi için açıklama sağlar.';
    if (mode === 'python') {
      if (/^import\s+/.test(t) || /^from\s+/.test(t)) return 'Harici veya yerleşik bir Python modülünü programa dahil eder.';
      if (/^def\s+(\w+)/.test(t)) return 'Tekrar kullanılabilen bir fonksiyon (' + RegExp.$1 + ') tanımlar.';
      if (/^class\s+(\w+)/.test(t)) return 'Nesne yönelimli bir sınıf şablonu (' + RegExp.$1 + ') oluşturur.';
      if (/^for\s+/.test(t)) return 'Belirtilen aralık veya koleksiyon boyunca tekrarlayan for döngüsünü başlatır.';
      if (/^while\s+/.test(t)) return 'Koşul doğru (True) kaldığı sürece tekrarlayan while döngüsü kurar.';
      if (/^if\s+/.test(t)) return 'Koşulun doğru olup olmadığını denetler; doğruysa girintili bloğu çalıştırır.';
      if (/^elif\s+/.test(t)) return 'Önceki koşul yanlışsa yeni bir alternatif koşulu kontrol eder.';
      if (/^else\s*:/.test(t)) return 'Üstteki tüm koşullar yanlış olduğunda çalışacak varsayılan bloktur.';
      if (/^return\b/.test(t)) return 'Fonksiyonun hesapladığı sonucu çağrıldığı yere geri döndürür.';
      if (/^print\s*\(/.test(t)) return 'Parantez içindeki metin veya değişken değerini çıktı konsoluna yazdırır.';
      if (/\.append\s*\(/.test(t)) return 'Listenin sonuna yeni bir eleman ekler.';
      if (/^[A-Za-z_]\w*\s*=[^=]/.test(t)) return 'Sağ taraftaki değeri/hesabı sol taraftaki değişkene atar.';
    }
    if (mode === 'html') {
      if (/^<!DOCTYPE/i.test(t)) return 'Tarayıcıya belgenin modern HTML5 standardında olduğunu bildirir.';
      if (/^<h[1-6]\b/i.test(t)) return 'Sayfa veya bölüm başlığı oluşturur (h1 en büyük, h6 en küçük).';
      if (/^<p\b/i.test(t)) return 'Metin paragrafı tanımlar.';
      if (/^<a\b/i.test(t)) return 'Başka bir sayfaya veya bölüme tıklanabilir bağlantı (link) ekler.';
      if (/^<img\b/i.test(t)) return 'Sayfaya görsel yerleştirir; alt özniteliği ekran okuyucular için açıklama sağlar.';
      if (/^<button\b/i.test(t)) return 'Kullanıcının tıklayabileceği etkileşimli düğme oluşturur.';
      if (/^<(ul|ol|li)\b/i.test(t)) return 'Sırasız/sıralı liste veya liste maddesi tanımlar.';
      if (/^<\//.test(t)) return 'Daha önce açılmış bir HTML etiketini kapatır.';
      if (/^<[a-z]/i.test(t)) return 'HTML öğesini ve varsa class/id özniteliklerini başlatır.';
    }
    if (mode === 'css') {
      if (/\{$/.test(t)) return 'Stil kurallarının uygulanacağı HTML seçicisini (etiket, .sınıf veya #id) belirtir.';
      if (/^\}$/.test(t)) return 'Seçiciye ait CSS kural bloğunu kapatır.';
      if (/display\s*:/i.test(t)) return 'Öğenin sayfadaki yerleşim modelini (flex, grid, block vb.) belirler.';
      if (/color\s*:/i.test(t)) return 'Metin rengini ayarlar.';
      if (/background/i.test(t)) return 'Arka plan rengini veya renk geçişini tanımlar.';
      if (/padding\s*:/i.test(t)) return 'Öğenin içeriği ile kenarlığı arasındaki iç boşluğu ayarlar.';
      if (/margin\s*:/i.test(t)) return 'Öğenin dış çevresindeki diğer öğelerle olan boşluğunu ayarlar.';
      if (/border-radius/i.test(t)) return 'Kutunun köşelerini belirtilen yarıçapta yuvarlatır.';
      if (/:/.test(t)) return 'CSS özellik-değer çifti ile görsel stili tanımlar.';
    }
    if (mode === 'sql') {
      if (/^SELECT\b/i.test(t)) return 'Sonuç tablosunda gösterilecek sütunları veya toplama fonksiyonlarını seçer.';
      if (/^FROM\b/i.test(t)) return 'Verilerin okunacağı veritabanı tablosunu belirtir.';
      if (/^WHERE\b/i.test(t)) return 'Yalnızca belirtilen koşulu sağlayan satırları filtreler.';
      if (/^GROUP\s+BY\b/i.test(t)) return 'Satırları ortak sütun değerine göre gruplar (COUNT/AVG ile birlikte).';
      if (/^ORDER\s+BY\b/i.test(t)) return 'Sonuçları artan (ASC) veya azalan (DESC) düzende sıralar.';
      if (/^LIMIT\b/i.test(t)) return 'Döndürülecek en fazla satır sayısını sınırlar.';
    }
    if (mode === 'board') {
      if (/void\s+setup\s*\(/.test(t)) return 'Kart açıldığında yalnızca 1 kez çalışan başlangıç ayar bloğudur.';
      if (/void\s+loop\s*\(/.test(t)) return 'Kart çalıştığı sürece sonsuz döngüde tekrar eden ana bloktur.';
      if (/pinMode\s*\(/.test(t)) return 'Belirtilen dijital pini giriş (INPUT) veya çıkış (OUTPUT) olarak yapılandırır.';
      if (/digitalWrite\s*\(/.test(t)) return 'Çıkış pinine HIGH (enerji var) veya LOW (0V) sinyali gönderir.';
      if (/analogRead\s*\(/.test(t)) return 'Sensörden gelen analog gerilimi sayısal ADC değerine çevirip okur.';
      if (/Serial\.begin/.test(t)) return 'Bilgisayarla seri haberleşmeyi belirtilen baud hızında başlatır.';
      if (/Serial\.print/.test(t)) return 'Metin veya sensör değerini Seri Monitör penceresine yazar.';
      if (/delay\s*\(/.test(t)) return 'Programı parantez içindeki milisaniye (1000 ms = 1 sn) kadar bekletir.';
    }
    if (mode === 'js') {
      if (/^(const|let|var)\s+/.test(t)) return 'Yeni bir değişken/sabit tanımlar ve başlangıç değerini atar.';
      if (/^function\s+/.test(t)) return 'Tekrar çağrılabilen JavaScript fonksiyonu tanımlar.';
      if (/console\.log\s*\(/.test(t)) return 'Verilen ifadeyi geliştirici çıktı konsoluna yazdırır.';
      if (/^(if|else|for|while)\b/.test(t)) return 'Programın akışını koşula veya döngüye göre yönlendirir.';
    }
    if (/^\}$/.test(t)) return 'Açılan kod bloğunu kapatır.';
    if (/=/.test(t)) return 'Değişkene veya özelliğe değer ataması / karşılaştırma gerçekleştirir.';
    return 'Bu komut örnek uygulamanın adım adım yürütme akışını sürdürür.';
  }

  function renderCommonMistakes(host, mod, lesson) {
    if (!host || !mod) return;
    const spec = extractLessonSpecifics(mod, lesson);
    const lbl = lesson?.title ? (mod.name + ' — ' + lesson.title) : mod.name;
    host.innerHTML =
      '<div class="v42-ped-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;margin-top:14px">' +
        '<div style="padding:12px 14px;border-radius:12px;background:rgba(245,158,11,.08);border:1px solid rgba(245,158,11,.32)">' +
          '<strong style="display:block;margin-bottom:6px;color:#b45309">⚠ Sık Yapılan Hatalar (' + esc(lbl) + ')</strong>' +
          '<ul style="margin:0;padding-left:18px;font-size:13px;display:grid;gap:4px">' +
            spec.mistakes.map(x => '<li>' + esc(x) + '</li>').join('') +
          '</ul>' +
        '</div>' +
        '<div style="padding:12px 14px;border-radius:12px;background:rgba(16,185,129,.08);border:1px solid rgba(16,185,129,.3)">' +
          '<strong style="display:block;margin-bottom:6px;color:#047857">✓ Alternatif Doğru Çözüm Yolları</strong>' +
          '<ul style="margin:0;padding-left:18px;font-size:13px;display:grid;gap:4px">' +
            spec.alternatives.map(x => '<li>' + esc(x) + '</li>').join('') +
          '</ul>' +
        '</div>' +
      '</div>';
  }

  function renderLineExplainer(host, mode, code) {
    if (!host) return;
    const lines = String(code || '').replace(/\r/g, '').split('\n');
    host.innerHTML =
      '<details class="v42-line-exp" style="margin-top:12px;border:1px solid var(--line);border-radius:12px;padding:10px 12px;background:var(--surface-2)">' +
        '<summary style="cursor:pointer;font-weight:700;font-size:13.5px;user-select:none">🔍 Satır Satır Kod Açıklaması (' + lines.length + ' satır — incelemek için tıkla)</summary>' +
        '<div style="display:grid;gap:4px;margin-top:10px">' +
          lines.map((ln, i) =>
            '<button type="button" data-exp-ln="' + i + '" style="display:flex;align-items:flex-start;gap:10px;text-align:left;padding:6px 8px;border-radius:8px;border:1px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer;font:12.5px/1.4 ui-monospace,Consolas,monospace">' +
              '<span style="min-width:24px;color:var(--muted);font-weight:700">' + (i + 1) + '</span>' +
              '<code style="flex:1;white-space:pre-wrap;word-break:break-word">' + esc(ln || ' ') + '</code>' +
            '</button>'
          ).join('') +
        '</div>' +
        '<div id="v42LineExpOut" role="status" style="margin-top:8px;padding:9px 12px;border-radius:10px;background:var(--surface);border-left:4px solid var(--accent);font-size:13px">' +
          '<strong>Satır 1:</strong> ' + esc(explainLine(lines[0] || '', mode)) +
        '</div>' +
      '</details>';

    const out = host.querySelector('#v42LineExpOut');
    host.querySelectorAll('[data-exp-ln]').forEach(btn => {
      btn.onclick = () => {
        const i = Number(btn.dataset.expLn);
        host.querySelectorAll('[data-exp-ln]').forEach(b => { b.style.borderColor = 'var(--line)'; b.style.background = 'var(--surface)'; });
        btn.style.borderColor = 'var(--accent)';
        btn.style.background = 'rgba(104,69,229,.08)';
        out.innerHTML = '<strong>Satır ' + (i + 1) + ':</strong> ' + esc(explainLine(lines[i], mode));
      };
    });
  }

  function renderLevelDrills(host, mod, lesson, applyToEditor) {
    if (!host || !mod || !lesson) return;
    const topic = matchTopic(mod, lesson);
    const ex0 = lesson.examples?.[0]?.code || lesson.starter || '';
    const ex1 = lesson.examples?.[1]?.code || lesson.starter || '';
    const baseStarter = String(lesson.starter || '');
    const title = lesson.title || mod.name;
    const colors = { Kolay: '#10b981', Orta: '#f59e0b', 'İleri': '#7c3aed' };

    const drills = topic && Array.isArray(topic.drills)
      ? [
          { ...topic.drills[0], color: colors.Kolay, code: ex0 },
          { ...topic.drills[1], color: colors.Orta, code: ex1 },
          { ...topic.drills[2], color: colors['İleri'], code: baseStarter }
        ]
      : [
          { lvl: 'Kolay', color: colors.Kolay, title: title + ' — Örneği Uyarla', desc: 'Bu dersin ilk örneğini editöre alıp kendi verilerinle çalıştır: ' + (lesson.examples?.[0]?.label || title) + '.', code: ex0 },
          { lvl: 'Orta', color: colors.Orta, title: title + ' — Görevi Genişlet', desc: (lesson.hint ? lesson.hint + ' Ardından ' : '') + title + ' yapısına ek bir çıktı veya özellik kat.', code: ex1 },
          { lvl: 'İleri', color: colors['İleri'], title: title + ' — Bağımsız Çözüm', desc: 'Başlangıç kodundan hareketle "' + title + '" görevini alternatif bir yaklaşımla çöz ve doğrula.', code: baseStarter }
        ];

    host.innerHTML =
      '<div class="v42-drills" style="margin-top:14px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--surface-2)">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">' +
          '<strong style="font-size:13.5px">🎯 Konuya Özgü Seviyeli Alıştırmalar — ' + esc(title) + ' (Kolay · Orta · İleri)</strong>' +
          '<a class="secondary sm" href="code-studio.html" style="text-decoration:none;font-size:12px">Code Studio 3.1’de Genişlet →</a>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px">' +
          drills.map((d, di) =>
            '<div style="padding:10px;border-radius:10px;background:var(--surface);border:1px solid var(--line);display:grid;gap:5px;font-size:12.5px">' +
              '<span style="font-weight:800;color:' + d.color + '">● ' + d.lvl + ' — ' + esc(d.title) + '</span>' +
              '<p style="margin:0;color:var(--muted)">' + esc(d.desc) + '</p>' +
              '<button type="button" class="secondary sm" data-v42-drill="' + di + '" style="justify-self:start;font-size:11.5px">Editöre Yükle</button>' +
            '</div>'
          ).join('') +
        '</div>' +
      '</div>';

    host.querySelectorAll('[data-v42-drill]').forEach(btn => {
      btn.onclick = () => {
        const d = drills[Number(btn.dataset.v42Drill)];
        if (d && typeof applyToEditor === 'function') applyToEditor(d.code, d.lvl + ' seviye (' + d.title + ') editöre yüklendi: ' + d.desc);
      };
    });
  }

  window.LCV42Pedagogy = { explainLine, renderCommonMistakes, renderLineExplainer, renderLevelDrills };
})();
