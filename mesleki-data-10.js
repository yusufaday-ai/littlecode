// LittleCode — 10. Sınıf Mesleki Dersler Veri Dosyası
// 2 Ders • 9 Öğrenme Birimi • 36 Eksiksiz Kazanım (MEB Yıllık Plan Uyumlu)
window.MESLEKI_COURSES = window.MESLEKI_COURSES || [];

window.MESLEKI_COURSES.push(
  {
    id: 'nesne-tabanli',
    title: 'Nesne Tabanlı Programlama',
    grade: '10. Sınıf',
    hours: '10 Saat/Hafta',
    defaultMode: 'csharp',
    icon: 'C#',
    color: '#6d28d9',
    desc: 'C# programlama dili ve .NET çalışma ortamında değişkenler, operatörler, karar ve döngü yapıları, sınıf-nesne mimarisi, OOP prensipleri, diziler, WinForms arayüzleri ve SQL veritabanı işlemleri.',
    items: [
      {
        unit: 'ÇALIŞMA ORTAMI VE TEMEL İŞLEMLER',
        kazanim: 'Yazım hatalarını dikkate alarak nesne tabanlı programlama çalışma ortamını kullanır.',
        topics: [
          '1.1. NESNE TABANLI PROGRAMLAMA ÇALIŞMA ORTAMI',
          '1.2. C# PROGRAMLAMA DILI',
          '1.3. .NET FRAMEWORK',
          '1.3.1. C# ve .NET Framework İlişkisi',
          '1.3.2. .NET Framework Çalışma Mantığı'
        ],
        mode: 'csharp',
        theory: 'Nesne tabanlı programlama (NTP), gerçek dünyadaki varlıkları özellik ve davranışlarıyla yazılıma aktaran modern geliştirme yaklaşımıdır. C# dili Microsoft tarafından geliştirilmiş, tip güvenli ve tamamen nesne tabanlı bir dildir. Yazılan C# kaynak kodu .NET platformunda önce **IL (Intermediate Language)** ara koduna derlenir, ardından **CLR (Common Language Runtime)** içindeki JIT derleyici tarafından makine koduna çevrilerek çalıştırılır. MEB müfredatında temelleri verilen Windows odaklı **.NET Framework** mimarisi, günümüzde açık kaynaklı ve Windows/Linux/macOS çapraz platform desteği sunan modern **.NET 8+** sürümüne evrilmiştir. C# büyük/küçük harf duyarlıdır ve ifadeler noktalı virgül (`;`) ile sonlanır.',
        points: [
          '**IDE (Visual Studio):** Kod yazma, derleme, hata ayıklama (Debug) ve görsel form tasarımını tek ortamda sunar.',
          '**.NET & CLR:** Ortak Dil Çalışma Zamanı bellek yönetimi (Garbage Collector), güvenlik ve tip denetimi sağlar.',
          '**.NET Framework vs Modern .NET 8+:** Klasik .NET Framework yalnızca Windows üzerinde çalışırken, modern .NET 8+ açık kaynaklı, yüksek performanslı ve Windows/Linux/macOS çapraz platform uyumludur.',
          '**Söz Dizimi Kuralları:** `Console.WriteLine(...)` gibi komutlarda büyük/küçük harf uyumu ve satır sonunda `;` zorunludur.',
          '**Derleme Süreci:** Kaynak kod (.cs) → C# Derleyici → IL Kodu → JIT Derleme → Çalışan Uygulama.'
        ],
        tip: 'C# kodunda en sık yapılan yazım hataları satır sonunda `;` unutmak, süslü parantez `{ }` eşleştirmesini kaçırmak ve `Console.WriteLine` yerine küçük harfle yazmaktır.',
        example: 'using System;\nclass Program {\n  static void Main() {\n    Console.WriteLine("Merhaba C# ve .NET!");\n    Console.WriteLine("NTP calisma ortami hazir.");\n  }\n}',
        exampleOut: 'Merhaba C# ve .NET!\nNTP calisma ortami hazir.',
        starter: 'using System;\nclass Program {\n  static void Main() {\n    // Ekrana C# ve sinif bilgisini yazdir\n    Console.WriteLine("Merhaba");\n  }\n}',
        solution: 'using System;\nclass Program {\n  static void Main() {\n    Console.WriteLine("10. Sinif C# Laboratuvari");\n    Console.WriteLine(".NET Framework Hazir");\n  }\n}',
        task: '`Console.WriteLine` kullanarak ekrana iki satır çıktı yazdır: ilk satırda `"10. Sinif C# Laboratuvari"`, ikinci satırda `".NET Framework Hazir"` ifadesi görünsün.',
        hint: 'Her `Console.WriteLine("...");` satırının sonuna noktalı virgül (`;`) koymayı ve büyük/küçük harf yazımını doğru yapmayı unutma.',
        check: {
          contains: ['Console.WriteLine', ';'],
          outContains: ['10. Sinif C# Laboratuvari', '.NET Framework Hazir']
        },
        eval: [
          {
            q: 'C# kaynak kodunun .NET ortamında çalıştırılırken ara koda (IL) çevrildikten sonra makine koduna dönüştürülmesinden sorumlu bileşen hangisidir?',
            opts: [
              'CLR (Common Language Runtime) ve JIT derleyici',
              'Yalnızca metin editörü (Notepad)',
              'Tarayıcı CSS motoru',
              'BIOS açılış yazılımı'
            ],
            ans: 0,
            exp: '.NET çalışma mantığında C# kodu önce IL ara koduna derlenir; çalışma anında CLR içindeki JIT derleyici bunu işletim sisteminin makine koduna çevirir.'
          },
          {
            q: 'Aşağıdaki C# ifadelerinden hangisi yazım kurallarına tam olarak uygundur?',
            opts: [
              'console.writeline("Merhaba")',
              'Console.WriteLine("Merhaba");',
              'Console.WriteLine(Merhaba);',
              'Console.WriteLine("Merhaba")'
            ],
            ans: 1,
            exp: 'C# büyük/küçük harfe duyarlıdır; metinler çift tırnak içinde yazılır ve komut satırı `;` ile biter.'
          },
          {
            q: 'Klasik .NET Framework ile modern .NET 8+ platformu arasındaki en temel mimari fark nedir?',
            opts: [
              '.NET 8+ yalnızca metin tabanlı uygulamaları destekler.',
              '.NET Framework yalnızca Windows üzerinde çalışırken, .NET 8+ açık kaynaklı ve Windows/Linux/macOS çapraz platform desteklidir.',
              '.NET 8+ C# programlama dilini desteklemez.',
              '.NET Framework derleme yapmadan doğrudan çalışır.'
            ],
            ans: 1,
            exp: 'Klasik .NET Framework Windows işletim sistemine bağımlıdır; modern .NET 8+ ise açık kaynaklı, hızlı ve çapraz platform çalışacak şekilde tasarlanmıştır.'
          }
        ]
      },
      {
        unit: 'ÇALIŞMA ORTAMI VE TEMEL İŞLEMLER',
        kazanim: 'Yazım hatalarını dikkate alarak isim uzaylarını kullanır.',
        topics: [
          '1.4. KOD EDITÖRÜ ARAYÜZ EKRANI',
          '1.4.1. FORM EKRANI',
          '1.4.2. Araç Kutusu (Toolbox)',
          '1.4.3. Özellikler (Properties)',
          '1.4.4. Olaylar (Events)',
          '1.4.5. Çözüm Penceresi (Solution Explorer)',
          '1.4.6. Hata Listesi (Error List)',
          '1.5. İSIM UZAYLARI (NAMESPACE)'
        ],
        mode: 'csharp',
        theory: 'Kod editörü arayüzünde **Toolbox (Araç Kutusu)** form bileşenlerini eklemeye, **Properties (Özellikler)** bileşenlerin ad, metin ve renk gibi niteliklerini ayarlamaya, **Events (Olaylar)** tıklama gibi tepkileri yönetmeye yarar. **Solution Explorer** projedeki tüm dosyaları listelerken, **Error List (Hata Listesi)** derleme öncesi yazım hatalarını satır numarasıyla gösterir. **İsim Uzayları (`namespace`)** ise büyük projelerde sınıfları mantıksal paketler hâlinde gruplayarak ad çakışmalarını önler ve `using System;` bildirimiyle hazır sınıflara kısa yoldan erişim sağlar.',
        points: [
          '**`using System;`:** `Console`, `Math` ve `Convert` gibi temel .NET sınıflarını uzun ön ek yazmadan kullanmayı sağlar.',
          '**Properties & Events:** Bir düğmenin görünen yazısı `Text` özelliğinden, tıklandığında çalışacak kod `Click` olayından yönetilir.',
          '**Error List:** Noktalı virgül eksikliği veya tanımsız sınıf gibi sözdizimi hatalarını anında raporlar.',
          '**Namespace Mantığı:** Aynı ada sahip iki farklı sınıf farklı isim uzayları içinde çakışmadan barındırılabilir.'
        ],
        tip: 'Bir form denetiminin kod içinde kullanılacak adını `Properties` penceresindeki `(Name)` alanından (`btnKaydet`, `lblDurum` gibi) anlamlı biçimde adlandır.',
        example: 'using System;\nclass Program {\n  static void Main() {\n    string adAlani = "OkulYonetim.Ogrenci";\n    string pencere = "Error List";\n    Console.WriteLine("Namespace: " + adAlani);\n    Console.WriteLine("Hata takibi: " + pencere);\n  }\n}',
        exampleOut: 'Namespace: OkulYonetim.Ogrenci\nHata takibi: Error List',
        starter: 'using System;\nclass Program {\n  static void Main() {\n    string adAlani = "";\n    // Namespace adini ekrana yazdir\n    Console.WriteLine(adAlani);\n  }\n}',
        solution: 'using System;\nclass Program {\n  static void Main() {\n    string adAlani = "Bilisim.Atolye";\n    string arac = "Toolbox";\n    Console.WriteLine("Namespace: " + adAlani);\n    Console.WriteLine("Bilesen paneli: " + arac);\n  }\n}',
        task: '`using System;` bildirimiyle başlayan programda `adAlani` değişkenine `"Bilisim.Atolye"`, `arac` değişkenine `"Toolbox"` atayıp ikisini de `Console.WriteLine` ile ekrana yazdır.',
        hint: '`using System;` satırını en üste yaz ve string değişkenleri çift tırnak içinde tanımlayıp `Console.WriteLine` ile birleştir.',
        check: {
          contains: ['using System', 'Console.WriteLine'],
          outContains: ['Bilisim.Atolye', 'Toolbox']
        },
        eval: [
          {
            q: 'C# projelerinde `namespace` (isim uzayı) kullanılmasının temel amacı nedir?',
            opts: [
              'Bilgisayarın RAM kapasitesini iki katına çıkarmak',
              'Sınıfları mantıksal olarak gruplamak ve isim çakışmalarını önlemek',
              'Formun arka plan rengini otomatik değiştirmek',
              'Programı internete bağlamak'
            ],
            ans: 1,
            exp: 'İsim uzayları (`namespace`) sınıfları düzenli bir hiyerarşi altında toplar ve aynı isimli türlerin çakışmasını engeller.'
          },
          {
            q: 'Visual Studio IDE ekranında bir `Button` denetiminin `Click` olayını veya `Text` özelliğini hangi pencerelerden düzenleriz?',
            opts: [
              'Yalnızca Task Manager üzerinden',
              'Aygıt Yöneticisinden',
              'Properties (Özellikler) ve Events (Olaylar) penceresinden',
              'Komut İstemi (cmd) ekranından'
            ],
            ans: 2,
            exp: 'Properties penceresi bileşen özelliklerini, şimşek simgeli Events sekmesi ise olay işleyicilerini yönetir.'
          }
        ]
      },
      {
        unit: 'ÇALIŞMA ORTAMI VE TEMEL İŞLEMLER',
        kazanim: 'Tanımlama kurallarını dikkate alarak değişkenleri ve temel veri türlerini kullanır.',
        topics: [
          '1.6. DEĞIŞKENLER VE TEMEL VERI TÜRLERI',
          '1.6.1. Temel Veri Türleri',
          '1.6.2. Değişken Tanımlama',
          '1.6.3. Değişkene Değer Atama',
          '1.6.4. Değişken İsimlendirme Kuralları',
          '1.6.5. Değişken Veri Türü Dönüştürme (Convert) İşlemleri',
          '1.7. ARITMETIKSEL OPERATÖRLER',
          '1.7.1. İşlem Önceliği'
        ],
        mode: 'csharp',
        theory: 'Değişkenler, program çalışırken verilerin bellekte saklandığı adlandırılmış alanlardır. C# güçlü tipli bir dil olduğu için her değişkenin veri türü baştan belirtilir: tam sayılar için `int`, ondalıklı sayılar için `double`, metinler için `string`, mantıksal doğru/yanlış değerleri için `bool` kullanılır. Değişken adları rakamla başlayamaz, boşluk içeremez ve `if`, `class` gibi anahtar sözcükler olamaz. Kullanıcıdan metin olarak alınan verileri sayıya çevirmek için `Convert.ToInt32()` veya `Convert.ToDouble()` gibi tür dönüşüm metotları kullanılır.',
        points: [
          '**Temel Türler:** `int` (32-bit tam sayı), `double` (ondalıklı sayı), `string` (metin), `bool` (`true`/`false`), `char` (tek karakter).',
          '**İsimlendirme Kuralları:** Harf veya `_` ile başlar, boşluk ve özel sembol içermez, camelCase (`ogrenciNotu`) önerilir.',
          '**Tür Dönüşümü:** Metinsel sayıyı hesaplamada kullanmak için `Convert.ToInt32("45")` veya `int.Parse("45")` gerekir.',
          '**Tip Güvenliği:** `int` değişkene doğrudan `"metin"` atanması derleme hatası üretir.'
        ],
        tip: 'Sınavlarda `1sayi`, `ad soyad` ve `int` gibi geçersiz değişken isimleri sık sorulur; geçerli örnekler `sayi1`, `ad_soyad` ve `ogrenciYasi` şeklindedir.',
        example: 'using System;\nclass Program {\n  static void Main() {\n    string ad = "Ece";\n    int yas = 16;\n    double ortalama = 88.5;\n    bool gectiMi = true;\n    Console.WriteLine("Ogrenci: " + ad + " (" + yas + ")");\n    Console.WriteLine("Ortalama: " + ortalama + " Durum: " + gectiMi);\n  }\n}',
        exampleOut: 'Ogrenci: Ece (16)\nOrtalama: 88.5 Durum: True',
        starter: 'using System;\nclass Program {\n  static void Main() {\n    string urun = "Klavye";\n    int adet = 0;\n    double fiyat = 0;\n    Console.WriteLine(urun);\n  }\n}',
        solution: 'using System;\nclass Program {\n  static void Main() {\n    string urun = "Klavye";\n    int adet = 3;\n    double fiyat = 450.5;\n    bool stokta = true;\n    Console.WriteLine("Urun: " + urun + " Adet: " + adet);\n    Console.WriteLine("Birim Fiyat: " + fiyat + " Stok: " + stokta);\n  }\n}',
        task: '`urun` (`"Klavye"`), `adet` (`3`), `fiyat` (`450.5`) ve `stokta` (`true`) değişkenlerini doğru veri türleriyle tanımlayıp ekrana yazdır.',
        hint: 'Tam sayı için `int`, ondalıklı sayı için `double`, mantıksal değer için `bool` veri türünü kullan.',
        check: {
          contains: ['string', 'int', 'double', 'bool'],
          outContains: ['Klavye', '3', '450.5']
        },
        eval: [
          {
            q: 'Aşağıdaki C# değişken adlarından hangisi isimlendirme kurallarına uygundur?',
            opts: [
              '2ogrenciNotu',
              'ogrenci notu',
              'ogrenci_Notu1',
              'class'
            ],
            ans: 2,
            exp: 'Değişken adları rakamla başlayamaz, boşluk içeremez ve C# anahtar sözcükleri olamaz; `ogrenci_Notu1` geçerlidir.'
          },
          {
            q: 'Bir `TextBox` bileşeninden alınan `"75"` metnini tam sayıya dönüştürüp toplama işleminde kullanmak için hangisi kullanılır?',
            opts: [
              'Convert.ToString(textBox1.Text)',
              'Convert.ToInt32(textBox1.Text)',
              'Convert.ToBoolean(textBox1.Text)',
              'Console.Clear()'
            ],
            ans: 1,
            exp: '`Convert.ToInt32(...)` metinsel ifadeyi 32-bit tam sayı (`int`) türüne dönüştürür.'
          },
          {
            q: 'Bir öğrencinin sınav ortalaması `84.75` olarak saklanmak isteniyorsa bellekten veri kaybı yaşanmaması için en uygun veri türü hangisidir?',
            opts: ['int', 'bool', 'double', 'char'],
            ans: 2,
            exp: '`int` yalnızca tam sayıları tutar ve ondalık kısmı kaybeder; ondalıklı sayılar için `double` (veya finansal verilerde `decimal`) kullanılır.'
          }
        ]
      },
      {
        unit: 'ÇALIŞMA ORTAMI VE TEMEL İŞLEMLER',
        kazanim: 'İşlem önceliğine göre aritmetiksel operatörleri kullanır.',
        topics: [
          '1.6. DEĞIŞKENLER VE TEMEL VERI TÜRLERI',
          '1.6.1. Temel Veri Türleri',
          '1.6.2. Değişken Tanımlama',
          '1.6.3. Değişkene Değer Atama',
          '1.6.4. Değişken İsimlendirme Kuralları',
          '1.6.5. Değişken Veri Türü Dönüştürme (Convert) İşlemleri',
          '1.7. ARITMETIKSEL OPERATÖRLER',
          '1.7.1. İşlem Önceliği'
        ],
        mode: 'csharp',
        theory: 'C# dilinde matematiksel hesaplamalar `+` (toplama), `-` (çıkarma), `*` (çarpma), `/` (bölme) ve `%` (mod alma / bölmeden kalan) aritmetiksel operatörleriyle yapılır. Karmaşık ifadelerde bilgisayar soldan sağa rastgele gitmez; **işlem önceliği** kuralını uygular. Önce en içteki parantezler `( )`, sonra `*`, `/`, `%` işlemleri soldan sağa, en son `+` ve `-` işlemleri hesaplanır. İki sınav notunun ortalamasını alırken `(not1 + not2) / 2` yerine parantezsiz `not1 + not2 / 2` yazmak hatalı sonuç üretir.',
        points: [
          '**Öncelik Sırası:** 1) Parantez `( )` → 2) Çarpma `*`, Bölme `/`, Mod `%` → 3) Toplama `+`, Çıkarma `-`.',
          '**Mod Operatörü (`%`):** Bir sayının başka bir sayıya bölümünden kalanı verir; `17 % 5` sonucu `2` olur (çift/tek kontrolünde sık kullanılır).',
          '**Parantez Kullanımı:** Okunabilirliği artırır ve işlem sırasını garanti altına alır.',
          '**Aynı Öncelik:** `*`, `/` ve `%` aynı önceliğe sahiptir; yan yana geldiklerinde soldan sağa işlenir.'
        ],
        tip: 'Ortalama, KDV veya çevre/alan formüllerinde tereddüt ettiğin her yerde parantez kullanarak hem hatayı önle hem kodu okunur kıl.',
        example: 'using System;\nclass Program {\n  static void Main() {\n    int sinav1 = 70;\n    int sinav2 = 90;\n    double ortalama = (sinav1 + sinav2) / 2;\n    int kalan = 17 % 5;\n    Console.WriteLine("Ortalama: " + ortalama);\n    Console.WriteLine("17 mod 5: " + kalan);\n  }\n}',
        exampleOut: 'Ortalama: 80\n17 mod 5: 2',
        starter: 'using System;\nclass Program {\n  static void Main() {\n    int vize = 60;\n    int finalNot = 80;\n    // Parantez kullanarak ortalamayi ve 23 % 4 sonucunu hesapla\n    double ort = 0;\n    Console.WriteLine("Ortalama: " + ort);\n  }\n}',
        solution: 'using System;\nclass Program {\n  static void Main() {\n    int vize = 60;\n    int finalNot = 80;\n    double ort = (vize + finalNot) / 2;\n    int kalan = 23 % 4;\n    Console.WriteLine("Ortalama: " + ort);\n    Console.WriteLine("Kalan: " + kalan);\n  }\n}',
        task: '`vize = 60` ve `finalNot = 80` için parantezli ortalama `(vize + finalNot) / 2` ile `23 % 4` mod sonucunu hesaplayıp ekrana yazdır.',
        hint: 'Parantez koymazsan önce `finalNot / 2` hesaplanır. Doğru formül `(vize + finalNot) / 2` olmalıdır.',
        check: {
          contains: ['(', ')', '%', '/'],
          outContains: ['70', '3']
        },
        eval: [
          {
            q: '`int sonuc = 4 + 6 * 3 - 2;` ifadesi işlem önceliğine göre çalıştırıldığında `sonuc` kaç olur?',
            opts: ['28', '20', '10', '16'],
            ans: 1,
            exp: 'Önce çarpma yapılır (`6 * 3 = 18`), ardından toplama ve çıkarma soldan sağa işlenir: `4 + 18 - 2 = 20`.'
          },
          {
            q: 'Bir tam sayının çift mi tek mi olduğunu kontrol etmek için hangi aritmetik operatör kullanılır?',
            opts: ['+ (Toplama)', '* (Çarpma)', '% (Mod alma)', '- (Çıkarma)'],
            ans: 2,
            exp: '`sayi % 2 == 0` koşulu sayının 2 ile bölümünden kalanın 0 yani sayının çift olduğunu gösterir.'
          }
        ]
      },
      {
        unit: 'KARAR VE DÖNGÜ YAPILARI',
        kazanim: 'Yazım kurallarına dikkat ederek şart ifadelerini kullanır.',
        topics: [
          '2.1. KARAR İFADELERI',
          '2.1.1. Karşılaştırma Operatörleri',
          '2.1.2. if Yapısı',
          '2.1.3. if-else Yapısı',
          '2.1.4. else if Yapısı',
          '2.1.5. İç İçe Şart İfadeleri',
          '2.1.6. Switch-Case'
        ],
        mode: 'csharp',
        theory: 'Karar yapıları programın belirli koşullara göre farklı kod bloklarını çalıştırmasını sağlar. Koşullar `==` (eşit), `!=` (eşit değil), `>`, `<`, `>=` ve `<=` karşılaştırma operatörleriyle kurulur ve `true` veya `false` üretir. İki yönlü dallanmalarda `if - else`, çoklu aralıklarda `else if` veya iç içe `if`, sabit eşitlik seçeneklerinde ise `switch - case` yapısı tercih edilir. Koşul satırının sonuna noktalı virgül konulmaması en kritik yazım kuralıdır.',
        points: [
          '**Eşitlik vs Atama:** `=` değer atar, `==` iki değerin eşit olup olmadığını karşılaştırır.',
          '**`if - else` Bloğu:** Koşul doğruysa `if`, yanlışsa `else` gövdesi çalışır; çok satırlı bloklar `{ }` içine alınır.',
          '**İç İçe Karar:** Bir koşulun sonucuna bağlı ikinci bir alt koşul kontrol edilerek kademeli not/durum hesaplanır.',
          '**`switch-case`:** Haftanın günleri veya menü seçimi gibi kesin değer eşleşmelerinde her `case` sonrası `break;` ile sonlanır.'
        ],
        tip: '`if (notu >= 50);` şeklinde parantez sonuna `;` koymak mantık hatasıdır; `if` gövdesini boş bırakır ve alttaki satır koşulsuz çalışır.',
        example: 'using System;\nclass Program {\n  static void Main() {\n    int notu = 86;\n    if (notu >= 85) {\n      Console.WriteLine("Takdir: Pekiyi");\n    } else {\n      if (notu >= 50) {\n        Console.WriteLine("Basarili: Gecti");\n      } else {\n        Console.WriteLine("Basarisiz: Kaldi");\n      }\n    }\n  }\n}',
        exampleOut: 'Takdir: Pekiyi',
        starter: 'using System;\nclass Program {\n  static void Main() {\n    int sicaklik = 32;\n    // 30 ve uzeri ise "Sicak", degilse "Normal" yazdir\n    if (sicaklik >= 30) {\n      Console.WriteLine("");\n    }\n  }\n}',
        solution: 'using System;\nclass Program {\n  static void Main() {\n    int sicaklik = 32;\n    if (sicaklik >= 30) {\n      Console.WriteLine("Hava Sicak");\n    } else {\n      Console.WriteLine("Hava Normal");\n    }\n  }\n}',
        task: '`sicaklik = 32` değerini `if - else` ile kontrol et: `sicaklik >= 30` ise `"Hava Sicak"`, değilse `"Hava Normal"` yazdır.',
        hint: '`if (sicaklik >= 30) { ... } else { ... }` yapısını `{` açılışını aynı satırda bırakarak yaz.',
        check: {
          contains: ['if', 'else', '>='],
          outContains: ['Hava Sicak']
        },
        eval: [
          {
            q: 'C# dilinde iki değişkenin birbirine eşit olmadığını kontrol eden karşılaştırma operatörü hangisidir?',
            opts: ['==', '<=', '!=', '='],
            ans: 2,
            exp: '`!=` operatörü iki ifadenin eşit olmadığını sınar; eşit değilse `true` döndürür.'
          },
          {
            q: '`switch-case` yapısında eşleşen bir `case` bloğu tamamlandıktan sonra diğer bloklara geçilmemesi için hangi deyim yazılır?',
            opts: ['start;', 'break;', 'using;', 'namespace;'],
            ans: 1,
            exp: 'Her `case` bloğunun sonunda `break;` yazılarak `switch` yapısından güvenli şekilde çıkılır.'
          },
          {
            q: 'C# kodunda `int notu = 35; if (notu >= 50); Console.WriteLine("Gecti");` yazıldığında ekranda ne görülür?',
            opts: [
              'Hiçbir şey yazılmaz.',
              'Derleme hatası verir.',
              '`Gecti` yazılır; çünkü `if` sonundaki `;` koşul bloğunu boş sonlandırmıştır.',
              'Ekranda `35` yazılır.'
            ],
            ans: 2,
            exp: '`if (notu >= 50);` satırındaki noktalı virgül boş bir deyim oluşturur; bu nedenle hemen sonraki `Console.WriteLine("Gecti");` satırı koşuldan bağımsız olarak çalışır.'
          }
        ]
      },
      {
        unit: 'KARAR VE DÖNGÜ YAPILARI',
        kazanim: 'Mantıksal operatörleri öncelik sırasına uygun kullanır.',
        topics: [
          '2.2. MANTIKSAL OPERATÖRLER',
          '2.2.1. AND(&&) Operatörü',
          '2.2.2. OR(||) Operatörü',
          '2.2.3. Mantıksal Operatör Önceliği',
          '2.2.4. NOT(!) Operatörü'
        ],
        mode: 'csharp',
        theory: 'Birden fazla koşulu tek bir karar ifadesinde birleştirmek için mantıksal operatörler kullanılır. **VE (`&&`)** operatörü yalnızca tüm koşullar doğruysa `true` döndürür; **VEYA (`||`)** operatörü ise koşullardan en az biri doğruysa `true` üretir. **DEĞİL (`!`)** operatörü mantıksal sonucu tersine çevirir (`!true` → `false`). Mantıksal öncelik sırası **parantez `( )` → DEĞİL (`!`) → VE (`&&`) → VEYA (`||`)** şeklindedir.',
        points: [
          '**`&&` (AND):** Kullanıcı adı doğru **VE** şifre doğru olduğunda giriş izni vermek gibi zorunlu birlikteliklerde kullanılır.',
          '**`||` (OR):** Hafta sonu kontrolü (`gun == 6 || gun == 7`) gibi alternatif koşullarda kullanılır.',
          '**`!` (NOT):** Bir bayrağın olumsuz durumunu (`!engelliMi` veya `engelliMi == false`) kontrol eder.',
          '**Öncelik Kuralı:** `&&` operatörü `||` operatöründen önce değerlendirilir; karışık koşullarda mutlaka parantez kullan.'
        ],
        tip: '`a || b && c` ifadesi `a || (b && c)` olarak çalışır; `(a || b) && c` istiyorsan parantez eklemek zorundasın.',
        example: 'using System;\nclass Program {\n  static void Main() {\n    int notu = 78;\n    int devamsizlik = 4;\n    bool belgeVar = false;\n    if ((notu >= 50 && devamsizlik < 10) || belgeVar == true) {\n      Console.WriteLine("Sinifi Gecti");\n    } else {\n      Console.WriteLine("Sinif Tekrari");\n    }\n  }\n}',
        exampleOut: 'Sinifi Gecti',
        starter: 'using System;\nclass Program {\n  static void Main() {\n    int yas = 19;\n    bool ehliyet = true;\n    // Yas >= 18 VE ehliyet == true ise "Arac Kullanabilir" yazdir\n    if (yas >= 18) {\n      Console.WriteLine("Kontrol et");\n    }\n  }\n}',
        solution: 'using System;\nclass Program {\n  static void Main() {\n    int yas = 19;\n    bool ehliyet = true;\n    if (yas >= 18 && ehliyet == true) {\n      Console.WriteLine("Arac Kullanabilir");\n    } else {\n      Console.WriteLine("Izin Yok");\n    }\n  }\n}',
        task: '`yas >= 18 && ehliyet == true` mantıksal koşulunu kullanarak araç kullanma iznini kontrol et ve `"Arac Kullanabilir"` çıktısını üret.',
        hint: 'İki koşulu aynı anda sağlamak için `&&` (AND) operatörünü kullan.',
        check: {
          contains: ['&&', 'if'],
          outContains: ['Arac Kullanabilir']
        },
        eval: [
          {
            q: 'Mantıksal operatörlerin öncelik sırası yüksekten düşüğe doğru hangi seçenekte doğru verilmiştir?',
            opts: [
              '|| → && → !',
              '! → && → ||',
              '&& → || → !',
              'Hepsi eşit önceliktedir'
            ],
            ans: 1,
            exp: 'Önce parantezler, sonra `!` (DEĞİL), ardından `&&` (VE), en son `||` (VEYA) değerlendirilir.'
          },
          {
            q: '`bool a = true; bool b = false; bool c = false;` değerleri için `(a || b) && c` ifadesinin sonucu nedir?',
            opts: ['true', 'false', '1', 'Derleme hatası'],
            ans: 1,
            exp: 'Önce parantez içi `(true || false)` → `true` olur; ardından `true && false` sonucu `false` verir.'
          }
        ]
      },
      {
        unit: 'KARAR VE DÖNGÜ YAPILARI',
        kazanim: 'Yazım formatına dikkat ederek döngü yapılarını kullanır.',
        topics: [
          '2.3. DÖNGÜLER',
          '2.3.1. Sayaçlar',
          '2.3.2. Artırma ve Azaltma Operatörleri',
          '2.3.3. For Döngüsü',
          '2.3.4. WHILE DÖNGÜSÜ',
          '2.3.5. Do-while Döngüsü'
        ],
        mode: 'csharp',
        theory: 'Döngüler, tekrarlanan işlemleri aynı satırları kopyalamadan belirli bir koşul sürdükçe çalıştırmayı sağlar. Tekrar sayısı baştan biliniyorsa başlangıç, koşul ve artım ifadelerini tek satırda toplayan **`for` döngüsü** kullanılır. Tekrar sayısı çalışma anındaki koşula bağlıysa **`while`**, gövdenin en az bir kez mutlaka çalışması gerekiyorsa **`do-while`** tercih edilir. Sayaç değişkeninin döngü içinde güncellenmesi (`i++`, `i--` veya `sayac = sayac + 1`) sonsuz döngüye girmemek için zorunludur.',
        points: [
          '**`for (int i = 1; i <= 5; i++)`:** Sayaç tanımlama, devam koşulu ve artım adımı tek başlıkta yer alır.',
          '**`while (koşul)`:** Koşul başta kontrol edilir; baştan yanlışsa gövde hiç çalışmaz.',
          '**`do-while`:** Koşul sonda kontrol edildiği için döngü gövdesi en az bir kez yürütülür.',
          '**Sayaç ve Akümülatör:** `toplam = toplam + i` kalıbıyla döngü boyunca kümülatif toplam hesaplanır.'
        ],
        tip: '`while` döngüsünde koşulu değiştirecek sayaç artımını unutursan program sonsuz döngüye girer.',
        example: 'using System;\nclass Program {\n  static void Main() {\n    int toplam = 0;\n    for (int i = 1; i <= 5; i++) {\n      toplam = toplam + i;\n      Console.WriteLine("Adim " + i + " -> Toplam: " + toplam);\n    }\n  }\n}',
        exampleOut: 'Adim 1 -> Toplam: 1\nAdim 2 -> Toplam: 3\nAdim 3 -> Toplam: 6\nAdim 4 -> Toplam: 10\nAdim 5 -> Toplam: 15',
        starter: 'using System;\nclass Program {\n  static void Main() {\n    int toplam = 0;\n    // 1\'den 6\'ya kadar olan sayilarin toplamini for dongusuyle bul\n    Console.WriteLine("Toplam: " + toplam);\n  }\n}',
        solution: 'using System;\nclass Program {\n  static void Main() {\n    int toplam = 0;\n    for (int i = 1; i <= 6; i++) {\n      toplam = toplam + i;\n    }\n    Console.WriteLine("Toplam: " + toplam);\n  }\n}',
        task: '`for (int i = 1; i <= 6; i++)` döngüsüyle 1’den 6’ya kadar olan sayıların toplamını (`21`) hesaplayıp `"Toplam: 21"` şeklinde yazdır.',
        hint: 'Döngü içinde `toplam = toplam + i;` satırıyla her adımda `i` değerini toplama ekle.',
        check: {
          contains: ['for', 'i++', 'Console.WriteLine'],
          outContains: ['21']
        },
        eval: [
          {
            q: 'Koşul baştan yanlış olsa bile gövdesindeki kodları en az 1 kez çalıştıran döngü hangisidir?',
            opts: ['for', 'while', 'do-while', 'foreach'],
            ans: 2,
            exp: '`do-while` döngüsü koşulu bloğun sonunda kontrol ettiği için her durumda en az bir kez çalışır.'
          },
          {
            q: '`for (int i = 0; i < 4; i++)` döngüsü toplam kaç kez tekrarlanır?',
            opts: ['3', '4', '5', 'Sonsuz'],
            ans: 1,
            exp: '`i` sırasıyla 0, 1, 2 ve 3 değerlerini alır; yani döngü toplam 4 kez çalışır.'
          }
        ]
      },
      {
        unit: 'KARAR VE DÖNGÜ YAPILARI',
        kazanim: 'Programda hata ayıklaması yapar.',
        topics: [
          '2.3.6. Döngüyü Kesme (Durdurma)',
          '2.3.7. Döngüyü Devam Ettirme',
          '2.4. HATA AYIKLAMA',
          '2.4.1. Try-Catch-Finally Bloku'
        ],
        mode: 'csharp',
        theory: 'Yazılımlarda üç temel hata türü vardır: **söz dizimi hataları** (derleyici yakalar), **çalışma zamanı hataları (Exceptions)** (sıfıra bölme, yanlış tür dönüşümü gibi) ve **mantık hataları** (yanlış formül/koşul). Çalışma anı istisnalarını yakalayıp programın çökmesini önlemek için **`try-catch-finally`** bloğu kullanılır: riskli kod `try` içine, hata oluştuğunda verilecek tepki `catch` içine, her iki durumda da mutlaka çalışacak temizleme kodları `finally` içine yazılır. Ayrıca döngülerde `break` döngüyü tamamen sonlandırır, `continue` ise yalnızca o adımı atlar.',
        points: [
          '**`try-catch-finally`:** `DivideByZeroException` veya `FormatException` gibi istisnaları kontrollü biçimde yönetir.',
          '**`finally` Bloğu:** Hata oluşsa da oluşmasa da dosya/veritabanı bağlantısını kapatmak için her zaman çalışır.',
          '**`break` ve `continue`:** Aranan kayıt bulunduğunda `break` ile döngü kesilir; geçersiz veriler `continue` ile atlanır.',
          '**Savunmacı Kontrol:** Bölme öncesi bölenin `0` olup olmadığını denetlemek çalışma zamanı hatasını kaynağında önler.'
        ],
        tip: 'Visual Studio’da bir satıra **Breakpoint (F9)** koyup **F10 (Step Over)** ile adım adım ilerleyerek değişken değerlerini canlı izleyebilirsin.',
        example: 'using System;\nclass Program {\n  static void Main() {\n    // try-catch mantigiyla sifira bolme korumasi\n    int bolunen = 100;\n    int bolen = 0;\n    if (bolen == 0) {\n      Console.WriteLine("Hata yakalandi: Sifira bolunemez!");\n    } else {\n      Console.WriteLine("Sonuc: " + (bolunen / bolen));\n    }\n    Console.WriteLine("Finally: Islem guvenle tamamlandi.");\n  }\n}',
        exampleOut: 'Hata yakalandi: Sifira bolunemez!\nFinally: Islem guvenle tamamlandi.',
        starter: 'using System;\nclass Program {\n  static void Main() {\n    int pay = 80;\n    int payda = 0;\n    // payda == 0 ise hata mesaji yaz, degilse pay / payda yazdir\n    Console.WriteLine("Kontrol tamam");\n  }\n}',
        solution: 'using System;\nclass Program {\n  static void Main() {\n    int pay = 80;\n    int payda = 0;\n    if (payda == 0) {\n      Console.WriteLine("Hata: Payda sifir olamaz");\n    } else {\n      Console.WriteLine("Sonuc: " + (pay / payda));\n    }\n    Console.WriteLine("Finally: Kontrol tamam");\n  }\n}',
        task: '`pay = 80` ve `payda = 0` için sıfıra bölme kontrolü ekle: `payda == 0` ise `"Hata: Payda sifir olamaz"`, değilse sonucu yazdır ve son satırda `"Finally: Kontrol tamam"` mesajını göster.',
        hint: '`if (payda == 0)` koşuluyla güvenli hata kontrolünü yaz ve `else` bloğunda `pay / payda` bölmesini yap.',
        check: {
          contains: ['if', '== 0', 'else'],
          outContains: ['Hata', 'Kontrol tamam']
        },
        eval: [
          {
            q: '`try-catch-finally` yapısında hata oluşsa da oluşmasa da her durumda çalışan blok hangisidir?',
            opts: ['try', 'catch', 'finally', 'break'],
            ans: 2,
            exp: '`finally` bloğu istisna meydana gelse de gelmese de çalıştırılır; açık kaynakları kapatmak için idealdir.'
          },
          {
            q: 'Bir döngü içinde yalnızca mevcut turu atlayıp bir sonraki yinelemeye geçmek için hangi komut kullanılır?',
            opts: ['break;', 'return;', 'stop;', 'continue;'],
            ans: 3,
            exp: '`continue;` o adımdaki kalan satırları atlayarak döngünün bir sonraki adımına geçer; `break;` ise döngüyü tamamen bitirir.'
          },
          {
            q: 'Kullanıcı sayı beklenen bir `TextBox` alanına `"abc"` metni girdiğinde `Convert.ToInt32(...)` satırının üreteceği istisna aşağıdakilerden hangisidir?',
            opts: [
              'DivideByZeroException',
              'FormatException',
              'FileNotFoundException',
              'StackOverflowException'
            ],
            ans: 1,
            exp: 'Sayıya dönüştürülemeyen geçersiz metin biçimi `FormatException` çalışma zamanı hatasını fırlatır ve `try-catch` ile güvenle yakalanabilir.'
          }
        ]
      },
      {
        unit: 'SINIFLAR (CLASSES)',
        kazanim: 'İhtiyaca uygun sınıf tanımlaması yapar.',
        topics: [
          '3.1. NESNE TABANLI PROGRAMLAMAYA GIRIŞ',
          '3.1.1. NTP Öncesi',
          '3.1.2. NTP Temel Prensipleri'
        ],
        mode: 'csharp',
        theory: 'NTP öncesi yapısal programlamada veri ve fonksiyonlar birbirinden bağımsız tutulduğundan büyük projelerin bakımı zorlaşıyordu. **Sınıf (`class`)**, bir varlığın sahip olacağı verileri (alan/özellik) ve davranışları (metot) tanımlayan şablondur; **nesne (`object`)** ise bu şablondan bellekte `new` anahtar sözcüğüyle üretilen somut örnektir. Örneğin `Ogrenci` bir sınıftır, `ogrenci1` (Ece, 10-A, 245) ise o sınıftan üretilmiş bir nesnedir. NTP dört temel ilkeye dayanır: **Soyutlama, Kapsülleme, Kalıtım ve Çok Biçimlilik**.',
        points: [
          '**Sınıf vs Nesne:** Sınıf mimari plandır (şablon), nesne o plandan inşa edilen gerçek örnektir.',
          '**Modülerlik:** Her varlık kendi verisini ve işlemlerini kapsadığı için kodun bakımı ve yeniden kullanımı kolaylaşır.',
          '**Örnek Üretme:** C#’ta `Ogrenci ogr1 = new Ogrenci();` satırıyla sınıftan yeni nesne oluşturulur.',
          '**4 Temel NTP İlkesi:** Soyutlama (Abstraction), Kapsülleme (Encapsulation), Kalıtım (Inheritance), Çok Biçimlilik (Polymorphism).'
        ],
        tip: 'Bir sınıf tasarlarken önce "Bu varlığın neleri var?" (özellikler) ve "Ne yapabilir?" (metotlar) sorularını yanıtla.',
        example: 'using System;\nclass Ogrenci {\n  static void Main() {\n    // Ogrenci sinifindan uretilen nesne modeli\n    var ogr1 = {"ad": "Ece", "sinif": "10-A", "numara": 245};\n    Console.WriteLine("Ogrenci: " + ogr1.ad);\n    Console.WriteLine("Sinif: " + ogr1.sinif + " No: " + ogr1.numara);\n  }\n}',
        exampleOut: 'Ogrenci: Ece\nSinif: 10-A No: 245',
        starter: 'using System;\nclass Kitap {\n  static void Main() {\n    // Kitap nesnesine ad, yazar ve sayfa alanlarini ekle\n    var kitap1 = {"ad": "Algoritmalar", "yazar": "A. Yilmaz", "sayfa": 180};\n    Console.WriteLine(kitap1.ad);\n  }\n}',
        solution: 'using System;\nclass Kitap {\n  static void Main() {\n    var kitap1 = {"ad": "C# Programlama", "yazar": "B. Kaya", "sayfa": 320};\n    Console.WriteLine("Kitap: " + kitap1.ad);\n    Console.WriteLine("Yazar: " + kitap1.yazar + " Sayfa: " + kitap1.sayfa);\n  }\n}',
        task: '`Kitap` sınıfı içinde `kitap1` nesnesini `"ad": "C# Programlama"`, `"yazar": "B. Kaya"`, `"sayfa": 320` özellikleriyle tanımlayıp tüm bilgilerini ekrana yazdır.',
        hint: 'Nesne özelliklerine `kitap1.ad`, `kitap1.yazar` ve `kitap1.sayfa` şeklinde nokta (`.`) operatörüyle eriş.',
        check: {
          contains: ['class Kitap', 'kitap1.ad', 'kitap1.yazar'],
          outContains: ['C# Programlama', '320']
        },
        eval: [
          {
            q: 'Nesne tabanlı programlamada bir sınıf (`class`) ile nesne (`object`) arasındaki ilişkiyi en doğru açıklayan ifade hangisidir?',
            opts: [
              'Nesne şablondur, sınıf ondan üretilir.',
              'Sınıf şablondur, nesne o sınıftan üretilen somut örnektir.',
              'Sınıf yalnızca sayısal verileri tutar.',
              'Aynı sınıftan en fazla bir nesne üretilebilir.'
            ],
            ans: 1,
            exp: 'Bir sınıf (ör. `Araba`) ortak yapıyı tanımlar; bu sınıftan `new` ile istenildiği kadar farklı nesne üretilebilir.'
          },
          {
            q: 'Aşağıdakilerden hangisi Nesne Tabanlı Programlamanın dört temel prensibinden biri değildir?',
            opts: [
              'Kapsülleme (Encapsulation)',
              'Kalıtım (Inheritance)',
              'Çok Biçimlilik (Polymorphism)',
              'Derleme Hızlandırma (Overclocking)'
            ],
            ans: 3,
            exp: 'NTP’nin dört temel prensibi soyutlama, kapsülleme, kalıtım ve çok biçimliliktir.'
          },
          {
            q: 'Aynı `Ogrenci` sınıfından `new` anahtar sözcüğüyle `ogr1` ve `ogr2` nesneleri üretildiğinde bellekte nasıl bir durum oluşur?',
            opts: [
              'Her iki nesne aynı şablonu kullanır ancak kendi bağımsız alan değerlerini saklar.',
              '`ogr2` oluşturulduğunda `ogr1` otomatik silinir.',
              'İki nesnenin tüm özellikleri her zaman aynı kalmak zorundadır.',
              'Sınıftan ikinci bir nesne üretilemez.'
            ],
            ans: 0,
            exp: 'Her `new` çağrısı bellekte o sınıfa ait ayrı bir nesne örneği (instance) oluşturur; her nesne kendi durumunu bağımsız taşır.'
          }
        ]
      },
      {
        unit: 'SINIFLAR (CLASSES)',
        kazanim: 'Sınıfa ait özellikleri açıklar.',
        topics: [
          '3.2. SINIFLAR VE NESNELER',
          '3.2.1. Sınıf Tanımlama',
          '3.2.2. Nesne Oluşturma',
          '3.3. KAPSÜLLEME, ALANLAR VE ÖZELLIKLER (ENCAPSULATION, FIELDS, PROPERTIES)',
          '3.4. ERIŞIM BELIRLEYICILER (ACCESS MODIFIERS)',
          '3.5. ALANLAR (FIELDS)',
          '3.6. ÖZELLIKLER (PROPERTIES)',
          '3.6.1. Sadece Okunabilir Özellikler',
          '3.6.2. Sadece Yazılabilir Özellikler'
        ],
        mode: 'csharp',
        theory: 'Sınıf içinde verileri doğrudan tutan değişkenlere **alan (`field`)**, bu alanlara kontrollü erişim sağlayan `get` ve `set` bloklarına ise **özellik (`property`)** denir. **Kapsülleme (Encapsulation)** ilkesi gereği alanlar `private` yapılarak dışarıdan hatalı değer atanması engellenir ve veri yalnızca doğrulama yapan `public` özellikler üzerinden güncellenir. Yalnızca `get` bloğu bulunan özellikler **sadece okunabilir (read-only)**, yalnızca `set` bloğu bulunanlar ise **sadece yazılabilir (write-only)** olur.',
        points: [
          '**Alan (Field):** Genellikle `private` tanımlanan, sınıfın ham verisini saklayan değişkenlerdir (`private int _yas;`).',
          '**Özellik (Property):** `get` bloğu değeri okur, `set` bloğu gelen `value` değerini denetleyerek alana yazar.',
          '**Read-Only / Write-Only:** Sadece `get` içeren özellik (ör. `TCKimlik` veya hesaplanan `Alan`) dışarıdan değiştirilemez.',
          '**Veri Bütünlüğü:** Örneğin not özelliği `set` içinde `0-100` aralığı dışındaki değerleri reddedebilir.'
        ],
        tip: 'Gerçek projelerde bir sınıfın alanlarını doğrudan `public` yapmak yerine `private` alan + kontrollü `public` Property kullanmak kapsülleme standardıdır.',
        example: 'using System;\nclass OgrenciNotu {\n  static void Main() {\n    // Property set dogrulamasi: not 0-100 arasinda olmali\n    int girilenNot = 115;\n    int gecerliNot = 0;\n    if (girilenNot >= 0 && girilenNot <= 100) {\n      gecerliNot = girilenNot;\n    } else {\n      gecerliNot = 100;\n      Console.WriteLine("Uyari: Not 100 ile sinirlandi.");\n    }\n    Console.WriteLine("Kaydedilen Not (get): " + gecerliNot);\n  }\n}',
        exampleOut: 'Uyari: Not 100 ile sinirlandi.\nKaydedilen Not (get): 100',
        starter: 'using System;\nclass Urun {\n  static void Main() {\n    int girilenFiyat = -50;\n    int fiyat = 0;\n    // Negatif fiyat girilirse 0 ata ve uyari yazdir\n    Console.WriteLine("Fiyat: " + fiyat);\n  }\n}',
        solution: 'using System;\nclass Urun {\n  static void Main() {\n    int girilenFiyat = -50;\n    int fiyat = 0;\n    if (girilenFiyat < 0) {\n      fiyat = 0;\n      Console.WriteLine("Uyari: Fiyat negatif olamaz!");\n    } else {\n      fiyat = girilenFiyat;\n    }\n    Console.WriteLine("Gecerli Fiyat: " + fiyat);\n  }\n}',
        task: '`Urun` sınıfının `Fiyat` özelliği için kapsülleme doğrulaması yaz: `girilenFiyat = -50` negatif ise `fiyat = 0` yapıp `"Uyari: Fiyat negatif olamaz!"` yazdır ve `"Gecerli Fiyat: 0"` çıktısını üret.',
        hint: '`if (girilenFiyat < 0)` kontrolü ile negatif değeri reddedip `fiyat` alanını `0` olarak koru.',
        check: {
          contains: ['if', '< 0', 'Console.WriteLine'],
          outContains: ['negatif olamaz', '0']
        },
        eval: [
          {
            q: 'C# dilinde yalnızca `get` bloğu tanımlanmış bir özellik (property) ne tür bir özelliktir?',
            opts: [
              'Sadece okunabilir (Read-Only)',
              'Sadece yazılabilir (Write-Only)',
              'Hem okunabilir hem silinebilir',
              'Derleme hatası verir'
            ],
            ans: 0,
            exp: 'Yalnızca `get` bloğu olan özelliklerin değeri dışarıdan okunabilir ancak değiştirilemez.'
          },
          {
            q: 'Bir sınıfın alanlarını `private` yapıp `get/set` bloklu özellikler üzerinden kontrollü erişim sunmak hangi NTP ilkesidir?',
            opts: [
              'Çoklu Kalıtım',
              'Döngü Kırma',
              'Kapsülleme (Encapsulation)',
              'Dizileştirme'
            ],
            ans: 2,
            exp: 'Kapsülleme, sınıf verilerini gizleyerek dış erişimi doğrulamalı özellik ve metotlar üzerinden yönetir.'
          }
        ]
      },
      {
        unit: 'SINIFLAR (CLASSES)',
        kazanim: 'Tanımlama adımlarına dikkat ederek metotları tanımlar.',
        topics: [
          '3.7. METOTLAR (METHODS)',
          '3.7.1. Varsayılan Değerli Parametreler (Optional Parameters)',
          '3.7.2. İsimlendirilmiş Parametreler (Named Parameters)',
          '3.7.3. Parametre Dizileri',
          '3.7.4. Metodu Sonlandırma',
          '3.7.5. Metot Aşırı Yüklemeleri (Method Overloads)'
        ],
        mode: 'csharp',
        theory: 'Metotlar, sınıflara ait belirli bir görevi yerine getiren yeniden kullanılabilir kod bloklarıdır. Bir metot tanımlanırken erişim belirleyici, geri dönüş türü (`void` veya `int`, `double`, `string` vb.), metot adı ve parametre listesi belirtilir. Değer döndüren metotlar **`return`** deyimiyle sonucu çağrıldığı yere iletir ve metodu sonlandırır. C# ayrıca varsayılan değerli parametreler (`int kdv = 20`), isimlendirilmiş parametreler (`fiyat: 100`) ve değişken sayıda argüman alan **`params`** parametre dizilerini destekler.',
        points: [
          '**`void` vs Değer Döndüren:** `void` metot sadece işlem yapar (ekrana yazma gibi); `double` dönen metot `return` ile değer iletir.',
          '**Varsayılan Parametre:** `double KdvEkle(double tutar, double oran = 20)` çağrısında ikinci parametre verilmezse `20` alınır.',
          '**İsimlendirilmiş Parametre:** Parametre sırasından bağımsız olarak `Hesapla(yukseklik: 10, taban: 6)` şeklinde çağrı yapılabilir.',
          '**`params` Anahtar Sözcüğü:** Metoda belirsiz sayıda parametre göndermeyi sağlar (`params int[] sayilar`).'
        ],
        tip: 'Geri dönüş türü `void` olmayan bir metodun tüm olası dallarında mutlaka `return` ifadesi bulunmalıdır; aksi hâlde derleyici hata verir.',
        example: 'using System;\nclass Hesaplayici {\n  static void Main() {\n    // double KdvliFiyat(double tutar, double oran = 20) metodu ornegi\n    double tutar = 250;\n    double kdvOrani = 20;\n    double toplam = tutar + (tutar * kdvOrani / 100);\n    Console.WriteLine("Tutar: " + tutar + " TL");\n    Console.WriteLine("KDV Dahil (%20): " + toplam + " TL");\n  }\n}',
        exampleOut: 'Tutar: 250 TL\nKDV Dahil (%20): 300 TL',
        starter: 'using System;\nclass Geometri {\n  static void Main() {\n    // Dikdortgen alan ve cevre hesaplama metodu mantigi\n    int kisaKenar = 8;\n    int uzunKenar = 12;\n    int alan = 0;\n    Console.WriteLine("Alan: " + alan);\n  }\n}',
        solution: 'using System;\nclass Geometri {\n  static void Main() {\n    int kisaKenar = 8;\n    int uzunKenar = 12;\n    int alan = kisaKenar * uzunKenar;\n    int cevre = 2 * (kisaKenar + uzunKenar);\n    Console.WriteLine("Alan: " + alan);\n    Console.WriteLine("Cevre: " + cevre);\n  }\n}',
        task: '`Geometri` sınıfında `kisaKenar = 8` ve `uzunKenar = 12` parametreleriyle dikdörtgenin alanını (`96`) ve çevresini (`40`) hesaplayıp ekrana yazdır.',
        hint: 'Alan için `kisaKenar * uzunKenar`, çevre için `2 * (kisaKenar + uzunKenar)` formüllerini kullan.',
        check: {
          contains: ['kisaKenar', 'uzunKenar', '*'],
          outContains: ['96', '40']
        },
        eval: [
          {
            q: 'Çağrıldığı yere herhangi bir değer döndürmeyen metotların geri dönüş türü olarak hangi anahtar sözcük yazılır?',
            opts: ['int', 'string', 'void', 'return'],
            ans: 2,
            exp: '`void` geri dönüş türü, metodun yalnızca görevini yapıp değer döndürmeyeceğini belirtir.'
          },
          {
            q: 'Bir metoda istediğimiz sayıda aynı türden parametre göndermek için parametre tanımında hangi anahtar sözcük kullanılır?',
            opts: ['void', 'params', 'const', 'static'],
            ans: 1,
            exp: '`params` anahtar sözcüğü, metoda değişken sayıda argümanın dizi gibi aktarılmasını sağlar.'
          },
          {
            q: '`double KdvHesapla(double tutar, double oran = 20)` biçiminde tanımlanan metot `KdvHesapla(500)` şeklinde çağrıldığında `oran` parametresi hangi değeri alır?',
            opts: ['0', '20', '500', 'Derleme hatası verir'],
            ans: 1,
            exp: 'Varsayılan değerli (optional) parametre çağrı sırasında gönderilmediğinde tanımında belirtilen varsayılan değeri (`20`) alır.'
          }
        ]
      },
      {
        unit: 'SINIFLAR (CLASSES)',
        kazanim: 'Farklı metot imzaları tanımlayarak metotları aşırı yükler.',
        topics: [
          '3.8. YAPICI VE YIKICI METOTLAR',
          '3.8.1. Yapıcı Metotlar (Constructors)',
          '3.8.2. Yıkıcı Metotlar (Destructors)',
          '3.9. DEĞER VE REFERANS TIPLER',
          '3.9.1. Metotlarda ref ve out Kullanımı'
        ],
        mode: 'csharp',
        theory: '**Metot aşırı yükleme (Method Overloading)**, aynı sınıf içinde aynı ada sahip ancak **parametre sayısı** veya **parametre veri türleri** farklı olan birden fazla metot tanımlamaktır. Derleyici çağrı anında verilen argümanlara bakarak hangi imzanın çalışacağını otomatik seçer. Aynı mekanizma sınıfların **yapıcı metotlarında (Constructors)** da kullanılır; örneğin bir nesne hem parametresiz varsayılan kurucuyla hem de ilk değer alan parametreli kurucuyla oluşturulabilir. **Yıkıcı metot (`~SinifAdi`)** ise nesne bellekten temizlenirken Garbage Collector tarafından çalıştırılır.',
        points: [
          '**Metot İmzası:** Metot adı + parametre sayısı + parametre veri türlerinden oluşur (yalnızca geri dönüş türünü değiştirmek overloading sayılmaz).',
          '**Kurucu (Constructor):** Sınıf adıyla aynı isimdedir, geri dönüş türü yoktur ve `new` anında otomatik çalışır.',
          '**Yıkıcı (Destructor):** `~Ogrenci()` biçiminde yazılır, parametre ve erişim belirleyici almaz.',
          '**`ref` ve `out`:** Değer tipli değişkenleri metoda referansla aktararak orijinal değişkeni güncellemeyi sağlar (`out` metot içinde mutlaka değer almalıdır).'
        ],
        tip: '`int Topla(int a, int b)` ile `double Topla(int a, int b)` aynı imzaya sahip olduğundan derleme hatası verir; overloading için parametre listesi farklı olmalıdır.',
        example: 'using System;\nclass Matematik {\n  static void Main() {\n    // Overloading 1: Topla(int a, int b)\n    int ikili = 15 + 25;\n    // Overloading 2: Topla(int a, int b, int c)\n    int uclu = 15 + 25 + 10;\n    // Overloading 3: Topla(double x, double y)\n    double ondalik = 4.5 + 3.2;\n    Console.WriteLine("Topla(2 param): " + ikili);\n    Console.WriteLine("Topla(3 param): " + uclu);\n    Console.WriteLine("Topla(double): " + ondalik);\n  }\n}',
        exampleOut: 'Topla(2 param): 40\nTopla(3 param): 50\nTopla(double): 7.7',
        starter: 'using System;\nclass AlanHesapla {\n  static void Main() {\n    // Overloading: Kare alani (tek parametre) ve Dikdortgen alani (iki parametre)\n    int kenar = 6;\n    int kareAlan = 0;\n    Console.WriteLine("Kare Alan: " + kareAlan);\n  }\n}',
        solution: 'using System;\nclass AlanHesapla {\n  static void Main() {\n    int kenar = 6;\n    int kareAlan = kenar * kenar;\n    int en = 6;\n    int boy = 10;\n    int dikdortgenAlan = en * boy;\n    Console.WriteLine("Kare Alan (1 param): " + kareAlan);\n    Console.WriteLine("Dikdortgen Alan (2 param): " + dikdortgenAlan);\n  }\n}',
        task: 'Aşırı yüklenmiş iki `Alan` imzasını modelle: tek kenarlı kare alanı (`6 * 6 = 36`) ve iki kenarlı dikdörtgen alanını (`6 * 10 = 60`) hesaplayıp ekrana yazdır.',
        hint: 'Birinci hesaplama için `kenar * kenar`, ikinci hesaplama için `en * boy` kullanıp ikisini de `Console.WriteLine` ile göster.',
        check: {
          contains: ['*', 'Console.WriteLine'],
          outContains: ['36', '60']
        },
        eval: [
          {
            q: 'Metot aşırı yükleme (Overloading) yapılabilmesi için aynı isimli iki metodun hangi özelliği mutlaka farklı olmalıdır?',
            opts: [
              'Yalnızca geri dönüş türü',
              'Parametre sayısı veya parametre veri türleri',
              'Yalnızca metot içindeki değişken adları',
              'Yalnızca yorum satırları'
            ],
            ans: 1,
            exp: 'Metot imzasını parametre sayısı ve türleri belirler; yalnızca dönüş türünü değiştirmek overloading için yeterli değildir.'
          },
          {
            q: 'C# dilinde `ref` ve `out` parametre anahtar sözcükleri arasındaki temel fark nedir?',
            opts: [
              '`ref` ile gönderilen değişkene önceden ilk değer atanmalıdır; `out` parametresine metot içinde değer atanması zorunludur.',
              '`ref` yalnızca stringlerde, `out` yalnızca dizilerde çalışır.',
              '`out` sadece `void` olmayan metotlarda kullanılır.',
              'Aralarında hiçbir fark yoktur.'
            ],
            ans: 0,
            exp: '`ref` önceden başlatılmış bir değişkeni referansla taşır; `out` ise metottan dışarıya değer üretmek için kullanılır ve metot bitmeden mutlaka değer almalıdır.'
          }
        ]
      },
      {
        unit: 'SINIFLAR (CLASSES)',
        kazanim: 'Sınıfların erişim türünü belirler.',
        topics: [
          '3.8. YAPICI VE YIKICI METOTLAR',
          '3.8.1. Yapıcı Metotlar (Constructors)',
          '3.8.2. Yıkıcı Metotlar (Destructors)',
          '3.9. DEĞER VE REFERANS TIPLER',
          '3.9.1. Metotlarda ref ve out Kullanımı'
        ],
        mode: 'csharp',
        theory: 'Erişim belirleyiciler (**Access Modifiers**), bir sınıfın ve üyelerinin kodun hangi bölgelerinden görülebileceğini belirleyerek yazılım güvenliğini sağlar. **`public`** üyelere her yerden, **`private`** üyelere yalnızca tanımlandığı sınıf içinden, **`protected`** üyelere sınıf ve alt sınıflardan, **`internal`** üyelere ise yalnızca aynı proje (assembly) içinden erişilebilir. Ayrıca bellek yönetiminde `int`, `double`, `bool`, `struct` gibi **değer tipleri** Stack alanında, `class`, `string` ve diziler gibi **referans tipleri** ise Heap alanında tutulur.',
        points: [
          '**Varsayılan Erişimler:** Üst düzey bir sınıf belirtilmezse `internal`, sınıf içindeki alan ve metotlar belirtilmezse `private` olur.',
          '**`public` vs `private`:** Dış arayüz metotları `public`, dahili veri alanları `private` yapılarak güvenlik sağlanır.',
          '**Değer Tipi (Stack):** Kopyalandığında değerin bağımsız bir yedeği oluşur; kopyayı değiştirmek orijinali etkilemez.',
          '**Referans Tipi (Heap):** İki değişken aynı bellek adresini işaret eder; biri üzerinden yapılan değişiklik diğerine de yansır.'
        ],
        tip: 'Sınıf üyelerine gereğinden geniş erişim (`public`) vermek yerine "en az ayrıcalık" ilkesiyle sadece dışarı açılması gerekenleri `public` yap.',
        example: 'using System;\nclass BellekOrnegi {\n  static void Main() {\n    // Deger tipi (Stack) kopyalama davranisi\n    int a = 10;\n    int b = a;\n    b = 99;\n    Console.WriteLine("Deger Tipi -> a: " + a + ", b: " + b);\n    // Varsayilan erisim duzeyleri\n    string sinifVarsayilan = "internal";\n    string uyeVarsayilan = "private";\n    Console.WriteLine("Sinif: " + sinifVarsayilan + " | Uye: " + uyeVarsayilan);\n  }\n}',
        exampleOut: 'Deger Tipi -> a: 10, b: 99\nSinif: internal | Uye: private',
        starter: 'using System;\nclass ErisimTest {\n  static void Main() {\n    // Erisim belirleyici aciklamalarini degiskenlerle yazdir\n    string genel = "public";\n    Console.WriteLine(genel);\n  }\n}',
        solution: 'using System;\nclass ErisimTest {\n  static void Main() {\n    string genel = "public";\n    string gizli = "private";\n    string kalitim = "protected";\n    string projeIci = "internal";\n    Console.WriteLine("Her yerden: " + genel);\n    Console.WriteLine("Sadece sinif ici: " + gizli);\n    Console.WriteLine("Alt siniflar: " + kalitim + " | Proje ici: " + projeIci);\n  }\n}',
        task: 'C#’taki dört temel erişim belirleyiciyi (`public`, `private`, `protected`, `internal`) değişkenlere atayıp kapsamlarıyla birlikte ekrana yazdır.',
        hint: 'Her erişim belirleyiciyi ayrı bir `string` değişkende tutup `Console.WriteLine` ile yazdır.',
        check: {
          contains: ['public', 'private', 'protected', 'internal'],
          outContains: ['public', 'private', 'protected', 'internal']
        },
        eval: [
          {
            q: 'C# dilinde bir sınıf içinde erişim belirleyici yazılmadan tanımlanan alanın (field) varsayılan erişim düzeyi nedir?',
            opts: ['public', 'private', 'protected', 'internal'],
            ans: 1,
            exp: 'Sınıf içindeki tüm üyeler (alan, özellik, metot) açıkça belirtilmediğinde varsayılan olarak `private` olur.'
          },
          {
            q: 'Aşağıdakilerden hangisi yalnızca kendi sınıfından ve ondan türetilen alt sınıflardan erişime izin verir?',
            opts: ['private', 'public', 'protected', 'static'],
            ans: 2,
            exp: '`protected` erişim belirleyicisi kalıtım alan türetilmiş sınıfların taban sınıf üyesine erişmesini sağlar.'
          },
          {
            q: 'Değer tipi olan `int x = 15; int y = x; y = 40;` kodunun ardından `x` ve `y` değişkenlerinin son değerleri ne olur?',
            opts: [
              'x = 40, y = 40',
              'x = 15, y = 40',
              'x = 15, y = 15',
              'x = 0, y = 40'
            ],
            ans: 1,
            exp: '`int` bir değer tipidir ve Stack bellekte kopyalanır; `y` üzerinde yapılan değişiklik `x` değişkenini etkilemez.'
          }
        ]
      },
      {
        unit: 'SINIFLAR (CLASSES)',
        kazanim: 'Kapsülleme (Encapsulation), Kalıtım (Inheritance) ve Çok biçimlilik (Polymorphism) prensiplerini kullanır.',
        topics: [
          '3.10. KALITIM (INHERITANCE)',
          '3.10.1. Hiyerarşik Kalıtım',
          '3.10.2. new Operatörüyle Metot Gölgeleme (Shadowing)',
          '3.10.3. Sanal Metotlar (Virtual Methods)',
          '3.11. SOYUT SINIFLAR (ABSTRACT CLASSES)',
          '3.12. ARAYÜZLER (INTERFACES)',
          '3.13. ÇOK BIÇIMLILIK (POLYMORPHISM)',
          '3.14. STATIK SINIFLAR (STATIC CLASSES)',
          '3.15. İSIMSIZ SINIFLAR(STATIC CLASSES)',
          '3.16. MÜHÜRLÜ SINIFLAR (SEALED CLASSES)',
          '3.17. PARÇALI SINIFLAR (PARTIAL CLASSES)',
          '3.18. ENUMS (NUMARALANDIRMALAR)'
        ],
        mode: 'csharp',
        theory: '**Kalıtım (Inheritance)**, bir alt sınıfın (`class Ogretmen : Kisi`) taban sınıfın ortak özellik ve metotlarını devralarak kod tekrarını önlemesidir. **Çok biçimlilik (Polymorphism)**, taban sınıfta `virtual` veya `abstract` olarak tanımlanan bir metodun alt sınıflarda **`override`** edilerek çalışma anında gerçek nesne türüne göre farklı davranmasını sağlar. Buna karşılık alt sınıfta **`new` operatörüyle metot gölgeleme (Shadowing)** yapıldığında taban metodun yerine geçilmez, yalnızca gizlenir ve çağrı çalışma anı nesnesine değil referans türüne göre belirlenir. C#’ta bir sınıf tek bir sınıftan kalıtım alabilir ancak birden fazla **arayüz (`interface`)** uygulayabilir. Ayrıca kalıtımı yasaklayan `sealed`, nesne üretmeden kullanılan `static`, geçici salt okunur veri grupları için **isimsiz (anonim) türler** (`var ogr = new { Ad = "Ece", Not = 95 };`), çok dosyalı `partial` sınıflar ve `enum` yapıları sık kullanılır.',
        points: [
          '**Kalıtım (`:`):** `class Kedi : Hayvan` yapısında `Hayvan` taban (base), `Kedi` türetilmiş (derived) sınıftır.',
          '**`override` vs `new` (Metot Gölgeleme / Shadowing):** `override` çok biçimlilikle çalışma anında alt sınıf metodunu çağırır; `new` ise taban sınıf metodunu yalnızca gizler ve taban sınıf referansı üzerinden çağrıldığında taban metot çalışır.',
          '**`abstract` vs `interface`:** Soyut sınıflar gövdeli metot içerebilir; arayüzler sözleşme görevi görür ve çoklu uygulanabilir.',
          '**İsimsiz (Anonim) Türler:** `var kayit = new { Ad = "Deniz", Puan = 92 };` şeklinde ayrı bir sınıf yazmadan salt okunur geçici nesne oluşturur (özellikle LINQ sorgularında yaygındır).',
          '**`sealed`, `static`, `partial`, `enum`:** `sealed` kalıtımı kapatır, `static` doğrudan sınıf adıyla çağrılır (`Math.Sqrt`), `partial` sınıfı dosyalara böler, `enum` anlamlı sabitler tanımlar.'
        ],
        tip: 'Sınavlarda sık çıkan ayrım: C# sınıflarda çoklu kalıtımı desteklemez ama bir sınıfın birden çok `interface` uygulamasına izin verir.',
        example: 'using System;\nclass PolymorphismDemo {\n  static void Main() {\n    // Taban sinif: Hayvan -> Alt siniflar: Kedi, Kopek (override SesCikar)\n    var hayvan1 = {"tur": "Kedi", "ses": "Miyav"};\n    var hayvan2 = {"tur": "Kopek", "ses": "Hav hav"};\n    Console.WriteLine(hayvan1.tur + " -> " + hayvan1.ses);\n    Console.WriteLine(hayvan2.tur + " -> " + hayvan2.ses);\n  }\n}',
        exampleOut: 'Kedi -> Miyav\nKopek -> Hav hav',
        starter: 'using System;\nclass AracDemo {\n  static void Main() {\n    // Taban sinif: Arac -> Alt siniflar: Otomobil ve Bisiklet\n    var arac1 = {"tur": "Otomobil", "yakit": "Elektrik", "hiz": 160};\n    Console.WriteLine(arac1.tur);\n  }\n}',
        solution: 'using System;\nclass AracDemo {\n  static void Main() {\n    var arac1 = {"tur": "Otomobil", "yakit": "Elektrik", "hiz": 160};\n    var arac2 = {"tur": "Bisiklet", "yakit": "Pedal", "hiz": 28};\n    Console.WriteLine(arac1.tur + " (" + arac1.yakit + ") - Hiz: " + arac1.hiz);\n    Console.WriteLine(arac2.tur + " (" + arac2.yakit + ") - Hiz: " + arac2.hiz);\n  }\n}',
        task: 'Taban `Arac` sınıfından türeyen `Otomobil` (`"Elektrik"`, `160`) ve `Bisiklet` (`"Pedal"`, `28`) nesnelerini oluşturup çok biçimli bilgilerini ekrana yazdır.',
        hint: '`arac1` ve `arac2` nesnelerinin `tur`, `yakit` ve `hiz` alanlarını `Console.WriteLine` ile birleştirerek yazdır.',
        check: {
          contains: ['arac1', 'arac2', 'Console.WriteLine'],
          outContains: ['Otomobil', 'Bisiklet', '160', '28']
        },
        eval: [
          {
            q: 'Taban sınıfta `virtual` olarak işaretlenen bir metodu alt sınıfta ezerek (yeniden tanımlayarak) çok biçimlilik sağlamak için hangi anahtar sözcük kullanılır?',
            opts: ['sealed', 'const', 'override', 'namespace'],
            ans: 2,
            exp: 'Alt sınıflar taban sınıftaki `virtual` veya `abstract` metotları `override` anahtar sözcüğüyle yeniden uygular.'
          },
          {
            q: 'Başka sınıfların kendisinden kalıtım almasını engellemek için bir sınıf hangi anahtar sözcükle tanımlanır?',
            opts: ['abstract', 'sealed', 'virtual', 'partial'],
            ans: 1,
            exp: '`sealed` (mühürlü) sınıflardan yeni alt sınıflar türetilemez.'
          },
          {
            q: 'Alt sınıfta taban sınıfla aynı isimde bir metot tanımlanırken `override` yerine `new` operatörüyle metot gölgeleme (Shadowing) yapılırsa, taban sınıf referansı üzerinden çağrı yapıldığında hangi metot çalışır?',
            opts: [
              'Taban sınıftaki metot çalışır; çünkü `new` çok biçimli ezme değil yalnızca gizleme yapar.',
              'Her zaman alt sınıftaki metot çalışır.',
              'Her iki metot aynı anda çalışır.',
              'Program çalışma zamanı hatası verir.'
            ],
            ans: 0,
            exp: '`override` gerçek çok biçimlilik (dinamik bağlama) sağlar; `new` (shadowing) ise metodu yalnızca gizlediği için taban sınıf referansı üzerinden taban metot çağrılır.'
          }
        ]
      },
      {
        unit: 'DİZİLER (ARRAYS) VE KOLEKSİYONLAR (COLLECTIONS)',
        kazanim: 'Dizi tanımlama kurallarına dikkat ederek dizileri kullanır.',
        topics: [
          '4.1. DIZILER',
          '4.1.1. Bir Boyutlu Diziler',
          '4.1.2. Bir Boyutlu Dizilerin Oluşturulması',
          '4.1.3. Bir Boyutlu Dizilere Değer Aktarma',
          '4.1.4. Bir Boyutlu Dizi Elemanlarına Erişim',
          '4.1.5. Dizilerde Foreach Döngüsü Kullanımı',
          '4.1.6. Bir Boyutlu Dizilerde Kullanılan Özellikler ve Metotlar',
          '4.1.7. Çok Boyutlu Diziler',
          '4.1.8. İki Boyutlu Dizi Tanımlama',
          '4.1.9. İki Boyutlu Diziye Değer Aktarma',
          '4.1.10. İki Boyutlu Dizi Elemanlarına Erişim'
        ],
        mode: 'csharp',
        theory: '**Diziler (Arrays)**, aynı veri türündeki birden fazla veriyi bellekte ardışık olarak ve tek bir isim altında saklayan sabit boyutlu yapılardır. C#’ta dizi indeksleri her zaman **`0`**’dan başlar; yani 5 elemanlı bir dizinin son elemanı `dizi[4]` indeksindedir. Tek boyutlu diziler `int[] notlar = { 80, 90, 75 };`, iki boyutlu matrisler ise `int[,] matris = new int[2, 3];` şeklinde tanımlanır. Dizi elemanlarını gezmek için `for` veya salt okunur `foreach` döngüleri; sıralama ve ters çevirme için `Array.Sort()`, `Array.Reverse()` ve boyut için `.Length` kullanılır.',
        points: [
          '**Sıfır Tabanlı İndeks:** `n` elemanlı bir dizinin geçerli indeks aralığı `0` ile `n - 1` arasındadır; aşılırsa `IndexOutOfRangeException` oluşur.',
          '**Sabit Boyut:** Dizi oluşturulduktan sonra eleman sayısı doğrudan değiştirilemez.',
          '**`Length` ve `Array` Metotları:** `notlar.Length` toplam eleman sayısını, `Array.Sort(notlar)` küçükten büyüğe sıralamayı sağlar.',
          '**Çok Boyutlu Diziler:** Satır ve sütun yapısındaki tablolar `matris[satir, sutun]` ile yönetilir.'
        ],
        tip: 'Dizide son elemana erişirken `dizi[dizi.Length]` değil `dizi[dizi.Length - 1]` yazmalısın; aksi hâlde indeks taşma hatası alırsın.',
        example: 'using System;\nclass DiziOrnegi {\n  static void Main() {\n    // int[] notlar = { 80, 90, 70, 100 };\n    var notlar = [80, 90, 70, 100];\n    int toplam = 0;\n    for (int i = 0; i < 4; i++) {\n      toplam = toplam + notlar[i];\n      Console.WriteLine("Not " + (i + 1) + ": " + notlar[i]);\n    }\n    Console.WriteLine("Ortalama: " + (toplam / 4));\n  }\n}',
        exampleOut: 'Not 1: 80\nNot 2: 90\nNot 3: 70\nNot 4: 100\nOrtalama: 85',
        starter: 'using System;\nclass DiziToplam {\n  static void Main() {\n    var fiyatlar = [120, 80, 150, 50];\n    int toplam = 0;\n    // for dongusu ile dizideki 4 fiyatin toplamini bul\n    Console.WriteLine("Toplam: " + toplam);\n  }\n}',
        solution: 'using System;\nclass DiziToplam {\n  static void Main() {\n    var fiyatlar = [120, 80, 150, 50];\n    int toplam = 0;\n    for (int i = 0; i < 4; i++) {\n      toplam = toplam + fiyatlar[i];\n    }\n    Console.WriteLine("Ilk Urun: " + fiyatlar[0]);\n    Console.WriteLine("Toplam: " + toplam);\n  }\n}',
        task: '`fiyatlar = [120, 80, 150, 50]` dizisindeki ilk ürünü (`fiyatlar[0]`) ve `for` döngüsüyle tüm elemanların toplamını (`400`) hesaplayıp ekrana yazdır.',
        hint: '`for (int i = 0; i < 4; i++)` içinde `toplam = toplam + fiyatlar[i];` yaz.',
        check: {
          contains: ['for', 'fiyatlar[', 'Console.WriteLine'],
          outContains: ['120', '400']
        },
        eval: [
          {
            q: '`int[] sayilar = { 10, 20, 30, 40 };` dizisinde `sayilar[2]` ifadesinin değeri kaçtır?',
            opts: ['10', '20', '30', '40'],
            ans: 2,
            exp: 'İndeksleme 0’dan başladığı için `sayilar[0]=10`, `sayilar[1]=20`, `sayilar[2]=30` olur.'
          },
          {
            q: 'Bir dizinin boyutundan daha büyük bir indekse erişilmeye çalışıldığında C# hangi çalışma zamanı hatasını üretir?',
            opts: [
              'DivideByZeroException',
              'FileNotFoundException',
              'IndexOutOfRangeException',
              'TimeoutException'
            ],
            ans: 2,
            exp: 'Geçerli indeks sınırlarının dışına çıkıldığında `IndexOutOfRangeException` istisnası fırlatılır.'
          },
          {
            q: 'İki boyutlu `int[,] matris = new int[3, 4];` dizisi toplam kaç tam sayı elemanı saklayabilir ve ilk satırın son elemanına hangi indeksle erişilir?',
            opts: [
              '7 eleman — `matris[1, 4]`',
              '12 eleman — `matris[0, 3]`',
              '12 eleman — `matris[3, 4]`',
              '6 eleman — `matris[0, 2]`'
            ],
            ans: 1,
            exp: '3 satır × 4 sütun = 12 eleman vardır; indeksleme 0’dan başladığı için ilk satırın (0) son sütunu `matris[0, 3]` olur.'
          }
        ]
      },
      {
        unit: 'DİZİLER (ARRAYS) VE KOLEKSİYONLAR (COLLECTIONS)',
        kazanim: 'Koleksiyon sınıflarının farklarına göre kullanır.',
        topics: [
          '4.2. KOLEKSIYONLAR',
          '4.2.1. Boxing (Kutulama)-Unboxing (Kutu Açma)',
          '4.2.2. ArrayList Koleksiyonu',
          '4.2.3. List Koleksiyonu',
          '4.2.4. Queue-Stack Koleksiyonları',
          '4.2.5. Dictionary Koleksiyonu',
          '4.2.6. Hashtable Koleksiyonu',
          '4.2.7. SortedList Koleksiyonu'
        ],
        mode: 'csharp',
        theory: 'Klasik dizilerin sabit boyut kısıtını aşmak için **Koleksiyonlar (Collections)** kullanılır; eleman eklendikçe dinamik olarak büyür ve küçülürler. Eski tip `ArrayList` ve anahtar-değer eşleşmesini hash kodlarıyla sırasız saklayan **`Hashtable`** tüm verileri `object` olarak tuttuğu için **Boxing/Unboxing** maliyetine yol açar; bu nedenle modern C#’ta tip güvenli generic koleksiyonlar olan **`List<T>`** ve **`Dictionary<TKey, TValue>`** tercih edilir. Anahtarlara göre otomatik artan sırada erişim gerektiğinde **`SortedList` / `SortedList<TKey, TValue>`**, ilk giren ilk çıkar (**FIFO**) sırası için **`Queue`**, son giren ilk çıkar (**LIFO**) sırası için **`Stack`** kullanılır.',
        points: [
          '**`List<T>` vs `ArrayList`:** `List<int>` tip güvenlidir ve Boxing/Unboxing yapmadığı için daha hızlıdır.',
          '**`Dictionary<TKey, TValue>`:** Verileri benzersiz anahtar-değer (Key-Value) çiftleri hâlinde çok hızlı aramaya uygun saklar.',
          '**`SortedList` vs `Hashtable`:** `Hashtable` verileri hash koduna göre sırasız ve `object` türünde çok hızlı arar; `SortedList` ise eklenen anahtarları otomatik olarak artan sırada tutar ve hem anahtarla hem indeksle erişime izin verir.',
          '**`Queue` (FIFO) & `Stack` (LIFO):** Yazıcı kuyruğu gibi ilk gelenin ilk işlendiği yerlerde `Queue`, Geri Al (Ctrl+Z) gibi son eklenenin ilk çıktığı yerlerde `Stack` kullanılır.'
        ],
        tip: 'Sınav sorusu klasiği: **Queue = FIFO** (İlk Giren İlk Çıkar), **Stack = LIFO** (Son Giren İlk Çıkar), **Dictionary = Anahtar/Değer** eşleşmesidir.',
        example: 'using System;\nclass KoleksiyonDemo {\n  static void Main() {\n    // Dictionary<string, int> anahtar-deger yapisi ornegi\n    var dersSaatleri = {"NTP": 10, "Robotik": 3, "BTT": 3};\n    Console.WriteLine("NTP Haftalik Saat: " + dersSaatleri.NTP);\n    Console.WriteLine("Robotik Haftalik Saat: " + dersSaatleri.Robotik);\n  }\n}',
        exampleOut: 'NTP Haftalik Saat: 10\nRobotik Haftalik Saat: 3',
        starter: 'using System;\nclass SozlukDemo {\n  static void Main() {\n    // Dictionary mantigi: plaka/sehir veya ogrenci/not eslesmesi\n    var notDefteri = {"Ece": 92, "Mert": 78, "Deniz": 95};\n    Console.WriteLine(notDefteri.Ece);\n  }\n}',
        solution: 'using System;\nclass SozlukDemo {\n  static void Main() {\n    var notDefteri = {"Ece": 92, "Mert": 78, "Deniz": 95};\n    Console.WriteLine("Ece Notu: " + notDefteri.Ece);\n    Console.WriteLine("Deniz Notu: " + notDefteri.Deniz);\n    Console.WriteLine("Toplam: " + (notDefteri.Ece + notDefteri.Deniz));\n  }\n}',
        task: '`notDefteri` sözlüğünden `Ece` (`92`) ve `Deniz` (`95`) notlarını okuyup ikisini de ve toplamlarını (`187`) ekrana yazdır.',
        hint: 'Anahtar değerlerine `notDefteri.Ece` ve `notDefteri.Deniz` şeklinde erişip topla.',
        check: {
          contains: ['notDefteri.Ece', 'notDefteri.Deniz', 'Console.WriteLine'],
          outContains: ['92', '95', '187']
        },
        eval: [
          {
            q: 'Metin düzenleyicilerdeki "Geri Al (Ctrl+Z)" işlemi son yapılan eylemi ilk geri aldığı için hangi koleksiyon yapısına uygundur?',
            opts: ['Queue (FIFO)', 'Stack (LIFO)', 'Hashtable', 'Array'],
            ans: 1,
            exp: '`Stack` (Yığın) son giren ilk çıkar (LIFO) prensibiyle çalıştığı için geri alma geçmişine birebir uyar.'
          },
          {
            q: '`List<int>` koleksiyonunun `ArrayList` koleksiyonuna göre en önemli avantajı nedir?',
            opts: [
              'Tip güvenli olması ve Boxing/Unboxing performans kaybı yaşatmaması',
              'Boyutunun sabit olması',
              'Yalnızca metin tutabilmesi',
              'Döngü ile gezilememesi'
            ],
            ans: 0,
            exp: 'Generic `List<T>` yalnızca belirtilen türde veri kabul eder; `object` dönüşümü (Boxing/Unboxing) gerektirmez.'
          },
          {
            q: 'Anahtar-değer çiftlerini ekleme sırasından bağımsız olarak anahtara göre her zaman küçükten büyüğe otomatik sıralı tutan koleksiyon hangisidir?',
            opts: ['Hashtable', 'Queue', 'SortedList', 'Stack'],
            ans: 2,
            exp: '`SortedList` (ve generic `SortedList<TKey, TValue>`) verileri anahtar değerine göre sürekli sıralı tutar; `Hashtable` ise hash tablosu kullandığından sırasız saklar.'
          }
        ]
      },
      {
        unit: 'FORM UYGULAMALARI',
        kazanim: 'Form oluşturur.',
        topics: [
          '5.1. FORMLAR',
          '5.1.1. Form Sınıfı',
          '5.1.2. Kontrol Sınıfı',
          '5.1.3. Konteyner Kontrolleri',
          '5.2. MENÜLER',
          '5.2.1. MenuStrip Kontrolü',
          '5.2.2. ContextMenuStrip Kontrolü'
        ],
        mode: 'csharp',
        theory: 'Windows Forms (WinForms), masaüstü uygulamaları için görsel pencereler ve kullanıcı arayüzleri geliştirmeyi sağlar. Her pencere **`Form`** sınıfından türetilir; üzerine yerleştirilen `Label`, `Button`, `TextBox`, `CheckBox` gibi tüm görsel öğeler **`Control`** sınıfından miras alır. Kontrolleri düzenli gruplamak için `Panel`, `GroupBox` ve `TabControl` gibi **konteyner kontrolleri** kullanılır. Üst menü çubuğu oluşturmak için **`MenuStrip`**, sağ tık menüsü eklemek için ise **`ContextMenuStrip`** bileşeninden yararlanılır.',
        points: [
          '**`Form` Özellikleri:** `Text` (pencere başlığı), `Size`, `StartPosition` (ekran ortasında açılış) ve `BackColor` temel özelliklerdir.',
          '**Konteyner Kontrolleri:** `GroupBox` çerçeveli ve başlıklı grup oluşturur; içindeki `RadioButton` seçimlerini izole eder.',
          '**`MenuStrip` & `ContextMenuStrip`:** Uygulama komutlarını üst menüye veya fare sağ tıklama bağlam menüsüne bağlar.',
          '**Olay Güdümlü Programlama:** Kodlar kullanıcı bir düğmeye tıkladığında (`button1_Click`) tetiklenerek çalışır.'
        ],
        tip: 'WinForms uygulamasında form kontrollerini isimlendirirken `lblBaslik`, `btnKaydet`, `txtAd` gibi ön ekler kullanmak kod okunabilirliğini ciddi biçimde artırır.',
        example: 'label1.Text = "Ogrenci Kayit Formu Hazir";\nbutton1.Text = "Kaydi Onayla";\n// button1_Click olayi:\n// label1.Text = "Ogrenci basariyla kaydedildi!";',
        exampleOut: 'Ogrenci Kayit Formu Hazir\nKaydi Onayla',
        starter: 'label1.Text = "Bekleniyor...";\nbutton1.Text = "Tikla";\n// button1_Click:\n// label1.Text = "Islem tamam";',
        solution: 'label1.Text = "10. Sinif WinForms Uygulamasi";\nbutton1.Text = "Sistemi Baslat";\n// button1_Click:\n// label1.Text = "Sistem aktif edildi!";',
        task: 'WinForms penceresinde `label1.Text` değerini `"10. Sinif WinForms Uygulamasi"`, `button1.Text` değerini `"Sistemi Baslat"` yap ve `Click` olayı için `label1.Text = "Sistem aktif edildi!";` tanımla. Çalıştırdıktan sonra önizlemedeki düğmeye tıklayıp etiketin değişimini test et!',
        hint: '`label1.Text = "...";` ve `button1.Text = "...";` satırlarını yazıp altına `// button1_Click:` yorumuyla yeni `label1.Text` atamasını ekle.',
        check: {
          contains: ['label1.Text', 'button1.Text', 'Click'],
          outContains: ['10. Sinif WinForms Uygulamasi', 'Sistemi Baslat']
        },
        eval: [
          {
            q: 'WinForms uygulamasında kullanıcının form üzerinde sağ tıkladığında açılan bağlam menüsünü oluşturmak için hangi bileşen kullanılır?',
            opts: [
              'StatusStrip',
              'ProgressBar',
              'ContextMenuStrip',
              'NumericUpDown'
            ],
            ans: 2,
            exp: '`ContextMenuStrip` bir form veya denetime sağ tıklandığında açılan bağlam menüsünü oluşturur; üst menü için `MenuStrip` kullanılır.'
          },
          {
            q: 'Bir formdaki `RadioButton` seçeneklerini birbirinden bağımsız iki ayrı grup hâline getirmek için hangi konteyner kontrolü kullanılır?',
            opts: ['GroupBox veya Panel', 'Label', 'Timer', 'PictureBox'],
            ans: 0,
            exp: '`GroupBox` ve `Panel` konteyner kontrolleri içlerindeki `RadioButton` denetimlerini ayrı seçim gruplarına ayırır.'
          }
        ]
      },
      {
        unit: 'FORM UYGULAMALARI',
        kazanim: 'İstenilen özellik ve içerikteki iletişim kutularıyla çalışır.',
        topics: [
          '5.3. İLETIŞIM KUTULARI (DIALOG BOXES)',
          '5.3.1. Mesaj İletişim Kutusu (MessageBox)',
          '5.3.2. Dosya Kaydet İletişim Kutusu (SaveFileDialog)',
          '5.3.3. Dosya Aç İletişim Kutusu (OpenFileDialog)',
          '5.3.4. Yazdırma İletişim Kutusu (PrintDialog)',
          '5.3.5. Yazı Tipi İletişim Kutusu (FontDialog)',
          '5.3.6. Renk İletişim Kutusu (ColorDialog)',
          '5.4. VERI DOĞRULAMA (VALIDATION)',
          '5.4.1. İpucu (ToolTip)',
          '5.4.2. Veri Girişi Doğrulama (Input Validation)',
          '5.4.3. Veri Girişi Maskeleme (MaskedTextBox)',
          '5.5. VERI BAĞLAMA (DATA BINDING)',
          '5.5.1. Basit Veri Bağlama (Simple Data Binding)',
          '5.5.2. Kompleks Veri Bağlama (Complex Data Binding)'
        ],
        mode: 'csharp',
        theory: 'İletişim kutuları (**Dialog Boxes**), kullanıcıya bilgi vermek, onay almak veya dosya/yazdırma/renk/yazı tipi seçtirmek için kullanılan hazır pencerelerdir. **`MessageBox.Show(...)`** uyarı ve `Yes/No` onay diyalogları sunar; **`OpenFileDialog`**, **`SaveFileDialog`**, **`PrintDialog`**, **`ColorDialog`** ve **`FontDialog`** ise `ShowDialog() == DialogResult.OK` kontrolüyle kullanılır. Kullanıcı hatalarını azaltmak için telefon/tarih formatını zorunlu kılan **`MaskedTextBox`**, açıklama balonu gösteren **`ToolTip`**, hata ikonu gösteren **`ErrorProvider`** ve veriyi doğrudan kontrollere bağlayan **Data Binding** teknikleri uygulanır.',
        points: [
          '**`MessageBox.Show`:** Metin, başlık, buton türü (`MessageBoxButtons.YesNo`) ve simge (`MessageBoxIcon.Warning`) parametreleri alır.',
          '**Dosya ve Stil Diyalogları:** `OpenFileDialog.FileName` seçilen dosya yolunu, `SaveFileDialog` kayıt hedefini, `ColorDialog.Color` rengi, `FontDialog.Font` yazı tipini döndürür.',
          '**`PrintDialog` (Yazdırma İletişim Kutusu):** Kullanıcının yazıcı seçmesini, kopya sayısını ve sayfa aralığını belirlemesini sağlar; `PrintDocument` bileşenine bağlanarak `printDocument1.Print()` ile çıktı alır.',
          '**Doğrulama ve Maskeleme:** `MaskedTextBox` ile `(999) 000-0000` gibi şablonlar zorunlu tutulur; `Validating` olayı hatalı girişi engeller.',
          '**Veri Bağlama:** Tek değer bağlama (TextBox/Label) **Basit**, tablo/liste bağlama (DataGridView/ComboBox) **Kompleks Veri Bağlama**dır.'
        ],
        tip: 'Bir `OpenFileDialog` veya `SaveFileDialog` açarken `Filter = "Metin Dosyaları|*.txt"` filtresi eklemek kullanıcının yanlış dosya seçmesini önler.',
        example: 'label1.Text = "Dosya secimi bekleniyor (OpenFileDialog)";\nbutton1.Text = "Dosya Ac ve Dogrula";\n// button1_Click -> MessageBox.Show("Dosya dogrulandi!"):\n// label1.Text = "DialogResult.OK: rapor.txt yuklendi!";',
        exampleOut: 'Dosya secimi bekleniyor (OpenFileDialog)\nDosya Ac ve Dogrula',
        starter: 'label1.Text = "Veri girisi bekleniyor";\nbutton1.Text = "Kaydet";\n// button1_Click:\n// label1.Text = "Kaydedildi";',
        solution: 'label1.Text = "SaveFileDialog ile Kayit Hazir";\nbutton1.Text = "Onayla ve Kaydet";\n// button1_Click -> MessageBox onaylandi:\n// label1.Text = "MessageBox Onaylandi: veri.txt kaydedildi!";',
        task: 'Kayıt iletişim kutusu simülasyonunda `label1.Text` değerini `"SaveFileDialog ile Kayit Hazir"`, `button1.Text` değerini `"Onayla ve Kaydet"` yap ve `Click` olayında `label1.Text` alanını `"MessageBox Onaylandi: veri.txt kaydedildi!"` olarak güncelle.',
        hint: 'WinForms önizlemesinde düğmeye tıklandığında `Click` yorum satırından sonraki `label1.Text` değeri etikete yazılır.',
        check: {
          contains: ['label1.Text', 'button1.Text', 'Click', 'MessageBox'],
          outContains: ['SaveFileDialog', 'Onayla ve Kaydet']
        },
        eval: [
          {
            q: 'Kullanıcıya "Kaydı silmek istiyor musunuz?" sorusunu Evet/Hayır butonlarıyla sormak için hangi bileşen kullanılır?',
            opts: [
              'MessageBox.Show(..., MessageBoxButtons.YesNo)',
              'ColorDialog',
              'FontDialog',
              'MaskedTextBox'
            ],
            ans: 0,
            exp: '`MessageBox.Show` metoduna `MessageBoxButtons.YesNo` verilerek `DialogResult.Yes` / `DialogResult.No` onayı alınır.'
          },
          {
            q: 'Kullanıcının yalnızca belirli bir şablonda (örneğin TC kimlik numarası veya telefon numarası) veri girmesini sağlamak için hangi kontrol kullanılır?',
            opts: [
              'PrintDialog',
              'MaskedTextBox',
              'MenuStrip',
              'FontDialog'
            ],
            ans: 1,
            exp: '`MaskedTextBox` tanımlanan maske formatı dışındaki karakterlerin girilmesini engelleyerek veri doğrulaması sağlar.'
          },
          {
            q: 'WinForms uygulamasında kullanıcının yazıcı, kopya sayısı ve sayfa aralığı seçip belgeyi kâğıda aktarmasını sağlayan iletişim kutusu bileşeni hangisidir?',
            opts: ['SaveFileDialog', 'PrintDialog', 'ColorDialog', 'ToolTip'],
            ans: 1,
            exp: '`PrintDialog`, `PrintDocument` nesnesiyle ilişkilendirilerek `ShowDialog() == DialogResult.OK` onayı sonrası yazdırma işlemini başlatır.'
          }
        ]
      },
      {
        unit: 'VERİ TABANI İŞLEMLERİ',
        kazanim: 'Açık kaynak veri tabanı yazılımını kurar.',
        topics: [
          '6.1. VERI TABANI YAZILIMININ KURULUMU',
          '6.1.1. Veri Tabanı Yönetim Sistemi (Database Management System)',
          '6.1.2. SQL (Structured Query Language)',
          '6.1.3. Büyük Veri (Big Data) ve Veri Madenciliği',
          '6.1.4. MySQL Veri Tabanı',
          '6.2. MYSQL SERVER ARAYÜZ (WORKBENCH) EKRANI'
        ],
        mode: 'sql',
        theory: '**Veri Tabanı Yönetim Sistemi (VTYS / DBMS)**, verileri düzenli, güvenli, tutarlı ve çok kullanıcılı biçimde depolayıp yöneten yazılımdır. Açık kaynaklı ve dünyada en yaygın ilişkisel VTYS’lerden biri olan **MySQL**, yüksek performansı ve ücretsiz topluluk sürümüyle eğitimden kurumsal projelere kadar geniş kullanım alanına sahiptir. MySQL sunucusunu görsel olarak yönetmek, şema tasarlamak ve **SQL (Structured Query Language)** sorguları çalıştırmak için **MySQL Workbench** arayüzü kullanılır. Günümüzde veritabanlarında biriken devasa veri kümeleri **Büyük Veri (Big Data)** ve **Veri Madenciliği** yöntemleriyle anlamlı bilgiye dönüştürülür.',
        points: [
          '**MySQL Server & Workbench:** Server verileri saklayan arka plan servisi (varsayılan port `3306`), Workbench ise görsel yönetim aracıdır.',
          '**SQL Dili:** Veritabanı oluşturma (DDL), veri ekleme/sorgulama (DML) ve yetkilendirme (DCL) için standart dildir.',
          '**Büyük Veri (Big Data):** Hacim (Volume), Hız (Velocity) ve Çeşitlilik (Variety) özellikleriyle klasik araçları aşan veri yığınlarıdır.',
          '**Veri Madenciliği:** Büyük veri içerisinden gizli örüntü, korelasyon ve karar destek bilgisi çıkarma sürecidir.'
        ],
        tip: 'MySQL kurulumunda belirlediğin `root` yönetici parolasını güvenli biçimde not al; C# bağlantı cümlesinde (Connection String) bu bilgi gerekecektir.',
        example: 'SELECT * FROM ogrenciler',
        exampleOut: 'id | ad | sinif | notu | kulup\n1 | Ece | 10-A | 88 | Robotik\n2 | Mert | 10-B | 64 | Yazılım\n3 | Deniz | 11-A | 95 | Yazılım\n4 | Ada | 11-B | 91 | Tasarım\n5 | Kerem | 9-A | 76 | Robotik',
        starter: 'SELECT ad FROM ogrenciler',
        solution: 'SELECT * FROM urunler',
        task: 'SQL motorunda kurulu örnek veritabanındaki `urunler` tablosunun tüm sütunlarını ve kayıtlarını `SELECT * FROM urunler` sorgusuyla listele.',
        hint: 'Tüm sütunları getirmek için `*` joker karakterini kullan: `SELECT * FROM urunler`.',
        check: {
          contains: ['select', '*', 'from', 'urunler'],
          outContains: ['Arduino UNO', 'ESP32 Kartı']
        },
        eval: [
          {
            q: 'MySQL sunucusuna bağlanıp veritabanı şemalarını görsel olarak tasarlamak ve SQL sorguları çalıştırmak için kullanılan resmi arayüz aracı hangisidir?',
            opts: [
              'Visual Studio Toolbox',
              'Aygıt Yöneticisi',
              'MySQL Workbench',
              'Paint'
            ],
            ans: 2,
            exp: 'MySQL Workbench; sunucu yönetimi, ER diyagramı modelleme ve SQL sorgu editörünü tek arayüzde sunar.'
          },
          {
            q: 'SQL (Structured Query Language) kısaltmasının temel işlevi nedir?',
            opts: [
              'İlişkisel veritabanlarında veri tanımlama, sorgulama ve yönetme dili olması',
              'Görüntü dosyalarını sıkıştırma formatı olması',
              'Anakart donanım sürücüsü olması',
              'Yalnızca web sayfalarını renklendirmesi'
            ],
            ans: 0,
            exp: 'SQL, ilişkisel veritabanı yönetim sistemlerinde tablo oluşturma ve veri işleme için kullanılan standart sorgu dilidir.'
          }
        ]
      },
      {
        unit: 'VERİ TABANI İŞLEMLERİ',
        kazanim: 'Veri tabanı oluşturur.',
        topics: [
          '6.3. VERI TÜRLERI',
          '6.4. VERI TABANI TASARIMI',
          '6.4.1. Veri Tabanı Oluşturma',
          '6.4.2. Veri Tabanında Anahtarlar (Keyler)',
          '6.4.3. Tablo Oluşturma',
          '6.5. TABLOLARI İLIŞKILENDIRME',
          '6.5.1. İlişkisel Veri Tabanları',
          '6.5.2. Tablolar Arası Bağlantı Yapılması'
        ],
        mode: 'sql',
        theory: 'Veri tabanı oluşturma sürecinde önce proje gereksinimlerine göre varlıklar belirlenir ve her sütun için uygun **veri türü** (`INT`, `VARCHAR`, `DECIMAL`, `DATE`, `BOOLEAN`) seçilir. İlişkisel veritabanlarında her satırı benzersiz biçimde tanımlayan sütuna **Birincil Anahtar (`PRIMARY KEY`)**, başka bir tablonun birincil anahtarına başvurarak tablolar arasında bağ kuran sütuna ise **Yabancı Anahtar (`FOREIGN KEY`)** denir. Doğru anahtar tasarımı veri tekrarını önler ve **referans bütünlüğünü** korur.',
        points: [
          '**`CREATE DATABASE`:** Yeni bir veritabanı şeması oluşturur (`CREATE DATABASE okul_vt;`).',
          '**`PRIMARY KEY`:** Boş (`NULL`) olamaz ve tablo içinde aynı değer tekrar edemez; genellikle `AUTO_INCREMENT` ile kullanılır.',
          '**`FOREIGN KEY`:** Tablolar arası `1-N` (bire-çok) veya `1-1` ilişkileri kurarak tutarsız kayıt girişini engeller.',
          '**Veri Türü Seçimi:** Sabit uzunluksuz metinlerde `VARCHAR(50)`, tam sayılarda `INT`, parasal tutarlarda `DECIMAL(10,2)` tercih edilir.'
        ],
        tip: 'İsim, telefon veya TC kimlik gibi üzerinde dört işlem yapılmayacak sayısal görünümlü verileri `VARCHAR` olarak tutmak baştaki sıfırların kaybolmasını önler.',
        example: 'CREATE TABLE dersler (id INT PRIMARY KEY, ders_adi VARCHAR(60), haftalik_saat INT)',
        exampleOut: '✓ DML/DDL sorgusu sözdizimi doğrulandı:\nCREATE TABLE dersler (id INT PRIMARY KEY, ders_adi VARCHAR(60), haftalik_saat INT)',
        starter: 'CREATE TABLE siniflar (id INT)',
        solution: 'CREATE TABLE siniflar (id INT PRIMARY KEY, sinif_adi VARCHAR(20), mevcut INT)',
        task: '`siniflar` adında; `id` (`INT PRIMARY KEY`), `sinif_adi` (`VARCHAR(20)`) ve `mevcut` (`INT`) sütunlarından oluşan bir `CREATE TABLE` DDL sorgusu yaz.',
        hint: '`CREATE TABLE siniflar (id INT PRIMARY KEY, ...)` yapısını kullanarak üç sütunu virgülle ayır.',
        check: {
          contains: ['create table', 'siniflar', 'primary key', 'varchar'],
          outContains: ['sözdizimi doğrulandı', 'siniflar']
        },
        eval: [
          {
            q: 'Bir ilişkisel veritabanı tablosunda her kaydı benzersiz olarak tanımlayan ve `NULL` değer alamayan alan hangisidir?',
            opts: [
              'PRIMARY KEY (Birincil Anahtar)',
              'FOREIGN KEY (Yabancı Anahtar)',
              'ORDER BY',
              'VARCHAR'
            ],
            ans: 0,
            exp: '`PRIMARY KEY` tablodaki her satırı tekil olarak ayırır, tekrar edemez ve boş bırakılamaz.'
          },
          {
            q: '`ogrenciler` tablosundaki her öğrencinin hangi sınıfa ait olduğunu `siniflar` tablosuna bağlamak için `ogrenciler` tablosunda hangi anahtar tanımlanır?',
            opts: [
              'AUTO_INCREMENT',
              'FOREIGN KEY (Yabancı Anahtar)',
              'DROP KEY',
              'LIMIT'
            ],
            ans: 1,
            exp: '`FOREIGN KEY`, başka bir tablonun `PRIMARY KEY` sütununa referans vererek tablolar arasında ilişki kurar.'
          }
        ]
      },
      {
        unit: 'VERİ TABANI İŞLEMLERİ',
        kazanim: 'Veri tabanında tabloları kullanır.',
        topics: [
          '6.3. VERI TÜRLERI',
          '6.4. VERI TABANI TASARIMI',
          '6.4.1. Veri Tabanı Oluşturma',
          '6.4.2. Veri Tabanında Anahtarlar (Keyler)',
          '6.4.3. Tablo Oluşturma',
          '6.5. TABLOLARI İLIŞKILENDIRME',
          '6.5.1. İlişkisel Veri Tabanları',
          '6.5.2. Tablolar Arası Bağlantı Yapılması'
        ],
        mode: 'sql',
        theory: 'İlişkisel veritabanlarında veriler satır (**kayıt / tuple**) ve sütunlardan (**alan / attribute**) oluşan tablolar hâlinde saklanır. Bir tablodaki tüm alanlar yerine yalnızca ihtiyaç duyulan sütunları seçmek (`SELECT ad, fiyat FROM urunler`) hem ağ trafiğini azaltır hem okunabilirliği artırır. Kayıtları belirli bir sütuna göre artan (`ASC`) veya azalan (`DESC`) düzende sıralamak için **`ORDER BY`**, dönecek kayıt sayısını sınırlandırmak için **`LIMIT`** yan cümlesi kullanılır.',
        points: [
          '**Sütun Seçimi:** `SELECT *` yerine gereken sütun adlarını yazmak performanslı sorgu alışkanlığıdır.',
          '**Sıralama (`ORDER BY`):** Varsayılan yön `ASC` (küçükten büyüğe / A-Z), ters yön `DESC` (büyükten küçüğe / Z-A) şeklindedir.',
          '**Kayıt Sınırlandırma (`LIMIT`):** Örneğin en pahalı 2 ürünü görmek için `ORDER BY fiyat DESC LIMIT 2` kullanılır.',
          '**İlişkisel Bütünlük:** Tablolar arası bağlantılar sayesinde bir sınıfın adı değiştiğinde ilişkili tüm öğrenciler güncel bilgiyi görür.'
        ],
        tip: 'Gerçek uygulamalarda tablo alanlarını tutarlı İngilizce/ASCII veya standart Türkçe küçük harflerle (`ad`, `fiyat`, `stok`) adlandırmak sorgu yazımını kolaylaştırır.',
        example: 'SELECT ad, kategori, fiyat FROM urunler ORDER BY fiyat ASC',
        exampleOut: 'ad | kategori | fiyat\nDHT11 Sensör | Sensör | 65\nServo Motor | Robotik | 110\nESP32 Kartı | IoT | 280\nArduino UNO | Donanım | 320',
        starter: 'SELECT ad, stok FROM urunler',
        solution: 'SELECT ad, fiyat, stok FROM urunler ORDER BY stok DESC LIMIT 2',
        task: '`urunler` tablosundan `ad`, `fiyat` ve `stok` sütunlarını stoğu en yüksekten en düşüğe sıralayıp (`ORDER BY stok DESC`) yalnızca ilk 2 kaydı (`LIMIT 2`) listele.',
        hint: 'Sorgu sırası: `SELECT sutunlar FROM tablo ORDER BY sutun DESC LIMIT 2`.',
        check: {
          contains: ['select', 'from urunler', 'order by', 'desc', 'limit 2'],
          outContains: ['DHT11 Sensör', 'ESP32 Kartı']
        },
        eval: [
          {
            q: 'Bir SQL sorgusunun sonucunu `notu` sütununa göre büyükten küçüğe sıralamak için hangi ifade eklenir?',
            opts: [
              'ORDER BY notu ASC',
              'GROUP BY notu',
              'ORDER BY notu DESC',
              'LIMIT notu'
            ],
            ans: 2,
            exp: '`DESC` (Descending) büyükten küçüğe / azalan sıralama yapar; `ASC` ise artan sıralamadır.'
          },
          {
            q: 'İlişkisel veritabanı tablosunda her bir yatay satır neyi temsil eder?',
            opts: [
              'Tek bir varlığa ait kaydı (örneğin bir öğrenciyi veya bir ürünü)',
              'Bir veri türünü',
              'Bir veritabanı sunucusunu',
              'Bir SQL anahtar sözcüğünü'
            ],
            ans: 0,
            exp: 'Tablolarda sütunlar alanları (özellikleri), satırlar ise tekil kayıtları temsil eder.'
          }
        ]
      },
      {
        unit: 'VERİ TABANI İŞLEMLERİ',
        kazanim: 'SQL komutlarını kullanır.',
        topics: [
          '6.6. VERI TABANINA BILGI GIRIŞI',
          '6.7. SQL KOMUTLARI KULLANIMI',
          '6.7.1. Select Deyimi',
          '6.7.2. Where Şart İfadesi',
          '6.7.3. Karşılaştırma Operatörleri',
          '6.7.4. Mantıksal Operatörler',
          '6.7.5. Arama Operatörü',
          '6.7.6. Order By Komutu (Sıralama)',
          '6.7.7. Insert Into Komutu (Kayıt Ekleme)',
          '6.7.8. Update Komutu (Kayıt Güncelleme)',
          '6.7.9. Delete Komutu (Kayıt Silme)',
          '6.7.10. Create',
          '6.7.11. Alter',
          '6.7.12. Drop',
          '6.8. MYSQL VERI TABANI ALMA VE YÜKLEME',
          '6.9. SQL VE NTP BAĞLANTISI',
          '6.9.1. Form Tasarımları',
          '6.9.2. Form Özellikleri',
          '6.9.3. TabControl Bileşeni',
          '6.9.4. ImageList Bileşeni',
          '6.10. ADO.NET',
          '6.11. VERI TABANI BAĞLANTISI VE BILEŞENLERIN EKLENMESI',
          '6.11.1. MySQL Bağlantı Kontrolü',
          '6.11.2. MySQL Connection String',
          '6.11.3. Projeye Giriş',
          '6.11.4. DataGridView Bileşeni',
          '6.11.5. Projenin Kodlamasına Giriş',
          '6.11.6. Dersler Sekmesi',
          '6.11.7. Notlar Sekmesi',
          '6.11.8. Öğrenci İşlemleri Sekmesi',
          '6.11.9. Anasayfa Sekmesinin Doldurulması',
          '6.12. KAYIT EKLEME',
          '6.13. ARAMA METODU',
          '6.14. EKLEME, SILME VE GÜNCELLEME İŞLEMLERI',
          '6.14.1. Öğrenci Sekmesi İşlemleri',
          '6.14.2. Notlar Sekmesi',
          '6.14.3. Dersler Sekmesi',
          '6.15. KURULUM (SETUP) HAZIRLAMA',
          '6.16. ENTITY FRAMEWORK'
        ],
        mode: 'sql',
        theory: 'SQL komutları **CRUD** (Create, Read, Update, Delete) ve şema yönetimi (DDL) işlemlerinin temelini oluşturur: **`SELECT`** kayıtları okur, **`WHERE`** ve **`LIKE`** (`%`, `_` jokerleri) ile filtreler; **`INSERT INTO`** yeni kayıt ekler, **`UPDATE ... SET`** günceller, **`DELETE FROM`** siler; **`ALTER TABLE`** tablo yapısına sütun ekler/değiştirir ve **`DROP TABLE`** tabloyu tamamen kaldırır. C# WinForms uygulamaları veritabanına **ADO.NET** (`MySqlConnection`, `MySqlCommand`, `MySqlDataAdapter`) veya **Entity Framework** üzerinden **Connection String** ile bağlanır, sonuçları **`DataGridView`** bileşeninde gösterir ve proje tamamlandığında **Setup / Publish** (ClickOnce veya Installer) ile kurulabilir pakete dönüştürülür.',
        points: [
          '**Filtreleme (`WHERE` & `LIKE`):** `WHERE ad LIKE \'A%\'` A harfiyle başlayanları (`%` sıfır veya daha fazla karakter), `LIKE \'E_e\'` ise tek karakter boşluğunu (`_`) eşleştirir.',
          '**`UPDATE` & `DELETE` Güvenliği:** `WHERE` koşulu unutulursa tablodaki **tüm kayıtlar** güncellenir veya silinir!',
          '**DDL Yapı Komutları (`ALTER` / `DROP`):** `ALTER TABLE ogrenciler ADD telefon VARCHAR(15)` yeni sütun ekler; `DROP TABLE` tabloyu verileriyle birlikte kalıcı olarak siler.',
          '**ADO.NET, Entity Framework & Setup/Publish:** `Connection String` bağlantıyı kurar, parametreli sorgular SQL Injection’ı önler; proje sonunda **Publish / Setup** aracıyla hedef bilgisayarlara kurulacak `.exe`/`.msi` paketi hazırlanır.'
        ],
        tip: '`UPDATE` veya `DELETE` çalıştırmadan önce aynı `WHERE` koşulunu bir `SELECT` sorgusuyla test etmek yanlış veriyi silmeni önler.',
        example: 'SELECT ad, sinif, notu FROM ogrenciler WHERE notu >= 85 ORDER BY notu DESC',
        exampleOut: 'ad | sinif | notu\nDeniz | 11-A | 95\nAda | 11-B | 91\nEce | 10-A | 88',
        starter: 'SELECT ad, sinif, notu FROM ogrenciler',
        solution: 'SELECT ad, sinif, notu FROM ogrenciler WHERE kulup = \'Yazılım\' ORDER BY notu DESC',
        task: '`ogrenciler` tablosundan `kulup` değeri `\'Yazılım\'` olan öğrencilerin `ad`, `sinif` ve `notu` bilgilerini notuna göre büyükten küçüğe (`ORDER BY notu DESC`) listele.',
        hint: 'Metin koşulunu tek tırnak içinde yaz: `WHERE kulup = \'Yazılım\' ORDER BY notu DESC`.',
        check: {
          contains: ['select', 'from ogrenciler', 'where', 'order by', 'desc'],
          outContains: ['Deniz', 'Mert', '95']
        },
        eval: [
          {
            q: '`DELETE FROM ogrenciler` sorgusu `WHERE` koşulu olmadan çalıştırılırsa ne olur?',
            opts: [
              'Tablodaki tüm öğrenci kayıtları silinir.',
              'Yalnızca son eklenen öğrenci silinir.',
              'Hiçbir kayıt etkilenmez.',
              'Sadece tablo adı değişir.'
            ],
            ans: 0,
            exp: '`WHERE` koşulu belirtilmeyen `DELETE` veya `UPDATE` komutları tablodaki bütün satırlara uygulanır.'
          },
          {
            q: 'C# WinForms uygulamasında veritabanından gelen kayıtları satır ve sütunlar hâlinde tabloda göstermek için en yaygın kullanılan bileşen hangisidir?',
            opts: [
              'ColorDialog',
              'DataGridView',
              'ProgressBar',
              'ToolTip'
            ],
            ans: 1,
            exp: '`DataGridView`, ADO.NET `DataTable` veya Entity Framework listelerini tablo görünümünde sunar.'
          },
          {
            q: 'Mevcut `ogrenciler` tablosuna yeni bir `eposta` sütunu eklemek ve `ad` sütununda "E" harfiyle başlayan kayıtları aramak için sırasıyla hangi SQL ifadeleri kullanılır?',
            opts: [
              '`DROP TABLE` ve `ORDER BY`',
              '`ALTER TABLE ... ADD` ve `WHERE ad LIKE \'E%\'`',
              '`DELETE FROM` ve `LIMIT`',
              '`CREATE DATABASE` ve `GROUP BY`'
            ],
            ans: 1,
            exp: '`ALTER TABLE` mevcut tablo yapısını değiştirir (`ADD` sütun ekler); `LIKE \'E%\'` ise `%` joker karakteriyle E ile başlayan tüm metinleri eşleştirir.'
          }
        ]
      }
    ]
  }
);

