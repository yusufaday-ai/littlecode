/* LittleCode v4.3 — Konuya Özgü Pedagojik Zenginleştirme Modülü (17 Genel Modül / 136 Ders + 13 MEB Dersi / 414 Kazanım)
 * 1) A. Konu Anlatımı: Konuya Özgü Kavram Görseli (SVG) + Derse Özgü Sık Yapılan Hatalar + Alternatif Doğru Çözümler
 * 2) B. Uygulamalı Örnekler: Tıklanabilir Satır Satır Kod Açıklayıcı (tüm modlar)
 * 3) C. Sıra Sizde: Dersin Gerçek Konusuna ve Koduna Özgü Kolay · Orta · İleri Alıştırmalar
 * 4) MEB Mesleki Derslerim: Kazanım Bazlı Kavram Görseli, Sık Hatalar, 3 Adımlı Kontrol Listesi ve Kolay·Orta·İleri Görevler
 */
(function () {
  'use strict';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const mkSvg = (label, body) =>
    '<svg viewBox="0 0 360 110" role="img" aria-label="' + esc(label) + '" style="width:100%;max-width:460px;height:auto;display:block;border-radius:10px">' +
      '<rect x="1" y="1" width="358" height="108" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
      body +
    '</svg>';

  const box = (x, y, w, h, fill, stroke, t1, t2, t1Col = '#0f172a', t2Col = '#475569') => {
    const cx = x + w / 2;
    const subLines = t2 ? String(t2).split('\n') : [];
    const t1Y = subLines.length > 1 ? y + h / 2 - 10 : (subLines.length === 1 ? y + h / 2 - 3 : y + h / 2 + 4);
    const subHtml = subLines.map((ln, li) =>
      '<text x="' + cx + '" y="' + (t1Y + 13 + li * 12) + '" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="9.2" fill="' + t2Col + '">' + ln + '</text>'
    ).join('');
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.6"/>' +
      '<text x="' + cx + '" y="' + t1Y + '" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.8" font-weight="700" fill="' + t1Col + '">' + t1 + '</text>' +
      subHtml;
  };

  const arr = (x1, y1, x2, y2, col = '#64748b') => {
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
    const ux = dx / len, uy = dy / len;
    const px = x2 - ux * 6, py = y2 - uy * 6;
    const nx = -uy * 3.5, ny = ux * 3.5;
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + (x2 - ux * 4).toFixed(1) + '" y2="' + (y2 - uy * 4).toFixed(1) + '" stroke="' + col + '" stroke-width="1.8"/>' +
      '<polygon points="' + x2 + ',' + y2 + ' ' + (px + nx).toFixed(1) + ',' + (py + ny).toFixed(1) + ' ' + (px - nx).toFixed(1) + ',' + (py - ny).toFixed(1) + '" fill="' + col + '"/>';
  };

  // ==================== KAVRAM GÖRSELLERİ (SVG — viewBox 0 0 360 110) ====================
  const SVGS = {
    pyVars: mkSvg('Python değişken belleği ve f-string çıktı akışı',
      box(14, 24, 96, 62, '#eff6ff', '#3b82f6', 'Değişkenler', 'ad="Ada", p=95') +
      arr(110, 55, 134, 55, '#3b82f6') +
      box(134, 24, 98, 62, '#f5f3ff', '#7c3aed', 'İşlem / f-string', 'f"{ad}: {p}"') +
      arr(232, 55, 254, 55, '#7c3aed') +
      box(254, 24, 92, 62, '#ecfdf5', '#10b981', 'print() Çıktı', 'Ada: 95')
    ),
    pyIf: mkSvg('Python if elif else karar dallanma akış şeması',
      '<polygon points="82,22 146,55 82,88 18,55" fill="#fef3c7" stroke="#d97706" stroke-width="1.7"/>' +
      '<text x="82" y="53" text-anchor="middle" font-family="ui-monospace,monospace" font-size="10" font-weight="700" fill="#92400e">notu &gt;= 50</text>' +
      '<text x="82" y="66" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="#b45309">Koşul?</text>' +
      arr(146, 44, 210, 30, '#10b981') +
      '<text x="176" y="30" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#047857">True</text>' +
      box(210, 14, 134, 34, '#ecfdf5', '#10b981', 'if Bloğu (Girintili)', '"Geçti"') +
      arr(146, 66, 210, 80, '#ef4444') +
      '<text x="174" y="88" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#b91c1c">False</text>' +
      box(210, 62, 134, 34, '#fef2f2', '#ef4444', 'elif / else Bloğu', '"Kaldı"')
    ),
    pyLoop: mkSvg('Python for ve while döngü yineleme akışı',
      box(16, 26, 102, 56, '#eef2ff', '#4f46e5', 'Aralık / Koşul', 'range(1, 6)') +
      arr(118, 54, 144, 54, '#4f46e5') +
      box(144, 26, 102, 56, '#ecfdf5', '#0d9488', 'Döngü Gövdesi', 'toplam += i') +
      arr(246, 54, 272, 54, '#0d9488') +
      box(272, 26, 74, 56, '#fef3c7', '#d97706', 'Çıkış', 'break / Son') +
      '<path d="M195 82 C195 100 67 100 67 84" fill="none" stroke="#4f46e5" stroke-width="1.6" stroke-dasharray="4 3"/>' +
      '<polygon points="67,82 63,89 71,89" fill="#4f46e5"/>' +
      '<text x="132" y="102" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9.5" fill="#4338ca">Sonraki adım (i = 1, 2, 3, 4, 5)</text>'
    ),
    pyList: mkSvg('Python liste indeksleme ve append diyagramı',
      '<text x="180" y="20" text-anchor="middle" font-family="ui-monospace,monospace" font-size="10.5" font-weight="700" fill="#1e293b">notlar = [70, 85, 90]  →  .append(95)</text>' +
      box(20, 32, 68, 40, '#eff6ff', '#2563eb', '70', 'indeks [0]') +
      box(98, 32, 68, 40, '#eff6ff', '#2563eb', '85', 'indeks [1]') +
      box(176, 32, 68, 40, '#eff6ff', '#2563eb', '90', 'indeks [2]') +
      arr(244, 52, 268, 52, '#10b981') +
      box(268, 32, 74, 40, '#ecfdf5', '#10b981', '95', '[-1] son') +
      '<text x="180" y="94" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#475569">len(notlar)=4 • sum() • sorted() • Negatif indeks sondan sayar</text>'
    ),
    pyFn: mkSvg('Python def fonksiyon parametre ve return akışı',
      box(14, 28, 92, 54, '#eff6ff', '#2563eb', 'Argümanlar', 'en=6, boy=4') +
      arr(106, 55, 130, 55, '#2563eb') +
      box(130, 20, 108, 70, '#f5f3ff', '#7c3aed', 'def alan(e, b):', 'return e * b') +
      arr(238, 55, 262, 55, '#10b981') +
      box(262, 28, 84, 54, '#ecfdf5', '#10b981', 'Dönen Değer', '24')
    ),
    pyStr: mkSvg('Python metin bölme split ve birleştirme join akışı',
      box(14, 28, 94, 54, '#fff7ed', '#ea580c', 'Metin (str)', '"A,B,C"') +
      arr(108, 55, 132, 55, '#ea580c') +
      box(132, 28, 96, 54, '#eff6ff', '#2563eb', '.split(",")', '[\'A\',\'B\',\'C\']') +
      arr(228, 55, 252, 55, '#2563eb') +
      box(252, 28, 94, 54, '#ecfdf5', '#10b981', '"-".join()', '"A-B-C"')
    ),
    htmlSem: mkSvg('HTML5 anlamsal sayfa iskeleti şeması',
      box(22, 12, 316, 22, '#fff7ed', '#ea580c', '&lt;header&gt; + &lt;nav&gt; (Başlık &amp; Menü)', '') +
      box(22, 39, 204, 38, '#eff6ff', '#2563eb', '&lt;main&gt; → &lt;article&gt;', '&lt;h1&gt; • &lt;p&gt; • &lt;strong&gt;') +
      box(232, 39, 106, 38, '#f5f3ff', '#7c3aed', '&lt;aside&gt;', 'Yan Bilgi') +
      box(22, 82, 316, 20, '#ecfdf5', '#0d9488', '&lt;footer&gt; (Alt Bilgi &amp; Bağlantılar)', '')
    ),
    htmlForm: mkSvg('HTML form doğrulama ve erişilebilir etiket ilişkisi',
      box(16, 22, 102, 66, '#fff7ed', '#ea580c', '&lt;label for&gt;', 'E-posta / Ad') +
      arr(118, 55, 142, 55, '#ea580c') +
      box(142, 22, 102, 66, '#eff6ff', '#2563eb', '&lt;input&gt;', 'required / min') +
      arr(244, 55, 266, 55, '#10b981') +
      box(266, 22, 78, 66, '#ecfdf5', '#10b981', '&lt;button&gt;', 'Gönder ✓')
    ),
    htmlSvg: mkSvg('HTML satır içi SVG viewBox ve ARIA erişilebilirlik',
      box(16, 18, 152, 74, '#eef2ff', '#4f46e5', '&lt;svg viewBox="0 0 160 80"&gt;', '&lt;rect&gt; • &lt;circle&gt; • &lt;text&gt;') +
      arr(168, 55, 194, 55, '#4f46e5') +
      box(194, 18, 150, 74, '#ecfdf5', '#0d9488', 'ARIA Erişilebilirlik', 'aria-label + role="status"')
    ),
    cssLayout: mkSvg('CSS Flexbox ve Grid kapsayıcı yerleşim diyagramı',
      '<rect x="16" y="14" width="218" height="82" rx="9" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="5 3"/>' +
      '<text x="125" y="30" text-anchor="middle" font-family="ui-monospace,monospace" font-size="10" font-weight="700" fill="#1d4ed8">display: flex / grid; gap: 12px</text>' +
      box(26, 38, 58, 48, '#ffffff', '#3b82f6', 'Kart 1', '1fr / flex:1') +
      box(96, 38, 58, 48, '#ffffff', '#3b82f6', 'Kart 2', '1fr / flex:1') +
      box(166, 38, 58, 48, '#ffffff', '#3b82f6', 'Kart 3', '1fr / flex:1') +
      arr(236, 55, 258, 55, '#7c3aed') +
      box(258, 18, 86, 74, '#f5f3ff', '#7c3aed', '@media', '320px Mobil\nTek Sütun')
    ),
    cssAnim: mkSvg('CSS keyframes animasyon ve relative absolute konumlandırma',
      '<rect x="16" y="18" width="144" height="74" rx="9" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>' +
      '<text x="88" y="60" text-anchor="middle" font-family="ui-monospace,monospace" font-size="10" font-weight="700" fill="#1e3a8a">position: relative</text>' +
      '<rect x="108" y="24" width="46" height="20" rx="10" fill="#f97316"/>' +
      '<text x="131" y="37" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="#ffffff">abs ★</text>' +
      arr(160, 55, 184, 55, '#7c3aed') +
      box(184, 18, 160, 74, '#f5f3ff', '#7c3aed', '@keyframes &amp; :hover', '0% → 50% → 100%')
    ),
    cssBox: mkSvg('CSS kutu modeli margin border padding content şeması',
      '<rect x="34" y="10" width="292" height="90" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5" stroke-dasharray="4 3"/>' +
      '<text x="44" y="23" font-family="ui-monospace,monospace" font-size="9.5" font-weight="700" fill="#b45309">margin (dış boşluk)</text>' +
      '<rect x="64" y="27" width="232" height="62" rx="6" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/>' +
      '<text x="74" y="39" font-family="ui-monospace,monospace" font-size="9.5" font-weight="700" fill="#3730a3">border</text>' +
      '<rect x="94" y="42" width="172" height="38" rx="5" fill="#d1fae5" stroke="#059669" stroke-width="1.4"/>' +
      '<text x="102" y="54" font-family="ui-monospace,monospace" font-size="9" font-weight="700" fill="#065f46">padding</text>' +
      '<rect x="138" y="56" width="84" height="19" rx="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>' +
      '<text x="180" y="69" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#0f172a">İçerik</text>'
    ),
    jsCore: mkSvg('JavaScript const let dizi dönüşüm ve console.log akışı',
      box(14, 24, 92, 62, '#fef9c3', '#ca8a04', 'Dizi / Veri', '[60, 80, 95]') +
      arr(106, 55, 128, 55, '#ca8a04') +
      box(128, 24, 108, 62, '#eff6ff', '#2563eb', '.filter / .map', 'x =&gt; x &gt;= 80') +
      arr(236, 55, 258, 55, '#10b981') +
      box(258, 24, 88, 62, '#ecfdf5', '#10b981', 'console.log', '[80, 95]')
    ),
    jsAdv: mkSvg('JavaScript sınıf nesne JSON ve try catch hata yönetimi',
      box(14, 22, 102, 66, '#fef9c3', '#ca8a04', 'try { JSON }', 'JSON.parse()') +
      arr(116, 42, 146, 36, '#10b981') +
      box(146, 14, 98, 38, '#ecfdf5', '#10b981', 'new Class()', 'Set / Map') +
      arr(116, 68, 146, 76, '#ef4444') +
      box(146, 58, 98, 38, '#fef2f2', '#ef4444', 'catch (e)', 'e.message') +
      arr(244, 55, 266, 55, '#4f46e5') +
      box(266, 26, 80, 58, '#eef2ff', '#4f46e5', 'finally', 'Temiz Çıkış')
    ),
    sqlAgg: mkSvg('SQL GROUP BY ve toplama fonksiyonları özetleme şeması',
      box(14, 20, 96, 70, '#eff6ff', '#2563eb', 'Tablo Satırları', '10-A, 10-B...') +
      arr(110, 55, 134, 55, '#2563eb') +
      box(134, 20, 96, 70, '#f5f3ff', '#7c3aed', 'GROUP BY', 'sinif / kulup') +
      arr(230, 55, 254, 55, '#10b981') +
      box(254, 20, 92, 70, '#ecfdf5', '#10b981', 'COUNT / AVG', '10-A: 83.3')
    ),
    sqlCore: mkSvg('SQL sorgu yürütme sırası FROM WHERE ORDER BY LIMIT',
      box(12, 28, 70, 54, '#eff6ff', '#2563eb', 'FROM', 'ogrenciler') +
      arr(82, 55, 96, 55, '#2563eb') +
      box(96, 28, 74, 54, '#fef3c7', '#d97706', 'WHERE', 'notu&gt;=75') +
      arr(170, 55, 184, 55, '#d97706') +
      box(184, 28, 80, 54, '#f5f3ff', '#7c3aed', 'ORDER BY', 'notu DESC') +
      arr(264, 55, 278, 55, '#7c3aed') +
      box(278, 28, 70, 54, '#ecfdf5', '#10b981', 'SELECT', 'LIMIT 3')
    ),
    hwPwm: mkSvg('Arduino ve ESP32 analog ADC okuma ve PWM çıkış sinyali',
      box(12, 24, 86, 62, '#ecfeff', '#0891b2', 'Sensör / Pot', '0-1023 / 4095') +
      arr(98, 55, 118, 55, '#0891b2') +
      box(118, 24, 96, 62, '#eef2ff', '#4f46e5', 'ADC → map()', '0..255 PWM') +
      arr(214, 55, 234, 55, '#4f46e5') +
      '<rect x="234" y="24" width="114" height="62" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.6"/>' +
      '<text x="291" y="42" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#065f46">PWM Kare Dalga</text>' +
      '<polyline points="246,72 246,52 266,52 266,72 284,72 284,52 304,52 304,72 322,72 322,52 336,52" fill="none" stroke="#059669" stroke-width="2.2"/>'
    ),
    hwEsp: mkSvg('ESP32 Wi-Fi istasyon bağlantısı ve IoT sensör telemetri akışı',
      box(14, 24, 96, 62, '#faf5ff', '#9333ea', 'ESP32 (3.3V)', 'GPIO 34 + LED') +
      arr(110, 55, 134, 55, '#9333ea') +
      box(134, 24, 96, 62, '#eff6ff', '#2563eb', 'WIFI_STA', '115200 baud') +
      arr(230, 55, 254, 55, '#0d9488') +
      box(254, 24, 92, 62, '#ecfdf5', '#0d9488', 'IoT / Bulut', 'Eşik &amp; Alarm')
    ),
    hwGpio: mkSvg('Mikrodenetleyici setup loop ve dijital LED devre akışı',
      box(14, 24, 92, 62, '#ecfeff', '#0891b2', 'setup() [1×]', 'pinMode(13)') +
      arr(106, 55, 128, 55, '#0891b2') +
      box(128, 24, 96, 62, '#eef2ff', '#4f46e5', 'loop() [∞]', 'HIGH / LOW') +
      arr(224, 55, 246, 55, '#10b981') +
      box(246, 24, 100, 62, '#fef2f2', '#ef4444', '220Ω → LED', '5V / 3.3V GND')
    ),
    csharpOop: mkSvg('C# OOP Sınıf Nesne ve WinForms Click olay akışı',
      box(14, 20, 96, 70, '#f5f3ff', '#6d28d9', 'class Form1', 'Şablon (OOP)') +
      arr(110, 55, 134, 55, '#6d28d9') +
      box(134, 20, 98, 70, '#eff6ff', '#2563eb', 'Nesne: button1', 'Click += (s,e)') +
      arr(232, 55, 256, 55, '#10b981') +
      box(256, 20, 90, 70, '#ecfdf5', '#10b981', 'label1.Text', 'Arayüz Güncel')
    ),
    csharpParse: mkSvg('C# TextBox metin verisinin int.Parse ile sayısal hesaba dönüşümü',
      box(14, 24, 96, 62, '#fff7ed', '#ea580c', 'textBox1.Text', '"12" (string)') +
      arr(110, 55, 132, 55, '#ea580c') +
      box(132, 24, 102, 62, '#f5f3ff', '#6d28d9', 'int.Parse()', '12 + 18 = 30') +
      arr(234, 55, 256, 55, '#10b981') +
      box(256, 24, 90, 62, '#ecfdf5', '#10b981', 'label1.Text', '"Sonuç: 30"')
    ),
    csharpCheck: mkSvg('C# CheckBox Checked mantıksal durumu ve koşullu etiket akışı',
      box(14, 24, 100, 62, '#eff6ff', '#2563eb', 'checkBox1', '.Checked (bool)') +
      arr(114, 44, 146, 32, '#10b981') +
      box(146, 14, 198, 34, '#ecfdf5', '#10b981', 'true → İşaretli Dalı', 'label1.Text = "Onaylandı"') +
      arr(114, 66, 146, 78, '#ef4444') +
      box(146, 62, 198, 34, '#fef2f2', '#ef4444', 'false → İşaretsiz Dalı', 'label1.Text = "Seçilmedi"')
    ),
    javaOop: mkSvg('Java OOP Sınıf Nesne ve JVM derleme çalışma hattı',
      box(12, 22, 96, 66, '#fff7ed', '#c2410c', 'class Program', '.java Kaynak') +
      arr(108, 55, 130, 55, '#c2410c') +
      box(130, 22, 100, 66, '#eff6ff', '#2563eb', 'javac → JVM', 'int / String') +
      arr(230, 55, 252, 55, '#10b981') +
      box(252, 22, 96, 66, '#ecfdf5', '#10b981', 'Nesne / Çıktı', 'println()')
    ),
    javaFlow: mkSvg('Java if else karar ve for döngü yürütme akışı',
      box(14, 24, 96, 62, '#fff7ed', '#c2410c', 'Başlat', 'int i = 1;') +
      arr(110, 55, 132, 55, '#c2410c') +
      box(132, 24, 102, 62, '#fef3c7', '#d97706', 'Koşul (bool)', 'i &lt;= 5 / if') +
      arr(234, 55, 256, 55, '#10b981') +
      box(256, 24, 90, 62, '#ecfdf5', '#10b981', 'Blok { ... }', 'i++ / Çıktı')
    ),
    kotlinCore: mkSvg('Kotlin val var şablon metin ve fun fonksiyon mimarisi',
      box(14, 22, 98, 66, '#faf5ff', '#9333ea', 'val / var', 'Tip Çıkarımı') +
      arr(112, 55, 134, 55, '#9333ea') +
      box(134, 22, 98, 66, '#eff6ff', '#2563eb', 'fun f(): Int', '1..5 Aralığı') +
      arr(232, 55, 254, 55, '#10b981') +
      box(254, 22, 92, 66, '#ecfdf5', '#10b981', 'Şablon Çıktı', '"Merhaba $ad"')
    ),
    kotlinTree: mkSvg('Kotlin Android Activity ve Composable arayüz ağacı',
      box(114, 10, 132, 26, '#faf5ff', '#9333ea', 'MainActivity / Screen', '') +
      arr(155, 36, 86, 54, '#9333ea') +
      arr(205, 36, 274, 54, '#9333ea') +
      box(20, 54, 132, 42, '#eff6ff', '#2563eb', 'State (val / var)', 'Veri &amp; 1..N Akış') +
      box(208, 54, 132, 42, '#ecfdf5', '#10b981', 'Composable UI', 'Text • Button • List')
    ),
    phpServer: mkSvg('PHP istemci isteği sunucu işleme ve HTML yanıt akışı',
      box(12, 24, 92, 62, '#eff6ff', '#2563eb', 'Tarayıcı', 'HTTP İsteği') +
      arr(104, 55, 126, 55, '#2563eb') +
      box(126, 20, 112, 70, '#eef2ff', '#4f46e5', 'Sunucu (PHP)', '&lt;?php $x; echo ?&gt;') +
      arr(238, 55, 260, 55, '#10b981') +
      box(260, 24, 88, 62, '#ecfdf5', '#10b981', 'HTML Yanıt', 'Kod Gizli Kalır')
    ),
    mobileUi: mkSvg('Mobil uygulama 320px ekran ve alt gezinme bileşen ağacı',
      '<rect x="20" y="10" width="96" height="90" rx="12" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>' +
      '<rect x="28" y="18" width="80" height="14" rx="4" fill="#0891b2"/>' +
      '<rect x="28" y="36" width="80" height="36" rx="5" fill="#ecfeff" stroke="#0891b2" stroke-width="1"/>' +
      '<rect x="28" y="77" width="80" height="15" rx="4" fill="#1e293b"/>' +
      '<text x="68" y="57" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="#0e7490">44px Kart/Btn</text>' +
      '<text x="68" y="87" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="#5eead4">Alt Menü (3-5)</text>' +
      arr(118, 55, 144, 55, '#0891b2') +
      box(144, 16, 200, 34, '#ecfeff', '#0891b2', 'Tek Sütunlu Dokunmatik Akış', 'input[email/search] + &lt;article&gt;') +
      box(144, 58, 200, 36, '#ecfdf5', '#10b981', 'Başparmak Bölgesi (&lt;nav&gt;)', 'Ana Sayfa • Dersler • Profil')
    ),
    aiLlm: mkSvg('Yapay zeka prompt token duygu analizi ve JSON şema hattı',
      box(10, 24, 78, 62, '#f5f3ff', '#7c3aed', 'Prompt', 'Rol + Kısıt') +
      arr(88, 55, 102, 55, '#7c3aed') +
      box(102, 24, 76, 62, '#eff6ff', '#2563eb', 'Token / Metin', 'Duygu &amp; Bağlam') +
      arr(178, 55, 192, 55, '#2563eb') +
      box(192, 24, 76, 62, '#fef3c7', '#d97706', 'Doğrulama', 'Etik &amp; Şema') +
      arr(268, 55, 282, 55, '#10b981') +
      box(282, 24, 68, 62, '#ecfdf5', '#10b981', 'JSON Çıktı', 'Tutarlı')
    ),
    aiMcp: mkSvg('MCP araç izin kapısı Claude Opus film ve oyun orkestrasyon hattı',
      box(10, 24, 78, 62, '#f5f3ff', '#7c3aed', 'Opus Ajan', 'Plan &amp; Kod') +
      arr(88, 55, 102, 55, '#7c3aed') +
      box(102, 24, 80, 62, '#fef3c7', '#d97706', 'MCP Kapısı', 'Onay / İzin') +
      arr(182, 55, 196, 55, '#d97706') +
      box(196, 24, 74, 62, '#eff6ff', '#2563eb', 'Uzman Araç', 'Veo / Canvas') +
      arr(270, 55, 284, 55, '#10b981') +
      box(284, 24, 66, 62, '#ecfdf5', '#10b981', 'Ürün', 'Film / Oyun')
    ),
    aiMl: mkSvg('Makine öğrenmesi veri normalizasyon model ve MAE test hattı',
      box(12, 24, 78, 62, '#eff6ff', '#2563eb', 'Veri Kümesi', '0..1 Ölçek') +
      arr(90, 55, 106, 55, '#2563eb') +
      box(106, 24, 114, 62, '#f5f3ff', '#7c3aed', 'Model / Karar', 'y=ax+b • KNN • Ağaç') +
      arr(220, 55, 236, 55, '#10b981') +
      box(236, 24, 112, 62, '#ecfdf5', '#10b981', 'Hata Ölçümü', 'MAE = |g - t|')
    ),
    drawingOrtho: mkSvg('Teknik resim ortografik ön görünüş ölçülendirme ve çap gösterimi',
      '<rect x="34" y="24" width="136" height="58" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>' +
      '<circle cx="102" cy="53" r="16" fill="#eff6ff" stroke="#0f172a" stroke-width="1.8"/>' +
      '<line x1="76" y1="53" x2="128" y2="53" stroke="#0d9488" stroke-width="1.3" stroke-dasharray="10 3 2 3"/>' +
      '<line x1="102" y1="18" x2="102" y2="88" stroke="#0d9488" stroke-width="1.3" stroke-dasharray="10 3 2 3"/>' +
      '<line x1="34" y1="94" x2="170" y2="94" stroke="#2563eb" stroke-width="1.4"/>' +
      '<text x="102" y="104" text-anchor="middle" font-family="ui-monospace,monospace" font-size="9.5" font-weight="700" fill="#1d4ed8">80 mm</text>' +
      box(196, 18, 150, 74, '#eff6ff', '#475569', 'ISO Ölçü Kuralları', 'Ø Çap • R Yarıçap\nEksen • Et Kalınlığı')
    ),
    fusionCad: mkSvg('Fusion 360 Eskiz Extrude Fillet ve 3B baskı parametrik akışı',
      box(12, 24, 78, 62, '#fff7ed', '#ea580c', '1. Sketch', 'Kapalı 2B') +
      arr(90, 55, 106, 55, '#ea580c') +
      box(106, 24, 78, 62, '#fef3c7', '#d97706', '2. Extrude', 'Kısayol (E)') +
      arr(184, 55, 200, 55, '#d97706') +
      box(200, 24, 70, 62, '#eff6ff', '#2563eb', '3. Fillet', 'Tolerans') +
      arr(270, 55, 286, 55, '#10b981') +
      box(286, 24, 62, 62, '#ecfdf5', '#10b981', '4. .3MF', '3B Baskı')
    ),
    blender3d: mkSvg('Blender 3B Mesh Modifier Principled BSDF ve Render akışı',
      box(12, 24, 78, 62, '#fff7ed', '#ea580c', 'Mesh (Z-Up)', 'G • R • S') +
      arr(90, 55, 106, 55, '#ea580c') +
      box(106, 24, 82, 62, '#f5f3ff', '#7c3aed', 'Modifier', 'Apply Scale') +
      arr(188, 55, 204, 55, '#7c3aed') +
      box(204, 24, 72, 62, '#eff6ff', '#2563eb', 'BSDF', 'Base Color') +
      arr(276, 55, 290, 55, '#10b981') +
      box(290, 24, 58, 62, '#ecfdf5', '#10b981', 'Render', 'Cycles')
    ),
    psLayers: mkSvg('Photoshop katman yığını maske opaklık ve renk harmanlama şeması',
      '<polygon points="48,78 148,78 176,62 76,62" fill="#cbd5e1" stroke="#475569" stroke-width="1.4"/>' +
      '<polygon points="48,58 148,58 176,42 76,42" fill="#93c5fd" fill-opacity="0.72" stroke="#2563eb" stroke-width="1.4"/>' +
      '<polygon points="48,38 148,38 176,22 76,22" fill="#c4b5fd" fill-opacity="0.82" stroke="#7c3aed" stroke-width="1.4"/>' +
      '<text x="112" y="34" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="#4c1d95">Ayar + Maske</text>' +
      '<text x="112" y="54" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="#1e3a8a">Renk (%40)</text>' +
      '<text x="112" y="74" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="#334155">Arka Plan</text>' +
      arr(180, 54, 206, 54, '#2563eb') +
      box(206, 18, 140, 74, '#eff6ff', '#2563eb', 'Yıkıcı Olmayan Akış', 'RGB (Web) • CMYK\n.PSD Kaynak → .WEBP')
    ),
    // MEB Ek Domain SVG'leri
    mebNet: mkSvg('Ağ sistemleri istemci switch router ve güvenli HTTPS sunucu akışı',
      box(10, 26, 74, 58, '#eff6ff', '#2563eb', 'İstemci', '192.168.1.10') +
      arr(84, 55, 98, 55, '#2563eb') +
      box(98, 26, 74, 58, '#ecfdf5', '#0d9488', 'Switch L2', 'VLAN / MAC') +
      arr(172, 55, 186, 55, '#0d9488') +
      box(186, 26, 76, 58, '#f5f3ff', '#7c3aed', 'Router L3', 'CIDR / NAT') +
      arr(262, 55, 276, 55, '#7c3aed') +
      box(276, 26, 74, 58, '#fef3c7', '#d97706', 'Sunucu', 'HTTPS :443')
    ),
    mebHardware: mkSvg('Bilişim teknolojileri CPU RAM depolama ve giriş çıkış veri yolu',
      box(10, 26, 74, 58, '#f1f5f9', '#475569', 'SSD / Disk', 'Kalıcı') +
      arr(84, 55, 98, 55, '#475569') +
      box(98, 26, 72, 58, '#ecfdf5', '#0d9488', 'RAM', 'Geçici') +
      arr(170, 55, 184, 55, '#0d9488') +
      box(184, 22, 82, 66, '#eef2ff', '#4f46e5', 'CPU İşlemci', 'ALU + Kontrol') +
      arr(266, 55, 280, 55, '#2563eb') +
      box(280, 26, 70, 58, '#eff6ff', '#2563eb', 'G/Ç Birim', 'Ekran/Ağ')
    ),
    mebOs: mkSvg('Açık kaynak işletim sistemi çekirdek kabuk ve paket yönetimi',
      box(14, 24, 96, 62, '#fef3c7', '#d97706', 'Linux Çekirdek', 'Donanım/Sürücü') +
      arr(110, 55, 132, 55, '#d97706') +
      box(132, 24, 98, 62, '#eef2ff', '#4f46e5', 'Kabuk (CLI)', 'ls • chmod • ps') +
      arr(230, 55, 252, 55, '#10b981') +
      box(252, 24, 94, 62, '#ecfdf5', '#10b981', 'Paket &amp; İzin', 'apt / sudo rwx')
    ),
    mebDb: mkSvg('İlişkisel veritabanı birincil anahtar yabancı anahtar ve SQL sorgu',
      box(14, 20, 102, 70, '#eff6ff', '#2563eb', 'siniflar', 'PK: id (Benzersiz)') +
      arr(116, 55, 142, 55, '#7c3aed') +
      box(142, 20, 106, 70, '#f5f3ff', '#7c3aed', 'ogrenciler', 'FK: sinif_id → PK') +
      arr(248, 55, 270, 55, '#10b981') +
      box(270, 20, 78, 70, '#ecfdf5', '#10b981', 'SQL', 'SELECT/JOIN')
    ),
    mebEthics: mkSvg('Mesleki gelişim iş güvenliği planlama ve kalite döngüsü',
      box(12, 24, 76, 62, '#fef2f2', '#ef4444', '1. İSG/Etik', 'Güvenlik') +
      arr(88, 55, 102, 55, '#ef4444') +
      box(102, 24, 76, 62, '#eff6ff', '#2563eb', '2. Planla', 'İş Analizi') +
      arr(178, 55, 192, 55, '#2563eb') +
      box(192, 24, 74, 62, '#f5f3ff', '#7c3aed', '3. Uygula', 'Ekip &amp; Kod') +
      arr(266, 55, 280, 55, '#10b981') +
      box(280, 24, 70, 62, '#ecfdf5', '#10b981', '4. Belgele', 'Kalite ✓')
    ),
    mebSocial: mkSvg('Sosyal medya strateji içerik KPI analitik ve optimizasyon döngüsü',
      box(12, 24, 76, 62, '#fff1f2', '#e11d48', 'Hedef Kitle', 'Persona') +
      arr(88, 55, 102, 55, '#e11d48') +
      box(102, 24, 76, 62, '#fff7ed', '#ea580c', 'İçerik', 'SEO &amp; Telif') +
      arr(178, 55, 192, 55, '#ea580c') +
      box(192, 24, 76, 62, '#eff6ff', '#2563eb', 'Analitik', 'CTR / ER %') +
      arr(268, 55, 282, 55, '#10b981') +
      box(282, 24, 68, 62, '#ecfdf5', '#10b981', 'İyileştir', 'A/B Test')
    )
  };

  // ==================== KONUYA ÖZGÜ BİLGİ BANKASI (TÜM 17 MODÜL / 136 DERS) ====================
  const TOPIC_BANK = [
    // --- 1. PYTHON (13 Ders) ---
    {
      mod: 'python',
      re: /python.*(değişken|print|giriş|yazdır|veri|f-string|aritmetik|mod)/i,
      visualSvg: SVGS.pyVars,
      mistakes: [
        'print() içinde metni tırnak ("...") içine almamak veya Print() şeklinde büyük harfle yazmak.',
        'Değişken adında boşluk bırakmak veya sayı ile başlatmak (ör. 1not yerine not_1 yazılmalı); / ile // (tam bölme) ve % (kalan) farkını karıştırmak.'
      ],
      alternatives: [
        'print("Not:", puan) yerine f-string ile print(f"Not: {puan}") yazmak da aynı sonucu üretir.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Kendi Profil Çıktın', desc: 'ad ve sinif değişkenlerini tanımlayıp tek satırda f-string ile yazdır.' },
        { lvl: 'Orta', title: 'Çoklu Değer ve Biçimlendirme', desc: 'Üç sınav notunu değişkenlerde tutup ortalamasını round(..., 1) ile yazdır.' },
        { lvl: 'İleri', title: 'Biçimli Rapor Satırı', desc: 'print(..., sep=" | ") parametresiyle öğrenci özet kartını tek print çağrısında üret.' }
      ]
    },
    {
      mod: 'python',
      re: /python.*(koşul|if|elif|karar)/i,
      visualSvg: SVGS.pyIf,
      mistakes: [
        'if koşulunun sonuna iki nokta (:) koymamak veya alt satırları girintilememek.',
        'Eşitlik kontrolünde "==" yerine atama operatörü "=" yazmak; sınır değerini (>= ile >) karıştırmak.'
      ],
      alternatives: [
        'İç içe if-else yerine düz if / elif / else zinciri veya kısa üçlü ifade ("Geçti" if notu >= 50 else "Kaldı") kullanılabilir.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Sınır Değeri Kontrolü', desc: 'Notu 50 yapıp >= 50 koşulunun tam sınırda doğru dalı seçtiğini doğrula.' },
        { lvl: 'Orta', title: '4 Kademeli Harf Notu', desc: '85+, 70+, 50+ ve 50 altı için if / elif / else zinciri kur.' },
        { lvl: 'İleri', title: 'Bileşik Mantıksal Koşul', desc: 'Hem notu >= 50 hem devamsizlik <= 10 şartını "and" ile tek koşulda denetle.' }
      ]
    },
    {
      mod: 'python',
      re: /python.*(döngü|for|while|range|break|continue|çarpım)/i,
      visualSvg: SVGS.pyLoop,
      mistakes: [
        'range(1, 10) ifadesinin 10’u dahil ettiğini sanmak (10 dahil olsun istiyorsan range(1, 11) yaz).',
        'while döngüsünde sayaç değişkenini artırmayı (sayac += 1) unutarak sonsuz döngü oluşturmak.'
      ],
      alternatives: [
        'Toplam hesaplamada klasik for döngüsü yerine sum(range(1, n + 1)) veya [i for i in range(...)] liste üreteci de geçerlidir.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Üst Sınır Deneyi', desc: 'range(1, 6) döngüsünü değiştirip 1’den 10’a (10 dahil) sayıları yazdır.' },
        { lvl: 'Orta', title: 'Çift Sayı Biriktirme', desc: 'Adım parametresi (range(2, 21, 2)) kullanarak 1–20 arası çift sayıların toplamını bul.' },
        { lvl: 'İleri', title: 'Koşullu break Kontrolü', desc: 'Toplam 30’u aştığı anda döngüyü break ile durdurup kaçıncı adımda durduğunu yazdır.' }
      ]
    },
    {
      mod: 'python',
      re: /python.*(liste|dizi|append|koleksiyon|sırala|sorted|negatif)/i,
      visualSvg: SVGS.pyList,
      mistakes: [
        'Listenin ilk elemanının 1 değil 0 indeksinde olduğunu unutmak (liste[0] ilk elemandır).',
        'Liste uzunluğuna eşit indekse erişmeye çalışmak (IndexError: liste[len(liste)] yerine liste[-1] kullan).'
      ],
      alternatives: [
        'Döngüyle en büyük/toplam bulmak yerine yerleşik max(liste), min(liste), sum(liste) ve sorted(liste) fonksiyonları kullanılabilir.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Eleman Ekle ve Say', desc: 'Listeye .append() ile yeni bir öğe ekleyip len() ile güncel uzunluğu yazdır.' },
        { lvl: 'Orta', title: 'Eşik Üstü Filtreleme', desc: 'Listedeki 80 ve üzeri notları yeni bir listeye toplayıp ortalamasını hesapla.' },
        { lvl: 'İleri', title: 'Sıralı Uç Değerler', desc: 'sorted(notlar) ile en düşük ([0]), en yüksek ([-1]) ve ikinci en yüksek ([-2]) puanı yazdır.' }
      ]
    },
    {
      mod: 'python',
      re: /python.*(fonksiyon|def|return)/i,
      visualSvg: SVGS.pyFn,
      mistakes: [
        'Fonksiyon içinde sonucu return ile döndürmek yerine yalnızca print() yazıp dışarıda None almak.',
        'Fonksiyonu tanımlamadan önceki satırda çağırmak veya parametre sayısını eksik göndermek.'
      ],
      alternatives: [
        'Varsayılan parametre (def kdv(fiyat, oran=0.20):) kullanarak hem tek hem çift argümanla çalışan esnek fonksiyonlar yazabilirsin.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'İkinci Çağrı Testi', desc: 'Tanımladığın fonksiyonu iki farklı argümanla çağırıp sonuçlarını yazdır.' },
        { lvl: 'Orta', title: 'Varsayılan Parametre', desc: 'Fonksiyona varsayılan değer alan ikinci bir parametre ekleyip iki şekilde test et.' },
        { lvl: 'İleri', title: 'Fonksiyon İçinden Fonksiyon', desc: 'İki yardımcı fonksiyon yazıp birinin return çıktısını diğerine girdi olarak aktar.' }
      ]
    },
    {
      mod: 'python',
      re: /python.*(metin|string|split|join|biçim|upper)/i,
      visualSvg: SVGS.pyStr,
      mistakes: [
        'metin.upper() veya metin.replace(...) metodunun orijinal değişkeni yerinde değiştirdiğini sanmak (sonuç yeni değişkene atanmalı).',
        'join() çağrısında ayırıcı ile listeyi ters yazmak: liste.join("-") hatalıdır, "-".join(liste) doğrudur.'
      ],
      alternatives: [
        'Harf saymada döngü kurmak yerine metin.count("a") veya parçalama sonrası .strip() ile boşluk temizliği yapılabilir.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Büyük Harf ve Uzunluk', desc: 'Bir okul adını .upper() ile büyütüp len() ile karakter sayısını yazdır.' },
        { lvl: 'Orta', title: 'CSV Parçalama', desc: 'Virgülle ayrılmış 4 ders adını .split(",") ile bölüp " | ".join(...) ile yeniden birleştir.' },
        { lvl: 'İleri', title: 'Temiz E-posta Denetimi', desc: 'Metni .strip().lower() ile normalize edip "@" ve "." varlığını in operatörüyle doğrula.' }
      ]
    },
    {
      mod: 'python',
      re: /python/i,
      visualSvg: SVGS.pyVars,
      mistakes: [
        'Girintileme (4 boşluk) tutarsızlığı yaparak IndentationError hatası almak.',
        'Metin ile sayıyı dönüştürmeden + ile birleştirmeye çalışmak (f-string veya str() kullan).'
      ],
      alternatives: [
        'Birden fazla çıktıyı ayrı print satırları yerine tek f-string şablonuyla düzenli biçimde yazdırabilirsin.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Değer Güncelleme', desc: 'Örnek koddaki girdileri kendi değerlerinle değiştirip sonucu gözlemle.' },
        { lvl: 'Orta', title: 'Koşullu Çıktı', desc: 'Hesaplanan sonuca göre ekrana açıklayıcı durum etiketi yazdır.' },
        { lvl: 'İleri', title: 'Fonksiyonlaştırma', desc: 'Çözümü tekrar kullanılabilir bir def fonksiyonuna dönüştürüp 2 farklı girdiyle test et.' }
      ]
    },

    // --- 2. HTML (12 Ders) ---
    {
      mod: 'html',
      re: /html.*(svg|vektör|aria|klavye\s*dostu)/i,
      visualSvg: SVGS.htmlSvg,
      mistakes: [
        'Yalnızca simge (🔔, ★) içeren <button> elemanına aria-label eklemeyi unutmak ve tıklanabilir işlevde <button> yerine <div> kullanmak.',
        '<svg> içinde viewBox özniteliğini tanımlamamak veya grafik öğelerini viewBox sınırlarının dışına çizmek.'
      ],
      alternatives: [
        'Önemli dinamik bildirimlerde role="status" veya aria-live="polite" kullanarak ekran okuyucuların değişikliği otomatik duyurmasını sağlayabilirsin.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Erişilebilir SVG Rozeti', desc: 'viewBox="0 0 160 80" içinde role="img" ve aria-label taşıyan bir <rect> + <text> rozeti çiz.' },
        { lvl: 'Orta', title: 'Klavye Dostu Menü', desc: '<nav aria-label="Ana menü"> içine 3 bağlantı ve aria-label etiketli bir simge <button> ekle.' },
        { lvl: 'İleri', title: 'Canlı Durum ve Açıklama', desc: 'aria-describedby bağlantılı bir form alanı ve role="status" geri bildirim kutusu kur.' }
      ]
    },
    {
      mod: 'html',
      re: /html.*(liste|bağlantı|link|görsel|img|tablo|form|doğrulama|validation)/i,
      visualSvg: SVGS.htmlForm,
      mistakes: [
        '<img> etiketinde erişilebilirlik için zorunlu alt="..." açıklamasını boş bırakmak.',
        '<ul> veya <ol> dışına doğrudan <li> yazmak ya da <a href="..."> yerine src="..." yazmak.'
      ],
      alternatives: [
        'Form alanlarında <label for="id"> kullanarak etikete tıklandığında ilgili giriş kutusuna odaklanılmasını sağlayabilirsin.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Yeni Öğe Ekleme', desc: 'Mevcut liste/tablo/form yapısına anlamlı bir satır veya madde daha ekle.' },
        { lvl: 'Orta', title: 'Erişilebilirlik Denetimi', desc: 'Tüm görsellere açıklayıcı alt, bağlantılara net metin, girdilere <label> bağla.' },
        { lvl: 'İleri', title: 'İç İçe Yapı Kurma', desc: 'Başlık + liste + doğrulamalı form düğmesi içeren mini bir okul etkinlik bileşeni oluştur.' }
      ]
    },
    {
      mod: 'html',
      re: /html/i,
      visualSvg: SVGS.htmlSem,
      mistakes: [
        'Açılan <h1> veya <p> etiketini kapatmayı (</h1>, </p>) unutarak sonraki öğelerin stilini bozmak.',
        'Görsel boyutu büyütmek için birden fazla alakasız <h1> kullanmak yerine h1 → h2 → h3 hiyerarşisini korumamak.'
      ],
      alternatives: [
        'Vurgu için <b> yerine anlamsal <strong>, italik vurgu için <i> yerine <em>; açılır kutu için JS yerine yerleşik <details>/<summary> kullanabilirsin.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Başlık Hiyerarşisi', desc: 'Sayfaya bir <h2> alt başlık ve <strong> vurgulu yeni bir <p> paragraf ekle.' },
        { lvl: 'Orta', title: 'Anlamsal Bölümleme', desc: 'İçeriği <header>, <main> ve <footer> anlamsal kapsayıcılarına ayır.' },
        { lvl: 'İleri', title: 'Erişilebilir Kart Yapısı', desc: '<article> içinde başlık, <details> SSS kutusu ve <progress> ilerleme çubuğu kur.' }
      ]
    },

    // --- 3. CSS (11 Ders) ---
    {
      mod: 'css',
      re: /css.*(animasyon|keyframes|hover|geçiş|transition|position|konum)/i,
      visualSvg: SVGS.cssAnim,
      mistakes: [
        'position: absolute kullanırken üst kapsayıcıya position: relative vermeyi unutarak öğenin tüm sayfaya göre kaymasına yol açmak.',
        '@keyframes tanımlayıp elemana animation: ad süre; özelliğini bağlamayı unutmak veya ::after içinde content:"" yazmamak.'
      ],
      alternatives: [
        'Animasyonlarda top/left yerine GPU hızlandırmalı transform ve opacity kullanmak çok daha akıcı performans verir.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Yumuşak Hover Efekti', desc: '.kart için transition tanımlayıp :hover durumunda transform: translateY(-4px) uygula.' },
        { lvl: 'Orta', title: 'Köşe Rozeti', desc: '.kart { position: relative; } ve .kart::after { position: absolute; top: 8px; right: 8px; } ile rozet yerleştir.' },
        { lvl: 'İleri', title: 'Sürekli @keyframes Döngüsü', desc: '0%, 50%, 100% adımlı renk/ölçek animasyonu kur ve alternate ile ileri-geri oynat.' }
      ]
    },
    {
      mod: 'css',
      re: /css.*(flex|grid|yerleşim|hizala|duyarlı|responsive|media)/i,
      visualSvg: SVGS.cssLayout,
      mistakes: [
        'display: flex veya display: grid kuralını çocuk öğelere değil, kapsayıcı (ebeveyn) öğeye vermeyi unutmak.',
        'Sabit px genişlik verip 320px telefon görünümünde yatay taşmaya sebep olmak.'
      ],
      alternatives: [
        'Tek boyutlu hizalamada Flexbox (gap + justify-content), iki boyutlu kart ızgarasında grid-template-columns: repeat(auto-fit, minmax(...)) kullanabilirsin.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Boşluk ve Hizalama', desc: 'gap değerini 16px yapıp öğeleri yatayda ortala ve ▯ telefon görünümünde test et.' },
        { lvl: 'Orta', title: 'Esnek Satır Sarma', desc: 'flex-wrap: wrap veya auto-fit Grid ekleyerek dar ekranda kartların alta geçmesini sağla.' },
        { lvl: 'İleri', title: 'Kırılım Noktası Tasarımı', desc: '@media (max-width: 600px) ile mobilde tek sütun, masaüstünde 3 sütun taşmasız düzen kur.' }
      ]
    },
    {
      mod: 'css',
      re: /css/i,
      visualSvg: SVGS.cssBox,
      mistakes: [
        'CSS özellik satırının sonuna noktalı virgül (;) koymamak veya sınıf seçicisinde baştaki noktayı (.) unutmak.',
        'padding (iç boşluk) ile margin (dış boşluk) etkisini karıştırmak veya CSS değişkeninde -- ön ekini unutmak.'
      ],
      alternatives: [
        'Renklerde düz renk adı yerine HEX (#6845e5), rgb(), hsl() veya :root içindeki var(--vurgu) değişkenleri aynı şekilde geçerlidir.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Renk ve Köşe Stili', desc: '.kart arka plan rengini ve border-radius değerini değiştirip kontrastı koru.' },
        { lvl: 'Orta', title: 'Kutu Modeli Dengesi', desc: 'padding, border ve box-shadow ekleyerek kart derinliğini artır.' },
        { lvl: 'İleri', title: 'Değişkenli Tema Kartı', desc: ':root içinde --yuzey ve --metin değişkenleriyle hem açık hem koyu tema dostu kart stili yaz.' }
      ]
    },

    // --- 4. SQL (9 Ders) ---
    {
      mod: 'sql',
      re: /sql.*(group|avg|count|sum|min|max|toplama|özet|between)/i,
      visualSvg: SVGS.sqlAgg,
      mistakes: [
        'GROUP BY kullanırken SELECT listesindeki gruplanmamış sütunu GROUP BY içine eklemeyi unutmak.',
        'WHERE ile toplama fonksiyonunu (AVG/COUNT) filtrelemeye çalışmak veya BETWEEN yazarken büyük değeri önce yazmak.'
      ],
      alternatives: [
        'COUNT(*) tüm satırları sayar; BETWEEN 70 AND 90 ifadesi notu >= 70 AND notu <= 90 ile aynı sonucu döndürür.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Sınıf Bazlı Sayım', desc: 'SELECT sinif, COUNT(*) FROM ogrenciler GROUP BY sinif sorgusunu çalıştır.' },
        { lvl: 'Orta', title: 'Kulüp Ortalaması', desc: 'Her kulübün ortalama ve en yüksek notunu (AVG, MAX) aynı sorguda listele.' },
        { lvl: 'İleri', title: 'Filtreli Grup Özeti', desc: 'WHERE notu BETWEEN 65 AND 95 ile aralığı süzüp kulüplere göre ortalama notu hesapla.' }
      ]
    },
    {
      mod: 'sql',
      re: /sql/i,
      visualSvg: SVGS.sqlCore,
      mistakes: [
        'Sorgu sırasını karıştırmak — doğru sıra her zaman: SELECT → FROM → WHERE → GROUP BY → ORDER BY → LIMIT.',
        'Metin filtrelerinde (ör. sinif = \'10-A\') tek tırnak kullanmayı unutmak.'
      ],
      alternatives: [
        'Aralık filtresinde notu >= 70 AND notu <= 90 yerine notu BETWEEN 70 AND 90, tekrar temizlemede SELECT DISTINCT kullanabilirsin.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Sütun Seçimi', desc: 'ogrenciler tablosundan yalnızca ad ve kulup sütunlarını listele.' },
        { lvl: 'Orta', title: 'Koşullu Sıralama', desc: 'WHERE notu >= 75 koşulunu ekleyip ORDER BY notu DESC ile büyükten küçüğe sırala.' },
        { lvl: 'İleri', title: 'Çoklu Koşul & Sınır', desc: 'AND/OR veya LIKE \'A%\' filtresi ile en yüksek 3 kaydı (LIMIT 3) getir.' }
      ]
    },

    // --- 5 & 6. ARDUINO (8 Ders) & ESP32 (7 Ders) ---
    {
      mods: ['arduino', 'esp'],
      re: /(arduino|esp).*(pwm|analog|potansiyometre|adc|sensör)/i,
      visualSvg: SVGS.hwPwm,
      mistakes: [
        'ESP32 ADC (0–4095, 12-bit) ile Arduino UNO ADC (0–1023, 10-bit) aralığını karıştırmak.',
        'PWM çıkışını (analogWrite / ledcWrite) 0–255 aralığı dışına taşırmak veya UNO’da PWM desteklemeyen 13. pini seçmek.'
      ],
      alternatives: [
        'Sensör değerini PWM aralığına çevirmek için map(deger, 0, 1023, 0, 255) fonksiyonu doğrudan bölme (deger / 4) yerine kullanılabilir.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Seri Monitörde Oku', desc: 'Sensör değerini Serial.println(...) ile yazdırıp sürgüyü değiştirerek gözlemle.' },
        { lvl: 'Orta', title: 'Eşik Kontrollü Uyarı', desc: 'Sensör değeri yarı eşiği geçtiğinde LED pinini HIGH, altında LOW yap.' },
        { lvl: 'İleri', title: 'Orantılı Parlaklık', desc: 'Okunan analog değeri map() ile 0–255 aralığına ölçekleyip PWM çıkışına aktar.' }
      ]
    },
    {
      mod: 'esp',
      re: /esp.*(wi-fi|wifi|iot|sera|115200)/i,
      visualSvg: SVGS.hwEsp,
      mistakes: [
        'ESP32’de 3.3V lojik gerilimi unutup 5V sensörü doğrudan GPIO pinine bağlamak veya yalnızca giriş olan GPIO 34–39 pinlerine LED çıkışı vermek.',
        'Seri monitör hızını 9600 bırakıp ESP32’nin 115200 baud çıktısını bozuk karakter olarak okumak.'
      ],
      alternatives: [
        'Pille çalışan IoT düğümlerinde sürekli loop() yerine Deep Sleep ile periyodik ölçüm yapmak enerji tüketimini dramatik biçimde düşürür.'
      ],
      drills: [
        { lvl: 'Kolay', title: '115200 Baud Tanılama', desc: 'Serial.begin(115200) başlatıp cihaz kimliği ve çalışma modunu yazdır.' },
        { lvl: 'Orta', title: 'İstasyon Bağlantısı', desc: 'WiFi.mode(WIFI_STA) ayarlayıp kendi test SSID adınla bağlantı komutunu kur.' },
        { lvl: 'İleri', title: 'Akıllı Eşik Alarmı', desc: 'Wi-Fi hazır mesajı sonrası GPIO 2 uyarı LED’ini HIGH yapıp alarm logu üret.' }
      ]
    },
    {
      mods: ['arduino', 'esp'],
      re: /(arduino|esp)/i,
      visualSvg: SVGS.hwGpio,
      mistakes: [
        'setup() içinde pinMode(pin, OUTPUT) tanımlamadan digitalWrite() çağırmak.',
        'Komut sonunda noktalı virgül (;) unutmak veya digitalwrite şeklinde küçük harfle yazmak.'
      ],
      alternatives: [
        'Sabit pin numarasını her satırda tekrarlamak yerine const int LED_PIN = 13; tanımlamak ve çoklu pinde for döngüsüyle pinMode kurmak bakımı kolaylaştırır.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Süre Değişimi', desc: 'delay(...) süresini değiştirerek LED yanıp sönme ritmini hızlandır.' },
        { lvl: 'Orta', title: 'Seri Durum Bildirimi', desc: 'LED açıldığında ve kapandığında Serial.println() ile durum mesajı yazdır.' },
        { lvl: 'İleri', title: 'Ardışık Faz Sırası', desc: 'Trafik lambası veya SOS uyarı deseni için ardışık HIGH/LOW zamanlaması kur.' }
      ]
    },

    // --- 7. JAVASCRIPT (12 Ders) ---
    {
      mod: 'js',
      re: /js.*(try|catch|hata|class|sınıf|nesne|set|map|json)/i,
      visualSvg: SVGS.jsAdv,
      mistakes: [
        'JSON.parse() içine tek tırnaklı veya sonda fazladan virgüllü geçersiz JSON verip try/catch olmadan çökmesine yol açmak.',
        'Sınıftan nesne üretirken new anahtar kelimesini unutmak veya constructor içinde this.ozellik atamasını atlamak.'
      ],
      alternatives: [
        'Dizideki tekrarları döngüyle ayıklamak yerine [...new Set(dizi)] kullanmak tek satırda ve daha hızlı sonuç verir.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Set ile Tekilleştirme', desc: 'Tekrarlı bir etiket dizisini new Set(...) ile temizleyip benzersiz eleman sayısını yazdır.' },
        { lvl: 'Orta', title: 'Güvenli JSON Ayrıştırma', desc: 'try/catch içinde JSON.parse() çağırıp bozuk girdi geldiğinde açıklayıcı hata mesajı bas.' },
        { lvl: 'İleri', title: 'Metotlu Sınıf Tasarımı', desc: 'constructor ve durum() metodu olan bir sınıf tanımlayıp new ile 2 farklı nesne üret.' }
      ]
    },
    {
      mod: 'js',
      re: /\bjs\b|javascript/i,
      visualSvg: SVGS.jsCore,
      mistakes: [
        'const ile tanımlanan bir sabite tekrar atama yapmaya çalışmak (değişecek değerler için let kullan).',
        'Karşılaştırmada tür dönüşümü yapan == yerine katı eşitlik === kullanmamak veya süslü parantez { } eşleşmesini kaçırmak.'
      ],
      alternatives: [
        'Diziler üzerinde döngü kurarken klasik for yerine .map(), .filter() ve .reduce() yöntemleri de geçerli çözümlerdir.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Değişken & Konsol', desc: 'İki değişken tanımlayıp sonucu şablon metin (`Sonuç: ${x}`) ile console.log() yap.' },
        { lvl: 'Orta', title: 'Dizi İşleme', desc: 'Bir sayı dizisinden .filter() ile eşik üstü elemanları seçip konsola yazdır.' },
        { lvl: 'İleri', title: 'Yeniden Kullanılabilir Fonksiyon', desc: 'Ok fonksiyonu (=>) ile parametreli hesaplama fonksiyonu yazıp 2 farklı veriyle test et.' }
      ]
    },

    // --- 8. C# FORMLAR (6 Ders) ---
    {
      mod: 'csharp',
      re: /csharp.*(parse|sayısal|hesap|dört\s*işlem)/i,
      visualSvg: SVGS.csharpParse,
      mistakes: [
        'textBox1.Text ile textBox2.Text değerlerini int.Parse() ile dönüştürmeden + ile toplayıp "12" + "18" = "1218" gibi metin birleştirme hatası yapmak.',
        'Metinle sayıyı birleştirirken parantez kullanmayıp "Toplam: " + int.Parse(textBox1.Text) + int.Parse(textBox2.Text) şeklinde yine metin birleştirme üretmek.'
      ],
      alternatives: [
        'Hatalı harf girişine karşı int.Parse() yerine int.TryParse(textBox1.Text, out int sayi) veya Convert.ToInt32() kullanmak daha güvenlidir.',
        'Ondalıklı tutar ve ortalama hesaplarında int.Parse() yerine double.Parse() veya decimal.Parse() tercih edilir.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Toplama ve Parantez Kontrolü', desc: 'int.Parse(textBox1.Text) + int.Parse(textBox2.Text) işlemini parantez içine alıp "Toplam: " ön ekiyle label1’de göster.' },
        { lvl: 'Orta', title: 'Dört İşlem Dönüşümü', desc: 'İki TextBox değerinin farkını (-) veya çarpımını (*) hesaplayıp sonucu label1.Text üzerinde doğrula.' },
        { lvl: 'İleri', title: 'Alan ve Çevre Hesaplayıcı', desc: 'textBox1 (en) ve textBox2 (boy) değerlerini int.Parse() ile çevirip dikdörtgen alanını hesaplayan buton olayını kur.' }
      ]
    },
    {
      mod: 'csharp',
      re: /csharp.*(checkbox|onay|seçim)/i,
      visualSvg: SVGS.csharpCheck,
      mistakes: [
        'CheckBox işaret durumunu checkBox1.Text ile kontrol etmeye çalışmak (doğrusu true/false bool döndüren checkBox1.Checked özelliğidir).',
        'Onay kutusunun yanındaki açıklama metnini (checkBox1.Text) boş bırakmak veya işaretli/işaretsiz iki dalın metinlerini ters yazmak.'
      ],
      alternatives: [
        'İki seçenekli durumlarda uzun if/else yerine kısa üçlü operatör (checkBox1.Checked ? "Onaylandı" : "Seçilmedi") yazılabilir.',
        'Birden fazla seçenekten yalnızca tek bir tercih yapılacaksa CheckBox yerine RadioButton denetimi kullanılmalıdır.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Onay Etiketi Özelleştirme', desc: 'checkBox1.Text açıklamasını kendi formuna göre değiştirip işaretli ve işaretsiz iki durumda label1.Text çıktısını test et.' },
        { lvl: 'Orta', title: 'Abonelik Durum Kontrolü', desc: 'checkBox1.Checked true ise "Abone Olundu", false ise "Seçilmedi" mesajını üreten Click olayını yaz.' },
        { lvl: 'İleri', title: 'Koyu Tema / Bildirim Tercihi', desc: 'checkBox1.Text için "Bildirimleri aç" ayarlayıp işaret durumuna göre kullanıcıya net durum geri bildirimi ver.' }
      ]
    },
    {
      mod: 'csharp',
      re: /csharp|c#\s*form/i,
      visualSvg: SVGS.csharpOop,
      mistakes: [
        'C# büyük/küçük harf duyarlılığını unutup label1.text veya button1.click yazmak (doğrusu .Text ve .Click) ya da satır sonuna ; koymamak.',
        'Olay dinleyicisi bağlarken += yerine = yazmaya çalışmak veya metin birleştirirken boşluk eklemeyi unutmak ("Merhaba" + ad → "MerhabaAda").'
      ],
      alternatives: [
        'Metin birleştirmede "Merhaba " + textBox1.Text yerine C# metin interpolasyonu ($"Merhaba {textBox1.Text}") daha temiz okunabilirlik sunar.',
        'Gerçek WinForms projelerinde denetim adlarını lblDurum, txtAd, btnGiris gibi anlamlı ön eklerle adlandırmak bakımı kolaylaştırır.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Denetim Metinlerini Güncelle', desc: 'label1.Text ve button1.Text metinlerini kendi uygulama başlığına göre özelleştir.' },
        { lvl: 'Orta', title: 'Tıklama Olayı (Click)', desc: 'button1.Click += (s,e) => { ... }; içinde textBox1.Text değerini alıp kişisel karşılama yaz.' },
        { lvl: 'İleri', title: 'İki Adımlı Durum Paneli', desc: 'Başlangıçta yönlendirici mesaj gösteren, tıklanınca kullanıcı adıyla onay veren tam form akışı kur.' }
      ]
    },

    // --- 9. JAVA (7 Ders) ---
    {
      mod: 'java',
      re: /java.*(if|else|karar|döngü|for|ortalama|indirim)/i,
      visualSvg: SVGS.javaFlow,
      mistakes: [
        'if (notu >= 50); şeklinde koşul parantezinin sonuna yanlışlıkla noktalı virgül koyarak koşul bloğunu bozmak.',
        'Tam sayı bölmesinde kesir kaybını (7 / 2 = 3) ve işlem önceliğini unutmak ((n1 + n2 + n3) / 3 yerine n1 + n2 + n3 / 3 yazmak).'
      ],
      alternatives: [
        'Çoklu eşitlik dallanmalarında uzun if / else if zinciri yerine modern Java switch ifadesi kullanılabilir.',
        'İki dallı sabit kurallarda üçlü operatör (sepet >= 200 ? sepet - 30 : sepet) kısa ve okunaklıdır.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Sınır Değeri Testi', desc: 'Koşul değişkenini tam eşik değerine (50 veya 200) eşitleyip >= operatörünün doğru dalı seçtiğini doğrula.' },
        { lvl: 'Orta', title: 'Birikimli Toplam Döngüsü', desc: 'for (int i = 1; i <= 10; i++) ile yalnızca çift sayıların toplamını hesaplayıp println() yap.' },
        { lvl: 'İleri', title: 'Ortalama + İndirim Kararı', desc: 'Üç sınav ortalamasını hesaplayıp 85+ "Takdir", 70+ "Teşekkür", 50+ "Geçti" yazdıran Java bloğu yaz.' }
      ]
    },
    {
      mod: 'java',
      re: /java/i,
      visualSvg: SVGS.javaOop,
      mistakes: [
        'System.out.println ve String kelimelerinin baş harfini küçük (system, string) yazmak veya metinlerde çift tırnak yerine tek tırnak (\'...\') kullanmak.',
        'İki String nesnesinin içeriğini == ile karşılaştırmaya çalışmak (Java’da içerik karşılaştırması için .equals() kullanılır).'
      ],
      alternatives: [
        'Ondalıklı sonuç gereken bölmelerde int yerine double veri tipi (ör. 5.0 / 2) kullanmak hassasiyeti korur.',
        'Çok parçalı metin çıktılarında + birleştirme yerine System.out.printf("%s: %d%n", ad, puan) biçimlendirmesi tercih edilebilir.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Tip ve Çıktı Tanımla', desc: 'Bir String ad ve bir int yas tanımlayıp System.out.println() ile tek satırda yazdır.' },
        { lvl: 'Orta', title: 'double ile KDV Hesabı', desc: 'double fiyat ve double kdvOrani değişkenleriyle KDV dahil tutarı hesaplayıp yazdır.' },
        { lvl: 'İleri', title: 'Öğrenci Bilgi Kartı', desc: 'Ad, ders, iki not ve ortalamayı tip güvenli değişkenlerle hesaplayıp biçimli raporla.' }
      ]
    },

    // --- 10. KOTLIN (7 Ders) ---
    {
      mod: 'kotlin',
      re: /kotlin.*(aralık|range|döngü|for|bonus|if|else)/i,
      visualSvg: SVGS.kotlinCore,
      mistakes: [
        'Kotlin’deki 1..5 aralığının son değeri (5’i) dahil ettiğini unutup Python’daki range(1, 5) gibi 4’te bittiğini sanmak.',
        'Döngü içinde güncellenecek toplam/sayaç değişkenini var yerine val ile tanımlayıp yeniden atama hatası almak.'
      ],
      alternatives: [
        'Son sayıyı hariç tutmak için 1 until 5 (veya modern 1..<5), geri saymak için 5 downTo 1 step 2 kullanılabilir.',
        'Klasik döngü yerine fonksiyonel (1..10).filter { it % 2 == 0 }.sum() zinciri de geçerli ve idiomatiktir.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Aralık Sınırı Deneyi', desc: 'for (i in 1..6) döngüsünü değiştirip her sayının 2 katını println() ile yazdır.' },
        { lvl: 'Orta', title: 'Koşullu Aralık Toplamı', desc: '1..15 aralığında 3’e tam bölünen sayıların toplamını var toplam değişkeninde biriktir.' },
        { lvl: 'İleri', title: 'İfade Olarak if', desc: 'val durum = if (puan >= 50) "Geçti" else "Kaldı" yapısıyla sonucu şablon metinde yazdır.' }
      ]
    },
    {
      mod: 'kotlin',
      re: /kotlin/i,
      visualSvg: SVGS.kotlinCore,
      mistakes: [
        'val ile tanımlanan salt okunur bir değişkene sonradan yeni değer atamaya çalışmak (değişecekse var kullan).',
        'Metin şablonunda hesaplama yaparken süslü parantezi unutmak: "$a + $b" metin yazar, hesap için "${a + b}" gerekir.'
      ],
      alternatives: [
        'Tek satırlık fonksiyonlarda gövde bloğu yerine eşitlik sözdizimi kullanılabilir: fun kare(x: Int) = x * x.',
        'Sıfır (null) hatalarından korunmak için gerçek Android projelerinde nullable tipler (String?) ve Elvis operatörü (?:) kullanılır.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'val ve Şablon Metin', desc: 'val ad ve val sinif tanımlayıp println("Öğrenci: $ad ($sinif)") çıktısını üret.' },
        { lvl: 'Orta', title: 'var ile Skor Güncelleme', desc: 'var skor = 20 değerini iki adımda güncelleyip "${skor * 2}" ifadesini şablonla yazdır.' },
        { lvl: 'İleri', title: 'Parametreli fun Fonksiyonu', desc: 'fun ortalama(a: Int, b: Int): Int fonksiyonunu tanımlayıp iki farklı çiftle test et.' }
      ]
    },

    // --- 11. PHP (6 Ders) ---
    {
      mod: 'php',
      re: /php.*(koşul|if|else|döngü|for|kdv|fiyat|toplam)/i,
      visualSvg: SVGS.phpServer,
      mistakes: [
        'PHP if koşulunda eşitlik karşılaştırması (==) yerine tek atama (=) yazarak koşulun her zaman doğru çalışmasına yol açmak.',
        'for ($i = 1; $i <= 5; $i++) başlığındaki üç bölümün birinde değişkenin önündeki $ işaretini unutmak.'
      ],
      alternatives: [
        'KDV hesabında $fiyat + ($fiyat * 20 / 100) yerine doğrudan $fiyat * 1.20 yazmak aynı sonucu üretir.',
        'Fiyat ve stok kontrollerini tarayıcı yerine sunucuda (PHP) yapmak istemci taraflı manipülasyonları engeller.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Stok Karar Bloğu', desc: '$stok değişkenini 0 ve 5 yaparak if/else dallarının doğru mesajı ürettiğini doğrula.' },
        { lvl: 'Orta', title: 'Birikimli for Toplamı', desc: 'for ($i = 1; $i <= 10; $i++) döngüsüyle 1–10 toplamını hesaplayıp echo ile yazdır.' },
        { lvl: 'İleri', title: 'KDV ve Ücretsiz Kargo', desc: 'Ürüne %20 KDV ekleyip toplam 250 TL üzerindeyse "Ücretsiz Kargo", değilse kargo ücreti ekle.' }
      ]
    },
    {
      mod: 'php',
      re: /php/i,
      visualSvg: SVGS.phpServer,
      mistakes: [
        'Değişken adının başındaki $ işaretini unutmak ($fiyat yerine fiyat yazmak) veya satır sonuna ; koymamak.',
        'İki metni birleştirirken PHP’de nokta (.) yerine + operatörünü kullanmak ("Merhaba " + $ad sayısal toplama dener!).'
      ],
      alternatives: [
        'Çift tırnak içinde değişken doğrudan yerleştirilebilir ("Merhaba $ad") veya nokta ile birleştirilebilir ("Merhaba " . $ad).',
        'Modern PHP 8 projelerinde çoklu koşul kontrolleri için if/elseif zinciri yerine match() ifadesi kullanılabilir.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Değişken ve Nokta Birleştirme', desc: '$ad ve $ders değişkenlerini nokta (.) operatörüyle birleştirip echo ile yazdır.' },
        { lvl: 'Orta', title: 'KDV & Stok Kararı', desc: '$stok > 0 ise %20 KDV dahil fiyatı, değilse "Tükendi" mesajını echo ile üret.' },
        { lvl: 'İleri', title: 'Sunucu Sepet Döngüsü', desc: 'for ($i = 1; $i <= 5; $i++) ile kademeli adet fiyat tablosu ve toplam tutar hesapla.' }
      ]
    },

    // --- 12. MOBİL UYGULAMALAR (6 Ders) ---
    {
      mod: 'mobile',
      re: /mobile|mobil/i,
      visualSvg: SVGS.mobileUi,
      mistakes: [
        'Dokunmatik buton ve giriş kutularını 40–44px’ten küçük yapıp parmakla tıklama hatasına yol açmak veya 320px ekranda çok sütunlu taşma oluşturmak.',
        'Alt gezinme çubuğuna (<nav>) 5’ten fazla sekme sıkıştırmak ya da <input type="checkbox"> elemanını <label> içine almayarak dokunma alanını daraltmak.'
      ],
      alternatives: [
        'Mobil formlarda doğru sanal klavye açmak için input type="email", type="password", type="tel" ve type="search" kullan.',
        'Profil istatistikleri için display: grid; grid-template-columns: 1fr 1fr; gap: 8px; dar ekranda dengeli görünüm sağlar.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Başparmak Dostu Buton', desc: 'Giriş veya kart düğmesini width:100% ve en az 12px padding ile dokunmatik uyumlu yap.' },
        { lvl: 'Orta', title: '4 Sekmeli Alt Gezinme', desc: '<nav> içinde Flexbox space-around ile Ana Sayfa, Dersler, Arama ve Profil sekmelerini hizala.' },
        { lvl: 'İleri', title: 'Tam Mobil Profil Kartı', desc: '<article> içinde arama kutusu, 2 sütunlu XP/Ders ızgarası ve <progress> çubuğunu 320px’te test et.' }
      ]
    },

    // --- 13. YAPAY ZEKÂ (12 Ders) ---
    {
      mod: 'ai',
      re: /ai.*(prompt|token|metin|duygu|etik|halüsinasyon)/i,
      visualSvg: SVGS.aiLlm,
      mistakes: [
        'Rol, bağlam, kısıt ve beklenen JSON şemasını belirtmeden belirsiz tek cümlelik prompt yazıp tutarsız veya halüsinasyon içeren çıktı almak.',
        'Metin/duygu analizinde büyük-küçük harf normalizasyonu (.toLowerCase()) yapmadan kelime aramak ya da olumsuz/nötr sınır durumlarını (puan === 0) test etmemek.'
      ],
      alternatives: [
        'Few-shot prompting (prompt içine 1–2 somut girdi/çıktı örneği eklemek) modelin JSON biçimine ve istenen tona uyumunu belirgin biçimde artırır.',
        'Kelime listesi tabanlı duygu analizinde metni .toLowerCase().split(/\\s+/) ile tokenlara ayırıp pozitif/negatif ağırlık puanı hesaplamak hem şeffaf hem hızlıdır.'
      ],
      drills: [
        { lvl: 'Kolay', title: '4 Parçalı Prompt Şablonu', desc: 'Rol, Bağlam, Kısıt ve JSON Çıktı alanlarını eksiksiz doldurup prompt kalite skorunu 100’e çıkar.' },
        { lvl: 'Orta', title: 'Token ve Duygu Puanlayıcı', desc: 'Bir yorumu küçük harfe çevirip olumlu/olumsuz kelime sözlüğüne göre Pozitif, Negatif veya Nötr olarak sınıflandır.' },
        { lvl: 'İleri', title: 'JSON Şema & Halüsinasyon Denetimi', desc: 'Model yanıtında zorunlu anahtarları (baslik, ozet, kaynak) doğrulayan ve eksik alanda uyarı üreten kontrol fonksiyonu yaz.' }
      ]
    },
    {
      mod: 'ai',
      re: /ai.*(mcp|opus|ekosistem|film|oyun|ajan|video)/i,
      visualSvg: SVGS.aiMcp,
      mistakes: [
        'Yüksek riskli MCP araçlarına (db.delete, git.push) kullanıcı onayı (human-in-the-loop) olmadan tam yetki vermek veya en az yetki (least privilege) kuralını atlamak.',
        'Claude Opus gibi bir dil modelinden doğrudan ham MP4 piksel üretmesini beklemek (doğrusu: Opus senaryo/shot-list/kod üretir; video karelerini Veo/Kling/Runway işler).'
      ],
      alternatives: [
        'Tek bir dev prompt yerine uzman işlem hattı (pipeline) kur: Opus ile senaryo + shot-list JSON → uzman video/oyun aracı → FFmpeg veya Canvas doğrulama.',
        '2B oyun prototiplerinde AABB çarpışma fonksiyonunu ve seviye hız eğrisini veri-odaklı (JSON yapılandırma) tasarlamak denge ayarını kolaylaştırır.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Göreve Göre Uzman Araç Seçimi', desc: 'Kodlama, video üretimi ve araç bağlantısı görevlerini doğru uzman araca (Opus, Veo 3.1, MCP) yönlendir.' },
        { lvl: 'Orta', title: 'MCP Yetki Kapısı & Araç Filtresi', desc: 'Düşük riskli okuma araçlarına otomatik izin veren, yazma/silme araçlarında onay isteyen MCP denetleyicisini genişlet.' },
        { lvl: 'İleri', title: 'Shot-List veya AABB Oyun Döngüsü', desc: 'Çok sahneli film shot-list süre/FFmpeg derleyicisi ya da AABB çarpışma + seviye zorluk eğrisi hesaplayıcısı yaz.' }
      ]
    },
    {
      mod: 'ai',
      re: /\bai\b|yapay\s*zek/i,
      visualSvg: SVGS.aiMl,
      mistakes: [
        'Modeli yalnızca eğitim verisiyle test edip aşırı öğrenmeyi (overfitting) fark edememek.',
        'KNN veya regresyonda farklı ölçekteki özellikleri (0–1 normalize etmeden) doğrudan uzaklık hesabına sokmak ya da hata ölçümünde Math.abs() kullanmayıp eksi/artı hataların birbirini götürmesine yol açmak.'
      ],
      alternatives: [
        'Basit ve açıklanabilir problemlerde derin öğrenme yerine kural tabanlı karar ağaçları veya doğrusal regresyon daha hızlı ve şeffaftır.',
        'Hata değerlendirmesinde MAE (Ortalama Mutlak Hata) yanında büyük sapmaları cezalandıran MSE/RMSE metriği de kullanılabilir.'
      ],
      drills: [
        { lvl: 'Kolay', title: '0–1 Normalizasyon', desc: 'Veri dizisindeki bir sayıyı (x - min) / (max - min) formülüyle 0–1 aralığına ölçekle.' },
        { lvl: 'Orta', title: 'MAE Karşılaştırması', desc: 'İki farklı (a, b) doğrusal regresyon adayının 3 örnekteki MAE hatasını hesaplayıp daha iyi modeli seç.' },
        { lvl: 'İleri', title: 'Karar Ağacı Doğruluğu', desc: '4 etiketli veri örneği üzerinde karar ağacı fonksiyonunu çalıştırıp doğru tahmin yüzdesini yazdır.' }
      ]
    },

    // --- 14. TEKNİK RESİM (5 Ders) ---
    {
      mod: 'drawing',
      re: /drawing|teknik\s*resim/i,
      visualSvg: SVGS.drawingOrtho,
      mistakes: [
        'Dairesel tam delikleri çap sembolü (Ø) yerine yarıçap (R) ile ölçülendirmek veya aynı ölçüyü iki görünüşte gereksiz tekrarlamak.',
        'Delik çapını plaka yüksekliğine çok yakın seçerek üretimde parçanın çatlamasına yol açacak kadar ince et kalınlığı bırakmak.'
      ],
      alternatives: [
        'Kare kesitli kapak ve flanşlarda genislik = yukseklik simetrisi korunur; standart metrik çaplar (Ø12, Ø16, Ø20) hazır cıvatalarla uyum sağlar.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Ön Görünüş Ölçüsü', desc: 'Plaka genişliğini 100 mm, yüksekliğini 50 mm yapıp dış ölçü çizgilerini gözlemle.' },
        { lvl: 'Orta', title: 'Çap (Ø) ve Merkez Ekseni', desc: 'Merkezde Ø24 mm delik ekleyip kesik-noktalı eksen kesişimini ve duvar payını kontrol et.' },
        { lvl: 'İleri', title: 'Et Kalınlığı Hesabı', desc: 'Üst ve altta tam 20 mm et kalınlığı kalacak şekilde (yukseklik - delik)/2 = 20 kuralıyla plaka tasarla.' }
      ]
    },

    // --- 15. FUSION 360 (5 Ders) ---
    {
      mod: 'fusion',
      re: /fusion/i,
      visualSvg: SVGS.fusionCad,
      mistakes: [
        '2B eskiz (Sketch) profilini tamamen kapatmadan Extrude (E) yapmaya çalışmak veya çizgileri ölçülendirmeden (mavi/serbest) bırakmak.',
        'Elektronik kart kutusu (enclosure) çizerken 3B yazıcı toleransı (0.2–0.4 mm geçme payı ve duvar kalınlığı) bırakmamak.'
      ],
      alternatives: [
        'Modeli 3B yazıcı dilimleyicisine aktarırken .STL yerine ölçü birimini (mm) koruyan ve daha küçük boyutlu modern .3MF formatı tercih edilebilir.',
        'Tekrarlı revizyonlarda sabit sayı yerine Modify → Change Parameters ile adlandırılmış parametreler kullan.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Extrude Yüksekliği', desc: 'Aynı 60×40 mm eskizde yüksekliği 15 mm’den 35 mm’ye çıkarıp hacim (mm³) değişimini incele.' },
        { lvl: 'Orta', title: 'Hedef Hacim Tasarımı', desc: 'Tam 12000 mm³ (12 cm³) hacimli parametrik bir blok için uygun genişlik × derinlik × yükseklik belirle.' },
        { lvl: 'İleri', title: 'ESP32 Muhafaza Kutusu', desc: 'Kart ölçüsüne duvar ve tolerans payı ekleyip 3B baskı tablasında devrilmeyecek geniş tabanlı kutu tasarla.' }
      ]
    },

    // --- 16. BLENDER (5 Ders) ---
    {
      mod: 'blender',
      re: /blender/i,
      visualSvg: SVGS.blender3d,
      mistakes: [
        'Object Mode’da nesneyi S (Scale) ile ölçekledikten sonra Ctrl+A → Apply Scale yapmayı unutarak Bevel/Solidify modifier’larının bozulmasına yol açmak.',
        'Blender’ın Z-Yukarı (Z-Up) eksen sistemini diğer 3B yazılımlardaki Y-Yukarı sistemiyle karıştırıp yüksekliği yanlış eksende vermek.'
      ],
      alternatives: [
        'Hızlı sahne önizlemesi ve oyun varlıkları için gerçek zamanlı EEVEE, fotogerçekçi ışık/cam yansımaları için ışın izlemeli Cycles seçilebilir.',
        'Birden fazla yapı parçasına ortak Principled BSDF materyali bağlayarak tek noktadan renk/roughness yönetimi yapabilirsin.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Eksen Ölçekleme', desc: 'Yalnızca Z değerini artırıp birim küpü dikey bir sütuna dönüştür ve materyal rengini değiştir.' },
        { lvl: 'Orta', title: 'Modüler Mimari Panel', desc: 'İnce bir Y kalınlığı ve geniş X/Z oranıyla (ör. 6×1×3) sahne duvar modülü oluştur.' },
        { lvl: 'İleri', title: 'Oyun Sahnesi Kulesi', desc: 'Kare tabanlı ve yüksek siluetli (3×3×6) bir kule tasarlayıp Roughness/EEVEE–Cycles seçimini planla.' }
      ]
    },

    // --- 17. PHOTOSHOP (5 Ders) ---
    {
      mod: 'photoshop',
      re: /photoshop/i,
      visualSvg: SVGS.psLayers,
      mistakes: [
        'Tüm renk ve parlaklık düzenlemelerini doğrudan arka plan katmanına (yıkıcı biçimde) uygulayıp sonradan geri alamamak (Adjustment Layer kullan).',
        'Aşırı yüksek parlaklık (>160%) ile açık tonları patlatmak veya katmanları korumak için .PSD yerine yalnızca .JPG kaydetmek.'
      ],
      alternatives: [
        'Baskı işlerinde CMYK (300 DPI), web/ekran afişlerinde RGB (72–144 PPI) seçip dışa aktarımda hızlı yüklenen .WEBP formatını kullanabilirsin.',
        'Fotoğraf üzerine beyaz başlık eklerken %30–45 koyu renkli üst katman (Color Overlay) koymak metin kontrastını garantiler.'
      ],
      drills: [
        { lvl: 'Kolay', title: 'Opaklık Dengesi', desc: 'Renkli üst katmanı %100’den %35’e indirerek alttaki fotoğrafın görünürlüğünü dengele.' },
        { lvl: 'Orta', title: 'Atmosfer ve Kontrast', desc: 'Parlaklığı %110, kontrastı %125 yapıp turuncu (sıcak) ve mavi (soğuk) ton farkını karşılaştır.' },
        { lvl: 'İleri', title: 'Etkinlik Afiş Tonlaması', desc: 'Opaklık (%30), parlaklık (%115), kontrast (%125) ve mor renk tonuyla modern teknoloji kapağı üret.' }
      ]
    }
  ];

  function matchTopic(mod, lesson) {
    const titleKey = (mod.id || '') + ' ' + (mod.name || '') + ' ' + (lesson?.title || '');
    const fullKey = titleKey + ' ' + (lesson?.theory || '').slice(0, 140);
    const modId = String(mod.id || '').toLowerCase();
    const isModMatch = t => (t.mod ? t.mod === modId : (Array.isArray(t.mods) ? t.mods.includes(modId) : false));
    // 1) Önce tam modül + ders başlığı eşleşmesi (teorideki yan kelimelerden yanlış eşleşmeyi önler)
    const exactTitle = TOPIC_BANK.find(t => isModMatch(t) && t.re.test(titleKey));
    if (exactTitle) return exactTitle;
    // 2) Tam modül + teori başlangıcı eşleşmesi
    const exactFull = TOPIC_BANK.find(t => isModMatch(t) && t.re.test(fullKey));
    if (exactFull) return exactFull;
    // 3) Genel regex fallback
    return TOPIC_BANK.find(t => !t.mod && !t.mods && t.re.test(fullKey)) || TOPIC_BANK.find(t => t.re.test(fullKey)) || null;
  }

  function extractLessonSpecifics(mod, lesson) {
    const title = lesson?.title || mod.name;
    const pts = Array.isArray(lesson?.points) ? lesson.points : [];
    const hint = lesson?.hint || '';
    const topic = matchTopic(mod, lesson);

    const mistakes = [];
    if (topic) mistakes.push(...topic.mistakes);
    if (hint) mistakes.push('"' + title + '" görevi için kritik nokta: ' + hint);
    if (mistakes.length < 2) {
      mistakes.push('"' + title + '" konusunda sözdizimi, büyük/küçük harf ve parantez eşleşmesini kontrol etmeden çalıştırmak.');
      if (pts[0]) mistakes.push('Temel kuralı gözden kaçırmak: ' + pts[0]);
    }

    const alternatives = [];
    if (topic) alternatives.push(...topic.alternatives);
    if (pts[1]) alternatives.push('Konu kavramı ("' + title + '"): ' + pts[1]);
    if (!alternatives.length) {
      alternatives.push('"' + title + '" hedef çıktısını üreten farklı değişken adları ve temiz alternatif yapılar geçerli kabul edilir.');
    }

    return {
      mistakes: mistakes.slice(0, 3),
      alternatives: alternatives.slice(0, 2),
      visualSvg: topic?.visualSvg || '',
      topic
    };
  }

  function explainLine(rawLine, mode) {
    const t = String(rawLine || '').trim();
    if (!t) return 'Okunabilirliği artırmak için bırakılmış boş satır.';
    if (/^(#|\/\/|--|<!--)/.test(t)) return 'Yorum satırı: bilgisayar tarafından çalıştırılmaz, kodu okuyan kişi için açıklama sağlar.';
    if (mode === 'python') {
      if (/^import\s+/.test(t) || /^from\s+/.test(t)) return 'Harici veya yerleşik bir Python modülünü programa dahil eder.';
      if (/^def\s+(\w+)/.test(t)) return 'Tekrar kullanılabilen bir fonksiyon (' + RegExp.$1 + ') tanımlar.';
      if (/^class\s+(\w+)/.test(t)) return 'Nesne yönelimli bir sınıf şablonu (' + RegExp.$1 + ') oluşturur.';
      if (/^for\s+/.test(t)) return 'Belirtilen aralık veya koleksiyon boyunca tekrarlayan for döngüsünü başlatır.';
      if (/^while\s+/.test(t)) return 'Koşul doğru (True) kaldığı sürece tekrarlayan while döngüsü kurar.';
      if (/^if\s+/.test(t)) return 'Koşulun doğru olup olmadığını denetler; doğruysa girintili bloğu çalıştırır.';
      if (/^elif\s+/.test(t)) return 'Önceki koşul yanlışsa yeni bir alternatif koşulu kontrol eder.';
      if (/^else\s*:/.test(t)) return 'Üstteki tüm koşullar yanlış olduğunda çalışacak varsayılan bloktur.';
      if (/^return\b/.test(t)) return 'Fonksiyonun hesapladığı sonucu çağrıldığı yere geri döndürür.';
      if (/^print\s*\(/.test(t)) return 'Parantez içindeki metin veya değişken değerini çıktı konsoluna yazdırır.';
      if (/\.append\s*\(/.test(t)) return 'Listenin sonuna yeni bir eleman ekler.';
      if (/^[A-Za-z_]\w*\s*=[^=]/.test(t)) return 'Sağ taraftaki değeri/hesabı sol taraftaki değişkene atar.';
    }
    if (mode === 'html') {
      if (/^<!DOCTYPE/i.test(t)) return 'Tarayıcıya belgenin modern HTML5 standardında olduğunu bildirir.';
      if (/^<h[1-6]\b/i.test(t)) return 'Sayfa veya bölüm başlığı oluşturur (h1 en büyük, h6 en küçük).';
      if (/^<p\b/i.test(t)) return 'Metin paragrafı tanımlar.';
      if (/^<a\b/i.test(t)) return 'Başka bir sayfaya veya bölüme tıklanabilir bağlantı (link) ekler.';
      if (/^<img\b/i.test(t)) return 'Sayfaya görsel yerleştirir; alt özniteliği ekran okuyucular için açıklama sağlar.';
      if (/^<button\b/i.test(t)) return 'Kullanıcının tıklayabileceği etkileşimli düğme oluşturur.';
      if (/^<(ul|ol|li)\b/i.test(t)) return 'Sırasız/sıralı liste veya liste maddesi tanımlar.';
      if (/^<svg\b/i.test(t)) return 'Her çözünürlükte net kalan vektörel SVG çizim alanını başlatır.';
      if (/^<\//.test(t)) return 'Daha önce açılmış bir HTML etiketini kapatır.';
      if (/^<[a-z]/i.test(t)) return 'HTML öğesini ve varsa class/id/aria özniteliklerini başlatır.';
    }
    if (mode === 'css') {
      if (/^@keyframes\b/i.test(t)) return 'Adım adım çalışacak CSS animasyon karesini tanımlar.';
      if (/^@media\b/i.test(t)) return 'Ekran genişliği veya tema tercihine göre koşullu stil kuralı başlatır.';
      if (/\{$/.test(t)) return 'Stil kurallarının uygulanacağı HTML seçicisini (etiket, .sınıf veya #id) belirtir.';
      if (/^\}$/.test(t)) return 'Seçiciye ait CSS kural bloğunu kapatır.';
      if (/display\s*:/i.test(t)) return 'Öğenin sayfadaki yerleşim modelini (flex, grid, block vb.) belirler.';
      if (/color\s*:/i.test(t)) return 'Metin rengini ayarlar.';
      if (/background/i.test(t)) return 'Arka plan rengini veya renk geçişini tanımlar.';
      if (/padding\s*:/i.test(t)) return 'Öğenin içeriği ile kenarlığı arasındaki iç boşluğu ayarlar.';
      if (/margin\s*:/i.test(t)) return 'Öğenin dış çevresindeki diğer öğelerle olan boşluğunu ayarlar.';
      if (/border-radius/i.test(t)) return 'Kutunun köşelerini belirtilen yarıçapta yuvarlatır.';
      if (/:/.test(t)) return 'CSS özellik-değer çifti ile görsel stili tanımlar.';
    }
    if (mode === 'sql') {
      if (/^SELECT\b/i.test(t)) return 'Sonuç tablosunda gösterilecek sütunları veya toplama fonksiyonlarını seçer.';
      if (/^FROM\b/i.test(t)) return 'Verilerin okunacağı veritabanı tablosunu belirtir.';
      if (/^WHERE\b/i.test(t)) return 'Yalnızca belirtilen koşulu sağlayan satırları filtreler.';
      if (/^GROUP\s+BY\b/i.test(t)) return 'Satırları ortak sütun değerine göre gruplar (COUNT/AVG ile birlikte).';
      if (/^ORDER\s+BY\b/i.test(t)) return 'Sonuçları artan (ASC) veya azalan (DESC) düzende sıralar.';
      if (/^LIMIT\b/i.test(t)) return 'Döndürülecek en fazla satır sayısını sınırlar.';
      if (/^CREATE\s+TABLE\b/i.test(t)) return 'Belirtilen sütun adları, veri tipleri ve anahtarlarla yeni bir tablo oluşturur.';
    }
    if (mode === 'board' || mode === 'arduino' || mode === 'iot') {
      if (/void\s+setup\s*\(/.test(t)) return 'Kart açıldığında yalnızca 1 kez çalışan başlangıç ayar bloğudur.';
      if (/void\s+loop\s*\(/.test(t)) return 'Kart çalıştığı sürece sonsuz döngüde tekrar eden ana bloktur.';
      if (/pinMode\s*\(/.test(t)) return 'Belirtilen dijital pini giriş (INPUT) veya çıkış (OUTPUT) olarak yapılandırır.';
      if (/digitalWrite\s*\(/.test(t)) return 'Çıkış pinine HIGH (enerji var) veya LOW (0V) sinyali gönderir.';
      if (/analogRead\s*\(/.test(t)) return 'Sensörden gelen analog gerilimi sayısal ADC değerine çevirip okur.';
      if (/(analogWrite|ledcWrite)\s*\(/.test(t)) return 'Belirtilen PWM pinine 0–255 aralığında darbe genişlik modülasyonu uygular.';
      if (/WiFi\./.test(t)) return 'ESP32 kablosuz ağ (Wi-Fi) modunu veya bağlantı kimliğini yapılandırır.';
      if (/Serial\.begin/.test(t)) return 'Bilgisayarla seri haberleşmeyi belirtilen baud hızında başlatır.';
      if (/Serial\.print/.test(t)) return 'Metin veya sensör değerini Seri Monitör penceresine yazar.';
      if (/delay\s*\(/.test(t)) return 'Programı parantez içindeki milisaniye (1000 ms = 1 sn) kadar bekletir.';
    }
    if (mode === 'forms' || mode === 'csharp') {
      if (/\.Click\s*\+=/.test(t)) return 'Düğmeye tıklandığında çalışacak olay işleyici (event handler) bloğunu bağlar.';
      if (/int\.Parse\s*\(/.test(t)) return 'TextBox içindeki metin (string) değerini matematiksel işlem için tam sayıya (int) çevirir.';
      if (/\.Checked\b/.test(t)) return 'CheckBox onay kutusunun işaretli (true) veya boş (false) olduğunu okur.';
      if (/\.Text\s*=/.test(t)) return 'WinForms denetiminin ekranda görünen metin özelliğini günceller.';
      if (/Console\.WriteLine\s*\(/.test(t)) return 'C# konsol penceresine yeni satırla çıktı yazar.';
    }
    if (mode === 'php') {
      if (/^<\?php/.test(t)) return 'Sunucuya PHP betik bloğunun başladığını bildirir.';
      if (/^echo\b/.test(t)) return 'Sunucuda üretilen metin veya hesaplama sonucunu HTTP yanıtına yazar.';
      if (/^\$\w+\s*=/.test(t)) return '$ işaretiyle başlayan PHP değişkenine değer atar.';
      if (/^(if|else|for|foreach|while)\b/.test(t)) return 'Sunucu tarafındaki karar veya tekrar akışını yönetir.';
    }
    if (mode === 'java') {
      if (/System\.out\.println\s*\(/.test(t)) return 'Java standart çıkış konsoluna bir satır metin veya değer yazdırır.';
      if (/^(int|double|String|boolean)\s+\w+/.test(t)) return 'Belirtilen veri tipinde statik tipli Java değişkeni tanımlar.';
      if (/^(if|else|for|while)\b/.test(t)) return 'Java karar veya döngü kontrol bloğunu başlatır.';
    }
    if (mode === 'kotlin') {
      if (/^val\s+/.test(t)) return 'Sonradan değiştirilemeyen salt okunur (immutable) Kotlin sabiti tanımlar.';
      if (/^var\s+/.test(t)) return 'Program akışında güncellenebilen (mutable) Kotlin değişkeni tanımlar.';
      if (/^fun\s+(\w+)/.test(t)) return 'Kotlin’de ' + RegExp.$1 + ' adlı tekrar kullanılabilir fonksiyonu tanımlar.';
      if (/^println\s*\(/.test(t)) return 'İfadeyi (varsa $degisken şablonlarını doldurarak) konsola yazdırır.';
      if (/in\s+\d+\.\.\d+/.test(t)) return 'Başlangıç ve bitiş değerlerinin ikisini de kapsayan Kotlin aralığı üzerinde döner.';
    }
    if (mode === 'drawing' || mode === 'fusion' || mode === 'blender' || mode === 'photoshop') {
      if (/^(genislik|yukseklik|derinlik)\s*=/.test(t)) return 'Parçanın milimetre (mm) cinsinden parametrik ana boyutunu belirler.';
      if (/^delik\s*=/.test(t)) return 'Plaka merkezindeki dairesel deliğin çap (Ø mm) ölçüsünü ayarlar.';
      if (/^[xyz]\s*=/.test(t)) return '3B sahnedeki ilgili koordinat ekseni (X/Y/Z) ölçek değerini belirler.';
      if (/^(opaklik|parlaklik|kontrast)\s*=/.test(t)) return 'Katman veya görüntünün yüzde (%) cinsinden görsel tonlama parametresini ayarlar.';
      if (/^renk\s*=/.test(t)) return 'Model materyalinin (Base Color) veya üst katmanın renk tonunu seçer.';
    }
    if (mode === 'js') {
      if (/^(const|let|var)\s+/.test(t)) return 'Yeni bir değişken/sabit tanımlar ve başlangıç değerini atar.';
      if (/^function\s+/.test(t)) return 'Tekrar çağrılabilen JavaScript fonksiyonu tanımlar.';
      if (/^class\s+(\w+)/.test(t)) return 'Nesne üretmek için ' + RegExp.$1 + ' sınıf şablonunu tanımlar.';
      if (/console\.log\s*\(/.test(t)) return 'Verilen ifadeyi geliştirici çıktı konsoluna yazdırır.';
      if (/^(if|else|for|while|try|catch|finally)\b/.test(t)) return 'Programın akışını koşula, döngüye veya hata yakalama bloğuna göre yönlendirir.';
    }
    if (/^\}$/.test(t)) return 'Açılan kod bloğunu kapatır.';
    if (/=/.test(t)) return 'Değişkene veya özelliğe değer ataması / karşılaştırma gerçekleştirir.';
    return 'Bu komut örnek uygulamanın adım adım yürütme akışını sürdürür.';
  }

  function renderIoSpecHtml(ioSpec) {
    if (!ioSpec || typeof ioSpec !== 'object') return '';
    const criteria = Array.isArray(ioSpec.rubricCriteria) ? ioSpec.rubricCriteria.filter(Boolean) : [];
    return '<div class="v44-iospec-box" style="margin-top:14px;padding:12px 14px;border-radius:12px;border:1px solid rgba(59,130,246,.32);background:rgba(59,130,246,.07)">' +
      '<strong style="display:block;margin-bottom:8px;font-size:13.5px;color:#1d4ed8">📏 Uygulama Kriteri (Girdi · Beklenen Çıktı · Değerlendirme)</strong>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:8px;font-size:12.5px">' +
        '<div style="padding:9px 10px;border-radius:9px;background:var(--surface);border:1px solid var(--line)">' +
          '<div style="font-weight:700;color:var(--ink);margin-bottom:3px">🎯 Problem</div>' +
          '<div style="color:var(--muted);line-height:1.45">' + esc(ioSpec.problem || '') + '</div>' +
        '</div>' +
        '<div style="padding:9px 10px;border-radius:9px;background:var(--surface);border:1px solid var(--line)">' +
          '<div style="font-weight:700;color:var(--ink);margin-bottom:3px">📥 Girdi / Başlangıç</div>' +
          '<div style="color:var(--muted);line-height:1.45">' + esc(ioSpec.inputSpec || '') + '</div>' +
        '</div>' +
        '<div style="padding:9px 10px;border-radius:9px;background:var(--surface);border:1px solid var(--line)">' +
          '<div style="font-weight:700;color:var(--ink);margin-bottom:3px">📤 Beklenen Çıktı</div>' +
          '<div style="color:var(--muted);line-height:1.45;font-family:ui-monospace,Consolas,monospace">' + esc(ioSpec.expectedOutput || '') + '</div>' +
        '</div>' +
      '</div>' +
      (criteria.length
        ? '<div style="margin-top:8px;padding:9px 10px;border-radius:9px;background:var(--surface);border:1px solid var(--line);font-size:12.5px">' +
            '<div style="font-weight:700;color:var(--ink);margin-bottom:4px">✓ Değerlendirme Ölçütleri</div>' +
            '<ul style="margin:0;padding-left:18px;display:grid;gap:3px;color:var(--muted)">' +
              criteria.map(c => '<li>' + esc(c) + '</li>').join('') +
            '</ul>' +
          '</div>'
        : '') +
    '</div>';
  }

  function renderCommonMistakes(host, mod, lesson) {
    if (!host || !mod) return;
    if (lesson && (!lesson.ioSpec || !lesson.traceSteps) && window.LCV44Quality?.enrichGeneralModules) {
      try { window.LCV44Quality.enrichGeneralModules([mod]); } catch {}
    }
    const spec = extractLessonSpecifics(mod, lesson);
    const lbl = lesson?.title ? (mod.name + ' — ' + lesson.title) : mod.name;
    const visualBlock = spec.visualSvg
      ? '<div class="v42-visual-card" style="margin-top:14px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--surface-2)">' +
          '<strong style="display:block;margin-bottom:8px;font-size:13.5px;color:var(--ink)">🎨 Konuya Özgü Kavram Görseli</strong>' +
          '<div style="display:flex;justify-content:center;overflow-x:auto">' + spec.visualSvg + '</div>' +
        '</div>'
      : '';
    const traceMountHtml = (Array.isArray(lesson?.traceSteps) && lesson.traceSteps.length)
      ? '<div data-v44-trace-host></div>'
      : '';
    const ioSpecHtml = renderIoSpecHtml(lesson?.ioSpec);
    host.innerHTML =
      visualBlock +
      traceMountHtml +
      ioSpecHtml +
      '<div class="v42-ped-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;margin-top:14px">' +
        '<div style="padding:12px 14px;border-radius:12px;background:rgba(245,158,11,.08);border:1px solid rgba(245,158,11,.32)">' +
          '<strong style="display:block;margin-bottom:6px;color:#b45309">⚠ Sık Yapılan Hatalar (' + esc(lbl) + ')</strong>' +
          '<ul style="margin:0;padding-left:18px;font-size:13px;display:grid;gap:4px">' +
            spec.mistakes.map(x => '<li>' + esc(x) + '</li>').join('') +
          '</ul>' +
        '</div>' +
        '<div style="padding:12px 14px;border-radius:12px;background:rgba(16,185,129,.08);border:1px solid rgba(16,185,129,.3)">' +
          '<strong style="display:block;margin-bottom:6px;color:#047857">✓ Alternatif Doğru Çözüm Yolları</strong>' +
          '<ul style="margin:0;padding-left:18px;font-size:13px;display:grid;gap:4px">' +
            spec.alternatives.map(x => '<li>' + esc(x) + '</li>').join('') +
          '</ul>' +
        '</div>' +
      '</div>';

    const traceHost = host.querySelector('[data-v44-trace-host]');
    if (traceHost && Array.isArray(lesson?.traceSteps) && window.LCV44Quality?.renderInteractiveTrace) {
      window.LCV44Quality.renderInteractiveTrace(traceHost, lesson.title || mod.name, lesson.traceSteps);
    }
  }

  function renderLineExplainer(host, mode, code) {
    if (!host) return;
    const lines = String(code || '').replace(/\r/g, '').split('\n');
    host.innerHTML =
      '<details class="v42-line-exp" style="margin-top:12px;border:1px solid var(--line);border-radius:12px;padding:10px 12px;background:var(--surface-2)">' +
        '<summary style="cursor:pointer;font-weight:700;font-size:13.5px;user-select:none">🔍 Satır Satır Kod Açıklaması (' + lines.length + ' satır — incelemek için tıkla)</summary>' +
        '<div style="display:grid;gap:4px;margin-top:10px">' +
          lines.map((ln, i) =>
            '<button type="button" data-exp-ln="' + i + '" style="display:flex;align-items:flex-start;gap:10px;text-align:left;padding:6px 8px;border-radius:8px;border:1px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer;font:12.5px/1.4 ui-monospace,Consolas,monospace">' +
              '<span style="min-width:24px;color:var(--muted);font-weight:700">' + (i + 1) + '</span>' +
              '<code style="flex:1;white-space:pre-wrap;word-break:break-word">' + esc(ln || ' ') + '</code>' +
            '</button>'
          ).join('') +
        '</div>' +
        '<div id="v42LineExpOut" role="status" style="margin-top:8px;padding:9px 12px;border-radius:10px;background:var(--surface);border-left:4px solid var(--accent);font-size:13px">' +
          '<strong>Satır 1:</strong> ' + esc(explainLine(lines[0] || '', mode)) +
        '</div>' +
      '</details>';

    const out = host.querySelector('#v42LineExpOut');
    host.querySelectorAll('[data-exp-ln]').forEach(btn => {
      btn.onclick = () => {
        const i = Number(btn.dataset.expLn);
        host.querySelectorAll('[data-exp-ln]').forEach(b => { b.style.borderColor = 'var(--line)'; b.style.background = 'var(--surface)'; });
        btn.style.borderColor = 'var(--accent)';
        btn.style.background = 'rgba(104,69,229,.08)';
        out.innerHTML = '<strong>Satır ' + (i + 1) + ':</strong> ' + esc(explainLine(lines[i], mode));
      };
    });
  }

  function renderLevelDrills(host, mod, lesson, applyToEditor) {
    if (!host || !mod || !lesson) return;
    const topic = matchTopic(mod, lesson);
    const ex0 = lesson.examples?.[0]?.code || lesson.starter || '';
    const ex1 = lesson.examples?.[1]?.code || lesson.starter || '';
    const baseStarter = String(lesson.starter || '');
    const title = lesson.title || mod.name;
    const colors = { Kolay: '#10b981', Orta: '#f59e0b', 'İleri': '#7c3aed' };

    const drills = topic && Array.isArray(topic.drills)
      ? [
          { ...topic.drills[0], color: colors.Kolay, code: ex0 },
          { ...topic.drills[1], color: colors.Orta, code: ex1 },
          { ...topic.drills[2], color: colors['İleri'], code: baseStarter }
        ]
      : [
          { lvl: 'Kolay', color: colors.Kolay, title: title + ' — Örneği Uyarla', desc: 'Bu dersin ilk örneğini editöre alıp kendi verilerinle çalıştır: ' + (lesson.examples?.[0]?.label || title) + '.', code: ex0 },
          { lvl: 'Orta', color: colors.Orta, title: title + ' — Görevi Genişlet', desc: (lesson.hint ? lesson.hint + ' Ardından ' : '') + title + ' yapısına ek bir çıktı veya özellik kat.', code: ex1 },
          { lvl: 'İleri', color: colors['İleri'], title: title + ' — Bağımsız Çözüm', desc: 'Başlangıç kodundan hareketle "' + title + '" görevini alternatif bir yaklaşımla çöz ve doğrula.', code: baseStarter }
        ];

    host.innerHTML =
      '<div class="v42-drills" style="margin-top:14px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--surface-2)">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">' +
          '<strong style="font-size:13.5px">🎯 Konuya Özgü Seviyeli Alıştırmalar — ' + esc(title) + ' (Kolay · Orta · İleri)</strong>' +
          '<a class="secondary sm" href="code-studio.html" style="text-decoration:none;font-size:12px">Code Studio 3.1’de Genişlet →</a>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px">' +
          drills.map((d, di) =>
            '<div style="padding:10px;border-radius:10px;background:var(--surface);border:1px solid var(--line);display:grid;gap:5px;font-size:12.5px">' +
              '<span style="font-weight:800;color:' + d.color + '">● ' + d.lvl + ' — ' + esc(d.title) + '</span>' +
              '<p style="margin:0;color:var(--muted)">' + esc(d.desc) + '</p>' +
              '<button type="button" class="secondary sm" data-v42-drill="' + di + '" style="justify-self:start;font-size:11.5px">Editöre Yükle</button>' +
            '</div>'
          ).join('') +
        '</div>' +
      '</div>';

    host.querySelectorAll('[data-v42-drill]').forEach(btn => {
      btn.onclick = () => {
        const d = drills[Number(btn.dataset.v42Drill)];
        if (d && typeof applyToEditor === 'function') applyToEditor(d.code, d.lvl + ' seviye (' + d.title + ') editöre yüklendi: ' + d.desc);
      };
    });
  }

  // ==================== MEB MESLEKİ KAZANIM ZENGİNLEŞTİRME (13 DERS / 414 KAZANIM) ====================
  const MESLEKI_DOMAINS = {
    veritabani: {
      label: 'Veri Tabanı Organizasyonu & SQL',
      svg: SVGS.mebDb,
      mistakes: [
        'Tablo tasarımında her satırı benzersiz kılan PRIMARY KEY alanını tanımlamamak veya ilişkili tablolarda FOREIGN KEY veri tipini uyumsuz seçmek.',
        'SELECT sorgusunda WHERE koşulunu unutarak tüm kayıtları etkilemek ya da ORDER BY / LIMIT sırasını karıştırmak.'
      ],
      practiceFocus: 'tablo şeması, anahtar ilişkileri ve SELECT/WHERE sorgu akışını',
      evalVerb: ['temel tablo/alan yapısını', 'filtreli ve sıralı SQL sorgusunu', 'ilişkisel bütünlük ve normalizasyon senaryosunu']
    },
    ag: {
      label: 'Ağ Sistemleri & Güvenli İletişim',
      svg: SVGS.mebNet,
      mistakes: [
        'IPv4 alt ağ maskesi (CIDR /24, /27) hesabında ağ adresi ile yayın (broadcast) adresini kullanılabilir cihaz sayısından düşmeyi unutmak.',
        'Şifresiz HTTP (80) veya Telnet (23) portlarını açık bırakıp HTTPS (443), SSH (22) ve VLAN ayrımını göz ardı etmek.'
      ],
      practiceFocus: 'IPv4/CIDR adresleme, port güvenliği ve paket yönlendirme akışını',
      evalVerb: ['IP sınıfı ve temel port eşleşmesini', 'alt ağ (CIDR) ve güvenli protokol seçimini', 'VLAN bölümleme ve MITM koruma mimarisini']
    },
    os: {
      label: 'Açık Kaynak İşletim Sistemi & Sistem Yönetimi',
      svg: SVGS.mebOs,
      mistakes: [
        'Linux/açık kaynak ortamında dosya ve klasör izinlerini (rwx / chmod 777) gereksiz yere herkese açık bırakmak.',
        'Yönetici yetkisi (sudo) gerektiren sistem/paket komutlarını doğrulamadan çalıştırmak veya yedek almadan disk bölümü düzenlemek.'
      ],
      practiceFocus: 'komut satırı yönetimi, dosya izinleri ve paket/servis yapılandırmasını',
      evalVerb: ['temel işletim sistemi bileşen ve komutlarını', 'kullanıcı/dosya izinleri ve süreç yönetimini', 'açık kaynak güvenlik ve otomatik yedekleme planını']
    },
    ai: {
      label: 'Yapay Zekâ & Veri Analitiği',
      svg: SVGS.aiMl,
      mistakes: [
        'Veriyi temizleyip ölçeklemeden (normalizasyon yapmadan) modele vermek ve yalnızca eğitim verisindeki skora bakarak aşırı öğrenmeyi kaçırmak.',
        'Yapay zekâ çıktısını doğrulama ve etik/telif denetimi yapmadan doğrudan üretim sistemine aktarmak.'
      ],
      practiceFocus: 'veri hazırlama, model/kural mantığı ve hata metriği doğrulamasını',
      evalVerb: ['girdi verisi ve temel model mantığını', 'tahmin hatası ve kural/parametre ayarını', 'gerçek hayat veri seti ve etik doğrulama akışını']
    },
    'programlama-temelleri': {
      label: 'Programlama Temelleri (Algoritma & Python)',
      svg: SVGS.pyVars,
      mistakes: [
        'Problem analizinde Girdi–İşlem–Çıktı (IPO) adımlarını belirlemeden doğrudan koda geçip girintileme veya işlem önceliği hatası yapmak.',
        'Eşitlik kontrolünde == yerine = yazmak, range() üst sınırını dahil sanmak veya bölmede / ile // farkını karıştırmak.'
      ],
      practiceFocus: 'IPO akışını, Python sözdizimini ve sınır değer testlerini',
      evalVerb: ['girdi-işlem-çıktı adımlarını', 'koşul/döngü veya fonksiyon yapısını', 'uç sınır değerleriyle hata yakalama ve doğrulamayı']
    },
    'bilisim-temelleri': {
      label: 'Bilişim Teknolojilerinin Temelleri',
      svg: SVGS.mebHardware,
      mistakes: [
        'Geçici bellek (RAM) ile kalıcı depolama (SSD/HDD) görevlerini veya anakart yonga seti / soket uyumluluğunu karıştırmak.',
        'Donanım montajı ve sistem bakımında elektrostatik deşarj (ESD) önlemlerini ve güç kaynağı kapasite hesabını atlamak.'
      ],
      practiceFocus: 'donanım bileşen uyumunu, veri yolu akışını ve sistem bakım adımlarını',
      evalVerb: ['temel donanım/yazılım bileşen görevlerini', 'uyumlu sistem toplama ve performans karşılaştırmasını', 'arıza tespiti ve güvenli bakım protokolünü']
    },
    'bilgisayarli-tasarim': {
      label: 'Bilgisayarlı Tasarım Uygulamaları (2B/3B CAD)',
      svg: SVGS.fusionCad,
      mistakes: [
        'Teknik çizimde ölçü birimini (mm) ve görünür/gizli/eksen çizgi standartlarını karıştırmak ya da 2B eskizi kapatmadan 3B katılaştırmaya geçmek.',
        '3B baskı ve montaj parçalarında geçme toleransı (0.2–0.4 mm) ve doluluk oranını (infill) hesaplamadan üretim dosyası almak.'
      ],
      practiceFocus: 'ölçü standartlarını, parametrik eskiz-katı ilişkisini ve üretim toleranslarını',
      evalVerb: ['çizgi türleri ve temel mm ölçülendirmeyi', 'parametrik 2B→3B hacim ve doluluk ayarını', 'montaj toleransı ve 3B baskı optimizasyonunu']
    },
    'mesleki-gelisim': {
      label: 'Mesleki Gelişim Atölyesi (İSG, Etik & Proje)',
      svg: SVGS.mebEthics,
      mistakes: [
        'Bilişim atölyesinde iş sağlığı-güvenliği (ergonomi, elektrik güvenliği) ve KVKK/telif kurallarını zaman kazanmak adına atlamak.',
        'Ekip projelerinde iş bölümü, zaman planı ve dokümantasyon yapmadan doğrudan uygulamaya geçmek.'
      ],
      practiceFocus: 'meslek etiği, İSG standartları ve belgelenmiş proje yönetimi adımlarını',
      evalVerb: ['temel İSG ve meslek etiği ilkelerini', 'örnek iş yeri vaka analizini ve doğru kararı', 'uçtan uca proje planlama ve risk yönetimini']
    },
    'nesne-tabanli': {
      label: 'Nesne Tabanlı Programlama (C# & .NET)',
      svg: SVGS.csharpOop,
      mistakes: [
        'C# büyük/küçük harf duyarlılığını ve satır sonu ; zorunluluğunu kaçırmak ya da TextBox.Text verisini int.Parse() etmeden toplamak.',
        'Sınıf (şablon) ile nesne (örnek) ayrımını karıştırmak ve erişim belirleyicilerini (private/public) kapsülleme kuralına aykırı kurmak.'
      ],
      practiceFocus: 'sınıf-nesne mimarisini, tip dönüşümlerini ve WinForms olay akışını',
      evalVerb: ['C# sözdizimi ve veri tipi/denetim özelliklerini', 'olay işleyici, karar/döngü veya sınıf metodunu', 'kapsülleme, kalıtım ve çoklu bileşen entegrasyonunu']
    },
    'robotik-kodlama': {
      label: 'Robotik ve Kodlama (Sensör & Aktüatör)',
      svg: SVGS.hwGpio,
      mistakes: [
        'setup() içinde pinMode() ayarlamadan pin sürmek veya motor/servo gibi yüksek akımlı yükleri sürücü kullanmadan doğrudan Arduino pinine bağlamak.',
        'Sensör eşik değerini kalibre etmeden sabit kodlamak ve delay() yüzünden sensör okumasını kilitlemek.'
      ],
      practiceFocus: 'sensör okuma, pin yapılandırması ve motor/LED kontrol döngüsünü',
      evalVerb: ['pin bağlantısı ve temel giriş/çıkış komutlarını', 'sensör eşiği ile aktüatör tepki mantığını', 'çoklu sensörlü otonom robot karar senaryosunu']
    },
    'web-tabanli': {
      label: 'Web Tabanlı Uygulama Geliştirme (HTML5 · CSS3 · JS · MVC)',
      svg: SVGS.htmlSem,
      mistakes: [
        'Alan adı (Domain) ile barındırmayı (Hosting) karıştırmak veya HTML’de anlamsal etiket/erişilebilirlik (alt, label, h1–h3) kurallarını ihmal etmek.',
        'CSS’te sabit piksel genişlik kullanıp mobil görünümde taşma yaratmak ya da istemci/sunucu (Front-End/Back-End) rollerini birbirine karıştırmak.'
      ],
      practiceFocus: 'anlamsal HTML5 yapısını, duyarlı CSS yerleşimini ve istemci/sunucu akışını',
      evalVerb: ['temel web kavramları ve etiket/stil kurallarını', 'duyarlı bileşen ve etkileşimli sayfa uygulamasını', 'Front-End + Back-End bütünleşik yayınlama senaryosunu']
    },
    'mobil-uygulamalar': {
      label: 'Mobil Uygulamalar (Android · UI · Yaşam Döngüsü)',
      svg: SVGS.mobileUi,
      mistakes: [
        'Ekran yönü değiştiğinde veya aktivite durakladığında (onPause/onDestroy) kullanıcı verisini kaydetmeyip durum kaybı yaşamak.',
        'Mobil arayüzde sabit boyut verip farklı ekran yoğunluklarında (dp/sp yerine px) bozulmaya ve küçük dokunma alanlarına yol açmak.'
      ],
      practiceFocus: 'mobil arayüz yerleşimini, bileşen yaşam döngüsünü ve veri aktarımını',
      evalVerb: ['temel mobil bileşen ve ekran yerleşimini', 'kullanıcı etkileşimi ve Intent/veri akışını', 'farklı ekran boyutlarına uyumlu çok ekranlı akışı']
    },
    'grafik-canlandirma': {
      label: 'Grafik ve Canlandırma (Katman · Vektör · Animasyon)',
      svg: SVGS.psLayers,
      mistakes: [
        'Logo ve tipografi işlerinde ölçeklenebilir vektör yerine düşük çözünürlüklü piksel görsel kullanmak veya baskıda RGB/72 DPI bırakmak.',
        'Tüm efektleri tek katmana yıkıcı biçimde uygulamak ve animasyonda anahtar kare (keyframe) zamanlamasını/easing dengesini ayarlamamak.'
      ],
      practiceFocus: 'katman-maske düzenini, renk modu uyumunu ve zaman çizelgesi akışını',
      evalVerb: ['vektör/piksel ve katman-opaklık ayarlarını', 'maske, kontrast ve anahtar kare (keyframe) uygulamasını', 'web/baskı standartlarına uygun çok katmanlı sahne üretimini']
    },
    'web-programciligi': {
      label: 'Web Programcılığı (Sunucu Tarafı PHP & Veritabanı)',
      svg: SVGS.phpServer,
      mistakes: [
        'PHP’de $ değişken ön ekini, nokta (.) birleştirme operatörünü veya satır sonu ; karakterini unutmak.',
        'Formlardan gelen kullanıcı verisini temizlemeden/parametreli sorgu (PDO Prepared Statement) kullanmadan SQL’e ekleyerek güvenlik açığı oluşturmak.'
      ],
      practiceFocus: 'sunucu tarafı PHP betik akışını, form işleme ve güvenli veri yönetimini',
      evalVerb: ['PHP değişken, operatör ve echo çıktısını', 'karar/döngü, dizi veya form doğrulama yapısını', 'oturum (Session) ve güvenli PDO veritabanı entegrasyonunu']
    },
    'nesnelerin-interneti': {
      label: 'Nesnelerin İnterneti (ESP32 · MQTT · IoT Güvenlik)',
      svg: SVGS.hwEsp,
      mistakes: [
        'IoT cihazlarında varsayılan parolaları bırakmak, şifresiz MQTT (1883) kullanmak veya sunucu tarafında cihaz sahipliğini (IDOR/RBAC) doğrulamamak.',
        'ESP32’de 12-bit ADC (0–4095) aralığını 10-bit sanmak ya da sensör verisini aralıksız gönderip pil ve ağ kotasını tüketmek.'
      ],
      practiceFocus: 'sensör-bulut telemetrisini, MQTT konu yapısını ve uçtan uca IoT güvenliğini',
      evalVerb: ['ESP32 pin/sensör ve MQTT yayın mantığını', 'eşik tabanlı otomasyon ve ağ yapılandırmasını', 'TLS/ACL/VLAN ve RBAC destekli güvenli IIoT mimarisini']
    },
    'dijital-tasarim': {
      label: 'Dijital Tasarım (3B Modelleme · Materyal · Arayüz)',
      svg: SVGS.blender3d,
      mistakes: [
        '3B sahnede ölçek uygulamadan (Apply Scale) modifier eklemek veya sahneyi aşırı yüksek poligonla gereksiz ağırlaştırmak.',
        'Arayüz ve 3B sunumlarda görsel hiyerarşi, ışık-kontrast ve tipografi okunabilirliğini ihmal etmek.'
      ],
      practiceFocus: '3B koordinat/oran dengesini, materyal-ışık ayarlarını ve görsel hiyerarşiyi',
      evalVerb: ['temel eksen, oran ve materyal ayarlarını', 'ışık, kontrast ve bileşen kompozisyonunu', 'kullanıcı odaklı dijital prototip ve render sunumunu']
    },
    'sosyal-medya': {
      label: 'Sosyal Medya ve Dijital Analitik',
      svg: SVGS.mebSocial,
      mistakes: [
        'Hedef kitle ve ölçülebilir KPI (etkileşim oranı, tıklama, dönüşüm) belirlemeden plansız içerik yayınlamak.',
        'Görsel/müzik telif haklarını, KVKK izinlerini ve kriz iletişimi kurallarını göz ardı etmek.'
      ],
      practiceFocus: 'hedef kitle analizini, içerik planlamasını ve KPI metrik yorumlamasını',
      evalVerb: ['temel sosyal medya ve hedef kitle kavramlarını', 'etkileşim oranı (KPI) analizi ve içerik takvimini', 'A/B testli kampanya optimizasyonu ve etik/telif denetimini']
    }
  };

  function resolveMeslekiDomain(course, item) {
    const cid = String(course?.id || '').toLowerCase();
    const txt = (cid + ' ' + (course?.title || '') + ' ' + (item?.unit || '') + ' ' + (item?.kazanim || '')).toLocaleLowerCase('tr');
    // Ünite düzeyinde özel alt-alan tespiti (Veri Tabanı, Ağ, Açık Kaynak İS, Yapay Zekâ)
    if (/(veri\s*taban|veritaban|sql|mysql|pdo|primary\s*key|foreign\s*key|normalizasyon)/.test(txt)) return MESLEKI_DOMAINS.veritabani;
    if (cid !== 'nesnelerin-interneti' && /(ağ\s*sistem|ip\s*adres|ipv4|cidr|tcp\/ip|vlan|router|switch|dns|yerel\s*alan\s*ağı|modem)/.test(txt)) return MESLEKI_DOMAINS.ag;
    if (/(açık\s*kaynak|işletim\s*sistem|linux|ubuntu|pardus|komut\s*satır|chmod|paket\s*yönet)/.test(txt)) return MESLEKI_DOMAINS.os;
    if (/(yapay\s*zek|makine\s*öğren|derin\s*öğren|sinir\s*ağ|prompt)/.test(txt)) return MESLEKI_DOMAINS.ai;
    if (MESLEKI_DOMAINS[cid]) return MESLEKI_DOMAINS[cid];
    if (/programlama|python|algoritma/.test(txt)) return MESLEKI_DOMAINS['programlama-temelleri'];
    if (/nesne|c#|\.net/.test(txt)) return MESLEKI_DOMAINS['nesne-tabanli'];
    if (/web.*program|php/.test(txt)) return MESLEKI_DOMAINS['web-programciligi'];
    if (/web|html|css/.test(txt)) return MESLEKI_DOMAINS['web-tabanli'];
    if (/mobil|android|kotlin/.test(txt)) return MESLEKI_DOMAINS['mobil-uygulamalar'];
    if (/grafik|canlandırma|animasyon/.test(txt)) return MESLEKI_DOMAINS['grafik-canlandirma'];
    if (/robot|arduino/.test(txt)) return MESLEKI_DOMAINS['robotik-kodlama'];
    if (/iot|nesnelerin|esp32/.test(txt)) return MESLEKI_DOMAINS['nesnelerin-interneti'];
    if (/tasarım|cad|blender/.test(txt)) return MESLEKI_DOMAINS['bilgisayarli-tasarim'];
    if (/sosyal\s*medya|pazarlama/.test(txt)) return MESLEKI_DOMAINS['sosyal-medya'];
    return MESLEKI_DOMAINS['bilisim-temelleri'];
  }

  function loadCheckState() {
    try { return JSON.parse(localStorage.getItem('littlecode-v43-mchk') || '{}') || {}; }
    catch { return {}; }
  }
  function saveCheckState(st) {
    try { localStorage.setItem('littlecode-v43-mchk', JSON.stringify(st)); } catch {}
  }

  function renderMeslekiPedagogy(host, course, item) {
    if (!host || !course || !item) return;
    if ((!item.ioSpec || !item.traceSteps) && window.LCV44Quality?.enrichMeslekiCourses) {
      try { window.LCV44Quality.enrichMeslekiCourses([course]); } catch {}
    }
    const dom = resolveMeslekiDomain(course, item);
    const unit = String(item.unit || course.title || '').trim();
    const kaz = String(item.kazanim || '').trim();
    const hasEx = Boolean(item.example && String(item.example).trim());
    const exLine = hasEx ? String(item.example).trim().split('\n').find(l => l.trim() && !/^(#|\/\/)/.test(l.trim())) || '' : '';
    const shortEx = exLine.length > 54 ? exLine.slice(0, 51) + '...' : exLine;

    // Kazanım + örnek odaklı 3 adımlı öz-değerlendirme kontrol listesi
    const checkItems = [
      '"' + unit + '" birimindeki temel kavramları okuyup ' + dom.practiceFocus + ' kendi cümlelerinle özetle.',
      hasEx
        ? 'Örnek uygulamadaki kritik satırı (' + shortEx + ') inceleyip editörde en az bir değeri değiştirerek çıktıyı gözlemle.'
        : 'İnteraktif laboratuvarda "' + kaz + '" kazanımına ait parametreleri/senaryoyu değiştirip sonucu doğrula.',
      'Kazanım değerlendirme sorularını çöz ve sık yapılan 2 hatadan kaçındığını kontrol et.'
    ];

    // Kolay · Orta · İleri hızlı değerlendirme görevleri (item.kazanim ve item.unit'e özel)
    const evalPrompts = [
      {
        lvl: 'Kolay',
        color: '#10b981',
        title: 'Kavramı Tanı ve Özetle',
        desc: '"' + kaz + '" kazanımı kapsamında ' + dom.evalVerb[0] + ' (' + unit + ') 2 maddede açıkla.'
      },
      {
        lvl: 'Orta',
        color: '#f59e0b',
        title: 'Örneği Uyarla ve Test Et',
        desc: hasEx
          ? 'Örnek kodu (' + shortEx + ') farklı bir girdiyle yeniden çalıştırıp ' + dom.evalVerb[1] + ' doğrula.'
          : '"' + unit + '" laboratuvarında yeni bir değer seti deneyip ' + dom.evalVerb[1] + ' karşılaştır.'
      },
      {
        lvl: 'İleri',
        color: '#7c3aed',
        title: 'Gerçek Senaryoya Taşı',
        desc: '"' + kaz + '" kazanımını gerçek bir atölye/okul projesine uygulayarak ' + dom.evalVerb[2] + ' tasarla.'
      }
    ];

    const stateKey = (course.id || 'meb') + '::' + (unit.slice(0, 24) + '|' + kaz.slice(0, 64) + '|' + kaz.length);
    const allChecks = loadCheckState();
    const cur = Array.isArray(allChecks[stateKey]) ? allChecks[stateKey] : [false, false, false];
    const doneCnt = cur.filter(Boolean).length;
    const traceMountHtml = (Array.isArray(item?.traceSteps) && item.traceSteps.length)
      ? '<div data-v44-meb-trace-host></div>'
      : '';
    const ioSpecHtml = renderIoSpecHtml(item?.ioSpec);

    host.innerHTML =
      '<div class="v43-mesleki-ped" style="margin-top:16px;display:grid;gap:12px">' +
        '<div style="padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--surface-2)">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">' +
            '<strong style="font-size:13.5px;color:var(--ink)">🎨 Konuya Özgü Kavram Görseli — ' + esc(dom.label) + '</strong>' +
            '<span style="font-size:11.5px;color:var(--muted)">' + esc(course.grade || 'MEB') + ' • ' + esc(unit) + '</span>' +
          '</div>' +
          '<div style="display:flex;justify-content:center;overflow-x:auto">' + dom.svg + '</div>' +
        '</div>' +

        traceMountHtml +
        ioSpecHtml +

        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px">' +
          '<div style="padding:12px 14px;border-radius:12px;background:rgba(245,158,11,.08);border:1px solid rgba(245,158,11,.32)">' +
            '<strong style="display:block;margin-bottom:6px;color:#b45309">⚠ Sık Yapılan Hatalar (' + esc(course.title) + ')</strong>' +
            '<ul style="margin:0;padding-left:18px;font-size:13px;display:grid;gap:5px">' +
              dom.mistakes.map(m => '<li>' + esc(m) + '</li>').join('') +
            '</ul>' +
          '</div>' +

          '<div style="padding:12px 14px;border-radius:12px;background:rgba(16,185,129,.08);border:1px solid rgba(16,185,129,.3)">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px">' +
              '<strong style="color:#047857">✅ Kazanım Uygulama Kontrol Listesi</strong>' +
              '<span id="v43ChkBadge" style="font-size:11.5px;font-weight:700;color:#047857">' + doneCnt + '/3</span>' +
            '</div>' +
            '<div style="display:grid;gap:6px;font-size:12.5px">' +
              checkItems.map((txt, ci) =>
                '<label style="display:flex;align-items:flex-start;gap:8px;cursor:pointer;line-height:1.4">' +
                  '<input type="checkbox" data-v43-mchk="' + ci + '"' + (cur[ci] ? ' checked' : '') + ' style="margin-top:2px;accent-color:#059669">' +
                  '<span>' + esc(txt) + '</span>' +
                '</label>'
              ).join('') +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div style="padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--surface-2)">' +
          '<strong style="display:block;font-size:13.5px;margin-bottom:8px">🎯 Hızlı Değerlendirme ve Geliştirme Görevleri (Kolay · Orta · İleri)</strong>' +
          '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px">' +
            evalPrompts.map(p =>
              '<div style="padding:10px;border-radius:10px;background:var(--surface);border:1px solid var(--line);display:grid;gap:4px;font-size:12.5px">' +
                '<span style="font-weight:800;color:' + p.color + '">● ' + p.lvl + ' — ' + esc(p.title) + '</span>' +
                '<p style="margin:0;color:var(--muted)">' + esc(p.desc) + '</p>' +
              '</div>'
            ).join('') +
          '</div>' +
        '</div>' +
      '</div>';

    const mebTraceHost = host.querySelector('[data-v44-meb-trace-host]');
    if (mebTraceHost && Array.isArray(item?.traceSteps) && window.LCV44Quality?.renderInteractiveTrace) {
      window.LCV44Quality.renderInteractiveTrace(mebTraceHost, unit + ' — ' + kaz.slice(0, 56), item.traceSteps);
    }

    const badge = host.querySelector('#v43ChkBadge');
    host.querySelectorAll('[data-v43-mchk]').forEach(cb => {
      cb.onchange = () => {
        const idx = Number(cb.dataset.v43Mchk);
        cur[idx] = cb.checked;
        allChecks[stateKey] = cur;
        saveCheckState(allChecks);
        if (badge) badge.textContent = cur.filter(Boolean).length + '/3';
      };
    });
  }

  window.LCV42Pedagogy = {
    explainLine,
    renderCommonMistakes,
    renderLineExplainer,
    renderLevelDrills,
    renderMeslekiPedagogy
  };
})();
