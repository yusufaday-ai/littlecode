(function () {
  'use strict';

  const PACK = [
    // ==================== C# (lang: 'forms') — 9 MEB UYUMLU SIMÜLATÖR GÖREVİ ====================
    // Başlangıç (cs-v46-b1)
    {
      id: 'cs-v46-b1',
      lang: 'forms',
      level: 'Başlangıç',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'C# Parasal Hesaplama & decimal',
      mebCode: 'NTP.10.1.3',
      realLife: 'Okul kantini ve market kasalarında birim fiyat, adet ve KDV tutarı yuvarlama hatası olmadan kuruş hassasiyetinde hesaplanır.',
      durationMin: 10,
      title: 'C# Simülatör: Okul Kantini KDV’li Fiş Hesabı',
      desc: 'Okul kantininden alınan 3 adet 42.50 TL’lik sandviç için parasal hassasiyet sağlayan decimal veri tipiyle ara toplamı ve %10 KDV eklenmiş genel toplamı hesaplayıp konsola yazdır. (Bu görev tarayıcı içi yapısal simülatörle doğrulanır; sunucu derlemesi yapılmaz.)',
      inputSpec: 'birimFiyat = 42.50m (decimal), adet = 3 (int), kdvOrani = 0.10m (decimal)',
      expectedOutput: 'Genel Toplam: 140.25 TL',
      criteria: 'decimal parasal değişkenler (30p) · int adet ve ara toplam çarpımı (25p) · %10 KDV hesabı (25p) · Console.WriteLine çıktısı (20p)',
      starter: 'using System;\nclass Program {\n  static void Main() {\n    // Kantin ürünü için birim fiyat, adet ve KDV oranını tanımla\n    // Ara toplam ile KDV dahil genel toplamı hesaplayıp ekrana yazdır\n  }\n}\n',
      solution: 'using System;\nclass Program {\n  static void Main() {\n    decimal birimFiyat = 42.50m;\n    int adet = 3;\n    decimal kdvOrani = 0.10m;\n    decimal araToplam = birimFiyat * adet;\n    decimal genelToplam = araToplam * (1 + kdvOrani);\n    Console.WriteLine($"Genel Toplam: {genelToplam:F2} TL");\n  }\n}\n',
      hints: [
        'Parasal tutarlarda ikili ondalık sapmalarını önlemek için finansal işlemlere özel yüksek hassasiyetli ondalık veri tipini seçmelisin.',
        'Birim fiyatı ve KDV oranını sonuna m eki ekleyerek decimal olarak tanımla; adet için int kullanıp ara toplama KDV katsayısını uygula.',
        'decimal araToplam = birimFiyat * adet; decimal genelToplam = araToplam * (1 + kdvOrani); Console.WriteLine($"Genel Toplam: {genelToplam:F2} TL");'
      ],
      simChecks: [
        { label: 'decimal veri tipiyle parasal sabit/değişken tanımı', re: /\bdecimal\s+\w+\s*=\s*\d+(?:\.\d+)?[mM]\s*;/ },
        { label: 'int adet değişkeni ve çarpma işlemi', re: /^(?=[\s\S]*\bint\s+\w+\s*=\s*\d+\s*;)(?=[\s\S]*\w+\s*\*\s*\w+)/ },
        { label: 'KDV dahil genel toplam hesabı', re: /(?:\(\s*1(?:\.0)?[mM]?\s*\+\s*\w+\s*\)|\*?\s*1\.10?[mM]?|\w+\s*\+\s*\w+\s*\*\s*\w+|\bdecimal\s+\w*kdv\w*\s*=[^;]*\*[^;]*;)/i },
        { label: 'Console.WriteLine() ile fiş çıktısı', re: /Console\.WriteLine\s*\(.+\)\s*;/ }
      ]
    },

    // Orta (cs-v46-m1..m4)
    {
      id: 'cs-v46-m1',
      lang: 'forms',
      level: 'Orta',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'C# Dictionary<TKey, TValue>',
      mebCode: 'NTP.10.3.3',
      realLife: 'Okul kütüphanesi otomasyonlarında kitap adından mevcut raf adedine saniyeler içinde anahtar-değer sözlüğüyle erişilir.',
      durationMin: 15,
      title: 'C# Simülatör: Dictionary<string, int> ile Kütüphane Stok Sorgusu',
      desc: 'System.Collections.Generic ad alanını ekleyerek kitap adı ve kopya sayısını tutan bir Dictionary<string, int> oluştur; en az iki kitap ekleyip TryGetValue (veya ContainsKey) ile güvenli biçimde stok adedini ekrana yazdır. (Tarayıcı içi yapısal simülatörle değerlendirilir.)',
      inputSpec: 'Kitaplar: "Algoritma" -> 5, "Veri Yapıları" -> 3',
      expectedOutput: 'Algoritma mevcut kopya: 5',
      criteria: 'System.Collections.Generic bildirimi (20p) · Dictionary<string, int> tanımı (30p) · kitap kaydı ekleme (20p) · TryGetValue/ContainsKey ve çıktı (30p)',
      starter: 'using System;\nclass Program {\n  static void Main() {\n    // Kütüphane stoklarını anahtar-değer sözlüğünde tut\n    // Bir kitabın mevcut kopya sayısını güvenli biçimde sorgulayıp yazdır\n  }\n}\n',
      solution: 'using System;\nusing System.Collections.Generic;\nclass Program {\n  static void Main() {\n    Dictionary<string, int> stok = new Dictionary<string, int>();\n    stok.Add("Algoritma", 5);\n    stok.Add("Veri Yapıları", 3);\n    if (stok.TryGetValue("Algoritma", out int adet)) {\n      Console.WriteLine($"Algoritma mevcut kopya: {adet}");\n    }\n  }\n}\n',
      hints: [
        'Kitap adını benzersiz anahtar, kopya sayısını ise tam sayı değer olarak eşleştiren jenerik sözlük koleksiyonunu düşün.',
        'System.Collections.Generic ad alanını ekleyip Dictionary<string, int> tanımla; olmayan anahtar hatasını önlemek için TryGetValue veya ContainsKey kullan.',
        'if (stok.TryGetValue("Algoritma", out int adet)) { Console.WriteLine($"Algoritma mevcut kopya: {adet}"); }'
      ],
      simChecks: [
        { label: 'System.Collections.Generic ad alanı bildirimi', re: /\busing\s+System\.Collections\.Generic\s*;/ },
        { label: 'Dictionary<string, int> koleksiyon tanımı', re: /\b(?:Dictionary\s*<\s*string\s*,\s*int\s*>|var)\s+\w+\s*=\s*new\s+Dictionary\s*<\s*string\s*,\s*int\s*>/ },
        { label: 'Sözlüğe kitap ve stok kaydı ekleme', re: /(?:\.Add\s*\(\s*"[^"]+"\s*,\s*\d+\s*\)|\{\s*"[^"]+"\s*,\s*\d+\s*\}|\[\s*"[^"]+"\s*\]\s*=\s*\d+)/ },
        { label: 'TryGetValue veya ContainsKey ile güvenli sorgu ve çıktı', re: /(?:\.TryGetValue\s*\(|\.ContainsKey\s*\()[\s\S]*Console\.WriteLine\s*\(/ }
      ]
    },
    {
      id: 'cs-v46-m2',
      lang: 'forms',
      level: 'Orta',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'C# Enum Numaralandırma',
      mebCode: 'NTP.10.2.3',
      realLife: 'E-ticaret ve yemek siparişi sistemlerinde sipariş aşamaları yazım hatalarını önlemek için sabit numaralandırma türleriyle temsil edilir.',
      durationMin: 15,
      title: 'C# Simülatör: enum ile Sipariş Durumu Yönetimi',
      desc: 'Hazirlaniyor, Kargoda ve TeslimEdildi sabitlerini içeren bir SiparisDurumu (enum) türü tanımla; aktif durumu bir değişkene atayıp karar yapısıyla müşteriye uygun bilgi mesajını yazdır. (Yapısal simülatörle kontrol edilir.)',
      inputSpec: 'enum SiparisDurumu { Hazirlaniyor, Kargoda, TeslimEdildi }',
      expectedOutput: 'Siparişiniz kargo aracında dağıtıma çıktı.',
      criteria: 'enum tür tanımı (30p) · en az üç durum sabiti (25p) · karar yapısında enum karşılaştırması (25p) · Console.WriteLine çıktısı (20p)',
      starter: 'using System;\n// Sipariş aşamaları için numaralandırma türünü buraya ekle\nclass Program {\n  static void Main() {\n    // Aktif sipariş durumunu seç ve duruma göre bilgi mesajı yazdır\n  }\n}\n',
      solution: 'using System;\nenum SiparisDurumu {\n  Hazirlaniyor,\n  Kargoda,\n  TeslimEdildi\n}\nclass Program {\n  static void Main() {\n    SiparisDurumu durum = SiparisDurumu.Kargoda;\n    switch (durum) {\n      case SiparisDurumu.Hazirlaniyor:\n        Console.WriteLine("Siparişiniz hazırlanıyor.");\n        break;\n      case SiparisDurumu.Kargoda:\n        Console.WriteLine("Siparişiniz kargo aracında dağıtıma çıktı.");\n        break;\n      case SiparisDurumu.TeslimEdildi:\n        Console.WriteLine("Siparişiniz teslim edildi.");\n        break;\n    }\n  }\n}\n',
      hints: [
        'Metin yerine sınırlı sayıdaki sabit durumu tip güvenli biçimde adlandırmak için numaralandırma türünden yararlan.',
        'Sınıf dışında enum SiparisDurumu { Hazirlaniyor, Kargoda, TeslimEdildi } tanımlayıp switch veya if içinde TürAdı.Sabit şeklinde karşılaştır.',
        'SiparisDurumu durum = SiparisDurumu.Kargoda; switch (durum) { case SiparisDurumu.Kargoda: Console.WriteLine("Siparişiniz kargo aracında dağıtıma çıktı."); break; }'
      ],
      simChecks: [
        { label: 'enum tür bildirimi', re: /\benum\s+\w+\s*\{[^}]+\}/ },
        { label: 'En az üç sipariş durumu sabiti', re: /\benum\s+\w+\s*\{[^}]*,[^}]*,[^}]+\}/ },
        { label: 'Karar bloğunda enum sabitine erişim', re: /\b(?:switch|if)\s*\([^)]+\)[\s\S]*\b(?!Console\b|System\b)[A-Z]\w*\.\w+/ },
        { label: 'Console.WriteLine() ile müşteri mesajı', re: /Console\.WriteLine\s*\(.+\)\s*;/ }
      ]
    },
    {
      id: 'cs-v46-m3',
      lang: 'forms',
      level: 'Orta',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'C# StringBuilder Metin Birleştirme',
      mebCode: 'NTP.10.3.2',
      realLife: 'Toplu yoklama çıktıları ve sistem günlükleri üretilirken bellekte sürekli yeni metin kopyası oluşturmamak için değiştirilebilir metin tamponu kullanılır.',
      durationMin: 15,
      title: 'C# Simülatör: StringBuilder ile Günlük Yoklama Raporu',
      desc: 'System.Text ad alanını ekleyerek bir StringBuilder nesnesi oluştur; verilen öğrenci dizisini döngüyle gezip her satırı .AppendLine() (veya .Append()) ile rapora ekle ve .ToString() çıktısını yazdır. (Yapısal simülatörle doğrulanır.)',
      inputSpec: 'string[] ogrenciler = { "Ece", "Kaan", "Zeynep" };',
      expectedOutput: '1. Ece - Mevcut\\n2. Kaan - Mevcut\\n3. Zeynep - Mevcut',
      criteria: 'System.Text ad alanı (20p) · StringBuilder nesnesi (30p) · döngüde Append/AppendLine kullanımı (30p) · ToString ve konsol çıktısı (20p)',
      starter: 'using System;\nclass Program {\n  static void Main() {\n    string[] ogrenciler = { "Ece", "Kaan", "Zeynep" };\n    // Metin tamponu oluştur, döngüyle satırları birleştirip raporu yazdır\n  }\n}\n',
      solution: 'using System;\nusing System.Text;\nclass Program {\n  static void Main() {\n    string[] ogrenciler = { "Ece", "Kaan", "Zeynep" };\n    StringBuilder rapor = new StringBuilder();\n    for (int i = 0; i < ogrenciler.Length; i++) {\n      rapor.AppendLine($"{i + 1}. {ogrenciler[i]} - Mevcut");\n    }\n    Console.WriteLine(rapor.ToString());\n  }\n}\n',
      hints: [
        'C# dilinde standart metinler değiştirilemezdir; döngü içinde çok sayıda satır eklerken performans için ayrı bir metin oluşturucu sınıf kullanmalısın.',
        'Dosya başına using System.Text; ekle, new StringBuilder() oluştur ve döngü içinde .AppendLine(...) ile satırları biriktir.',
        'StringBuilder rapor = new StringBuilder(); foreach (string ad in ogrenciler) { rapor.AppendLine(ad + " - Mevcut"); } Console.WriteLine(rapor.ToString());'
      ],
      simChecks: [
        { label: 'System.Text ad alanı bildirimi', re: /\busing\s+System\.Text\s*;/ },
        { label: 'StringBuilder nesnesi tanımlama', re: /\b(?:StringBuilder|var)\s+\w+\s*=\s*new\s+StringBuilder\s*\(/ },
        { label: 'Döngü içinde .Append() veya .AppendLine()', re: /\b(?:for|foreach)\s*\([^)]+\)[\s\S]*\.Append(?:Line)?\s*\(/ },
        { label: '.ToString() ve Console.WriteLine() ile rapor yazdırma', re: /(?:Console\.WriteLine\s*\([^)]*\.ToString\s*\(\s*\)|\.ToString\s*\(\s*\)[\s\S]*Console\.WriteLine\s*\()/ }
      ]
    },
    {
      id: 'cs-v46-m4',
      lang: 'forms',
      level: 'Orta',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'C# params Değişken Sayılı Metot',
      mebCode: 'NTP.10.3.1',
      realLife: 'Not hesaplama ve sensör veri toplama kütüphanelerinde her çağrıda farklı sayıda ölçüm gönderilebilmesi için esnek argüman listeleri tasarlanır.',
      durationMin: 15,
      title: 'C# Simülatör: params ile Değişken Sayılı Ortalama Metodu',
      desc: 'İstediğin sayıda sınav puanını tek parametre üzerinden alabilen params dizili bir static ortalama metodu yaz; Main içinden en az iki farklı argüman adediyle çağırıp sonucu yazdır. (Yapısal simülatörle doğrulanır.)',
      inputSpec: 'Ortalama(70, 80, 90) ve Ortalama(85, 95)',
      expectedOutput: '80 ve 90',
      criteria: 'params dizili static metot imzası (35p) · ortalama hesabı ve return (25p) · Main içinde çoklu argüman çağrısı (20p) · Console.WriteLine çıktısı (20p)',
      starter: 'using System;\nclass Program {\n  // Değişken sayıda puan alıp ortalama döndüren statik metodu yaz\n  static void Main() {\n    // Metodu birden fazla puanla çağırıp sonucu ekrana yazdır\n  }\n}\n',
      solution: 'using System;\nclass Program {\n  static double Ortalama(params double[] puanlar) {\n    double toplam = 0;\n    foreach (double p in puanlar) {\n      toplam += p;\n    }\n    return puanlar.Length > 0 ? toplam / puanlar.Length : 0;\n  }\n  static void Main() {\n    Console.WriteLine(Ortalama(70, 80, 90));\n    Console.WriteLine(Ortalama(85, 95));\n  }\n}\n',
      hints: [
        'Bir metodun önceden sabitlenmemiş sayıda argümanı dizi gibi toplayabilmesi için C#’ın özel parametre belirleyicisini araştırmalısın.',
        'Metot imzasında params double[] puanlar (veya params int[]) kullan; gövdede elemanları toplayıp dizi uzunluğuna bölerek döndür.',
        'static double Ortalama(params double[] puanlar) { double t = 0; foreach (var p in puanlar) t += p; return t / puanlar.Length; }'
      ],
      simChecks: [
        { label: 'params dizili static metot imzası', re: /\bstatic\s+(?:double|decimal|float)\s+\w+\s*\(\s*params\s+(?:int|double|decimal)\s*\[\s*\]\s+\w+\s*\)/ },
        { label: 'Eleman toplamı/ortalaması ve return', re: /(?:\b(?:for|foreach)\b|\.Average\s*\(|\.Sum\s*\()[\s\S]*\breturn\b/ },
        { label: 'Main içinde virgülle ayrılmış çoklu argüman çağrısı', re: /Main\s*\([^)]*\)[\s\S]*?\b\w+\s*\(\s*\d+(?:\.\d+)?\s*,\s*\d+(?:\.\d+)?/ },
        { label: 'Console.WriteLine() ile sonuç çıktısı', re: /Console\.WriteLine\s*\(.+\)\s*;/ }
      ]
    },

    // İleri (cs-v46-i1..i4)
    {
      id: 'cs-v46-i1',
      lang: 'forms',
      level: 'İleri',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'C# Abstract Class / Record',
      mebCode: 'NTP.10.4.2',
      realLife: 'Okul duyuru ve kurumsal bildirim altyapılarında SMS, e-posta ve uygulama bildirimleri ortak soyut temel veya değişmez veri kaydı üzerinden yönetilir.',
      durationMin: 20,
      title: 'C# Simülatör: abstract class veya record ile Okul Bildirim Sistemi',
      desc: 'Ortak Gonder() davranışını zorunlu kılan soyut bir abstract class Bildirim ile ondan türeyip override eden SmsBildirim alt sınıfı (veya modern record Bildirim veri kaydı) tasarla; Main içinde nesne üretip sonucu yazdır. (Yapısal simülatörle doğrulanır.)',
      inputSpec: 'abstract class Bildirim -> SmsBildirim("Veli toplantısı yarın 14:00")',
      expectedOutput: '[SMS] Veli toplantısı yarın 14:00',
      criteria: 'abstract class veya record bildirimi (30p) · override metot veya birincil yapıcı (30p) · Main örnekleme (20p) · Console.WriteLine çıktısı (20p)',
      starter: 'using System;\n// Soyut bildirim temelini ve alt kanal sınıfını buraya tasarla\nclass Program {\n  static void Main() {\n    // Bildirim örneği oluşturup gönderim sonucunu yazdır\n  }\n}\n',
      solution: 'using System;\nabstract class Bildirim {\n  public string Mesaj { get; }\n  protected Bildirim(string mesaj) { Mesaj = mesaj; }\n  public abstract string Gonder();\n}\nclass SmsBildirim : Bildirim {\n  public SmsBildirim(string mesaj) : base(mesaj) { }\n  public override string Gonder() {\n    return $"[SMS] {Mesaj}";\n  }\n}\nclass Program {\n  static void Main() {\n    Bildirim b = new SmsBildirim("Veli toplantısı yarın 14:00");\n    Console.WriteLine(b.Gonder());\n  }\n}\n',
      hints: [
        'Doğrudan örneklenmeyen ancak alt sınıflara ortak sözleşme dayatan soyut sınıf yaklaşımını ya da değişmez veri odaklı kayıt yapısını kullanabilirsin.',
        'abstract class Bildirim içinde public abstract string Gonder(); tanımlayıp alt sınıfta public override string Gonder() ile uygula (alternatif olarak record Bildirim(string Kanal, string Mesaj) kullan).',
        'class SmsBildirim : Bildirim { public override string Gonder() => $"[SMS] {Mesaj}"; } ... Bildirim b = new SmsBildirim("..."); Console.WriteLine(b.Gonder());'
      ],
      simChecks: [
        { label: 'abstract class veya record tanımı', re: /\b(?:abstract\s+class|record)\s+\w+/ },
        { label: 'override metot uygulaması veya record yapıcı alanları', re: /(?:\bpublic\s+override\s+\w+[\s\S]*?(?:\{|=>)|\brecord\s+\w+\s*\([^)]+\))/ },
        { label: 'new ile bildirim örneği oluşturma', re: /\bnew\s+(?!Program\b)[A-Z]\w*\s*\([^)]*\)/ },
        { label: 'Console.WriteLine() ile bildirim çıktısı', re: /Console\.WriteLine\s*\(.+\)\s*;/ }
      ]
    },
    {
      id: 'cs-v46-i2',
      lang: 'forms',
      level: 'İleri',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'C# LINQ GroupBy & Average',
      mebCode: 'NTP.10.5.1',
      realLife: 'Okul yönetim panellerinde yüzlerce öğrencinin sınav kaydı şubelere göre gruplanarak her şubenin ortalama başarısı tek sorguda raporlanır.',
      durationMin: 20,
      title: 'C# Simülatör: LINQ GroupBy ile Şube Not Ortalamaları',
      desc: 'System.Linq kullanarak şube ve not bilgisi taşıyan kayıtları .GroupBy(...) ile şubeye göre grupla; her grubun .Average(...) değerini hesaplayıp foreach döngüsüyle ekrana yazdır. (Yapısal simülatörle doğrulanır.)',
      inputSpec: 'Kayıtlar: (10-A, 80), (10-B, 70), (10-A, 90), (10-B, 86)',
      expectedOutput: '10-A: 85.0 | 10-B: 78.0',
      criteria: 'using System.Linq (20p) · .GroupBy() gruplaması (30p) · .Average() ortalama hesabı (30p) · foreach ile çıktı yazdırma (20p)',
      starter: 'using System;\nclass Program {\n  static void Main() {\n    var kayitlar = new[] {\n      new { Sube = "10-A", Notu = 80 },\n      new { Sube = "10-B", Notu = 70 },\n      new { Sube = "10-A", Notu = 90 },\n      new { Sube = "10-B", Notu = 86 }\n    };\n    // Kayıtları şubeye göre gruplayıp her şubenin ortalamasını yazdır\n  }\n}\n',
      solution: 'using System;\nusing System.Linq;\nclass Program {\n  static void Main() {\n    var kayitlar = new[] {\n      new { Sube = "10-A", Notu = 80 },\n      new { Sube = "10-B", Notu = 70 },\n      new { Sube = "10-A", Notu = 90 },\n      new { Sube = "10-B", Notu = 86 }\n    };\n    var rapor = kayitlar.GroupBy(k => k.Sube);\n    foreach (var grup in rapor) {\n      double ort = grup.Average(x => x.Notu);\n      Console.WriteLine($"{grup.Key}: {ort:F1}");\n    }\n  }\n}\n',
      hints: [
        'Verileri ortak bir alana göre kümeleyip her küme üzerinde özet istatistik almak için LINQ gruplama ve toplama işlemlerini birlikte kullanmalısın.',
        'System.Linq ekledikten sonra kayitlar.GroupBy(k => k.Sube) ile grupla; döngü içinde grup.Key ve grup.Average(x => x.Notu) değerlerini oku.',
        'foreach (var g in kayitlar.GroupBy(k => k.Sube)) { Console.WriteLine($"{g.Key}: {g.Average(x => x.Notu):F1}"); }'
      ],
      simChecks: [
        { label: 'System.Linq ad alanı bildirimi', re: /\busing\s+System\.Linq\s*;/ },
        { label: '.GroupBy(...) lambda gruplaması', re: /\.GroupBy\s*\(\s*\w+\s*=>/ },
        { label: '.Average(...) ile grup ortalaması hesabı', re: /\.Average\s*\(\s*\w+\s*=>/ },
        { label: 'foreach ve Console.WriteLine() ile şube raporu', re: /\bforeach\s*\([\s\S]*Console\.WriteLine\s*\(/ }
      ]
    },
    {
      id: 'cs-v46-i3',
      lang: 'forms',
      level: 'İleri',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'C# Özel İstisna Sınıfı (Custom Exception)',
      mebCode: 'NTP.10.4.3',
      realLife: 'Kurumsal yazılımlarda iş kuralı ihlalleri (geçersiz yaş, yetersiz kontenjan) genel sistem hatalarından ayrıştırılmak için özel istisna sınıflarıyla temsil edilir.',
      durationMin: 25,
      title: 'C# Simülatör: Exception Türeterek Özel Yaş İstisnası',
      desc: 'System.Exception sınıfından türeyen GecersizYasException adlı özel bir hata sınıfı yaz; kurucusunda : base(mesaj) çağır, yaş 0’dan küçük olduğunda throw new ile fırlat ve try/catch bloğunda yakalayıp yazdır. (Yapısal simülatörle doğrulanır.)',
      inputSpec: 'int yas = -4; -> GecersizYasException fırlatılır',
      expectedOutput: 'Özel Hata: Yaş negatif olamaz.',
      criteria: 'Exception türetilen özel sınıf (30p) · : base(mesaj) kurucu bağlantısı (20p) · throw new ile fırlatma (25p) · try/catch yakalama ve çıktı (25p)',
      starter: 'using System;\n// Özel hata sınıfını buraya tanımla\nclass Program {\n  static void Main() {\n    int yas = -4;\n    // Negatif yaşta özel istisna fırlatıp yakalayarak mesajı yazdır\n  }\n}\n',
      solution: 'using System;\nclass GecersizYasException : Exception {\n  public GecersizYasException(string mesaj) : base(mesaj) { }\n}\nclass Program {\n  static void Main() {\n    int yas = -4;\n    try {\n      if (yas < 0) {\n        throw new GecersizYasException("Yaş negatif olamaz.");\n      }\n      Console.WriteLine($"Geçerli yaş: {yas}");\n    } catch (GecersizYasException ex) {\n      Console.WriteLine($"Özel Hata: {ex.Message}");\n    }\n  }\n}\n',
      hints: [
        'İş kuralına özgü bir hata türü üretmek için temel istisna sınıfından kalıtım almalı ve hata metnini üst sınıfa aktarmalısın.',
        'class GecersizYasException : Exception sınıfında public GecersizYasException(string mesaj) : base(mesaj) tanımla; if (yas < 0) durumunda throw new GecersizYasException(...) fırlat.',
        'try { if (yas < 0) throw new GecersizYasException("Yaş negatif olamaz."); } catch (GecersizYasException ex) { Console.WriteLine(ex.Message); }'
      ],
      simChecks: [
        { label: 'Exception sınıfından türeyen özel hata sınıfı', re: /\bclass\s+\w+Exception\s*:\s*Exception\b/ },
        { label: ': base(...) ile temel yapıcı çağrısı', re: /:\s*base\s*\(\s*\w+\s*\)/ },
        { label: 'throw new ...Exception(...) fırlatma', re: /\bthrow\s+new\s+\w+Exception\s*\(/ },
        { label: 'try / catch ile özel hatayı yakalayıp yazdırma', re: /\btry\s*\{[\s\S]*\bcatch\s*\(\s*\w+Exception\b[^)]*\)[\s\S]*Console\.WriteLine\s*\(/ }
      ]
    },
    {
      id: 'cs-v46-i4',
      lang: 'forms',
      level: 'İleri',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'C# event & Action Abone Modeli',
      mebCode: 'NTP.10.4.4',
      realLife: 'Akıllı sera ve fabrika izleme yazılımlarında sensör eşiği aşıldığında bir olay tetiklenir; ekran uyarısı, sesli alarm ve günlük kaydı bağımsız aboneler olarak çalışır.',
      durationMin: 25,
      title: 'C# Simülatör: event ve Action ile Sensör Alarm Abonesi',
      desc: 'SeraSensoru sınıfında public event Action<double> AlarmTetiklendi olayı tanımla; sıcaklık 35’i aştığında ?.Invoke(sicaklik) ile tetikle ve Main içinde += operatörüyle abone bağlayıp alarm mesajını yazdır. (Yapısal simülatörle doğrulanır.)',
      inputSpec: 'sensor.Olc(38.5) (eşik > 35)',
      expectedOutput: 'ALARM: Sera sıcaklığı 38.5°C sınırını aştı!',
      criteria: 'event Action<...> olay tanımı (30p) · ?.Invoke() tetiklemesi (25p) · += ile abone kaydı (25p) · Console.WriteLine alarm çıktısı (20p)',
      starter: 'using System;\n// Olay yayınlayan sensör sınıfını buraya tanımla\nclass Program {\n  static void Main() {\n    // Sensör örneği kur, alarm abonesi bağla ve yüksek ölçüm gönder\n  }\n}\n',
      solution: 'using System;\nclass SeraSensoru {\n  public event Action<double> AlarmTetiklendi;\n  public void Olc(double sicaklik) {\n    if (sicaklik > 35) {\n      AlarmTetiklendi?.Invoke(sicaklik);\n    }\n  }\n}\nclass Program {\n  static void Main() {\n    var sensor = new SeraSensoru();\n    sensor.AlarmTetiklendi += s => Console.WriteLine($"ALARM: Sera sıcaklığı {s}°C sınırını aştı!");\n    sensor.Olc(38.5);\n  }\n}\n',
      hints: [
        'Sensörün hangi bileşeni uyaracağını önceden bilmesine gerek yoktur; yayınla-abone ol (publish-subscribe) yaklaşımıyla gevşek bağlı bir olay mekanizması kur.',
        'Sınıf içinde public event Action<double> AlarmTetiklendi; tanımla, eşik geçildiğinde AlarmTetiklendi?.Invoke(sicaklik); çağır ve Main içinde += ile dinleyici ekle.',
        'sensor.AlarmTetiklendi += s => Console.WriteLine($"ALARM: {s}"); sensor.Olc(38.5);'
      ],
      simChecks: [
        { label: 'event Action<...> olay bildirimi', re: /\bevent\s+Action\s*<[^>]+>\s+\w+\s*;/ },
        { label: '?.Invoke(...) ile güvenli olay tetikleme', re: /(?:\?\.Invoke\s*\(|\bInvoke\s*\()/ },
        { label: '+= operatörüyle olaya abone bağlama', re: /\w+\.\w+\s*\+=\s*(?:\([^)]*\)\s*=>|\w+\s*=>|\w+)/ },
        { label: 'Console.WriteLine() ile alarm çıktısı', re: /Console\.WriteLine\s*\(.+\)\s*;/ }
      ]
    },

    // ==================== JAVA (lang: 'java') — 9 MEB UYUMLU SIMÜLATÖR GÖREVİ ====================
    // Başlangıç (java-v46-b1)
    {
      id: 'java-v46-b1',
      lang: 'java',
      level: 'Başlangıç',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Java Aritmetik & Çoklu Koşul',
      mebCode: 'MU.11.2.1',
      realLife: 'Sağlık ve spor mobil uygulamalarında boy ve kilo verisinden Vücut Kitle İndeksi (VKİ) hesaplanarak kullanıcıya sınıf bilgisi sunulur.',
      durationMin: 10,
      title: 'Java Simülatör: Vücut Kitle İndeksi (VKİ) ve Sınıflandırma',
      desc: 'double kilo ve boy değerlerinden vki = kilo / (boy * boy) formülünü hesapla; if / else if / else yapısıyla 18.5 altı için "Zayıf", 25 altı için "Normal", aksi hâlde "Fazla Kilolu" kategorisini yazdır. (Bu görev tarayıcı içi yapısal simülatörle değerlendirilir; sunucu derlemesi yapılmaz.)',
      inputSpec: 'double kilo = 68.0, boy = 1.72;',
      expectedOutput: 'VKİ: 22.99 - Normal',
      criteria: 'double kilo ve boy tanımları (25p) · VKİ formülü (25p) · if / else if / else sınıflandırması (30p) · System.out.println çıktısı (20p)',
      starter: 'public class Main {\n  public static void main(String[] args) {\n    // Kilo ve boy değişkenlerini tanımla, indeksi hesaplayıp kategoriyi yazdır\n  }\n}\n',
      solution: 'public class Main {\n  public static void main(String[] args) {\n    double kilo = 68.0;\n    double boy = 1.72;\n    double vki = kilo / (boy * boy);\n    String durum;\n    if (vki < 18.5) {\n      durum = "Zayıf";\n    } else if (vki < 25.0) {\n      durum = "Normal";\n    } else {\n      durum = "Fazla Kilolu";\n    }\n    System.out.println("VKİ: " + vki + " - " + durum);\n  }\n}\n',
      hints: [
        'Boy metre cinsinden ondalıklı olacağı için kayan noktalı veri tipi seçmeli ve işlem önceliğine dikkat ederek önce boyun karesini bulmalısın.',
        'double vki = kilo / (boy * boy); hesapladıktan sonra sırasıyla vki < 18.5, else if (vki < 25.0) ve else dallarını kur.',
        'if (vki < 18.5) { durum = "Zayıf"; } else if (vki < 25.0) { durum = "Normal"; } else { durum = "Fazla Kilolu"; }'
      ],
      simChecks: [
        { label: 'double kilo ve boy değişken tanımları', re: /\bdouble\s+\w+\s*=\s*\d+(?:\.\d+)?\s*;[\s\S]*\bdouble\s+\w+\s*=\s*\d+(?:\.\d+)?\s*;/ },
        { label: 'VKİ bölme ve boyun karesi formülü', re: /\/(?!\/)\s*\(\s*\w+\s*\*\s*\w+\s*\)|Math\.pow\s*\(\s*\w+\s*,\s*2\s*\)/ },
        { label: 'if / else if / else (18.5 ve 25 eşikleri)', re: /\bif\s*\([^)]*<\s*18\.5[^)]*\)[\s\S]*\belse\s+if\s*\([^)]*<\s*25(?:\.0)?[^)]*\)[\s\S]*\belse\b/ },
        { label: 'System.out.println() ile sonuç çıktısı', re: /System\.out\.println\s*\(.+\)\s*;/ }
      ]
    },

    // Orta (java-v46-m1..m4)
    {
      id: 'java-v46-m1',
      lang: 'java',
      level: 'Orta',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Java switch Çoklu Seçim',
      mebCode: 'MU.11.2.2',
      realLife: 'Seyahat ve mağaza uygulamalarında sezon koduna göre geçerli kampanya indirimi merkezi seçim bloğuyla belirlenir.',
      durationMin: 15,
      title: 'Java Simülatör: switch ile Mevsim Kampanya Tarifesi',
      desc: 'Verilen sezon metnine ("YAZ", "KIS", "BAHAR") göre switch bloğuyla ilgili kampanya indirim oranını ve default dalıyla standart oranı belirleyip ekrana yazdır. (Tarayıcı içi yapısal simülatörle doğrulanır.)',
      inputSpec: 'String sezon = "KIS";',
      expectedOutput: 'KIS sezonu indirimi: %25',
      criteria: 'switch bloğu (25p) · en az iki metin case dalı (30p) · default varsayılan dalı (25p) · System.out.println çıktısı (20p)',
      starter: 'public class Main {\n  public static void main(String[] args) {\n    String sezon = "KIS";\n    // Sezon koduna göre kampanya indirim oranını seçip yazdır\n  }\n}\n',
      solution: 'public class Main {\n  public static void main(String[] args) {\n    String sezon = "KIS";\n    int indirim;\n    switch (sezon) {\n      case "YAZ":\n        indirim = 10;\n        break;\n      case "KIS":\n        indirim = 25;\n        break;\n      case "BAHAR":\n        indirim = 15;\n        break;\n      default:\n        indirim = 5;\n        break;\n    }\n    System.out.println(sezon + " sezonu indirimi: %" + indirim);\n  }\n}\n',
      hints: [
        'Tek bir değişkenin birden fazla kesin metin değerine göre dallanması gerektiğinde iç içe koşullar yerine çoklu seçim yapısını kullanmak kodu sadeleştirir.',
        'switch (sezon) bloğunda "YAZ", "KIS", "BAHAR" için case dalları ve diğer değerler için default dalı yaz (klasik break veya ok -> sözdizimi kullanılabilir).',
        'switch (sezon) { case "YAZ": indirim = 10; break; case "KIS": indirim = 25; break; default: indirim = 5; break; }'
      ],
      simChecks: [
        { label: 'switch (...) seçim bloğu', re: /\bswitch\s*\(\s*\w+\s*\)\s*\{/ },
        { label: 'En az iki metin case dalı', re: /\bcase\s+"[^"]+"\s*(?::|->)[\s\S]*\bcase\s+"[^"]+"\s*(?::|->)/ },
        { label: 'default varsayılan dalı', re: /\bdefault\s*(?::|->)/ },
        { label: 'System.out.println() ile tarife çıktısı', re: /System\.out\.println\s*\(.+\)\s*;/ }
      ]
    },
    {
      id: 'java-v46-m2',
      lang: 'java',
      level: 'Orta',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Java StringBuilder Metin İşleme',
      mebCode: 'MU.11.2.3',
      realLife: 'Dijital bilet ve indirim kuponu üreten uygulamalarda metni ters çevirmek ve kod eklemek için değiştirilebilir metin arabelleği kullanılır.',
      durationMin: 15,
      title: 'Java Simülatör: StringBuilder ile Ters Kupon Kodu Üretici',
      desc: 'Verilen anahtar kelimeyi StringBuilder içine yerleştir; .reverse() ile ters çevirip .append("-TR") ile ülke kodu ekle ve üretilen kupon kodunu konsola yazdır. (Yapısal simülatörle doğrulanır.)',
      inputSpec: 'String kaynak = "KOD2026";',
      expectedOutput: '6202DOK-TR',
      criteria: 'new StringBuilder() nesnesi (30p) · .reverse() ters çevirme (30p) · .append() ekleme (20p) · System.out.println çıktısı (20p)',
      starter: 'public class Main {\n  public static void main(String[] args) {\n    String kaynak = "KOD2026";\n    // Metni ters çevirip sonuna ek koyarak kupon kodunu yazdır\n  }\n}\n',
      solution: 'public class Main {\n  public static void main(String[] args) {\n    String kaynak = "KOD2026";\n    StringBuilder sb = new StringBuilder(kaynak);\n    String kupon = sb.reverse().append("-TR").toString();\n    System.out.println(kupon);\n  }\n}\n',
      hints: [
        'Java’da String nesneleri değiştirilemez; metni yerinde ters çevirip ekleme yapabilmek için değiştirilebilir karakter dizisi sınıfını kullanmalısın.',
        'new StringBuilder(kaynak) oluşturduktan sonra .reverse() ve .append("-TR") metotlarını zincirleyebilirsin.',
        'StringBuilder sb = new StringBuilder(kaynak); System.out.println(sb.reverse().append("-TR").toString());'
      ],
      simChecks: [
        { label: 'new StringBuilder(...) nesnesi', re: /\bStringBuilder\s+\w+\s*=\s*new\s+StringBuilder\s*\([^)]*\)/ },
        { label: '.reverse() ters çevirme çağrısı', re: /\.reverse\s*\(\s*\)/ },
        { label: '.append(...) ile metin ekleme', re: /\.append\s*\([^)]+\)/ },
        { label: 'System.out.println() ile kupon çıktısı', re: /System\.out\.println\s*\(.+\)\s*;/ }
      ]
    },
    {
      id: 'java-v46-m3',
      lang: 'java',
      level: 'Orta',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Java HashSet Benzersiz Küme',
      mebCode: 'MU.11.3.1',
      realLife: 'Okul hackathon ve seminer kayıt formlarında aynı katılımcının mükerrer sayılmaması için benzersiz küme veri yapısı tercih edilir.',
      durationMin: 15,
      title: 'Java Simülatör: HashSet<String> ile Benzersiz Katılımcı Listesi',
      desc: 'java.util.HashSet içe aktararak bir HashSet<String> oluştur; .add(...) ile tekrar eden bir isim dâhil en az üç kayıt ekle ve benzersiz katılımcı sayısını .size() ile yazdır. (Yapısal simülatörle doğrulanır.)',
      inputSpec: '"Ada", "Mert", "Ada", "Selin"',
      expectedOutput: 'Benzersiz katılımcı sayısı: 3',
      criteria: 'HashSet import bildirimi (20p) · HashSet<String> tanımı (30p) · .add() eklemeleri (25p) · .size() ve çıktı (25p)',
      starter: 'public class Main {\n  public static void main(String[] args) {\n    // Tekrarlı kayıtları otomatik eleyen küme oluşturup toplam benzersiz kişiyi yazdır\n  }\n}\n',
      solution: 'import java.util.HashSet;\npublic class Main {\n  public static void main(String[] args) {\n    HashSet<String> katilimcilar = new HashSet<>();\n    katilimcilar.add("Ada");\n    katilimcilar.add("Mert");\n    katilimcilar.add("Ada");\n    katilimcilar.add("Selin");\n    System.out.println("Benzersiz katılımcı sayısı: " + katilimcilar.size());\n  }\n}\n',
      hints: [
        'Liste yerine her elemanı yalnızca bir kez saklayan matematiksel küme (Set) koleksiyonu tekrarları otomatik olarak eler.',
        'import java.util.HashSet; ekleyip HashSet<String> tanımla; .add(...) ile isimleri ekledikten sonra .size() ile toplamı oku.',
        'HashSet<String> katilimcilar = new HashSet<>(); katilimcilar.add("Ada"); katilimcilar.add("Mert"); katilimcilar.add("Ada"); System.out.println(katilimcilar.size());'
      ],
      simChecks: [
        { label: 'java.util.HashSet import bildirimi', re: /\bimport\s+java\.util\.(?:HashSet|\*)\s*;/ },
        { label: 'HashSet<String> küme tanımı', re: /\b(?:HashSet|Set)\s*<\s*String\s*>\s+\w+\s*=\s*new\s+HashSet\s*<\s*(?:String)?\s*>\s*\(\s*\)\s*;/ },
        { label: '.add(...) ile katılımcı ekleme', re: /\.add\s*\(\s*"[^"]+"\s*\)\s*;[\s\S]*\.add\s*\(\s*"[^"]+"\s*\)\s*;/ },
        { label: '.size() ve System.out.println() ile sayı çıktısı', re: /\.size\s*\(\s*\)[\s\S]*System\.out\.println\s*\(|System\.out\.println\s*\([^)]*\.size\s*\(\s*\)/ }
      ]
    },
    {
      id: 'java-v46-m4',
      lang: 'java',
      level: 'Orta',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Java LocalDate & Tarih Formatlama',
      mebCode: 'MU.11.3.2',
      realLife: 'Kütüphane ödünç takip ve proje teslim uygulamalarında gün ekleme ve yerel tarih biçimlendirme modern tarih-saat API’siyle yapılır.',
      durationMin: 15,
      title: 'Java Simülatör: LocalDate ile Kütüphane İade Tarihi Biçimlendirme',
      desc: 'java.time paketinden LocalDate ve DateTimeFormatter içe aktar; bugünün (veya sabit bir) tarihine .plusDays(14) ile 14 gün ekle ve "dd.MM.yyyy" biçiminde ekrana yazdır. (Yapısal simülatörle doğrulanır.)',
      inputSpec: 'LocalDate.of(2026, 5, 1) + 14 gün -> "dd.MM.yyyy"',
      expectedOutput: 'İade Tarihi: 15.05.2026',
      criteria: 'java.time.LocalDate importu (20p) · LocalDate ve .plusDays() hesabı (30p) · DateTimeFormatter.ofPattern() (30p) · .format() ve çıktı (20p)',
      starter: 'public class Main {\n  public static void main(String[] args) {\n    // Modern tarih API ile 14 gün sonrası iade tarihini hesaplayıp gün.ay.yıl biçiminde yazdır\n  }\n}\n',
      solution: 'import java.time.LocalDate;\nimport java.time.format.DateTimeFormatter;\npublic class Main {\n  public static void main(String[] args) {\n    LocalDate bugun = LocalDate.of(2026, 5, 1);\n    LocalDate iade = bugun.plusDays(14);\n    DateTimeFormatter bicim = DateTimeFormatter.ofPattern("dd.MM.yyyy");\n    System.out.println("İade Tarihi: " + iade.format(bicim));\n  }\n}\n',
      hints: [
        'Eski Date sınıfı yerine ay sonlarını ve artık yılları otomatik yöneten modern java.time tarih sınıflarını kullanmalısın.',
        'LocalDate.of(...) veya LocalDate.now() üzerine .plusDays(14) çağır; DateTimeFormatter.ofPattern("dd.MM.yyyy") ile .format(...) uygula.',
        'LocalDate iade = LocalDate.now().plusDays(14); DateTimeFormatter f = DateTimeFormatter.ofPattern("dd.MM.yyyy"); System.out.println(iade.format(f));'
      ],
      simChecks: [
        { label: 'java.time.LocalDate import bildirimi', re: /\bimport\s+java\.time\.(?:LocalDate|\*)\s*;/ },
        { label: 'LocalDate oluşturma ve .plusDays() eklemesi', re: /\bLocalDate\.(?:now|of|parse)\s*\([^)]*\)[\s\S]*\.plusDays\s*\(\s*\d+\s*\)/ },
        { label: 'DateTimeFormatter.ofPattern(...) biçim tanımlama', re: /DateTimeFormatter\.ofPattern\s*\(\s*"[^"]+"\s*\)/ },
        { label: '.format() ve System.out.println() çıktısı', re: /\.format\s*\([^)]+\)[\s\S]*System\.out\.println\s*\(|System\.out\.println\s*\([^)]*\.format\s*\(/ }
      ]
    },

    // İleri (java-v46-i1..i4)
    {
      id: 'java-v46-i1',
      lang: 'java',
      level: 'İleri',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Java Arayüz & Strateji Deseni',
      mebCode: 'MU.11.4.1',
      realLife: 'Lojistik yazılımlarında standart, hızlı ve soğuk zincir teslimat hesapları ortak bir arayüz üzerinden değiştirilebilir stratejiler olarak kodlanır.',
      durationMin: 20,
      title: 'Java Simülatör: interface ve implements ile Kargo Ücret Stratejisi',
      desc: 'double hesapla(double agirlik); metodunu tanımlayan bir KargoStratejisi arayüzü ve bunu implements ile uygulayan HizliKargo sınıfı yaz; main içinde 3.5 kg paket için ücreti yazdır. (Yapısal simülatörle doğrulanır.)',
      inputSpec: 'KargoStratejisi -> HizliKargo.hesapla(3.5)',
      expectedOutput: '122.5',
      criteria: 'interface sözleşmesi (30p) · implements sınıf bildirimi (25p) · public double hesapla uygulaması (25p) · main örnekleme ve çıktı (20p)',
      starter: '// Kargo ücret sözleşmesini ve bunu uygulayan sınıfı buraya yaz\npublic class Main {\n  public static void main(String[] args) {\n    // Strateji nesnesi oluşturup 3.5 kg için kargo ücretini yazdır\n  }\n}\n',
      solution: 'interface KargoStratejisi {\n  double hesapla(double agirlik);\n}\nclass HizliKargo implements KargoStratejisi {\n  @Override\n  public double hesapla(double agirlik) {\n    return 35.0 * agirlik;\n  }\n}\npublic class Main {\n  public static void main(String[] args) {\n    KargoStratejisi kargo = new HizliKargo();\n    System.out.println(kargo.hesapla(3.5));\n  }\n}\n',
      hints: [
        'Farklı ücret hesaplama kurallarını birbirinin yerine takabilmek için yalnızca metot imzasını içeren ortak bir sözleşme tasarlamalısın.',
        'interface KargoStratejisi { double hesapla(double agirlik); } yazıp sınıfı class HizliKargo implements KargoStratejisi şeklinde bağla.',
        'KargoStratejisi kargo = new HizliKargo(); System.out.println(kargo.hesapla(3.5));'
      ],
      simChecks: [
        { label: 'interface sözleşmesi ve double hesaplama imzası', re: /\binterface\s+\w+\s*\{[^}]*\bdouble\s+\w+\s*\(\s*double\s+\w+\s*\)\s*;/ },
        { label: 'implements ile arayüzü uygulayan sınıf', re: /\bclass\s+\w+\s+implements\s+\w+\s*\{/ },
        { label: 'public double metot uygulaması ve return', re: /\bpublic\s+double\s+\w+\s*\(\s*double\s+\w+\s*\)[\s\S]*\breturn\b/ },
        { label: 'main içinde örnekleme ve System.out.println() çıktısı', re: /\bnew\s+\w+\s*\(\s*\)[\s\S]*System\.out\.println\s*\(/ }
      ]
    },
    {
      id: 'java-v46-i2',
      lang: 'java',
      level: 'İleri',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Java Kalıtım (extends & @Override)',
      mebCode: 'MU.11.4.2',
      realLife: 'Okul bilgi sistemlerinde temel Kisi sınıfı ortak kimlik bilgilerini taşırken Ogretmen ve Ogrenci alt sınıfları rol odaklı çıktılarını özelleştirir.',
      durationMin: 20,
      title: 'Java Simülatör: extends ve @Override ile Okul Personel Kalıtımı',
      desc: 'ad alanı ve bilgi() metodu bulunan bir Kisi üst sınıfı ile ondan extends ile türeyen Ogretmen alt sınıfı yaz; kurucuda super(ad) çağırıp @Override ile bilgi() metodunu branş bilgisini ekleyecek biçimde ez ve yazdır. (Yapısal simülatörle doğrulanır.)',
      inputSpec: 'new Ogretmen("Ayşe Kaya", "Bilişim")',
      expectedOutput: 'Öğretmen: Ayşe Kaya (Bilişim)',
      criteria: 'extends kalıtım ilişkisi (30p) · super kurucu/üst sınıf erişimi (25p) · @Override metot ezme (25p) · main örnekleme ve çıktı (20p)',
      starter: '// Kisi üst sınıfı ve Ogretmen alt sınıfını buraya tasarla\npublic class Main {\n  public static void main(String[] args) {\n    // Alt sınıf örneği oluşturup bilgi metodunun sonucunu yazdır\n  }\n}\n',
      solution: 'class Kisi {\n  protected String ad;\n  public Kisi(String ad) {\n    this.ad = ad;\n  }\n  public String bilgi() {\n    return "Kişi: " + ad;\n  }\n}\nclass Ogretmen extends Kisi {\n  private String brans;\n  public Ogretmen(String ad, String brans) {\n    super(ad);\n    this.brans = brans;\n  }\n  @Override\n  public String bilgi() {\n    return "Öğretmen: " + ad + " (" + brans + ")";\n  }\n}\npublic class Main {\n  public static void main(String[] args) {\n    Ogretmen ogr = new Ogretmen("Ayşe Kaya", "Bilişim");\n    System.out.println(ogr.bilgi());\n  }\n}\n',
      hints: [
        'Kod tekrarını önlemek için ortak alanları üst sınıfta toplayıp alt sınıfın üst sınıftan miras almasını ve davranışını özelleştirmesini sağla.',
        'class Ogretmen extends Kisi tanımla; alt sınıf kurucusunun ilk satırında super(ad); çağır ve üst metodu @Override ile yeniden yaz.',
        '@Override public String bilgi() { return "Öğretmen: " + ad + " (" + brans + ")"; }'
      ],
      simChecks: [
        { label: 'extends ile kalıtım hiyerarşisi', re: /\bclass\s+\w+\s+extends\s+\w+\s*\{/ },
        { label: 'super(...) veya super. üst sınıf bağlantısı', re: /\bsuper\s*(?:\(|\.)/ },
        { label: '@Override notasyonuyla metot ezme', re: /@Override\b/ },
        { label: 'Nesne oluşturma ve System.out.println() çıktısı', re: /\bnew\s+\w+\s*\([^)]*\)[\s\S]*System\.out\.println\s*\(/ }
      ]
    },
    {
      id: 'java-v46-i3',
      lang: 'java',
      level: 'İleri',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Java Stream Veri Boru Hattı',
      mebCode: 'MU.11.4.3',
      realLife: 'Kurumsal arka uç servislerinde koleksiyonlar iç içe döngüler yerine bildirimsel Stream boru hatlarıyla süzülüp dönüştürülür.',
      durationMin: 25,
      title: 'Java Simülatör: Stream .filter() ve .map() ile Sipariş Boru Hattı',
      desc: 'Verilen fiyat listesinden .stream() başlat; .filter(...) ile 100 ve üzeri tutarları seç, .map(...) ile %10 indirim uygula ve .toList() (veya .collect(...)) ile oluşan listeyi ekrana yazdır. (Yapısal simülatörle doğrulanır.)',
      inputSpec: 'List.of(60, 120, 200, 80, 150)',
      expectedOutput: '[108.0, 180.0, 135.0]',
      criteria: '.stream() başlatma (20p) · .filter() lambda süzmesi (30p) · .map() dönüşümü (30p) · .toList()/.collect() ve çıktı (20p)',
      starter: 'import java.util.List;\npublic class Main {\n  public static void main(String[] args) {\n    List<Integer> fiyatlar = List.of(60, 120, 200, 80, 150);\n    // 100 TL ve üzerini süzüp %10 indirimli yeni listeyi akış boru hattıyla üret\n  }\n}\n',
      solution: 'import java.util.List;\npublic class Main {\n  public static void main(String[] args) {\n    List<Integer> fiyatlar = List.of(60, 120, 200, 80, 150);\n    List<Double> indirimli = fiyatlar.stream()\n      .filter(f -> f >= 100)\n      .map(f -> f * 0.9)\n      .toList();\n    System.out.println(indirimli);\n  }\n}\n',
      hints: [
        'Klasik döngü ve geçici liste kurmak yerine koleksiyonu bir veri akışına dönüştürüp süzme ve dönüştürme adımlarını art arda zincirle.',
        'fiyatlar.stream().filter(f -> f >= 100).map(f -> f * 0.9) zincirini .toList() veya .collect(Collectors.toList()) ile sonlandır.',
        'List<Double> indirimli = fiyatlar.stream().filter(f -> f >= 100).map(f -> f * 0.9).toList(); System.out.println(indirimli);'
      ],
      simChecks: [
        { label: '.stream() veri akışı başlatma', re: /\.stream\s*\(\s*\)/ },
        { label: '.filter(...) lambda filtreleme adımı', re: /\.filter\s*\(\s*\w+\s*->/ },
        { label: '.map(...) lambda dönüştürme adımı', re: /\.map\s*\(\s*\w+\s*->/ },
        { label: '.toList()/.collect() ve System.out.println() çıktısı', re: /(?:\.toList\s*\(\s*\)|\.collect\s*\()[\s\S]*System\.out\.println\s*\(|System\.out\.println\s*\([^)]*(?:\.toList\s*\(\s*\)|\.collect\s*\()/ }
      ]
    },
    {
      id: 'java-v46-i4',
      lang: 'java',
      level: 'İleri',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Java Generics (<T> Genel Sınıf)',
      mebCode: 'MU.11.5.1',
      realLife: 'Veritabanı ve önbellek katmanlarında farklı veri tipleri için aynı saklama kodunu tekrarlamamak amacıyla tip parametreli jenerik sınıflar yazılır.',
      durationMin: 25,
      title: 'Java Simülatör: Generic<T> ile Tip Güvenli Genel Depo Sınıfı',
      desc: 'Herhangi bir T tipinde veri tutabilen Depo<T> jenerik sınıfını ekle(T deger) ve T getir() metotlarıyla tanımla; main içinde Depo<String> örneği kurup kayıt ekle ve konsola yazdır. (Yapısal simülatörle doğrulanır.)',
      inputSpec: 'Depo<String> -> ekle("Proje Raporu")',
      expectedOutput: 'Proje Raporu',
      criteria: 'class Depo<T> jenerik tanımı (30p) · T türünde alan ve getir() metodu (25p) · void ekle(T) metodu (20p) · Depo<String> kullanımı ve çıktı (25p)',
      starter: '// Tip parametreli genel depo sınıfını buraya tanımla\npublic class Main {\n  public static void main(String[] args) {\n    // Metin saklayan depo örneği oluştur, değer ekle ve okuyup yazdır\n  }\n}\n',
      solution: 'class Depo<T> {\n  private T veri;\n  public void ekle(T deger) {\n    this.veri = deger;\n  }\n  public T getir() {\n    return veri;\n  }\n}\npublic class Main {\n  public static void main(String[] args) {\n    Depo<String> kutu = new Depo<>();\n    kutu.ekle("Proje Raporu");\n    System.out.println(kutu.getir());\n  }\n}\n',
      hints: [
        'Sınıfı yalnızca tek bir veri tipine bağlamak yerine derleme zamanında tip güvenliğini koruyan bir tip parametresiyle genel hâle getirmelisin.',
        'class Depo<T> içinde private T veri;, void ekle(T deger) ve T getir() yaz; main içinde Depo<String> kutu = new Depo<>(); kullan.',
        'Depo<String> kutu = new Depo<>(); kutu.ekle("Proje Raporu"); System.out.println(kutu.getir());'
      ],
      simChecks: [
        { label: 'class ...<T> jenerik sınıf bildirimi', re: /\bclass\s+\w+\s*<\s*T\s*>\s*\{/ },
        { label: 'T türünde alan ve T döndüren getir metodu', re: /^(?=[\s\S]*\b(?:private\s+)?T\s+\w+\s*;)(?=[\s\S]*\b(?:public\s+)?T\s+\w+\s*\(\s*\))/ },
        { label: 'T parametreli ekleme metodu', re: /\b(?:public\s+)?void\s+\w+\s*\(\s*T\s+\w+\s*\)/ },
        { label: '<String> örneklemesi ve System.out.println() çıktısı', re: /\b\w+\s*<\s*String\s*>\s+\w+\s*=\s*new\s+\w+\s*<\s*(?:String)?\s*>\s*\(\s*\)[\s\S]*System\.out\.println\s*\(/ }
      ]
    },

    // ==================== KOTLIN (lang: 'kotlin') — 9 MEB UYUMLU SIMÜLATÖR GÖREVİ ====================
    // Başlangıç (kt-v46-b1)
    {
      id: 'kt-v46-b1',
      lang: 'kotlin',
      level: 'Başlangıç',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Kotlin Aralık Operatörü (in a..b)',
      mebCode: 'MU.11.2.4',
      realLife: 'Akıllı ev mobil uygulamalarında oda sıcaklığının ideal konfor aralığında (18°C–24°C) olup olmadığı aralık denetimiyle kontrol edilir.',
      durationMin: 10,
      title: 'Kotlin Simülatör: Akıllı Ev Termostat Aralığı (in 18..24)',
      desc: 'Verilen oda sıcaklığının in 18..24 konfor aralığında olup olmadığını kontrol et; aralıktaysa "İdeal konfor", değilse else dalıyla "Termostat ayarlanmalı" mesajını yazdır. (Bu görev tarayıcı içi yapısal simülatörle doğrulanır; sunucu derlemesi yapılmaz.)',
      inputSpec: 'val sicaklik = 21',
      expectedOutput: 'İdeal konfor',
      criteria: 'in 18..24 aralık kontrolü (35p) · if veya when karar yapısı (25p) · else alternatif dalı (20p) · println çıktısı (20p)',
      starter: 'fun main() {\n  val sicaklik = 21\n  // Sıcaklığın 18 ile 24 derece konfor aralığında olup olmadığını denetleyip yazdır\n}\n',
      solution: 'fun main() {\n  val sicaklik = 21\n  val durum = if (sicaklik in 18..24) "İdeal konfor" else "Termostat ayarlanmalı"\n  println(durum)\n}\n',
      hints: [
        'İki ayrı büyüktür-küçüktür karşılaştırması yazmak yerine bir değerin kapalı sayı aralığına üyeliğini tek ifadede sorgulayabilirsin.',
        'Kotlin’de sicaklik in 18..24 ifadesi 18 ve 24 dâhil aralığı kontrol eder; sonucu if/else veya when ile yazdır.',
        'val durum = if (sicaklik in 18..24) "İdeal konfor" else "Termostat ayarlanmalı"; println(durum)'
      ],
      simChecks: [
        { label: 'in 18..24 kapalı aralık denetimi', re: /\bin\s+18\.\.24\b/ },
        { label: 'if veya when karar ifadesi', re: /\b(?:if\s*\(|when\b)/ },
        { label: 'else alternatif dalı', re: /\belse\b/ },
        { label: 'println() ile termostat çıktısı', re: /\bprintln\s*\([^)]+\)/ }
      ]
    },

    // Orta (kt-v46-m1..m4)
    {
      id: 'kt-v46-m1',
      lang: 'kotlin',
      level: 'Orta',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Kotlin mapOf Sözlük Yapısı',
      mebCode: 'MU.11.3.3',
      realLife: 'Mobil hava durumu ve kargo adres uygulamalarında plaka koduna karşılık gelen şehir bilgileri salt okunur sözlüklerde tutulur.',
      durationMin: 15,
      title: 'Kotlin Simülatör: mapOf ile Şehir Plaka ve Hava Sözlüğü',
      desc: 'mapOf(...) ve to ikililerini kullanarak plaka kodu ile şehir/sıcaklık bilgisini eşleştiren bir sözlük oluştur; "34" anahtarını okuyup ekrana yazdır. (Yapısal simülatörle doğrulanır.)',
      inputSpec: '"06" to "Ankara 18°C", "34" to "İstanbul 21°C", "35" to "İzmir 25°C"',
      expectedOutput: 'İstanbul 21°C',
      criteria: 'mapOf(...) sözlük tanımı (30p) · to ikilileriyle en az iki kayıt (30p) · anahtarla veri okuma (20p) · println çıktısı (20p)',
      starter: 'fun main() {\n  // Şehir plakalarını hava bilgisiyle eşleştiren sözlük kur ve 34 plakasını yazdır\n}\n',
      solution: 'fun main() {\n  val hava = mapOf(\n    "06" to "Ankara 18°C",\n    "34" to "İstanbul 21°C",\n    "35" to "İzmir 25°C"\n  )\n  println(hava["34"] ?: "Kayıt yok")\n}\n',
      hints: [
        'Plaka kodundan şehir bilgisine hızlı ulaşmak için sırayla aramak yerine anahtar-değer eşlemesi yapan koleksiyonu seçmelisin.',
        'Kotlin’de mapOf("06" to "Ankara 18°C", "34" to "İstanbul 21°C") ile sözlük kurup hava["34"] şeklinde değer okuyabilirsin.',
        'val hava = mapOf("06" to "Ankara 18°C", "34" to "İstanbul 21°C"); println(hava["34"] ?: "Kayıt yok")'
      ],
      simChecks: [
        { label: 'mapOf(...) sözlük bildirimi', re: /\bmapOf\s*\(/ },
        { label: 'to ikilisiyle en az iki anahtar-değer kaydı', re: /"[^"]+"\s+to\s+[^,)]+,[\s\S]*"[^"]+"\s+to\s+/ },
        { label: 'Anahtarla sözlükten okuma ([...] veya get)', re: /(?:\w+\s*\[\s*"[^"]+"\s*\]|\.get(?:OrDefault|Value)?\s*\(\s*"[^"]+")/ },
        { label: 'println() ile şehir bilgisi çıktısı', re: /\bprintln\s*\([^)]+\)/ }
      ]
    },
    {
      id: 'kt-v46-m2',
      lang: 'kotlin',
      level: 'Orta',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Kotlin ?.let Güvenli Kapsam Bloğu',
      mebCode: 'MU.11.3.4',
      realLife: 'Android uygulamalarında API’den boş dönebilen kullanıcı e-posta veya profil alanları yalnızca değer mevcut olduğunda kapsam bloğunda işlenir.',
      durationMin: 15,
      title: 'Kotlin Simülatör: ?.let ile Null-Güvenli E-Posta Temizleme',
      desc: 'String? türünde null olabilen bir e-posta değişkeni üzerinde ?.let { ... } bloğu aç; değer boş değilse kenar boşluklarını temizleyip küçük harfe çevirerek ekrana yazdır. (Yapısal simülatörle doğrulanır.)',
      inputSpec: 'val eposta: String? = "  Ada@Okul.Edu.Tr  "',
      expectedOutput: 'ada@okul.edu.tr',
      criteria: 'String? nullable bildirim (25p) · ?.let { ... } güvenli bloğu (35p) · metin temizleme/dönüştürme (20p) · println çıktısı (20p)',
      starter: 'fun main() {\n  // Null olabilen e-posta tanımla ve yalnızca doluysa temizleyip yazdır\n}\n',
      solution: 'fun main() {\n  val eposta: String? = "  Ada@Okul.Edu.Tr  "\n  eposta?.let {\n    val temiz = it.trim().lowercase()\n    println(temiz)\n  }\n}\n',
      hints: [
        'Klasik boşluk kontrolü bloğu yazmak yerine Kotlin’in güvenli çağrı operatörüyle birleşen kapsam fonksiyonunu kullanarak yalnızca değer varken çalışacak blok açabilirsin.',
        'val eposta: String? = "..." tanımlayıp eposta?.let { println(it.trim().lowercase()) } yapısını kur.',
        'eposta?.let { val temiz = it.trim().lowercase(); println(temiz) }'
      ],
      simChecks: [
        { label: 'Nullable String? değişken bildirimi', re: /:\s*String\?/ },
        { label: '?.let { ... } güvenli kapsam bloğu', re: /\?\.let\s*\{[\s\S]*\}/ },
        { label: 'Blok içinde metin işlemi (trim/lowercase/uppercase)', re: /\?\.let\s*\{[^}]*\.(?:trim|lowercase|uppercase|length)\b/ },
        { label: 'println() ile temizlenmiş çıktı', re: /\bprintln\s*\([^)]+\)/ }
      ]
    },
    {
      id: 'kt-v46-m3',
      lang: 'kotlin',
      level: 'Orta',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Kotlin require() Ön Koşul Doğrulama',
      mebCode: 'MU.11.3.5',
      realLife: 'Mobil bilet ve sepet fonksiyonlarında sıfır veya aşırı büyük adet gibi geçersiz girdiler iş mantığına ulaşmadan ön koşul denetimiyle reddedilir.',
      durationMin: 15,
      title: 'Kotlin Simülatör: require() ile Sinema Bileti Adet Doğrulama',
      desc: 'adet ve birimFiyat alan bir biletTutari fonksiyonunda require(...) ile bilet adedinin 1..10 aralığında (veya > 0) olduğunu doğrula ve açıklayıcı hata mesajı ekle; main içinde geçerli değerle çağırıp yazdır. (Yapısal simülatörle doğrulanır.)',
      inputSpec: 'biletTutari(3, 140.0)',
      expectedOutput: '420.0',
      criteria: 'Int parametreli fonksiyon (25p) · require() doğrulama çağrısı (35p) · açıklayıcı hata mesajı bloğu (20p) · main çağrısı ve println (20p)',
      starter: '// Bilet adedini doğrulayan ve toplam tutarı hesaplayan fonksiyonu buraya yaz\nfun main() {\n  // Geçerli bilet adediyle fonksiyonu çağırıp sonucu yazdır\n}\n',
      solution: 'fun biletTutari(adet: Int, birimFiyat: Double): Double {\n  require(adet in 1..10) { "Bilet adedi 1 ile 10 arasında olmalıdır." }\n  return adet * birimFiyat\n}\nfun main() {\n  println(biletTutari(3, 140.0))\n}\n',
      hints: [
        'Fonksiyonun başında parametre kurallarını kontrol etmek ve ihlalde otomatik IllegalArgumentException fırlatmak için Kotlin’in yerleşik doğrulama fonksiyonundan yararlan.',
        'Fonksiyon gövdesinin ilk satırına require(adet in 1..10) { "Açıklama" } yazıp ardından adet * birimFiyat döndür.',
        'fun biletTutari(adet: Int, birimFiyat: Double): Double { require(adet in 1..10) { "Geçersiz adet" }; return adet * birimFiyat }'
      ],
      simChecks: [
        { label: 'Int parametreli yardımcı fun tanımı', re: /\bfun\s+(?!main\b)\w+\s*\([^)]*:\s*Int/ },
        { label: 'require(...) girdi doğrulama çağrısı', re: /\brequire\s*\([^)]+\)/ },
        { label: 'require() için açıklayıcı mesaj bloğu { "..." }', re: /\brequire\s*\([^)]+\)\s*\{[^}]*"[^"]+"[^}]*\}/ },
        { label: 'main içinde println() çıktısı', re: /\bfun\s+main\s*\([\s\S]*\bprintln\s*\([^)]+\)/ }
      ]
    },
    {
      id: 'kt-v46-m4',
      lang: 'kotlin',
      level: 'Orta',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Kotlin Pair / Triple & Ayrıştırma',
      mebCode: 'MU.11.3.6',
      realLife: 'Kampüs harita ve konum servislerinde enlem, boylam ve mekan adı tek seferde paketlenip çağıran ekranda ayrı değişkenlere bölünür.',
      durationMin: 15,
      title: 'Kotlin Simülatör: Triple/Pair ile Kampüs Konum Özeti',
      desc: 'Enlem, boylam ve yer adını Triple<Double, Double, String> (veya iki değer için Pair<Double, Double>) olarak döndüren bir fonksiyon yaz; main içinde yapısal ayrıştırmayla (val (enlem, boylam, yer) = ...) okuyup yazdır. (Yapısal simülatörle doğrulanır.)',
      inputSpec: 'Triple(39.9208, 32.8541, "Bilişim Lab")',
      expectedOutput: 'Bilişim Lab -> 39.9208, 32.8541',
      criteria: 'Triple/Pair dönüş tipli fonksiyon (30p) · Triple/Pair örneği oluşturma (25p) · destructuring veya .first/.second okuma (25p) · println çıktısı (20p)',
      starter: '// Konum verisini paketleyip döndüren fonksiyonu buraya yaz\nfun main() {\n  // Dönen koordinat ve etiketi ayrıştırıp ekrana yazdır\n}\n',
      solution: 'fun kampusKonumu(): Triple<Double, Double, String> {\n  return Triple(39.9208, 32.8541, "Bilişim Lab")\n}\nfun main() {\n  val (enlem, boylam, yer) = kampusKonumu()\n  println("$yer -> $enlem, $boylam")\n}\n',
      hints: [
        'Yeni bir sınıf açmadan bir fonksiyondan iki veya üç ilişkili değeri birlikte döndürmek için Kotlin standart kütüphanesindeki çoklu değer taşıyıcılarını kullanabilirsin.',
        'Dönüş tipini Triple<Double, Double, String> (veya Pair) yap; main içinde val (enlem, boylam, yer) = kampusKonumu() ile ayrıştır.',
        'val (enlem, boylam, yer) = kampusKonumu(); println("$yer -> $enlem, $boylam")'
      ],
      simChecks: [
        { label: 'Triple veya Pair döndüren fonksiyon imzası', re: /\bfun\s+(?!main\b)\w+\s*\([^)]*\)\s*:\s*(?:Triple|Pair)\s*<[^>]+>/ },
        { label: 'Triple(...) veya Pair(...) örneği oluşturma', re: /\b(?:Triple|Pair)\s*\([^)]*,[^)]+\)/ },
        { label: 'Yapısal ayrıştırma veya .first/.second erişimi', re: /(?:\bval\s*\(\s*\w+\s*,\s*\w+(?:\s*,\s*\w+)?\s*\)\s*=|\.(?:first|second|third)\b)/ },
        { label: 'println() ile konum özeti çıktısı', re: /\bprintln\s*\([^)]+\)/ }
      ]
    },

    // İleri (kt-v46-i1..i4)
    {
      id: 'kt-v46-i1',
      lang: 'kotlin',
      level: 'İleri',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Kotlin sealed class & when',
      mebCode: 'MU.11.4.4',
      realLife: 'Modern Android uygulamalarında sunucu isteklerinin Yükleniyor, Başarılı ve Hata durumları kapalı hiyerarşiyle eksiksiz ele alınır.',
      durationMin: 20,
      title: 'Kotlin Simülatör: sealed class ve when ile Ağ Yanıt Durumu',
      desc: 'AgDurumu adlı bir sealed class ve altında Basarili, Hata, Yukleniyor alt türlerini tanımla; when ifadesiyle her durumu is kontrolüyle eşleştirip mesajını yazdır. (Yapısal simülatörle doğrulanır.)',
      inputSpec: 'AgDurumu.Basarili("200 OK - Ders programı yüklendi")',
      expectedOutput: 'Başarılı: 200 OK - Ders programı yüklendi',
      criteria: 'sealed class bildirimi (30p) · en az iki alt tür tanımı (25p) · when içinde is eşleştirmesi (25p) · println çıktısı (20p)',
      starter: '// Kapalı ağ yanıt hiyerarşisini buraya tasarla\nfun main() {\n  // Bir ağ yanıtı oluşturup when ile durum mesajını yazdır\n}\n',
      solution: 'sealed class AgDurumu {\n  data class Basarili(val veri: String) : AgDurumu()\n  data class Hata(val mesaj: String) : AgDurumu()\n  object Yukleniyor : AgDurumu()\n}\nfun durumMetni(durum: AgDurumu): String = when (durum) {\n  is AgDurumu.Basarili -> "Başarılı: ${durum.veri}"\n  is AgDurumu.Hata -> "Hata: ${durum.mesaj}"\n  AgDurumu.Yukleniyor -> "Yükleniyor..."\n}\nfun main() {\n  val yanit: AgDurumu = AgDurumu.Basarili("200 OK - Ders programı yüklendi")\n  println(durumMetni(yanit))\n}\n',
      hints: [
        'Tüm olası alt sınıfları derleme zamanında bilinen kapalı bir tür hiyerarşisi kurduğunda, dallanma ifadesinde unutulan durum kalmaz.',
        'sealed class AgDurumu içinde Basarili ve Hata alt sınıflarını tanımla; when (durum) içinde is AgDurumu.Basarili -> şeklinde dallandır.',
        'when (durum) { is AgDurumu.Basarili -> "Başarılı: ${durum.veri}"; is AgDurumu.Hata -> "Hata: ${durum.mesaj}"; AgDurumu.Yukleniyor -> "Yükleniyor..." }'
      ],
      simChecks: [
        { label: 'sealed class (veya sealed interface) tanımı', re: /\bsealed\s+(?:class|interface)\s+\w+/ },
        { label: 'Kapalı hiyerarşiden türeyen en az iki alt tür', re: /\b(?:data\s+)?(?:class|object)\s+\w+[^:\n]*:\s*\w+[\s\S]*\b(?:data\s+)?(?:class|object)\s+\w+[^:\n]*:\s*\w+/ },
        { label: 'when bloğunda is tür eşleştirmesi', re: /\bwhen\s*\([^)]+\)\s*\{[\s\S]*\bis\s+(?:\w+\.)?\w+\s*->/ },
        { label: 'println() ile durum çıktısı', re: /\bprintln\s*\([^)]+\)/ }
      ]
    },
    {
      id: 'kt-v46-i2',
      lang: 'kotlin',
      level: 'İleri',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Kotlin object Singleton',
      mebCode: 'MU.11.4.5',
      realLife: 'Mobil uygulamalarda tema, dil ve temel sunucu adresi gibi tüm ekranların paylaştığı ayarlar tek örnekli (Singleton) bir yöneticide tutulur.',
      durationMin: 20,
      title: 'Kotlin Simülatör: object Singleton ile Yapılandırma Yöneticisi',
      desc: 'UygulamaAyarlari adlı bir object Singleton tanımla; içine tema ve dil özellikleri ile bir ozet() fonksiyonu ekle, main içinden doğrudan adıyla çağırıp yapılandırmayı yazdır. (Yapısal simülatörle doğrulanır.)',
      inputSpec: 'UygulamaAyarlari.tema = "Koyu", dil = "TR"',
      expectedOutput: 'Tema: Koyu | Dil: TR',
      criteria: 'object Singleton bildirimi (30p) · içinde özellik ve metot tanımı (30p) · main içinde doğrudan erişim (20p) · println çıktısı (20p)',
      starter: '// Uygulama genelinde tek örnekli ayar yöneticisini buraya tanımla\nfun main() {\n  // Ayar yöneticisinden özet bilgisini doğrudan okuyup yazdır\n}\n',
      solution: 'object UygulamaAyarlari {\n  var tema: String = "Koyu"\n  val dil: String = "TR"\n  fun ozet(): String = "Tema: $tema | Dil: $dil"\n}\nfun main() {\n  println(UygulamaAyarlari.ozet())\n}\n',
      hints: [
        'Uygulama boyunca yalnızca tek bir örneği olması gereken küresel ayar nesnesini kurucu çağırmadan tanımlamak için Kotlin’in yerleşik tekil nesne anahtar sözcüğünü kullan.',
        'object UygulamaAyarlari { ... } içine özellikler ve fun ozet() ekle; main içinde nesne türetmeden doğrudan UygulamaAyarlari.ozet() çağır.',
        'object UygulamaAyarlari { var tema = "Koyu"; fun ozet() = "Tema: $tema" }; fun main() { println(UygulamaAyarlari.ozet()) }'
      ],
      simChecks: [
        { label: 'object Singleton bildirimi', re: /\bobject\s+[A-Z]\w*\s*\{/ },
        { label: 'Singleton içinde özellik ve fonksiyon tanımı', re: /\bobject\s+[A-Z]\w*\s*\{[\s\S]*\b(?:val|var)\s+\w+[\s\S]*\bfun\s+\w+\s*\(/ },
        { label: 'main içinde Singleton üyesine doğrudan erişim', re: /\bfun\s+main\s*\([\s\S]*\b[A-Z]\w*\.\w+/ },
        { label: 'println() ile yapılandırma çıktısı', re: /\bprintln\s*\([^)]+\)/ }
      ]
    },
    {
      id: 'kt-v46-i3',
      lang: 'kotlin',
      level: 'İleri',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Kotlin Yüksek Dereceli Fonksiyon (HOF)',
      mebCode: 'MU.11.5.2',
      realLife: 'Veri analizi ve sensör filtreleme kütüphanelerinde farklı süzme kurallarını dışarıdan esnekçe verebilmek için fonksiyon alan fonksiyonlar yazılır.',
      durationMin: 25,
      title: 'Kotlin Simülatör: filterBy(predicate: (Int) -> Boolean) Yüksek Dereceli Fonksiyon',
      desc: 'List<Int> ve predicate: (Int) -> Boolean parametrelerini alan filterBy fonksiyonunu yaz; main içinden { it >= 50 } lambdasıyla çağırarak eşik üstü ölçümleri yazdır. (Yapısal simülatörle doğrulanır.)',
      inputSpec: 'listOf(32, 58, 74, 41, 90) ve { it >= 50 }',
      expectedOutput: '[58, 74, 90]',
      criteria: 'filterBy(..., predicate: (Int) -> Boolean) imzası (35p) · gövdede predicate uygulaması (25p) · main lambda çağrısı (20p) · println çıktısı (20p)',
      starter: '// Koşul fonksiyonunu parametre olarak alan filterBy fonksiyonunu tanımla\nfun main() {\n  val olcumler = listOf(32, 58, 74, 41, 90)\n  // 50 ve üzeri ölçümleri lambda ile süzüp ekrana yazdır\n}\n',
      solution: 'fun filterBy(sayilar: List<Int>, predicate: (Int) -> Boolean): List<Int> {\n  val sonuc = mutableListOf<Int>()\n  for (s in sayilar) {\n    if (predicate(s)) sonuc.add(s)\n  }\n  return sonuc\n}\nfun main() {\n  val olcumler = listOf(32, 58, 74, 41, 90)\n  val yuksek = filterBy(olcumler) { it >= 50 }\n  println(yuksek)\n}\n',
      hints: [
        'Süzme kuralını fonksiyonun içine sabitlemek yerine her çağrıda değişebilen bir mantık fonksiyonunu parametre olarak dışarıdan al.',
        'İmzayı fun filterBy(sayilar: List<Int>, predicate: (Int) -> Boolean): List<Int> şeklinde kur; her eleman için predicate(s) sonucuna göre listeye ekle.',
        'val yuksek = filterBy(olcumler) { it >= 50 }; println(yuksek)'
      ],
      simChecks: [
        { label: 'filterBy(..., predicate: (Int) -> Boolean) imzası', re: /\bfun\s+filterBy\s*\([^)]*:\s*\(\s*Int\s*\)\s*->\s*Boolean\s*\)/ },
        { label: 'Fonksiyon gövdesinde predicate çağrısı', re: /\bpredicate\s*\(\s*\w+\s*\)|\.filter\s*\(\s*predicate\s*\)/ },
        { label: 'filterBy(...) çağrısında lambda kullanımı', re: /\bfilterBy\s*\([^)]*\)\s*\{[^}]+\}|\bfilterBy\s*\([^)]*,\s*\{[^}]+\}\s*\)/ },
        { label: 'println() ile süzülen sonuç çıktısı', re: /\bprintln\s*\([^)]+\)/ }
      ]
    },
    {
      id: 'kt-v46-i4',
      lang: 'kotlin',
      level: 'İleri',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'Kotlin by lazy & associateBy',
      mebCode: 'MU.11.5.3',
      realLife: 'Mobil uygulamalarda açılış süresini hızlandırmak için ağır katalog verileri yalnızca ilk ihtiyaç anında yüklenir ve kimliğe göre hızlı arama haritasına dönüştürülür.',
      durationMin: 25,
      title: 'Kotlin Simülatör: by lazy Tembel Başlatma ve associateBy İndeksleme',
      desc: 'Bir ders kataloğu listesini by lazy { ... } ile yalnızca ilk erişimde oluşturulacak biçimde tanımla; ardından .associateBy { ... } ile ders koduna göre haritalayıp bir kaydı yazdır. (Yapısal simülatörle doğrulanır.)',
      inputSpec: 'listOf("NTP" to "C#", "MU" to "Kotlin", "WP" to "PHP")',
      expectedOutput: '(MU, Kotlin)',
      criteria: 'by lazy { ... } tembel başlatma (35p) · listOf veri kaynağı (20p) · .associateBy { ... } indeksleme (25p) · println çıktısı (20p)',
      starter: 'fun main() {\n  // İlk erişimde yüklenen tembel katalog listesi kur ve koda göre indeksleyip yazdır\n}\n',
      solution: 'fun main() {\n  val katalog by lazy {\n    listOf("NTP" to "C#", "MU" to "Kotlin", "WP" to "PHP")\n  }\n  val indeks = katalog.associateBy { it.first }\n  println(indeks["MU"])\n}\n',
      hints: [
        'Değişkenin değerini program başlar başlamaz hesaplamak yerine yalnızca ilk okunduğu anda bir kez üretip saklayan yetki devri yaklaşımını kullan.',
        'val katalog by lazy { listOf(...) } yazdıktan sonra katalog.associateBy { it.first } ile her kaydı anahtarına bağla.',
        'val katalog by lazy { listOf("NTP" to "C#", "MU" to "Kotlin") }; val indeks = katalog.associateBy { it.first }; println(indeks["MU"])'
      ],
      simChecks: [
        { label: 'by lazy { ... } tembel başlatma', re: /\bby\s+lazy\s*\{[\s\S]*\}/ },
        { label: 'listOf(...) veri listesi', re: /\blistOf\s*\(/ },
        { label: '.associateBy { ... } ile anahtar bazlı haritalama', re: /\.associateBy\s*\{[^}]+\}/ },
        { label: 'println() ile indekslenmiş kayıt çıktısı', re: /\bprintln\s*\([^)]+\)/ }
      ]
    },

    // ==================== PHP (lang: 'php') — 8 MEB UYUMLU SIMÜLATÖR GÖREVİ ====================
    // Başlangıç (php-v46-b1)
    {
      id: 'php-v46-b1',
      lang: 'php',
      level: 'Başlangıç',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'PHP Mantıksal Operatörler & Koşul',
      mebCode: 'WP.11.1.2',
      realLife: 'Belediye kütüphanesi ve müze web portallarında üyenin yaşı ve öğrencilik durumuna göre ücretsiz veya indirimli tarife sunucu tarafında belirlenir.',
      durationMin: 10,
      title: 'PHP Simülatör: Kütüphane Üyelik Yaş ve İndirim Kontrolü',
      desc: '$yas ve $ogrenciMi değişkenlerini denetle: 18 yaş altı veya 65 yaş üstü (||) için "Ücretsiz Üyelik", öğrenciyse "%50 İndirimli", diğer durumlarda "Standart Üyelik" yazdır. (Bu görev tarayıcı içi yapısal simülatörle doğrulanır; sunucu çalıştırması yapılmaz.)',
      inputSpec: '$yas = 16; $ogrenciMi = true;',
      expectedOutput: 'Ücretsiz Üyelik',
      criteria: 'Yaş ve boolean değişkenler (25p) · || mantıksal operatörlü yaş koşulu (30p) · elseif ve else dalları (25p) · echo çıktısı (20p)',
      starter: '<?php\n// Üyenin yaş ve öğrenci bilgisine göre kütüphane tarifesini belirleyip yazdır\n?>\n',
      solution: '<?php\n$yas = 16;\n$ogrenciMi = true;\nif ($yas < 18 || $yas >= 65) {\n  echo "Ücretsiz Üyelik";\n} elseif ($ogrenciMi) {\n  echo "%50 İndirimli";\n} else {\n  echo "Standart Üyelik";\n}\n?>\n',
      hints: [
        'İki yaş sınırından herhangi birinin sağlanması ücretsiz üyelik için yeterlidir; iki şartı birleştiren mantıksal bağlacı düşün.',
        'if ($yas < 18 || $yas >= 65) ile ücretsiz durumu, elseif ($ogrenciMi) ile indirimli durumu ve else ile standart üyeliği ayır.',
        'if ($yas < 18 || $yas >= 65) { echo "Ücretsiz Üyelik"; } elseif ($ogrenciMi) { echo "%50 İndirimli"; } else { echo "Standart Üyelik"; }'
      ],
      simChecks: [
        { label: 'Tam sayı yaş ve boolean öğrenci değişkenleri', re: /\$\w+\s*=\s*\d+\s*;[\s\S]*\$\w+\s*=\s*(?:true|false)\s*;/i },
        { label: 'Mantıksal operatörlü (|| / &&) yaş sınırı koşulu', re: /\bif\s*\([^)]*(?:<=?\s*18|>=?\s*65)[^)]*(?:\|\||&&|\bor\b|\band\b)/i },
        { label: 'elseif ve else dalları', re: /\belseif\s*\([^)]+\)[\s\S]*\belse\s*\{/ },
        { label: 'echo ile üyelik tarifesi çıktısı', re: /\becho\s+[^;]+;/ }
      ]
    },

    // Orta (php-v46-m1..m3)
    {
      id: 'php-v46-m1',
      lang: 'php',
      level: 'Orta',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'PHP array_map Dizi Dönüşümü',
      mebCode: 'WP.11.2.1',
      realLife: 'E-ticaret yönetim panellerinde yüzlerce ürünün fiyatına toplu oran güncellemesi fonksiyonel dizi dönüşümüyle uygulanır.',
      durationMin: 15,
      title: 'PHP Simülatör: array_map() ile Toplu Ürün Fiyat Güncelleme',
      desc: 'Verilen $fiyatlar dizisindeki her ürün fiyatını array_map() kullanarak %15 artır (* 1.15) ve güncellenmiş fiyatları echo (veya print_r) ile ekrana yazdır. (Yapısal simülatörle doğrulanır.)',
      inputSpec: '$fiyatlar = [100, 200, 400];',
      expectedOutput: '115, 230, 460',
      criteria: 'array_map() ve anonim/ok fonksiyonu (35p) · %15 artış hesabı (25p) · dizi parametresinin aktarımı (20p) · echo/print_r çıktısı (20p)',
      starter: '<?php\n$fiyatlar = [100, 200, 400];\n// Tüm ürün fiyatlarını %15 artırarak yeni diziyi üretip yazdır\n?>\n',
      solution: '<?php\n$fiyatlar = [100, 200, 400];\n$guncel = array_map(fn($f) => $f * 1.15, $fiyatlar);\necho implode(", ", $guncel);\n?>\n',
      hints: [
        'Mevcut diziyi bozmadan her elemana aynı matematiksel dönüşümü uygulayıp yeni bir dizi üretmek için PHP’nin yerleşik eşleme fonksiyonunu kullan.',
        'array_map() fonksiyonunun ilk parametresine dönüşüm fonksiyonunu (fn($f) => ... veya function($f) { ... }), ikinci parametresine $fiyatlar dizisini ver.',
        '$guncel = array_map(fn($f) => $f * 1.15, $fiyatlar); echo implode(", ", $guncel);'
      ],
      simChecks: [
        { label: 'array_map() ile fonksiyon tabanlı dönüşüm', re: /\barray_map\s*\(\s*(?:fn\s*\(|function\s*\()/ },
        { label: '%15 fiyat artışı (* 1.15 veya + 0.15)', re: /(?:\*\s*1\.15|\+\s*\$\w+\s*\*\s*0\.15)/ },
        { label: 'Dizi değişkeninin array_map() içine verilmesi', re: /\barray_map\s*\([\s\S]*,\s*\$\w+\s*\)/ },
        { label: 'echo veya print_r ile güncel fiyat çıktısı', re: /\b(?:echo|print_r)\s*(?:\([^)]+\)|[^;]+);/ }
      ]
    },
    {
      id: 'php-v46-m2',
      lang: 'php',
      level: 'Orta',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'PHP explode & implode Metin İşleme',
      mebCode: 'WP.11.2.2',
      realLife: 'Blog ve haber sitelerinde editörün virgülle girdiği etiketler sunucuda parçalanıp temizlenir ve arayüzde tutarlı ayraçla gösterilir.',
      durationMin: 15,
      title: 'PHP Simülatör: explode() ve implode() ile Blog Etiket Temizleme',
      desc: 'Virgülle ayrılmış ham etiket metnini explode() ile diziye böl, trim() ile kenar boşluklarını temizle ve implode(" | ", ...) ile birleştirip echo ile yazdır. (Yapısal simülatörle doğrulanır.)',
      inputSpec: '$ham = "php,  web , guvenlik";',
      expectedOutput: 'php | web | guvenlik',
      criteria: 'explode() ile ayırma (30p) · trim() ile boşluk temizleme (25p) · implode() ile birleştirme (25p) · echo çıktısı (20p)',
      starter: '<?php\n$ham = "php,  web , guvenlik";\n// Virgüllü etiket metnini parçala, boşlukları temizle ve " | " ile birleştirip yazdır\n?>\n',
      solution: '<?php\n$ham = "php,  web , guvenlik";\n$parcalar = explode(",", $ham);\n$temiz = array_map("trim", $parcalar);\necho implode(" | ", $temiz);\n?>\n',
      hints: [
        'Tek bir metindeki virgüllü öğeleri işleyebilmek için önce ayraçtan bölüp diziye çevirmeli, temizledikten sonra yeni ayraçla tekrar metin yapmalısın.',
        'explode(",", $ham) ile diziye böl, trim ile baş/son boşlukları temizle ve implode(" | ", $temiz) ile birleştir.',
        '$temiz = array_map("trim", explode(",", $ham)); echo implode(" | ", $temiz);'
      ],
      simChecks: [
        { label: 'explode() ile virgüllü metni diziye bölme', re: /\bexplode\s*\(\s*["'],["']\s*,\s*\$\w+\s*\)/ },
        { label: 'trim ile kenar boşluklarını temizleme', re: /\btrim\b/ },
        { label: 'implode() ile yeni ayraçla birleştirme', re: /\bimplode\s*\(\s*["'][^"']+["']\s*,\s*[^)]+\)/ },
        { label: 'echo ile biçimli etiket çıktısı', re: /\becho\s+[^;]+;/ }
      ]
    },
    {
      id: 'php-v46-m3',
      lang: 'php',
      level: 'Orta',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'PHP date() & strtotime() Tarih Kontrolü',
      mebCode: 'WP.11.2.3',
      realLife: 'Ödev yükleme ve ihale portallarında gönderim tarihi son teslim tarihiyle zaman damgası üzerinden karşılaştırılarak gecikme denetlenir.',
      durationMin: 15,
      title: 'PHP Simülatör: date() ve strtotime() ile Ödev Teslim Kontrolü',
      desc: 'Son teslim ve gönderim tarihlerini strtotime() ile zaman damgasına çevirip karşılaştır; zamanında mı gecikmeli mi olduğunu ve son teslim tarihini date("d.m.Y", ...) biçiminde echo ile yazdır. (Yapısal simülatörle doğrulanır.)',
      inputSpec: '$sonTeslim = "2026-05-20"; $gonderim = "2026-05-22";',
      expectedOutput: 'Gecikmeli teslim (Son tarih: 20.05.2026)',
      criteria: 'strtotime() ile iki tarih dönüşümü (30p) · date("d.m.Y", ...) biçimlendirme (25p) · if/else tarih karşılaştırması (25p) · echo çıktısı (20p)',
      starter: '<?php\n$sonTeslim = "2026-05-20";\n$gonderim = "2026-05-22";\n// Tarihleri karşılaştırıp teslim durumunu ve biçimli son tarihi yazdır\n?>\n',
      solution: '<?php\n$sonTeslim = "2026-05-20";\n$gonderim = "2026-05-22";\n$sonTs = strtotime($sonTeslim);\n$gonTs = strtotime($gonderim);\n$bicimli = date("d.m.Y", $sonTs);\nif ($gonTs <= $sonTs) {\n  echo "Zamanında teslim (Son tarih: " . $bicimli . ")";\n} else {\n  echo "Gecikmeli teslim (Son tarih: " . $bicimli . ")";\n}\n?>\n',
      hints: [
        'Metin biçimindeki tarihleri güvenilir biçimde karşılaştırmak için önce sayısal Unix zaman damgasına dönüştürmelisin.',
        'Her iki tarihi strtotime(...) ile sayıya çevirip karşılaştır; kullanıcıya göstereceğin tarihi date("d.m.Y", $sonTs) ile biçimlendir.',
        'if (strtotime($gonderim) <= strtotime($sonTeslim)) { echo "Zamanında"; } else { echo "Gecikmeli (" . date("d.m.Y", strtotime($sonTeslim)) . ")"; }'
      ],
      simChecks: [
        { label: 'strtotime() ile tarihleri zaman damgasına çevirme', re: /\bstrtotime\s*\([^)]+\)[\s\S]*\bstrtotime\s*\([^)]+\)/ },
        { label: 'date("d.m.Y", ...) ile Türkiye tarih biçimlendirme', re: /\bdate\s*\(\s*["'][^"']*d[^"']*m[^"']*Y[^"']*["']\s*,/ },
        { label: 'if / else ile teslim süresi karşılaştırması', re: /\bif\s*\([^)]*(?:<=|>=|<|>)[^)]*\)[\s\S]*\belse\b/ },
        { label: 'echo ile teslim durumu çıktısı', re: /\becho\s+[^;]+;/ }
      ]
    },

    // İleri (php-v46-i1..i4)
    {
      id: 'php-v46-i1',
      lang: 'php',
      level: 'İleri',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'PHP interface & implements OOP',
      mebCode: 'WP.11.3.1',
      realLife: 'Kurumsal PHP uygulamalarında SMS, E-posta ve Push sağlayıcıları aynı arayüz sözleşmesine bağlı kalarak birbirinin yerine kolayca değiştirilir.',
      durationMin: 20,
      title: 'PHP Simülatör: interface ve implements ile Bildirim Kanalı',
      desc: 'public function gonder(string $mesaj): string; imzalı BildirimKanali arayüzünü ve bunu implements eden EpostaKanali sınıfını yaz; nesne oluşturup gonder() sonucunu echo ile yazdır. (Yapısal simülatörle doğrulanır.)',
      inputSpec: 'EpostaKanali->gonder("Sınav sonuçları açıklandı")',
      expectedOutput: '[E-Posta] Sınav sonuçları açıklandı',
      criteria: 'interface BildirimKanali tanımı (30p) · implements sınıf bildirimi (25p) · public function gonder() uygulaması (25p) · örnekleme ve echo çıktısı (20p)',
      starter: '<?php\n// Ortak bildirim arayüzünü ve e-posta kanal sınıfını buraya tasarla\n?>\n',
      solution: '<?php\ninterface BildirimKanali {\n  public function gonder(string $mesaj): string;\n}\nclass EpostaKanali implements BildirimKanali {\n  public function gonder(string $mesaj): string {\n    return "[E-Posta] " . $mesaj;\n  }\n}\n$kanal = new EpostaKanali();\necho $kanal->gonder("Sınav sonuçları açıklandı");\n?>\n',
      hints: [
        'Farklı bildirim servislerinin aynı metot adını ve imzasını garanti etmesi için gövdesiz bir arayüz sözleşmesi oluşturmalısın.',
        'interface BildirimKanali içinde gonder imzasını yaz; class EpostaKanali implements BildirimKanali sınıfında metodu gerçekleştir.',
        '$kanal = new EpostaKanali(); echo $kanal->gonder("Sınav sonuçları açıklandı");'
      ],
      simChecks: [
        { label: 'interface sözleşmesi ve gonder() imzası', re: /\binterface\s+\w+\s*\{[\s\S]*\bfunction\s+gonder\s*\(/ },
        { label: 'implements ile arayüzü uygulayan sınıf', re: /\bclass\s+\w+\s+implements\s+\w+\s*\{/ },
        { label: 'public function gonder(...) gövdesi ve return', re: /\bpublic\s+function\s+gonder\s*\([^)]*\)[\s\S]*\breturn\b/ },
        { label: 'new örnekleme, ->gonder() çağrısı ve echo', re: /^(?=[\s\S]*\bnew\s+\w+\s*\(\s*\))(?=[\s\S]*->gonder\s*\([^)]+\))(?=[\s\S]*\becho\s+[^;]+;)/ }
      ]
    },
    {
      id: 'php-v46-i2',
      lang: 'php',
      level: 'İleri',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'PHP İstisna Fırlatma (try/catch & throw)',
      mebCode: 'WP.11.3.2',
      realLife: 'Okul yemekhane kartı ve cüzdan API’lerinde bakiyeyi aşan çekim talepleri istisna fırlatılarak durdurulur ve güvenli hata yanıtı döndürülür.',
      durationMin: 20,
      title: 'PHP Simülatör: try/catch ve throw new Exception ile Bakiye Koruması',
      desc: 'Çekilecek tutar bakiyeyi aştığında throw new Exception("Yetersiz bakiye!") fırlatan bir kontrol yaz; try/catch (Exception $e) bloğunda hatayı yakalayıp $e->getMessage() çıktısını echo ile yazdır. (Yapısal simülatörle doğrulanır.)',
      inputSpec: '$bakiye = 150; $tutar = 220;',
      expectedOutput: 'Yetersiz bakiye!',
      criteria: 'throw new Exception() fırlatma (30p) · try bloğu (20p) · catch (Exception $e) yakalama (25p) · ->getMessage() ve echo çıktısı (25p)',
      starter: '<?php\n$bakiye = 150;\n$tutar = 220;\n// Bakiye yetersizse istisna fırlatıp yakalayarak hata mesajını yazdır\n?>\n',
      solution: '<?php\n$bakiye = 150;\n$tutar = 220;\nfunction paraCek($bakiye, $tutar) {\n  if ($tutar > $bakiye) {\n    throw new Exception("Yetersiz bakiye!");\n  }\n  return $bakiye - $tutar;\n}\ntry {\n  echo paraCek($bakiye, $tutar);\n} catch (Exception $e) {\n  echo $e->getMessage();\n}\n?>\n',
      hints: [
        'Bakiye yetersizliği gibi kritik bir iş kuralı ihlalinde işlemin devam etmesini durdurmak için hata fırlatıp üst katmanda kontrollü biçimde yakalamalısın.',
        'if ($tutar > $bakiye) şartında throw new Exception("Yetersiz bakiye!"); yaz; çağrıyı try { ... } catch (Exception $e) { echo $e->getMessage(); } içine al.',
        'try { if ($tutar > $bakiye) throw new Exception("Yetersiz bakiye!"); } catch (Exception $e) { echo $e->getMessage(); }'
      ],
      simChecks: [
        { label: 'throw new Exception(...) istisna fırlatma', re: /\bthrow\s+new\s+\\?Exception\s*\(\s*["'][^"']+["']\s*\)\s*;/ },
        { label: 'try bloğu tanımı', re: /\btry\s*\{[\s\S]*\}/ },
        { label: 'catch (Exception $e) hata yakalama', re: /\bcatch\s*\(\s*\\?Exception\s+\$\w+\s*\)\s*\{/ },
        { label: '->getMessage() ve echo ile hata çıktısı', re: /->getMessage\s*\(\s*\)[\s\S]*\becho\b|\becho\s+[^;]*->getMessage\s*\(\s*\)/ }
      ]
    },
    {
      id: 'php-v46-i3',
      lang: 'php',
      level: 'İleri',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'PHP Güvenli Parola Özetleme',
      mebCode: 'WP.11.4.1',
      realLife: 'Modern web uygulamalarında kullanıcı parolaları asla düz metin veya zayıf MD5 ile saklanmaz; tuzlanmış özet üretilip sabit zamanlı doğrulama yapılır.',
      durationMin: 25,
      title: 'PHP Simülatör: password_hash() ve password_verify() ile Güvenli Parola',
      desc: 'Kullanıcının parolasını password_hash($parola, PASSWORD_DEFAULT) ile özetle; giriş denemesini password_verify($giris, $ozet) ile kontrol edip if/else içinde sonucu echo ile yazdır. (Yapısal simülatörle doğrulanır.)',
      inputSpec: '$parola = "Okul2026!"; $giris = "Okul2026!";',
      expectedOutput: 'Giriş başarılı',
      criteria: 'password_hash() ile güvenli özetleme (35p) · password_verify() doğrulaması (35p) · if/else karar yapısı (15p) · echo çıktısı (15p)',
      starter: '<?php\n$parola = "Okul2026!";\n$giris = "Okul2026!";\n// Parolayı güvenli biçimde özetleyip giriş denemesini doğrula ve sonucu yazdır\n?>\n',
      solution: '<?php\n$parola = "Okul2026!";\n$giris = "Okul2026!";\n$ozet = password_hash($parola, PASSWORD_DEFAULT);\nif (password_verify($giris, $ozet)) {\n  echo "Giriş başarılı";\n} else {\n  echo "Hatalı parola";\n}\n?>\n',
      hints: [
        'Parola güvenliğinde tek yönlü ve rastgele tuz (salt) ekleyen yerleşik parola özetleme ailesini kullanmalı, karşılaştırmayı düz eşitlikle (==) yapmamalısın.',
        '$ozet = password_hash($parola, PASSWORD_DEFAULT); ile özet oluştur; ardından if (password_verify($giris, $ozet)) ile doğrula.',
        '$ozet = password_hash($parola, PASSWORD_DEFAULT); if (password_verify($giris, $ozet)) { echo "Giriş başarılı"; } else { echo "Hatalı parola"; }'
      ],
      simChecks: [
        { label: 'password_hash() ile güvenli parola özeti', re: /\bpassword_hash\s*\(\s*\$\w+\s*,\s*PASSWORD_(?:DEFAULT|BCRYPT|ARGON2I|ARGON2ID)\s*\)/ },
        { label: 'password_verify() ile güvenli doğrulama', re: /\bpassword_verify\s*\(\s*(?:\$\w+|["'][^"']+["'])\s*,\s*\$\w+\s*\)/ },
        { label: 'if / else ile giriş onay kontrolü', re: /\bif\s*\([^)]+\)[\s\S]*\belse\b/ },
        { label: 'echo ile giriş sonucu çıktısı', re: /\becho\s+[^;]+;/ }
      ]
    },
    {
      id: 'php-v46-i4',
      lang: 'php',
      level: 'İleri',
      mode: 'smart',
      simulatorOnly: true,
      topic: 'PHP 8 match & array_reduce',
      mebCode: 'WP.11.4.2',
      realLife: 'Modern PHP 8 sipariş özet servislerinde sepet kalemleri tek değere indirgenir ve sipariş durum kodu katı eşleştirmeyle Türkçe etikete çevrilir.',
      durationMin: 25,
      title: 'PHP Simülatör: PHP 8 match İfadesi ve array_reduce() ile Sipariş Özeti',
      desc: 'Verilen $sepet tutarlarını array_reduce() ile tek bir toplamda biriktir; $durum kodunu PHP 8 match ($durum) ifadesiyle (default dalı dâhil) Türkçe etikete dönüştürüp echo ile sipariş özetini yazdır. (Yapısal simülatörle doğrulanır.)',
      inputSpec: '$sepet = [120, 85, 195]; $durum = "onayli";',
      expectedOutput: 'Durum: Onaylandı | Toplam: 400 TL',
      criteria: 'array_reduce() sepet toplamı (30p) · PHP 8 match() ifadesi (25p) · => eşleştirme ve default dalı (25p) · echo sipariş özeti (20p)',
      starter: '<?php\n$sepet = [120, 85, 195];\n$durum = "onayli";\n// Sepet toplamını indirgeyip durum etiketini modern eşleştirme ifadesiyle yazdır\n?>\n',
      solution: '<?php\n$sepet = [120, 85, 195];\n$durum = "onayli";\n$toplam = array_reduce($sepet, fn($biriken, $tutar) => $biriken + $tutar, 0);\n$etiket = match ($durum) {\n  "bekliyor" => "Onay Bekliyor",\n  "onayli" => "Onaylandı",\n  "iptal" => "İptal Edildi",\n  default => "Bilinmeyen Durum"\n};\necho "Durum: " . $etiket . " | Toplam: " . $toplam . " TL";\n?>\n',
      hints: [
        'Bir dizideki tüm sayıları tek bir özet tutara indirgemek için fonksiyonel biriktirme aracını, durum kodunu değer döndürerek eşleştirmek için ise PHP 8’in modern seçim ifadesini kullan.',
        'array_reduce($sepet, fn($t, $x) => $t + $x, 0) ile toplamı bul; $etiket = match ($durum) { "onayli" => "Onaylandı", default => "..." }; yapısını kur.',
        '$toplam = array_reduce($sepet, fn($a, $b) => $a + $b, 0); $etiket = match ($durum) { "onayli" => "Onaylandı", default => "Diğer" }; echo "$etiket - $toplam TL";'
      ],
      simChecks: [
        { label: 'array_reduce() ile sepet toplamı biriktirme', re: /\barray_reduce\s*\(\s*\$\w+\s*,\s*(?:fn\s*\(|function\s*\()/ },
        { label: 'PHP 8 match (...) ifadesi', re: /\bmatch\s*\(\s*\$\w+\s*\)\s*\{/ },
        { label: 'match içinde => dalları ve default varsayılanı', re: /\bmatch\s*\([^)]+\)\s*\{[\s\S]*=>[\s\S]*\bdefault\s*=>/ },
        { label: 'echo ile sipariş özeti çıktısı', re: /\becho\s+[^;]+;/ }
      ]
    }
  ];

  window.LC_TASKS_V46 = (window.LC_TASKS_V46 || []).concat(PACK);
})();
