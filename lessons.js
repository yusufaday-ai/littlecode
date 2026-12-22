// LittleCode (littlecode.com.tr) — Temel Atölye Müfredatı (8 Alan, 61 Ders, 140+ Örnek, 40 Test Sorusu)
const L = (cfg) => ({
  title: cfg.title,
  theory: cfg.theory,
  points: cfg.points || [],
  tip: cfg.tip || '',
  examples: cfg.examples || [],
  task: cfg.task,
  starter: cfg.starter,
  solution: cfg.solution,
  hint: cfg.hint,
  check: cfg.check || {},
  cssPreview: cfg.cssPreview || null,
  labKind: cfg.labKind || null
});

const modules = [
  /* ===================== 1. HTML (10 Ders) ===================== */
  {
    id: 'html',
    name: 'HTML',
    cat: 'Web & Mobil',
    icon: '< >',
    color: '#ce5c38',
    desc: 'Web sayfalarının iskeletini, anlamsal yapısını, tabloları ve erişilebilir formları sıfırdan kur.',
    mode: 'html',
    lessons: [
      L({
        title: 'Başlıklar ve Paragraflar',
        theory: 'HTML (HyperText Markup Language), bir web sayfasının iskeletini oluşturan işaretleme dilidir. Sayfadaki içerikler açılış (<etiket>) ve kapanış (</etiket>) etiketleri arasına yazılır. <h1> en önemli ana başlığı, <h2>–<h6> alt başlık hiyerarşisini, <p> ise düzenli metin paragraflarını tanımlar.',
        points: [
          'Her sayfada ana konuyu anlatan tek bir `<h1>` başlığı bulunması hem erişilebilirlik hem SEO açısından en iyi uygulamadır.',
          'Alt bölümler için sırayla `<h2>`, `<h3>` kullanarak başlık düzeylerini atlamadan ilerle.',
          'Paragraflar `<p>...</p>` ile ayrılır; tarayıcı paragraflar arasına otomatik boşluk ekler.',
          'Satır içi zorunlu kırılma için `<br>`, konuyu bölen yatay çizgi için `<hr>` kullanılır.'
        ],
        tip: 'Başlık etiketlerini sadece yazıyı büyütmek için değil, belgenin mantıksal yapısını göstermek için kullan; görsel boyutlandırmayı CSS ile yap.',
        examples: [
          {
            label: 'Temel Sayfa Girişi',
            desc: 'Ana başlık ve açıklama paragrafından oluşan en temel HTML bloğu.',
            code: '<h1>LittleCode Akademi</h1>\n<p>Kod yazarak öğrenmeye hoş geldin.</p>'
          },
          {
            label: 'Başlık Hiyerarşisi',
            desc: 'Ana başlık, alt başlıklar ve yatay ayırıcı çizgi ile düzenli bir makale taslağı.',
            code: '<h1>Web Geliştirme Rehberi</h1>\n<p>Modern web sayfaları üç temel teknolojiden oluşur.</p>\n<hr>\n<h2>1. HTML</h2>\n<p>Sayfanın yapısını ve içeriğini belirler.</p>\n<h3>Neden Önemlidir?</h3>\n<p>Ekran okuyucular ve arama motorları HTML yapısını okur.</p>'
          }
        ],
        task: 'Bir <h1> etiketiyle "LittleCode" başlığını, bir <h2> alt başlığını ve en az bir cümlelik <p> paragrafını oluştur.',
        starter: '<!-- Ana başlık, alt başlık ve paragrafı buraya yaz -->\n',
        solution: '<h1>LittleCode</h1>\n<h2>Kodlama Atölyesi</h2>\n<p>Etkileşimli derslerle adım adım yazılım öğreniyorum.</p>',
        hint: '<h1>LittleCode</h1>, <h2>...</h2> ve <p>...</p> etiketlerini kullan.',
        check: { html: [['h1', 'LittleCode'], ['h2'], ['p']] }
      }),
      L({
        title: 'Metin Biçimlendirme ve Alıntılar',
        theory: 'HTML, metinlerin yalnızca görünümünü değil anlamını da vurgulamaya olanak tanır. <strong> güçlü önem taşır (kalın görünür), <em> vurgu belirtir (eğik görünür), <mark> önemli kelimeyi öne çıkarır ve <code> satır içi kod parçalarını gösterir. Uzun alıntılar için <blockquote> kullanılır.',
        points: [
          '`<strong>` ve `<em>` anlamsal etiketlerdir; ekran okuyucular bu kelimeleri vurgulu okur.',
          '`<code>` etiketi değişken adları ve komutları eşit aralıklı (monospace) yazı tipiyle gösterir.',
          '`<mark>` sarı vurgulama, `<small>` ise dipnot/ikincil bilgi için kullanılır.',
          '`<blockquote>` alıntı paragrafı oluşturur ve görsel olarak içeriden girintilenir.'
        ],
        tip: 'Görsel kalınlık için `<b>` yerine anlam taşıyan `<strong>`, eğik yazı için `<i>` yerine `<em>` tercih et.',
        examples: [
          {
            label: 'Anlamsal Vurgular',
            desc: 'Paragraf içinde güçlü vurgu, eğik vurgu, işaretleme ve satır içi kod kullanımı.',
            code: '<p><strong>LittleCode</strong> üzerinde <em>her gün</em> en az <mark>20 dakika</mark> pratik yap.</p>\n<p>Python çıktısı için <code>print()</code> fonksiyonu kullanılır.</p>'
          },
          {
            label: 'Alıntı ve Dipnot',
            desc: 'Alıntı bloğu ve küçük açıklama metni.',
            code: '<blockquote>"Programlama, düşünmeyi öğrenmektir."</blockquote>\n<p><small>Kaynak: LittleCode Bilişim Notları</small></p>'
          }
        ],
        task: 'Bir <p> paragrafı içinde <strong> ile vurgulanmış "HTML" kelimesi, <em> ile eğik yazılmış bir kelime ve <code> etiketi içinde bir kod ifadesi kullan.',
        starter: '<p>\n  <!-- Biçimlendirilmiş cümleni buraya yaz -->\n</p>',
        solution: '<p><strong>HTML</strong> ile <em>anlamsal</em> sayfalar kurarken <code>&lt;p&gt;</code> etiketi kullanılır.</p>',
        hint: '<p> içine <strong>HTML</strong>, <em>...</em> ve <code>...</code> yerleştir.',
        check: { html: [['p strong', 'HTML'], ['p em'], ['p code']] }
      }),
      L({
        title: 'Listeler (Sırasız, Sıralı ve Tanım)',
        theory: 'Listeler ilgili öğeleri düzenli gruplamak için kullanılır. Sıranın önemli olmadığı maddeler için <ul> (sırasız liste), adım adım tarifler ve sıralamalar için <ol> (sıralı liste) tercih edilir. Her liste elemanı <li> etiketiyle yazılır. Terim-açıklama eşleştirmeleri için <dl>, <dt> ve <dd> kullanılır.',
        points: [
          '`<ul>` (unordered list) madde işaretli, `<ol>` (ordered list) numaralı liste üretir.',
          '`<ul>` ve `<ol>` içine doğrudan yalnızca `<li>` elemanları yazılmalıdır.',
          'İç içe listeler oluşturmak için bir `<li>` elemanının içine yeni bir `<ul>` veya `<ol>` koyabilirsin.',
          'Sözlük ve kavram listelerinde `<dl>` (tanım listesi), `<dt>` (terim) ve `<dd>` (açıklama) kullanılır.'
        ],
        tip: 'Gezinme menüleri (navbar) bile arka planda çoğunlukla `<ul>` ve `<li>` ile kurulur, sonra CSS ile yatay dizilir.',
        examples: [
          {
            label: 'Sırasız ve Sıralı Liste',
            desc: 'Ders listesi ve adım adım kurulum yönergesi.',
            code: '<h3>Öğreneceğimiz Diller</h3>\n<ul>\n  <li>HTML &amp; CSS</li>\n  <li>JavaScript</li>\n  <li>Python</li>\n</ul>\n<h3>Çalışma Adımları</h3>\n<ol>\n  <li>Konuyu oku</li>\n  <li>Örneği incele</li>\n  <li>Görevi tamamla</li>\n</ol>'
          },
          {
            label: 'Tanım Listesi',
            desc: 'Kavramları ve açıklamalarını temiz biçimde sunan tanım listesi.',
            code: '<dl>\n  <dt><strong>HTML</strong></dt>\n  <dd>Web sayfasının yapısını oluşturur.</dd>\n  <dt><strong>CSS</strong></dt>\n  <dd>Sayfanın renk ve yerleşimini belirler.</dd>\n</dl>'
          }
        ],
        task: 'En az 3 ders içeren bir sırasız liste (<ul>) ve en az 2 adımlı bir sıralı liste (<ol>) oluştur.',
        starter: '<ul>\n  <!-- En az 3 madde ekle -->\n</ul>\n<ol>\n  <!-- En az 2 adım ekle -->\n</ol>',
        solution: '<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n  <li>Python</li>\n</ul>\n<ol>\n  <li>Kodu yaz</li>\n  <li>Çalıştır</li>\n</ol>',
        hint: '<ul> içinde 3 adet <li>, <ol> içinde 2 adet <li> kullan.',
        check: { counts: [['ul li', 3], ['ol li', 2]] }
      }),
      L({
        title: 'Bağlantılar ve Sayfa İçi Gezinme',
        theory: '<a> (anchor) etiketi bir sayfadan başka bir sayfaya, dosyaya, e-posta adresine veya aynı sayfadaki bir bölüme bağlantı verir. Hedef adres href özelliğiyle belirlenir. Dış bağlantıları yeni sekmede açarken target="_blank" ile birlikte güvenlik için rel="noopener noreferrer" eklenir.',
        points: [
          'Dış site adresleri mutlaka `https://` ile tam yazılmalıdır.',
          'Sayfa içi atlama için hedef elemana `id="iletisim"` verip bağlantıda `href="#iletisim"` kullanılır.',
          'E-posta bağlantısı için `href="mailto:bilgi@littlecode.com.tr"` biçimi kullanılır.',
          'Bağlantı metni "Tıkla" yerine "LittleCode Dersleri" gibi açıklayıcı olmalıdır.'
        ],
        tip: 'Kullanıcı linke tıklamadan nereye gideceğini anlayabilmeli; açıklayıcı metinler hem kullanıcı deneyimini hem erişilebilirliği iyileştirir.',
        examples: [
          {
            label: 'Dış Bağlantı ve Yeni Sekme',
            desc: 'Güvenli yeni sekme özellikleriyle dış web adresine bağlantı.',
            code: '<p>\n  <a href="https://littlecode.com.tr" target="_blank" rel="noopener noreferrer">LittleCode Ana Sayfa</a>\n</p>\n<p>\n  <a href="mailto:destek@littlecode.com.tr">Bize E-posta Gönder</a>\n</p>'
          },
          {
            label: 'Sayfa İçi Gezinme',
            desc: 'Üst menüden sayfa içindeki bölümlere atlama.',
            code: '<nav>\n  <a href="#dersler">Dersler</a> |\n  <a href="#iletisim">İletişim</a>\n</nav>\n<section id="dersler"><h3>Dersler</h3><p>HTML, CSS, JS, Python</p></section>\n<section id="iletisim"><h3>İletişim</h3><p>littlecode.com.tr</p></section>'
          }
        ],
        task: 'https://littlecode.com.tr adresine giden "LittleCode" bağlantısı ve #dersler bölümüne giden "Dersler" bağlantısı oluştur.',
        starter: '<nav>\n  <!-- İki bağlantıyı buraya yaz -->\n</nav>',
        solution: '<nav>\n  <a href="https://littlecode.com.tr">LittleCode</a> |\n  <a href="#dersler">Dersler</a>\n</nav>',
        hint: 'href="https://littlecode.com.tr" ve href="#dersler" özellikli iki <a> etiketi yaz.',
        check: { html: [['a[href="https://littlecode.com.tr"]', 'LittleCode'], ['a[href="#dersler"]', 'Dersler']] }
      }),
      L({
        title: 'Görseller ve Erişilebilirlik',
        theory: '<img> etiketi sayfaya görsel ekler ve kapanış etiketi olmayan (void) bir etikettir. src görselin kaynağını, alt ise görsel yüklenemediğinde veya ekran okuyucu kullanan ziyaretçiler için görseli anlatan alternatif metni belirler. width ve height vermek sayfa kaymasını (CLS) önler.',
        points: [
          'Her anlamlı görselde açıklayıcı bir `alt="..."` metni bulunmalıdır.',
          'Yalnızca süsleme amaçlı görsellerde ekran okuyucunun atlaması için boş `alt=""` kullanılır.',
          '`<figure>` ve `<figcaption>` ile görsele açıklayıcı bir alt yazı bağlayabilirsin.',
          'Bu güvenli önizleme alanında dış ağ engelli olduğundan yerel `data:image/svg+xml` vektör görselleri kullanılır.'
        ],
        tip: 'SVG görseller her ekran boyutunda net görünür ve logo/ikonlar için çok düşük dosya boyutu sunar.',
        examples: [
          {
            label: 'Alternatif Metinli Görsel',
            desc: 'Satır içi SVG rozeti ve erişilebilir alt metni.',
            code: '<img width="72" height="72" src="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 64 64%27%3E%3Crect width=%2764%27 height=%2764%27 rx=%2714%27 fill=%27%23087f70%27/%3E%3Ctext x=%2732%27 y=%2740%27 text-anchor=%27middle%27 font-family=%27monospace%27 font-size=%2724%27 fill=%27white%27%3E%26lt;/%26gt;%3C/text%3E%3C/svg%3E" alt="LittleCode logosu">'
          },
          {
            label: 'Figure ve Alt Yazı',
            desc: 'Görseli başlığıyla birlikte anlamsal olarak gruplama.',
            code: '<figure style="margin:0">\n  <img width="90" height="54" src="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2790%27 height=%2754%27%3E%3Crect width=%2790%27 height=%2754%27 rx=%278%27 fill=%27%23142b36%27/%3E%3Ccircle cx=%2726%27 cy=%2727%27 r=%2712%27 fill=%27%2353e3c8%27/%3E%3Crect x=%2746%27 y=%2719%27 width=%2730%27 height=%2716%27 rx=%274%27 fill=%27%23ffffff%27/%3E%3C/svg%3E" alt="Kod editörü simgesi">\n  <figcaption>Şekil 1: LittleCode arayüz simgesi</figcaption>\n</figure>'
          }
        ],
        task: 'Görseli <figure> içine al, alt metnini "LittleCode logosu" yap ve <figcaption> etiketiyle bir açıklama ekle.',
        starter: '<img width="64" height="64" src="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 64 64%27%3E%3Crect width=%2764%27 height=%2764%27 rx=%2714%27 fill=%27%23087f70%27/%3E%3Ctext x=%2732%27 y=%2740%27 text-anchor=%27middle%27 font-family=%27monospace%27 font-size=%2724%27 fill=%27white%27%3E%26lt;/%26gt;%3C/text%3E%3C/svg%3E" alt="">',
        solution: '<figure>\n  <img width="64" height="64" src="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 64 64%27%3E%3Crect width=%2764%27 height=%2764%27 rx=%2714%27 fill=%27%23087f70%27/%3E%3Ctext x=%2732%27 y=%2740%27 text-anchor=%27middle%27 font-family=%27monospace%27 font-size=%2724%27 fill=%27white%27%3E%26lt;/%26gt;%3C/text%3E%3C/svg%3E" alt="LittleCode logosu">\n  <figcaption>LittleCode resmi logosu</figcaption>\n</figure>',
        hint: '<figure> içine alt="LittleCode logosu" olan <img> ve bir <figcaption> ekle.',
        check: { html: [['figure img[alt="LittleCode logosu"]'], ['figure figcaption']] }
      }),
      L({
        title: 'Tablolar (thead, tbody ve colspan)',
        theory: 'Tablolar satır ve sütunlardan oluşan düzenli verileri (ders programı, fiyat listesi, not çizelgesi) göstermek için kullanılır. <table> tabloyu, <thead> başlık bölümünü, <tbody> veri bölümünü, <tr> satırı, <th> başlık hücresini ve <td> veri hücresini tanımlar. Birden fazla sütunu birleştirmek için colspan kullanılır.',
        points: [
          'Başlık satırını `<thead>`, veri satırlarını `<tbody>` içine almak tabloyu düzenli ve erişilebilir kılar.',
          '`<th>` hücreleri varsayılan olarak kalın ve ortalıdır.',
          '`colspan="2"` yatayda iki sütunu, `rowspan="2"` dikeyde iki satırı birleştirir.',
          'Tablo başlığı eklemek için `<table>` içine ilk eleman olarak `<caption>` yazabilirsin.'
        ],
        tip: 'Tabloları yalnızca gerçek tablo verileri için kullan; sayfa yerleşimi (layout) için CSS Flexbox veya Grid kullan.',
        examples: [
          {
            label: 'Başlıklı Ders Notları Tablosu',
            desc: 'thead ve tbody ayrımı yapılmış temiz bir not tablosu.',
            code: '<table border="1" style="border-collapse:collapse;width:100%">\n  <caption>Dönem Notları</caption>\n  <thead>\n    <tr><th>Ders</th><th>Not</th><th>Durum</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>HTML</td><td>95</td><td>Geçti</td></tr>\n    <tr><td>Python</td><td>88</td><td>Geçti</td></tr>\n  </tbody>\n</table>'
          },
          {
            label: 'Sütun Birleştirme (colspan)',
            desc: 'Alt toplam satırında iki sütunu birleştiren tablo örneği.',
            code: '<table border="1" style="border-collapse:collapse;width:100%">\n  <tr><th>Modül</th><th>Ders Sayısı</th></tr>\n  <tr><td>HTML</td><td>10</td></tr>\n  <tr><td>CSS</td><td>8</td></tr>\n  <tr><td colspan="2"><strong>Toplam: 18 Ders</strong></td></tr>\n</table>'
          }
        ],
        task: '<thead> içinde 3 başlık hücresi (<th>) ve <tbody> içinde en az 2 veri satırı (toplam en az 6 <td>) bulunan bir ders programı veya not tablosu oluştur.',
        starter: '<table border="1">\n  <thead>\n    \n  </thead>\n  <tbody>\n    \n  </tbody>\n</table>',
        solution: '<table border="1">\n  <thead>\n    <tr><th>Öğrenci</th><th>Ders</th><th>Puan</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>Ada</td><td>HTML</td><td>95</td></tr>\n    <tr><td>Mert</td><td>Python</td><td>90</td></tr>\n  </tbody>\n</table>',
        hint: '<thead> içine 1 <tr> ve 3 <th>, <tbody> içine 2 <tr> ve her satıra 3 <td> yaz.',
        check: { counts: [['thead th', 3], ['tbody tr', 2], ['tbody td', 6]] }
      }),
      L({
        title: 'Formlar ve Girdi Türleri',
        theory: 'Formlar kullanıcıdan veri toplamanın (kayıt, giriş, arama, iletişim) temel yoludur. <form> tüm alanları kapsar; <label> her giriş kutusunun ne amaçla kullanıldığını açıklar. <input> etiketi type özelliğine göre metin, e-posta, şifre, sayı, tarih veya onay kutusu olarak davranır. Çoklu seçenekler için <select> ve <textarea> kullanılır.',
        points: [
          'Her giriş alanını `<label>` ile eşleştir; böylece etikete tıklanınca kutu otomatik odaklanır.',
          'Doğru `type` (`email`, `number`, `password`, `date`) seçmek mobilde uygun klavyenin açılmasını sağlar.',
          'Çok satırlı mesajlar için `<textarea>`, açılır liste için `<select>` ve `<option>` kullanılır.',
          'Gönderme düğmesi için `<button type="submit">Gönder</button>` yazılır.'
        ],
        tip: 'Form alanlarına `name` özelliği vermek, veriler sunucuya gönderildiğinde her alanın doğru adla okunmasını sağlar.',
        examples: [
          {
            label: 'İletişim Formu',
            desc: 'Ad, e-posta, mesaj alanı ve gönder düğmesi içeren tam iletişim formu.',
            code: '<form style="display:grid;gap:8px;max-width:300px">\n  <label>Ad Soyad <input type="text" name="ad" placeholder="Ada Yılmaz"></label>\n  <label>E-posta <input type="email" name="eposta" placeholder="ada@ornek.com"></label>\n  <label>Mesaj <textarea name="mesaj" rows="2"></textarea></label>\n  <button type="button">Gönder</button>\n</form>'
          },
          {
            label: 'Açılır Liste ve Onay Kutusu',
            desc: 'Seviye seçimi ve bülten onay kutusu.',
            code: '<form style="display:grid;gap:8px;max-width:280px">\n  <label>Alan Seç\n    <select name="alan">\n      <option>HTML &amp; CSS</option>\n      <option>Python</option>\n      <option>Arduino</option>\n    </select>\n  </label>\n  <label><input type="checkbox"> Haftalık ipuçları al</label>\n  <button type="button">Kaydet</button>\n</form>'
          }
        ],
        task: 'Ad (text), E-posta (email), alan seçimi (<select> içinde en az 2 <option>) ve "Kaydol" düğmesi içeren bir <form> oluştur.',
        starter: '<form>\n  <!-- Form alanlarını ekle -->\n</form>',
        solution: '<form>\n  <label>Ad <input type="text"></label>\n  <label>E-posta <input type="email"></label>\n  <label>Alan <select><option>HTML</option><option>Python</option></select></label>\n  <button type="button">Kaydol</button>\n</form>',
        hint: 'input[type="text"], input[type="email"], <select> içinde iki <option> ve <button>Kaydol</button> ekle.',
        check: {
          html: [['form input[type="text"]'], ['form input[type="email"]'], ['form button', 'Kaydol']],
          counts: [['form select option', 2]]
        }
      }),
      L({
        title: 'Form Doğrulama (Validation)',
        theory: 'HTML5, JavaScript yazmadan önce tarayıcı düzeyinde temel veri doğrulaması yapabilir. required alanın boş bırakılmasını engeller; minlength/maxlength karakter sınırını, min/max sayı aralığını, pattern ise düzenli ifade (regex) biçimini denetler.',
        points: [
          '`required` özelliği zorunlu alanları işaretler.',
          'Sayısal alanlarda `min`, `max` ve artış adımı için `step` kullanılır.',
          'Parola gibi alanlarda `minlength="6"` en az karakter uzunluğunu zorunlu kılar.',
          'İstemci (HTML) doğrulaması kullanıcı deneyimi içindir; gerçek projelerde sunucu tarafında da mutlaka doğrulama yapılmalıdır.'
        ],
        tip: 'Placeholder (ipucu metni) asla `<label>` yerine geçmez; kullanıcı yazmaya başladığında placeholder kaybolur.',
        examples: [
          {
            label: 'Yaş ve Parola Doğrulama',
            desc: 'Sayı aralığı ve minimum karakter uzunluğu zorunluluğu.',
            code: '<form style="display:grid;gap:8px;max-width:280px">\n  <label>Yaş <input type="number" min="7" max="99" required></label>\n  <label>Parola <input type="password" minlength="6" required placeholder="En az 6 karakter"></label>\n  <button type="submit">Kaydı Tamamla</button>\n</form>'
          },
          {
            label: 'Desen (Pattern) Doğrulama',
            desc: 'Sadece 5 haneli posta kodu kabul eden giriş alanı.',
            code: '<form>\n  <label>Posta Kodu <input type="text" pattern="[0-9]{5}" placeholder="34000" required></label>\n  <button type="submit">Doğrula</button>\n</form>'
          }
        ],
        task: 'Zorunlu (required) bir e-posta alanı, en az 6 karakterlik (minlength="6" required) bir parola alanı ve "Giriş" düğmesi oluştur.',
        starter: '<form>\n  <input type="email">\n  <input type="password">\n  <button>Giriş</button>\n</form>',
        solution: '<form>\n  <input type="email" required>\n  <input type="password" minlength="6" required>\n  <button>Giriş</button>\n</form>',
        hint: 'E-postaya required, parolaya minlength="6" ve required özelliklerini ekle.',
        check: { html: [['form input[type="email"][required]'], ['form input[type="password"][required][minlength="6"]'], ['form button', 'Giriş']] }
      }),
      L({
        title: 'Anlamsal (Semantic) Sayfa Yapısı',
        theory: 'Anlamsal HTML etiketleri, yalnızca "bir kutu" (<div>) tanımlamak yerine içeriğin ne olduğunu açıkça söyler. <header> üst başlık alanını, <nav> gezinme menüsünü, <main> sayfanın ana içeriğini, <section> tematik bölümleri, <article> bağımsız yazıları, <footer> ise alt bilgiyi temsil eder.',
        points: [
          'Her sayfada yalnızca bir tane `<main>` etiketi bulunmalıdır.',
          'Arama motorları (Google vb.) ve görme engelli kullanıcıların ekran okuyucuları bu etiketler sayesinde sayfada hızla gezinir.',
          'Blog yazısı, ürün kartı veya haber öğesi kendi başına anlamlıysa `<article>` kullan.',
          'Anlamsal yapı kodun bakımını ve ekip çalışmasını büyük ölçüde kolaylaştırır.'
        ],
        tip: 'Bir blok sadece görsel düzenleme amaçlı sarmalayıcıysa `<div>`, anlam taşıyan bir bölge ise `<header>`, `<main>`, `<article>`, `<footer>` kullan.',
        examples: [
          {
            label: 'Tam Sayfa İskeleti',
            desc: 'Üst bilgi, menü, ana içerik, makale ve alt bilgi içeren modern sayfa yapısı.',
            code: '<header>\n  <h1>LittleCode</h1>\n  <nav><a href="#dersler">Dersler</a> | <a href="#hakkinda">Hakkında</a></nav>\n</header>\n<main>\n  <article>\n    <h2>HTML5 ile Modern Yapı</h2>\n    <p>Anlamsal etiketler webi herkes için anlaşılır kılar.</p>\n  </article>\n</main>\n<footer>© 2026 LittleCode</footer>'
          },
          {
            label: 'Bölümlenmiş Ders Sayfası',
            desc: 'Ana alan içinde birden fazla <section> kullanımı.',
            code: '<main>\n  <section><h2>Konu Anlatımı</h2><p>Temel kavramlar.</p></section>\n  <section><h2>Uygulama</h2><p>Kod editörü görevi.</p></section>\n</main>'
          }
        ],
        task: '<header> içinde <h1>, <nav> içinde en az 2 <a>, <main> içinde bir <article> (içinde <p>) ve <footer> içinde "LittleCode" yazısı bulunan anlamsal bir sayfa oluştur.',
        starter: '<header></header>\n<nav></nav>\n<main></main>\n<footer></footer>',
        solution: '<header><h1>LittleCode Akademi</h1></header>\n<nav><a href="#html">HTML</a> <a href="#css">CSS</a></nav>\n<main><article><p>Anlamsal web geliştirme dersi.</p></article></main>\n<footer>LittleCode</footer>',
        hint: '<header><h1>...</h1></header>, <nav> içine 2 <a>, <main><article><p>...</p></article></main> ve <footer>LittleCode</footer> yaz.',
        check: { html: [['header h1'], ['main article p'], ['footer', 'LittleCode']], counts: [['nav a', 2]] }
      }),
      L({
        title: 'Açılır Bilgi (details) ve Modern Kart',
        theory: 'HTML5, JavaScript yazmadan bile etkileşimli bileşenler sunar. <details> ve <summary> etiketleri tıklanınca açılıp kapanan sıkça sorulan sorular (SSS / akordeon) kutusu oluşturur. <progress> ilerleme çubuğunu, <time> ise tarih/saat bilgisini makine tarafından okunabilir biçimde belirtir.',
        points: [
          '`<details>` içine ilk eleman olarak `<summary>` yazılır; başlığa tıklanınca alt içerik açılır/kapanır.',
          '`<details open>` yazarsan kutu başlangıçta açık gelir.',
          '`<progress value="70" max="100"></progress>` erişilebilir bir ilerleme çubuğu üretir.',
          'Bu yerleşik etiketler ek kütüphane gerektirmez ve klavye ile tam uyumludur.'
        ],
        tip: 'SSS (Sıkça Sorulan Sorular) ve ipucu kutuları için karmaşık JavaScript yerine önce yerleşik `<details>` etiketini değerlendir.',
        examples: [
          {
            label: 'Etkileşimli SSS Kutusu',
            desc: 'Tıklanınca açılan soru-cevap bileşeni.',
            code: '<details open>\n  <summary><strong>LittleCode ücretsiz mi?</strong></summary>\n  <p>Evet, tüm dersler ve etkileşimli atölyeler tamamen ücretsizdir.</p>\n</details>\n<details>\n  <summary><strong>İlerlemem nerede saklanır?</strong></summary>\n  <p>Tarayıcının yerel depolama alanında (localStorage) güvenle saklanır.</p>\n</details>'
          },
          {
            label: 'Ders İlerleme Kartı',
            desc: '<article> ve <progress> ile hazırlanmış ders kartı.',
            code: '<article style="border:1px solid #cce3dd;padding:12px;border-radius:10px">\n  <h3>HTML Atölyesi</h3>\n  <p>Tamamlanan: 9 / 10</p>\n  <progress value="9" max="10"></progress>\n</article>'
          }
        ],
        task: 'Bir <details> bloğu (içinde <summary> ve <p>) ile en az bir <progress> çubuğu oluştur.',
        starter: '<!-- Açılır bilgi kutusu ve ilerleme çubuğu ekle -->\n',
        solution: '<details>\n  <summary>HTML nedir?</summary>\n  <p>Web sayfalarının yapısını oluşturan işaretleme dilidir.</p>\n</details>\n<progress value="10" max="10"></progress>',
        hint: '<details><summary>...</summary><p>...</p></details> ve <progress value="10" max="10"></progress> kullan.',
        check: { html: [['details summary'], ['details p'], ['progress']] }
      })
    ],
    quiz: [
      { q: 'Bir web sayfasında en önemli ana başlık için hangi etiket kullanılır?', opts: ['<h1>', '<head>', '<p>', '<title>'], ans: 0, exp: '<h1> sayfa içindeki en yüksek düzeyli görünür ana başlıktır; <title> ise tarayıcı sekme başlığını belirler.' },
      { q: 'Görsel yüklenmediğinde ve ekran okuyucularda görseli açıklayan özellik hangisidir?', opts: ['src', 'title', 'alt', 'href'], ans: 2, exp: 'alt özelliği erişilebilirlik açısından zorunludur ve görselin metin karşılığını verir.' },
      { q: 'Sıralı (numaralı) bir liste oluşturmak için hangi etiket çifti kullanılır?', opts: ['<ul> ve <li>', '<ol> ve <li>', '<dl> ve <dt>', '<list> ve <item>'], ans: 1, exp: '<ol> (ordered list) numaralı liste oluşturur, her öğe <li> ile tanımlanır.' },
      { q: 'Bir form alanının boş bırakılmasını engellemek için hangi HTML5 özelliği eklenir?', opts: ['readonly', 'placeholder', 'required', 'disabled'], ans: 2, exp: 'required özelliği alan doldurulmadan formun gönderilmesini engeller.' },
      { q: 'JavaScript yazmadan tıklanınca açılıp kapanan bilgi kutusu hangi etiketle yapılır?', opts: ['<section>', '<details> ve <summary>', '<article>', '<blockquote>'], ans: 1, exp: '<details> içinde <summary> kullanıldığında yerleşik bir akordeon bileşeni elde edilir.' }
    ]
  },

  /* ===================== 2. CSS (8 Ders) ===================== */
  {
    id: 'css',
    name: 'CSS',
    cat: 'Web & Mobil',
    icon: '#',
    color: '#3c71ce',
    desc: 'Seçiciler, kutu modeli, gölgeler, Flexbox, Grid, duyarlı tasarım ve CSS değişkenleriyle modern arayüzler tasarla.',
    mode: 'css',
    lessons: [
      L({
        title: 'Seçiciler, Renk ve Tipografi',
        cssPreview: 'kart',
        theory: 'CSS (Cascading Style Sheets), HTML elemanlarının görsel görünümünü belirler. Bir CSS kuralı seçici (ör. .kart), özellik (color, font-size, font-weight) ve değerden oluşur. Sınıf seçicileri nokta (.), kimlik seçicileri kare (#) ile başlar.',
        points: [
          '`color` yazı rengini, `background-color` arka plan rengini belirler.',
          '`font-size` yazı boyutunu (`px`, `rem`), `font-weight` kalınlığı (`400`–`800`), `line-height` satır aralığını ayarlar.',
          '`letter-spacing` harf aralığını, `text-align` metin hizalamasını kontrol eder.',
          'Renkler ad (`teal`), HEX (`#087f70`) veya `rgb(8, 127, 112)` biçiminde yazılabilir.'
        ],
        tip: 'Okunabilirlik için metin ile arka plan arasında yeterli renk kontrastı olmasına dikkat et.',
        examples: [
          {
            label: 'Temel Metin Stili',
            desc: 'Renk, yazı boyutu ve kalınlık ayarlama.',
            code: '.kart {\n  color: #087f70;\n  font-size: 22px;\n  font-weight: 700;\n}'
          },
          {
            label: 'Tipografi ve Hizalama',
            desc: 'Koyu kart üzerine açık renk, ortalanmış ve geniş harf aralıklı başlık.',
            code: '.kart {\n  background-color: #142b36;\n  color: #ffffff;\n  font-size: 20px;\n  text-align: center;\n  letter-spacing: 1px;\n}'
          }
        ],
        task: '.kart sınıfının metin rengini green, yazı boyutunu 24px ve metin hizalamasını center yap.',
        starter: '.kart {\n  color: black;\n  font-size: 16px;\n}',
        solution: '.kart {\n  color: green;\n  font-size: 24px;\n  text-align: center;\n}',
        hint: 'color: green; font-size: 24px; text-align: center; yaz.',
        check: { css: [['color', 'green'], ['font-size', '24px'], ['text-align', 'center']] }
      }),
      L({
        title: 'Kutu Modeli (Box Model)',
        cssPreview: 'kart',
        theory: 'HTML’deki her eleman bir dikdörtgen kutu olarak hesaplanır. İçten dışa doğru dört katmandan oluşur: içerik (content), iç boşluk (padding), kenarlık (border) ve dış boşluk (margin). box-sizing: border-box kullanıldığında padding ve border toplam genişliğe dahil edilir.',
        points: [
          '`padding` içeriği kenarlıktan uzaklaştırarak kartın nefes almasını sağlar.',
          '`margin` kutunun diğer elemanlarla arasındaki dış boşluğu belirler.',
          '`border: 2px solid #087f70` kalınlık, stil ve rengi tek satırda tanımlar.',
          '`border-radius` köşeleri yumuşatır; `50%` tam daire/elips oluşturur.'
        ],
        tip: 'Projelerin en başında `* { box-sizing: border-box; }` yazmak genişlik hesaplarını çok kolaylaştırır.',
        examples: [
          {
            label: 'Yuvarlatılmış Kart',
            desc: 'İç boşluk, kenarlık ve yuvarlak köşeler.',
            code: '.kart {\n  padding: 20px;\n  margin: 10px;\n  border: 2px solid #087f70;\n  border-radius: 14px;\n}'
          },
          {
            label: 'Farklı Yön Boşlukları',
            desc: 'Üst/alt 16px, sağ/sol 28px padding ve sol vurgu şeridi.',
            code: '.kart {\n  padding: 16px 28px;\n  border-left: 6px solid #087f70;\n  border-radius: 8px;\n  background-color: #eef9f6;\n}'
          }
        ],
        task: '.kart elemanının iç boşluğunu (padding) 24px, dış boşluğunu (margin) 12px ve köşe yuvarlaklığını (border-radius) 16px yap.',
        starter: '.kart {\n  padding: 4px;\n  margin: 0;\n  border-radius: 0;\n}',
        solution: '.kart {\n  padding: 24px;\n  margin: 12px;\n  border-radius: 16px;\n}',
        hint: 'padding: 24px; margin: 12px; border-radius: 16px; yaz.',
        check: { css: [['padding', '24px'], ['margin', '12px'], ['border-radius', '16px']] }
      }),
      L({
        title: 'Arka Planlar, Gradyan ve Gölgeler',
        cssPreview: 'kart',
        theory: 'Modern web tasarımında derinlik hissi yumuşak gölgeler (box-shadow) ve renk geçişleriyle (linear-gradient) sağlanır. box-shadow yatay kayma, dikey kayma, bulanıklık ve gölge rengi değerlerini alır.',
        points: [
          '`background: linear-gradient(135deg, #087f70, #142b36)` çapraz renk geçişi üretir.',
          '`box-shadow: 0 8px 20px rgba(0,0,0,0.12)` hafif ve modern bir yükselme efekti verir.',
          '`rgba(0, 0, 0, 0.15)` son parametresi saydamlık (alpha) değeridir (`0`–`1`).',
          'Çok sert siyah gölgeler yerine düşük saydamlıklı yumuşak gölgeler tercih edilir.'
        ],
        tip: 'Gradyan arka planlarda metnin okunabilirliğini korumak için beyaz veya yüksek kontrastlı metin rengi kullan.',
        examples: [
          {
            label: 'Gradyan Başlık Kartı',
            desc: 'Renk geçişli modern LittleCode kartı.',
            code: '.kart {\n  background: linear-gradient(135deg, #0d9d86, #142b36);\n  color: white;\n  padding: 22px;\n  border-radius: 14px;\n  border: 0;\n}'
          },
          {
            label: 'Yumuşak Gölgeli Kart',
            desc: 'Beyaz kart yüzeyi ve yumuşak gölge.',
            code: '.kart {\n  background: white;\n  padding: 20px;\n  border-radius: 12px;\n  box-shadow: 0 10px 24px rgba(20, 43, 54, 0.15);\n}'
          }
        ],
        task: '.kart elemanına beyaz arka plan (background: white;), 14px border-radius ve bir box-shadow ekle.',
        starter: '.kart {\n  padding: 20px;\n}',
        solution: '.kart {\n  padding: 20px;\n  background: white;\n  border-radius: 14px;\n  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);\n}',
        hint: 'background: white; border-radius: 14px; box-shadow: 0 8px 20px rgba(0,0,0,0.12); yaz.',
        check: { css: [['border-radius', '14px']], pattern: ['background\\s*:\\s*white', 'box-shadow\\s*:'] }
      }),
      L({
        title: 'Etkileşim, Hover ve Geçişler',
        cssPreview: 'kart',
        theory: 'Sözde sınıflar (pseudo-classes) kullanıcının etkileşim durumlarına göre stil değiştirir. :hover fare üzerine gelindiğinde çalışır. transition özelliği bu değişimin ani sıçrama yerine yumuşak bir animasyonla gerçekleşmesini sağlar.',
        points: [
          '`:hover` fare ile üzerine gelindiğinde, `:focus` klavye ile seçildiğinde tetiklenir.',
          '`transition: transform 0.2s ease, background 0.2s ease` akıcı geçiş tanımlar.',
          '`transform: translateY(-4px)` kartı düzeni bozmadan 4 piksel yukarı kaldırır.',
          '`cursor: pointer` öğenin tıklanabilir olduğunu kullanıcıya gösterir.'
        ],
        tip: 'Animasyonlarda `top`/`left` yerine `transform` ve `opacity` kullanmak çok daha yüksek performans verir.',
        examples: [
          {
            label: 'Yükselen Etkileşimli Kart',
            desc: 'Fareyi önizlemedeki kartın üzerine getirip animasyonu dene.',
            code: '.kart {\n  padding: 20px;\n  border-radius: 12px;\n  cursor: pointer;\n  transition: transform 0.2s ease, background 0.2s ease;\n}\n.kart:hover {\n  transform: translateY(-4px);\n  background: #b9e8dc;\n}'
          },
          {
            label: 'Kenarlık Vurgusu',
            desc: 'Üzerine gelince kenarlık rengi ve gölgesi belirginleşen kart.',
            code: '.kart {\n  background: white;\n  border: 2px solid #dbe4e8;\n  border-radius: 10px;\n  transition: border-color 0.2s;\n}\n.kart:hover {\n  border-color: #087f70;\n}'
          }
        ],
        task: '.kart için transition ekle ve .kart:hover durumunda transform: translateY(-4px) uygula.',
        starter: '.kart {\n  padding: 18px;\n  border-radius: 10px;\n}\n',
        solution: '.kart {\n  padding: 18px;\n  border-radius: 10px;\n  transition: transform 0.2s ease;\n}\n.kart:hover {\n  transform: translateY(-4px);\n}',
        hint: '.kart içine transition, altına .kart:hover { transform: translateY(-4px); } ekle.',
        check: { pattern: ['transition\\s*:', '\\.kart:hover', 'translateY\\(\\s*-4px\\s*\\)'] }
      }),
      L({
        title: 'Flexbox Düzeni',
        cssPreview: 'sira',
        theory: 'Flexbox tek boyutlu (yatay satır veya dikey sütun) hizalama ve boşluk dağıtımı için geliştirilmiş modern düzen sistemidir. Kapsayıcıya display: flex verildiğinde alt elemanlar esnek öğelere dönüşür. justify-content ana eksende, align-items çapraz eksende hizalama yapar; gap elemanlar arasına eşit boşluk koyar.',
        points: [
          '`justify-content`: `flex-start`, `center`, `flex-end`, `space-between`, `space-around`.',
          '`align-items`: `stretch`, `center`, `flex-start`, `flex-end`.',
          '`flex-wrap: wrap` sığmayan öğelerin otomatik olarak alt satıra geçmesini sağlar.',
          '`gap: 12px` margin karmaşası olmadan elemanlar arasına düzenli aralık ekler.'
        ],
        tip: 'Üst menüler (navbar), araç çubukları ve buton grupları için Flexbox en pratik çözümdür.',
        examples: [
          {
            label: 'Eşit Dağıtılmış Kartlar',
            desc: 'Kartları yatayda eşit aralıklarla yayma.',
            code: '.sira {\n  display: flex;\n  justify-content: space-between;\n  gap: 12px;\n}'
          },
          {
            label: 'Ortalanmış ve Sarılan Satır',
            desc: 'Ortalanmış ve dar ekranda alt satıra geçen esnek düzen.',
            code: '.sira {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 14px;\n}'
          }
        ],
        task: '.sira kapsayıcısında display: flex, justify-content: center ve gap: 16px uygula.',
        starter: '.sira {\n  \n}',
        solution: '.sira {\n  display: flex;\n  justify-content: center;\n  gap: 16px;\n}',
        hint: 'display: flex; justify-content: center; gap: 16px; yaz.',
        check: { css: [['display', 'flex'], ['justify-content', 'center'], ['gap', '16px']] }
      }),
      L({
        title: 'CSS Grid Düzeni',
        cssPreview: 'sira',
        theory: 'CSS Grid hem satırları hem sütunları aynı anda kontrol eden iki boyutlu düzen sistemidir. grid-template-columns sütun yapısını belirler. fr (fraction) birimi kalan boş alanı orantılı paylaştırır; repeat(3, 1fr) üç eşit genişlikte sütun oluşturur.',
        points: [
          '`display: grid` kapsayıcıyı ızgara sistemine geçirir.',
          '`repeat(3, 1fr)` üç eşit sütun, `1fr 2fr` ise 1’e 2 oranlı iki sütun oluşturur.',
          '`repeat(auto-fit, minmax(120px, 1fr))` medya sorgusu bile yazmadan otomatik sığan kartlar üretir.',
          '`gap` satır ve sütunlar arasındaki boşluğu tek seferde ayarlar.'
        ],
        tip: 'Tek satır hizalama için Flexbox, kart galerisi ve tam sayfa iskeleti için Grid kullan.',
        examples: [
          {
            label: '3 Eşit Sütunlu Grid',
            desc: 'Üç kartı eşit genişlikte yan yana dizer.',
            code: '.sira {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 12px;\n}'
          },
          {
            label: 'Otomatik Uyumlu Grid',
            desc: 'Telefon düğmesine basarak sütunların otomatik nasıl daraldığını gör.',
            code: '.sira {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));\n  gap: 10px;\n}'
          }
        ],
        task: '.sira kapsayıcısı için 3 eşit sütunlu (repeat(3, 1fr)) ve 14px aralıklı (gap: 14px) bir Grid düzeni kur.',
        starter: '.sira {\n  \n}',
        solution: '.sira {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 14px;\n}',
        hint: 'display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; yaz.',
        check: { css: [['display', 'grid'], ['grid-template-columns', 'repeat(3,1fr)'], ['gap', '14px']] }
      }),
      L({
        title: 'Duyarlı Tasarım (@media)',
        cssPreview: 'sira',
        theory: 'Web siteleri masaüstü, tablet ve telefon gibi çok farklı ekran boyutlarında açılır. @media sorguları ekran genişliğine göre farklı CSS kurallarının devreye girmesini sağlar. Örneğin 600px ve altındaki ekranlarda yatay kartları dikey sıralamak okunabilirliği artırır.',
        points: [
          '`@media (max-width: 600px) { ... }` genişlik 600px veya daha küçük olduğunda çalışır.',
          'Flexbox’ta `flex-direction: column`, Grid’de `grid-template-columns: 1fr` mobil tek sütun görünümü verir.',
          'Sağ üstteki Telefon (▯) düğmesine tıklayarak dar ekranda @media kuralını canlı test edebilirsin.',
          'HTML `<head>` içinde `viewport` meta etiketi olmadan mobil ölçekleme doğru çalışmaz.'
        ],
        tip: 'Modern projelerde önce küçük ekranı tasarlayıp `min-width` ile büyütmek (Mobile-First) yaygın bir yaklaşımdır.',
        examples: [
          {
            label: 'Flexbox Mobil Dönüşüm',
            desc: 'Telefon önizlemesinde kartlar alt alta dizilir.',
            code: '.sira {\n  display: flex;\n  gap: 10px;\n}\n@media (max-width: 600px) {\n  .sira {\n    flex-direction: column;\n  }\n}'
          },
          {
            label: 'Grid Mobil Dönüşüm',
            desc: 'Masaüstünde 3 sütun, mobilde tek sütun.',
            code: '.sira {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 10px;\n}\n@media (max-width: 600px) {\n  .sira {\n    grid-template-columns: 1fr;\n  }\n}'
          }
        ],
        task: '600px veya daha dar ekranlarda .sira içindeki kartları flex-direction: column ile alt alta getir (telefon önizlemesiyle dene).',
        starter: '.sira {\n  display: flex;\n  gap: 10px;\n}\n',
        solution: '.sira {\n  display: flex;\n  gap: 10px;\n}\n@media (max-width: 600px) {\n  .sira {\n    flex-direction: column;\n  }\n}',
        hint: '@media (max-width: 600px) { .sira { flex-direction: column; } } ekle.',
        check: { pattern: ['@media\\s*\\(\\s*max-width\\s*:\\s*600px\\s*\\)', 'flex-direction\\s*:\\s*column'] }
      }),
      L({
        title: 'CSS Değişkenleri (:root ve var())',
        cssPreview: 'kart',
        theory: 'CSS Özel Özellikleri (değişkenler), renk paleti ve boşluk gibi değerleri tek bir merkezde (:root içinde) tanımlayıp projenin her yerinde var(--ad) şeklinde kullanmanı sağlar. Tema değiştirmek (ör. koyu mod) veya marka rengini güncellemek tek satırda yapılır.',
        points: [
          'Değişken isimleri çift tire (`--`) ile başlar: `--ana-renk: #087f70;`.',
          'Kullanırken `color: var(--ana-renk);` biçimi yazılır.',
          'İkinci parametre yedek değerdir: `var(--vurgu, teal)`.',
          'Büyük sitelerde renk tutarlılığını korumanın en temiz yoludur.'
        ],
        tip: 'LittleCode sitesinin kendisi de `:root` içinde tanımlı CSS değişkenleriyle stillendirilmiştir.',
        examples: [
          {
            label: 'Marka Renk Değişkenleri',
            desc: ':root içinde tanımlanan renklerin kartta kullanımı.',
            code: ':root {\n  --ana: #087f70;\n  --zemin: #e3f5f1;\n}\n.kart {\n  color: var(--ana);\n  background: var(--zemin);\n  border: 2px solid var(--ana);\n  border-radius: 12px;\n}'
          },
          {
            label: 'Boşluk ve Köşe Değişkeni',
            desc: 'Tüm kartlarda tutarlı boşluk için değişken kullanımı.',
            code: ':root {\n  --bosluk: 22px;\n  --kose: 16px;\n}\n.kart {\n  padding: var(--bosluk);\n  border-radius: var(--kose);\n}'
          }
        ],
        task: ':root içinde --vurgu değişkeni tanımla ve .kart içinde var(--vurgu) ile hem kenarlık hem metin rengi olarak kullan.',
        starter: ':root {\n  /* --vurgu değişkenini tanımla */\n}\n.kart {\n  \n}',
        solution: ':root {\n  --vurgu: #087f70;\n}\n.kart {\n  color: var(--vurgu);\n  border: 2px solid var(--vurgu);\n}',
        hint: ':root { --vurgu: #087f70; } ve .kart içinde var(--vurgu) kullan.',
        check: { pattern: [':root', '--vurgu\\s*:', 'var\\(\\s*--vurgu\\s*\\)'] }
      })
    ],
    quiz: [
      { q: 'Bir elemanın içeriği ile kenarlığı arasındaki iç boşluk hangi CSS özelliğiyle ayarlanır?', opts: ['margin', 'padding', 'border', 'gap'], ans: 1, exp: 'padding iç boşluğu, margin ise eleman dışındaki boşluğu kontrol eder.' },
      { q: 'Flexbox düzeninde öğeleri ana eksende (yatayda) ortalamak için hangisi kullanılır?', opts: ['justify-content: center', 'text-align: middle', 'float: center', 'grid-area: center'], ans: 0, exp: 'display: flex ile birlikte justify-content: center ana eksen ortalaması yapar.' },
      { q: 'CSS Grid’de 3 eşit genişlikte sütun oluşturmak için hangisi doğrudur?', opts: ['grid-columns: 3px', 'grid-template-columns: repeat(3, 1fr)', 'flex: 3', 'columns: equal(3)'], ans: 1, exp: 'repeat(3, 1fr) kalan alanı üç eşit parçaya (fraction) böler.' },
      { q: 'Ekran genişliğine göre tasarım değiştirmek için hangi kural kullanılır?', opts: ['@import', '@keyframes', '@media', '@font-face'], ans: 2, exp: '@media (max-width: ...) sorguları farklı ekran boyutlarına özel stiller tanımlar.' },
      { q: 'CSS değişkeni nasıl tanımlanır ve kullanılır?', opts: ['$renk ve $renk', '--renk ve var(--renk)', '@renk ve use(@renk)', 'var renk ve get(renk)'], ans: 1, exp: 'CSS özel özellikleri -- ile tanımlanır ve var(--ad) fonksiyonu ile okunur.' }
    ]
  },

  /* ===================== 3. JAVASCRIPT (8 Ders) ===================== */
  {
    id: 'js',
    name: 'JavaScript',
    cat: 'Web & Mobil',
    icon: 'JS',
    color: '#b99321',
    desc: 'Değişkenler, koşullar, döngüler, fonksiyonlar, diziler ve nesnelerle web programlamanın mantığını kavra.',
    mode: 'js',
    lessons: [
      L({
        title: 'Değişkenler ve Veri Tipleri',
        theory: 'JavaScript, web sayfalarına mantık ve etkileşim kazandıran programlama dilidir. Verileri saklamak için değişkenler kullanılır: değeri sonradan değişecekse let, sabit kalacaksa const tercih edilir. Temel veri tipleri metin (string), sayı (number) ve mantıksal değerdir (boolean: true/false).',
        points: [
          '`const` ile tanımlanan değişkene yeniden değer atanamaz; varsayılan olarak `const` kullan.',
          '`let` sayaç, skor veya değişen kullanıcı verileri için uygundur.',
          '`typeof degisken` bir verinin türünü (`"number"`, `"string"`, `"boolean"`) döndürür.',
          '`console.log()` çıktıyı geliştirici konsolunda görmemizi sağlar.'
        ],
        tip: 'Eski kodlardaki `var` yerine modern JavaScript’te blok kapsamlı `const` ve `let` kullan.',
        examples: [
          {
            label: 'const ve let Kullanımı',
            desc: 'Sabit site adı ve değişebilen puan değeri.',
            code: 'const site = "LittleCode";\nlet puan = 80;\npuan = puan + 20;\nconsole.log(site, puan);',
            result: 'LittleCode 100'
          },
          {
            label: 'Veri Tiplerini İnceleme',
            desc: 'typeof operatörü ile veri tiplerini yazdırma.',
            code: 'const ders = "JavaScript";\nconst saat = 8;\nconst aktif = true;\nconsole.log(typeof ders, typeof saat, typeof aktif);',
            result: 'string number boolean'
          }
        ],
        task: 'const ile site = "LittleCode", let ile puan = 95 tanımla ve konsola "LittleCode: 95" yazdır.',
        starter: 'const site = "LittleCode";\nlet puan = 0;\nconsole.log(site + ": " + puan);',
        solution: 'const site = "LittleCode";\nlet puan = 95;\nconsole.log(site + ": " + puan);',
        hint: 'puan değerini 95 yap.',
        check: { output: 'LittleCode: 95', pattern: ['\\bconst\\b', '\\blet\\b'] }
      }),
      L({
        title: 'Operatörler ve Şablon Metinler',
        theory: 'Aritmetik operatörler (+, -, *, /, %, **) sayısal hesaplamalar yapar. Metinlerle değişkenleri birleştirmenin en okunaklı yolu ters tırnak (` `) içinde ${degisken} yazılan şablon metinlerdir (Template Literals).',
        points: [
          '`%` (mod) bölme işleminden kalanı, `**` üs almayı hesaplar (`2 ** 3 === 8`).',
          'Şablon metinler `` `Merhaba ${ad}, puanın ${puan}` `` biçiminde okunaklı çıktı üretir.',
          'Karşılaştırmada tür güvenliği için her zaman üçlü eşittir (`===` ve `!==`) kullan.',
          '`+=`, `-=`, `*=` kısaltılmış atama operatörleridir.'
        ],
        tip: '`==` tür dönüştürmesi yaptığı için beklenmedik sonuçlar verebilir (`"5" == 5` true olur); her zaman `===` kullan.',
        examples: [
          {
            label: 'Şablon Metin ile Çıktı',
            desc: 'Değişken ve hesaplamayı doğrudan metnin içine yerleştirme.',
            code: 'const urun = "Kitap";\nconst fiyat = 45;\nconst adet = 3;\nconsole.log(`${adet} adet ${urun}: ${fiyat * adet} TL`);',
            result: '3 adet Kitap: 135 TL'
          },
          {
            label: 'Mod ve Üs Alma',
            desc: 'Kalan bulma ve üs hesaplama.',
            code: 'console.log("Kalan:", 17 % 5);\nconsole.log("Küp:", 3 ** 3);',
            result: 'Kalan: 2\nKüp: 27'
          }
        ],
        task: 'ad = "Ada" ve yas = 14 değişkenlerini şablon metin (` `) kullanarak "Ada 14 yaşında" şeklinde yazdır.',
        starter: 'const ad = "Ada";\nconst yas = 14;\n// Şablon metin ile yazdır\n',
        solution: 'const ad = "Ada";\nconst yas = 14;\nconsole.log(`${ad} ${yas} yaşında`);',
        hint: 'Ters tırnak (` `) içinde ${ad} ve ${yas} kullan.',
        check: { output: 'Ada 14 yaşında', pattern: ['`[^`]*\\$\\{ad\\}[^`]*\\$\\{yas\\}'] }
      }),
      L({
        title: 'Koşullar (if / else if / else)',
        theory: 'Programlar koşullara göre farklı kararlar alır. if bloğu koşul doğruysa çalışır; birden fazla ihtimal varsa else if ile ek koşullar kontrol edilir; hiçbiri tutmazsa else çalışır. Mantıksal && (VE) ve || (VEYA) operatörleri koşulları birleştirir.',
        points: [
          '`&&` (VE) her iki koşul da doğruysa, `||` (VEYA) en az biri doğruysa `true` verir.',
          'Tek satırlık basit seçimler için üçlü operatör kullanılır: `puan >= 50 ? "Geçti" : "Kaldı"`.',
          'Koşulları büyükten küçüğe sırayla yazmak aralık hatalarını önler.',
          '`!` operatörü bir koşulun tersini alır (`!aktif`).'
        ],
        tip: 'İlk eşleşen `if` veya `else if` bloğu çalıştıktan sonra kalan bloklar atlanır.',
        examples: [
          {
            label: 'Çoklu Not Değerlendirme',
            desc: 'Puan aralığına göre başarı düzeyi belirleme.',
            code: 'const not = 86;\nif (not >= 85) {\n  console.log("Pekiyi");\n} else if (not >= 70) {\n  console.log("İyi");\n} else if (not >= 50) {\n  console.log("Geçti");\n} else {\n  console.log("Kaldı");\n}',
            result: 'Pekiyi'
          },
          {
            label: 'VE (&&) ile Aralık Kontrolü',
            desc: 'İki koşulu aynı anda denetleme.',
            code: 'const yas = 16;\nconst veliIzni = true;\nif (yas >= 15 && veliIzni) {\n  console.log("Atölyeye katılabilir");\n}',
            result: 'Atölyeye katılabilir'
          }
        ],
        task: 'not = 72 için if / else if / else kullanarak 85 ve üzeri "Pekiyi", 70 ve üzeri "İyi", 50 ve üzeri "Geçti", diğer durumlarda "Kaldı" yazdır.',
        starter: 'const not = 72;\n// if / else if / else yapısını yaz\n',
        solution: 'const not = 72;\nif (not >= 85) {\n  console.log("Pekiyi");\n} else if (not >= 70) {\n  console.log("İyi");\n} else if (not >= 50) {\n  console.log("Geçti");\n} else {\n  console.log("Kaldı");\n}',
        hint: 'if (not >= 85) ... else if (not >= 70) { console.log("İyi"); } ...',
        check: { output: 'İyi', pattern: ['\\bif\\s*\\(', '\\belse\\s+if\\s*\\('] }
      }),
      L({
        title: 'Döngüler (for ve while)',
        theory: 'Döngüler aynı işlemi belirli sayıda veya bir koşul sağlandığı sürece tekrarlar. Adım sayısı belliyse for döngüsü, bitiş koşula bağlıysa while döngüsü kullanılır. break döngüyü erken sonlandırır, continue o adımı atlayıp sonrakine geçer.',
        points: [
          '`for (let i = 1; i <= 5; i++)` başlangıç, koşul ve artış olmak üzere üç parçadan oluşur.',
          '`while (kosul)` koşul doğru kaldıkça tekrarlanır; sayaç güncellenmezse sonsuz döngü oluşur.',
          '`toplam += i` ile döngü içinde birikimli toplam hesaplanabilir.',
          'Çift sayıları gezmek için `i += 2` artış adımını kullanabilirsin.'
        ],
        tip: 'Döngü koşulunu yazarken son değerin dahil (`<=`) mi hariç (`<`) mi olduğuna her zaman dikkat et.',
        examples: [
          {
            label: 'for ile Çift Sayılar',
            desc: '2’den 10’a kadar çift sayıları yazdırma.',
            code: 'for (let i = 2; i <= 10; i += 2) {\n  console.log(i);\n}',
            result: '2\n4\n6\n8\n10'
          },
          {
            label: 'while ile Geri Sayım',
            desc: 'Koşul sağlandıkça çalışan geri sayım döngüsü.',
            code: 'let n = 3;\nwhile (n > 0) {\n  console.log("Geri sayım:", n);\n  n--;\n}\nconsole.log("Başla!");',
            result: 'Geri sayım: 3\nGeri sayım: 2\nGeri sayım: 1\nBaşla!'
          }
        ],
        task: 'for döngüsüyle 1’den 5’e kadar (5 dahil) sayıların toplamını hesaplayıp yalnızca toplamı (15) konsola yazdır.',
        starter: 'let toplam = 0;\nfor (let i = 1; i <= 3; i++) {\n  toplam += i;\n}\nconsole.log(toplam);',
        solution: 'let toplam = 0;\nfor (let i = 1; i <= 5; i++) {\n  toplam += i;\n}\nconsole.log(toplam);',
        hint: 'Döngü sınırını i <= 5 yap.',
        check: { output: '15', pattern: ['\\bfor\\s*\\('] }
      }),
      L({
        title: 'Fonksiyonlar ve Ok Fonksiyonları',
        theory: 'Fonksiyonlar tekrar kullanılabilen kod bloklarıdır. Parametre olarak girdi alır, işlem yapar ve return ile sonuç döndürür. Modern JavaScript’te klasik function tanımlamasına ek olarak kısa ve okunaklı ok fonksiyonları (=>) sıkça kullanılır.',
        points: [
          '`function topla(a, b) { return a + b; }` klasik fonksiyon tanımıdır.',
          '`const kare = x => x * x;` tek satırlık ok fonksiyonudur.',
          'Parametrelere varsayılan değer verilebilir: `function selam(ad = "Öğrenci")`.',
          '`return` satırı çalıştığında fonksiyon biter ve değeri çağrıldığı yere geri gönderir.'
        ],
        tip: 'Bir fonksiyonun tek ve net bir görevi olması (ör. sadece KDV hesaplamak) kodunu test edilebilir kılar.',
        examples: [
          {
            label: 'Parametreli Fonksiyon',
            desc: 'Dikdörtgen alanı hesaplayan fonksiyon.',
            code: 'function alan(en, boy) {\n  return en * boy;\n}\nconsole.log("Alan:", alan(8, 5));',
            result: 'Alan: 40'
          },
          {
            label: 'Ok Fonksiyonu (Arrow)',
            desc: 'Kısa yazımla iki katını alan ok fonksiyonu.',
            code: 'const ikiKati = sayi => sayi * 2;\nconsole.log(ikiKati(12));\nconsole.log(ikiKati(25));',
            result: '24\n50'
          }
        ],
        task: 'kareAl(x) adlı bir fonksiyon yaz (klasik veya ok fonksiyonu) ve kareAl(7) sonucunu (49) konsola yazdır.',
        starter: '// kareAl fonksiyonunu tanımla\n\nconsole.log(kareAl(7));',
        solution: 'function kareAl(x) {\n  return x * x;\n}\nconsole.log(kareAl(7));',
        hint: 'function kareAl(x) { return x * x; } veya const kareAl = x => x * x; yaz.',
        check: { output: '49', pattern: ['kareAl'] }
      }),
      L({
        title: 'Diziler (Array) ve Dizi Metotları',
        theory: 'Diziler birden fazla veriyi sıralı bir listede saklar; indeksleme 0’dan başlar. JavaScript dizileri çok güçlü fonksiyonel metotlara sahiptir: map() her elemanı dönüştürür, filter() koşula uyanları seçer, reduce() tüm elemanları tek bir değere (ör. toplam) indirger.',
        points: [
          '`dizi.length` eleman sayısını verir, `dizi.push(x)` sona yeni eleman ekler.',
          '`dizi.filter(x => x >= 50)` yalnızca koşulu sağlayan elemanlardan yeni bir dizi döndürür.',
          '`dizi.map(x => x * 2)` her elemana aynı işlemi uygulayıp yeni dizi üretir.',
          '`dizi.reduce((top, x) => top + x, 0)` tüm sayıları tek satırda toplar.'
        ],
        tip: '`map`, `filter` ve `reduce` orijinal diziyi bozmadan yeni sonuç üretir; modern React/web projelerinde çok sık kullanılır.',
        examples: [
          {
            label: 'filter ve map Kullanımı',
            desc: 'Geçen notları filtreleyip 5 puan bonus ekleme.',
            code: 'const notlar = [40, 65, 80, 45, 90];\nconst gecenler = notlar.filter(n => n >= 50);\nconst bonuslu = gecenler.map(n => n + 5);\nconsole.log("Geçenler:", gecenler.join(", "));\nconsole.log("Bonuslu:", bonuslu.join(", "));',
            result: 'Geçenler: 65, 80, 90\nBonuslu: 70, 85, 95'
          },
          {
            label: 'reduce ile Toplam',
            desc: 'Sepetteki ürün fiyatlarının toplamını bulma.',
            code: 'const fiyatlar = [120, 85, 45];\nconst toplam = fiyatlar.reduce((t, f) => t + f, 0);\nconsole.log("Toplam:", toplam, "TL");',
            result: 'Toplam: 250 TL'
          }
        ],
        task: 'notlar = [30, 55, 75, 40, 95] dizisinden filter ile 50 ve üzeri olanları seç ve kaç tane olduğunu (.length) yazdır (3).',
        starter: 'const notlar = [30, 55, 75, 40, 95];\n// filter kullanarak 50 ve üzeri notların sayısını yazdır\n',
        solution: 'const notlar = [30, 55, 75, 40, 95];\nconst gecenler = notlar.filter(n => n >= 50);\nconsole.log(gecenler.length);',
        hint: 'notlar.filter(n => n >= 50).length yaz.',
        check: { output: '3', pattern: ['\\.filter\\('] }
      }),
      L({
        title: 'Nesneler (Object) ve JSON',
        theory: 'Nesneler bir varlığa ait özellikleri anahtar-değer (key: value) çiftleri hâlinde bir arada tutar. Özelliklere nokta notasyonuyla (ogrenci.ad) erişilir. JSON.stringify() bir nesneyi web üzerinden gönderilebilecek metin biçimine çevirir.',
        points: [
          'Nesne süslü parantez ile tanımlanır: `{ ad: "Ada", sinif: "10-A", puan: 92 }`.',
          'Değer okumak için `ogrenci.ad` veya dinamik anahtarlarda `ogrenci["ad"]` kullanılır.',
          'Nesnelerden oluşan diziler (`[{...}, {...}]`) gerçek API verilerinin en yaygın biçimidir.',
          '`JSON.stringify(nesne)` veriyi JSON metnine, `JSON.parse(metin)` tekrar nesneye dönüştürür.'
        ],
        tip: 'Parçalama (destructuring) ile `const { ad, puan } = ogrenci;` yazarak özelliklere daha kısa erişebilirsin.',
        examples: [
          {
            label: 'Öğrenci Nesnesi',
            desc: 'Nesne oluşturma, özellik güncelleme ve okuma.',
            code: 'const ogrenci = {\n  ad: "Deniz",\n  alan: "Web",\n  xp: 120\n};\nogrenci.xp += 25;\nconsole.log(`${ogrenci.ad} (${ogrenci.alan}) - ${ogrenci.xp} XP`);',
            result: 'Deniz (Web) - 145 XP'
          },
          {
            label: 'Nesne Dizisi ve JSON',
            desc: 'Birden fazla dersi nesne dizisinde saklayıp özetleme.',
            code: 'const kurslar = [\n  { ad: "HTML", ders: 10 },\n  { ad: "CSS", ders: 8 }\n];\nconsole.log(JSON.stringify(kurslar));',
            result: '[{"ad":"HTML","ders":10},{"ad":"CSS","ders":8}]'
          }
        ],
        task: 'ad: "LittleCode" ve dersSayisi: 110 özelliklerine sahip akademi nesnesini tanımla ve "LittleCode - 110 ders" yazdır.',
        starter: 'const akademi = {\n  ad: "LittleCode",\n  dersSayisi: 0\n};\nconsole.log(`${akademi.ad} - ${akademi.dersSayisi} ders`);',
        solution: 'const akademi = {\n  ad: "LittleCode",\n  dersSayisi: 110\n};\nconsole.log(`${akademi.ad} - ${akademi.dersSayisi} ders`);',
        hint: 'dersSayisi değerini 110 yap.',
        check: { output: 'LittleCode - 110 ders', pattern: ['dersSayisi\\s*:\\s*110'] }
      }),
      L({
        title: 'Mini Proje: Not Ortalaması ve Harf Notu',
        theory: 'Gerçek programlar öğrendiğimiz tüm yapı taşlarını (dizi, fonksiyon, döngü/reduce, koşul) birleştirir. Bu derste bir öğrencinin sınav notlarının ortalamasını hesaplayan ve ortalamaya göre harf notu belirleyen eksiksiz bir fonksiyon yazıyoruz.',
        points: [
          'Büyük bir problemi küçük parçalara (ortalama hesapla → harf notu bul → sonucu yazdır) bölmek algoritma tasarımının temelidir.',
          '`Math.round()` sonucu en yakın tam sayıya yuvarlar.',
          'Fonksiyonları birleştirerek temiz, okunaklı ve tekrar kullanılabilir bir yapı kurabilirsin.'
        ],
        tip: 'Önce küçük bir örnek veriyle elinde sonucu hesapla, sonra kodunun aynı sonucu ürettiğini doğrula.',
        examples: [
          {
            label: 'Ortalama ve Harf Notu Sistemi',
            desc: 'Diziden ortalama hesaplayıp harf notu üreten tam program.',
            code: 'function harfNotu(notlar) {\n  const ort = notlar.reduce((a, b) => a + b, 0) / notlar.length;\n  const harf = ort >= 85 ? "AA" : ort >= 70 ? "BB" : ort >= 50 ? "CC" : "FF";\n  return `Ortalama: ${ort} (${harf})`;\n}\nconsole.log(harfNotu([80, 90, 85]));',
            result: 'Ortalama: 85 (AA)'
          },
          {
            label: 'Sınıf Başarı Özeti',
            desc: 'En yüksek notu ve ortalamayı birlikte raporlama.',
            code: 'const puanlar = [60, 80, 100];\nconst enYuksek = Math.max(...puanlar);\nconst ort = puanlar.reduce((a, b) => a + b, 0) / puanlar.length;\nconsole.log(`En yüksek: ${enYuksek}, Ortalama: ${ort}`);',
            result: 'En yüksek: 100, Ortalama: 80'
          }
        ],
        task: '[70, 80, 90] dizisinin ortalamasını hesapla; ortalama 70 ve üzeri ise "80 - Başarılı" yazdır.',
        starter: 'const notlar = [70, 80, 90];\nconst ort = notlar.reduce((a, b) => a + b, 0) / notlar.length;\n// Koşul ile "80 - Başarılı" yazdır\n',
        solution: 'const notlar = [70, 80, 90];\nconst ort = notlar.reduce((a, b) => a + b, 0) / notlar.length;\nif (ort >= 70) {\n  console.log(`${ort} - Başarılı`);\n}',
        hint: 'if (ort >= 70) içinde console.log(`${ort} - Başarılı`) yaz.',
        check: { output: '80 - Başarılı', pattern: ['\\bif\\s*\\('] }
      })
    ],
    quiz: [
      { q: 'Yeniden değer atanmayacak bir sabit tanımlamak için hangisi kullanılır?', opts: ['let', 'const', 'fixed', 'static'], ans: 1, exp: 'const ile tanımlanan değişkenlere sonradan yeniden atama yapılamaz.' },
      { q: 'Hem değer hem veri tipi eşitliğini kontrol eden operatör hangisidir?', opts: ['=', '==', '===', '!='], ans: 2, exp: '=== (katı eşitlik) tür dönüşümü yapmadan hem değeri hem tipi karşılaştırır.' },
      { q: 'Bir dizide yalnızca belirli koşulu sağlayan elemanları seçen metot hangisidir?', opts: ['map()', 'filter()', 'push()', 'join()'], ans: 1, exp: 'filter() koşul fonksiyonundan true dönen elemanlarla yeni bir dizi oluşturur.' },
      { q: 'Şablon metinlerde (template literals) hangi tırnak işareti kullanılır?', opts: ['Tek tırnak (\')', 'Çift tırnak (")', 'Ters tırnak (`)', 'Köşeli parantez ([])'], ans: 2, exp: 'Ters tırnak (` `) içinde ${ifade} sözdizimiyle değişkenler metne yerleştirilir.' },
      { q: 'JavaScript’te bir nesneyi JSON metnine dönüştüren yöntem hangisidir?', opts: ['JSON.parse()', 'JSON.stringify()', 'Object.toText()', 'String.json()'], ans: 1, exp: 'JSON.stringify() nesneyi metne, JSON.parse() ise JSON metnini nesneye çevirir.' }
    ]
  },

  /* ===================== 4. PYTHON (9 Ders) ===================== */
  {
    id: 'python',
    name: 'Python',
    cat: 'Programlama Dilleri',
    icon: 'Py',
    color: '#437ca9',
    desc: 'Sade sözdizimiyle algoritma kurmayı, karar yapılarını, döngüleri, listeleri ve fonksiyonları öğren.',
    mode: 'python',
    lessons: [
      L({
        title: 'Ekrana Yazdırma ve f-string',
        theory: 'Python, sade ve okunabilir yapısıyla programlamaya başlamak için en popüler dillerden biridir. print() fonksiyonu metinleri ve hesaplama sonuçlarını ekrana yazdırır. Birden fazla değeri virgülle ayırabilir veya f"Merhaba {ad}" biçiminde f-string kullanarak değişkenleri metne yerleştirebilirsin.',
        points: [
          'Metinler (string) çift tırnak `"..."` veya tek tırnak `\'...\'` içine yazılır.',
          '`print("Puan:", 100)` birden fazla değeri aralarına otomatik boşluk koyarak yazdırır.',
          '`f"Hoş geldin {ad}"` değişken değerlerini doğrudan metnin içine yerleştirir.',
          '`#` ile başlayan satırlar yorum satırıdır; Python tarafından çalıştırılmaz.'
        ],
        tip: 'Python büyük-küçük harf duyarlıdır: `print()` doğrudur ama `Print()` hata verir.',
        examples: [
          {
            label: 'Temel print() Kullanımı',
            desc: 'Ekrana metin ve birden fazla argüman yazdırma.',
            code: 'print("Merhaba LittleCode!")\nprint("Ders sayısı:", 9)',
            result: 'Merhaba LittleCode!\nDers sayısı: 9'
          },
          {
            label: 'f-string ile Biçimli Yazdırma',
            desc: 'Değişkenleri f-string içinde birleştirme.',
            code: 'ad = "Ada"\npuan = 95\nprint(f"{ad} adlı öğrencinin puanı: {puan}")',
            result: 'Ada adlı öğrencinin puanı: 95'
          }
        ],
        task: 'Ekrana "Merhaba LittleCode" yazdır.',
        starter: 'print("Merhaba")',
        solution: 'print("Merhaba LittleCode")',
        hint: 'print("Merhaba LittleCode") yaz.',
        check: { output: 'Merhaba LittleCode' }
      }),
      L({
        title: 'Değişkenler ve Aritmetik İşlemler',
        theory: 'Değişkenler verileri bellekte adlandırarak saklar; Python’da değişken türü otomatik belirlenir. Temel matematik operatörleri: toplama (+), çıkarma (-), çarpma (*), bölme (/), tam sayı bölmesi (//) ve üs almadır (**). İşlem önceliği matematikteki gibidir.',
        points: [
          'Değişken adları harf veya `_` ile başlamalıdır; boşluk içeremez (`ders_notu`).',
          '`/` her zaman ondalıklı sonuç verir (`10 / 2` → `5`), `//` tam kısmı alır (`7 // 2` → `3`).',
          '`**` üs alır: `2 ** 4` sonucu `16` olur.',
          'Parantez `()` işlem önceliğini netleştirir: `(10 + 20) / 2`.'
        ],
        tip: 'Anlamlı değişken adları (`kisa_kenar`, `fiyat`) seçmek kodunu haftalar sonra okurken bile anlaşılır kılar.',
        examples: [
          {
            label: 'Alan ve Çevre Hesabı',
            desc: 'Dikdörtgenin alanını ve çevresini hesaplama.',
            code: 'en = 12\nboy = 5\nalan = en * boy\ncevre = 2 * (en + boy)\nprint("Alan:", alan)\nprint("Çevre:", cevre)',
            result: 'Alan: 60\nÇevre: 34'
          },
          {
            label: 'Tam Bölme ve Üs',
            desc: '17’nin 5’e tam bölümü ve 2 üzeri 5.',
            code: 'print(17 // 5)\nprint(2 ** 5)',
            result: '3\n32'
          }
        ],
        task: 'a = 12 ve b = 8 değişkenlerinin çarpımını hesaplayıp ekrana yazdır (96).',
        starter: 'a = 12\nb = 8\nprint(a + b)',
        solution: 'a = 12\nb = 8\nprint(a * b)',
        hint: '+ yerine * operatörünü kullan.',
        check: { output: '96', pattern: ['\\*'] }
      }),
      L({
        title: 'Mod Alma (%) ve Sayısal Kontroller',
        theory: 'Mod alma operatörü (%), bir bölme işleminden elde edilen kalanı verir. Bir sayının çift mi tek mi olduğunu (sayi % 2 == 0), bir sayının başka bir sayıya tam bölünüp bölünmediğini veya saat/dakika dönüşümlerini hesaplamada çok sık kullanılır.',
        points: [
          '`14 % 2` sonucu `0` ise sayı çifttir; `17 % 2` sonucu `1` ise sayı tektir.',
          '`135` dakikayı saate çevirmek için `135 // 60` saat (2) ve `135 % 60` dakika (15) bulunur.',
          'Bir sayının son basamağı `sayi % 10` ile kolayca alınır.'
        ],
        tip: 'Döngülerde her N adımda bir işlem yapmak için `if i % N == 0:` kontrolü çok kullanışlıdır.',
        examples: [
          {
            label: 'Tek / Çift Kontrolü',
            desc: 'Mod operatörü ile kalanı inceleme.',
            code: 'sayi = 14\nprint("Kalan:", sayi % 2)\nif sayi % 2 == 0:\n    print("Çift sayı")',
            result: 'Kalan: 0\nÇift sayı'
          },
          {
            label: 'Dakikayı Saate Çevirme',
            desc: 'Tam bölme ve mod alma birlikte kullanımı.',
            code: 'toplam_dk = 135\nsaat = toplam_dk // 60\ndk = toplam_dk % 60\nprint(f"{saat} saat {dk} dakika")',
            result: '2 saat 15 dakika'
          }
        ],
        task: '17 sayısının 2 ile bölümünden kalanı (%) ekrana yazdır (1).',
        starter: 'sayi = 17\nprint(sayi / 2)',
        solution: 'sayi = 17\nprint(sayi % 2)',
        hint: '/ yerine % kullan.',
        check: { output: '1', pattern: ['%'] }
      }),
      L({
        title: 'Karar Yapıları (if / elif / else)',
        theory: 'Python’da kod blokları süslü parantezle değil, satır başı girintisiyle (genellikle 4 boşluk) belirlenir. if ilk koşulu, elif (else if) ek koşulları, else ise hiçbir koşulun tutmadığı durumu yönetir. and, or ve not ile bileşik koşullar yazılır.',
        points: [
          'Koşul satırlarının sonunda mutlaka iki nokta üst üste (`:`) bulunur.',
          'Aynı bloktaki tüm satırlar eşit miktarda girintilenmelidir.',
          '`and` tüm koşullar doğruysa, `or` en az biri doğruysa `True` döndürür.',
          'Eşitlik kontrolü `==`, eşit değil kontrolü `!=` ile yapılır.'
        ],
        tip: 'Atama (`=`) ile karşılaştırmayı (`==`) karıştırma; `if x == 10:` doğru, `if x = 10:` hatalıdır.',
        examples: [
          {
            label: 'Çoklu Not Sistemi (elif)',
            desc: 'Üç farklı başarı kademesini kontrol etme.',
            code: 'notum = 78\nif notum >= 85:\n    print("Takdir")\nelif notum >= 70:\n    print("Teşekkür")\nelse:\n    print("Normal")',
            result: 'Teşekkür'
          },
          {
            label: 'Mantıksal and Kullanımı',
            desc: 'Yaş ve puan koşulunun birlikte sağlanması.',
            code: 'yas = 15\npuan = 80\nif yas >= 12 and puan >= 70:\n    print("Kabul edildi")',
            result: 'Kabul edildi'
          }
        ],
        task: 'notum = 45 için if / elif / else kullanarak 85+ "Pekiyi", 50+ "Geçti", aksi halde "Kaldı" yazdır.',
        starter: 'notum = 45\nif notum >= 85:\n    print("Pekiyi")\nelif notum >= 50:\n    print("Geçti")\nelse:\n    print("Belirsiz")',
        solution: 'notum = 45\nif notum >= 85:\n    print("Pekiyi")\nelif notum >= 50:\n    print("Geçti")\nelse:\n    print("Kaldı")',
        hint: 'else bloğunda print("Kaldı") yaz.',
        check: { output: 'Kaldı', pattern: ['\\bif\\b', '\\belif\\b'] }
      }),
      L({
        title: 'for Döngüsü ve range()',
        theory: 'for döngüsü belirli bir aralıktaki sayılar veya bir listenin elemanları üzerinde sırayla dolaşır. range(baslangic, bitis, adim) sayı dizisi üretir; bitiş değeri aralığa dahil değildir. Örneğin range(1, 6) 1, 2, 3, 4, 5 sayılarını üretir.',
        points: [
          '`range(5)` → `0, 1, 2, 3, 4` üretir.',
          '`range(1, 6)` → `1, 2, 3, 4, 5` üretir.',
          '`range(0, 10, 2)` → `0, 2, 4, 6, 8` (ikişer artış) üretir.',
          'Döngü içinde bir toplam değişkeni tutarak kümülatif hesaplama yapabilirsin.'
        ],
        tip: '`range(1, N)` yazarken N’nin dahil olmadığını unutma; 1’den 10’a kadar için `range(1, 11)` yazılır.',
        examples: [
          {
            label: '1–5 Arası Sayılar',
            desc: 'Temel range() ile ardışık yazdırma.',
            code: 'for i in range(1, 5):\n    print(i)',
            result: '1\n2\n3\n4'
          },
          {
            label: 'Adım Parametresi ile Çift Sayılar',
            desc: 'range(2, 11, 2) kullanarak çift sayıları yazdırma.',
            code: 'for s in range(2, 11, 2):\n    print(s)',
            result: '2\n4\n6\n8\n10'
          }
        ],
        task: 'for döngüsü ve range() kullanarak 1’den 5’e kadar (5 dahil) sayıları alt alta yazdır.',
        starter: 'for i in range(1, 4):\n    print(i)',
        solution: 'for i in range(1, 6):\n    print(i)',
        hint: 'range(1, 6) kullan.',
        check: { output: '1\n2\n3\n4\n5', pattern: ['\\bfor\\b', 'range\\('] }
      }),
      L({
        title: 'while Döngüsü ve Birikimli Toplam',
        theory: 'while döngüsü, belirtilen koşul True olduğu sürece tekrar eder. Birikimli toplam (accumulator) algoritmasında döngüden önce toplam = 0 tanımlanır ve her adımda yeni değer toplam’a eklenir.',
        points: [
          '`while` döngüsünde koşulu etkileyecek sayacı (`i = i + 1`) güncellemeyi unutma.',
          'Birikimli toplam için başlangıç değeri `0`, birikimli çarpım (faktöriyel) için başlangıç değeri `1` olur.',
          '1’den 10’a kadar sayıların toplamı `55`tir.'
        ],
        tip: 'Koşul hiçbir zaman False olmazsa sonsuz döngü oluşur; sayaç artış yönünü mutlaka kontrol et.',
        examples: [
          {
            label: 'while ile 1–5 Toplamı',
            desc: 'Sayaç ve toplam değişkenini birlikte kullanma.',
            code: 'i = 1\ntoplam = 0\nwhile i <= 5:\n    toplam = toplam + i\n    i = i + 1\nprint(toplam)',
            result: '15'
          },
          {
            label: 'Faktöriyel Hesabı (5!)',
            desc: '1’den 5’e kadar sayıların çarpımı.',
            code: 'carpim = 1\nfor i in range(1, 6):\n    carpim = carpim * i\nprint("5! =", carpim)',
            result: '5! = 120'
          }
        ],
        task: '1’den 10’a kadar (10 dahil) sayıların toplamını hesaplayıp ekrana yazdır (55).',
        starter: 'toplam = 0\nfor i in range(1, 5):\n    toplam = toplam + i\nprint(toplam)',
        solution: 'toplam = 0\nfor i in range(1, 11):\n    toplam = toplam + i\nprint(toplam)',
        hint: 'range(1, 11) kullanarak 1’den 10’a kadar topla.',
        check: { output: '55', pattern: ['\\b(for|while)\\b'] }
      }),
      L({
        title: 'Listeler (List) ve Temel Fonksiyonlar',
        theory: 'Listeler birden fazla veriyi köşeli parantez [...] içinde sıralı tutar. Elemanlara 0’dan başlayan indeksle erişilir (notlar[0]). len() eleman sayısını, sum() sayıların toplamını, min() ve max() en küçük/en büyük değeri verir; append() listeye yeni eleman ekler.',
        points: [
          '`notlar = [70, 85, 90]` üç elemanlı bir liste oluşturur.',
          '`notlar[0]` ilk elemanı (`70`), `len(notlar)` uzunluğu (`3`) döndürür.',
          '`notlar.append(95)` listenin sonuna `95` ekler.',
          '`for x in notlar:` listenin her elemanını doğrudan gezer.'
        ],
        tip: 'Ortalama hesaplamak için `sum(notlar) / len(notlar)` ifadesi hem kısa hem hatasızdır.',
        examples: [
          {
            label: 'Liste İstatistikleri',
            desc: 'Uzunluk, toplam, en büyük ve ortalama hesaplama.',
            code: 'notlar = [60, 80, 100]\nprint("Adet:", len(notlar))\nprint("En yüksek:", max(notlar))\nprint("Ortalama:", sum(notlar) / len(notlar))',
            result: 'Adet: 3\nEn yüksek: 100\nOrtalama: 80'
          },
          {
            label: 'append ve Liste Döngüsü',
            desc: 'Listeye eleman ekleyip ekrana yazdırma.',
            code: 'dersler = ["HTML", "CSS"]\ndersler.append("Python")\nfor d in dersler:\n    print(d)',
            result: 'HTML\nCSS\nPython'
          }
        ],
        task: 'puanlar = [50, 70, 90] listesine 110 değerini append() ile ekle ve sum(puanlar) sonucunu yazdır (320).',
        starter: 'puanlar = [50, 70, 90]\n# 110 ekle ve toplamı yazdır\nprint(sum(puanlar))',
        solution: 'puanlar = [50, 70, 90]\npuanlar.append(110)\nprint(sum(puanlar))',
        hint: 'puanlar.append(110) satırını ekle.',
        check: { output: '320', pattern: ['\\.append\\('] }
      }),
      L({
        title: 'Fonksiyonlar (def ve return)',
        theory: 'def anahtar kelimesi kendi fonksiyonlarını tanımlamanı sağlar. Fonksiyonlar kod tekrarını önler, programı modüler hale getirir ve return ile hesaplanan değeri çağrıldığı yere geri döndürür.',
        points: [
          '`def alan(en, boy):` başlık satırından sonra gövde 4 boşluk girintili yazılır.',
          '`return` sonucu geri verir; `print` ise sadece ekranda gösterir.',
          'Bir fonksiyon tanımlandıktan sonra farklı girdilerle defalarca çağrılabilir.'
        ],
        tip: 'Hesap yapan fonksiyonlarda `print` yerine `return` kullan ki sonucu başka işlemlerde de kullanabilesin.',
        examples: [
          {
            label: 'Alan Hesaplayan Fonksiyon',
            desc: 'İki parametre alıp sonucu döndüren fonksiyon.',
            code: 'def alan(en, boy):\n    return en * boy\n\nprint(alan(6, 4))\nprint(alan(10, 5))',
            result: '24\n50'
          },
          {
            label: 'Koşullu Fonksiyon',
            desc: 'Notun geçme durumunu döndüren fonksiyon.',
            code: 'def durum(notu):\n    if notu >= 50:\n        return "Geçti"\n    else:\n        return "Kaldı"\n\nprint(durum(75))\nprint(durum(40))',
            result: 'Geçti\nKaldı'
          }
        ],
        task: 'iki_kati(x) adlı fonksiyonu def ile tanımla (x * 2 döndürsün) ve iki_kati(15) sonucunu (30) yazdır.',
        starter: 'def iki_kati(x):\n    return x\n\nprint(iki_kati(15))',
        solution: 'def iki_kati(x):\n    return x * 2\n\nprint(iki_kati(15))',
        hint: 'return x * 2 yap.',
        check: { output: '30', pattern: ['\\bdef\\s+iki_kati\\s*\\(', '\\breturn\\b'] }
      }),
      L({
        title: 'İç İçe Döngüler ve Çarpım Tablosu',
        theory: 'Bir döngünün içinde başka bir döngü çalıştırıldığında iç içe döngü (nested loop) oluşur. Dış döngü her bir adım ilerlediğinde iç döngü baştan sona tamamlanır. Tablo, matris, oyun ızgarası ve çarpım tablosu üretiminde kullanılır.',
        points: [
          'Dış döngü 2 kez, iç döngü 3 kez dönüyorsa iç blok toplam `2 × 3 = 6` kez çalışır.',
          'Dış ve iç döngülerde farklı sayaç adları (`i` ve `j`) kullan.',
          'Girintilemeye ekstra özen göster: iç döngünün gövdesi 8 boşluk içeride olur.'
        ],
        tip: 'İç içe döngülerin adım sayısı hızla büyür; gereksiz tekrarları dış döngünün dışına taşı.',
        examples: [
          {
            label: '2×2 Çarpım Çiftleri',
            desc: 'i ve j değerlerinin çarpımını yazdırma.',
            code: 'for i in range(1, 3):\n    for j in range(1, 3):\n        print(i * j)',
            result: '1\n2\n2\n4'
          },
          {
            label: 'Biçimli Çarpım Tablosu',
            desc: 'f-string ile 2’ler ve 3’ler tablosundan kesit.',
            code: 'for i in range(2, 4):\n    for j in range(1, 4):\n        print(f"{i} x {j} = {i * j}")',
            result: '2 x 1 = 2\n2 x 2 = 4\n2 x 3 = 6\n3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9'
          }
        ],
        task: 'Dış döngü range(1, 3), iç döngü range(1, 4) olacak şekilde print(i * j) çıktılarını üret (1, 2, 3, 2, 4, 6).',
        starter: 'for i in range(1, 3):\n    for j in range(1, 3):\n        print(i * j)',
        solution: 'for i in range(1, 3):\n    for j in range(1, 4):\n        print(i * j)',
        hint: 'İç döngüyü range(1, 4) yap.',
        check: { output: '1\n2\n3\n2\n4\n6', pattern: ['for\\s+i', 'for\\s+j'] }
      })
    ],
    quiz: [
      { q: 'Python’da range(1, 5) hangi sayıları üretir?', opts: ['1, 2, 3, 4, 5', '0, 1, 2, 3, 4', '1, 2, 3, 4', '2, 3, 4, 5'], ans: 2, exp: 'range(baslangic, bitis) bitiş değerini dahil etmez; 1, 2, 3 ve 4 üretir.' },
      { q: '17 % 5 işleminin Python’daki sonucu nedir?', opts: ['3', '2', '3.4', '0'], ans: 1, exp: '% operatörü bölmeden kalanı verir: 17 = 5×3 + 2 olduğundan kalan 2’dir.' },
      { q: 'Bir listenin eleman sayısını veren yerleşik Python fonksiyonu hangisidir?', opts: ['count()', 'size()', 'len()', 'length()'], ans: 2, exp: 'len(liste) listenin veya metnin uzunluğunu döndürür.' },
      { q: 'Python’da fonksiyon tanımlamak için hangi anahtar kelime kullanılır?', opts: ['function', 'def', 'fun', 'fn'], ans: 1, exp: 'Python fonksiyonları def fonksiyon_adi(): şeklinde tanımlanır.' },
      { q: 'Python’da kod blokları (if, for, def içi) ne ile belirlenir?', opts: ['Süslü parantez { }', 'Noktalı virgül ;', 'Satır başı girintisi (boşluk)', 'Köşeli parantez [ ]'], ans: 2, exp: 'Python blok yapısını zorunlu girintileme (genellikle 4 boşluk) ile belirler.' }
    ]
  },

  /* ===================== 5. ARDUINO (7 Ders) ===================== */
  {
    id: 'arduino',
    name: 'Arduino',
    cat: 'Donanım & IoT',
    icon: '∞',
    color: '#0c8e89',
    desc: 'Dijital çıkış, PWM parlaklık, seri monitör, potansiyometre, LCD ve 7 segment ekranları sanal devrede dene.',
    mode: 'board',
    lessons: [
      L({
        title: 'Dijital Çıkış ve LED Yakma',
        theory: 'Arduino programları iki temel fonksiyondan oluşur: setup() kart açıldığında bir kez çalışır, loop() ise enerji kesilene kadar sürekli tekrar eder. Bir pine bağlı LED’i yakmak için önce pinMode(13, OUTPUT) ile pini çıkış yapar, sonra digitalWrite(13, HIGH) ile 5V (AÇIK) veririz.',
        points: [
          '`pinMode(pin, OUTPUT)` pini çıkış, `INPUT` ise giriş olarak ayarlar.',
          '`HIGH` dijital lojik 1 (5V — AÇIK), `LOW` lojik 0 (0V — KAPALI) demektir.',
          'Arduino UNO kartında 13 numaralı pine yerleşik (built-in) bir LED bağlıdır.',
          'Harici LED bağlarken akımı sınırlamak için seri bir `220Ω–330Ω` direnç kullanılır.'
        ],
        tip: 'Komutların sonuna noktalı virgül (`;`) koymayı unutma; Arduino dili C/C++ tabanlıdır.',
        examples: [
          {
            label: '13. Pin LED Yakma',
            desc: 'Setup içinde 13 numaralı pini çıkış yapıp LED’i yakar.',
            code: 'void setup() {\n  pinMode(13, OUTPUT);\n  digitalWrite(13, HIGH);\n}\nvoid loop() {}',
            result: 'LED: AÇIK (Pin 13 HIGH)'
          },
          {
            label: 'LED Kapalı Başlangıç',
            desc: 'Çıkış pinini başlangıçta LOW konumunda tutma.',
            code: 'void setup() {\n  pinMode(13, OUTPUT);\n  digitalWrite(13, LOW);\n}\nvoid loop() {}',
            result: 'LED: KAPALI (Pin 13 LOW)'
          }
        ],
        task: '13 numaralı pini OUTPUT yap ve digitalWrite ile LED’i yak (HIGH).',
        starter: 'void setup() {\n  pinMode(13, OUTPUT);\n  digitalWrite(13, LOW);\n}\nvoid loop() {}',
        solution: 'void setup() {\n  pinMode(13, OUTPUT);\n  digitalWrite(13, HIGH);\n}\nvoid loop() {}',
        hint: 'LOW yerine HIGH yaz.',
        check: { pattern: ['pinMode\\(\\s*13\\s*,\\s*OUTPUT\\s*\\)', 'digitalWrite\\(\\s*13\\s*,\\s*HIGH\\s*\\)'] }
      }),
      L({
        title: 'LED Yanıp Sönme (Blink ve delay)',
        theory: 'loop() fonksiyonu sonsuz bir döngü gibi sürekli baştan çalışır. delay(ms) programı belirtilen milisaniye kadar bekletir (1000 ms = 1 saniye). HIGH → delay → LOW → delay sırasıyla klasik yanıp sönme (Blink) devresi kurulur.',
        points: [
          '`delay(500)` yarım saniye, `delay(1000)` tam bir saniye bekler.',
          'İkinci `delay()` unutulursa LED söndüğü an tekrar yanacağı için gözle yanıp sönme görülmez.',
          'Blink testi yeni bir kartın doğru çalıştığını doğrulamanın “Merhaba Dünya”sıdır.'
        ],
        tip: 'Gerçek projelerde aynı anda buton da okuyacaksan `delay()` yerine `millis()` tabanlı zamanlama kullanılır.',
        examples: [
          {
            label: 'Hızlı Yanıp Sönme (500 ms)',
            desc: 'Yarım saniyede bir yanıp sönen LED.',
            code: 'void setup() {\n  pinMode(13, OUTPUT);\n}\nvoid loop() {\n  digitalWrite(13, HIGH);\n  delay(500);\n  digitalWrite(13, LOW);\n  delay(500);\n}',
            result: 'LED: YANIP SÖNÜYOR (500 ms)'
          },
          {
            label: 'Yavaş Uyarı Işığı (1000 ms)',
            desc: '1 saniye açık, 1 saniye kapalı sinyal.',
            code: 'void setup() {\n  pinMode(13, OUTPUT);\n}\nvoid loop() {\n  digitalWrite(13, HIGH);\n  delay(1000);\n  digitalWrite(13, LOW);\n  delay(1000);\n}',
            result: 'LED: YANIP SÖNÜYOR (1000 ms)'
          }
        ],
        task: 'LED’i 1000 ms açık, 1000 ms kapalı olacak şekilde yanıp söndür.',
        starter: 'void setup() {\n  pinMode(13, OUTPUT);\n}\nvoid loop() {\n  digitalWrite(13, HIGH);\n  delay(500);\n  digitalWrite(13, LOW);\n  delay(500);\n}',
        solution: 'void setup() {\n  pinMode(13, OUTPUT);\n}\nvoid loop() {\n  digitalWrite(13, HIGH);\n  delay(1000);\n  digitalWrite(13, LOW);\n  delay(1000);\n}',
        hint: 'İki delay(500) değerini de delay(1000) yap.',
        check: { pattern: ['digitalWrite\\(\\s*13\\s*,\\s*HIGH\\s*\\)', 'digitalWrite\\(\\s*13\\s*,\\s*LOW\\s*\\)', 'delay\\(\\s*1000\\s*\\)[\\s\\S]*delay\\(\\s*1000\\s*\\)'] }
      }),
      L({
        title: 'Seri Monitör ve Veri İzleme',
        theory: 'Seri monitör, Arduino kartının USB üzerinden bilgisayara metin ve sensör verisi göndermesini sağlar. setup() içinde Serial.begin(9600) ile haberleşme hızı (baud rate) başlatılır; Serial.println() yeni satıra metin yazar.',
        points: [
          '`Serial.begin(9600)` saniyede 9600 bit hızında seri haberleşmeyi açar.',
          '`Serial.print()` aynı satırda yazar, `Serial.println()` yazdıktan sonra alt satıra geçer.',
          'Devre hata ayıklamada (debugging) sensör değerlerini izlemek için vazgeçilmezdir.'
        ],
        tip: 'Gerçek Arduino IDE’de Seri Monitör penceresindeki baud hızı `Serial.begin()` içindeki sayıyla aynı olmalıdır.',
        examples: [
          {
            label: 'Başlangıç Mesajı',
            desc: 'Kart açıldığında seri monitöre durum raporu yazar.',
            code: 'void setup() {\n  Serial.begin(9600);\n  Serial.println("Arduino hazir");\n}\nvoid loop() {}',
            result: 'Arduino hazir'
          },
          {
            label: 'Çok Satırlı Durum Çıktısı',
            desc: 'Birden fazla Serial.println ile log yazdırma.',
            code: 'void setup() {\n  Serial.begin(9600);\n  Serial.println("Sistem baslatildi");\n  Serial.println("Sensorler aktif");\n}\nvoid loop() {}',
            result: 'Sistem baslatildi\nSensorler aktif'
          }
        ],
        task: '9600 baud seri iletişimi başlat ve seri monitöre "Merhaba LittleCode" yazdır.',
        starter: 'void setup() {\n  Serial.begin(9600);\n  Serial.println("Merhaba");\n}\nvoid loop() {}',
        solution: 'void setup() {\n  Serial.begin(9600);\n  Serial.println("Merhaba LittleCode");\n}\nvoid loop() {}',
        hint: 'Serial.println("Merhaba LittleCode"); yaz.',
        check: { pattern: ['Serial\\.begin\\(\\s*9600\\s*\\)', 'Serial\\.println\\(\\s*"Merhaba LittleCode"\\s*\\)'] }
      }),
      L({
        title: 'Potansiyometre ve Analog Okuma (A0)',
        theory: 'Dijital pinler yalnızca 0 veya 1 okurken, analog pinler (A0–A5) gerilim değişimlerini kademeli olarak ölçer. Arduino UNO’da 10-bit ADC (Analog-Dijital Dönüştürücü) bulunur; bu sayede 0V–5V arasındaki gerilimi 0 ile 1023 arasında sayıya çevirir.',
        points: [
          '`analogRead(A0)` 0 (0V) ile 1023 (5V) arasında tam sayı döndürür.',
          'Potansiyometre, LDR (ışık sensörü) ve sıcaklık sensörleri analog pinlerden okunur.',
          'Simülasyondaki sürgüyü kaydırarak gerçek zamanlı değer değişimini gözlemleyebilirsin.'
        ],
        tip: 'Analog giriş okurken `pinMode(A0, INPUT)` yazmak zorunlu değildir; `analogRead()` bunu otomatik yönetir.',
        examples: [
          {
            label: 'A0 Değerini Okuma',
            desc: 'Potansiyometre değerini 100 ms aralıkla seri monitöre aktarır.',
            code: 'void setup() {\n  Serial.begin(9600);\n}\nvoid loop() {\n  Serial.println(analogRead(A0));\n  delay(100);\n}',
            result: 'Potansiyometre: 512 (0–1023 sürgü)'
          },
          {
            label: 'Yavaş Örnekleme (500 ms)',
            desc: 'Okunabilir akış için yarım saniye aralıkla sensör okuma.',
            code: 'void setup() {\n  Serial.begin(9600);\n}\nvoid loop() {\n  Serial.println(analogRead(A0));\n  delay(500);\n}',
            result: 'Potansiyometre: 512 (500 ms)'
          }
        ],
        task: 'loop() içinde analogRead(A0) değerini Serial.println() ile yazdır ve 200 ms gecikme (delay(200)) ekle.',
        starter: 'void setup() {\n  Serial.begin(9600);\n}\nvoid loop() {\n  // A0 okumasını ekle\n}',
        solution: 'void setup() {\n  Serial.begin(9600);\n}\nvoid loop() {\n  Serial.println(analogRead(A0));\n  delay(200);\n}',
        hint: 'Serial.println(analogRead(A0)); ve delay(200); yaz.',
        check: { pattern: ['Serial\\.println\\(\\s*analogRead\\(\\s*A0\\s*\\)\\s*\\)', 'delay\\(\\s*200\\s*\\)'] }
      }),
      L({
        title: 'PWM ile LED Parlaklık Kontrolü',
        theory: 'Arduino UNO’da yanında ~ işareti bulunan pinler (3, 5, 6, 9, 10, 11) PWM (Darbe Genişlik Modülasyonu) sinyali üretebilir. analogWrite(pin, deger) fonksiyonu 0 (tamamen kapalı) ile 255 (tam parlak) arasında 256 kademeli parlaklık veya motor hızı kontrolü sağlar.',
        points: [
          '`analogWrite(9, 0)` %0 güç (kapalı), `analogWrite(9, 128)` yaklaşık %50 parlaklık, `analogWrite(9, 255)` %100 parlaklıktır.',
          'PWM aslında sinyali çok hızlı açıp kapatarak ortalama gerilimi değiştirir.',
          'LED kısma (dimmer), DC motor hız ayarı ve RGB renk karıştırma PWM ile yapılır.'
        ],
        tip: '13 numaralı pin UNO’da PWM desteklemez; parlaklık kontrolü için `3, 5, 6, 9, 10, 11` pinlerinden birini seç.',
        examples: [
          {
            label: 'Yarım Parlaklık (128)',
            desc: 'Pin 9 üzerindeki LED’i %50 parlaklıkta yakar.',
            code: 'void setup() {\n  pinMode(9, OUTPUT);\n  analogWrite(9, 128);\n}\nvoid loop() {}',
            result: 'PWM Pin 9: 128/255 (%50)'
          },
          {
            label: 'Tam Parlaklık (255)',
            desc: 'PWM değeri 255 olduğunda LED tam güçte yanar.',
            code: 'void setup() {\n  pinMode(9, OUTPUT);\n  analogWrite(9, 255);\n}\nvoid loop() {}',
            result: 'PWM Pin 9: 255/255 (%100)'
          }
        ],
        task: '9 numaralı PWM pinini çıkış yap ve analogWrite(9, 200) ile LED’i 200 parlaklık düzeyinde yak.',
        starter: 'void setup() {\n  pinMode(9, OUTPUT);\n  analogWrite(9, 50);\n}\nvoid loop() {}',
        solution: 'void setup() {\n  pinMode(9, OUTPUT);\n  analogWrite(9, 200);\n}\nvoid loop() {}',
        hint: 'analogWrite(9, 200); yaz.',
        check: { output: 'PWM:9:200', pattern: ['analogWrite\\(\\s*9\\s*,\\s*200\\s*\\)'] }
      }),
      L({
        title: 'LCD 16×2 Ekran Kontrolü',
        theory: '16×2 karakter LCD ekranlar, her satırda 16 karakter olmak üzere toplam 2 satır bilgi gösterir. LiquidCrystal kütüphanesiyle lcd.begin(16, 2) ekranı başlatır, lcd.setCursor(sutun, satır) imleci taşır ve lcd.print() metni yazar.',
        points: [
          'Satır ve sütun numaraları `0`’dan başlar: üst satır `0`, alt satır `1`dir.',
          '`lcd.setCursor(0, 0)` sol üst köşeye, `lcd.setCursor(0, 1)` ikinci satır başına gider.',
          'Türkçe özel karakterler standart HD44780 LCD’de desteklenmediği için ASCII harfler (`I`, `S`, `O`) kullanılır.'
        ],
        tip: 'Gerçek devrede LCD yazıları silikse potansiyometre ile kontrast (VO pini) ayarını kontrol et.',
        examples: [
          {
            label: 'Karşılama Ekranı',
            desc: 'İki satıra farklı metinler yazdırma.',
            code: '#include <LiquidCrystal.h>\nLiquidCrystal lcd(12,11,5,4,3,2);\nvoid setup() {\n  lcd.begin(16,2);\n  lcd.setCursor(0,0);\n  lcd.print("LittleCode");\n  lcd.setCursor(0,1);\n  lcd.print("Arduino Lab");\n}\nvoid loop() {}',
            result: 'LittleCode\nArduino Lab'
          },
          {
            label: 'Sensör Paneli Metni',
            desc: 'Ortalanmış sıcaklık gösterim örneği.',
            code: '#include <LiquidCrystal.h>\nLiquidCrystal lcd(12,11,5,4,3,2);\nvoid setup() {\n  lcd.begin(16,2);\n  lcd.setCursor(2,0);\n  lcd.print("SICAKLIK:");\n  lcd.setCursor(5,1);\n  lcd.print("24 C");\n}\nvoid loop() {}',
            result: '  SICAKLIK:\n     24 C'
          }
        ],
        task: 'LCD ekranın birinci satırına "LITTLECODE", ikinci satırına "BILISIM" yazdır.',
        starter: '#include <LiquidCrystal.h>\nLiquidCrystal lcd(12,11,5,4,3,2);\nvoid setup() {\n  lcd.begin(16,2);\n  lcd.setCursor(0,0); lcd.print("Merhaba");\n  lcd.setCursor(0,1); lcd.print("Arduino");\n}\nvoid loop() {}',
        solution: '#include <LiquidCrystal.h>\nLiquidCrystal lcd(12,11,5,4,3,2);\nvoid setup() {\n  lcd.begin(16,2);\n  lcd.setCursor(0,0); lcd.print("LITTLECODE");\n  lcd.setCursor(0,1); lcd.print("BILISIM");\n}\nvoid loop() {}',
        hint: 'İki lcd.print() içindeki metinleri "LITTLECODE" ve "BILISIM" yap.',
        check: { output: 'LITTLECODE\nBILISIM', pattern: ['lcd\\.begin\\(\\s*16\\s*,\\s*2\\s*\\)'] }
      }),
      L({
        title: '7 Segment Ekran ile Rakam Gösterme',
        labKind: 'seven',
        theory: '7 segment ekranlar a’dan g’ye kadar 7 adet LED çubuğundan oluşur; hangi segmentlerin yakıldığına göre 0–9 arası rakamlar çizilir. Bu atölyede ortak katot ekranın a–g uçları 2–8 numaralı dijital pinlere bağlıdır; HIGH ilgili segmenti yakar.',
        points: [
          'Pin eşleştirmesi: `2=a` (üst), `3=b` (sağ üst), `4=c` (sağ alt), `5=d` (alt), `6=e` (sol alt), `7=f` (sol üst), `8=g` (orta).',
          '`1` rakamı için yalnızca `b` (3) ve `c` (4) yakılır.',
          '`7` rakamı için `a` (2), `b` (3) ve `c` (4) yakılır.',
          'Fiziksel devrede her segmentin yanmaması için akım sınırlayıcı direnç kullanılır.'
        ],
        tip: 'Pinleri tek tek `pinMode` yapmak yerine `for (int p = 2; p <= 8; p++) pinMode(p, OUTPUT);` döngüsü kodu çok kısaltır.',
        examples: [
          {
            label: '0 Rakamı Gösterme',
            desc: 'Orta segment (8) hariç tüm kenar segmentleri yanar.',
            code: 'void setup() {\n  for(int p=2;p<=8;p++) pinMode(p,OUTPUT);\n  digitalWrite(2,HIGH); digitalWrite(3,HIGH); digitalWrite(4,HIGH);\n  digitalWrite(5,HIGH); digitalWrite(6,HIGH); digitalWrite(7,HIGH);\n  digitalWrite(8,LOW);\n}\nvoid loop() {}',
            result: 'Rakam: 0'
          },
          {
            label: '7 Rakamı Gösterme',
            desc: 'Üst (2), sağ üst (3) ve sağ alt (4) segmentlerini yakar.',
            code: 'void setup() {\n  for(int p=2;p<=8;p++) pinMode(p,OUTPUT);\n  digitalWrite(2,HIGH);\n  digitalWrite(3,HIGH);\n  digitalWrite(4,HIGH);\n}\nvoid loop() {}',
            result: 'Rakam: 7'
          }
        ],
        task: 'Yalnızca b ve c segmentlerini (pin 3 ve 4) HIGH yaparak 7 segment ekranda "1" rakamını göster.',
        starter: 'void setup() {\n  for(int p=2;p<=8;p++) pinMode(p,OUTPUT);\n  digitalWrite(3,LOW);\n  digitalWrite(4,LOW);\n}\nvoid loop() {}',
        solution: 'void setup() {\n  for(int p=2;p<=8;p++) pinMode(p,OUTPUT);\n  digitalWrite(3,HIGH);\n  digitalWrite(4,HIGH);\n}\nvoid loop() {}',
        hint: '3 ve 4 numaralı pinler için HIGH yaz.',
        check: { output: '1' }
      })
    ],
    quiz: [
      { q: 'Arduino’da bir dijital LED’i yakmak için digitalWrite() fonksiyonuna hangi değer gönderilir?', opts: ['INPUT', 'LOW', 'HIGH', 'OUTPUT'], ans: 2, exp: 'HIGH dijital çıkışa gerilim vererek (5V) LED’i yakar.' },
      { q: 'Arduino UNO analogRead(A0) hangi aralıkta değer döndürür?', opts: ['0–255', '0–1023', '0–4095', '0–100'], ans: 1, exp: 'Arduino UNO 10-bit ADC kullandığı için 2¹⁰ = 1024 adım (0–1023) ölçer.' },
      { q: 'PWM ile LED parlaklığını 0–255 arasında ayarlayan fonksiyon hangisidir?', opts: ['digitalWrite()', 'analogRead()', 'analogWrite()', 'pinMode()'], ans: 2, exp: 'analogWrite(pin, deger) PWM pinlerinde 0–255 arası çıkış üretir.' },
      { q: '16×2 LCD ekranda ikinci satırın başına gitmek için hangisi kullanılır?', opts: ['lcd.setCursor(0, 1)', 'lcd.setCursor(1, 2)', 'lcd.begin(2, 16)', 'lcd.line(2)'], ans: 0, exp: 'İndeksler 0’dan başladığı için 0. sütun, 1. satır ikinci satır başıdır.' },
      { q: 'Arduino’da kart açıldığında yalnızca bir kez çalışan fonksiyon hangisidir?', opts: ['loop()', 'setup()', 'main()', 'start()'], ans: 1, exp: 'setup() başlangıç ayarları için bir kez, loop() ise sürekli tekrar çalışır.' }
    ]
  },

  /* ===================== 6. ESP32 (6 Ders) ===================== */
  {
    id: 'esp',
    name: 'ESP32',
    cat: 'Donanım & IoT',
    icon: 'Wi',
    color: '#994a9e',
    desc: 'Dahili Wi-Fi, 12-bit ADC, PWM ve akıllı IoT sensör kontrolleriyle nesnelerin internetini keşfet.',
    mode: 'board',
    lessons: [
      L({
        title: 'GPIO Çıkışı ve Kart LED’i',
        theory: 'ESP32, dahili Wi-Fi ve Bluetooth modülleri içeren, 3.3V lojik seviyesinde çalışan güçlü bir IoT mikrodenetleyicisidir. Çoğu ESP32 geliştirme kartında dahili mavi LED, GPIO 2 pinine bağlıdır.',
        points: [
          'ESP32 pinleri 3.3V ile çalışır; doğrudan 5V sensör bağlamak karta zarar verebilir.',
          '`pinMode(2, OUTPUT)` ve `digitalWrite(2, HIGH)` dahili LED’i yakar.',
          'Arduino IDE ile aynı C/C++ yapısında programlanabilir.'
        ],
        tip: 'GPIO 34–39 arası pinler ESP32’de yalnızca giriş (input-only) olarak çalışır; LED bağlamak için GPIO 2, 4, 16 gibi çıkış destekleyen pinleri seç.',
        examples: [
          {
            label: 'GPIO 2 LED Yakma',
            desc: 'ESP32 dahili LED’ini aktif eder.',
            code: 'void setup() {\n  pinMode(2, OUTPUT);\n  digitalWrite(2, HIGH);\n}\nvoid loop() {}',
            result: 'ESP32 GPIO 2: AÇIK'
          },
          {
            label: 'GPIO 2 Yanıp Sönme',
            desc: 'ESP32 üzerinde 400 ms durum sinyali.',
            code: 'void setup() { pinMode(2, OUTPUT); }\nvoid loop() {\n  digitalWrite(2, HIGH);\n  delay(400);\n  digitalWrite(2, LOW);\n  delay(400);\n}',
            result: 'ESP32 GPIO 2: YANIP SÖNÜYOR'
          }
        ],
        task: 'ESP32 üzerinde GPIO 2 pinini OUTPUT yap ve LED’i yak (HIGH).',
        starter: 'void setup() {\n  pinMode(2, OUTPUT);\n  digitalWrite(2, LOW);\n}\nvoid loop() {}',
        solution: 'void setup() {\n  pinMode(2, OUTPUT);\n  digitalWrite(2, HIGH);\n}\nvoid loop() {}',
        hint: 'digitalWrite(2, HIGH); yaz.',
        check: { pattern: ['pinMode\\(\\s*2\\s*,\\s*OUTPUT\\s*\\)', 'digitalWrite\\(\\s*2\\s*,\\s*HIGH\\s*\\)'] }
      }),
      L({
        title: 'Yüksek Hızlı Seri İletişim (115200)',
        theory: 'ESP32 yüksek işlem hızına sahip olduğu için seri haberleşmede Arduino UNO’daki 9600 yerine yaygın olarak 115200 baud hızı kullanılır. Kartın başlangıç logları da 115200 baud hızında aktarılır.',
        points: [
          '`Serial.begin(115200);` ESP32 projelerinde standart seri iletişim hızıdır.',
          'Wi-Fi IP adresi, sensör verisi ve hata mesajları seri monitörden izlenir.'
        ],
        tip: 'Seri monitörde anlamsız karakterler görüyorsan baud hızının `115200` seçili olduğunu kontrol et.',
        examples: [
          {
            label: 'ESP32 Başlangıç Logu',
            desc: '115200 baud ile seri monitöre bilgi yazma.',
            code: 'void setup() {\n  Serial.begin(115200);\n  Serial.println("ESP32 hazir");\n}\nvoid loop() {}',
            result: 'ESP32 hazir'
          },
          {
            label: 'IoT Cihaz Kimliği',
            desc: 'Cihaz adı ve sürüm bilgisi raporlama.',
            code: 'void setup() {\n  Serial.begin(115200);\n  Serial.println("LittleCode IoT Node v1");\n  Serial.println("Durum: Aktif");\n}\nvoid loop() {}',
            result: 'LittleCode IoT Node v1\nDurum: Aktif'
          }
        ],
        task: '115200 baud hızında seri iletişimi başlat ve "IoT basladi" mesajını yazdır.',
        starter: 'void setup() {\n  Serial.begin(9600);\n  Serial.println("Hazir");\n}\nvoid loop() {}',
        solution: 'void setup() {\n  Serial.begin(115200);\n  Serial.println("IoT basladi");\n}\nvoid loop() {}',
        hint: 'Serial.begin(115200); ve Serial.println("IoT basladi"); yaz.',
        check: { pattern: ['Serial\\.begin\\(\\s*115200\\s*\\)', 'Serial\\.println\\(\\s*"IoT basladi"\\s*\\)'] }
      }),
      L({
        title: '12-Bit ADC Sensör Okuma (GPIO 34)',
        theory: 'ESP32’nin analog-dijital dönüştürücüsü (ADC) varsayılan olarak 12 bit çözünürlüğe sahiptir. Bu da 0 ile 4095 arasında çok daha hassas (4096 kademeli) sensör ölçümü demektir. GPIO 34–39 pinleri ADC1 grubundadır ve Wi-Fi açıkken bile güvenle okunabilir.',
        points: [
          '12-bit çözünürlük = `2¹² = 4096` düzey (`0`–`4095`).',
          'Wi-Fi açıkken ADC2 pinleri çakışabilir; bu yüzden sensörler için ADC1 (`GPIO 32–39`) tercih edilir.',
          'Sürgüyü hareket ettirerek 0–4095 arası değişimi canlı test et.'
        ],
        tip: 'Analog veriyi yüzdeye çevirmek için `map(deger, 0, 4095, 0, 100)` fonksiyonu kullanılır.',
        examples: [
          {
            label: 'GPIO 34 Sensör Okuma',
            desc: '12-bit analog veriyi 100 ms aralıkla okur.',
            code: 'void setup() {\n  Serial.begin(115200);\n}\nvoid loop() {\n  Serial.println(analogRead(34));\n  delay(100);\n}',
            result: '2048 (0–4095 sürgü)'
          },
          {
            label: 'Sakin Örnekleme (250 ms)',
            desc: 'Çeyrek saniyede bir okuma.',
            code: 'void setup() {\n  Serial.begin(115200);\n}\nvoid loop() {\n  Serial.println(analogRead(34));\n  delay(250);\n}',
            result: '2048 (250 ms)'
          }
        ],
        task: 'GPIO 34 analog değerini Serial.println(analogRead(34)) ile yazdır ve delay(200) ekle.',
        starter: 'void setup() {\n  Serial.begin(115200);\n}\nvoid loop() {\n  \n}',
        solution: 'void setup() {\n  Serial.begin(115200);\n}\nvoid loop() {\n  Serial.println(analogRead(34));\n  delay(200);\n}',
        hint: 'Serial.println(analogRead(34)); ve delay(200); yaz.',
        check: { pattern: ['Serial\\.println\\(\\s*analogRead\\(\\s*34\\s*\\)\\s*\\)', 'delay\\(\\s*200\\s*\\)'] }
      }),
      L({
        title: 'Wi-Fi İstasyon Modu (WIFI_STA)',
        theory: 'ESP32’yi internete veya yerel ağa bağlamak için WiFi.h kütüphanesi kullanılır. WiFi.mode(WIFI_STA) kartı mevcut bir modeme bağlanan istemci (Station) moduna alır; WiFi.begin("AgAdi", "Parola") bağlantıyı başlatır.',
        points: [
          '`WIFI_STA` (Station): mevcut kablosuz ağa bağlanır.',
          '`WIFI_AP` (Access Point): ESP32 kendi Wi-Fi ağını yayınlar.',
          'Kodlarını paylaşırken gerçek ev/okul Wi-Fi parolanı asla kaynak koda gömme.'
        ],
        tip: 'Gerçek cihazda bağlantı kurulana kadar `while (WiFi.status() != WL_CONNECTED) delay(500);` döngüsüyle beklenir.',
        examples: [
          {
            label: 'İstasyon Modunda Bağlanma',
            desc: 'Örnek demo ağına STA modunda bağlantı komutu.',
            code: '#include <WiFi.h>\nvoid setup() {\n  WiFi.mode(WIFI_STA);\n  WiFi.begin("LittleCodeLab", "demo1234");\n}\nvoid loop() {}',
            result: 'İstasyon modu • LittleCodeLab'
          },
          {
            label: 'Seri Log ile Wi-Fi Başlatma',
            desc: 'Bağlantı başlarken seri monitöre bilgi yazma.',
            code: '#include <WiFi.h>\nvoid setup() {\n  Serial.begin(115200);\n  WiFi.mode(WIFI_STA);\n  WiFi.begin("OkulDemo", "demo1234");\n}\nvoid loop() {}',
            result: 'İstasyon modu • OkulDemo'
          }
        ],
        task: 'WIFI_STA modunu ayarla ve "LittleCodeNet" adlı örnek ağa bağlanma komutunu yaz.',
        starter: '#include <WiFi.h>\nvoid setup() {\n  WiFi.mode(WIFI_STA);\n  WiFi.begin("OkulDemo", "demo1234");\n}\nvoid loop() {}',
        solution: '#include <WiFi.h>\nvoid setup() {\n  WiFi.mode(WIFI_STA);\n  WiFi.begin("LittleCodeNet", "demo1234");\n}\nvoid loop() {}',
        hint: 'WiFi.begin("LittleCodeNet", "demo1234"); yaz.',
        check: { output: 'İstasyon modu • LittleCodeNet', pattern: ['WiFi\\.mode\\(\\s*WIFI_STA\\s*\\)'] }
      }),
      L({
        title: 'PWM ile Parlaklık (analogWrite / ledcWrite)',
        theory: 'ESP32 neredeyse tüm çıkış pinlerinde yüksek frekanslı donanımsal PWM üretebilir. Güncel ESP32 Arduino çekirdeğinde hem analogWrite(pin, deger) hem de ledcWrite(pin, deger) ile 0–255 arası hassas parlaklık/hız kontrolü yapılabilir.',
        points: [
          '0 değeri %0 (kapalı), 255 değeri %100 (tam güç) verir.',
          'Akıllı lamba, fan hızı kontrolü ve servo motorlar PWM ile sürülür.'
        ],
        tip: 'Yüksek akım çeken motor veya LED şeritleri doğrudan ESP32 pinine değil, MOSFET/sürücü devresi üzerinden bağla.',
        examples: [
          {
            label: 'GPIO 2 Yarım Parlaklık',
            desc: 'Dahili LED’i %50 güçle yakma.',
            code: 'void setup() {\n  pinMode(2, OUTPUT);\n  analogWrite(2, 128);\n}\nvoid loop() {}',
            result: 'PWM Pin 2: 128/255 (%50)'
          },
          {
            label: 'ledcWrite ile %75 Güç',
            desc: 'ESP32 LEDC kanalı ile 192 seviyesinde çıkış.',
            code: 'void setup() {\n  pinMode(2, OUTPUT);\n  ledcWrite(2, 192);\n}\nvoid loop() {}',
            result: 'PWM Pin 2: 192/255 (%75)'
          }
        ],
        task: 'GPIO 2 üzerinde analogWrite(2, 220) veya ledcWrite(2, 220) kullanarak 220 parlaklık düzeyi ayarla.',
        starter: 'void setup() {\n  pinMode(2, OUTPUT);\n  analogWrite(2, 60);\n}\nvoid loop() {}',
        solution: 'void setup() {\n  pinMode(2, OUTPUT);\n  analogWrite(2, 220);\n}\nvoid loop() {}',
        hint: '220 değerini kullan: analogWrite(2, 220);',
        check: { output: 'PWM:2:220', pattern: ['(analogWrite|ledcWrite)\\(\\s*2\\s*,\\s*220\\s*\\)'] }
      }),
      L({
        title: 'IoT Sensör Eşik Uyarısı',
        theory: 'Akıllı IoT sistemlerinin özü sensörden veri okuyup bir eşik değerle (threshold) karşılaştırmak ve eyleme geçmektir. Örneğin analogRead(34) değeri 2500’ü aştığında uyarı LED’ini (GPIO 2) yakıp seri monitöre alarm mesajı gönderilebilir.',
        points: [
          'Giriş (sensör) → Karar (eşik if koşulu) → Çıkış (LED / uyarı) otomasyonun temel döngüsüdür.',
          'Akıllı sera sulama, gaz dedektörü ve otomatik gece lambası bu mantıkla çalışır.'
        ],
        tip: 'Eşik değerinin hemen etrafında LED’in titremesini önlemek için açma ve kapama arasında küçük bir fark (histerezis) bırakılır.',
        examples: [
          {
            label: 'Yüksek Sensör Uyarısı',
            desc: 'Sensör değeri eşiği aştığında uyarı mesajı ve LED çıkışı.',
            code: 'void setup() {\n  pinMode(2, OUTPUT);\n  Serial.begin(115200);\n  digitalWrite(2, HIGH);\n  Serial.println("UYARI: Esik asildi");\n}\nvoid loop() {}',
            result: 'UYARI: Esik asildi'
          },
          {
            label: 'Normal Durum Bildirimi',
            desc: 'Sensör normal aralıktayken LED kapalı kalır.',
            code: 'void setup() {\n  pinMode(2, OUTPUT);\n  Serial.begin(115200);\n  digitalWrite(2, LOW);\n  Serial.println("Durum: Normal");\n}\nvoid loop() {}',
            result: 'Durum: Normal'
          }
        ],
        task: 'GPIO 2 LED’ini HIGH yap ve 115200 baud seri monitöre "ALARM: Sicaklik yuksek" yazdır.',
        starter: 'void setup() {\n  pinMode(2, OUTPUT);\n  Serial.begin(115200);\n  digitalWrite(2, LOW);\n  Serial.println("Normal");\n}\nvoid loop() {}',
        solution: 'void setup() {\n  pinMode(2, OUTPUT);\n  Serial.begin(115200);\n  digitalWrite(2, HIGH);\n  Serial.println("ALARM: Sicaklik yuksek");\n}\nvoid loop() {}',
        hint: 'digitalWrite(2, HIGH); ve Serial.println("ALARM: Sicaklik yuksek"); yaz.',
        check: { pattern: ['digitalWrite\\(\\s*2\\s*,\\s*HIGH\\s*\\)', 'Serial\\.println\\(\\s*"ALARM: Sicaklik yuksek"\\s*\\)'] }
      })
    ],
    quiz: [
      { q: 'ESP32’nin varsayılan ADC (analog okuma) çözünürlüğü kaç bittir?', opts: ['8-bit (0–255)', '10-bit (0–1023)', '12-bit (0–4095)', '16-bit'], ans: 2, exp: 'ESP32 12-bit ADC ile 0–4095 arası hassas ölçüm yapar.' },
      { q: 'ESP32 seri monitöründe standart olarak kullanılan baud hızı hangisidir?', opts: ['1200', '9600', '115200', '4800'], ans: 2, exp: 'ESP32 projelerinde yaygın olarak 115200 baud hızı kullanılır.' },
      { q: 'ESP32’yi mevcut bir kablosuz ağa bağlanan istemci moduna hangi sabit alır?', opts: ['WIFI_STA', 'WIFI_AP', 'WIFI_OFF', 'WIFI_HOST'], ans: 0, exp: 'WIFI_STA (Station) mevcut bir yönlendiriciye/modeme bağlanma modudur.' },
      { q: 'ESP32 pinlerinin çalışma lojik gerilimi kaç volttur?', opts: ['1.2V', '3.3V', '5V', '12V'], ans: 1, exp: 'ESP32 3.3V lojik seviyesinde çalışır.' },
      { q: 'ESP32’de analog sensör okuyan fonksiyon hangisidir?', opts: ['digitalWrite()', 'analogRead()', 'WiFi.begin()', 'delay()'], ans: 1, exp: 'analogRead(pin) bağlı sensörün analog değerini okur.' }
    ]
  },

  /* ===================== 7. SQL (7 Ders) ===================== */
  {
    id: 'sql',
    name: 'SQL',
    cat: 'Veri & Yapay Zekâ',
    icon: 'DB',
    color: '#5577a0',
    desc: 'Veritabanı tablolarından veri sorgula, filtrele, sırala, grupla ve toplu istatistik raporları üret.',
    mode: 'sql',
    lessons: [
      L({
        title: 'SELECT ve Sütun Seçimi',
        theory: 'SQL (Structured Query Language), ilişkisel veritabanlarında veri sorgulama ve yönetme dilidir. SELECT hangi sütunların getirileceğini, FROM ise hangi tablodan okunacağını belirler. Bu atölyede 6 kayıtlı ogrenciler tablosu (ad, sinif, notu, kulup) hazırdır.',
        points: [
          '`SELECT * FROM ogrenciler;` tablodaki tüm sütunları getirir.',
          'Yalnızca gerekli sütunları (`SELECT ad, notu ...`) seçmek gerçek sistemlerde performansı artırır.',
          'SQL anahtar kelimeleri büyük-küçük harfe duyarsızdır, ancak okunabilirlik için büyük yazılması gelenektir.'
        ],
        tip: 'Büyük tablolarda `SELECT *` yerine yalnızca ihtiyacın olan sütun adlarını yaz.',
        examples: [
          {
            label: 'Tüm Tabloyu Listele',
            desc: 'ogrenciler tablosundaki bütün kayıtları gör.',
            code: 'SELECT * FROM ogrenciler;',
            result: 'ad | sinif | notu | kulup\nEce | 10-A | 85 | Robotik\nMert | 10-B | 45 | Yazılım\nDeniz | 10-A | 95 | Yazılım\nAda | 10-B | 90 | Tasarım\nKerem | 10-A | 70 | Robotik\nZeynep | 10-B | 65 | Tasarım'
          },
          {
            label: 'Belirli Sütunları Seç',
            desc: 'Sadece öğrenci adı ve kulübünü getirir.',
            code: 'SELECT ad, kulup FROM ogrenciler;',
            result: 'ad | kulup\nEce | Robotik\nMert | Yazılım\nDeniz | Yazılım\nAda | Tasarım\nKerem | Robotik\nZeynep | Tasarım'
          }
        ],
        task: 'ogrenciler tablosundan yalnızca ad ve sinif sütunlarını getir.',
        starter: 'SELECT * FROM ogrenciler;',
        solution: 'SELECT ad, sinif FROM ogrenciler;',
        hint: 'SELECT ad, sinif FROM ogrenciler; yaz.',
        check: { output: 'ad | sinif\nEce | 10-A\nMert | 10-B\nDeniz | 10-A\nAda | 10-B\nKerem | 10-A\nZeynep | 10-B' }
      }),
      L({
        title: 'WHERE ile Filtreleme (AND / OR)',
        theory: 'WHERE ifadesi belirli koşulları sağlayan satırları filtreler. Sayısal karşılaştırmalar (=, !=, >, <, >=, <=) ve metin eşitlikleri (\'10-A\') kullanılabilir. Birden fazla koşulu AND (ikisi de doğru) veya OR (en az biri doğru) ile birleştirebilirsin.',
        points: [
          'Metin değerleri SQL’de tek tırnak içine yazılır: `WHERE sinif = \'10-A\'`.',
          '`AND` tüm koşulların aynı anda sağlanmasını ister.',
          '`BETWEEN 70 AND 90` iki sınır (dahil) arasındaki kayıtları getirir.'
        ],
        tip: '`AND` ve `OR` birlikte kullanıldığında önceliği netleştirmek için parantez kullan.',
        examples: [
          {
            label: 'Sayısal Koşul',
            desc: 'Notu 80 ve üzeri olan öğrencileri listeler.',
            code: 'SELECT ad, notu FROM ogrenciler WHERE notu >= 80;',
            result: 'ad | notu\nEce | 85\nDeniz | 95\nAda | 90'
          },
          {
            label: 'AND ile Çift Koşul',
            desc: '10-A sınıfında olup notu 80’den yüksek olanlar.',
            code: "SELECT ad, notu FROM ogrenciler WHERE sinif = '10-A' AND notu > 80;",
            result: 'ad | notu\nEce | 85\nDeniz | 95'
          }
        ],
        task: "10-B sınıfındaki ve notu 60 veya üzeri olan öğrencilerin adını (ad) getir.",
        starter: "SELECT ad FROM ogrenciler WHERE sinif = '10-B';",
        solution: "SELECT ad FROM ogrenciler WHERE sinif = '10-B' AND notu >= 60;",
        hint: "WHERE sinif = '10-B' AND notu >= 60 kullan.",
        check: { output: 'ad\nAda\nZeynep', pattern: ['\\bAND\\b'] }
      }),
      L({
        title: 'LIKE ve DISTINCT ile Arama',
        theory: 'DISTINCT bir sütundaki tekrarlayan değerleri teke düşürerek benzersiz listeyi getirir. LIKE ise metin içinde desen araması yapar: % sıfır veya daha fazla herhangi bir karakteri temsil eder.',
        points: [
          '`SELECT DISTINCT sinif FROM ogrenciler;` tablodaki farklı sınıfları birer kez gösterir.',
          '`WHERE ad LIKE \'A%\'` A harfi ile başlayan isimleri bulur.',
          '`WHERE ad LIKE \'%e%\'` içinde e harfi geçen tüm isimleri bulur.'
        ],
        tip: 'Bir kolonda hangi benzersiz kategorilerin olduğunu hızla keşfetmek için `SELECT DISTINCT` kullan.',
        examples: [
          {
            label: 'Benzersiz Kulüpler (DISTINCT)',
            desc: 'Tekrarsız kulüp listesi.',
            code: 'SELECT DISTINCT kulup FROM ogrenciler;',
            result: 'kulup\nRobotik\nYazılım\nTasarım'
          },
          {
            label: 'Desen Arama (LIKE)',
            desc: 'Adı D ile başlayan öğrencileri bulma.',
            code: "SELECT ad, notu FROM ogrenciler WHERE ad LIKE 'D%';",
            result: 'ad | notu\nDeniz | 95'
          }
        ],
        task: 'DISTINCT kullanarak ogrenciler tablosundaki benzersiz sınıfları (sinif) listele.',
        starter: 'SELECT sinif FROM ogrenciler;',
        solution: 'SELECT DISTINCT sinif FROM ogrenciler;',
        hint: 'SELECT DISTINCT sinif FROM ogrenciler; yaz.',
        check: { output: 'sinif\n10-A\n10-B', pattern: ['\\bDISTINCT\\b'] }
      }),
      L({
        title: 'ORDER BY ile Sıralama',
        theory: 'ORDER BY sorgu sonuçlarını bir sütuna göre küçükten büyüğe (ASC — varsayılan) veya büyükten küçüğe (DESC) sıralar. Metin sütunlarında alfabetik sıralama yapar.',
        points: [
          '`ORDER BY notu ASC` en düşükten en yükseğe sıralar.',
          '`ORDER BY notu DESC` en yüksekten en düşüğe sıralar.',
          'WHERE ile birlikte kullanıldığında `ORDER BY` her zaman `WHERE`’den sonra gelir.'
        ],
        tip: 'Sıralama yönü yazılmazsa SQL otomatik olarak artan (`ASC`) sıralama uygular.',
        examples: [
          {
            label: 'Yüksekten Düşüğe Not Sıralaması',
            desc: 'Başarı sırasına göre öğrenci listesi.',
            code: 'SELECT ad, notu FROM ogrenciler ORDER BY notu DESC;',
            result: 'ad | notu\nDeniz | 95\nAda | 90\nEce | 85\nKerem | 70\nZeynep | 65\nMert | 45'
          },
          {
            label: 'Filtreli Sıralama',
            desc: '10-A sınıfını notuna göre artan sıralama.',
            code: "SELECT ad, notu FROM ogrenciler WHERE sinif = '10-A' ORDER BY notu ASC;",
            result: 'ad | notu\nKerem | 70\nEce | 85\nDeniz | 95'
          }
        ],
        task: '10-B sınıfındaki öğrencilerin adını (ad) notuna göre yüksekten düşüğe (DESC) sırala.',
        starter: "SELECT ad FROM ogrenciler WHERE sinif = '10-B' ORDER BY notu ASC;",
        solution: "SELECT ad FROM ogrenciler WHERE sinif = '10-B' ORDER BY notu DESC;",
        hint: 'ASC yerine DESC kullan.',
        check: { output: 'ad\nAda\nZeynep\nMert', pattern: ['ORDER\\s+BY\\s+notu\\s+DESC'] }
      }),
      L({
        title: 'LIMIT ile En İyileri Seçme',
        theory: 'LIMIT sorgudan dönecek maksimum satır sayısını sınırlar. Özellikle ORDER BY ile birleştirildiğinde "en yüksek notlu 3 öğrenci", "son 5 sipariş" veya "en ucuz ürün" gibi raporları tek sorguda üretir.',
        points: [
          '`LIMIT` sorgunun en sonunda yer alır.',
          'Büyük veritabanlarında tüm tabloyu çekmek yerine `LIMIT` kullanmak hızı dramatik biçimde artırır.'
        ],
        tip: 'En yüksek kaydı bulmak için önce `ORDER BY ... DESC`, sonra `LIMIT N` yaz.',
        examples: [
          {
            label: 'Okul Birincisi',
            desc: 'En yüksek notlu tek öğrenciyi getirir.',
            code: 'SELECT ad, notu FROM ogrenciler ORDER BY notu DESC LIMIT 1;',
            result: 'ad | notu\nDeniz | 95'
          },
          {
            label: 'İlk 3 Derece',
            desc: 'En yüksek notlu ilk 3 öğrenci.',
            code: 'SELECT ad, notu FROM ogrenciler ORDER BY notu DESC LIMIT 3;',
            result: 'ad | notu\nDeniz | 95\nAda | 90\nEce | 85'
          }
        ],
        task: 'En yüksek notlu ilk 2 öğrencinin adını (ad) getir.',
        starter: 'SELECT ad FROM ogrenciler ORDER BY notu DESC LIMIT 1;',
        solution: 'SELECT ad FROM ogrenciler ORDER BY notu DESC LIMIT 2;',
        hint: 'LIMIT 2 kullan.',
        check: { output: 'ad\nDeniz\nAda', pattern: ['\\bLIMIT\\s+2\\b'] }
      }),
      L({
        title: 'Toplama Fonksiyonları (COUNT, AVG, SUM, MIN, MAX)',
        theory: 'Toplama (aggregate) fonksiyonları birden fazla satırı özetleyerek tek bir istatistik değeri üretir. COUNT(*) toplam kayıt sayısını, AVG() ortalamayı, SUM() toplamı, MIN() en küçük ve MAX() en büyük değeri hesaplar.',
        points: [
          '`COUNT(*)` satır sayısını verir; `WHERE` ile birleştirilerek koşullu sayım yapılabilir.',
          '`AVG(notu)` tüm öğrencilerin not ortalamasını döndürür.',
          '`MAX(notu)` en yüksek notu, `MIN(notu)` en düşük notu bulur.'
        ],
        tip: 'Rapor panolarındaki özet kartların (toplam üye, ortalama puan) tamamı bu fonksiyonlarla hesaplanır.',
        examples: [
          {
            label: 'Kayıt Sayısı ve Ortalama',
            desc: 'Tablodaki tüm öğrencilerin not ortalaması.',
            code: 'SELECT AVG(notu) FROM ogrenciler;',
            result: 'AVG(notu)\n75'
          },
          {
            label: 'En Yüksek Not (MAX)',
            desc: 'Tablodaki maksimum not değeri.',
            code: 'SELECT MAX(notu) FROM ogrenciler;',
            result: 'MAX(notu)\n95'
          }
        ],
        task: 'Notu 70 veya üzeri olan öğrencilerin sayısını (COUNT(*)) sorgula (4).',
        starter: 'SELECT COUNT(*) FROM ogrenciler;',
        solution: 'SELECT COUNT(*) FROM ogrenciler WHERE notu >= 70;',
        hint: 'WHERE notu >= 70 koşulunu ekle.',
        check: { output: 'COUNT(*)\n4', pattern: ['COUNT\\(\\*\\)', 'WHERE'] }
      }),
      L({
        title: 'GROUP BY ile Sınıf ve Kulüp Analizi',
        theory: 'GROUP BY aynı değere sahip satırları gruplar ve her grup için ayrı ayrı COUNT, AVG, SUM veya MAX hesaplaması yapar. Örneğin her sınıfın kendi ortalamasını veya her kulüpte kaç öğrenci olduğunu tek sorguda görebilirsin.',
        points: [
          'SELECT içinde seçilen normal sütun (ör. `sinif`), `GROUP BY sinif` içinde de yer almalıdır.',
          'İş analitiği ve sınıf bazlı karneler `GROUP BY` ile oluşturulur.'
        ],
        tip: 'Sorgu sırasını unutma: `SELECT` → `FROM` → `WHERE` → `GROUP BY` → `ORDER BY` → `LIMIT`.',
        examples: [
          {
            label: 'Sınıf Bazlı Not Ortalaması',
            desc: '10-A ve 10-B sınıflarının ayrı ayrı ortalaması.',
            code: 'SELECT sinif, AVG(notu) FROM ogrenciler GROUP BY sinif;',
            result: 'sinif | AVG(notu)\n10-A | 83.33\n10-B | 66.67'
          },
          {
            label: 'Kulüp Bazlı Öğrenci Sayısı',
            desc: 'Her kulüpteki öğrenci adedini sayar.',
            code: 'SELECT kulup, COUNT(*) FROM ogrenciler GROUP BY kulup;',
            result: 'kulup | COUNT(*)\nRobotik | 2\nYazılım | 2\nTasarım | 2'
          }
        ],
        task: 'GROUP BY sinif kullanarak her sınıftaki en yüksek notu (SELECT sinif, MAX(notu) ...) getir.',
        starter: 'SELECT sinif, AVG(notu) FROM ogrenciler GROUP BY sinif;',
        solution: 'SELECT sinif, MAX(notu) FROM ogrenciler GROUP BY sinif;',
        hint: 'AVG(notu) yerine MAX(notu) yaz.',
        check: { output: 'sinif | MAX(notu)\n10-A | 95\n10-B | 90', pattern: ['GROUP\\s+BY\\s+sinif', 'MAX\\(notu\\)'] }
      })
    ],
    quiz: [
      { q: 'Tablodaki satırları belirli bir koşula göre filtreleyen SQL ifadesi hangisidir?', opts: ['ORDER BY', 'WHERE', 'GROUP BY', 'LIMIT'], ans: 1, exp: 'WHERE ifadesi yalnızca koşulu sağlayan kayıtları getirir.' },
      { q: 'Bir sütundaki tekrarlayan kayıtları gizleyip benzersiz değerleri getiren anahtar kelime hangisidir?', opts: ['UNIQUE', 'DISTINCT', 'SINGLE', 'FILTER'], ans: 1, exp: 'SELECT DISTINCT sütun_adi tekrarları kaldırır.' },
      { q: 'Sayısal bir sütunun ortalamasını hesaplayan SQL fonksiyonu hangisidir?', opts: ['MEAN()', 'SUM()', 'AVG()', 'COUNT()'], ans: 2, exp: 'AVG() (Average) sütundaki değerlerin aritmetik ortalamasını hesaplar.' },
      { q: 'En yüksek değerden en düşüğe sıralama yapmak için hangi yön yazılır?', opts: ['ASC', 'UP', 'DESC', 'TOP'], ans: 2, exp: 'DESC (Descending) azalan sıralama yapar.' },
      { q: 'Her sınıfın kendi öğrenci sayısını ayrı ayrı bulmak için hangi ifade kullanılır?', opts: ['GROUP BY', 'JOIN', 'BETWEEN', 'LIKE'], ans: 0, exp: 'GROUP BY satırları ortak değerlere göre gruplayarak toplama fonksiyonlarını her grup için çalıştırır.' }
    ]
  },

  /* ===================== 8. YAPAY ZEKÂ (6 Ders) ===================== */
  {
    id: 'ai',
    name: 'Yapay Zekâ',
    cat: 'Veri & Yapay Zekâ',
    icon: 'AI',
    color: '#7561b9',
    desc: 'Kural tabanlı karar sistemleri, veri istatistikleri, hata ölçümü, regresyon, KNN ve metin analizi mantığını kodla keşfet.',
    mode: 'js',
    lessons: [
      L({
        title: 'Kural Tabanlı Karar Sistemleri',
        theory: 'Yapay zekânın ilk kuşağı uzmanların elle yazdığı "eğer... ise..." (if-else) kurallarına dayanan karar sistemleriydi. Bu yaklaşım makine öğrenmesi gibi veriden otomatik öğrenmez; ancak akıllı termostatlar, uyarı sistemleri ve temel sınıflandırma mantığını anlamak için harika bir başlangıçtır.',
        points: [
          'Kural tabanlı sistemler öngörülebilirdir ve az veriyle hemen çalışabilir.',
          'Ancak yeni ve karmaşık durumlarda (ör. görüntü tanıma) kuralları elle yazmak imkânsızlaşır; işte orada makine öğrenmesi devreye girer.',
          'Karar eşiklerini (threshold) doğru seçmek sistem başarısını doğrudan belirler.'
        ],
        tip: 'Her problem derin öğrenme gerektirmez; basit ve net kurallarla çözülebilen işlerde kural tabanlı sistemler daha hızlı ve açıklanabilirdir.',
        examples: [
          {
            label: 'Sıcaklık Sınıflandırıcı',
            desc: 'Sıcaklık değerine göre hava durumu etiketi üretir.',
            code: 'const sicaklik = 30;\nconst etiket = sicaklik >= 25 ? "Sıcak" : sicaklik >= 15 ? "Ilık" : "Soğuk";\nconsole.log(etiket);',
            result: 'Sıcak'
          },
          {
            label: 'Akıllı Sulama Kararı',
            desc: 'Toprak nemi %35’in altındaysa sulamayı tetikler.',
            code: 'const nem = 28;\nconsole.log(nem < 35 ? "Sulama AÇIK" : "Sulama KAPALI");',
            result: 'Sulama AÇIK'
          }
        ],
        task: 'sicaklik = 18 için 25 ve üzeri "Sıcak", 15 ve üzeri "Ilık", aksi halde "Soğuk" yazdır ("Ilık").',
        starter: 'const sicaklik = 30;\nconst etiket = sicaklik >= 25 ? "Sıcak" : sicaklik >= 15 ? "Ilık" : "Soğuk";\nconsole.log(etiket);',
        solution: 'const sicaklik = 18;\nconst etiket = sicaklik >= 25 ? "Sıcak" : sicaklik >= 15 ? "Ilık" : "Soğuk";\nconsole.log(etiket);',
        hint: 'sicaklik değerini 18 yap.',
        check: { output: 'Ilık' }
      }),
      L({
        title: 'Veri Kümeleri ve Temel İstatistik',
        theory: 'Makine öğrenmesi modellerinin yakıtı veridir. Bir veri kümesini eğitmeden önce ortalama (mean), en küçük/en büyük değer ve aralık gibi özet istatistikleri incelemek aykırı değerleri (outlier) ve veri dağılımını anlamamızı sağlar.',
        points: [
          'Ortalama = toplam / eleman sayısı.',
          'Veri kümesindeki aşırı uç değerler (ör. 10, 20, 30, 1000) ortalamayı saptırabilir.',
          'Normalizasyon, farklı ölçekteki özellikleri `0`–`1` aralığına çekerek modellerin dengeli öğrenmesini sağlar.'
        ],
        tip: 'Çöp veri girerse çöp tahmin çıkar ("Garbage In, Garbage Out"): veri temizliği model seçimi kadar önemlidir.',
        examples: [
          {
            label: 'Ortalama ve Aralık',
            desc: 'Veri kümesinin ortalamasını ve en büyük-en küçük farkını hesaplar.',
            code: 'const veri = [10, 20, 30, 40];\nconst ort = veri.reduce((a, b) => a + b, 0) / veri.length;\nconst aralik = Math.max(...veri) - Math.min(...veri);\nconsole.log("Ortalama:", ort, "Aralık:", aralik);',
            result: 'Ortalama: 25 Aralık: 30'
          },
          {
            label: '0–1 Normalizasyon',
            desc: 'Bir değeri minimum ve maksimuma göre 0–1 arasına ölçekler.',
            code: 'const x = 75, min = 50, max = 100;\nconst norm = (x - min) / (max - min);\nconsole.log("Normalize:", norm);',
            result: 'Normalize: 0.5'
          }
        ],
        task: '[60, 80, 100] veri kümesinin ortalamasını hesaplayıp ekrana yazdır (80).',
        starter: 'const veri = [10, 20, 30];\nconst ort = veri.reduce((a, b) => a + b, 0) / veri.length;\nconsole.log(ort);',
        solution: 'const veri = [60, 80, 100];\nconst ort = veri.reduce((a, b) => a + b, 0) / veri.length;\nconsole.log(ort);',
        hint: 'veri dizisini [60, 80, 100] yap.',
        check: { output: '80' }
      }),
      L({
        title: 'Tahmin Hatası ve MAE',
        theory: 'Bir yapay zekâ modelinin ne kadar iyi çalıştığını ölçmek için tahminleriyle gerçek değerler arasındaki farka bakarız. Mutlak hata |gerçek - tahmin| ile bulunur. Tüm örneklerin mutlak hatalarının ortalamasına MAE (Mean Absolute Error — Ortalama Mutlak Hata) denir; MAE sıfıra ne kadar yakınsa model o kadar başarılıdır.',
        points: [
          '`Math.abs(gercek - tahmin)` eksi ve artı hataların birbirini götürmesini engeller.',
          'MAE küçükse tahminler gerçeğe yakındır.',
          'Eğitim verisi dışında ayrı bir test verisiyle hata ölçmek ezberlemeyi (overfitting) yakalar.'
        ],
        tip: 'Sadece eğitim verisinde hatası 0 olan model yeni verilerde başarısız olabilir; buna aşırı öğrenme (overfitting) denir.',
        examples: [
          {
            label: 'Tek Örnek Mutlak Hata',
            desc: 'Gerçek ve tahmin arasındaki işaretsiz fark.',
            code: 'const gercek = 20, tahmin = 23;\nconsole.log("Mutlak Hata:", Math.abs(gercek - tahmin));',
            result: 'Mutlak Hata: 3'
          },
          {
            label: 'MAE (Ortalama Mutlak Hata)',
            desc: 'Üç tahminin ortalama mutlak hatasını hesaplar.',
            code: 'const gercekler = [10, 20, 30];\nconst tahminler = [12, 18, 32];\nconst hatalar = gercekler.map((g, i) => Math.abs(g - tahminler[i]));\nconst mae = hatalar.reduce((a, b) => a + b, 0) / hatalar.length;\nconsole.log("MAE:", mae);',
            result: 'MAE: 2'
          }
        ],
        task: 'gercek = 50 ve tahmin = 43 için Math.abs() kullanarak mutlak hatayı hesaplayıp yazdır (7).',
        starter: 'const gercek = 20;\nconst tahmin = 23;\nconsole.log(Math.abs(gercek - tahmin));',
        solution: 'const gercek = 50;\nconst tahmin = 43;\nconsole.log(Math.abs(gercek - tahmin));',
        hint: 'gercek = 50 ve tahmin = 43 yap.',
        check: { output: '7', pattern: ['Math\\.abs\\('] }
      }),
      L({
        title: 'Doğrusal Regresyon Mantığı (y = ax + b)',
        theory: 'Doğrusal regresyon, sayısal bir girdi (x) ile hedef sonuç (y) arasındaki ilişkiyi bir doğru denklemiyle (y = a * x + b) modeller. Burada a ağırlık (eğim), b ise sapma (bias) değeridir. Örneğin çalışma saatine göre sınav puanı veya ev metrekaresine göre fiyat tahmini bu mantıkla yapılır.',
        points: [
          '`a` (weight/ağırlık): girdideki 1 birim artışın sonucu ne kadar değiştirdiğini gösterir.',
          '`b` (bias/sapma): girdi `0` iken başlangıç değeridir.',
          'Model eğitimi, hata değerini en küçük yapan `a` ve `b` sayılarını bulma sürecidir.'
        ],
        tip: 'Yapay sinir ağlarındaki her bir nöron da temelde ağırlık × girdi + bias hesabının gelişmiş halidir.',
        examples: [
          {
            label: 'Çalışma Saati → Puan Tahmini',
            desc: 'Her saat çalışma +10 puan, taban puan 40 varsayımıyla tahmin.',
            code: 'const tahminEt = saat => 10 * saat + 40;\nconsole.log("3 saat:", tahminEt(3));\nconsole.log("5 saat:", tahminEt(5));',
            result: '3 saat: 70\n5 saat: 90'
          },
          {
            label: 'Metrekare → Kira Tahmini',
            desc: 'Basit doğrusal denklemle fiyat kestirimi.',
            code: 'const a = 250, b = 3000;\nconst m2 = 80;\nconsole.log("Tahmini kira:", a * m2 + b, "TL");',
            result: 'Tahmini kira: 23000 TL'
          }
        ],
        task: 'y = 12 * x + 20 doğrusal modeli için x = 5 olduğunda tahmini sonucu hesaplayıp yazdır (80).',
        starter: 'const a = 12, b = 20;\nconst x = 3;\nconsole.log(a * x + b);',
        solution: 'const a = 12, b = 20;\nconst x = 5;\nconsole.log(a * x + b);',
        hint: 'x değerini 5 yap.',
        check: { output: '80' }
      }),
      L({
        title: 'En Yakın Komşu (KNN) Sınıflandırma',
        theory: 'KNN (K-Nearest Neighbors), yeni bir veriyi eğitim kümesindeki bilinen örneklere olan uzaklığına bakarak sınıflandırır. Yeni veri noktasına en yakın örneğin (veya en yakın K örneğin çoğunluğunun) sınıfı tahmin olarak atanır.',
        points: [
          'Tek boyutta uzaklık `Math.abs(x1 - x2)`, iki boyutta Öklid uzaklığı ile ölçülür.',
          'Eğitim aşaması gerektirmez; yeni örnek geldiğinde mevcut verilere uzaklığı hesaplar.',
          'Küçük ve temiz veri kümelerinde anlaşılması en kolay sınıflandırma algoritmasıdır.'
        ],
        tip: 'KNN mesafe tabanlı olduğu için tüm özelliklerin benzer ölçekte (normalize edilmiş) olması çok önemlidir.',
        examples: [
          {
            label: '1-NN Meyve Ağırlık Sınıflandırıcı',
            desc: 'Yeni meyvenin ağırlığına en yakın örneğin etiketini bulur.',
            code: 'const ornekler = [{ gr: 150, ad: "Elma" }, { gr: 900, ad: "Kavun" }];\nconst yeni = 180;\nconst enYakin = ornekler.sort((a, b) => Math.abs(a.gr - yeni) - Math.abs(b.gr - yeni))[0];\nconsole.log("Tahmin:", enYakin.ad);',
            result: 'Tahmin: Elma'
          },
          {
            label: 'İki Boyutlu Uzaklık',
            desc: 'Öklid mesafesiyle iki nokta arası uzaklık.',
            code: 'const uzaklik = (x1, y1, x2, y2) => Math.hypot(x2 - x1, y2 - y1);\nconsole.log("Uzaklık:", uzaklik(0, 0, 3, 4));',
            result: 'Uzaklık: 5'
          }
        ],
        task: 'Örnek meyveler [{ gr: 150, ad: "Elma" }, { gr: 900, ad: "Kavun" }] iken yeni = 820 gramlık meyveyi en yakın komşuya göre sınıflandır ("Kavun").',
        starter: 'const ornekler = [{ gr: 150, ad: "Elma" }, { gr: 900, ad: "Kavun" }];\nconst yeni = 180;\nconst enYakin = ornekler.sort((a, b) => Math.abs(a.gr - yeni) - Math.abs(b.gr - yeni))[0];\nconsole.log(enYakin.ad);',
        solution: 'const ornekler = [{ gr: 150, ad: "Elma" }, { gr: 900, ad: "Kavun" }];\nconst yeni = 820;\nconst enYakin = ornekler.sort((a, b) => Math.abs(a.gr - yeni) - Math.abs(b.gr - yeni))[0];\nconsole.log(enYakin.ad);',
        hint: 'yeni değerini 820 yap.',
        check: { output: 'Kavun' }
      }),
      L({
        title: 'Metin ve Duygu Analizi Mantığı',
        theory: 'Doğal Dil İşleme (NLP) sistemleri insan dilindeki metinleri sınıflandırır (ör. müşteri yorumu olumlu mu olumsuz mu, e-posta spam mı değil mi). En basit yaklaşım metni küçük harfe çevirip kelimelere (token) ayırmak ve olumlu/olumsuz sözlük puanlarını toplamaktır.',
        points: [
          '`metin.toLowerCase().split(" ")` metni normalize edip kelimelere (token) böler.',
          'Her olumlu kelime `+1`, her olumsuz kelime `-1` puan vererek toplam duygu skoru bulunur.',
          'Modern büyük dil modelleri (LLM) kelimelerin tekil varlığına değil, tüm cümle bağlamına bakar.'
        ],
        tip: 'Metin işlemede önce büyük/küçük harf ve noktalama temizliği (preprocessing) yapmak doğruluğu belirgin şekilde artırır.',
        examples: [
          {
            label: 'Basit Yorum Puanlayıcı',
            desc: 'Olumlu ve olumsuz kelimeleri sayarak duygu etiketi üretir.',
            code: 'const olumlu = ["harika", "güzel", "hızlı", "sevdim"];\nconst olumsuz = ["kötü", "yavaş", "bozuk"];\nconst kelimeler = "Bu site harika ve hızlı".toLowerCase().split(" ");\nlet skor = 0;\nfor (const k of kelimeler) {\n  if (olumlu.includes(k)) skor++;\n  if (olumsuz.includes(k)) skor--;\n}\nconsole.log(skor > 0 ? "Olumlu" : skor < 0 ? "Olumsuz" : "Nötr");',
            result: 'Olumlu'
          },
          {
            label: 'Kelime Sayacı (Tokenization)',
            desc: 'Cümledeki toplam kelime sayısını bulma.',
            code: 'const cumle = "LittleCode ile yapay zeka temelleri";\nconst tokenlar = cumle.split(" ");\nconsole.log("Kelime sayısı:", tokenlar.length);',
            result: 'Kelime sayısı: 5'
          }
        ],
        task: 'Verilen yorum puanlayıcıda metni "Uygulama yavaş ve kötü" olarak değiştirip "Olumsuz" çıktısını üret.',
        starter: 'const olumlu = ["harika", "güzel", "hızlı"];\nconst olumsuz = ["kötü", "yavaş", "bozuk"];\nconst metin = "Site harika ve hızlı";\nlet skor = 0;\nfor (const k of metin.toLowerCase().split(" ")) {\n  if (olumlu.includes(k)) skor++;\n  if (olumsuz.includes(k)) skor--;\n}\nconsole.log(skor > 0 ? "Olumlu" : skor < 0 ? "Olumsuz" : "Nötr");',
        solution: 'const olumlu = ["harika", "güzel", "hızlı"];\nconst olumsuz = ["kötü", "yavaş", "bozuk"];\nconst metin = "Uygulama yavaş ve kötü";\nlet skor = 0;\nfor (const k of metin.toLowerCase().split(" ")) {\n  if (olumlu.includes(k)) skor++;\n  if (olumsuz.includes(k)) skor--;\n}\nconsole.log(skor > 0 ? "Olumlu" : skor < 0 ? "Olumsuz" : "Nötr");',
        hint: 'metin değişkenini "Uygulama yavaş ve kötü" yap.',
        check: { output: 'Olumsuz' }
      })
    ],
    quiz: [
      { q: 'Bir tahminin gerçek değerden işaretsiz sapmasını (mutlak hatayı) hesaplayan yöntem hangisidir?', opts: ['Math.abs()', 'Math.floor()', 'console.log()', 'JSON.parse()'], ans: 0, exp: 'Math.abs(gercek - tahmin) negatif/pozitif işaretten bağımsız hata miktarını verir.' },
      { q: 'Doğrusal regresyon denklemindeki (y = ax + b) b değeri neyi ifade eder?', opts: ['Veri sayısı', 'Sapma / başlangıç değeri (bias)', 'Hata oranı', 'Döngü adımı'], ans: 1, exp: 'b (bias) girdi x = 0 iken modelin başlangıç değeridir.' },
      { q: 'KNN (En Yakın Komşu) algoritması yeni bir örneği neye bakarak sınıflandırır?', opts: ['Alfabetik sıraya', 'Bilinen örneklere olan uzaklığına', 'Rastgele seçime', 'Dosya boyutuna'], ans: 1, exp: 'KNN, yeni veri noktasına en yakın K örneğin etiketine göre karar verir.' },
      { q: 'Bir modelin eğitim verisini ezberleyip yeni verilerde başarısız olması ne olarak adlandırılır?', opts: ['Normalizasyon', 'Tokenization', 'Aşırı öğrenme (Overfitting)', 'Derleme'], ans: 2, exp: 'Overfitting (aşırı öğrenme) modelin genelleme yapamayıp eğitim verisini ezberlemesidir.' },
      { q: 'Metin işlemede bir cümleyi kelimelere/parçalara ayırma işlemine ne denir?', opts: ['Tokenization', 'Extrude', 'Rendering', 'Encryption'], ans: 0, exp: 'Tokenization metni kelimeler veya alt-kelime birimlerine (token) bölme işlemidir.' }
    ]
  }
];
