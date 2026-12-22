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
})();
