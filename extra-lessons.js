// LittleCode (littlecode.com.tr) — Yazılım, Mobil ve 3B Tasarım Müfredatı (9 Alan, 50 Ders, 100+ Örnek, 36 Test Sorusu)
const M = (cfg) => modules.push(cfg);

/* ===================== 9. C# FORMLAR (6 Ders) ===================== */
M({
  id: 'csharp',
  name: 'C# Formlar',
  cat: 'Programlama Dilleri',
  icon: 'C#',
  color: '#6e52a8',
  desc: 'Windows Forms denetimlerini (Label, Button, TextBox, CheckBox) ve olay güdümlü masaüstü arayüz mantığını öğren.',
  mode: 'forms',
  lessons: [
    L({
      title: 'Form, Label ve Button Temelleri',
      theory: 'Windows Forms (WinForms), C# ile Windows masaüstü uygulamaları geliştirmeyi sağlayan görsel bileşen kütüphanesidir. Label ekranda sabit veya dinamik metin gösterir, Button kullanıcının tıklayabileceği eylem düğmesidir. Her iki denetimin görünen metni Text özelliğiyle değiştirilir.',
      points: [
        '`label1.Text = "..."` etiketin görünen metnini günceller.',
        '`button1.Text = "..."` düğme üzerindeki yazıyı değiştirir.',
        'C# komutları noktalı virgül (`;`) ile biter ve büyük-küçük harf duyarlıdır (`Text` doğru, `text` hatalıdır).'
      ],
      tip: 'Gerçek projelerde denetimlere `btnKaydet`, `lblDurum`, `txtAd` gibi anlamlı adlar (Name) vermek kodunu çok okunaklı kılar.',
      examples: [
        {
          label: 'Hoş Geldin Formu',
          desc: 'Etiket ve düğme metinlerini ayarlama.',
          code: 'label1.Text = "LittleCode Masaüstü";\nbutton1.Text = "Başla";',
          result: 'LittleCode Masaüstü • Başla'
        },
        {
          label: 'Onay Penceresi',
          desc: 'Kullanıcıya soru soran basit pencere.',
          code: 'label1.Text = "Değişiklikler kaydedilsin mi?";\nbutton1.Text = "Kaydet";',
          result: 'Değişiklikler kaydedilsin mi? • Kaydet'
        }
      ],
      task: 'Etiket metnini "LittleCode", düğme metnini "Devam" yap.',
      starter: 'label1.Text = "Merhaba";\nbutton1.Text = "Başla";',
      solution: 'label1.Text = "LittleCode";\nbutton1.Text = "Devam";',
      hint: 'label1.Text = "LittleCode"; ve button1.Text = "Devam"; yaz.',
      check: { output: 'LittleCode\nDevam' }
    }),
    L({
      title: 'Click Olayı (Event-Driven)',
      theory: 'Masaüstü uygulamaları olay güdümlü (event-driven) çalışır: program sırayla çalışıp kapanmak yerine kullanıcının tıklama, yazma veya pencere kapatma gibi olaylarını bekler. button1.Click += (s, e) => { ... }; ifadesi düğmeye tıklandığında çalışacak kodu bağlar.',
      points: [
        '`+=` operatörü bir olaya yeni bir dinleyici (event handler) ekler.',
        'Önizlemedeki düğmeye tıklayarak yazdığın Click olayını canlı olarak test edebilirsin.',
        'Olay bloğunda birden fazla denetimin metni aynı anda güncellenebilir.'
      ],
      tip: 'Olay işleyiciler kısa ve hızlı çalışmalıdır; uzun süren işler arayüzü dondurmamak için asenkron (`async/await`) yapılır.',
      examples: [
        {
          label: 'Tıklayınca Mesaj Göster',
          desc: 'Önizlemedeki düğmeye tıkla ve etiketin değişimini gör.',
          code: 'label1.Text = "Hazır";\nbutton1.Text = "Göster";\nbutton1.Click += (s,e) => { label1.Text = "Merhaba LittleCode!"; };',
          result: 'Tıklayınca: Merhaba LittleCode!'
        },
        {
          label: 'Durum Güncelleme',
          desc: 'İşlem başlatıldığında durumu tamamlandı yapma.',
          code: 'label1.Text = "Bekleniyor...";\nbutton1.Text = "Onayla";\nbutton1.Click += (s,e) => { label1.Text = "Kayıt onaylandı"; };',
          result: 'Tıklayınca: Kayıt onaylandı'
        }
      ],
      task: 'Düğmeye tıklandığında label1.Text değerini "Başarılı" yapan Click olayını yaz.',
      starter: 'button1.Text = "Göster";\nbutton1.Click += (s,e) => { label1.Text = "Merhaba!"; };',
      solution: 'button1.Text = "Göster";\nbutton1.Click += (s,e) => { label1.Text = "Başarılı"; };',
      hint: 'Olay bloğundaki label1.Text değerini "Başarılı" yap.',
      check: { output: 'Başarılı' }
    }),
    L({
      title: 'TextBox ile Kullanıcıdan Veri Alma',
      theory: 'TextBox denetimi kullanıcının klavyeden metin girmesini sağlar. Kullanıcının yazdığı değer textBox1.Text özelliğiyle okunur ve + operatörüyle diğer metinlerle birleştirilerek Label üzerinde gösterilebilir.',
      points: [
        '`textBox1.Text` her zaman `string` (metin) türünde veri döndürür.',
        'Metin birleştirirken arada boşluk bırakmayı unutma: `"Selam " + textBox1.Text`.',
        'Önizlemedeki metin kutusuna kendi adını yazıp düğmeye tıklayarak sonucu anında görebilirsin.'
      ],
      tip: 'Gerçek uygulamalarda boş girişleri yakalamak için `string.IsNullOrWhiteSpace(textBox1.Text)` kontrolü yapılır.',
      examples: [
        {
          label: 'Kişisel Karşılama',
          desc: 'Metin kutusuna yazılan ismi selamlar.',
          code: 'button1.Text = "Selamla";\nbutton1.Click += (s,e) => { label1.Text = "Merhaba " + textBox1.Text; };',
          result: 'Merhaba Ada'
        },
        {
          label: 'Hoş Geldin Mesajı',
          desc: 'İsmin sonuna ek metin yerleştirme.',
          code: 'button1.Text = "Göster";\nbutton1.Click += (s,e) => { label1.Text = "Hoş geldin " + textBox1.Text; };',
          result: 'Hoş geldin Ada'
        }
      ],
      task: 'Düğmeye tıklandığında girilen ismi "Selam " ön ekiyle label1 üzerinde göster ("Selam Ada").',
      starter: 'button1.Text = "Göster";\nbutton1.Click += (s,e) => { label1.Text = "Merhaba " + textBox1.Text; };',
      solution: 'button1.Text = "Göster";\nbutton1.Click += (s,e) => { label1.Text = "Selam " + textBox1.Text; };',
      hint: '"Merhaba " yerine "Selam " yaz.',
      check: { output: 'Selam Ada' }
    }),
    L({
      title: 'CheckBox ve Onay Kontrolü',
      theory: 'CheckBox kullanıcının bir seçeneği işaretleyip kaldırmasını (evet/hayır) sağlar. İşaretli olup olmadığı checkBox1.Checked özelliğiyle (true veya false) denetlenir; buna göre koşullu sonuç üretilir.',
      points: [
        '`checkBox1.Text` onay kutusunun yanındaki açıklamayı belirler.',
        '`checkBox1.Checked` işaretleme durumunu mantıksal (`bool`) olarak tutar.',
        'Kullanım şartları onayı, koyu tema veya "Beni hatırla" seçenekleri CheckBox ile yapılır.'
      ],
      tip: 'Birden fazla seçenekten yalnızca biri seçilecekse CheckBox yerine `RadioButton` kullanılır.',
      examples: [
        {
          label: 'Şartlar Onayı',
          desc: 'Önizlemedeki kutuyu işaretleyip düğmeye tıkla.',
          code: 'checkBox1.Text = "Kuralları kabul ediyorum";\nbutton1.Text = "Kontrol Et";\nbutton1.Click += (s,e) => { label1.Text = checkBox1.Checked ? "Onaylandı" : "Lütfen onaylayın"; };',
          result: 'Onaylandı / Lütfen onaylayın'
        },
        {
          label: 'Bildirim Tercihi',
          desc: 'Seçime göre bildirim durumunu gösterme.',
          code: 'checkBox1.Text = "E-posta bildirimi";\nbutton1.Text = "Kaydet";\nbutton1.Click += (s,e) => { label1.Text = checkBox1.Checked ? "Bildirim Açık" : "Bildirim Kapalı"; };',
          result: 'Bildirim Açık / Bildirim Kapalı'
        }
      ],
      task: 'checkBox1.Text değerini "LittleCode bülteni" yap; tıklanınca işaretliyse "Abone Olundu", değilse "Seçilmedi" göster.',
      starter: 'checkBox1.Text = "Onay";\nbutton1.Text = "Kaydet";\nbutton1.Click += (s,e) => { label1.Text = checkBox1.Checked ? "Evet" : "Hayır"; };',
      solution: 'checkBox1.Text = "LittleCode bülteni";\nbutton1.Text = "Kaydet";\nbutton1.Click += (s,e) => { label1.Text = checkBox1.Checked ? "Abone Olundu" : "Seçilmedi"; };',
      hint: 'checkBox1.Text ve üçlü operatördeki metinleri güncelle.',
      check: { output: 'Abone Olundu', pattern: ['LittleCode bülteni', 'checkBox1\\.Checked'] }
    }),
    L({
      title: 'Sayısal Hesaplama (int.Parse)',
      theory: 'TextBox içindeki veriler metin (string) olduğu için matematik işlemi yapmadan önce int.Parse(textBox1.Text) veya Convert.ToInt32() ile tam sayıya çevrilir. Hesaplanan sonuç tekrar metne (.ToString()) çevrilerek Label’da gösterilir.',
      points: [
        '`int.Parse("12") + int.Parse("8")` sonucu `20` olur; dönüştürülmezse `"12" + "8"` sonucu `"128"` olur!',
        'İki giriş kutusundan (`textBox1` ve `textBox2`) sayı alıp toplama veya çarpma yapılabilir.',
        'Gerçek projelerde hatalı harf girişine karşı `int.TryParse()` daha güvenlidir.'
      ],
      tip: 'İki metni `+` ile toplarsan yan yana yapışır; toplama yapmadan önce mutlaka sayısal dönüşüm yap.',
      examples: [
        {
          label: 'İki Sayıyı Toplama',
          desc: 'Kutulardaki sayıları değiştirip Topla düğmesine bas.',
          code: 'button1.Text = "Topla";\nbutton1.Click += (s,e) => { label1.Text = "Toplam: " + (int.Parse(textBox1.Text) + int.Parse(textBox2.Text)); };',
          result: 'Toplam: 30 (varsayılan 12 + 18)'
        },
        {
          label: 'İki Sayıyı Çarpma',
          desc: 'Alan hesabı için çarpım formu.',
          code: 'button1.Text = "Çarp";\nbutton1.Click += (s,e) => { label1.Text = "Sonuç: " + (int.Parse(textBox1.Text) * int.Parse(textBox2.Text)); };',
          result: 'Sonuç: 216 (12 × 18)'
        }
      ],
      task: 'textBox1 ve textBox2 değerlerini int.Parse ile toplayıp "Sonuç: " ön ekiyle label1.Text üzerinde göster (varsayılan 12 + 18 → "Sonuç: 30").',
      starter: 'button1.Text = "Hesapla";\nbutton1.Click += (s,e) => { label1.Text = "Sonuç: " + (int.Parse(textBox1.Text) * int.Parse(textBox2.Text)); };',
      solution: 'button1.Text = "Hesapla";\nbutton1.Click += (s,e) => { label1.Text = "Sonuç: " + (int.Parse(textBox1.Text) + int.Parse(textBox2.Text)); };',
      hint: '* yerine + operatörünü kullan.',
      check: { output: 'Sonuç: 30', pattern: ['int\\.Parse'] }
    }),
    L({
      title: 'Mini Proje: Kullanıcı Karşılama Paneli',
      theory: 'Bu projede başlangıç etiketi, kullanıcı giriş kutusu ve olay işleyiciyi birleştirerek eksiksiz bir LittleCode masaüstü karşılama ekranı kuruyoruz.',
      points: [
        'Form yüklendiğinde kullanıcıya ne yapacağını anlatan açık bir `label1.Text` göster.',
        'Düğme metni yapılacak eylemi net ifade etsin (`"Giriş Yap"`).',
        'Tıklama olayında kullanıcı adıyla kişiselleştirilmiş geri bildirim üret.'
      ],
      tip: 'İyi masaüstü arayüzlerinde kullanıcı her tıklamada net bir görsel geri bildirim görür.',
      examples: [
        {
          label: 'LittleCode Giriş Penceresi',
          desc: 'Kullanıcı adını alıp hoş geldin mesajı gösteren tam form.',
          code: 'label1.Text = "Adınızı girin";\nbutton1.Text = "Giriş Yap";\nbutton1.Click += (s,e) => { label1.Text = "LittleCode\'a hoş geldin, " + textBox1.Text; };',
          result: "LittleCode'a hoş geldin, Ada"
        }
      ],
      task: 'button1.Text = "Giriş Yap" olsun ve tıklanınca "Hoş geldin " + textBox1.Text metnini label1 üzerinde göster ("Hoş geldin Ada").',
      starter: 'label1.Text = "Lütfen adınızı yazın";\nbutton1.Text = "Gönder";\nbutton1.Click += (s,e) => { label1.Text = "Merhaba " + textBox1.Text; };',
      solution: 'label1.Text = "Lütfen adınızı yazın";\nbutton1.Text = "Giriş Yap";\nbutton1.Click += (s,e) => { label1.Text = "Hoş geldin " + textBox1.Text; };',
      hint: 'button1.Text = "Giriş Yap" ve "Hoş geldin " + textBox1.Text yap.',
      check: { output: 'Hoş geldin Ada', pattern: ['button1\\.Text\\s*=\\s*"Giriş Yap"'] }
    })
  ],
  quiz: [
    { q: 'Windows Forms denetiminin görünen yazısını hangi özellik belirler?', opts: ['Text', 'Size', 'Name', 'Tag'], ans: 0, exp: 'Text özelliği Label, Button ve TextBox üzerindeki görünen metni kontrol eder.' },
    { q: 'Bir düğmeye tıklandığında çalışacak olay hangisidir?', opts: ['Load', 'Click', 'Hover', 'Close'], ans: 1, exp: 'button1.Click olayı kullanıcı düğmeye bastığında tetiklenir.' },
    { q: 'TextBox’tan gelen "25" metnini tam sayıya dönüştürmek için hangisi kullanılır?', opts: ['int.Parse()', 'string.Join()', 'Math.Abs()', 'Label.Text()'], ans: 0, exp: 'int.Parse() metin biçimindeki tam sayıyı int türüne dönüştürür.' },
    { q: 'Bir CheckBox’ın işaretli olup olmadığını hangi özellik döndürür?', opts: ['Selected', 'Checked', 'Active', 'Enabled'], ans: 1, exp: 'checkBox1.Checked özelliği true veya false döndürür.' }
  ]
});

