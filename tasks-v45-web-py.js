(function () {
  'use strict';

  const PACK = [
    // =========================================================================
    // PYTHON GÖREVLERİ (9 Görev: 3 Başlangıç, 3 Orta, 3 İleri)
    // =========================================================================
    {
      id: 'py-v45-b1',
      lang: 'python',
      level: 'Başlangıç',
      mode: 'smart',
      topic: 'Aritmetik ve Para Hesabı',
      title: 'Kantin Para Üstü ve 5 TL Banknot Sayısı',
      desc: 'Bir öğrenci kantinde alışveriş yapıp ödeme yapıyor. İlk satırda alışveriş tutarı (TL), ikinci satırda ödenen miktar (TL) tam sayı olarak verilir (ödenen >= tutar). Sırasıyla: 1) Toplam para üstünü, 2) Bu para üstünün içinde en fazla kaç adet 5 TL’lik banknot bulunacağını (// 5), 3) Geriye kalan bozuk para miktarını (% 5) ayrı satırlarda yazdır.',
      inputSpec: '2 satır tam sayı: tutar ve odenen (odenen >= tutar)',
      expectedOutput: '3 satır tam sayı: toplam para üstü, 5 TL adedi ve kalan bozuk para',
      criteria: 'Girdi alma ve para üstü hesabı (30p) · Tam bölme // 5 (35p) · Mod alma % 5 ve doğru çıktı sırası (35p)',
      starter: 'tutar = int(input())\nodenen = int(input())\n# Para üstü, 5 TL banknot adedi ve kalan tutarı hesaplayıp yazdır\n',
      solution: 'tutar = int(input())\nodenen = int(input())\npara_ustu = odenen - tutar\nbeslik = para_ustu // 5\nkalan = para_ustu % 5\nprint(para_ustu)\nprint(beslik)\nprint(kalan)\n',
      hints: [
        'Önce ödenen tutardan alışveriş tutarını çıkararak toplam para üstünü bir değişkende sakla.',
        'Bir sayının içinde kaç tane 5 olduğunu bulmak için tam sayı bölmesi (// 5), kalanı bulmak için mod (% 5) operatörünü kullan.',
        'para_ustu = odenen - tutar\nprint(para_ustu)\nprint(para_ustu // 5)\nprint(para_ustu % 5)'
      ],
      tests: [
        { name: 'Görünür test (37 TL tutar, 50 TL ödeme)', stdin: '37\n50', expected: '13\n2\n3', hidden: false },
        { name: 'Görünür test (25 TL tutar, 40 TL ödeme)', stdin: '25\n40', expected: '15\n3\n0', hidden: false },
        { name: 'Gizli test (68 TL tutar, 100 TL ödeme)', stdin: '68\n100', expected: '32\n6\n2', hidden: true }
      ]
    },
    {
      id: 'py-v45-b2',
      lang: 'python',
      level: 'Başlangıç',
      mode: 'smart',
      topic: 'Koşul Yapıları ve Mantıksal Operatörler',
      title: 'Üçgen Geçerlilik ve Tür Kontrolü',
      desc: 'Kullanıcıdan üç ayrı satırda pozitif tam sayı olarak üç kenar uzunluğu (a, b, c) alınır. Önce üçgen eşitsizliğini (her iki kenarın toplamı üçüncüden büyük olmalı) kontrol et. Üçgen oluşturamıyorsa "Üçgen Değil"; oluşturuyorsa tüm kenarları eşitse "Eşkenar", tam olarak iki kenarı eşitse "İkizkenar", tüm kenarları farklıysa "Çeşitkenar" yazdır.',
      inputSpec: '3 satır pozitif tam sayı: a, b, c kenar uzunlukları',
      expectedOutput: '"Üçgen Değil", "Eşkenar", "İkizkenar" veya "Çeşitkenar"',
      criteria: 'Üçgen eşitsizliği kontrolü (40p) · Kenar eşitlik sınıflandırması (40p) · Türkçe çıktı biçimi (20p)',
      starter: 'a = int(input())\nb = int(input())\nc = int(input())\n# Önce üçgen oluşup oluşmadığını, sonra türünü kontrol et\n',
      solution: 'a = int(input())\nb = int(input())\nc = int(input())\nif a + b <= c or a + c <= b or b + c <= a:\n  print("Üçgen Değil")\nelif a == b and b == c:\n  print("Eşkenar")\nelif a == b or b == c or a == c:\n  print("İkizkenar")\nelse:\n  print("Çeşitkenar")\n',
      hints: [
        'Üçgen oluşabilmesi için a + b > c, a + c > b ve b + c > a koşullarının üçü birden sağlanmalıdır.',
        'Geçerli bir üçgende önce üç kenarın da eşit olup olmadığını (a == b and b == c), ardından herhangi iki kenarın eşitliğini kontrol et.',
        'if a + b <= c or a + c <= b or b + c <= a:\n  print("Üçgen Değil")\nelif a == b and b == c:\n  print("Eşkenar")\nelif a == b or b == c or a == c:\n  print("İkizkenar")\nelse:\n  print("Çeşitkenar")'
      ],
      tests: [
        { name: 'Görünür test (İkizkenar: 5, 5, 8)', stdin: '5\n5\n8', expected: 'İkizkenar', hidden: false },
        { name: 'Görünür test (Çeşitkenar: 3, 4, 5)', stdin: '3\n4\n5', expected: 'Çeşitkenar', hidden: false },
        { name: 'Gizli test (Üçgen Değil: 2, 3, 9)', stdin: '2\n3\n9', expected: 'Üçgen Değil', hidden: true }
      ]
    },
    {
      id: 'py-v45-b3',
      lang: 'python',
      level: 'Başlangıç',
      mode: 'smart',
      topic: 'Dönüşüm Formülleri ve Aralık Kontrolü',
      title: 'Sıcaklık Dönüştürücü ve Hava Durumu Etiketi',
      desc: 'Girdi olarak alınan tam sayı Celsius (c) sıcaklığını f = c * 9 // 5 + 32 formülüyle Fahrenheit tam sayısına dönüştür ve ilk satırda "<f> F" biçiminde yazdır. İkinci satırda Celsius değerine göre: c <= 0 ise "Donma", c <= 24 ise "Ilık", c >= 25 ise "Sıcak" yazdır.',
      inputSpec: '1 satır tam sayı: Celsius cinsinden sıcaklık (5’in katı)',
      expectedOutput: 'İlk satırda "<değer> F", ikinci satırda "Donma", "Ilık" veya "Sıcak"',
      criteria: 'Fahrenheit dönüşüm formülü (40p) · f-string/biçimli çıktı (25p) · Sıcaklık aralığı sınıflandırması (35p)',
      starter: 'c = int(input())\n# Fahrenheit dönüşümünü ve sıcaklık etiketini yazdır\n',
      solution: 'c = int(input())\nf = c * 9 // 5 + 32\nprint(f"{f} F")\nif c <= 0:\n  print("Donma")\nelif c <= 24:\n  print("Ilık")\nelse:\n  print("Sıcak")\n',
      hints: [
        'Fahrenheit değerini bulmak için c * 9 // 5 + 32 işlemini yapabilir ve sonucu f"{f} F" ile yazdırabilirsin.',
        'İkinci satırda if / elif / else zinciriyle önce c <= 0, sonra c <= 24 koşulunu kontrol et; kalan tüm değerler 25 ve üzeridir.',
        'f = c * 9 // 5 + 32\nprint(f"{f} F")\nif c <= 0:\n  print("Donma")\nelif c <= 24:\n  print("Ilık")\nelse:\n  print("Sıcak")'
      ],
      tests: [
        { name: 'Görünür test (0 C -> 32 F / Donma)', stdin: '0', expected: '32 F\nDonma', hidden: false },
        { name: 'Görünür test (20 C -> 68 F / Ilık)', stdin: '20', expected: '68 F\nIlık', hidden: false },
        { name: 'Gizli test (30 C -> 86 F / Sıcak)', stdin: '30', expected: '86 F\nSıcak', hidden: true }
      ]
    },
    {
      id: 'py-v45-m1',
      lang: 'python',
      level: 'Orta',
      mode: 'smart',
      topic: 'Çoklu Koşul ve Akademik Değerlendirme',
      title: 'Harf Notu ve Devamsızlık Denetimi',
      desc: 'Üç ayrı satırda öğrencinin vize notu, final notu ve devamsızlık gün sayısı (tam sayı) verilir. Önce devamsızlık kontrolü yapılır: devamsızlık > 10 ise "DZ" yazdır. Aksi halde final < 50 ise "FF" yazdır. İki koşul da sorunsuzsa ağırlıklı tam sayı ortalamasını ort = (vize * 40 + final * 60) // 100 olarak hesapla; ort >= 85 ise "AA", ort >= 70 ise "BB", ort >= 55 ise "CC", diğer durumlarda "FF" yazdır.',
      inputSpec: '3 satır tam sayı: vize, final, devamsizlik',
      expectedOutput: 'Tek satır harf notu: "DZ", "AA", "BB", "CC" veya "FF"',
      criteria: 'Devamsızlık ve final barajı önceliği (40p) · Ağırlıklı ortalama hesabı (30p) · Harf notu aralıkları (30p)',
      starter: 'vize = int(input())\nfinal = int(input())\ndevamsizlik = int(input())\n# Öncelik sırasına göre harf notunu belirle\n',
      solution: 'vize = int(input())\nfinal = int(input())\ndevamsizlik = int(input())\nort = (vize * 40 + final * 60) // 100\nif devamsizlik > 10:\n  print("DZ")\nelif final < 50:\n  print("FF")\nelif ort >= 85:\n  print("AA")\nelif ort >= 70:\n  print("BB")\nelif ort >= 55:\n  print("CC")\nelse:\n  print("FF")\n',
      hints: [
        'Koşulları öncelik sırasına göre diz: önce devamsızlık > 10, sonra final < 50 kontrol edilmelidir.',
        'Ağırlıklı ortalamayı ondalık sapma olmadan (vize * 40 + final * 60) // 100 şeklinde hesaplayabilirsin.',
        'if devamsizlik > 10: print("DZ") ... elif ort >= 85: print("AA") elif ort >= 70: print("BB") elif ort >= 55: print("CC") else: print("FF")'
      ],
      tests: [
        { name: 'Görünür test (Vize 80, Final 90, Devamsızlık 3 -> AA)', stdin: '80\n90\n3', expected: 'AA', hidden: false },
        { name: 'Görünür test (Final barajı altı: 90, 45, 2 -> FF)', stdin: '90\n45\n2', expected: 'FF', hidden: false },
        { name: 'Gizli test (Devamsızlık sınırı aşımı: 85, 90, 12 -> DZ)', stdin: '85\n90\n12', expected: 'DZ', hidden: true }
      ]
    },
    {
      id: 'py-v45-m2',
      lang: 'python',
      level: 'Orta',
      mode: 'smart',
      topic: 'Döngüler ve Sayı Teorisi',
      title: 'Asal Sayı ve Mükemmel Sayı Sınıflandırıcı',
      desc: 'Girdi olarak alınan n (n >= 2) tam sayısının kendisi hariç tüm pozitif bölenlerinin toplamını bul ve ilk satırda yazdır. İkinci satırda: bu toplam 1’e eşitse "Asal", sayının kendisine (n) eşitse "Mükemmel", diğer tüm durumlarda "Bileşik" yazdır.',
      inputSpec: '1 satır tam sayı: n (n >= 2)',
      expectedOutput: 'İlk satırda kendisi hariç bölen toplamı, ikinci satırda "Asal", "Mükemmel" veya "Bileşik"',
      criteria: 'Döngüyle pozitif bölenlerin tespiti (40p) · Bölen toplamı hesabı (30p) · Asal/Mükemmel/Bileşik sınıflandırması (30p)',
      starter: 'n = int(input())\ntoplam = 0\n# 1..n-1 arası bölenleri topla ve sayıyı sınıflandır\n',
      solution: 'n = int(input())\ntoplam = 0\nfor i in range(1, n):\n  if n % i == 0:\n    toplam += i\nprint(toplam)\nif toplam == 1:\n  print("Asal")\nelif toplam == n:\n  print("Mükemmel")\nelse:\n  print("Bileşik")\n',
      hints: [
        'for i in range(1, n): döngüsüyle 1’den n-1’e kadar her sayının n’yi tam bölüp bölmediğini (n % i == 0) kontrol et.',
        'Tam bölenleri toplam değişkenine ekle. Döngü sonunda toplam == 1 ise sayı yalnızca 1’e bölünmüştür yani asaldır.',
        'for i in range(1, n):\n  if n % i == 0:\n    toplam += i\nprint(toplam)\nif toplam == 1: ...'
      ],
      tests: [
        { name: 'Görünür test (Asal sayı: 7)', stdin: '7', expected: '1\nAsal', hidden: false },
        { name: 'Görünür test (Mükemmel sayı: 6)', stdin: '6', expected: '6\nMükemmel', hidden: false },
        { name: 'Gizli test (Bileşik sayı: 12)', stdin: '12', expected: '16\nBileşik', hidden: true }
      ]
    },
    {
      id: 'py-v45-m3',
      lang: 'python',
      level: 'Orta',
      mode: 'smart',
      topic: 'Listeler ve İstatistiksel Özet',
      title: 'Sınıf Sınav Analizi: Eşik Üstü ve Genlik',
      desc: 'İlk satırda başarı eşiği (esik), ikinci satırda öğrenci sayısı (n), sonraki n satırda öğrencilerin sınav puanları verilir. Puanları bir listeye ekle. Sırasıyla üç satırda: 1) En yüksek ve en düşük puan farkını (max - min), 2) Sınıfın tam sayı ortalamasını (sum // n), 3) Eşik ve üzerinde puan alan öğrenci sayısını yazdır.',
      inputSpec: '1. satır esik, 2. satır n, ardından n satır tam sayı puan',
      expectedOutput: '3 satır tam sayı: puan farkı, tam sayı ortalama, eşiği geçen sayısı',
      criteria: 'Liste oluşturma ve veri okuma (30p) · max/min/sum ile özet hesabı (35p) · Eşik üstü sayacı (35p)',
      starter: 'esik = int(input())\nn = int(input())\npuanlar = []\nbasarili = 0\n# n puanı oku, listeye ekle ve istenen 3 değeri yazdır\n',
      solution: 'esik = int(input())\nn = int(input())\npuanlar = []\nbasarili = 0\nfor i in range(n):\n  p = int(input())\n  puanlar.append(p)\n  if p >= esik:\n    basarili += 1\nen_yuksek = max(puanlar)\nen_dusuk = min(puanlar)\nprint(en_yuksek - en_dusuk)\nprint(sum(puanlar) // n)\nprint(basarili)\n',
      hints: [
        'for i in range(n): döngüsü içinde her puanı p = int(input()) ile oku ve puanlar.append(p) ile listeye ekle.',
        'Aynı döngü içinde if p >= esik: koşulu sağlanıyorsa basarili sayacını 1 artır; döngü sonunda max(puanlar) ve min(puanlar) değerlerini ayrı değişkenlere al.',
        'en_yuksek = max(puanlar)\nen_dusuk = min(puanlar)\nprint(en_yuksek - en_dusuk)\nprint(sum(puanlar) // n)\nprint(basarili)'
      ],
      tests: [
        { name: 'Görünür test (Eşik 70, 4 öğrenci)', stdin: '70\n4\n60\n75\n90\n55', expected: '35\n70\n2', hidden: false },
        { name: 'Görünür test (Eşik 50, 3 öğrenci)', stdin: '50\n3\n50\n50\n80', expected: '30\n60\n3', hidden: false },
        { name: 'Gizli test (Eşik 80, 5 öğrenci)', stdin: '80\n5\n40\n65\n80\n95\n100', expected: '60\n76\n3', hidden: true }
      ]
    },
    {
      id: 'py-v45-i1',
      lang: 'python',
      level: 'İleri',
      mode: 'smart',
      requiresPyodide: true,
      topic: 'Metin İşleme ve Fonksiyonlar',
      title: 'Kelime Sayacı ve Palindrom Denetleyici',
      desc: 'Tek satırda verilen bir cümledeki kelimeleri inceleyen palindrom_mu(kelime) fonksiyonu tanımla. Noktalama işaretlerini (.,!?;:) kenarlardan temizleyip küçük harfe çevirerek tersten okunuşu kendisine eşit ve en az 2 karakterli kelimeleri palindrom say. İlk satırda toplam kelime sayısını, ikinci satırda palindrom kelime sayısını yazdır.',
      inputSpec: '1 satır metin (boşluklarla ayrılmış kelimeler)',
      expectedOutput: '1. satırda toplam kelime adedi, 2. satırda palindrom kelime adedi',
      criteria: 'def ile palindrom_mu fonksiyonu (35p) · Noktalama/küçük harf temizliği (35p) · Doğru sayım ve çıktı (30p)',
      starter: 'def palindrom_mu(kelime):\n  # Noktalama temizliği, küçük harfe çevirme ve ters karşılaştırma\n  pass\n\nmetin = input().strip()\n# Toplam kelime ve palindrom sayısını yazdır\n',
      solution: 'def palindrom_mu(kelime):\n  temiz = kelime.strip(".,!?;:").lower()\n  return len(temiz) >= 2 and temiz == temiz[::-1]\n\nmetin = input().strip()\nkelimeler = metin.split()\npalindromlar = [k for k in kelimeler if palindrom_mu(k)]\nprint(len(kelimeler))\nprint(len(palindromlar))\n',
      hints: [
        'Cümleyi metin.split() ile kelimelere böl; her kelimenin kenarındaki noktalama işaretlerini .strip(".,!?;:") ile temizle.',
        'Bir metnin tersini dilimleme ile temiz[::-1] şeklinde elde edebilirsin; tek harfli kelimeleri elemek için len(temiz) >= 2 şartını ekle.',
        'palindromlar = [k for k in kelimeler if palindrom_mu(k)]\nprint(len(kelimeler))\nprint(len(palindromlar))'
      ],
      tests: [
        { name: 'Görünür test (Ada kayak ile radar buldu)', stdin: 'Ada kayak ile radar buldu', expected: '5\n3', hidden: false },
        { name: 'Görünür test (Noktalamalı: Kavak, masa ve kabak.)', stdin: 'Kavak, masa ve kabak.', expected: '4\n2', hidden: false },
        { name: 'Gizli test (Tek harfli kelime eleme)', stdin: 'O kek yedi, ama anne nalan dedi!', expected: '7\n3', hidden: true }
      ]
    },
    {
      id: 'py-v45-i2',
      lang: 'python',
      level: 'İleri',
      mode: 'smart',
      requiresPyodide: true,
      topic: 'Sözlükler (dict) ve Veri Gruplama',
      title: 'Kantin Envanter ve Stok Raporu',
      desc: 'İlk satırda kayıt sayısı n, sonraki n satırda "urun adet" biçiminde stok girişleri verilir (aynı ürün birden çok satırda tekrar edebilir). Sözlük (dict) kullanarak her ürünün toplam adedini hesapla. İlk satırda benzersiz ürün çeşidi sayısını, ikinci satırda en yüksek toplam stoklu ürünü "<urun>: <adet>" biçiminde yazdır (eşitlik durumunda alfabetik olarak önce gelen seçilir).',
      inputSpec: '1. satır n, ardından n satır "urun adet" çifti',
      expectedOutput: '1. satır benzersiz ürün adedi, 2. satır "<urun>: <toplam_adet>"',
      criteria: 'Sözlük ile ürün bazlı toplama (40p) · Maksimum ve alfabetik eşitlik çözümü (35p) · İstenen rapor biçimi (25p)',
      starter: 'n = int(input())\nstok = {}\n# Kayıtları sözlükte topla ve envanter raporunu yazdır\n',
      solution: 'n = int(input())\nstok = {}\nfor _ in range(n):\n  urun, adet = input().split()\n  stok[urun] = stok.get(urun, 0) + int(adet)\n\nen_cok = sorted(stok.items(), key=lambda x: (-x[1], x[0]))[0]\nprint(len(stok))\nprint(f"{en_cok[0]}: {en_cok[1]}")\n',
      hints: [
        'Her satırı boşluğa göre ürün adı ve adet olarak iki parçaya böl; aynı ürün tekrar geldiğinde sözlükteki mevcut toplamın üzerine ekle.',
        'stok[urun] = stok.get(urun, 0) + int(adet) ile biriktirdikten sonra (-adet, urun) anahtarıyla sıralayarak en yüksek ve alfabetik ilk ürünü seç.',
        'en_cok = sorted(stok.items(), key=lambda x: (-x[1], x[0]))[0]\nprint(len(stok))\nprint(f"{en_cok[0]}: {en_cok[1]}")'
      ],
      tests: [
        { name: 'Görünür test (Tekrarlı stok birleştirme)', stdin: '4\nsu 10\ntost 5\nsu 15\nayran 12', expected: '3\nsu: 25', hidden: false },
        { name: 'Görünür test (Eşit stokta alfabetik seçim)', stdin: '5\nkalem 4\ndefter 6\nkalem 5\nsilgi 9\ndefter 3', expected: '3\ndefter: 9', hidden: false },
        { name: 'Gizli test (Karışık kantin kayıtları)', stdin: '4\nsimit 8\npogaca 14\nsimit 9\nsu 7', expected: '3\nsimit: 17', hidden: true }
      ]
    },
    {
      id: 'py-v45-i3',
      lang: 'python',
      level: 'İleri',
      mode: 'smart',
      requiresPyodide: true,
      topic: 'Fonksiyonlar, List Comprehension ve İstatistik',
      title: 'Veri Seti Medyan ve Ortalama Üstü Analizi',
      desc: 'Tek satırda boşluklarla ayrılmış tam sayılar verilir. medyan_bul(liste) fonksiyonunu yaz: sıralı listede eleman sayısı tekse ortadaki elemanı, çiftse ortadaki iki elemanın tam sayı ortalamasını (// 2) döndürsün. İlk satırda medyanı, ikinci satırda aritmetik ortalamanın kesinlikle üzerinde (x > ort) olan sayıların adedini yazdır.',
      inputSpec: '1 satır boşlukla ayrılmış tam sayılar',
      expectedOutput: '1. satır medyan (tam sayı), 2. satır ortalama üstündeki eleman sayısı',
      criteria: 'def medyan_bul fonksiyonu ve tek/çift durum (45p) · List comprehension ile veri/filtreleme (35p) · Doğru çıktı (20p)',
      starter: 'def medyan_bul(liste):\n  # Sırala ve tek/çift eleman sayısına göre medyanı döndür\n  pass\n\nveriler = [int(x) for x in input().split()]\n# Medyanı ve ortalama üstündeki eleman sayısını yazdır\n',
      solution: 'def medyan_bul(liste):\n  sirali = sorted(liste)\n  m = len(sirali)\n  orta = m // 2\n  if m % 2 == 1:\n    return sirali[orta]\n  return (sirali[orta - 1] + sirali[orta]) // 2\n\nveriler = [int(x) for x in input().split()]\nort = sum(veriler) / len(veriler)\nust_adet = len([x for x in veriler if x > ort])\nprint(medyan_bul(veriler))\nprint(ust_adet)\n',
      hints: [
        'sorted(liste) ile orijinal listeyi bozmadan sıralı bir kopya oluştur ve orta = len(sirali) // 2 indeksini hesapla.',
        'Eleman sayısı çiftse ortadaki iki eleman sirali[orta - 1] ve sirali[orta] olur; bunların toplamını // 2 ile böl.',
        'ort = sum(veriler) / len(veriler)\nust_adet = len([x for x in veriler if x > ort])\nprint(medyan_bul(veriler))\nprint(ust_adet)'
      ],
      tests: [
        { name: 'Görünür test (Tek elemanlı seri)', stdin: '10 40 20 50 30', expected: '30\n2', hidden: false },
        { name: 'Görünür test (Çift elemanlı seri)', stdin: '12 4 8 20', expected: '10\n2', hidden: false },
        { name: 'Gizli test (Aykırı değerli seri)', stdin: '5 15 25 35 100 10', expected: '20\n2', hidden: true }
      ]
    },

    // =========================================================================
    // HTML / CSS / JS GÖREVLERİ (9 Görev: 3 Başlangıç, 3 Orta, 3 İleri)
    // =========================================================================
    {
      id: 'html-v45-b1',
      lang: 'html',
      level: 'Başlangıç',
      mode: 'smart',
      topic: 'Semantik Kart ve Profil Tasarımı',
      title: 'Öğrenci Profil Kartı',
      desc: 'Hedef tasarımdaki gibi <article> içinde erişilebilir alt metinli avatar (<img>), <h1> ad-soyad, <p> kısa tanıtım ve <ul>/<li> beceri rozetleri barındıran, border-radius ve max-width ile duyarlı bir öğrenci profil kartı oluştur.',
      inputSpec: '<article>, <img alt="...">, <h1>, <p>, en az 3 <li> beceri etiketi ve CSS kart stilleri',
      expectedOutput: 'Ortalanmış, yuvarlatılmış, avatar ve beceri rozetleri içeren duyarlı profil kartı',
      criteria: 'Semantik <article> & başlık/metin (25p) · Erişilebilir <img alt> (25p) · Beceri listesi <li> (25p) · border-radius & max-width (25p)',
      targetHtml: '<style>body{margin:0;padding:24px;font:15px/1.5 system-ui,sans-serif;background:#eef2ff;color:#1e1b4b}.profil{max-width:340px;margin:0 auto;background:#fff;border:1px solid #c7d2fe;border-radius:18px;padding:22px;text-align:center;box-shadow:0 12px 28px rgba(79,70,229,.12)}.avatar{width:76px;height:76px;border-radius:50%;border:3px solid #6366f1;margin-bottom:10px}h1{margin:4px 0 6px;font-size:21px}p{margin:0 0 14px;color:#475569;font-size:14px}.rozetler{list-style:none;padding:0;margin:0;display:flex;flex-wrap:wrap;justify-content:center;gap:8px}.rozetler li{background:#eef2ff;color:#4338ca;padding:5px 12px;border-radius:999px;font-size:12px;font-weight:700}</style><article class="profil"><img class="avatar" src="data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 80 80\'><rect width=\'80\' height=\'80\' rx=\'40\' fill=\'%236366f1\'/><circle cx=\'40\' cy=\'30\' r=\'14\' fill=\'%23fff\'/><path d=\'M18 68c4-14 14-20 22-20s18 6 22 20\' fill=\'%23fff\'/></svg>" alt="Deniz Kaya profil avatarı"><h1>Deniz Kaya</h1><p>10-B Bilişim Kulübü üyesi · Web ve Python geliştirici adayı</p><ul class="rozetler"><li>HTML5</li><li>CSS3</li><li>Python</li></ul></article>',
      starter: '<style>\n  body { font-family: system-ui, sans-serif; padding: 20px; background: #eef2ff; }\n  .profil { background: #fff; padding: 18px; }\n</style>\n<div class="profil">\n  <img src="data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 80 80\'><rect width=\'80\' height=\'80\' rx=\'40\' fill=\'%236366f1\'/></svg>">\n  <h1></h1>\n  <p></p>\n  <ul>\n    <li>HTML5</li>\n  </ul>\n</div>\n',
      solution: '<style>\n  body { margin: 0; padding: 24px; font-family: system-ui, sans-serif; background: #eef2ff; color: #1e1b4b; }\n  .profil { max-width: 340px; margin: 0 auto; background: #fff; border: 1px solid #c7d2fe; border-radius: 18px; padding: 22px; text-align: center; }\n  .avatar { width: 76px; height: 76px; border-radius: 50%; }\n  .rozetler { list-style: none; padding: 0; display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }\n  .rozetler li { background: #eef2ff; color: #4338ca; padding: 5px 12px; border-radius: 999px; font-size: 12px; font-weight: 700; }\n</style>\n<article class="profil">\n  <img class="avatar" src="data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 80 80\'><rect width=\'80\' height=\'80\' rx=\'40\' fill=\'%236366f1\'/><circle cx=\'40\' cy=\'30\' r=\'14\' fill=\'%23fff\'/><path d=\'M18 68c4-14 14-20 22-20s18 6 22 20\' fill=\'%23fff\'/></svg>" alt="Deniz Kaya profil avatarı">\n  <h1>Deniz Kaya</h1>\n  <p>10-B Bilişim Kulübü üyesi, Web ve Python geliştirici adayı.</p>\n  <ul class="rozetler">\n    <li>HTML5</li>\n    <li>CSS3</li>\n    <li>Python</li>\n  </ul>\n</article>\n',
      hints: [
        'Dıştaki <div> kapsayıcısını semantik <article> etiketine çevir ve <img> etiketine açıklayıcı bir alt="..." niteliği ekle.',
        '<h1> içine ad-soyad, <p> içine tanıtım cümlesi yaz; <ul> listesinde en az 3 <li> beceri etiketi olsun.',
        '.profil kuralına max-width: 340px; ve border-radius: 18px; ekleyerek kartı duyarlı ve yuvarlatılmış hâle getir.'
      ],
      visualChecks(code) {
        const doc = new DOMParser().parseFromString(code, 'text/html');
        const hasArticle = !!doc.querySelector('article');
        const img = doc.querySelector('img');
        const hasAlt = Boolean(img && (img.getAttribute('alt') || '').trim().length >= 4);
        const h1 = (doc.querySelector('h1')?.textContent || '').trim();
        const p = (doc.querySelector('p')?.textContent || '').trim();
        const liCount = doc.querySelectorAll('ul li').length;
        const hasStyle = /border-radius\s*:/i.test(code) && /max-width\s*:/i.test(code);
        return [
          { name: 'Semantik <article> kapsayıcısı', ok: hasArticle, detail: hasArticle ? '<article> kapsayıcısı mevcut.' : 'Profil kartını <article> içine al.' },
          { name: 'Erişilebilir avatar (<img alt="...">)', ok: hasAlt, detail: hasAlt ? 'Avatar alt metni tanımlı.' : '<img> etiketine en az 4 karakterli alt="..." ekle.' },
          { name: 'Profil başlığı (<h1>) ve açıklama (<p>)', ok: h1.length >= 3 && p.length >= 10, detail: h1 && p ? 'Başlık ve tanıtım dolu.' : '<h1> ve <p> içine anlamlı profil bilgileri yaz.' },
          { name: 'En az 3 beceri rozeti (<ul><li>)', ok: liCount >= 3, detail: 'Bulunan beceri sayısı: ' + liCount },
          { name: 'Kart stili ve duyarlılık (border-radius + max-width)', ok: hasStyle, detail: hasStyle ? 'Köşe yuvarlaklığı ve max-width tanımlı.' : 'CSS içine border-radius ve max-width ekle.' }
        ];
      }
    },
    {
      id: 'html-v45-b2',
      lang: 'html',
      level: 'Başlangıç',
      mode: 'smart',
      topic: 'HTML Tablolar ve Erişilebilirlik',
      title: 'Haftalık Ders Programı Tablosu',
      desc: 'Erişilebilir bir haftalık ders programı tablosu oluştur. <table> içinde <caption> başlığı, <thead> içinde en az 3 adet <th scope="col"> sütun başlığı ve <tbody> içinde en az 3 ders satırı (<tr>) bulunsun. CSS ile border-collapse: collapse ve width: 100% uygula.',
      inputSpec: '<table>, <caption>, <thead> (<th scope="col">), <tbody> (>=3 <tr>), CSS tablo stilleri',
      expectedOutput: 'Okunaklı başlık satırlı, çizgili ve duyarlı haftalık ders programı tablosu',
      criteria: '<caption> & <thead>/<th scope="col"> (35p) · <tbody> en az 3 satır (25p) · border-collapse (20p) · Duyarlı genişlik (20p)',
      targetHtml: '<style>body{margin:0;padding:20px;font:14px/1.5 system-ui,sans-serif;background:#f8fafc;color:#0f172a}.wrap{max-width:560px;margin:0 auto;overflow-x:auto;background:#fff;border-radius:14px;padding:16px;box-shadow:0 8px 20px rgba(15,23,42,.08)}table{width:100%;border-collapse:collapse}caption{font-weight:800;font-size:17px;text-align:left;margin-bottom:10px;color:#1e293b}th,td{padding:10px 12px;border-bottom:1px solid #e2e8f0;text-align:left}thead th{background:#0f766e;color:#fff}tbody tr:nth-child(even){background:#f0fdfa}</style><div class="wrap"><table><caption>10-A Bilişim Ders Programı</caption><thead><tr><th scope="col">Gün</th><th scope="col">1. Ders</th><th scope="col">2. Ders</th></tr></thead><tbody><tr><td>Pazartesi</td><td>Python Programlama</td><td>Matematik</td></tr><tr><td>Çarşamba</td><td>Web Tasarımı</td><td>Veritabanı</td></tr><tr><td>Cuma</td><td>Robotik Kodlama</td><td>İngilizce</td></tr></tbody></table></div>',
      starter: '<style>\n  table { font-family: system-ui, sans-serif; }\n  td, th { padding: 8px; border: 1px solid #cbd5e1; }\n</style>\n<table>\n  <tr>\n    <th>Gün</th>\n    <th>Ders</th>\n  </tr>\n  <tr>\n    <td>Pazartesi</td>\n    <td>Python</td>\n  </tr>\n</table>\n',
      solution: '<style>\n  .wrap { max-width: 560px; margin: 0 auto; overflow-x: auto; }\n  table { width: 100%; border-collapse: collapse; font-family: system-ui, sans-serif; }\n  caption { font-weight: 700; text-align: left; margin-bottom: 8px; }\n  th, td { padding: 10px; border: 1px solid #cbd5e1; text-align: left; }\n  thead th { background: #0f766e; color: #fff; }\n</style>\n<div class="wrap">\n  <table>\n    <caption>10-A Bilişim Ders Programı</caption>\n    <thead>\n      <tr>\n        <th scope="col">Gün</th>\n        <th scope="col">1. Ders</th>\n        <th scope="col">2. Ders</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td>Pazartesi</td><td>Python</td><td>Matematik</td></tr>\n      <tr><td>Çarşamba</td><td>Web Tasarımı</td><td>Veritabanı</td></tr>\n      <tr><td>Cuma</td><td>Robotik</td><td>İngilizce</td></tr>\n    </tbody>\n  </table>\n</div>\n',
      hints: [
        '<table> içine açıklayıcı bir <caption> ekle; başlık satırını <thead>, veri satırlarını <tbody> içine ayır.',
        'Ekran okuyucu erişilebilirliği için başlık hücrelerine <th scope="col"> niteliği ver ve en az 3 sütun ile 3 veri satırı oluştur.',
        'CSS tarafında table { width: 100%; border-collapse: collapse; } ve kapsayıcıda overflow-x: auto; kullan.'
      ],
      visualChecks(code) {
        const doc = new DOMParser().parseFromString(code, 'text/html');
        const cap = (doc.querySelector('table caption')?.textContent || '').trim();
        const colHeaders = doc.querySelectorAll('thead th[scope="col"]').length;
        const bodyRows = doc.querySelectorAll('tbody tr').length;
        const hasCollapse = /border-collapse\s*:\s*collapse/i.test(code);
        const hasResponsive = /width\s*:\s*100%|overflow-x\s*:\s*auto/i.test(code);
        return [
          { name: 'Tablo başlığı (<caption>)', ok: cap.length >= 4, detail: cap ? 'Caption: ' + cap : '<table> içine <caption> başlığı ekle.' },
          { name: 'Erişilebilir <thead> ve 3+ <th scope="col">', ok: colHeaders >= 3, detail: 'Bulunan <th scope="col">: ' + colHeaders },
          { name: '<tbody> içinde en az 3 ders satırı', ok: bodyRows >= 3, detail: 'Bulunan <tbody> satırı: ' + bodyRows },
          { name: 'CSS border-collapse: collapse', ok: hasCollapse, detail: hasCollapse ? 'Kenarlıklar birleştirilmiş.' : 'table için border-collapse: collapse ekle.' },
          { name: 'Duyarlı genişlik (width: 100% / overflow-x)', ok: hasResponsive, detail: hasResponsive ? 'Duyarlı tablo genişliği mevcut.' : 'width: 100% veya overflow-x: auto ekle.' }
        ];
      }
    },
    {
      id: 'html-v45-b3',
      lang: 'html',
      level: 'Başlangıç',
      mode: 'smart',
      topic: 'Flexbox Navigasyon Çubuğu',
      title: 'Duyarlı Okul Navigasyon Çubuğu',
      desc: '<header> içinde okul/kulüp logosu ve <nav aria-label="..."> menüsü yer alan bir üst gezinti çubuğu tasarla. Menüde en az 4 adet <a> bağlantısı bulunsun; Flexbox (display: flex, justify-content: space-between, flex-wrap: wrap) ile dar ekranlarda taşmadan alt satıra geçsin.',
      inputSpec: '<header>, <nav aria-label>, en az 4 <a> bağlantısı, Flexbox & flex-wrap CSS kuralları',
      expectedOutput: 'Solda logo, sağda 4 bağlantılı, mobil uyumlu üst navigasyon çubuğu',
      criteria: 'Semantik <header> + <nav aria-label> (30p) · En az 4 bağlantı (20p) · Flexbox hizalama (25p) · Duyarlı flex-wrap (25p)',
      targetHtml: '<style>body{margin:0;padding:18px;font:15px/1.4 system-ui,sans-serif;background:#f1f5f9}.ust{max-width:720px;margin:0 auto;background:#1e293b;color:#fff;padding:14px 20px;border-radius:14px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px}.marka{font-weight:800;font-size:17px;color:#38bdf8;display:flex;align-items:center;gap:8px}nav{display:flex;flex-wrap:wrap;gap:10px}nav a{color:#e2e8f0;text-decoration:none;padding:6px 12px;border-radius:8px;font-weight:600;font-size:14px;background:rgba(255,255,255,.08)}nav a[aria-current="page"]{background:#0284c7;color:#fff}</style><header class="ust"><div class="marka"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#38bdf8"/><path d="M7 8l-3 4 3 4M17 8l3 4-3 4M13 7l-2 10" stroke="#0f172a" stroke-width="2" fill="none" stroke-linecap="round"/></svg><span>LittleCode Lisesi</span></div><nav aria-label="Ana menü"><a href="#anasayfa" aria-current="page">Ana Sayfa</a><a href="#dersler">Dersler</a><a href="#projeler">Projeler</a><a href="#iletisim">İletişim</a></nav></header>',
      starter: '<style>\n  .ust { background: #1e293b; color: #fff; padding: 12px; }\n  a { color: #fff; margin-right: 8px; }\n</style>\n<div class="ust">\n  <span>LittleCode Lisesi</span>\n  <div>\n    <a href="#anasayfa">Ana Sayfa</a>\n    <a href="#dersler">Dersler</a>\n  </div>\n</div>\n',
      solution: '<style>\n  .ust { max-width: 720px; margin: 0 auto; background: #1e293b; color: #fff; padding: 14px 20px; border-radius: 14px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; font-family: system-ui, sans-serif; }\n  nav { display: flex; flex-wrap: wrap; gap: 10px; }\n  nav a { color: #e2e8f0; text-decoration: none; padding: 6px 12px; border-radius: 8px; background: rgba(255,255,255,0.08); }\n</style>\n<header class="ust">\n  <strong>LittleCode Lisesi</strong>\n  <nav aria-label="Ana menü">\n    <a href="#anasayfa">Ana Sayfa</a>\n    <a href="#dersler">Dersler</a>\n    <a href="#projeler">Projeler</a>\n    <a href="#iletisim">İletişim</a>\n  </nav>\n</header>\n',
      hints: [
        'Dıştaki kapsayıcıyı <header>, bağlantı grubunu ise <nav aria-label="Ana menü"> olarak güncelle.',
        'Menüye en az 4 anlamlı <a> bağlantısı ekle (ör. Ana Sayfa, Dersler, Projeler, İletişim).',
        'CSS’de .ust için display: flex; justify-content: space-between; flex-wrap: wrap; gap: 12px; tanımla.'
      ],
      visualChecks(code) {
        const doc = new DOMParser().parseFromString(code, 'text/html');
        const hasHeaderNav = !!doc.querySelector('header nav');
        const nav = doc.querySelector('nav');
        const hasAria = Boolean(nav && (nav.getAttribute('aria-label') || '').trim().length >= 3);
        const linkCount = doc.querySelectorAll('nav a[href]').length;
        const hasFlex = /display\s*:\s*flex/i.test(code) && /justify-content\s*:/i.test(code);
        const hasWrap = /flex-wrap\s*:\s*wrap|@media/i.test(code);
        return [
          { name: 'Semantik <header> içinde <nav>', ok: hasHeaderNav, detail: hasHeaderNav ? '<header><nav> yapısı mevcut.' : '<header> içinde <nav> kullan.' },
          { name: 'Erişilebilir <nav aria-label="...">', ok: hasAria, detail: hasAria ? 'aria-label tanımlı.' : '<nav> etiketine aria-label ekle.' },
          { name: 'En az 4 menü bağlantısı (<a href>)', ok: linkCount >= 4, detail: 'Bulunan bağlantı sayısı: ' + linkCount },
          { name: 'Flexbox hizalama (display: flex + justify-content)', ok: hasFlex, detail: hasFlex ? 'Flexbox düzeni aktif.' : 'display: flex ve justify-content ekle.' },
          { name: 'Duyarlı taşma kontrolü (flex-wrap / @media)', ok: hasWrap, detail: hasWrap ? 'Duyarlı sarma kuralı var.' : 'flex-wrap: wrap veya @media kuralı ekle.' }
        ];
      }
    },
    {
      id: 'html-v45-m1',
      lang: 'html',
      level: 'Orta',
      mode: 'smart',
      topic: 'CSS Grid ile Paket Karşılaştırma',
      title: 'Kodlama Atölyesi Paket Karşılaştırma Grid’i',
      desc: 'CSS Grid (display: grid, repeat(auto-fit, minmax(...)), gap) kullanarak 3 adet <article> paket kartı oluştur. Her kartta <h2> paket adı, fiyat metni ve <button> bulunsun; önerilen kart belirgin stil (box-shadow/border) ve aria-label ile vurgulansın.',
      inputSpec: 'CSS Grid kapsayıcısı, 3 <article> (<h2> + fiyat + <button>), vurgulanan önerilen kart',
      expectedOutput: 'Masaüstünde 3 sütun, mobilde alt alta dizilen vurgulu paket karşılaştırma alanı',
      criteria: 'CSS Grid & gap (25p) · 3 <article> + <h2> + <button> (30p) · Duyarlı auto-fit/minmax (25p) · Öne çıkan kart vurgusu & erişilebilirlik (20p)',
      targetHtml: '<style>body{margin:0;padding:22px;font:14px/1.5 system-ui,sans-serif;background:#f5f3ff;color:#1e1b4b}.paketler{max-width:740px;margin:0 auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:16px}.kart{background:#fff;border:1px solid #ddd6fe;border-radius:16px;padding:18px;display:flex;flex-direction:column;gap:10px}.kart.onerilen{border:2px solid #6d28d9;box-shadow:0 14px 28px rgba(109,40,217,.16)}.rozet{align-self:flex-start;background:#ede9fe;color:#6d28d9;padding:3px 10px;border-radius:999px;font-size:11px;font-weight:800}h2{margin:0;font-size:18px}.fiyat{font-size:24px;font-weight:800;color:#4c1d95}ul{margin:0;padding-left:18px;color:#475569;flex:1}button{padding:10px 14px;border:0;border-radius:10px;background:#6d28d9;color:#fff;font-weight:700;cursor:pointer}</style><section class="paketler" aria-label="Atölye paketleri"><article class="kart"><h2>Temel</h2><div class="fiyat">Ücretsiz</div><ul><li>Haftada 2 ders</li><li>Python temelleri</li></ul><button type="button">Başla</button></article><article class="kart onerilen" aria-label="Önerilen Standart Paket"><span class="rozet">ÖNERİLEN</span><h2>Standart</h2><div class="fiyat">150 TL</div><ul><li>Haftada 4 ders</li><li>Web + Python proje</li></ul><button type="button">Seç</button></article><article class="kart"><h2>Takım</h2><div class="fiyat">280 TL</div><ul><li>Mentorluk desteği</li><li>Yarışma hazırlığı</li></ul><button type="button">İncele</button></article></section>',
      starter: '<style>\n  .paketler { padding: 16px; }\n  .kart { background: #fff; padding: 14px; border: 1px solid #ddd; }\n</style>\n<section class="paketler">\n  <article class="kart">\n    <h2>Temel</h2>\n    <p>Ücretsiz</p>\n  </article>\n</section>\n',
      solution: '<style>\n  .paketler { max-width: 740px; margin: 0 auto; display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 16px; font-family: system-ui, sans-serif; }\n  .kart { background: #fff; border: 1px solid #ddd6fe; border-radius: 16px; padding: 18px; }\n  .onerilen { border: 2px solid #6d28d9; box-shadow: 0 12px 24px rgba(109,40,217,0.16); }\n  button { width: 100%; padding: 10px; border: 0; border-radius: 10px; background: #6d28d9; color: #fff; font-weight: 700; }\n</style>\n<section class="paketler" aria-label="Atölye paketleri">\n  <article class="kart"><h2>Temel</h2><p>Ücretsiz</p><button type="button">Başla</button></article>\n  <article class="kart onerilen" aria-label="Önerilen Standart Paket"><h2>Standart</h2><p>150 TL</p><button type="button">Seç</button></article>\n  <article class="kart"><h2>Takım</h2><p>280 TL</p><button type="button">İncele</button></article>\n</section>\n',
      hints: [
        'Kapsayıcıda CSS Grid ve esnek sütun genişliği kullanarak ekran daraldıkça kartların alt satıra otomatik inmesini sağla.',
        '.paketler için display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 16px; yaz ve 3 <article> kartı ekle.',
        'Ortadaki karta özel vurgu sınıfı (box-shadow ve kalın border) ile kapsayıcıya/karta aria-label ekle.'
      ],
      visualChecks(code) {
        const doc = new DOMParser().parseFromString(code, 'text/html');
        const hasGrid = /display\s*:\s*grid/i.test(code) && /\bgap\s*:/i.test(code);
        const articles = doc.querySelectorAll('article').length;
        const headings = doc.querySelectorAll('article h2').length;
        const buttons = doc.querySelectorAll('article button').length;
        const hasResponsive = /auto-fit|auto-fill|minmax\(|@media/i.test(code);
        const hasHighlightAndAria = /box-shadow\s*:/i.test(code) && !!doc.querySelector('[aria-label]');
        return [
          { name: 'CSS Grid ve gap düzeni', ok: hasGrid, detail: hasGrid ? 'display: grid ve gap tanımlı.' : 'display: grid ve gap ekle.' },
          { name: '3 adet <article> ve <h2> başlığı', ok: articles >= 3 && headings >= 3, detail: 'Kart: ' + articles + ', Başlık: ' + headings },
          { name: 'Her kartta <button> eylem düğmesi', ok: buttons >= 3, detail: 'Kart içi düğme sayısı: ' + buttons },
          { name: 'Duyarlı sütun kuralı (auto-fit/minmax veya @media)', ok: hasResponsive, detail: hasResponsive ? 'Responsive grid kuralı var.' : 'repeat(auto-fit, minmax(...)) veya @media kullan.' },
          { name: 'Vurgu gölgesi (box-shadow) ve aria-label', ok: hasHighlightAndAria, detail: hasHighlightAndAria ? 'Öne çıkan kart ve erişilebilirlik etiketi mevcut.' : 'box-shadow ve aria-label ekle.' }
        ];
      }
    },
    {
      id: 'html-v45-m2',
      lang: 'html',
      level: 'Orta',
      mode: 'smart',
      topic: 'Etkileşimli Semantik HTML (<details>)',
      title: 'Sıkça Sorulan Sorular (SSS) Akordeonu',
      desc: 'JavaScript kullanmadan yerel HTML <details> ve <summary> etiketleriyle en az 3 soru-cevap öğesinden oluşan bir SSS akordeonu oluştur. Bölümü <section aria-labelledby="..."> veya <main> içine al, her <details> içinde <summary> ve açıklayıcı <p> bulunsun; CSS ile max-width ve border-radius uygula.',
      inputSpec: '<section aria-labelledby> / <main>, başlık, >=3 <details> (<summary> + <p>), duyarlı kart stili',
      expectedOutput: 'Tıklanınca açılıp kapanan 3 maddelik erişilebilir SSS akordeonu',
      criteria: 'Semantik kapsayıcı & aria-labelledby (25p) · 3+ <details> ve <summary> (30p) · Cevap paragrafları (20p) · CSS görünüm & duyarlılık (25p)',
      targetHtml: '<style>body{margin:0;padding:22px;font:15px/1.55 system-ui,sans-serif;background:#ecfeff;color:#164e63}.sss{max-width:560px;margin:0 auto;background:#fff;border-radius:18px;padding:22px;box-shadow:0 10px 24px rgba(8,145,178,.12)}h1{margin:0 0 14px;font-size:21px}details{border:1px solid #bae6fd;border-radius:12px;padding:12px 14px;margin-bottom:10px;background:#f8fafc}details[open]{background:#f0f9ff;border-color:#0284c7}summary{font-weight:700;cursor:pointer;color:#0c4a6e}details p{margin:8px 0 0;color:#334155;font-size:14px}</style><section class="sss" aria-labelledby="sss-baslik"><h1 id="sss-baslik">Sıkça Sorulan Sorular</h1><details open><summary>Kodlama kulübüne kimler katılabilir?</summary><p>Tüm sınıf düzeylerinden programlamaya ilgi duyan öğrenciler katılabilir.</p></details><details><summary>Kendi bilgisayarımı getirmem gerekir mi?</summary><p>Hayır, bilişim laboratuvarındaki bilgisayarlar tüm öğrenciler için hazırdır.</p></details><details><summary>Dönem sonunda sertifika veriliyor mu?</summary><p>Projesini tamamlayan tüm öğrencilere okul içi katılım belgesi verilir.</p></details></section>',
      starter: '<style>\n  .sss { background: #fff; padding: 16px; }\n</style>\n<div class="sss">\n  <h1>Sıkça Sorulan Sorular</h1>\n  <details>\n    <summary>Soru 1</summary>\n  </details>\n</div>\n',
      solution: '<style>\n  .sss { max-width: 560px; margin: 0 auto; background: #fff; border-radius: 18px; padding: 22px; font-family: system-ui, sans-serif; }\n  details { border: 1px solid #bae6fd; border-radius: 12px; padding: 12px 14px; margin-bottom: 10px; }\n  summary { font-weight: 700; cursor: pointer; }\n</style>\n<section class="sss" aria-labelledby="sss-baslik">\n  <h1 id="sss-baslik">Sıkça Sorulan Sorular</h1>\n  <details open>\n    <summary>Kodlama kulübüne kimler katılabilir?</summary>\n    <p>Tüm sınıf düzeylerinden ilgi duyan öğrenciler katılabilir.</p>\n  </details>\n  <details>\n    <summary>Kendi bilgisayarım gerekli mi?</summary>\n    <p>Bilişim laboratuvarındaki bilgisayarlar kullanımınıza hazırdır.</p>\n  </details>\n  <details>\n    <summary>Dönem sonu proje sergisi var mı?</summary>\n    <p>Evet, Haziran ayında tüm öğrenci projeleri sergilenir.</p>\n  </details>\n</section>\n',
      hints: [
        'Kapsayıcıyı <section class="sss" aria-labelledby="sss-baslik"> yap ve <h1> etiketine id="sss-baslik" ver.',
        'En az 3 adet <details> bloğu ekle; her birinin içinde <summary> soru başlığı ve <p> cevap metni bulunsun.',
        'CSS’de max-width ve border-radius tanımlayarak akordeonu düzenli ve duyarlı hâle getir.'
      ],
      visualChecks(code) {
        const doc = new DOMParser().parseFromString(code, 'text/html');
        const hasSemantic = !!doc.querySelector('section, main');
        const hasAria = !!doc.querySelector('[aria-labelledby], [aria-label]');
        const detailsList = Array.from(doc.querySelectorAll('details'));
        const validItems = detailsList.filter(d => (d.querySelector('summary')?.textContent || '').trim().length >= 5 && (d.querySelector('p')?.textContent || '').trim().length >= 10).length;
        const hasStyle = /border-radius\s*:/i.test(code) && /max-width\s*:/i.test(code);
        return [
          { name: 'Semantik kapsayıcı (<section>/<main>)', ok: hasSemantic, detail: hasSemantic ? 'Uygun kapsayıcı bulundu.' : '<div> yerine <section> veya <main> kullan.' },
          { name: 'Erişilebilir bölge etiketi (aria-labelledby/label)', ok: hasAria, detail: hasAria ? 'ARIA etiket bağlantısı mevcut.' : 'aria-labelledby veya aria-label ekle.' },
          { name: 'En az 3 <details> öğesi', ok: detailsList.length >= 3, detail: 'Bulunan <details> sayısı: ' + detailsList.length },
          { name: 'Her <details> içinde dolu <summary> ve <p>', ok: validItems >= 3, detail: 'Eksiksiz soru-cevap sayısı: ' + validItems + ' / 3' },
          { name: 'CSS border-radius ve duyarlı max-width', ok: hasStyle, detail: hasStyle ? 'Stil ve duyarlılık kuralları tamam.' : 'border-radius ve max-width ekle.' }
        ];
      }
    },
    {
      id: 'html-v45-m3',
      lang: 'html',
      level: 'Orta',
      mode: 'smart',
      topic: 'Duyarlı Görsel Galeri ve Semantik Figure',
      title: 'Duyarlı Bilim Sergisi Fotoğraf Galerisi',
      desc: 'CSS Grid (repeat(auto-fit, minmax(...)) ve gap) kullanarak en az 3 adet <figure> kartından oluşan bir sergi galerisi oluştur. Her <figure> içinde açıklayıcı alt niteliğine sahip <img> (inline SVG veri URI) ve <figcaption> etiketi yer alsın; görseller width: 100% ile kartına taşmadan sığsın.',
      inputSpec: 'CSS Grid galeri, en az 3 <figure> (<img alt="..."> + <figcaption>), duyarlı görsel CSS',
      expectedOutput: 'Duyarlı ızgara üzerinde açıklamalı ve erişilebilir 3 görselli bilim sergisi galerisi',
      criteria: '3+ <figure> & <figcaption> (30p) · Tüm <img> öğelerinde alt niteliği (25p) · CSS Grid & gap (25p) · Duyarlı kolon ve görsel ölçüsü (20p)',
      targetHtml: '<style>body{margin:0;padding:20px;font:14px/1.45 system-ui,sans-serif;background:#fff7ed;color:#431407}.galeri{max-width:740px;margin:0 auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:16px}figure{margin:0;background:#fff;border:1px solid #fed7aa;border-radius:14px;overflow:hidden;box-shadow:0 8px 18px rgba(194,65,12,.1)}figure img{display:block;width:100%;height:120px;object-fit:cover}figcaption{padding:10px 12px;font-weight:700;font-size:13px;color:#7c2d12}</style><section class="galeri" aria-label="Bilim sergisi galerisi"><figure><img src="data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 240 120\'><rect width=\'240\' height=\'120\' fill=\'%23fb923c\'/><circle cx=\'120\' cy=\'60\' r=\'34\' fill=\'%23fff7ed\'/><rect x=\'105\' y=\'45\' width=\'30\' height=\'30\' rx=\'6\' fill=\'%23ea580c\'/></svg>" alt="Çizgi izleyen robot prototipi"><figcaption>Çizgi İzleyen Robot</figcaption></figure><figure><img src="data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 240 120\'><rect width=\'240\' height=\'120\' fill=\'%2338bdf8\'/><polygon points=\'120,22 165,96 75,96\' fill=\'%23f0f9ff\'/></svg>" alt="Güneş enerjili mini istasyon"><figcaption>Güneş Enerjisi İstasyonu</figcaption></figure><figure><img src="data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 240 120\'><rect width=\'240\' height=\'120\' fill=\'%2334d399\'/><circle cx=\'88\' cy=\'60\' r=\'24\' fill=\'%23ecfdf5\'/><circle cx=\'152\' cy=\'60\' r=\'24\' fill=\'%23059669\'/></svg>" alt="Akıllı sera nem sensörü düzeneği"><figcaption>Akıllı Sera Sensörü</figcaption></figure></section>',
      starter: '<style>\n  .galeri { padding: 12px; }\n</style>\n<section class="galeri">\n  <div>\n    <img src="data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 200 100\'><rect width=\'200\' height=\'100\' fill=\'%23fb923c\'/></svg>">\n  </div>\n</section>\n',
      solution: '<style>\n  .galeri { max-width: 740px; margin: 0 auto; display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 16px; font-family: system-ui, sans-serif; }\n  figure { margin: 0; background: #fff; border: 1px solid #fed7aa; border-radius: 14px; overflow: hidden; }\n  figure img { display: block; width: 100%; height: 120px; object-fit: cover; }\n  figcaption { padding: 10px 12px; font-weight: 700; }\n</style>\n<section class="galeri" aria-label="Bilim sergisi galerisi">\n  <figure>\n    <img src="data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 240 120\'><rect width=\'240\' height=\'120\' fill=\'%23fb923c\'/></svg>" alt="Çizgi izleyen robot prototipi">\n    <figcaption>Çizgi İzleyen Robot</figcaption>\n  </figure>\n  <figure>\n    <img src="data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 240 120\'><rect width=\'240\' height=\'120\' fill=\'%2338bdf8\'/></svg>" alt="Güneş enerjili mini istasyon">\n    <figcaption>Güneş Enerjisi İstasyonu</figcaption>\n  </figure>\n  <figure>\n    <img src="data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 240 120\'><rect width=\'240\' height=\'120\' fill=\'%2334d399\'/></svg>" alt="Akıllı sera nem sensörü düzeneği">\n    <figcaption>Akıllı Sera Sensörü</figcaption>\n  </figure>\n</section>\n',
      hints: [
        'Her görseli <figure> içine al, altına <figcaption> açıklaması ekle ve <img> etiketlerine mutlaka açıklayıcı alt="..." yaz.',
        '.galeri kapsayıcısına display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 16px; uygula.',
        'Görsellerin taşmaması için figure img { width: 100%; object-fit: cover; } kuralını ekle.'
      ],
      visualChecks(code) {
        const doc = new DOMParser().parseFromString(code, 'text/html');
        const figures = doc.querySelectorAll('figure').length;
        const captions = Array.from(doc.querySelectorAll('figure figcaption')).filter(c => c.textContent.trim().length >= 4).length;
        const imgs = Array.from(doc.querySelectorAll('figure img'));
        const altOk = imgs.length >= 3 && imgs.every(im => (im.getAttribute('alt') || '').trim().length >= 4);
        const hasGrid = /display\s*:\s*(grid|flex)/i.test(code) && /\bgap\s*:/i.test(code);
        const hasResp = /(auto-fit|auto-fill|minmax\(|@media)/i.test(code) && /(width\s*:\s*100%|max-width\s*:\s*100%)/i.test(code);
        return [
          { name: 'En az 3 semantik <figure> kartı', ok: figures >= 3, detail: 'Bulunan <figure> sayısı: ' + figures },
          { name: 'Her kartta dolu <figcaption>', ok: captions >= 3, detail: 'Dolu <figcaption> sayısı: ' + captions },
          { name: 'Tüm görsellerde erişilebilir alt="..."', ok: altOk, detail: altOk ? 'Tüm görsellerin alt açıklaması var.' : 'En az 3 <img> ekle ve her birine alt="..." yaz.' },
          { name: 'Grid/Flex düzeni ve gap boşluğu', ok: hasGrid, detail: hasGrid ? 'Düzen ve gap tanımlı.' : 'display: grid ve gap ekle.' },
          { name: 'Duyarlı kolon ve görsel genişliği', ok: hasResp, detail: hasResp ? 'Duyarlı galeri kuralları hazır.' : 'minmax/auto-fit ve img için width: 100% ekle.' }
        ];
      }
    },
    {
      id: 'html-v45-i1',
      lang: 'html',
      level: 'İleri',
      mode: 'smart',
      topic: 'Erişilebilir Form ve Doğrulama',
      title: 'Erişilebilir Okul Geri Bildirim Formu',
      desc: '<form> içinde <fieldset> ve <legend> ile gruplanmış; <label for> ↔ id eşleşmesine sahip en az 3 alan (input, select, textarea), required doğrulaması, aria-describedby yardım metni ve <button type="submit"> bulunan duyarlı bir geri bildirim formu oluştur.',
      inputSpec: '<form>, <fieldset>/<legend>, 3 eşleşen label/alan, required, aria-describedby, submit düğmesi',
      expectedOutput: 'Ekran okuyucu uyumlu, gruplanmış ve doğrulamalı öğrenci geri bildirim formu',
      criteria: '<fieldset> + <legend> (20p) · 3 eşleşen label-alan (25p) · required + submit (20p) · aria-describedby (15p) · Duyarlı CSS (20p)',
      targetHtml: '<style>body{margin:0;padding:22px;font:14px/1.5 system-ui,sans-serif;background:#f0fdf4;color:#14532d}form{max-width:460px;margin:0 auto;background:#fff;border:1px solid #bbf7d0;border-radius:16px;padding:20px;box-shadow:0 10px 24px rgba(21,128,61,.1)}fieldset{border:0;margin:0;padding:0;display:grid;gap:12px}legend{font-size:19px;font-weight:800;margin-bottom:8px;color:#166534}.alan{display:grid;gap:4px}label{font-weight:700;font-size:13px}input,select,textarea{width:100%;box-sizing:border-box;padding:9px 11px;border:1px solid #86efac;border-radius:10px;font:inherit}.ipucu{font-size:12px;color:#475569}button{width:100%;padding:11px;border:0;border-radius:10px;background:#15803d;color:#fff;font-weight:700;font-size:15px;cursor:pointer}</style><form><fieldset><legend>Ders Geri Bildirim Formu</legend><div class="alan"><label for="ad">Ad Soyad</label><input id="ad" type="text" required placeholder="Ada Yılmaz"></div><div class="alan"><label for="konu">Konu Başlığı</label><select id="konu" required><option value="">Seçiniz</option><option value="lab">Laboratuvar</option><option value="icerik">Ders İçeriği</option></select></div><div class="alan"><label for="mesaj">Görüşünüz</label><textarea id="mesaj" rows="3" required aria-describedby="mesaj-ipucu" placeholder="Önerinizi yazın..."></textarea><span id="mesaj-ipucu" class="ipucu">En az bir cümleyle açıklayınız.</span></div><button type="submit">Gönder</button></fieldset></form>',
      starter: '<style>\n  form { background: #fff; padding: 16px; }\n</style>\n<form>\n  <input type="text" placeholder="Ad Soyad">\n  <button>Gönder</button>\n</form>\n',
      solution: '<style>\n  form { max-width: 460px; margin: 0 auto; background: #fff; border: 1px solid #bbf7d0; border-radius: 16px; padding: 20px; font-family: system-ui, sans-serif; }\n  fieldset { border: 0; padding: 0; display: grid; gap: 12px; }\n  legend { font-size: 18px; font-weight: 800; margin-bottom: 6px; }\n  input, select, textarea { width: 100%; box-sizing: border-box; padding: 9px; border: 1px solid #86efac; border-radius: 10px; }\n  button { width: 100%; padding: 11px; border: 0; border-radius: 10px; background: #15803d; color: #fff; font-weight: 700; }\n</style>\n<form>\n  <fieldset>\n    <legend>Ders Geri Bildirim Formu</legend>\n    <label for="ad">Ad Soyad</label>\n    <input id="ad" type="text" required>\n    <label for="konu">Konu Başlığı</label>\n    <select id="konu" required>\n      <option value="lab">Laboratuvar</option>\n      <option value="icerik">Ders İçeriği</option>\n    </select>\n    <label for="mesaj">Görüşünüz</label>\n    <textarea id="mesaj" rows="3" required aria-describedby="mesaj-ipucu"></textarea>\n    <small id="mesaj-ipucu">Önerinizi kısaca açıklayınız.</small>\n    <button type="submit">Gönder</button>\n  </fieldset>\n</form>\n',
      hints: [
        'Form alanlarını <fieldset> içine al ve en üste açıklayıcı bir <legend> başlığı ekle.',
        '<input>, <select> ve <textarea> alanlarının her biri için eşleşen <label for="..."> + id="..." bağı kur ve required ekle.',
        'Bir alana aria-describedby="mesaj-ipucu" bağlayıp aynı id’li yardım metni ekle; düğmeyi type="submit" yap ve CSS’de max-width + width: 100% kullan.'
      ],
      visualChecks(code) {
        const doc = new DOMParser().parseFromString(code, 'text/html');
        const hasFieldset = Boolean(doc.querySelector('form fieldset legend')?.textContent.trim().length >= 3);
        const labels = Array.from(doc.querySelectorAll('form label[for]'));
        const matched = labels.filter(l => {
          const target = doc.getElementById(l.getAttribute('for'));
          return target && /^(INPUT|SELECT|TEXTAREA)$/.test(target.tagName);
        }).length;
        const hasRequiredSubmit = Boolean(doc.querySelector('form [required]') && doc.querySelector('form button[type="submit"]'));
        const descEl = doc.querySelector('[aria-describedby]');
        const hasDescribedBy = Boolean(descEl && doc.getElementById(descEl.getAttribute('aria-describedby')));
        const hasResponsiveCss = /max-width\s*:/i.test(code) && /width\s*:\s*100%/i.test(code) && /border-radius\s*:/i.test(code);
        return [
          { name: '<form> içinde <fieldset> ve <legend>', ok: hasFieldset, detail: hasFieldset ? 'Form grubu ve başlığı mevcut.' : '<form> içinde <fieldset> ve <legend> kullan.' },
          { name: 'En az 3 eşleşen <label for> ↔ alan', ok: matched >= 3, detail: 'Eşleşen label-alan sayısı: ' + matched + ' / 3' },
          { name: 'required doğrulaması ve submit düğmesi', ok: hasRequiredSubmit, detail: hasRequiredSubmit ? 'Doğrulama ve submit hazır.' : 'required niteliği ve button[type="submit"] ekle.' },
          { name: 'Erişilebilir aria-describedby yardımı', ok: hasDescribedBy, detail: hasDescribedBy ? 'Yardım metni alanı bağlı.' : 'aria-describedby ile eşleşen id’li yardım metni ekle.' },
          { name: 'Duyarlı form stili (max-width, width: 100%, border-radius)', ok: hasResponsiveCss, detail: hasResponsiveCss ? 'Duyarlı form stilleri tam.' : 'max-width, width: 100% ve border-radius tanımla.' }
        ];
      }
    },
    {
      id: 'html-v45-i2',
      lang: 'html',
      level: 'İleri',
      mode: 'smart',
      topic: 'CSS Grid Dashboard Düzeni',
      title: 'Bilişim Kulübü Dashboard Özeti',
      desc: '<main> içinde üst bölümde 4 metrik kartı (<article>) barındıran CSS Grid ve alt bölümde <section> + <aside> iki sütunlu özet alanı bulunan modern bir dashboard tasarla. @media sorgusu veya repeat(auto-fit, minmax(...)) ile mobil uyum sağla ve bölgelere aria-label ekle.',
      inputSpec: '<main>, 4 <article> KPI kartı, <section> + <aside>, CSS Grid + @media/auto-fit',
      expectedOutput: '4 özet KPI kartı ve 2 sütunlu etkinlik/duyuru panelinden oluşan duyarlı dashboard',
      criteria: 'Semantik <main>/<section>/<aside> (20p) · 4 KPI <article> kartı (25p) · CSS Grid + gap (20p) · aria-label erişilebilirliği (15p) · Duyarlı kural (20p)',
      targetHtml: '<style>body{margin:0;padding:20px;font:14px/1.45 system-ui,sans-serif;background:#0f172a;color:#f8fafc}.dash{max-width:780px;margin:0 auto;display:grid;gap:16px}.kpi-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:12px}.kpi{background:#1e293b;border:1px solid #334155;border-radius:14px;padding:14px}.kpi h2{margin:0 0 6px;font-size:12px;color:#94a3b8;text-transform:uppercase}.kpi strong{font-size:24px;color:#38bdf8}.alt{display:grid;grid-template-columns:2fr 1fr;gap:14px}section,aside{background:#1e293b;border:1px solid #334155;border-radius:14px;padding:16px}h3{margin:0 0 8px;font-size:15px}p{margin:0;color:#cbd5e1}@media(max-width:600px){.alt{grid-template-columns:1fr}}</style><main class="dash" aria-label="Kulüp gösterge paneli"><div class="kpi-grid"><article class="kpi"><h2>Aktif Üye</h2><strong>48</strong></article><article class="kpi"><h2>Tamamlanan Proje</h2><strong>19</strong></article><article class="kpi"><h2>Haftalık Saat</h2><strong>12</strong></article><article class="kpi"><h2>Başarı Puanı</h2><strong>94%</strong></article></div><div class="alt"><section aria-label="Son etkinlikler"><h3>Son Etkinlikler</h3><p>Web Tasarımı Atölyesi ve Python Veri Analizi oturumları tamamlandı.</p></section><aside aria-label="Yaklaşan duyuru"><h3>Duyuru</h3><p>Cuma 15:00’te demo sunumları başlıyor.</p></aside></div></main>',
      starter: '<style>\n  .dash { padding: 16px; background: #0f172a; color: #fff; }\n</style>\n<div class="dash">\n  <article><h2>Aktif Üye</h2><strong>48</strong></article>\n  <article><h2>Proje</h2><strong>19</strong></article>\n</div>\n',
      solution: '<style>\n  .dash { max-width: 780px; margin: 0 auto; display: grid; gap: 16px; font-family: system-ui, sans-serif; color: #f8fafc; background: #0f172a; padding: 18px; border-radius: 16px; }\n  .kpi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(145px, 1fr)); gap: 12px; }\n  .kpi { background: #1e293b; border: 1px solid #334155; border-radius: 14px; padding: 14px; }\n  .alt { display: grid; grid-template-columns: 2fr 1fr; gap: 14px; }\n  section, aside { background: #1e293b; border-radius: 14px; padding: 14px; }\n  @media (max-width: 600px) { .alt { grid-template-columns: 1fr; } }\n</style>\n<main class="dash" aria-label="Kulüp gösterge paneli">\n  <div class="kpi-grid">\n    <article class="kpi"><h2>Aktif Üye</h2><strong>48</strong></article>\n    <article class="kpi"><h2>Proje</h2><strong>19</strong></article>\n    <article class="kpi"><h2>Haftalık Saat</h2><strong>12</strong></article>\n    <article class="kpi"><h2>Başarı</h2><strong>94%</strong></article>\n  </div>\n  <div class="alt">\n    <section aria-label="Son etkinlikler"><h3>Son Etkinlikler</h3><p>Web ve Python atölyeleri tamamlandı.</p></section>\n    <aside aria-label="Duyuru"><h3>Duyuru</h3><p>Cuma 15:00 demo sunumu var.</p></aside>\n  </div>\n</main>\n',
      hints: [
        'Kök kapsayıcıyı <main aria-label="..."> yap, içine 4 adet <article> KPI kartı ile alt kısımda <section> ve <aside> ekle.',
        'Hem KPI kartları hem alt panel için display: grid; grid-template-columns: ...; gap: ...; kurallarını tanımla.',
        'Mobil ekranlar için @media (max-width: 600px) { .alt { grid-template-columns: 1fr; } } ve kartlarda auto-fit/minmax kullan.'
      ],
      visualChecks(code) {
        const doc = new DOMParser().parseFromString(code, 'text/html');
        const hasLandmarks = Boolean(doc.querySelector('main') && doc.querySelector('section') && doc.querySelector('aside'));
        const kpis = Array.from(doc.querySelectorAll('article')).filter(a => a.textContent.trim().length >= 4).length;
        const hasGrid = /display\s*:\s*grid/i.test(code) && /grid-template-columns\s*:/i.test(code) && /\bgap\s*:/i.test(code);
        const hasAria = doc.querySelectorAll('[aria-label], [aria-labelledby]').length >= 2;
        const hasResp = /@media/i.test(code) || /auto-fit|auto-fill|minmax\(/i.test(code);
        return [
          { name: 'Semantik <main>, <section> ve <aside>', ok: hasLandmarks, detail: hasLandmarks ? 'Tüm dashboard bölgeleri tanımlı.' : '<main>, <section> ve <aside> kullan.' },
          { name: 'En az 4 metrik (<article>) kartı', ok: kpis >= 4, detail: 'Bulunan metrik kartı: ' + kpis + ' / 4' },
          { name: 'CSS Grid (grid-template-columns + gap)', ok: hasGrid, detail: hasGrid ? 'Grid kolonları ve boşlukları tanımlı.' : 'display: grid, grid-template-columns ve gap ekle.' },
          { name: 'Erişilebilir bölge etiketleri (2+ aria-label)', ok: hasAria, detail: hasAria ? 'ARIA etiketleri mevcut.' : 'En az 2 bölgeye aria-label ekle.' },
          { name: 'Duyarlı yerleşim (@media veya auto-fit)', ok: hasResp, detail: hasResp ? 'Mobil uyum kuralı mevcut.' : '@media veya repeat(auto-fit, minmax(...)) ekle.' }
        ];
      }
    },
    {
      id: 'html-v45-i3',
      lang: 'html',
      level: 'İleri',
      mode: 'smart',
      topic: 'Etkileşimli Sekme ve Sayaç Bileşeni',
      title: 'Erişilebilir Sekmeli Odak Sayacı',
      desc: 'ARIA rollerine sahip (role="tablist", en az 2 role="tab", role="tabpanel") bir sekme bileşeni ile içinde çalışan bir çalışma turu sayacı (+1 ve Sıfırla düğmeleri, aria-live="polite" sonuç alanı) geliştir. <script> içinde addEventListener ile hem sekme geçişini hem sayacı çalışır hâle getir.',
      inputSpec: 'role="tablist"/tab/tabpanel, aria-live="polite", >=4 button, <script> etkileşimi, duyarlı CSS',
      expectedOutput: 'Sekmeler arasında geçiş yapan ve canlı güncellenen erişilebilir çalışma sayacı',
      criteria: 'ARIA sekme rolleri (25p) · aria-live canlı sayaç alanı (20p) · 4+ etkileşimli düğme (15p) · JS addEventListener mantığı (25p) · Duyarlı kart CSS (15p)',
      targetHtml: '<style>body{margin:0;padding:22px;font:15px/1.5 system-ui,sans-serif;background:#fdf4ff;color:#3b0764}.kutu{max-width:420px;margin:0 auto;background:#fff;border:1px solid #f0abfc;border-radius:18px;padding:20px;box-shadow:0 10px 24px rgba(162,28,175,.12)}.sekmeler{display:flex;gap:8px;margin-bottom:14px}.sekmeler button{flex:1;padding:9px 12px;border:1px solid #e879f9;border-radius:10px;background:#fae8ff;color:#701a75;font-weight:700;cursor:pointer}.sekmeler button[aria-selected="true"]{background:#a21caf;color:#fff;border-color:#a21caf}.panel{padding:12px;background:#fdf4ff;border-radius:12px}.deger{font-size:28px;font-weight:800;margin:8px 0}.eylem{display:flex;gap:8px}.eylem button{flex:1;padding:10px;border:0;border-radius:10px;background:#86198f;color:#fff;font-weight:700;cursor:pointer}</style><section class="kutu"><div class="sekmeler" role="tablist" aria-label="Çalışma sekmeleri"><button type="button" role="tab" aria-selected="true">Sayaç</button><button type="button" role="tab" aria-selected="false">Hedef</button></div><div class="panel" role="tabpanel"><div class="deger" aria-live="polite">Tur: 3</div><div class="eylem"><button type="button">+1 Tur</button><button type="button">Sıfırla</button></div></div></section>',
      starter: '<style>\n  .kutu { background: #fff; padding: 16px; }\n</style>\n<section class="kutu">\n  <div>\n    <button type="button">Sayaç</button>\n    <button type="button">Hedef</button>\n  </div>\n  <div id="cikti">Tur: 0</div>\n</section>\n',
      solution: '<style>\n  .kutu { max-width: 420px; margin: 0 auto; background: #fff; border: 1px solid #f0abfc; border-radius: 18px; padding: 20px; font-family: system-ui, sans-serif; }\n  .sekmeler { display: flex; gap: 8px; margin-bottom: 12px; }\n  .sekmeler button { flex: 1; padding: 9px; border-radius: 10px; border: 1px solid #d946ef; background: #fae8ff; font-weight: 700; }\n  .sekmeler button[aria-selected="true"] { background: #a21caf; color: #fff; }\n  .eylem { display: flex; gap: 8px; margin-top: 10px; }\n  .eylem button { flex: 1; padding: 10px; border: 0; border-radius: 10px; background: #86198f; color: #fff; font-weight: 700; }\n</style>\n<section class="kutu">\n  <div class="sekmeler" role="tablist" aria-label="Çalışma sekmeleri">\n    <button type="button" role="tab" aria-selected="true" data-tab="sayac">Sayaç</button>\n    <button type="button" role="tab" aria-selected="false" data-tab="hedef">Hedef</button>\n  </div>\n  <div id="p-sayac" role="tabpanel">\n    <div id="cikti" aria-live="polite">Tur: 0</div>\n    <div class="eylem">\n      <button type="button" id="artir">+1 Tur</button>\n      <button type="button" id="sifirla">Sıfırla</button>\n    </div>\n  </div>\n  <div id="p-hedef" role="tabpanel" hidden>\n    <p>Günlük hedef: 4 odak turu tamamlamak.</p>\n  </div>\n</section>\n<script>\n  let tur = 0;\n  const cikti = document.getElementById("cikti");\n  document.getElementById("artir").addEventListener("click", () => {\n    tur += 1;\n    cikti.textContent = "Tur: " + tur;\n  });\n  document.getElementById("sifirla").addEventListener("click", () => {\n    tur = 0;\n    cikti.textContent = "Tur: 0";\n  });\n  const sekmeler = document.querySelectorAll("[role=tab]");\n  sekmeler.forEach(btn => btn.addEventListener("click", () => {\n    sekmeler.forEach(b => b.setAttribute("aria-selected", String(b === btn)));\n    document.getElementById("p-sayac").hidden = btn.dataset.tab !== "sayac";\n    document.getElementById("p-hedef").hidden = btn.dataset.tab !== "hedef";\n  }));\n</script>\n',
      hints: [
        'Sekme kapsayıcısına role="tablist", sekme düğmelerine role="tab" ve içerik paneline role="tabpanel" ekle.',
        'Sayaç çıktısına aria-live="polite" ver; +1 ve Sıfırla düğmeleriyle toplam en az 4 <button> oluştur.',
        '<script> bloğunda addEventListener("click", ...) kullanarak hem tur sayacını hem sekme panellerinin hidden/aria-selected durumunu güncelle.'
      ],
      visualChecks(code) {
        const doc = new DOMParser().parseFromString(code, 'text/html');
        const hasTabs = Boolean(doc.querySelector('[role="tablist"]') && doc.querySelectorAll('[role="tab"]').length >= 2 && doc.querySelector('[role="tabpanel"]'));
        const hasLive = Boolean(doc.querySelector('[aria-live="polite"], [role="status"]'));
        const btnCount = doc.querySelectorAll('button').length;
        const scriptText = Array.from(doc.querySelectorAll('script')).map(s => s.textContent).join('\n');
        const hasJs = /addEventListener\s*\(/i.test(scriptText) && /(textContent|innerText|hidden|aria-selected)/i.test(scriptText);
        const hasCss = /max-width\s*:/i.test(code) && /border-radius\s*:/i.test(code);
        return [
          { name: 'ARIA sekme rolleri (tablist + 2 tab + tabpanel)', ok: hasTabs, detail: hasTabs ? 'Erişilebilir sekme yapısı tam.' : 'role="tablist", en az 2 role="tab" ve role="tabpanel" ekle.' },
          { name: 'Canlı sayaç bildirimi (aria-live="polite")', ok: hasLive, detail: hasLive ? 'aria-live alanı mevcut.' : 'Sayaç çıktısına aria-live="polite" ekle.' },
          { name: 'En az 4 etkileşimli <button>', ok: btnCount >= 4, detail: 'Bulunan düğme sayısı: ' + btnCount + ' / 4' },
          { name: 'JavaScript olay dinleyici ve DOM güncellemesi', ok: hasJs, detail: hasJs ? '<script> içinde addEventListener bulundu.' : '<script> içine addEventListener ve DOM güncellemesi yaz.' },
          { name: 'Duyarlı kart stili (max-width + border-radius)', ok: hasCss, detail: hasCss ? 'Kart stili ve max-width mevcut.' : 'max-width ve border-radius ekle.' }
        ];
      }
    },

    // =========================================================================
    // JAVASCRIPT GÖREVLERİ (9 Görev: 3 Başlangıç, 3 Orta, 3 İleri)
    // =========================================================================
    {
      id: 'js-v45-b1',
      lang: 'js',
      level: 'Başlangıç',
      mode: 'smart',
      topic: 'Aritmetik ve Koşullu İndirim',
      title: 'İndirimli Sepet Tutarı Hesaplama',
      desc: 'Verilen sepet = [120, 80, 140, 60] fiyat dizisinin toplamını hesapla. Toplam 300 TL ve üzerindeyse %15 indirim uygula, değilse indirimsiz bırak. Ödenecek son tutarı (340) console.log() ile yazdır.',
      inputSpec: 'sepet = [120, 80, 140, 60], eşik = 300 TL, indirim = %15',
      expectedOutput: '340',
      criteria: 'Sepet toplamı hesabı (40p) · 300 TL eşiği ve %15 indirim (40p) · Doğru console.log çıktısı (20p)',
      starter: 'const sepet = [120, 80, 140, 60];\n// Toplamı hesapla, >= 300 ise %15 indirim uygula ve yazdır\n',
      solution: 'const sepet = [120, 80, 140, 60];\nconst toplam = sepet.reduce((s, f) => s + f, 0);\nconst odenecek = toplam >= 300 ? toplam * 0.85 : toplam;\nconsole.log(odenecek);\n',
      hints: [
        'Önce for döngüsü veya reduce ile dizideki tüm fiyatların toplamını (400) bul.',
        'Toplam 300 ve üzeri olduğu için %15 indirim uygularken toplam * 0.85 veya toplam - toplam * 0.15 kullanabilirsin.',
        'const toplam = sepet.reduce((s, f) => s + f, 0);\nconsole.log(toplam >= 300 ? toplam * 0.85 : toplam);'
      ],
      expectedOut: '340'
    },
    {
      id: 'js-v45-b2',
      lang: 'js',
      level: 'Başlangıç',
      mode: 'smart',
      topic: 'Dizi Taraması: Min ve Max',
      title: 'Haftalık Sıcaklık Farkı (En Büyük - En Küçük)',
      desc: 'Verilen sicakliklar = [18, 24, 15, 29, 21, 14, 26] dizisindeki en yüksek ve en düşük değer arasındaki farkı (15) hesaplayıp console.log() ile yazdır.',
      inputSpec: 'sicakliklar = [18, 24, 15, 29, 21, 14, 26]',
      expectedOutput: '15',
      criteria: 'Maksimum değer tespiti (35p) · Minimum değer tespiti (35p) · Farkın doğru yazdırılması (30p)',
      starter: 'const sicakliklar = [18, 24, 15, 29, 21, 14, 26];\n// En büyük ile en küçük sıcaklık farkını yazdır\n',
      solution: 'const sicakliklar = [18, 24, 15, 29, 21, 14, 26];\nconst fark = Math.max(...sicakliklar) - Math.min(...sicakliklar);\nconsole.log(fark);\n',
      hints: [
        'Dizinin en büyük ve en küçük elemanını döngüyle veya Math.max / Math.min ile bulabilirsin.',
        'Bir diziyi Math.max fonksiyonuna aktarmak için yayma operatörünü (...sicakliklar) kullan.',
        'console.log(Math.max(...sicakliklar) - Math.min(...sicakliklar));'
      ],
      expectedOut: '15'
    },
    {
      id: 'js-v45-b3',
      lang: 'js',
      level: 'Başlangıç',
      mode: 'smart',
      topic: 'Metin Parçalama ve Dönüştürme',
      title: 'Kulüp Adından Baş Harf Kısaltması',
      desc: 'Verilen kulupAdi = "bilisim teknoloji ve robotik kulubu" metnindeki her kelimenin ilk harfini büyük harfe çevirip birleştir ("BTVRK") ve console.log() ile yazdır.',
      inputSpec: 'kulupAdi = "bilisim teknoloji ve robotik kulubu"',
      expectedOutput: 'BTVRK',
      criteria: 'Metni kelimelere bölme (35p) · İlk harfleri büyük harfe çevirme (40p) · Birleştirip yazdırma (25p)',
      starter: 'const kulupAdi = "bilisim teknoloji ve robotik kulubu";\n// Her kelimenin baş harfini büyük harf olarak birleştirip yazdır\n',
      solution: 'const kulupAdi = "bilisim teknoloji ve robotik kulubu";\nconst kisaltma = kulupAdi.split(" ").map(k => k[0].toUpperCase()).join("");\nconsole.log(kisaltma);\n',
      hints: [
        'Metni boşluk karakterinden kelimelere ayırmak için .split(" ") yöntemini kullan.',
        'Her kelimenin ilk harfini kelime[0].toUpperCase() ile al ve .join("") ile aralıksız birleştir.',
        'console.log(kulupAdi.split(" ").map(k => k[0].toUpperCase()).join(""));'
      ],
      expectedOut: 'BTVRK'
    },
    {
      id: 'js-v45-m1',
      lang: 'js',
      level: 'Orta',
      mode: 'smart',
      topic: 'Tekrarsız Dizi Oluşturma (Set / Döngü)',
      title: 'Yoklama Listesindeki Tekrarları Temizle',
      desc: 'Verilen numaralar = [104, 102, 104, 108, 102, 115, 108] dizisindeki tekrar eden öğrenci numaralarını ilk görüldüğü sırayı koruyarak temizle ve virgülle birleştirilmiş hâlini ("104,102,108,115") console.log() ile yazdır.',
      inputSpec: 'numaralar = [104, 102, 104, 108, 102, 115, 108]',
      expectedOutput: '104,102,108,115',
      criteria: 'Tekrarlı elemanların elenmesi (50p) · İlk görülme sırasının korunması (30p) · Virgüllü çıktı biçimi (20p)',
      starter: 'const numaralar = [104, 102, 104, 108, 102, 115, 108];\n// Tekrarları temizleyip virgülle birleştirilmiş hâlini yazdır\n',
      solution: 'const numaralar = [104, 102, 104, 108, 102, 115, 108];\nconst benzersiz = [...new Set(numaralar)];\nconsole.log(benzersiz.join(","));\n',
      hints: [
        'JavaScript’te Set yapısı yalnızca benzersiz değerleri tutar ve ekleme sırasını korur; alternatif olarak includes() ile yeni dizi oluşturabilirsin.',
        'new Set(numaralar) sonucunu [...new Set(numaralar)] ile tekrar diziye çevir.',
        'console.log([...new Set(numaralar)].join(","));'
      ],
      expectedOut: '104,102,108,115'
    },
    {
      id: 'js-v45-m2',
      lang: 'js',
      level: 'Orta',
      mode: 'smart',
      topic: 'Nesne Dizisi Filtreleme ve Ortalama',
      title: 'Aktif Öğrencilerin Proje Puan Ortalaması',
      desc: 'Verilen ekip nesne dizisinde yalnızca aktif özelliği true olan öğrencileri filtrele ve bunların puan ortalamasını (85) console.log() ile yazdır.',
      inputSpec: 'ekip: 5 öğrenci nesnesi ({ ad, aktif, puan })',
      expectedOutput: '85',
      criteria: 'aktif === true filtrelemesi (40p) · Puan toplamı ve ortalama hesabı (40p) · Doğru çıktı (20p)',
      starter: 'const ekip = [\n  { ad: "Ece", aktif: true, puan: 84 },\n  { ad: "Kaan", aktif: false, puan: 60 },\n  { ad: "Defne", aktif: true, puan: 92 },\n  { ad: "Arda", aktif: true, puan: 79 },\n  { ad: "Selin", aktif: false, puan: 95 }\n];\n// Aktif öğrencilerin puan ortalamasını hesaplayıp yazdır\n',
      solution: 'const ekip = [\n  { ad: "Ece", aktif: true, puan: 84 },\n  { ad: "Kaan", aktif: false, puan: 60 },\n  { ad: "Defne", aktif: true, puan: 92 },\n  { ad: "Arda", aktif: true, puan: 79 },\n  { ad: "Selin", aktif: false, puan: 95 }\n];\nconst aktifler = ekip.filter(o => o.aktif);\nconst ort = aktifler.reduce((s, o) => s + o.puan, 0) / aktifler.length;\nconsole.log(ort);\n',
      hints: [
        'Önce .filter(o => o.aktif) ile yalnızca aktif öğrencileri içeren yeni bir dizi elde et.',
        'Filtrelenen dizideki puanları toplayıp aktifler.length değerine böl (255 / 3 = 85).',
        'const aktifler = ekip.filter(o => o.aktif);\nconsole.log(aktifler.reduce((s, o) => s + o.puan, 0) / aktifler.length);'
      ],
      expectedOut: '85'
    },
    {
      id: 'js-v45-m3',
      lang: 'js',
      level: 'Orta',
      mode: 'smart',
      topic: 'Frekans Sayacı ve Nesne Taraması',
      title: 'Ankette En Sık Seçilen Programlama Dili',
      desc: 'Verilen oylar dizisinde her dilin kaç kez geçtiğini say. En yüksek oyu alan dili ve oy sayısını "<Dil>: <Adet>" biçiminde ("Python: 4") console.log() ile yazdır.',
      inputSpec: 'oylar = ["Python", "JS", "Python", "HTML", "JS", "Python", "SQL", "JS", "Python"]',
      expectedOutput: 'Python: 4',
      criteria: 'Frekans nesnesi oluşturma (45p) · En sık geçeni dinamik bulma (35p) · İstenen metin biçimi (20p)',
      starter: 'const oylar = ["Python", "JS", "Python", "HTML", "JS", "Python", "SQL", "JS", "Python"];\n// En sık geçen dili "Dil: Adet" biçiminde yazdır\n',
      solution: 'const oylar = ["Python", "JS", "Python", "HTML", "JS", "Python", "SQL", "JS", "Python"];\nconst sayac = {};\nfor (const dil of oylar) {\n  sayac[dil] = (sayac[dil] || 0) + 1;\n}\nlet enCokDil = "";\nlet enCokAdet = 0;\nfor (const [dil, adet] of Object.entries(sayac)) {\n  if (adet > enCokAdet) {\n    enCokAdet = adet;\n    enCokDil = dil;\n  }\n}\nconsole.log(enCokDil + ": " + enCokAdet);\n',
      hints: [
        'Boş bir sayac = {} nesnesi oluştur ve döngü içinde sayac[dil] = (sayac[dil] || 0) + 1 ile her dilin adetini say.',
        'Object.entries(sayac) üzerinde gezinerek en büyük adet değerine sahip [dil, adet] çiftini sakla.',
        'console.log(`${enCokDil}: ${enCokAdet}`);'
      ],
      expectedOut: 'Python: 4'
    },
    {
      id: 'js-v45-i1',
      lang: 'js',
      level: 'İleri',
      mode: 'smart',
      topic: '2B Diziler (Matris) ve Köşegen Hesabı',
      title: 'Kare Matris Ana ve Yan Köşegen Toplamı',
      desc: 'Verilen 3x3 kare matrisin ana köşegen (matris[i][i]) elemanları toplamı ile yan köşegen (matris[i][n - 1 - i]) elemanları toplamını hesapla ve "<ana>-<yan>" biçiminde ("18-15") console.log() ile yazdır.',
      inputSpec: 'matris = [[3, 5, 2], [1, 7, 4], [6, 2, 8]]',
      expectedOutput: '18-15',
      criteria: 'Ana köşegen toplamı (40p) · Yan köşegen toplamı (40p) · İstenen biçimde çıktı (20p)',
      starter: 'const matris = [\n  [3, 5, 2],\n  [1, 7, 4],\n  [6, 2, 8]\n];\n// Ana köşegen ve yan köşegen toplamlarını "ana-yan" biçiminde yazdır\n',
      solution: 'const matris = [\n  [3, 5, 2],\n  [1, 7, 4],\n  [6, 2, 8]\n];\nconst n = matris.length;\nlet ana = 0;\nlet yan = 0;\nfor (let i = 0; i < n; i++) {\n  ana += matris[i][i];\n  yan += matris[i][n - 1 - i];\n}\nconsole.log(`${ana}-${yan}`);\n',
      hints: [
        'Tek bir i = 0 .. n - 1 döngüsüyle her satırın hem ana hem yan köşegen elemanına ulaşabilirsin.',
        'i. satırda ana köşegen matris[i][i], yan köşegen ise matris[i][n - 1 - i] konumundadır.',
        'ana += matris[i][i]; yan += matris[i][n - 1 - i]; sonunda console.log(`${ana}-${yan}`);'
      ],
      expectedOut: '18-15'
    },
    {
      id: 'js-v45-i2',
      lang: 'js',
      level: 'İleri',
      mode: 'smart',
      topic: 'reduce ile Kategori Gruplama',
      title: 'Kırtasiye Siparişlerini Kategoriye Göre Grupla',
      desc: 'Verilen siparisler dizisini kategori alanına göre gruplayıp her kategorinin toplam tutarını hesapla. Kategorileri alfabetik sıraya dizerek "Kategori=Toplam" biçiminde virgülle birleştir ("Boya=60,Defter=120,Kalem=80") ve console.log() ile yazdır.',
      inputSpec: 'siparisler: 5 sipariş nesnesi ({ kategori, tutar })',
      expectedOutput: 'Boya=60,Defter=120,Kalem=80',
      criteria: 'Kategori bazlı toplama/reduce (45p) · Alfabetik sıralama (30p) · "Kategori=Toplam" biçimi (25p)',
      starter: 'const siparisler = [\n  { kategori: "Defter", tutar: 45 },\n  { kategori: "Kalem", tutar: 30 },\n  { kategori: "Defter", tutar: 75 },\n  { kategori: "Boya", tutar: 60 },\n  { kategori: "Kalem", tutar: 50 }\n];\n// Kategorilere göre topla, alfabetik sırala ve "Kategori=Toplam" olarak yazdır\n',
      solution: 'const siparisler = [\n  { kategori: "Defter", tutar: 45 },\n  { kategori: "Kalem", tutar: 30 },\n  { kategori: "Defter", tutar: 75 },\n  { kategori: "Boya", tutar: 60 },\n  { kategori: "Kalem", tutar: 50 }\n];\nconst gruplar = siparisler.reduce((acc, s) => {\n  acc[s.kategori] = (acc[s.kategori] || 0) + s.tutar;\n  return acc;\n}, {});\nconst rapor = Object.keys(gruplar).sort().map(k => `${k}=${gruplar[k]}`).join(",");\nconsole.log(rapor);\n',
      hints: [
        'Her siparişi gezerken kategori adını anahtar yapan bir nesnede (veya reduce akümülatöründe) tutarları kategori bazında topla.',
        'gruplar nesnesini doldurduktan sonra Object.keys(gruplar).sort() ile kategorileri alfabetik sırala.',
        'Sıralı anahtarları .map(k => `${k}=${gruplar[k]}`).join(",") ile birleştirip console.log() ile yazdır.'
      ],
      expectedOut: 'Boya=60,Defter=120,Kalem=80'
    },
    {
      id: 'js-v45-i3',
      lang: 'js',
      level: 'İleri',
      mode: 'smart',
      topic: 'Fibonacci Dizisi ve Fonksiyon Tasarımı',
      title: 'İlk 8 Fibonacci Sayısı ve Toplamı',
      desc: 'İlk iki terimi 1, 1 olan Fibonacci dizisinin ilk n = 8 elemanını üreten bir fonksiyon yaz. Elde edilen diziyi virgülle birleştirilmiş hâlini ve elemanların toplamını "<dizi> | <toplam>" biçiminde ("1,1,2,3,5,8,13,21 | 54") console.log() ile yazdır.',
      inputSpec: 'n = 8 (başlangıç: 1, 1)',
      expectedOutput: '1,1,2,3,5,8,13,21 | 54',
      criteria: 'Fibonacci üretim fonksiyonu (45p) · Dizi elemanları toplamı (30p) · İstenen çıktı biçimi (25p)',
      starter: 'const n = 8;\n// İlk n Fibonacci sayısını üreten fonksiyonu yazıp "dizi | toplam" biçiminde yazdır\n',
      solution: 'const n = 8;\nfunction fibonacciDizisi(adet) {\n  const dizi = [1, 1];\n  for (let i = 2; i < adet; i++) {\n    dizi.push(dizi[i - 1] + dizi[i - 2]);\n  }\n  return dizi.slice(0, adet);\n}\nconst fib = fibonacciDizisi(n);\nconst toplam = fib.reduce((a, b) => a + b, 0);\nconsole.log(`${fib.join(",")} | ${toplam}`);\n',
      hints: [
        'dizi = [1, 1] ile başla; i = 2’den n’e kadar her yeni elemanı önceki iki elemanın toplamı olarak ekle.',
        'Dizi tamamlandığında reduce veya döngüyle tüm elemanların toplamını (54) hesapla.',
        'console.log(`${fib.join(",")} | ${toplam}`);'
      ],
      expectedOut: '1,1,2,3,5,8,13,21 | 54'
    }
  ];

  window.LC_TASKS_V45 = (window.LC_TASKS_V45 || []).concat(PACK);
})();
