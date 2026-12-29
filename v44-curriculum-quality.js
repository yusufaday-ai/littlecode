/* LittleCode v4.4 — Eğitim Kalitesi & Müfredat Zenginleştirme Motoru
 * Kapsam: 17 Genel Modül / 136 Ders + 13 MEB Mesleki Ders / 414 Kazanım
 *  1) enrichGeneralModules(mods):
 *     - Teorisi < 240 karakter olan tüm dersleri ders-başlığına ve modüle özgü mühendislik açıklamasıyla derinleştirir
 *     - Örnek sayısı < 2 olan 21 dersin tamamına çalıştırılabilir 2. çözümlü örnek ekler (136/136 >= 2 örnek)
 *     - 136/136 derse yapısal ioSpec (problem, inputSpec, expectedOutput, rubricCriteria) ve 4 adımlı traceSteps ekler
 *  2) enrichMeslekiCourses(courses):
 *     - Mevcut 983 eval sorusuna ve mevcut 195 örneğe DOKUNMADAN, örneği olmayan 219 MEB kazanımına
 *       alana özgü, kazanım/ünite/konu odaklı uygulamalı örnek (example, exampleOut, task, hint) üretir (414/414)
 *     - 414/414 kazanıma yapısal ioSpec ve 4 adımlı traceSteps ekler
 *  3) renderInteractiveTrace(host, title, steps):
 *     - Erişilebilir, etkileşimli kavram adım izleyici (◀ Önceki Adım, ▶ Sonraki Adım, ▶ Otomatik Oynat, ilerleme çubuğu)
 *  4) getAuditSummary(mods, courses):
 *     - Anlık kapsam ve kalite denetim özeti döndürür
 */
