// LittleCode — 9. Sınıf Mesleki Dersler Verisi (4 Ders, 24 Öğrenme Birimi, 172 Kazanım)
(function () {
  window.MESLEKI_COURSES = window.MESLEKI_COURSES || [];

  window.MESLEKI_COURSES.push(
    // ==================== 1. PROGRAMLAMA TEMELLERİ (26 KAZANIM) ====================
    {
      id: 'programlama-temelleri',
      title: 'Programlama Temelleri',
      grade: '9. Sınıf',
      hours: '4 Saat/Hafta',
      icon: '🐍',
      color: '#2563eb',
      defaultMode: 'python',
      desc: 'Problem çözme, algoritma ve akış şemalarından başlayarak Python ile veri yapıları, karar/döngü yapıları, fonksiyonlar, metin/tarih işlemleri, hata yakalama ve dosya yönetimi.',
      items: [
        // 1
        {
          unit: 'PROBLEM ÇÖZME VE ALGORİTMALAR',
          kazanim: 'Problem çözme sürecindeki temel kavramları açıklar.',
          topics: [
            '1. PROBLEM ÇÖZME VE ALGORİTMALAR',
            '1.1. Problem Çözme ve Temel Kavramlar',
            '1.1.1. Problem',
            '1.1.2. Problem Çözme Süreci'
          ],
          mode: 'python',
          theory: '**Problem**, mevcut durum ile ulaşılması hedeflenen durum arasındaki farktır. Bilgisayar destekli problem çözme süreci; problemi doğru anlama ve sınırlarını belirleme, **girdi–işlem–çıktı (IPO)** bileşenlerini netleştirme, çözüm algoritmasını planlama, uygun programlama diliyle kodlama ve farklı test verileriyle doğrulama aşamalarından oluşur. Örneğin bir sınıftaki öğrencilerin sınav notlarını alıp ortalamasını hesaplayan bir yazılımda notlar girdi, toplama ve bölme adımları işlem, elde edilen ortalama ise çıktıdır. Her adımın baştan açıkça tanımlanması hatasız ve bakımı kolay yazılım üretmenin temelidir.',
          points: [
            '**Girdi (Input):** Problemin çözümü için kullanıcıdan, dosyadan veya sensörden alınan ham verilerdir (ör. üç sınav notu).',
            '**İşlem (Process):** Girdiler üzerinde gerçekleştirilen matematiksel hesaplama, karşılaştırma ve veri dönüştürme adımlarıdır.',
            '**Çıktı (Output):** İşlem sonunda ekrana, dosyaya veya başka bir sisteme aktarılan anlamlı sonuçtur.',
            '**Test ve Doğrulama:** Çözüm yalnızca normal verilerle değil, sıfır veya uç sınır değerleriyle de sınanarak doğrulanmalıdır.'
          ],
          tip: 'Kod yazmadan önce kâğıt üzerinde Girdi → İşlem → Çıktı tablosu çıkarmak mantık hatalarını yarı yarıya azaltır.',
          example: '# Girdi -> Islem -> Cikti (IPO) modeli\nsinav1 = 78\nsinav2 = 92\nortalama = (sinav1 + sinav2) / 2\nprint("Ortalama:", ortalama)',
          exampleOut: 'Ortalama: 85',
          starter: '# Uc dersin not ortalamasini hesaplayip yazdir\nnot1 = 70\nnot2 = 80\nnot3 = 90\n',
          solution: 'not1 = 70\nnot2 = 80\nnot3 = 90\nortalama = (not1 + not2 + not3) / 3\nprint("Ortalama:", ortalama)',
          task: 'Verilen `not1`, `not2` ve `not3` girdilerinin ortalamasını `ortalama` değişkeninde hesaplayıp `print` ile ekrana yazdır.',
          hint: 'Üç notu parantez içinde toplayıp 3\'e böl: `ortalama = (not1 + not2 + not3) / 3`',
          check: { contains: ['ortalama', 'print'], outContains: ['80'] },
          eval: [
            {
              q: 'Problem çözme sürecinin ilk ve en kritik adımı aşağıdakilerden hangisidir?',
              opts: ['Hemen kod yazmaya başlamak', 'Problemi doğru anlamak ve sınırlarını tanımlamak', 'Programın renk temasını seçmek', 'Dosyayı yedeklemek'],
              ans: 1,
              exp: 'Problem net anlaşılmadan tasarlanan çözümler yanlış sonuçlar üretir; bu yüzden ilk adım analistlik ve tanımlamadır.'
            },
            {
              q: 'Bir öğrencinin sınav notlarını alıp ortalamasını hesaplayarak ekranda gösteren yazılımda "sınav notları" hangi bileşendir?',
              opts: ['Çıktı', 'İşlem', 'Girdi', 'Derleyici'],
              ans: 2,
              exp: 'Sisteme dışarıdan verilen ham veriler girdi (input) olarak adlandırılır.'
            }
          ]
        },
        // 2
        {
          unit: 'PROBLEM ÇÖZME VE ALGORİTMALAR',
          kazanim: 'Problem türlerini açıklar.',
          topics: [
            '1.2. Problem Çözmede Temel İşlemler',
            '1.2.1. Aritmetiksel Operatörler',
            '1.2.2. Karşılaştırma Operatörleri',
            '1.2.3. Mantıksal Operatörler',
            '1.2.4. İşlem Önceliği'
          ],
          mode: 'python',
          theory: 'Bilişim problemleri; **hesaplama**, **karşılaştırma/karar**, **sıralama** ve **arama** gibi temel türlere ayrılır. Bu problemlerin çözümünde aritmetik (`+`, `-`, `*`, `/`, `//`, `%`, `**`), karşılaştırma (`==`, `!=`, `<`, `>`, `<=`, `>=`) ve mantıksal (`not`, `and`, `or`) operatörler kullanılır. Python\'da `/` her zaman ondalıklı bölme (`7 / 2 = 3.5`), `//` tam kısım bölme (`7 // 2 = 3`), `%` bölmeden kalan mod (`7 % 2 = 1`) ve `**` üs alma (`2 ** 3 = 8`) yapar. Doğru sonuç için hem aritmetik hem de mantıksal **işlem önceliği** (`()` → `**` → `* / // %` → `+ -` → karşılaştırmalar → `not` → `and` → `or`) titizlikle gözetilmelidir.',
          points: [
            '**`/` vs `//` ve `%` Farkı:** `17 / 5` sonucu `3.4` (`float`), `17 // 5` tam bölüm `3`, `17 % 5` ise kalan `2` döndürür; `**` üs alır (`3 ** 2 = 9`).',
            '**Aritmetik Öncelik Sırası:** Parantez `()` → Üs `**` → Çarpma/Bölme/Mod `* / // %` → Toplama/Çıkarma `+ -`.',
            '**Karşılaştırma Operatörleri:** `==`, `!=`, `<`, `<=`, `>`, `>=` operatörleri daima `True` veya `False` mantıksal sonucu üretir.',
            '**Mantıksal Öncelik (`not` → `and` → `or`):** Örneğin `True or False and False` ifadesinde önce `and` hesaplandığı için sonuç `True` olur; tereddütte parantez kullanılmalıdır.'
          ],
          tip: 'Karmaşık formüllerde işlem önceliğini tahmin etmek yerine parantez kullanmak kodu hem güvenli hem okunabilir yapar.',
          example: 'sonuc = (10 + 5) * 2 - 4 ** 2\ngecer_mi = sonuc >= 10 and sonuc < 20\nprint("Sonuc:", sonuc)\nprint("Aralikta mi:", gecer_mi)',
          exampleOut: 'Sonuc: 14\nAralikta mi: True',
          starter: '# KDV dahil fiyati hesapla ve 200 TL ustunde mi kontrol et\nfiyat = 180\nkdv_orani = 0.20\n',
          solution: 'fiyat = 180\nkdv_orani = 0.20\ntoplam = fiyat + fiyat * kdv_orani\nustunde = toplam > 200\nprint("Toplam:", toplam)\nprint("200 ustu:", ustunde)',
          task: '`fiyat` değerine `%20` KDV ekleyerek `toplam` fiyatını hesapla ve `200` TL\'den büyük olup olmadığını karşılaştırma operatörü ile yazdır.',
          hint: '`toplam = fiyat + fiyat * kdv_orani` ve `toplam > 200` ifadelerini kullan.',
          check: { contains: ['*', '>'], outContains: ['216', 'true'] },
          eval: [
            {
              q: 'Python\'da `3 + 4 * 2 ** 2` işleminin sonucu kaçtır?',
              opts: ['28', '19', '196', '14'],
              ans: 1,
              exp: 'Önce üs alınır (`2 ** 2 = 4`), sonra çarpma (`4 * 4 = 16`), en son toplama (`3 + 16 = 19`) yapılır.'
            },
            {
              q: 'Hem `notu >= 50` hem de `devamsizlik < 10` şartının aynı anda sağlanması için hangi mantıksal operatör kullanılır?',
              opts: ['or', 'not', 'and', '%'],
              ans: 2,
              exp: '`and` operatörü yalnızca iki koşul da `True` olduğunda `True` döndürür.'
            },
            {
              q: 'Python\'da `15 / 4`, `15 // 4` ve `15 % 4` işlemlerinin sonuçları sırasıyla hangi seçenekte doğru verilmiştir?',
              opts: ['3, 3.75 ve 3', '3.75, 3 ve 3', '3.75, 4 ve 1', '4, 3 ve 2'],
              ans: 1,
              exp: '`/` ondalıklı bölme (`3.75`), `//` tam sayı bölmesi (`3`), `%` ise bölümünden kalanı (`15 - 12 = 3`) verir.'
            }
          ]
        },
        // 3
        {
          unit: 'PROBLEM ÇÖZME VE ALGORİTMALAR',
          kazanim: 'Verilen problem için uygun teknikleri kullanarak çözüm bulur.',
          topics: [
            '1.2. Problem Çözmede Temel İşlemler',
            '1.2.1. Aritmetiksel Operatörler',
            '1.2.2. Karşılaştırma Operatörleri',
            '1.2.3. Mantıksal Operatörler',
            '1.2.4. İşlem Önceliği'
          ],
          mode: 'python',
          theory: 'Karmaşık problemleri sistematik biçimde çözmek için **ayrıştırma / parçala-fethet (alt problemlere bölme)**, **örüntü tanıma**, **soyutlama** ve **deneme-doğrulama** gibi bilişimsel düşünme teknikleri uygulanır. Örneğin toplam saniye değerini saat, dakika ve saniyeye dönüştürürken ya da bir ücretin para üstünü banknotlara ayırırken tam bölme (`//`) ve mod alma (`%`) operatörleri problemi küçük, bağımsız hesap adımlarına böler. Bu yaklaşım hem hata olasılığını düşürür hem de çözümün farklı verilere uyarlanmasını kolaylaştırır.',
          points: [
            '**Ayrıştırma (Alt Problemlere Bölme):** Büyük bir problemi bağımsız, kolay çözülebilir ve test edilebilir parçalara ayırır.',
            '**Örüntü Tanıma ve Soyutlama:** Benzer hesaplama kalıplarını fark edip gereksiz ayrıntıları ayıklayarak genel formüle ulaşmayı sağlar.',
            '**Tam Bölme (`//`) ve Mod (`%`):** Zaman dönüşümü, para üstü ve basamak ayrıştırma problemlerinde kilit araçlardır.',
            '**Sınır Değer Doğrulaması:** Bulunan çözüm yalnızca ortalama değerlerle değil `0`, küçük veya büyük sınır sayılarla da test edilmelidir.'
          ],
          tip: 'Bir sayının son basamağı `sayi % 10`, son basamağı atılmış hâli ise `sayi // 10` ile bulunur.',
          example: '# 135 dakikayi saat ve dakikaya ayirma\ntoplam_dk = 135\nsaat = toplam_dk // 60\ndakika = toplam_dk % 60\nprint(f"{saat} saat {dakika} dakika")',
          exampleOut: '2 saat 15 dakika',
          starter: '# 375 saniyeyi dakika ve kalan saniye olarak ayir\ntoplam_sn = 375\n',
          solution: 'toplam_sn = 375\ndakika = toplam_sn // 60\nkalan_sn = toplam_sn % 60\nprint(f"{dakika} dk {kalan_sn} sn")',
          task: '`375` saniyeyi `//` ve `%` operatörleriyle dakika ve kalan saniye olarak hesaplayıp ekrana yazdır.',
          hint: '`dakika = toplam_sn // 60` ve `kalan_sn = toplam_sn % 60` işlemlerini yap.',
          check: { contains: ['//', '%'], outContains: ['6', '15'] },
          eval: [
            {
              q: 'Büyük bir problemi daha küçük ve yönetilebilir parçalara ayırma tekniğine ne ad verilir?',
              opts: ['Soyutlama', 'Ayrıştırma (Parçala-Fethet)', 'Derleme', 'Şifreleme'],
              ans: 1,
              exp: 'Ayrıştırma (decomposition), karmaşık problemleri küçük alt problemlere bölerek çözmeyi kolaylaştırır.'
            },
            {
              q: '`250 // 60` ve `250 % 60` işlemlerinin sonuçları sırasıyla nedir?',
              opts: ['4 ve 10', '4 ve 40', '5 ve 10', '3 ve 70'],
              ans: 0,
              exp: '250 içinde 60 tam 4 kez vardır (240); kalan ise 250 - 240 = 10 olur.'
            }
          ]
        },
        // 4
        {
          unit: 'PROBLEM ÇÖZME VE ALGORİTMALAR',
          kazanim: 'Verilen problemi çözmek üzere farklı algoritmalar tasarlar.',
          topics: [
            '1.3. Algoritmalar',
            '1.3.1. Sözde Kod (Pseudo-code)',
            '1.3.2. Problem Çözmede Algoritma Hataları'
          ],
          mode: 'python',
          theory: '**Algoritma**, bir problemin çözümü için belirlenmiş, başlangıcı ve sonu olan, sıralı, kesin ve sonlu adımlar kümesidir. Aynı problem için birden fazla algoritma tasarlanabilir: örneğin `1`\'den `n`\'e kadar tam sayıların toplamı hem `n` adım süren bir döngüyle hem de tek adımda çalışan Gauss formülü (`n * (n + 1) // 2`) ile hesaplanabilir. **Sözde kod (pseudo-code)** ise algoritmayı herhangi bir programlama dilinin sözdizimine bağlı kalmadan, adım adım ve insan diline yakın anlaşılır ifadelerle belgelemeyi sağlar.',
          points: [
            '**Kesinlik ve Sonluluk:** Her adım tek bir anlama gelmeli ve algoritma mutlaka sınırlı adımda tamamlanmalıdır.',
            '**Dilden Bağımsızlık:** Tasarlanan bir algoritma Python, C#, Java veya C++ dillerinden herhangi birine kolayca aktarılabilir.',
            '**Zaman/Adım Verimliliği:** Aynı sonucu üreten algoritmalardan daha az işlem ve bellek kullananı büyük verilerde çok daha hızlı çalışır.',
            '**Sözde Kod (Pseudo-code):** `BAŞLA`, `OKU`, `EĞER ... İSE`, `YAZ`, `BİTİR` yapılarıyla kodlama öncesi mantığı netleştirir.'
          ],
          tip: 'Önce çalışan en sade algoritmayı kur, ardından adım sayısını azaltan daha verimli bir algoritma tasarlayıp karşılaştır.',
          example: '# 1..100 toplami icin iki farkli algoritma\nn = 100\ntoplam_dongu = 0\nfor i in range(1, n + 1):\n  toplam_dongu += i\ntoplam_formul = n * (n + 1) // 2\nprint("Dongu:", toplam_dongu, "Formul:", toplam_formul)',
          exampleOut: 'Dongu: 5050 Formul: 5050',
          starter: '# 1..50 arasi sayilarin toplamini Gauss formulu ile hesapla\nn = 50\n',
          solution: 'n = 50\ntoplam = n * (n + 1) // 2\nprint("Toplam:", toplam)',
          task: '`n = 50` için `1`\'den `n`\'e kadar olan sayıların toplamını `n * (n + 1) // 2` formülüyle hesaplayıp yazdır.',
          hint: '`toplam = n * (n + 1) // 2` satırını yazıp `print` ile ekrana ver.',
          check: { contains: ['n', 'print'], outContains: ['1275'] },
          eval: [
            {
              q: 'Aşağıdakilerden hangisi iyi bir algoritmanın temel özelliklerinden biri DEĞİLDİR?',
              opts: ['Sonlu sayıda adımda bitmesi', 'Adımların açık ve kesin olması', 'Sadece tek bir programlama diline bağımlı olması', 'En az bir çıktı üretmesi'],
              ans: 2,
              exp: 'Algoritmalar programlama dilinden bağımsızdır; aynı algoritma Python, C# veya Java ile kodlanabilir.'
            },
            {
              q: 'Algoritmayı günlük konuşma diline yakın, kodlamaya hazır ifadelerle yazma yöntemine ne denir?',
              opts: ['Makine kodu', 'Sözde kod (Pseudo-code)', 'Derleyici hatası', 'Veritabanı şeması'],
              ans: 1,
              exp: 'Sözde kod, programlama dili sözdizimine takılmadan algoritma mantığını adım adım yazmayı sağlar.'
            },
            {
              q: '1\'den 1.000.000\'a kadar olan sayıların toplamını hesaplamada `n * (n + 1) // 2` formülünün `for` döngüsüne göre temel üstünlüğü nedir?',
              opts: [
                'Yalnızca çift sayılarda çalışması',
                'Döngü gibi 1 milyon adım yerine sabit tek hesaplama adımında çok daha hızlı sonuç üretmesi',
                'Daha fazla bellek tüketmesi',
                'Sadece Python dilinde yazılabilmesi'
              ],
              ans: 1,
              exp: 'Gauss toplam formülü `n` ne kadar büyürse büyüsün sabit sayıda işlemle (`O(1)`) sonucu bulduğu için döngüden (`O(n)`) çok daha verimlidir.'
            }
          ]
        },
        // 5
        {
          unit: 'PROBLEM ÇÖZME VE ALGORİTMALAR',
          kazanim: 'Algoritmanın hatalarını giderir.',
          topics: [
            '1.3. Algoritmalar',
            '1.3.1. Sözde Kod (Pseudo-code)',
            '1.3.2. Problem Çözmede Algoritma Hataları'
          ],
          mode: 'python',
          theory: 'Algoritma ve programlarda üç temel hata türü görülür: **sözdizimi (syntax)** hataları derleme/çalıştırma öncesi yakalanır, **çalışma zamanı (runtime)** hataları program yürütülürken (ör. sıfıra bölme) oluşur, **mantık (logic)** hatalarında ise program hiç hata vermeden çalışır ancak yanlış adım sırası, eksik parantez veya hatalı koşul nedeniyle yanlış sonuç üretir. Örneğin ortalama hesabında `(a + b) / 2` yerine `a + b / 2` yazmak tipik bir mantık hatasıdır; bu hatalar **masa başı izleme tablosu (dry run)** ve ara çıktı kontrolüyle bulunup giderilir.',
          points: [
            '**Mantık Hatası:** Çevre yerine alan hesaplamak, parantez unutmak veya `<` yerine `<=` yazmak gibi yanlış sonuç üreten hatalardır.',
            '**Sonsuz Döngü Hatası:** Döngü kontrol değişkeninin güncellenmemesi veya bitiş koşuluna hiç ulaşılmaması algoritmanın sonlanmasını engeller.',
            '**Masa Başı Testi (Dry Run):** Değişkenlerin her satırdaki değerini kâğıt üzerinde tablo hâlinde takip ederek hata noktası tespit edilir.',
            '**Sınır ve Uç Değer Testi:** Algoritmayı yalnızca tek bir örnekle değil `0`, negatif ve eşitlik sınırlarıyla test etmek gizli hataları ortaya çıkarır.'
          ],
          tip: 'Beklenmedik sonuç gördüğünde ara değişkenleri `print` ile yazdırarak hatanın hangi adımda başladığını kolayca yakalarsın.',
          example: '# Hatali: ortalama = a + b / 2 (once b/2 yapilir)\n# Duzeltilmis algoritma:\na = 80\nb = 100\nortalama = (a + b) / 2\nprint("Dogru ortalama:", ortalama)',
          exampleOut: 'Dogru ortalama: 90',
          starter: '# Bu kodda dikdortgen cevresi yanlis hesaplaniyor. Hatayi duzelt!\nkisa = 6\nuzun = 10\ncevre = kisa + uzun\nprint("Cevre:", cevre)',
          solution: 'kisa = 6\nuzun = 10\ncevre = 2 * (kisa + uzun)\nprint("Cevre:", cevre)',
          task: 'Dikdörtgenin çevresini yanlış hesaplayan (`kisa + uzun`) algoritmadaki mantık hatasını `2 * (kisa + uzun)` olacak şekilde düzelt.',
          hint: 'Dikdörtgenin çevresi iki kısa ve iki uzun kenarın toplamıdır: `2 * (kisa + uzun)`.',
          check: { contains: ['2', 'kisa', 'uzun'], outContains: ['32'] },
          eval: [
            {
              q: 'Program hata mesajı vermeden çalışıyor ancak beklenen sonucu yanlış hesaplıyorsa bu hangi tür hatadır?',
              opts: ['Sözdizimi (Syntax) hatası', 'Mantık (Logic) hatası', 'Donanım arızası', 'Kurulum hatası'],
              ans: 1,
              exp: 'Mantık hataları sözdizimi kurallarını ihlal etmez; bu yüzden program çalışır ama yanlış sonuç üretir.'
            },
            {
              q: 'Bir `while` döngüsünde sayaç değişkenini artırmayı unutmak hangi algoritma hatasına yol açar?',
              opts: ['Sıfıra bölme', 'Sonsuz döngü', 'Tip uyuşmazlığı', 'Dosya bulunamadı'],
              ans: 1,
              exp: 'Koşul hiç `False` olmayacağından döngü sonlanmaz ve sonsuz döngü oluşur.'
            }
          ]
        },
        // 6
        {
          unit: 'PROBLEM ÇÖZME VE ALGORİTMALAR',
          kazanim: 'Verilen problemin çözümüne uygun akış şemaları oluşturur.',
          topics: [
            '1.4. Akış Diyagramları',
            '1.4.1. Flowcart (Akış Diyagramı) Hazırlama Programının Kurulumu',
            '1.4.2. Doğrusal Akış Şeması Örnekleri',
            '1.4.3. Karar İfadeleri Kullanılarak Hazırlanan Akış Şeması Örnekleri',
            '1.4.4. Döngüler Kullanılarak Hazırlanan Akış Şeması Örnekleri'
          ],
          mode: 'python',
          theory: '**Akış şeması (flowchart)**, algoritmanın adımlarını standart geometrik şekiller ve yön oklarıyla görselleştirir. **Elips** başla/bitir, **paralelkenar** girdi/çıktı, **dikdörtgen** işlem, **eşkenar dörtgen (baklava)** ise karar adımını gösterir. Uygulamada **Flowgorithm**, **Raptor** veya **draw.io (diagrams.net)** gibi akış diyagramı hazırlama programları kurularak diyagramlar adım adım çalıştırılıp test edilebilir. Problem yapısına göre üç temel akış türü kullanılır: koşulsuz tek yönde ilerleyen **doğrusal**, baklava şekliyle dallanan **kararlı** ve akış okunun geri dönerek tekrar oluşturduğu **döngülü** akış şemaları.',
          points: [
            '**Standart Şekiller:** Elips (Başla/Bitir), Paralelkenar (Girdi/Çıktı), Dikdörtgen (İşlem/Atama), Eşkenar Dörtgen (Karar — Evet/Hayır).',
            '**Akış Diyagramı Programları:** Flowgorithm, Raptor ve draw.io ile diyagram çizilebilir; Flowgorithm ve Raptor çizilen şemayı doğrudan çalıştırıp Python/C# koduna dönüştürebilir.',
            '**Doğrusal vs Kararlı Akış:** Doğrusal akışta adımlar yukarıdan aşağıya tek hat izler; kararlı akışta koşula göre en az iki farklı daldan biri seçilir.',
            '**Döngülü Akış Şeması:** Karar şeklinden çıkan bir okun önceki işlem adımına geri bağlanmasıyla sayaçlı veya koşula bağlı tekrar yapısı kurulur.'
          ],
          tip: 'Her eşkenar dörtgen (karar) şeklinden mutlaka iki çıkış oku ("Evet" ve "Hayır") çıkmalıdır.',
          example: '# Kararli akis semasinin Python karsiligi\nsayi = -7\nif sayi > 0:\n  print("Pozitif")\nelif sayi < 0:\n  print("Negatif")\nelse:\n  print("Sifir")',
          exampleOut: 'Negatif',
          starter: '# Akis semasi: sayi cift ise "Cift", degilse "Tek" yazdir\nsayi = 24\n',
          solution: 'sayi = 24\nif sayi % 2 == 0:\n  print("Cift")\nelse:\n  print("Tek")',
          task: 'Kararlı akış şemasını koda dök: `sayi` 2\'ye tam bölünüyorsa `"Cift"`, değilse `"Tek"` yazdır.',
          hint: '`if sayi % 2 == 0:` koşuluyla çift sayı kontrolü yap.',
          check: { contains: ['if', '%', 'else'], outContains: ['cift'] },
          eval: [
            {
              q: 'Akış şemalarında koşul / karar (Evet-Hayır) adımı hangi geometrik şekille gösterilir?',
              opts: ['Dikdörtgen', 'Eşkenar dörtgen (Baklava)', 'Elips', 'Daire'],
              ans: 1,
              exp: 'Eşkenar dörtgen karar yapısını temsil eder ve koşulun sonucuna göre akışı dallandırır.'
            },
            {
              q: 'Akış şemasında kullanıcıdan veri alma ve ekrana sonuç yazdırma için hangi şekil kullanılır?',
              opts: ['Paralelkenar', 'Üçgen', 'Altıgen', 'Elips'],
              ans: 0,
              exp: 'Paralelkenar sembolü giriş (input) ve çıkış (output) işlemlerini gösterir.'
            },
            {
              q: 'Akış diyagramlarını çizip adım adım çalıştırarak test etmeye ve hatta Python/C# kaynak koduna dönüştürmeye imkân veren eğitim aracı hangisidir?',
              opts: ['Flowgorithm / Raptor', 'Görev Yöneticisi', 'Disk Temizleme', 'Aygıt Yöneticisi'],
              ans: 0,
              exp: 'Flowgorithm ve Raptor, doğrusal, kararlı ve döngülü akış şemalarını görsel olarak hazırlayıp canlı çalıştırarak algoritma mantığını doğrulamayı sağlar.'
            }
          ]
        },
        // 7
        {
          unit: 'PROGRAMLAMA DİLİ TEMELLERİ',
          kazanim: 'Programlama dilinin özelliklerini ve diğer programlama dillerinden farklarını açıklar.',
          topics: [
            '3. PROGRAMLAMA DİLİ TEMELLERİ',
            '3.1. Program ve Yazılım',
            '3.2. Programlama Dili'
          ],
          mode: 'python',
          theory: '**Program** belirli bir görevi yapan komutlar bütünü, **yazılım** ise birbiriyle ilişkili programlar, kütüphaneler ve belgelerin toplamıdır. **Programlama dilleri**, insanın bilgisayara yaptırmak istediği işlemleri kesin sözdizimi kurallarıyla ifade etmesini sağlar. Diller donanıma yakınlık bakımından **düşük seviyeli** (Makine dili, Assembly) ve **yüksek seviyeli** (Python, C#, Java); çalışma biçimine göre ise **derlenen** ve **yorumlanan** olarak sınıflandırılır. **Python** yüksek seviyeli, yorumlanan, dinamik tipli, geniş kütüphaneli ve sade girinti yapısıyla öğrenmesi kolay bir dildir.',
          points: [
            '**Düşük vs Yüksek Seviyeli Diller:** Düşük seviyeli diller donanıma doğrudan hükmeder ama yazımı zordur; yüksek seviyeli diller insan diline yakındır ve taşınabilirdir.',
            '**Yorumlayıcı (Interpreter) vs Derleyici (Compiler):** Yorumlayıcı kodu satır satır çalıştırır; derleyici ise tüm kaynak kodu önceden makine koduna çevirir.',
            '**Girinti (Indentation):** Python kod bloklarını süslü parantez `{}` yerine düzenli boşluk girintisiyle (genellikle 4 boşluk) belirler.',
            '**Dinamik Tip Sistemi:** Değişkenin türü atanacak değere göre çalışma anında otomatik belirlenir, bu da prototiplemeyi hızlandırır.'
          ],
          tip: 'Python\'da girinti kurallarına uymak zorunludur; aynı bloktaki satırlar aynı sayıda boşlukla başlamalıdır.',
          example: '# Python sade sozdizimi ornegi\ndil = "Python"\nseviye = "Yuksek seviyeli"\nprint(f"{dil} -> {seviye} ve yorumlanan bir dildir.")',
          exampleOut: 'Python -> Yuksek seviyeli ve yorumlanan bir dildir.',
          starter: '# Dil adini ve ozelligini degiskenlere atayip yazdir\ndil = "Python"\n',
          solution: 'dil = "Python"\nozellik = "Okunabilir"\nprint(dil, "-", ozellik)',
          task: '`dil` ve `ozellik` değişkenlerini tanımlayıp tek bir `print` komutuyla ekrana yazdır.',
          hint: '`ozellik = "Okunabilir"` tanımlayıp `print(dil, "-", ozellik)` şeklinde yazdırabilirsin.',
          check: { contains: ['print'], outContains: ['python'] },
          eval: [
            {
              q: 'Aşağıdakilerden hangisi Python dilinin ayırt edici özelliklerinden biridir?',
              opts: ['Sadece makine kodundan oluşması', 'Kod bloklarını süslü parantez yerine girinti ile belirlemesi', 'Sadece tek işletim sisteminde çalışması', 'Değişken tanımlanamaması'],
              ans: 1,
              exp: 'Python\'da `if`, `for`, `def` blokları süslü parantez yerine girinti (indentation) ile tanımlanır.'
            },
            {
              q: 'Kaynak kodu satır satır okuyup doğrudan çalıştıran programa ne ad verilir?',
              opts: ['Yorumlayıcı (Interpreter)', 'Sürücü', 'Ağ geçidi', 'BIOS'],
              ans: 0,
              exp: 'Yorumlayıcılar kodu tek seferde makine koduna çevirmek yerine satır satır yürütür.'
            }
          ]
        },
        // 8
        {
          unit: 'PROGRAMLAMA DİLİ TEMELLERİ',
          kazanim: 'Programlama dilini bilgisayarına kurar.',
          topics: [
            '3.3. Neden Python?',
            '3.4. Python ile Neler Yapılabilir?',
            '3.5. Python Kurulumu'
          ],
          mode: 'python',
          theory: '**Python**, sade sözdizimi ve zengin ekosistemi sayesinde web geliştirme, veri bilimi, yapay zekâ, siber güvenlik, otomasyon ve oyun geliştirme alanlarında dünyada en yaygın kullanılan açık kaynaklı dildir. Kurulum sırasında resmi `python.org` adresinden işletim sistemine (64-bit Windows, Linux veya macOS) uygun güncel Python 3 sürümü indirilir. Windows kurulumunda **"Add Python to PATH"** seçeneğinin işaretlenmesi komut isteminden her dizinde `python` ve `pip` çalıştırabilmek için kritiktir; kurulum ardından uçbirimde `python --version` ile doğrulama yapılır.',
          points: [
            '**Add Python to PATH:** Python yorumlayıcısını ve `pip` aracını sistem ortam değişkenlerine ekleyerek her klasörden erişim sağlar.',
            '**IDLE Ortamı:** Python kurulumuyla birlikte gelen yerleşik etkileşimli kabuk (Shell) ve basit kod editörüdür.',
            '**Kullanım Alanları:** Yapay zekâ/makine öğrenmesi, veri analizi, web arka ucu (Django/FastAPI) ve sistem otomasyonunda lider konumdadır.',
            '**Çoklu Platform Desteği:** Windows, Pardus/Ubuntu Linux ve macOS üzerinde aynı `.py` kaynak kodları değişiklik gerektirmeden çalışır.'
          ],
          tip: 'Kurulum sonrası komut isteminde `python --version` hata veriyorsa PATH ortam değişkenini kontrol et.',
          example: '# Kurulum dogrulama ve ilk Python mesaji\nsurum = "3.12"\nalanlar = ["Web", "Yapay Zeka", "Veri Bilimi"]\nprint(f"Python {surum} hazir! Alan sayisi: {len(alanlar)}")',
          exampleOut: 'Python 3.12 hazir! Alan sayisi: 3',
          starter: '# Ilk Python programin: adini ve "Python Hazir" mesajini yazdir\n',
          solution: 'mesaj = "Python Hazir"\nprint(mesaj)',
          task: 'Kurulum sonrası ilk test olarak ekrana `"Python Hazir"` yazdıran bir program oluştur.',
          hint: '`print("Python Hazir")` komutunu kullan.',
          check: { contains: ['print'], outContains: ['python hazir'] },
          eval: [
            {
              q: 'Windows\'ta Python kurulumu yapılırken komut satırından her dizinde `python` yazabilmek için hangi seçenek işaretlenmelidir?',
              opts: ['Disable Idle', 'Add Python to PATH', 'Remove pip', 'Read-only Mode'],
              ans: 1,
              exp: '"Add Python to PATH" seçeneği Python yürütülebilir dosyasını sistem yoluna ekler.'
            },
            {
              q: 'Kurulan Python sürümünü komut satırında doğrulamak için hangi komut kullanılır?',
              opts: ['python --version', 'dir /py', 'ping python', 'format python'],
              ans: 0,
              exp: '`python --version` (veya `python3 --version`) yüklü Python sürüm numarasını gösterir.'
            }
          ]
        },
        // 9
        {
          unit: 'PROGRAMLAMA DİLİ TEMELLERİ',
          kazanim: 'Programlama dilini kullanmak için gerekli araçları kurar.',
          topics: [
            '3.6. Python İçin Gerekli Araçlar',
            '3.6.1. Editör Kurulumu',
            '3.6.2. Kütüphane Kullanımı'
          ],
          mode: 'python',
          theory: 'Verimli ve hatasız Python yazılımı geliştirmek için **IDE (Bütünleşik Geliştirme Ortamı)** ve modern **kod editörleri** (VS Code, PyCharm, Thonny, IDLE) kurulur; bu araçlar sözdizimi renklendirme, otomatik tamamlama, eklenti desteği ve adım adım hata ayıklama (Debug) sunar. Python\'ın zengin **standart kütüphanesi** (`math`, `datetime`, `os`, `random`) kurulumla birlikte hazır gelir; dış kütüphaneler ise **`pip`** paket yöneticisiyle (`pip install paket_adi`) kurulup `import` deyimiyle projeye dâhil edilir.',
          points: [
            '**Kod Editörü / IDE:** VS Code (Python eklentisiyle) ve PyCharm gibi ortamlar kod yazma, çalıştırma ve hata ayıklama sürecini hızlandırır.',
            '**`pip` Paket Yöneticisi:** PyPI deposundan `pip install` ile üçüncü parti kütüphaneleri indirip kurar ve bağımlılıkları yönetir.',
            '**Standart Kütüphane ve `import`:** Hazır fonksiyon ve modülleri (`import math`, `import os`) yeniden yazmadan projeye dâhil eder.',
            '**Sanal Ortam (`venv`):** Farklı projelerin kütüphane sürümlerini birbirinden izole ederek sürüm çakışmalarını engeller.'
          ],
          tip: 'Yeni bir kütüphane kurmadan önce Python\'ın yerleşik standart kütüphanesinde (`math`, `datetime`, `random`) o işlevin olup olmadığını kontrol et.',
          example: '# Editorde kod yazma ve modul/fonksiyon kullanimi\naraclar = ["VS Code", "PyCharm", "IDLE"]\nprint("Kurulu editorler:", ", ".join(araclar))\nprint("Toplam arac:", len(araclar))',
          exampleOut: 'Kurulu editorler: VS Code, PyCharm, IDLE\nToplam arac: 3',
          starter: '# Kutuphane listesi olustur ve sayisini yazdir\nkutuphaneler = ["math", "datetime", "os"]\n',
          solution: 'kutuphaneler = ["math", "datetime", "os"]\nkutuphaneler.append("random")\nprint("Kutuphaneler:", kutuphaneler)\nprint("Adet:", len(kutuphaneler))',
          task: '`kutuphaneler` listesine `"random"` öğesini ekle ve hem listeyi hem `len()` ile toplam sayısını yazdır.',
          hint: '`kutuphaneler.append("random")` ve `print(len(kutuphaneler))` kullan.',
          check: { contains: ['append', 'len'], outContains: ['random', '4'] },
          eval: [
            {
              q: 'Python\'da üçüncü parti kütüphaneleri kurmak için kullanılan paket yöneticisi hangisidir?',
              opts: ['bios', 'pip', 'zip', 'ping'],
              ans: 1,
              exp: '`pip` (Pip Installs Packages), Python paket deposundan (PyPI) kütüphane indirme ve kurma aracıdır.'
            },
            {
              q: 'Kod yazarken sözdizimi renklendirme, otomatik tamamlama ve hata ayıklama sunan ortamlara ne ad verilir?',
              opts: ['IDE / Kod Editörü', 'Güvenlik Duvarı', 'Disk Birleştirici', 'BIOS Kurulumu'],
              ans: 0,
              exp: 'VS Code, PyCharm ve Thonny gibi IDE/kod editörleri yazılım geliştirme verimliliğini artırır.'
            }
          ]
        },
        // 10
        {
          unit: 'VERİ YAPILARI',
          kazanim: 'Programlama dilinde değişken, sabit ve operatörleri kullanır.',
          topics: [
            '4. VERİ YAPILARI',
            '4.1. Değişken ve Sabit Kavramları',
            '4.1.1. Değişken Tanımlama',
            '4.2. Operatörler',
            '4.2.1. Aritmetiksel Operatörler',
            '4.2.2. Atama Operatörleri',
            '4.2.3. Karşılaştırma Operatörleri',
            '4.2.4. Mantıksal Operatörler',
            '4.2.5. Kimlik Operatörleri'
          ],
          mode: 'python',
          theory: '**Değişken**, bellekte veri saklamak için adlandırılmış alandır; **sabit** ise program boyunca değişmemesi amaçlanan değerdir ve Python geleneğinde `PI = 3.14` gibi BÜYÜK HARFLE yazılır. Değişken adları harf veya `_` ile başlamalı, boşluk ve anahtar kelime içermemelidir. Aritmetik, bileşik atama (`=`, `+=`, `-=`), karşılaştırma ve mantıksal operatörlerin yanında **Kimlik Operatörleri (`is`, `is not`)** de kritik rol oynar: `==` iki nesnenin **değer eşitliğini** kontrol ederken, `is` iki değişkenin bellekte **aynı nesne kimliğini (`id()`)** işaret edip etmediğini sınar (örneğin `sonuc is None`).',
          points: [
            '**Adlandırma Kuralları:** Harf veya `_` ile başlar, rakamla başlayamaz, büyük/küçük harf duyarlıdır (`sayi` ile `Sayi` farklıdır).',
            '**Bileşik Atama & Sabitler:** `puan += 10` ifadesi `puan = puan + 10` demektir; değişmemesi gereken sabitler `KDV = 0.20` gibi büyük harfle yazılır.',
            '**Kimlik Operatörleri (`is`, `is not`):** `==` değerlerin eşitliğini, `is` ise iki referansın bellekte aynı nesne olup olmadığını (`id(a) == id(b)`) kontrol eder.',
            '**`is None` Standardı:** Python\'da (PEP 8) bir değişkenin boş (`None`) olup olmadığını sınarken `x == None` yerine daima `x is None` veya `x is not None` kullanılır.'
          ],
          tip: 'Değişkenlere `x`, `y` yerine `ogrenci_notu`, `birim_fiyat` gibi anlamlı adlar vermek kodun anlaşılmasını kolaylaştırır.',
          example: 'PI = 3.14\nyaricap = 5\nalan = PI * (yaricap ** 2)\npuan = 50\npuan += 15\nprint("Alan:", alan, "Puan:", puan)',
          exampleOut: 'Alan: 78.5 Puan: 65',
          starter: '# PI sabitini kullanarak yaricapi 4 olan dairenin cevresini hesapla\nPI = 3.14\nyaricap = 4\n',
          solution: 'PI = 3.14\nyaricap = 4\ncevre = 2 * PI * yaricap\nprint("Cevre:", cevre)',
          task: '`PI = 3.14` sabitini ve `yaricap = 4` değişkenini kullanarak dairenin çevresini (`2 * PI * yaricap`) hesapla ve yazdır.',
          hint: '`cevre = 2 * PI * yaricap` yazıp `print("Cevre:", cevre)` ile göster.',
          check: { contains: ['PI', 'yaricap'], outContains: ['25.12'] },
          eval: [
            {
              q: 'Aşağıdaki değişken adlarından hangisi Python kurallarına göre GEÇERSİZDİR?',
              opts: ['ogrenci_adi', '_toplam', '2sinav', 'not1'],
              ans: 2,
              exp: 'Python\'da değişken adları rakamla başlayamaz; `2sinav` sözdizimi hatası verir.'
            },
            {
              q: '`x = 10` iken `x += 5` ve ardından `x *= 2` çalıştırılırsa `x` değeri kaç olur?',
              opts: ['20', '25', '30', '15'],
              ans: 2,
              exp: 'Önce `x = 10 + 5 = 15`, ardından `x = 15 * 2 = 30` olur.'
            },
            {
              q: 'Python\'da `a = [1, 2]` ve `b = [1, 2]` şeklinde iki ayrı liste oluşturulduğunda `a == b` ve `a is b` ifadelerinin sonuçları sırasıyla nedir?',
              opts: ['True ve True', 'True ve False', 'False ve True', 'False ve False'],
              ans: 1,
              exp: '`a` ve `b` aynı değerleri içerdiği için `a == b` sonucu `True` olur; ancak bellekte iki farklı liste nesnesi oldukları için kimlik karşılaştırması `a is b` sonucu `False` döndürür.'
            }
          ]
        },
        // 11
        {
          unit: 'VERİ YAPILARI',
          kazanim: 'Programlama dilinde veri tiplerini amacına uygun kullanır.',
          topics: [
            '4.3. Veri Tipleri',
            '4.3.1. String (Metinsel) Veri Tipi'
          ],
          mode: 'python',
          theory: 'Python\'da her verinin türü bellekte nasıl işleneceğini belirler: metinler için **`str`**, tam sayılar için **`int`**, ondalıklı sayılar için **`float`** ve yalnızca `True` ya da `False` değerini alan mantıksal veriler için **`bool`** tipi kullanılır. **String (`str`)** veriler tek veya çift tırnak içinde yazılır ve karakterlerine `0`\'dan başlayan indeksle erişilir. Kullanıcıdan klavye ile veri alan **`input()` fonksiyonu ne girilirse girilsin daima `str` döndürür**; bu nedenle sayısal hesaplama öncesi `int()` veya `float()` ile tür dönüşümü yapmak zorunludur.',
          points: [
            '**`str` (Metinsel) Veri Tipi:** Harf, rakam ve sembollerden oluşan değiştirilemez (immutable) karakter dizisidir (`"9-A"`).',
            '**`input()` ve Tip Dönüşümü:** `input()` her zaman `str` üretir; `"25"` metniyle toplama yapmadan önce `int("25")` veya `float("25.5")` uygulanmalıdır.',
            '**`bool` Veri Tipi:** Koşul ve karşılaştırmaların sonucu olan `True` ve `False` (baş harfleri büyük!) mantıksal değerlerini tutar.',
            '**`type(degisken)`:** Çalışma anında bir değişkenin `str`, `int`, `float` veya `bool` sınıfından hangisine ait olduğunu doğrular.'
          ],
          tip: 'Tırnak içindeki `"10" + "20"` ifadesi toplama değil metin birleştirme yapar ve `"1020"` üretir!',
          example: 'ad = "LittleCode"\nyil = 2026\nmetin_sayi = "45"\nprint(type(ad), type(yil))\nprint("Toplam:", int(metin_sayi) + 5)',
          exampleOut: "<class 'str'> <class 'int'>\nToplam: 50",
          starter: '# Metin olarak verilen fiyati sayiya cevirip 2 ile carp\nfiyat_str = "125"\n',
          solution: 'fiyat_str = "125"\nfiyat = int(fiyat_str)\nprint("Tip:", type(fiyat))\nprint("2 Adet:", fiyat * 2)',
          task: '`fiyat_str = "125"` değerini `int()` ile tam sayıya çevir, tipini `type()` ile ve 2 katını ekrana yazdır.',
          hint: '`fiyat = int(fiyat_str)` yapıp `type(fiyat)` ve `fiyat * 2` sonuçlarını yazdır.',
          check: { contains: ['int(', 'type('], outContains: ['250', 'int'] },
          eval: [
            {
              q: 'Python\'da `"15" + "25"` işleminin sonucu nedir?',
              opts: ['40', '"1525"', 'Hata verir', '15 25'],
              ans: 1,
              exp: 'İki string `+` operatörüyle yan yana birleştirilir (concatenation), sayısal toplama yapılmaz.'
            },
            {
              q: 'Bir değişkenin veri tipini öğrenmek için hangi gömülü fonksiyon kullanılır?',
              opts: ['len()', 'type()', 'range()', 'abs()'],
              ans: 1,
              exp: '`type()` fonksiyonu verilen değerin `int`, `float`, `str`, `list` gibi sınıfını döndürür.'
            },
            {
              q: 'Kullanıcı klavyeden `yas = input("Yaşınız: ")` satırına `15` yazdığında `type(yas)` hangi veri tipini döndürür?',
              opts: ["<class 'int'>", "<class 'float'>", "<class 'str'>", "<class 'bool'>"],
              ans: 2,
              exp: '`input()` fonksiyonu kullanıcı sayı girse bile veriyi her zaman metin (`str`) olarak döndürür; aritmetik işlem için `int(yas)` gerekir.'
            }
          ]
        },
        // 12
        {
          unit: 'VERİ YAPILARI',
          kazanim: 'Programlama dilinde tanımladığı veriye ait temel fonksiyonların yer aldığı programları geliştirir.',
          topics: [
            '4.3.2. Numbers(Sayısal) Veri Tipleri'
          ],
          mode: 'python',
          theory: 'Python\'da sayısal veri tipleri **`int`** (sınırsız hassasiyetli tam sayı), **`float`** (ondalıklı sayı) ve bilimsel hesaplamalarda **`complex`** (karmaşık sayı) olarak sınıflandırılır. Sayısal veriler üzerinde sıkça kullanılan gömülü matematik fonksiyonları kodu kısaltıp okunabilirliği artırır: **`abs()`** mutlak değer, **`round()`** belirtilen basamağa yuvarlama, **`pow()`** üs alma, **`min()`** ve **`max()`** en küçük/en büyük değeri, **`sum()`** ise bir sayı koleksiyonunun toplamını tek satırda hesaplar.',
          points: [
            '**`round(sayi, basamak)`:** Ondalıklı sayıyı istenen ondalık basamak sayısına yuvarlar (`round(7.666, 2)` → `7.67`).',
            '**`abs(sayi)`:** Negatif bir sayının işaretini kaldırarak sıfıra olan mutlak uzaklığını döndürür (`abs(-15)` → `15`).',
            '**`min()`, `max()`, `sum()`:** Not, sıcaklık veya fiyat gibi sayısal verilerde temel istatistik hesaplarını hızlıca yapar.',
            '**`/` vs `//` Dönüş Tipi:** İki tam sayı `/` ile bölündüğünde sonuç her zaman `float` olur (`8 / 2` → `4.0`); tam sayı için `//` kullanılır.'
          ],
          tip: 'Bölme operatörü `/` iki tam sayıyı bölse bile sonuç daima `float` olur (`8 / 2` → `4.0`).',
          example: 'fark = abs(18 - 25)\nortalama = round(23 / 3, 2)\nprint("Mutlak fark:", fark)\nprint("Yuvarlanmis:", ortalama)\nprint("En buyuk:", max(14, 29, 21))',
          exampleOut: 'Mutlak fark: 7\nYuvarlanmis: 7.67\nEn buyuk: 29',
          starter: '# Verilen sicakliklarin en dusuk, en yuksek ve yuvarlanmis ortalamasini bul\ns1 = 18.4\ns2 = 24.7\ns3 = 21.6\n',
          solution: 's1 = 18.4\ns2 = 24.7\ns3 = 21.6\nen_dusuk = min(s1, s2, s3)\nen_yuksek = max(s1, s2, s3)\nort = round((s1 + s2 + s3) / 3, 1)\nprint("Min:", en_dusuk, "Max:", en_yuksek, "Ort:", ort)',
          task: '`s1`, `s2`, `s3` sıcaklıkları için `min()`, `max()` ve `round(..., 1)` kullanarak ortalama hesaplayıp yazdır.',
          hint: '`ort = round((s1 + s2 + s3) / 3, 1)` ve `min`/`max` fonksiyonlarını çağır.',
          check: { contains: ['min(', 'max(', 'round('], outContains: ['18.4', '24.7', '21.6'] },
          eval: [
            {
              q: '`abs(-42)` ve `round(3.456, 2)` ifadelerinin sonuçları sırasıyla nedir?',
              opts: ['-42 ve 3.45', '42 ve 3.46', '42 ve 3.4', '0 ve 3.5'],
              ans: 1,
              exp: '`abs(-42)` mutlak değer olarak `42` döndürür; `round(3.456, 2)` ise `3.46` verir.'
            },
            {
              q: 'Aşağıdaki işlemlerden hangisinin sonucu `float` tipindedir?',
              opts: ['10 // 2', '10 / 2', '10 % 3', 'int("10")'],
              ans: 1,
              exp: 'Standart bölme `/` operatörü Python\'da her zaman ondalıklı (`float`) sonuç üretir.'
            }
          ]
        },
        // 13
        {
          unit: 'VERİ YAPILARI',
          kazanim: 'Farklı veri tiplerini (listeler, sözlükler vb.) kullanarak programlar geliştirir.',
          topics: [
            '4.3.3. Listeler',
            '4.3.4. Tuple (Demet) Veri Tipi',
            '4.3.5. Dictionary (Sözlük) Veri Tipi',
            '4.3.6. Set (Küme) Veri Tipi'
          ],
          mode: 'python',
          theory: 'Birden fazla veriyi düzenli yönetmek için Python\'ın dört temel koleksiyon veri yapısı kullanılır: **Liste (`list`, `[]`)** sıralı, değiştirilebilir ve tekrarlı eleman alabilir; **Demet (`tuple`, `()`)** sıralı ancak değiştirilemez (immutable); **Sözlük (`dict`, `{k: v}`)** benzersiz anahtarlarla hızlı değer eşleştirmesi yapar; **Küme (`set`, `{}`)** ise sırasız ve yalnızca **benzersiz (tekrarsız)** öğeler saklar. Listelerde `.append()`, `.insert(indeks, deger)`, `.pop()`, `.remove()`, `.sort()` ve `len()` metotlarıyla dinamik veri yönetimi gerçekleştirilir.',
          points: [
            '**4 Koleksiyon Kıyaslaması:** `list` (sıralı, değiştirilebilir, tekrarlı), `tuple` (sıralı, değiştirilemez), `dict` (anahtar-değer, değiştirilebilir), `set` (sırasız, benzersiz elemanlar).',
            '**Liste Metotları:** `.append()` sona ekler, `.insert(0, x)` belirli indekse ekler, `.pop()` son/indeksli elemanı çıkarır, `.remove(x)` ilk eşleşeni siler, `.sort()` sıralar, `len()` eleman sayısını verir.',
            '**Sözlük (`dict`) Erişimi:** `ogrenci["ad"]` veya güvenli erişim için `ogrenci.get("ad", "Yok")` ile anahtardan değere anında ulaşılır.',
            '**Doğru Yapı Seçimi:** Değişmemesi gereken koordinat/gün listesinde `tuple`, tekrarlayan kayıtları elemek için `set`, etiketli kayıtlarda `dict` tercih edilir.'
          ],
          tip: 'Sözlükte olmayan bir anahtara doğrudan erişmek yerine `.get("anahtar", "Yok")` kullanmak hata riskini önler.',
          example: 'notlar = [85, 90, 78]\nnotlar.append(95)\nogrenci = {"ad": "Ece", "sinif": "9-A"}\nprint(ogrenci["ad"], "Ortalama:", sum(notlar) / len(notlar))',
          exampleOut: 'Ece Ortalama: 87',
          starter: '# Urun listesine yeni urun ekle ve sozlukten fiyat bilgisini yazdir\nurunler = ["Klavye", "Fare"]\nfiyatlar = {"Klavye": 450, "Fare": 250, "Kulaklik": 600}\n',
          solution: 'urunler = ["Klavye", "Fare"]\nurunler.append("Kulaklik")\nfiyatlar = {"Klavye": 450, "Fare": 250, "Kulaklik": 600}\nprint("Urun sayisi:", len(urunler))\nprint("Kulaklik fiyati:", fiyatlar["Kulaklik"])',
          task: '`urunler` listesine `"Kulaklik"` öğesini ekle, toplam ürün sayısını ve `fiyatlar` sözlüğünden `"Kulaklik"` fiyatını yazdır.',
          hint: '`urunler.append("Kulaklik")` ve `fiyatlar["Kulaklik"]` kullan.',
          check: { contains: ['append', 'fiyatlar['], outContains: ['3', '600'] },
          eval: [
            {
              q: 'Anahtar-değer (`key: value`) mantığıyla veri saklayan Python veri yapısı hangisidir?',
              opts: ['list', 'tuple', 'dict (Sözlük)', 'int'],
              ans: 2,
              exp: 'Sözlükler (`dict`) süslü parantez içinde anahtar-değer eşleşmeleri tutar.'
            },
            {
              q: 'Oluşturulduktan sonra elemanları değiştirilemeyen (immutable) sıralı veri yapısı hangisidir?',
              opts: ['Liste (list)', 'Sözlük (dict)', 'Demet (tuple)', 'Küme (set)'],
              ans: 2,
              exp: 'Demet (`tuple`) sabit verileri korumak için kullanılır ve elemanları sonradan değiştirilemez.'
            },
            {
              q: 'Bir öğrenci listesinde tekrar eden kayıtları otomatik olarak temizleyip yalnızca benzersiz (tekil) elemanları saklamak için hangi koleksiyon veri yapısı en uygundur?',
              opts: ['list', 'tuple', 'set (Küme)', 'int'],
              ans: 2,
              exp: 'Küme (`set`) veri yapısı aynı elemanı birden fazla kez barındırmaz; örneğin `set([10, 20, 10, 30])` yalnızca `{10, 20, 30}` öğelerini tutar.'
            }
          ]
        },
        // 14
        {
          unit: 'KARAR VE DÖNGÜ YAPILARI',
          kazanim: 'Kontrol yapılarını kullanarak programlar geliştirir.',
          topics: [
            '5. KARAR VE DÖNGÜ YAPILARI',
            '5.1. Karar Yapıları',
            '5.1.1. If-Else Yapısı',
            '5.1.2. If-Elif-Else Yapısı',
            '5.1.3. İç İçe İfadeler'
          ],
          mode: 'python',
          theory: '**Karar yapıları**, programın çalışma anındaki veri ve koşullara göre farklı kod dallarını izlemesini sağlar. `if` ilk koşulu, `elif` ("else if") ardışık ek koşulları, `else` ise yukarıdaki hiçbir koşul sağlanmadığında çalışacak varsayılan bloğu belirler. Örneğin okul başarı belgesi hesaplanırken önce devamsızlık sınırının aşılıp aşılmadığı, ardından notun 85, 70 veya 50 eşiğine göre hangi kademeye girdiği **iç içe `if` yapıları** ya da mantıksal operatörlerle (`and`, `or`) güvenle denetlenir.',
          points: [
            '**`if - elif - else`:** Yukarıdan aşağıya doğru ilk `True` olan dal çalışır; eşleşen dal çalıştıktan sonra kalan tüm dallar atlanır.',
            '**İç İçe Kararlar:** Bir ana koşul sağlandıktan sonra ona bağlı ikinci bir alt koşulu denetlemek için ek girinti seviyesiyle yazılır.',
            '**Koşul Sırası Önemlidir:** Puan veya sıcaklık aralıklarında en yüksek eşikten (85 → 70 → 50) aşağıya doğru sıralamak mantık hatasını engeller.',
            '**Blok Sözdizimi:** Her `if`, `elif`, `else` başlığı `:` ile biter ve gövdesi tutarlı girinti (4 boşluk) ile yazılır.'
          ],
          tip: 'Eşitlik kontrolünde atama operatörü `=` yerine her zaman çift eşittir `==` kullan!',
          example: 'notu = 86\ndevamsizlik = 4\nif notu >= 85 and devamsizlik < 10:\n  print("Takdir Belgesi")\nelif notu >= 70 and devamsizlik < 10:\n  print("Tesekkur Belgesi")\nelif notu >= 50:\n  print("Gecti")\nelse:\n  print("Kaldi")',
          exampleOut: 'Takdir Belgesi',
          starter: '# Sicakliga gore durum yazdir: <0 Buz, 0..25 Ilik, >25 Sicak\nsicaklik = 28\n',
          solution: 'sicaklik = 28\nif sicaklik < 0:\n  print("Buz")\nelif sicaklik <= 25:\n  print("Ilik")\nelse:\n  print("Sicak")',
          task: '`sicaklik` değeri 0\'dan küçükse `"Buz"`, 0 ile 25 arasındaysa (25 dâhil) `"Ilik"`, 25\'ten büyükse `"Sicak"` yazdıran `if-elif-else` bloğunu yaz.',
          hint: '`if sicaklik < 0:`, `elif sicaklik <= 25:`, `else:` yapısını kur.',
          check: { contains: ['if', 'elif', 'else'], outContains: ['sicak'] },
          eval: [
            {
              q: 'Bir `if-elif-else` zincirinde birden fazla koşul doğruysa hangi blok çalışır?',
              opts: ['Hepsi sırayla çalışır', 'Yalnızca en sondaki çalışır', 'Yalnızca yukarıdan aşağıya ilk doğru olan blok çalışır', 'Hata oluşur'],
              ans: 2,
              exp: '`if-elif-else` yapısında ilk `True` olan dal çalıştırılır ve yapının geri kalanı atlanır.'
            },
            {
              q: 'Python\'da `if` satırının sonunda mutlaka hangi noktalama işareti bulunmalıdır?',
              opts: ['Noktalı virgül (;)', 'İki nokta üst üste (:)', 'Virgül (,)', 'Soru işareti (?)'],
              ans: 1,
              exp: 'Python\'da tüm blok başlıkları (`if`, `elif`, `else`, `for`, `while`, `def`) `:` ile biter.'
            },
            {
              q: '`notu = 72` iken `if notu >= 50: print("Gecti")` ardından `elif notu >= 70: print("Tesekkur")` yazılırsa ekranda ne görünür?',
              opts: ['Tesekkur', 'Gecti', 'Hem Gecti hem Tesekkur', 'Hiçbir şey'],
              ans: 1,
              exp: 'İlk koşul (`notu >= 50`) `True` olduğu için yalnızca ilk dal (`Gecti`) çalışır ve `elif` kontrol edilmez; yüksek eşik (`>= 70`) üstte olmalıdır.'
            }
          ]
        },
        // 15
        {
          unit: 'KARAR VE DÖNGÜ YAPILARI',
          kazanim: 'Tekrarlı yapıları kullanarak programlar geliştirir.',
          topics: [
            '5.2.1. For Döngüsü',
            '5. 2. 1. 1. Range Kullanımı',
            '5. 2. 1. 2. In kullanımı',
            '5.2.2. While Döngüsü',
            '5.2.3. Break ve Continue Deyimleri'
          ],
          mode: 'python',
          theory: '**Döngüler**, aynı işlem bloğunu belirli sayıda veya bir koşul doğru kaldığı sürece tekrarlar. **`for` döngüsü**, `in` operatörü aracılığıyla `range()` sayı aralıkları, listeler ve metin karakterleri üzerinde sırayla gezinir; ayrıca `in` tek başına üyelik kontrolü (`"a" in "Python"` → `False`, `85 in notlar` → `True`) için de kullanılır. Tekrar sayısı baştan bilinmeyen durumlarda **`while` döngüsü** tercih edilir. Döngü akışını kontrol etmek için **`break`** döngüyü tamamen sonlandırır, **`continue`** ise yalnızca mevcut adımı atlayıp sonraki tura geçer.',
          points: [
            '**`range(baslangic, bitis, adim)`:** `bitis` değeri dâhil değildir (`range(1, 6)` → `1, 2, 3, 4, 5`; `range(0, 10, 2)` → `0, 2, 4, 6, 8`).',
            '**`in` Kullanımı (İki Görev):** `for harf in "Bilisim":` ile elemanları tek tek gezer; `if "py" in metin:` şeklinde üyelik (içerme) testi yapar.',
            '**`while` Döngüsü ve Güvenliği:** Koşul `True` oldukça çalışır; koşulu değiştiren sayaç/değişken güncellenmezse sonsuz döngü oluşur.',
            '**`break` vs `continue`:** `break` aranan öğe bulunduğunda döngüden hemen çıkar; `continue` geçersiz veriyi atlayarak sonraki adıma geçer.'
          ],
          tip: 'Tekrar sayısı belliyse `for`, kullanıcı/sensör koşuluna bağlı belirsiz tekrar varsa `while` tercih et.',
          example: '# 1..10 arasi cift sayilarin toplami (continue ile tekler atlanir)\ntoplam = 0\nfor i in range(1, 11):\n  if i % 2 != 0:\n    continue\n  toplam += i\nprint("Ciftlerin toplami:", toplam)',
          exampleOut: 'Ciftlerin toplami: 30',
          starter: '# 1 ile 20 arasinda 3e tam bolunen sayilari topla ve yazdir\ntoplam = 0\n',
          solution: 'toplam = 0\nfor i in range(1, 21):\n  if i % 3 == 0:\n    toplam += i\nprint("Toplam:", toplam)',
          task: '`for` ve `range(1, 21)` kullanarak `1` ile `20` arasındaki 3\'e tam bölünen sayıların toplamını hesaplayıp yazdır.',
          hint: '`if i % 3 == 0:` koşuluyla `toplam += i` yap; sonuç `63` olmalı.',
          check: { contains: ['for', 'range('], outContains: ['63'] },
          eval: [
            {
              q: '`for i in range(2, 10, 2):` döngüsü kaç kez çalışır?',
              opts: ['5 kez', '4 kez', '8 kez', '3 kez'],
              ans: 1,
              exp: '`range(2, 10, 2)` sırasıyla `2, 4, 6, 8` değerlerini üretir (10 dâhil değildir), yani 4 kez çalışır.'
            },
            {
              q: 'Bir döngüde yalnızca o anki adımı atlayıp bir sonraki yinelemeye geçmek için hangi anahtar kelime kullanılır?',
              opts: ['break', 'stop', 'continue', 'return'],
              ans: 2,
              exp: '`continue` o turdaki kalan komutları atlar ve döngünün sonraki adımına geçer.'
            },
            {
              q: '`for i in range(1, 6):` döngüsü içinde `if i == 3: break` yazılırsa ekrana `print(i)` ile hangi sayılar yazılır?',
              opts: ['1, 2', '1, 2, 4, 5', '1, 2, 3, 4, 5', '3, 4, 5'],
              ans: 0,
              exp: '`i` 1 ve 2 iken yazdırılır; `i == 3` olduğunda `break` döngüyü tamamen sonlandırdığı için 3 ve sonrası çalışmaz.'
            }
          ]
        },
        // 16
        {
          unit: 'FONKSİYONLAR',
          kazanim: 'Program dilinde fonksiyonları kullanır.',
          topics: [
            '6. FONKSİYONLAR',
            '6.1. Fonksiyon',
            '6.1.1. Fonksiyonların Kullanımı',
            '6.1.2. Gömülü Fonksiyonların ve Modüllerin Kullanımı',
            '6.2. Fonksiyon Tanımlama',
            '6.2.1. Fonksiyon Düzenleme',
            '6.2.2. Parametre Kavramı ve Fonksiyonlar ile Parametre Kullanımı',
            '6.2.3. Değer Döndürme ve Return İfadesi',
            '6.3. Lambda Fonksiyonlar'
          ],
          mode: 'python',
          theory: '**Fonksiyon**, belirli bir görevi yerine getirmek üzere `def` anahtar kelimesiyle tanımlanan ve programın farklı noktalarından tekrar çağrılabilen modüler kod bloğudur. Python\'da kendi fonksiyonlarımızın yanı sıra **`len()`, `sum()`, `sorted()`, `min()`, `max()`** gibi **gömülü fonksiyonlar** ve `import math` (`math.sqrt(25)`, `math.pi`), `import random` gibi **modüller** hazır olarak kullanılır. Fonksiyonlar dışarıdan **parametre** alıp **`return`** ile sonuç döndürür; tek satırlık kısa ve adsız hesaplamalar için ise **`lambda`** fonksiyonları (`kare = lambda x: x ** 2`) tanımlanabilir.',
          points: [
            '**Gömülü Fonksiyonlar ve Modüller:** `len()`, `sum()`, `sorted()` kurulumsuz hazırdır; karekök veya rastgele sayı için `import math` / `import random` modülleri eklenir.',
            '**Kod Tekrarını Önler (DRY):** Aynı formülü her yerde kopyalamak yerine tek fonksiyonda toplayıp bakım kolaylığı sağlar.',
            '**Parametre, Argüman ve `return`:** Tanımdaki değişkenler parametre, çağrıda verilen değerler argümandır; `return` sonucu başka işlemlerde kullanılmak üzere geri döndürür.',
            '**Lambda Fonksiyonlar:** `kdvli = lambda f: f * 1.20` gibi tek ifadelik anonim fonksiyonlar sıralama (`key=lambda...`) ve kısa dönüşümlerde pratiklik sunar.'
          ],
          tip: 'Bir fonksiyonun sonucunu başka bir hesaplamada kullanacaksan `print` yerine `return` ile döndür.',
          example: 'def kdv_ekle(fiyat, oran):\n  return round(fiyat * (1 + oran), 2)\n\nsonuc = kdv_ekle(250, 0.20)\nprint("KDV Dahil:", sonuc)',
          exampleOut: 'KDV Dahil: 300',
          starter: '# Verilen iki kenarla dikdortgen alani donduren alan_hesapla fonksiyonunu yaz\n',
          solution: 'def alan_hesapla(en, boy):\n  return en * boy\n\nprint("Alan:", alan_hesapla(8, 12))',
          task: '`en` ve `boy` parametrelerini alıp dikdörtgen alanını `return` ile döndüren `alan_hesapla` fonksiyonunu yaz ve `8, 12` için çağırıp yazdır.',
          hint: '`def alan_hesapla(en, boy):` altında `return en * boy` yaz ve `print(alan_hesapla(8, 12))` ile çağır.',
          check: { contains: ['def ', 'return'], outContains: ['96'] },
          eval: [
            {
              q: 'Bir fonksiyonun ürettiği değeri çağrıldığı yere geri göndermesini sağlayan anahtar kelime hangisidir?',
              opts: ['print', 'return', 'break', 'pass'],
              ans: 1,
              exp: '`return` ifadesi fonksiyonu sonlandırır ve sonucu çağırana iletir.'
            },
            {
              q: 'Python\'da tek satırlık adsız (anonim) fonksiyon tanımlamak için hangi anahtar kelime kullanılır?',
              opts: ['def', 'lambda', 'class', 'import'],
              ans: 1,
              exp: '`lambda` ifadesi kısa, tek satırlık anonim fonksiyonlar oluşturmak için kullanılır.'
            },
            {
              q: 'Aşağıdaki ifadelerden hangisi `math` modülünü projeye dâhil edip `81` sayısının karekökünü hesaplamada doğru kullanımdır?',
              opts: ['include math; sqrt(81)', 'import math; math.sqrt(81)', 'def math(81): return sqrt', 'lambda math: 81'],
              ans: 1,
              exp: 'Python\'da standart modüller `import math` ile eklenir ve içindeki karekök fonksiyonu `math.sqrt(81)` (`9.0`) biçiminde çağrılır.'
            }
          ]
        },
        // 17
        {
          unit: 'FONKSİYONLAR',
          kazanim: 'Fonksiyon türlerine göre programlar geliştirir.',
          topics: [
            '6.4. Özyinelemeli Fonksiyonlar',
            '6.4.1. Özyinelemeli Fonksiyonların Çalışma Şekli',
            '6.5. Fonksiyonlarda Kullanılan Değişkenlerin Kapsamı'
          ],
          mode: 'python',
          theory: '**Özyinelemeli (recursive) fonksiyon**, karmaşık bir problemi kendisinin daha küçük bir sürümüne indirgeyerek belirli bir **durma koşuluna (base case)** ulaşana kadar kendi kendini çağıran fonksiyondur (örneğin `5! = 5 * 4!` faktöriyel hesabı veya Fibonacci dizisi). Fonksiyonların içinde tanımlanan değişkenler **yerel (local)** kapsamdadır ve yalnızca o fonksiyon çalışırken yaşar; fonksiyon dışında tanımlananlar ise **küresel (global)** kapsamdadır ve program genelinden okunabilir (içeriden değiştirmek için `global` deyimi gerekir).',
          points: [
            '**Durma Koşulu (Base Case):** Özyinelemeli fonksiyonda mutlaka bulunmalıdır; unutulursa `RecursionError` (yığın taşması) oluşur.',
            '**Çağrı Yığını (Call Stack):** Her özyinelemeli çağrı bellekte kendi parametre kopyasıyla açılır ve durma koşulundan geriye doğru çözülür.',
            '**Yerel Değişken (Local):** Fonksiyon içinde oluşturulur, fonksiyon sonlandığında bellekten otomatik temizlenir.',
            '**Global Değişken Kapsamı:** Program genelinde okunabilir ancak yan etkileri azaltmak için değerlerin parametre ve `return` ile taşınması önerilir.'
          ],
          tip: 'Özyinelemeli fonksiyon yazarken ilk satıra her zaman durma koşulunu (`if n <= 1: return 1`) yerleştir.',
          example: '# Ozyinelemeli faktoriyel hesaplama\ndef faktoriyel(n):\n  if n <= 1:\n    return 1\n  return n * faktoriyel(n - 1)\n\nprint("5! =", faktoriyel(5))',
          exampleOut: '5! = 120',
          starter: '# 1den nye kadar toplami ozyinelemeli hesaplayan topla(n) fonksiyonunu yaz\n',
          solution: 'def topla(n):\n  if n <= 1:\n    return 1\n  return n + topla(n - 1)\n\nprint("Toplam(10):", topla(10))',
          task: 'Durma koşulu `n <= 1` olan özyinelemeli `topla(n)` fonksiyonunu yazarak `1`\'den `10`\'a kadar olan sayıların toplamını ekrana yazdır.',
          hint: '`if n <= 1: return 1` ve `return n + topla(n - 1)` yapısını kur.',
          check: { contains: ['def topla', 'topla(', 'return'], outContains: ['55'] },
          eval: [
            {
              q: 'Özyinelemeli (recursive) bir fonksiyonda durma koşulu (base case) unutulursa ne olur?',
              opts: ['Program daha hızlı çalışır', 'Sonsuz özyineleme nedeniyle yığın taşması/hata oluşur', 'Sonuç otomatik 0 olur', 'Değişkenler global olur'],
              ans: 1,
              exp: 'Durma koşulu olmadan fonksiyon durmaksızın kendini çağırır ve çalışma sınırını aşar.'
            },
            {
              q: 'Yalnızca tanımlandığı fonksiyonun içinde erişilebilen değişkenlere ne ad verilir?',
              opts: ['Global değişken', 'Yerel (Local) değişken', 'Sabit', 'Parametresiz değişken'],
              ans: 1,
              exp: 'Fonksiyon bloğu içinde oluşturulan değişkenler yerel kapsama sahiptir.'
            }
          ]
        },
        // 18
        {
          unit: 'TARİH VE METİN İŞLEMLERİ',
          kazanim: 'Tarih nesnesi oluşturur.',
          topics: [
            '7. TARİH VE METİN İŞLEMLERİ',
            '7.1. Tarih Nesnesi',
            '7.1.1. String ( Metin ) Olarak Girilen Değerlerin Tarih Bilgisinin Biçimlendirilmesi'
          ],
          mode: 'python',
          theory: 'Python\'da tarih ve saat verilerini doğru biçimde üretmek ve işlemek için standart **`datetime`** modülü kullanılır (`from datetime import date, datetime` ile `date(2026, 5, 19)` veya `datetime.now()`). Bir tarih nesnesi; **yıl (`year`), ay (`month`) ve gün (`day`)** bileşenlerini yapısal ve doğrulanmış biçimde saklar. Metin olarak tutulan tarihler yerine tarih nesneleri kullanmak; artık yılları, ay uzunluklarını ve iki tarih arasındaki gün/yaş farkını (`timedelta`) hatasız hesaplamayı ve günlük kayıtlarına zaman damgası eklemeyi sağlar.',
          points: [
            '**Tarih Bileşenleri:** `tarih.year`, `tarih.month` ve `tarih.day` özellikleri üzerinden yıl, ay ve gün sayısal olarak okunur.',
            '**Geçerlilik Denetimi:** `date()` nesnesi ayın `1–12`, günün ise ilgili aya uygun aralıkta (`29 Şubat` artık yıl kontrolü dâhil) olmasını zorunlu kılar.',
            '**Tarih Farkı (`timedelta`):** İki tarih nesnesi çıkarıldığında aradaki toplam gün sayısı doğrudan elde edilir.',
            '**Yapısal Kayıt:** Tarih alanlarını sözlük veya `date` nesnesinde ayrı tutmak raporlama ve kronolojik sıralamayı kolaylaştırır.'
          ],
          tip: 'Gerçek Python projelerinde `from datetime import date` ile oluşturulan tarih nesneleri arasında çıkarma yaparak iki tarih arasındaki gün sayısını doğrudan bulabilirsin.',
          example: '# Tarih nesnesi yapisi ve yas hesabi\ndogum = {"yil": 2010, "ay": 5, "gun": 19}\nbugun = {"yil": 2026, "ay": 5, "gun": 19}\nyas = bugun["yil"] - dogum["yil"]\nprint(f"Dogum: {dogum[\'gun\']}/{dogum[\'ay\']}/{dogum[\'yil\']} | Yas: {yas}")',
          exampleOut: 'Dogum: 19/5/2010 | Yas: 16',
          starter: '# 2026-10-29 tarihini yil, ay, gun alanlariyla sozluk olarak olustur ve yazdir\n',
          solution: 'tarih = {"yil": 2026, "ay": 10, "gun": 29}\nprint(f"Yil: {tarih[\'yil\']} Ay: {tarih[\'ay\']} Gun: {tarih[\'gun\']}")',
          task: '`tarih` adlı tarih yapısını `yil: 2026`, `ay: 10`, `gun: 29` bileşenleriyle oluştur ve tüm bileşenlerini ekrana yazdır.',
          hint: '`tarih = {"yil": 2026, "ay": 10, "gun": 29}` oluşturup `print` ile yazdır.',
          check: { contains: ['2026', '10', '29'], outContains: ['2026', '10', '29'] },
          eval: [
            {
              q: 'Python standart kütüphanesinde tarih ve zaman nesneleri oluşturmak için hangi modül içe aktarılır?',
              opts: ['math', 'datetime', 'random', 'turtle'],
              ans: 1,
              exp: '`datetime` modülü `date`, `time` ve `datetime` sınıflarını sağlar.'
            },
            {
              q: 'İki tarih nesnesi arasındaki farkı almanın en temel avantajı nedir?',
              opts: ['Takvim farklarını ve geçen gün sayısını doğru hesaplayabilmek', 'Metin rengini değiştirmek', 'Dosya boyutunu küçültmek', 'Ağ hızını artırmak'],
              ans: 0,
              exp: 'Tarih nesneleri artık yılları ve ay gün sayılarını dikkate alarak kesin süre farkı hesaplar.'
            }
          ]
        },
        // 19
        {
          unit: 'TARİH VE METİN İŞLEMLERİ',
          kazanim: 'Tarih bilgisini biçimlendirir.',
          topics: [
            '7. TARİH VE METİN İŞLEMLERİ',
            '7.1. Tarih Nesnesi',
            '7.1.1. String ( Metin ) Olarak Girilen Değerlerin Tarih Bilgisinin Biçimlendirilmesi'
          ],
          mode: 'python',
          theory: 'Veritabanlarından, dosyalardan veya web formlarından `"2026-04-23"` (ISO 8601) gibi metin biçiminde gelen tarihler kullanıcıya yerel alışkanlıklara uygun `"23.04.2026"` veya `"23 Nisan 2026"` şeklinde okunaklı sunulmalıdır. Standart Python\'da tarih nesnesini metne çevirmek için **`strftime()`** (string format time), metin hâlindeki tarihi tarih nesnesine dönüştürmek için ise **`strptime()`** (string parse time) metotları kullanılır. Ayrıca metin parçalama (`.split("-")`) ile yıl, ay ve gün alanları ayrılıp istenen düzende yeniden biçimlendirilebilir.',
          points: [
            '**Temel Biçim Kodları:** `%d` iki haneli gün, `%m` iki haneli ay, `%Y` dört haneli yıl, `%H:%M:%S` saat:dakika:saniye bilgisini temsil eder.',
            '**`strftime()` vs `strptime()`:** `strftime()` tarih nesnesinden biçimli metin üretir; `strptime()` metni şablona göre tarih nesnesine çevirir.',
            '**ISO 8601 (`YYYY-AA-GG`):** Veri tabanlarında, API\'lerde ve dosya adlarında kronolojik sıralama için uluslararası standarttır.',
            '**Metin Ayrıştırma:** `.split("-")` veya `.split(".")` ile tarih bileşenleri listeye ayrılıp sözlük yardımıyla Türkçe ay adlarına dönüştürülebilir.'
          ],
          tip: 'Dosya adlarına tarih eklerken `2026-04-23` biçimini kullanırsan dosyalar alfabetik sıralamada da kronolojik dizilir.',
          example: '# ISO tarihini GG.AA.YYYY ve ay adiyla bicimlendirme\niso = "2026-04-23"\nparca = iso.split("-")\naylar = {"04": "Nisan", "05": "Mayis", "10": "Ekim"}\nprint(f"{parca[2]}.{parca[1]}.{parca[0]}")\nprint(f"{parca[2]} {aylar[parca[1]]} {parca[0]}")',
          exampleOut: '23.04.2026\n23 Nisan 2026',
          starter: '# "2026-10-29" tarihini "29.10.2026" bicimine cevir\niso = "2026-10-29"\n',
          solution: 'iso = "2026-10-29"\np = iso.split("-")\ntrk_tarih = f"{p[2]}.{p[1]}.{p[0]}"\nprint(trk_tarih)',
          task: '`iso = "2026-10-29"` metnini `.split("-")` ile ayırıp `"29.10.2026"` biçiminde ekrana yazdır.',
          hint: '`p = iso.split("-")` yaptıktan sonra `p[2]`, `p[1]`, `p[0]` parçalarını nokta ile birleştir.',
          check: { contains: ['split('], outContains: ['29.10.2026'] },
          eval: [
            {
              q: 'Python `datetime` nesnesini `"23.04.2026"` biçiminde metne çevirmek için kullanılan metot ve biçim dizgisi hangisidir?',
              opts: ['strftime("%d.%m.%Y")', 'split("%Y")', 'round("%d")', 'replace("%m")'],
              ans: 0,
              exp: '`strftime("%d.%m.%Y")` gün, ay ve 4 haneli yılı nokta ayırıcıyla metne dönüştürür.'
            },
            {
              q: 'Metin olarak girilen bir tarihi tarih nesnesine dönüştürmek için `datetime` modülünde hangi metot kullanılır?',
              opts: ['strptime()', 'append()', 'upper()', 'pop()'],
              ans: 0,
              exp: '`strptime()` (string parse time) belirli şablondaki metni tarih/saat nesnesine ayrıştırır.'
            }
          ]
        },
        // 20
        {
          unit: 'TARİH VE METİN İŞLEMLERİ',
          kazanim: 'Metin bilgisini biçimlendirir.',
          topics: [
            '7.2. String (Metin) İşlemleri',
            '7.2.1. String Verileri Birleştirme',
            '7.2.2. String Veri İçerisindeki Bir Karaktere Erişme',
            '7.2.3. String Verinin Uzunluğu',
            '7.2.4. String Veriyi Parçalama (Slice ) ve Bölme (Split)',
            '7.2.5. String Veri İçinde Karakter Değiştirme, Karakter Ekleme ve Çıkarma',
            '7.2.6. String Veri İçinde Bir Karakterin Yerini veya Metnin Karakteri İçerip İçermediğini Bulma',
            '7.2.7. String Veri İle Büyük ve Küçük Harf Değişimi Yapma'
          ],
          mode: 'python',
          theory: 'Python\'da **string (metin) işlemleri**, kullanıcı girdilerini temizleme, parçalama, arama ve dönüştürme süreçlerinin temelidir. Bir metnin belirli bir bölümünü kesip almak için **dilimleme (slicing)** söz dizimi **`metin[baslangic:bitis:adim]`** kullanılır (bitiş indeksi dâhil değildir; örneğin `"Bilisim"[0:4]` → `"Bili"`, adım `-1` verilirse **`metin[::-1]`** metni ters çevirir). Ayrıca `.strip()` boşlukları siler, `.upper()`/`.lower()` harf dönüşümü yapar, `.replace()` alt metni değiştirir, `.split()` kelimelere böler, `.find()` veya `in` alt metin arar. Stringler **değiştirilemez (immutable)** olduğundan her işlem yeni bir metin döndürür.',
          points: [
            '**Dilimleme (Slicing — `metin[baslangic:bitis:adim]`):** `"Python"[0:3]` → `"Pyt"`, `"Python"[2:]` → `"thon"`, ters çevirme `"Python"[::-1]` → `"nohtyP"` üretir.',
            '**Temizleme & Dönüşüm:** `.strip()` baş/son boşlukları temizler, `.upper()`/`.lower()` büyük/küçük harf çevirir, `.replace(eski, yeni)` karakter değiştirir.',
            '**İnceleme & Arama:** `len(metin)` uzunluğu, `metin[0]` ilk karakteri, `metin[-1]` son karakteri, `.find("a")` veya `in` alt metnin varlığını bulur.',
            '**Bölme & Birleştirme:** `.split()` metni ayırıcıya göre listeye böler, `" ".join(liste)` liste elemanlarını tek metinde birleştirir.'
          ],
          tip: 'Kullanıcıdan alınan e-posta veya kullanıcı adlarını karşılaştırmadan önce `.strip().lower()` ile normalize etmek hatalı eşleşmeleri önler.',
          example: 'ham = "  python programlama temelleri  "\ntemiz = ham.strip().replace("python", "PYTHON")\nkelimeler = temiz.split(" ")\nprint(temiz)\nprint("Kelime sayisi:", len(kelimeler), "Ilk harf:", temiz[0])',
          exampleOut: 'PYTHON programlama temelleri\nKelime sayisi: 3 Ilk harf: P',
          starter: '# Metnin bosluklarini temizle, buyuk harfe cevir ve kelime sayisini yazdir\ncumle = "  bilisim teknolojileri alani  "\n',
          solution: 'cumle = "  bilisim teknolojileri alani  "\ntemiz = cumle.strip().upper()\nkelimeler = temiz.split(" ")\nprint(temiz)\nprint("Kelime:", len(kelimeler))',
          task: '`cumle` metninin baş/son boşluklarını `.strip()` ile sil, `.upper()` ile büyüt ve `.split(" ")` kullanarak kelime sayısını yazdır.',
          hint: '`temiz = cumle.strip().upper()` ve `len(temiz.split(" "))` kullan.',
          check: { contains: ['strip(', 'upper(', 'split('], outContains: ['3'] },
          eval: [
            {
              q: '`"  merhaba  ".strip().upper()` ifadesinin sonucu nedir?',
              opts: ['"  MERHABA  "', '"MERHABA"', '"merhaba"', '"Merhaba"'],
              ans: 1,
              exp: '`.strip()` baştaki ve sondaki boşlukları kaldırır, `.upper()` tüm harfleri büyütür.'
            },
            {
              q: 'Bir metnin içinde aranan ifadenin geçip geçmediğini kontrol etmek için hangi operatör kullanılır?',
              opts: ['in', '//', '**', '!='],
              ans: 0,
              exp: '`"py" in "python"` ifadesi alt metin varsa `True`, yoksa `False` döndürür.'
            },
            {
              q: '`kelime = "Bilisim"` metni üzerinde dilimleme (slicing) yapan `kelime[0:4]` ve `kelime[::-1]` ifadelerinin sonuçları sırasıyla nedir?',
              opts: ['"Bilis" ve "Bilisim"', '"Bili" ve "misiliB"', '"ilis" ve "m"', '"Bil" ve "misil"'],
              ans: 1,
              exp: '`kelime[0:4]` 0, 1, 2, 3 indekslerini (`"Bili"`, 4 dâhil değil) alır; `kelime[::-1]` ise `-1` adımla metni sondan başa ters çevirir (`"misiliB"`).'
            }
          ]
        },
        // 21
        {
          unit: 'HATA YAKALAMA İŞLEMLERİ',
          kazanim: 'İstisna işlemlerini açıklar.',
          topics: [
            'ĞRENME BİRİMİ 8: HATA YAKALAMA İŞLEMLERİ',
            '8. HATA YAKALAMA İŞLEMLERİ',
            '8.1. Hata Kavramı ve Hata Türleri',
            '8.1.1. Hata Nedir?',
            '8.1.2. Hata Türleri'
          ],
          mode: 'python',
          theory: '**İstisna (Exception)**, yazım (sözdizimi) kurallarına tamamen uygun olan bir programın çalışma zamanında beklenmedik bir durumla karşılaşmasıyla ortaya çıkan hatadır. Sıfıra bölme, sayı olmayan metni `int()` ile dönüştürme, liste sınırının dışına taşma veya olmayan bir dosyayı açmaya çalışma en yaygın istisnalardır. İstisnalar önceden öngörülüp yönetilmezse program aniden sonlanır (çöker); hata türlerini doğru tanımak ise güvenilir ve kullanıcı dostu yazılımlar yazmanın ilk adımıdır.',
          points: [
            '**`ZeroDivisionError`:** Matematiksel olarak tanımsız olan sıfıra bölme (`10 / 0`) yapıldığında oluşur.',
            '**`ValueError` & `TypeError`:** `int("abc")` gibi geçersiz değer dönüşümlerinde `ValueError`, `"5" + 3` gibi uyumsuz tip işlemlerinde `TypeError` oluşur.',
            '**`IndexError` & `KeyError`:** Liste boyutunu aşan indekste `IndexError`, sözlükte bulunmayan anahtarda `KeyError` fırlatılır.',
            '**`SyntaxError` vs İstisna:** `SyntaxError` program hiç başlamadan yakalanan yazım hatasıdır; istisnalar ise program çalışırken (runtime) oluşur.'
          ],
          tip: 'Hata mesajının en alt satırındaki istisna adını (`ValueError`, `IndexError` vb.) okumak sorunun kökünü saniyeler içinde gösterir.',
          example: '# Sifira bolme istisnasini onceden kontrol etme\npay = 100\npayda = 0\nif payda == 0:\n  print("Hata: Sifira bolme (ZeroDivisionError) engellendi!")\nelse:\n  print("Sonuc:", pay / payda)',
          exampleOut: 'Hata: Sifira bolme (ZeroDivisionError) engellendi!',
          starter: '# Liste indeksinin guvenli olup olmadigini kontrol ederek IndexError onle\ndizim = [10, 20, 30]\nindeks = 5\n',
          solution: 'dizim = [10, 20, 30]\nindeks = 5\nif indeks >= 0 and indeks < len(dizim):\n  print("Eleman:", dizim[indeks])\nelse:\n  print("Gecersiz indeks: IndexError onlendi")',
          task: '`indeks` değerinin `dizim` listesinin sınırları içinde olup olmadığını kontrol et; aralık dışındaysa `"IndexError"` içeren bir uyarı yazdır.',
          hint: '`if indeks >= 0 and indeks < len(dizim):` koşuluyla kontrol yap.',
          check: { contains: ['if', 'len('], outContains: ['indexerror'] },
          eval: [
            {
              q: '`int("dokuz")` ifadesi çalıştırıldığında Python hangi istisna türünü üretir?',
              opts: ['ZeroDivisionError', 'ValueError', 'IndexError', 'SyntaxError'],
              ans: 1,
              exp: '`"dokuz"` sayısal bir tam sayı değerine dönüştürülemeyeceği için `ValueError` oluşur.'
            },
            {
              q: '3 elemanlı bir listede `liste[5]` erişimi yapıldığında hangi istisna oluşur?',
              opts: ['IndexError', 'NameError', 'ZeroDivisionError', 'ImportError'],
              ans: 0,
              exp: 'Geçerli indeks aralığı dışına çıkıldığında `IndexError` istisnası fırlatılır.'
            }
          ]
        },
        // 22
        {
          unit: 'HATA YAKALAMA İŞLEMLERİ',
          kazanim: 'Try-except bloklarını kullanır.',
          topics: [
            '8.2. Hata Yakalama',
            '8.3. Python Hata Türleri',
            '8.3.1. Birden Fazla “Except” Bloğu'
          ],
          mode: 'python',
          theory: '**`try-except`** yapısı, çalışma anında hata üretme riski bulunan komutları `try` bloğunun korumasına alarak programın çökmesini engeller. `try` içinde bir istisna oluştuğunda kalan satırlar atlanır ve akış doğrudan eşleşen `except` bloğuna geçer. Tek bir genel `except:` yazmak yerine **`except ValueError:`**, **`except ZeroDivisionError:`** gibi birden fazla özel `except` bloğu kullanmak her hata türüne uygun mesaj vermek ve gerçek hataları gizlememek açısından en doğru yaklaşımdır.',
          points: [
            '**`try:` Bloğu:** Yalnızca hata olasılığı bulunan kritik satırlar (tür dönüşümü, bölme, dosya/ağ erişimi) buraya yazılır.',
            '**Birden Fazla `except` Bloğu:** Aynı `try` altında `ValueError`, `ZeroDivisionError` ve `IndexError` için ayrı ayrı kurtarma adımları tanımlanabilir.',
            '**Hata Olmazsa Akış:** `try` bloğu hatasız tamamlandığında `except` bloklarının tamamı atlanır (varsa `else:` bloğu çalışır).',
            '**Güvenilirlik:** Hatalı kullanıcı girişi programı kapatmak yerine anlaşılır uyarı verip tekrar deneme imkânı sunar.'
          ],
          tip: 'Tüm programı tek bir `try` içine almak yerine yalnızca hata riski taşıyan satırları `try` bloğuna koy.',
          example: 'girdi = "yirmi"\ntry:\n  sayi = int(girdi)\n  print("Karesi:", sayi ** 2)\nexcept ValueError:\n  print("Lutfen gecerli bir tam sayi giriniz.")',
          exampleOut: 'Lutfen gecerli bir tam sayi giriniz.',
          starter: '# 100 / bolen islemini try-except ile guvenli hale getir\nbolen = 0\n',
          solution: 'bolen = 0\ntry:\n  sonuc = 100 / bolen\n  print("Sonuc:", sonuc)\nexcept ZeroDivisionError:\n  print("Sifira bolme hatasi yakalandi!")',
          task: '`100 / bolen` işlemini `try-except` bloğu içine al ve `bolen = 0` olduğunda hata mesajı yazdırarak programın çökmesini engelle.',
          hint: '`try:` bloğunda `sonuc = 100 / bolen`, `except:` bloğunda `print(...)` yaz.',
          check: { contains: ['try:', 'except'], outContains: ['sifira'] },
          eval: [
            {
              q: '`try` bloğu içinde hiçbir hata oluşmazsa `except` bloğuna ne olur?',
              opts: ['Yine de çalışır', 'Atlanır ve çalıştırılmaz', 'Program durur', 'İki kez çalışır'],
              ans: 1,
              exp: '`except` bloğu yalnızca `try` bloğunda bir istisna fırlatıldığında devreye girer.'
            },
            {
              q: 'Birden fazla `except` bloğu kullanmanın temel amacı nedir?',
              opts: ['Kodu uzatmak', 'Farklı hata türlerine özel ve doğru tepkiler verebilmek', 'Döngü oluşturmak', 'Değişken silmek'],
              ans: 1,
              exp: 'Her hata türü (ör. `ValueError` ve `ZeroDivisionError`) için ayrı kullanıcı mesajı ve kurtarma adımı tanımlanabilir.'
            },
            {
              q: '`try:` içinde `x = int("on")` ve ardından `y = 10 / 0` satırları varsa, hangi `except` bloğu tetiklenir?',
              opts: ['`except ZeroDivisionError:`', '`except ValueError:` (ilk hata oluştuğu anda akış except\'e geçer)', 'Her ikisi aynı anda çalışır', 'Hiçbiri çalışmaz'],
              ans: 1,
              exp: '`int("on")` ilk satırda `ValueError` ürettiği anda `try` bloğunun geri kalanı atlanır ve doğrudan `except ValueError:` bloğu çalışır.'
            }
          ]
        },
        // 23
        {
          unit: 'HATA YAKALAMA İŞLEMLERİ',
          kazanim: 'Finally bloğunu kullanır.',
          topics: [
            '8.3.2. “as” İfadesi ile Orijinal Hata Mesajı Gösterme',
            '8.3.3. “finally” bloğu',
            '8.3.4. “raise” ifadesi',
            '8.3.5. “assert” ifadesi'
          ],
          mode: 'python',
          theory: 'Hata yönetiminde **`finally`** bloğu, `try` içinde hata oluşsa da oluşmasa da **her koşulda** çalıştırılır; açık dosyaları kapatma veya veritabanı bağlantısını sonlandırma gibi temizlik işleri burada yapılır. Python\'da **`as` ifadesi** (`except ValueError as hata: print(hata)`) oluşan istisnanın orijinal teknik hata mesajını yakalayıp loglamayı sağlar. Ayrıca **`raise`** (`if yas < 0: raise ValueError("Yas negatif olamaz")`) programcının iş kuralına aykırı durumlarda kendi istisnasını fırlatmasına, **`assert`** (`assert notu <= 100, "Not 100den buyuk olamaz"`) ise test sürecinde varsayımları doğrulamaya yarar.',
          points: [
            '**`as` İfadesi:** `except ValueError as hata:` yazımı Python\'ın ürettiği orijinal istisna nesnesini `hata` değişkenine aktararak teşhis ve loglama sağlar.',
            '**`finally:` Bloğu:** İstisna oluşsa da oluşmasa da mutlaka çalışarak dosya/ağ kaynak sızıntılarını önler.',
            '**`raise` İfadesi:** Örneğin `if bakiye < 0: raise ValueError("Yetersiz bakiye")` şeklinde özel doğrulama hatası fırlatır.',
            '**`assert` İfadesi:** `assert payda != 0, "Payda sifir olamaz"` koşulu `False` olduğunda `AssertionError` üreterek geliştirme aşamasında hataları erken yakalar.'
          ],
          tip: 'Veritabanı veya dosya bağlantısı açtığında kapatma komutunu `finally` bloğuna veya `with` yapısına koymak en güvenli uygulamadır.',
          example: '# try-except sonrasi her durumda calisan temizlik adimi (finally mantigi)\nbaglanti = "ACIK"\ntry:\n  sonuc = 50 / 0\n  print(sonuc)\nexcept ZeroDivisionError:\n  print("Islem hatasi yakalandi.")\nbaglanti = "KAPALI"\nprint("Temizlik tamamlandi, baglanti:", baglanti)',
          exampleOut: 'Islem hatasi yakalandi.\nTemizlik tamamlandi, baglanti: KAPALI',
          starter: '# Yas negatifse uyari ver, try-except ile donusum yap ve her durumda "Oturum kapandi" yaz\ngirdi = "abc"\n',
          solution: 'girdi = "abc"\ntry:\n  yas = int(girdi)\n  print("Yas:", yas)\nexcept ValueError:\n  print("Gecersiz yas degeri.")\nprint("Oturum kapandi.")',
          task: '`girdi` metnini `try-except` içinde `int()` ile dönüştürmeyi dene; hata yakalandıktan sonra her durumda `"Oturum kapandi."` temizlik mesajını yazdır.',
          hint: '`try:` ve `except:` bloklarının hemen altına `print("Oturum kapandi.")` ekle.',
          check: { contains: ['try:', 'except'], outContains: ['oturum kapandi'] },
          eval: [
            {
              q: '`try-except-finally` yapısında `finally` bloğu ne zaman çalışır?',
              opts: ['Sadece hata olduğunda', 'Sadece hata olmadığında', 'Hata olsa da olmasa da her zaman', 'Hiçbir zaman'],
              ans: 2,
              exp: '`finally` bloğu istisna durumundan bağımsız olarak her koşulda yürütülür.'
            },
            {
              q: 'Programcının belirli bir koşulda bilinçli olarak istisna fırlatmak için kullandığı deyim hangisidir?',
              opts: ['raise', 'continue', 'print', 'split'],
              ans: 0,
              exp: '`raise ValueError("Geçersiz değer")` gibi ifadelerle özel kurallara uymayan durumlarda hata fırlatılır.'
            },
            {
              q: '`except ValueError as hata:` ifadesindeki `as hata` bölümü ne işe yarar?',
              opts: [
                'Oluşan istisnanın orijinal hata nesnesini ve mesajını `hata` değişkenine aktararak görüntülemeyi/loglamayı sağlar.',
                'Hatayı tamamen siler ve `try` bloğunu baştan çalıştırır.',
                'Yeni bir dosya oluşturur.',
                'Programı derler.'
              ],
              ans: 0,
              exp: '`as` anahtar kelimesi yakalanan istisna nesnesini bir değişkene bağlayarak orijinal teknik hata detayına erişmeyi sağlar.'
            }
          ]
        },
        // 24
        {
          unit: 'DOSYA İŞLEMLERİ',
          kazanim: 'Programlama dilinde dosya okuma işlemlerini yapar.',
          topics: [
            '9. DOSYA İŞLEMLERİ',
            '9.1. Çalışma Dizini Ayarları ve Klasör Oluşturma',
            '9.1.1. Yol (Path) Tanımlama'
          ],
          mode: 'python',
          theory: 'Program kapandığında RAM bellekteki değişkenler silinir; verileri diskte kalıcı olarak saklamak için **dosya işlemleri** kullanılır. Python\'da dosyalar **`with open(yol, "r", encoding="utf-8") as f:`** yapısıyla okuma modunda açılır; `with` bağlam yöneticisi blok bitince veya hata oluşsa bile dosyayı otomatik kapatır. İşletim sistemleri arasında (`/ ` ve `\\` farkı olmadan) güvenli **dosya yolu (path)** oluşturmak için **`os.path.join("veriler", "notlar.txt")`** veya modern **`pathlib.Path("veriler") / "notlar.txt"`** yaklaşımları tercih edilir.',
          points: [
            '**`os.path.join` & `pathlib`:** Windows ve Linux dizin ayırıcı farklarını otomatik yöneterek taşınabilir mutlak veya göreli dosya yolları oluşturur.',
            '**Okuma Metotları:** `.read()` tüm metni, `.readline()` tek satırı, `.readlines()` satır listesini verir; büyük dosyalarda `for satir in f:` bellek dostudur.',
            '**`with open(..., "r", encoding="utf-8")`:** Türkçe karakterlerin (`ğ, ü, ş, ı, ö, ç`) bozulmadan okunmasını ve dosyanın otomatik kapanmasını garanti eder.',
            '**Çalışma Dizini:** `os.getcwd()` aktif çalışma klasörünü gösterir, `os.chdir()` çalışma dizinini değiştirir.'
          ],
          tip: 'Dosyaları `with open("notlar.txt", "r", encoding="utf-8") as f:` ile açarsan hata oluşsa bile dosya otomatik kapanır.',
          example: '# Dosya yolu birlestirme ve satir satir okuma simulasyonu\ndizin = "C:/LittleCode/veriler"\ndosya_adi = "ogrenciler.txt"\nyol = dizin + "/" + dosya_adi\nsatirlar = ["Ali,90", "Ayse,95", "Kerem,82"]\nprint("Acilan dosya:", yol)\nfor s in satirlar:\n  parca = s.split(",")\n  print(parca[0], "->", parca[1])',
          exampleOut: 'Acilan dosya: C:/LittleCode/veriler/ogrenciler.txt\nAli -> 90\nAyse -> 95\nKerem -> 82',
          starter: '# Verilen kayit satirlarini okuyup sadece 85 ve ustu not alanlari yazdir\nkayitlar = ["Ece:92", "Mert:74", "Deniz:88"]\n',
          solution: 'kayitlar = ["Ece:92", "Mert:74", "Deniz:88"]\nfor satir in kayitlar:\n  parca = satir.split(":")\n  if int(parca[1]) >= 85:\n    print(parca[0], parca[1])',
          task: '`kayitlar` dosya satırlarını `for` döngüsü ve `.split(":")` ile ayrıştırıp notu `85` ve üzeri olan öğrencileri yazdır.',
          hint: '`parca = satir.split(":")` yaptıktan sonra `int(parca[1]) >= 85` koşulunu kontrol et.',
          check: { contains: ['for', 'split(', 'int('], outContains: ['ece', 'deniz'] },
          eval: [
            {
              q: 'Python\'da bir dosyayı Türkçe karakterler bozulmadan okuma modunda açmak için hangi mod ve kodlama kullanılır?',
              opts: ['"w", encoding="ascii"', '"r", encoding="utf-8"', '"x", encoding="bin"', '"d", encoding="utf-8"'],
              ans: 1,
              exp: '`"r"` (read) okuma modunu, `encoding="utf-8"` ise Türkçe karakter desteğini sağlar.'
            },
            {
              q: 'Dosya açarken `with open(...) as f:` yapısının en büyük avantajı nedir?',
              opts: ['Dosyayı şifreler', 'Blok bitince dosyayı otomatik olarak kapatır', 'Dosyayı internete yükler', 'Sadece sayısal veri okur'],
              ans: 1,
              exp: '`with` bağlam yöneticisi iş bittiğinde veya hata oluştuğunda `f.close()` işlemini otomatik yapar.'
            }
          ]
        },
        // 25
        {
          unit: 'DOSYA İŞLEMLERİ',
          kazanim: 'Dosya oluşturma ve yazma işlemlerini yapar.',
          topics: [
            '9.1.2. Yolu Bilinen Klasör veya Dosyanın Var Olup Olmadığını Kontrol Etme',
            '9.1.3. Klasör Oluşturma',
            '9.1.4. Dosyalara Erişme ve Okuma'
          ],
          mode: 'python',
          theory: 'Python\'da yeni dosya oluşturmak ve veri yazmak için `with open(yol, mod, encoding="utf-8") as f:` yapısı dört temel modla kullanılır: **`"r"`** yalnızca okuma, **`"w"` (write)** sıfırdan oluşturma/üzerine yazma, **`"a"` (append)** mevcut içeriği koruyarak sona ekleme ve **`"x"` (exclusive)** dosya zaten varsa `FileExistsError` vererek yanlışlıkla üzerine yazmayı engelleme modudur. Klasör yönetiminde **`os.path.exists()`** varlık kontrolü yapar; tek dizin için `os.mkdir()`, iç içe birden çok klasörü tek seferde güvenli oluşturmak için ise **`os.makedirs("yedek/2026", exist_ok=True)`** kullanılır.',
          points: [
            '**`"r"`, `"w"`, `"a"`, `"x"` Modları:** `"r"` okur, `"w"` eski içeriği silip baştan yazar, `"a"` sona ekler, `"x"` yalnızca dosya yoksa yeni dosya oluşturur.',
            '**`os.makedirs(..., exist_ok=True)`:** İç içe alt klasörleri tek komutla oluşturur ve klasör zaten varsa hata vermeden devam eder.',
            '**Varlık Kontrolü (`os.path.exists` / `Path.exists`):** Yazma, okuma veya klasör oluşturma öncesinde hedefin diskte olup olmadığını doğrular.',
            '**UTF-8 ve Satır Sonu:** `f.write("Kayıt\\n")` ile satır sonu karakteri eklenerek düzenli metin ve CSV kayıtları üretilir.'
          ],
          tip: 'Önemli bir günlük dosyasına yeni kayıt eklerken yanlışlıkla `"w"` kullanırsan önceki tüm kayıtlar silinir; ekleme için daima `"a"` kullan!',
          example: '# Dosyaya yazma (w) ve sonuna ekleme (a) davranisi\ndosya = []\ndosya.append("09:00 Sistem baslatildi")\ndosya.append("09:05 Kullanici giris yapti")\nprint("Toplam satir:", len(dosya))\nfor s in dosya:\n  print(s)',
          exampleOut: 'Toplam satir: 2\n09:00 Sistem baslatildi\n09:05 Kullanici giris yapti',
          starter: '# gunluk listesine "Yeni kayit eklendi" satirini ekle ve tum satirlari yazdir\ngunluk = ["Ilk kayit"]\n',
          solution: 'gunluk = ["Ilk kayit"]\ngunluk.append("Yeni kayit eklendi")\nfor satir in gunluk:\n  print(satir)\nprint("Satir sayisi:", len(gunluk))',
          task: '`gunluk` kayıt yapısına `"Yeni kayit eklendi"` satırını ekle (append mantığı), tüm satırları ve toplam satır sayısını yazdır.',
          hint: '`gunluk.append("Yeni kayit eklendi")` kullanıp `for` ile yazdır.',
          check: { contains: ['append(', 'for'], outContains: ['yeni kayit eklendi', '2'] },
          eval: [
            {
              q: 'Mevcut bir metin dosyasının içeriğini silmeden sonuna yeni satır eklemek için `open()` fonksiyonunda hangi mod kullanılır?',
              opts: ['"r"', '"w"', '"a"', '"b"'],
              ans: 2,
              exp: '`"a"` (append) modu önceki verileri koruyarak dosyanın sonuna ekleme yapar.'
            },
            {
              q: 'Bir klasörün veya dosyanın diskte var olup olmadığını kontrol etmek için `os.path` modülünde hangi fonksiyon kullanılır?',
              opts: ['os.path.exists()', 'os.path.delete()', 'os.path.print()', 'os.path.sort()'],
              ans: 0,
              exp: '`os.path.exists(yol)` belirtilen dosya veya klasör varsa `True`, yoksa `False` döndürür.'
            },
            {
              q: 'Aynı adda bir dosya zaten mevcutsa üzerine yanlışlıkla yazılmasını önlemek ve hata fırlatmasını sağlamak için `open()` hangi modla açılmalıdır?',
              opts: ['"w"', '"a"', '"x"', '"r"'],
              ans: 2,
              exp: '`"x"` (exclusive creation) modu dosya yoksa yeni oluşturur, zaten varsa `FileExistsError` fırlatarak mevcut veriyi korur.'
            }
          ]
        },
        // 26
        {
          unit: 'DOSYA İŞLEMLERİ',
          kazanim: 'Dosya silme ve yedekleme işlemlerini yapar.',
          topics: [
            '9.2. Dosya Oluşturma ve Yazma',
            '9.3. Dosya Silme ve Yedekleme'
          ],
          mode: 'python',
          theory: 'Dosya yönetiminde gereksiz geçici dosyaların temizlenmesi **`os.remove()`**, boş klasör silme `os.rmdir()`, güvenli kopyalama ve **yedekleme (backup)** işlemleri ise **`shutil`** modülüyle gerçekleştirilir. Özellikle **`shutil.copy2(kaynak, hedef)`** fonksiyonu dosyanın yalnızca içeriğini değil, oluşturulma ve son değiştirilme zaman damgası gibi **üstverilerini (metadata)** de koruyarak kopyalar. Silme komutları dosyayı Geri Dönüşüm Kutusu\'na göndermeden kalıcı olarak sildiği için işlem öncesi varlık kontrolü ve tarih damgalı yedek alma kritik güvenlik kuralıdır.',
          points: [
            '**`shutil.copy2(kaynak, hedef)`:** Dosya içeriğinin yanında değiştirilme tarihi ve izinler gibi üstverileri de koruyarak yedekleme yapar.',
            '**`os.remove(yol)`:** Belirtilen dosyayı diskten doğrudan ve kalıcı olarak siler (Geri Dönüşüm Kutusu\'na göndermez).',
            '**Ön Kontrol (`os.path.exists`):** Silme veya kopyalama öncesi dosya varlığını doğrulamak `FileNotFoundError` çökmesini önler.',
            '**Tarih Damgalı Yedekleme:** `veriler_2026_05_19.bak` biçiminde sürümlemek gerektiğinde önceki çalışma durumuna geri dönmeyi sağlar.'
          ],
          tip: 'Yedek dosyalarına `veriler_2026_05_19.bak` gibi tarih etiketi eklemek eski sürümlere dönmeyi kolaylaştırır.',
          example: '# Silme oncesi guvenli yedekleme akisi\ndosyalar = ["rapor.txt", "gecici.tmp", "notlar.txt"]\nyedekler = []\nfor d in dosyalar:\n  if d.endswith(".txt"):\n    yedekler.append(d + ".bak")\ndosyalar.remove("gecici.tmp")\nprint("Yedekler:", yedekler)\nprint("Kalanlar:", dosyalar)',
          exampleOut: "Yedekler: ['rapor.txt.bak', 'notlar.txt.bak']\nKalanlar: ['rapor.txt', 'notlar.txt']",
          starter: '# "eski.tmp" dosyasini sil ve "veri.csv" icin "veri.csv.bak" yedegini olustur\ndosyalar = ["veri.csv", "eski.tmp"]\nyedekler = []\n',
          solution: 'dosyalar = ["veri.csv", "eski.tmp"]\nyedekler = []\nyedekler.append("veri.csv.bak")\ndosyalar.remove("eski.tmp")\nprint("Yedek:", yedekler)\nprint("Aktif:", dosyalar)',
          task: '`yedekler` listesine `"veri.csv.bak"` yedeğini ekle, `dosyalar` listesinden `"eski.tmp"` dosyasını `.remove()` ile sil ve iki listeyi yazdır.',
          hint: '`yedekler.append("veri.csv.bak")` ve `dosyalar.remove("eski.tmp")` satırlarını yaz.',
          check: { contains: ['append(', 'remove('], outContains: ['veri.csv.bak', 'veri.csv'] },
          eval: [
            {
              q: 'Python\'da bir dosyayı yedeklemek amacıyla başka bir dizine kopyalamak için en yaygın kullanılan standart modül hangisidir?',
              opts: ['shutil', 'math', 'random', 'turtle'],
              ans: 0,
              exp: '`shutil.copy()` ve `shutil.copy2()` dosyaları hedef dizine kopyalamak/yedeklemek için kullanılır.'
            },
            {
              q: '`os.remove()` ile bir dosyayı silmeden önce neden `os.path.exists()` kontrolü yapılmalıdır?',
              opts: ['Dosya boyutunu büyütmek için', 'Dosya yoksa oluşacak `FileNotFoundError` hatasını önlemek için', 'Dosyayı sıkıştırmak için', 'Renk ayarını korumak için'],
              ans: 1,
              exp: 'Olmayan bir dosyayı silmeye çalışmak `FileNotFoundError` üretir; varlık kontrolü bu hatayı engeller.'
            }
          ]
        }
      ]
    },
    // ==================== 2. BİLİŞİM TEKNOLOJİLERİNİN TEMELLERİ (50 KAZANIM) ====================
    {
      id: 'bilisim-temelleri',
      title: 'Bilişim Teknolojilerinin Temelleri',
      grade: '9. Sınıf',
      hours: '3 Saat/Hafta',
      icon: '🖥️',
      color: '#087f70',
      defaultMode: 'net',
      desc: 'Bilişim etiği, bilgi güvenliği, dijital dönüşüm, iç ve dış donanım montajı, açık/kapalı kaynak işletim sistemi kurulumu, arıza giderme ve temel bilgisayar ağları.',
      items: [
        // 1
        {
          unit: 'BİLİŞİM ETİĞİ',
          kazanim: 'Bilişim teknolojilerini ve internet (genel ağ) ortamını kullanma ve yönetme sürecinde dikkat edilmesi gereken etik ilkeleri açıklar.',
          topics: [
            '1. Bilişim Etiği',
            '1.1. Etik Ve Bilişim Etiği Kavramları',
            '1.1.1. Etik Ve Bilişim Etiği',
            '1.1.2. Bilişim Temel Hak Ve Özgürlükleri',
            '1.1.3. Kod Yazımında Etik İlkeler',
            '1.1.4. Sosyal Medya Etiği',
            '1.1.5. İnternet Etiği'
          ],
          mode: 'case',
          theory: '**Bilişim etiği**, bilgisayar, internet ve sosyal medya ortamlarında bireylerin haklarına, kişisel verilerin mahremiyetine ve dijital emeğe saygılı davranmayı düzenleyen ahlaki ve mesleki ilkeler bütünüdür. Yazılım geliştirirken gizli arka kapı veya izinsiz takip mekanizması eklememek, başkalarının hesaplarına ve kişisel verilerine izinsiz erişmemek, çevrimiçi iletişimde siber zorbalıktan kaçınmak ve kullanılan her içerikte kaynak göstermek temel sorumluluklardır. Dijital ortamda gerçekleştirilen her eylem kalıcı iz bıraktığı için hem yasal hem etik farkındalık gerektirir.',
          points: [
            '**Mahremiyet ve KVKK:** Kişisel veriler yalnızca açık rıza, ölçülülük ve yasal amaç doğrultusunda işlenmeli ve korunmalıdır.',
            '**Kod Yazım Etiği:** Yazılımlar gizli arka kapı, izinsiz veri toplama veya kullanıcıyı yanıltan karanlık tasarım örüntüleri içermemelidir.',
            '**İnternet ve Sosyal Medya Etiği:** Doğrulanmamış bilgi yaymamak, siber zorbalıktan kaçınmak ve alıntılarda kaynak göstermek esastır.',
            '**Bilişim Hak ve Özgürlükleri:** Bilgiye erişim ve ifade özgürlüğü, başkalarının özel hayatının gizliliği ve telif hakları sınırında kullanılır.'
          ],
          tip: 'Dijital ortamda paylaştığın her içerik kalıcı bir dijital ayak izi bırakır; paylaşmadan önce doğruluğunu ve etik uygunluğunu sorgula.',
          sim: {
            scenario: 'Okul laboratuvarında bir arkadaşın sosyal medya hesabını açık unutmuş. Aynı bilgisayara oturduğunda bilişim etiğine uygun davranış hangisidir?',
            options: [
              { text: 'Hesaptan güvenli şekilde çıkış yapıp arkadaşını bilgilendiririm.', ok: true, exp: 'Başkasının dijital mahremiyetine saygı göstermek ve güvenlik açığını bildirmek bilişim etiğinin temelidir.' },
              { text: 'Şaka amaçlı profilinden kısa bir paylaşım yapıp kapatırım.', ok: false, exp: 'İzinsiz erişim ve başkası adına paylaşım yapmak hem etik dışıdır hem de bilişim suçudur.' },
              { text: 'Mesajlarına hızlıca göz atıp tarayıcıyı kapatırım.', ok: false, exp: 'Kişisel verilere izinsiz bakmak özel hayatın gizliliğini ihlal eder.' }
            ]
          },
          eval: [
            {
              q: 'Aşağıdakilerden hangisi kod yazımında etik ilkelere AYKIRI bir davranıştır?',
              opts: ['Kullanıcı parolalarını şifreleyerek saklamak', 'Açık kaynak kütüphanelerin lisans şartlarına uymak', 'Kullanıcının haberi olmadan konum verisini gizlice sunucuya göndermek', 'Hataları şeffaf biçimde raporlamak'],
              ans: 2,
              exp: 'Kullanıcı rızası olmadan gizli veri toplamak bilişim etiğini ve veri gizliliği ilkelerini açıkça ihlal eder.'
            },
            {
              q: 'Sosyal medya ve internet etiğinde "dijital ayak izi" neyi ifade eder?',
              opts: ['Bilgisayarın elektrik tüketimini', 'Kullanıcının çevrimiçi ortamda bıraktığı paylaşım, yorum ve erişim izlerini', 'Modemin sinyal gücünü', 'Ekran çözünürlüğünü'],
              ans: 1,
              exp: 'Çevrimiçi ortamda yapılan her paylaşım, beğeni ve işlem kalıcı dijital ayak izi oluşturur.'
            }
          ]
        },
        // 2
        {
          unit: 'BİLİŞİM ETİĞİ',
          kazanim: 'Bilgi güvenliğinin önemini açıklar.',
          topics: [
            '1.2. Bilgi Ve Bilgi Güvenliği',
            '1.3. Temel Güvenlik Prensipleri',
            '1.3.1. Bilgisayar Açılış Güvenliği',
            '1.3.2. Parola Güvenliği Prensipleri',
            '1.3.3. İnternet Erişim Güvenliği'
          ],
          mode: 'case',
          theory: '**Bilgi güvenliği**, hem dijital hem fiziksel ortamdaki kurumsal ve kişisel verilerin yetkisiz erişime, değiştirilmeye, ifşaya veya yok edilmeye karşı korunması sürecidir. Bilgi güvenliği **CIA üçgeni** olarak bilinen üç temel ilke üzerine kurulur: **Gizlilik (Confidentiality)**, **Bütünlük (Integrity)** ve **Erişilebilirlik (Availability)**. Bilgisayar açılış güvenliği (BIOS/UEFI ve oturum parolası), karmaşık ve benzersiz parola politikaları, iki faktörlü doğrulama (2FA) ve şifreli HTTPS erişimi bu üç ilkeyi günlük yaşamda güvence altına alır.',
          points: [
            '**Gizlilik (Confidentiality):** Bilgiye yalnızca yetkili kişi ve sistemlerin erişebilmesi; şifreleme ve erişim denetimiyle sağlanır.',
            '**Bütünlük (Integrity):** Bilginin saklama ve iletim sırasında yetkisiz değişikliğe uğramadan doğruluğunu ve eksiksizliğini korumasıdır.',
            '**Erişilebilirlik (Availability):** Yetkili kullanıcıların ihtiyaç duyduğu anda verilere ve servislere kesintisiz ulaşabilmesidir.',
            '**Açılış ve Parola Güvenliği:** BIOS/UEFI parolası, disk şifreleme ve en az 12 karakterli karmaşık parolalar ilk savunma katmanıdır.'
          ],
          tip: 'Güçlü bir parola en az 12 karakterli olmalı; büyük/küçük harf, rakam ve sembol içermeli, kişisel bilgilerden oluşmamalıdır.',
          sim: {
            scenario: 'Yeni kurduğun okul proje sunucusu için yönetici parolası belirleyeceksin. Bilgi güvenliği ilkelerine en uygun seçim hangisidir?',
            options: [
              { text: 'Hatırlaması kolay olsun diye "okul1234" koyarım.', ok: false, exp: 'Kısa ve tahmin edilebilir parolalar sözlük ve kaba kuvvet saldırılarıyla saniyeler içinde kırılır.' },
              { text: 'En az 12 karakterli, harf-rakam-sembol karışık benzersiz bir parola ve 2FA kullanırım.', ok: true, exp: 'Karmaşık, benzersiz parola ve iki faktörlü doğrulama (2FA) yetkisiz erişimi güçlü biçimde engeller.' },
              { text: 'Kişisel sosyal medya şifremin aynısını sunucuda da kullanırım.', ok: false, exp: 'Aynı parolayı birden fazla hesapta kullanmak bir sızıntıda tüm sistemlerin ele geçirilmesine yol açar.' }
            ]
          },
          eval: [
            {
              q: 'Bilgi güvenliğinin üç temel ilkesi (CIA üçgeni) aşağıdakilerden hangisidir?',
              opts: ['Hız, Kapasite, Tasarım', 'Gizlilik, Bütünlük, Erişilebilirlik', 'Donanım, Yazılım, Kablo', 'Yedekleme, Silme, Kopyalama'],
              ans: 1,
              exp: 'Bilgi güvenliği gizlilik (confidentiality), bütünlük (integrity) ve erişilebilirlik (availability) üzerine kuruludur.'
            },
            {
              q: 'Bir bankacılık verisinin iletim sırasında saldırgan tarafından değiştirilmeden hedefe ulaşması hangi güvenlik ilkesiyle ilgilidir?',
              opts: ['Bütünlük', 'Tasarım', 'Erişilebilirlik', 'Çözünürlük'],
              ans: 0,
              exp: 'Bütünlük ilkesi verinin yetkisiz değişikliğe uğramadan orijinal hâlini korumasını garanti eder.'
            },
            {
              q: 'Bir okul bilgi sistemine yapılan yoğun DDoS saldırısı sonucunda öğrenci ve öğretmenlerin sisteme giriş yapamaması CIA üçgeninin hangi ilkesini doğrudan ihlal eder?',
              opts: ['Erişilebilirlik (Availability)', 'Gizlilik (Confidentiality)', 'Telif Hakkı', 'Tasarım Tescili'],
              ans: 0,
              exp: 'Hizmeti devre dışı bırakarak yetkili kullanıcıların sisteme erişimini kesen saldırılar doğrudan Erişilebilirlik ilkesini hedef alır.'
            }
          ]
        },
        // 3
        {
          unit: 'BİLİŞİM ETİĞİ',
          kazanim: 'Bilgi güvenliğine yönelik tehditleri açıklar',
          topics: [
            '1.2. Bilgi Ve Bilgi Güvenliği',
            '1.3. Temel Güvenlik Prensipleri',
            '1.3.1. Bilgisayar Açılış Güvenliği',
            '1.3.2. Parola Güvenliği Prensipleri',
            '1.3.3. İnternet Erişim Güvenliği'
          ],
          mode: 'case',
          theory: 'Bilgi güvenliğine yönelik tehditler; teknik saldırılar, zararlı yazılımlar ve insan faktörünü hedef alan yöntemler olmak üzere çok çeşitlidir. Başlıca tehditler arasında **zararlı yazılımlar** (virüs, kendi kendine ağda yayılan solucan/worm, yararlı gibi görünen truva atı/trojan, dosyaları şifreleyen fidye yazılımı/ransomware, tuş kaydedici/casus yazılım), **sosyal mühendislik ve oltalama (phishing)** saldırıları, **hizmet reddi (DDoS)**, ortadaki adam (MITM) dinlemeleri ve fiziksel hırsızlık/yangın riskleri bulunur. Tehdit mekanizmasını tanımak doğru önlemi seçmeyi sağlar.',
          points: [
            '**Oltalama (Phishing) & Sosyal Mühendislik:** Aciliyet ve korku yaratan sahte e-posta/SMS/web siteleriyle parola ve kart bilgisi çalar.',
            '**Fidye Yazılımı (Ransomware):** Diskteki dosyaları güçlü algoritmalarla şifreleyip erişimi engeller ve çözmek için fidye talep eder.',
            '**Truva Atı (Trojan) & Solucan (Worm):** Truva atı masum yazılım kılığında arka kapı açar; solucan kullanıcı tıklaması olmadan ağda yayılır.',
            '**DDoS ve Ortadaki Adam (MITM):** DDoS sunucuyu aşırı istekle kilitler; MITM şifresiz ortak ağlarda akan veriyi gizlice dinler.'
          ],
          tip: 'Gelen bir bağlantıya tıklamadan önce alan adını dikkatle incele; `banka-giris-guvenlik.xyz` gibi benzer görünen sahte adreslere kanma.',
          sim: {
            scenario: 'E-posta kutuna "Hesabınız 2 saat içinde kapatılacak, hemen şifrenizi doğrulayın" diyen ve resmi olmayan bir bağlantıya yönlendiren mesaj geldi. Ne yaparsın?',
            options: [
              { text: 'Bağlantıya tıklar, doğruysa şifremi güncellerim.', ok: false, exp: 'Aciliyet baskısı kuran sahte bağlantılar klasik oltalama (phishing) tuzağıdır.' },
              { text: 'Bağlantıya tıklamadan mesajı oltalama olarak işaretler, gerekirse resmi adresten kendim kontrol ederim.', ok: true, exp: 'Doğru! Şüpheli bağlantılara tıklamamak ve resmi kanaldan doğrulama yapmak kimlik avını etkisiz kılar.' },
              { text: 'E-postayı arkadaşlarıma da iletip gerçek olup olmadığını sorarım.', ok: false, exp: 'Zararlı bağlantıyı başkalarına iletmek tehdidin yayılmasına neden olur.' }
            ]
          },
          eval: [
            {
              q: 'Kullanıcının dosyalarını şifreleyip erişilemez hâle getiren ve şifre çözme anahtarı karşılığında para isteyen zararlı yazılım türü hangisidir?',
              opts: ['Fidye yazılımı (Ransomware)', 'Reklam engelleyici', 'Sürücü yazılımı', 'Derleyici'],
              ans: 0,
              exp: 'Ransomware (fidye yazılımı) verileri şifreleyerek erişilebilirlik ilkesini hedef alır.'
            },
            {
              q: 'Güvenilir bir kurum gibi görünerek sahte e-posta veya SMS ile parola çalmaya çalışan saldırı yöntemine ne ad verilir?',
              opts: ['Yedekleme', 'Oltalama (Phishing)', 'Sanallaştırma', 'Sıkıştırma'],
              ans: 1,
              exp: 'Oltalama (phishing), sosyal mühendislik kullanarak kullanıcıdan gizli bilgi almaya çalışır.'
            },
            {
              q: 'Kullanıcıya ücretsiz ve faydalı bir oyun ya da yardımcı program gibi görünüp kurulduğunda arka planda saldırgana gizli erişim sağlayan zararlı yazılım hangisidir?',
              opts: ['Truva Atı (Trojan)', 'Güvenlik Duvarı', 'Antivirüs', 'Yedekleme Yazılımı'],
              ans: 0,
              exp: 'Truva atları (Trojan) zararsız bir yazılım kılıfı altında sisteme sızar ve gizli arka kapı veya casus işlevler yürütür.'
            }
          ]
        },
        // 4
        {
          unit: 'BİLİŞİM ETİĞİ',
          kazanim: 'Kişisel bilgisayar ve ağ ortamında bilgi güvenliğini sağlamaya yönelik işlemleri yürütür.',
          topics: [
            '1.3.4. E-Posta Güvenliği',
            '1.3.5. Sosyal Medyaya Erişim Güvenliği',
            '1.3.6. Dosya Erişim Ve Paylaşım Güvenliği',
            '1.3.7. Zararlı Yazılımlardan Korunma Prensipleri'
          ],
          mode: 'case',
          theory: 'Kişisel bilgisayar ve ağ güvenliğini korumak için **işletim sistemi ve yazılımları güncel tutmak**, güvenilir **antivirüs ve güvenlik duvarı (firewall)** kullanmak, **iki faktörlü doğrulama (2FA)** etkinleştirmek ve paylaşılan dosyalarda **en az yetki (least privilege)** ilkesini uygulamak gerekir. Şüpheli e-posta ekleri ve korsan yazılımlar kesinlikle çalıştırılmamalıdır.',
          points: [
            '**Güncelleme:** Güvenlik yamaları bilinen zafiyetlerin saldırganlarca kullanılmasını önler.',
            '**Dosya paylaşım güvenliği:** Herkese açık paylaşım yerine yalnızca gerekli kişilere salt okunur/düzenleme yetkisi verilir.',
            '**Düzenli yedekleme (3-2-1 kuralı):** Kritik veriler çevrimdışı veya güvenli bulut ortamında yedeklenmelidir.'
          ],
          tip: 'Ortak/halka açık Wi-Fi ağlarında bankacılık veya parola girişi yapmaktan kaçın; zorunluysa şifreli bağlantıları (HTTPS/VPN) tercih et.',
          sim: {
            scenario: 'Proje grubunla bulut klasöründe ders notları paylaşacaksın. Dosya erişim güvenliği açısından en doğru yapılandırma hangisidir?',
            options: [
              { text: '"Bağlantıya sahip herkes düzenleyebilir" seçeneğini açarım.', ok: false, exp: 'Herkese açık düzenleme yetkisi yetkisiz silme, bozma veya veri sızıntısı riski oluşturur.' },
              { text: 'Yalnızca grup üyelerinin e-posta adreslerine ihtiyaç duydukları düzeyde (görüntüleme/düzenleme) yetki veririm.', ok: true, exp: 'En az yetki ilkesiyle yalnızca yetkili kişilere gerekli izni tanımlamak dosya güvenliğini sağlar.' },
              { text: 'Ortak tek bir kullanıcı adı ve şifreyi sohbet grubuna yazarım.', ok: false, exp: 'Hesap paylaşımı kimin ne değişiklik yaptığını izlemeyi imkânsız kılar ve güvenlik açığı doğurur.' }
            ]
          },
          eval: [
            {
              q: 'Ağ üzerinden gelen ve giden trafiği belirli güvenlik kurallarına göre denetleyen sistem hangisidir?',
              opts: ['Güvenlik duvarı (Firewall)', 'Metin editörü', 'Yazıcı sürücüsü', 'Disk biçimlendirici'],
              ans: 0,
              exp: 'Güvenlik duvarı, izin verilmeyen ağ bağlantılarını engelleyerek sistemi korur.'
            },
            {
              q: 'Kullanıcı hesabında parola dışında telefona gelen tek kullanımlık doğrulama kodunun da istenmesine ne ad verilir?',
              opts: ['İki faktörlü doğrulama (2FA)', 'Disk bölümleme', 'Ağ maskeleme', 'Sıkıştırma'],
              ans: 0,
              exp: '2FA, parolanız ele geçirilse bile ikinci doğrulama katmanı sayesinde hesabı korur.'
            }
          ]
        },
        // 5
        {
          unit: 'BİLİŞİM ETİĞİ',
          kazanim: 'Fikri mülkiyet hakkını açıklar.',
          topics: [
            '1.4. Fikrî Ve Sınai Mülkiyet',
            '1.4.1. Telif Hakkı',
            '1.4.2. Marka',
            '1.4.3. Patent',
            '1.4.4. Faydalı Model',
            '1.4.5. Tasarım',
            '1.4.6. Ticari Sır'
          ],
          mode: 'case',
          theory: '**Fikrî ve sınai mülkiyet hakları**, insan zekâsının ürünü olan yazılım, sanat eseri, teknik buluş, marka ve endüstriyel tasarımları yasal koruma altına alır. **5846 sayılı FSEK** kapsamındaki **telif hakkı (©)**, eser (kaynak kodu, kitap, müzik, grafik) üretildiği anda tescile gerek kalmadan koruma sağlar. **6769 sayılı SMK** kapsamındaki **patent**, **faydalı model**, **marka (®)** ve **tasarım** ise Türk Patent ve Marka Kurumu nezdinde tescille korunan sınai haklardır; gizli algoritmalar ise **ticari sır** olarak saklanır.',
          points: [
            '**Telif Hakkı (5846 FSEK):** Bilgisayar programları, kaynak kodları, grafik ve metin eserlerinin izinsiz kopyalanmasını eser doğduğu anda önler.',
            '**Patent & Faydalı Model (6769 SMK):** Yeni ve sanayiye uygulanabilir teknik buluşlara belirli süre (patent 20 yıl, faydalı model 10 yıl) tekel hakkı tanır.',
            '**Marka ve Tasarım:** Kurumun ayırt edici ad/logosunu (marka) ve ürünün özgün dış görünümünü (tasarım) tescille taklitlere karşı korur.',
            '**Ticari Sır & Açık Lisanslar:** Gizli formül/algoritmalar ticari sırla korunur; açık kaynak yazılımlarda MIT, GPL, Creative Commons şartlarına uyulur.'
          ],
          tip: 'Projende kullandığın görsel, ikon ve kütüphanelerin lisans türünü (MIT, GPL, Creative Commons) mutlaka kontrol et ve gerekiyorsa atıf ver.',
          sim: {
            scenario: 'Okul web siten için internette bulduğun ücretli bir tasarım şablonunu lisanssız olarak kopyalayıp kullanman önerildi. Fikri mülkiyet açısından ne yapmalısın?',
            options: [
              { text: 'Eğitim projesi olduğu için lisanssız kullanmakta sakınca yoktur.', ok: false, exp: 'Lisans sahibi izin vermedikçe ticari bir eseri izinsiz kopyalamak telif hakkı ihlalidir.' },
              { text: 'Lisans satın alırım ya da açık lisanslı (CC/MIT) bir şablon seçip kaynak gösteririm.', ok: true, exp: 'Doğru! Telif haklarına saygı göstermek ve uygun lisansla çalışmak hem etik hem yasal zorunluluktur.' },
              { text: 'Sadece renklerini değiştirip kendi tasarımım gibi yayımlarım.', ok: false, exp: 'Küçük değişiklikler yapmak izinsiz kopyalamayı yasal hâle getirmez.' }
            ]
          },
          eval: [
            {
              q: 'Bir yazılımcının yazdığı özgün program kodu hangi fikrî mülkiyet hakkı kapsamında eser oluştuğu anda korunur?',
              opts: ['Coğrafi işaret', 'Telif hakkı', 'Ticari unvan', 'Trafik ruhsatı'],
              ans: 1,
              exp: 'Bilgisayar programları eser niteliğindedir ve oluşturulduğu andan itibaren telif hakkı koruması altındadır.'
            },
            {
              q: 'Bir işletmenin mal veya hizmetlerini diğerlerinden ayırt etmeyi sağlayan ad, logo veya işaret hangi kavramla korunur?',
              opts: ['Marka', 'Ticari sır', 'Telif', 'İzdüşüm'],
              ans: 0,
              exp: 'Marka tescili, bir işletmenin özgün adını ve logosunu taklitlere karşı yasal olarak korur.'
            },
            {
              q: 'Yeni, buluş basamağı içeren ve sanayiye uygulanabilir teknik bir icada Türkiye\'de tescil yoluyla 20 yıl koruma sağlayan sınai mülkiyet hakkı hangisidir?',
              opts: ['Patent', 'Telif Hakkı', 'Marka', 'Alan Adı'],
              ans: 0,
              exp: 'Patent, teknik bir problemin yeni ve özgün çözümüne tescille 20 yıl boyunca izinsiz üretimi engelleme hakkı verir.'
            }
          ]
        },
        // 6
        {
          unit: 'DİJİTAL DÖNÜŞÜM',
          kazanim: 'Birinci sanayi devrimini açıklar.',
          topics: [
            '2. Dijital Dönüşüm',
            '2.1. Birinci Sanayi Devrimi',
            '2.2. İkinci Sanayi Devrimi',
            '2.3. Üçüncü Sanayi Devrimi'
          ],
          mode: 'case',
          theory: '**Birinci Sanayi Devrimi (Endüstri 1.0)**, 18. yüzyılın ikinci yarısında İngiltere\'de başlayarak **su ve buhar gücünün** üretim mekanizmalarına uygulanmasıyla insanlık tarihini kökten değiştirmiştir. James Watt\'ın verimli buhar makinesini geliştirmesiyle el tezgâhlarından **mekanik dokuma tezgâhlarına**, demir-çelik dökümhanelerine ve buharlı lokomotiflere geçilmiştir. Bu dönüşüm üretim hızını katlayarak modern fabrika düzenini, kentleşmeyi ve küresel ticareti doğurmuştur.',
          points: [
            '**Temel Enerji Kaynağı:** Kömür, su ve yüksek basınçlı buhar gücü (James Watt\'ın buhar makinesi).',
            '**Üretim Dönüşümü:** Kas ve hayvan gücüne dayalı el işçiliğinden mekanik makinelerle fabrika üretimine geçiş.',
            '**Ulaşım ve Lojistik:** Buharlı lokomotifler ve buharlı gemiler hammadde ve ürün taşımacılığını hızlandırdı.',
            '**Toplumsal Etki:** Kırdan sanayi kentlerine yoğun göç ve ücretli işçi sınıfının ortaya çıkışı gerçekleşti.'
          ],
          tip: 'Sanayi devrimlerini sırayla kodla: **1.0 Buhar**, **2.0 Elektrik**, **3.0 Bilgisayar/Otomasyon**, **4.0 Siber-Fiziksel/Yapay Zekâ**.',
          sim: {
            scenario: 'Sanayi tarihi müzesinde 1780\'li yıllara ait bir tekstil atölyesini anlatan pano hazırlıyorsun. Endüstri 1.0\'ı en doğru temsil eden teknoloji hangisidir?',
            options: [
              { text: 'Buhar makinesiyle çalışan mekanik dokuma tezgâhı', ok: true, exp: 'Endüstri 1.0\'ın ayırt edici özelliği su ve buhar gücüyle çalışan mekanik üretim sistemleridir.' },
              { text: 'Elektrikli seri üretim montaj bandı', ok: false, exp: 'Elektrik enerjisi ve seri montaj bandı İkinci Sanayi Devrimi\'nin (Endüstri 2.0) ürünüdür.' },
              { text: 'PLC kontrollü robotik kol', ok: false, exp: 'Elektronik kontrol ve PLC otomasyonu Üçüncü Sanayi Devrimi\'ne (Endüstri 3.0) aittir.' }
            ]
          },
          eval: [
            {
              q: 'Birinci Sanayi Devrimi\'nin (Endüstri 1.0) temel itici gücü aşağıdakilerden hangisidir?',
              opts: ['Yapay zekâ', 'Buhar gücü ve mekanikleşme', 'Bulut bilişim', 'İnternet'],
              ans: 1,
              exp: 'Endüstri 1.0, su ve buhar gücüyle çalışan mekanik üretim makineleriyle başlamıştır.'
            },
            {
              q: 'Birinci Sanayi Devrimi ilk olarak hangi ülkede ve hangi sektörde belirginleşmiştir?',
              opts: ['Japonya – Yazılım', 'İngiltere – Tekstil ve demir-çelik', 'Brezilya – Tarım', 'Norveç – Telekomünikasyon'],
              ans: 1,
              exp: '18. yüzyıl sonlarında İngiltere\'de tekstil tezgâhlarının buhar gücüyle mekanikleşmesi devrimi başlatmıştır.'
            }
          ]
        },
        // 7
        {
          unit: 'DİJİTAL DÖNÜŞÜM',
          kazanim: 'İkinci sanayi devrimi açıklar.',
          topics: [
            '2. Dijital Dönüşüm',
            '2.1. Birinci Sanayi Devrimi',
            '2.2. İkinci Sanayi Devrimi',
            '2.3. Üçüncü Sanayi Devrimi'
          ],
          mode: 'case',
          theory: '**İkinci Sanayi Devrimi (Endüstri 2.0)**, 19. yüzyılın sonları ile 20. yüzyılın başlarında **elektrik enerjisi**, **içten yanmalı motorlar** ve **hareketli montaj hattı** sayesinde **seri üretime (mass production)** geçilmesini sağlamıştır. Henry Ford\'un otomotiv fabrikalarında yaygınlaştırdığı iş bölümü ve standartlaştırılmış değiştirilebilir parçalar, birim üretim maliyetini ve süresini çarpıcı biçimde düşürerek ürünlerin geniş kitlelere ulaşmasını mümkün kılmıştır.',
          points: [
            '**Temel Enerji:** Elektrik enerjisinin fabrikalara dağıtılması ve petrol tabanlı içten yanmalı motorlar.',
            '**Seri Üretim Bandı:** Hareketli montaj hattı ve uzmanlaşmış iş bölümüyle yüksek adetli standart üretim.',
            '**Standart Parçalar:** Birbiriyle birebir uyumlu yedek parçalar bakım ve montajı hızlandırdı.',
            '**İletişim Atılımı:** Telgraf ve telefonun yaygınlaşmasıyla işletmeler arası koordinasyon ve lojistik güçlendi.'
          ],
          tip: 'Endüstri 2.0 denildiğinde akla ilk gelecek iki anahtar kelime **elektrik enerjisi** ve **seri üretim bandı**dır.',
          sim: {
            scenario: 'Bir otomobil fabrikasında her işçinin tüm aracı üretmek yerine montaj bandında tek bir standart parçayı elektrikli aletlerle takması hangi sanayi devriminin yeniliğidir?',
            options: [
              { text: 'Endüstri 1.0 — Buharlı atölye modeli', ok: false, exp: 'Endüstri 1.0 mekanikleşmeyi getirdi ancak elektrikli seri montaj hattı henüz yoktu.' },
              { text: 'Endüstri 2.0 — Elektrik ve iş bölümüne dayalı seri üretim', ok: true, exp: 'Elektrik enerjisi, standart parçalar ve hareketli montaj hattı Endüstri 2.0\'ın temelidir.' },
              { text: 'Endüstri 4.0 — Otonom dijital ikiz üretimi', ok: false, exp: 'Endüstri 4.0 internet bağlantılı otonom sistemler ve yapay zekâ odaklıdır.' }
            ]
          },
          eval: [
            {
              q: 'İkinci Sanayi Devrimi\'ni (Endüstri 2.0) diğerlerinden ayıran en belirgin yenilik hangisidir?',
              opts: ['Buharlı gemiler', 'Elektrik enerjisi ve seri üretim montaj hatları', 'Blokzincir teknolojisi', '3B yazıcılar'],
              ans: 1,
              exp: 'Elektriğin fabrikalarda kullanılması ve montaj hatlarıyla seri üretim Endüstri 2.0\'ı tanımlamıştır.'
            },
            {
              q: 'Standartlaştırılmış parçalar ve iş bölümü sayesinde üretim süresini ve birim maliyeti hızla düşüren yaklaşım hangisidir?',
              opts: ['El tezgâhı üretimi', 'Seri üretim (Mass production)', 'Tekil zanaatçılık', 'Kâğıt tabanlı arşivleme'],
              ans: 1,
              exp: 'Seri üretim aynı standart üründen kısa sürede yüksek miktarda ve düşük maliyetle üretim yapılmasını sağlamıştır.'
            }
          ]
        },
        // 8
        {
          unit: 'DİJİTAL DÖNÜŞÜM',
          kazanim: 'Üçüncü sanayi devrimini açıklar.',
          topics: [
            '2. Dijital Dönüşüm',
            '2.1. Birinci Sanayi Devrimi',
            '2.2. İkinci Sanayi Devrimi',
            '2.3. Üçüncü Sanayi Devrimi'
          ],
          mode: 'case',
          theory: '**Üçüncü Sanayi Devrimi (Endüstri 3.0)**, 1960\'lı yılların sonlarından itibaren **elektronik**, **yarı iletken transistörler**, **mikroişlemciler**, **bilgisayarlar** ve **programlanabilir mantıksal denetleyicilerin (PLC)** üretim hatlarına girmesiyle başlamıştır. "Dijital Devrim" olarak da adlandırılan bu dönemde tekrarlı fiziksel işler elektronik otomasyona ve ilk endüstriyel robot kollarına devredilmiş; bilgi teknolojileri, kişisel bilgisayarlar ve internetin temelleri atılmıştır.',
          points: [
            '**Temel Teknolojiler:** Transistör, entegre devre, mikroişlemci, PLC ve programlanabilir ilk endüstriyel robotlar.',
            '**Elektronik Otomasyon:** İnsan müdahalesini azaltan, önceden programlanmış hassas ve hızlı üretim hatları kuruldu.',
            '**Dijitalleşme Başlangıcı:** Analog kayıt sistemlerinden bilgisayar tabanlı dijital veri işleme ve yazılıma geçildi.',
            '**İnternet ve Telekomünikasyon:** Küresel bilgi paylaşımının ve modern bilişim sektörünün altyapısı bu dönemde oluştu.'
          ],
          tip: 'Endüstri 3.0\'da makineler **programlanabilir** hâle geldi; Endüstri 4.0\'da ise birbiriyle **haberleşen ve öğrenen** hâle geldiler.',
          sim: {
            scenario: 'Bir fabrikada insan gücüyle yapılan kaynak işlemlerinin önceden programlanmış PLC ve elektronik kontrol panelleriyle otomatikleştirilmesi hangi dönemi örnekler?',
            options: [
              { text: 'Birinci Sanayi Devrimi', ok: false, exp: 'Birinci devrim buharlı mekanik sistemlerle sınırlıydı.' },
              { text: 'İkinci Sanayi Devrimi', ok: false, exp: 'İkinci devrimde elektrikli bantlar vardı ancak mikroişlemci/PLC otomasyonu yoktu.' },
              { text: 'Üçüncü Sanayi Devrimi (Dijital ve Elektronik Otomasyon)', ok: true, exp: 'Bilgisayarlar, elektronik bileşenler ve PLC tabanlı otomasyon Endüstri 3.0\'ın temelidir.' }
            ]
          },
          eval: [
            {
              q: 'Üçüncü Sanayi Devrimi\'nin (Endüstri 3.0) üretimde otomasyonu mümkün kılan temel bileşeni hangisidir?',
              opts: ['Kömür kazanı', 'Elektronik, bilgisayarlar ve PLC sistemleri', 'Su değirmeni', 'Buhar türbini'],
              ans: 1,
              exp: 'Mikroişlemciler ve PLC (Programlanabilir Mantıksal Denetleyici) sistemleri Endüstri 3.0 otomasyonunu başlatmıştır.'
            },
            {
              q: 'Endüstri 3.0\'ın "Dijital Devrim" olarak da anılmasının temel nedeni nedir?',
              opts: ['Mekanik saatlerin icadı', 'Analog sistemlerden bilgisayar ve bilgi teknolojilerine geçilmesi', 'Demiryollarının açılması', 'Buharlı lokomotif kullanımı'],
              ans: 1,
              exp: 'Bilgisayarların, yarı iletkenlerin ve yazılımın sanayiye entegre olması dijital dönüşümü başlatmıştır.'
            }
          ]
        },
        // 9
        {
          unit: 'DİJİTAL DÖNÜŞÜM',
          kazanim: 'Dördüncü sanayi devrimini açıklar.',
          topics: [
            '2.4. Dördüncü Sanayi Devrimi',
            '2.5. Dijital Dönüşüm Kavramları',
            '2.6. Büyük Veri Teknolojileri'
          ],
          mode: 'case',
          theory: '**Dördüncü Sanayi Devrimi (Endüstri 4.0)**, fiziksel üretim araçlarının **siber-fiziksel sistemler**, **Nesnelerin İnterneti (IoT)**, **yapay zekâ**, **bulut bilişim** ve **büyük veri** ile bütünleşerek otonom karar verebilmesidir. Akıllı fabrikalarda makineler birbiriyle gerçek zamanlı haberleşir, arızaları önceden tahmin eder ve kişiye özel üretimi esnek biçimde yönetir.',
          points: [
            '**Siber-Fiziksel Sistemler (CPS):** Sensörler ve yazılımlar aracılığıyla fiziksel dünya ile dijital ikizleri birleştirir.',
            '**Yatay ve dikey entegrasyon:** Tedarik zincirinden müşteriye kadar tüm süreçler veriyle anlık bağlıdır.',
            '**Kestirimci bakım:** Sensör verileri analiz edilerek makine arızalanmadan önce bakım planlanır.'
          ],
          tip: 'Endüstri 4.0\'ı özetleyen en net fark: Makineler yalnızca programlanmakla kalmaz, **ağ üzerinden veri paylaşır ve veriden öğrenir**.',
          sim: {
            scenario: 'Bir akıllı fabrikada CNC tezgâhındaki titreşim sensörü veriyi buluta aktarıyor, yapay zekâ arızayı 3 gün önceden tahmin edip bakım ekibine iş emri açıyor. Bu süreç hangi kavramın örneğidir?',
            options: [
              { text: 'Endüstri 4.0 ve kestirimci bakım', ok: true, exp: 'IoT sensörleri, bulut ve yapay zekânın birleşerek arızayı önceden öngörmesi Endüstri 4.0\'ın tipik uygulamasıdır.' },
              { text: 'Endüstri 1.0 mekanik üretimi', ok: false, exp: 'Endüstri 1.0\'da sensör veya dijital veri analizi bulunmaz.' },
              { text: 'Manuel reaktif tamir yöntemi', ok: false, exp: 'Reaktif tamir makine bozulduktan sonra yapılır; oysa burada arıza önceden kestirilmektedir.' }
            ]
          },
          eval: [
            {
              q: 'Aşağıdakilerden hangisi Dördüncü Sanayi Devrimi\'nin (Endüstri 4.0) temel bileşenlerinden biri DEĞİLDİR?',
              opts: ['Nesnelerin İnterneti (IoT)', 'Yapay zekâ ve büyük veri analitiği', 'Kömürle çalışan buhar kazanı', 'Siber-fiziksel sistemler'],
              ans: 2,
              exp: 'Buhar kazanı Endüstri 1.0\'a aittir; Endüstri 4.0 IoT, yapay zekâ, bulut ve siber-fiziksel sistemlere dayanır.'
            },
            {
              q: 'Akıllı fabrikalarda makinelerin arıza vermeden önce sensör verileriyle uyarılmasına ne ad verilir?',
              opts: ['Kestirimci bakım (Predictive Maintenance)', 'Seri montaj', 'Buharlı bakım', 'Elle ölçüm'],
              ans: 0,
              exp: 'Kestirimci bakım, titreşim ve sıcaklık gibi sensör verilerini analiz ederek plansız duruşları önler.'
            }
          ]
        },
        // 10
        {
          unit: 'DİJİTAL DÖNÜŞÜM',
          kazanim: 'Dijital dönüşüm kavramlarını açıklar.',
          topics: [
            '2.4. Dördüncü Sanayi Devrimi',
            '2.5. Dijital Dönüşüm Kavramları',
            '2.6. Büyük Veri Teknolojileri'
          ],
          mode: 'case',
          theory: '**Dijital dönüşüm**, yalnızca kâğıt belgeleri tarayıcıdan geçirip bilgisayara aktarmak (**sayısallaştırma / digitization**) değil; iş süreçlerini, kurum kültürünü ve müşteri deneyimini dijital teknolojilerle baştan tasarlamaktır. E-Devlet, temassız bankacılık, çevrimiçi eğitim ve veri odaklı karar alma dijital dönüşümün günlük yaşamdaki yansımalarıdır.',
          points: [
            '**Sayısallaştırma (Digitization):** Fiziksel belgenin PDF/dijital veriye çevrilmesidir.',
            '**Dijitalleştirme (Digitalization):** Mevcut iş akışlarının dijital araçlarla hızlandırılmasıdır.',
            '**Dijital dönüşüm:** Veri ve teknoloji odağında tamamen yeni hizmet modelleri ve verimli süreçler oluşturmaktır.'
          ],
          tip: 'Dijital dönüşümün başarısı yalnızca yazılım satın almaya değil, çalışanların dijital yetkinliğine ve süreçlerin yenilenmesine bağlıdır.',
          sim: {
            scenario: 'Bir okul yönetimi yalnızca kâğıt yoklama defterini tarayıp PDF olarak saklamak yerine; anlık yoklama, veli bilgilendirme ve devamsızlık analizi yapan dijital bir platforma geçiyor. Bu geçiş hangisini tanımlar?',
            options: [
              { text: 'Sadece basit dosya sıkıştırma', ok: false, exp: 'Burada yalnızca dosya formatı değişmiyor, tüm hizmet süreci yenileniyor.' },
              { text: 'Kapsamlı dijital dönüşüm', ok: true, exp: 'İş süreçlerinin uçtan uca veri odaklı ve etkileşimli hâle getirilmesi gerçek dijital dönüşümdür.' },
              { text: 'Donanım eskimesi', ok: false, exp: 'Süreç iyileştirmesi donanım eskimesiyle ilgili değildir.' }
            ]
          },
          eval: [
            {
              q: 'Kâğıt üzerindeki bir formun yalnızca taranıp dijital görüntüye çevrilmesi ile tüm iş süreçlerinin veri odaklı yeniden tasarlanması arasındaki fark nedir?',
              opts: ['İkisi tamamen aynıdır', 'İlki sayısallaştırma, ikincisi dijital dönüşümdür', 'İlki yapay zekâ, ikincisi donanım montajıdır', 'Fark yoktur'],
              ans: 1,
              exp: 'Sayısallaştırma veriyi dijitale çevirir; dijital dönüşüm ise iş modelini ve süreçleri kökten geliştirir.'
            },
            {
              q: 'Türkiye\'de vatandaşların pek çok kamu hizmetine tek kapıdan çevrimiçi ulaşabilmesi hangi dönüşümün örneğidir?',
              opts: ['E-Devlet dijital dönüşümü', 'Birinci Sanayi Devrimi', 'Analog arşivleme', 'Fiziksel kablolama'],
              ans: 0,
              exp: 'E-Devlet Kapısı kamu hizmetlerinde zaman ve maliyet tasarrufu sağlayan kapsamlı bir dijital dönüşüm örneğidir.'
            }
          ]
        },
        // 11
        {
          unit: 'DİJİTAL DÖNÜŞÜM',
          kazanim: 'Büyük veri teknolojilerini açıklar.',
          topics: [
            '2.4. Dördüncü Sanayi Devrimi',
            '2.5. Dijital Dönüşüm Kavramları',
            '2.6. Büyük Veri Teknolojileri'
          ],
          mode: 'case',
          theory: '**Büyük veri (Big Data)**, geleneksel veritabanı araçlarıyla işlenemeyecek kadar büyük, hızlı akan ve çeşitli yapıdaki veri yığınlarının anlamlı bilgiye dönüştürülmesidir. Büyük veri genellikle **5V** bileşeniyle tanımlanır: **Hacim (Volume)**, **Hız (Velocity)**, **Çeşitlilik (Variety)**, **Doğruluk (Veracity)** ve **Değer (Value)**.',
          points: [
            '**Çeşitlilik:** Yapısal (tablolar) ve yapısal olmayan (video, ses, sosyal medya, sensör logları) verileri kapsar.',
            '**Değer üretimi:** Ham verinin tek başına anlamı yoktur; analiz edilip karar desteğine dönüştüğünde değer kazanır.',
            '**Kullanım alanları:** Akıllı şehir trafiği, sağlık teşhis desteği, e-ticaret öneri sistemleri ve dolandırıcılık tespiti.'
          ],
          tip: 'Büyük verinin 5V kuralını hatırla: **Volume** (Hacim), **Velocity** (Hız), **Variety** (Çeşitlilik), **Veracity** (Doğruluk), **Value** (Değer).',
          sim: {
            scenario: 'Bir e-ticaret platformu saniyede binlerce tıklama, ürün yorumu ve ödeme kaydını analiz ederek sahte kart işlemlerini anında engelliyor. Burada hangi büyük veri bileşenleri öne çıkar?',
            options: [
              { text: 'Sadece küçük metin dosyası depolama', ok: false, exp: 'Saniyede binlerce heterojen kaydın anlık analizi basit metin depolamasının çok ötesindedir.' },
              { text: 'Yüksek hız (Velocity), çeşitlilik (Variety) ve değer (Value) odaklı büyük veri analitiği', ok: true, exp: 'Gerçek zamanlı akan çeşitli verilerden dolandırıcılık önleme değeri üretmek büyük verinin özüdür.' },
              { text: 'Çevrimdışı kâğıt arşivleme', ok: false, exp: 'Anlık tespit yalnızca dijital büyük veri işleme sistemleriyle mümkündür.' }
            ]
          },
          eval: [
            {
              q: 'Büyük verinin 5V özelliklerinden "Variety" (Çeşitlilik) neyi ifade eder?',
              opts: ['Verinin yalnızca sayılardan oluşmasını', 'Metin, görüntü, ses, sensör kaydı gibi farklı biçimlerdeki verilerin bir arada bulunmasını', 'Bilgisayar kasasının rengini', 'İnternet kablo uzunluğunu'],
              ans: 1,
              exp: 'Variety, yapısal tabloların yanında video, ses, e-posta ve sensör verisi gibi çok çeşitli veri türlerini ifade eder.'
            },
            {
              q: 'Büyük veri analizinde "Veracity" (Doğruluk) neden kritiktir?',
              opts: ['Hatalı ve kirli veriler yanlış iş kararlarına yol açtığı için', 'Dosya adını uzattığı için', 'Monitör parlaklığını artırdığı için', 'Sadece depolama alanı kapladığı için'],
              ans: 0,
              exp: 'Veri güvenilir ve tutarlı olmazsa yapılan analizler ve yapay zekâ modelleri hatalı sonuç üretir.'
            }
          ]
        },
        // 12
        {
          unit: 'DİJİTAL DÖNÜŞÜM',
          kazanim: 'Arttırılmış gerçeklik ve sanallaştırmayı açıklar.',
          topics: [
            '2.7. Artırılmış Gerçeklik Ve Sanallaştırma',
            '2.8. Simülasyon Sistemleri',
            '2.8.1. Sanal Fabrika',
            '2.8.2. Dijital Fabrika',
            '2.8.3. Dijital İkiz'
          ],
          mode: 'case',
          theory: '**Artırılmış Gerçeklik (AR)**, gerçek fiziksel dünyanın üzerine kamera/gözlük aracılığıyla dijital nesneler ve bilgiler bindirir; **Sanal Gerçeklik (VR)** ise kullanıcıyı tamamen dijital olarak üretilmiş bir ortama taşır. **Sanallaştırma (Virtualization)** ise tek bir fiziksel sunucu veya bilgisayarda birden fazla izole sanal makinenin (VM) aynı anda çalıştırılmasını sağlar.',
          points: [
            '**AR vs VR:** AR gerçek dünyayı dijital katmanla zenginleştirir; VR kullanıcıyı tümüyle sanal bir sahneye alır.',
            '**Donanım sanallaştırma:** Hypervisor yazılımları (VirtualBox, VMware vb.) tek donanımda birden fazla işletim sistemi çalıştırır.',
            '**Maliyet ve güvenlik:** Sanallaştırma sunucu kaynaklarını verimli kullanır ve deney/test için izole ortam sunar.'
          ],
          tip: 'Yeni bir işletim sistemi kurulumunu denemek veya şüpheli bir yazılımı test etmek için ana sistem yerine **sanal makine (VM)** kullanmak çok güvenlidir.',
          sim: {
            scenario: 'Bilişim sınıfında tek bir fiziksel bilgisayarda mevcut Windows sistemini bozmadan hem Pardus hem Ubuntu kurulumu pratik etmek istiyorsun. Hangi teknolojiyi kullanmalısın?',
            options: [
              { text: 'Sanallaştırma yazılımı (VirtualBox / VMware) ile sanal makineler oluştururum.', ok: true, exp: 'Sanallaştırma, ana işletim sistemini etkilemeden izole sanal makinelerde farklı sistemleri test etmeyi sağlar.' },
              { text: 'Her deneme için diski tamamen biçimlendiririm.', ok: false, exp: 'Diski sürekli biçimlendirmek veri kaybına ve büyük zaman israfına yol açar.' },
              { text: 'Sadece monitörü değiştiririm.', ok: false, exp: 'Monitör görüntüleme birimidir; işletim sistemi çalıştırmaz.' }
            ]
          },
          eval: [
            {
              q: 'Akıllı telefon kamerasını bir makineye tuttuğunuzda gerçek görüntünün üzerinde parça adları ve bakım adımlarının belirmesi hangi teknolojidir?',
              opts: ['Artırılmış Gerçeklik (AR)', 'Disk birleştirme', 'Sabit disk montajı', 'Faks iletişimi'],
              ans: 0,
              exp: 'AR, gerçek dünya görüntüsünün üzerine gerçek zamanlı dijital bilgi ve 3B nesneler ekler.'
            },
            {
              q: 'Tek bir fiziksel bilgisayar üzerinde birden fazla bağımsız işletim sisteminin eş zamanlı çalışmasını sağlayan teknoloji hangisidir?',
              opts: ['Sanallaştırma (Virtualization)', 'Tarama', 'Yazdırma', 'Pah kırma'],
              ans: 0,
              exp: 'Sanallaştırma (hypervisor), CPU/RAM/disk kaynaklarını paylaşarak birden fazla sanal makine çalıştırır.'
            }
          ]
        },
        // 13
        {
          unit: 'DİJİTAL DÖNÜŞÜM',
          kazanim: 'Simülasyon sistemlerini açıklar.',
          topics: [
            '2.7. Artırılmış Gerçeklik Ve Sanallaştırma',
            '2.8. Simülasyon Sistemleri',
            '2.8.1. Sanal Fabrika',
            '2.8.2. Dijital Fabrika',
            '2.8.3. Dijital İkiz'
          ],
          mode: 'case',
          theory: '**Simülasyon sistemleri**, gerçek bir makinenin, ağın veya üretim hattının davranışını bilgisayar ortamında matematiksel ve görsel olarak taklit ederek risk almadan test yapılmasını sağlar. **Dijital ikiz (Digital Twin)** ise fiziksel bir varlığın gerçek zamanlı sensör verileriyle sürekli güncellenen canlı dijital kopyasıdır; **sanal ve dijital fabrikalar** üretim planlamasını henüz makine kurulmadan doğrulamayı mümkün kılar.',
          points: [
            '**Risk ve maliyet düşüşü:** Pahalı veya tehlikeli senaryolar (uçuş eğitimi, fabrika hattı değişikliği) güvenle sınanır.',
            '**Dijital İkiz:** Tek seferlik statik model değil, fiziksel cihazdan canlı veri alıp durumunu yansıtan dinamik ikizdir.',
            '**Sanal/Dijital Fabrika:** Üretim darboğazlarını, robot yollarını ve enerji tüketimini önceden optimize eder.'
          ],
          tip: 'Simülasyon ile dijital ikiz arasındaki ana fark: Dijital ikiz gerçek fiziksel nesneye **canlı sensör verisiyle** bağlıdır.',
          sim: {
            scenario: 'Yeni kurulacak robotik montaj hattında robot kollarının çarpışıp çarpışmayacağını fiziksel kurulum yapmadan önce doğrulamak istiyorsun. En verimli yaklaşım nedir?',
            options: [
              { text: 'Robotları hemen satın alıp kurar, çarpışma olursa yerini değiştiririm.', ok: false, exp: 'Fiziksel deneme-yanılma yüksek maliyet, cihaz hasarı ve iş güvenliği riski doğurur.' },
              { text: 'Dijital fabrika simülasyon ortamında çalışma alanlarını ve hareket yollarını önceden test ederim.', ok: true, exp: 'Simülasyon sistemleri kurulum öncesi çarpışma ve verimlilik hatalarını sıfır fiziksel riskle tespit eder.' },
              { text: 'Yalnızca tahmini kâğıt kroki ile kurulum yaparım.', ok: false, exp: 'Statik kroki 3B hareket ve zamanlama çakışmalarını gösteremez.' }
            ]
          },
          eval: [
            {
              q: 'Fiziksel bir makinenin gerçek zamanlı sensör verileriyle sürekli güncellenen dijital kopyasına ne ad verilir?',
              opts: ['Dijital İkiz (Digital Twin)', 'Statik fotoğraf', 'Kısayol simgesi', 'Yedek kablo'],
              ans: 0,
              exp: 'Dijital ikiz, fiziksel sistemin anlık verilerini yansıtarak izleme ve optimizasyon sağlar.'
            },
            {
              q: 'Üretim veya ağ tasarımında simülasyon kullanmanın en önemli yararı nedir?',
              opts: ['Maliyeti artırmak', 'Fiziksel kurulumdan önce hataları düşük maliyet ve sıfır riskle görmek', 'İnternet hızını düşürmek', 'Elektrik tüketimini artırmak'],
              ans: 1,
              exp: 'Simülasyon, gerçek dünyada pahalıya mal olacak tasarım hatalarını önceden yakalamayı sağlar.'
            }
          ]
        },
        // 14
        {
          unit: 'DİJİTAL DÖNÜŞÜM',
          kazanim: 'Otomasyon ve sensör teknolojilerini açıklar.',
          topics: [
            '2.9. Otomasyon Ve Sensör Teknolojileri',
            '2.9.1. Sensörler',
            '2.9.2. Otomasyon Sistemlerinde Kullanılan Sensörler',
            '2.9.3. Akıllı Ev Sistemleri',
            '2.9.4. Akıllı Fabrikalar',
            '2.10. Bulut Bilişim Sistemleri',
            '2.11. Siber Güvenlik Sistemleri'
          ],
          mode: 'case',
          theory: '**Sensörler**, fiziksel ortamdaki sıcaklık, nem, ışık, hareket, mesafe, gaz veya basınç gibi büyüklükleri algılayıp mikrodenetleyicinin anlayabileceği elektriksel/dijital sinyale çeviren elektronik algılayıcılardır. **Otomasyon sistemleri**, sensörlerden toplanan veriyi mikrodenetleyici veya PLC üzerinde yazılımla işleyip **aktüatörleri** (motor, röle, selenoid vana, lamba) insan müdahalesi olmadan otomatik yönetir. Enerji tasarruflu **akıllı ev sistemleri** ve yüksek verimli **akıllı fabrikalar** bu "algıla–karar ver–uygula" mimarisiyle çalışır.',
          points: [
            '**Algıla → İşle → Uygula:** Sensör (girdi) → Mikrodenetleyici/PLC (karar) → Aktüatör (fiziksel çıktı) temel otomasyon döngüsüdür.',
            '**Yaygın Sensörler:** DHT11/DHT22 (sıcaklık/nem), LDR (ışık), PIR (hareket), HC-SR04 (mesafe), MQ-2 (yanıcı gaz/duman).',
            '**Aktüatörler (Eyleyiciler):** Dijital kontrol sinyalini fiziksel harekete, ışığa veya anahtarlamaya çeviren motor, röle ve vanalardır.',
            '**Enerji ve Güvenlik Verimliliği:** Akıllı binalarda yalnızca ihtiyaç anında iklimlendirme/aydınlatma çalıştırılır, gaz kaçağında vana otomatik kapanır.'
          ],
          tip: 'Otomasyon projesinde doğru sensörü seçmek kadar yanlış tetiklemeleri önleyecek eşik değer (threshold) belirlemek de önemlidir.',
          sim: {
            scenario: 'Okul koridorlarında gereksiz elektrik tüketimini azaltmak için yalnızca birisi geçtiğinde ve ortam karanlıkken lambaların yanmasını istiyorsun. Hangi sensör ikilisi uygundur?',
            options: [
              { text: 'PIR hareket sensörü + LDR ışık sensörü', ok: true, exp: 'PIR insan hareketini, LDR ise ortamın karanlık olup olmadığını algılayarak tam tasarruflu otomasyon sağlar.' },
              { text: 'Yalnızca hoparlör ve yazıcı', ok: false, exp: 'Hoparlör ve yazıcı çıkış cihazıdır, ortam verisi algılamaz.' },
              { text: 'Sadece sıcaklık sensörü', ok: false, exp: 'Sıcaklık sensörü koridorda birinin geçtiğini veya ortamın karanlığını tespit edemez.' }
            ]
          },
          eval: [
            {
              q: 'Fiziksel ortamdaki ışık, sıcaklık veya mesafe değişimini elektriksel/dijital sinyale dönüştüren bileşen hangisidir?',
              opts: ['Sensör (Algılayıcı)', 'Monitör', 'Güç kablosu', 'Kasa fanı'],
              ans: 0,
              exp: 'Sensörler çevresel büyüklükleri ölçerek kontrol sistemine veri sağlar.'
            },
            {
              q: 'Bir akıllı ev sisteminde gaz kaçağı algılandığında vanayı otomatik kapatan motorlu düzenek hangi bileşen grubuna girer?',
              opts: ['Aktüatör (Eyleyici)', 'Tarayıcı', 'Klavye', 'Optik disk'],
              ans: 0,
              exp: 'Kontrolörden gelen komutu fiziksel harekete dönüştüren motor, vana ve röleler aktüatördür.'
            },
            {
              q: 'Bir akıllı sera otomasyonunda toprak kuruduğunda su pompasını otomatik çalıştırmak için doğru bileşen akışı hangisidir?',
              opts: [
                'Toprak nem sensörü → Mikrodenetleyici (karar) → Röle ve su pompası (aktüatör)',
                'Su pompası → Monitör → Toprak nem sensörü',
                'Klavye → Yazıcı → Hoparlör',
                'Yalnızca LDR ışık sensörü'
              ],
              ans: 0,
              exp: 'Otomasyon döngüsünde önce sensör ölçüm yapar, mikrodenetleyici eşik değerle karar verir ve röle üzerinden pompa aktüatörünü sürer.'
            }
          ]
        },
        // 15
        {
          unit: 'DİJİTAL DÖNÜŞÜM',
          kazanim: 'Bulut bilişim sistemlerini açıklar.',
          topics: [
            '2.9. Otomasyon Ve Sensör Teknolojileri',
            '2.9.1. Sensörler',
            '2.9.2. Otomasyon Sistemlerinde Kullanılan Sensörler',
            '2.9.3. Akıllı Ev Sistemleri',
            '2.9.4. Akıllı Fabrikalar',
            '2.10. Bulut Bilişim Sistemleri',
            '2.11. Siber Güvenlik Sistemleri'
          ],
          mode: 'case',
          theory: '**Bulut bilişim (Cloud Computing)**, depolama, sunucu işlem gücü, veritabanı, ağ ve yazılım kaynaklarının yerel veri merkezi satın almadan internet üzerinden talep üzerine ve kullandığın kadar öde modeliyle kiralanmasıdır. Hizmet modelleri **IaaS** (Altyapı — sanal sunucu/disk), **PaaS** (Platform — geliştirici barındırma ortamı) ve **SaaS** (Yazılım — tarayıcıdan hazır uygulama) olarak; dağıtım modelleri ise **genel (public)**, **özel (private)** ve **hibrit (hybrid)** bulut olarak sınıflandırılır.',
          points: [
            '**SaaS (Software as a Service):** Kurulum gerektirmeden doğrudan tarayıcıdan kullanılan hazır yazılımlardır (çevrimiçi ofis, e-posta, CRM).',
            '**PaaS (Platform as a Service):** Yazılımcıların sunucu bakımını düşünmeden doğrudan kod ve veritabanı yayımladığı geliştirme platformudur.',
            '**IaaS (Infrastructure as a Service):** Sanal makine, depolama ve ağ kaynaklarının işletim sistemi düzeyinde kiralanmasıdır.',
            '**Esnek Ölçeklenebilirlik:** Trafik arttığında kaynaklar saniyeler içinde büyütülür, düştüğünde azaltılarak maliyet optimize edilir.'
          ],
          tip: 'Bulut hizmetlerinde **paylaşılan sorumluluk** vardır: Sağlayıcı veri merkezini korur, kullanıcı ise hesap güvenliği, erişim izinleri ve veri şifrelemesinden sorumludur.',
          sim: {
            scenario: 'Yeni kurulan küçük bir yazılım girişimi büyük sunucu odası maliyeti yapmadan kullanıcı sayısı arttıkça kapasitesi otomatik büyüyen bir sistem kurmak istiyor. En uygun çözüm hangisidir?',
            options: [
              { text: 'Bulut bilişim altyapısı kullanarak kullandığın kadar öde ve otomatik ölçekleme modeline geçmek', ok: true, exp: 'Bulut bilişim ilk yatırım maliyetini düşürür ve ani trafik artışlarında esnek ölçeklenebilirlik sunar.' },
              { text: 'İlk günden 50 fiziksel sunucu satın alıp ofise kurmak', ok: false, exp: 'Kullanılmayan yüksek donanım yatırımı, elektrik ve soğutma gideri küçük bir girişim için verimsizdir.' },
              { text: 'Verileri tek bir USB bellekte tutmak', ok: false, exp: 'USB bellek yüksek erişilebilirlik, yedeklilik ve çoklu kullanıcı desteği sunamaz.' }
            ]
          },
          eval: [
            {
              q: 'Kullanıcıların hiçbir kurulum yapmadan doğrudan web tarayıcısı üzerinden ofis veya e-posta uygulamalarını kullandığı bulut modeli hangisidir?',
              opts: ['SaaS (Hizmet Olarak Yazılım)', 'BIOS', 'LAN', 'HDMI'],
              ans: 0,
              exp: 'SaaS (Software as a Service) son kullanıcıya internet üzerinden hazır yazılım hizmeti sunar.'
            },
            {
              q: 'Aşağıdakilerden hangisi bulut bilişimin temel avantajlarından biridir?',
              opts: ['İnternet bağlantısı olmadan dünyanın her yerinden senkronizasyon', 'İhtiyaca göre hızla ölçeklenebilme ve yerden bağımsız erişim', 'Parola gereksinimini tamamen ortadan kaldırması', 'Donanım arızalarını fiziksel olarak yok etmesi'],
              ans: 1,
              exp: 'Bulut bilişim esnek kaynak ölçekleme ve internet üzerinden her yerden erişim avantajı sağlar.'
            },
            {
              q: 'Bir şirketin hassas muhasebe verilerini kendi özel sunucusunda tutup, yüksek trafikli web vitrinini genel bulutta barındırdığı dağıtım modeli hangisidir?',
              opts: ['Hibrit Bulut (Hybrid Cloud)', 'Yalnızca Yerel Disk', 'Tekil USB Depolama', 'Çevrimdışı Arşiv'],
              ans: 0,
              exp: 'Hibrit bulut, özel bulutun yüksek veri kontrolünü genel bulutun esnek ölçeklenebilirliğiyle birleştirir.'
            }
          ]
        },
        // 16
        {
          unit: 'DİJİTAL DÖNÜŞÜM',
          kazanim: 'Siber güvenlik sistemlerini açıklar',
          topics: [
            '2.9. Otomasyon Ve Sensör Teknolojileri',
            '2.9.1. Sensörler',
            '2.9.2. Otomasyon Sistemlerinde Kullanılan Sensörler',
            '2.9.3. Akıllı Ev Sistemleri',
            '2.9.4. Akıllı Fabrikalar',
            '2.10. Bulut Bilişim Sistemleri',
            '2.11. Siber Güvenlik Sistemleri'
          ],
          mode: 'case',
          theory: '**Siber güvenlik sistemleri**, bilgisayar ağlarını, sunucuları, uç cihazları ve kurumsal verileri dijital saldırılara karşı tek bir araca güvenmek yerine çok katmanlı olarak (**derinlemesine savunma / defense in depth**) korur. **Güvenlik duvarı (Firewall)** istenmeyen trafiği filtreler, **Saldırı Tespit Sistemleri (IDS)** anormallikleri alarm olarak bildirir, **Saldırı Önleme Sistemleri (IPS)** saldırıyı gerçek zamanlı engeller; **VPN**, **uç nokta koruma (EDR/Antivirüs)** ve **SIEM** merkezî günlük analizi savunmayı tamamlar.',
          points: [
            '**Güvenlik Duvarı (Firewall):** IP, port ve uygulama kurallarına göre gelen/giden ağ paketlerini denetleyen ilk çevre savunmasıdır.',
            '**IDS vs IPS:** IDS (Saldırı Tespit) şüpheli trafiği loglar ve uyarır; IPS (Saldırı Önleme) zararlı trafiği otomatik olarak durdurur.',
            '**Şifreleme ve VPN:** Güvensiz internet hatları üzerinden şifreli tünel kurarak kurumsal verilere güvenli uzak erişim sağlar.',
            '**SIEM ve İnsan Faktörü:** Tüm cihaz loglarını tek merkezde ilişkilendirir; teknik araçlar mutlaka kullanıcı güvenlik eğitimiyle desteklenir.'
          ],
          tip: 'En gelişmiş güvenlik duvarı bile dikkatsiz bir kullanıcının zararlı eki açmasıyla aşılabilir; bu yüzden **insan faktörü ve farkındalık** siber güvenliğin ayrılmaz parçasıdır.',
          sim: {
            scenario: 'Kurum ağına saniyeler içinde binlerce şüpheli port taraması ve yetkisiz giriş denemesi geldiği tespit ediliyor. Bu saldırıyı otomatik algılayıp engelleyen sistem hangisidir?',
            options: [
              { text: 'IPS (Saldırı Önleme Sistemi) ve Güvenlik Duvarı kuralları', ok: true, exp: 'IPS şüpheli trafik örüntülerini gerçek zamanlı tespit edip saldırgan kaynağı otomatik olarak engeller.' },
              { text: 'Yalnızca ekran koruyucu şifresi', ok: false, exp: 'Ekran koruyucu ağ tabanlı port taramalarına ve saldırılara karşı koruma sağlamaz.' },
              { text: 'Yazıcı kuyruğunu temizlemek', ok: false, exp: 'Yazıcı kuyruğu ağ güvenliği mekanizması değildir.' }
            ]
          },
          eval: [
            {
              q: 'Ağdaki saldırıları yalnızca tespit edip bildiren sistem ile tespit edip aktif olarak engelleyen sistem ikilisi hangisidir?',
              opts: ['IDS ve IPS', 'CPU ve RAM', 'HDMI ve VGA', 'SSD ve HDD'],
              ans: 0,
              exp: 'IDS (Intrusion Detection System) tespit eder; IPS (Intrusion Prevention System) saldırıyı anında engeller.'
            },
            {
              q: 'Güvenli olmayan bir internet bağlantısı üzerinden kurumsal ağa şifreli tünel oluşturarak bağlanmayı sağlayan teknoloji hangisidir?',
              opts: ['VPN', 'HTTP', 'USB', 'BIOS'],
              ans: 0,
              exp: 'VPN (Sanal Özel Ağ), trafiği şifreleyerek güvenli uzak bağlantı sağlar.'
            },
            {
              q: 'Siber güvenlikte yalnızca tek bir antivirüs yazılımına güvenmek yerine güvenlik duvarı, IPS, şifreleme, yedekleme ve kullanıcı farkındalığını birlikte uygulama yaklaşımına ne ad verilir?',
              opts: ['Derinlemesine Savunma (Defense in Depth)', 'Tek Nokta Koruması', 'Açık Port Stratejisi', 'Kaba Kuvvet Yaklaşımı'],
              ans: 0,
              exp: 'Derinlemesine savunma, bir güvenlik katmanı aşılsa bile diğer bağımsız katmanların saldırıyı durdurmasını hedefler.'
            }
          ]
        },
        // 17
        {
          unit: 'DİJİTAL DÖNÜŞÜM',
          kazanim: 'Üretim ve hizmet süreçlerinde dijital izlenebilirlik sistemlerini (RFID, RTLS ilişkili teknolojiler) açıklar.',
          topics: [
            '2.12. Üretim Ve Hizmet Süreçlerinde Dijital İzlenebilirlik Sistemleri',
            '2.12.1. Rfıd (Radio Frequency Identification)',
            '2.12.2. Rtls (Gerçek Zamanlı Yer Belirleme) Teknolojileri',
            '2.12.3. Beacon Teknolojileri',
            '2.13. Ar-Ge Projesi Geliştirme'
          ],
          mode: 'case',
          theory: '**Dijital izlenebilirlik sistemleri**, ürünlerin, stokların ve ekipmanların üretimden teslimata kadar tüm hareketlerini anlık takip etmeyi sağlar. **RFID** radyo dalgalarıyla temassız kimlik okuma yaparken, **RTLS** kapalı alanlarda gerçek zamanlı konum belirler, **Beacon** cihazları ise düşük enerjili Bluetooth (BLE) sinyalleriyle yakın konuma dayalı bilgi iletir.',
          points: [
            '**RFID:** Barkodun aksine görüş hattı gerektirmez ve aynı anda onlarca etiketi hızlıca okuyabilir.',
            '**RTLS:** Hastane cihazları, fabrika forkliftleri veya depo paletlerinin anlık konumunu haritada izler.',
            '**Beacon (BLE):** Alışveriş merkezi, müze veya kampüslerde yakındaki mobil cihazlara konuma özel bildirim gönderir.'
          ],
          tip: 'Hızlı depo sayımında görüş hattı olmadan toplu okuma gerekiyorsa barkod yerine **RFID** çok daha yüksek hız sağlar.',
          sim: {
            scenario: 'Büyük bir lojistik deposunda kapalı kolilerin içindeki yüzlerce ürünün kapağı açılmadan saniyeler içinde sayılması gerekiyor. Hangi teknoloji en uygundur?',
            options: [
              { text: 'RFID etiket ve okuyucu sistemi', ok: true, exp: 'RFID radyo frekansı kullandığı için doğrudan görüş hattı gerektirmeden kolideki çok sayıda ürünü topluca okuyabilir.' },
              { text: 'Klasik tekil barkod okuyucu', ok: false, exp: 'Barkod okuyucu optik görüş hattı gerektirir; kapalı koli içindeki etiketleri okuyamaz.' },
              { text: 'Elle kâğıt listeyle sayım', ok: false, exp: 'Manuel sayım yavaştır ve insan hatasına açıktır.' }
            ]
          },
          eval: [
            {
              q: 'RFID teknolojisinin geleneksel barkod sistemine göre en belirgin üstünlüğü hangisidir?',
              opts: ['Sadece siyah-beyaz çalışması', 'Doğrudan görüş hattı gerektirmeden çoklu ve temassız okuma yapabilmesi', 'Sadece kâğıda basılabilmesi', 'Elektrik kullanmadan internete bağlanması'],
              ans: 1,
              exp: 'RFID radyo dalgalarıyla çalıştığından etiketi doğrudan görmeden aynı anda birden çok ürünü okuyabilir.'
            },
            {
              q: 'Kapalı alanlarda düşük enerjili Bluetooth (BLE) sinyali yayarak yakın konuma özel bildirim sunan teknoloji hangisidir?',
              opts: ['Beacon', 'VGA', 'DVD', 'POST'],
              ans: 0,
              exp: 'Beacon cihazları BLE sinyalleriyle yakın çevredeki mobil uygulamalara konum tabanlı bilgi gönderir.'
            }
          ]
        },
        // 18
        {
          unit: 'DİJİTAL DÖNÜŞÜM',
          kazanim: 'Ar-Ge projesi geliştirmeyi açıklar.',
          topics: [
            '2.12. Üretim Ve Hizmet Süreçlerinde Dijital İzlenebilirlik Sistemleri',
            '2.12.1. Rfıd (Radio Frequency Identification)',
            '2.12.2. Rtls (Gerçek Zamanlı Yer Belirleme) Teknolojileri',
            '2.12.3. Beacon Teknolojileri',
            '2.13. Ar-Ge Projesi Geliştirme'
          ],
          mode: 'case',
          theory: '**Ar-Ge (Araştırma ve Geliştirme)**, mevcut bilgi birikimini artırmak ve bu bilgiyi yenilikçi ürün, yazılım veya süreçlere dönüştürmek için yürütülen sistematik çalışmalardır. Başarılı bir Ar-Ge projesi; **problem tespiti**, **literatür/patent taraması**, **hipotez ve tasarım**, **prototip üretimi**, **test/doğrulama** ve **raporlama** aşamalarını izler.',
          points: [
            '**Özgünlük ve yenilik:** Ar-Ge projesi bilineni aynen kopyalamaz, teknik bir belirsizliği çözer veya ölçülebilir iyileştirme sunar.',
            '**Literatür ve patent taraması:** Benzer çözümlerin önceden incelenmesi zaman kaybını ve patent ihlalini önler.',
            '**Prototip ve ölçüm:** Geliştirilen çözüm gerçek test verileriyle doğrulanıp raporlanır (TÜBİTAK, TEKNOFEST vb.).'
          ],
          tip: 'Bir Ar-Ge fikrini sunarken "Hangi sorunu çözüyor?", "Mevcut çözümlerden farkı ne?" ve "Başarıyı nasıl ölçeceğiz?" sorularına net yanıt ver.',
          sim: {
            scenario: 'Okul ekibinle enerji tasarruflu akıllı sera için bir Ar-Ge projesi başlatıyorsun. Doğrudan malzeme satın almadan önce yapman gereken ilk sistematik adım hangisidir?',
            options: [
              { text: 'Problemi net tanımlayıp literatür/benzer proje taraması yaparak özgün çözüm ve test kriterlerini belirlemek', ok: true, exp: 'Bilimsel Ar-Ge süreci problem tanımı, literatür araştırması ve ölçülebilir hedeflerle başlar.' },
              { text: 'En pahalı sensörleri rastgele sipariş etmek', ok: false, exp: 'İhtiyaç analizi yapılmadan alınan donanımlar projeyle uyumsuz olabilir ve bütçe israfı yaratır.' },
              { text: 'Yalnızca proje logosunu tasarlamak', ok: false, exp: 'Görsel kimlik Ar-Ge\'nin teknik çekirdeğinden sonra gelir.' }
            ]
          },
          eval: [
            {
              q: 'Bir çalışmanın Ar-Ge projesi sayılabilmesi için aşağıdaki özelliklerden hangisini taşıması gerekir?',
              opts: ['Özgün ve yenilikçi yönü olan sistematik bir araştırma/geliştirme süreci içermesi', 'Sadece mevcut bir ürünü aynı şekilde kopyalaması', 'Hiç test edilmeden piyasaya sürülmesi', 'Raporlanmaması'],
              ans: 0,
              exp: 'Ar-Ge projeleri yenilikçilik, bilimsel yöntem ve doğrulanabilir çıktı üzerine kuruludur.'
            },
            {
              q: 'Ar-Ge projesinde literatür ve patent taraması yapılmasının temel amacı nedir?',
              opts: ['Mevcut bilgi düzeyini görmek, tekrardan kaçınmak ve özgün katkıyı netleştirmek', 'Proje süresini gereksiz uzatmak', 'Sadece kaynakça sayfasını doldurmak', 'Donanım fiyatını artırmak'],
              ans: 0,
              exp: 'Önceki çalışmaları incelemek var olan çözümlerin eksiklerini görüp daha özgün bir ürün tasarlamayı sağlar.'
            }
          ]
        },
        // 19
        {
          unit: 'İÇ DONANIM BİRİMLERİ',
          kazanim: 'Kullanım kılavuzuna uygun olarak anakartı montaj için hazırlar.',
          topics: [
            '3. İç Donanım Birimleri',
            '3.1. Anakartlar',
            '3.1.1. Statik Elektrik',
            '3.1.2. Bilgisayar Teknolojisinde Statik Elektrik',
            '3.1.3. Statik Elektriğin Önlenmesi',
            '3.1.4. Anakart Ve Görevi',
            '3.1.5. Anakart Standartları',
            '3.1.6. Anakart Bileşenleri'
          ],
          mode: 'net',
          theory: '**Anakart (Motherboard)**, işlemci, RAM, ekran kartı, depolama birimleri ve çevre birimlerinin yüksek hızlı veri yolları üzerinden birbirleriyle haberleşmesini sağlayan ana baskılı devre kartıdır. Montaja başlamadan önce insan vücudundaki **statik elektriğin (ESD)** mikroskobik yongalara zarar vermesini önlemek için antistatik bileklik takılmalı, anakart yalnızca kenarlarından tutulmalı ve kullanım kılavuzundaki **form faktörü** (ATX, Micro-ATX, Mini-ITX), soket ve ön panel başlık yerleşimleri incelenmelidir.',
          points: [
            '**ESD (Statik Elektrik) Koruması:** Antistatik bileklik, ESD mat veya kasanın boyasız metal şasisine dokunarak statik yük boşaltılır.',
            '**Form Faktörleri:** ATX (tam boyut), Micro-ATX (orta) ve Mini-ITX (kompakt) standartları kasa vida deliklerini ve PCIe yuva sayısını belirler.',
            '**Anakart Bileşenleri:** CPU soketi, yonga seti (chipset), DIMM RAM slotları, PCIe yuvaları, M.2/SATA portları, VRM güç devreleri ve BIOS/UEFI yongası.',
            '**Kılavuz ve Ön Kontrol:** Tümleşik Ethernet (RJ-45) portu, fan başlıkları ve ön panel pin şeması montaj öncesinde anakart kitapçığından doğrulanır.'
          ],
          tip: 'Anakartı asla devre yollarına dokunarak ya da halı üzerinde tutma; montaj öncesi anakartın kendi antistatik kutusunun üstünü çalışma zemini olarak kullanabilirsin.',
          sim: {
            prompt: 'Anakart üzerindeki tümleşik Gigabit Ethernet (RJ-45) bağlantısı kurulduktan sonra atölye test ağında `192.168.1.20` (`/24`) adresini ve güvenli donanım/BIOS dokümanı erişimi için `HTTPS (443)` portunu doğrulayarak sistem ön kaydını tamamla.',
            ip: '192.168.1.20',
            cidr: 24,
            port: '443'
          },
          eval: [
            {
              q: 'Anakart montajı öncesinde hassas elektronik devreleri statik elektrik (ESD) hasarından korumak için hangisi yapılmalıdır?',
              opts: ['Yün kazak giyip halı üzerinde çalışmak', 'Antistatik bileklik takmak ve anakartı kenarlarından tutmak', 'Anakartı ıslak bezle silmek', 'Güç kablosu prizdeyken montaj yapmak'],
              ans: 1,
              exp: 'Antistatik bileklik ve kenarlardan tutma statik deşarjın yongalara zarar vermesini önler.'
            },
            {
              q: 'ATX, Micro-ATX ve Mini-ITX ifadeleri anakartın hangi özelliğini tanımlar?',
              opts: ['İşlemci saat hızını', 'Fiziksel boyut ve yerleşim standardını (form faktörü)', 'İnternet bağlantı hızını', 'RAM kapasitesini'],
              ans: 1,
              exp: 'Form faktörü anakartın fiziksel ölçülerini, vida noktalarını ve kasa uyumluluğunu belirler.'
            },
            {
              q: 'Anakart üzerinde işlemci, bellek, depolama ve PCIe genişleme yuvaları arasındaki veri trafiğini yöneten temel bütünleşik bileşen hangisidir?',
              opts: ['Yonga seti (Chipset)', 'Kasa fanı', 'Optik sürücü', 'Güç düğmesi'],
              ans: 0,
              exp: 'Yonga seti (chipset), işlemci ile diğer donanım bileşenleri (USB, SATA, PCIe, ağ) arasındaki veri akışını koordine eder.'
            }
          ]
        },
        // 20
        {
          unit: 'İÇ DONANIM BİRİMLERİ',
          kazanim: 'Bileşen uyumluluğuna göre anakarta işlemciyi monte eder.',
          topics: [
            '3.2. İşlemciler',
            '3.2.1. İşlemci Yapısı',
            '3.2.2. İşlemcinin Çalışma Prensibi',
            '3.2.3. İşlemci Çeşitleri',
            '3.2.4. İşlemci Soğutması',
            '3.2.5. İşlemci Montajı'
          ],
          mode: 'net',
          theory: '**İşlemci (CPU — Merkezi İşlem Birimi)**, makine komutlarını getirme (Fetch), çözme (Decode) ve yürütme (Execute) döngüsüyle tüm aritmetik, mantık ve denetim görevlerini yürüten bilgisayarın beynidir. Anakart ile işlemcinin **soket tipi** (ör. LGA1700, AM5) ve desteklenen yonga seti birebir uyumlu olmalıdır; montajda işlemci üzerindeki **üçgen hizalama işareti** soketle eşleştirilir, hiç bastırmadan yuvaya bırakılır, ardından ince **termal macun** ve **soğutucu fan** doğru şekilde monte edilir.',
          points: [
            '**Soket ve Yonga Seti Uyumu:** İşlemci ve anakart aynı soket yapısına (LGA/PGA) ve BIOS/yonga seti desteğine sahip olmalıdır.',
            '**Sıfır Kuvvetli Yerleştirme (ZIF):** Hizalama üçgeni eşleştiğinde işlemci kendi ağırlığıyla oturur; baskı uygulamak soket pinlerini büker!',
            '**Önbellek (L1/L2/L3) ve Çekirdek:** Çoklu çekirdek paralel görevleri hızlandırır; L1/L2/L3 önbellekleri RAM\'e erişim gecikmesini azaltır.',
            '**Termal Macun ve Soğutma:** İnce tabaka termal macun ısı iletimini sağlar; soğutucu fan kablosu mutlaka anakarttaki `CPU_FAN` başlığına takılır.'
          ],
          tip: 'Termal macunu fazla sürmek ısıyı daha iyi iletmez; aksine taşarak kirliliğe yol açar — işlemcinin ortasına bezelye tanesi kadar sürmek yeterlidir.',
          sim: {
            prompt: 'İşlemci ve soğutucu montajı tamamlanan test sunucusunu uzaktan sıcaklık/yük izleme için `192.168.1.30` (`/24`) adresi ve `SSH (22)` güvenli yönetim portu ile yapılandırıp doğrula.',
            ip: '192.168.1.30',
            cidr: 24,
            port: '22'
          },
          eval: [
            {
              q: 'İşlemciyi anakarta takarken pinlerin eğilmemesi için en kritik kontrol hangisidir?',
              opts: ['Üzerindeki hizalama üçgenini soketteki işaretle eşleştirip zorlamadan yerleştirmek', 'İşlemciyi kuvvetlice bastırarak oturtmak', 'Önce kasa kapağını kapatmak', 'Termal macunu pinlerin altına sürmek'],
              ans: 0,
              exp: 'Doğru yönde hizalanan işlemci hiçbir baskı gerekmeden sokete oturur.'
            },
            {
              q: 'İşlemci ile soğutucu blok arasındaki mikroskobik hava boşluklarını doldurarak ısı transferini artıran malzeme hangisidir?',
              opts: ['Silikon yapıştırıcı', 'Termal macun', 'Makine yağı', 'Lehim teli'],
              ans: 1,
              exp: 'Termal macun işlemci kapağı ile soğutucu tabanı arasında etkin ısı iletimi sağlar.'
            },
            {
              q: 'İşlemci soğutucu fanının güç kablosu anakart üzerinde hangi özel başlığa (header) bağlanmalıdır?',
              opts: ['CPU_FAN', 'AUDIO_HD', 'SATA_1', 'USB_3'],
              ans: 0,
              exp: '`CPU_FAN` başlığı işlemci sıcaklığına göre fan devrini PWM ile otomatik yönetir ve fan takılı değilse BIOS açılış uyarısı verir.'
            }
          ]
        },
        // 21
        {
          unit: 'İÇ DONANIM BİRİMLERİ',
          kazanim: 'Bellek birimlerini anakart üzerine doğru monte eder.',
          topics: [
            '3.3. Bellekler',
            '3.3.1. Belleklerin Yapısı Ve Çalışması',
            '3.3.2. Bellek Çeşitleri',
            '3.3.3. Bellek Seçimi',
            '3.3.4. Bellek Montajı'
          ],
          mode: 'net',
          theory: '**RAM (Rastgele Erişimli Bellek)**, çalışmakta olan işletim sistemi ve uygulamaların verilerini geçici olarak yüksek hızda tutan uçucu bellektir; elektrik kesildiğinde içeriği silinir. Bellek seçiminde **DDR nesli** (DDR4, DDR5), saat frekansı (MHz/MT/s), gecikme (CL) ve anakart desteği uyumlu olmalıdır; montajda modül üzerindeki **çentik** yuvadaki çıkıntıyla hizalanıp iki yandan mandallar "tık" sesiyle kapanana kadar eşit bastırılır.',
          points: [
            '**Çift Kanal (Dual Channel):** İki özdeş RAM modülü anakart kılavuzundaki eş yuvalara (genellikle `A2–B2`) takılarak bellek bant genişliği artırılır.',
            '**Fiziksel Çentik Koruması:** DDR3, DDR4 ve DDR5 modüllerinin çentik konumları farklıdır; uyumsuz slota fiziksel olarak takılamaz.',
            '**RAM vs ROM:** RAM geçici (uçucu) çalışma belleğidir; ROM/Flash bellek ise BIOS/UEFI açılış yazılımını kalıcı olarak saklar.',
            '**XMP / EXPO Profilleri:** Yüksek frekanslı RAM\'lerin reklam edilen hızda çalışması için BIOS/UEFI içinden bellek profili etkinleştirilebilir.'
          ],
          tip: 'Bilgisayar açılıyor ama ekrana görüntü gelmiyorsa ilk kontrol edilecek parçalardan biri RAM modülünün yuvaya tam oturup oturmadığıdır.',
          sim: {
            prompt: 'Dual Channel RAM montajı yapılan iş istasyonunun bellek tanılama (MemTest) raporunu yerel sunucuya aktarmak üzere `192.168.1.35` (`/24`) ve `HTTPS (443)` ayarlarını doğrula.',
            ip: '192.168.1.35',
            cidr: 24,
            port: '443'
          },
          eval: [
            {
              q: 'Elektrik kesildiğinde içindeki veriler silinen, çalışan programların geçici olarak yüklendiği bellek birimi hangisidir?',
              opts: ['SSD', 'RAM', 'ROM', 'Optik disk'],
              ans: 1,
              exp: 'RAM uçucu (volatile) çalışma belleğidir; güç kesildiğinde içeriği temizlenir.'
            },
            {
              q: 'DDR4 destekleyen bir anakarta DDR5 RAM modülü takılmaya çalışıldığında ne olur?',
              opts: ['Otomatik olarak DDR4 hızında çalışır', 'Fiziksel çentik konumu ve elektriksel yapı farklı olduğu için yuvaya oturmaz', 'Kapasite iki katına çıkar', 'İşlemci hızlanır'],
              ans: 1,
              exp: 'Her DDR neslinin çentik konumu ve pin yapısı farklıdır; yalnızca anakartın desteklediği DDR türü takılabilir.'
            },
            {
              q: 'Dört bellek yuvalı (`A1, A2, B1, B2`) bir anakarta iki adet özdeş 8 GB RAM takılırken "Çift Kanal (Dual Channel)" performansını almak için hangi kural uygulanır?',
              opts: [
                'Anakart kılavuzunda belirtilen eş kanallı yuvalara (genellikle A2 ve B2) takılır.',
                'RAM\'ler yalnızca tek yuvaya üst üste takılır.',
                'Farklı DDR neslinden iki bellek karıştırılır.',
                'Çift kanal için RAM yuvalarının mandalları açık bırakılır.'
              ],
              ans: 0,
              exp: 'Eş renkli/eş kanallı `A2–B2` yuvalarına özdeş modüller takıldığında bellek denetleyicisi çift kanal modunda daha yüksek bant genişliği sunar.'
            }
          ]
        },
        // 22
        {
          unit: 'İÇ DONANIM BİRİMLERİ',
          kazanim: 'Genişleme yuvası kartlarını anakart üzerine doğru monte eder.',
          topics: [
            '3.4. Genişleme Yuvası Kartları',
            '3.4.1. Ekran Kartı',
            '3.4.2. Ses Kartı',
            '3.4.3. Ethernet Kartı'
          ],
          mode: 'net',
          theory: '**Genişleme kartları** (ekran kartı, ses kartı, ağ/Ethernet kartı), anakartın **PCIe (PCI Express)** yuvalarına takılarak sistemin görüntü, ses veya ağ yeteneklerini artırır. Özellikle harici ekran kartları **PCIe x16** yuvasına yerleştirilir, kasa braketi vidalanarak sabitlenir ve güçlü modellerde güç kaynağından gelen ek **PCIe güç kablosu** mutlaka bağlanır.',
          points: [
            '**PCIe hatları:** Ekran kartları yüksek bant genişliği için `PCIe x16`, ağ/ses kartları genellikle `PCIe x1` yuvasına takılır.',
            '**Mekanik kilitleme:** Yuvanın ucundaki güvenlik mandalı kart oturduğunda kilitlenir; sökerken mutlaka bu mandal açılmalıdır.',
            '**Ek güç bağlantısı:** Harici ekran kartı PCIe ek güç kablosu takılmazsa sistem görüntü vermez.'
          ],
          tip: 'Harici ekran kartı taktıktan sonra monitör kablosunu anakart üzerindeki çıkışa değil, doğrudan ekran kartının HDMI/DisplayPort çıkışına bağla!',
          sim: {
            prompt: 'PCIe x1 yuvasına harici Gigabit Ethernet genişleme kartı takıldıktan sonra kartı yerel ağda `192.168.1.40` (`/24`) IPv4 adresi ve `HTTPS (443)` portu ile test ederek doğrula.',
            ip: '192.168.1.40',
            cidr: 24,
            port: '443'
          },
          eval: [
            {
              q: 'Günümüz bilgisayarlarında harici ekran kartlarının takıldığı yüksek hızlı anakart genişleme yuvası hangisidir?',
              opts: ['PCIe x16', 'SATA', 'PS/2', 'VGA'],
              ans: 0,
              exp: 'Harici ekran kartları yüksek veri aktarımı sağlayan PCIe x16 yuvasına monte edilir.'
            },
            {
              q: 'Harici bir ekran kartını anakarttan sökerken kırılmayı önlemek için önce hangi işlem yapılmalıdır?',
              opts: ['Kartı doğrudan yukarı çekmek', 'Kasa vidasını söküp PCIe yuvasının ucundaki kilit mandalını serbest bırakmak', 'Güç açıkken çıkarmak', 'RAM\'leri sökmek'],
              ans: 1,
              exp: 'Braket vidası ve PCIe kilit mandalı açılmadan çekmek anakart yuvasına ciddi hasar verebilir.'
            }
          ]
        },
        // 23
        {
          unit: 'İÇ DONANIM BİRİMLERİ',
          kazanim: 'Disk sürücülerini kasaya doğru monte eder.',
          topics: [
            '3.5. Disk Sürücüler',
            '3.5.1. Sabit Sürücüler',
            '3.5.2. Sabit Disk Sürücü Kabloları',
            '3.5.3. Sabit Disk Seçimi',
            '3.5.4. Sabit Disk Montajı',
            '3.6. Optik Sürücüler',
            '3.6.1. Cd Sürücüler',
            '3.6.2. Dvd Sürücüler',
            '3.6.3. Bluray Sürücüler'
          ],
          mode: 'net',
          theory: '**Depolama sürücüleri** (HDD, SATA SSD, M.2 NVMe SSD ve optik sürücüler) işletim sistemini ve kullanıcı dosyalarını kalıcı olarak saklar. **SATA HDD/SSD** sürücüler kasa yuvasına vidalanıp anakarta **SATA veri kablosu** ve güç kaynağına **SATA güç kablosu** ile bağlanırken; **M.2 NVMe SSD** doğrudan anakarttaki M.2 yuvasına takılıp tek vida ile sabitlenir.',
          points: [
            '**HDD vs SSD:** HDD manyetik plakalarla mekanik çalışır; SSD hareketli parça içermez, çok daha hızlı ve darbelere dayanıklıdır.',
            '**M.2 NVMe:** PCIe veriyolunu kullanarak SATA sınırının çok üzerinde okuma/yazma hızlarına ulaşır.',
            '**Optik sürücüler:** CD (~700 MB), DVD (~4.7 GB) ve Blu-ray (~25+ GB) lazer ışığıyla veri okur/yazar.'
          ],
          tip: 'M.2 SSD takarken anakart üzerinde yükseltici vida ayağının (standoff) doğru boy deliğinde olduğundan emin ol; kartı eğmeden sabitle.',
          sim: {
            prompt: 'Yeni monte edilen NVMe SSD üzerindeki ağ paylaşımlı dosya depolama sunucusunu `192.168.1.45` (`/24`) adresi ve güvenli uzaktan yönetim için `SSH (22)` portu ile doğrula.',
            ip: '192.168.1.45',
            cidr: 24,
            port: '22'
          },
          eval: [
            {
              q: 'Hareketli mekanik parça içermediği için geleneksel HDD\'lere göre çok daha hızlı ve sessiz çalışan depolama birimi hangisidir?',
              opts: ['SSD (Katı Hal Sürücüsü)', 'Disket sürücü', 'CD-ROM', 'Manyetik bant'],
              ans: 0,
              exp: 'SSD\'ler flash bellek yongaları kullandığı için yüksek erişim hızı ve düşük gecikme sunar.'
            },
            {
              q: '2.5 inç bir SATA SSD\'nin çalışması için kasada hangi iki kablo bağlantısının yapılması gerekir?',
              opts: ['HDMI ve VGA', 'SATA veri kablosu ve SATA güç kablosu', 'Ethernet ve ses kablosu', 'PS/2 ve USB'],
              ans: 1,
              exp: 'SATA diskler anakarta SATA veri kablosuyla, PSU\'ya ise SATA güç kablosuyla bağlanır.'
            }
          ]
        },
        // 24
        {
          unit: 'İÇ DONANIM BİRİMLERİ',
          kazanim: 'Anakartı kasa içine monte eder.',
          topics: [
            '3.7. Bilgisayar Kasasına Anakart Montajı',
            '3.7.1. Güç Kaynağı',
            '3.7.2. Ön Panel Konnektörleri',
            '3.7.3. Anakartın Kasa İçine Montajı'
          ],
          mode: 'net',
          theory: 'Anakartın kasaya montajında ilk olarak **arka giriş/çıkış (I/O) aynası** ve kasa tabanına anakart deliklerine denk gelen **pirinç yükseltici ayaklar (standoff)** takılır; yükselticiler anakartın metal kasaya temas edip kısa devre yapmasını engeller. Ardından **güç kaynağı (PSU)** 24-pin anakart ve 4/8-pin CPU kabloları ile kasanın **ön panel pinleri** (`POWER SW`, `RESET SW`, `HDD LED`) kılavuza göre bağlanır.',
          points: [
            '**Yükseltici vidalar (Standoff):** Yalnızca anakart vida deliklerinin altına takılmalıdır; fazladan kalan bir yükseltici kısa devreye yol açar!',
            '**Güç kabloları:** `24-pin ATX` anakartı, `4/8-pin EPS` işlemciyi besler.',
            '**Ön panel bağlantısı:** Kasa güç düğmesi (`PWR_SW`) ve LED pinleri anakart kullanım kılavuzundaki şemaya göre yerleştirilir.'
          ],
          tip: 'Anakartı vidalamadan önce kasa arka plakasını (I/O shield) taktığını mutlaka kontrol et; aksi hâlde tüm anakartı geri sökmen gerekir!',
          sim: {
            prompt: 'Kasa içi montajı, 24-pin ATX ve ön panel bağlantıları tamamlanan bilgisayarın ilk ağ açılış testini `192.168.1.50` (`/24`) ve `DNS (53)` servisi ile doğrula.',
            ip: '192.168.1.50',
            cidr: 24,
            port: '53'
          },
          eval: [
            {
              q: 'Anakartı metal bilgisayar kasasına monte ederken pirinç yükseltici ayakların (standoff) kullanılmasının temel amacı nedir?',
              opts: ['Kasayı ağırlaştırmak', 'Anakart alt devrelerinin metal kasaya temas ederek kısa devre yapmasını önlemek', 'Fan hızını artırmak', 'Wi-Fi çekimini güçlendirmek'],
              ans: 1,
              exp: 'Yükseltici ayaklar anakart ile metal kasa yüzeyi arasında güvenli hava boşluğu bırakır.'
            },
            {
              q: 'Güç kaynağından anakarta ana elektriği ileten geniş kablo bağlantısı hangisidir?',
              opts: ['24-pin ATX güç konnektörü', 'RJ-45 jakı', '3.5 mm ses jakı', 'DisplayPort kablosu'],
              ans: 0,
              exp: '24-pin ATX kablosu anakartın ana güç beslemesini sağlar.'
            }
          ]
        },
        // 25
        {
          unit: 'DIŞ DONANIM BİRİMLERİ',
          kazanim: 'Giriş birimleri bağlantılarını yapar.',
          topics: [
            '4.Dış Donanım Birimleri',
            '4.1. Giriş Birimleri',
            '4.1.1.Klavye',
            '4.1.2.Fare (Mouse)'
          ],
          mode: 'net',
          theory: '**Giriş birimleri**, kullanıcının bilgisayara komut ve veri aktarmasını sağlayan **klavye, fare, dokunmatik yüzey, mikrofon ve oyun kolu** gibi çevre birimleridir. Günümüzde bu cihazlar çoğunlukla **USB (Tak-Çalıştır / Plug & Play)** veya **Bluetooth/2.4 GHz kablosuz alıcı** üzerinden bağlanır; eski sistemlerde mor (klavye) ve yeşil (fare) **PS/2** portları da kullanılmıştır.',
          points: [
            '**Klavye düzenleri:** Türkiye\'de standart **F klavye** (Türkçe harf sıklığına göre ergonomik) ve yaygın **Q klavye** kullanılır.',
            '**Fare teknolojileri:** Optik ve lazer sensörlü farelerde **DPI** değeri imleç hassasiyetini belirler.',
            '**Tak-Çalıştır (PnP):** USB giriş cihazları bağlandığında işletim sistemi tarafından otomatik tanınır.'
          ],
          tip: 'Kablosuz klavye-fare alıcısını kasanın arkasındaki metal engellerin arkası yerine ön USB portuna takmak sinyal kopmalarını azaltır.',
          sim: {
            prompt: 'USB/kablosuz klavye ve fare bağlantısı tamamlanan laboratuvar istemcisini `192.168.2.15` (`/24`) adresi ve `HTTPS (443)` erişimiyle test ederek doğrula.',
            ip: '192.168.2.15',
            cidr: 24,
            port: '443'
          },
          eval: [
            {
              q: 'Aşağıdaki cihazlardan hangisi yalnızca bir giriş (input) birimi olarak sınıflandırılır?',
              opts: ['Hoparlör', 'Yazıcı', 'Klavye', 'Projeksiyon'],
              ans: 2,
              exp: 'Klavye kullanıcıdan sisteme karakter ve komut aktarır; hoparlör, yazıcı ve projeksiyon çıkış birimidir.'
            },
            {
              q: 'Fare (mouse) özelliklerinde geçen "DPI" değeri neyi ifade eder?',
              opts: ['Kablonun uzunluğunu', 'İmlecin fiziksel harekete karşı tarama hassasiyetini', 'Tuş sayısını', 'Batarya ağırlığını'],
              ans: 1,
              exp: 'DPI (Dots Per Inch), farenin inç başına algıladığı nokta sayısını yani hareket hassasiyetini gösterir.'
            }
          ]
        }
      
        // 26
        ,{
          unit: 'DIŞ DONANIM BİRİMLERİ',
          kazanim: 'Görüntüleme birimlerinin bağlantısını yapar.',
          topics: [
            '4.2.Görüntüleme Birimleri',
            '4.2.1.Monitörler',
            '4.2.2.Projeksiyon Cihazları'
          ],
          mode: 'net',
          theory: '**Görüntüleme birimleri** (monitörler ve projeksiyon cihazları), ekran kartının işlediği görsel veriyi kullanıcıya aktaran temel çıkış birimleridir. Bağlantıda analog **VGA** yerine yüksek çözünürlük ve sesi tek kabloda taşıyan dijital **HDMI**, **DisplayPort** ve **USB-C (DP Alt Mode)** standartları tercih edilir; ekran kalitesini **çözünürlük**, **yenileme hızı (Hz)**, **panel tipi (IPS/VA/OLED)** ve projeksiyonda **lümen** değeri belirler.',
          points: [
            '**HDMI & DisplayPort:** Dijital ses ve yüksek çözünürlüklü görüntüyü kayıpsız iletir.',
            '**Çoklu ekran modları:** `Win + P` kısayoluyla Yinele, Genişlet veya Yalnızca İkinci Ekran seçilebilir.',
            '**Projeksiyon bakımı:** Kapatıldıktan sonra lamba soğuma fanı durana kadar elektrik fişi çekilmemelidir.'
          ],
          tip: 'Akıllı tahta veya projeksiyona bağlandığında görüntü gelmiyorsa önce cihazın doğru giriş kaynağında (HDMI 1 / HDMI 2) olduğunu kontrol et.',
          sim: {
            prompt: 'HDMI ve ağ bağlantılı akıllı tahta/projeksiyon cihazını sınıf yerel ağında `192.168.2.20` (`/24`) adresi ve web kontrol arayüzü (`HTTPS 443`) ile doğrula.',
            ip: '192.168.2.20',
            cidr: 24,
            port: '443'
          },
          eval: [
            {
              q: 'Hem yüksek çözünürlüklü dijital görüntüyü hem de sesi tek kablo üzerinden iletebilen bağlantı standardı hangisidir?',
              opts: ['VGA', 'HDMI', 'PS/2', 'RJ-11'],
              ans: 1,
              exp: 'HDMI (ve DisplayPort) dijital görüntü ile birlikte dijital sesi de aynı kablo üzerinden taşır; VGA yalnızca analog görüntü taşır.'
            },
            {
              q: 'Monitör özelliklerinde "144 Hz" ifadesi neyi belirtir?',
              opts: ['Ekranın santimetre cinsinden enini', 'Ekranın saniyede 144 kez görüntüyü yenilediğini', 'Elektrik tüketim watt değerini', 'Hoparlör ses düzeyini'],
              ans: 1,
              exp: 'Hertz (Hz) yenileme hızıdır; yüksek yenileme hızı daha akıcı görüntü hareketi sunar.'
            }
          ]
        },
        // 27
        {
          unit: 'DIŞ DONANIM BİRİMLERİ',
          kazanim: 'Yazıcıların kablo bağlantılarını yapar.',
          topics: [
            '4.3.Yazıcılar',
            '4.3.1.Yazıcı Temel Kavramları',
            '4.3.2.Yazıcı Çeşitleri',
            '4.3.3.Yazıcı Bağlantı Arabirimleri'
          ],
          mode: 'net',
          theory: '**Yazıcılar**, dijital belgeleri kâğıda aktaran çıkış birimleridir; çalışma teknolojilerine göre **lazer** (toner ile hızlı ofis baskısı), **mürekkep püskürtmeli** (fotoğraf/renkli baskı), **nokta vuruşlu** (çok nüshalı fatura) ve **termal** (fiş/etiket) olarak ayrılır. Bilgisayara **USB**, **Ethernet (LAN)** veya **Wi-Fi** üzerinden bağlanır ve doğru **yazıcı sürücüsü (driver)** kurularak varsayılan yazıcı olarak ayarlanır.',
          points: [
            '**DPI ve PPM:** Baskı keskinliği **DPI** (inç başına nokta), baskı hızı **PPM** (dakikada sayfa) ile ölçülür.',
            '**Ağ yazıcısı:** Ethernet/Wi-Fi bağlantısıyla sınıf veya ofisteki tüm bilgisayarlar aynı yazıcıyı paylaşabilir.',
            '**Sürücü & kuyruk:** Yazdırma donarsa "Yazdırma Biriktiricisi (Print Spooler)" kuyruğu kontrol edilmelidir.'
          ],
          tip: 'Yeni bir USB yazıcı kurarken önce üreticinin sürücü kurulumunu başlatıp, kurulum sihirbazı istediğinde USB kablosunu takmak tanıma sorunlarını azaltır.',
          sim: {
            prompt: 'Sınıf ağ yazıcısına statik `192.168.2.200` (`/24`) IPv4 adresi ata ve yazıcı yönetim arayüzü için `HTTP (80)` ile şifreli `HTTPS (443)` farkını inceleyerek doğrula.',
            ip: '192.168.2.200',
            cidr: 24,
            port: '443'
          },
          eval: [
            {
              q: 'Yüksek hacimli ve hızlı siyah-beyaz metin baskılarında toz toner kullanarak düşük sayfa maliyeti sunan yazıcı türü hangisidir?',
              opts: ['Lazer yazıcı', 'Nokta vuruşlu yazıcı', '3B yazıcı', 'Termal fiş yazıcı'],
              ans: 0,
              exp: 'Lazer yazıcılar toner tozu ve ısıtıcı silindirle hızlı, keskin ve ekonomik belge çıktısı verir.'
            },
            {
              q: 'Bir yazıcının dakikada basabildiği sayfa sayısını gösteren ölçüt hangisidir?',
              opts: ['PPM', 'GHz', 'Mbps', 'RPM'],
              ans: 0,
              exp: 'PPM (Pages Per Minute), yazıcının dakika başına çıktı hızını ifade eder.'
            }
          ]
        },
        // 28
        {
          unit: 'DIŞ DONANIM BİRİMLERİ',
          kazanim: 'Görüntü işleme cihazlarının bağlantısını yapar.',
          topics: [
            '4.4.Görüntü İşleme Cihazları',
            '4.4.1.Tarayıcı (Scanner)',
            '4.4.2.Dijital Fotoğraf Makinesi',
            '4.4.3.Ağ Kameraları (Webcam)',
            '4.4.4.Hafıza Kartları',
            '4.4.5.Kart Okuyucular'
          ],
          mode: 'net',
          theory: '**Görüntü işleme ve aktarma cihazları**; basılı belgeleri sayısallaştıran **tarayıcılar (scanner)**, canlı video aktarımı yapan **web/ağ kameraları**, **dijital fotoğraf makineleri** ile medya depolayan **SD/microSD hafıza kartları** ve **kart okuyuculardır**. Bu aygıtlar genellikle **USB** veya **ağ (IP kamera)** üzerinden bağlanır; tarayıcılarda **OCR (Optik Karakter Tanıma)** yazılımları taranan görüntüyü düzenlenebilir metne dönüştürür.',
          points: [
            '**Tarayıcı ve DPI:** Arşiv ve OCR için genellikle `300 DPI`, yüksek kaliteli fotoğraf taraması için `600+ DPI` seçilir.',
            '**Hafıza kartı hız sınıfları:** Video kaydı için UHS/Class 10 (U3, V30) gibi yüksek yazma hızlı SD kartlar gerekir.',
            '**Güvenli kaldırma:** Kart okuyucu veya kamera çekilmeden önce "Donanımı Güvenle Kaldır" kullanılması veri bozulmasını önler.'
          ],
          tip: 'Kamera ve mikrofon gibi çevre birimleri kullanılmadığında gizlilik kapağı veya işletim sistemi kamera izinleriyle erişimi denetim altında tut.',
          sim: {
            prompt: 'Ağ kamerası (IP Webcam) veya ağ tarayıcısı için `192.168.2.210` (`/24`) statik yerel adresini ve şifreli görüntü aktarımı için `HTTPS (443)` portunu doğrula.',
            ip: '192.168.2.210',
            cidr: 24,
            port: '443'
          },
          eval: [
            {
              q: 'Tarayıcıdan geçirilen basılı bir sayfa görüntüsündeki yazıları düzenlenebilir dijital metne dönüştüren teknoloji hangisidir?',
              opts: ['OCR (Optik Karakter Tanıma)', 'BIOS', 'DHCP', 'RAID'],
              ans: 0,
              exp: 'OCR (Optical Character Recognition), görüntü içindeki harfleri algılayıp metin verisine çevirir.'
            },
            {
              q: 'SD hafıza kartındaki fotoğrafları bilgisayara aktarırken dosya bozulmasını önlemek için ne yapılmalıdır?',
              opts: ['Aktarım ortasında kartı hızla çekmek', 'Aktarım bitince "Güvenle Kaldır" işlemiyle kartı çıkarmak', 'Kartı her seferinde biçimlendirmek', 'Kabloyu bükmek'],
              ans: 1,
              exp: 'Önbellekte bekleyen yazma işlemleri tamamlanmadan kartı çıkarmak dosya sistemini bozabilir.'
            }
          ]
        },
        // 29
        {
          unit: 'İŞLETİM SİSTEMLERİ VE KURULUMLARI',
          kazanim: 'Yönergelere uyarak sistemin ilk açılış ayarlarını yapar.',
          topics: [
            '5.İşletim Sistemleri Ve Kurulum',
            '5.1. İşletim Sistemi Kurulum Öncesi Açılış Ayarları',
            '5.1.1. Bıos',
            '5.1.2. Post',
            '5.1.3. Bıos Ayarları',
            '5.1.4. Bıos Uyarıları'
          ],
          mode: 'net',
          theory: 'Bilgisayar açıldığında anakart üzerindeki **BIOS/UEFI** yazılımı ilk olarak **POST (Power-On Self-Test)** donanım denetimini çalıştırır; RAM, ekran kartı veya CPU hatası varsa bip sesleri ya da uyarı LED\'leriyle bildirir. İşletim sistemi kurulumu öncesinde BIOS/UEFI ekranına girilerek (`F2`, `Del`, `F10`) **Boot Order (önyükleme sırası)** USB kurulum medyasına alınır, **UEFI/Secure Boot** ve **sanallaştırma (VT-x/SVM)** ayarları yapılandırılır.',
          points: [
            '**POST:** Açılışta temel donanımların çalışır durumda olduğunu doğrulayan kendi kendine test sürecidir.',
            '**BIOS vs UEFI:** UEFI fare destekli grafik arayüz, hızlı açılış, **2 TB üstü GPT disk** ve **Secure Boot** sunar.',
            '**Boot sırası:** Kurulum USB\'sinden başlamak için önyükleme önceliği USB belleğe verilir ve ayarlar kaydedilip (`F10`) çıkılır.'
          ],
          tip: 'İşletim sistemi kurulumu tamamlandıktan sonra bilgisayarın tekrar USB\'den başlamaması için USB belleği çıkar veya Boot sırasını ilk sıraya SSD/HDD olacak şekilde güncelle.',
          sim: {
            prompt: 'BIOS/UEFI üzerinden PXE (ağdan önyükleme) veya uzaktan yönetim hazırlığı yapılan laboratuvar bilgisayarı için `192.168.5.10` (`/24`) adresini ve `SSH (22)` portunu doğrula.',
            ip: '192.168.5.10',
            cidr: 24,
            port: '22'
          },
          eval: [
            {
              q: 'Bilgisayar güç düğmesine basıldığında işlemci, RAM ve ekran kartı gibi temel donanımları denetleyen açılış testi hangisidir?',
              opts: ['POST (Power-On Self-Test)', 'HTTP', 'PDF', 'HTML'],
              ans: 0,
              exp: 'POST testi temel donanımları kontrol eder ve sorun varsa bip kodları/LED uyarıları verir.'
            },
            {
              q: 'İşletim sistemini USB bellekten kurabilmek için BIOS/UEFI ayarlarında hangi yapılandırma değiştirilmelidir?',
              opts: ['Ekran duvar kâğıdı', 'Boot Priority / Önyükleme Sırası', 'Ses düzeyi', 'Yazıcı kuyruğu'],
              ans: 1,
              exp: 'Önyükleme sırasının USB kurulum medyasına alınması (veya Boot Menu kullanımı) kurulumun başlamasını sağlar.'
            }
          ]
        },
        // 30
        {
          unit: 'İŞLETİM SİSTEMLERİ VE KURULUMLARI',
          kazanim: 'Kapalı kaynak kodlu işletim sistemi kurulumunu yapar.',
          topics: [
            '5.2. Kapalı Kaynak Kodlu İşletim Sistemi Kurulumu',
            '5.2.1. Kurulum Öncesi Ayarlar',
            '5.2.2. Kapalı Kaynak İşletim Sistemi Kurulumu'
          ],
          mode: 'net',
          theory: '**Kapalı kaynak kodlu işletim sistemleri** (ör. Windows), kaynak kodu üretici firmaya ait olan ve lisans anahtarıyla kullanılan sistemlerdir. Kurulum öncesinde önemli veriler yedeklenir, resmi ISO dosyasından (Rufus/Medya Oluşturma Aracı ile) **UEFI/GPT** uyumlu önyüklenebilir USB hazırlanır; kurulum sırasında dil/klavye seçimi, **disk bölümleme (NTFS)** ve yerel/çevrimiçi kullanıcı hesabı yapılandırması yapılır.',
          points: [
            '**Kurulum öncesi yedek:** Temiz kurulum sırasında disk bölümü biçimlendirileceği için kişisel veriler mutlaka yedeklenmelidir.',
            '**GPT & NTFS:** Modern UEFI sistemlerde disk bölümleme tablosu `GPT`, Windows dosya sistemi `NTFS` olarak seçilir.',
            '**OOBE (İlk kurulum):** Bölge, klavye düzeni, ağ bağlantısı, parola/PIN ve gizlilik ayarları tamamlanır.'
          ],
          tip: 'Tek bir diski kurulumda `C:` (Sistem) ve `D:` (Veriler) şeklinde iki bölüme ayırmak, ileride format atarken kişisel dosyalarını korumayı kolaylaştırır.',
          sim: {
            prompt: 'Kapalı kaynak işletim sistemi kurulumu (OOBE) sırasında yerel ağa bağlanan istemciyi `192.168.10.25` (`/24`) adresi ve Windows Update erişimi için `HTTPS (443)` portu ile doğrula.',
            ip: '192.168.10.25',
            cidr: 24,
            port: '443'
          },
          eval: [
            {
              q: 'Modern Windows işletim sistemlerinde varsayılan olarak kullanılan, dosya izinleri ve büyük disk desteği sunan dosya sistemi hangisidir?',
              opts: ['NTFS', 'FAT12', 'MP3', 'SVG'],
              ans: 0,
              exp: 'NTFS (New Technology File System), Windows sistemlerinin standart ve güvenli dosya sistemidir.'
            },
            {
              q: 'Kapalı kaynak kodlu bir işletim sisteminin temiz kurulumuna başlamadan önce mutlaka yapılması gereken ilk işlem nedir?',
              opts: ['Monitörü değiştirmek', 'Diskteki önemli kişisel verileri harici/bulut ortama yedeklemek', 'RAM modüllerini sökmek', 'Ethernet kablosunu kesmek'],
              ans: 1,
              exp: 'Temiz kurulum disk bölümünü biçimlendireceğinden veri kaybını önlemek için yedekleme şarttır.'
            }
          ]
        },
        // 31
        {
          unit: 'İŞLETİM SİSTEMLERİ VE KURULUMLARI',
          kazanim: 'Kapalı kaynak kodlu işletim sisteminde sürücülerin ve yardımcı yazılımların kurulumunu yapar.',
          topics: [
            '5.3. Kapalı Kaynak Kodlu İşletim Sisteminde Sürücülerin Ve Yardımcı Yazılımların Kurulumu',
            '5.3.1. İnternet Erişimi Sağlama',
            '5.3.2. İşletim Sistemini Etkinleştirme',
            '5.3.3. İşletim Sistemini Güncel Tutma',
            '5.3.4. Aygıt Sürücülerinin Yüklenmesi',
            '5.3.5. Aygıt Yöneticisi Ve İşlevleri',
            '5.3.6. Sürücülerin Elle Kurulması',
            '5.3.7. Yardımcı Yazılımların Kurulumu'
          ],
          mode: 'net',
          theory: 'İşletim sistemi kurulumundan sonra donanımların tam performansla çalışması için **yonga seti (chipset), ekran kartı, ses ve ağ sürücüleri (driver)** yüklenir ve **Windows Update** ile güvenlik güncellemeleri tamamlanır. **Aygıt Yöneticisi (Device Manager)** üzerinden sarı ünlem işaretli tanınmayan donanımlar tespit edilip yalnızca **resmi üretici sitelerinden** indirilen sürücülerle elle veya otomatik kurulur.',
          points: [
            '**Sürücü (Driver):** İşletim sisteminin belirli bir donanım parçasıyla doğru iletişim kurmasını sağlayan aracı yazılımdır.',
            '**Aygıt Yöneticisi:** Sarı ünlem eksik/hatalı sürücüyü, aşağı ok ise devre dışı bırakılmış aygıtı gösterir.',
            '**Güvenilir kaynak:** Sürücü ve yardımcı yazılımlar (arşivleme, PDF, ofis, tarayıcı) yalnızca resmi sitelerden indirilmelidir.'
          ],
          tip: 'Kurulum sırası önemlidir: Önce **anakart yonga seti (chipset)**, sonra **ağ**, **ekran kartı** ve **ses** sürücülerini yüklemek çakışmaları önler.',
          sim: {
            prompt: 'Ağ kartı sürücüsü yüklendikten sonra resmi üretici sitesinden güvenli sürücü indirmek için `192.168.10.30` (`/24`) adresinde `DNS (53)` ve `HTTPS (443)` portlarının rolünü inceleyip doğrula.',
            ip: '192.168.10.30',
            cidr: 24,
            port: '443'
          },
          eval: [
            {
              q: 'Aygıt Yöneticisi\'nde bir donanım adının yanında sarı ünlem işareti görünmesi ne anlama gelir?',
              opts: ['Donanım aşırı hızlı çalışıyor', 'Donanımın sürücüsü eksik, hatalı veya çakışma var', 'Donanım garantisi yenilendi', 'İnternet hızı maksimumda'],
              ans: 1,
              exp: 'Sarı ünlem işareti aygıtın sürücü veya kaynak yapılandırmasında sorun olduğunu gösterir.'
            },
            {
              q: 'Aygıt sürücülerini güncellerken en güvenli yöntem hangisidir?',
              opts: ['Rastgele üçüncü parti "sürücü bulucu" reklam yazılımları kullanmak', 'İşletim sistemi güncellemesi veya donanım üreticisinin resmi web sitesini kullanmak', 'Eski CD\'leri sürücüsüz kopyalamak', 'Sürücüleri tamamen silmek'],
              ans: 1,
              exp: 'Resmi üretici kaynakları ve sistem güncellemeleri zararlı yazılım riskini ortadan kaldırır.'
            }
          ]
        },
        // 32
        {
          unit: 'İŞLETİM SİSTEMLERİ VE KURULUMLARI',
          kazanim: 'Açık kaynak kodlu işletim sistemi kurulumunu yapar.',
          topics: [
            '5.4. Açık Kaynak Kodlu İşletim Sistemi Kurulumu',
            '5.5. Açık Kaynak Kodlu İşletim Sisteminde Sürücülerin Ve Yardımcı Yazılımların Kurulumu',
            '5.5.1. İşletim Sistemini Güncelleme',
            '5.5.2. İnternet Erişimi Sağlama',
            '5.5.3. Aygıt Sürücülerinin Yüklenmesi',
            '5.5.4. Yardımcı Yazılımların Kurulumu',
            '5.5.5. Açık Kaynak Ofis Programı'
          ],
          mode: 'net',
          theory: '**Açık kaynak kodlu işletim sistemleri** (ör. TÜBİTAK ULAKBİM tarafından geliştirilen yerli **Pardus**, Ubuntu, Debian, Fedora), kaynak kodu incelenebilir, özgürce paylaşılabilir ve lisans maliyeti olmadan kullanılabilir Linux dağıtımlarıdır. Kurulumda "Canlı (Live)" modda donanım uyumluluğu test edilebilir; ardından kök (`/`) ve isteğe bağlı `/home` ile `swap` (takas) bölümleri **`ext4`** dosya sistemiyle oluşturularak kurulum tamamlanır.',
          points: [
            '**Pardus:** Kamu kurumları ve okullarda yaygın kullanılan, Debian tabanlı yerli ve açık kaynaklı işletim sistemidir.',
            '**Dosya sistemi & bölümler:** Linux sistemlerde yaygın dosya sistemi **`ext4`**, ana dizin **`/` (root)** ve kullanıcı verileri **`/home`** dizinindedir.',
            '**Canlı (Live) USB:** Diske kurmadan önce sistemi USB üzerinden deneyip donanım uyumunu görmek mümkündür.'
          ],
          tip: 'Linux kurulumunda `/home` bölümünü ayrı ayırmak, ileride dağıtımı yeniden kurarken kişisel belgelerini sıfırlamadan korumanı sağlar.',
          sim: {
            prompt: 'Pardus/Ubuntu açık kaynak işletim sistemi kurulumu sırasında ağ deposuna bağlanacak istemciyi `192.168.20.15` (`/24`) ve `HTTPS (443)` ile yapılandırıp doğrula.',
            ip: '192.168.20.15',
            cidr: 24,
            port: '443'
          },
          eval: [
            {
              q: 'TÜBİTAK ULAKBİM tarafından geliştirilen, Debian tabanlı yerli açık kaynak işletim sistemi hangisidir?',
              opts: ['Pardus', 'macOS', 'Windows 11', 'iOS'],
              ans: 0,
              exp: 'Pardus, Türkiye\'de kamu ve eğitim kurumları için geliştirilen açık kaynaklı GNU/Linux dağıtımıdır.'
            },
            {
              q: 'Linux/Pardus kurulumunda standart olarak kullanılan dosya sistemi ve kök dizin sembolü hangisidir?',
              opts: ['NTFS ve C:\\', 'ext4 ve /', 'FAT16 ve A:', 'ISO ve #'],
              ans: 1,
              exp: 'Linux dağıtımları yaygın olarak `ext4` dosya sistemini ve tek kök dizin `/` hiyerarşisini kullanır.'
            }
          ]
        },
        // 33
        {
          unit: 'İŞLETİM SİSTEMLERİ VE KURULUMLARI',
          kazanim: 'Açık kaynak kodlu işletim sisteminde sürücülerin ve yardımcı yazılımların kurulumunu yapar.',
          topics: [
            '5.4. Açık Kaynak Kodlu İşletim Sistemi Kurulumu',
            '5.5. Açık Kaynak Kodlu İşletim Sisteminde Sürücülerin Ve Yardımcı Yazılımların Kurulumu',
            '5.5.1. İşletim Sistemini Güncelleme',
            '5.5.2. İnternet Erişimi Sağlama',
            '5.5.3. Aygıt Sürücülerinin Yüklenmesi',
            '5.5.4. Yardımcı Yazılımların Kurulumu',
            '5.5.5. Açık Kaynak Ofis Programı'
          ],
          mode: 'net',
          theory: 'Pardus ve Ubuntu gibi Linux dağıtımlarında pek çok donanım sürücüsü doğrudan **Linux çekirdeği (kernel)** içinde hazır gelir; ek sürücüler ve yazılımlar ise **Pardus Yazılım Merkezi** ya da uçbirimde **APT paket yöneticisi** (`sudo apt update && sudo apt upgrade`) ile güvenli resmi depolardan kurulur. Belge, tablo ve sunum işlemleri için açık kaynaklı **LibreOffice** paketi kullanılır.',
          points: [
            '**Paket yöneticisi (`apt`):** `sudo apt update` depo listesini yeniler, `sudo apt install paket` güvenli kurulum yapar.',
            '**`sudo` yetkisi:** Sistem düzeyinde kurulum ve güncelleme işlemleri yönetici yetkisiyle ve kontrollü yürütülür.',
            '**Açık kaynak ofis:** **LibreOffice** (Writer, Calc, Impress), ücretsiz ve açık standartlı (ODF) ofis çözümüdür.'
          ],
          tip: 'Linux\'ta yazılım kurmak için webden rastgele kurulum dosyası indirmek yerine her zaman **resmi yazılım deposunu (`apt` / Yazılım Merkezi)** kullan!',
          sim: {
            prompt: 'Pardus/Ubuntu üzerinde `sudo apt update` paket deposu erişimi ve uzaktan yönetim için `192.168.20.25` (`/24`) adresinde `SSH (22)` ve `HTTPS (443)` portlarını inceleyip doğrula.',
            ip: '192.168.20.25',
            cidr: 24,
            port: '22'
          },
          eval: [
            {
              q: 'Pardus veya Ubuntu uçbiriminde yazılım depolarını güncelleyip paket kurmak için kullanılan paket yöneticisi komutu hangisidir?',
              opts: ['apt', 'format', 'ipconfig', 'bios'],
              ans: 0,
              exp: 'Debian/Pardus/Ubuntu tabanlı sistemlerde `apt` (`sudo apt update`, `sudo apt install`) paket yönetimi sağlar.'
            },
            {
              q: 'Açık kaynak kodlu işletim sistemlerinde yaygın olarak kullanılan ücretsiz ofis yazılım paketi hangisidir?',
              opts: ['LibreOffice', 'BIOS Setup', 'WinRAR', 'DirectX'],
              ans: 0,
              exp: 'LibreOffice; Writer (metin), Calc (tablo) ve Impress (sunum) araçlarını içeren açık kaynak ofis paketidir.'
            }
          ]
        },
        // 34
        {
          unit: 'İŞLETİM SİSTEMLERİ VE KURULUMLARI',
          kazanim: 'Donanım sorunlarını tespit ederek giderir.',
          topics: [
            '5.6. İşletim Sistemlerinde Donanım Sorunlarını Giderme',
            '5.6.1. Kapalı Kaynak İşletim Sisteminde Donanım Sorunlarını Giderme',
            '5.6.2. Açık Kaynak İşletim Sisteminde Donanım Sorunlarını Giderme',
            '5.7. İşletim Sisteminde Yazılım Sorunlarını Giderme',
            '5.7.1. Yazılım Hatasını Saptama Ve Düzeltme'
          ],
          mode: 'net',
          theory: 'Donanım arızalarını giderirken rastgele parça değiştirmek yerine **sistematik arıza giderme** uygulanır: önce fiziksel kablo/güç bağlantıları, sonra **POST bip/LED kodları**, sıcaklık değerleri, bellek testi ve **Aygıt Yöneticisi / `lspci` / `lsusb` / `dmesg`** tanılama araçları incelenir. Aşırı ısınma, gevşek RAM veya hatalı disk sektörleri (SMART) en sık görülen donanım kaynaklı sorunlardır.',
          points: [
            '**Fiziksel kontrol ilk adımdır:** Güç kablosu, PSU anahtarı, monitör kablosu ve RAM/GPU oturumu kontrol edilir.',
            '**Sıcaklık ve soğutma:** Tozlanmış fanlar veya kurumuş termal macun sistemin aniden kapanmasına (termal koruma) yol açar.',
            '**Tanılama araçları:** Windows\'ta Aygıt Yöneticisi ve Bellek Tanılama; Linux\'ta `lspci`, `lsusb`, `dmesg` ve `smartctl` kullanılır.'
          ],
          tip: 'Arıza tespitinde "en basit ve en olasılı" nedenden başla; aynı anda birden fazla parçayı değiştirme ki gerçek sebebi kesin olarak bilesin.',
          sim: {
            prompt: 'Donanım arıza tanılama laboratuvarında `lspci`/`dmesg` ile NIC sürücüsü doğrulanan sistemi `192.168.30.12` (`/24`) ve `SSH (22)` üzerinden test ederek doğrula.',
            ip: '192.168.30.12',
            cidr: 24,
            port: '22'
          },
          eval: [
            {
              q: 'Bir bilgisayar ağır oyun veya program çalıştırırken 10 dakika içinde aniden kapanıyorsa ilk şüphelenilmesi gereken donanım sorunu nedir?',
              opts: ['Klavye dil ayarı', 'İşlemci/ekran kartı aşırı ısınması (soğutma veya termal macun sorunu)', 'Masaüstü duvar kâğıdı', 'Tarayıcı geçmişi'],
              ans: 1,
              exp: 'Yük altında sıcaklık kritik eşiği aştığında anakart donanımı korumak için gücü otomatik keser.'
            },
            {
              q: 'Linux/Pardus uçbiriminde PCI veriyoluna bağlı donanımları (ekran kartı, ağ kartı vb.) listelemek için hangi komut kullanılır?',
              opts: ['lspci', 'mkdir', 'echo', 'date'],
              ans: 0,
              exp: '`lspci` sistemdeki PCI/PCIe donanımlarını, `lsusb` ise bağlı USB cihazları listeler.'
            }
          ]
        },
        // 35
        {
          unit: 'İŞLETİM SİSTEMLERİ VE KURULUMLARI',
          kazanim: 'Yazılım sorunlarını tespit ederek giderir.',
          topics: [
            '5.6. İşletim Sistemlerinde Donanım Sorunlarını Giderme',
            '5.6.1. Kapalı Kaynak İşletim Sisteminde Donanım Sorunlarını Giderme',
            '5.6.2. Açık Kaynak İşletim Sisteminde Donanım Sorunlarını Giderme',
            '5.7. İşletim Sisteminde Yazılım Sorunlarını Giderme',
            '5.7.1. Yazılım Hatasını Saptama Ve Düzeltme'
          ],
          mode: 'net',
          theory: 'Uygulama donmaları, eksik kütüphane (`DLL`/bağımlılık) hataları, aşırı CPU/RAM tüketimi ve sürüm çakışmaları başlıca yazılım sorunlarıdır. Kapalı kaynak sistemlerde **Görev Yöneticisi**, **Olay Görüntüleyici (Event Viewer)** ve uygulama onarımı; açık kaynak sistemlerde ise **`top`/`htop`**, **`journalctl`** günlükleri ve **`apt --fix-broken install`** ile sorunlar tespit edilip çözülür.',
          points: [
            '**Kaynak izleme:** Görev Yöneticisi veya `htop` ile yanıt vermeyen ya da %100 CPU kullanan süreç sonlandırılır.',
            '**Hata günlükleri (Logs):** Olay Görüntüleyici ve `/var/log` kayıtları çökmenin gerçek nedenini açıkça gösterir.',
            '**Uyumluluk & Bağımlılık:** Programı güncellemek, eksik çalışma zamanı kütüphanesini kurmak veya temiz yeniden kurulum yapmak çoğu hatayı giderir.'
          ],
          tip: 'Hata penceresindeki hata kodunu hemen kapatmak yerine not al; o kod doğrudan sorunun modülünü ve çözümünü işaret eder.',
          sim: {
            prompt: 'Yazılım güncelleme ve bağımlılık onarımı (`apt --fix-broken install`) için depo sunucusuna `192.168.30.22` (`/24`) adresinden `HTTPS (443)` üzerinden bağlantıyı doğrula.',
            ip: '192.168.30.22',
            cidr: 24,
            port: '443'
          },
          eval: [
            {
              q: 'Windows\'ta yanıt vermeyen bir uygulamayı sonlandırmak ve CPU/RAM kullanımını anlık izlemek için hangi araç kullanılır?',
              opts: ['Görev Yöneticisi (Task Manager)', 'Paint', 'Hesap Makinesi', 'Not Defteri'],
              ans: 0,
              exp: 'Görev Yöneticisi (`Ctrl+Shift+Esc`) çalışan işlemleri, kaynak tüketimini ve başlangıç uygulamalarını yönetir.'
            },
            {
              q: 'Linux/Pardus sistemlerde bozuk paket bağımlılıklarını onarmak için kullanılan komut hangisidir?',
              opts: ['sudo apt --fix-broken install', 'ping localhost', 'ls -a', 'pwd'],
              ans: 0,
              exp: '`apt --fix-broken install` eksik veya çakışan paket bağımlılıklarını otomatik olarak onarır.'
            }
          ]
        },
        // 36
        {
          unit: 'İŞLETİM SİSTEMLERİ VE KURULUMLARI',
          kazanim: 'İşletim sistemi sorunlarını tespit ederek giderir.',
          topics: [
            '5.8. İşletim Sisteminde Diğer Sorunlar',
            '5.8.1. Kapalı Kaynak Kodlu İşletim Sisteminde Karşılaşılan Sorunlar Ve Çözümleri',
            '5.8.2. Açık Kaynak Kodlu İşletim Sisteminde Karşılaşılan Sorunlar Ve Çözümleri'
          ],
          mode: 'net',
          theory: 'İşletim sistemi açılmaması, **mavi ekran (BSOD)**, bozuk sistem dosyaları, **GRUB önyükleyici** hatası veya hatalı güncelleme kaynaklı kilitlenmeler kurtarma araçlarıyla giderilir. Windows\'ta **Güvenli Mod**, **Sistem Geri Yükleme** ve **`sfc /scannow`**; Linux\'ta ise **Kurtarma (Recovery) Modu**, **`fsck`** dosya sistemi denetimi ve GRUB onarımı temel kurtarma yöntemleridir.',
          points: [
            '**Güvenli Mod (Safe Mode):** Yalnızca temel sürücülerle açılış yaparak hatalı sürücü veya zararlı yazılımı kaldırmayı sağlar.',
            '**Sistem dosya onarımı:** Windows\'ta `sfc /scannow` bozuk sistem dosyalarını onarır; Linux\'ta `fsck` dosya sistemini denetler.',
            '**Önleyici alışkanlık:** Büyük sistem değişikliklerinden önce geri yükleme noktası veya sistem yedeği oluşturmak kurtarmayı dakikalar içine indirir.'
          ],
          tip: 'Mavi ekran (BSOD) aldığında ekrandaki durdurma kodunu (`CRITICAL_PROCESS_DIED`, `MEMORY_MANAGEMENT` vb.) kaydet; bu kod donanım mı sürücü mü olduğunu söyler.',
          sim: {
            prompt: 'Ağ destekli Güvenli Mod / Kurtarma Modunda sistem onarımı yapılırken `192.168.30.50` (`/24`) adresi ve `DNS (53)` ad çözümleme bağlantısını doğrulayarak testi tamamla.',
            ip: '192.168.30.50',
            cidr: 24,
            port: '53'
          },
          eval: [
            {
              q: 'Windows işletim sisteminde yeni yüklenen hatalı bir ekran kartı sürücüsü yüzünden masaüstü açılmıyorsa hangi modda başlatıp sürücü kaldırılmalıdır?',
              opts: ['Güvenli Mod (Safe Mode)', 'Uyku Modu', 'Uçak Modu', 'Sunum Modu'],
              ans: 0,
              exp: 'Güvenli Mod yalnızca temel sürücüleri yüklediği için hatalı sürücünün kaldırılmasına olanak tanır.'
            },
            {
              q: 'Windows komut isteminde bozuk sistem dosyalarını tarayıp onarmak için kullanılan yerleşik komut hangisidir?',
              opts: ['sfc /scannow', 'dir /w', 'cls', 'calc'],
              ans: 0,
              exp: 'System File Checker (`sfc /scannow`) korunan işletim sistemi dosyalarının bütünlüğünü denetleyip onarır.'
            }
          ]
        },
        // 37
        {
          unit: 'İŞLETİM SİSTEMLERİ TEMEL KULLANIMI',
          kazanim: 'Kapalı kaynak kodlu işletim sistemi uygulama ayarlarını yapar',
          topics: [
            '6. İşletim Sistemleri Temel Kullanım',
            '6.1. İşletim Sistemi Uygulama Ayarları',
            '6.1.1. Kullanıcı Hesapları'
          ],
          mode: 'net',
          theory: 'Kapalı kaynak işletim sistemlerinde **Ayarlar / Denetim Masası** üzerinden **kullanıcı hesapları** (Yönetici ve Standart Kullanıcı), varsayılan uygulamalar, güç yönetimi, bildirimler ve erişilebilirlik ayarları yapılandırılır. Günlük kullanımda **Standart Kullanıcı** hesabı açmak ve yalnızca sistem değişikliklerinde **Yönetici (UAC)** onayı vermek güvenliği büyük ölçüde artırır.',
          points: [
            '**Yönetici vs Standart hesap:** Yönetici yazılım kurabilir ve sistem ayarlarını değiştirir; standart kullanıcı yalnızca kendi alanını yönetir.',
            '**UAC (Kullanıcı Hesabı Denetimi):** Sistem düzeyinde değişiklik yapacak programlar için kullanıcıdan açık onay ister.',
            '**Varsayılan uygulamalar:** PDF, tarayıcı, video gibi dosya uzantılarının hangi programla açılacağı buradan belirlenir.'
          ],
          tip: 'Ortak kullanılan laboratuvar veya ev bilgisayarlarında her kullanıcıya ayrı standart hesap açmak hem gizliliği hem sistem kararlılığını korur.',
          sim: {
            prompt: 'Standart kullanıcı hesabı ile yapılandırılan sınıf bilgisayarının `192.168.40.15` (`/24`) ağında yalnızca şifreli web erişimi (`HTTPS 443`) kullandığını doğrula.',
            ip: '192.168.40.15',
            cidr: 24,
            port: '443'
          },
          eval: [
            {
              q: 'Aynı bilgisayarı birden fazla öğrenci kullanırken sistem ayarlarının yanlışlıkla bozulmasını önlemek için öğrencilere hangi hesap türü tanımlanmalıdır?',
              opts: ['Standart Kullanıcı hesabı', 'Sınırsız Yönetici hesabı', 'Şifresiz Root hesabı', 'BIOS yönetici hesabı'],
              ans: 0,
              exp: 'Standart kullanıcı hesabı sistem dosyalarını değiştirme ve izinsiz yazılım kurma riskini engeller.'
            },
            {
              q: 'Windows\'ta bir program sistemde yönetici yetkisi gerektiren değişiklik yapmak istediğinde ekrana gelen onay mekanizması hangisidir?',
              opts: ['UAC (Kullanıcı Hesabı Denetimi)', 'DHCP', 'HDMI', 'BIOS POST'],
              ans: 0,
              exp: 'UAC, kullanıcının bilgisi dışında yönetici haklarıyla zararlı işlem yapılmasını önler.'
            }
          ]
        },
        // 38
        {
          unit: 'İŞLETİM SİSTEMLERİ TEMEL KULLANIMI',
          kazanim: 'Açık kaynak kodlu işletim sistemi uygulama ayarlarını yapar.',
          topics: [
            '6.1.2. Görünüm Ve Kişiselleştirme Ayarları',
            '6.1.3. Saat, Dil Ve Bölge Ayarları'
          ],
          mode: 'net',
          theory: 'Pardus ve benzeri açık kaynaklı işletim sistemlerinde **Ayarlar Yöneticisi** üzerinden masaüstü ortamı (XFCE, GNOME vb.) kişiselleştirilebilir; tema, yazı tipi ölçeklendirme, ekran çözünürlüğü, **saat dilimi (UTC+3 / Avrupa/İstanbul)**, **Türkçe F/Q klavye düzeni** ve otomatik ağ zaman eşitlemesi (NTP) kolayca yapılandırılır.',
          points: [
            '**Görünüm ve ergonomi:** Koyu/açık tema, simge boyutu ve gece ışığı (mavi ışık filtresi) göz yorgunluğunu azaltır.',
            '**Saat, dil ve bölge:** Yanlış sistem saati HTTPS sertifika hatalarına ve güncelleme sorunlarına yol açar; NTP açık tutulmalıdır.',
            '**Klavye düzeni:** İstenirse birden fazla klavye düzeni (Türkçe Q, Türkçe F, İngilizce) eklenip kısayolla geçiş yapılabilir.'
          ],
          tip: 'Bir bilgisayarda web siteleri sürekli "Güvenlik sertifikası geçersiz" hatası veriyorsa ilk kontrol edeceğin yer **tarih ve saat ayarları** olmalıdır!',
          sim: {
            prompt: 'Pardus/Linux saat ve NTP eşitlemesi sonrası `HTTPS (443)` sertifika doğrulamasının sorunsuz çalışması için `192.168.40.25` (`/24`) ve `443` portunu test ederek doğrula.',
            ip: '192.168.40.25',
            cidr: 24,
            port: '443'
          },
          eval: [
            {
              q: 'İşletim sisteminin tarih ve saatinin yanlış ayarlanması internet kullanımında hangi soruna sıkça yol açar?',
              opts: ['Klavye tuşlarının silinmesine', 'HTTPS güvenlik sertifikalarının geçersiz görünmesine ve sitelere erişilememesine', 'Monitörün kapanmasına', 'Diskin biçimlenmesine'],
              ans: 1,
              exp: 'SSL/TLS sertifikalarının geçerlilik tarihleri sistem saatiyle karşılaştırılır; saat yanlışsa bağlantı reddedilir.'
            },
            {
              q: 'İşletim sisteminin saati internet üzerinden zaman sunucularıyla otomatik eşitlemesini sağlayan protokol hangisidir?',
              opts: ['NTP', 'FTP', 'PNG', 'VGA'],
              ans: 0,
              exp: 'NTP (Network Time Protocol) bilgisayar saatlerini uluslararası zaman sunucularıyla senkronize eder.'
            }
          ]
        },
        // 39
        {
          unit: 'İŞLETİM SİSTEMLERİ TEMEL KULLANIMI',
          kazanim: 'Kapalı kaynak kodlu işletim sisteminde güvenlik yazılımlarını kullanarak işletim sisteminin korunmasını sağlar.',
          topics: [
            '6.1.3. Saat, Dil Ve Bölge Ayarları',
            '6.1.4. Güvenlik Ayarları'
          ],
          mode: 'case',
          theory: 'Kapalı kaynak işletim sistemlerinde yerleşik **Windows Güvenliği (Defender)**; gerçek zamanlı virüs/tehdit koruması, **Güvenlik Duvarı (Firewall)**, fidye yazılımına karşı **Denetimli Klasör Erişimi** ve **SmartScreen** web/uygulama filtresi sunar. Ayrıca **BitLocker** disk şifrelemesi taşınabilir bilgisayarlarda cihaz çalınmasına karşı verileri korur.',
          points: [
            '**Gerçek zamanlı koruma:** İndirilen veya çalıştırılan dosyaları anlık tarayarak zararlı yazılımları durdurur.',
            '**Denetimli Klasör Erişimi:** Belgelerim gibi kritik klasörlere yalnızca güvenilir uygulamaların yazmasına izin verir.',
            '**Tek antivirüs kuralı:** Aynı anda iki farklı gerçek zamanlı antivirüs kurmak çakışmaya ve ciddi yavaşlamaya neden olur.'
          ],
          tip: 'Bilinmeyen bir USB bellek taktığında içindeki dosyaları açmadan önce sağ tık → "Windows Güvenliği ile tara" adımını alışkanlık hâline getir.',
          sim: {
            scenario: 'İnternetten indirdiğin bir yardımcı programın kurulum rehberinde "kurulumdan önce antivirüs ve güvenlik duvarını kapatın" yazıyor. En güvenli davranış hangisidir?',
            options: [
              { text: 'Kurulum hızlı bitsin diye antivirüsü ve güvenlik duvarını kapatırım.', ok: false, exp: 'Güvenlik yazılımını kapatmak zararlı yazılımın sisteme engelsiz yerleşmesine kapı açar.' },
              { text: 'Bu dosyayı çalıştırmam, siler ve yazılımı yalnızca resmi geliştirici sitesinden indiririm.', ok: true, exp: 'Doğru! Güvenlik yazılımını kapatmayı isteyen gayriresmi kurulum dosyaları yüksek olasılıkla zararlı yazılım içerir.' },
              { text: 'Yalnızca güvenlik duvarını kapatıp antivirüsü açık bırakırım.', ok: false, exp: 'Şüpheli kaynağa güvenip herhangi bir güvenlik katmanını kapatmak risklidir.' }
            ]
          },
          eval: [
            {
              q: 'Kapalı kaynak Windows sistemlerde fidye yazılımlarının belgeleri şifrelemesini engellemek için kullanılan yerleşik koruma özelliği hangisidir?',
              opts: ['Denetimli Klasör Erişimi', 'Ekran Alıntısı Aracı', 'Disk Temizleme', 'Karakter Eşlem'],
              ans: 0,
              exp: 'Denetimli Klasör Erişimi yetkisiz uygulamaların korunan klasörlerde dosya değiştirmesini engeller.'
            },
            {
              q: 'Aynı bilgisayarda iki farklı gerçek zamanlı antivirüs yazılımını eş zamanlı çalıştırmak neden önerilmez?',
              opts: ['İnterneti tamamen hızlandırdığı için', 'İki yazılım birbiriyle çakışarak sistem performansını düşürüp koruma hataları doğurabileceği için', 'Yazı tiplerini büyüttüğü için', 'Klavyeyi kapattığı için'],
              ans: 1,
              exp: 'Gerçek zamanlı koruma motorları aynı dosyaları eş zamanlı kilitleyip tararken çakışabilir.'
            }
          ]
        },
        // 40
        {
          unit: 'İŞLETİM SİSTEMLERİ TEMEL KULLANIMI',
          kazanim: 'Açık kaynak kodlu işletim sisteminde güvenlik yazılımlarını kullanarak işletim sisteminin korunmasını sağlar.',
          topics: [
            '6.1.3. Saat, Dil Ve Bölge Ayarları',
            '6.1.4. Güvenlik Ayarları'
          ],
          mode: 'case',
          theory: 'Açık kaynaklı Linux/Pardus sistemler güçlü **dosya izinleri (`rwx`)** ve kullanıcı ayrımıyla yüksek güvenlik temeli sunar; ancak ağ güvenliği ve kötü amaçlı yazılım denetimi için yine de koruma araçları yapılandırılmalıdır. **`UFW` (Uncomplicated Firewall / GUFW)** güvenlik duvarı port erişimlerini sınırlar, açık kaynaklı **`ClamAV`** dosya/USB taraması yapar ve düzenli **`apt` güvenlik güncellemeleri** açıkları kapatır.',
          points: [
            '**UFW / GUFW:** `sudo ufw enable` ile güvenlik duvarı etkinleştirilir, yalnızca gerekli portlara izin verilir.',
            '**ClamAV:** Açık kaynaklı antivirüs motoruyla özellikle paylaşılan dosya ve USB bellekler taranır.',
            '**Yetki disiplini:** Günlük işler `root` yerine normal kullanıcıyla yapılır; `sudo` yalnızca gerektiğinde kullanılır.'
          ],
          tip: 'Linux\'ta "virüs bulaşmaz" düşüncesi yanlıştır; oltalama, tarayıcı açıkları, zayıf SSH parolaları ve güvensiz betikler her işletim sisteminde risk oluşturur.',
          sim: {
            scenario: 'Pardus kurulu bir atölye bilgisayarında dışarıdan gelen gereksiz ağ bağlantılarını kapatmak ve paylaşılan USB bellekleri taramak istiyorsun. Doğru uygulama hangisidir?',
            options: [
              { text: 'Linux olduğu için hiçbir güvenlik ayarına veya güncellemeye gerek yoktur.', ok: false, exp: 'Her işletim sistemi ağ saldırılarına, güncellenmemiş açıklara ve kötü niyetli dosyalara karşı korunmalıdır.' },
              { text: 'UFW/GUFW güvenlik duvarını etkinleştirir, güvenlik güncellemelerini yapar ve ClamAV ile USB taraması uygularım.', ok: true, exp: 'Güvenlik duvarı, güncel paketler ve zararlı taraması açık kaynak sistemlerde tam koruma sağlar.' },
              { text: 'Tüm işleri doğrudan şifresiz root hesabında yaparım.', ok: false, exp: 'Sürekli root hesabında çalışmak en küçük bir hatanın veya zararlı betiğin tüm sistemi ele geçirmesine yol açar.' }
            ]
          },
          eval: [
            {
              q: 'Pardus ve Ubuntu sistemlerde güvenlik duvarını kolayca yönetmek için kullanılan araç hangisidir?',
              opts: ['UFW / GUFW', 'LibreOffice Calc', 'GIMP', 'VLC'],
              ans: 0,
              exp: 'UFW (ve grafik arayüzü GUFW), Linux sistemlerde gelen/giden ağ kurallarını yöneten güvenlik duvarıdır.'
            },
            {
              q: 'Linux sistemlerde açık kaynaklı zararlı yazılım ve USB taraması yapmak için yaygın kullanılan araç hangisidir?',
              opts: ['ClamAV', 'Notepad', 'Paint', 'BIOS'],
              ans: 0,
              exp: 'ClamAV açık kaynaklı bir antivirüs tarama motorudur.'
            },
            {
              q: 'Linux/Pardus sistemlerde günlük internet ve ofis kullanımı sırasında doğrudan `root` hesabı yerine standart kullanıcı hesabı kullanılmasının temel güvenlik sebebi nedir?',
              opts: [
                'Olası bir zararlı yazılım veya kullanıcı hatasının tüm sistem dosyalarını etkilemesini sınırlandırmak',
                'Standart kullanıcıların daha yüksek internet hızı alması',
                '`root` hesabında tarayıcı açılmaması',
                'Dosya izinlerinin tamamen kapanması'
              ],
              ans: 0,
              exp: 'En az yetki ilkesi gereği günlük işler normal kullanıcıyla yürütülür; yalnızca sistem yöneticiliği gerektiğinde `sudo` kullanılır.'
            }
          ]
        },
        // 41
        {
          unit: 'İŞLETİM SİSTEMLERİ TEMEL KULLANIMI',
          kazanim: 'Açık ve kapalı kodlu işletim sistemlerinde web tarayıcılarını kullanır.',
          topics: [
            '6.2. İşletim Sistemlerinde Web Tarayıcıları Kullanımı',
            '6.2.1. Kapalı Kaynak İşletim Sisteminde Web Tarayıcı Kurulumu',
            '6.2.2. Açık Kaynak İşletim Sisteminde Web Tarayıcı Kurulumu'
          ],
          mode: 'net',
          theory: '**Web tarayıcıları** (Firefox, Chromium, Chrome, Edge), HTTP/HTTPS protokolleriyle web sayfalarını görüntüleyen temel istemci yazılımlarıdır. Hem açık hem kapalı kaynak işletim sistemlerinde tarayıcı kurulumu sonrasında **HTTPS-Only modu**, **çerez ve izleyici koruması**, **güvenilir eklenti yönetimi**, **yer imleri** ve ortak bilgisayarlarda **gizli pencere** kullanımı güvenli internet deneyimi sağlar.',
          points: [
            '**HTTPS & Kilit simgesi:** Tarayıcı ile sunucu arasındaki trafiğin şifreli olduğunu doğrular.',
            '**Gizli pencere:** Ortak bilgisayarlarda tarama geçmişi, çerez ve oturum bilgilerinin cihazda kalmasını önler.',
            '**Eklenti güvenliği:** Yalnızca resmi mağazalardan, gerekli minimum izinlere sahip güvenilir eklentiler kurulmalıdır.'
          ],
          tip: 'Okul bilgisayarında hesabına girdiğinde işin bitince mutlaka **Oturumu Kapat** de ve tarayıcıya "Parolayı Kaydet" izni verme!',
          sim: {
            prompt: 'Tarayıcı bağlantılarında şifresiz **HTTP (Port 80)** ile TLS şifreli **HTTPS (Port 443)** servislerini port seçiciden değiştirerek kıyasla ve güvenli web erişimi için `443` portunu seçip doğrula.',
            ip: '192.168.1.55',
            cidr: 24,
            port: '443'
          },
          eval: [
            {
              q: 'Ortak kullanılan bir laboratuvar bilgisayarında oturum bilgilerinin ve tarama geçmişinin kaydedilmemesi için tarayıcının hangi özelliği tercih edilmelidir?',
              opts: ['Gizli Pencere (Incognito / Private)', 'Otomatik Parola Kaydetme', 'Tam Ekran Modu', 'Yakınlaştırma'],
              ans: 0,
              exp: 'Gizli pencere kapatıldığında çerezler, oturumlar ve geçmiş yerel cihazda tutulmaz.'
            },
            {
              q: 'Web tarayıcısında bir adresin başında `https://` bulunması neyi güvence altına alır?',
              opts: ['Sitenin kesinlikle ücretsiz olduğunu', 'Tarayıcı ile sunucu arasındaki veri iletişiminin TLS ile şifrelendiğini', 'İnternet hızının 10 kat arttığını', 'Sayfada hiç görsel olmadığını'],
              ans: 1,
              exp: 'HTTPS, iletim sırasında verilerin üçüncü kişilerce okunmasını ve değiştirilmesini önleyen şifreli protokoldür.'
            }
          ]
        },
        // 42
        {
          unit: 'AĞ TEMELLERİ',
          kazanim: 'Fiziksel ortama göre ağ sisteminin fiziksel bağlantı tasarımını yapar.',
          topics: [
            '7.Ağ Temelleri',
            '7.1. Ağ Sistemleri',
            '7.1.1. Veri İletimi',
            '7.1.2. Veri İletim Yöntemleri'
          ],
          mode: 'net',
          theory: 'Bilgisayar ağlarında **veri iletimi**, gönderici ile alıcı arasında fiziksel ortam (bakır kablo, fiber optik veya kablosuz radyo dalgaları) üzerinden bitlerin aktarılmasıdır. İletim yönüne göre **Simplex** (tek yönlü — radyo), **Half-Duplex** (sırayla çift yönlü — telsiz) ve **Full-Duplex** (eş zamanlı çift yönlü — modern Ethernet/telefon) yöntemleri kullanılır; ortam seçimi mesafe, hız ve elektromanyetik parazit düzeyine göre belirlenir.',
          points: [
            '**Full-Duplex:** Aynı anda hem veri gönderip hem alabilme yeteneğidir; modern anahtarlamalı (switch) ağların standardıdır.',
            '**Bakır vs Fiber:** Bakır UTP kablolar (Cat6) 100 metreye kadar ekonomiktir; fiber optik ışıkla kilometrelerce parazitsiz yüksek hız taşır.',
            '**Kablosuz (Wi-Fi):** Hareket özgürlüğü sunar ancak duvar engelleri ve radyo girişiminden etkilenir.'
          ],
          tip: 'Binalar arası veya yüksek elektromanyetik parazitli atölye hatlarında bakır kablo yerine **fiber optik** seçmek sinyal kaybını önler.',
          sim: {
            prompt: 'Full-Duplex Cat6/Fiber omurga üzerinden iki bina arasındaki yönlendirici bağlantısı için `10.1.0.1` (`/30` — noktadan noktaya 2 kullanılabilir adres) ayarını yapıp ikilik (binary) çıktıyı inceleyerek doğrula.',
            ip: '10.1.0.1',
            cidr: 30,
            port: '443'
          },
          eval: [
            {
              q: 'Aynı anda hem veri gönderip hem de veri alabilen (örneğin modern telefon ve Ethernet bağlantısı) veri iletim yöntemi hangisidir?',
              opts: ['Simplex', 'Half-Duplex', 'Full-Duplex', 'Analog'],
              ans: 2,
              exp: 'Full-Duplex çift yönlü ve eş zamanlı iletişim sağlar.'
            },
            {
              q: '100 metreden uzun bina bağlantılarında ve elektromanyetik parazitin yoğun olduğu ortamlarda en uygun fiziksel iletim ortamı hangisidir?',
              opts: ['Fiber optik kablo', 'Korumasız telefon kablosu', 'Ses kablosu', 'Kısa USB kablo'],
              ans: 0,
              exp: 'Fiber optik ışık sinyali kullandığı için elektromanyetik parazitten etkilenmez ve uzun mesafede yüksek hız sunar.'
            }
          ]
        },
        // 43
        {
          unit: 'AĞ TEMELLERİ',
          kazanim: 'Fiziksel ortama ve ağ çeşidine göre ağ topolojisini seçer.',
          topics: [
            '7.1.3. Ağ Çeşitleri',
            '7.1.4. Coğrafi Yapıya Göre Bilgisayar Ağları',
            '7.1.5. Fiziksel Topolojilere Göre Bilgisayar Ağları',
            '7.1.6. Organizasyon Yapısı'
          ],
          mode: 'net',
          theory: 'Ağlar kapsama alanına göre **PAN** (kişisel), **LAN** (yerel alan — okul/ofis), **MAN** (şehir) ve **WAN** (geniş alan — internet) olarak sınıflandırılır. **Fiziksel topoloji** ise cihazların kablolama yerleşim biçimidir: günümüzde yerel ağlarda en yaygın ve arıza izolasyonu en kolay yapı merkezî bir anahtara bağlı **Yıldız (Star)** topolojisidir; yüksek yedeklilik gerektiren omurgalarda **Örgü (Mesh)** topolojisi kullanılır.',
          points: [
            '**LAN vs WAN:** Tek bina/kampüs içindeki hızlı yerel ağ LAN, şehirler ve ülkeler arası ağ bağlantısı WAN\'dır.',
            '**Yıldız (Star) Topolojisi:** Bir bilgisayarın kablosu kopsa bile ağın geri kalanı çalışmaya devam eder; yönetimi kolaydır.',
            '**Yol (Bus) ve Halka (Ring):** Eski yapılardır; tek bir hat kopması tüm ağı durdurabildiği için günümüzde yerini yıldıza bırakmıştır.'
          ],
          tip: 'Yıldız topolojisinde tek arıza noktası (single point of failure) merkezî anahtardır (switch); kritik kurumlarda yedekli switch ve örgü (mesh) bağlantılar kurulur.',
          sim: {
            prompt: 'Yıldız (Star) topolojisinde kurulmuş 25 bilgisayarlı bilişim laboratuvarı LAN ağı için `192.168.5.10` adresinde `/27` (30 kullanılabilir cihaz) alt ağını ayarlayıp sınıf ve kapasiteyi doğrula.',
            ip: '192.168.5.10',
            cidr: 27,
            port: '443'
          },
          eval: [
            {
              q: 'Bir okulun bilişim laboratuvarındaki tüm bilgisayarların merkezî bir switch\'e ayrı kablolarla bağlandığı fiziksel topoloji hangisidir?',
              opts: ['Yol (Bus)', 'Yıldız (Star)', 'Halka (Ring)', 'Doğrusal'],
              ans: 1,
              exp: 'Yıldız topolojisinde her uç cihaz merkezî bir ağ anahtarına bağlanır; bir kablo arızası diğerlerini etkilemez.'
            },
            {
              q: 'Aynı bina veya kampüs içindeki bilgisayar ve yazıcıları birbirine bağlayan ağ türü hangisidir?',
              opts: ['LAN (Yerel Alan Ağı)', 'WAN (Geniş Alan Ağı)', 'MAN (Şehir Alan Ağı)', 'Uydu Ağı'],
              ans: 0,
              exp: 'LAN (Local Area Network) sınırlı coğrafi alanda (ev, okul, ofis) kurulan yerel ağdır.'
            }
          ]
        },
        // 44
        {
          unit: 'AĞ TEMELLERİ',
          kazanim: 'Ağ çeşidi ve fiziksel ortama göre ağ cihazlarının fiziksel bağlantılarını yapar.',
          topics: [
            '7.2. Ağ Modeli',
            '7.2.1. Veri Haberleşmede Katman Kullanımı',
            '7.2.2. Osı Modeli',
            '7.2.3. Tcp / Ip Modeli',
            '7.2.4. İletişim Protokolleri'
          ],
          mode: 'net',
          theory: 'Ağ iletişimini standartlaştırmak için **7 katmanlı OSI modeli** (1-Fiziksel, 2-Veri Bağı, 3-Ağ, 4-Taşıma, 5-Oturum, 6-Sunum, 7-Uygulama) ve modern internetin temeli **4 katmanlı TCP/IP modeli** kullanılır. Veri her katmanda farklı bir **PDU (Protokol Veri Birimi)** hâline dönüşür: Uygulama verisi Taşıma katmanında **Segment (TCP) / Datagram (UDP)**, Ağ katmanında **Paket (Packet)**, Veri Bağı katmanında **Çerçeve (Frame)** ve Fiziksel katmanda **Bit** olarak iletilir. **Switch (Anahtar)** Katman 2\'de **MAC adresiyle** çerçeve, **Router (Yönlendirici)** Katman 3\'te **IP adresiyle** paket yönlendirir.',
          points: [
            '**OSI 7 Katman ve PDU Birimleri:** 1-Fiziksel (**Bit**), 2-Veri Bağı (**Çerçeve / Frame**), 3-Ağ (**Paket / Packet**), 4-Taşıma (**Segment**), 5-Oturum, 6-Sunum, 7-Uygulama (**Veri / Data**).',
            '**TCP/IP 4 Katman Eşleşmesi:** Ağ Erişim (OSI 1–2: Fiziksel+Veri Bağı), İnternet (OSI 3: Ağ/IP), Taşıma (OSI 4: TCP/UDP), Uygulama (OSI 5–7: Oturum+Sunum+Uygulama).',
            '**Katman 2 (Switch & NIC):** Cihazları 48-bit benzersiz **MAC adresi** ile tanıyarak yerel ağ içi çerçeveleri yalnızca hedef porta iletir.',
            '**Katman 3 (Router & IP):** IP adreslerine ve yönlendirme tablolarına bakarak farklı ağlar arasında paketlerin en uygun rotasını belirler.'
          ],
          tip: 'OSI\'nin 7 katmanını aşağıdan yukarıya kodla: **F**iziksel → **V**eri Bağı → **A**ğ → **T**aşıma → **O**turum → **S**unum → **U**ygulama; PDU sırası ise **Bit → Çerçeve → Paket → Segment**!',
          sim: {
            prompt: 'Katman 3 Router yönlendirmesini ve Katman 4/7 servis portunu birlikte incele: `172.16.10.1` (B Sınıfı özel ağ, `/24`) için ikilik (binary) IP yapısını ve `HTTPS (443)` taşıma portunu doğrula.',
            ip: '172.16.10.1',
            cidr: 24,
            port: '443'
          },
          eval: [
            {
              q: 'OSI modelinin 2. katmanında (Veri Bağı) çalışarak MAC adres tablosuna göre yalnızca hedef porta veri ileten ağ cihazı hangisidir?',
              opts: ['Switch (Anahtar)', 'Tekrarlayıcı (Repeater)', 'Monitör', 'UPS'],
              ans: 0,
              exp: 'Switch Katman 2\'de MAC adreslerini öğrenir ve trafiği yalnızca ilgili hedef porta yönlendirir.'
            },
            {
              q: 'Farklı IP ağlarını (örneğin okul yerel ağı ile interneti) birbirine bağlayıp paket yönlendiren Katman 3 cihazı hangisidir?',
              opts: ['Hub', 'Router (Yönlendirici)', 'Kablo test cihazı', 'Patch panel'],
              ans: 1,
              exp: 'Router (yönlendirici) IP adreslerine bakarak farklı ağlar arasında en uygun rotayı belirler.'
            },
            {
              q: 'OSI modelinde Katman 1 (Fiziksel), Katman 2 (Veri Bağı), Katman 3 (Ağ) ve Katman 4 (Taşıma) için veri birimleri (PDU) sırasıyla hangisidir?',
              opts: [
                'Bit → Çerçeve (Frame) → Paket (Packet) → Segment',
                'Segment → Paket → Çerçeve → Bit',
                'Paket → Bit → Segment → Çerçeve',
                'Veri → HTML → DNS → IP'
              ],
              ans: 0,
              exp: 'Aşağıdan yukarıya PDU birimleri: Fiziksel=Bit, Veri Bağı=Çerçeve (Frame), Ağ=Paket (Packet), Taşıma=Segment (TCP) şeklindedir.'
            }
          ]
        },
        // 45
        {
          unit: 'AĞ TEMELLERİ',
          kazanim: 'Sistem güvenliği için iletim katmanı portlarını kullanır.',
          topics: [
            '7.3. Ağ Cihazları Ve Ağ Kabloları',
            '7.3.1. Ağ Cihazları',
            '7.3.2. Ağ Kabloları'
          ],
          mode: 'net',
          theory: 'İletim (Taşıma) katmanında **TCP** (üçlü el sıkışma / 3-way handshake ile güvenilir, sıralı ve doğrulamalı) ve **UDP** (düşük gecikmeli, bağlantısız) protokolleri üzerinden çalışan **port numaraları** (`0–65535`), aynı IP adresindeki farklı servisleri birbirinden ayırır. **İyi bilinen portları (`0–1023`)** — özellikle **SSH (TCP 22)**, **DNS (TCP/UDP 53)**, **DHCP (UDP 67/68)**, **HTTP (TCP 80)**, **HTTPS (TCP 443)** ve IoT mesajlaşma için **MQTT (TCP 1883)** — tanımak ve güvenlik duvarında gereksiz portları kapatmak sistem güvenliğinin temelidir.',
          points: [
            '**TCP vs UDP:** Web (HTTPS), SSH ve dosya aktarımı için güvenilir **TCP**; DNS sorguları, DHCP (UDP 67/68), canlı ses/video ve çevrimiçi oyun için hızlı **UDP** kullanılır.',
            '**Standart Servis Portları:** `SSH: 22`, `DNS: 53 (TCP/UDP)`, `DHCP: 67/68 (UDP)`, `HTTP: 80`, `HTTPS: 443`, `MQTT: 1883`.',
            '**Port Aralıkları:** `0–1023` iyi bilinen (well-known), `1024–49151` kayıtlı (registered), `49152–65535` geçici (dinamik/ephemeral) portlardır.',
            '**Güvenlik Kuralı:** İhtiyaç duyulmayan açık portlar saldırı yüzeyini büyütür; güvenlik duvarında varsayılan olarak kapalı (Deny) tutulmalıdır.'
          ],
          tip: 'Aşağıdaki laboratuvarda `22 (SSH)`, `53 (DNS)`, `80 (HTTP)`, `443 (HTTPS)` ve `1883 (MQTT)` portlarını tek tek değiştirip hangilerinin şifreli/güvenli çalıştığını incele!',
          sim: {
            prompt: 'Güvenlik duvarı port denetimi için `22 (SSH)`, `53 (DNS)`, `80 (HTTP)`, `443 (HTTPS)` ve `1883 (MQTT)` portlarını sırayla incele; sunucuya şifreli uzak yönetim bağlantısı için **`SSH (22)`** portunu seçip doğrula.',
            ip: '192.168.10.5',
            cidr: 24,
            port: '22'
          },
          eval: [
            {
              q: 'Şifreli web trafiği (HTTPS) için kullanılan standart TCP port numarası hangisidir?',
              opts: ['21', '53', '80', '443'],
              ans: 3,
              exp: 'HTTP 80 numaralı portu, TLS ile şifrelenmiş HTTPS ise 443 numaralı portu kullanır.'
            },
            {
              q: 'Bir sunucuda sistem güvenliğini artırmak için port yönetimi açısından en doğru yaklaşım hangisidir?',
              opts: ['Tüm 65535 portu dış dünyaya açmak', 'Yalnızca gerekli servis portlarına izin verip diğerlerini güvenlik duvarıyla kapatmak', 'HTTPS (443) portunu kapatıp sadece şifresiz Telnet (23) kullanmak', 'Port numaralarını tamamen silmek'],
              ans: 1,
              exp: 'En az yetki ilkesiyle yalnızca aktif ve gerekli portları açık tutmak saldırı yüzeyini en aza indirir.'
            },
            {
              q: 'Üçlü el sıkışma (3-way handshake) ile güvenilir ve eksiksiz veri iletimi sağlayan protokol ile düşük gecikmeli bağlantısız iletim sağlayan protokol sırasıyla hangisidir?',
              opts: ['TCP ve UDP', 'UDP ve HTTP', 'DNS ve DHCP', 'IP ve MAC'],
              ans: 0,
              exp: 'TCP bağlantı kurarak paketlerin sırasını ve eksiksiz ulaşımını garanti eder; UDP ise hız gerektiren DHCP, DNS ve canlı akışlarda bağlantısız çalışır.'
            }
          ]
        },
        // 46
        {
          unit: 'AĞ TEMELLERİ',
          kazanim: 'Talimatlara göre uygulama katmanı uygulamalarını kullanır.',
          topics: [
            '7.3. Ağ Cihazları Ve Ağ Kabloları',
            '7.3.1. Ağ Cihazları',
            '7.3.2. Ağ Kabloları'
          ],
          mode: 'net',
          theory: '**Uygulama katmanı**, son kullanıcı yazılımlarının ağ hizmetlerine doğrudan eriştiği en üst katmandır. Web sayfaları için **HTTP (TCP 80)** ve şifreli **HTTPS (TCP 443)**, alan adlarını IP adresine çevirmek için **DNS (TCP/UDP 53)**, istemcilere otomatik IP/ağ geçidi/DNS dağıtmak için **DHCP (UDP 67 sunucu / 68 istemci)**, güvenli uzak terminal yönetimi için **SSH (TCP 22)** ve e-posta iletimi için **SMTP/IMAP** protokolleri bu katmanda çalışır.',
          points: [
            '**DNS (TCP/UDP 53):** `www.meb.gov.tr` gibi alan adlarını IP adreslerine çözümler; standart sorgular UDP 53, bölge transferleri TCP 53 kullanır.',
            '**DHCP (UDP 67/68):** DORA (Discover–Offer–Request–Acknowledge) süreciyle ağa bağlanan cihazlara IP, maske, ağ geçidi ve DNS bilgilerini otomatik atar.',
            '**HTTP (80) vs HTTPS (443):** HTTP veriyi açık metin olarak taşır; HTTPS ise TLS şifrelemesiyle kimlik ve veri gizliliğini korur.',
            '**Şifreli Yönetim (SSH 22 & SFTP):** Güvensiz `Telnet (23)` ve `FTP (21)` yerine her zaman şifreli `SSH (22)` ve `SFTP` tercih edilmelidir.'
          ],
          tip: 'Bir siteye IP adresiyle ulaşabiliyor ama alan adıyla (`ornek.com`) ulaşamıyorsan sorun büyük olasılıkla **DNS (Port 53)** yapılandırmasındadır.',
          sim: {
            prompt: 'Yerel ağdaki alan adı çözümleme (DNS) sunucusunu `192.168.10.53` (`/24`) adresinde **`DNS (53)`** portu ile yapılandırarak servis çıktısını doğrula.',
            ip: '192.168.10.53',
            cidr: 24,
            port: '53'
          },
          eval: [
            {
              q: 'Kullanıcının tarayıcıya yazdığı alan adını (ör. `meb.gov.tr`) ilgili sunucunun IP adresine çeviren uygulama katmanı servisi hangisidir?',
              opts: ['DNS', 'SMTP', 'DHCP', 'ARP'],
              ans: 0,
              exp: 'DNS (Domain Name System), internetin rehberi gibi çalışarak alan adlarını IP adreslerine dönüştürür.'
            },
            {
              q: 'Bir sunucuya uzaktan komut satırı ile şifreli ve güvenli şekilde bağlanmak için hangi protokol kullanılır?',
              opts: ['SSH (Port 22)', 'Telnet (Port 23)', 'HTTP (Port 80)', 'TFTP (Port 69)'],
              ans: 0,
              exp: 'SSH (Secure Shell), tüm komutları ve kimlik doğrulama bilgisini şifreleyerek güvenli uzak yönetim sunar.'
            }
          ]
        },
        // 47
        {
          unit: 'AĞ TEMELLERİ',
          kazanim: 'Ağ hizmetlerine göre ağ protokolünü yapılandırır.',
          topics: [
            '7.4. Kablolama',
            '7.4.1. Kablo Hazırlama',
            '7.4.2. Yapısal Kablolama',
            '7.5. Ip Adresleme'
          ],
          mode: 'net',
          theory: 'Güvenilir bir yerel ağ altyapısı **yapısal kablolama** (Cat5e/Cat6 UTP kablolar, patch panel, RJ-45 sonlandırma) ve doğru **protokol yapılandırması** üzerine kurulur. UTP kablolar **T568B** (Turuncu-Beyaz, Turuncu, Yeşil-Beyaz, Mavi, Mavi-Beyaz, Yeşil, Kahverengi-Beyaz, Kahverengi) veya **T568A** renk dizilimine göre sıkılır, kablo test cihazıyla doğrulanır ve istemci/sunucularda **DHCP** ya da **statik IP** servisleri yapılandırılır.',
          points: [
            '**Düz kablo (Straight-through):** Her iki uç aynı standarttadır (genellikle T568B – T568B); bilgisayar-switch bağlantısında kullanılır.',
            '**Yapısal kablolama:** Patch panel ve kablo etiketlemesi büyük ağlarda arıza bulmayı kolaylaştırır.',
            '**DHCP vs Statik:** Öğrenci bilgisayarları DHCP ile otomatik IP alır; yazıcı ve sunuculara sabit (statik) IP verilir.'
          ],
          tip: 'RJ-45 jakı sıkarken kablonun dış kılıfının da jakın sıkıştırma tırnağının altında kalmasına dikkat et; aksi hâlde teller kısa sürede kopar.',
          sim: {
            prompt: 'T568B düz kablolama sonrası okul sunucu odasındaki statik IP\'li servis sunucusu için `192.168.1.250` (`/24`) adresini ve `HTTPS (443)` servis portunu yapılandırıp doğrula.',
            ip: '192.168.1.250',
            cidr: 24,
            port: '443'
          },
          eval: [
            {
              q: 'Aynı yerel ağda bir bilgisayarı switch\'e bağlamak için iki ucu da T568B standardında hazırlanan kablo türü hangisidir?',
              opts: ['Düz bağlantı kablosu (Straight-through)', 'Güç kablosu', 'HDMI kablosu', 'Koaksiyel anten kablosu'],
              ans: 0,
              exp: 'İki ucu da aynı renk dizilimine (T568B-T568B) sahip düz kablolar PC–Switch bağlantısında standarttır.'
            },
            {
              q: 'Ofis veya okul ağında paylaşılan bir ağ yazıcısına neden DHCP yerine statik (sabit) IP adresi verilmesi tercih edilir?',
              opts: ['IP adresi değişmeyeceği için kullanıcıların yazıcıya her zaman aynı adresten kesintisiz ulaşabilmesi için', 'Daha fazla mürekkep harcaması için', 'Kablo rengini değiştirmek için', 'İnternet hızını sıfırlamak için'],
              ans: 0,
              exp: 'Statik IP, sunucu ve yazıcı gibi servis veren cihazların adresinin her yeniden başlatmada değişmesini önler.'
            }
          ]
        },
        // 48
        {
          unit: 'AĞ TEMELLERİ',
          kazanim: 'Ağ cihazlarına doğru TCP/IP adres girişini yapar.',
          topics: [
            '7.4. Kablolama',
            '7.4.1. Kablo Hazırlama',
            '7.4.2. Yapısal Kablolama',
            '7.5. Ip Adresleme'
          ],
          mode: 'net',
          theory: 'Bir ağ cihazının yerel ağa ve internete sorunsuz erişmesi için dört temel **TCP/IPv4** parametresi doğru girilmelidir: **IPv4 adresi** (ör. `192.168.1.25`), **Alt Ağ Maskesi** (`255.255.255.0`), **Varsayılan Ağ Geçidi (Default Gateway)** (`192.168.1.1`) ve **DNS Sunucusu**. Aynı yerel ağda iki cihaza aynı IP verilirse **IP çakışması** oluşur; bağlantı `ipconfig`/`ip a` ve `ping` komutlarıyla doğrulanır.',
          points: [
            '**IPv4 yapısı:** Nokta ile ayrılmış 4 oktetten (toplam 32 bit) oluşur; her oktet `0–255` arasındadır.',
            '**Varsayılan Ağ Geçidi:** Bilgisayarın kendi yerel ağı dışındaki adreslere (internete) çıkarken paketleri gönderdiği router adresidir.',
            '**Doğrulama:** `ping 192.168.1.1` ağ geçidine erişimi, `ping 127.0.0.1` ise yerel ağ kartının (loopback) sağlamlığını test eder.'
          ],
          tip: 'Özel (yerel) ağlar için ayrılmış IPv4 aralıklarını ezberle: `10.0.0.0/8`, `172.16.0.0/12` ve `192.168.0.0/16`.',
          sim: {
            prompt: 'Kurumsal A Sınıfı özel ağda bir istemciye **`10.10.20.15`** IPv4 adresi ve **`/24`** alt ağ maskesi tanımla; ikilik (binary) karşılığı ile kullanılabilir cihaz sayısını (`254`) inceleyip doğrula.',
            ip: '10.10.20.15',
            cidr: 24,
            port: '443'
          },
          eval: [
            {
              q: 'Aşağıdaki IPv4 adreslerinden hangisi oktet sınırları açısından GEÇERSİZDİR?',
              opts: ['192.168.1.10', '10.0.0.254', '172.16.300.5', '192.168.0.1'],
              ans: 2,
              exp: 'IPv4\'te her oktet 8 bit olduğu için en fazla `255` değerini alabilir; `300` geçersizdir.'
            },
            {
              q: 'Bir bilgisayar yerel ağdaki diğer bilgisayarlara `ping` atabiliyor ama internete çıkamıyorsa ilk kontrol edilmesi gereken TCP/IP ayarı hangisidir?',
              opts: ['Varsayılan Ağ Geçidi (Default Gateway) ve DNS adresi', 'Monitör parlaklığı', 'Klavye düzeni', 'Yazıcı kuyruğu'],
              ans: 0,
              exp: 'Ağ geçidi farklı ağlara çıkış kapısıdır; yanlış veya boş bırakıldığında dış ağlara/internete çıkılamaz.'
            },
            {
              q: 'Aşağıdaki IPv4 bloklarından hangisi RFC 1918 standardına göre yalnızca yerel özel ağlarda (LAN) kullanılmak üzere ayrılmış adreslerden biridir?',
              opts: ['10.0.0.0/8, 172.16.0.0/12 ve 192.168.0.0/16', '8.8.8.0/24', '1.1.1.0/24', '200.200.200.0/24'],
              ans: 0,
              exp: '`10.x.x.x`, `172.16–31.x.x` ve `192.168.x.x` blokları yerel özel ağlar için ayrılmıştır ve doğrudan internette yönlendirilmez (NAT ile çıkar).'
            }
          ]
        },
        // 49
        {
          unit: 'AĞ TEMELLERİ',
          kazanim: 'Ağı isteğe uygun alt ağlara ayırır.',
          topics: [
            '7.5.1. Ipv4 (İnternet Protokol Versiyon 4)',
            '7.5.2. Ethernet Kartı'
          ],
          mode: 'net',
          theory: '**Alt ağlara bölme (Subnetting)**, büyük bir IPv4 ağını yönetilebilir, güvenli ve yayın (broadcast) trafiği düşük daha küçük alt ağ bloklarına ayırmaktır. **CIDR öneki** (`/24`, `/25`, `/26`, `/27`, `/28`, `/30`), 32 bitlik IPv4 adresinin kaç bitinin ağ kimliğine ait olduğunu gösterir; her alt ağda kullanılabilir cihaz (host) sayısı **`2^(32 - CIDR) - 2`** formülüyle bulunur. Çıkarılan 2 adresin ilki **Ağ Kimliği (Network ID)** (ör. `192.168.10.0`), sonuncusu ise o alt ağdaki tüm cihazlara seslenen **Yayın Adresi (Broadcast ID)** (ör. `/26` için `192.168.10.63`) olduğu için uç cihazlara atanamaz.',
          points: [
            '**CIDR Tablosu (Önek → Maske → Kullanılabilir Cihaz):** `/24` (`255.255.255.0` → **254**), `/25` (`.128` → **126**), `/26` (`.192` → **62**), `/27` (`.224` → **30**), `/28` (`.240` → **14**), `/30` (`.252` → **2**).',
            '**Network ID vs Broadcast ID:** `192.168.10.0/26` alt ağında `.0` Ağ Kimliği, `.1–.62` kullanılabilir host adresleri, `.63` ise Yayın (Broadcast) adresidir.',
            '**`/30` Noktadan Noktaya Linkler:** Yalnızca 2 kullanılabilir IP bıraktığı için iki router arası bağlantılarda IP israfını sıfırlar.',
            '**Performans ve Güvenlik:** Alt ağlama yayın (broadcast) alanını küçültür ve öğrenci/yönetim/sunucu VLAN\'larını yalıtır.'
          ],
          tip: 'Aşağıdaki interaktif IPv4/CIDR laboratuvarında `192.168.10.0` adresi için sürgüyü `/24` (254) → `/26` (62) → `/30` (2) arasında kaydırarak kullanılabilir cihaz sayısını birebir doğrula!',
          sim: {
            prompt: '`192.168.10.0` ağını alt ağlara böl: CIDR sürgüsünü sırasıyla **`/24` (254 cihaz)**, **`/26` (62 cihaz)** ve **`/30` (2 cihaz)** konumlarına getirip host sayılarının `2^(32-CIDR)-2` kuralına göre değişimini gözlemle, ardından `/26` konumunda doğrula.',
            ip: '192.168.10.0',
            cidr: 26,
            port: '443'
          },
          eval: [
            {
              q: '`/24` (`255.255.255.0`) alt ağ maskesine sahip bir IPv4 ağında en fazla kaç adet kullanılabilir cihaz (host) adresi vardır?',
              opts: ['126', '254', '256', '62'],
              ans: 1,
              exp: '`2^(32 - 24) - 2 = 2^8 - 2 = 254` cihaz adresi kullanılabilir (ağ ve yayın adresleri hariç).'
            },
            {
              q: 'Büyük bir kurumsal ağı departmanlara göre alt ağlara (subnet) bölmenin temel faydası nedir?',
              opts: ['Kablo uzunluğunu artırmak', 'Yayın trafiğini azaltmak, güvenliği ve adres yönetimini iyileştirmek', 'IP adreslerini tamamen kaldırmak', 'İşlemci hızını artırmak'],
              ans: 1,
              exp: 'Alt ağlama yayın alanlarını küçültür, ağ performansını artırır ve bölümler arası erişim denetimini kolaylaştırır.'
            },
            {
              q: '`192.168.10.0/26` alt ağında kullanılabilir cihaz sayısı, Ağ Kimliği (Network ID) ve Yayın Adresi (Broadcast ID) hangi seçenekte doğru verilmiştir?',
              opts: [
                '62 cihaz • Network ID: 192.168.10.0 • Broadcast ID: 192.168.10.63',
                '126 cihaz • Network ID: 192.168.10.1 • Broadcast ID: 192.168.10.128',
                '30 cihaz • Network ID: 192.168.10.0 • Broadcast ID: 192.168.10.31',
                '2 cihaz • Network ID: 192.168.10.0 • Broadcast ID: 192.168.10.3'
              ],
              ans: 0,
              exp: '`/26` için 6 host biti kalır (`2^6 = 64` toplam adres): `.0` Network ID, `.1–.62` (62 adet) kullanılabilir host, `.63` Broadcast ID olur.'
            }
          ]
        },
        // 50
        {
          unit: 'AĞ TEMELLERİ',
          kazanim: 'Ethernet kartı bağlantısını yapar.',
          topics: [
            '7.5.1. Ipv4 (İnternet Protokol Versiyon 4)',
            '7.5.2. Ethernet Kartı'
          ],
          mode: 'net',
          theory: '**Ethernet Kartı (NIC — Network Interface Card)**, bilgisayarın kablolu ağa bağlanmasını sağlayan ve üzerinde üretici tarafından atanmış 48 bitlik benzersiz bir **MAC (Fiziksel) adresi** taşıyan donanımdır. Anakart üzerinde tümleşik veya **PCIe/USB** genişleme birimi olarak bulunur; RJ-45 kablosu takıldığında üzerindeki **Bağlantı (Link) LED\'i** sabit yanar, veri alışverişi sırasında **Aktivite LED\'i** yanıp söner.',
          points: [
            '**MAC adresi:** 6 çift onaltılık sayıdan (`AA:BB:CC:11:22:33`) oluşan benzersiz donanım kimliğidir.',
            '**Hız standartları:** Fast Ethernet (`100 Mbps`), Gigabit Ethernet (`1000 Mbps / 1 Gbps`) ve `2.5/10 Gbps`.',
            '**Durum LED\'leri:** Link ışığı yanmıyorsa kablo, RJ-45 ucu, switch portu veya ağ kartı sürücüsü kontrol edilmelidir.'
          ],
          tip: 'Kablolu bağlantıda internet yoksa ilk önce RJ-45 portundaki ışıkların yanıp yanmadığına bak; ışık yoksa sorun yazılımdan önce fiziksel kablo veya porttadır.',
          sim: {
            prompt: 'Gigabit Ethernet kartı (NIC) RJ-45 bağlantısı ve Link LED\'i doğrulandıktan sonra yerel ağdaki istemciye `192.168.1.99` (`/24`) adresini ve `HTTPS (443)` portunu tanımlayıp doğrula.',
            ip: '192.168.1.99',
            cidr: 24,
            port: '443'
          },
          eval: [
            {
              q: 'Her Ethernet ağ kartına üretim aşamasında tanımlanan 48 bitlik benzersiz fiziksel adrese ne ad verilir?',
              opts: ['MAC adresi', 'URL adresi', 'Port numarası', 'DNS adı'],
              ans: 0,
              exp: 'MAC (Media Access Control) adresi ağ kartının donanımsal ve benzersiz kimliğidir.'
            },
            {
              q: 'Ethernet kablosunu bilgisayara taktığında RJ-45 portundaki bağlantı (Link) ışığı hiç yanmıyorsa ilk hangisi kontrol edilmelidir?',
              opts: ['Tarayıcı yer imleri', 'Kablo uçları, switch bağlantısı ve ağ kartının etkin/sürücülü durumu', 'Masaüstü simge boyutu', 'Ekran parlaklığı'],
              ans: 1,
              exp: 'Link LED\'inin yanmaması fiziksel katmanda (kablo, port veya devre dışı NIC) bağlantı kurulamadığını gösterir.'
            }
          ]
        }
      ]
    },
    // ==================== 3. BİLGİSAYARLI TASARIM UYGULAMALARI (13 KAZANIM) ====================
    {
      id: 'bilgisayarli-tasarim',
      title: 'Bilgisayarlı Tasarım Uygulamaları',
      grade: '9. Sınıf',
      hours: '2 Saat/Hafta',
      icon: '📐',
      color: '#d97706',
      defaultMode: 'cad',
      desc: 'Temel teknik resim, norm yazı, izdüşüm ve ölçülendirmeden başlayarak 3B katı modelleme, parametrik CAD tasarım, montaj simülasyonu ve 3B yazıcı (dilimleme) üretimi.',
      items: [
        // 1
        {
          unit: 'TEMEL TEKNİK RESİM',
          kazanim: 'Teknik resim kurallarına uygun olarak çizgi çalışması yapar.',
          topics: [
            '1.1. Çizgi, Norm Yazı ve Geometrik Çizimler',
            '1.1. Çizgi Türleri ve Kullanıldığı Yerler'
          ],
          mode: 'cad',
          theory: '**Teknik resim**, mühendislik ve endüstriyel tasarım dünyasının ortak dilidir; parçaların görünen kenarları, gizli detayları ve simetri eksenleri **TS 88-20 (ISO 128-20)** temel çizgi standardı ile bilgisayar destekli çizimler için **TS 88-21 (CAD çizgi standardı)** kurallarına göre çizilir. Çizgi kalınlık grupları **`0.35 / 0.5 / 0.7 / 1.0 mm`** serisine göre seçilir ve kalın/ince çizgi oranı daima **2:1** tutulur (örneğin `0.5 mm` kalın sürekli kenar çizgisine karşı `0.25 mm` ince ölçü, tarama, kesik ve eksen çizgisi). Doğru çizgi hiyerarşisi çizimin üretim atölyesinde hatasız okunmasını sağlar.',
          points: [
            '**TS 88-20 (ISO 128-20) & TS 88-21 (CAD):** Teknik çizimlerde çizgi tiplerini ve CAD katman kalınlıklarını uluslararası normlara bağlar.',
            '**Kalınlık Grupları & 2:1 Oranı:** Standart ana kalınlıklar `0.35 / 0.5 / 0.7 / 1.0 mm` olup ince çizgiler kalın çizginin tam yarısı (`2:1` oranı) seçilir.',
            '**Sürekli Kalın & Kesik İnce Çizgi:** Sürekli kalın çizgi görünen dış kenarları, kesik ince çizgi ise bakış yönünden gizli kalan delik ve iç kenarları gösterir.',
            '**Eksen Çizgisi (Noktalı Kesik İnce):** Daire, silindir ve simetrik parçaların merkez doğrularını ve simetri eksenini belirler.'
          ],
          tip: 'Teknik çizimde kalın/ince 2:1 oranını (ör. `0.5 mm` ana kenar – `0.25 mm` ölçü/eksen çizgisi) koru; aksi hâlde ölçü çizgileri parça konturuyla karışır.',
          sim: {
            prompt: 'TS 88-20 kurallarına göre çizilecek referans prizmayı `100×60×40 mm` ölçülerine ayarla; izometrik kenar konturlarının (görünen sürekli kalın vs arka gizli kesik kenarlar) 3B oranını inceleyip doğrula.',
            w: 100,
            h: 60,
            d: 40,
            infill: 20
          },
          eval: [
            {
              q: 'Teknik resimde bir parçanın bakış yönünden doğrudan görünmeyen iç kenarlarını göstermek için hangi çizgi türü kullanılır?',
              opts: ['Sürekli kalın çizgi', 'Kesik (tireli) çizgi', 'Serbest el dalgalı çizgi', 'Kalın noktalı çizgi'],
              ans: 1,
              exp: 'Görünmeyen (gizli) kenar ve delikler standart olarak kesik ince çizgiyle gösterilir.'
            },
            {
              q: 'Bir dairenin veya silindirin merkezini ve simetri doğrusunu göstermek için kullanılan çizgi türü hangisidir?',
              opts: ['Noktalı kesik ince çizgi (Eksen çizgisi)', 'Sürekli kalın çizgi', 'Zikzak çizgi', 'Tarama çizgisi'],
              ans: 0,
              exp: 'Eksen çizgisi (bir uzun çizgi bir nokta/kısa çizgi) daire ve simetrik nesnelerin merkezini belirler.'
            },
            {
              q: 'TS 88-20 (ISO 128-20) standardına göre `0.5 mm` çizgi grubuyla yapılan bir teknik resimde sürekli ince ölçü/eksen çizgisinin kalınlığı (`2:1` oranına göre) kaç mm olmalıdır?',
              opts: ['0.25 mm', '0.50 mm', '1.00 mm', '0.05 mm'],
              ans: 0,
              exp: 'TS 88-20 ve TS 88-21 standartlarında kalın çizgi ile ince çizgi oranı 2:1\'dir; `0.5 mm` kalın çizgiye karşı ince çizgi `0.25 mm` seçilir.'
            }
          ]
        },
        // 2
        {
          unit: 'TEMEL TEKNİK RESİM',
          kazanim: 'Teknik resim kurallarına uygun olarak norm yazı yazar.',
          topics: [
            '1.1.1. Düz ve Eğik Norm Yazı'
          ],
          mode: 'cad',
          theory: '**Norm yazı (TS EN ISO 3098)**, teknik resim üzerindeki antet (başlık bloğu), ölçü rakamları, yüzey işleme sembolleri ve açıklamaların farklı ülkelerdeki tüm mühendis ve teknisyenler tarafından hatasız okunabilmesi için belirlenmiş standart yazı kurallarıdır. Norm yazılar **dik (90°)** veya **sağa eğik (75°)** olarak yazılır; anma harf yüksekliği (`h`: `2.5, 3.5, 5, 7, 10, 14, 20 mm`), satır aralığı (`1.4h`) ve yazı çizgi kalınlığı (`h/10` B tipi veya `h/14` A tipi) sabit oranlara bağlıdır.',
          points: [
            '**Düz ve Eğik Norm:** Düz yazı yatayla `90°`, eğik norm yazı sağa doğru `75°` açı yapar; aynı çizimde tek stil korunur.',
            '**Standart Yükseklik Serisi (`h`):** `2.5, 3.5, 5, 7, 10 mm` serisi `√2` oranıyla büyür ve ölçekleme sırasında netliği korur.',
            '**Okunaklılık İlkesi:** Süslü el yazısı yerine sade, eşit aralıklı ve kılavuz çizgileri arasında düzgün biçimli harf/rakamlar kullanılır.',
            '**Antet (Başlık Bloğu):** Parça adı, ölçek, tarih, malzeme, çizen/onaylayan bilgileri norm yazıyla sağ alt antete işlenir.'
          ],
          tip: 'Ölçü rakamlarını yazarken çizgiye yapıştırmadan ~1 mm yukarıda ve kılavuz çizgileri arasında eşit yükseklikte yazmak okunaklılığı artırır.',
          sim: {
            prompt: 'Üzerine `5 mm` norm yazı yüksekliğinde kabartma antet plakası işlenecek `120×40×20 mm` boyutlu tabela bloğunu ayarla ve hacim/baskı süresini doğrulayarak kaydet.',
            w: 120,
            h: 40,
            d: 20,
            infill: 20
          },
          eval: [
            {
              q: 'Teknik resim kurallarına göre sağa eğik norm yazı yatay doğrultuyla kaç derecelik açı yapar?',
              opts: ['45°', '60°', '75°', '30°'],
              ans: 2,
              exp: 'ISO/TS standartlarına göre eğik norm yazı yatayla sağa doğru 75° açıyla yazılır.'
            },
            {
              q: 'Teknik resimlerde norm yazı kullanılmasının temel amacı aşağıdakilerden hangisidir?',
              opts: ['Çizimi süslemek', 'Ölçü ve teknik bilgilerin herkesçe tek anlamlı ve hatasız okunmasını sağlamak', 'Kâğıt alanını doldurmak', 'Yazı hızını rastgele değiştirmek'],
              ans: 1,
              exp: 'Standart norm yazı üretim ve montaj aşamasında ölçülerin yanlış okunmasını önler.'
            }
          ]
        },
        // 3
        {
          unit: 'TEMEL TEKNİK RESİM',
          kazanim: 'Teknik resim kurallarına uygun olarak temel geometrik çizimler yapar.',
          topics: [
            '1.1.2. Temel Geometrik Çizimler'
          ],
          mode: 'cad',
          theory: '**Temel geometrik çizimler**, makine parçaları, elektronik kutuları ve endüstriyel ürün tasarımlarının matematiksel yapı taşını oluşturan **doğruyu eşit parçalara bölme**, **dikme inme/çıkma**, **açıortay bulma**, **düzgün çokgen (üçgen, kare, beşgen, altıgen) çizme** ve **teğet yaylarla köşe birleştirme (radyüs geçişi)** işlemleridir. Pergel, 30°/60° ve 45° gönyeler ile T cetveli (veya CAD ortamında geometrik kısıtlamalar) kullanılarak yapılan bu çizimler tasarıma tam simetri, ölçülülük ve üretilebilirlik kazandırır.',
          points: [
            '**Düzgün Altıgen Kuralı:** Pergel açıklığı çember yarıçapına (`R`) eşit tutulduğunda çember çevresi tam 6 eşit yaya bölünür (cıvata başı ve somun temeli).',
            '**Orta Dikme ve Açıortay:** Doğru uzunluğunun yarısından büyük açılan pergel yaylarının kesişimi tam orta noktayı ve 90° dikmeyi verir.',
            '**Teğet Yay Bağlantıları:** İki doğruyu veya iki çemberi kademesiz bir yayla birleştirirken teğet değme noktaları önceden işaretlenir.',
            '**Yardımcı Çizgi Disiplini:** Kurulum yayları ve merkez bulma çizgileri sürekli ince çizilir, yalnızca ana geometrik kontur kalınlaştırılır.'
          ],
          tip: 'Bir dairenin yarıçapını değiştirmeden pergel ile çember çevresini işaretlediğinde tam **6 eşit nokta** (düzgün altıgen) elde edersin!',
          sim: {
            prompt: 'Kare tabanlı (`70×70 mm`) ve `35 mm` derinlikli simetrik geometrik test bloğunu oluştur; X ve Y eşitliğini koruyarak hacim değerinin (`171.5 cm³`) doğruluğunu kontrol et.',
            w: 70,
            h: 70,
            d: 35,
            infill: 20
          },
          eval: [
            {
              q: 'Pergel açıklığını çemberin yarıçapına (R) eşitleyip çember çevresi üzerinde ardışık yaylar kesildiğinde hangi düzgün çokgen elde edilir?',
              opts: ['Düzgün beşgen', 'Düzgün altıgen', 'Düzgün sekizgen', 'Düzgün yedigen'],
              ans: 1,
              exp: 'Yarıçap çember çevresinde 60°\'lik 6 eşit kiriş oluşturur, bu da düzgün altıgendir.'
            },
            {
              q: 'Bir doğrunun tam orta noktasını ve orta dikmesini pergel-cetvel ile bulmak için pergel açıklığı ne kadar olmalıdır?',
              opts: ['Doğru uzunluğunun yarısından büyük', 'Doğru uzunluğunun çeyreğinden küçük', 'Sıfır', 'Sadece 1 cm'],
              ans: 0,
              exp: 'İki uçtan çizilen yayların kesişebilmesi için pergel açıklığı doğrunun yarısından büyük seçilmelidir.'
            }
          ]
        },
        // 4
        {
          unit: 'TEMEL TEKNİK RESİM',
          kazanim: 'Teknik resim kurallarına uygun olarak izdüşümlerin görünüşlerini çizerek ölçülendirir.',
          topics: [
            '1.2. İzdüşüm Görünüşlerini Çizme ve Ölçeklendirme',
            '1.2.1. İzdüşüm Tanımı ve Sınıflandırılması',
            '1.2.2. İzdüşüm Düzlemleri',
            '1.2.3. Görünüş Çıkarma',
            '1.2.4. Ölçeklendirme ve Ölçekler'
          ],
          mode: 'cad',
          theory: '**Dik izdüşüm (ortografik görünüş)**, üç boyutlu bir cismin **Alın (Ön)**, **Yatay (Üst)** ve **Profil (Sol Yan)** izdüşüm düzlemlerine birbirine paralel dik ışınlarla yansıtılarak 2B kâğıt üzerinde gerçek biçim ve ölçülerinin aktarılmasıdır. Türkiye ve Avrupa\'da (ISO) **1. bölge izdüşümü** uygulanır. **Ölçeklendirme** ise çizim boyutunun gerçek boyuta oranını verir: `1:1` gerçek ölçek, `1:2` veya `1:5` küçültme ölçeği, `2:1` veya `5:1` büyütme ölçeğidir; ancak ölçek ne olursa olsun ölçü çizgisine daima parçanın **gerçek milimetre değeri** yazılır.',
          points: [
            '**Üç Temel Görünüş (1. Bölge / ISO-E):** Ön görünüş en karakteristik yüzü verir; üst görünüş altına, sol yan görünüş sağına tam hizalı yerleştirilir.',
            '**Görünüş Hizalama Kuralı:** Ön ve üst görünüş aynı genişliği (X), ön ve yan görünüş aynı yüksekliği (Y), üst ve yan görünüş aynı derinliği (Z) paylaşır.',
            '**Ölçek Hesabı:** `1:2` küçültme ölçeğinde `120 mm` kenar kâğıda `60 mm` çizilir fakat ölçü rakamı her zaman gerçek boyut olan `120` yazılır.',
            '**Ölçülendirme Kuralları:** Ölçüler tekrar edilmez, standart birim milimetre (`mm`) olduğu için rakamın yanına birim eklenmez.'
          ],
          tip: 'Görünüş çıkarırken ön görünüşün genişliği üst görünüşle, yüksekliği ise yan görünüşle birebir hizalı olmak zorundadır.',
          sim: {
            prompt: 'Gerçek ölçüleri `180×110×90 mm` olan bir gövdenin **`1:2` küçültme ölçeğindeki** maket modelini oluştur: X=`90 mm`, Y=`55 mm`, Z=`45 mm` olarak ayarla ve ölçekli hacmi doğrula.',
            w: 90,
            h: 55,
            d: 45,
            infill: 20
          },
          eval: [
            {
              q: 'Gerçek uzunluğu 120 mm olan bir parça `1:2` ölçeğiyle çizildiğinde kâğıtta 60 mm çizilir; ancak ölçü çizgisinin üzerine hangi sayı yazılır?',
              opts: ['60', '120', '240', '30'],
              ans: 1,
              exp: 'Ölçek ne olursa olsun teknik resimde ölçü rakamı her zaman parçanın gerçek boyutunu gösterir.'
            },
            {
              q: 'Küçük bir saat dişlisini detayları görebilmek için gerçek boyutunun 5 katı büyüklüğünde çizmek istediğimizde hangi ölçek kullanılır?',
              opts: ['1:5', '5:1', '1:1', '1:50'],
              ans: 1,
              exp: 'Büyütme ölçeklerinde ilk sayı büyüktür (`5:1` = çizimde 5 birim, gerçekte 1 birim).'
            },
            {
              q: 'TS/ISO (1. bölge) dik izdüşüm kurallarına göre bir parçanın Üst Görünüşü ve Sol Yan Görünüşü, Ön Görünüşe göre kâğıt üzerinde nereye yerleştirilir?',
              opts: [
                'Üst görünüş ön görünüşün altına, sol yan görünüş ön görünüşün sağına',
                'Üst görünüş ön görünüşün üstüne, sol yan görünüş soluna',
                'Tüm görünüşler üst üste aynı dikdörtgene',
                'Rastgele boş köşelere'
              ],
              ans: 0,
              exp: '1. bölge (Avrupa/TS) izdüşümünde üstten bakılan görünüş ön görünüşün altına, soldan bakılan görünüş ise sağına hizalı olarak çizilir.'
            }
          ]
        },
        // 5
        {
          unit: 'BİLGİSAYARLI ÇİZİM',
          kazanim: 'Çizim programında hesap oluşturup program ara yüzünü kullanır.',
          topics: [
            '2.1. Çizim Programı Arayüzü',
            '2.1.1. Hesap Oluşturma',
            '2.1.2. Çizim Programı Ortamı',
            '2.1.3. Yeni Tasarım Oluşturma',
            '2.1.4. Çalışma Düzlemi Kontrolleri'
          ],
          mode: 'cad',
          theory: 'Web tabanlı veya masaüstü 3B çizim ortamlarında (ör. **Tinkercad**) kişisel ya da sınıf/eğitim hesabı oluşturulduktan sonra tüm tasarımlar bulut alanında otomatik sürüm kaydıyla saklanır. Çalışma arayüzünde ızgaralı **Çalışma Düzlemi (Workplane)**, kamera bakış açılarını yöneten **Görünüm Küpü (ViewCube)**, **yakınlaştırma/kaydırma/döndürme (Zoom/Pan/Orbit)** kontrolleri, **Perspektif/Ortografik geçişi** ve milimetrik hizalama sağlayan **Izgara Yakalama (Snap Grid)** ayarları temel araçlardır.',
          points: [
            '**ViewCube (Görünüm Küpü):** Modele üstten, önden, yandan veya izometrik açıdan tek tıkla geçiş yapılmasını sağlar.',
            '**Izgara (Snap Grid):** Hareket hassasiyetini `1 mm`, `0.5 mm` veya `0.1 mm` seçerek milimetrik konumlandırma sunar.',
            '**Çalışma Düzlemi (`W`):** Herhangi bir nesnenin üst veya eğik yüzeyini geçici yeni çizim zemini olarak atar.',
            '**Bulut Çalışma Alanı:** Tasarımlara anlamlı proje adları vermek (`okul_anahtarlik_v1`) sınıf içi teslim ve paylaşımı kolaylaştırır.'
          ],
          tip: '3B ortamda sağ fare tuşunu basılı tutup sürükleyerek sahneyi döndürmek (Orbit) ve tekerlekle yakınlaştırmak modelleme hızını katlar.',
          sim: {
            prompt: 'Çalışma düzlemi üzerinde başlangıç test nesnesini `80×50×50 mm` boyutlarında konumlandırıp X-Y-Z eksen değişimlerini sürgülerle test ederek doğrula.',
            w: 80,
            h: 50,
            d: 50,
            infill: 20
          },
          eval: [
            {
              q: '3B çizim programında modele üst, ön, sağ ve izometrik açılardan hızlıca geçiş yapmayı sağlayan arayüz elemanı hangisidir?',
              opts: ['ViewCube (Görünüm Küpü)', 'Renk Paleti', 'Geri Dönüşüm Kutusu', 'Yazıcı Kuyruğu'],
              ans: 0,
              exp: 'Görünüm Küpü (ViewCube) 3B sahnedeki kamera bakış açılarını anında değiştirir.'
            },
            {
              q: 'Çalışma düzlemindeki "Izgara Yakalama (Snap Grid)" değerini `1 mm` yerine `0.1 mm` yapmanın etkisi nedir?',
              opts: ['Nesneleri çok daha hassas ve küçük adımlarla konumlandırmayı sağlar', 'Tüm nesneleri siler', 'Modeli 2B\'ye çevirir', 'Rengi değiştirir'],
              ans: 0,
              exp: 'Daha küçük ızgara adımı milimetrenin onda biri hassasiyetinde hizalama yapmayı mümkün kılar.'
            }
          ]
        },
        // 6
        {
          unit: 'BİLGİSAYARLI ÇİZİM',
          kazanim: 'Katı modelleme kurallarına uygun üç boyutlu modelleme yapar.',
          topics: [
            '2.2. Üç Boyutlu Modelleme',
            '2.2.1. Temel Şekiller',
            '2.2.2. Gruplama ve Grup Çözme',
            '2.2.3. Eksiltme Özelliği',
            '2.2.4. Hizalama Özelliği',
            '2.2.5. Örnek Uygulamalar',
            '2.2.6. İki Boyutlu Görseli Üç Boyutlu Görsele Dönüştürme',
            '2.2.7. Hareket Edebilen Bir Nesne Oluşturma',
            '2.2.8. Tasarımların İçe veya Dışa Aktarımı',
            '2.2.9. Oluşturulan Ürünleri Üç Boyutlu Yazıcıda Yazdırma'
          ],
          mode: 'cad',
          theory: '**Katı modelleme (CSG — Yapısal Katı Geometri)** yaklaşımında kutu, silindir, küre ve koni gibi temel şekiller **katı (solid)** ve **delik (hole)** olarak birleştirilip (**Gruplama**) karmaşık 3B ürünler üretilir. **Hizalama (Align)** aracı eksen simetrisini kesinleştirir, **SVG içe aktarma** 2B logoları 3B\'ye yükseltir. 3B baskıya hazır bir model mutlaka boşluksuz ve kapalı ağ yapısında (**manifold / su geçirmez geometri**) olmalı ve dilimleyiciye **`.STL`**, **`.OBJ`** veya **`.3MF`** olarak aktarılmalıdır; üretimde en yaygın teknolojiler erimiş filamentle basan **FDM (PLA/PETG/ABS)** ve UV lazerle sıvı reçine sertleştiren **SLA** yazıcılardır.',
          points: [
            '**Eksiltme (Hole + Group) & Hizalama:** Delik modundaki şekil katı blokla gruplandığında Boolean çıkarma yapar; `Align` X/Y/Z eksenlerinde tam merkezleme sağlar.',
            '**Kapalı Mesh (Manifold) Kuralı:** 3B yazıcıya gönderilecek modelde açık yüzey veya sıfır kalınlıklı duvar bulunmamalı, su geçirmez (manifold) katı olmalıdır.',
            '**FDM vs SLA 3B Baskı:** **FDM** PLA/PETG/ABS filamentleri katman katman eriterek ekonomik ve dayanıklı parça üretir; **SLA** UV ışıkla sıvı reçineyi sertleştirerek çok yüksek yüzey detayı sunar.',
            '**Dışa Aktarım (`.STL / .OBJ / .3MF`):** Tasarım dilimleyiciye aktarıldıktan sonra yazıcının yürüteceği **`.gcode`** dosyasına dönüştürülür.'
          ],
          tip: 'Menteşe gibi **hareket edebilen** tek parça baskılarda (print-in-place) parçalar arasında en az `0.3–0.5 mm` tolerans boşluğu bırakmazsan baskı birbirine kaynar!',
          sim: {
            prompt: 'FDM yazıcıda basılacak Arduino proje kutusunun dış gövdesini `110×45×60 mm` ve `%30` doluluk oranıyla ayarlayıp hacim (`297.0 cm³`) ile baskı süresini doğrulayarak kaydet.',
            w: 110,
            h: 45,
            d: 60,
            infill: 30
          },
          eval: [
            {
              q: 'Tinkercad gibi katı modelleme araçlarında bir küpün ortasına silindirik delik açmak için hangi iki işlem birlikte kullanılır?',
              opts: ['Silindiri "Delik (Hole)" yapıp küple "Gruplama (Group)"', 'Sadece rengini beyaza boyama', 'Küpü gizleme', 'Izgarayı kapatma'],
              ans: 0,
              exp: 'Delik (Hole) biçimindeki nesne katı nesneyle gruplandığında kesişen hacmi çıkararak (Boolean fark) boşluk açar.'
            },
            {
              q: 'Tasarlanan 3B katı modeli 3B yazıcı dilimleme programına aktarmak için en yaygın kullanılan dışa aktarım formatı hangisidir?',
              opts: ['.STL', '.MP3', '.DOCX', '.TXT'],
              ans: 0,
              exp: '`.STL` (veya `.3MF` / `.OBJ`) 3B baskı yazılımlarının standart geometri dosya biçimidir.'
            },
            {
              q: '3B baskı teknolojilerinde PLA/PETG/ABS plastik filamentleri ısıtıp nozülden katman katman döken teknoloji ile UV ışıkla sıvı reçineyi sertleştirerek yüksek yüzey detayı sunan teknoloji sırasıyla hangisidir?',
              opts: ['FDM ve SLA', 'HTML ve CSS', 'BIOS ve UEFI', 'RGB ve CMYK'],
              ans: 0,
              exp: 'FDM (Fused Deposition Modeling) termoplastik filament kullanır; SLA (Stereolithography) ise UV ışıkla fotopolimer reçineyi kürleyerek çok pürüzsüz detaylı modeller üretir.'
            }
          ]
        },
        // 7
        {
          unit: 'DİJİTAL ÜRETİM',
          kazanim: 'Dijital üretim program ara yüzünü kullanır.',
          topics: [
            '3.1 Dijital Üretim Programları',
            '3.1.1. Eğitim Hesabı Açma ve Bireysel Kurulum Adımları',
            '3.1.2. Dijital Üretim Programı Arayüzü',
            '3.2. Basit Parametrik Model',
            '3.2.1. Box (Kutu)',
            '3.2.2. Cylinder (Silindir)'
          ],
          mode: 'cad',
          theory: 'Profesyonel **dijital üretim ve CAD/CAM yazılımları** (ör. Fusion 360, FreeCAD, SolidWorks), öğrenci/eğitim lisansı ile kurulduktan sonra proje klasörlerini yöneten **Veri Paneli (Data Panel)**, bileşen ve taslak hiyerarşisini ağaç yapısında gösteren **Tarayıcı (Browser / Feature Tree)**, üst komut araç çubuğu ve yapılan tüm adımları kronolojik olarak geri dönülüp düzenlenebilir tutan **Zaman Çizelgesi (Timeline)** panelleriyle çalışır. Bu parametrik yapı sayesinde ilk adımlardaki tek bir ölçü değişikliği tüm modele hatasız yansır.',
          points: [
            '**Zaman Çizelgesi (Timeline):** Parametrik CAD\'in en güçlü özelliğidir; önceki bir adımdaki ölçüyü değiştirdiğinde sonraki tüm işlemler otomatik güncellenir.',
            '**Tarayıcı (Browser / Feature Tree):** Taslaklar (Sketches), gövdeler (Bodies), bileşenler (Components) ve orijin düzlemlerini düzenli yönetir.',
            '**Çalışma Alanları:** Tasarım (Design), Render, Simülasyon (FEA), Teknik Resim (Drawing) ve Üretim (CAM) arasında tek menüden geçilir.',
            '**Birim Ayarı (`mm`):** Üretime geçmeden önce `Document Settings` altından belge biriminin milimetre olduğu mutlaka kontrol edilir.'
          ],
          tip: 'Parametrik CAD\'de çalışmaya başlamadan önce belge birimlerinin **milimetre (mm)** olarak ayarlı olduğunu Browser → Document Settings bölümünden doğrula.',
          sim: {
            prompt: 'CAD çalışma ortamında milimetre (`mm`) biriminde bir ilk kutu gövdesi (`Box: 85×65×45 mm`, `%20` doluluk) yapılandırıp parametrik ölçü güncellemesini gözlemleyerek doğrula.',
            w: 85,
            h: 65,
            d: 45,
            infill: 20
          },
          eval: [
            {
              q: 'Parametrik CAD yazılımlarında tasarım boyunca yapılan tüm çizim ve katılaştırma adımlarını kronolojik gösteren ve sonradan düzenlemeye izin veren panel hangisidir?',
              opts: ['Zaman Çizelgesi (Timeline)', 'Hesap Makinesi', 'Ses Mikseri', 'Görev Çubuğu'],
              ans: 0,
              exp: 'Timeline üzerindeki herhangi bir eski adıma çift tıklayıp ölçüyü değiştirdiğinizde modelin tamamı otomatik güncellenir.'
            },
            {
              q: 'CAD yazılımlarında gövdeleri (Bodies), taslakları (Sketches) ve bileşenleri (Components) ağaç yapısında gösteren bölüm hangisidir?',
              opts: ['Tarayıcı (Browser / Feature Tree)', 'Durum Çubuğu', 'Yazı Tipi Listesi', 'Ağ Ayarları'],
              ans: 0,
              exp: 'Browser (Özellik Ağacı), modeldeki tüm unsurların görünürlüğünü ve hiyerarşisini yönetir.'
            }
          ]
        },
        // 8
        {
          unit: 'DİJİTAL ÜRETİM',
          kazanim: 'Basit parametrik model ekler.',
          topics: [
            '3.1.2. Dijital Üretim Programı Arayüzü',
            '3.2. Basit Parametrik Model',
            '3.2.1. Box (Kutu)',
            '3.2.2. Cylinder (Silindir)',
            '3.2.3. Sphere (Küre)',
            '3.2.4. Coil (Yay)',
            '3.2.5. Torus (Simit Halkası)',
            '3.2.6. Pipe (Boru)'
          ],
          mode: 'cad',
          theory: '**Basit parametrik modeller** (`Box`, `Cylinder`, `Sphere`, `Coil`, `Torus`, `Pipe`), sıfırdan 2B taslak çizmeye gerek kalmadan doğrudan **genişlik, yükseklik, derinlik, çap, et kalınlığı veya sarım sayısı** gibi sayısal parametreler girilerek oluşturulan 3B temel katı (primitif) nesnelerdir. Her parametrik nesne eklenirken mevcut geometriyle ilişkisi **Yeni Gövde (`New Body`)**, **Birleştir (`Join`)**, **Kes (`Cut`)** veya **Kesişim (`Intersect`)** Boolean seçeneklerinden biriyle belirlenir ve istenildiğinde zaman çizelgesinden güncellenir.',
          points: [
            '**Parametrik Kontrol:** Sayısal ölçüler doğrudan düzenlenebilir; tek bir tasarım şablonundan farklı boyut aileleri hızlıca üretilebilir.',
            '**Özel Primitifler:** `Box` prizma, `Cylinder` silindir/mil, `Sphere` küre, `Coil` helisel yay/vida dişi, `Torus` halka/conta, `Pipe` ise boru oluşturur.',
            '**Boolean İşlemleri:** Mevcut bir katının içine `Cut` seçeneğiyle `Cylinder` eklendiğinde tam ölçülü montaj deliği açılır.',
            '**Hacim & Malzeme İlişkisi:** X, Y, Z ölçülerindeki artış hacmi üç boyutlu çarparak malzeme ve 3B baskı süresini doğrudan etkiler.'
          ],
          tip: 'Aşağıdaki 3B parametrik laboratuvarda X, Y ve Z sürgülerini değiştirerek hacim (`cm³`) ve 3B baskı süresinin ölçülerle nasıl değiştiğini incele!',
          sim: {
            prompt: 'Bir `Box` parametrik bloğunun genişliğini `100 mm`, yüksekliğini `70 mm`, derinliğini `55 mm` ve doluluk oranını `%30` yap; ardından genişliği `140 mm`\'ye çıkarıp hacim/süre değişimini gözlemleyerek doğrula.',
            w: 100,
            h: 70,
            d: 55,
            infill: 30
          },
          eval: [
            {
              q: 'Parametrik CAD ortamında helisel yay veya vida dişi formunu doğrudan sarım sayısı ve çap değerleriyle oluşturan komut hangisidir?',
              opts: ['Box', 'Coil', 'Sphere', 'Plane'],
              ans: 1,
              exp: '`Coil` komutu çap, yükseklik, kesit ve sarım sayısına göre helisel yay geometrisi üretir.'
            },
            {
              q: 'Mevcut bir katı kutunun içine `Cylinder` komutuyla delik açmak için işlem türü (Operation) olarak hangisi seçilmelidir?',
              opts: ['Cut (Kes)', 'Join (Birleştir)', 'New Component', 'Hide'],
              ans: 0,
              exp: '`Cut` işlemi yeni oluşturulan hacmi mevcut katı gövdeden çıkararak boşluk/delik açar.'
            }
          ]
        },
        // 9
        {
          unit: 'DİJİTAL ÜRETİM',
          kazanim: 'Komut yardımıyla primitif objeler ekler.',
          topics: [
            '3.3. Taslak Çizim Komutları',
            '3.3.1. Sketch (Taslak) Oluşturma',
            '3.3.2. Nesne İlişkilendirme Modları (Kısıtlamalar)',
            '3.3.3. Line (Çizgi)',
            '3.3.4. Circle (Daire)',
            '3.3.5. Arc (Yay)',
            '3.3.6. Rectangle (Dikdörtgen)',
            '3.3.7. Slot (Kanal)',
            '3.3.8. Polygon (Çokgen)',
            '3.3.9. Ellipse (Elips)',
            '3.3.10. Conic Curve (Konik Eğri)',
            '3.3.11. Spline (Eğri)',
            '3.3.12. Text (Metin)',
            '3.3.13. Point (Nokta)',
            '3.3.14. 3D Sketch (Üç Boyutlu Taslak)',
            '3.3.15. Fillet (Yuvarlatma / Kavis)',
            '3.3.16. Trim (Budama)',
            '3.3.17. Extend (Uzatma)',
            '3.3.18. Offset (Öteleyerek Çoğaltma)',
            '3.3.19 Mirror (Aynalama)',
            '3.3.20. Circular Pattern (Dairesel Çoğaltma)',
            '3.3.21. Rectangular Pattern (Dikdörtgensel Çoğaltma)',
            '3.3.22. Move / Copy (Taşı / Kopyala)',
            '3.3.23. Scale (Ölçeklendirme)',
            '3.3.24. Sketch Dimension (Ölçülendirme)',
            '3.3.25. Split Body / Split Face (Kesişim Eğrisi)'
          ],
          mode: 'cad',
          theory: 'Parametrik CAD yazılımlarında hassas mühendislik parçaları önce 2B **Taslak (Sketch)** düzleminde `Line`, `Circle`, `Rectangle`, `Arc`, `Slot`, `Polygon`, `Ellipse` ve `Spline` komutlarıyla çizilir. Ölçü değiştiğinde geometrinin bozulmaması için **geometrik kısıtlamalar (Constraints)** (yatay, dikey, eş merkezli, teğet, paralel, eşit) ile **`Sketch Dimension`** ölçüleri tanımlanır; **`Trim`**, **`Extend`**, **`Fillet`**, **`Offset`**, **`Mirror`** ve **`Circular / Rectangular Pattern`** araçlarıyla taslak hızla düzenlenip çoğaltılır.',
          points: [
            '**Tam Tanımlı Taslak (Fully Constrained):** Tüm ölçü ve kısıtlamalar eksiksiz verildiğinde çizgiler renk değiştirir (ör. mavi → siyah) ve istemsiz kayma önlenir.',
            '**Çoğaltma Araçları:** `Mirror` eksene göre tam simetri üretir; `Circular` ve `Rectangular Pattern` delik, kanal veya dişleri eşit aralıklarla çoğaltır.',
            '**Düzenleme Araçları:** `Trim` taşan çizgiyi budar, `Extend` eksik çizgiyi uzatır, `Offset` duvar kalınlığı için eş uzaklıklı paralel kopya oluşturur.',
            '**Ölçü ve Kısıtlama Birliği:** Önce geometrik kısıtlamaları, sonra `Sketch Dimension` (`D`) ölçülerini vermek en sağlıklı taslak disiplinidir.'
          ],
          tip: 'Simetrik bir parça çizerken tüm şekli tek tek çizmek yerine yalnızca yarısını çizip eksen etrafında **`Mirror`** ile aynala; hem zaman kazanır hem tam simetri sağlarsın.',
          sim: {
            prompt: '2B taslaktan `120×55 mm` taban ve `30 mm` ekstrüzyon derinliğiyle üretilmiş flanş plakasını ayarla; `Offset` ve `Pattern` için uygun yüzey oranını inceleyip doğrula.',
            w: 120,
            h: 55,
            d: 30,
            infill: 20
          },
          eval: [
            {
              q: 'Bir 2B taslakta bir dairenin etrafına 8 adet eşit aralıklı vida deliğini en hızlı ve parametrik biçimde yerleştirmek için hangi komut kullanılır?',
              opts: ['Circular Pattern (Dairesel Çoğaltma)', 'Trim (Budama)', 'Text (Metin)', 'Point (Nokta)'],
              ans: 0,
              exp: '`Circular Pattern`, bir unsuru belirli bir merkez etrafında istenen adet ve açıda otomatik çoğaltır.'
            },
            {
              q: 'Bir taslak profilinden sabit bir et kalınlığı bırakarak içeriye veya dışarıya paralel kopya çizgi oluşturmak için hangi komut kullanılır?',
              opts: ['Offset (Öteleme)', 'Extend', 'Split Face', 'Scale'],
              ans: 0,
              exp: '`Offset` komutu seçilen kenar veya kapalı konturu belirtilen mesafe kadar paralel olarak çoğaltır.'
            },
            {
              q: 'Parametrik CAD taslağında (Sketch) çizgilerin tamamen tanımlı (Fully Constrained) hâle gelmesinin temel faydası nedir?',
              opts: [
                'Geometrinin tüm ölçü ve kısıtlamaları sabitlendiği için sonradan ölçü güncellendiğinde şeklin bozulmadan doğru güncellenmesini sağlar.',
                'Modeli 3B yazıcıda renklendirir.',
                'Dosya uzantısını otomatik `.mp4` yapar.',
                'Taslaktaki tüm ölçüleri siler.'
              ],
              ans: 0,
              exp: 'Tam tanımlı taslakta serbestlik derecesi kalmadığı için parametrik değişiklikler öngörülebilir ve hatasız şekilde uygulanır.'
            }
          ]
        },
        // 10
        {
          unit: 'DİJİTAL ÜRETİM',
          kazanim: 'Komut yardımıyla profil oluşturur.',
          topics: [
            '3.4. Komut Yardımıyla Objeler Oluşturma',
            '3.4.1. Profil Nesnelerini Döndürerek Yeni Nesne Oluşturma',
            '3.4.2. Profil Nesnelerinde Destek Elemanı (Payanda) Oluşturma',
            '3.4.3. Profil Nesnelerini Çoğaltma'
          ],
          mode: 'cad',
          theory: '2B kapalı taslak profilleri **`Extrude`** (doğrusal uzatma/katılaştırma), **`Revolve`** (bir dönme ekseni etrafında 360° veya belirli açıda döndürerek kasnak, mil, vazo, kadeh gibi dönel parçalar oluşturma), **`Sweep`** (eğri bir yol boyunca kesit süpürme) ve **`Loft`** (farklı yüksekliklerdeki farklı kesitleri yumuşak geçişle birleştirme) komutlarıyla 3B katı nesnelere dönüştürülür. İnce duvarlı parçaların eğilme dayanımını hafif kalarak artırmak için **`Rib` / `Web` (Payanda / Destek Elemanı)** eklenir.',
          points: [
            '**Revolve (Döndürme):** Yarım kesit profili ve dönme ekseni seçilerek eksenel simetrik dönel katı nesneler tek adımda üretilir.',
            '**Sweep & Loft:** `Sweep` kablo/boru gibi yol takipli katılar, `Loft` ise kare tabandan dairesel ağıza geçiş gibi çok kesitli formlar oluşturur.',
            '**Rib / Payanda (Destek Elemanı):** L-braket veya muhafaza duvarlarına az malzeme ekleyerek yüksek mekanik rijitlik kazandırır.',
            '**Kapalı Profil Şartı:** `Extrude` veya `Revolve` komutlarının çalışması için 2B profilde hiçbir açık uç kalmamalıdır.'
          ],
          tip: 'Bir taslak katılaşmıyorsa (mavi alanla dolmuyorsa) köşelerden birinde küçük bir açıklık kalmış demektir; yakınlaştırıp uçları `Coincident` kısıtlamasıyla birleştir.',
          sim: {
            prompt: '`Revolve` ile üretilecek `75×95×75 mm` dış zarflı dönel kasnak/gövde modelinin boyutlarını ve `%40` mukavemetli doluluk oranını ayarlayıp hacim/süre analizini doğrula.',
            w: 75,
            h: 95,
            d: 75,
            infill: 40
          },
          eval: [
            {
              q: 'Bir şaft, vazo veya kasnak gibi eksenel simetrik 3B parçayı yarım kesit profilini eksen etrafında döndürerek oluşturan CAD komutu hangisidir?',
              opts: ['Revolve', 'Trim', 'Chamfer', 'Align'],
              ans: 0,
              exp: '`Revolve` komutu 2B profili belirlenen eksen etrafında döndürerek dönel 3B gövde oluşturur.'
            },
            {
              q: 'İnce et kalınlığına sahip bir plastik veya metal parçayı eğilmeye karşı güçlendirmek için eklenen destek kaburgasına ne ad verilir?',
              opts: ['Payanda (Rib)', 'Pah (Chamfer)', 'Taslak (Sketch)', 'Antet'],
              ans: 0,
              exp: 'Payanda (Rib), malzemeyi aşırı artırmadan duvarlar arasına yüksek rijitlik kazandıran destek unsurudur.'
            }
          ]
        },
        // 11
        {
          unit: 'DİJİTAL ÜRETİM',
          kazanim: 'Komut yardımıyla nesneleri düzenler.',
          topics: [
            '3.5. Komut Yardımıyla Nesneleri Düzenleme',
            '3.5.1. Nesneden Başka Bir Nesne Çıkarma',
            '3.5.2. Chamfer (Nesnelerde Pah Kırdırmak)',
            '3.5.3. Düzenleme Komutlarıyla Nesneler Oluşturma',
            '3.5.4. Align (Nesnelerin Hizalanması)'
          ],
          mode: 'cad',
          theory: 'Oluşturulan 3B katı gövdeler üretim kolaylığı, mukavemet ve kullanıcı ergonomisi kurallarına göre düzenleme komutlarıyla son hâline getirilir: **`Combine`** ile gövdeler birleştirilir (`Join`) veya bir gövde diğerinden çıkarılır (`Cut`), **`Fillet`** keskin iç/dış kenarları yuvarlatarak gerilme yığılmasını azaltır, **`Chamfer`** 45° gibi açılı **pah kırarak** montaj girişini kolaylaştırır ve keskin kenar riskini giderir. **`Shell`** dolu bir gövdeyi belirli et kalınlığıyla oyar, **`Align`** ise yüz ve noktaları hatasız hizalar.',
          points: [
            '**Fillet (Yuvarlatma) vs Chamfer (Pah):** Fillet kavisli yumuşak geçişle gerilme yoğunluğunu düşürür; Chamfer düz açılı kenar kırımıyla montajı ve 3B baskı taban kalitesini iyileştirir.',
            '**Combine (`Cut / Join / Intersect`):** Bir katı gövdeyi kalıp veya boşaltma aracı olarak kullanıp diğer gövdeden çıkarma yapar.',
            '**Shell (Kabuk / Et Kalınlığı):** Dolu bir bloğu tek adımda `2–3 mm` et kalınlıklı hafif bir elektronik muhafaza kutusuna çevirir.',
            '**Align (Hizalama):** Birden fazla gövdeyi kenar, merkez veya düzlem bazında sıfır sapmayla hizalar.'
          ],
          tip: '3B yazıcıda basılacak parçaların alt taban kenarlarında `Fillet` yerine **`45° Chamfer`** kullanmak sarkma (overhang) olmadan çok daha pürüzsüz baskı verir!',
          sim: {
            prompt: 'Üzerine 45° `Chamfer` (pah) ve `Shell` et kalınlığı uygulanacak elektronik muhafaza kutusunu `95×50×65 mm` ölçülerine getir; `%20` (hafif gövde) ile `%50` (dayanıklı gövde) doluluk sürelerini kıyaslayıp doğrula.',
            w: 95,
            h: 50,
            d: 65,
            infill: 20
          },
          eval: [
            {
              q: '3B bir parçanın keskin kenarına 45° açılı düz eğim vererek hem güvenliği hem montaj kolaylığını sağlayan komut hangisidir?',
              opts: ['Chamfer (Pah kırma)', 'Shell (Kabuk)', 'Revolve', 'Mirror'],
              ans: 0,
              exp: '`Chamfer` keskin kenarları belirli mesafe ve açıda düz pah kırarak temizler.'
            },
            {
              q: 'Dolu bir 3B katı bloğun içini sabit 2 mm duvar kalınlığı kalacak şekilde boşaltmak için hangi düzenleme komutu kullanılır?',
              opts: ['Shell', 'Line', 'Point', 'Orbit'],
              ans: 0,
              exp: '`Shell` (Kabuk) komutu seçilen yüzü açıp kalan duvarlara belirlenen et kalınlığını uygular.'
            }
          ]
        },
        // 12
        {
          unit: 'DİJİTAL ÜRETİM',
          kazanim: 'Komut yardımıyla nesneleri birbirine montaj edilebilecek şekilde düzenler ve simüle eder.',
          topics: [
            '3.6. Assembly (Nesnelerin Montajı)',
            '3.6.1. Montaj Sayfasının Açılması',
            '3.6.2. Montaj İlişkisi Ekleme ve Eşleme',
            '3.6.3. Motion Link (Hareket Bağlantısı) Kurmak',
            '3.6.4. Contact Sets (Birleştirme Seti)',
            '3.6.5. Motion Study (Çalışma Hareketi)',
            '3.6.6. Montajda Yeni Parça Oluşturma',
            '3.6.7. Montaja Alt Montaj Ekleme',
            '3.6.8. Edit Component (Montaj İlişkilerini Düzenleme)',
            '3.6.9. Montaja Akıllı Bağlantı Elemanları Ekleme',
            '3.6.10. Show / Hidden Components (Montaj İlişkilerini Göster / Gizle)',
            '3.6.11. Assembly Features (Montaja Unsur Ekleme)',
            '3.6.12. Hole Wizard (Delik Sihirbazı)'
          ],
          mode: 'cad',
          theory: '**Montaj (Assembly)** ortamında ayrı tasarlanan bileşenler (**Components**) bir araya getirilerek **Joint / Mate** ilişkileriyle (Sabit `Rigid`, Dönel `Revolute`, Doğrusal Kayar `Slider`, Silindirik `Cylindrical`) gerçek mekanik serbestlik derecelerine göre eşlenir. **`Motion Link`** dişli ve kasnak hareketlerini oranlı senkronize eder, **`Contact Sets`** parça çarpışmalarını algılar, **`Motion Study`** mekanizmayı zaman çizelgesinde canlandırır ve **`Hole Wizard`** standart M3/M4/M6 havşalı veya dişli vida deliklerini otomatik açar.',
          points: [
            '**Sabitleme (`Ground`):** Her montajda en az bir ana taban bileşeni sabitlenmeli (`Ground`) ki diğer hareketli parçalar ona göre doğru dönsün veya kaysın.',
            '**Joint (Montaj İlişkisi) Türleri:** Sabit birleşim için `Rigid`, menteşe/tekerlek için `Revolute`, raylı doğrusal kızak için `Slider` seçilir.',
            '**Çakışma Analizi (`Interference`) & `Contact Sets`:** Fiziksel üretime geçmeden parçaların birbirinin içine geçip geçmediğini doğrular.',
            '**`Hole Wizard` & Akıllı Bağlantı Elemanları:** Standart cıvata, somun ve havşa deliklerini milimetrik toleransla montaja ekler.'
          ],
          tip: 'Montaj yaparken önce her parçayı `Body` yerine **`Component`** olarak ayır; montaj ilişkileri (Joints) bileşenler arasında sağlıklı çalışır.',
          sim: {
            prompt: 'Mekanik montaj gövdesinin dış çerçevesini `130×75×50 mm` ve yapısal mukavemet için `%40` doluluk oranına ayarla; alt bileşen yerleşim hacmini inceleyip doğrula.',
            w: 130,
            h: 75,
            d: 50,
            infill: 40
          },
          eval: [
            {
              q: 'Bir kapı menteşesi veya dönen tekerlek bağlantısı için iki bileşen arasında hangi montaj ilişkisi (Joint) türü seçilmelidir?',
              opts: ['Revolute (Dönel)', 'Rigid (Tam Sabit)', 'Trim', 'Offset'],
              ans: 0,
              exp: '`Revolute` bağlantısı parçanın yalnızca tek bir eksen etrafında serbestçe dönmesine izin verir.'
            },
            {
              q: 'Montaj ortamında iki dişli çarkın belirli diş oranıyla birbirini senkronize döndürmesini sağlayan araç hangisidir?',
              opts: ['Motion Link (Hareket Bağlantısı)', 'Text Tool', 'Norm Yazı', 'Slicing'],
              ans: 0,
              exp: '`Motion Link`, iki farklı hareket bağlantısının oranlı ve eş zamanlı çalışmasını tanımlar.'
            },
            {
              q: 'Bir montaj (Assembly) dosyasında hareketli mekanizmanın doğru simüle edilebilmesi için ana gövde bileşenine mutlaka uygulanması gereken ilk işlem nedir?',
              opts: [
                'Ana gövdeyi uzayda sabitlemek (`Ground`)',
                'Tüm bileşenleri gizlemek',
                'Tüm bağlantıları `Rigid` yapmak',
                'Bileşenleri `.mp3` olarak kaydetmek'
              ],
              ans: 0,
              exp: 'En az bir referans bileşen sabitlenmezse (`Ground`) mekanizma sürüklendiğinde tüm montaj birlikte kayar ve hareket analizi doğru çalışmaz.'
            }
          ]
        },
        // 13
        {
          unit: 'DİJİTAL ÜRETİM',
          kazanim: 'Tasarlanan modelin 3D baskısını alır.',
          topics: [
            '3.7. Tasarlanan Modelin Üç Boyutlu Baskısını Alma',
            '3.7.1. Slicing (Dilimleme) Programı',
            '3.7.2. Dilimleme Programı Yardımıyla Üç Boyutlu Baskı Alma'
          ],
          mode: 'cad',
          theory: 'Kapalı (manifold) 3B CAD modeli **`.STL` / `.OBJ` / `.3MF`** biçiminde **dilimleme (slicing)** yazılımına (Cura, PrusaSlicer, Bambu Studio) aktarılır ve yazıcının katman katman yürüteceği **`.gcode`** komut dosyasına dönüştürülür. Yaygın **FDM** yazıcılarda (PLA ~200°C/60°C, PETG ~235°C/75°C, ABS ~245°C/100°C) parça dayanımını belirleyen en kritik parametreler **duvar kalınlığı (wall thickness / perimeter — genellikle 2–4 duvar)**, **doluluk oranı (Infill %15–%60)** ve **katman yüksekliğidir (`0.12–0.28 mm`)**; yüksek detay gerektiren minyatür ve dişli kalıplarında ise UV reçine kullanan **SLA** baskı tercih edilir.',
          points: [
            '**İş Akışı (`.STL / .OBJ / .3MF → .gcode`):** Kapalı manifold 3B model dilimleyicide katmanlara bölünerek eksen, hız, fan ve sıcaklık komutlarına (`.gcode`) çevrilir.',
            '**Duvar Kalınlığı (Wall Thickness / Perimeter):** Parçanın dış kabuk dayanımında çoğu zaman iç doluluktan bile etkilidir; 0.4 mm nozül ile 3 duvar = `1.2 mm` et kalınlığı sağlar.',
            '**Katman Yüksekliği & Doluluk (Infill):** `0.12 mm` pürüzsüz yüzey ama uzun süre, `0.28 mm` hızlı taslak baskı verir; `%15` prototip, `%50–%60` mekanik yük taşıyan parçalar içindir.',
            '**Destek (Support) & Tabla Yapışma (Brim/Raft):** 45° üstü sarkmalarda destek açılır; dar tabanlı parçalarda `Brim` kenar eteği kalkmayı (warping) önler.'
          ],
          tip: 'Baskıyı başlatmadan dilimleyicinin **Önizleme (Preview)** sekmesinde katmanları tek tek incele; havada başlayan parça varsa yönlendirmeyi düzelt veya destek ekle.',
          sim: {
            prompt: 'Dilimleme (Slicing) karşılaştırması yap: `60×60×60 mm` test küpünde doluluk sürgüsünü önce **`%20` (hızlı prototip)** sonra **`%60` (yüksek dayanım)** konumuna getirerek tahmini 3B baskı süresindeki artışı gözlemle ve `%60` konumunda doğrula.',
            w: 60,
            h: 60,
            d: 60,
            infill: 20
          },
          eval: [
            {
              q: 'Dilimleme (Slicing) programının `.STL` modelini işleyip 3B yazıcının doğrudan çalıştırabileceği çıktı olarak ürettiği dosya biçimi hangisidir?',
              opts: ['.gcode', '.docx', '.mp4', '.html'],
              ans: 0,
              exp: 'Dilimleyici, 3B geometriyi yazıcının eksen, sıcaklık ve ekstrüder komutları olan `.gcode` dosyasına dönüştürür.'
            },
            {
              q: '3B baskıda doluluk oranını (Infill) `%15`\'ten `%60`\'a çıkarmanın temel etkisi nedir?',
              opts: ['Baskı süresi ve filament tüketimi azalır', 'Parçanın dayanımı artar; ancak baskı süresi ve kullanılan filament miktarı da artar', 'Parçanın dış boyutları iki kat büyür', 'Destek yapıları kendiliğinden kaybolur'],
              ans: 1,
              exp: 'Daha yüksek doluluk parçayı sağlamlaştırır fakat daha fazla malzeme ve baskı zamanı gerektirir.'
            },
            {
              q: 'FDM 3B baskıda bir parçanın mekanik darbe ve bükülme dayanımını artırmada doluluk oranının yanı sıra doğrudan dış kabuk sağlamlığını belirleyen dilimleme parametresi hangisidir?',
              opts: ['Duvar kalınlığı / çevre sayısı (Wall Thickness / Perimeter)', 'Sadece filament rengi', 'Masaüstü çözünürlüğü', 'USB kablo uzunluğu'],
              ans: 0,
              exp: 'Duvar sayısı (perimeter) artırıldığında (ör. 2 duvardan 4 duvara) parçanın dış kabuğu kalınlaşır ve mekanik mukavemet belirgin şekilde yükselir.'
            }
          ]
        }
      ]
    },
    // ==================== 4. MESLEKİ GELİŞİM ATÖLYESİ (83 KAZANIM) ====================
    {
      id: 'mesleki-gelisim',
      title: 'Mesleki Gelişim Atölyesi',
      grade: '9. Sınıf',
      hours: '2 Saat/Hafta',
      icon: '🧭',
      color: '#7c3aed',
      defaultMode: 'case',
      desc: 'Meslek etiği ve Ahilik kültürü, iş sağlığı ve güvenliği, tasarım odaklı düşünme, teknolojik dönüşüm, çevre koruma, girişimcilik/iş kurma ve fikrî-sınai mülkiyet hakları.',
      items: [
        // 1 (Ünite 1: MESLEK ETİĞİ VE AHİLİK - 11 kazanım)
        {
          unit: 'MESLEK ETİĞİ VE AHİLİK',
          kazanim: 'Kuralların gerekliliğini ve işlevini toplumsal fayda açısından tartışır.',
          topics: [
            '1.1. Temel Okuryazarlık Becerilere Göre Meslek Etiği ve Ahilik',
            '1.1.1. Kuralların gerekliliği ve işlevinin toplumsal fayda açısından önemi',
            '1.1.2. Meslek etiği ve ahilik ile ilgili temel kavramları',
            '1.1.3.Geçmişten günümüze meslek kuruluşları ve ahiliğin tarihsel gelişimi'
          ],
          mode: 'case',
          theory: '**Toplumsal ve mesleki kurallar**, bireylerin haklarını ve can güvenliğini güvence altına alarak huzurlu, öngörülebilir ve adil bir çalışma ortamı oluşturur. Kurallar özgürlüğü gereksiz yere kısıtlayan engeller değil; bilişim atölyesinde donanım sağlığını, iş yerlerinde çalışan güvenliğini, ticarette müşteri güvenini ve toplumda kamu yararını koruyan ortak sözleşmelerdir. Örneğin bir bilgisayar laboratuvarında sistemlerin usulüne uygun kapatılması, veri gizliliğine uyulması ve çalışma alanının temiz bırakılması sonraki kullanıcıların hakkını korur ve ortak verimliliği yükseltir.',
          points: [
            '**Toplumsal Düzen:** Yazılı hukuk kuralları (kanun, yönetmelik) ile yazılı olmayan etik, görgü ve meslek kuralları birlikte işler.',
            '**Adalet ve Öngörülebilirlik:** Herkese eşit ve tutarlı uygulanan kurallar keyfiliği önler ve kurumsal güven inşa eder.',
            '**Bilişim Atölyesi Disiplini:** Cihazları güvenle kapatma, zamanında teslim, kablo düzeni ve ortak kaynakları koruma herkesin hakkıdır.',
            '**Toplumsal Fayda Ölçütü:** Bir kuralın gerekliliği, o kural kaldırıldığında oluşacak hak kaybı ve güvenlik riskleriyle doğrudan görülür.'
          ],
          tip: 'Bir kuralı değerlendirirken "Bu kural ortadan kalksa kimler zarar görür?" sorusunu sormak toplumsal faydayı net gösterir.',
          sim: {
            scenario: 'Bilişim atölyesinde çıkışta bilgisayarları usulüne uygun kapatma ve masayı düzenli bırakma kuralı var. Bazı öğrenciler "vakit kaybı" diyerek uymak istemiyor. En doğru değerlendirme hangisidir?',
            options: [
              { text: 'Kurallar sonraki ders gelecek öğrencilerin hakkını ve cihaz sağlığını koruduğu için herkes uymalıdır.', ok: true, exp: 'Ortak kullanım kuralları tüm paydaşların hakkını korur ve kamu malının ömrünü uzatır.' },
              { text: 'Kimse görmüyorsa kurala uymamakta sakınca yoktur.', ok: false, exp: 'Kurallara yalnızca denetim varken uymak toplumsal sorumluluk bilinciyle bağdaşmaz.' },
              { text: 'Sadece görevli öğrenci masaları düzenlemelidir.', ok: false, exp: 'Ortak sorumluluk tüm kullanıcıların katılımıyla sağlanır.' }
            ]
          },
          eval: [
            {
              q: 'Toplumsal ve mesleki kuralların temel işlevi aşağıdakilerden hangisidir?',
              opts: ['Bireylerin özgürlüğünü tamamen yok etmek', 'Hakları koruyarak güvenli, adil ve düzenli bir ortak yaşam/çalışma ortamı sağlamak', 'Yalnızca ceza kesmek', 'İletişimi engellemek'],
              ans: 1,
              exp: 'Kurallar bireyler arası çatışmaları önler ve toplumsal faydayı güvence altına alır.'
            },
            {
              q: 'Bir iş yerinde çalışma kurallarının herkese eşit uygulanmasının en önemli sonucu nedir?',
              opts: ['Kurumsal güvenin ve iş barışının güçlenmesi', 'Üretimin durması', 'İletişimin kopması', 'Maliyetin kontrolsüz artması'],
              ans: 0,
              exp: 'Adil ve tutarlı kural uygulaması çalışanların kuruma olan güvenini ve motivasyonunu artırır.'
            }
          ]
        },
        // 2
        {
          unit: 'MESLEK ETİĞİ VE AHİLİK',
          kazanim: 'Meslek etiği ve ahilik ile ilgili temel kavramları (meslek etiği, ahilik, ahlak, etik vb.) ve ahilik ilkelerini açıklar.',
          topics: [
            '1.1. Temel Okuryazarlık Becerilere Göre Meslek Etiği ve Ahilik',
            '1.1.1. Kuralların gerekliliği ve işlevinin toplumsal fayda açısından önemi',
            '1.1.2. Meslek etiği ve ahilik ile ilgili temel kavramları',
            '1.1.3.Geçmişten günümüze meslek kuruluşları ve ahiliğin tarihsel gelişimi'
          ],
          mode: 'case',
          theory: '**Ahlak** toplumda yerleşmiş iyi-kötü değer yargılarını, **etik** bu değerler üzerine sistemli düşünmeyi, **meslek etiği** ise belirli bir mesleği icra ederken uyulması gereken dürüstlük, tarafsızlık ve kalite ilkelerini ifade eder. **Ahilik** (Ahi Evran öncülüğünde), mesleki ustalığı güzel ahlak, kardeşlik, cömertlik ve tüketici haklarına saygıyla bütünleştiren köklü bir teşkilat kültürüdür.',
          points: [
            '**Üçü açık, üçü kapalı ilkesi:** Eli, kapısı, sofrası açık; gözü (harama), dili (yalana), beli (kötülüğe) kapalı olmak.',
            '**Dürüst ticaret:** Eksik tartmamak, kusurlu ürünü gizlememek, adil fiyat belirlemek Ahiliğin temelidir.',
            '**Usta-kalfa-çırak:** Bilgi ve ahlakı nesilden nesile aktaran mesleki eğitim disiplinidir.'
          ],
          tip: 'Ahlak daha çok yerel/geleneksel davranış normlarını, meslek etiği ise belirli bir iş kolundaki evrensel ilke ve standartları vurgular.',
          sim: {
            scenario: 'Teknik serviste onardığın bir bilgisayarın küçük bir kasa çizik/kusuru oluştu ve müşteri fark etmeden teslim edebilirsin. Ahilik ve meslek etiği ilkelerine göre nasıl davranırsın?',
            options: [
              { text: 'Müşteri fark etmezse hiç söylemeden cihazı teslim ederim.', ok: false, exp: 'Kusuru gizlemek hem Ahilikteki dürüstlük ilkesine hem de modern meslek etiğine aykırıdır.' },
              { text: 'Durumu şeffafça müşteriye bildirir, sorumluluğu üstlenip telafi/düzeltme öneririm.', ok: true, exp: 'Doğruluk, şeffaflık ve kusuru gizlememek Ahilik kültürünün ve mesleki itibarın temelidir.' },
              { text: 'Suçu bir önceki servise atarım.', ok: false, exp: 'Gerçeğe aykırı beyanda bulunmak mesleki güveni zedeler.' }
            ]
          },
          eval: [
            {
              q: 'Ahilik teşkilatının Anadolu\'da kurumsallaşmasına öncülük eden bilgin ve lider kimdir?',
              opts: ['Ahi Evran', 'Farabi', 'Piri Reis', 'Hezarfen Ahmed Çelebi'],
              ans: 0,
              exp: 'Ahi Evran (13. yüzyıl), Anadolu\'da Ahilik teşkilatının kurucusu ve meslek ahlakı sisteminin öncüsüdür.'
            },
            {
              q: 'Ahilik kültürünün temel öğüdü olan "eli, kapısı, sofrası açık; gözü, dili, beli bağlı" ilkesi neyi vurgular?',
              opts: ['Sadece yüksek kâr elde etmeyi', 'Cömertlik, paylaşım, dürüstlük ve özdenetimle ahlaklı meslek icrasını', 'Rekabeti tamamen yasaklamayı', 'Yalnızca tek meslek kolunda çalışmayı'],
              ans: 1,
              exp: 'Bu ilke hem mesleki dayanışma ve cömertliği hem de kişisel dürüstlük ve ahlaki sınırları özetler.'
            },
            {
              q: 'Ahlak, etik ve meslek etiği kavramları arasındaki temel farkı en doğru ifade eden seçenek hangisidir?',
              opts: [
                'Ahlak toplumsal değer normlarını, etik bunlar üzerine sistemli düşünmeyi, meslek etiği ise belirli bir iş kolundaki evrensel ilke ve standartları ifade eder.',
                'Üç kavram da yalnızca yazılı ceza kanunlarıdır.',
                'Meslek etiği sadece yöneticiler için geçerlidir.',
                'Ahilik yalnızca spor kulüplerinde uygulanan bir sistemdir.'
              ],
              ans: 0,
              exp: 'Ahlak geleneksel iyi-kötü yargılarını, etik felsefi/sistemli sorgulamayı, meslek etiği ise bir mesleğin dürüstlük ve kalite standartlarını tanımlar.'
            }
          ]
        },
        // 3
        {
          unit: 'MESLEK ETİĞİ VE AHİLİK',
          kazanim: 'Geçmişten günümüze meslek kuruluşları ve ahiliğin tarihsel gelişimini açıklar.',
          topics: [
            '1.1. Temel Okuryazarlık Becerilere Göre Meslek Etiği ve Ahilik',
            '1.1.1. Kuralların gerekliliği ve işlevinin toplumsal fayda açısından önemi',
            '1.1.2. Meslek etiği ve ahilik ile ilgili temel kavramları',
            '1.1.3.Geçmişten günümüze meslek kuruluşları ve ahiliğin tarihsel gelişimi'
          ],
          mode: 'case',
          theory: 'Selçuklu döneminde **Fütüvvet** geleneğinden doğarak Anadolu\'da kurumsallaşan **Ahilik**, Osmanlı döneminde çok dinli esnaf yapısına uyarlanarak **Lonca** teşkilatına dönüşmüş; Cumhuriyet döneminde ise **Esnaf ve Sanatkârlar Odaları (TESK)**, **Ticaret ve Sanayi Odaları (TOBB)**, **TSE** ve meslek birlikleri bu kalite ve denetim mirasını modern hukuk çerçevesinde devralmıştır.',
          points: [
            '**Fütüvvetnameler:** Ahilik kurallarını, törenlerini ve esnaf standartlarını belirleyen yazılı tüzüklerdir.',
            '**Şed Kuşanma:** Çıraklık ve kalfalık eğitimini tamamlayıp ahlaki olgunluğa erişenlere ustalık icazeti verilmesi törenidir.',
            '**Modern karşılıklar:** TSE kalite standartları, Tüketici Hakem Heyetleri ve meslek odaları Ahiliğin günümüzdeki yansımalarıdır.'
          ],
          tip: 'Tarihsel sırayı akılda tut: **Fütüvvet → Ahilik (Selçuklu) → Lonca (Osmanlı) → Modern Meslek Odaları & TSE (Cumhuriyet)**.',
          sim: {
            scenario: 'Tarihsel gelişim panosunda Osmanlı\'daki Lonca sisteminin kalite denetim işlevinin günümüz Türkiye\'sindeki kurumsal karşılığını eşleştireceksin. En doğru eşleşme hangisidir?',
            options: [
              { text: 'Yalnızca reklam ajansları', ok: false, exp: 'Reklam ajansları ürün standardı ve meslek denetimi yapan kamu/meslek kuruluşu değildir.' },
              { text: 'TSE, Ticaret/Esnaf Odaları ve Tüketici Koruma Kurulları', ok: true, exp: 'Kalite standardizasyonu (TSE), meslek odaları ve tüketici koruma mekanizmaları Ahilik ve Lonca mirasının modern devamıdır.' },
              { text: 'Sadece sosyal medya grupları', ok: false, exp: 'Resmi meslek denetimi ve standart belirleme yetkisi yasal kurumlara aittir.' }
            ]
          },
          eval: [
            {
              q: 'Ahilik teşkilatının Osmanlı döneminde geçirdiği dönüşümle ortaya çıkan esnaf ve zanaatkâr örgütlenmesine ne ad verilir?',
              opts: ['Lonca', 'Sendika', 'Holding', 'Kooperatif'],
              ans: 0,
              exp: 'Osmanlı\'da esnaf örgütlenmesi Lonca sistemiyle devam etmiştir.'
            },
            {
              q: 'Ahilikte kalfalıktan ustalığa geçişte düzenlenen mesleki yeterlilik ve ahlak belgesi törenine ne denir?',
              opts: ['Şed kuşanma', 'İhale açma', 'Stok sayımı', 'Patent tescili'],
              ans: 0,
              exp: 'Şed kuşanma töreni, meslekte hem teknik ustalığa hem de etik olgunluğa ulaşıldığının ilanıdır.'
            },
            {
              q: 'Anadolu\'da meslek örgütlenmesinin tarihsel gelişim sırası hangi seçenekte doğru verilmiştir?',
              opts: [
                'Fütüvvet → Ahilik (Selçuklu) → Lonca (Osmanlı) → Modern Meslek Odaları ve TSE (Cumhuriyet)',
                'Lonca → Modern Odalar → Ahilik → Fütüvvet',
                'TSE → Lonca → Fütüvvet → Ahilik',
                'Ahilik → Fütüvvet → TSE → Lonca'
              ],
              ans: 0,
              exp: 'Fütüvvet geleneğinden doğan Ahilik Osmanlı\'da Lonca yapısına, Cumhuriyet döneminde ise meslek odalarına ve TSE kalite sistemine evrilmiştir.'
            }
          ]
        },
        // 4
        {
          unit: 'MESLEK ETİĞİ VE AHİLİK',
          kazanim: 'Ahiliğin toplum düzenindeki yerini ve iş hayatına katkılarını açıklar.',
          topics: [
            '1.2. Sosyoduygusal Becerilere Göre Meslek Etiği ve Ahilik',
            '1.2.1. Ahiliğin toplum düzenindeki yeri ve iş hayatına katkıları',
            '1.2.2. Meslek etiği',
            '1.2.3. Ahilik ve meslek etiği',
            '1.2.4. Meslek etiği ve iletişim engelleri'
          ],
          mode: 'case',
          theory: 'Ahilik yalnızca ekonomik bir esnaf birliği değil; **Orta Sandığı** (sosyal güvenlik ve yardımlaşma fonu), **pabucu dama atılma** (kalitesiz üretimi caydıran tüketici koruması) ve **mesleki eğitim** mekanizmalarıyla toplumda sosyal adalet, iş barışı ve yüksek ürün kalitesi sağlamıştır. İş hayatında haksız rekabeti önleyerek sürdürülebilir ticaret kültürü oluşturmuştur.',
          points: [
            '**Tüketici koruma:** Kusurlu üretim yapan ustanın "pabucu dama atılarak" kalite standartları kararlılıkla korunmuştur.',
            '**Orta Sandığı:** Hastalanan, iş yeri zarar gören veya yeni dükkân açacak esnafa faizsiz destek sağlayan erken sosyal dayanışma modelidir.',
            '**İş barışı:** Üretici-tüketici dengesi ve ihtiyaç kadar üretim ilkesiyle israf ve tekelleşme önlenmiştir.'
          ],
          tip: '"Pabucu dama atılmak" deyimi, kalitesiz ayakkabı üreten esnafın ürününün herkesin görmesi için dam üstüne bırakılmasından doğmuştur!',
          sim: {
            scenario: 'Bir yazılım atölyesinde iki takım aynı müşteriye teklif veriyor. Ahilik kültürünün iş hayatına katkısı olan "adil rekabet" ilkesine uygun davranış hangisidir?',
            options: [
              { text: 'Rakip ekibin ürününü asılsız iddialarla kötüleyip işi almaya çalışmak', ok: false, exp: 'Karalama ve haksız rekabet Ahilik değerlerine tamamen aykırıdır.' },
              { text: 'Kendi çözümümüzün gerçek kalitesini, destek garantisini ve dürüst fiyatını şeffafça sunmak', ok: true, exp: 'Ahilikte rekabet başkasını karalamakla değil, kendi işçiliğini ve kalitesini yükseltmekle yapılır.' },
              { text: 'Müşteriye yapamayacağımız özellikleri varmış gibi vaat etmek', ok: false, exp: 'Yanıltıcı vaat güveni ve mesleki itibarı yok eder.' }
            ]
          },
          eval: [
            {
              q: 'Ahilikte zor durumda kalan, hastalanan veya yeni iş kuracak esnafa yardımlaşma amaçlı destek sağlayan dayanışma mekanizması hangisidir?',
              opts: ['Orta Sandığı', 'Gümrük duvarı', 'Hisse borsası', 'Vergi cezası'],
              ans: 0,
              exp: 'Orta Sandığı esnafın kendi katkılarıyla oluşturduğu sosyal güvenlik ve yardımlaşma fonudur.'
            },
            {
              q: 'Ahilik geleneğinde kalitesiz ürün üreten esnafa uygulanan "pabucu dama atılmak" yaptırımı günümüzde hangi kavrama karşılık gelir?',
              opts: ['Tüketici haklarının korunması ve kalite denetimi', 'Reklam kampanyası', 'Kargo takibi', 'İndirim sezonu'],
              ans: 0,
              exp: 'Bu uygulama tüketiciyi aldatan düşük kaliteli üretimi teşhir edip kalite standartlarını korumuştur.'
            }
          ]
        },
        // 5
        {
          unit: 'MESLEK ETİĞİ VE AHİLİK',
          kazanim: 'Meslek etiği ve ahilik ile ilgili grup çalışmaları sırasında kendini yazılı ve sözlü ifade eder.',
          topics: [
            '1.2. Sosyoduygusal Becerilere Göre Meslek Etiği ve Ahilik',
            '1.2.1. Ahiliğin toplum düzenindeki yeri ve iş hayatına katkıları',
            '1.2.2. Meslek etiği',
            '1.2.3. Ahilik ve meslek etiği',
            '1.2.4. Meslek etiği ve iletişim engelleri'
          ],
          mode: 'case',
          theory: 'Meslek hayatında ve teknik projelerde düşünceleri açık, saygılı, tutarlı ve kanıta dayalı biçimde hem **yazılı** (teknik rapor, proje özeti, kurumsal e-posta, sunum) hem de **sözlü** ifade edebilmek temel bir yeterliliktir. Grup çalışmalarında suçlayıcı sen dili yerine gözleme ve çözüme odaklanan **ben/biz dili** kullanmak, iddiaları bilişim atölyesinden veya iş yaşamından somut örneklerle desteklemek ve dinleyici kitlesine uygun net bir üslup seçmek yanlış anlaşılmaları ve çatışmaları önler.',
          points: [
            '**Açıklık ve Özlülük:** Yazılı raporlarda başlık hiyerarşisi, maddeleme ve somut örnekler mesajın hızlı anlaşılmasını sağlar.',
            '**Ben/Biz Dili:** "Sen hep eksik yapıyorsun" yerine "Bu bölüme veri kaynağını eklersek raporumuz güçlenir" yaklaşımı iş birliğini korur.',
            '**Sözlü Sunum Becerisi:** Göz teması, anlaşılır ses tonu, beden dili ve süre yönetimi dinleyicinin ilgisini canlı tutar.',
            '**Kayıt ve Takip:** Toplantı sonunda kararların "Kim? Ne yapacak? Ne zaman?" şeklinde yazılı özetlenmesi iletişim karmaşasını bitirir.'
          ],
          tip: 'Yazılı grup özetlerinde her kararın yanına "Kim yapacak? Ne zaman bitecek?" bilgisini eklemek iletişim karmaşasını bitirir.',
          sim: {
            scenario: 'Meslek etiği grup sunumunda bir arkadaşının hazırladığı slayt metninde kaynak belirtilmediğini fark ettin. Bunu yazılı veya sözlü olarak en etkili nasıl ifade edersin?',
            options: [
              { text: '"Bu slayt tamamen kopya olmuş, çok dikkatsizsin!" diye çıkışırım.', ok: false, exp: 'Suçlayıcı sen dili savunma tepkisi doğurur ve iletişimi tıkar.' },
              { text: '"Anlatımın çok akıcı; etik ilkeler gereği kullandığımız verilerin kaynağını alt nota eklersek sunumumuz eksiksiz olur." derim.', ok: true, exp: 'Yapıcı geri bildirim ve ben/biz dili hem etik standardı korur hem ekip motivasyonunu yükseltir.' },
              { text: 'Hiçbir şey söylemem, sunum sırasında öğretmen fark etsin diye beklerim.', ok: false, exp: 'Açık iletişim kurmamak tüm grubun hataya düşmesine neden olur.' }
            ]
          },
          eval: [
            {
              q: 'Grup içi yazılı ve sözlü iletişimde çatışmayı azaltıp yapıcı çözüm üretmeyi kolaylaştıran ifade biçimi hangisidir?',
              opts: ['Suçlayıcı sen dili', 'Yapıcı ve gözleme dayalı ben/biz dili', 'Alaycı üslup', 'Emir kipinde konuşma'],
              ans: 1,
              exp: 'Ben/biz dili kişiyi değil davranışı ve çözümü hedeflediği için sağlıklı iletişimi destekler.'
            },
            {
              q: 'Meslek etiği üzerine hazırlanan bir yazılı grup raporunun nitelikli olması için aşağıdakilerden hangisi gereklidir?',
              opts: ['Karmaşık ve uzun cümlelerle konuyu dağıtmak', 'Açık yapı, doğru kavram kullanımı, somut örnekler ve kaynakça', 'Sadece süslü kapak sayfası', 'Kaynak göstermeden kopya metin kullanmak'],
              ans: 1,
              exp: 'Etkili mesleki yazı açık, düzenli, kanıtlı ve kaynak gösterilmiş olmalıdır.'
            }
          ]
        },
        // 6
        {
          unit: 'MESLEK ETİĞİ VE AHİLİK',
          kazanim: 'Ahilik ve meslek etiği ile ilgili grup çalışmaları sırasında arkadaşları ile iş birliği içinde çalışır.',
          topics: [
            '1.2. Sosyoduygusal Becerilere Göre Meslek Etiği ve Ahilik',
            '1.2.1. Ahiliğin toplum düzenindeki yeri ve iş hayatına katkıları',
            '1.2.2. Meslek etiği',
            '1.2.3. Ahilik ve meslek etiği',
            '1.2.4. Meslek etiği ve iletişim engelleri'
          ],
          mode: 'case',
          theory: 'Ahilik kültürünün temel direklerinden biri olan **dayanışma, paylaşım ve iş birliği**, çağdaş bilişim ve mühendislik dünyasında **takım çalışması** olarak karşılık bulur. Bir yazılım veya atölye projesinde görevlerin adil dağıtılması, her ekip üyesinin güçlü yönünün (araştırma, kodlama, tasarım, sunum) değerlendirilmesi, zorlanan veya mazereti bulunan arkadaşa destek olunması ve ortak hedefin bireysel rekabetin önünde tutulması hem proje kalitesini hem iş barışını zirveye taşır.',
          points: [
            '**Adil İş Bölümü:** Araştırma, yazım, teknik uygulama, görselleştirme ve sunum rolleri dengeli biçimde paylaştırılır.',
            '**Karşılıklı Sorumluluk:** Kendi görevini söz verilen zamanda tamamlamak diğer ekip arkadaşlarının işini aksatmamak demektir.',
            '**Kapsayıcı Tutum:** Farklı görüşteki veya çekingen ekip üyelerinin de söz alması ve kararlara katılması teşvik edilir.',
            '**Zor Zamanda Dayanışma:** Beklenmedik aksaklıklarda suçlamak yerine yükü paylaşmak Ahilik ve ekip kültürünün gereğidir.'
          ],
          tip: 'Grup çalışmasının başında 5 dakikalık bir görev ve takvim tablosu hazırlamak son gün krizlerini önler.',
          sim: {
            scenario: '4 kişilik Ahilik projesi grubunda bir arkadaşın hasta olduğu için kendi bölümünü bitiremedi ve teslim yarın. İş birliği anlayışına göre ne yapmalısınız?',
            options: [
              { text: 'Onun adını projeden hemen silip kendi bölümlerimizi eksik teslim ederiz.', ok: false, exp: 'Mazeretli durumda destek yerine dışlama takım ruhu ve Ahilik dayanışmasına uymaz.' },
              { text: 'Kalan işi aramızda adilce paylaşıp arkadaşımızın mevcut notlarıyla bütünleştirerek projeyi eksiksiz tamamlarız.', ok: true, exp: 'Zor durumda dayanışma ve ortak sorumluluk üstlenmek gerçek iş birliğinin göstergesidir.' },
              { text: 'Proje teslimini tamamen iptal ederiz.', ok: false, exp: 'Çözüm üretmek yerine vazgeçmek ortak hedefe zarar verir.' }
            ]
          },
          eval: [
            {
              q: 'Sağlıklı bir grup çalışmasında iş birliğini güçlendiren en temel unsur hangisidir?',
              opts: ['Tüm işi tek bir kişiye yıkmak', 'Açık görev dağılımı, karşılıklı güven ve ortak hedefe odaklanmak', 'Diğer üyelerin fikirlerini dinlememek', 'Gizli rekabet yürütmek'],
              ans: 1,
              exp: 'Net rol paylaşımı ve güven ortamı takım verimliliğini en üst düzeye çıkarır.'
            },
            {
              q: 'Grup içi karar alırken azınlıkta kalan bir üyenin görüşüne nasıl yaklaşılmalıdır?',
              opts: ['Sözü kesilerek susturulmalı', 'Gerekçesi dinlenip tartışılmalı, mantıklı yönleri ortak karara dâhil edilmeli', 'Gruptan çıkarılmalı', 'Hiç dikkate alınmamalı'],
              ans: 1,
              exp: 'Farklı görüşler kör noktaları fark etmeyi ve daha sağlam kararlar almayı sağlar.'
            }
          ]
        },
        // 7
        {
          unit: 'MESLEK ETİĞİ VE AHİLİK',
          kazanim: 'Meslek etiği ve ahilik ile ilgili grup çalışmasındaki deneyimlerinden yola çıkarak iletişim engellerini açıklar.',
          topics: [
            '1.2. Sosyoduygusal Becerilere Göre Meslek Etiği ve Ahilik',
            '1.2.1. Ahiliğin toplum düzenindeki yeri ve iş hayatına katkıları',
            '1.2.2. Meslek etiği',
            '1.2.3. Ahilik ve meslek etiği',
            '1.2.4. Meslek etiği ve iletişim engelleri'
          ],
          mode: 'case',
          theory: '**İletişim engelleri**, gönderici ile alıcı arasında mesajın doğru anlaşılmasını zorlaştıran **ön yargı**, **etkin dinlememe**, **emir verme/yargılama**, **gürültülü ortam** ve **anlaşılmaz jargon kullanımı** gibi etkenlerdir. Grup çalışmasında iletişim engellerini fark edip **empati**, **etkin dinleme** ve **geri bildirim** ile aşmak hem meslek etiğinin hem de ekip başarısının anahtarıdır.',
          points: [
            '**Psikolojik engeller:** Ön yargı, etiketleme, alay etme ve savunmacı tutum mesajı çarpıtır.',
            '**Fiziksel ve dilsel engeller:** Gürültü, dikkat dağıtıcı ekranlar veya karşı tarafın bilmediği karmaşık teknik terimler.',
            '**Çözüm — Etkin dinleme:** Söz kesmeden dinlemek, anlamı özetleyip teyit etmek ("Doğru anladıysam...").'
          ],
          tip: 'Karşı taraf konuşurken aklından hemen vereceğin cevabı kurgulamak yerine gerçekten anlamaya odaklanmak en güçlü iletişim becerisidir.',
          sim: {
            scenario: 'Grup toplantısında bir arkadaşın fikirlerini anlatırken diğer iki kişi telefonuna bakıp konuşmayı bölüyor ve "O zaten olmaz" diyor. Burada hangi iletişim engelleri yaşanıyor?',
            options: [
              { text: 'Etkin dinlememe, dikkat dağınıklığı ve ön yargılı yargılama', ok: true, exp: 'Telefonla ilgilenmek dikkat/fiziksel engel, dinlemeden reddetmek ise ön yargı ve yargılama engelidir.' },
              { text: 'Aşırı empati ve aşırı nezaket', ok: false, exp: 'Burada empati değil tam tersi saygısız ve kopuk bir iletişim söz konusudur.' },
              { text: 'Yazı tipi uyumsuzluğu', ok: false, exp: 'Yaşanan sorun teknik değil, kişiler arası iletişim engelidir.' }
            ]
          },
          eval: [
            {
              q: 'Aşağıdakilerden hangisi grup çalışmasında sık karşılaşılan bir "iletişim engeli"dir?',
              opts: ['Göz teması kurmak', 'Konuşmacının sözünü kesip ön yargıyla yargılamak', 'Anlaşılmayan noktayı nazikçe sormak', 'Not alarak dinlemek'],
              ans: 1,
              exp: 'Söz kesmek ve ön yargı, sağlıklı bilgi alışverişini ve güven ortamını bozar.'
            },
            {
              q: 'İletişim engellerini aşmak için kullanılan "etkin dinleme" becerisi aşağıdakilerden hangisini içerir?',
              opts: ['Konuşmacıya odaklanmak, sözünü kesmemek ve anladığını özetleyerek doğrulamak', 'Aynı anda mesajlaşmak', 'Sadece kendi sırasını beklemek', 'Konuyu sürekli değiştirmek'],
              ans: 0,
              exp: 'Etkin dinleme hem sözlü hem sözsüz dikkatle mesajı doğru çözümleyip geri bildirim vermektir.'
            }
          ]
        },
        // 8
        {
          unit: 'MESLEK ETİĞİ VE AHİLİK',
          kazanim: 'Gözlem ve deneyimlerinden yola çıkarak meslek etiği ile ilgili problemleri tanımlar.',
          topics: [
            '1.3. Üst Bilişsel Becerilere Göre Meslek Etiği ve Ahilik',
            '1.3.1. Meslek etiği ile ilgili problemlerin tanımlanması',
            '1.3.2. Verilen problem durumların eleştirel okuma ile analizi',
            '1.3.3. Problemin olası sebepleri ve çözüm yolları',
            '1.3.4. Probleme ilişkin çıkarımlar'
          ],
          mode: 'case',
          theory: 'İş hayatında **çıkar çatışması**, **rüşvet/kayırmacılık**, **gizli bilgilerin sızdırılması**, **kaliteden ödün verme**, **mesai/kaynak suistimali** ve **ayrımcılık** başlıca meslek etiği problemleridir. Bir etik problemi çözmenin ilk adımı, olayın içindeki **etik ikilemi**, etkilenen **paydaşları** ve ihlal edilen **ilkeyi** nesnel biçimde tanımlamaktır.',
          points: [
            '**Etik problem tanımı:** "Ne oldu? Hangi etik kural ihlal edildi? Kimler zarar görüyor?" sorularıyla somutlaştırılır.',
            '**Çıkar çatışması:** Kişisel menfaatin mesleki tarafsızlığı etkileme riskidir.',
            '**Gözlem gücü:** Günlük alışveriş, staj veya okul deneyimlerinde etik dışı uygulamaları fark etmek bilinç kazandırır.'
          ],
          tip: 'Bir durumu tanımlarken kişisel tahminleri değil, gözlemlenebilir somut olguları ve ihlal edilen meslek ilkesini yaz.',
          sim: {
            scenario: 'Bir teknik serviste çalışan teknisyen, sağlam bir bilgisayar parçasını arızalı gibi gösterip müşteriden gereksiz değişim ücreti talep ediyor. Bu durum hangi meslek etiği problemi olarak tanımlanır?',
            options: [
              { text: 'Dürüstlük ve güven ihlali (tüketiciyi yanıltarak haksız kazanç sağlama)', ok: true, exp: 'Müşterinin teknik bilgi eksikliğini istismar etmek ağır bir dürüstlük ve meslek etiği ihlalidir.' },
              { text: 'Zaman yönetimi eksikliği', ok: false, exp: 'Sorun zaman planlaması değil, kasıtlı yanıltma ve etik ihlalidir.' },
              { text: 'Yalnızca donanım uyumsuzluğu', ok: false, exp: 'Parça sağlam olduğu için sorun teknik değil, ahlaki ve hukukidir.' }
            ]
          },
          eval: [
            {
              q: 'Bir satın alma görevlisinin teklif veren firmalardan birinin akrabasına ait olmasına rağmen bunu gizleyerek o firmayı seçmesi hangi etik problemdir?',
              opts: ['Çıkar çatışması ve kayırmacılık', 'İletişim hızı', 'Veri sıkıştırma', 'Ergonomi sorunu'],
              ans: 0,
              exp: 'Kişisel yakınlığın mesleki kararın tarafsızlığını bozması çıkar çatışması ve kayırmacılıktır.'
            },
            {
              q: 'Meslek etiği problemini doğru tanımlamak için ilk aşamada hangisi yapılmalıdır?',
              opts: ['Dedikodulara göre hüküm vermek', 'Olaydaki somut olguları, ihlal edilen etik ilkeyi ve etkilenen tarafları belirlemek', 'Problemi görmezden gelmek', 'Sadece sonuç kısmını tahmin etmek'],
              ans: 1,
              exp: 'Nesnel olgu tespiti ve paydaş analizi doğru çözümün temelidir.'
            }
          ]
        },
        // 9
        {
          unit: 'MESLEK ETİĞİ VE AHİLİK',
          kazanim: 'Meslek etiği ve ahilik ile ilgili verilen problem durumlarını eleştirel okuma ile analiz eder.',
          topics: [
            '1.3. Üst Bilişsel Becerilere Göre Meslek Etiği ve Ahilik',
            '1.3.1. Meslek etiği ile ilgili problemlerin tanımlanması',
            '1.3.2. Verilen problem durumların eleştirel okuma ile analizi',
            '1.3.3. Problemin olası sebepleri ve çözüm yolları',
            '1.3.4. Probleme ilişkin çıkarımlar'
          ],
          mode: 'case',
          theory: '**Eleştirel okuma**, bir vaka metnini yüzeysel kabul etmek yerine metindeki **olgu ile yorumu ayırt etme**, tarafların bakış açılarını, gizli varsayımları ve etik ikilemleri sorgulama becerisidir. Meslek etiği vakalarını eleştirel analiz etmek tek yönlü kararlar yerine adil ve kanıta dayalı değerlendirmeler yapmayı sağlar.',
          points: [
            '**Olgu vs Görüş:** Kanıtlanabilir gerçekler ile öznel iddiaları ayırmak analizin temelidir.',
            '**Çok yönlü bakış:** Çalışan, işveren, müşteri ve toplum açısından olayın etkileri ayrı ayrı incelenir.',
            '**Sorgulayıcı sorular:** "Metinde eksik bırakılan bilgi var mı? Hangi değerler çatışıyor?" soruları yöneltilir.'
          ],
          tip: 'Bir vaka metnini okurken anahtar olguların altını çiz, tarafları listele ve her tarafın hak/sorumluluklarını yanına not et.',
          sim: {
            scenario: 'Bir haber metninde yalnızca bir çalışanın iddiasına dayanarak bir işletme ağır biçimde suçlanıyor; ancak işletmenin açıklamasına veya resmi denetim raporuna yer verilmemiş. Eleştirel okuma ile nasıl yaklaşırsın?',
            options: [
              { text: 'Metni hemen kesin gerçek kabul edip sosyal medyada paylaşırım.', ok: false, exp: 'Tek taraflı ve belgesiz bir metni doğrulamadan yaymak eleştirel düşünme ve etik ilkelere aykırıdır.' },
              { text: 'Metnin tek taraflı olduğunu fark eder, olgu ile iddiayı ayırır ve diğer tarafların/resmi kayıtların verilerini araştırırım.', ok: true, exp: 'Eleştirel okuma kaynak güvenilirliğini, tarafsızlığı ve kanıt eksikliğini sorgulamayı gerektirir.' },
              { text: 'Başlığı okuyup metnin geri kalanına bakmadan karar veririm.', ok: false, exp: 'Yalnızca başlıkla yargıya varmak yanlış yönlendirmeye açıktır.' }
            ]
          },
          eval: [
            {
              q: 'Bir meslek etiği vaka metnini eleştirel okuma yöntemiyle analiz eden bir öğrenci aşağıdakilerden hangisini yapar?',
              opts: ['Metindeki her ifadeyi sorgulamadan ezberler', 'Olgu ile kişisel yorumu ayırır, kanıtları ve farklı paydaşların etkilenme durumunu sorgular', 'Sadece metnin uzunluğunu ölçer', 'Kendi ön yargısına uyan cümleyi seçip diğerlerini atlar'],
              ans: 1,
              exp: 'Eleştirel okuma objektif kanıt değerlendirmesi ve çok yönlü analiz gerektirir.'
            },
            {
              q: 'Aşağıdakilerden hangisi bir vaka metninde "olgu" değil, "öznel görüş" örneğidir?',
              opts: ['Cihaz 14 Mayıs\'ta servise teslim edildi.', 'Faturada 2 yıl garanti süresi yazılıdır.', 'Bence bu firma dünyadaki en sorumsuz işletmedir.', 'Test raporu güç kaynağının arızalı olduğunu gösterdi.'],
              ans: 2,
              exp: '"Bence en sorumsuz..." ifadesi kanıtlanabilir bir olgu değil, kişisel bir yargıdır.'
            }
          ]
        },
        // 10
        {
          unit: 'MESLEK ETİĞİ VE AHİLİK',
          kazanim: 'Meslek etiği ve ahilik ile ilgili bir problemin olası sebeplerini ve çözüm yollarını araştırır.',
          topics: [
            '1.3. Üst Bilişsel Becerilere Göre Meslek Etiği ve Ahilik',
            '1.3.1. Meslek etiği ile ilgili problemlerin tanımlanması',
            '1.3.2. Verilen problem durumların eleştirel okuma ile analizi',
            '1.3.3. Problemin olası sebepleri ve çözüm yolları',
            '1.3.4. Probleme ilişkin çıkarımlar'
          ],
          mode: 'case',
          theory: 'Meslek etiği ihlallerinin arkasında çoğunlukla **kısa vadeli kazanç hırsı**, **denetim eksikliği**, **etik kodların bilinmemesi** ve **iletişim/eğitim yetersizliği** gibi kök nedenler yatar. Kalıcı çözüm için yalnızca anlık ceza değil; **şeffaf süreçler**, **yazılı etik kurallar**, **düzenli eğitim** ve **etik bildirim mekanizmaları** birlikte araştırılıp uygulanmalıdır.',
          points: [
            '**Kök neden analizi:** "5 Neden" tekniğiyle yüzeydeki belirtiden gerçek sebebe inilir.',
            '**Çoklu çözüm seçenekleri:** Eğitim, denetim, teşvik ve teknik önlemler bir arada değerlendirilir.',
            '**Önleyici yaklaşım:** Hata olduktan sonra cezalandırmak yerine hatayı engelleyen şeffaf sistem kurmak daha etkilidir.'
          ],
          tip: 'Bir etik soruna çözüm önerirken hem **bireysel sorumluluk** hem de **kurumsal sistem iyileştirmesi** boyutunu birlikte düşün.',
          sim: {
            scenario: 'Bir atölyede iş teslim tarihleri sürekli gecikiyor ve bazı çalışanlar durumu müşteriden gizleyip bahaneler üretiyor. Kök neden ve kalıcı çözüm yaklaşımı hangisi olmalıdır?',
            options: [
              { text: 'Gecikmelerin iş yükü/planlama kaynaklı sebebini tespit edip gerçekçi takvim, şeffaf müşteri bilgilendirmesi ve takip sistemi kurmak', ok: true, exp: 'Kök nedeni (planlama/iş yükü) çözüp şeffaf iletişim kurmak hem gecikmeleri hem etik dışı gizlemeyi bitirir.' },
              { text: 'Müşterilere daha inandırıcı bahaneler bulmak için liste hazırlamak', ok: false, exp: 'Yanıltıcı bahaneler güven kaybını büyütür ve meslek etiğine aykırıdır.' },
              { text: 'Sorunu hiç araştırmadan rastgele bir kişiyi suçlamak', ok: false, exp: 'Kök neden araştırılmadan yapılan suçlama aynı sorunun tekrarlanmasına yol açar.' }
            ]
          },
          eval: [
            {
              q: 'Bir iş yerindeki etik ihlallerin tekrarlanmasını önlemek için en etkili yaklaşım hangisidir?',
              opts: ['Sorunu gizlemek', 'Kök nedenleri araştırıp açık etik kurallar, eğitim ve şeffaf denetim mekanizmaları kurmak', 'Müşteri şikâyetlerini silmek', 'Sadece sözlü uyarı yapıp kayıt tutmamak'],
              ans: 1,
              exp: 'Sistematik kök neden analizi ve şeffaf kurumsal süreçler kalıcı etik kültür oluşturur.'
            },
            {
              q: 'Bir problemin gerçek sebebine inmek için art arda "Neden?" sorusunu sormaya dayanan analiz tekniği hangisidir?',
              opts: ['5 Neden (5 Whys) analizi', 'Rastgele tahmin', 'Kopyala-yapıştır', 'Hızlı oylama'],
              ans: 0,
              exp: '5 Neden tekniği yüzeydeki belirtilerden altta yatan kök nedene ulaşmayı sağlar.'
            }
          ]
        },
        // 11
        {
          unit: 'MESLEK ETİĞİ VE AHİLİK',
          kazanim: 'Meslek etiği ve ahilik ile ilgili probleme ilişkin çıkarımda bulunur.',
          topics: [
            '1.3. Üst Bilişsel Becerilere Göre Meslek Etiği ve Ahilik',
            '1.3.1. Meslek etiği ile ilgili problemlerin tanımlanması',
            '1.3.2. Verilen problem durumların eleştirel okuma ile analizi',
            '1.3.3. Problemin olası sebepleri ve çözüm yolları',
            '1.3.4. Probleme ilişkin çıkarımlar'
          ],
          mode: 'case',
          theory: '**Çıkarımda bulunma**, analiz edilen etik problem ve çözüm önerilerinden hareketle gelecekte benzer durumlarda yol gösterecek **genel ilke, ders ve eylem kararları** üretmektir. Kısa vadeli haksız kazançların uzun vadede itibar ve müşteri kaybına yol açtığı; dürüstlüğün ise sürdürülebilir başarının temel sermayesi olduğu en önemli mesleki çıkarımdır.',
          points: [
            '**Kanıta dayalı çıkarım:** Sonuçlar kişisel varsayımlara değil, incelenen vaka bulgularına dayanır.',
            '**Uzun vadeli etki:** Mesleki itibar yıllar içinde kazanılır, tek bir etik ihlalle hızla kaybedilebilir.',
            '**Transfer edilebilirlik:** Bir vakadan çıkarılan ilke (ör. şeffaflık) diğer meslek durumlarına da uygulanabilir.'
          ],
          tip: 'Çıkarım cümleni şu kalıpla kur: "Bu vaka gösteriyor ki ... ilkesi ihmal edildiğinde ... sonucu doğar; bu nedenle ... uygulamalıyız."',
          sim: {
            scenario: 'Kalitesiz malzeme kullanarak kısa sürede yüksek kâr eden bir işletmenin 6 ay içinde müşteri şikâyetleri yüzünden kapandığını incelediniz. Bu vakadan çıkarılacak en doğru mesleki sonuç hangisidir?',
            options: [
              { text: 'Kalite ve dürüstlükten ödün vermek kısa vadede kazanç gibi görünse de uzun vadede işletmenin itibarını ve varlığını bitirir.', ok: true, exp: 'Ahilik ve çağdaş işletmecilikte güven ve kalite, sürdürülebilir başarının vazgeçilmez temeli olarak öne çıkar.' },
              { text: 'Müşterilerin şikâyet yazmasını engellemek yeterli olurdu.', ok: false, exp: 'Şikâyeti bastırmak kalite sorununu çözmez, güven kaybını daha da hızlandırır.' },
              { text: 'Etik kurallar sadece büyük şirketler için geçerlidir.', ok: false, exp: 'Meslek etiği küçük atölyeden küresel kuruma her ölçekte geçerlidir.' }
            ]
          },
          eval: [
            {
              q: 'Etik vaka analizinde "çıkarım yapma" basamağı neyi ifade eder?',
              opts: ['Metni baştan kopyalamayı', 'Analiz bulgularından hareketle geleceğe yönelik anlamlı sonuç ve ilkelere ulaşmayı', 'Soruyu okumadan tahmin etmeyi', 'Tartışmayı yarıda bırakmayı'],
              ans: 1,
              exp: 'Çıkarım, vaka bulgularını sentezleyip gelecekte uygulanabilir mesleki derslere dönüştürmektir.'
            },
            {
              q: 'Meslek etiği ve Ahilik ilkelerine bağlı çalışan bir işletmenin uzun vadede elde edeceği en değerli kazanım hangisidir?',
              opts: ['Sürdürülebilir müşteri güveni ve güçlü mesleki itibar', 'Yalnızca tek seferlik satış', 'Denetimlerden kaçma imkânı', 'Daha az iletişim'],
              ans: 0,
              exp: 'Güven ve itibar, bir meslek insanının ve işletmenin en kalıcı rekabet avantajıdır.'
            }
          ]
        },
        // 12 (Ünite 2: İŞ SAĞLIĞI VE GÜVENLİĞİ - 16 kazanım)
        {
          unit: 'İŞ SAĞLIĞI VE GÜVENLİĞİ',
          kazanim: 'Tasarım odaklı düşünme yaklaşımının ilkelerini ve basamaklarını kullanır.',
          topics: [
            '2.1. Temel Okuryazarlık Becerilere Göre İş Sağlığı ve Güvenliği',
            '2.1.1 Tasarım odaklı düşünme yaklaşımının ilkeleri ve basamakları',
            '2.1.2 İş yerinde sağlık ve güvenliği tehdit edici unsurlar ve tehditleri giderici tedbirler'
          ],
          mode: 'case',
          theory: '**Tasarım Odaklı Düşünme (Design Thinking)**, karmaşık problemlere (örneğin atölye güvenlik risklerine) insan merkezli ve yenilikçi çözümler geliştiren 5 basamaklı bir yaklaşımdır: **Empati Kurma**, **Tanımlama**, **Fikir Üretme**, **Prototip Oluşturma** ve **Test Etme**. Süreç doğrusal değildir; testten elde edilen geri bildirimle önceki adımlara dönülüp çözüm sürekli iyileştirilir.',
          points: [
            '**5 Temel Basamak:** Empati → Tanımlama → Fikir Üretme → Prototip → Test.',
            '**İnsan merkezlilik:** Çözüm masa başında değil, atölyede çalışan kişilerin gerçek zorluklarını gözlemleyerek tasarlanır.',
            '**Hızlı prototipleme:** Düşük maliyetli taslak/model ile fikri erken aşamada denemek büyük hataları önler.'
          ],
          tip: 'Tasarım odaklı düşünmede ilk adım asla "çözüm üretmek" değildir; önce kullanıcıyı dinleyip **empati kurarak** gerçek problemi tanımlamalısın.',
          sim: {
            scenario: 'Atölyede öğrencilerin koruyucu gözlük takmayı unuttuğunu fark ettin ve Tasarım Odaklı Düşünme ile çözüm üreteceksin. İlk basamakta ne yapmalısın?',
            options: [
              { text: 'Hemen pahalı bir alarm cihazı satın alırım.', ok: false, exp: 'Kullanıcıların neden gözlük takmadığını anlamadan çözüme geçmek Design Thinking ilkelerine aykırıdır.' },
              { text: 'Öğrencilerle konuşup gözlemleyerek (Empati) gözlük takmayı neden unuttuklarını veya rahatsız oldukları noktaları anlarım.', ok: true, exp: 'Empati basamağı, gerçek ihtiyacı ve engeli keşfederek etkili çözüm tasarlamayı sağlar.' },
              { text: 'Sadece duvar yazısı asıp konuyu kapatırım.', ok: false, exp: 'Empati, fikir üretme ve test adımları olmadan kalıcı etki sağlanamaz.' }
            ]
          },
          eval: [
            {
              q: 'Tasarım Odaklı Düşünme (Design Thinking) sürecinin beş basamağının doğru sırası hangisidir?',
              opts: ['Test → Prototip → Empati → Tanımlama → Fikir', 'Empati → Tanımlama → Fikir Üretme → Prototip → Test', 'Fikir → Test → Empati → Satış → Üretim', 'Tanımlama → Satış → Test → Empati → Prototip'],
              ans: 1,
              exp: 'Süreç Empati ile başlar; problemi Tanımlama, Fikir Üretme, Prototip ve Test basamaklarıyla ilerler.'
            },
            {
              q: 'Tasarım odaklı düşünmede "Prototip" basamağının temel amacı nedir?',
              opts: ['Ürünü nihai seri üretime hemen sokmak', 'Fikri hızlı ve düşük maliyetle somutlaştırıp kullanıcılarla test edilebilir hâle getirmek', 'Empati adımını iptal etmek', 'Sadece reklam afişi çizmek'],
              ans: 1,
              exp: 'Prototip, çözümün güçlü ve zayıf yönlerini erken ve ucuz biçimde görmeyi sağlar.'
            },
            {
              q: 'Tasarım Odaklı Düşünme sürecinin "doğrusal olmayan (yinelemeli)" bir yapıya sahip olması ne anlama gelir?',
              opts: [
                'Test aşamasında elde edilen geri bildirimlere göre yeniden tanımlama, fikir üretme veya prototip adımlarına dönülüp çözüm sürekli iyileştirilebilir.',
                'Basamaklardan hiçbiri uygulanmadan doğrudan satış yapılır.',
                'Empati aşaması her zaman en sona bırakılır.',
                'İlk prototip hiçbir değişiklik yapılmadan dondurulur.'
              ],
              ans: 0,
              exp: 'Design Thinking yinelemeli (iteratif) bir döngüdür; test bulguları önceki aşamalara dönerek tasarımı olgunlaştırmayı sağlar.'
            }
          ]
        },
        // 13
        {
          unit: 'İŞ SAĞLIĞI VE GÜVENLİĞİ',
          kazanim: 'İş yerinde sağlık ve güvenliği tehdit eden unsurları ve giderici tedbirleri açıklar.',
          topics: [
            '2.1. Temel Okuryazarlık Becerilere Göre İş Sağlığı ve Güvenliği',
            '2.1.1 Tasarım odaklı düşünme yaklaşımının ilkeleri ve basamakları',
            '2.1.2 İş yerinde sağlık ve güvenliği tehdit edici unsurlar ve tehditleri giderici tedbirler'
          ],
          mode: 'case',
          theory: 'Türkiye\'de çalışma hayatında güvenlik standartları **6331 sayılı İş Sağlığı ve Güvenliği Kanunu** ile güvence altına alınmıştır. İş yerleri yaptıkları işe göre **az tehlikeli** (ör. yazılım ve bilişim ofisleri), **tehlikeli** ve **çok tehlikeli** sınıflara ayrılır. **6331 sayılı Kanun** uyarınca işveren; **risk değerlendirmesi** yapmak, çalışanlara düzenli **İSG eğitimi** ve **sağlık gözetimi** sağlamak ve gereken **KKD\'yi (Kişisel Koruyucu Donanım)** **ücretsiz** temin etmekle yükümlüdür; çalışanlar ise talimatlara uymak, KKD kullanmak ve tehlikeyi derhâl bildirmekle sorumludur. Fiziksel, kimyasal, biyolojik, ergonomik ve psikososyal riskler kontrol hiyerarşisiyle kaynağından başlanarak giderilir.',
          points: [
            '**6331 Sayılı İSG Kanunu (İşveren Yükümlülükleri):** Risk değerlendirmesi yapmak, İSG eğitimi ve sağlık gözetimi sağlamak, KKD\'yi çalışanlara **ücretsiz** temin etmek ve acil durum planı hazırlamak.',
            '**Çalışan Yükümlülükleri & Tehlike Sınıfları:** Çalışanlar İSG talimatlarına uymak, KKD kullanmak ve tehlikeyi bildirmekle yükümlüdür; iş yerleri **az tehlikeli**, **tehlikeli** ve **çok tehlikeli** olarak sınıflandırılır.',
            '**Tehlike vs Risk (Bilişim Atölyesi):** Yıpranmış priz veya açık kablo *tehlikedir*; birinin basıp elektrik çarpmasına uğrama olasılığı ve şiddeti *risktir*.',
            '**Risk Kontrol Hiyerarşisi:** 1) Kaynağında yok etme → 2) İkame → 3) Mühendislik önlemi → 4) İdari önlem → 5) KKD (son savunma hattı).'
          ],
          tip: 'Çoklu prizleri birbirine zincirleme bağlamak (papatya dizilimi) aşırı ısınma ve yangın tehlikesi doğurur; asla yapma!',
          sim: {
            scenario: 'Bilişim laboratuvarının yürüme koridorundan geçen gevşek bir uzatma kablosu ve yıpranmış bir fiş gördün. İSG açısından en doğru önlem hangisidir?',
            options: [
              { text: 'Üzerinden atlayarak geçmeye devam ederim.', ok: false, exp: 'Gevşek ve yıpranmış kablo hem takılıp düşme hem de elektrik çarpması/yangın riski taşır.' },
              { text: 'Enerjiyi kesip yetkili öğretmene bildirir, yıpranmış kablonun değişmesini ve kablo kanalıyla güvenli hat çekilmesini sağlarım.', ok: true, exp: 'Tehlikeyi kaynağında gidermek (hasarlı kabloyu değiştirmek ve kanala almak) en etkili İSG tedbiridir.' },
              { text: 'Yıpranmış yeri kâğıt bantla sarıp kullanırım.', ok: false, exp: 'Kâğıt bant elektrik yalıtımı sağlamaz ve tehlikeyi gizler.' }
            ]
          },
          eval: [
            {
              q: 'İş Sağlığı ve Güvenliği (İSG) risk kontrol hiyerarşisinde en öncelikli ve en etkili adım hangisidir?',
              opts: ['Sadece uyarı levhası asmak', 'Tehlikeyi kaynağında tamamen ortadan kaldırmak', 'Kaza olduktan sonra rapor tutmak', 'Yalnızca eldiven dağıtmak'],
              ans: 1,
              exp: 'Risk kontrolünde ilk tercih tehlikeyi kaynağında yok etmek, KKD ise destekleyici son savunma hattıdır.'
            },
            {
              q: 'Bilişim atölyesinde elektrik kaçağı durumunda devreyi milisaniyeler içinde keserek insan hayatını koruyan güvenlik elemanı hangisidir?',
              opts: ['Kaçak akım rölesi (RCD) ve topraklama hattı', 'Uzatma kablosu', 'HDMI çoklayıcı', 'Ekran koruyucu'],
              ans: 0,
              exp: 'Topraklama ve 30 mA kaçak akım rölesi elektrik çarpmalarına karşı hayati koruma sağlar.'
            },
            {
              q: '6331 sayılı İş Sağlığı ve Güvenliği Kanunu\'na göre iş yerlerinin tehlike sınıfları ve Kişisel Koruyucu Donanım (KKD) temini konusunda aşağıdakilerden hangisi DOĞRUDUR?',
              opts: [
                'İş yerleri az tehlikeli, tehlikeli ve çok tehlikeli olarak sınıflandırılır; KKD işveren tarafından çalışanlara ücretsiz sağlanır.',
                'KKD bedeli her zaman çalışanın maaşından kesilir.',
                'Yalnızca çok tehlikeli iş yerlerinde risk değerlendirmesi yapılır.',
                'Çalışanların tehlikeyi bildirme yükümlülüğü yoktur.'
              ],
              ans: 0,
              exp: '6331 sayılı Kanun tüm tehlike sınıflarında risk değerlendirmesini zorunlu kılar ve gerekli KKD\'lerin işverence ücretsiz temin edilmesini hükme bağlar.'
            }
          ]
        },
        // 14
        {
          unit: 'İŞ SAĞLIĞI VE GÜVENLİĞİ',
          kazanim: 'İş yerinde ortaya çıkabilecek kaza, yaralanma ve yangınlara karşı alınması gereken tedbirleri açıklar.',
          topics: [
            '2.1.3. İş yerinde ortaya çıkan kaza, yaralanma ve yangınlar',
            '2.1.4. Kaza, yaralanma ve yangınlara karşı alınması gereken tedbirler',
            '2.1.5. Meslek hastalıklarının sebepleri',
            '2.1.6. Meslek hastalıklara karşı alınması gereken tedbirler'
          ],
          mode: 'case',
          theory: 'İş kazalarının büyük çoğunluğu **güvensiz durumlar** (arızalı cihaz, yalıtımsız kablo, kaygan zemin) ve **güvensiz davranışların** (koruyucu kullanmama, acelecilik) birleşmesiyle ortaya çıkar. **6331 sayılı İş Sağlığı ve Güvenliği Kanunu** kapsamında her iş yerinde acil durum planı, yangınla mücadele ve ilk yardım ekipleri oluşturulur; çalışanlar ciddi ve yakın tehlike anında işi durdurup güvenli alana çekilme ve durumu bildirme hakkına sahiptir. **Yangın güvenliğinde** özellikle **elektrik ve bilişim cihazı yangınlarında** asla su kullanılmaz; önce enerji kesilir ve **`CO2` (Karbondioksit)** veya **Kuru Kimyevi Toz (KKT)** söndürücü kullanılır.',
          points: [
            '**Elektrik Yangını Kuralı:** Su elektriği ilettiği için elektrik kaynaklı yangına kesinlikle su sıkılmaz; **`CO2`** söndürücü devre kartlarına da en az zarar verir.',
            '**6331 Sayılı Kanun & Acil Durum:** İşveren acil durum planı, tatbikat, eğitim ve yangın/ilk yardım organizasyonunu sağlamakla; çalışan da talimatlara uyup tehlikeyi anında bildirmekle yükümlüdür.',
            '**Tahliye ve 112:** Acil çıkış kapıları asla kilitli veya eşyayla kapalı tutulmaz; toplanma alanı ve **112 Acil** numarası herkesçe bilinir.',
            '**Elektrik Çarpmasında İlk Adım:** Yaralıya çıplak elle dokunulmaz; önce ana şalter/sigortadan elektrik akımı kesilir.'
          ],
          tip: 'Yangın tüpü kullanımını **P-A-S-S** ile hatırla: Pimi çek, Alevin tabanına yönelt, Sık, Süpürerek söndür.',
          sim: {
            scenario: 'Atölyede bir güç kaynağından duman ve küçük alev çıktığını gördün. İlk yapman gereken güvenli müdahale sırası hangisidir?',
            options: [
              { text: 'Hemen bir kova su bulup kasanın üzerine dökerim.', ok: false, exp: 'Elektrikli cihaza su dökmek ölümcül elektrik çarpmasına ve kısa devrenin büyümesine yol açar!' },
              { text: 'Acil elektrik kesme butonundan/şalterden enerjiyi keser, çevreyi uyarır, güvenli ise CO2 söndürücü ile müdahale edip 112/yetkilileri haberdar ederim.', ok: true, exp: 'Önce elektriği kesmek, can güvenliğini korumak ve elektrik yangınına uygun CO2 tüpü kullanmak doğru protokoldür.' },
              { text: 'Pencereleri sonuna kadar açıp kasanın kapağını sökerim.', ok: false, exp: 'Hava akımını artırmak yangını körükler; enerji kesilmeden cihaza dokunmak tehlikelidir.' }
            ]
          },
          eval: [
            {
              q: 'Bilgisayar laboratuvarında veya sunucu odasında çıkan elektrik kaynaklı yangınlarda kullanılması en uygun söndürücü türü hangisidir?',
              opts: ['Su', 'Karbondioksit (CO2) yangın söndürücü', 'Köpüklü su', 'Islak bez'],
              ans: 1,
              exp: 'CO2 elektriği iletmez, oksijeni keserek söndürür ve elektronik devrelerde kalıntı bırakmaz.'
            },
            {
              q: 'Elektrik akımına kapılmış bir kişiyi kurtarırken ilk yapılması gereken işlem nedir?',
              opts: ['Çıplak elle kolundan çekmek', 'Önce ana şalterden/sigortadan elektrik akımını kesmek', 'Üzerine su dökmek', 'Hemen koşmaya zorlamak'],
              ans: 1,
              exp: 'Elektrik kesilmeden temas etmek kurtarıcının da akıma kapılmasına neden olur.'
            },
            {
              q: 'Yangın tüpü kullanım adımlarını özetleyen P-A-S-S kuralının doğru açılımı hangisidir?',
              opts: [
                'Pimi çek – Alevin tabanına yönelt – Sık – Süpürerek söndür',
                'Pencereyi aç – Alevin üstüne su dök – Saklan – Sessiz kal',
                'Prizleri tak – Alarmı kapat – Sürükle – Soğut',
                'Planla – Anlat – Sakla – Sun'
              ],
              ans: 0,
              exp: 'P-A-S-S tekniği (Pull, Aim, Squeeze, Sweep) yangın söndürme cihazının doğru ve etkili kullanılmasını sağlar.'
            }
          ]
        },
        // 15
        {
          unit: 'İŞ SAĞLIĞI VE GÜVENLİĞİ',
          kazanim: 'Meslek hastalıklarının sebeplerini, alınması gereken önlemleri açıklar.',
          topics: [
            '2.1.3. İş yerinde ortaya çıkan kaza, yaralanma ve yangınlar',
            '2.1.4. Kaza, yaralanma ve yangınlara karşı alınması gereken tedbirler',
            '2.1.5. Meslek hastalıklarının sebepleri',
            '2.1.6. Meslek hastalıklara karşı alınması gereken tedbirler'
          ],
          mode: 'case',
          theory: '**Meslek hastalığı**, çalışanın yürüttüğü işin niteliği veya çalışma koşullarının tekrarlayan etkisiyle zaman içinde ortaya çıkan sağlık sorunudur (iş kazası ani, meslek hastalığı ise süreç içinde gelişir). Bilişim çalışanlarında **karpal tünel sendromu (bilek sıkışması)**, **boyun-bel fıtığı** ve **dijital göz yorgunluğu** en sık görülen mesleki rahatsızlıklardır; doğru **ergonomi** ve düzenli molalarla tamamen önlenebilir.',
          points: [
            '**Ekran ergonomisi:** Monitörün üst kenarı göz hizasında, kol boyu (~50–70 cm) mesafede ve parlamasız olmalıdır.',
            '**20-20-20 kuralı:** Her 20 dakikada bir 20 saniye boyunca 6 metre (20 fit) uzağa bakarak göz kasları dinlendirilir.',
            '**Duruş ve bilek:** Sırt destekli dik oturma, ayaklar yere tam basılı, dirsekler ~90° ve bilekler nötr düz konumda tutulmalıdır.'
          ],
          tip: 'Her 45–50 dakikalık bilgisayar çalışmasının ardından 5 dakika ayağa kalkıp omuz, boyun ve bilek esnetmesi yapmak uzun vadeli sakatlanmaları önler.',
          sim: {
            scenario: 'Günde 6 saat kod yazan bir yazılımcı bileklerinde uyuşma, boynunda ağrı ve göz yanması yaşıyor. Meslek hastalığını önlemek için en etkili önlem paketi hangisidir?',
            options: [
              { text: 'Ekranı göz hizasına almak, ergonomik koltuk/bilek desteği kullanmak ve 20-20-20 kuralıyla düzenli hareket molaları vermek', ok: true, exp: 'Ergonomik çalışma düzeni ve düzenli dinlenme molaları kas-iskelet ve göz rahatsızlıklarını kökten önler.' },
              { text: 'Mola vermeden daha hızlı yazıp işi erken bitirmek', ok: false, exp: 'Molasız ve kötü duruşla çalışmak karpal tünel ve boyun rahatsızlıklarını hızlandırır.' },
              { text: 'Sadece oda ışığını tamamen kapatıp karanlıkta çalışmak', ok: false, exp: 'Tam karanlıkta parlak ekrana bakmak göz yorgunluğunu daha da artırır.' }
            ]
          },
          eval: [
            {
              q: 'İş kazası ile meslek hastalığı arasındaki en temel fark nedir?',
              opts: ['İş kazası anlık bir olay sonucu oluşur; meslek hastalığı çalışma koşullarının tekrarlanan etkisiyle zaman içinde gelişir', 'İkisi arasında hiçbir fark yoktur', 'Meslek hastalığı sadece hafta sonu olur', 'İş kazası sadece yazılım hatasıdır'],
              ans: 0,
              exp: 'Meslek hastalıkları maruziyetin sürekliliği sonucu zamanla ortaya çıkar ve periyodik muayene/ergonomi ile önlenir.'
            },
            {
              q: 'Uzun süre yanlış bilek açısıyla klavye ve fare kullanan bilişim çalışanlarında sık görülen sinir sıkışması rahatsızlığı hangisidir?',
              opts: ['Karpal tünel sendromu', 'Soğuk algınlığı', 'Güneş çarpması', 'Alerji'],
              ans: 0,
              exp: 'Bileğin sürekli bükülü veya masa kenarına baskılı kalması median siniri sıkıştırarak karpal tünel sendromuna yol açar.'
            },
            {
              q: 'Uzun süre bilgisayar ekranı başında çalışan bilişim öğrencilerinin göz sağlığını korumak için önerilen "20-20-20 kuralı" neyi ifade eder?',
              opts: [
                'Her 20 dakikada bir, 20 saniye boyunca 20 fit (~6 metre) uzağa bakarak göz kaslarını dinlendirmeyi',
                'Günde 20 saat kesintisiz ekran başında kalmayı',
                'Monitörü göze 20 santimetre mesafede tutmayı',
                'Ekran parlaklığını her 20 dakikada %20 artırmayı'
              ],
              ans: 0,
              exp: '20-20-20 kuralı yakın odaklanma nedeniyle yorulan göz kaslarını gevşetir ve göz kırpma sıklığını düzenler.'
            }
          ]
        },
        // 16
        {
          unit: 'İŞ SAĞLIĞI VE GÜVENLİĞİ',
          kazanim: 'Bireysel olarak İSG ile ilgili fikirlerini planlayarak kendi öğrenmesinin sorumluluğunu alır.',
          topics: [
            '2.2. Sosyoduygusal Becerilere Göre İş Sağlığı ve Güvenliği',
            '2.2.1. İSG ile ilgili önlem ve tedbirleri artırmak için senaryo oluşturma ve öneri geliştirme',
            '2.2.2. İSG ile ilgili grup çalışmaları'
          ],
          mode: 'case',
          theory: 'Kalıcı bir İSG kültürü yalnızca dışarıdan gelen denetimlerle veya uyarı levhalarıyla değil, her bireyin **öz düzenleme** ve **kendi öğrenme sorumluluğunu** üstlenmesiyle yerleşir. Bilişim atölyesinde çalışma masasına oturmadan önce kablo, topraklı priz, havalandırma ve koltuk ergonomisini kontrol etmek; 3B yazıcı, havya veya güç kaynağı gibi cihazları kullanmadan önce kullanım kılavuzunu ve güvenlik talimatlarını araştırmak ve güncel İSG kurallarını kendi günlük alışkanlığı hâline getirmek proaktif güvenlik bilincinin somut göstergesidir.',
          points: [
            '**Öz Denetim Listesi:** Çalışmaya başlamadan önce kablo, priz, havalandırma ve ekran/oturma ergonomisi kontrolünü rutin hâline getirmek.',
            '**Öğrenme Sorumluluğu:** İlk kez kullanılacak bir alet veya makineyi açmadan önce kullanım kılavuzunu ve güvenlik şartlarını incelemek.',
            '**Kişisel Planlama:** İSG iyileştirme fikirlerini net hedef, takvim ve ölçülebilir kontrol adımlarına dönüştürmek.',
            '**İçselleştirilmiş Güvenlik:** Denetim veya öğretmen gözetimi yokken de aynı güvenlik disiplinini sürdürmek.'
          ],
          tip: 'Yeni bir laboratuvar cihazını (3B yazıcı, havya, güç kaynağı) çalıştırmadan önce kendine 30 saniyelik "Güvenlik Ön Kontrolü" yapma alışkanlığı kazandır.',
          sim: {
            scenario: 'Atölyede ilk kez kullanacağın bir lehim istasyonu için İSG açısından kendi öğrenme sorumluluğunu nasıl yerine getirirsin?',
            options: [
              { text: 'Deneme-yanılmayla düğmelere basıp ısınmasını beklerim.', ok: false, exp: 'Tanınmayan ısıtıcı ekipmanı talimatsız kullanmak yanık ve yangın riski yaratır.' },
              { text: 'Kullanım kılavuzunu inceler, duman emici/sehpa/gözlük gereksinimlerini planlar ve öğretmen onayıyla güvenli kurulum yaparım.', ok: true, exp: 'Ön hazırlık, bilgi edinme ve güvenlik planlaması bireysel öğrenme sorumluluğunun temelidir.' },
              { text: 'Nasıl olsa bir arkadaşım biliyordur diyerek hiç ilgilenmem.', ok: false, exp: 'Kendi güvenliğini tamamen başkasına bırakmak sorumluluk bilinciyle bağdaşmaz.' }
            ]
          },
          eval: [
            {
              q: 'Bir öğrencinin İSG konusunda kendi öğrenmesinin sorumluluğunu alması aşağıdakilerden hangisiyle en iyi gösterilir?',
              opts: ['Sadece sınav gecesi başlıkları ezberlemek', 'Çalışma alanındaki riskleri kendi planıyla belirleyip güvenli kullanım kurallarını araştırarak uygulamak', 'Güvenlik talimatlarını okumadan cihaz açmak', 'Kuralları sadece öğretmen bakarken uygulamak'],
              ans: 1,
              exp: 'Kişisel planlama ve bilinçli uygulama öz düzenlemeli İSG öğrenmesinin göstergesidir.'
            },
            {
              q: 'Atölyede yeni bir cihazla çalışmadan önce yapılması gereken en sorumlu bireysel davranış hangisidir?',
              opts: ['Kullanım kılavuzu ve güvenlik talimatlarını okuyup koruyucu tedbirleri hazırlamak', 'Cihazı son güçte test etmek', 'Uyarı etiketlerini sökmek', 'Güç kablosunu ıslak elle kontrol etmek'],
              ans: 0,
              exp: 'Ön araştırma ve güvenlik hazırlığı kazaların oluşmadan engellenmesini sağlar.'
            }
          ]
        },
        // 17
        {
          unit: 'İŞ SAĞLIĞI VE GÜVENLİĞİ',
          kazanim: 'İSG ile ilgili yapılan grup çalışmasında kendini yazılı ve sözlü ifade eder.',
          topics: [
            '2.2. Sosyoduygusal Becerilere Göre İş Sağlığı ve Güvenliği',
            '2.2.1. İSG ile ilgili önlem ve tedbirleri artırmak için senaryo oluşturma ve öneri geliştirme',
            '2.2.2. İSG ile ilgili grup çalışmaları'
          ],
          mode: 'case',
          theory: 'İş sağlığı ve güvenliği alanında net, hızlı ve yanlış anlaşılmaya yer bırakmayan iletişim doğrudan **hayat kurtarır**. Grup çalışmalarında hazırlanan atölye risk değerlendirme raporlarının, cihaz kullanım yönergelerinin ve acil durum tahliye talimatlarının hem **yazılı** (kısa maddeli, standart İSG renk ve piktogramlarıyla görselleştirilmiş) hem de **sözlü** (panik yaratmayan, sakin, konum ve tehlike türünü açıkça bildiren) biçimde ifade edilmesi gerekir. Örneğin bir 3B yazıcı veya lehim tezgâhı için hazırlanan görsel güvenlik kartı herkesin doğru davranışı saniyeler içinde kavramasını sağlar.',
          points: [
            '**Eylem Odaklı Talimat Dili:** Uzun paragraflar yerine numaralı net adımlar ("1. Şalteri kapat, 2. Alanı tahliye et, 3. 112\'yi ara") kullanılır.',
            '**Standart İSG Renk Kodları:** Kırmızı (yasak/yangın ekipmanı), Sarı (tehlike uyarısı), Mavi (zorunlu KKD), Yeşil (acil çıkış/ilk yardım).',
            '**Sözlü Risk Bildirimi:** Bir arıza veya tehlike bildirilirken yer, tehlikenin türü, etkilenen alan ve aciliyet düzeyi sakin bir dille aktarılır.',
            '**Görsel ve Yazılı Uyum:** Bilişim atölyesi panolarında metinler uluslararası güvenlik simgeleriyle desteklenerek okunabilirlik artırılır.'
          ],
          tip: 'İSG uyarı metinlerinde ne yapılmaması gerektiği kadar **ne yapılması gerektiğini** de kısa ve somut ifadeyle yaz.',
          sim: {
            scenario: 'Grup çalışmanızda atölye girişine asılacak 3B yazıcı güvenlik yönergesini yazıyorsun. En etkili yazılı ifade biçimi hangisidir?',
            options: [
              { text: 'İki sayfalık küçük puntolu düz metin', ok: false, exp: 'Uzun ve yoğun metinler atölye ortamında okunmaz ve acil anda işe yaramaz.' },
              { text: 'Kısa maddeler, İSG uyarı simgeleri ("Sıcak Yüzey 200°C", "Hareketli Parçaya Dokunma") ve acil durdurma adımları', ok: true, exp: 'Kısa, görsel destekli ve eylem odaklı talimatlar güvenlik farkındalığını en üst düzeye çıkarır.' },
              { text: 'Sadece "Dikkatli olunuz" yazan tek bir cümle', ok: false, exp: 'Belirsiz uyarılar hangi tehlikeye karşı ne önlem alınacağını göstermez.' }
            ]
          },
          eval: [
            {
              q: 'İSG güvenlik işaretlerinde **yeşil** zemin rengi standart olarak neyi ifade eder?',
              opts: ['Yangın söndürme ekipmanı', 'Acil çıkış, kaçış yolu ve ilk yardım', 'Yasaklayıcı kural', 'Yüksek voltaj uyarısı'],
              ans: 1,
              exp: 'Yeşil güvenli durum, acil çıkış kapıları ve ilk yardım noktalarını belirtir.'
            },
            {
              q: 'Bir güvenlik riskini ekip arkadaşlarına veya sorumlu kişiye sözlü bildirirken hangisi en doğru iletişimdir?',
              opts: ['Konum, tehlikenin türü ve aciliyetini net ve sakin bir dille aktarmak', 'Bağırarak panik oluşturmak', 'Konuyu dolaylı şakalarla geçiştirmek', 'Detay vermeden sadece "sorun var" demek'],
              ans: 0,
              exp: 'Açık, sakin ve somut bilgi hızlı ve doğru müdahale yapılmasını sağlar.'
            }
          ]
        },
        // 18
        {
          unit: 'İŞ SAĞLIĞI VE GÜVENLİĞİ',
          kazanim: 'İSG ile ilgili yapılan grup çalışmasında arkadaşları ile iş birliği içinde çalışır.',
          topics: [
            '2.2.3. İSG ile ilgili grup çalışmaları ve iş birlikleri',
            '2.2.4. İSG ile ilgili senaryo çerçevesinde güçlü ve zayıf yönlerinin tespiti'
          ],
          mode: 'case',
          theory: 'İş sağlığı ve güvenliği tek bir kişinin çabasıyla değil, çalışma ortamındaki tüm bireylerin **ekip hâlinde koordinasyonu ve karşılıklı sorumluluk bilinciyle** sağlanır. Atölye risk taramalarında, yangın veya deprem tahliye tatbikatlarında ve güvenlik senaryo çalışmalarında açık görev paylaşımı yapmak (ör. elektrik/kablo gözlemcisi, ergonomi denetçisi, kayıt sorumlusu, tahliye destekçisi) bireysel kör noktaları kapatır ve acil anlarda karmaşayı önleyerek hızlı tepki verilmesini sağlar.',
          points: [
            '**Kolektif Gözlem Gücü:** Tek kişinin gözden kaçırdığı gevşek kablo, tıkanmış acil çıkış veya aşırı yüklenmiş prizi takım arkadaşı fark edebilir.',
            '**Acil Durum Rolleri:** Tahliye yönlendirmesi, sınıf yoklaması ve yardım bildirimi görevlerinin önceden paylaşılması paniği engeller.',
            '**Yapıcı Uyarma Kültürü:** Koruyucu gözlük veya antistatik bileklik kullanmayı unutan arkadaşı kırıcı olmadan uyarmak gerçek iş birliğidir.',
            '**Ortak Güvenlik Sorumluluğu:** Atölyedeki tek bir güvenlik ihmali yalnızca o kişiyi değil tüm ekibi ve ekipmanları riske atar.'
          ],
          tip: 'Güvenlikte "Bana dokunmayan yılan bin yaşasın" yaklaşımı olmaz; atölyedeki tek bir ihmal tüm ekibi riske atar.',
          sim: {
            scenario: 'Okulunuzda 4 kişilik ekiple atölye İSG risk taraması yapacaksınız. En verimli iş birliği planı hangisidir?',
            options: [
              { text: 'Elektrik, ergonomi, yangın/tahliye ve düzen-temizlik alanlarını ekip üyeleri arasında paylaştırıp bulguları ortak raporda birleştirmek', ok: true, exp: 'Alan bazlı görev paylaşımı ve ortak sentez hiçbir riskin atlanmamasını sağlar.' },
              { text: 'Dört kişi aynı masanın başında oturup tahminle form doldurmak', ok: false, exp: 'Saha gözlemi yapmadan masa başında doldurulan formlar gerçek tehlikeleri yakalayamaz.' },
              { text: 'Tüm işi tek bir arkadaşa bırakıp diğerlerinin beklemesi', ok: false, exp: 'Dengesiz iş yükü hem adaletsizdir hem de tek bakış açısıyla hata riskini artırır.' }
            ]
          },
          eval: [
            {
              q: 'Bir atölyede arkadaşının koruyucu ekipman olmadan riskli bir işlem yaptığını gören çalışanın iş birliği ruhuna uygun tepkisi ne olmalıdır?',
              opts: ['Kendi işi olmadığı için görmezden gelmek', 'Nazik ve yapıcı biçimde tehlikeyi hatırlatıp güvenli donanımı temin etmesine yardımcı olmak', 'Alay ederek video çekmek', 'İş bittikten sonra şikâyet etmek'],
              ans: 1,
              exp: 'İSG kültüründe birbirini zamanında ve saygılı biçimde uyarmak kazaları önlemenin temelidir.'
            },
            {
              q: 'Acil tahliye tatbikatlarında görevlerin ekip içinde önceden paylaştırılmasının en önemli faydası nedir?',
              opts: ['Panik ve karmaşayı önleyerek herkesin güvenle toplanma alanına ulaşmasını sağlamak', 'Tatbikat süresini gereksiz uzatmak', 'Sadece tek kişinin sorumluluk alması', 'İletişimi azaltmak'],
              ans: 0,
              exp: 'Net rol paylaşımı acil durumlarda koordinasyonu ve hızı artırır.'
            }
          ]
        },
        // 19
        {
          unit: 'İŞ SAĞLIĞI VE GÜVENLİĞİ',
          kazanim: 'İSG ile ilgili bir senaryo çerçevesinde kendisinin ve grup arkadaşının güçlü ve zayıf yanlarını belirtir.',
          topics: [
            '2.2.3. İSG ile ilgili grup çalışmaları ve iş birlikleri',
            '2.2.4. İSG ile ilgili senaryo çerçevesinde güçlü ve zayıf yönlerinin tespiti'
          ],
          mode: 'case',
          theory: 'Bir İSG senaryosu, risk taraması veya acil durum tatbikatı sonrasında nesnel **öz değerlendirme** ve **akran değerlendirmesi** yapmak; hem bireyin hem de grup arkadaşlarının **güçlü yönlerini** (ör. elektrik tehlikesini hızla fark etme, soğukkanlı iletişim kurma) hem de **gelişime açık (zayıf) yönlerini** (ör. acil çıkış yönlendirmesini atlama, kayıt tutma eksikliği) somut verilerle görmesini sağlar. Gerçek bir iş kazası yaşanmadan önce eksikleri fark edip iyileştirme planına dönüştürmek profesyonel güvenlik gelişiminin temelidir.',
          points: [
            '**Öz Değerlendirme:** Kendi güçlü ve eksik güvenlik reflekslerini savunmaya geçmeden dürüstçe analiz etmek gelişimin ilk adımıdır.',
            '**Yapıcı Akran Geri Bildirimi:** Kişiliği değil davranışı hedef alarak "güçlü yön → gelişim alanı → somut öneri" yapısıyla iletilir.',
            '**Gerçekçi Değerlendirme:** Eksikleri gizleyen aşırı övgü kadar kırıcı eleştiri de güvenlik öğrenmesini engeller; denge ve nesnellik esastır.',
            '**Eylem Planına Dönüştürme:** Belirlenen her zayıf yön için bir sonraki atölye uygulamasında denenecek somut bir iyileştirme adımı yazılır.'
          ],
          tip: 'Akran değerlendirmesinde kişilik özelliklerini değil ("dalgınsın"), yalnızca senaryodaki somut davranışı ("elektrik şalterini kontrol etmeyi atladın") belirt.',
          sim: {
            scenario: 'İSG tatbikat senaryosunda arkadaşın elektrik tehlikesini çok hızlı fark etti ancak acil çıkış yönlendirmesini söylemeyi unuttu. Ona nasıl geri bildirim verirsin?',
            options: [
              { text: '"Sen bu konuda hiç başarılı değilsin, her şeyi unuttun." derim.', ok: false, exp: 'Genelleme ve kırıcı dil öğrenme motivasyonunu yok eder.' },
              { text: '"Elektrik riskini anında tespit etmen çok güçlüydü; bir sonraki senaryoda acil çıkış yönlendirmesini de kontrol listemize ekleyip birlikte pekiştirelim." derim.', ok: true, exp: 'Hem güçlü yönü takdir eden hem de gelişim alanına somut öneri sunan yapıcı değerlendirme en etkili yöntemdir.' },
              { text: 'Gelişim alanını hiç söylemem, "her şey mükemmeldi" derim.', ok: false, exp: 'Gerçekçi olmayan övgü, kritik bir güvenlik eksiğinin düzeltilmesini engeller.' }
            ]
          },
          eval: [
            {
              q: 'Bir İSG senaryosu sonrası öz ve akran değerlendirmesi yapılmasının temel amacı nedir?',
              opts: ['Başarısız kişileri cezalandırmak', 'Güçlü yönleri pekiştirmek ve zayıf yönleri gerçek bir kaza yaşanmadan geliştirmek', 'Grup arkadaşları arasında rekabet çıkarmak', 'Sadece puan kırmak'],
              ans: 1,
              exp: 'Değerlendirme, güvenlik reflekslerini ve takım uyumunu sürekli iyileştirmeyi hedefler.'
            },
            {
              q: 'Yapıcı akran geri bildiriminde aşağıdakilerden hangisi DOĞRU bir yaklaşımdır?',
              opts: ['Kişiliği yargılamak yerine somut gözleme dayalı gelişim önerisi sunmak', 'Başkalarının önünde küçük düşürmek', 'Sadece olumsuzlukları sıralamak', 'Gözlem yapmadan tahmin yürütmek'],
              ans: 0,
              exp: 'Somut davranışa ve çözüme odaklanan geri bildirim öğrenmeyi hızlandırır.'
            }
          ]
        },
        // 20
        {
          unit: 'İŞ SAĞLIĞI VE GÜVENLİĞİ',
          kazanim: 'İSG ile ilgili bir metindeki problem durumunu eleştirel okuma ile analiz eder.',
          topics: [
            '2.3. Üst Bilişsel Becerilere Göre İş Sağlığı ve Güvenliği',
            '2.3.1. Olası problem durumu ile ilgili metin okuma işlemi ve neden-sonuç ilişkisi yorumlama',
            '2.3.2. İSG ile ilgili problemi tasarım odaklı düşünme yöntemi ile çözülmesi',
            '2.3.3. İSG probleminin çözümü için araştırma sorusunun belirlenmesi',
            '2.3.4. İSG probleminin neden-sonuç ilişkisinin kullanılarak çözülmesi'
          ],
          mode: 'case',
          theory: 'İş kazası veya **ramak kala (near-miss)** raporlarını **eleştirel okuma** ile incelemek, yalnızca yüzeyde görünen "çalışan dikkatsizdi" açıklamasının ötesine geçip **çevre, ekipman, eğitim, bakım ve yönetim kaynaklı sistemik faktörleri** ortaya çıkarır. Örneğin bir bilişim atölyesinde öğrencinin kabloya takılıp düşmesi metnini analiz ederken aydınlatma, kablo kanalı, uyarı levhası ve yerleştirme düzeni birlikte sorgulanır; ihmal zinciri çözümlendiğinde kazanın kalıcı olarak nasıl önleneceği netleşir.',
          points: [
            '**Ramak kala (Near-miss):** Yaralanma olmadan ucuz atlatılan olaylardır; analiz edilmezse bir sonraki sefer ciddi kazaya dönüşür.',
            '**Çoklu neden:** Kazaların ardında tek bir hata değil, genelde birden fazla önlemin (eğitim, bakım, KKD) eş zamanlı aksaması vardır.',
            '**Eleştirel sorular:** "Bu kaza öncesi hangi uyarı işaretleri göz ardı edildi? Hangi mühendislik önlemi eksikti?"'
          ],
          tip: 'Bir kaza raporunu okurken "Kim suçlu?" sorusu yerine **"Sistemde ne eksikti ki bu olay yaşanabildi?"** sorusunu sor.',
          sim: {
            scenario: 'Bir atölye kaza raporunda "Öğrenci kaygan zeminde yürürken düştü" yazıyor. Eleştirel okuma yapan bir öğrenci raporda hangi eksik bilgiyi mutlaka sorgulamalıdır?',
            options: [
              { text: 'Zeminin neden kaygan olduğu, uyarı levhası konup konmadığı, temizlik prosedürü ve ayakkabı/aydınlatma koşulları', ok: true, exp: 'Kök nedenlere ulaşmak için çevresel ve yönetsel koşulları sorgulamak eleştirel analizin gereğidir.' },
              { text: 'Öğrencinin sevdiği dersin ne olduğu', ok: false, exp: 'Kaza oluşumuyla ilgisiz detaylar analizde dikkati dağıtır.' },
              { text: 'Raporun yazı tipi büyüklüğü', ok: false, exp: 'Biçimsel unsur yerine kazayı doğuran güvenlik açıklarına odaklanılmalıdır.' }
            ]
          },
          eval: [
            {
              q: 'Herhangi bir yaralanma veya hasar oluşmadan ucuz atlatılan tehlikeli olaylara İSG literatüründe ne ad verilir?',
              opts: ['Ramak kala (Near-miss) olayı', 'Meslek hastalığı', 'Yıllık izin', 'Kalite ödülü'],
              ans: 0,
              exp: 'Ramak kala olaylarının raporlanıp analiz edilmesi gelecekteki ciddi kazaları önler.'
            },
            {
              q: 'Bir İSG kaza metnini eleştirel analiz ederken yalnızca "kişi dikkatsizdi" sonucuna varmak neden yetersizdir?',
              opts: ['Çünkü eğitim eksikliği, yetersiz ekipman, kötü aydınlatma veya iş yükü gibi sistemik nedenleri gizler', 'Çünkü rapor daha kısa olur', 'Çünkü kanun yasaklar', 'Çünkü kazalar zaten önlenemez'],
              ans: 0,
              exp: 'Sistemik kök nedenler düzeltilmedikçe aynı kaza başka bir çalışanın başına da gelecektir.'
            }
          ]
        },
        // 21
        {
          unit: 'İŞ SAĞLIĞI VE GÜVENLİĞİ',
          kazanim: 'İSG ile ilgili bir problemi çözmek için tasarım odaklı düşünme yöntemlerini kullanır.',
          topics: [
            '2.3. Üst Bilişsel Becerilere Göre İş Sağlığı ve Güvenliği',
            '2.3.1. Olası problem durumu ile ilgili metin okuma işlemi ve neden-sonuç ilişkisi yorumlama',
            '2.3.2. İSG ile ilgili problemi tasarım odaklı düşünme yöntemi ile çözülmesi',
            '2.3.3. İSG probleminin çözümü için araştırma sorusunun belirlenmesi',
            '2.3.4. İSG probleminin neden-sonuç ilişkisinin kullanılarak çözülmesi'
          ],
          mode: 'case',
          theory: 'İSG problemlerini **Tasarım Odaklı Düşünme** ile çözerken geleneksel yasaklayıcı yaklaşımların ötesine geçilerek **kullanıcı dostu ve hatayı tasarım aşamasında zorlaştıran (Poka-Yoke)** önlemler üretilir. Empati görüşmeleriyle öğrencilerin veya çalışanların neden koruyucu ekipman kullanmayı atladığı anlaşılır; beyin fırtınasıyla farklı çözüm fikirleri toplanır ve düşük maliyetli hızlı prototiplerle atölyede en zahmetsiz, güvenli tasarım seçilir.',
          points: [
            '**Poka-Yoke (Hata önleme):** Yanlış kullanımı fiziksel veya görsel olarak engelleyen akıllı tasarım (ör. tek yönlü fiş/çentik).',
            '**Beyin fırtınası:** Fikir üretme aşamasında hemen eleştirmeden çok sayıda farklı çözüm önerisi toplanır.',
            '**Kullanıcı kabulü:** Çalışanın rahatça kullanabildiği güvenlik çözümleri kalıcı davranışa dönüşür.'
          ],
          tip: 'İnsanlara "daha dikkatli ol" demek yerine, güvenli davranışı **en kolay ve zahmetsiz seçenek** hâline getiren çözümler tasarla.',
          sim: {
            scenario: 'Atölyede öğrenciler kulak tıkacı/gözlük dolabı kapının çok uzağında olduğu için ekipman almayı unutuyor. Tasarım Odaklı Düşünme ile üretilebilecek en akıllı çözüm hangisidir?',
            options: [
              { text: 'Koruyucu ekipman askısını doğrudan ilgili tezgâhın/cihazın yanına, göz hizasına ve renk kodlu hatırlatıcıyla yerleştirmek', ok: true, exp: 'Kullanıcı engelini (uzaklık) ortadan kaldırarak güvenli davranışı kolaylaştırmak insan merkezli tasarımın özüdür.' },
              { text: 'Dolabı daha da uzağa kilitli odaya taşımak', ok: false, exp: 'Erişimi zorlaştırmak güvenlik ekipmanı kullanımını iyice düşürür.' },
              { text: 'Sadece uzun bir yönetmelik dağıtmak', ok: false, exp: 'Fiziksel erişim engeli sürdükçe salt metin uyarısı kalıcı çözüm üretmez.' }
            ]
          },
          eval: [
            {
              q: 'Bir güvenlik çözümünün yanlış kullanımını fiziksel tasarımla imkânsız hâle getiren hata önleme yaklaşımına ne ad verilir?',
              opts: ['Poka-Yoke', 'Rastgele denetim', 'Kopyalama', 'Arşivleme'],
              ans: 0,
              exp: 'Poka-Yoke (hata geçirmez tasarım), insan dikkatsizliğinden doğacak kazaları tasarım aşamasında engeller.'
            },
            {
              q: 'Tasarım odaklı düşünmenin "Fikir Üretme" aşamasında neden başlangıçta fikirler sertçe elenmez?',
              opts: ['Yaratıcı ve alışılmadık çözüm seçeneklerinin ortaya çıkmasını teşvik etmek için', 'Zaman kaybetmek için', 'Hiç karar vermemek için', 'Empatiyi atlamak için'],
              ans: 0,
              exp: 'Ön yargısız fikir havuzu oluşturmak yenilikçi güvenlik çözümlerinin doğmasını sağlar.'
            }
          ]
        },
        // 22
        {
          unit: 'İŞ SAĞLIĞI VE GÜVENLİĞİ',
          kazanim: 'İSG ile ilgili bir problemin çözümü için kendi araştırma sorusunu belirler.',
          topics: [
            '2.3. Üst Bilişsel Becerilere Göre İş Sağlığı ve Güvenliği',
            '2.3.1. Olası problem durumu ile ilgili metin okuma işlemi ve neden-sonuç ilişkisi yorumlama',
            '2.3.2. İSG ile ilgili problemi tasarım odaklı düşünme yöntemi ile çözülmesi',
            '2.3.3. İSG probleminin çözümü için araştırma sorusunun belirlenmesi',
            '2.3.4. İSG probleminin neden-sonuç ilişkisinin kullanılarak çözülmesi'
          ],
          mode: 'case',
          theory: 'Etkili bir İSG iyileştirmesi, doğru sorulmuş bir **araştırma sorusu** ile başlar. Nitelikli bir araştırma sorusu; yalnızca "Evet/Hayır" ile yanıtlanmayan (**açık uçlu**), belirli bir ortama ve hedef kitleye **odaklı**, sonuçları **ölçülebilir** ve yaratıcı çözüme alan açan **"Nasıl ... yapabiliriz?"** (`How Might We?`) yapısında kurulur. Örneğin "Bilişim laboratuvarında uzun süre ekran başında çalışan 9. sınıf öğrencilerinin duruş ve göz sağlığını nasıl iyileştirebiliriz?" sorusu çoklu çözüm geliştirilmesine kapı açar.',
          points: [
            '**Odaklı kapsam:** "Dünyadaki tüm kazalar nasıl biter?" çok geniştir; "Bilişim laboratuvarındaki kablo takılma riskini nasıl sıfırlayabiliriz?" ölçülebilir ve odaklıdır.',
            '**Açık uçlu yapı:** Evet/Hayır soruları yerine "Neden?" ve "Nasıl?" soruları araştırma ve tasarım kapısı açar.',
            '**Çözüm dayatmamak:** "Yeni mavi sandalye almalı mıyız?" yerine "Öğrencilerin ekran başındaki duruş ergonomisini nasıl iyileştirebiliriz?" sorulmalıdır.'
          ],
          tip: 'Tasarım odaklı araştırma sorusu yazarken şu kalıbı dene: **"[Hedef kitle] için [belirli ortamda] [sorun/riski] nasıl azaltabiliriz?"**',
          sim: {
            scenario: 'Bilişim sınıfındaki göz yorgunluğu ve duruş bozukluğu sorununu incelemek için en nitelikli araştırma sorusu hangisidir?',
            options: [
              { text: '"Göz yorgunluğu kötü müdür?"', ok: false, exp: 'Evet/Hayır yanıtlı yüzeysel sorular araştırma ve çözüm geliştirme sağlamaz.' },
              { text: '"Bilişim laboratuvarında uzun süre çalışan 9. sınıf öğrencilerinin ekran ergonomisini ve göz sağlığını nasıl iyileştirebiliriz?"', ok: true, exp: 'Hedef kitleyi, ortamı ve sorunu netleştiren açık uçlu ve çözüme yönlendiren ideal araştırma sorusudur.' },
              { text: '"Tüm bilgisayarları sınıftan kaldıralım mı?"', ok: false, exp: 'Tek bir uç çözümü dayatan kapalı uçlu bir sorudur.' }
            ]
          },
          eval: [
            {
              q: 'Nitelikli bir İSG araştırma sorusu hangi özelliğe sahip OLMALIDIR?',
              opts: ['Yalnızca "Evet" veya "Hayır" ile yanıtlanabilmeli', 'Açık uçlu, belirli bir probleme odaklı ve araştırılabilir/ölçülebilir olmalı', 'Konuyla ilgisiz olmalı', 'Tek bir çözümü baştan dayatmalı'],
              ans: 1,
              exp: 'Açık uçlu ve odaklı sorular veri toplamaya ve yaratıcı çözüm üretmeye rehberlik eder.'
            },
            {
              q: 'Tasarım Odaklı Düşünme sürecinde çözüm üretmeyi tetikleyen "How Might We?" kalıbının Türkçe karşılığı nedir?',
              opts: ['"Nasıl ... yapabiliriz?"', '"Kim suçlu?"', '"Kaç lira?"', '"Bitti mi?"'],
              ans: 0,
              exp: '"Nasıl ... yapabiliriz?" sorusu problemi fırsat alanına çevirip çoklu çözüm fikirlerini açığa çıkarır.'
            }
          ]
        },
        // 23
        {
          unit: 'İŞ SAĞLIĞI VE GÜVENLİĞİ',
          kazanim: 'İSG ile ilgili bir problemin çözümü için neden sonuç ilişkisi ile çözüm üretir.',
          topics: [
            '2.3. Üst Bilişsel Becerilere Göre İş Sağlığı ve Güvenliği',
            '2.3.1. Olası problem durumu ile ilgili metin okuma işlemi ve neden-sonuç ilişkisi yorumlama',
            '2.3.2. İSG ile ilgili problemi tasarım odaklı düşünme yöntemi ile çözülmesi',
            '2.3.3. İSG probleminin çözümü için araştırma sorusunun belirlenmesi',
            '2.3.4. İSG probleminin neden-sonuç ilişkisinin kullanılarak çözülmesi'
          ],
          mode: 'case',
          theory: 'İSG problemlerini kökten çözmek için **neden-sonuç (Balık Kılçığı / Ishikawa) diyagramı** kullanılarak kazaya veya sağlık sorununa yol açan **İnsan, Makine, Malzeme, Yöntem ve Ortam** faktörleri görselleştirilir. Her bir neden doğrudan hedeflenen önlemle eşleştirildiğinde, yalnızca belirtiyi bastırmak yerine kalıcı güvenlik iyileştirmesi elde edilir.',
          points: [
            '**Balık Kılçığı (Ishikawa):** Problemi başa, alt neden gruplarını (Ortam, Ekipman, İnsan, Yöntem) kılçıklara yerleştirir.',
            '**Doğrudan eşleşme:** "Yetersiz havalandırma (neden) → Baş ağrısı ve dikkat kaybı (sonuç) → Mekanik havalandırma/düzenli pencere arası (çözüm)".',
            '**Zincirleme etki:** Tek bir kök nedeni gidermek birden fazla ikincil riski aynı anda ortadan kaldırabilir.'
          ],
          tip: 'Neden-sonuç kurarken "Bu neden ortadan kalkarsa sorun tekrar oluşur mu?" testiyle gerçek kök nedeni doğrula.',
          sim: {
            scenario: 'Atölyede öğrencilerin öğleden sonra derslerinde sık sık baş ağrısı ve dikkat dağınıklığı yaşadığı görülüyor. Ölçümde oda CO2 seviyesinin yüksek, pencerelerin kapalı olduğu anlaşılıyor. Neden-sonuç odaklı doğru çözüm hangisidir?',
            options: [
              { text: 'Yetersiz havalandırma kök nedenini gidermek için her teneffüste çapraz havalandırma planı ve ortam hava kalitesi/havalandırma sistemi sağlamak', ok: true, exp: 'Kök neden (yüksek CO2/havasızlık) doğrudan giderildiğinde baş ağrısı ve kaza/dikkat riski ortadan kalkar.' },
              { text: 'Öğrencilere daha dikkatli olmalarını söylemekle yetinmek', ok: false, exp: 'Fiziksel ortam nedeni devam ederken yalnızca sözlü uyarı sorunu çözmez.' },
              { text: 'Ekran parlaklığını sonuna kadar açmak', ok: false, exp: 'Yüksek ekran parlaklığı havasızlık kaynaklı baş ağrısını gidermez, aksine artırır.' }
            ]
          },
          eval: [
            {
              q: 'Bir İSG probleminin insan, makine, ortam ve yöntem kaynaklı nedenlerini dallar hâlinde görselleştiren analiz aracı hangisidir?',
              opts: ['Balık Kılçığı (Ishikawa) Diyagramı', 'Pasta grafiği', 'Norm yazı cetveli', 'IP alt ağ maskesi'],
              ans: 0,
              exp: 'Ishikawa (Balık Kılçığı) diyagramı neden-sonuç ilişkilerini kategoriler hâlinde sistematik gösterir.'
            },
            {
              q: 'Neden-sonuç ilişkisi kurulmadan üretilen çözümlerin en büyük sakıncası nedir?',
              opts: ['Yalnızca geçici belirtiyi kapatıp sorunun kısa sürede tekrarlamasına yol açması', 'Her zaman en kalıcı sonucu vermesi', 'Hiç maliyet gerektirmemesi', 'Riskleri otomatik sıfırlaması'],
              ans: 0,
              exp: 'Kök neden çözülmediğinde aynı risk ve kazalar farklı zamanlarda tekrar ortaya çıkar.'
            }
          ]
        },
        // 24
        {
          unit: 'İŞ SAĞLIĞI VE GÜVENLİĞİ',
          kazanim: 'İSG ile ilgili bir problemin farklı çözüm yollarını araştırır.',
          topics: [
            '2.3.5. İSG probleminin farklı çözüm yollarının araştırılması ve tespiti',
            '2.3.6. İSG problem çözümünde kullanıla veri toplama araçları',
            '2.3.7. İSG problemin çözümü için prototip geliştirme',
            '2.3.8. Geliştirilen prototipin test edilmesi'
          ],
          mode: 'case',
          theory: 'Aynı İSG problemi için tek bir çözüme saplanmak yerine **mühendislik** (ör. karbon filtreli lehim duman emici), **idari/organizasyonel** (ör. vardiya ve bakım takvimi), **dijital/sensör tabanlı** (ör. gaz/duman uyarı sensörü) ve **eğitsel** alternatifler birlikte araştırılır. Elde edilen seçenekler **güvenlik etkinliği, uygulanabilirlik, bütçe/maliyet ve sürdürülebilirlik** ölçütlerine göre bir **karar matrisinde** puanlanarak atölye için en dengeli ve kalıcı çözüm seçilir.',
          points: [
            '**Alternatif üretimi:** En az 3 farklı yaklaşımla (ör. fiziksel düzenleme + görsel uyarı + sensörlü otomasyon) çözüm çeşitlendirilir.',
            '**Karar matrisi:** Alternatifler güvenlik etkisi, maliyet ve kullanım kolaylığı puanlarıyla nesnel kıyaslanır.',
            '**İyi uygulama taraması:** Başka okulların, sektörlerin veya İSG rehberlerinin başarılı örnekleri incelenir.'
          ],
          tip: 'En pahalı çözüm her zaman en etkili çözüm değildir; basit, dayanıklı ve herkesin kolayca uygulayacağı çözümler sahada çok daha başarılı olur.',
          sim: {
            scenario: 'Atölyede lehim yaparken oluşan dumanı önlemek için üç alternatif araştırdınız: (1) Sadece maske takmak, (2) Masaüstü karbon filtreli duman emici + pencere havalandırması, (3) Lehim yapmayı tamamen yasaklamak. Karar matrisine göre en dengeli çözüm hangisidir?',
            options: [
              { text: 'Masaüstü duman emici ve havalandırma ile dumanı kaynağında yakalayıp eğitimi güvenli sürdürmek', ok: true, exp: 'Hem dumanı kaynağında bertaraf eder hem de mesleki uygulamanın güvenle devam etmesini sağlar.' },
              { text: 'Eğitimi aksatacak şekilde tüm elektronik uygulamaları yasaklamak', ok: false, exp: 'Güvenli hale getirilebilecek temel mesleki beceriyi tamamen iptal etmek uygun değildir.' },
              { text: 'Hiç havalandırma yapmadan yalnızca basit bez maskeyle devam etmek', ok: false, exp: 'Basit bez maske lehim dumanındaki zararlı gaz ve partikülleri yeterince filtrelemez.' }
            ]
          },
          eval: [
            {
              q: 'Bir İSG problemine yönelik birden fazla çözüm alternatifini etkinlik, maliyet ve uygulanabilirlik açısından nesnel kıyaslamak için hangi araç kullanılır?',
              opts: ['Karar matrisi', 'Yazı tipi tablosu', 'Saat ayarı', 'Kısayol menüsü'],
              ans: 0,
              exp: 'Karar matrisi alternatifleri belirlenen ölçütlere göre puanlayarak en dengeli çözümü seçmeyi sağlar.'
            },
            {
              q: 'İSG çözüm araştırmasında tek bir fikirle yetinmek yerine farklı çözüm yolları üretmenin avantajı nedir?',
              opts: ['Daha güvenli, ekonomik ve sürdürülebilir en iyi seçeneği bulma olasılığını artırması', 'Karar vermeyi imkânsız kılması', 'Maliyeti her zaman artırması', 'Sadece kâğıt tüketmesi'],
              ans: 0,
              exp: 'Alternatifleri karşılaştırmak kör noktaları azaltır ve en verimli çözümü ortaya çıkarır.'
            }
          ]
        },
        // 25
        {
          unit: 'İŞ SAĞLIĞI VE GÜVENLİĞİ',
          kazanim: 'İSG ile ilgili bir problemin çözümü için farklı veri toplama araçlarından uygun olanını kullanır.',
          topics: [
            '2.3.5. İSG probleminin farklı çözüm yollarının araştırılması ve tespiti',
            '2.3.6. İSG problem çözümünde kullanıla veri toplama araçları',
            '2.3.7. İSG problemin çözümü için prototip geliştirme',
            '2.3.8. Geliştirilen prototipin test edilmesi'
          ],
          mode: 'case',
          theory: 'İSG kararları tahminlere değil **güvenilir verilere** dayanmalıdır. Amaca göre farklı **veri toplama araçları** seçilir: çok sayıda kişiden hızlı görüş almak için **anket**, derinlemesine sebep öğrenmek için **görüşme (mülakat)**, gerçek davranışları görmek için **gözlem formu/kontrol listesi**, fiziksel ortam (gürültü dB, ışık lüks, sıcaklık) için ise **ölçüm cihazları/sensörler** kullanılır.',
          points: [
            '**Gözlem & Kontrol Listesi:** İnsanların söylediği ile gerçekte yaptığı davranış arasındaki farkı yakalar.',
            '**Anket vs Görüşme:** Anket geniş kitlede sayısal veri, görüşme ise küçük grupta derin deneyim bilgisi sunar.',
            '**Fiziksel ölçüm:** Aydınlatma (lüksmetre), gürültü (desibelmetre) ve hava kalitesi sayısal standartlarla karşılaştırılır.'
          ],
          tip: 'Tek bir araç yerine **gözlem + kısa görüşme** gibi iki aracı birlikte kullanmak (veri çeşitlemesi) bulguların güvenilirliğini katlar.',
          sim: {
            scenario: 'Bilişim laboratuvarındaki aydınlatmanın monitörde parlama yapıp yapmadığını ve çalışma masalarında yeterli ışık olup olmadığını kesinleştirmek istiyorsun. En uygun veri toplama kombinasyonu hangisidir?',
            options: [
              { text: 'Lüksmetre/ışık ölçümü + farklı saatlerde sınıf gözlemi ve öğrenci kısa anketi', ok: true, exp: 'Sayısal ışık ölçümü ile kullanıcı deneyimini birleştirmek hem nesnel hem kullanıcı odaklı doğru veri verir.' },
              { text: 'Sadece dışarıdan pencereye bakıp tahmin etmek', ok: false, exp: 'Öznel tahminler standart aydınlatma (lüks) değerlerini doğrulayamaz.' },
              { text: 'Sadece geçen yılki elektrik faturasına bakmak', ok: false, exp: 'Toplam fatura masalardaki ışık dağılımı ve ekran parlaması hakkında bilgi vermez.' }
            ]
          },
          eval: [
            {
              q: 'Bir atölyede 120 öğrencinin ergonomi şikâyetlerinin yüzdesel dağılımını kısa sürede toplamak için en uygun veri toplama aracı hangisidir?',
              opts: ['Yapılandırılmış anket formu', 'Sadece tek kişiyle sohbet', 'Rastgele tahmin', 'Kablo testi'],
              ans: 0,
              exp: 'Anket, geniş kitlelerden standart ve istatistiksel olarak analiz edilebilir veri toplamak için en uygun araçtır.'
            },
            {
              q: 'Kullanıcıların beyanları yerine atölyedeki gerçek davranışlarını (ör. koruyucu gözlük kullanım sıklığını) saptamak için hangi yöntem en etkilidir?',
              opts: ['Doğrudan gözlem ve kontrol listesi', 'Yalnızca varsayım', 'Sadece broşür dağıtmak', 'Telefonla tahmin sormak'],
              ans: 0,
              exp: 'Doğrudan gözlem, gerçek ortamda sergilenen davranışları nesnel biçimde kaydetmeyi sağlar.'
            }
          ]
        },
        // 26
        {
          unit: 'İŞ SAĞLIĞI VE GÜVENLİĞİ',
          kazanim: 'İSG ile ilgili bir problemin çözümü için uygun prototipi geliştirir.',
          topics: [
            '2.3.5. İSG probleminin farklı çözüm yollarının araştırılması ve tespiti',
            '2.3.6. İSG problem çözümünde kullanıla veri toplama araçları',
            '2.3.7. İSG problemin çözümü için prototip geliştirme',
            '2.3.8. Geliştirilen prototipin test edilmesi'
          ],
          mode: 'case',
          theory: '**Prototip**, geliştirilen İSG çözüm fikrinin tam üretime geçmeden önce **hızlı, ekonomik ve somut** olarak denenebilen ilk modelidir. Problemin türüne göre prototip; karton/3B baskı bir **fiziksel parça** (ör. kablo düzenleyici aparat, priz koruyucu), bir **poster/akış şeması**, bir **Arduino/sensör devresi** ya da bir **mobil/web uyarı arayüzü taslağı** olabilir.',
          points: [
            '**Düşük maliyet, yüksek hız:** İlk prototip mükemmel olmak zorunda değildir; fikrin temel işlevini test etmeye yetmelidir.',
            '**Somutlaştırma:** Soyut bir fikir prototipe dönüştüğünde tasarım kusurları anında görünür hâle gelir.',
            '**Güvenlik önceliği:** Prototipin kendisi yeni bir keskin kenar, elektrik veya takılma riski oluşturmamalıdır.'
          ],
          tip: 'İlk prototipi yaparken çok vakit harcayıp süslemek yerine, temel güvenlik sorununu çözüp çözmediğini gösterecek en yalın modeli (MVP) oluştur.',
          sim: {
            scenario: 'Atölyede masa altından sarkan kabloları düzenleyip ayak takılmasını önleyen bir çözüm tasarladınız. En uygun ilk prototip yaklaşımı hangisidir?',
            options: [
              { text: 'Mevcut masa ölçülerine göre karton veya 3B yazıcıyla hızlı bir kablo tutucu klips prototipi üretip bir masada denemek', ok: true, exp: 'Tek masada düşük maliyetli fiziksel prototip denemek tüm sınıfa uygulamadan önce ölçü ve dayanım hatalarını görmeyi sağlar.' },
              { text: 'Hiç denemeden 30 masa için pahalı özel metal aparat siparişi vermek', ok: false, exp: 'Test edilmemiş tasarımda toplu sipariş vermek ölçü uyumsuzluğu hâlinde büyük israf doğurur.' },
              { text: 'Sadece kafadan hayal edip hiçbir model hazırlamamak', ok: false, exp: 'Somutlaştırılmayan fikirler kullanıcıyla test edilemez.' }
            ]
          },
          eval: [
            {
              q: 'Bir İSG çözüm fikri için seri uygulamaya geçmeden önce prototip geliştirmenin en büyük yararı nedir?',
              opts: ['Tasarım eksiklerini düşük maliyetle ve erken aşamada fark edip düzeltebilmek', 'Projeyi gereksiz geciktirmek', 'Maliyeti maksimuma çıkarmak', 'Test adımını gereksiz kılmak'],
              ans: 0,
              exp: 'Prototip, küçük ölçekte hızlı geri bildirim toplayarak pahalı ve tehlikeli hataları önler.'
            },
            {
              q: 'Aşağıdakilerden hangisi bir İSG prototipi örneği OLABİLİR?',
              opts: ['3B yazıcıyla basılmış priz kilidi, karton yerleşim maketi veya sensörlü sesli uyarı devresi', 'Yalnızca sözlü bir dilek', 'Hiç denenmemiş bir slogan', 'Sadece başlık sayfası'],
              ans: 0,
              exp: 'Fiziksel modeller, maketler, elektronik devreler ve dijital arayüz taslakları geçerli prototip türleridir.'
            }
          ]
        },
        // 27
        {
          unit: 'İŞ SAĞLIĞI VE GÜVENLİĞİ',
          kazanim: 'İSG ile ilgili problemin çözümü için geliştirilen prototipi test eder.',
          topics: [
            '2.3.5. İSG probleminin farklı çözüm yollarının araştırılması ve tespiti',
            '2.3.6. İSG problem çözümünde kullanıla veri toplama araçları',
            '2.3.7. İSG problemin çözümü için prototip geliştirme',
            '2.3.8. Geliştirilen prototipin test edilmesi'
          ],
          mode: 'case',
          theory: '**Prototip testi**, geliştirilen İSG çözümünün (ör. kablo düzenleyici aparat, görsel uyarı kartı veya sensörlü ikaz devresi) gerçek kullanıcılarla ve **ölçülebilir başarı ölçütleriyle** (kullanım kolaylığı, fiziksel dayanıklılık, risk azaltma oranı, tepki süresi) sınanmasıdır. Test sırasında ortaya çıkan eksikler başarısızlık değil, **yineleme (iterasyon)** ile çözümü gerçek atölye koşullarına tam uyumlu ve güvenli hâle getirmek için paha biçilmez tasarım verileridir.',
          points: [
            '**Test kriterleri:** Test öncesi "Neyi ölçeceğiz? Başarı ölçütü nedir?" soruları netleştirilir.',
            '**Gerçek kullanıcı geri bildirimi:** Prototipi tasarlayan kişi dışındaki kullanıcıların denemesi kör noktaları açığa çıkarır.',
            '**İyileştirme döngüsü:** Test sonuçları kaydedilir, eksikler giderilir ve güncellenen sürüm yeniden test edilir.'
          ],
          tip: 'Test ederken kullanıcıya "Şöyle kullanacaksın" diye yönlendirme yapma; kendi başına nasıl kullandığını izle ki tasarımın ne kadar sezgisel olduğunu gör!',
          sim: {
            scenario: 'Geliştirdiğin kablo düzenleyici klips prototipini bir masada 5 öğrenciyle test ettin; 2 öğrenci klipsin kalın güç kablosuna dar geldiğini söyledi. En doğru sonraki adım nedir?',
            options: [
              { text: 'Geri bildirimi kaydedip klips iç çapını kalın kabloya uyacak şekilde güncelleyerek 2. sürümü yeniden test etmek', ok: true, exp: 'Test bulgularıyla prototipi revize edip tekrar sınamak tasarım odaklı düşüncenin en değerli adımıdır.' },
              { text: '"Benim masamda oldu, siz yanlış takmışsınız" diyerek değişikliği reddetmek', ok: false, exp: 'Kullanıcı geri bildirimini yok saymak çözümün sahada işlevsiz kalmasına neden olur.' },
              { text: 'Projeyi tamamen çöpe atmak', ok: false, exp: 'Testte eksiklik çıkması vazgeçme değil, iyileştirme fırsatıdır.' }
            ]
          },
          eval: [
            {
              q: 'Geliştirilen bir İSG prototipinin test aşamasında tasarım kusuru tespit edilmesi ne anlama gelir?',
              opts: ['Projenin tamamen başarısız olduğu', 'Gerçek kullanıma geçmeden önce iyileştirme yapmak için değerli geri bildirim kazanıldığı', 'Test aşamasının iptal edilmesi gerektiği', 'Kullanıcıların suçlu olduğu'],
              ans: 1,
              exp: 'Testin amacı zaten eksikleri erken yakalayıp yinelemeli iyileştirme ile güvenli sonuca ulaşmaktır.'
            },
            {
              q: 'Bir prototipi gerçek kullanıcılarla test ederken neden tasarımcının sürekli müdahale etmemesi gerekir?',
              opts: ['Ürünün doğal kullanımda ne kadar anlaşılır ve pratik olduğunu nesnel gözlemleyebilmek için', 'Kullanıcıyla konuşmak yasak olduğu için', 'Testi hızla bitirmek için', 'Kayıt tutmamak için'],
              ans: 0,
              exp: 'Müdahalesiz gözlem, kullanıcıların gerçekten nerede zorlandığını objektif biçimde ortaya çıkarır.'
            }
          ]
        }
        // 28 (Ünite 3: TEKNOLOJİK GELİŞMELER VE ENDÜSTRİYEL DÖNÜŞÜM - 12 kazanım)
        ,{
          unit: 'TEKNOLOJİK GELİŞMELER VE ENDÜSTRİYEL DÖNÜŞÜM',
          kazanim: 'Teknolojik gelişmeler ve endüstriyel dönüşüm ile ilgili kavramları açıklar.',
          topics: [
            '3.1. Temel Okuryazarlık Becerilere Göre Teknolojik Gelişmeler ve Endüstriyel',
            '3.1.1. Teknolojik gelişmeler ve endüstriyel dönüşüm ile ilgili kavramlar',
            '3.1.2. Geçmişten günümüze endüstriyel değişimin ve dönüşümün tarihsel gelişimi'
          ],
          mode: 'case',
          theory: '**Bilim** doğadaki olayları açıklamayı, **teknoloji** bilimsel bilgiyi insan hayatını kolaylaştıran araç ve yöntemlere dönüştürmeyi, **inovasyon (yenilik)** ise bu çözümleri ekonomik ve toplumsal değere çevirmeyi ifade eder. **Endüstriyel dönüşüm**, üretim süreçlerinin otomasyon, dijitalleşme, **yapay zekâ**, **siber-fiziksel sistemler** ve **akıllı üretim** ilkeleriyle köklü biçimde evrilmesidir.',
          points: [
            '**İcat vs İnovasyon:** İcat daha önce olmayan bir şeyi bulmaktır; inovasyon bunu kullanılabilir ve değer üreten ürüne/sürece dönüştürür.',
            '**Otomasyon & Dijitalleşme:** Tekrarlı işlerin yazılım ve makinelerce hatasız yürütülmesiyle kalite ve hız artar.',
            '**Sürdürülebilir dönüşüm:** Modern endüstriyal dönüşüm verimlilik kadar enerji tasarrufunu ve insan odaklılığı (Endüstri 5.0) gözetir.'
          ],
          tip: 'Bir yeniliğin "inovasyon" sayılabilmesi için yalnızca ilginç bir fikir olması yetmez; gerçek bir ihtiyacı çözüp somut değer üretmesi gerekir.',
          sim: {
            scenario: 'Bir mühendis laboratuvarda yeni bir pil kimyası keşfetti ancak rafa kaldırdı; başka bir girişimci ise bunu elektrikli bisikletlere uyarlayıp herkesin kullanabileceği uzun menzilli batarya ürününe dönüştürdü. Bu ayrım hangi iki kavramı örnekler?',
            options: [
              { text: 'İlk çalışma buluş/icat, ikincisi toplumsal ve ekonomik değere dönüşen inovasyondur.', ok: true, exp: 'İcat yeni bir teknik çözüm bulmaktır; inovasyon ise o buluşu ticarileştirip hayatı kolaylaştıran ürüne dönüştürmektir.' },
              { text: 'İkisi de yalnızca pazarlama reklamıdır.', ok: false, exp: 'Her ikisi de bilimsel-teknolojik üretim süreçlerinin farklı basamaklarıdır.' },
              { text: 'İlk çalışma inovasyon, ikincisi sadece ham veridir.', ok: false, exp: 'Uygulanıp değer üreten ikinci aşama inovasyonu temsil eder.' }
            ]
          },
          eval: [
            {
              q: 'Yeni veya geliştirilmiş bir fikrin, ürünün ya da sürecin ekonomik ve toplumsal değer oluşturacak şekilde hayata geçirilmesine ne ad verilir?',
              opts: ['İnovasyon (Yenilik)', 'Geleneksel depolama', 'Bürokrasi', 'Tekrarlama'],
              ans: 0,
              exp: 'İnovasyon, özgün bir fikrin uygulamaya geçerek somut fayda ve değer üretmesidir.'
            },
            {
              q: 'Bilim ile teknoloji arasındaki ilişkiyi en doğru özetleyen ifade hangisidir?',
              opts: ['Birbirinden tamamen bağımsızdır', 'Bilim evreni ve olguları anlamaya çalışır; teknoloji bu bilgiyi pratik araç ve çözümlere dönüştürür', 'Teknoloji bilime ihtiyaç duymaz', 'İkisi de yalnızca tarihi inceler'],
              ans: 1,
              exp: 'Bilimsel keşifler teknolojik araçların temelini oluşturur; yeni teknolojiler de bilimsel araştırmaları hızlandırır.'
            }
          ]
        },
        // 29
        {
          unit: 'TEKNOLOJİK GELİŞMELER VE ENDÜSTRİYEL DÖNÜŞÜM',
          kazanim: 'Geçmişten günümüze endüstriyel değişimin ve dönüşümün tarihsel gelişimini açıklar.',
          topics: [
            '3.1. Temel Okuryazarlık Becerilere Göre Teknolojik Gelişmeler ve Endüstriyel',
            '3.1.1. Teknolojik gelişmeler ve endüstriyel dönüşüm ile ilgili kavramlar',
            '3.1.2. Geçmişten günümüze endüstriyel değişimin ve dönüşümün tarihsel gelişimi',
            '3.1.3. Ülkemizdeki ve dünyadaki teknolojik gelişmeler'
          ],
          mode: 'case',
          theory: 'İnsanlık tarihi tarım toplumundan başlayarak dört büyük sanayi evresinden geçmiştir: **Endüstri 1.0** (18. yüzyıl sonu — su ve buhar gücüyle mekanikleşme), **Endüstri 2.0** (elektrik enerjisi, iş bölümü ve seri üretim bandı), **Endüstri 3.0** (bilgisayar, yarı iletken, elektronik ve PLC otomasyonu) ve **Endüstri 4.0** (IoT, yapay zekâ, bulut bilişim, büyük veri ve siber-fiziksel akıllı fabrikalar). Günümüzde yükselen **Endüstri 5.0** yaklaşımı ise bu yüksek teknolojiyi insan-robot iş birliği, kişiselleştirme ve yeşil sürdürülebilirlikle bütünleştirir.',
          points: [
            '**Mesleklerin Dönüşümü:** Her sanayi devrimi rutin kas gücü gerektiren işleri azaltırken yazılım, veri analizi, robotik bakım ve tasarım gibi nitelikli meslekler doğurmuştur.',
            '**Üretim Esnekliği:** Endüstri 2.0\'da "herkese tek tip standart ürün" varken, Endüstri 4.0\'da sensör ve veriyle "kişiselleştirilmiş esnek seri üretim" mümkündür.',
            '**Endüstri 5.0 Vurgusu:** Teknolojik verimliliği insan merkezlilik, çevresel sürdürülebilirlik ve toplumsal dayanıklılıkla birleştirir.',
            '**Yaşam Boyu Öğrenme:** Hızlı teknolojik dönüşüm, bilişim alanında çalışanların mesleki yetkinliklerini sürekli güncel tutmasını zorunlu kılar.'
          ],
          tip: 'Sanayi devrimlerini incelerken sadece makinelerin değil, **çalışanlardan beklenen becerilerin** (kas gücü → teknik işletme → dijital/analitik yetkinlik) de nasıl değiştiğine dikkat et.',
          sim: {
            scenario: 'Tarihsel dönüşüm seminerinde "Endüstri 4.0 ile birlikte tüm meslekler bitecek, öğrenmeye gerek kalmayacak" diyen bir dinleyiciye en gerçekçi yanıt hangisidir?',
            options: [
              { text: 'Haklısınız, gelecekte insan emeğine hiç ihtiyaç kalmayacak.', ok: false, exp: 'Tarihsel veriler teknoloji değiştikçe insan rolünün yok olmadığını, daha nitelikli alanlara dönüştüğünü gösterir.' },
              { text: 'Her sanayi devrimi rutin işleri dönüştürürken yazılım, veri analizi, bakım ve tasarım gibi yeni meslekler doğurmuştur; önemli olan dijital beceriler kazanmaktır.', ok: true, exp: 'Teknolojik dönüşüm yaşam boyu öğrenme ve yeni yetkinliklerle uyum sağlayan bireyler için büyük fırsatlar sunar.' },
              { text: 'Bütün bilgisayarları kapatıp Endüstri 1.0\'a dönmeliyiz.', ok: false, exp: 'Teknolojik ilerlemeyi durdurmak yerine onu bilinçli ve insan yararına yönetmek gerekir.' }
            ]
          },
          eval: [
            {
              q: 'Endüstriyel dönüşümün tarihsel sırası (1.0 → 2.0 → 3.0 → 4.0) hangi anahtar kelimelerle doğru eşleşir?',
              opts: ['Elektrik → Buhar → Yapay Zekâ → Bilgisayar', 'Buhar → Elektrik/Seri Üretim → Bilgisayar/Otomasyon → IoT/Yapay Zekâ', 'İnternet → Buhar → Elektrik → Telgraf', 'Yapay Zekâ → Otomasyon → Elektrik → Buhar'],
              ans: 1,
              exp: '1.0 buharlı mekanikleşme, 2.0 elektrik ve seri üretim, 3.0 elektronik/bilgisayar otomasyonu, 4.0 ise akıllı siber-fiziksel sistemlerdir.'
            },
            {
              q: 'Endüstri 5.0 yaklaşımının Endüstri 4.0\'a eklediği en belirgin vurgu nedir?',
              opts: ['İnsan-makine iş birliği, çevresel sürdürülebilirlik ve toplumsal dayanıklılık', 'Buhar makinesine dönüş', 'Tamamen kâğıt tabanlı kayıt', 'İnterneti kapatmak'],
              ans: 0,
              exp: 'Endüstri 5.0 teknolojiyi insan merkezlilik ve yeşil sürdürülebilirlik ilkeleriyle bütünleştirir.'
            },
            {
              q: 'Endüstri 2.0 ile Endüstri 4.0 arasındaki üretim anlayışı farkını en iyi özetleyen ifade hangisidir?',
              opts: [
                'Endüstri 2.0 elektrikli bantlarla tek tip seri üretime, Endüstri 4.0 ise veri ve otonom sistemlerle esnek/kişiselleştirilmiş akıllı üretime dayanır.',
                'Endüstri 4.0 tamamen buhar makinesiyle çalışır.',
                'Endüstri 2.0 yapay zekâ tabanlı bulut sistemleri kullanır.',
                'İki dönem arasında üretim yöntemi bakımından fark yoktur.'
              ],
              ans: 0,
              exp: 'Endüstri 2.0 standart seri üretimi yaygınlaştırmış, Endüstri 4.0 ise IoT ve yapay zekâ sayesinde kişiselleştirilmiş ve kendi kendini optimize eden üretimi mümkün kılmıştır.'
            }
          ]
        },
        // 30
        {
          unit: 'TEKNOLOJİK GELİŞMELER VE ENDÜSTRİYEL DÖNÜŞÜM',
          kazanim: 'Ülkemizdeki ve dünyadaki teknolojik gelişmeleri (günlük tüketim malzemeleri, ulaşım, lojistik vb.) değerlendirir.',
          topics: [
            '3.1.2. Geçmişten günümüze endüstriyel değişimin ve dönüşümün tarihsel gelişimi',
            '3.1.3. Ülkemizdeki ve dünyadaki teknolojik gelişmeler'
          ],
          mode: 'case',
          theory: 'Dünyada ve Türkiye\'de teknolojik gelişmeler; **akıllı ulaşım ve elektrikli araçlar (ör. Togg, yüksek hızlı tren)**, **savunma ve havacılık teknolojileri (İHA/SİHA, yerli haberleşme uyduları)**, **yenilenebilir enerji**, **e-ticaret ve akıllı lojistik** ile günlük tüketim ürünlerini hızla dönüştürmektedir. Bu gelişmeleri **ekonomik katma değer, yerli üretim gücü, erişilebilirlik ve çevresel etki** açılarından dengeli değerlendirmek gerekir.',
          points: [
            '**Ulaşım & Mobilite:** Elektrikli araçlar, akıllı trafik sistemleri ve otonom sürüş yakıt tüketimini ve karbon salımını azaltır.',
            '**Akıllı lojistik:** Barkod/RFID, rota optimizasyonu ve otonom depolar teslimat süresini ve hataları düşürür.',
            '**Yerli Ar-Ge ekosistemi:** Teknoparklar, TÜBİTAK ve TEKNOFEST gençlerin yüksek teknolojili yerli ürünler üretmesini destekler.'
          ],
          tip: 'Yeni bir teknolojiyi değerlendirirken tek boyutlu bakma: **Fayda + Maliyet + Çevre Etkisi + Güvenlik** dörtlüsünü birlikte tart.',
          sim: {
            scenario: 'Bir lojistik firması dizel kamyonetlerden elektrikli araç filosuna ve yapay zekâ destekli rota optimizasyonuna geçmeyi değerlendiriyor. Bu dönüşümün çok yönlü değerlendirmesi hangisidir?',
            options: [
              { text: 'İlk yatırım ve şarj altyapısı planlanmalı; uzun vadede yakıt tasarrufu, düşük emisyon ve daha hızlı teslimat sağlar.', ok: true, exp: 'Teknolojik gelişmeleri hem ilk yatırım/altyapı gereksinimi hem de uzun vadeli ekonomik ve çevresel getirisiyle değerlendirmek en doğru yaklaşımdır.' },
              { text: 'Sadece yeni göründüğü için hiçbir maliyet ve şarj hesabı yapmadan alınmalıdır.', ok: false, exp: 'Altyapı ve fizibilite analizi yapılmadan yapılan teknoloji yatırımları operasyonel aksaklıklara yol açar.' },
              { text: 'Elektrikli araçlar lojistikte hiçbir avantaj sağlamaz.', ok: false, exp: 'Şehir içi lojistikte elektrikli araçlar ciddi yakıt, bakım ve emisyon avantajı sunar.' }
            ]
          },
          eval: [
            {
              q: 'Akıllı lojistik sistemlerinde yapay zekâ destekli rota optimizasyonu ve RFID takibi hangi somut faydayı sağlar?',
              opts: ['Yakıt ve zaman tasarrufu, stok doğruluğu ve daha hızlı teslimat', 'Kargo kayıplarının artması', 'Depo karmaşasının büyümesi', 'İletişimin yavaşlaması'],
              ans: 0,
              exp: 'Dijital izlenebilirlik ve akıllı rota planlama maliyetleri düşürür ve hizmet kalitesini artırır.'
            },
            {
              q: 'Ülkemizde yüksek teknolojili yerli üretim ve gençlik projelerini destekleyen ekosistem bileşenleri arasında hangisi yer alır?',
              opts: ['Teknoparklar, TÜBİTAK destek programları ve TEKNOFEST', 'Yalnızca geleneksel halı pazarları', 'Kâğıt telgraf merkezleri', 'Disket fabrikaları'],
              ans: 0,
              exp: 'Teknoparklar, Ar-Ge merkezleri ve teknoloji yarışmaları yerli inovasyon kapasitesini güçlendirir.'
            }
          ]
        },
        // 31
        {
          unit: 'TEKNOLOJİK GELİŞMELER VE ENDÜSTRİYEL DÖNÜŞÜM',
          kazanim: 'Teknolojik gelişmeler ve endüstriyel dönüşüm ile ilgili farklı fikirleri ve düşünceleri dikkate alır.',
          topics: [
            '3.2. Sosyoduygusal Becerilere Göre Teknolojik Gelişmeler ve Endüstriyel Dönüşüm',
            '3.2.1. Teknolojik gelişmeler ve endüstriyel dönüşümle ile ilgili fikir ve düşüncelerin oluşturulması ve incelenmesi',
            '3.2.2. İletişim araçlarının fikir ve düşünceler içeresinde kullanılması',
            '3.2.3. Teknolojinin kullanımının sunum ile desteklenmesi ve sözsüz iletişimin öneminin tartışılması'
          ],
          mode: 'case',
          theory: 'Yapay zekâ, otonom sistemler ve veri gizliliği gibi teknolojik dönüşüm başlıklarında toplumda hem **iyimser/fırsat odaklı** hem de **temkinli/risk odaklı** farklı görüşler bulunur. Bilişim çalışanı olarak karşıt bakış açılarını ön yargısız ve saygıyla dinlemek, haklı gizlilik veya güvenlik endişelerini (ör. KVKK uyumu, algoritmik yanlılık) erken görmek ve **ortak akılla** hem yenilikçi hem güvenli çözümler üretmek üst düzey mesleki olgunluktur.',
          points: [
            '**Açık fikirlilik:** Kendi görüşümüzden farklı düşünceleri tehdit değil, tasarımı güçlendiren veri olarak görmek.',
            '**Çok disiplinli bakış:** Mühendis teknik yapılabilirliğe, hukukçu veri gizliliğine, kullanıcı ise kullanım kolaylığına odaklanır.',
            '**Yapıcı tartışma:** Kişilere değil argümanlara ve kanıtlara odaklanılır.'
          ],
          tip: 'Bir teknoloji tartışmasında kendi fikrini savunmadan önce karşı görüşün en güçlü bir noktasını özetleyebiliyorsan gerçekten dinlemişsin demektir.',
          sim: {
            scenario: 'Okulunuzda yapay zekâ destekli ödev kontrol aracı kullanılması tartışılıyor. Bir arkadaşın hız ve geri bildirim faydasını savunurken diğeri öğrenci verilerinin gizliliği konusunda endişe bildiriyor. Doğru yaklaşım nedir?',
            options: [
              { text: 'Gizlilik endişesi taşıyan arkadaşı "teknoloji karşıtı" diye susturmak', ok: false, exp: 'Etiketleme ve dışlama önemli güvenlik risklerinin gözden kaçmasına yol açar.' },
              { text: 'İki görüşü de dikkate alıp gizlilik ve KVKK güvencesi sağlayan yerel/güvenli bir araç kullanma önerisi geliştirmek', ok: true, exp: 'Farklı görüşleri sentezlemek hem teknolojiden yararlanmayı hem de gizlilik risklerini yönetmeyi sağlar.' },
              { text: 'Tartışmayı bitirip kimseyi dinlemeden rastgele karar vermek', ok: false, exp: 'Paydaş görüşlerini dışlayan kararlar hem hatalı olur hem benimsenmez.' }
            ]
          },
          eval: [
            {
              q: 'Teknolojik dönüşüm projelerinde farklı görüş ve endişeleri dikkate almanın en önemli katkısı nedir?',
              opts: ['Gözden kaçabilecek etik, güvenlik ve kullanılabilirlik risklerini erken fark etmeyi sağlaması', 'Projeyi tamamen durdurması', 'Sadece tek bir kişinin fikrini onaylaması', 'Zamanı boşa harcaması'],
              ans: 0,
              exp: 'Çeşitli bakış açıları daha sağlam, kapsayıcı ve güvenli çözümler geliştirilmesini sağlar.'
            },
            {
              q: 'Bir teknoloji tartışmasında farklı görüş bildiren bir arkadaşa karşı en uygun tutum hangisidir?',
              opts: ['Sözünü kesip kendi fikrini dayatmak', 'Gerekçelerini sabırla dinleyip kanıtlar üzerinden ortak çözüm aramak', 'Konuyu alaya almak', 'Odadan çıkmak'],
              ans: 1,
              exp: 'Saygılı dinleme ve kanıta dayalı diyalog sağlıklı ortak akıl üretir.'
            }
          ]
        },
        // 32
        {
          unit: 'TEKNOLOJİK GELİŞMELER VE ENDÜSTRİYEL DÖNÜŞÜM',
          kazanim: 'Teknolojik gelişmeler ve endüstriyel dönüşüm ile ilgili verilen yönergeye uygun iletişim araçlarını (yazılı ve/veya sözlü/sözsüz) kullanır.',
          topics: [
            '3.2. Sosyoduygusal Becerilere Göre Teknolojik Gelişmeler ve Endüstriyel Dönüşüm',
            '3.2.1. Teknolojik gelişmeler ve endüstriyel dönüşümle ile ilgili fikir ve düşüncelerin oluşturulması ve incelenmesi',
            '3.2.2. İletişim araçlarının fikir ve düşünceler içeresinde kullanılması',
            '3.2.3. Teknolojinin kullanımının sunum ile desteklenmesi ve sözsüz iletişimin öneminin tartışılması'
          ],
          mode: 'case',
          theory: 'Mesleki iletişimde mesajın içeriğine, aciliyetine ve hedef kitlesine göre doğru **iletişim aracını** seçmek gerekir: resmi kayıt ve belge paylaşımı için **kurumsal e-posta veya teknik rapor**, hızlı ekip koordinasyonu için **anlık mesajlaşma**, karmaşık konuları görselleştirmek için **slayt/infografik sunum** ve doğrudan ikna/eğitim için **yüz yüze veya video konferans** kullanılır.',
          points: [
            '**Yazılı iletişim:** Kalıcı kayıt gerektiren resmi bildirim, rapor, teknik şartname ve e-postalarda tercih edilir.',
            '**Sözlü + Görsel sunum:** Karmaşık endüstriyel verileri grafik, şema ve net başlıklarla anlaşılır kılar.',
            '**Yönerge uyumu:** Süre, format (PDF/slayt), dil düzeyi ve hedef kitle yönergesine sadık kalınır.'
          ],
          tip: 'Resmi bir proje e-postası yazarken açıklayıcı bir **konu satırı**, nazik selamlama, kısa ve net gövde ile ad-soyad/sınıf imzası eklemeyi unutma.',
          sim: {
            scenario: 'Teknoloji projeniz için bir firmadan sponsorluk ve teknik ziyaret randevusu isteyeceksiniz. En uygun iletişim aracı ve biçimi hangisidir?',
            options: [
              { text: 'Gece geç saatte kısaltmalarla dolu bir sohbet mesajı atmak', ok: false, exp: 'Kurumsal başvurularda gayriresmi mesaj ve uygunsuz saat profesyonellikten uzaktır.' },
              { text: 'Açık konu başlıklı, proje özetini PDF ekiyle sunan saygılı ve resmi bir kurumsal e-posta göndermek', ok: true, exp: 'Resmi taleplerde kayıtlı, düzenli ve ekli kurumsal e-posta en doğru iletişim aracıdır.' },
              { text: 'Hiç bilgi vermeden sadece fotoğraf göndermek', ok: false, exp: 'Amaç ve kapsam belirtilmeyen iletişim karşı tarafta ciddiye alınmaz.' }
            ]
          },
          eval: [
            {
              q: 'Resmi kayıt oluşturması gereken bir proje teslimi veya teknik onay talebi için en uygun iletişim aracı hangisidir?',
              opts: ['Kurumsal e-posta veya imzalı yazılı rapor', 'Sözlü koridor sohbeti', 'Sadece emoji mesajı', 'İsimsiz kâğıt notu'],
              ans: 0,
              exp: 'Yazılı ve tarih damgalı resmi kanallar izlenebilirlik ve kurumsal güvenilirlik sağlar.'
            },
            {
              q: 'Bir sunum slaytında dinleyicinin dikkatini korumak için yazılı içerik nasıl düzenlenmelidir?',
              opts: ['Slaytın tamamını uzun paragraflarla doldurmak', 'Kısa anahtar maddeler, anlaşılır grafik/diyagram ve yüksek kontrastlı metin kullanmak', 'Çok küçük puntoyla 30 satır yazmak', 'Rastgele hareketli animasyonlarla ekranı doldurmak'],
              ans: 1,
              exp: 'Sade maddeler ve güçlü görseller dinleyicinin hem slaytı okuyup hem konuşmacıyı takip etmesini sağlar.'
            }
          ]
        },
        // 33
        {
          unit: 'TEKNOLOJİK GELİŞMELER VE ENDÜSTRİYEL DÖNÜŞÜM',
          kazanim: 'Teknolojinin kullanımı ile ilgili bir sunumda sözlü iletişimi destekleyen sözsüz iletişim unsurlarının önemini tartışır.',
          topics: [
            '3.2. Sosyoduygusal Becerilere Göre Teknolojik Gelişmeler ve Endüstriyel Dönüşüm',
            '3.2.1. Teknolojik gelişmeler ve endüstriyel dönüşümle ile ilgili fikir ve düşüncelerin oluşturulması ve incelenmesi',
            '3.2.2. İletişim araçlarının fikir ve düşünceler içeresinde kullanılması',
            '3.2.3. Teknolojinin kullanımının sunum ile desteklenmesi ve sözsüz iletişimin öneminin tartışılması'
          ],
          mode: 'case',
          theory: 'Etkili bir sunumda yalnızca söylediğimiz sözler değil; **göz teması**, **duruş (postür)**, **doğal el-kol jestleri**, **mimikler**, **ses tonu/vurgu/hız** ve **sahne kullanımı** gibi **sözsüz iletişim unsurları** mesajın güvenilirliğini ve ikna gücünü büyük ölçüde belirler. Sözlü içerik ile beden dili birbiriyle tutarlı olduğunda dinleyici sunuma çok daha yüksek ilgi gösterir.',
          points: [
            '**Göz teması:** Yalnızca ekrana veya tek bir kişiye değil, salondaki tüm dinleyicilere dengeli göz teması kurulur.',
            '**Ses tonu ve duraklama:** Monoton okumak yerine önemli kavramlarda ses vurgusu ve kısa duraklamalar yapılır.',
            '**Duruş ve jestler:** Dik ve açık duruş özgüven verir; kolları kavuşturmak veya sürekli sırtını dönmek iletişim duvarı örer.'
          ],
          tip: 'Sunum yaparken akıllı tahtaya/perdeye arkanı dönüp slayttan okuma; slayt dinleyici içindir, yüzün her zaman dinleyiciye dönük olsun!',
          sim: {
            scenario: 'Proje sunumunda konuşmacı teknik açıdan çok iyi bir ürün geliştirmiş; ancak tüm sunum boyunca perdeye bakıp elindeki kâğıttan hızlı ve tekdüze okuyor. Dinleyiciler neden konudan kopuyor?',
            options: [
              { text: 'Göz teması, ses vurgusu ve doğal beden dili gibi sözsüz iletişim unsurları kullanılmadığı için mesaj dinleyiciye geçmiyor.', ok: true, exp: 'Güçlü teknik içerik bile göz teması, doğru ses tonu ve açık beden diliyle desteklenmediğinde etkisini kaybeder.' },
              { text: 'Teknik ürünler hiçbir zaman ilgi çekici sunulamaz.', ok: false, exp: 'Etkili sözsüz iletişim ve iyi hikâyeleştirme ile teknik sunumlar son derece sürükleyici olur.' },
              { text: 'Daha hızlı okuyarak 1 dakikada bitirmeliydi.', ok: false, exp: 'Aşırı hızlı konuşmak dinleyicinin anlamasını iyice zorlaştırır.' }
            ]
          },
          eval: [
            {
              q: 'Bir teknoloji sunumunda aşağıdakilerden hangisi dinleyiciyle güçlü bağ kuran DOĞRU bir sözsüz iletişim davranışıdır?',
              opts: ['Sürekli slayta sırtını dönmeden perdeye bakarak konuşmak', 'Dinleyicilerle dengeli göz teması kurmak, dik durmak ve doğal el jestleriyle anlatımı desteklemek', 'Ellerini cebinde tutup yere bakmak', 'Tekdüze fısıldayarak okumak'],
              ans: 1,
              exp: 'Açık duruş, göz teması ve doğal jestler güven ve ilgi oluşturur.'
            },
            {
              q: 'Sözlü mesaj ile sözsüz iletişim (beden dili ve ses tonu) birbiriyle çelişirse dinleyiciler genellikle hangisine daha çok inanır?',
              opts: ['Sözsüz iletişim ve beden diline', 'Sadece slaytın arka plan rengine', 'Kâğıt kalınlığına', 'Dosya adına'],
              ans: 0,
              exp: 'Beden dili ve ses tonu bilinçaltında çok güçlü sinyaller taşır; bu yüzden sözle beden dili uyumlu olmalıdır.'
            }
          ]
        },
        // 34
        {
          unit: 'TEKNOLOJİK GELİŞMELER VE ENDÜSTRİYEL DÖNÜŞÜM',
          kazanim: 'Teknolojik gelişmeler ve endüstriyel dönüşüm ile ilgili grup çalışmaları sırasında arkadaşları ile iş birliği içinde çalışır.',
          topics: [
            '3.2.4. Teknolojik gelişmeler ve endüstriyel dönüşüm ile ilgili grup çalışmalarının yapılması',
            '3.2.5. Teknolojik gelişmeler ve endüstriyel dönüşüm ile ilgili bireysel fikirlerin planlanması ve çözüm önerilerinin yansıtılması',
            '3.2.6. Grup çalışmasında oluşturulan bilgilerin yazılı ve sözlü ifade edilmesi'
          ],
          mode: 'case',
          theory: 'Endüstriyel dönüşüm ve teknoloji projeleri doğası gereği **çok disiplinli takım çalışması** gerektirir: araştırma, tasarım, yazılım/donanım, test ve sunum rollerinin uyumlu eşgüdümüyle başarıya ulaşılır. Grup çalışmasında **ortak dijital dokümanlar**, **görev panoları (Kanban: Yapılacak / Yapılıyor / Tamamlandı)** ve düzenli kısa değerlendirmeler ekip uyumunu yükseltir.',
          points: [
            '**Kanban görev takibi:** Kimin hangi görevde olduğunu şeffaf biçimde gösterir ve tıkanmaları erken fark ettirir.',
            '**Rol uyumu:** Her üyenin ilgisi ve becerisine göre görev üstlenmesi üretkenliği artırır.',
            '**Ortak sürüm düzeni:** Dosyaları ortak alanda düzenli adlandırarak çalışma kayıplarını önler.'
          ],
          tip: 'Grup çalışmalarında haftada bir 5 dakikalık "Ne yaptım? Sırada ne var? Nerede desteğe ihtiyacım var?" toplantısı (günlük scrum) yap!',
          sim: {
            scenario: 'Endüstri 4.0 proje ekibinde 3 öğrenci farklı dosyalarda birbirinden habersiz aynı konuyu araştırıp sunumun diğer yarısını boş bırakmış. Bu sorunun tekrarlanmaması için en etkili iş birliği yöntemi hangisidir?',
            options: [
              { text: 'Başlangıçta ortak görev panosu (Kanban) oluşturup konu dağılımını ve ortak çalışma dosyasını netleştirmek', ok: true, exp: 'Şeffaf görev paylaşımı ve ortak çalışma alanı hem tekrar işi hem de eksik kalan bölümleri ortadan kaldırır.' },
              { text: 'Herkesin tamamen gizli çalışıp son gün dosyaları birleştirmesi', ok: false, exp: 'İletişimsiz çalışma çakışma ve içerik boşluklarını büyütür.' },
              { text: 'Grup çalışmasını iptal edip tek kişinin hepsini yapması', ok: false, exp: 'Tek kişiye yük bindirmek iş birliği becerisini geliştirmez ve kaliteyi düşürür.' }
            ]
          },
          eval: [
            {
              q: 'Teknoloji ekiplerinde görevleri "Yapılacak – Yapılıyor – Tamamlandı" sütunlarıyla görsel olarak takip etmeye yarayan iş birliği aracı hangisidir?',
              opts: ['Kanban görev panosu', 'Antivirüs tarayıcı', 'BIOS menüsü', 'Ölçek cetveli'],
              ans: 0,
              exp: 'Kanban panosu iş akışını şeffaflaştırarak takım içi eşgüdümü güçlendirir.'
            },
            {
              q: 'Çok disiplinli bir teknoloji proje ekibinde sağlıklı iş birliğini destekleyen uygulama hangisidir?',
              opts: ['Net görev dağılımı, düzenli durum paylaşımı ve ortak dijital belge kullanımı', 'Diğer üyelerin ilerlemesini gizlemek', 'Son dakikaya kadar hiç görüşmemek', 'Tek bir dosya adına rastgele kopyalar yığmak'],
              ans: 0,
              exp: 'Düzenli senkronizasyon ve ortak çalışma ortamı ekip verimliliğinin temelidir.'
            }
          ]
        },
        // 35
        {
          unit: 'TEKNOLOJİK GELİŞMELER VE ENDÜSTRİYEL DÖNÜŞÜM',
          kazanim: 'Bireysel olarak teknolojik gelişmeler ve endüstriyel dönüşüm ile ilgili fikirlerini planlayarak kendi öğrenmesinin sorumluluğunu alır.',
          topics: [
            '3.2.4. Teknolojik gelişmeler ve endüstriyel dönüşüm ile ilgili grup çalışmalarının yapılması',
            '3.2.5. Teknolojik gelişmeler ve endüstriyel dönüşüm ile ilgili bireysel fikirlerin planlanması ve çözüm önerilerinin yansıtılması',
            '3.2.6. Grup çalışmasında oluşturulan bilgilerin yazılı ve sözlü ifade edilmesi'
          ],
          mode: 'case',
          theory: 'Teknoloji hızla değiştiği için okulda öğrenilen bilgilerle yetinmeyip **kendi öğrenme planını** oluşturabilen bireyler meslek hayatında fark yaratır. **SMART hedefler** (Belirli, Ölçülebilir, Ulaşılabilir, İlgili, Zamanlı) koymak, güvenilir teknik kaynaklardan araştırma yapmak ve fikirlerini adım adım çalışma planına dökmek öz yönetimli öğrenmenin temelidir.',
          points: [
            '**SMART hedefleme:** "Teknoloji öğreneceğim" yerine "Bu ay 3 IoT sensör uygulaması yapıp belgeleyeceğim" şeklinde net hedef konur.',
            '**Zaman ve kaynak planı:** Araştırma, deneme ve değerlendirme için gerçekçi zaman blokları ayrılır.',
            '**Öz yansıtma:** Süreç sonunda "Ne öğrendim, nerede zorlandım?" değerlendirmesi yapılır.'
          ],
          tip: 'Kendi öğrenme günlüğünü (veya dijital not defterini) tut; her hafta öğrendiğin yeni bir teknoloji kavramını 3 cümleyle kendi sözlerinle özetle.',
          sim: {
            scenario: 'Akıllı tarım otomasyonu üzerine bireysel bir fikir geliştirmek istiyorsun ancak konu çok geniş olduğu için nereden başlayacağını bilemiyorsun. Kendi öğrenmeni planlamak için en doğru adım hangisidir?',
            options: [
              { text: 'Konuyu "toprak nemi izleme" gibi odaklı bir alt hedefe indirip 2 haftalık araştırma, şema ve mini uygulama takvimi oluşturmak', ok: true, exp: 'Somut, ölçülebilir ve zamanlı alt hedefler karmaşık teknolojik konuları yönetilebilir kılar.' },
              { text: 'Konu zor deyip tamamen ertelemek', ok: false, exp: 'Ertelemek öğrenme sorumluluğundan kaçınmaktır.' },
              { text: 'Plansız biçimde rastgele videolar izleyip hiç not almamak', ok: false, exp: 'Plansız ve notsuz tüketim kalıcı öğrenme ve somut ürün ortaya çıkarmaz.' }
            ]
          },
          eval: [
            {
              q: 'Aşağıdaki bireysel öğrenme hedeflerinden hangisi SMART (belirli, ölçülebilir, zamanlı) ilkesine en uygundur?',
              opts: ['Bir ara teknolojiye bakacağım.', 'İki hafta içinde 3 sensör türünün çalışma prensibini araştırıp 1 sayfalık karşılaştırma tablosu hazırlayacağım.', 'Her şeyi bilmek istiyorum.', 'Belki bir gün kod yazarım.'],
              ans: 1,
              exp: 'Süresi (2 hafta), kapsamı (3 sensör) ve somut çıktısı (karşılaştırma tablosu) net olarak tanımlanmıştır.'
            },
            {
              q: 'Hızla değişen bilişim sektöründe bireyin kendi öğrenmesinin sorumluluğunu alması neden zorunludur?',
              opts: ['Araçlar, diller ve teknolojiler sürekli güncellendiği için yaşam boyu öğrenme mesleki yetkinliği canlı tutar', 'Sadece 9. sınıfta geçerli olduğu için', 'Teknoloji hiç değişmediği için', 'Öğretmenler hiç yardımcı olmadığı için'],
              ans: 0,
              exp: 'Bilişim alanında sürekli öğrenme ve kendini güncelleme kariyer başarısının temel şartıdır.'
            }
          ]
        },
        // 36
        {
          unit: 'TEKNOLOJİK GELİŞMELER VE ENDÜSTRİYEL DÖNÜŞÜM',
          kazanim: 'Teknolojik gelişmeler ve endüstriyel dönüşüm ile ilgili yapılan grup çalışmasında kendini ve öğrendiklerini yazılı ve sözlü ifade eder.',
          topics: [
            '3.2.4. Teknolojik gelişmeler ve endüstriyel dönüşüm ile ilgili grup çalışmalarının yapılması',
            '3.2.5. Teknolojik gelişmeler ve endüstriyel dönüşüm ile ilgili bireysel fikirlerin planlanması ve çözüm önerilerinin yansıtılması',
            '3.2.6. Grup çalışmasında oluşturulan bilgilerin yazılı ve sözlü ifade edilmesi'
          ],
          mode: 'case',
          theory: 'Grup çalışmasında üretilen bilgi ve çözüm önerileri ancak **anlaşılır, tutarlı ve kanıtlı biçimde paylaşıldığında** değer kazanır. Yazılı raporda **amaç, yöntem, bulgular ve sonuç** düzenini kurmak; sözlü sunumda ise karmaşık teknik kavramları dinleyicinin anlayacağı **günlük yaşam örnekleriyle** aktarmak başarılı iletişimin anahtarıdır.',
          points: [
            '**Yapılandırılmış rapor:** Giriş (problem) → Gelişme (teknolojik çözüm ve veriler) → Sonuç (kazanım ve öneri).',
            '**Sadeleştirme becerisi:** Bir teknik kavramı (ör. dijital ikiz) basit bir benzetmeyle anlatabilmek konuyu gerçekten kavradığını gösterir.',
            '**Soru-cevap hazırlığı:** Sunum sonunda gelebilecek olası sorulara grupça önceden hazırlık yapılır.'
          ],
          tip: 'Sunumdan önce ekiple en az bir kez kronometre tutarak prova yap; süre aşımı ve geçiş kopuklukları provada hemen düzelir.',
          sim: {
            scenario: 'Endüstri 4.0 grup çalışmanızın sunumunda teknik terimlere yabancı bir veli/öğrenci grubuna "Bulut Bilişim ve IoT" konusunu anlatacaksın. En etkili anlatım stratejisi hangisidir?',
            options: [
              { text: 'Sadece İngilizce kısaltmaları art arda okuyup slaytı geçmek', ok: false, exp: 'Açıklanmayan teknik jargon dinleyiciyi konudan koparır.' },
              { text: 'Kavramları akıllı ev termostatı ve bulut fotoğraf yedekleme gibi somut günlük örneklerle, anlaşılır görseller eşliğinde sunmak', ok: true, exp: 'Somut örnekler ve görsel destek, teknik bilginin her dinleyici düzeyinde kavranmasını sağlar.' },
              { text: 'Hiç konuşmadan sadece yazılı raporu dağıtmak', ok: false, exp: 'Sözlü aktarım ve etkileşim olmadan sunumun öğretici ve ikna edici etkisi kaybolur.' }
            ]
          },
          eval: [
            {
              q: 'Grup çalışması sonunda hazırlanan bir teknik raporun en mantıklı bölüm sırası hangisidir?',
              opts: ['Sonuç → Kaynakça → Başlık → Giriş', 'Amaç/Problem → Araştırma ve Çözüm Yöntemi → Bulgular → Sonuç/Öneriler ve Kaynakça', 'Sadece görseller → Rastgele notlar', 'Kaynakça → Sonuç'],
              ans: 1,
              exp: 'Mantıksal akış okuyucunun problemi, çözümü ve elde edilen sonucu kolayca takip etmesini sağlar.'
            },
            {
              q: 'Sözlü sunum sonunda dinleyiciden bilmediğin bir teknik soru geldiğinde en profesyonel yaklaşım hangisidir?',
              opts: ['Rastgele yanlış bir bilgi uydurmak', 'Bilmediğini dürüstçe belirtip konuyu araştırarak doğru bilgiyi paylaşacağını söylemek', 'Soruyu duymazdan gelmek', 'Dinleyiciyi eleştirmek'],
              ans: 1,
              exp: 'Dürüstlük ve araştırma sözü mesleki güvenilirliği korur; yanlış bilgi uydurmak itibarı zedeler.'
            }
          ]
        },
        // 37
        {
          unit: 'TEKNOLOJİK GELİŞMELER VE ENDÜSTRİYEL DÖNÜŞÜM',
          kazanim: 'Teknolojinin kullanımı ile ilgili örnek bir videoyu sözsüz iletişim unsurları açısından analiz eder.',
          topics: [
            '3.3. Üst Bilişsel Becerilere Göre Teknolojik Gelişmeler ve Endüstriyel Dönüşüm',
            '3.3.1. Teknolojinin kullanımı ile ilgili örnek bir videonun incelenmesi',
            '3.3.2. Videodaki konuşmacının sözsüz iletişim unsurlarıyla analiz edilmesi',
            '3.3.3. Sunum değerlendirme formu ile videonun değerlendirilmesi ve raporlanması'
          ],
          mode: 'case',
          theory: 'Başarılı teknoloji sunumlarını (ör. ürün tanıtımları veya bilim konuşmaları) **sunum değerlendirme formu (rubrik)** ile analiz etmek, izleyicinin kendi iletişim becerilerini geliştirmesini sağlar. Video incelemesinde konuşmacının **göz teması dağılımı, beden duruşu, jest-mimik uyumu, ses tonu dinamizmi, duraklama kullanımı ve sahne hareketi** ölçütlere göre puanlanıp raporlanır.',
          points: [
            '**Rubrik ile nesnel değerlendirme:** "İyiydi/kötüydü" gibi belirsiz yorumlar yerine her ölçüt 1–5 arası kanıtla puanlanır.',
            '**Mikro-analiz:** Videoyu birkaç saniye **sesi kapalı** izlemek yalnızca beden dili ve jestlerin etkisini net biçimde gösterir!',
            '**Gelişim transferi:** Analizden çıkarılan güçlü teknikler kendi sunumlarımıza uyarlanır.'
          ],
          tip: 'Bir sunum videosunu analiz ederken 1 dakika **sessiz** izleyip beden dilini not al, ardından **sesli** izleyip ses tonu ve vurgularla uyumunu karşılaştır.',
          sim: {
            scenario: 'İncelediğin bir teknoloji tanıtım videosunda konuşmacı önemli bir veriyi açıklarken 2 saniye duraksıyor, kameraya doğrudan bakıp avuç içi açık doğal bir el hareketi yapıyor. Değerlendirme formuna bu davranışı nasıl raporlarsın?',
            options: [
              { text: 'Bilinçli duraklama, doğrudan göz teması ve açık el jesti mesajın önemini güçlendiren etkili sözsüz iletişim örneğidir.', ok: true, exp: 'Bilinçli sessizlik (es) ve açık beden dili dinleyicinin kritik bilgiye odaklanmasını sağlar.' },
              { text: 'Konuşmacı metnini unuttuğu için tamamen başarısız bir andır.', ok: false, exp: 'Kısa ve kontrollü duraklama unutkanlık değil, profesyonel hitabet vurgusudur.' },
              { text: 'Sözsüz iletişim videolarda önemsizdir, sadece metin puanlanmalıdır.', ok: false, exp: 'Görsel-işitsel sunumlarda sözsüz iletişim izleyici ilgisinin ana belirleyicilerindendir.' }
            ]
          },
          eval: [
            {
              q: 'Bir sunum videosunu sözsüz iletişim açısından nesnel değerlendirmek için en uygun araç hangisidir?',
              opts: ['Ölçütleri tanımlanmış sunum değerlendirme formu (rubrik)', 'Rastgele beğenme sayısı', 'Sadece videonun dosya boyutu', 'Ekran çözünürlüğü'],
              ans: 0,
              exp: 'Değerlendirme formu göz teması, duruş, ses tonu ve jestleri ölçülebilir kriterlerle raporlamayı sağlar.'
            },
            {
              q: 'Konuşmacının beden dilini ve jestlerini sesin etkisinden bağımsız analiz edebilmek için kullanılan etkili inceleme yöntemi nedir?',
              opts: ['Videonun bir bölümünü sesi kapalı izleyip jest, mimik ve duruşu gözlemlemek', 'Ekranı kapatıp sadece dinlemek', 'Videoyu 4x hızda atlamak', 'Sadece altyazıyı okumak'],
              ans: 0,
              exp: 'Sessiz izleme, beden dilinin ne kadar güven verici ve tutarlı olduğunu doğrudan görünür kılar.'
            }
          ]
        },
        // 38
        {
          unit: 'TEKNOLOJİK GELİŞMELER VE ENDÜSTRİYEL DÖNÜŞÜM',
          kazanim: 'Teknolojik gelişmeler ve endüstriyel dönüşüm ile ilgili problemleri çözer.',
          topics: [
            '3.3.4. Bir problemin çözüm yollarının analizi',
            '3.3.5. Konu ile ilgili verilen metinlerin iş birliği içeresinden analizi',
            '3.3.6. Grup çalışmaları ile akıl yürütülerek iddiaların geliştirilmeleri ve iddiaların doğruluğunun test edilmesi',
            '3.3.7. Grup çalışmasının ve etkili iletişimin önemi',
            '3.3.8. Verilen bir problemin zamana ve malzemelere göre çözümü',
            '3.3.9. Teknolojik gelişmeler ve endüstriyel dönüşüm ile ilgili verilenlerin benzerlikleri ve farklılıkları'
          ],
          mode: 'case',
          theory: 'Gerçek dünya teknoloji ve mühendislik problemleri her zaman **sınırlı zaman, sınırlı bütçe ve elde bulunan malzeme kısıtları** altında çözülür. Sistematik problem çözme sürecinde ekipçe vaka metni incelenir, **ölçülebilir ve kanıtlanabilir iddialar (hipotezler)** geliştirilir (ör. "nem sensörlü sulama su tüketimini %30 düşürür"), eldeki kaynaklarla çalışan bir pilot çözüm kurulur ve iddiaların doğruluğu nesnel ölçüm verileriyle test edilerek doğrulanır.',
          points: [
            '**Kısıt yönetimi:** Mevcut süre, donanım ve bütçe sınırları tasarımın gerçekçi çerçevesini çizer.',
            '**Hipotez ve doğrulama:** "Bu çözüm enerjiyi %20 düşürür" iddiası varsayım olarak bırakılmaz, ölçüm/hesapla sınanır.',
            '**İş birliğinin gücü:** Karmaşık problemlerin farklı boyutları ekip içi akıl yürütmeyle daha hızlı çözülür.'
          ],
          tip: 'Kısıtlı süre ve malzemeyle çözüm üretirken "Elimizde olmayan ne?" yerine **"Elimizdeki malzemelerle en yüksek faydayı nasıl üretiriz?"** sorusuna odaklan.',
          sim: {
            scenario: 'Okul bahçesindeki sulama israfını azaltmak için 1 hafta süreniz ve yalnızca mevcut 1 mikrodenetleyici ile 1 toprak nem sensörünüz var. En doğru problem çözme yaklaşımı hangisidir?',
            options: [
              { text: 'Mevcut zaman ve malzemeye uygun çalışan bir tek bölge pilot prototipi kurup su tasarrufu iddiasını ölçerek doğrulamak', ok: true, exp: 'Zaman ve malzeme kısıtlarına uygun çalışan bir pilot çözüm üretip ölçmek gerçek mühendislik yaklaşımıdır.' },
              { text: 'Uydu destekli 500 sensörlü dev sistem olmadığı için hiç başlamamak', ok: false, exp: 'Mükemmeliyetçi erteleme kısıtlı kaynakla değer üretmeyi engeller.' },
              { text: 'Hiç test etmeden "%90 tasarruf sağlıyor" diye rapor yazmak', ok: false, exp: 'Test edilmemiş ve kanıtlanmamış iddialar bilimsel ve etik değildir.' }
            ]
          },
          eval: [
            {
              q: 'Teknolojik bir problem çözümünde geliştirilen bir iddianın (hipotezin) bilimsel olarak geçerli sayılması için ne gerekir?',
              opts: ['Grup liderinin beğenmesi', 'Ölçüm, deney veya güvenilir verilerle test edilip doğrulanması', 'Yalnızca uzun cümlelerle yazılması', 'Sosyal medyada paylaşılması'],
              ans: 1,
              exp: 'Akıl yürütmeyle geliştirilen her iddia nesnel test ve verilerle sınanmalıdır.'
            },
            {
              q: 'Bir problem sınırlı zaman ve malzeme koşullarında çözülürken en kritik başarı etkeni hangisidir?',
              opts: ['Kısıtları analiz edip en yüksek etkiyi veren uygulanabilir çözümü önceliklendirmek', 'Kısıtları görmezden gelmek', 'Malzeme bitince plansız bırakmak', 'Test aşamasını atlamak'],
              ans: 0,
              exp: 'Kaynak ve zaman kısıtlarına uygun önceliklendirme gerçekçi ve çalışan çözümler üretir.'
            }
          ]
        },
        // 39
        {
          unit: 'TEKNOLOJİK GELİŞMELER VE ENDÜSTRİYEL DÖNÜŞÜM',
          kazanim: 'Teknolojik gelişmeler ve endüstriyel dönüşüm ile ilgili verilenleri benzerlik ve farklılıklara göre sınıflandırır.',
          topics: [
            '3.3.8. Verilen bir problemin zamana ve malzemelere göre çözümü',
            '3.3.9. Teknolojik gelişmeler ve endüstriyel dönüşüm ile ilgili verilenlerin benzerlikleri ve farklılıkları'
          ],
          mode: 'case',
          theory: '**Sınıflandırma**, teknolojik araçları, üretim yöntemlerini ve sanayi dönemlerini **ortak ölçütlere** (enerji kaynağı, otomasyon düzeyi, veri kullanımı, uygulama sektörü vb.) göre gruplama ve **Venn şeması** ya da **karşılaştırma tablosu** ile benzerlik-farklılıklarını ortaya koyma becerisidir. Doğru sınıflandırma karmaşık bilgiyi düzenli ve karşılaştırılabilir kılar.',
          points: [
            '**Ölçüt belirleme:** Sınıflandırmadan önce hangi kritere göre (ör. enerji türü, bağlantı tipi, sektör) ayrım yapılacağı seçilir.',
            '**Venn şeması & Karşılaştırma tablosu:** İki teknolojinin (ör. AR vs VR veya 3B yazıcı vs CNC) ortak ve ayrışan yönlerini netleştirir.',
            '**Doğru teknoloji seçimi:** Sınıflandırma, bir problem için hangi teknolojinin daha uygun olduğunu hızla görmeyi sağlar.'
          ],
          tip: '3B yazıcı (**eklemeli üretim** — katman ekleyerek) ile CNC freze (**talaşlı/eksiltmeli üretim** — bloktan keserek) farkı harika bir sınıflandırma örneğidir!',
          sim: {
            scenario: 'İmalat teknolojilerini sınıflandırırken 3B yazıcı (FDM) ile geleneksel CNC freze tezgâhını karşılaştırıyorsun. Temel benzerlik ve farklılık hangisidir?',
            options: [
              { text: 'Benzerlik: İkisi de dijital CAD/G-code ile hassas üretim yapar. Farklılık: 3B yazıcı eklemeli (katman ekleyerek), CNC freze ise eksiltmeli (malzeme oyarak) üretim yapar.', ok: true, exp: 'Dijital kontrol ortak noktasıdır; malzeme işleme prensibi (eklemeli vs eksiltmeli) temel sınıflandırma farkıdır.' },
              { text: 'İkisi de tamamen el gücüyle ve bilgisayarsız çalışır.', ok: false, exp: 'Her iki teknoloji de bilgisayarlı sayısal kontrol (CAD/CAM) kullanır.' },
              { text: 'Aralarında hiçbir benzerlik yoktur.', ok: false, exp: 'İkisi de dijital tasarımdan fiziksel parça üreten modern imalat sistemleridir.' }
            ]
          },
          eval: [
            {
              q: 'İki teknolojik kavramın ortak yönlerini kesişim bölgesinde, farklı yönlerini ayrı alanlarda göstermek için kullanılan görsel sınıflandırma aracı hangisidir?',
              opts: ['Venn şeması', 'Akış şeması elipsi', 'Kablo renk tablosu', 'Barkod'],
              ans: 0,
              exp: 'Venn şeması benzerlik ve farklılıkları tek bakışta net biçimde görselleştirir.'
            },
            {
              q: 'Bilimsel ve tutarlı bir sınıflandırma yapabilmek için ilk belirlenmesi gereken unsur nedir?',
              opts: ['Açık ve tutarlı sınıflandırma ölçütleri (kriterler)', 'Rastgele sıralama', 'Alfabetik uzunluk', 'Kişisel beğeni'],
              ans: 0,
              exp: 'Net ölçütler (ör. enerji kaynağı, çalışma prensibi, kullanım alanı) tutarlı ve anlamlı gruplama sağlar.'
            }
          ]
        },
        // 40 (Ünite 4: ÇEVRE KORUMA - 13 kazanım)
        {
          unit: 'ÇEVRE KORUMA',
          kazanim: '“Azalt, yeniden kullan, geri dönüştür.” ilkeleri çerçevesinde çevre ile ilgili kavramları açıklar.',
          topics: [
            '4.1. Temel Okuryazarlık Becerilere Göre Çevre Koruma',
            '4.1.1. Çevre ile ilgili temel kavramlar',
            '4.1.2. Hava kirliliği',
            '4.1.3. Su kirliliği',
            '4.1.4. Toprak kirliliği',
            '4.1.5. Atıkların çevresel etkileri',
            '4.1.6. Her bireyin ürettiği atığını toplamanın ülke ekonomisine etkileri',
            '4.1.7. Her bireyin ürettiği atığını toplamanın yaban hayata etkileri'
          ],
          mode: 'case',
          theory: 'Sürdürülebilir çevre yönetiminin çekirdeği **3R (Azalt – Yeniden Kullan – Geri Dönüştür)** hiyerarşisi ve **Sıfır Atık** yaklaşımıdır. En etkili adım atığı hiç üretmemek (**Azalt / Reduce**), ardından eşyaları onarıp tekrar değerlendirmek (**Yeniden Kullan / Reuse**), en son aşamada ise hammaddeye çevirmek (**Geri Dönüştür / Recycle**) olarak sıralanır; bu bilinç hem **ekosistemi** hem **ülke ekonomisini** korur.',
          points: [
            '**Öncelik sırası:** 1. Azalt (gereksiz tüketimi kes) → 2. Yeniden Kullan (onar/paylaş) → 3. Geri Dönüştür (ayrıştırıp kazan).',
            '**Ekolojik ayak izi & Karbon ayak izi:** Tüketimimizin doğaya ve iklime bıraktığı toplam yükü ölçer.',
            '**Ekonomik ve yaban hayatı etkisi:** Ayrıştırılan atıklar hammadde ithalatını azaltır ve canlıların plastik/kimyasal atıklarla zarar görmesini önler.'
          ],
          tip: 'Geri dönüşüm harikadır ama enerji harcar; bu yüzden **atığı kaynağında azaltmak** (ör. tek kullanımlık yerine matara kullanmak) her zaman bir numaralı çözümdür!',
          sim: {
            scenario: 'Bilişim atölyesinde eskiyen ama hâlâ çalışan 5 masaüstü bilgisayar var. 3R ("Azalt, Yeniden Kullan, Geri Dönüştür") öncelik sırasına göre en doğru karar hangisidir?',
            options: [
              { text: 'Hemen normal çöp konteynerine atmak', ok: false, exp: 'E-atıklar ağır metal içerir; evsel çöpe atılması toprağı ve yeraltı sularını ciddi biçimde kirletir.' },
              { text: 'Hafif bir açık kaynak işletim sistemi/SSD yükseltmesiyle okul içinde yeniden kullanmak; artık çalışmayanları ise lisanslı e-atık geri dönüşümüne vermek', ok: true, exp: 'Önce ömrünü uzatarak yeniden kullanmak, kullanım ömrü bitince de yetkili e-atık geri dönüşümüne yönlendirmek 3R hiyerarşisine tam uyar.' },
              { text: 'Depoda çürümeye bırakıp yenilerini sürekli satın almak', ok: false, exp: 'Gereksiz tüketim ve atıl stok kaynak israfını büyütür.' }
            ]
          },
          eval: [
            {
              q: '"Azalt, Yeniden Kullan, Geri Dönüştür" (3R) hiyerarşisinde çevresel etkisi en yüksek ve en öncelikli adım hangisidir?',
              opts: ['Atığı hiç oluşturmamak / kaynağında azaltmak (Reduce)', 'Atığı yakmak', 'Daha çok ambalaj üretmek', 'Atığı doğaya gömmek'],
              ans: 0,
              exp: 'En iyi atık hiç üretilmeyen atıktır; azaltma hem enerji hem hammadde tüketimini baştan önler.'
            },
            {
              q: 'Her bireyin atıklarını kaynağında ayrıştırıp geri dönüşüme kazandırmasının ülke ekonomisine temel katkısı nedir?',
              opts: ['Enerji ve hammadde tasarrufu sağlayarak dışa bağımlılığı azaltması', 'Çöp miktarını büyütmesi', 'Yalnızca nakliye masrafı çıkarması', 'Hiçbir ekonomik etkisinin olmaması'],
              ans: 0,
              exp: 'Geri kazanılan kâğıt, metal, cam ve plastik yeniden üretimde ciddi enerji ve hammadde tasarrufu sağlar.'
            }
          ]
        },
        // 41
        {
          unit: 'ÇEVRE KORUMA',
          kazanim: 'İnsan faaliyetlerinin hava, su ve toprak kirliliğine etkisini açıklar.',
          topics: [
            '4.1. Temel Okuryazarlık Becerilere Göre Çevre Koruma',
            '4.1.1. Çevre ile ilgili temel kavramlar',
            '4.1.2. Hava kirliliği',
            '4.1.3. Su kirliliği',
            '4.1.4. Toprak kirliliği',
            '4.1.5. Atıkların çevresel etkileri',
            '4.1.6. Her bireyin ürettiği atığını toplamanın ülke ekonomisine etkileri',
            '4.1.7. Her bireyin ürettiği atığını toplamanın yaban hayata etkileri'
          ],
          mode: 'case',
          theory: 'Fosil yakıt tüketimi, filtresiz sanayi bacaları ve yoğun trafik **hava kirliliği** ile küresel ısınmaya; arıtılmamış atık sular, lavaboya dökülen atık yağlar ve plastikler **su kirliliğine**; kontrolsüz kimyasal/tarım ilaçları, pil ve **elektronik atıklar (e-atık)** ise **toprak kirliliğine** neden olur. Hava, su ve toprak ekosistemde birbirine bağlıdır; birindeki kirlilik besin zinciriyle tüm canlılara ulaşır.',
          points: [
            '**Atık yağ gerçeği:** 1 litre bitkisel atık yağ lavaboya döküldüğünde 1 milyon litre temiz suyu kirletebilir!',
            '**E-atık ve atık pil:** Kurşun, cıva ve kadmiyum gibi ağır metaller toprağa karıştığında yüzyıllarca yok olmaz.',
            '**Enerji ve iklim:** Bilişim sistemlerinde gereksiz açık bırakılan cihazlar fosil yakıt tüketimini ve karbon salımını artırır.'
          ],
          tip: 'Atık pilleri ve bozuk elektronik parçaları asla evsel çöpe atma; okul veya belediyedeki **atık pil / e-atık toplama kutularına** bırak.',
          sim: {
            scenario: 'Atölyede kullanılmış lityum batarya ve eski devre kartlarını çöpe atmak üzere olan bir arkadaşını gördün. Hava, su ve toprak kirliliği açısından nasıl müdahale edersin?',
            options: [
              { text: 'Küçük bir pil olduğu için normal çöpe atılmasında sakınca olmadığını söylerim.', ok: false, exp: 'Tek bir kalem/lityum pil bile içindeki ağır metallerle metrekarelerce toprağı ve yeraltı suyunu zehirler.' },
              { text: 'Ağır metallerin toprağa ve yeraltı sularına karışıp besin zincirini zehirleyeceğini açıklayıp atık pil/e-atık kutusuna bırakmasını sağlarım.', ok: true, exp: 'E-atık ve pillerin ayrı toplanması toprak ve su kirliliğini önlemenin en somut yoludur.' },
              { text: 'Bahçede yakarak yok etmesini öneririm.', ok: false, exp: 'Pil ve elektronik atıkların yakılması zehirli gaz salımına ve patlama tehlikesine yol açar.' }
            ]
          },
          eval: [
            {
              q: 'Aşağıdaki insan faaliyetlerinden hangisi doğrudan su kaynaklarında ağır kirliliğe ve su canlılarının oksijensiz kalmasına yol açar?',
              opts: ['Evsel atık yağların lavaboya ve kanalizasyona dökülmesi', 'Atık pillerin pil kutusuna atılması', 'Güneş enerjisi kullanılması', 'Toplu taşıma tercih edilmesi'],
              ans: 0,
              exp: 'Atık yağlar su yüzeyini kaplayarak oksijen geçişini engeller ve büyük hacimde temiz suyu kirletir.'
            },
            {
              q: 'Elektronik atıkların (e-atık) ve atık pillerin doğaya rastgele bırakılması öncelikle hangi kirlilik riskini doğurur?',
              opts: ['Ağır metallerin (kurşun, cıva, kadmiyum) toprağa ve yeraltı sularına karışması', 'Sadece gürültü kirliliği', 'Hava sıcaklığının aniden düşmesi', 'Toprağın veriminin artması'],
              ans: 0,
              exp: 'E-atıklardaki toksik ağır metaller toprağı ve içme suyu kaynaklarını kalıcı olarak kirletir.'
            }
          ]
        },
        // 42
        {
          unit: 'ÇEVRE KORUMA',
          kazanim: 'Çevresindeki ve kendi oluşturduğu atıkların farkına vararak geri dönüşüm süreçlerini açıklar.',
          topics: [
            '4.2. Sosyoduygusal Becerilere Göre Çevre Koruma',
            '4.2.1. Atıkların geri dönüşüm süreçleri',
            '4.2.2. Çevre koruma ile ilgili senaryo çalışması ve senaryonun yazılı/sözlü ifade edilmesi',
            '4.2.3. Çevre korumaya ilişkin alışkanlıklar, inançlar ve pratikler arasındaki ilişkilerin açıklanması',
            '4.2.4. Çevre koruma ile ilgili fikir ve görüşlerin yansıtılması',
            '4.2.5. Çevre koruma ile ilgili grup çalışmasının yapılması ve iş birliği içeresinde çalışmanın yürütülmesi',
            '4.2.6. Çevre koruma ile ilgili videonun izlenmesi ve bir ürünün tüketim sonrası geçtiği süreçlerin incelenmesi',
            '4.2.7. Alınacak önlemlerin çevre korumaya etkileri ve fikirlerin bireysel tasarlanarak yansıtılması'
          ],
          mode: 'case',
          theory: '**Geri dönüşüm süreci**; atıkların **kaynağında doğru ayrıştırılması**, ayrı toplanması, **ayırma tesislerinde sınıflandırılması**, temizlenip **ikincil hammaddeye işlenmesi** ve yeniden üretime katılması adımlarından oluşur. Sıfır Atık renk kodlarına uygun ayrıştırma (mavi: kâğıt, sarı: plastik, yeşil: cam, gri: metal, kahverengi: organik) atıkların kirlenip geri dönüşüm dışı kalmasını önler.',
          points: [
            '**Kaynağında ayrıştırma:** Islak yemek artığı ile karışan temiz kâğıt geri dönüştürülemez; ayrı biriktirmek şarttır.',
            '**Sıfır Atık renkleri:** Mavi (kâğıt), Sarı (plastik), Yeşil (cam), Gri (metal), Siyah (geri dönüştürülemeyen).',
            '**Yaşam döngüsü (LCA):** Bir ürünün hammadde çıkarımından tüketim sonrasına kadar tüm çevresel izi değerlendirilir.'
          ],
          tip: 'Plastik veya metal kutuları geri dönüşüm kutusuna atmadan önce içindeki sıvıyı boşaltıp hacmini küçültmek (ezmek) toplama verimliliğini artırır.',
          sim: {
            scenario: 'Okul kantininde öğrenciler yağlı yemek artıklarını ve plastik şişeleri aynı mavi kâğıt kutusuna atıyor. Bu durum geri dönüşüm sürecini nasıl etkiler ve ne yapılmalıdır?',
            options: [
              { text: 'Organik/yağlı atıklar kâğıdı kirlettiği için tüm kutu geri dönüşüm dışı kalır; renk kodlu, görsel etiketli ayrı kutular ve bilgilendirme yapılmalıdır.', ok: true, exp: 'Kontaminasyon (kirlenme) geri dönüşümün en büyük engelidir; doğru ayrıştırma kaynağında başlar.' },
              { text: 'Tesislerde hepsi nasıl olsa kolayca ayrılır, aynı kutuya atmakta sorun yoktur.', ok: false, exp: 'Yağ ve sıvı bulaşan kâğıt/karton lifleri bozulur ve geri dönüşüm tesisinde reddedilir.' },
              { text: 'Geri dönüşüm kutularını tamamen kaldırmak gerekir.', ok: false, exp: 'Çözüm kutuları kaldırmak değil, doğru ayrıştırma bilinci ve net etiketleme oluşturmaktır.' }
            ]
          },
          eval: [
            {
              q: 'Geri dönüşüm zincirinin verimli çalışabilmesi için ilk ve en belirleyici aşama hangisidir?',
              opts: ['Atıkların kaynağında (ev, okul, iş yeri) temiz ve türlerine göre ayrıştırılması', 'Tüm çöplerin tek poşette sıkıştırılması', 'Atıkların denize bırakılması', 'Ürünlerin daha kalın ambalajlanması'],
              ans: 0,
              exp: 'Kaynağında temiz ayrıştırma yapılmadığında geri dönüştürülebilir malzemeler kirlenerek değerini kaybeder.'
            },
            {
              q: 'Sıfır Atık sisteminde **mavi** geri dönüşüm kutusu hangi atık türü için kullanılır?',
              opts: ['Kâğıt ve karton', 'Cam', 'Atık pil', 'Organik yemek artığı'],
              ans: 0,
              exp: 'Sıfır Atık renk standardında mavi kâğıt/karton, sarı plastik, yeşil cam, gri metal için kullanılır.'
            }
          ]
        },
        // 43
        {
          unit: 'ÇEVRE KORUMA',
          kazanim: 'Çevre koruma ile ilgili bir senaryo çalışmasında kendini yazılı ve sözlü olarak ifade eder.',
          topics: [
            '4.2. Sosyoduygusal Becerilere Göre Çevre Koruma',
            '4.2.1. Atıkların geri dönüşüm süreçleri',
            '4.2.2. Çevre koruma ile ilgili senaryo çalışması ve senaryonun yazılı/sözlü ifade edilmesi',
            '4.2.3. Çevre korumaya ilişkin alışkanlıklar, inançlar ve pratikler arasındaki ilişkilerin açıklanması',
            '4.2.4. Çevre koruma ile ilgili fikir ve görüşlerin yansıtılması',
            '4.2.5. Çevre koruma ile ilgili grup çalışmasının yapılması ve iş birliği içeresinde çalışmanın yürütülmesi',
            '4.2.6. Çevre koruma ile ilgili videonun izlenmesi ve bir ürünün tüketim sonrası geçtiği süreçlerin incelenmesi',
            '4.2.7. Alınacak önlemlerin çevre korumaya etkileri ve fikirlerin bireysel tasarlanarak yansıtılması'
          ],
          mode: 'case',
          theory: 'Çevre farkındalığını toplumda yaygınlaştırmak için yalnızca doğru bilgiye sahip olmak yetmez; çevre senaryolarını **ikna edici, somut verilerle destekli ve eyleme çağıran** bir dille yazılı (afiş, bildiri, blog) ve sözlü (sunum, münazara) olarak aktarabilmek gerekir. Suçlayıcı korku dili yerine **çözüm odaklı ve umut veren** iletişim çok daha yüksek davranış değişikliği sağlar.',
          points: [
            '**Veri + Hikâye:** Somut bir rakam ("Okulumuzda haftada 600 pet şişe...") çözüm çağrısını akılda kalıcı yapar.',
            '**Net eylem çağrısı:** Dinleyiciye tam olarak ne yapabileceği ("Mataranı getir, çift taraflı yazdır") söylenir.',
            '**Hedef kitleye uygunluk:** Öğrenciler, öğretmenler veya yöneticiler için üslup ve iletişim kanalı uyarlanır.'
          ],
          tip: 'Çevre afişi veya konuşması hazırlarken "Kirletmeyin!" gibi soyut yasaklar yerine **"1 ton kâğıdı geri dönüştürerek 17 ağacı koru!"** gibi pozitif ve somut mesajlar kullan.',
          sim: {
            scenario: 'Okulunuzda gereksiz kâğıt baskı kullanımını azaltmak için öğrenci ve öğretmenlere yönelik bir çağrı metni yazıyorsun. En etkili yazılı ifade hangisidir?',
            options: [
              { text: '"Kâğıt harcayan herkes doğa düşmanıdır!"', ok: false, exp: 'Suçlayıcı ve sert üslup insanları savunmaya iter, kalıcı iş birliği sağlamaz.' },
              { text: '"Dijital paylaşım ve çift taraflı yazdırma ile okulumuzda kâğıt tüketimini %40 azaltabilir, her dönem onlarca ağacı koruyabiliriz. Haydi yazdırırken bir kez daha düşünelim!"', ok: true, exp: 'Somut çözüm, ölçülebilir fayda ve kapsayıcı dil davranış değişimini güçlü biçimde teşvik eder.' },
              { text: '"Kâğıt hakkında bir şeyler yapalım."', ok: false, exp: 'Belirsiz ve eylem önerisi olmayan ifadeler harekete geçirici değildir.' }
            ]
          },
          eval: [
            {
              q: 'Çevre koruma farkındalığı oluşturmak için hazırlanan yazılı ve sözlü mesajlarda hangi yaklaşım davranış değişikliğini en çok destekler?',
              opts: ['Somut verilerle desteklenmiş, çözüm öneren ve uygulanabilir eylem çağrısı içeren pozitif dil', 'Sadece genel suçlamalar', 'Anlaşılmaz uzun akademik terimler', 'Konudan uzak şakalar'],
              ans: 0,
              exp: 'Somut fayda ve kolay uygulanabilir adım sunan mesajlar dinleyiciyi doğrudan eyleme geçirir.'
            },
            {
              q: 'Çevre senaryosu sunumunda "okulumuzun su tüketimi" gibi yerel ve yakın örnekler kullanmanın yararı nedir?',
              opts: ['Dinleyicinin sorunu kendi yaşamıyla ilişkilendirip sahiplenmesini sağlar', 'Konuyu daraltıp önemsizleştirir', 'Sadece süreyi doldurur', 'Veri toplamayı zorlaştırır'],
              ans: 0,
              exp: 'Yakın çevre örnekleri empatiyi ve kişisel sorumluluk hissini güçlendirir.'
            }
          ]
        },
        // 44
        {
          unit: 'ÇEVRE KORUMA',
          kazanim: 'Sahip olduğu değerlerin çevre korumaya yönelik davranışlarına etkisini fark eder.',
          topics: [
            '4.2. Sosyoduygusal Becerilere Göre Çevre Koruma',
            '4.2.1. Atıkların geri dönüşüm süreçleri',
            '4.2.2. Çevre koruma ile ilgili senaryo çalışması ve senaryonun yazılı/sözlü ifade edilmesi',
            '4.2.3. Çevre korumaya ilişkin alışkanlıklar, inançlar ve pratikler arasındaki ilişkilerin açıklanması',
            '4.2.4. Çevre koruma ile ilgili fikir ve görüşlerin yansıtılması',
            '4.2.5. Çevre koruma ile ilgili grup çalışmasının yapılması ve iş birliği içeresinde çalışmanın yürütülmesi',
            '4.2.6. Çevre koruma ile ilgili videonun izlenmesi ve bir ürünün tüketim sonrası geçtiği süreçlerin incelenmesi',
            '4.2.7. Alınacak önlemlerin çevre korumaya etkileri ve fikirlerin bireysel tasarlanarak yansıtılması'
          ],
          mode: 'case',
          theory: 'Bireylerin sahip olduğu **israftan kaçınma, gelecek nesillere karşı sorumluluk, canlılara merhamet ve emanet bilinci** gibi değerler günlük tüketim alışkanlıklarını doğrudan şekillendirir. Değerler ile günlük pratikler arasındaki **tutarsızlığı fark etmek** (ör. doğayı sevdiğini söyleyip tek kullanımlık plastik tüketmek) kalıcı çevre dostu alışkanlıklar geliştirmenin ilk basamağıdır.',
          points: [
            '**Değer-davranış tutarlılığı:** Çevreye duyarlı olduğunu düşünmek yetmez; elektrik, su, gıda ve teknoloji tüketiminde bunu uygulamak gerekir.',
            '**Kültürel miras:** Geleneklerimizdeki "israf etmeme" ve "doğayı gelecek nesillerden ödünç alma" değerleri sürdürülebilirlikle birebir örtüşür.',
            '**Küçük alışkanlıkların gücü:** Boş odanın ışığını kapatmak, çalışan cihazı moda diye değiştirmemek büyük toplam etki yaratır.'
          ],
          tip: 'Yeni bir teknolojik cihaz veya eşya almadan önce kendine 24 saat süre verip **"Buna gerçekten ihtiyacım var mı?"** sorusunu sormak israfı hızla azaltır.',
          sim: {
            scenario: 'Telefonun hâlâ sorunsuz çalışıyor ama yeni renkli bir model çıktığı için değiştirip eskisini çekmeceye atmayı düşünüyorsun. Sahip olduğun israftan kaçınma ve çevre değerleri açısından hangisi daha tutarlıdır?',
            options: [
              { text: 'Mevcut cihazım işimi gördüğü sürece kullanmaya devam ederim; gerçekten ihtiyaç olduğunda eskisini de yeniden kullanıma veya yetkili geri dönüşüme kazandırırım.', ok: true, exp: 'Cihaz ömrünü uzatmak maden çıkarımı, üretim enerjisi ve elektronik atık miktarını ciddi biçimde azaltır.' },
              { text: 'Her yıl yeni model almak çevreye hiçbir zarar vermez.', ok: false, exp: 'Her yeni akıllı telefon üretimi yüksek karbon salımı, nadir toprak elementi madenciliği ve e-atık üretir.' },
              { text: 'Eski telefonu normal çöpe atıp yenisini alırım.', ok: false, exp: 'Hem gereksiz tüketim hem de tehlikeli e-atık kirliliği oluşturur.' }
            ]
          },
          eval: [
            {
              q: 'Çevre koruma bilincinde "değer-davranış tutarlılığı" neyi ifade eder?',
              opts: ['Sadece çevreyle ilgili güzel sözler paylaşmayı', 'İnanılan çevre ve tasarruf değerlerini günlük tüketim ve atık alışkanlıklarına gerçekten yansıtmayı', 'Yalnızca başkalarını eleştirmeyi', 'Hiçbir değişiklik yapmamayı'],
              ans: 1,
              exp: 'Değerlerin günlük seçimlere (enerji, su, alışveriş, atık) yansıması gerçek çevre sorumluluğudur.'
            },
            {
              q: 'Aşağıdaki günlük alışkanlıklardan hangisi sürdürülebilirlik ve israftan kaçınma değerleriyle doğrudan uyumludur?',
              opts: ['Kullanılmayan bilgisayar ve lambaları kapatmak, tekrar doldurulabilir matara kullanmak', 'Musluğu diş fırçalarken açık bırakmak', 'Her gün tek kullanımlık plastik bardak tüketmek', 'Sağlam cihazları sıkça yenisiyle değiştirmek'],
              ans: 0,
              exp: 'Enerji tasarrufu ve tek kullanımlık tüketimi azaltma sürdürülebilir değerlerin somut yansımasıdır.'
            }
          ]
        },
        // 45
        {
          unit: 'ÇEVRE KORUMA',
          kazanim: 'Çevre koruma ile ilgili farklı fikirleri ve düşünceleri dikkate alır.',
          topics: [
            '4.2. Sosyoduygusal Becerilere Göre Çevre Koruma',
            '4.2.1. Atıkların geri dönüşüm süreçleri',
            '4.2.2. Çevre koruma ile ilgili senaryo çalışması ve senaryonun yazılı/sözlü ifade edilmesi',
            '4.2.3. Çevre korumaya ilişkin alışkanlıklar, inançlar ve pratikler arasındaki ilişkilerin açıklanması',
            '4.2.4. Çevre koruma ile ilgili fikir ve görüşlerin yansıtılması',
            '4.2.5. Çevre koruma ile ilgili grup çalışmasının yapılması ve iş birliği içeresinde çalışmanın yürütülmesi',
            '4.2.6. Çevre koruma ile ilgili videonun izlenmesi ve bir ürünün tüketim sonrası geçtiği süreçlerin incelenmesi',
            '4.2.7. Alınacak önlemlerin çevre korumaya etkileri ve fikirlerin bireysel tasarlanarak yansıtılması'
          ],
          mode: 'case',
          theory: 'Çevre sorunları ekonomik, sosyal ve teknik boyutları olan çok yönlü meselelerdir; örneğin bir bölgede yenilenebilir enerji santrali kurulurken ekoloji, yerel geçim kaynakları ve enerji ihtiyacı üzerine farklı görüşler ortaya çıkabilir. Farklı paydaşların düşüncelerini dinlemek ve **bilimsel veriler ışığında ortak zeminde buluşmak** kalıcı çevre politikalarının temelidir.',
          points: [
            '**Paydaş çeşitliliği:** Vatandaşlar, bilim insanları, sanayiciler ve gençler aynı çevre sorununa farklı açılardan yaklaşabilir.',
            '**Ortak akıl:** Tek taraflı dayatmalar yerine katılımcı çözümler toplumca daha kolay sahiplenilir.',
            '**Kanıta dayalı diyalog:** Farklı görüşler bilimsel çevre etki verileriyle birlikte değerlendirilir.'
          ],
          tip: 'Çevre tartışmalarında farklı önerileri "ya hep ya hiç" diye reddetmek yerine her fikrin uygulanabilir güçlü yanını ortak plana kat.',
          sim: {
            scenario: 'Okulda "Yeşil Kampüs" projesi için bir grup yağmur suyu hasadı, diğer grup güneş enerjili şarj istasyonu, başka bir grup ise atık ayrıştırma istasyonları öneriyor. En kapsayıcı karar yaklaşımı nedir?',
            options: [
              { text: 'Tüm önerileri dinleyip bütçe, etki ve uygulanabilirliğe göre aşamalı bir öncelik planında (ör. kısa vadede ayrıştırma, orta vadede güneş şarjı) birleştirmek', ok: true, exp: 'Farklı fikirleri yok saymak yerine önceliklendirip aşamalı plana almak hem katılımı hem proje etkisini artırır.' },
              { text: 'Sadece en yüksek sesle konuşanın fikrini seçip diğerlerini dinlememek', ok: false, exp: 'Katılımcılığı engelleyen tutumlar ekip desteğini ve en iyi fikri bulma şansını yok eder.' },
              { text: 'Fikir çokluğu olduğu için projeyi iptal etmek', ok: false, exp: 'Fikir zenginliği engel değil, doğru değerlendirildiğinde büyük bir avantajdır.' }
            ]
          },
          eval: [
            {
              q: 'Çevre koruma projelerinde farklı paydaşların görüşlerini dikkate almanın en önemli avantajı nedir?',
              opts: ['Hem ekolojik hem sosyal-ekonomik açıdan dengeli ve sahiplenilen çözümler üretilmesi', 'Kararların tamamen belirsizleşmesi', 'Sadece tek bir grubun çıkarının korunması', 'Bilimsel verilerin dışlanması'],
              ans: 0,
              exp: 'Katılımcı karar süreçleri projelerin toplum tarafından benimsenmesini ve uzun ömürlü olmasını sağlar.'
            },
            {
              q: 'Farklı çevre çözümleri arasında seçim yaparken en güvenilir rehber nedir?',
              opts: ['Bilimsel veriler, çevresel etki ölçütleri ve açık paydaş diyaloğu', 'Sosyal medya söylentileri', 'Kişisel kırgınlıklar', 'Rastgele kura'],
              ans: 0,
              exp: 'Nesnel çevre etki verileriyle desteklenen katılımcı diyalog en sağlıklı kararları doğurur.'
            }
          ]
        },
        // 46
        {
          unit: 'ÇEVRE KORUMA',
          kazanim: 'Grup çalışmaları sırasında arkadaşları ile iş birliği içinde çalışır.',
          topics: [
            '4.2. Sosyoduygusal Becerilere Göre Çevre Koruma',
            '4.2.1. Atıkların geri dönüşüm süreçleri',
            '4.2.2. Çevre koruma ile ilgili senaryo çalışması ve senaryonun yazılı/sözlü ifade edilmesi',
            '4.2.3. Çevre korumaya ilişkin alışkanlıklar, inançlar ve pratikler arasındaki ilişkilerin açıklanması',
            '4.2.4. Çevre koruma ile ilgili fikir ve görüşlerin yansıtılması',
            '4.2.5. Çevre koruma ile ilgili grup çalışmasının yapılması ve iş birliği içeresinde çalışmanın yürütülmesi',
            '4.2.6. Çevre koruma ile ilgili videonun izlenmesi ve bir ürünün tüketim sonrası geçtiği süreçlerin incelenmesi',
            '4.2.7. Alınacak önlemlerin çevre korumaya etkileri ve fikirlerin bireysel tasarlanarak yansıtılması'
          ],
          mode: 'case',
          theory: 'Çevre koruma eylemleri (okul atık haritalama, e-atık ve pil toplama kampanyası, enerji denetimi, fidan dikimi) tek kişinin bireysel çabasından çok **kolektif grup iş birliğiyle** büyük ve kalıcı toplumsal etki yaratır. Grup çalışmasında ortak hedef etrafında adil rol paylaşımı yapmak (tanıtım, kat sorumluluğu, ölçüm/kayıt, yetkili geri dönüşüm teslimi), düzenli iletişim kurmak ve sorumlulukları zamanında yerine getirmek çevre projelerini tek günlük etkinlik olmaktan çıkarıp okul kültürüne dönüştürür.',
          points: [
            '**Kolektif etki:** 1 öğrencinin çabası değerlidir; 30 öğrencinin koordineli çalışması tüm okulun alışkanlığını değiştirir.',
            '**Net roller:** Veri toplama, afiş/dijital içerik, kutu yerleşimi ve sonuç takibi ekip üyelerince paylaşılır.',
            '**Süreklilik:** Tek günlük kampanya yerine nöbetleşe takip sistemiyle alışkanlık kalıcı hâle getirilir.'
          ],
          tip: 'Çevre kulübü veya proje gruplarında her hafta elde edilen somut sonucu ("Bu hafta 42 kg kâğıt topladık!") panoda paylaşmak ekip motivasyonunu canlı tutar.',
          sim: {
            scenario: 'Sınıfınız okul genelinde e-atık ve pil toplama kampanyası başlatıyor. Kampanyanın başarıya ulaşması için en etkili grup iş birliği modeli hangisidir?',
            options: [
              { text: 'Tanıtım/afiş, kat sorumluluğu, tartım-kayıt ve belediye/yetkili teslimat koordinasyonunu ekip içinde paylaştırıp haftalık takip yapmak', ok: true, exp: 'Her aşamanın sahiplenildiği düzenli görev dağılımı kampanyanın sürdürülebilirliğini ve yüksek katılımı garanti eder.' },
              { text: 'Sadece kapıya bir kutu koyup kimsenin ilgilenmemesi', ok: false, exp: 'Takip ve bilgilendirme yapılmayan kutular kısa sürede normal çöple dolar.' },
              { text: 'Tüm işleri tek bir gönüllüye yüklemek', ok: false, exp: 'Tek kişinin üstlendiği kampanyalar hızla tükenir ve takım ruhu oluşmaz.' }
            ]
          },
          eval: [
            {
              q: 'Bir okul çevre kampanyasının tek seferlik etkinlik olarak kalmayıp kalıcı davranışa dönüşmesi için grup çalışmasında hangisi en etkilidir?',
              opts: ['Dönüşümlü görev paylaşımı ve düzenli sonuç takibi yapmak', 'Sadece açılış günü fotoğraf çekmek', 'Sorumlulukları belirsiz bırakmak', 'Yalnızca tek sınıfla sınırlı kalmak'],
              ans: 0,
              exp: 'Sürdürülebilir görev paylaşımı ve ölçülebilir takip, çevre projelerini kalıcı kültüre dönüştürür.'
            },
            {
              q: 'Grup içinde bir üye kendi görevinde aksama yaşadığında iş birliği kültürüne uygun tepki nedir?',
              opts: ['Zamanında iletişime geçip ekipçe destek ve yeniden dengeleme sağlamak', 'Durumu gizlemek', 'Arkadaşı dışlamak', 'Projeyi yarıda bırakmak'],
              ans: 0,
              exp: 'Açık iletişim ve karşılıklı destek takımın ortak hedefe ulaşmasını sağlar.'
            }
          ]
        },
        // 47
        {
          unit: 'ÇEVRE KORUMA',
          kazanim: 'Bireysel olarak çevre koruma ile ilgili fikirlerini planlayarak kendi öğrenmesinin sorumluluğunu alır.',
          topics: [
            '4.2. Sosyoduygusal Becerilere Göre Çevre Koruma',
            '4.2.1. Atıkların geri dönüşüm süreçleri',
            '4.2.2. Çevre koruma ile ilgili senaryo çalışması ve senaryonun yazılı/sözlü ifade edilmesi',
            '4.2.3. Çevre korumaya ilişkin alışkanlıklar, inançlar ve pratikler arasındaki ilişkilerin açıklanması',
            '4.2.4. Çevre koruma ile ilgili fikir ve görüşlerin yansıtılması',
            '4.2.5. Çevre koruma ile ilgili grup çalışmasının yapılması ve iş birliği içeresinde çalışmanın yürütülmesi',
            '4.2.6. Çevre koruma ile ilgili videonun izlenmesi ve bir ürünün tüketim sonrası geçtiği süreçlerin incelenmesi',
            '4.2.7. Alınacak önlemlerin çevre korumaya etkileri ve fikirlerin bireysel tasarlanarak yansıtılması'
          ],
          mode: 'case',
          theory: 'Çevre korumada kalıcı dönüşüm, bireyin kendi yaşam alanından başlayarak **kişisel çevre eylem planı** oluşturmasıyla başlar. Kendi haftalık su, elektrik, kâğıt ve plastik tüketimini ölçmek; azaltma hedefleri koymak ve bir ürünün **tüketim sonrası yolculuğunu** araştırarak bilinçli kararlar almak bireysel öğrenme sorumluluğunun somut göstergesidir.',
          points: [
            '**Kişisel atık günlüğü:** 1 hafta boyunca ürettiğin atıkları not etmek en büyük israf kaynağını anında gösterir.',
            '**Dijital karbon farkındalığı:** Gereksiz bulut dosya yığınlarını silmek ve cihaz güç tasarrufu modunu kullanmak da çevre korumadır.',
            '**Öz izleme:** Aylık hedeflerle kendi ilerlemeni ölçüp yeni adımlar planlarsın.'
          ],
          tip: 'Bilgisayarının uyku/güç tasarrufu süresini 10 dakikaya ayarlamak ve gereksiz otomatik çalışan uygulamaları kapatmak yıl boyunca ciddi elektrik tasarrufu sağlar.',
          sim: {
            scenario: 'Evinde ve okulda kendi karbon ve atık ayak izini azaltmak için bireysel bir plan yapıyorsun. En somut ve sürdürülebilir kişisel plan hangisidir?',
            options: [
              { text: '1 hafta kendi plastik/enerji kullanımımı kaydedip, matara kullanma + bekleme modundaki cihazları prizden kapatma + kâğıtları ayrıştırma hedefi koyup ay sonu değerlendirmek', ok: true, exp: 'Mevcut durumu ölçmek, uygulanabilir kişisel alışkanlıklar planlamak ve sonuçları izlemek öz sorumluluğun en iyi örneğidir.' },
              { text: 'Önce büyük fabrikalar değişsin, benim bireysel çabamın önemi yok diye beklemek', ok: false, exp: 'Bireysel tüketim tercihleri milyonlarca kişiyle birleştiğinde piyasa ve çevre üzerinde büyük etki oluşturur.' },
              { text: 'Sadece çevre günü afişi beğenip hiçbir alışkanlığımı değiştirmemek', ok: false, exp: 'Somut davranış değişikliği olmadan yalnızca sembolik destek yetersiz kalır.' }
            ]
          },
          eval: [
            {
              q: 'Bireysel çevre koruma planı yaparken ilk hafta kendi atık ve enerji tüketimini kaydetmenin temel amacı nedir?',
              opts: ['Mevcut alışkanlıkları nesnel görüp en etkili azaltma hedeflerini belirlemek', 'Atık miktarını artırmak', 'Sadece defter doldurmak', 'Başkalarıyla yarışıp övünmek'],
              ans: 0,
              exp: 'Ölçemediğiniz bir alışkanlığı yönetemezsiniz; mevcut durum tespiti gerçekçi planlamanın temelidir.'
            },
            {
              q: 'Bir ürünün tüketim sonrası geçtiği süreçleri araştıran bir öğrencinin edineceği en önemli farkındalık hangisidir?',
              opts: ['Çöpe atılan bir maddenin "yok olmadığını", doğada onlarca-yüzlerce yıl kaldığını veya geri dönüşümle kaynağa dönebileceğini görmek', 'Çöplerin kendiliğinden buharlaştığını düşünmek', 'Ambalaj seçiminin önemsiz olduğunu görmek', 'Tüketimi sınırsız artırmak'],
              ans: 0,
              exp: 'Ürün yaşam döngüsü bilinci daha az atık üreten sorumlu tüketici kararları almayı sağlar.'
            }
          ]
        },
        // 48
        {
          unit: 'ÇEVRE KORUMA',
          kazanim: 'Çevre koruma ile ilgili bir problemin farklı çözüm yollarını araştırır.',
          topics: [
            '4.3. Üst Bilişsel Becerilere Göre Çevre Koruma',
            '4.3.1. Çevre koruma ile ilgili problemin çözüm yollarının incelenmesi',
            '4.3.2. Atıkların çevreye etkileri',
            '4.3.3. Çevre korumanın sınıflandırılması ve sınıflandırma ölçütleri',
            '4.3.4. Çevre koruma ile ilgili problem çözümü için strateji geliştirme işlemleri ve izlenecek adımlar',
            '4.3.5. Çevre koruma senaryo problemin incelenmesi ve analizi',
            '4.3.6. Senaryo problemin çözümüne yönelik geliştirilen fikirlerin gerekçelendirme nedenleri ve etkileri'
          ],
          mode: 'case',
          theory: 'Su kıtlığı, plastik kirliliği, enerji israfı veya e-atık birikimi gibi çevre problemlerinin tek bir sihirli çözümü yoktur; **teknolojik** (sensörlü musluk/aydınlatma), **davranışsal/eğitsel** (farkındalık kampanyaları), **tasarım odaklı** (depozitolu/tekrar kullanılabilir ambalaj) ve **yönetsel** (sıfır atık politikası) çözüm yolları birlikte araştırılıp karşılaştırılır.',
          points: [
            '**Çok boyutlu araştırma:** Aynı çevre sorunu için teknolojik, eğitsel ve organizasyonel alternatifler taranır.',
            '**Maliyet-etki analizi:** Kısa vadede hızlı sonuç veren çözümlerle uzun vadeli altyapı yatırımları dengelenir.',
            '**İyi örnek inceleme:** Başarılı "Yeşil Okul" ve "Sıfır Atık" belediye uygulamalarından ilham alınır.'
          ],
          tip: 'Çevre çözümlerini araştırırken **enerji tasarrufu sağlayan küçük bir teknolojik dokunuşu** (ör. sensörlü lamba) **kullanıcı alışkanlığı eğitimiyle** birleştirmek etkiyi katlar.',
          sim: {
            scenario: 'Okul lavabolarındaki su tüketimini azaltmak için çözüm yolları araştırıyorsun. En kapsamlı çözüm araştırması hangisidir?',
            options: [
              { text: 'Perlatör (hava karıştırıcı) başlık takılması, sensörlü/zaman ayarlı musluk, sızıntı kontrolü ve öğrenci su tasarrufu farkındalığı alternatiflerini maliyet-tasarruf açısından kıyaslamak', ok: true, exp: 'Teknik, bakım ve davranışsal alternatifleri birlikte incelemek en verimli ve uygulanabilir çözümü bulmayı sağlar.' },
              { text: 'Suların günün yarısında tamamen kesilmesini önermek', ok: false, exp: 'Hijyen ve sağlığı bozan yasaklayıcı yöntemler doğru bir çevre çözümü değildir.' },
              { text: 'Sadece tek bir pahalı ürüne bakıp başka seçenek araştırmamak', ok: false, exp: 'Alternatifleri araştırmamak daha ekonomik ve etkili çözümleri (ör. düşük maliyetli perlatör) kaçırmaya yol açar.' }
            ]
          },
          eval: [
            {
              q: 'Bir çevre sorununa yönelik farklı çözüm yollarını araştırırken aşağıdakilerden hangisinin karşılaştırılması gerekir?',
              opts: ['Çevresel etki, uygulama maliyeti, sürdürülebilirlik ve toplumsal kabul', 'Sadece çözüm adının kısalığı', 'Yalnızca afiş rengi', 'Hiçbir ölçüt gerekmez'],
              ans: 0,
              exp: 'Çok kriterli değerlendirme hem ekolojik hem ekonomik olarak en doğru çözümün seçilmesini sağlar.'
            },
            {
              q: 'Musluk uçlarına takılarak suya hava karıştıran ve akış hissini bozmadan %40\'a kadar su tasarrufu sağlayan basit teknik çözüm hangisidir?',
              opts: ['Perlatör (akış düzenleyici)', 'Ağ anahtarı', 'Voltaj regülatörü', 'Termal macun'],
              ans: 0,
              exp: 'Perlatör düşük maliyetle yüksek oranda su tasarrufu sağlayan etkili bir çevre mühendisliği çözümüdür.'
            }
          ]
        },
        // 49
        {
          unit: 'ÇEVRE KORUMA',
          kazanim: 'Çevre koruma ile ilgili verilenleri benzerlik ve farklılıklara göre sınıflandırır.',
          topics: [
            '4.3. Üst Bilişsel Becerilere Göre Çevre Koruma',
            '4.3.1. Çevre koruma ile ilgili problemin çözüm yollarının incelenmesi',
            '4.3.2. Atıkların çevreye etkileri',
            '4.3.3. Çevre korumanın sınıflandırılması ve sınıflandırma ölçütleri',
            '4.3.4. Çevre koruma ile ilgili problem çözümü için strateji geliştirme işlemleri ve izlenecek adımlar',
            '4.3.5. Çevre koruma senaryo problemin incelenmesi ve analizi',
            '4.3.6. Senaryo problemin çözümüne yönelik geliştirilen fikirlerin gerekçelendirme nedenleri ve etkileri'
          ],
          mode: 'case',
          theory: 'Çevre koruma verileri belirli **sınıflandırma ölçütlerine** göre gruplanır: atıklar **geri dönüştürülebilir** (kâğıt, cam, metal, plastik), **organik/kompostlanabilir** (bitkisel atıklar), **tehlikeli/özel** (pil, e-atık, tıbbi atık, kimyasal) olarak; enerji kaynakları ise **yenilenebilir** (güneş, rüzgâr, jeotermal) ve **yenilenemez/fosil** (kömür, petrol, doğalgaz) şeklinde sınıflandırılır.',
          points: [
            '**Atık sınıflandırma ölçütü:** Doğada bozunma süresi, geri kazanım olanağı ve toksik/tehlikeli içerik.',
            '**Enerji sınıflandırması:** Yenilenebilir kaynaklar tükenmez ve düşük karbonludur; fosil yakıtlar sınırlıdır ve sera gazı üretir.',
            '**Doğru bertaraf:** Her sınıfın toplama, taşıma ve işleme yöntemi farklıdır.'
          ],
          tip: 'Bir malzemenin "doğal görünmesi" her zaman her yere atılabileceği anlamına gelmez; ancak **organik gıda atıkları** kompostla gübreye dönerken **tehlikeli atıklar** (pil, toner) özel tesislere gitmelidir.',
          sim: {
            scenario: 'Bilişim atölyesinde biriken boş yazıcı toneri, karton kutu, plastik su şişesi ve elma kabuğunu çevre koruma ölçütlerine göre nasıl sınıflandırırsın?',
            options: [
              { text: 'Hepsi ofis atığı olduğu için tek sınıfta toplanır.', ok: false, exp: 'Tehlikeli, geri dönüştürülebilir ve organik atıklar farklı işlem süreçlerine tabidir.' },
              { text: 'Toner → Tehlikeli/Özel atık; Karton ve Plastik → Geri dönüştürülebilir ambalaj atığı; Elma kabuğu → Organik/Kompostlanabilir atık', ok: true, exp: 'İçerik ve bertaraf ölçütüne göre yapılan bu sınıflandırma her atığın doğru işleme gitmesini sağlar.' },
              { text: 'Yalnızca ağırlıklarına göre ağır ve hafif diye ayrılır.', ok: false, exp: 'Ağırlık çevresel etki ve geri dönüşüm süreci için doğru bir sınıflandırma ölçütü değildir.' }
            ]
          },
          eval: [
            {
              q: 'Güneş, rüzgâr ve hidroelektrik ile kömür, petrol ve doğalgazı ayıran temel çevre sınıflandırma ölçütü hangisidir?',
              opts: ['Yenilenebilir olma ve karbon salım düzeyi', 'Renkleri', 'Bulundukları kıta', 'Alfabetik sıra'],
              ans: 0,
              exp: 'İlk grup doğada kendini yenileyen temiz enerji kaynakları; ikinci grup tükenen fosil yakıtlardır.'
            },
            {
              q: 'Aşağıdaki atıklardan hangisi "tehlikeli/özel atık" sınıfında yer alır ve kesinlikle evsel çöpe atılmamalıdır?',
              opts: ['Bozuk lityum pil ve eski yazıcı toner kartuşu', 'Temiz gazete kâğıdı', 'Meyve kabuğu', 'Karton koli'],
              ans: 0,
              exp: 'Piller ve tonerler toksik kimyasallar ve ağır metaller içerdiği için özel atık sınıfındadır.'
            }
          ]
        },
        // 50
        {
          unit: 'ÇEVRE KORUMA',
          kazanim: 'Çevre koruma ile ilgili problemi çözmek için yenilikçi düşünmeyle strateji geliştirir.',
          topics: [
            '4.3. Üst Bilişsel Becerilere Göre Çevre Koruma',
            '4.3.1. Çevre koruma ile ilgili problemin çözüm yollarının incelenmesi',
            '4.3.2. Atıkların çevreye etkileri',
            '4.3.3. Çevre korumanın sınıflandırılması ve sınıflandırma ölçütleri',
            '4.3.4. Çevre koruma ile ilgili problem çözümü için strateji geliştirme işlemleri ve izlenecek adımlar',
            '4.3.5. Çevre koruma senaryo problemin incelenmesi ve analizi',
            '4.3.6. Senaryo problemin çözümüne yönelik geliştirilen fikirlerin gerekçelendirme nedenleri ve etkileri'
          ],
          mode: 'case',
          theory: 'Çevre problemlerinde **yenilikçi düşünme**, geleneksel "yasakla-uyar" kalıbının dışına çıkıp **ileri dönüşüm (upcycling)**, **oyunlaştırma (gamification)**, **IoT tabanlı akıllı enerji/sulama yönetimi** ve **döngüsel ekonomi** modelleriyle katma değer üreten stratejiler geliştirmektir. Strateji; hedef, adımlar, kaynaklar ve başarı ölçütleriyle somut bir yol haritasına dönüştürülür.',
          points: [
            '**İleri dönüşüm (Upcycling):** Atık malzemeyi parçalayıp eritmeden daha yüksek değerli yeni bir ürüne dönüştürmektir.',
            '**Oyunlaştırma:** Geri dönüşüm veya enerji tasarrufunda sınıf puanı/rozeti gibi teşvikler katılımı hızla artırır.',
            '**Akıllı yeşil teknoloji:** Sensörlü aydınlatma, akıllı prizler ve dijital takip panoları israfı otomatik engeller.'
          ],
          tip: 'Yenilikçi çevre stratejisi tasarlarken **"Bunu eğlenceli, otomatik veya ödüllendirici nasıl yapabiliriz?"** sorusu harika fikirler doğurur.',
          sim: {
            scenario: 'Okulda plastik şişe geri dönüşüm kutuları yeterince kullanılmıyor. Yenilikçi düşünmeyle geliştirilebilecek en etkili strateji hangisidir?',
            options: [
              { text: 'QR/puan takipli oyunlaştırılmış "Yeşil Sınıf" ligi kurup toplanan şişelerle okul kütüphanesi veya sokak hayvanları için mama desteği oluşturmak', ok: true, exp: 'Oyunlaştırma ve somut sosyal fayda bağlantısı öğrencilerin geri dönüşümü gönüllü ve kalıcı alışkanlığa çevirmesini sağlar.' },
              { text: 'Aynı siyah-beyaz uyarı kâğıdından 100 tane daha bastırıp her yere yapıştırmak', ok: false, exp: 'Fazla kâğıt basmak hem yeni israf yaratır hem de mevcut soruna yenilikçi bir yaklaşım sunmaz.' },
              { text: 'Kutuları görünmeyen bodrum katına kaldırmak', ok: false, exp: 'Erişilebilirliği azaltmak geri dönüşüm oranını sıfıra düşürür.' }
            ]
          },
          eval: [
            {
              q: 'Kullanım dışı kalmış bir malzemeyi hammaddeye eritmeden daha yüksek işlevli ve özgün yeni bir ürüne dönüştürme yaklaşımına ne ad verilir?',
              opts: ['İleri dönüşüm (Upcycling)', 'Depolama', 'Yakma', 'Tüketim artışı'],
              ans: 0,
              exp: 'İleri dönüşüm yaratıcı tasarımla atığa daha yüksek kullanım ve estetik değeri kazandırır.'
            },
            {
              q: 'Ürünlerin tek kullanımlık tüketilip atıldığı doğrusal ekonomi yerine, onarım, paylaşım ve yeniden üretimle atığı sıfırlamayı amaçlayan model hangisidir?',
              opts: ['Döngüsel ekonomi (Circular Economy)', 'Tek kullanımlık model', 'Plansız tüketim', 'Kâğıt ekonomisi'],
              ans: 0,
              exp: 'Döngüsel ekonomi kaynakları mümkün olduğunca uzun süre değer döngüsünde tutarak atığı önler.'
            }
          ]
        },
        // 51
        {
          unit: 'ÇEVRE KORUMA',
          kazanim: 'Çevre koruma ile ilgili metinlerdeki problem durumunu eleştirel okuma ile analiz eder.',
          topics: [
            '4.3. Üst Bilişsel Becerilere Göre Çevre Koruma',
            '4.3.1. Çevre koruma ile ilgili problemin çözüm yollarının incelenmesi',
            '4.3.2. Atıkların çevreye etkileri',
            '4.3.3. Çevre korumanın sınıflandırılması ve sınıflandırma ölçütleri',
            '4.3.4. Çevre koruma ile ilgili problem çözümü için strateji geliştirme işlemleri ve izlenecek adımlar',
            '4.3.5. Çevre koruma senaryo problemin incelenmesi ve analizi',
            '4.3.6. Senaryo problemin çözümüne yönelik geliştirilen fikirlerin gerekçelendirme nedenleri ve etkileri'
          ],
          mode: 'case',
          theory: 'Çevre haberlerini, şirket sürdürülebilirlik reklamlarını ve vaka metinlerini **eleştirel okuma** ile incelemek; gerçek bilimsel veriler ile **"yeşil yıkama" (greenwashing — çevreci gibi görünen yanıltıcı pazarlama)** iddialarını birbirinden ayırmamızı sağlar. Metindeki kaynak güvenilirliği, sayısal kanıtlar ve göz ardı edilen yan etkiler mutlaka sorgulanmalıdır.',
          points: [
            '**Yeşil yıkama (Greenwashing):** Somut kanıt olmadan ürünün üzerine sadece yeşil yaprak simgesi veya "%100 doğa dostu" yazarak tüketiciyi yanıltmaktır.',
            '**Kanıt ve sertifika kontrolü:** Bağımsız çevre sertifikaları, ölçüm verileri ve yaşam döngüsü bilgileri aranır.',
            '**Eksik boyut sorgusu:** "Bu çözüm bir atığı azaltırken başka bir çevre sorunu (ör. yüksek enerji/su tüketimi) yaratıyor mu?"'
          ],
          tip: 'Bir üründe "çevre dostu" iddiası gördüğünde şu soruyu sor: **"Hangi bağımsız ölçüm veya sertifika bunu doğruluyor?"**',
          sim: {
            scenario: 'Bir ürün reklamında hiçbir sertifika veya oran verilmeden sadece yeşil arka plan üzerinde "Tamamen Doğa Dostu Plastik!" yazıyor. Eleştirel okuma yapan bir tüketici nasıl değerlendirir?',
            options: [
              { text: 'Yeşil renk ve "doğa dostu" sözü varsa kesinlikle güvenilirdir.', ok: false, exp: 'Kanıtsız çevreci sloganlar klasik yeşil yıkama (greenwashing) taktiğidir.' },
              { text: 'Somut veri, geri dönüşüm oranı veya bağımsız sertifika bulunmadığını fark edip bunun yeşil yıkama olabileceğini sorgularım.', ok: true, exp: 'Eleştirel okuma, kanıtsız pazarlama iddiaları ile doğrulanmış çevresel verileri ayırt etmeyi sağlar.' },
              { text: 'Sırf reklamı güzel diye on adet satın alırım.', ok: false, exp: 'Doğrulanmamış iddialarla fazla tüketim çevre koruma bilincine aykırıdır.' }
            ]
          },
          eval: [
            {
              q: 'Bir firmanın gerçekte kayda değer çevreci iyileştirme yapmadığı hâlde yanıltıcı slogan ve görsellerle kendini çevre dostu gibi sunmasına ne ad verilir?',
              opts: ['Yeşil yıkama (Greenwashing)', 'Sıfır Atık', 'Kompostlama', 'İleri dönüşüm'],
              ans: 0,
              exp: 'Greenwashing (yeşil yıkama), tüketiciyi bilimsel dayanağı olmayan çevreci imajla yanıltma yöntemidir.'
            },
            {
              q: 'Çevre koruma konulu bir metni eleştirel okuma ile analiz ederken hangisine öncelikle bakılmalıdır?',
              opts: ['İddiaların güvenilir bilimsel veriler ve bağımsız kaynaklarla desteklenip desteklenmediğine', 'Metindeki yazı rengine', 'Sayfa kenar boşluklarına', 'Başlıktaki ünlem sayısına'],
              ans: 0,
              exp: 'Kaynak güvenilirliği ve ölçülebilir kanıtlar eleştirel okumanın temel kriteridir.'
            }
          ]
        },
        // 52
        {
          unit: 'ÇEVRE KORUMA',
          kazanim: 'Neden sonuç ilişkisi kurarak çevre koruma ile ilgili bir probleme çözüm yolları bulur.',
          topics: [
            '4.3. Üst Bilişsel Becerilere Göre Çevre Koruma',
            '4.3.1. Çevre koruma ile ilgili problemin çözüm yollarının incelenmesi',
            '4.3.2. Atıkların çevreye etkileri',
            '4.3.3. Çevre korumanın sınıflandırılması ve sınıflandırma ölçütleri',
            '4.3.4. Çevre koruma ile ilgili problem çözümü için strateji geliştirme işlemleri ve izlenecek adımlar',
            '4.3.5. Çevre koruma senaryo problemin incelenmesi ve analizi',
            '4.3.6. Senaryo problemin çözümüne yönelik geliştirilen fikirlerin gerekçelendirme nedenleri ve etkileri'
          ],
          mode: 'case',
          theory: 'Çevre sorunlarında **neden-sonuç zincirini** doğru kurmak, yüzeysel temizlik yerine sorunu kaynağında kesen kalıcı çözümler üretmeyi sağlar. Örneğin bir okulda yüksek elektrik faturasının nedeni yalnızca ampul türü değil, teneffüs ve ders bitiminde açık unutulan monitör/akıllı tahta ve yetersiz gün ışığı kullanımı olabilir; her neden doğrudan hedefli bir çözümle eşleştirilip **gerekçelendirilir**.',
          points: [
            '**Neden → Etki → Çözüm → Beklenen Sonuç:** Her öneri hangi nedeni ortadan kaldırdığı ve hangi ölçülebilir faydayı sağlayacağıyla gerekçelendirilir.',
            '**Zincirleme etki:** Tek bir neden (ör. aşırı plastik ambalaj) hem çöp hacmini hem mikroplastik kirliliğini hem de karbon salımını büyütür.',
            '**Önleyici odak:** Kirlendikten sonra temizlemek pahalı ve zordur; kirlenme nedenini baştan kesmek en ekonomik çözümdür.'
          ],
          tip: 'Çevre çözüm önerini sunarken "Çünkü ... nedenini ortadan kaldırarak ... sonucunu sağlar" biçiminde gerekçelendirmek önerini çok daha ikna edici kılar.',
          sim: {
            scenario: 'Bilişim laboratuvarının elektrik tüketimi beklenenden %35 yüksek çıkıyor. İncelemede bilgisayarların ders bitiminde kapatılmadığı, uyku modunun devre dışı olduğu ve perdeler kapalıyken gündüz lambaların açık kaldığı görülüyor. Neden-sonuç odaklı çözüm hangisidir?',
            options: [
              { text: 'Otomatik 10 dk uyku/güç tasarrufu ilkesi tanımlamak, gün ışığından yararlanmak ve çıkış kontrol listesiyle bilgisayarların kapatılmasını sağlamak', ok: true, exp: 'Tespit edilen her üç kök nedene (otomatik uyku, gün ışığı, kapatma alışkanlığı) doğrudan çözüm üretmek tüketimi kalıcı olarak düşürür.' },
              { text: 'Ders süresini yarıya indirip bilgisayar kullanımını engellemek', ok: false, exp: 'Eğitimi aksatmak doğru bir enerji verimliliği çözümü değildir.' },
              { text: 'Faturayı görmezden gelip hiçbir ayar değiştirmemek', ok: false, exp: 'Nedenler giderilmedikçe enerji ve karbon israfı her ay katlanarak sürer.' }
            ]
          },
          eval: [
            {
              q: 'Bir çevre sorununu çözerken neden-sonuç ilişkisi kurmanın temel yararı nedir?',
              opts: ['Sorunun yalnızca görünen belirtisini değil, kaynağındaki kök nedeni hedefleyerek kalıcı çözüm üretmek', 'Çözümü karmaşıklaştırıp ertelemek', 'Veri toplamayı gereksiz kılmak', 'Sadece geçici temizlik yapmak'],
              ans: 0,
              exp: 'Kök neden giderildiğinde aynı çevre kirliliği veya israfı sürekli tekrarlanmaz.'
            },
            {
              q: 'Geliştirilen bir çevre çözüm önerisini "gerekçelendirmek" ne anlama gelir?',
              opts: ['Önerinin hangi nedene dayandığını, neden seçildiğini ve beklenen çevresel/ekonomik etkisini mantıklı kanıtlarla açıklamak', 'Öneriyi kimseye anlatmadan uygulamak', 'Sadece başlık yazmak', 'Diğer fikirleri eleştirmekle yetinmek'],
              ans: 0,
              exp: 'Gerekçelendirme çözümün mantıksal temelini ve ölçülebilir yararlarını şeffaf biçimde ortaya koyar.'
            }
          ]
        }
        // 53 (Ünite 5: GİRİŞİMCİ FİKİRLER, İŞ KURMA VE YÜRÜTME - 16 kazanım)
        ,{
          unit: 'GİRİŞİMCİ FİKİRLER, İŞ KURMA VE YÜRÜTME',
          kazanim: 'Girişimcilikle ile ilgili kavramları açıklar.',
          topics: [
            '5.1. Temel Okuryazarlık Becerilere Göre Girişimci Fikirler, İş Kurma ve Yürütme',
            '5.1.1. Girişimcilik ile ilgili temel kavramlar',
            '5.1.2. Günlük hayatta karşılaşılan başarılı iş fikirleri',
            '5.1.3. Başarılı iş fikrinin oluşması sürecinde etkili olan unsurlar'
          ],
          mode: 'case',
          theory: '**Girişimcilik**, toplumdaki karşılanmamış bir ihtiyacı veya pazardaki bir fırsatı fark ederek hesaplanmış risk alıp emek, sermaye, bilgi ve teknoloji kaynaklarını bir araya getirmek ve değer üreten yeni bir iş ya da proje kurmaktır. Girişimcilik yalnızca ticari kâr amaçlı değildir; toplumsal ve çevresel sorunları çözmeye odaklanan **sosyal girişimcilik**, yenilikçi yazılım/donanım geliştiren **teknoloji girişimciliği (startup)** ve mevcut kurum içinde yenilik yaratan **iç girişimcilik** türleri de vardır.',
          points: [
            '**Girişimci özellikleri:** Merak, fırsat görme, hesaplanmış risk alma, esneklik, problem çözme ve kararlılık.',
            '**Girişimcilik türleri:** Ticari girişimcilik, teknoloji girişimciliği (startup), sosyal girişimcilik ve iç girişimcilik.',
            '**Değer önerisi:** Başarılı her girişim müşterinin somut bir ağrı noktasını daha hızlı, ekonomik veya kaliteli çözer.'
          ],
          tip: 'Girişimci "gözü kapalı kumar oynayan" değil; veriye bakarak **hesaplanmış risk** alan ve belirsizliği planla yöneten kişidir.',
          sim: {
            scenario: 'Bir genç girişimci görme engelli bireylerin toplu taşımada durakları sesli takip edebilmesi için erişilebilir bir mobil uygulama geliştirip sürdürülebilir gelir modeliyle yaygınlaştırıyor. Bu girişim hangi kavramı en iyi örnekler?',
            options: [
              { text: 'Sosyal ve teknolojik girişimcilik (toplumsal fayda odaklı yenilikçi çözüm)', ok: true, exp: 'Toplumsal bir soruna sürdürülebilir ve yenilikçi teknoloji çözümü üretmek sosyal girişimciliğin en güçlü örneğidir.' },
              { text: 'Klasik memuriyet', ok: false, exp: 'Yeni bir ürün ve model kurarak risk almak girişimcilik faaliyetidir.' },
              { text: 'Hesapsız şans oyunu', ok: false, exp: 'İhtiyaç analizine ve sürdürülebilir modele dayalı çözümler şans değil planlı girişimciliktir.' }
            ]
          },
          eval: [
            {
              q: 'Birincil amacı kâr maksimizasyonundan ziyade toplumsal veya çevresel bir soruna sürdürülebilir çözüm üretmek olan girişimcilik türü hangisidir?',
              opts: ['Sosyal girişimcilik', 'Tekelcilik', 'Klasik komisyonculuk', 'İthalatçılık'],
              ans: 0,
              exp: 'Sosyal girişimler gelir modelini toplumsal/ekolojik faydayı büyütmek için kullanır.'
            },
            {
              q: 'Aşağıdakilerden hangisi başarılı bir girişimcinin temel özelliklerinden biridir?',
              opts: ['Fırsatları gözlemleme, hesaplanmış risk alma ve hatalardan hızla öğrenme', 'Hiç plan yapmadan tüm sermayeyi ilk gün harcamak', 'Müşteri geri bildirimlerini reddetmek', 'Değişime tamamen kapalı olmak'],
              ans: 0,
              exp: 'Girişimcilik; gözlem, esneklik, hesaplanmış risk ve sürekli öğrenme gerektirir.'
            }
          ]
        },
        // 54
        {
          unit: 'GİRİŞİMCİ FİKİRLER, İŞ KURMA VE YÜRÜTME',
          kazanim: 'Meslek grubuyla ilgili iş fikirleri oluşturarak bu fikirleri değerlendirir.',
          topics: [
            '5.1. Temel Okuryazarlık Becerilere Göre Girişimci Fikirler, İş Kurma ve Yürütme',
            '5.1.1. Girişimcilik ile ilgili temel kavramlar',
            '5.1.2. Günlük hayatta karşılaşılan başarılı iş fikirleri',
            '5.1.3. Başarılı iş fikrinin oluşması sürecinde etkili olan unsurlar'
          ],
          mode: 'case',
          theory: 'Bilişim teknolojileri alanında güçlü iş fikirleri; küçük işletmelerin web/e-ticaret ihtiyaçları, siber güvenlik danışmanlığı, 3B prototipleme, eğitim yazılımları, teknik bakım otomasyonu ve IoT çözümleri gibi gerçek piyasa boşluklarından doğar. Üretilen iş fikirleri **SWOT analizi** (Güçlü yönler, Zayıf yönler, Fırsatlar, Tehditler), **hedef kitle ihtiyacı** ve **teknik yapılabilirlik** ölçütleriyle değerlendirilir.',
          points: [
            '**İş fikri kaynakları:** Günlük hayatta yaşanan aksaklıklar, mesleki beceriler, yeni teknolojiler ve mevcut ürünlerin eksikleri.',
            '**SWOT Analizi:** İç faktörler (Güçlü/Zayıf yönler) ile dış çevre faktörleri (Fırsatlar/Tehditler) birlikte incelenir.',
            '**Değerlendirme kriteri:** "İnsanlar bunun için gerçekten ödeme yapmaya veya kullanmaya istekli mi?" sorusu test edilir.'
          ],
          tip: 'İş fikrine âşık olma, **çözdüğün probleme** odaklan; böylece müşteri verisine göre fikrini geliştirip iyileştirmek çok kolay olur.',
          sim: {
            scenario: 'Bilişim alanında iki iş fikri arasında kaldın: (A) Zaten ücretsiz onlarca benzeri olan sıradan bir hesap makinesi uygulaması, (B) Mahalle esnafının stok ve randevu takibini kolaylaştıran sade Türkçe mobil araç. İş fikri değerlendirmesine göre hangisi daha güçlüdür?',
            options: [
              { text: 'Fikir A, çünkü yapmak çok kolaydır.', ok: false, exp: 'Mevcut ücretsiz alternatiflerden fark yaratmayan bir fikir pazarda tutunamaz.' },
              { text: 'Fikir B, çünkü gerçek bir hedef kitlenin çözülmemiş pratik ihtiyacına değer önerisi sunuyor.', ok: true, exp: 'Somut bir müşteri problemini çözen ve farklılaşan iş fikirleri sürdürülebilir başarı şansına sahiptir.' },
              { text: 'İkisi de araştırma yapmadan hemen büyük bütçeyle reklam edilmelidir.', ok: false, exp: 'Hedef kitle doğrulaması yapmadan büyük yatırım yapmak yüksek risk taşır.' }
            ]
          },
          eval: [
            {
              q: 'Bir iş fikrinin içsel güçlü/zayıf yönleri ile dış çevredeki fırsat ve tehditlerini analiz eden stratejik araç hangisidir?',
              opts: ['SWOT Analizi', 'IPv4 Alt Ağlama', 'Norm Yazı', 'POST Testi'],
              ans: 0,
              exp: 'SWOT (Strengths, Weaknesses, Opportunities, Threats) iş fikrinin gerçekçi değerlendirmesini sağlar.'
            },
            {
              q: 'Başarılı bir iş fikrinin ortaya çıkmasında en kritik başlangıç noktası hangisidir?',
              opts: ['Pazardaki gerçek bir ihtiyacı veya çözülmemiş bir problemi gözlemlemek', 'Sadece en pahalı ofisi kiralamak', 'Rastgele bir logo çizmek', 'Rakipleri birebir kopyalamak'],
              ans: 0,
              exp: 'Gerçek bir kullanıcı sorununu daha iyi çözen fikirler güçlü talep görür.'
            }
          ]
        },
        // 55
        {
          unit: 'GİRİŞİMCİ FİKİRLER, İŞ KURMA VE YÜRÜTME',
          kazanim: 'İşletme ve işletme türleri ile ilgili temel kavramları açıklar.',
          topics: [
            '5.1.4. İşletme kavramı',
            '5.1.5. İşletmenin amaçları',
            '5.1.6. İşletme türleri ve özellikleri',
            '5.1.7. Bir işletmenin kurulması sürecindeki aşamaları',
            '5.1.8. İşletmenin faaliyet alanları ve kapasiteleri',
            '5.1.9. Pazarlama karması öğeleri (ürün, fiyat, dağıtım, tutundurma)',
            '5.1.10. Pazarlama karmasının oluşumu'
          ],
          mode: 'case',
          theory: '**İşletme**, insan ihtiyaçlarını karşılamak amacıyla üretim faktörlerini (emek, sermaye, doğal kaynak, girişimci ve teknoloji) bir araya getirerek mal veya hizmet üreten iktisadi birimdir. İşletmeler hukuki yapılarına göre **şahıs işletmesi**, **limited (Ltd. Şti.)** ve **anonim şirket (A.Ş.)**; büyüklüklerine göre **KOBİ (mikro, küçük, orta)** ve büyük işletme; faaliyet alanına göre ise **üretim, ticaret ve hizmet** işletmeleri olarak ayrılır.',
          points: [
            '**İşletmenin temel amaçları:** Kârlılık, süreklilik (büyüme) ve topluma hizmet/sosyal sorumluluk.',
            '**Pazarlama Karması (4P):** **Ürün (Product)**, **Fiyat (Price)**, **Dağıtım/Yer (Place)** ve **Tutundurma (Promotion)**.',
            '**Şahıs vs Sermaye şirketi:** Şahıs işletmesi hızlı ve düşük maliyetle kurulur; Limited/Anonim şirket kurumsallaşma ve ortaklık için uygundur.'
          ],
          tip: 'Pazarlama karmasının 4P\'sini aklında tut: **Ürün – Fiyat – Dağıtım – Tutundurma**; bunlardan biri bile hedef kitleyle uyumsuzsa satış aksar.',
          sim: {
            scenario: 'Yeni mezun bir yazılımcı düşük kuruluş maliyetiyle tek başına freelance yazılım ve web danışmanlığı hizmeti vermeye başlamak istiyor. Başlangıç için en uygun işletme türü ve faaliyet sınıfı hangisidir?',
            options: [
              { text: 'Şahıs işletmesi — Hizmet işletmesi', ok: true, exp: 'Şahıs işletmesi tek kişi için en hızlı, düşük maliyetli kurulum sunar; yazılım/danışmanlık hizmet işletmesi sınıfındadır.' },
              { text: 'Çok uluslu ağır sanayi holdingi', ok: false, exp: 'Tek kişilik yazılım danışmanlığı için gereksiz yüksek sermaye ve bürokrasi doğurur.' },
              { text: 'Kayıtsız ve faturasız çalışma', ok: false, exp: 'Kayıt dışı ticaret yasalara aykırıdır ve kurumsal müşterilerle çalışmayı engeller.' }
            ]
          },
          eval: [
            {
              q: 'Pazarlama karmasını oluşturan 4P öğeleri aşağıdakilerden hangisinde doğru verilmiştir?',
              opts: ['Ürün, Fiyat, Dağıtım, Tutundurma', 'Kablo, Modem, Switch, Router', 'Empati, Test, Kod, Satış', 'Kira, Vergi, Fatura, Maaş'],
              ans: 0,
              exp: '4P (Product, Price, Place, Promotion) ürün, fiyat, dağıtım kanalı ve tutundurma/iletişim öğeleridir.'
            },
            {
              q: 'Bilgisayar teknik servisi, yazılım geliştirme veya bulut barındırma sunan bir firma faaliyet alanına göre hangi işletme grubuna girer?',
              opts: ['Hizmet işletmesi', 'Maden işletmesi', 'Tarım kooperatifi', 'Orman işletmesi'],
              ans: 0,
              exp: 'Fiziksel hammadde işlemek yerine uzmanlık ve dijital çözüm sunan işletmeler hizmet işletmesidir.'
            }
          ]
        },
        // 56
        {
          unit: 'GİRİŞİMCİ FİKİRLER, İŞ KURMA VE YÜRÜTME',
          kazanim: 'İşletme kurma süreci ile ilgili planlama yapar.',
          topics: [
            '5.1.4. İşletme kavramı',
            '5.1.5. İşletmenin amaçları',
            '5.1.6. İşletme türleri ve özellikleri',
            '5.1.7. Bir işletmenin kurulması sürecindeki aşamaları',
            '5.1.8. İşletmenin faaliyet alanları ve kapasiteleri',
            '5.1.9. Pazarlama karması öğeleri (ürün, fiyat, dağıtım, tutundurma)',
            '5.1.10. Pazarlama karmasının oluşumu'
          ],
          mode: 'case',
          theory: 'Bir işletmenin kurulması rastgele dükkân açmakla değil, sistematik bir **iş planı** ve **kuruluş aşamaları** ile yürütülür: **iş fikri ve pazar araştırması**, **fizibilite (ekonomik, teknik, finansal, hukuki yapılabilirlik)**, **iş planı ve 4P pazarlama karması hazırlığı**, ardından **vergi dairesi, ticaret/esnaf odası, belediye ruhsatı ve SGK** gibi yasal kuruluş işlemleri tamamlanır.',
          points: [
            '**İş Planı:** İşletmenin hedef kitlesini, gelir-gider projeksiyonunu, rakiplerini ve büyüme yol haritasını belgeler.',
            '**KOSGEB & Destekler:** Genç girişimciler iş planlarıyla hibe, eğitim ve vergi istisnası desteklerinden yararlanabilir.',
            '**Yasal adımlar:** Vergi levhası, oda kaydı, iş yeri açma ruhsatı ve e-Fatura/mali müşavir süreci eksiksiz yürütülür.'
          ],
          tip: 'İş kurarken "işi açtım, müşteri kendiliğinden gelir" varsayımı en sık yapılan hatadır; açılıştan önce **ilk 10 müşteriye nasıl ulaşacağını** planla.',
          sim: {
            scenario: 'İki arkadaş 3B baskı ve prototipleme atölyesi kurmayı planlıyor. Resmi kira sözleşmesi imzalayıp pahalı cihazlar almadan önce yapmaları gereken en kritik planlama adımı hangisidir?',
            options: [
              { text: 'Bölgedeki müşteri talebini, rakip fiyatları, başlangıç/işletme giderlerini ve yasal ruhsat koşullarını içeren iş planı ve fizibilite hazırlamak', ok: true, exp: 'Pazar ve finansal fizibilite yapılmadan bağlayıcı harcamalara girmek işletmeyi ilk aylarda batma riskine sokar.' },
              { text: 'Önce en lüks tabelayı yaptırıp sosyal medya hesabı açmak', ok: false, exp: 'Gelir-gider ve talep hesabı olmadan görsel harcamalar yapmak plansız yatırımdır.' },
              { text: 'Vergi ve ruhsat işlemlerini satış yaptıktan bir yıl sonraya bırakmak', ok: false, exp: 'Yasal kuruluş işlemleri faaliyete başlamadan önce tamamlanmalıdır.' }
            ]
          },
          eval: [
            {
              q: 'Bir işletme fikrinin ekonomik, teknik, finansal ve yasal açılardan uygulanabilir olup olmadığını önceden inceleyen çalışma hangisidir?',
              opts: ['Fizibilite (Yapılabilirlik) araştırması', 'Antivirüs taraması', 'Stok tasfiyesi', 'Kapanış bilançosu'],
              ans: 0,
              exp: 'Fizibilite çalışması yatırım kararı vermeden önce projenin kârlı ve uygulanabilir olup olmadığını test eder.'
            },
            {
              q: 'Türkiye\'de yeni iş kuracak girişimcilere eğitim ve iş planına dayalı mali destek sağlayan kamu kurumu hangisidir?',
              opts: ['KOSGEB', 'TFF', 'MGM', 'RTÜK'],
              ans: 0,
              exp: 'KOSGEB (Küçük ve Orta Ölçekli İşletmeleri Geliştirme ve Destekleme İdaresi Başkanlığı) girişimcilik destekleri sunar.'
            }
          ]
        },
        // 57
        {
          unit: 'GİRİŞİMCİ FİKİRLER, İŞ KURMA VE YÜRÜTME',
          kazanim: 'Yönetimin alt fonksiyonları doğrultusunda yönetim planı hazırlar.',
          topics: [
            '5.1.11. Stok ve kalite kontrol yöntemleri ve önemi',
            '5.1.12. Stok ve kalite yöntemindeki hatalar ve işletmelerde neden olduğu sorunlar',
            '5.1.13. Stok ve kalite yönteminin belirlenmesi'
          ],
          mode: 'case',
          theory: 'Bir işletmenin hedeflerine verimli ulaşması yönetimin beş temel fonksiyonunun döngüsel olarak uygulanmasına bağlıdır: **Planlama** (ne, ne zaman, nasıl yapılacak?), **Örgütleme** (görev, yetki ve kaynak dağılımı), **Yöneltme/Liderlik** (ekibi motive etme ve yönlendirme), **Koordinasyon** (bölümler arası uyum) ve **Denetim/Kontrol** (sonuçları hedefle kıyaslayıp sapmaları düzeltme).',
          points: [
            '**Planlama:** Hedeflerin, takvimin ve kaynak ihtiyacının baştan netleştirilmesidir.',
            '**Örgütleme & Koordinasyon:** Görev tanımlarının çakışmadan ve boşluk bırakmadan paylaştırılmasıdır.',
            '**Denetim (Kontrol):** Planlanan ile gerçekleşeni ölçerek erken düzeltici önlem alınmasını sağlar.'
          ],
          tip: 'Yönetimin 5 fonksiyonunu baş harfleriyle kodla: **PÖYKD** — Planlama, Örgütleme, Yöneltme, Koordinasyon, Denetim.',
          sim: {
            scenario: 'Küçük bir yazılım firmasında kimin müşteriyle görüşeceği, kimin test yapacağı ve projenin ne zaman teslim edileceği belirsiz olduğu için işler sürekli aksıyor. Yönetimin hangi fonksiyonlarında eksiklik var?',
            options: [
              { text: 'Planlama (takvim/hedef), Örgütleme (görev-yetki dağılımı) ve Denetim (ilerleme takibi)', ok: true, exp: 'Görev sınırları ve takvim netleşmediğinde örgütleme ve planlama çöker, kontrol yapılamaz.' },
              { text: 'Yalnızca ofis dekorasyonu', ok: false, exp: 'İş akışı karmaşası fiziksel dekordan değil yönetim planı eksikliğinden kaynaklanır.' },
              { text: 'Hiçbir yönetim fonksiyonu eksik değildir.', ok: false, exp: 'Rol ve takvim belirsizliği temel yönetim eksikliğidir.' }
            ]
          },
          eval: [
            {
              q: 'İşletmede gerçekleşen sonuçların belirlenen hedeflerle karşılaştırılıp sapmaların düzeltildiği yönetim fonksiyonu hangisidir?',
              opts: ['Denetim (Kontrol)', 'Örgütleme', 'Pazarlama', 'Tedarik'],
              ans: 0,
              exp: 'Denetim fonksiyonu standartlarla gerçek performansı kıyaslayarak düzeltici eylemleri başlatır.'
            },
            {
              q: 'İşlerin bölümlere ayrılması, görev tanımlarının ve yetki-sorumluluk ilişkilerinin belirlenmesi hangi yönetim fonksiyonudur?',
              opts: ['Örgütleme (Organizasyon)', 'Reklam', 'Fiyatlandırma', 'Arşivleme'],
              ans: 0,
              exp: 'Örgütleme, insan ve malzeme kaynaklarını hedeflere uygun yapılandırma sürecidir.'
            }
          ]
        },
        // 58
        {
          unit: 'GİRİŞİMCİ FİKİRLER, İŞ KURMA VE YÜRÜTME',
          kazanim: 'Kendi sektörüne uygun stok ve kalite yöntemini seçer.',
          topics: [
            '5.1.11. Stok ve kalite kontrol yöntemleri ve önemi',
            '5.1.12. Stok ve kalite yöntemindeki hatalar ve işletmelerde neden olduğu sorunlar',
            '5.1.13. Stok ve kalite yönteminin belirlenmesi'
          ],
          mode: 'case',
          theory: '**Stok yönetimi**, ne aşırı stok tutup sermayeyi bağlamak ne de stoksuz kalıp müşteriyi kaybetmek için optimum denge kurmaktır (**FIFO** — ilk giren ilk çıkar, **ABC analizi**, **Tam Zamanında Üretim / JIT** ve **kritik stok seviyesi**). **Kalite kontrol** ise **ISO 9001**, **Toplam Kalite Yönetimi (TKY)** ve **PUKÖ (Planla–Uygula–Kontrol Et–Önlem Al)** döngüsüyle kusurlu ürün/hizmetin müşteriye ulaşmasını önler.',
          points: [
            '**FIFO (İlk Giren İlk Çıkar):** Özellikle raf ömrü veya teknoloji güncelliği olan ürünlerde (pil, filament, yedek parça) eski stoğun bozulmasını önler.',
            '**ABC Analizi:** En yüksek maliyetli/kritik A grubu parçalara sıkı kontrol, düşük değerli C grubuna pratik takip uygulanır.',
            '**PUKÖ Döngüsü:** Sürekli iyileştirme (Kaizen) ile hem donanım servisinde hem yazılım testinde hata oranını düşürür.'
          ],
          tip: 'Bilişim teknik servisinde çok hızlı eskiyen pahalı donanımları depoda yığmak yerine **kritik güvenlik stoğu + hızlı tedarik** modeli nakit akışını korur.',
          sim: {
            scenario: '3B baskı ve elektronik parça servisi işletiyorsun; PLA filamentler uzun süre rafta bekleyince nem çekip bozuluyor. Ayrıca bazı kritik sensörler tam proje ortasında tükeniyor. Hangi stok ve kalite yöntemi uygundur?',
            options: [
              { text: 'Filamentlerde FIFO (ilk giren ilk çıkar) + nem kontrollü saklama ve kritik sensörlerde minimum stok uyarı seviyesi belirlemek', ok: true, exp: 'FIFO malzemenin rafta bayatlamasını önler, minimum stok eşiği ise tedarik kesintilerini engeller.' },
              { text: 'Her malzemeden rastgele 5 yıllık stok alıp nemli depoya yığmak', ok: false, exp: 'Aşırı stok hem sermayeyi kilitler hem de malzemelerin bozulup demode olmasına yol açar.' },
              { text: 'Hiç stok kaydı tutmadan bittiğinde fark etmek', ok: false, exp: 'Kayıtsız stok yönetimi müşteri teslimatlarını aksatır.' }
            ]
          },
          eval: [
            {
              q: 'Depoya daha önce giren malzemenin rafta beklemeden önce kullanılmasını esas alan stok yönetimi yöntemi hangisidir?',
              opts: ['FIFO (First In, First Out — İlk Giren İlk Çıkar)', 'DNS', 'VPN', 'HTML'],
              ans: 0,
              exp: 'FIFO raf ömrü veya teknolojik güncelliği kritik olan ürünlerde fireyi önler.'
            },
            {
              q: 'Sürekli kalite iyileştirmesinde kullanılan PUKÖ döngüsünün açılımı hangisidir?',
              opts: ['Planla – Uygula – Kontrol Et – Önlem Al', 'Pazarla – Üret – Kapat – Öde', 'Paylaş – Uzat – Kopyala – Ölç', 'Paketle – Ulaştır – Koru – Onayla'],
              ans: 0,
              exp: 'Deming\'in PUKÖ (PDCA) döngüsü kalite yönetiminde sürekli iyileştirmenin temel metodolojisidir.'
            }
          ]
        },
        // 59
        {
          unit: 'GİRİŞİMCİ FİKİRLER, İŞ KURMA VE YÜRÜTME',
          kazanim: 'İşletmenin mali kaynaklarını ve finans yönetimi ile ilgili faaliyetlerini planlar.',
          topics: [
            '5.1.14. İşletmenin gelir-gider dengesi ve finans yönetimi',
            '5.1.15. İşletmenin gelir ve gider kalemlerinin belirlenmesi',
            '5.1.16. İşletmenin finans yönetim planının oluşturulması',
            '5.1.17. Personel alım sürecinde etkili olan kişisel özellikler'
          ],
          mode: 'case',
          theory: '**Finans yönetimi**, işletmenin kuruluş ve çalışma sermayesini doğru kaynaklardan (öz sermaye, hibe/teşvik, kredi) temin ederek **gelir-gider dengesini** ve **nakit akışını (cash flow)** sağlıklı yönetmektir. Giderler **sabit giderler** (kira, maaş, internet, yazılım lisansı) ve **değişken giderler** (hammadde, kargo, parça maliyeti) olarak ayrılır; işletmenin zarar etmemesi için **başabaş noktası** (gelir = gider) mutlaka hesaplanır.',
          points: [
            '**Sabit vs Değişken gider:** Kira satış olmasa da her ay ödenir (sabit); yedek parça veya kargo satış arttıkça artar (değişken).',
            '**Nakit akışı (Cash Flow):** Kâğıt üzerinde kârlı görünen bir işletme bile tahsilat gecikirse nakit sıkıntısından zorlanabilir.',
            '**Acil durum fonu:** En az 3–6 aylık sabit gideri karşılayacak yedek nakit ayırmak finansal dayanıklılık sağlar.'
          ],
          tip: 'Bir ürünün satış fiyatını belirlerken yalnızca malzeme maliyetini değil; kira, elektrik, vergi, işçilik ve bakım payını da mutlaka hesaba kat!',
          sim: {
            scenario: 'Yeni açtığın bilgisayar bakım atölyesinin aylık sabit gideri (kira, fatura, yazılım) 40.000 TL; her bakım işleminden net katkın 800 TL. Zarar etmemek (başabaş noktası) için ayda en az kaç bakım işlemi yapmalısın ve finansal planın ne olmalı?',
            options: [
              { text: 'En az 50 bakım işlemi gerekir (40.000 / 800); ilk aylar için nakit rezervi ve düzenli gelir-gider bütçesi tutulmalıdır.', ok: true, exp: 'Başabaş noktasını bilmek gerçekçi satış hedefi koymayı ve nakit akışını güvenceye almayı sağlar.' },
              { text: '10 bakım yeterlidir, kira zaten kendiliğinden ödenir.', ok: false, exp: '10 bakım yalnızca 8.000 TL katkı sağlar ve 32.000 TL açık oluşur.' },
              { text: 'Gelir-gider kaydı tutmaya gerek yoktur, kasada para varsa kârdayız demektir.', ok: false, exp: 'Kayıtsız finans yönetimi vergi, borç ve gizli zararları fark etmeyi engeller.' }
            ]
          },
          eval: [
            {
              q: 'İşletmede üretim veya satış miktarı sıfır olsa dahi her ay düzenli ödenmesi gereken kira ve sabit abonelikler hangi gider grubundadır?',
              opts: ['Sabit giderler', 'Değişken giderler', 'Olağanüstü gelirler', 'Kâr payı'],
              ans: 0,
              exp: 'Sabit giderler satış hacminden bağımsız olarak dönemsel biçimde ortaya çıkar.'
            },
            {
              q: 'İşletmenin toplam gelirlerinin toplam giderlerine tam eşit olduğu, kârın da zararın da sıfır olduğu satış düzeyine ne ad verilir?',
              opts: ['Başabaş noktası (Break-even point)', 'Sıfır stok noktası', 'Bütçe fazlası', 'Fiyat indirimi'],
              ans: 0,
              exp: 'Başabaş noktası aşıldıktan sonraki her satış işletmeye net kâr kazandırmaya başlar.'
            }
          ]
        },
        // 60
        {
          unit: 'GİRİŞİMCİ FİKİRLER, İŞ KURMA VE YÜRÜTME',
          kazanim: 'İşletmenin personel bulma, işe alma ve performans değerlendirme süreçlerini planlar.',
          topics: [
            '5.1.14. İşletmenin gelir-gider dengesi ve finans yönetimi',
            '5.1.15. İşletmenin gelir ve gider kalemlerinin belirlenmesi',
            '5.1.16. İşletmenin finans yönetim planının oluşturulması',
            '5.1.17. Personel alım sürecinde etkili olan kişisel özellikler',
            '5.1.18. Personel alım sürecinde etkili olan kişisel özellikler',
            '5.1.19. İşletmelerin personel alım süreçleri',
            '5.1.20. Personel alım sürecinde izlenecek yollarının belirlenmesi'
          ],
          mode: 'case',
          theory: 'Bir işletmenin en değerli sermayesi **nitelikli insan kaynağıdır**. Adil ve etkili personel alım süreci; **iş analizi ve görev tanımı**, **ilan/başvuru toplama**, **özgeçmiş (CV) ve portfolyo ön elemesi**, **teknik uygulama/mülakat**, **işe alım ve oryantasyon (uyum eğitimi)** ile şeffaf **performans değerlendirme** basamaklarından oluşur. Adaylarda teknik yeterlilik kadar **dürüstlük, takım uyumu, iletişim ve öğrenme açıklığı** da belirleyicidir.',
          points: [
            '**Liyakat ilkesi:** İşe alımda tanıdıklık yerine görevin gerektirdiği bilgi, beceri ve etik nitelikler esas alınır.',
            '**Oryantasyon:** Yeni çalışana kurum kültürü, İSG kuralları ve iş süreçlerinin ilk günlerde öğretilmesi verimliliği hızlandırır.',
            '**Performans değerlendirme:** Cezalandırma değil, ölçülebilir hedeflerle çalışanın gelişim ihtiyaçlarını belirleme aracıdır.'
          ],
          tip: 'Bilişim sektöründe iş başvurusu yaparken sadece diploma değil; **GitHub/proje portfolyosu**, problem çözme yaklaşımın ve ekip iletişim becerin büyük fark yaratır!',
          sim: {
            scenario: 'Yazılım firmana yeni bir genç geliştirici alacaksın. Bir aday çok yüksek teknik bilgiye sahip ama ekip çalışmasına kapalı; diğer aday ise güçlü temel beceriye, temiz proje portfolyosuna, açık iletişime ve öğrenme isteğine sahip. Liyakat ve süreç açısından en sağlıklı seçim yaklaşımı nedir?',
            options: [
              { text: 'İş tanımındaki teknik yeterlilik ile birlikte takım uyumu, iletişim ve gelişim potansiyelini dengeli ölçen yapılandırılmış mülakat ve uygulama testiyle karar vermek', ok: true, exp: 'Yapılandırılmış değerlendirme hem teknik gereksinimleri hem de ekip başarısı için kritik olan sosyal-etik becerileri objektif ölçer.' },
              { text: 'Mülakat ve teknik test yapmadan sadece tanıdık tavsiyesiyle işe almak', ok: false, exp: 'Liyakatsiz alım verim kaybına ve ekip içi adalet duygusunun zedelenmesine yol açar.' },
              { text: 'Sadece özgeçmişin sayfa uzunluğuna bakarak karar vermek', ok: false, exp: 'Özgeçmiş uzunluğu tek başına gerçek yetkinliğin göstergesi değildir.' }
            ]
          },
          eval: [
            {
              q: 'Yeni işe başlayan bir çalışanın kurum kurallarına, ekibe ve iş süreçlerine hızlı uyum sağlaması için yürütülen ilk eğitim sürecine ne ad verilir?',
              opts: ['Oryantasyon (İşe alıştırma)', 'Tasfiye', 'Stok sayımı', 'İhale'],
              ans: 0,
              exp: 'Oryantasyon süreci yeni çalışanın görevine güvenle ve verimli biçimde başlamasını sağlar.'
            },
            {
              q: 'Personel alımında "liyakat" ilkesi aşağıdakilerden hangisini ifade eder?',
              opts: ['Görevin gerektirdiği bilgi, beceri, deneyim ve etik niteliklere göre adil seçim yapılmasını', 'Yalnızca akraba veya yakın çevrenin tercih edilmesini', 'En düşük ücret isteyenin niteliksiz de olsa seçilmesini', 'Kura çekilmesini'],
              ans: 0,
              exp: 'Liyakat, işin ehline verilmesi ve tüm adayların nesnel ölçütlerle değerlendirilmesidir.'
            }
          ]
        },
        // 61
        {
          unit: 'GİRİŞİMCİ FİKİRLER, İŞ KURMA VE YÜRÜTME',
          kazanim: 'Girişimcilik ve iş kurma ile ilgili farklı fikirleri dikkate alır.',
          topics: [
            '5.2. Sosyoduygusal Becerilere Göre Girişimci Fikirler, İş Kurma ve Yürütme',
            '5.2.1. Girişimcilik ve iş kurma fikirlerinin bireysel olarak tasarlanması ve tartışılması',
            '5.2.2. Girişimcilik ve iş kurma ile ilgili grup çalışmasının bireysel olarak yapılması'
          ],
          mode: 'case',
          theory: 'Girişimcilik dünyasında en büyük yanılgılardan biri "benim fikrim kusursuz" önyargısıdır (**doğrulama yanlılığı**). Ortakların, mentörlerin, potansiyel müşterilerin ve ekip arkadaşlarının farklı fikir ve eleştirilerini açık yüreklilikle dinlemek; iş modelindeki zayıf halkaları erken görüp **pivot (stratejik yön düzeltme)** yapabilmeyi sağlar.',
          points: [
            '**Müşteri geri bildirimi:** Ürünü satın alacak kişilerin farklı beklentilerini dinlemek satış başarısının anahtarıdır.',
            '**Yapıcı eleştiri:** Bir iş fikrine yöneltilen zor sorular fikre saldırı değil, onu pazardaki risklere hazırlayan testtir.',
            '**Çeşitli bakış açıları:** Tasarımcı, yazılımcı ve finansçı aynı iş fikrine farklı açılardan değer katar.'
          ],
          tip: 'İş fikrini arkadaşlarına anlatırken "Güzel olmuş değil mi?" yerine **"Sence bu fikrin en zayıf noktası veya başarısız olma riski ne olabilir?"** diye sor.',
          sim: {
            scenario: 'Geliştirdiğin öğrenci not takip uygulaması fikrini paylaştığında bir arkadaşın "Aylık abonelik yerine okullara yıllık lisans modeli daha uygun olabilir" önerisini getirdi. En girişimci tepki hangisidir?',
            options: [
              { text: 'Fikir benim olduğu için gelir modeli önerisini hiç dinlemeden reddederim.', ok: false, exp: 'Farklı gelir ve müşteri perspektiflerine kapanmak iş modelini zayıflatır.' },
              { text: 'Öneriyi not alır, bireysel abonelik ile kurumsal okul lisansının gelir ve müşteri erişimi farklarını karşılaştırarak değerlendiririm.', ok: true, exp: 'Alternatif iş modeli fikirlerini veriyle kıyaslamak girişimin sürdürülebilirliğini güçlendirir.' },
              { text: 'Başka fikir geldiği için kendi projemden hemen vazgeçerim.', ok: false, exp: 'Farklı fikirler projeden vazgeçmek için değil, onu geliştirmek için kullanılır.' }
            ]
          },
          eval: [
            {
              q: 'Girişimcilikte geri bildirimler ve pazar verileri ışığında iş modelinde veya üründe stratejik yön değişikliği yapmaya ne ad verilir?',
              opts: ['Pivot etme', 'İflas etme', 'Kopyalama', 'Arşivleme'],
              ans: 0,
              exp: 'Pivot, farklı görüş ve verilerden öğrenerek girişimi daha güçlü bir modele uyarlamaktır.'
            },
            {
              q: 'Bir girişimcinin yalnızca kendi fikrini destekleyen yorumları dinleyip eleştirileri görmezden gelmesi hangi bilişsel tuzağa örnektir?',
              opts: ['Doğrulama yanlılığı (Confirmation bias)', 'Büyük veri analitiği', 'Liyakat', 'Fizibilite'],
              ans: 0,
              exp: 'Doğrulama yanlılığı, iş fikrindeki kritik risklerin görülmesini engeller.'
            }
          ]
        },
        // 62
        {
          unit: 'GİRİŞİMCİ FİKİRLER, İŞ KURMA VE YÜRÜTME',
          kazanim: 'Bireysel olarak girişimcilik ve iş kurma ile ilgili fikirlerini planlayarak kendi öğrenmesinin sorumluluğunu alır.',
          topics: [
            '5.2. Sosyoduygusal Becerilere Göre Girişimci Fikirler, İş Kurma ve Yürütme',
            '5.2.1. Girişimcilik ve iş kurma fikirlerinin bireysel olarak tasarlanması ve tartışılması',
            '5.2.2. Girişimcilik ve iş kurma ile ilgili grup çalışmasının bireysel olarak yapılması'
          ],
          mode: 'case',
          theory: 'Bir iş fikrini zihindeki hayalden somut bir plana taşımak için bireyin **İş Modeli Kanvası (Business Model Canvas)** veya **Yalın Kanvas (Lean Canvas)** gibi araçlarla kendi çalışmasını disiplinli biçimde planlaması gerekir. Eksik olduğu alanları (ör. fiyatlama, pazarlama veya temel muhasebe) tespit edip kendi inisiyatifiyle öğrenmek girişimci öz yeterliliğinin temelidir.',
          points: [
            '**Yalın Kanvas:** Problem, çözüm, benzersiz değer önerisi, müşteri segmenti, kanallar, maliyet ve gelir yapısını tek sayfada toplar.',
            '**Öz disiplin:** Dışarıdan zorlama olmadan araştırma, müşteri görüşmesi ve plan güncellemesi yapabilme becerisidir.',
            '**Beceri boşluğu tespiti:** "Yazılımı biliyorum ama maliyet hesabını öğrenmeliyim" farkındalığı kişisel gelişimi yönlendirir.'
          ],
          tip: 'İş fikrin için 20 sayfalık karmaşık metin yazmadan önce tek sayfalık bir **Yalın Kanvas** doldurmak tüm resmi 15 dakikada netleştirir!',
          sim: {
            scenario: 'Kendi web tasarım girişimi fikrini geliştirmek istiyorsun ancak fiyatlandırma ve yasal fatura süreçleri hakkında bilgin eksik. Kendi öğrenme sorumluluğunu alarak ne yaparsın?',
            options: [
              { text: 'Yalın Kanvasımı oluşturur, piyasa fiyatlarını araştırır ve KOSGEB/resmi girişimcilik rehberlerinden fatura ve maliyet bilgilerini öğrenip planıma eklerim.', ok: true, exp: 'Kendi bilgi eksiğini fark edip güvenilir kaynaklarla planlı biçimde tamamlamak girişimci sorumluluğudur.' },
              { text: 'Fiyatı tamamen rastgele yazar, yasal kuralları hiç araştırmam.', ok: false, exp: 'Rastgele fiyatlandırma ve bilgi eksikliği zarar ve yasal sorun doğurur.' },
              { text: 'Bilmediğim konular olduğu için girişimcilikten tamamen vazgeçerim.', ok: false, exp: 'Eksik beceriler öğrenilebilir; girişimcilik sürekli öğrenme yolculuğudur.' }
            ]
          },
          eval: [
            {
              q: 'Bir iş fikrinin problem, değer önerisi, müşteri kitlesi, gelir ve maliyet yapısını tek sayfada özetleyen girişimcilik planlama aracı hangisidir?',
              opts: ['İş Modeli / Yalın Kanvas (Business / Lean Canvas)', 'Görev Yöneticisi', 'Aygıt Yöneticisi', 'Kablo Test Cihazı'],
              ans: 0,
              exp: 'Kanvas araçları karmaşık iş fikirlerini tek bakışta görselleştirip eksikleri görmeyi sağlar.'
            },
            {
              q: 'Girişimcilik sürecinde bireyin kendi öğrenmesinin sorumluluğunu alması aşağıdakilerden hangisiyle örtüşür?',
              opts: ['Eksik olduğu finans, pazarlama veya teknik alanları planlı biçimde araştırıp geliştirmek', 'Tüm işi başkalarının yönlendirmesine bırakmak', 'Plan yapmadan yalnızca şansa güvenmek', 'İlk engelde çalışmayı bırakmak'],
              ans: 0,
              exp: 'Proaktif öğrenme ve öz planlama başarılı girişimcilerin en belirgin alışkanlığıdır.'
            }
          ]
        },
        // 63
        {
          unit: 'GİRİŞİMCİ FİKİRLER, İŞ KURMA VE YÜRÜTME',
          kazanim: 'Girişimcilik ve iş kurma ile ilgili yapılan grup çalışmasında kendini yazılı ve sözlü ifade eder.',
          topics: [
            '5.2.3. Girişimcilik ve iş kurma ile ilgili grup çalışmasının yapılması',
            '5.2.4. Girişimcilik ve iş kurma ile ilgili grup çalışmasında bireysel fikirlerin yazılı ve sözlü olarak yansıtılması',
            '5.2.5. Girişimcilik ve iş kurma ile ilgili grup çalışması içeresinde iş birliğinin yapılarak grupsal fikirlerin yazılı ve sözlü olarak yansıtılması'
          ],
          mode: 'case',
          theory: 'Girişimcilikte en iyi iş fikri bile yatırımcıya, müşteriye veya ekip arkadaşlarına **açık, kısa ve ikna edici** biçimde anlatılamazsa destek bulamaz. **Asansör konuşması (Elevator Pitch)** 60–90 saniyede problemi, çözümü, hedef kitleyi ve fark yaratan değeri özetler; **yatırımcı sunumu (Pitch Deck)** ve yazılı yönetici özeti ise bu hikâyeyi verilerle destekler.',
          points: [
            '**Asansör Konuşması (Elevator Pitch):** 1 dakikada "Kimin, hangi sorununu, nasıl ve hangi farkla çözüyoruz?" sorusunu yanıtlar.',
            '**Yönetici Özeti:** Yazılı iş planının en başında 1 sayfada tüm projenin özünü verir.',
            '**Tutarlı anlatım:** Grup sunumunda bireysel bölümler birbirini tekrar etmeden akıcı bir hikâyeye bağlanır.'
          ],
          tip: 'Asansör konuşmanı şu 4 adımla kur: **1. Sorun → 2. Çözümümüz → 3. Hedef Kitle & Farkımız → 4. Gelir/Etki Modeli**.',
          sim: {
            scenario: 'Genç girişimcilik yarışmasında jüriye iş fikrinizi sunmak için tam 2 dakikanız var. En etkili sözlü sunum (pitch) stratejisi hangisidir?',
            options: [
              { text: 'İlk 1,5 dakikayı uzun selamlama ve genel tarihçeye ayırıp fikri son 10 saniyede sıkıştırmak', ok: false, exp: 'Süreyi verimsiz kullanmak jürinin asıl iş fikrini anlamasını engeller.' },
              { text: 'Doğrudan somut problemle başlayıp çözümünüzü, hedef kitlenizi, rakiplerden farkınızı ve basit gelir modelinizi net verilerle sunmak', ok: true, exp: 'Odaklı, veri destekli ve süreyi verimli kullanan pitch sunumu jürinin güvenini kazanır.' },
              { text: 'Sadece teknik kod satırlarını ekrana yansıtıp okumak', ok: false, exp: 'İş fikri sunumu kod satırları değil, müşteri değeri ve sürdürülebilirlik odağında olmalıdır.' }
            ]
          },
          eval: [
            {
              q: 'Bir iş fikrini yatırımcıya veya jüriye 1–2 dakika içinde öz, net ve ikna edici biçimde anlatma tekniğine ne ad verilir?',
              opts: ['Asansör konuşması (Elevator Pitch)', 'Stok sayımı', 'Kök neden analizi', 'Norm yazı'],
              ans: 0,
              exp: 'Elevator Pitch, kısa sürede iş fikrinin özünü ve değer önerisini aktarma becerisidir.'
            },
            {
              q: 'Girişimcilik grup çalışmasında yazılı iş planının en başında yer alan ve tüm planın özünü tek sayfada özetleyen bölüm hangisidir?',
              opts: ['Yönetici özeti (Executive Summary)', 'Kaynakça eki', 'Fatura listesi', 'Kablo şeması'],
              ans: 0,
              exp: 'Yönetici özeti okuyucuya ilk dakikada işin kapsamını, hedefini ve potansiyelini net biçimde gösterir.'
            }
          ]
        },
        // 64
        {
          unit: 'GİRİŞİMCİ FİKİRLER, İŞ KURMA VE YÜRÜTME',
          kazanim: 'Girişimcilik ve iş kurma ile ilgili grup çalışmaları sırasında arkadaşları ile iş birliği içinde çalışır.',
          topics: [
            '5.2.3. Girişimcilik ve iş kurma ile ilgili grup çalışmasının yapılması',
            '5.2.4. Girişimcilik ve iş kurma ile ilgili grup çalışmasında bireysel fikirlerin yazılı ve sözlü olarak yansıtılması',
            '5.2.5. Girişimcilik ve iş kurma ile ilgili grup çalışması içeresinde iş birliğinin yapılarak grupsal fikirlerin yazılı ve sözlü olarak yansıtılması'
          ],
          mode: 'case',
          theory: 'Başarılı girişimlerin büyük çoğunluğu tek bir "süper kahraman" tarafından değil, **birbirini tamamlayan yetkinliklere sahip kurucu ekipler** (ürün/teknoloji, tasarım, pazarlama, finans) tarafından kurulur. Grup çalışmasında ortak karar alma, şeffaf sorumluluk paylaşımı ve uzlaşma kültürü iş fikrini bireysel fikirlerin toplamından çok daha güçlü kılar.',
          points: [
            '**Tamamlayıcı roller:** Kod yazan, görsel tasarlayan, maliyet çıkaran ve sunum yapan üyeler birbirini tamamlar.',
            '**Uzlaşma becerisi:** Fikir ayrılıklarında oylama veya ölçüt tablosuyla ortak karara varılır.',
            '**Ortak sahiplenme:** Sunum ve raporda "benim bölümüm" yerine "ekibimizin girişimi" bilinci hakim olur.'
          ],
          tip: 'Girişim ekibinde herkes aynı beceriye sahip olursa boşluk kalır; farklı güçlü yönleri bir araya getirmek en büyük rekabet avantajıdır.',
          sim: {
            scenario: '4 kişilik girişimcilik ekibinizde iki kişi ürünün fiyatında anlaşamıyor: biri 150 TL, diğeri 300 TL diyor. İş birliği içinde en sağlıklı ortak karar nasıl alınır?',
            options: [
              { text: 'Maliyet hesabını, rakip fiyatlarını ve 10 potansiyel müşterinin görüşünü birlikte inceleyip veriye dayalı ortak fiyat belirlemek', ok: true, exp: 'Kişisel inatlaşma yerine ortak veri ve maliyet ölçütleriyle karar almak hem ekibi korur hem doğru fiyatı bulur.' },
              { text: 'En gürültülü tartışanın dediğini kabul etmek', ok: false, exp: 'Baskıyla alınan kararlar ekip motivasyonunu ve iş modelinin doğruluğunu bozar.' },
              { text: 'Ekibi ikiye bölüp ayrı ayrı yarım plan teslim etmek', ok: false, exp: 'Bölünme iş birliğinin başarısızlığıdır ve ortak hedefe zarar verir.' }
            ]
          },
          eval: [
            {
              q: 'Bir teknoloji girişimi (startup) kurucu ekibinin başarılı olma şansını en çok artıran ekip özelliği hangisidir?',
              opts: ['Teknoloji, tasarım, pazarlama ve finans gibi birbirini tamamlayan farklı becerilere ve güçlü iş birliğine sahip olması', 'Hiç fikir ayrılığı yaşamamak için kimsenin konuşmaması', 'Tüm üyelerin birbirinden gizli çalışması', 'Sadece tek bir göreve odaklanıp diğerlerini boş bırakması'],
              ans: 0,
              exp: 'Tamamlayıcı yetkinlikler ve şeffaf iş birliği girişimin tüm fonksiyonlarını dengeli yürütmesini sağlar.'
            },
            {
              q: 'Girişim ekibinde stratejik bir kararda anlaşmazlık çıktığında en yapıcı çözüm yöntemi hangisidir?',
              opts: ['Veri, maliyet ve müşteri ölçütlerine göre seçenekleri birlikte tartıp uzlaşmak', 'Tartışmayı kişiselleştirmek', 'Kararı süresiz ertelemek', 'Diğer üyeleri bilgilendirmeden gizlice karar almak'],
              ans: 0,
              exp: 'Objektif verilere dayalı ortak karar alma hem iş kalitesini hem takım güvenini korur.'
            }
          ]
        },
        // 65
        {
          unit: 'GİRİŞİMCİ FİKİRLER, İŞ KURMA VE YÜRÜTME',
          kazanim: 'Girişimcilik, iş kurma ve yürütme ile ilgili verilen problemin farklı çözüm yollarını araştırır.',
          topics: [
            '5.3. Üst Bilişsel Becerilere Göre Girişimci Fikirler, İş Kurma ve Yürütme',
            '5.3.1. Girişimcilik, iş kurma ve yürütme ile ilgili problemin çözüm yollarının araştırılması',
            '5.3.2. Girişimcilik, iş kurma ve yürütme ile ilgili konuların evrensel etik prensipleri açısından değerlendirilmesi'
          ],
          mode: 'case',
          theory: 'İş kurma ve yürütme sürecinde **yetersiz başlangıç sermayesi**, **düşük müşteri erişimi**, **tedarik gecikmesi** veya **yoğun rekabet** gibi gerçek problemlerle karşılaşılır. Bu sorunlara tek bir yolla saplanmak yerine **ortaklık kurma, ön sipariş/kitlesel fonlama, dijital pazarlama, yalın başlangıç (MVP) ve niş pazara odaklanma** gibi çoklu çözüm yolları araştırılıp karşılaştırılır.',
          points: [
            '**Sermaye sorununa çözümler:** Küçük ölçekli MVP ile başlamak, hibe/KOSGEB/TÜBİTAK destekleri, ön satış veya ortaklık.',
            '**Rekabet sorununa çözümler:** Fiyat kırmak yerine üstün müşteri hizmeti, hız veya özel bir alt pazara (niş) odaklanmak.',
            '**Karşılaştırmalı analiz:** Her çözümün riski, süresi ve maliyet etkisi ayrı ayrı tartılır.'
          ],
          tip: 'Yüksek rekabette sadece "en ucuz olmaya" çalışmak küçük işletmeleri tüketir; bunun yerine **hız, güven, uzmanlık veya kişiselleştirme** ile farklılaş!',
          sim: {
            scenario: 'Kurmak istediğin donanım-yazılım atölyesi için büyük bir dükkân kiralamaya sermayen yetmiyor. Alternatif çözüm yollarını araştırdığında en akılcı başlangıç stratejisi hangisidir?',
            options: [
              { text: 'Yüksek faizli kontrolsüz borca girip en büyük cadde dükkânını tutmak', ok: false, exp: 'Müşteri tabanı oluşmadan yüksek sabit borç ve kira altına girmek batma riskini zirveye çıkarır.' },
              { text: 'Ortak çalışma/kuluçka alanı veya yerinde/çevrimiçi hizmetle yalın (düşük sabit giderli) başlayıp müşteri ve hibe destekleriyle büyümek', ok: true, exp: 'Düşük sabit maliyetli yalın başlangıç ve kuluçka/destek mekanizmaları sermaye riskini en aza indirir.' },
              { text: 'Başka hiçbir çözüm olmadığı için fikri tamamen unutmak', ok: false, exp: 'Alternatif iş modelleri ve destek programları kısıtlı sermayeyle de başlangıç imkânı sunar.' }
            ]
          },
          eval: [
            {
              q: 'Kısıtlı bütçeyle yeni bir teknoloji girişimi başlatırken en düşük riskli ürün geliştirme stratejisi hangisidir?',
              opts: ['Önce temel sorunu çözen En Yalın Ürün (MVP) ile başlayıp müşteri geri bildirimiyle büyümek', 'Hiç test etmeden 2 yıl gizlice dev ürün geliştirmek', 'Tüm bütçeyi açılış partisine harcamak', 'Maliyet hesabı yapmadan borçlanmak'],
              ans: 0,
              exp: 'MVP (Minimum Viable Product) düşük maliyetle pazardaki gerçek talebi doğrulamayı sağlar.'
            },
            {
              q: 'Büyük rakiplerin bulunduğu bir pazarda küçük bir işletmenin tutunabilmesi için en sağlıklı stratejilerden biri hangisidir?',
              opts: ['Belirli bir özel ihtiyaca (niş pazara) odaklanıp yüksek kalite ve hızlı destekle farklılaşmak', 'Zararına satış yapıp kaliteden ödün vermek', 'Müşteri desteğini tamamen kapatmak', 'Rakiplerin logosunu taklit etmek'],
              ans: 0,
              exp: 'Niş odaklanma ve üstün hizmet kalitesi küçük girişimlere güçlü rekabet avantajı kazandırır.'
            }
          ]
        },
        // 66
        {
          unit: 'GİRİŞİMCİ FİKİRLER, İŞ KURMA VE YÜRÜTME',
          kazanim: 'Girişimcilik, iş kurma ve yürütme ile ilgili verilen metni evrensel etik prensiplerini dikkate alarak değerlendirir.',
          topics: [
            '5.3. Üst Bilişsel Becerilere Göre Girişimci Fikirler, İş Kurma ve Yürütme',
            '5.3.1. Girişimcilik, iş kurma ve yürütme ile ilgili problemin çözüm yollarının araştırılması',
            '5.3.2. Girişimcilik, iş kurma ve yürütme ile ilgili konuların evrensel etik prensipleri açısından değerlendirilmesi'
          ],
          mode: 'case',
          theory: 'Sürdürülebilir işletmecilik, kâr hedefini **evrensel iş etiği ilkeleriyle** (dürüst reklam, adil çalışma koşulları, vergi/yasal uyum, veri gizliliği, çevreye saygı ve tüketici hakları) uyumlu yürütmeyi gerektirir. Bir girişimcilik vaka metnini değerlendirirken "Bu uygulama yasal mı, adil mi, şeffaf mı ve topluma zarar veriyor mu?" soruları temel etik süzgeçtir.',
          points: [
            '**Tüketiciye dürüstlük:** Gizli ücret, yanıltıcı indirim veya sahte kullanıcı yorumu yazmak etik ihlaldir.',
            '**Çalışan hakları:** Adil ücret, güvenli çalışma ortamı ve ayrımcılıktan uzak yönetim evrensel etik gereğidir.',
            '**Veri etiği:** Dijital girişimler müşteri verilerini izinsiz üçüncü taraflara satmamalıdır.'
          ],
          tip: 'Bir iş kararının etik olup olmadığını test etmek için **"Bu uygulamamız yarın gazete manşetinde yayınlansa gurur duyar mıyız?"** testini uygula.',
          sim: {
            scenario: 'Bir e-ticaret girişimi yeni uygulamasını öne çıkarmak için sahte hesaplarla kendine 500 adet "5 yıldızlı" yorum yazmayı ve iptal/iade butonunu gizlemeyi planlıyor. Evrensel etik ilkeleri açısından değerlendirmen nedir?',
            options: [
              { text: 'Tüketiciyi aldatıcı manipülasyon (karanlık tasarım) ve haksız rekabettir; hem etik dışı hem de yasal yaptırıma tabidir.', ok: true, exp: 'Sahte yorumlar ve gizli iptal süreçleri dürüstlük ve tüketici hakları ilkelerini ağır biçimde ihlal eder.' },
              { text: 'Pazarlama stratejisi olduğu için tamamen normaldir.', ok: false, exp: 'Aldatıcı ticari uygulamalar etik ve hukuki sınırları aşar.' },
              { text: 'Sadece rakip firmalar fark ederse sorun olur.', ok: false, exp: 'Etik ilkeler yakalanma ihtimaline göre değil, doğruluk ve hakkaniyet esasına göre geçerlidir.' }
            ]
          },
          eval: [
            {
              q: 'Web sitelerinde veya uygulamalarda kullanıcıyı istemediği bir aboneliğe sürükleyen ya da iptal seçeneğini bilerek gizleyen etik dışı arayüz taktiklerine ne ad verilir?',
              opts: ['Karanlık tasarım (Dark Pattern)', 'Açık kaynak', 'Yalın kanvas', 'Ergonomi'],
              ans: 0,
              exp: 'Karanlık tasarımlar kullanıcıyı yanıltarak iradesi dışında işlem yaptırmaya çalışır ve evrensel iş etiğine aykırıdır.'
            },
            {
              q: 'Aşağıdakilerden hangisi bir girişimin evrensel etik ilkelerine uygun davrandığının göstergesidir?',
              opts: ['Fiyat, iade ve gizlilik koşullarını açıkça belirtmesi ve çalışan haklarına saygı göstermesi', 'Ürünün kusurlarını gizlemesi', 'Müşteri telefon numaralarını izinsiz satması', 'Kayıt dışı işçi çalıştırması'],
              ans: 0,
              exp: 'Şeffaflık, tüketici ve çalışan haklarına saygı etik girişimciliğin temelidir.'
            }
          ]
        },
        // 67
        {
          unit: 'GİRİŞİMCİ FİKİRLER, İŞ KURMA VE YÜRÜTME',
          kazanim: 'Girişimcilik, iş kurma ve yürütme ile ilgili problemin çözümü için farklı bakış açılarını ve olası paydaşları dikkate alarak neden sonuç ilişkisi kurar.',
          topics: [
            '5.3.3. Girişimcilik, iş kurma ve yürütme ile ilgili problemin çözüm yöntemleri ve neden-sonuç ilişkileri',
            '5.3.4. Küçük ölçekli bir işletme kurulabilmesi için gerekli olan fizibilite çalışması ve prototip geliştirme aşamaları'
          ],
          mode: 'case',
          theory: 'Bir işletmenin aldığı her karar yalnızca patronu değil; **müşteriler, çalışanlar, tedarikçiler, yatırımcılar, kamu kurumları ve yerel çevre** gibi tüm **paydaşları (stakeholders)** etkiler. İşletme problemlerini çözerken her paydaşın bakış açısından **neden-sonuç ilişkisi** kurmak, bir alanı düzeltirken başka bir paydaşta yeni kriz doğmasını engeller.',
          points: [
            '**Paydaş haritası:** İç paydaşlar (çalışanlar, ortaklar) ve dış paydaşlar (müşteriler, tedarikçiler, toplum, devlet) birlikte analiz edilir.',
            '**Çok yönlü neden-sonuç:** Örneğin maliyeti düşürmek için kalitesiz parça seçmek → arıza artışı → müşteri kaybı + teknik destek yükü doğurur.',
            '**Kazan-kazan dengesi:** Uzun ömürlü çözümler tek tarafın değil tüm paydaşların makul faydasını gözetir.'
          ],
          tip: 'Bir işletme kararı almadan önce kararın **Müşteri**, **Çalışan** ve **İşletme Bütçesi** üzerindeki 3 ayrı etkisini mutlaka yan yana yaz.',
          sim: {
            scenario: 'Bir yazılım servisinde teslimat gecikmeleri arttı; yönetim maliyeti kısmak için test ekibini kaldırmayı düşünüyor. Paydaşlar ve neden-sonuç ilişkisi açısından bu kararın olası sonucu nedir?',
            options: [
              { text: 'Test kalkınca hatalı yazılım müşteriye gider → müşteri şikâyeti ve itibar kaybı artar → yazılımcılar sürekli acil hata düzeltmeye zorlanır ve maliyet uzun vadede daha da büyür.', ok: true, exp: 'Test sürecini kaldırmak kısa vadede tasarruf gibi görünse de müşteri, çalışan ve finans açısından zincirleme zarara yol açar.' },
              { text: 'Hiçbir yan etkisi olmadan kâr iki katına çıkar.', ok: false, exp: 'Kalite kontrolün kaldırılması hata ve müşteri kaybını hızla büyütür.' },
              { text: 'Yalnızca tedarikçileri etkiler, müşteriler fark etmez.', ok: false, exp: 'Hatalı yazılımdan ilk ve en ağır şekilde müşteriler etkilenir.' }
            ]
          },
          eval: [
            {
              q: 'Bir işletmenin faaliyetlerinden doğrudan veya dolaylı olarak etkilenen müşteri, çalışan, tedarikçi, ortak ve toplum kesimlerinin tamamına ne ad verilir?',
              opts: ['Paydaşlar (Stakeholders)', 'Sadece rakipler', 'Yalnızca hissedarlar', 'Sadece tedarikçiler'],
              ans: 0,
              exp: 'Paydaş kavramı işletmeyle ilişkisi olan ve kararlarından etkilenen tüm iç ve dış grupları kapsar.'
            },
            {
              q: 'İşletme problemlerini çözerken tüm paydaşlar açısından neden-sonuç analizi yapmanın temel faydası nedir?',
              opts: ['Bir sorunu çözerken başka paydaşlarda daha büyük yan etkiler ve krizler doğmasını önlemek', 'Karar sürecini tamamen durdurmak', 'Sadece kısa vadeli tek bir faydaya odaklanmak', 'Müşteri görüşlerini dışlamak'],
              ans: 0,
              exp: 'Sistemik paydaş analizi dengeli ve uzun vadede sürdürülebilir iş kararları alınmasını sağlar.'
            }
          ]
        },
        // 68
        {
          unit: 'GİRİŞİMCİ FİKİRLER, İŞ KURMA VE YÜRÜTME',
          kazanim: 'Küçük ölçekli bir işletme kurulabilmesi için gerekli olan fizibilite çalışmasının prototipini geliştirir.',
          topics: [
            '5.3.3. Girişimcilik, iş kurma ve yürütme ile ilgili problemin çözüm yöntemleri ve neden-sonuç ilişkileri',
            '5.3.4. Küçük ölçekli bir işletme kurulabilmesi için gerekli olan fizibilite çalışması ve prototip geliştirme aşamaları'
          ],
          mode: 'case',
          theory: 'Küçük ölçekli bir işletme kurmadan önce hazırlanan **fizibilite çalışması prototipi**; **pazar araştırması** (hedef müşteri ve talep tahmini), **teknik fizibilite** (gerekli donanım, yazılım, mekân ve kapasite), **finansal fizibilite** (kuruluş sermayesi, aylık sabit/değişken giderler, tahmini satış ve geri dönüş süresi) ve **hukuki/örgütsel plan** bölümlerini somut tablolar ve örnek ürün/hizmet prototipiyle bir araya getirir.',
          points: [
            '**Dört temel fizibilite ayağı:** Ekonomik/Pazar + Teknik + Finansal + Hukuki/Yönetsel fizibilite.',
            '**Yatırımın geri dönüş süresi (ROI):** Başlangıç sermayesinin aylık net kârla kaç ayda kendini amorti edeceği hesaplanır.',
            '**Pilot doğrulama:** Hazırlanan fizibilite ve hizmet prototipi küçük bir müşteri grubuyla test edilerek varsayımlar güncellenir.'
          ],
          tip: 'Finansal fizibilite tablosunda tek bir iyimser senaryo yerine **İyimser – Gerçekçi – Kötümser** olmak üzere 3 satış senaryosu hesaplamak sürprizlere karşı koruma sağlar.',
          sim: {
            scenario: 'Küçük ölçekli bir "3B Modelleme ve Eğitim Kiti Atölyesi" için fizibilite prototipi hazırlıyorsun. Dosyanın eksiksiz olması için hangi dört ana bölümü mutlaka içermelidir?',
            options: [
              { text: 'Pazar/talep analizi, teknik donanım-kapasite planı, kuruluş/işletme finansal bütçesi ve yasal/örgütlenme planı', ok: true, exp: 'Bu dört temel boyut bir işin gerçek dünyada ayakta kalıp kalamayacağını nesnel biçimde gösterir.' },
              { text: 'Sadece logo tasarımı, kartvizit rengi, duvar boyası ve müzik listesi', ok: false, exp: 'Görsel detaylar fizibilite çalışmasının yerini tutmaz.' },
              { text: 'Yalnızca tahmini yıllık yüksek kâr rakamı', ok: false, exp: 'Maliyet, talep ve teknik dayanağı olmayan kâr tahmini gerçekçi bir fizibilite değildir.' }
            ]
          },
          eval: [
            {
              q: 'Bir fizibilite çalışmasında gerekli bilgisayar, yazıcı, yazılım lisansı, atölye alanı ve üretim kapasitesinin incelendiği bölüm hangisidir?',
              opts: ['Teknik fizibilite', 'Hukuki fizibilite', 'Sosyal medya planı', 'Marka tescili'],
              ans: 0,
              exp: 'Teknik fizibilite ürün veya hizmeti üretmek için gereken donanım, teknoloji, yerleşim ve kapasiteyi belirler.'
            },
            {
              q: 'Finansal fizibilite prototipinde "iyimser, gerçekçi ve kötümser" senaryoların birlikte hesaplanmasının temel amacı nedir?',
              opts: ['Satışların beklenenden düşük gitmesi durumunda işletmenin nakit dayanıklılığını önceden görmek', 'Sadece en yüksek kârı hayal etmek', 'Maliyetleri gizlemek', 'Tabloyu gereksiz uzatmak'],
              ans: 0,
              exp: 'Senaryo analizi girişimcinin risklere karşı önceden yedek nakit ve B planı hazırlamasını sağlar.'
            },
            {
              q: 'Bir girişimcinin 120.000 TL başlangıç sermayesi ile kurduğu atölyeden ayda ortalama 15.000 TL net kâr elde etmesi durumunda yatırımın geri dönüş (amortisman) süresi kaç aydır?',
              opts: ['4 ay', '8 ay', '12 ay', '24 ay'],
              ans: 1,
              exp: 'Yatırımın geri dönüş süresi `Başlangıç Sermayesi / Aylık Net Kâr = 120.000 / 15.000 = 8 ay` olarak hesaplanır.'
            }
          ]
        }
        // 69 (Ünite 6: FİKRÎ VE SINAİ MÜLKİYET HAKLARI - 15 kazanım)
        ,{
          unit: 'FİKRÎ VE SINAİ MÜLKİYET HAKLARI',
          kazanim: 'Fikrî hak, sınai hak, telif hakkı ve fikir ürünleri kavramlarını açıklar.',
          topics: [
            '6.1. Temel Okuryazarlık Becerilere Göre Fikri ve Sınai Mülkiyet Hakları',
            '6.1.1. Buluş, icat, yenilik kavramları',
            '6.1.2. Fikri hak, sınai hak, telif hakkı ve fikir ürünleri kavramları',
            '6.1.3. Telif haklarına işaret eden simgeler ve uyarılar',
            '6.1.4. Patent tarihi',
            '6.1.5. Fikrî ve sınai mülkiyet haklarının tarihsel gelişimi',
            '6.1.6. Patent başvuru oluşturma süreçleri',
            '6.1.7. Patent başvurusunun yapılması işlemi'
          ],
          mode: 'case',
          theory: '**Fikrî ve sınai mülkiyet**, insan zekâsının ürettiği eser, yazılım, buluş, tasarım ve markalar üzerindeki yasal haklardır. Türkiye\'de bu alan iki temel kanunla düzenlenir: **5846 sayılı Fikir ve Sanat Eserleri Kanunu (FSEK)** kapsamındaki **fikrî haklar (Telif Hakkı — `©`)** bilim, edebiyat, sanat eserleri ve bilgisayar yazılımları için **eser oluşturulduğu anda tescile gerek kalmadan otomatik** doğar. **6769 sayılı Sınai Mülkiyet Kanunu (SMK)** kapsamındaki **sınai mülkiyet hakları** (patent, faydalı model, marka `®`/`™`, tasarım, coğrafi işaret) ise sanayi ve ticarette kullanılır ve **TÜRKPATENT tesciliyle** koruma kazanır.',
          points: [
            '**İki Temel Kanun (5846 FSEK & 6769 SMK):** `5846 sayılı FSEK` telif/eser haklarını (yazılımlar dâhil), `6769 sayılı SMK` ise patent, faydalı model, marka, tasarım ve coğrafi işaret tescillerini düzenler.',
            '**Telif ve Tescil Simgeleri:** `©` (Copyright — telif), `®` (Registered — tescilli marka), `™` (Trademark — marka), `CC` (Creative Commons açık lisans).',
            '**Buluş vs Yenilik:** Buluş teknik bir problemin yeni çözümüdür; yenilik bu çözümün pratik, ticari ve toplumsal faydaya dönüşmesidir.',
            '**Mali ve Manevi Haklar:** Eser sahibinin mali hakları (çoğaltma, yayma, lisanslama) devredilebilir; manevi hakları (adının belirtilmesi, eserin bütünlüğü) devredilemez.'
          ],
          tip: 'En temel ayrımı unutma: **Telif hakkı** eser doğduğu anda kendiliğinden başlar; **sınai haklar** (patent, marka, tasarım) ise başvuru ve **tescil** gerektirir!',
          sim: {
            scenario: 'Bir arkadaşın özgün bir mobil oyun yazılımı ve oyun için benzersiz bir marka logosu tasarladı. Bu iki değer sırasıyla hangi mülkiyet hakları kapsamında korunur?',
            options: [
              { text: 'Oyun kaynak kodu ve özgün müzik/grafikler telif hakkı (fikrî hak); oyun adı ve logosu ise marka tescili (sınai hak) ile korunur.', ok: true, exp: 'Yazılım/eserler telif hakkıyla otomatik, ticari ayırt edici logo ve isim ise TÜRKPATENT marka tesciliyle korunur.' },
              { text: 'İkisi de yalnızca sözlü duyuruyla korunur, hiçbir tescile gerek yoktur.', ok: false, exp: 'Marka ve sınai haklar tescil edilmeden güçlü yasal tekel koruması sağlamaz.' },
              { text: 'Yazılımlar fikir ürünü sayılmadığı için hiç korunmaz.', ok: false, exp: 'Bilgisayar programları Fikir ve Sanat Eserleri Kanunu kapsamında açıkça telif hakkı ile korunur.' }
            ]
          },
          eval: [
            {
              q: 'Aşağıdakilerden hangisi "fikrî hak (telif)" değil, tescil gerektiren bir "sınai mülkiyet hakkı"dır?',
              opts: ['Roman metni', 'Özgün beste', 'Patent ve marka tescili', 'Yazılım kaynak kodu'],
              ans: 2,
              exp: 'Patent, faydalı model, marka, tasarım ve coğrafi işaret sınai mülkiyet haklarıdır.'
            },
            {
              q: 'Bir marka adının veya logonun sağ üst köşesinde yer alan `®` (Registered) simgesi neyi ifade eder?',
              opts: ['Markanın yetkili kurum nezdinde resmi olarak tescil edildiğini', 'Markanın ücretsiz kopyalanabileceğini', 'Ürünün geri dönüştürüleceğini', 'Ürünün telif süresinin bittiğini'],
              ans: 0,
              exp: '`®` simgesi markanın resmi tescil sürecini tamamlayıp yasal koruma altında olduğunu gösterir.'
            },
            {
              q: 'Türkiye\'de telif haklarını (yazılımlar, bilim ve sanat eserleri) düzenleyen kanun ile patent, marka, tasarım ve coğrafi işaretleri düzenleyen kanun sırasıyla hangisidir?',
              opts: [
                '5846 sayılı Fikir ve Sanat Eserleri Kanunu (FSEK) ve 6769 sayılı Sınai Mülkiyet Kanunu (SMK)',
                '6331 sayılı İSG Kanunu ve 5846 sayılı FSEK',
                'Sadece 6769 sayılı SMK her ikisini de kapsar',
                'Trafik Kanunu ve 6331 sayılı Kanun'
              ],
              ans: 0,
              exp: '5846 sayılı FSEK fikrî (telif) hakları, 6769 sayılı SMK ise sınai mülkiyet haklarını (patent, faydalı model, marka, tasarım, coğrafi işaret) düzenler.'
            }
          ]
        },
        // 70
        {
          unit: 'FİKRÎ VE SINAİ MÜLKİYET HAKLARI',
          kazanim: 'Patent ve faydalı model ile ilgili tanımları, hakları ve başvuru süreçlerini açıklar.',
          topics: [
            '6.1. Temel Okuryazarlık Becerilere Göre Fikri ve Sınai Mülkiyet Hakları',
            '6.1.1. Buluş, icat, yenilik kavramları',
            '6.1.2. Fikri hak, sınai hak, telif hakkı ve fikir ürünleri kavramları',
            '6.1.3. Telif haklarına işaret eden simgeler ve uyarılar',
            '6.1.4. Patent tarihi',
            '6.1.5. Fikrî ve sınai mülkiyet haklarının tarihsel gelişimi',
            '6.1.6. Patent başvuru oluşturma süreçleri',
            '6.1.7. Patent başvurusunun yapılması işlemi'
          ],
          mode: 'case',
          theory: '**6769 sayılı Sınai Mülkiyet Kanunu (SMK)** kapsamında **Patent**, **yenilik**, **buluş basamağı** ve **sanayiye uygulanabilirlik** kriterlerinin üçünü birden sağlayan teknik buluşlara başvuru tarihinden itibaren **20 yıl** koruma verir; **Faydalı Model** ise buluş basamağı aranmaksızın daha hızlı ve ekonomik tescille **10 yıl** koruma sağlar. **TÜRKPATENT**\'e yapılan patent başvurusunda **4 zorunlu teknik belge** sunulur: **tarifname**, **istemler**, **özet** ve (gerektiğinde) **teknik resimler**. Başvuru tarihinden itibaren uluslararası koruma için **12 aylık rüçhan (öncelik) hakkı** doğar; tescil süreci **şekli inceleme → araştırma raporu → yayın → inceleme raporu → tescil** aşamalarını izler.',
          points: [
            '**Patent (20 yıl) vs Faydalı Model (10 yıl):** 6769 sayılı SMK\'ya göre patent üç kriterin tamamını arar; faydalı modelde buluş basamağı şartı aranmaz (kimyasal/biyolojik maddeler ve usuller hariç).',
            '**4 Zorunlu Başvuru Belgesi:** **Tarifname** (buluşun ayrıntılı teknik açıklaması), **İstemler** (koruma sınırlarını çizen hukuki kapsam), **Özet** (kısa teknik bilgi) ve **Teknik Resimler**.',
            '**12 Aylık Rüçhan Hakkı & Araştırma–İnceleme Süreci:** İlk başvuru tarihinden itibaren 12 ay içinde başka ülkelerde öncelikli başvuru yapılabilir; TÜRKPATENT araştırma ve inceleme raporlarıyla buluşun patentlenebilirliğini denetler.',
            '**Kamuya Açıklama Uyarısı:** Buluşu başvuru tarihinden önce fuar, tez veya sosyal medyada açıkça paylaşmak dünya çapında "yenilik" kriterini bozabilir!'
          ],
          tip: 'Buluşunu sosyal medyada veya yarışmada tüm teknik detaylarıyla yayımlamadan **önce** patent/faydalı model başvuru tarihini almak yenilik hakkını korur!',
          sim: {
            scenario: 'Atölyede yeni ve sanayiye uygulanabilir pratik bir kablo soyma aparatı geliştirdiniz; büyük bir buluş basamağı içermese de piyasada hiç benzeri yok ve hızlı-ekonomik koruma istiyorsunuz. Hangi başvuruyu seçmeli ve öncesinde neye dikkat etmelisiniz?',
            options: [
              { text: 'Teknik detayları internette açıkça paylaşmadan önce TÜRKPATENT\'e Faydalı Model (10 yıl koruma) başvurusu yapmak', ok: true, exp: 'Faydalı model yenilik ve sanayiye uygulanabilirlik şartıyla daha hızlı/ekonomik koruma sağlar; başvuru öncesi gizlilik yeniliği korur.' },
              { text: 'Önce tüm CAD ve üretim çizimlerini herkese açık yayınlayıp 2 yıl sonra patent başvurusu yapmak', ok: false, exp: 'Buluşu önceden kamuya açıklamak dünya çapında yenilik şartını ortadan kaldırabilir.' },
              { text: 'Hiç başvuru yapmadan sadece ürünün fotoğrafını saklamak', ok: false, exp: 'Tescilsiz bir fotoğraf başkalarının ürünü üretmesini yasal olarak engellemez.' }
            ]
          },
          eval: [
            {
              q: 'Türkiye\'de patent ve faydalı model tescillerinin başvuru tarihinden itibaren koruma süreleri sırasıyla kaç yıldır?',
              opts: ['Patent 20 yıl, Faydalı Model 10 yıl', 'Patent 5 yıl, Faydalı Model 50 yıl', 'İkisi de 3 yıl', 'Patent 10 yıl, Faydalı Model 20 yıl'],
              ans: 0,
              exp: '6769 sayılı Sınai Mülkiyet Kanunu\'na göre patent 20 yıl, faydalı model 10 yıl koruma sağlar (uzatılamaz).'
            },
            {
              q: 'Bir buluşun patent alabilmesi için taşıması gereken üç temel kriter aşağıdakilerden hangisidir?',
              opts: ['Ucuzluk, renklilik, hafiflik', 'Yenilik, buluş basamağı ve sanayiye uygulanabilirlik', 'Sadece güzel tasarım ve yüksek fiyat', 'Sadece yurt dışında üretilmiş olması'],
              ans: 1,
              exp: 'Dünya çapında yenilik, tekniğin bilinen durumunu aşan buluş basamağı ve sanayiye uygulanabilirlik patentin 3 şartıdır.'
            },
            {
              q: 'TÜRKPATENT\'e yapılan bir patent başvurusunun dört temel teknik belgesi ve uluslararası öncelik sağlayan rüçhan süresi hangi seçenekte doğru verilmiştir?',
              opts: [
                'Tarifname, istemler, özet ve teknik resimler — 12 ay rüçhan hakkı',
                'Sadece logo, fatura, broşür ve adres — 1 ay rüçhan hakkı',
                'Sadece kaynak kodu ve özgeçmiş — 5 yıl rüçhan hakkı',
                'Sadece sözlü sunum — rüçhan hakkı yoktur'
              ],
              ans: 0,
              exp: '6769 sayılı SMK uyarınca patent dosyası tarifname, istemler, özet ve teknik resimlerden oluşur; ilk başvuru tarihinden itibaren 12 aylık rüçhan (öncelik) hakkı tanınır.'
            }
          ]
        },
        // 71
        {
          unit: 'FİKRÎ VE SINAİ MÜLKİYET HAKLARI',
          kazanim: 'Endüstriyel tasarım ve patent arasında ilişki kurar.',
          topics: [
            '6.1.8. Teknolojik ev ürünlerinin patent içindeki yeri ve etkisi',
            '6.1.9. Teknolojik ev ürünlerinin endüstriyel tasarım içindeki yeri ve etkisi',
            '6.1.10. Teknolojik ev ürünlerinin endüstriyel tasarım ve patent arasındaki etkileri',
            '6.1.11. Fikirlerin ürüne dönüşme süreçleri ve haklar çerçevesindeki yeri'
          ],
          mode: 'case',
          theory: 'Teknolojik bir üründe (ör. robot süpürge, akıllı saat veya elektrikli ev aleti) **patent** ürünün **nasıl çalıştığını** (teknik mekanizma, motor, sensör algoritması), **endüstriyel tasarım tescili** ise ürünün **nasıl göründüğünü** (biçim, çizgi, renk, doku, ergonomi ve dış estetik) korur. Başarılı firmalar aynı üründe hem teknik üstünlüğü patent ile hem de özgün dış görünümü tasarım tesciliyle birlikte koruyarak çok katmanlı rekabet gücü elde eder.',
          points: [
            '**Patent → Teknik işlev:** Ürün içindeki teknik yenilik ve çalışma prensibini korur (20 yıl).',
            '**Tasarım tescili → Dış görünüm:** Ürünün göze hitap eden özgün formunu ve estetik detaylarını korur (5\'er yıllık yenilemelerle en fazla 25 yıl).',
            '**Birlikte koruma:** Akıllı bir kahve makinesinin ısıtma sistemi patentle, özgün gövde formu ise tasarımla tescil edilir.'
          ],
          tip: 'Ayrımı tek cümlede kodla: **Patent = Nasıl çalışır? (Teknik çözüm)**, **Tasarım = Nasıl görünür? (Estetik form)**.',
          sim: {
            scenario: 'Bir girişim yeni bir akıllı hava temizleyici geliştirdi: içindeki sessiz çok katmanlı filtreleme mekanizması tamamen yeni bir teknik çözüm; dış gövdesi ise özgün bir geometrik forma sahip. Tam koruma için nasıl bir strateji izlenmelidir?',
            options: [
              { text: 'Teknik filtreleme mekanizması için Patent, özgün dış gövde görünümü için Endüstriyel Tasarım tescili başvurusu birlikte yapılmalıdır.', ok: true, exp: 'Teknik işlev patent ile, görsel form ise tasarım tescili ile korunduğunda ürün hem işlevsel hem görsel taklitlere karşı güvenceye alınır.' },
              { text: 'Sadece tasarım tescili yapmak teknik mekanizmayı da otomatik korur.', ok: false, exp: 'Tasarım tescili yalnızca görsel görünümü korur; teknik çalışma prensibini korumaz.' },
              { text: 'Patent alındığında dış görünüm koruma altına girer, başka işleme gerek yoktur.', ok: false, exp: 'Patent teknik çözümü korur; estetik formun taklidini önlemek için ayrı tasarım tescili gerekir.' }
            ]
          },
          eval: [
            {
              q: 'Bir akıllı telefonun pil şarj devresindeki teknik yenilik ile telefonun özgün dış kasa şekli sırasıyla hangi haklarla korunur?',
              opts: ['Patent ve Endüstriyel Tasarım tescili', 'İkisi de coğrafi işaretle', 'Marka ve trafik ruhsatı', 'Sadece sözlü beyan'],
              ans: 0,
              exp: 'Teknik çalışma mekanizması patent (veya faydalı model), ürünün dış görünümü ise tasarım tesciliyle korunur.'
            },
            {
              q: 'Türkiye\'de tescilli bir endüstriyel tasarımın 5\'er yıllık yenilemelerle ulaşabileceği azami koruma süresi kaç yıldır?',
              opts: ['25 yıl', '3 yıl', '5 yıl', '100 yıl'],
              ans: 0,
              exp: 'Tasarım tescili 5 yıl süreyle korunur ve 5\'er yıllık dönemler hâlinde yenilenerek toplam 25 yıla kadar uzatılabilir.'
            }
          ]
        },
        // 72
        {
          unit: 'FİKRÎ VE SINAİ MÜLKİYET HAKLARI',
          kazanim: 'Fikirlerin ürüne dönüşme süreçlerini fikrî ve sınai haklar çerçevesinde açıklar.',
          topics: [
            '6.1.8. Teknolojik ev ürünlerinin patent içindeki yeri ve etkisi',
            '6.1.9. Teknolojik ev ürünlerinin endüstriyel tasarım içindeki yeri ve etkisi',
            '6.1.10. Teknolojik ev ürünlerinin endüstriyel tasarım ve patent arasındaki etkileri',
            '6.1.11. Fikirlerin ürüne dönüşme süreçleri ve haklar çerçevesindeki yeri'
          ],
          mode: 'case',
          theory: 'Sadece zihinde kalan soyut fikirler tek başına tescil edilemez; fikir **Ar-Ge, prototip, yazılım/tasarım çıktısı, tescil ve ticarileştirme** aşamalarından geçerek somut ürüne dönüştüğünde fikrî ve sınai haklarla güçlü ekonomik değere ulaşır. Süreç boyunca **ön araştırma (ihlâl kontrolü)**, **gizlilik sözleşmeleri (NDA)**, doğru zamanda **patent/marka/tasarım başvurusu** ve **lisanslama** adımları ürünün hak kaybına uğramadan pazara çıkmasını sağlar.',
          points: [
            '**Fikir değil somut çıktı korunur:** Telif eserin ifade ediliş biçimini, patent ise uygulanabilir teknik çözümü korur.',
            '**Gizlilik (NDA):** Yatırımcı veya üreticiyle tescil öncesi görüşürken gizlilik sözleşmesi imzalamak fikrin sızmasını önler.',
            '**Ticarileştirme ve lisanslama:** Hak sahibi ürünü kendi üretebilir ya da lisans vererek başkalarının üretiminden telif/lisans geliri elde edebilir.'
          ],
          tip: 'Ürünü piyasaya sürmeden önce yalnızca kendi tescilini düşünme; **başkasının mevcut patentini veya markasını ihlal edip etmediğini** de mutlaka araştır!',
          sim: {
            scenario: 'Bir öğrenci ekibi geliştirdiği akıllı ilaç hatırlatma kutusunu seri üretim için bir plastik kalıp fabrikasıyla paylaşacak; ancak henüz patent/tasarım başvurusu yapılmamış. Fikrî-sınai haklar açısından en güvenli adım sırası hangisidir?',
            options: [
              { text: 'Önce patent/tasarım araştırması ve başvurusunu yapmak (gerekirse gizlilik sözleşmesi NDA imzalamak), ardından üreticiyle teknik çizimleri paylaşmak', ok: true, exp: 'Başvuru önceliği almak ve NDA ile gizliliği sözleşmeye bağlamak fikrin ürüne dönüşürken elden çıkmasını engeller.' },
              { text: 'Tüm teknik dosyaları sözleşmesiz ve başvurusuz şekilde beş farklı fabrikaya e-postayla göndermek', ok: false, exp: 'Koruma ve gizlilik olmadan teknik dosyaları dağıtmak buluşun kopyalanmasına ve yeniliğin kaybına yol açar.' },
              { text: 'Fikri hiç kimseyle paylaşmadan sonsuza kadar saklamak', ok: false, exp: 'Hiç somutlaştırılmayan ve pazara sunulmayan fikir toplumsal veya ekonomik değer üretemez.' }
            ]
          },
          eval: [
            {
              q: 'Bir buluş veya ticari ürün fikrini tescil öncesinde üretici ya da yatırımcıyla görüşürken gizli tutmak amacıyla imzalanan sözleşmeye ne ad verilir?',
              opts: ['Gizlilik Sözleşmesi (NDA)', 'Kira kontratı', 'Kullanım kılavuzu', 'İrsaliye'],
              ans: 0,
              exp: 'NDA (Non-Disclosure Agreement), paylaşılan teknik ve ticari bilgilerin izinsiz kullanılmasını hukuken yasaklar.'
            },
            {
              q: 'Tescilli bir patent veya marka sahibinin, haklarını devretmeden belirli bedel ve şartlarla başka bir firmanın kullanımına izin vermesi işlemine ne denir?',
              opts: ['Lisanslama', 'İntihal', 'Stok tasfiyesi', 'Korsan üretim'],
              ans: 0,
              exp: 'Lisanslama, hak sahibine mülkiyetini koruyarak ticari gelir elde etme olanağı sunar.'
            }
          ]
        },
        // 73
        {
          unit: 'FİKRÎ VE SINAİ MÜLKİYET HAKLARI',
          kazanim: 'Patent veri tabanının kullanımını açıklar.',
          topics: [
            '6.1.12. Logo tasarımı ve özgünlüğü',
            '6.1.13. Logo tasarlama işlemleri',
            '6.1.14. Patent ve faydalı model kavramları',
            '6.1.15. Patent veri tabanın kullanılması',
            '6.1.16. Marka ve logo kullanım hakkı',
            '6.1.17. Araştırma-Geliştirme (AR-GE)',
            '6.1.18. Tescil işlemi',
            '6.1.19. Kurum onayı',
            '6.1.20. Faydalı model sistemi',
            '6.1.21. Başvuru süreci',
            '6.1.22. Hak süresi',
            '6.1.23. Patent sahiplerinin hak ve sorumlulukları',
            '6.1.24. Marka başvuru ve tescil süreci'
          ],
          mode: 'case',
          theory: '**Patent veri tabanları** (**TÜRKPATENT Patent Araştırma**, **Espacenet**, **WIPO PATENTSCOPE**, **Google Patents**), dünya çapında yayımlanmış milyonlarca teknik buluş belgesine ücretsiz erişim sunan dev bilgi kaynaklarıdır. Ar-Ge başlangıcında anahtar kelime, başvuru sahibi ve **IPC (Uluslararası Patent Sınıflandırması)** kodlarıyla tarama yapmak; **"tekerleği yeniden icat etmeyi"** önler, buluşun gerçekten yeni olup olmadığını doğrular ve hukuki ihlal riskini engeller.',
          points: [
            '**Başlıca açık veri tabanları:** TÜRKPATENT (Türkiye), Espacenet (Avrupa), WIPO PATENTSCOPE (Küresel), Google Patents.',
            '**Üç büyük fayda:** 1) Yenilik kontrolü, 2) Başkasının aktif patentini ihlal etmeme, 3) Süresi dolmuş teknolojilerden ilham alma.',
            '**Koruma süresi dolan patentler:** 20 yılı dolan patentler **kamu malı** olur ve herkes tarafından serbestçe üretilebilir.'
          ],
          tip: 'Her Ar-Ge projesinin ilk gününde Google Patents veya TÜRKPATENT üzerinden Türkçe ve İngilizce anahtar kelimelerle 15 dakikalık patent taraması yap!',
          sim: {
            scenario: 'Ar-Ge ekibin yeni bir güneş takip mekanizması tasarlamaya başlıyor. Tasarıma geçmeden önce TÜRKPATENT ve Espacenet patent veri tabanlarında araştırma yapmanın en somut faydası nedir?',
            options: [
              { text: 'Mevcut tekniğin durumunu görüp daha önce tescillenmiş bir çözümü tekrarlamaktan ve patent ihlalinden kaçınmak', ok: true, exp: 'Patent veri tabanları tekniğin bilinen durumunu ücretsiz sunarak Ar-Ge verimliliğini artırır ve ihlal riskini önler.' },
              { text: 'Başkasının aktif patentini birebir kopyalayıp kendi adımıza satmak', ok: false, exp: 'Aktif bir patenti izinsiz üretip satmak ağır hukuki yaptırımları olan patent ihlalidir.' },
              { text: 'Sadece proje raporu sayfa sayısını artırmak', ok: false, exp: 'Patent taraması biçimsel değil, stratejik ve teknik doğrulama aracıdır.' }
            ]
          },
          eval: [
            {
              q: 'Aşağıdakilerden hangisi Türkiye\'de ve dünyada patent araştırması yapmak için kullanılan güvenilir veri tabanlarından biridir?',
              opts: ['TÜRKPATENT / Espacenet / WIPO PATENTSCOPE', 'Sadece sosyal medya hikâyeleri', 'Oyun mağazası listeleri', 'Hava durumu portalı'],
              ans: 0,
              exp: 'TÜRKPATENT, Avrupa Patent Ofisi\'nin Espacenet sistemi ve WIPO PATENTSCOPE resmi patent veri tabanlarıdır.'
            },
            {
              q: '20 yıllık yasal koruma süresi tamamen sona ermiş bir patentli buluş için aşağıdakilerden hangisi doğrudur?',
              opts: ['Artık kamu malı sayılır ve herkes tarafından serbestçe kullanılıp geliştirilebilir', 'Sonsuza kadar kimse tarafından kullanılamaz', 'Otomatik olarak 50 yıl daha uzar', 'Gizli devlet sırrı olur'],
              ans: 0,
              exp: 'Patent koruma süresi bitince teknik bilgi toplumun ortak kullanımına (kamu malı) açılır.'
            }
          ]
        },
        // 74
        {
          unit: 'FİKRÎ VE SINAİ MÜLKİYET HAKLARI',
          kazanim: 'Marka ile ilgili tanımları, hakları, başvuru ve tescil sürecini açıklar.',
          topics: [
            '6.1.12. Logo tasarımı ve özgünlüğü',
            '6.1.13. Logo tasarlama işlemleri',
            '6.1.14. Patent ve faydalı model kavramları',
            '6.1.15. Patent veri tabanın kullanılması',
            '6.1.16. Marka ve logo kullanım hakkı',
            '6.1.17. Araştırma-Geliştirme (AR-GE)',
            '6.1.18. Tescil işlemi',
            '6.1.19. Kurum onayı',
            '6.1.20. Faydalı model sistemi',
            '6.1.21. Başvuru süreci',
            '6.1.22. Hak süresi',
            '6.1.23. Patent sahiplerinin hak ve sorumlulukları',
            '6.1.24. Marka başvuru ve tescil süreci'
          ],
          mode: 'case',
          theory: '**Marka**, bir teşebbüsün mal veya hizmetlerini diğerlerinden ayırt etmeye yarayan **kelime, logo/şekil, harf, sayı, renk veya ses** işaretleridir. Türkiye\'de marka başvurusu **Nice mal ve hizmet sınıfları** belirlenerek **TÜRKPATENT**\'e yapılır; ön araştırma, şekli/mutlak ret incelemesi, **2 aylık bülten itiraz süresi** ve tescil aşamalarından geçer. Tescilli marka **10 yıl** korunur ve **10\'ar yıllık dönemlerle süresiz olarak yenilenebilir**!',
          points: [
            '**Özgünlük şartı:** Sektörde genel olan ("Bilgisayar", "Kaliteli") veya mevcut tescilli markaya karıştırılacak kadar benzeyen işaretler tescil edilmez.',
            '**Süresiz yenilenebilirlik:** Patent 20 yılda biter; **marka ise her 10 yılda yenilenerek nesiller boyu korunabilir**.',
            '**Sınıf bazlı koruma:** Marka tescili başvuru yapılan ürün/hizmet sınıflarında (ör. Sınıf 9 yazılım/donanım, Sınıf 42 bilişim hizmeti) geçerlidir.'
          ],
          tip: 'Yeni bir girişim adı ve logosu seçmeden önce hem **TÜRKPATENT Marka Araştırma** ekranından hem de alan adı (`.com.tr`) uygunluğundan ön kontrol yap!',
          sim: {
            scenario: 'Yeni kuracağın eğitim yazılımı girişimine ünlü bir teknoloji markasına tek harf farklı ve neredeyse aynı logoya sahip bir isim koymak önerildi. Marka hukuku açısından ne yapmalısın?',
            options: [
              { text: 'İltibas (karıştırılma) riski nedeniyle tescilden reddedileceği ve marka ihlali davası doğuracağı için tamamen özgün bir isim ve logo tasarlayıp TÜRKPATENT\'ten ön araştırma yaparım.', ok: true, exp: 'Ayırt edici ve özgün marka oluşturmak hem tescil onayını sağlar hem uzun vadeli kurumsal kimlik kurar.' },
              { text: 'Tek harf farklı olduğu için hiçbir hukuki sorun çıkmaz, hemen bastırırım.', ok: false, exp: 'Benzerlik ve tüketiciyi yanıltma (iltibas) riski marka hukukunda kesin ret ve ihlal sebebidir.' },
              { text: 'Logo ve marka tesciline hiç gerek yok, sadece sosyal medya adı yeterlidir.', ok: false, exp: 'Tescilsiz bir marka adı başkası tarafından tescil edildiğinde tüm marka yatırımını kaybetme riski doğar.' }
            ]
          },
          eval: [
            {
              q: 'Türkiye\'de tescil edilen bir markanın ilk koruma süresi kaç yıldır ve süresi dolduğunda ne yapılabilir?',
              opts: ['10 yıldır ve 10\'ar yıllık dönemlerle süresiz olarak yenilenebilir', '20 yıldır ve bir daha yenilenemez', '2 yıldır ve yenilenemez', '5 yıldır ve en fazla 10 yıla çıkar'],
              ans: 0,
              exp: 'Marka tescili 10 yıl koruma sağlar ve her 10 yılda yenileme ücreti ödenerek süresiz sürdürülebilir.'
            },
            {
              q: 'Marka başvurusundan önce TÜRKPATENT veri tabanında "marka ön araştırması" yapılmasının temel amacı nedir?',
              opts: ['Aynı veya benzer sınıfta önceden tescilli bir markayla çakışma/iltibas riskini önceden tespit etmek', 'Logo rengini değiştirmek', 'Patent süresini uzatmak', 'Vergi oranını hesaplamak'],
              ans: 0,
              exp: 'Ön araştırma, tescil reddi ve marka ihlali davası riskini başvuru öncesinde görmeyi sağlar.'
            },
            {
              q: 'TÜRKPATENT\'e yapılan bir marka başvurusu Resmi Marka Bülteni\'nde yayımlandıktan sonra üçüncü kişilerin itiraz edebileceği yasal süre ne kadardır?',
              opts: ['2 ay', '2 gün', '5 yıl', '10 yıl'],
              ans: 0,
              exp: '6769 sayılı Sınai Mülkiyet Kanunu\'na göre marka başvurusu bültende yayımlandıktan sonra 2 ay içinde itiraz edilebilir; itiraz olmazsa tescil süreci tamamlanır.'
            }
          ]
        },
        // 75
        {
          unit: 'FİKRÎ VE SINAİ MÜLKİYET HAKLARI',
          kazanim: 'Bilim, edebiyat ve sanat eserleri ile ilgili hakları açıklar.',
          topics: [
            '6.1.25. Bilim eserleri hakları',
            '6.1.26. Edebiyat eserleri hakları',
            '6.1.27. Sanat eserleri hakları',
            '6.1.28. Mimari yapı ve eserler',
            '6.1.29. Fikir ve sanat eserleri',
            '6.1.30. Coğrafi işaretlerin tanımları',
            '6.1.31. Menşe adı ve mahreç işareti kavramları',
            '6.1.32. Coğrafi işaret hakları',
            '6.1.33. Coğrafi işaretlerle ilgili başvuru süreçleri ve tescil süreçleri'
          ],
          mode: 'case',
          theory: '5846 sayılı **Fikir ve Sanat Eserleri Kanunu (FSEK)** kapsamında korunan eserler dört ana grupta toplanır: **İlim ve Edebiyat Eserleri** (kitap, makale, **bilgisayar programları**), **Musiki Eserleri**, **Güzel Sanat Eserleri** (resim, heykel, fotoğraf, **mimari eserler**) ve **Sinema Eserleri**. Eser sahibinin hakları kural olarak **yaşadığı süre ve ölümünden sonra 70 yıl** boyunca korunur; **manevi haklar** (adın belirtilmesi) devredilemez.',
          points: [
            '**Yazılımlar ilim-edebiyat eseridir:** Özgün kodlar, arayüz metinleri ve dokümantasyonlar FSEK kapsamında telifle korunur.',
            '**70 yıl kuralı:** Mali koruma süresi eser sahibinin yaşamı + ölümünden itibaren 70 yıldır; ardından eser kamu malı olur.',
            '**Atıf ve alıntı:** Bilimsel ve eğitsel çalışmalarda makul ölçüde alıntı yapılabilir ancak **kaynak göstermek zorunludur**.'
          ],
          tip: 'Bir videoda, web sitesinde veya sunumda kullanacağın fotoğraf ve müziklerde **Creative Commons (CC0 / CC-BY)** gibi açık lisanslı içerikleri seçip gereken atfı mutlaka ekle.',
          sim: {
            scenario: 'Okul tanıtım videosu için popüler bir sanatçının telifli şarkısını izinsiz kullanmak ile Creative Commons (CC-BY) lisanslı bir müziği sanatçı adını jenerikte belirterek kullanmak arasında ne fark vardır?',
            options: [
              { text: 'Telifli şarkıyı izinsiz kullanmak FSEK kapsamında telif ihlalidir; CC-BY lisanslı müziği kaynak göstererek kullanmak hem yasal hem etiktir.', ok: true, exp: 'Açık lisans şartlarına (atıf/CC-BY) uymak eser sahibinin haklarına saygı göstererek güvenli üretim yapmayı sağlar.' },
              { text: 'Video 30 saniyeden kısaysa telifli şarkıyı izinsiz kullanmak tamamen serbesttir.', ok: false, exp: '"30 saniye serbesttir" yaygın bir efsanedir; izinsiz ticari/dijital yayın kısa da olsa telif ihlali oluşturabilir.' },
              { text: 'Müzik eserleri telif hakkı kapsamına girmez.', ok: false, exp: 'Musiki eserleri FSEK kapsamındaki dört temel eser türünden biridir.' }
            ]
          },
          eval: [
            {
              q: '5846 sayılı Fikir ve Sanat Eserleri Kanunu\'na göre bilgisayar programları hangi eser grubu içinde değerlendirilir?',
              opts: ['İlim ve edebiyat eserleri', 'Coğrafi işaretler', 'Faydalı modeller', 'Ticari sırlar'],
              ans: 0,
              exp: 'Bilgisayar programları ve bunların hazırlık tasarımları FSEK kapsamında ilim ve edebiyat eseri sayılır.'
            },
            {
              q: 'Türkiye\'de telif hakkının temel mali koruma süresi kural olarak ne kadardır?',
              opts: ['Eser sahibinin yaşadığı süre ve ölümünden sonra 70 yıl', 'Yalnızca 5 yıl', 'Yalnızca 10 yıl', 'Sadece 1 yıl'],
              ans: 0,
              exp: 'Mali haklar eser sahibinin ömrü boyunca ve vefatından itibaren 70 yıl süreyle korunur.'
            },
            {
              q: '5846 sayılı FSEK kapsamında eser sahibinin başkasına devredemediği ve eser üzerinde adının belirtilmesini ya da eserin bozulmamasını sağlayan hak grubuna ne ad verilir?',
              opts: ['Manevi haklar', 'Gümrük hakları', 'Stok hakları', 'Kira hakları'],
              ans: 0,
              exp: 'Eser sahibinin mali hakları (çoğaltma, yayma) sözleşmeyle devredilebilirken, manevi hakları (adın belirtilmesi, eserin bütünlüğü) kişiye sıkı sıkıya bağlıdır ve devredilemez.'
            }
          ]
        },
        // 76
        {
          unit: 'FİKRÎ VE SINAİ MÜLKİYET HAKLARI',
          kazanim: 'Coğrafi işaretler ile ilgili tanımları, hakları ve tescil süreçlerini açıklar.',
          topics: [
            '6.1.25. Bilim eserleri hakları',
            '6.1.26. Edebiyat eserleri hakları',
            '6.1.27. Sanat eserleri hakları',
            '6.1.28. Mimari yapı ve eserler',
            '6.1.29. Fikir ve sanat eserleri',
            '6.1.30. Coğrafi işaretlerin tanımları',
            '6.1.31. Menşe adı ve mahreç işareti kavramları',
            '6.1.32. Coğrafi işaret hakları',
            '6.1.33. Coğrafi işaretlerle ilgili başvuru süreçleri ve tescil süreçleri'
          ],
          mode: 'case',
          theory: '**Coğrafi işaret**, belirgin bir niteliği, ünü veya diğer özellikleri bakımından kökeninin bulunduğu yöre, alan, bölge veya ülke ile özdeşleşmiş ürünleri koruyan sınai mülkiyet hakkıdır. İki türü vardır: tüm üretim aşamalarının o coğrafi sınırda gerçekleşmesi zorunlu olan **Menşe Adı** (ör. Malatya Kayısısı, Finike Portakalı) ve üretim aşamalarından en az birinin o yörede gerçekleşmesi gereken **Mahreç İşareti** (ör. Antep Baklavası, Hereke İpek Halısı); başvurular üretici grupları, odalar veya belediyelerce **TÜRKPATENT**\'e yapılır.',
          points: [
            '**Menşe Adı:** Ürünün hammaddesi, işlenmesi ve tüm özellikleri o yörenin doğal/beşerî koşullarına tamamen bağlıdır; başka yerde üretilemez.',
            '**Mahreç İşareti:** Üretim veya işleme aşamalarından en az biri o bölgede gerçekleşir; yöresel ustalık ve ün ön plandadır.',
            '**Kolektif hak:** Coğrafi işaret tek bir şahsa tekel vermez; belirlenen kalite şartlarına uyan tüm yöre üreticilerinin ortak güvencesidir.'
          ],
          tip: 'Ayrımı kolay hatırla: **Menşe = Tamamı o yörede** (toprak/iklim ayrılmaz); **Mahreç = En az bir aşaması ve ünü o yörede**.',
          sim: {
            scenario: 'Bir üretici başka bir şehirde ürettiği standart bir tatlıyı, tescil şartlarına uymadan "Gaziantep Baklavası" adıyla ve coğrafi işaret logosuyla satmak istiyor. Coğrafi işaret hakları açısından durum nedir?',
            options: [
              { text: 'Tescilli mahreç işaretinin haksız kullanımıdır; hem tüketiciyi yanıltır hem de yerel üreticilerin yasal hakkını ihlal eder.', ok: true, exp: 'Coğrafi işaretler yalnızca tescil belgesindeki üretim ve coğrafi koşullara uyan denetimli üreticilerce kullanılabilir.' },
              { text: 'Tatlı güzel olduğu sürece istediği şehrin coğrafi işaretini yazabilir.', ok: false, exp: 'Coğrafi işaret standartları keyfi kullanılamaz; denetim ve yasal yaptırıma tabidir.' },
              { text: 'Coğrafi işaretler sadece yurt dışında geçerlidir.', ok: false, exp: 'TÜRKPATENT tescilli coğrafi işaretler Türkiye\'de (ve AB tesciliyle Avrupa\'da) güçlü yasal koruma sağlar.' }
            ]
          },
          eval: [
            {
              q: 'Ürünün tüm üretim ve işleme aşamalarının yalnızca belirlenen coğrafi sınır içinde gerçekleşmesini zorunlu kılan coğrafi işaret türü hangisidir?',
              opts: ['Menşe adı', 'Mahreç işareti', 'Faydalı model', 'Telif simgesi'],
              ans: 0,
              exp: 'Menşe adında ürünün niteliği yörenin doğal ve beşerî unsurlarına tam bağlıdır; tamamı o sınırda üretilmelidir.'
            },
            {
              q: 'Coğrafi işaret tescilinin yerel ekonomi ve tüketiciler açısından en önemli faydası nedir?',
              opts: ['Yöresel ürünün gerçek kalitesini koruyarak taklitleri önlemesi ve bölge üreticisine katma değer kazandırması', 'Sadece tek bir kişinin üretim yapmasını sağlaması', 'Ürün kalitesini düşürmesi', 'Geleneksel üretimi yasaklaması'],
              ans: 0,
              exp: 'Coğrafi işaretler hem kültürel mirası ve yerel üreticiyi korur hem de tüketiciye özgün kalite güvencesi verir.'
            },
            {
              q: 'Antep Baklavası gibi üretim veya işleme aşamalarından en az birinin belirlenen yörede gerçekleşmesi ve yöresel ün/ustalıkla özdeşleşmesi hangi coğrafi işaret türüne örnektir?',
              opts: ['Mahreç işareti', 'Menşe adı', 'Patent', 'Ticari sır'],
              ans: 0,
              exp: 'Tüm aşamaları zorunlu olarak o bölgede gerçekleşenler Menşe Adı (ör. Malatya Kayısısı), en az bir aşaması ve ustalığı o yöreye bağlı olanlar ise Mahreç İşareti (ör. Antep Baklavası) olarak tescil edilir.'
            }
          ]
        },
        // 77
        {
          unit: 'FİKRÎ VE SINAİ MÜLKİYET HAKLARI',
          kazanim: 'Fikrî ve sınai mülkiyet hakları ile ilgili farklı fikir ve düşünceleri dikkate alır.',
          topics: [
            '6.2. Sosyoduygusal Becerilere Göre Fikri ve Sınai Mülkiyet Hakları',
            '6.2.1. Fikrî ve sınai mülkiyet hakları ile ilgili bireysel tartışmaların yapılması',
            '6.2.2. Fikrî ve sınai mülkiyet hakları ile ilgili grupsal tartışmaların yapılması',
            '6.2.3. Fikrî ve sınai mülkiyet hakları ile ilgili tartışmaların yazılı ve sözlü olarak ifade edilmesi',
            '6.2.4. Fikrî ve sınai mülkiyet hakları ile ilgili konunun evrensel etik prensibine uygun şekilde değerlendirilmesi'
          ],
          mode: 'case',
          theory: 'Fikrî ve sınai mülkiyet alanında **kapalı tescilli modeller** (buluşçuyu finansal olarak ödüllendirip Ar-Ge yatırımını koruyan) ile **açık kaynak / Creative Commons** yaklaşımları (bilginin hızlı paylaşımını ve toplumsal iş birliğini teşvik eden) arasında verimli tartışmalar yürütülür. Bu farklı görüşleri saygıyla dinlemek, hem **emek sahibinin hakkını** hem de **toplumsal bilgi erişimini** dengeleyen lisans modellerini kavramayı sağlar.',
          points: [
            '**Denge arayışı:** Çok katı kısıtlamalar bilgi paylaşımını yavaşlatabilir; sıfır koruma ise buluşçunun emeğini ve Ar-Ge motivasyonunu yok eder.',
            '**Açık kaynak da lisanslıdır:** MIT, GPL veya Creative Commons "telifsiz" değil, hak sahibinin özgür paylaşım şartlarını belirlediği yasal lisanslardır.',
            '**Yapıcı tartışma:** Üretici, yazılımcı, tüketici ve toplum perspektifleri birlikte dinlenir.'
          ],
          tip: '"Açık kaynak = lisanssız ve sahipsiz" yanılgısına düşme; açık kaynak yazılımların da uyulması zorunlu lisans koşulları vardır.',
          sim: {
            scenario: 'Sınıf tartışmasında bir öğrenci "Tüm yazılımlar ticari ve kapalı lisanslı olmalı ki geliştirici kazansın" derken, diğer öğrenci "Açık kaynak olmalı ki eğitim ve bilim hızlansın" diyor. İki görüşü dikkate alan en dengeli değerlendirme hangisidir?',
            options: [
              { text: 'Her iki modelin de yeri vardır: eser sahibinin özgür iradesiyle seçeceği ticari veya açık kaynak (MIT/GPL) lisanslarına saygı duyulmalı, her durumda emeğin hakkı ve lisans şartı korunmalıdır.', ok: true, exp: 'Farklı lisans modellerinin güçlü yönlerini görmek ve eser sahibinin tercihine saygı duymak olgun bir fikrî mülkiyet yaklaşımıdır.' },
              { text: 'Tüm lisanslar kaldırılıp herkes başkasının kodunu izinsiz sahiplenmelidir.', ok: false, exp: 'İzinsiz sahiplenme (intihal/korsan) hem kapalı hem açık kaynak ekosistemine zarar verir.' },
              { text: 'Açık kaynak yazılımlar tamamen yasaklanmalıdır.', ok: false, exp: 'Linux, Python ve Pardus gibi açık kaynak ekosistemleri bilişim dünyasının temel direğidir.' }
            ]
          },
          eval: [
            {
              q: 'Açık kaynak (MIT, GPL) ve Creative Commons lisansları ile ilgili aşağıdakilerden hangisi DOĞRUDUR?',
              opts: ['Hak sahibinin, eserinin hangi şartlarla (ör. kaynak gösterme, aynı lisansla paylaşma) kullanılabileceğini belirlediği yasal lisanslardır', 'Eser sahibinin adının silinmesine izin verirler', 'Hiçbir hukuki geçerlilikleri yoktur', 'Sadece basılı kitaplar için geçerlidir'],
              ans: 0,
              exp: 'Açık lisanslar telif hakkını yok etmez; paylaşım ve kullanım özgürlüğünün yasal çerçevesini çizer.'
            },
            {
              q: 'Fikrî mülkiyet tartışmalarında farklı bakış açılarını dinlemenin temel yararı nedir?',
              opts: ['Eser sahibinin emeğini koruma ile toplumun bilgiye erişimi arasındaki adil dengeyi kavramak', 'Tek bir ön yargıyı pekiştirmek', 'Kuralları belirsizleştirmek', 'Tartışmayı kavgaya dönüştürmek'],
              ans: 0,
              exp: 'Çok yönlü tartışma hukuki, ekonomik ve etik boyutları bir arada değerlendirmeyi sağlar.'
            }
          ]
        },
        // 78
        {
          unit: 'FİKRÎ VE SINAİ MÜLKİYET HAKLARI',
          kazanim: 'Fikrî ve sınai mülkiyet hakları ile ilgili grup çalışmaları sırasında arkadaşları ile iş birliği içinde çalışır.',
          topics: [
            '6.2. Sosyoduygusal Becerilere Göre Fikri ve Sınai Mülkiyet Hakları',
            '6.2.1. Fikrî ve sınai mülkiyet hakları ile ilgili bireysel tartışmaların yapılması',
            '6.2.2. Fikrî ve sınai mülkiyet hakları ile ilgili grupsal tartışmaların yapılması',
            '6.2.3. Fikrî ve sınai mülkiyet hakları ile ilgili tartışmaların yazılı ve sözlü olarak ifade edilmesi',
            '6.2.4. Fikrî ve sınai mülkiyet hakları ile ilgili konunun evrensel etik prensibine uygun şekilde değerlendirilmesi'
          ],
          mode: 'case',
          theory: 'Bir grup çalışmasında üretilen ortak logo, yazılım, 3B tasarım veya rapor üzerinde **tüm katkı sağlayan üyelerin ortak eser sahipliği** bulunur. Grup içinde iş birliği yaparken her üyenin katkısını adilce tanımak, kullanılan tüm görsel ve metinlerin telif durumunu birlikte denetlemek ve ortaya çıkan ürünü ortak sorumlulukla sahiplenmek hem takım ruhunun hem de fikrî hak bilincinin gereğidir.',
          points: [
            '**Ortak eser sahipliği:** Projeye yaratıcı katkı sunan her ekip üyesinin adı ve emeği adil biçimde belirtilir.',
            '**Ortak telif kontrolü:** Bir üyenin eklediği lisanssız görsel tüm grubun projesini riske atar; son kontrolde ekipçe kaynaklar doğrulanır.',
            '**Rol paylaşımı:** Patent/marka taraması, logo özgünlük tasarımı ve mevzuat araştırması üyeler arasında dengeli dağıtılır.'
          ],
          tip: 'Grup projesinin kapağına veya "Katkıda Bulunanlar" bölümüne her üyenin üstlendiği rolü açıkça yazmak emek adaletini görünür kılar.',
          sim: {
            scenario: '4 kişilik proje ekibinizin ortak geliştirdiği uygulama yarışmada ödül kazandı; ancak bir üye tüm ekip katkısı olmasına rağmen başvuruda yalnızca kendi adını yazmak istiyor. İş birliği ve fikrî mülkiyet hakları açısından doğru tutum nedir?',
            options: [
              { text: 'Ortak eserde katkı sağlayan tüm ekip arkadaşlarının isimleri ve rolleri adil biçimde yer almalıdır.', ok: true, exp: 'Ortak üretimde herkesin fikrî emeğini tanımak hem hukuki eser sahipliğinin hem de ekip etiğinin gereğidir.' },
              { text: 'Sadece sunumu yapan kişinin adını yazmak yeterlidir.', ok: false, exp: 'Tasarım, kodlama ve araştırma yapan diğer üyelerin emeğini yok saymak hak ihlalidir.' },
              { text: 'Kura çekip tek bir kişi seçilmelidir.', ok: false, exp: 'Emek ve hak sahipliği kura ile değil gerçek katkıya göre belirlenir.' }
            ]
          },
          eval: [
            {
              q: 'Birden fazla öğrencinin birlikte tasarlayıp kodladığı bir projede eser sahipliği ve ad belirtme konusunda en doğru uygulama hangisidir?',
              opts: ['Projeye katkı sunan tüm ekip üyelerinin adlarının ve katkılarının eksiksiz belirtilmesi', 'Sadece grup sözcüsünün adının yazılması', 'İsimlerin tamamen gizlenmesi', 'Katkı vermeyen kişilerin eklenmesi'],
              ans: 0,
              exp: 'Ortak eserlerde her katkıda bulunanın manevi haklarına (adının belirtilmesi) saygı duyulmalıdır.'
            },
            {
              q: 'Grup çalışmasında fikrî mülkiyet uyumunu sağlamak için teslimden önce hangi ortak kontrol yapılmalıdır?',
              opts: ['Sunum ve rapordaki tüm metin, kod ve görsellerin lisanslarının ve kaynakçalarının eksiksiz olduğunu birlikte doğrulamak', 'Sadece kapak rengini seçmek', 'Kaynakçayı yer kaplamasın diye silmek', 'Kontrol yapmadan göndermek'],
              ans: 0,
              exp: 'Ortak kaynak ve lisans denetimi intihal ve telif ihlali riskini sıfıra indirir.'
            }
          ]
        },
        // 79
        {
          unit: 'FİKRÎ VE SINAİ MÜLKİYET HAKLARI',
          kazanim: 'Fikrî ve sınai mülkiyet hakları ile ilgili yapılan çalışmalar sırasında kendini yazılı ve sözlü ifade eder.',
          topics: [
            '6.2. Sosyoduygusal Becerilere Göre Fikri ve Sınai Mülkiyet Hakları',
            '6.2.1. Fikrî ve sınai mülkiyet hakları ile ilgili bireysel tartışmaların yapılması',
            '6.2.2. Fikrî ve sınai mülkiyet hakları ile ilgili grupsal tartışmaların yapılması',
            '6.2.3. Fikrî ve sınai mülkiyet hakları ile ilgili tartışmaların yazılı ve sözlü olarak ifade edilmesi',
            '6.2.4. Fikrî ve sınai mülkiyet hakları ile ilgili konunun evrensel etik prensibine uygun şekilde değerlendirilmesi'
          ],
          mode: 'case',
          theory: 'Patent tarifnamesi, marka başvuru gerekçesi veya telif hakkı tartışma raporu hazırlarken **hukuki kavramları doğru yerinde kullanmak** (ör. tescil gerektiren marka/logo için yanlışlıkla "patent", buluş için "telif" dememek) büyük önem taşır. Yazılı ve sözlü ifadelerde **net fikrî mülkiyet terminolojisi**, **somut yasal ve sektörel örnek dayanakları** ve **saygılı tartışma üslubu** hazırlanan argümanları hem teknik hem hukuki açıdan güçlü ve profesyonel kılar.',
          points: [
            '**Doğru terminoloji:** Şarkı/yazılım için *telif*, teknik buluş için *patent/faydalı model*, logo/isim için *marka* terimi kullanılır.',
            '**Gerekçeli ifade:** Bir fikrî hak değerlendirmesinde "haklı/haksız" demek yetmez; hangi hak türünün nasıl etkilendiği açıklanır.',
            '**Net belgeleme:** Buluş özetinde problemin ne olduğu ve yeni teknik çözümün mevcuttan farkı açık ve anlaşılır yazılır.'
          ],
          tip: 'Günlük dilde insanlar sıkça "markamın patentini aldım" der; sen bir bilişimci olarak doğru ifadeyi kullan: **Marka tescil edilir, buluşa patent alınır!**',
          sim: {
            scenario: 'Proje sunumunda bir arkadaşın "Yeni logomuzun patentini alacağız" dedi. Kavram doğruluğunu korumak için bunu sözlü olarak nasıl düzeltip ifade edersin?',
            options: [
              { text: '"Logomuz ayırt edici bir ticari işaret olduğu için patent değil, TÜRKPATENT\'ten Marka Tescili (veya özgün şekli için Tasarım Tescili) başvurusu yapacağız."', ok: true, exp: 'Logo/marka ile teknik buluş (patent) ayrımını doğru terminolojiyle aktarmak mesleki yetkinliği gösterir.' },
              { text: '"Aynı şey zaten, hangisini söylersek söyleyelim fark etmez."', ok: false, exp: 'Hukuki terimleri karıştırmak başvuru süreçlerinde yanlış işlem ve hak kaybına neden olur.' },
              { text: '"Logoya sadece coğrafi işaret alınır."', ok: false, exp: 'Coğrafi işaret yöresel ürünler içindir, bireysel işletme logosu için marka tescili kullanılır.' }
            ]
          },
          eval: [
            {
              q: 'Aşağıdaki cümlelerden hangisinde fikrî ve sınai mülkiyet terminolojisi DOĞRU kullanılmıştır?',
              opts: ['Şirket adımızın ve logomuzun patentini aldık.', 'Yeni mekanik buluşumuz için patent, şirket logomuz için ise marka tescili başvurusu yaptık.', 'Şiir kitabım için faydalı model tescili aldım.', 'Antep baklavası için yazılım telifi aldık.'],
              ans: 1,
              exp: 'Buluşlar patent/faydalı modelle, logo ve ticari adlar marka tesciliyle, edebi eserler ise telif hakkıyla korunur.'
            },
            {
              q: 'Bir patent özet metni yazılırken anlatımın hangi özelliği taşıması gerekir?',
              opts: ['Buluşun çözdüğü teknik problemi ve yenilik yönünü açık, kesin ve anlaşılır biçimde ifade etmesi', 'Şiirsel ve belirsiz ifadeler içermesi', 'Teknik çözümü tamamen gizlemesi', 'Sadece reklam sloganlarından oluşması'],
              ans: 0,
              exp: 'Patent metinleri (tarifname ve özet) teknik alanda uzman bir kişinin anlayabileceği kadar net ve açık yazılmalıdır.'
            }
          ]
        },
        // 80
        {
          unit: 'FİKRÎ VE SINAİ MÜLKİYET HAKLARI',
          kazanim: 'Fikrî ve sınai mülkiyet hakları ile ilgili fikirlerini planlayarak kendi öğrenmesinin sorumluluğunu alır.',
          topics: [
            '6.2. Sosyoduygusal Becerilere Göre Fikri ve Sınai Mülkiyet Hakları',
            '6.2.1. Fikrî ve sınai mülkiyet hakları ile ilgili bireysel tartışmaların yapılması',
            '6.2.2. Fikrî ve sınai mülkiyet hakları ile ilgili grupsal tartışmaların yapılması',
            '6.2.3. Fikrî ve sınai mülkiyet hakları ile ilgili tartışmaların yazılı ve sözlü olarak ifade edilmesi',
            '6.2.4. Fikrî ve sınai mülkiyet hakları ile ilgili konunun evrensel etik prensibine uygun şekilde değerlendirilmesi'
          ],
          mode: 'case',
          theory: 'Geleceğin yazılımcısı, tasarımcısı veya girişimcisi olarak kendi ürettiğin kod, grafik, 3B model ve buluşların **haklarını korumayı** ve başkalarının haklarına **saygı duymayı** kişisel çalışma rutinine dönüştürmelisin. Ürettiğin projelerde tarihli geliştirme günlüğü tutmak, lisans dosyası (`LICENSE`) eklemek ve **TÜRKPATENT / Telif Hakları Genel Müdürlüğü** rehberlerini kendi inisiyatifinle takip etmek öz yönetimli mesleki sorumluluktur.',
          points: [
            '**Kişisel lisans bilinci:** Kendi yazılım projeni paylaşırken hangi lisansla (MIT, GPL, Tüm Hakları Saklıdır) sunduğunu açıkça belirtirsin.',
            '**Üretim kaydı:** Taslak, sürüm geçmişi (Git) ve geliştirme notları eser sahipliğini kanıtlamada güçlü delil sunar.',
            '**Sürekli güncel kalma:** Yapay zekâ üretimi içerikler ve dijital telif kuralları gibi yeni gelişmeleri güvenilir kaynaklardan izlemek gerekir.'
          ],
          tip: 'Her yeni yazılım veya tasarım projenin klasörüne küçük bir `KAYNAKLAR.md` dosyası ekle ve kullandığın her ikon, font veya kütüphanenin lisansını o an not et!',
          sim: {
            scenario: 'Kendi geliştirdiğin özgün bir web uygulamasını internette (ör. GitHub\'da) portfolyo olarak paylaşacaksın. Kendi fikrî mülkiyet sorumluluğunu alarak hangisini planlarsın?',
            options: [
              { text: 'Kullandığım üçüncü parti ikon/kütüphanelerin lisanslarını kontrol edip atıf verir, kendi kodum için de uygun bir `LICENSE` dosyası ekleyerek kullanım koşullarını netleştiririm.', ok: true, exp: 'Hem başkalarının lisansına uymak hem kendi eserinin lisansını açıkça tanımlamak profesyonel sorumluluktur.' },
              { text: 'Başkasının ücretli temasını gizlice ekleyip lisans bilgisi olmadan yayımlarım.', ok: false, exp: 'Ücretli/lisanssız içerik eklemek telif ihlalidir ve kariyer itibarını zedeler.' },
              { text: 'Lisans konusunu hiç araştırmadan rastgele kopyala-yapıştır yaparım.', ok: false, exp: 'Bilgisizlik yasal sorumluluğu ortadan kaldırmaz; temel lisans okuryazarlığı her bilişimci için şarttır.' }
            ]
          },
          eval: [
            {
              q: 'Kendi yazdığın bir açık kaynak yazılım projesini başkalarının hangi koşullarla kullanabileceğini yasal olarak belirtmek için proje kök dizinine hangi dosya eklenir?',
              opts: ['LICENSE (Lisans) dosyası', 'AUTOEXEC.BAT', 'CONFIG.SYS', 'TEMP.BAK'],
              ans: 0,
              exp: '`LICENSE` dosyası (ör. MIT, Apache-2.0, GPL) kodun kullanım, değiştirme ve dağıtım haklarını açıkça tanımlar.'
            },
            {
              q: 'Fikrî ve sınai mülkiyet konusunda kendi öğrenme sorumluluğunu alan bir öğrenci aşağıdakilerden hangisini alışkanlık hâline getirir?',
              opts: ['Projelerinde kullandığı her görsel, kod ve bilginin lisansını kontrol edip kaynağını düzenli kaydetmeyi', 'Sadece başkasının ödevini kopyalamayı', 'Lisans uyarılarını okumadan kapatmayı', 'Telif kurallarını önemsiz saymayı'],
              ans: 0,
              exp: 'Düzenli lisans ve kaynak takibi etik ve yasal açıdan güvenli üretim alışkanlığı kazandırır.'
            }
          ]
        },
        // 81
        {
          unit: 'FİKRÎ VE SINAİ MÜLKİYET HAKLARI',
          kazanim: 'Fikrî ve sınai mülkiyet hakları ile ilgili verilen problemi çözer.',
          topics: [
            '6.3. Üst Bilişsel Becerilere Göre Fikri ve Sınai Mülkiyet Hakları',
            '6.3.1. Fikrî ve sınai mülkiyet hakları ile ilgili verilen problemin zaman ve malzemelerin etkili kullanılarak çözülmesi',
            '6.3.2. Fikrî ve sınai mülkiyet hakları ile ilgili problemin çözüm yollarının farklı bakış açılarıyla araştırılması ve incelenmesi'
          ],
          mode: 'case',
          theory: 'Gerçek hayatta sık karşılaşılan fikrî ve sınai mülkiyet problemleri (ör. **marka taklidi**, **izinsiz yazılım/görsel kullanımı**, **patent çakışması**, **ortak projede hak paylaşımı**) çözümlenirken önce **hak türü ve ihlal kapsamı** belirlenir; ardından zaman ve kaynakları etkin kullanarak **iletişim/uyarı, lisans alma, özgün yeniden tasarım veya resmi yasal başvuru (TÜRKPATENT itirazı / ihtarname)** seçenekleri çok yönlü değerlendirilir.',
          points: [
            '**Problem analizi:** Hangi hak (telif, marka, patent, tasarım) söz konusu? Tescil veya koruma süresi geçerli mi?',
            '**Çözüm seçenekleri:** Telifli içerikte izin/lisans alma veya açık lisanslı alternatifle değiştirme; hak ihlalinde belgeleme ve yasal başvuru.',
            '**Zaman yönetimi:** Marka bülten itiraz süresi (2 ay) gibi yasal sürelerin kaçırılmaması hayati önem taşır.'
          ],
          tip: 'Bir fikrî hak uyuşmazlığında ilk adım daima **kanıtları tarihli olarak belgelemek** (ekran görüntüsü, tescil belgesi, sürüm kaydı) ve hukuki yolu sakin biçimde değerlendirmektir.',
          sim: {
            scenario: 'Okul web sitesini yayına almadan 1 gün önce yapılan kontrolde ana sayfadaki 3 fotoğrafın lisanssız ve telifli stok görseller olduğu fark edildi. Zamanı ve kaynakları etkin kullanarak problemi en doğru nasıl çözersin?',
            options: [
              { text: 'Lisanssız görselleri hemen kaldırıp yerine ücretsiz açık lisanslı (CC0/Unsplash/Pexels) veya kendi çektiğimiz özgün okul fotoğraflarını yerleştiririm.', ok: true, exp: 'Hızlı, sıfır maliyetli ve tamamen yasal çözüm; telif ihlalini yayına girmeden kesin olarak önler.' },
              { text: 'Yarına yetişmez diye telifli fotoğraflarla siteyi yine de yayımlarım.', ok: false, exp: 'Bilerek telif ihlaliyle yayın yapmak kurumu hukuki ve mali sorumluluk altına sokar.' },
              { text: 'Fotoğrafların üzerindeki filigranı kırpıp kullanırım.', ok: false, exp: 'Filigran kaldırmak kasıtlı telif hakkı ihlalidir ve yaptırımı ağırlaştırır.' }
            ]
          },
          eval: [
            {
              q: 'Tescilli markanıza birebir benzeyen yeni bir marka başvurusunun TÜRKPATENT Resmi Marka Bülteni\'nde yayımlandığını gördüğünüzde hak kaybını önlemek için kaç ay içinde itiraz etmelisiniz?',
              opts: ['2 ay içinde', '5 yıl içinde', '10 yıl içinde', 'İtiraz hakkı yoktur'],
              ans: 0,
              exp: 'Marka başvurusu bültende yayımlandıktan sonra ilgili tarafların 2 ay içinde itiraz etme hakkı vardır.'
            },
            {
              q: 'Bir projede başkasının telifli fotoğrafının izinsiz eklendiğini fark ettiğinizde en doğru ve yasal çözüm hangisidir?',
              opts: ['İzin/lisans almak ya da fotoğrafı kaldırıp özgün/açık lisanslı bir görselle değiştirmek', 'Fotoğrafı yatay çevirip kullanmak', 'Altına küçük harfle "alıntıdır" yazıp izinsiz ticari yayına devam etmek', 'Hiçbir şey yapmamak'],
              ans: 0,
              exp: 'İzin/lisans almadan telifli bir görseli kullanmak, küçük değişiklik yapılsa dahi ihlali ortadan kaldırmaz.'
            }
          ]
        },
        // 82
        {
          unit: 'FİKRÎ VE SINAİ MÜLKİYET HAKLARI',
          kazanim: 'Anahtar kelimeler kullanarak kaynak taraması yapar.',
          topics: [
            '6.3. Üst Bilişsel Becerilere Göre Fikri ve Sınai Mülkiyet Hakları',
            '6.3.1. Fikrî ve sınai mülkiyet hakları ile ilgili verilen problemin zaman ve malzemelerin etkili kullanılarak çözülmesi',
            '6.3.2. Fikrî ve sınai mülkiyet hakları ile ilgili problemin çözüm yollarının farklı bakış açılarıyla araştırılması ve incelenmesi',
            '6.3.3. Fikrî ve sınai mülkiyet hakları ile ilgili kavramları ilgili kelimelerin kullanılarak uygun kaynaklar içeresinde araştırılması',
            '6.3.4. Fikrî ve sınai mülkiyet haklar dikkate alınarak verilen metin içeresinde kaynak gösterilmesi'
          ],
          mode: 'case',
          theory: 'Doğru bilgiye hızlı ulaşmak için rastgele cümleler yerine **hedefli anahtar kelimeler** ve arama operatörleri (tam eşleşme için `"..."`, hariç tutma için `-`, resmi kurum filtresi için `site:gov.tr`, `site:edu.tr`, dosya filtresi `filetype:pdf`) kullanılır. Tarama yapılırken **TÜRKPATENT, DergiPark, Google Akademik (Scholar), YÖK Tez** gibi birincil ve hakemli kaynaklar tercih edilir; kullanılan her kaynağa metin içinde ve kaynakçada (**APA** vb. standartla) **eksiksiz atıf** yapılır.',
          points: [
            '**Arama operatörleri:** `"faydalı model başvuru" site:turkpatent.gov.tr` gibi sorgular gürültüyü eleyip doğrudan resmi bilgiye ulaştırır.',
            '**Kaynak güvenilirliği:** Resmi kurum (`.gov.tr`), üniversite (`.edu.tr`) ve hakemli dergiler, anonim forumlardan çok daha güvenilirdir.',
            '**Atıf ve kaynak gösterme:** Doğrudan alıntıda tırnak + kaynak, kendi cümlelerinle özetlemede (paraphrase) ise yine mutlaka kaynak belirtilir.'
          ],
          tip: 'Bir bilgiyi kendi kelimelerinle yeniden yazsan bile fikir sana ait değilse **kaynak göstermek zorundasın**; aksi hâlde **intihal (aşırma)** oluşur!',
          sim: {
            scenario: 'Türkiye\'de marka tescil ücretleri ve resmi başvuru adımlarını araştırıyorsun; raporuna kesin doğru bilgi koymak için hangi anahtar kelime taramasını ve kaynak yöntemini seçersin?',
            options: [
              { text: '`"marka başvuru kılavuzu" site:turkpatent.gov.tr` sorgusuyla resmi kılavuzu indirip raporda kurum adı, yıl ve erişim linkiyle kaynak gösteririm.', ok: true, exp: 'Operatör destekli resmi kaynak taraması ve eksiksiz atıf hem doğruluk hem de akademik/etik bütünlük sağlar.' },
              { text: 'Rastgele bir blogdaki 2014 yılı yazısını kopyalayıp kaynak yazmadan raporuma yapıştırırım.', ok: false, exp: 'Güncel olmayan gayriresmi kaynak yanlış bilgi verir; kaynaksız kopyalama ise intihaldir.' },
              { text: 'Sadece tek kelime "marka" yazıp ilk çıkan reklam sayfasını alırım.', ok: false, exp: 'Geniş tek kelimelik sorgular resmi mevzuat yerine ticari reklam sonuçlarını öne çıkarır.' }
            ]
          },
          eval: [
            {
              q: 'Arama motorunda yalnızca resmi kamu kurumlarının web sitelerindeki faydalı model PDF rehberlerini bulmak için hangi sorgu en etkilidir?',
              opts: ['"faydalı model" site:gov.tr filetype:pdf', 'faydalı model nedir lütfen söyle', 'model foto', 'patent 123'],
              ans: 0,
              exp: 'Tırnak içi tam ifade, `site:gov.tr` alan adı kısıtı ve `filetype:pdf` filtresi doğrudan resmi belgelere ulaştırır.'
            },
            {
              q: 'Başka bir yazara ait bilgi veya paragrafı kaynak göstermeden kendi çalışmasıymış gibi sunmaya ne ad verilir?',
              opts: ['İntihal (Aşırma)', 'Özgün telif', 'Patent tescili', 'Açık kaynak'],
              ans: 0,
              exp: 'İntihal, fikrî emeğin izinsiz ve atıfsız sahiplenilmesidir; hem etik hem hukuki ihlaldir.'
            }
          ]
        },
        // 83
        {
          unit: 'FİKRÎ VE SINAİ MÜLKİYET HAKLARI',
          kazanim: 'Fikrî ve sınai mülkiyet hakları ile ilgili verilen metni evrensel etik prensipleri dikkate alarak değerlendirir.',
          topics: [
            '6.3. Üst Bilişsel Becerilere Göre Fikri ve Sınai Mülkiyet Hakları',
            '6.3.1. Fikrî ve sınai mülkiyet hakları ile ilgili verilen problemin zaman ve malzemelerin etkili kullanılarak çözülmesi',
            '6.3.2. Fikrî ve sınai mülkiyet hakları ile ilgili problemin çözüm yollarının farklı bakış açılarıyla araştırılması ve incelenmesi',
            '6.3.3. Fikrî ve sınai mülkiyet hakları ile ilgili kavramları ilgili kelimelerin kullanılarak uygun kaynaklar içeresinde araştırılması',
            '6.3.4. Fikrî ve sınai mülkiyet haklar dikkate alınarak verilen metin içeresinde kaynak gösterilmesi'
          ],
          mode: 'case',
          theory: 'Fikrî ve sınai mülkiyet vakalarını **evrensel etik ilkeler** (emeğe saygı, adalet, dürüstlük, kamu yararı, bilimsel doğruluk) ışığında değerlendirmek, yalnızca "ceza alır mıyım?" korkusunun ötesinde **içselleştirilmiş bir meslek ahlakı** kazandırır. Korsan yazılım, taklit ürün ve intihal yalnızca tek bir eser sahibine değil; inovasyon ekosistemine, güvenliğe ve toplumsal gelişime zarar verir.',
          points: [
            '**Emeğe saygı:** Bir yazılım, tasarım veya buluşun arkasındaki araştırma zamanı ve alın teri mülkiyet hakkıyla korunur.',
            '**Korsan yazılımın gizli riski:** Lisanssız/kırılmış (crack) yazılımlar etik ihlalin yanında sıklıkla zararlı yazılım ve veri hırsızlığı taşır.',
            '**Toplumsal fayda & inovasyon:** Fikrî emeğin korunduğu toplumlarda bilim, sanat ve teknoloji hızla ilerler.'
          ],
          tip: 'Ücretli bir yazılımın lisansını karşılayamıyorsan asla korsan/crack kullanma; **Pardus, Python, LibreOffice, GIMP, Blender, FreeCAD, VS Code** gibi güçlü ve yasal **açık kaynak** alternatifleri tercih et!',
          sim: {
            scenario: 'Bir vaka metninde bir tasarım öğrencisinin ücretli bir 3B yazılımın kırılmış (crack) sürümünü indirip kullandığı ve "öğrenciyim, kimseye zararım yok" diye savunduğu anlatılıyor. Evrensel etik ilkeleri açısından en doğru değerlendirme hangisidir?',
            options: [
              { text: 'Lisanssız/kırılmış yazılım kullanmak geliştirici emeğine saygısızlık ve telif ihlalidir; ayrıca siber güvenlik riski taşır. Öğrenci eğitim lisansları veya FreeCAD/Blender gibi güçlü açık kaynak alternatifler kullanılmalıdır.', ok: true, exp: 'Ücretsiz eğitim lisansları ve açık kaynak araçlar varken korsan yazılıma yönelmek hem etik dışı hem de güvenlik açısından tehlikelidir.' },
              { text: 'Öğrenci olduğu için kırılmış yazılım kullanması tamamen etik ve güvenlidir.', ok: false, exp: 'Eğitim amaçlı dahi olsa korsan yazılım telif ihlalidir ve zararlı yazılım barındırma riski yüksektir.' },
              { text: 'Yazılım dijital bir ürün olduğu için arkasında gerçek bir emek yoktur.', ok: false, exp: 'Yazılımlar binlerce saatlik mühendislik ve tasarım emeğinin ürünüdür.' }
            ]
          },
          eval: [
            {
              q: 'Korsan (crack/lisanssız) yazılım kullanmanın etik ihlal dışındaki en önemli teknik riski nedir?',
              opts: ['Kırılmış kurulum dosyalarının sıklıkla truva atı, fidye yazılımı veya veri çalan zararlı kodlar içermesi ve güvenlik güncellemelerini alamaması', 'Bilgisayarın ekranını büyütmesi', 'İnternet hızını kalıcı artırması', 'Donanım garantisini uzatması'],
              ans: 0,
              exp: 'Korsan yazılımlar siber saldırganların en sık kullandığı zararlı yazılım dağıtım kanallarındandır.'
            },
            {
              q: 'Fikrî ve sınai mülkiyet haklarının evrensel etik ilkelerle korunması bir ülkenin teknolojik gelişimini nasıl etkiler?',
              opts: ['Buluşçuların ve yazılımcıların emeğini güvence altına alarak Ar-Ge, yenilik ve yerli üretimi teşvik eder', 'Bilimsel araştırmaları durdurur', 'Yalnızca taklit üretimi artırır', 'Teknoloji kullanımını azaltır'],
              ans: 0,
              exp: 'Emeğin ve özgün buluşun korunduğu ortamlar girişimcilik, Ar-Ge yatırımı ve yüksek teknolojili üretimi büyütür.'
            }
          ]
        }
      ]
    }
  );
})();
