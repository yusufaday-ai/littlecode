// LittleCode (littlecode.com.tr) — Ek Dersler (8 yeni ders, 8 yeni test sorusu)
// Önemli: Öğrenci ilerlemesi "modül-sıra" anahtarıyla (ör. css-8) saklandığı için yeni dersler
// ve sorular her zaman modülün SONUNA eklenir. Araya ders eklemek kayıtlı ilerlemeyi kaydırır.
(function () {
  const add = (modId, lessons, quiz) => {
    const mod = modules.find(x => x.id === modId);
    if (!mod) return;
    mod.lessons.push(...lessons);
    if (quiz && quiz.length) mod.quiz = (mod.quiz || []).concat(quiz);
  };

  /* ===================== CSS: +2 ders ===================== */
  add('css', [
    L({
      title: 'CSS Animasyonları (@keyframes)',
      cssPreview: 'kart',
      theory: 'transition bir özelliği A durumundan B durumuna yumuşakça geçirir; ama bunun için bir tetikleyici (ör. :hover) gerekir. @keyframes ise kendi kendine çalışan, istediğin kadar ara adımı olan animasyonlar tanımlar. Önce @keyframes ile animasyona bir ad verip adımlarını (from / to ya da % değerleri) yazarsın, sonra animation özelliğiyle bu adı bir elemana bağlarsın.',
      points: [
        '`@keyframes parla { from { ... } to { ... } }` iki adımlı bir animasyon tanımlar.',
        'Daha fazla adım için yüzde kullan: `0%`, `50%`, `100%`.',
        '`animation: parla 2s infinite;` sırasıyla animasyon adı, süre ve tekrar sayısıdır.',
        '`alternate` animasyonu ileri-geri oynatır; `ease-in-out` başta ve sonda yavaşlatır.'
      ],
      tip: 'Animasyonda `transform` ve `opacity` kullanmak tarayıcıyı en az yorar. Hareketten rahatsız olan kullanıcılar için `@media (prefers-reduced-motion: reduce)` ile animasyonu kapatmayı unutma.',
      examples: [
        {
          label: 'Nabız Gibi Atan Kart',
          desc: 'Kart sürekli olarak hafifçe büyüyüp küçülür.',
          code: '@keyframes nabiz {\n  from { transform: scale(1); }\n  to { transform: scale(1.06); }\n}\n.kart {\n  animation: nabiz 0.8s ease-in-out infinite alternate;\n}'
        },
        {
          label: 'Renk Değiştiren Kenarlık',
          desc: 'Yüzde adımlarıyla üç renk arasında dolaşan kenarlık.',
          code: '@keyframes renk {\n  0% { border-color: #087f70; }\n  50% { border-color: #e98a48; }\n  100% { border-color: #397fcb; }\n}\n.kart {\n  border: 4px solid #087f70;\n  animation: renk 3s linear infinite;\n}'
        }
      ],
      task: '`parla` adında bir @keyframes tanımla (opacity 0.4’ten 1’e çıksın) ve .kart elemanına `animation: parla 2s infinite;` ver.',
      starter: '/* 1) @keyframes parla tanımla */\n\n.kart {\n  /* 2) animasyonu bağla */\n}',
      solution: '@keyframes parla {\n  from { opacity: 0.4; }\n  to { opacity: 1; }\n}\n.kart {\n  animation: parla 2s infinite;\n}',
      hint: '@keyframes parla { from { opacity: 0.4; } to { opacity: 1; } } yaz, ardından .kart içine animation: parla 2s infinite; ekle.',
      check: { pattern: ['@keyframes\\s+parla', 'opacity', 'animation\\s*:[^;]*parla'] }
    }),
    L({
      title: 'Konumlandırma (position: relative ve absolute)',
      cssPreview: 'kart',
      theory: 'Normalde elemanlar sayfada sırayla, alt alta dizilir. position özelliği bu akışı değiştirir. relative elemanı kendi yerine göre kaydırır ve en önemlisi içindeki absolute elemanlar için bir "çerçeve" oluşturur. absolute eleman akıştan çıkar ve en yakın relative üst elemana göre top, right, bottom, left değerleriyle tam istediğin köşeye yerleşir. Kartlardaki "Yeni" etiketleri ve bildirim rozetleri böyle yapılır.',
      points: [
        '`position: relative;` verilen kapsayıcı, içindeki absolute elemanların referans noktası olur.',
        '`position: absolute; top: 8px; right: 8px;` elemanı kapsayıcının sağ üst köşesine sabitler.',
        '`::after` ile HTML’e dokunmadan karta süs/etiket eklenebilir; `content` özelliği zorunludur.',
        '`position: fixed;` ekrana, `position: sticky;` ise kaydırma sırasında kenara yapışır.'
      ],
      tip: 'absolute bir eleman beklenmedik bir yere gidiyorsa, büyük ihtimalle üst kapsayıcıya `position: relative;` vermeyi unutmuşsundur.',
      examples: [
        {
          label: 'Köşede “Yeni” Etiketi',
          desc: 'Kartın sağ üst köşesine ::after ile etiket eklenir.',
          code: '.kart {\n  position: relative;\n  padding-top: 30px;\n}\n.kart::after {\n  content: "Yeni";\n  position: absolute;\n  top: 8px;\n  right: 8px;\n  background: #e98a48;\n  color: white;\n  padding: 2px 10px;\n  border-radius: 99px;\n  font-size: 12px;\n}'
        },
        {
          label: 'relative ile Kaydırma',
          desc: 'Kart kendi yerinden 20px sağa ve 10px aşağı kayar.',
          code: '.kart {\n  position: relative;\n  left: 20px;\n  top: 10px;\n}'
        }
      ],
      task: '.kart elemanına `position: relative;` ver. Ardından `.kart::after` ile içeriği "★" olan, `position: absolute;` ile sağ üst köşeye (top ve right) yerleşen bir rozet ekle.',
      starter: '.kart {\n  \n}\n.kart::after {\n  content: "★";\n  \n}',
      solution: '.kart {\n  position: relative;\n}\n.kart::after {\n  content: "★";\n  position: absolute;\n  top: 6px;\n  right: 10px;\n}',
      hint: 'Kapsayıcıya position: relative; ver. ::after içine position: absolute; top: 6px; right: 10px; ekle.',
      check: { pattern: ['\\.kart\\s*\\{[^}]*position\\s*:\\s*relative', '::?after\\s*\\{[^}]*position\\s*:\\s*absolute', '::?after\\s*\\{[^}]*\\btop\\s*:', '::?after\\s*\\{[^}]*\\bright\\s*:'] }
    })
  ], [
    { q: 'Kendi kendine tekrar eden bir CSS animasyonunun adımları hangi kuralla tanımlanır?', opts: ['@media', '@keyframes', '@import', 'transition'], ans: 1, exp: '@keyframes animasyonun adımlarını tanımlar; animation özelliği bu animasyonu bir elemana bağlar. transition ise bir tetikleyici bekler.' },
    { q: '`position: absolute;` olan bir eleman hangi elemana göre konumlanır?', opts: ['Her zaman sayfanın sol üst köşesine', 'Kendisinden önceki kardeş elemana', 'position değeri static olmayan en yakın üst elemana', 'Tarayıcı penceresinin ortasına'], ans: 2, exp: 'absolute eleman, position değeri relative/absolute/fixed olan en yakın üst elemanı referans alır. Bu yüzden kapsayıcıya genellikle position: relative verilir.' }
  ]);

  /* ===================== JAVASCRIPT: +2 ders ===================== */
  add('js', [
    L({
      title: 'Hata Yakalama (try / catch / throw)',
      theory: 'Program çalışırken beklenmedik durumlar olabilir: sıfıra bölme, eksik veri, yanlış biçimde girilmiş bir sayı. try bloğuna riskli kodu yazarız; içinde bir hata oluşursa program çökmek yerine catch bloğuna atlar. Kendi kurallarımızı bozan bir durumda throw new Error("mesaj") ile bilerek hata fırlatabiliriz. finally bloğu ise hata olsa da olmasa da en sonda çalışır.',
      points: [
        '`try { ... } catch (e) { ... }` hata oluşursa programın durmasını önler.',
        '`throw new Error("Geçersiz not");` kendi hata mesajını üretir.',
        '`e.message` yakalanan hatanın açıklamasını verir.',
        '`finally { ... }` her durumda çalışır; temizlik işleri için kullanılır.'
      ],
      tip: 'Hataları sessizce yutma: catch içinde en azından kullanıcıya anlaşılır bir mesaj göster. Boş bir catch, hatanın nerede olduğunu bulmayı çok zorlaştırır.',
      examples: [
        {
          label: 'Geçersiz Not Kontrolü',
          desc: '0–100 dışındaki notlar için hata fırlatılır ve yakalanır.',
          code: 'function notKontrol(n) {\n  if (n < 0 || n > 100) throw new Error("Not 0-100 arasında olmalı");\n  return "Not kaydedildi: " + n;\n}\n\ntry {\n  console.log(notKontrol(85));\n  console.log(notKontrol(120));\n} catch (e) {\n  console.log("Hata: " + e.message);\n}',
          result: 'Not kaydedildi: 85\nHata: Not 0-100 arasında olmalı'
        },
        {
          label: 'finally Bloğu',
          desc: 'Hata olsa da olmasa da finally çalışır.',
          code: 'try {\n  const veri = JSON.parse("{bozuk json}");\n  console.log(veri);\n} catch (e) {\n  console.log("JSON okunamadı");\n} finally {\n  console.log("İşlem bitti");\n}',
          result: 'JSON okunamadı\nİşlem bitti'
        }
      ],
      task: '`bol(a, b)` fonksiyonu b sıfırsa `throw new Error("Sıfıra bölünemez")` fırlatsın, değilse a / b döndürsün. `bol(10, 0)` çağrısını try/catch içinde yap ve catch’te `"Hata: " + e.message` yazdır.',
      starter: 'function bol(a, b) {\n  // b sıfırsa hata fırlat\n  return a / b;\n}\n\nconsole.log(bol(10, 0));',
      solution: 'function bol(a, b) {\n  if (b === 0) throw new Error("Sıfıra bölünemez");\n  return a / b;\n}\n\ntry {\n  console.log(bol(10, 0));\n} catch (e) {\n  console.log("Hata: " + e.message);\n}',
      hint: 'if (b === 0) throw new Error("Sıfıra bölünemez"); satırını ekle, çağrıyı try { } catch (e) { } içine al.',
      check: { output: 'Hata: Sıfıra bölünemez', pattern: ['\\btry\\b', '\\bcatch\\b', '\\bthrow\\b'] }
    }),
    L({
      title: 'Sınıflar (class) ile Nesne Üretme',
      theory: 'Aynı yapıda çok sayıda nesneye ihtiyaç duyduğumuzda (30 öğrenci, 100 ürün) her birini tek tek yazmak yerine bir şablon tanımlarız: class. constructor, new ile yeni bir nesne oluşturulurken çalışan kurulum fonksiyonudur ve this ile nesnenin kendi özelliklerine erişir. Sınıfın içine yazılan fonksiyonlara metot denir; her nesne bu metotları kendi verisiyle kullanır.',
      points: [
        '`class Ogrenci { constructor(ad) { this.ad = ad; } }` bir şablon tanımlar.',
        '`const o = new Ogrenci("Ece");` şablondan yeni bir nesne üretir.',
        'Metotlar `function` kelimesi olmadan yazılır: `durum() { ... }`.',
        'Sınıf adları geleneksel olarak büyük harfle başlar (PascalCase).'
      ],
      tip: 'Sınıf; özellikleri (veri) ve o veriyle ilgili işlemleri (metotlar) tek yerde toplar. Bu düzen büyük projelerde kodu okunur ve yönetilebilir tutar.',
      examples: [
        {
          label: 'Robot Sınıfı',
          desc: 'İki farklı robot nesnesi aynı metodu kendi verisiyle kullanır.',
          code: 'class Robot {\n  constructor(ad, pil) {\n    this.ad = ad;\n    this.pil = pil;\n  }\n  rapor() {\n    return this.ad + " pil seviyesi: %" + this.pil;\n  }\n}\n\nconst r1 = new Robot("R2", 80);\nconst r2 = new Robot("Bip", 35);\nconsole.log(r1.rapor());\nconsole.log(r2.rapor());',
          result: 'R2 pil seviyesi: %80\nBip pil seviyesi: %35'
        },
        {
          label: 'Durumu Değiştiren Metot',
          desc: 'Metot, nesnenin kendi özelliğini günceller.',
          code: 'class Sayac {\n  constructor() { this.deger = 0; }\n  artir() { this.deger++; }\n}\n\nconst s = new Sayac();\ns.artir();\ns.artir();\nconsole.log(s.deger);',
          result: '2'
        }
      ],
      task: '`Ogrenci` sınıfı yaz: constructor `ad` ve `not` alsın; `durum()` metodu not 50 ve üzeriyse `"Ad: Geçti"`, değilse `"Ad: Kaldı"` döndürsün. `new Ogrenci("Ece", 85)` ve `new Ogrenci("Mert", 40)` için durumları sırayla yazdır.',
      starter: 'class Ogrenci {\n  // constructor ve durum() metodunu yaz\n}\n',
      solution: 'class Ogrenci {\n  constructor(ad, not) {\n    this.ad = ad;\n    this.not = not;\n  }\n  durum() {\n    return this.ad + ": " + (this.not >= 50 ? "Geçti" : "Kaldı");\n  }\n}\n\nconsole.log(new Ogrenci("Ece", 85).durum());\nconsole.log(new Ogrenci("Mert", 40).durum());',
      hint: 'constructor(ad, not) içinde this.ad = ad; this.not = not; yaz. durum() içinde üçlü operatör (koşul ? a : b) kullanabilirsin.',
      check: { output: 'Ece: Geçti\nMert: Kaldı', pattern: ['\\bclass\\s+Ogrenci', 'constructor\\s*\\(', '\\bnew\\s+Ogrenci'] }
    })
  ], [
    { q: 'try bloğu içinde bir hata oluşursa ne olur?', opts: ['Program hemen tamamen durur', 'Çalışma catch bloğuna atlar', 'Hata yok sayılır ve satır tekrar çalışır', 'finally bloğu hiç çalışmaz'], ans: 1, exp: 'Hata oluştuğunda try bloğunun kalanı atlanır ve catch bloğu çalışır; varsa finally en sonda yine çalışır.' },
    { q: 'Bir sınıftan yeni bir nesne üretmek için hangi anahtar kelime kullanılır?', opts: ['this', 'class', 'new', 'return'], ans: 2, exp: 'new Ogrenci("Ece", 85) gibi bir ifade, sınıfın constructor fonksiyonunu çalıştırarak yeni bir nesne üretir.' }
  ]);

  /* ===================== PYTHON: +2 ders ===================== */
  add('python', [
    L({
      title: 'Döngü Kontrolü: break, continue ve +=',
      theory: 'Bazen döngünün sonuna kadar gitmek istemeyiz. break döngüyü o anda tamamen bitirir; aradığımızı bulduğumuzda kullanılır. continue ise yalnızca o turu atlar ve döngü bir sonraki değerle devam eder. toplam += i yazımı toplam = toplam + i ifadesinin kısa hâlidir; -=, *= ve //= de aynı şekilde çalışır.',
      points: [
        '`break` içinde bulunduğu döngüyü hemen sonlandırır.',
        '`continue` o turun kalanını atlar, döngü sonraki değerle sürer.',
        '`toplam += i` → `toplam = toplam + i` ile aynıdır.',
        '`while True:` ile sonsuz döngü kurulup çıkış koşulu `break` ile verilebilir.'
      ],
      tip: '`while True:` kullanıyorsan döngünün içinde mutlaka bir `break` koşulu olduğundan emin ol; yoksa döngü hiç bitmez.',
      examples: [
        {
          label: 'İlk 7’nin Katını Bulma (break)',
          desc: '10’dan itibaren 7’ye bölünen ilk sayı bulununca döngü durur.',
          code: 'for sayi in range(10, 50):\n    if sayi % 7 == 0:\n        print("Bulundu:", sayi)\n        break',
          result: 'Bulundu: 14'
        },
        {
          label: 'Tekleri Atlama (continue)',
          desc: 'Tek sayılar atlanır, yalnızca çiftler toplanır.',
          code: 'toplam = 0\nfor i in range(1, 11):\n    if i % 2 == 1:\n        continue\n    toplam += i\nprint("Çiftlerin toplamı:", toplam)',
          result: 'Çiftlerin toplamı: 30'
        },
        {
          label: 'while True ile Geri Sayım',
          desc: 'Sonsuz döngü, sayaç sıfıra inince break ile biter.',
          code: 'sayac = 3\nwhile True:\n    print(sayac)\n    sayac -= 1\n    if sayac == 0:\n        break\nprint("Kalkış!")',
          result: '3\n2\n1\nKalkış!'
        }
      ],
      task: '1’den 20’ye kadar (20 dahil) sayılardan 3’e tam bölünenleri `continue` ile atla, kalanları `+=` ile topla ve toplamı yazdır (147).',
      starter: 'toplam = 0\nfor i in range(1, 21):\n    # 3’e bölünenleri atla\n    toplam = toplam + i\nprint(toplam)',
      solution: 'toplam = 0\nfor i in range(1, 21):\n    if i % 3 == 0:\n        continue\n    toplam += i\nprint(toplam)',
      hint: 'Döngünün başına if i % 3 == 0: continue yaz; toplama satırını toplam += i yap.',
      check: { output: '147', pattern: ['\\bcontinue\\b', '\\+='] }
    }),
    L({
      title: 'Metin (String) İşlemleri',
      theory: 'Metinler (string) tırnak içine yazılan karakter dizileridir ve tıpkı listeler gibi indekslenir: kelime[0] ilk harfi verir. Metinlerin hazır metotları vardır: upper() tümünü büyük, lower() tümünü küçük harfe çevirir; replace() bir parçayı değiştirir; count() bir parçanın kaç kez geçtiğini sayar. in operatörü bir parçanın metnin içinde olup olmadığını True/False olarak söyler.',
      points: [
        '`len("kod")` → `3` (metnin karakter sayısı).',
        '`"kod".upper()` → `KOD`, `"KOD".lower()` → `kod`.',
        '`"code" in "littlecode"` → `True`.',
        '`"elma".replace("e", "E")` → `Elma`; `"banana".count("a")` → `3`.',
        '`for harf in kelime:` metni harf harf gezer.'
      ],
      tip: 'Metin metotları orijinal metni değiştirmez, yeni bir metin döndürür. Sonucu kullanmak için bir değişkene ata: `ad = ad.upper()`.',
      examples: [
        {
          label: 'Büyük Harf ve Uzunluk',
          desc: 'Metin metotlarıyla temel işlemler.',
          code: 'sehir = "ankara"\nprint(sehir.upper())\nprint(len(sehir))\nprint(sehir[0])',
          result: 'ANKARA\n6\na'
        },
        {
          label: 'Harf Sayma',
          desc: 'Bir harfin kaç kez geçtiğini döngüyle ve count() ile bulma.',
          code: 'kelime = "programlama"\nsayi = 0\nfor harf in kelime:\n    if harf == "a":\n        sayi += 1\nprint("Döngüyle:", sayi)\nprint("count ile:", kelime.count("a"))',
          result: 'Döngüyle: 3\ncount ile: 3'
        },
        {
          label: 'İçerik Kontrolü (in)',
          desc: 'Bir e-posta adresinde @ işareti var mı?',
          code: 'eposta = "ada@littlecode.com.tr"\nif "@" in eposta:\n    print("Geçerli görünüyor")\nelse:\n    print("@ eksik")',
          result: 'Geçerli görünüyor'
        }
      ],
      task: '`kelime = "littlecode"` için sırasıyla: kelimenin büyük harfli hâlini, harf sayısını ve `"code"` parçasının kelimenin içinde olup olmadığını (True/False) yazdır.',
      starter: 'kelime = "littlecode"\n# 1) büyük harf\n# 2) harf sayısı\n# 3) "code" içinde mi?\n',
      solution: 'kelime = "littlecode"\nprint(kelime.upper())\nprint(len(kelime))\nprint("code" in kelime)',
      hint: 'print(kelime.upper()), print(len(kelime)) ve print("code" in kelime) satırlarını yaz.',
      check: { output: 'LITTLECODE\n10\nTrue', pattern: ['\\.upper\\(\\)', 'len\\(', '\\bin\\b'] }
    })
  ], [
    { q: 'Python’da döngünün yalnızca o anki turunu atlayıp sonraki değerle devam etmek için ne kullanılır?', opts: ['break', 'continue', 'pass', 'return'], ans: 1, exp: 'continue o turun kalanını atlar; break ise döngüyü tamamen bitirir.' },
    { q: '`print("code" in "littlecode")` satırının çıktısı nedir?', opts: ['code', '6', 'True', 'False'], ans: 2, exp: 'in operatörü parçanın metnin içinde geçip geçmediğini kontrol eder; "code" geçtiği için True yazdırılır.' }
  ]);

  /* ===================== SQL: +1 ders ===================== */
  add('sql', [
    L({
      title: 'Hepsi Bir Arada: Filtrele, Sırala, Sınırla',
      theory: 'Gerçek hayattaki sorular genellikle birkaç adımlıdır: "Robotik veya Yazılım kulübündeki en başarılı 2 öğrenci kim?" Bunun için WHERE (filtrele), ORDER BY (sırala) ve LIMIT (sınırla) aynı sorguda kullanılır. Yazım sırası sabittir: SELECT → FROM → WHERE → ORDER BY → LIMIT. Veritabanı önce satırları filtreler, sonra sıralar, en son da istenen sayıda satırı alır.',
      points: [
        'Yazım sırası: `SELECT ... FROM ... WHERE ... ORDER BY ... LIMIT ...`',
        '`OR` koşullardan herhangi biri, `AND` hepsi doğruysa satırı alır.',
        '`ORDER BY notu DESC LIMIT 3` en yüksek 3 kaydı getirir.',
        'Metin değerleri tek tırnak içinde yazılır: `kulup = \'Robotik\'`.'
      ],
      tip: 'Uzun sorguları her bölümü ayrı satıra yazarak okunur tut. Önce yalnızca WHERE ile dene, sonuç doğruysa ORDER BY ve LIMIT ekle.',
      examples: [
        {
          label: '10-A’nın En İyi 2 Öğrencisi',
          desc: 'Önce sınıfa göre filtrele, sonra nota göre sırala ve 2 kayıt al.',
          code: "SELECT ad, notu FROM ogrenciler\nWHERE sinif = '10-A'\nORDER BY notu DESC\nLIMIT 2;",
          result: 'ad | notu\nDeniz | 95\nEce | 85'
        },
        {
          label: 'Geçen Öğrenciler (Alfabetik)',
          desc: 'Notu 50 ve üzeri olanları ada göre A’dan Z’ye sırala.',
          code: 'SELECT ad FROM ogrenciler\nWHERE notu >= 50\nORDER BY ad ASC;',
          result: 'ad\nAda\nDeniz\nEce\nKerem\nZeynep'
        }
      ],
      task: "Robotik veya Yazılım kulübündeki öğrencilerden en yüksek notlu 2 kişinin `ad` ve `notu` sütunlarını getir (OR, ORDER BY ... DESC ve LIMIT kullan).",
      starter: 'SELECT ad, notu FROM ogrenciler;',
      solution: "SELECT ad, notu FROM ogrenciler WHERE kulup = 'Robotik' OR kulup = 'Yazılım' ORDER BY notu DESC LIMIT 2;",
      hint: "WHERE kulup = 'Robotik' OR kulup = 'Yazılım' ekle, ardından ORDER BY notu DESC LIMIT 2 yaz.",
      check: { output: 'ad | notu\nDeniz | 95\nEce | 85', pattern: ['\\bWHERE\\b', '\\bOR\\b', '\\bORDER\\s+BY\\b', '\\bLIMIT\\s+2\\b'] }
    })
  ], [
    { q: 'WHERE, ORDER BY ve LIMIT aynı sorguda hangi sırayla yazılır?', opts: ['LIMIT → WHERE → ORDER BY', 'ORDER BY → WHERE → LIMIT', 'WHERE → ORDER BY → LIMIT', 'WHERE → LIMIT → ORDER BY'], ans: 2, exp: 'Doğru sıra SELECT → FROM → WHERE → ORDER BY → LIMIT’tir: önce filtrelenir, sonra sıralanır, en son kayıt sayısı sınırlanır.' }
  ]);

  /* ===================== YAPAY ZEKÂ: +1 ders ===================== */
  add('ai', [
    L({
      title: 'Karar Ağacı ile Sınıflandırma',
      theory: 'Karar ağacı, bir soruyu adım adım evet/hayır sorularına bölen bir modeldir. En üstteki "kök" soru veriyi ikiye ayırır, her dal yeni bir soruyla devam eder ve en alttaki "yapraklar" kararı verir. Makine öğrenmesinde bu sorular veriden otomatik seçilir: model, veriyi en iyi ayıran özelliği (ör. sıcaklık mı, yağmur mu?) bulup en üste koyar. Kodda bir karar ağacı iç içe if/else yapısına benzer.',
      points: [
        'Kök düğüm: ilk ve en ayırt edici soru (ör. `yagmur === true`?).',
        'Dallar: her cevaba göre sorulan yeni sorular.',
        'Yapraklar: modelin verdiği son karar (ör. "Evde kal").',
        'Karar ağaçları kolay yorumlanır: bir kararın nedenini adım adım okuyabilirsin.'
      ],
      tip: 'Çok derin ağaçlar eğitim verisini ezberler (aşırı öğrenme) ve yeni verilerde kötü sonuç verir. Bu yüzden ağacın derinliği genellikle sınırlandırılır.',
      examples: [
        {
          label: 'Bisiklete Binilir mi?',
          desc: 'İki seviyeli basit bir karar ağacı.',
          code: 'function karar(yagmur, sicaklik) {\n  if (yagmur) return "Evde kal";\n  if (sicaklik < 10) return "Mont giy, bin";\n  return "Bisiklete bin";\n}\n\nconsole.log(karar(true, 20));\nconsole.log(karar(false, 5));\nconsole.log(karar(false, 22));',
          result: 'Evde kal\nMont giy, bin\nBisiklete bin'
        },
        {
          label: 'Veri Kümesinde Doğruluk',
          desc: 'Ağacın tahminleri gerçek etiketlerle karşılaştırılır.',
          code: 'const veri = [\n  { yagmur: true, sicaklik: 18, etiket: "Evde kal" },\n  { yagmur: false, sicaklik: 25, etiket: "Bisiklete bin" },\n  { yagmur: false, sicaklik: 4, etiket: "Mont giy, bin" },\n  { yagmur: false, sicaklik: 12, etiket: "Mont giy, bin" }\n];\nconst karar = (y, s) => y ? "Evde kal" : s < 10 ? "Mont giy, bin" : "Bisiklete bin";\nconst dogru = veri.filter(v => karar(v.yagmur, v.sicaklik) === v.etiket).length;\nconsole.log("Doğruluk: " + dogru + "/" + veri.length);',
          result: 'Doğruluk: 3/4'
        }
      ],
      task: '`meyve(agirlik, renk)` karar ağacını yaz: ağırlık 150’den büyükse "Elma", değilse renk "sarı" ise "Limon", değilse "Erik" döndürsün. `meyve(180, "kırmızı")`, `meyve(90, "sarı")` ve `meyve(40, "mor")` sonuçlarını sırayla yazdır.',
      starter: 'function meyve(agirlik, renk) {\n  // karar ağacını if/else ile kur\n}\n\nconsole.log(meyve(180, "kırmızı"));\nconsole.log(meyve(90, "sarı"));\nconsole.log(meyve(40, "mor"));',
      solution: 'function meyve(agirlik, renk) {\n  if (agirlik > 150) return "Elma";\n  if (renk === "sarı") return "Limon";\n  return "Erik";\n}\n\nconsole.log(meyve(180, "kırmızı"));\nconsole.log(meyve(90, "sarı"));\nconsole.log(meyve(40, "mor"));',
      hint: 'Önce if (agirlik > 150) return "Elma"; sonra if (renk === "sarı") return "Limon"; en sonda return "Erik"; yaz.',
      check: { output: 'Elma\nLimon\nErik', pattern: ['function\\s+meyve', '\\bif\\b'] }
    })
  ], [
    { q: 'Bir karar ağacında modelin verdiği son kararlar ağacın neresinde bulunur?', opts: ['Kök düğümde', 'Yapraklarda', 'İlk dalda', 'Ağacın dışında'], ans: 1, exp: 'Kök ilk soruyu sorar, dallar yeni sorularla devam eder; nihai karar en alttaki yapraklarda verilir.' }
  ]);

  /* ===================== HTML: +2 ders ===================== */
  add('html', [
    L({
      title: 'Satır İçi SVG ile Vektör Çizim',
      theory: 'SVG (Scalable Vector Graphics), piksel yerine matematiksel şekillerle (dikdörtgen, daire, çizgi, metin) çizim yapan vektör biçimidir. HTML içine doğrudan <svg viewBox="0 0 200 100"> yazılarak her ekran çözünürlüğünde bulanıklaşmayan ikonlar, logolar ve grafikler üretilir.',
      points: [
        '`viewBox="0 0 200 100"` çizim koordinat sistemini belirler.',
        '`<rect>`, `<circle>`, `<line>` ve `<text>` en temel SVG elemanlarıdır.',
        'Erişilebilirlik için `<svg role="img" aria-label="...">` eklemek ekran okuyuculara çizimi anlatır.',
        'SVG ikonlar harici görsel isteği gerektirmediği için sayfa hızını artırır.'
      ],
      tip: 'Logo ve küçük arayüz simgelerinde PNG/JPG yerine SVG kullanmak hem dosya boyutunu küçültür hem de retina ekranlarda cam gibi net görünür.',
      examples: [
        {
          label: 'LittleCode Rozeti',
          desc: 'Yuvarlak köşeli kare ve ortalanmış metin ile vektör rozet.',
          code: '<svg viewBox="0 0 120 60" width="120" height="60" role="img" aria-label="LittleCode rozeti">\n  <rect width="120" height="60" rx="12" fill="#087f70"/>\n  <text x="60" y="37" text-anchor="middle" fill="#ffffff" font-family="monospace" font-size="18" font-weight="700">&lt;/&gt; LC</text>\n</svg>'
        },
        {
          label: 'Basit Grafik ve Daire',
          desc: 'Arka plan kutusu, iki daire ve başlık metni.',
          code: '<svg viewBox="0 0 180 80" width="180" height="80" role="img" aria-label="İki daire">\n  <rect width="180" height="80" rx="10" fill="#eef6f5"/>\n  <circle cx="55" cy="40" r="22" fill="#0d9d86"/>\n  <circle cx="125" cy="40" r="22" fill="#3c71ce"/>\n</svg>'
        }
      ],
      task: 'viewBox özelliği olan bir <svg> içinde en az bir <rect>, bir <circle> ve bir <text> etiketi oluştur.',
      starter: '<svg viewBox="0 0 160 80" width="160" height="80">\n  <!-- rect, circle ve text ekle -->\n</svg>',
      solution: '<svg viewBox="0 0 160 80" width="160" height="80" role="img" aria-label="LittleCode şekil">\n  <rect width="160" height="80" rx="10" fill="#142b36"/>\n  <circle cx="36" cy="40" r="18" fill="#0d9d86"/>\n  <text x="102" y="45" text-anchor="middle" fill="#ffffff">LittleCode</text>\n</svg>',
      hint: '<svg> içine <rect .../>, <circle .../> ve <text ...>...</text> yerleştir.',
      check: { html: [['svg[viewBox] rect'], ['svg[viewBox] circle'], ['svg[viewBox] text']] }
    }),
    L({
      title: 'Erişilebilirlik (ARIA) ve Klavye Dostu Arayüz',
      theory: 'Erişilebilir web (a11y), görme engelli, ekran okuyucu kullanan veya yalnızca klavyeyle gezinen herkesin siteyi rahatça kullanabilmesini sağlar. Tıklanabilir işlevlerde <div> yerine gerçek <button> kullanmak, simge düğmelerine aria-label vermek ve dinamik durum kutularına role="status" eklemek temel kurallardır.',
      points: [
        'Yalnızca simge içeren düğmelere mutlaka `aria-label="Menüyü aç"` gibi açıklama ekle.',
        '`<nav aria-label="Ana menü">` birden fazla gezinme bölgesini birbirinden ayırır.',
        '`role="status"` dinamik bildirimlerin ekran okuyucuda otomatik okunmasını sağlar.',
        'Gerçek `<button>` ve `<a href>` elemanları `Tab` ve `Enter` tuşlarıyla kendiliğinden çalışır.'
      ],
      tip: 'Bir siteyi klavyeden yalnızca `Tab` tuşuna basarak gezebiliyorsan erişilebilirlikte doğru yoldasın.',
      examples: [
        {
          label: 'Erişilebilir Menü ve Bildirim',
          desc: 'ARIA etiketli gezinme, simge düğmesi ve durum alanı.',
          code: '<nav aria-label="Hızlı menü">\n  <a href="#dersler">Dersler</a> |\n  <a href="#test">Test</a>\n</nav>\n<button type="button" aria-label="Bildirimleri aç">🔔</button>\n<div role="status">Kayıt başarılı.</div>'
        },
        {
          label: 'Formda Yardımcı Açıklama',
          desc: 'label ve aria-describedby ile ilişkili giriş kutusu.',
          code: '<label for="kod">Kullanıcı Kodu</label>\n<input id="kod" type="text" aria-describedby="ipucu">\n<small id="ipucu">En az 4 karakter olmalıdır.</small>'
        }
      ],
      task: 'aria-label taşıyan bir <nav>, aria-label taşıyan bir <button> ve role="status" taşıyan bir durum alanı (<div> veya <p>) oluştur.',
      starter: '<nav>\n  <a href="#ana">Ana Sayfa</a>\n</nav>\n<button type="button">★</button>\n<div>Hazır</div>',
      solution: '<nav aria-label="Ana menü">\n  <a href="#ana">Ana Sayfa</a>\n</nav>\n<button type="button" aria-label="Favorilere ekle">★</button>\n<div role="status">Hazır</div>',
      hint: '<nav aria-label="...">, <button aria-label="..."> ve <div role="status">...</div> kullan.',
      check: { html: [['nav[aria-label]'], ['button[aria-label]'], ['[role="status"]']] }
    })
  ], [
    { q: 'Yalnızca bir simge (ör. 🔍) içeren düğmenin ekran okuyucuda anlaşılması için hangi özellik eklenir?', opts: ['placeholder', 'aria-label', 'border', 'target'], ans: 1, exp: 'aria-label, görsel metni olmayan simge düğmelerine erişilebilir bir ad verir.' },
    { q: 'SVG görsellerin PNG/JPG’ye göre temel avantajı nedir?', opts: ['Sadece siyah-beyazdır', 'Büyütüldüğünde bozulmadan net kalır', 'Sadece videoda çalışır', 'İnternetsiz açılmaz'], ans: 1, exp: 'SVG matematiksel vektörlerden oluştuğu için her ölçekte pikselleşmeden keskin görünür.' }
  ]);

  /* ===================== CSS: +1 ders ===================== */
  add('css', [
    L({
      title: 'Koyu Tema Değişkenleri (data-theme)',
      cssPreview: 'kart',
      theory: 'Modern sitelerde açık ve koyu tema arasında geçiş yapmak için renkler tek tek kurallara sabitlenmez; :root içinde açık tema değişkenleri, [data-theme="dark"] veya @media (prefers-color-scheme: dark) içinde ise koyu tema karşılıkları tanımlanır. Böylece tüm arayüz tek bir nitelik değişimiyle koyu moda geçer.',
      points: [
        '`:root { --yuzey: #ffffff; --metin: #172539; }` açık tema değerlerini belirler.',
        '`@media (prefers-color-scheme: dark)` kullanıcının işletim sistemi tercihini otomatik algılar.',
        'Koyu temada saf siyah (`#000`) yerine koyu lacivert/antrasit (`#0f1c24`) göz yorgunluğunu azaltır.'
      ],
      tip: 'LittleCode’un üst çubuğundaki ☾ Koyu Tema düğmesi de tam olarak `data-theme="dark"` ve CSS değişkenleriyle çalışır.',
      examples: [
        {
          label: 'Koyu Kart Teması',
          desc: 'CSS değişkenleriyle koyu zemin ve yumuşak açık metin.',
          code: ':root {\n  --yuzey: #142632;\n  --metin: #e5f3f0;\n  --vurgu: #46d9be;\n}\n.kart {\n  background: var(--yuzey);\n  color: var(--metin);\n  border: 2px solid var(--vurgu);\n  border-radius: 12px;\n}'
        },
        {
          label: 'Sistem Tercihine Uyum',
          desc: 'prefers-color-scheme medya sorgusu ile otomatik koyu tema.',
          code: ':root { --zemin: #e8f5f2; --yazi: #172539; }\n@media (prefers-color-scheme: dark) {\n  :root { --zemin: #172936; --yazi: #eef7f5; }\n}\n.kart {\n  background: var(--zemin);\n  color: var(--yazi);\n}'
        }
      ],
      task: ':root içinde --yuzey ve --metin değişkenlerini tanımla, @media (prefers-color-scheme: dark) bloğunda bu değişkenleri güncelle ve .kart içinde var(--yuzey) ile var(--metin) kullan.',
      starter: ':root {\n  --yuzey: #eef7f5;\n  --metin: #172539;\n}\n.kart {\n  background: var(--yuzey);\n  color: var(--metin);\n}',
      solution: ':root {\n  --yuzey: #eef7f5;\n  --metin: #172539;\n}\n@media (prefers-color-scheme: dark) {\n  :root {\n    --yuzey: #142632;\n    --metin: #e8f4f2;\n  }\n}\n.kart {\n  background: var(--yuzey);\n  color: var(--metin);\n}',
      hint: '@media (prefers-color-scheme: dark) { :root { --yuzey: #142632; --metin: #e8f4f2; } } ekle.',
      check: { pattern: ['prefers-color-scheme\\s*:\\s*dark', '--yuzey', '--metin', 'var\\(\\s*--yuzey\\s*\\)', 'var\\(\\s*--metin\\s*\\)'] }
    })
  ], [
    { q: 'Kullanıcının işletim sistemindeki koyu tema tercihini algılayan CSS medya sorgusu hangisidir?', opts: ['@media (dark-mode: true)', '@media (prefers-color-scheme: dark)', '@media (theme: night)', '@media (color: black)'], ans: 1, exp: 'prefers-color-scheme: dark medya sorgusu sistem koyu tema modundaysa ilgili stilleri uygular.' }
  ]);

  /* ===================== JAVASCRIPT: +2 ders ===================== */
  add('js', [
    L({
      title: 'Set ve Map ile Benzersiz Veri Yönetimi',
      theory: 'Diziler aynı elemanı birden fazla kez tutabilir. Set ise yalnızca benzersiz (tekrarsız) değerleri saklayan özel bir koleksiyondur; bir dizideki tekrarları [...new Set(dizi)] ile tek satırda temizleyebilirsin. Map ise anahtar-değer eşleşmelerini eklenme sırasıyla ve hızlı arama ile saklar.',
      points: [
        '`const tekil = [...new Set([1, 2, 2, 3])];` → `[1, 2, 3]`.',
        '`set.size` eleman sayısını, `set.has(x)` elemanın varlığını verir.',
        '`const m = new Map(); m.set("html", 12); m.get("html");` → `12`.'
      ],
      tip: 'Büyük listelerde bir elemanın var olup olmadığını ararken `dizi.includes(x)` yerine `set.has(x)` çok daha hızlı çalışır.',
      examples: [
        {
          label: 'Tekrarları Temizleme (Set)',
          desc: 'Etiket listesindeki tekrar eden alanları teke indirir.',
          code: 'const etiketler = ["html", "css", "html", "js", "css"];\nconst benzersiz = [...new Set(etiketler)];\nconsole.log(benzersiz.join(", "));\nconsole.log("Sayı:", benzersiz.length);',
          result: 'html, css, js\nSayı: 3'
        },
        {
          label: 'Map ile Ders Puan Tablosu',
          desc: 'Anahtar-değer çiftleriyle hızlı okuma.',
          code: 'const puanlar = new Map();\npuanlar.set("Ada", 95);\npuanlar.set("Mert", 80);\nconsole.log("Ada:", puanlar.get("Ada"), "Toplam kişi:", puanlar.size);',
          result: 'Ada: 95 Toplam kişi: 2'
        }
      ],
      task: '`const diller = ["py", "js", "py", "sql", "js", "html"];` dizisindeki tekrarları `new Set` ile temizle ve benzersiz eleman sayısını (`size` veya `.length`) yazdır (4).',
      starter: 'const diller = ["py", "js", "py", "sql", "js", "html"];\n// new Set kullanarak benzersiz sayıyı yazdır\n',
      solution: 'const diller = ["py", "js", "py", "sql", "js", "html"];\nconst tekil = new Set(diller);\nconsole.log(tekil.size);',
      hint: 'new Set(diller).size yaz.',
      check: { output: '4', pattern: ['new\\s+Set\\('] }
    }),
    L({
      title: 'JSON Ayrıştırma ve Güvenli Veri Dönüşümü',
      theory: 'Web uygulamaları sunucularla ve yapay zekâ API’leriyle neredeyse her zaman JSON (JavaScript Object Notation) biçiminde konuşur. JSON.parse(metin) gelen JSON metnini kullanılabilir JavaScript nesnesine/dizisine çevirir; hatalı metin olasılığına karşı try/catch içinde çalıştırılır.',
      points: [
        'JSON’da anahtar adları her zaman çift tırnak (`"ad"`) içinde olmalıdır.',
        '`JSON.parse(metin)` → nesne; `JSON.stringify(nesne, null, 2)` → girintili okunaklı JSON metni.',
        'API veya yapay zekâ modelinden gelen yapısal çıktıları doğrulamadan kullanma.'
      ],
      tip: 'JSON’da son elemandan sonra fazladan virgül (trailing comma) bırakmak `JSON.parse` hatasına yol açar.',
      examples: [
        {
          label: 'JSON’dan Rapor Üretme',
          desc: 'JSON metnini ayrıştırıp alanlarını okur.',
          code: 'const yanit = \'{"kurs":"LittleCode","ders":136,"aktif":true}\';\nconst veri = JSON.parse(yanit);\nconsole.log(`${veri.kurs}: ${veri.ders} ders`);',
          result: 'LittleCode: 136 ders'
        },
        {
          label: 'Dizi JSON’u ve Toplam',
          desc: 'Ürün listesini ayrıştırıp toplam tutarı hesaplar.',
          code: 'const raw = \'[{"ad":"Kalem","fiyat":20},{"ad":"Defter","fiyat":45}]\';\nconst sepet = JSON.parse(raw);\nconst top = sepet.reduce((a, u) => a + u.fiyat, 0);\nconsole.log("Toplam:", top);',
          result: 'Toplam: 65'
        }
      ],
      task: 'Verilen `jsonMetin` dizisini `JSON.parse` ile ayrıştır ve tüm öğrencilerin `xp` değerlerinin toplamını yazdır (275).',
      starter: 'const jsonMetin = \'[{"ad":"Ada","xp":125},{"ad":"Deniz","xp":150}]\';\n// JSON.parse ile ayrıştırıp toplam xp yazdır\n',
      solution: 'const jsonMetin = \'[{"ad":"Ada","xp":125},{"ad":"Deniz","xp":150}]\';\nconst liste = JSON.parse(jsonMetin);\nconst toplam = liste.reduce((t, o) => t + o.xp, 0);\nconsole.log(toplam);',
      hint: 'JSON.parse(jsonMetin) ile diziye çevir, sonra reduce veya döngü ile xp değerlerini topla.',
      check: { output: '275', pattern: ['JSON\\.parse\\('] }
    })
  ], [
    { q: 'Bir dizideki tekrarlayan elemanları kaldırmak için hangi JavaScript yapısı en pratiktir?', opts: ['new Date()', 'new Set()', 'Math.random()', 'Number()'], ans: 1, exp: 'Set yalnızca benzersiz değerleri saklar; [...new Set(dizi)] tekrarları tek satırda temizler.' },
    { q: 'API’den gelen JSON metnini JavaScript nesnesine dönüştüren yöntem hangisidir?', opts: ['JSON.stringify()', 'JSON.parse()', 'Object.keys()', 'String.split()'], ans: 1, exp: 'JSON.parse() metni nesneye çevirir; JSON.stringify() ise tersini yapar.' }
  ]);

  /* ===================== PYTHON: +2 ders ===================== */
  add('python', [
    L({
      title: 'Sıralama (sorted) ve Negatif İndeks',
      theory: 'Python’da listelerdeki son elemana ulaşmak için uzunluğu hesaplamaya gerek yoktur: liste[-1] her zaman son elemanı, liste[-2] sondan ikinciyi verir. sorted(liste) ise orijinal listeyi bozmadan küçükten büyüğe sıralı yeni bir liste döndürür.',
      points: [
        '`notlar[-1]` son elemanı verir (`notlar[len(notlar) - 1]` ile aynıdır).',
        '`sirali = sorted(notlar)` orijinal listeyi değiştirmeden sıralı kopya üretir.',
        'Sıralı listenin `sirali[0]` elemanı en küçük, `sirali[-1]` elemanı en büyük değerdir.'
      ],
      tip: 'Sıralı bir listede ortanca (medyan) veya en yüksek değeri almak için negatif indeks çok temiz bir yazım sunar.',
      examples: [
        {
          label: 'En Küçük ve En Büyük',
          desc: 'sorted() ve negatif indeksle uç değerleri alma.',
          code: 'puanlar = [72, 95, 60, 88]\nsirali = sorted(puanlar)\nprint("Sıralı:", sirali)\nprint("En düşük:", sirali[0])\nprint("En yüksek:", sirali[-1])',
          result: 'Sıralı: [60, 72, 88, 95]\nEn düşük: 60\nEn yüksek: 95'
        },
        {
          label: 'Sondan İkinci Değer',
          desc: 'Gümüş madalya (ikinci en yüksek) skorunu bulma.',
          code: 'skorlar = [40, 100, 85, 92]\nsirali = sorted(skorlar)\nprint("İkinci en yüksek:", sirali[-2])',
          result: 'İkinci en yüksek: 92'
        }
      ],
      task: '`notlar = [65, 92, 48, 84, 77]` listesini `sorted()` ile sırala ve sırasıyla en düşük (`[0]`) ile en yüksek (`[-1]`) notu yazdır (48 ve 92).',
      starter: 'notlar = [65, 92, 48, 84, 77]\n# sorted() ve negatif indeks kullan\n',
      solution: 'notlar = [65, 92, 48, 84, 77]\nsirali = sorted(notlar)\nprint(sirali[0])\nprint(sirali[-1])',
      hint: 'sirali = sorted(notlar) yaz; ardından print(sirali[0]) ve print(sirali[-1]) ekle.',
      check: { output: '48\n92', pattern: ['sorted\\(', '\\[-1\\]'] }
    }),
    L({
      title: 'Metin Bölme (split), Birleştirme (join) ve Biçimleme',
      theory: 'Veri işlemede metinleri parçalara ayırmak ve tekrar birleştirmek çok yaygındır. metin.split(",") virgülle ayrılmış metni listeye böler; " - ".join(liste) liste elemanlarını araya ayırıcı koyarak tek metne çevirir. f"{deger:.2f}" ise ondalıklı sayıyı tam 2 basamakla biçimler.',
      points: [
        '`"a,b,c".split(",")` → `[\'a\', \'b\', \'c\']`.',
        '`" | ".join(["HTML", "CSS"])` → `"HTML | CSS"`.',
        '`f"{ortalama:.2f}"` örneğin `83.3333` değerini `"83.33"` olarak yazar.',
        '`.strip()` metnin başındaki ve sonundaki gereksiz boşlukları temizler.'
      ],
      tip: 'CSV dosyalarındaki her satır aslında virgül veya noktalı virgülle ayrılmış metindir; `split(";")` ile kolayca sütunlara ayrılır.',
      examples: [
        {
          label: 'CSV Satırını Parçalama',
          desc: 'Virgüllü ders listesini bölüp tire ile yeniden birleştirir.',
          code: 'satir = "HTML,CSS,Python,SQL"\ndersler = satir.split(",")\nprint("Ders sayısı:", len(dersler))\nprint(" - ".join(dersler))',
          result: 'Ders sayısı: 4\nHTML - CSS - Python - SQL'
        },
        {
          label: 'Ondalık Biçimleme (:.2f)',
          desc: 'Üç sınavın ortalamasını iki ondalık basamakla yazdırma.',
          code: 'ort = (80 + 85 + 90) / 3\nprint(f"Ortalama: {ort:.2f}")',
          result: 'Ortalama: 85.00'
        }
      ],
      task: '`veri = "Python;Arduino;SQL;Yapay Zeka"` metnini `;` ile `split` et, eleman sayısını (`4`) ve `" | ".join(...)` ile birleştirilmiş hâlini yazdır.',
      starter: 'veri = "Python;Arduino;SQL;Yapay Zeka"\n# split ve join kullanarak yazdır\n',
      solution: 'veri = "Python;Arduino;SQL;Yapay Zeka"\nparcalar = veri.split(";")\nprint(len(parcalar))\nprint(" | ".join(parcalar))',
      hint: 'parcalar = veri.split(";") ardından print(len(parcalar)) ve print(" | ".join(parcalar)) yaz.',
      check: { output: '4\nPython | Arduino | SQL | Yapay Zeka', pattern: ['\\.split\\(', '\\.join\\('] }
    })
  ], [
    { q: 'Python’da `liste[-1]` ifadesi hangi elemanı verir?', opts: ['İlk elemanı', 'Son elemanı', 'Hata verir', 'Liste uzunluğunu'], ans: 1, exp: 'Negatif indeksler sondan sayar: -1 son eleman, -2 sondan ikinci elemandır.' },
    { q: '`"A,B,C".split(",")` işleminin sonucu nedir?', opts: ['"ABC"', '[\'A\', \'B\', \'C\']', '3', '"A B C"'], ans: 1, exp: 'split(",") metni her virgülden bölerek üç elemanlı bir liste döndürür.' }
  ]);

  /* ===================== ARDUINO: +1 ders ===================== */
  add('arduino', [
    L({
      title: 'Trafik Lambası Zamanlama Sırası',
      theory: 'Birden fazla çıkışı sırayla kontrol etmek gömülü sistemlerde zamanlama (sequencing) mantığının temelidir. Bir trafik lambasında Kırmızı (pin 11), Sarı (pin 12) ve Yeşil (pin 13) pinleri setup() içinde OUTPUT yapılır; loop() içinde biri yanarken diğerleri söndürülür ve seri monitöre durum raporu yazılır.',
      points: [
        'Her LED kendi pinine ve kendi 220Ω direncine bağlanır.',
        'Yeni ışığı yakmadan önce önceki ışığı `LOW` yapmak aynı anda iki ışığın yanmasını engeller.',
        '`Serial.println()` ile gerçek zamanlı faz geçişlerini takip edebilirsin.'
      ],
      tip: 'Gerçek projelerde sabit pin numaralarını en üstte `const int YESIL = 13;` şeklinde adlandırmak kablo değişikliklerini kolaylaştırır.',
      examples: [
        {
          label: 'Yeşil Faz Geçişi',
          desc: 'Kırmızı ve sarı kapalı, yeşil (13) açık ve seri log aktif.',
          code: 'void setup() {\n  pinMode(11, OUTPUT);\n  pinMode(12, OUTPUT);\n  pinMode(13, OUTPUT);\n  Serial.begin(9600);\n  digitalWrite(11, LOW);\n  digitalWrite(12, LOW);\n  digitalWrite(13, HIGH);\n  Serial.println("YESIL: Gec");\n}\nvoid loop() {}',
          result: 'YESIL: Gec'
        }
      ],
      task: 'Pin 11, 12 ve 13’ü OUTPUT yap; 11 ve 12’yi LOW, 13’ü HIGH yapıp 9600 baud seri monitöre "TRAFIK: YESIL" yazdır.',
      starter: 'void setup() {\n  pinMode(13, OUTPUT);\n  Serial.begin(9600);\n  digitalWrite(13, LOW);\n  Serial.println("Bekliyor");\n}\nvoid loop() {}',
      solution: 'void setup() {\n  pinMode(11, OUTPUT);\n  pinMode(12, OUTPUT);\n  pinMode(13, OUTPUT);\n  Serial.begin(9600);\n  digitalWrite(11, LOW);\n  digitalWrite(12, LOW);\n  digitalWrite(13, HIGH);\n  Serial.println("TRAFIK: YESIL");\n}\nvoid loop() {}',
      hint: 'pinMode(11, OUTPUT), pinMode(12, OUTPUT), pinMode(13, OUTPUT), digitalWrite(13, HIGH) ve Serial.println("TRAFIK: YESIL") yaz.',
      check: { pattern: ['pinMode\\(\\s*11\\s*,\\s*OUTPUT\\s*\\)', 'pinMode\\(\\s*12\\s*,\\s*OUTPUT\\s*\\)', 'digitalWrite\\(\\s*13\\s*,\\s*HIGH\\s*\\)', 'Serial\\.println\\(\\s*"TRAFIK: YESIL"\\s*\\)'] }
    })
  ], [
    { q: 'Trafik lambası devresinde yeni LED’i yakarken önceki LED’in sönmesi için ne yapılır?', opts: ['pinMode(pin, INPUT)', 'digitalWrite(oncekiPin, LOW)', 'Serial.end()', 'analogRead(pin)'], ans: 1, exp: 'Önceki pin digitalWrite(..., LOW) ile kapatılarak yalnızca aktif fazın yanması sağlanır.' }
  ]);

  /* ===================== ESP32: +1 ders ===================== */
  add('esp', [
    L({
      title: 'Akıllı Sera: Wi-Fi + Sensör Mimarisi',
      theory: 'Gerçek bir IoT cihazında ağ bağlantısı ve sensör okuma birlikte tasarlanır: setup() içinde 115200 baud seri iletişim başlatılır, WiFi.mode(WIFI_STA) ile istasyon modu açılır ve ağa bağlanılır. Bu derste akıllı sera düğümünün ağ yapılandırmasını kuruyoruz.',
      points: [
        'IoT düğümlerinde ağ adı (SSID) ve sensör aralığı proje başına sabitlenir.',
        'Bağlantı koptuğunda otomatik yeniden bağlanma (reconnect) gerçek sahada kritik önem taşır.'
      ],
      tip: 'Sensör verilerini her milisaniye değil belirli aralıklarla (ör. 5–60 saniyede bir) göndermek pil ve sunucu kotasından tasarruf sağlar.',
      examples: [
        {
          label: 'Akıllı Sera İstasyon Bağlantısı',
          desc: '115200 baud log + WIFI_STA bağlantısı.',
          code: '#include <WiFi.h>\nvoid setup() {\n  Serial.begin(115200);\n  WiFi.mode(WIFI_STA);\n  WiFi.begin("SeraIoT", "demo1234");\n}\nvoid loop() {}',
          result: 'İstasyon modu • SeraIoT'
        }
      ],
      task: '115200 baud seri iletişimi aç, WiFi.mode(WIFI_STA) ayarla ve "AkilliSera" ağına bağlanma komutunu yaz.',
      starter: '#include <WiFi.h>\nvoid setup() {\n  Serial.begin(115200);\n  WiFi.mode(WIFI_STA);\n  WiFi.begin("Demo", "demo1234");\n}\nvoid loop() {}',
      solution: '#include <WiFi.h>\nvoid setup() {\n  Serial.begin(115200);\n  WiFi.mode(WIFI_STA);\n  WiFi.begin("AkilliSera", "demo1234");\n}\nvoid loop() {}',
      hint: 'WiFi.begin("AkilliSera", "demo1234"); yaz.',
      check: { output: 'İstasyon modu • AkilliSera', pattern: ['Serial\\.begin\\(\\s*115200\\s*\\)', 'WiFi\\.mode\\(\\s*WIFI_STA\\s*\\)'] }
    })
  ], [
    { q: 'Pille çalışan bir ESP32 IoT sensöründe enerji tasarrufu için veriler nasıl gönderilmelidir?', opts: ['Her 1 milisaniyede bir', 'Belirli periyotlarla ve derin uyku (Deep Sleep) kullanarak', 'LED’i sürekli açık tutarak', 'Seri hızını 300 baud yaparak'], ans: 1, exp: 'Deep Sleep ve periyodik ölçüm ESP32’nin pil ömrünü saatlerden aylara çıkarabilir.' }
  ]);

  /* ===================== SQL: +1 ders ===================== */
  add('sql', [
    L({
      title: 'BETWEEN, MIN ve MAX ile Aralık Analizi',
      theory: 'Bir sayısal değerin iki sınır arasında olup olmadığını kontrol ederken >= ve <= yazmak yerine BETWEEN alt AND ust ifadesi kullanılır (her iki sınır da dahildir). MIN() ve MAX() ise filtrelenmiş grubun en düşük ve en yüksek değerlerini tek sorguda özetler.',
      points: [
        '`WHERE notu BETWEEN 70 AND 90` ifadesi `notu >= 70 AND notu <= 90` ile eşdeğerdir.',
        '`SELECT MIN(notu), MAX(notu) FROM ogrenciler;` tablonun en düşük ve en yüksek notunu tek satırda getirir.',
        'Aralık sorguları not dağılımı, yaş grubu ve fiyat filtresi için idealdir.'
      ],
      tip: 'BETWEEN kullanırken her zaman önce küçük değeri, sonra büyük değeri yaz (`BETWEEN 60 AND 85`).',
      examples: [
        {
          label: '70–90 Arası Notlar',
          desc: 'BETWEEN ile aralıktaki öğrencileri sıralı getirir.',
          code: 'SELECT ad, notu FROM ogrenciler\nWHERE notu BETWEEN 70 AND 90\nORDER BY notu DESC;',
          result: 'ad | notu\nAda | 90\nEce | 85\nKerem | 70'
        },
        {
          label: 'En Düşük ve En Yüksek Not',
          desc: 'İki toplama fonksiyonunu aynı sorguda kullanma.',
          code: 'SELECT MIN(notu), MAX(notu) FROM ogrenciler;',
          result: 'MIN(notu) | MAX(notu)\n45 | 95'
        }
      ],
      task: '`BETWEEN` kullanarak notu 65 ile 85 arasında (dahil) olan öğrencilerin `ad` ve `notu` sütunlarını nota göre yüksekten düşüğe (`ORDER BY notu DESC`) getir.',
      starter: 'SELECT ad, notu FROM ogrenciler;',
      solution: 'SELECT ad, notu FROM ogrenciler WHERE notu BETWEEN 65 AND 85 ORDER BY notu DESC;',
      hint: 'WHERE notu BETWEEN 65 AND 85 ORDER BY notu DESC; yaz.',
      check: { output: 'ad | notu\nEce | 85\nKerem | 70\nZeynep | 65', pattern: ['\\bBETWEEN\\s+65\\s+AND\\s+85\\b', 'ORDER\\s+BY\\s+notu\\s+DESC'] }
    })
  ], [
    { q: 'SQL’de `WHERE notu BETWEEN 70 AND 90` sorgusu 70 ve 90 değerlerini dahil eder mi?', opts: ['İkisini de hariç tutar', 'Sadece 70’i dahil eder', 'Her iki sınırı da dahil eder', 'Sadece 90’ı dahil eder'], ans: 2, exp: 'SQL BETWEEN operatörü başlangıç ve bitiş sınırlarının ikisini de kapsar (>= 70 AND <= 90).' }
  ]);

  /* ===================== YAPAY ZEKÂ: +5 ders (Yeni Araçlar, MCP, Opus Film & Oyun!) ===================== */
  add('ai', [
    L({
      title: 'Güncel Yapay Zekâ Ekosistemi (2026): Çok Modlu Araçlar',
      theory: 'Modern yapay zekâ artık yalnızca metin üreten sohbet botlarından ibaret değildir. 2026 itibarıyla iş akışları uzmanlaşmış araçların birlikte çalışmasına dayanır: Claude Opus ve Gemini gibi öncü modeller akıl yürütme, uzun bağlam ve ajantik kodlamada; Google Veo 3.1, Kling ve Runway Gen-4 video üretiminde; ses modelleri (ör. ElevenLabs / yerel sesli video) dublaj ve müzikte; MCP ise tüm bu araçları bağlayan ortak standartta kullanılır. Doğru aracı doğru göreve seçmek en temel yapay zekâ okuryazarlığıdır.',
      points: [
        '**Akıl Yürütme & Ajantik Kodlama:** Anthropic **Claude Opus** (yüksek uzamsal muhakeme, uzun kod tabanları, oyun/simülasyon kodu) ve **Claude Code / Cursor / Antigravity**.',
        '**Video Üretimi:** **Google Veo 3.1** (doğal ses + çoklu referans görsel), **Kling 3.0+** (çoklu çekim storyboard ve diyalog senkronu), **Runway Gen-4** (kamera ve kurgu kontrolü), **Seedance** (uzun planlar).',
        '**Önemli Not:** Tek bir model her şeyi doğrudan yapmaz; örneğin Claude Opus ham MP4 piksel üretmez, ancak senaryo, video prompt’ları ve kurgu/simülasyon kodunu üstlenir.',
        '*(Varsayım: Bu tarayıcı editörü gerçek bulut API’sine bağlanmaz; araç seçim mantığını yerel JavaScript ile simüle eder.)*'
      ],
      tip: 'Üretken YZ projelerinde “tek promptla her şey” yerine **boruhane (pipeline)** kur: Metin/Kod (LLM) → Görsel/Video Üreteci → Ses/Kurgu.',
      examples: [
        {
          label: 'Göreve Göre YZ Aracı Seçici',
          desc: 'Farklı üretim adımlarını en uygun uzman araca yönlendirir.',
          code: 'function aracSec(gorev) {\n  const tablo = {\n    kod: "Claude Opus / Ajantik IDE",\n    video: "Google Veo 3.1 / Runway Gen-4 / Kling",\n    baglanti: "MCP (Model Context Protocol)",\n    oyunKodu: "Claude Opus (HTML5 Canvas / Three.js)"\n  };\n  return tablo[gorev] || "Genel Amaçlı LLM";\n}\nconsole.log("Kod:", aracSec("kod"));\nconsole.log("Video:", aracSec("video"));',
          result: 'Kod: Claude Opus / Ajantik IDE\nVideo: Google Veo 3.1 / Runway Gen-4 / Kling'
        },
        {
          label: 'Çok Modlu Üretim Hattı Maliyet/Süre Özeti',
          desc: 'Bir kısa film projesindeki 3 uzman katmanı listeler.',
          code: 'const hat = [\n  { adim: "Senaryo & Shot-List", arac: "Claude Opus", dk: 15 },\n  { adim: "Video Klip Üretimi", arac: "Veo 3.1 / Kling", dk: 25 },\n  { adim: "Kurgu & Altyazı Kodu", arac: "Opus + FFmpeg", dk: 10 }\n];\nconst toplamDk = hat.reduce((t, a) => t + a.dk, 0);\nconsole.log("Toplam prototip süresi:", toplamDk, "dk");',
          result: 'Toplam prototip süresi: 50 dk'
        }
      ],
      task: 'Aşağıdaki `aracOner(tur)` fonksiyonunu tamamla: `"video"` için `"Veo 3.1"`, `"kod"` için `"Claude Opus"`, `"protokol"` için `"MCP"` döndürsün; üç çağrının sonucunu alt alta yazdır.',
      starter: 'function aracOner(tur) {\n  if (tur === "video") return "Veo 3.1";\n  // "kod" ve "protokol" durumlarını ekle\n  return "Diğer";\n}\nconsole.log(aracOner("video"));\nconsole.log(aracOner("kod"));\nconsole.log(aracOner("protokol"));',
      solution: 'function aracOner(tur) {\n  if (tur === "video") return "Veo 3.1";\n  if (tur === "kod") return "Claude Opus";\n  if (tur === "protokol") return "MCP";\n  return "Diğer";\n}\nconsole.log(aracOner("video"));\nconsole.log(aracOner("kod"));\nconsole.log(aracOner("protokol"));',
      hint: 'if (tur === "kod") return "Claude Opus"; ve if (tur === "protokol") return "MCP"; satırlarını ekle.',
      check: { output: 'Veo 3.1\nClaude Opus\nMCP', pattern: ['Claude Opus', 'MCP'] }
    }),
    L({
      title: 'Prompt Mühendisliği ve Yapısal JSON Çıktı',
      theory: 'Büyük dil modellerinden (LLM) tutarlı ve üretime uygun sonuç almanın anahtarı belirsiz cümleler yerine yapılandırılmış prompt tasarlamaktır. Etkili bir prompt 4 parçadan oluşur: Rol (kim gibi davranacak), Bağlam (hedef kitle/proje), Kısıtlar (süre, ton, yapılmayacaklar) ve Çıktı Şeması (ör. geçerli JSON).',
      points: [
        'Belirsiz prompt: `"Bana oyun fikri ver."` → dağınık ve genel yanıt.',
        'Yapısal prompt: Rol + hedef kitle + teknik kısıt + kesin JSON alanları (`baslik`, `tur`, `mekanik`).',
        'Model çıktısı yazılımda kullanılacaksa mutlaka şema alanlarını (ör. zorunlu anahtarlar) kodla doğrula.'
      ],
      tip: 'İyi bir prompta 1–2 küçük örnek eklemek (Few-Shot Prompting) modelin istediğin biçime uymasını dramatik biçimde artırır.',
      examples: [
        {
          label: 'Prompt Şablonu Oluşturucu',
          desc: 'Rol, görev, kısıt ve biçimden temiz bir sistem promptu üretir.',
          code: 'function promptKur(rol, gorev, kisit, bicim) {\n  return `ROL: ${rol}\\nGÖREV: ${gorev}\\nKISIT: ${kisit}\\nÇIKTI: ${bicim}`;\n}\nconsole.log(promptKur("Oyun Tasarımcısı", "2B uzay oyunu GDD yaz", "Tek ekran, 60 FPS", "JSON"));',
          result: 'ROL: Oyun Tasarımcısı\nGÖREV: 2B uzay oyunu GDD yaz\nKISIT: Tek ekran, 60 FPS\nÇIKTI: JSON'
        },
        {
          label: 'Yapısal JSON Çıktı Doğrulayıcı',
          desc: 'Modelden gelen JSON yanıtında zorunlu alanları denetler.',
          code: 'const cikti = { baslik: "Yıldız Kuryesi", sahneSayisi: 4, sureSn: 24 };\nconst zorunlu = ["baslik", "sahneSayisi", "sureSn"];\nconst tam = zorunlu.every(k => k in cikti);\nconsole.log(tam ? "Şema Geçerli" : "Eksik Alan");',
          result: 'Şema Geçerli'
        }
      ],
      task: 'Verilen `promptPuanla(p)` fonksiyonunu kullanarak `{ rol: true, baglam: true, kisit: true, format: true }` nesnesinin toplam puanını (100) hesapla ve `"Skor: 100"` yazdır.',
      starter: 'function promptPuanla(p) {\n  return (p.rol ? 25 : 0) + (p.baglam ? 25 : 0) + (p.kisit ? 25 : 0) + (p.format ? 25 : 0);\n}\nconst benimPrompt = { rol: true, baglam: true, kisit: false, format: false };\nconsole.log("Skor:", promptPuanla(benimPrompt));',
      solution: 'function promptPuanla(p) {\n  return (p.rol ? 25 : 0) + (p.baglam ? 25 : 0) + (p.kisit ? 25 : 0) + (p.format ? 25 : 0);\n}\nconst benimPrompt = { rol: true, baglam: true, kisit: true, format: true };\nconsole.log("Skor:", promptPuanla(benimPrompt));',
      hint: 'kisit: true ve format: true yap.',
      check: { output: 'Skor: 100' }
    }),
    L({
      title: 'MCP (Model Context Protocol) ve Araç Kullanan Ajanlar',
      theory: 'Model Context Protocol (MCP), yapay zekâ modellerinin harici araçlara, veritabanlarına, dosya sistemlerine ve GitHub gibi servislere ortak bir standartla bağlanmasını sağlayan açık protokoldür ("YZ sistemlerinin USB-C’si"). Eskiden her model için ayrı entegrasyon yazılırdı; MCP ile bir kez yazılan sunucu tüm uyumlu ajanlarla çalışır.',
      points: [
        'Ajan akışı: **Keşif** (`tools/list`) → **Planlama** → **İzin / Güvenlik Denetimi** → **Araç Çağrısı** (`tools/call`) → **Doğrulama**.',
        'Güvenlik kuralı: Okuma araçları (ör. `db.read`) düşük risklidir; yazma/silme araçları (`db.delete`, `git.push`) mutlaka kullanıcı onayı gerektirir.',
        'Bu sayede ajanlar yalnızca metin önermekle kalmaz, kontrollü biçimde gerçek işleri tamamlar.'
      ],
      tip: 'MCP araçlarına her zaman "en az yetki" (least privilege) ilkesiyle yalnızca ihtiyaç duydukları izinleri ver.',
      examples: [
        {
          label: 'MCP Araç Güvenlik Kapısı',
          desc: 'Bir ajan çağrısının otomatik mi çalışacağını yoksa onay mı isteyeceğini belirler.',
          code: 'const araclar = {\n  "docs.search": { risk: "dusuk" },\n  "db.migrate": { risk: "yuksek" },\n  "github.push": { risk: "yuksek" }\n};\nfunction izinKontrol(ad, kullaniciOnayi) {\n  const a = araclar[ad];\n  if (!a) return "RED: Bilinmeyen araç";\n  if (a.risk === "yuksek" && !kullaniciOnayi) return "ONAY GEREKLİ";\n  return "İZİN VERİLDİ";\n}\nconsole.log(izinKontrol("docs.search", false));\nconsole.log(izinKontrol("github.push", false));\nconsole.log(izinKontrol("github.push", true));',
          result: 'İZİN VERİLDİ\nONAY GEREKLİ\nİZİN VERİLDİ'
        }
      ],
      task: '`mcpYonlendir(arac, onay)` fonksiyonunda `arac === "db.delete"` ve `!onay` ise `"ENGEL: Onay gerekli"`, aksi halde `"ÇALIŞTIRILDI: " + arac` döndür. Önce `mcpYonlendir("db.delete", false)`, sonra `mcpYonlendir("db.read", false)` çıktısını yazdır.',
      starter: 'function mcpYonlendir(arac, onay) {\n  // Yüksek riskli db.delete için onay denetimi yaz\n  return "ÇALIŞTIRILDI: " + arac;\n}\nconsole.log(mcpYonlendir("db.delete", false));\nconsole.log(mcpYonlendir("db.read", false));',
      solution: 'function mcpYonlendir(arac, onay) {\n  if (arac === "db.delete" && !onay) return "ENGEL: Onay gerekli";\n  return "ÇALIŞTIRILDI: " + arac;\n}\nconsole.log(mcpYonlendir("db.delete", false));\nconsole.log(mcpYonlendir("db.read", false));',
      hint: 'if (arac === "db.delete" && !onay) return "ENGEL: Onay gerekli"; satırını ekle.',
      check: { output: 'ENGEL: Onay gerekli\nÇALIŞTIRILDI: db.read', pattern: ['\\bif\\s*\\('] }
    }),
    L({
      title: 'Claude Opus ile Film Üretimi: Senaryo, Shot-List ve Video Orkestrasyonu',
      theory: 'Claude Opus doğrudan ham MP4 piksel üreten bir text-to-video modeli değildir; ancak modern yapay zekâ film üretiminde "yönetmen, senarist ve teknik yapımcı" rolünü üstlenir. Opus ile 3 aşamalı gerçekçi bir film hattı kurulur: (1) Senaryo kırılımı ve tutarlı karakter rehberi, (2) Google Veo 3.1 / Kling / Runway Gen-4 için sahne bazlı kamera-ışık-ses prompt’ları (Shot-List JSON), (3) FFmpeg kurgu/altyazı veya Blender/Canvas prosedürel animasyon betikleri.',
      points: [
        '**Doğrulanmış Sınır:** Claude Opus piksel video karelerini doğrudan üretmez; metin, JSON planı, video prompt’u, Blender Python ve FFmpeg kurgu kodu üretir.',
        '**Devamlılık (Consistency):** Her sahne prompt’unda aynı karakter tarifi, lens (`35mm`) ve renk paletini korumak sahneler arası görsel kopukluğu önler.',
        '**Otomasyon:** Opus’un ürettiği `shotlist.json` hem video API’sine hem de FFmpeg birleştirme komutuna doğrudan girdi olur.',
        'Bu konunun canlı Hikâye Tahtası (Animatic) ve FFmpeg üreticisini **Yapay Zekâ Stüdyosu Pro** sayfasında interaktif olarak deneyebilirsin!'
      ],
      tip: 'Video modellerine tek bir 60 saniyelik komut vermek yerine Opus’a filmi 4–8 saniyelik net çekimlere (shot) böldür; kalite katlanarak artar.',
      examples: [
        {
          label: 'Opus Shot-List → Veo/Runway Prompt Derleyici',
          desc: 'Yapısal sahne planından tutarlı video prompt’ları ve toplam süre üretir.',
          code: 'const stil = "sinematik 35mm, yağmurlu neon İstanbul, yumuşak teal-amber ışık";\nconst sahneler = [\n  { no: 1, sure: 6, kamera: "geniş drone çekimi", eylem: "küçük bir robot ışıklı ara sokakta yürür" },\n  { no: 2, sure: 5, kamera: "yakın plan 50mm", eylem: "robotun merceğinde yağmur damlaları parlar" }\n];\nconst toplam = sahneler.reduce((t, s) => t + s.sure, 0);\nfor (const s of sahneler) {\n  console.log(`Sahne ${s.no} (${s.sure}s): ${s.kamera}, ${s.eylem}, ${stil}`);\n}\nconsole.log("Toplam süre:", toplam + "s");',
          result: 'Sahne 1 (6s): geniş drone çekimi, küçük bir robot ışıklı ara sokakta yürür, sinematik 35mm, yağmurlu neon İstanbul, yumuşak teal-amber ışık\nSahne 2 (5s): yakın plan 50mm, robotun merceğinde yağmur damlaları parlar, sinematik 35mm, yağmurlu neon İstanbul, yumuşak teal-amber ışık\nToplam süre: 11s'
        },
        {
          label: 'Opus Tarafından Üretilen FFmpeg Kurgu Komutu',
          desc: 'Klip dosyalarını tek filmde birleştiren gerçek FFmpeg komut taslağı.',
          code: 'const klipler = ["sahne1.mp4", "sahne2.mp4", "sahne3.mp4"];\nconst liste = klipler.map(k => `file \'${k}\'`).join("\\n");\nconsole.log(liste);\nconsole.log("ffmpeg -f concat -safe 0 -i liste.txt -c copy final_film.mp4");',
          result: "file 'sahne1.mp4'\nfile 'sahne2.mp4'\nfile 'sahne3.mp4'\nffmpeg -f concat -safe 0 -i liste.txt -c copy final_film.mp4"
        }
      ],
      task: '3 sahneli bir kısa film planında (`sure: 6`, `sure: 8`, `sure: 6`) toplam süreyi hesapla ve `"3 sahne - 20s"` çıktısını yazdır.',
      starter: 'const sahneler = [\n  { no: 1, sure: 6, kamera: "Geniş" },\n  { no: 2, sure: 5, kamera: "Orta" }\n];\nconst toplam = sahneler.reduce((t, s) => t + s.sure, 0);\nconsole.log(`${sahneler.length} sahne - ${toplam}s`);',
      solution: 'const sahneler = [\n  { no: 1, sure: 6, kamera: "Geniş" },\n  { no: 2, sure: 8, kamera: "Orta" },\n  { no: 3, sure: 6, kamera: "Yakın" }\n];\nconst toplam = sahneler.reduce((t, s) => t + s.sure, 0);\nconsole.log(`${sahneler.length} sahne - ${toplam}s`);',
      hint: '2. sahneyi 8s yap ve 6s süreli 3. sahneyi ekle.',
      check: { output: '3 sahne - 20s' }
    }),
    L({
      title: 'Claude Opus ile Oyun Üretimi: GDD, Fizik Döngüsü ve Denge',
      theory: 'Claude Opus’un güçlü uzamsal muhakeme ve uzun bağlamlı kodlama yeteneği sayesinde, metin açıklamasından doğrudan oynanabilir HTML5 Canvas veya Three.js oyunları, Godot/Unity betikleri ve JSON seviye haritaları üretilebilir. Başarılı bir yapay zekâ destekli oyun geliştirme akışı 3 adımdan oluşur: (1) Oyun Tasarım Belgesi (GDD) ve kurallar, (2) Çarpışma fiziği ve oyun döngüsü (update → render), (3) Zorluk ve ödül denge simülasyonu.',
      points: [
        '**Doğrudan Kod Üretimi:** Opus oynanabilir 2B/3B tarayıcı oyunlarını tek seferde prototipleyebilir ve hata ayıklayabilir.',
        '**AABB Çarpışma Testi:** İki dikdörtgenin (oyuncu ve engel/yıldız) kesişip kesişmediğini 4 karşılaştırmayla denetler.',
        '**Dengeleme:** Seviye arttıkça engel hızı ve puan katsayısını matematiksel bir formülle ölçeklemek oyunu adil ve keyifli tutar.',
        'Canlı oynanabilir Canvas oyununu **Yapay Zekâ Stüdyosu Pro** sayfasındaki **Opus Oyun Stüdyosu** sekmesinde bizzat oynayıp parametrelerini değiştirebilirsin!'
      ],
      tip: 'Opus’tan oyun isterken “oyun yap” demek yerine ekran çözünürlüğünü, kontrolleri (`Space`/`Ok tuşları`), kazanma-kaybetme kuralını ve tek dosya kısıtını net yaz.',
      examples: [
        {
          label: 'AABB Çarpışma Algılama (2B Oyun Fiziği)',
          desc: 'Oyuncu ile yıldız kutusunun çakışıp çakışmadığını kontrol eder.',
          code: 'function carpisma(a, b) {\n  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;\n}\nconst oyuncu = { x: 40, y: 100, w: 30, h: 30 };\nconst yildiz = { x: 60, y: 110, w: 20, h: 20 };\nconst engel = { x: 200, y: 100, w: 30, h: 30 };\nconsole.log("Yıldız alındı mı?", carpisma(oyuncu, yildiz));\nconsole.log("Engele çarptı mı?", carpisma(oyuncu, engel));',
          result: 'Yıldız alındı mı? true\nEngele çarptı mı? false'
        },
        {
          label: 'Seviye Zorluk ve Hız Eğrisi',
          desc: 'Her seviyede oyun hızını ve puan çarpanını dengeli artırır.',
          code: 'for (let seviye = 1; seviye <= 4; seviye++) {\n  const hiz = 3 + seviye * 0.8;\n  const puan = seviye * 10;\n  console.log(`Seviye ${seviye} -> Hız: ${hiz.toFixed(1)}, Yıldız: +${puan}`);\n}',
          result: 'Seviye 1 -> Hız: 3.8, Yıldız: +10\nSeviye 2 -> Hız: 4.6, Yıldız: +20\nSeviye 3 -> Hız: 5.4, Yıldız: +30\nSeviye 4 -> Hız: 6.2, Yıldız: +40'
        }
      ],
      task: 'AABB çarpışma fonksiyonunu kullanarak `oyuncu = { x: 50, y: 50, w: 30, h: 30 }` ile `hedef = { x: 70, y: 60, w: 20, h: 20 }` çarpışıyorsa `"Puan +10"`, değilse `"Devam"` yazdır.',
      starter: 'function carpisma(a, b) {\n  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;\n}\nconst oyuncu = { x: 50, y: 50, w: 30, h: 30 };\nconst hedef = { x: 120, y: 60, w: 20, h: 20 };\nconsole.log(carpisma(oyuncu, hedef) ? "Puan +10" : "Devam");',
      solution: 'function carpisma(a, b) {\n  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;\n}\nconst oyuncu = { x: 50, y: 50, w: 30, h: 30 };\nconst hedef = { x: 70, y: 60, w: 20, h: 20 };\nconsole.log(carpisma(oyuncu, hedef) ? "Puan +10" : "Devam");',
      hint: 'hedef.x değerini 70 yap.',
      check: { output: 'Puan +10', pattern: ['carpisma\\('] }
    })
  ], [
    { q: 'Claude Opus’un film üretimindeki gerçek ve doğru kullanım biçimi hangisidir?', opts: ['Doğrudan kameradan ham film çeker', 'Senaryo kırılımı, shot-list JSON, video üreteci prompt’ları ve FFmpeg/Blender kurgu kodu üretir', 'Yalnızca MP3 ses dosyası sıkıştırır', 'İnternet olmadan uydu yayını yapar'], ans: 1, exp: 'Claude Opus bir video piksel üreticisi değildir; senaryo, sahne planı, Veo/Runway/Kling prompt orkestrasyonu ve kurgu/simülasyon kodu üretiminde öne çıkar.' },
    { q: 'MCP (Model Context Protocol) ne işe yarar?', opts: ['CSS renklerini sıkıştırır', 'Yapay zekâ ajanlarını araçlara, veritabanlarına ve servislere ortak bir standartla bağlar', 'Sadece 3B yazıcıları çalıştırır', 'Parolaları düz metin saklar'], ans: 1, exp: 'MCP, farklı yapay zekâ modellerinin harici araçları ve veri kaynaklarını tek bir açık protokolle güvenli biçimde kullanmasını sağlar.' },
    { q: 'Yapay zekâ destekli 2B oyunlarda iki dikdörtgenin çakışmasını kontrol eden temel yöntem hangisidir?', opts: ['SQL JOIN', 'AABB çarpışma testi', 'DNS çözümleme', 'CSS Flexbox'], ans: 1, exp: 'AABB (Axis-Aligned Bounding Box) iki kutunun X ve Y sınırlarının kesişip kesişmediğini hızlıca test eder.' },
    { q: 'Yapısal prompt tasarımında çıktının yazılımda güvenle kullanılabilmesi için hangi özellik eklenir?', opts: ['Rastgele emojiler', 'Kesin JSON şema alanları ve kısıtlar', 'Sadece tek kelimelik istek', 'Büyük harfle bağırmak'], ans: 1, exp: 'Rol, bağlam, kısıt ve beklenen JSON şemasını açıkça belirtmek tutarlı ve ayrıştırılabilir yanıtlar üretir.' },
    { q: '2026 itibarıyla doğal ses eşlikli yüksek gerçekçilikte video üretimi ve referans görsel desteği sunan uzman araçlara hangisi örnektir?', opts: ['Google Veo 3.1 / Kling / Runway Gen-4', 'SQLite', 'Notepad', 'DNSSEC'], ans: 0, exp: 'Video karelerini ve hareket fiziğini doğrudan üreten uzman araçlar Google Veo 3.1, Kling ve Runway Gen-4 gibi video modelleridir.' }
  ]);

  /* ===================== JAVA: +1 ders ===================== */
  add('java', [
    L({
      title: 'Koşullu İndirim ve Sipariş Hesabı',
      theory: 'Gerçek Java uygulamalarında değişkenler, aritmetik ve if/else koşulları birlikte çalışır. Örneğin sepet tutarı 200 TL ve üzerindeyse 30 TL indirim uygulanır, altındaysa normal tutar ödenir.',
      points: [
        'Önce ara değişkenle koşullu değeri hesapla, sonra tek bir `System.out.println` ile yazdır.',
        'Sınır değerleri (`>= 200`) net belirlemek hatalı indirimleri önler.'
      ],
      tip: 'Finansal hesaplarda gerçek Java projelerinde kayan nokta yuvarlama hatasını önlemek için `BigDecimal` sınıfı kullanılır.',
      examples: [
        {
          label: 'Sepet İndirimi',
          desc: '250 TL sepete 30 TL indirim uygular.',
          code: 'int sepet = 250;\nif (sepet >= 200) {\n  System.out.println(sepet - 30);\n} else {\n  System.out.println(sepet);\n}',
          result: '220'
        }
      ],
      task: 'int sepet = 300 için tutar 200 ve üzeriyse 50 TL indirim düşerek ödenecek tutarı (250) yazdır.',
      starter: 'int sepet = 300;\nif (sepet >= 200) {\n  System.out.println(sepet - 20);\n} else {\n  System.out.println(sepet);\n}',
      solution: 'int sepet = 300;\nif (sepet >= 200) {\n  System.out.println(sepet - 50);\n} else {\n  System.out.println(sepet);\n}',
      hint: 'sepet - 50 yap.',
      check: { output: '250', pattern: ['\\bif\\s*\\('] }
    })
  ], [
    { q: 'Java’da 200 ve üzeri tutarları kapsayan doğru koşul ifadesi hangisidir?', opts: ['sepet > 200', 'sepet >= 200', 'sepet == 200', 'sepet <= 200'], ans: 1, exp: '>= operatörü 200 değerini de koşula dahil eder.' }
  ]);

  /* ===================== KOTLIN: +1 ders ===================== */
  add('kotlin', [
    L({
      title: 'Aralıklarla Bonus ve Toplam Hesabı',
      theory: 'Kotlin’de for (i in 1..N) döngüsü, var sayaç değişkeni ve if koşulunu birleştirerek oyun skoru, seri bonusu veya çift sayı toplamı gibi pratik algoritmalar çok az satırla yazılabilir.',
      points: [
        '`for (i in 1..6)` 1’den 6’ya kadar tüm sayıları gezer.',
        'Döngü içinde `if (i % 2 == 0)` ile yalnızca çift sayılar seçilebilir.'
      ],
      tip: 'Kotlin’de büyük veri listelerinde döngü yerine `(1..10).filter { it % 2 == 0 }.sum()` gibi fonksiyonel zincirler de sık kullanılır.',
      examples: [
        {
          label: '1..6 Arası Çiftlerin Toplamı',
          desc: '2 + 4 + 6 = 12 hesabını yapar.',
          code: 'var top = 0\nfor (i in 1..6) {\n  if (i % 2 == 0) {\n    top = top + i\n  }\n}\nprintln(top)',
          result: '12'
        }
      ],
      task: '1..10 aralığındaki çift sayıların toplamını hesaplayıp ekrana yazdır (30).',
      starter: 'var top = 0\nfor (i in 1..6) {\n  if (i % 2 == 0) {\n    top = top + i\n  }\n}\nprintln(top)',
      solution: 'var top = 0\nfor (i in 1..10) {\n  if (i % 2 == 0) {\n    top = top + i\n  }\n}\nprintln(top)',
      hint: '1..6 yerine 1..10 yap.',
      check: { output: '30', pattern: ['1\\.\\.10', '\\bif\\s*\\('] }
    })
  ], [
    { q: 'Kotlin’de 1..10 aralığında kaç tane çift sayı vardır?', opts: ['4', '5', '6', '10'], ans: 1, exp: '2, 4, 6, 8 ve 10 olmak üzere 5 çift sayı vardır ve toplamları 30’dur.' }
  ]);
})();
