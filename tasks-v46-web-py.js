(function () {
  'use strict';

  const PACK = [
    // =========================================================================
    // PYTHON GÖREVLERİ (8 Görev: 1 Başlangıç, 3 Orta, 4 İleri)
    // =========================================================================
    {
      id: 'py-v46-b1',
      lang: 'python',
      level: 'Başlangıç',
      mode: 'smart',
      topic: 'Koşul Yapıları ve Kademeli Tarife',
      mebCode: 'BT.9.2.1 — Değişkenler, aritmetik ve karar yapıları',
      realLife: 'Belediye su sayaçlarında tüketim arttıkça birim fiyatı değişen kademeli fatura hesabı',
      durationMin: 10,
      title: 'Kademeli Su Faturası Hesaplayıcı',
      desc: 'Bir hanenin aylık su tüketimi tam sayı olarak metreküp (m3) cinsinden girilir. İlk 10 m3 için metreküp başı 12 TL, 10 m3 üzerindeki her ek metreküp için 20 TL tarife uygulanır; her faturaya sabit 15 TL sayaç bakım ücreti eklenir. İlk satırda toplam fatura tutarını (TL), ikinci satırda tüketim 10 ve altındaysa "1. Kademe", üzerindeyse "2. Kademe" yazdır.',
      inputSpec: '1 satır pozitif tam sayı: m3 (aylık su tüketimi)',
      expectedOutput: '1. satır toplam fatura tutarı (tam sayı), 2. satır "1. Kademe" veya "2. Kademe"',
      criteria: 'Girdi alma ve kademe eşiği kontrolü (30p) · Kademeli birim fiyat ve sabit ücret hesabı (45p) · İki satırlı doğru çıktı biçimi (25p)',
      starter: 'm3 = int(input())\n# Kademeli su faturasını ve kademe etiketini hesaplayıp yazdır\n',
      solution: 'm3 = int(input())\nif m3 <= 10:\n  tutar = m3 * 12 + 15\n  kademe = "1. Kademe"\nelse:\n  tutar = 10 * 12 + (m3 - 10) * 20 + 15\n  kademe = "2. Kademe"\nprint(tutar)\nprint(kademe)\n',
      hints: [
        'Tüketimin 10 metreküp sınırını aşıp aşmamasına göre iki ayrı hesap yolu düşün; 2. kademede ilk 10 metreküpün hâlâ düşük tarifeden ücretlendirildiğini unutma.',
        'if m3 <= 10: bloğunda doğrudan 12 TL tarifesini, else bloğunda ise ilk 10 m3 için 12 TL ve (m3 - 10) farkı için 20 TL hesaplayıp her iki duruma 15 TL ekle.',
        'if m3 <= 10:\n  tutar = m3 * 12 + 15\n  kademe = "1. Kademe"\nelse:\n  tutar = 10 * 12 + (m3 - 10) * 20 + 15\n  kademe = "2. Kademe"\nprint(tutar)\nprint(kademe)'
      ],
      tests: [
        { name: 'Görünür test (8 m3 -> 1. Kademe)', stdin: '8', expected: '111\n1. Kademe', hidden: false },
        { name: 'Görünür test (14 m3 -> 2. Kademe)', stdin: '14', expected: '215\n2. Kademe', hidden: false },
        { name: 'Gizli test (Sınır değer: 10 m3 -> 1. Kademe)', stdin: '10', expected: '135\n1. Kademe', hidden: true }
      ]
    },
    {
      id: 'py-v46-m1',
      lang: 'python',
      level: 'Orta',
      mode: 'smart',
      topic: 'Döngüler ve Bakiye Simülasyonu',
      mebCode: 'BT.9.2.2 — Döngü yapıları ve koşullu sonlandırma',
      realLife: 'Toplu taşıma akıllı kartlarında her binişte bakiye düşümü ve yetersiz bakiye denetimi',
      durationMin: 15,
      title: 'Otobüs Kartı Bakiye ve Biniş Simülasyonu',
      desc: 'Üç ayrı satırda kartın başlangıç bakiyesi (bakiye), tek biniş ücreti (ucret) ve planlanan biniş sayısı (n) tam sayı olarak verilir. Her binişte bakiye en az ucret kadarsa bakiye ucret kadar azalır ve başarılı biniş sayacı 1 artar; bakiye yetmiyorsa döngü durdurulur. İlk satırda gerçekleşen biniş sayısını, ikinci satırda kartta kalan bakiyeyi yazdır.',
      inputSpec: '3 satır tam sayı: bakiye, ucret, n',
      expectedOutput: '1. satır gerçekleşen biniş adedi, 2. satır kalan bakiye',
      criteria: 'Döngü ile biniş simülasyonu (35p) · Yetersiz bakiye kontrolü ve durdurma (35p) · Biniş sayısı ve kalan bakiye çıktısı (30p)',
      starter: 'bakiye = int(input())\nucret = int(input())\nn = int(input())\nbinis = 0\n# Planlanan binişleri simüle edip gerçekleşen biniş ve kalan bakiyeyi yazdır\n',
      solution: 'bakiye = int(input())\nucret = int(input())\nn = int(input())\nbinis = 0\nfor i in range(n):\n  if bakiye >= ucret:\n    bakiye -= ucret\n    binis += 1\n  else:\n    break\nprint(binis)\nprint(bakiye)\n',
      hints: [
        'Planlanan her binişi tek tek kontrol eden bir tekrar yapısı kur ve bakiye yetmediğinde işlemi güvenli biçimde sonlandır.',
        'for i in range(n): içinde if bakiye >= ucret: koşulu sağlanıyorsa bakiyeyi azaltıp sayacı artır, aksi halde break ile döngüden çık.',
        'for i in range(n):\n  if bakiye >= ucret:\n    bakiye -= ucret\n    binis += 1\n  else:\n    break\nprint(binis)\nprint(bakiye)'
      ],
      tests: [
        { name: 'Görünür test (50 TL bakiye, 12 TL ücret, 6 deneme)', stdin: '50\n12\n6', expected: '4\n2', hidden: false },
        { name: 'Görünür test (100 TL bakiye, 15 TL ücret, 4 deneme)', stdin: '100\n15\n4', expected: '4\n40', hidden: false },
        { name: 'Gizli test (Yetersiz başlangıç bakiyesi: 10, 15, 3)', stdin: '10\n15\n3', expected: '0\n10', hidden: true }
      ]
    },
    {
      id: 'py-v46-m2',
      lang: 'python',
      level: 'Orta',
      mode: 'smart',
      topic: 'Listeler ve Koşullu Hesaplama',
      mebCode: 'BT.9.2.3 — Liste veri yapısı ve istatistiksel özetleme',
      realLife: 'Okul kütüphanesi otomasyonunda ödünç süresi aşan kitapların gecikme bedellerinin raporlanması',
      durationMin: 15,
      title: 'Okul Kütüphanesi Gecikme Cezası Listesi',
      desc: 'İlk satırda iade edilen kitap sayısı (n), sonraki n satırda her kitabın gecikme gün sayısı (0 veya pozitif tam sayı) verilir. İlk 3 güne kadar gecikmede ceza 0 TL’dir; 3 günü aşan her fazla gün için 4 TL ceza hesaplanır. Her kitabın cezasını bir listeye ekle. Sırasıyla üç satırda: 1) Toplam ceza tutarını, 2) Tek bir kitaptaki en yüksek cezayı, 3) Ceza ödeyen (cezası > 0) kitap sayısını yazdır.',
      inputSpec: '1. satır n, ardından n satır tam sayı gecikme günü',
      expectedOutput: '3 satır tam sayı: toplam ceza, en yüksek ceza, cezalı kitap sayısı',
      criteria: 'Liste oluşturma ve 3 gün muafiyet hesabı (40p) · Toplam ve maksimum ceza hesabı (30p) · Cezalı kitap sayacı ve çıktı sırası (30p)',
      starter: 'n = int(input())\ncezalar = []\ncezali_adet = 0\n# Her kitabın cezasını hesaplayıp listeye ekle ve istenen 3 özeti yazdır\n',
      solution: 'n = int(input())\ncezalar = []\ncezali_adet = 0\nfor i in range(n):\n  gun = int(input())\n  if gun > 3:\n    ceza = (gun - 3) * 4\n    cezali_adet += 1\n  else:\n    ceza = 0\n  cezalar.append(ceza)\nprint(sum(cezalar))\nprint(max(cezalar))\nprint(cezali_adet)\n',
      hints: [
        'Her kitap için önce 3 günlük muafiyet sınırını geçip geçmediğini değerlendir; muafiyeti geçen gün sayısı üzerinden ceza bulup tüm sonuçları bir listede biriktir.',
        'gun > 3 ise ceza = (gun - 3) * 4 hesaplayıp cezali_adet sayacını artır, değilse ceza = 0 yap ve cezalar.append(ceza) ile listeye ekle; sonunda sum() ve max() kullan.',
        'for i in range(n):\n  gun = int(input())\n  if gun > 3:\n    ceza = (gun - 3) * 4\n    cezali_adet += 1\n  else:\n    ceza = 0\n  cezalar.append(ceza)\nprint(sum(cezalar))\nprint(max(cezalar))\nprint(cezali_adet)'
      ],
      tests: [
        { name: 'Görünür test (4 kitap: 0, 3, 5, 8 gün)', stdin: '4\n0\n3\n5\n8', expected: '28\n20\n2', hidden: false },
        { name: 'Görünür test (Tüm kitaplar muaf: 1, 2, 3 gün)', stdin: '3\n1\n2\n3', expected: '0\n0\n0', hidden: false },
        { name: 'Gizli test (5 kitap karışık gecikme)', stdin: '5\n4\n6\n2\n10\n5', expected: '52\n28\n4', hidden: true }
      ]
    },
    {
      id: 'py-v46-m3',
      lang: 'python',
      level: 'Orta',
      mode: 'smart',
      topic: 'Aralık Sınıflandırması ve Veri Özeti',
      mebCode: 'BT.9.2.3 — Veri toplama, aralık kontrolü ve özet istatistik',
      realLife: 'Akıllı saatlerde antrenman sırasındaki nabız ölçümlerini hedef sağlık bölgesine göre analiz etme',
      durationMin: 15,
      title: 'Spor Salonu Nabız Bölgesi Analizi',
      desc: 'İlk satırda ölçüm sayısı (n), sonraki n satırda dakikadaki kalp atım hızı (BPM) tam sayı olarak verilir. Ölçümleri bir listeye ekle. 110 ile 150 arası (sınırlar dahil) "Hedef Bölge" kabul edilir. Sırasıyla üç satırda: 1) Tam sayı ortalama nabzı (sum // len), 2) Hedef bölgedeki ölçüm sayısını, 3) En yüksek ve en düşük nabız farkını (max - min) yazdır.',
      inputSpec: '1. satır n, ardından n satır tam sayı BPM ölçümü',
      expectedOutput: '3 satır tam sayı: ortalama nabız, hedef bölge adedi, max-min farkı',
      criteria: 'Liste oluşturma ve ortalama nabız hesabı (35p) · Hedef bölge aralık kontrolü (35p) · Genlik (max - min) hesabı ve çıktı (30p)',
      starter: 'n = int(input())\nolcumler = []\nhedef_sayac = 0\n# Ölçümleri oku, hedef bölgeyi say ve ortalama/hedef/fark değerlerini yazdır\n',
      solution: 'n = int(input())\nolcumler = []\nhedef_sayac = 0\nfor i in range(n):\n  bpm = int(input())\n  olcumler.append(bpm)\n  if bpm >= 110 and bpm <= 150:\n    hedef_sayac += 1\nort = sum(olcumler) // len(olcumler)\nen_yuksek = max(olcumler)\nen_dusuk = min(olcumler)\nprint(ort)\nprint(hedef_sayac)\nprint(en_yuksek - en_dusuk)\n',
      hints: [
        'Tüm nabız verilerini bir listede toplarken aynı anda her ölçümün 110–150 hedef aralığında olup olmadığını bir sayaçla takip et.',
        'Aralık denetimini bpm >= 110 and bpm <= 150 biçiminde yaz; döngü bitince sum(), len(), max() ve min() yerleşik fonksiyonlarından yararlan.',
        'ort = sum(olcumler) // len(olcumler)\nen_yuksek = max(olcumler)\nen_dusuk = min(olcumler)\nprint(ort)\nprint(hedef_sayac)\nprint(en_yuksek - en_dusuk)'
      ],
      tests: [
        { name: 'Görünür test (5 ölçüm karma bölge)', stdin: '5\n98\n120\n135\n162\n145', expected: '132\n3\n64', hidden: false },
        { name: 'Görünür test (4 ölçüm sınır değerler dahil)', stdin: '4\n110\n150\n130\n110', expected: '125\n4\n40', hidden: false },
        { name: 'Gizli test (6 ölçüm geniş aralık)', stdin: '6\n85\n105\n118\n155\n170\n140', expected: '128\n2\n85', hidden: true }
      ]
    },
    {
      id: 'py-v46-i1',
      lang: 'python',
      level: 'İleri',
      mode: 'smart',
      requiresPyodide: true,
      topic: 'Fonksiyonlar, Sözlükler ve İndirim Kuralları',
      mebCode: 'BT.10.2.1 — Fonksiyon tasarımı ve sözlük veri yapısı',
      realLife: 'Çevrimiçi alışveriş sepetlerinde kupon kodlarına göre indirim ve ücretsiz kargo sınırı hesaplama',
      durationMin: 20,
      title: 'E-Ticaret Sepet ve Kupon Hesaplayıcı',
      desc: 'İlk satırda ürün sayısı n, sonraki n satırda "urun fiyat adet" bilgisi, son satırda kupon kodu ("OGRENCI10", "YAZ20" veya "YOK") verilir. sepet_hesapla(kalemler, kupon) fonksiyonu tanımla: kupon indirim oranlarını sözlükte ({"OGRENCI10": 10, "YAZ20": 20, "YOK": 0}) tut ve ara toplam üzerinden tam sayı indirim (ara_toplam * oran // 100) hesapla. İndirimli tutar 500 TL’den küçükse 40 TL kargo ekle, 500 TL ve üzeriyse kargo 0 TL olsun. İlk satırda indirim tutarını, ikinci satırda ödenecek son tutarı yazdır.',
      inputSpec: '1. satır n, n satır "urun fiyat adet", son satır kupon kodu',
      expectedOutput: '1. satır indirim tutarı, 2. satır kargo dahil ödenecek son tutar',
      criteria: 'def sepet_hesapla fonksiyonu ve kupon sözlüğü (40p) · Ara toplam ve indirim hesabı (30p) · Kargo eşiği ve çıktı biçimi (30p)',
      starter: 'def sepet_hesapla(kalemler, kupon):\n  # Kupon sözlüğüyle indirimi ve kargo dahil toplamı hesaplayıp döndür\n  pass\n\nn = int(input())\n# Ürünleri ve kuponu okuyup sonucu yazdır\n',
      solution: 'def sepet_hesapla(kalemler, kupon):\n  oranlar = {"OGRENCI10": 10, "YAZ20": 20, "YOK": 0}\n  ara_toplam = sum(fiyat * adet for fiyat, adet in kalemler)\n  indirim = ara_toplam * oranlar.get(kupon, 0) // 100\n  indirimli = ara_toplam - indirim\n  kargo = 0 if indirimli >= 500 else 40\n  return indirim, indirimli + kargo\n\nn = int(input())\nkalemler = []\nfor _ in range(n):\n  parca = input().split()\n  kalemler.append((int(parca[1]), int(parca[2])))\nkupon = input().strip()\nindirim, toplam = sepet_hesapla(kalemler, kupon)\nprint(indirim)\nprint(toplam)\n',
      hints: [
        'İşlemi üç aşamaya ayır: önce ürün tutarlarının ara toplamını bul, sonra kupon oranına göre indirimi düş, en son indirimli tutar üzerinden kargo ücretine karar ver.',
        'Kupon yüzdelerini bir dict içinde saklayıp oranlar.get(kupon, 0) ile güvenli biçimde oku; her satırı .split() ile parçalayarak fiyat ve adedi tam sayıya çevir.',
        'ara_toplam = sum(fiyat * adet for fiyat, adet in kalemler)\nindirim = ara_toplam * oranlar.get(kupon, 0) // 100\nindirimli = ara_toplam - indirim\nkargo = 0 if indirimli >= 500 else 40'
      ],
      tests: [
        { name: 'Görünür test (OGRENCI10 + kargo dahil)', stdin: '2\nDefter 50 4\nKalem 25 4\nOGRENCI10', expected: '30\n310', hidden: false },
        { name: 'Görünür test (YAZ20 + ücretsiz kargo)', stdin: '2\nKulaklik 400 1\nKlavye 300 1\nYAZ20', expected: '140\n560', hidden: false },
        { name: 'Gizli test (3 ürünlü sepet + YAZ20)', stdin: '3\nCanta 250 2\nMatara 100 1\nSilgi 25 2\nYAZ20', expected: '130\n520', hidden: true }
      ]
    },
    {
      id: 'py-v46-i2',
      lang: 'python',
      level: 'İleri',
      mode: 'smart',
      requiresPyodide: true,
      topic: 'Fonksiyonlar ve Dizge Karşılaştırma',
      mebCode: 'BT.10.2.2 — Modüler programlama ve metin işleme',
      realLife: 'Ölçme ve değerlendirme sistemlerinde optik form cevap anahtarı karşılaştırması ve puanlama',
      durationMin: 20,
      title: 'Sınav Optik Form Puanlayıcı',
      desc: 'İlk satırda doğru cevap anahtarı (ör. ABCDABCD), ikinci satırda öğrencinin işaretlediği yanıtlar (boş bırakılan sorular "-" ile gösterilir) verilir. optik_degerlendir(anahtar, cevap) fonksiyonu yazarak doğru, yanlış ve boş adetlerini hesapla. Her doğru +4 puan, her yanlış -1 puan, boş 0 puandır. İlk satırda "D:<dogru> Y:<yanlis> B:<bos>", ikinci satırda toplam puanı yazdır.',
      inputSpec: '1. satır cevap anahtarı, 2. satır eşit uzunlukta öğrenci yanıtı',
      expectedOutput: '1. satır "D:<d> Y:<y> B:<b>", 2. satır toplam puan (tam sayı)',
      criteria: 'def optik_degerlendir fonksiyonu (35p) · Doğru/yanlış/boş ayrımı (35p) · Puan formülü ve biçimli çıktı (30p)',
      starter: 'def optik_degerlendir(anahtar, cevap):\n  # Doğru, yanlış, boş adetlerini ve toplam puanı hesaplayıp döndür\n  pass\n\nanahtar = input().strip()\ncevap = input().strip()\n# Sonucu istenen biçimde yazdır\n',
      solution: 'def optik_degerlendir(anahtar, cevap):\n  dogru = sum(1 for a, c in zip(anahtar, cevap) if c == a)\n  bos = sum(1 for c in cevap if c == "-")\n  yanlis = len(anahtar) - dogru - bos\n  puan = dogru * 4 - yanlis\n  return dogru, yanlis, bos, puan\n\nanahtar = input().strip()\ncevap = input().strip()\nd, y, b, p = optik_degerlendir(anahtar, cevap)\nprint(f"D:{d} Y:{y} B:{b}")\nprint(p)\n',
      hints: [
        'Cevap anahtarı ile öğrenci yanıtını aynı soru sırasına göre eşleştir; bir sorunun boş, doğru veya yanlış olma durumlarının birbirini dışladığını göz önünde bulundur.',
        'zip(anahtar, cevap) ile karşılıklı harfleri kıyaslayabilir, boş yanıtları "-" karakterine göre sayıp yanlış sayısını toplam soru sayısından çıkararak bulabilirsin.',
        'dogru = sum(1 for a, c in zip(anahtar, cevap) if c == a)\nbos = sum(1 for c in cevap if c == "-")\nyanlis = len(anahtar) - dogru - bos\nprint(f"D:{dogru} Y:{yanlis} B:{bos}")\nprint(dogru * 4 - yanlis)'
      ],
      tests: [
        { name: 'Görünür test (8 soruluk karma optik)', stdin: 'ABCDABCD\nAB-DACBD', expected: 'D:5 Y:2 B:1\n18', hidden: false },
        { name: 'Görünür test (Tam doğru 6 soru)', stdin: 'AABBCC\nAABBCC', expected: 'D:6 Y:0 B:0\n24', hidden: false },
        { name: 'Gizli test (10 soruluk sınav)', stdin: 'DCBAABCDAB\nDC-ABBC-AB', expected: 'D:7 Y:1 B:2\n27', hidden: true }
      ]
    },
    {
      id: 'py-v46-i3',
      lang: 'python',
      level: 'İleri',
      mode: 'smart',
      requiresPyodide: true,
      topic: 'Sözlükler (dict), Kümeler (set) ve Log Analizi',
      mebCode: 'BT.10.2.3 — Veri yapıları (dict/set) ile günlük kaydı analizi',
      realLife: 'Sistem yöneticilerinin sunucu günlük (log) kayıtlarından en sık tekrarlanan hata kodlarını tespit etmesi',
      durationMin: 25,
      title: 'Log Dosyası Hata Frekans Analizi',
      desc: 'İlk satırda kayıt sayısı n, sonraki n satırda "SEVIYE KOD" biçiminde log satırları verilir (ör. ERROR E404, INFO I200, WARN W101). Yalnızca seviyesi "ERROR" olan kayıtları işle: benzersiz hata kodlarını bir kümede (set), her kodun tekrar sayısını sözlükte (dict) topla. İlk satırda benzersiz ERROR kodu sayısını, ikinci satırda en sık görülen ERROR kodunu "<KOD>: <ADET>" biçiminde yazdır (eşitlikte alfabetik önce gelen seçilir).',
      inputSpec: '1. satır n, ardından n satır "SEVIYE KOD" (en az bir ERROR içerir)',
      expectedOutput: '1. satır benzersiz ERROR kodu adedi, 2. satır "<KOD>: <ADET>"',
      criteria: 'ERROR filtreleme ve set/dict kullanımı (40p) · Frekans ve alfabetik eşitlik çözümü (35p) · İki satırlı rapor biçimi (25p)',
      starter: 'def hata_analiz(kayitlar):\n  # Yalnızca ERROR satırlarını set ve dict ile analiz et\n  pass\n\nn = int(input())\nkayitlar = [tuple(input().split()) for _ in range(n)]\n# Benzersiz hata sayısını ve en sık hatayı yazdır\n',
      solution: 'def hata_analiz(kayitlar):\n  frekans = {}\n  benzersiz = set()\n  for seviye, kod in kayitlar:\n    if seviye == "ERROR":\n      benzersiz.add(kod)\n      frekans[kod] = frekans.get(kod, 0) + 1\n  en_sik = sorted(frekans.items(), key=lambda x: (-x[1], x[0]))[0]\n  return len(benzersiz), en_sik[0], en_sik[1]\n\nn = int(input())\nkayitlar = [tuple(input().split()) for _ in range(n)]\ncesit, kod, adet = hata_analiz(kayitlar)\nprint(cesit)\nprint(f"{kod}: {adet}")\n',
      hints: [
        'INFO ve WARN satırlarını dışarıda bırakarak yalnızca ERROR kayıtlarına odaklan; hem farklı kod çeşitlerini hem her kodun görülme sıklığını ayrı ayrı izle.',
        'Hata kodlarını set içine ekleyip sözlükte frekans[kod] = frekans.get(kod, 0) + 1 ile say; en sık olanı bulurken önce adede göre azalan, eşitlikte koda göre artan sıralama kullan.',
        'en_sik = sorted(frekans.items(), key=lambda x: (-x[1], x[0]))[0]\nprint(len(benzersiz))\nprint(f"{en_sik[0]}: {en_sik[1]}")'
      ],
      tests: [
        { name: 'Görünür test (Karışık log kayıtları)', stdin: '6\nINFO I200\nERROR E404\nWARN W101\nERROR E500\nERROR E404\nINFO I201', expected: '2\nE404: 2', hidden: false },
        { name: 'Görünür test (Eşit frekansta alfabetik seçim)', stdin: '5\nERROR E503\nERROR E401\nERROR E503\nERROR E401\nWARN W200', expected: '2\nE401: 2', hidden: false },
        { name: 'Gizli test (3 farklı hata kodu)', stdin: '7\nINFO I100\nERROR E403\nERROR E502\nERROR E404\nERROR E502\nERROR E502\nWARN W300', expected: '3\nE502: 3', hidden: true }
      ]
    },
    {
      id: 'py-v46-i4',
      lang: 'python',
      level: 'İleri',
      mode: 'smart',
      requiresPyodide: true,
      topic: 'Çok Kriterli Sıralama ve Planlama',
      mebCode: 'BT.10.2.3 — Sıralama algoritmaları ve veri yapılarıyla planlama',
      realLife: 'Okul nöbet çizelgelerinde daha önce en az nöbet tutan öğrencilere öncelik vererek adil görev dağılımı yapma',
      durationMin: 25,
      title: 'Sınıf Nöbet Çizelgesi Öncelik Sıralaması',
      desc: 'İlk satırda öğrenci sayısı n, sonraki n satırda "ad nobet_sayisi" çifti, son satırda seçilecek nöbetçi sayısı k (k <= n) verilir. nobetci_sec(ogrenciler, k) fonksiyonunu tanımla: öğrencileri önce geçmiş nöbet sayısına göre küçükten büyüğe, eşitlik durumunda ada göre alfabetik (A-Z) sırala ve ilk k öğrencinin adını ", " ile birleştirerek yazdır.',
      inputSpec: '1. satır n, n satır "ad nobet_sayisi", son satır k',
      expectedOutput: 'Seçilen k öğrencinin adları virgül+boşluk ile tek satırda',
      criteria: 'def nobetci_sec fonksiyonu (35p) · Çok kriterli sıralama (sayı + alfabetik) (40p) · İlk k seçim ve çıktı biçimi (25p)',
      starter: 'def nobetci_sec(ogrenciler, k):\n  # Önce nöbet sayısına, eşitlikte ada göre sıralayıp ilk k adı döndür\n  pass\n\nn = int(input())\n# Verileri okuyup seçilen nöbetçileri ", " ile birleştirerek yazdır\n',
      solution: 'def nobetci_sec(ogrenciler, k):\n  sirali = sorted(ogrenciler, key=lambda x: (x[1], x[0]))\n  return [ad for ad, _ in sirali[:k]]\n\nn = int(input())\nogrenciler = []\nfor _ in range(n):\n  ad, sayi = input().split()\n  ogrenciler.append((ad, int(sayi)))\nk = int(input())\nsecilenler = nobetci_sec(ogrenciler, k)\nprint(", ".join(secilenler))\n',
      hints: [
        'Adil seçim için her öğrenciyi ad ve geçmiş nöbet sayısı çifti olarak sakla; birincil önceliğin en az nöbet sayısı, ikincil önceliğin alfabetik sıra olduğunu planla.',
        'sorted() fonksiyonunda key parametresine (nobet_sayisi, ad) demeti döndüren bir lambda verip dilimleme ([:k]) ve list comprehension ile adları seç.',
        'sirali = sorted(ogrenciler, key=lambda x: (x[1], x[0]))\nsecilenler = [ad for ad, _ in sirali[:k]]\nprint(", ".join(secilenler))'
      ],
      tests: [
        { name: 'Görünür test (4 öğrenciden 2 nöbetçi)', stdin: '4\nZeynep 2\nAli 1\nBurak 1\nEce 3\n2', expected: 'Ali, Burak', hidden: false },
        { name: 'Görünür test (Eşit nöbet sayısında alfabetik seçim)', stdin: '5\nMert 3\nDefne 2\nCan 2\nSelin 0\nArda 2\n3', expected: 'Selin, Arda, Can', hidden: false },
        { name: 'Gizli test (4 öğrenciden 3 nöbetçi)', stdin: '4\nKaan 4\nDeniz 1\nAda 1\nYigit 2\n3', expected: 'Ada, Deniz, Yigit', hidden: true }
      ]
    },

    // =========================================================================
    // HTML / CSS / JS GÖREVLERİ (9 Görev: 1 Başlangıç, 4 Orta, 4 İleri)
    // =========================================================================
    {
      id: 'html-v46-b1',
      lang: 'html',
      level: 'Başlangıç',
      mode: 'smart',
      topic: 'Semantik Kart ve Liste Düzeni',
      mebCode: 'BT.9.3.1 — Semantik HTML5 etiketleri ve temel CSS biçimlendirme',
      realLife: 'Okul web sitelerinde öğrenciler ve veliler için günlük yemekhane menüsü ile kalori bilgisini yayımlama',
      durationMin: 10,
      title: 'Okul Yemekhane Haftalık Menü Kartı',
      desc: 'Semantik <section> veya <article> içinde başlık (<h1>/<h2>), en az 4 yemek öğesinden oluşan <ul>/<li> listesi ve alt kısımda toplam kalori/tarih bilgisi veren <footer> içeren duyarlı bir yemekhane menü kartı oluştur. CSS’de max-width ve border-radius uygula.',
      inputSpec: '<section>/<article>, başlık, >=4 <li> yemek öğesi, <footer> kalori özeti, max-width & border-radius',
      expectedOutput: 'Okunaklı başlık, 4 öğeli yemek listesi ve kalori özetli yuvarlatılmış menü kartı',
      criteria: 'Semantik kapsayıcı & başlık (25p) · En az 4 yemek öğesi (30p) · <footer> kalori özeti (20p) · Duyarlı kart CSS (25p)',
      targetHtml: '<style>body{margin:0;padding:22px;font:15px/1.5 system-ui,sans-serif;background:#fefce8;color:#422006}.menu-kart{max-width:380px;margin:0 auto;background:#fff;border:1px solid #fde047;border-radius:18px;padding:20px;box-shadow:0 10px 24px rgba(161,98,7,.12)}h1{margin:0 0 12px;font-size:20px;color:#854d0e}ul{list-style:none;padding:0;margin:0 0 14px;display:grid;gap:8px}li{padding:9px 12px;background:#fef9c3;border-radius:10px;display:flex;justify-content:space-between;font-weight:600}footer{padding-top:10px;border-top:1px dashed #eab308;font-size:13px;font-weight:700;color:#713f12}</style><article class="menu-kart"><h1>Pazartesi Yemekhane Menüsü</h1><ul><li><span>Mercimek Çorbası</span><span>180 kcal</span></li><li><span>Fırın Tavuk &amp; Pilav</span><span>460 kcal</span></li><li><span>Mevsim Salatası</span><span>90 kcal</span></li><li><span>Ayran</span><span>110 kcal</span></li></ul><footer>Toplam Enerji: 840 kcal · 12:00 - 13:15</footer></article>',
      starter: '<style>\n  .menu-kart { background: #fff; padding: 14px; }\n</style>\n<div class="menu-kart">\n  <h1></h1>\n  <ul>\n    <li>Çorba</li>\n  </ul>\n</div>\n',
      solution: '<style>\n  body { font-family: system-ui, sans-serif; background: #fefce8; padding: 20px; }\n  .menu-kart { max-width: 380px; margin: 0 auto; background: #fff; border: 1px solid #fde047; border-radius: 18px; padding: 20px; }\n  ul { list-style: none; padding: 0; margin: 12px 0; }\n  li { padding: 8px 10px; background: #fef9c3; border-radius: 8px; margin-bottom: 6px; }\n  footer { border-top: 1px dashed #eab308; padding-top: 10px; font-weight: 700; font-size: 13px; }\n</style>\n<article class="menu-kart">\n  <h1>Pazartesi Yemekhane Menüsü</h1>\n  <ul>\n    <li>Mercimek Çorbası — 180 kcal</li>\n    <li>Fırın Tavuk ve Pilav — 460 kcal</li>\n    <li>Mevsim Salatası — 90 kcal</li>\n    <li>Ayran — 110 kcal</li>\n  </ul>\n  <footer>Toplam Enerji: 840 kcal · Servis: 12:00 - 13:15</footer>\n</article>\n',
      hints: [
        'Kartı genel bir <div> yerine anlamlı bir HTML5 kapsayıcısına taşıyıp gün başlığını, yemek çeşitlerini ve alt bilgi özetini net bölümlere ayır.',
        '<article> içinde dolu bir <h1>, en az 4 adet <li> yemek öğesi ve kalori/saat bilgisini gösteren <footer> etiketi oluştur.',
        '.menu-kart için max-width: 380px; margin: 0 auto; border-radius: 18px; ekleyerek kartı ortala ve köşelerini yuvarlat.'
      ],
      visualChecks(code) {
        const doc = new DOMParser().parseFromString(code, 'text/html');
        const hasSemantic = !!doc.querySelector('article, section');
        const heading = (doc.querySelector('h1, h2')?.textContent || '').trim();
        const items = Array.from(doc.querySelectorAll('ul li, ol li')).filter(li => li.textContent.trim().length >= 3).length;
        const footerTxt = (doc.querySelector('footer')?.textContent || '').trim();
        const hasCss = /max-width\s*:/i.test(code) && /border-radius\s*:/i.test(code);
        return [
          { name: 'Semantik <article>/<section> kart kapsayıcısı', ok: hasSemantic, detail: hasSemantic ? 'Semantik kapsayıcı mevcut.' : '<div> yerine <article> veya <section> kullan.' },
          { name: 'Anlamlı menü başlığı (<h1>/<h2>)', ok: heading.length >= 5, detail: heading ? 'Başlık: ' + heading : 'Menü başlığını doldur.' },
          { name: 'En az 4 yemek öğesi (<li>)', ok: items >= 4, detail: 'Bulunan yemek öğesi: ' + items + ' / 4' },
          { name: 'Kalori/servis özetli <footer>', ok: footerTxt.length >= 8, detail: footerTxt ? 'Alt bilgi mevcut.' : '<footer> içine toplam kalori veya saat bilgisi ekle.' },
          { name: 'Duyarlı kart stili (max-width + border-radius)', ok: hasCss, detail: hasCss ? 'Kart genişliği ve yuvarlaklığı tamam.' : 'CSS içine max-width ve border-radius ekle.' }
        ];
      }
    },
    {
      id: 'html-v46-m1',
      lang: 'html',
      level: 'Orta',
      mode: 'smart',
      topic: 'Flexbox ve Erişilebilir Telefon Bağlantıları',
      mebCode: 'BT.9.3.2 — Flexbox yerleşim ve web erişilebilirliği',
      realLife: 'Okul ve kamu sitelerinin üst bölümünde tek dokunuşla aranabilir acil yardım hatları şeridi',
      durationMin: 15,
      title: 'Acil Durum İletişim Şeridi',
      desc: '<aside aria-label="..."> veya <section aria-label="..."> içinde en az 3 adet tıklanabilir <a href="tel:..."> acil iletişim bağlantısı (ör. 112 Acil, Okul Revir, Rehberlik) barındıran bir iletişim şeridi tasarla. Flexbox (display: flex, flex-wrap: wrap, gap) ile dar ekranlara uyum sağla ve yüksek kontrastlı stil uygula.',
      inputSpec: '<aside>/<section> + aria-label, >=3 <a href="tel:...">, Flexbox + flex-wrap + gap, belirgin arka plan',
      expectedOutput: 'Yüksek kontrastlı, tek tıkla aranabilir 3 numaralı duyarlı acil iletişim şeridi',
      criteria: 'Semantik bölge + aria-label (20p) · 3+ tel: bağlantısı (30p) · Flexbox & flex-wrap + gap (30p) · Yüksek kontrast & yuvarlatılmış şerit (20p)',
      targetHtml: '<style>body{margin:0;padding:18px;font:14px/1.45 system-ui,sans-serif;background:#f8fafc}.acil{max-width:740px;margin:0 auto;background:#991b1b;color:#fff;padding:14px 18px;border-radius:14px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px}.baslik{font-weight:800;display:flex;align-items:center;gap:8px}.hatlar{display:flex;flex-wrap:wrap;gap:10px}.hatlar a{background:#fff;color:#991b1b;text-decoration:none;padding:6px 12px;border-radius:999px;font-weight:800;font-size:13px}</style><aside class="acil" aria-label="Acil durum iletişim hatları"><div class="baslik"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#fef08a"/><path d="M12 7v6M12 16v1" stroke="#991b1b" stroke-width="2.4" stroke-linecap="round"/></svg><span>Acil İletişim Hatları</span></div><div class="hatlar"><a href="tel:112">112 Acil Çağrı</a><a href="tel:02120001122">Okul Reviri</a><a href="tel:02120001133">Rehberlik Servisi</a></div></aside>',
      starter: '<style>\n  .acil { background: #dc2626; color: #fff; padding: 10px; }\n</style>\n<div class="acil">\n  <span>Acil Hatlar:</span>\n  <a href="#">112</a>\n</div>\n',
      solution: '<style>\n  .acil { max-width: 740px; margin: 0 auto; background: #991b1b; color: #fff; padding: 14px 18px; border-radius: 14px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; font-family: system-ui, sans-serif; }\n  .hatlar { display: flex; flex-wrap: wrap; gap: 10px; }\n  .hatlar a { background: #fff; color: #991b1b; text-decoration: none; padding: 6px 12px; border-radius: 999px; font-weight: 700; }\n</style>\n<aside class="acil" aria-label="Acil durum iletişim hatları">\n  <strong>Acil İletişim Hatları</strong>\n  <div class="hatlar">\n    <a href="tel:112">112 Acil Çağrı</a>\n    <a href="tel:02120001122">Okul Reviri</a>\n    <a href="tel:02120001133">Rehberlik Servisi</a>\n  </div>\n</aside>\n',
      hints: [
        'Şeridi ekran okuyucuların tanıyabileceği semantik bir bölgeye al ve mobil cihazlarda numaralara basıldığında doğrudan arama başlatan özel bağlantı protokolünü kullan.',
        '<aside aria-label="..."> içinde en az 3 adet <a href="tel:..."> bağlantısı tanımla ve her bağlantıya açıklayıcı metin yaz.',
        '.acil ve .hatlar sınıflarına display: flex; flex-wrap: wrap; gap: 12px; ile border-radius ve max-width ekle.'
      ],
      visualChecks(code) {
        const doc = new DOMParser().parseFromString(code, 'text/html');
        const region = doc.querySelector('aside[aria-label], section[aria-label], [role="region"][aria-label]');
        const telLinks = Array.from(doc.querySelectorAll('a[href^="tel:"]')).filter(a => a.textContent.trim().length >= 4);
        const hasFlex = /display\s*:\s*flex/i.test(code) && /\bgap\s*:/i.test(code);
        const hasWrap = /flex-wrap\s*:\s*wrap|@media/i.test(code);
        const hasStyle = /background(?:-color)?\s*:/i.test(code) && /border-radius\s*:/i.test(code);
        return [
          { name: 'Erişilebilir bölge (<aside>/<section> + aria-label)', ok: !!region, detail: region ? 'Erişilebilir iletişim bölgesi tanımlı.' : '<aside> veya <section> etiketine aria-label ekle.' },
          { name: 'En az 3 adet <a href="tel:..."> bağlantısı', ok: telLinks.length >= 3, detail: 'Geçerli tel: bağlantısı sayısı: ' + telLinks.length + ' / 3' },
          { name: 'Flexbox düzeni ve gap aralığı', ok: hasFlex, detail: hasFlex ? 'display: flex ve gap mevcut.' : 'display: flex ve gap tanımla.' },
          { name: 'Duyarlı satır sarma (flex-wrap / @media)', ok: hasWrap, detail: hasWrap ? 'Dar ekran uyumu mevcut.' : 'flex-wrap: wrap veya @media ekle.' },
          { name: 'Yüksek kontrastlı yuvarlatılmış şerit stili', ok: hasStyle, detail: hasStyle ? 'Arka plan ve border-radius tanımlı.' : 'Arka plan rengi ve border-radius ekle.' }
        ];
      }
    },
    {
      id: 'html-v46-m2',
      lang: 'html',
      level: 'Orta',
      mode: 'smart',
      topic: 'Sıralı Liste (<ol>) ve Zaman Etiketleri (<time>)',
      mebCode: 'BT.9.3.2 — Semantik zaman etiketleri ve CSS kenarlık yerleşimi',
      realLife: 'Okul bilim şenliği veya seminer sayfalarında kronolojik etkinlik akışını saatleriyle sunma',
      durationMin: 15,
      title: 'Bilim Şenliği Etkinlik Zaman Çizelgesi',
      desc: 'Sıralı liste (<ol>) kullanarak en az 4 oturumdan oluşan bir etkinlik zaman çizelgesi tasarla. Her <li> içinde <time datetime="HH:MM"> saat etiketi, başlık (<h3>/<strong>) ve kısa açıklama (<p>) yer alsın. CSS ile sol zaman çizgisi (border-left), max-width ve border-radius uygula.',
      inputSpec: '<ol> içinde >=4 <li>, her maddede <time datetime>, başlık ve <p>, border-left çizgisi',
      expectedOutput: 'Sol eksen çizgili, saatli ve açıklamalı 4 oturumluk bilim şenliği zaman çizelgesi',
      criteria: '<ol> ile 4+ oturum (25p) · 4+ <time datetime> (25p) · Başlık ve açıklama bütünlüğü (25p) · border-left & duyarlı kart CSS (25p)',
      targetHtml: '<style>body{margin:0;padding:22px;font:14px/1.5 system-ui,sans-serif;background:#f0f9ff;color:#0c4a6e}.akis{max-width:520px;margin:0 auto;background:#fff;border-radius:16px;padding:20px;box-shadow:0 10px 24px rgba(2,132,199,.1)}h1{margin:0 0 14px;font-size:20px}ol{list-style:none;margin:0;padding:0 0 0 18px;border-left:3px solid #0284c7;display:grid;gap:14px}li{background:#f8fafc;border:1px solid #bae6fd;border-radius:12px;padding:10px 14px}time{display:inline-block;font-size:12px;font-weight:800;color:#0369a1;background:#e0f2fe;padding:2px 8px;border-radius:999px;margin-bottom:4px}h3{margin:2px 0 4px;font-size:15px}p{margin:0;color:#475569;font-size:13px}</style><section class="akis" aria-label="Bilim şenliği programı"><h1>Bilim Şenliği Programı</h1><ol><li><time datetime="09:30">09:30</time><h3>Açılış Konuşması</h3><p>Konferans salonunda proje sergisi tanıtımı yapılır.</p></li><li><time datetime="10:30">10:30</time><h3>Robotik Pist Gösterisi</h3><p>Çizgi izleyen robotlar final parkurunda yarışır.</p></li><li><time datetime="13:00">13:00</time><h3>Python Veri Atölyesi</h3><p>Laboratuvar 2’de sensör grafikleri oluşturulur.</p></li><li><time datetime="15:00">15:00</time><h3>Ödül ve Kapanış</h3><p>Katılım belgeleri öğrencilere takdim edilir.</p></li></ol></section>',
      starter: '<style>\n  .akis { background: #fff; padding: 14px; }\n</style>\n<div class="akis">\n  <h1>Program</h1>\n  <div>09:30 - Açılış</div>\n</div>\n',
      solution: '<style>\n  .akis { max-width: 520px; margin: 0 auto; background: #fff; border-radius: 16px; padding: 20px; font-family: system-ui, sans-serif; }\n  ol { list-style: none; padding-left: 18px; border-left: 3px solid #0284c7; display: grid; gap: 12px; }\n  li { background: #f8fafc; border: 1px solid #bae6fd; border-radius: 12px; padding: 10px 14px; }\n  time { font-weight: 700; color: #0369a1; font-size: 13px; }\n  h3 { margin: 4px 0; font-size: 15px; }\n  p { margin: 0; font-size: 13px; color: #475569; }\n</style>\n<section class="akis" aria-label="Bilim şenliği programı">\n  <h1>Bilim Şenliği Programı</h1>\n  <ol>\n    <li><time datetime="09:30">09:30</time><h3>Açılış Konuşması</h3><p>Konferans salonunda şenlik açılışı yapılır.</p></li>\n    <li><time datetime="10:30">10:30</time><h3>Robotik Pist Gösterisi</h3><p>Çizgi izleyen robotlar parkurda yarışır.</p></li>\n    <li><time datetime="13:00">13:00</time><h3>Python Veri Atölyesi</h3><p>Sensör verileriyle canlı grafikler çizilir.</p></li>\n    <li><time datetime="15:00">15:00</time><h3>Ödül Töreni</h3><p>Projelerini sunan öğrencilere belgeleri verilir.</p></li>\n  </ol>\n</section>\n',
      hints: [
        'Kronolojik etkinlikler bir sıraya sahip olduğundan düz <div> blokları yerine sıralı liste ve makinece okunabilir saat etiketleri kullan.',
        '<ol> içinde en az 4 <li> ekle; her maddede <time datetime="09:30">09:30</time>, bir <h3> başlığı ve açıklayıcı <p> paragrafı yer alsın.',
        'Zaman ekseni görünümü için ol { border-left: 3px solid #0284c7; padding-left: 18px; } ile kapsayıcıya max-width ve border-radius ekle.'
      ],
      visualChecks(code) {
        const doc = new DOMParser().parseFromString(code, 'text/html');
        const liCount = doc.querySelectorAll('ol li').length;
        const timeCount = doc.querySelectorAll('ol li time[datetime]').length;
        const validContent = Array.from(doc.querySelectorAll('ol li')).filter(li =>
          (li.querySelector('h2, h3, strong')?.textContent || '').trim().length >= 4 &&
          (li.querySelector('p')?.textContent || '').trim().length >= 8
        ).length;
        const hasLine = /border-left\s*:/i.test(code);
        const hasCardCss = /max-width\s*:/i.test(code) && /border-radius\s*:/i.test(code);
        return [
          { name: 'Sıralı liste (<ol>) içinde 4+ etkinlik', ok: liCount >= 4, detail: 'Bulunan <ol><li> sayısı: ' + liCount + ' / 4' },
          { name: 'Her maddede <time datetime="...">', ok: timeCount >= 4, detail: 'Bulunan <time datetime>: ' + timeCount + ' / 4' },
          { name: 'Her oturumda başlık ve açıklama (<p>)', ok: validContent >= 4, detail: 'Eksiksiz oturum sayısı: ' + validContent + ' / 4' },
          { name: 'Sol zaman ekseni çizgisi (border-left)', ok: hasLine, detail: hasLine ? 'border-left tanımlı.' : 'Zaman çizgisi için border-left ekle.' },
          { name: 'Duyarlı kapsayıcı (max-width + border-radius)', ok: hasCardCss, detail: hasCardCss ? 'max-width ve border-radius mevcut.' : 'max-width ve border-radius ekle.' }
        ];
      }
    },
    {
      id: 'html-v46-m3',
      lang: 'html',
      level: 'Orta',
      mode: 'smart',
      topic: 'Tanım Listesi (<dl>) ve Medya Kartı',
      mebCode: 'BT.9.3.2 — Semantik veri listesi ve duyarlı kart bileşeni',
      realLife: 'Okul kütüphanesi dijital kataloğunda kitap kapak görseli, raf bilgisi ve ödünç alma kartı',
      durationMin: 15,
      title: 'Kütüphane Kitap Ödünç Kartı',
      desc: '<article> içinde inline SVG kapak görseli (<img alt="...">), kitap başlığı (<h2>), yazar/raf/sayfa bilgilerini tutan <dl> (<dt>/<dd> en az 2 çift), müsaitlik rozeti ve <button type="button"> içeren yatay/duyarlı bir kitap kartı oluştur. CSS’de Flexbox veya Grid, max-width, border-radius ve box-shadow kullan.',
      inputSpec: '<article>, <img alt>, <h2>, <dl> (>=2 dt/dd), <button type="button">, Flex/Grid + box-shadow',
      expectedOutput: 'Kapak görselli, künye bilgili, durum rozetli ve ödünç düğmeli kütüphane kartı',
      criteria: 'Semantik <article> + erişilebilir kapak (20p) · Başlık + <dl> künye listesi (30p) · Durum rozeti + düğme (20p) · Flex/Grid + gölgeli kart CSS (30p)',
      targetHtml: '<style>body{margin:0;padding:22px;font:14px/1.5 system-ui,sans-serif;background:#f5f3ff;color:#1e1b4b}.kitap{max-width:500px;margin:0 auto;background:#fff;border:1px solid #ddd6fe;border-radius:16px;padding:18px;display:flex;flex-wrap:wrap;gap:16px;align-items:center;box-shadow:0 12px 26px rgba(91,33,182,.12)}.kapak{width:110px;height:148px;border-radius:10px;flex-shrink:0}.bilgi{flex:1;min-width:210px}.rozet{display:inline-block;background:#dcfce7;color:#166534;font-size:11px;font-weight:800;padding:3px 10px;border-radius:999px;margin-bottom:6px}h2{margin:0 0 8px;font-size:18px}dl{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;margin:0 0 12px;font-size:13px}dt{font-weight:700;color:#64748b}dd{margin:0;color:#1e293b}button{padding:9px 14px;border:0;border-radius:10px;background:#5b21b6;color:#fff;font-weight:700;cursor:pointer}</style><article class="kitap"><img class="kapak" src="data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 110 148\'><rect width=\'110\' height=\'148\' rx=\'10\' fill=\'%235b21b6\'/><rect x=\'14\' y=\'20\' width=\'82\' height=\'14\' rx=\'4\' fill=\'%23ddd6fe\'/><rect x=\'14\' y=\'42\' width=\'58\' height=\'8\' rx=\'4\' fill=\'%23a78bfa\'/><circle cx=\'55\' cy=\'100\' r=\'22\' fill=\'%23f5f3ff\'/></svg>" alt="Algoritmalara Giriş kitap kapağı"><div class="bilgi"><span class="rozet" role="status">Rafta Mevcut</span><h2>Algoritmalara Giriş</h2><dl><dt>Yazar</dt><dd>Prof. Dr. Demir Aksoy</dd><dt>Raf Kodu</dt><dd>B-14 · Bilişim</dd><dt>Sayfa</dt><dd>240 sayfa</dd></dl><button type="button">Ödünç Al</button></div></article>',
      starter: '<style>\n  .kitap { background: #fff; padding: 14px; }\n</style>\n<div class="kitap">\n  <h2>Kitap Adı</h2>\n  <p>Yazar bilgisi</p>\n</div>\n',
      solution: '<style>\n  .kitap { max-width: 500px; margin: 0 auto; background: #fff; border: 1px solid #ddd6fe; border-radius: 16px; padding: 18px; display: flex; flex-wrap: wrap; gap: 16px; box-shadow: 0 12px 24px rgba(91,33,182,0.12); font-family: system-ui, sans-serif; }\n  .kapak { width: 110px; height: 148px; border-radius: 10px; }\n  .rozet { display: inline-block; background: #dcfce7; color: #166534; padding: 3px 10px; border-radius: 999px; font-size: 12px; font-weight: 700; }\n  dl { display: grid; grid-template-columns: auto 1fr; gap: 4px 10px; }\n  dt { font-weight: 700; color: #64748b; }\n  dd { margin: 0; }\n  button { padding: 9px 14px; border: 0; border-radius: 10px; background: #5b21b6; color: #fff; font-weight: 700; }\n</style>\n<article class="kitap">\n  <img class="kapak" src="data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 110 148\'><rect width=\'110\' height=\'148\' rx=\'10\' fill=\'%235b21b6\'/><circle cx=\'55\' cy=\'84\' r=\'24\' fill=\'%23ede9fe\'/></svg>" alt="Algoritmalara Giriş kitap kapağı">\n  <div>\n    <span class="rozet" role="status">Rafta Mevcut</span>\n    <h2>Algoritmalara Giriş</h2>\n    <dl>\n      <dt>Yazar</dt><dd>Prof. Dr. Demir Aksoy</dd>\n      <dt>Raf Kodu</dt><dd>B-14 · Bilişim</dd>\n    </dl>\n    <button type="button">Ödünç Al</button>\n  </div>\n</article>\n',
      hints: [
        'Kitap künyesindeki etiket-değer çiftlerini (Yazar, Raf Kodu gibi) düz paragraf yerine HTML’in tanım listesi yapısıyla sun ve kapağa açıklayıcı alternatif metin ver.',
        '<article> içine <img alt="...">, <h2>, en az 2 <dt>/<dd> içeren <dl>, durum rozeti ve <button type="button"> yerleştir.',
        'Kart kapsayıcısına display: flex; flex-wrap: wrap; gap: 16px; max-width: 500px; border-radius: 16px; box-shadow: ...; ekle.'
      ],
      visualChecks(code) {
        const doc = new DOMParser().parseFromString(code, 'text/html');
        const hasArticle = !!doc.querySelector('article');
        const img = doc.querySelector('article img');
        const hasCover = Boolean(img && (img.getAttribute('alt') || '').trim().length >= 4);
        const dtCount = doc.querySelectorAll('article dl dt').length;
        const ddCount = doc.querySelectorAll('article dl dd').length;
        const hasBtn = Boolean(doc.querySelector('article button[type="button"], article button'));
        const hasLayoutCss = /display\s*:\s*(flex|grid)/i.test(code) && /\bgap\s*:/i.test(code) && /box-shadow\s*:/i.test(code) && /border-radius\s*:/i.test(code);
        return [
          { name: 'Semantik <article> ve erişilebilir kapak (<img alt>)', ok: hasArticle && hasCover, detail: hasArticle && hasCover ? 'Kart ve kapak alt metni tam.' : '<article> içine alt="..." niteliği olan kapak <img> ekle.' },
          { name: 'Kitap başlığı (<h2>) ve künye (<dl> 2+ dt/dd)', ok: !!doc.querySelector('article h2') && dtCount >= 2 && ddCount >= 2, detail: 'Künye çifti sayısı: ' + Math.min(dtCount, ddCount) + ' / 2' },
          { name: 'Ödünç alma düğmesi (<button>)', ok: hasBtn, detail: hasBtn ? 'Etkileşim düğmesi mevcut.' : '<article> içine <button type="button"> ekle.' },
          { name: 'Flex/Grid yerleşim, gap, border-radius ve box-shadow', ok: hasLayoutCss, detail: hasLayoutCss ? 'Modern kart stilleri tamam.' : 'display: flex/grid, gap, border-radius ve box-shadow tanımla.' }
        ];
      }
    },
    {
      id: 'html-v46-m4',
      lang: 'html',
      level: 'Orta',
      mode: 'smart',
      topic: 'CSS Grid ile Duyarlı Kadro Kartları',
      mebCode: 'BT.10.3.1 — CSS Grid ile çok sütunlu duyarlı tasarım',
      realLife: 'Okul web sitelerinde branş öğretmenlerini mobil ve masaüstü ekranlara uyumlu kartlarla tanıtma',
      durationMin: 20,
      title: 'Duyarlı Öğretmen Tanıtım Grid’i',
      desc: '<section aria-label="..."> içinde CSS Grid (display: grid, repeat(auto-fit, minmax(...)), gap) ile en az 3 öğretmen <article> kartı oluştur. Her kartta erişilebilir alt metinli avatar (<img>, inline SVG), <h2>/<h3> öğretmen adı ve <p> branş/ders açıklaması bulunsun.',
      inputSpec: '<section aria-label>, >=3 <article> (<img alt> + başlık + <p>), CSS Grid + auto-fit/minmax',
      expectedOutput: 'Geniş ekranda yan yana, dar ekranda tek sütuna inen 3 öğretmen tanıtım kartı',
      criteria: 'Semantik <section aria-label> (20p) · 3+ <article> kartı ve metinler (25p) · Tüm avatarlarda alt niteliği (25p) · CSS Grid & duyarlı sütun (30p)',
      targetHtml: '<style>body{margin:0;padding:22px;font:14px/1.5 system-ui,sans-serif;background:#ecfdf5;color:#064e3b}.kadro{max-width:740px;margin:0 auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:16px}.ogretmen{background:#fff;border:1px solid #a7f3d0;border-radius:16px;padding:18px;text-align:center;box-shadow:0 8px 20px rgba(5,150,105,.1)}.ogretmen img{width:68px;height:68px;border-radius:50%;margin-bottom:8px}h2{margin:4px 0;font-size:16px;color:#065f46}p{margin:0;font-size:13px;color:#475569}</style><section class="kadro" aria-label="Bilişim öğretmenleri kadrosu"><article class="ogretmen"><img src="data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 68 68\'><rect width=\'68\' height=\'68\' rx=\'34\' fill=\'%2310b981\'/><circle cx=\'34\' cy=\'25\' r=\'11\' fill=\'%23fff\'/><path d=\'M16 58c4-12 12-17 18-17s14 5 18 17\' fill=\'%23fff\'/></svg>" alt="Ayşe Yılmaz öğretmen avatarı"><h2>Ayşe Yılmaz</h2><p>Bilişim Teknolojileri · Python ve Algoritma</p></article><article class="ogretmen"><img src="data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 68 68\'><rect width=\'68\' height=\'68\' rx=\'34\' fill=\'%230284c7\'/><circle cx=\'34\' cy=\'25\' r=\'11\' fill=\'%23fff\'/><path d=\'M16 58c4-12 12-17 18-17s14 5 18 17\' fill=\'%23fff\'/></svg>" alt="Mehmet Kaya öğretmen avatarı"><h2>Mehmet Kaya</h2><p>Web Tasarımı · HTML5, CSS3 ve Erişilebilirlik</p></article><article class="ogretmen"><img src="data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 68 68\'><rect width=\'68\' height=\'68\' rx=\'34\' fill=\'%237c3aed\'/><circle cx=\'34\' cy=\'25\' r=\'11\' fill=\'%23fff\'/><path d=\'M16 58c4-12 12-17 18-17s14 5 18 17\' fill=\'%23fff\'/></svg>" alt="Selin Demir öğretmen avatarı"><h2>Selin Demir</h2><p>Robotik Kodlama · Arduino ve Sensörler</p></article></section>',
      starter: '<style>\n  .kadro { padding: 14px; }\n  .ogretmen { background: #fff; padding: 12px; margin-bottom: 10px; }\n</style>\n<div class="kadro">\n  <div class="ogretmen">\n    <h2>Ayşe Yılmaz</h2>\n  </div>\n</div>\n',
      solution: '<style>\n  .kadro { max-width: 740px; margin: 0 auto; display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 16px; font-family: system-ui, sans-serif; }\n  .ogretmen { background: #fff; border: 1px solid #a7f3d0; border-radius: 16px; padding: 18px; text-align: center; }\n  .ogretmen img { width: 68px; height: 68px; border-radius: 50%; }\n</style>\n<section class="kadro" aria-label="Bilişim öğretmenleri kadrosu">\n  <article class="ogretmen">\n    <img src="data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 68 68\'><rect width=\'68\' height=\'68\' rx=\'34\' fill=\'%2310b981\'/></svg>" alt="Ayşe Yılmaz öğretmen avatarı">\n    <h2>Ayşe Yılmaz</h2>\n    <p>Bilişim Teknolojileri · Python ve Algoritma</p>\n  </article>\n  <article class="ogretmen">\n    <img src="data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 68 68\'><rect width=\'68\' height=\'68\' rx=\'34\' fill=\'%230284c7\'/></svg>" alt="Mehmet Kaya öğretmen avatarı">\n    <h2>Mehmet Kaya</h2>\n    <p>Web Tasarımı · HTML5 ve CSS3</p>\n  </article>\n  <article class="ogretmen">\n    <img src="data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 68 68\'><rect width=\'68\' height=\'68\' rx=\'34\' fill=\'%237c3aed\'/></svg>" alt="Selin Demir öğretmen avatarı">\n    <h2>Selin Demir</h2>\n    <p>Robotik Kodlama · Sensör Uygulamaları</p>\n  </article>\n</section>\n',
      hints: [
        'Öğretmen listesini anlamlı bir bölüm etiketi içine al ve her kartı kendi başına anlamlı bir öğe olacak şekilde yapılandır; sütun sayısını sabit vermek yerine ekrana göre esnet.',
        '<section aria-label="..."> içinde 3 <article> ekle; her birinde alt="..." açıklamalı inline SVG <img>, <h2> ad ve <p> branş metni bulunsun.',
        '.kadro kuralına display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 16px; yaz.'
      ],
      visualChecks(code) {
        const doc = new DOMParser().parseFromString(code, 'text/html');
        const hasSection = !!doc.querySelector('section[aria-label], section[aria-labelledby]');
        const cards = Array.from(doc.querySelectorAll('article'));
        const validCards = cards.filter(c =>
          (c.querySelector('h2, h3')?.textContent || '').trim().length >= 4 &&
          (c.querySelector('p')?.textContent || '').trim().length >= 8
        ).length;
        const imgs = Array.from(doc.querySelectorAll('article img'));
        const altOk = imgs.length >= 3 && imgs.every(im => (im.getAttribute('alt') || '').trim().length >= 4);
        const hasGrid = /display\s*:\s*grid/i.test(code) && /\bgap\s*:/i.test(code);
        const hasResp = /auto-fit|auto-fill|minmax\(|@media/i.test(code);
        return [
          { name: 'Erişilebilir <section aria-label="..."> kapsayıcısı', ok: hasSection, detail: hasSection ? 'Bölüm ve ARIA etiketi tanımlı.' : '<section> etiketine aria-label ekle.' },
          { name: 'En az 3 öğretmen <article> kartı (başlık + branş)', ok: validCards >= 3, detail: 'Eksiksiz öğretmen kartı: ' + validCards + ' / 3' },
          { name: 'Tüm avatarlarda erişilebilir alt="..."', ok: altOk, detail: altOk ? 'Tüm avatar alt metinleri tam.' : 'En az 3 <img> ekle ve her birine alt="..." yaz.' },
          { name: 'CSS Grid ve gap boşluğu', ok: hasGrid, detail: hasGrid ? 'display: grid ve gap tanımlı.' : 'display: grid ve gap ekle.' },
          { name: 'Duyarlı sütun kuralı (auto-fit/minmax veya @media)', ok: hasResp, detail: hasResp ? 'Duyarlı sütun yapısı hazır.' : 'repeat(auto-fit, minmax(...)) veya @media kullan.' }
        ];
      }
    },
    {
      id: 'html-v46-i1',
      lang: 'html',
      level: 'İleri',
      mode: 'smart',
      topic: 'Etkileşimli HTML5 Range & Output Hesaplayıcı',
      mebCode: 'BT.10.3.2 — Etkileşimli HTML5 form kontrolleri ve canlı çıktı (<output>)',
      realLife: 'Okul bilişim laboratuvarı aylık elektrik tüketimini sürgü (range) ile anlık simüle eden enerji panosu',
      durationMin: 20,
      title: 'Etkileşimli Enerji Tüketim Hesaplayıcısı (<input range> + <output>)',
      desc: 'Kullanıcının <input type="range" min="1" max="24"> sürgüsüyle günlük çalışma saatini seçebildiği, <output aria-live="polite"> etiketinde aylık kWh tüketimini (saat * 30 * 0.2) anlık güncelleyen bir laboratuvar enerji hesaplayıcısı oluştur. <label for> eşleşmesi, <script> olay dinleyicisi ve duyarlı kart CSS kuralları içermelidir.',
      inputSpec: '<input type="range" min max>, eşleşen <label for>, <output aria-live="polite">, canlı hesap <script>',
      expectedOutput: 'Sürgü hareket ettikçe aylık kWh çıktısını anlık hesaplayan erişilebilir enerji kartı',
      criteria: '<input type="range"> + eşleşen <label for> (25p) · <output aria-live="polite"> (25p) · Canlı input olay dinleyicisi <script> (30p) · Duyarlı kart CSS (20p)',
      targetHtml: '<style>body{margin:0;padding:22px;font:14px/1.5 system-ui,sans-serif;background:#ecfdf5;color:#064e3b}.hesap{max-width:420px;margin:0 auto;background:#fff;border:1px solid #a7f3d0;border-radius:16px;padding:20px;box-shadow:0 12px 26px rgba(5,150,105,.12);display:grid;gap:12px}h2{margin:0;font-size:19px;color:#047857}label{font-weight:700;font-size:13px}input[type="range"]{width:100%;accent-color:#059669}.sonuc{padding:12px;border-radius:12px;background:#d1fae5;text-align:center;font-size:18px;font-weight:800;color:#065f46}</style><section class="hesap"><h2>⚡ Laboratuvar Enerji Hesaplayıcısı</h2><label for="saat">Günlük Kullanım (Saat): <strong>6 saat</strong></label><input id="saat" type="range" min="1" max="24" value="6"><output class="sonuc" aria-live="polite">Aylık Tahmini Tüketim: 36.0 kWh</output></section>',
      starter: '<style>\n  .hesap { background: #fff; padding: 14px; }\n</style>\n<section class="hesap">\n  <h2>Enerji Hesaplayıcısı</h2>\n  <!-- Sürgü, etiket, output ve canlı hesap betiğini ekle -->\n</section>\n',
      solution: '<style>\n  .hesap { max-width: 420px; margin: 0 auto; background: #fff; border: 1px solid #a7f3d0; border-radius: 16px; padding: 20px; font-family: system-ui, sans-serif; display: grid; gap: 10px; }\n  input[type="range"] { width: 100%; }\n  output { display: block; padding: 12px; border-radius: 12px; background: #d1fae5; text-align: center; font-weight: 800; }\n</style>\n<section class="hesap">\n  <h2>Laboratuvar Enerji Hesaplayıcısı</h2>\n  <label for="saat">Günlük Kullanım (Saat)</label>\n  <input id="saat" type="range" min="1" max="24" value="6">\n  <output id="sonuc" for="saat" aria-live="polite">36.0 kWh</output>\n</section>\n<script>\n  const s = document.getElementById("saat");\n  const out = document.getElementById("sonuc");\n  function guncelle() { out.textContent = (Number(s.value) * 30 * 0.2).toFixed(1) + " kWh"; }\n  s.addEventListener("input", guncelle);\n  guncelle();\n</script>\n',
      hints: [
        'Sayısal aralık seçimi için özel HTML5 sürgü kontrolünü (<input type="range">) ve hesap sonucunu ekran okuyuculara duyuran canlı çıktı etiketini (<output>) eşleştir.',
        '<label for="saat"> ile <input id="saat" type="range" min="1" max="24"> bağla; <output id="sonuc" aria-live="polite"> ekle ve "input" olay dinleyicisiyle saat * 30 * 0.2 değerini güncelle.',
        's.addEventListener("input", () => { out.textContent = (Number(s.value) * 30 * 0.2).toFixed(1) + " kWh"; }); ve kapsayıcıda max-width, width: 100%, border-radius kullan.'
      ],
      visualChecks(code) {
        const doc = new DOMParser().parseFromString(code, 'text/html');
        const rng = doc.querySelector('input[type="range"]');
        const hasRangeAndLabel = Boolean(rng && rng.id && doc.querySelector('label[for="' + rng.id + '"]'));
        const out = doc.querySelector('output[aria-live]');
        const hasScript = /<script[\s\S]*addEventListener\s*\(\s*["']input["']|oninput/i.test(code);
        const hasBounds = Boolean(rng && rng.hasAttribute('min') && rng.hasAttribute('max'));
        const hasCss = /max-width\s*:/i.test(code) && /border-radius\s*:/i.test(code);
        return [
          { name: '<input type="range"> ve eşleşen <label for>', ok: hasRangeAndLabel, detail: hasRangeAndLabel ? 'Erişilebilir sürgü kontrolü hazır.' : 'id içeren <input type="range"> ve eşleşen <label for> ekle.' },
          { name: 'min ve max sınır öznitelikleri', ok: hasBounds, detail: hasBounds ? 'min/max aralık sınırları tanımlı.' : 'Sürgüye min="1" ve max="24" ekle.' },
          { name: '<output aria-live="polite"> canlı çıktı alanı', ok: Boolean(out), detail: out ? 'Canlı <output> alanı mevcut.' : 'aria-live="polite" taşıyan <output> etiketi ekle.' },
          { name: 'Canlı input olayı ile hesaplama (<script>)', ok: hasScript, detail: hasScript ? 'input olayıyla anlık hesaplama tanımlı.' : 'addEventListener("input", ...) veya oninput ile çıktıyı güncelle.' },
          { name: 'Duyarlı kart stili (max-width ve border-radius)', ok: hasCss, detail: hasCss ? 'Duyarlı kart CSS kuralları tamam.' : 'Kapsayıcıya max-width ve border-radius ekle.' }
        ];
      }
    },
    {
      id: 'html-v46-i2',
      lang: 'html',
      level: 'İleri',
      mode: 'smart',
      topic: 'Semantik <progress> ve İlerleme Panosu',
      mebCode: 'BT.10.3.1 — Veri görselleştirme bileşenleri ve semantik HTML',
      realLife: 'Çevrimiçi öğrenme portallarında (LMS) öğrencinin ders bazlı ünite tamamlanma oranlarını görselleştirme',
      durationMin: 20,
      title: 'Ders İlerleme Çubuğu Panosu',
      desc: '<main> veya <section aria-label="..."> içinde en az 3 dersin tamamlanma durumunu gösteren bir ilerleme panosu tasarla. Her ders kartında (<article>) ders adı (<h2>), yerel <progress value="..." max="100"> çubuğu ve yüzde metni ("%" içeren) bulunsun. CSS Grid/Flex ile düzenli aralıklar, max-width ve border-radius uygula.',
      inputSpec: '<main>/<section aria-label>, >=3 <article> (<h2> + <progress max="100"> + % metni), Grid/Flex + duyarlı CSS',
      expectedOutput: '3 dersin tamamlanma yüzdelerini yerel ilerleme çubuklarıyla sergileyen modern pano',
      criteria: 'Semantik pano + başlık (20p) · 3+ <progress value max="100"> (30p) · Ders adı ve % metni (25p) · Grid/Flex & duyarlı CSS (25p)',
      targetHtml: '<style>body{margin:0;padding:22px;font:14px/1.5 system-ui,sans-serif;background:#f0fdfa;color:#134e4a}.pano{max-width:560px;margin:0 auto;background:#fff;border:1px solid #99f6e4;border-radius:18px;padding:20px;box-shadow:0 12px 24px rgba(13,148,136,.12)}h1{margin:0 0 14px;font-size:20px}.liste{display:grid;gap:12px}.ders{background:#f8fafc;border:1px solid #ccfbf1;border-radius:12px;padding:12px 14px}.ust{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}h2{margin:0;font-size:15px}strong{color:#0f766e}progress{width:100%;height:12px;accent-color:#0d9488}</style><main class="pano" aria-label="Dönem ders ilerleme panosu"><h1>Dönem Ders İlerleme Panosu</h1><div class="liste"><article class="ders"><div class="ust"><h2>Python Programlama</h2><strong>%85</strong></div><progress value="85" max="100">85%</progress></article><article class="ders"><div class="ust"><h2>Web Tasarımı (HTML/CSS)</h2><strong>%70</strong></div><progress value="70" max="100">70%</progress></article><article class="ders"><div class="ust"><h2>Veritabanı ve SQL</h2><strong>%45</strong></div><progress value="45" max="100">45%</progress></article></div></main>',
      starter: '<style>\n  .pano { background: #fff; padding: 14px; }\n</style>\n<div class="pano">\n  <h1>Dersler</h1>\n  <div>Python: %85</div>\n</div>\n',
      solution: '<style>\n  .pano { max-width: 560px; margin: 0 auto; background: #fff; border: 1px solid #99f6e4; border-radius: 18px; padding: 20px; font-family: system-ui, sans-serif; }\n  .liste { display: grid; gap: 12px; }\n  .ders { background: #f8fafc; border: 1px solid #ccfbf1; border-radius: 12px; padding: 12px 14px; }\n  .ust { display: flex; justify-content: space-between; margin-bottom: 6px; }\n  h2 { margin: 0; font-size: 15px; }\n  progress { width: 100%; height: 12px; accent-color: #0d9488; }\n</style>\n<main class="pano" aria-label="Ders ilerleme panosu">\n  <h1>Dönem Ders İlerleme Panosu</h1>\n  <div class="liste">\n    <article class="ders"><div class="ust"><h2>Python Programlama</h2><strong>%85</strong></div><progress value="85" max="100">85%</progress></article>\n    <article class="ders"><div class="ust"><h2>Web Tasarımı</h2><strong>%70</strong></div><progress value="70" max="100">70%</progress></article>\n    <article class="ders"><div class="ust"><h2>Veritabanı SQL</h2><strong>%45</strong></div><progress value="45" max="100">45%</progress></article>\n  </div>\n</main>\n',
      hints: [
        'Yalnızca metinle yüzde yazmak yerine tarayıcının ve yardımcı teknolojilerin ilerleme oranını doğrudan anlayabileceği yerel HTML5 etiketini kullan.',
        '<main> içinde en az 3 <article> kartı oluştur; her kartta <h2> ders adı, "%" içeren yüzde metni ve <progress value="85" max="100"> etiketi yer alsın.',
        'Kart listesi için display: grid; gap: 12px;, ilerleme çubuğu için progress { width: 100%; } ve pano için max-width ile border-radius tanımla.'
      ],
      visualChecks(code) {
        const doc = new DOMParser().parseFromString(code, 'text/html');
        const hasMain = Boolean(doc.querySelector('main, section[aria-label], section[aria-labelledby]') && doc.querySelector('h1, h2'));
        const progs = Array.from(doc.querySelectorAll('article progress[value][max]'));
        const validCards = Array.from(doc.querySelectorAll('article')).filter(a =>
          (a.querySelector('h2, h3')?.textContent || '').trim().length >= 3 && /%/.test(a.textContent)
        ).length;
        const hasLayout = /display\s*:\s*(grid|flex)/i.test(code) && /\bgap\s*:/i.test(code);
        const hasCss = /max-width\s*:/i.test(code) && /border-radius\s*:/i.test(code);
        return [
          { name: 'Semantik pano (<main>/<section>) ve ana başlık', ok: hasMain, detail: hasMain ? 'Pano bölgesi ve başlığı tanımlı.' : '<main> veya <section aria-label> ile ana başlık ekle.' },
          { name: 'En az 3 <article> içinde <progress value max>', ok: progs.length >= 3, detail: 'Bulunan <progress> sayısı: ' + progs.length + ' / 3' },
          { name: 'Her kartta ders başlığı ve "%" oranı', ok: validCards >= 3, detail: 'Başlık ve yüzde içeren kart: ' + validCards + ' / 3' },
          { name: 'Grid/Flex düzeni ve gap aralığı', ok: hasLayout, detail: hasLayout ? 'Düzen ve gap tanımlı.' : 'display: grid/flex ve gap ekle.' },
          { name: 'Duyarlı pano stili (max-width + border-radius)', ok: hasCss, detail: hasCss ? 'max-width ve border-radius mevcut.' : 'max-width ve border-radius ekle.' }
        ];
      }
    },
    {
      id: 'html-v46-i3',
      lang: 'html',
      level: 'İleri',
      mode: 'smart',
      topic: 'Erişilebilirlik Araç Çubuğu ve DOM Olayları',
      mebCode: 'BT.10.3.3 — JavaScript DOM olayları ve web erişilebilirliği',
      realLife: 'Eğitim ve haber sitelerinde okuma kolaylığı için koyu tema ve yazı boyutu ayar çubuğu',
      durationMin: 25,
      title: 'Etkileşimli Tema ve Yazı Boyutu Erişilebilirlik Çubuğu',
      desc: 'role="toolbar" araç çubuğu içinde en az 3 kontrol düğmesi (Yazı Küçült A-, Yazı Büyüt A+, Koyu Tema), örnek okuma alanı (<article>) ve aria-live="polite" durum bildirimi içeren bir erişilebilirlik bileşeni geliştir. <script> içinde addEventListener ile yazı boyutunu ve koyu tema sınıfını canlı güncelle.',
      inputSpec: 'role="toolbar" (>=3 button), <article> metin alanı, aria-live="polite", <script> DOM güncellemesi, CSS değişken/tema',
      expectedOutput: 'Tıklandığında yazı boyutunu ve koyu/açık temayı anlık değiştiren erişilebilir okuma bileşeni',
      criteria: 'role="toolbar" + 3 düğme (20p) · <article> + aria-live="polite" (20p) · JS addEventListener etkileşimi (25p) · Dinamik tema/boyut DOM güncellemesi (20p) · CSS tema & duyarlılık (15p)',
      targetHtml: '<style>body{margin:0;padding:22px;font:15px/1.6 system-ui,sans-serif;background:#f1f5f9;color:#0f172a}.kutu{--bg:#ffffff;--fg:#0f172a;max-width:520px;margin:0 auto;background:var(--bg);color:var(--fg);border:1px solid #cbd5e1;border-radius:16px;padding:18px;box-shadow:0 10px 24px rgba(15,23,42,.1)}.kutu.koyu{--bg:#0f172a;--fg:#f8fafc;border-color:#334155}.cubuk{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}.cubuk button{padding:7px 12px;border:1px solid #94a3b8;border-radius:8px;background:#e2e8f0;color:#0f172a;font-weight:700;cursor:pointer}.durum{font-size:12px;color:#475569;margin-bottom:10px}.kutu.koyu .durum{color:#94a3b8}article h2{margin:0 0 6px;font-size:1.25em}article p{margin:0}</style><section class="kutu"><div class="cubuk" role="toolbar" aria-label="Okuma erişilebilirlik araçları"><button type="button">A- Küçült</button><button type="button">A+ Büyüt</button><button type="button" aria-pressed="false">Koyu Tema</button></div><div class="durum" aria-live="polite">Yazı boyutu: 16px · Açık Tema</div><article><h2>Dijital Erişilebilirlik Neden Önemlidir?</h2><p>Esnek yazı boyutu ve yüksek kontrast seçenekleri, her öğrencinin ders materyallerini rahatça okumasını sağlar.</p></article></section>',
      starter: '<style>\n  .kutu { background: #fff; padding: 14px; }\n</style>\n<section class="kutu">\n  <button type="button">Tema</button>\n  <p>Örnek okuma metni.</p>\n</section>\n',
      solution: '<style>\n  .kutu { --bg: #ffffff; --fg: #0f172a; max-width: 520px; margin: 0 auto; background: var(--bg); color: var(--fg); border: 1px solid #cbd5e1; border-radius: 16px; padding: 18px; font-family: system-ui, sans-serif; }\n  .kutu.koyu { --bg: #0f172a; --fg: #f8fafc; }\n  .cubuk { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px; }\n  .cubuk button { padding: 7px 12px; border: 1px solid #94a3b8; border-radius: 8px; font-weight: 700; cursor: pointer; }\n  .durum { font-size: 12px; margin-bottom: 10px; }\n</style>\n<section class="kutu" id="kutu">\n  <div class="cubuk" role="toolbar" aria-label="Erişilebilirlik araçları">\n    <button type="button" id="kucult">A-</button>\n    <button type="button" id="buyut">A+</button>\n    <button type="button" id="tema" aria-pressed="false">Koyu Tema</button>\n  </div>\n  <div class="durum" id="durum" aria-live="polite">Yazı boyutu: 16px · Açık Tema</div>\n  <article id="metin">\n    <h2>Dijital Erişilebilirlik</h2>\n    <p>Esnek yazı boyutu ve kontrast seçenekleri her öğrencinin ders içeriklerini rahatça okumasını sağlar.</p>\n  </article>\n</section>\n<script>\n  let boyut = 16;\n  const kutu = document.getElementById("kutu");\n  const metin = document.getElementById("metin");\n  const durum = document.getElementById("durum");\n  const temaBtn = document.getElementById("tema");\n  function guncelle() {\n    metin.style.fontSize = boyut + "px";\n    const koyu = kutu.classList.contains("koyu");\n    durum.textContent = "Yazı boyutu: " + boyut + "px · " + (koyu ? "Koyu Tema" : "Açık Tema");\n  }\n  document.getElementById("kucult").addEventListener("click", () => { boyut = Math.max(12, boyut - 2); guncelle(); });\n  document.getElementById("buyut").addEventListener("click", () => { boyut = Math.min(24, boyut + 2); guncelle(); });\n  temaBtn.addEventListener("click", () => {\n    const koyu = kutu.classList.toggle("koyu");\n    temaBtn.setAttribute("aria-pressed", String(koyu));\n    guncelle();\n  });\n</script>\n',
      hints: [
        'Kullanıcı kontrollerini bir araç çubuğu rolü altında grupla; yapılan her değişikliğin ekran okuyuculara da duyurulması için canlı durum bölgesi ekle.',
        'role="toolbar" içine A-, A+ ve Tema düğmeleri koy, okuma metnini <article> içine al ve <script> içinde addEventListener("click", ...) bağla.',
        'Tıklamalarda metin.style.fontSize ve kutu.classList.toggle("koyu") ile tema sınıfını değiştir; durum.textContent değerini ve CSS değişkenlerini (--bg, --fg) güncelle.'
      ],
      visualChecks(code) {
        const doc = new DOMParser().parseFromString(code, 'text/html');
        const toolbar = doc.querySelector('[role="toolbar"]');
        const btns = toolbar ? toolbar.querySelectorAll('button').length : 0;
        const hasArticleLive = Boolean(doc.querySelector('article') && doc.querySelector('[aria-live="polite"], [role="status"]'));
        const scriptText = Array.from(doc.querySelectorAll('script')).map(s => s.textContent).join('\n');
        const hasListener = /addEventListener\s*\(/i.test(scriptText);
        const hasDomUpdate = /(classList|style\.fontSize|setProperty)/i.test(scriptText) && /(textContent|innerText|aria-pressed)/i.test(scriptText);
        const hasThemeCss = /--[a-z]/i.test(code) && /max-width\s*:/i.test(code) && /border-radius\s*:/i.test(code);
        return [
          { name: 'role="toolbar" içinde en az 3 kontrol düğmesi', ok: Boolean(toolbar && btns >= 3), detail: 'Araç çubuğu düğme sayısı: ' + btns + ' / 3' },
          { name: 'Okuma alanı (<article>) ve aria-live="polite"', ok: hasArticleLive, detail: hasArticleLive ? '<article> ve canlı durum alanı hazır.' : '<article> ve aria-live="polite" ekle.' },
          { name: '<script> içinde addEventListener kullanımı', ok: hasListener, detail: hasListener ? 'Olay dinleyicileri tanımlı.' : '<script> içinde addEventListener ekle.' },
          { name: 'Dinamik tema/boyut ve durum metni güncellemesi', ok: hasDomUpdate, detail: hasDomUpdate ? 'Tema/yazı boyutu DOM güncellemesi mevcut.' : 'classList/style.fontSize ve textContent güncellemesi yaz.' },
          { name: 'CSS değişkenleri (--), max-width ve border-radius', ok: hasThemeCss, detail: hasThemeCss ? 'Tema değişkenleri ve kart stili tamam.' : 'CSS değişkeni (--), max-width ve border-radius ekle.' }
        ];
      }
    },
    {
      id: 'html-v46-i4',
      lang: 'html',
      level: 'İleri',
      mode: 'smart',
      topic: 'Etkileşimli Kategori Filtreleme ve Veri Nitelikleri',
      mebCode: 'BT.10.3.3 — DOM filtreleme, data-* nitelikleri ve dinamik arayüz',
      realLife: 'Okul kulüp portalında öğrencilerin Yazılım, Robotik veya Tasarım etkinliklerini tek tıkla filtrelemesi',
      durationMin: 25,
      title: 'Filtrelenebilir Kulüp Etkinlik Listesi',
      desc: 'En az 3 kategori filtresi düğmesi (Tümü, Yazılım, Robotik; data-filtre veya data-kat niteliğiyle), en az 4 adet kategori bilgili etkinlik kartı (<article data-kat="...">) ve görünür etkinlik sayısını bildiren aria-live="polite" sayacı oluştur. <script> içinde addEventListener ile seçilen kategoriye göre kartları gizle/göster ve sayacı güncelle.',
      inputSpec: '>=3 filtre <button data-...>, >=4 <article data-...>, aria-live="polite", <script> filtreleme, Grid/Flex CSS',
      expectedOutput: 'Kategori düğmelerine tıklandığında etkinlik kartlarını ve sayacı anlık güncelleyen liste',
      criteria: '3+ data-* filtre düğmesi (20p) · 4+ data-* etkinlik kartı (20p) · aria-live sonuç sayacı (15p) · JS addEventListener filtre mantığı (25p) · Grid/Flex & duyarlı CSS (20p)',
      targetHtml: '<style>body{margin:0;padding:22px;font:14px/1.5 system-ui,sans-serif;background:#fff1f2;color:#4c0519}.panel{max-width:620px;margin:0 auto;background:#fff;border:1px solid #fecdd3;border-radius:18px;padding:20px;box-shadow:0 12px 24px rgba(190,18,60,.1)}h1{margin:0 0 12px;font-size:20px}.filtreler{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px}.filtreler button{padding:7px 14px;border:1px solid #fda4af;border-radius:999px;background:#fff1f2;color:#9f1239;font-weight:700;cursor:pointer}.filtreler button[aria-pressed="true"]{background:#be123c;color:#fff;border-color:#be123c}.sayac{font-size:13px;color:#881337;font-weight:700;margin-bottom:12px}.kartlar{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}.kart{background:#fff8f8;border:1px solid #ffe4e6;border-radius:12px;padding:12px}.kart h2{margin:0 0 4px;font-size:15px}.kart p{margin:0;font-size:13px;color:#475569}</style><section class="panel"><h1>Kulüp Etkinlik Takvimi</h1><div class="filtreler" role="group" aria-label="Kategori filtreleri"><button type="button" data-filtre="tumu" aria-pressed="true">Tümü</button><button type="button" data-filtre="yazilim" aria-pressed="false">Yazılım</button><button type="button" data-filtre="robotik" aria-pressed="false">Robotik</button></div><div class="sayac" aria-live="polite">4 etkinlik gösteriliyor</div><div class="kartlar"><article class="kart" data-kat="yazilim"><h2>Python Oyun Atölyesi</h2><p>Salı 15:30 · Lab 1</p></article><article class="kart" data-kat="robotik"><h2>Arduino Sensör Günü</h2><p>Çarşamba 16:00 · Atölye</p></article><article class="kart" data-kat="yazilim"><h2>Web Erişilebilirlik Semineri</h2><p>Perşembe 15:00 · Lab 2</p></article><article class="kart" data-kat="robotik"><h2>Çizgi İzleyen Yarışması</h2><p>Cuma 14:30 · Spor Salonu</p></article></div></section>',
      starter: '<style>\n  .panel { background: #fff; padding: 14px; }\n</style>\n<section class="panel">\n  <h1>Etkinlikler</h1>\n  <button type="button">Tümü</button>\n  <div>Python Atölyesi</div>\n</section>\n',
      solution: '<style>\n  .panel { max-width: 620px; margin: 0 auto; background: #fff; border: 1px solid #fecdd3; border-radius: 18px; padding: 20px; font-family: system-ui, sans-serif; }\n  .filtreler { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px; }\n  .filtreler button { padding: 7px 14px; border: 1px solid #fda4af; border-radius: 999px; background: #fff1f2; font-weight: 700; cursor: pointer; }\n  .kartlar { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; }\n  .kart { background: #fff8f8; border: 1px solid #ffe4e6; border-radius: 12px; padding: 12px; }\n</style>\n<section class="panel">\n  <h1>Kulüp Etkinlik Takvimi</h1>\n  <div class="filtreler" role="group" aria-label="Kategori filtreleri">\n    <button type="button" data-filtre="tumu" aria-pressed="true">Tümü</button>\n    <button type="button" data-filtre="yazilim" aria-pressed="false">Yazılım</button>\n    <button type="button" data-filtre="robotik" aria-pressed="false">Robotik</button>\n  </div>\n  <div id="sayac" aria-live="polite">4 etkinlik gösteriliyor</div>\n  <div class="kartlar">\n    <article class="kart" data-kat="yazilim"><h2>Python Oyun Atölyesi</h2><p>Salı 15:30</p></article>\n    <article class="kart" data-kat="robotik"><h2>Arduino Sensör Günü</h2><p>Çarşamba 16:00</p></article>\n    <article class="kart" data-kat="yazilim"><h2>Web Erişilebilirlik</h2><p>Perşembe 15:00</p></article>\n    <article class="kart" data-kat="robotik"><h2>Robot Yarışması</h2><p>Cuma 14:30</p></article>\n  </div>\n</section>\n<script>\n  const butonlar = document.querySelectorAll("[data-filtre]");\n  const kartlar = document.querySelectorAll("[data-kat]");\n  const sayac = document.getElementById("sayac");\n  butonlar.forEach(btn => btn.addEventListener("click", () => {\n    const secim = btn.dataset.filtre;\n    let gorunur = 0;\n    kartlar.forEach(k => {\n      const goster = secim === "tumu" || k.dataset.kat === secim;\n      k.hidden = !goster;\n      if (goster) gorunur++;\n    });\n    sayac.textContent = gorunur + " etkinlik gösteriliyor";\n  }));\n</script>\n',
      hints: [
        'Her düğmeye hangi kategoriyi süzmek istediğini, her etkinlik kartına da hangi kategoriye ait olduğunu HTML özel veri nitelikleriyle işaretle.',
        'En az 3 <button data-filtre="...">, 4 <article data-kat="..."> ve aria-live="polite" sayaç alanı ekle; <script> içinde her düğmeye tıklama dinleyicisi bağla.',
        'Tıklamada secim === "tumu" || k.dataset.kat === secim koşuluna göre k.hidden değerini ve sayac.textContent metnini güncelle.'
      ],
      visualChecks(code) {
        const doc = new DOMParser().parseFromString(code, 'text/html');
        const filterBtns = doc.querySelectorAll('button[data-filtre], button[data-filter], button[data-kat]').length;
        const cards = doc.querySelectorAll('article[data-kat], article[data-category], li[data-kat], li[data-category]').length;
        const hasLive = Boolean(doc.querySelector('[aria-live="polite"], [role="status"]'));
        const scriptText = Array.from(doc.querySelectorAll('script')).map(s => s.textContent).join('\n');
        const hasJs = /addEventListener\s*\(/i.test(scriptText) && /(hidden|style\.display)/i.test(scriptText) && /(textContent|innerText)/i.test(scriptText);
        const hasCss = /display\s*:\s*(grid|flex)/i.test(code) && /max-width\s*:/i.test(code) && /border-radius\s*:/i.test(code);
        return [
          { name: 'En az 3 veri nitelikli filtre düğmesi', ok: filterBtns >= 3, detail: 'Bulunan filtre düğmesi: ' + filterBtns + ' / 3' },
          { name: 'En az 4 kategorili etkinlik kartı (data-kat)', ok: cards >= 4, detail: 'Bulunan kategorili kart: ' + cards + ' / 4' },
          { name: 'Canlı sonuç sayacı (aria-live="polite")', ok: hasLive, detail: hasLive ? 'Canlı sayaç alanı mevcut.' : 'Sonuç sayacına aria-live="polite" ekle.' },
          { name: 'JavaScript filtreleme ve sayaç güncellemesi', ok: hasJs, detail: hasJs ? 'Dinamik filtreleme mantığı mevcut.' : '<script> içinde addEventListener, hidden/display ve textContent kullan.' },
          { name: 'Grid/Flex düzeni, max-width ve border-radius', ok: hasCss, detail: hasCss ? 'Duyarlı kart düzeni tamam.' : 'display: grid/flex, max-width ve border-radius ekle.' }
        ];
      }
    },

    // =========================================================================
    // JAVASCRIPT GÖREVLERİ (9 Görev: 2 Başlangıç, 3 Orta, 4 İleri)
    // =========================================================================
    {
      id: 'js-v46-b1',
      lang: 'js',
      level: 'Başlangıç',
      mode: 'smart',
      topic: 'Koşul Yapıları ve Kademeli Ücretlendirme',
      mebCode: 'BT.10.2.1 — JavaScript karar yapıları ve aritmetik işlemler',
      realLife: 'Otopark bariyer otomasyonlarında kalış süresine göre kademeli park ücreti hesaplama',
      durationMin: 10,
      title: 'Otopark Süre Ücret Hesabı',
      desc: 'Bir araç otoparkta saat = 5 saat kalmıştır. Tarife: ilk 1 saat ücretsiz (0 TL), 2. ve 3. saatler saat başı 30 TL, 3 saatten sonraki her ek saat 20 TL’dir. Toplam otopark ücretini (100) hesaplayıp console.log() ile yazdır.',
      inputSpec: 'saat = 5 (1. saat: 0 TL, 2-3. saatler: 30 TL/saat, 3+ saatler: 20 TL/saat)',
      expectedOutput: '100',
      criteria: 'Koşul basamaklarının kurulması (40p) · Kademeli saat ücreti hesabı (40p) · Doğru console.log çıktısı (20p)',
      starter: 'const saat = 5;\n// Kademeli otopark ücretini hesaplayıp console.log() ile yazdır\n',
      solution: 'const saat = 5;\nlet ucret = 0;\nif (saat <= 1) {\n  ucret = 0;\n} else if (saat <= 3) {\n  ucret = (saat - 1) * 30;\n} else {\n  ucret = 2 * 30 + (saat - 3) * 20;\n}\nconsole.log(ucret);\n',
      hints: [
        'Toplam 5 saati tarife dilimlerine böl: ilk 1 saat ücretsiz, sonraki 2 saat orta tarifede, kalan saatler ise ek saat tarifesinde ücretlendirilir.',
        'if / else if / else zinciri kur; saat > 3 durumunda 2. ve 3. saatlerin sabit toplamı (2 * 30) üzerine (saat - 3) * 20 ekle.',
        'ucret = 2 * 30 + (saat - 3) * 20;\nconsole.log(ucret);'
      ],
      expectedOut: '100'
    },
    {
      id: 'js-v46-b2',
      lang: 'js',
      level: 'Başlangıç',
      mode: 'smart',
      topic: 'Aritmetik Formüller ve Birim Dönüşümü',
      mebCode: 'BT.10.2.1 — Değişkenler, aritmetik ve birim dönüşümü',
      realLife: 'Okul aydınlatmalarını LED ampullere dönüştürerek aylık elektrik tasarrufunu kWh cinsinden ölçme',
      durationMin: 10,
      title: 'Enerji Tasarrufu LED Watt Farkı',
      desc: 'Bir okulda adet = 20 adet eskiWatt = 60 W ampul, yeniWatt = 10 W LED ampullerle değiştiriliyor. Ampuller günde gunlukSaat = 6 saat, ayda gun = 25 gün çalışıyor. Aylık toplam enerji tasarrufunu kWh cinsinden (Watt-saat / 1000) hesaplayıp "<deger> kWh" biçiminde ("150 kWh") console.log() ile yazdır.',
      inputSpec: 'adet = 20, eskiWatt = 60, yeniWatt = 10, gunlukSaat = 6, gun = 25',
      expectedOutput: '150 kWh',
      criteria: 'Ampul başına güç farkı ve süre hesabı (40p) · kWh birim dönüşümü (/ 1000) (35p) · Birimli çıktı biçimi (25p)',
      starter: 'const adet = 20;\nconst eskiWatt = 60;\nconst yeniWatt = 10;\nconst gunlukSaat = 6;\nconst gun = 25;\n// Aylık toplam kWh tasarrufunu "<deger> kWh" biçiminde yazdır\n',
      solution: 'const adet = 20;\nconst eskiWatt = 60;\nconst yeniWatt = 10;\nconst gunlukSaat = 6;\nconst gun = 25;\nconst tasarrufKwh = (adet * (eskiWatt - yeniWatt) * gunlukSaat * gun) / 1000;\nconsole.log(`${tasarrufKwh} kWh`);\n',
      hints: [
        'Önce tek bir ampulde kazanılan güç farkını düşün, ardından ampul sayısı ve aylık toplam çalışma saatiyle çarparak kilovat-saat birimine dönüştür.',
        'Watt-saat cinsinden bulduğun toplam tasarrufu 1000’e bölerek kWh değerini elde et ve şablon metinle sonuna " kWh" ekle.',
        'const tasarrufKwh = (adet * (eskiWatt - yeniWatt) * gunlukSaat * gun) / 1000;\nconsole.log(`${tasarrufKwh} kWh`);'
      ],
      expectedOut: '150 kWh'
    },
    {
      id: 'js-v46-m1',
      lang: 'js',
      level: 'Orta',
      mode: 'smart',
      topic: 'Nesne Dizisi Filtreleme ve Eşleme',
      mebCode: 'BT.10.2.2 — Dizi metotları (filter, map) ile veri analizi',
      realLife: 'Sağlık ve spor uygulamalarında haftalık günlük adım hedefine ulaşan günlerin raporlanması',
      durationMin: 15,
      title: 'Haftalık Adım Hedefini Geçen Günler',
      desc: 'Verilen hafta dizisinde günlük hedef = 8000 adım ve üzerine ulaşan günleri filtrele. Hedefi geçen gün sayısını ve gün adlarını virgülle birleştirerek "<adet> gün: <günler>" biçiminde ("4 gün: Pzt,Çar,Cum,Paz") console.log() ile yazdır.',
      inputSpec: 'hedef = 8000 ve 7 günlük { gun, adim } dizisi',
      expectedOutput: '4 gün: Pzt,Çar,Cum,Paz',
      criteria: 'Eşik (>= 8000) filtrelemesi (40p) · Gün adlarının çıkarılıp birleştirilmesi (35p) · İstenen rapor biçimi (25p)',
      starter: 'const hedef = 8000;\nconst hafta = [\n  { gun: "Pzt", adim: 8450 },\n  { gun: "Sal", adim: 6200 },\n  { gun: "Çar", adim: 9100 },\n  { gun: "Per", adim: 7950 },\n  { gun: "Cum", adim: 8000 },\n  { gun: "Cmt", adim: 5400 },\n  { gun: "Paz", adim: 10300 }\n];\n// Hedefi geçen gün sayısını ve adlarını istenen biçimde yazdır\n',
      solution: 'const hedef = 8000;\nconst hafta = [\n  { gun: "Pzt", adim: 8450 },\n  { gun: "Sal", adim: 6200 },\n  { gun: "Çar", adim: 9100 },\n  { gun: "Per", adim: 7950 },\n  { gun: "Cum", adim: 8000 },\n  { gun: "Cmt", adim: 5400 },\n  { gun: "Paz", adim: 10300 }\n];\nconst basarili = hafta.filter(g => g.adim >= hedef);\nconst gunler = basarili.map(g => g.gun).join(",");\nconsole.log(`${basarili.length} gün: ${gunler}`);\n',
      hints: [
        'Önce yalnızca adım sayısı hedefe eşit veya büyük olan günleri ayır, sonra bu günlerin yalnızca kısa adlarını alıp aralarına virgül koy.',
        'hafta.filter(g => g.adim >= hedef) ile yeni dizi oluştur; ardından .map(g => g.gun).join(",") ile gün listesini metne çevir.',
        'const basarili = hafta.filter(g => g.adim >= hedef);\nconsole.log(`${basarili.length} gün: ${basarili.map(g => g.gun).join(",")}`);'
      ],
      expectedOut: '4 gün: Pzt,Çar,Cum,Paz'
    },
    {
      id: 'js-v46-m2',
      lang: 'js',
      level: 'Orta',
      mode: 'smart',
      topic: 'Düzenli İfadeler (RegExp) ile Veri Doğrulama',
      mebCode: 'BT.10.2.2 — Metin işleme ve biçim doğrulama kuralları',
      realLife: 'Lojistik ve kargo sistemlerinde hatalı girilen takip kodlarını anlık biçim denetimiyle ayıklama',
      durationMin: 15,
      title: 'Kargo Takip Kodu Doğrulama',
      desc: 'Geçerli bir kargo takip kodu "TR-" ile başlamalı, hemen ardından tam 6 rakam gelmeli ve tek bir büyük İngilizce harf (A-Z) ile bitmelidir (ör. TR-482910K). Verilen kodlar dizisinden yalnızca geçerli kodları seçip virgülle birleştirerek ("TR-482910K,TR-905112M") console.log() ile yazdır.',
      inputSpec: 'kodlar = ["TR-482910K", "TR-12345A", "UK-482910K", "TR-905112M", "TR-4829109", "TR-482910k"]',
      expectedOutput: 'TR-482910K,TR-905112M',
      criteria: 'Ön ek, 6 rakam ve büyük harf son ek kuralı (50p) · Geçerli kodların filtrelenmesi (30p) · Virgüllü çıktı (20p)',
      starter: 'const kodlar = ["TR-482910K", "TR-12345A", "UK-482910K", "TR-905112M", "TR-4829109", "TR-482910k"];\n// Yalnızca kurala uyan kargo kodlarını virgülle birleştirip yazdır\n',
      solution: 'const kodlar = ["TR-482910K", "TR-12345A", "UK-482910K", "TR-905112M", "TR-4829109", "TR-482910k"];\nconst desen = /^TR-\\d{6}[A-Z]$/;\nconst gecerli = kodlar.filter(k => desen.test(k));\nconsole.log(gecerli.join(","));\n',
      hints: [
        'Bir kodun geçerli sayılması için baştan sona üç koşulu birden sağlaması gerekir: sabit ön ek, tam altı basamaklı sayı bölümü ve sonda tek bir büyük harf.',
        'Düzenli ifadede satır başı (^), satır sonu ($), rakam tekrarı (\\d{6}) ve büyük harf aralığı ([A-Z]) belirteçlerini kullanarak filter() ile test et.',
        'const desen = /^TR-\\d{6}[A-Z]$/;\nconsole.log(kodlar.filter(k => desen.test(k)).join(","));'
      ],
      expectedOut: 'TR-482910K,TR-905112M'
    },
    {
      id: 'js-v46-m3',
      lang: 'js',
      level: 'Orta',
      mode: 'smart',
      topic: 'Arama, Filtreleme ve Sıralama',
      mebCode: 'BT.10.2.2 — Koleksiyonlarda arama, filtreleme ve sıralama',
      realLife: 'Okul kütüphanesi arama ekranında anahtar kelimeye uyan müsait kitapları yayın yılına göre sıralama',
      durationMin: 15,
      title: 'Kütüphane Kitap Arama ve Sıralama',
      desc: 'Verilen kitaplar dizisinde musait: true olan ve başlığında büyük/küçük harf duyarsız "python" kelimesi geçen kitapları seç. Seçilen kitapları yayın yılına (yil) göre yeniden eskiye (büyükten küçüğe) sırala ve başlıklarını " | " ile birleştirerek ("Python Veri Bilimi | Modern Python Rehberi") console.log() ile yazdır.',
      inputSpec: 'kitaplar: 5 kitap nesnesi ({ baslik, yil, musait })',
      expectedOutput: 'Python Veri Bilimi | Modern Python Rehberi',
      criteria: 'Müsaitlik ve büyük/küçük harf duyarsız arama (45p) · Yayın yılına göre azalan sıralama (35p) · İstenen biçimde birleştirme (20p)',
      starter: 'const kitaplar = [\n  { baslik: "Modern Python Rehberi", yil: 2022, musait: true },\n  { baslik: "Web Tasarım Temelleri", yil: 2024, musait: true },\n  { baslik: "PYTHON ile Algoritma", yil: 2025, musait: false },\n  { baslik: "Python Veri Bilimi", yil: 2024, musait: true },\n  { baslik: "Veritabanı SQL", yil: 2021, musait: true }\n];\n// Müsait ve "python" içeren kitapları yıla göre yeniden eskiye sıralayıp yazdır\n',
      solution: 'const kitaplar = [\n  { baslik: "Modern Python Rehberi", yil: 2022, musait: true },\n  { baslik: "Web Tasarım Temelleri", yil: 2024, musait: true },\n  { baslik: "PYTHON ile Algoritma", yil: 2025, musait: false },\n  { baslik: "Python Veri Bilimi", yil: 2024, musait: true },\n  { baslik: "Veritabanı SQL", yil: 2021, musait: true }\n];\nconst sonuc = kitaplar\n  .filter(k => k.musait && k.baslik.toLowerCase().includes("python"))\n  .sort((a, b) => b.yil - a.yil)\n  .map(k => k.baslik)\n  .join(" | ");\nconsole.log(sonuc);\n',
      hints: [
        'İki filtre koşulunu aynı anda uygula: kitabın ödünç alınabilir olması ve başlık metninin harf büyüklüğünden bağımsız aranan kelimeyi içermesi.',
        'Başlığı .toLowerCase().includes("python") ile kontrol et; filtrelenen diziyi .sort((a, b) => b.yil - a.yil) ile yeniden eskiye sırala.',
        'const sonuc = kitaplar.filter(k => k.musait && k.baslik.toLowerCase().includes("python")).sort((a, b) => b.yil - a.yil).map(k => k.baslik).join(" | ");\nconsole.log(sonuc);'
      ],
      expectedOut: 'Python Veri Bilimi | Modern Python Rehberi'
    },
    {
      id: 'js-v46-i1',
      lang: 'js',
      level: 'İleri',
      mode: 'smart',
      topic: 'Kayan Pencere (Sliding Window) ve Sensör Verisi',
      mebCode: 'BT.10.2.3 — Algoritma geliştirme ve sensör verisi filtreleme',
      realLife: 'Akıllı sera sıcaklık sensörlerindeki ani dalgalanmaları yumuşatmak için 3 ölçümlük hareketli ortalama alma',
      durationMin: 20,
      title: 'Sensör Ölçümü Hareketli Ortalaması',
      desc: 'Sera sensöründen alınan olcumler = [20, 23, 26, 23, 29, 32] dizisi üzerinde pencere boyutu k = 3 olan hareketli ortalamayı hesapla (ardışık her 3 ölçümün aritmetik ortalaması). Elde edilen değerleri virgülle birleştirerek ("23,24,26,28") console.log() ile yazdır.',
      inputSpec: 'olcumler = [20, 23, 26, 23, 29, 32], pencere k = 3',
      expectedOutput: '23,24,26,28',
      criteria: 'Kayan pencere sınırlarının kurulması (40p) · Pencere toplamı ve ortalama hesabı (40p) · Virgüllü çıktı biçimi (20p)',
      starter: 'const olcumler = [20, 23, 26, 23, 29, 32];\nconst k = 3;\n// 3 ölçümlük hareketli ortalamaları hesaplayıp virgülle birleştirerek yazdır\n',
      solution: 'const olcumler = [20, 23, 26, 23, 29, 32];\nconst k = 3;\nconst ortalamalar = [];\nfor (let i = 0; i <= olcumler.length - k; i++) {\n  let toplam = 0;\n  for (let j = i; j < i + k; j++) {\n    toplam += olcumler[j];\n  }\n  ortalamalar.push(toplam / k);\n}\nconsole.log(ortalamalar.join(","));\n',
      hints: [
        '6 elemanlık bir dizide 3’erli grupların dizi sonundan taşmaması için başlangıç indeksinin nerede durması gerektiğini belirle.',
        'i = 0’dan olcumler.length - k değerine kadar ilerleyip her pencerede i, i+1, i+2 elemanlarının toplamını k’ye böl ve yeni diziye ekle.',
        'for (let i = 0; i <= olcumler.length - k; i++) {\n  const pencere = olcumler.slice(i, i + k);\n  ortalamalar.push(pencere.reduce((a, b) => a + b, 0) / k);\n}\nconsole.log(ortalamalar.join(","));'
      ],
      expectedOut: '23,24,26,28'
    },
    {
      id: 'js-v46-i2',
      lang: 'js',
      level: 'İleri',
      mode: 'smart',
      topic: 'Veri Gruplama (reduce) ve Eşik Raporlama',
      mebCode: 'BT.10.2.3 — Veri gruplama ve kural tabanlı raporlama',
      realLife: 'Okul devamsızlık takibinde öğrenci bazlı özürsüz gün toplamını hesaplayıp uyarı sınırını aşanları listeleme',
      durationMin: 20,
      title: 'Sınıf Devamsızlık Raporu Gruplama',
      desc: 'Verilen kayitlar dizisinde yalnızca tur === "ozursuz" olan kayıtları öğrenci adına göre topla. Toplam özürsüz devamsızlığı 5 gün ve üzerinde (>= 5) olan öğrencileri isme göre alfabetik sırala ve "<Ad>:<Toplam>" biçiminde virgülle birleştirerek ("Deniz:6,Kaan:5") console.log() ile yazdır.',
      inputSpec: 'kayitlar: 7 devamsızlık kaydı ({ ad, gun, tur })',
      expectedOutput: 'Deniz:6,Kaan:5',
      criteria: 'Özürsüz filtreleme ve öğrenci bazlı gruplama (45p) · >= 5 eşiği ve alfabetik sıralama (35p) · Rapor biçimi (20p)',
      starter: 'const kayitlar = [\n  { ad: "Kaan", gun: 3, tur: "ozursuz" },\n  { ad: "Ece", gun: 4, tur: "raporlu" },\n  { ad: "Deniz", gun: 4, tur: "ozursuz" },\n  { ad: "Kaan", gun: 2, tur: "ozursuz" },\n  { ad: "Ece", gun: 2, tur: "ozursuz" },\n  { ad: "Deniz", gun: 2, tur: "ozursuz" },\n  { ad: "Arda", gun: 3, tur: "ozursuz" }\n];\n// Özürsüz günleri grupla, >= 5 olanları alfabetik "Ad:Toplam" olarak yazdır\n',
      solution: 'const kayitlar = [\n  { ad: "Kaan", gun: 3, tur: "ozursuz" },\n  { ad: "Ece", gun: 4, tur: "raporlu" },\n  { ad: "Deniz", gun: 4, tur: "ozursuz" },\n  { ad: "Kaan", gun: 2, tur: "ozursuz" },\n  { ad: "Ece", gun: 2, tur: "ozursuz" },\n  { ad: "Deniz", gun: 2, tur: "ozursuz" },\n  { ad: "Arda", gun: 3, tur: "ozursuz" }\n];\nconst toplamlar = kayitlar\n  .filter(k => k.tur === "ozursuz")\n  .reduce((acc, k) => {\n    acc[k.ad] = (acc[k.ad] || 0) + k.gun;\n    return acc;\n  }, {});\nconst uyari = Object.keys(toplamlar)\n  .filter(ad => toplamlar[ad] >= 5)\n  .sort()\n  .map(ad => `${ad}:${toplamlar[ad]}`)\n  .join(",");\nconsole.log(uyari);\n',
      hints: [
        'Raporlu günleri hesaba katmadan önce özürsüz kayıtları ayır; aynı öğrenci birden çok satırda geçtiği için adları anahtar yapan bir toplam tablosu kur.',
        'filter() sonrası reduce() ile acc[k.ad] = (acc[k.ad] || 0) + k.gun biriktirmesi yap; ardından Object.keys() üzerinde >= 5 filtreleyip .sort() uygula.',
        'const uyari = Object.keys(toplamlar).filter(ad => toplamlar[ad] >= 5).sort().map(ad => `${ad}:${toplamlar[ad]}`).join(",");\nconsole.log(uyari);'
      ],
      expectedOut: 'Deniz:6,Kaan:5'
    },
    {
      id: 'js-v46-i3',
      lang: 'js',
      level: 'İleri',
      mode: 'smart',
      topic: 'Kümülatif Akış ve Minimum Takibi',
      mebCode: 'BT.10.2.3 — Sıralı işlem simülasyonu ve finansal akış analizi',
      realLife: 'Okul kulübü bütçe defterinde gelir-gider hareketlerini sırayla işleyip son bakiyeyi ve en kritik dip bakiyeyi izleme',
      durationMin: 25,
      title: 'Bütçe Gelir-Gider Bakiye Akışı',
      desc: 'Kulüp kasası baslangic = 200 TL ile açılıyor. Verilen hareketler dizisindeki işlemler sırayla uygulanır ("gelir" bakiyeyi artırır, "gider" azaltır). Tüm hareketler sonunda oluşan son bakiyeyi ve süreç boyunca (başlangıç dahil) görülen en düşük bakiyeyi "Son:<son> | EnDusuk:<min>" biçiminde ("Son:230 | EnDusuk:90") console.log() ile yazdır.',
      inputSpec: 'baslangic = 200 ve 4 adet { tip, tutar } bütçe hareketi',
      expectedOutput: 'Son:230 | EnDusuk:90',
      criteria: 'Gelir/gider akışının sırayla uygulanması (40p) · Süreç içi en düşük bakiye takibi (40p) · İstenen çıktı biçimi (20p)',
      starter: 'const baslangic = 200;\nconst hareketler = [\n  { tip: "gider", tutar: 110 },\n  { tip: "gelir", tutar: 180 },\n  { tip: "gider", tutar: 130 },\n  { tip: "gelir", tutar: 90 }\n];\n// Hareketleri sırayla uygula, son bakiyeyi ve en düşük bakiyeyi yazdır\n',
      solution: 'const baslangic = 200;\nconst hareketler = [\n  { tip: "gider", tutar: 110 },\n  { tip: "gelir", tutar: 180 },\n  { tip: "gider", tutar: 130 },\n  { tip: "gelir", tutar: 90 }\n];\nlet bakiye = baslangic;\nlet enDusuk = baslangic;\nfor (const h of hareketler) {\n  bakiye += h.tip === "gelir" ? h.tutar : -h.tutar;\n  if (bakiye < enDusuk) enDusuk = bakiye;\n}\nconsole.log(`Son:${bakiye} | EnDusuk:${enDusuk}`);\n',
      hints: [
        'İki durumu eşzamanlı izle: her işlemden sonra güncellenen anlık bakiye ve şimdiye kadar görülmüş en düşük bakiye değeri.',
        'bakiye ve enDusuk değişkenlerini baslangic ile başlat; döngü içinde gelirde topla, giderde çıkar ve her adımda bakiye < enDusuk ise enDusuk değerini güncelle.',
        'for (const h of hareketler) {\n  bakiye += h.tip === "gelir" ? h.tutar : -h.tutar;\n  if (bakiye < enDusuk) enDusuk = bakiye;\n}\nconsole.log(`Son:${bakiye} | EnDusuk:${enDusuk}`);'
      ],
      expectedOut: 'Son:230 | EnDusuk:90'
    },
    {
      id: 'js-v46-i4',
      lang: 'js',
      level: 'İleri',
      mode: 'smart',
      topic: 'Aralık Çakışma Algoritması',
      mebCode: 'BT.10.2.3 — Aralık çakışma algoritmaları ve zaman planlama',
      realLife: 'Okul bilgisayar laboratuvarı randevu sistemlerinde aynı saat dilimine denk gelen ders çakışmalarını yakalama',
      durationMin: 25,
      title: 'Ders Programı Zaman Çakışma Kontrolü',
      desc: 'Bir laboratuvarın günlük oturumları { ad, bas, bit } biçiminde verilmiştir. İki oturumun ortak zaman süresi varsa çakışma oluşur (birinin bittiği saatte diğerinin başlaması çakışma sayılmaz). Çakışan benzersiz oturum çiftlerinin toplam sayısını (2) hesaplayıp console.log() ile yazdır.',
      inputSpec: 'oturumlar: 4 oturum ({ ad, bas, bit })',
      expectedOutput: '2',
      criteria: 'Benzersiz çift taraması (i < j) (35p) · Aralık çakışma koşulu (bitişik hariç) (45p) · Doğru çıktı (20p)',
      starter: 'const oturumlar = [\n  { ad: "Python", bas: 9, bit: 11 },\n  { ad: "Robotik", bas: 10, bit: 12 },\n  { ad: "Web", bas: 11, bit: 13 },\n  { ad: "SQL", bas: 14, bit: 16 }\n];\n// Çakışan benzersiz oturum çifti sayısını hesaplayıp yazdır\n',
      solution: 'const oturumlar = [\n  { ad: "Python", bas: 9, bit: 11 },\n  { ad: "Robotik", bas: 10, bit: 12 },\n  { ad: "Web", bas: 11, bit: 13 },\n  { ad: "SQL", bas: 14, bit: 16 }\n];\nlet cakis = 0;\nfor (let i = 0; i < oturumlar.length; i++) {\n  for (let j = i + 1; j < oturumlar.length; j++) {\n    if (oturumlar[i].bas < oturumlar[j].bit && oturumlar[j].bas < oturumlar[i].bit) {\n      cakis++;\n    }\n  }\n}\nconsole.log(cakis);\n',
      hints: [
        'Aynı iki oturumu iki kez saymamak için her oturumu yalnızca kendisinden sonra gelen oturumlarla karşılaştır ve bitişik saatlerin çakışmadığına dikkat et.',
        'İç içe döngüde dış döngüyü i = 0, iç döngüyü j = i + 1’den başlat; kesin küçüktür (<) karşılaştırmasıyla iki aralığın ortak süresi olup olmadığını kontrol et.',
        'if (oturumlar[i].bas < oturumlar[j].bit && oturumlar[j].bas < oturumlar[i].bit) {\n  cakis++;\n}\nconsole.log(cakis);'
      ],
      expectedOut: '2'
    }
  ];

  window.LC_TASKS_V46 = (window.LC_TASKS_V46 || []).concat(PACK);
})();