/* ===================== 10. PHP (6 Ders) ===================== */
M({
  id: 'php',
  name: 'PHP',
  cat: 'Programlama Dilleri',
  icon: 'PHP',
  color: '#7365a8',
  desc: 'Sunucu tarafı web programlamanın temel sözdizimini, değişkenleri, koşulları ve döngüleri öğren.',
  mode: 'php',
  lessons: [
    L({
      title: 'echo ve PHP Etiketleri',
      theory: 'PHP, dünya genelinde milyonlarca web sitesinin (WordPress, Laravel vb.) arkasında çalışan sunucu tarafı betik dilidir. PHP kodu <?php etiketiyle başlar; echo komutu tarayıcıya veya konsola çıktı yazar. Her ifade noktalı virgül (;) ile sonlanır.',
      points: [
        'PHP kod blokları `<?php` ile başlar.',
        '`echo` metin, sayı veya hesaplama sonucunu ekrana yazar.',
        'Her satırın sonunda `;` unutulursa sözdizimi hatası oluşur.'
      ],
      tip: 'Saf PHP dosyalarının sonunda kapanış `?>` etiketini bırakmak gereksiz boşluk hatalarını önler.',
      examples: [
        {
          label: 'İlk PHP Çıktısı',
          desc: 'echo ile tek satır metin yazdırma.',
          code: '<?php\necho "Merhaba PHP";',
          result: 'Merhaba PHP'
        },
        {
          label: 'Birden Fazla Satır',
          desc: 'Ardışık echo komutlarıyla çıktı üretme.',
          code: '<?php\necho "LittleCode";\necho "Sunucu Atölyesi";',
          result: 'LittleCode\nSunucu Atölyesi'
        }
      ],
      task: 'PHP kullanarak ekrana "LittleCode PHP" yazdır.',
      starter: '<?php\necho "Merhaba";',
      solution: '<?php\necho "LittleCode PHP";',
      hint: 'echo "LittleCode PHP"; yaz.',
      check: { output: 'LittleCode PHP' }
    }),
    L({
      title: 'Değişkenler ($) ve Aritmetik',
      theory: 'PHP’de tüm değişken isimleri dolar işareti ($) ile başlar ($fiyat, $adet). Veri tipi otomatik belirlenir ve dört işlem (+, -, *, /, %) doğrudan uygulanır.',
      points: [
        'Değişken adları `$` sonrası harf veya `_` ile başlamalıdır (`$toplam_tutar`).',
        'PHP değişken adları büyük-küçük harfe duyarlıdır (`$Ad` ve `$ad` farklıdır).',
        'Aritmetik ifadeler doğrudan `echo` içinde hesaplanabilir.'
      ],
      tip: 'Fiyat, KDV ve indirim hesaplamalarında ara sonuçları ayrı değişkenlere atamak kodu anlaşılır kılar.',
      examples: [
        {
          label: 'Sepet Tutarı Hesabı',
          desc: 'Birim fiyat × adet çarpımı.',
          code: '<?php\n$fiyat = 20;\n$adet = 3;\necho $fiyat * $adet;',
          result: '60'
        },
        {
          label: 'İndirimli Fiyat',
          desc: 'Toplamdan indirim düşme.',
          code: '<?php\n$tutar = 200;\n$indirim = 35;\necho $tutar - $indirim;',
          result: '165'
        }
      ],
      task: '25 TL fiyatlı 4 ürünün toplam tutarını hesaplayıp ekrana yazdır (100).',
      starter: '<?php\n$fiyat = 25;\n$adet = 4;\necho $fiyat + $adet;',
      solution: '<?php\n$fiyat = 25;\n$adet = 4;\necho $fiyat * $adet;',
      hint: '+ yerine * kullan.',
      check: { output: '100', pattern: ['\\*'] }
    }),
    L({
      title: 'Metin Birleştirme (.)',
      theory: 'Diğer birçok dilden farklı olarak PHP’de iki metni birleştirmek için + değil nokta (.) operatörü kullanılır. Bu sayede sabit metinlerle değişken değerlerini tek bir cümlede toplayabilirsin.',
      points: [
        '`"Merhaba " . $ad` iki metni birleştirir.',
        'Birleştirmeden önce boşluk karakterini tırnak içine eklemeyi unutma.',
        'Birden fazla nokta peş peşe kullanılabilir: `$ad . " - " . $sehir`.'
      ],
      tip: 'PHP’de `+` yalnızca sayılar içindir; metinlerde her zaman `.` kullan.',
      examples: [
        {
          label: 'Kullanıcı Selamlama',
          desc: 'Sabit metin ve değişkeni nokta ile birleştirme.',
          code: '<?php\n$ad = "Ada";\necho "Merhaba " . $ad;',
          result: 'Merhaba Ada'
        },
        {
          label: 'Üç Parçalı Metin',
          desc: 'Ad, ayırıcı ve şehir birleştirme.',
          code: '<?php\n$ad = "Deniz";\n$sehir = "İstanbul";\necho $ad . " - " . $sehir;',
          result: 'Deniz - İstanbul'
        }
      ],
      task: '$ad = "Deniz" değişkenini kullanarak nokta (.) operatörüyle "Hoş geldin Deniz" çıktısını üret.',
      starter: '<?php\n$ad = "Deniz";\necho "Merhaba " . $ad;',
      solution: '<?php\n$ad = "Deniz";\necho "Hoş geldin " . $ad;',
      hint: '"Merhaba " yerine "Hoş geldin " yaz.',
      check: { output: 'Hoş geldin Deniz', pattern: ['\\.'] }
    }),
    L({
      title: 'Koşullu İfadeler (if / else)',
      theory: 'Sunucu tarafında kullanıcı yetkisi, stok durumu veya sınav sonucu gibi kararlar if / else bloklarıyla verilir. Koşul parantez (...) içine, çalışacak komutlar süslü parantez { ... } içine yazılır.',
      points: [
        'Karşılaştırma operatörleri: `==`, `!=`, `>=`, `<=`, `>`, `<`.',
        'Koşul doğruysa `if` bloğu, yanlışsa `else` bloğu çalışır.',
        'Stok > 0 kontrolü e-ticaret sitelerinin temel mantığıdır.'
      ],
      tip: 'Koşul içinde tek `=` yazmak karşılaştırma değil atama yapar; mutlaka `==` kullan.',
      examples: [
        {
          label: 'Sınav Sonucu',
          desc: 'Not 50 ve üzeriyse Geçti, değilse Kaldı yazar.',
          code: '<?php\n$not = 75;\nif ($not >= 50) {\n  echo "Geçti";\n} else {\n  echo "Kaldı";\n}',
          result: 'Geçti'
        },
        {
          label: 'Stok Kontrolü',
          desc: 'Stok sıfırdan büyükse satışa açık bildirimi.',
          code: '<?php\n$stok = 0;\nif ($stok > 0) {\n  echo "Stokta var";\n} else {\n  echo "Tükendi";\n}',
          result: 'Tükendi'
        }
      ],
      task: '$puan = 42 için 50 ve üzeri "Başarılı", aksi halde "Tekrar Dene" yazdır ("Tekrar Dene").',
      starter: '<?php\n$puan = 42;\nif ($puan >= 50) {\n  echo "Başarılı";\n} else {\n  echo "Bekliyor";\n}',
      solution: '<?php\n$puan = 42;\nif ($puan >= 50) {\n  echo "Başarılı";\n} else {\n  echo "Tekrar Dene";\n}',
      hint: 'else bloğunda echo "Tekrar Dene"; yaz.',
      check: { output: 'Tekrar Dene', pattern: ['\\bif\\s*\\('] }
    }),
    L({
      title: 'for Döngüsü',
      theory: 'PHP’de for döngüsü belirli sayıda tekrarlanan işlemleri (ürün listeleme, sayfa numaraları, toplam hesabı) yürütür. Başlangıç ($i = 1), koşul ($i <= 5) ve artış ($i++) olmak üzere üç bölümden oluşur.',
      points: [
        '`for ($i = 1; $i <= 4; $i++)` 1, 2, 3, 4 değerlerini üretir.',
        'Döngü içinde `$toplam = $toplam + $i;` ile toplam hesaplanabilir.'
      ],
      tip: 'Döngü değişkeninin başındaki `$` işaretini her üç bölümde de yazmayı unutma.',
      examples: [
        {
          label: '1–4 Sayıları',
          desc: 'Ardışık sayıları ekrana yazdırma.',
          code: '<?php\nfor ($i = 1; $i <= 4; $i++) {\n  echo $i;\n}',
          result: '1\n2\n3\n4'
        },
        {
          label: '1–5 Toplamı',
          desc: 'Döngü ile birikimli toplam hesaplama.',
          code: '<?php\n$toplam = 0;\nfor ($i = 1; $i <= 5; $i++) {\n  $toplam = $toplam + $i;\n}\necho $toplam;',
          result: '15'
        }
      ],
      task: 'for döngüsüyle 1’den 5’e kadar (5 dahil) sayıları alt alta yazdır.',
      starter: '<?php\nfor ($i = 1; $i <= 3; $i++) {\n  echo $i;\n}',
      solution: '<?php\nfor ($i = 1; $i <= 5; $i++) {\n  echo $i;\n}',
      hint: '$i <= 5 yap.',
      check: { output: '1\n2\n3\n4\n5', pattern: ['\\bfor\\s*\\('] }
    }),
    L({
      title: 'Uygulama: KDV ve Toplam Fiyat Hesabı',
      theory: 'E-ticaret sitelerinin sunucu tarafında en sık yaptığı işlerden biri ürün fiyatına vergi (KDV) veya kargo ekleyip nihai tutarı hesaplamaktır. Değişkenler, aritmetik ve koşulu bir araya getirerek mini bir fiyat hesaplayıcı yazalım.',
      points: [
        '%20 KDV eklemek için `$fiyat * 1.2` veya `$fiyat + ($fiyat * 20 / 100)` kullanılır.',
        'Belirli tutar üzerinde ücretsiz kargo kontrolü `if` ile yapılır.'
      ],
      tip: 'Hesaplamaları kullanıcı tarayıcısında değil sunucuda (PHP) yapmak fiyat manipülasyonlarını önler.',
      examples: [
        {
          label: '%20 KDV Hesaplama',
          desc: '100 TL’lik ürüne %20 KDV ekleme.',
          code: '<?php\n$fiyat = 100;\n$kdv = $fiyat * 20 / 100;\necho $fiyat + $kdv;',
          result: '120'
        }
      ],
      task: '$fiyat = 200 TL’lik ürüne %20 KDV ekleyerek toplam tutarı (240) ekrana yazdır.',
      starter: '<?php\n$fiyat = 200;\n$kdv = $fiyat * 10 / 100;\necho $fiyat + $kdv;',
      solution: '<?php\n$fiyat = 200;\n$kdv = $fiyat * 20 / 100;\necho $fiyat + $kdv;',
      hint: 'KDV oranını 20 yap ($fiyat * 20 / 100).',
      check: { output: '240' }
    })
  ],
  quiz: [
    { q: 'PHP’de değişken adları hangi işaretle başlar?', opts: ['#', '$', '@', '%'], ans: 1, exp: 'PHP’de tüm değişkenler $ işaretiyle başlar ($ad, $fiyat).' },
    { q: 'PHP’de iki metni birleştirmek için hangi operatör kullanılır?', opts: ['+', '&', '.', ','], ans: 2, exp: 'PHP’de metin birleştirme nokta (.) operatörüyle yapılır.' },
    { q: 'PHP kod bloğu hangi etiketle başlar?', opts: ['<php>', '<?php', '<script php>', '#php'], ans: 1, exp: 'Standart PHP açılış etiketi <?php şeklindedir.' },
    { q: 'PHP’de ekrana çıktı üretmek için en sık kullanılan komut hangisidir?', opts: ['console.log', 'echo', 'println', 'write'], ans: 1, exp: 'echo metin ve değişken değerlerini çıktı olarak üretir.' }
  ]
});

