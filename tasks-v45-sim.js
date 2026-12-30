(function () {
  'use strict';

  const PACK = [
    // ==================== C# (lang: 'forms') — 9 SIMÜLATÖR GÖREVİ ====================
    // Başlangıç (cs-v45-b1..b3)
    {
      id: 'cs-v45-b1',
      lang: 'forms',
      level: 'Başlangıç',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'C# Değişken & İnterpolasyon',
      title: 'C# Simülatör: Metin İnterpolasyonu ile Öğrenci Kartı',
      desc: 'C# dilinde string ve int değişkenleri tanımlayıp $"..." metin interpolasyonuyla tek satırlık öğrenci kartı çıktısı oluştur. (Bu görev tarayıcı içi yapısal simülatör kontrolleriyle doğrulanır.)',
      inputSpec: 'ad = "Elif", puan = 92 (string ve int değişkenler)',
      expectedOutput: 'Elif adlı öğrencinin puanı: 92',
      criteria: 'string ve int değişken tanımları (30p) · $"..." metin interpolasyonu (40p) · Console.WriteLine çıktısı (30p)',
      starter: 'using System;\nclass Program {\n  static void Main() {\n    // Öğrenci adı ve puanı için değişkenler tanımla\n    // Metin interpolasyonu kullanarak tek satırda ekrana yazdır\n  }\n}\n',
      solution: 'using System;\nclass Program {\n  static void Main() {\n    string ad = "Elif";\n    int puan = 92;\n    Console.WriteLine($"{ad} adlı öğrencinin puanı: {puan}");\n  }\n}\n',
      hints: [
        'C# dilinde metin için string, tam sayı için int veri tipini kullanabilirsin.',
        'Çift tırnak önüne $ koyarak süslü parantez içinde değişken yerleştirebilirsin: $"{ad} ... {puan}".',
        'string ad = "Elif"; int puan = 92; Console.WriteLine($"{ad} adlı öğrencinin puanı: {puan}");'
      ],
      simChecks: [
        { label: 'string ve int değişken tanımları', re: /^(?=[\s\S]*\bstring\s+\w+\s*=\s*"[^"]+"\s*;)(?=[\s\S]*\bint\s+\w+\s*=\s*\d+\s*;)/ },
        { label: '$"..." metin interpolasyonu kullanımı', re: /\$"[^"]*\{[^{}]+\}[^"]*"/ },
        { label: 'Console.WriteLine() ile konsol çıktısı', re: /Console\.WriteLine\s*\(.+\)\s*;/ }
      ]
    },
    {
      id: 'cs-v45-b2',
      lang: 'forms',
      level: 'Başlangıç',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'C# Switch-Case Karar Yapısı',
      title: 'C# Simülatör: Switch-Case ile Ders Programı Seçimi',
      desc: 'Verilen gün numarasına göre switch-case yapısıyla 1 için "Matematik", 2 için "Algoritma", 3 için "Web Tasarım" ve diğer durumlarda default dalıyla "Serbest Çalışma" yazdır. (Yapısal simülatör kontrolüyle değerlendirilir.)',
      inputSpec: 'int gun = 3;',
      expectedOutput: 'Web Tasarım',
      criteria: 'switch bloğu (30p) · case dalları ve break sonlandırmaları (35p) · default dalı ve Console.WriteLine çıktısı (35p)',
      starter: 'using System;\nclass Program {\n  static void Main() {\n    int gun = 3;\n    // Gün numarasına göre ders adını seçip ekrana yazdır\n  }\n}\n',
      solution: 'using System;\nclass Program {\n  static void Main() {\n    int gun = 3;\n    switch (gun) {\n      case 1:\n        Console.WriteLine("Matematik");\n        break;\n      case 2:\n        Console.WriteLine("Algoritma");\n        break;\n      case 3:\n        Console.WriteLine("Web Tasarım");\n        break;\n      default:\n        Console.WriteLine("Serbest Çalışma");\n        break;\n    }\n  }\n}\n',
      hints: [
        'C# dilinde çoklu sabit eşleştirme için switch (degisken) { ... } bloğu kullanılır.',
        'Her case dalının ve default dalının sonunda mutlaka break; bulunmalıdır.',
        'switch (gun) { case 1: Console.WriteLine("Matematik"); break; case 2: Console.WriteLine("Algoritma"); break; case 3: Console.WriteLine("Web Tasarım"); break; default: Console.WriteLine("Serbest Çalışma"); break; }'
      ],
      simChecks: [
        { label: 'switch (...) karar bloğu', re: /\bswitch\s*\(\s*\w+\s*\)\s*\{/ },
        { label: 'case dalları ve break sonlandırması', re: /\bcase\s+\d+\s*:[\s\S]*\bbreak\s*;/ },
        { label: 'default varsayılan dalı', re: /\bdefault\s*:[\s\S]*\bbreak\s*;/ },
        { label: 'Console.WriteLine() çıktı çağrısı', re: /Console\.WriteLine\s*\(.+\)\s*;/ }
      ]
    },
    {
      id: 'cs-v45-b3',
      lang: 'forms',
      level: 'Başlangıç',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'C# For Döngüsü',
      title: 'C# Simülatör: For Döngüsü ile 7’ler Çarpım Tablosu',
      desc: '1’den 10’a (10 dahil) kadar dönen bir for döngüsüyle 7 sayısının çarpım tablosunu satır satır yazdıran C# kodunu oluştur. (Simülatör sözdizimi ve döngü yapısını kontrol eder.)',
      inputSpec: 'Çarpan = 7, aralık = 1..10',
      expectedOutput: '7 x 1 = 7 ... 7 x 10 = 70',
      criteria: '1..10 for döngüsü (40p) · çarpma işlemi (30p) · Console.WriteLine çıktısı (30p)',
      starter: 'using System;\nclass Program {\n  static void Main() {\n    // 1 ile 10 arasındaki sayıları 7 ile çarpıp satır satır yazdır\n  }\n}\n',
      solution: 'using System;\nclass Program {\n  static void Main() {\n    for (int i = 1; i <= 10; i++) {\n      Console.WriteLine($"7 x {i} = {7 * i}");\n    }\n  }\n}\n',
      hints: [
        'Sayaç değişkenini 1’den başlatıp 10’a kadar (<= 10) birer artırarak döndür.',
        'Döngü içinde 7 * i sonucunu Console.WriteLine ile ekrana yazdır.',
        'for (int i = 1; i <= 10; i++) { Console.WriteLine($"7 x {i} = {7 * i}"); }'
      ],
      simChecks: [
        { label: '1..10 aralığında for döngüsü', re: /\bfor\s*\(\s*int\s+\w+\s*=\s*1\s*;\s*\w+\s*<=\s*10\s*;\s*\w+\+\+\s*\)/ },
        { label: 'Çarpma (*) işlemi', re: /\b(?:7|\w+)\s*\*\s*\w+/ },
        { label: 'Console.WriteLine() ile satır yazdırma', re: /Console\.WriteLine\s*\(.+\)\s*;/ }
      ]
    },

    // Orta (cs-v45-m1..m3)
    {
      id: 'cs-v45-m1',
      lang: 'forms',
      level: 'Orta',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'C# List<T> & Foreach',
      title: 'C# Simülatör: List<int> ve Foreach ile Başarılı Not Sayacı',
      desc: 'System.Collections.Generic ad alanını ekleyerek bir List<int> sınav notları koleksiyonu oluştur; foreach döngüsüyle 70 ve üzeri notların sayısını hesaplayıp yazdır. (Simülatör yapısal doğrulaması uygulanır.)',
      inputSpec: 'List<int> notlar = { 55, 78, 90, 64, 82 }',
      expectedOutput: '70 ve üzeri not sayısı: 3',
      criteria: 'Collections.Generic + List<int> (35p) · foreach döngüsü (35p) · >= 70 koşulu ve çıktı (30p)',
      starter: 'using System;\nclass Program {\n  static void Main() {\n    // Dinamik tam sayı listesi tanımla ve 70+ olanları say\n  }\n}\n',
      solution: 'using System;\nusing System.Collections.Generic;\nclass Program {\n  static void Main() {\n    List<int> notlar = new List<int> { 55, 78, 90, 64, 82 };\n    int basarili = 0;\n    foreach (int notu in notlar) {\n      if (notu >= 70) basarili++;\n    }\n    Console.WriteLine($"70 ve üzeri not sayısı: {basarili}");\n  }\n}\n',
      hints: [
        'List<int> kullanabilmek için dosya başına using System.Collections.Generic; ekle.',
        'foreach (int n in notlar) döngüsü içinde if (n >= 70) şartıyla sayacı artır.',
        'List<int> notlar = new List<int> { 55, 78, 90, 64, 82 }; int sayac = 0; foreach (int n in notlar) if (n >= 70) sayac++; Console.WriteLine(sayac);'
      ],
      simChecks: [
        { label: 'System.Collections.Generic bildirimi', re: /\busing\s+System\.Collections\.Generic\s*;/ },
        { label: 'List<int> koleksiyon tanımlama', re: /\b(?:List\s*<\s*int\s*>|var)\s+\w+\s*=\s*new\s+List\s*<\s*int\s*>/ },
        { label: 'foreach döngüsü ile gezinme', re: /\bforeach\s*\(\s*(?:int|var)\s+\w+\s+in\s+\w+\s*\)/ },
        { label: '70 ve üzeri koşul ile çıktı üretme', re: />=\s*70[\s\S]*Console\.WriteLine\s*\(/ }
      ]
    },
    {
      id: 'cs-v45-m2',
      lang: 'forms',
      level: 'Orta',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'C# Metot & out Parametresi',
      title: 'C# Simülatör: out Parametresiyle Dikdörtgen Alan ve Çevre',
      desc: 'Kısa ve uzun kenarı alıp alanı return ile, çevreyi ise out int parametresiyle döndüren statik bir C# metodu yaz ve Main içinden çağırıp her iki sonucu yazdır. (Yapısal simülatör kontrolüyle doğrulanır.)',
      inputSpec: 'kisa = 6, uzun = 10',
      expectedOutput: 'Alan: 60, Çevre: 32',
      criteria: 'out parametreli static metot imzası (35p) · çevre ataması ve return alan (35p) · Main içinde out çağrısı ve çıktı (30p)',
      starter: 'using System;\nclass Program {\n  // Alanı döndüren ve çevreyi çıkış parametresiyle veren metodu ekle\n  static void Main() {\n    int kisa = 6, uzun = 10;\n    // Metodu çağırıp alanı ve çevreyi yazdır\n  }\n}\n',
      solution: 'using System;\nclass Program {\n  static int DikdortgenHesapla(int kisa, int uzun, out int cevre) {\n    cevre = 2 * (kisa + uzun);\n    return kisa * uzun;\n  }\n  static void Main() {\n    int kisa = 6, uzun = 10;\n    int alan = DikdortgenHesapla(kisa, uzun, out int cevre);\n    Console.WriteLine($"Alan: {alan}, Çevre: {cevre}");\n  }\n}\n',
      hints: [
        'Metot imzasında üçüncü parametre olarak out int cevre kullan.',
        'Metot çıkmadan önce cevre = 2 * (kisa + uzun); atamasını yap ve return kisa * uzun; döndür.',
        'int alan = DikdortgenHesapla(kisa, uzun, out int cevre); Console.WriteLine($"Alan: {alan}, Çevre: {cevre}");'
      ],
      simChecks: [
        { label: 'out parametreli static metot imzası', re: /\bstatic\s+int\s+\w+\s*\([^)]*\bout\s+int\s+\w+\s*\)/ },
        { label: 'return ile alan değerini döndürme', re: /\breturn\s+[^;]+;/ },
        { label: 'Main içinde metodu out anahtar sözcüğüyle çağırma', re: /Main\s*\([^)]*\)[\s\S]*?\w+\s*\([^)]*\bout\s+(?:int\s+)?\w+\s*\)\s*;/ },
        { label: 'Console.WriteLine() ile sonuç yazdırma', re: /Console\.WriteLine\s*\(.+\)\s*;/ }
      ]
    },
    {
      id: 'cs-v45-m3',
      lang: 'forms',
      level: 'Orta',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'C# Try-Catch Hata Yönetimi',
      title: 'C# Simülatör: Try-Catch ile Sıfıra Bölme Koruması',
      desc: 'Tam sayı bölme işlemini try bloğu içine al ve bölen 0 olduğunda DivideByZeroException hatasını catch ile yakalayıp kullanıcıya güvenli bir uyarı mesajı yazdır. (Simülatör istisna bloğu yapısını doğrular.)',
      inputSpec: 'int bolunen = 120, bolen = 0;',
      expectedOutput: 'Hata: Sıfıra bölme yapılamaz.',
      criteria: 'try bloğu ve bölme işlemi (35p) · catch (DivideByZeroException) yakalama (40p) · uyarı çıktısı (25p)',
      starter: 'using System;\nclass Program {\n  static void Main() {\n    int bolunen = 120;\n    int bolen = 0;\n    // Güvenli bölme ve hata yakalama bloğunu yaz\n  }\n}\n',
      solution: 'using System;\nclass Program {\n  static void Main() {\n    int bolunen = 120;\n    int bolen = 0;\n    try {\n      int sonuc = bolunen / bolen;\n      Console.WriteLine(sonuc);\n    } catch (DivideByZeroException) {\n      Console.WriteLine("Hata: Sıfıra bölme yapılamaz.");\n    }\n  }\n}\n',
      hints: [
        'Hata oluşturabilecek bölme işlemini try { ... } içine yerleştir.',
        'Sıfıra bölme istisnasını catch (DivideByZeroException ex) veya catch (DivideByZeroException) ile yakala.',
        'try { int s = bolunen / bolen; Console.WriteLine(s); } catch (DivideByZeroException) { Console.WriteLine("Hata: Sıfıra bölme yapılamaz."); }'
      ],
      simChecks: [
        { label: 'try bloğu tanımı', re: /\btry\s*\{/ },
        { label: 'Bölme (/) operatörü kullanımı', re: /\w+\s*\/(?!\/)\s*\w+/ },
        { label: 'DivideByZeroException yakalayan catch bloğu', re: /\bcatch\s*\(\s*DivideByZeroException\b[^)]*\)\s*\{/ },
        { label: 'Console.WriteLine() ile uyarı çıktısı', re: /Console\.WriteLine\s*\(.+\)\s*;/ }
      ]
    },

    // İleri (cs-v45-i1..i3)
    {
      id: 'cs-v45-i1',
      lang: 'forms',
      level: 'İleri',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'C# Sınıf & Yapıcı Metot',
      title: 'C# Simülatör: Yapıcı Metotlu (Constructor) Kitap Sınıfı',
      desc: 'Ad ve Sayfa özelliklerine sahip bir Kitap sınıfı ile parametre alan public Kitap(...) yapıcı metodunu tanımla; Main içinde new Kitap(...) ile nesne üretip bilgilerini yazdır. (Simülatör sınıf ve kurucu yapısını kontrol eder.)',
      inputSpec: 'class Kitap (Ad, Sayfa) + yapıcı metot',
      expectedOutput: 'Algoritma Sanatı - 240 sayfa',
      criteria: 'Kitap sınıfı ve özellikleri (30p) · parametreli yapıcı metot (35p) · new Kitap(...) örnekleme ve çıktı (35p)',
      starter: 'using System;\n// Kitap sınıfını ve kurucu metodunu buraya tanımla\nclass Program {\n  static void Main() {\n    // Nesne oluşturup bilgilerini ekrana yazdır\n  }\n}\n',
      solution: 'using System;\nclass Kitap {\n  public string Ad { get; set; }\n  public int Sayfa { get; set; }\n  public Kitap(string ad, int sayfa) {\n    Ad = ad;\n    Sayfa = sayfa;\n  }\n}\nclass Program {\n  static void Main() {\n    var k = new Kitap("Algoritma Sanatı", 240);\n    Console.WriteLine($"{k.Ad} - {k.Sayfa} sayfa");\n  }\n}\n',
      hints: [
        'Yapıcı metot, sınıf adıyla aynı isme sahiptir ve dönüş tipi yazılmaz: public Kitap(string ad, int sayfa).',
        'Kurucu içinde parametre değerlerini sınıf özelliklerine (Ad = ad; Sayfa = sayfa;) ata.',
        'var k = new Kitap("Algoritma Sanatı", 240); Console.WriteLine($"{k.Ad} - {k.Sayfa} sayfa");'
      ],
      simChecks: [
        { label: 'class Kitap tanımı', re: /\bclass\s+Kitap\b/ },
        { label: 'Parametreli public Kitap(...) yapıcı metodu', re: /\bpublic\s+Kitap\s*\([^)]+\)\s*\{/ },
        { label: 'new Kitap(...) ile nesne örnekleme', re: /\bnew\s+Kitap\s*\([^)]+\)/ },
        { label: 'Console.WriteLine() ile nesne çıktısı', re: /Console\.WriteLine\s*\(.+\)\s*;/ }
      ]
    },
    {
      id: 'cs-v45-i2',
      lang: 'forms',
      level: 'İleri',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'C# Arayüz & Çok Biçimlilik',
      title: 'C# Simülatör: Arayüz (interface) ile Ödeme Yöntemi Tasarımı',
      desc: 'Ode(decimal tutar) sözleşmesini içeren bir IOdeme arayüzü (interface) ve bunu uygulayan KrediKarti sınıfı yaz; Main içinden çağırarak ödeme sonucunu yazdır. (Yapısal simülatör arayüz sözleşmesini doğrular.)',
      inputSpec: 'interface IOdeme { string Ode(decimal tutar); }',
      expectedOutput: 'Kredi kartı ile 250 TL ödendi.',
      criteria: 'interface IOdeme bildirimi (35p) · : IOdeme sınıf uygulaması ve Ode metodu (40p) · Main çağrısı ve çıktı (25p)',
      starter: 'using System;\n// Ödeme sözleşmesi ve bunu uygulayan sınıfı tasarla\nclass Program {\n  static void Main() {\n    // Ödeme nesnesi oluşturup sonucu yazdır\n  }\n}\n',
      solution: 'using System;\ninterface IOdeme {\n  string Ode(decimal tutar);\n}\nclass KrediKarti : IOdeme {\n  public string Ode(decimal tutar) {\n    return $"Kredi kartı ile {tutar} TL ödendi.";\n  }\n}\nclass Program {\n  static void Main() {\n    IOdeme odeme = new KrediKarti();\n    Console.WriteLine(odeme.Ode(250m));\n  }\n}\n',
      hints: [
        'C# geleneklerine göre arayüz adları büyük I harfiyle başlar: interface IOdeme { string Ode(decimal tutar); }.',
        'Bir sınıfın arayüzü uygulaması iki nokta (:) ile belirtilir: class KrediKarti : IOdeme.',
        'IOdeme odeme = new KrediKarti(); Console.WriteLine(odeme.Ode(250m));'
      ],
      simChecks: [
        { label: 'interface I... arayüz tanımı', re: /\binterface\s+I[A-Z]\w*\s*\{/ },
        { label: 'Sınıfın arayüzü (: I...) uygulaması', re: /\bclass\s+\w+\s*:\s*I[A-Z]\w*/ },
        { label: 'public string Ode(...) metot uygulaması', re: /\bpublic\s+string\s+Ode\s*\(/ },
        { label: 'Console.WriteLine() ile sonuç yazdırma', re: /Console\.WriteLine\s*\(.+\)\s*;/ }
      ]
    },
    {
      id: 'cs-v45-i3',
      lang: 'forms',
      level: 'İleri',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'C# LINQ Sorgu Zinciri',
      title: 'C# Simülatör: LINQ Where ve OrderBy ile Öğrenci Analizi',
      desc: 'System.Linq ad alanını ekleyerek notlar dizisindeki 70 ve üzeri notları .Where(...) ile filtrele, .OrderBy(...) (veya .OrderByDescending(...)) ile sırala ve sonucu konsola yazdır. (Simülatör LINQ zincir yapısını kontrol eder.)',
      inputSpec: 'int[] notlar = { 55, 82, 70, 94, 61, 78 };',
      expectedOutput: '70, 78, 82, 94',
      criteria: 'using System.Linq (25p) · .Where lambda filtresi (35p) · .OrderBy sıralaması (25p) · konsol çıktısı (15p)',
      starter: 'using System;\nclass Program {\n  static void Main() {\n    int[] notlar = { 55, 82, 70, 94, 61, 78 };\n    // 70 ve üzeri notları filtreleyip sıralayarak yazdır\n  }\n}\n',
      solution: 'using System;\nusing System.Linq;\nclass Program {\n  static void Main() {\n    int[] notlar = { 55, 82, 70, 94, 61, 78 };\n    var sonuc = notlar.Where(n => n >= 70).OrderBy(n => n);\n    Console.WriteLine(string.Join(", ", sonuc));\n  }\n}\n',
      hints: [
        'LINQ uzantı metotları için dosya başına using System.Linq; satırını ekle.',
        'notlar.Where(n => n >= 70).OrderBy(n => n) zinciriyle hem filtrele hem sırala.',
        'var sonuc = notlar.Where(n => n >= 70).OrderBy(n => n); Console.WriteLine(string.Join(", ", sonuc));'
      ],
      simChecks: [
        { label: 'System.Linq ad alanı bildirimi', re: /\busing\s+System\.Linq\s*;/ },
        { label: '.Where(...) lambda filtreleme', re: /\.Where\s*\(\s*\w+\s*=>/ },
        { label: '.OrderBy(...) veya .OrderByDescending(...) sıralama', re: /\.OrderBy(?:Descending)?\s*\(\s*\w+\s*=>/ },
        { label: 'Console.WriteLine() ile sonuç yazdırma', re: /Console\.WriteLine\s*\(.+\)\s*;/ }
      ]
    },

    // ==================== JAVA (lang: 'java') — 9 SIMÜLATÖR GÖREVİ ====================
    // Başlangıç (java-v45-b1..b3)
    {
      id: 'java-v45-b1',
      lang: 'java',
      level: 'Başlangıç',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Java Tip Dönüşümü & Aritmetik',
      title: 'Java Simülatör: Tip Dönüşümü (Casting) ile Kesin Ortalama',
      desc: 'İki tam sayı bölündüğünde ondalık kısmın kaybolmaması için (double) açık tip dönüşümü kullanarak kesin ortalamayı hesapla ve yazdır. (Bu görev tarayıcı içi yapısal simülatörle değerlendirilir.)',
      inputSpec: 'int toplam = 235, adet = 3;',
      expectedOutput: '78.33333333333333',
      criteria: '(double) açık tip dönüşümü (40p) · double ortalama değişkeni ve bölme (35p) · System.out.println çıktısı (25p)',
      starter: 'public class Main {\n  public static void main(String[] args) {\n    int toplam = 235;\n    int adet = 3;\n    // Ondalık kaybı olmadan ortalama hesaplayıp yazdır\n  }\n}\n',
      solution: 'public class Main {\n  public static void main(String[] args) {\n    int toplam = 235;\n    int adet = 3;\n    double ortalama = (double) toplam / adet;\n    System.out.println(ortalama);\n  }\n}\n',
      hints: [
        'Java’da iki int bölünürse sonuç tam sayı olur; önce payı ondalıklı tipe çevirmelisin.',
        'double ortalama = (double) toplam / adet; şeklinde açık tip dönüşümü (cast) uygula.',
        'double ortalama = (double) toplam / adet; System.out.println(ortalama);'
      ],
      simChecks: [
        { label: '(double) açık tip dönüşümü', re: /\(\s*double\s*\)\s*\w+/ },
        { label: 'double ortalama değişkeni ve bölme işlemi', re: /\bdouble\s+\w+\s*=[^;]*\/(?!\/)[^;]+;/ },
        { label: 'System.out.println() ile sonuç yazdırma', re: /System\.out\.println\s*\(.+\)\s*;/ }
      ]
    },
    {
      id: 'java-v45-b2',
      lang: 'java',
      level: 'Başlangıç',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Java Koşul Zinciri',
      title: 'Java Simülatör: if / else if ile Kargo Ücreti Hesaplama',
      desc: 'Sepet tutarı 500 TL ve üzeriyse kargo 0 TL, 200 TL ve üzeriyse 25 TL, daha düşükse 45 TL olacak şekilde if / else if / else yapısını kur ve sonucu yazdır. (Yapısal simülatör kontrolü uygulanır.)',
      inputSpec: 'int sepet = 320;',
      expectedOutput: 'Kargo ücreti: 25 TL',
      criteria: 'if (>= 500) koşulu (35p) · else if (>= 200) ve else dalları (40p) · System.out.println çıktısı (25p)',
      starter: 'public class Main {\n  public static void main(String[] args) {\n    int sepet = 320;\n    int kargo;\n    // Sepet tutarına göre kargo ücretini belirleyip yazdır\n  }\n}\n',
      solution: 'public class Main {\n  public static void main(String[] args) {\n    int sepet = 320;\n    int kargo;\n    if (sepet >= 500) {\n      kargo = 0;\n    } else if (sepet >= 200) {\n      kargo = 25;\n    } else {\n      kargo = 45;\n    }\n    System.out.println("Kargo ücreti: " + kargo + " TL");\n  }\n}\n',
      hints: [
        'Büyük eşikten başlayarak kontrol et: önce sepet >= 500, sonra else if (sepet >= 200).',
        'Diğer tüm durumlar için else bloğunda kargo = 45; ata ve sonucu yazdır.',
        'if (sepet >= 500) kargo = 0; else if (sepet >= 200) kargo = 25; else kargo = 45; System.out.println(kargo);'
      ],
      simChecks: [
        { label: 'if (500 sınırı) ana koşulu', re: /\bif\s*\([^)]*>=\s*500[^)]*\)/ },
        { label: 'else if (200 sınırı) ara koşulu', re: /\belse\s+if\s*\([^)]*>=\s*200[^)]*\)/ },
        { label: 'else varsayılan dalı', re: /\belse\s*(?:\{|\w+)/ },
        { label: 'System.out.println() çıktı çağrısı', re: /System\.out\.println\s*\(.+\)\s*;/ }
      ]
    },
    {
      id: 'java-v45-b3',
      lang: 'java',
      level: 'Başlangıç',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Java While Döngüsü',
      title: 'Java Simülatör: while Döngüsü ile Basamak Sayacı',
      desc: 'Pozitif bir tam sayıyı 0 olana dek 10’a bölerek toplam kaç basamaklı olduğunu bulan while döngüsünü yaz ve sonucu ekrana yazdır. (Simülatör döngü ve sayaç yapısını doğrular.)',
      inputSpec: 'int sayi = 48291;',
      expectedOutput: '5',
      criteria: 'while (sayi > 0) döngüsü (40p) · 10’a bölme ve sayaç artışı (35p) · System.out.println çıktısı (25p)',
      starter: 'public class Main {\n  public static void main(String[] args) {\n    int sayi = 48291;\n    int basamak = 0;\n    // Sayının kaç basamaklı olduğunu hesaplayıp yazdır\n  }\n}\n',
      solution: 'public class Main {\n  public static void main(String[] args) {\n    int sayi = 48291;\n    int basamak = 0;\n    while (sayi > 0) {\n      sayi /= 10;\n      basamak++;\n    }\n    System.out.println(basamak);\n  }\n}\n',
      hints: [
        'Sayı 0’dan büyük olduğu sürece dönen bir while (sayi > 0) döngüsü kur.',
        'Her adımda sayi /= 10; ile son basamağı at ve basamak++; ile sayacı artır.',
        'while (sayi > 0) { sayi /= 10; basamak++; } System.out.println(basamak);'
      ],
      simChecks: [
        { label: 'while (sayi > 0) döngü koşulu', re: /\bwhile\s*\(\s*\w+\s*(?:>|!=)\s*0\s*\)/ },
        { label: 'Sayıyı 10’a bölerek küçültme', re: /\w+\s*(?:\/=\s*10|=\s*\w+\s*\/\s*10)\s*;/ },
        { label: 'Sayaç artırma (++ veya += 1)', re: /\w+\s*(?:\+\+|\+=\s*1)\s*;/ },
        { label: 'System.out.println() çıktısı', re: /System\.out\.println\s*\(.+\)\s*;/ }
      ]
    },

    // Orta (java-v45-m1..m3)
    {
      id: 'java-v45-m1',
      lang: 'java',
      level: 'Orta',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Java String Metotları',
      title: 'Java Simülatör: String Metotlarıyla E-Posta İnceleme',
      desc: 'Verilen e-posta metnini .toUpperCase() ile büyüt, .length() ile karakter sayısını bul ve .contains("@") ile "@" içerip içermediğini kontrol ederek ekrana yazdır. (Yapısal simülatör metot çağrılarını kontrol eder.)',
      inputSpec: 'String eposta = "ada.yilmaz@okul.edu.tr";',
      expectedOutput: 'ADA.YILMAZ@OKUL.EDU.TR | 22 | true',
      criteria: '.toUpperCase() dönüşümü (30p) · .length() uzunluk hesabı (30p) · .contains("@") kontrolü ve çıktı (40p)',
      starter: 'public class Main {\n  public static void main(String[] args) {\n    String eposta = "ada.yilmaz@okul.edu.tr";\n    // Büyük harfe çevir, uzunluğu ölç ve @ işareti kontrolünü yazdır\n  }\n}\n',
      solution: 'public class Main {\n  public static void main(String[] args) {\n    String eposta = "ada.yilmaz@okul.edu.tr";\n    String buyuk = eposta.toUpperCase();\n    int uzunluk = eposta.length();\n    boolean gecerli = eposta.contains("@");\n    System.out.println(buyuk + " | " + uzunluk + " | " + gecerli);\n  }\n}\n',
      hints: [
        'Java String sınıfında metni büyütmek için .toUpperCase(), karakter sayısı için .length() kullanılır.',
        'Belirli bir alt metin aramak için eposta.contains("@") boolean sonuç döndürür.',
        'System.out.println(eposta.toUpperCase() + " | " + eposta.length() + " | " + eposta.contains("@"));'
      ],
      simChecks: [
        { label: '.toUpperCase() metodu kullanımı', re: /\.toUpperCase\s*\(\s*\)/ },
        { label: '.length() metodu kullanımı', re: /\.length\s*\(\s*\)/ },
        { label: '.contains(...) alt metin kontrolü', re: /\.contains\s*\(\s*"[^"]+"\s*\)/ },
        { label: 'System.out.println() ile sonuç yazdırma', re: /System\.out\.println\s*\(.+\)\s*;/ }
      ]
    },
    {
      id: 'java-v45-m2',
      lang: 'java',
      level: 'Orta',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Java ArrayList Koleksiyonu',
      title: 'Java Simülatör: ArrayList<String> ile Kulüp Listesi',
      desc: 'java.util.ArrayList sınıfını içe aktararak bir ArrayList<String> oluştur; .add(...) ile en az iki kulüp adı ekleyip gelişmiş for (for-each) döngüsüyle tüm elemanları yazdır. (Simülatör koleksiyon ve döngü yapısını doğrular.)',
      inputSpec: 'ArrayList<String> kulupler ("Robotik", "Satranç", "Kodlama")',
      expectedOutput: 'Robotik, Satranç, Kodlama (satır satır)',
      criteria: 'ArrayList import ve tanımı (35p) · .add(...) ile ekleme (35p) · for-each döngüsü ve çıktı (30p)',
      starter: 'public class Main {\n  public static void main(String[] args) {\n    // Dinamik metin listesi oluştur, kulüpleri ekle ve döngüyle yazdır\n  }\n}\n',
      solution: 'import java.util.ArrayList;\npublic class Main {\n  public static void main(String[] args) {\n    ArrayList<String> kulupler = new ArrayList<>();\n    kulupler.add("Robotik");\n    kulupler.add("Satranç");\n    kulupler.add("Kodlama");\n    for (String kulup : kulupler) {\n      System.out.println(kulup);\n    }\n  }\n}\n',
      hints: [
        'Dosyanın en üstüne import java.util.ArrayList; ekle ve new ArrayList<>() ile listeyi oluştur.',
        'kulupler.add("Robotik"); şeklinde eleman ekledikten sonra for (String k : kulupler) ile gez.',
        'ArrayList<String> kulupler = new ArrayList<>(); kulupler.add("Robotik"); kulupler.add("Kodlama"); for (String k : kulupler) System.out.println(k);'
      ],
      simChecks: [
        { label: 'java.util.ArrayList import bildirimi', re: /\bimport\s+java\.util\.(?:ArrayList|\*)\s*;/ },
        { label: 'ArrayList<String> nesnesi tanımlama', re: /\bArrayList\s*<\s*String\s*>\s+\w+\s*=\s*new\s+ArrayList\s*<\s*(?:String)?\s*>\s*\(\s*\)\s*;/ },
        { label: '.add(...) ile eleman ekleme', re: /\.add\s*\(\s*"[^"]+"\s*\)\s*;/ },
        { label: 'Gelişmiş for döngüsü ve çıktı', re: /\bfor\s*\(\s*String\s+\w+\s*:\s*\w+\s*\)[\s\S]*System\.out\.println\s*\(/ }
      ]
    },
    {
      id: 'java-v45-m3',
      lang: 'java',
      level: 'Orta',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Java Metot Aşırı Yükleme',
      title: 'Java Simülatör: Metot Aşırı Yükleme (Overloading) ile Alan Hesabı',
      desc: 'Aynı ada sahip iki statik alan metodu tanımla: tek parametreli kare alanı alan(int kenar) ve iki parametreli dikdörtgen alanı alan(int kisa, int uzun). Her ikisini main içinden çağırıp yazdır. (Yapısal simülatör imzaları kontrol eder.)',
      inputSpec: 'alan(5) ve alan(4, 9)',
      expectedOutput: '25 ve 36',
      criteria: 'Tek parametreli alan(int) (35p) · iki parametreli alan(int, int) aşırı yüklemesi (40p) · main çağrıları ve çıktı (25p)',
      starter: 'public class Main {\n  // Aynı isimde iki farklı parametreli alan metodu tanımla\n  public static void main(String[] args) {\n    // Kare ve dikdörtgen alanlarını çağırıp ekrana yazdır\n  }\n}\n',
      solution: 'public class Main {\n  static int alan(int kenar) {\n    return kenar * kenar;\n  }\n  static int alan(int kisa, int uzun) {\n    return kisa * uzun;\n  }\n  public static void main(String[] args) {\n    System.out.println(alan(5));\n    System.out.println(alan(4, 9));\n  }\n}\n',
      hints: [
        'Metot aşırı yüklemede metot adı aynı kalır, parametre sayısı veya tipi değişir.',
        'static int alan(int kenar) { return kenar * kenar; } ve static int alan(int a, int b) { return a * b; } yaz.',
        'System.out.println(alan(5)); System.out.println(alan(4, 9));'
      ],
      simChecks: [
        { label: 'Tek parametreli static alan(int) metodu', re: /\bstatic\s+(?:int|double)\s+alan\s*\(\s*(?:int|double)\s+\w+\s*\)/ },
        { label: 'İki parametreli aşırı yüklenmiş alan(int, int)', re: /\bstatic\s+(?:int|double)\s+alan\s*\(\s*(?:int|double)\s+\w+\s*,\s*(?:int|double)\s+\w+\s*\)/ },
        { label: 'Her iki metotta return ifadesi', re: /\breturn\b[\s\S]*\breturn\b/ },
        { label: 'main içinde alan(...) çağrısı ve çıktı', re: /System\.out\.println\s*\([^)]*alan\s*\(/ }
      ]
    },

    // İleri (java-v45-i1..i3)
    {
      id: 'java-v45-i1',
      lang: 'java',
      level: 'İleri',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Java Kapsülleme (Encapsulation)',
      title: 'Java Simülatör: Private Alan ve Getter/Setter ile Hesap Sınıfı',
      desc: 'private bakiye alanı, okuyucu getBakiye() metodu ve negatif değerleri reddeden koşullu setBakiye(double tutar) metodu içeren bir Hesap sınıfı yazıp main içinde test et. (Simülatör kapsülleme yapısını kontrol eder.)',
      inputSpec: 'Hesap sınıfı: private double bakiye, getBakiye(), setBakiye(500)',
      expectedOutput: '500.0',
      criteria: 'private alan tanımı (30p) · public getter metodu (30p) · koşullu setter ve main kullanımı (40p)',
      starter: 'class Hesap {\n  // Gizli bakiye alanı ile güvenli okuma ve güncelleme metotlarını yaz\n}\npublic class Main {\n  public static void main(String[] args) {\n    // Hesap nesnesi oluşturup bakiyeyi güncelle ve yazdır\n  }\n}\n',
      solution: 'class Hesap {\n  private double bakiye;\n  public double getBakiye() {\n    return bakiye;\n  }\n  public void setBakiye(double tutar) {\n    if (tutar >= 0) {\n      this.bakiye = tutar;\n    }\n  }\n}\npublic class Main {\n  public static void main(String[] args) {\n    Hesap h = new Hesap();\n    h.setBakiye(500);\n    System.out.println(h.getBakiye());\n  }\n}\n',
      hints: [
        'Kapsülleme için alanı private double bakiye; olarak tanımla ki dışarıdan doğrudan değiştirilemesin.',
        'public void setBakiye(double tutar) içinde if (tutar >= 0) kontrolü ekle.',
        'Hesap h = new Hesap(); h.setBakiye(500); System.out.println(h.getBakiye());'
      ],
      simChecks: [
        { label: 'private erişim belirleyicili alan', re: /\bprivate\s+(?:double|int)\s+\w+\s*(?:=[^;]+)?;/ },
        { label: 'public getter metodu (get...)', re: /\bpublic\s+(?:double|int)\s+get[A-Z]\w*\s*\(\s*\)/ },
        { label: 'Koşullu public setter metodu (set...)', re: /\bpublic\s+void\s+set[A-Z]\w*\s*\([^)]+\)\s*\{[\s\S]*\bif\s*\(/ },
        { label: 'Nesne oluşturma ve System.out.println() çıktısı', re: /\bnew\s+Hesap\s*\([^)]*\)[\s\S]*System\.out\.println\s*\(/ }
      ]
    },
    {
      id: 'java-v45-i2',
      lang: 'java',
      level: 'İleri',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Java İstisna Yönetimi',
      title: 'Java Simülatör: ArithmeticException Yakalama ve Finally',
      desc: 'Sıfıra bölme işlemini try bloğuna al, catch (ArithmeticException e) ile yakalayıp uyarı yazdır ve her koşulda çalışan finally bloğunda kapanış mesajı üret. (Simülatör istisna yönetimi yapısını doğrular.)',
      inputSpec: 'int a = 100, b = 0;',
      expectedOutput: 'Sıfıra bölünemez! / İşlem tamamlandı.',
      criteria: 'try bloğunda bölme (30p) · catch (ArithmeticException) (40p) · finally bloğu ve çıktılar (30p)',
      starter: 'public class Main {\n  public static void main(String[] args) {\n    int a = 100;\n    int b = 0;\n    // Hata yakalama ve her durumda çalışan kapanış bloğunu yaz\n  }\n}\n',
      solution: 'public class Main {\n  public static void main(String[] args) {\n    int a = 100;\n    int b = 0;\n    try {\n      System.out.println(a / b);\n    } catch (ArithmeticException e) {\n      System.out.println("Sıfıra bölünemez!");\n    } finally {\n      System.out.println("İşlem tamamlandı.");\n    }\n  }\n}\n',
      hints: [
        'Bölme işlemini (a / b) try { ... } bloğuna yerleştir.',
        'Java’da tam sayı sıfıra bölme hatası ArithmeticException türündedir.',
        'try { System.out.println(a / b); } catch (ArithmeticException e) { System.out.println("Sıfıra bölünemez!"); } finally { System.out.println("İşlem tamamlandı."); }'
      ],
      simChecks: [
        { label: 'try bloğu içinde bölme işlemi', re: /\btry\s*\{[\s\S]*\w+\s*\/(?!\/)\s*\w+/ },
        { label: 'ArithmeticException yakalayan catch bloğu', re: /\bcatch\s*\(\s*ArithmeticException\s+\w+\s*\)\s*\{/ },
        { label: 'finally kapanış bloğu', re: /\bfinally\s*\{/ },
        { label: 'System.out.println() ile bilgilendirme', re: /System\.out\.println\s*\(.+\)\s*;/ }
      ]
    },
    {
      id: 'java-v45-i3',
      lang: 'java',
      level: 'İleri',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Java HashMap Sözlük Yapısı',
      title: 'Java Simülatör: HashMap<String, Integer> ile Stok Takibi',
      desc: 'java.util.HashMap kullanarak ürün adı ve stok adedini tutan bir sözlük oluştur; .put(...) ile en az iki ürün ekleyip .get(...) veya .getOrDefault(...) ile bir ürünün stoğunu yazdır. (Yapısal simülatörle kontrol edilir.)',
      inputSpec: 'stok: "Defter" -> 25, "Kalem" -> 40',
      expectedOutput: 'Defter stoğu: 25',
      criteria: 'HashMap<String, Integer> tanımı (35p) · .put() kayıt ekleme (35p) · .get()/.getOrDefault() ve çıktı (30p)',
      starter: 'public class Main {\n  public static void main(String[] args) {\n    // Ürün-adet eşleştirmesi yapan sözlük kur, kayıt ekle ve sorgula\n  }\n}\n',
      solution: 'import java.util.HashMap;\npublic class Main {\n  public static void main(String[] args) {\n    HashMap<String, Integer> stok = new HashMap<>();\n    stok.put("Defter", 25);\n    stok.put("Kalem", 40);\n    System.out.println("Defter stoğu: " + stok.get("Defter"));\n  }\n}\n',
      hints: [
        'Dosya başına import java.util.HashMap; ekle ve HashMap<String, Integer> stok = new HashMap<>(); tanımla.',
        'Kayıt eklemek için stok.put("Defter", 25);, okumak için stok.get("Defter") kullan.',
        'HashMap<String, Integer> stok = new HashMap<>(); stok.put("Defter", 25); System.out.println(stok.get("Defter"));'
      ],
      simChecks: [
        { label: 'HashMap<String, Integer> tanımlama', re: /\bHashMap\s*<\s*String\s*,\s*Integer\s*>\s+\w+\s*=\s*new\s+HashMap\s*<\s*(?:String\s*,\s*Integer)?\s*>\s*\(\s*\)\s*;/ },
        { label: '.put(...) ile stok kaydı ekleme', re: /\.put\s*\(\s*"[^"]+"\s*,\s*\d+\s*\)\s*;/ },
        { label: '.get() veya .getOrDefault() ile stok okuma', re: /\.get(?:OrDefault)?\s*\(\s*"[^"]+"/ },
        { label: 'System.out.println() ile sonuç yazdırma', re: /System\.out\.println\s*\(.+\)\s*;/ }
      ]
    },

    // ==================== KOTLIN (lang: 'kotlin') — 9 SIMÜLATÖR GÖREVİ ====================
    // Başlangıç (kt-v45-b1..b3)
    {
      id: 'kt-v45-b1',
      lang: 'kotlin',
      level: 'Başlangıç',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Kotlin val/var & String Şablonu',
      title: 'Kotlin Simülatör: val, var ve String Şablonu ile Profil Özeti',
      desc: 'Değişmeyen öğrenci adını val, güncellenebilir puanı var ile tanımla; puanı artırdıktan sonra "$ad - Puan: $puan" string şablonuyla yazdır. (Bu görev tarayıcı içi yapısal simülatörle doğrulanır.)',
      inputSpec: 'val ad = "Deniz", var puan = 80 (+15)',
      expectedOutput: 'Deniz - Puan: 95',
      criteria: 'val ve var tanımları (35p) · String şablonu ($degisken) (35p) · println çıktısı (30p)',
      starter: 'fun main() {\n  // Sabit ad ve değişebilir puan tanımlayıp şablon metinle yazdır\n}\n',
      solution: 'fun main() {\n  val ad = "Deniz"\n  var puan = 80\n  puan += 15\n  println("$ad - Puan: $puan")\n}\n',
      hints: [
        'Değişmeyen değerler için val, sonradan güncellenecek değerler için var kullanılır.',
        'Kotlin metin şablonlarında değişkenin başına $ koymak yeterlidir: "$ad - Puan: $puan".',
        'val ad = "Deniz"; var puan = 80; puan += 15; println("$ad - Puan: $puan")'
      ],
      simChecks: [
        { label: 'val sabit metin değişkeni', re: /\bval\s+\w+\s*=\s*"[^"]+"/ },
        { label: 'var değiştirilebilir sayı değişkeni', re: /\bvar\s+\w+\s*=\s*\d+/ },
        { label: 'String şablonu ($degisken veya ${...})', re: /"[^"]*\$(?:\w+|\{[^}]+\})[^"]*"/ },
        { label: 'println() çıktı çağrısı', re: /\bprintln\s*\([^)]+\)/ }
      ]
    },
    {
      id: 'kt-v45-b2',
      lang: 'kotlin',
      level: 'Başlangıç',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Kotlin Null Güvenliği',
      title: 'Kotlin Simülatör: Güvenli Çağrı (?.) ve Elvis (?:) Operatörü',
      desc: 'String? türünde null olabilen bir takma ad değişkeni tanımla; ?. güvenli çağrı operatörüyle uzunluğunu okuyup null durumunda ?: (Elvis) operatörüyle varsayılan 0 değerini yazdır. (Yapısal simülatör kontrolüyle doğrulanır.)',
      inputSpec: 'val takmaAd: String? = null',
      expectedOutput: '0',
      criteria: 'Nullable String? bildirimi (30p) · ?. güvenli çağrı (35p) · ?: Elvis operatörü ve println (35p)',
      starter: 'fun main() {\n  // Boş olabilen metin tanımla ve güvenli uzunluk okumasını yazdır\n}\n',
      solution: 'fun main() {\n  val takmaAd: String? = null\n  val uzunluk = takmaAd?.length ?: 0\n  println(uzunluk)\n}\n',
      hints: [
        'Null alabilen metin tipi String? olarak yazılır: val takmaAd: String? = null.',
        'takmaAd?.length null ise null döner; sonuna ?: 0 ekleyerek varsayılan değer ver.',
        'val takmaAd: String? = null; val uzunluk = takmaAd?.length ?: 0; println(uzunluk)'
      ],
      simChecks: [
        { label: 'Nullable tip (String?) bildirimi', re: /:\s*String\?/ },
        { label: '?. güvenli çağrı operatörü', re: /\w+\?\.\w+/ },
        { label: '?: Elvis varsayılan değer operatörü', re: /\?:/ },
        { label: 'println() ile güvenli çıktı', re: /\bprintln\s*\([^)]+\)/ }
      ]
    },
    {
      id: 'kt-v45-b3',
      lang: 'kotlin',
      level: 'Başlangıç',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Kotlin Aralık Döngüsü',
      title: 'Kotlin Simülatör: for (i in 1..n) ile Faktöriyel Hesabı',
      desc: 'Verilen n = 5 sayısı için Kotlin aralık döngüsü for (i in 1..n) kullanarak faktöriyel (5! = 120) değerini hesapla ve yazdır. (Simülatör döngü ve biriktirme yapısını kontrol eder.)',
      inputSpec: 'val n = 5',
      expectedOutput: '120',
      criteria: 'for (i in 1..n) döngüsü (40p) · çarpım biriktirme (35p) · println çıktısı (25p)',
      starter: 'fun main() {\n  val n = 5\n  // 1’den n’e kadar çarpım hesaplayıp ekrana yazdır\n}\n',
      solution: 'fun main() {\n  val n = 5\n  var faktoriyel = 1\n  for (i in 1..n) {\n    faktoriyel *= i\n  }\n  println(faktoriyel)\n}\n',
      hints: [
        'Sonucu biriktirmek için var faktoriyel = 1 tanımla.',
        'for (i in 1..n) döngüsü içinde faktoriyel *= i yaz.',
        'var faktoriyel = 1; for (i in 1..n) faktoriyel *= i; println(faktoriyel)'
      ],
      simChecks: [
        { label: 'for (... in 1..n) aralık döngüsü', re: /\bfor\s*\(\s*\w+\s+in\s+1\.\.(?:\w+|\d+)\s*\)/ },
        { label: 'var ile 1’den başlayan biriktirici', re: /\bvar\s+\w+\s*=\s*1\b/ },
        { label: 'Çarpım biriktirme (*= veya * i)', re: /\*=\s*\w+|=\s*\w+\s*\*\s*\w+/ },
        { label: 'println() ile sonucu yazdırma', re: /\bprintln\s*\([^)]+\)/ }
      ]
    },

    // Orta (kt-v45-m1..m3)
    {
      id: 'kt-v45-m1',
      lang: 'kotlin',
      level: 'Orta',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Kotlin Tek Satırlı Fonksiyon',
      title: 'Kotlin Simülatör: Varsayılan Parametreli Tek İfadeli Fonksiyon',
      desc: 'Varsayılan KDV oranı 0.20 olan tek satırlı (=) bir fiyat hesaplama fonksiyonu tanımla ve main içinde çağırarak sonucu yazdır. (Yapısal simülatör fonksiyon imzasını doğrular.)',
      inputSpec: 'kdvliFiyat(tutar: Double, oran: Double = 0.20)',
      expectedOutput: '120.0',
      criteria: 'Varsayılan değerli parametre (35p) · tek ifadeli fun ... = ... (35p) · çağrı ve println (30p)',
      starter: '// Varsayılan KDV oranlı tek satırlık fonksiyonu buraya yaz\nfun main() {\n  // Fonksiyonu 100.0 tutarıyla çağırıp yazdır\n}\n',
      solution: 'fun kdvliFiyat(tutar: Double, oran: Double = 0.20) = tutar * (1 + oran)\nfun main() {\n  println(kdvliFiyat(100.0))\n}\n',
      hints: [
        'Kotlin’de parametreye varsayılan değer tipin yanına = ile verilir: oran: Double = 0.20.',
        'Süslü parantez yerine eşittir kullanarak tek ifadeli fonksiyon yazabilirsin: fun f(...) = tutar * (1 + oran).',
        'fun kdvliFiyat(tutar: Double, oran: Double = 0.20) = tutar * (1 + oran)'
      ],
      simChecks: [
        { label: 'Varsayılan Double parametreli fun tanımı', re: /\bfun\s+\w+\s*\([^)]*:\s*Double\s*=\s*0\.\d+[^)]*\)/ },
        { label: 'Tek ifadeli (=) fonksiyon gövdesi', re: /\bfun\s+\w+\s*\([^)]*\)(?:\s*:\s*Double)?\s*=/ },
        { label: 'KDV katsayı hesabı (1 + oran)', re: /1(?:\.0)?\s*\+\s*\w+/ },
        { label: 'println() içinde fonksiyon çağrısı', re: /\bprintln\s*\([^)]*\w+\s*\([^)]+\)/ }
      ]
    },
    {
      id: 'kt-v45-m2',
      lang: 'kotlin',
      level: 'Orta',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Kotlin MutableList & Map',
      title: 'Kotlin Simülatör: mutableListOf ve .map {} ile Fiyat Güncelleme',
      desc: 'mutableListOf ile bir fiyat listesi oluştur, .add(...) ile yeni bir fiyat ekle ve .map { ... } kullanarak tüm fiyatlara %10 indirim uygulayıp yeni listeyi yazdır. (Simülatör koleksiyon dönüşümünü doğrular.)',
      inputSpec: 'fiyatlar = mutableListOf(100, 200, 300) + .add(400)',
      expectedOutput: '[90.0, 180.0, 270.0, 360.0]',
      criteria: 'mutableListOf ve .add() (35p) · .map { ... } dönüşümü (40p) · println çıktısı (25p)',
      starter: 'fun main() {\n  // Değiştirilebilir fiyat listesi kur, eleman ekle ve indirimli listeyi üret\n}\n',
      solution: 'fun main() {\n  val fiyatlar = mutableListOf(100, 200, 300)\n  fiyatlar.add(400)\n  val indirimli = fiyatlar.map { it * 0.9 }\n  println(indirimli)\n}\n',
      hints: [
        'Eleman eklenebilen liste için listOf değil mutableListOf(...) kullanılır.',
        'Listeye .add(400) ekledikten sonra .map { it * 0.9 } ile her elemanı dönüştür.',
        'val fiyatlar = mutableListOf(100, 200, 300); fiyatlar.add(400); println(fiyatlar.map { it * 0.9 })'
      ],
      simChecks: [
        { label: 'mutableListOf(...) ile değiştirilebilir liste', re: /\bmutableListOf\s*\(/ },
        { label: '.add(...) ile yeni eleman ekleme', re: /\.add\s*\(\s*\d+\s*\)/ },
        { label: '.map { ... } ile liste dönüştürme', re: /\.map\s*\{[^}]+\}/ },
        { label: 'println() ile yeni listeyi yazdırma', re: /\bprintln\s*\([^)]+\)/ }
      ]
    },
    {
      id: 'kt-v45-m3',
      lang: 'kotlin',
      level: 'Orta',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Kotlin when & Aralık Eşleştirme',
      title: 'Kotlin Simülatör: when ile Ay Numarasına Göre Mevsim',
      desc: 'Verilen ay numarasını when (ay) ifadesi ve in 3..5 gibi aralık eşleştirmeleriyle mevsime dönüştür (else dalı dahil) ve ekrana yazdır. (Yapısal simülatör when dallarını kontrol eder.)',
      inputSpec: 'val ay = 4',
      expectedOutput: 'İlkbahar',
      criteria: 'when (ay) ifadesi (35p) · in a..b aralık eşleştirmesi (40p) · else dalı ve println (25p)',
      starter: 'fun main() {\n  val ay = 4\n  // Ay numarasına göre mevsim adını belirleyip yazdır\n}\n',
      solution: 'fun main() {\n  val ay = 4\n  val mevsim = when (ay) {\n    in 3..5 -> "İlkbahar"\n    in 6..8 -> "Yaz"\n    in 9..11 -> "Sonbahar"\n    12, 1, 2 -> "Kış"\n    else -> "Geçersiz"\n  }\n  println(mevsim)\n}\n',
      hints: [
        'Kotlin when ifadesinde ardışık değerleri in 3..5 -> "İlkbahar" şeklinde gruplayabilirsin.',
        'when bir değer döndürebildiği için sonucu doğrudan val mevsim = when (ay) { ... } şeklinde ata ve else -> ekle.',
        'val mevsim = when (ay) { in 3..5 -> "İlkbahar"; in 6..8 -> "Yaz"; in 9..11 -> "Sonbahar"; 12, 1, 2 -> "Kış"; else -> "Geçersiz" }; println(mevsim)'
      ],
      simChecks: [
        { label: 'Parametreli when (...) ifadesi', re: /\bwhen\s*\(\s*\w+\s*\)\s*\{/ },
        { label: 'in a..b aralık dalı (ör. in 3..5 ->)', re: /\bin\s+\d+\.\.\d+\s*->/ },
        { label: 'else varsayılan dalı', re: /\belse\s*->/ },
        { label: 'println() ile mevsim çıktısı', re: /\bprintln\s*\([^)]+\)/ }
      ]
    },

    // İleri (kt-v45-i1..i3)
    {
      id: 'kt-v45-i1',
      lang: 'kotlin',
      level: 'İleri',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Kotlin Data Class',
      title: 'Kotlin Simülatör: data class Öğrenci Modeli ve copy()',
      desc: 'ad, sinif ve puan özelliklerine sahip bir data class Ogrenci tanımla; main içinde bir örnek oluşturup .copy(...) metoduyla puanı güncellenmiş yeni kopyasını yazdır. (Simülatör data class yapısını doğrular.)',
      inputSpec: 'data class Ogrenci(val ad: String, val sinif: String, val puan: Int)',
      expectedOutput: 'Ogrenci(ad=Selin, sinif=11-A, puan=95)',
      criteria: 'data class bildirimi (35p) · birincil yapıcı val alanları (30p) · .copy() kullanımı ve println (35p)',
      starter: '// Öğrenci veri modelini buraya tanımla\nfun main() {\n  // Bir öğrenci nesnesi üret, puanını güncelleyerek kopyala ve yazdır\n}\n',
      solution: 'data class Ogrenci(val ad: String, val sinif: String, val puan: Int)\nfun main() {\n  val ogr = Ogrenci("Selin", "11-A", 85)\n  val guncel = ogr.copy(puan = 95)\n  println(guncel)\n}\n',
      hints: [
        'Veri taşıyan sınıflar Kotlin’de data class Ogrenci(val ad: String, ...) şeklinde tek satırda yazılır.',
        'data class otomatik olarak .copy(...) üretir: ogr.copy(puan = 95).',
        'data class Ogrenci(val ad: String, val sinif: String, val puan: Int); val guncel = Ogrenci("Selin", "11-A", 85).copy(puan = 95); println(guncel)'
      ],
      simChecks: [
        { label: 'data class bildirimi', re: /\bdata\s+class\s+\w+\s*\(/ },
        { label: 'Birincil yapıcıda val String özelliği', re: /\bdata\s+class\s+\w+\s*\([^)]*\bval\s+\w+\s*:\s*String/ },
        { label: '.copy(...) ile değişmez kopyalama', re: /\.copy\s*\([^)]+\)/ },
        { label: 'println() ile model çıktısı', re: /\bprintln\s*\([^)]+\)/ }
      ]
    },
    {
      id: 'kt-v45-i2',
      lang: 'kotlin',
      level: 'İleri',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Kotlin GroupBy & Sıralama',
      title: 'Kotlin Simülatör: sortedByDescending ve groupBy Analizi',
      desc: 'Şube ve puan ikililerinden oluşan bir liste tanımla; önce .sortedByDescending { ... } ile puana göre azalan sırala, ardından .groupBy { ... } ile şubeye göre gruplayıp yazdır. (Yapısal simülatör zinciri kontrol eder.)',
      inputSpec: 'listOf("10-A" to 85, "10-B" to 92, "10-A" to 96)',
      expectedOutput: '{10-A=[(10-A, 96), (10-A, 85)], 10-B=[(10-B, 92)]}',
      criteria: 'listOf veri kümesi (25p) · .sortedByDescending { ... } (35p) · .groupBy { ... } ve println (40p)',
      starter: 'fun main() {\n  // Şube-puan listesi oluştur, yüksekten düşüğe sırala ve şubeye göre grupla\n}\n',
      solution: 'fun main() {\n  val kayitlar = listOf("10-A" to 85, "10-B" to 92, "10-A" to 96)\n  val analiz = kayitlar.sortedByDescending { it.second }.groupBy { it.first }\n  println(analiz)\n}\n',
      hints: [
        'İkili verileri listOf("10-A" to 85, "10-B" to 92, "10-A" to 96) şeklinde kolayca tanımlayabilirsin.',
        'Sıralama için .sortedByDescending { it.second }, gruplama için .groupBy { it.first } zincirle.',
        'val analiz = kayitlar.sortedByDescending { it.second }.groupBy { it.first }; println(analiz)'
      ],
      simChecks: [
        { label: 'listOf(...) ile veri kümesi tanımlama', re: /\blistOf\s*\(/ },
        { label: '.sortedByDescending { ... } azalan sıralama', re: /\.sortedByDescending\s*\{[^}]+\}/ },
        { label: '.groupBy { ... } ile gruplama', re: /\.groupBy\s*\{[^}]+\}/ },
        { label: 'println() ile analiz çıktısı', re: /\bprintln\s*\([^)]+\)/ }
      ]
    },
    {
      id: 'kt-v45-i3',
      lang: 'kotlin',
      level: 'İleri',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Kotlin Genişletme Fonksiyonu',
      title: 'Kotlin Simülatör: Int İçin Genişletme Fonksiyonu (ciftMi)',
      desc: 'Int türüne fun Int.ciftMi(): Boolean genişletme fonksiyonu (extension function) ekle; this % 2 == 0 mantığıyla sayının çift olup olmadığını döndür ve main içinde sayi.ciftMi() çağrısını yazdır. (Simülatör genişletme imzasını doğrular.)',
      inputSpec: 'val sayi = 14',
      expectedOutput: 'true',
      criteria: 'fun Int.ciftMi() imzası (40p) · this % 2 == 0 mantığı (35p) · .ciftMi() çağrısı ve println (25p)',
      starter: '// Int türü için çift sayı kontrolü yapan genişletme fonksiyonunu tanımla\nfun main() {\n  val sayi = 14\n  // Genişletme fonksiyonunu sayi üzerinde çağırıp yazdır\n}\n',
      solution: 'fun Int.ciftMi(): Boolean = this % 2 == 0\nfun main() {\n  val sayi = 14\n  println(sayi.ciftMi())\n}\n',
      hints: [
        'Genişletme fonksiyonlarında hedef tip, fonksiyon adının önüne nokta ile yazılır: fun Int.ciftMi().',
        'Fonksiyon gövdesinde alıcı nesneye this ile erişilir: this % 2 == 0.',
        'fun Int.ciftMi(): Boolean = this % 2 == 0; fun main() { val sayi = 14; println(sayi.ciftMi()) }'
      ],
      simChecks: [
        { label: 'fun Int.ciftMi() genişletme fonksiyonu imzası', re: /\bfun\s+Int\.ciftMi\s*\(\s*\)/ },
        { label: 'this % 2 == 0 çift sayı kontrolü', re: /\bthis\s*%\s*2\s*==\s*0/ },
        { label: 'Değer üzerinde .ciftMi() çağrısı', re: /(?:\w+|\d+)\.ciftMi\s*\(\s*\)/ },
        { label: 'println() ile boolean çıktı', re: /\bprintln\s*\([^)]+\)/ }
      ]
    },

    // ==================== PHP (lang: 'php') — 9 SIMÜLATÖR GÖREVİ ====================
    // Başlangıç (php-v45-b1..b3)
    {
      id: 'php-v45-b1',
      lang: 'php',
      level: 'Başlangıç',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'PHP Değişken & Birleştirme',
      title: 'PHP Simülatör: Değişkenler ve Nokta (.) ile Öğrenci Etiketi',
      desc: 'PHP’de $ad ve $sinif değişkenlerini tanımlayıp nokta (.) birleştirme operatörüyle tek bir metin oluştur ve echo ile yazdır. (Bu görev tarayıcı içi yapısal simülatörle değerlendirilir.)',
      inputSpec: '$ad = "Mert", $sinif = "10-B"',
      expectedOutput: 'Öğrenci: Mert (10-B)',
      criteria: 'İki $ değişken tanımı (30p) · nokta (.) ile birleştirme (40p) · echo çıktısı (30p)',
      starter: '<?php\n// Ad ve sınıf değişkenlerini tanımlayıp birleştirerek ekrana yazdır\n?>\n',
      solution: '<?php\n$ad = "Mert";\n$sinif = "10-B";\necho "Öğrenci: " . $ad . " (" . $sinif . ")";\n?>\n',
      hints: [
        'PHP değişkenleri $ işaretiyle başlar ve satırlar noktalı virgül (;) ile biter.',
        'PHP’de metin birleştirme + yerine nokta (.) operatörüyle yapılır.',
        '$ad = "Mert"; $sinif = "10-B"; echo "Öğrenci: " . $ad . " (" . $sinif . ")";'
      ],
      simChecks: [
        { label: 'En az iki PHP $ metin değişkeni', re: /\$\w+\s*=\s*["'][^"']+["']\s*;[\s\S]*\$\w+\s*=\s*["'][^"']+["']\s*;/ },
        { label: 'Nokta (.) operatörüyle metin birleştirme', re: /(?:\$\w+|["'][^"']*["'])\s*\.\s*(?:\$\w+|["'][^"']*["'])/ },
        { label: 'echo ile çıktı yazdırma', re: /\becho\s+[^;]+;/ }
      ]
    },
    {
      id: 'php-v45-b2',
      lang: 'php',
      level: 'Başlangıç',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'PHP Koşul & İndirim',
      title: 'PHP Simülatör: if / elseif / else ile Kademeli İndirim',
      desc: '$tutar 500 ve üzeriyse %20, 250 ve üzeriyse %10, aksi hâlde %0 indirim uygulayan if / elseif / else yapısını yazıp ödenecek tutarı echo ile göster. (Yapısal simülatör kontrolüyle doğrulanır.)',
      inputSpec: '$tutar = 350;',
      expectedOutput: '315',
      criteria: 'if (>= 500) koşulu (30p) · elseif (>= 250) ve else dalları (40p) · indirimli tutar ve echo (30p)',
      starter: '<?php\n$tutar = 350;\n// Kademeli indirim oranını belirleyip net tutarı yazdır\n?>\n',
      solution: '<?php\n$tutar = 350;\nif ($tutar >= 500) {\n  $oran = 0.20;\n} elseif ($tutar >= 250) {\n  $oran = 0.10;\n} else {\n  $oran = 0;\n}\n$net = $tutar * (1 - $oran);\necho $net;\n?>\n',
      hints: [
        'PHP’de ikinci koşul için bitişik elseif (...) yazımı tercih edilir.',
        'Oranı belirledikten sonra $net = $tutar * (1 - $oran); ile indirimli fiyatı hesapla.',
        'if ($tutar >= 500) { $oran = 0.20; } elseif ($tutar >= 250) { $oran = 0.10; } else { $oran = 0; } echo $tutar * (1 - $oran);'
      ],
      simChecks: [
        { label: 'if (500 sınırı) ana koşulu', re: /\bif\s*\(\s*\$\w+\s*>=\s*500\s*\)/ },
        { label: 'elseif (250 sınırı) ara koşulu', re: /\belseif\s*\(\s*\$\w+\s*>=\s*250\s*\)/ },
        { label: 'else varsayılan dalı', re: /\belse\s*\{/ },
        { label: 'echo ile net tutar çıktısı', re: /\becho\s+[^;]+;/ }
      ]
    },
    {
      id: 'php-v45-b3',
      lang: 'php',
      level: 'Başlangıç',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'PHP İlişkisel Dizi & Foreach',
      title: 'PHP Simülatör: İlişkisel Dizi ve Foreach ile Ders Notları',
      desc: 'Ders adlarını anahtar, notları değer olarak tutan bir ilişkisel dizi (["Ders" => 90, ...]) tanımla ve foreach ($dizi as $ders => $not) döngüsüyle tüm satırları yazdır. (Simülatör dizi ve döngü yapısını doğrular.)',
      inputSpec: '["Matematik" => 90, "Algoritma" => 95, "Web" => 85]',
      expectedOutput: 'Matematik: 90 ...',
      criteria: 'Anahtar => değer ilişkisel dizi (35p) · anahtar-değerli foreach (40p) · echo çıktısı (25p)',
      starter: '<?php\n// Ders ve not eşleştirmelerini ilişkisel dizide tutup döngüyle yazdır\n?>\n',
      solution: '<?php\n$notlar = [\n  "Matematik" => 90,\n  "Algoritma" => 95,\n  "Web" => 85\n];\nforeach ($notlar as $ders => $not) {\n  echo $ders . ": " . $not . "\n";\n}\n?>\n',
      hints: [
        'PHP ilişkisel dizilerinde anahtar ile değer arasına => oku konur: ["Matematik" => 90].',
        'Hem anahtara hem değere erişmek için foreach ($notlar as $ders => $not) yapısını kullan.',
        'foreach ($notlar as $ders => $not) { echo $ders . ": " . $not; }'
      ],
      simChecks: [
        { label: 'Anahtar => değer ilişkisel dizi tanımı', re: /["'][^"']+["']\s*=>\s*\d+/ },
        { label: 'Anahtar-değerli foreach ($dizi as $k => $v)', re: /\bforeach\s*\(\s*\$\w+\s+as\s+\$\w+\s*=>\s*\$\w+\s*\)/ },
        { label: 'echo ile satır yazdırma', re: /\becho\s+[^;]+;/ }
      ]
    },

    // Orta (php-v45-m1..m3)
    {
      id: 'php-v45-m1',
      lang: 'php',
      level: 'Orta',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'PHP Fonksiyon & Varsayılan Parametre',
      title: 'PHP Simülatör: Varsayılan KDV Parametreli Fiyat Fonksiyonu',
      desc: 'İkinci parametresi varsayılan olarak $kdv = 0.20 alan bir PHP fonksiyonu yaz; KDV dahil fiyatı return ile döndür ve echo ile çağır. (Yapısal simülatör fonksiyon imzasını kontrol eder.)',
      inputSpec: 'kdvliFiyat(250) -> varsayılan %20 KDV',
      expectedOutput: '300',
      criteria: 'Varsayılan parametreli function (40p) · return ile KDV hesabı (35p) · echo çağrısı (25p)',
      starter: '<?php\n// Varsayılan KDV oranlı fiyat hesaplama fonksiyonu tanımla ve çağır\n?>\n',
      solution: '<?php\nfunction kdvliFiyat($fiyat, $kdv = 0.20) {\n  return $fiyat * (1 + $kdv);\n}\necho kdvliFiyat(250);\n?>\n',
      hints: [
        'Varsayılan parametre değeri fonksiyon imzasında atanır: function kdvliFiyat($fiyat, $kdv = 0.20).',
        'Gövde içinde return $fiyat * (1 + $kdv); ile KDV dahil tutarı döndür.',
        'function kdvliFiyat($fiyat, $kdv = 0.20) { return $fiyat * (1 + $kdv); } echo kdvliFiyat(250);'
      ],
      simChecks: [
        { label: 'Varsayılan parametreli function tanımı', re: /\bfunction\s+\w+\s*\(\s*\$\w+\s*,\s*\$\w+\s*=\s*0\.\d+\s*\)/ },
        { label: 'return ile çarpım hesabı döndürme', re: /\breturn\s+[^;]*\*[^;]+;/ },
        { label: '1 + $kdv oran katsayısı', re: /1\s*\+\s*\$\w+/ },
        { label: 'echo ile fonksiyon çağrısı', re: /\becho\s+\w+\s*\(.+\)\s*;/ }
      ]
    },
    {
      id: 'php-v45-m2',
      lang: 'php',
      level: 'Orta',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'PHP Dizi Fonksiyonları',
      title: 'PHP Simülatör: array_filter ve count ile Sınıf Başarı Analizi',
      desc: 'Verilen notlar dizisinden 60 ve üzeri notları array_filter() ile ayır, count() ile geçen öğrenci sayısını hesaplayıp echo ile yazdır. (Simülatör dizi fonksiyonu kullanımını doğrular.)',
      inputSpec: '$notlar = [45, 72, 88, 55, 91, 64];',
      expectedOutput: '4',
      criteria: 'array_filter() ile 60+ filtreleme (45p) · count() ile sayma (35p) · echo çıktısı (20p)',
      starter: '<?php\n$notlar = [45, 72, 88, 55, 91, 64];\n// 60 ve üzeri notları süzüp kaç kişinin geçtiğini yazdır\n?>\n',
      solution: '<?php\n$notlar = [45, 72, 88, 55, 91, 64];\n$gecenler = array_filter($notlar, function ($n) {\n  return $n >= 60;\n});\necho count($gecenler);\n?>\n',
      hints: [
        'Diziden yalnızca belirli bir eşiği geçen elemanları süzmek için PHP’nin yerleşik array_filter() fonksiyonunu ve bir koşul fonksiyonunu kullan.',
        'array_filter($notlar, function($n) { return $n >= 60; }) ile geçenleri ayırıp eleman sayısını count() ile hesapla.',
        '$gecenler = array_filter($notlar, fn($n) => $n >= 60); echo count($gecenler);'
      ],
      simChecks: [
        { label: 'array_filter() çağrısı', re: /\barray_filter\s*\(\s*\$\w+\s*,/ },
        { label: '60 ve üzeri (>= 60) filtre şartı', re: />=\s*60/ },
        { label: 'count() ile eleman sayımı', re: /\bcount\s*\(/ },
        { label: 'echo ile sonucu yazdırma', re: /\becho\s+[^;]+;/ }
      ]
    },
    {
      id: 'php-v45-m3',
      lang: 'php',
      level: 'Orta',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'PHP Veri Doğrulama',
      title: 'PHP Simülatör: filter_var ile E-Posta Biçim Doğrulama',
      desc: 'Verilen e-posta adresini filter_var($email, FILTER_VALIDATE_EMAIL) ile denetle; geçerliyse "Geçerli e-posta", değilse "Geçersiz e-posta" yazdır. (Yapısal simülatör doğrulama kalıbını kontrol eder.)',
      inputSpec: '$email = "ogrenci@littlecode.edu.tr";',
      expectedOutput: 'Geçerli e-posta',
      criteria: 'filter_var(..., FILTER_VALIDATE_EMAIL) (45p) · if/else karar yapısı (30p) · echo çıktısı (25p)',
      starter: '<?php\n$email = "ogrenci@littlecode.edu.tr";\n// E-posta adresinin geçerli olup olmadığını kontrol edip sonucu yazdır\n?>\n',
      solution: '<?php\n$email = "ogrenci@littlecode.edu.tr";\nif (filter_var($email, FILTER_VALIDATE_EMAIL)) {\n  echo "Geçerli e-posta";\n} else {\n  echo "Geçersiz e-posta";\n}\n?>\n',
      hints: [
        'PHP’de yerleşik e-posta doğrulaması için filter_var($email, FILTER_VALIDATE_EMAIL) kullanılır.',
        'Sonucu if (...) { ... } else { ... } bloğunda değerlendirip echo ile mesaj yazdır.',
        'if (filter_var($email, FILTER_VALIDATE_EMAIL)) { echo "Geçerli e-posta"; } else { echo "Geçersiz e-posta"; }'
      ],
      simChecks: [
        { label: 'filter_var(..., FILTER_VALIDATE_EMAIL) doğrulaması', re: /\bfilter_var\s*\(\s*\$\w+\s*,\s*FILTER_VALIDATE_EMAIL\s*\)/ },
        { label: 'if / else karar bloğu', re: /\bif\s*\([^)]*\)[\s\S]*\belse\b/ },
        { label: 'echo ile doğrulama çıktısı', re: /\becho\s+[^;]+;/ }
      ]
    },

    // İleri (php-v45-i1..i3)
    {
      id: 'php-v45-i1',
      lang: 'php',
      level: 'İleri',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'PHP Nesne Yönelimli Programlama',
      title: 'PHP Simülatör: __construct ve $this-> ile Ürün Sınıfı',
      desc: 'Urun sınıfı içinde __construct($ad, $fiyat) kurucu metodunu yaz, özelliklere $this-> ile değer ata ve new Urun(...) ile nesne oluşturup ürün özetini yazdır. (Simülatör OOP yapısını kontrol eder.)',
      inputSpec: 'new Urun("Klavye", 850)',
      expectedOutput: 'Klavye - 850 TL',
      criteria: 'class Urun ve __construct (35p) · $this-> özellik ataması (35p) · new Urun() örnekleme ve echo (30p)',
      starter: '<?php\n// Ürün sınıfını, kurucu metodunu ve nesne örneğini oluştur\n?>\n',
      solution: '<?php\nclass Urun {\n  public $ad;\n  public $fiyat;\n  public function __construct($ad, $fiyat) {\n    $this->ad = $ad;\n    $this->fiyat = $fiyat;\n  }\n  public function ozet() {\n    return $this->ad . " - " . $this->fiyat . " TL";\n  }\n}\n$u = new Urun("Klavye", 850);\necho $u->ozet();\n?>\n',
      hints: [
        'PHP’de kurucu metot iki alt çizgiyle yazılır: public function __construct($ad, $fiyat).',
        'Sınıf özelliklerine erişirken $this->ad = $ad; sözdizimini kullan ($ işaretini özellik adında tekrarlama).',
        '$u = new Urun("Klavye", 850); echo $u->ozet();'
      ],
      simChecks: [
        { label: 'class Urun sınıf tanımı', re: /\bclass\s+Urun\b/ },
        { label: '__construct(...) kurucu metodu', re: /\bfunction\s+__construct\s*\([^)]+\)/ },
        { label: '$this-> özellik ataması', re: /\$this->\w+\s*=/ },
        { label: 'new Urun(...) örnekleme ve echo', re: /\bnew\s+Urun\s*\([^)]+\)[\s\S]*\becho\b/ }
      ]
    },
    {
      id: 'php-v45-i2',
      lang: 'php',
      level: 'İleri',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'PHP PDO & SQL Injection Önleme',
      title: 'PHP Simülatör: PDO prepare() ve execute() ile Güvenli Sorgu',
      desc: 'Kullanıcı girdisini SQL metnine doğrudan eklemek yerine $pdo->prepare(...) içinde parametre yer tutucusu (:sinif veya ?) kullan, $stmt->execute([...]) ile bağla ve ->fetchAll() ile oku. (Yapısal simülatör güvenli sorgu kalıbını doğrular.)',
      inputSpec: '$pdo (hazır PDO nesnesi), $sinif = "10-B"',
      expectedOutput: 'SQL Injection korumalı parametreli SELECT sorgusu',
      criteria: '->prepare("SELECT...") (35p) · :param veya ? yer tutucu (30p) · ->execute([...]) ve ->fetch/fetchAll (35p)',
      starter: '<?php\n// $pdo bağlantı nesnesinin hazır olduğu varsayılır\n$sinif = "10-B";\n// Hazırlıklı sorgu ile ilgili sınıftaki öğrencileri güvenli biçimde çek\n?>\n',
      solution: '<?php\n$sinif = "10-B";\n$stmt = $pdo->prepare("SELECT ad, puan FROM ogrenciler WHERE sinif = :sinif");\n$stmt->execute([":sinif" => $sinif]);\n$liste = $stmt->fetchAll(PDO::FETCH_ASSOC);\n?>\n',
      hints: [
        'Sorgu metnine $sinif değişkenini yapıştırma; yerine :sinif veya ? yer tutucusu yaz.',
        '$stmt = $pdo->prepare("SELECT ... WHERE sinif = :sinif"); ardından $stmt->execute([":sinif" => $sinif]); çağır.',
        '$stmt = $pdo->prepare("SELECT ad, puan FROM ogrenciler WHERE sinif = :sinif"); $stmt->execute([":sinif" => $sinif]); $liste = $stmt->fetchAll();'
      ],
      simChecks: [
        { label: '->prepare() ile SELECT hazırlıklı sorgusu', re: /->prepare\s*\(\s*["']SELECT\b[^"']+["']\s*\)/i },
        { label: 'WHERE koşulunda parametre yer tutucusu (:param veya ?)', re: /\bWHERE\s+\w+\s*=\s*(?::\w+|\?)/i },
        { label: '->execute([...]) ile güvenli parametre bağlama', re: /->execute\s*\(\s*\[[^\]]+\]\s*\)/ },
        { label: '->fetch() veya ->fetchAll() ile sonuç okuma', re: /->fetch(?:All)?\s*\(/ }
      ]
    },
    {
      id: 'php-v45-i3',
      lang: 'php',
      level: 'İleri',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'PHP Güvenli JSON & HTML Çıktı',
      title: 'PHP Simülatör: htmlspecialchars ve json_encode ile Güvenli API',
      desc: 'Kullanıcı girdisini htmlspecialchars() ile XSS riskinden arındırıp bir ilişkisel diziye yerleştir, ardından json_encode(..., JSON_UNESCAPED_UNICODE) ile Türkçe karakter dostu JSON çıktısı yazdır. (Simülatör güvenlik ve serileştirme yapısını doğrular.)',
      inputSpec: '$girdi = "<b>Ada Öztürk</b>";',
      expectedOutput: '{"ad":"&lt;b&gt;Ada Öztürk&lt;/b&gt;","durum":"ok"}',
      criteria: 'htmlspecialchars() XSS koruması (35p) · json_encode() serileştirme (40p) · JSON_UNESCAPED_UNICODE ve echo (25p)',
      starter: '<?php\n$girdi = "<b>Ada Öztürk</b>";\n// Metni güvenli hâle getirip Türkçe karakterli JSON çıktısı üret\n?>\n',
      solution: '<?php\n$girdi = "<b>Ada Öztürk</b>";\n$temiz = htmlspecialchars($girdi, ENT_QUOTES, "UTF-8");\n$yanit = ["ad" => $temiz, "durum" => "ok"];\necho json_encode($yanit, JSON_UNESCAPED_UNICODE);\n?>\n',
      hints: [
        'HTML etiketlerini etkisizleştirmek için htmlspecialchars($girdi, ENT_QUOTES, "UTF-8") kullan.',
        'Diziyi JSON metnine çevirirken Türkçe harflerin bozulmaması için ikinci parametreye JSON_UNESCAPED_UNICODE ver.',
        '$temiz = htmlspecialchars($girdi, ENT_QUOTES, "UTF-8"); echo json_encode(["ad" => $temiz], JSON_UNESCAPED_UNICODE);'
      ],
      simChecks: [
        { label: 'htmlspecialchars() XSS temizleme çağrısı', re: /\bhtmlspecialchars\s*\([^)]+\)/ },
        { label: 'json_encode() serileştirme çağrısı', re: /\bjson_encode\s*\([^)]+\)/ },
        { label: 'JSON_UNESCAPED_UNICODE Türkçe karakter bayrağı', re: /\bJSON_UNESCAPED_UNICODE\b/ },
        { label: 'echo ile JSON yanıtı yazdırma', re: /\becho\s+[^;]+;/ }
      ]
    }
  ];

  window.LC_TASKS_V45 = (window.LC_TASKS_V45 || []).concat(PACK);
})();