window.MESLEKI_COURSES.push(
  {
    id: 'robotik-kodlama',
    title: 'Robotik ve Kodlama',
    grade: '10. Sınıf',
    hours: '3 Saat/Hafta',
    defaultMode: 'arduino',
    icon: '🤖',
    color: '#ea580c',
    proUrl: 'circuit-lab/index.html',
    desc: 'Arduino UNO mikrodenetleyici kartı, mekanik ve elektronik robot bileşenleri, dijital/analog giriş-çıkış, PWM, seri iletişim, kütüphaneler, sensörler ve otonom eğitsel robot projeleri.',
    items: [
      {
        unit: 'ROBOTİK İÇİN MİKRODENETLEYİCİ KART',
        kazanim: 'Mikrodenetleyici kart yapısı ve çeşitlerini açıklar.',
        topics: [
          '1. Mikrodenetleyici Kart Yapısı ve Çeşitleri',
          '1.1. Mikrodenetleyici kartın fiziksel yapısı',
          '1.2. Mikrodenetleyici kart çeşitleri',
          '1.3. Online çizim ve simülasyon programına giriş',
          '1.4. Online çizim ve simülasyon programının menüleri',
          '1.5. Online çizim ve simülasyon programında Blink uygulaması'
        ],
        mode: 'arduino',
        theory: 'Mikrodenetleyici kartlar; üzerinde işlemci (CPU), bellek (Flash/SRAM), dijital-analog giriş/çıkış pinleri, USB haberleşme arayüzü ve voltaj regülatörü barındıran programlanabilir kontrol kartlarıdır. Eğitim ve prototiplemede en yaygın kart olan **Arduino UNO** (ATmega328P) 14 dijital pin (6’sı PWM destekli) ve 6 analog giriş (`A0-A5`) sunar; daha küçük projeler için **Nano**, çok pinli projeler için **Mega**, Wi-Fi/Bluetooth gerektiren uygulamalar için **ESP32** seçilir. Donanım kurmadan önce Tinkercad veya Wokwi gibi çevrim içi simülatörlerde **Blink** (LED yakıp söndürme) devresiyle ilk doğrulama yapılır.',
        points: [
          '**Arduino UNO Pinleri:** `D0-D13` dijital G/Ç (pin `3, 5, 6, 9, 10, 11` PWM), `A0-A5` 10-bit analog giriş (0–1023), `5V`, `3.3V`, `GND` güç pinleri.',
          '**Dahili LED (Pin 13):** Arduino UNO üzerinde `D13` pinine bağlı yerleşik `L` LED’i harici devre kurmadan Blink testi yapmayı sağlar.',
          '**Kart Çeşitleri:** UNO (genel eğitim), Nano (kompakt breadboard), Mega (54 dijital pin), ESP32 (dahili Wi-Fi/BLE).',
          '**Simülasyon Avantajı:** Kısa devre veya ters bağlantı riski olmadan devre şeması ve kod aynı anda test edilir.'
        ],
        tip: 'Arduino UNO’da `D0 (RX)` ve `D1 (TX)` pinleri USB seri haberleşme için kullanıldığından, ilk devrelerde LED ve sensörleri `D2-D13` pinlerine bağla.',
        example: 'void setup() {\n  pinMode(13, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  digitalWrite(13, HIGH);\n  Serial.println("Arduino UNO Pin 13 Blink: ACIK");\n  delay(500);\n  digitalWrite(13, LOW);\n  delay(500);\n}',
        exampleOut: 'LED / Röle: AÇIK (HIGH)\nArduino UNO Pin 13 Blink: ACIK',
        starter: 'void setup() {\n  pinMode(13, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  // Pin 13 LED\'ini yak (HIGH) ve Serial.println ile bilgi yazdir\n  delay(1000);\n}',
        solution: 'void setup() {\n  pinMode(13, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  digitalWrite(13, HIGH);\n  Serial.println("Blink testi basarili");\n  delay(1000);\n  digitalWrite(13, LOW);\n  delay(1000);\n}',
        task: 'Arduino UNO’nun yerleşik 13 numaralı LED’ini `digitalWrite(13, HIGH);` ile yakıp `Serial.println("Blink testi basarili");` çıktısını üret ve `delay(1000);` ardından `LOW` yap.',
        hint: '`digitalWrite(13, HIGH);` ve `Serial.println("Blink testi basarili");` satırlarını `loop()` içine ekle.',
        check: {
          contains: ['pinMode', 'digitalWrite(13, HIGH)', 'Serial.println'],
          outContains: ['HIGH', 'Blink testi basarili']
        },
        eval: [
          {
            q: 'Arduino UNO kartında üzerinde `~` (tilda) işareti bulunan `3, 5, 6, 9, 10, 11` numaralı dijital pinlerin ortak özelliği nedir?',
            opts: [
              'PWM (Darbe Genişlik Modülasyonu) ile analog benzeri çıkış üretebilmeleri',
              'Yalnızca 12V akü şarj etmek için kullanılmaları',
              'Sadece analog sensör okumaları',
              'Bilgisayar monitörüne HDMI görüntü vermeleri'
            ],
            ans: 0,
            exp: '`~` işaretli 6 dijital pin `analogWrite(pin, 0..255)` komutuyla PWM sinyali üreterek LED parlaklığı veya motor hızı kontrol edebilir.'
          },
          {
            q: 'Arduino programında `pinMode(13, OUTPUT);` komutu hangi ana fonksiyonun içine yazılır?',
            opts: ['loop()', 'setup()', 'delay()', 'analogRead()'],
            ans: 1,
            exp: 'Pin yönü ayarları ve `Serial.begin(9600)` gibi başlangıç yapılandırmaları kart açıldığında yalnızca bir kez çalışan `setup()` içine yazılır.'
          },
          {
            q: 'Bir akıllı sera projesinde hem sıcaklık verisi okunup hem de Wi-Fi üzerinden buluta gönderilecekse, harici modül takmadan en uygun mikrodenetleyici kart seçimi hangisidir?',
            opts: ['ESP32', 'Yalnızca Breadboard', 'Pasif Buzzer', '7 Segment Display'],
            ans: 0,
            exp: 'ESP32 kartı dahili Wi-Fi ve Bluetooth modülleri sayesinde IoT ve kablosuz veri aktarım projeleri için en uygun seçimdir.'
          }
        ]
      },
      {
        unit: 'ROBOTİK İÇİN MİKRODENETLEYİCİ KART',
        kazanim: 'Robot türleri ve eğitsel amaçlı robotları açıklar.',
        topics: [
          '2. Robot Türleri ve Eğitsel Amaçlı Robotlar',
          '2.1. Robot kavramı',
          '2.2. Robot çeşitleri',
          '2.3. Eğitsel robotlar',
          '2.4. Online çizim ve simülasyon programında düğme (button) uygulaması'
        ],
        mode: 'arduino',
        theory: '**Robot**; çevresini sensörleriyle algılayan, mikrodenetleyici veya bilgisayarla karar veren ve motor/aktüatörlerle fiziksel tepki üreten otonom veya yarı otonom elektromekanik sistemdir. Kullanım alanlarına göre **endüstriyel robotlar** (kaynak/montaj kolları), **hizmet robotları** (temizlik, lojistik), **tıbbi/keşif robotları** ve STEM/bilişim eğitiminde algoritmik düşünmeyi öğreten **eğitsel robotlar** (çizgi izleyen, engelden kaçan, sumo, robot kol) olarak sınıflandırılır. Robotların başlatma veya mod değiştirme işlemlerinde dijital giriş sağlayan **buton (düğme)** devreleri temel kullanıcı arayüzüdür.',
        points: [
          '**Algıla–Karar Ver–Uygula:** Her robot sensör (giriş) → mikrodenetleyici (işlem) → aktüatör/motor (çıkış) döngüsüyle çalışır.',
          '**Endüstriyel vs Eğitsel Robot:** Endüstriyel robotlar yüksek hassasiyetli seri üretim yapar; eğitsel robotlar modüler, güvenli ve kodlanabilirdir.',
          '**Buton Girişi (`INPUT_PULLUP`):** `pinMode(2, INPUT_PULLUP)` dahili çekme direnciyle harici direnç gerektirmeden kararlı buton okuma sağlar.',
          '**Debouncing (Ark Önleme):** Mekanik buton basıldığında oluşan milisaniyelik titreşimler kısa gecikme (`delay(50)`) ile filtrelenir.'
        ],
        tip: 'Butonla kontrollü robotlarda acil durdurma (Start/Stop) düğmesi eklemek test sırasında robotun masadan düşmesini veya çarpmasını engeller.',
        example: 'void setup() {\n  pinMode(2, INPUT_PULLUP);\n  pinMode(12, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  int buton = digitalRead(2);\n  if (buton == LOW) {\n    digitalWrite(12, HIGH);\n    Serial.println("Butona basildi: Egitsel robot baslatildi!");\n  }\n  delay(100);\n}',
        exampleOut: 'LED / Röle: AÇIK (HIGH)\nButona basildi: Egitsel robot baslatildi!',
        starter: 'void setup() {\n  pinMode(2, INPUT_PULLUP);\n  pinMode(12, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  // Buton okundugunda Pin 12 LED\'ini yak ve seri porta robot durumunu yaz\n  delay(100);\n}',
        solution: 'void setup() {\n  pinMode(2, INPUT_PULLUP);\n  pinMode(12, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  int durum = digitalRead(2);\n  if (durum == LOW) {\n    digitalWrite(12, HIGH);\n    Serial.println("Robot gorev modu aktif");\n  }\n  delay(100);\n}',
        task: 'Pin 2’yi `INPUT_PULLUP` olarak okuyup butona basıldığında Pin 12 çıkışını `digitalWrite(12, HIGH);` ile aktif eden ve `Serial.println("Robot gorev modu aktif");` yazan buton uygulamasını tamamla.',
        hint: '`digitalRead(2)` ile buton durumunu oku, `digitalWrite(12, HIGH);` ve `Serial.println("Robot gorev modu aktif");` komutlarını ekle.',
        check: {
          contains: ['digitalRead', 'digitalWrite(12, HIGH)', 'Serial.println'],
          outContains: ['HIGH', 'Robot gorev modu aktif']
        },
        eval: [
          {
            q: 'Bir sistemin "robot" olarak tanımlanabilmesi için hangi üç temel işlevi birlikte gerçekleştirmesi beklenir?',
            opts: [
              'Algılama (sensör), karar verme (işlemci/yazılım) ve eyleme geçme (aktüatör/motor)',
              'Yalnızca prize takılı olması, ışık vermesi ve ses çıkarması',
              'Sadece internete bağlanması',
              'Yalnızca metal gövdeye sahip olması'
            ],
            ans: 0,
            exp: 'Robotlar çevreden veri toplar (algılama), programına göre işler (karar) ve fiziksel çıktı üretir (eylem).'
          },
          {
            q: 'Arduino’da bir butonu harici pull-up direnci takmadan kararlı biçimde okumak için `pinMode` moduna ne yazılır?',
            opts: ['OUTPUT', 'PWM_OUT', 'INPUT_PULLUP', 'ANALOG_HIGH'],
            ans: 2,
            exp: '`INPUT_PULLUP`, mikrodenetleyicinin dahili çekme direncini etkinleştirir; buton boşta `HIGH`, basıldığında `LOW` okunur.'
          }
        ]
      },
      {
        unit: 'ROBOTİK İÇİN MİKRODENETLEYİCİ KART',
        kazanim: 'Robotta mekanik/elektromekanik bileşenleri açıklar.',
        topics: [
          '3. Robotta Mekanik/Elektromekanik Bileşenler',
          '3.1. Online çizim ve simülasyon programında LED uygulamaları',
          '4. Robotta Elektronik Bileşenler'
        ],
        mode: 'arduino',
        theory: 'Bir robotun fiziksel hareketini ve yapısal dayanımını **mekanik bileşenler** (şasi/gövde, tekerlek, dişli çark, rulman, bağlantı elemanları) ile elektrik enerjisini harekete dönüştüren **elektromekanik bileşenler** (DC motor, Servo motor, Step motor, röle) sağlar. **DC motorlar** sürekli dönme hareketi ve yüksek hız sunarken, **Servo motorlar** içindeki geri besleme potansiyometresi sayesinde `0°–180°` arasında hassas açı kontrolü yapar. **Step (adım) motorlar** ise 3B yazıcı ve CNC gibi sistemlerde belirli adım açılarıyla yüksek konumsal doğruluk sağlar.',
        points: [
          '**Servo Motor (`Servo.h`):** Robot kol eklemleri ve sensör tarama kafalarında `servo.write(aci)` ile istenen açıya kilitlenir.',
          '**DC Motor + Redüktör:** Redüktör dişli kutusu devri düşürerek tekerleklerin robotu taşıyabilmesi için torku (döndürme kuvvetini) artırır.',
          '**Step Motor:** Her darbede sabit bir açı (ör. 1.8°) dönerek milimetrik konumlandırma yapar.',
          '**Güç İzolasyonu:** Motorlar Arduino pinlerinden doğrudan beslenmemeli, motor sürücü (L298N vb.) ve harici güç kaynağı kullanılmalıdır.'
        ],
        tip: 'Arduino dijital pini en fazla ~40 mA akım verebilir; bir DC motoru doğrudan pine bağlamak karta kalıcı hasar verir. Her zaman motor sürücü kullan!',
        example: '#include <Servo.h>\nServo servo;\n\nvoid setup() {\n  servo.attach(9);\n  pinMode(8, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  servo.write(90);\n  digitalWrite(8, HIGH);\n  Serial.println("Servo kol 90 dereceye konumlandi");\n  delay(1000);\n}',
        exampleOut: 'LED / Röle: AÇIK (HIGH)\nServo Açı: 90°\nServo kol 90 dereceye konumlandi',
        starter: '#include <Servo.h>\nServo servo;\n\nvoid setup() {\n  servo.attach(9);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  // Robot kol servosunu 135 dereceye gotur ve seri porta bildir\n  delay(1000);\n}',
        solution: '#include <Servo.h>\nServo servo;\n\nvoid setup() {\n  servo.attach(9);\n  pinMode(7, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  servo.write(135);\n  digitalWrite(7, HIGH);\n  Serial.println("Robot kol 135 derece acida");\n  delay(1000);\n}',
        task: '`servo.write(135);` ile robot kol servosunu 135° açıya döndür, durum LED’ini `digitalWrite(7, HIGH);` ile yak ve `Serial.println("Robot kol 135 derece acida");` yazdır.',
        hint: '`Servo` nesnesi üzerinden `servo.write(135);` çağrısı yapıp `digitalWrite(7, HIGH);` ile göstergeyi aç.',
        check: {
          contains: ['servo.write(135)', 'digitalWrite(7, HIGH)', 'Serial.println'],
          outContains: ['135°', 'HIGH', '135 derece']
        },
        eval: [
          {
            q: 'Bir robot kol eklemini tam olarak `45°` veya `120°` gibi belirli bir açıda sabit tutmak için en uygun elektromekanik bileşen hangisidir?',
            opts: ['Standart LED', 'Servo Motor', 'Direnç', 'LDR Sensörü'],
            ans: 1,
            exp: 'Servo motorlar dahili kontrol devresi ve potansiyometre geri beslemesi sayesinde verilen açı değerine hassas biçimde konumlanır.'
          },
          {
            q: 'DC motorların tekerlekli robotlarda redüktörlü (dişli kutulu) olarak tercih edilmesinin temel nedeni nedir?',
            opts: [
              'Hızı dengeleyip torku (çekiş gücünü) artırarak robotun yük taşımasını sağlamak',
              'Motorun sesini yükseltmek',
              'Pil voltajını sıfırlamak',
              'Motoru kablosuz hâle getirmek'
            ],
            ans: 0,
            exp: 'Redüktör dişli grubu yüksek devirli fakat düşük torklu DC motor çıkışını robot gövdesini hareket ettirebilecek torka dönüştürür.'
          },
          {
            q: '250 mA akım çeken bir DC motorun doğrudan Arduino UNO dijital pinine (maksimum ~40 mA) bağlanması durumunda ne gerçekleşir?',
            opts: [
              'Motor daha verimli döner.',
              'Arduino pininin aşırı akımdan kalıcı olarak zarar görme veya kartın resetlenme riski oluşur.',
              'Servo kütüphanesi otomatik yüklenir.',
              'Pin voltajı 12V’a yükselir.'
            ],
            ans: 1,
            exp: 'Mikrodenetleyici dijital pinleri düşük kontrol akımı içindir; DC motorlar mutlaka L298N/L293D gibi motor sürücüler ve harici besleme ile sürülür.'
          }
        ]
      },
      {
        unit: 'ROBOTİK İÇİN MİKRODENETLEYİCİ KART',
        kazanim: 'Robotta elektronik bileşenleri açıklar.',
        topics: [
          '3. Robotta Mekanik/Elektromekanik Bileşenler',
          '3.1. Online çizim ve simülasyon programında LED uygulamaları',
          '4. Robotta Elektronik Bileşenler'
        ],
        mode: 'arduino',
        theory: 'Robotta elektrik sinyallerini düzenleyen, koruyan ve dönüştüren devre elemanlarına **elektronik bileşenler** denir. **Direnç** akımı sınırlar (LED seri korumasında yaygın olarak `220 Ω` veya `330 Ω`), **LED** ışık yayan diyot olarak görsel durum bildirir, **kondansatör** geçici enerji depolar ve gürültüyü filtreler, **transistör** düşük kontrol sinyaliyle yüksek akımlı yükleri anahtarlar. **Ohm Kanunu (`V = I × R`)** devre tasarımında doğru direnç değerini hesaplamanın temel formülüdür.',
        points: [
          '**LED Polaritesi:** Uzun bacak **Anot (+)**, kısa bacak ve düz kenar **Katot (− / GND)** olup mutlaka seri koruma direnciyle bağlanır.',
          '**Ohm Kanunu (`V = I × R`):** `5V` kaynakta `2V` LED ve `15 mA` akım için `(5 - 2) / 0.015 = 200 Ω` → standart `220 Ω` direnç seçilir.',
          '**Diyot ve Transistör:** Diyot akımı tek yönde geçirir (geri EMF koruması); transistör elektronik anahtar/yükselteç görevi görür.',
          '**PWM ile LED Kontrolü:** `analogWrite(9, 180)` komutuyla LED parlaklığı kademeli olarak ayarlanabilir.'
        ],
        tip: 'Dirençsiz doğrudan `5V` pine bağlanan LED aşırı akımdan birkaç saniye içinde bozulur; her LED için mutlaka `220 Ω – 330 Ω` seri direnç kullan.',
        example: 'void setup() {\n  pinMode(9, OUTPUT);\n  pinMode(13, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  digitalWrite(13, HIGH);\n  analogWrite(9, 180);\n  Serial.println("220 Ohm direncli LED %71 parlaklikta");\n  delay(500);\n}',
        exampleOut: 'LED / Röle: AÇIK (HIGH)\nPWM Pin 9: 180/255 (%71)\n220 Ohm direncli LED %71 parlaklikta',
        starter: 'void setup() {\n  pinMode(9, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  // Pin 9 LED parlakligini analogWrite ile 128 (%50) yap\n  delay(500);\n}',
        solution: 'void setup() {\n  pinMode(9, OUTPUT);\n  pinMode(13, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  digitalWrite(13, HIGH);\n  analogWrite(9, 128);\n  Serial.println("LED parlakligi %50 ayarlandi");\n  delay(500);\n}',
        task: 'Pin 13 durum LED’ini `digitalWrite(13, HIGH);` ile yak, Pin 9’a `analogWrite(9, 128);` ile %50 PWM uygula ve `Serial.println("LED parlakligi %50 ayarlandi");` çıktısını üret.',
        hint: 'PWM değer aralığı `0` ile `255` arasındadır; yarı parlaklık için `128` kullanılır.',
        check: {
          contains: ['analogWrite(9, 128)', 'digitalWrite(13, HIGH)', 'Serial.println'],
          outContains: ['128/255', '%50', 'LED parlakligi']
        },
        eval: [
          {
            q: 'Bir LED’in Arduino dijital pinine doğrudan bağlanmayıp seri olarak `220 Ω` veya `330 Ω` direnç eklenmesinin sebebi nedir?',
            opts: [
              'Aşırı akımı sınırlayarak LED’in ve Arduino pininin yanmasını önlemek',
              'LED’in rengini maviden kırmızıya çevirmek',
              'Kodun derlenme süresini kısaltmak',
              'Volt değerini 220V’a yükseltmek'
            ],
            ans: 0,
            exp: 'LED’in iç direnci çok düşüktür; seri koruma direnci akımı güvenli `10–20 mA` aralığında sınırlar.'
          },
          {
            q: 'Ohm Kanunu’na (`V = I × R`) göre üzerinden `0.02 A` (20 mA) akım geçen `250 Ω` direncin uçlarındaki gerilim düşümü kaç Volttur?',
            opts: ['12.5 V', '0.5 V', '5 V', '250 V'],
            ans: 2,
            exp: '`V = I × R = 0.02 × 250 = 5 V` bulunur.'
          },
          {
            q: '5V Arduino pininden `2V` çalışma gerilimli bir kırmızı LED üzerinden `15 mA` (`0.015 A`) akım geçirmek için seri bağlanacak koruma direnci en yakın standart değer olarak kaç Ohm seçilmelidir?',
            opts: ['10 Ω', '220 Ω', '100 kΩ', '0 Ω (direnç gerekmez)'],
            ans: 1,
            exp: 'Direnç üzerine düşen gerilim `5V - 2V = 3V` olur; Ohm Kanunu ile `R = 3 / 0.015 = 200 Ω` bulunur ve en yakın güvenli standart değer `220 Ω` seçilir.'
          }
        ]
      },
      {
        unit: 'MİKRODENETLEYİCİ KART UYGULAMALARI',
        kazanim: 'Sistem gereksinimlerine uygun mikrodenetleyici kart yazılımı kurulumunu yapar.',
        topics: [
          '1. Sistem Gereksinimlerine Uygun Mikrodenetleyici Kart',
          '1.1. Mikrodenetleyici kart yazılımı',
          '1.2. Mikrodenetleyici kart yazılımı kurulumu'
        ],
        mode: 'arduino',
        theory: 'Mikrodenetleyici kartlara program yazmak, derlemek ve yüklemek için resmi geliştirme ortamı olan **Arduino IDE** kullanılır. Kurulum öncesinde işletim sistemi türü (Windows/macOS/Linux, 64-bit), disk alanı ve USB-Seri dönüştürücü sürücüleri (orijinal kartlarda yerleşik, klon kartlarda **CH340/CP2102** sürücüsü) kontrol edilir. Arduino IDE içinde **Verify (Doğrula)** kodu derleyip sözdizimi hatalarını denetler, **Upload (Yükle)** ise derlenen makine kodunu USB üzerinden mikrodenetleyicinin Flash belleğine aktarır.',
        points: [
          '**Arduino IDE Kurulumu:** Resmi siteden işletim sistemine uygun kurulum paketi indirilir ve USB sürücü onayları tamamlanır.',
          '**Board Manager (Kart Yöneticisi):** Arduino AVR (UNO/Nano/Mega) veya ESP32 gibi farklı kart aileleri tek tıkla eklenir.',
          '**Sketch (`.ino`) Yapısı:** Her proje kendi klasöründe `.ino` uzantılı dosyada saklanır ve en az `setup()` ile `loop()` içerir.',
          '**Verify vs Upload:** Önce Verify (✓) ile derleme hatası olmadığı doğrulanır, ardından Upload (→) ile karta yüklenir.'
        ],
        tip: 'Arduino IDE kurulumundan sonra yeni bir proje açtığında gelen boş `setup()` ve `loop()` şablonunu silmeden yalnızca gövdelerini doldur.',
        example: 'void setup() {\n  pinMode(13, OUTPUT);\n  Serial.begin(9600);\n  Serial.println("Arduino IDE kurulumu dogrulandi");\n}\n\nvoid loop() {\n  digitalWrite(13, HIGH);\n  delay(500);\n}',
        exampleOut: 'LED / Röle: AÇIK (HIGH)\nArduino IDE kurulumu dogrulandi',
        starter: 'void setup() {\n  pinMode(13, OUTPUT);\n  Serial.begin(9600);\n  // Kurulum onay mesajini yazdir\n}\n\nvoid loop() {\n  delay(500);\n}',
        solution: 'void setup() {\n  pinMode(13, OUTPUT);\n  Serial.begin(9600);\n  Serial.println("IDE ve surucu kurulumu hazir");\n}\n\nvoid loop() {\n  digitalWrite(13, HIGH);\n  delay(500);\n}',
        task: 'Arduino IDE kurulum doğrulama skeçinde `setup()` içine `Serial.println("IDE ve surucu kurulumu hazir");`, `loop()` içine `digitalWrite(13, HIGH);` yazarak çalıştır.',
        hint: '`Serial.begin(9600);` çağrısının ardından `Serial.println("IDE ve surucu kurulumu hazir");` ekle.',
        check: {
          contains: ['setup()', 'loop()', 'Serial.begin', 'digitalWrite(13, HIGH)'],
          outContains: ['HIGH', 'IDE ve surucu kurulumu hazir']
        },
        eval: [
          {
            q: 'Arduino IDE’de yazılan kaynak kod dosyalarının standart uzantısı aşağıdakilerden hangisidir?',
            opts: ['.docx', '.ino', '.mp4', '.exe'],
            ans: 1,
            exp: 'Arduino geliştirme ortamında oluşturulan taslaklar (sketch) `.ino` uzantısıyla kaydedilir.'
          },
          {
            q: 'Arduino IDE araç çubuğundaki "Verify (Doğrula)" düğmesinin görevi nedir?',
            opts: [
              'Kodu derleyerek sözdizimi ve kütüphane hatalarını kontrol etmek',
              'Kartın belleğini tamamen silmek',
              'Bilgisayarı yeniden başlatmak',
              'Yalnızca metin rengini değiştirmek'
            ],
            ans: 0,
            exp: 'Verify (✓) kodu karta yüklemeden önce derler ve varsa yazım/derleme hatalarını alt konsolda bildirir.'
          }
        ]
      },
      {
        unit: 'MİKRODENETLEYİCİ KART UYGULAMALARI',
        kazanim: 'Bilgisayarla mikrodenetleyici kart arasında uygun yöntemlerle bağlantı oluşturur.',
        topics: [
          '2. Mikrodenetleyici Kartın Bilgisayarla Bağlantısının Gerçekleştirilmesi',
          '2.1. Bilgisayar ile mikrodenetleyici arasında bağlantı oluşturmak için gerekli olan adımlar',
          '2.2. Blink örnek uygulamasının program kodları',
          '2.3. Mikrodenetleyici kart çeşitlerini ve bağlantı portunun seçimi',
          '2.4. Mikrodenetleyici karta programın yüklenmesi'
        ],
        mode: 'arduino',
        theory: 'Mikrodenetleyici kart veri aktarım özellikli USB kablosuyla bilgisayara bağlandığında işletim sistemi karta sanal bir seri iletişim portu (Windows’ta **`COM3`, `COM4`** vb.) atar. Kod yüklemeden önce Arduino IDE’nin **Araçlar (Tools)** menüsünden hem doğru **Kart Modeli (`Arduino Uno`)** hem de doğru **Port (`COMx`)** seçilmelidir. Yükleme sırasında kart üzerindeki **TX** ve **RX** LED’leri hızlıca yanıp söner; işlem sonunda "Done uploading (Yükleme tamamlandı)" bildirimi görülür.',
        points: [
          '**Veri Destekli USB Kablo:** Yalnızca şarj özellikli kablolar bilgisayarda COM portu oluşturmaz; veri hattı olan kablo şarttır.',
          '**Kart ve Port Seçimi:** `Tools > Board > Arduino Uno` ve `Tools > Port > COMx` eşleşmezse yükleme `avrdude` hatası verir.',
          '**Aygıt Yöneticisi Kontrolü:** Klon kartlarda `CH340` sürücüsü kurulmazsa port listesinde görünmez veya ünlem işareti çıkar.',
          '**Blink Doğrulama:** Kart bağlantısını sınamanın en hızlı yolu yerleşik `13` numaralı LED’i yakıp söndüren Blink kodunu yüklemektir.'
        ],
        tip: 'Yükleme hatası aldığında üç şeyi sırayla kontrol et: 1) Doğru `COM` portu seçili mi? 2) `D0/D1` pinlerine kablo takılı mı? 3) Başka bir program seri portu meşgul ediyor mu?',
        example: 'void setup() {\n  pinMode(13, OUTPUT);\n  Serial.begin(9600);\n  Serial.println("COM3 baglantisi aktif - Arduino UNO");\n}\n\nvoid loop() {\n  digitalWrite(13, HIGH);\n  Serial.println("Blink yuklendi: LED ACIK");\n  delay(500);\n  digitalWrite(13, LOW);\n  delay(500);\n}',
        exampleOut: 'LED / Röle: AÇIK (HIGH)\nCOM3 baglantisi aktif - Arduino UNO\nBlink yuklendi: LED ACIK',
        starter: 'void setup() {\n  pinMode(13, OUTPUT);\n  Serial.begin(9600);\n  // COM port baglanti bilgisini yazdir\n}\n\nvoid loop() {\n  // Pin 13 LED\'ini yak ve yukleme onayini yaz\n  delay(500);\n}',
        solution: 'void setup() {\n  pinMode(13, OUTPUT);\n  Serial.begin(9600);\n  Serial.println("Arduino UNO COM port baglandi");\n}\n\nvoid loop() {\n  digitalWrite(13, HIGH);\n  Serial.println("Program karta yuklendi");\n  delay(500);\n  digitalWrite(13, LOW);\n  delay(500);\n}',
        task: 'Kart bağlantısı sonrası ilk Blink testini yaz: `setup()` içinde `"Arduino UNO COM port baglandi"`, `loop()` içinde `digitalWrite(13, HIGH);` ve `"Program karta yuklendi"` mesajlarını üret.',
        hint: '`Serial.println(...)` ve `digitalWrite(13, HIGH);` satırlarını ekledikten sonra çalıştır.',
        check: {
          contains: ['digitalWrite(13, HIGH)', 'digitalWrite(13, LOW)', 'Serial.println'],
          outContains: ['HIGH', 'COM port baglandi', 'Program karta yuklendi']
        },
        eval: [
          {
            q: 'Arduino UNO bilgisayara USB ile bağlandığında kod yüklemek için IDE’nin `Tools` menüsünden hangi iki temel ayar seçilmelidir?',
            opts: [
              'Ekran parlaklığı ve yazı boyutu',
              'Ses seviyesi ve yazıcı adı',
              'Kart modeli (Board) ve seri bağlantı portu (Port / COM)',
              'Wi-Fi şifresi ve saat dilimi'
            ],
            ans: 2,
            exp: 'Yanlış kart veya yanlış COM portu seçildiğinde derlenen kod mikrodenetleyiciye aktarılamaz.'
          },
          {
            q: 'Klon bir Arduino UNO bilgisayara takıldığında Aygıt Yöneticisinde COM portu görünmüyorsa en olası neden nedir?',
            opts: [
              'USB-Seri dönüştürücü sürücüsünün (ör. CH340) kurulu olmaması veya yalnızca şarj kablosu kullanılması',
              'Monitör çözünürlüğünün düşük olması',
              'Kodda `delay(500)` yazılması',
              'Breadboard renginin beyaz olması'
            ],
            ans: 0,
            exp: 'Klon kartlarda yaygın kullanılan CH340 çipi için sürücü kurulumu ve veri aktaran USB kablo gerekir.'
          }
        ]
      },
      {
        unit: 'MİKRODENETLEYİCİ KART UYGULAMALARI',
        kazanim: 'Geliştirme ortamı söz dizimi kurallarını programa uygun şekilde kullanır.',
        topics: [
          '3. Geliştirme Ortamının Kullanılması',
          '3.1. LED’in yapısı',
          '3.2. Breadboard kullanımı',
          '3.3. Mikrodenetleyici IDE programında söz dizim kuralları',
          '3.4. Mikrodenetleyici kart ve Breadboard’a gerekli devre elemanlarının takılması',
          '3.5. Mikrodenetleyici kart ile 1 LED’li uygulama',
          '3.6. Mikrodenetleyici kart ile 2, 5 ve 7 LED’li uygulamalar',
          '3.7. Mikrodenetleyici kart ile trafik lambası kontrolü uygulaması',
          '3.8. Mikrodenetleyici kartın dijital portlarının kullanımı',
          '3.9. Anahtar kullanımı ve çeşitleri',
          '3.10. Anahtar ile dijital giriş uygulamaları',
          '3.11. Buton kullanımı ve çeşitleri',
          '3.12. Buton ile dijital giriş uygulamaları'
        ],
        mode: 'arduino',
        theory: 'Arduino dili C/C++ temellidir; büyük/küçük harf duyarlıdır, komutlar `;` ile biter ve kod blokları `{ }` içine alınır. **Breadboard (deney tahtası)** lehim gerektirmeden devre kurmayı sağlar: kenardaki `+ / -` güç hatları yatay, ortadaki beşli gruplar dikey olarak birbirine bağlıdır. Çoklu LED ve **trafik lambası** uygulamalarında birden fazla dijital pin `OUTPUT` yapılarak sırayla `HIGH` (5V) ve `LOW` (0V) sürülür; **anahtar** ve **buton** uygulamalarında ise `INPUT` / `INPUT_PULLUP` ile dijital giriş okunur.',
        points: [
          '**Breadboard Bağlantı Mantığı:** Ortadaki kanal (oluk) iki tarafı izole eder; aynı sütundaki 5 delik içeriden birleşiktir.',
          '**Trafik Lambası Sırası:** Kırmızı (`D11`) → Sarı (`D10`) → Yeşil (`D9`) sırasıyla `digitalWrite` ve `delay` ile zamanlanır.',
          '**Anahtar vs Buton:** Anahtar (switch) konumunu kalıcı korur; buton (push button) yalnızca basılı tutulduğu sürece devreyi tamamlar.',
          '**Söz Dizimi Kuralları:** `digitalWrite`, `pinMode`, `HIGH`, `LOW`, `OUTPUT`, `INPUT` büyük/küçük harflerine dikkat edilerek yazılır.'
        ],
        tip: 'Breadboard’da birden fazla LED kullanırken hepsinin eksi (katot) bacağını ortak `- (GND)` hattına toplayıp tek bir jumper kabloyla Arduino `GND` pinine bağlayabilirsin.',
        example: 'void setup() {\n  pinMode(11, OUTPUT); // Kirmizi\n  pinMode(10, OUTPUT); // Sari\n  pinMode(9, OUTPUT);  // Yesil\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  digitalWrite(11, HIGH);\n  digitalWrite(10, LOW);\n  digitalWrite(9, LOW);\n  Serial.println("Trafik Lambasi: KIRMIZI (DUR)");\n  delay(3000);\n}',
        exampleOut: 'LED / Röle: AÇIK (HIGH)\nTrafik Lambasi: KIRMIZI (DUR)',
        starter: 'void setup() {\n  pinMode(11, OUTPUT);\n  pinMode(10, OUTPUT);\n  pinMode(9, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  // Yesil LED (Pin 9) acik, digerleri kapali olacak sekilde trafik lambasi kodu yaz\n  delay(2000);\n}',
        solution: 'void setup() {\n  pinMode(11, OUTPUT);\n  pinMode(10, OUTPUT);\n  pinMode(9, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  digitalWrite(11, LOW);\n  digitalWrite(10, LOW);\n  digitalWrite(9, HIGH);\n  Serial.println("Trafik Lambasi: YESIL (GEC)");\n  delay(2000);\n}',
        task: 'Trafik lambası uygulamasında Kırmızı (11) ve Sarı (10) pinlerini `LOW`, Yeşil (9) pinini `digitalWrite(9, HIGH);` yapıp seri porta `"Trafik Lambasi: YESIL (GEC)"` yazdır.',
        hint: 'Her komut satırını `;` ile bitir ve `digitalWrite(9, HIGH);` yazımında büyük harflere dikkat et.',
        check: {
          contains: ['digitalWrite(11, LOW)', 'digitalWrite(9, HIGH)', 'Serial.println'],
          outContains: ['HIGH', 'YESIL']
        },
        eval: [
          {
            q: 'Breadboard (deney tahtası) üzerinde orta bölgedeki 5’li delik grupları birbirine nasıl bağlıdır?',
            opts: [
              'Ortadaki oluğa kadar dikey sütunlar hâlinde birbirine bağlıdır.',
              'Tahtanın tamamı tek bir iletken plakadır.',
              'Hiçbir delik diğerine bağlı değildir.',
              'Yalnızca köşedeki 4 delik bağlıdır.'
            ],
            ans: 0,
            exp: 'Breadboard’da kenar güç hatları uzunlamasına, orta alan ise oluğun her iki yanında 5’erli dikey sütunlar hâlinde bağlıdır.'
          },
          {
            q: 'Aşağıdaki Arduino C++ ifadelerinden hangisi söz dizimi hatası içerir?',
            opts: [
              'pinMode(11, OUTPUT);',
              'digitalWrite(11, HIGH);',
              'Digitalwrite(11, high)',
              'delay(1000);'
            ],
            ans: 2,
            exp: 'Arduino C++ büyük/küçük harf duyarlıdır; `digitalWrite` ve `HIGH` doğru yazılmalı ve satır `;` ile bitmelidir.'
          },
          {
            q: 'Bir devre tasarımında anahtar (switch) ile basmalı buton (push button) arasındaki temel çalışma farkı nedir?',
            opts: [
              'Anahtar konumunu kalıcı olarak korur; buton ise yalnızca basılı tutulduğu sürece devreyi tamamlar.',
              'Buton yalnızca 220V’ta çalışır.',
              'Anahtar mikrodenetleyiciyle kullanılamaz.',
              'İkisi arasında hiçbir fark yoktur.'
            ],
            ans: 0,
            exp: 'Anahtar aç/kapa konumunu sabit tutarken, basmalı buton parmak çekildiğinde yay mekanizmasıyla eski konumuna döner.'
          }
        ]
      },
      {
        unit: 'MİKRODENETLEYİCİ KART UYGULAMALARI',
        kazanim: 'Seri iletişim yöntemlerini geliştirilen programa uygun şekilde kullanır.',
        topics: [
          '4. Seri İletişim Yöntemleri',
          '4.1. Seri port ekranı',
          '4.2. Serial Port bağlantı hatası ve çözümü',
          '4.3. Serial portta örnek uygulama'
        ],
        mode: 'arduino',
        theory: 'Seri iletişim (UART), mikrodenetleyici ile bilgisayar veya Bluetooth/GPS gibi modüller arasında verilerin tek bir hat üzerinden bit bit ardışık olarak aktarılmasıdır. Arduino’da `setup()` içinde **`Serial.begin(9600);`** yazılarak saniyede 9600 bit (**baud rate**) iletişim hızı başlatılır. Ardından `Serial.print()` veya satır sonu ekleyen **`Serial.println()`** ile sensör değerleri ve hata ayıklama mesajları **Seri Port Ekranında (Serial Monitor)** canlı izlenir; `Serial.available()` ve `Serial.read()` ile de bilgisayardan karta komut alınır.',
        points: [
          '**Baud Rate Uyumu:** Koddaki `Serial.begin(9600)` hızı ile Serial Monitor altındaki hız seçimi aynı olmazsa ekranda anlamsız karakterler görünür.',
          '**`Serial.print` vs `Serial.println`:** `println` mesajdan sonra yeni satıra geçerek okunaklı log kayıtları oluşturur.',
          '**Hata Ayıklama (Debugging):** Sensörün gerçekten kaç değer okuduğunu görmek için seri port en etkili tanı aracıdır.',
          '**Port Çakışması:** Seri port başka bir terminal uygulaması tarafından açık bırakılırsa yeni kod yüklenemez; önce o bağlantı kapatılmalıdır.'
        ],
        tip: 'Serial Monitor ekranında garip semboller (`⸮⸮#`) görüyorsan sağ alt köşedeki Baud Rate ayarının `9600 baud` olduğunu kontrol et.',
        example: 'void setup() {\n  Serial.begin(9600);\n  pinMode(13, OUTPUT);\n  Serial.println("Seri iletisim 9600 baud baslatildi");\n}\n\nvoid loop() {\n  digitalWrite(13, HIGH);\n  Serial.println("Telemetri: Sicaklik=24C | Batarya=%92");\n  delay(1000);\n}',
        exampleOut: 'LED / Röle: AÇIK (HIGH)\nSeri iletisim 9600 baud baslatildi\nTelemetri: Sicaklik=24C | Batarya=%92',
        starter: 'void setup() {\n  // 9600 baud ile seri haberlesmeyi baslat\n}\n\nvoid loop() {\n  // Serial.println ile sensor verisini yazdir\n  delay(1000);\n}',
        solution: 'void setup() {\n  Serial.begin(9600);\n  pinMode(13, OUTPUT);\n  Serial.println("Seri Port Hazir (9600)");\n}\n\nvoid loop() {\n  digitalWrite(13, HIGH);\n  Serial.println("Mesafe: 25 cm | Durum: Guvenli");\n  delay(1000);\n}',
        task: '`Serial.begin(9600);` ile seri iletişimi başlat, `setup()` içinde `"Seri Port Hazir (9600)"`, `loop()` içinde `digitalWrite(13, HIGH);` ve `"Mesafe: 25 cm | Durum: Guvenli"` mesajını yazdır.',
        hint: 'Hem `setup()` içinde `Serial.begin(9600);` hem de `Serial.println("...")` satırlarını eksiksiz ekle.',
        check: {
          contains: ['Serial.begin(9600)', 'Serial.println', 'digitalWrite(13, HIGH)'],
          outContains: ['Seri Port Hazir', 'Mesafe: 25 cm']
        },
        eval: [
          {
            q: 'Kodda `Serial.begin(9600);` yazıldığı hâlde Seri Port Ekranı `115200 baud` seçiliyse ekranda ne gözlemlenir?',
            opts: [
              'Bozuk ve anlamsız karakterler görünür.',
              'Kod 12 kat daha hızlı çalışır.',
              'Arduino UNO otomatik olarak Bluetooth açar.',
              'LED rengi değişir.'
            ],
            ans: 0,
            exp: 'Gönderici ve alıcının baud rate (iletişim hızı) değerleri eşleşmediğinde bit zamanlaması kayar ve anlamsız karakterler oluşur.'
          },
          {
            q: 'Bilgisayardan Seri Port Ekranı aracılığıyla Arduino’ya veri gelip gelmediğini kontrol eden fonksiyon hangisidir?',
            opts: ['pinMode()', 'analogWrite()', 'delay()', 'Serial.available()'],
            ans: 3,
            exp: '`Serial.available() > 0` koşulu seri tamponda okunmayı bekleyen veri baytı bulunduğunu bildirir.'
          }
        ]
      },
      {
        unit: 'MİKRODENETLEYİCİ KART UYGULAMALARI',
        kazanim: 'Operatörleri geliştirilen programa uygun şekilde kullanır.',
        topics: [
          '5. Geliştirme Ortamında Operatörlerin Kullanılması',
          '5.1. Geliştirme ortamında operatörlerin kullanımı',
          '5.2. Potansiyometre ile analog giriş uygulaması',
          '5.3. Potansiyometre ile LED’lerin yanma hızını ayarlama',
          '5.4. LDR ile ışık seviyesinin ölçümü',
          '5.5. Analog çıkış (PWM)',
          '5.6. LED parlaklığı ayarlayan uygulama',
          '5.7. RGB LED',
          '5.8. Mikrodenetleyici kart ile RGB LED uygulaması',
          '5.9. Buzzer elamanı ve çeşitleri',
          '5.10. Mikrodenetleyici kart ile Buzzer uygulamaları'
        ],
        mode: 'arduino',
        theory: 'Robotik uygulamalarda sensör verilerini işlemek için aritmetik (`+`, `-`, `*`, `/`), karşılaştırma (`<`, `>`, `<=`, `>=`, `==`) ve mantıksal (`&&`, `||`) operatörler kullanılır. **Potansiyometre** ve **LDR (ışığa duyarlı direnç)** gibi analog sensörler `analogRead(A0)` ile `0–1023` aralığında 10-bit değer üretir; bu değer `/ 4` veya `map(deger, 0, 1023, 0, 255)` ile **8-bit PWM (`0–255`)** aralığına ölçeklenerek **LED parlaklığı**, **RGB LED** renk karışımı veya **Buzzer** sesli uyarısı kontrol edilir.',
        points: [
          '**10-bit Analog Giriş → 8-bit PWM:** `analogRead` `0–1023`, `analogWrite` `0–255` aralığında çalışır (`pwm = okunan / 4`).',
          '**LDR ile Otomatik Aydınlatma:** `if (isik < 400)` karşılaştırma operatörüyle ortam karardığında LED otomatik yakılır.',
          '**RGB LED:** Kırmızı (R), Yeşil (G) ve Mavi (B) kanallarına farklı PWM değerleri verilerek milyonlarca renk üretilir.',
          '**Aktif vs Pasif Buzzer:** Aktif buzzer `HIGH` ile tek ton öter; pasif buzzer `tone(pin, frekans)` ile melodi çalar.'
        ],
        tip: 'LDR sensörünü tek başına değil `10 kΩ` sabit dirençle **gerilim bölücü** kurarak `A0` pinine bağlamalısın; aksi hâlde analog değer değişmez.',
        example: 'void setup() {\n  pinMode(9, OUTPUT);  // RGB R veya LED PWM\n  pinMode(8, OUTPUT);  // Buzzer\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  int ldrDeger = analogRead(A0);\n  int pwm = ldrDeger / 4;\n  if (ldrDeger < 400) {\n    analogWrite(9, 200);\n    digitalWrite(8, HIGH);\n    Serial.println("Karanlik algilandi: RGB PWM=%78 ve Buzzer ACIK");\n  }\n  delay(300);\n}',
        exampleOut: 'LED / Röle: AÇIK (HIGH)\nPWM Pin 9: 200/255 (%78)\nKaranlik algilandi: RGB PWM=%78 ve Buzzer ACIK',
        starter: 'void setup() {\n  pinMode(10, OUTPUT);\n  pinMode(7, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  int pot = analogRead(A0);\n  // pot >= 512 ise Pin 10\'a 220 PWM ver ve Pin 7\'yi yak\n  delay(200);\n}',
        solution: 'void setup() {\n  pinMode(10, OUTPUT);\n  pinMode(7, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  int pot = analogRead(A0);\n  if (pot >= 512) {\n    analogWrite(10, 220);\n    digitalWrite(7, HIGH);\n    Serial.println("Esik asildi: Yuksek parlaklik aktif");\n  }\n  delay(200);\n}',
        task: 'Potansiyometre (`analogRead(A0)`) değeri `>= 512` olduğunda Pin 10’a `analogWrite(10, 220);` PWM çıkışı ver, Pin 7 uyarı LED’ini `digitalWrite(7, HIGH);` ile yak ve `Serial.println("Esik asildi: Yuksek parlaklik aktif");` yazdır.',
        hint: '`if (pot >= 512)` bloğunun içinde `analogWrite(10, 220);`, `digitalWrite(7, HIGH);` ve `Serial.println(...)` kullan.',
        check: {
          contains: ['analogRead', '>=', 'analogWrite(10, 220)', 'digitalWrite(7, HIGH)'],
          outContains: ['220/255', '%86', 'Esik asildi']
        },
        eval: [
          {
            q: 'Arduino UNO’da `analogRead(A0)` fonksiyonunun döndürdüğü 10-bit sayısal değer aralığı nedir?',
            opts: ['0 – 255', '0 – 1023', '0 – 100', '-50 – 50'],
            ans: 1,
            exp: 'Arduino UNO’daki 10-bit ADC (Analog-Dijital Dönüştürücü) `0V–5V` gerilimi `2¹⁰ = 1024` kademeye (`0–1023`) böler.'
          },
          {
            q: 'Ortam ışığı azaldığında direnci artan ve akıllı sokak lambası projelerinde kullanılan sensör hangisidir?',
            opts: ['Servo Motor', 'Röle', 'LDR (Foto Direnç)', '7 Segment Display'],
            ans: 2,
            exp: 'LDR (Light Dependent Resistor), üzerine düşen ışık şiddetine göre elektriksel direnci değişen ışık sensörüdür.'
          },
          {
            q: 'Potansiyometreden `analogRead(A0)` ile `512` değeri okunduğunda, 10-bit ADC değerini 8-bit PWM (`0–255`) aralığına çeviren `pwm = okunan / 4` (veya `map(512, 0, 1023, 0, 255)`) işlemi LED parlaklığını hangi değere ayarlar?',
            opts: ['512 (maksimum)', '128 (yaklaşık %50 parlaklık)', '64 (%25 parlaklık)', '255 (%100 parlaklık)'],
            ans: 1,
            exp: '`512 / 4 = 128` bulunur; `analogWrite(pin, 128)` komutu 0–255 aralığının yarısı olan yaklaşık %50 PWM görev döngüsü (duty cycle) üretir.'
          }
        ]
      },
      {
        unit: 'MİKRODENETLEYİCİ KART UYGULAMALARI',
        kazanim: 'Değişkenleri geliştirilen programa uygun şekilde kullanır.',
        topics: [
          '6. Geliştirme Ortamında Değişkenlerin Kullanılması',
          '6.1. Geliştirme ortamında değişkenlerin kullanımı',
          '6.2. Dizilerin kullanımı',
          '6.3. Çok boyutlu diziler (matrisler)',
          '6.4. Dizi uygulamaları'
        ],
        mode: 'arduino',
        theory: 'Mikrodenetleyicilerin SRAM belleği sınırlıdır (Arduino UNO’da yalnızca **2 KB**); bu nedenle doğru veri türünde değişken tanımlamak (`byte`, `int`, `unsigned long`, `float`, `bool`) kritik önem taşır. Çok sayıda LED’i (örneğin Kara Şimşek yürüyen ışık uygulaması) veya sensörü tek tek yönetmek yerine **tek boyutlu diziler** (`int ledPinler[4] = {4, 5, 6, 7};`) ve `for` döngüleri kullanılır. LED matrisleri ve 7 segment karakter tablolarında ise satır-sütun verilerini saklamak için **iki boyutlu diziler (matrisler)** tercih edilir.',
        points: [
          '**Bellek Verimliliği:** Pin numaraları `0–255` aralığında olduğu için `byte` veya `const int` ile saklanarak SRAM korunur.',
          '**Tek Boyutlu Dizi:** `int pinler[4] = {4, 5, 6, 7};` tanımlanıp `for (int i = 0; i < 4; i++)` ile tek döngüde kontrol edilir.',
          '**2B Dizi (Matris):** `int desen[2][4] = {{1,0,1,0}, {0,1,0,1}};` şeklinde desen ve harita verilerini depolar.',
          '**`const` Sabitleri:** Pin numaralarının program içinde yanlışlıkla değiştirilmesini önler.'
        ],
        tip: 'Pin dizisi kullanırken dizinin son eleman indeksinin `elemanSayisi - 1` olduğunu unutma; bellek taşması mikrodenetleyicinin kilitlenmesine yol açabilir.',
        example: 'const int ledPinler[4] = {4, 5, 6, 7};\n\nvoid setup() {\n  for (int i = 0; i < 4; i++) {\n    pinMode(ledPinler[i], OUTPUT);\n  }\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  digitalWrite(4, HIGH);\n  Serial.println("Dizi LED sirasi: Pin 4-5-6-7 taraniyor");\n  delay(250);\n}',
        exampleOut: 'LED / Röle: AÇIK (HIGH)\nDizi LED sirasi: Pin 4-5-6-7 taraniyor',
        starter: 'int ledler[3] = {5, 6, 7};\n\nvoid setup() {\n  // for dongusuyle pinleri OUTPUT yap ve Serial.begin(9600) ekle\n}\n\nvoid loop() {\n  // Pin 5 LED\'ini yak ve dizi mesajini yazdir\n  delay(300);\n}',
        solution: 'int ledler[3] = {5, 6, 7};\n\nvoid setup() {\n  for (int i = 0; i < 3; i++) {\n    pinMode(ledler[i], OUTPUT);\n  }\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  digitalWrite(5, HIGH);\n  Serial.println("3 elemanli LED dizisi calisiyor");\n  delay(300);\n}',
        task: '`ledler[3] = {5, 6, 7}` dizisini `for` döngüsüyle `OUTPUT` olarak yapılandır, `digitalWrite(5, HIGH);` ile ilk LED’i yak ve `Serial.println("3 elemanli LED dizisi calisiyor");` çıktısını üret.',
        hint: '`setup()` içinde `for (int i = 0; i < 3; i++) { pinMode(ledler[i], OUTPUT); }` döngüsünü yaz.',
        check: {
          contains: ['ledler[', 'for', 'digitalWrite(5, HIGH)', 'Serial.println'],
          outContains: ['HIGH', '3 elemanli LED dizisi']
        },
        eval: [
          {
            q: '`int pinler[5] = {2, 4, 6, 8, 10};` dizisinde `pinler[3]` ifadesi hangi pin numarasını verir?',
            opts: ['8', '6', '4', '10'],
            ans: 0,
            exp: 'İndeks 0’dan başladığı için `pinler[0]=2`, `pinler[1]=4`, `pinler[2]=6`, `pinler[3]=8` olur.'
          },
          {
            q: 'Arduino UNO’nun 2 KB SRAM belleğini verimli kullanmak için `0–255` arası pozitif bir PWM veya pin değerini saklamada en az bellek tüketen tür hangisidir?',
            opts: ['long (4 bayt)', 'byte (1 bayt)', 'double (4/8 bayt)', 'String'],
            ans: 1,
            exp: '`byte` türü yalnızca 1 bayt yer kaplar ve `0–255` aralığındaki pin veya PWM değerleri için idealdir.'
          }
        ]
      },
      {
        unit: 'MİKRODENETLEYİCİ KART UYGULAMALARI',
        kazanim: 'Fonksiyonları geliştirilen programa uygun şekilde kullanır.',
        topics: [
          '7. Geliştirme Ortamında Fonksiyonların Kullanılması',
          '7.1. Geliştirme ortamında fonksiyonların kullanımı',
          '7.2. 7 Segment display devre elamanı',
          '7.3. Mikrodenetleyici Kart İle 7 Segment Display uygulamaları'
        ],
        mode: 'arduino',
        theory: 'Robot yazılımları büyüdükçe tüm komutları `loop()` içine yığmak kodun okunmasını ve bakımını imkânsız hâle getirir. **Fonksiyonlar**, tekrarlayan görevleri (`ileriGit()`, `dur()`, `rakamGoster(int sayi)` gibi) modüler bloklara ayırır. Özellikle **7 Segment Display** (a–g harfli 7 LED çubuğundan oluşan sayısal gösterge) uygulamalarında her rakam için hangi segmentlerin yanacağını ayrı bir fonksiyona almak, kod tekrarını büyük ölçüde azaltır ve projeyi düzenli kılar.',
        points: [
          '**7 Segment Yapısı:** `a, b, c, d, e, f, g` segmentleri ve isteğe bağlı nokta (`dp`) LED’inden oluşur; **Ortak Katot** (GND ortak, `HIGH` yakar) ve **Ortak Anot** (+5V ortak, `LOW` yakar) olmak üzere iki tiptir.',
          '**Parametreli Fonksiyon:** `void rakamGoster(int n)` fonksiyonu aldığı rakama göre ilgili segment pinlerini sürer.',
          '**Değer Döndüren Fonksiyon:** `int mesafeOlc()` gibi sensör okuyup sonucu `return` ile döndüren fonksiyonlar karar mantığını sadeleştirir.',
          '**Modüler Bakım:** Bir hareket veya segment pininde değişiklik gerektiğinde yalnızca ilgili fonksiyonu düzenlemek yeterlidir.'
        ],
        tip: '7 Segment Display’in ortak katot mu ortak anot mu olduğunu devreye takmadan önce multimetre veya 330 Ω dirençli test ile mutlaka doğrula.',
        example: 'void segmentBirGoster() {\n  // 7 Segment "1" rakami: b (pin 3) ve c (pin 4) segmentleri yanar\n  digitalWrite(3, HIGH);\n  digitalWrite(4, HIGH);\n  Serial.println("7 Segment Display: Rakam 1 gosteriliyor");\n}\n\nvoid setup() {\n  pinMode(3, OUTPUT);\n  pinMode(4, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  segmentBirGoster();\n  delay(1000);\n}',
        exampleOut: 'LED / Röle: AÇIK (HIGH)\n7 Segment Display: Rakam 1 gosteriliyor',
        starter: 'void rakamGoster() {\n  // Segment pin 2\'yi yak ve hangi rakamin gosterildigini yazdir\n}\n\nvoid setup() {\n  pinMode(2, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  rakamGoster();\n  delay(1000);\n}',
        solution: 'void rakamGoster() {\n  digitalWrite(2, HIGH);\n  digitalWrite(3, HIGH);\n  Serial.println("Fonksiyon cagrildi: 7 Segment aktif");\n}\n\nvoid setup() {\n  pinMode(2, OUTPUT);\n  pinMode(3, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  rakamGoster();\n  delay(1000);\n}',
        task: '`void rakamGoster()` fonksiyonu içinde Pin 2 ve Pin 3 segmentlerini `digitalWrite(..., HIGH);` ile yakıp `Serial.println("Fonksiyon cagrildi: 7 Segment aktif");` yazdır ve bu fonksiyonu `loop()` içinden çağır.',
        hint: 'Önce `void rakamGoster() { ... }` fonksiyonunu doldur, sonra `loop()` içinde `rakamGoster();` ile çağır.',
        check: {
          contains: ['void rakamGoster', 'digitalWrite(2, HIGH)', 'rakamGoster();', 'Serial.println'],
          outContains: ['HIGH', '7 Segment aktif']
        },
        eval: [
          {
            q: 'Ortak Katot (Common Cathode) bir 7 Segment Display’de istenen bir segment LED’ini yakmak için o segmente bağlı Arduino pinine hangi sinyal gönderilir?',
            opts: ['LOW (0V)', 'GND', 'HIGH (5V)', 'INPUT'],
            ans: 2,
            exp: 'Ortak katot display’de ortak bacak GND’ye bağlıdır; bu nedenle segmentlerin yanması için pinlere `HIGH` uygulanır.'
          },
          {
            q: 'Aşağıdakilerden hangisi Arduino programında kendi fonksiyonlarımızı yazmanın temel avantajlarından biridir?',
            opts: [
              'Kod tekrarını önleyip okunabilirliği, test edilebilirliği ve modülerliği artırmak',
              'Arduino’nun fiziksel pin sayısını artırmak',
              'USB kablosunu devre dışı bırakmak',
              'Direnç kullanımını ortadan kaldırmak'
            ],
            ans: 0,
            exp: 'Fonksiyonlar karmaşık görevleri anlamlı parçalara bölerek kodun yeniden kullanılmasını ve kolay hata ayıklanmasını sağlar.'
          }
        ]
      },
      {
        unit: 'MİKRODENETLEYİCİ KART UYGULAMALARI',
        kazanim: 'Ortam kütüphanelerini geliştirilen programa uygun şekilde kullanır.',
        topics: [
          '8. Ortam Kütüphaneleri',
          '8.1. Ortam kütüphanelerine erişim',
          '8.2. Uzaktan Kumanda İle RGB LED Uygulamaları',
          '8.3. Mikrodenetleyici IDE programında IRremote kütüphanesi kullanımı',
          '8.4. Uzaktan Kumanda İle 7 Segment Display Uygulaması',
          '8.5. Ultrasonik mesafe sensörü ve çalışma prensibi',
          '8.6. Ultrasonik mesafe sensörü uygulamaları',
          '8.7. LCD ekran elemanının kullanımı',
          '8.8. LCD ekran uygulaması',
          '8.9. LCD ile sıcaklık sensörü uygulaması'
        ],
        mode: 'arduino',
        theory: '**Kütüphaneler (`#include <...>`)**, karmaşık donanım protokollerini sıfırdan yazmadan hazır fonksiyonlarla yönetmemizi sağlayan kod paketleridir. Arduino IDE’deki **Library Manager** üzerinden kızılötesi kumanda için **`IRremote.h`**, 16×2 karakter ekranlar için **`LiquidCrystal.h` / `LiquidCrystal_I2C.h`**, servo kontrolü için **`Servo.h`** kütüphaneleri projeye dahil edilir. **HC-SR04 ultrasonik mesafe sensörü** ise `Trig` pininden 40 kHz ses dalgası gönderip `Echo` pininden dönüş süresini `pulseIn()` ile ölçerek `mesafe = (sure * 0.034) / 2` formülüyle santimetre cinsinden uzaklık hesaplar.',
        points: [
          '**Kütüphane Ekleme:** `#include <Servo.h>` veya `#include <LiquidCrystal_I2C.h>` dosyanın en üstüne yazılır.',
          '**HC-SR04 Mesafe Formülü:** Sesin havadaki hızı ~`0.034 cm/µs` olup gidiş-dönüş olduğu için `2`’ye bölünür: `(sure * 0.034) / 2`.',
          '**LCD 16×2 (I2C):** Yalnızca 2 veri pini (`SDA=A4`, `SCL=A5`) ile 2 satır × 16 karakter metin ve sıcaklık/mesafe verisi gösterir.',
          '**LCD ile Sıcaklık Sensörü Akışı (DHT11/DHT22 veya LM35):** Sensörden sıcaklık okunur (`dht.readTemperature()` veya LM35 için `(analogRead(A0) * 5.0 / 1023.0) * 100`), ardından `lcd.setCursor(0, 0); lcd.print("Sicaklik:");` ile I2C LCD’de canlı güncellenir.',
          '**IRremote Kütüphanesi:** Kızılötesi kumanda tuşlarının hex kodlarını çözerek RGB LED veya 7 segment ekranı uzaktan yönetir.'
        ],
        tip: 'I2C LCD ekranında yazı görünmüyorsa önce arka taraftaki mavi kontrast potansiyometresini ayarla ve I2C adresinin `0x27` veya `0x3F` olduğunu doğrula.',
        example: '#include <Servo.h>\nServo servo;\n\nvoid setup() {\n  servo.attach(9);\n  pinMode(12, OUTPUT); // HC-SR04 Trig\n  pinMode(11, INPUT);  // HC-SR04 Echo\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  int mesafeCm = 18;\n  if (mesafeCm < 20) {\n    servo.write(120);\n    digitalWrite(12, HIGH);\n    Serial.println("HC-SR04 Engel < 20cm -> Servo bariyer 120 derece");\n  }\n  delay(500);\n}',
        exampleOut: 'LED / Röle: AÇIK (HIGH)\nServo Açı: 120°\nHC-SR04 Engel < 20cm -> Servo bariyer 120 derece',
        starter: '#include <Servo.h>\nServo servo;\n\nvoid setup() {\n  servo.attach(9);\n  pinMode(13, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  // Kutuphane ile servo 60 dereceye donsun ve LCD/Serial mesafe raporu yazdirsin\n  delay(500);\n}',
        solution: '#include <Servo.h>\nServo servo;\n\nvoid setup() {\n  servo.attach(9);\n  pinMode(13, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  servo.write(60);\n  digitalWrite(13, HIGH);\n  Serial.println("LCD Rapor: Mesafe 15 cm | Sicaklik 23C");\n  delay(500);\n}',
        task: '`#include <Servo.h>` kütüphanesini dahil ederek servoyu `servo.write(60);` açısına konumlandır, Pin 13’ü `HIGH` yap ve `Serial.println("LCD Rapor: Mesafe 15 cm | Sicaklik 23C");` çıktısını üret.',
        hint: 'Dosyanın en üstünde `#include <Servo.h>` bulunmalı; `loop()` içinde `servo.write(60);` ve `Serial.println(...)` çağır.',
        check: {
          contains: ['#include', 'servo.write(60)', 'digitalWrite(13, HIGH)', 'Serial.println'],
          outContains: ['60°', 'HIGH', 'LCD Rapor']
        },
        eval: [
          {
            q: 'HC-SR04 ultrasonik mesafe sensöründe `Echo` pininden ölçülen mikrosaniye cinsinden süre neden `2`’ye bölünür?',
            opts: [
              'Ses dalgası engele gidip geri döndüğü için yalnızca tek yönlü mesafeyi bulmak amacıyla',
              'Sensörde iki adet LED olduğu için',
              'Arduino 2 Volt ile çalıştığı için',
              'Sıcaklığı ikiye katlamak için'
            ],
            ans: 0,
            exp: 'Ultrasonik darbe sensörden cisme gider ve yansıyarak geri gelir; ölçülen süre toplam gidiş-dönüş yoluna aittir.'
          },
          {
            q: 'Arduino projesine kızılötesi uzaktan kumanda kodlarını çözmek için hangi kütüphane eklenir?',
            opts: ['Audio.h', 'IRremote.h', 'EEPROM.h', 'Keyboard.h'],
            ans: 1,
            exp: '`IRremote` kütüphanesi kızılötesi alıcı (TSOP1838 vb.) üzerinden gelen kumanda sinyallerini çözmeye yarar.'
          },
          {
            q: 'HC-SR04 ultrasonik sensörde `pulseIn(echoPin, HIGH)` ölçümü `1000 µs` (mikrosaniye) döndürdüğünde `(sure * 0.034) / 2` formülüne göre engel kaç santimetre uzaktadır?',
            opts: ['34 cm', '17 cm', '68 cm', '5 cm'],
            ans: 1,
            exp: '`(1000 * 0.034) / 2 = 34 / 2 = 17 cm` hesaplanır.'
          }
        ]
      },
      {
        unit: 'ROBOT UYGULAMALARI',
        kazanim: 'Bireysel veya toplumsal soruna çözüm üreten özgün bir proje geliştirir.',
        topics: [
          '1. Özgün Proje Çalışması',
          '1.1. Eğitsel robot bileşenleri',
          '1.2. Robot gövdesi',
          '1.3. Motorlar',
          '1.4. Tekerlekler',
          '1.5. Motor Sürücüleri',
          '1.6. Mesafe sensörü',
          '1.7. Çizgi izleme sensörü',
          '1.8. IR alıcıları',
          '1.9. Enerji kaynağı',
          '1.10. Eğitsel robotun devre şeması',
          '1.11. Eğitsel robotun montajı',
          '1.12. Eğitsel robotun programlanması'
        ],
        mode: 'arduino',
        theory: 'Özgün bir robotik proje geliştirme süreci **problem analizi**, **bileşen ve enerji bütçesi planlama**, **devre şeması çizimi**, **mekanik montaj** ve **algoritma kodlama** aşamalarından oluşur. Tekerlekli bir eğitsel robotta şasi, redüktörlü DC motorlar, **L298N / L293D motor sürücü** (yön için `IN1–IN4`, hız için PWM `ENA/ENB`), **HC-SR04** mesafe ve **TCRT5000** çizgi sensörleri ile yeterli akım sağlayan **Li-ion / LiPo pil paketi** uyumlu biçimde birleştirilir. Tüm alt modüllerin **ortak toprak (`GND`)** hattında birleşmesi kararlı çalışmanın şartıdır.',
        points: [
          '**L298N H-Köprüsü:** Motorların ileri/geri dönüş yönünü `IN1-IN4` pinleriyle, dönüş hızını `ENA/ENB` PWM pinleriyle kontrol eder.',
          '**Sensör Birleştirme:** Mesafe sensörü çarpışmayı önlerken, kızılötesi çizgi sensörleri (siyah soğurur, beyaz yansıtır) rota takibi sağlar.',
          '**Enerji Kaynağı & Ortak GND:** Motorlar ve Arduino farklı kaynaklardan beslense bile `GND` hatları mutlaka birleştirilmelidir.',
          '**Mühendislik Döngüsü:** Devre şeması doğrulanır → mekanik ağırlık merkezi dengelenir → modüller tek tek test edilip entegre edilir.'
        ],
        tip: 'Robot montajından önce motorların ileri komutunda gerçekten aynı yönde döndüğünü test et; ters dönen motorun sürücüdeki iki kablosunu yer değiştirmek yeterlidir.',
        example: '#include <Servo.h>\nServo servo;\n\nvoid setup() {\n  pinMode(5, OUTPUT); // ENA PWM Hiz\n  pinMode(8, OUTPUT); // IN1 Ileri Yon\n  servo.attach(9);    // Ultrasonik Tarama Servosu\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  servo.write(90);\n  digitalWrite(8, HIGH);\n  analogWrite(5, 200);\n  Serial.println("Otonom Robot: Ileri hareket (%78 hiz, tarama 90 derece)");\n  delay(500);\n}',
        exampleOut: 'LED / Röle: AÇIK (HIGH)\nPWM Pin 5: 200/255 (%78)\nServo Açı: 90°\nOtonom Robot: Ileri hareket (%78 hiz, tarama 90 derece)',
        starter: '#include <Servo.h>\nServo servo;\n\nvoid setup() {\n  pinMode(5, OUTPUT);\n  pinMode(8, OUTPUT);\n  servo.attach(9);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  // Motor hizini PWM 180 yap, IN1 (Pin 8) HIGH yap, servoyu 90 dereceye ayarla\n  delay(400);\n}',
        solution: '#include <Servo.h>\nServo servo;\n\nvoid setup() {\n  pinMode(5, OUTPUT);\n  pinMode(8, OUTPUT);\n  servo.attach(9);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  digitalWrite(8, HIGH);\n  analogWrite(5, 180);\n  servo.write(90);\n  Serial.println("Proje Robotu: Guvenli rota takibi aktif");\n  delay(400);\n}',
        task: 'Özgün otonom robot projesinde yön pinini `digitalWrite(8, HIGH);`, motor hızını `analogWrite(5, 180);`, tarama servosunu `servo.write(90);` olarak ayarla ve `Serial.println("Proje Robotu: Guvenli rota takibi aktif");` yazdır.',
        hint: '`digitalWrite(8, HIGH);`, `analogWrite(5, 180);`, `servo.write(90);` ve `Serial.println(...)` satırlarının tümünü `loop()` içinde kullan.',
        check: {
          contains: ['digitalWrite(8, HIGH)', 'analogWrite(5, 180)', 'servo.write(90)', 'Serial.println'],
          outContains: ['HIGH', '180/255', '90°', 'Proje Robotu']
        },
        eval: [
          {
            q: 'Tekerlekli bir Arduino robotunda DC motorların hem dönüş yönünü hem de hızını kontrol etmek için kullanılan ara devre elemanı hangisidir?',
            opts: [
              '7 Segment Display',
              'LDR Işık Sensörü',
              'Motor Sürücü (L298N / L293D H-Köprüsü)',
              'Pasif Buzzer'
            ],
            ans: 2,
            exp: 'H-Köprüsü tabanlı motor sürücüler Arduino’nun düşük akımlı kontrol sinyalleriyle yüksek akımlı DC motorları ileri/geri ve PWM hız kontrolüyle sürer.'
          },
          {
            q: 'Arduino ve motor sürücü ayrı pillerle beslendiğinde sinyallerin doğru referansla iletilebilmesi için hangi bağlantı zorunludur?',
            opts: [
              'İki sistemin GND (Toprak / Eksi) hatlarının ortak bağlanması',
              'İki pilin artı uçlarının kısa devre edilmesi',
              'USB kablosunun kesilmesi',
              'Sadece `A5` pininin bağlanması'
            ],
            ans: 0,
            exp: 'Ortak `GND` bağlantısı olmadan kontrol sinyalleri için ortak gerilim referansı oluşmaz ve motor sürücü tepki vermez veya kararsız çalışır.'
          },
          {
            q: 'L298N motor sürücüde bir DC motorun dönüş yönünü tersine çevirmek ve hızını yarıya indirmek için hangi iki işlem birlikte yapılır?',
            opts: [
              '`IN1`/`IN2` pinlerinin `HIGH`/`LOW` durumları yer değiştirilir ve `ENA` PWM pinine ~`128` değeri gönderilir.',
              'Sadece `GND` kablosu çıkarılır.',
              '`ENA` pinine `0` gönderilir.',
              'Arduino sıfırlama (Reset) tuşuna basılı tutulur.'
            ],
            ans: 0,
            exp: 'H-Köprüsünde yön `IN1`/`IN2` lojik kombinasyonuyla, hız ise `ENA` pinine uygulanan `0–255` PWM sinyaliyle kontrol edilir.'
          }
        ]
      },
      {
        unit: 'ROBOT UYGULAMALARI',
        kazanim: 'Proje sunumu yapar.',
        topics: [
          '2. Projenin Sunumu',
          '2.1. Eğitsel robotun uzaktan kumanda ile kontrolü',
          '2.2. Uygulamanın çalıştırılması ve sunumu',
          '2.3. Eğitsel robot ile engelden kaçma uygulaması',
          '2.4. Engelden kaçan robotun çalıştırılması ve sunumu',
          '2.5. Eğitsel robot ile çizgi izleme uygulaması',
          '2.6. Çizgi izleyen robotun çalıştırılması ve sunumu',
          '2.7. Eğitsel robotun Bluetooth ile kontrolü uygulaması',
          '2.8. Uygulamanın çalıştırılması ve sunumu'
        ],
        mode: 'arduino',
        theory: 'Geliştirilen eğitsel robot projesi; **uzaktan kumanda (IR)**, **engelden kaçma (HC-SR04 + Servo)**, **çizgi izleme (kızılötesi sensör dizisi)** veya **Bluetooth (`HC-05/HC-06` + mobil uygulama)** senaryolarından biriyle canlı çalıştırılarak sunulur. Etkili bir teknik sunumda projenin çözdüğü problem, donanım blok şeması, algoritma akışı, test/kalibrasyon bulguları ve canlı demo sırasıyla aktarılır. Sunum öncesinde batarya doluluğu, sensör eşik kalibrasyonu (ortam ışığı etkisi) ve kablosuz bağlantı eşleşmesi mutlaka kontrol edilir.',
        points: [
          '**Engelden Kaçma Algoritması:** Mesafe eşiğinin altına inildiğinde dur → servo ile sağ/sol tarama yap → açık yöne dön → ilerle.',
          '**Çizgi İzleme Mantığı:** Sol sensör siyahı görürse sola, sağ sensör siyahı görürse sağa düzeltme yaparak hat üzerinde kalır.',
          '**Bluetooth Kontrol (`HC-05`):** Mobilden gelen `F` (ileri), `B` (geri), `L` (sol), `R` (sağ), `S` (dur) karakterleri seri porttan okunur.',
          '**Canlı Demo Hazırlığı:** Yedek pil, kalibre edilmiş sensör eşikleri ve seri port telemetri çıktısı sunum güvenilirliğini artırır.'
        ],
        tip: 'Çizgi izleyen robot sunumunda salon ışığı atölyeden farklı olabilir; sunumdan 5 dakika önce pist üzerinde sensör eşik testini mutlaka yinele.',
        example: '#include <Servo.h>\nServo servo;\n\nvoid setup() {\n  pinMode(6, OUTPUT);  // Motor PWM\n  pinMode(13, OUTPUT); // Bluetooth/Demo Durum LED\n  servo.attach(9);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  digitalWrite(13, HIGH);\n  analogWrite(6, 190);\n  servo.write(45);\n  Serial.println("Demo Modu: Engelden kacis - Saga 45 derece donus (%75 hiz)");\n  delay(500);\n}',
        exampleOut: 'LED / Röle: AÇIK (HIGH)\nPWM Pin 6: 190/255 (%75)\nServo Açı: 45°\nDemo Modu: Engelden kacis - Saga 45 derece donus (%75 hiz)',
        starter: '#include <Servo.h>\nServo servo;\n\nvoid setup() {\n  pinMode(6, OUTPUT);\n  pinMode(13, OUTPUT);\n  servo.attach(9);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  // Sunum demosu: LED HIGH, motor PWM 150, servo 120 derece ve Bluetooth/demo raporu\n  delay(500);\n}',
        solution: '#include <Servo.h>\nServo servo;\n\nvoid setup() {\n  pinMode(6, OUTPUT);\n  pinMode(13, OUTPUT);\n  servo.attach(9);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  digitalWrite(13, HIGH);\n  analogWrite(6, 150);\n  servo.write(120);\n  Serial.println("Sunum Demosu: Bluetooth kontrol ve otonom kacinma basarili");\n  delay(500);\n}',
        task: 'Proje sunumu canlı demo kodunda durum LED’ini `digitalWrite(13, HIGH);`, motor hızını `analogWrite(6, 150);`, tarama servosunu `servo.write(120);` yap ve `Serial.println("Sunum Demosu: Bluetooth kontrol ve otonom kacinma basarili");` çıktısını üret.',
        hint: 'Üç donanım komutunu (`digitalWrite(13, HIGH)`, `analogWrite(6, 150)`, `servo.write(120)`) ve `Serial.println(...)` mesajını `loop()` içine ekle.',
        check: {
          contains: ['digitalWrite(13, HIGH)', 'analogWrite(6, 150)', 'servo.write(120)', 'Serial.println'],
          outContains: ['HIGH', '150/255', '120°', 'Sunum Demosu']
        },
        eval: [
          {
            q: 'HC-05 Bluetooth modülü ile telefondan kontrol edilen bir robotta mobil uygulamanın gönderdiği yön komutları (`F`, `B`, `L`, `R`) Arduino tarafından hangi arayüzle okunur?',
            opts: [
              'Analog PWM çıkışı (`analogWrite`)',
              'Seri haberleşme (UART — `Serial.read()` / `SoftwareSerial`)',
              'Sadece Reset düğmesi',
              '7 Segment Display pinleri'
            ],
            ans: 1,
            exp: 'HC-05/HC-06 Bluetooth modülleri Arduino ile RX/TX seri haberleşme (UART) üzerinden veri alışverişi yapar.'
          },
          {
            q: 'İki kızılötesi sensörlü çizgi izleyen bir robot siyah çizginin sağına doğru kaymaya başladığında (sol sensör siyahı gördüğünde) hangi manevrayı yapmalıdır?',
            opts: [
              'Sol motoru yavaşlatıp/durdurup sağ motoru sürerek sola dönmelidir.',
              'Her iki motoru tamamen kapatmalıdır.',
              'Yalnızca Buzzer çalmalıdır.',
              'Hızı maksimuma çıkarıp düz gitmelidir.'
            ],
            ans: 0,
            exp: 'Sol tekerlek yavaşlayıp sağ tekerlek ileri döndüğünde robot sola yönelerek tekrar çizginin üzerine hizalanır.'
          },
          {
            q: 'Engelden kaçan otonom bir robotun canlı sunumunda `HC-SR04` önündeki engeli `15 cm` olarak ölçtüğünde en güvenli karar akışı hangisidir?',
            opts: [
              'Motorları durdur → servo ile sağ/sol mesafeleri ölç → daha açık yöne dön → ilerlemeye devam et.',
              'Hızı maksimuma çıkarıp doğrudan engelin üzerine git.',
              'Tüm sensörleri kapatıp sonsuz `delay()` döngüsüne gir.',
              'Yalnızca Bluetooth adını değiştir.'
            ],
            ans: 0,
            exp: 'Önce durma, ardından çevre taraması yaparak engelsiz tarafa yönelme çarpışmasız otonom kaçınma algoritmasının temelidir.'
          }
        ]
      }
    ]
  }
);