/* ===================== 11. JAVA (6 Ders) ===================== */
M({
  id: 'java',
  name: 'Java',
  cat: 'Programlama Dilleri',
  icon: 'J',
  color: '#c46a3e',
  desc: 'Güçlü tip sistemine sahip Java’da veri tiplerini, String işlemlerini, koşulları ve döngüleri öğren.',
  mode: 'java',
  lessons: [
    L({
      title: 'System.out.println ve Java Temelleri',
      theory: 'Java, kurumsal yazılımlardan Android uygulamalarına kadar çok geniş alanda kullanılan nesne yönelimli ve statik tipli bir dildir. System.out.println() konsola bir satır yazdırır. Bu atölyede JShell biçiminde sınıf sarmalayıcısı yazmadan doğrudan Java ifadelerini deneyebilirsin.',
      points: [
        '`System.out.println(...)` çıktı yazdıktan sonra alt satıra geçer.',
        'Java’da metinler mutlaka çift tırnak `"..."` içine yazılır; tek tırnak yalnızca tek karakter (`char`) içindir.',
        'Her komutun sonunda noktalı virgül (`;`) zorunludur.'
      ],
      tip: 'Java’da `System` kelimesinin baş harfi büyüktür; küçük harfle `system` yazmak derleme hatası verir.',
      examples: [
        {
          label: 'Konsola Yazdırma',
          desc: 'İlk Java satırı.',
          code: 'System.out.println("Merhaba Java");',
          result: 'Merhaba Java'
        },
        {
          label: 'Çoklu Satır ve Hesap',
          desc: 'Metin ve matematik sonucunu birlikte yazdırma.',
          code: 'System.out.println("LittleCode Java");\nSystem.out.println(20 + 26);',
          result: 'LittleCode Java\n46'
        }
      ],
      task: 'System.out.println() kullanarak ekrana "LittleCode Java" yazdır.',
      starter: 'System.out.println("Merhaba");',
      solution: 'System.out.println("LittleCode Java");',
      hint: 'System.out.println("LittleCode Java"); yaz.',
      check: { output: 'LittleCode Java' }
    }),
    L({
      title: 'int ve double Veri Tipleri',
      theory: 'Java statik tipli bir dildir; her değişkeni tanımlarken türünü belirtmek gerekir. int tam sayıları (yaş, adet, puan), double ise ondalıklı sayıları (fiyat, ortalama, pi) saklar.',
      points: [
        '`int a = 12;` tam sayı değişkeni tanımlar.',
        '`double oran = 1.5;` ondalıklı sayı tanımlar.',
        'Değişken türü bir kez belirtildikten sonra o değişkene farklı türde (ör. int içine metin) değer atanamaz.'
      ],
      tip: 'Java’da iki `int` sayıyı bölersen sonuç da tam sayı kesilir (`5 / 2 = 2`); ondalıklı sonuç için `double` kullan.',
      examples: [
        {
          label: 'Tam Sayı Çarpımı',
          desc: 'İki int değişkeni çarpma.',
          code: 'int a = 8;\nint b = 6;\nSystem.out.println(a * b);',
          result: '48'
        },
        {
          label: 'Ondalıklı (double) İşlem',
          desc: 'Fiyat ve KDV katsayısıyla hesaplama.',
          code: 'double fiyat = 50.0;\ndouble kdv = 1.2;\nSystem.out.println(fiyat * kdv);',
          result: '60'
        }
      ],
      task: 'int a = 12 ve int b = 9 değişkenlerinin çarpımını (108) konsola yazdır.',
      starter: 'int a = 12;\nint b = 9;\nSystem.out.println(a + b);',
      solution: 'int a = 12;\nint b = 9;\nSystem.out.println(a * b);',
      hint: '+ yerine * kullan.',
      check: { output: '108', pattern: ['\\bint\\b', '\\*'] }
    }),
    L({
      title: 'String İşlemleri ve Birleştirme',
      theory: 'Java’da metinler String sınıfıyla temsil edilir (baş harfi büyük S!). İki metni veya bir metinle bir sayıyı birleştirmek için + operatörü kullanılır.',
      points: [
        '`String ad = "Ada";` metin değişkeni tanımlar.',
        '`"Merhaba " + ad` iki metni birleştirir.',
        'Değişken adlarında camelCase (`ogrenciAdi`) standardı tercih edilir.'
      ],
      tip: 'Java’da iki String’in içeriğini karşılaştırırken `==` yerine gerçek projelerde `.equals()` metodu kullanılır.',
      examples: [
        {
          label: 'Metin Birleştirme',
          desc: 'Sabit metin ve String değişkeni.',
          code: 'String ad = "Ada";\nSystem.out.println("Merhaba " + ad);',
          result: 'Merhaba Ada'
        },
        {
          label: 'İsim ve Puan Birleştirme',
          desc: 'Metin ile sayısal değişkeni tek satırda gösterme.',
          code: 'String ad = "Kerem";\nint puan = 95;\nSystem.out.println(ad + " - " + puan);',
          result: 'Kerem - 95'
        }
      ],
      task: 'String ad = "Deniz" değişkenini kullanarak "Java öğrencisi Deniz" çıktısını üret.',
      starter: 'String ad = "Deniz";\nSystem.out.println("Merhaba " + ad);',
      solution: 'String ad = "Deniz";\nSystem.out.println("Java öğrencisi " + ad);',
      hint: 'İlk metni "Java öğrencisi " yap.',
      check: { output: 'Java öğrencisi Deniz', pattern: ['\\bString\\b'] }
    }),
    L({
      title: 'if / else Karar Yapıları',
      theory: 'Java’da koşullu dallanma if (kosul) { ... } else { ... } yapısıyla kurulur. Koşul mutlaka mantıksal (boolean: true/false) bir ifade olmalıdır.',
      points: [
        'Karşılaştırma operatörleri: `==`, `!=`, `>=`, `<=`, `>`, `<`.',
        'Blok parantezlerini `{ }` tek satırda bile kullanmak hataları önler.'
      ],
      tip: 'Koşul parantezinin sonuna yanlışlıkla `;` koyma (`if (x > 5);` bloğu bozar).',
      examples: [
        {
          label: 'Geçti / Kaldı Kontrolü',
          desc: 'Not 50 ve üzeriyse Geçti yazar.',
          code: 'int notu = 82;\nif (notu >= 50) {\n  System.out.println("Geçti");\n} else {\n  System.out.println("Kaldı");\n}',
          result: 'Geçti'
        },
        {
          label: 'Yaş Kontrolü',
          desc: '18 yaş altı/üstü kontrolü.',
          code: 'int yas = 16;\nif (yas >= 18) {\n  System.out.println("Yetişkin");\n} else {\n  System.out.println("Öğrenci");\n}',
          result: 'Öğrenci'
        }
      ],
      task: 'int notu = 40 için 50 ve üzeri "Geçti", aksi halde "Kaldı" yazdır ("Kaldı").',
      starter: 'int notu = 40;\nif (notu >= 50) {\n  System.out.println("Geçti");\n} else {\n  System.out.println("Belirsiz");\n}',
      solution: 'int notu = 40;\nif (notu >= 50) {\n  System.out.println("Geçti");\n} else {\n  System.out.println("Kaldı");\n}',
      hint: 'else bloğuna System.out.println("Kaldı"); yaz.',
      check: { output: 'Kaldı', pattern: ['\\bif\\s*\\('] }
    }),
    L({
      title: 'for Döngüsü',
      theory: 'Java for döngüsü sayaç değişkeninin türünü de (int i = 1) içinde belirtir. Tekrarlayan hesaplamaları ve seri çıktılarını düzenli biçimde yürütür.',
      points: [
        '`for (int i = 1; i <= 5; i++)` 1’den 5’e kadar çalışır.',
        '`i++` her adımda sayacı 1 artırır.'
      ],
      tip: 'Döngü içinde tanımlanan `i` değişkeni yalnızca o döngü bloğunda geçerlidir.',
      examples: [
        {
          label: '1–4 Arası Sayılar',
          desc: 'Temel Java for döngüsü.',
          code: 'for (int i = 1; i <= 4; i++) {\n  System.out.println(i);\n}',
          result: '1\n2\n3\n4'
        },
        {
          label: 'Kareler Tablosu',
          desc: '1’den 4’e sayıların karesi.',
          code: 'for (int i = 1; i <= 4; i++) {\n  System.out.println(i * i);\n}',
          result: '1\n4\n9\n16'
        }
      ],
      task: 'for döngüsüyle 1’den 5’e kadar (5 dahil) sayıların toplamını hesaplayıp ekrana yazdır (15).',
      starter: 'int toplam = 0;\nfor (int i = 1; i <= 3; i++) {\n  toplam = toplam + i;\n}\nSystem.out.println(toplam);',
      solution: 'int toplam = 0;\nfor (int i = 1; i <= 5; i++) {\n  toplam = toplam + i;\n}\nSystem.out.println(toplam);',
      hint: 'i <= 5 yap.',
      check: { output: '15', pattern: ['\\bfor\\s*\\('] }
    }),
    L({
      title: 'Uygulama: Sınav Ortalaması ve Durum',
      theory: 'Bu uygulamada üç sınav notunun ortalamasını hesaplayıp 70 ve üzerindeyse "Başarılı" yazdıran bir Java bloğu yazıyoruz.',
      points: [
        'Toplam hesaplanırken parantez kullan: `(n1 + n2 + n3) / 3`.',
        'Sonucu hem sayısal hem metin olarak raporlayabilirsin.'
      ],
      tip: 'Bölme işleminde öncelik çarpmayla aynıdır; parantez koymazsan yalnızca son sayı 3’e bölünür.',
      examples: [
        {
          label: 'Üç Sınav Ortalaması',
          desc: 'Ortalama hesaplama ve yazdırma.',
          code: 'int n1 = 70;\nint n2 = 80;\nint n3 = 90;\nint ort = (n1 + n2 + n3) / 3;\nSystem.out.println(ort);',
          result: '80'
        }
      ],
      task: 'n1 = 75, n2 = 85, n3 = 95 notlarının ortalamasını hesapla ve konsola yazdır (85).',
      starter: 'int n1 = 75;\nint n2 = 85;\nint n3 = 95;\nint ort = (n1 + n2) / 2;\nSystem.out.println(ort);',
      solution: 'int n1 = 75;\nint n2 = 85;\nint n3 = 95;\nint ort = (n1 + n2 + n3) / 3;\nSystem.out.println(ort);',
      hint: '(n1 + n2 + n3) / 3 yaz.',
      check: { output: '85' }
    })
  ],
  quiz: [
    { q: 'Java’da tam sayıları saklamak için hangi veri tipi kullanılır?', opts: ['String', 'int', 'boolean', 'Text'], ans: 1, exp: 'int 32-bit tam sayıları saklayan temel Java veri tipidir.' },
    { q: 'Java’da konsola yeni satırla çıktı yazdıran ifade hangisidir?', opts: ['console.log()', 'print()', 'System.out.println()', 'echo'], ans: 2, exp: 'System.out.println() standart çıkışa satır yazdırır.' },
    { q: 'Java’da ondalıklı sayılar için en yaygın kullanılan tip hangisidir?', opts: ['double', 'char', 'int', 'val'], ans: 0, exp: 'double çift duyarlıklı ondalıklı sayıları saklar.' },
    { q: 'Java’da metinleri tutan sınıf adı hangisidir?', opts: ['text', 'str', 'String', 'varchar'], ans: 2, exp: 'Java’da metin türü büyük S ile String olarak yazılır.' }
  ]
});

