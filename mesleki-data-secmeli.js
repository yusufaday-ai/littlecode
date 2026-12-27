// LittleCode — Mesleki Derslerim: Seçmeli Dersler (4 Ders, 18 Öğrenme Birimi, 109 Kazanım)
window.MESLEKI_COURSES = window.MESLEKI_COURSES || [];

window.MESLEKI_COURSES.push(
  // ==================== 1. WEB PROGRAMCILIĞI (36 KAZANIM) ====================
  {
    id: 'web-programciligi',
    title: 'Web Programcılığı',
    grade: 'Seçmeli',
    hours: '3 Saat/Hafta',
    defaultMode: 'php',
    icon: '🐘',
    color: '#4f46e5',
    proUrl: 'index.html#/sql/1',
    desc: 'PHP sunucu taraflı programlama, karar/döngü yapıları, diziler, fonksiyonlar, HTML formları, istisna yönetimi, dosya/oturum işlemleri ve MySQL veri tabanı uygulamaları.',
    items: [
      {
        unit: 'ETKİLEŞİM VE VERİ YÖNETİMİ (PHP)',
        kazanim: 'PHP’ nin özelliklerini ve diğer programlama dillerinden farklarını açıklar.',
        topics: [
          '1.1. PHP DİLİ VE ÖZELLİKLERİ',
          '1.1.1. PHP Programlama Dilinin Yapısı',
          '1.1.2. PHP Dilinin Avantajları Ve Dezavantajları'
        ],
        mode: 'php',
        theory: '**PHP (Hypertext Preprocessor)**, dinamik web uygulamaları ve REST API’ler geliştirmek için tasarlanmış, açık kaynak kodlu ve **sunucu taraflı (server-side)** çalışan bir betik dilidir. Tarayıcıda çalışan JavaScript’ten farklı olarak PHP kodları web sunucusunda yorumlanır ve istemciye yalnızca üretilen HTML/JSON çıktısı gönderilir; kaynak kod sunucuda gizli kalır. Modern **PHP 8.x** sürümleri; JIT derleyici performans artışları, katı tip bildirimleri (`int`, `string`, `float`), `match` ifadesi ve `??` (null coalescing) operatörüyle güçlü, güvenli ve kurumsal ölçekli geliştirmeyi destekler.',
        points: [
          'PHP blokları `<?php ... ?>` etiketleri arasına yazılır ve her ifade `;` (noktalı virgül) ile sonlandırılır.',
          'Windows, Linux ve macOS ortamlarında Apache, Nginx ve PHP-FPM ile platform bağımsız çalışır.',
          '**Modern PHP 8.x** sürümleri tip güvenliği (`int`, `string`, `float`), `match` ifadesi ve yüksek performanslı bellek yönetimi sunar.',
          'Açık kaynaklı ekosistemi (Composer, Laravel, WordPress) ve PDO üzerinden MySQL/PostgreSQL entegrasyonu en büyük avantajlarıdır.'
        ],
        tip: 'Sınavlarda sık sorulan fark: HTML/CSS/JavaScript istemci (tarayıcı) tarafında, PHP ise **sunucu tarafında** yorumlanır; bu nedenle tarayıcıda "Sayfa Kaynağını Görüntüle" dediğinde PHP kodları görünmez.',
        example: '<?php\n$dil = "PHP";\n$tip = "Sunucu Tarafli";\necho $dil . " bir " . $tip . " dildir.";\n?>',
        exampleOut: 'PHP bir Sunucu Tarafli dildir.',
        task: '`$ders` değişkenine `"Web Programciligi"` değerini ata ve `echo` ile `"Ders: Web Programciligi"` çıktısını üret.',
        starter: '<?php\n$ders = "PHP";\necho "Ders: " . $ders;\n?>',
        solution: '<?php\n$ders = "Web Programciligi";\necho "Ders: " . $ders;\n?>',
        hint: '`$ders` değişkenini `"Web Programciligi"` yapıp `echo "Ders: " . $ders;` satırıyla yazdır.',
        check: { contains: ['$ders', 'echo'], outContains: ['Ders: Web Programciligi'] },
        eval: [
          {
            q: 'PHP programlama dilinin temel çalışma ortamı aşağıdakilerden hangisidir?',
            opts: ['Yalnızca tarayıcı (istemci) tarafında çalışır', 'Sunucu tarafında (server-side) yorumlanıp çıktı üretir', 'Sadece mobil cihazlarda derlenir', 'Yalnızca masaüstü işletim sistemi çekirdeğinde çalışır'],
            ans: 1,
            exp: 'PHP sunucu taraflı bir betik dilidir; sunucuda işlenerek tarayıcıya saf HTML veya veri çıktısı gönderir.'
          },
          {
            q: 'Bir PHP kod bloğu standart olarak hangi etiketlerle açılıp kapatılır?',
            opts: ['<script> ... </script>', '<php> ... </php>', '<?php ... ?>', '{{php ... }}'],
            ans: 2,
            exp: 'Standart PHP kod blokları `<?php` ile başlar ve `?>` ile sona erer.'
          },
          {
            q: 'Bir web kullanıcısı tarayıcıda "Sayfa Kaynağını Görüntüle" dediğinde PHP kaynak kodlarını neden göremez?',
            opts: ['PHP kodları tarayıcı tarafından gizli renklerle boyanır', 'PHP kodları web sunucusunda işlenir ve tarayıcıya yalnızca ürettiği HTML/metin çıktısı gönderilir', 'PHP yalnızca resim dosyaları üretir', 'Tarayıcılar PHP dosyasını indirir ama açmaz'],
            ans: 1,
            exp: 'PHP sunucu taraflı (server-side) çalışır; sunucu kodu çalıştırıp elde ettiği saf HTML çıktısını HTTP yanıtı olarak tarayıcıya yollar.'
          }
        ]
      },
      {
        unit: 'ETKİLEŞİM VE VERİ YÖNETİMİ (PHP)',
        kazanim: 'PHP ve gerekli bileşenleri bilgisayarına kurar.',
        topics: [
          '1.2. PHP KURULUMU',
          '1.2.1. Apache, PHP ve MySQL Kurulum Adımları'
        ],
        mode: 'php',
        theory: 'PHP kodlarını kendi bilgisayarında (yerel geliştirme ortamında) çalıştırabilmek için HTTP isteklerini karşılayan bir **web sunucusu (Apache veya Nginx)**, **PHP 8 yorumlayıcısı** ve veri tabanı uygulamaları için **MySQL/MariaDB** gerekir. Bu bileşenleri ayrı ayrı yapılandırmak yerine **XAMPP**, **WAMP**, **Laragon** veya **MAMP** gibi tümleşik paketlerle `localhost` ortamı dakikalar içinde kurulabilir; ayrıca PHP CLI üzerinden `php -S localhost:8000` komutuyla yerleşik test sunucusu da başlatılabilir.',
        points: [
          '**Apache** HTTP isteklerini varsayılan `80` (HTTPS `443`) portundan karşılar; **MySQL/MariaDB** varsayılan `3306` portunda çalışır.',
          'XAMPP kurulumunda projeler `htdocs` klasörüne kaydedilir ve tarayıcıda `http://localhost/proje` adresinden görüntülenir.',
          'Kurulum ve aktif eklentileri (PDO, mbstring, GD) doğrulamak için geliştirme ortamında `phpinfo()` fonksiyonu kullanılır.',
          'Yapılandırma dosyası **`php.ini`** üzerinden zaman aşımı, maksimum dosya yükleme boyutu ve hata raporlama düzeyi ayarlanır.'
        ],
        tip: 'Apache başlamıyorsa `80` veya `443` portu başka bir uygulama tarafından kullanılıyor olabilir; port ayarını `8080` yaparak çakışmayı çözebilirsin.',
        example: '<?php\n$sunucu = "Apache";\n$port = 80;\necho $sunucu . " yerel sunucusu " . $port . " portunda hazir.";\n?>',
        exampleOut: 'Apache yerel sunucusu 80 portunda hazir.',
        task: '`$paket` değişkenine `"XAMPP"`, `$dizin` değişkenine `"htdocs"` atayıp `echo` ile `"XAMPP klasoru: htdocs"` yazdır.',
        starter: '<?php\n$paket = "Apache";\n$dizin = "www";\necho $paket . " klasoru: " . $dizin;\n?>',
        solution: '<?php\n$paket = "XAMPP";\n$dizin = "htdocs";\necho $paket . " klasoru: " . $dizin;\n?>',
        hint: '`$paket = "XAMPP";` ve `$dizin = "htdocs";` şeklinde güncelleyip birleştir.',
        check: { contains: ['XAMPP', 'htdocs'], outContains: ['XAMPP klasoru: htdocs'] },
        eval: [
          {
            q: 'XAMPP yerel sunucu paketinde geliştirilen PHP dosyaları varsayılan olarak hangi klasöre yerleştirilir?',
            opts: ['system32', 'htdocs', 'drivers', 'temp'],
            ans: 1,
            exp: 'XAMPP kurulumunda web kök dizini `htdocs` klasörüdür; buradaki dosyalar `http://localhost/` üzerinden erişilir.'
          },
          {
            q: 'Yerel PHP geliştirme ortamında HTTP isteklerini karşılayan temel web sunucusu bileşeni hangisidir?',
            opts: ['Apache', 'Notepad', 'WinRAR', 'Paint'],
            ans: 0,
            exp: 'Apache HTTP Server, tarayıcıdan gelen istekleri alıp PHP yorumlayıcısına ileten web sunucusu yazılımıdır.'
          }
        ]
      },
      {
        unit: 'ETKİLEŞİM VE VERİ YÖNETİMİ (PHP)',
        kazanim: 'PHP ile farklı türde değişken tanımlar.',
        topics: [
          '1.3. DEĞİŞKEN VE SABİTLER',
          '1.3.1. Primatif Veri Tipleri Ve Primatif Olmayan Veri Tipleri',
          '1.3.2. Boolean, İnteger, Float, String, Null, Array, Object Veri Tipleri'
        ],
        mode: 'php',
        theory: 'PHP’de tüm değişkenler `$` işaretiyle başlar ve **dinamik tipli** yapıdadır; yani veri tipi atanan değere göre otomatik belirlenir. Temel (skaler/primitif) veri tipleri **String** (metin), **Integer** (tam sayı), **Float** (ondalıklı sayı), **Boolean** (`true`/`false`) ve **Null** iken; **Array** (dizi) ve **Object** (nesne) bileşik veri tipleridir. Modern **PHP 8**’de fonksiyon parametre ve dönüşlerinde açık tip bildirimleri (`int`, `string`, `float`, `bool`) ile tanımsız/boş değer kontrolünde **`??` (null coalescing)** operatörü (`$ad = $girdi ?? "Misafir";`) güvenliği ve okunabilirliği artırır.',
        points: [
          'Değişken adları harf veya `_` ile başlamalı, rakam/boşluk içermemeli ve büyük-küçük harf duyarlıdır (`$not` ≠ `$Not`).',
          'PHP’de metin birleştirme `+` yerine `.` (nokta) operatörü ile yapılır; değişmeyen değerler `const` veya `define()` ile sabitlenir.',
          '`var_dump($degisken)` ve `gettype($degisken)` değişkenin hem veri tipini hem değerini hata ayıklama sırasında gösterir.',
          '**PHP 8 Tip Güvenliği & `??`:** Açık tip bildirimleri (`int`, `string`, `float`) tip hatalarını erken yakalar; `??` operatörü `null` değerler için güvenli varsayılan atar.'
        ],
        tip: 'PHP’de değişken adlarında boşluk veya Türkçe karakter kullanmamak taşınabilirlik ve hatasız çalışma açısından en iyi uygulamadır.',
        example: '<?php\n$ad = "Deniz";\n$yas = 17;\n$ortalama = 89.5;\necho $ad . " | Yas: " . $yas . " | Ort: " . $ortalama;\n?>',
        exampleOut: 'Deniz | Yas: 17 | Ort: 89.5',
        task: '`$urun` (String: `"Klavye"`), `$adet` (Integer: `3`) ve `$fiyat` (Float: `450.5`) değişkenlerini tanımla, toplam tutarı hesaplayıp `echo` ile `"Klavye toplam: 1351.5"` yazdır.',
        starter: '<?php\n$urun = "Fare";\n$adet = 2;\n$fiyat = 200.5;\n$toplam = $adet * $fiyat;\necho $urun . " toplam: " . $toplam;\n?>',
        solution: '<?php\n$urun = "Klavye";\n$adet = 3;\n$fiyat = 450.5;\n$toplam = $adet * $fiyat;\necho $urun . " toplam: " . $toplam;\n?>',
        hint: '`$urun = "Klavye";`, `$adet = 3;`, `$fiyat = 450.5;` yapıp `$adet * $fiyat` sonucunu yazdır.',
        check: { contains: ['$urun', '$adet', '$fiyat'], outContains: ['Klavye toplam: 1351.5'] },
        eval: [
          {
            q: 'Aşağıdakilerden hangisi PHP’de geçerli bir değişken tanımlamasıdır?',
            opts: ['$1ogrenci = "Ali";', '$ogrenci_adi = "Ali";', 'ogrenci = "Ali";', '$ogrenci adi = "Ali";'],
            ans: 1,
            exp: 'PHP değişkenleri `$` ile başlar, rakamla başlayamaz ve boşluk içeremez; `$ogrenci_adi` geçerlidir.'
          },
          {
            q: 'Aşağıdaki veri tiplerinden hangisi PHP’de bileşik (primitif olmayan) veri tipidir?',
            opts: ['Integer', 'Float', 'Array', 'Boolean'],
            ans: 2,
            exp: 'Array (dizi) ve Object (nesne) birden fazla değeri bir arada tutabilen bileşik veri tipleridir.'
          },
          {
            q: 'PHP’de `$kullanici = $_GET["ad"] ?? "Misafir";` satırındaki `??` (null coalescing) operatörü ne işe yarar?',
            opts: ['İki sayıyı çarpar', 'Sol taraf tanımsız veya `null` ise sağdaki varsayılan değeri (`"Misafir"`) atar', 'Değişkeni siler', 'Veri tabanına bağlanır'],
            ans: 1,
            exp: '`??` operatörü değişken mevcut ve `null` değilse kendi değerini, aksi hâlde güvenli varsayılan değeri döndürür.'
          }
        ]
      },
      {
        unit: 'KARAR VE DÖNGÜ YAPILARI',
        kazanim: 'Mantıksal operatörleri kullanır.',
        topics: [
          '2.1. MANTIKSAL OPERATÖRLER',
          '2.1.1. Ve (AND) Operatörü',
          '2.1.2. Veya (OR ) Operatörü',
          '2.1.3. XOR Operatörü',
          '2.1.4. Değil (NOT) Operatörü',
          '2.1.5. Mantıksal Operatörlerin Doğruluk Tablosu'
        ],
        mode: 'php',
        theory: 'Mantıksal operatörler birden fazla karşılaştırma koşulunu birleştirerek tek bir doğru/yanlış (Boolean) karar üretir ve yetkilendirme, form doğrulama veya iş kuralı denetimlerinin temelini oluşturur. PHP’de **VE (`&&` / `and`)** tüm koşullar doğruysa, **VEYA (`||` / `or`)** en az bir koşul doğruysa, **XOR (`xor`)** yalnızca koşullardan biri doğruysa `true` döner; **DEĞİL (`!`)** ise mantıksal sonucu tersine çevirir. Ayrıca PHP, kısa devre (short-circuit) değerlendirmesiyle ilk ifade sonucu kesinleştirdiğinde ikinci ifadeyi gereksiz yere çalıştırmaz.',
        points: [
          '`&&` (VE) operatöründe iki ifadeden biri bile yanlışsa sonuç `false` olur; `||` (VEYA) operatöründe en az biri doğruysa `true` döner.',
          '`xor` (Özel Veya) iki koşul birbirinden farklıysa `true`, ikisi de doğru veya ikisi de yanlışsa `false` döndürür.',
          '`&&` ve `||` operatörleri atama (`=`) operatöründen yüksek önceliklidir; `and` ve `or` ise `=` operatöründen düşük önceliklidir.',
          'Değer ve veri tipini birlikte karşılaştırmak için `==` yerine katı eşitlik (`===`) ve katı eşitsizlik (`!==`) kullanılması önerilir.'
        ],
        tip: 'Doğruluk tablosunu akılda tutmak için: `&&` çarpma gibi (1×0=0), `||` toplama gibi (1+0=1) davranır.',
        example: '<?php\n$notu = 75;\n$devamsizlik = 3;\nif ($notu >= 50 && $devamsizlik < 10) {\n  echo "Basarili";\n} else {\n  echo "Basarisiz";\n}\n?>',
        exampleOut: 'Basarili',
        task: '`$yas = 20;` ve `$ehliyet = 1;` için `&&` operatörüyle yaş 18 veya üzeri VE ehliyet 1 ise `"Arac kullanabilir"`, değilse `"Kullanamaz"` yazdır.',
        starter: '<?php\n$yas = 16;\n$ehliyet = 1;\nif ($yas >= 18 && $ehliyet == 1) {\n  echo "Arac kullanabilir";\n} else {\n  echo "Kullanamaz";\n}\n?>',
        solution: '<?php\n$yas = 20;\n$ehliyet = 1;\nif ($yas >= 18 && $ehliyet == 1) {\n  echo "Arac kullanabilir";\n} else {\n  echo "Kullanamaz";\n}\n?>',
        hint: '`$yas` değerini `20` yaparak iki koşulun da `&&` ile doğru olmasını sağla.',
        check: { contains: ['&&', 'if'], outContains: ['Arac kullanabilir'] },
        eval: [
          {
            q: '`$a = 10; $b = 5;` iken `($a > 8 && $b > 8)` ifadesinin mantıksal sonucu nedir?',
            opts: ['true', 'false', '10', 'Hata verir'],
            ans: 1,
            exp: 'İlk koşul doğru (`10 > 8`), ikinci koşul yanlış (`5 > 8`) olduğu için `&&` (VE) sonucu `false` olur.'
          },
          {
            q: 'İki koşuldan yalnızca birinin doğru olduğu durumda `true`, ikisi de doğru veya ikisi de yanlışken `false` döndüren operatör hangisidir?',
            opts: ['&& (AND)', '|| (OR)', 'xor (Özel Veya)', '== (Eşitlik)'],
            ans: 2,
            exp: '`xor` operatörü yalnızca iki koşul birbirinden farklı (biri doğru, biri yanlış) olduğunda `true` döndürür.'
          }
        ]
      },
      {
        unit: 'KARAR VE DÖNGÜ YAPILARI',
        kazanim: 'Karar kontrol deyimlerini kullanır.',
        topics: [
          '2.2. KARAR KONTROL DEYİMLERİ',
          '2.2.1. If-else Kontrol Deyimi',
          '2.2.2. Switch-Case Kontrol Deyimi'
        ],
        mode: 'php',
        theory: 'Karar kontrol deyimleri, PHP uygulamasının akışını çalışma anındaki koşullara göre farklı yollara yönlendirir. Aralık ve çoklu mantıksal değerlendirmeler için **`if / elseif / else`**, tek bir değişkenin belirli sabit değerlerle eşleştirilmesinde ise **`switch-case`** yapısı kullanılır. Modern **PHP 8** ile dile eklenen **`match` ifadesi**, `switch`’e kıyasla `break` gerektirmez, katı karşılaştırma (`===`) uygular ve doğrudan bir sonuç değeri döndürerek (`$mesaj = match($kod) { 200 => "Tamam", 404 => "Bulunamadi", default => "Hata" };`) daha temiz ve güvenli karar blokları oluşturur.',
        points: [
          '`if (koşul) { ... } elseif (...) { ... } else { ... }` aralık (`$puan >= 85`) ve bileşik koşullar için en esnek yapıdır.',
          '`switch-case` içinde her `case` bloğu `break;` ile kapatılmazsa sonraki `case` blokları da koşulsuz çalışır (fall-through).',
          '**PHP 8 `match` ifadesi:** `break` unutma hatasını ortadan kaldırır, tip güvenli (`===`) eşleştirme yapar ve doğrudan değer döndürür.',
          'Kısa ikili atamalarda üçlü operatör (`$durum = $not >= 50 ? "Gecti" : "Kaldi";`) ve boş değer için `??` operatörü pratik kullanım sağlar.'
        ],
        tip: 'Koşul içinde karşılaştırma için çift eşittir (`==`) kullan; tek eşittir (`=`) değer ataması yapar ve beklenmedik sonuçlara yol açar.',
        example: '<?php\n$puan = 88;\nif ($puan >= 85) {\n  echo "Takdir Belgesi";\n} else {\n  echo "Standart Gecis";\n}\n?>',
        exampleOut: 'Takdir Belgesi',
        task: '`$sicaklik = 32;` için sıcaklık `30` üzerindeyse `"Klima acilsin"`, değilse `"Normal sicaklik"` yazdıran `if-else` kodunu tamamla.',
        starter: '<?php\n$sicaklik = 22;\nif ($sicaklik > 30) {\n  echo "Klima acilsin";\n} else {\n  echo "Normal sicaklik";\n}\n?>',
        solution: '<?php\n$sicaklik = 32;\nif ($sicaklik > 30) {\n  echo "Klima acilsin";\n} else {\n  echo "Normal sicaklik";\n}\n?>',
        hint: '`$sicaklik = 32;` olarak güncelleyip `if ($sicaklik > 30)` koşulunu çalıştır.',
        check: { contains: ['if', 'else'], outContains: ['Klima acilsin'] },
        eval: [
          {
            q: '`switch-case` yapısında eşleşen durum çalıştıktan sonra diğer `case` bloklarına geçilmesini önleyen deyim hangisidir?',
            opts: ['continue', 'break', 'exit', 'skip'],
            ans: 1,
            exp: '`break;` komutu `switch` bloğundan çıkılmasını sağlar; yazılmazsa alt satırdaki `case` kodları da yürütülür.'
          },
          {
            q: '`switch-case` içinde hiçbir `case` değeri eşleşmezse hangi blok çalışır?',
            opts: ['else', 'finally', 'default', 'catch'],
            ans: 2,
            exp: '`default:` bloğu, tanımlı `case` değerlerinden hiçbiri eşleşmediğinde çalışacak varsayılan koddur.'
          },
          {
            q: 'PHP 8 ile gelen `match` ifadesinin klasik `switch-case` yapısına göre temel üstünlüğü nedir?',
            opts: ['Yalnızca HTML etiketleri üretir', '`break` gerektirmez, katı tip karşılaştırması (`===`) yapar ve doğrudan bir değer döndürür', 'Koşulları rastgele seçer', 'Sadece sayısal dizilerde çalışır'],
            ans: 1,
            exp: 'PHP 8 `match` ifadesi `===` ile tür güvenli eşleştirme yapar, `break` unutma riskini ortadan kaldırır ve sonucu doğrudan bir değişkene atar.'
          }
        ]
      },
      {
        unit: 'KARAR VE DÖNGÜ YAPILARI',
        kazanim: 'Döngü deyimlerini kullanır.',
        topics: [
          '2.3. DÖNGÜ DEYİMLERİ',
          '2.3.1. While Döngüsü',
          '2.3.2. Do-While Döngüsü',
          '2.3.3. For Döngüsü',
          '2.3.4. For-Each Döngüsü',
          '2.3.5. Break ve Continue Deyimleri',
          '2.4. VERİLER ÜZERİNDE DÖNGÜ KONTROLLERİ'
        ],
        mode: 'php',
        theory: 'Döngü deyimleri, veri tabanı satırlarını HTML tablosuna yazdırmak, sepet tutarı toplamak veya sayfalama üretmek gibi tekrarlayan işlemleri kısa ve düzenli kodlarla gerçekleştirmeyi sağlar. PHP’de tekrar sayısı önceden biliniyorsa **`for`**, koşul döngü başında denetlenecekse **`while`**, bloğun koşuldan bağımsız en az bir kez yürütülmesi şartsa **`do-while`**, diziler ve sorgu sonuçları üzerinde gezinirken ise **`foreach`** döngüsü kullanılır. Akış kontrolü için `break` döngüyü sonlandırır, `continue` mevcut turu atlar.',
        points: [
          '`for ($i = 1; $i <= 5; $i++)` başlangıç, bitiş koşulu ve artış adımını tek başlık satırında düzenli biçimde yönetir.',
          '`while` koşulu girişte kontrol eder; `do-while` ise koşul baştan yanlış olsa bile gövdeyi mutlaka en az 1 kez çalıştırır.',
          '`foreach ($dizi as $anahtar => $deger)` diziler ve PDO sorgu sonuçları üzerinde indeks hatası olmadan gezinmenin en güvenli yoludur.',
          '`break` döngüden tamamen çıkar; `continue` yalnızca mevcut adımı atlayıp sonraki iterasyondan devam eder.'
        ],
        tip: '`while` döngülerinde sayaç değişkenini güncellemeyi unutursan **sonsuz döngü** oluşur ve sunucu zaman aşımına uğrar.',
        example: '<?php\n$toplam = 0;\nfor ($i = 1; $i <= 5; $i++) {\n  $toplam = $toplam + $i;\n}\necho "Toplam: " . $toplam;\n?>',
        exampleOut: 'Toplam: 15',
        task: '`for` döngüsü kullanarak `1`’den `6`’ya kadar (6 dahil) sayıların toplamını hesapla ve `"Toplam: 21"` çıktısını üret.',
        starter: '<?php\n$toplam = 0;\nfor ($i = 1; $i <= 4; $i++) {\n  $toplam = $toplam + $i;\n}\necho "Toplam: " . $toplam;\n?>',
        solution: '<?php\n$toplam = 0;\nfor ($i = 1; $i <= 6; $i++) {\n  $toplam = $toplam + $i;\n}\necho "Toplam: " . $toplam;\n?>',
        hint: 'Döngü bitiş koşulunu `$i <= 6` olarak değiştir.',
        check: { contains: ['for', '$toplam'], outContains: ['Toplam: 21'] },
        eval: [
          {
            q: 'Koşul başlangıçta yanlış (`false`) olsa bile gövdesini en az bir kez çalıştıran PHP döngüsü hangisidir?',
            opts: ['for', 'while', 'do-while', 'foreach'],
            ans: 2,
            exp: '`do-while` döngüsü önce kod bloğunu çalıştırır, ardından `while` koşulunu kontrol eder.'
          },
          {
            q: 'Bir döngüde yalnızca mevcut adımı atlayıp bir sonraki yinelemeye geçmek için hangi deyim kullanılır?',
            opts: ['break', 'continue', 'return', 'stop'],
            ans: 1,
            exp: '`continue;` mevcut iterasyonu sonlandırır ve döngüyü bir sonraki adımdan sürdürür.'
          },
          {
            q: '`for ($i = 1; $i <= 5; $i++)` döngüsü içinde `if ($i == 3) break;` yazılırsa ekrana kaç adım işlendikten sonra döngü tamamen sonlanır?',
            opts: ['`i = 3` olduğunda döngü hemen kırılır; 3, 4 ve 5 işlenmez', 'Yalnızca 3 atlanır, 4 ve 5 çalışır', 'Sonsuz döngü oluşur', 'Döngü 5 kez eksiksiz çalışır'],
            ans: 0,
            exp: '`break` komutu döngüyü bulunduğu anda tamamen sonlandırır; yalnızca tek adımı atlamak için `continue` kullanılır.'
          }
        ]
      },
      {
        unit: 'KARAR VE DÖNGÜ YAPILARI',
        kazanim: 'Düzenli ifadeleri kullanır.',
        topics: [
          '2.5. DÜZENLİ İFADELER',
          '2.5.1. Düzenli İfadelerin (Regex)Tanımı',
          '2.5.2. Düzenli İfade Kuralları'
        ],
        mode: 'php',
        theory: '**Düzenli ifadeler (Regular Expressions / Regex)**, metinler içinde karmaşık desenleri aramak, telefon numarası, posta kodu, güçlü parola veya kullanıcı adı gibi form girdilerini sunucu tarafında doğrulamak ve metin içi toplu değişim yapmak için kullanılan güçlü karakter kalıplarıdır. PHP’de PCRE (Perl Compatible Regular Expressions) standardına uyumlu **`preg_match()`**, **`preg_match_all()`** ve **`preg_replace()`** fonksiyonlarıyla uygulanır; standart e-posta ve URL doğrulamasında ise ek olarak `filter_var()` fonksiyonuyla birlikte kullanılması önerilir.',
        points: [
          'Konum ve karakter sınıfları: `^` metnin başı, `$` metnin sonu, `[0-9]` veya `\\d` rakam, `[a-zA-Z]` harf, `.` herhangi bir karakterdir.',
          'Nicelik belirleyiciler: `+` (1 veya daha fazla), `*` (0 veya daha fazla), `?` (0 veya 1), `{n,m}` (`n` ile `m` arası tekrar; ör. `/^[0-9]{5}$/`).',
          '`preg_match($kalip, $metin)` eşleşme bulursa `1`, bulamazsa `0`, kalıp hatalıysa `false` döndürür; `u` belirteci Türkçe UTF-8 desteği ekler.',
          '`preg_replace()` metindeki istenmeyen karakterleri temizlemede, `filter_var($mail, FILTER_VALIDATE_EMAIL)` ise standart e-posta kontrolünde idealdir.'
        ],
        tip: 'Form doğrulamada Regex kullanmak hem hatalı veriyi veri tabanına girmeden yakalar hem de sunucu tarafında güvenliği artırır.',
        example: '<?php\nfunction postaKoduKontrol($kod) {\n  if ($kod >= 10000 && $kod <= 99999) {\n    return "Gecerli 5 haneli kalip";\n  } else {\n    return "Gecersiz kalip";\n  }\n}\necho postaKoduKontrol(34100);\n?>',
        exampleOut: 'Gecerli 5 haneli kalip',
        task: '5 haneli kalıp kontrol fonksiyonunu `06500` yerine `16200` posta koduyla çağırıp `"Gecerli 5 haneli kalip: 16200"` çıktısını üret.',
        starter: '<?php\nfunction postaKoduKontrol($kod) {\n  if ($kod >= 10000 && $kod <= 99999) {\n    return "Gecerli 5 haneli kalip: " . $kod;\n  } else {\n    return "Gecersiz kalip";\n  }\n}\necho postaKoduKontrol(999);\n?>',
        solution: '<?php\nfunction postaKoduKontrol($kod) {\n  if ($kod >= 10000 && $kod <= 99999) {\n    return "Gecerli 5 haneli kalip: " . $kod;\n  } else {\n    return "Gecersiz kalip";\n  }\n}\necho postaKoduKontrol(16200);\n?>',
        hint: '`postaKoduKontrol(16200)` şeklinde 5 basamaklı geçerli bir değer gönder.',
        check: { contains: ['postaKoduKontrol', '16200'], outContains: ['Gecerli 5 haneli kalip: 16200'] },
        eval: [
          {
            q: 'PHP’de bir metnin belirli bir düzenli ifade (Regex) kalıbıyla eşleşip eşleşmediğini kontrol eden fonksiyon hangisidir?',
            opts: ['preg_match()', 'str_repeat()', 'array_push()', 'implode()'],
            ans: 0,
            exp: '`preg_match($kalip, $metin)` verilen metinde düzenli ifade kalıbını arar ve eşleşme varsa `1` döndürür.'
          },
          {
            q: 'Düzenli ifadelerde `/^[0-9]{4}$/` kalıbı aşağıdakilerden hangisiyle eşleşir?',
            opts: ['4 harfli kelimelerle', 'Yalnızca 4 rakamdan oluşan dizilerle', 'En az 4 boşluklu metinlerle', '4 veya daha fazla nokta işaretiyle'],
            ans: 1,
            exp: '`^` başlangıcı, `[0-9]{4}` tam 4 adet rakamı, `$` ise bitişi belirtir; örneğin `"2026"` bu kalıpla eşleşir.'
          }
        ]
      },
      {
        unit: 'DİZİ YAPILARI',
        kazanim: 'Dizi yapılarını kullanır.',
        topics: [
          '3.1. DİZİ YAPILARI',
          '3.1.1. Tek Boyutlu Diziler',
          '3.1.2. Çağrışımsal (Associative) Diziler',
          '3.1.3. Çok Boyutlu Diziler'
        ],
        mode: 'php',
        theory: 'PHP’de **dizi (array)**, öğrenci listeleri, alışveriş sepeti öğeleri veya veri tabanı kayıtları gibi birden fazla veriyi tek bir değişken altında yapılandırılmış biçimde saklar. PHP üç temel dizi yapısı sunar: sıfırdan başlayan sayısal indeksli **tek boyutlu diziler**, anlamlı anahtar-değer çiftlerinden oluşan **çağrışımsal (associative) diziler** (`["ad" => "Ece", "not" => 95]`) ve satır-sütun ya da ağaç verilerini modelleyen **çok boyutlu diziler**. Modern PHP’de diziler kısa köşeli parantez `[...]` sözdizimiyle yazılır.',
        points: [
          'Tek boyutlu indeksli dizilerde ilk eleman `[0]`, son eleman `[count($dizi) - 1]` indeksiyle okunur.',
          'Çağrışımsal dizilerde verilere sayısal sıra yerine okunaklı anahtarlarla (`$ogrenci["sinif"]`) erişilir; JSON dönüşümüne birebir uyumludur.',
          'Çok boyutlu diziler (dizi içinde dizi) ürün kataloğu veya sınav not tablosu gibi matris verilerini saklamada kullanılır (`$tablo[0]["ad"]`).',
          'PHP’de `json_encode($dizi)` diziyi REST API ve JavaScript ile uyumlu JSON metnine, `json_decode($json, true)` ise tekrar PHP dizisine çevirir.'
        ],
        tip: 'İndeksli bir dizide `n` eleman varsa son elemanın indeksi `n - 1`’dir; indeks `0`’dan başladığı için sınır aşımı hatalarına dikkat et.',
        example: '<?php\n$diller = ["HTML", "CSS", "PHP", "SQL"];\necho "Ilk dil: " . $diller[0];\necho "Sunucu dili: " . $diller[2];\n?>',
        exampleOut: 'Ilk dil: HTML\nSunucu dili: PHP',
        task: '`$notlar = [70, 85, 92, 68];` dizisini oluştur ve 3. eleman (`$notlar[2]`) ile ilk elemanı (`$notlar[0]`) ekrana yazdır.',
        starter: '<?php\n$notlar = [70, 85, 92, 68];\necho "Ilk not: " . $notlar[0];\n?>',
        solution: '<?php\n$notlar = [70, 85, 92, 68];\necho "Ilk not: " . $notlar[0];\necho "Ucuncu not: " . $notlar[2];\n?>',
        hint: '3. elemanın indeksi `2`’dir (`$notlar[2]`). İkinci bir `echo` satırı ekle.',
        check: { contains: ['$notlar', '[2]'], outContains: ['70', '92'] },
        eval: [
          {
            q: '`$renkler = ["Kırmızı", "Yeşil", "Mavi"];` dizisinde `"Mavi"` elemanına hangi indeksle erişilir?',
            opts: ['$renkler[1]', '$renkler[2]', '$renkler[3]', '$renkler[-3]'],
            ans: 1,
            exp: 'Dizi indeksleri 0’dan başlar: 0=Kırmızı, 1=Yeşil, 2=Mavi.'
          },
          {
            q: 'Elemanlarına sayısal indeks yerine `"ad" => "Ada"` gibi anahtarlarla erişilen PHP dizi türü hangisidir?',
            opts: ['Tek boyutlu indeksli dizi', 'Çağrışımsal (Associative) dizi', 'Sabit dizi', 'Boş dizi'],
            ans: 1,
            exp: 'Çağrışımsal diziler anahtar => değer (key => value) yapısıyla çalışır.'
          },
          {
            q: '`$sinif = [["ad" => "Ada", "not" => 90], ["ad" => "Mert", "not" => 85]];` çok boyutlu dizisinde `"Mert"` değerine nasıl erişilir?',
            opts: ['$sinif[0]["ad"]', '$sinif[1]["ad"]', '$sinif["ad"][1]', '$sinif[2]["ad"]'],
            ans: 1,
            exp: 'Dış dizide ikinci öğenin indeksi `1`’dir; iç çağrışımsal diziden `"ad"` anahtarı `$sinif[1]["ad"]` biçiminde okunur.'
          }
        ]
      },
      {
        unit: 'DİZİ YAPILARI',
        kazanim: 'Dizi elemanları üzerinde işlemler yapar.',
        topics: [
          '3.2. DİZİLERLE İŞLEMLER',
          '3.2.1. Döngü İle Dizi Elemanlarına Erişim',
          '3.2.2. Oluşturulan Dizilere Erişim Yöntemleri'
        ],
        mode: 'php',
        theory: 'Dizilerdeki tüm kayıtları sırayla okumak, toplam/ortalama hesaplamak, aramak veya HTML listesine dönüştürmek için **`foreach`** ve **`for`** döngüleri kullanılır. PHP ayrıca diziler üzerinde zengin yerleşik fonksiyonlar sunar: `count()` eleman sayısını verir, `array_push()` / `array_pop()` sona ekleme-çıkarma yapar, `in_array()` eleman arar, `sort()` / `rsort()` / `asort()` sıralama yapar ve `array_sum()` / `array_filter()` sayısal özet ile süzme işlemlerini tek satırda gerçekleştirir.',
        points: [
          '`foreach ($dizi as $eleman)` indeks sınırı aşma riski olmadan her elemanı baştan sona sırayla işler.',
          'Çağrışımsal dizilerde `foreach ($dizi as $anahtar => $deger)` yapısıyla hem anahtar hem karşılık gelen değer aynı anda alınır.',
          '`count($dizi)` eleman sayısını, `array_sum($dizi)` sayısal toplamı, `in_array($aranan, $dizi, true)` ise tip güvenli arama sonucunu verir.',
          'Sıralama fonksiyonları: `sort()` değerleri artan sıralar, `rsort()` azalan sıralar, `asort()` ise çağrışımsal anahtarları koruyarak sıralar.'
        ],
        tip: '`foreach` döngüsünde dizinin boyutunu önceden bilmen gerekmez; veri tabanından gelen satırları listelerken en güvenli yöntemdir.',
        example: '<?php\n$fiyatlar = [120, 80, 150];\n$toplam = 0;\nforeach ($fiyatlar as $fiyat) {\n  $toplam = $toplam + $fiyat;\n}\necho "Sepet Toplami: " . $toplam;\n?>',
        exampleOut: 'Sepet Toplami: 350',
        task: '`$puanlar = [60, 75, 90, 85];` dizisindeki tüm puanları `foreach` ile toplayıp `"Toplam Puan: 310"` çıktısını yazdır.',
        starter: '<?php\n$puanlar = [60, 75, 90, 85];\n$toplam = 0;\nforeach ($puanlar as $p) {\n  $toplam = $toplam + $p;\n}\necho "Toplam: " . $toplam;\n?>',
        solution: '<?php\n$puanlar = [60, 75, 90, 85];\n$toplam = 0;\nforeach ($puanlar as $p) {\n  $toplam = $toplam + $p;\n}\necho "Toplam Puan: " . $toplam;\n?>',
        hint: '`echo` metnini `"Toplam Puan: " . $toplam;` şeklinde düzenle.',
        check: { contains: ['foreach', '$puanlar'], outContains: ['Toplam Puan: 310'] },
        eval: [
          {
            q: 'PHP’de bir dizinin eleman sayısını öğrenmek için hangi yerleşik fonksiyon kullanılır?',
            opts: ['size_of_str()', 'count()', 'push()', 'index()'],
            ans: 1,
            exp: '`count($dizi)` fonksiyonu dizideki toplam eleman sayısını tam sayı olarak döndürür.'
          },
          {
            q: 'Bir dizideki tüm elemanları baştan sona indeks takibi yapmadan gezmek için en uygun PHP döngüsü hangisidir?',
            opts: ['foreach', 'switch', 'try-catch', 'define'],
            ans: 0,
            exp: '`foreach` döngüsü doğrudan diziler ve koleksiyonlar üzerinde gezinmek için tasarlanmıştır.'
          }
        ]
      },
      {
        unit: 'FONKSİYONLAR',
        kazanim: 'PHP programlama dilinde fonksiyon tanımlar.',
        topics: [
          '4.1. PHP’DE FONKSİYONLAR',
          '4.1.1. Programcı (Kullanıcı) Tanımlı Fonksiyonlar',
          '4.1.2. Hazır (Yerleşik) Fonksiyonlar'
        ],
        mode: 'php',
        theory: '**Fonksiyonlar**, belirli bir görevi üstlenen, kod tekrarını önleyen ve projenin farklı sayfalarından tekrar tekrar çağrılabilen modüler kod bloklarıdır. PHP’de dil çekirdeğiyle birlikte gelen binlerce **hazır (yerleşik) fonksiyon** (`echo`, `round`, `max`, `date`, `htmlspecialchars`) yanında geliştiricinin **`function`** anahtar kelimesiyle oluşturduğu **kullanıcı tanımlı fonksiyonlar** bulunur. Fonksiyonları ayrı yardımcı dosyalarda (`fonksiyonlar.php`) toplayıp `require_once` ile projeye dahil etmek temiz ve sürdürülebilir mimari kurar.',
        points: [
          'Kullanıcı tanımlı fonksiyonlar `function fonksiyonAdi(): string { ... }` biçiminde tanımlanır ve çağrılmadıkça gövdesi çalışmaz.',
          '**DRY (Don’t Repeat Yourself)** ilkesi gereği tekrarlanan iş kuralları tek fonksiyonda toplanarak bakım ve hata ayıklama hızlandırılır.',
          'PHP’de fonksiyon adları büyük-küçük harfe duyarsızdır ancak standart okunabilirlik için camelCase (`hesaplaToplam`) tercih edilir.',
          'Fonksiyon içinde tanımlanan değişkenler yerel kapsamdadır (local scope) ve dışarıdaki değişkenlerle çakışmaz.'
        ],
        tip: 'Aynı işlemi bir sayfada 2 veya daha fazla yerde yazıyorsan onu hemen bir `function` içine alarak temiz kod alışkanlığı kazan.',
        example: '<?php\nfunction hosGeldin() {\n  return "LittleCode PHP Atolyesine Hos Geldin!";\n}\necho hosGeldin();\n?>',
        exampleOut: 'LittleCode PHP Atolyesine Hos Geldin!',
        task: '`okulMesaji()` adında bir fonksiyon tanımlayıp `"Bilisim Teknolojileri"` metnini döndür ve `echo` ile yazdır.',
        starter: '<?php\nfunction okulMesaji() {\n  return "Merhaba";\n}\necho okulMesaji();\n?>',
        solution: '<?php\nfunction okulMesaji() {\n  return "Bilisim Teknolojileri";\n}\necho okulMesaji();\n?>',
        hint: '`okulMesaji()` fonksiyonunun `return` değerini `"Bilisim Teknolojileri"` yap.',
        check: { contains: ['function', 'okulMesaji'], outContains: ['Bilisim Teknolojileri'] },
        eval: [
          {
            q: 'PHP’de yeni bir kullanıcı tanımlı fonksiyon hangi anahtar kelime ile başlatılır?',
            opts: ['def', 'func', 'function', 'method'],
            ans: 2,
            exp: 'PHP’de fonksiyonlar `function fonksiyonAdi() { ... }` biçiminde tanımlanır.'
          },
          {
            q: 'Fonksiyon kullanımının yazılım geliştirmedeki en temel yararı nedir?',
            opts: ['Dosya boyutunu büyütmek', 'Kod tekrarını önleyip modüler ve bakımı kolay yapı kurmak', 'Değişken kullanımını tamamen kaldırmak', 'HTML etiketlerini devre dışı bırakmak'],
            ans: 1,
            exp: 'Fonksiyonlar tekrar eden işleri tek merkezde toplayarak kodun okunabilirliğini ve bakım kolaylığını artırır.'
          }
        ]
      },
      {
        unit: 'FONKSİYONLAR',
        kazanim: 'Fonksiyon parametrelerini kullanır.',
        topics: [
          '4.2. FONKSİYON PARAMETRELERİ',
          '4.2.1. Parametresiz Fonksiyonlar',
          '4.2.2. Parametreli Fonksiyonlar',
          '4.3. DEĞER DÖNDÜREN FONKSİYONLAR'
        ],
        mode: 'php',
        theory: 'Fonksiyonların farklı verilerle dinamik çalışabilmesi için **parametreler** kullanılır. Parametreler fonksiyon parantezleri içinde virgülle ayrılarak tanımlanır (`function kartYaz(string $ad, string $bolum)`). Modern **PHP 8**’de parametrelere açık veri tipi (`int`, `float`, `string`, `bool`) ve varsayılan değer (`$oran = 20`) atanabilir; ayrıca **adlandırılmış argümanlar (Named Arguments)** sayesinde uzun parametre listeleri okunaklı ve hatasız biçimde çağrılabilir.',
        points: [
          'Fonksiyon tanımındaki değişkenlere **parametre**, çağrı sırasında gönderilen somut değerlere ise **argüman** adı verilir.',
          'Varsayılan değerli parametreler (`$kdv = 0.20`) mutlaka zorunlu parametrelerin sağına yazılır.',
          '**PHP 8 Tip Bildirimleri:** `function hesapla(float $fiyat, int $adet): float` yanlış veri tipi gönderildiğinde `TypeError` ile erken koruma sağlar.',
          'Fonksiyon parametreleri yerel kapsamdadır; dışarıdaki değişkenin kendisini değiştirmek için nadiren referans (`&$degisken`) kullanılır.'
        ],
        tip: 'Fonksiyon içinde tanımlanan parametreler **yerel kapsamdadır (local scope)**; fonksiyon dışındaki aynı adlı değişkeni etkilemez.',
        example: '<?php\nfunction kartYaz($ad, $bolum) {\n  return $ad . " - " . $bolum;\n}\necho kartYaz("Ece", "Web Programlama");\n?>',
        exampleOut: 'Ece - Web Programlama',
        task: '`urunEtiketi($ad, $fiyat)` fonksiyonunu tanımla ve `urunEtiketi("Mouse", 350)` çağrısıyla `"Mouse: 350 TL"` çıktısını üret.',
        starter: '<?php\nfunction urunEtiketi($ad, $fiyat) {\n  return $ad . ": " . $fiyat . " TL";\n}\necho urunEtiketi("Kalem", 25);\n?>',
        solution: '<?php\nfunction urunEtiketi($ad, $fiyat) {\n  return $ad . ": " . $fiyat . " TL";\n}\necho urunEtiketi("Mouse", 350);\n?>',
        hint: 'Fonksiyonu `urunEtiketi("Mouse", 350)` argümanlarıyla çağır.',
        check: { contains: ['function urunEtiketi', 'Mouse', '350'], outContains: ['Mouse: 350 TL'] },
        eval: [
          {
            q: '`function carp($a, $b)` tanımında `$a` ve `$b` değişkenlerine ne ad verilir?',
            opts: ['Sabit', 'Parametre', 'Süper küresel', 'Operatör'],
            ans: 1,
            exp: 'Fonksiyon tanımında dışarıdan veri almak üzere parantez içine yazılan değişkenlere parametre denir.'
          },
          {
            q: 'Aşağıdakilerden hangisi PHP’de varsayılan değerli parametre kullanımına doğru bir örnektir?',
            opts: ['function yaz($mesaj = "Merhaba")', 'function yaz(default $mesaj)', 'function yaz($mesaj : "Merhaba")', 'function yaz("Merhaba" = $mesaj)'],
            ans: 0,
            exp: 'PHP’de varsayılan parametre değeri `$parametre = deger` biçiminde atanır.'
          }
        ]
      },
      {
        unit: 'FONKSİYONLAR',
        kazanim: 'Değer döndüren fonksiyonları kullanır.',
        topics: [
          '4.2. FONKSİYON PARAMETRELERİ',
          '4.2.1. Parametresiz Fonksiyonlar',
          '4.2.2. Parametreli Fonksiyonlar',
          '4.3. DEĞER DÖNDÜREN FONKSİYONLAR'
        ],
        mode: 'php',
        theory: 'Bir fonksiyonun ürettiği hesaplama veya doğrulama sonucunu yalnızca ekrana basmak yerine başka ifadelerde, koşullarda veya veri tabanı kayıtlarında kullanabilmek için **`return`** deyimiyle çağrıldığı noktaya geri döndürmek gerekir. `return` satırı yürütüldüğü anda fonksiyonun çalışması sonlanır ve belirtilen değer çağıran ifadeye aktarılır. PHP 8’de fonksiyon imzasına dönüş tipi (`: float`, `: string`, `: bool`) ekleyerek sözleşmeyi kesinleştirmek modern yazılım standardıdır.',
        points: [
          '`return` ile dönen değer bir değişkene atanabilir (`$sonuc = kdvliFiyat(500);`), `if` koşulunda sınanabilir veya `echo` ile yazdırılabilir.',
          '`return` deyiminden sonra aynı blok içinde yer alan satırlar erişilemez kod olur ve kesinlikle çalıştırılmaz.',
          'Hesaplama ve iş mantığını `return`, sunum/ekran çıktısını ise çağıran katmandaki `echo` ile ayırmak test edilebilirliği yükseltir.',
          '**PHP 8 Dönüş Tipi:** `function dikdortgenAlan(int $en, int $boy): int` imzası beklenen çıktı tipini garanti altına alır.'
        ],
        tip: 'İyi yazılım mimarisinde hesaplama fonksiyonu veriyi `return` ile döndürür, ekrana basma (`echo`) işini çağıran kod üstlenir.',
        example: '<?php\nfunction kdvliFiyat($fiyat) {\n  return $fiyat * 1.20;\n}\n$odenecek = kdvliFiyat(500);\necho "KDV Dahil: " . $odenecek . " TL";\n?>',
        exampleOut: 'KDV Dahil: 600 TL',
        task: '`dikdortgenAlan($en, $boy)` fonksiyonunu yaz; `return` ile alanı döndür ve `8` ile `12` değerleri için `"Alan: 96"` yazdır.',
        starter: '<?php\nfunction dikdortgenAlan($en, $boy) {\n  return $en * $boy;\n}\n$alan = dikdortgenAlan(4, 5);\necho "Alan: " . $alan;\n?>',
        solution: '<?php\nfunction dikdortgenAlan($en, $boy) {\n  return $en * $boy;\n}\n$alan = dikdortgenAlan(8, 12);\necho "Alan: " . $alan;\n?>',
        hint: '`dikdortgenAlan(8, 12)` çağrısını yapıp sonucu `$alan` değişkeniyle yazdır.',
        check: { contains: ['return', 'dikdortgenAlan'], outContains: ['Alan: 96'] },
        eval: [
          {
            q: 'Bir PHP fonksiyonunun hesapladığı değeri çağrıldığı satıra geri iletmesi için hangi deyim kullanılır?',
            opts: ['echo', 'print', 'return', 'break'],
            ans: 2,
            exp: '`return` deyimi fonksiyonu sonlandırır ve sonucu çağrı noktasına döndürür.'
          },
          {
            q: 'Fonksiyon içinde `return` deyiminden hemen sonraki satırda yer alan bir `echo` komutu için ne söylenebilir?',
            opts: ['İki kez çalışır', 'Hiç çalışmaz çünkü `return` fonksiyonu hemen bitirir', 'Sadece hata durumunda çalışır', 'Değişken olarak döner'],
            ans: 1,
            exp: '`return` yürütüldüğü anda fonksiyondan çıkılır; altındaki satırlar çalıştırılmaz.'
          },
          {
            q: 'PHP 8’de bir fonksiyonun kesinlikle ondalıklı sayı (`float`) döndüreceğini belirten doğru imza hangisidir?',
            opts: ['function kdvEkle(float $tutar): float', 'function kdvEkle($tutar) -> float', 'float function kdvEkle($tutar)', 'def kdvEkle(float $tutar)'],
            ans: 0,
            exp: 'PHP’de dönüş tipi fonksiyon parantezinden sonra iki nokta üst üste (`: float`) ile tanımlanır.'
          }
        ]
      },
      {
        unit: 'FONKSİYONLAR',
        kazanim: 'Tarih/saat fonksiyonlarını kullanır.',
        topics: [
          '4.4. TARİH / SAAT FONKSİYONLARI'
        ],
        mode: 'php',
        theory: 'Web uygulamalarında sipariş tarihi, fatura zaman damgası, oturum sonlanma süresi ve etkinlik takvimi oluşturmak için PHP’nin tarih/saat araçları kullanılır. **`date("d.m.Y H:i:s")`** sunucunun geçerli tarih ve saatini biçimlendirir; **`date_default_timezone_set("Europe/Istanbul")`** Türkiye saat dilimini (UTC+3) sabitler; **`time()`** 1 Ocak 1970’ten beri geçen Unix zaman damgasını verir. Modern nesne yönelimli projelerde iki tarih arası gün farkı ve takvim hesaplamaları için **`DateTimeImmutable`** sınıfı da yaygın olarak kullanılır.',
        points: [
          'Temel biçim karakterleri: `Y` (4 haneli yıl), `m` (ay 01–12), `d` (gün 01–31), `H` (24 saat 00–23), `i` (dakika), `s` (saniye).',
          'Farklı ülkelerdeki sunucu saatlerinden etkilenmemek için uygulama başında `date_default_timezone_set("Europe/Istanbul");` çağrılır.',
          '`strtotime("+7 days")` ve `mktime()` geleceğe veya geçmişe dönük tarih damgaları üretmede pratik çözümler sunar.',
          'MySQL `DATE`/`DATETIME` sütunlarıyla uyumlu standart biçim `Y-m-d H:i:s` (ISO-8601 benzeri) şeklindedir.'
        ],
        tip: 'Dakika için `m` değil **`i`** karakteri kullanılır (`m` ayı temsil eder); sınavlarda bu ayrım sıkça sorulur!',
        example: '<?php\nfunction tarihBicimle($gun, $ay, $yil) {\n  return $gun . "." . $ay . "." . $yil;\n}\necho "Kayit Tarihi: " . tarihBicimle("27", "12", "2026");\n?>',
        exampleOut: 'Kayit Tarihi: 27.12.2026',
        task: '`tarihSaatYaz($tarih, $saat)` fonksiyonunu kullanarak `"15.05.2026 14:30"` tarih-saat damgasını üret.',
        starter: '<?php\nfunction tarihSaatYaz($tarih, $saat) {\n  return $tarih . " " . $saat;\n}\necho tarihSaatYaz("01.01.2026", "09:00");\n?>',
        solution: '<?php\nfunction tarihSaatYaz($tarih, $saat) {\n  return $tarih . " " . $saat;\n}\necho tarihSaatYaz("15.05.2026", "14:30");\n?>',
        hint: 'Fonksiyonu `"15.05.2026"` ve `"14:30"` değerleriyle çağır.',
        check: { contains: ['tarihSaatYaz', '15.05.2026'], outContains: ['15.05.2026 14:30'] },
        eval: [
          {
            q: 'PHP’de `date("d.m.Y H:i")` çağrısında `i` karakteri neyi temsil eder?',
            opts: ['Ay numarasını', 'Dakikayı', 'Saniyeyi', 'Haftanın gününü'],
            ans: 1,
            exp: 'PHP `date()` biçiminde `m` ay, `i` ise dakika (00-59) bilgisini verir.'
          },
          {
            q: 'PHP uygulamasında saat dilimini Türkiye olarak ayarlamak için hangi fonksiyon kullanılır?',
            opts: ['set_clock("TR")', 'date_default_timezone_set("Europe/Istanbul")', 'time("Istanbul")', 'zone_init(3)'],
            ans: 1,
            exp: '`date_default_timezone_set("Europe/Istanbul")` betiğin tüm tarih/saat işlemlerini Türkiye saat dilimine sabitler.'
          }
        ]
      },
      {
        unit: 'FONKSİYONLAR',
        kazanim: 'Metin fonksiyonlarını kullanır.',
        topics: [
          '4.5. METİN FONKSİYONLARI',
          '4.6. MATEMATİK FONKSİYONLARI'
        ],
        mode: 'php',
        theory: 'PHP, kullanıcı girdilerini temizlemek, biçimlendirmek ve sayısal raporlama yapmak için kapsamlı **metin (string)** ve **matematik** fonksiyonları içerir. Metin işlemlerinde `trim()` (baş/son boşluk temizleme), `strlen()` / `mb_strlen()` (uzunluk), `str_replace()` (değiştirme), `substr()` (alt metin alma), `explode()` / `implode()` (bölme/birleştirme) ve PHP 8 ile gelen **`str_contains()`** / **`str_starts_with()`** öne çıkar; matematikte ise `abs()`, `round()`, `ceil()`, `floor()`, `min()`, `max()`, `sqrt()` ve kriptografik rastgelelik için `random_int()` kullanılır.',
        points: [
          'Türkçe UTF-8 karakterlerin (`ç, ğ, ı, İ, ö, ş, ü`) doğru uzunluk ve harf dönüşümü için `mb_strlen()` ve `mb_strtoupper()` kullanılmalıdır.',
          '`trim($metin)` baş ve sondaki boşluk/satır sonlarını temizleyerek form doğrulamadaki gizli boşluk hatalarını önler.',
          '**PHP 8 Metin Fonksiyonları:** `str_contains($metin, "php")`, `str_starts_with()` ve `str_ends_with()` arama işlemlerini son derece okunaklı kılar.',
          '`round($sayi, 2)` ondalıklı tutarları yuvarlar; güvenlik kodu veya parola üretirken `rand()` yerine kriptografik `random_int()` tercih edilir.'
        ],
        tip: 'Fiyat ve ortalama hesaplamalarında `round($deger, 2)` ve `max()`/`min()` gibi yerleşik matematik fonksiyonları hatasız raporlama sağlar.',
        example: '<?php\n$enYuksek = max(72, 95, 84);\n$yuvarla = round(84.567, 2);\n$mutlak = abs(-15);\necho "En Yuksek: " . $enYuksek . " | Yuvarli: " . $yuvarla . " | Mutlak: " . $mutlak;\n?>',
        exampleOut: 'En Yuksek: 95 | Yuvarli: 84.57 | Mutlak: 15',
        task: '`min(45, 18, 62)` ile en düşük değeri ve `round(19.876, 1)` ile yuvarlanmış değeri hesaplayıp `"Min: 18 | Yuvarla: 19.9"` çıktısını üret.',
        starter: '<?php\n$enDusuk = min(45, 30, 62);\n$yuvarla = round(12.34, 1);\necho "Min: " . $enDusuk . " | Yuvarla: " . $yuvarla;\n?>',
        solution: '<?php\n$enDusuk = min(45, 18, 62);\n$yuvarla = round(19.876, 1);\necho "Min: " . $enDusuk . " | Yuvarla: " . $yuvarla;\n?>',
        hint: '`min(45, 18, 62)` ve `round(19.876, 1)` çağrılarını kullan.',
        check: { contains: ['min(', 'round('], outContains: ['Min: 18 | Yuvarla: 19.9'] },
        eval: [
          {
            q: 'Kullanıcıdan gelen bir metnin başındaki ve sonundaki boşlukları temizleyen PHP metin fonksiyonu hangisidir?',
            opts: ['explode()', 'trim()', 'substr()', 'str_repeat()'],
            ans: 1,
            exp: '`trim()` fonksiyonu metnin başlangıç ve bitişindeki boşluk ve satır sonu karakterlerini siler.'
          },
          {
            q: 'Bir metin içindeki belirli bir kelimeyi başka bir kelimeyle değiştirmek için hangi PHP fonksiyonu kullanılır?',
            opts: ['str_replace()', 'strlen()', 'round()', 'abs()'],
            ans: 0,
            exp: '`str_replace("aranan", "yeni", $metin)` belirtilen alt metni yenisiyle değiştirir.'
          }
        ]
      },
      {
        unit: 'FORM İŞLEMLERİ',
        kazanim: 'HTML Form elemanlarını tanımlar.',
        topics: [
          '5.1. HTML FORM ELEMANLARI',
          '5.1.1. Html Form Öğeleri',
          '5.1.2. Form Oluşturma Uygulamaları'
        ],
        mode: 'php',
        theory: 'HTML formları (`<form action="kaydet.php" method="POST">`), kullanıcıdan metin, şifre, seçim veya dosya toplayıp PHP sunucu betiğine iletmenin temel arabirimidir. `<input>` (`text`, `password`, `email`, `number`, `date`, `radio`, `checkbox`, `file`, `submit`), `<textarea>` ve `<select>`/`<option>` bileşenlerinin her birine verilen **`name`** özniteliği, PHP tarafında `$_POST[$name]` veya `$_GET[$name]` anahtarı olur. Erişilebilirlik için her giriş `<label for="...">` ile eşleştirilmeli ve sunucuda mutlaka yeniden doğrulanmalıdır.',
        points: [
          '`action` formun gönderileceği hedef PHP dosyasını, `method` ise HTTP iletim yöntemini (`GET` veya `POST`) belirler.',
          '`name` niteliği tanımlanmamış form elemanları tarayıcı tarafından PHP sunucusuna hiç gönderilmez.',
          '`<label for="...">` ekran okuyucu erişilebilirliğini artırır; `required`, `maxlength` ve `type="email"` tarayıcıda hızlı ön denetim sunar.',
          'Aynı gruptaki `radio` düğmeleri tek seçim için aynı `name` değerini taşır; çoklu `checkbox` grubu PHP’de dizi olarak `name="hobiler[]"` ile alınır.'
        ],
        tip: 'Aynı gruptaki `radio` düğmeleri tek seçim yapılabilmesi için **aynı `name`** değerine sahip olmalıdır.',
        example: '<?php\n$ad = "Ada";\n$eposta = "ada@okul.edu.tr";\n$bolum = "Bilisim";\necho "Form Alindi -> " . $ad . " (" . $eposta . ") - " . $bolum;\n?>',
        exampleOut: 'Form Alindi -> Ada (ada@okul.edu.tr) - Bilisim',
        task: 'Formdan gelen `$ad = "Kerem";` ve `$sinif = "11-A";` bilgilerini alıp `"Ogrenci: Kerem | Sinif: 11-A"` şeklinde sunucu yanıtı üret.',
        starter: '<?php\n$ad = "Ali";\n$sinif = "10-A";\necho "Ogrenci: " . $ad . " | Sinif: " . $sinif;\n?>',
        solution: '<?php\n$ad = "Kerem";\n$sinif = "11-A";\necho "Ogrenci: " . $ad . " | Sinif: " . $sinif;\n?>',
        hint: '`$ad = "Kerem";` ve `$sinif = "11-A";` değerlerini ata.',
        check: { contains: ['$ad', '$sinif', 'echo'], outContains: ['Ogrenci: Kerem | Sinif: 11-A'] },
        eval: [
          {
            q: 'HTML formundaki bir `<input>` alanının değerini PHP tarafında yakalayabilmek için hangi niteliğin mutlaka tanımlanması gerekir?',
            opts: ['style', 'name', 'title', 'alt'],
            ans: 1,
            exp: 'PHP `$_GET` ve `$_POST` dizilerinde form verilerine elemanların `name` niteliği üzerinden erişilir.'
          },
          {
            q: 'Form verilerinin hangi PHP dosyasına gönderileceğini belirleyen `<form>` niteliği hangisidir?',
            opts: ['action', 'href', 'src', 'target'],
            ans: 0,
            exp: '`action="islem.php"` niteliği form gönderildiğinde veriyi işleyecek sunucu sayfasının adresini belirtir.'
          }
        ]
      },
      {
        unit: 'FORM İŞLEMLERİ',
        kazanim: 'Get ile Post arasındaki farkı açıklar.',
        topics: [
          '5.2. GET VE POST METOTLARI',
          '5.2.1. Get ve Post Olayları Arasındaki Farklar',
          '5.2.1. Get ve Post Uygulamaları'
        ],
        mode: 'php',
        theory: 'Form verileri sunucuya başlıca iki HTTP metoduyla iletilir: **`GET`** parametreleri URL adres çubuğuna sorgu dizesi (`?arama=php&sayfa=2`) olarak ekler; **`POST`** ise verileri HTTP isteğinin gövdesinde (body) taşır ve büyük verilerle dosya yüklemeyi destekler. PHP’de bu verilere sırasıyla **`$_GET`** ve **`$_POST`** süper küresel dizileriyle erişilir; tanımsız anahtar uyarılarını önlemek için modern PHP’de `isset()` veya **`$ad = trim($_POST["ad"] ?? "");`** kalıbı kullanılır. Hassas veriler ayrıca her zaman **HTTPS (TLS)** üzerinden iletilmelidir.',
        points: [
          '**GET Metodu:** Arama, filtreleme, sıralama ve sayfalandırma gibi paylaşılabilir/yer imine eklenebilir okuma istekleri için uygundur.',
          '**POST Metodu:** Kullanıcı girişi, parola, kayıt oluşturma, veri güncelleme ve dosya yükleme işlemlerinde zorunludur.',
          '**Güvenli Erişim:** `$_SERVER["REQUEST_METHOD"] === "POST"` ile istek türü doğrulanır, `$_POST["ad"] ?? ""` ile eksik alan güvenle okunur.',
          '**POST + HTTPS kuralı:** POST veriyi adres çubuğundan gizler ancak ağda şifrelemez; gerçek gizlilik için mutlaka **HTTPS** kullanılmalıdır.'
        ],
        tip: 'Parola ve kişisel bilgi içeren formlarda **asla GET kullanma**; aksi hâlde şifre tarayıcı geçmişine ve sunucu loglarına açık metin olarak kaydedilir.',
        example: '<?php\n$metot = "POST";\n$kullanici = "ogrenci01";\nif ($metot == "POST") {\n  echo "Guvenli POST girisi: " . $kullanici;\n} else {\n  echo "URL uzerinden GET istegi";\n}\n?>',
        exampleOut: 'Guvenli POST girisi: ogrenci01',
        task: '`$metot = "GET";` ve `$arama = "php";` değişkenleriyle GET isteği geldiğinde `"URL sorgusu: ?q=php"` çıktısını üreten kontrolü yaz.',
        starter: '<?php\n$metot = "POST";\n$arama = "html";\nif ($metot == "GET") {\n  echo "URL sorgusu: ?q=" . $arama;\n} else {\n  echo "POST govdesi kullanildi";\n}\n?>',
        solution: '<?php\n$metot = "GET";\n$arama = "php";\nif ($metot == "GET") {\n  echo "URL sorgusu: ?q=" . $arama;\n} else {\n  echo "POST govdesi kullanildi";\n}\n?>',
        hint: '`$metot = "GET";` ve `$arama = "php";` olarak güncelle.',
        check: { contains: ['GET', '$arama'], outContains: ['URL sorgusu: ?q=php'] },
        eval: [
          {
            q: 'Kullanıcı girişi (kullanıcı adı ve parola) formunda hangi HTTP metodu kullanılmalıdır?',
            opts: ['GET', 'POST', 'HEAD', 'URL'],
            ans: 1,
            exp: 'POST metodu verileri URL’de göstermeden istek gövdesinde taşıdığı için parola gibi hassas verilerde zorunludur.'
          },
          {
            q: 'GET metoduyla gönderilen veriler hakkında aşağıdakilerden hangisi doğrudur?',
            opts: ['Adres çubuğunda `?anahtar=deger` biçiminde görünür', 'Dosya yüklemek için tek yoldur', 'Veri boyutu sınırsızdır', 'Tarayıcı geçmişine kaydedilmez'],
            ans: 0,
            exp: 'GET metodu parametreleri URL sonuna sorgu dizesi olarak ekler; bu nedenle arama ve filtreleme bağlantıları paylaşılabilir.'
          },
          {
            q: 'PHP’de bir POST formundan gelen `eposta` alanını "Undefined array key" uyarısı almadan güvenli okumak için modern yazım hangisidir?',
            opts: ['$eposta = trim($_POST["eposta"] ?? "");', '$eposta = echo $_POST;', '$eposta = $_GET();', '$eposta = delete($_POST["eposta"]);'],
            ans: 0,
            exp: 'Null coalescing (`??`) operatörü alan gönderilmediyse boş string (`""`) döndürerek uyarıyı önler; `trim()` ise kenar boşluklarını temizler.'
          }
        ]
      },
      {
        unit: 'FORM İŞLEMLERİ',
        kazanim: 'Güvenli form tanımlar.',
        topics: [
          '5.3. GÜVENLİ FORM OLUŞTURMA',
          '5.3.1. Resim Doğrulama Uygulaması'
        ],
        mode: 'php',
        theory: 'Kullanıcıdan gelen her form verisi potansiyel siber saldırı vektörüdür. **XSS (Siteler Arası Betik Çalıştırma)** saldırılarını engellemek için HTML’e yazdırılan her çıktı **`htmlspecialchars($veri, ENT_QUOTES, \'UTF-8\')`** ile kodlanmalı; e-posta ve sayı biçimleri **`filter_var($eposta, FILTER_VALIDATE_EMAIL)`** ile doğrulanmalıdır. Sahte dış site gönderimlerine karşı oturum tabanlı **CSRF token (`bin2hex(random_bytes(32))` + `hash_equals()`)**, botlara karşı **CAPTCHA (resim doğrulama)** ve parolalar için düz metin ya da eski `md5()` yerine **`password_hash($sifre, PASSWORD_DEFAULT)` / `password_verify()`** kullanılması zorunludur.',
        points: [
          '**XSS Koruması:** Kullanıcı kaynaklı her metin ekrana basılmadan `htmlspecialchars($veri, ENT_QUOTES, \'UTF-8\')` ile zararsız hâle getirilir.',
          '**CSRF Token & CAPTCHA:** Gizli form alanındaki tek kullanımlık CSRF belirteci `hash_equals()` ile doğrulanır; CAPTCHA otomatik bot spam’ini engeller.',
          '**Sunucu Girdi Doğrulama:** `filter_var($eposta, FILTER_VALIDATE_EMAIL)` ve `trim()` ile geçersiz girdiler veritabanına ulaşmadan reddedilir.',
          '**Güvenli Parola Özetleme:** Parolalar asla düz metin veya `md5()`/`sha1()` ile değil, `password_hash($sifre, PASSWORD_DEFAULT)` ile kaydedilir ve `password_verify()` ile doğrulanır.'
        ],
        tip: 'Güvenlikte altın kural: **"Kullanıcıdan gelen hiçbir veriye güvenme!"** Her girdiyi sunucu tarafında doğrula ve temizle.',
        example: '<?php\n$beklenenKod = "K7M4";\n$girilenKod = "K7M4";\nif ($girilenKod == $beklenenKod) {\n  echo "Dogrulama basarili: Form guvenle islendi.";\n} else {\n  echo "Hatali guvenlik kodu!";\n}\n?>',
        exampleOut: 'Dogrulama basarili: Form guvenle islendi.',
        task: '`$beklenenKod = "P9X2";` ile kullanıcının girdiği `$girilenKod = "P9X2";` eşleşiyorsa `"CAPTCHA onaylandi"` yazdır.',
        starter: '<?php\n$beklenenKod = "P9X2";\n$girilenKod = "0000";\nif ($girilenKod == $beklenenKod) {\n  echo "CAPTCHA onaylandi";\n} else {\n  echo "Kod eslesmedi";\n}\n?>',
        solution: '<?php\n$beklenenKod = "P9X2";\n$girilenKod = "P9X2";\nif ($girilenKod == $beklenenKod) {\n  echo "CAPTCHA onaylandi";\n} else {\n  echo "Kod eslesmedi";\n}\n?>',
        hint: '`$girilenKod` değişkenini `"P9X2"` yaparak güvenlik kodunu eşleştir.',
        check: { contains: ['$beklenenKod', '$girilenKod'], outContains: ['CAPTCHA onaylandi'] },
        eval: [
          {
            q: 'Formdan gelen `<script>` gibi HTML etiketlerini zararsız metne dönüştürerek XSS saldırısını önleyen PHP fonksiyonu hangisidir?',
            opts: ['htmlspecialchars()', 'md5()', 'unlink()', 'fopen()'],
            ans: 0,
            exp: '`htmlspecialchars()` özel HTML karakterlerini (`<`, `>`, `"`, `&`) HTML varlıklarına çevirerek tarayıcıda kod çalışmasını engeller.'
          },
          {
            q: 'Formlarda resim doğrulama (CAPTCHA) uygulamasının temel amacı nedir?',
            opts: ['Sayfa renklerini değiştirmek', 'Otomatik bot ve spam gönderimlerini engellemek', 'Veri tabanını silmek', 'Dosya boyutunu artırmak'],
            ans: 1,
            exp: 'CAPTCHA, formun bir insan tarafından doldurulduğunu doğrulayarak otomatik bot saldırılarını ve spam trafiğini önler.'
          },
          {
            q: 'PHP’de kullanıcı parolalarını veri tabanına kaydetmeden önce güvenli biçimde özetlemek ve girişte doğrulamak için hangi standart fonksiyon çifti kullanılır?',
            opts: ['md5() ve strcmp()', 'password_hash() ve password_verify()', 'base64_encode() ve trim()', 'htmlspecialchars() ve echo'],
            ans: 1,
            exp: '`password_hash($sifre, PASSWORD_DEFAULT)` otomatik tuzlama (salt) ve güncel bcrypt/Argon2 algoritması kullanır; `password_verify()` ise zamanlama saldırılarına dayanıklı doğrulama yapar.'
          }
        ]
      },
      {
        unit: 'FORM İŞLEMLERİ',
        kazanim: 'Formlarda dosya bileşenini kullanır.',
        topics: [
          '5.4. FORMDA DOSYA BİLEŞENLERİ KULLANMA'
        ],
        mode: 'php',
        theory: 'Web formlarıyla profil fotoğrafı, PDF veya ödev belgesi yüklemek için `<input type="file" name="dosya">` bileşeni kullanılır. Dosya yükleyen bir `<form>` etiketinde mutlaka `method="POST"` ve **`enctype="multipart/form-data"`** nitelikleri bulunmalıdır. Sunucu tarafında dosya bilgileri **`$_FILES`** süper küresel dizisinden okunur; güvenlik açısından izinli uzantı beyaz listesi, gerçek MIME türü (`finfo_file`), boyut sınırı ve rastgele yeni dosya adı verilerek **`move_uploaded_file()`** ile hedef klasöre taşınır.',
        points: [
          '`enctype="multipart/form-data"` eklenmezse ikili (binary) dosya içeriği sunucuya hiç iletilmez.',
          '`$_FILES["dosya"]` içinde `name` (ad), `type` (tarayıcı MIME), `size` (bayt), `tmp_name` (geçici yol) ve `error` (`UPLOAD_ERR_OK = 0`) bulunur.',
          'Güvenlik için yalnızca izin verilen uzantılar (`.jpg`, `.png`, `.pdf`) kabul edilmeli; `.php`/`.phtml` gibi çalıştırılabilir dosyalar kesinlikle reddedilmelidir.',
          'Yüklenen dosyaya `uniqid()`/`bin2hex(random_bytes(8))` ile benzersiz ad vermek çakışma ve Path Traversal risklerini engeller.'
        ],
        tip: 'Yüklenen dosyanın `.php` gibi çalıştırılabilir bir betik olmamasına dikkat et; aksi hâlde sunucuda uzaktan kod çalıştırma açığı oluşur!',
        example: '<?php\n$uzanti = "png";\n$boyutKb = 420;\nif (($uzanti == "png" || $uzanti == "jpg") && $boyutKb <= 2048) {\n  echo "Dosya yuklendi: " . $boyutKb . " KB (" . $uzanti . ")";\n} else {\n  echo "Gecersiz dosya turu veya boyutu!";\n}\n?>',
        exampleOut: 'Dosya yuklendi: 420 KB (png)',
        task: '`$uzanti = "pdf";` ve `$boyutKb = 850;` için uzantı `"pdf"` ve boyut `<= 1024` KB ise `"PDF yukleme onaylandi"` yazdır.',
        starter: '<?php\n$uzanti = "exe";\n$boyutKb = 850;\nif ($uzanti == "pdf" && $boyutKb <= 1024) {\n  echo "PDF yukleme onaylandi";\n} else {\n  echo "Yukleme reddedildi";\n}\n?>',
        solution: '<?php\n$uzanti = "pdf";\n$boyutKb = 850;\nif ($uzanti == "pdf" && $boyutKb <= 1024) {\n  echo "PDF yukleme onaylandi";\n} else {\n  echo "Yukleme reddedildi";\n}\n?>',
        hint: '`$uzanti` değerini `"pdf"` yaparak uzantı ve boyut kontrolünden geçmesini sağla.',
        check: { contains: ['$uzanti', '$boyutKb'], outContains: ['PDF yukleme onaylandi'] },
        eval: [
          {
            q: 'Dosya yükleme yapılabilmesi için HTML `<form>` etiketine hangi nitelik eklenmelidir?',
            opts: ['enctype="text/plain"', 'enctype="multipart/form-data"', 'type="upload"', 'charset="file"'],
            ans: 1,
            exp: 'İkili (binary) dosya verilerinin HTTP POST ile taşınabilmesi için `enctype="multipart/form-data"` zorunludur.'
          },
          {
            q: 'PHP’de yüklenen bir dosyanın geçici sunucu dizininden kalıcı klasöre güvenle taşınması için hangi fonksiyon kullanılır?',
            opts: ['move_uploaded_file()', 'file_delete()', 'echo_file()', 'setcookie()'],
            ans: 0,
            exp: '`move_uploaded_file($geciciYol, $hedefYol)` dosyanın gerçekten HTTP POST ile yüklendiğini doğrulayarak hedefe taşır.'
          }
        ]
      },
      {
        unit: 'HATA YAKALAMA İŞLEMLERI',
        kazanim: 'İstisna işlemlerini açıklar.',
        topics: [
          '6.1. PHP İSTİSNA İŞLEMLERİ',
          '6.1.1. Hata Türleri'
        ],
        mode: 'php',
        theory: 'Yazılım çalışırken sıfıra bölme, eksik dosya, geçersiz veri tipi veya veri tabanı bağlantı kopması gibi beklenmedik durumlar ortaya çıkabilir. PHP’de hatalar **Söz Dizimi Hatası (Parse Error)**, **Ölümcül Hata (Fatal Error)**, **Uyarı (Warning)** ve **Bildirim (Notice)** olarak sınıflandırılır. PHP 7 ve 8’de birçok kritik motor hatası da `Throwable` arayüzü altında yakalanabilir hâle gelmiştir. **İstisna (Exception)** mekanizması çalışma zamanı sorunlarını nesne olarak yönetip uygulamanın beyaz ekranda çökmeden kontrollü yanıt vermesini sağlar.',
        points: [
          '**Parse Error** yazım hatasından (eksik `;` veya süslü parantez) doğar ve betiğin ayrıştırma aşamasında durmasına yol açar.',
          '**Warning** önemli bir aksaklık bildirir ama çalışmayı sürdürür; **Fatal Error** yürütmeyi anında keser.',
          '`throw new Exception("Hata mesaji")` ile iş kurallarına uymayan durumlarda geliştirici kontrollü istisna fırlatabilir.',
          'Canlı (production) sunucuda `display_errors = Off`, `log_errors = On` ayarlanarak teknik dosya yollarının kullanıcılara sızması engellenir.'
        ],
        tip: 'Geliştirme ortamında `error_reporting(E_ALL)` açık tutulur; ancak canlı (production) sunucuda teknik hata ayrıntıları kullanıcıya gizlenip log dosyasına yazılmalıdır.',
        example: '<?php\nfunction bolmeKontrol($a, $b) {\n  if ($b == 0) {\n    return "Istisna: Sifira bolme yapilamaz!";\n  } else {\n    return "Sonuc: " . ($a / $b);\n  }\n}\necho bolmeKontrol(20, 0);\n?>',
        exampleOut: 'Istisna: Sifira bolme yapilamaz!',
        task: '`bolmeKontrol(100, 4)` çağrısıyla hatasız bölme sonucunu `"Sonuc: 25.0"` (veya `25`) olarak ekrana yazdır.',
        starter: '<?php\nfunction bolmeKontrol($a, $b) {\n  if ($b == 0) {\n    return "Istisna: Sifira bolme yapilamaz!";\n  } else {\n    return "Sonuc: " . ($a / $b);\n  }\n}\necho bolmeKontrol(100, 0);\n?>',
        solution: '<?php\nfunction bolmeKontrol($a, $b) {\n  if ($b == 0) {\n    return "Istisna: Sifira bolme yapilamaz!";\n  } else {\n    return "Sonuc: " . ($a / $b);\n  }\n}\necho bolmeKontrol(100, 4);\n?>',
        hint: 'İkinci parametreyi `0` yerine `4` yaparak güvenli bölme işlemini gerçekleştir.',
        check: { contains: ['bolmeKontrol', '100', '4'], outContains: ['Sonuc: 25'] },
        eval: [
          {
            q: 'Satır sonunda noktalı virgül (`;`) unutulması PHP’de hangi hata türüne yol açar?',
            opts: ['Notice (Bildirim)', 'Parse Error (Söz Dizimi Hatası)', 'Warning (Uyarı)', 'Session Hatası'],
            ans: 1,
            exp: 'Söz dizimi kurallarına aykırı yazımlar Parse Error (Syntax Error) üretir ve betik yürütülmeden durur.'
          },
          {
            q: 'PHP’de programcı tarafından kontrollü olarak bir istisna fırlatmak için hangi anahtar kelime kullanılır?',
            opts: ['throw', 'echo', 'break', 'include'],
            ans: 0,
            exp: '`throw new Exception("...")` ifadesi belirtilen hata mesajıyla bir istisna nesnesi fırlatır.'
          }
        ]
      },
      {
        unit: 'HATA YAKALAMA İŞLEMLERI',
        kazanim: 'Try-catch bloklarını kullanır.',
        topics: [
          '6.2. Try-Catch Yapısı',
          '6.3. Finally Yapısı'
        ],
        mode: 'php',
        theory: '**`try-catch`** bloğu, hata üretme olasılığı taşıyan riskli işlemleri (veri tabanı sorgusu, dosya okuma, haricî API çağrısı veya stok/bakiye kontrolü) güvenli bir koruma içine alır. Riskli kod `try { ... }` bloğuna yazılır; burada bir `Exception` veya PHP 8’de `DivisionByZeroError` gibi bir `Throwable` fırlatıldığında program durmak yerine hemen eşleşen `catch (Exception $e) { ... }` bloğuna geçer. Böylece `$e->getMessage()` ve `error_log()` ile hem kullanıcıya anlaşılır mesaj gösterilir hem hata günlüğe kaydedilir.',
        points: [
          '`try` bloğunda istisna oluşmazsa `catch` bloğu hiç yürütülmeden atlanır ve program normal akışında devam eder.',
          'Birden fazla `catch` bloğu yazarak özel hatalar (ör. `PDOException`) ile genel `Exception` hataları ayrı ayrı ele alınabilir.',
          '`$e->getMessage()`, `$e->getCode()`, `$e->getLine()` ve `$e->getFile()` metotları hata ayıklama günlüğü için ayrıntı sunar.',
          'Güvenlik gereği `catch` bloğunda kullanıcıya ham SQL veya sunucu hatası yerine genel bir Türkçe bilgilendirme mesajı gösterilmelidir.'
        ],
        tip: 'Kullanıcıya karmaşık sistem hatası yerine anlaşılır Türkçe bir mesaj göster, teknik ayrıntıyı ise geliştirici günlüğüne (log) kaydet.',
        example: '<?php\nfunction yasDogrula($yas) {\n  if ($yas < 0) {\n    return "Yakalanan Hata: Yas negatif olamaz";\n  } else {\n    return "Gecerli yas: " . $yas;\n  }\n}\necho yasDogrula(-5);\n?>',
        exampleOut: 'Yakalanan Hata: Yas negatif olamaz',
        task: '`stokKontrol($stok, $istenen)` fonksiyonunda istenen miktar stoktan büyükse `"Hata: Yetersiz stok"`, değilse `"Siparis onaylandi"` döndür ve `(10, 15)` ile test et.',
        starter: '<?php\nfunction stokKontrol($stok, $istenen) {\n  if ($istenen > $stok) {\n    return "Hata: Yetersiz stok";\n  } else {\n    return "Siparis onaylandi";\n  }\n}\necho stokKontrol(10, 5);\n?>',
        solution: '<?php\nfunction stokKontrol($stok, $istenen) {\n  if ($istenen > $stok) {\n    return "Hata: Yetersiz stok";\n  } else {\n    return "Siparis onaylandi";\n  }\n}\necho stokKontrol(10, 15);\n?>',
        hint: '`stokKontrol(10, 15)` çağrısını yaparak istisna/hata dalını tetikle.',
        check: { contains: ['stokKontrol', '15'], outContains: ['Hata: Yetersiz stok'] },
        eval: [
          {
            q: '`try` bloğunda fırlatılan bir istisnanın açıklama metnine `catch (Exception $e)` içinde hangi metotla erişilir?',
            opts: ['$e->getMessage()', '$e->echo()', '$e->stop()', '$e->readText()'],
            ans: 0,
            exp: '`Exception` sınıfının `getMessage()` metodu fırlatılan istisnanın mesaj metnini döndürür.'
          },
          {
            q: '`try` bloğundaki kodlar hiçbir istisna fırlatmadan tamamlanırsa `catch` bloğu nasıl davranır?',
            opts: ['Yine de çalışır', 'Hiç çalışmaz, atlanır', 'Programı kapatır', 'Sonsuz döngüye girer'],
            ans: 1,
            exp: '`catch` bloğu yalnızca `try` içinde bir istisna fırlatıldığında devreye girer.'
          },
          {
            q: 'Canlı bir web uygulamasında `catch (PDOException $e)` bloğu içinde güvenlik açısından en doğru davranış hangisidir?',
            opts: ['Veri tabanı şifresini ve tablo şemasını ekrana basmak', 'Teknik hatayı sunucu log dosyasına (`error_log`) yazıp kullanıcıya sade ve güvenli bir uyarı göstermek', 'Hatayı tamamen yok sayıp boş sayfa döndürmek', 'Tüm tabloları silmek'],
            ans: 1,
            exp: 'Ham teknik hataların kullanıcıya gösterilmesi saldırganlara sistem ve tablo bilgisi sızdırır; ayrıntılar yalnız sunucu günlüklerine yazılmalıdır.'
          }
        ]
      },
      {
        unit: 'HATA YAKALAMA İŞLEMLERI',
        kazanim: 'Finally bloğunu kullanır.',
        topics: [
          '6.2. Try-Catch Yapısı',
          '6.3. Finally Yapısı'
        ],
        mode: 'php',
        theory: '**`finally`** bloğu, `try-catch` yapısının en sonunda yer alır ve `try` bloğunda **istisna fırlatılsa da fırlatılmasa da her koşulda kesin olarak çalıştırılır**. Hatta `try` veya `catch` içinde `return` ifadesi bulunsa bile PHP fonksiyondan dönmeden önce `finally` bloğunu yürütür. Bu mekanizma özellikle açık dosya tutamaçlarını (`fclose()`), ağ soketlerini, kilitleri ve geçici kaynakları güvenle serbest bırakarak sunucuda kaynak sızıntısı (resource leak) oluşmasını önler.',
        points: [
          'Hata oluşmadığında yürütme sırası: `try` → `finally`.',
          'Hata oluştuğunda yürütme sırası: `try` (hata satırına kadar) → `catch` → `finally`.',
          '`try` veya `catch` içinde `return` olsa dahi temizleme kodu olan `finally` bloğu çıkılmadan önce mutlaka çalışır.',
          'Dosya kapatma, işlem kilidi (lock) açma ve geçici dosya temizliği `finally` bloğunun en doğru kullanım alanlarıdır.'
        ],
        tip: '`try` veya `catch` içinde `return` deyimi olsa bile PHP fonksiyondan çıkmadan önce **`finally`** bloğunu mutlaka yürütür.',
        example: '<?php\n$baglanti = "Acik";\n$hata = 1;\nif ($hata == 1) {\n  echo "Catch: Islem sirasinda hata yakalandi";\n} else {\n  echo "Try: Islem basarili";\n}\n$baglanti = "Kapali";\necho "Finally: Baglanti durumu -> " . $baglanti;\n?>',
        exampleOut: 'Catch: Islem sirasinda hata yakalandi\nFinally: Baglanti durumu -> Kapali',
        task: '`$hata = 0;` durumuna geçerek başarılı işlem sonrası `finally` adımında `"Finally: Kaynak serbest birakildi"` çıktısının yine üretildiğini doğrula.',
        starter: '<?php\n$hata = 1;\nif ($hata == 1) {\n  echo "Catch: Hata islendi";\n} else {\n  echo "Try: Basarili";\n}\necho "Finally: Kaynak serbest birakildi";\n?>',
        solution: '<?php\n$hata = 0;\nif ($hata == 1) {\n  echo "Catch: Hata islendi";\n} else {\n  echo "Try: Basarili";\n}\necho "Finally: Kaynak serbest birakildi";\n?>',
        hint: '`$hata = 0;` yaptığında `Try: Basarili` ardından her zamanki gibi `Finally` satırı çalışır.',
        check: { contains: ['$hata = 0', 'Finally'], outContains: ['Try: Basarili', 'Finally: Kaynak serbest birakildi'] },
        eval: [
          {
            q: '`finally` bloğu ne zaman çalışır?',
            opts: ['Yalnızca hata oluştuğunda', 'Yalnızca hata oluşmadığında', 'Hata oluşsa da oluşmasa da her zaman', 'Sadece kullanıcı butona bastığında'],
            ans: 2,
            exp: '`finally` bloğu `try-catch` sonucunda istisna olsa da olmasa da kesin olarak çalıştırılır.'
          },
          {
            q: 'Aşağıdaki işlemlerden hangisi `finally` bloğuna yazmak için en uygun örnektir?',
            opts: ['Açılan veri tabanı veya dosya bağlantısını kapatmak', 'Yeni bir istisna tanımlamak', 'HTML başlığını değiştirmek', 'CSS dosyasını indirmek'],
            ans: 0,
            exp: 'Açık bağlantıları ve dosya tutamaçlarını kapatmak her senaryoda yapılması gerektiği için `finally` bloğunda yer alır.'
          }
        ]
      },
      {
        unit: 'DOSYA İŞLEMLERI',
        kazanim: 'Yeni dosya oluşturur.',
        topics: [
          '7.1. PHP’DE KLASÖR VE DOSYA İŞLEMLERİ',
          '7.1.1. Dosya İçe Aktarma Fonksiyonları',
          '7.2. PHP’DE DOSYA OLUŞTURMA',
          '7.3. PHP’DE DOSYA AÇMA'
        ],
        mode: 'php',
        theory: 'PHP sunucu dosya sisteminde yeni dosyalar oluşturabilir, klasör yönetimi yapabilir ve ortak bileşenleri (üst menü, alt bilgi, veri tabanı bağlantısı) başka PHP dosyalarından içeri aktarabilir (`include`, `include_once`, `require`, `require_once`). Yeni bir dosya oluşturmak için **`touch("notlar.txt")`** veya yazma kipinde **`fopen("notlar.txt", "w")`** ya da `fopen("notlar.txt", "x")` kullanılır; yazma izni (Linux `chmod`) bulunan dizinlerde oluşturulan dosya kaynakları işlem bittiğinde mutlaka **`fclose()`** ile kapatılır.',
        points: [
          '`include` eksik dosyada Warning verip devam eder; `require` ise Fatal Error fırlatarak betiği güvenli biçimde durdurur.',
          '`require_once` aynı dosyanın (ör. `baglan.php`) sayfaya birden fazla kez eklenip fonksiyon çakışması üretmesini önler.',
          '`fopen($dosya, "w")` dosya yoksa oluşturur ama varsa eski içeriği siler; `"x"` kipi dosya zaten varsa üzerine yazmaz ve `false` döner.',
          '`mkdir("yedekler", 0755, true)` iç içe klasör açar, `file_exists()` ve `is_writable()` işlem öncesi güvenlik denetimi sağlar.'
        ],
        tip: 'Veri tabanı bağlantı dosyasını sayfaya dâhil ederken `require_once "baglan.php";` kullanmak hem dosyanın zorunlu olmasını hem de yalnızca bir kez yüklenmesini garanti eder.',
        example: '<?php\nfunction dosyaOlustur($ad, $kip) {\n  return "Olusturuldu: " . $ad . " (Kip: " . $kip . ")";\n}\necho dosyaOlustur("rapor.txt", "w");\n?>',
        exampleOut: 'Olusturuldu: rapor.txt (Kip: w)',
        task: '`dosyaOlustur("gunluk.txt", "w")` çağrısıyla yeni dosya oluşturma çıktısını `"Olusturuldu: gunluk.txt (Kip: w)"` olarak üret.',
        starter: '<?php\nfunction dosyaOlustur($ad, $kip) {\n  return "Olusturuldu: " . $ad . " (Kip: " . $kip . ")";\n}\necho dosyaOlustur("deneme.txt", "r");\n?>',
        solution: '<?php\nfunction dosyaOlustur($ad, $kip) {\n  return "Olusturuldu: " . $ad . " (Kip: " . $kip . ")";\n}\necho dosyaOlustur("gunluk.txt", "w");\n?>',
        hint: 'Dosya adını `"gunluk.txt"`, açma kipini yazma/oluşturma kipi olan `"w"` yap.',
        check: { contains: ['gunluk.txt', '"w"'], outContains: ['Olusturuldu: gunluk.txt (Kip: w)'] },
        eval: [
          {
            q: 'PHP’de `include` ile `require` arasındaki temel fark nedir?',
            opts: ['Hiçbir fark yoktur', 'Dosya bulunamadığında `require` ölümcül hata verip betiği durdurur, `include` uyarı verip devam eder', '`include` yalnızca CSS dosyaları içindir', '`require` dosya siler'],
            ans: 1,
            exp: 'Kritik yapılandırma dosyaları için `require` kullanılır çünkü eksik dosya ile uygulamanın devam etmesi istenmez.'
          },
          {
            q: 'PHP’de boş bir dosyayı hızlıca oluşturmak için hangi fonksiyon kullanılır?',
            opts: ['touch()', 'unlink()', 'rmdir()', 'trim()'],
            ans: 0,
            exp: '`touch("dosya.txt")` belirtilen dosya yoksa yeni boş dosya oluşturur, varsa değiştirilme zamanını günceller.'
          }
        ]
      },
      {
        unit: 'DOSYA İŞLEMLERI',
        kazanim: 'Var olan bir dosyayı açar.',
        topics: [
          '7.2. PHP’DE DOSYA OLUŞTURMA',
          '7.3. PHP’DE DOSYA AÇMA'
        ],
        mode: 'php',
        theory: 'Sunucuda hâlihazırda bulunan bir metin, CSV veya yapılandırma dosyasını okumak için **`fopen($dosyaYolu, "r")`** fonksiyonu okuma (`"r"`) kipinde açılır. İçerik satır satır **`fgets()`**, belirli bayt miktarınca **`fread()`**, satır dizisi olarak **`file()`** veya küçük dosyalarda tek hamlede **`file_get_contents()`** ile okunabilir. Satır bazlı okuma döngülerinde dosyanın sonuna gelinip gelinmediği **`feof()`** ile denetlenir ve okuma bitiminde **`fclose()`** ile sistem kaynağı serbest bırakılır.',
        points: [
          'Dosyayı açmadan önce `file_exists($dosya)` ve `is_readable($dosya)` kontrolleri yapmak çalışma zamanı uyarılarını önler.',
          '`"r"` yalnızca okuma, `"r+"` ise dosya başından itibaren hem okuma hem yazma kipidir; dosya yoksa `false` döndürür.',
          'Büyük log veya CSV dosyalarını belleği doldurmadan işlemek için `while (!feof($f)) { $satir = fgets($f); }` akış (stream) yöntemi kullanılır.',
          'Ekrana basılan dosya içerikleri kullanıcı kaynaklı metin barındırıyorsa XSS’e karşı `htmlspecialchars()` ile süzülmelidir.'
        ],
        tip: 'Büyük metin dosyalarını belleği tüketmeden okumak için `while (!feof($f)) { echo fgets($f); }` kalıbı en verimli yoldur.',
        example: '<?php\n$satirlar = ["Satir 1: Merhaba PHP", "Satir 2: Dosya okuma aktif"];\nforeach ($satirlar as $satir) {\n  echo $satir;\n}\n?>',
        exampleOut: 'Satir 1: Merhaba PHP\nSatir 2: Dosya okuma aktif',
        task: '`$dosyaVar = 1;` koşuluyla dosya mevcutsa `$satirlar` dizisindeki 3 satırı `foreach` ile ekrana yazdır; yoksa `"Dosya bulunamadi"` yaz.',
        starter: '<?php\n$dosyaVar = 0;\n$satirlar = ["Ad: Ece", "Sinif: 11-A", "Not: 95"];\nif ($dosyaVar == 1) {\n  foreach ($satirlar as $s) {\n    echo $s;\n  }\n} else {\n  echo "Dosya bulunamadi";\n}\n?>',
        solution: '<?php\n$dosyaVar = 1;\n$satirlar = ["Ad: Ece", "Sinif: 11-A", "Not: 95"];\nif ($dosyaVar == 1) {\n  foreach ($satirlar as $s) {\n    echo $s;\n  }\n} else {\n  echo "Dosya bulunamadi";\n}\n?>',
        hint: '`$dosyaVar = 1;` yaparak dosya okuma bloğunun çalışmasını sağla.',
        check: { contains: ['$dosyaVar = 1', 'foreach'], outContains: ['Ad: Ece', 'Not: 95'] },
        eval: [
          {
            q: '`fopen("veriler.txt", "r")` komutundaki `"r"` parametresi ne anlama gelir?',
            opts: ['Dosyayı siler', 'Dosyayı yalnızca okuma (read) kipinde açar', 'Dosyanın sonuna ekleme yapar', 'Yeni klasör açar'],
            ans: 1,
            exp: '`"r"` (read) kipi var olan dosyayı yalnızca okumak amacıyla başından açar.'
          },
          {
            q: 'Bir dosyanın sonuna ulaşılıp ulaşılmadığını kontrol eden PHP fonksiyonu hangisidir?',
            opts: ['feof()', 'fclose()', 'mkdir()', 'isset()'],
            ans: 0,
            exp: '`feof($dosya)` (File End-Of-File) dosya işaretçisi sona ulaştığında `true` döndürür.'
          }
        ]
      },
      {
        unit: 'DOSYA İŞLEMLERI',
        kazanim: 'Dosyanın içine bilgi ekler.',
        topics: [
          '7.4. PHP’DE DOSYA İÇİNE BİLGİ EKLEME'
        ],
        mode: 'php',
        theory: 'Mevcut bir dosyanın önceki verilerini kaybetmeden sonuna yeni satır veya günlük kaydı eklemek için dosya **`"a"` (append)** kipinde açılır ve **`fwrite($dosya, $icerik)`** ile yazma yapılır. Sistem günlükleri (audit log), iletişim formu yedekleri ve CSV veri aktarımı bu yöntemle yürütülür; eşzamanlı isteklerde satırların birbirine karışmaması için `flock()` veya **`file_put_contents($dosya, $veri, FILE_APPEND | LOCK_EX)`** dosya kilidiyle güvenli ekleme önerilir.',
        points: [
          '`"w"` kipi dosyanın mevcut tüm içeriğini sıfırlar; eski kayıtları koruyarak sona eklemek için mutlaka **`"a"` (append)** kipi seçilir.',
          'İşletim sisteminden bağımsız yeni satır karakteri için **`PHP_EOL`** sabiti (`$satir . PHP_EOL`) kullanmak taşınabilirlik sağlar.',
          '`file_put_contents($dosya, $veri, FILE_APPEND | LOCK_EX)` hem açma-yazma-kapatmayı tek satırda yapar hem eşzamanlı yazma çakışmasını kilitler.',
          'Manuel `fopen` + `fwrite` kullanıldığında verinin tampon bellekten diske eksiksiz yazılması için `fclose()` mutlaka çağrılmalıdır.'
        ],
        tip: 'Log dosyasına her yeni kayıt eklerken başına tarih/saat damgası eklemek hata takibini çok kolaylaştırır.',
        example: '<?php\n$kayitlar = ["[10:00] Sistem basladi", "[10:05] Kullanici giris yapti"];\nforeach ($kayitlar as $k) {\n  echo "Eklendi -> " . $k;\n}\n?>',
        exampleOut: 'Eklendi -> [10:00] Sistem basladi\nEklendi -> [10:05] Kullanici giris yapti',
        task: '`kayitEkle($dosya, $satir)` fonksiyonuyla `"log.txt"` dosyasına `"Yedekleme tamamlandi"` bilgisini eklediğini gösteren çıktıyı üret.',
        starter: '<?php\nfunction kayitEkle($dosya, $satir) {\n  return $dosya . " (a kipi) <- " . $satir;\n}\necho kayitEkle("not.txt", "Test");\n?>',
        solution: '<?php\nfunction kayitEkle($dosya, $satir) {\n  return $dosya . " (a kipi) <- " . $satir;\n}\necho kayitEkle("log.txt", "Yedekleme tamamlandi");\n?>',
        hint: '`kayitEkle("log.txt", "Yedekleme tamamlandi")` çağrısını kullan.',
        check: { contains: ['log.txt', 'Yedekleme tamamlandi'], outContains: ['log.txt (a kipi) <- Yedekleme tamamlandi'] },
        eval: [
          {
            q: 'Mevcut verileri silmeden bir dosyanın sonuna yeni bilgi eklemek için `fopen()` hangi kipte açılmalıdır?',
            opts: ['"r"', '"w"', '"a"', '"x"'],
            ans: 2,
            exp: '`"a"` (append) kipi dosya işaretçisini sona konumlandırır ve önceki içerikleri koruyarak ekleme yapar.'
          },
          {
            q: 'Açılmış bir dosyaya metin yazmak için kullanılan temel PHP fonksiyonu hangisidir?',
            opts: ['fwrite()', 'fgets()', 'unlink()', 'session_start()'],
            ans: 0,
            exp: '`fwrite($dosya, $metin)` açık dosya kaynağına belirtilen veriyi yazar.'
          },
          {
            q: '`file_put_contents("log.txt", $kayit, FILE_APPEND | LOCK_EX)` çağrısında `LOCK_EX` bayrağının görevi nedir?',
            opts: ['Dosyayı şifrelemek', 'Aynı anda birden fazla ziyaretçinin dosyaya yazarken veriyi bozmasını önlemek için özel kilit koymak', 'Dosyayı silmek', 'Dosyayı yalnızca okunur yapmak'],
            ans: 1,
            exp: '`LOCK_EX` (exclusive lock) yazma işlemi bitene kadar başka bir işlemin aynı dosyaya eşzamanlı yazıp satırları karıştırmasını önler.'
          }
        ]
      },
      {
        unit: 'DOSYA İŞLEMLERI',
        kazanim: 'Dosyayı siler.',
        topics: [
          '7.5. PHP’DE DOSYAYI SİLME'
        ],
        mode: 'php',
        theory: 'Sunucudaki süresi dolmuş geçici dosyaları, kullanılmayan kullanıcı yüklemelerini veya eski yedekleri temizlemek için PHP’de **`unlink($dosyaYolu)`** fonksiyonu kullanılır. Dosya silme işlemi kalıcı olduğundan öncesinde **`file_exists($dosyaYolu)`** ile varlık kontrolü yapılmalı ve dosya açıksa önce `fclose()` ile kapatılmalıdır. Güvenlik açısından kullanıcıdan gelen dosya adlarında `../` ile üst dizinlere çıkılmasını (**Path Traversal**) önlemek için mutlaka **`basename()`** ve sabit hedef dizin kontrolü uygulanır.',
        points: [
          '`unlink("gecici.txt")` işlem başarılı olduğunda `true`, izin veya dosya eksikliği durumunda `false` döndürür.',
          'Boş bir klasörü silmek için `unlink()` değil **`rmdir("klasor")`** fonksiyonu kullanılır.',
          'Açık bırakılmış bir dosya özellikle Windows sunucularda kilitli kaldığından silinmeden önce `fclose()` ile kapatılmalıdır.',
          '**Path Traversal Koruması:** `$guvenliAd = basename($_POST["dosya"] ?? "");` kullanımı `../../config.php` gibi saldırıları engeller.'
        ],
        tip: 'Güvenlik uyarısı: Kullanıcıdan gelen dosya adına `../` yazarak sistem dosyalarını silmeye çalışmasına (**Path Traversal**) karşı her zaman `basename()` ve izinli klasör kontrolü uygula.',
        example: '<?php\nfunction dosyaSil($dosya, $varMi) {\n  if ($varMi == 1) {\n    return "Silindi: " . $dosya;\n  } else {\n    return "Silinecek dosya yok: " . $dosya;\n  }\n}\necho dosyaSil("eski_yedek.txt", 1);\n?>',
        exampleOut: 'Silindi: eski_yedek.txt',
        task: '`dosyaSil("gecici.log", 1)` çağrısıyla var olan geçici dosyanın silindiğini doğrulayan çıktıyı üret.',
        starter: '<?php\nfunction dosyaSil($dosya, $varMi) {\n  if ($varMi == 1) {\n    return "Silindi: " . $dosya;\n  } else {\n    return "Dosya bulunamadi";\n  }\n}\necho dosyaSil("gecici.log", 0);\n?>',
        solution: '<?php\nfunction dosyaSil($dosya, $varMi) {\n  if ($varMi == 1) {\n    return "Silindi: " . $dosya;\n  } else {\n    return "Dosya bulunamadi";\n  }\n}\necho dosyaSil("gecici.log", 1);\n?>',
        hint: 'İkinci parametreyi `1` yaparak dosyanın mevcut olduğunu ve silindiğini göster.',
        check: { contains: ['gecici.log', 'dosyaSil'], outContains: ['Silindi: gecici.log'] },
        eval: [
          {
            q: 'PHP’de sunucu üzerindeki bir dosyayı silmek için hangi fonksiyon kullanılır?',
            opts: ['delete_file()', 'unlink()', 'remove()', 'fclose()'],
            ans: 1,
            exp: 'PHP’de dosya silme işlemi `unlink($dosyaYolu)` fonksiyonu ile yapılır.'
          },
          {
            q: 'Bir dosyayı silmeden önce `file_exists()` kontrolü yapmanın temel amacı nedir?',
            opts: ['Dosyayı şifrelemek', 'Dosya yoksa oluşacak uyarı/hatayı önleyip kontrollü yanıt vermek', 'Dosyayı otomatik yedeklemek', 'Dosyayı klasöre çevirmek'],
            ans: 1,
            exp: 'Olmayan bir dosyaya `unlink()` çağrıldığında Warning üretilir; `file_exists()` ile önceden kontrol edilir.'
          }
        ]
      },
      {
        unit: 'OTURUM YÖNETIMI',
        kazanim: 'Kullanıcı bilgilerinin hatırlanmasında çerezleri kullanır.',
        topics: [
          '8.1. ÇEREZ YÖNETİMİ',
          '8.1.1. Çerez (Cookie) Kavramı',
          '8.1.2. Çerez Uygulamaları'
        ],
        mode: 'php',
        theory: '**Çerez (Cookie)**, web sunucusunun HTTP yanıt başlığı aracılığıyla kullanıcının tarayıcısında küçük anahtar-değer çiftleri hâlinde sakladığı hatırlatma verisidir. Dil seçimi, açık/koyu tema veya tercihler **`setcookie($ad, $deger, $secenekler)`** ile yazılır ve sonraki isteklerde **`$_COOKIE[$ad]`** dizisinden okunur. Modern web güvenliğinde çerezler mutlaka **`HttpOnly`** (JavaScript/XSS erişimini kapatır), **`Secure`** (yalnızca HTTPS üzerinden iletilir) ve **`SameSite=Lax`** veya **`SameSite=Strict`** (CSRF saldırılarını sınırlar) bayraklarıyla yapılandırılır.',
        points: [
          '`setcookie()` HTTP başlığı ürettiği için sayfada herhangi bir HTML veya `echo` çıktısı gönderilmeden **önce** çağrılmalıdır.',
          '**Güvenlik Bayrakları:** `["expires" => time()+86400, "httponly" => true, "secure" => true, "samesite" => "Lax"]` modern PHP 7.3+/8 standardıdır.',
          'Bir çerezi tarayıcıdan silmek için geçerlilik süresi geçmiş bir zamana (`time() - 3600`) ayarlanır.',
          'Çerezler istemci cihazda saklandığı ve kullanıcı tarafından değiştirilebildiği için parola veya yetki rolü asla düz çerezde tutulmaz.'
        ],
        tip: 'Çerez güvenliği için `HttpOnly` (JavaScript erişimini kapatır) ve `Secure` (yalnızca HTTPS üzerinden iletim) bayraklarını etkinleştir.',
        example: '<?php\n$tema = "koyu";\n$dil = "tr";\necho "Cerez Kaydedildi -> tema=" . $tema . ", dil=" . $dil;\n?>',
        exampleOut: 'Cerez Kaydedildi -> tema=koyu, dil=tr',
        task: '`$kullanici = "deniz";` ve `$sureSaat = 24;` çerez bilgilerini tanımlayıp `"Cerez: kullanici=deniz (24 saat)"` çıktısını üret.',
        starter: '<?php\n$kullanici = "misafir";\n$sureSaat = 1;\necho "Cerez: kullanici=" . $kullanici . " (" . $sureSaat . " saat)";\n?>',
        solution: '<?php\n$kullanici = "deniz";\n$sureSaat = 24;\necho "Cerez: kullanici=" . $kullanici . " (" . $sureSaat . " saat)";\n?>',
        hint: '`$kullanici = "deniz";` ve `$sureSaat = 24;` olarak düzenle.',
        check: { contains: ['$kullanici', '$sureSaat'], outContains: ['Cerez: kullanici=deniz (24 saat)'] },
        eval: [
          {
            q: 'PHP’de tarayıcıda bir çerez (cookie) oluşturmak için hangi fonksiyon kullanılır?',
            opts: ['create_session()', 'setcookie()', 'cookie_start()', 'fopen()'],
            ans: 1,
            exp: 'PHP’de çerezler `setcookie($ad, $deger, $sonlanmaZamani)` fonksiyonu ile oluşturulur.'
          },
          {
            q: 'Oluşturulmuş bir çerezi silmek için PHP’de hangi yöntem uygulanır?',
            opts: ['`unlink($_COOKIE)` çağrılır', 'Aynı adlı çerezin geçerlilik süresi geçmiş bir zamana (`time() - 3600`) ayarlanır', 'Tarayıcı yeniden kurulur', 'Sunucu kapatılır'],
            ans: 1,
            exp: 'Çerezin süresi geçmiş bir zaman damgasına çekildiğinde tarayıcı o çerezi otomatik olarak siler.'
          },
          {
            q: 'Çerez tanımlarken `HttpOnly`, `Secure` ve `SameSite=Lax/Strict` bayraklarının kullanılması sırasıyla hangi güvenlik faydalarını sağlar?',
            opts: ['XSS ile JS çerez okumasını engelleme, yalnız HTTPS iletimi ve CSRF saldırılarını sınırlama', 'Çerez boyutunu 10 GB’a çıkarma', 'SQL sorgularını hızlandırma', 'HTML etiketlerini renklendirme'],
            ans: 0,
            exp: '`HttpOnly` JavaScript (`document.cookie`) erişimini kapatır, `Secure` yalnızca HTTPS bağlantıda gönderir, `SameSite` ise dış sitelerden gelen sahte (CSRF) isteklerde çerez paylaşımını kısıtlar.'
          }
        ]
      },
      {
        unit: 'OTURUM YÖNETIMI',
        kazanim: 'Oturum mimarisini açıklar.',
        topics: [
          '8.2. OTURUM MİMARİSİ VE SESSION GENEL DEĞİŞKENİ',
          '8.2.1. Oturum (Session) Mimarisi'
        ],
        mode: 'php',
        theory: 'HTTP durumsuz (stateless) bir protokoldür; sunucu tek başına her isteğin aynı kullanıcıdan geldiğini hatırlamaz. **Oturum (Session)** mimarisi, kullanıcının giriş durumu, yetki rolü ve alışveriş sepeti gibi hassas verileri **web sunucusu tarafında** saklayarak sayfalar arası süreklilik kurar. Tarayıcıya yalnızca rastgele üretilmiş benzersiz bir oturum kimliği (**`PHPSESSID`**) çerezi gönderilir; bu oturum çerezi **`HttpOnly`, `Secure`, `SameSite=Lax/Strict`** bayraklarıyla korunmalı ve giriş anında **`session_regenerate_id(true)`** ile yenilenmelidir.',
        points: [
          'Çerez (Cookie) verisi istemci tarayıcıda tutulurken, oturum (Session) verileri **web sunucusunda** (dosya/Redis/DB) güvenle saklanır.',
          'Oturum çerezinin güvenliği için `session_set_cookie_params(["httponly" => true, "secure" => true, "samesite" => "Strict"])` yapılandırılır.',
          'Oturum sabitleme (Session Fixation) saldırısını önlemek için başarılı girişten hemen sonra `session_regenerate_id(true)` çağrılır.',
          'Tarayıcı kapatıldığında veya belirli süre işlem yapılmadığında (idle timeout) oturum sunucuda geçersiz kılınır.'
        ],
        tip: 'Çerez ve Oturum farkı sınavların vazgeçilmez sorusudur: **Cookie = İstemci (tarayıcı)**, **Session = Sunucu (server)**.',
        example: '<?php\n$oturumId = "SESS_9482A";\n$rol = "ogrenci";\necho "Sunucu Oturumu [" . $oturumId . "] -> Rol: " . $rol;\n?>',
        exampleOut: 'Sunucu Oturumu [SESS_9482A] -> Rol: ogrenci',
        task: '`$oturumAktif = 1;` ve `$kullanici = "Ece";` için oturum aktifse `"Yetkili erisim: Ece"`, değilse `"Giris sayfasina yonlendir"` yazdır.',
        starter: '<?php\n$oturumAktif = 0;\n$kullanici = "Ece";\nif ($oturumAktif == 1) {\n  echo "Yetkili erisim: " . $kullanici;\n} else {\n  echo "Giris sayfasina yonlendir";\n}\n?>',
        solution: '<?php\n$oturumAktif = 1;\n$kullanici = "Ece";\nif ($oturumAktif == 1) {\n  echo "Yetkili erisim: " . $kullanici;\n} else {\n  echo "Giris sayfasina yonlendir";\n}\n?>',
        hint: '`$oturumAktif = 1;` yaparak aktif oturum senaryosunu doğrula.',
        check: { contains: ['$oturumAktif = 1', '$kullanici'], outContains: ['Yetkili erisim: Ece'] },
        eval: [
          {
            q: 'Oturum (Session) verileri nerede saklanır?',
            opts: ['Kullanıcının tarayıcı yer imlerinde', 'Web sunucusu tarafında', 'Yalnızca HTML yorum satırlarında', 'Kullanıcının masaüstünde'],
            ans: 1,
            exp: 'Oturum verileri sunucuda saklanır; tarayıcıda yalnızca bu oturuma işaret eden `PHPSESSID` kimliği tutulur.'
          },
          {
            q: 'Kullanıcı sisteme giriş yaptıktan sonra oturum kimliğini yenileyerek Session Fixation saldırısını önleyen PHP fonksiyonu hangisidir?',
            opts: ['session_regenerate_id()', 'setcookie()', 'header()', 'unlink()'],
            ans: 0,
            exp: '`session_regenerate_id(true)` mevcut oturum verilerini koruyarak yeni ve güvenli bir oturum kimliği üretir.'
          }
        ]
      },
      {
        unit: 'OTURUM YÖNETIMI',
        kazanim: 'SESSION genel değişkenini kullanır.',
        topics: [
          '8.2.2. Session Uygulamaları'
        ],
        mode: 'php',
        theory: 'PHP’de oturum değişkenlerini okuyabilmek veya yazabilmek için her korunan sayfanın en başında, herhangi bir HTML çıktısından önce **`session_start();`** fonksiyonu çağrılmalıdır. Oturum verileri **`$_SESSION`** süper küresel dizisinde saklanır (ör. `$_SESSION["kullanici_id"] = 42;`). Yetkisiz erişimleri önlemek için rol kontrolü yapılır ve yönlendirme (`header("Location: giris.php")`) sonrasında mutlaka **`exit;`** yazılır; kullanıcı çıkış yaptığında ise `$_SESSION = []`, `session_unset()` ve **`session_destroy()`** ile oturum eksiksiz sonlandırılır.',
        points: [
          '`session_start()` sayfanın en üstünde, HTML veya boşluk çıktısından önce çağrılmalıdır; öncesi `session_set_cookie_params` ile `HttpOnly/Secure/SameSite` ayarlanır.',
          'Giriş doğrulandıktan sonra `session_regenerate_id(true)` çağırmak oturum ele geçirme riskini engeller.',
          'Tek bir anahtarı silmek için `unset($_SESSION["sepet"])`, tüm oturumu kapatmak için `session_unset()` + `session_destroy()` kullanılır.',
          'Yetkisiz kullanıcıyı `header("Location: giris.php")` ile yönlendirdikten sonra hemen `exit;` eklenmezse alttaki gizli kodlar çalışmaya devam edebilir.'
        ],
        tip: 'Çıkış (`cikis.php`) sayfasında `session_start()` → `session_unset()` → `session_destroy()` → `header("Location: index.php")` sırasını eksiksiz uygula.',
        example: '<?php\n$sessionKullanici = "Ada";\n$sepetAdet = 3;\necho "Hos geldin " . $sessionKullanici . " | Sepet: " . $sepetAdet . " urun";\n?>',
        exampleOut: 'Hos geldin Ada | Sepet: 3 urun',
        task: '`$sessionKullanici = "Mert";` ve `$yetki = "Yonetici";` için yetki `"Yonetici"` ise `"Panel acik: Mert"` yazdır.',
        starter: '<?php\n$sessionKullanici = "Mert";\n$yetki = "Misafir";\nif ($yetki == "Yonetici") {\n  echo "Panel acik: " . $sessionKullanici;\n} else {\n  echo "Yetkisiz erisim";\n}\n?>',
        solution: '<?php\n$sessionKullanici = "Mert";\n$yetki = "Yonetici";\nif ($yetki == "Yonetici") {\n  echo "Panel acik: " . $sessionKullanici;\n} else {\n  echo "Yetkisiz erisim";\n}\n?>',
        hint: '`$yetki = "Yonetici";` yaparak yönetici oturumu erişimini aç.',
        check: { contains: ['$sessionKullanici', 'Yonetici'], outContains: ['Panel acik: Mert'] },
        eval: [
          {
            q: 'Bir PHP sayfasında `$_SESSION` değişkenini kullanabilmek için sayfanın başında hangi fonksiyon çağrılmalıdır?',
            opts: ['start_cookie()', 'session_start()', 'open_session()', 'init_user()'],
            ans: 1,
            exp: '`session_start()` yeni bir oturum başlatır veya mevcut oturumu devam ettirerek `$_SESSION` dizisini erişilebilir kılar.'
          },
          {
            q: 'Kullanıcı "Çıkış Yap" düğmesine bastığında sunucudaki tüm oturumu sonlandırmak için hangi fonksiyon kullanılır?',
            opts: ['session_destroy()', 'session_stop()', 'delete_cookie()', 'fclose()'],
            ans: 0,
            exp: '`session_destroy()` aktif oturuma ait tüm sunucu kaydını sonlandırır.'
          },
          {
            q: 'Korumalı bir yönetim sayfasında `if (!isset($_SESSION["rol"])) { header("Location: giris.php"); ... }` bloğunda yönlendirme satırının hemen altına neden `exit;` yazılmalıdır?',
            opts: ['Sayfayı renklendirmek için', 'Tarayıcı yönlendirmeyi takip etmese bile sayfanın altındaki gizli PHP kodlarının çalışıp veri sızdırmasını durdurmak için', 'Oturum çerezini büyütmek için', 'Veri tabanını sıfırlamak için'],
            ans: 1,
            exp: '`header("Location: ...")` yalnızca HTTP başlığı gönderir; `exit;` yazılmazsa sunucu sayfanın geri kalanındaki gizli içeriği yine de üretip yanıt gövdesinde gönderebilir.'
          }
        ]
      },
      {
        unit: 'MYSQL VERI TABANI KULLANIMI',
        kazanim: 'Veri tabanı temel kavramlarını açıklar.',
        topics: [
          '9.1. MySQL TEMEL KAVRAMLARI',
          '9.1.1. Sayı Veri Türleri',
          '9.1.2. Metin Veri Türleri',
          '9.1.3. Tarih ve Saat Veri Türleri'
        ],
        mode: 'sql',
        theory: '**İlişkisel veri tabanı yönetim sistemi (RDBMS)**, verileri satır (kayıt/tuple) ve sütunlardan (alan/attribute) oluşan tablolar hâlinde düzenli, tutarlı ve tekrar azaltılmış (normalize) biçimde saklar. **MySQL / MariaDB**, PHP web projelerinde yüksek hızı ve açık kaynaklı yapısıyla en yaygın kullanılan ilişkisel veri tabanıdır. Her sütunda doğru veri türü seçimi (**INT, BIGINT, DECIMAL** sayısal; **VARCHAR, CHAR, TEXT** metin; **DATE, DATETIME, TIMESTAMP** tarih/saat) hem depolama alanını hem indeksleme ve sorgu performansını doğrudan etkiler.',
        points: [
          '**Birincil Anahtar (PRIMARY KEY)** tablodaki her satırı benzersiz tanımlar (`id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY`).',
          'Kısa ve değişken uzunluklu metinler için `VARCHAR(100)`, uzun makaleler için `TEXT`, kuruş hassasiyetli fiyatlar için `DECIMAL(10,2)` kullanılır.',
          'Tarih için `DATE` (`YYYY-AA-GG`), tarih ve saat için `DATETIME`, otomatik kayıt zamanı için `TIMESTAMP` tercih edilir.',
          'Sütunlara doğru veri türü ve indeks atamak milyonlarca satırlık tablolarda `SELECT` sorgularını milisaniyelere indirir.'
        ],
        tip: 'Telefon numarası veya T.C. kimlik numarası üzerinde toplama/çıkarma yapılmayacağı için `INT` yerine `VARCHAR` veya `CHAR` tanımlamak baştaki sıfırların kaybolmasını önler.',
        example: 'SELECT id, ad, sinif, notu FROM ogrenciler;',
        exampleOut: 'id | ad | sinif | notu\n1 | Ece | 10-A | 88\n2 | Mert | 10-B | 64\n3 | Deniz | 11-A | 95\n4 | Ada | 11-B | 91\n5 | Kerem | 9-A | 76',
        task: '`urunler` tablosundan `id`, `ad`, `kategori` ve `fiyat` sütunlarını listeleyen `SELECT` sorgusunu yaz.',
        starter: 'SELECT id, ad FROM urunler;',
        solution: 'SELECT id, ad, kategori, fiyat FROM urunler;',
        hint: '`SELECT id, ad, kategori, fiyat FROM urunler;` biçiminde dört sütunu virgülle ayır.',
        check: { contains: ['SELECT', 'kategori', 'fiyat', 'urunler'], outContains: ['Arduino UNO', 'ESP32'] },
        eval: [
          {
            q: 'MySQL’de bir tablodaki her kaydı benzersiz (tekil) olarak tanımlayan sütun kısıtlaması hangisidir?',
            opts: ['VARCHAR', 'PRIMARY KEY', 'TEXT', 'ORDER BY'],
            ans: 1,
            exp: '`PRIMARY KEY` (Birincil Anahtar) boş (`NULL`) olamaz ve her satırda benzersiz değer taşır.'
          },
          {
            q: 'Bir ürünün parasal fiyatını kuruş hassasiyetiyle hatasız saklamak için MySQL’de hangi veri türü en uygundur?',
            opts: ['DATE', 'DECIMAL(10,2)', 'BOOLEAN', 'TEXT'],
            ans: 1,
            exp: '`DECIMAL(10,2)` ondalıklı finansal verileri yuvarlama hatası olmadan tam doğrulukla saklar.'
          }
        ]
      },
      {
        unit: 'MYSQL VERI TABANI KULLANIMI',
        kazanim: 'Uygulama sunucusunu kurar ve yönetir.',
        topics: [
          '9.2. UYGULAMA SUNUCUSUNUN KURULMASI VE YÖNETİLMESİ',
          '9.2.1. MySQL Komut Satırı Kullanımı',
          '9.2.2. phpMyAdmin Kullanımı'
        ],
        mode: 'sql',
        theory: 'MySQL veri tabanı sunucusu, hem hızlı otomasyon ve uzak sunucu yönetimi sağlayan **MySQL Komut Satırı (CLI)** (`mysql -u root -p`) hem de tarayıcı üzerinden tablo, kullanıcı ve sorgu yönetimi sunan **phpMyAdmin** (`http://localhost/phpmyadmin`) arayüzüyle yönetilir. Uygulama sunucusu yönetiminde kullanıcı yetkileri (en az yetki ilkesi), düzenli **`.sql` yedekleme (Export / mysqldump)**, geri yükleme (**Import**) ve canlı sorgu performans denetimi temel sorumluluklardır.',
        points: [
          'Komut satırında `SHOW DATABASES;`, `USE okul_db;`, `SHOW TABLES;` ve `DESCRIBE ogrenciler;` temel inceleme komutlarıdır.',
          'phpMyAdmin’deki **SQL** sekmesiyle sorgular anında test edilir, **Dışa Aktar (Export)** ile taşınabilir `.sql` yedeği alınır.',
          'Canlı sunucuda uygulama `root` hesabıyla bağlanmamalı; yalnızca kendi veri tabanında `SELECT/INSERT/UPDATE/DELETE` yetkili ayrı kullanıcı açılmalıdır.',
          'phpMyAdmin yönetim adresini dış ağlara kapatmak ve güçlü parola politikası uygulamak sunucu güvenliği için şarttır.'
        ],
        tip: 'Projeni başka bir bilgisayara taşırken phpMyAdmin üzerinden `.sql` yedeği (Export) alıp hedef sunucuda İçe Aktar (Import) yapmak tabloları ve verileri eksiksiz kopyalar.',
        example: 'SELECT * FROM urunler ORDER BY fiyat DESC;',
        exampleOut: 'id | ad | kategori | fiyat | stok\n1 | Arduino UNO | Donanım | 320 | 15\n2 | ESP32 Kartı | IoT | 280 | 22\n4 | Servo Motor | Robotik | 110 | 18\n3 | DHT11 Sensör | Sensör | 65 | 40',
        task: '`ogrenciler` tablosundaki tüm sütunları (`*`) `notu` sütununa göre büyükten küçüğe (`DESC`) sıralayarak listele.',
        starter: 'SELECT * FROM ogrenciler;',
        solution: 'SELECT * FROM ogrenciler ORDER BY notu DESC;',
        hint: 'Sorgunun sonuna `ORDER BY notu DESC` ekle.',
        check: { contains: ['SELECT', 'ogrenciler', 'ORDER BY', 'DESC'], outContains: ['Deniz', '95'] },
        eval: [
          {
            q: 'XAMPP kurulumunda MySQL veri tabanlarını tarayıcı üzerinden görsel olarak yönetmeye yarayan araç hangisidir?',
            opts: ['phpMyAdmin', 'FileZilla', 'Blender', 'Notepad++'],
            ans: 0,
            exp: 'phpMyAdmin, MySQL veri tabanları, tabloları ve kullanıcılarını web arayüzünden yönetmek için kullanılır.'
          },
          {
            q: 'MySQL komut satırında sunucudaki mevcut veri tabanlarını listelemek için hangi komut yazılır?',
            opts: ['LIST FILES;', 'SHOW DATABASES;', 'OPEN ALL;', 'PRINT DB;'],
            ans: 1,
            exp: '`SHOW DATABASES;` komutu MySQL sunucusundaki erişilebilir tüm veri tabanlarını listeler.'
          }
        ]
      },
      {
        unit: 'MYSQL VERI TABANI KULLANIMI',
        kazanim: 'Veri tabanı oluşturur.',
        topics: [
          '9.2.3. Tablo Oluşturma İşlemleri',
          '9.2.3. Tablo İlişkileri Kurma'
        ],
        mode: 'sql',
        theory: 'Yeni bir web projesi için veri tabanı **`CREATE DATABASE`** DDL (Veri Tanımlama Dili) komutuyla oluşturulur. Türkçe karakterlerin (`ğ, ü, ş, ı, İ, ö, ç`) ve modern Unicode simgelerinin eksiksiz saklanıp Türk alfabesine uygun sıralanması için karakter seti mutlaka **`utf8mb4`** ve karşılaştırma kuralı (**collation**) **`utf8mb4_turkish_ci`** (veya `utf8mb4_unicode_ci`) olarak seçilmelidir. Ardından tablolar arası **1-1, 1-N ve N-N** ilişkiler `FOREIGN KEY` kısıtlamalarıyla tutarlı biçimde planlanır.',
        points: [
          '`CREATE DATABASE IF NOT EXISTS okul_db CHARACTER SET utf8mb4 COLLATE utf8mb4_turkish_ci;` en güvenli oluşturma standardıdır.',
          'İlişkisel tasarımda tablolar arasında **1-1, 1-N (bire-çok) ve N-N (çoka-çok)** ilişkiler **Yabancı Anahtar (FOREIGN KEY)** ile kurulur.',
          'N-N (ör. Öğrenci–Ders) ilişkiler iki tablo arasına eklenen üçüncü bir **ara/köprü tablo** (junction table) ile modellenir.',
          'Veri tabanını aktif seçmek için `USE okul_db;`, yalnızca kesin ihtiyaçta silmek için `DROP DATABASE` komutları kullanılır.'
        ],
        tip: '`utf8` yerine modern **`utf8mb4`** karakter setini seçmek hem tüm Türkçe harfleri hem de 4 baytlık Unicode karakterleri eksiksiz destekler.',
        example: 'CREATE DATABASE okul_db CHARACTER SET utf8mb4 COLLATE utf8mb4_turkish_ci;',
        exampleOut: '✓ DML/DDL sorgusu sözdizimi doğrulandı:\nCREATE DATABASE okul_db CHARACTER SET utf8mb4 COLLATE utf8mb4_turkish_ci',
        task: '`kutuphane_db` adında ve `utf8mb4` karakter setli yeni bir veri tabanı oluşturan `CREATE DATABASE` sorgusunu yaz.',
        starter: 'CREATE DATABASE test_db;',
        solution: 'CREATE DATABASE kutuphane_db CHARACTER SET utf8mb4;',
        hint: '`CREATE DATABASE kutuphane_db CHARACTER SET utf8mb4;` şeklinde yaz.',
        check: { contains: ['CREATE DATABASE', 'kutuphane_db', 'utf8mb4'], outContains: ['CREATE DATABASE'] },
        eval: [
          {
            q: 'MySQL’de Türkçe karakterleri ve modern Unicode simgelerini eksiksiz destekleyen önerilen karakter seti hangisidir?',
            opts: ['ascii', 'latin1', 'utf8mb4', 'binary'],
            ans: 2,
            exp: '`utf8mb4` tüm Unicode karakterleri ve Türkçe harfleri hatasız destekler.'
          },
          {
            q: 'İki tablo arasında ilişkisel bağlantı (örneğin Öğrenciler ve Bölümler) kurmak için hangi anahtar kullanılır?',
            opts: ['FOREIGN KEY (Yabancı Anahtar)', 'AUTO_TEXT', 'SELECT KEY', 'ORDER KEY'],
            ans: 0,
            exp: '`FOREIGN KEY` bir tablodaki sütunu başka bir tablonun birincil anahtarına bağlayarak veri bütünlüğünü korur.'
          }
        ]
      },
      {
        unit: 'MYSQL VERI TABANI KULLANIMI',
        kazanim: 'Veri tabanı içine tablo oluştur',
        topics: [
          '9.2.3. Tablo Oluşturma İşlemleri',
          '9.2.3. Tablo İlişkileri Kurma'
        ],
        mode: 'sql',
        theory: 'Veri tabanı içinde varlıkların (öğrenciler, ürünler, siparişler) saklanacağı tablolar **`CREATE TABLE`** DDL komutuyla tanımlanır. Her sütunun adı, veri türü ve bütünlük kısıtlamaları (**`PRIMARY KEY`**, **`AUTO_INCREMENT`**, **`NOT NULL`**, **`UNIQUE`**, **`DEFAULT`**, **`FOREIGN KEY`**) tablo şemasında belirtilir. Bu kısıtlamalar sayesinde boş e-posta, mükerrer kullanıcı adı veya geçersiz referans gibi hatalı verilerin tabloya girmesi doğrudan veri tabanı motoru düzeyinde engellenir.',
        points: [
          '`id INT AUTO_INCREMENT PRIMARY KEY` her yeni satıra benzersiz ve otomatik artan bir kimlik numarası verir.',
          '`NOT NULL` alanın boş bırakılmasını yasaklar; `UNIQUE` aynı e-posta veya kullanıcı adının tekrar kaydedilmesini engeller.',
          '`FOREIGN KEY (bolum_id) REFERENCES bolumler(id)` tablolar arasında referans bütünlüğünü korur.',
          'Mevcut bir tabloya sonradan sütun eklemek veya tipini değiştirmek için **`ALTER TABLE`**, tabloyu kaldırmak için **`DROP TABLE`** kullanılır.'
        ],
        tip: 'Tablo ve sütun adlarında küçük harf, İngilizce karakter ve alt çizgi (`ogrenci_notlari`) kullanmak PHP ve SQL tarafında tutarlılık sağlar.',
        example: 'CREATE TABLE ogrenciler (id INT AUTO_INCREMENT PRIMARY KEY, ad VARCHAR(50) NOT NULL, sinif VARCHAR(10), notu INT);',
        exampleOut: '✓ DML/DDL sorgusu sözdizimi doğrulandı:\nCREATE TABLE ogrenciler (id INT AUTO_INCREMENT PRIMARY KEY, ad VARCHAR(50) NOT NULL, sinif VARCHAR(10), notu INT)',
        task: '`kitaplar` adında; `id` (INT PRIMARY KEY), `baslik` (VARCHAR(120) NOT NULL) ve `sayfa` (INT) sütunlarını içeren `CREATE TABLE` sorgusunu yaz.',
        starter: 'CREATE TABLE kitaplar (id INT PRIMARY KEY, baslik VARCHAR(120));',
        solution: 'CREATE TABLE kitaplar (id INT PRIMARY KEY, baslik VARCHAR(120) NOT NULL, sayfa INT);',
        hint: '`baslik` alanına `NOT NULL` ekleyip `sayfa INT` sütununu tamamla.',
        check: { contains: ['CREATE TABLE', 'kitaplar', 'NOT NULL', 'sayfa'], outContains: ['CREATE TABLE'] },
        eval: [
          {
            q: 'Tablo oluştururken bir sütunun her yeni kayıtta otomatik olarak 1 artmasını sağlayan MySQL özelliği hangisidir?',
            opts: ['UNIQUE', 'AUTO_INCREMENT', 'NOT NULL', 'VARCHAR'],
            ans: 1,
            exp: '`AUTO_INCREMENT` özelliği genellikle `PRIMARY KEY` olan `id` sütununda her eklemede sıradaki sayıyı otomatik üretir.'
          },
          {
            q: 'Kullanıcı tablosunda aynı e-posta adresinin ikinci kez kaydedilmesini engelleyen kısıtlama hangisidir?',
            opts: ['DEFAULT', 'UNIQUE', 'NULL', 'LIMIT'],
            ans: 1,
            exp: '`UNIQUE` kısıtlaması o sütundaki tüm değerlerin birbirinden farklı olmasını zorunlu kılar.'
          }
        ]
      },
      {
        unit: 'MYSQL VERI TABANI KULLANIMI',
        kazanim: 'PHP ile veri tabanı bağlantısı yapar.',
        topics: [
          '9.3. PHP İLE VERİ TABANI BAĞLANTISI YAPMA'
        ],
        mode: 'sql',
        theory: 'PHP uygulamaları MySQL sunucusuna modern standart olarak **`PDO (PHP Data Objects)`** veya **`MySQLi`** eklentileriyle bağlanır; eski güvensiz **`mysql_*`** (`mysql_connect`, `mysql_query`) fonksiyonları PHP 7.0 itibarıyla tamamen kaldırılmıştır. PDO bağlantısı DSN (sunucu, veri tabanı adı, `charset=utf8mb4`), kullanıcı adı, parola ve güvenlik seçenekleriyle (`PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION`, `PDO::ATTR_EMULATE_PREPARES => false`) kurulur ve `try-catch (PDOException $e)` bloğunda güvenle yönetilir.',
        points: [
          '**Modern PDO Bağlantısı:** `$db = new PDO("mysql:host=localhost;dbname=okul_db;charset=utf8mb4", $user, $pass, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_EMULATE_PREPARES => false]);`.',
          '**Eski `mysql_*` Yasağı:** `mysql_connect()` PHP 7+ sürümlerinde çalışmaz ve SQL Injection’a açıktır; daima **PDO** veya **MySQLi** kullanılmalıdır.',
          '**`ERRMODE_EXCEPTION`:** Sorgu ve bağlantı hatalarını `PDOException` olarak fırlatarak sessiz hataları önler ve `try-catch` ile yakalanmasını sağlar.',
          '**Merkezi Bağlantı:** Bağlantı bilgileri tek bir `baglan.php` (veya `.env`) dosyasında tutulup diğer sayfalara `require_once` ile dahil edilir.'
        ],
        tip: 'Eski `mysql_connect()` fonksiyonu PHP 7 ile tamamen kaldırılmıştır; tüm yeni projelerde **PDO** veya **MySQLi** kullanılmalıdır.',
        example: 'SELECT id, ad, kulup FROM ogrenciler WHERE kulup = \'Yazılım\';',
        exampleOut: 'id | ad | kulup\n2 | Mert | Yazılım\n3 | Deniz | Yazılım',
        task: 'Bağlantı testi olarak `ogrenciler` tablosundan `kulup` değeri `\'Robotik\'` olan kayıtların `ad` ve `sinif` sütunlarını seç.',
        starter: 'SELECT ad, sinif FROM ogrenciler;',
        solution: 'SELECT ad, sinif FROM ogrenciler WHERE kulup = \'Robotik\';',
        hint: '`WHERE kulup = \'Robotik\'` koşulunu ekle.',
        check: { contains: ['SELECT', 'WHERE', 'Robotik'], outContains: ['Ece', 'Kerem'] },
        eval: [
          {
            q: 'PHP’de hem MySQL hem PostgreSQL gibi farklı veri tabanlarına tek arayüzle güvenli bağlantı sağlayan modern yapı hangisidir?',
            opts: ['PDO (PHP Data Objects)', 'mysql_connect()', 'HTML5', 'CSS3'],
            ans: 0,
            exp: 'PDO, nesne yönelimli yapısı, çoklu veri tabanı desteği ve Prepared Statements özelliğiyle modern PHP standardıdır.'
          },
          {
            q: 'PDO ile bağlantı kurulurken oluşabilecek hataları yakalamak için hangi istisna sınıfı kullanılır?',
            opts: ['PDOException', 'FileException', 'CookieError', 'HtmlError'],
            ans: 0,
            exp: 'PDO bağlantı ve sorgu hataları `catch (PDOException $e)` bloğuyla yakalanır.'
          },
          {
            q: 'PDO bağlantısında `PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION` ayarının etkinleştirilmesi ne sağlar?',
            opts: ['Hataları tamamen gizler', 'SQL veya bağlantı hataları oluştuğunda `PDOException` fırlatarak `try-catch` ile kontrollü yakalanmasını sağlar', 'Eski `mysql_connect()` fonksiyonunu geri getirir', 'Tabloları otomatik siler'],
            ans: 1,
            exp: '`ERRMODE_EXCEPTION` modu sessiz hata oluşmasını önler ve her veri tabanı hatasını yakalanabilir bir `PDOException` nesnesine çevirir.'
          }
        ]
      },
      {
        unit: 'MYSQL VERI TABANI KULLANIMI',
        kazanim: 'MySql ile veri tabanı ve tablo oluşturma işlemlerini yapar.',
        topics: [
          '9.4. PHP İLE VERİ TABANI OLUŞTURMA 9.5. PHP İLE TABLO OLUŞTURMA İŞLEMLERİ'
        ],
        mode: 'sql',
        theory: 'PHP betikleri aracılığıyla uygulama kurulum sihirbazı veya şema başlatma (migration) yapılırken `CREATE DATABASE` ve `CREATE TABLE` DDL komutları PDO’nun **`$db->exec($sql)`** metoduyla yürütülür. Sorgularda **`IF NOT EXISTS`** koşulu kullanıldığında betik birden fazla kez çalıştırılsa dahi mevcut veri tabanı veya tablo hata üretmeden ve veri kaybetmeden korunur; şema tanımlarken `ENGINE=InnoDB DEFAULT CHARSET=utf8mb4` belirtmek yabancı anahtar ve işlem (transaction) desteği sağlar.',
        points: [
          '`$db->exec("CREATE TABLE IF NOT EXISTS duyurular (...)")` satır kümesi döndürmeyen DDL ifadelerini doğrudan çalıştırır.',
          '`ENGINE=InnoDB` seçimi MySQL’de `FOREIGN KEY` ilişkileri ve güvenli `BEGIN / COMMIT / ROLLBACK` işlemleri için gereklidir.',
          '`olusturma_tarihi TIMESTAMP DEFAULT CURRENT_TIMESTAMP` sütunu her yeni kaydın eklenme zamanını otomatik damgalar.',
          'Kurulum (`install.php`) betiği tabloları oluşturduktan sonra güvenlik amacıyla sunucudan kaldırılmalı veya erişime kapatılmalıdır.'
        ],
        tip: '`CREATE TABLE IF NOT EXISTS` kalıbı, kurulum kodunun birden fazla kez çalıştırılması durumunda çökmesini engeller.',
        example: 'CREATE TABLE IF NOT EXISTS duyurular (id INT AUTO_INCREMENT PRIMARY KEY, baslik VARCHAR(150) NOT NULL, tarih DATE);',
        exampleOut: '✓ DML/DDL sorgusu sözdizimi doğrulandı:\nCREATE TABLE IF NOT EXISTS duyurular (id INT AUTO_INCREMENT PRIMARY KEY, baslik VARCHAR(150) NOT NULL, tarih DATE)',
        task: '`CREATE TABLE IF NOT EXISTS` kullanarak `mesajlar` tablosunu (`id INT PRIMARY KEY`, `gonderen VARCHAR(60)`, `icerik TEXT`) oluşturan SQL sorgusunu yaz.',
        starter: 'CREATE TABLE mesajlar (id INT PRIMARY KEY, gonderen VARCHAR(60));',
        solution: 'CREATE TABLE IF NOT EXISTS mesajlar (id INT PRIMARY KEY, gonderen VARCHAR(60), icerik TEXT);',
        hint: '`IF NOT EXISTS` ifadesini ve `icerik TEXT` sütununu ekle.',
        check: { contains: ['CREATE TABLE IF NOT EXISTS', 'mesajlar', 'icerik TEXT'], outContains: ['CREATE TABLE IF NOT EXISTS'] },
        eval: [
          {
            q: 'Aynı adla bir tablo zaten varsa hata oluşmasını önleyen SQL ifadesi hangisidir?',
            opts: ['IF NOT EXISTS', 'ORDER BY', 'WHERE NOT', 'LIMIT 1'],
            ans: 0,
            exp: '`CREATE TABLE IF NOT EXISTS` tablo yoksa oluşturur, zaten varsa hata fırlatmadan işlemi geçer.'
          },
          {
            q: 'PDO’da `CREATE DATABASE` veya `CREATE TABLE` gibi sonuç kümesi döndürmeyen DDL komutlarını çalıştırmak için genellikle hangi metot kullanılır?',
            opts: ['$db->exec($sql)', '$db->fetch()', '$db->cookie()', '$db->unlink()'],
            ans: 0,
            exp: '`exec()` metodu DDL ve basit DML komutlarını sunucuda doğrudan yürütür.'
          }
        ]
      },
      {
        unit: 'MYSQL VERI TABANI KULLANIMI',
        kazanim: 'PHP ile Mysql ile veri ekleme, silme, oluşturma işlemlerini yapar.',
        topics: [
          '9.6. PHP İLE MySQL VERİ TABANINDA VERİ EKLEME, SİLME, GÜNCELLEME İŞLEMLERİ',
          '9.6.1. Veri Ekleme',
          '9.6.2. Veri Silme',
          '9.6.3. Veri Güncelleme'
        ],
        mode: 'sql',
        theory: 'MySQL veri tabanındaki temel CRUD yazma işlemleri **`INSERT INTO`** (ekleme), **`UPDATE ... SET ... WHERE`** (güncelleme) ve **`DELETE FROM ... WHERE`** (silme) komutlarıyla gerçekleştirilir. PHP’de kullanıcı girdileri asla SQL metnine nokta (`.`) ile birleştirilmemelidir; aksi hâlde **SQL Enjeksiyonu (SQL Injection)** açığıyla tüm veri tabanı çalınabilir veya silinebilir. Güvenlik için daima **PDO Prepared Statements (`$stmt = $db->prepare(...)` + `$stmt->execute([...])`)** kullanılmalı ve kullanıcı kaydında parolalar `password_hash()` ile özetlenerek saklanmalıdır.',
        points: [
          '**Konumsal & Adlandırılmış Parametreler:** `INSERT INTO ogrenciler (ad, notu) VALUES (:ad, :notu)` + `$stmt->execute([":ad" => $ad, ":notu" => $notu])` sorgu planını veriden kesin biçimde ayırır.',
          '**SQL Injection Koruması:** Prepared Statements sayesinde kullanıcı `\' OR 1=1 --` yazsa dahi bu ifade SQL komutu değil saf metin değeri olarak işlenir.',
          '**`WHERE` Zorunluluğu:** `UPDATE` ve `DELETE` komutlarında `WHERE id = ?` unutulursa tablodaki **tüm kayıtlar** değişir veya silinir.',
          '**İşlem Geri Bildirimi:** `$stmt->rowCount()` etkilenen satır sayısını, `$db->lastInsertId()` ise yeni eklenen kaydın `AUTO_INCREMENT` kimliğini döndürür.'
        ],
        tip: 'Gerçek projede `DELETE` veya `UPDATE` çalıştırmadan önce aynı `WHERE` koşulunu bir `SELECT` ile test ederek doğru satırı hedeflediğinden emin ol!',
        example: 'UPDATE ogrenciler SET notu = 92 WHERE id = 2;',
        exampleOut: '✓ DML/DDL sorgusu sözdizimi doğrulandı:\nUPDATE ogrenciler SET notu = 92 WHERE id = 2',
        task: '`urunler` tablosunda `id = 3` olan ürünün `stok` değerini `50` yapacak `UPDATE` sorgusunu yaz.',
        starter: 'UPDATE urunler SET stok = 40 WHERE id = 3;',
        solution: 'UPDATE urunler SET stok = 50 WHERE id = 3;',
        hint: '`SET stok = 50` ve `WHERE id = 3` biçiminde güncelle.',
        check: { contains: ['UPDATE', 'urunler', 'stok = 50', 'WHERE id = 3'], outContains: ['UPDATE urunler SET stok = 50 WHERE id = 3'] },
        eval: [
          {
            q: '`DELETE FROM ogrenciler;` sorgusu `WHERE` koşulu olmadan çalıştırılırsa ne olur?',
            opts: ['Yalnızca son satır silinir', 'Tablodaki tüm kayıtlar silinir', 'Hiçbir satır silinmez', 'Sadece boş satırlar silinir'],
            ans: 1,
            exp: '`WHERE` koşulu belirtilmeyen `DELETE` veya `UPDATE` komutu tablodaki bütün satırları etkiler.'
          },
          {
            q: 'PHP ile MySQL sorgularında SQL Enjeksiyonu (SQL Injection) saldırısını önleyen en güvenli yöntem hangisidir?',
            opts: ['Değişkenleri doğrudan SQL metnine eklemek', 'PDO prepare() ve execute() ile parametreli sorgu (Prepared Statements) kullanmak', 'Tablo adını büyük harfle yazmak', 'GET metodu kullanmak'],
            ans: 1,
            exp: 'Prepared Statements kullanıcı verisini SQL komutundan ayrı ileterek zararlı sorgu enjeksiyonunu engeller.'
          },
          {
            q: 'PDO ile bir `INSERT` sorgusu başarıyla çalıştırıldıktan sonra yeni eklenen satırın otomatik artan (`AUTO_INCREMENT`) kimlik numarasını hangi metot döndürür?',
            opts: ['$db->lastInsertId()', '$db->unlink()', '$db->setcookie()', '$db->fetchAll()'],
            ans: 0,
            exp: '`$db->lastInsertId()` son eklenen kaydın `PRIMARY KEY` kimliğini döndürür; ilişkili alt tablolara kayıt eklerken çok kullanılır.'
          }
        ]
      },
      {
        unit: 'MYSQL VERI TABANI KULLANIMI',
        kazanim: 'PHP ile MySql veritabanında veri listeleme işlemlerini yapar.',
        topics: [
          '9.7. PHP İLE MySQL VERİ TABANINDA VERİ LİSTELEME İŞLEMLERİ'
        ],
        mode: 'sql',
        theory: 'Veri tabanındaki kayıtları dinamik HTML tabloları, ürün kartları veya arama sonuçları hâlinde listelemek için **`SELECT`** sorgusu kullanılır. `WHERE` koşulu (kullanıcı girdisi varsa yine PDO `prepare()`/`execute()` ile) filtreleme, `ORDER BY` artan (`ASC`) veya azalan (`DESC`) sıralama, `LIMIT` ve `OFFSET` ise sayfalandırma sağlar. PHP PDO’da çoklu satırlar **`fetchAll(PDO::FETCH_ASSOC)`**, tek satır ise **`fetch(PDO::FETCH_ASSOC)`** ile çekilir ve ekrana basılırken XSS’e karşı mutlaka **`htmlspecialchars()`** uygulanır.',
        points: [
          '`SELECT *` yerine yalnızca gerekli sütunları (`SELECT id, ad, notu`) seçmek ağ trafiğini ve bellek kullanımını azaltır.',
          'Arama/filtreleme içeren `SELECT` sorgularında da kullanıcı parametresi mutlaka `prepare()` + `execute()` ile bağlanmalıdır.',
          '`ORDER BY notu DESC LIMIT 10 OFFSET 0` sıralı ve sayfalı (pagination) veri listelemenin temelidir.',
          'Veri tabanından okunan her metin HTML içine yazdırılırken `htmlspecialchars($satir["ad"], ENT_QUOTES, \'UTF-8\')` ile XSS’e karşı korunur.'
        ],
        tip: 'Büyük tablolarda tüm veriyi tek sayfada çekmek yerine `LIMIT` ile sayfalandırma (pagination) yapmak hem sunucuyu hem tarayıcıyı hızlandırır.',
        example: 'SELECT ad, sinif, notu FROM ogrenciler WHERE notu >= 85 ORDER BY notu DESC;',
        exampleOut: 'ad | sinif | notu\nDeniz | 11-A | 95\nAda | 11-B | 91\nEce | 10-A | 88',
        task: '`urunler` tablosundan `fiyat >= 100` olan ürünlerin `ad` ve `fiyat` sütunlarını fiyata göre artan (`ASC`) sıralayıp ilk `2` kaydı (`LIMIT 2`) listele.',
        starter: 'SELECT ad, fiyat FROM urunler WHERE fiyat >= 100;',
        solution: 'SELECT ad, fiyat FROM urunler WHERE fiyat >= 100 ORDER BY fiyat ASC LIMIT 2;',
        hint: 'Sorgunun sonuna `ORDER BY fiyat ASC LIMIT 2` ekle.',
        check: { contains: ['SELECT', 'urunler', 'ORDER BY', 'LIMIT 2'], outContains: ['Servo Motor', 'ESP32'] },
        eval: [
          {
            q: 'PDO’da `SELECT` sorgusundan dönen tüm satırları çağrışımsal dizi olarak almak için hangi metot kullanılır?',
            opts: ['fetchAll(PDO::FETCH_ASSOC)', 'exec()', 'unlink()', 'setcookie()'],
            ans: 0,
            exp: '`fetchAll(PDO::FETCH_ASSOC)` tüm satırları sütun adları anahtar olacak biçimde PHP dizisi olarak döndürür.'
          },
          {
            q: '`SELECT ad, notu FROM ogrenciler ORDER BY notu DESC LIMIT 1;` sorgusu neyi döndürür?',
            opts: ['En düşük notlu öğrenciyi', 'En yüksek notlu tek öğrenciyi', 'Tüm öğrencileri alfabetik olarak', 'Yalnızca id=1 olan öğrenciyi'],
            ans: 1,
            exp: '`ORDER BY notu DESC` notları büyükten küçüğe sıralar, `LIMIT 1` ise en üstteki (en yüksek notlu) tek kaydı getirir.'
          },
          {
            q: 'Veri tabanından `fetchAll(PDO::FETCH_ASSOC)` ile çekilen bir kullanıcı yorumunu HTML tablosuna yazdırırken `htmlspecialchars()` kullanılmasının amacı nedir?',
            opts: ['Veriyi daha hızlı sıralamak', 'Veri tabanında saklı olabilecek zararlı `<script>` etiketlerinin tarayıcıda çalışmasını (Stored XSS) engellemek', 'Sütun sayısını artırmak', 'MySQL bağlantısını kapatmak'],
            ans: 1,
            exp: 'Kalıcı (Stored) XSS saldırılarına karşı veri tabanından gelen tüm kullanıcı metinleri HTML çıktısına basılmadan önce `htmlspecialchars()` ile kodlanmalıdır.'
          }
        ]
      }
    ]
  },
  // ==================== 2. NESNELERİN İNTERNETİ (35 KAZANIM) ====================
  {
    id: 'nesnelerin-interneti',
    title: 'Nesnelerin İnterneti',
    grade: 'Seçmeli',
    hours: '4 Saat/Hafta',
    defaultMode: 'iot',
    icon: '📡',
    color: '#0d9488',
    proUrl: 'circuit-lab/index.html',
    desc: 'IoT ekosistemi, devre elemanları, sensörler, ESP32/Raspberry Pi programlama, REST API, MQTT, bilgisayar ağları, sis/bulut bilişim ve katmanlı IoT güvenliği.',
    items: [
      {
        unit: 'NESNELERİN İNTERNETİ',
        kazanim: 'Nesnelerin internetini (IoT) açıklar.',
        topics: [
          '1. NESNELER VE BAĞLANTILAR',
          '1.1. NESNELERİN İNTERNETİ (IoT)',
          '1.1.1. Nesnelerin İnternetinin Kullanıldığı Alanlar',
          '1.1.2. Nesnelerin İnternetinin Kullanıldığı Ürünler',
          '1.1.3. Nesnelerin İnternetinin Avantajları ve Dezavantajları',
          '1.2. IoT BİLEŞENLERİ',
          '1.2.1. Sensörler',
          '1.2.2. Aktüatörler',
          '1.2.3. Kontrolörler',
          '1.2.4. Bağlantı',
          '1.2.5. Analiz (Veri İşleme)',
          '1.2.6. Kullanıcı Arayüzü',
          '1.2.7. Bulut Bilişim'
        ],
        mode: 'iot',
        theory: '**Nesnelerin İnterneti (IoT — Internet of Things)**, fiziksel cihazların sensörler, gömülü yazılımlar ve kablolu/kablosuz ağ bağlantısı sayesinde çevreden gerçek zamanlı veri toplayıp birbirleriyle veya bulut sunucularıyla insan müdahalesi olmadan haberleşmesini sağlayan teknolojidir. Akıllı ev termostatları ve giyilebilir sağlık saatlerinden akıllı tarım sulama sistemlerine, enerji şebekelerine ve Endüstri 4.0 fabrikalarına kadar geniş bir yelpazede otomasyon, verimlilik ve öngörücü karar desteği sunar; ancak genişleyen saldırı yüzeyi nedeniyle tasarım aşamasından itibaren siber güvenlik ve veri gizliliği gerektirir.',
        points: [
          'Başlıca kullanım alanları: akıllı ev, sağlık (IoMT giyilebilir cihazlar), akıllı şehir, akıllı tarım, enerji ve endüstriyel otomasyon (IIoT).',
          'Temel avantajları: 7/24 gerçek zamanlı izleme, enerji/su tasarrufu, uzaktan kontrol ve arıza öncesi öngörücü bakım.',
          'Temel riskleri: varsayılan parolalar, güncellenmeyen aygıt yazılımları (firmware), veri gizliliği ihlalleri ve standart uyumsuzlukları.',
          'Bir cihazın IoT nesnesi sayılabilmesi için yalnızca elektronik olması yetmez; ağ üzerinden veri paylaşabilmesi ve uzaktan yönetilebilmesi gerekir.'
        ],
        tip: 'Bir cihazın "IoT nesnesi" sayılabilmesi için yalnızca elektronik olması yetmez; **ağ üzerinden veri paylaşabilmesi** ve uzaktan izlenebilmesi/yönetilebilmesi gerekir.',
        example: 'void setup() {\n  WiFi.begin("AkilliEv_WiFi", "12345678");\n  Serial.println("IoT dugumu ag uzerinde aktif.");\n}',
        exampleOut: 'Wi-Fi Bağlı: AkilliEv_WiFi\nIoT dugumu ag uzerinde aktif.',
        task: '`WiFi.begin("Okul_IoT", "sifre2026");` ile ağa bağlan ve `Serial.println("Akilli sinif hazir");` mesajını yazdır.',
        starter: 'void setup() {\n  WiFi.begin("Ev_Agi", "1234");\n  Serial.println("Baslatiliyor...");\n}',
        solution: 'void setup() {\n  WiFi.begin("Okul_IoT", "sifre2026");\n  Serial.println("Akilli sinif hazir");\n}',
        hint: '`WiFi.begin("Okul_IoT", ...)` ve `Serial.println("Akilli sinif hazir")` satırlarını düzenle.',
        check: { contains: ['WiFi.begin', 'Okul_IoT', 'Serial.println'], outContains: ['Wi-Fi Bağlı: Okul_IoT', 'Akilli sinif hazir'] },
        eval: [
          {
            q: 'Nesnelerin İnterneti (IoT) kavramını en doğru açıklayan ifade hangisidir?',
            opts: ['Yalnızca bilgisayarların birbirine bağlanması', 'Fiziksel nesnelerin sensörler ve ağ aracılığıyla veri toplayıp haberleşmesi', 'Sadece sosyal medya sitelerinin kullanımı', 'Kablolu yazıcı paylaşımı'],
            ans: 1,
            exp: 'IoT, fiziksel nesnelerin algılama, iletişim ve veri işleme yetenekleriyle ağ üzerinden etkileşime girmesidir.'
          },
          {
            q: 'Aşağıdakilerden hangisi IoT teknolojisinin başlıca dezavantajlarından veya risklerinden biridir?',
            opts: ['Otomasyon sağlaması', 'Gerçek zamanlı veri toplaması', 'Veri gizliliği ve siber güvenlik açıkları oluşturabilmesi', 'Enerji verimliliğini artırması'],
            ans: 2,
            exp: 'Çok sayıda ağa bağlı cihaz saldırı yüzeyini genişletir; zayıf güvenlik kişisel verilerin sızmasına yol açabilir.'
          },
          {
            q: 'Bir elektronik cihazın "IoT nesnesi" olarak sınıflandırılabilmesi için taşıması gereken ayırt edici özellik hangisidir?',
            opts: ['Yalnızca pille çalışması', 'Sensör/yazılım ile ağ üzerinden veri paylaşabilmesi ve uzaktan izlenip yönetilebilmesi', 'Üzerinde mutlaka büyük bir monitör bulunması', 'Yalnızca kablolu elektrik prizine takılması'],
            ans: 1,
            exp: 'Bir cihazı sıradan elektronikten ayıran temel IoT niteliği ağ bağlantısı üzerinden veri alışverişi ve uzaktan etkileşim yeteneğidir.'
          }
        ]
      },
      {
        unit: 'NESNELERİN İNTERNETİ',
        kazanim: 'Nesnelerin interneti bileşenlerini sayar.',
        topics: [
          '1. NESNELER VE BAĞLANTILAR',
          '1.1. NESNELERİN İNTERNETİ (IoT)',
          '1.1.1. Nesnelerin İnternetinin Kullanıldığı Alanlar',
          '1.1.2. Nesnelerin İnternetinin Kullanıldığı Ürünler',
          '1.1.3. Nesnelerin İnternetinin Avantajları ve Dezavantajları',
          '1.2. IoT BİLEŞENLERİ',
          '1.2.1. Sensörler',
          '1.2.2. Aktüatörler',
          '1.2.3. Kontrolörler',
          '1.2.4. Bağlantı',
          '1.2.5. Analiz (Veri İşleme)',
          '1.2.6. Kullanıcı Arayüzü',
          '1.2.7. Bulut Bilişim'
        ],
        mode: 'iot',
        theory: 'Uçtan uca bir IoT sistemi yedi temel bileşenin uyum içinde çalışmasıyla oluşur: çevreden veri toplayan **sensörler**, fiziksel eylem üreten **aktüatörler** (motor, röle, valf), karar veren **kontrolörler** (ESP32, Arduino), veri taşıyan **bağlantı** katmanı, anlamlı sonuç çıkaran **veri analizi**, veriyi depolayan **bulut bilişim** ve insanın etkileşim kurduğu **kullanıcı arayüzü** (mobil/web panel).',
        points: [
          '**Sensör** fiziksel büyüklüğü (sıcaklık, nem, ışık) elektrik sinyaline; **aktüatör** ise elektrik sinyalini fiziksel harekete/eyleme çevirir.',
          '**Kontrolör** (mikrodenetleyici) sensörden okuduğu veriyi işler, eşik değerine göre aktüatörü sürer ve veriyi ağa iletir.',
          '**Kullanıcı arayüzü** (dashboard/mobil uygulama) verileri grafikle izleme ve uzaktan komut gönderme imkânı tanır.'
        ],
        tip: 'Sensör = "duyu organı" (girdi), Kontrolör = "beyin" (işlem), Aktüatör = "kas/el" (çıktı) analojisi bileşenleri karıştırmamanı sağlar.',
        example: 'void loop() {\n  digitalWrite(2, HIGH);\n  servo.write(90);\n  Serial.println("Sensor okundu -> Aktuator tetiklendi");\n}',
        exampleOut: 'LED / Röle: AÇIK (HIGH)\nServo Açı: 90°\nSensor okundu -> Aktuator tetiklendi',
        task: 'Bir aktüatör kontrolü olarak `digitalWrite(4, HIGH);` ile röleyi aç, `servo.write(120);` ile vanayı 120 dereceye getir ve `Serial.println("Sulama vanasi acik");` yazdır.',
        starter: 'void loop() {\n  digitalWrite(4, LOW);\n  servo.write(0);\n  Serial.println("Beklemede");\n}',
        solution: 'void loop() {\n  digitalWrite(4, HIGH);\n  servo.write(120);\n  Serial.println("Sulama vanasi acik");\n}',
        hint: '`digitalWrite(4, HIGH);`, `servo.write(120);` ve `Serial.println("Sulama vanasi acik");` komutlarını kullan.',
        check: { contains: ['digitalWrite', 'HIGH', 'servo.write(120)'], outContains: ['AÇIK (HIGH)', '120°', 'Sulama vanasi acik'] },
        eval: [
          {
            q: 'Kontrolörden gelen elektrik sinyalini fiziksel harekete veya eyleme (motor döndürme, vana açma) dönüştüren IoT bileşeni hangisidir?',
            opts: ['Sensör', 'Aktüatör (Eyleyici)', 'Modem', 'Veri tabanı'],
            ans: 1,
            exp: 'Aktüatörler (servo motor, röle, pompa, buzzer) kontrolör komutunu fiziksel çıktıya dönüştürür.'
          },
          {
            q: 'IoT sisteminde kullanıcının sensör grafiklerini gördüğü ve cihazlara uzaktan komut verdiği bileşen hangisidir?',
            opts: ['Direnç', 'Kullanıcı arayüzü (Dashboard / Mobil Uygulama)', 'Breadboard', 'Optokuplör'],
            ans: 1,
            exp: 'Kullanıcı arayüzü, bulutta toplanan verileri görselleştirir ve kullanıcının sistemi yönetmesini sağlar.'
          }
        ]
      },
      {
        unit: 'NESNELERİN İNTERNETİ',
        kazanim: 'Nesnelerin internetinde iletişim modellerini açıklar.',
        topics: [
          '1.3. İLETİŞİM MODELLERİ',
          '1.3.1. Katmanlı Ağ Modelleri',
          '1.3.2. Bağlantı Seviyelerine Dayalı Model',
          '1.3.3. İletişim Türlerine Dayalı Model',
          '1.3.4. Üç Katmanlı IoT Mimari Modeli',
          '1.4. VERİ GİZLİLİĞİ',
          '1.4.1. Metadata',
          '1.4.2. IoT Cihazlarının Gizliliğe Etkisi',
          '1.4.3. IoT Cihazlarında Güvenlik'
        ],
        mode: 'net',
        theory: 'IoT cihazlarının birbirleriyle, yerel geçitlerle ve bulut servisleriyle nasıl haberleştiğini açıklayan dört temel **iletişim modeli** vardır: **Cihazdan Cihaza (D2D)** (Bluetooth/Zigbee ile doğrudan), **Cihazdan Buluta (D2C)** (Wi-Fi/hücresel üzerinden buluta), **Cihazdan Ağ Geçidine (D2G)** (düşük güçlü sensörün protokol çevirici gateway üzerinden internete çıkması) ve **Arka Uç Veri Paylaşımı**. Mimari katmanlama olarak ise **Üç Katmanlı IoT Modeli** (Algılama, Ağ ve Uygulama katmanları) ile OSI/TCP-IP referans modelleri birlikte kullanılır.',
        points: [
          '**Üç Katmanlı IoT Mimarisi:** 1) Algılama (sensör/aktüatör), 2) Ağ (Wi-Fi, LTE, IP, yönlendirme), 3) Uygulama (akıllı ev/tarım panelleri).',
          '**Cihazdan Ağ Geçidine (D2G):** Doğrudan IP/Wi-Fi desteği olmayan BLE, Zigbee veya LoRa sensörlerinin bir gateway üzerinden buluta ulaşmasını sağlar.',
          '**Cihazdan Buluta (D2C):** ESP32 gibi Wi-Fi/TCP-IP destekli cihazların MQTT veya HTTPS ile doğrudan bulut platformuna bağlanmasıdır.',
          'Katmanlı ağ modelleri (OSI ve TCP/IP) farklı üreticilerin cihazlarının standart protokollerle birlikte çalışmasını mümkün kılar.'
        ],
        tip: 'Ağ laboratuvarında IPv4 adresi, alt ağ maskesi (CIDR) ve `MQTT (1883)` / `HTTPS (443)` servis portlarını inceleyerek cihazların ağ katmanında nasıl adreslendiğini pekiştir.',
        sim: {
          prompt: 'Cihazdan Ağ Geçidine (D2G) IoT ağ geçidini `192.168.10.10/24` yerel ağına ve MQTT (`1883`) servis portuna konumlandırıp ağ, yayın adresi ve kullanılabilir sensör kapasitesini doğrula.',
          ip: '192.168.10.10',
          cidr: 24,
          port: '1883'
        },
        eval: [
          {
            q: 'Üç katmanlı temel IoT mimari modelinin katmanları aşağıdakilerden hangisinde doğru sıralanmıştır?',
            opts: ['Donanım – CSS – Yazıcı', 'Algılama – Ağ – Uygulama', 'Klavye – Monitör – Bulut', 'SQL – HTML – Wi-Fi'],
            ans: 1,
            exp: 'Temel üç katmanlı IoT mimarisi Algılama (Perception), Ağ (Network) ve Uygulama (Application) katmanlarından oluşur.'
          },
          {
            q: 'Zigbee veya Bluetooth kullanan bir sensörün internete doğrudan bağlanamadığı için ara bir cihaz üzerinden buluta veri aktarması hangi iletişim modelidir?',
            opts: ['Cihazdan Ağ Geçidine (Device-to-Gateway)', 'Yalnızca çevrimdışı model', 'Baskı modeli', 'Dosya aktarım modeli'],
            ans: 0,
            exp: 'Device-to-Gateway (D2G) modelinde ağ geçidi yerel protokolü (Zigbee/BLE) IP/HTTP veya MQTT’ye çevirerek buluta iletir.'
          },
          {
            q: 'İki akıllı ampulün veya akıllı saat ile telefonun arada bulut sunucusu olmadan Bluetooth/Zigbee üzerinden doğrudan haberleşmesi hangi iletişim modelidir?',
            opts: ['Cihazdan Cihaza (Device-to-Device / D2D)', 'Arka Uç Veri Paylaşımı', 'Sadece Bulut Modeli', 'Statik Depolama'],
            ans: 0,
            exp: 'D2D (Device-to-Device) modelinde iki yakın IoT cihazı Bluetooth, Zigbee veya Z-Wave gibi yerel protokollerle doğrudan iletişim kurar.'
          }
        ]
      },
      {
        unit: 'NESNELERİN İNTERNETİ',
        kazanim: 'Nesnelerin internetinde veri gizliliğinin önemini açıklar.',
        topics: [
          '1.3. İLETİŞİM MODELLERİ',
          '1.3.1. Katmanlı Ağ Modelleri',
          '1.3.2. Bağlantı Seviyelerine Dayalı Model',
          '1.3.3. İletişim Türlerine Dayalı Model',
          '1.3.4. Üç Katmanlı IoT Mimari Modeli',
          '1.4. VERİ GİZLİLİĞİ',
          '1.4.1. Metadata',
          '1.4.2. IoT Cihazlarının Gizliliğe Etkisi',
          '1.4.3. IoT Cihazlarında Güvenlik'
        ],
        mode: 'case',
        theory: 'IoT cihazları konum, ses, kamera görüntüsü, nabız ve evde bulunma saatleri gibi son derece hassas kişisel verileri 7/24 toplar. Yalnızca içeriğin kendisi değil, verinin ne zaman, nereden ve hangi sıklıkla üretildiğini gösteren **üst veri (metadata)** dahi bir kişinin günlük alışkanlıklarını ortaya çıkarabilir. Bu nedenle **veri gizliliği (KVKK/GDPR uyumu)**, şifreleme ve veri minimizasyonu zorunludur.',
        points: [
          '**Metadata (Üst Veri)**: Mesajın içeriği şifreli olsa bile bağlantı zamanı, cihaz kimliği ve veri boyutu gibi bilgilerden evin boş olduğu anlaşılabilir.',
          '**Veri Minimizasyonu**: Yalnızca hizmet için zorunlu olan en az veri toplanmalı, gereksiz izinler kapatılmalıdır.',
          'Akıllı ev kameraları ve sesli asistanlarda varsayılan parolaların değiştirilmesi ve iki faktörlü doğrulama (2FA) gizliliği korur.'
        ],
        tip: 'Yeni bir akıllı cihaz kurarken **ilk adım** fabrika çıkış parolasını güçlü bir parolayla değiştirmek ve gereksiz bulut paylaşım izinlerini kapatmaktır.',
        sim: {
          scenario: 'Okul veya ev ortamına yeni bir akıllı güvenlik kamerası ve akıllı priz ağı kuruyorsun. Cihazlar sürekli veri topluyor ve mobil uygulamaya gönderiyor. Veri gizliliğini korumak için en doğru uygulama hangisidir?',
          options: [
            { text: 'Kurulum hızı için fabrika varsayılan şifresini (admin/1234) bırakıp cihazı doğrudan herkese açık ağa bağlarım.', ok: false, exp: 'Varsayılan şifreler saldırganların ilk denediği bilgilerdir; kamera görüntülerinin yetkisiz izlenmesine yol açar.' },
            { text: 'Varsayılan parolaları değiştirir, uçtan uca şifreli bağlantıyı (TLS) ve 2FA’yı açar, yalnızca gerekli veri paylaşım izinlerini etkinleştiririm.', ok: true, exp: 'Doğru karar! Güçlü parola, şifreli iletim, 2FA ve veri minimizasyonu IoT gizliliğinin temel direkleridir.' },
            { text: 'Cihaz güncellemelerini tamamen kapatıp kameranın tüm kayıtlarını şifresiz ortak klasörde paylaşırım.', ok: false, exp: 'Güncellemeleri kapatmak bilinen güvenlik açıklarının istismar edilmesine ve gizlilik ihlaline sebep olur.' }
          ]
        },
        eval: [
          {
            q: 'Verinin içeriği yerine verinin oluşturulma zamanı, konumu, cihaz kimliği ve boyutu hakkında bilgi veren "veri hakkındaki veri" kavramı nedir?',
            opts: ['Aktüatör', 'Metadata (Üst Veri)', 'Breadboard', 'PWM'],
            ans: 1,
            exp: 'Metadata (üst veri), asıl içerik dışında iletişim zamanı ve cihaz alışkanlıkları gibi gizlilik açısından kritik bilgiler barındırır.'
          },
          {
            q: 'IoT cihazlarında veri gizliliğini korumak için uygulanan "veri minimizasyonu" ilkesi ne anlama gelir?',
            opts: ['Cihazı hiç internete bağlamamak', 'Yalnızca amaca uygun ve zorunlu olan en az miktarda veriyi toplamak', 'Tüm verileri herkese açık yayınlamak', 'Parolayı 4 karaktere indirmek'],
            ans: 1,
            exp: 'Veri minimizasyonu gereksiz kişisel verilerin toplanmamasını ve böylece sızıntı riskinin azaltılmasını hedefler.'
          },
          {
            q: 'Akıllı bir ev kamerası şifreli görüntü gönderse bile trafik saatlerinden ev sakinlerinin ne zaman evde olmadığını anlamaya olanak tanıyan bilgi türü hangisidir?',
            opts: ['Metadata (Üst Veri)', 'Direnç Değeri', 'PWM Sinyali', 'Breadboard Şeması'],
            ans: 0,
            exp: 'Bağlantı zamanı, sıklığı ve paket boyutu gibi metadata (üst veri) analizleri içerik şifreli olsa bile kişisel yaşam alışkanlıklarını ifşa edebilir.'
          }
        ]
      },
      {
        unit: 'NESNELERİN İNTERNETİ',
        kazanim: 'Devre elemanlarının görevlerini açıklar.',
        topics: [
          '2. DEVRE ELEMANLARI, MİKRODENETLEYİCİLER VE SENSÖRLER',
          '2.1. DEVRE ELEMANLARI',
          '2.1.1. Direnç',
          '2.1.2. LED',
          '2.1.3. Buzzer',
          '2.1.4. Transistör',
          '2.1.5. Röle',
          '2.1.6. Motor Sürücü Devreleri',
          '2.1.7. Optokuplör',
          '2.1.8. Buton',
          '2.1.9. Anahtar'
        ],
        mode: 'iot',
        theory: 'IoT donanım projelerinde temel elektronik devre elemanlarının görevlerini bilmek devreyi yakmadan doğru kurmak için şarttır. **Direnç** akımı sınırlar, **LED** ışık verir, **buzzer** sesli uyarı üretir, **transistör** elektronik anahtarlama/yükseltme yapar, **röle** düşük voltajla yüksek güçlü yükleri (220V lamba/pompa) kontrol eder, **motor sürücü** (L298N vb.) DC motorların hız ve yönünü yönetir, **optokuplör** ise devreler arasında elektriksel izolasyon sağlar.',
        points: [
          'LED’in uzun bacağı **anot (+)**, kısa bacağı **katot (-)** ucudur; akımı sınırlamak için seri `220Ω–330Ω` direnç bağlanır.',
          '**Röle** ve **optokuplör**, hassas mikrodenetleyici pinlerini yüksek gerilim veya akım darbelerinden korur.',
          '**Buton** basılı tutulduğu sürece devreyi tamamlayan anlık anahtar, **anahtar (switch)** ise kalıcı durum değiştiren elemandır.'
        ],
        tip: 'Mikrodenetleyici çıkış pini tek başına büyük bir DC motoru süremez; mutlaka **motor sürücü (L298N/L293D)** veya **transistör/röle** kullanılmalıdır.',
        example: 'void setup() {\n  digitalWrite(5, HIGH);\n  analogWrite(6, 180);\n  Serial.println("Role acildi, LED PWM ile suruldu");\n}',
        exampleOut: 'LED / Röle: AÇIK (HIGH)\nPWM Pin 6: 180/255 (%71)\nRole acildi, LED PWM ile suruldu',
        task: 'Pin 5 üzerindeki röleyi `digitalWrite(5, HIGH);` ile aç, Pin 9’daki LED parlaklığını `analogWrite(9, 128);` ile %50 seviyesine ayarla ve `Serial.println("Devre aktif");` yazdır.',
        starter: 'void setup() {\n  digitalWrite(5, LOW);\n  analogWrite(9, 25);\n  Serial.println("Bekliyor");\n}',
        solution: 'void setup() {\n  digitalWrite(5, HIGH);\n  analogWrite(9, 128);\n  Serial.println("Devre aktif");\n}',
        hint: '`digitalWrite(5, HIGH);`, `analogWrite(9, 128);` ve `Serial.println("Devre aktif");` satırlarını düzenle.',
        check: { contains: ['digitalWrite(5, HIGH)', 'analogWrite(9, 128)'], outContains: ['AÇIK (HIGH)', 'PWM Pin 9: 128/255', 'Devre aktif'] },
        eval: [
          {
            q: 'Bir LED’in aşırı akım çekip yanmasını önlemek için devreye seri bağlanan pasif devre elemanı hangisidir?',
            opts: ['Direnç (Rezistör)', 'Buzzer', 'Buton', 'Servo motor'],
            ans: 0,
            exp: 'Direnç (genellikle 220Ω–330Ω), LED üzerinden geçen akımı güvenli seviyede sınırlar.'
          },
          {
            q: 'Düşük gerilimli (3.3V/5V) mikrodenetleyici sinyali ile 220V’luk bir lambayı elektriksel olarak yalıtılmış biçimde açıp kapatmak için hangi eleman kullanılır?',
            opts: ['LED', 'Röle (Relay)', 'Buton', 'Potansiyometre'],
            ans: 1,
            exp: 'Röle elektromanyetik anahtarlama yaparak kontrol devresini yüksek güçlü yük devresinden yalıtır.'
          },
          {
            q: 'İki elektronik devre arasında doğrudan kablo bağlantısı olmadan ışık (LED + fototransistör) yoluyla sinyal ileterek elektriksel izolasyon sağlayan devre elemanı hangisidir?',
            opts: ['Optokuplör', 'Buzzer', 'Buton', 'Jumper kablo'],
            ans: 0,
            exp: 'Optokuplör (optocoupler), yüksek gerilim darbelerinin hassas mikrodenetleyiciye geçmesini önlemek için optik yalıtım sağlar.'
          }
        ]
      },
      {
        unit: 'NESNELERİN İNTERNETİ',
        kazanim: 'Breadboard kullanarak basit bir devre uygulaması yapar.',
        topics: [
          '2.2. BREADBOARD KULLANIMI',
          '2.3. MİKRODENETLEYİCİLER',
          '2.3.1. Nesnelerin İnterneti Uygulamalarında Kullanılan Mikrodenetleyici Devre Kartları'
        ],
        mode: 'iot',
        theory: '**Breadboard (deney tahtası)**, lehim yapmadan elektronik bileşenleri ve jumper kabloları hızlıca takıp çıkararak prototip devre kurmaya yarayan araçtır. Üst ve alt kenarlardaki uzun hatlar **güç rayları (`+` VCC ve `-` GND)** olarak yatayda birbirine bağlıdır; ortadaki kanalın iki yanındaki 5’li sütun delikleri ise dikeyde birbirine iletkendir.',
        points: [
          'Orta oluk (kanal), entegre devrelerin (IC) karşılıklı bacaklarının kısa devre olmadan takılmasını sağlar.',
          'Devre kurarken güç bağlantısı (USB/adaptör) **kesili** olmalı; bağlantılar kontrol edildikten sonra enerji verilmelidir.',
          'Ortak topraklama (**GND**) bağlantısı yapılmayan sensör ve mikrodenetleyici kartları birbirini doğru okuyamaz.'
        ],
        tip: 'Breadboard’da iki bacağı aynı 5’li dikey sütuna takılan bir direnç veya LED **kısa devre** olur; bileşen bacaklarını daima farklı sütunlara yerleştir!',
        example: 'void setup() {\n  digitalWrite(13, HIGH);\n  Serial.println("Breadboard LED devresi yanıyor");\n}',
        exampleOut: 'LED / Röle: AÇIK (HIGH)\nBreadboard LED devresi yanıyor',
        task: 'Breadboard üzerindeki 12 numaralı pine bağlı LED’i `digitalWrite(12, HIGH);` ile yak ve `Serial.println("Pin 12 LED yandi");` çıktısını üret.',
        starter: 'void setup() {\n  digitalWrite(12, LOW);\n  Serial.println("LED sonuk");\n}',
        solution: 'void setup() {\n  digitalWrite(12, HIGH);\n  Serial.println("Pin 12 LED yandi");\n}',
        hint: '`digitalWrite(12, HIGH);` ve `Serial.println("Pin 12 LED yandi");` yaz.',
        check: { contains: ['digitalWrite(12, HIGH)', 'Serial.println'], outContains: ['AÇIK (HIGH)', 'Pin 12 LED yandi'] },
        eval: [
          {
            q: 'Breadboard (deney tahtası) kullanmanın prototip geliştirmedeki en büyük avantajı nedir?',
            opts: ['Lehimleme yapmadan devrelerin hızlıca kurulup değiştirilebilmesi', '220V şebeke elektriğini doğrudan dönüştürmesi', 'Wi-Fi sinyali üretmesi', 'Kod derlemesi yapması'],
            ans: 0,
            exp: 'Breadboard lehim gerektirmeden bileşenleri tekrar tekrar deneyerek prototip oluşturmayı sağlar.'
          },
          {
            q: 'Standart bir breadboard üzerinde kenarlardaki kırmızı (+) ve mavi/siyah (-) şeritler ne amaçla kullanılır?',
            opts: ['Yalnızca süs amaçlıdır', 'Devre boyunca besleme gerilimi (VCC) ve toprak (GND) dağıtımı için', 'Sadece motor sabitlemek için', 'Veri depolamak için'],
            ans: 1,
            exp: 'Kenar hatları yatay olarak birbirine bağlıdır ve devrenin tüm elemanlarına `+` (VCC) ile `-` (GND) dağıtımını kolaylaştırır.'
          }
        ]
      },
      {
        unit: 'NESNELERİN İNTERNETİ',
        kazanim: 'Mikrodenetleyicilerin görevini açıklar.',
        topics: [
          '2.2. BREADBOARD KULLANIMI',
          '2.3. MİKRODENETLEYİCİLER',
          '2.3.1. Nesnelerin İnterneti Uygulamalarında Kullanılan Mikrodenetleyici Devre Kartları'
        ],
        mode: 'iot',
        theory: '**Mikrodenetleyici (MCU)**; işlemci (CPU), bellek (RAM/Flash) ve giriş/çıkış (GPIO, ADC, PWM, UART, I2C, SPI) birimlerini tek bir yongada birleştiren gömülü kontrol birimidir. IoT projelerinde **ESP32** (çift çekirdek, dahili Wi-Fi + BLE, derin uyku modları), **ESP8266 (NodeMCU)**, **Arduino UNO/Nano** ve **STM32** kartları sensör verilerini okuyup karar algoritmalarını gerçek zamanlı çalıştırır. Modern ESP32 projelerinde donanım düzeyinde **`Secure Boot`**, **`Flash Encryption`** ve TLS bağlantıları için **`WiFiClientSecure`** + **Root CA sertifika doğrulaması** kullanılarak kurumsal düzeyde güvenlik sağlanır.',
        points: [
          '**ESP32 Özellikleri:** Çift çekirdekli Xtensa/RISC-V mimarisi, dahili Wi-Fi + BLE, 12-bit ADC, PWM ve düşük güç Deep Sleep modlarıyla modern IoT standardıdır.',
          '**3.3V Mantık Seviyesi:** Arduino UNO `5V` ile çalışırken ESP32 ve ESP8266 **`3.3V`** mantık seviyesindedir; 5V sensörler gerilim bölücü/level shifter ile bağlanmalıdır.',
          '**ESP32 Güvenlik Donanımı:** Donanım AES/SHA hızlandırıcıları, **`Secure Boot`** (imzalı yazılım) ve **`Flash Encryption`** (bellek şifreleme) destekler.',
          '**TLS İstemcisi (`WiFiClientSecure`):** Bulut/MQTT sunucusuna bağlanırken **Root CA** sertifikası doğrulanarak ortadaki adam (MITM) saldırıları engellenir.'
        ],
        tip: 'IoT projesinde kablosuz ağ gerekiyorsa harici modül takmak yerine dahili Wi-Fi/Bluetooth’lu **ESP32** seçmek hem maliyeti hem kablo karmaşasını azaltır.',
        example: 'void setup() {\n  WiFi.begin("ESP32_Lab", "iot12345");\n  digitalWrite(2, HIGH);\n  Serial.println("ESP32 mikrodenetleyici calisiyor");\n}',
        exampleOut: 'LED / Röle: AÇIK (HIGH)\nWi-Fi Bağlı: ESP32_Lab\nESP32 mikrodenetleyici calisiyor',
        task: 'ESP32 kartını `WiFi.begin("Atolye_ESP", "2026");` ile bağla, dahili LED’i (`digitalWrite(2, HIGH);`) yak ve `Serial.println("ESP32 GPIO hazir");` yazdır.',
        starter: 'void setup() {\n  WiFi.begin("Test", "0000");\n  digitalWrite(2, LOW);\n  Serial.println("Hazirlaniyor");\n}',
        solution: 'void setup() {\n  WiFi.begin("Atolye_ESP", "2026");\n  digitalWrite(2, HIGH);\n  Serial.println("ESP32 GPIO hazir");\n}',
        hint: '`WiFi.begin("Atolye_ESP", "2026");`, `digitalWrite(2, HIGH);` ve `Serial.println("ESP32 GPIO hazir");` yaz.',
        check: { contains: ['Atolye_ESP', 'digitalWrite(2, HIGH)'], outContains: ['Wi-Fi Bağlı: Atolye_ESP', 'ESP32 GPIO hazir'] },
        eval: [
          {
            q: 'Dahili Wi-Fi ve Bluetooth modülü bulundurduğu için IoT projelerinde en sık tercih edilen mikrodenetleyici kartı hangisidir?',
            opts: ['ESP32', 'CRT Monitör', 'SATA Disk', 'ATX Güç Kaynağı'],
            ans: 0,
            exp: 'ESP32 dahili Wi-Fi ve Bluetooth/BLE haberleşmesi, zengin GPIO pinleri ve düşük maliyetiyle IoT için idealdir.'
          },
          {
            q: 'ESP32 ve ESP8266 kartlarının GPIO pinlerinin güvenli çalışma mantık gerilimi kaç volttur?',
            opts: ['3.3V', '12V', '24V', '220V'],
            ans: 0,
            exp: 'ESP32/ESP8266 çipleri 3.3V mantık gerilimiyle çalışır; pinlere doğrudan 5V veya üstü uygulamak karta zarar verir.'
          },
          {
            q: 'ESP32 kartından bir HTTPS API veya MQTTS (8883) sunucusuna TLS şifrelemesi ve Root CA doğrulamasıyla güvenli bağlanmak için Arduino/ESP-IDF ekosisteminde hangi istemci sınıfı kullanılır?',
            opts: ['WiFiClientSecure', 'AnalogWritePlain', 'SerialOnly', 'NoEncryptClient'],
            ans: 0,
            exp: '`WiFiClientSecure` sınıfı `setCACert(root_ca)` ile sunucu sertifikasını doğrulayarak şifreli TLS/MQTTS bağlantısı kurar.'
          }
        ]
      },
      {
        unit: 'NESNELERİN İNTERNETİ',
        kazanim: 'Sensörlerin kullanım amacını açıklar.',
        topics: [
          '2.4. SENSÖRLER',
          '2.4.1. Çıkış Türüne Göre Sensörler',
          '2.4.1.1. Sıcaklık Sensörü',
          '2.4.1.2. Ses Sensörü',
          '2.4.1.3. Işık Seviye Sensörü',
          '2.4.1.4. Mesafe Sensörü',
          '2.4.1.5. Gaz Sensörü',
          '2.4.1.6. Alev Sensörü',
          '2.4.1.7. Su Taşkını Sensörü',
          '2.4.1.8. Manyetik Alan Sensörü'
        ],
        mode: 'iot',
        theory: '**Sensörler (algılayıcılar)**, fiziksel ortamdaki sıcaklık, ışık, ses, mesafe, gaz, alev, su seviyesi veya manyetik alan gibi büyüklükleri ölçüp mikrodenetleyicinin anlayacağı **analog** veya **dijital** elektrik sinyaline dönüştürür. Örneğin **DHT11/DHT22** sıcaklık-nem, **LDR** ışık şiddeti, **HC-SR04** ultrasonik mesafe, **MQ-2** yanıcı gaz/duman ve **Hall Effect** sensörü manyetik alan ölçer.',
        points: [
          '**Analog sensörler** (LDR, LM35, MQ-2) değişen gerilim seviyesi üretir ve ADC pinlerinden okunur.',
          '**Dijital sensörler** (PIR hareket, alev modülü DO, DHT serisi) doğrudan 0/1 veya sayısal veri protokolüyle çıkış verir.',
          'Gaz, alev ve su taşkını sensörleri akıllı ev güvenlik ve erken uyarı sistemlerinin temelidir.'
        ],
        tip: 'Sensör seçerken ölçüm aralığı, hassasiyet, tepki süresi ve besleme gerilimi (`3.3V` / `5V`) özelliklerini mutlaka veri sayfasından (datasheet) kontrol et.',
        example: 'void loop() {\n  mqtt.publish("ev/salon/sicaklik", "24.5C");\n  Serial.println("DHT22 okuma tamamlandi: 24.5C");\n}',
        exampleOut: 'MQTT Yayın → [ev/salon/sicaklik] = 24.5C\nDHT22 okuma tamamlandi: 24.5C',
        task: 'Gaz sensöründen uyarı geldiğini simüle et: `digitalWrite(8, HIGH);` ile buzzer alarmını çal, `mqtt.publish("ev/mutfak/gaz", "UYARI");` yayınla ve `Serial.println("Gaz tespit edildi");` yazdır.',
        starter: 'void loop() {\n  mqtt.publish("ev/mutfak/gaz", "NORMAL");\n  Serial.println("Gaz normal");\n}',
        solution: 'void loop() {\n  digitalWrite(8, HIGH);\n  mqtt.publish("ev/mutfak/gaz", "UYARI");\n  Serial.println("Gaz tespit edildi");\n}',
        hint: '`digitalWrite(8, HIGH);` ve `mqtt.publish("ev/mutfak/gaz", "UYARI");` satırlarını kullan.',
        check: { contains: ['digitalWrite', 'HIGH', 'mqtt.publish', 'UYARI'], outContains: ['AÇIK (HIGH)', 'UYARI', 'Gaz tespit edildi'] },
        eval: [
          {
            q: 'Ortamın ışık seviyesini ölçerek karanlıkta sokak lambasını otomatik yakmak için hangi sensör kullanılır?',
            opts: ['LDR (Işık Seviye Sensörü)', 'MQ-2 Gaz Sensörü', 'Su Taşkını Sensörü', 'Ses Sensörü'],
            ans: 0,
            exp: 'LDR (Light Dependent Resistor), üzerine düşen ışık şiddeti arttıkça direnci düşen ışık algılayıcısıdır.'
          },
          {
            q: 'Bir kapı veya pencerenin açılıp açılmadığını mıknatıs yardımıyla algılamak için hangi sensör türü kullanılır?',
            opts: ['Sıcaklık sensörü', 'Manyetik alan (Hall Effect / Reed) sensörü', 'Alev sensörü', 'Gaz sensörü'],
            ans: 1,
            exp: 'Manyetik alan sensörleri (Reed switch / Hall sensörü) mıknatıs uzaklaştığında durum değiştirerek kapı/pencere alarmı üretir.'
          }
        ]
      },
      {
        unit: 'NESNELERİN İNTERNETİNDE PROGRAMLAMA',
        kazanim: 'Blok temelli programlama araçlarıyla uygulamalar yapar.',
        topics: [
          '3. NESNELERİN İNTERNETİNDE PROGRAMLAMA',
          '3.1. BLOK TEMELLİ PROGRAMLAMA',
          '3.1.1. Blok Temelli Uygulama Aracı',
          '3.1.2. Blok Programlama'
        ],
        mode: 'iot',
        theory: '**Blok temelli programlama** (mBlock, Tinkercad Circuits Blocks, Node-RED, MakeCode), kod yazım (söz dizimi) hatası yapmadan görsel blokları sürükle-bırak yöntemiyle birleştirerek algoritma ve IoT akışları oluşturmayı sağlar. Özellikle **Node-RED**, sensör verisi → eşik kontrolü → MQTT/e-posta bildirimi gibi IoT akışlarını görsel düğümlerle saniyeler içinde kurmak için endüstride de yaygın olarak kullanılır.',
        points: [
          'Görsel bloklar arka planda otomatik olarak Arduino C++, Python veya JavaScript koduna dönüştürülür.',
          'Olay tabanlı ("eğer sıcaklık > 28 ise röleyi aç") mantık kurmayı hızlandırarak hızlı prototipleme sağlar.',
          'Tinkercad Circuits gibi araçlar hem devre çizimini hem blok/metin kodlamayı aynı simülasyonda birleştirir.'
        ],
        tip: 'Blokla oluşturduğun devrenin "Blok + Metin" görünümünü açarak her görsel bloğun karşılığı olan C++/Python kodunu incelemek metin kodlamaya geçişi çok hızlandırır.',
        example: 'void loop() {\n  // Eger hareket algilandiysa LED yak\n  digitalWrite(7, HIGH);\n  Serial.println("Blok kurali: Hareket var -> Isik ACIK");\n}',
        exampleOut: 'LED / Röle: AÇIK (HIGH)\nBlok kurali: Hareket var -> Isik ACIK',
        task: 'Sıcaklık eşiği aşıldığında fanı açan blok kuralının kod karşılığını yaz: `analogWrite(10, 200);` ile fan hızını ayarla ve `Serial.println("Fan hizi artirildi");` yazdır.',
        starter: 'void loop() {\n  analogWrite(10, 0);\n  Serial.println("Fan kapali");\n}',
        solution: 'void loop() {\n  analogWrite(10, 200);\n  Serial.println("Fan hizi artirildi");\n}',
        hint: '`analogWrite(10, 200);` ve `Serial.println("Fan hizi artirildi");` şeklinde güncelle.',
        check: { contains: ['analogWrite(10, 200)', 'Serial.println'], outContains: ['PWM Pin 10: 200/255', 'Fan hizi artirildi'] },
        eval: [
          {
            q: 'Blok temelli programlama araçlarının IoT eğitiminde tercih edilmesinin temel nedeni nedir?',
            opts: ['Söz dizimi (syntax) hatalarını ortadan kaldırarak algoritma mantığına odaklanmayı sağlaması', 'Donanım gereksinimini yok etmesi', 'İnternet hızını artırması', 'Yalnızca veri tabanı kurması'],
            ans: 0,
            exp: 'Görsel bloklar yalnızca uyumlu yapıları birleştirmeye izin verdiği için başlangıçta yazım hatalarını önler.'
          },
          {
            q: 'IoT cihazları, API’ler ve çevrimiçi servisler arasında sürükle-bırak akış (flow) kurmak için yaygın kullanılan görsel araç hangisidir?',
            opts: ['Node-RED', 'Paint', 'WinZip', 'Calc'],
            ans: 0,
            exp: 'Node-RED, tarayıcı tabanlı görsel akış editörüyle MQTT, HTTP ve GPIO düğümlerini kolayca birbirine bağlar.'
          }
        ]
      },
      {
        unit: 'NESNELERİN İNTERNETİNDE PROGRAMLAMA',
        kazanim: 'Python dili ile nesnelerin interneti için program yazar.',
        topics: [
          '3.2. PHYTON İLE PROGRAMLAMA'
        ],
        mode: 'iot',
        theory: '**Python** (ve mikrodenetleyiciler için hafif sürümü **MicroPython**), sade söz dizimi ve zengin kütüphane ekosistemi sayesinde IoT projelerinde en çok tercih edilen dillerdendir. Raspberry Pi üzerinde `RPi.GPIO` / `gpiozero`, ESP32 üzerinde ise MicroPython `machine.Pin` ve `umqtt` modülleriyle sensör okuma, JSON işleme ve buluta veri gönderme kolayca kodlanır.',
        points: [
          '**MicroPython**, ESP32 ve Raspberry Pi Pico gibi kısıtlı bellekli kartlarda doğrudan çalışan Python 3 uyarlamasıdır.',
          'Python’un `paho-mqtt`, `requests` ve `json` kütüphaneleri IoT cihazlarının web servisleriyle haberleşmesini birkaç satıra indirir.',
          'Okunaklı girintileme yapısı sayesinde hem hızlı prototipleme hem de veri analizi/yapay zekâ entegrasyonu kolaydır.'
        ],
        tip: 'Sensör verilerini Python ile buluta yollarken **`{"cihaz": "esp01", "nem": 54}`** gibi standart **JSON** formatı kullanmak tüm web ve mobil uygulamalarla uyumluluk sağlar.',
        example: 'void loop() {\n  WiFi.begin("MicroPy_Net", "py2026");\n  mqtt.publish("iot/sera/nem", "58%");\n  Serial.println("MicroPython telemetri gonderildi");\n}',
        exampleOut: 'Wi-Fi Bağlı: MicroPy_Net\nMQTT Yayın → [iot/sera/nem] = 58%\nMicroPython telemetri gonderildi',
        task: 'Sera düğümünden `mqtt.publish("iot/sera/toprak", "KURU");` mesajını yayınla ve `Serial.println("Sulama bildirimi gonderildi");` çıktısını üret.',
        starter: 'void loop() {\n  mqtt.publish("iot/sera/toprak", "NEMLI");\n  Serial.println("Toprak nemli");\n}',
        solution: 'void loop() {\n  mqtt.publish("iot/sera/toprak", "KURU");\n  Serial.println("Sulama bildirimi gonderildi");\n}',
        hint: '`mqtt.publish("iot/sera/toprak", "KURU");` ve `Serial.println("Sulama bildirimi gonderildi");` yaz.',
        check: { contains: ['mqtt.publish', 'KURU'], outContains: ['[iot/sera/toprak] = KURU', 'Sulama bildirimi gonderildi'] },
        eval: [
          {
            q: 'ESP32 veya Raspberry Pi Pico gibi mikrodenetleyiciler üzerinde Python kodlarını çalıştırmak için geliştirilmiş özel sürüm hangisidir?',
            opts: ['MicroPython', 'HyperHTML', 'SQLite', 'CSSGrid'],
            ans: 0,
            exp: 'MicroPython, kısıtlı RAM ve Flash belleğe sahip mikrodenetleyiciler için optimize edilmiş Python 3 yorumlayıcısıdır.'
          },
          {
            q: 'Python ile bir IoT bulut API’sine HTTP GET/POST isteği göndermek için en yaygın kullanılan kütüphane hangisidir?',
            opts: ['requests', 'turtle', 'tkinter', 'random'],
            ans: 0,
            exp: '`requests` kütüphanesi Python’da REST API’lere kolayca veri gönderip yanıt almayı sağlar.'
          }
        ]
      },
      {
        unit: 'NESNELERİN İNTERNETİNDE PROGRAMLAMA',
        kazanim: 'Nesnelerde veri işleme süreçlerini açıklar.',
        topics: [
          '3.3. VERİ İŞLEME SÜREÇLERİ'
        ],
        mode: 'iot',
        theory: 'IoT cihazlarında ham sensör okumaları doğrudan karar vermeye uygun olmayabilir; elektriksel gürültü veya ani sıçramalar içerebilir. **Veri işleme süreci** şu aşamalardan oluşur: 1) **Veri Toplama (Acquisition)**, 2) **Ön İşleme ve Filtreleme** (ortalama alma, aykırı değer temizleme, birim dönüşümü), 3) **Analiz / Eşik Kararı**, 4) **Depolama** ve 5) **Görselleştirme / Aksiyon**.',
        points: [
          'Ham ADC değeri (ör. `0–4095`) kalibrasyon formülüyle fiziksel birime (°C, cm, % nem) dönüştürülür.',
          '**Hareketli ortalama (moving average)** filtresi sensör gürültüsünü yumuşatarak yanlış alarmları önler.',
          'Verinin cihazda ön işlenmesi (uç işleme) ağ trafiğini ve bulut depolama maliyetini ciddi oranda düşürür.'
        ],
        tip: 'Her 10 milisaniyede ham veri yollamak yerine 10 ölçümün ortalamasını alıp yalnızca anlamlı değişim olduğunda göndermek pil ömrünü katlar.',
        example: 'void loop() {\n  // 5 olcumun filtrelenmis ortalamasi: 26.2C\n  mqtt.publish("fabrika/motor1/isi", "26.2C");\n  Serial.println("Filtrelenmis ortalama yayinlandi");\n}',
        exampleOut: 'MQTT Yayın → [fabrika/motor1/isi] = 26.2C\nFiltrelenmis ortalama yayinlandi',
        task: 'Kalibre edilmiş mesafe verisini `mqtt.publish("depo/seviye", "75cm");` ile yayınla ve `Serial.println("Veri on isleme tamam");` yazdır.',
        starter: 'void loop() {\n  mqtt.publish("depo/seviye", "0cm");\n  Serial.println("Ham veri");\n}',
        solution: 'void loop() {\n  mqtt.publish("depo/seviye", "75cm");\n  Serial.println("Veri on isleme tamam");\n}',
        hint: 'Konu `"depo/seviye"`, değer `"75cm"` ve mesaj `"Veri on isleme tamam"` olacak şekilde düzenle.',
        check: { contains: ['depo/seviye', '75cm'], outContains: ['[depo/seviye] = 75cm', 'Veri on isleme tamam'] },
        eval: [
          {
            q: 'Sensörden gelen gürültülü ham okumaları temizleyip fiziksel birime (°C, cm) dönüştürme aşamasına ne ad verilir?',
            opts: ['Ön işleme ve filtreleme', 'Donanım lehimleme', 'Fiziksel paketleme', 'Statik yönlendirme'],
            ans: 0,
            exp: 'Ön işleme aşamasında kalibrasyon, ölçekleme ve gürültü filtreleme yapılarak güvenilir veri elde edilir.'
          },
          {
            q: 'Sensör verilerinin cihaz üzerinde filtrelenip yalnızca özetinin buluta gönderilmesi hangi temel faydayı sağlar?',
            opts: ['Ağ bant genişliğini ve pil tüketimini azaltır', 'Sensör sayısını sıfırlar', 'Veriyi tamamen siler', 'IP adresini kaldırır'],
            ans: 0,
            exp: 'Uçta ön işleme gereksiz veri iletimini keserek hem ağ trafiğini hem de cihazın enerji tüketimini düşürür.'
          }
        ]
      },
      {
        unit: 'NESNELERİN İNTERNETİNDE PROGRAMLAMA',
        kazanim: 'Yazılım API’ lerinin görevini açıklar.',
        topics: [
          '3.4. API\'LER',
          '3.4.1. API\'lerin Çalışması',
          '3.4.2. SOAP API',
          '3.4.3. REST API'
        ],
        mode: 'iot',
        theory: '**API (Application Programming Interface — Uygulama Programlama Arayüzü)**, farklı yazılımların ve IoT cihazlarının belirli kurallar çerçevesinde birbirleriyle veri alışverişi yapmasını sağlayan köprüdür. Eski kurumsal sistemlerde XML tabanlı katı kurallı **SOAP API** kullanılırken, modern IoT ve web dünyasında hafif, hızlı ve JSON destekli **REST API** (HTTP `GET, POST, PUT, DELETE`) standart hâline gelmiştir.',
        points: [
          '**REST API**, HTTP metotlarıyla kaynakları yönetir: `GET` (oku), `POST` (ekle), `PUT` (güncelle), `DELETE` (sil).',
          '**SOAP API** yalnızca XML formatını kullanır ve yükü ağırdır; **REST API** hafif **JSON** formatıyla kısıtlı IoT cihazları için çok daha verimlidir.',
          'API anahtarı (**API Key**) veya **Bearer Token**, yalnızca yetkili cihazların servise veri yazabilmesini garanti eder.'
        ],
        tip: 'Bir IoT cihazının hava durumu verisi çekmesi veya ThingSpeak/Blynk bulutuna sıcaklık kaydetmesi arka planda bir **REST API** çağrısıdır.',
        example: 'void loop() {\n  WiFi.begin("API_Gateway", "token99");\n  mqtt.publish("api/v1/telemetri", "HTTP_200_OK");\n  Serial.println("REST API POST yaniti: 200 OK");\n}',
        exampleOut: 'Wi-Fi Bağlı: API_Gateway\nMQTT Yayın → [api/v1/telemetri] = HTTP_200_OK\nREST API POST yaniti: 200 OK',
        task: 'REST API üzerinden yeni sensör kaydı oluşturulduğunu simüle et: `mqtt.publish("api/v1/kayit", "201_CREATED");` ve `Serial.println("JSON verisi kaydedildi");` yaz.',
        starter: 'void loop() {\n  mqtt.publish("api/v1/kayit", "BEKLE");\n  Serial.println("Istek hazirlaniyor");\n}',
        solution: 'void loop() {\n  mqtt.publish("api/v1/kayit", "201_CREATED");\n  Serial.println("JSON verisi kaydedildi");\n}',
        hint: '`mqtt.publish("api/v1/kayit", "201_CREATED");` ve `Serial.println("JSON verisi kaydedildi");` kullan.',
        check: { contains: ['api/v1/kayit', '201_CREATED'], outContains: ['201_CREATED', 'JSON verisi kaydedildi'] },
        eval: [
          {
            q: 'REST API ile SOAP API karşılaştırıldığında REST’in IoT cihazlarında daha çok tercih edilmesinin temel nedeni nedir?',
            opts: ['Yalnızca kağıt üzerinde çalışması', 'Hafif JSON formatı ve standart HTTP metotlarıyla düşük bant genişliği tüketmesi', 'İnternet bağlantısı gerektirmemesi', 'Yalnızca XML desteklemesi'],
            ans: 1,
            exp: 'REST API, JSON formatının hafifliği ve düşük işlem yükü sayesinde bellek/enerji kısıtlı IoT cihazları için idealdir.'
          },
          {
            q: 'REST API’de sunucudan mevcut bir sensör kaydını okumak için hangi HTTP metodu kullanılır?',
            opts: ['GET', 'DELETE', 'DROP', 'CLOSE'],
            ans: 0,
            exp: 'HTTP `GET` metodu sunucudaki kaynağı değiştirmeden okumak/sorgulamak için kullanılır.'
          },
          {
            q: 'Bir IoT cihazının bulut REST API’sine yeni bir sıcaklık ölçüm kaydı eklemesi için en uygun HTTP metodu ve başarılı oluşturma durum kodu hangisidir?',
            opts: ['POST ve 201 Created', 'DELETE ve 404 Not Found', 'GET ve 500 Server Error', 'HEAD ve 401 Unauthorized'],
            ans: 0,
            exp: 'REST standartlarında yeni kaynak oluşturmak için `POST` metodu kullanılır ve sunucu başarılı kayıtta `201 Created` (veya `200 OK`) döndürür.'
          }
        ]
      },
      {
        unit: 'NESNELERİN İNTERNETİNDE PROGRAMLAMA',
        kazanim: 'Kod güvenliğinin önemini açıklar.',
        topics: [
          '3.4.4. HTTP Durum Kodları',
          '3.4.5. RESTful API',
          '3.5. KOD GÜVENLİĞİ',
          '3.5.1. HTML İnjeksiyon Zafiyeti'
        ],
        mode: 'case',
        theory: 'IoT cihazlarının web yönetim panelleri ve RESTful API uç noktaları doğrudan saldırı hedefidir. **Kod güvenliği**, kullanıcı veya sensör girdilerinin doğrulanmasını, **HTML/XSS enjeksiyonu** gibi açıkların önlenmesini, gizli API anahtarlarının kaynak koda açık metin olarak gömülmemesini ve doğru **HTTP durum kodları** (`200 OK`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`, `500 Server Error`) döndürülmesini kapsar.',
        points: [
          '**HTML Enjeksiyonu / XSS**: Cihaz adı veya açıklama alanına yazılan `<script>` kodunun filtrelenmeden panele basılmasıyla oturum çalınabilir.',
          '**HTTP Durum Kodları**: `2xx` başarılı, `4xx` istemci/yetki hatası (`401` kimliksiz, `403` yetkisiz), `5xx` sunucu hatası demektir.',
          'Parola ve API anahtarları kaynak kodda sabit yazılmak yerine ortam değişkeni veya güvenli şifreli bellekte tutulmalıdır.'
        ],
        tip: 'Bir IoT web arayüzünde cihaz adını ekrana yazdırırken HTML özel karakterlerini (`<`, `>`, `"`) mutlaka kaçış (escape) işleminden geçir!',
        sim: {
          scenario: 'Geliştirdiğin ESP32 akıllı ev web panelinde kullanıcılar odalara özel isim verebiliyor. Bir test kullanıcısı oda adına `<script>alert("XSS")</script>` yazdığında tarayıcıda pencere açıldığını fark ettin. Bu zafiyeti nasıl kapatırsın?',
          options: [
            { text: 'Oda adı girme özelliğini olduğu gibi bırakıp kullanıcılardan sadece düzgün metin yazmalarını rica ederim.', ok: false, exp: 'Güvenlik kullanıcı iyi niyetine bırakılamaz; kötü niyetli girdiler teknik olarak engellenmelidir.' },
            { text: 'Tüm kullanıcı girdilerini sunucu tarafında uzunluk/karakter açısından doğrular ve HTML çıktısı üretirken özel karakterleri kaçış (encode/escape) işleminden geçiririm.', ok: true, exp: 'Doğru yaklaşım! Girdi doğrulama ve çıktı kodlama (escaping) HTML Enjeksiyonu ve XSS zafiyetlerini kökten engeller.' },
            { text: 'HTTP durum kodunu 200 yerine 500 yaparak sayfayı gizlerim.', ok: false, exp: 'Durum kodunu değiştirmek enjeksiyon zafiyetini ortadan kaldırmaz, yalnızca sistemin sağlıklı çalışmasını bozar.' }
          ]
        },
        eval: [
          {
            q: 'Bir RESTful API isteğinde istemcinin kimlik doğrulaması (API anahtarı/token) eksik veya geçersizse sunucunun döndürmesi gereken HTTP durum kodu hangisidir?',
            opts: ['200 OK', '401 Unauthorized', '301 Moved Permanently', '100 Continue'],
            ans: 1,
            exp: '`401 Unauthorized` kodu, kaynağa erişmek için geçerli kimlik doğrulaması gerektiğini bildirir.'
          },
          {
            q: 'HTML enjeksiyonu zafiyetini önlemek için geliştiricinin alması gereken en temel önlem nedir?',
            opts: ['Kullanıcı girdilerini doğrulamak ve ekrana basarken HTML karakterlerini kaçış (escape) işlemine tabi tutmak', 'Tüm kodları büyük harfle yazmak', 'CSS dosyasını silmek', 'API anahtarını HTML yorumuna yazmak'],
            ans: 0,
            exp: 'Özel karakterlerin (`<`, `>`, `&`, `"`) kodlanması, enjekte edilen HTML/JavaScript kodlarının tarayıcıda yorumlanmasını engeller.'
          },
          {
            q: 'IoT cihaz kaynak kodlarında Wi-Fi parolası ve bulut API anahtarının düz metin olarak doğrudan yazılıp açık depolara yüklenmesi hangi kritik riske yol açar?',
            opts: ['Otomatik tarama botlarının anahtarları ele geçirip tüm IoT cihazlarına ve bulut verilerine yetkisiz erişmesine', 'Cihazın daha az pil tüketmesine', 'HTTP durum kodlarının hızlanmasına', 'Sensör kalibrasyonunun düzelmesine'],
            ans: 0,
            exp: 'Gizli anahtarlar (hardcoded secrets) kaynak kod yerine güvenli bellek/ortam değişkeni (NVS, `.env`) içinde tutulmalıdır.'
          }
        ]
      },
      {
        unit: 'NESNELERİN İNTERNETİNDE PROGRAMLAMA',
        kazanim: 'Raspberry Pi donanımının donanımı üzerinde yazılım dilini kullanır.',
        topics: [
          '3.6. RASPBERRY PI KULLANIMI',
          '3.6.1. Raspberry Pi Donanım Özellikleri',
          '3.6.2. Raspberry Pi Donanımına İşletim Sistemi Kurulumu',
          '3.6.3. Raspberry Pi Donanımında Temel Linux Komutlar',
          '3.6.4. Raspberry Pi Donanımında Phyton Diliyle Uygulamalar'
        ],
        mode: 'iot',
        theory: '**Raspberry Pi**, üzerinde tam bir Linux işletim sistemi (**Raspberry Pi OS**) çalıştırabilen kredi kartı boyutunda tek kartlı bir bilgisayardır (SBC). 40 pinli **GPIO** başlığı, HDMI, USB, Ethernet ve Wi-Fi bağlantıları sayesinde hem **Linux terminal komutları** (`ls`, `cd`, `mkdir`, `sudo apt update`, `python3`) hem de **Python** programlarıyla güçlü IoT ağ geçitleri ve otomasyon projeleri geliştirilir.',
        points: [
          'İşletim sistemi **Raspberry Pi Imager** aracıyla microSD karta yazılır ve SSH/Wi-Fi ayarları önceden yapılandırılabilir.',
          'Temel Linux komutları: `ls` (listele), `cd` (dizin değiştir), `nano` (metin düzenle), `sudo` (yönetici yetkisi).',
          'Python’da `gpiozero` veya `RPi.GPIO` kütüphanesiyle GPIO pinlerinden LED yakma, buton okuma ve sensör verisi toplama yapılır.'
        ],
        tip: 'Raspberry Pi bir mikrodenetleyici değil **tam bir bilgisayardır**; gücünü fişten doğrudan çekmek yerine mutlaka `sudo shutdown -h now` ile kapat ki microSD kart bozulmasın.',
        example: 'void setup() {\n  WiFi.begin("RPi_Gateway", "linux2026");\n  digitalWrite(17, HIGH);\n  Serial.println("Raspberry Pi GPIO 17 cikisi aktif");\n}',
        exampleOut: 'LED / Röle: AÇIK (HIGH)\nWi-Fi Bağlı: RPi_Gateway\nRaspberry Pi GPIO 17 cikisi aktif',
        task: 'Raspberry Pi üzerinde GPIO 27 pinini (`digitalWrite(27, HIGH);`) tetikle ve `Serial.println("Python GPIO betigi calisti");` mesajını yazdır.',
        starter: 'void setup() {\n  digitalWrite(27, LOW);\n  Serial.println("GPIO 27 pasif");\n}',
        solution: 'void setup() {\n  digitalWrite(27, HIGH);\n  Serial.println("Python GPIO betigi calisti");\n}',
        hint: '`digitalWrite(27, HIGH);` ve `Serial.println("Python GPIO betigi calisti");` satırlarını düzenle.',
        check: { contains: ['digitalWrite(27, HIGH)', 'Python GPIO'], outContains: ['AÇIK (HIGH)', 'Python GPIO betigi calisti'] },
        eval: [
          {
            q: 'Raspberry Pi üzerinde Linux terminalinde paket listesini güncelleyip yeni yazılım kurmak için kullanılan komut dizisi hangisidir?',
            opts: ['sudo apt update', 'dir /w', 'format C:', 'echo install'],
            ans: 0,
            exp: 'Debian tabanlı Raspberry Pi OS’de `sudo apt update` paket depolarını günceller.'
          },
          {
            q: 'Raspberry Pi’yi standart bir Arduino UNO’dan ayıran en önemli özellik nedir?',
            opts: ['GPIO pini olmaması', 'Üzerinde tam bir Linux işletim sistemi çalıştırabilen tek kartlı bilgisayar (SBC) olması', 'Python desteklememesi', 'Elektrik gerektirmemesi'],
            ans: 1,
            exp: 'Raspberry Pi çoklu görev, dosya sistemi, web sunucusu ve veritabanı çalıştırabilen tam bir Linux bilgisayarıdır.'
          },
          {
            q: 'Raspberry Pi üzerinde microSD kart dosya sisteminin zarar görmemesi için cihazı kapatırken fişi doğrudan çekmek yerine hangi Linux komutu çalıştırılmalıdır?',
            opts: ['sudo shutdown -h now', 'ls -la', 'mkdir kapat', 'cat /etc/close'],
            ans: 0,
            exp: '`sudo shutdown -h now` (veya `sudo poweroff`) çalışan servisleri ve açık dosya sistemini güvenle kapatarak SD kart bozulmasını önler.'
          }
        ]
      },
      {
        unit: 'NESNELERİN İNTERNETİNDE PROGRAMLAMA',
        kazanim: 'Simülasyon aracı (Packet Tracer) kullanarak bir otomasyon sistemi tasarlar.',
        topics: [
          '3.6.5. Raspberry Pi Donanımıyla Ev Otomasyonu Projesi',
          '3.7. SİMÜLASYON ARACI'
        ],
        mode: 'iot',
        theory: '**Cisco Packet Tracer** gibi IoT simülasyon araçları, fiziksel donanım satın almadan önce akıllı ev, akıllı kapı, duman dedektörü, kablosuz yönlendirici (Home Gateway) ve akıllı telefon senaryolarını sanal ortamda tasarlayıp test etmeyi sağlar. Home Gateway üzerinden kural tanımlayarak ("Duman algılanırsa pencereyi aç ve fanı çalıştır") otomasyon mantığı doğrulanır.',
        points: [
          'Simülasyonda her akıllı nesne kablosuz ağa (SSID) bağlanır ve Home Gateway üzerindeki IoT Sunucusuna kayıt olur.',
          'Koşul-eylem (**Conditions**) kurallarıyla sensör tetiklendiğinde birden fazla aktüatör eş zamanlı çalıştırılabilir.',
          'Fiziksel kurulum öncesi simülasyon yapmak hem donanım arıza riskini hem de geliştirme maliyetini düşürür.'
        ],
        tip: 'Packet Tracer’da bir IoT cihazının Home Gateway’de görünmesi için cihaz ayarlarından **Remote Server / Home Gateway** seçeneğini aktif etmeyi unutma.',
        example: 'void loop() {\n  WiFi.begin("HomeGateway", "akilliev");\n  servo.write(90);\n  digitalWrite(3, HIGH);\n  Serial.println("Otomasyon: Duman -> Pencere acik, Fan ACIK");\n}',
        exampleOut: 'LED / Röle: AÇIK (HIGH)\nServo Açı: 90°\nWi-Fi Bağlı: HomeGateway\nOtomasyon: Duman -> Pencere acik, Fan ACIK',
        task: 'Akıllı ev senaryosunda `WiFi.begin("HomeGateway", "ev2026");` bağlantısını kur, garaj kapısı servosunu `servo.write(180);` ile aç ve `Serial.println("Garaj kapisi acildi");` yazdır.',
        starter: 'void loop() {\n  WiFi.begin("HomeGateway", "ev2026");\n  servo.write(0);\n  Serial.println("Garaj kapali");\n}',
        solution: 'void loop() {\n  WiFi.begin("HomeGateway", "ev2026");\n  servo.write(180);\n  Serial.println("Garaj kapisi acildi");\n}',
        hint: '`servo.write(180);` ve `Serial.println("Garaj kapisi acildi");` olarak güncelle.',
        check: { contains: ['HomeGateway', 'servo.write(180)'], outContains: ['180°', 'Garaj kapisi acildi'] },
        eval: [
          {
            q: 'Cisco Packet Tracer’da akıllı ev cihazlarının merkezi olarak bağlanıp kurallarla yönetildiği ağ cihazı hangisidir?',
            opts: ['Home Gateway (Ev Ağ Geçidi)', 'Optik Sürücü', 'Ses Kartı', 'Yazıcı'],
            ans: 0,
            exp: 'Home Gateway, kablosuz erişim noktası ve yerleşik IoT yönetim sunucusu görevi görerek akıllı cihazları koordine eder.'
          },
          {
            q: 'IoT otomasyon projelerinde fiziksel devreyi kurmadan önce simülasyon kullanmanın temel yararı nedir?',
            opts: ['Ağ topolojisini ve otomasyon kurallarını donanım riski ve maliyet olmadan test etmek', 'Gerçek elektrik üretimini artırmak', 'Fiziksel sensörleri ortadan kaldırmak', 'İnternet faturasını sıfırlamak'],
            ans: 0,
            exp: 'Simülasyon sayesinde ağ bağlantıları, IP yapılandırması ve otomasyon senaryoları önceden hatasız doğrulanır.'
          }
        ]
      },
      {
        unit: 'NESNELERİN İNTERNETİNDE PROGRAMLAMA',
        kazanim: 'IoT ekosistemini açıklar.',
        topics: [
          '4. BİLGİSAYAR AĞLARI, SİS VE BULUT BİLİŞİM',
          '4.1. YEREL VE GENEL ALAN AĞLARI',
          '4.1.1. IoT Ekosistemi'
        ],
        mode: 'iot',
        theory: '**IoT ekosistemi**, fiziksel dünyadan veri toplayan uç cihazlardan (sensör/aktüatör), veriyi taşıyan ağ geçitlerine ve iletişim altyapısına, veriyi işleyen sis/bulut platformlarına ve son kullanıcı uygulamalarına kadar tüm teknoloji ve paydaşların oluşturduğu bütüncül yapıdır. Bu ekosistemde donanım, gömülü yazılım, ağ iletişimi, veri analitiği ve siber güvenlik bir zincirin halkaları gibi çalışır.',
        points: [
          'Ekosistemin dört ana halkası: **Uç Cihazlar (Things)** → **Bağlantı/Ağ** → **Bulut/Veri İşleme** → **Uygulama/Kullanıcı**.',
          'Birlikte çalışabilirlik (interoperability) için cihazlar MQTT, HTTP, JSON gibi açık standartları desteklemelidir.',
          'Ölçeklenebilir bir ekosistem yüzlerce yeni sensör eklendiğinde darboğaza girmeden çalışabilmelidir.'
        ],
        tip: 'IoT yalnızca elektronik kart bağlamak değildir; donanım, ağ, bulut ve kullanıcı arayüzünü bir araya getiren **disiplinlerarası bir ekosistemdir**.',
        example: 'void loop() {\n  WiFi.begin("IoT_Ekosistem", "ag2026");\n  mqtt.publish("ekosistem/durum", "CEVRIMICI");\n  Serial.println("Uc cihaz -> Ag -> Bulut akisi aktif");\n}',
        exampleOut: 'Wi-Fi Bağlı: IoT_Ekosistem\nMQTT Yayın → [ekosistem/durum] = CEVRIMICI\nUc cihaz -> Ag -> Bulut akisi aktif',
        task: 'Ekosistem düğümünden `mqtt.publish("ekosistem/enerji", "145W");` verisini gönderip `Serial.println("Bulut paneli guncellendi");` yazdır.',
        starter: 'void loop() {\n  mqtt.publish("ekosistem/enerji", "0W");\n  Serial.println("Veri bekleniyor");\n}',
        solution: 'void loop() {\n  mqtt.publish("ekosistem/enerji", "145W");\n  Serial.println("Bulut paneli guncellendi");\n}',
        hint: '`mqtt.publish("ekosistem/enerji", "145W");` ve `Serial.println("Bulut paneli guncellendi");` yaz.',
        check: { contains: ['ekosistem/enerji', '145W'], outContains: ['145W', 'Bulut paneli guncellendi'] },
        eval: [
          {
            q: 'Bir IoT ekosisteminde verinin doğru akış sırası aşağıdakilerden hangisidir?',
            opts: ['Kullanıcı Arayüzü → Sensör → Ağ', 'Sensör/Uç Cihaz → Ağ/Geçit → Bulut/Analiz → Kullanıcı Arayüzü', 'Bulut → Kablo → Direnç', 'Yalnızca Sensör → Batarya'],
            ans: 1,
            exp: 'Sensörden toplanan veri ağ üzerinden buluta/analiz katmanına taşınır ve kullanıcı arayüzünde anlamlı bilgiye dönüşür.'
          },
          {
            q: 'Farklı markalara ait IoT cihazlarının aynı ekosistemde sorunsuz haberleşebilmesine ne ad verilir?',
            opts: ['Birlikte çalışabilirlik (Interoperability)', 'Kısa devre', 'Gecikme (Latency)', 'Aşırı yüklenme'],
            ans: 0,
            exp: 'Açık protokoller (MQTT, REST, JSON) sayesinde farklı üreticilerin cihazları birlikte çalışabilir.'
          }
        ]
      },
      {
        unit: 'NESNELERİN İNTERNETİNDE PROGRAMLAMA',
        kazanim: 'Yerel ve genel alan ağlarını açıklar.',
        topics: [
          '4.1.2. LAN',
          '4.1.3. WAN',
          '4.1.4. Diğer Ağ KAvramları'
        ],
        mode: 'net',
        theory: 'Bilgisayar ve IoT ağları kapsadıkları coğrafi alana göre sınıflandırılır. **PAN (Kişisel Alan Ağı)** birkaç metrelik Bluetooth/giyilebilir cihaz ağını, **LAN (Yerel Alan Ağı)** bir ev, okul veya bina içindeki yüksek hızlı ağı, **MAN (Metropol Alan Ağı)** şehir çapındaki ağı, **WAN (Geniş/Genel Alan Ağı)** ise şehirleri ve ülkeleri birbirine bağlayan (en büyük örneği **İnternet**) ağı ifade eder.',
        points: [
          '**LAN** içindeki cihazlar özel IPv4 blokları (`192.168.x.x`, `10.x.x.x`) kullanır ve düşük gecikmeyle haberleşir.',
          '**WAN** bağlantısı yönlendirici (router) ve ISS (İnternet Servis Sağlayıcı) üzerinden farklı yerel ağları birbirine bağlar.',
          'Akıllı evdeki sensörler genellikle yerel bir **LAN/WLAN** içinde toplanır, yönlendirici aracılığıyla **WAN** üzerindeki bulut sunucusuna çıkar.'
        ],
        tip: 'Ağ laboratuvarında `192.168.1.25` adresinin `/24` alt ağ maskesiyle `254` adet yerel LAN cihazını adresleyebildiğini test et!',
        sim: {
          prompt: 'Akıllı okul/ev yerel ağı (LAN) için `192.168.1.25/24` IP yapılandırmasını ve güvenli bulut çıkışı için HTTPS (`443`) portunu seçerek ağ adresi ile 254 istemci kapasitesini doğrula.',
          ip: '192.168.1.25',
          cidr: 24,
          port: '443'
        },
        eval: [
          {
            q: 'Bir okul binası veya akıllı ev içerisindeki tüm bilgisayar ve IoT cihazlarını birbirine bağlayan ağ türü hangisidir?',
            opts: ['LAN (Yerel Alan Ağı)', 'WAN (Geniş Alan Ağı)', 'GPS', 'BIOS'],
            ans: 0,
            exp: 'LAN (Local Area Network), ev, ofis veya kampüs gibi sınırlı bir fiziksel alandaki yerel ağı tanımlar.'
          },
          {
            q: 'Birbirinden uzak şehirlerdeki ve ülkelerdeki yerel ağları birbirine bağlayan en büyük WAN örneği hangisidir?',
            opts: ['Bluetooth kulaklık bağlantısı', 'İnternet', 'USB kablosu', 'HDMI bağlantısı'],
            ans: 1,
            exp: 'İnternet, dünya genelindeki milyonlarca yerel ağı birbirine bağlayan en kapsamlı Geniş Alan Ağıdır (WAN).'
          }
        ]
      },
      {
        unit: 'NESNELERİN İNTERNETİNDE PROGRAMLAMA',
        kazanim: 'IoT’ da kullanılan kablolu ve kablosuz ortamlara örnekler verir.',
        topics: [
          '4.2. KABLOLU VE KABLOSUZ ORTAMLAR',
          '4.3. AĞ PROTOKOLLERİ',
          '4.3.1. İnternet Protokolü'
        ],
        mode: 'net',
        theory: 'IoT ağlarında veri iletimi **kablolu ortamlar** (UTP/STP Ethernet bakır kablolar, yüksek hızlı ve parazitsiz fiber optik kablolar, endüstriyel RS-485) veya **kablosuz ortamlar** (Wi-Fi, Bluetooth/BLE, Zigbee, LoRa, 4G/5G hücresel) üzerinden yapılır. Her cihaza ağ üzerinde paket yönlendirebilmek için **İnternet Protokolü (IPv4 / IPv6)** adresi atanır.',
        points: [
          '**Ethernet (Cat5e/Cat6)** ve **Fiber Optik** yüksek hız, kararlılık ve düşük gecikme gereken fabrika/sunucu bağlantılarında tercih edilir.',
          '**Kablosuz ortamlar** hareketli veya kablo çekilemeyen tarım, akıllı şehir ve ev sensörleri için vazgeçilmezdir.',
          'Milyarlarca IoT cihazı 32 bitlik **IPv4** adres alanını tükettiği için 128 bitlik **IPv6** IoT’nin geleceği olarak kabul edilir.'
        ],
        tip: 'Endüstriyel ortamlarda elektromanyetik parazit fazlaysa sıradan UTP yerine ekranlı **STP** veya ışığı kullanan **Fiber Optik** kablo seçilir.',
        sim: {
          prompt: 'Kablolu Ethernet omurgası ile kablosuz sensör erişim noktasını birleştiren `10.20.30.14/26` alt ağında DNS (`53`) portunu inceleyerek 62 cihazlık alt ağ aralığını hesapla.',
          ip: '10.20.30.14',
          cidr: 26,
          port: '53'
        },
        eval: [
          {
            q: 'Milyarlarca yeni IoT cihazının benzersiz IP adresine sahip olabilmesi için 32 bitlik IPv4 yerine geliştirilen 128 bitlik protokol hangisidir?',
            opts: ['IPv6', 'HTML5', 'USB 3.0', 'Cat6'],
            ans: 0,
            exp: 'IPv6, 128 bitlik adres uzayı sayesinde dünyadaki her IoT nesnesine benzersiz adres verebilecek kapasitededir.'
          },
          {
            q: 'Elektromanyetik gürültüden etkilenmeden veriyi ışık darbeleriyle çok uzun mesafelere yüksek hızda ileten kablolu ortam hangisidir?',
            opts: ['UTP bakır kablo', 'Fiber optik kablo', 'Koaksiyel kablo', 'Telefon kablosu'],
            ans: 1,
            exp: 'Fiber optik kablolar elektrik yerine ışık sinyali kullandığı için elektromanyetik parazitten etkilenmez.'
          }
        ]
      },
      {
        unit: 'NESNELERİN İNTERNETİNDE PROGRAMLAMA',
        kazanim: 'Bilgisayar ağlarında kullanılan protokolleri açıklar.',
        topics: [
          '4.3.2. TCP ve UDP Protokolleri',
          '4.3.3. Diğer Protokoller ve Teknolojiler'
        ],
        mode: 'net',
        theory: 'Ağda veri paketlerinin hedefe nasıl ulaştırılacağını belirleyen iki temel taşıma katmanı protokolü **TCP** ve **UDP**’dir. **TCP (Transmission Control Protocol)** bağlantı yönelimlidir (3’lü el sıkışma), paket sırasını ve kayıpsız iletimi garanti eder (HTTP, HTTPS, MQTT). **UDP (User Datagram Protocol)** bağlantısızdır, onay beklemediği için çok hızlıdır; gerçek zamanlı ses/video ve CoAP gibi hafif IoT paketlerinde kullanılır.',
        points: [
          '**TCP**: Güvenilir ve sıralı iletim (ör. dosya aktarımı, web `443`, e-posta, MQTT `1883/8883`).',
          '**UDP**: Düşük gecikmeli hızlı iletim (ör. DNS `53`, canlı yayın, CoAP `5683`, DHCP).',
          '**DNS** alan adını IP’ye çevirir, **DHCP** ağdaki yeni IoT cihazlarına otomatik IP adresi dağıtır.'
        ],
        tip: 'Lab ekranında `HTTPS (443)`, `SSH (22)`, `MQTT (1883)` ve `DNS (53)` portlarını değiştirerek TCP ve UDP servislerinin görevlerini pekiştir.',
        sim: {
          prompt: 'TCP (SSH `22`, HTTPS `443`, MQTT `1883`) ve UDP (DNS `53`) servislerini karşılaştır: `172.16.5.20/25` alt ağında SSH (`22`) uzak yönetim portunu inceleyip 126 cihazlık alt ağı doğrula.',
          ip: '172.16.5.20',
          cidr: 25,
          port: '22'
        },
        eval: [
          {
            q: 'Bağlantı kurarak (el sıkışma) her veri paketinin eksiksiz ve doğru sırada ulaşmasını garanti eden taşıma protokolü hangisidir?',
            opts: ['UDP', 'TCP', 'ARP', 'MAC'],
            ans: 1,
            exp: 'TCP güvenilir, onaylı ve sıralı veri aktarımı sağlar; kayıp paketleri yeniden gönderir.'
          },
          {
            q: 'Bir yerel ağa yeni bağlanan IoT cihazlarına IP adresi, alt ağ maskesi ve varsayılan ağ geçidini otomatik atayan protokol hangisidir?',
            opts: ['DHCP', 'SMTP', 'FTP', 'HTML'],
            ans: 0,
            exp: 'DHCP (Dynamic Host Configuration Protocol) ağa katılan cihazların IP ayarlarını otomatik olarak dağıtır.'
          }
        ]
      },
      {
        unit: 'NESNELERİN İNTERNETİNDE PROGRAMLAMA',
        kazanim: 'IoT sistemlerinde kablosuz iletişim teknolojilerinin kullanımına örnekler verir.',
        topics: [
          '4.4. IoT KABLOSUZ İLETİŞİM TEKNOLOJİLERİ',
          '4.5. IoT PROTOKOLLERİ',
          '4.5.1. Altyapı Protokolleri'
        ],
        mode: 'iot',
        theory: 'IoT projelerinde kablosuz teknoloji seçimi **menzil, veri hızı ve güç tüketimi** üçgenine göre yapılır. **Wi-Fi** yüksek hız ama yüksek güç tüketir (ev kameraları); **Bluetooth Low Energy (BLE)** kısa mesafe ve çok düşük güç (akıllı bileklik); **Zigbee** mesh ağ yapısıyla akıllı aydınlatma; **LoRaWAN** ve **NB-IoT** ise tek pille yıllarca çalışarak kilometrelerce uzaklıktaki tarım ve şehir sensörlerinden veri taşır.',
        points: [
          '**Kısa menzil / düşük güç**: NFC (santimetre), BLE (10–50 m), Zigbee/Thread (mesh ağ ile ev içi).',
          '**Orta menzil / yüksek hız**: Wi-Fi (kamera, akıllı TV, ESP32 ev projeleri).',
          '**Uzun menzil / düşük güç (LPWAN)**: **LoRaWAN** (5–15 km açık alan, tarım/sayaç) ve **NB-IoT / 5G** (hücresel).'
        ],
        tip: 'Elektrik prizi olmayan 5 km uzaktaki bir tarlada toprak nemi ölçüyorsan Wi-Fi değil, düşük güçlü uzun menzilli **LoRaWAN** veya **NB-IoT** seçmelisin.',
        example: 'void setup() {\n  WiFi.begin("LoRa_Gateway_01", "lpwan26");\n  mqtt.publish("tarla/lora/nem", "42%");\n  Serial.println("Uzun menzil LPWAN verisi alindi");\n}',
        exampleOut: 'Wi-Fi Bağlı: LoRa_Gateway_01\nMQTT Yayın → [tarla/lora/nem] = 42%\nUzun menzil LPWAN verisi alindi',
        task: 'Akıllı sayaç ağ geçidini `WiFi.begin("NB_IoT_Hub", "sayac26");` ile bağla, `mqtt.publish("sehir/su/sayac1", "124m3");` yayınla ve `Serial.println("Sayac verisi islendi");` yazdır.',
        starter: 'void setup() {\n  WiFi.begin("Test_Hub", "1234");\n  mqtt.publish("sehir/su/sayac1", "0m3");\n  Serial.println("Beklemede");\n}',
        solution: 'void setup() {\n  WiFi.begin("NB_IoT_Hub", "sayac26");\n  mqtt.publish("sehir/su/sayac1", "124m3");\n  Serial.println("Sayac verisi islendi");\n}',
        hint: 'Ağ adını `"NB_IoT_Hub"`, MQTT değerini `"124m3"` ve seri mesajı `"Sayac verisi islendi"` yap.',
        check: { contains: ['NB_IoT_Hub', '124m3'], outContains: ['Wi-Fi Bağlı: NB_IoT_Hub', '124m3', 'Sayac verisi islendi'] },
        eval: [
          {
            q: 'Çok düşük enerji tüketimiyle açık alanda 5–15 km mesafeye küçük sensör paketleri göndermek için (ör. akıllı tarım) en uygun kablosuz teknoloji hangisidir?',
            opts: ['LoRaWAN', 'NFC', 'Kızılötesi (IR)', 'HDMI'],
            ans: 0,
            exp: 'LoRaWAN bir LPWAN (Düşük Güçlü Geniş Alan Ağı) teknolojisidir; küçük verileri kilometrelerce uzağa pille yıllarca iletebilir.'
          },
          {
            q: 'Akıllı saat veya nabız bilekliğinin cep telefonuna çok düşük enerji harcayarak kısa mesafeden bağlanması için hangi teknoloji kullanılır?',
            opts: ['Bluetooth Low Energy (BLE)', 'Fiber Optik', 'Uydu', 'Ethernet'],
            ans: 0,
            exp: 'BLE (Bluetooth Düşük Enerji), giyilebilir IoT cihazlarında pil ömrünü koruyan kısa menzilli kablosuz standarttır.'
          },
          {
            q: 'Akıllı ev aydınlatma ve priz ağlarında her cihazın diğerine sinyal aktararak kapsama alanını genişlettiği düşük güçlü mesh (örgü) kablosuz standardı hangisidir?',
            opts: ['Zigbee / Thread', 'HDMI', 'RS-232', 'NFC'],
            ans: 0,
            exp: 'Zigbee ve Thread, mesh (örgü) topolojisiyle düşük güçte kararlı ev içi IoT ağı kurar.'
          }
        ]
      },
      {
        unit: 'NESNELERİN İNTERNETİNDE PROGRAMLAMA',
        kazanim: 'IoT’da kullanılan protokolleri açıklar.',
        topics: [
          '4.5.2. Servis Keşif Protokolleri',
          '4.5.3. Uygulama Protokolleri'
        ],
        mode: 'iot',
        theory: 'Kısıtlı bellek ve bant genişliğine sahip IoT cihazları için hafif uygulama protokolleri geliştirilmiştir. **MQTT (Message Queuing Telemetry Transport)**, merkezi bir **Broker (Mosquitto, EMQX, HiveMQ)** üzerinden **Publisher (Yayıncı) / Subscriber (Abone)** ve hiyerarşik **Topic (Konu)** ağacıyla çalışır; tek seviye için **`+`** (`okul/+/isi`), çok seviye için **`#`** (`okul/#`) joker karakterleri kullanılır. MQTT üç hizmet kalitesi sunar: **QoS 0** (en fazla bir kez / onaysız en hızlı), **QoS 1** (en az bir kez / `PUBACK` onaylı) ve **QoS 2** (tam olarak bir kez / 4 aşamalı el sıkışma: `PUBREC–PUBREL–PUBCOMP`). Şifresiz **Port 1883** yalnızca yerel test içindir; gerçek projelerde **Port 8883 (MQTTS — TLS + Root CA + mTLS + ACL konu yetkilendirmesi)** zorunludur. Ayrıca UDP tabanlı **CoAP** ve yerel keşif için **mDNS/DNS-SD** kullanılır.',
        points: [
          '**MQTT Broker & Topic Jokerleri:** Mosquitto/EMQX/HiveMQ aracıları mesajları dağıtır; `+` tek katmanı (`ev/+/isi`), `#` tüm alt dalları (`ev/#`) eşleştirir.',
          '**QoS Düzeyleri:** **QoS 0** (onaysız/fire-and-forget), **QoS 1** (`PUBACK` ile en az bir kez, yineleme olabilir), **QoS 2** (4 aşamalı el sıkışmayla kesinlikle tek sefer teslim).',
          '**Port 1883 vs Port 8883 (MQTTS):** 1883 şifresizdir; canlı sistemlerde **8883** üzerinde TLS, Root CA doğrulaması, istemci sertifikalı **mTLS** ve konu bazlı **ACL** yetkilendirmesi uygulanır.',
          '**CoAP & mDNS:** CoAP UDP üzerinde çalışan hafif REST benzeri protokoldür; mDNS yerel ağda cihazların otomatik keşfini sağlar.'
        ],
        tip: 'MQTT’nin varsayılan şifresiz portu `1883`, TLS ile şifreli güvenli portu **`8883`**’tür; gerçek projelerde mutlaka şifreli `8883` kullanılmalıdır.',
        example: 'void loop() {\n  mqtt.publish("okul/lab1/isi", "23.4");\n  Serial.println("MQTT Broker (QoS 1) yayini tamam");\n}',
        exampleOut: 'MQTT Yayın → [okul/lab1/isi] = 23.4\nMQTT Broker (QoS 1) yayini tamam',
        task: 'MQTT yayınla/abone ol yapısında `"akilli_ev/salon/lamba"` konusuna `"ACIK"` mesajını yayınla ve `Serial.println("Abone cihazlar bilgilendirildi");` yazdır.',
        starter: 'void loop() {\n  mqtt.publish("akilli_ev/salon/lamba", "KAPALI");\n  Serial.println("Lamba kapali");\n}',
        solution: 'void loop() {\n  mqtt.publish("akilli_ev/salon/lamba", "ACIK");\n  Serial.println("Abone cihazlar bilgilendirildi");\n}',
        hint: '`mqtt.publish("akilli_ev/salon/lamba", "ACIK");` ve `Serial.println("Abone cihazlar bilgilendirildi");` yaz.',
        check: { contains: ['akilli_ev/salon/lamba', 'ACIK'], outContains: ['[akilli_ev/salon/lamba] = ACIK', 'Abone cihazlar bilgilendirildi'] },
        eval: [
          {
            q: 'MQTT protokolünün temel çalışma mimarisi aşağıdakilerden hangisidir?',
            opts: ['Broker üzerinden Yayınla / Abone Ol (Publish / Subscribe)', 'Yalnızca dosya indirme', 'Sadece ekran paylaşımı', 'P2P sesli arama'],
            ans: 0,
            exp: 'MQTT’de yayıncılar belirli bir konuya (topic) mesaj gönderir, Broker bu mesajı o konuya abone olan tüm istemcilere dağıtır.'
          },
          {
            q: 'UDP üzerinde çalışan, kısıtlı IoT cihazları için HTTP/REST’in hafifletilmiş alternatifi olan uygulama protokolü hangisidir?',
            opts: ['CoAP', 'FTP', 'POP3', 'TELNET'],
            ans: 0,
            exp: 'CoAP (Constrained Application Protocol), UDP tabanlı çok düşük başlık yüküne sahip RESTful bir IoT protokolüdür.'
          },
          {
            q: 'MQTT protokolünde mesajın tam olarak bir kez (ne eksik ne mükerrer) iletilmesini sağlayan hizmet kalitesi düzeyi ile TLS şifreli güvenli MQTTS portu hangileridir?',
            opts: ['QoS 0 ve Port 80', 'QoS 2 (4 aşamalı el sıkışma) ve Port 8883', 'QoS 1 ve Port 21', 'QoS 0 ve Port 1883'],
            ans: 1,
            exp: '`QoS 2` 4 aşamalı el sıkışmayla mesajın tam bir kez teslimini garanti eder; `Port 8883` ise TLS/SSL şifreli MQTTS standardıdır (1883 şifresizdir).'
          }
        ]
      },
      {
        unit: 'NESNELERİN İNTERNETİNDE PROGRAMLAMA',
        kazanim: 'Bulut bilişim modelini IoT kapsamında açıklar.',
        topics: [
          '4.6. SIS VE BULUT BİLİŞİM',
          '4.6.1. Bulut Bilişim Modeli',
          '4.6.2. Sis Bilişim Modeli'
        ],
        mode: 'iot',
        theory: '**Bulut Bilişim (Cloud Computing)**, milyonlarca IoT cihazından gelen verilerin internet üzerindeki yüksek kapasiteli veri merkezlerinde depolanmasını, uzun vadeli analiz edilmesini ve dünyanın her yerinden erişilmesini sağlar (**IaaS, PaaS, SaaS**). **Sis Bilişim (Fog Computing)** ise veriyi buluta göndermeden önce yerel ağ geçidinde (cihaza yakın) işleyerek gecikmeyi (latency) milisaniyelere indirir.',
        points: [
          '**Bulut Bilişim**: Büyük ölçekli depolama, geçmiş veri analizi ve yapay zekâ eğitimi için idealdir.',
          '**Sis / Uç Bilişim (Fog / Edge)**: Otonom araç frenleme veya fabrika acil durdurma gibi **düşük gecikme** isteyen anlık kararlarda kritiktir.',
          'Sis katmanı yerel filtreleme yapıp yalnızca özet veya kritik veriyi buluta aktararak internet bant genişliğini korur.'
        ],
        tip: 'Sınav ipucu: **Anlık tepki ve düşük gecikme = Sis/Uç Bilişim (Fog/Edge)**; **uzun süreli büyük depolama ve küresel erişim = Bulut Bilişim (Cloud)**.',
        example: 'void loop() {\n  // Sis dugumu yerel acil karar verdi, ozeti buluta gonderdi\n  digitalWrite(4, HIGH);\n  mqtt.publish("bulut/ozet/alarm", "YEREL_MUDAHALE_OK");\n  Serial.println("Sis dugumu gecikmesiz mudahale etti");\n}',
        exampleOut: 'LED / Röle: AÇIK (HIGH)\nMQTT Yayın → [bulut/ozet/alarm] = YEREL_MUDAHALE_OK\nSis dugumu gecikmesiz mudahale etti',
        task: 'Yerel sis düğümünde motoru anında durdurmak için `digitalWrite(6, HIGH);` ile acil röleyi tetikle, `mqtt.publish("bulut/fabrika/durum", "DURDURULDU");` yayınla ve `Serial.println("Sis-Bulut senkronize");` yazdır.',
        starter: 'void loop() {\n  mqtt.publish("bulut/fabrika/durum", "CALISIYOR");\n  Serial.println("Normal akis");\n}',
        solution: 'void loop() {\n  digitalWrite(6, HIGH);\n  mqtt.publish("bulut/fabrika/durum", "DURDURULDU");\n  Serial.println("Sis-Bulut senkronize");\n}',
        hint: '`digitalWrite(6, HIGH);`, `mqtt.publish("bulut/fabrika/durum", "DURDURULDU");` ve `Serial.println("Sis-Bulut senkronize");` yaz.',
        check: { contains: ['digitalWrite(6, HIGH)', 'DURDURULDU'], outContains: ['AÇIK (HIGH)', 'DURDURULDU', 'Sis-Bulut senkronize'] },
        eval: [
          {
            q: 'Veriyi uzak bulut veri merkezine göndermeden önce yerel ağ geçidinde işleyerek gecikmeyi azaltan bilişim modeli hangisidir?',
            opts: ['Sis Bilişim (Fog Computing)', 'Masaüstü Yayıncılık', 'Tekil Bellek', 'Offline Yedekleme'],
            ans: 0,
            exp: 'Sis bilişim, hesaplama ve filtrelemeyi veri kaynağına (IoT cihazlarına) yaklaştırarak gecikmeyi ve ağ yükünü azaltır.'
          },
          {
            q: 'Geliştiricilerin sunucu donanımı yönetmeden doğrudan IoT yazılımlarını çalıştırdığı bulut hizmet modeli hangisidir?',
            opts: ['PaaS (Hizmet Olarak Platform)', 'LAN', 'GPIO', 'USB'],
            ans: 0,
            exp: 'PaaS (Platform as a Service), işletim sistemi ve altyapı yönetimini bulut sağlayıcıya bırakarak uygulama geliştirmeye odaklanmayı sağlar.'
          }
        ]
      },
      {
        unit: 'NESNELERİN İNTERNETİNDE PROGRAMLAMA',
        kazanim: 'Nesnelerin internetinde büyük veri kullanımını örneklerle açıklar.',
        topics: [
          '4.7. BÜYÜK VERİ',
          '4.7.1. Büyük Veri Kullanım Örnekleri',
          '4.7.2. Büyük Veri Depolama Ortamları',
          '4.7.3. Veri Görselleştirme Araçları'
        ],
        mode: 'iot',
        theory: 'Binlerce IoT sensörünün saniyeler içinde ürettiği sürekli veri akışları **Büyük Veri (Big Data)** oluşturur. Büyük veri genellikle **5V** ile tanımlanır: **Hacim (Volume)**, **Hız (Velocity)**, **Çeşitlilik (Variety)**, **Doğruluk (Veracity)** ve **Değer (Value)**. Zaman serisi veri tabanları (InfluxDB), NoSQL (MongoDB) ve veri gölleri depolamada; **Grafana, Power BI ve ThingSpeak** ise canlı görselleştirmede kullanılır.',
        points: [
          'Örnekler: akıllı şehir trafik yoğunluğu analizi, rüzgâr türbinlerinde arıza öngörüsü, akıllı şebeke elektrik tüketim tahmini.',
          'Zaman damgalı sensör akışları için klasik tablolardan çok **Zaman Serisi (Time-Series)** ve **NoSQL** veri tabanları yüksek hız sunar.',
          '**Grafana** ve **ThingSpeak** panoları, büyük veriyi anlık grafiklere, ısı haritalarına ve alarm eşiklerine dönüştürür.'
        ],
        tip: 'Tek başına çok veri toplamak yetmez; büyük verinin gerçek gücü analiz edilip **Değer (Value)** yani doğru karara dönüştürüldüğünde ortaya çıkar.',
        example: 'void loop() {\n  mqtt.publish("bigdata/trafik/kavsak1", "420_arac_saat");\n  Serial.println("Zaman serisi verisi Grafana panosuna islendi");\n}',
        exampleOut: 'MQTT Yayın → [bigdata/trafik/kavsak1] = 420_arac_saat\nZaman serisi verisi Grafana panosuna islendi',
        task: 'Akıllı enerji şebekesinden saatlik yük verisini `mqtt.publish("bigdata/enerji/blokA", "85kWh");` ile yayınla ve `Serial.println("Buyuk veri deposuna kaydedildi");` yazdır.',
        starter: 'void loop() {\n  mqtt.publish("bigdata/enerji/blokA", "0kWh");\n  Serial.println("Olcum yapiliyor");\n}',
        solution: 'void loop() {\n  mqtt.publish("bigdata/enerji/blokA", "85kWh");\n  Serial.println("Buyuk veri deposuna kaydedildi");\n}',
        hint: 'Değeri `"85kWh"` ve mesajı `"Buyuk veri deposuna kaydedildi"` olarak güncelle.',
        check: { contains: ['bigdata/enerji/blokA', '85kWh'], outContains: ['85kWh', 'Buyuk veri deposuna kaydedildi'] },
        eval: [
          {
            q: 'Aşağıdakilerden hangisi Büyük Veri’nin (Big Data) temel bileşenleri olan 5V kavramlarından biri DEĞİLDİR?',
            opts: ['Hacim (Volume)', 'Hız (Velocity)', 'Çeşitlilik (Variety)', 'Voltaj (Voltage)'],
            ans: 3,
            exp: 'Büyük Verinin 5V’si Volume (Hacim), Velocity (Hız), Variety (Çeşitlilik), Veracity (Doğruluk) ve Value (Değer) kavramlarıdır.'
          },
          {
            q: 'IoT sensörlerinden gelen zaman serisi verilerini canlı grafikler ve göstergelerle izlemek için yaygın kullanılan görselleştirme aracı hangisidir?',
            opts: ['Grafana', 'Notepad', 'WinRAR', 'BIOS'],
            ans: 0,
            exp: 'Grafana, InfluxDB ve Prometheus gibi zaman serisi kaynaklarından gelen IoT verilerini canlı panolarda görselleştirir.'
          }
        ]
      },
      {
        unit: 'NESNELERİN İNTERNETİNDE PROGRAMLAMA',
        kazanim: 'Bulut bilişimde güvenliğin önemini açıklar.',
        topics: [
          '4.8. BULUT BİLİŞİMDE GÜVENLİK'
        ],
        mode: 'case',
        theory: 'IoT cihazlarının tüm telemetri verileri, kullanıcı hesapları ve uzaktan kontrol komutları bulut sunucularında toplandığı için **bulut güvenliği** sistemin kalbidir. Bulutta **Paylaşımlı Sorumluluk Modeli** geçerlidir: bulut sağlayıcı fiziksel veri merkezini korurken; erişim yetkileri (**IAM**), veri şifreleme (**at-rest** ve **in-transit**), API anahtar yönetimi ve yedekleme müşteri/geliştiricinin sorumluluğundadır.',
        points: [
          '**En Az Yetki İlkesi (Least Privilege)**: Her IoT cihazı yalnızca kendi konusuna veri yazabilmeli, başka cihazların verisini okuyamamalıdır.',
          'Veriler iletilirken (**TLS/HTTPS**) ve bulut diskinde saklanırken (**AES-256**) şifrelenmelidir.',
          'Düzenli otomatik yedekleme ve erişim günlüklerinin (audit logs) izlenmesi olası siber olaylara hızlı müdahale sağlar.'
        ],
        tip: 'Bulut depolama kovalarının (bucket) yanlışlıkla **"herkese açık (public)"** bırakılması, dünyadaki en büyük veri sızıntılarının başlıca nedenidir!',
        sim: {
          scenario: 'Okulun akıllı sera IoT projesinin sensör verilerini bulut veri tabanında depoluyorsun. Bir ekip arkadaşın, "Kod yazması kolay olsun diye tek bir yönetici API anahtarını tüm sensörlere koyalım ve veritabanını herkese açık yapalım" önerisinde bulundu. Nasıl karar verirsin?',
          options: [
            { text: 'Öneriyi kabul ederim, böylece geliştirme süresi kısalır ve kimlik doğrulamayla uğraşmayız.', ok: false, exp: 'Tek bir yönetici anahtarının sızması tüm bulut verilerinin silinmesine veya manipüle edilmesine neden olur.' },
            { text: 'Her cihaz için en az yetkili ayrı erişim kimliği (token/sertifika) oluşturur, TLS şifrelemesini zorunlu kılar ve bulut erişimini yalnızca yetkili istemcilere sınırlarım.', ok: true, exp: 'Doğru karar! En az yetki ilkesi (IAM) ve uçtan uca şifreleme bulut güvenliğinin temel standardıdır.' },
            { text: 'API anahtarını GitHub’da herkese açık depoda paylaşıp sadece şifreyi arada bir değiştiririm.', ok: false, exp: 'Açık kod depolarına konulan API anahtarları saniyeler içinde otomatik botlar tarafından ele geçirilir.' }
          ]
        },
        eval: [
          {
            q: 'Bulut güvenliğinde "En Az Yetki İlkesi (Least Privilege)" ne anlama gelir?',
            opts: ['Her cihaza ve kullanıcıya yalnızca görevini yapması için gereken en kısıtlı iznin verilmesi', 'Tüm cihazlara yönetici (admin) yetkisi verilmesi', 'Parola kullanımının kaldırılması', 'Tüm portların internete açılması'],
            ans: 0,
            exp: 'En az yetki ilkesi, bir cihaz ele geçirilse bile saldırganın sistemin diğer bölümlerine sıçramasını sınırlar.'
          },
          {
            q: 'Bulut ortamında hem iletişim hâlindeki hem de diskte bekleyen verilerin yetkisiz okunmasını önleyen temel koruma yöntemi hangisidir?',
            opts: ['Şifreleme (TLS ve AES)', 'Dosya adını uzatmak', 'Veriyi sıkıştırmamak', 'Yedeklemeyi iptal etmek'],
            ans: 0,
            exp: 'İletimde TLS, depolamada AES-256 şifrelemesi verilerin ele geçirilse dahi okunamamasını sağlar.'
          }
        ]
      },
      {
        unit: 'NESNELERİN İNTERNETİNDE GÜVENLİK',
        kazanim: 'IoT’ de güvenlik risklerini açıklar.',
        topics: [
          '5. NESNELERİN İNTERNETİNDE GÜVENLİK',
          '5.1. IoT\'TA GÜVENLİK RİSKLERİ',
          '5.2. IoT SİSTEM MİMARİLERİ',
          '5.2.1. Uygulama Katmanı',
          '5.2.2. İletişim Katmanı',
          '5.2.3. Donanım Katmanı',
          '5.3. IoT DONANIM KATMANI GÜVENLİĞİ',
          '5.3.1. Fiziksel Katmanda Karşılaşılabilecek Güvenlik Riskleri ve Alınacak Önlemler'
        ],
        mode: 'case',
        theory: 'Milyarlarca düşük maliyetli IoT cihazının internete bağlanması büyük güvenlik riskleri doğurur. **OWASP IoT Top 10** listesinin başında zayıf/varsayılan parolalar, güvensiz ağ servisleri, şifresiz veri iletimi, güncellenmeyen aygıt yazılımları (**firmware**) ve **Botnet / DDoS** saldırıları (ör. Mirai botneti) yer alır. Ele geçirilen akıllı kameralar veya yönlendiriciler devasa siber saldırılarda zombi cihaz olarak kullanılabilir.',
        points: [
          '**Varsayılan ve sabit parolalar** (`admin/admin`) otomatik tarayıcılarla dakikalar içinde ele geçirilir.',
          '**Güncelleme eksikliği**: Firmware (OTA) yaması almayan cihazlar bilinen açıklara karşı savunmasız kalır.',
          '**Botnet (Mirai vb.)**: Güvenliği zayıf binlerce IoT cihazı aynı anda bir hedef sunucuya DDoS saldırısı düzenleyebilir.'
        ],
        tip: 'IoT cihazlarının işlem gücü sınırlı olduğundan geleneksel antivirüs kurulamaz; bu yüzden güvenlik **tasarım aşamasında (Security by Design)** sağlanmalıdır.',
        sim: {
          scenario: 'Bir kurumda 50 adet IP kamera kurulduktan sonra internet trafiğinde olağan dışı bir artış tespit edildi ve kameraların dışarıdaki bir sunucuya sürekli paket gönderdiği (Botnet/DDoS şüphesi) görüldü. İlk olarak hangi kök nedene ve çözüme odaklanmalısın?',
          options: [
            { text: 'Kameraların internet hızı yetmiyordur; daha yüksek hızlı hat satın alırım.', ok: false, exp: 'Hızı artırmak saldırıyı durdurmaz, aksine Botnet’in daha güçlü DDoS trafiği üretmesine neden olur.' },
            { text: 'Kameraları izole bir ağa (VLAN) alır, gereksiz Telnet/SSH portlarını kapatır, varsayılan parolaları değiştirir ve güncel imzalı firmware yüklerim.', ok: true, exp: 'Doğru müdahale! Mirai benzeri IoT botnetleri varsayılan parolalar ve açık Telnet portları üzerinden bulaşır; ağ izolasyonu ve firmware güncellemesi riski giderir.' },
            { text: 'Sadece kameraların görüntü çözünürlüğünü düşürürüm.', ok: false, exp: 'Çözünürlük değişikliği zararlı yazılımı veya yetkisiz erişimi ortadan kaldırmaz.' }
          ]
        },
        eval: [
          {
            q: 'Varsayılan parolalı yüz binlerce IoT cihazını (kamera, modem) ele geçirerek büyük DDoS saldırıları düzenleyen ünlü zararlı ağ örneği hangisidir?',
            opts: ['Mirai Botnet', 'HTML5', 'Bootstrap', 'Arduino IDE'],
            ans: 0,
            exp: 'Mirai botneti, fabrika şifresi değiştirilmemiş ve açık Telnet portu bulunan IoT cihazlarını ele geçirerek tarihin en büyük DDoS saldırılarından birini gerçekleştirmiştir.'
          },
          {
            q: 'IoT cihazlarında sıkça görülen en kritik güvenlik zafiyetlerinden biri aşağıdakilerden hangisidir?',
            opts: ['Güvenli OTA güncelleme mekanizmasının bulunmaması ve varsayılan parolaların kullanılması', 'TLS şifrelemesi kullanılması', 'Cihazların VLAN ile ayrılması', 'Güçlü kimlik doğrulama uygulanması'],
            ans: 0,
            exp: 'Yama/güncelleme almayan ve varsayılan parolayla çalışan cihazlar IoT saldırılarının birincil hedefidir.'
          }
        ]
      },
      {
        unit: 'NESNELERİN İNTERNETİNDE GÜVENLİK',
        kazanim: 'IoT sistem mimarilerini açıklar.',
        topics: [
          '5. NESNELERİN İNTERNETİNDE GÜVENLİK',
          '5.1. IoT\'TA GÜVENLİK RİSKLERİ',
          '5.2. IoT SİSTEM MİMARİLERİ',
          '5.2.1. Uygulama Katmanı',
          '5.2.2. İletişim Katmanı',
          '5.2.3. Donanım Katmanı',
          '5.3. IoT DONANIM KATMANI GÜVENLİĞİ',
          '5.3.1. Fiziksel Katmanda Karşılaşılabilecek Güvenlik Riskleri ve Alınacak Önlemler'
        ],
        mode: 'net',
        theory: 'IoT güvenliği tek bir noktada değil, sistem mimarisinin her katmanında ayrı ayrı ele alınır (**Derinlemesine Savunma — Defense in Depth**). **Donanım (Algılama) Katmanı** sensörler, mikrodenetleyici ve fiziksel portları; **İletişim (Ağ) Katmanı** Wi-Fi, BLE, yönlendirici ve taşıma protokollerini; **Uygulama Katmanı** ise mobil uygulama, web arayüzü, bulut API ve veri tabanını kapsar.',
        points: [
          '**Donanım Katmanı**: Fiziksel kurcalama, sahte düğüm ekleme ve güç/uyku saldırılarına karşı korunmalıdır.',
          '**İletişim Katmanı**: Dinleme (eavesdropping), ortadaki adam (MITM) ve servis dışı bırakma (DoS) tehditlerine açıktır.',
          '**Uygulama Katmanı**: Yetkisiz erişim, SQL/XSS enjeksiyonu ve API kötüye kullanımına karşı güvence altına alınmalıdır.'
        ],
        tip: 'Bir zincir en zayıf halkası kadar güçlüdür; uygulama katmanı çok güvenli olsa bile donanım veya ağ katmanı açıksa tüm sistem tehlikeye girer.',
        sim: {
          prompt: 'Üç katmanlı IoT mimarisinde sensör ağ geçidini `192.168.50.5/28` izole alt ağına ve MQTT (`1883`) portuna yerleştirerek bu alt ağda kaç cihaz barınabileceğini doğrula.',
          ip: '192.168.50.5',
          cidr: 28,
          port: '1883'
        },
        eval: [
          {
            q: 'Sensörler, aktüatörler ve mikrodenetleyici kartının yer aldığı, fiziksel müdahale risklerinin bulunduğu IoT mimari katmanı hangisidir?',
            opts: ['Donanım (Algılama) Katmanı', 'Uygulama Katmanı', 'Sosyal Medya Katmanı', 'Sunum Katmanı'],
            ans: 0,
            exp: 'Donanım (Algılama) katmanı fiziksel cihazları barındırır ve doğrudan fiziksel erişim risklerine maruz kalır.'
          },
          {
            q: 'Web yönetim paneli, mobil uygulama ve bulut API’lerinin yer aldığı IoT katmanı hangisidir?',
            opts: ['Donanım Katmanı', 'Uygulama Katmanı', 'Fiziksel Kablo Katmanı', 'Güç Katmanı'],
            ans: 1,
            exp: 'Son kullanıcıların ve yazılımların sistemle etkileşime girdiği servisler Uygulama Katmanında bulunur.'
          }
        ]
      },
      {
        unit: 'NESNELERİN İNTERNETİNDE GÜVENLİK',
        kazanim: 'IoT donanım katmanı güvenliğini sağlama yöntemlerini açıklar.',
        topics: [
          '5. NESNELERİN İNTERNETİNDE GÜVENLİK',
          '5.1. IoT\'TA GÜVENLİK RİSKLERİ',
          '5.2. IoT SİSTEM MİMARİLERİ',
          '5.2.1. Uygulama Katmanı',
          '5.2.2. İletişim Katmanı',
          '5.2.3. Donanım Katmanı',
          '5.3. IoT DONANIM KATMANI GÜVENLİĞİ',
          '5.3.1. Fiziksel Katmanda Karşılaşılabilecek Güvenlik Riskleri ve Alınacak Önlemler'
        ],
        mode: 'case',
        theory: 'IoT cihazları sıklıkla gözetimsiz dış ortamlarda (direkler, tarlalar, koridorlar) bulunduğu için saldırganlar donanıma fiziksel olarak erişebilir. Donanım katmanı güvenliği için **kurcalamaya dayanıklı muhafazalar (tamper-proof)**, üretim sonrası **JTAG/UART hata ayıklama portlarının eFuse ile kalıcı kapatılması**, yalnızca kriptografik imzalı yazılımı çalıştıran **Güvenli Önyükleme (`Secure Boot`)**, bellek okuma saldırılarını engelleyen **`Flash Encryption`** ve gizli anahtarları donanımda izole eden **TPM / Secure Element (ATECC608)** yongaları kullanılır.',
        points: [
          '**`Secure Boot` (Güvenli Önyükleme):** ESP32 ve modern MCU’larda cihazın yalnızca üreticinin dijital imzasını taşıyan güvenilir firmware’i başlatmasını zorunlu kılar.',
          '**`Flash Encryption` & JTAG/UART Kilidi:** Saldırgan karta fiziksel kablo bağlayıp Flash belleği dökse dahi yazılım, Root CA ve Wi-Fi sırları şifreli kalır.',
          '**Secure Element / TPM:** Özel şifreleme anahtarlarını dışarı çıkarılamayan donanım kasasında saklayarak cihaz klonlamayı önler.',
          '**Fiziksel Koruma:** Kilitli pano, kurcalama anahtarı (tamper switch) ve koruyucu sigorta/UPS donanım sabotajlarını engeller.'
        ],
        tip: 'ESP32 gibi modern çiplerde üretim aşamasında `Secure Boot` ve `Flash Encryption` etkinleştirildiğinde kart çalınsa bile içindeki yazılım okunamaz!',
        sim: {
          scenario: 'Akıllı şehir projesinde parklara yerleştirilecek sensör kutularını seri üretime hazırlıyorsun. Cihazlara dışarıdan fiziksel erişim mümkün olduğundan, saldırganların cihazı açıp UART/JTAG portundan yazılımı kopyalamasını veya sahte yazılım yüklemesini nasıl önlersin?',
          options: [
            { text: 'Kartı açıkta bırakır, sadece üzerine "Dokunmayın" etiketi yapıştırırım.', ok: false, exp: 'Uyarı etiketi fiziksel müdahale veya donanım üzerinden kod okuma saldırısını önlemez.' },
            { text: 'Hata ayıklama (JTAG/UART) arayüzlerini üretimde devre dışı bırakır, Secure Boot ve Flash Şifrelemesini etkinleştirir, kilitli/kurcalama korumalı kutu kullanırım.', ok: true, exp: 'Mükemmel! Fiziksel muhafaza + JTAG kilidi + Secure Boot + Flash Encryption donanım katmanı güvenliğinin altın standardıdır.' },
            { text: 'Wi-Fi şifresini düz metin olarak kodun içine yazarım.', ok: false, exp: 'Düz metin sırlar fiziksel erişimle bellekten kolayca okunur ve tüm ağı riske atar.' }
          ]
        },
        eval: [
          {
            q: 'Bir IoT cihazının açılışta yalnızca üretici tarafından dijital olarak imzalanmış güvenilir yazılımı çalıştırmasını sağlayan donanım güvenliği mekanizması hangisidir?',
            opts: ['Secure Boot (Güvenli Önyükleme)', 'DHCP', 'CSS', 'Broadcast'],
            ans: 0,
            exp: 'Secure Boot, imzasız veya değiştirilmiş zararlı aygıt yazılımının (firmware) cihazda çalışmasını açılış anında engeller.'
          },
          {
            q: 'Üretim ortamındaki bir IoT cihazında JTAG ve UART hata ayıklama portlarının açık bırakılması hangi riski doğurur?',
            opts: ['Saldırganın fiziksel erişimle cihaz belleğindeki yazılımı ve gizli anahtarları okuyabilmesi', 'Cihazın Wi-Fi menzilinin artması', 'Sensör ölçümünün hızlanması', 'Pil ömrünün iki katına çıkması'],
            ans: 0,
            exp: 'Açık bırakılan hata ayıklama portları, firmware çıkarma (extraction) ve cihazı ele geçirme saldırıları için kolay kapı sunar.'
          },
          {
            q: 'ESP32 gibi bir mikrodenetleyicinin Flash belleği çalınıp haricî bir okuyucuyla kopyalansa bile içindeki firmware ve yapılandırma verilerinin okunamamasını sağlayan özellik hangisidir?',
            opts: ['Flash Encryption (Flash Şifreleme)', 'PWM Modülasyonu', 'Açık Telnet Portu', 'Statik IP Ataması'],
            ans: 0,
            exp: '`Flash Encryption`, Flash bellekteki tüm ikili yazılım ve yapılandırma bölümlerini donanım anahtarıyla şifreleyerek bellek dökümünden veri elde edilmesini engeller.'
          }
        ]
      },
      {
        unit: 'NESNELERİN İNTERNETİNDE GÜVENLİK',
        kazanim: 'IoT iletişim katmanı güvenliğini açıklar.',
        topics: [
          '5.4. IoT İLETİŞİM KATMANI GÜVENLİĞİ',
          '5.4.1. İletişim Katmanında Karşılaşılabilecek Güvenlik Riskleri ve Alınacak Önlemler',
          '5.5. UYGULAMA KATMANI GÜVENLİĞİ',
          '5.5.1. Uygulama Katmanında Karşılaşılabilecek Güvenlik Riskleri ve Alınacak Önlemler'
        ],
        mode: 'net',
        theory: 'IoT cihazı ile ağ geçidi veya bulut arasındaki veri trafiği şifresiz iletilirse saldırganlar ağı dinleyebilir (**Sniffing/Eavesdropping**), araya girip veriyi değiştirebilir (**MITM — Ortadaki Adam**) veya radyo frekansını bozabilir (**Jamming**). İletişim katmanı güvenliği için **TLS/DTLS şifrelemesi** (HTTPS `443`, MQTTS `8883`), ESP32 tarafında **`WiFiClientSecure` ile Root CA sertifika doğrulaması**, karşılıklı sertifika doğrulamalı **mTLS**, MQTT Broker üzerinde konu bazlı **ACL (Access Control List)**, **WPA3** ve **VLAN ağ bölümleme** birlikte uygulanır.',
        points: [
          '**TLS / MQTTS (8883) & `WiFiClientSecure`:** ESP32 istemcisinde `setCACert(root_ca)` ile Root CA doğrulanarak sahte broker’a karşı MITM engellenir (`setInsecure()` canlıda asla kullanılmaz).',
          '**mTLS & MQTT ACL:** Karşılıklı TLS (mTLS) her cihazı kendi istemci sertifikasıyla doğrular; Broker **ACL** kuralları cihazın yalnızca kendi topic’ine yayın yapmasına izin verir.',
          '**Ağ Bölümleme (VLAN) & WPA3:** IoT düğümlerini kurumsal sunucu ve kullanıcı bilgisayarlarından ayrı VLAN’a almak yanal saldırı yayılımını keser.',
          '**Güvenlik Duvarı:** `23 Telnet` ve şifresiz `80/1883` portları kapatılıp yalnızca şifreli `443`, `8883` ve `22` portlarına izin verilir.'
        ],
        tip: 'Ağ laboratuvarında izole IoT VLAN’ı için **HTTPS (443)** ve **SSH (22)** gibi şifreli portların neden `HTTP (80)` yerine tercih edildiğini test ederek incele.',
        sim: {
          prompt: 'İletişim katmanı güvenliği senaryosu: `10.10.40.12/27` izole IoT VLAN alt ağında şifresiz HTTP (`80`) yerine TLS destekli HTTPS (`443`) portunu seçerek 30 cihazlık güvenli alt ağı doğrula.',
          ip: '10.10.40.12',
          cidr: 27,
          port: '443'
        },
        eval: [
          {
            q: 'IoT cihazı ile bulut sunucusu arasındaki iletişime gizlice girip verileri dinleyen veya değiştiren saldırı türüne ne ad verilir?',
            opts: ['Ortadaki Adam (MITM — Man-in-the-Middle) saldırısı', 'Disk birleştirme', 'Önbellekleme', 'Render işlemi'],
            ans: 0,
            exp: 'MITM saldırısında saldırgan iki taraf arasındaki iletişimi ele geçirir; TLS ve sertifika doğrulamasıyla engellenir.'
          },
          {
            q: 'Kurumsal bir ağda IoT sensörlerini muhasebe ve yönetici bilgisayarlarından mantıksal olarak ayırıp güvenliği artırmak için hangi ağ tekniği kullanılır?',
            opts: ['VLAN (Sanal Yerel Alan Ağı) ile ağ bölümleme', 'Tüm şifreleri kaldırma', 'Aynı IP adresini paylaşma', 'Güvenlik duvarını kapatma'],
            ans: 0,
            exp: 'VLAN bölümlemesi, bir IoT cihazı ele geçirilse bile saldırganın kurumsal ana ağa geçmesini engeller.'
          },
          {
            q: 'Bir MQTT Broker üzerinde `sensor_01` cihazının yalnızca `okul/lab1/isi` konusuna yayın yapabilmesini, başka odaların röle konularına komut yazamamasını sağlayan mekanizma hangisidir?',
            opts: ['ACL (Access Control List — Konu Yetkilendirme Listesi)', 'DHCP Kiralama', 'PWM Sinyal Bölme', 'DNS Önbelleği'],
            ans: 0,
            exp: 'MQTT Broker ACL kuralları, kimliği doğrulanmış her cihazın hangi topic’lerde okuma (subscribe) ve yazma (publish) yetkisine sahip olduğunu sınırlar.'
          }
        ]
      },
      {
        unit: 'NESNELERİN İNTERNETİNDE GÜVENLİK',
        kazanim: 'IoT uygulama katmanı güvenliğini açıklar.',
        topics: [
          '5.4. IoT İLETİŞİM KATMANI GÜVENLİĞİ',
          '5.4.1. İletişim Katmanında Karşılaşılabilecek Güvenlik Riskleri ve Alınacak Önlemler',
          '5.5. UYGULAMA KATMANI GÜVENLİĞİ',
          '5.5.1. Uygulama Katmanında Karşılaşılabilecek Güvenlik Riskleri ve Alınacak Önlemler'
        ],
        mode: 'case',
        theory: 'IoT uygulama katmanı; kullanıcıların cihazları kontrol ettiği mobil uygulamalar, web panelleri ve arka uç REST/MQTT servislerinden oluşur. Bu katmandaki başlıca tehditler **zayıf kimlik doğrulama**, **yetki yükseltme (IDOR)**, **SQL/XSS enjeksiyonu** ve **API hız sınırlaması (rate limiting) eksikliğidir**. Rol tabanlı erişim kontrolü (**RBAC**), güçlü parola politikaları, çok faktörlü doğrulama (**MFA/2FA**) ve düzenli güvenlik testleri temel önlemlerdir.',
        points: [
          '**RBAC (Rol Tabanlı Erişim)**: İzleyici yalnızca sensör grafiğini görür, yönetici ise aktüatör komutlarını ve ayarları değiştirebilir.',
          '**API Rate Limiting**: Kısa sürede binlerce parola denemesi (Brute Force) veya aşırı istek gönderilmesini sınırlar.',
          'Parolalar veri tabanında kesinlikle düz metin saklanmamalı; **bcrypt/Argon2** gibi güvenli özet (hash) algoritmalarıyla saklanmalıdır.'
        ],
        tip: 'Bir mobil uygulama başka bir kullanıcının `cihaz_id` numarasını URL’de değiştirerek o cihazı açabiliyorsa bu ciddi bir **yetkilendirme (IDOR)** açığıdır; her istekte sunucu tarafında sahiplik kontrolü yapılmalıdır!',
        sim: {
          scenario: 'Akıllı kilit uygulamasının REST API’sinde `/api/kilit/102/ac` adresine istek gönderildiğinde sistem yalnızca kullanıcının giriş yapmış olmasına bakıyor, 102 numaralı kilidin o kullanıcıya ait olup olmadığını kontrol etmiyor. Bu uygulama katmanı açığını nasıl düzeltirsin?',
          options: [
            { text: 'Kilit numaralarını 102 yerine 99102 gibi daha büyük sayılar yaparım.', ok: false, exp: 'Numarayı büyütmek güvenlik sağlamaz (security through obscurity); yetkilendirme hatası devam eder.' },
            { text: 'Her API isteğinde sunucu tarafında oturum açmış kullanıcının ilgili `kilit_id` üzerinde yetkisi olduğunu (sahiplik + RBAC) doğrular, hız sınırlaması ve 2FA uygularım.', ok: true, exp: 'Doğru çözüm! Sunucu tarafı sahiplik/yetki doğrulaması IDOR zafiyetini tamamen kapatır.' },
            { text: 'Kontrolü yalnızca mobil uygulamanın arayüzünde düğmeyi gizleyerek yaparım.', ok: false, exp: 'Saldırganlar arayüzü atlayıp doğrudan API adresine istek gönderebilir; güvenlik mutlaka sunucuda uygulanmalıdır.' }
          ]
        },
        eval: [
          {
            q: 'Kullanıcı parolalarının veri tabanında güvenli biçimde saklanması için hangi yöntem uygulanmalıdır?',
            opts: ['Düz metin (Plain text) olarak saklamak', 'Tuzlanmış modern özetleme (bcrypt / Argon2) ile saklamak', 'Kullanıcı adıyla aynı yapmak', 'HTML dosyasında saklamak'],
            ans: 1,
            exp: 'Tuzlanmış tek yönlü güvenli özet (hash) algoritmaları veri tabanı sızsa bile parolaların çözülmesini zorlaştırır.'
          },
          {
            q: 'Bir giriş API’sine saniyede yüzlerce parola denemesi (Brute Force) yapılmasını engelleyen uygulama katmanı önlemi hangisidir?',
            opts: ['Hız sınırlama (Rate Limiting) ve hesap kilitleme', 'Parola uzunluğunu kısaltmak', 'HTTPS’i kapatmak', 'Çerezleri herkese açmak'],
            ans: 0,
            exp: 'Rate Limiting, aynı IP veya hesaptan gelen aşırı denemeleri engelleyerek kaba kuvvet saldırılarını durdurur.'
          },
          {
            q: 'Bir kullanıcının mobil uygulamada kendi oturumuyla `/api/cihaz/205` isteğini `/api/cihaz/206` yapıp başka bir kullanıcının akıllı prizini açabilmesi hangi güvenlik zafiyetidir?',
            opts: ['IDOR (Güvensiz Doğrudan Nesne Referansı / Yetkilendirme Açığı)', 'Fiziksel Kısa Devre', 'Kablosuz Sinyal Sönümlenmesi', 'Render Hatası'],
            ans: 0,
            exp: 'IDOR zafiyetinde sunucu, oturum açmış kullanıcının talep edilen kaynak kimliğinin (`206`) gerçek sahibi olup olmadığını doğrulamaz.'
          }
        ]
      },
      {
        unit: 'NESNELERİN İNTERNETİNDE GÜVENLİK',
        kazanim: 'Endüstriyel IoT uygulamalarına örnekler verir.',
        topics: [
          '6. IoT UYGULAMALARI',
          '6.1. ENDÜSTRİYEL IoT UYGULAMALARI',
          '6.1.1. Enerji Sektöründe IoT',
          '6.1.2. Sağlık Sektöründe IoT',
          '6.1.3. Akıllı Şehirlerde IoT',
          '6.1.4. Tarım Uygulamalarında IoT'
        ],
        mode: 'iot',
        theory: '**Endüstriyel IoT (IIoT — Industrial IoT)**, üretim tesisleri, enerji şebekeleri, sağlık altyapıları, akıllı şehirler ve modern tarımda yüksek güvenilirlikli sensör ve otomasyon sistemlerinin kullanılmasıdır. Akıllı elektrik sayaçları (enerji), uzaktan hasta takibi (sağlık), akıllı trafik/atık yönetimi (şehir) ve toprak nemine göre otomatik damla sulama (tarım) en somut IIoT örnekleridir.',
        points: [
          '**Enerji**: Akıllı şebekeler (Smart Grid) tüketimi anlık dengeleyip arıza bölgesini saniyeler içinde tespit eder.',
          '**Tarım**: Toprak nemi, sera sıcaklığı ve hava verileriyle su ve gübre tüketimi %40’a varan oranda azaltılır.',
          '**Endüstri 4.0**: Makinelerdeki titreşim ve sıcaklık sensörleri arızayı gerçekleşmeden önce haber verir (**öngörücü bakım**).'
        ],
        tip: 'Endüstriyel IoT sistemlerinde kesinti büyük maddi hasara veya can güvenliği riskine yol açabileceği için **yedeklilik ve yüksek erişilebilirlik** şarttır.',
        example: 'void loop() {\n  mqtt.publish("iiot/tarim/sera1", "Nem:38%_Sulama:ACIK");\n  digitalWrite(5, HIGH);\n  Serial.println("Akilli tarim sulama pompasi devrede");\n}',
        exampleOut: 'LED / Röle: AÇIK (HIGH)\nMQTT Yayın → [iiot/tarim/sera1] = Nem:38%_Sulama:ACIK\nAkilli tarim sulama pompasi devrede',
        task: 'Akıllı şehir sokak aydınlatması için `analogWrite(9, 230);` ile LED yoğunluğunu artır, `mqtt.publish("iiot/sehir/cadde4", "AYDINLATMA_90");` yayınla ve `Serial.println("Akilli sehir lambasi aktif");` yazdır.',
        starter: 'void loop() {\n  analogWrite(9, 50);\n  mqtt.publish("iiot/sehir/cadde4", "TASARRUF");\n  Serial.println("Beklemede");\n}',
        solution: 'void loop() {\n  analogWrite(9, 230);\n  mqtt.publish("iiot/sehir/cadde4", "AYDINLATMA_90");\n  Serial.println("Akilli sehir lambasi aktif");\n}',
        hint: '`analogWrite(9, 230);`, `mqtt.publish("iiot/sehir/cadde4", "AYDINLATMA_90");` ve `Serial.println("Akilli sehir lambasi aktif");` yaz.',
        check: { contains: ['analogWrite(9, 230)', 'AYDINLATMA_90'], outContains: ['PWM Pin 9: 230/255', 'AYDINLATMA_90', 'Akilli sehir lambasi aktif'] },
        eval: [
          {
            q: 'Fabrikadaki bir motorun titreşim ve sıcaklık sensörlerinden gelen verilerle arızalanmadan önce bakım planlanması ne ad verilir?',
            opts: ['Öngörücü (Kestirimci) Bakım', 'Rastgele Onarım', 'Statik Çizim', 'Dosya Sıkıştırma'],
            ans: 0,
            exp: 'Öngörücü bakım (Predictive Maintenance), IIoT sensör verileriyle arızaları önceden tahmin ederek üretim duruşlarını önler.'
          },
          {
            q: 'Aşağıdakilerden hangisi tarım sektöründe IoT kullanımına doğru bir örnektir?',
            opts: ['Toprak nemi ve sera sıcaklığına göre sulama ve havalandırmanın otomatik yönetilmesi', 'Elle kağıt deftere kayıt tutmak', 'Sadece sabit telefon kullanmak', 'Tarlayı her gün aynı saatte yağmur yağsa bile sulamak'],
            ans: 0,
            exp: 'Akıllı tarım IoT sistemleri sensör verisine göre tam ihtiyaç kadar su ve iklimlendirme sağlayarak verimi artırır.'
          }
        ]
      },
      {
        unit: 'NESNELERİN İNTERNETİNDE GÜVENLİK',
        kazanim: 'IoT güvenliği uygulama ilkelerini açıklar.',
        topics: [
          '6.2. IoT GÜVENLİĞİ',
          '6.2.1. Güvenli Cihaz Geliştirme İlkesi',
          '6.2.2. Güvenli Bağlantı Oluşturma İlkesi',
          '6.2.3. Ağ Güvenliğini Sağlama İlkesi',
          '6.2.4. Veri Depolama Güvenliği İlkesi'
        ],
        mode: 'case',
        theory: 'Güvenilir bir IoT çözümü dört temel uygulama ilkesine dayanır: 1) **Güvenli Cihaz Geliştirme** (güvenli önyükleme, benzersiz cihaz kimliği, imzalı OTA güncelleme), 2) **Güvenli Bağlantı Oluşturma** (karşılıklı kimlik doğrulama ve TLS şifrelemesi), 3) **Ağ Güvenliğini Sağlama** (güvenlik duvarı, VLAN izolasyonu, saldırı tespiti) ve 4) **Veri Depolama Güvenliği** (şifreli depolama, erişim kontrolü ve düzenli yedekleme).',
        points: [
          'Her cihazın **benzersiz dijital sertifikası** veya anahtarı olmalıdır; aynı şifre tüm cihazlarda paylaşılmamalıdır.',
          'İletişim kanalı hem gizliliği (şifreleme) hem de bütünlüğü (verinin yolda değişmediğini) doğrulamalıdır.',
          'Güvenlik tek seferlik bir işlem değil; cihazın tüm yaşam döngüsü boyunca izleme ve güncelleme gerektiren sürekli bir süreçtir.'
        ],
        tip: 'Güvenlik üçlüsünü (**CIA — Gizlilik, Bütünlük, Erişilebilirlik**) her dört IoT güvenlik ilkesine uygulayarak projelerini denetleyebilirsin.',
        sim: {
          scenario: 'Hastanede kullanılacak yeni bir IoT sıcaklık izleme sistemi geliştiriyorsun (aşı dolapları için). Güvenli cihaz, güvenli bağlantı, ağ ve veri depolama ilkelerini birlikte sağlamak için hangi mimariyi seçersin?',
          options: [
            { text: 'Tüm sensörlere aynı basit şifreyi koyar, verileri şifresiz HTTP ile hastane misafir Wi-Fi’sine bağlarım.', ok: false, exp: 'Misafir ağı ve şifresiz HTTP kritik sağlık verilerinin değiştirilmesine ve hizmet kesintisine yol açar.' },
            { text: 'Her sensöre benzersiz X.509 sertifikası tanımlar, izole tıbbi VLAN üzerinden MQTTS (TLS) ile haberleştirir, imzalı OTA güncelleme ve şifreli veritabanı yedeklemesi kurarım.', ok: true, exp: 'Harika karar! Dört temel IoT güvenlik ilkesini (cihaz, bağlantı, ağ, veri depolama) eksiksiz karşılar.' },
            { text: 'Yalnızca veri tabanına şifre koyar, sensörlerin ağ ve yazılım güncellemelerini önemsemem.', ok: false, exp: 'Tek katmanlı koruma yetersizdir; güvensiz cihaz veya ağ üzerinden sisteme sızılabilir.' }
          ]
        },
        eval: [
          {
            q: 'Aşağıdakilerden hangisi "Güvenli Bağlantı Oluşturma İlkesi" kapsamına girer?',
            opts: ['Cihaz ile sunucu arasında TLS şifrelemesi ve karşılıklı kimlik doğrulama kullanmak', 'Breadboard rengini seçmek', 'Sensörü plastik kutuya koymak', 'Veriyi hiç yedeklememek'],
            ans: 0,
            exp: 'Güvenli bağlantı ilkesi, veri aktarım kanalının şifrelenmesini ve iki tarafın kimliğinin doğrulanmasını gerektirir.'
          },
          {
            q: 'IoT cihazlarının uzaktan güvenli biçimde yazılım yaması alabilmesi sürecine ne ad verilir?',
            opts: ['İmzalı OTA (Over-The-Air) Güncelleme', 'Manuel lehimleme', 'Kısa devre testi', 'IP çakışması'],
            ans: 0,
            exp: 'İmzalı OTA güncellemeleri, sahadaki cihazların güvenlik açıklarının uzaktan ve güvenilir biçimde kapatılmasını sağlar.'
          }
        ]
      },
      {
        unit: 'NESNELERİN İNTERNETİNDE GÜVENLİK',
        kazanim: 'Çeşitli alanlardaki IoT uygulamalarına örnekler verir.',
        topics: [
          '6.3. IoT SİSTEM UYGULAMALARI',
          '6.3.1. Sağlık Alanında IoT Uygulaması'
        ],
        mode: 'iot',
        theory: '**Sağlıkta IoT (IoMT — Internet of Medical Things)**, giyilebilir nabız/EKG sensörleri, sürekli glikoz ölçüm cihazları, akıllı ilaç hatırlatıcılar ve hastane soğuk zincir (aşı/kan dolabı) takibiyle yaşam kalitesini ve müdahale hızını artırır. Benzer şekilde akıllı lojistik (GPS + sıcaklık takibi), akıllı perakende (RFID stok) ve akıllı sınıf/kampüs sistemleri günlük hayatı kolaylaştırır.',
        points: [
          'Uzaktan hasta izleme sistemleri nabız veya oksijen (SpO2) eşik dışına çıktığında doktora ve yakınlara anında uyarı gönderir.',
          'Sağlık verileri **özel nitelikli kişisel veri** olduğu için yüksek düzeyde şifreleme ve gizlilik koruması gerektirir.',
          'Akıllı lojistikte soğuk zincir sensörleri gıda ve ilaçların taşınma boyunca güvenli sıcaklıkta kaldığını belgeleyebilir.'
        ],
        tip: 'Sağlık IoT tasarımlarında sensör arızası veya pil bitmesi durumu da mutlaka izlenmeli; cihazdan belirli süre sinyal gelmezse ("heartbeat" kaybı) uyarı üretilmelidir.',
        example: 'void loop() {\n  mqtt.publish("saglik/hasta01/nabiz", "78_bpm");\n  mqtt.publish("saglik/hasta01/spo2", "98%");\n  Serial.println("Hasta yasamsal verileri guvenle iletildi");\n}',
        exampleOut: 'MQTT Yayın → [saglik/hasta01/nabiz] = 78_bpm\nHasta yasamsal verileri guvenle iletildi',
        task: 'Aşı soğuk zincir dolabı için `mqtt.publish("saglik/asi_dolabi/isi", "4.2C");` verisini gönder ve `Serial.println("Soguk zincir normal: 4.2C");` yazdır.',
        starter: 'void loop() {\n  mqtt.publish("saglik/asi_dolabi/isi", "0C");\n  Serial.println("Olculuyor");\n}',
        solution: 'void loop() {\n  mqtt.publish("saglik/asi_dolabi/isi", "4.2C");\n  Serial.println("Soguk zincir normal: 4.2C");\n}',
        hint: 'Konu `"saglik/asi_dolabi/isi"`, değer `"4.2C"` ve seri mesaj `"Soguk zincir normal: 4.2C"` olacak şekilde düzenle.',
        check: { contains: ['asi_dolabi/isi', '4.2C'], outContains: ['4.2C', 'Soguk zincir normal: 4.2C'] },
        eval: [
          {
            q: 'Sağlık alanında kullanılan IoT (IoMT) sistemlerine aşağıdakilerden hangisi doğru bir örnektir?',
            opts: ['Nabız ve oksijen satürasyonunu anlık ölçüp hekime bildiren giyilebilir sensör', 'Kağıt reçete defteri', 'Kablolu masa lambası', 'Statik broşür'],
            ans: 0,
            exp: 'Giyilebilir biyometrik sensörler, kronik hastaların ve yaşlıların uzaktan gerçek zamanlı izlenmesini sağlar.'
          },
          {
            q: 'Sağlık alanındaki IoT uygulamalarında veri güvenliğinin özellikle kritik olmasının temel nedeni nedir?',
            opts: ['Tıbbi verilerin özel nitelikli kişisel veri olması ve yanlış/gecikmiş verinin insan hayatını etkileyebilmesi', 'Sensörlerin ucuz olması', 'İnternetin yavaş olması', 'Ekranların küçük olması'],
            ans: 0,
            exp: 'Sağlık sistemlerinde hem hasta mahremiyeti hem de verinin doğruluğu doğrudan insan sağlığı ve güvenliğiyle ilgilidir.'
          }
        ]
      },
      {
        unit: 'NESNELERİN İNTERNETİNDE GÜVENLİK',
        kazanim: 'IoT’de makine öğrenmesi ve yapay zekâ kullanımına örnekler verir.',
        topics: [
          '6.4. IoT\'TA MAKİNE ÖĞRENMESİ VE YAPAY ZEKÂ'
        ],
        mode: 'iot',
        theory: '**AIoT (Artificial Intelligence of Things)**, IoT sensörlerinden akan sürekli verilerin **Makine Öğrenmesi (ML)** ve **Yapay Zekâ (AI)** modelleriyle işlenerek sistemlerin kendi kendine öğrenmesini ve akıllı kararlar üretmesini sağlar. **TinyML** sayesinde hafif yapay zekâ modelleri artık doğrudan ESP32 gibi küçük mikrodenetleyiciler üzerinde (buluta gerek kalmadan) ses, titreşim veya anomali tanıyabilir.',
        points: [
          '**Anomali Tespiti**: Normal makine titreşimi veya enerji tüketim örüntüsünden sapmalar yapay zekâ ile anında yakalanır.',
          '**Görüntü ve Ses İşleme**: Akıllı kameralarda araç/plaka/kask tespiti, sesli asistanlarda anahtar kelime tanıma (wake-word).',
          '**TinyML**: TensorFlow Lite for Microcontrollers gibi araçlarla milivat düzeyinde güçle uç cihazda yapay zekâ çıkarımı yapılır.'
        ],
        tip: 'Klasik kural (`if isi > 30`) sabit bir eşik kullanırken, **Yapay Zekâlı IoT** mevsim, nem ve geçmiş örüntüleri birlikte değerlendirerek çok daha isabetli tahmin yapar.',
        example: 'void loop() {\n  // TinyML anomali skoru 0.94 -> Bakim uyarisi\n  digitalWrite(14, HIGH);\n  mqtt.publish("aiot/motor2/anomali", "YUKSEK_RISK_0.94");\n  Serial.println("Yapay zeka anomali tespit etti");\n}',
        exampleOut: 'LED / Röle: AÇIK (HIGH)\nMQTT Yayın → [aiot/motor2/anomali] = YUKSEK_RISK_0.94\nYapay zeka anomali tespit etti',
        task: 'Akıllı kamera AIoT modelinin baret uyarısı üretmesini simüle et: `digitalWrite(15, HIGH);`, `mqtt.publish("aiot/santiye/guvenlik", "BARET_UYARI");` ve `Serial.println("AI goruntu analizi uyarisi");` yaz.',
        starter: 'void loop() {\n  mqtt.publish("aiot/santiye/guvenlik", "NORMAL");\n  Serial.println("Goruntu normal");\n}',
        solution: 'void loop() {\n  digitalWrite(15, HIGH);\n  mqtt.publish("aiot/santiye/guvenlik", "BARET_UYARI");\n  Serial.println("AI goruntu analizi uyarisi");\n}',
        hint: '`digitalWrite(15, HIGH);`, `mqtt.publish("aiot/santiye/guvenlik", "BARET_UYARI");` ve `Serial.println("AI goruntu analizi uyarisi");` kullan.',
        check: { contains: ['digitalWrite(15, HIGH)', 'BARET_UYARI'], outContains: ['AÇIK (HIGH)', 'BARET_UYARI', 'AI goruntu analizi uyarisi'] },
        eval: [
          {
            q: 'Hafif makine öğrenmesi modellerinin doğrudan ESP32 gibi düşük güçlü mikrodenetleyiciler üzerinde çalıştırılmasına ne ad verilir?',
            opts: ['TinyML', 'BigSQL', 'HyperCSS', 'StaticFTP'],
            ans: 0,
            exp: 'TinyML, çok düşük bellek ve enerji tüketen gömülü cihazlarda yerel yapay zekâ çıkarımı yapılmasını sağlar.'
          },
          {
            q: 'IoT sensör verileri üzerinde makine öğrenmesi kullanmanın sabit `if/else` eşik kurallarına göre başlıca avantajı nedir?',
            opts: ['Çok değişkenli karmaşık örüntüleri ve olağan dışı durumları (anomalileri) geçmiş veriden öğrenerek tahmin edebilmesi', 'Elektrik harcamaması', 'Sensör gerektirmemesi', 'Yalnızca sabit metin yazdırması'],
            ans: 0,
            exp: 'Makine öğrenmesi modelleri birden fazla sensör verisi arasındaki karmaşık ilişkileri öğrenerek arıza veya riskleri önceden öngörür.'
          }
        ]
      },
      {
        unit: 'NESNELERİN İNTERNETİNDE GÜVENLİK',
        kazanim: 'Geliştirdiği IoT uygulamasının tasarımını yapar.',
        topics: [
          '7. IoT ÇÖZÜMLERİ GELİŞTİRME',
          '7.1. IoT UYGULAMA TASARLAMA'
        ],
        mode: 'iot',
        theory: 'Başarılı bir IoT uygulaması doğrudan kablo bağlamaya başlamadan önce sistematik bir **tasarım süreci** izler: 1) **Problem ve ihtiyaç analizi**, 2) **Donanım seçimi** (kontrolör, sensör, aktüatör, güç kaynağı), 3) **Ağ ve protokol mimarisi** (Wi-Fi/LoRa, MQTT/REST), 4) **Veri modeli ve kullanıcı arayüzü tasarımı**, 5) **Güvenlik ve gizlilik planı**.',
        points: [
          'Blok diyagramı çizerek girdi (sensör), işlem (kontrolör), iletişim (ağ/bulut) ve çıktı (aktüatör/arayüz) akışını netleştir.',
          'Güç bütçesi (akım tüketimi, adaptör veya pil ömrü) ve çalışma ortamı koşulları (sıcaklık, nem, su geçirmezlik) tasarımda belirlenir.',
          'MQTT konu ağacı (`proje/bolge/cihaz/metrik`) ve JSON veri şeması kodlamaya başlamadan standartlaştırılır.'
        ],
        tip: 'İyi bir IoT tasarım dokümanında şu 4 soru mutlaka yanıtlanmalıdır: **Ne ölçülecek? Hangi protokolle taşınacak? Hangi karar üretilecek? Nasıl korunacak?**',
        example: 'void setup() {\n  WiFi.begin("AkilliSinif_Net", "tasarim26");\n  mqtt.publish("okul/sinif10A/co2", "620ppm");\n  Serial.println("Tasarim akisi: CO2 olcum -> MQTT -> Pano");\n}',
        exampleOut: 'Wi-Fi Bağlı: AkilliSinif_Net\nMQTT Yayın → [okul/sinif10A/co2] = 620ppm\nTasarim akisi: CO2 olcum -> MQTT -> Pano',
        task: 'Akıllı sınıf havalandırma tasarımında `WiFi.begin("Sinif_IoT", "hav2026");`, `mqtt.publish("okul/sinif11B/co2", "1150ppm");`, `servo.write(75);` (pencere aç) ve `Serial.println("Havalandirma acildi");` adımlarını kodla.',
        starter: 'void setup() {\n  WiFi.begin("Sinif_IoT", "hav2026");\n  mqtt.publish("okul/sinif11B/co2", "500ppm");\n  Serial.println("Hava temiz");\n}',
        solution: 'void setup() {\n  WiFi.begin("Sinif_IoT", "hav2026");\n  mqtt.publish("okul/sinif11B/co2", "1150ppm");\n  servo.write(75);\n  Serial.println("Havalandirma acildi");\n}',
        hint: 'CO2 değerini `"1150ppm"`, `servo.write(75);` ve `Serial.println("Havalandirma acildi");` olarak ekle.',
        check: { contains: ['1150ppm', 'servo.write(75)'], outContains: ['1150ppm', '75°', 'Havalandirma acildi'] },
        eval: [
          {
            q: 'Bir IoT projesinin tasarım aşamasında donanım satın almadan önce yapılması gereken ilk adım hangisidir?',
            opts: ['Problemi tanımlayıp gereksinim, bileşen, ağ ve güvenlik mimarisini planlamak', 'Rastgele sensör sipariş etmek', 'Kabloları lehimlemek', 'Uygulamayı hemen yayınlamak'],
            ans: 0,
            exp: 'İhtiyaç analizi ve mimari tasarım yapmadan donanım seçmek uyumsuzluk, güvenlik açığı ve gereksiz maliyete yol açar.'
          },
          {
            q: 'IoT tasarımında MQTT konu (topic) yapısının `kampus/binaA/oda102/sicaklik` gibi hiyerarşik planlanmasının yararı nedir?',
            opts: ['Yeni cihazlar eklendikçe ölçeklenebilirlik, filtreleme ve yetkilendirmenin kolaylaşması', 'Sıcaklığı düşürmesi', 'Wi-Fi şifresini kaldırması', 'Elektrik gerilimini artırması'],
            ans: 0,
            exp: 'Hiyerarşik MQTT konu tasarımı joker karakterlerle (`#`, `+`) toplu izlemeyi ve düzenli veri yönetimini sağlar.'
          }
        ]
      },
      {
        unit: 'NESNELERİN İNTERNETİNDE GÜVENLİK',
        kazanim: 'Tasarladığı IoT uygulamasının prototipini yapar.',
        topics: [
          '7.2. IoT PROTOTİPİ'
        ],
        mode: 'iot',
        theory: '**IoT prototipleme**, tasarlanan mimariyi breadboard, sensörler, aktüatörler, mikrodenetleyici (ESP32/Raspberry Pi) ve bulut/dashboard bağlantısıyla çalışan gerçek bir ürüne dönüştürme aşamasıdır. Prototip **adım adım** geliştirilir: önce tek tek sensör ve aktüatörler test edilir, ardından ağ/MQTT bağlantısı eklenir, son olarak uzun süreli kararlılık, bağlantı kopması (yeniden bağlanma) ve güvenlik testleri yapılır.',
        points: [
          '**Aşamalı Test (Modüler Yaklaşım)**: Her bileşeni önce ayrı test edip doğrulamak karmaşık hataları hızlı çözmeni sağlar.',
          '**Hata Toleransı**: Wi-Fi veya MQTT bağlantısı koptuğunda cihaz kilitlenmemeli, otomatik yeniden bağlanma (reconnect) mekanizması içermelidir.',
          '**Belgeleme ve Sunum**: Devre şeması, kaynak kod, akış diyagramı ve test sonuçları proje dosyasında toplanır.'
        ],
        tip: 'Prototip sunumundan önce sensörün hem **normal** hem **alarm** durumunu (ör. eşik altı ve eşik üstü) uçtan uca test ederek demonstrasyonu güvenceye al!',
        example: 'void loop() {\n  WiFi.begin("Prototip_Ag", "final26");\n  digitalWrite(2, HIGH);\n  analogWrite(5, 190);\n  servo.write(90);\n  mqtt.publish("proje/prototip/durum", "TEST_BASARILI");\n  Serial.println("Uctan uca IoT prototipi dogrulandi");\n}',
        exampleOut: 'LED / Röle: AÇIK (HIGH)\nPWM Pin 5: 190/255 (%75)\nServo Açı: 90°\nWi-Fi Bağlı: Prototip_Ag\nMQTT Yayın → [proje/prototip/durum] = TEST_BASARILI\nUctan uca IoT prototipi dogrulandi',
        task: 'Final IoT prototipini çalıştır: `WiFi.begin("Okul_Proje", "iot2026");`, `digitalWrite(4, HIGH);`, `servo.write(135);`, `mqtt.publish("proje/final/onay", "HAZIR");` ve `Serial.println("Prototip yayina hazir");` yaz.',
        starter: 'void loop() {\n  WiFi.begin("Okul_Proje", "iot2026");\n  digitalWrite(4, LOW);\n  servo.write(0);\n  mqtt.publish("proje/final/onay", "TASLAK");\n  Serial.println("Hazirlaniyor");\n}',
        solution: 'void loop() {\n  WiFi.begin("Okul_Proje", "iot2026");\n  digitalWrite(4, HIGH);\n  servo.write(135);\n  mqtt.publish("proje/final/onay", "HAZIR");\n  Serial.println("Prototip yayina hazir");\n}',
        hint: '`digitalWrite(4, HIGH);`, `servo.write(135);`, `mqtt.publish("proje/final/onay", "HAZIR");` ve `Serial.println("Prototip yayina hazir");` satırlarını tamamla.',
        check: { contains: ['digitalWrite(4, HIGH)', 'servo.write(135)', 'HAZIR'], outContains: ['AÇIK (HIGH)', '135°', 'HAZIR', 'Prototip yayina hazir'] },
        eval: [
          {
            q: 'Bir IoT prototipini kurarken hataları en hızlı tespit etmek için izlenmesi gereken en doğru yöntem hangisidir?',
            opts: ['Tüm sensör ve kodları tek seferde birleştirip şansa denemek', 'Her sensör, aktüatör ve ağ modülünü önce ayrı ayrı doğrulayıp aşamalı olarak birleştirmek', 'Seri monitörü hiç kullanmamak', 'Güç bağlantılarını kontrol etmeden enerji vermek'],
            ans: 1,
            exp: 'Modüler (aşamalı) test yaklaşımı, bir sorun çıktığında hangi bileşenden kaynaklandığını anında görmeyi sağlar.'
          },
          {
            q: 'Sahada çalışacak bir IoT prototipinde Wi-Fi bağlantısı geçici olarak koptuğunda yazılım nasıl davranmalıdır?',
            opts: ['Sonsuza kadar donup kalmalıdır', 'Belirli aralıklarla otomatik yeniden bağlanma (reconnect) denemeli ve sistemi çalışır tutmalıdır', 'Tüm kodunu silmelidir', 'Cihazı kalıcı olarak kapatmalıdır'],
            ans: 1,
            exp: 'Otomatik yeniden bağlanma (reconnect) ve watchdog mekanizması IoT prototipinin kesintisiz çalışmasını sağlar.'
          }
        ]
      }
    ]
  },
  // ==================== 3. DİJİTAL TASARIM (19 KAZANIM) ====================
  {
    id: 'dijital-tasarim',
    title: 'Dijital Tasarım',
    grade: 'Seçmeli',
    hours: '2 Saat/Hafta',
    defaultMode: 'cad',
    icon: '🧊',
    color: '#b45309',
    desc: '3B katı modelleme ve 3B yazıcıya dışa aktarım, İçerik Yönetim Sistemleri (WordPress/CMS) kurulum ve sayfa yönetimi, Blender ile 3B sahne, doku, animasyon ve render üretimi.',
    items: [
      {
        unit: 'DİJİTAL TASARIM',
        kazanim: 'Tasarıma yardımcı araçları kullanır.',
        topics: [
          '1.1. TASARIM ARAÇLARI',
          '1.1.1. Profil Hesabı Düzenleme',
          '1.1.2. Çizim Programı Ortamı',
          '1.1.3. Yeni Proje Oluşturma'
        ],
        mode: 'cad',
        theory: 'Bulut tabanlı 3B tasarım araçları (ör. **Tinkercad**), tarayıcı üzerinden kurulum gerektirmeden milimetrik 3B katı modelleme yapmaya olanak tanır. Profil hesabının oluşturulup düzenlenmesi projelerin bulutta otomatik yedeklenmesini ve sınıf paylaşımlarını sağlar; **Çalışma Düzlemi (Workplane)**, **Görünüm Küpü (ViewCube)**, ızgara (**Grid / Snap Grid**) ve cetvel (**Ruler**) araçları hatasız ve ölçülü tasarımın temel yardımcılarıdır.',
        points: [
          'Görünüm Küpü (ViewCube) ile modele üstten, önden, yandan ve izometrik açılardan tek tıkla bakılır.',
          'Izgara aralığı (**Snap Grid**) `1 mm` veya `0.1 mm` seçilerek nesnelerin kaydırma hassasiyeti belirlenir.',
          'Cetvel (**Ruler**) aracı nesnelerin birbirine olan gerçek milimetre mesafesini ekranda anlık gösterir.',
          'Projeye açıklayıcı bir ad vermek ve klasörlemek, çok sayıda 3B tasarımı düzenli yönetmeyi kolaylaştırır.'
        ],
        tip: 'Çalışma düzleminde farenin sağ tuşuyla kamerayı döndürebilir, orta tekerlekle yakınlaşıp uzaklaşabilir, `F` tuşuyla seçili nesneye odaklanabilirsin.',
        sim: {
          prompt: 'Çalışma düzlemi ve ölçülendirme pratiği: başlangıç prizmasını `70 × 40 × 50 mm` ölçülerinde ve `%20` dolulukta incele; ölçüleri değiştirerek hacim (`cm³`) hesabını gözlemle.',
          w: 70,
          h: 40,
          d: 50,
          infill: 20
        },
        eval: [
          {
            q: 'Tinkercad gibi 3B tasarım yazılımlarında modele üstten, önden veya yandan hızlıca bakmayı sağlayan arayüz elemanı hangisidir?',
            opts: ['ViewCube (Görünüm Küpü)', 'Görev Çubuğu', 'Ses Mikseri', 'SQL Konsolu'],
            ans: 0,
            exp: 'ViewCube (Görünüm Küpü), 3B çalışma alanında kamera bakış açısını hızlı ve hassas biçimde değiştirmeye yarar.'
          },
          {
            q: '3B çizim ortamında nesnelerin milimetre cinsinden adımlı hareket hassasiyetini belirleyen ayar hangisidir?',
            opts: ['Snap Grid (Izgara Yakalama)', 'Yazı Tipi Boyutu', 'Sayfa Yenileme', 'Ses Seviyesi'],
            ans: 0,
            exp: 'Snap Grid ayarı nesnelerin çalışma düzleminde kaç milimetre aralıklarla taşınacağını belirler.'
          }
        ]
      },
      {
        unit: 'DİJİTAL TASARIM',
        kazanim: 'Çalışma düzlemine şekil ekler.',
        topics: [
          '1.2. ÇALIŞMA DÜZLEMİ İŞLEMLERİ',
          '1.2.1. Çalışma Ortamına Nesne Ekleme'
        ],
        mode: 'cad',
        theory: '3B modellemenin ilk adımı, kütüphanedeki **temel geometrik şekilleri** (kutu, silindir, küre, koni, çatı, halka, metin) çalışma düzlemine sürükleyip bırakmaktır. Eklenen her şeklin **X (genişlik)**, **Y (derinlik)** ve **Z (yükseklik)** eksenlerindeki ölçüleri tutamaçlardan veya sayısal ölçülendirme kutularından hassas biçimde ayarlanır; ayrıca 3B baskı öncesi parçanın tabana tam oturduğu (`Z = 0 mm`) ve minimum duvar kalınlığına (`≥ 1.2 mm`) uyduğu kontrol edilir.',
        points: [
          'Beyaz köşe tutamaçları nesnenin taban boyutlarını, üstteki beyaz tutamaç yüksekliğini, siyah koni tutamaç ise yerden yüksekliğini (`Z` ofseti) değiştirir.',
          '`Shift` tuşuna basılı tutarak boyutlandırmak nesnenin en-boy-yükseklik oranını bozmadan ölçekler.',
          'Yeni bir çalışma düzlemi (`W` tuşu) mevcut bir nesnenin eğik veya üst yüzeyine yerleştirilerek doğrudan o yüzeye şekil eklenebilir.',
          '`D` (Drop) kısayolu havada kalan nesneyi çalışma düzlemine (`Z = 0`) indirerek 3B baskıda havaya basma hatasını önler.'
        ],
        tip: '3B baskı alınacak parçaların çalışma düzlemine tam oturduğundan (`Z = 0 mm` yükseklikte, havada kalmadığından) emin olmak için `D` (Drop) kısayolunu kullan!',
        sim: {
          prompt: 'Çalışma düzlemine eklenen temel dikdörtgen bloğu `90 × 60 × 45 mm` taban-yükseklik ölçülerinde incele ve `Z = 0` düzlemine oturan gövdenin baskı süresini gözlemle.',
          w: 90,
          h: 60,
          d: 45,
          infill: 20
        },
        eval: [
          {
            q: '3B tasarım ortamında bir nesneyi boyutlandırırken en-boy-yükseklik oranını bozmadan (orantılı) büyütmek için hangi tuş basılı tutulur?',
            opts: ['Shift', 'Caps Lock', 'Esc', 'Tab'],
            ans: 0,
            exp: '`Shift` tuşu basılı tutulurken köşe tutamacını sürüklemek nesneyi tüm eksenlerde eşit oranda ölçekler.'
          },
          {
            q: 'Tinkercad çalışma düzleminde havada kalmış bir 3B nesneyi tam tabana (`Z = 0`) oturtmak için kullanılan kısayol tuşu hangisidir?',
            opts: ['D (Drop)', 'P', 'X', 'Q'],
            ans: 0,
            exp: '`D` tuşu seçili nesneyi doğrudan aktif çalışma düzleminin yüzeyine indirir.'
          }
        ]
      },
      {
        unit: 'DİJİTAL TASARIM',
        kazanim: 'Şekilleri gruplandırarak yeni şekiller oluşturur.',
        topics: [
          '1.3. ŞEKİLLERLE ÇALIŞMA',
          '1.3.1. Gruplama ve Grup Çözm',
          '1.3.2. Bir şekilden başka bir şekli çıkararak yeni şekil oluşturma',
          '1.3.3. Şekilleri Hizalama'
        ],
        mode: 'cad',
        theory: 'Karmaşık 3B ürünler temel şekillerin **Boolean (birleştirme ve çıkarma)** işlemleriyle bir araya getirilmesiyle tasarlanır. İki **Katı (Solid)** şekil gruplandığında (`Ctrl+G`) tek parça hâline gelir; bir katı şekil ile **Delik (Hole)** olarak işaretlenmiş şekil gruplandığında ise katının içinden o boşluk oyulur. **Hizalama (Align — `L`)** aracı şekillerin tam merkezlenmesini sağlar; ayrıca oyma sonrasında duvar kalınlığının (**wall thickness**) 3B yazıcı nozul çapının (ör. `0.4 mm`) en az 3 katı (`≥ 1.2 mm`) kalmasına ve geometrinin **kapalı ağ (closed mesh / manifold)** olmasına dikkat edilir.',
        points: [
          '**Gruplama (`Ctrl+G`):** Seçili katıları birleştirir (Union) veya delik (`Hole`) nesnelerini katıdan çıkarır (Difference).',
          '**Grup Çözme (`Ctrl+Shift+G`):** Birleştirilmiş nesneyi sonradan düzenlemek üzere tekrar ayrı bileşenlere ayırır.',
          '**Hizalama (`L`):** X, Y ve Z eksenlerinde sol/orta/sağ noktalarından kusursuz simetrik yerleşim sağlar.',
          '**Duvar Kalınlığı & Manifold:** İçi oyulmuş kutularda en az `1.2–2 mm` duvar kalınlığı bırakmak ve çakışan/açık yüzey bırakmamak 3B baskı dayanımı için şarttır.'
        ],
        tip: 'Bir kutunun tam ortasına silindirik vida deliği açmak için önce kutuyu ve "Delik" silindiri `L` aracıyla ortala, sonra `Ctrl+G` ile grupla!',
        sim: {
          prompt: 'Boolean birleştirme/oyma gövdesi: `100 × 45 × 60 mm` ölçülerindeki muhafaza kutusunu `%30` dolulukta incele; duvar kalınlığı ve dayanım dengesini değerlendir.',
          w: 100,
          h: 45,
          d: 60,
          infill: 30
        },
        eval: [
          {
            q: '3B katı modellemede bir küpün ortasına silindir şeklinde boşluk/delik açmak için hangi işlem sırası izlenir?',
            opts: ['Silindiri "Delik (Hole)" yapıp küpün içine yerleştirerek ikisini gruplamak', 'İkisini aynı renge boyamak', 'Çalışma düzlemini gizlemek', 'Küpü silmek'],
            ans: 0,
            exp: 'Bir nesneyi Delik (Hole) durumuna getirip katı nesneyle gruplamak Boolean çıkarma işlemi uygular.'
          },
          {
            q: 'İki farklı 3B nesnenin merkezlerini X ve Y eksenlerinde milimetrik olarak çakıştırmak için hangi araç kullanılır?',
            opts: ['Hizalama (Align)', 'Dışa Aktar (Export)', 'Sil (Delete)', 'Yakınlaştır (Zoom)'],
            ans: 0,
            exp: 'Hizalama (Align) aracı seçili nesnelerin kenar veya merkez noktalarını eksenler boyunca kusursuz eşler.'
          },
          {
            q: 'Bir 3B muhafaza kutusunun içini `Hole` (Delik) ile oyarken duvar kalınlığının (wall thickness) çok ince (`0.2 mm`) bırakılması 3B baskıda hangi soruna yol açar?',
            opts: ['Dilimleyici duvarı basamaz veya parça aşırı kırılgan olur (0.4 mm nozulda en az 1.2 mm duvar önerilir)', 'Baskı 10 kat daha sağlam olur', 'Model otomatik SLA reçineye dönüşür', 'Hiçbir sorun oluşmaz'],
            ans: 0,
            exp: 'Standart `0.4 mm` FDM nozul genişliğinin altındaki duvarlar dilimleyicide kaybolabilir; mekanik dayanım için en az 3 duvar katı (`≥ 1.2 mm`) bırakılmalıdır.'
          }
        ]
      },
      {
        unit: 'DİJİTAL TASARIM',
        kazanim: 'İçe aktarmayı kullanarak özgün şekiller oluşturur.',
        topics: [
          '1.4. İÇE AKTARMA',
          '1.4.1. Var Olan Bir Çalışmayı İçe Aktarma'
        ],
        mode: 'cad',
        theory: '**İçe Aktarma (Import)** özelliği, hazır 3B modellerin (**`.STL`, `.OBJ`**) veya iki boyutlu vektörel çizimlerin (**`.SVG`**) tasarım ortamına alınarak yeniden düzenlenmesini sağlar. Vektörel olarak çizilmiş bir okul logosu veya simge (`.SVG`) içe aktarıldığında otomatik olarak kalınlık (ekstrüzyon) kazanır ve anahtarlık, rozet veya kabartma plaket olarak 3B modele dönüştürülür; dışarıdan alınan `.STL` modellerin ise 3B baskı öncesi **kapalı ağ (manifold)** ve doğru milimetre ölçeğinde olduğu denetlenmelidir.',
        points: [
          '**`.SVG` (Scalable Vector Graphics):** 2B vektörel yolları doğrudan yükseltilmiş 3B kabartma veya oyma kalıbına çevirmek için kullanılır.',
          '**`.STL` ve `.OBJ`:** Başka CAD yazılımlarında üretilmiş üçgen ağ (mesh) tabanlı 3B modelleri sahneye aktarır.',
          '**Ölçek ve Birim Denetimi:** Farklı yazılımlardan gelen modeller inç/metre farkıyla aşırı büyük veya küçük gelebilir; içe aktarmada `mm` ölçeği doğrulanır.',
          '**Manifold Kontrolü:** İçe aktarılan `.STL` dosyalarında açık yüzey veya ters normal varsa dilimleme öncesi onarılmalıdır.'
        ],
        tip: 'Bir `.PNG` veya `.JPG` görselini doğrudan 3B kabartmaya çeviremezsin; önce temiz siyah-beyaz vektör **`.SVG`** formatına dönüştürüp içe aktarmalısın.',
        sim: {
          prompt: '`.SVG` logo kabartmalı plaket/anahtarlık örneği: `85 × 25 × 55 mm` boyutlarındaki ince plakayı `%20` dolulukta inceleyip yüksekliği (`h`) değiştirerek malzeme etkisini gözlemle.',
          w: 85,
          h: 25,
          d: 55,
          infill: 20
        },
        eval: [
          {
            q: '2 boyutlu bir okul logosunu 3B tasarım programına içe aktararak kabartmalı anahtarlık yapmak için hangi dosya formatı kullanılmalıdır?',
            opts: ['.SVG (Vektörel Grafik)', '.MP3', '.TXT', '.ZIP'],
            ans: 0,
            exp: '`.SVG` vektörel yollar içerdiği için 3B tasarım ortamında doğrudan yükseltilerek katı modele dönüşür.'
          },
          {
            q: 'Başka bir 3B tasarım yazılımında hazırlanmış üç boyutlu ağ (mesh) modelini projeye eklemek için en yaygın içe aktarma formatları hangileridir?',
            opts: ['.STL ve .OBJ', '.DOCX ve .XLSX', '.WAV ve .FLAC', '.PHP ve .SQL'],
            ans: 0,
            exp: '`.STL` ve `.OBJ`, 3B modelleme yazılımları arasında en yaygın kullanılan standart 3B geometri dosya biçimleridir.'
          },
          {
            q: 'Piksel tabanlı bir `.PNG` okul logosunu Tinkercad’de 3B kabartma rozete dönüştürmek için hangi ön dönüşüm yapılmalıdır?',
            opts: ['Görseli temiz bir vektörel `.SVG` dosyasına dönüştürüp içe aktarmak', 'Dosya uzantısını elle `.stl` olarak yeniden adlandırmak', 'Dosyayı `.mp3` biçimine çevirmek', 'Görseli yalnızca büyütmek'],
            ans: 0,
            exp: '3B ekstrüzyon için matematiksel vektör yolları gerekir; raster `.PNG` görseli önce `.SVG` vektör formatına çevrilmelidir.'
          }
        ]
      },
      {
        unit: 'DİJİTAL TASARIM',
        kazanim: 'Tasarımını başka uygulamalar ya da 3d yazıcı için dışa aktarır.',
        topics: [
          '1.5. DIŞA VEYA 3D YAZICIYA AKTARMA',
          '1.5.1. Yapılan Çalışmayı Üç Boyutlu Yazıcı İçin Dışa Aktarma'
        ],
        mode: 'cad',
        theory: 'Tamamlanan 3B tasarım, başka yazılımlara veya **3B yazıcıya** aktarılmadan önce tamamen kapalı ve su geçirmez (**closed mesh / manifold**) olmalı ve yeterli **duvar kalınlığına (wall thickness)** sahip bulunmalıdır. Model **`.STL`, `.OBJ` veya `.3MF`** olarak dışa aktarılır; ardından **dilimleme (Slicer)** yazılımında (Cura, PrusaSlicer) katman kalınlığı, doluluk (**% Infill**), duvar sayısı ve **45° üzeri çıkıntılar (overhang)** için **destek (support)** ayarlanıp **`.GCODE`** üretilir. Yazıcı teknolojilerinde **FDM** ergimiş plastik filamentle (PLA/PETG/ABS) ekonomik ve dayanıklı parçalar üretirken, **SLA** UV ışıkla sıvı reçineyi sertleştirerek çok yüksek yüzey detayı sunar.',
        points: [
          '**İş Akışı:** 3B Tasarım (Manifold) → `.STL` / `.3MF` Dışa Aktarma → Dilimleyici (Slicer) → `.GCODE` → 3B Yazıcı.',
          '**FDM vs SLA:** **FDM** filament (PLA/PETG) ile hızlı, ekonomik mekanik prototipler üretir; **SLA** sıvı reçine ve UV lazerle mikron düzeyinde pürüzsüz detay sağlar.',
          '**Closed Mesh (Manifold) & Duvar Kalınlığı:** Deliksiz, kapalı yüzeyler ve nozul genişliğinin en az 3 katı duvar kalınlığı hatasız dilimleme için zorunludur.',
          '**Doluluk (% Infill) & 45° Kuralı:** Doluluk arttıkça dayanım ve süre artar; `45°`’den daha yatay/dik çıkıntılarda sarkmayı önlemek için **Support (Destek)** açılır.'
        ],
        tip: 'Parametrik laboratuvarda **Doluluk (%)** sürgüsünü %20’den %80’e çıkararak tahmini 3B baskı süresinin ve malzeme ihtiyacının nasıl değiştiğini incele!',
        sim: {
          prompt: '3B yazıcı dilimleme (Slicer) optimizasyonu: `75 × 55 × 45 mm` mekanik parçada doluluk oranını (`infill`) `%20` ile `%80` arasında değiştirerek baskı süresi–dayanım dengesini analiz et.',
          w: 75,
          h: 55,
          d: 45,
          infill: 40
        },
        eval: [
          {
            q: '3B yazıcıya göndermeden önce `.STL` modelini katmanlara bölüp hareket ve sıcaklık komutlarını içeren hangi çıktı dosyası üretilir?',
            opts: ['.GCODE', '.HTML', '.PDF', '.MP4'],
            ans: 0,
            exp: 'Dilimleme (Slicer) programları 3B modeli yazıcının eksen motorları ve ısıtıcısı için `.GCODE` komutlarına çevirir.'
          },
          {
            q: '3B baskı dilimleme ayarlarında doluluk oranının (Infill) %15 yerine %80 seçilmesi neye yol açar?',
            opts: ['Parça daha dayanıklı olur ama baskı süresi ve harcanan filament artar', 'Baskı süresi kısalır', 'Parça şeffaf olur', 'Yazıcı soğuk çalışır'],
            ans: 0,
            exp: 'Yüksek doluluk iç ızgarayı sıklaştırır; bu da mukavemeti artırırken baskı süresini ve malzeme tüketimini yükseltir.'
          },
          {
            q: 'FDM ve SLA 3B yazıcı teknolojileri arasındaki temel fark aşağıdakilerden hangisidir?',
            opts: ['FDM ergitilmiş filament (PLA/PETG) ile katman basar; SLA sıvı reçineyi UV ışıkla sertleştirerek çok yüksek yüzey detayı üretir', 'FDM yalnızca metal, SLA yalnızca kâğıt basar', 'SLA dilimleme yazılımı gerektirmez', 'İkisi aynı filament makarasını kullanır'],
            ans: 0,
            exp: 'FDM filament tabanlı olup mekanik/eğitim prototiplerinde yaygındır; SLA ise reçine tabanlı olup takı, dişçilik ve ince detaylı figürlerde tercih edilir.'
          }
        ]
      },
      {
        unit: 'İÇERİK YÖNETİM SİSTEMİ',
        kazanim: 'İçerik yönetimi yazılımını ve eklentisini kurar.',
        topics: [
          '2.1. İÇERİK YÖNETİM YAZILIMI',
          '2.1.1. İçerik Yönetim Yazılımı Kurulumu'
        ],
        mode: 'html',
        theory: '**İçerik Yönetim Sistemi (CMS — Content Management System)**, sıfırdan kod yazmaya gerek kalmadan web sitelerinin içeriklerini, görsellerini, temalarını ve kullanıcılarını görsel bir panelden yönetmeye yarayan yazılımdır (**WordPress, Joomla, Drupal**). Kurulum için yerel/uzak sunucuda PHP + MySQL veri tabanı hazırlanır, CMS dosyaları yüklenir ve SEO, güvenlik veya iletişim formu gibi ek özellikler **eklentiler (plugins)** ile sisteme kazandırılır.',
        points: [
          'Kurulum adımları: Veri tabanı oluşturma → CMS dosyalarını sunucuya atma → veritabanı bilgilerini ve yönetici hesabını tanımlama.',
          '**Temalar (Themes)** sitenin görsel tasarımını, **Eklentiler (Plugins)** ise işlevselliğini (e-ticaret, SEO, yedekleme, form) genişletir.',
          'Güvenlik için yalnızca resmi depodan, güncel ve güvenilir eklentiler kurulmalı; kullanılmayan eklentiler silinmelidir.'
        ],
        tip: 'Çok fazla ve gereksiz eklenti kurmak web sitesini yavaşlatır ve güvenlik açığı riskini artırır; her zaman "az ve kaliteli eklenti" ilkesini uygula.',
        example: '<section class="kart">\n  <h2>CMS Kurulum Özeti</h2>\n  <ul>\n    <li><strong>Sistem:</strong> WordPress 6.x</li>\n    <li><strong>Veri Tabanı:</strong> MySQL (utf8mb4)</li>\n    <li><strong>Eklentiler:</strong> SEO, Güvenlik, İletişim Formu</li>\n  </ul>\n</section>',
        task: 'Kurulu CMS bileşenlerini tanıtan kartta başlığı `<h2>Okul Portalı CMS</h2>` yap ve listeye `<li><strong>Tema:</strong> Duyarlı Eğitim Teması</li>` maddesini ekle.',
        starter: '<section class="kart">\n  <h2>CMS Kurulumu</h2>\n  <ul>\n    <li><strong>Sistem:</strong> WordPress</li>\n  </ul>\n</section>',
        solution: '<section class="kart">\n  <h2>Okul Portalı CMS</h2>\n  <ul>\n    <li><strong>Sistem:</strong> WordPress</li>\n    <li><strong>Tema:</strong> Duyarlı Eğitim Teması</li>\n  </ul>\n</section>',
        hint: '`<h2>Okul Portalı CMS</h2>` ve yeni `<li>` maddesinde `Tema` bilgisini ekle.',
        check: { contains: ['Okul Portalı CMS', 'Tema', '<li>'] },
        eval: [
          {
            q: 'İçerik Yönetim Sistemlerinde (CMS) sitenin dış görünüşünü değiştiren yapı ile yeni işlev (iletişim formu, e-ticaret vb.) ekleyen yapı sırasıyla hangileridir?',
            opts: ['Tema (Theme) ve Eklenti (Plugin)', 'Veri tabanı ve Tarayıcı', 'DNS ve IP', 'CSS ve BIOS'],
            ans: 0,
            exp: 'CMS’lerde görsel görünüm temalarla, ek özellik ve işlevler ise eklentilerle (plugins) sağlanır.'
          },
          {
            q: 'WordPress gibi PHP tabanlı bir CMS yazılımını yerel bilgisayarda kurabilmek için öncelikle hangi ortamın çalışır durumda olması gerekir?',
            opts: ['Web sunucusu (Apache), PHP ve MySQL veri tabanı (ör. XAMPP)', '3B dilimleme yazılımı', 'Yalnızca PDF okuyucu', 'Bluetooth adaptörü'],
            ans: 0,
            exp: 'WordPress PHP ile çalışır ve tüm yazı/ayar verilerini MySQL veri tabanında tutar.'
          },
          {
            q: 'Bir CMS sitesinde çok sayıda, kaynağı belirsiz veya güncellenmeyen eklenti (plugin) kurulu bırakmanın en önemli riski nedir?',
            opts: ['Site açılış hızının düşmesi ve bilinen eklenti açıkları üzerinden sitenin siber saldırıya uğraması', 'Alan adının otomatik uzaması', 'Veri tabanının sıfır bayta inmesi', 'Tarayıcının renginin değişmesi'],
            ans: 0,
            exp: 'Gereksiz veya güncel olmayan eklentiler hem sunucu kaynaklarını tüketir hem de WordPress sitelerindeki güvenlik ihlallerinin başlıca kaynağını oluşturur.'
          }
        ]
      },
      {
        unit: 'İÇERİK YÖNETİM SİSTEMİ',
        kazanim: 'Yönetim panelinde web sitesi ile ilgili ayarları yapar.',
        topics: [
          '2.2. YÖNETİM PANELİ',
          '2.2.1. İçerik Yönetim Yazılımı Yönetim Paneli',
          '2.2.2. İçerik Yönetim Yazılımında Genel Ayarlamalar'
        ],
        mode: 'html',
        theory: 'CMS kurulumunun ardından site yöneticisi genellikle `/wp-admin` adresinden **Yönetim Paneli (Dashboard)** ekranına giriş yapar. **Genel Ayarlar** bölümünden **site başlığı**, **slogan**, **site dili**, **saat dilimi (UTC+3 / İstanbul)**, **tarih biçimi**, **kalıcı bağlantılar (Permalinks)** ve okuma/yorum ayarları yapılandırılır.',
        points: [
          '**Kalıcı Bağlantılar (Permalinks)** ayarında `?p=123` yerine **`/%postname%/`** (yazı ismi) seçmek SEO ve okunabilirlik için çok önemlidir.',
          '**Okuma Ayarları** üzerinden ana sayfanın en son yazıları mı yoksa sabit bir giriş sayfasını mı göstereceği belirlenir.',
          'Kullanıcı rolleri (**Yönetici, Editör, Yazar, Abone**) paneldeki yetki sınırlarını güvenli biçimde ayırır.'
        ],
        tip: 'Siteyi arama motorlarına açmadan önce "Site Başlığı", "Slogan" ve "Kalıcı Bağlantılar → Yazı İsmi" ayarlarını mutlaka tamamla.',
        example: '<header style="background:#1e293b;color:#fff;padding:14px;border-radius:10px">\n  <h1 style="margin:0;font-size:20px">Bilişim Atölyesi Portalı</h1>\n  <p style="margin:4px 0 0;opacity:.85">Mesleki eğitim, tasarım ve kodlama içerikleri</p>\n</header>',
        task: 'Yönetim paneli site başlığı önizlemesi olarak `<header>` içinde `<h1>Dijital Tasarım Akademisi</h1>` ve slogan olarak `<p>` etiketiyle kısa bir açıklama oluştur.',
        starter: '<header style="background:#0f766e;color:#fff;padding:14px;border-radius:10px">\n  <h1 style="margin:0">Site Başlığı</h1>\n  <p>Slogan buraya</p>\n</header>',
        solution: '<header style="background:#0f766e;color:#fff;padding:14px;border-radius:10px">\n  <h1 style="margin:0">Dijital Tasarım Akademisi</h1>\n  <p>3B tasarım, CMS ve animasyon dersleri</p>\n</header>',
        hint: '`<h1>Dijital Tasarım Akademisi</h1>` başlığını ve anlamlı bir `<p>` sloganını ekle.',
        check: { contains: ['<header', 'Dijital Tasarım Akademisi', '<p>'] },
        eval: [
          {
            q: 'CMS yönetim panelinde SEO dostu ve anlaşılır web adresleri (ör. `site.com/3b-tasarim`) oluşturmak için hangi ayar düzenlenir?',
            opts: ['Kalıcı Bağlantılar (Permalinks)', 'Yazı Tipi Rengi', 'Ekran Parlaklığı', 'Çöp Kutusu'],
            ans: 0,
            exp: 'Kalıcı Bağlantılar (Permalinks) ayarı URL yapısının sayısal kimlik yerine anlamlı yazı başlığı içermesini sağlar.'
          },
          {
            q: 'CMS yönetim panelinde yalnızca kendi yazılarını yazıp yayımlayabilen, ancak eklenti kurup site ayarlarını değiştiremeyen kullanıcı rolü hangisidir?',
            opts: ['Yazar (Author)', 'Yönetici (Administrator)', 'Sunucu Kökü (Root)', 'Misafir'],
            ans: 0,
            exp: 'Yazar rolü kendi içeriklerini oluşturup yayımlayabilir; tema, eklenti ve genel sistem ayarları yalnızca Yönetici rolüne aittir.'
          },
          {
            q: 'CMS genel ayarlarında varsayılan `?p=42` bağlantı yapısı yerine `/%postname%/` kalıcı bağlantısının seçilmesinin temel yararı nedir?',
            opts: ['URL’lerin hem kullanıcılar hem arama motorları (SEO) için okunabilir ve konuyla ilişkili olmasını sağlaması', 'Sayfaların şifrelenmesi', 'MySQL’e gerek kalmaması', 'Tüm görsellerin PNG’ye dönüşmesi'],
            ans: 0,
            exp: 'Anlamlı kelimeler içeren kalıcı bağlantılar (`site.com/3b-tasarim-rehberi`) SEO sıralamasını ve kullanıcı tıklama güvenini artırır.'
          }
        ]
      },
      {
        unit: 'İÇERİK YÖNETİM SİSTEMİ',
        kazanim: 'İçerik ve kategori işlemlerini yapar.',
        topics: [
          '2.3. İÇERİK VE KATEGORİ İŞLEMLERİ',
          '2.3.1. Yazılar',
          '2.3.2. Kategoriler',
          '2.3.3. Etiketler'
        ],
        mode: 'html',
        theory: 'CMS’lerde güncel içerikler **Yazılar (Posts)** bölümünden blok editörüyle (başlık, paragraf, görsel, galeri, öne çıkan görsel) hazırlanır. Ziyaretçilerin ve arama motorlarının içerikleri kolay bulabilmesi için yazılar hiyerarşik **Kategoriler** (ana/alt konu başlıkları) ve yatay detay anahtar kelimeleri olan **Etiketler (Tags)** ile sınıflandırılır.',
        points: [
          '**Kategoriler** zorunlu ve hiyerarşik (ör. `Tasarım → 3B Modelleme`) genel gruplamadır; bir kitabın içindekiler bölümü gibidir.',
          '**Etiketler (Tags)** isteğe bağlı, hiyerarşik olmayan (`#blender`, `#stl`, `#render`) ince ayrıntı anahtarlarıdır; kitabın dizini gibidir.',
          'Yazılar hemen yayımlanabilir, **Taslak (Draft)** olarak saklanabilir veya ileri bir tarihe zamanlanabilir.'
        ],
        tip: 'Her yazıya mutlaka açıklayıcı bir **Öne Çıkan Görsel (Featured Image)** ve en fazla 1–2 ana kategori eklemek arşiv sayfalarını temiz ve düzenli tutar.',
        example: '<article class="kart">\n  <span style="background:#b45309;color:#fff;padding:2px 8px;border-radius:99px;font-size:12px">3B Tasarım</span>\n  <h2 style="margin:8px 0 4px">Blender ile İlk Sahne</h2>\n  <p>Parametrik nesneler ve kamera yerleşimi rehberi.</p>\n  <small>Etiketler: #blender #3d #animasyon</small>\n</article>',
        task: '`<article>` içinde kategori rozeti (`<span>`), yazı başlığı (`<h2>`), kısa özet (`<p>`) ve `#cms` etiketini içeren bir blog yazı kartı tasarla.',
        starter: '<article class="kart">\n  <span>Kategori</span>\n  <h2>Yazı Başlığı</h2>\n  <p>Özet metin</p>\n</article>',
        solution: '<article class="kart">\n  <span style="background:#087f70;color:#fff;padding:2px 8px;border-radius:99px;font-size:12px">Web Tasarım</span>\n  <h2>CMS ile Blog Yönetimi</h2>\n  <p>Kategoriler ve etiketlerle düzenli içerik arşivi kurma adımları.</p>\n  <small>Etiketler: #cms #kategori</small>\n</article>',
        hint: '`<article>` içine `<span>`, `<h2>`, `<p>` ve `#cms` metnini ekle.',
        check: { contains: ['<article', '<h2', '<span', '#cms'] },
        eval: [
          {
            q: 'İçerik yönetim sistemlerinde "Kategoriler" ile "Etiketler (Tags)" arasındaki temel fark nedir?',
            opts: ['Kategoriler hiyerarşik (alt kategori destekli) genel gruplamadır; etiketler hiyerarşik olmayan ayrıntı anahtarlarıdır', 'Etiketler zorunludur, kategoriler isteğe bağlıdır', 'İkisi birebir aynıdır', 'Kategoriler yalnızca videolar içindir'],
            ans: 0,
            exp: 'Kategoriler içerikleri üst-alt dallar hâlinde sınıflandırırken, etiketler yazının içindeki spesifik konuları işaretler.'
          },
          {
            q: 'Henüz tamamlanmamış bir yazıyı ziyaretçilere göstermeden panelde saklamak için hangi yayın durumu seçilir?',
            opts: ['Taslak (Draft)', 'Yayımlandı (Published)', 'Kalıcı Sil', 'Her Zaman Üstte'],
            ans: 0,
            exp: 'Taslak (Draft) durumu yazının yalnızca yönetim panelinde görünmesini sağlar; hazır olunca yayımlanır.'
          }
        ]
      },
      {
        unit: 'İÇERİK YÖNETİM SİSTEMİ',
        kazanim: 'Menü ve sayfa işlemlerini yapar.',
        topics: [
          '2.4. MENÜ VE SAYFA İŞLEMLERİ',
          '2.4.1. Menülerin Önemi',
          '2.4.2. Sayfa İşlemleri',
          '2.4.3. Diğer Araçlar'
        ],
        mode: 'html',
        theory: 'CMS’lerde **Sayfalar (Pages)**, tarih akışına bağlı olmayan sabit kurumsal içerikler (**Hakkımızda, İletişim, Gizlilik Politikası**) için kullanılır. **Menüler (Menus)** ise ziyaretçinin sitede kaybolmadan istediği sayfa, kategori veya özel bağlantıya 1–2 tıkla ulaşmasını sağlayan gezinme omurgasıdır. Bileşenler (**Widgets**) ve içe/dışa aktarma araçları site düzenini tamamlar.',
        points: [
          '**Yazı (Post)** kronolojik/güncel içeriktir ve kategorilenir; **Sayfa (Page)** ise kalıcıdır ve üst-alt sayfa ilişkisi kurabilir.',
          'Üst gezinme menüsünde (Header Nav) 5–7 ana başlık aşmamak ve alt bağlantıları açılır (dropdown) menüde toplamak kullanılabilirliği artırır.',
          '**Diğer Araçlar** bölümündeki içe/dışa aktarma (XML) ile içerikler başka bir CMS sitesine taşınabilir.'
        ],
        tip: 'İyi bir menü tasarımında kullanıcı herhangi bir alt sayfadayken ana sayfaya ve iletişim sayfasına tek tıklamayla dönebilmelidir.',
        example: '<nav style="display:flex;gap:12px;background:#1e293b;padding:10px 14px;border-radius:8px">\n  <a href="#ana" style="color:#fff;text-decoration:none;font-weight:700">Ana Sayfa</a>\n  <a href="#hakkimizda" style="color:#cbd5e1;text-decoration:none">Hakkımızda</a>\n  <a href="#dersler" style="color:#cbd5e1;text-decoration:none">Dersler</a>\n  <a href="#iletisim" style="color:#cbd5e1;text-decoration:none">İletişim</a>\n</nav>\n<main class="kart" style="margin-top:10px"><h2>Hakkımızda</h2><p>Bilişim Teknolojileri alanı öğrenci portalı.</p></main>',
        task: '`<nav>` içinde en az 3 bağlantı (`Ana Sayfa`, `Projeler`, `İletişim`) ve altında `<main>` içinde sabit bir sayfa içeriği oluştur.',
        starter: '<nav style="display:flex;gap:12px;background:#0f172a;padding:10px;border-radius:8px">\n  <a href="#ana" style="color:#fff">Ana Sayfa</a>\n</nav>\n<main class="kart" style="margin-top:10px"><h2>Sayfa</h2></main>',
        solution: '<nav style="display:flex;gap:12px;background:#0f172a;padding:10px;border-radius:8px">\n  <a href="#ana" style="color:#fff;text-decoration:none">Ana Sayfa</a>\n  <a href="#projeler" style="color:#cbd5e1;text-decoration:none">Projeler</a>\n  <a href="#iletisim" style="color:#cbd5e1;text-decoration:none">İletişim</a>\n</nav>\n<main class="kart" style="margin-top:10px"><h2>Projelerimiz</h2><p>3B tasarım ve web projeleri arşivi.</p></main>',
        hint: '`<nav>` içine `Projeler` ve `İletişim` `<a>` bağlantılarını ekle, `<main>` içine sayfa içeriğini yaz.',
        check: { contains: ['<nav', 'Ana Sayfa', 'Projeler', 'İletişim', '<main'] },
        eval: [
          {
            q: 'CMS’lerde "Hakkımızda" ve "İletişim" gibi tarih sırasına bağlı olmayan sabit içerikler hangi bölümde oluşturulmalıdır?',
            opts: ['Sayfalar (Pages)', 'Etiketler (Tags)', 'Yorumlar (Comments)', 'Eklentiler'],
            ans: 0,
            exp: 'Sabit ve zamansız kurumsal içerikler Yazılar yerine Sayfalar (Pages) bölümünde oluşturulur.'
          },
          {
            q: 'Bir web sitesinde iyi yapılandırılmış gezinme menüsünün (Navigation Menu) temel önemi nedir?',
            opts: ['Ziyaretçilerin aradıkları sayfa ve kategorilere hızlı ve sezgisel ulaşmasını sağlamak', 'Sunucu elektriğini azaltmak', 'Veri tabanını şifrelemek', 'Resim çözünürlüğünü büyütmek'],
            ans: 0,
            exp: 'Açık ve düzenli menü yapısı kullanıcı deneyimini (UX) iyileştirir ve ziyaretçinin sitede kalma süresini artırır.'
          }
        ]
      },
      {
        unit: 'ANİMASYON HAZIRLAMA',
        kazanim: 'Çalışma ekranını kendine uyarlar.',
        topics: [
          '3.1. YAZILIMI ÇALIŞTIRMA',
          '3.2. EKRAN İLE GÖRÜŞ ALANINDA HAREKET EDEBİLME'
        ],
        mode: 'cad',
        theory: 'Açık kaynaklı 3B modelleme ve animasyon yazılımı **Blender**’da çalışma ekranı tamamen özelleştirilebilir panellerden oluşur: **3D Viewport** (sahne), **Outliner** (sahne hiyerarşisi), **Properties** (özellikler) ve **Timeline** (zaman çizelgesi). Görüş alanında gezinmek için **Orbit** (orta tuşla döndürme), **Pan** (`Shift + orta tuş` kaydırma) ve **Zoom** (fare tekerleği) temel kamera kontrolleridir.',
        points: [
          'Üst sekmeler (**Layout, Modeling, Shading, Animation, Rendering**) yapılan işe göre ekran düzenini tek tıkla değiştirir.',
          'Numpad kısayolları: `1` (Ön), `3` (Sağ), `7` (Üst), `0` (Kamera görüşü), `5` (Perspektif/Ortografik geçiş).',
          'Panellerin köşesinden sürükleyerek yeni görünüm penceresi bölebilir veya panelleri birleştirebilirsin.'
        ],
        tip: 'Dizüstü bilgisayarda Numpad yoksa `Edit → Preferences → Input → Emulate Numpad` seçeneğini açarak üst rakam tuşlarını görünüm kısayolu yapabilirsin!',
        sim: {
          prompt: 'Blender çalışma alanı (3D Viewport) tanıtımı: `80 × 60 × 60 mm` başlangıç küpünün X, Y, Z boyutlarını değiştirip izometrik görünüm oranlarını incele.',
          w: 80,
          h: 60,
          d: 60,
          infill: 20
        },
        eval: [
          {
            q: 'Blender 3D Viewport ekranında kamerayı sahne etrafında döndürmek (Orbit) için varsayılan fare hareketi hangisidir?',
            opts: ['Farenin orta tuşuna (tekerleğe) basılı tutup sürüklemek', 'Sadece sol tuşa çift tıklamak', 'Sağ tuşa 3 kez basmak', 'Klavyeden Enter tuşuna basmak'],
            ans: 0,
            exp: 'Blender’da orta fare tuşunu sürüklemek sahneyi döndürür; `Shift + orta tuş` ise kaydırma (Pan) yapar.'
          },
          {
            q: 'Blender’da sahnedeki tüm nesnelerin (küp, kamera, ışık) hiyerarşik listesini gösteren panel hangisidir?',
            opts: ['Outliner', 'Timeline', 'Console', 'Text Editor'],
            ans: 0,
            exp: 'Outliner paneli sahnedeki tüm koleksiyonları, nesneleri ve bunların görünürlük durumlarını listeler.'
          }
        ]
      },
      {
        unit: 'ANİMASYON HAZIRLAMA',
        kazanim: 'Standart şekilleri çalışma düzlemine ekler.',
        topics: [
          '3.3. STANDART ŞEKİLLERİ ÇALIŞMA DÜZLEMİNE EKLEME VE EKLENEN ŞEKLİN PARAMETRİK ÖZELLİKLERİNİ DEĞİŞTİRME'
        ],
        mode: 'cad',
        theory: 'Blender’da tüm 3B modeller **primitif (standart) mesh şekillerinden** yola çıkılarak oluşturulur. **`Shift + A`** kısayolu veya `Add → Mesh` menüsüyle **Plane (Düzlem), Cube (Küp), Circle, UV Sphere (Küre), Cylinder (Silindir), Cone (Koni) ve Torus (Halka)** gibi standart nesneler sahnedeki **3D Cursor** konumuna eklenir.',
        points: [
          'Yeni eklenen her nesne, kırmızı-beyaz hedefli **3D Cursor**’ın bulunduğu koordinatta oluşur (`Shift + C` ile merkeze sıfırlanır).',
          'Mesh nesneleri **Vertex (Köşe)**, **Edge (Kenar)** ve **Face (Yüzey)** geometrik bileşenlerinden oluşur.',
          'Gereksiz nesneler seçilip `X` veya `Delete` tuşuyla sahneden silinir.'
        ],
        tip: 'Blender’da **`Shift + A`** en çok kullanacağın kısayoldur; sahneye yalnızca Mesh şekilleri değil ışık, kamera ve metin de bu menüden eklenir.',
        sim: {
          prompt: 'Standart primitif küp (`Shift + A → Mesh → Cube`): eşit kenarlı `60 × 60 × 60 mm` başlangıç geometrisini incele ve bir ekseni uzatarak prizmaya dönüştür.',
          w: 60,
          h: 60,
          d: 60,
          infill: 20
        },
        eval: [
          {
            q: 'Blender çalışma düzlemine yeni bir standart şekil (Cube, Cylinder, UV Sphere vb.) eklemek için kullanılan klavye kısayolu hangisidir?',
            opts: ['Shift + A', 'Ctrl + P', 'Alt + F4', 'Ctrl + Z'],
            ans: 0,
            exp: '`Shift + A` kısayolu Add menüsünü açarak sahneye yeni mesh, ışık veya kamera eklemeyi sağlar.'
          },
          {
            q: 'Bir 3B mesh nesnesini oluşturan üç temel geometrik yapı taşı aşağıdakilerden hangisidir?',
            opts: ['Vertex (Köşe), Edge (Kenar), Face (Yüzey)', 'Piksel, Satır, Sütun', 'Tag, Class, ID', 'Port, IP, Maske'],
            ans: 0,
            exp: 'Tüm 3B çokgen ağları (mesh) noktalar (Vertex), bu noktaları birleştiren kenarlar (Edge) ve kenarların kapattığı yüzeylerden (Face) oluşur.'
          }
        ]
      },
      {
        unit: 'ANİMASYON HAZIRLAMA',
        kazanim: 'Eklenen şeklin parametrik özelliklerini değiştirir.',
        topics: [
          '3.3. STANDART ŞEKİLLERİ ÇALIŞMA DÜZLEMİNE EKLEME VE EKLENEN ŞEKLİN PARAMETRİK ÖZELLİKLERİNİ DEĞİŞTİRME'
        ],
        mode: 'cad',
        theory: 'Blender’da yeni bir şekil eklendiğinde sol alt köşede açılan **Adjust Last Operation (`F9`)** panelinden şeklin **parametrik özellikleri** anında ayarlanabilir: silindirin kenar sayısı (**Vertices**), yarıçapı (**Radius**), derinliği (**Depth**) veya kürenin segment/halka sayısı (**Segments / Rings**). Ayrıca sağdaki **`N` (Transform)** panelinden kesin **Location, Rotation, Scale ve Dimensions** girilir; mühendislik düzeyinde ölçülü ve kısıtlamalı tasarım gerektiğinde **CAD Sketcher** gibi Blender eklentileriyle parametrik çizim yapılabilir.',
        points: [
          'Segment/vertex sayısını artırmak eğrisel yüzeyi daha pürüzsüz yapar ancak poligon sayısını ve render süresini büyütür.',
          '`Adjust Last Operation (F9)` paneli yalnızca şekil eklendikten hemen sonra, başka bir işlem yapılmadan önce etkindir.',
          '**`N` Transform Paneli & Ölçek Uygulama:** Ölçekleme sonrası `Ctrl + A → Apply Scale` uygulamak Bevel ve Modifier bozulmalarını önler.',
          '**Ölçülü Tasarım (`CAD Sketcher`):** Milimetrik kısıtlamalar ve teknik çizim hassasiyeti gerektiğinde Blender’a `CAD Sketcher` eklentisi kurulabilir.'
        ],
        tip: 'Parametrik laboratuvarda X, Y ve Z sürgülerini değiştirerek boyut değişiminin modelin hacmine (`cm³`) etkisini doğrudan gözlemle.',
        sim: {
          prompt: 'Parametrik ölçülendirme (`N` paneli): `110 × 70 × 50 mm` gövdede X, Y ve Z ölçülerinin hacim (`cm³`) üzerindeki etkisini sürgülerle test et.',
          w: 110,
          h: 70,
          d: 50,
          infill: 30
        },
        eval: [
          {
            q: 'Blender’da yeni eklenen bir silindirin kenar (Vertices) sayısını ve yarıçapını hemen düzenlemeye yarayan alt paneli açan kısayol hangisidir?',
            opts: ['F9 (Adjust Last Operation)', 'F1', 'Esc', 'Space'],
            ans: 0,
            exp: '`F9` kısayolu son eklenen şeklin parametrik oluşturma panelini (Vertices, Radius, Depth) yeniden ekrana getirir.'
          },
          {
            q: 'Bir UV Sphere nesnesinin segment ve halka (Rings) sayısını aşırı artırmanın olası olumsuz etkisi nedir?',
            opts: ['Poligon sayısı çok artarak sahneyi ağırlaştırır ve render süresini uzatır', 'Nesne görünmez olur', 'Küre küpe dönüşür', 'Kamera silinir'],
            ans: 0,
            exp: 'Gereğinden fazla poligon işlemci/GPU yükünü artırır; sahnede ihtiyaç duyulan en dengeli segment sayısı seçilmelidir.'
          }
        ]
      },
      {
        unit: 'ANİMASYON HAZIRLAMA',
        kazanim: 'Tasarım araçlarıyla nesneler üzerinde işlemler yapar.',
        topics: [
          '3.4. TASARIM ARAÇLARI'
        ],
        mode: 'cad',
        theory: 'Blender’da nesneler üzerinde temel dönüşüm (**Object Mode**) ve yüzey şekillendirme (**Edit Mode — `Tab`**) araçları kullanılır. Object Mode’da **`G` (Grab/Taşı)**, **`R` (Rotate/Döndür)** ve **`S` (Scale/Ölçekle)** tuşları `X/Y/Z` eksen kilidiyle birleşir. Edit Mode’da ise **`E` (Extrude — uzatma)**, **`I` (Inset — içe yüzey)** ve **`Ctrl+R` (Loop Cut — kesit ekleme)** ile küpten masa, bina veya karakter modellenir.',
        points: [
          'Eksen kilidi örneği: `G` ardından `Z` ve `2` yazmak nesneyi Z ekseninde tam `2` birim yukarı taşır.',
          '`Tab` tuşu **Object Mode** (nesnenin bütünü) ile **Edit Mode** (köşe/kenar/yüzey düzenleme) arasında hızlı geçiş yapar.',
          '`Extrude (E)` seçili yüzeyi dışa veya içe uzatarak yeni 3B geometri üretmenin en temel aracıdır.'
        ],
        tip: 'Blender’ın altın üçlüsü: **`G` = Taşı (Grab)**, **`R` = Döndür (Rotate)**, **`S` = Ölçekle (Scale)**; ardından `X`, `Y` veya `Z` tuşuyla tek eksene kilitle!',
        sim: {
          prompt: 'Object Mode (`G, R, S`) ve Edit Mode (`Extrude`) dönüşüm pratiği: `95 × 80 × 40 mm` bloğu eksenler boyunca ölçekleyerek form oranlarını test et.',
          w: 95,
          h: 80,
          d: 40,
          infill: 20
        },
        eval: [
          {
            q: 'Blender’da seçili nesneyi sırasıyla Taşıma, Döndürme ve Ölçekleme kısayolları hangi seçenekte doğru verilmiştir?',
            opts: ['G, R, S', 'C, V, X', 'A, B, C', 'M, N, P'],
            ans: 0,
            exp: '`G` (Grab/Taşı), `R` (Rotate/Döndür) ve `S` (Scale/Ölçekle) Blender’ın temel dönüşüm kısayollarıdır.'
          },
          {
            q: 'Edit Mode’da seçili bir yüzeyi dışarı doğru uzatarak yeni geometri oluşturmak (ör. masa ayağı çıkarmak) için hangi araç kullanılır?',
            opts: ['Extrude (E)', 'Delete (X)', 'Save (Ctrl+S)', 'Hide (H)'],
            ans: 0,
            exp: '`Extrude (E)` seçili köşe, kenar veya yüzeyden yeni bağlı geometri uzatır.'
          },
          {
            q: 'Blender’da bir nesneyi `Z` ekseni boyunca tam `2` birim yukarı taşımak için hangi tuş dizisi sırayla basılır?',
            opts: ['G → Z → 2 → Enter', 'R → X → 90 → Esc', 'Ctrl + Z → 2', 'Tab → X → Enter'],
            ans: 0,
            exp: '`G` (Grab/Taşı), ardından `Z` (eksen kilidi), sonra sayısal değer (`2`) ve `Enter` tuşuyla kesin koordinatlı taşıma yapılır.'
          }
        ]
      },
      {
        unit: 'ANİMASYON HAZIRLAMA',
        kazanim: 'Eklenen şekilleri modifiye araçlarını kullanarak geliştirir.',
        topics: [
          '3.5. MODİFİYE ARAÇLARI',
          '3.5.1. Array (Dizi) Değiştiricisi',
          '3.5.2. Bevel (Eğimli Yüzey) Değiştiricisi',
          '3.5.3. Subdivision Suface (Yüzeyleri Alt Bölümlere Ayırma) Değiştiricisi'
        ],
        mode: 'cad',
        theory: '**Değiştiriciler (Modifiers)**, nesnenin orijinal geometrisini kalıcı olarak bozmadan (**yıkıcı olmayan / non-destructive**) karmaşık şekillendirme yapmayı sağlayan güçlü araçlardır. **Array (Dizi)** nesneyi düzenli aralıklarla çoğaltır (merdiven, çit); **Bevel** keskin köşeleri pahlayarak gerçekçi ışık yansıması verir; **Subdivision Surface** ise yüzeyleri alt bölümlere ayırıp organik ve pürüzsüz formlar oluşturur.',
        points: [
          '**Array Modifier**: Tek bir basamak modelleyip `Count` ve `Offset` değerleriyle anında 20 basamaklı merdiven oluşturabilirsin.',
          '**Bevel Modifier**: Gerçek dünyada hiçbir kenar matematiksel olarak jilet keskinliğinde değildir; hafif Bevel modele gerçekçilik katar.',
          '**Subdivision Surface**: Düşük poligonlu (low-poly) bir kafesi yumuşatarak pürüzsüz eğrisel yüzeylere dönüştürür.'
        ],
        tip: 'Değiştiricilerin **sırası** sonucu etkiler! Önce `Bevel` sonra `Subdivision Surface` uygulamak farklı, tersi farklı sonuç verir; Apply demeden önce sıralamayı test et.',
        sim: {
          prompt: 'Modifier (Array / Bevel / Subdivision) destekli uzun form: `120 × 45 × 45 mm` bloğun boyut ve `%30` doluluk parametrelerini inceleyip baskı etkisini gör.',
          w: 120,
          h: 45,
          d: 45,
          infill: 30
        },
        eval: [
          {
            q: 'Tek bir merdiven basamağını veya çit direğini eşit aralıklarla otomatik çoğaltmak için hangi Blender değiştiricisi (Modifier) kullanılır?',
            opts: ['Array (Dizi)', 'Decimate', 'Solidify', 'Wireframe'],
            ans: 0,
            exp: '`Array` değiştiricisi bir nesnenin kopyalarını belirlenen sayı ve eksen kaydırmasına göre otomatik üretir.'
          },
          {
            q: 'Küp gibi keskin köşeli bir 3B modelin yüzeylerini alt bölümlere bölüp yumuşatarak pürüzsüz organik forma çeviren değiştirici hangisidir?',
            opts: ['Subdivision Surface', 'Boolean', 'Mirror', 'Array'],
            ans: 0,
            exp: '`Subdivision Surface` yüzleri alt parçalara ayırıp yuvarlatarak pürüzsüz ve organik yüzeyler elde eder.'
          },
          {
            q: 'Blender’da Modifier (Değiştirici) kullanmanın doğrudan Edit Mode’da köşeleri el ile değiştirmeye göre "yıkıcı olmayan (non-destructive)" avantajı nedir?',
            opts: ['Apply uygulanmadığı sürece orijinal temel geometri bozulmadan parametrelerin istenildiği zaman geri alınabilmesi veya değiştirilebilmesi', 'Modelin dosya boyutunu sıfırlaması', 'Sadece tek renkte render alması', 'Işık ihtiyacını ortadan kaldırması'],
            ans: 0,
            exp: 'Non-destructive (yıkıcı olmayan) yapı sayesinde `Bevel`, `Array` veya `Subdivision` değerleri orijinal kafesi kaybetmeden her an güncellenebilir.'
          }
        ]
      },
      {
        unit: 'ANİMASYON HAZIRLAMA',
        kazanim: 'Material Editörünü kullanarak tasarlanan nesnelere doku ekler.',
        topics: [
          '3.6. KAPLAMA (DOKULANDIRMA)'
        ],
        mode: 'cad',
        theory: 'Ham 3B modeller gri ve tekdüzedir; onlara ahşap, metal, cam veya kumaş görünümü kazandırmak için **Material Properties** ve **Shader Editor** kullanılır. Modern **PBR (Physically Based Rendering)** iş akışının temel düğümü **Principled BSDF**’tir: **Base Color** (renk/doku görseli), **Metallic** (metaliklik), **Roughness** (pürüzlülük/parlaklık) ve **Normal/Bump** (yüzey kabartısı) ile gerçekçi materyaller oluşturulur.',
        points: [
          '**Roughness = 0** ayna gibi parlak, **Roughness = 1** tamamen mat yüzey oluşturur.',
          '**UV Unwrapping**, 3B modelin yüzeyini 2B düzleme açarak ahşap veya etiket gibi görsel dokuların (`Image Texture`) kaymadan oturmasını sağlar.',
          'Materyal ve ışık önizlemesini görmek için 3D Viewport sağ üstünden **Material Preview** veya **Rendered** görünümüne geçilir.'
        ],
        tip: 'Sadece düz renk atamak yerine `Metallic` ve `Roughness` değerlerini gerçek malzemenin fiziksel özelliğine göre ayarlarsan (ör. plastikte Metallic=0, cilalı metalde Metallic=1) sahnen çok daha gerçekçi görünür.',
        sim: {
          prompt: 'PBR materyal ve UV kaplama test küpü: `80 × 80 × 80 mm` eşit yüzeyli küp üzerinde yüzey alanının dokulandırma oranına etkisini gözlemle.',
          w: 80,
          h: 80,
          d: 80,
          infill: 20
        },
        eval: [
          {
            q: 'Blender’da Principled BSDF materyal ayarlarında bir yüzeyin parlak (ayna gibi) veya mat olmasını kontrol eden parametre hangisidir?',
            opts: ['Roughness (Pürüzlülük)', 'Frame Rate', 'Array Count', 'Focal Length'],
            ans: 0,
            exp: '`Roughness` değeri 0’a yaklaştıkça yüzey parlak ve yansıtıcı, 1’e yaklaştıkça mat hâle gelir.'
          },
          {
            q: '2 boyutlu bir fotoğraf dokusunun (ör. tuğla veya ahşap deseni) 3B nesnenin yüzeylerine düzgün sarılabilmesi için yapılan işleme ne ad verilir?',
            opts: ['UV Açma (UV Unwrapping)', 'Dilimleme (Slicing)', 'Derleme (Compiling)', 'Alt Ağ Bölümleme'],
            ans: 0,
            exp: 'UV Unwrapping, 3B modelin yüzey koordinatlarını 2B doku düzlemine haritalayarak dokunun bozulmadan yerleşmesini sağlar.'
          },
          {
            q: 'Blender Principled BSDF düğümünde cilalı paslanmaz çelik (metal) bir yüzey elde etmek için `Metallic` ve `Roughness` değerleri nasıl ayarlanmalıdır?',
            opts: ['Metallic ≈ 1.0 ve düşük Roughness (ör. 0.1–0.2)', 'Metallic = 0 ve Roughness = 1.0', 'İkisi de negatif değerde', 'Yalnızca Base Color siyah yapılarak'],
            ans: 0,
            exp: 'Gerçekçi cilalı metal için `Metallic` değeri `1.0`’a yakın, parlak yansıma için ise `Roughness` düşük (`0.1–0.2`) seçilir.'
          }
        ]
      },
      {
        unit: 'ANİMASYON HAZIRLAMA',
        kazanim: 'Anahtar kareleri kullanarak animasyonlar geliştirir.',
        topics: [
          '3.7. 3D ANİMASYONUN TEMELLERİ'
        ],
        mode: 'cad',
        theory: '3B animasyon, bir nesnenin konum (**Location**), dönme (**Rotation**) veya ölçek (**Scale**) özelliklerinin zaman içinde değiştirilmesiyle oluşturulur. **Zaman Çizelgesi (Timeline)** üzerinde başlangıç ve bitiş karelerine **`I` tuşuyla Anahtar Kare (Keyframe)** eklenir; aradaki tüm ara kareleri yazılım otomatik olarak hesaplar (**İnterpolasyon / Ara Değerleme**).',
        points: [
          'Standart akıcı animasyon hızı genellikle **24 FPS** (sinema) veya **30/60 FPS** (video/oyun) olarak ayarlanır.',
          '**Graph Editor** üzerinden hareket eğrileri (Bezier, Linear, Bounce) düzenlenerek yumuşak hızlanma ve yavaşlama (**Ease In / Ease Out**) verilir.',
          '`Space` tuşu Timeline oynatmasını başlatır ve durdurur.'
        ],
        tip: 'Gerçekçi hareket için nesneler aniden başlayıp aniden durmamalıdır; Blender’ın varsayılan **Bezier** eğrisi doğal ivmelenme ve yavaşlama sağlar.',
        sim: {
          prompt: '3B animasyon nesnesi boyutlandırma: `70 × 70 × 40 mm` karakter/obje gövdesinin oranlarını ayarlayarak anahtar kare (`Location/Rotation/Scale`) dönüşüm mantığını pekiştir.',
          w: 70,
          h: 70,
          d: 40,
          infill: 20
        },
        eval: [
          {
            q: 'Blender’da zaman çizelgesinde (Timeline) bir nesnenin o karedeki konum, dönme veya ölçek bilgisini Anahtar Kare (Keyframe) olarak kaydetme kısayolu hangisidir?',
            opts: ['I (Insert Keyframe)', 'K', 'Q', 'Ctrl + W'],
            ans: 0,
            exp: '`I` kısayolu seçili karede Location, Rotation veya Scale için yeni bir anahtar kare (Keyframe) ekler.'
          },
          {
            q: '30 FPS hızında ayarlanmış 4 saniyelik bir 3B animasyon toplam kaç kareden (frame) oluşur?',
            opts: ['30 kare', '60 kare', '120 kare', '300 kare'],
            ans: 2,
            exp: 'Saniyede 30 kare × 4 saniye = 120 kare (frame) gerekir.'
          },
          {
            q: 'Animasyonda bir nesnenin başlangıçta yavaşça hızlanıp bitişte yumuşakça durmasını (`Ease In / Ease Out`) sağlayan eğri düzenleme aracı hangisidir?',
            opts: ['Graph Editor (Bezier eğrileri)', 'SQL Sorgu Editörü', 'Outliner', 'Uv Editör'],
            ans: 0,
            exp: 'Graph Editor üzerinden anahtar kareler arasındaki interpolasyon eğrileri (Bezier, Linear, Constant) hassas biçimde şekillendirilir.'
          }
        ]
      },
      {
        unit: 'ANİMASYON HAZIRLAMA',
        kazanim: 'Çalışılan projeye animasyonda kullanılmak üzere kamera ekler.',
        topics: [
          '3.8. SAHNEYE IŞIK VE KAMERA EKLEME'
        ],
        mode: 'cad',
        theory: 'Bir 3B sahnenin son çıktı (render) olarak nasıl görüneceğini belirleyen iki temel unsur **Kamera** ve **Işık**’tır. Sahneye `Shift + A → Camera` ile eklenen kamera, izleyicinin bakış açısını, odak uzaklığını (**Focal Length — mm**) ve alan derinliğini (**Depth of Field**) belirler. **Point, Sun, Spot ve Area** ışık kaynakları ise **üç noktalı aydınlatma** (Ana, Dolgu, Arka Işık) ile sahneye derinlik ve gölge katar.',
        points: [
          '`Numpad 0` tuşu aktif kameranın görüş çerçevesine geçer; `Ctrl + Alt + Numpad 0` kamerayı o anki bakış açına hizalar.',
          '**Area Light** yumuşak stüdyo gölgeleri, **Sun Light** güneş gibi paralel ışınlar, **Spot Light** sahne spotu üretir.',
          'Kamera da diğer nesneler gibi anahtar karelerle veya bir yol (`Follow Path`) boyunca hareket ettirilerek sinematik çekimler yapılır.'
        ],
        tip: 'Kamerayı kendi bakış açınla kolayca kadrajlamak için `N` panelinden `View → Camera to View` kutusunu işaretle, kadrajı ayarla ve işareti kaldır!',
        sim: {
          prompt: 'Kamera kadrajı ve üç noktalı aydınlatma sahne objesi: `100 × 65 × 55 mm` sahne modelini farklı eksen oranlarında inceleyip perspektif dengesini değerlendir.',
          w: 100,
          h: 65,
          d: 55,
          infill: 20
        },
        eval: [
          {
            q: 'Blender’da aktif kameranın gördüğü çerçeveye (Camera View) geçmek için kullanılan kısayol hangisidir?',
            opts: ['Numpad 0', 'Shift + D', 'Ctrl + G', 'Tab'],
            ans: 0,
            exp: '`Numpad 0` tuşu görünüm ekranını doğrudan aktif kameranın kadrajına geçirir.'
          },
          {
            q: '3B sahnelerde yumuşak ve doğal stüdyo aydınlatması oluşturmak için en sık kullanılan ışık kaynağı türü hangisidir?',
            opts: ['Area Light (Alan Işığı)', 'Sound Light', 'Mesh Modifier', 'Array Light'],
            ans: 0,
            exp: 'Area Light, fotoğraf stüdyolarındaki softbox gibi geniş bir yüzeyden yumuşak gölgeli ışık yayar.'
          }
        ]
      },
      {
        unit: 'ANİMASYON HAZIRLAMA',
        kazanim: 'Çalışmayı çıktı (render) olarak alır.',
        topics: [
          '3.8. RENDER (ÇIKTI) ALMA'
        ],
        mode: 'cad',
        theory: '**Render (Çıktı Alma)**, 3B sahnedeki tüm modellerin, materyallerin, ışıkların, gölgelerin ve kamera açısının hesaplanarak son 2B görsel (`.PNG`, `.JPG`) veya video (`.MP4`) dosyasına dönüştürülmesi sürecidir. **Output Properties** panelinden çözünürlük (ör. `1920×1080` Full HD), kare aralığı (`Start–End Frame`), çıktı klasörü ve dosya formatı ayarlanır; **`F12`** tek kare, **`Ctrl + F12`** ise tüm animasyonu render alır.',
        points: [
          'Örnekleme (**Samples**) ve gürültü giderme (**Denoising**) ayarları görüntü kalitesi ile render süresi arasındaki dengeyi belirler.',
          'Uzun animasyonları doğrudan `.MP4` yerine **PNG kare dizisi (Image Sequence)** olarak render almak elektrik kesintisinde kaldığın kareden devam etmeyi sağlar.',
          'Render başlamadan önce sahnede aktif bir kamera ve yeterli ışık bulunduğu kontrol edilmelidir.'
        ],
        tip: 'Final yüksek çözünürlüklü render almadan önce çözünürlük yüzdesini `%50` yapıp hızlı bir test renderı ile ışık ve kadraj hatalarını yakala!',
        sim: {
          prompt: 'Final çıktı (Render) hazırlık modeli: `120 × 70 × 50 mm` sahne ürününü `%20` dolulukta incele; 1920×1080 PNG Image Sequence çıktı akışını doğrula.',
          w: 120,
          h: 70,
          d: 50,
          infill: 20
        },
        eval: [
          {
            q: 'Blender’da tek bir sahne karesini hızlıca render (görsel çıktı) almak için kullanılan kısayol hangisidir?',
            opts: ['F12', 'F2', 'Ctrl + A', 'Alt + S'],
            ans: 0,
            exp: '`F12` aktif kameradan tek kare görsel render alır; `Ctrl + F12` ise tüm animasyon karelerini renderlar.'
          },
          {
            q: 'Uzun süren bir 3B animasyon renderında olası çökme veya elektrik kesintisine karşı en güvenli çıktı yöntemi hangisidir?',
            opts: ['Kareleri PNG görüntü dizisi (Image Sequence) olarak alıp ardından videoya birleştirmek', 'Sahneden ışıkları silmek', 'Çözünürlüğü 10x10 piksel yapmak', 'Kaydetmeden kapatmak'],
            ans: 0,
            exp: 'PNG kare dizisi sayesinde işlem yarıda kalsa bile önceki kareler kaybolmaz ve kaldığı kareden devam edilebilir.'
          },
          {
            q: 'Cycles ile render alınan bir sahnede görüntüdeki kumlanma/gürültüyü (noise) çok fazla Sample artırmadan hızla temizleyen yerleşik özellik hangisidir?',
            opts: ['Denoising (Gürültü Giderme)', 'Array Modifier', 'Snap Grid', 'Permalinks'],
            ans: 0,
            exp: 'OpenImageDenoise / OptiX Denoising yapay zekâ tabanlı gürültü giderme ile daha düşük Sample sayısında temiz ve hızlı render almayı sağlar.'
          }
        ]
      },
      {
        unit: 'ANİMASYON HAZIRLAMA',
        kazanim: 'Eklenti olarak kullanılan çıktı (render) araçlarını açıklar.',
        topics: [
          '3.8. RENDER (ÇIKTI) ALMA'
        ],
        mode: 'cad',
        theory: '3B yazılımlarda sahneyi görüntüye dönüştüren **render motorları (Render Engines)** dahili veya harici eklenti olarak kullanılır. Blender içinde gerçek zamanlı hızlı **EEVEE** ve fiziksel ışın izlemeli (**Path Tracing**) foto-gerçekçi **Cycles** yerleşik gelir. Sektörde ayrıca eklenti olarak entegre edilen **V-Ray, Arnold, OctaneRender, Redshift ve Corona** gibi profesyonel render motorları yaygın olarak kullanılır.',
        points: [
          '**EEVEE**: Oyun motoru benzeri gerçek zamanlı rasterizasyon ile saniyeler içinde hızlı çıktı üretir (stilize ve hızlı önizleme).',
          '**Cycles**: Işığın gerçek fiziksel sıçramalarını hesaplayarak cam, metal ve gölgelerde foto-gerçekçi sonuç verir (GPU destekli).',
          '**Harici Eklenti Motorlar (V-Ray, Arnold, Octane, Redshift)**: Mimari görselleştirme ve sinema VFX stüdyolarında özel materyal/ışık iş akışları sunar.'
        ],
        tip: 'Kısıtlı donanımda hızlı animasyon ödevi teslim ederken **EEVEE**, yüksek gerçekçilikli tek kare ürün görseli için GPU destekli **Cycles** seçmek en verimli stratejidir.',
        sim: {
          prompt: 'EEVEE vs Cycles karşılaştırma objesi: `90 × 60 × 60 mm` ürün modelini incele; gerçek zamanlı önizleme (EEVEE) ve fiziksel ışın izleme (Cycles) kullanım senaryolarını ayırt et.',
          w: 90,
          h: 60,
          d: 60,
          infill: 30
        },
        eval: [
          {
            q: 'Blender’da ışığın gerçek fiziksel yansıma ve kırılmalarını hesaplayarak foto-gerçekçi çıktı üreten ışın izleme (Ray/Path Tracing) motoru hangisidir?',
            opts: ['Cycles', 'Notepad', 'WinZip', 'Paint'],
            ans: 0,
            exp: 'Cycles, fiziksel tabanlı ışın izleme algoritmasıyla gerçekçi yansıma, kırılma ve global aydınlatma üretir.'
          },
          {
            q: 'Mimari görselleştirme ve sinema sektöründe 3B yazılımlara harici eklenti olarak kurulan profesyonel render motorlarına doğru örnek hangisidir?',
            opts: ['V-Ray, Arnold, OctaneRender', 'Excel, Word, PowerPoint', 'Apache, MySQL, PHP', 'HTML, CSS, SQL'],
            ans: 0,
            exp: 'V-Ray, Arnold, OctaneRender ve Redshift endüstride yaygın kullanılan harici render motoru eklentileridir.'
          },
          {
            q: 'Blender’ın yerleşik **EEVEE** motoru ile **Cycles** motoru arasındaki temel çalışma farkı nedir?',
            opts: ['EEVEE gerçek zamanlı rasterizasyon ile çok hızlı çıktı verir; Cycles fiziksel ışın izleme (Path Tracing) ile daha foto-gerçekçi gölge ve yansıma hesaplar', 'EEVEE yalnızca ses dosyası üretir', 'Cycles sadece 2B metin yazar', 'İkisi arasında hiçbir hız veya kalite farkı yoktur'],
            ans: 0,
            exp: 'EEVEE hız ve gerçek zamanlı önizleme/stilize işler için, Cycles ise fiziksel doğruluğu yüksek foto-gerçekçi görselleştirme için tercih edilir.'
          }
        ]
      }
    ]
  },
  // ==================== 4. SOSYAL MEDYA (19 KAZANIM) ====================
  {
    id: 'sosyal-medya',
    title: 'Sosyal Medya',
    grade: 'Seçmeli',
    hours: '2 Saat/Hafta',
    defaultMode: 'data',
    icon: '📊',
    color: '#e11d48',
    desc: 'E-ticaret modelleri, altyapı, güvenlik ve hukuki düzenlemeler; bilişim etiği, siber zorbalıktan korunma, dijital marka, içerik planlama, kriz iletişimi ve veri analizi/grafikler.',
    items: [
      {
        unit: 'E-TİCARET',
        kazanim: 'E-ticarete ilişkin temel kavramları açıklar.',
        topics: [
          '1. E-TİCARET',
          '1.1. E-TİCARETE İLİŞKİN TEMEL KAVRAMLAR',
          '1.1.1. Ticaret',
          '1.1.2. E-Ticaret',
          '1.1.3. E-Ticaretin Avantajları ve Dezavantajları'
        ],
        mode: 'data',
        theory: '**E-ticaret (Elektronik Ticaret)**, mal ve hizmetlerin internet ve dijital ağlar üzerinden tanıtılması, sipariş edilmesi, ödemesinin yapılması ve teslimat süreçlerinin yürütülmesidir. Geleneksel ticarete kıyasla **7/24 açık mağaza**, **coğrafi sınırları aşma**, **düşük fiziksel mağaza maliyeti** ve **ölçülebilir performans verisi** sunarken; ürüne fiziksel olarak dokunulamaması, lojistik/iade yönetimi ve siber güvenlik gereksinimi temel zorluklarıdır. E-ticaret kampanyalarında genellikle **%1–%3 Tıklama Oranı (CTR)** ve **%1–%3 genel ziyaretçi Dönüşüm Oranı** sağlıklı sektör ortalaması kabul edilir.',
        points: [
          '**Avantajlar:** 7/24 kesintisiz satış, küresel pazara erişim, kolay fiyat karşılaştırma ve anlık veri ölçümü.',
          '**Dezavantajlar:** Ürünü fiziken deneyememe, kargo/iade operasyon yükü ve siber dolandırıcılık/güven endişesi.',
          '**Dijital Analitik Hunisi:** Gösterim → Tıklama → Dönüşüm/Satış adımları e-ticaret başarısını somut sayılarla ölçer.',
          '**Sektör Benchmark’ı:** E-ticaret ve dijital reklamlarda **%1–%3 CTR** ve **%1–%3 Dönüşüm Oranı (CR)** sağlıklı başlangıç eşiği olarak değerlendirilir.'
        ],
        tip: 'Analitik laboratuvarında Gösterim (`5000`), Tıklama (`150`) ve Dönüşüm (`15`) değerlerini inceleyip sürgülerle **CTR** ve **Dönüşüm Oranı** değişimini gözlemle!',
        sim: {
          prompt: 'E-ticaret sağlıklı CTR/Dönüşüm benchmark analizi: `5000` gösterim, `150` tıklama (`%3.00` CTR) ve `15` dönüşüm değerlerini inceleyerek `%1–%3` sektör eşiğiyle karşılaştır.',
          imp: 5000,
          clk: 150,
          cnv: 15
        },
        eval: [
          {
            q: 'Aşağıdakilerden hangisi e-ticaretin geleneksel fiziki ticarete göre başlıca avantajlarından biridir?',
            opts: ['Yalnızca mesai saatlerinde hizmet vermesi', '7/24 kesintisiz erişim ve coğrafi sınırlar olmadan geniş kitlelere ulaşabilmesi', 'Ürüne fiziksel olarak dokunulabilmesi', 'Kargo ve lojistik gerektirmemesi'],
            ans: 1,
            exp: 'E-ticaret mağazaları günün her saati açıktır ve fiziksel konum kısıtı olmadan farklı şehir ve ülkelere satış yapabilir.'
          },
          {
            q: 'Bir e-ticaret sitesinde reklamı gören 5.000 kişiden 250’sinin reklama tıklaması hangi temel performans metriğini ifade eder?',
            opts: ['Tıklama Oranı (CTR = %5)', 'Stok Maliyeti', 'Sunucu Hızı', 'Kargo Süresi'],
            ans: 0,
            exp: 'CTR (Click-Through Rate), tıklama sayısının toplam gösterim sayısına oranıdır (250 / 5000 = %5).'
          },
          {
            q: 'E-ticaret sektöründe genel ziyaretçilerin satışa dönme oranı (Conversion Rate) ve dijital reklamlarda sağlıklı başlangıç CTR aralığı genellikle ne kabul edilir?',
            opts: ['%1 – %3 aralığı', '%60 – %80 aralığı', '%95 – %100 aralığı', '%0.001 altı'],
            ans: 0,
            exp: 'Çoğu e-ticaret kategorisinde `%1–%3` CTR ve `%1–%3` genel dönüşüm oranı sağlıklı endüstri kıyaslama (benchmark) aralığıdır.'
          }
        ]
      },
      {
        unit: 'E-TİCARET',
        kazanim: 'E-ticaret türlerini açıklar.',
        topics: [
          '1.2. E-TİCARET TÜRLERİ',
          '1.2.4. E-Ticaretin Çalışması'
        ],
        mode: 'case',
        theory: 'E-ticaret, alıcı ve satıcı tarafların niteliğine göre temel modellere ayrılır: **B2C** (İşletmeden Tüketiciye — perakende online mağazalar), **B2B** (İşletmeden İşletmeye — toptan tedarik portalları), **C2C** (Tüketiciden Tüketiciye — ikinci el ve ilan platformları), **C2B** (Tüketiciden İşletmeye — serbest çalışan/freelance hizmetleri) ve **B2G / C2G** (Devlet ile elektronik işlemler, e-Devlet/ihale).',
        points: [
          '**B2C (Business to Consumer)**: Bir mağazanın kendi sitesi veya pazaryeri üzerinden son kullanıcıya ürün satması.',
          '**B2B (Business to Business)**: Bir üretici veya toptancının başka şirketlere toplu ürün/hammadde satması.',
          '**C2C (Consumer to Consumer)**: Bireylerin aracı bir platform üzerinden kendi ikinci el veya el emeği ürünlerini diğer bireylere satması.'
        ],
        tip: 'Kısaltmaları kolayca çöz: **B = Business (İşletme)**, **C = Consumer (Tüketici)**, **G = Government (Devlet)**; soldaki satıcı, sağdaki alıcıdır!',
        sim: {
          scenario: 'Bir tekstil fabrikası, ürettiği kumaşları son tüketicilere tek tek satmak yerine yalnızca diğer giyim markalarına ve atölyelere minimum 100 top siparişle çevrimiçi portaldan satmak istiyor. Bu iş modeli hangi e-ticaret türüne girer ve nasıl kurgulanmalıdır?',
          options: [
            { text: 'C2C modelidir; ikinci el ilan sitesi gibi bireysel satıcılara açılmalıdır.', ok: false, exp: 'C2C bireyden bireye satıştır; burada satıcı da alıcı da ticari işletmedir.' },
            { text: 'B2B (İşletmeden İşletmeye) modelidir; vergi levhalı kurumsal üyelik, toptan kademeli fiyatlandırma ve toplu faturalama sunulmalıdır.', ok: true, exp: 'Doğru analiz! İşletmeden işletmeye toptan satış B2B modelidir ve kurumsal fiyat/cari hesap özellikleri gerektirir.' },
            { text: 'C2G modelidir; yalnızca kamu vergi ödemeleri için kullanılmalıdır.', ok: false, exp: 'C2G tüketiciden devlete (ör. vergi/harç ödeme) elektronik işlemleri kapsar.' }
          ]
        },
        eval: [
          {
            q: 'Bireysel kullanıcıların ellerindeki ikinci el telefon veya kitapları bir platform aracılığıyla diğer bireylere satması hangi e-ticaret türüdür?',
            opts: ['B2B', 'B2C', 'C2C', 'B2G'],
            ans: 2,
            exp: 'C2C (Consumer to Consumer), tüketiciden tüketiciye yapılan elektronik ticaret modelidir.'
          },
          {
            q: 'Bir elektronik mağazasının web sitesi üzerinden son kullanıcılara dizüstü bilgisayar satması hangi e-ticaret modeline örnektir?',
            opts: ['B2C (İşletmeden Tüketiciye)', 'C2B', 'G2G', 'C2C'],
            ans: 0,
            exp: 'İşletmenin doğrudan son tüketiciye yaptığı çevrimiçi perakende satış B2C modelidir.'
          },
          {
            q: 'Serbest çalışan (freelance) bir grafik tasarımcının kendi hazırladığı logo veya yazılım hizmetini kurumsal bir şirkete çevrimiçi satması hangi e-ticaret modelidir?',
            opts: ['C2B (Tüketiciden İşletmeye)', 'B2G', 'G2C', 'B2B'],
            ans: 0,
            exp: 'Bireyin (Consumer) ürettiği değer veya hizmeti bir işletmeye (Business) satması C2B (Consumer to Business) modelidir.'
          }
        ]
      },
      {
        unit: 'E-TİCARET',
        kazanim: 'E-ticarette pazarlama aşamalarını sıralar.',
        topics: [
          '1.3. E-TİCARETTE PAZARLAMA AŞAMALARI',
          '1.3.5. E-Ticaret İş Planlaması',
          '1.3.5.1. E-Ticaret İş Planı',
          '1.3.5.2. Neden İş Planı Yapılmalıdır?',
          '1.3.5.3. E-Ticaret İş Planının Farkları',
          '1.3.5.4. E-Ticaret İş Planı Nasıl Yapılır?',
          '1.3.6. E-Ticarette Pazarlama İçin Kullanılacak Araçlar',
          '1.3.7. Elektronik Pazarlama Yöntemleri'
        ],
        mode: 'data',
        theory: 'Başarılı bir e-ticaret girişimi sağlam bir **iş planı** (pazar araştırması, rakip analizi, hedef kitle, bütçe, lojistik) ve disiplinli **dijital pazarlama aşamaları** ile yürütülür: **Farkındalık → İlgi → Değerlendirme → Satın Alma (Dönüşüm) → Sadakat**. Bu aşamalarda **SEO** (arama motoru optimizasyonu), **SEM** (arama reklamları), sosyal medya reklamları, e-posta pazarlaması ve içerik pazarlaması birlikte kullanılır.',
        points: [
          '**SEO** organik (ücretsiz) arama sıralamasını uzun vadede yükseltirken, **SEM** ücretli reklamlarla anlık trafik çeker.',
          'E-ticaret iş planı, klasik mağaza planından farklı olarak dijital müşteri edinme maliyeti (**CAC**), kargo entegrasyonu ve siber güvenlik bütçesini içerir.',
          'Mevcut müşteriyi elde tutmak (e-posta, sadakat puanı) yeni müşteri kazanmaktan çok daha düşük maliyetlidir.'
        ],
        tip: 'Analitik laboratuvarında tıklama yüksek ama dönüşüm düşükse sorun reklamda değil; **ürün sayfası, fiyat veya ödeme adımındaki** sürtünmededir!',
        sim: {
          prompt: 'Pazarlama hunisi (Farkındalık → İlgi → Dönüşüm): `8000` gösterimden `240` tıklama (`%3.00` CTR) ve `30` satış performansını inceleyip dönüşümü artırma senaryosunu test et.',
          imp: 8000,
          clk: 240,
          cnv: 30
        },
        eval: [
          {
            q: 'Bir e-ticaret sitesinin arama motorlarında reklam ücreti ödemeden organik olarak üst sıralarda çıkmasını hedefleyen yöntem hangisidir?',
            opts: ['SEO (Arama Motoru Optimizasyonu)', 'DDoS', 'B2G', 'FTP'],
            ans: 0,
            exp: 'SEO, teknik site hızı, doğru anahtar kelime ve kaliteli içerikle organik arama görünürlüğünü artırır.'
          },
          {
            q: 'E-ticaret girişimine başlamadan önce iş planı hazırlamanın temel amacı nedir?',
            opts: ['Hedef kitle, maliyet, pazarlama stratejisi ve riskleri öngörerek sürdürülebilir yol haritası çizmek', 'Rakiplerin web sitesini kapatmak', 'Vergi yükümlülüğünü kaldırmak', 'Sadece logo rengini belirlemek'],
            ans: 0,
            exp: 'İş planı finansal sürdürülebilirlik, operasyonel hazırlık ve pazarlama hedeflerinin ölçülebilir olmasını sağlar.'
          }
        ]
      },
      {
        unit: 'E-TİCARET',
        kazanim: 'E-ticaret için gereken teknik alt yapı ve güvenlik unsurlarını açıklar.',
        topics: [
          '1.4. E-TİCARETTE ALTYAPI VE GÜVENLİK',
          '1.4.1. E-Ticaret Sitelerinde Altyapı',
          '1.4.1.1. E-Ticaret Altyapı Bileşenleri',
          '1.4.1.2. E-Ticaret Altyapı Seçimi',
          '1.4.1.3. E-Ticaret Hazır Yazılım Paketleri',
          '1.4.2. E-Ticarette Güvenlik',
          '1.4.2.1. E-Ticarette Karşılaşılan Güvenlik Tehditleri',
          '1.4.2.2. Güvenlik Tehditlerine Karşı Alınacak Önlemler'
        ],
        mode: 'case',
        theory: 'E-ticaret sitesinin teknik altyapısı; **alan adı (domain)**, yüksek erişilebilirlikli **barındırma (hosting/bulut)**, **e-ticaret yazılımı** (açık kaynak WooCommerce/OpenCart, SaaS hazır paketler veya özel yazılım), **sanal POS** ve kargo/ERP entegrasyonlarından oluşur. Güvenlik tarafında ise **SSL/TLS (HTTPS)** sertifikası, **3D Secure**, **PCI-DSS** uyumu, güvenlik duvarı (WAF) ve DDoS/oltalama (phishing) koruması vazgeçilmezdir.',
        points: [
          '**SSL/TLS (HTTPS)**: Müşteri ile sunucu arasındaki kart ve adres bilgilerini şifreler; tarayıcıda kilit simgesi gösterir.',
          '**Hazır e-ticaret paketleri** hızlı kurulum ve teknik destek sunarken, **açık kaynak/özel yazılım** daha yüksek özelleştirme esnekliği sağlar.',
          'Başlıca güvenlik tehditleri: kimlik avı (phishing), SQL enjeksiyonu, kart bilgisi hırsızlığı ve DDoS hizmet kesintisi.'
        ],
        tip: 'Kredi kartı numaralarını kesinlikle kendi veritabanında saklama; ödemeyi lisanslı **ödeme kuruluşlarının (Sanal POS / PCI-DSS)** güvenli ekranları üzerinden al.',
        sim: {
          scenario: 'Yeni açılacak bir spor malzemeleri e-ticaret mağazasının teknik altyapısını planlıyorsun. Bütçe sınırlı, müşteri ödeme güvenliği en yüksek öncelikte ve site yoğun kampanya günlerinde çökmemeli. Hangi altyapı ve güvenlik yaklaşımını seçersin?',
          options: [
            { text: 'SSL sertifikasını masraftan kaçmak için almam, kart numaralarını düz metin olarak kendi MySQL tabloma kaydederim.', ok: false, exp: 'Şifresiz HTTP ve kart verisi saklamak hem yasa dışı (PCI-DSS ihlali) hem de ağır veri sızıntısı sebebidir.' },
            { text: 'SSL/TLS (HTTPS) zorunlu, ölçeklenebilir bulut barındırmalı, 3D Secure destekli lisanslı sanal POS entegrasyonlu ve düzenli yedeklenen bir altyapı kurarım.', ok: true, exp: 'Doğru karar! HTTPS, 3D Secure/PCI-DSS uyumlu ödeme entegrasyonu ve ölçeklenebilir sunucu e-ticaret güvenliğinin temelidir.' },
            { text: 'Yalnızca ana sayfaya güvenlik rozeti görseli koyar, arka planda teknik güvenlik önlemi almam.', ok: false, exp: 'Sahte rozet görseli hiçbir teknik koruma sağlamaz ve müşteri güvenini ağır biçimde zedeler.' }
          ]
        },
        eval: [
          {
            q: 'Bir e-ticaret sitesinde tarayıcı ile sunucu arasındaki kişisel veri ve ödeme trafiğini şifreleyerek gizliliği sağlayan temel güvenlik protokolü hangisidir?',
            opts: ['SSL / TLS (HTTPS)', 'FTP', 'Telnet', 'POP3'],
            ans: 0,
            exp: 'SSL/TLS sertifikası iletişimi HTTPS üzerinden şifreleyerek verilerin yolda dinlenmesini ve değiştirilmesini önler.'
          },
          {
            q: 'Çevrimiçi kredi kartı ödemelerinde kart sahibinin cep telefonuna gelen tek kullanımlık doğrulama koduyla yetkisiz kullanımı önleyen güvenlik sistemi hangisidir?',
            opts: ['3D Secure', 'RSS', 'SEO', 'CSS'],
            ans: 0,
            exp: '3D Secure, banka doğrulaması ve tek kullanımlık SMS/uygulama onayıyla çalıntı kart kullanımını engeller.'
          },
          {
            q: 'Kredi kartı verilerini işleyen ödeme kuruluşları ve e-ticaret altyapılarının uyması gereken uluslararası kart veri güvenliği standardı hangisidir?',
            opts: ['PCI-DSS', 'HTML5', 'RGB', 'USB-C'],
            ans: 0,
            exp: 'PCI-DSS (Payment Card Industry Data Security Standard), kart verilerinin güvenli işlenmesi ve saklanmasını düzenleyen küresel güvenlik standardıdır.'
          }
        ]
      },
      {
        unit: 'E-TİCARET',
        kazanim: 'E-ticaret ile ilgili hukuki düzenlemeleri takip eder.',
        topics: [
          '1.4.2.3. Site İçi Güvenliği Sağlama',
          '1.4.3. E-Ticarette Kullanılan Ödeme Yöntemleri',
          '1.5. E-TİCARETTE HUKUKİ DÜZENLEMELER'
        ],
        mode: 'case',
        theory: 'Türkiye’de e-ticaret faaliyetleri **6563 sayılı Elektronik Ticaretin Düzenlenmesi Hakkında Kanun (ETK)**, **6502 sayılı Tüketicinin Korunması Hakkında Kanun (TKHK)** ve **6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK)** çerçevesinde yürütülür. 6563 sayılı Kanun kendi sitesinden satış yapan **Hizmet Sağlayıcı** ile pazaryeri işleten **Aracı Hizmet Sağlayıcı** rollerini ayırır; kendi web sitesi veya mobil uygulamasından satış yapanlar e-Devlet üzerinden **ETBİS** kaydı yaptırmak zorundadır (**yalnızca Trendyol/Hepsiburada gibi pazaryerlerinde satış yapan satıcılar bireysel ETBİS kaydından muaftır**). Ayrıca ticari SMS/e-posta için **İYS** onayı, **KVKK** kapsamında **Veri Sorumlusu Aydınlatma Metni** + **Analitik/Meta Pixel için Çerez Tercih Banner’ı (Açık Rıza)** ve 6502 sayılı Kanun gereği **14 günlük cayma hakkı** zorunludur.',
        points: [
          '**6563 sayılı ETK & ETBİS İstisnası:** Kendi web sitesi/uygulamasında satış yapan hizmet sağlayıcılar e-Devlet üzerinden ETBİS’e kayıt olur; **sadece pazaryerleri (aracı hizmet sağlayıcılar) üzerinden satış yapanlar bireysel ETBİS kaydından muaftır**.',
          '**İYS (İleti Yönetim Sistemi):** Ticari elektronik ileti (kampanya SMS/e-posta/arama) göndermeden önce alıcı onayı alınmalı ve kolay ret hakkı sunulmalıdır.',
          '**6698 sayılı KVKK & Çerez Onayı:** Veri Sorumlusu kimliğiyle Aydınlatma Metni yayımlanmalı; zorunlu olmayan Google Analytics / Meta Pixel çerezleri için Çerez Tercih Banner’ı üzerinden **açık rıza** alınmalıdır.',
          '**6502 sayılı TKHK (Mesafeli Sözleşmeler):** Ön Bilgilendirme Formu, Mesafeli Satış Sözleşmesi ve istisna ürünler hariç teslimattan itibaren **14 günlük cayma hakkı** güvence altındadır.'
        ],
        tip: 'E-ticaret sitelerinin alt bilgisinde (footer) **ETBİS doğrulama karekodu**, Mesafeli Satış Sözleşmesi, İptal/İade Koşulları ve KVKK Aydınlatma Metni her zaman erişilebilir olmalıdır.',
        sim: {
          scenario: 'Bir e-ticaret mağazasından kulaklık alan müşteri, ürünü teslim aldıktan 5 gün sonra cayma hakkını kullanıp iade etmek istiyor. Ayrıca sitenin kendisine izinsiz kampanya SMS’leri attığından şikâyetçi. Hukuki düzenlemelere uygun doğru tutum nedir?',
          options: [
            { text: '"İnternetten alınan ürünlerde iade yoktur" diyerek talebi reddeder, kampanya SMS’lerini göndermeye devam ederim.', ok: false, exp: '6502 sayılı Kanun’daki 14 günlük cayma hakkını ve İYS izin zorunluluğunu ihlal eder; idari para cezasına yol açar.' },
            { text: '14 günlük yasal cayma hakkı kapsamında iade sürecini başlatır, İYS üzerinden kullanıcının ticari ileti onayını kontrol edip izinsiz SMS gönderimini derhâl durdururum.', ok: true, exp: 'Doğru ve yasalara tam uyumlu yaklaşım! Tüketici haklarına ve KVKK/İYS kurallarına uymak marka güvenilirliğini korur.' },
            { text: 'Müşterinin hesabını silip iletişim kanallarından engellerim.', ok: false, exp: 'Tüketici şikâyetini engellemek hem etik dışıdır hem de Tüketici Hakem Heyeti ve KVKK yaptırımlarını ağırlaştırır.' }
          ]
        },
        eval: [
          {
            q: 'Türkiye’de e-ticaret sitelerinin Ticaret Bakanlığı tarafından kayıt altına alınmasını ve tüketicilerin sitenin güvenilirliğini sorgulamasını sağlayan sistem hangisidir?',
            opts: ['ETBİS (Elektronik Ticaret Bilgi Sistemi)', 'BIOS', 'DHCP', 'HTML'],
            ans: 0,
            exp: 'ETBİS, e-ticaret işletmelerinin resmi kaydının tutulduğu ve karekod ile doğrulanabildiği Ticaret Bakanlığı sistemidir.'
          },
          {
            q: '6502 sayılı Tüketicinin Korunması Hakkında Kanun’a göre mesafeli satışlarda tüketicinin genel cayma hakkı süresi teslimattan itibaren kaç gündür?',
            opts: ['3 gün', '7 gün', '14 gün', '90 gün'],
            ans: 2,
            exp: 'Mesafeli Sözleşmeler Yönetmeliği uyarınca tüketici, yasal istisnalar dışında 14 gün içinde cayma hakkına sahiptir.'
          },
          {
            q: '6563 sayılı Kanun ve ETBİS mevzuatı kapsamında kendi e-ticaret sitesi olmayıp **yalnızca** Trendyol/Hepsiburada gibi pazaryerleri (aracı hizmet sağlayıcılar) üzerinden satış yapan bir işletmenin ETBİS yükümlülüğü nedir?',
            opts: ['Bireysel ETBİS kaydından muaftır; kayıt yükümlülüğü kendi sitesi/uygulamasından satış yapan hizmet sağlayıcılar ve pazaryerleri içindir', 'Her ürün için ayrı ETBİS kaydı açmalıdır', '6502 sayılı tüketici kanunundan da muaftır', 'KVKK kurallarına uymak zorunda değildir'],
            ans: 0,
            exp: 'Yalnızca aracı hizmet sağlayıcılar (pazaryerleri) üzerinden satış yapan satıcılar bireysel ETBİS kaydından muaftır; ancak 6502 sayılı tüketici hakları ve 6698 sayılı KVKK yükümlülükleri her zaman devam eder.'
          }
        ]
      },
      {
        unit: 'SOSYAL MEDYA',
        kazanim: 'Sosyal medyayı kullanırken temel hak ve özgürlükler kapsamında etik kurallara uygun paylaşım yapar.',
        topics: [
          '2. SOSYAL MEDYA',
          '2.1. ETİK VE BİLİŞİM ETİĞİ',
          '2.1.1. Bilişim Temel Hak ve Özgürlükleri',
          '2.1.2. Sosyal Medya Etiği',
          '2.1.3. İnternet Etiği'
        ],
        mode: 'case',
        theory: 'Sosyal medyada ifade özgürlüğü temel bir haktır; ancak bu özgürlük başkalarının **kişilik hakları**, **özel hayatın gizliliği**, **telif hakları** ve **toplumsal saygı** sınırları içinde kullanılır. **Sosyal medya etiği**; doğrulanmamış haberleri (dezenformasyon) yaymamayı, kaynak ve telif hakkına saygı göstermeyi, nefret söyleminden kaçınmayı ve başkalarının fotoğraf/bilgilerini izinsiz paylaşmamayı gerektirir.',
        points: [
          '**Özel Hayatın Gizliliği**: Başkalarının fotoğrafını, konumunu veya özel yazışmalarını açık izni olmadan paylaşmak etik dışıdır ve suçtur.',
          '**Doğrulama Sorumluluğu**: Şüpheli veya sansasyonel bir haberi paylaşmadan önce güvenilir kaynaklardan teyit etmek dezenformasyonu önler.',
          '**Telif ve Kaynak Gösterme**: Başkasına ait görsel, müzik veya metni izinsiz kullanmak yerine kaynak belirtilmeli veya Creative Commons/lisanslı içerik seçilmelidir.'
        ],
        tip: 'Paylaş düğmesine basmadan önce 3 soruyu sor: **Doğru mu? Başkasına zarar verir mi? Telif/gizlilik hakkını ihlal ediyor mu?**',
        sim: {
          scenario: 'Sosyal medya akışında okulunla ilgili doğrulanmamış ve bir kişiyi hedef gösteren dikkat çekici bir iddia ile bir sınıf arkadaşının izinsiz çekilmiş fotoğrafını gördün. Etik ilkelere göre nasıl davranırsın?',
          options: [
            { text: 'Daha fazla beğeni almak için hemen kendi hesabımda paylaşır ve arkadaşımı etiketlerim.', ok: false, exp: 'Doğrulanmamış bilgiyi yaymak dezenformasyona, izinsiz fotoğraf paylaşmak ise özel hayatın gizliliğinin ihlaline yol açar.' },
            { text: 'Doğrulanmamış içeriği paylaşmam, izinsiz fotoğrafın kaldırılması için platforma bildirir ve yalnızca teyit edilmiş, hak ihlali içermeyen içerikler paylaşırım.', ok: true, exp: 'Doğru etik davranış! Hem özel hayatın gizliliğini korur hem de dezenformasyonun yayılmasını engellersin.' },
            { text: 'Fotoğrafın üzerine kırpma yapıp anonim yorum yazarım.', ok: false, exp: 'Kırpma veya anonim yorum hak ihlalini ve etik sorumluluğu ortadan kaldırmaz.' }
          ]
        },
        eval: [
          {
            q: 'Aşağıdaki davranışlardan hangisi sosyal medya etiğine ve bilişim temel haklarına UYGUNDUR?',
            opts: ['Başkasına ait bir fotoğrafı izinsiz ve kaynak göstermeden ticari amaçla kullanmak', 'Bilgiyi paylaşmadan önce güvenilir kaynaklardan doğrulamak ve telif haklarına saygı göstermek', 'Özel mesajlaşmaları ekran görüntüsü alıp herkese açık yayımlamak', 'Farklı görüşteki kişilere hakaret etmek'],
            ans: 1,
            exp: 'Bilgi doğrulama, telif hakkına saygı ve kişilik haklarını gözetme sosyal medya etiğinin temel ilkeleridir.'
          },
          {
            q: 'Yanlış veya çarpıtılmış bilginin kasıtlı olarak sosyal medyada yayılmasına ne ad verilir?',
            opts: ['Dezenformasyon', 'Şifreleme', 'Yedekleme', 'Optimizasyon'],
            ans: 0,
            exp: 'Dezenformasyon, toplumu veya bireyleri yanıltmak amacıyla kasıtlı olarak üretilip yayılan yanlış bilgidir.'
          },
          {
            q: 'Başka bir üreticinin çektiği fotoğrafı kendi blog veya sosyal medya gönderinde etik ve hukuka uygun kullanmak için ne yapılmalıdır?',
            opts: ['Üzerindeki filigranı kırpıp sahiplenmek', 'Eser sahibinden yazılı izin almak veya Creative Commons / açık lisans şartlarına uyarak kaynak belirtmek', 'Fotoğrafın rengini biraz değiştirip paylaşmak', 'Sadece gece saatinde yayınlamak'],
            ans: 1,
            exp: 'Telif haklarına saygı gereği izinsiz kullanım yerine lisanslı/Creative Commons içerik seçilmeli ve lisans şartına uygun atıf (kaynak) verilmelidir.'
          }
        ]
      },
      {
        unit: 'SOSYAL MEDYA',
        kazanim: 'Kimlik gizlemeden hukuki kuralların sorumluluklarını göze alarak sosyal medya kullanır.',
        topics: [
          '2.2. BİLGİ GÜVENLİĞİ VE HUKUKİ KURALLAR',
          '2.2.1. Bilgi ve Bilgi Güvenliği'
        ],
        mode: 'case',
        theory: 'İnternet ve sosyal medya hukuksuz bir alan değildir; gerçek dünyada suç sayılan **hakaret, tehdit, iftira, kişisel verileri hukuka aykırı yayma ve telif ihlali** dijital ortamda da **TCK** ve **5651 sayılı İnternet Kanunu** kapsamında aynı hukuki ve cezai yaptırımlara tabidir. Sahte/anonim hesap açmak hukuki sorumluluğu ortadan kaldırmaz; IP, zaman damgası ve dijital izler (**dijital ayak izi**) adli bilişim süreçleriyle tespit edilebilir.',
        points: [
          '**Dijital Ayak İzi**: Sosyal medyada yapılan her paylaşım, beğeni ve yorum kalıcı iz bırakır; eğitim ve kariyer süreçlerini etkileyebilir.',
          '**Kimlik Gizleme Yanılgısı**: Sahte hesapla işlenen bilişim suçlarında yasal makamlar teknik kayıtlarla gerçek faili belirleyebilir.',
          '**Bilgi Güvenliği (CIA)**: Güçlü parola, iki aşamalı doğrulama (2FA) ve gizlilik ayarlarıyla hesabın başkasının eline geçmesi önlenmelidir.'
        ],
        tip: 'Kendi adınla gerçek hayatta birinin yüzüne söyleyemeyeceğin hiçbir sözü sosyal medyada yazma; her paylaşımın hukuki sorumluluğu sana aittir.',
        sim: {
          scenario: 'Bir arkadaşın, "Sahte isimle yeni bir hesap açıp sevmediğimiz birine ağır hakaretler yazalım, kim olduğumuz nasıl olsa bulunmaz" diyor. Bilgi güvenliği ve hukuki sorumluluk açısından doğru tepki hangisidir?',
          options: [
            { text: 'Sahte hesap olduğu için yasal sorun çıkmaz, katılırım.', ok: false, exp: 'Sahte hesap hukuki sorumluluğu kaldırmaz; hakaret ve kişilik haklarına saldırı TCK kapsamında suçtur ve dijital izlerle tespit edilir.' },
            { text: 'Bunun hem etik dışı hem de TCK kapsamında suç olduğunu, sahte hesapların adli bilişim kayıtlarıyla tespit edilebildiğini anlatıp kesinlikle reddederim.', ok: true, exp: 'Doğru duruş! Dijital ortamda gerçek kimlik bilinci ve hukuki sorumluluk tüm kullanıcılar için geçerlidir.' },
            { text: 'Ben yazmam ama onun paylaşımını kendi hesabımdan yeniden paylaşırım (retweet/repost).', ok: false, exp: 'Hakaret veya iftira içeren bir içeriği yaymak da hukuki sorumluluk doğurabilir.' }
          ]
        },
        eval: [
          {
            q: 'Kullanıcının internet ve sosyal medyada yaptığı paylaşımlar, yorumlar ve aramalar sonucu geride bıraktığı kalıcı kayıtlara ne ad verilir?',
            opts: ['Dijital Ayak İzi', 'Donanım Sürücüsü', 'Alt Ağ Maskesi', 'Ön Bellek'],
            ans: 0,
            exp: 'Dijital ayak izi, çevrimiçi etkinliklerimizle oluşturduğumuz ve çoğu zaman kalıcı olan veri izleridir.'
          },
          {
            q: 'Sosyal medyada sahte (anonim) bir hesap üzerinden hakaret veya tehdit suçu işlenmesi hakkında hangisi doğrudur?',
            opts: ['Sahte hesap olduğu için hiçbir yasal yaptırımı yoktur', 'Gerçek dünyadaki gibi hukuki ve cezai sorumluluk doğurur; adli bilişim süreçleriyle tespit edilebilir', 'Yalnızca hesap kapatılır, dava açılamaz', 'Sadece hafta içi suç sayılır'],
            ans: 1,
            exp: 'Sosyal medya paylaşımları TCK ve 5651 sayılı Kanun kapsamındadır; sahte hesap kullanmak suçu veya sorumluluğu ortadan kaldırmaz.'
          }
        ]
      },
      {
        unit: 'SOSYAL MEDYA',
        kazanim: 'Sosyal medya kullanırken siber şiddete karşı kendini korur.',
        topics: [
          '2.3. SIBER ZORBALIK',
          '2.3.1. Güvenlik Yazılımları',
          '2.3.2. Siber Zorbalıktan Korunma Yöntemleri'
        ],
        mode: 'case',
        theory: '**Siber zorbalık (siber şiddet)**; dijital platformlar üzerinden bir kişiye yönelik kasıtlı ve tekrarlı biçimde hakaret, tehdit, dışlama, alay etme, özel bilgilerini ifşa etme (**doxxing**) veya sahte hesapla taciz eylemleridir. Kendini korumak için **karşılık vermemek (beslememek)**, **kanıtları ekran görüntüsü/URL ile saklamak**, **faili engellemek ve platforma şikâyet etmek**, **güvenilen bir yetişkine/rehberliğe veya yetkili makamlara (Emniyet Siber Suçlar / BTK)** başvurmak gerekir.',
        points: [
          '**Korunma Adımları**: Sakin kal → Tartışmaya girme → Tarihli ekran görüntüsü (delil) al → Engelle & Şikâyet Et → Destek al.',
          '**Güvenlik Yazılımları ve Ayarlar**: Güncel antivirüs, güçlü benzersiz parolalar, 2FA ve gizli profil/yorum filtreleri saldırı riskini azaltır.',
          'Konum, okul bilgisi, telefon numarası ve aile fotoğraflarını herkese açık paylaşmamak siber zorbalık ve şantaj riskini en aza indirir.'
        ],
        tip: 'Siber zorbalık mağdurunun suçu değildir; asla sessiz kalma, delilleri silmeden sakla ve mutlaka ailen, öğretmenin veya resmi kanallardan destek iste.',
        sim: {
          scenario: 'Bir sosyal medya platformunda tanımadığın bir hesap fotoğraflarına sürekli aşağılayıcı yorumlar yapıyor ve özel mesajdan tehdit içerikli sözler gönderiyor. Kendini korumak için en doğru eylem planı hangisidir?',
          options: [
            { text: 'Aynı şekilde ağır hakaretlerle karşılık verir ve tartışmayı uzatırım.', ok: false, exp: 'Karşılık vermek zorbalığı körükler ve seni de hukuki açıdan haksız duruma düşürebilir.' },
            { text: 'Karşılık vermeden mesajların ve profil bağlantısının ekran görüntüsünü delil olarak kaydeder, hesabı engelleyip platforma şikâyet eder, ailem/öğretmenimle paylaşıp gerekirse adli makamlara başvururum.', ok: true, exp: 'Kusursuz hareket planı! Delil saklama + engelleme/bildirme + yetişkin/resmi destek siber zorbalığa karşı en etkili korunma yöntemidir.' },
            { text: 'Tüm mesajları kanıt bırakmadan silip kimseye söylemeden beklerim.', ok: false, exp: 'Kanıtları silmek olası bir yasal başvuruyu zorlaştırır ve zorbanın tacizi sürdürmesine zemin hazırlar.' }
          ]
        },
        eval: [
          {
            q: 'Siber zorbalığa maruz kalan bir kullanıcının ilk olarak yapması gereken doğru adımlar hangi seçenekte birlikte verilmiştir?',
            opts: ['Karşılık vermemek, ekran görüntüsüyle delil saklamak, hesabı engelleyip bildirmek ve güvendiği bir yetişkinden destek almak', 'Zorbaya kişisel telefon numarasını vermek', 'Aynı üslupla hakaret etmek', 'Tüm kanıtları hemen silip gizlemek'],
            ans: 0,
            exp: 'Sakin kalıp delil toplamak, engellemek, şikâyet etmek ve destek istemek siber zorbalıkla mücadelenin temel adımlarıdır.'
          },
          {
            q: 'Sosyal medya hesaplarının ele geçirilmesini ve kötü niyetli yazılımların bulaşmasını önlemek için aşağıdakilerden hangisi en etkili teknik önlemdir?',
            opts: ['İki faktörlü doğrulama (2FA), güçlü parola ve güncel güvenlik yazılımı kullanmak', 'Tüm platformlarda aynı 6 haneli şifreyi kullanmak', 'Gelen her kısaltılmış linke tıklamak', 'Hesap şifresini biyografiye yazmak'],
            ans: 0,
            exp: '2FA (iki aşamalı doğrulama) ve güncel güvenlik yazılımları hesap güvenliğini büyük ölçüde artırır.'
          },
          {
            q: 'Bir kişinin rızası olmadan ev adresi, telefon numarası veya okul bilgisi gibi özel kişisel verilerinin intikam/taciz amacıyla internette ifşa edilmesine ne ad verilir?',
            opts: ['Doxxing (Kişisel Bilgi İfşası)', 'SEO Optimizasyonu', 'A/B Testi', 'Veri Minimizasyonu'],
            ans: 0,
            exp: 'Doxxing, kişisel bilgilerin izinsiz yayılarak mağdurun hedef gösterilmesidir; hem ağır siber zorbalık hem de TCK ve KVKK kapsamında suçtur.'
          }
        ]
      },
      {
        unit: 'SOSYAL MEDYA',
        kazanim: 'Dijital marka yönetimini ve dijital dönüşüm gerekliliğini açıklar.',
        topics: [
          '2.4. DİJİTAL MARKA YÖNETİMİ VE DİJİTAL DÖNÜŞÜM'
        ],
        mode: 'case',
        theory: '**Dijital marka yönetimi**, bir işletmenin veya bireyin web sitesi, sosyal medya, arama motorları ve mobil uygulamalardaki **görsel kimliğini, iletişim dilini, müşteri deneyimini ve çevrimiçi itibarını** tutarlı biçimde inşa edip yönetmesidir. **Dijital dönüşüm** ise kurumların değişen tüketici alışkanlıklarına uyum sağlayarak tüm iş ve iletişim süreçlerini veri odaklı dijital teknolojilerle yenilemesini zorunlu kılar.',
        points: [
          '**Marka Tutarlılığı**: Logo, renk paleti, yazı tipi ve iletişim tonu tüm dijital kanallarda (Instagram, web, e-posta) uyumlu olmalıdır.',
          '**İtibar Yönetimi**: Müşteri yorumlarına hızlı, nazik ve çözüm odaklı yanıt vermek marka sadakatini güçlendirir.',
          '**Dijital Dönüşüm**: Yalnızca sosyal medya hesabı açmak değil; CRM, veri analitiği, otomasyon ve çok kanallı (omnichannel) deneyim sunmaktır.'
        ],
        tip: 'Güçlü bir dijital marka "biz en iyisiyiz" demekle değil, **tutarlı tasarım, değerli içerik ve güven veren müşteri iletişimi** ile oluşur.',
        sim: {
          scenario: 'Yıllardır yalnızca fiziksel dükkânla çalışan köklü bir kırtasiye markası genç müşterilere ulaşamadığını fark ediyor. Dijital dönüşüm ve dijital marka yönetimi için hangi strateji en doğrudur?',
          options: [
            { text: 'Sadece bir sosyal medya hesabı açıp ayda bir kez ürün fotoğrafı atarak beklerim.', ok: false, exp: 'Düzensiz ve stratejisiz paylaşımlar dijital dönüşüm veya etkili marka yönetimi sağlamaz.' },
            { text: 'Tutarlı görsel kimlik ve iletişim dili belirler, mobil uyumlu web/e-ticaret altyapısı kurar, hedef kitleye uygun düzenli içerik ve hızlı müşteri geri bildirimiyle çok kanallı deneyim oluştururum.', ok: true, exp: 'Doğru strateji! Dijital dönüşüm teknoloji, tutarlı marka kimliği ve müşteri odaklı iletişimin birleşimidir.' },
            { text: 'Her platformda bambaşka logo, farklı isim ve çelişkili fiyatlar kullanırım.', ok: false, exp: 'Tutarsız kimlik ve çelişkili bilgiler marka güvenilirliğini hızla zedeler.' }
          ]
        },
        eval: [
          {
            q: 'Dijital marka yönetiminde tüm sosyal medya hesaplarında ve web sitesinde aynı renk paleti, logo ve iletişim dilinin kullanılması hangi ilkeyi ifade eder?',
            opts: ['Marka Tutarlılığı', 'Ağ Bölümleme', 'Veri Sıkıştırma', 'Donanım Uyumluluğu'],
            ans: 0,
            exp: 'Marka tutarlılığı, kullanıcıların markayı farklı platformlarda anında tanımasını ve güven duymasını sağlar.'
          },
          {
            q: 'İşletmeler için dijital dönüşümün temel gerekliliği aşağıdakilerden hangisidir?',
            opts: ['Değişen müşteri beklentilerine hızla uyum sağlayarak veri odaklı, verimli ve rekabetçi kalabilmek', 'Fiziksel ürünleri tamamen yasaklamak', 'Müşteri iletişimini tek yönlü hâle getirmek', 'Kağıt kullanımını artırmak'],
            ans: 0,
            exp: 'Dijital dönüşüm süreçleri hızlandırır, müşteri deneyimini kişiselleştirir ve kurumun rekabet gücünü korur.'
          }
        ]
      },
      {
        unit: 'SOSYAL MEDYA',
        kazanim: 'Sosyal medya araçlarını açıklar.',
        topics: [
          '2.5. SOSYAL MEDYA ARAÇLARI',
          '2.5.1. Sosyal Medya Platformu Yardımcı Araçları'
        ],
        mode: 'data',
        theory: 'Sosyal medya platformları kullanım amacına göre farklılaşır: görsel/kısa video odaklı ağlar (**Instagram, YouTube, TikTok**), profesyonel iş ağı (**LinkedIn**), anlık haber/mikroblog (**X**) ve topluluk/mesajlaşma platformları. Bu hesapları profesyonel yönetmek için **zamanlama/yayınlama** (Meta Business Suite, Buffer, Hootsuite), **tasarım** (Canva, Figma), **dinleme/takip** ve **analitik** yardımcı araçları kullanılır.',
        points: [
          '**İçerik Zamanlama Araçları** (Meta Business Suite, Buffer, Hootsuite): Gönderileri en yüksek etkileşim saatlerine önceden planlar.',
          '**Görsel & Video Tasarım Araçları** (Canva, CapCut): Platform ölçülerine (1080×1080 kare, 1080×1920 dikey) uygun şablonlar üretir.',
          '**Analitik & İzleme Araçları**: Erişim, tıklama, izlenme süresi ve marka bahsetmelerini tek panelden ölçer.'
        ],
        tip: 'Analitik laboratuvarında farklı platformlardan gelen gösterim ve tıklama oranlarını karşılaştırarak hangi aracın daha yüksek dönüşüm ürettiğini test et.',
        sim: {
          prompt: 'Sosyal medya yönetim aracı (Meta Business Suite / Buffer) zamanlama etkisi: doğru saatte yayınlanan kampanyada `6000` gösterim, `240` tıklama (`%4.00` CTR) ve `30` dönüşüm performansını incele.',
          imp: 6000,
          clk: 240,
          cnv: 30
        },
        eval: [
          {
            q: 'Birden fazla sosyal medya hesabındaki gönderileri tek panelden önceden planlayıp otomatik yayınlamaya yarayan yardımcı araçlara doğru örnek hangisidir?',
            opts: ['Meta Business Suite, Hootsuite, Buffer', 'MySQL Workbench', 'Arduino IDE', 'FileZilla'],
            ans: 0,
            exp: 'Meta Business Suite, Hootsuite ve Buffer içerik takvimi planlama, zamanlama ve çoklu hesap yönetimi sağlar.'
          },
          {
            q: 'Kariyer, B2B iş bağlantıları ve kurumsal duyurular için en uygun sosyal medya platformu hangisidir?',
            opts: ['LinkedIn', 'Müzik çalar', 'Yerel not defteri', '3B dilimleyici'],
            ans: 0,
            exp: 'LinkedIn, profesyoneller ve kurumlar arası iş ağı, kariyer ve B2B içerik paylaşımı için tasarlanmıştır.'
          }
        ]
      },
      {
        unit: 'SOSYAL MEDYA',
        kazanim: 'Sosyal medya platformları için içerik planı oluşturur.',
        topics: [
          '2.6. SOSYAL MEDYA PLATFORMLARI İÇİN İÇERİK PLANI OLUŞTURMA',
          '2.6.1. Hedef Kitlenin Tespiti',
          '2.6.2. Uygun Kategorilerin Oluşturulması',
          '2.6.3. İçerik Planı Takviminin Hazırlanması'
        ],
        mode: 'case',
        theory: 'Rastgele ve plansız paylaşımlar yerine stratejik bir **içerik planı** oluşturmak üç temel adıma dayanır: 1) **Hedef Kitle (Persona) Tespiti** (yaş, ilgi alanları, aktif oldukları saatler ve platformlar), 2) **İçerik Kategorilerinin (Sütunlarının) Belirlenmesi** (eğitici, bilgilendirici, etkileşimli, kamera arkası, tanıtım — ör. **80/20 kuralı**: %80 değer katan içerik, %20 tanıtım), 3) **İçerik Takviminin Hazırlanması** (tarih, saat, platform, format, metin, hashtag ve görsel sorumlusu).',
        points: [
          '**Hedef Kitle Analizi**: Kime konuştuğunu bilmeden hangi platformda, hangi dil ve saatte paylaşım yapacağını belirleyemezsin.',
          '**İçerik Çeşitliliği**: Yalnızca satış/reklam yapan hesaplar takipçi kaybeder; eğitici, ilham verici ve soru-cevap içerikleri etkileşimi büyütür.',
          '**Özel Günler & Takvim**: Ulusal günler, sınav/sezon dönemleri ve kampanyalar haftalar öncesinden takvime işlenir.'
        ],
        tip: 'İçerik takviminde her gönderi için net bir **CTA (Eylem Çağrısı — Call to Action)** belirle: "Yorumda fikrini paylaş", "Kaydet" veya "Detaylar için bağlantıya tıkla".',
        sim: {
          scenario: 'Okulun Robotik ve Kodlama Kulübü için sosyal medya içerik planı hazırlıyorsun. Hem yeni öğrenci üyeler kazanmak hem de projeleri tanıtmak istiyorsun. En etkili içerik planı yaklaşımı hangisidir?',
          options: [
            { text: 'Sadece aklıma estikçe, plan yapmadan aynı "Kulübümüze katılın!" afişini her gün paylaşırım.', ok: false, exp: 'Tekrarlı ve tek tip duyurular hedef kitleyi sıkar ve organik erişimi düşürür.' },
            { text: 'Öğrenci hedef kitlesinin aktif saatlerini belirler; proje yapımı (kamera arkası), haftalık kodlama ipucu, soru-cevap anketi ve etkinlik duyurusu kategorileriyle aylık içerik takvimi oluştururum.', ok: true, exp: 'Harika içerik planı! Hedef kitle + dengeli içerik kategorileri + düzenli takvim sürdürülebilir büyüme sağlar.' },
            { text: 'Hedef kitleyi incelemeden yalnızca uzun teknik akademik makaleleri gece 03.00’te paylaşırım.', ok: false, exp: 'Hedef kitle alışkanlıklarına ve platform dinamiklerine uymayan saat ve formatlar düşük etkileşim getirir.' }
          ]
        },
        eval: [
          {
            q: 'Sosyal medya içerik planlamasında sık uygulanan "80/20 kuralı" neyi önerir?',
            opts: ['İçeriklerin %80’inin hedef kitleye değer katan (eğitici/bilgilendirici/eğlenceli), %20’sinin doğrudan tanıtım/satış odaklı olması', 'Paylaşımların %80’inin silinmesi', 'Sadece 20 kelimelik metin yazılması', 'Haftada 80 reklam verilmesi'],
            ans: 0,
            exp: '80/20 dengesi takipçilere sürekli reklam göstermek yerine değer sunarak güven ve organik etkileşim oluşturur.'
          },
          {
            q: 'Bir sosyal medya içerik takviminde aşağıdakilerden hangisinin yer alması planlamayı en sistemli hâle getirir?',
            opts: ['Yayın tarihi/saati, platform, içerik kategorisi, görsel formatı, metin ve etiketler', 'Yalnızca bilgisayarın seri numarası', 'Sadece dosya boyutu', 'Rastgele parolalar'],
            ans: 0,
            exp: 'Eksiksiz bir içerik takvimi kimin, ne zaman, hangi kanalda, hangi formatta ne paylaşacağını net biçimde gösterir.'
          },
          {
            q: 'Bir gönderi metninin sonunda yer alan "Yorumda fikrini yaz" veya "Rehberi kaydet" gibi izleyiciyi harekete geçiren ifadelere dijital pazarlamada ne ad verilir?',
            opts: ['CTA (Call to Action — Eylem Çağrısı)', 'DNS Kaydı', 'SSL Sertifikası', 'Pivot Tablo'],
            ans: 0,
            exp: 'CTA (Eylem Çağrısı), hedef kitlenin içerik sonrası hangi adımı atacağını açıkça belirterek etkileşim ve dönüşüm oranını yükseltir.'
          }
        ]
      },
      {
        unit: 'SOSYAL MEDYA',
        kazanim: 'Sosyal medya analizi ve raporlama yapar.',
        topics: [
          '2.7. SOSYAL MEDYA ANALİZİ VE RAPORLAMA',
          '2.7.1. Hedef Kitle ile İletişim',
          '2.7.2. Sosyal Medya Analizi'
        ],
        mode: 'data',
        theory: 'Ölçülmeyen dijital strateji geliştirilemez. **Sosyal medya analizi ve raporlama**; **Erişim (Reach — tekil kişi)**, **Gösterim (Impressions — toplam görüntülenme)**, **Etkileşim Oranı (Engagement Rate)**, **Tıklama Oranı (CTR — sektör ortalaması %1–%3)** ve **Dönüşüm Oranı (%1–%3)** gibi temel performans göstergelerinin (**KPI**) dönemsel olarak ölçülüp iyileştirme kararlarına dönüştürülmesidir. Web sitesi ile sosyal medya dönüşümleri **Meta Pixel**, **Google Tag Manager (GTM)** ve **GA4** ile takip edilir; ancak **6698 sayılı KVKK** uyarınca analitik ve pazarlama çerezleri kullanıcıdan **Çerez Tercih Banner’ı üzerinden açık rıza** alınmadan çalıştırılmamalıdır.',
        points: [
          '**Erişim (Reach) vs Gösterim (Impressions):** Erişim tekil kişi sayısıdır; Gösterim aynı kişinin tekrar görmeleri dâhil toplam görüntülenmedir.',
          '**Etkileşim & Benchmark:** `(Beğeni + Yorum + Paylaşım + Kaydetme) / Erişim × 100`; reklamlarda **%1–%3 CTR** ve **%1–%3 Dönüşüm** temel kıyaslama ölçütüdür.',
          '**Meta Pixel & GTM İzleme:** Reklam tıklamasından sepet/satın alma adımına kadar dönüşüm yolculuğunu ölçer ve yeniden hedefleme (remarketing) sağlar.',
          '**KVKK Çerez Uyumu:** Pazarlama pikselleri ve analitik takip kodları, kullanıcının çerez banner’ında açık rıza vermesi koşuluyla tetiklenmelidir.'
        ],
        tip: 'Analitik laboratuvarında Gösterim=`10000`, Tıklama=`500`, Dönüşüm=`75` değerleriyle CTR (`%5.00`) ve Dönüşüm Oranını (`%15.0`) canlı doğrulayıp raporla!',
        sim: {
          prompt: 'Sosyal medya analizi ve KPI raporu: `10000` gösterim, `500` tıklama (`%5.00` CTR) ve `75` dönüşüm (`%15.0`) değerlerini doğrula; tıklama ve dönüşüm değişimlerinin etkisini incele.',
          imp: 10000,
          clk: 500,
          cnv: 75
        },
        eval: [
          {
            q: 'Sosyal medya analizinde "Erişim (Reach)" ile "Gösterim (Impressions)" arasındaki fark nedir?',
            opts: ['Erişim içeriği gören tekil kişi sayısını, Gösterim ise tekrar görüntülenmeler dâhil toplam görüntülenme sayısını ifade eder', 'İkisi her zaman eşit olmak zorundadır', 'Gösterim yalnızca yorum sayısıdır', 'Erişim yalnızca reklam bütçesidir'],
            ans: 0,
            exp: 'Bir kullanıcı gönderiyi 3 kez görürse Erişim 1, Gösterim 3 olarak sayılır.'
          },
          {
            q: 'Bir sosyal medya performans raporunu yöneticiler veya ekip için en değerli kılan unsur nedir?',
            opts: ['KPI verilerinin geçmiş dönemle kıyaslanıp bir sonraki dönem için somut iyileştirme önerileri sunması', 'Yalnızca tek bir günün beğeni sayısını yazması', 'Hiç grafik kullanılmaması', 'Düşük performanslı gönderilerin rapordan gizlenmesi'],
            ans: 0,
            exp: 'Karşılaştırmalı veriler ve veri temelli öneriler raporun gerçek karar alma aracına dönüşmesini sağlar.'
          },
          {
            q: 'Bir e-ticaret sitesinde sosyal medya reklam dönüşümlerini ölçmek için **Meta Pixel / Google Tag Manager (GTM)** kurarken **6698 sayılı KVKK** açısından uyulması gereken zorunlu kural hangisidir?',
            opts: ['Zorunlu olmayan pazarlama/analitik çerezleri için Çerez Tercih Banner’ı üzerinden kullanıcıdan açık rıza almak', 'Piksel kodunu gizlice rıza almadan tüm ziyaretçilerde çalıştırmak', 'Aydınlatma metnini siteden kaldırmak', 'Yalnızca şifresiz HTTP kullanmak'],
            ans: 0,
            exp: '6698 sayılı KVKK ve Kişisel Verileri Koruma Kurumu rehberine göre pazarlama ve analitik amaçlı takip pikselleri kullanıcının açık rızası olmadan çalıştırılmamalıdır.'
          }
        ]
      },
      {
        unit: 'SOSYAL MEDYA',
        kazanim: 'Sosyal medyada kriz iletişimi kampanyası planlama ve uygulama yapar.',
        topics: [
          '2.8. SOSYAL MEDYADA KRİZ İLETİŞİMİ',
          '2.8.1. Örnek Olay'
        ],
        mode: 'case',
        theory: 'Sosyal medyada bir ürün arızası, yanlış bir paylaşım, veri sızıntısı veya müşteri memnuniyetsizliği dakikalar içinde **itibar krizine** dönüşebilir. Etkili **kriz iletişimi** dört ilkeye dayanır: **Hızlı ve sakin tepki** (ilk saatler kritiktir), **Şeffaflık ve doğruluk** (inkâr veya gizleme krizi büyütür), **Empati ve sorumluluk alma** (gerekirse samimi özür ve somut telafi planı) ve **Tek seslilik** (tüm kanallardan tutarlı resmi açıklama).',
        points: [
          '**Kriz Anında Yapılmaması Gerekenler**: Haklı müşteri yorumlarını silmek, tartışmaya girmek, yalan beyanda bulunmak veya sessizliğe gömülmek.',
          '**Kriz Planı Adımları**: Durumu doğrula → Zamanlanmış rutin reklamları duraklat → Resmi ve şeffaf açıklama yap → Çözümü paylaş → Kriz sonrası ders çıkar.',
          'Kriz bitiminde alınan önlemlerin kamuoyuna duyurulması marka güvenini eskisinden daha güçlü biçimde onarabilir.'
        ],
        tip: 'Kriz anında önceden planlanmış neşeli/eğlenceli otomatik paylaşımları (Buffer/Business Suite) **hemen duraklatmak**, markanın duyarsız görünmesini önler!',
        sim: {
          scenario: 'Yönettiğin e-ticaret markasının kampanya gününde kargo sisteminde teknik hata oluştu ve 200 müşterinin siparişi yanlış adrese yönlendirildi. Sosyal medyada şikâyetler hızla yayılıyor. Kriz iletişimini nasıl yönetirsin?',
          options: [
            { text: 'Şikâyet yorumlarını tek tek siler, yorumları kapatır ve sorun yokmuş gibi eğlenceli kampanya paylaşımına devam ederim.', ok: false, exp: 'Yorum silmek ve krizi inkâr etmek tepkileri katlayarak (Streisand etkisi) kalıcı itibar kaybına yol açar.' },
            { text: 'Zamanlanmış reklam paylaşımlarını hemen duraklatır, hatayı şeffafça kabul edip özür dileyen resmi açıklama yayınlar, etkilenen müşterilerle doğrudan iletişime geçip somut çözüm ve telafi takvimini paylaşırım.', ok: true, exp: 'Örnek kriz yönetimi! Hızlı, şeffaf, empatik ve çözüm odaklı iletişim krizi güvene dönüştürür.' },
            { text: 'Suçu tamamen müşterilerin yanlış adres yazmasına atıp sert bir yanıt yayınlarım.', ok: false, exp: 'Savunmacı ve suçlayıcı dil krizi daha da alevlendirir.' }
          ]
        },
        eval: [
          {
            q: 'Bir marka sosyal medya krizi yaşarken aşağıdakilerden hangisini yapması krizi DAHA DA büyütür?',
            opts: ['Eleştirel müşteri yorumlarını gizlice silmek ve sorunu inkâr etmek', 'Hızlı ve şeffaf açıklama yapmak', 'Zamanlanmış rutin kampanya gönderilerini duraklatmak', 'Somut çözüm adımlarını paylaşmak'],
            ans: 0,
            exp: 'Yorum silmek ve inkâr etmek şeffaflık güvenini yıkar, kullanıcıların ekran görüntüsüyle tepkiyi daha da büyütmesine neden olur.'
          },
          {
            q: 'Sosyal medya kriz iletişiminin ilk aşamasında önceden zamanlanmış eğlenceli/reklam içeriklerinin duraklatılmasının amacı nedir?',
            opts: ['Markanın yaşanan soruna karşı duyarsız ve ilgisiz görünmesini önlemek', 'İnternet kotasını korumak', 'Hesabı kalıcı olarak kapatmak', 'Takipçileri engellemek'],
            ans: 0,
            exp: 'Kriz ortasında otomatik yayınlanan alakasız reklam gönderileri markanın durumu kontrol edemediği ve empati yoksunu olduğu algısını doğurur.'
          },
          {
            q: 'Kriz anında haklı müşteri şikâyetlerini gizlice silmenin sosyal medyada ters teperek çok daha geniş bir kitleye yayılması olgusuna ne ad verilir?',
            opts: ['Streisand Etkisi', 'SEO İndeksleme', 'Cache Bellek', 'A/B Testi'],
            ans: 0,
            exp: 'Bir bilgiyi veya eleştiriyi sansürlemeye/silmeye çalışırken istemeden daha fazla dikkat çekip krizi büyütme olgusu Streisand Etkisi olarak bilinir.'
          }
        ]
      },
      {
        unit: 'VERİ ANALİZİ VE GRAFİKLER',
        kazanim: 'Veri ve bilgi kavramını açıklar.',
        topics: [
          '3. VERİ ANALİZİ VE GRAFİKLER',
          '3.1. VERİ, ENFORMASYON VE BİLGİ'
        ],
        mode: 'data',
        theory: 'Veri analizinin temeli **DIKW (Veri – Enformasyon – Bilgi – Bilgelik)** hiyerarşisidir. **Veri (Data)** tek başına anlam taşımayan ham gözlem ve sayılardır (`"320"`, `"%6.4"`). **Enformasyon (Information)** verinin bağlam kazanıp düzenlenmiş hâlidir (`"Salı günü kampanya tıklaması: 320"`). **Bilgi (Knowledge)** ise enformasyonun analiz edilip tecrübe ve örüntülerle birleşerek karar üretmesidir (`"Salı akşamı video içerikler en yüksek dönüşümü getirdiği için bütçeyi buraya kaydırmalıyız"`).',
        points: [
          '**Ham Veri**: İşlenmemiş sayı, metin, tarih veya sensör ölçümüdür (ör. `48, 320, 5000`).',
          '**Enformasyon**: Sınıflandırılmış, özetlenmiş ve bağlam verilmiş veridir ("Gösterim 5000, Tıklama 320, CTR %6.4").',
          '**Bilgi**: Eyleme dönüştürülebilir içgörü ve stratejik karar üretme gücüdür.'
        ],
        tip: 'Analitik laboratuvarındaki ham sayıları (`Gösterim, Tıklama, Dönüşüm`) değiştirerek nasıl enformasyona (`CTR %`, `Dönüşüm %`) dönüştüğünü gözlemle!',
        sim: {
          prompt: 'DIKW dönüşümü: ham verilerin (`5000`, `320`, `45`) bir araya gelerek nasıl anlamlı enformasyona (`CTR %6.40`) ve bütçe kararına (bilgi) dönüştüğünü test et.',
          imp: 5000,
          clk: 320,
          cnv: 45
        },
        eval: [
          {
            q: 'Tek başına `"88"` sayısı Veri iken, `"10-A sınıfının bu dönemdeki web programcılığı not ortalaması 88’dir"` ifadesi hangi kavrama örnektir?',
            opts: ['Enformasyon (İşlenmiş ve bağlam kazanmış veri)', 'Ham veri', 'Donanım', 'Siber tehdit'],
            ans: 0,
            exp: 'Ham sayı bağlam, etiket ve hesaplama kazandığında enformasyona dönüşür.'
          },
          {
            q: 'Veri → Enformasyon → Bilgi dönüşüm zincirinde "Bilgi" aşamasını diğerlerinden ayıran temel özellik nedir?',
            opts: ['Analiz ve deneyimle birleşerek doğru karar almaya ve eyleme yön vermesi', 'Hiç işlenmemiş rastgele sayılardan oluşması', 'Yalnızca tek bir harften oluşması', 'Saklanamaması'],
            ans: 0,
            exp: 'Bilgi, düzenlenmiş enformasyonun yorumlanarak problem çözme ve stratejik karar alma aşamasında kullanılmasıdır.'
          }
        ]
      },
      {
        unit: 'VERİ ANALİZİ VE GRAFİKLER',
        kazanim: 'Veri türlerini ve çevresindeki veri kaynaklarını açıklar.',
        topics: [
          '3.2. VERI TÜRLERI'
        ],
        mode: 'data',
        theory: 'Veriler yapısına göre **Yapısal Veri** (tablolar, SQL, Excel satır-sütunları), **Yarı Yapısal Veri** (JSON, XML, e-posta başlıkları) ve **Yapısal Olmayan Veri** (sosyal medya yorumları, fotoğraf, video, ses) olarak; ölçüm niteliğine göre ise **Nicel (Sayısal — kesikli/sürekli)** ve **Nitel (Kategorik — nominal/ordinal)** olarak sınıflandırılır. Çevremizdeki başlıca veri kaynakları anketler, web/sosyal medya analitikleri, açık veri portalları (TÜİK) ve IoT sensörleridir.',
        points: [
          '**Nicel (Sayısal) Veri**: Sayılabilen veya ölçülebilen değerlerdir (tıklama sayısı, sıcaklık, gelir, yaş).',
          '**Nitel (Kategorik) Veri**: Özellik veya sınıf belirten metinsel değerlerdir (şehir adı, ürün kategorisi, memnuniyet derecesi).',
          '**Birincil Veri** araştırmacının bizzat topladığı (anket, ölçüm), **İkincil Veri** ise mevcut rapor ve açık veri portallarından (TÜİK) alınan veridir.'
        ],
        tip: 'Seçeceğin grafik türü doğrudan veri türüne bağlıdır! Örneğin kategorik dağılımda sütun/pasta, zamana bağlı sürekli nicel veride çizgi grafik kullanılır.',
        sim: {
          prompt: 'Nicel (sayısal) kampanya verisi analizi: `7500` gösterim, `300` tıklama ve `35` dönüşüm kesikli sayısal değerlerinden hesaplanan sürekli yüzde oranlarını incele.',
          imp: 7500,
          clk: 300,
          cnv: 35
        },
        eval: [
          {
            q: 'Sosyal medya kullanıcılarının gönderilere yazdığı serbest metin yorumları ve yükledikleri videolar hangi veri yapısına örnektir?',
            opts: ['Yapısal Olmayan Veri (Unstructured Data)', 'İlişkisel SQL Tablosu', 'Birincil Anahtar', 'Kesikli Sayısal Veri'],
            ans: 0,
            exp: 'Sabit satır-sütun şemasına uymayan serbest metin, fotoğraf, ses ve video içerikleri yapısal olmayan veridir.'
          },
          {
            q: 'Aşağıdakilerden hangisi Nitel (Kategorik) bir veriye örnektir?',
            opts: ['Müşterinin yaşadığı il (Ankara, İzmir, İstanbul)', 'Aylık toplam satış tutarı (45.200 TL)', 'Günlük tıklama sayısı (320)', 'Sayfada kalma süresi (142 saniye)'],
            ans: 0,
            exp: 'Şehir adı sayısal ölçüm değil kategori/sınıf belirttiği için nitel (kategorik) veridir.'
          }
        ]
      },
      {
        unit: 'VERİ ANALİZİ VE GRAFİKLER',
        kazanim: 'Veri toplama araçlarıyla veriyi toplar ve veri kümesi oluşturur.',
        topics: [
          '3.3. VERİ TOPLAMA',
          '3.3.1. Veri Toplama Yöntemleri',
          '3.3.2. Veri Kaynakları',
          '3.3.3. Veri Kümesi Oluşturma'
        ],
        mode: 'data',
        theory: 'Güvenilir analiz doğru **veri toplama** ile başlar. Çevrimiçi anket araçları (**Google Forms, Microsoft Forms**), web/sosyal medya analitik panelleri, gözlem, görüşme ve açık veri platformları (TÜİK, Kaggle) kullanılarak ham veriler derlenir ve standart formatlarda (**`.CSV`, `.XLSX`, `.JSON`**) **veri kümesi (dataset)** oluşturulur.',
        points: [
          'Anket sorularının açık, tarafsız ve ölçülebilir seçenekli (çoktan seçmeli / 1–5 Likert ölçeği) olması veri kalitesini yükseltir.',
          'Bir veri kümesinde her **satır** tek bir gözlemi (ör. bir öğrenci/gönderi), her **sütun** ise tek bir özelliği (değişkeni) temsil eder.',
          'Veri toplarken katılımcı mahremiyeti korunmalı, gereksiz kişisel bilgiler istenmemeli ve anonimleştirme uygulanmalıdır.'
        ],
        tip: 'Google Forms yanıtlarını tek tıkla e-tablo ve **`.CSV`** olarak dışa aktarıp doğrudan veri temizleme ve grafik oluşturma aşamasına geçebilirsin.',
        sim: {
          prompt: 'Çevrimiçi anket ve form veri kümesi: `4000` erişilen kişi, `200` anket tıklaması ve `60` eksiksiz yanıt (`%30.0` tamamlama) verisini incele.',
          imp: 4000,
          clk: 200,
          cnv: 60
        },
        eval: [
          {
            q: 'Bir veri kümesinin (dataset) standart tablo yapısında satırlar ve sütunlar sırasıyla neyi temsil eder?',
            opts: ['Satırlar tekil gözlemleri (kayıtları), sütunlar ise özellikleri (değişkenleri)', 'Satırlar başlıkları, sütunlar renkleri', 'İkisi de yalnızca tarihleri', 'Satırlar grafikleri, sütunlar parolaları'],
            ans: 0,
            exp: 'Düzenli bir veri kümesinde her satır bir gözlem/örnek, her sütun o gözleme ait tek bir değişken/özniteliktir.'
          },
          {
            q: 'Farklı veri analizi ve e-tablo yazılımları arasında veri kümesi paylaşmak için en yaygın kullanılan evrensel metin tabanlı dosya formatı hangisidir?',
            opts: ['.CSV (Virgülle Ayrılmış Değerler)', '.MP3', '.EXE', '.BMP'],
            ans: 0,
            exp: '`.CSV` (Comma-Separated Values), Excel, Google Sheets, Python ve BI araçlarının tamamı tarafından doğrudan açılabilen standart veri kümesi biçimidir.'
          }
        ]
      },
      {
        unit: 'VERİ ANALİZİ VE GRAFİKLER',
        kazanim: 'Tablolar halinde veri hazırlar.',
        topics: [
          '3.4. VERI HAZIRLAMA'
        ],
        mode: 'data',
        theory: 'Toplanan ham veriler genellikle eksik değerler, yinelenen satırlar, yazım tutarsızlıkları (`"istanbul"`, `"İSTANBUL"`, `"İst."`) ve hatalı tarih/sayı biçimleri içerir. **Veri hazırlama ve temizleme (Data Cleaning)** aşamasında başlıklar standartlaştırılır, yinelenen kayıtlar kaldırılır, boş hücreler ele alınır, filtreleme/sıralama ve **Özet Tablo (Pivot Table)** ile veriler grafiğe hazır hâle getirilir.',
        points: [
          '**Tutarlı Biçimlendirme**: Tarihler (`GG.AA.YYYY`), para birimleri ve metin büyük/küçük harfleri sütun boyunca tek tip olmalıdır.',
          '**Eksik ve Tekrarlı Veri Temizliği**: Mükerrer satırlar kaldırılmazsa toplam ve ortalama hesapları yanlış çıkar.',
          '**Özet Tablo (Pivot Table)**: Binlerce satırlık ham tabloyu kategori ve aya göre saniyeler içinde özetler.'
        ],
        tip: 'Veri biliminde altın kural — **"Çöp girerse çöp çıkar (Garbage In, Garbage Out)"**: Temizlenmemiş tablodan üretilen en güzel grafik bile yanlış karar verdirir!',
        sim: {
          prompt: 'Veri temizleme ve Pivot Table özeti: yinelenen kayıtlar ayıklandıktan sonra elde edilen net `9000` gösterim, `360` tıklama ve `45` dönüşüm tablosunu doğrula.',
          imp: 9000,
          clk: 360,
          cnv: 45
        },
        eval: [
          {
            q: 'Bir e-tablo veri kümesinde aynı ilin `"Ankara"`, `"ankara"` ve `"ANK."` şeklinde üç farklı biçimde yazılmış olması hangi sorunu doğurur?',
            opts: ['Gruplama ve grafiklerde tek şehir yerine üç ayrı kategori gibi bölünerek hatalı sonuç verir', 'Tablonun hızını iki katına çıkarır', 'Hiçbir etkisi olmaz', 'Otomatik olarak sayıya dönüşür'],
            ans: 0,
            exp: 'Metin tutarsızlıkları kategori bazlı özet tablo ve grafiklerde verinin parçalanmasına ve yanlış raporlamaya yol açar.'
          },
          {
            q: 'Binlerce satırlık satış veya etkileşim tablosunu kategori, ay ve platform bazında formül yazmadan hızla özetlemeye yarayan tablo aracı hangisidir?',
            opts: ['Özet Tablo (Pivot Table)', 'Alt Bilgi', 'Kenarlık Aracı', 'Yazım Denetimi'],
            ans: 0,
            exp: 'Pivot Table (Özet Tablo) büyük veri tablolarını sürükle-bırak yöntemiyle gruplayıp toplam/ortalama özetleri üretir.'
          }
        ]
      },
      {
        unit: 'VERİ ANALİZİ VE GRAFİKLER',
        kazanim: 'Grafik çeşitlerini tanır ve amaca uygun grafik seçimi yapar.',
        topics: [
          '3.5. GRAFIK ÇEŞITLERI',
          '3.5.1. Sütun ve Çubuk Grafikler',
          '3.5.2. Çizgi Grafikler',
          '3.5.3. Pasta ve Halka Grafikler',
          '3.5.4. Alan Grafikleri',
          '3.5.5. XY (Dağılım) ve Kabarcık Grafikleri',
          '3.5.6. Hisse Senedi Grafiği',
          '3.5.7. Radar Grafikleri',
          '3.5.8. Ağaç Haritası Grafiği',
          '3.5.9. Güneş Işığı Grafiği',
          '3.5.10. Histogram Grafikleri',
          '3.5.11. Kutu ve Yatay Çizgi Grafiği',
          '3.5.12. Şelale Grafikleri',
          '3.5.13. Huni Grafiği',
          '3.5.14. Bileşik Grafikler'
        ],
        mode: 'data',
        theory: 'Her veri hikâyesinin doğru bir grafik karşılığı vardır: **Sütun/Çubuk** grafik kategorileri karşılaştırmak için; **Çizgi/Alan** grafik zaman içindeki eğilimi göstermek için; **Pasta/Halka** grafik bütünün yüzdesel paylarını göstermek için (en fazla 5–6 dilim); **XY Dağılım** iki sayısal değişken arasındaki ilişkiyi (korelasyon) görmek için; **Histogram** dağılım/frekans için; **Huni (Funnel)** grafik ise e-ticaret ve sosyal medyada **Gösterim → Tıklama → Satış** aşamalarındaki kayıpları göstermek için seçilir.',
        points: [
          '**Karşılaştırma**: Sütun, Çubuk, Radar | **Zaman Eğilimi**: Çizgi, Alan, Hisse Senedi.',
          '**Bütün-Parça İlişkisi**: Pasta, Halka, Ağaç Haritası (Treemap), Güneş Işığı (Sunburst) | **Dağılım**: Histogram, Kutu-Bıyık (Box Plot), XY Dağılım.',
          '**Süreç/Aşama ve Finans**: **Huni (Funnel)** dönüşüm adımları için, **Şelale (Waterfall)** kâr-zarar artış/azalışları için, **Bileşik Grafik** farklı ölçekli iki seriyi birlikte göstermek için kullanılır.'
        ],
        tip: 'Analitik laboratuvarındaki görsel tam bir **Huni (Funnel)** mantığıyla çalışır: üstten alta Gösterim → Tıklama → Dönüşüm daralmasını net biçimde gösterir!',
        sim: {
          prompt: 'Huni Grafiği (Funnel Chart) kayıp analizi: `12000` gösterim → `600` tıklama (`%5.00` CTR) → `60` satış (`%10.0`) aşamalarındaki daralmayı incele.',
          imp: 12000,
          clk: 600,
          cnv: 60
        },
        eval: [
          {
            q: 'Bir web sitesinde 12 ay boyunca aylık ziyaretçi sayısının zaman içindeki artış ve azalış eğilimini göstermek için en uygun grafik türü hangisidir?',
            opts: ['Çizgi Grafik (Line Chart)', 'Pasta Grafik', 'Huni Grafik', 'Radar Grafik'],
            ans: 0,
            exp: 'Çizgi grafik (Line Chart), zamana bağlı sürekli değişimleri ve trendleri en net biçimde görselleştirir.'
          },
          {
            q: 'Bir e-ticaret sitesinde "Ziyaretçi → Sepete Ekleme → Ödeme → Sipariş Tamamlama" aşamalarındaki dönüşüm daralmasını göstermek için en uygun grafik hangisidir?',
            opts: ['Huni Grafiği (Funnel Chart)', 'Hisse Senedi Grafiği', 'Histogram', 'Güneş Işığı Grafiği'],
            ans: 0,
            exp: 'Huni (Funnel) grafiği ardışık bir süreçteki aşamalı geçiş ve kayıp oranlarını göstermek için tasarlanmıştır.'
          },
          {
            q: 'İki farklı sayısal değişken arasındaki ilişkiyi (korelasyonu — ör. reklam harcaması ile satış tutarı arasındaki ilişki) incelemek için en doğru grafik türü hangisidir?',
            opts: ['XY (Dağılım / Scatter) Grafiği', 'Pasta Grafiği', 'Huni Grafiği', 'Şelale Grafiği'],
            ans: 0,
            exp: 'XY Dağılım (Scatter) grafiği yatay ve dikey eksendeki iki sayısal değişken arasındaki korelasyonu ve aykırı değerleri net biçimde gösterir.'
          }
        ]
      },
      {
        unit: 'VERİ ANALİZİ VE GRAFİKLER',
        kazanim: 'Veri görselleştirme araçlarını kullanarak veriye dayalı grafikler oluşturur.',
        topics: [
          '3.6. GRAFIK OLUŞTURMA'
        ],
        mode: 'data',
        theory: 'E-tablo yazılımları (**Excel, Google Sheets, LibreOffice Calc**) ve iş zekâsı araçları (**Looker Studio, Power BI, Tableau**) kullanılarak temizlenmiş verilerden anlaşılır, etkileşimli grafik ve panolar (dashboard) oluşturulur. Etkili bir veri görselleştirmede **açık başlık**, **eksen etiketleri ve birimler**, **yüksek kontrastlı renk seçimi**, **sıfırdan başlayan dürüst Y ekseni** ve gereksiz görsel kalabalıktan kaçınma esastır.',
        points: [
          '**Yanıltıcı Grafiklerden Kaçınma**: Sütun grafiğinde Y eksenini sıfır yerine yüksek bir sayıdan başlatmak küçük farkları abartılı göstererek izleyiciyi yanıltır.',
          '**Okunabilirlik**: Veri etiketleri, açıklayıcı başlık ve renk körlüğü dostu uyumlu palet grafiğin saniyeler içinde anlaşılmasını sağlar.',
          '**Dashboard (Gösterge Paneli)**: İlgili 3–5 grafiği ve temel KPI kartlarını tek ekranda toplayarak yöneticilere anlık karar desteği sunar.'
        ],
        tip: 'Grafiğini oluşturduktan sonra kendine şu testi uygula: **Başka biri bu grafiğe 5 saniye baktığında ana mesajı ek açıklama olmadan anlayabiliyor mu?**',
        sim: {
          prompt: 'Yönetici gösterge paneli (Dashboard): `15000` gösterim, `450` tıklama (`%3.00` CTR) ve `55` dönüşüm verisini inceleyip veriye dayalı karar destek grafiğini test et.',
          imp: 15000,
          clk: 450,
          cnv: 55
        },
        eval: [
          {
            q: 'Bir sütun grafiğinde Y ekseninin 0 yerine 90’dan başlatılması nasıl bir soruna yol açar?',
            opts: ['Küçük sayısal farklar görsel olarak olduğundan çok daha büyük görünerek izleyiciyi yanıltır', 'Grafik daha doğru olur', 'Dosya boyutu sıfırlanır', 'Renkler otomatik siyah-beyaz olur'],
            ans: 0,
            exp: 'Sütun grafiklerinde çubuk uzunluğu değeri temsil eder; ekseni kesmek (0’dan başlatmamak) görsel algıyı bozar ve yanıltıcıdır.'
          },
          {
            q: 'Sosyal medya ve e-ticaret verilerini canlı veri kaynaklarına bağlayıp etkileşimli rapor panoları (dashboard) oluşturmak için kullanılan araçlara doğru örnek hangisidir?',
            opts: ['Looker Studio, Power BI, Tableau', 'WinRAR, 7-Zip', 'VLC Media Player', 'Paint'],
            ans: 0,
            exp: 'Looker Studio, Power BI ve Tableau canlı veri kaynaklarından etkileşimli grafik ve gösterge panoları üretmek için kullanılır.'
          }
        ]
      }
    ]
  }
);
