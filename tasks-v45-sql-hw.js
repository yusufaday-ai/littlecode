/* LittleCode v4.5 — SQL & Donanım / Circuit Lab 4.3 Görev Paketi (18 Görev) */
(function () {
  'use strict';

  const PACK = [
    // =========================================================================
    // SQL GÖREVLERİ — BAŞLANGIÇ (3)
    // =========================================================================
    {
      id: 'sql-v45-b1',
      lang: 'sql',
      level: 'Başlangıç',
      mode: 'smart',
      topic: 'SQL Seçme ve Karşılaştırma (WHERE)',
      title: 'Yüksek Kredili Dersleri Filtrele',
      desc: 'dersler tablosundan kredisi 4 ve üzeri (kredi >= 4) olan derslerin kod, ders_adi ve kredi sütunlarını listele.',
      inputSpec: 'Tablo: dersler (kod, ders_adi, seviye, kredi, alan) — 6 kayıt',
      expectedOutput: '4 satır: PY101 (4), DB201 (4), AI301 (5), AG302 (4)',
      criteria: 'Doğru sütun seçimi (kod, ders_adi, kredi) (40p) · WHERE kredi >= 4 koşulu (60p)',
      starter: '-- Tablo: dersler (kod, ders_adi, seviye, kredi, alan)\nSELECT kod, ders_adi, kredi\nFROM dersler\n-- Kredisi 4 ve üzeri olan dersleri filtrele\n',
      solution: 'SELECT kod, ders_adi, kredi\nFROM dersler\nWHERE kredi >= 4;\n',
      hints: [
        'Satırları sayısal bir koşulla süzmek için FROM dersler satırının altına WHERE ekle.',
        '4 ve üzeri ifadesi SQL dilinde >= operatörü ile yazılır: WHERE kredi >= 4.',
        'Tam sorgu: SELECT kod, ders_adi, kredi FROM dersler WHERE kredi >= 4;'
      ],
      expectedRows: [
        { kod: 'PY101', ders_adi: 'Python Programlama', kredi: 4 },
        { kod: 'DB201', ders_adi: 'SQL Veritabanı', kredi: 4 },
        { kod: 'AI301', ders_adi: 'Yapay Zeka Atölyesi', kredi: 5 },
        { kod: 'AG302', ders_adi: 'Ağ Teknolojileri', kredi: 4 }
      ],
      orderMatters: false
    },
    {
      id: 'sql-v45-b2',
      lang: 'sql',
      level: 'Başlangıç',
      mode: 'smart',
      topic: 'SQL Filtreleme ve Sıralama (WHERE + ORDER BY)',
      title: 'Tamamlanan Projeleri Puana Göre Sırala',
      desc: "projeler tablosundan durumu 'Tamamlandı' olan projelerin proje_adi, ogrenci_ad ve puan sütunlarını puan değerine göre büyükten küçüğe (DESC) sırala.",
      inputSpec: 'Tablo: projeler (pid, proje_adi, ogrenci_ad, kategori, puan, durum) — 6 kayıt',
      expectedOutput: '4 satır (azalan puan): Sohbet Botu (98), Akıllı Sera (95), Not Analizi (91), Okul Panosu (84)',
      criteria: 'Doğru sütun seçimi (25p) · WHERE durum = \'Tamamlandı\' filtresi (40p) · ORDER BY puan DESC sıralaması (35p)',
      starter: '-- Tablo: projeler (pid, proje_adi, ogrenci_ad, kategori, puan, durum)\nSELECT proje_adi, ogrenci_ad, puan\nFROM projeler\n-- Tamamlanan projeleri seç ve puana göre azalan sırala\n',
      solution: "SELECT proje_adi, ogrenci_ad, puan\nFROM projeler\nWHERE durum = 'Tamamlandı'\nORDER BY puan DESC;\n",
      hints: [
        "Metin değerlerini tek tırnak içinde karşılaştır: WHERE durum = 'Tamamlandı'.",
        'Büyükten küçüğe sıralamak için sorgunun sonuna ORDER BY puan DESC ekle.',
        "Tam sorgu: SELECT proje_adi, ogrenci_ad, puan FROM projeler WHERE durum = 'Tamamlandı' ORDER BY puan DESC;"
      ],
      expectedRows: [
        { proje_adi: 'Sohbet Botu', ogrenci_ad: 'Zeynep', puan: 98 },
        { proje_adi: 'Akıllı Sera', ogrenci_ad: 'Ada', puan: 95 },
        { proje_adi: 'Not Analizi', ogrenci_ad: 'Elif', puan: 91 },
        { proje_adi: 'Okul Panosu', ogrenci_ad: 'Kerem', puan: 84 }
      ],
      orderMatters: true
    },
    {
      id: 'sql-v45-b3',
      lang: 'sql',
      level: 'Başlangıç',
      mode: 'smart',
      topic: 'SQL Desen Eşleştirme (LIKE)',
      title: 'Metin Deseniyle Kulüp Arama (LIKE)',
      desc: "ogrenciler tablosundan kulup adı 'Robot' ifadesini içeren (LIKE '%Robot%') öğrencilerin ad, sinif ve kulup sütunlarını ad sütununa göre alfabetik artan (ASC) sırala.",
      inputSpec: 'Tablo: ogrenciler (id, ad, sinif, notu, kulup) — 6 kayıt',
      expectedOutput: '2 satır (artan ad): Ada (9A, Robotik), Mert (10B, Robotik)',
      criteria: 'Doğru sütun seçimi (25p) · WHERE kulup LIKE \'%Robot%\' deseni (45p) · ORDER BY ad ASC sıralaması (30p)',
      starter: '-- Tablo: ogrenciler (id, ad, sinif, notu, kulup)\nSELECT ad, sinif, kulup\nFROM ogrenciler\n-- LIKE ile kulüp adını ara ve ada göre sırala\n',
      solution: "SELECT ad, sinif, kulup\nFROM ogrenciler\nWHERE kulup LIKE '%Robot%'\nORDER BY ad ASC;\n",
      hints: [
        "Bir sütunun içinde geçen kelimeyi aramak için LIKE '%...%' kalıbını kullan.",
        "Koşulun WHERE kulup LIKE '%Robot%' şeklinde olmalı; ardından ada göre artan sıralama ekle.",
        "Tam sorgu: SELECT ad, sinif, kulup FROM ogrenciler WHERE kulup LIKE '%Robot%' ORDER BY ad ASC;"
      ],
      expectedRows: [
        { ad: 'Ada', sinif: '9A', kulup: 'Robotik' },
        { ad: 'Mert', sinif: '10B', kulup: 'Robotik' }
      ],
      orderMatters: true
    },

    // =========================================================================
    // SQL GÖREVLERİ — ORTA (3)
    // =========================================================================
    {
      id: 'sql-v45-m1',
      lang: 'sql',
      level: 'Orta',
      mode: 'smart',
      topic: 'SQL Gruplama ve Toplama (GROUP BY + SUM)',
      title: 'Seviyelere Göre Ders Sayısı ve Toplam Kredi',
      desc: 'dersler tablosunu seviye sütununa göre grupla; her seviye için ders sayısını COUNT(*) AS ders_sayisi ve toplam krediyi SUM(kredi) AS toplam_kredi takma adlarıyla hesapla.',
      inputSpec: 'Tablo: dersler (kod, ders_adi, seviye, kredi, alan) — 3 farklı seviye',
      expectedOutput: '3 satır: Başlangıç (2 ders, 7 kredi), Orta (2 ders, 7 kredi), İleri (2 ders, 9 kredi)',
      criteria: 'COUNT(*) AS ders_sayisi kullanımı (30p) · SUM(kredi) AS toplam_kredi kullanımı (35p) · GROUP BY seviye gruplaması (35p)',
      starter: '-- Tablo: dersler (kod, ders_adi, seviye, kredi, alan)\nSELECT seviye\nFROM dersler\n-- COUNT(*), SUM(kredi) ve GROUP BY ekle\n',
      solution: 'SELECT seviye, COUNT(*) AS ders_sayisi, SUM(kredi) AS toplam_kredi\nFROM dersler\nGROUP BY seviye;\n',
      hints: [
        'Her seviyedeki satır adedini saymak için COUNT(*), kredileri toplamak için SUM(...) kullanmayı düşün.',
        'SELECT satırında seviye ile birlikte COUNT(*) AS ders_sayisi ve SUM(kredi) AS toplam_kredi tanımlayıp GROUP BY seviye ekle.',
        'Tam sorgu: SELECT seviye, COUNT(*) AS ders_sayisi, SUM(kredi) AS toplam_kredi FROM dersler GROUP BY seviye;'
      ],
      expectedRows: [
        { seviye: 'Başlangıç', ders_sayisi: 2, toplam_kredi: 7 },
        { seviye: 'Orta', ders_sayisi: 2, toplam_kredi: 7 },
        { seviye: 'İleri', ders_sayisi: 2, toplam_kredi: 9 }
      ],
      orderMatters: false
    },
    {
      id: 'sql-v45-m2',
      lang: 'sql',
      level: 'Orta',
      mode: 'smart',
      topic: 'SQL İstatistiksel Özet (AVG, MAX, MIN)',
      title: 'Duruma Göre Proje Puan İstatistikleri',
      desc: 'projeler tablosunu durum sütununa göre grupla; her durum için ortalama puanı AVG(puan) AS ort_puan, en yüksek puanı MAX(puan) AS en_yuksek ve en düşük puanı MIN(puan) AS en_dusuk takma adlarıyla hesaplayıp ort_puan değerine göre büyükten küçüğe (DESC) sırala.',
      inputSpec: 'Tablo: projeler (pid, proje_adi, ogrenci_ad, kategori, puan, durum)',
      expectedOutput: '2 satır (azalan ort_puan): Tamamlandı (92 / 98 / 84), Devam (79 / 86 / 72)',
      criteria: 'AVG, MAX ve MIN fonksiyonları + doğru takma adlar (45p) · GROUP BY durum (30p) · ORDER BY ort_puan DESC (25p)',
      starter: '-- Tablo: projeler (pid, proje_adi, ogrenci_ad, kategori, puan, durum)\nSELECT durum\nFROM projeler\n-- AVG, MAX, MIN, GROUP BY ve ORDER BY ekle\n',
      solution: 'SELECT durum, AVG(puan) AS ort_puan, MAX(puan) AS en_yuksek, MIN(puan) AS en_dusuk\nFROM projeler\nGROUP BY durum\nORDER BY ort_puan DESC;\n',
      hints: [
        'Ortalama, en yüksek ve en düşük puanı tek sorguda özetlemek için üç farklı toplulaştırma fonksiyonunu durum grubuyla birlikte kullan.',
        'SELECT içinde AVG(puan) AS ort_puan, MAX(puan) AS en_yuksek, MIN(puan) AS en_dusuk yazıp GROUP BY durum ve ORDER BY ort_puan DESC ekle.',
        'Tam sorgu: SELECT durum, AVG(puan) AS ort_puan, MAX(puan) AS en_yuksek, MIN(puan) AS en_dusuk FROM projeler GROUP BY durum ORDER BY ort_puan DESC;'
      ],
      expectedRows: [
        { durum: 'Tamamlandı', ort_puan: 92, en_yuksek: 98, en_dusuk: 84 },
        { durum: 'Devam', ort_puan: 79, en_yuksek: 86, en_dusuk: 72 }
      ],
      orderMatters: true
    },
    {
      id: 'sql-v45-m3',
      lang: 'sql',
      level: 'Orta',
      mode: 'smart',
      topic: 'SQL Bileşik Koşul (WHERE ... AND ...)',
      title: 'Çoklu Koşulla Öğrenci Seçimi (AND)',
      desc: "ogrenciler tablosundan notu 75'ten büyük (notu > 75) VE kulübü 'Yazılım' olmayan (kulup != 'Yazılım') öğrencilerin ad, kulup ve notu sütunlarını notu değerine göre büyükten küçüğe (DESC) sırala.",
      inputSpec: 'Tablo: ogrenciler (id, ad, sinif, notu, kulup) — 6 kayıt',
      expectedOutput: '3 satır (azalan not): Zeynep (Yapay Zeka, 96), Ada (Robotik, 92), Deniz (Tasarım, 82)',
      criteria: 'Doğru sütun seçimi (20p) · WHERE notu > 75 AND kulup != \'Yazılım\' bileşik koşulu (50p) · ORDER BY notu DESC (30p)',
      starter: '-- Tablo: ogrenciler (id, ad, sinif, notu, kulup)\nSELECT ad, kulup, notu\nFROM ogrenciler\n-- İki koşulu AND ile birleştir ve notu azalan sırala\n',
      solution: "SELECT ad, kulup, notu\nFROM ogrenciler\nWHERE notu > 75 AND kulup != 'Yazılım'\nORDER BY notu DESC;\n",
      hints: [
        'İki farklı şartı aynı anda sağlamak için WHERE içinde AND bağlacını kullan.',
        "Eşit değil koşulu için != operatörünü yaz: notu > 75 AND kulup != 'Yazılım'.",
        "Tam sorgu: SELECT ad, kulup, notu FROM ogrenciler WHERE notu > 75 AND kulup != 'Yazılım' ORDER BY notu DESC;"
      ],
      expectedRows: [
        { ad: 'Zeynep', kulup: 'Yapay Zeka', notu: 96 },
        { ad: 'Ada', kulup: 'Robotik', notu: 92 },
        { ad: 'Deniz', kulup: 'Tasarım', notu: 82 }
      ],
      orderMatters: true
    },

    // =========================================================================
    // SQL GÖREVLERİ — İLERİ (3)
    // =========================================================================
    {
      id: 'sql-v45-i1',
      lang: 'sql',
      level: 'İleri',
      mode: 'smart',
      topic: 'SQL Analitik Boru Hattı (WHERE + GROUP BY + ORDER BY + LIMIT)',
      title: 'Başarılı Öğrencilerde Sınıf Liderlik Tablosu',
      desc: 'ogrenciler tablosunda önce notu 70 ve üzeri (notu >= 70) öğrencileri filtrele; ardından sinif sütununa göre gruplayıp AVG(notu) AS ortalama ve MAX(notu) AS zirve değerlerini hesapla. Sonuçları ortalama sütununa göre azalan (DESC) sıralayıp ilk 2 sınıfı (LIMIT 2) getir.',
      inputSpec: 'Tablo: ogrenciler — önce WHERE notu >= 70, sonra GROUP BY sinif, ORDER BY ortalama DESC, LIMIT 2',
      expectedOutput: '2 satır: 10B (ortalama 96, zirve 96), 11A (ortalama 85, zirve 88)',
      criteria: 'WHERE notu >= 70 ön filtresi (25p) · GROUP BY sinif + AVG/MAX (35p) · ORDER BY ortalama DESC (20p) · LIMIT 2 (20p)',
      starter: '-- Tablo: ogrenciler (id, ad, sinif, notu, kulup)\nSELECT sinif\nFROM ogrenciler\n-- WHERE -> GROUP BY -> ORDER BY -> LIMIT sırasını kur\n',
      solution: 'SELECT sinif, AVG(notu) AS ortalama, MAX(notu) AS zirve\nFROM ogrenciler\nWHERE notu >= 70\nGROUP BY sinif\nORDER BY ortalama DESC\nLIMIT 2;\n',
      hints: [
        'SQL yazım sırası: SELECT ... FROM ... WHERE ... GROUP BY ... ORDER BY ... LIMIT ...',
        'WHERE notu >= 70 düşük notu (64) eler; böylece 10B sınıfının ortalaması 96 olarak ilk sıraya yükselir.',
        'Tam sorgu: SELECT sinif, AVG(notu) AS ortalama, MAX(notu) AS zirve FROM ogrenciler WHERE notu >= 70 GROUP BY sinif ORDER BY ortalama DESC LIMIT 2;'
      ],
      expectedRows: [
        { sinif: '10B', ortalama: 96, zirve: 96 },
        { sinif: '11A', ortalama: 85, zirve: 88 }
      ],
      orderMatters: true
    },
    {
      id: 'sql-v45-i2',
      lang: 'sql',
      level: 'İleri',
      mode: 'smart',
      topic: 'SQL Kayıt Ekleme ve Top-N Raporlama (INSERT + SELECT)',
      title: 'Yeni Proje Ekle ve En İyi 3 Projeyi Raporla',
      desc: "Önce projeler tablosuna yeni bir kayıt ekle: pid=7, proje_adi='Güneş Takip', ogrenci_ad='Ece', kategori='Donanım', puan=97, durum='Tamamlandı'. Ardından durum='Tamamlandı' VE puan >= 90 koşulunu sağlayan projelerin proje_adi, ogrenci_ad ve puan sütunlarını puan değerine göre azalan (DESC) sıralayıp ilk 3 projeyi (LIMIT 3) getir.",
      inputSpec: 'Tablo: projeler (6 mevcut kayıt + 1 yeni INSERT kaydı)',
      expectedOutput: '3 satır: Sohbet Botu (Zeynep, 98), Güneş Takip (Ece, 97), Akıllı Sera (Ada, 95)',
      criteria: 'INSERT INTO projeler (...) VALUES (...) komutu (35p) · WHERE durum = \'Tamamlandı\' AND puan >= 90 (35p) · ORDER BY puan DESC LIMIT 3 (30p)',
      starter: "-- 1. Adım: projeler tablosuna 7 numaralı 'Güneş Takip' kaydını ekle\n\n-- 2. Adım: Tamamlanan ve puanı 90+ olan ilk 3 projeyi sırala\nSELECT proje_adi, ogrenci_ad, puan\nFROM projeler;\n",
      solution: "INSERT INTO projeler (pid, proje_adi, ogrenci_ad, kategori, puan, durum)\nVALUES (7, 'Güneş Takip', 'Ece', 'Donanım', 97, 'Tamamlandı');\n\nSELECT proje_adi, ogrenci_ad, puan\nFROM projeler\nWHERE durum = 'Tamamlandı' AND puan >= 90\nORDER BY puan DESC\nLIMIT 3;\n",
      hints: [
        "İki SQL ifadesini noktalı virgül (;) ile ayır: ilk ifade INSERT INTO projeler (...) VALUES (...); olsun.",
        "İkinci ifadede WHERE durum = 'Tamamlandı' AND puan >= 90 filtresini uygulayıp ORDER BY puan DESC LIMIT 3 ekle.",
        "INSERT INTO projeler (pid, proje_adi, ogrenci_ad, kategori, puan, durum) VALUES (7, 'Güneş Takip', 'Ece', 'Donanım', 97, 'Tamamlandı'); SELECT proje_adi, ogrenci_ad, puan FROM projeler WHERE durum = 'Tamamlandı' AND puan >= 90 ORDER BY puan DESC LIMIT 3;"
      ],
      expectedRows: [
        { proje_adi: 'Sohbet Botu', ogrenci_ad: 'Zeynep', puan: 98 },
        { proje_adi: 'Güneş Takip', ogrenci_ad: 'Ece', puan: 97 },
        { proje_adi: 'Akıllı Sera', ogrenci_ad: 'Ada', puan: 95 }
      ],
      orderMatters: true
    },
    {
      id: 'sql-v45-i3',
      lang: 'sql',
      level: 'İleri',
      mode: 'smart',
      topic: 'SQL Veri Ekleme ve Seviye Kredi Ortalaması',
      title: 'Yeni Ders Ekle ve Seviye Kredi Ortalamasını Sırala',
      desc: "dersler tablosuna kod='IOT203', ders_adi='Nesnelerin İnterneti', seviye='Orta', kredi=5, alan='Donanım' kaydını ekle. Ardından dersler tablosunu seviye sütununa göre gruplayıp COUNT(*) AS ders_sayisi ve AVG(kredi) AS ort_kredi sütunlarını hesapla; sonuçları ort_kredi değerine göre büyükten küçüğe (DESC) sırala.",
      inputSpec: 'Tablo: dersler (6 mevcut kayıt + 1 yeni Orta seviye 5 kredili ders)',
      expectedOutput: '3 satır (azalan ort_kredi): İleri (2, 4.5), Orta (3, 4), Başlangıç (2, 3.5)',
      criteria: 'INSERT INTO dersler komutu (35p) · GROUP BY seviye + COUNT/AVG takma adları (40p) · ORDER BY ort_kredi DESC (25p)',
      starter: "-- 1. Adım: IOT203 kodlu 'Nesnelerin İnterneti' dersini ekle\n\n-- 2. Adım: Seviyelere göre ders sayısı ve ortalama krediyi sırala\nSELECT seviye\nFROM dersler;\n",
      solution: "INSERT INTO dersler (kod, ders_adi, seviye, kredi, alan)\nVALUES ('IOT203', 'Nesnelerin İnterneti', 'Orta', 5, 'Donanım');\n\nSELECT seviye, COUNT(*) AS ders_sayisi, AVG(kredi) AS ort_kredi\nFROM dersler\nGROUP BY seviye\nORDER BY ort_kredi DESC;\n",
      hints: [
        'İki ifadeyi noktalı virgülle (;) ayır: önce dersler tablosuna yeni satırı INSERT INTO ... VALUES (...) ile ekle.',
        'İkinci sorguda COUNT(*) AS ders_sayisi ve AVG(kredi) AS ort_kredi sütunlarını GROUP BY seviye ile hesaplayıp ORDER BY ort_kredi DESC ile sırala.',
        "INSERT INTO dersler (kod, ders_adi, seviye, kredi, alan) VALUES ('IOT203', 'Nesnelerin İnterneti', 'Orta', 5, 'Donanım'); SELECT seviye, COUNT(*) AS ders_sayisi, AVG(kredi) AS ort_kredi FROM dersler GROUP BY seviye ORDER BY ort_kredi DESC;"
      ],
      expectedRows: [
        { seviye: 'İleri', ders_sayisi: 2, ort_kredi: 4.5 },
        { seviye: 'Orta', ders_sayisi: 3, ort_kredi: 4 },
        { seviye: 'Başlangıç', ders_sayisi: 2, ort_kredi: 3.5 }
      ],
      orderMatters: true
    },

    // =========================================================================
    // ARDUINO / ESP32 (CIRCUIT LAB 4.3) GÖREVLERİ — BAŞLANGIÇ (3)
    // =========================================================================
    {
      id: 'board-v45-b1',
      lang: 'board',
      level: 'Başlangıç',
      mode: 'smart',
      simulatorOnly: true,
      circuitExp: 'Buton ile LED',
      topic: 'Dijital Giriş ve Dahili Pull-Up (INPUT_PULLUP)',
      title: 'Buton ile LED Kontrolü (INPUT_PULLUP)',
      desc: 'Circuit Lab "Buton ile LED" devresinde GPIO 18 pinindeki butonu INPUT_PULLUP, GPIO 2 pinindeki LED\'i OUTPUT olarak tanımla. Butona basıldığında (digitalRead(BTN) == LOW) LED\'i yakıp Seri Monitöre mesaj yaz; bırakıldığında LED\'i söndür.',
      inputSpec: 'ESP32 · LED: GPIO 2 (220 Ω direnç) · Buton: GPIO 18 ↔ GND (INPUT_PULLUP)',
      expectedOutput: 'Butona basılıyken GPIO 2 HIGH + Seri Monitör mesajı; bırakılınca GPIO 2 LOW',
      criteria: 'pinMode(BTN, INPUT_PULLUP) (25p) · pinMode(LED, OUTPUT) (25p) · digitalRead koşulu (25p) · HIGH/LOW LED kontrolü (25p)',
      starter: 'const int LED = 2;\nconst int BTN = 18;\n\nvoid setup() {\n  Serial.begin(115200);\n  // LED ve BTN pin modlarını ayarla\n}\n\nvoid loop() {\n  // Buton durumunu oku ve LED\'i kontrol et\n  delay(100);\n}\n',
      solution: 'const int LED = 2;\nconst int BTN = 18;\n\nvoid setup() {\n  pinMode(LED, OUTPUT);\n  pinMode(BTN, INPUT_PULLUP);\n  Serial.begin(115200);\n}\n\nvoid loop() {\n  if (digitalRead(BTN) == LOW) {\n    digitalWrite(LED, HIGH);\n    Serial.println("Butona basildi");\n  } else {\n    digitalWrite(LED, LOW);\n  }\n  delay(100);\n}\n',
      hints: [
        'setup() içinde pinMode(LED, OUTPUT); ve dahili direnç için pinMode(BTN, INPUT_PULLUP); yaz.',
        'INPUT_PULLUP bağlantısında butona basılınca pin GND\'ye çekilir; yani digitalRead(BTN) == LOW olur.',
        'if (digitalRead(BTN) == LOW) { digitalWrite(LED, HIGH); Serial.println("Butona basildi"); } else { digitalWrite(LED, LOW); }'
      ],
      simChecks: [
        { label: 'Buton pini INPUT_PULLUP olarak yapılandırılmış', re: /pinMode\s*\(\s*(?:BTN|18|\w+)\s*,\s*INPUT_PULLUP\s*\)/ },
        { label: 'LED pini OUTPUT olarak ayarlanmış', re: /pinMode\s*\(\s*(?:LED|2|\w+)\s*,\s*OUTPUT\s*\)/ },
        { label: 'digitalRead() ile buton durumu okunmuş', re: /digitalRead\s*\(\s*(?:BTN|18|\w+)\s*\)/ },
        { label: 'LED için HIGH ve LOW çıkış komutları yazılmış', re: /digitalWrite\s*\([^)]*,\s*HIGH\s*\)[\s\S]*digitalWrite\s*\([^)]*,\s*LOW\s*\)/ }
      ]
    },
    {
      id: 'board-v45-b2',
      lang: 'board',
      level: 'Başlangıç',
      mode: 'smart',
      simulatorOnly: true,
      circuitExp: 'Trafik lambası',
      topic: 'Çoklu Dijital Çıkış ve Zamanlama',
      title: 'Üç Fazlı Trafik Lambası Sıralayıcı',
      desc: 'Circuit Lab "Trafik lambası" devresinde GPIO 16 (Kırmızı), GPIO 17 (Sarı) ve GPIO 18 (Yeşil) LED\'lerini OUTPUT olarak ayarla. Sırasıyla Kırmızı (2000 ms), Sarı (700 ms) ve Yeşil (2000 ms) fazlarını yakıp söndüren döngüyü yaz.',
      inputSpec: 'ESP32 · Kırmızı LED: GPIO 16 · Sarı LED: GPIO 17 · Yeşil LED: GPIO 18',
      expectedOutput: '16 HIGH (2000 ms) -> LOW -> 17 HIGH (700 ms) -> LOW -> 18 HIGH (2000 ms) -> LOW',
      criteria: '3 LED pinMode OUTPUT (25p) · Kırmızı-Sarı-Yeşil sırayla HIGH (35p) · Faz sonu LOW kapatma (20p) · delay() zamanlaması (20p)',
      starter: 'const int KIRMIZI = 16;\nconst int SARI = 17;\nconst int YESIL = 18;\n\nvoid setup() {\n  // 3 trafik LED pinini OUTPUT olarak tanımla\n}\n\nvoid loop() {\n  // Kırmızı -> Sarı -> Yeşil sırasını yaz\n}\n',
      solution: 'const int KIRMIZI = 16;\nconst int SARI = 17;\nconst int YESIL = 18;\n\nvoid setup() {\n  pinMode(KIRMIZI, OUTPUT);\n  pinMode(SARI, OUTPUT);\n  pinMode(YESIL, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(KIRMIZI, HIGH);\n  delay(2000);\n  digitalWrite(KIRMIZI, LOW);\n\n  digitalWrite(SARI, HIGH);\n  delay(700);\n  digitalWrite(SARI, LOW);\n\n  digitalWrite(YESIL, HIGH);\n  delay(2000);\n  digitalWrite(YESIL, LOW);\n}\n',
      hints: [
        'setup() içinde KIRMIZI, SARI ve YESIL (veya 16, 17, 18) için pinMode(..., OUTPUT) çağrılarını ekle.',
        'Her ışık fazında önce digitalWrite(pin, HIGH), sonra delay(süre) ve ardından digitalWrite(pin, LOW) kullan.',
        'KIRMIZI için delay(2000), SARI için delay(700), YESIL için delay(2000) ile üç aşamayı arka arkaya tamamla.'
      ],
      simChecks: [
        { label: 'Üç trafik LED pini (16, 17, 18) OUTPUT olarak tanımlanmış', re: /pinMode\s*\(\s*(?:KIRMIZI|16)\s*,\s*OUTPUT\s*\)[\s\S]*pinMode\s*\(\s*(?:SARI|17)\s*,\s*OUTPUT\s*\)[\s\S]*pinMode\s*\(\s*(?:YESIL|18)\s*,\s*OUTPUT\s*\)/ },
        { label: 'Kırmızı, Sarı ve Yeşil LED sırayla HIGH yapılmış', re: /digitalWrite\s*\(\s*(?:KIRMIZI|16)\s*,\s*HIGH\s*\)[\s\S]*digitalWrite\s*\(\s*(?:SARI|17)\s*,\s*HIGH\s*\)[\s\S]*digitalWrite\s*\(\s*(?:YESIL|18)\s*,\s*HIGH\s*\)/ },
        { label: 'Faz geçişlerinde LED söndürme (LOW) komutu kullanılmış', re: /digitalWrite\s*\([^)]*,\s*LOW\s*\)/ },
        { label: 'Faz bekleme süreleri delay() ile belirlenmiş', re: /delay\s*\(\s*\d{3,4}\s*\)/ }
      ]
    },
    {
      id: 'board-v45-b3',
      lang: 'board',
      level: 'Başlangıç',
      mode: 'smart',
      simulatorOnly: true,
      circuitExp: 'Hareket alarmı',
      topic: 'PIR Sensörü ve Buzzer Sesli Alarm',
      title: 'PIR Hareket Algılama ve Buzzer Alarmı',
      desc: 'Circuit Lab "Hareket alarmı" devresinde GPIO 27\'deki PIR sensörünü INPUT, GPIO 25\'teki buzzer\'ı OUTPUT olarak ayarla. Hareket algılandığında tone(BUZZER, 1000) ile alarm çalıp Seri Monitöre uyarı yaz; hareket yoksa noTone(BUZZER) ile sustur.',
      inputSpec: 'ESP32 · PIR Sensörü OUT: GPIO 27 · Buzzer (+): GPIO 25',
      expectedOutput: 'Hareket varken 1000 Hz buzzer sesi + seri uyarı; hareket yokken sessiz (noTone)',
      criteria: 'PIR INPUT ve BUZZER OUTPUT tanımı (25p) · digitalRead(PIR) kontrolü (25p) · tone() alarmı (25p) · noTone() susturma (25p)',
      starter: 'const int PIR = 27;\nconst int BUZZER = 25;\n\nvoid setup() {\n  Serial.begin(115200);\n  // PIR ve BUZZER pin modlarını ayarla\n}\n\nvoid loop() {\n  // Hareket durumuna göre buzzer alarmını aç veya sustur\n  delay(300);\n}\n',
      solution: 'const int PIR = 27;\nconst int BUZZER = 25;\n\nvoid setup() {\n  pinMode(PIR, INPUT);\n  pinMode(BUZZER, OUTPUT);\n  Serial.begin(115200);\n}\n\nvoid loop() {\n  if (digitalRead(PIR) == HIGH) {\n    tone(BUZZER, 1000);\n    Serial.println("Hareket algilandi!");\n  } else {\n    noTone(BUZZER);\n  }\n  delay(300);\n}\n',
      hints: [
        'setup() içinde pinMode(PIR, INPUT); ve pinMode(BUZZER, OUTPUT); satırlarını ekle.',
        'loop() içinde if (digitalRead(PIR) == HIGH) koşulunu kurarak hareket olup olmadığını denetle.',
        'Koşul doğruysa tone(BUZZER, 1000); ve Serial.println("Hareket algilandi!");, değilse noTone(BUZZER); yaz.'
      ],
      simChecks: [
        { label: 'PIR pini INPUT, Buzzer pini OUTPUT olarak ayarlanmış', re: /pinMode\s*\(\s*(?:PIR|27)\s*,\s*INPUT\s*\)[\s\S]*pinMode\s*\(\s*(?:BUZZER|25)\s*,\s*OUTPUT\s*\)/ },
        { label: 'digitalRead() ile PIR sensörü okunmuş', re: /digitalRead\s*\(\s*(?:PIR|27|\w+)\s*\)/ },
        { label: 'Hareket algılandığında tone() ile sesli uyarı üretilmiş', re: /tone\s*\(\s*(?:BUZZER|25|\w+)\s*,\s*\d+\s*\)/ },
        { label: 'Hareket olmadığında noTone() ile buzzer susturulmuş', re: /noTone\s*\(\s*(?:BUZZER|25|\w+)\s*\)/ }
      ]
    },

    // =========================================================================
    // ARDUINO / ESP32 (CIRCUIT LAB 4.3) GÖREVLERİ — ORTA (3)
    // =========================================================================
    {
      id: 'board-v45-m1',
      lang: 'board',
      level: 'Orta',
      mode: 'smart',
      simulatorOnly: true,
      circuitExp: 'Ultrasonik mesafe alarmı',
      topic: 'HC-SR04 Ultrasonik Mesafe Ölçümü',
      title: 'HC-SR04 Park Sensörü ve 20 cm Uyarısı',
      desc: 'Circuit Lab "Ultrasonik mesafe alarmı" devresinde TRIG (GPIO 5) pininden 10 µs tetik darbesi gönder, pulseIn(ECHO, HIGH) ile GPIO 18\'den yankı süresini ölçüp 58.0\'a bölerek santimetre cinsinden mesafeyi hesapla. Mesafe 20 cm altındaysa GPIO 2\'deki uyarı LED\'ini yak.',
      inputSpec: 'ESP32 · HC-SR04 TRIG: GPIO 5, ECHO: GPIO 18 · Uyarı LED: GPIO 2',
      expectedOutput: 'Seri Monitörde cm cinsinden mesafe; mesafe < 20 ise GPIO 2 HIGH',
      criteria: 'TRIG/ECHO/LED pinMode tanımları (20p) · 10 µs tetik darbesi (25p) · pulseIn() ile ölçüm (30p) · 20 cm eşik LED kontrolü (25p)',
      starter: 'const int TRIG = 5;\nconst int ECHO = 18;\nconst int LED = 2;\n\nvoid setup() {\n  Serial.begin(115200);\n  // TRIG, ECHO ve LED pinlerini yapılandır\n}\n\nvoid loop() {\n  // 10 µs tetik sinyali gönder, pulseIn ile mesafeyi hesapla ve < 20 uyarısı üret\n  delay(500);\n}\n',
      solution: 'const int TRIG = 5;\nconst int ECHO = 18;\nconst int LED = 2;\n\nvoid setup() {\n  Serial.begin(115200);\n  pinMode(TRIG, OUTPUT);\n  pinMode(ECHO, INPUT);\n  pinMode(LED, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(TRIG, LOW);\n  delayMicroseconds(2);\n  digitalWrite(TRIG, HIGH);\n  delayMicroseconds(10);\n  digitalWrite(TRIG, LOW);\n  float mesafe = pulseIn(ECHO, HIGH) / 58.0;\n  Serial.print("Mesafe cm: ");\n  Serial.println(mesafe);\n  digitalWrite(LED, mesafe < 20);\n  delay(500);\n}\n',
      hints: [
        'TRIG pini OUTPUT, ECHO pini INPUT, LED pini OUTPUT olmalıdır.',
        'Tetikleme için TRIG\'i 2 µs LOW, ardından 10 µs HIGH ve tekrar LOW yapıp pulseIn(ECHO, HIGH) / 58.0 hesapla.',
        'Uyarı LED\'i için digitalWrite(LED, mesafe < 20); veya if (mesafe < 20) { digitalWrite(LED, HIGH); } yapısını kullan.'
      ],
      simChecks: [
        { label: 'TRIG OUTPUT, ECHO INPUT olarak yapılandırılmış', re: /pinMode\s*\(\s*(?:TRIG|5)\s*,\s*OUTPUT\s*\)[\s\S]*pinMode\s*\(\s*(?:ECHO|18)\s*,\s*INPUT\s*\)/ },
        { label: 'delayMicroseconds(10) ile ultrasonik tetik darbesi üretilmiş', re: /delayMicroseconds\s*\(\s*10\s*\)/ },
        { label: 'pulseIn(ECHO, HIGH) ile yankı süresi okunmuş', re: /pulseIn\s*\(\s*(?:ECHO|18|\w+)\s*,\s*HIGH\s*\)/ },
        { label: '20 cm eşik kontrolüyle uyarı LED çıkışı sürülmüş', re: /(?:<\s*20[\s\S]*digitalWrite|digitalWrite\s*\([^)]*<\s*20)/ }
      ]
    },
    {
      id: 'board-v45-m2',
      lang: 'board',
      level: 'Orta',
      mode: 'smart',
      simulatorOnly: true,
      circuitExp: 'Servo Motor Kontrolü',
      topic: 'Analog Giriş ve Servo Motor Konumlandırma',
      title: 'Potansiyometre ile Servo Açı Kontrolü (0–180°)',
      desc: 'Circuit Lab "Servo Motor Kontrolü" devresinde Servo kütüphanesiyle GPIO 13\'e bağlı servoyu başlat. GPIO 34\'teki potansiyometreden analogRead(34) ile 0–4095 aralığında değer oku, map() ile 0–180 dereceye dönüştür ve servo motoru o açıya getir.',
      inputSpec: 'ESP32 · Potansiyometre SIG: GPIO 34 (0–4095) · Servo SIG: GPIO 13',
      expectedOutput: 'Potansiyometre çevrildikçe servo 0–180° aralığında döner ve açı Seri Monitörde yazılır',
      criteria: 'Servo nesnesi ve attach(13) (25p) · analogRead(34) okuması (25p) · map(..., 0, 4095, 0, 180) dönüşümü (25p) · motor.write(aci) (25p)',
      starter: '#include <Servo.h>\n// Servo nesnesi tanımla\n\nvoid setup() {\n  Serial.begin(115200);\n  // Servoyu GPIO 13 pinine bağla\n}\n\nvoid loop() {\n  // GPIO 34 analog değerini 0-180 dereceye dönüştürüp servoya yaz\n  delay(150);\n}\n',
      solution: '#include <Servo.h>\nServo motor;\n\nvoid setup() {\n  motor.attach(13);\n  Serial.begin(115200);\n}\n\nvoid loop() {\n  int pot = analogRead(34);\n  int aci = map(pot, 0, 4095, 0, 180);\n  motor.write(aci);\n  Serial.println(aci);\n  delay(150);\n}\n',
      hints: [
        'Global alanda Servo motor; tanımla ve setup() içinde motor.attach(13); ile pini bağla.',
        'ESP32 analog çözünürlüğü 12 bittir (0–4095): int aci = map(analogRead(34), 0, 4095, 0, 180); kullan.',
        'Hesaplanan açıyı motor.write(aci); ile servoya gönderip Serial.println(aci); ile izle.'
      ],
      simChecks: [
        { label: 'Servo nesnesi 13 numaralı pine bağlanmış (attach)', re: /\.attach\s*\(\s*(?:SERVO_PIN|13|\w+)\s*\)/ },
        { label: 'Potansiyometre değeri analogRead(34) ile okunmuş', re: /analogRead\s*\(\s*(?:POT|34|\w+)\s*\)/ },
        { label: 'map() ile analog değer 0–180 derece aralığına ölçeklenmiş', re: /map\s*\([^,]+,\s*0\s*,\s*(?:4095|1023)\s*,\s*0\s*,\s*180\s*\)/ },
        { label: 'Açı değeri motor.write() ile servoya gönderilmiş', re: /\.write\s*\(\s*\w+\s*\)/ }
      ]
    },
    {
      id: 'board-v45-m3',
      lang: 'board',
      level: 'Orta',
      mode: 'smart',
      simulatorOnly: true,
      circuitExp: 'DHT22 Sıcaklık ve Nem',
      topic: 'DHT22 Çevre Sensörü ve Seri Telemetri',
      title: 'DHT22 Sıcaklık ve Nem İzleme İstasyonu',
      desc: 'Circuit Lab "DHT22 Sıcaklık ve Nem" devresinde GPIO 4\'teki DHT22 sensörünü başlat (dht.begin()). Her saniye sıcaklık (readTemperature) ve bağıl nem (readHumidity) değerlerini okuyup Seri Monitöre yazdır.',
      inputSpec: 'ESP32 · DHT22 DATA: GPIO 4 · VCC: 3V3 · GND',
      expectedOutput: 'Seri Monitörde her 1000 ms\'de güncel Sicaklik (°C) ve Nem (%) çıktısı',
      criteria: 'DHT dht(DHTPIN, DHT22) ve dht.begin() (30p) · readTemperature() (25p) · readHumidity() (25p) · Seri Monitör çıktısı (20p)',
      starter: '#include <DHT.h>\n#define DHTPIN 4\n// DHT22 nesnesini tanımla\n\nvoid setup() {\n  Serial.begin(115200);\n  // Sensörü başlat\n}\n\nvoid loop() {\n  // Sıcaklık ve nemi okuyup Seri Monitöre yazdır\n  delay(1000);\n}\n',
      solution: '#include <DHT.h>\n#define DHTPIN 4\nDHT dht(DHTPIN, DHT22);\n\nvoid setup() {\n  Serial.begin(115200);\n  dht.begin();\n}\n\nvoid loop() {\n  float sicaklik = dht.readTemperature();\n  float nem = dht.readHumidity();\n  Serial.print("Sicaklik: ");\n  Serial.println(sicaklik);\n  Serial.print("Nem: ");\n  Serial.println(nem);\n  delay(1000);\n}\n',
      hints: [
        'Global alanda DHT dht(DHTPIN, DHT22); tanımlayıp setup() içinde dht.begin(); çağır.',
        'Sıcaklık için dht.readTemperature(), nem için dht.readHumidity() fonksiyonlarını float değişkenlere ata.',
        'Serial.print("Sicaklik: "); Serial.println(sicaklik); ve benzer şekilde nemi yazdır.'
      ],
      simChecks: [
        { label: 'DHT22 nesnesi GPIO 4 ile tanımlanıp begin() ile başlatılmış', re: /DHT\s+\w+\s*\(\s*(?:DHTPIN|4)\s*,\s*DHT22\s*\)[\s\S]*\.begin\s*\(\s*\)/ },
        { label: 'readTemperature() ile sıcaklık okunmuş', re: /\.readTemperature\s*\(\s*\)/ },
        { label: 'readHumidity() ile nem okunmuş', re: /\.readHumidity\s*\(\s*\)/ },
        { label: 'Ölçülen sensör verileri Serial.println() ile yazdırılmış', re: /Serial\.println\s*\(/ }
      ]
    },

    // =========================================================================
    // ARDUINO / ESP32 (CIRCUIT LAB 4.3) GÖREVLERİ — İLERİ (3)
    // =========================================================================
    {
      id: 'board-v45-i1',
      lang: 'board',
      level: 'İleri',
      mode: 'smart',
      simulatorOnly: true,
      circuitExp: 'LCD 16×2 ekran',
      topic: 'I²C Protokolü ve 16×2 Karakter LCD',
      title: 'I²C LCD 16×2 Canlı Sayaç Ekranı',
      desc: 'Circuit Lab "LCD 16×2 ekran" devresinde 0x27 I²C adresli 16×2 LCD ekranı başlat (lcd.init() ve lcd.backlight()). Üst satırda (0, 0) başlık metni, alt satırda (0, 1) her saniye bir artan sayaç değerini göster.',
      inputSpec: 'ESP32 · LCD 16×2 I²C (0x27) · SDA: GPIO 21 · SCL: GPIO 22',
      expectedOutput: '1. satır: "LittleCode", 2. satır: 0, 1, 2... şeklinde her saniye artan sayaç',
      criteria: 'LiquidCrystal_I2C(0x27, 16, 2) tanımı (25p) · init() + backlight() (25p) · setCursor(0,0)/(0,1) konumlandırma (25p) · print() + sayaç artışı (25p)',
      starter: '#include <LiquidCrystal_I2C.h>\n// 0x27 adresli 16x2 LCD nesnesini oluştur\nint sayac = 0;\n\nvoid setup() {\n  Serial.begin(115200);\n  // LCD ekranı başlat ve arka ışığı aç\n}\n\nvoid loop() {\n  // İki satıra metin ve sayaç yaz, sayacı artır\n  delay(1000);\n}\n',
      solution: '#include <LiquidCrystal_I2C.h>\nLiquidCrystal_I2C lcd(0x27, 16, 2);\nint sayac = 0;\n\nvoid setup() {\n  lcd.init();\n  lcd.backlight();\n  Serial.begin(115200);\n}\n\nvoid loop() {\n  lcd.clear();\n  lcd.setCursor(0, 0);\n  lcd.print("LittleCode");\n  lcd.setCursor(0, 1);\n  lcd.print(sayac);\n  Serial.println(sayac);\n  sayac++;\n  delay(1000);\n}\n',
      hints: [
        'LiquidCrystal_I2C lcd(0x27, 16, 2); nesnesini tanımla; setup() içinde lcd.init(); ve lcd.backlight(); çağır.',
        'Her döngüde lcd.clear(); ardından lcd.setCursor(0, 0); ile üst satıra, lcd.setCursor(0, 1); ile alt satıra geç.',
        'Alt satıra lcd.print(sayac); yazıp sayac++; ile sayacı her saniye bir artır.'
      ],
      simChecks: [
        { label: 'LiquidCrystal_I2C nesnesi 0x27, 16, 2 ile tanımlanmış', re: /LiquidCrystal_I2C\s+\w+\s*\(\s*0x27\s*,\s*16\s*,\s*2\s*\)/ },
        { label: 'Ekran init() ile başlatılmış ve backlight() açılmış', re: /\.init\s*\(\s*\)[\s\S]*\.backlight\s*\(\s*\)/ },
        { label: 'Üst ve alt satır için setCursor(0, 0) ve setCursor(0, 1) kullanılmış', re: /\.setCursor\s*\(\s*0\s*,\s*0\s*\)[\s\S]*\.setCursor\s*\(\s*0\s*,\s*1\s*\)/ },
        { label: 'LCD print() ile yazdırılmış ve sayaç artırılmış', re: /\.print\s*\([\s\S]*(?:sayac\+\+|\+\+sayac|sayac\s*\+=\s*1|sayac\s*=\s*sayac\s*\+\s*1)/ }
      ]
    },
    {
      id: 'board-v45-i2',
      lang: 'board',
      level: 'İleri',
      mode: 'smart',
      simulatorOnly: true,
      circuitExp: 'Akıllı Sera Otomasyonu (Çok Bileşenli)',
      topic: 'Çok Bileşenli Otomasyon (DHT22 + OLED + Röle)',
      title: 'Akıllı Sera: Sıcaklığa Bağlı Röle ve OLED Panel',
      desc: 'Circuit Lab "Akıllı Sera Otomasyonu (Çok Bileşenli)" devresinde DHT22 (GPIO 4) sensöründen sıcaklığı oku. Sıcaklık >= 28.0°C olduğunda GPIO 16 rölesini (fan/lamba) ve GPIO 2 uyarı LED\'ini aç, aksi halde kapat; SSD1306 OLED (0x3C) ekranda sera durumunu ve sıcaklığı canlı göster.',
      inputSpec: 'ESP32 · DHT22: GPIO 4 · OLED SSD1306: I²C 0x3C · Röle: GPIO 16 · Uyarı LED: GPIO 2',
      expectedOutput: 't >= 28.0 iken Röle(16) ve LED(2) HIGH + OLED\'de "SERA: FAN ACIK" ve sıcaklık',
      criteria: 'DHT22 + OLED (0x3C) başlatma (25p) · >= 28°C eşik mantığı (25p) · Röle (16) ve LED (2) kontrolü (25p) · OLED clearDisplay/display güncellemesi (25p)',
      starter: '#include <DHT.h>\n#include <Wire.h>\n#include <Adafruit_SSD1306.h>\n\nDHT dht(4, DHT22);\nAdafruit_SSD1306 oled(128, 64, &Wire, -1);\n\nvoid setup() {\n  Serial.begin(115200);\n  // DHT, Wire, OLED (0x3C) ve GPIO 16 / GPIO 2 çıkışlarını başlat\n}\n\nvoid loop() {\n  // Sıcaklığı oku, >= 28.0 ise röle ve LED\'i aç, OLED\'i güncelle\n  delay(800);\n}\n',
      solution: '#include <DHT.h>\n#include <Wire.h>\n#include <Adafruit_SSD1306.h>\n\nDHT dht(4, DHT22);\nAdafruit_SSD1306 oled(128, 64, &Wire, -1);\n\nvoid setup() {\n  Serial.begin(115200);\n  dht.begin();\n  Wire.begin();\n  oled.begin(2, 0x3C);\n  pinMode(16, OUTPUT);\n  pinMode(2, OUTPUT);\n}\n\nvoid loop() {\n  float t = dht.readTemperature();\n  bool sicak = t >= 28.0;\n  digitalWrite(16, sicak);\n  digitalWrite(2, sicak);\n  oled.clearDisplay();\n  oled.setCursor(0, 0);\n  oled.println(sicak ? "SERA: FAN ACIK" : "SERA: NORMAL");\n  oled.setCursor(0, 8);\n  oled.println(t);\n  oled.display();\n  Serial.println(t);\n  delay(800);\n}\n',
      hints: [
        'setup() içinde önce sensör, I²C hattı ve OLED ekranı başlat; ardından röle (GPIO 16) ile uyarı LED’i (GPIO 2) için pin yönlerini ayarla.',
        'loop() içinde readTemperature() ile sıcaklığı oku, >= 28.0 koşuluna göre GPIO 16 ve 2 çıkışlarını sürüp OLED’i clearDisplay()/display() ile yenile.',
        'dht.begin(); Wire.begin(); oled.begin(2, 0x3C); pinMode(16, OUTPUT); pinMode(2, OUTPUT); — loop içinde digitalWrite(16, t >= 28.0); ve OLED güncellemesi.'
      ],
      simChecks: [
        { label: 'DHT22 ve 0x3C adresli OLED ekran başlatılmış', re: /\.begin\s*\(\s*\)[\s\S]*\.begin\s*\([^)]*0x3C/ },
        { label: 'Röle pini (16) OUTPUT yapılmış ve 28°C sıcaklık eşiği kontrol edilmiş', re: /pinMode\s*\(\s*16\s*,\s*OUTPUT\s*\)[\s\S]*readTemperature\s*\(\s*\)[\s\S]*(?:>=|>)\s*28/ },
        { label: 'Röle (16) ve uyarı LED (2) digitalWrite ile sürülmüş', re: /digitalWrite\s*\(\s*16\s*,[\s\S]*digitalWrite\s*\(\s*2\s*,/ },
        { label: 'OLED ekran clearDisplay() ve display() ile yenilenmiş', re: /\.clearDisplay\s*\(\s*\)[\s\S]*\.display\s*\(\s*\)/ }
      ]
    },
    {
      id: 'board-v45-i3',
      lang: 'board',
      level: 'İleri',
      mode: 'smart',
      simulatorOnly: true,
      circuitExp: 'Sanal MQTT telemetri',
      topic: 'ESP32 Wi-Fi ve MQTT IoT Telemetrisi',
      title: 'Sanal Broker Üzerinden Işık Telemetrisi (MQTT)',
      desc: 'Circuit Lab "Sanal MQTT telemetri" devresinde ESP32 ile "CircuitLab-Lab" ağına WiFi.begin() ile bağlan, PubSubClient kullanarak "lab-broker" (port 1883) sunucusuna bağlan ve GPIO 34\'teki LDR ışık sensörü değerini "sinif/isik" konusuna mqtt.publish() ile yayınlayıp mqtt.loop() çalıştır.',
      inputSpec: 'ESP32 · LDR Sensörü AO: GPIO 34 · Sanal Wi-Fi + MQTT Broker (lab-broker:1883)',
      expectedOutput: 'Her 500 ms\'de "sinif/isik" konusuna GPIO 34 analog ölçümünün yayınlanması',
      criteria: 'WiFi.begin() bağlantısı (25p) · setServer(..., 1883) + connect() (25p) · analogRead(34) + mqtt.publish() (30p) · mqtt.loop() çağrısı (20p)',
      starter: '#include <WiFi.h>\n#include <PubSubClient.h>\n\nWiFiClient net;\nPubSubClient mqtt(net);\n\nvoid setup() {\n  Serial.begin(115200);\n  // Wi-Fi ağına bağlan, MQTT sunucusunu (1883) ayarla ve broker bağlantısı kur\n}\n\nvoid loop() {\n  // GPIO 34 ışık değerini "sinif/isik" konusuna yayınla ve MQTT istemci döngüsünü çalıştır\n  delay(500);\n}\n',
      solution: '#include <WiFi.h>\n#include <PubSubClient.h>\n\nWiFiClient net;\nPubSubClient mqtt(net);\n\nvoid setup() {\n  Serial.begin(115200);\n  WiFi.begin("CircuitLab-Lab", "");\n  mqtt.setServer("lab-broker", 1883);\n  mqtt.connect("esp32");\n}\n\nvoid loop() {\n  mqtt.publish("sinif/isik", String(analogRead(34)));\n  mqtt.loop();\n  delay(500);\n}\n',
      hints: [
        'setup() içinde WiFi.begin("CircuitLab-Lab", ""); ile sanal ağa bağlan.',
        'Broker ayarı için mqtt.setServer("lab-broker", 1883); ve mqtt.connect("esp32"); çağır.',
        'loop() içinde mqtt.publish("sinif/isik", String(analogRead(34))); ve mqtt.loop(); satırlarını ekle.'
      ],
      simChecks: [
        { label: 'WiFi.begin() ile kablosuz ağ bağlantısı başlatılmış', re: /WiFi\.begin\s*\(/ },
        { label: 'MQTT broker sunucusu (1883) tanımlanmış ve connect() çağrılmış', re: /\.setServer\s*\([^)]*1883\s*\)[\s\S]*\.connect\s*\(/ },
        { label: 'GPIO 34 sensör ölçümü mqtt.publish() ile yayınlanmış', re: /(?:\.publish\s*\(\s*"[^"]+"\s*,[\s\S]*analogRead\s*\(\s*(?:LDR|34|\w+)\s*\)|analogRead\s*\(\s*(?:LDR|34|\w+)\s*\)[\s\S]*\.publish\s*\()/ },
        { label: 'mqtt.loop() ile MQTT istemci döngüsü canlı tutulmuş', re: /\.loop\s*\(\s*\)/ }
      ]
    }
  ];

  window.LC_TASKS_V45 = (window.LC_TASKS_V45 || []).concat(PACK);
})();