/* ===================== 12. KOTLIN (6 Ders) ===================== */
M({
  id: 'kotlin',
  name: 'Kotlin',
  cat: 'Programlama Dilleri',
  icon: 'Kt',
  color: '#a35dba',
  desc: 'Google’ın Android geliştirmede önerdiği modern Kotlin dilinde val/var, şablonlar, aralıklar ve fonksiyonları öğren.',
  mode: 'kotlin',
  lessons: [
    L({
      title: 'val ve println Temelleri',
      theory: 'Kotlin, modern Android uygulamalarının resmi ve birincil dilidir. Java’ya göre çok daha kısa, güvenli ve okunaklıdır. val yeniden atanamayan (sabit) değişken tanımlar, println() ekrana yazdırır ve satır sonlarında noktalı virgül zorunlu değildir.',
      points: [
        '`val` (value) yalnızca bir kez değer alır; kod güvenliği için ilk tercih `val` olmalıdır.',
        'Kotlin değişkenin tipini otomatik çıkarır (type inference).',
        'Satır sonunda `;` gerekmez.'
      ],
      tip: 'Değişmeyecek her değer için `val` kullanmak beklenmedik yan etkileri engeller.',
      examples: [
        {
          label: 'Sabit Tanımlama',
          desc: 'val ile sabit metin tanımlayıp yazdırma.',
          code: 'val akademi = "LittleCode"\nprintln(akademi)',
          result: 'LittleCode'
        },
        {
          label: 'Sayısal val',
          desc: 'Ders sayısını sabit olarak tutma.',
          code: 'val dersSayisi = 6\nprintln(dersSayisi)',
          result: '6'
        }
      ],
      task: 'val ile okul değişkenini tanımlayıp "LittleCode" yazdır.',
      starter: 'val okul = "Okul"\nprintln(okul)',
      solution: 'val okul = "LittleCode"\nprintln(okul)',
      hint: 'val okul = "LittleCode" yap.',
      check: { output: 'LittleCode', pattern: ['\\bval\\b'] }
    }),
    L({
      title: 'var ve Aritmetik Hesaplama',
      theory: 'Değeri program akışında güncellenecek değişkenler (skor, sayaç, bakiye) için var anahtar kelimesi kullanılır. Temel dört işlem (+, -, *, /, %) doğrudan uygulanır.',
      points: [
        '`var puan = 10` sonrasında `puan = puan + 25` ile güncellenebilir.',
        'Bir `val` değişkenine yeniden değer atamaya çalışmak hata verir.'
      ],
      tip: 'Kodunda ne kadar çok `val` ve ne kadar az `var` varsa, hata ayıklaman o kadar kolay olur.',
      examples: [
        {
          label: 'Skor Artırma',
          desc: 'var değişkenini güncelleyip yazdırma.',
          code: 'var puan = 10\npuan = puan + 15\nprintln(puan)',
          result: '25'
        },
        {
          label: 'Çarpım Hesabı',
          desc: 'Fiyat ve adetten toplam bulma.',
          code: 'val fiyat = 40\nvar adet = 2\nadet = adet + 1\nprintln(fiyat * adet)',
          result: '120'
        }
      ],
      task: 'var puan = 10 değerine 25 ekleyip sonucu yazdır (35).',
      starter: 'var puan = 10\npuan = puan + 5\nprintln(puan)',
      solution: 'var puan = 10\npuan = puan + 25\nprintln(puan)',
      hint: '5 yerine 25 ekle.',
      check: { output: '35', pattern: ['\\bvar\\b'] }
    }),
    L({
      title: 'Metin Şablonları ($degisken ve ${ifade})',
      theory: 'Kotlin, çift tırnaklı metinlerin içine $degisken yazarak değişken değerlerini zahmetsizce yerleştirir. Eğer bir hesaplama yapılacaksa ${a + b} şeklinde süslü parantez kullanılır.',
      points: [
        '`"Merhaba $ad"` + operatörüyle birleştirmekten çok daha okunaklıdır.',
        '`"Toplam: ${a + b}"` metin içinde doğrudan hesaplama yapar.'
      ],
      tip: 'Metin içinde gerçek dolar işareti yazmak gerekirse ters eğik çizgi kullanılır: `\\$`.',
      examples: [
        {
          label: 'Basit Metin Şablonu',
          desc: '$ad ile doğrudan değişken yerleştirme.',
          code: 'val ad = "Ada"\nprintln("Merhaba $ad")',
          result: 'Merhaba Ada'
        },
        {
          label: 'İfade Şablonu (${...})',
          desc: 'Metin içinde çarpım hesaplama.',
          code: 'val a = 6\nval b = 7\nprintln("Sonuç: ${a * b}")',
          result: 'Sonuç: 42'
        }
      ],
      task: 'val ad = "Deniz" için metin şablonu ($ad) kullanarak "Selam Deniz" yazdır.',
      starter: 'val ad = "Deniz"\nprintln("Merhaba $ad")',
      solution: 'val ad = "Deniz"\nprintln("Selam $ad")',
      hint: 'Merhaba yerine Selam yaz ve $ad kullan.',
      check: { output: 'Selam Deniz', pattern: ['\\$ad'] }
    }),
    L({
      title: 'if / else Karar Yapıları',
      theory: 'Kotlin’de if / else blokları tıpkı Java ve JavaScript gibi koşula göre farklı yollar izler. Üstelik Kotlin’de if bir ifade (expression) olarak doğrudan değer döndürebilir.',
      points: [
        '`if (notu >= 50) { println("Geçti") } else { println("Kaldı") }`.',
        'Karşılaştırma operatörleri: `==`, `!=`, `>=`, `<=`, `>`, `<`.'
      ],
      tip: 'Çoklu dallanmalarda Kotlin’de `switch` yerine çok daha güçlü olan `when` ifadesi kullanılır.',
      examples: [
        {
          label: 'Başarı Kontrolü',
          desc: 'Not 50 üzeriyse Geçti yazar.',
          code: 'val notu = 88\nif (notu >= 50) {\n  println("Geçti")\n} else {\n  println("Kaldı")\n}',
          result: 'Geçti'
        }
      ],
      task: 'val puan = 35 için 50 ve üzeri "Geçti", değilse "Kaldı" yazdır ("Kaldı").',
      starter: 'val puan = 35\nif (puan >= 50) {\n  println("Geçti")\n} else {\n  println("Bekliyor")\n}',
      solution: 'val puan = 35\nif (puan >= 50) {\n  println("Geçti")\n} else {\n  println("Kaldı")\n}',
      hint: 'else bloğuna println("Kaldı") yaz.',
      check: { output: 'Kaldı', pattern: ['\\bif\\s*\\('] }
    }),
    L({
      title: 'for Döngüsü ve Aralıklar (1..5)',
      theory: 'Kotlin’de aralık (range) yazımı son derece zariftir: 1..5 ifadesi 1’den 5’e kadar (5 DAHİL) tüm tam sayıları temsil eder. for (i in 1..5) döngüsü bu aralıktaki her sayıyı sırayla gezer.',
      points: [
        '`1..5` → `1, 2, 3, 4, 5` (son değer dahildir!).',
        'Python’daki `range(1, 5)` son değeri hariç tutarken, Kotlin’deki `1..5` son değeri dahil eder.'
      ],
      tip: 'Son sayıyı hariç tutmak istersen Kotlin’de `1 until 5` yazılır.',
      examples: [
        {
          label: 'Aralıkla Yazdırma',
          desc: '1..4 aralığındaki sayıları yazdırma.',
          code: 'for (i in 1..4) {\n  println(i)\n}',
          result: '1\n2\n3\n4'
        },
        {
          label: '1..5 Toplamı',
          desc: 'Aralıktaki sayıların toplamı.',
          code: 'var toplam = 0\nfor (i in 1..5) {\n  toplam = toplam + i\n}\nprintln(toplam)',
          result: '15'
        }
      ],
      task: 'for (i in 1..5) döngüsüyle 1’den 5’e kadar sayıları alt alta yazdır.',
      starter: 'for (i in 1..3) {\n  println(i)\n}',
      solution: 'for (i in 1..5) {\n  println(i)\n}',
      hint: '1..3 yerine 1..5 yap.',
      check: { output: '1\n2\n3\n4\n5', pattern: ['1\\.\\.5'] }
    }),
    L({
      title: 'Fonksiyonlar (fun)',
      theory: 'Kotlin’de fonksiyonlar fun anahtar kelimesiyle tanımlanır. Parametreler ad: Tip biçiminde, dönüş tipi ise parantezden sonra : Tip şeklinde yazılır.',
      points: [
        '`fun topla(a: Int, b: Int): Int { return a + b }`',
        'Kod tekrarını azaltır ve Android ekran mantığını temiz parçalara böler.'
      ],
      tip: 'Tek ifadeden oluşan Kotlin fonksiyonları `fun kare(x: Int) = x * x` şeklinde tek satırda da yazılabilir.',
      examples: [
        {
          label: 'Toplama Fonksiyonu',
          desc: 'İki tam sayıyı toplayıp döndüren fonksiyon.',
          code: 'fun topla(a: Int, b: Int): Int {\n  return a + b\n}\nprintln(topla(14, 16))',
          result: '30'
        }
      ],
      task: 'carp(a: Int, b: Int): Int fonksiyonunu yaz ve carp(6, 7) sonucunu (42) ekrana yazdır.',
      starter: 'fun carp(a: Int, b: Int): Int {\n  return a + b\n}\nprintln(carp(6, 7))',
      solution: 'fun carp(a: Int, b: Int): Int {\n  return a * b\n}\nprintln(carp(6, 7))',
      hint: 'return a * b yap.',
      check: { output: '42', pattern: ['\\bfun\\s+carp\\b'] }
    })
  ],
  quiz: [
    { q: 'Kotlin’de sonradan değiştirilemeyen (sabit) değişken hangisiyle tanımlanır?', opts: ['var', 'val', 'let', 'int'], ans: 1, exp: 'val yalnızca bir kez atanabilir; değişebilen değerler için var kullanılır.' },
    { q: 'Kotlin metin şablonunda değişken değeri metnin içine nasıl yerleştirilir?', opts: ['%ad', '@ad', '$ad', '#ad'], ans: 2, exp: 'Çift tırnak içinde $degisken veya ${ifade} kullanılır.' },
    { q: 'Kotlin’de 1..4 aralığı hangi sayıları içerir?', opts: ['1, 2, 3', '0, 1, 2, 3', '1, 2, 3, 4', '2, 3, 4'], ans: 2, exp: '.. operatörü başlangıç ve bitiş değerlerinin ikisini de dahil eder.' },
    { q: 'Kotlin’de fonksiyon tanımlamak için hangi anahtar kelime kullanılır?', opts: ['def', 'function', 'fun', 'void'], ans: 2, exp: 'Kotlin fonksiyonları fun anahtar kelimesiyle başlar.' }
  ]
});

