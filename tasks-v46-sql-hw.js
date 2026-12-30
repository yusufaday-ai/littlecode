/* LittleCode v4.6 — MEB Kazanım Odaklı SQL & Arduino/ESP32 Görev Paketi (20 Görev) */
(function () {
  'use strict';

  const PACK = [
    // =========================================================================
    // SQL GÖREVLERİ — BAŞLANGIÇ (3: sql-v46-b1 .. sql-v46-b3)
    // =========================================================================
    {
      id: 'sql-v46-b1',
      lang: 'sql',
      level: 'Başlangıç',
      mode: 'smart',
      topic: 'SQL Karşılaştırma ve Artan Sıralama (WHERE + ORDER BY ASC)',
      mebCode: 'MEB 10.Sınıf VTYS · 1.4.1 (SELECT, WHERE ve ORDER BY)',
      realLife: 'Rehberlik ve zümre öğretmenlerinin dönem ortası destekleme kursuna öncelikli davet edeceği öğrencileri en düşük nottan başlayarak listelemesi.',
      durationMin: 10,
      title: 'Destekleme Kursu Öncelik Listesi',
      desc: "ogrenciler tablosundan sınav notu 85'in altında (notu < 85) olan öğrencilerin ad, sinif ve notu sütunlarını notu değerine göre küçükten büyüğe (ASC) sırala.",
      inputSpec: 'Tablo: ogrenciler (id, ad, sinif, notu, kulup) — 6 kayıt',
      expectedOutput: '3 satır (artan not): Mert (10B, 64), Kerem (9A, 76), Deniz (11A, 82)',
      criteria: 'Doğru sütun seçimi (ad, sinif, notu) (30p) · WHERE notu < 85 filtresi (40p) · ORDER BY notu ASC sıralaması (30p)',
      starter: '-- Tablo: ogrenciler (id, ad, sinif, notu, kulup)\nSELECT ad, sinif, notu\nFROM ogrenciler\n-- Notu 85 altında olanları seçip küçükten büyüğe sırala\n',
      solution: 'SELECT ad, sinif, notu\nFROM ogrenciler\nWHERE notu < 85\nORDER BY notu ASC;\n',
      hints: [
        'Önce yalnızca belirli bir eşik değerin altında kalan kayıtları süzmeli, ardından bu kayıtları en düşük puandan en yükseğe doğru düzenlemelisin.',
        'Süzme adımı için küçüktür (<) karşılaştırmasını kullan; küçükten büyüğe sıralama için ORDER BY ifadesini ASC yönüyle tamamla.',
        'Tam sorgu: SELECT ad, sinif, notu FROM ogrenciler WHERE notu < 85 ORDER BY notu ASC;'
      ],
      expectedRows: [
        { ad: 'Mert', sinif: '10B', notu: 64 },
        { ad: 'Kerem', sinif: '9A', notu: 76 },
        { ad: 'Deniz', sinif: '11A', notu: 82 }
      ],
      orderMatters: true
    },
    {
      id: 'sql-v46-b2',
      lang: 'sql',
      level: 'Başlangıç',
      mode: 'smart',
      topic: 'SQL Eşit Değil Koşulu ve Sütun Takma Adları (AS)',
      mebCode: 'MEB 10.Sınıf VTYS · 1.4.2 (Karşılaştırma Operatörleri ve Sütun Takma Adları)',
      realLife: 'TÜBİTAK proje danışmanının henüz teslim edilmemiş projeleri okunaklı rapor başlıklarıyla izleyip en çok desteğe ihtiyaç duyan ekipten başlaması.',
      durationMin: 10,
      title: 'Devam Eden Projeler Takip Raporu',
      desc: "projeler tablosundan durumu 'Tamamlandı' olmayan (durum <> 'Tamamlandı') projeleri seç. Sütunları proje_adi AS proje, ogrenci_ad AS ogrenci ve puan şeklinde adlandırıp puan değerine göre küçükten büyüğe (ASC) sırala.",
      inputSpec: 'Tablo: projeler (pid, proje_adi, ogrenci_ad, kategori, puan, durum) — 6 kayıt',
      expectedOutput: '2 satır (artan puan): Çizgi İzleyen (Mert, 72), Afiş Stüdyosu (Deniz, 86)',
      criteria: 'Sütun takma adları (proje, ogrenci, puan) (35p) · Tamamlanmamış proje filtresi (40p) · ORDER BY puan ASC sıralaması (25p)',
      starter: '-- Tablo: projeler (pid, proje_adi, ogrenci_ad, kategori, puan, durum)\nSELECT proje_adi, ogrenci_ad, puan\nFROM projeler\n-- Takma adları tanımla, tamamlanmayanları süz ve puana göre artan sırala\n',
      solution: "SELECT proje_adi AS proje, ogrenci_ad AS ogrenci, puan\nFROM projeler\nWHERE durum <> 'Tamamlandı'\nORDER BY puan ASC;\n",
      hints: [
        'Rapor çıktısındaki sütun başlıklarını değiştirmek için takma ad tanımlamayı ve belirli bir metin değerini dışlayan bir koşul kurmayı düşün.',
        "SELECT satırında AS ile proje ve ogrenci takma adlarını ver; WHERE kısmında durum <> 'Tamamlandı' (veya !=) yazıp puana göre artan sırala.",
        "Tam sorgu: SELECT proje_adi AS proje, ogrenci_ad AS ogrenci, puan FROM projeler WHERE durum <> 'Tamamlandı' ORDER BY puan ASC;"
      ],
      expectedRows: [
        { proje: 'Çizgi İzleyen', ogrenci: 'Mert', puan: 72 },
        { proje: 'Afiş Stüdyosu', ogrenci: 'Deniz', puan: 86 }
      ],
      orderMatters: true
    },
    {
      id: 'sql-v46-b3',
      lang: 'sql',
      level: 'Başlangıç',
      mode: 'smart',
      topic: 'SQL Desen Arama (LIKE) ve Azalan Sıralama',
      mebCode: 'MEB 10.Sınıf VTYS · 1.4.3 (Metin Desen Arama ve Sıralama)',
      realLife: 'Okul ders kayıt sisteminde 200 kodlu (ikinci düzey) mesleki dersleri kod desenine göre arayıp kredi ağırlığına göre önceliklendirme.',
      durationMin: 10,
      title: '200 Kodlu Ders Kataloğu Araması',
      desc: "dersler tablosundan ders kodu içinde '20' ifadesi geçen (kod LIKE '%20%') derslerin kod, ders_adi ve kredi sütunlarını kredi değerine göre büyükten küçüğe (DESC) sırala.",
      inputSpec: 'Tablo: dersler (kod, ders_adi, seviye, kredi, alan) — 6 kayıt',
      expectedOutput: '2 satır (azalan kredi): DB201 (SQL Veritabanı, 4), RB202 (Arduino Robotik, 3)',
      criteria: 'Doğru sütun seçimi (kod, ders_adi, kredi) (30p) · LIKE desen koşulu (45p) · ORDER BY kredi DESC sıralaması (25p)',
      starter: '-- Tablo: dersler (kod, ders_adi, seviye, kredi, alan)\nSELECT kod, ders_adi, kredi\nFROM dersler\n-- Kodunda 20 geçen dersleri filtrele ve krediye göre azalan sırala\n',
      solution: "SELECT kod, ders_adi, kredi\nFROM dersler\nWHERE kod LIKE '%20%'\nORDER BY kredi DESC;\n",
      hints: [
        'Metin sütunlarında tam eşitlik yerine parça eşleşmesi gerektiğinde joker karakterli desen araması kullanılır.',
        "WHERE kod LIKE '%20%' koşulu hem DB201 hem RB202 kayıtlarını yakalar; ardından krediyi büyükten küçüğe sırala.",
        "Tam sorgu: SELECT kod, ders_adi, kredi FROM dersler WHERE kod LIKE '%20%' ORDER BY kredi DESC;"
      ],
      expectedRows: [
        { kod: 'DB201', ders_adi: 'SQL Veritabanı', kredi: 4 },
        { kod: 'RB202', ders_adi: 'Arduino Robotik', kredi: 3 }
      ],
      orderMatters: true
    },

    // =========================================================================
    // SQL GÖREVLERİ — ORTA (3: sql-v46-m1 .. sql-v46-m3)
    // =========================================================================
    {
      id: 'sql-v46-m1',
      lang: 'sql',
      level: 'Orta',
      mode: 'smart',
      topic: 'SQL Gruplama ve Çoklu Toplulaştırma (COUNT, SUM, AVG)',
      mebCode: 'MEB 10.Sınıf VTYS · 1.4.4 (GROUP BY ve Toplulaştırma Fonksiyonları)',
      realLife: 'Okul bilişim kulüpleri koordinatörünün her kulübün üye sayısını, toplam akademik puan katkısını ve not ortalamasını karşılaştırarak bütçe planlaması yapması.',
      durationMin: 15,
      title: 'Bilişim Kulüpleri Performans Karnesi',
      desc: 'ogrenciler tablosunu kulup sütununa göre grupla. Her kulüp için COUNT(*) AS uye_sayisi, SUM(notu) AS toplam_puan ve AVG(notu) AS ort_not sütunlarını hesaplayıp toplam_puan değerine göre büyükten küçüğe (DESC) sırala.',
      inputSpec: 'Tablo: ogrenciler (id, ad, sinif, notu, kulup) — 4 farklı kulüp',
      expectedOutput: '4 satır (azalan toplam_puan): Yazılım (2, 164, 82), Robotik (2, 156, 78), Yapay Zeka (1, 96, 96), Tasarım (1, 82, 82)',
      criteria: 'COUNT, SUM ve AVG takma adları (45p) · GROUP BY kulup gruplaması (30p) · ORDER BY toplam_puan DESC sıralaması (25p)',
      starter: '-- Tablo: ogrenciler (id, ad, sinif, notu, kulup)\nSELECT kulup\nFROM ogrenciler\n-- Kulüp bazlı üye sayısı, toplam puan ve ortalama notu hesaplayıp sırala\n',
      solution: 'SELECT kulup, COUNT(*) AS uye_sayisi, SUM(notu) AS toplam_puan, AVG(notu) AS ort_not\nFROM ogrenciler\nGROUP BY kulup\nORDER BY toplam_puan DESC;\n',
      hints: [
        'Aynı kulüpteki öğrencileri tek bir özet satırında birleştirmek için önce gruplama yapmalı, sonra her grup için sayma, toplama ve ortalama işlemlerini uygulamalısın.',
        'SELECT satırında COUNT(*) AS uye_sayisi, SUM(notu) AS toplam_puan ve AVG(notu) AS ort_not tanımla; GROUP BY kulup ve ORDER BY toplam_puan DESC ile tamamla.',
        'Tam sorgu: SELECT kulup, COUNT(*) AS uye_sayisi, SUM(notu) AS toplam_puan, AVG(notu) AS ort_not FROM ogrenciler GROUP BY kulup ORDER BY toplam_puan DESC;'
      ],
      expectedRows: [
        { kulup: 'Yazılım', uye_sayisi: 2, toplam_puan: 164, ort_not: 82 },
        { kulup: 'Robotik', uye_sayisi: 2, toplam_puan: 156, ort_not: 78 },
        { kulup: 'Yapay Zeka', uye_sayisi: 1, toplam_puan: 96, ort_not: 96 },
        { kulup: 'Tasarım', uye_sayisi: 1, toplam_puan: 82, ort_not: 82 }
      ],
      orderMatters: true
    },
    {
      id: 'sql-v46-m2',
      lang: 'sql',
      level: 'Orta',
      mode: 'smart',
      topic: 'SQL Mantıksal VEYA Koşulu (WHERE ... OR ...)',
      mebCode: 'MEB 10.Sınıf VTYS · 1.4.2 (Mantıksal OR Operatörü ile Seçim)',
      realLife: 'Teknoloji şenliğinde "Donanım ve Yapay Zeka" ortak sergi masasına yerleştirilecek öğrenci projelerinin puan sırasına göre belirlenmesi.',
      durationMin: 15,
      title: 'Donanım ve Yapay Zeka Sergi Seçkisi',
      desc: "projeler tablosundan kategorisi 'Donanım' VEYA 'Yapay Zeka' olan projelerin proje_adi, kategori ve puan sütunlarını puan değerine göre büyükten küçüğe (DESC) sırala.",
      inputSpec: 'Tablo: projeler (pid, proje_adi, ogrenci_ad, kategori, puan, durum) — 6 kayıt',
      expectedOutput: '3 satır (azalan puan): Sohbet Botu (98), Akıllı Sera (95), Çizgi İzleyen (72)',
      criteria: 'Doğru sütun seçimi (25p) · WHERE içinde OR mantıksal bağlacı (50p) · ORDER BY puan DESC sıralaması (25p)',
      starter: '-- Tablo: projeler (pid, proje_adi, ogrenci_ad, kategori, puan, durum)\nSELECT proje_adi, kategori, puan\nFROM projeler\n-- İki kategoriden herhangi birine uyan projeleri seç ve puana göre azalan sırala\n',
      solution: "SELECT proje_adi, kategori, puan\nFROM projeler\nWHERE kategori = 'Donanım' OR kategori = 'Yapay Zeka'\nORDER BY puan DESC;\n",
      hints: [
        'Bir kaydın iki farklı kategoriden en az birine ait olmasını kontrol ederken kesişim (AND) yerine birleşim mantığı kurmalısın.',
        "WHERE bölümünde her iki kategori eşitliğini OR bağlacıyla birleştir: kategori = 'Donanım' OR kategori = 'Yapay Zeka'.",
        "Tam sorgu: SELECT proje_adi, kategori, puan FROM projeler WHERE kategori = 'Donanım' OR kategori = 'Yapay Zeka' ORDER BY puan DESC;"
      ],
      expectedRows: [
        { proje_adi: 'Sohbet Botu', kategori: 'Yapay Zeka', puan: 98 },
        { proje_adi: 'Akıllı Sera', kategori: 'Donanım', puan: 95 },
        { proje_adi: 'Çizgi İzleyen', kategori: 'Donanım', puan: 72 }
      ],
      orderMatters: true
    },
    {
      id: 'sql-v46-m3',
      lang: 'sql',
      level: 'Orta',
      mode: 'smart',
      topic: 'SQL Kategori Bazlı İstatistiksel Özet (GROUP BY + AVG + MAX)',
      mebCode: 'MEB 10.Sınıf VTYS · 1.4.4 (Gruplanmış Verilerde İstatistiksel Özet)',
      realLife: 'Okul proje yarışması jürisinin hangi teknoloji alanında ortalama başarının daha yüksek olduğunu ve her alanın zirve puanını kıyaslaması.',
      durationMin: 15,
      title: 'Proje Kategorileri Başarı Analizi',
      desc: 'projeler tablosunu kategori sütununa göre grupla. Her kategori için COUNT(*) AS proje_sayisi, AVG(puan) AS ort_puan ve MAX(puan) AS en_yuksek değerlerini hesaplayıp ort_puan değerine göre büyükten küçüğe (DESC) sırala.',
      inputSpec: 'Tablo: projeler (pid, proje_adi, ogrenci_ad, kategori, puan, durum) — 5 farklı kategori',
      expectedOutput: '5 satır (azalan ort_puan): Yapay Zeka (98), Yazılım (91), Tasarım (86), Web (84), Donanım (83.5)',
      criteria: 'COUNT, AVG ve MAX fonksiyonları + doğru takma adlar (45p) · GROUP BY kategori (30p) · ORDER BY ort_puan DESC (25p)',
      starter: '-- Tablo: projeler (pid, proje_adi, ogrenci_ad, kategori, puan, durum)\nSELECT kategori\nFROM projeler\n-- Kategori bazlı proje sayısı, ortalama puan ve en yüksek puanı hesapla\n',
      solution: 'SELECT kategori, COUNT(*) AS proje_sayisi, AVG(puan) AS ort_puan, MAX(puan) AS en_yuksek\nFROM projeler\nGROUP BY kategori\nORDER BY ort_puan DESC;\n',
      hints: [
        'Projeleri alanlarına göre öbekleyip her öbek için adet, aritmetik ortalama ve tavan değer üretmen gerekiyor.',
        'GROUP BY kategori kullandığında SELECT listesinde COUNT(*) AS proje_sayisi, AVG(puan) AS ort_puan ve MAX(puan) AS en_yuksek yer almalı; sonucu ort_puan DESC sırala.',
        'Tam sorgu: SELECT kategori, COUNT(*) AS proje_sayisi, AVG(puan) AS ort_puan, MAX(puan) AS en_yuksek FROM projeler GROUP BY kategori ORDER BY ort_puan DESC;'
      ],
      expectedRows: [
        { kategori: 'Yapay Zeka', proje_sayisi: 1, ort_puan: 98, en_yuksek: 98 },
        { kategori: 'Yazılım', proje_sayisi: 1, ort_puan: 91, en_yuksek: 91 },
        { kategori: 'Tasarım', proje_sayisi: 1, ort_puan: 86, en_yuksek: 86 },
        { kategori: 'Web', proje_sayisi: 1, ort_puan: 84, en_yuksek: 84 },
        { kategori: 'Donanım', proje_sayisi: 2, ort_puan: 83.5, en_yuksek: 95 }
      ],
      orderMatters: true
    },

    // =========================================================================
    // SQL GÖREVLERİ — İLERİ (4: sql-v46-i1 .. sql-v46-i4)
    // =========================================================================
    {
      id: 'sql-v46-i1',
      lang: 'sql',
      level: 'İleri',
      mode: 'smart',
      topic: 'SQL Tablo Oluşturma, Veri Ekleme ve Özetleme (CREATE + INSERT + GROUP BY)',
      mebCode: 'MEB 10.Sınıf VTYS · 1.3.1 (DDL Tablo Oluşturma ve DML Kayıt Ekleme)',
      realLife: 'Robotik atölyesi sorumlusunun sıfırdan malzeme envanter tablosu kurup donanım stoklarını kategori bazında toplaması.',
      durationMin: 20,
      title: 'Atölye Envanter Tablosu Kur ve Stokları Özetle',
      desc: "Önce tek satırda envanter (eid INT, urun TEXT, kategori TEXT, adet INT) tablosunu oluştur. Ardından 4 kayıt ekle: (1, 'ESP32', 'Kart', 12), (2, 'DHT22', 'Sensor', 18), (3, 'Servo', 'Motor', 6), (4, 'HC-SR04', 'Sensor', 15). Son olarak envanter tablosunu kategori sütununa göre gruplayıp COUNT(*) AS cesit ve SUM(adet) AS toplam_adet değerlerini toplam_adet azalan (DESC) sırala.",
      inputSpec: 'Yeni tablo: envanter (eid, urun, kategori, adet) — 4 kayıt eklenecek',
      expectedOutput: '3 satır (azalan toplam_adet): Sensor (2 çeşit, 33 adet), Kart (1, 12), Motor (1, 6)',
      criteria: 'CREATE TABLE envanter tanımı (25p) · 4 adet INSERT INTO kaydı (35p) · GROUP BY kategori + COUNT/SUM (25p) · ORDER BY toplam_adet DESC (15p)',
      starter: "-- 1. Adım: envanter tablosunu oluştur (CREATE TABLE)\n\n-- 2. Adım: 4 atölye malzemesini INSERT INTO ile ekle\n\n-- 3. Adım: kategori bazında çeşit sayısı ve toplam adedi sırala\n",
      solution: "CREATE TABLE envanter (eid INT, urun TEXT, kategori TEXT, adet INT);\nINSERT INTO envanter (eid, urun, kategori, adet) VALUES (1, 'ESP32', 'Kart', 12);\nINSERT INTO envanter (eid, urun, kategori, adet) VALUES (2, 'DHT22', 'Sensor', 18);\nINSERT INTO envanter (eid, urun, kategori, adet) VALUES (3, 'Servo', 'Motor', 6);\nINSERT INTO envanter (eid, urun, kategori, adet) VALUES (4, 'HC-SR04', 'Sensor', 15);\nSELECT kategori, COUNT(*) AS cesit, SUM(adet) AS toplam_adet\nFROM envanter\nGROUP BY kategori\nORDER BY toplam_adet DESC;\n",
      hints: [
        'Bu görev üç aşamalı bir veri akışı ister: önce tablo şemasını tanımla, sonra satırları tek tek kaydet, en son gruplayarak özet raporu çek.',
        'Her ifadeyi noktalı virgülle (;) ayır; CREATE TABLE envanter (...) ifadesini tek satırda yazıp dört INSERT INTO satırından sonra GROUP BY kategori ile COUNT(*) ve SUM(adet) hesapla.',
        "CREATE TABLE envanter (eid INT, urun TEXT, kategori TEXT, adet INT); ardından 4 INSERT INTO envanter (...) VALUES (...); ve SELECT kategori, COUNT(*) AS cesit, SUM(adet) AS toplam_adet FROM envanter GROUP BY kategori ORDER BY toplam_adet DESC;"
      ],
      expectedRows: [
        { kategori: 'Sensor', cesit: 2, toplam_adet: 33 },
        { kategori: 'Kart', cesit: 1, toplam_adet: 12 },
        { kategori: 'Motor', cesit: 1, toplam_adet: 6 }
      ],
      orderMatters: true
    },
    {
      id: 'sql-v46-i2',
      lang: 'sql',
      level: 'İleri',
      mode: 'smart',
      topic: 'SQL Bileşik AND/OR Mantığı ve Top-N Seçimi (LIMIT)',
      mebCode: 'MEB 10.Sınıf VTYS · 1.4.2 (Çoklu Mantıksal Öncelik ve LIMIT)',
      realLife: 'Ulusal teknoloji kampına gönderilecek 2 temsilci öğrencinin iki farklı kulüp kontenjan koşuluna göre elenip en yüksek puanlıların seçilmesi.',
      durationMin: 20,
      title: 'Teknoloji Kampı Temsilci Elemesi (AND + OR + LIMIT)',
      desc: "ogrenciler tablosundan kulübü 'Robotik' VE notu >= 85 olanlar VEYA kulübü 'Yazılım' VE notu >= 75 olan öğrencilerin ad, kulup ve notu sütunlarını notu değerine göre büyükten küçüğe (DESC) sıralayıp yalnızca ilk 2 öğrenciyi (LIMIT 2) getir.",
      inputSpec: 'Tablo: ogrenciler — iki farklı (kulup + not) kriter grubunun birleşimi ve LIMIT 2',
      expectedOutput: '2 satır: Ada (Robotik, 92), Elif (Yazılım, 88)',
      criteria: 'AND ve OR bileşik koşulu (45p) · Doğru sütun seçimi (20p) · ORDER BY notu DESC (20p) · LIMIT 2 sınırlandırması (15p)',
      starter: '-- Tablo: ogrenciler (id, ad, sinif, notu, kulup)\nSELECT ad, kulup, notu\nFROM ogrenciler\n-- Robotik (>=85) VEYA Yazılım (>=75) koşulunu kur, azalan sırala ve ilk 2 kaydı al\n',
      solution: "SELECT ad, kulup, notu\nFROM ogrenciler\nWHERE kulup = 'Robotik' AND notu >= 85 OR kulup = 'Yazılım' AND notu >= 75\nORDER BY notu DESC\nLIMIT 2;\n",
      hints: [
        'Mantıksal işlem önceliğinde VE bağlacı VEYA bağlacından önce değerlendirilir; bu sayede iki ayrı kulüp-not çiftini tek filtre satırında birleştirebilirsin.',
        "İlk koşul çiftini kulup = 'Robotik' AND notu >= 85, ikinci çifti kulup = 'Yazılım' AND notu >= 75 olarak OR ile bağla; ardından ORDER BY notu DESC LIMIT 2 ekle.",
        "Tam sorgu: SELECT ad, kulup, notu FROM ogrenciler WHERE kulup = 'Robotik' AND notu >= 85 OR kulup = 'Yazılım' AND notu >= 75 ORDER BY notu DESC LIMIT 2;"
      ],
      expectedRows: [
        { ad: 'Ada', kulup: 'Robotik', notu: 92 },
        { ad: 'Elif', kulup: 'Yazılım', notu: 88 }
      ],
      orderMatters: true
    },
    {
      id: 'sql-v46-i3',
      lang: 'sql',
      level: 'İleri',
      mode: 'smart',
      topic: 'SQL Ön Filtreli Gruplama (WHERE + GROUP BY + ORDER BY)',
      mebCode: 'MEB 10.Sınıf VTYS · 1.4.4 (Ön Filtreli Gruplama ve Akademik Kredi Analizi)',
      realLife: 'Bilişim bölümü müfredat komisyonunun Web alanı dışındaki teknik derslerin zorluk seviyelerine göre kredi yoğunluğunu raporlaması.',
      durationMin: 20,
      title: 'Web Dışı Derslerde Seviye Kredi Yoğunluğu',
      desc: "dersler tablosunda önce alanı 'Web' olmayan (alan != 'Web') dersleri filtrele. Ardından seviye sütununa göre gruplayıp COUNT(*) AS ders_sayisi, SUM(kredi) AS toplam_kredi ve AVG(kredi) AS ort_kredi sütunlarını hesapla; sonuçları ort_kredi değerine göre azalan (DESC) sırala.",
      inputSpec: "Tablo: dersler — önce WHERE alan != 'Web', sonra GROUP BY seviye ve ORDER BY ort_kredi DESC",
      expectedOutput: '3 satır (azalan ort_kredi): İleri (2, 9, 4.5), Başlangıç (1, 4, 4), Orta (2, 7, 3.5)',
      criteria: "WHERE alan != 'Web' ön filtresi (30p) · GROUP BY seviye + COUNT/SUM/AVG (45p) · ORDER BY ort_kredi DESC (25p)",
      starter: '-- Tablo: dersler (kod, ders_adi, seviye, kredi, alan)\nSELECT seviye\nFROM dersler\n-- Web alanını dışla, seviyeye göre grupla ve ortalama krediye göre azalan sırala\n',
      solution: "SELECT seviye, COUNT(*) AS ders_sayisi, SUM(kredi) AS toplam_kredi, AVG(kredi) AS ort_kredi\nFROM dersler\nWHERE alan != 'Web'\nGROUP BY seviye\nORDER BY ort_kredi DESC;\n",
      hints: [
        'Gruplama yapılmadan önce istenmeyen alanı veri kümesinden çıkarmak, ilgili seviyenin ortalama kredisini doğrudan değiştirir.',
        "FROM dersler altına WHERE alan != 'Web' yaz; ardından GROUP BY seviye ile COUNT(*), SUM(kredi) ve AVG(kredi) hesaplayıp ort_kredi DESC sırala.",
        "Tam sorgu: SELECT seviye, COUNT(*) AS ders_sayisi, SUM(kredi) AS toplam_kredi, AVG(kredi) AS ort_kredi FROM dersler WHERE alan != 'Web' GROUP BY seviye ORDER BY ort_kredi DESC;"
      ],
      expectedRows: [
        { seviye: 'İleri', ders_sayisi: 2, toplam_kredi: 9, ort_kredi: 4.5 },
        { seviye: 'Başlangıç', ders_sayisi: 1, toplam_kredi: 4, ort_kredi: 4 },
        { seviye: 'Orta', ders_sayisi: 2, toplam_kredi: 7, ort_kredi: 3.5 }
      ],
      orderMatters: true
    },
    {
      id: 'sql-v46-i4',
      lang: 'sql',
      level: 'İleri',
      mode: 'smart',
      topic: 'SQL Çoklu Kayıt Ekleme ve Güncel Sınıf İstatistikleri',
      mebCode: 'MEB 10.Sınıf VTYS · 1.4.5 (Çoklu INSERT ve Güncel Veri Analizi)',
      realLife: 'Dönem başında nakil gelen iki yeni öğrenciyi okula kaydettikten hemen sonra sınıfların güncel not ortalaması ve en düşük notlarını yeniden raporlama.',
      durationMin: 25,
      title: 'Nakil Öğrencileri Ekle ve Sınıf Başarısını Güncelle',
      desc: "ogrenciler tablosuna iki yeni kayıt ekle: (7, 'Can', '9A', 98, 'Yapay Zeka') ve (8, 'Selin', '10B', 90, 'Tasarım'). Ardından ogrenciler tablosunu sinif sütununa göre gruplayıp COUNT(*) AS kisi, AVG(notu) AS ort_not ve MIN(notu) AS en_dusuk değerlerini hesapla ve ort_not değerine göre azalan (DESC) sırala.",
      inputSpec: 'Tablo: ogrenciler (6 mevcut + 2 yeni nakil öğrenci kaydı)',
      expectedOutput: '3 satır (azalan ort_not): 9A (3, 88.7, 76), 11A (2, 85, 82), 10B (3, 83.3, 64)',
      criteria: 'İki yeni INSERT INTO ogrenciler komutu (35p) · GROUP BY sinif + COUNT/AVG/MIN (40p) · ORDER BY ort_not DESC (25p)',
      starter: "-- 1. Adım: Can (7, 9A, 98, Yapay Zeka) ve Selin (8, 10B, 90, Tasarım) kayıtlarını ekle\n\n-- 2. Adım: Sınıflara göre kişi sayısı, ortalama not ve en düşük notu sırala\nSELECT sinif\nFROM ogrenciler;\n",
      solution: "INSERT INTO ogrenciler (id, ad, sinif, notu, kulup) VALUES (7, 'Can', '9A', 98, 'Yapay Zeka');\nINSERT INTO ogrenciler (id, ad, sinif, notu, kulup) VALUES (8, 'Selin', '10B', 90, 'Tasarım');\nSELECT sinif, COUNT(*) AS kisi, AVG(notu) AS ort_not, MIN(notu) AS en_dusuk\nFROM ogrenciler\nGROUP BY sinif\nORDER BY ort_not DESC;\n",
      hints: [
        'Sorgunun güncel ortalamaları yansıtabilmesi için önce iki yeni satırın tabloya eklenmesi, ardından toplulaştırma sorgusunun çalıştırılması gerekir.',
        'Her INSERT INTO ogrenciler (id, ad, sinif, notu, kulup) VALUES (...); komutunu noktalı virgülle bitir; ardından GROUP BY sinif ile COUNT(*), AVG(notu) ve MIN(notu) hesapla.',
        "INSERT INTO ogrenciler (id, ad, sinif, notu, kulup) VALUES (7, 'Can', '9A', 98, 'Yapay Zeka'); INSERT INTO ogrenciler (id, ad, sinif, notu, kulup) VALUES (8, 'Selin', '10B', 90, 'Tasarım'); SELECT sinif, COUNT(*) AS kisi, AVG(notu) AS ort_not, MIN(notu) AS en_dusuk FROM ogrenciler GROUP BY sinif ORDER BY ort_not DESC;"
      ],
      expectedRows: [
        { sinif: '9A', kisi: 3, ort_not: 88.7, en_dusuk: 76 },
        { sinif: '11A', kisi: 2, ort_not: 85, en_dusuk: 82 },
        { sinif: '10B', kisi: 3, ort_not: 83.3, en_dusuk: 64 }
      ],
      orderMatters: true
    },

    // =========================================================================
    // ARDUINO / ESP32 (CIRCUIT LAB 4.3) — BAŞLANGIÇ (2: board-v46-b1 .. b2)
    // =========================================================================
    {
      id: 'board-v46-b1',
      lang: 'board',
      level: 'Başlangıç',
      mode: 'smart',
      simulatorOnly: true,
      circuitExp: 'Gece lambası',
      topic: 'LDR Analog Işık Sensörü ve Eşik Karşılaştırması',
      mebCode: 'MEB 10.Sınıf Robotik · 2.2.4 (Analog Sensör Okuma ve Eşik Kontrolü)',
      realLife: 'Okul bahçesi ve koridor aydınlatmasında hava karardığında lambayı otomatik yakıp gündüz kapatan enerji tasarruflu gece lambası devresi.',
      durationMin: 10,
      title: 'LDR ile Otomatik Akıllı Gece Lambası',
      desc: 'Circuit Lab "Gece lambası" devresinde GPIO 2 pinindeki LED\'i OUTPUT olarak ayarla ve 115200 baud seri iletişimi başlat. loop() içinde GPIO 34\'teki LDR ışık sensörünü analogRead() ile oku; değer 1600 eşiğinin altındaysa (< 1600) LED\'i yak, değilse söndür ve ölçümü Seri Monitöre yazdır.',
      inputSpec: 'ESP32 · LDR Modülü AO: GPIO 34 (0–4095) · LED: GPIO 2 (220 Ω direnç) · Eşik: 1600',
      expectedOutput: 'Işık değeri < 1600 iken GPIO 2 HIGH, >= 1600 iken LOW; Seri Monitörde her 200 ms\'de güncel ADC değeri',
      criteria: 'GPIO 2 OUTPUT ve Serial.begin(115200) (25p) · GPIO 34 analogRead() okuması (25p) · < 1600 eşik karşılaştırması (25p) · LED digitalWrite() ve Seri çıktı (25p)',
      starter: 'const int SENSOR = 34;\nconst int LED = 2;\nconst int LIM = 1600;\n\nvoid setup() {\n  // Seri iletişimi ve LED çıkış pinini başlat\n}\n\nvoid loop() {\n  // LDR değerini oku, Seri Monitöre yaz ve eşik altındaysa LED\'i yak\n}\n',
      solution: 'const int SENSOR = 34;\nconst int LED = 2;\nconst int LIM = 1600;\n\nvoid setup() {\n  Serial.begin(115200);\n  pinMode(LED, OUTPUT);\n}\n\nvoid loop() {\n  int v = analogRead(SENSOR);\n  Serial.println(v);\n  digitalWrite(LED, v < LIM);\n  delay(200);\n}\n',
      hints: [
        'Işık şiddeti gibi sürekli değişen veriler dijital değil analog giriş olarak okunur; okunan sayı belirlenen karanlık sınırının altına indiğinde ışık çıkışı etkinleştirilir.',
        'setup() içinde pinMode(LED, OUTPUT) ve Serial.begin(115200) çağır; loop() içinde analogRead(SENSOR) sonucunu LIM (1600) ile < operatörüyle karşılaştırıp LED\'e yaz.',
        'int v = analogRead(SENSOR); Serial.println(v); digitalWrite(LED, v < LIM); delay(200);'
      ],
      simChecks: [
        { label: 'LED pini (GPIO 2) OUTPUT olarak yapılandırılmış', re: /pinMode\s*\(\s*(?:LED|2)\s*,\s*OUTPUT\s*\)/ },
        { label: 'LDR sensörü GPIO 34 üzerinden analogRead() ile okunmuş', re: /analogRead\s*\(\s*(?:SENSOR|LDR|34)\s*\)/ },
        { label: '1600 karanlık eşiği (<) ile karşılaştırma yapılmış', re: /<\s*(?:LIM|ESIK|1600)\b/ },
        { label: 'LED çıkışı digitalWrite() ile sürülmüş ve ölçüm Seri Monitöre yazdırılmış', re: /(?:digitalWrite\s*\(\s*(?:LED|2)\s*,[\s\S]*Serial\.println\s*\(|Serial\.println\s*\([\s\S]*digitalWrite\s*\(\s*(?:LED|2)\s*,)/ }
      ]
    },
    {
      id: 'board-v46-b2',
      lang: 'board',
      level: 'Başlangıç',
      mode: 'smart',
      simulatorOnly: true,
      circuitExp: 'Breadboard: Buton + Direnç + LED',
      topic: 'Breadboard Güç Rayı ve Seri Monitör Durum Günlüğü',
      mebCode: 'MEB 10.Sınıf Robotik · 2.1.4 (Breadboard Temel Devre ve Seri İletişim)',
      realLife: 'Elektronik prototipleme masasında 3.3 V güç rayı üzerinden kurulan buton-direnç-LED devresini test ederken mikrodenetleyiciden seri monitör hazır sinyali ve periyodik çalışma sayacı izlemek.',
      durationMin: 10,
      title: 'Breadboard Devresi Hazır Bildirimi ve Canlılık Sayacı',
      desc: 'Circuit Lab "Breadboard: Buton + Direnç + LED" devresinde LED, 220 Ω direnç ve buton doğrudan breadboard güç raylarından (3.3 V → GND) beslenir. ESP32 kodunda setup() içinde 115200 baud seri haberleşmeyi başlatıp devrenin hazır olduğunu bildiren bir mesaj yazdır; loop() içinde her 500 ms\'de bir artan sayac değerini Seri Monitöre gönder.',
      inputSpec: 'ESP32 (3V3/GND → Breadboard) · Seri Monitör: 115200 baud · Örnekleme: 500 ms',
      expectedOutput: 'Açılışta hazır mesajı; ardından her 500 ms\'de 0, 1, 2... canlılık sayacı',
      criteria: 'Serial.begin(115200) başlatma (25p) · setup() açılış bildirimi (25p) · loop() içinde sayaç artışı ve yazdırma (25p) · delay(500) zamanlaması (25p)',
      starter: 'int sayac = 0;\n\nvoid setup() {\n  // 115200 baud seri iletişimi başlat ve açılış mesajı yazdır\n}\n\nvoid loop() {\n  // Sayacı Seri Monitöre yazdır, 1 artır ve 500 ms bekle\n}\n',
      solution: 'int sayac = 0;\n\nvoid setup() {\n  Serial.begin(115200);\n  Serial.println("Breadboard devresi hazir! Butona basili tut.");\n}\n\nvoid loop() {\n  Serial.println(sayac);\n  sayac++;\n  delay(500);\n}\n',
      hints: [
        'Tek seferlik açılış duyuruları program başlangıcındaki kurulum bloğuna, düzenli aralıklarla tekrarlanan durum kayıtları ise sürekli döngü bloğuna yazılır.',
        'setup() içinde Serial.begin(115200) ve bir Serial.println("...") mesajı ekle; loop() içinde sayac değişkenini yazdırıp bir artır ve delay(500) kullan.',
        'setup(): Serial.begin(115200); Serial.println("Breadboard devresi hazir!"); — loop(): Serial.println(sayac); sayac++; delay(500);'
      ],
      simChecks: [
        { label: 'Seri haberleşme 115200 baud hızında başlatılmış', re: /Serial\.begin\s*\(\s*115200\s*\)/ },
        { label: 'setup() içinde açılış bilgi mesajı Serial.println() ile yazdırılmış', re: /void\s+setup\s*\(\s*\)\s*\{[\s\S]*Serial\.println\s*\(\s*"[^"]+"\s*\)/ },
        { label: 'loop() içinde sayaç değeri artırılıp Seri Monitöre yazdırılmış', re: /void\s+loop\s*\(\s*\)\s*\{[\s\S]*Serial\.println\s*\(\s*sayac\s*\)[\s\S]*(?:sayac\+\+|\+\+sayac|sayac\s*\+=\s*1|sayac\s*=\s*sayac\s*\+\s*1)/ },
        { label: 'Döngü aralığı delay(500) ile ayarlanmış', re: /delay\s*\(\s*500\s*\)/ }
      ]
    },

    // =========================================================================
    // ARDUINO / ESP32 (CIRCUIT LAB 4.3) — ORTA (4: board-v46-m1 .. m4)
    // =========================================================================
    {
      id: 'board-v46-m1',
      lang: 'board',
      level: 'Orta',
      mode: 'smart',
      simulatorOnly: true,
      circuitExp: 'RGB renk karıştırma',
      topic: 'PWM Çıkışı ve RGB LED Renk Karıştırma',
      mebCode: 'MEB 10.Sınıf Robotik · 2.2.5 (PWM Sinyali ile RGB Renk Sentezi)',
      realLife: 'Akıllı sınıf ve ev ortam aydınlatmasında kırmızı, yeşil ve mavi LED kanallarının görev döngüsünü değiştirerek sıcak-soğuk ambiyans senaryoları oluşturmak.',
      durationMin: 15,
      title: 'PWM ile İki Sahneli RGB Ambiyans Lambası',
      desc: 'Circuit Lab "RGB renk karıştırma" devresinde ortak katot RGB LED\'in R (GPIO 16), G (GPIO 17) ve B (GPIO 18) pinlerini OUTPUT yap. loop() içinde analogWrite() kullanarak önce sıcak turuncu (255, 80, 0) rengini 1000 ms, ardından soğuk mavi-camgöbeği (0, 120, 255) rengini 1000 ms boyunca üret.',
      inputSpec: 'ESP32 · RGB LED: R=GPIO 16, G=GPIO 17, B=GPIO 18 (220 Ω dirençler) · Ortak Katot: GND',
      expectedOutput: '1000 ms turuncu (255, 80, 0) ↔ 1000 ms mavi ton (0, 120, 255) döngüsü',
      criteria: 'GPIO 16, 17, 18 OUTPUT tanımı (25p) · İlk sahne analogWrite() değerleri (25p) · İkinci sahne analogWrite() değerleri (25p) · 1000 ms delay() geçişleri (25p)',
      starter: 'const int R_PIN = 16;\nconst int G_PIN = 17;\nconst int B_PIN = 18;\n\nvoid setup() {\n  // Üç renk kanalını çıkış olarak tanımla\n}\n\nvoid loop() {\n  // 1. sahne (turuncu) -> 1000 ms bekle -> 2. sahne (mavi ton) -> 1000 ms bekle\n}\n',
      solution: 'const int R_PIN = 16;\nconst int G_PIN = 17;\nconst int B_PIN = 18;\n\nvoid setup() {\n  pinMode(R_PIN, OUTPUT);\n  pinMode(G_PIN, OUTPUT);\n  pinMode(B_PIN, OUTPUT);\n}\n\nvoid loop() {\n  analogWrite(R_PIN, 255);\n  analogWrite(G_PIN, 80);\n  analogWrite(B_PIN, 0);\n  delay(1000);\n\n  analogWrite(R_PIN, 0);\n  analogWrite(G_PIN, 120);\n  analogWrite(B_PIN, 255);\n  delay(1000);\n}\n',
      hints: [
        'RGB LED üzerinde ara tonlar elde etmek için pinleri yalnızca açıp kapatmak yetmez; her renk kanalının parlaklığını 0–255 aralığında PWM ile ayrı ayrı ayarlamalısın.',
        'setup() içinde üç kanalı OUTPUT yap; loop() içinde analogWrite() ile önce (255, 80, 0) yazıp delay(1000) bekle, sonra (0, 120, 255) yazıp tekrar delay(1000) bekle.',
        'analogWrite(R_PIN, 255); analogWrite(G_PIN, 80); analogWrite(B_PIN, 0); delay(1000); analogWrite(R_PIN, 0); analogWrite(G_PIN, 120); analogWrite(B_PIN, 255); delay(1000);'
      ],
      simChecks: [
        { label: 'R (16), G (17) ve B (18) pinleri OUTPUT olarak tanımlanmış', re: /pinMode\s*\(\s*(?:R_PIN|16)\s*,\s*OUTPUT\s*\)[\s\S]*pinMode\s*\(\s*(?:G_PIN|17)\s*,\s*OUTPUT\s*\)[\s\S]*pinMode\s*\(\s*(?:B_PIN|18)\s*,\s*OUTPUT\s*\)/ },
        { label: 'Üç renk kanalı PWM (analogWrite) ile sürülmüş', re: /analogWrite\s*\(\s*(?:R_PIN|16)\s*,[\s\S]*analogWrite\s*\(\s*(?:G_PIN|17)\s*,[\s\S]*analogWrite\s*\(\s*(?:B_PIN|18)\s*,/ },
        { label: 'İki farklı renk sahnesi için en az 6 analogWrite() çağrısı yazılmış', re: /(?:analogWrite\s*\([^)]+\)[\s\S]*){6}/ },
        { label: 'Renk sahneleri arasında 1000 ms bekleme (delay) eklenmiş', re: /delay\s*\(\s*1000\s*\)[\s\S]*delay\s*\(\s*1000\s*\)/ }
      ]
    },
    {
      id: 'board-v46-m2',
      lang: 'board',
      level: 'Orta',
      mode: 'smart',
      simulatorOnly: true,
      circuitExp: 'OLED metin ekranı',
      topic: 'I²C SSD1306 OLED Ekran ve Dinamik Sayaç',
      mebCode: 'MEB 10.Sınıf Robotik · 2.3.1 (I²C Protokolü ve Grafik OLED Ekran)',
      realLife: 'Okul kütüphanesi veya atölye girişinde ziyaretçi/sıra numarasını anlık yenileyen kompakt I²C OLED bilgi paneli.',
      durationMin: 15,
      title: 'I²C SSD1306 OLED Canlı Sıra Sayacı',
      desc: 'Circuit Lab "OLED metin ekranı" devresinde 128×64 boyutlu SSD1306 OLED ekranı 0x3C I²C adresinde başlat. loop() içinde ekran tamponunu temizle, (0, 0) koordinatına başlık metni, (0, 16) koordinatına her 500 ms\'de bir artan sayac değerini yazdırıp display() ile ekrana aktar.',
      inputSpec: 'ESP32 · SSD1306 OLED (128×64, I²C 0x3C) · SDA: GPIO 21 · SCL: GPIO 22',
      expectedOutput: 'Üst satırda "LittleCode", alt satırda 500 ms aralıklarla artan 0, 1, 2... sayacı',
      criteria: 'Adafruit_SSD1306(128, 64) ve begin(..., 0x3C) (30p) · clearDisplay() + iki setCursor() (25p) · Başlık ve artan sayaç yazdırma (25p) · display() ile ekran yenileme (20p)',
      starter: '#include <Adafruit_SSD1306.h>\n// 128x64 OLED nesnesini oluştur\nint sayac = 0;\n\nvoid setup() {\n  // OLED ekranı 0x3C adresiyle başlat ve yazı boyutunu ayarla\n}\n\nvoid loop() {\n  // Ekranı temizle, başlık ile artan sayacı yaz ve ekrana aktar\n}\n',
      solution: '#include <Adafruit_SSD1306.h>\nAdafruit_SSD1306 ekran(128, 64);\nint sayac = 0;\n\nvoid setup() {\n  ekran.begin(2, 0x3C);\n  ekran.setTextSize(1);\n}\n\nvoid loop() {\n  ekran.clearDisplay();\n  ekran.setCursor(0, 0);\n  ekran.println("LittleCode");\n  ekran.setCursor(0, 16);\n  ekran.print(sayac++);\n  ekran.display();\n  delay(500);\n}\n',
      hints: [
        'OLED ekranlar metni doğrudan panele çizmez; önce bellekteki görüntü tamponu temizlenir, yeni metinler konumlandırılır ve son adımda tampon ekrana gönderilir.',
        'Adafruit_SSD1306 ekran(128, 64); tanımlayıp setup() içinde ekran.begin(2, 0x3C); çağır. loop() içinde clearDisplay(), setCursor(0, 0), setCursor(0, 16) ve display() kullan.',
        'ekran.clearDisplay(); ekran.setCursor(0, 0); ekran.println("LittleCode"); ekran.setCursor(0, 16); ekran.print(sayac++); ekran.display(); delay(500);'
      ],
      simChecks: [
        { label: 'Adafruit_SSD1306 (128x64) nesnesi tanımlanmış ve 0x3C adresinde başlatılmış', re: /Adafruit_SSD1306\s+\w+\s*\(\s*128\s*,\s*64[\s\S]*\.begin\s*\([^)]*0x3C/i },
        { label: 'Her karede clearDisplay() ve iki farklı satır için setCursor() çağrılmış', re: /\.clearDisplay\s*\(\s*\)[\s\S]*\.setCursor\s*\(\s*0\s*,\s*0\s*\)[\s\S]*\.setCursor\s*\(\s*0\s*,\s*(?:8|16)\s*\)/ },
        { label: 'OLED üzerine metin ve artan sayaç yazdırılmış', re: /\.print(?:ln)?\s*\([\s\S]*(?:sayac\+\+|\+\+sayac|sayac\s*\+=\s*1|sayac\s*=\s*sayac\s*\+\s*1)/ },
        { label: 'Tampon içeriği display() ile ekrana aktarılmış', re: /\.display\s*\(\s*\)/ }
      ]
    },
    {
      id: 'board-v46-m3',
      lang: 'board',
      level: 'Orta',
      mode: 'smart',
      simulatorOnly: true,
      circuitExp: 'Breadboard Yaya Geçidi (Çok Bileşenli)',
      topic: 'Buton Kontrollü Akıllı Yaya Geçidi Otomasyonu',
      mebCode: 'MEB 10.Sınıf Robotik · 2.2.3 (Çok Bileşenli Koşullu Otomasyon)',
      realLife: 'Okul önündeki sinyalize yaya geçidinde araçlara normalde yeşil yanarken yaya butonuna basıldığında sarı uyarı ve kırmızı durdurma fazına geçilmesi.',
      durationMin: 20,
      title: 'Buton Talepli Akıllı Yaya Geçidi Sinyalizasyonu',
      desc: 'Circuit Lab "Breadboard Yaya Geçidi (Çok Bileşenli)" devresinde Kırmızı (16), Sarı (17), Yeşil (18) LED\'lerini OUTPUT ve yaya talep butonunu (19) INPUT_PULLUP ayarla. Butona basıldığında (LOW) Yeşil\'i kapat, 500 ms Sarı, ardından 1200 ms Kırmızı yakıp Seri Monitöre "YAYA GECIYOR" yaz; basılmadığında yalnızca Yeşil yanık kalsın.',
      inputSpec: 'ESP32 · K: GPIO 16, S: GPIO 17, Y: GPIO 18 · Breadboard Buton: GPIO 19 (INPUT_PULLUP)',
      expectedOutput: 'Beklemede Yeşil HIGH; buton LOW olduğunda Sarı (500 ms) → Kırmızı (1200 ms) + Seri uyarı',
      criteria: '3 LED OUTPUT + buton INPUT_PULLUP (25p) · digitalRead(BTN) == LOW kontrolü (25p) · Sarı → Kırmızı geçişi ve Seri bildirim (30p) · Normal modda Yeşil koruma (20p)',
      starter: 'const int K = 16;\nconst int S = 17;\nconst int Y = 18;\nconst int BTN = 19;\n\nvoid setup() {\n  Serial.begin(115200);\n  // LED çıkışlarını ve dahili pull-up yaya butonunu ayarla\n}\n\nvoid loop() {\n  // Yaya butonuna basıldıysa Sarı -> Kırmızı geçişini uygula, değilse Yeşil yak\n}\n',
      solution: 'const int K = 16;\nconst int S = 17;\nconst int Y = 18;\nconst int BTN = 19;\n\nvoid setup() {\n  pinMode(K, OUTPUT);\n  pinMode(S, OUTPUT);\n  pinMode(Y, OUTPUT);\n  pinMode(BTN, INPUT_PULLUP);\n  Serial.begin(115200);\n}\n\nvoid loop() {\n  if (digitalRead(BTN) == LOW) {\n    digitalWrite(Y, LOW);\n    digitalWrite(S, HIGH);\n    delay(500);\n    digitalWrite(S, LOW);\n    digitalWrite(K, HIGH);\n    Serial.println("YAYA GECIYOR");\n    delay(1200);\n    digitalWrite(K, LOW);\n  } else {\n    digitalWrite(Y, HIGH);\n    digitalWrite(K, LOW);\n    digitalWrite(S, LOW);\n    delay(150);\n  }\n}\n',
      hints: [
        'Sistem iki çalışma durumuna sahiptir: normal trafik akışında araçlara yeşil verilir; yaya talebi algılandığında güvenli geçiş için sırayla sarı ve kırmızı fazlar işletilir.',
        'Dahili pull-up bağlı buton basılınca LOW okunur: if (digitalRead(BTN) == LOW) dalında önce Y\'yi LOW, S\'yi HIGH (500 ms), sonra K\'yi HIGH (1200 ms) yap ve Serial.println() yaz.',
        'if (digitalRead(BTN) == LOW) { digitalWrite(Y, LOW); digitalWrite(S, HIGH); delay(500); digitalWrite(S, LOW); digitalWrite(K, HIGH); Serial.println("YAYA GECIYOR"); delay(1200); digitalWrite(K, LOW); } else { digitalWrite(Y, HIGH); digitalWrite(K, LOW); digitalWrite(S, LOW); delay(150); }'
      ],
      simChecks: [
        { label: 'K (16), S (17), Y (18) OUTPUT ve BTN (19) INPUT_PULLUP ayarlanmış', re: /pinMode\s*\(\s*(?:K|16)\s*,\s*OUTPUT\s*\)[\s\S]*pinMode\s*\(\s*(?:S|17)\s*,\s*OUTPUT\s*\)[\s\S]*pinMode\s*\(\s*(?:Y|18)\s*,\s*OUTPUT\s*\)[\s\S]*pinMode\s*\(\s*(?:BTN|19)\s*,\s*INPUT_PULLUP\s*\)/ },
        { label: 'Yaya butonu digitalRead(BTN) == LOW koşuluyla denetlenmiş', re: /digitalRead\s*\(\s*(?:BTN|19)\s*\)\s*==\s*LOW/ },
        { label: 'Yaya talebinde Sarı → Kırmızı sıralaması ve Seri Monitör uyarısı yazılmış', re: /digitalWrite\s*\(\s*(?:S|17)\s*,\s*HIGH\s*\)[\s\S]*digitalWrite\s*\(\s*(?:K|16)\s*,\s*HIGH\s*\)[\s\S]*Serial\.println\s*\(/ },
        { label: 'Normal bekleme dalında Yeşil (18) HIGH yapılmış', re: /else\s*\{[\s\S]*digitalWrite\s*\(\s*(?:Y|18)\s*,\s*HIGH\s*\)/ }
      ]
    },
    {
      id: 'board-v46-m4',
      lang: 'board',
      level: 'Orta',
      mode: 'smart',
      simulatorOnly: true,
      circuitExp: 'Röle ile düşük gerilim lamba',
      topic: 'Röle Modülü ile Yük Anahtarlama (NO/COM)',
      mebCode: 'MEB 10.Sınıf Robotik · 2.2.6 (Elektromekanik Röle ile Yük Kontrolü)',
      realLife: 'Akıllı bahçe veya akvaryum aydınlatma zamanlayıcısında mikrodenetleyici çıkışıyla röle bobinini sürerek izole güç hattındaki lambayı güvenle açıp kapatmak.',
      durationMin: 15,
      title: 'Röle Kontrollü Zamanlı Lamba Anahtarlayıcı',
      desc: 'Circuit Lab "Röle ile düşük gerilim lamba" devresinde rölenin IN ucunu süren GPIO 2 pinini OUTPUT olarak ayarla ve 115200 baud seri iletişimi başlat. loop() içinde röleyi 1000 ms açık (HIGH), 1000 ms kapalı (LOW) tutarak lambayı anahtarla ve her geçişte durumu Seri Monitöre yazdır.',
      inputSpec: 'ESP32 · Röle IN: GPIO 2 · COM: 3V3 · NO → Mini Lamba (+) · Lamba (−) → GND',
      expectedOutput: 'Röle NO kontağı 1000 ms kapanıp (Lamba ACIK) 1000 ms açılır (Lamba KAPALI) + Seri rapor',
      criteria: 'GPIO 2 OUTPUT tanımı (25p) · HIGH ve LOW röle anahtarlama (30p) · 1000 ms zamanlama periyotları (25p) · Seri Monitör durum bildirimi (20p)',
      starter: 'const int ROLE = 2;\n\nvoid setup() {\n  // Röle pinini çıkış yap ve seri iletişimi başlat\n}\n\nvoid loop() {\n  // Röleyi 1000 ms aç, 1000 ms kapat ve durumu Seri Monitöre bildir\n}\n',
      solution: 'const int ROLE = 2;\n\nvoid setup() {\n  pinMode(ROLE, OUTPUT);\n  Serial.begin(115200);\n}\n\nvoid loop() {\n  digitalWrite(ROLE, HIGH);\n  Serial.println("Lamba ACIK");\n  delay(1000);\n\n  digitalWrite(ROLE, LOW);\n  Serial.println("Lamba KAPALI");\n  delay(1000);\n}\n',
      hints: [
        'Röle, düşük akımlı bir kontrol sinyaliyle ayrı bir güç devresini mekanik olarak açıp kapatan elektriksel bir anahtardır.',
        'GPIO 2 pinini OUTPUT yap; loop() içinde önce HIGH verip 1000 ms bekle, ardından LOW verip 1000 ms bekle ve her iki durumu Serial.println() ile raporla.',
        'digitalWrite(ROLE, HIGH); Serial.println("Lamba ACIK"); delay(1000); digitalWrite(ROLE, LOW); Serial.println("Lamba KAPALI"); delay(1000);'
      ],
      simChecks: [
        { label: 'Röle pini (GPIO 2) OUTPUT olarak ayarlanmış', re: /pinMode\s*\(\s*(?:ROLE|RELAY|2)\s*,\s*OUTPUT\s*\)/ },
        { label: 'Röle HIGH ve LOW komutlarıyla anahtarlanmış', re: /digitalWrite\s*\(\s*(?:ROLE|RELAY|2)\s*,\s*HIGH\s*\)[\s\S]*digitalWrite\s*\(\s*(?:ROLE|RELAY|2)\s*,\s*LOW\s*\)/ },
        { label: 'Açık ve kapalı fazlar 1000 ms delay() ile belirlenmiş', re: /delay\s*\(\s*1000\s*\)[\s\S]*delay\s*\(\s*1000\s*\)/ },
        { label: 'Seri Monitör başlatılmış ve durum bilgisi yazdırılmış', re: /Serial\.begin\s*\(\s*115200\s*\)[\s\S]*Serial\.println\s*\(/ }
      ]
    },

    // =========================================================================
    // ARDUINO / ESP32 (CIRCUIT LAB 4.3) — İLERİ (4: board-v46-i1 .. i4)
    // =========================================================================
    {
      id: 'board-v46-i1',
      lang: 'board',
      level: 'İleri',
      mode: 'smart',
      simulatorOnly: true,
      circuitExp: 'BMP280 hava istasyonu',
      topic: 'I²C BMP280 Barometrik Basınç ve Sıcaklık Ölçümü',
      mebCode: 'MEB 11.Sınıf IoT · 3.1.2 (I²C Çevresel Sensör Telemetrisi)',
      realLife: 'Okul meteoroloji köşesinde hava basıncındaki düşüşleri ve ortam sıcaklığını izleyerek fırtına öncesi erken uyarı verisi toplamak.',
      durationMin: 20,
      title: 'BMP280 I²C Mini Hava İstasyonu (hPa ve °C)',
      desc: 'Circuit Lab "BMP280 hava istasyonu" devresinde Adafruit_BMP280 kütüphanesiyle 0x76 I²C adresindeki sensörü başlat. Her 1000 ms\'de readPressure() değerini 100.0\'a bölerek hektopaskal (hPa) cinsinden basıncı ve readTemperature() ile sıcaklığı (°C) Seri Monitöre yazdır.',
      inputSpec: 'ESP32 · BMP280 I²C (0x76) · SDA: GPIO 21 · SCL: GPIO 22 · VCC: 3V3',
      expectedOutput: 'Her saniye "hPa: 1013.00" ve "C: 24.00" biçiminde barometrik basınç ve sıcaklık çıktısı',
      criteria: 'Adafruit_BMP280 nesnesi ve begin(0x76) (30p) · readPressure() / 100.0 dönüşümü (30p) · readTemperature() okuması (20p) · Seri çıktı ve 1000 ms döngü (20p)',
      starter: '#include <Adafruit_BMP280.h>\n// BMP280 sensör nesnesini tanımla\n\nvoid setup() {\n  Serial.begin(115200);\n  // 0x76 adresindeki BMP280 sensörünü başlat\n}\n\nvoid loop() {\n  // Basıncı hPa (Pa / 100.0) ve sıcaklığı °C olarak Seri Monitöre yazdır\n}\n',
      solution: '#include <Adafruit_BMP280.h>\nAdafruit_BMP280 bmp;\n\nvoid setup() {\n  Serial.begin(115200);\n  bmp.begin(0x76);\n}\n\nvoid loop() {\n  Serial.print("hPa: ");\n  Serial.println(bmp.readPressure() / 100.0);\n  Serial.print("C: ");\n  Serial.println(bmp.readTemperature());\n  delay(1000);\n}\n',
      hints: [
        'BMP280 ham basıncı Pascal (Pa) biriminde döndürür; meteorolojide kullanılan hektopaskal (hPa) birimine geçmek için yüzdelik ölçekleme gerekir.',
        'Global alanda Adafruit_BMP280 bmp; tanımla, setup() içinde bmp.begin(0x76); çağır; loop() içinde bmp.readPressure() / 100.0 ve bmp.readTemperature() sonuçlarını yazdır.',
        'Serial.print("hPa: "); Serial.println(bmp.readPressure() / 100.0); Serial.print("C: "); Serial.println(bmp.readTemperature()); delay(1000);'
      ],
      simChecks: [
        { label: 'Adafruit_BMP280 nesnesi tanımlanmış ve 0x76 adresinde başlatılmış', re: /Adafruit_BMP280\s+\w+\s*;[\s\S]*\.begin\s*\(\s*0x76\s*\)/i },
        { label: 'Basınç değeri readPressure() ile okunup 100.0 ile hPa birimine çevrilmiş', re: /\.readPressure\s*\(\s*\)\s*\/\s*100(?:\.0)?/ },
        { label: 'Sıcaklık değeri readTemperature() ile okunmuş', re: /\.readTemperature\s*\(\s*\)/ },
        { label: 'Ölçümler Seri Monitöre yazdırılıp 1000 ms bekleme eklenmiş', re: /Serial\.println\s*\([\s\S]*delay\s*\(\s*1000\s*\)/ }
      ]
    },
    {
      id: 'board-v46-i2',
      lang: 'board',
      level: 'İleri',
      mode: 'smart',
      simulatorOnly: true,
      circuitExp: 'RFID kart kimliği',
      topic: 'SPI Haberleşme ve MFRC522 RFID Kimlik Okuma',
      mebCode: 'MEB 11.Sınıf IoT · 3.2.1 (SPI Protokolü ve Temassız RFID Okuma)',
      realLife: 'Okul kütüphanesi veya bilişim laboratuvarı kapısında temassız öğrenci kartının benzersiz UID kimliğini okuyarak giriş günlüğü tutmak.',
      durationMin: 25,
      title: 'SPI RC522 Temassız Kart UID Okuyucu',
      desc: 'Circuit Lab "RFID kart kimliği" devresinde SPI hattına bağlı MFRC522 okuyucuyu SS=5, RST=22 pinleriyle tanımla; setup() içinde SPI.begin() ve PCD_Init() çağır. loop() içinde yeni kart algılandığında (PICC_IsNewCardPresent && PICC_ReadCardSerial) UID baytlarını döngüyle HEX biçiminde Seri Monitöre yazdırıp PICC_HaltA() ile kart oturumunu kapat.',
      inputSpec: 'ESP32 · RC522 SPI · SCK: 18, MISO: 19, MOSI: 23, SS: 5, RST: 22 · 3.3 V',
      expectedOutput: 'Kart yaklaştırıldığında UID baytlarının (ör. A1 B2 C3 D4) HEX formatında Seri Monitöre yazılması',
      criteria: 'MFRC522(5, 22) + SPI.begin() + PCD_Init() (30p) · Kart varlığı ve seri okuma koşulu (25p) · UID baytlarını HEX yazdırma (25p) · PICC_HaltA() sonlandırma (20p)',
      starter: '#include <SPI.h>\n#include <MFRC522.h>\n// SS=5, RST=22 ile MFRC522 nesnesini tanımla\n\nvoid setup() {\n  Serial.begin(115200);\n  // SPI veri yolunu ve RFID okuyucuyu başlat\n}\n\nvoid loop() {\n  // Yeni kart varsa UID baytlarını HEX yazdır ve kartı durdur\n}\n',
      solution: '#include <SPI.h>\n#include <MFRC522.h>\nMFRC522 rfid(5, 22);\n\nvoid setup() {\n  Serial.begin(115200);\n  SPI.begin();\n  rfid.PCD_Init();\n}\n\nvoid loop() {\n  if (rfid.PICC_IsNewCardPresent() && rfid.PICC_ReadCardSerial()) {\n    for (int i = 0; i < rfid.uid.size; i++) {\n      Serial.println(rfid.uid.uidByte[i], HEX);\n    }\n    rfid.PICC_HaltA();\n  }\n  delay(300);\n}\n',
      hints: [
        'RFID okuyucu SPI veri yoluyla haberleşir; her turda önce alanda yeni bir kart olup olmadığı, ardından kartın benzersiz kimlik dizisinin başarıyla okunup okunmadığı kontrol edilir.',
        'MFRC522 rfid(5, 22); tanımla; setup() içinde SPI.begin() ve rfid.PCD_Init() çağır. Kart okunduğunda rfid.uid.size kadar dönüp rfid.uid.uidByte[i] değerini HEX yazdır ve PICC_HaltA() çağır.',
        'if (rfid.PICC_IsNewCardPresent() && rfid.PICC_ReadCardSerial()) { for (int i = 0; i < rfid.uid.size; i++) { Serial.println(rfid.uid.uidByte[i], HEX); } rfid.PICC_HaltA(); }'
      ],
      simChecks: [
        { label: 'MFRC522 (5, 22) tanımlanmış, SPI.begin() ve PCD_Init() ile başlatılmış', re: /MFRC522\s+\w+\s*\(\s*5\s*,\s*22\s*\)[\s\S]*SPI\.begin\s*\(\s*\)[\s\S]*\.PCD_Init\s*\(\s*\)/ },
        { label: 'PICC_IsNewCardPresent() ve PICC_ReadCardSerial() ile kart algılanmış', re: /\.PICC_IsNewCardPresent\s*\(\s*\)\s*&&\s*\w+\.PICC_ReadCardSerial\s*\(\s*\)/ },
        { label: 'Kart UID baytları HEX biçiminde Seri Monitöre yazdırılmış', re: /uid\.uidByte\s*\[[^\]]+\]\s*,\s*HEX/ },
        { label: 'Okuma sonrası PICC_HaltA() ile kart iletişimi sonlandırılmış', re: /\.PICC_HaltA\s*\(\s*\)/ }
      ]
    },
    {
      id: 'board-v46-i3',
      lang: 'board',
      level: 'İleri',
      mode: 'smart',
      simulatorOnly: true,
      circuitExp: '7 segment sayı gösterimi',
      topic: 'Bit Düzeyi Maskeleme ve 7 Segment Gösterge Sürüşü',
      mebCode: 'MEB 10.Sınıf Robotik · 2.3.3 (Dizi, Bit Operatörleri ve 7 Segment Gösterge)',
      realLife: 'Spor salonu skorbordu veya otopark kat numarası göstergesinde tek bir bayt tablosundan 7 ayrı LED segmentini bit maskeleme ile sürmek.',
      durationMin: 25,
      title: 'Bit Maskelemeli 7 Segment 0–9 Dijital Sayacı',
      desc: 'Circuit Lab "7 segment sayı gösterimi" devresinde A–G segmentleri 330 Ω dirençlerle GPIO {13, 14, 16, 17, 18, 19, 23} pinlerine bağlıdır. Pin dizisini ve 0–9 rakamlarının 7-bit segment desenlerini ({63, 6, 91, 79, 102, 109, 125, 7, 127, 111}) tanımla; setup() içinde 7 pini for döngüsüyle OUTPUT yap ve loop() içinde bit kaydırma ((num[n] >> i) & 1) kullanarak 500 ms arayla 0–9 arası saydır.',
      inputSpec: 'ESP32 · Ortak Katot 7 Segment A..G: GPIO 13, 14, 16, 17, 18, 19, 23 (330 Ω) · K: GND',
      expectedOutput: '7 segment göstergede her 500 ms\'de 0\'dan 9\'a tüm rakamların doğru segmentlerle yanması',
      criteria: 'Pin ve rakam desen dizileri (25p) · setup() for döngüsüyle OUTPUT ayarı (25p) · İç içe döngü + (>> i) & 1 bit maskeleme (35p) · 500 ms zamanlama (15p)',
      starter: '// Segment pin dizisi (13, 14, 16, 17, 18, 19, 23) ve 0-9 desen tablosunu tanımla\n\nvoid setup() {\n  // 7 segment pinini döngüyle OUTPUT olarak ayarla\n}\n\nvoid loop() {\n  // 0-9 arası her rakam için 7 segment bitini kaydırıp pinlere yaz\n}\n',
      solution: 'int pins[] = {13, 14, 16, 17, 18, 19, 23};\nint num[] = {63, 6, 91, 79, 102, 109, 125, 7, 127, 111};\n\nvoid setup() {\n  for (int i = 0; i < 7; i++) {\n    pinMode(pins[i], OUTPUT);\n  }\n}\n\nvoid loop() {\n  for (int n = 0; n < 10; n++) {\n    for (int i = 0; i < 7; i++) {\n      digitalWrite(pins[i], (num[n] >> i) & 1);\n    }\n    delay(500);\n  }\n}\n',
      hints: [
        'Her rakam için 7 ayrı digitalWrite satırı yazmak yerine, her segmentin yanık/sönük durumunu tek bir tam sayının bitlerinde saklayıp döngüyle çözebilirsin.',
        'pins[] ve num[] dizilerini tanımla; iç döngüde i. biti ayıklamak için sağa bit kaydırma (>>) ve 1 ile bit düzeyinde VE (& 1) işlemini kullan.',
        'for (int n = 0; n < 10; n++) { for (int i = 0; i < 7; i++) { digitalWrite(pins[i], (num[n] >> i) & 1); } delay(500); }'
      ],
      simChecks: [
        { label: '7 segment GPIO pin dizisi ve 0–9 desen tablosu tanımlanmış', re: /\{\s*13\s*,\s*14\s*,\s*16\s*,\s*17\s*,\s*18\s*,\s*19\s*,\s*23\s*\}[\s\S]*\{\s*63\s*,\s*6\s*,\s*91\s*,/ },
        { label: 'setup() içinde 7 pin for döngüsüyle OUTPUT yapılmış', re: /for\s*\([^)]*7[^)]*\)\s*\{?\s*pinMode\s*\(\s*\w+\s*\[\s*\w+\s*\]\s*,\s*OUTPUT\s*\)/ },
        { label: 'Bit kaydırma (>>) ve & 1 maskeleme ile segmentler sürülmüş', re: /digitalWrite\s*\(\s*\w+\s*\[\s*\w+\s*\]\s*,\s*\(?\s*\w+\s*\[\s*\w+\s*\]\s*>>\s*\w+\s*\)?\s*&\s*1\s*\)/ },
        { label: 'Rakam geçiş süresi delay() ile ayarlanmış', re: /delay\s*\(\s*\d{3,4}\s*\)/ }
      ]
    },
    {
      id: 'board-v46-i4',
      lang: 'board',
      level: 'İleri',
      mode: 'smart',
      simulatorOnly: true,
      circuitExp: 'Sanal Wi-Fi bağlantısı',
      topic: 'ESP32 Kablosuz Ağ (Wi-Fi STA) ve IP İzleme',
      mebCode: 'MEB 11.Sınıf IoT · 3.3.1 (ESP32 Wi-Fi İstemci Bağlantısı ve Ağ Tanılama)',
      realLife: 'Akıllı kampüs sensör düğümünün yerel kablosuz ağa istemci (STA) modunda bağlanarak dinamik aldığı IP adresini yönetici konsoluna bildirmesi.',
      durationMin: 20,
      title: 'ESP32 Wi-Fi İstemci Bağlantısı ve Yerel IP Raporu',
      desc: 'Circuit Lab "Sanal Wi-Fi bağlantısı" devresinde <WiFi.h> kütüphanesini ekle. setup() içinde 115200 baud seri iletişimi başlat, WiFi.mode(WIFI_STA) ile istemci kipini seç ve WiFi.begin("CircuitLab-Lab", "") ile sanal laboratuvar ağına bağlan. loop() içinde WiFi.status() == WL_CONNECTED ise WiFi.localIP() adresini her 1000 ms\'de Seri Monitöre yazdır.',
      inputSpec: 'ESP32 DevKit V1 · Dahili Wi-Fi · Sanal SSID: "CircuitLab-Lab" (şifresiz)',
      expectedOutput: 'Ağa bağlanınca her 1000 ms\'de ESP32 yerel IP adresinin Seri Monitörde görüntülenmesi',
      criteria: '<WiFi.h> ve WiFi.mode(WIFI_STA) (25p) · WiFi.begin("CircuitLab-Lab", "") (25p) · WL_CONNECTED durum kontrolü (25p) · WiFi.localIP() çıktısı ve 1000 ms döngü (25p)',
      starter: '#include <WiFi.h>\n\nvoid setup() {\n  Serial.begin(115200);\n  // İstemci (STA) kipini seç ve "CircuitLab-Lab" ağına bağlan\n}\n\nvoid loop() {\n  // Bağlantı kurulduysa yerel IP adresini Seri Monitöre yazdır\n}\n',
      solution: '#include <WiFi.h>\n\nvoid setup() {\n  Serial.begin(115200);\n  WiFi.mode(WIFI_STA);\n  WiFi.begin("CircuitLab-Lab", "");\n}\n\nvoid loop() {\n  if (WiFi.status() == WL_CONNECTED) {\n    Serial.println(WiFi.localIP());\n  }\n  delay(1000);\n}\n',
      hints: [
        'ESP32 bir erişim noktasına bağlanırken önce çalışma kipi istemci olarak seçilir, ardından ağ kimliğiyle bağlantı başlatılır ve veri göndermeden önce bağlantının kurulduğu doğrulanır.',
        'setup() içinde WiFi.mode(WIFI_STA); ve WiFi.begin("CircuitLab-Lab", ""); çağır; loop() içinde WiFi.status() == WL_CONNECTED koşuluyla WiFi.localIP() yazdır.',
        'if (WiFi.status() == WL_CONNECTED) { Serial.println(WiFi.localIP()); } delay(1000);'
      ],
      simChecks: [
        { label: '<WiFi.h> dahil edilmiş ve WiFi.mode(WIFI_STA) seçilmiş', re: /#include\s*<WiFi\.h>[\s\S]*WiFi\.mode\s*\(\s*WIFI_STA\s*\)/ },
        { label: 'WiFi.begin() ile "CircuitLab-Lab" ağına bağlantı başlatılmış', re: /WiFi\.begin\s*\(\s*"CircuitLab-Lab"\s*,/ },
        { label: 'Bağlantı durumu WiFi.status() == WL_CONNECTED ile doğrulanmış', re: /WiFi\.status\s*\(\s*\)\s*==\s*WL_CONNECTED/ },
        { label: 'Yerel IP adresi WiFi.localIP() ile Seri Monitöre yazdırılmış', re: /Serial\.println\s*\(\s*WiFi\.localIP\s*\(\s*\)\s*\)/ }
      ]
    }
  ];

  window.LC_TASKS_V46 = (window.LC_TASKS_V46 || []).concat(PACK);
})();