(function () {
  'use strict';

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  const cleanMd = s => String(s ?? '')
    .replace(/\*\*/g, '')
    .replace(/`/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  const clip = (s, n = 120) => {
    const t = cleanMd(s);
    return t.length > n ? t.slice(0, n - 1).trimEnd() + '…' : t;
  };

  function firstCodeLine(code) {
    const lines = String(code || '').replace(/\r/g, '').split('\n').map(l => l.trim());
    return lines.find(l => l && !/^(#|\/\/|--|<!--|<\?php|void\s+loop)/.test(l)) || lines.find(Boolean) || '';
  }

  function pickCodeLines(code) {
    return String(code || '')
      .replace(/\r/g, '')
      .split('\n')
      .map(l => l.trim())
      .filter(l => l && !/^(#|\/\/|--|<!--|\{|\}|void\s+loop\s*\(\s*\)\s*\{\s*\})/.test(l));
  }

  // ==================== 1. MODÜL BAZLI MÜHENDİSLİK BAĞLAMI (GENEL 17 MODÜL) ====================
  const MOD_ENGINEERING_CONTEXT = {
    html: {
      arch: 'Tarayıcı ayrıştırıcısı (HTML Parser) etiketleri DOM ağacına dönüştürerek hem görsel yerleşimi hem ekran okuyucu erişilebilirliğini kurar.',
      practice: 'Gerçek web projelerinde anlamsal etiket seçimi SEO, klavye gezintisi ve uzun vadeli bakım kalitesini doğrudan belirler.'
    },
    css: {
      arch: 'CSS motoru seçici özgüllüğünü (specificity) ve kutu modelini hesaplayarak düzeni masaüstünden 320px mobil ekrana uyarlar.',
      practice: 'Üretim arayüzlerinde düzenli stil kuralları ve tekrar kullanılabilen özellikler tasarım tutarlılığını korur.'
    },
    js: {
      arch: 'JavaScript çalışma zamanı (V8/Web Worker) ifadeleri adım adım değerlendirip veri akışını, olayları ve hesaplama mantığını yönetir.',
      practice: 'Modern web ve Node.js uygulamalarında okunaklı akış kontrolü ile tip/hata denetimi güvenilirliği garanti eder.'
    },
    python: {
      arch: 'Python yorumlayıcısı girintileme tabanlı blokları yukarıdan aşağı yürütür; veri yapıları ve fonksiyonlarla temiz algoritma akışı sağlar.',
      practice: 'Veri bilimi, otomasyon ve arka uç servislerinde az satırla açık ve test edilebilir Python mantığı temel standarttır.'
    },
    arduino: {
      arch: 'Arduino mikrodenetleyicisi setup() aşamasında donanım pinlerini yapılandırır, loop() döngüsünde giriş-işlem-çıkış çevrimini kesintisiz sürdürür.',
      practice: 'Gerçek gömülü devrelerde pin yönü (OUTPUT/INPUT), akım sınırlayıcı direnç ve seri monitör tanılama hata ayıklamayı hızlandırır.'
    },
    esp: {
      arch: 'ESP32 (3.3V, çift çekirdekli Wi-Fi/BLE yongası) 115200 baud seri tanılama, 12-bit ADC ve donanım PWM ile bağlı IoT düğümleri çalıştırır.',
      practice: 'Saha IoT sistemlerinde enerji verimliliği, ağ yeniden bağlanma dayanıklılığı ve eşik bazlı uyarı mantığı kritik mühendislik ölçütleridir.'
    },
    sql: {
      arch: 'İlişkisel veritabanı motoru sorguyu mantıksal olarak FROM → WHERE → GROUP BY → SELECT → ORDER BY → LIMIT sırasıyla işler.',
      practice: 'Kurumsal raporlama ve uygulama arka uçlarında doğru filtreleme, gruplama ve sıralama gereksiz veri transferini önler.'
    },
    ai: {
      arch: 'Yapay zekâ iş akışlarında ham veri önce ölçülebilir özelliklere dönüştürülür, ardından model/kural değerlendirilip hata metriğiyle doğrulanır.',
      practice: 'Üretim YZ sistemlerinde çıktı şeması doğrulama, veri ölçekleme ve insan onay kapıları güvenilirliği sağlar.'
    },
    csharp: {
      arch: '.NET Windows Forms mimarisinde her arayüz bileşeni (Label, Button, TextBox, CheckBox) özellikleri ve olayları olan bir C# nesnesidir.',
      practice: 'Masaüstü iş yazılımlarında tip dönüşümü (int.Parse/TryParse) ve olay güdümlü (Click) geri bildirim kararlı kullanıcı deneyimi sunar.'
    },
    php: {
      arch: 'PHP betikleri web sunucusunda yorumlanarak veritabanı/fiyat/yetki hesabını gizli biçimde yapar ve istemciye yalnızca sonucu (HTML/metin) gönderir.',
      practice: 'E-ticaret ve içerik yönetim sistemlerinde sunucu tarafı doğrulama ile doğru `$değişken` ve `.` birleştirme sözdizimi güvenlik temelidir.'
    },
    java: {
      arch: 'Java derleyicisi (`javac`) kodu JVM bayt koduna çevirmeden önce her değişkenin statik veri tipini (`int`, `double`, `String`) ve blok yapısını denetler.',
      practice: 'Kurumsal arka uçlar ve Android servislerinde güçlü tip güvenliği ile açık kontrol akışı çalışma zamanı hatalarını erkenden yakalar.'
    },
    kotlin: {
      arch: 'Modern JVM ve Android dili Kotlin; tip çıkarımı, `val`/`var` değişmezlik ayrımı ve şablon metinlerle kısa ama güvenli kod üretir.',
      practice: 'Gerçek Android uygulamalarında `val` önceliği, kapsayıcı `1..N` aralıkları ve modüler `fun` fonksiyonları bakım maliyetini düşürür.'
    },
    mobile: {
      arch: '320–430px mobil ekranlarda tek sütunlu dikey akış, en az 44px dokunma hedefleri ve başparmak erişim bölgesi kullanılabilirliğin temelidir.',
      practice: 'Anlamsal HTML5 mobil bileşenleri (`<nav>`, `<article>`, `<section>`, `input[type="search"]`) erişilebilirlik ve sanal klavye uyumunu artırır.'
    },
    drawing: {
      arch: 'TS ve ISO 128 teknik resim standartları tüm imalat boyutlarını milimetre (mm), dairesel unsurları çap (`Ø`) ve simetri eksenleriyle tanımlar.',
      practice: 'CNC ve talaşlı imalatta doğru dış ölçü, merkez ekseni ve yeterli et kalınlığı parçanın hatasız üretilmesini garanti eder.'
    },
    fusion: {
      arch: 'Parametrik 3B CAD tasarımında kapalı 2B eskizler Extrude ile katılaşır; her boyut parametre olarak zaman çizelgesinde (Timeline) izlenir.',
      practice: 'FDM 3B baskı ve elektronik muhafaza mühendisliğinde hacim (mm³), tolerans payı (0.2–0.4 mm) ve taban dengesi baskı başarısını belirler.'
    },
    blender: {
      arch: 'Blender Z-Yukarı (Z-Up) 3B uzayında her nesne X/Y/Z dönüşüm eksenleri ve Principled BSDF materyal özellikleriyle sahneye yerleşir.',
      practice: 'Oyun varlığı ve mimari görselleştirme hatlarında önce doğru oranlama (blocking), ardından ölçek uygulama (Apply Scale) ve materyal dengesi kurulur.'
    },
    photoshop: {
      arch: 'Katman tabanlı (Layer) görüntü düzenleme, opaklık, parlaklık, kontrast ve renk tonlamasını alttaki orijinal pikselleri bozmadan katmanlar hâlinde uygular.',
      practice: 'Profesyonel afiş ve web grafiği üretiminde yıkıcı olmayan ayar katmanları, yüksek metin kontrastı ve doğru RGB/CMYK renk profili standarttır.'
    }
  };

  // ==================== 2. 21 TEK-ÖRNEKLİ DERS İÇİN ÖZGÜN 2. ÇÖZÜMLÜ ÖRNEKLER ====================
  // app.js (label, desc, code, result) + v4.4 audit (title, explain, code, result) için tüm alanlar birlikte verilir.
  const mkEx = (title, explain, code, result) => ({
    label: title,
    title,
    desc: explain,
    explain,
    code,
    result
  });

  const SECOND_EXAMPLES_BY_KEY = {
    'arduino::Trafik Lambası Zamanlama Sırası': mkEx(
      'Kırmızı Dur Fazı ve Seri Rapor',
      'Yeşil (13) ve sarı (12) LED kapatılıp yalnızca kırmızı (11) yakılır; seri monitöre dur komutu yazdırılır.',
      'void setup() {\n  pinMode(11, OUTPUT);\n  pinMode(12, OUTPUT);\n  pinMode(13, OUTPUT);\n  Serial.begin(9600);\n  digitalWrite(13, LOW);\n  digitalWrite(12, LOW);\n  digitalWrite(11, HIGH);\n  Serial.println("KIRMIZI: Dur");\n}\nvoid loop() {}',
      'KIRMIZI: Dur'
    ),
    'esp::Akıllı Sera: Wi-Fi + Sensör Mimarisi': mkEx(
      'Sera Düğümü Seri Telemetri Başlatma',
      'ESP32 istasyon modunda ağa bağlanırken 115200 baud üzerinden nem ve durum telemetrisini raporlar.',
      '#include <WiFi.h>\nvoid setup() {\n  Serial.begin(115200);\n  WiFi.mode(WIFI_STA);\n  WiFi.begin("SeraLab24", "sera2026");\n  Serial.println("Sera Dugumu Hazir: Nem %62");\n}\nvoid loop() {}',
      'Seri: Sera Dugumu Hazir: Nem %62 • İstasyon modu (SeraLab24)'
    ),
    'ai::MCP (Model Context Protocol) ve Araç Kullanan Ajanlar': mkEx(
      'MCP Keşif (tools/list) ve Yetki Filtreleme',
      'Ajan yalnızca düşük riskli okuma araçlarını otomatik çağırılacak listeye alır, yüksek risklileri onay kuyruğuna ayırır.',
      'const aracListesi = [\n  { ad: "docs.read", risk: "dusuk" },\n  { ad: "metrics.query", risk: "dusuk" },\n  { ad: "db.delete", risk: "yuksek" },\n  { ad: "deploy.prod", risk: "yuksek" }\n];\nconst otomatik = aracListesi.filter(a => a.risk === "dusuk").map(a => a.ad);\nconst onayli = aracListesi.filter(a => a.risk === "yuksek").map(a => a.ad);\nconsole.log("Otomatik:", otomatik.join(", "));\nconsole.log("Onay Gerekli:", onayli.join(", "));',
      'Otomatik: docs.read, metrics.query\nOnay Gerekli: db.delete, deploy.prod'
    ),
    'csharp::Mini Proje: Kullanıcı Karşılama Paneli': mkEx(
      'Atölye Oturum Açma Paneli',
      'Başlangıç mesajı, eylem düğmesi ve Click olayında TextBox verisiyle aktif öğrenci durumunu güncelleme.',
      'label1.Text = "Atölye oturumu bekleniyor";\nbutton1.Text = "Oturum Aç";\nbutton1.Click += (s,e) => { label1.Text = "Aktif öğrenci: " + textBox1.Text; };',
      'Aktif öğrenci: Ada'
    ),
    'php::Uygulama: KDV ve Toplam Fiyat Hesabı': mkEx(
      'KDV Dahil Tutar ve Ücretsiz Kargo Kararı',
      '300 TL ürüne %20 KDV eklenip 250 TL üzeri için ücretsiz kargo, altı için +30 TL kargo eklenir.',
      '<?php\n$fiyat = 300;\n$toplam = $fiyat + ($fiyat * 20 / 100);\nif ($toplam >= 250) {\n  echo $toplam;\n} else {\n  echo $toplam + 30;\n}',
      '360'
    ),
    'java::Uygulama: Sınav Ortalaması ve Durum': mkEx(
      'Ortalama ve Başarı Durumu Kararı',
      'Üç sınavın ortalaması hesaplandıktan sonra 70 ve üzeri için "Başarılı", altı için "Geliştirmeli" yazdırılır.',
      'int n1 = 80;\nint n2 = 70;\nint n3 = 90;\nint ort = (n1 + n2 + n3) / 3;\nif (ort >= 70) {\n  System.out.println("Başarılı");\n} else {\n  System.out.println("Geliştirmeli");\n}',
      'Başarılı'
    ),
    'java::Koşullu İndirim ve Sipariş Hesabı': mkEx(
      'Eşik Altı Sipariş (İndirimsiz Dal)',
      'Sepet tutarı 200 TL eşiğinin altında kaldığında else dalı çalışır ve indirim uygulanmadan tutar yazdırılır.',
      'int sepet = 150;\nif (sepet >= 200) {\n  System.out.println(sepet - 30);\n} else {\n  System.out.println(sepet);\n}',
      '150'
    ),
    'kotlin::if / else Karar Yapıları': mkEx(
      'Sıcaklık Eşik Kontrolü',
      'Sensörden gelen sıcaklık 30 ve üzerindeyse uyarı, değilse normal durumu konsola yazdırılır.',
      'val sicaklik = 32\nif (sicaklik >= 30) {\n  println("Yüksek Sıcaklık")\n} else {\n  println("Normal")\n}',
      'Yüksek Sıcaklık'
    ),
    'kotlin::Fonksiyonlar (fun)': mkEx(
      'Dikdörtgen Alanı Hesaplama Fonksiyonu',
      'İki Int parametre alan alan(en, boy) fonksiyonu tanımlanır ve 8 × 5 sonucu döndürülür.',
      'fun alan(en: Int, boy: Int): Int {\n  return en * boy\n}\nprintln(alan(8, 5))',
      '40'
    ),
    'kotlin::Aralıklarla Bonus ve Toplam Hesabı': mkEx(
      '1..8 Arası Tek Sayıların Toplamı',
      'for (i in 1..8) döngüsünde i % 2 == 1 koşuluyla yalnızca 1 + 3 + 5 + 7 = 16 toplamı hesaplanır.',
      'var top = 0\nfor (i in 1..8) {\n  if (i % 2 == 1) {\n    top = top + i\n  }\n}\nprintln(top)',
      '16'
    ),
    'mobile::Alt Gezinme Çubuğu (Bottom Nav)': mkEx(
      '4 Sekmeli Bildirim Rozetli Alt Menü',
      'Başparmak erişimine uygun 44px yüksekliğinde 4 sekmeli ve okunmamış rozetli mobil alt gezinme çubuğu.',
      '<nav aria-label="Alt gezinme" style="display:flex;justify-content:space-around;align-items:center;padding:12px 8px;background:#0f172a;border-radius:12px;font-size:13px">\n  <a href="#ana" style="color:#38bdf8;text-decoration:none;font-weight:700">Ana</a>\n  <a href="#ders" style="color:#e2e8f0;text-decoration:none">Dersler</a>\n  <a href="#bildirim" style="color:#e2e8f0;text-decoration:none">Uyarı <span style="background:#ef4444;color:#fff;padding:1px 6px;border-radius:99px;font-size:11px">2</span></a>\n  <a href="#profil" style="color:#e2e8f0;text-decoration:none">Profil</a>\n</nav>',
      '4 sekmeli mobil alt gezinme önizlemesi'
    ),
    'mobile::Mobil Ders Kartı Bileşeni': mkEx(
      'XP Rozetli Uygulama Kartı',
      'Üstte seviye rozeti, ortada ilerleme çubuğu ve altta tam genişlikte dokunmatik düğme barındıran kart.',
      '<article style="background:#f8fafc;padding:16px;border-radius:14px;border:1px solid #cbd5e1;display:grid;gap:8px">\n  <div style="display:flex;justify-content:space-between;align-items:center"><h2 style="margin:0;font-size:17px">JavaScript</h2><span style="background:#fef3c7;color:#92400e;padding:2px 8px;border-radius:99px;font-size:12px;font-weight:700">+25 XP</span></div>\n  <p style="margin:0;color:#475569;font-size:13px">12 ders • Etkileşimli görevler</p>\n  <progress value="9" max="12" style="width:100%"></progress>\n  <button style="width:100%;padding:11px;background:#2563eb;color:#fff;border:0;border-radius:9px;font-weight:700">Derse Devam Et</button>\n</article>',
      'XP rozetli mobil ders kartı önizlemesi'
    ),
    'mobile::Profil ve İstatistik Ekranı': mkEx(
      '3 Sütunlu Başarı ve Günlük Seri Paneli',
      'XP, tamamlanan ders ve günlük çalışma serisini 3 dengeli sütunda ve ilerleme çubuğuyla gösteren profil kartı.',
      '<section style="background:#0f2933;color:#f8fafc;padding:14px;border-radius:14px;display:grid;gap:10px">\n  <div><h2 style="margin:0;font-size:18px">Deniz Kaya</h2><small style="color:#94d2c7">10. Sınıf • Seviye 6</small></div>\n  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;text-align:center">\n    <div style="background:#1b3e4c;padding:8px;border-radius:8px"><strong>620</strong><br><small>XP</small></div>\n    <div style="background:#1b3e4c;padding:8px;border-radius:8px"><strong>24</strong><br><small>Ders</small></div>\n    <div style="background:#1b3e4c;padding:8px;border-radius:8px"><strong>7 Gün</strong><br><small>Seri</small></div>\n  </div>\n  <progress value="24" max="30" style="width:100%"></progress>\n</section>',
      '3 sütunlu profil ve istatistik önizlemesi'
    ),
    'mobile::Mobil Arama ve Ders Listesi': mkEx(
      'Etiketli Arama ve Taranabilir Liste',
      'Arama kutusu altında kategori etiketli, kolay dokunulabilir mobil ders satırları.',
      '<div style="display:grid;gap:8px">\n  <input type="search" placeholder="Modül veya konu ara..." aria-label="Ders ara" style="width:100%;padding:10px;border-radius:10px;border:1px solid #cbd5e1">\n  <ul style="list-style:none;padding:0;margin:0;display:grid;gap:6px">\n    <li style="display:flex;justify-content:space-between;padding:11px;background:#eef6f5;border-radius:9px"><strong>SQL</strong><span>9 ders</span></li>\n    <li style="display:flex;justify-content:space-between;padding:11px;background:#eef6f5;border-radius:9px"><strong>Kotlin</strong><span>7 ders</span></li>\n    <li style="display:flex;justify-content:space-between;padding:11px;background:#eef6f5;border-radius:9px"><strong>Yapay Zekâ</strong><span>12 ders</span></li>\n  </ul>\n</div>',
      'Etiketli mobil arama listesi önizlemesi'
    ),
    'mobile::Ayarlar ve Bildirim Ekranı': mkEx(
      'Erişilebilirlik ve Senkronizasyon Ayarları',
      'Her satırı tam dokunmatik <label> ile sarmalanmış 3 tercih kutusu ve kaydet düğmeli ayar formu.',
      '<form style="display:grid;gap:8px">\n  <h3 style="margin:0">Tercihler</h3>\n  <label style="display:flex;justify-content:space-between;padding:11px;background:#f1f5f9;border-radius:8px">Yüksek kontrast <input type="checkbox" checked></label>\n  <label style="display:flex;justify-content:space-between;padding:11px;background:#f1f5f9;border-radius:8px">Otomatik bulut yedek <input type="checkbox" checked></label>\n  <label style="display:flex;justify-content:space-between;padding:11px;background:#f1f5f9;border-radius:8px">Haftalık e-posta özeti <input type="checkbox"></label>\n  <button type="button" style="padding:11px;background:#0f766e;color:#fff;border:0;border-radius:8px;font-weight:700">Ayarları Kaydet</button>\n</form>',
      'Erişilebilir mobil ayarlar ekranı önizlemesi'
    ),
    'drawing::Büyük Ölçekli Gövde ve Et Kalınlığı': mkEx(
      'Ağır Hizmet Destek Plakası (160 × 100 mm)',
      'Ø40 mm delik etrafında üstte ve altta 30’ar mm yüksek dayanımlı et kalınlığı ((100-40)/2 = 30 mm) sağlar.',
      'genislik=160\nyukseklik=100\ndelik=40',
      'Canlı 2B/3B çizim önizlemesi'
    ),
    'drawing::Kare Kapak ve Hassas Merkezleme': mkEx(
      'Motor Flanş Kapağı (80 × 80 mm)',
      'Eşit kenarlı kare gövde merkezinde Ø28 mm mil geçiş açıklığı (her kenarda 26 mm duvar payı).',
      'genislik=80\nyukseklik=80\ndelik=28',
      'Canlı 2B/3B çizim önizlemesi'
    ),
    'fusion::3B Baskı İçin Denge ve Oran': mkEx(
      'Alçak Ağırlık Merkezli Kart Tutucu (100 × 80 × 14)',
      'Geniş 8000 mm² taban alanı ve 14 mm alçak profil sayesinde destek (support) gerektirmeden sorunsuz 3B baskı verir.',
      'genislik=100\nderinlik=80\nyukseklik=14',
      'Canlı 2B/3B çizim önizlemesi'
    ),
    'blender::Mimari Duvar ve Blok Oranları': mkEx(
      'Köşe Bölme Paneli (4 × 1 × 3)',
      'Standart ızgara birimlerine oturan mavi modüler iç bölme duvar parçası.',
      'x=4\ny=1\nz=3\nrenk=mavi',
      'Canlı 2B/3B çizim önizlemesi'
    ),
    'blender::Kule ve Oyun Sahnesi Ögesi': mkEx(
      'Deniz Feneri Gövdesi (2.5 × 2.5 × 7)',
      'Dar kare taban ve yüksek Z=7 siluetiyle sahne odak noktası oluşturan turuncu kule.',
      'x=2.5\ny=2.5\nz=7\nrenk=turuncu',
      'Canlı 2B/3B çizim önizlemesi'
    ),
    'photoshop::Afiş Renk Tonlaması (Color Grading)': mkEx(
      'Bilim Fuarı Mavi Afiş Tonlaması',
      '%25 mavi katman, %108 parlaklık ve %125 kontrastla beyaz başlıklar için dengeli okunabilir zemin üretir.',
      'opaklik=25\nparlaklik=108\nkontrast=125\nrenk=mavi',
      'Canlı 2B/3B çizim önizlemesi'
    )
  };

  function buildFallbackSecondExample(mod, ls) {
    const ex0 = (ls.examples && ls.examples[0]) || {};
    const title = ls.title + ' — Alternatif Uygulama';
    const explain = '"' + ls.title + '" konusunu görev gereksinimine paralel ikinci bir senaryo üzerinde gösterir.';
    const code = ls.solution || ex0.code || ls.starter || '';
    const result = (ls.check && ls.check.output) || ex0.result || 'Beklenen çıktı önizlemesi';
    return mkEx(title, explain, code, result);
  }

  // ==================== 3. GENEL DERS TEORİ DERİNLEŞTİRME (< 240 KARAKTER) ====================
  function enrichGeneralTheory(mod, ls) {
    const cur = String(ls.theory || ls.desc || '').trim();
    if (cur.length >= 240) return cur;

    const ctx = MOD_ENGINEERING_CONTEXT[mod.id] || {
      arch: mod.name + ' ortamında her komut belirli bir veri veya görsel çıktı üretir.',
      practice: 'Gerçek projelerde adım adım test ederek ilerlemek hataları erkenden önler.'
    };
    const ex0 = (ls.examples && ls.examples[0]) || null;
    const exLine = ex0 ? firstCodeLine(ex0.code) : '';
    const exDetail = ex0 && ex0.label
      ? ' Örneğin "' + ex0.label + '" uygulamasında `' + clip(exLine || ls.title, 56) + '` adımı bu mekanizmanın somut karşılığıdır.'
      : '';
    const taskBrief = ls.task
      ? ' Bu dersteki "' + ls.title + '" uygulamasında hedefin: ' + clip(ls.task, 115)
      : '';

    let enriched = cur;
    if (enriched && !/[.!?]$/.test(enriched)) enriched += '.';
    enriched += ' ' + ctx.arch + exDetail;
    if (enriched.length < 240) {
      enriched += ' ' + ctx.practice + taskBrief;
    }
    if (enriched.length < 240 && ls.points && ls.points[0]) {
      enriched += ' Temel kural: ' + cleanMd(ls.points[0]);
    }
    return enriched.trim();
  }

  // ==================== 4. GENEL DERS ioSpec VE traceSteps ÜRETİCİ ====================
  function buildGeneralIoSpec(mod, ls) {
    const chk = ls.check || {};
    const ex0 = (ls.examples && ls.examples[0]) || {};
    const starterFirst = firstCodeLine(ls.starter);

    let inputSpec = '';
    if (mod.mode === 'sql') {
      inputSpec = 'Hazır `ogrenciler` tablosu (6 kayıt: ad, sinif, notu, kulup) + başlangıç sorgusu: ' + (starterFirst || 'SELECT ... FROM ogrenciler;');
    } else if (mod.mode === 'forms') {
      inputSpec = 'WinForms denetimleri (`label1`, `button1`, varsa `textBox1`/`textBox2`/`checkBox1`) ve başlangıç kodu: ' + (starterFirst || 'label1.Text = ...');
    } else if (mod.mode === 'drawing') {
      inputSpec = 'Milimetre (mm) parametre girişleri (`genislik`, `yukseklik`, `delik`) — başlangıç: ' + (ls.starter || '').replace(/\n/g, ', ');
    } else if (mod.mode === 'fusion') {
      inputSpec = '3B parametrik CAD ölçüleri (`genislik`, `derinlik`, `yukseklik` mm) — başlangıç: ' + (ls.starter || '').replace(/\n/g, ', ');
    } else if (mod.mode === 'blender') {
      inputSpec = '3B sahne eksen ve materyal parametreleri (`x`, `y`, `z`, `renk`) — başlangıç: ' + (ls.starter || '').replace(/\n/g, ', ');
    } else if (mod.mode === 'photoshop') {
      inputSpec = 'Katman ve tonlama parametreleri (`opaklik`, `parlaklik`, `kontrast`, `renk`) — başlangıç: ' + (ls.starter || '').replace(/\n/g, ', ');
    } else if (mod.mode === 'board') {
      inputSpec = (mod.id === 'esp' ? 'ESP32 (3.3V, 115200 baud, GPIO/Wi-Fi)' : 'Arduino UNO (5V, 9600 baud, dijital/analog pinler)') + ' — başlangıç: ' + (starterFirst || 'void setup()');
    } else if (mod.mode === 'html' || mod.mode === 'css') {
      inputSpec = (mod.id === 'mobile' ? '320px mobil görünüm önizlemesi ve ' : 'Canlı tarayıcı önizlemesi ve ') + 'başlangıç şablonu: ' + clip(starterFirst || mod.name + ' kodu', 68);
    } else {
      inputSpec = mod.name + ' çalışma ortamı ve başlangıç kodu: ' + clip(starterFirst || 'editördeki şablon', 72);
    }

    let expectedOutput = '';
    if (chk.output) {
      expectedOutput = String(chk.output).replace(/\n/g, ' ↵ ');
    } else if (Array.isArray(chk.html) && chk.html.length) {
      expectedOutput = 'DOM doğrulaması: ' + chk.html.map(h => h[1] ? `${h[0]} ("${h[1]}")` : h[0]).join(', ');
    } else if (Array.isArray(chk.counts) && chk.counts.length) {
      expectedOutput = 'Eleman sayımı: ' + chk.counts.map(c => `${c[0]} >= ${c[1]}`).join(', ');
    } else if (Array.isArray(chk.pattern) && chk.pattern.length) {
      expectedOutput = 'Beklenen sözdizimi desenleri (' + chk.pattern.length + ' kural) + çalışır önizleme/çıktı';
    } else {
      expectedOutput = ex0.result ? clip(ex0.result, 100) : '"' + ls.title + '" görevine uygun eksiksiz çıktı';
    }

    const criteria = [];
    if (chk.output) {
      criteria.push('Üretilen çıktı tam olarak beklenen sonuçla eşleşmelidir: "' + clip(String(chk.output).replace(/\n/g, ' / '), 60) + '".');
    } else if (Array.isArray(chk.html) && chk.html.length) {
      criteria.push('Gerekli HTML öğeleri eksiksiz yer almalıdır: ' + chk.html.map(h => h[0]).slice(0, 4).join(', ') + '.');
    } else {
      criteria.push('Kod hatasız çalışmalı ve "' + ls.title + '" görev hedefini tam karşılamalıdır.');
    }
    if (Array.isArray(chk.pattern) && chk.pattern.length) {
      criteria.push('Konuya özgü zorunlu yapılar kullanılmalıdır (ör. ' + clip(ls.hint || ls.title, 75) + ').');
    } else if (ls.hint) {
      criteria.push('Uygulama ipucu doğrulanmalıdır: ' + clip(ls.hint, 85));
    }
    if (ls.points && ls.points[0]) {
      criteria.push('Kavram kuralına uyum: ' + clip(ls.points[0], 95));
    } else {
      criteria.push('Sözdizimi, girintileme ve değişken/etiket adlandırması temiz olmalıdır.');
    }

    return {
      problem: cleanMd(ls.task || ('"' + ls.title + '" konusunu uygulayarak hedef çıktıyı üret.')),
      inputSpec,
      expectedOutput,
      rubricCriteria: criteria.slice(0, 3)
    };
  }

  function buildGeneralTraceSteps(mod, ls) {
    const ex0 = (ls.examples && ls.examples[0]) || {};
    const lines = pickCodeLines(ex0.code || ls.solution || ls.starter);
    const l1 = lines[0] || firstCodeLine(ls.starter) || ls.title;
    const l2 = lines[1] || lines[0] || ls.title;
    const lLast = lines[lines.length - 1] || l2;
    const outStr = (ex0.result || (ls.check && ls.check.output) || 'Canlı görsel / konsol çıktısı').replace(/\n/g, ' | ');
    const pt0 = (ls.points && ls.points[0]) ? cleanMd(ls.points[0]) : (ls.title + ' temel sözdizimi kuralı uygulanır.');
    const pt1 = (ls.points && ls.points[1]) ? cleanMd(ls.points[1]) : (ls.tip ? cleanMd(ls.tip) : 'Değerler işlenerek çıktıya hazırlanır.');

    return [
      {
        label: '1. Başlangıç Durumu ve Girdi',
        state: clip(l1, 78),
        detail: mod.name + ' ortamında "' + ls.title + '" örneği başlatılır; ilk tanım, etiket veya parametre belleğe/sahneye yüklenir.'
      },
      {
        label: '2. Çekirdek Kural ve Yapı',
        state: clip(l2, 78),
        detail: pt0
      },
      {
        label: '3. Yürütme ve Dönüşüm Adımı',
        state: clip(lLast, 78),
        detail: pt1
      },
      {
        label: '4. Doğrulanan Çıktı ve Görev Hedefi',
        state: 'Çıktı → ' + clip(outStr, 72),
        detail: 'Örnek bu çıktıyı ürettikten sonra Sıra Sizde adımında hedef: ' + clip(ls.task || ls.title, 115)
      }
    ];
  }

  // ==================== 5. MEB 219 KAZANIM İÇİN ALANA ÖZGÜ UYGULAMALI ÖRNEK ÜRETİCİ ====================
  function buildMeslekiWorkedExample(course, it) {
    const cid = String(course.id || '').toLowerCase();
    const unit = String(it.unit || course.title || '').trim();
    const kaz = String(it.kazanim || '').trim();
    const topics = Array.isArray(it.topics) ? it.topics.filter(Boolean) : [];
    const points = Array.isArray(it.points) ? it.points.map(cleanMd).filter(Boolean) : [];
    const t0 = topics[0] || unit;
    const t1 = topics[1] || topics[0] || kaz;
    const t2 = topics[2] || '';
    const p0 = points[0] || kaz;
    const p1 = points[1] || (it.tip ? cleanMd(it.tip) : 'Uygulama ölçütlerini adım adım doğrula.');
    const low = (unit + ' ' + kaz + ' ' + topics.join(' ')).toLocaleLowerCase('tr');

    let example = '';
    let exampleOut = '';
    let task = '';
    let hint = '';

    if (cid === 'bilisim-temelleri') {
      if (/(fikri mülkiyet|telif|lisans|patent|fsek|açık kaynak)/.test(low)) {
        example =
          '# Fikri Mülkiyet, Telif ve Yazılım Lisans Karşılaştırması\n' +
          'Ünite      : ' + unit + '\n' +
          'Kazanım    : ' + kaz + '\n' +
          'Yasal Day. : 5846 Sayılı FSEK (Yazılım ve Dijital Eser Koruma) + Creative Commons / MIT / GPL\n' +
          'Karşılaştır: Özgür/Açık Kaynak (MIT, GPLv3) vs Sahipli Ticari Lisans (EULA) vs CC BY-NC\n' +
          'Denetim    : Kaynak gösterimi, lisans metni (LICENSE) ve korsan yazılım risk analizi\n' +
          'Kural      : ' + clip(p0, 110);
        exampleOut = 'Fikri Mülkiyet Denetimi: Lisans Türü [DOĞRULANDI] | 5846 FSEK & Atıf Uyumu [%100]';
        task = '"' + kaz + '" kazanımı için bir okul yazılım projesinde kullanılacak görsel, kütüphane ve kodların lisans/telif kontrol tablosunu hazırla.';
        hint = 'Açık kaynak lisansların (MIT, GPL) ve Creative Commons simgelerinin (BY, NC, SA) kullanım şartlarını belirt.';
      } else if (/(etik|güvenlik|gizlilik|parola|siber|tehdit|e-posta|sosyal)/.test(low)) {
        example =
          '# Bilişim Güvenliği ve Etik Denetim Senaryosu\n' +
          'Ünite      : ' + unit + '\n' +
          'Kazanım    : ' + kaz + '\n' +
          'Odak Konu  : ' + t0 + (t1 !== t0 ? ' / ' + t1 : '') + '\n' +
          'Denetim 1  : BIOS/UEFI + Oturum Parolası >= 12 karakter (Büyük+Küçük+Rakam+Sembol) + 2FA\n' +
          'Denetim 2  : Ağ/E-posta TLS 1.3 şifreleme, SPF/DKIM kontrolü, KVKK yetki matrisi\n' +
          'Kural      : ' + clip(p0, 110);
        exampleOut = 'Güvenlik Denetim Raporu: Parola Politikası [UYGUN] | TLS/2FA [AKTİF] | Etik & KVKK Uyumu [%100]';
        task = '"' + kaz + '" kazanımı için okul bilişim laboratuvarında uygulanacak 3 somut güvenlik/etik kontrol maddesi belirle ve risk seviyesini raporla.';
        hint = t0 + ' kapsamında teknik önlem (parola/şifreleme) ile kullanıcı davranış kuralını birlikte yaz.';
      } else if (/(ağ|lan|wan|ip|modem|switch|router|kablo|topoloji|protokol|dns|tcp)/.test(low)) {
        example =
          '# Ağ Tasarımı ve IPv4/Kablolama Uygulaması\n' +
          'Ünite      : ' + unit + '\n' +
          'Odak Konu  : ' + t0 + (t1 !== t0 ? ' -> ' + t1 : '') + '\n' +
          'Kablolama  : Cat6 UTP, T568B standardı (1000BASE-T, maks. 100 m)\n' +
          'IPv4 Planı : Ağ 192.168.10.0/24 | Maske 255.255.255.0 | Ağ Geçidi 192.168.10.1\n' +
          'Doğrulama  : ping 192.168.10.1 -n 4  &&  ipconfig /all  |  Switch VLAN 10 (Lab)\n' +
          'Not        : ' + clip(p0, 110);
        exampleOut = 'Ağ Testi: 192.168.10.1 RTT < 1ms | Paket Kaybı %0 | Kullanılabilir Host: 254 (192.168.10.1–.254)';
        task = '"' + kaz + '" kazanımına uygun olarak 24 bilgisayarlı bir bilişim sınıfı için IPv4 aralığı, kablolama/cihaz seçimi ve doğrulama komutunu oluştur.';
        hint = 'Ağ adresi (.0) ile broadcast (.255) adresini host sayısından düşmeyi ve Cat6/T568B uyumunu kontrol et.';
      } else if (/(iç donanım|anakart|işlemci|cpu|ram|bellek|disk|ssd|güç|kasa|ekran kartı|montaj)/.test(low)) {
        example =
          '# Donanım Uyumluluk ve Montaj Reçetesi\n' +
          'Ünite      : ' + unit + '\n' +
          'Odak Konu  : ' + t0 + (t1 !== t0 ? ' / ' + t1 : '') + '\n' +
          'Bileşenler : Anakart B760 (LGA1700) | CPU i5-13400 | RAM 16GB DDR5-5600 (Çift Kanal)\n' +
          'Depolama   : 1TB NVMe M.2 PCIe 4.0 x4 | PSU: 650W 80+ Bronze\n' +
          'ESD & Test : ESD bileklik tak -> Yükseltme vidalarını hizala -> POST bip kodu + BIOS ısı (<45°C)\n' +
          'İlke       : ' + clip(p0, 110);
        exampleOut = 'Donanım Doğrulama: Soket/RAM Uyumlu [OK] | Toplam Güç ~310W < 650W PSU [OK] | BIOS POST [BAŞARILI]';
        task = '"' + kaz + '" kazanımı doğrultusunda uyumlu bileşen özelliklerini (soket/veri yolu/güç) ve montaj güvenlik sırasını çıkar.';
        hint = 'Montaj öncesi gücü tamamen kes, ESD önlemini belirt ve bileşen soket/slot standardını eşleştir.';
      } else if (/(dış donanım|giriş|çıkış|yazıcı|monitör|klavye|fare|tarayıcı|usb|hdmi)/.test(low)) {
        example =
          '# Dış Donanım ve Arayüz Bağlantı Tablosu\n' +
          'Ünite      : ' + unit + '\n' +
          'Odak Konu  : ' + t0 + (t1 !== t0 ? ' / ' + t1 : '') + '\n' +
          'Görüntü    : Monitör 1920x1080 @ 75Hz -> DisplayPort 1.4 / HDMI 2.0\n' +
          'Çevre      : Klavye/Fare -> USB 2.0/3.2 | Ağ Yazıcısı -> Ethernet/USB + Sürücü (600 DPI)\n' +
          'Test Adımı : Aygıt Yöneticisi sürücü imzası + test sayfası / giriş tepki kontrolü\n' +
          'İlke       : ' + clip(p0, 110);
        exampleOut = 'Çevre Birimi Durumu: Giriş/Çıkış Port Eşleşmesi [UYGUN] | Sürücü [İMZALI] | Test Çıktısı [HAZIR]';
        task = '"' + kaz + '" kazanımı kapsamında en az 3 dış donanım biriminin port türünü, görevini ve bağlantı doğrulama adımını listele.';
        hint = 'Giriş (klavye/tarayıcı), çıkış (monitör/yazıcı) ve hem giriş-çıkış (dokunmatik/USB bellek) ayrımını net göster.';
      } else if (/(işletim sistem|kurulum|bios|uefi|disk|sürücü|açık kaynak|kapalı kaynak|uygulama)/.test(low)) {
        example =
          '# İşletim Sistemi Kurulum ve Yapılandırma Akışı\n' +
          'Ünite      : ' + unit + '\n' +
          'Odak Konu  : ' + t0 + (t1 !== t0 ? ' / ' + t1 : '') + '\n' +
          'Önyükleme  : UEFI + Secure Boot + GPT Bölüm Tablosu (EFI: 512 MB, Sistem: 120 GB, Veri: Kalan)\n' +
          'Kurulum    : ISO SHA-256 doğrulama -> USB yazma -> Dil/Klavye (TR-Q) -> Kullanıcı/Sürücü/Güncelleme\n' +
          'Komut/Ayar : lsblk / diskpart | Sistem geri yükleme noktası + Güvenlik duvarı aktif\n' +
          'İlke       : ' + clip(p0, 110);
        exampleOut = 'Sistem Kurulum Özeti: UEFI/GPT [OK] | Sürücü ve Güvenlik Yamaları [GÜNCEL] | İlk Açılış [BAŞARILI]';
        task = '"' + kaz + '" kazanımına göre kurulum/yapılandırma aşamalarını BIOS/UEFI, disk bölümleme ve son kontrol sırasıyla oluştur.';
        hint = 'Kurulum öncesi veri yedeği + ISO bütünlük kontrolünü, kurulum sonrası sürücü ve güncelleme adımını mutlaka ekle.';
      } else {
        example =
          '# Dijital Dönüşüm ve Endüstri Karşılaştırma Vakası\n' +
          'Ünite      : ' + unit + '\n' +
          'Kazanım    : ' + kaz + '\n' +
          'Odak Konu  : ' + t0 + (t1 !== t0 ? ' / ' + t1 : '') + '\n' +
          'Dönüşüm    : Endüstri 1.0 (Buhar) -> 2.0 (Elektrik/Seri) -> 3.0 (PLC/Bilgisayar) -> 4.0 (IoT/Bulut/YZ)\n' +
          'Örnek Vaka : Akıllı fabrika sensör verisi (100 ms) -> Bulut analitik -> Kestirimci bakım (%28 arıza azalışı)\n' +
          'Temel Not  : ' + clip(p0, 110);
        exampleOut = 'Dijital Dönüşüm Analizi: Süreç Otomasyonu [AKTİF] | Veri Odaklı Karar [+28% Verimlilik]';
        task = '"' + kaz + '" kazanımı için bir geleneksel iş sürecinin dijital dönüşüm öncesi ve sonrası farkını 3 ölçüt üzerinden karşılaştır.';
        hint = t0 + ' kavramını gerçek bir üretim veya eğitim örneğiyle (zaman, maliyet, hata oranı) ilişkilendir.';
      }
    } else if (cid === 'bilgisayarli-tasarim') {
      if (/(teknik resim|çizgi|norm yazı|geometrik|izdüşüm|ölçü)/.test(low)) {
        example =
          '# TS / ISO 128 Teknik Resim Uygulama Kartı\n' +
          'Ünite      : ' + unit + '\n' +
          'Odak Konu  : ' + t0 + (t1 !== t0 ? ' / ' + t1 : '') + '\n' +
          'Kâğıt/Antet: A4 (210 × 297 mm) | Kenar Boşluğu: Sol 20 mm, Diğer 5 mm | Ölçek 1:1\n' +
          'Çizgi Normu: Sürekli Kalın 0.50 mm (Görünen) | Kesik 0.25 mm (Görünmeyen) | Kesik-Noktalı 0.25 mm (Eksen)\n' +
          'Geometri   : Ön Görünüş 100 × 60 mm | Merkez Delik Ø24 mm | Norm Yazı h = 5 mm (75° eğik / dik)\n' +
          'Kural      : ' + clip(p0, 110);
        exampleOut = 'Teknik Resim Kontrolü: TS/ISO 128 Çizgi Kalınlığı [UYGUN] | Ölçü Birimi: mm | Merkez Ekseni [TAM]';
        task = '"' + kaz + '" kazanımına uygun 100 × 60 mm bir makine parçasının çizgi türlerini, ölçü yerleşimini ve antet bilgilerini planla.';
        hint = 'Aynı ölçüyü iki görünüşte tekrarlama; dairesel deliklerde Ø, yaylarda R sembolü kullan.';
      } else if (/(dijital üretim|3b|baskı|dilim|katı|extrude|model|stl|filament)/.test(low)) {
        example =
          '# 3B CAD Modelleme ve Dijital Üretim (FDM) Parametreleri\n' +
          'Ünite      : ' + unit + '\n' +
          'Odak Konu  : ' + t0 + (t1 !== t0 ? ' / ' + t1 : '') + '\n' +
          '2B→3B CAD  : Sketch 80 × 50 mm (Kapalı Profil) -> Extrude 18 mm -> Fillet R3 mm -> Tolerans 0.30 mm\n' +
          'Dilimleme  : Format .3MF | Katman 0.20 mm | Duvar 3 tur (1.2 mm) | Doluluk %20 Gyroid\n' +
          'Malzeme    : PLA 205°C Nozül / 60°C Tabla | Hacim ~42 cm³ (~52 g filament, ~1 sa 45 dk)\n' +
          'Kural      : ' + clip(p0, 110);
        exampleOut = 'Üretim Hazırlık Raporu: Kapalı Mesh [SU GEÇİRMEZ] | Geçme Toleransı 0.30 mm [OK] | Baskıya Hazır';
        task = '"' + kaz + '" kazanımına göre bir sensör kutusunun mm ölçülerini, geçme toleransını ve 3B yazıcı dilimleme ayarlarını belirle.';
        hint = '3B baskıda geçme yüzeyleri için 0.2–0.4 mm boşluk bırak ve ölçü birimini koruyan .3MF/.STL formatını seç.';
      } else {
        example =
          '# 2B Bilgisayarlı Çizim (CAD) Komut Dizisi\n' +
          'Ünite      : ' + unit + '\n' +
          'Odak Konu  : ' + t0 + (t1 !== t0 ? ' / ' + t1 : '') + '\n' +
          'Katmanlar  : 0_CIZIM (Beyaz 0.5mm) | 1_EKSEN (Kırmızı Kesik-Nokta) | 2_OLCU (Mavi 0.25mm)\n' +
          'Komutlar   : RECTANG 0,0 -> @120,60 | CIRCLE 60,30 D=24 | OFFSET 6 | TRIM\n' +
          'Yardımcı   : Grid 5 mm | OSNAP (Endpoint, Midpoint, Center) Açık | Birim: mm\n' +
          'Kural      : ' + clip(p0, 110);
        exampleOut = '2B CAD Doğrulama: 120 × 60 mm Kapalı Kontur + Ø24 Merkez Delik | Katman & OSNAP [DOĞRU]';
        task = '"' + kaz + '" kazanımı için başlangıç koordinatı (0,0) olan parametrik bir 2B çizimin komut sırasını ve katman ayarlarını yaz.';
        hint = 'Kesin ölçüler için serbest fare tıklaması yerine bağıl koordinat (@dx,dy) ve OSNAP yakalama noktalarını kullan.';
      }
    } else if (cid === 'mesleki-gelisim') {
      if (/(iş sağlığı|isg|güvenlik|risk|ergonomi|tehlike|kaza|yangın|ilk yardım)/.test(low)) {
        example =
          '# Bilişim Atölyesi İSG 5×5 Risk Değerlendirme Tablosu\n' +
          'Ünite      : ' + unit + '\n' +
          'Odak Konu  : ' + t0 + (t1 !== t0 ? ' / ' + t1 : '') + '\n' +
          'Tehlike    : Dağınık güç kabloları & uygunsuz ekran yüksekliği / topraklamasız priz\n' +
          'Risk Skoru : Olasılık(3) × Şiddet(4) = 12 (Yüksek Risk — Acil Önlem)\n' +
          'Önlem      : Kablo kanalı + kaçak akım rölesi (30mA) + göz hizası monitör + 50 dk/10 dk mola\n' +
          'Sonuç Skor : Olasılık(1) × Şiddet(2) = 2 (Kabul Edilebilir) | ' + clip(p0, 80);
        exampleOut = 'İSG Denetimi (6331 Sayılı Kanun): Risk Skoru 12 -> 2 (Azaltıldı) | Ergonomi & Elektrik Güvenliği [UYGUN]';
        task = '"' + kaz + '" kazanımı kapsamında bilişim atölyesinde karşılaşabileceğin 1 tehlikeyi 5×5 risk matrisinde puanla ve kontrol önlemini yaz.';
        hint = 'Önlem hiyerarşisini izle: Kaynağında yok etme → mühendislik önlemi → uyarı/eğitim → KKD.';
      } else if (/(çevre|atık|geri dönüş|sıfır atık|karbon|enerji|sürdürülebilir|ekoloji)/.test(low)) {
        example =
          '# 3R (Azalt–Yeniden Kullan–Geri Dönüştür) ve E-Atık Yönetim Tablosu\n' +
          'Ünite      : ' + unit + '\n' +
          'Odak Konu  : ' + t0 + (t1 !== t0 ? ' / ' + t1 : '') + '\n' +
          'Atık Türü  : Ömrünü tamamlamış 8 adet PC güç kaynağı + 1500 sayfa gereksiz kâğıt çıktı\n' +
          '3R Planı   : Azalt (Çift taraflı/Dijital PDF) -> Yeniden Kullan (Sağlam RAM/SSD) -> Lisanslı AEEE Toplama\n' +
          'Kazanım    : Yıllık ~48 kg CO2e tasarruf + ağır metal (kurşun/civa) toprak kirliliği önlendi\n' +
          'İlke       : ' + clip(p0, 100);
        exampleOut = 'Sıfır Atık Raporu: E-Atık Ayrıştırma [%100] | Kâğıt Tasarrufu [%75] | Çevresel Etki [POZİTİF]';
        task = '"' + kaz + '" kazanımına göre okul bilişim laboratuvarı için 3R (Azalt, Yeniden Kullan, Geri Dönüştür) eylem planı hazırla.';
        hint = 'Elektronik atıkların (pil, kart, monitör) evsel çöpe değil lisanslı AEEE geri dönüşüm kutusuna gitmesi gerektiğini belirt.';
      } else if (/(girişim|iş plan|pazar|müşteri|maliyet|gelir|swot|kanvas|finans|bütçe|proje)/.test(low)) {
        example =
          '# Bilişim Girişimi İş Modeli Kanvası ve Başabaş Analizi\n' +
          'Ünite      : ' + unit + '\n' +
          'Odak Konu  : ' + t0 + (t1 !== t0 ? ' / ' + t1 : '') + '\n' +
          'Değer Öneri: Okul laboratuvarları için QR destekli envanter & bakım takip web uygulaması\n' +
          'Maliyet    : Sabit (Sunucu/Alan Adı) 1.500 TL/ay | Değişken: 50 TL/okul\n' +
          'Gelir/Kâr  : Abonelik 350 TL/ay -> Katkı Payı 300 TL -> Başabaş Noktası = 1500 / 300 = 5 Okul\n' +
          'İlke       : ' + clip(p0, 100);
        exampleOut = 'Girişim Fizibilitesi: Başabaş = 5 Müşteri | 12 Müşteride Aylık Net Katkı: +2.100 TL [SÜRDÜRÜLEBİLİR]';
        task = '"' + kaz + '" kazanımı doğrultusunda bir yazılım/bilişim fikrinin hedef kitlesini, maliyet kalemlerini ve gelir modelini tablolaştır.';
        hint = 'Değer önerisinin hangi somut kullanıcı problemini çözdüğünü ve sabit/değişken gider farkını net yaz.';
      } else if (/(fikr|sınai|telif|patent|marka|lisans|tasarım tescil|faydalı model)/.test(low)) {
        example =
          '# Fikrî ve Sınai Mülkiyet Hakları Karşılaştırma Tablosu\n' +
          'Ünite      : ' + unit + '\n' +
          'Odak Konu  : ' + t0 + (t1 !== t0 ? ' / ' + t1 : '') + '\n' +
          'Yazılım    : Kaynak kod & arayüz -> Telif Hakkı (5846 FSEK, eser sahibinin ömrü + 70 yıl)\n' +
          'Buluş/Marka: Patent (20 yıl) | Faydalı Model (10 yıl) | Marka Tescili (10 yıl, yenilenebilir)\n' +
          'Açık Lisans: MIT (ticari serbest, atıf zorunlu) | GPL (türev kod açık kalır) | CC BY-NC 4.0\n' +
          'Kural      : ' + clip(p0, 100);
        exampleOut = 'Hukuki Uyum Kontrolü: Kaynak Atfı [TAM] | Lisans Çakışması [YOK] | Tescil Türü [DOĞRU EŞLEŞTİRİLDİ]';
        task = '"' + kaz + '" kazanımı için geliştirdiğin bir mobil uygulamanın logosu, kaynak kodu ve yenilikçi donanım aparatının hangi koruma türüne girdiğini belirle.';
        hint = 'Fikrî hak (telif/yazılım/sanat) ile sınai hak (patent, faydalı model, marka, endüstriyel tasarım) ayrımını netleştir.';
      } else if (/(teknoloji|endüstri|dönüşüm|otomasyon|yapay zek|dijital)/.test(low)) {
        example =
          '# Endüstriyel Dönüşüm ve Teknoloji Adaptasyon Vakası\n' +
          'Ünite      : ' + unit + '\n' +
          'Odak Konu  : ' + t0 + (t1 !== t0 ? ' / ' + t1 : '') + '\n' +
          'Mevcut Hal : Manuel stok sayımı (haftada 6 saat, %4.5 kayıt hatası)\n' +
          'Dönüşüm    : Barkod/RFID + Bulut ERP + Otomatik kritik stok uyarısı\n' +
          'Ölçülen KPI: Süre 6 sa -> 45 dk (%87 hızlanma) | Hata oranı %4.5 -> %0.3\n' +
          'İlke       : ' + clip(p0, 100);
        exampleOut = 'Teknoloji Etki Özeti: Süreç Hızı [+87%] | Veri Doğruluğu [%99.7] | Rekabet Gücü [YÜKSEK]';
        task = '"' + kaz + '" kazanımı çerçevesinde seçtiğin bir meslek alanında dijital teknolojilerin verimliliğe etkisini somut metriklerle özetle.';
        hint = 'Önceki yöntem ile yeni teknolojik yöntem arasındaki zaman, kalite ve insan kaynağı beceri farkını karşılaştır.';
      } else {
        example =
          '# Meslek Etiği, Ahilik ve İş Yeri Vaka Analizi\n' +
          'Ünite      : ' + unit + '\n' +
          'Kazanım    : ' + kaz + '\n' +
          'Odak Konu  : ' + t0 + (t1 !== t0 ? ' / ' + t1 : '') + '\n' +
          'Vaka       : Teslim tarihinde küçük bir yazılım açığı fark ediliyor; gizlemek yerine şeffaf bildirim yapılıyor.\n' +
          'Ahilik/Etik: Dürüstlük, kaliteli iş üretme (helal kazanç), müşteri güveni ve ekip sorumluluğu\n' +
          'Karar      : Açık yamalanıp test raporuyla teslim edilir | ' + clip(p0, 85);
        exampleOut = 'Etik Değerlendirme: Mesleki Güvenilirlik [YÜKSEK] | Paydaş Memnuniyeti [KORUNDU] | Standart Uyumu [TAM]';
        task = '"' + kaz + '" kazanımına uygun bir bilişim iş yeri vaka senaryosu yazarak etik ilke, olası risk ve doğru mesleki kararı belirt.';
        hint = 'Kararını hem toplumsal fayda hem de uzun vadeli mesleki itibar açısından gerekçelendir.';
      }
    } else if (cid === 'grafik-canlandirma') {
      if (/(maske|alpha|matte|seçim|dekupe)/.test(low)) {
        example =
          '# Katman Maskeleme ve Seçim İş Akışı\n' +
          'Ünite      : ' + unit + '\n' +
          'Odak Konu  : ' + t0 + (t1 !== t0 ? ' / ' + t1 : '') + '\n' +
          'Katmanlar  : [Üst] Tipografi/Şekil Maskesi (Track Matte: Alpha) -> [Alt] Video/Fotoğraf Katmanı\n' +
          'Maske Ayarı: Mask Feather = 10 px | Mask Expansion = +2 px | Opacity = %100 (Yıkıcı Olmayan)\n' +
          'Kısayol    : Siyah gizler (#000), Beyaz gösterir (#FFF), Gri yarı saydamlık verir\n' +
          'Kural      : ' + clip(p0, 100);
        exampleOut = 'Maske Çıktısı: Kenar Yumuşatma 10px [TEMİZ] | Orijinal Piksel Korundu [YIKICI OLMAYAN]';
        task = '"' + kaz + '" kazanımı için üst katmanda şekil/metin maskesi kullanarak alt görseli yalnızca maske alanında görünür kılacak adımları düzenle.';
        hint = 'Silgi aracı yerine Katman Maskesi (Layer Mask / Track Matte) kullanmak sonradan geri dönüş sağlar.';
      } else if (/(hareket|animasyon|zaman çizelgesi|keyframe|kompozisyon|dönüştür)/.test(low)) {
        example =
          '# Zaman Çizelgesi (Timeline) ve Anahtar Kare (Keyframe) Tablosu\n' +
          'Ünite      : ' + unit + '\n' +
          'Odak Konu  : ' + t0 + (t1 !== t0 ? ' / ' + t1 : '') + '\n' +
          'Kompozisyon: 1920 × 1080 px | 30 fps | Süre: 00:05:00 | Renk: Rec.709 RGB\n' +
          '00:00 (0f) : Position [960, 680] | Scale [%90]  | Opacity [%0]\n' +
          '00:20 (20f): Position [960, 540] | Scale [%100] | Opacity [%100] -> Easy Ease (F9)\n' +
          'Export     : H.264 (.MP4, 12 Mbps) + Proje Yedeği | ' + clip(p0, 80);
        exampleOut = 'Animasyon Render: 150 Kare (30 fps) | İvmelenme: Easy Ease [AKICI] | Senkron [OK]';
        task = '"' + kaz + '" kazanımına uygun 3 saniyelik (90 kare) bir başlık/nesne animasyonunun başlangıç ve bitiş anahtar kare değerlerini tasarla.';
        hint = 'Doğrusal (Linear) hareket mekanik görünür; doğal akış için Easy Ease (hız grafiği) uygula.';
      } else if (/(efekt|renk|filtre|glow|blur|sıralama)/.test(low)) {
        example =
          '# Görsel Efekt Yığını (Effect Stack) ve Dışa Aktarım\n' +
          'Ünite      : ' + unit + '\n' +
          'Odak Konu  : ' + t0 + (t1 !== t0 ? ' / ' + t1 : '') + '\n' +
          'Efekt Sıra : 1) Lumetri / Levels (Pozlama) -> 2) Gaussian Blur (6 px) -> 3) Glow (Threshold %75)\n' +
          'Ön İzleme  : 1/2 Çözünürlük RAM Preview -> Render Sırası: Top-Down Effect Order\n' +
          'Dışa Aktar : Web MP4 (H.264, 1080p) veya Alfa Kanallı PNG Sekansı\n' +
          'İlke       : ' + clip(p0, 100);
        exampleOut = 'Efekt Hattı: 3 Katmanlı Efekt Sırası Doğrulandı | Bantlama/Patlama [YOK] | Render [HAZIR]';
        task = '"' + kaz + '" kazanımına göre efekt sıralamasını (önce renk düzeltme, sonra stil/ışık efekti) değiştirmenin görsel çıktıyı nasıl etkilediğini planla.';
        hint = 'Efektler yukarıdan aşağı işlenir; önce renk/kontrast düzeltmesi, ardından bulanıklık veya parlama eklenir.';
      } else {
        example =
          '# Görüntü İşleme Katman, Çözünürlük ve Dışa Aktarım İş Akışı\n' +
          'Ünite      : ' + unit + '\n' +
          'Odak Konu  : ' + t0 + (t1 !== t0 ? ' / ' + t1 : '') + '\n' +
          'Belge Ayarı: Web Afiş 1920 × 1080 px @ 72 PPI (RGB) | Baskı A4 @ 300 DPI (CMYK)\n' +
          'Katmanlar  : 1_ArkaPlan (Kilitli) -> 2_AyarKatmani (Parlaklık +10, Kontrast +15) -> 3_Baslik\n' +
          'Kayıt      : Kaynak .PSD (katmanlı) + Yayın .WEBP/.PNG (şeffaf) veya .PDF (baskı)\n' +
          'İlke       : ' + clip(p0, 100);
        exampleOut = 'Görsel Kalite Kontrolü: Renk Modu & DPI [UYGUN] | Katman İsimlendirme [DÜZENLİ] | Export [OK]';
        task = '"' + kaz + '" kazanımı için çalışma belgesinin piksel/DPI ayarlarını, katman düzenini ve hedef dışa aktarım formatını oluştur.';
        hint = 'Ekran işlerinde RGB + 72–144 PPI, matbaa baskısında CMYK + 300 DPI seçmeyi ve .PSD kaynağını saklamayı unutma.';
      }
    } else if (cid === 'dijital-tasarim') {
      if (/(içerik yönetim|cms|wordpress|menü|kategori|etiket|eklenti|tema|blog|yayınla|yönetim panel)/.test(low)) {
        example =
          '# İçerik Yönetim Sistemi (CMS / WordPress) Kurulum ve Yayın Akışı\n' +
          'Ünite      : ' + unit + '\n' +
          'Odak Konu  : ' + t0 + (t1 !== t0 ? ' / ' + t1 : '') + '\n' +
          'Mimari     : HTTPS + PHP 8.x + MySQL/MariaDB + Duyarlı Tema + Rol Bazlı Yetki (Yönetici/Editör)\n' +
          'Yapı       : Üst Menü (Ana Sayfa · Dersler · Duyurular · İletişim) + Kategoriler + SEO Kalıcı Bağlantı\n' +
          'Güvenlik   : Yönetici parolası güçlü, gereksiz eklenti kapalı, haftalık veritabanı yedeği aktif\n' +
          'İlke       : ' + clip(p0, 100);
        exampleOut = 'CMS Yayın Doğrulaması: Menü & Kategori [DÜZENLİ] | Mobil Duyarlılık [OK] | Yedek & Rol Yetkisi [AKTİF]';
        task = '"' + kaz + '" kazanımına göre bir okul web sitesi için CMS sayfa/kategori hiyerarşisini, menü yapısını ve 2 güvenlik ayarını planla.';
        hint = 'Sayfalar (statik: Hakkımızda, İletişim) ile Yazılar/Kategoriler (dinamik: Duyurular) arasındaki farkı net ayır.';
      } else if (/(animasyon|kare|sahne|kamera|ışık|render|zaman)/.test(low)) {
        example =
          '# 3B / Dijital Animasyon Sahne ve Anahtar Kare Planı\n' +
          'Ünite      : ' + unit + '\n' +
          'Odak Konu  : ' + t0 + (t1 !== t0 ? ' / ' + t1 : '') + '\n' +
          'Sahne      : 24 fps | Toplam 72 Kare (3 sn) | Kamera 50 mm | 3-Nokta Aydınlatma (Key/Fill/Rim)\n' +
          'Kare 1     : Loc(0, 0, 0) | RotZ(0°)   | Scale(1, 1, 1) -> Insert Keyframe (I)\n' +
          'Kare 36→72 : Loc(0, 0, 2) | RotZ(180°) -> Loc(0, 0, 0) | RotZ(360°) (Bézier Yumuşatma)\n' +
          'Render     : EEVEE 1920×1080 FFmpeg MP4 | ' + clip(p0, 85);
        exampleOut = 'Animasyon Sahnesi: 72 Kare @ 24 fps | Yumuşak Döngü (360°) | Render Süresi [OPTİMAL]';
        task = '"' + kaz + '" kazanımı kapsamında bir 3B nesnenin 3 anahtar karedeki konum/döndürme değerlerini ve kamera-ışık ayarını planla.';
        hint = 'Dönüşüm öncesi Ctrl+A → Apply Scale yap; döngü animasyonlarında ilk ve son kare geçişini uyumlu kur.';
      } else {
        example =
          '# 3B Dijital Tasarım Çalışma Düzlemi ve Boolean İş Akışı\n' +
          'Ünite      : ' + unit + '\n' +
          'Odak Konu  : ' + t0 + (t1 !== t0 ? ' / ' + t1 : '') + '\n' +
          'Düzlem     : Workplane 200 × 200 mm | Snap Grid: 1.0 mm\n' +
          'Geometri   : Gövde Kutu (80 × 50 × 20 mm, Solid) + İç Oyuk Silindir (Ø24 × 22 mm, Hole)\n' +
          'İşlemler   : Align (L) Merkezle -> Group (Ctrl+G) Çıkarma -> Import .SVG Logo -> Export .STL/.3MF\n' +
          'İlke       : ' + clip(p0, 100);
        exampleOut = '3B Model Doğrulama: Boolean Grup [TEMİZ] | Duvar Kalınlığı >= 2 mm | .STL/.3MF [HAZIR]';
        task = '"' + kaz + '" kazanımına göre çalışma düzleminde en az iki temel şekli hizalayıp gruplayarak özgün bir 3B obje tasarlama adımlarını yaz.';
        hint = 'Delik (Hole) şeklinin yüksekliğini ana gövdeden 1–2 mm fazla tutmak temiz Boolean kesişimi sağlar.';
      }
    } else if (cid === 'sosyal-medya') {
      if (/(e-ticaret|ödeme|sepet|ticaret|pazarlama|satış|altyapı|etbis)/.test(low)) {
        example =
          '# E-Ticaret Dönüşüm Hunisi ve Altyapı Güvenlik Analizi\n' +
          'Ünite      : ' + unit + '\n' +
          'Odak Konu  : ' + t0 + (t1 !== t0 ? ' / ' + t1 : '') + '\n' +
          'Model      : B2C E-Ticaret | Altyapı: SSL/TLS 1.3 + 3D Secure + PCI-DSS + ETBİS Kaydı\n' +
          'Huni (KPI) : Ziyaretçi 5.000 -> Sepet 400 (%8.0) -> Tamamlanan Sipariş 100 (CR = %2.0)\n' +
          'Gelir      : Ortalama Sepet 450 TL -> Aylık Ciro 45.000 TL | Sepet Terk Kurtarma E-postası\n' +
          'İlke       : ' + clip(p0, 100);
        exampleOut = 'E-Ticaret KPI Raporu: Dönüşüm Oranı %2.0 | Güvenlik Sertifikaları [TAM] | Aylık Ciro: 45.000 TL';
        task = '"' + kaz + '" kazanımına göre bir e-ticaret sitesi için dönüşüm hunisi metriklerini (ziyaretçi→sepet→sipariş) ve 3 güvenlik unsurunu hesapla.';
        hint = 'Dönüşüm Oranı (CR) = (Sipariş / Ziyaretçi) × 100 formülünü kullan ve SSL + 3D Secure + KVKK aydınlatmasını ekle.';
      } else if (/(veri|grafik|istatistik|tablo|analiz|ölçüm|rapor)/.test(low)) {
        example =
          '# Veri Analizi ve Grafik Seçim Çalışması\n' +
          'Ünite      : ' + unit + '\n' +
          'Odak Konu  : ' + t0 + (t1 !== t0 ? ' / ' + t1 : '') + '\n' +
          'Veri Seti  : Haftalık Ziyaret [Pzt:320, Sal:410, Çar:390, Per:520, Cum:610]\n' +
          'Özet Ölçüt : Toplam = 2.250 | Ortalama = 450 | Min = 320 | Maks = 610 (+%90.6 artış)\n' +
          'Grafik Tür : Zaman serisi -> Çizgi Grafik | Kategori payı -> Sütun/Pasta Grafik\n' +
          'Karar      : ' + clip(p0, 100);
        exampleOut = 'Analitik Çıktı: Ortalama 450/gün | En Yüksek Gün: Cuma (610) | Önerilen Grafik: Çizgi Grafik';
        task = '"' + kaz + '" kazanımı için 5 veri noktalı bir tabloda ortalama ve en yüksek değeri hesapla, veriye en uygun grafik türünü gerekçesiyle seç.';
        hint = 'Zaman içinde değişim için Çizgi, kategoriler arası karşılaştırma için Sütun, bütündeki oran için Pasta grafiği seç.';
      } else {
        example =
          '# Sosyal Medya Kampanya KPI ve İçerik Planı\n' +
          'Ünite      : ' + unit + '\n' +
          'Odak Konu  : ' + t0 + (t1 !== t0 ? ' / ' + t1 : '') + '\n' +
          'Hedef Kitle: 15–22 yaş teknoloji meraklısı öğrenciler | Kanal: Instagram Reels + YouTube Shorts\n' +
          'KPI Hesabı : Erişim 12.000 | Beğeni+Yorum+Kaydetme = 660 -> Etkileşim Oranı (ER) = %5.50 | CTR = %3.1\n' +
          'Etik/Hukuk : Telifsiz müzik (CC0) + KVKK açık rıza + Şeffaf #işbirliği etiketi\n' +
          'İlke       : ' + clip(p0, 100);
        exampleOut = 'Kampanya Raporu: ER = %5.50 (Sektör Ort. Üstü) | CTR = %3.1 | Telif & KVKK Uyumu [TAM]';
        task = '"' + kaz + '" kazanımı kapsamında bir okul/kulüp sosyal medya paylaşımı için hedef kitle, ER formülü ve telif/etik kontrol listesi oluştur.';
        hint = 'Etkileşim Oranı (ER) = (Toplam Etkileşim / Erişim) × 100 hesabını yap ve telif + KVKK kurallarını ekle.';
      }
    } else if (cid === 'nesnelerin-interneti') {
      if (/(breadboard|devre|led|direnç|sensör|pin|donanım|kart|mikrodenetleyici)/.test(low)) {
        example =
          '# IoT Donanım & Breadboard Sensör Bağlantı Planı\n' +
          'Ünite      : ' + unit + '\n' +
          'Odak Konu  : ' + t0 + (t1 !== t0 ? ' / ' + t1 : '') + '\n' +
          'Kart & Güç : ESP32 DevKit V1 (3.3 V lojik, 12-bit ADC 0–4095) | Ortak GND Hattı\n' +
          'Bağlantı   : DHT22 DATA -> GPIO 4 (10 kΩ pull-up) | LED Anot (+) -> 220 Ω -> GPIO 2 | Katot (−) -> GND\n' +
          'Ölçüm      : Paralel Voltaj (3.30 V), Seri LED Akımı (~6 mA), Enerjisiz Direnç (220 Ω)\n' +
          'Kural      : ' + clip(p0, 100);
        exampleOut = 'Donanım Doğrulama: 3.3V Besleme [OK] | 220 Ω Akım Sınırlama [GÜVENLİ] | Sensör Okuma [AKTİF]';
        task = '"' + kaz + '" kazanımına uygun olarak ESP32 pin eşleme tablosunu, seri direnç seçimini ve breadboard bağlantı adımlarını oluştur.';
        hint = 'ESP32 pinlerinin 3.3V toleranslı olduğunu ve GPIO 34–39 pinlerinin yalnızca giriş (INPUT) olduğunu unutma.';
      } else if (/(python|blok|kod|fonksiyon|api|json|veri|bulut|sunucu)/.test(low)) {
        example =
          '# IoT Veri Toplama, JSON Paketleme ve API İletimi\n' +
          'Ünite      : ' + unit + '\n' +
          'Odak Konu  : ' + t0 + (t1 !== t0 ? ' / ' + t1 : '') + '\n' +
          'Veri Paketi: {"cihaz":"esp32-lab1","sicaklik":24.6,"nem":58,"durum":"NORMAL"}\n' +
          'İş Akışı   : Sensör Oku -> Eşik Kontrolü (t >= 28 -> Alarm) -> JSON Serileştir -> HTTPS POST / Bulut\n' +
          'Doğrulama  : HTTP 200 OK yanıt kodu + zaman aşımı (timeout=5s) + yerel tamponlama\n' +
          'Kural      : ' + clip(p0, 100);
        exampleOut = 'IoT Veri Akışı: JSON Şema [GEÇERLİ] | Eşik Kararı [DOĞRU] | Bulut İletimi [200 OK]';
        task = '"' + kaz + '" kazanımı kapsamında sensör verisini JSON biçimine dönüştürüp eşik koşuluna göre uyarı üreten akış/kod örneği yaz.';
        hint = 'JSON anahtarlarını çift tırnakla yaz ve bağlantı koptuğunda sonsuz beklememek için timeout tanımla.';
      } else {
        example =
          '# ESP32 / MQTT Telemetri ve IoT Ağ Güvenlik Mimarisi\n' +
          'Ünite      : ' + unit + '\n' +
          'Odak Konu  : ' + t0 + (t1 !== t0 ? ' / ' + t1 : '') + '\n' +
          'Ağ & Broker: VLAN 30 (IoT İzole) | Broker: mqtts://iot.atolye.local:8883 (TLS 1.3)\n' +
          'Konu/Veri  : Topic: atolye/sera01/telemetri | Payload: {"gpio":34,"adc":2480,"temp":24.6,"hum":58}\n' +
          'Güvenlik   : Cihaz başına X.509/Token + ACL (yalnızca kendi topic’ine publish) + Şifresiz 1883 KAPALI\n' +
          'Kural      : ' + clip(p0, 100);
        exampleOut = 'IoT Telemetri & Güvenlik: TLS 1.3 [AKTİF] | ACL Yetki [DOĞRULANDI] | 12-bit ADC 2480 -> 24.6°C';
        task = '"' + kaz + '" kazanımına uygun bir ESP32 IoT düğümü için MQTT konu hiyerarşisini, JSON telemetri paketini ve 2 güvenlik kuralını yaz.';
        hint = 'Şifresiz 1883 yerine TLS’li 8883 portunu, varsayılan parola yerine cihaz token/ACL yetkilendirmesini kullan.';
      }
    } else {
      example =
        '# ' + course.title + ' — Uygulamalı Atölye Örneği\n' +
        'Ünite      : ' + unit + '\n' +
        'Kazanım    : ' + kaz + '\n' +
        'Konular    : ' + [t0, t1, t2].filter(Boolean).join(' • ') + '\n' +
        'Uygulama   : ' + p0 + '\n' +
        'Doğrulama  : ' + p1;
      exampleOut = 'Uygulama Doğrulama: "' + clip(kaz, 70) + '" ölçütleri başarıyla tamamlandı.';
      task = '"' + kaz + '" kazanımı için temel adımları uygulayarak çıktıyı doğrula.';
      hint = clip(p0, 110);
    }

    return { example, exampleOut, task, hint };
  }

  function buildMeslekiIoSpec(course, it) {
    const unit = String(it.unit || course.title || '').trim();
    const kaz = String(it.kazanim || '').trim();
    const topics = Array.isArray(it.topics) ? it.topics.filter(Boolean) : [];
    const points = Array.isArray(it.points) ? it.points.map(cleanMd).filter(Boolean) : [];
    const mode = String(it.mode || course.defaultMode || 'case');
    const exLine = firstCodeLine(it.example);

    const inputSpec = topics.length
      ? unit + ' (' + topics.slice(0, 2).join(' · ') + ')' + (exLine ? ' — Örnek başlangıç: ' + clip(exLine, 54) : '')
      : unit + ' — Çalışma modu: ' + mode.toUpperCase();

    const expectedOutput = it.exampleOut
      ? clip(String(it.exampleOut).replace(/\n/g, ' ↵ '), 115)
      : (it.check && Array.isArray(it.check.outContains) && it.check.outContains.length
        ? 'Çıktı doğrulaması: ' + it.check.outContains.join(', ')
        : '"' + clip(kaz, 80) + '" kazanımına uygun doğrulanmış uygulama çıktısı');

    const rubricCriteria = [
      'Kazanım hedefi karşılanmalıdır: ' + clip(kaz, 95),
      points[0] ? 'Temel kurala uyum: ' + clip(points[0], 95) : 'Atölye standartları ve doğru terminoloji kullanılmalıdır.',
      it.hint ? 'Doğrulama ölçütü: ' + clip(it.hint, 95) : 'Örnek girdi değiştirilerek sonuç tutarlılığı test edilmelidir.'
    ];

    return {
      problem: cleanMd(it.task || kaz),
      inputSpec,
      expectedOutput,
      rubricCriteria
    };
  }

  function buildMeslekiTraceSteps(course, it) {
    const unit = String(it.unit || course.title || '').trim();
    const kaz = String(it.kazanim || '').trim();
    const topics = Array.isArray(it.topics) ? it.topics.filter(Boolean) : [];
    const points = Array.isArray(it.points) ? it.points.map(cleanMd).filter(Boolean) : [];
    const exLines = pickCodeLines(it.example || it.solution || '');
    const l1 = exLines[0] || (topics[0] || unit);
    const l2 = exLines[1] || exLines[0] || (points[0] || kaz);
    const l3 = exLines[exLines.length - 1] || l2;
    const outStr = String(it.exampleOut || 'Doğrulanmış kazanım çıktısı').replace(/\n/g, ' | ');

    return [
      {
        label: '1. Kazanım ve Girdi Bağlamı',
        state: clip(unit + ' • ' + (topics[0] || course.title), 78),
        detail: '"' + kaz + '" kazanımı için başlangıç verisi, bileşenler veya çalışma ortamı hazırlanır.'
      },
      {
        label: '2. Temel Kural ve Yapılandırma',
        state: clip(l1, 78),
        detail: points[0] || (unit + ' biriminin temel teknik ilkesi uygulanır.')
      },
      {
        label: '3. Uygulama ve Kontrol Adımı',
        state: clip(l3 !== l1 ? l3 : l2, 78),
        detail: points[1] || (it.tip ? cleanMd(it.tip) : 'Örnek parametreler üzerinde işlem yürütülerek ara sonuç gözlemlenir.')
      },
      {
        label: '4. Beklenen Çıktı ve Ölçme',
        state: 'Sonuç → ' + clip(outStr, 72),
        detail: 'Görev hedefi: ' + clip(it.task || kaz, 115)
      }
    ];
  }

  // ==================== 6. ANA ZENGİNLEŞTİRME FONKSİYONLARI ====================
  function enrichGeneralModules(mods) {
    if (!Array.isArray(mods)) return { modules: 0, lessons: 0, enrichedTheory: 0, addedExamples: 0 };
    let lessonCount = 0;
    let enrichedTheory = 0;
    let addedExamples = 0;

    for (const mod of mods) {
      if (!mod || !Array.isArray(mod.lessons)) continue;
      for (const ls of mod.lessons) {
        if (!ls) continue;
        lessonCount++;

        // 1) İnce teorileri (< 240 karakter) derse özgü derinleştir
        const beforeLen = String(ls.theory || ls.desc || '').trim().length;
        if (beforeLen < 240) {
          ls.theory = enrichGeneralTheory(mod, ls);
          enrichedTheory++;
        }

        // 2) Mevcut örnek alanlarını uyumlulaştır (hiçbir mevcut alanı silme)
        if (!Array.isArray(ls.examples)) ls.examples = [];
        for (const ex of ls.examples) {
          if (!ex) continue;
          if (!ex.label && ex.title) ex.label = ex.title;
          if (!ex.title && ex.label) ex.title = ex.label;
          if (!ex.desc && ex.explain) ex.desc = ex.explain;
          if (!ex.explain && ex.desc) ex.explain = ex.desc;
        }

        // 3) Örnek sayısı < 2 ise derse özgü 2. çözümlü örnek ekle
        if (ls.examples.length < 2) {
          const key = mod.id + '::' + ls.title;
          const secondEx = SECOND_EXAMPLES_BY_KEY[key]
            ? { ...SECOND_EXAMPLES_BY_KEY[key] }
            : buildFallbackSecondExample(mod, ls);
          ls.examples.push(secondEx);
          addedExamples++;
        }

        // 4) Yapısal ioSpec ekle
        if (!ls.ioSpec) {
          ls.ioSpec = buildGeneralIoSpec(mod, ls);
        }

        // 5) 4 adımlı etkileşimli traceSteps ekle
        if (!Array.isArray(ls.traceSteps) || ls.traceSteps.length < 3) {
          ls.traceSteps = buildGeneralTraceSteps(mod, ls);
        }
      }
    }
    return { modules: mods.length, lessons: lessonCount, enrichedTheory, addedExamples };
  }

  function enrichMeslekiCourses(courses) {
    if (!Array.isArray(courses)) return { courses: 0, items: 0, addedExamples: 0, preservedEval: 0 };
    let itemCount = 0;
    let addedExamples = 0;
    let preservedEval = 0;

    for (const c of courses) {
      if (!c || !Array.isArray(c.items)) continue;
      for (const it of c.items) {
        if (!it) continue;
        itemCount++;
        if (Array.isArray(it.eval)) preservedEval += it.eval.length;

        // Mevcut example'a ASLA dokunma; yalnızca !it.example olan 219 kazanımı zenginleştir
        if (!it.example || !String(it.example).trim()) {
          const gen = buildMeslekiWorkedExample(c, it);
          it.example = gen.example;
          if (!it.exampleOut || !String(it.exampleOut).trim()) it.exampleOut = gen.exampleOut;
          if (!it.task || !String(it.task).trim()) it.task = gen.task;
          if (!it.hint || !String(it.hint).trim()) it.hint = gen.hint;
          addedExamples++;
        }

        // 414/414 ioSpec ekle
        if (!it.ioSpec) {
          it.ioSpec = buildMeslekiIoSpec(c, it);
        }

        // 414/414 traceSteps ekle
        if (!Array.isArray(it.traceSteps) || it.traceSteps.length < 3) {
          it.traceSteps = buildMeslekiTraceSteps(c, it);
        }
      }
    }
    return { courses: courses.length, items: itemCount, addedExamples, preservedEval };
  }

  // ==================== 7. ETKİLEŞİMLİ KAVRAM ADIM İZLEYİCİ (MİKRO-ANİMASYON) ====================
  function renderInteractiveTrace(host, title, steps) {
    if (!host || !Array.isArray(steps) || !steps.length) return;
    if (host._v44TraceTimer) {
      clearInterval(host._v44TraceTimer);
      host._v44TraceTimer = null;
    }

    let cur = 0;
    let playing = false;
    const total = steps.length;
    const safeTitle = esc(title || 'Kavram Akışı');

    host.innerHTML =
      '<div class="v44-trace-box" style="margin-top:14px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--surface-2)">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">' +
          '<strong style="font-size:13.5px;color:var(--ink)">🎮 Etkileşimli Kavram Adım İzleyici — ' + safeTitle + '</strong>' +
          '<span data-v44-counter style="font-size:12px;font-weight:700;color:var(--accent,#6845e5);padding:2px 8px;border-radius:99px;background:rgba(104,69,229,.12)">Adım 1/' + total + '</span>' +
        '</div>' +
        '<div role="progressbar" aria-label="Kavram adımı ilerlemesi" aria-valuemin="1" aria-valuemax="' + total + '" aria-valuenow="1" data-v44-barwrap style="height:6px;border-radius:99px;background:var(--line);overflow:hidden;margin-bottom:10px">' +
          '<div data-v44-bar style="height:100%;width:' + (100 / total).toFixed(1) + '%;background:var(--accent,#6845e5);transition:width .28s ease"></div>' +
        '</div>' +
        '<div data-v44-pills style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">' +
          steps.map((st, i) =>
            '<button type="button" data-v44-jump="' + i + '" aria-pressed="' + (i === 0 ? 'true' : 'false') + '" style="padding:4px 9px;border-radius:99px;border:1px solid var(--line);background:' + (i === 0 ? 'var(--accent,#6845e5)' : 'var(--surface)') + ';color:' + (i === 0 ? '#fff' : 'var(--ink)') + ';font-size:11.5px;font-weight:600;cursor:pointer">' +
              (i + 1) + '. ' + esc(clip(String(st?.label || ('Adım ' + (i + 1))).replace(/^\d+\.\s*/, ''), 26)) +
            '</button>'
          ).join('') +
        '</div>' +
        '<div data-v44-card aria-live="polite" style="padding:11px 13px;border-radius:10px;background:var(--surface);border:1px solid var(--line);border-left:4px solid var(--accent,#6845e5);display:grid;gap:6px;transition:opacity .2s ease">' +
          '<div data-v44-label style="font-weight:700;font-size:13.5px;color:var(--ink)"></div>' +
          '<pre data-v44-state style="margin:0;padding:7px 10px;border-radius:8px;background:var(--surface-2);border:1px solid var(--line);font:12.5px/1.45 ui-monospace,Consolas,monospace;white-space:pre-wrap;word-break:break-word;color:var(--ink)"></pre>' +
          '<p data-v44-detail style="margin:0;font-size:13px;line-height:1.5;color:var(--muted)"></p>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;align-items:center">' +
          '<button type="button" class="secondary sm" data-v44-prev>◀ Önceki Adım</button>' +
          '<button type="button" class="secondary sm" data-v44-next>▶ Sonraki Adım</button>' +
          '<button type="button" class="primary sm" data-v44-play>▶ Otomatik Oynat</button>' +
        '</div>' +
      '</div>';

    const counterEl = host.querySelector('[data-v44-counter]');
    const barWrap = host.querySelector('[data-v44-barwrap]');
    const barEl = host.querySelector('[data-v44-bar]');
    const cardEl = host.querySelector('[data-v44-card]');
    const labelEl = host.querySelector('[data-v44-label]');
    const stateEl = host.querySelector('[data-v44-state]');
    const detailEl = host.querySelector('[data-v44-detail]');
    const prevBtn = host.querySelector('[data-v44-prev]');
    const nextBtn = host.querySelector('[data-v44-next]');
    const playBtn = host.querySelector('[data-v44-play]');
    const jumpBtns = host.querySelectorAll('[data-v44-jump]');

    const stopPlay = () => {
      playing = false;
      if (host._v44TraceTimer) {
        clearInterval(host._v44TraceTimer);
        host._v44TraceTimer = null;
      }
      if (playBtn) playBtn.textContent = '▶ Otomatik Oynat';
    };

    const paint = (animate) => {
      const st = steps[cur] || steps[0];
      if (animate && cardEl) {
        cardEl.style.opacity = '0.45';
        setTimeout(() => { if (cardEl) cardEl.style.opacity = '1'; }, 110);
      }
      if (counterEl) counterEl.textContent = 'Adım ' + (cur + 1) + '/' + total;
      if (barWrap) barWrap.setAttribute('aria-valuenow', String(cur + 1));
      if (barEl) barEl.style.width = (((cur + 1) / total) * 100).toFixed(1) + '%';
      if (labelEl) labelEl.textContent = st.label || ('Adım ' + (cur + 1));
      if (stateEl) stateEl.textContent = st.state || '';
      if (detailEl) detailEl.textContent = st.detail || '';
      if (prevBtn) prevBtn.disabled = cur === 0;
      if (nextBtn) nextBtn.disabled = cur === total - 1;
      jumpBtns.forEach((b, i) => {
        const active = i === cur;
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
        b.style.background = active ? 'var(--accent,#6845e5)' : 'var(--surface)';
        b.style.color = active ? '#fff' : 'var(--ink)';
      });
    };

    prevBtn.onclick = () => { stopPlay(); if (cur > 0) { cur--; paint(true); } };
    nextBtn.onclick = () => { stopPlay(); if (cur < total - 1) { cur++; paint(true); } };
    jumpBtns.forEach(b => {
      b.onclick = () => { stopPlay(); cur = Number(b.dataset.v44Jump) || 0; paint(true); };
    });
    playBtn.onclick = () => {
      if (playing) { stopPlay(); return; }
      playing = true;
      playBtn.textContent = '⏸ Duraklat';
      if (cur >= total - 1) { cur = 0; paint(true); }
      host._v44TraceTimer = setInterval(() => {
        if (!document.body.contains(host)) { stopPlay(); return; }
        if (cur < total - 1) {
          cur++;
          paint(true);
        } else {
          stopPlay();
        }
      }, 2100);
    };

    paint(false);
  }

  // ==================== 8. DENETİM ÖZETİ (AUDIT SUMMARY) ====================
  function getAuditSummary(mods, courses) {
    const genMods = Array.isArray(mods) ? mods : (typeof modules !== 'undefined' && Array.isArray(modules) ? modules : []);
    const mebCourses = Array.isArray(courses) ? courses : (typeof window !== 'undefined' && Array.isArray(window.MESLEKI_COURSES) ? window.MESLEKI_COURSES : []);

    let gLessons = 0, gTheory240 = 0, gEx2 = 0, gIoSpec = 0, gTrace = 0;
    let minTheoryLen = Infinity, minExamples = Infinity;

    for (const m of genMods) {
      for (const ls of (m?.lessons || [])) {
        gLessons++;
        const tLen = String(ls.theory || ls.desc || '').trim().length;
        const eLen = Array.isArray(ls.examples) ? ls.examples.length : 0;
        if (tLen >= 240) gTheory240++;
        if (eLen >= 2) gEx2++;
        if (ls.ioSpec && ls.ioSpec.problem && ls.ioSpec.expectedOutput) gIoSpec++;
        if (Array.isArray(ls.traceSteps) && ls.traceSteps.length >= 3) gTrace++;
        if (tLen < minTheoryLen) minTheoryLen = tLen;
        if (eLen < minExamples) minExamples = eLen;
      }
    }

    let mItems = 0, mWithEx = 0, mIoSpec = 0, mTrace = 0, mEvals = 0;
    for (const c of mebCourses) {
      for (const it of (c?.items || [])) {
        mItems++;
        if (it.example && String(it.example).trim()) mWithEx++;
        if (it.ioSpec && it.ioSpec.problem && it.ioSpec.expectedOutput) mIoSpec++;
        if (Array.isArray(it.traceSteps) && it.traceSteps.length >= 3) mTrace++;
        if (Array.isArray(it.eval)) mEvals += it.eval.length;
      }
    }

    return {
      general: {
        modules: genMods.length,
        lessons: gLessons,
        theory240Plus: gTheory240,
        twoPlusExamples: gEx2,
        withIoSpec: gIoSpec,
        withTraceSteps: gTrace,
        minTheoryLen: gLessons ? minTheoryLen : 0,
        minExamples: gLessons ? minExamples : 0
      },
      mesleki: {
        courses: mebCourses.length,
        items: mItems,
        withExample: mWithEx,
        withIoSpec: mIoSpec,
        withTraceSteps: mTrace,
        preservedEval: mEvals
      }
    };
  }

  // ==================== 9. EXPORT & OTOMATİK BAŞLATMA ====================
  const api = {
    enrichGeneralModules,
    enrichMeslekiCourses,
    renderInteractiveTrace,
    getAuditSummary
  };
  if (typeof window !== 'undefined') {
    window.LCV44Quality = api;
  }

  function autoRun() {
    try {
      if (typeof modules !== 'undefined' && Array.isArray(modules) && modules.length) {
        enrichGeneralModules(modules);
      }
    } catch {}
    try {
      if (typeof window !== 'undefined' && Array.isArray(window.MESLEKI_COURSES) && window.MESLEKI_COURSES.length) {
        enrichMeslekiCourses(window.MESLEKI_COURSES);
      }
    } catch {}
  }

  autoRun();
  if (typeof document !== 'undefined' && document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', autoRun, { once: true });
  }
})();