/* ===================== 13. MOBİL UYGULAMALAR (6 Ders) ===================== */
M({
  id: 'mobile',
  name: 'Mobil Uygulamalar',
  cat: 'Web & Mobil',
  icon: 'APP',
  color: '#218d9e',
  desc: '320px telefon ekranında dokunmatik uyumlu giriş, alt gezinme, ders kartları, profil ve ayar arayüzleri tasarla.',
  mode: 'html',
  lessons: [
    L({
      title: 'Mobil Giriş (Login) Ekranı',
      theory: 'Mobil uygulamalarda ekran alanı sınırlıdır; bu yüzden giriş ekranlarında yalnızca gerekli alanlar (e-posta, parola, büyük dokunmatik buton) sade ve tek sütunlu olarak yerleştirilir. Parmakla rahat tıklanabilmesi için buton ve giriş kutularının yüksekliği en az 40–44px olmalıdır.',
      points: [
        'Mobil arayüzler tek sütunlu ve dikey akışlı tasarlanır.',
        '`type="email"` ve `type="password"` mobilde uygun sanal klavyeyi açar.',
        'Tam genişlikte (`width:100%`) ana eylem düğmesi başparmak erişimini kolaylaştırır.'
      ],
      tip: 'Mobil prototiplerini HTML/CSS ile hızla çizip test etmek gerçek Android/iOS koduna geçmeden önce büyük zaman kazandırır.',
      examples: [
        {
          label: 'Modern Giriş Ekranı',
          desc: 'Telefon genişliğine uyumlu LittleCode giriş formu.',
          code: '<div style="display:grid;gap:10px">\n  <h2 style="margin:0;color:#087f70">LittleCode Giriş</h2>\n  <label>E-posta<input type="email" placeholder="ada@littlecode.com.tr" style="width:100%;padding:9px;margin-top:4px"></label>\n  <label>Parola<input type="password" placeholder="••••••" style="width:100%;padding:9px;margin-top:4px"></label>\n  <button style="padding:11px;background:#087f70;color:#fff;border:0;border-radius:8px;font-weight:700">Giriş</button>\n</div>'
        },
        {
          label: 'Sade Kayıt Ekranı',
          desc: 'Ad, e-posta ve kayıt düğmesi.',
          code: '<div style="display:grid;gap:8px">\n  <h2 style="margin:0">Hesap Oluştur</h2>\n  <input type="text" placeholder="Ad Soyad" style="padding:8px">\n  <input type="email" placeholder="E-posta" style="padding:8px">\n  <button style="padding:10px;background:#142b36;color:#fff;border:0;border-radius:8px">Kaydol</button>\n</div>'
        }
      ],
      task: 'E-posta (type="email"), parola (type="password") ve "Giriş" metinli düğme içeren bir mobil giriş ekranı yap.',
      starter: '<h2>Giriş Yap</h2>\n<input type="email">\n<!-- Parola ve düğmeyi ekle -->',
      solution: '<h2>Giriş Yap</h2>\n<input type="email" placeholder="E-posta">\n<input type="password" placeholder="Parola">\n<button>Giriş</button>',
      hint: 'input[type="password"] ve <button>Giriş</button> ekle.',
      check: { html: [['input[type="email"]'], ['input[type="password"]'], ['button', 'Giriş']] }
    }),
    L({
      title: 'Alt Gezinme Çubuğu (Bottom Nav)',
      theory: 'Akıllı telefonlarda başparmağın en rahat ulaştığı bölge ekranın alt kısmıdır. Bu yüzden Instagram, YouTube ve eğitim uygulamalarının neredeyse tamamı 3 ila 5 temel sekmeden oluşan bir alt gezinme çubuğu (<nav>) kullanır.',
      points: [
        'Alt menüde 5’ten fazla sekme koymak simgeleri sıkıştırır ve hatayı artırır.',
        'Her bağlantının kısa ve anlaşılır bir etiketi (`Ana sayfa`, `Dersler`, `Profil`) olmalıdır.'
      ],
      tip: 'Aktif sekmeyi marka rengiyle (`#087f70`) vurgulamak kullanıcının uygulamada nerede olduğunu anında gösterir.',
      examples: [
        {
          label: '3 Sekmeli Alt Menü',
          desc: 'Flexbox ile eşit aralıklı mobil alt menü.',
          code: '<main style="padding:14px;background:#f4f8f7;border-radius:10px;margin-bottom:10px"><h3 style="margin:0">Ana Ekran</h3><p style="margin:6px 0 0">Bugünkü hedefin: 2 ders</p></main>\n<nav style="display:flex;justify-content:space-around;padding:10px;background:#142b36;border-radius:10px">\n  <a href="#home" style="color:#5ee8ce;text-decoration:none">Ana sayfa</a>\n  <a href="#lessons" style="color:#fff;text-decoration:none">Dersler</a>\n  <a href="#profile" style="color:#fff;text-decoration:none">Profil</a>\n</nav>'
        }
      ],
      task: '<nav> içinde "Ana sayfa", "Dersler" ve "Profil" olmak üzere 3 bağlantı (<a>) oluştur.',
      starter: '<nav>\n  <a href="#home">Ana sayfa</a>\n</nav>',
      solution: '<nav>\n  <a href="#home">Ana sayfa</a> |\n  <a href="#lessons">Dersler</a> |\n  <a href="#profile">Profil</a>\n</nav>',
      hint: 'Üç <a> etiketi ekle: Ana sayfa, Dersler, Profil.',
      check: { counts: [['nav a', 3]], html: [['nav a', 'Dersler'], ['nav a', 'Profil']] }
    }),
    L({
      title: 'Mobil Ders Kartı Bileşeni',
      theory: 'Kart (Card) tasarımı, mobil ekranlarda bir konuya ait başlık, özet bilgi, ilerleme çubuğu ve aksiyon düğmesini görsel bir sınır içinde toplar. Anlamsal olarak <article> etiketi kartlar için idealdir.',
      points: [
        'Kart içinde bilgi hiyerarşisi net olmalıdır: başlık (`<h2>`), alt bilgi (`<p>`), eylem (`<button>`).',
        'Yumuşak köşeler (`border-radius: 14px`) ve yeterli `padding` modern uygulama hissi verir.'
      ],
      tip: 'Bir kartta tek bir ana aksiyon düğmesi bulundurmak kullanıcıyı yormaz.',
      examples: [
        {
          label: 'Ders İlerleme Kartı',
          desc: 'İlerleme çubuğu ve başla düğmeli mobil kart.',
          code: '<article style="background:#e1f3ef;padding:16px;border-radius:14px;border:1px solid #bce2d9">\n  <h2 style="margin:0 0 4px">HTML Atölyesi</h2>\n  <p style="margin:0 0 10px;color:#3d5c62">10 ders • Başlangıç</p>\n  <progress value="7" max="10" style="width:100%"></progress>\n  <button style="margin-top:10px;padding:8px 14px;background:#087f70;color:#fff;border:0;border-radius:8px">Devam Et</button>\n</article>'
        }
      ],
      task: '<article> içinde <h2> ile "Python", <p> ile "9 ders" ve <button> ile "Başla" içeren bir mobil ders kartı yap.',
      starter: '<article style="background:#def3e9;padding:16px;border-radius:12px">\n  <h2>HTML</h2>\n  <p>10 ders</p>\n  <button>Başla</button>\n</article>',
      solution: '<article style="background:#def3e9;padding:16px;border-radius:12px">\n  <h2>Python</h2>\n  <p>9 ders</p>\n  <button>Başla</button>\n</article>',
      hint: 'h2 metnini Python, p metnini 9 ders yap.',
      check: { html: [['article h2', 'Python'], ['article p', '9 ders'], ['article button', 'Başla']] }
    }),
    L({
      title: 'Profil ve İstatistik Ekranı',
      theory: 'Öğrenme uygulamalarında kullanıcının ilerlemesini, XP puanını ve rozetlerini gösteren profil ekranı motivasyonu artırır. Üstte profil başlığı, altında yan yana küçük istatistik kutuları (Grid) kullanılır.',
      points: [
        '2 veya 3 sütunlu küçük özet kutuları mobilde çok temiz görünür.',
        'Sayıları büyük ve kalın, açıklamaları küçük ve sakin renkte yaz.'
      ],
      tip: 'İstatistik kutularında `display: grid; grid-template-columns: 1fr 1fr; gap: 8px;` kullan.',
      examples: [
        {
          label: 'Öğrenci Profil Kartı',
          desc: 'İsim, seviye ve iki istatistik kutusu.',
          code: '<section style="background:#142b36;color:#fff;padding:14px;border-radius:12px">\n  <h2 style="margin:0">Ada Yılmaz</h2>\n  <p style="margin:4px 0 12px;color:#93c5bf">LittleCode Öğrencisi</p>\n  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">\n    <div style="background:#204250;padding:10px;border-radius:8px"><strong>450 XP</strong><br><small>Puan</small></div>\n    <div style="background:#204250;padding:10px;border-radius:8px"><strong>18 Ders</strong><br><small>Tamamlanan</small></div>\n  </div>\n</section>'
        }
      ],
      task: '<section> içinde <h2> ile öğrenci adı, en az iki <strong> istatistik değeri ve bir <progress> çubuğu oluştur.',
      starter: '<section>\n  <h2>Öğrenci</h2>\n</section>',
      solution: '<section>\n  <h2>Ada Yılmaz</h2>\n  <p><strong>250 XP</strong> • <strong>10 Ders</strong></p>\n  <progress value="10" max="20"></progress>\n</section>',
      hint: '<section> içine <h2>, iki <strong> ve <progress> ekle.',
      check: { html: [['section h2'], ['section progress']], counts: [['section strong', 2]] }
    }),
    L({
      title: 'Mobil Arama ve Ders Listesi',
      theory: 'Çok sayıda ders veya ürün barındıran mobil ekranlarda en üstte bir arama çubuğu (input type="search") ve altında taranabilir bir liste (<ul>) yer alır.',
      points: [
        '`type="search"` mobilde klavyede "Ara" düğmesini gösterir ve temizleme (×) ikonu ekler.',
        'Liste öğeleri arasında ince çizgi veya boşluk bırakmak dokunma hatalarını azaltır.'
      ],
      tip: 'Arama kutusuna anlamlı bir `placeholder="Ders ara..."` yazarak ne aranabileceğini ipucu ver.',
      examples: [
        {
          label: 'Aramalı Ders Listesi',
          desc: 'Üstte arama kutusu, altta ders listesi.',
          code: '<input type="search" placeholder="LittleCode dersi ara..." style="width:100%;padding:9px;border-radius:8px;border:1px solid #cbd8dc;margin-bottom:10px">\n<ul style="list-style:none;padding:0;margin:0;display:grid;gap:6px">\n  <li style="padding:10px;background:#f4f8f8;border-radius:8px">HTML • 10 ders</li>\n  <li style="padding:10px;background:#f4f8f8;border-radius:8px">Python • 9 ders</li>\n  <li style="padding:10px;background:#f4f8f8;border-radius:8px">Arduino • 7 ders</li>\n</ul>'
        }
      ],
      task: 'Bir input[type="search"] arama kutusu ve altında en az 3 ders içeren <ul> listesi oluştur.',
      starter: '<input type="search" placeholder="Ders ara">\n<ul>\n  <li>HTML</li>\n</ul>',
      solution: '<input type="search" placeholder="Ders ara">\n<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n  <li>Python</li>\n</ul>',
      hint: '<ul> içine en az 3 <li> ekle.',
      check: { html: [['input[type="search"]']], counts: [['ul li', 3]] }
    }),
    L({
      title: 'Ayarlar ve Bildirim Ekranı',
      theory: 'Mobil uygulamalarda ayarlar ekranı genellikle onay kutuları (checkbox) ve açık etiketli tercih satırlarından oluşur. Her ayar satırı <label> ile sarıldığında kullanıcı tüm satıra dokunarak seçeneği açıp kapatabilir.',
      points: [
        'Küçük checkbox kutusuna dokunmak mobilde zordur; `<label>` tüm satırı tıklanabilir yapar.',
        'Ayarları kaydetmek için net bir `<button>` ekle.'
      ],
      tip: 'Kritik ayarların (ör. verileri sıfırla) rengini dikkat çekici ama yanlışlıkla basılmayacak konumda tut.',
      examples: [
        {
          label: 'Uygulama Ayarları',
          desc: 'Bildirim ve koyu tema tercihleri.',
          code: '<form style="display:grid;gap:10px">\n  <h3 style="margin:0">Ayarlar</h3>\n  <label style="display:flex;justify-content:space-between;padding:10px;background:#f5f8f9;border-radius:8px">Günlük hatırlatma <input type="checkbox" checked></label>\n  <label style="display:flex;justify-content:space-between;padding:10px;background:#f5f8f9;border-radius:8px">Akıllı tahta modu <input type="checkbox"></label>\n  <button type="button" style="padding:10px;background:#087f70;color:#fff;border:0;border-radius:8px">Kaydet</button>\n</form>'
        }
      ],
      task: 'En az 2 onay kutusu (input[type="checkbox"]) ve "Kaydet" düğmesi içeren bir ayarlar formu oluştur.',
      starter: '<form>\n  <label>Bildirimler <input type="checkbox"></label>\n  <button type="button">Kaydet</button>\n</form>',
      solution: '<form>\n  <label>Bildirimler <input type="checkbox"></label>\n  <label>Ses efektleri <input type="checkbox"></label>\n  <button type="button">Kaydet</button>\n</form>',
      hint: 'İkinci bir <input type="checkbox"> ekle.',
      check: { counts: [['form input[type="checkbox"]', 2]], html: [['form button', 'Kaydet']] }
    })
  ],
  quiz: [
    { q: 'Mobil giriş ekranında parola gizlemek için input type değeri ne olmalıdır?', opts: ['text', 'email', 'password', 'hidden'], ans: 2, exp: 'type="password" girilen karakterleri güvenlik için noktalarla gizler.' },
    { q: 'Mobil uygulamalarda alt gezinme çubuğunda ideal sekme sayısı kaçtır?', opts: ['1', '3–5', '10–12', '20'], ans: 1, exp: '3 ila 5 temel sekme hem başparmak erişimi hem görsel ferahlık için idealdir.' },
    { q: 'Mobilde klavyede "Ara" düğmesinin çıkması için hangi input türü kullanılır?', opts: ['search', 'find', 'query', 'filter'], ans: 0, exp: 'input[type="search"] mobil cihazlarda arama dostu klavye sunar.' },
    { q: 'Bir mobil ders kartını anlamsal olarak sarmalamak için en uygun HTML5 etiketi hangisidir?', opts: ['<span>', '<article>', '<br>', '<hr>'], ans: 1, exp: '<article> kendi başına anlamlı kart ve içerik birimleri için kullanılır.' }
  ]
});

/* ===================== 14. TEKNİK RESİM (5 Ders) ===================== */
const D = (cfg) => L({ ...cfg, examples: (cfg.examples || []).map(x => ({ ...x, result: x.result || 'Canlı 2B/3B çizim önizlemesi' })), check: { output: cfg.expect } });

M({
  id: 'drawing',
  name: 'Teknik Resim',
  cat: 'Tasarım & 3B Mühendislik',
  icon: 'TR',
  color: '#657f9c',
  desc: 'Mühendislik ölçülendirme kurallarını, çap (Ø) gösterimini, merkez eksenlerini ve ölçek mantığını canlı 2B çizimde öğren.',
  mode: 'drawing',
  lessons: [
    D({
      title: 'Ölçülendirme ve Ön Görünüş',
      theory: 'Teknik resim, mühendisliğin ortak dilidir; bir parçanın üretilebilmesi için tüm boyutları milimetre (mm) cinsinden eksiksiz belirtilir. Ölçü çizgileri parçanın dışına çekilir ve sayısal değer okunaklı biçimde yazılır. Bu etkileşimli çizim alanında LittleCode parametreleriyle plakayı anlık güncelleyebilirsin.',
      points: [
        'ISO ve TS teknik resim standartlarında aksi belirtilmedikçe tüm ölçüler **milimetre (mm)** cinsindendir.',
        'Ön görünüş, parçanın en karakteristik yüzeyini (genişlik ve yükseklik) gösterir.',
        'Ölçü çizgileri parça kenarlarıyla karışmamalıdır.'
      ],
      tip: 'Aynı ölçüyü birden fazla görünüşte tekrar yazmak (gereksiz ölçülendirme) teknik resimde hata kabul edilir.',
      examples: [
        { label: 'Standart Plaka (60 × 40 mm)', desc: 'Deliksiz dikdörtgen ön görünüş.', code: 'genislik=60\nyukseklik=40\ndelik=0' },
        { label: 'Uzun Gövde (110 × 45 mm)', desc: 'Genişliği artırılmış plaka görünüşü.', code: 'genislik=110\nyukseklik=45\ndelik=0' }
      ],
      task: '80 mm genişlik ve 50 mm yüksekliğe sahip deliksiz bir dikdörtgen plaka çiz.',
      starter: 'genislik=60\nyukseklik=40\ndelik=0',
      solution: 'genislik=80\nyukseklik=50\ndelik=0',
      hint: 'genislik=80 ve yukseklik=50 yaz.',
      expect: '80×50;0'
    }),
    D({
      title: 'Delik Ölçülendirme ve Çap (Ø)',
      theory: 'Dairesel delikler yarıçapla değil, tam daire oldukları için çap sembolü (Ø) ile ölçülendirilir. Deliğin tam ortasından geçen kesik-noktalı eksen çizgileri (merkez çizgileri) matkap veya CNC tezgâhı için referans noktasını belirler.',
      points: [
        '`Ø` (Fi) sembolü ölçünün bir daire çapı olduğunu gösterir.',
        'Yarım yay ve köşe yuvarlatmalar (fillet) yarıçap (`R`) ile ölçülendirilir.',
        'Delik çapı her zaman plakanın kısa kenarından küçük olmalıdır.'
      ],
      tip: 'Üretimde deliğin etrafında yeterli et kalınlığı (duvar payı) bırakmak parçanın çatlamasını önler.',
      examples: [
        { label: 'Ø20 Merkez Delikli Plaka', desc: 'Merkez eksen çizgileriyle delik gösterimi.', code: 'genislik=80\nyukseklik=60\ndelik=20' },
        { label: 'Küçük Montaj Deliği (Ø12)', desc: 'Cıvata geçiş deliği örneği.', code: 'genislik=70\nyukseklik=50\ndelik=12' }
      ],
      task: '80 × 60 mm ölçülerindeki plakaya merkezde Ø30 mm delik çiz.',
      starter: 'genislik=80\nyukseklik=60\ndelik=20',
      solution: 'genislik=80\nyukseklik=60\ndelik=30',
      hint: 'delik=30 yap.',
      expect: '80×60;30'
    }),
    D({
      title: 'Simetrik Plaka Tasarımı',
      theory: 'Makine parçalarında simetri, montajı kolaylaştırır ve gerilme dağılımını dengeler. Merkez delikli bir flanş veya bağlantı plakası tasarlarken genişlik, yükseklik ve delik çapının orantılı olması gerekir.',
      points: [
        'Yatay ve dikey eksen çizgilerinin kesişimi parçanın simetri merkezidir.',
        'Delik çapının plaka yüksekliğinin yarısını aşmaması yapısal dayanımı korur.'
      ],
      tip: 'Çizimi tamamladıktan sonra genel dış ölçülerin (toplam genişlik ve toplam yükseklik) okunabilir olduğundan emin ol.',
      examples: [
        { label: 'Bağlantı Plakası (100 × 50)', desc: 'Merkezde Ø25 mm delikli plaka.', code: 'genislik=100\nyukseklik=50\ndelik=25' },
        { label: 'Kare Flanş (70 × 70)', desc: 'Eşit kenarlı kare plaka.', code: 'genislik=70\nyukseklik=70\ndelik=24' }
      ],
      task: '120 × 60 mm ölçülerinde, merkezinde Ø20 mm delik bulunan bağlantı plakasını çiz.',
      starter: 'genislik=100\nyukseklik=50\ndelik=25',
      solution: 'genislik=120\nyukseklik=60\ndelik=20',
      hint: 'genislik=120, yukseklik=60, delik=20 yaz.',
      expect: '120×60;20'
    }),
    D({
      title: 'Büyük Ölçekli Gövde ve Et Kalınlığı',
      theory: 'Bir mekanik gövdede delik ile dış kenar arasındaki mesafeye et kalınlığı denir. Örneğin 140 × 80 mm bir plakada Ø40 delik açıldığında üstte ve altta 20’şer mm dayanımlı et kalınlığı kalır.',
      points: [
        'Üst/alt et kalınlığı = `(yükseklik - delik) / 2`.',
        'Çok ince et kalınlığı titreşim veya yük altında parçanın kopmasına yol açar.'
      ],
      tip: 'Delik çapını büyütürken plaka yüksekliğini de orantılı artırmayı unutma.',
      examples: [
        { label: 'Yataklama Plakası (140 × 80)', desc: 'Rulman yuvası için Ø40 merkez delik.', code: 'genislik=140\nyukseklik=80\ndelik=40' }
      ],
      task: '150 × 90 mm plakaya üstte ve altta 25 mm et kalınlığı kalacak şekilde Ø40 delik çiz.',
      starter: 'genislik=140\nyukseklik=80\ndelik=30',
      solution: 'genislik=150\nyukseklik=90\ndelik=40',
      hint: 'genislik=150, yukseklik=90, delik=40 yap.',
      expect: '150×90;40'
    }),
    D({
      title: 'Kare Kapak ve Hassas Merkezleme',
      theory: 'Kare kapaklar ve sensör montaj braketleri dört yönden aynı hizalamayı sunar. Teknik resimde kare kesitlerde hem en hem boy eşit ölçülendirilir (veya □ sembolü kullanılır).',
      points: [
        'Kare parçalarda `genislik = yukseklik` olur.',
        'Merkezdeki delik sensör lensi veya mil geçişi için kullanılır.'
      ],
      tip: 'Standart metrik cıvata/mil çapları (Ø6, Ø8, Ø10, Ø12, Ø16, Ø20) kullanmak hazır parçalarla uyumluluk sağlar.',
      examples: [
        { label: 'Sensör Kapağı (60 × 60)', desc: 'Ø16 mm lens açıklığı.', code: 'genislik=60\nyukseklik=60\ndelik=16' }
      ],
      task: '90 × 90 mm kare kapak ve merkezde Ø36 mm delik çiz.',
      starter: 'genislik=60\nyukseklik=60\ndelik=16',
      solution: 'genislik=90\nyukseklik=90\ndelik=36',
      hint: 'genislik=90, yukseklik=90, delik=36 yaz.',
      expect: '90×90;36'
    })
  ],
  quiz: [
    { q: 'Teknik resimde dairesel bir deliğin çapı hangi sembolle gösterilir?', opts: ['R', 'Ø', '%', '#'], ans: 1, exp: 'Ø (Fi) sembolü çapı, R ise yarıçapı gösterir.' },
    { q: 'ISO teknik resim standartlarında varsayılan ölçü birimi hangisidir?', opts: ['Santimetre (cm)', 'Milimetre (mm)', 'İnç (in)', 'Metre (m)'], ans: 1, exp: 'Makine ve teknik resimde tüm ölçüler aksi belirtilmedikçe milimetre (mm) cinsindendir.' },
    { q: 'Deliğin merkezinden geçen kesik-noktalı çizgi neyi gösterir?', opts: ['Kesme kenarını', 'Merkez eksenini', 'Görünmez yüzeyi', 'Gölgeyi'], ans: 1, exp: 'Kesik-noktalı eksen çizgisi dairesel ve simetrik unsurların merkezini belirtir.' },
    { q: 'Bir yayın veya köşe yuvarlatmanın yarıçapı hangi harfle gösterilir?', opts: ['D', 'Ø', 'R', 'H'], ans: 2, exp: 'Yarıçap (Radius) her zaman R harfiyle belirtilir.' }
  ]
});

/* ===================== 15. FUSION 360 (5 Ders) ===================== */
M({
  id: 'fusion',
  name: 'Fusion 360',
  cat: 'Tasarım & 3B Mühendislik',
  icon: 'F',
  color: '#ce834a',
  desc: 'Eskiz (Sketch), Extrude, parametrik ölçülendirme, hacim hesabı ve 3B baskı parça boyutlandırmayı öğren.',
  mode: 'fusion',
  lessons: [
    D({
      title: 'Eskiz (Sketch) ve Extrude',
      theory: 'Fusion 360’ta katı modelleme iki temel adımla başlar: önce 2B düzlemde kapalı bir eskiz (genişlik × derinlik) çizilir, ardından Extrude (katılaştırma) komutuyla bu profile yükseklik (kalınlık) kazandırılır.',
      points: [
        'Extrude yalnızca tamamen **kapalı** 2B profillerde katı gövde oluşturur.',
        'Fusion 360’ta Extrude kısayolu `E`, yeni eskiz komutu `Create Sketch`tir.',
        'Alt kısımdaki ölçü bandında parçanın toplam hacmi (`mm³`) otomatik hesaplanır.'
      ],
      tip: 'Eskiz çizgilerinin siyah renge dönmesi (fully constrained) tüm ölçülerin sabitlendiğini gösterir.',
      examples: [
        { label: 'İnce Taban Plakası', desc: '60 × 40 mm eskiz, 15 mm Extrude.', code: 'genislik=60\nderinlik=40\nyukseklik=15' },
        { label: 'Yüksek Blok', desc: 'Aynı tabanın 40 mm yükseltilmiş hali.', code: 'genislik=60\nderinlik=40\nyukseklik=40' }
      ],
      task: '60 × 40 mm eskizi 30 mm yüksekliğe Extrude et.',
      starter: 'genislik=60\nderinlik=40\nyukseklik=15',
      solution: 'genislik=60\nderinlik=40\nyukseklik=30',
      hint: 'yukseklik=30 yap.',
      expect: '60×40×30'
    }),
    D({
      title: 'Parametrik Modelleme',
      theory: 'Parametrik CAD sistemlerinin en büyük gücü, tüm boyutların adlandırılmış parametreler (genislik, derinlik, yukseklik) üzerinden yönetilmesidir. Bir parametre güncellendiğinde tüm katı model otomatik olarak yeniden hesaplanır.',
      points: [
        'Fusion 360’ta `Modify → Change Parameters` menüsünden özel parametreler tanımlanır.',
        'Zaman çizelgesi (Timeline) sayesinde eski adımlara dönüp ölçü güncellemek saniyeler sürer.'
      ],
      tip: 'Elektronik kutu tasarlarken duvar kalınlığını `duvar = 2 mm` şeklinde tek bir parametreye bağlamak revizyonları kolaylaştırır.',
      examples: [
        { label: 'Standart Kutu (80 × 50 × 20)', desc: 'Sensör kutusu tabanı.', code: 'genislik=80\nderinlik=50\nyukseklik=20' },
        { label: 'Kompakt Modül (45 × 45 × 25)', desc: 'Kare tabanlı modül gövdesi.', code: 'genislik=45\nderinlik=45\nyukseklik=25' }
      ],
      task: '100 × 60 × 25 mm ölçülerinde parametrik bir blok tasarla.',
      starter: 'genislik=80\nderinlik=50\nyukseklik=20',
      solution: 'genislik=100\nderinlik=60\nyukseklik=25',
      hint: 'genislik=100, derinlik=60, yukseklik=25 yaz.',
      expect: '100×60×25'
    }),
    D({
      title: 'Model Hacmi ve Malzeme Hesabı',
      theory: 'Katı bir prizmanın hacmi genişlik × derinlik × yükseklik (mm³) ile hesaplanır. 1000 mm³ = 1 cm³ eder. Hacim bilgisi 3B yazıcıda harcanacak filament gramajını ve parça ağırlığını (kütle = hacim × yoğunluk) önceden bilmeni sağlar.',
      points: [
        '`25 × 20 × 10 mm = 5000 mm³ = 5 cm³`.',
        'PLA filament yoğunluğu yaklaşık `1.24 g/cm³` olduğundan 5 cm³ dolu parça ~6.2 gram gelir.'
      ],
      tip: 'Gerçek 3B baskıda parçanın içi genelde %15–20 dolulukla (infill) basıldığı için malzeme ve süre ciddi oranda azalır.',
      examples: [
        { label: '4000 mm³ Test Küpü', desc: '20 × 20 × 10 mm kalibrasyon parçası.', code: 'genislik=20\nderinlik=20\nyukseklik=10' },
        { label: '8000 mm³ Küp', desc: '20 × 20 × 20 mm standart XYZ kalibrasyon küpü.', code: 'genislik=20\nderinlik=20\nyukseklik=20' }
      ],
      task: '25 × 20 × 10 mm ölçülerinde tam 5000 mm³ hacimli parça oluştur.',
      starter: 'genislik=20\nderinlik=20\nyukseklik=10',
      solution: 'genislik=25\nderinlik=20\nyukseklik=10',
      hint: 'genislik=25 yap.',
      expect: '25×20×10'
    }),
    D({
      title: 'Arduino / ESP32 Kutu Boyutlandırma',
      theory: 'Elektronik kartlar için muhafaza (enclosure) tasarlarken kartın kendi ölçüsüne ek olarak duvar kalınlığı ve montaj boşluğu (tolerans: ~1–2 mm) eklenir. Örneğin bir Arduino UNO ~69 × 53 mm olduğundan kutusu yaklaşık 76 × 60 × 24 mm planlanır.',
      points: [
        '3B yazıcı parçalarında birbirine geçecek yüzeylerde `0.2–0.4 mm` tolerans (clearance) bırakılır.',
        'USB kablosu ve kablolama için yükseklik payı unutulmamalıdır.'
      ],
      tip: 'Modeli yazdırmadan önce kartın gerçek ölçülerini kumpasla ölçüp 1–2 mm rahatlama payı ekle.',
      examples: [
        { label: 'Arduino UNO Kutusu', desc: '76 × 60 × 24 mm dış ölçülü muhafaza.', code: 'genislik=76\nderinlik=60\nyukseklik=24' },
        { label: 'ESP32 Mini Kutu', desc: '60 × 34 × 22 mm kompakt IoT gövdesi.', code: 'genislik=60\nderinlik=34\nyukseklik=22' }
      ],
      task: '75 × 55 × 25 mm ölçülerinde bir elektronik proje kutusu oluştur.',
      starter: 'genislik=60\nderinlik=40\nyukseklik=20',
      solution: 'genislik=75\nderinlik=55\nyukseklik=25',
      hint: 'genislik=75, derinlik=55, yukseklik=25 yaz.',
      expect: '75×55×25'
    }),
    D({
      title: '3B Baskı İçin Denge ve Oran',
      theory: 'FDM 3B yazıcılarda parçanın tablaya sağlam yapışması için geniş tabanlı ve dengeli oranlar seçilir. Çok dar ve aşırı yüksek parçalar baskı sırasında sallanabilir veya devrilebilir.',
      points: [
        'Geniş taban alanı (`genislik × derinlik`) baskı tutunmasını güçlendirir.',
        'Fusion 360’tan 3B yazıcı dilimleyicisine (Cura, Bambu Studio, PrusaSlicer) model `.STL` veya `.3MF` olarak aktarılır.'
      ],
      tip: '`.3MF` biçimi `.STL`’ye göre hem daha küçük dosya üretir hem de ölçü birimini (mm) eksiksiz korur.',
      examples: [
        { label: 'Telefon Standı Tabanı', desc: '90 × 70 × 12 mm dengeli taban.', code: 'genislik=90\nderinlik=70\nyukseklik=12' }
      ],
      task: '110 × 75 × 15 mm ölçülerinde geniş tabanlı bir masaüstü stand tabanı tasarla.',
      starter: 'genislik=90\nderinlik=70\nyukseklik=12',
      solution: 'genislik=110\nderinlik=75\nyukseklik=15',
      hint: 'genislik=110, derinlik=75, yukseklik=15 yaz.',
      expect: '110×75×15'
    })
  ],
  quiz: [
    { q: 'Fusion 360’ta kapalı bir 2B eskize kalınlık vererek 3B katı oluşturan temel komut hangisidir?', opts: ['Extrude', 'Print', 'Mirror', 'Offset'], ans: 0, exp: 'Extrude (kısayol E) kapalı bir 2B profili 3B katıya dönüştürür.' },
    { q: '20 × 20 × 10 mm ölçülerindeki dolu bir bloğun hacmi kaç mm³ olur?', opts: ['50 mm³', '400 mm³', '4000 mm³', '40000 mm³'], ans: 2, exp: 'Hacim = 20 × 20 × 10 = 4000 mm³ (4 cm³).' },
    { q: '3B yazıcıya aktarmak için kullanılan modern dosya formatı hangisidir?', opts: ['.MP3', '.3MF veya .STL', '.CSS', '.CSV'], ans: 1, exp: 'Dilimleyici yazılımlar 3B modelleri .STL veya .3MF formatında alır.' },
    { q: 'Parametrik modellemenin en büyük avantajı nedir?', opts: ['Sadece renk değiştirir', 'Bir ölçü değişince tüm model otomatik güncellenir', 'İnternetsiz çalışmaz', 'Sadece 2B çizer'], ans: 1, exp: 'Parametreler sayesinde revizyonlar modeli baştan çizmeden saniyeler içinde yapılır.' }
  ]
});

/* ===================== 16. BLENDER (5 Ders) ===================== */
M({
  id: 'blender',
  name: 'Blender',
  cat: 'Tasarım & 3B Mühendislik',
  icon: '3D',
  color: '#dd783d',
  desc: 'Ücretsiz açık kaynak 3B yazılımı Blender’da X-Y-Z eksenlerini, ölçeklendirmeyi ve materyal renklerini kavra.',
  mode: 'blender',
  lessons: [
    D({
      title: '3B Koordinat Sistemi (X, Y, Z) ve Ölçek',
      theory: 'Blender’da her 3B nesne X (sağ-sol), Y (ileri-geri) ve Z (yukarı-aşağı) eksenlerinde konumlanır ve ölçeklenir. Blender’da G taşıma (Grab), R döndürme (Rotate), S ise ölçeklendirme (Scale) kısayoludur.',
      points: [
        'Blender Z-Yukarı (Z-Up) koordinat sistemini kullanır: kırmızı = X, yeşil = Y, mavi = Z.',
        '`S` ardından `X` tuşuna basmak nesneyi yalnızca X ekseninde uzatır.',
        'Kullanılabilir materyal renkleri: `mavi`, `yesil`, `turuncu`, `kirmizi`, `mor`.'
      ],
      tip: 'Nesneyi Object Mode’da ölçekledikten sonra gerçek Blender’da `Ctrl + A → Apply Scale` yapmak modifier hatalarını önler.',
      examples: [
        { label: 'Birim Küp (2 × 2 × 2)', desc: 'Blender’ın meşhur varsayılan küpü.', code: 'x=2\ny=2\nz=2\nrenk=mavi' },
        { label: 'Yatay Kiriş (5 × 2 × 1)', desc: 'X ekseninde uzatılmış blok.', code: 'x=5\ny=2\nz=1\nrenk=turuncu' }
      ],
      task: 'X=4, Y=2, Z=2 ölçülerinde mavi bir 3B blok oluştur.',
      starter: 'x=2\ny=2\nz=2\nrenk=mavi',
      solution: 'x=4\ny=2\nz=2\nrenk=mavi',
      hint: 'x=4 yap.',
      expect: '4×2×2;mavi'
    }),
    D({
      title: 'Z Ekseni ve Dikey Modelleme',
      theory: 'Blender’da Z ekseni dikey yüksekliği belirler. Z değerini artırmak bir küpü kuleye veya sütuna, azaltmak ise düz bir platforma veya zemine dönüştürür.',
      points: [
        'Kısayol: `S` → `Z` dikey ölçekleme, `G` → `Z` yukarı/aşağı taşıma yapar.',
        'Z değerini küçük tutup X ve Y’yi büyütmek oyun sahnesi zemini oluşturur.'
      ],
      tip: 'Sayısal klavyeden `1` (Ön), `3` (Sağ), `7` (Üst) tuşlarıyla ortografik görünümlere hızla geçebilirsin.',
      examples: [
        { label: 'Yeşil Sütun', desc: 'Z=4.5 ile yükseltilmiş kolon.', code: 'x=2\ny=2\nz=4.5\nrenk=yesil' },
        { label: 'Geniş Platform', desc: 'Z=0.8 ile alçak sahne zemini.', code: 'x=6\ny=6\nz=0.8\nrenk=mavi' }
      ],
      task: 'X=2, Y=2, Z=5 ölçülerinde yeşil bir sütun oluştur.',
      starter: 'x=2\ny=2\nz=2\nrenk=yesil',
      solution: 'x=2\ny=2\nz=5\nrenk=yesil',
      hint: 'z=5 yap.',
      expect: '2×2×5;yesil'
    }),
    D({
      title: 'Materyal ve Temel Renk (Base Color)',
      theory: 'Bir 3B modelin yüzey görünümü (renk, parlaklık, metaliklik, pürüzlülük) Materyal (Principled BSDF) üzerinden belirlenir. Base Color ışığın yüzeyden yansıyan temel rengini tanımlar.',
      points: [
        'Roughness (pürüzlülük) `0`’a yaklaştıkça ayna gibi parlak, `1`’e yaklaştıkça mat görünür.',
        'Metallic `1` yapıldığında yüzey metalik yansıma kazanır.'
      ],
      tip: 'Aynı sahnede birden fazla nesneye tek bir materyal atarsan, rengi değiştirdiğinde tüm nesneler anında güncellenir.',
      examples: [
        { label: 'Turuncu Materyal', desc: 'Sıcak vurgu renginde blok.', code: 'x=3\ny=2\nz=2\nrenk=turuncu' },
        { label: 'Mor Materyal', desc: 'Oyun objesi için mor yüzey.', code: 'x=3\ny=3\nz=2\nrenk=mor' }
      ],
      task: 'X=3, Y=2, Z=2 ölçülerindeki modelin materyal rengini turuncu yap.',
      starter: 'x=3\ny=2\nz=2\nrenk=mavi',
      solution: 'x=3\ny=2\nz=2\nrenk=turuncu',
      hint: 'renk=turuncu yaz.',
      expect: '3×2×2;turuncu'
    }),
    D({
      title: 'Mimari Duvar ve Blok Oranları',
      theory: 'Low-poly oyun tasarımı ve mimari görselleştirmede binalar basit prizmaların doğru oranlanmasıyla başlar (blocking aşaması). İnce bir duvar oluşturmak için bir eksen küçük, diğer iki eksen büyük seçilir.',
      points: [
        'Önce kaba oranları (`blocking`) kurmak, detaylara geçmeden sahne dengesini görmeni sağlar.',
        'Y=1, X=6, Z=3 ölçüleri temiz bir duvar modülü üretir.'
      ],
      tip: 'Modüler sahne parçalarını tam sayı birimlerle (1, 2, 4 birim) kurmak parçaların ızgaraya kusursuz oturmasını sağlar.',
      examples: [
        { label: 'Duvar Modülü', desc: 'X=6, Y=1, Z=3 mimari panel.', code: 'x=6\ny=1\nz=3\nrenk=kirmizi' }
      ],
      task: 'X=6, Y=1, Z=3 ölçülerinde kırmızı bir duvar modülü oluştur.',
      starter: 'x=3\ny=2\nz=2\nrenk=mavi',
      solution: 'x=6\ny=1\nz=3\nrenk=kirmizi',
      hint: 'x=6, y=1, z=3, renk=kirmizi yaz.',
      expect: '6×1×3;kirmizi'
    }),
    D({
      title: 'Kule ve Oyun Sahnesi Ögesi',
      theory: 'Üç eksenin tamamını ve materyal rengini birleştirerek belirgin siluete sahip bir oyun sahnesi kulesi veya yapı taşı tasarlayalım.',
      points: [
        'Kare taban (`x=3`, `y=3`) ve yüksek gövde (`z=6`) belirgin bir kule formu verir.',
        'Render motoru olarak Blender’da gerçek zamanlı `EEVEE` veya fotogerçekçi ışın izlemeli `Cycles` seçilir.'
      ],
      tip: 'Hızlı önizleme için EEVEE, gerçekçi cam ve gölge yansımaları için Cycles render motorunu kullan.',
      examples: [
        { label: 'Gözetleme Kulesi', desc: '3 × 3 × 6 mor kule.', code: 'x=3\ny=3\nz=6\nrenk=mor' }
      ],
      task: 'X=3, Y=3, Z=6 ölçülerinde mor renkli bir kule modeli oluştur.',
      starter: 'x=2\ny=2\nz=4\nrenk=mavi',
      solution: 'x=3\ny=3\nz=6\nrenk=mor',
      hint: 'x=3, y=3, z=6, renk=mor yaz.',
      expect: '3×3×6;mor'
    })
  ],
  quiz: [
    { q: 'Blender’da bir nesnenin dikey yüksekliğini hangi eksen temsil eder?', opts: ['X', 'Y', 'Z', 'W'], ans: 2, exp: 'Blender Z-Up koordinat sistemini kullanır; Z dikey eksendir.' },
    { q: 'Blender’da nesneyi ölçeklendirmek (Scale) için hangi kısayol tuşu kullanılır?', opts: ['G', 'R', 'S', 'E'], ans: 2, exp: 'S ölçeklendirir (Scale), G taşır (Grab), R döndürür (Rotate).' },
    { q: 'Principled BSDF materyalinde yüzeyin temel rengini hangi alan belirler?', opts: ['Roughness', 'Base Color', 'Alpha', 'Scale'], ans: 1, exp: 'Base Color malzemenin ana yüzey rengidir.' },
    { q: 'Blender’ın fotogerçekçi ışın izleme (ray-tracing) render motoru hangisidir?', opts: ['Cycles', 'Photoshop', 'HTML5', 'SQL'], ans: 0, exp: 'Cycles fizik tabanlı ışın izleme, EEVEE ise gerçek zamanlı render motorudur.' }
  ]
});

/* ===================== 17. PHOTOSHOP (5 Ders) ===================== */
M({
  id: 'photoshop',
  name: 'Photoshop',
  cat: 'Tasarım & 3B Mühendislik',
  icon: 'Ps',
  color: '#297cb8',
  desc: 'Katman (Layer) mantığını, opaklığı, parlaklık, kontrast ve renk tonlama tekniklerini canlı görsel üzerinde öğren.',
  mode: 'photoshop',
  lessons: [
    D({
      title: 'Katman (Layer) Mantığı ve Opaklık',
      theory: 'Dijital tasarımın kalbi katmanlardır (Layers): şeffaf asetat kâğıtlarını üst üste koymak gibi düşünebilirsin. Her katman diğerini bozmadan düzenlenir. Opaklık (Opacity) %100 iken üst katman tamamen örtücüdür; %0’a indikçe saydamlaşır ve alttaki manzara görünür olur.',
      points: [
        'Opaklık `%100` = tamamen opak, `%50` = yarı saydam, `%0` = tamamen görünmez.',
        'Yıkıcı olmayan düzenleme (non-destructive editing) için her yeni öğeyi ayrı katmana ekle.',
        'Kullanılabilir katman renkleri: `mavi`, `yesil`, `turuncu`, `kirmizi`, `mor`.'
      ],
      tip: 'Katmanlara "ArkaPlan", "RenkTon", "Baslik" gibi isimler vermek karmaşık afişlerde kaybolmanı engeller.',
      examples: [
        { label: 'Tam Opak Üst Katman (%100)', desc: 'Üstteki mavi katman alttaki görüntüyü tamamen örter.', code: 'opaklik=100\nparlaklik=100\nrenk=mavi' },
        { label: 'Yarı Saydam Tonlama (%45)', desc: 'Alttaki manzara mavi tonla harmanlanır.', code: 'opaklik=45\nparlaklik=100\nrenk=mavi' }
      ],
      task: 'Mavi üst katmanın opaklığını %50 yap (parlaklık 100 kalsın).',
      starter: 'opaklik=100\nparlaklik=100\nrenk=mavi',
      solution: 'opaklik=50\nparlaklik=100\nrenk=mavi',
      hint: 'opaklik=50 yap.',
      expect: '50;100;100;mavi'
    }),
    D({
      title: 'Parlaklık (Brightness) Ayarı',
      theory: 'Parlaklık ayarı fotoğrafın genel ışık düzeyini yönetir. %100 orijinal (değiştirilmemiş) pozlamadır. %100’ün altındaki değerler görüntüyü karartıp gece/dramatik atmosfer verir; %100’ün üzeri aydınlık ve ferah bir görünüm oluşturur.',
      points: [
        '`parlaklik=100` nötr değerdir.',
        'Aşırı yüksek parlaklık (`180+`) açık tonlardaki detayların beyazlaşarak kaybolmasına (patlama) yol açar.',
        'Photoshop’ta `Image → Adjustments → Brightness/Contrast` veya Ayar Katmanı kullanılır.'
      ],
      tip: 'Parlaklık değişikliklerini doğrudan katmana değil **Adjustment Layer (Ayar Katmanı)** olarak eklemek sonradan geri almayı kolaylaştırır.',
      examples: [
        { label: 'Aydınlık Gün Işığı (%135)', desc: 'Canlı ve parlak manzara.', code: 'opaklik=15\nparlaklik=135\nrenk=turuncu' },
        { label: 'Karanlık Akşam Atmosferi (%65)', desc: 'Düşük parlaklıkta akşam havası.', code: 'opaklik=25\nparlaklik=65\nrenk=mavi' }
      ],
      task: 'Opaklık 20, renk mavi iken parlaklığı %130 yap.',
      starter: 'opaklik=20\nparlaklik=100\nrenk=mavi',
      solution: 'opaklik=20\nparlaklik=130\nrenk=mavi',
      hint: 'parlaklik=130 yap.',
      expect: '20;130;100;mavi'
    }),
    D({
      title: 'Renkli Üst Katman ve Atmosfer',
      theory: 'Fotoğrafların üzerine düşük opaklıkta (%20–%45) renkli bir üst katman koymak (Color Overlay / Tint) görsele bütünlüklü bir renk atmosferi kazandırır. Turuncu gün batımı sıcaklığı, mavi soğuk/teknolojik etki, yeşil ise doğa hissi verir.',
      points: [
        'Web afişlerinde fotoğrafın üzerine yazı yazmadan önce hafif koyu veya marka rengi katman eklemek metin okunabilirliğini artırır.',
        'Sıcak renkler (turuncu, kırmızı) enerji; soğuk renkler (mavi, yeşil) güven ve dinginlik hissettirir.'
      ],
      tip: 'Afiş üzerinde beyaz başlık kullanacaksan arka plan fotoğrafına %35–50 koyu veya mavi/yeşil katman çek.',
      examples: [
        { label: 'Gün Batımı Sıcaklığı', desc: '%35 turuncu katmanla altın saat etkisi.', code: 'opaklik=35\nparlaklik=105\nrenk=turuncu' },
        { label: 'Doğa Tonu', desc: '%30 yeşil katman.', code: 'opaklik=30\nparlaklik=100\nrenk=yesil' }
      ],
      task: 'Yeşil üst katmanı %40 opaklık ve %100 parlaklıkta uygula.',
      starter: 'opaklik=60\nparlaklik=100\nrenk=turuncu',
      solution: 'opaklik=40\nparlaklik=100\nrenk=yesil',
      hint: 'opaklik=40 ve renk=yesil yap.',
      expect: '40;100;100;yesil'
    }),
    D({
      title: 'Kontrast (Contrast) Dengesi',
      theory: 'Kontrast, bir görseldeki en aydınlık alanlarla en karanlık alanlar arasındaki farktır. Kontrastı artırmak (ör. %125) renkleri daha canlı ve keskin yapar; düşürmek (%75) ise soluk, vintage/pastel bir etki üretir.',
      points: [
        '`kontrast=100` değişiklik yapılmamış orijinal değerdir.',
        'Sosyal medya ve afiş tasarımlarında hafif yüksek kontrast (`115`–`130`) dikkat çeker.',
        'Çok yüksek kontrast gölgelerdeki ayrıntıları siyaha gömer.'
      ],
      tip: 'Kontrastı ve parlaklığı birlikte küçük adımlarla (`±15`) ayarlamak doğal sonuç verir.',
      examples: [
        { label: 'Canlı Yüksek Kontrast (%135)', desc: 'Keskin ve derinlikli görünüm.', code: 'opaklik=20\nparlaklik=105\nkontrast=135\nrenk=mavi' },
        { label: 'Pastel / Düşük Kontrast (%70)', desc: 'Yumuşak mat görünüm.', code: 'opaklik=25\nparlaklik=105\nkontrast=70\nrenk=turuncu' }
      ],
      task: 'opaklik=20, parlaklik=100, kontrast=130 ve renk=mavi ayarlarıyla canlı bir görsel oluştur.',
      starter: 'opaklik=20\nparlaklik=100\nkontrast=100\nrenk=mavi',
      solution: 'opaklik=20\nparlaklik=100\nkontrast=130\nrenk=mavi',
      hint: 'kontrast=130 yap.',
      expect: '20;100;130;mavi'
    }),
    D({
      title: 'Afiş Renk Tonlaması (Color Grading)',
      theory: 'Profesyonel afişlerde opaklık, parlaklık, kontrast ve marka rengi bir arada dengelenir. Örneğin bir teknoloji etkinliği kapağında hafif mor/mavi ton, %110 parlaklık ve %120 kontrast modern bir görsel kimlik oluşturur.',
      points: [
        'Baskı için `CMYK` (300 DPI), web ve ekran için `RGB` (72–144 PPI) renk modu seçilir.',
        'Kaynak dosyayı katmanları kaybetmemek için `.PSD`, web paylaşımı için `.PNG` veya `.WEBP` kaydet.'
      ],
      tip: 'Web sitesi görsellerinde `.WEBP` biçimi `.PNG`’ye kıyasla çok daha hızlı yüklenir.',
      examples: [
        { label: 'Teknoloji Etkinlik Kapağı', desc: 'Mor tonlu, yüksek kontrastlı kapak.', code: 'opaklik=35\nparlaklik=110\nkontrast=120\nrenk=mor' }
      ],
      task: 'opaklik=30, parlaklik=115, kontrast=125 ve renk=mor ayarlarıyla etkinlik afiş tonlamasını hazırla.',
      starter: 'opaklik=50\nparlaklik=100\nkontrast=100\nrenk=mavi',
      solution: 'opaklik=30\nparlaklik=115\nkontrast=125\nrenk=mor',
      hint: 'opaklik=30, parlaklik=115, kontrast=125, renk=mor yaz.',
      expect: '30;115;125;mor'
    })
  ],
  quiz: [
    { q: 'Üst katmanın opaklığı %0 yapıldığında nasıl görünür?', opts: ['Tam görünür', 'Tamamen görünmez (saydam)', 'Daha parlak', 'Siyah beyaz'], ans: 1, exp: '%0 opaklık katmanı tamamen saydam hale getirir.' },
    { q: 'Bir görseldeki en açık ve en koyu tonlar arasındaki farkı hangi ayar kontrol eder?', opts: ['Opaklık', 'Kontrast', 'Çözünürlük', 'Kırpma'], ans: 1, exp: 'Kontrast açık ve koyu tonlar arasındaki ayrımı belirler.' },
    { q: 'Web siteleri ve dijital ekranlar için hangi renk modu kullanılır?', opts: ['CMYK', 'RGB', 'Pantone', 'Grayscale'], ans: 1, exp: 'Ekranlar ışığı Kırmızı-Yeşil-Mavi (RGB) olarak üretir; CMYK matbaa baskısı içindir.' },
    { q: 'Katmanları kaybetmeden düzenlemeye devam edebilmek için çalışma hangi dosya türünde saklanır?', opts: ['.JPG', '.PSD', '.TXT', '.MP4'], ans: 1, exp: '.PSD (Photoshop Document) tüm katmanları, maskeleri ve ayarları korur.' }
  ]
});
