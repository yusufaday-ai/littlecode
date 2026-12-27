// LittleCode — 11. Sınıf Mesleki Dersler Verisi (3 Ders, 97 Kazanım — MEB Yıllık Plan Uyumlu)
window.MESLEKI_COURSES = window.MESLEKI_COURSES || [];
window.MESLEKI_COURSES.push(
  {
    id: 'web-tabanli',
    title: 'Web Tabanlı Uygulama Geliştirme',
    grade: '11. Sınıf',
    hours: '8 Saat/Hafta',
    icon: '🌐',
    color: '#0284c7',
    defaultMode: 'html',
    proUrl: 'css-atolyesi.html',
    desc: 'Web temel kavramları, tasarım ilkeleri, HTML5, CSS3, JavaScript etkileşimi ve ASP.NET Core MVC tabanlı arka uç web uygulama geliştirme.',
    items: [
      {
        unit: 'TEMEL KAVRAMLAR',
        kazanim: 'Web Sayfası yayınlama ile ilgili temel kavramları açıklar.',
        topics: [
          '1.1. Web Sayfası Yayınlamada Temel Kavramlar',
          '1.1.1. Web Sayfası',
          '1.1.2. Web Sitesi',
          '1.1.3. Alan Adı (Domain)',
          '1.1.4. Alan Adı Uzantıları',
          '1.1.5. Alan Adı Alma İşlemi',
          '1.1.6. Hosting (Web Sitesi Barındırma)',
          '1.2. Web Yazılımcısı Rolleri',
          '1.3. İşaretleme Dili (HTML)',
          '1.3.1.HTML Editörleri',
          '1.4. CSS [Cascaded Style Sheet(Basamaklı Stil Şablonu)]',
          '1.5. WYSIWYG [What You See Is What You Get (Editörler)]'
        ],
        mode: 'html',
        theory: 'Bir web projesinin internette herkes tarafından erişilebilir olması için **web sayfası**, **web sitesi**, **alan adı (domain)**, **DNS** ve **barındırma (hosting)** kavramları birlikte çalışır. Tek bir HTML belgesi web sayfasını, birbiriyle bağlantılı sayfalar bütünü ise web sitesini oluşturur. Alan adı (`ornek.edu.tr`, `littlecode.com`), sunucunun sayısal IP adresi yerine insanların hatırlayabileceği adrestir; hosting ise HTML/CSS/JS ve arka uç dosyalarının 7/24 saklanıp HTTP/HTTPS üzerinden ziyaretçilere sunulduğu sunucu alanıdır. Alan adı tescili Türkiye’de TRABİS onaylı kayıt kuruluşlarından, küresel uzantılar ise ICANN akredite firmalardan yapılır.',
        points: [
          '**Alan adı uzantıları** sitenin amacını belirtir: `.com` ticari, `.edu.tr` üniversite, `.k12.tr` okul, `.gov.tr` kamu, `.org` kâr amacı gütmeyen kuruluşlar içindir.',
          '**Hosting (Barındırma)** hizmeti, site dosyalarının sunucuda depolanmasını ve internet üzerinden HTTP/HTTPS ile yayınlanmasını sağlar.',
          '**DNS (Alan Adı Sistemi)**, tarayıcıya yazılan alan adını ilgili hosting sunucusunun IP adresine (A/AAAA kayıtlarıyla) çevirir.',
          '**SSL/TLS sertifikası** kurulu bir hosting, verileri şifreleyerek sitenin `https://` güvenliğiyle yayınlanmasını garanti eder.'
        ],
        tip: 'Sınavlarda alan adı (adres) ile hosting (dosyaların barındırıldığı sunucu) farkı sık sorulur: alan adı evin adresi, hosting ise evin kendisidir.',
        example: '<div class="kart">\n  <h2>Web Yayınlama Kartı</h2>\n  <p><strong>Alan Adı:</strong> bilisim.k12.tr</p>\n  <p><strong>Hosting:</strong> Linux SSD Sunucu (HTTPS)</p>\n</div>',
        exampleOut: 'Alan adı ve hosting bilgilerini gösteren web yayınlama kartı.',
        starter: '<div class="kart">\n  <h2>Proje Yayın Bilgisi</h2>\n  <p><strong>Alan Adı:</strong> ...</p>\n  <p><strong>Hosting:</strong> ...</p>\n</div>',
        solution: '<div class="kart">\n  <h2>Okul Web Projesi</h2>\n  <p><strong>Alan Adı:</strong> atolyemiz.edu.tr</p>\n  <p><strong>Hosting:</strong> Bulut Web Barındırma</p>\n  <p><strong>Durum:</strong> Yayında (HTTPS)</p>\n</div>',
        task: 'Kart içine kendi okul/proje alan adını (`.edu.tr` veya `.com` uzantılı) ve hosting türünü yazarak önizlemeyi oluştur.',
        hint: '`<p><strong>Alan Adı:</strong> atolyemiz.edu.tr</p>` şeklinde alan adı ve hosting satırlarını doldur.',
        check: { contains: ['alan adı', 'hosting', '.'] },
        eval: [
          {
            q: 'Web sitesi dosyalarının internet üzerinde 7/24 saklanıp ziyaretçilere sunulmasını sağlayan hizmet hangisidir?',
            opts: ['Alan adı (Domain)', 'Barındırma (Hosting)', 'Tarayıcı önbelleği', 'WYSIWYG editör'],
            ans: 1,
            exp: 'Hosting (barındırma), web sitesi dosyalarının sunucularda depolanıp internetten erişilebilir kılınmasıdır.'
          },
          {
            q: 'Türkiye’deki resmî devlet kurumlarının web sitelerinde kullanılan alan adı uzantısı hangisidir?',
            opts: ['.com.tr', '.org.tr', '.gov.tr', '.net.tr'],
            ans: 2,
            exp: '`.gov.tr` kamu kurumları, `.edu.tr` üniversiteler, `.k12.tr` ise ilk ve ortaöğretim kurumları için kullanılır.'
          },
          {
            q: 'Tarayıcı adres çubuğuna yazılan `okul.k12.tr` alan adını ilgili web sunucusunun sayısal IP adresine dönüştüren sistem hangisidir?',
            opts: ['CSS', 'DNS', 'HTML5', 'FTP'],
            ans: 1,
            exp: 'DNS (Domain Name System), alan adlarını sunucuların sayısal IP adreslerine çevirerek istemcinin doğru hosting sunucusuna ulaşmasını sağlar.'
          }
        ]
      },
      {
        unit: 'TEMEL KAVRAMLAR',
        kazanim: 'Web yazılımcısı rollerini açıklar.',
        topics: [
          '1.1. Web Sayfası Yayınlamada Temel Kavramlar',
          '1.1.1. Web Sayfası',
          '1.1.2. Web Sitesi',
          '1.1.3. Alan Adı (Domain)',
          '1.1.4. Alan Adı Uzantıları',
          '1.1.5. Alan Adı Alma İşlemi',
          '1.1.6. Hosting (Web Sitesi Barındırma)',
          '1.2. Web Yazılımcısı Rolleri',
          '1.3. İşaretleme Dili (HTML)',
          '1.3.1.HTML Editörleri',
          '1.4. CSS [Cascaded Style Sheet(Basamaklı Stil Şablonu)]',
          '1.5. WYSIWYG [What You See Is What You Get (Editörler)]'
        ],
        mode: 'html',
        theory: 'Modern web projeleri tek bir aşamadan oluşmaz; uzmanlık alanlarına göre **Front-End (Ön Yüz)**, **Back-End (Arka Uç)** ve **Full-Stack (Tam Yığın)** geliştirici rolleri tanımlanır. Front-End geliştirici kullanıcının tarayıcıda gördüğü arayüzü HTML, CSS ve JavaScript ile oluşturur; erişilebilirlik ve duyarlı tasarımdan sorumludur. Back-End geliştirici sunucu mantığı, kimlik doğrulama, REST API ve veritabanı işlemlerini (ASP.NET Core, PHP, SQL) yönetir. Full-Stack geliştirici ise hem istemci hem sunucu katmanında bütüncül çözüm üretir; büyük ekiplerde UI/UX tasarımcısı ve DevOps uzmanı da sürece katılır.',
        points: [
          '**Front-End Geliştirici:** Kullanıcı arayüzü, duyarlı yerleşim ve tarayıcı içi etkileşimden sorumludur (HTML5, CSS3, JavaScript).',
          '**Back-End Geliştirici:** Sunucu, API, güvenlik, iş kuralları ve veritabanı katmanını kodlar (C#/.NET Core, PHP, SQL).',
          '**Full-Stack Geliştirici:** Hem ön yüzü hem arka ucu geliştirerek uçtan uca web uygulaması üretebilir.',
          '**UI/UX Tasarımcı ve DevOps:** UI/UX kullanıcı deneyimini ve arayüz prototipini hazırlar; DevOps yayınlama ve sunucu sürekliliğini yönetir.'
        ],
        tip: 'Tarayıcıda çalışan her şey Front-End, sunucuda çalışıp veritabanıyla konuşan her şey Back-End sorumluluğundadır.',
        example: '<div class="kutu-grup">\n  <div>Front-End<br><small>HTML • CSS • JS</small></div>\n  <div>Back-End<br><small>.NET Core • SQL</small></div>\n  <div>Full-Stack<br><small>Ön Yüz + Arka Uç</small></div>\n</div>',
        exampleOut: 'Üç temel web geliştirici rolünü yan yana gösteren kutu grubu.',
        starter: '<div class="kutu-grup">\n  <div>Front-End<br><small>...</small></div>\n  <div>Back-End<br><small>...</small></div>\n  <div>Full-Stack<br><small>...</small></div>\n</div>',
        solution: '<div class="kutu-grup">\n  <div>Front-End<br><small>HTML5, CSS3, JavaScript</small></div>\n  <div>Back-End<br><small>ASP.NET Core, PHP, SQL</small></div>\n  <div>Full-Stack<br><small>Tüm Katmanlar</small></div>\n</div>',
        task: 'Üç web geliştirici rolünün altına her rolün kullandığı en az bir teknoloji adını (`HTML`, `SQL`, `Full-Stack` vb.) ekleyerek tabloyu tamamla.',
        hint: 'Front-End kutusuna HTML/CSS/JS, Back-End kutusuna .NET Core veya SQL yaz.',
        check: { contains: ['front-end', 'back-end', 'full-stack'] },
        eval: [
          {
            q: 'Veritabanı sorguları, oturum güvenliği ve sunucu API katmanını geliştiren rol hangisidir?',
            opts: ['Front-End Geliştirici', 'Back-End Geliştirici', 'Grafik Tasarımcı', 'İçerik Editörü'],
            ans: 1,
            exp: 'Sunucu tarafı iş mantığı ve veritabanı yönetimi Back-End (Arka Uç) geliştiricinin görevidir.'
          },
          {
            q: 'Hem ön yüz (Front-End) hem arka uç (Back-End) geliştirebilen yazılımcıya ne ad verilir?',
            opts: ['Sistem Yöneticisi', 'Test Uzmanı', 'Full-Stack Geliştirici', 'Ağ Uzmanı'],
            ans: 2,
            exp: 'Full-Stack (Tam Yığın) geliştirici, bir web uygulamasının istemci ve sunucu katmanlarının tamamında geliştirme yapar.'
          }
        ]
      },
      {
        unit: 'TEMEL KAVRAMLAR',
        kazanim: 'İşaretleme Dili(HTML) kodlarının kullanılabileceği editörlere örnek verir.',
        topics: [
          '1.1. Web Sayfası Yayınlamada Temel Kavramlar',
          '1.1.1. Web Sayfası',
          '1.1.2. Web Sitesi',
          '1.1.3. Alan Adı (Domain)',
          '1.1.4. Alan Adı Uzantıları',
          '1.1.5. Alan Adı Alma İşlemi',
          '1.1.6. Hosting (Web Sitesi Barındırma)',
          '1.2. Web Yazılımcısı Rolleri',
          '1.3. İşaretleme Dili (HTML)',
          '1.3.1.HTML Editörleri',
          '1.4. CSS [Cascaded Style Sheet(Basamaklı Stil Şablonu)]',
          '1.5. WYSIWYG [What You See Is What You Get (Editörler)]'
        ],
        mode: 'html',
        theory: '**HTML (HyperText Markup Language — Zengin Metin İşaretleme Dili)** düz metin tabanlı bir işaretleme dilidir; bu nedenle Windows Not Defteri gibi temel metin düzenleyicilerde bile yazılabilir. Ancak profesyonel üretimde sözdizimi renklendirme, otomatik etiket kapatma, Emmet kısayolları, hata denetimi (linting) ve canlı önizleme (Live Server) sunan **Visual Studio Code**, **Sublime Text**, **Notepad++**, **WebStorm** veya **Visual Studio** gibi kod editörleri kullanılır. Bu araçlar geliştirme hızını artırırken yazım kaynaklı hataları anında yakalar.',
        points: [
          '**HTML bir programlama dili değil, işaretleme dilidir;** tarayıcıya başlık, paragraf, görsel, form ve bağlantı yapısını bildirir.',
          '**Visual Studio Code (VS Code)** ücretsiz yapısı, Emmet desteği, Live Server eklentisi ve yerleşik terminali ile en yaygın modern HTML editörüdür.',
          '**Notepad++ ve Sublime Text** düşük sistem kaynağı tüketen hafif, hızlı metin tabanlı kod düzenleyicilerdir.',
          'Kod yazılan dosyalar mutlaka `.html` veya `.htm` uzantısıyla ve **UTF-8** karakter kodlamasıyla kaydedilmelidir.'
        ],
        tip: 'VS Code içinde boş bir `.html` dosyasına `!` yazıp Tab tuşuna bastığında temel HTML5 iskeleti otomatik oluşur.',
        example: '<div class="kart">\n  <h3>Popüler HTML Kod Editörleri</h3>\n  <ul>\n    <li><strong>Visual Studio Code:</strong> Ücretsiz, eklenti destekli</li>\n    <li><strong>Notepad++:</strong> Hafif ve hızlı metin editörü</li>\n    <li><strong>Sublime Text:</strong> Çoklu imleç ve yüksek hız</li>\n  </ul>\n</div>',
        exampleOut: 'HTML editörlerini listeleyen kart.',
        starter: '<div class="kart">\n  <h3>Kullandığım HTML Editörleri</h3>\n  <ul>\n    <li>...</li>\n  </ul>\n</div>',
        solution: '<div class="kart">\n  <h3>Kullandığım HTML Editörleri</h3>\n  <ul>\n    <li>Visual Studio Code</li>\n    <li>Notepad++</li>\n    <li>Sublime Text</li>\n  </ul>\n</div>',
        task: '`<ul>` listesi içine en az 3 HTML editörü (`Visual Studio Code`, `Notepad++`, `Sublime Text` vb.) ekleyerek listeyi oluştur.',
        hint: 'Her editörü ayrı bir `<li>...</li>` etiketi içine yaz.',
        check: { contains: ['<ul>', '<li>', 'visual studio'] },
        eval: [
          {
            q: 'HTML dosyalarının tarayıcı tarafından web sayfası olarak açılabilmesi için hangi uzantıyla kaydedilmesi gerekir?',
            opts: ['.docx', '.html', '.exe', '.xlsx'],
            ans: 1,
            exp: 'HTML belgeleri `.html` veya `.htm` uzantısıyla kaydedilir.'
          },
          {
            q: 'Aşağıdakilerden hangisi HTML kodları yazmak için kullanılan popüler bir kod editörüdür?',
            opts: ['Visual Studio Code', 'Windows Media Player', 'Paint', 'Hesap Makinesi'],
            ans: 0,
            exp: 'Visual Studio Code, sözdizimi renklendirme ve Emmet desteğiyle HTML geliştirme için yaygın kullanılan bir kod editörüdür.'
          }
        ]
      },
      {
        unit: 'TEMEL KAVRAMLAR',
        kazanim: 'Basamaklı stil şablonu (CSS – Cascaded Style Sheet) kavramını açıklar.',
        topics: [
          '1.1. Web Sayfası Yayınlamada Temel Kavramlar',
          '1.1.1. Web Sayfası',
          '1.1.2. Web Sitesi',
          '1.1.3. Alan Adı (Domain)',
          '1.1.4. Alan Adı Uzantıları',
          '1.1.5. Alan Adı Alma İşlemi',
          '1.1.6. Hosting (Web Sitesi Barındırma)',
          '1.2. Web Yazılımcısı Rolleri',
          '1.3. İşaretleme Dili (HTML)',
          '1.3.1.HTML Editörleri',
          '1.4. CSS [Cascaded Style Sheet(Basamaklı Stil Şablonu)]',
          '1.5. WYSIWYG [What You See Is What You Get (Editörler)]'
        ],
        mode: 'html',
        theory: '**CSS (Cascading Style Sheets — Basamaklı Stil Şablonu)**, HTML ile oluşturulan içerik iskeletinin renk, yazı tipi, iç/dış boşluk, hizalama, animasyon ve farklı ekran boyutlarına uyumunu tanımlayan görsel sunum dilidir. İçerik (HTML) ile görünümü (CSS) birbirinden ayırmak, tek bir haricî `.css` dosyasını düzenleyerek yüzlerce web sayfasının temasını saniyeler içinde güncelleme olanağı verir. "Basamaklı (Cascading)" kavramı ise bir elemana birden fazla kural etki ettiğinde özgüllük (specificity), kaynak sırası ve kalıtım kurallarına göre nihai görünümün belirlenmesini ifade eder.',
        points: [
          '**HTML iskeleti, CSS görünümü belirler:** Aynı HTML belgesi farklı CSS dosyalarıyla bambaşka tasarımlara (ör. açık/koyu tema) bürünebilir.',
          '**Basamaklı (Cascading) yapı**, çakışan kurallarda özgüllük (`#id` > `.sınıf` > etiket) ve yazım sırasına göre baskın stili belirler.',
          '**Sözdizimi:** CSS kuralları `seçici { özellik: değer; }` yapısında yazılır ve her bildirim noktalı virgül (`;`) ile sonlandırılır.',
          '**Bakım ve hız:** Haricî CSS dosyaları tarayıcı önbelleğinde saklandığı için tekrar ziyaretlerde sayfa açılış hızını yükseltir.'
        ],
        tip: 'HTML yapıyı, CSS görünümü, JavaScript ise davranışı yönetir — bu üçlü ayrım modern web mimarisinin temelidir.',
        example: '<style>\n  .stil-kutu { background: #e0f2fe; color: #0369a1; padding: 14px; border-radius: 10px; border-left: 5px solid #0284c7; }\n</style>\n<div class="stil-kutu">\n  <h3>CSS ile Biçimlendirilmiş Kutu</h3>\n  <p>HTML içeriği aynı kalırken CSS ile renk ve kenarlık eklendi.</p>\n</div>',
        exampleOut: 'Mavi tonlu, sol şeritli CSS biçimlendirmeli bilgi kutusu.',
        starter: '<style>\n  .stil-kutu { padding: 12px; }\n</style>\n<div class="stil-kutu">\n  <h3>CSS Örneği</h3>\n  <p>Bu kutuya arka plan rengi ve yazı rengi ekle.</p>\n</div>',
        solution: '<style>\n  .stil-kutu { background: #dcfce7; color: #166534; padding: 14px; border-radius: 10px; border: 2px solid #22c55e; }\n</style>\n<div class="stil-kutu">\n  <h3>CSS Örneği</h3>\n  <p>Arka plan rengi, yazı rengi ve kenarlık başarıyla uygulandı.</p>\n</div>',
        task: '`<style>` içindeki `.stil-kutu` kuralına `background`, `color` ve `border-radius` özelliklerini ekleyerek kutuyu biçimlendir.',
        hint: '`.stil-kutu { background: #dcfce7; color: #166534; border-radius: 10px; padding: 14px; }` biçiminde yaz.',
        check: { contains: ['<style>', 'background', 'color', 'border-radius'] },
        eval: [
          {
            q: 'Web geliştirmede CSS kullanmanın en temel amacı aşağıdakilerden hangisidir?',
            opts: ['Veritabanı tabloları oluşturmak', 'HTML içeriğinin görsel sunumunu ve yerleşimini biçimlendirmek', 'Alan adı satın almak', 'Sunucu işletim sistemi kurmak'],
            ans: 1,
            exp: 'CSS, HTML öğelerinin renk, tipografi, yerleşim ve duyarlılık gibi görsel özelliklerini tanımlar.'
          },
          {
            q: 'CSS kısaltmasının açılımı hangisidir?',
            opts: ['Computer Style System', 'Cascading Style Sheets', 'Creative Script Standard', 'Central Server Style'],
            ans: 1,
            exp: 'CSS, Cascading Style Sheets (Basamaklı Stil Şablonları) ifadesinin kısaltmasıdır.'
          },
          {
            q: 'İçerik (HTML) ile görünümü (CSS) ayrı dosyalarda tutmanın en büyük avantajı nedir?',
            opts: ['Tek bir haricî CSS dosyasını değiştirerek tüm sitenin tasarımını merkezi olarak güncelleyebilmek', 'HTML etiketlerine gerek kalmaması', 'Tarayıcıya ihtiyaç duymadan çalışması', 'Veritabanı şifrelemesi sağlaması'],
            ans: 0,
            exp: 'Ayrım ilkesi (Separation of Concerns), tek bir stil dosyasıyla yüzlerce sayfanın görünümünü tutarlı ve hızlı yönetmeyi sağlar.'
          }
        ]
      },
      {
        unit: 'TEMEL KAVRAMLAR',
        kazanim: 'WYSIWYG (What you see is what you get) editör kullanımını açıklar.',
        topics: [
          '1.1. Web Sayfası Yayınlamada Temel Kavramlar',
          '1.1.1. Web Sayfası',
          '1.1.2. Web Sitesi',
          '1.1.3. Alan Adı (Domain)',
          '1.1.4. Alan Adı Uzantıları',
          '1.1.5. Alan Adı Alma İşlemi',
          '1.1.6. Hosting (Web Sitesi Barındırma)',
          '1.2. Web Yazılımcısı Rolleri',
          '1.3. İşaretleme Dili (HTML)',
          '1.3.1.HTML Editörleri',
          '1.4. CSS [Cascaded Style Sheet(Basamaklı Stil Şablonu)]',
          '1.5. WYSIWYG [What You See Is What You Get (Editörler)]'
        ],
        mode: 'html',
        theory: '**WYSIWYG (What You See Is What You Get — Ne Görüyorsan Onu Alırsın)** editörleri, kullanıcıya doğrudan HTML/CSS kodu yazmadan sürükle-bırak bileşenleri ve görsel araç çubuklarıyla sayfa tasarlama imkânı sunar (örn. Adobe Dreamweaver tasarım görünümü, WordPress Gutenberg blok editörü, Elementor, Wix). Hızlı prototipleme ve içerik yöneticilerinin kolay güncelleme yapabilmesi gibi avantajlar sağlasa da otomatik üretilen HTML kodları zaman zaman gereksiz kapsayıcılar ve satır içi stiller içerebilir; bu nedenle performans, SEO ve erişilebilirlik için temel kod bilgisi şarttır.',
        points: [
          '**Avantajı:** Kod yazmadan hızlı görsel tasarım, blok yerleşimi ve anlık önizleme sunar.',
          '**Dezavantajı:** Gereksiz iç içe `<div>` ve satır içi stiller üretebilir; özel performans ve erişilebilirlik iyileştirmelerinde kod müdahalesi gerekir.',
          '**Hibrit kullanım:** Dreamweaver gibi profesyonel araçlar Kod (Code), Bölünmüş (Split) ve Tasarım (Design/WYSIWYG) görünümlerini birlikte sunar.',
          '**Kullanım alanı:** Haber/blog içerik girişlerinde WYSIWYG pratiktir; özgün web uygulamalarında kod editörleri (VS Code) tercih edilir.'
        ],
        tip: 'WYSIWYG araçları hızlı içerik girişi için idealdir; ancak profesyonel web geliştiriciler arka planda oluşan HTML/CSS kodunu mutlaka denetler.',
        example: '<div class="kart">\n  <h3>Kod Editörü vs WYSIWYG</h3>\n  <table border="1" cellpadding="6" style="border-collapse:collapse;width:100%">\n    <tr><th>Özellik</th><th>Kod Editörü</th><th>WYSIWYG</th></tr>\n    <tr><td>Kontrol</td><td>Tam kontrol</td><td>Görsel araçlarla sınırlı</td></tr>\n    <tr><td>Hız</td><td>Kod bilgisi gerekir</td><td>Sürükle-bırak ile hızlı</td></tr>\n  </table>\n</div>',
        exampleOut: 'Kod editörü ve WYSIWYG editörü karşılaştıran tablo.',
        starter: '<div class="kart">\n  <h3>WYSIWYG Karşılaştırma</h3>\n  <table border="1" cellpadding="6" style="border-collapse:collapse;width:100%">\n    <tr><th>Editör Türü</th><th>Örnek Araç</th></tr>\n    <tr><td>...</td><td>...</td></tr>\n  </table>\n</div>',
        solution: '<div class="kart">\n  <h3>WYSIWYG Karşılaştırma</h3>\n  <table border="1" cellpadding="6" style="border-collapse:collapse;width:100%">\n    <tr><th>Editör Türü</th><th>Örnek Araç</th></tr>\n    <tr><td>Kod Editörü</td><td>VS Code</td></tr>\n    <tr><td>WYSIWYG Editör</td><td>Dreamweaver / WordPress</td></tr>\n  </table>\n</div>',
        task: 'Karşılaştırma tablosuna hem bir Kod Editörü hem bir WYSIWYG editör örneği satırı (`<tr><td>...</td></tr>`) ekle.',
        hint: 'Tabloya `WYSIWYG` ve `Kod Editörü` için iki ayrı `<tr>` satırı yaz.',
        check: { contains: ['<table', 'wysiwyg', '<tr>'] },
        eval: [
          {
            q: 'WYSIWYG ifadesinin Türkçe karşılığı aşağıdakilerden hangisidir?',
            opts: ['Önce kodla sonra derle', 'Ne görüyorsan onu alırsın', 'Sunucuda derlenen sayfa', 'Yalnızca metin tabanlı düzenleyici'],
            ans: 1,
            exp: 'WYSIWYG (What You See Is What You Get), tasarım ekranında görülen düzenin yayınlandığında aynen elde edilmesini ifade eder.'
          },
          {
            q: 'WYSIWYG editörlerin saf kod editörlerine göre olası dezavantajı hangisidir?',
            opts: ['Tarayıcıda hiç çalışmaması', 'Otomatik üretilen kodda gereksiz etiket ve şişkinlik oluşabilmesi', 'Metin eklenememesi', 'Görsel eklenememesi'],
            ans: 1,
            exp: 'Görsel editörler bazen temiz olmayan veya fazladan satır içi stil içeren HTML kodu üretebilir.'
          }
        ]
      },
      {
        unit: 'WEB TASARIM İLKELERİ',
        kazanim: 'Tasarım açısından içeriğin önemini açıklar.',
        topics: [
          '2.1. İçerik',
          '2.2. Tasarım',
          '2.3. Biçimsellik',
          '2.3.1. Tipografi',
          '2.3.2. İçerik-Tasarım İlişkisi',
          '2.3.3. Renk Düzeni ve Okunabilirlik',
          '2.4. İşlevsellik ve Kullanılabilirlik',
          '2.5. Güncellik',
          '2.6. Uygunluk ve Güvenilirlik',
          '2.7. Uyumluluk',
          '2.7.1. Tarayıcı Uyumluluğu',
          '2.7.2. Duyarlı (Responsive) Tasarım'
        ],
        mode: 'html',
        theory: 'Web tasarımında **"İçerik kraldır"** ilkesi temel kabul edilir: Bir web sitesi görsel efektler açısından ne kadar etkileyici olursa olsun, ziyaretçinin aradığı doğru, özgün, sade ve güncel bilgiyi sunmuyorsa amacına ulaşamaz. İyi kurgulanmış bir içerik hiyerarşisi (anlamlı başlıklar, kısa paragraflar, madde listeleri, tablolar ve konuyla ilgili optimize görseller) kullanıcıların bilgiye saniyeler içinde ulaşmasını sağlar; aynı zamanda arama motorlarının (SEO) sayfayı doğru indeksleyip üst sıralarda göstermesini doğrudan destekler.',
        points: [
          '**Özgün, doğru ve güncel içerik** ziyaretçinin sitede kalma süresini, dönüşüm oranını ve kurumsal güvenini artırır.',
          '**Taranabilir (scannable) metin yapısı:** Uzun bloklar yerine açıklayıcı alt başlıklar, kısa paragraflar ve madde işaretleri kullanılmalıdır.',
          '**İçerik-tasarım dengesi:** Görsel süslemeler mesajın önüne geçmemeli; tasarım içeriğin okunmasını kolaylaştırmalıdır.',
          '**SEO katkısı:** Anlamlı başlıklar ve kopya olmayan özgün metinler arama motorlarında organik görünürlüğü güçlendirir.'
        ],
        tip: 'Web kullanıcıları sayfayı satır satır okumak yerine önce başlık ve öne çıkan kelimeleri tarar (F-deseni).',
        example: '<article class="kart">\n  <h2>Bilişim Atölyesi Duyurusu</h2>\n  <p><strong>Özet:</strong> 11. sınıf proje sergisi Cuma günü 14.00’te başlıyor.</p>\n  <ul>\n    <li>Web ve Mobil proje sunumları</li>\n    <li>Canlı demo masaları</li>\n  </ul>\n</article>',
        exampleOut: 'Başlık, kısa özet ve madde işaretleriyle taranabilir içerik kartı.',
        starter: '<article class="kart">\n  <h2>...</h2>\n  <p>...</p>\n</article>',
        solution: '<article class="kart">\n  <h2>Web Proje Yarışması</h2>\n  <p><strong>Amaç:</strong> Öğrencilerin özgün içerikli web siteleri geliştirmesini teşvik etmek.</p>\n  <ul>\n    <li>Başvuru son tarihi: 15 Mayıs</li>\n    <li>Değerlendirme: İçerik, tasarım ve erişilebilirlik</li>\n  </ul>\n</article>',
        task: '`<article>` içinde net bir başlık (`<h2>`), kısa bir özet paragrafı (`<p>`) ve en az iki maddelik (`<ul><li>`) taranabilir duyuru içeriği hazırla.',
        hint: 'Başlık + kısa paragraf + `<ul><li>...</li></ul>` yapısını kullan.',
        check: { contains: ['<article', '<h2>', '<p>', '<li>'] },
        eval: [
          {
            q: 'Web tasarımında içeriğin okunabilir ve taranabilir olması için en uygun yöntem hangisidir?',
            opts: ['Tüm metni tek ve çok uzun bir paragraf olarak yazmak', 'Anlamlı başlıklar, kısa paragraflar ve madde listeleri kullanmak', 'Arka planla aynı renkte metin kullanmak', 'Metin yerine yalnızca yanıp sönen animasyon eklemek'],
            ans: 1,
            exp: 'Başlık hiyerarşisi, kısa paragraflar ve listeler kullanıcıların aradığı bilgiye saniyeler içinde ulaşmasını sağlar.'
          },
          {
            q: 'Bir web sitesinde özgün ve kaliteli içerik sunmanın temel katkısı nedir?',
            opts: ['Sunucu belleğini büyütür', 'Kullanıcı güvenini ve arama motoru sıralamasını artırır', 'HTML etiketlerine olan ihtiyacı kaldırır', 'İnternet hızını iki katına çıkarır'],
            ans: 1,
            exp: 'Özgün, doğru ve güncel içerik hem ziyaretçi memnuniyetini hem SEO performansını artırır.'
          }
        ]
      },
      {
        unit: 'WEB TASARIM İLKELERİ',
        kazanim: 'Tasarımda yerleşim planını uygun bir şekilde olmasını sağlar.',
        topics: [
          '2.1. İçerik',
          '2.2. Tasarım',
          '2.3. Biçimsellik',
          '2.3.1. Tipografi',
          '2.3.2. İçerik-Tasarım İlişkisi',
          '2.3.3. Renk Düzeni ve Okunabilirlik',
          '2.4. İşlevsellik ve Kullanılabilirlik',
          '2.5. Güncellik',
          '2.6. Uygunluk ve Güvenilirlik',
          '2.7. Uyumluluk',
          '2.7.1. Tarayıcı Uyumluluğu',
          '2.7.2. Duyarlı (Responsive) Tasarım'
        ],
        mode: 'html',
        theory: 'Etkili bir **yerleşim planı (layout)**, sayfadaki temel yapı taşlarının (üst bilgi/logo, navigasyon menüsü, ana içerik, yan sütun ve alt bilgi) dengeli, hizalı ve yeterli **beyaz boşluk (whitespace)** ile kurgulanmasıdır. Izgara (grid) temelli yerleşim insan gözünü doğal okuma akışı (F veya Z deseni) boyunca yönlendirir, görsel karmaşayı önler ve kullanıcının hedeflediği eylem düğmesini (CTA) tereddüt etmeden bulmasını sağlar. Kodlamaya geçmeden önce tel kafes (wireframe) çizmek yerleşim hatalarını erken aşamada yakalar.',
        points: [
          '**Görsel hiyerarşi ve denge:** En önemli bilgi ve çağrı alanları üstte (above the fold), yardımcı bilgiler yan veya alt alanlarda konumlandırılır.',
          '**Beyaz boşluk (negatif alan):** Öğeler arasında yeterli nefes alma alanı bırakmak bilişsel yükü azaltır ve okunabilirliği yükseltir.',
          '**Sayfalar arası tutarlılık:** Logo, menü ve alt bilgi sitenin tüm sayfalarında aynı konumda kalarak gezinmeyi öngörülebilir kılar.',
          '**Anlamsal yerleşim:** `<header>`, `<nav>`, `<main>`, `<aside>` ve `<footer>` yapıları yerleşim planını koda temiz biçimde aktarır.'
        ],
        tip: 'Kodlamaya geçmeden önce kağıt veya Figma üzerinde kutu yerleşimini (wireframe) çizmek geliştirme süresini yarıya indirir.',
        example: '<header style="background:#0284c7;color:#fff;padding:10px;border-radius:8px">Üst Bilgi &amp; Menü</header>\n<div style="display:flex;gap:10px;margin:10px 0">\n  <main style="flex:2;background:#f1f5f9;padding:12px;border-radius:8px">Ana İçerik Alanı</main>\n  <aside style="flex:1;background:#e0f2fe;padding:12px;border-radius:8px">Yan Menü</aside>\n</div>\n<footer style="background:#1e293b;color:#fff;padding:8px;border-radius:8px;text-align:center">Alt Bilgi</footer>',
        exampleOut: 'Header, ana içerik + yan sütun ve footer bölümlerinden oluşan düzenli yerleşim.',
        starter: '<header style="background:#0284c7;color:#fff;padding:10px">Üst Bilgi</header>\n<main style="padding:12px">Ana İçerik</main>\n<!-- Alt bilgi (footer) ekle -->',
        solution: '<header style="background:#0284c7;color:#fff;padding:10px;border-radius:8px">Site Başlığı</header>\n<div style="display:flex;gap:10px;margin:10px 0">\n  <main style="flex:2;background:#f8fafc;padding:12px;border-radius:8px">Ana İçerik</main>\n  <aside style="flex:1;background:#e0f2fe;padding:12px;border-radius:8px">Duyurular</aside>\n</div>\n<footer style="background:#0f172a;color:#fff;padding:8px;border-radius:8px;text-align:center">© 2026 Bilişim</footer>',
        task: '`<header>`, `<main>`, `<aside>` ve `<footer>` bölümlerinin tamamını içeren dengeli bir sayfa yerleşim planı oluştur.',
        hint: 'Ana içerik ve yan sütunu `display:flex` kapsayıcı içine alıp altına `<footer>` ekle.',
        check: { contains: ['<header', '<main', '<aside', '<footer'] },
        eval: [
          {
            q: 'Web tasarımında öğeler arasında bırakılan "beyaz boşluk (whitespace)" ne işe yarar?',
            opts: ['Sayfa boyutunu gereksiz büyütür', 'Görsel karmaşayı azaltır ve okunabilirliği artırır', 'Bağlantıların çalışmasını engeller', 'Sadece karanlık temada kullanılır'],
            ans: 1,
            exp: 'Yeterli boşluk, içerik gruplarını ayırır ve gözün sayfayı rahatça takip etmesini sağlar.'
          },
          {
            q: 'Kullanıcıların site içi gezinmede kaybolmaması için yerleşim planında hangi ilke esastır?',
            opts: ['Her sayfada menüyü farklı köşeye taşımak', 'Üst bilgi ve menü konumunu tüm sayfalarda tutarlı tutmak', 'Tüm içeriği tek satıra sığdırmak', 'Alt bilgiyi sayfanın en üstüne koymak'],
            ans: 1,
            exp: 'Tutarlı yerleşim kullanıcıya öngörülebilir bir gezinme deneyimi sunar.'
          }
        ]
      },
      {
        unit: 'WEB TASARIM İLKELERİ',
        kazanim: 'Renk düzeni, okunabilirlik, içerik - tasarım ilişkisini kurar.',
        topics: [
          '2.1. İçerik',
          '2.2. Tasarım',
          '2.3. Biçimsellik',
          '2.3.1. Tipografi',
          '2.3.2. İçerik-Tasarım İlişkisi',
          '2.3.3. Renk Düzeni ve Okunabilirlik',
          '2.4. İşlevsellik ve Kullanılabilirlik',
          '2.5. Güncellik',
          '2.6. Uygunluk ve Güvenilirlik',
          '2.7. Uyumluluk',
          '2.7.1. Tarayıcı Uyumluluğu',
          '2.7.2. Duyarlı (Responsive) Tasarım'
        ],
        mode: 'html',
        theory: '**Tipografi**, **renk paleti** ve **kontrast (zıtlık)**, bir web sayfasının okunabilirliğini ve kurumsal kimliğini belirleyen temel biçimsellik unsurlarıdır. Metin rengi ile arka plan rengi arasında WCAG 2.1 AA erişilebilirlik standardına göre normal metinlerde en az **4.5:1**, büyük başlıklarda en az **3:1** kontrast oranı bulunmalıdır. Tasarımda **60-30-10 renk kuralı** ile baskın zemin, ikincil renk ve dikkat çekici vurgu rengi dengelenir; ekranlarda yüksek okunabilirlik sunan sans-serif yazı tipleri ve yeterli satır yüksekliği tercih edilir.',
        points: [
          '**WCAG Kontrast oranı:** Açık zemin üzerinde koyu metin (veya tam tersi) göz yorgunluğunu önler ve görme güçlüğü yaşayan kullanıcılara erişim sağlar.',
          '**60-30-10 kuralı:** Tasarımın %60’ı nötr arka plan, %30’u ikincil ton, %10’u buton ve bağlantılarda kullanılan vurgu rengi olmalıdır.',
          '**Tipografi dengesi:** `16px` temel gövde puntosu, `1.5`–`1.7` satır yüksekliği (`line-height`) ve satır başına 60–75 karakter uzunluğu idealdir.',
          '**Yazı tipi sınırı:** Görsel karmaşayı önlemek için bir web sitesinde genellikle en fazla 2 uyumlu yazı tipi ailesi (başlık + gövde) kullanılır.'
        ],
        tip: 'Sarı zemin üzerine beyaz yazı veya kırmızı zemin üzerine yeşil yazı gibi düşük kontrastlı eşleşmelerden mutlaka kaçın.',
        example: '<div style="background:#0f172a;color:#f8fafc;padding:16px;border-radius:12px;line-height:1.6">\n  <h3 style="color:#38bdf8;margin-top:0">Yüksek Kontrastlı Okunabilir Kart</h3>\n  <p>Koyu arka plan (#0f172a) üzerinde açık metin (#f8fafc) ve vurgu rengi (#38bdf8) kullanıldı.</p>\n</div>',
        exampleOut: 'Yüksek kontrastlı, rahat okunan renk düzeni örneği.',
        starter: '<div style="background:#f8fafc;color:#1e293b;padding:14px;border-radius:10px">\n  <h3>Tipografi ve Renk</h3>\n  <p>Satır yüksekliği ve vurgu rengi ekle.</p>\n</div>',
        solution: '<div style="background:#f8fafc;color:#0f172a;padding:16px;border-radius:12px;line-height:1.6;border-top:4px solid #0284c7">\n  <h3 style="color:#0284c7;margin-top:0">Tipografi ve Renk Uyumu</h3>\n  <p style="font-size:16px">Açık zemin, koyu gövde metni ve mavi vurgu rengi yüksek okunabilirlik sağlar.</p>\n</div>',
        task: 'Yüksek kontrastlı bir kart tasarla: `background`, `color`, `line-height` ve başlıkta bir vurgu rengi uygula.',
        hint: 'Ana kapsayıcıya `line-height:1.6`, `background`, `color` ve başlığa ayrı bir `color` ver.',
        check: { contains: ['background', 'color', 'line-height'] },
        eval: [
          {
            q: 'Web tasarımında metin ile arka plan arasındaki renk zıtlığının yüksek olması hangi ilkeyi destekler?',
            opts: ['Okunabilirlik ve erişilebilirlik', 'Sunucu güvenliği', 'Veritabanı normalizasyonu', 'Dosya sıkıştırma'],
            ans: 0,
            exp: 'Yüksek renk kontrastı, özellikle görme güçlüğü yaşayan kullanıcılar dahil herkesin metni kolayca okumasını sağlar.'
          },
          {
            q: 'Ekranda uzun metinlerin rahat okunması için ideal satır yüksekliği (`line-height`) aralığı genellikle nedir?',
            opts: ['0.5 – 0.7', '1.5 – 1.7', '4.0 – 5.0', '0.1 – 0.2'],
            ans: 1,
            exp: '1.5 ile 1.7 arası `line-height` satırlar arasında gözü yormayan ideal dikey boşluk sağlar.'
          }
        ]
      },
      {
        unit: 'WEB TASARIM İLKELERİ',
        kazanim: 'Web sitesinin kullanıcı dostu olmasını ve erişim kolaylığını sağlar.',
        topics: [
          '2.1. İçerik',
          '2.2. Tasarım',
          '2.3. Biçimsellik',
          '2.3.1. Tipografi',
          '2.3.2. İçerik-Tasarım İlişkisi',
          '2.3.3. Renk Düzeni ve Okunabilirlik',
          '2.4. İşlevsellik ve Kullanılabilirlik',
          '2.5. Güncellik',
          '2.6. Uygunluk ve Güvenilirlik',
          '2.7. Uyumluluk',
          '2.7.1. Tarayıcı Uyumluluğu',
          '2.7.2. Duyarlı (Responsive) Tasarım'
        ],
        mode: 'html',
        theory: '**Kullanılabilirlik (Usability)** ve **Erişilebilirlik (Accessibility — a11y)**, bir web sitesinin her yaştan, her cihazdan ve farklı engel durumlarına sahip tüm kullanıcılar tarafından hızlı, hatasız ve zahmetsiz kullanılabilmesini hedefler. Açık menü etiketleri, tahmin edilebilir gezinme yapısı, görsellerde açıklayıcı `alt` metinleri, form girişlerinde `<label for="...">` bağlantısı, yeterli tıklama alanı ve yalnızca klavye (`Tab` / `Enter`) ile tam gezilebilirlik kullanıcı dostu web tasarımının temel ölçütleridir.',
        points: [
          '**3 Tıklama Kuralı:** Ziyaretçi aradığı bilgiye veya işleme en az tıklama ve en düşük zihinsel çabayla ulaşabilmelidir.',
          '**Erişilebilirlik öznitelikleri:** `<nav aria-label="...">`, `<label for="...">` ve `<img alt="...">` ekran okuyucu yazılımları için zorunludur.',
          '**Anlaşılır geri bildirim:** Buton metinleri "Tıkla" yerine "Başvuruyu Gönder" gibi net eylem fiili içermeli, hata mesajları çözüm önermelidir.',
          '**Klavye ve odak görünürlüğü:** `:focus` halkalarının gizlenmemesi klavyeyle gezinen kullanıcıların sayfada nerede olduğunu görmesini sağlar.'
        ],
        tip: 'Formlarda her `<input>` elemanını mutlaka `<label for="id">` ile eşleştir; hem erişilebilirlik artar hem etikete tıklayınca kutu odaklanır.',
        example: '<nav aria-label="Ana Menü" style="display:flex;gap:8px;margin-bottom:12px">\n  <a href="#ana">Ana Sayfa</a>\n  <a href="#dersler">Dersler</a>\n  <a href="#iletisim">İletişim</a>\n</nav>\n<form class="kart">\n  <label for="ad">Adınız Soyadınız:</label><br>\n  <input id="ad" type="text" placeholder="Örn: Deniz Kaya">\n  <button type="submit">Mesajı Gönder</button>\n</form>',
        exampleOut: 'Erişilebilir menü ve etiketli form alanı.',
        starter: '<form class="kart">\n  <input id="eposta" type="email" placeholder="ornek@okul.edu.tr">\n  <button type="submit">Tıkla</button>\n</form>',
        solution: '<nav aria-label="Hızlı Erişim" style="margin-bottom:10px">\n  <a href="#icerik">İçeriğe Geç</a>\n</nav>\n<form class="kart">\n  <label for="eposta">E-posta Adresiniz:</label><br>\n  <input id="eposta" type="email" placeholder="ornek@okul.edu.tr" required>\n  <button type="submit">Bültene Kayıt Ol</button>\n</form>',
        task: 'Formdaki e-posta alanına `<label for="eposta">` etiketi ekle, düğme metnini açıklayıcı hale getir ve üstüne `aria-label` taşıyan bir `<nav>` ekle.',
        hint: '`<nav aria-label="...">` ve `<label for="eposta">` etiketlerini eksiksiz yaz.',
        check: { contains: ['<nav', 'aria-label', '<label', 'for="eposta"'] },
        eval: [
          {
            q: 'Görme engelli kullanıcıların ekran okuyucularla görselleri anlayabilmesi için hangi HTML özniteliği zorunludur?',
            opts: ['style', 'alt', 'width', 'target'],
            ans: 1,
            exp: '`alt` (alternatif metin) özniteliği, görsel yüklenemediğinde veya ekran okuyucular tarafından seslendirildiğinde görseli betimler.'
          },
          {
            q: 'Kullanıcı dostu bir düğme (button) etiketi aşağıdakilerden hangisi olmalıdır?',
            opts: ['Buraya Bas', 'Tıkla', 'Formu Kaydet', 'İşlem 1'],
            ans: 2,
            exp: 'Açıklayıcı eylem fiili içeren ("Formu Kaydet") düğmeler kullanıcının ne olacağını önceden bilmesini sağlar.'
          }
        ]
      },
      {
        unit: 'WEB TASARIM İLKELERİ',
        kazanim: 'Yeni teknolojilerin kullanılmasının önemini açıklar.',
        topics: [
          '2.1. İçerik',
          '2.2. Tasarım',
          '2.3. Biçimsellik',
          '2.3.1. Tipografi',
          '2.3.2. İçerik-Tasarım İlişkisi',
          '2.3.3. Renk Düzeni ve Okunabilirlik',
          '2.4. İşlevsellik ve Kullanılabilirlik',
          '2.5. Güncellik',
          '2.6. Uygunluk ve Güvenilirlik',
          '2.7. Uyumluluk',
          '2.7.1. Tarayıcı Uyumluluğu',
          '2.7.2. Duyarlı (Responsive) Tasarım'
        ],
        mode: 'html',
        theory: 'Web standartları sürekli yenilenmektedir; geçmişte kullanılan Adobe Flash eklentileri, çerçeveler (`<frameset>`) veya tablo tabanlı yerleşimler artık güvenlik ve performans nedenleriyle terk edilmiştir. Modern web geliştirme **HTML5 anlamsal etiketleri**, **CSS Flexbox ve Grid** düzenleri, **SVG/WebP** yüksek verimli görseller, **HTTPS/HTTP2-3** protokolleri ve **PWA (Aşamalı Web Uygulaması)** teknolojileri üzerine kuruludur. Güncel teknolojileri kullanmak hem sayfa yükleme hızını (Core Web Vitals) yükseltir hem siber güvenlik açıklarını en aza indirir.',
        points: [
          '**Performans ve güvenlik:** Desteği bitmiş eski eklentiler güvenlik açığı doğururken modern HTML5/CSS3 tarayıcıda yerleşik ve güvenli çalışır.',
          '**Modern yerleşim ve medya:** CSS Grid/Flexbox esnek yerleşim sunar; WebP/AVIF görseller kalite kaybı olmadan dosya boyutunu düşürür.',
          '**Güncel kütüphane bakımı:** Çatı ve paketlerin güncel sürümlerini takip etmek kritik güvenlik yamalarının uygulanmasını sağlar.',
          '**İçerik güncelliği:** Düzenli yenilenen ve kırık bağlantıları temizlenen siteler hem ziyaretçi sadakatini hem SEO puanını korur.'
        ],
        tip: 'Eski `<center>`, `<font>` etiketleri veya `<table>` ile sayfa düzeni kurmak artık geçersizdir; yerine anlamsal HTML5 ve CSS Flexbox/Grid kullanılır.',
        example: '<section class="kart">\n  <h3>Modern Web Teknolojileri</h3>\n  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">\n    <div style="background:#fff;padding:10px;border-radius:8px"><strong>HTML5:</strong> Anlamsal yapı &amp; medya</div>\n    <div style="background:#fff;padding:10px;border-radius:8px"><strong>CSS Grid:</strong> Modern ızgara düzeni</div>\n  </div>\n</section>',
        exampleOut: 'CSS Grid ile iki sütunlu modern web teknolojileri kartı.',
        starter: '<section class="kart">\n  <h3>Güncel Web Standartları</h3>\n  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">\n    <div>...</div>\n    <div>...</div>\n  </div>\n</section>',
        solution: '<section class="kart">\n  <h3>Güncel Web Standartları</h3>\n  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">\n    <div style="background:#fff;padding:10px;border-radius:8px"><strong>HTML5:</strong> Eklentisiz video ve anlamsal etiket</div>\n    <div style="background:#fff;padding:10px;border-radius:8px"><strong>HTTPS &amp; PWA:</strong> Güvenli ve hızlı erişim</div>\n  </div>\n</section>',
        task: '`display:grid` yapısını kullanarak iki modern web teknolojisini (`HTML5`, `CSS3`, `HTTPS` vb.) açıklayan kartlar oluştur.',
        hint: 'İki `<div>` kutusunun içine teknoloji başlıklarını ve kısa faydalarını yaz.',
        check: { contains: ['display:grid', 'html5', '<section'] },
        eval: [
          {
            q: 'Modern web tasarımında sayfa yerleşimi kurmak için tablo (`<table>`) yerine hangisi tercih edilmelidir?',
            opts: ['<font> etiketi', 'CSS Flexbox ve CSS Grid', 'Flash eklentisi', 'Çoklu boşluk karakteri (&nbsp;)'],
            ans: 1,
            exp: 'CSS Flexbox ve Grid, modern tarayıcılarda esnek, duyarlı ve erişilebilir yerleşim kurmanın güncel standardıdır.'
          },
          {
            q: 'Web sitelerinde güncel yazılım ve standartların kullanılmasının en önemli getirisi hangisidir?',
            opts: ['Daha fazla güvenlik açığı', 'Daha yüksek hız, güvenlik ve cihaz uyumluluğu', 'Tarayıcı uyumsuzluğu', 'Sayfa boyutunun büyümesi'],
            ans: 1,
            exp: 'Güncel web teknolojileri güvenlik yamaları, performans iyileştirmeleri ve yeni cihaz uyumluluğu sunar.'
          }
        ]
      },
      {
        unit: 'WEB TASARIM İLKELERİ',
        kazanim: 'Web sitesinin, alan adı, içerik vb konularda uygunluğunu açıklar.',
        topics: [
          '2.1. İçerik',
          '2.2. Tasarım',
          '2.3. Biçimsellik',
          '2.3.1. Tipografi',
          '2.3.2. İçerik-Tasarım İlişkisi',
          '2.3.3. Renk Düzeni ve Okunabilirlik',
          '2.4. İşlevsellik ve Kullanılabilirlik',
          '2.5. Güncellik',
          '2.6. Uygunluk ve Güvenilirlik',
          '2.7. Uyumluluk',
          '2.7.1. Tarayıcı Uyumluluğu',
          '2.7.2. Duyarlı (Responsive) Tasarım'
        ],
        mode: 'html',
        theory: 'Bir web sitesinin **uygunluk ve güvenilirlik** ilkesini karşılaması; alan adının site konusuyla birebir örtüşmesine, hedef kitleye uygun dil ve görsel kimlik seçimine, geçerli **SSL/TLS (HTTPS)** sertifikasına, doğrulanabilir kurumsal iletişim/künye bilgilerine ve açık **KVKK / Gizlilik Politikası** bildirimine bağlıdır. Kırık bağlantılar, yoğun yazım hataları, yanıltıcı reklamlar veya alan adıyla ilgisiz içerikler ziyaretçi güvenini sarsar ve sitenin hemen çıkma oranını (bounce rate) hızla yükseltir.',
        points: [
          '**Alan adı uygunluğu:** Kısa, telaffuzu kolay, kurum veya proje konusuyla uyumlu ve doğru uzantılı (`.edu.tr`, `.gov.tr`, `.com.tr`) olmalıdır.',
          '**Güvenilirlik göstergeleri:** Geçerli HTTPS sertifikası, açık iletişim/adres sayfası, künye ve KVKK aydınlatma metni bulunmalıdır.',
          '**Hedef kitle uyumu:** Eğitim portalı, resmî kurum veya e-ticaret sitesinin renk dili, tipografisi ve anlatım tonu hedef kitlesiyle örtüşmelidir.',
          '**Telif ve kaynak doğrulaması:** Kullanılan görsel ve bilgilerin telif haklarına uygun, doğrulanabilir kaynaklardan sağlanması gerekir.'
        ],
        tip: 'Bir sitenin güvenilirliğini denetlerken üç şeye bak: HTTPS sertifikası, açık iletişim/künye sayfası ve alan adı–içerik tutarlılığı.',
        example: '<footer class="kart">\n  <h3>Güvenilir Web Sitesi Kontrol Listesi</h3>\n  <p>🔒 <strong>Bağlantı:</strong> https://robotik.k12.tr (SSL Etkin)</p>\n  <p>📍 <strong>Kurum:</strong> Bilişim Teknolojileri Alanı • İletişim ve KVKK Mevcut</p>\n</footer>',
        exampleOut: 'SSL, alan adı ve kurumsal iletişim bilgilerini gösteren güvenilirlik kartı.',
        starter: '<footer class="kart">\n  <h3>Site Güvenilirlik Künyesi</h3>\n  <p>Bağlantı: ...</p>\n  <p>İletişim: ...</p>\n</footer>',
        solution: '<footer class="kart">\n  <h3>Site Güvenilirlik Künyesi</h3>\n  <p><strong>Adres:</strong> https://bilisimkulubu.edu.tr (HTTPS/SSL)</p>\n  <p><strong>İletişim:</strong> iletisim@bilisimkulubu.edu.tr</p>\n  <p><strong>Politika:</strong> KVKK ve Gizlilik Bildirimi yayında.</p>\n</footer>',
        task: 'Site alt bilgisinde `https://` içeren uyumlu bir alan adı, iletişim e-postası ve gizlilik/KVKK bilgisini gösteren bir güvenilirlik künyesi yaz.',
        hint: '`https://`, bir iletişim adresi ve `KVKK` veya `Gizlilik` ifadesini ekle.',
        check: { contains: ['https://', '@', 'gizlilik'] },
        eval: [
          {
            q: 'Ziyaretçi ile web sunucusu arasındaki veri iletişimini şifreleyerek güvenilirliği artıran protokol hangisidir?',
            opts: ['HTTP', 'HTTPS (SSL/TLS)', 'FTP', 'Telnet'],
            ans: 1,
            exp: 'HTTPS, SSL/TLS şifrelemesi kullanarak verilerin güvenli aktarılmasını ve site kimliğinin doğrulanmasını sağlar.'
          },
          {
            q: 'Bir eğitim projesi için alan adı seçerken aşağıdakilerden hangisi uygunluk ilkesine en iyi örnektir?',
            opts: ['x99-rastgele-sayfa123.biz', 'bilisim-atolyesi.edu.tr', 'en-ucuz-urunler-satis.xyz', 'abc123456789.info'],
            ans: 1,
            exp: 'Kısa, konuyla ilişkili ve amaca uygun uzantıya sahip alan adları güven ve hatırlanabilirlik kazandırır.'
          }
        ]
      },
      {
        unit: 'WEB TASARIM İLKELERİ',
        kazanim: 'Web sitesinin tüm platformlarda sorunsuz çalışması ilkesini açıklar.',
        topics: [
          '2.1. İçerik',
          '2.2. Tasarım',
          '2.3. Biçimsellik',
          '2.3.1. Tipografi',
          '2.3.2. İçerik-Tasarım İlişkisi',
          '2.3.3. Renk Düzeni ve Okunabilirlik',
          '2.4. İşlevsellik ve Kullanılabilirlik',
          '2.5. Güncellik',
          '2.6. Uygunluk ve Güvenilirlik',
          '2.7. Uyumluluk',
          '2.7.1. Tarayıcı Uyumluluğu',
          '2.7.2. Duyarlı (Responsive) Tasarım'
        ],
        mode: 'html',
        theory: '**Uyumluluk ilkesi** iki temel ayaktan oluşur: **tarayıcı uyumluluğu (cross-browser compatibility)** ve **duyarlı tasarım (responsive design)**. Bir web sitesi Chrome, Firefox, Edge ve Safari gibi farklı tarayıcı motorlarında tutarlı görüntülenmeli; aynı zamanda akıllı telefon, tablet, dizüstü ve geniş ekranlara otomatik uyum sağlamalıdır. Bunun için `<meta name="viewport">` etiketi, esnek ölçüler (`%`, `rem`, `fr`, `max-width: 100%`), CSS Flexbox/Grid ve `@media` sorguları birlikte uygulanır.',
        points: [
          '**Viewport meta etiketi:** `<meta name="viewport" content="width=device-width, initial-scale=1.0">` mobil ölçeklemenin ilk ve zorunlu adımıdır.',
          '**Tarayıcı uyumluluğu:** W3C standartlarına uygun HTML5/CSS3 yazmak ve `caniuse.com` üzerinden özellik desteği kontrol etmek sapmaları önler.',
          '**Esnek kutu ve görseller:** `flex-wrap: wrap` ve `img { max-width: 100%; height: auto; }` dar ekranlarda yatay taşmayı (overflow) engeller.',
          '**Çoklu cihaz testi:** Yayın öncesi farklı ekran genişliklerinde (360px, 768px, 1280px) ve dokunmatik etkileşimde test yapılmalıdır.'
        ],
        tip: 'Bir sayfanın mobil uyumluluğunu test ederken tarayıcı Geliştirici Araçları (F12) → Cihaz Araç Çubuğu ile 360px, 768px ve 1280px genişliklerini mutlaka kontrol et.',
        example: '<style>\n  .esnek { display: flex; flex-wrap: wrap; gap: 10px; }\n  .esnek > div { flex: 1 1 140px; background: #e0f2fe; padding: 12px; border-radius: 8px; text-align: center; }\n</style>\n<div class="esnek">\n  <div>📱 Mobil</div>\n  <div>📟 Tablet</div>\n  <div>🖥️ Masaüstü</div>\n</div>',
        exampleOut: 'Ekran genişliğine göre kendiliğinden alt satıra geçen esnek kartlar.',
        starter: '<style>\n  .esnek { display: flex; gap: 10px; }\n  .esnek > div { background: #dff3ef; padding: 10px; border-radius: 8px; }\n</style>\n<div class="esnek">\n  <div>Mobil</div>\n  <div>Tablet</div>\n  <div>Masaüstü</div>\n</div>',
        solution: '<style>\n  .esnek { display: flex; flex-wrap: wrap; gap: 10px; }\n  .esnek > div { flex: 1 1 130px; background: #dff3ef; padding: 12px; border-radius: 8px; text-align: center; }\n</style>\n<div class="esnek">\n  <div>Mobil (360px)</div>\n  <div>Tablet (768px)</div>\n  <div>Masaüstü (1280px)</div>\n</div>',
        task: '`.esnek` kapsayıcısına `flex-wrap: wrap` ve çocuk kutulara `flex: 1 1 130px` ekleyerek tüm ekran boyutlarına uyumlu esnek bir düzen oluştur.',
        hint: '`.esnek` kuralına `flex-wrap: wrap;` ve `.esnek > div` kuralına `flex: 1 1 130px;` ekle.',
        check: { contains: ['flex-wrap', 'wrap', 'flex:'] },
        eval: [
          {
            q: 'Web sayfasının mobil cihaz ekran genişliğine göre doğru ölçeklenmesini sağlayan meta etiketi hangisidir?',
            opts: ['<meta name="author">', '<meta name="viewport" content="width=device-width, initial-scale=1.0">', '<meta charset="ascii">', '<meta name="keywords">'],
            ans: 1,
            exp: '`viewport` meta etiketi tarayıcıya sayfa genişliğini cihaz ekran genişliğine eşitlemesini bildirir.'
          },
          {
            q: 'Bir web sitesinin Chrome, Firefox, Edge ve Safari’de tutarlı görüntülenmesi hangi kavramla ifade edilir?',
            opts: ['Tarayıcı uyumluluğu (Cross-browser)', 'Veritabanı indeksleme', 'Sunucu önbellekleme', 'Alan adı yönlendirme'],
            ans: 0,
            exp: 'W3C standartlarına uyarak tüm yaygın tarayıcılarda sorunsuz çalışma hedefi tarayıcı uyumluluğu olarak adlandırılır.'
          },
          {
            q: 'Mobil cihazlarda büyük görsellerin ekran genişliğinden dışarı taşmasını önlemek için en doğru CSS kuralı hangisidir?',
            opts: ['width: 2000px;', 'max-width: 100%; height: auto;', 'position: fixed;', 'float: right;'],
            ans: 1,
            exp: '`max-width: 100%; height: auto;` kuralı görselin kapsayıcı genişliğini aşmamasını ve en-boy oranını korumasını sağlar.'
          }
        ]
      },
      {
        unit: 'HTLM5',
        kazanim: 'HTML5 belge yapısını kullanarak basit bir web sayfası hazırlar.',
        topics: [
          '3.1. HTML5 Belge Yapısı',
          '3.1.1. HTML Hakkında',
          '3.1.2. HTML5 Temel Etiketleri ve Belge Yapısı',
          '3.1.3. HTML5 Anlamsal Etiketler',
          '3.2. Başlık Elemanları',
          '3.2.1. HTML h1-h6 Başlık Etiketleri'
        ],
        mode: 'html',
        theory: 'Her HTML5 belgesi tarayıcıya standart modda (Standards Mode) çalışacağını bildiren `<!DOCTYPE html>` bildirimiyle başlar. Kök `<html lang="tr">` etiketi ekran okuyuculara ve arama motorlarına belge dilini bildirir; içinde iki temel bölüm yer alır: sekme başlığı (`<title>`), karakter kodlaması (`UTF-8`), viewport ve stil bağlantılarını taşıyan `<head>` ile ekranda görüntülenen tüm içeriği barındıran `<body>`. HTML5 ayrıca `<header>`, `<nav>`, `<main>`, `<section>`, `<article>` ve `<footer>` gibi **anlamsal (semantic)** etiketlerle temiz bir belge ağacı kurar.',
        points: [
          '`<!DOCTYPE html>` bildirimi tarayıcının eski uyumluluk (Quirks) moduna düşmeden modern HTML5 standardıyla çizim yapmasını sağlar.',
          '`<meta charset="UTF-8">` Türkçe karakterlerin (`ç, ğ, ı, İ, ö, ş, ü`) tüm cihazlarda bozulmadan görüntülenmesini garanti eder.',
          '**`<head>` vs `<body>`:** `<head>` üst verileri (metadata) ve haricî kaynak bağlantılarını, `<body>` ise kullanıcıya görünen içeriği tutar.',
          '**Anlamsal etiketler** (`<header>`, `<nav>`, `<main>`, `<footer>`) kod okunabilirliğini, erişilebilirliği ve SEO puanını doğrudan yükseltir.'
        ],
        tip: 'HTML etiketleri genelde açılış ve kapanış çifti (`<p>...</p>`) olarak yazılır; `<meta>`, `<br>`, `<img>` gibi boş etiketlerin kapanışı yoktur.',
        example: '<!DOCTYPE html>\n<html lang="tr">\n<head>\n  <meta charset="UTF-8">\n  <title>İlk HTML5 Sayfam</title>\n</head>\n<body>\n  <header><h1>Merhaba HTML5</h1></header>\n  <main><p>Anlamsal belge yapısı başarıyla kuruldu.</p></main>\n  <footer><small>11. Sınıf Web Atölyesi</small></footer>\n</body>\n</html>',
        exampleOut: 'Tam HTML5 iskeletiyle oluşturulmuş anlamsal web sayfası.',
        starter: '<!DOCTYPE html>\n<html lang="tr">\n<head>\n  <meta charset="UTF-8">\n  <title>Sayfam</title>\n</head>\n<body>\n  <!-- header, main ve footer ekle -->\n</body>\n</html>',
        solution: '<!DOCTYPE html>\n<html lang="tr">\n<head>\n  <meta charset="UTF-8">\n  <title>Bilişim Portfolyosu</title>\n</head>\n<body>\n  <header><h1>Bilişim Teknolojileri</h1></header>\n  <main><p>HTML5 belge yapısıyla ilk web sayfamı oluşturdum.</p></main>\n  <footer><small>© 2026 LittleCode</small></footer>\n</body>\n</html>',
        task: '`<!DOCTYPE html>` ile başlayan belgenin `<body>` kısmına `<header>`, `<main>` ve `<footer>` anlamsal etiketlerini ekle.',
        hint: '`<body>` içine `<header><h1>...</h1></header>`, `<main><p>...</p></main>` ve `<footer>...</footer>` yaz.',
        check: { contains: ['<!doctype html>', '<header>', '<main>', '<footer>'] },
        eval: [
          {
            q: 'HTML5 belgesinde Türkçe karakterlerin sorunsuz görüntülenmesi için `<head>` içine hangi etiket eklenir?',
            opts: ['<meta charset="UTF-8">', '<title lang="tr">', '<body utf="8">', '<style encoding="tr">'],
            ans: 0,
            exp: '`<meta charset="UTF-8">` evrensel karakter kodlamasını etkinleştirerek Türkçe harflerin doğru görüntülenmesini sağlar.'
          },
          {
            q: 'Aşağıdakilerden hangisi HTML5 ile gelen anlamsal (semantic) yerleşim etiketlerinden biridir?',
            opts: ['<font>', '<main>', '<blink>', '<big>'],
            ans: 1,
            exp: '`<main>`, `<header>`, `<nav>`, `<section>`, `<article>` ve `<footer>` HTML5 anlamsal etiketleridir.'
          },
          {
            q: 'HTML5 belgesinin en ilk satırına yazılan `<!DOCTYPE html>` bildiriminin temel görevi nedir?',
            opts: ['Sayfaya arka plan rengi vermek', 'Tarayıcıya belgenin HTML5 standardında yorumlanacağını bildirmek', 'JavaScript kodlarını derlemek', 'Sunucu veritabanına bağlanmak'],
            ans: 1,
            exp: '`<!DOCTYPE html>` tarayıcıyı standart HTML5 yorumlama moduna geçirerek farklı tarayıcılar arasındaki düzen tutarsızlıklarını önler.'
          }
        ]
      },
      {
        unit: 'HTLM5',
        kazanim: 'H1-H6 elemanlarını web sayfasında uygun bir şekilde kullanır.',
        topics: [
          '3.2.2. Başlık Etiketlerinin Kullanım Sebepleri',
          '3.2.3. Başlık Kullanımı',
          '3.3. Paragraflar ve Metin Biçimlendirme',
          '3.3.1. p Etiketi',
          '3.3.2. b ve strong Etiketi',
          '3.3.3. i ve em Etiketleri'
        ],
        mode: 'html',
        theory: 'HTML’de `<h1>`’den `<h6>`’ya kadar altı düzey başlık etiketi bulunur. `<h1>` sayfanın en önemli ana başlığıdır ve her sayfada anlamsal netlik için genellikle bir kez kullanılır; `<h2>` ana bölüm başlıklarını, `<h3>`–`<h6>` ise kademeli alt başlık hiyerarşisini temsil eder. Başlık etiketleri yalnızca yazıyı büyütmek veya kalınlaştırmak için değil, belgenin mantıksal anahat yapısını (document outline) kurmak için kullanılmalıdır; görsel punto ayarları mutlaka CSS `font-size` ile yapılmalıdır.',
        points: [
          '**Hiyerarşi sırası:** `<h1>` → `<h2>` → `<h3>` sırası izlenmeli, `<h1>`’den doğrudan `<h4>`’e atlama yapılmamalıdır.',
          '**SEO ve erişilebilirlik:** Arama motorları sayfanın ana konusunu başlıklardan çıkarır; ekran okuyucu kullanıcıları başlıklar arası kısayolla gezinir.',
          '**Görsel boyutlandırma:** Yazı boyutunu küçültmek veya büyütmek için yanlış başlık düzeyi seçmek yerine CSS `font-size` kullanılmalıdır.',
          '**Blok davranışı:** Tüm `<h1>`–`<h6>` etiketleri blok düzeyindedir ve varsayılan olarak yeni satırda başlar.'
        ],
        tip: 'Bir makalede `<h1>` kitap adı, `<h2>` bölüm adı, `<h3>` ise alt konu başlığı gibidir.',
        example: '<article class="kart">\n  <h1>Web Tabanlı Uygulama Geliştirme</h1>\n  <h2>1. HTML5 Temelleri</h2>\n  <h3>1.1. Başlık Hiyerarşisi</h3>\n  <p>Başlıklar sayfanın mantıksal yapısını belirler.</p>\n</article>',
        exampleOut: 'h1, h2 ve h3 düzeyleriyle hiyerarşik başlık yapısı.',
        starter: '<article class="kart">\n  <h1>Ders Notları</h1>\n  <!-- h2 ve h3 alt başlıkları ekle -->\n</article>',
        solution: '<article class="kart">\n  <h1>11. Sınıf Bilişim Dersleri</h1>\n  <h2>Web Tabanlı Uygulama Geliştirme</h2>\n  <h3>HTML5 Başlık Etiketleri</h3>\n  <h4>Alt Kavramlar</h4>\n</article>',
        task: 'Bir `<h1>`, bir `<h2>` ve bir `<h3>` etiketini anlamlı bir ders–ünite–konu hiyerarşisi oluşturacak şekilde yerleştir.',
        hint: '`<h1>` ders adı, `<h2>` ünite adı, `<h3>` konu adı olsun.',
        check: { contains: ['<h1>', '<h2>', '<h3>'] },
        eval: [
          {
            q: 'HTML başlık etiketleri arasında en yüksek öneme ve varsayılan olarak en büyük puntoya sahip etiket hangisidir?',
            opts: ['<h6>', '<h3>', '<h1>', '<head>'],
            ans: 2,
            exp: '`<h1>` en üst düzey başlık, `<h6>` ise en alt düzey başlıktır; `<head>` ise görünmeyen belge bilgi bölümüdür.'
          },
          {
            q: 'Başlık etiketlerini kullanırken doğru yaklaşım hangisidir?',
            opts: ['Sadece yazıyı kalın yapmak için paragrafları <h1> içine almak', 'Belgenin konu hiyerarşisine uygun şekilde <h1>’den başlayarak sıralı kullanmak', 'Tüm başlıkları <h6> ile yazmak', 'Aynı sayfada 20 adet <h1> kullanmak'],
            ans: 1,
            exp: 'Başlıklar görsel süsleme değil, anlamsal hiyerarşi aracıdır; `<h1>` → `<h2>` → `<h3>` sırasıyla kullanılmalıdır.'
          }
        ]
      },
      {
        unit: 'HTLM5',
        kazanim: 'Paragraflar ve metin biçimlendirme elemanlarını uygun bir şekilde web sayfasında kullanır.',
        topics: [
          '3.2.2. Başlık Etiketlerinin Kullanım Sebepleri',
          '3.2.3. Başlık Kullanımı',
          '3.3. Paragraflar ve Metin Biçimlendirme',
          '3.3.1. p Etiketi',
          '3.3.2. b ve strong Etiketi',
          '3.3.3. i ve em Etiketleri',
          '3.3.4. u ve ins Etiketleri',
          '3.3.5. small Etiketi',
          '3.3.6. pre Etiketi',
          '3.3.7. del Etiketi',
          '3.3.8. sup ve sub Etiketleri',
          '3.3.9. Listeleme Etiketleri',
          '3.3.10. Tablolar',
          '3.3.11. Metin Biçimlendirmesinde Kullanılan Diğer Etiketler',
          '3.4. Yerleşim Elemanları',
          '3.4.1. div Etiketi',
          '3.4.2. span Etiketi',
          '3.4.3. HTML5 Tasarım Şablonu'
        ],
        mode: 'html',
        theory: 'HTML5’te paragraflar `<p>` etiketiyle tanımlanır. Metin içi vurgu ve biçimlendirmede `<strong>` (önemli/kalın), `<em>` (vurgulu/eğik), `<mark>` (fosforlu vurgu), `<del>` (üstü çizili eski değer), `<ins>` (eklenen altı çizili metin), `<sup>` (üst simge: m²), `<sub>` (alt simge: H₂O), `<pre>` (önceden biçimlendirilmiş boşluk koruyan metin) ile sıralı `<ol>` ve sırasız `<ul>` listeler ve `<table>` tablolar kullanılır.',
        points: [
          '**Anlamsal fark:** `<strong>` ve `<em>` tarayıcıya ve ekran okuyuculara önem/vurgu bildirir; `<b>` ve `<i>` yalnızca görsel kalın/eğik içindir.',
          '**Bilimsel ve fiyat gösterimleri:** Su formülü `H<sub>2</sub>O`, alan `m<sup>2</sup>`, indirimli fiyat `<del>500 TL</del> <ins>390 TL</ins>` ile yazılır.',
          '**Listeler ve Tablolar:** Sıralı adımlar `<ol>`, sırasız maddeler `<ul>`, satır-sütun verileri `<table>`, `<tr>`, `<th>`, `<td>` ile sunulur.'
        ],
        tip: 'Sınavlarda `<sub>` (alt simge — sub/alt) ile `<sup>` (üst simge — super/üst) sıkça karıştırılır; `H<sub>2</sub>O` ve `x<sup>2</sup>` örneklerini aklında tut.',
        example: '<div class="kart">\n  <p>Su formülü H<sub>2</sub>O, kare alanı a<sup>2</sup> ile gösterilir.</p>\n  <p>Kampanya: <del>450 TL</del> <strong>320 TL</strong> (<em>Sınırlı stok</em>)</p>\n  <ol>\n    <li>HTML iskeletini kur</li>\n    <li>Metinleri biçimlendir</li>\n  </ol>\n</div>',
        exampleOut: 'Alt/üst simge, üstü çizili fiyat, vurgu ve sıralı liste örneği.',
        starter: '<div class="kart">\n  <p>Formül: CO2 ve 10 m2</p>\n  <p>Eski fiyat: 200 TL, Yeni fiyat: 150 TL</p>\n</div>',
        solution: '<div class="kart">\n  <p>Formül: CO<sub>2</sub> ve 10 m<sup>2</sup></p>\n  <p>Eski fiyat: <del>200 TL</del>, Yeni fiyat: <strong>150 TL</strong> (<em>İndirimde</em>)</p>\n  <ul>\n    <li>Özgün içerik</li>\n    <li>Doğru biçimlendirme</li>\n  </ul>\n</div>',
        task: 'Paragraftaki `CO2` ifadesinde `2`’yi alt simge (`<sub>`), `m2` ifadesinde `2`’yi üst simge (`<sup>`) yap; eski fiyatı `<del>`, yeni fiyatı `<strong>` içine al.',
        hint: '`CO<sub>2</sub>`, `m<sup>2</sup>`, `<del>200 TL</del>` ve `<strong>150 TL</strong>` kullan.',
        check: { contains: ['<sub>', '<sup>', '<del>', '<strong>'] },
        eval: [
          {
            q: 'Kimyasal formüldeki `H₂O` alt simgesini oluşturmak için hangi etiket kullanılır?',
            opts: ['<sup>', '<sub>', '<small>', '<pre>'],
            ans: 1,
            exp: '`<sub>` (subscript) alt simge, `<sup>` (superscript) ise üst simge oluşturur.'
          },
          {
            q: 'Metindeki boşlukları ve satır sonlarını yazıldığı gibi koruyarak sabit genişlikli yazı tipiyle gösteren etiket hangisidir?',
            opts: ['<p>', '<pre>', '<del>', '<em>'],
            ans: 1,
            exp: '`<pre>` (preformatted text) etiketi kod blokları gibi boşluk ve satır kırılımlarının korunması gereken metinlerde kullanılır.'
          }
        ]
      },
      {
        unit: 'HTLM5',
        kazanim: 'Yerleşim (Layout) elemanlarını kullanarak örnek web uygulamaları geliştirir.',
        topics: [
          '3.3.10. Tablolar',
          '3.3.11. Metin Biçimlendirmesinde Kullanılan Diğer Etiketler',
          '3.4. Yerleşim Elemanları',
          '3.4.1. div Etiketi',
          '3.4.2. span Etiketi',
          '3.4.3. HTML5 Tasarım Şablonu'
        ],
        mode: 'html',
        theory: 'HTML’de yerleşim ve gruplama için blok düzeyindeki `<div>` ile satır içi (inline) `<span>` etiketleri temel yapı taşlarıdır. `<div>` sayfa parçalarını ve kartları gruplamak için yeni satır başlatan genel bir kapsayıcıdır; `<span>` ise paragraf akışını bozmadan tek bir kelimeyi veya etiketi renklendirmek/vurgulamak için kullanılır. Modern HTML5 tasarım şablonunda sayfanın ana bölgeleri mümkün olduğunca anlamsal kapsayıcılarla (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`) bölümlenir.',
        points: [
          '**`<div>` (blok eleman):** Bulunduğu kapsayıcının tüm satır genişliğini kaplar; kart, sütun veya genel görsel gruplamada kullanılır.',
          '**`<span>` (satır içi eleman):** Yeni satır başlatmaz; metin içindeki belirli bir ifadeye CSS sınıfı veya vurgu uygulamak için idealdir.',
          '**Anlamsal şablon:** Genel `<div>` yığınları ("div çorbası") yerine anlam taşıyan `<header>`, `<section>`, `<aside>`, `<footer>` tercih edilmelidir.',
          '**CSS ile birleşim:** Anlamsal HTML5 kapsayıcıları CSS Flexbox veya Grid ile birleştirilerek modern çok sütunlu yerleşimler üretilir.'
        ],
        tip: 'Blok elemanlar (`div`, `p`, `section`) alt alta dizilir; satır içi elemanlar (`span`, `a`, `strong`) yan yana akar.',
        example: '<header style="background:#0284c7;color:#fff;padding:10px;border-radius:8px">\n  <strong>Bilişim Portalı</strong> — <span style="background:#38bdf8;color:#0f172a;padding:2px 6px;border-radius:4px">11. Sınıf</span>\n</header>\n<section class="kart" style="margin-top:10px">\n  <h3>Ders Programı</h3>\n  <p>Bu hafta <span style="color:#0284c7;font-weight:700">HTML5 Yerleşim</span> işleniyor.</p>\n</section>',
        exampleOut: 'Header, section ve satır içi span vurgulu HTML5 şablonu.',
        starter: '<div style="padding:10px;background:#e0f2fe">\n  <h3>Şablon Başlığı</h3>\n  <p>Buradaki önemli kelimeyi span ile vurgula.</p>\n</div>',
        solution: '<header style="background:#0f172a;color:#fff;padding:10px;border-radius:8px">\n  <h3>Okul Haber Portalı</h3>\n</header>\n<section style="display:flex;gap:10px;margin-top:10px">\n  <div class="kart" style="flex:2">Bugün <span style="color:#0284c7;font-weight:700">Web Atölyesi</span> açılıyor.</div>\n  <aside class="kart" style="flex:1">Duyurular</aside>\n</section>',
        task: '`<header>`, `<section>`, `<div>`, `<aside>` ve metin içinde renklendirilmiş bir `<span>` kullanarak örnek yerleşim şablonu oluştur.',
        hint: 'Paragraf veya kutu içindeki bir kelimeyi `<span style="color:#0284c7">...</span>` içine al.',
        check: { contains: ['<section', '<div', '<span', '<aside'] },
        eval: [
          {
            q: 'Yeni satır başlatmadan paragraf içindeki belirli bir kelimeyi biçimlendirmek için hangi kapsayıcı etiket kullanılır?',
            opts: ['<div>', '<span>', '<section>', '<header>'],
            ans: 1,
            exp: '`<span>` satır içi (inline) kapsayıcıdır; metin akışını bozmadan seçili bölümü biçimlendirmeye yarar.'
          },
          {
            q: 'Aşağıdaki yerleşim etiketlerinden hangisi ana içerikle dolaylı ilgili yan bilgi/menü alanını temsil eder?',
            opts: ['<aside>', '<footer>', '<title>', '<span>'],
            ans: 0,
            exp: '`<aside>` yan menü, ilgili bağlantılar veya duyuru kutuları gibi ikincil içerikler için kullanılır.'
          }
        ]
      },
      {
        unit: 'HTLM5',
        kazanim: 'Web sayfası içerisinde resim, ses/video gösteren HTML5 kodlarını uygular.',
        topics: [
          '3.5. Medya (Resim, Video ve Ses) Elemanları',
          '3.5.1. HTML5 img Kullanımı',
          '3.5.2. HTML5 video Kullanımı',
          '3.5.3. HTML5 audio> Kullanımı',
          '3.6. Bağlantı Elemanları',
          '3.6.1. HTML Bağlantı Söz Dizimi',
          '3.6.2. Sayfa İçi Bağlantılar',
          '3.6.3. Sayfalar Arası Bağlantılar'
        ],
        mode: 'html',
        theory: 'HTML5, Adobe Flash gibi haricî eklentilere ihtiyaç duymadan görsel, ses ve video oynatmayı tarayıcı çekirdeğinde doğal olarak destekler. Görseller `<img>` (`src`, `alt`, `width`, `loading="lazy"`), videolar `<video controls>` ve ses dosyaları `<audio controls>` etiketleriyle sayfaya gömülür. Birden fazla tarayıcıyla tam uyumluluk sağlamak amacıyla `<source>` alt etiketiyle alternatif medya biçimleri (`mp4`/`webm`, `mp3`/`ogg`) sırayla tanımlanır; ayrıca `<video>` etiketinde `poster` ile önizleme kapağı belirlenebilir.',
        points: [
          '**`<img>` etiketi:** `src` ile dosya yolunu, `alt` ile erişilebilirlik ve kırık görsel açıklamasını alır; kapanış etiketi olmayan boş (void) etikettir.',
          '**`<video controls>`:** Oynat/duraklat, zaman çizelgesi ve ses denetimlerini `controls` özniteliği açar; `poster` kapak görseli ekler.',
          '**`<audio controls>`:** Podcast, ders kaydı veya efekt oynatır; `loop` tekrar çalmayı, `muted` sessiz başlamayı sağlar.',
          '**`<source>` çoklu format:** Tarayıcı desteklediği ilk formatı (`video/mp4` veya `video/webm`) seçerek oynatır, desteklemezse yedek metni gösterir.'
        ],
        tip: 'Tarayıcılar kullanıcı etkileşimi olmadan sesli `autoplay` videoları engeller; otomatik oynatma gerekiyorsa `muted` eklenmelidir.',
        example: '<div class="kart">\n  <h3>HTML5 Medya Örneği</h3>\n  <img src="data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'220\' height=\'80\'><rect width=\'220\' height=\'80\' rx=\'10\' fill=\'%230284c7\'/><text x=\'26\' y=\'46\' fill=\'white\' font-family=\'sans-serif\' font-size=\'18\'>HTML5 Görsel</text></svg>" alt="HTML5 mavi afiş görseli">\n  <br><audio controls><source src="ornek.mp3" type="audio/mpeg">Tarayıcınız ses desteklemiyor.</audio>\n</div>',
        exampleOut: 'Inline veri görseli ve HTML5 audio oynatıcısı.',
        starter: '<div class="kart">\n  <h3>Medya Galerisi</h3>\n  <img src="data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'180\' height=\'60\'><rect width=\'180\' height=\'60\' fill=\'%230f766e\'/><text x=\'20\' y=\'36\' fill=\'white\'>Atölye</text></svg>" alt="Atölye logosu">\n  <!-- controls öznitelikli video veya audio ekle -->\n</div>',
        solution: '<div class="kart">\n  <h3>Medya Galerisi</h3>\n  <img src="data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'200\' height=\'64\'><rect width=\'200\' height=\'64\' rx=\'8\' fill=\'%230f766e\'/><text x=\'24\' y=\'38\' fill=\'white\' font-family=\'sans-serif\'>Atölye Medya</text></svg>" alt="Atölye medya logosu">\n  <p><video controls width="220"><source src="tanitim.mp4" type="video/mp4">Video desteklenmiyor.</video></p>\n  <p><audio controls><source src="ses.mp3" type="audio/mpeg">Ses desteklenmiyor.</audio></p>\n</div>',
        task: 'Kartın içine `alt` açıklamalı bir `<img>`, `controls` özniteliğine sahip bir `<video>` ve bir `<audio>` etiketi yerleştir.',
        hint: '`<video controls><source src="tanitim.mp4" type="video/mp4"></video>` ve `<audio controls>...</audio>` yaz.',
        check: { contains: ['<img', 'alt=', '<video', '<audio', 'controls'] },
        eval: [
          {
            q: 'HTML5 `<video>` etiketinde oynat, duraklat ve ses düğmelerinin ekranda görünmesini sağlayan öznitelik hangisidir?',
            opts: ['src', 'controls', 'alt', 'href'],
            ans: 1,
            exp: '`controls` özniteliği tarayıcının yerleşik oynatma denetim çubuğunu görüntüler.'
          },
          {
            q: 'Bir `<video>` veya `<audio>` içinde farklı tarayıcılar için birden fazla medya formatı tanımlamak amacıyla hangi alt etiket kullanılır?',
            opts: ['<link>', '<source>', '<meta>', '<href>'],
            ans: 1,
            exp: '`<source src="..." type="...">` etiketi tarayıcının desteklediği ilk medya biçimini seçerek oynatmasını sağlar.'
          },
          {
            q: 'Modern tarayıcılarda bir `<video>` öğesinin kullanıcı tıklaması olmadan otomatik başlaması (autoplay) için hangi özniteliğin birlikte eklenmesi gerekir?',
            opts: ['poster', 'muted', 'alt', 'required'],
            ans: 1,
            exp: 'Tarayıcı politikaları kullanıcı rahatsızlığını önlemek için yalnızca `muted` (sessiz) olan videolarda otomatik oynatmaya (`autoplay`) izin verir.'
          }
        ]
      },
      {
        unit: 'HTLM5',
        kazanim: 'Web sayfaları arasında bağlantı sağlayan HTML kodunu uygular.',
        topics: [
          '3.5. Medya (Resim, Video ve Ses) Elemanları',
          '3.5.1. HTML5 img Kullanımı',
          '3.5.2. HTML5 video Kullanımı',
          '3.5.3. HTML5 audio> Kullanımı',
          '3.6. Bağlantı Elemanları',
          '3.6.1. HTML Bağlantı Söz Dizimi',
          '3.6.2. Sayfa İçi Bağlantılar',
          '3.6.3. Sayfalar Arası Bağlantılar',
          '3.6.4. Site Dışına Bağlantı',
          '3.6.5. Diğer Bağlantı Çeşitleri',
          '3.7. Form Elemanları',
          '3.7.1. Formun Tanımı',
          '3.7.2. Form Oluşturmak',
          '3.7.3. Form Elemanları',
          '3.7.4. Veri Giriş (Input) Özellikleri'
        ],
        mode: 'html',
        theory: 'Web’i bir ağ (hypertext) haline getiren temel eleman **`<a>` (anchor — bağlantı)** etiketidir. Hedef adres `href` özniteliğine yazılır. **Sayfa içi bağlantılar** `#id` ile aynı sayfadaki bir bölüme atlar, **sayfalar arası bağlantılar** `iletisim.html` gibi göreli yollar kullanır, **site dışı bağlantılar** `https://...` ile başlar ve yeni sekmede açılmak istendiğinde `target="_blank" rel="noopener"` eklenir. Ayrıca `mailto:` ve `tel:` özel bağlantı türleridir.',
        points: [
          '**Sayfa içi çapa:** `<a href="#bolum2">Bölüm 2</a>` tıklandığında `id="bolum2"` öğesine kaydırır.',
          '**Yeni sekme güvenliği:** Dış bağlantılarda `target="_blank" rel="noopener noreferrer"` güvenlik standardıdır.',
          '**Özel protokoller:** `mailto:destek@okul.edu.tr` e-posta istemcisini, `tel:+905551112233` telefon aramasını başlatır.'
        ],
        tip: 'Bağlantı metinleri "tıkla" yerine hedefi açıklayan ifadeler ("Ders Programını İncele") olursa erişilebilirlik puanı artar.',
        example: '<nav class="kart">\n  <a href="#hakkimizda">Sayfa İçi (Hakkımızda)</a> |\n  <a href="projeler.html">Sayfalar Arası</a> |\n  <a href="https://meb.gov.tr" target="_blank" rel="noopener">MEB (Yeni Sekme)</a> |\n  <a href="mailto:bilisim@okul.edu.tr">E-posta Gönder</a>\n</nav>\n<section id="hakkimizda" style="margin-top:12px"><h3>Hakkımızda</h3><p>Sayfa içi hedef bölümü.</p></section>',
        exampleOut: 'Sayfa içi, sayfalar arası, dış site ve e-posta bağlantılarını içeren menü.',
        starter: '<nav class="kart">\n  <a href="...">Bölüme Git</a> |\n  <a href="...">Dış Site</a>\n</nav>\n<section id="iletisim"><h3>İletişim</h3></section>',
        solution: '<nav class="kart">\n  <a href="#iletisim">İletişime Git</a> |\n  <a href="https://meb.gov.tr" target="_blank" rel="noopener">MEB Resmî Site</a> |\n  <a href="mailto:destek@okul.edu.tr">E-posta Yaz</a>\n</nav>\n<section id="iletisim" style="margin-top:10px"><h3>İletişim Bölümü</h3><p>Bize e-posta ile ulaşabilirsiniz.</p></section>',
        task: '`#iletisim` bölümüne sayfa içi bağlantı, `target="_blank"` ile bir dış site bağlantısı (`https://...`) ve `mailto:` ile bir e-posta bağlantısı oluştur.',
        hint: '`<a href="#iletisim">`, `<a href="https://..." target="_blank">` ve `<a href="mailto:...">` kullan.',
        check: { contains: ['href="#iletisim"', 'target="_blank"', 'mailto:'] },
        eval: [
          {
            q: 'Bir bağlantının yeni tarayıcı sekmesinde açılmasını sağlayan öznitelik ve değeri hangisidir?',
            opts: ['href="_new"', 'target="_blank"', 'open="tab"', 'rel="next"'],
            ans: 1,
            exp: '`target="_blank"` bağlantıyı yeni bir sekme veya pencerede açar.'
          },
          {
            q: 'Aynı sayfa içindeki `id="duyurular"` bölümüne atlamak için `href` değeri nasıl yazılmalıdır?',
            opts: ['href="duyurular"', 'href=".duyurular"', 'href="#duyurular"', 'href="@duyurular"'],
            ans: 2,
            exp: 'Sayfa içi çapa bağlantılarında hedef öğenin `id` adının önüne `#` işareti konur.'
          }
        ]
      },
      {
        unit: 'HTLM5',
        kazanim: 'Form elemanlarının özelliklerini gösteren HTML5 kodunu uygular.',
        topics: [
          '3.6.4. Site Dışına Bağlantı',
          '3.6.5. Diğer Bağlantı Çeşitleri',
          '3.7. Form Elemanları',
          '3.7.1. Formun Tanımı',
          '3.7.2. Form Oluşturmak',
          '3.7.3. Form Elemanları',
          '3.7.4. Veri Giriş (Input) Özellikleri'
        ],
        mode: 'html',
        theory: 'HTML5 `<form>` etiketi kullanıcıdan veri toplayıp sunucuya iletmek için kullanılır (`action` hedef uç noktayı, `method` ise `GET` veya `POST` yöntemini belirtir). HTML5 ile gelen `type="email"`, `number`, `date`, `tel`, `url`, `password`, `radio`, `checkbox` ve `file` giriş türleri hem mobil cihazlarda uygun klavyeyi otomatik açar hem de temel biçim denetimi yapar. `required`, `placeholder`, `min`, `max`, `maxlength` ve `pattern` öznitelikleriyle tarayıcı düzeyinde hızlı doğrulama sağlanır; ancak güvenlik için veriler sunucuda da yeniden doğrulanmalıdır.',
        points: [
          '**Temel form bileşenleri:** `<input>`, `<textarea>`, `<select>`/`<option>`, `<label for="...">` ve `<button type="submit">`.',
          '**`name` özniteliği:** Sunucuya anahtar-değer çifti olarak veri gönderilebilmesi için her form alanının benzersiz bir `name` değeri olmalıdır.',
          '**HTML5 yerleşik doğrulama:** `required` zorunlu alan tanımlar, `type="email"` geçerli e-posta yapısını denetler, `min`/`max` sayı sınırlar.',
          '**Radio vs Checkbox:** Aynı `name` değerine sahip `radio` düğmelerinden yalnızca biri seçilirken `checkbox` çoklu seçime izin verir.'
        ],
        tip: 'Aynı gruba ait radyo düğmelerinde (`type="radio"`) yalnızca bir seçenek seçilebilmesi için hepsine aynı `name` değeri verilmelidir.',
        example: '<form class="kart" method="post">\n  <h3>Kulüp Kayıt Formu</h3>\n  <p><label for="kAd">Ad Soyad:</label> <input id="kAd" name="ad" type="text" placeholder="Ada Yılmaz" required></p>\n  <p><label for="kMail">E-posta:</label> <input id="kMail" name="eposta" type="email" required></p>\n  <p><label for="kDal">Dal:</label> <select id="kDal" name="dal"><option>Yazılım</option><option>Web</option></select></p>\n  <button type="submit">Kaydı Gönder</button>\n</form>',
        exampleOut: 'Ad, e-posta, açılır liste ve gönder düğmeli HTML5 formu.',
        starter: '<form class="kart">\n  <h3>Öğrenci Başvuru</h3>\n  <p><input type="text" placeholder="Ad Soyad"></p>\n  <!-- email, select ve submit butonu ekle -->\n</form>',
        solution: '<form class="kart" method="post">\n  <h3>Öğrenci Başvuru</h3>\n  <p><label for="ad">Ad Soyad:</label> <input id="ad" name="ad" type="text" placeholder="Adınız" required></p>\n  <p><label for="mail">E-posta:</label> <input id="mail" name="mail" type="email" placeholder="ornek@okul.edu.tr" required></p>\n  <p><label for="sinif">Sınıf:</label> <select id="sinif" name="sinif"><option>11-A</option><option>11-B</option></select></p>\n  <button type="submit">Başvuruyu Gönder</button>\n</form>',
        task: 'Form içine `required` öznitelikli bir `type="email"` girişi, `<select>` açılır listesi ve `<button type="submit">` düğmesi ekle.',
        hint: '`<input type="email" required>`, `<select><option>...</option></select>` ve `<button type="submit">` ekle.',
        check: { contains: ['<form', 'type="email"', 'required', '<select', 'submit'] },
        eval: [
          {
            q: 'Kullanıcının boş bırakmadan doldurmasını zorunlu kılan HTML5 form özniteliği hangisidir?',
            opts: ['placeholder', 'required', 'readonly', 'disabled'],
            ans: 1,
            exp: '`required` özniteliği alan boş bırakıldığında formun gönderilmesini tarayıcı düzeyinde engeller.'
          },
          {
            q: 'Kullanıcının açılır listeden seçim yapabilmesini sağlayan HTML etiket çifti hangisidir?',
            opts: ['<ul> ve <li>', '<select> ve <option>', '<table> ve <tr>', '<form> ve <label>'],
            ans: 1,
            exp: '`<select>` açılır liste kutusunu, içindeki `<option>` etiketleri ise liste seçeneklerini tanımlar.'
          },
          {
            q: 'Bir formdaki `<input>` verisinin sunucuya anahtar-değer çifti olarak gönderilebilmesi için hangi özniteliğin tanımlanması zorunludur?',
            opts: ['placeholder', 'name', 'title', 'alt'],
            ans: 1,
            exp: 'Tarayıcı form verisini gönderirken yalnızca `name` özniteliğine sahip aktif form alanlarını HTTP isteğine dahil eder.'
          }
        ]
      },
      {
        unit: 'BASAMAKLI STİL ŞABLONU (CSS)',
        kazanim: 'Stil uygulanacak olan elemanların seçimini yapar.',
        topics: [
          '4.1. CSS Ekleme Yöntemleri',
          '4.1.1. Satır İçi CSS Ekleme',
          '4.1.2. Sayfa İçi CSS Ekleme',
          '4.1.3. Sayfa Dışı (Haricî) CSS Ekleme',
          '4.1.4. Çok Kullanılan CSS Kodları',
          '4.1.5. Seçiciler (Selectors)',
          '4.2. Kutu Modeli Özellikleri ve Çalışma Prensipleri',
          '4.2.1. CSS Ölçü Birimleri',
          '4.2.2. Dış Boşluk (Margin)'
        ],
        mode: 'css',
        theory: 'CSS kuralları HTML belgesine üç yöntemle eklenir: **satır içi (`style="..."`)**, **sayfa içi (`<style>`)** ve kurumsal projelerde standart olan **haricî stil dosyası (`<link rel="stylesheet" href="stil.css">`)**. Stillerin sayfadaki hangi elemanları etkileyeceğini **CSS seçicileri (selectors)** belirler: etiket seçici (`h3`), sınıf seçici (`.kart`), kimlik seçici (`#baslik`), öznitelik seçici (`input[type="email"]`), torun/doğrudan çocuk seçicileri (`.kart h3`, `.kutu-grup > div`) ve etkileşim durumlarını yakalayan sözde sınıflar (`:hover`, `:focus`, `:nth-child()`).',
        points: [
          '**Özgüllük (Specificity) sırası:** Satır içi stil (`1000`) > `#id` seçici (`100`) > `.sınıf` / `:hover` (`10`) > etiket seçici (`1`).',
          '**Haricî CSS avantajı:** Tek dosyadan tüm web sitesini yönetmeyi sağlar ve tarayıcı önbelleklemesiyle sayfa yükleme hızını artırır.',
          '**Birleşik seçiciler:** `.kart h3` tüm iç `h3`’leri, `.kutu-grup > div` ise yalnızca birinci düzey doğrudan çocuk `div`’leri hedefler.',
          '**Sözde sınıflar:** `:hover` fare üzerine gelindiğinde, `:focus` klavyeyle odaklanıldığında etkileşimli görsel geri bildirim üretir.'
        ],
        tip: 'Sınıf seçici nokta (`.kart`), kimlik seçici diyez (`#menu`) ile başlar; aynı sınıf birden çok elemanda, aynı `id` sayfada yalnızca bir elemanda kullanılır.',
        example: '.kart {\n  background: #e0f2fe;\n  border: 2px solid #0284c7;\n}\n.kart h3 {\n  color: #0369a1;\n}\n.kutu-grup > div:hover {\n  background: #0284c7;\n  color: #ffffff;\n}',
        exampleOut: 'Sınıf, torun ve :hover seçicileriyle stillendirilmiş önizleme kartı.',
        starter: '.kart {\n  background: #f1f5f9;\n}\n/* .kart h3 ve .kutu-grup > div için seçici ekle */',
        solution: '.kart {\n  background: #e0f2fe;\n  border: 2px solid #0284c7;\n}\n.kart h3 {\n  color: #0c4a6e;\n}\n.kutu-grup > div {\n  background: #bae6fd;\n  color: #0c4a6e;\n}',
        task: 'Sınıf seçici (`.kart`), torun seçici (`.kart h3`) ve çocuk seçici (`.kutu-grup > div`) kullanarak önizleme kartına mavi tonlu renkler uygula.',
        hint: '`.kart`, `.kart h3` ve `.kutu-grup > div` seçicilerinin her birine `color` veya `background` tanımla.',
        check: { contains: ['.kart', '.kart h3', '.kutu-grup'] },
        eval: [
          {
            q: 'Aşağıdaki CSS seçicilerinden hangisi `class="kart"` olan tüm HTML elemanlarını seçer?',
            opts: ['#kart', '.kart', 'kart', '*kart'],
            ans: 1,
            exp: 'Sınıf (class) seçiciler nokta `.` ile, kimlik (id) seçiciler ise `#` ile başlar.'
          },
          {
            q: 'Aynı elemana hem etiket (`p`), hem sınıf (`.yazi`), hem kimlik (`#ozel`) seçiciyle renk verilirse hangisi baskın olur?',
            opts: ['p', '.yazi', '#ozel', 'Hiçbiri uygulanmaz'],
            ans: 2,
            exp: 'CSS özgüllük sıralamasında `#id` seçicisi sınıf ve etiket seçicilerinden daha yüksek önceliğe sahiptir.'
          },
          {
            q: 'Haricî bir `stil.css` dosyasını HTML belgesinin `<head>` bölümüne bağlamak için hangi etiket kullanılır?',
            opts: ['<script src="stil.css">', '<link rel="stylesheet" href="stil.css">', '<style src="stil.css">', '<a href="stil.css">'],
            ans: 1,
            exp: 'Haricî CSS dosyaları `<head>` içinde `<link rel="stylesheet" href="stil.css">` etiketiyle sayfaya bağlanır.'
          }
        ]
      },
      {
        unit: 'BASAMAKLI STİL ŞABLONU (CSS)',
        kazanim: 'Kutu modeli özelliklerini açıklar.',
        topics: [
          '4.1.4. Çok Kullanılan CSS Kodları',
          '4.1.5. Seçiciler (Selectors)',
          '4.2. Kutu Modeli Özellikleri ve Çalışma Prensipleri',
          '4.2.1. CSS Ölçü Birimleri',
          '4.2.2. Dış Boşluk (Margin)',
          '4.2.3. Kenarlık (Border)',
          '4.2.4. İç Boşluk (Padding)',
          '4.2.5. İçerik (Content)',
          '4.2.6. Görünüm Ayarları',
          '4.2.7. Pozisyon Ayarları'
        ],
        mode: 'css',
        theory: 'CSS’de her HTML elemanı tarayıcı tarafından dört eş merkezli katmandan oluşan bir **Kutu Modeli (Box Model)** olarak hesaplanır: en içte **Content (İçerik)**, etrafında **Padding (İç Boşluk)**, onun dışında **Border (Kenarlık)** ve en dışta komşu elemanlarla mesafeyi ayarlayan **Margin (Dış Boşluk)**. Varsayılan `content-box` modelinde padding ve border genişliğe eklenerek taşma oluşturabilir; **`box-sizing: border-box`** kullanıldığında ise bu değerler tanımlanan genişliğin içinde kalarak öngörülebilir düzen sağlanır.',
        points: [
          '**İçten dışa katman sırası:** Content → Padding → Border → Margin (saat yönünde kısaltma: üst, sağ, alt, sol).',
          '**Ölçü birimleri:** Mutlak `px` yanında duyarlı tasarımda göreli `%`, `rem`, `em`, `vw` ve `vh` birimleri tercih edilir.',
          '**`box-sizing: border-box`:** Elemanın toplam genişliğinin `width` değerini aşmasını önleyen modern CSS sıfırlama standardıdır.',
          '**Görünüm ve konum:** `display` (`block`, `inline-block`, `flex`, `grid`) ve `position` (`relative`, `absolute`, `fixed`, `sticky`) kutuların akışını yönetir.'
        ],
        tip: 'Kutu modeli katmanlarını ezberlemek için "İçerik → İç Boşluk (Padding) → Çerçeve (Border) → Dış Boşluk (Margin)" sırasını hatırla.',
        example: '.kart {\n  box-sizing: border-box;\n  padding: 20px;\n  border: 3px solid #0284c7;\n  margin: 12px 0;\n  border-radius: 14px;\n}\n.kutu-grup > div {\n  padding: 16px;\n  border: 2px dashed #0369a1;\n}',
        exampleOut: 'Padding, border ve margin değerleri belirginleştirilmiş kutu modeli önizlemesi.',
        starter: '.kart {\n  /* padding, border ve margin ekle */\n}',
        solution: '.kart {\n  box-sizing: border-box;\n  padding: 22px;\n  border: 3px solid #0d9488;\n  margin: 14px 0;\n  border-radius: 12px;\n}',
        task: '`.kart` elemanına `box-sizing: border-box`, `padding`, `border` ve `margin` özelliklerinin tamamını uygula.',
        hint: '`.kart` içine `box-sizing: border-box; padding: 20px; border: 3px solid #0284c7; margin: 12px;` yaz.',
        check: { contains: ['padding', 'border', 'margin', 'box-sizing'] },
        eval: [
          {
            q: 'CSS kutu modelinde içerik (content) ile kenarlık (border) arasındaki boşluğu hangi özellik belirler?',
            opts: ['margin', 'padding', 'outline', 'float'],
            ans: 1,
            exp: '`padding` içerik ile kenarlık arasındaki iç boşluğu, `margin` ise kenarlık dışındaki komşu eleman boşluğunu belirler.'
          },
          {
            q: '`width: 200px` verilen bir kutuda `padding` ve `border` değerlerinin toplam genişliği 200px’in üzerine çıkarmaması için hangi kural yazılır?',
            opts: ['display: inline', 'box-sizing: border-box', 'position: static', 'overflow: visible'],
            ans: 1,
            exp: '`box-sizing: border-box` padding ve border kalınlığını tanımlanan genişlik ve yüksekliğin içine dahil eder.'
          },
          {
            q: '`margin: 10px 20px 30px 40px;` kısaltmasında değerler hangi sırayla uygulanır?',
            opts: ['Sol, Sağ, Üst, Alt', 'Üst, Sağ, Alt, Sol (saat yönü)', 'Alt, Üst, Sol, Sağ', 'Yalnızca sol ve sağ kenarlara'],
            ans: 1,
            exp: 'CSS dört değerli kısaltmalarda saat yönü kuralı geçerlidir: 10px üst, 20px sağ, 30px alt, 40px sol.'
          }
        ]
      },
      {
        unit: 'BASAMAKLI STİL ŞABLONU (CSS)',
        kazanim: 'RGB (Red, Green, Blue / Kırmızı, Yeşil, Mavi) değerleri ile renk tanımı yapar.',
        topics: [
          '4.3. Renk Kullanımı ve Tipografi',
          '4.3.1. Klasik Renk Tanımlama Çeşitleri',
          '4.3.2. Geçişli Renk Tanımlama',
          '4.3.3. Tipografi'
        ],
        mode: 'css',
        theory: 'CSS’de renkler adlandırılmış sabitlerle (`navy`), onaltılık kodlarla (`#0284c7`), HSL ile veya ekran piksellerinin çalışma mantığına doğrudan karşılık gelen **RGB / RGBA** değerleriyle tanımlanır. `rgb(r, g, b)` fonksiyonunda Kırmızı, Yeşil ve Mavi ışık kanallarının her biri `0` ile `255` arasında 8 bitlik değer alır; `rgba(r, g, b, alpha)` ise `0` (tam saydam) ile `1` (tam opak) arasında saydamlık ekler. Ayrıca `linear-gradient(...)` ve `radial-gradient(...)` fonksiyonlarıyla görsel dosya kullanmadan pürüzsüz renk geçişleri üretilir.',
        points: [
          '**RGB değer aralığı:** `rgb(0, 0, 0)` siyah, `rgb(255, 255, 255)` beyaz, `rgb(255, 0, 0)` saf kırmızı, `rgb(0, 255, 0)` saf yeşildir.',
          '**RGBA saydamlık:** `rgba(2, 132, 199, 0.15)` yalnızca zemin rengini yarı saydam yapar; `opacity` gibi alt elemanların metnini soluklaştırmaz.',
          '**Geçişli renkler:** `linear-gradient(135deg, rgb(2, 132, 199), rgb(15, 118, 110))` sıfır HTTP isteğiyle modern kart ve afiş arka planları üretir.',
          '**Tipografi uyumu:** Seçilen renk geçişleri üzerinde metnin okunaklı kalması için yeterli kontrast (`color: rgb(255, 255, 255)`) sağlanmalıdır.'
        ],
        tip: 'RGB’de her kanal 8 bit (0–255) olduğu için toplam 256 × 256 × 256 = 16.7 milyon renk üretilebilir.',
        example: '.kart {\n  background: linear-gradient(135deg, rgb(2, 132, 199), rgb(14, 165, 233));\n  color: rgb(255, 255, 255);\n  border: 2px solid rgba(15, 23, 42, 0.25);\n}\n.kutu-grup > div {\n  background: rgba(2, 132, 199, 0.14);\n  color: rgb(3, 105, 161);\n}',
        exampleOut: 'RGB doğrusal geçişli ve RGBA yarı saydam kutular.',
        starter: '.kart {\n  background: rgb(224, 242, 254);\n  color: rgb(15, 23, 42);\n}',
        solution: '.kart {\n  background: linear-gradient(120deg, rgb(3, 105, 161), rgb(13, 148, 136));\n  color: rgb(255, 255, 255);\n  border: 2px solid rgba(255, 255, 255, 0.4);\n}\n.kutu-grup > div {\n  background: rgba(13, 148, 136, 0.15);\n  color: rgb(15, 118, 110);\n}',
        task: '`.kart` için `rgb(...)` ve `linear-gradient(...)`, `.kutu-grup > div` için ise `rgba(...)` saydam arka plan tanımla.',
        hint: '`linear-gradient(120deg, rgb(...), rgb(...))` ve `rgba(..., 0.15)` fonksiyonlarını kullan.',
        check: { contains: ['rgb(', 'rgba(', 'linear-gradient'] },
        eval: [
          {
            q: '`rgb(0, 0, 255)` renk tanımı ekranda hangi rengi üretir?',
            opts: ['Saf kırmızı', 'Saf yeşil', 'Saf mavi', 'Beyaz'],
            ans: 2,
            exp: 'RGB sırası Kırmızı (Red), Yeşil (Green), Mavi (Blue) şeklindedir; üçüncü kanalın 255 olması saf mavi üretir.'
          },
          {
            q: '`rgba(15, 23, 42, 0.5)` ifadesindeki `0.5` değeri neyi belirler?',
            opts: ['Yazı kalınlığını', 'Kenarlık genişliğini', 'Rengin %50 opaklık (yarı saydamlık) düzeyini', 'Döndürme açısını'],
            ans: 2,
            exp: 'RGBA’daki dördüncü parametre (alpha) 0 (tam saydam) ile 1 (tam opak) arasında saydamlığı belirler.'
          }
        ]
      },
      {
        unit: 'BASAMAKLI STİL ŞABLONU (CSS)',
        kazanim: 'Duyarlılık (Responsivity) kavramının önemini açıklar.',
        topics: [
          '4.4. Duyarlılık (Responsivity)',
          '4.4.1. Medya Sorgusu',
          '4.4.2. Popüler CSS Frameworkleri',
          '4.4.3. Bootstrap Framework',
          '4.4.3.1. Konteyner Çeşitleri'
        ],
        mode: 'css',
        theory: '**Duyarlı tasarım (Responsive Design)**, tek bir HTML/CSS kod tabanının akıllı telefon, tablet, dizüstü ve geniş monitör ekranlarına yatay kaydırma gerektirmeden otomatik uyum sağlamasıdır. CSS **medya sorguları (`@media`)** ekran genişliğine göre kırılım noktaları (breakpoints) tanımlayarak düzeni yeniden şekillendirir. **Bootstrap** gibi popüler CSS çatıları (frameworks) ise 12 sütunlu esnek ızgara sistemi (`row` / `col-md-6`), hazır bileşenler ve `.container` / `.container-fluid` konteynerleriyle mobil öncelikli (Mobile-First) geliştirmeyi hızlandırır.',
        points: [
          '**Medya sorgusu:** `@media (max-width: 600px) { ... }` kuralı 600px ve altındaki dar ekranlarda devreye girer.',
          '**Bootstrap konteynerleri:** `.container` kırılıma göre ortalanmış sabit genişlik, `.container-fluid` her ekranda %100 tam genişlik sunar.',
          '**Mobil öncelikli (Mobile-First):** Temel stiller önce mobil için yazılır, ardından `@media (min-width: 768px)` ile büyük ekranlar genişletilir.',
          '**12 sütunlu ızgara:** Bootstrap kırılım ön ekleri (`sm`, `md`, `lg`, `xl`) sayesinde tek sınıfla farklı ekranlarda sütun sayısı değiştirilir.'
        ],
        tip: 'Duyarlı kutularda `flex-direction: column` (dar ekranda alt alta) ve `flex-direction: row` (geniş ekranda yan yana) geçişi en sık kullanılan kalıptır.',
        example: '.kutu-grup {\n  display: flex;\n  gap: 10px;\n}\n@media (max-width: 520px) {\n  .kutu-grup {\n    flex-direction: column;\n  }\n  .kart {\n    background: #fef3c7;\n  }\n}',
        exampleOut: 'Dar ekranda kutuları alt alta dizen @media duyarlı kuralı.',
        starter: '.kutu-grup {\n  display: flex;\n  gap: 10px;\n}\n/* max-width medya sorgusu ekle */',
        solution: '.kutu-grup {\n  display: flex;\n  gap: 10px;\n}\n@media (max-width: 550px) {\n  .kutu-grup {\n    flex-direction: column;\n  }\n  .kart {\n    padding: 10px;\n    background: #e0f2fe;\n  }\n}',
        task: '`@media (max-width: ...)` medya sorgusu yazarak dar ekranlarda `.kutu-grup` düzenini `flex-direction: column` olacak şekilde ayarla.',
        hint: '`@media (max-width: 550px) { .kutu-grup { flex-direction: column; } }` kuralını ekle.',
        check: { contains: ['@media', 'max-width', 'flex-direction'] },
        eval: [
          {
            q: 'CSS’de ekran genişliğine bağlı olarak farklı stil kuralları uygulamak için hangi yapı kullanılır?',
            opts: ['@import', '@media', '@charset', '@page'],
            ans: 1,
            exp: '`@media` sorguları cihazın ekran genişliği, yönü veya tema tercihine göre koşullu CSS kuralları uygular.'
          },
          {
            q: 'Bootstrap framework’ünde ekran genişliğinden bağımsız olarak her zaman %100 genişlik kaplayan konteyner sınıfı hangisidir?',
            opts: ['.container-sm', '.container-fluid', '.container-fixed', '.row-full'],
            ans: 1,
            exp: '`.container-fluid` tüm ekran boyutlarında tam genişlik (%100) kaplar; `.container` ise kırılım noktalarına göre sabit maksimum genişlik alır.'
          },
          {
            q: 'Bootstrap 12 sütunlu ızgara sisteminde orta (md) ve üstü ekranlarda yan yana 3 eşit kart yerleştirmek için her karta hangi sınıf verilmelidir?',
            opts: ['col-md-3', 'col-md-4', 'col-md-6', 'col-md-12'],
            ans: 1,
            exp: '12 sütun 3 eşit karta bölündüğünde her kart 4 sütun (`col-md-4`) kaplar (4 + 4 + 4 = 12).'
          }
        ]
      },
      {
        unit: 'ETKİLEŞİM (JAVASCRİPT)',
        kazanim: 'Değişkenler ve veri tiplerini kullanarak etkileşimli sayfalar geliştirir.',
        topics: [
          '5.1. Javascript Kod Yapısı ve Değişkenler',
          '5.1.1. Seçiciler',
          '5.1.2. Değişkenler ve Veri Tipleri',
          '5.1.3. Operatörlerin Kullanımı ve Kullanım Yerleri'
        ],
        mode: 'js',
        theory: '**JavaScript**, HTML iskeleti ve CSS görünümüyle kurulan web sayfalarına istemci tarafında canlı davranış, form kontrolü ve hesaplama gücü kazandıran programlama dilidir. Modern ECMAScript (ES6+) standardında değeri yeniden atanmayacak sabitler **`const`**, değişebilir veriler **`let`** anahtar sözcüğüyle tanımlanır. Temel veri tipleri `String` (metin), `Number` (tam/ondalık sayı), `Boolean` (`true`/`false`), `Object` (nesne/dizi), `null` ve `undefined` şeklindedir; çalışma zamanında tip denetimi `typeof` operatörüyle yapılır.',
        points: [
          '**`const` ve `let`:** Eski işlev kapsamlı `var` yerine blok kapsamlı `const` (sabit) ve `let` (değişken) kullanmak kapsam hatalarını önler.',
          '**`typeof` operatörü** bir değişkenin veri tipini (`"number"`, `"string"`, `"boolean"`) çalışma zamanında doğrulamaya yarar.',
          '**Aritmetik ve şablon metinler:** `` `Toplam: ${tutar} TL` `` yapısı değişkenleri metin içine okunaklı biçimde gömer.',
          '**DOM seçicileri:** `document.querySelector()` ve `document.getElementById()` ile HTML öğeleri seçilip içerikleri dinamik olarak değiştirilir.'
        ],
        tip: 'JavaScript dinamik tipli bir dildir; `"5" + 3` sonucu `"53"` (metin birleştirme) iken `Number("5") + 3` sonucu `8` olur.',
        example: 'const ders = "Web Tabanlı Uygulama";\nlet adet = 3;\nconst birimFiyat = 120;\nconst toplam = adet * birimFiyat;\nconsole.log("Ders:", ders);\nconsole.log("Toplam Tutar:", toplam, "TL");\nconsole.log("Tip:", typeof toplam);',
        exampleOut: 'Ders: Web Tabanlı Uygulama\nToplam Tutar: 360 TL\nTip: number',
        starter: 'const urun = "Web Hosting";\nlet ay = 6;\nconst aylik = 80;\n// toplam değişkenini hesapla ve console.log ile yazdır\n',
        solution: 'const urun = "Web Hosting";\nlet ay = 6;\nconst aylik = 80;\nconst toplam = ay * aylik;\nconsole.log(urun + " Toplam: " + toplam + " TL");\nconsole.log("Tip:", typeof toplam);',
        task: '`ay * aylik` işlemiyle `toplam` tutarı hesapla, hem sonucu hem de `typeof toplam` çıktısını `console.log` ile yazdır.',
        hint: '`const toplam = ay * aylik;` yazıp `console.log(toplam)` ve `console.log(typeof toplam)` ekle.',
        check: { contains: ['const', 'typeof', 'console.log'], outContains: ['480', 'number'] },
        eval: [
          {
            q: 'Modern JavaScript’te değeri sonradan değiştirilmeyecek bir sabit hangi anahtar kelime ile tanımlanır?',
            opts: ['let', 'const', 'dim', 'static'],
            ans: 1,
            exp: '`const` yeniden atama yapılamayan blok kapsamlı sabitler tanımlamak için kullanılır.'
          },
          {
            q: 'JavaScript’te `typeof true` ifadesinin döndürdüğü değer nedir?',
            opts: ['"string"', '"number"', '"boolean"', '"object"'],
            ans: 2,
            exp: '`true` ve `false` mantıksal değerlerinin veri tipi `"boolean"`dır.'
          },
          {
            q: 'JavaScript’te `console.log("5" + 3)` ve `console.log(Number("5") + 3)` ifadelerinin çıktıları sırasıyla nedir?',
            opts: ['8 ve 8', '"53" ve 8', '8 ve "53"', 'Hata verir'],
            ans: 1,
            exp: 'Bir taraf string olduğunda `+` operatörü metin birleştirme (`"53"`) yapar; `Number("5")` dönüşümüyle sayısal toplama (`8`) elde edilir.'
          }
        ]
      },
      {
        unit: 'ETKİLEŞİM (JAVASCRİPT)',
        kazanim: 'Fonksiyon türlerini kullanarak etkileşimli sayfa geliştirir.',
        topics: [
          '5.2. Olaylar ve Fonksiyonlar',
          '5.2.1. Parametresiz (Basit) Fonksiyonlar',
          '5.2.2. Parametreli Fonksiyonlar',
          '5.2.3. Return Komutu'
        ],
        mode: 'js',
        theory: '**Fonksiyonlar**, belirli bir görevi yerine getiren, kod tekrarını önleyen ve gerektiğinde farklı girdilerle tekrar tekrar çağrılabilen modüler kod bloklarıdır. JavaScript’te **parametresiz fonksiyonlar**, **parametreli fonksiyonlar**, **`return` ile değer döndüren fonksiyonlar** ve modern ES6 **ok fonksiyonları (`=>`)** kullanılır. Web sayfalarında buton tıklaması (`click`), klavye girişi (`input`) veya form gönderimi (`submit`) gibi tarayıcı olayları `addEventListener` aracılığıyla bu fonksiyonları tetikler.',
        points: [
          '**Parametreler**, aynı fonksiyonun farklı verilerle yeniden kullanılmasını sağlar (`function kdvHesapla(fiyat, oran)`).',
          '**`return` deyimi**, hesaplanan sonucu fonksiyonu çağıran ifadeye geri döndürür ve fonksiyon yürütmesini o satırda sonlandırır.',
          '**Ok fonksiyonu (Arrow function):** `const kare = x => x * x;` biçiminde kısa, modern ve olay dinleyicilerinde sık kullanılan sözdizimi sunar.',
          '**Olay bağlantısı:** HTML içi `onclick` yerine `btn.addEventListener("click", fonksiyon)` kullanmak yapı ile davranışı temiz biçimde ayırır.'
        ],
        tip: 'Bir fonksiyonun içine `return` yazmazsan varsayılan olarak `undefined` döndürür; sonucu başka hesapta kullanacaksan mutlaka `return` ekle.',
        example: 'function kdvliFiyat(tutar, oran) {\n  return tutar + (tutar * oran / 100);\n}\nconst sonuc = kdvliFiyat(500, 20);\nconsole.log("KDV Dahil:", sonuc, "TL");',
        exampleOut: 'KDV Dahil: 600 TL',
        starter: 'function ortalamaHesapla(not1, not2) {\n  // iki notun ortalamasını return ile döndür\n}\nconsole.log("Ortalama:", ortalamaHesapla(80, 90));',
        solution: 'function ortalamaHesapla(not1, not2) {\n  return (not1 + not2) / 2;\n}\nconsole.log("Ortalama:", ortalamaHesapla(80, 90));',
        task: '`ortalamaHesapla(not1, not2)` fonksiyonunu `return` kullanarak tamamla ve `80` ile `90` için sonucu `85` olarak yazdır.',
        hint: 'Fonksiyon gövdesine `return (not1 + not2) / 2;` yaz.',
        check: { contains: ['function', 'return'], outContains: ['85'] },
        eval: [
          {
            q: 'Bir JavaScript fonksiyonunun hesapladığı sonucu çağrıldığı satıra geri iletmesini sağlayan komut hangisidir?',
            opts: ['break', 'return', 'console.log', 'continue'],
            ans: 1,
            exp: '`return` fonksiyonun sonucunu çağırana döndürür; `console.log` ise yalnızca konsola metin yazar.'
          },
          {
            q: 'Aşağıdakilerden hangisi iki parametre alıp toplamını döndüren geçerli bir JavaScript fonksiyonudur?',
            opts: ['def topla(a, b): return a + b', 'function topla(a, b) { return a + b; }', 'func topla(a; b) => a + b', 'topla(a, b) := a + b'],
            ans: 1,
            exp: 'JavaScript’te fonksiyonlar `function ad(p1, p2) { return ...; }` veya ok fonksiyonu `(a, b) => a + b` sözdizimiyle yazılır.'
          },
          {
            q: 'İçinde `return` ifadesi bulunmayan bir JavaScript fonksiyonu çağrıldığında varsayılan olarak hangi değeri döndürür?',
            opts: ['0', 'null', 'undefined', 'false'],
            ans: 2,
            exp: 'Açıkça `return` ile değer döndürmeyen her JavaScript fonksiyonu otomatik olarak `undefined` döndürür.'
          }
        ]
      },
      {
        unit: 'ETKİLEŞİM (JAVASCRİPT)',
        kazanim: 'Kontrol yapılarını kullanarak etkileşimli sayfa geliştirir.',
        topics: [
          '5.3. Kontrol Yapıları',
          '5.3.1. if Yapısı',
          '5.3.2. if-else Yapısı',
          '5.3.3. else if Yapısı',
          '5.3.4. Switch-Case'
        ],
        mode: 'js',
        theory: '**Kontrol yapıları**, etkileşimli web uygulamasının kullanıcı girdilerine, form değerlerine veya hesaplama sonuçlarına göre farklı akış yolları seçmesini sağlar. Aralık ve bileşik mantıksal koşullarda (`&&`, `||`, `!`) **`if` / `else if` / `else`** zinciri; belirli sabit değerlerin eşleştirilmesinde ise **`switch-case`** yapısı tercih edilir. JavaScript’te beklenmedik otomatik tip dönüşümlerini önlemek için `==` yerine hem değeri hem veri tipini karşılaştıran katı eşitlik operatörü **`===`** kullanılmalıdır.',
        points: [
          '**`if / else if / else`:** Koşullar yukarıdan aşağıya değerlendirilir ve doğru çıkan ilk kod bloğu çalıştırılır.',
          '**`switch-case`:** Menü seçimi, gün adı veya kullanıcı rolü gibi sabit eşitliklerde temiz görünüm sunar; her `case` sonunda `break` yazılır.',
          '**Katı eşitlik (`===`):** `"5" === 5` ifadesi `false` döndürerek gevşek eşitlik (`==`) kaynaklı gizli mantık hatalarını engeller.',
          '**Üçlü operatör (Ternary):** Kısa ikili atamalarda `const durum = not >= 50 ? "Geçti" : "Kaldı";` pratik kullanım sağlar.'
        ],
        tip: '`switch` bloklarında `break` yazmayı unutursan sonraki `case` blokları da koşulsuz çalışmaya devam eder (fall-through).',
        example: 'const puan = 86;\nif (puan >= 85) {\n  console.log("Durum: Takdir / Pekiyi");\n} else if (puan >= 70) {\n  console.log("Durum: Teşekkür / İyi");\n} else if (puan >= 50) {\n  console.log("Durum: Geçti");\n} else {\n  console.log("Durum: Kaldı");\n}',
        exampleOut: 'Durum: Takdir / Pekiyi',
        starter: 'const sicaklik = 32;\n// 30 ve üstü "Sıcak", 15-29 "Ilık", altı "Soğuk" yazdır\n',
        solution: 'const sicaklik = 32;\nif (sicaklik >= 30) {\n  console.log("Sıcak");\n} else if (sicaklik >= 15) {\n  console.log("Ilık");\n} else {\n  console.log("Soğuk");\n}',
        task: '`sicaklik` değişkenine göre `if / else if / else` kurarak 30 ve üstünde `"Sıcak"`, 15–29 arasında `"Ilık"`, altında `"Soğuk"` yazdır.',
        hint: '`if (sicaklik >= 30)` ardından `else if (sicaklik >= 15)` ve `else` bloklarını oluştur.',
        check: { contains: ['if', 'else if', 'else'], outContains: ['sıcak'] },
        eval: [
          {
            q: 'JavaScript’te hem değerin hem veri tipinin eşit olduğunu kontrol eden operatör hangisidir?',
            opts: ['=', '==', '===', '!='],
            ans: 2,
            exp: '`===` (strict equality) tür dönüşümü yapmadan hem değerin hem de veri tipinin aynı olmasını arar.'
          },
          {
            q: '`switch-case` yapısında eşleşen durum çalıştıktan sonra diğer durumlara geçilmesini önleyen komut hangisidir?',
            opts: ['stop', 'break', 'exit', 'pass'],
            ans: 1,
            exp: '`break` komutu `switch` bloğundan çıkılmasını sağlar.'
          },
          {
            q: 'JavaScript’te `"10" == 10` ve `"10" === 10` karşılaştırmalarının mantıksal sonuçları sırasıyla nedir?',
            opts: ['true ve true', 'false ve false', 'true ve false', 'false ve true'],
            ans: 2,
            exp: '`==` tür dönüşümü yaparak `"10"` ile `10`’u eşit (`true`) sayar; `===` ise string ile number tipleri farklı olduğu için `false` döndürür.'
          }
        ]
      },
      {
        unit: 'ETKİLEŞİM (JAVASCRİPT)',
        kazanim: 'Dizileri kullanarak etkileşimli sayfa geliştirir.',
        topics: [
          '5.4. Diziler',
          '5.5. Döngüler Zamanlayıcılar ve Popüler Javascript Kütüphaneleri',
          '5.5.1. Sayaçlar',
          '5.5.2. For Döngüsü',
          '5.5.3. While Döngüsü',
          '5.5.4. Do-While Döngüsü'
        ],
        mode: 'js',
        theory: '**Diziler (Arrays)**, ürün katalogları, öğrenci notları veya alışveriş sepeti öğeleri gibi birden çok veriyi sıralı biçimde tek bir değişkende saklayan koleksiyon yapılarıdır. JavaScript’te dizi indeksleri her zaman **`0`**’dan başlar ve toplam eleman sayısı `.length` özelliğiyle okunur. `.push()` dizinin sonuna yeni eleman ekler, `.pop()` sondan çıkarır, `.join()` elemanları ayraçla metne çevirir; modern web geliştirmede `.map()`, `.filter()` ve `.find()` metotlarıyla dinamik listeler ve arama filtreleri kolayca üretilir.',
        points: [
          '**Sıfır tabanlı indeksleme:** `const dersler = ["HTML", "CSS", "JS"];` dizisinde ilk eleman `dersler[0]`, son eleman `dersler[dersler.length - 1]`’dir.',
          '**Ekleme ve çıkarma:** `.push()` sona ekler, `.pop()` sondan siler, `.unshift()` başa ekler, `.shift()` baştan siler.',
          '**Arama ve birleştirme:** `.includes()` elemanın dizide olup olmadığını sınar, `.join(", ")` elemanları tek metne dönüştürür.',
          '**Yüksek düzey metotlar:** `.filter()` koşula uyan öğeleri süzer, `.map()` her öğeyi yeni bir biçime (ör. HTML kartına) dönüştürür.'
        ],
        tip: 'Dizideki son elemana her zaman `dizi[dizi.length - 1]` ile güvenle erişebilirsin.',
        example: 'const sepet = ["Klavye", "Fare"];\nsepet.push("Monitör");\nconsole.log("Ürün Sayısı:", sepet.length);\nconsole.log("İlk Ürün:", sepet[0]);\nconsole.log("Liste:", sepet.join(", "));',
        exampleOut: 'Ürün Sayısı: 3\nİlk Ürün: Klavye\nListe: Klavye, Fare, Monitör',
        starter: 'const dersler = ["HTML5", "CSS3"];\n// "JavaScript" ekle, eleman sayısını ve tüm listeyi yazdır\n',
        solution: 'const dersler = ["HTML5", "CSS3"];\ndersler.push("JavaScript");\nconsole.log("Adet:", dersler.length);\nconsole.log("Dersler:", dersler.join(" - "));',
        task: '`dersler` dizisine `.push("JavaScript")` ile eleman ekle; `.length` değerini ve dizi içeriğini `console.log` ile yazdır.',
        hint: '`dersler.push("JavaScript");` ardından `console.log(dersler.length)` ve `console.log(dersler)` kullan.',
        check: { contains: ['.push', '.length'], outContains: ['3', 'javascript'] },
        eval: [
          {
            q: '`const renkler = ["Kırmızı", "Yeşil", "Mavi"];` dizisinde `"Mavi"` elemanına nasıl erişilir?',
            opts: ['renkler[3]', 'renkler[2]', 'renkler[1]', 'renkler(2)'],
            ans: 1,
            exp: 'Dizi indeksleri 0’dan başlar: 0=Kırmızı, 1=Yeşil, 2=Mavi.'
          },
          {
            q: 'Bir JavaScript dizisinin sonuna yeni eleman eklemek için hangi metot kullanılır?',
            opts: ['.pop()', '.push()', '.shift()', '.slice()'],
            ans: 1,
            exp: '`.push()` dizinin sonuna bir veya daha fazla eleman ekler.'
          }
        ]
      },
      {
        unit: 'ETKİLEŞİM (JAVASCRİPT)',
        kazanim: 'Döngüleri kullanarak etkileşimli sayfa geliştirir.',
        topics: [
          '5.4. Diziler',
          '5.5. Döngüler Zamanlayıcılar ve Popüler Javascript Kütüphaneleri',
          '5.5.1. Sayaçlar',
          '5.5.2. For Döngüsü',
          '5.5.3. While Döngüsü',
          '5.5.4. Do-While Döngüsü',
          '5.5.5. Zamanlayıcılar',
          '5.5.6. Popüler Javascript Kütüphaneleri',
          '5.5.7. jQuery Kütüphanesi'
        ],
        mode: 'js',
        theory: '**Döngüler**, dizilerdeki verileri tarama, toplam/ortalama hesaplama ve dinamik HTML öğeleri üretme gibi tekrarlayan işlemleri kısa ve hatasız kodla otomatikleştirir. Tur sayısı belliyse **`for`**, koşul sağlandığı sürece tekrarlanacaksa **`while`**, gövdenin en az bir kez çalışması şartsa **`do-while`** döngüsü seçilir. Etkileşimli web uygulamalarında ayrıca gecikmeli veya periyodik çalışan **`setTimeout`** / **`setInterval`** zamanlayıcıları ile DOM manipülasyonunu kolaylaştıran jQuery ve modern JavaScript kütüphaneleri yer alır.',
        points: [
          '**`for` döngüsü:** Sayaç başlangıcı, devam koşulu ve artış (`for (let i = 0; i < n; i++)`) tek başlıkta kontrol edilir.',
          '**`while` vs `do-while`:** `while` koşulu başta, `do-while` ise bloğu bir kez çalıştırdıktan sonra sonda denetler.',
          '**Zamanlayıcılar:** `setTimeout(fn, 1000)` işlemi 1 saniye sonra bir kez, `setInterval(fn, 1000)` ise her saniye tekrarlı çalıştırır (`clearInterval` ile durdurulur).',
          '**Sonsuz döngü önlemi:** Sayaç değişkeni her turda güncellenmezse tarayıcı sekmesi kilitlenir; sınır koşulları dikkatle test edilmelidir.'
        ],
        tip: 'Bir dizideki tüm elemanları toplamak için başlangıçta `let toplam = 0;` tanımlayıp `for` döngüsü içinde `toplam += dizi[i];` yap.',
        example: 'const notlar = [75, 85, 90, 100];\nlet toplam = 0;\nfor (let i = 0; i < notlar.length; i++) {\n  toplam += notlar[i];\n}\nconsole.log("Toplam:", toplam);\nconsole.log("Ortalama:", toplam / notlar.length);',
        exampleOut: 'Toplam: 350\nOrtalama: 87.5',
        starter: 'const fiyatlar = [100, 150, 250];\nlet toplam = 0;\n// for döngüsüyle fiyatları topla ve console.log ile yazdır\n',
        solution: 'const fiyatlar = [100, 150, 250];\nlet toplam = 0;\nfor (let i = 0; i < fiyatlar.length; i++) {\n  toplam += fiyatlar[i];\n}\nconsole.log("Sepet Toplamı:", toplam);',
        task: '`fiyatlar` dizisindeki tüm sayıları `for` döngüsüyle topla ve `500` sonucunu `console.log` ile yazdır.',
        hint: '`for (let i = 0; i < fiyatlar.length; i++) { toplam += fiyatlar[i]; }` yaz.',
        check: { contains: ['for', 'toplam'], outContains: ['500'] },
        eval: [
          {
            q: 'Koşul baştan yanlış olsa bile gövdesini en az bir kez çalıştıran döngü yapısı hangisidir?',
            opts: ['for', 'while', 'do-while', 'for-in'],
            ans: 2,
            exp: '`do-while` döngüsü önce kod bloğunu bir kez yürütür, ardından `while` koşulunu kontrol eder.'
          },
          {
            q: 'Web sayfalarında belirli bir milisaniye aralıkla bir fonksiyonu tekrarlı çalıştırmak için hangi JavaScript zamanlayıcısı kullanılır?',
            opts: ['setInterval', 'clearTimeout', 'parseInt', 'addEventListener'],
            ans: 0,
            exp: '`setInterval(fn, ms)` verilen fonksiyonu her `ms` milisaniyede bir tekrar çağırır; `setTimeout` ise tek seferlik gecikme sağlar.'
          }
        ]
      },
      {
        unit: 'ARKA UÇ YAZILIM GELİŞTİRME',
        kazanim: '.Net Core özelliklerini açıklar.',
        topics: [
          '6.1. .NET Core Teknolojisi',
          '6.1.1. .NET Kurulumu',
          '6.1.2. ASP.NET Core ve Diğer Teknolojilerden Farkı'
        ],
        mode: 'php',
        theory: '**.NET Core (güncel adıyla .NET 8/9 LTS)**, Microsoft ve açık kaynak topluluğu tarafından geliştirilen yüksek performanslı, modüler ve **çapraz platform (Windows, Linux, macOS)** yazılım geliştirme platformudur. Web uygulamaları ve REST API’ler oluşturmak için kullanılan **ASP.NET Core**, hafif **Kestrel** web sunucusu, yerleşik bağımlılık enjeksiyonu (Dependency Injection), ara katman (Middleware) işlem hattı ve bulut/konteyner (Docker) uyumluluğuyla yalnızca Windows + IIS bağımlı klasik .NET Framework’ten belirgin biçimde ayrılır.',
        points: [
          '**Açık kaynak ve çapraz platform:** Klasik .NET Framework yalnızca Windows’ta çalışırken .NET Core Linux ve macOS sunucularda da doğal çalışır.',
          '**Yüksek performans:** Yerleşik Kestrel HTTP sunucusu ve yalnızca gerekli bileşenleri yükleyen modüler mimarisiyle çok yüksek eşzamanlı istek karşılar.',
          '**Birleşik ekosistem ve CLI:** Web (ASP.NET Core MVC/Razor), REST API ve konsol projeleri `dotnet new`, `dotnet build`, `dotnet run` komutlarıyla yönetilir.',
          '**Yerleşik Bağımlılık Enjeksiyonu (DI):** Servisler `Program.cs` üzerinde kayıt edilerek gevşek bağlı ve test edilebilir uygulamalar üretilir.'
        ],
        tip: 'Klasik .NET Framework = sadece Windows + IIS; .NET Core = çapraz platform + açık kaynak + Kestrel + yüksek performans.',
        example: '<?php\n// Sunucu tarafı platform kontrol simülasyonu (.NET Core mantığı)\n$platform = "Linux / Windows / macOS";\n$sunucu = "Kestrel HTTP Server";\n$acikKaynak = "Evet";\necho "Platform: " . $platform;\necho "Sunucu: " . $sunucu;\necho "Açık Kaynak: " . $acikKaynak;\n?>',
        exampleOut: 'Platform: Linux / Windows / macOS\nSunucu: Kestrel HTTP Server\nAçık Kaynak: Evet',
        starter: '<?php\n$cati = "ASP.NET Core";\n$lisans = "Açık Kaynak";\n// $cati ve $lisans bilgilerini echo ile yazdır\n?>',
        solution: '<?php\n$cati = "ASP.NET Core";\n$lisans = "Açık Kaynak";\n$platform = "Çapraz Platform";\necho "Çatı: " . $cati;\necho "Özellik: " . $lisans . " - " . $platform;\n?>',
        task: 'Sunucu tarafı simülatöründe `ASP.NET Core`, `Açık Kaynak` ve `Çapraz Platform` bilgilerini değişkenlere atayıp `echo` ile yazdır.',
        hint: '`$platform = "Çapraz Platform";` ekleyip `echo` ile birleştirerek yazdır (`.` etrafında boşluk bırak).',
        check: { contains: ['echo', 'asp.net core'], outContains: ['asp.net core', 'açık kaynak'] },
        eval: [
          {
            q: '.NET Core’u klasik .NET Framework’ten ayıran en belirgin özellik hangisidir?',
            opts: ['Yalnızca Windows XP’de çalışması', 'Açık kaynaklı ve çapraz platform (Windows, Linux, macOS) olması', 'HTML desteklememesi', 'Yalnızca konsol uygulamaları üretmesi'],
            ans: 1,
            exp: '.NET Core açık kaynak kodludur ve Windows’un yanı sıra Linux ile macOS sunucularında da doğal olarak çalışır.'
          },
          {
            q: 'ASP.NET Core uygulamalarında varsayılan olarak gelen hafif ve hızlı çapraz platform web sunucusu hangisidir?',
            opts: ['Kestrel', 'Notepad', 'Paint', 'FileZilla'],
            ans: 0,
            exp: 'Kestrel, ASP.NET Core ile yerleşik gelen yüksek performanslı çapraz platform web sunucusudur.'
          }
        ]
      },
      {
        unit: 'ARKA UÇ YAZILIM GELİŞTİRME',
        kazanim: 'MVC tasarım desenini kullanarak web uygulamaları geliştirir',
        topics: [
          '6.2. MVC Tasarım Deseni',
          '6.2.1. MVC Projesi Oluşturma',
          '6.2.2. Model Katmanı',
          '6.2.3. Controller Katmanı',
          '6.2.4. View Katmanı',
          '6.2.5. Razor Pages'
        ],
        mode: 'php',
        theory: '**MVC (Model–View–Controller)** tasarım deseni, web uygulamasını sorumlulukların ayrılması ilkesiyle üç bağımsız katmana böler: **Model** veriyi, doğrulama kurallarını ve iş mantığını taşır; **View** (`.cshtml` Razor şablonları) kullanıcıya sunulacak HTML çıktısını üretir; **Controller** ise gelen HTTP isteğini karşılayıp Model ile View arasındaki akışı yönetir. ASP.NET Core ayrıca sayfa odaklı senaryolar için **Razor Pages** mimarisini sunar: her sayfa bir `.cshtml` görünümü ile ona eşlik eden **`PageModel`** (`.cshtml.cs`) arka kodundan oluşur, `@page` yönergesiyle doğrudan URL’ye eşlenir ve ayrı Controller/Action karmaşası olmadan temiz `OnGet`/`OnPost` işleyicileri sağlar.',
        points: [
          '**Model Katmanı:** Veri sınıfları (örn. `Ogrenci`, `Urun`), doğrulama ek açıklamaları ve veritabanı erişim yapısını içerir.',
          '**Controller Katmanı:** İstekleri (`/Urun/Detay/5`) karşılayan `Action` metotlarını barındırır ve uygun `IActionResult` yanıtını döndürür.',
          '**View Katmanı (Razor):** `@Model.Ad` gibi C# ifadelerini HTML şablonuyla harmanlayıp güvenli biçimde tarayıcıya gönderir.',
          '**6.2.5. Razor Pages farkı:** MVC denetleyici/eylem (Controller–Action) odaklıdır; Razor Pages ise `@page` + `PageModel` (`OnGet`/`OnPost`) yapısıyla sayfa odaklı (page-focused) geliştirme sunarak form ve CRUD sayfalarını sadeleştirir.'
        ],
        tip: 'MVC akış sırası: İstemci İsteği → Controller → Model (Veri) → Controller → View (HTML) → Tarayıcı.',
        example: '<?php\n// MVC Katman Akışı Simülasyonu\nfunction urunModel($id) {\n  return "Urun #" . $id . " - Klavye";\n}\nfunction urunView($veri) {\n  return "<h1>" . $veri . "</h1>";\n}\n// Controller akışı\n$modelVeri = urunModel(101);\necho urunView($modelVeri);\n?>',
        exampleOut: '<h1>Urun #101 - Klavye</h1>',
        starter: '<?php\nfunction ogrenciModel($ad) {\n  return "Öğrenci: " . $ad;\n}\n// ogrenciView($veri) fonksiyonunu yazıp Controller akışında echo ile çağır\n?>',
        solution: '<?php\nfunction ogrenciModel($ad) {\n  return "Öğrenci: " . $ad;\n}\nfunction ogrenciView($veri) {\n  return "<p>" . $veri . "</p>";\n}\n$veri = ogrenciModel("Deniz");\necho ogrenciView($veri);\n?>',
        task: '`ogrenciView($veri)` fonksiyonunu tanımla, `ogrenciModel("Deniz")` çıktısını View fonksiyonuna geçirip `echo` ile ekrana yazdır.',
        hint: '`function ogrenciView($veri) { return "<p>" . $veri . "</p>"; }` yaz ve `echo ogrenciView($veri);` ile çağır.',
        check: { contains: ['function', 'return', 'echo'], outContains: ['deniz', '<p>'] },
        eval: [
          {
            q: 'MVC mimarisinde gelen HTTP isteğini karşılayıp Model ile View arasındaki koordinasyonu sağlayan katman hangisidir?',
            opts: ['Model', 'View', 'Controller', 'CSS'],
            ans: 2,
            exp: 'Controller katmanı istekleri karşılar, gerekli veriyi Model’den alır ve uygun View’ı döndürür.'
          },
          {
            q: 'ASP.NET Core MVC’de HTML içine C# kodları yerleştirerek dinamik View üretmek için kullanılan şablon motoru hangisidir?',
            opts: ['Razor', 'Photoshop', 'SQLite', 'Bootstrap'],
            ans: 0,
            exp: 'Razor (`.cshtml` dosyaları), `@` işaretiyle HTML içinde sunucu tarafı C# ifadeleri yazılmasını sağlar.'
          },
          {
            q: 'ASP.NET Core’daki **Razor Pages** yaklaşımını klasik MVC’den ayıran en belirgin özellik hangisidir?',
            opts: ['Veritabanı kullanmaması', 'Sayfa odaklı olup `@page` yönergesi ve eşlik eden `PageModel` (`OnGet`/`OnPost`) sınıfıyla çalışması', 'Yalnızca CSS dosyası üretmesi', 'Sunucu tarafında C# çalıştırmaması'],
            ans: 1,
            exp: 'Razor Pages her web sayfasını `.cshtml` görünümü ve `.cshtml.cs` `PageModel` sınıfı çifti olarak kurgular; ayrı bir Controller sınıfına ihtiyaç duymadan sayfa odaklı çalışır.'
          }
        ]
      },
      {
        unit: 'ARKA UÇ YAZILIM GELİŞTİRME',
        kazanim: 'Standart klasör ve sayfaları kullanarak web uygulamaları geliştirir.',
        topics: [
          '6.3. Standart Klasör ve Dosyalar',
          '6.4. Ara Katman (Middleware)',
          '6.4.1. İşlem Hattı (Pipeline)'
        ],
        mode: 'php',
        theory: 'Yeni bir ASP.NET Core MVC projesi oluşturulduğunda ekip çalışmasını kolaylaştıran **standart klasör ve dosya yapısı** otomatik hazırlanır: **`Controllers/`** HTTP isteklerini yöneten denetleyici sınıflarını, **`Models/`** veri ve görünüm modellerini, **`Views/`** her Controller’a karşılık gelen Razor görünümlerini (ve ortak ana şablon olan `Views/Shared/_Layout.cshtml` ile `_ViewImports.cshtml` dosyalarını), **`wwwroot/`** ise CSS, JavaScript ve görsel gibi statik varlıkları barındırır. Uygulamanın servis kayıtları ve işlem hattı **`Program.cs`**, ortam ayarları ve bağlantı dizeleri ise **`appsettings.json`** içinde yönetilir.',
        points: [
          '**`wwwroot/`:** `app.UseStaticFiles()` ara katmanı aracılığıyla tarayıcıdan doğrudan erişilebilen CSS, JS ve görsellerin kök klasörüdür.',
          '**`Views/Shared/_Layout.cshtml`:** Tüm alt sayfalarda ortak üst menü ve alt bilgiyi sunar; sayfa içeriğini `@RenderBody()` noktasına basar.',
          '**`_ViewImports.cshtml` ve `_ViewStart.cshtml`:** Ortak `@using`, Tag Helper tanımları ve varsayılan Layout ataması tüm görünümlere tek yerden uygulanır.',
          '**`Program.cs` ve `appsettings.json`:** Bağımlılık enjeksiyonu, ara katmanlar ve veritabanı bağlantı dizeleri bu dosyalarda yapılandırılır.'
        ],
        tip: 'Sınavda statik dosyaların (CSS/JS/resim) ASP.NET Core projesinde hangi klasörde saklandığı sık sorulur: cevap her zaman `wwwroot`!',
        example: '<?php\n$klasorler = ["Controllers", "Models", "Views", "wwwroot"];\nforeach ($klasorler as $k) {\n  echo "Klasör hazır: /" . $k;\n}\n?>',
        exampleOut: 'Klasör hazır: /Controllers\nKlasör hazır: /Models\nKlasör hazır: /Views\nKlasör hazır: /wwwroot',
        starter: '<?php\n$dosyalar = ["Program.cs", "appsettings.json", "_Layout.cshtml"];\n// foreach döngüsüyle standart dosyaları yazdır\n?>',
        solution: '<?php\n$dosyalar = ["Program.cs", "appsettings.json", "_Layout.cshtml"];\nforeach ($dosyalar as $d) {\n  echo "Yapılandırma/Şablon: " . $d;\n}\n?>',
        task: '`foreach` döngüsü kullanarak `$dosyalar` dizisindeki tüm standart ASP.NET Core dosyalarını `echo` ile listele.',
        hint: '`foreach ($dosyalar as $d) { echo "Dosya: " . $d; }` şeklinde yaz.',
        check: { contains: ['foreach', 'echo'], outContains: ['program.cs', '_layout.cshtml'] },
        eval: [
          {
            q: 'ASP.NET Core MVC projesinde CSS, JavaScript ve resim gibi statik dosyalar hangi standart klasörde saklanır?',
            opts: ['Models', 'Controllers', 'wwwroot', 'Migrations'],
            ans: 2,
            exp: '`wwwroot` klasörü istemciye doğrudan sunulan tüm statik varlıkların kök dizinidir.'
          },
          {
            q: 'ASP.NET Core MVC’de tüm alt sayfaların ortak üst bilgi ve alt bilgi düzenini tanımlayan dosya hangisidir?',
            opts: ['_Layout.cshtml', 'appsettings.json', 'Program.cs', 'Index.css'],
            ans: 0,
            exp: '`Views/Shared/_Layout.cshtml` ortak sayfa şablonudur ve her sayfanın kendi içeriğini `@RenderBody()` noktasına yerleştirir.'
          }
        ]
      },
      {
        unit: 'ARKA UÇ YAZILIM GELİŞTİRME',
        kazanim: 'Ara katman (Middleware) yapısını kullanır.',
        topics: [
          '6.3. Standart Klasör ve Dosyalar',
          '6.4. Ara Katman (Middleware)',
          '6.4.1. İşlem Hattı (Pipeline)',
          '6.4.2. İşlem Hattını Bölümleme',
          '6.4.3. Dâhilî Ara Katmanlar ve Öncelik Sıraları'
        ],
        mode: 'php',
        theory: '**Ara Katman (Middleware)**, ASP.NET Core uygulamasına gelen her HTTP isteğinin ve istemciye dönen yanıtın sırayla geçtiği **işlem hattını (Request Pipeline)** oluşturan modüler yazılım bileşenleridir. `Program.cs` içinde tanımlanan HTTPS yönlendirme (`UseHttpsRedirection`), statik dosya sunumu (`UseStaticFiles`), yönlendirme (`UseRouting`), kimlik doğrulama (`UseAuthentication`) ve yetkilendirme (`UseAuthorization`) sırayla çalışır; her bileşen `await next()` çağrısıyla isteği bir sonraki halkaya aktarabilir veya yetkisiz durumda işlemi kısa devre (short-circuit) yaparak durdurabilir.',
        points: [
          '**Sıralama güvenliği belirler:** Kimlik doğrulama (`UseAuthentication`) her zaman yetkilendirmeden (`UseAuthorization`) önce çağrılmalıdır.',
          '**Kısa devre (Short-circuit):** Bir ara katman isteği geçersiz bulursa (ör. 401/403 veya statik dosya yanıtı) sonraki katmanlara geçmeden yanıt döndürür.',
          '**İşlem hattını bölümleme:** `app.Use()` zincire devam eder, `app.Run()` hattı sonlandırır, `app.Map("/admin", ...)` belirli yollar için ayrı dal oluşturur.',
          '**Hata yönetimi:** Canlı ortamda `UseExceptionHandler` güvenli hata sayfası sunarak sistem içi hassas hata izlerinin sızmasını engeller.'
        ],
        tip: 'Middleware sırasını bir havaalanı güvenlik kontrolüne benzet: önce kimlik kontrolü (Authentication), sonra uçağa biniş izni (Authorization)!',
        example: '<?php\n$oturumAcik = 1;\n$yetki = "Admin";\necho "1. HTTPS Kontrolü: Geçti";\nif ($oturumAcik == 1) {\n  echo "2. Authentication: Doğrulandı";\n  if ($yetki == "Admin") {\n    echo "3. Authorization: İzin Verildi";\n  } else {\n    echo "3. Authorization: 403 Yetkisiz";\n  }\n} else {\n  echo "2. Authentication: 401 Giriş Gerekli";\n}\n?>',
        exampleOut: '1. HTTPS Kontrolü: Geçti\n2. Authentication: Doğrulandı\n3. Authorization: İzin Verildi',
        starter: '<?php\n$girisVar = 1;\n$rol = "Ogrenci";\n// $girisVar == 1 ise kimlik doğrulandı yaz, $rol == "Admin" değilse "403 Yetkisiz" yaz\n?>',
        solution: '<?php\n$girisVar = 1;\n$rol = "Ogrenci";\nif ($girisVar == 1) {\n  echo "Kimlik Doğrulandı";\n  if ($rol == "Admin") {\n    echo "200 Panel Açıldı";\n  } else {\n    echo "403 Yetkisiz Erişim";\n  }\n} else {\n  echo "401 Giriş Gerekli";\n}\n?>',
        task: 'Middleware işlem hattını simüle et: `$girisVar == 1` ise `"Kimlik Doğrulandı"` yazdır, ardından `$rol == "Admin"` kontrolü yaparak değilse `"403 Yetkisiz Erişim"` döndür.',
        hint: 'İç içe iki `if / else` bloğu kullanarak önce oturumu, sonra rolü kontrol et.',
        check: { contains: ['if', 'else', 'echo'], outContains: ['kimlik doğrulandı', '403'] },
        eval: [
          {
            q: 'ASP.NET Core işlem hattında (Pipeline) doğru ara katman (Middleware) sırası hangisidir?',
            opts: ['UseAuthorization → UseAuthentication', 'UseAuthentication → UseAuthorization', 'UseEndpoints → UseHttpsRedirection', 'Sıranın hiçbir önemi yoktur'],
            ans: 1,
            exp: 'Önce kullanıcının kimliği doğrulanır (`UseAuthentication`), ardından o kimliğin yetkisi (`UseAuthorization`) denetlenir.'
          },
          {
            q: 'HTTP istek ve yanıtlarının sırayla işlendiği ara katman zincirine ne ad verilir?',
            opts: ['İşlem Hattı (Pipeline)', 'Veritabanı Şeması', 'Tipografi', 'DOM Ağacı'],
            ans: 0,
            exp: 'Ara katmanların (Middleware) sıralı biçimde birleşerek isteği işlediği yapıya işlem hattı (Request Pipeline) denir.'
          }
        ]
      },
      {
        unit: 'ARKA UÇ YAZILIM GELİŞTİRME',
        kazanim: 'Yönlendirme (Routing) mekanizmasını kullanır.',
        topics: [
          '6.5. Yönlendirme (Routing)',
          '6.5.1. Varsayılan Yönlendirme',
          '6.5.2. Özel Yönlendirme Oluşturma',
          '6.5.3. Parametre Kısıtlamaları',
          '6.5.4. Öznitelik Yönlendirmeleri',
          '6.5.5. İstek Yolunu Değiştirme',
          '6.5.6. Belirteç Değiştirme'
        ],
        mode: 'php',
        theory: '**Yönlendirme (Routing)**, kullanıcının tarayıcıya yazdığı URL adresini (`/Urun/Detay/42`) uygun **Controller** ve **Action** metoduna eşleyen mekanizmadır. ASP.NET Core MVC’de varsayılan rota `{controller=Home}/{action=Index}/{id?}` şablonudur; buna ek olarak özel rotalar, tip kısıtlamaları (`{id:int:min(1)}`) ve `[Route("urunler/{id:int}")]` **öznitelik yönlendirmeleri** kullanılır. Ayrıca **6.5.5. İstek Yolunu Değiştirme** (`UsePathBase("/panel")` veya URL Rewrite kurallarıyla alt yol/SEO dostu adres yönlendirme) ve **6.5.6. Belirteç Değiştirme (Token Replacement)** (`[Route("[controller]/[action]")]` köşeli parantez belirteçlerinin sınıf ve metot adlarıyla otomatik değiştirilmesi) sayesinde yeniden adlandırmalarda bozulmayan esnek rotalar kurulur.',
        points: [
          '**Varsayılan ve özel rota:** Kök URL (`/`) `HomeController.Index()` metodunu çalıştırır; `{id?}` soru işareti parametrenin isteğe bağlı olduğunu bildirir.',
          '**Parametre kısıtlamaları:** `{id:int}` veya `{yil:range(2020,2030)}` gibi kısıtlamalar geçersiz tipteki istekleri Action çalışmadan eler.',
          '**İstek yolunu değiştirme:** `app.UsePathBase("/okul")` veya `UseRewriter()` ile gelen URL yolu uygulama alt dizinine ya da kalıcı yeni adrese yönlendirilir.',
          '**Belirteç değiştirme (Token Replacement):** `[Route("api/[controller]/[action]")]` tanımında `[controller]` ve `[action]` belirteçleri otomatik olarak ilgili Controller ve Action adıyla değiştirilir (ör. `UrunController` → `api/Urun/Liste`).'
        ],
        tip: 'URL’de `/Ogrenci/Detay/7` geldiğinde Controller=`Ogrenci`, Action=`Detay`, id=`7` olarak çözümlenir.',
        example: '<?php\n$controller = "Urun";\n$action = "Detay";\n$id = 15;\nif ($controller == "Urun" && $action == "Detay" && $id > 0) {\n  echo "Rota Eşleşti -> UrunController::Detay(" . $id . ")";\n} else {\n  echo "404 Sayfa Bulunamadı";\n}\n?>',
        exampleOut: 'Rota Eşleşti -> UrunController::Detay(15)',
        starter: '<?php\n$controller = "Ogrenci";\n$action = "Liste";\n$sinif = 11;\n// Rota kontrolü yapıp eşleşen Controller::Action bilgisini yazdır\n?>',
        solution: '<?php\n$controller = "Ogrenci";\n$action = "Liste";\n$sinif = 11;\nif ($controller == "Ogrenci" && $action == "Liste") {\n  echo "Rota: OgrenciController::Liste(" . $sinif . ")";\n} else {\n  echo "404 Rota Bulunamadı";\n}\n?>',
        task: '`$controller == "Ogrenci"` ve `$action == "Liste"` koşulunu kontrol edip `"Rota: OgrenciController::Liste(11)"` çıktısını üret.',
        hint: '`&&` ile iki koşulu birleştirip `echo` içinde `$sinif` değişkenini yazdır.',
        check: { contains: ['if', '&&', 'echo'], outContains: ['ogrencicontroller', '11'] },
        eval: [
          {
            q: '`{controller=Home}/{action=Index}/{id?}` rota şablonunda `id?` ifadesindeki `?` işareti ne anlama gelir?',
            opts: ['id değerinin yalnızca metin olacağını', 'id parametresinin isteğe bağlı (opsiyonel) olduğunu', 'id değerinin zorunlu olduğunu', 'Rotanın devre dışı bırakıldığını'],
            ans: 1,
            exp: 'Soru işareti (`?`), `id` parametresi URL’de verilmeden de rotanın eşleşebileceğini belirtir.'
          },
          {
            q: '`/Kitap/Detay/12` isteği varsayılan MVC rotasına göre hangi Controller ve Action’ı tetikler?',
            opts: ['Controller: Detay, Action: Kitap', 'Controller: Home, Action: Detay', 'Controller: Kitap, Action: Detay, id: 12', 'Controller: 12, Action: Kitap'],
            ans: 2,
            exp: 'Varsayılan şablonda birinci segment Controller (`Kitap`), ikinci segment Action (`Detay`), üçüncü segment ise `id` (`12`) parametresidir.'
          },
          {
            q: '`OgrenciController` sınıfı üzerine `[Route("okul/[controller]/[action]")]` yazıldığında **Belirteç Değiştirme (Token Replacement)** sonucu `Liste` metodu hangi URL ile eşleşir?',
            opts: ['/okul/[controller]/[action]', '/okul/Ogrenci/Liste', '/Liste/Ogrenci/okul', '/Home/Index'],
            ans: 1,
            exp: 'Köşeli parantez içindeki `[controller]` ve `[action]` belirteçleri ASP.NET Core tarafından otomatik olarak sınıf (`Ogrenci`) ve metot (`Liste`) adlarıyla değiştirilir.'
          }
        ]
      },
      {
        unit: 'ARKA UÇ YAZILIM GELİŞTİRME',
        kazanim: 'Form işlemleri ve model doğrulama yapar.',
        topics: [
          '6.6. Form İşlemleri',
          '6.6.1. Form GET Metodu Kullanımı',
          '6.6.2. Form POST Metodu Kullanımı',
          '6.6.3. Form ile Dosya Yükleme',
          '6.6.4. Doğrulama İşlemleri (Validation)',
          '6.6.5. Model Doğrulama (Model Validation)',
          '6.6.6. İstemci Taraflı Doğrulama (Client Side Validation)'
        ],
        mode: 'php',
        theory: 'Web formları veriyi sunucuya **`GET`** (arama/filtreleme gibi URL sorgu dizisiyle taşınan okuma işlemleri) veya **`POST`** (kayıt, giriş, parola ve dosya yükleme gibi HTTP gövdesinde taşınan yazma işlemleri) metoduyla iletir. Dosya yüklemede `enctype="multipart/form-data"` zorunludur ve güvenlik gereği sunucuda mutlaka **izinli uzantı beyaz listesi (`.jpg`, `.png`, `.pdf`)**, dosya boyutu sınırı ve benzersiz rastgele dosya adı (`Guid`) uygulanmalıdır. Sunucuda Model Binding sonrasında **`ModelState.IsValid`** kontrol edilir; ayrıca POST işlemlerinde **CSRF saldırılarına karşı `[ValidateAntiForgeryToken]`** ve **XSS saldırılarına karşı Razor’ın otomatik HTML çıktı kodlaması** (güvensiz `@Html.Raw()` kullanmadan) hayati önem taşır.',
        points: [
          '**GET vs POST:** Parola ve hassas veriler URL geçmişinde/sunucu günlüklerinde kalmaması için asla GET ile değil, HTTPS üzerinden POST ile gönderilir.',
          '**Model Doğrulama:** `[Required]`, `[EmailAddress]`, `[Range(1, 100)]` gibi Data Annotations kuralları sunucuda `ModelState.IsValid` ile zorunlu doğrulanır.',
          '**CSRF ve XSS Koruması:** `[HttpPost]` eylemlerinde `[ValidateAntiForgeryToken]` sahte siteler arası istekleri engeller; Razor `@Model.Ad` çıktıyı otomatik kodlayarak XSS’i önler.',
          '**Güvenli Dosya Yükleme:** `IFormFile` ile gelen dosyalarda uzantı/MIME beyaz listesi ve maksimum boyut (ör. 2 MB) denetimi yapılmadan diske kayıt yapılmamalıdır.'
        ],
        tip: 'Dosya yükleme formlarında `method="post"` ve `enctype="multipart/form-data"` ikilisini birlikte yazmayı unutma!',
        example: '<?php\n$metot = "POST";\n$ad = "Kerem";\n$notu = 92;\nif ($metot == "POST" && $ad != "" && $notu >= 0 && $notu <= 100) {\n  echo "ModelState Geçerli -> Kayıt alındı: " . $ad . " (" . $notu . ")";\n} else {\n  echo "Doğrulama Hatası!";\n}\n?>',
        exampleOut: 'ModelState Geçerli -> Kayıt alındı: Kerem (92)',
        starter: '<?php\n$ad = "Ada";\n$yas = 17;\n// $ad boş değilse ve $yas >= 15 && $yas <= 20 ise "Model Geçerli" yazdır\n?>',
        solution: '<?php\n$ad = "Ada";\n$yas = 17;\nif ($ad != "" && $yas >= 15 && $yas <= 20) {\n  echo "Model Geçerli: " . $ad . " (" . $yas . ")";\n} else {\n  echo "Model Hatası";\n}\n?>',
        task: '`$ad` alanının boş olmadığını ve `$yas` değerinin `15` ile `20` arasında olduğunu sunucu tarafında doğrulayıp `"Model Geçerli"` çıktısını yazdır.',
        hint: '`if ($ad != "" && $yas >= 15 && $yas <= 20)` koşulunu yaz.',
        check: { contains: ['if', '&&', '15', '20'], outContains: ['model geçerli', 'ada'] },
        eval: [
          {
            q: 'Kullanıcı kayıt veya parola giriş formlarında verilerin URL adres çubuğunda görünmemesi için hangi HTTP metodu kullanılmalıdır?',
            opts: ['GET', 'POST', 'HEAD', 'OPTIONS'],
            ans: 1,
            exp: 'POST metodu form verilerini URL yerine HTTP istek gövdesinde (body) taşır.'
          },
          {
            q: 'ASP.NET Core MVC’de sunucuya gelen form modelinin doğrulama kurallarından geçip geçmediği hangi özellikle kontrol edilir?',
            opts: ['ViewBag.Count', 'ModelState.IsValid', 'Html.Raw', 'Route.Length'],
            ans: 1,
            exp: '`ModelState.IsValid`, model üzerindeki `[Required]`, `[Range]` gibi doğrulama kurallarının tümü sağlandığında `true` döner.'
          },
          {
            q: 'ASP.NET Core MVC’de POST formlarını **CSRF (Siteler Arası İstek Sahteciliği)** saldırılarına karşı korumak için Controller eylemine hangi öznitelik eklenir?',
            opts: ['[AllowAnonymous]', '[ValidateAntiForgeryToken]', '[HttpGet]', '[HtmlRaw]'],
            ans: 1,
            exp: '`[ValidateAntiForgeryToken]` özniteliği, form Tag Helper’ın gizli olarak eklediği anti-forgery belirtecini sunucuda doğrulayarak dış sitelerden yapılan sahte POST isteklerini engeller.'
          }
        ]
      },
      {
        unit: 'ARKA UÇ YAZILIM GELİŞTİRME',
        kazanim: 'Etiket yardımcılarını (Tag Helpers) kullanır.',
        topics: [
          '6.7. Etiket Yardımcıları (Tag Helper)',
          '6.7.1. Input Tag Helper Kullanımı',
          '6.7.2. Label Tag Helper Kullanımı',
          '6.7.3. Form Tag Helper Kullanımı',
          '6.7.4. Validation Tag Helper Kullanımı'
        ],
        mode: 'php',
        theory: '**Etiket Yardımcıları (Tag Helpers)**, ASP.NET Core Razor görünümlerinde standart HTML etiketlerine `asp-for`, `asp-controller`, `asp-action`, `asp-route-id` ve `asp-validation-for` gibi sunucu tarafı öznitelikleri ekleyerek temiz, okunaklı ve derleme zamanında tip güvenli HTML üretilmesini sağlar. Örneğin `<input asp-for="Eposta" />` yazıldığında Razor bunu otomatik olarak doğru `id`, `name`, `type` ve istemci doğrulama (`data-val-*`) öznitelikleriyle HTML’e dönüştürür; `<form>` Tag Helper’ı ise gizli anti-CSRF belirtecini kendiliğinden ekler.',
        points: [
          '**Form Tag Helper:** `<form asp-controller="Urun" asp-action="Ekle">` hedef URL’yi rotalara uygun üretir ve otomatik anti-CSRF token ekler.',
          '**Input & Label Tag Helper:** `asp-for="Ad"` model özelliğinin adını, veri tipini ve `[Display(Name="...")]` etiketini doğrudan HTML’e bağlar.',
          '**Validation Tag Helper:** `<span asp-validation-for="Ad"></span>` alan bazlı, `<div asp-validation-summary="All">` ise özet hata mesajı gösterir.',
          '**Temiz HTML uyumu:** Eski `@Html.EditorFor()` yardımcılarına kıyasla standart HTML yapısını koruduğu için ön yüz CSS sınıflarıyla kolayca birleşir.'
        ],
        tip: 'Tag Helpers klasik HTML sözdizimini bozmadığı için ön yüz tasarımcılarıyla arka uç geliştiricilerinin aynı Razor dosyasında rahatça çalışmasını sağlar.',
        example: '<?php\n// Tag Helper -> HTML dönüştürme simülasyonu\nfunction inputHelper($alan, $tip) {\n  return "<input id=\'" . $alan . "\' name=\'" . $alan . "\' type=\'" . $tip . "\'>";\n}\necho inputHelper("Eposta", "email");\necho inputHelper("Sifre", "password");\n?>',
        exampleOut: "<input id='Eposta' name='Eposta' type='email'>\n<input id='Sifre' name='Sifre' type='password'>",
        starter: '<?php\nfunction formAction($controller, $action) {\n  // "/" . $controller . "/" . $action döndür\n}\necho "Hedef: " . formAction("Ogrenci", "Kaydet");\n?>',
        solution: '<?php\nfunction formAction($controller, $action) {\n  return "/" . $controller . "/" . $action;\n}\necho "Hedef: " . formAction("Ogrenci", "Kaydet");\n?>',
        task: '`formAction($controller, $action)` fonksiyonunu tamamlayarak Tag Helper’ın üreteceği `"/Ogrenci/Kaydet"` adresini `echo` ile yazdır.',
        hint: 'Fonksiyon içine `return "/" . $controller . "/" . $action;` yaz.',
        check: { contains: ['function', 'return'], outContains: ['/ogrenci/kaydet'] },
        eval: [
          {
            q: 'ASP.NET Core Razor’da bir `<input>` elemanını modeldeki `Fiyat` özelliğine bağlayan Tag Helper özniteliği hangisidir?',
            opts: ['asp-route="Fiyat"', 'asp-for="Fiyat"', 'asp-area="Fiyat"', 'asp-css="Fiyat"'],
            ans: 1,
            exp: '`asp-for` özniteliği HTML form elemanlarını doğrudan ViewModel özelliklerine bağlar.'
          },
          {
            q: 'Belirli bir model alanına ait doğrulama hata mesajını ekranda göstermek için hangi Tag Helper kullanılır?',
            opts: ['asp-validation-for', 'asp-append-version', 'asp-action', 'asp-controller'],
            ans: 0,
            exp: '`<span asp-validation-for="AlanAdi"></span>` ilgili özelliğe ait doğrulama hatasını otomatik olarak görüntüler.'
          }
        ]
      },
      {
        unit: 'ARKA UÇ YAZILIM GELİŞTİRME',
        kazanim: 'Doğrulama işlemleri yapar.',
        topics: [
          '6.7. Etiket Yardımcıları (Tag Helper)',
          '6.7.1. Input Tag Helper Kullanımı',
          '6.7.2. Label Tag Helper Kullanımı',
          '6.7.3. Form Tag Helper Kullanımı',
          '6.7.4. Validation Tag Helper Kullanımı'
        ],
        mode: 'php',
        theory: '**Doğrulama (Validation)**, kullanıcıdan gelen tüm girdilerin iş mantığına veya veritabanına ulaşmadan önce eksiksiz, doğru biçimde ve güvenli sınırlar içinde olmasını garanti eden temel kalite ve güvenlik katmanıdır. İstemci tarafında (jQuery Unobtrusive Validation / HTML5) anlık kullanıcı geri bildirimi sağlanırken **sunucu tarafında (`ModelState.IsValid`)** asıl güvenlik denetimi yapılır. `[Required]` (zorunlu), `[StringLength]` (karakter sınırı), `[Range]` (sayısal aralık), `[RegularExpression]` (kalıp denetimi) ve `[Compare]` (parola tekrarı eşleşmesi) en yaygın kurallardır.',
        points: [
          '**Katmanlı doğrulama:** Tarayıcı doğrulaması geliştirici araçları veya API istemcileriyle aşılabilir; sunucu doğrulaması asla atlanmamalıdır.',
          '**Yönlendirici hata mesajları:** `ErrorMessage = "Parola en az 8 karakter olmalıdır"` gibi açık mesajlar kullanıcı deneyimini yükseltir.',
          '**`Compare` kontrolü:** Kayıt ve şifre değiştirme formlarında iki parola alanının birebir eşleşmesini doğrular.',
          '**Özel doğrulama:** Standart kuralların yetmediği iş mantıklarında (ör. T.C. kimlik doğrulama) özel `ValidationAttribute` sınıfları yazılabilir.'
        ],
        tip: 'Kullanıcıdan gelen her veriye "güvenilmez" gözüyle bakıp sunucuda doğrulamak, güvenli web yazılım geliştirmenin altın kuralıdır.',
        example: '<?php\n$sifre = "Kod2026!";\n$tekrar = "Kod2026!";\n$uzunluk = 8;\nif ($uzunluk >= 8 && $sifre == $tekrar) {\n  echo "Doğrulama Başarılı: Parola uygun.";\n} else {\n  echo "Hata: Parola en az 8 karakter olmalı ve eşleşmelidir.";\n}\n?>',
        exampleOut: 'Doğrulama Başarılı: Parola uygun.',
        starter: '<?php\n$stok = 12;\n$fiyat = 250;\n// $stok > 0 ve $fiyat >= 10 ise "Ürün doğrulandı" yazdır\n?>',
        solution: '<?php\n$stok = 12;\n$fiyat = 250;\nif ($stok > 0 && $fiyat >= 10) {\n  echo "Ürün doğrulandı: Stok=" . $stok . ", Fiyat=" . $fiyat;\n} else {\n  echo "Doğrulama hatası: Geçersiz stok veya fiyat.";\n}\n?>',
        task: '`$stok > 0` ve `$fiyat >= 10` doğrulama kurallarını kontrol ederek `"Ürün doğrulandı"` mesajını yazdır.',
        hint: '`if ($stok > 0 && $fiyat >= 10)` koşuluyla doğrulama sonucunu `echo` ile yazdır.',
        check: { contains: ['if', '&&', 'echo'], outContains: ['ürün doğrulandı', '250'] },
        eval: [
          {
            q: 'İstemci taraflı (JavaScript/HTML5) doğrulama yapılmış olsa bile sunucu taraflı doğrulamanın zorunlu olma nedeni nedir?',
            opts: ['HTML5 çok yavaş çalışır', 'İstemci kontrolleri tarayıcıdan devre dışı bırakılabilir veya doğrudan HTTP isteğiyle aşılabilir', 'Sunucuda if komutu yoktur', 'Tarayıcılar form gönderemez'],
            ans: 1,
            exp: 'Kullanıcılar geliştirici araçlarıyla veya haricî istemcilerle istemci doğrulamasını atlayabilir; bu yüzden sunucu doğrulaması zorunludur.'
          },
          {
            q: 'Kayıt formunda "Şifre" ve "Şifre Tekrar" alanlarının aynı olup olmadığını denetleyen Data Annotation hangisidir?',
            opts: ['[Range]', '[Compare]', '[Phone]', '[CreditCard]'],
            ans: 1,
            exp: '`[Compare("Sifre")]` özniteliği iki özelliğin birbirine eşit olmasını doğrular.'
          }
        ]
      },
      {
        unit: 'ARKA UÇ YAZILIM GELİŞTİRME',
        kazanim: 'Paket yöneticisini (Nuget) kullanır.',
        topics: [
          '6.8. Paket Yöneticisi (NuGet)',
          '6.8.1. Paket Yöneticisi Araçları'
        ],
        mode: 'php',
        theory: '**NuGet**, .NET projelerine üçüncü parti veya Microsoft tarafından sunulan hazır kütüphaneleri (Entity Framework Core, Newtonsoft.Json, AutoMapper vb.) kolayca eklemeyi, güncellemeyi ve sürüm bağımlılıklarını yönetmeyi sağlayan **resmî paket yöneticisidir**. Paketler Visual Studio NuGet arayüzünden, Package Manager Console’dan veya `.NET CLI` (`dotnet add package ...`) komutuyla projeye dahil edilir ve `.csproj` dosyasında `<PackageReference>` olarak kayıt altına alınır.',
        points: [
          '**Bağımlılık çözümü:** Bir paket kurulduğunda ihtiyaç duyduğu alt paketler de NuGet tarafından otomatik indirilir.',
          '**`.csproj` kaydı:** Kurulu paket adları ve sürümleri proje dosyasında saklandığı için başka bilgisayarda `dotnet restore` ile aynen kurulur.',
          '**Anlamsal sürümleme (SemVer):** `8.0.4` sürümünde 8=Ana (Major), 0=Ara (Minor), 4=Yama (Patch) sürümü ifade eder.'
        ],
        tip: 'Projeyi GitHub’a yüklerken paketlerin indirildiği ağır klasörleri değil, paket listesini tutan `.csproj` dosyasını paylaşmak yeterlidir.',
        example: '<?php\n$paketler = ["Microsoft.EntityFrameworkCore 8.0", "Swashbuckle.AspNetCore 6.5"];\nforeach ($paketler as $p) {\n  echo "NuGet Kuruldu: " . $p;\n}\n?>',
        exampleOut: 'NuGet Kuruldu: Microsoft.EntityFrameworkCore 8.0\nNuGet Kuruldu: Swashbuckle.AspNetCore 6.5',
        starter: '<?php\n$paketler = ["EntityFrameworkCore", "AutoMapper", "Serilog"];\n// foreach ile her paketi "Yüklendi: ..." biçiminde yazdır\n?>',
        solution: '<?php\n$paketler = ["EntityFrameworkCore", "AutoMapper", "Serilog"];\nforeach ($paketler as $paket) {\n  echo "Yüklendi: " . $paket;\n}\n?>',
        task: '`foreach` döngüsüyle `$paketler` listesindeki tüm NuGet paketlerini `"Yüklendi: ..."` şeklinde konsola yazdır.',
        hint: '`foreach ($paketler as $paket) { echo "Yüklendi: " . $paket; }` yaz.',
        check: { contains: ['foreach', 'echo'], outContains: ['yüklendi', 'entityframeworkcore', 'serilog'] },
        eval: [
          {
            q: '.NET projelerinde haricî kütüphaneleri kurmak ve sürümlerini yönetmek için kullanılan paket yöneticisi hangisidir?',
            opts: ['NuGet', 'BIOS', 'DHCP', 'Photoshop'],
            ans: 0,
            exp: 'NuGet, .NET ekosisteminin resmî paket yöneticisidir.'
          },
          {
            q: 'Komut satırından (.NET CLI) bir projeye NuGet paketi eklemek için hangi komut kullanılır?',
            opts: ['dotnet add package PaketAdi', 'dotnet delete file PaketAdi', 'html install PaketAdi', 'sql add PaketAdi'],
            ans: 0,
            exp: '`dotnet add package <PaketAdi>` komutu paketi indirir ve `.csproj` dosyasına ekler.'
          }
        ]
      },
      {
        unit: 'ARKA UÇ YAZILIM GELİŞTİRME',
        kazanim: 'Entity Framework Core ile veri tabanı işlemlerini yapar.',
        topics: [
          '6.9. Entity Framework Core ile Veri Tabanı İşlemleri',
          '6.9.1. Entity Framework Core Kurulumu',
          '6.9.2. Entity Framework Core DbContext Sınıfı',
          '6.9.3. Entity Framework Core DbSet Özelliği',
          '6.9.4. Entity Framework Core Migrations',
          '6.9.5. Entity Framework Core Veri Ekleme',
          '6.9.6. Entity Framework Core Veri Alma ve LINQ Sorguları',
          '6.9.7. Entity Framework Core Veri Güncelleme',
          '6.9.8. Entity Framework Core Veri Silme',
          '6.9.9. Entity Framework Core Veri Tabanı İlişkileri'
        ],
        mode: 'sql',
        theory: '**Entity Framework Core (EF Core)**, C# sınıflarını ilişkisel veritabanı tablolarına eşleyen modern bir **ORM (Object-Relational Mapper)** aracıdır. **`DbContext`** sınıfı veritabanı oturumunu yönetir, **`DbSet<T>`** her tabloyu temsil eder, **Migrations** (`Add-Migration`, `Update-Database`) ise model değişikliklerini veritabanı şemasına aktarır. Yazılan **LINQ** sorguları (`.Where()`, `.OrderBy()`) EF Core tarafından arka planda standart **SQL** sorgularına çevrilerek çalıştırılır.',
        points: [
          '**ORM avantajı:** Ham SQL birleştirme hatalarını ve SQL Injection riskini azaltır; parametreli güvenli SQL üretir.',
          '**CRUD & SaveChanges():** `Add()`, `Update()` ve `Remove()` işlemleri `SaveChanges()` çağrıldığında veritabanına işlenir.',
          '**LINQ → SQL çevirisi:** `db.Ogrenciler.Where(o => o.Notu >= 85).OrderByDescending(o => o.Notu)` sorgusu aşağıdaki SQL’e dönüşür.'
        ],
        tip: 'EF Core’un ne kadar verimli çalıştığını anlamak için ürettiği SQL sorgularını okuyabilmek her arka uç geliştiricinin temel becerisidir.',
        example: 'SELECT ad, sinif, notu FROM ogrenciler WHERE notu >= 85 ORDER BY notu DESC;',
        exampleOut: 'ad | sinif | notu\nDeniz | 11-A | 95\nAda | 11-B | 91\nEce | 10-A | 88',
        starter: 'SELECT ad, fiyat FROM urunler WHERE fiyat <= 300 ORDER BY fiyat ASC;',
        solution: 'SELECT ad, kategori, fiyat FROM urunler WHERE fiyat <= 300 ORDER BY fiyat ASC;',
        task: '`urunler` tablosundan fiyatı `300` veya daha düşük ürünlerin `ad`, `kategori` ve `fiyat` sütunlarını fiyata göre artan (`ASC`) sıralayan SQL sorgusunu çalıştır.',
        hint: '`SELECT ad, kategori, fiyat FROM urunler WHERE fiyat <= 300 ORDER BY fiyat ASC;` yaz.',
        check: { contains: ['select', 'kategori', 'from urunler', 'where', 'order by'], outContains: ['dht11', 'servo', 'esp32'] },
        eval: [
          {
            q: 'Entity Framework Core’da C# model sınıflarındaki şema değişikliklerini veritabanına tablo/sütun olarak aktaran mekanizma hangisidir?',
            opts: ['Migrations', 'Razor', 'CSS Grid', 'Middleware'],
            ans: 0,
            exp: 'Migrations (`Add-Migration` ve `Update-Database`) kod üzerindeki model değişikliklerini veritabanı şemasına kontrollü biçimde uygular.'
          },
          {
            q: 'EF Core’da veritabanı bağlantısını yöneten ve `DbSet<T>` tablolarını barındıran temel sınıf hangisidir?',
            opts: ['ControllerBase', 'DbContext', 'TagHelper', 'HtmlString'],
            ans: 1,
            exp: '`DbContext` sınıfı EF Core’da veritabanı oturumu, değişiklik izleme ve sorgulamanın merkezidir.'
          },
          {
            q: 'Entity Framework Core’da `db.Ogrenciler.Add(yeniOgrenci)` çağrısından sonra kaydın veritabanına kalıcı olarak yazılması için hangi metot çağrılmalıdır?',
            opts: ['SaveChanges()', 'ToList()', 'Configure()', 'RenderBody()'],
            ans: 0,
            exp: 'EF Core değişiklikleri bellekteki Change Tracker’da biriktirir; `SaveChanges()` veya `SaveChangesAsync()` çağrıldığında SQL `INSERT/UPDATE/DELETE` komutları veritabanına işlenir.'
          }
        ]
      },
      {
        unit: 'ARKA UÇ YAZILIM GELİŞTİRME',
        kazanim: 'Web servislerini kullanır.',
        topics: [
          '6.10. Yayınlama (Publish) İşlemleri',
          '6.10.1. Çalışma Zamanına Bağlı Yayınlama',
          '6.10.2. Bağımsız Yayınlama',
          '6.10.3. Windows ile IIS Sunucuda Yayınlama',
          '6.10.4. Web Servisler',
          '6.10.5. Web Servis Çeşitleri',
          '6.10.6. Web Servisler Katmanlı Mimari'
        ],
        mode: 'php',
        theory: '**Web Servisleri (Web API)**, farklı platform ve dillerde yazılmış uygulamaların (web, Android, iOS, masaüstü) HTTP üzerinden standart veri biçimleriyle haberleşmesini sağlar. Günümüzde en yaygın mimari, hafif **JSON** verisi ve standart HTTP metotları (`GET`, `POST`, `PUT`, `DELETE`) kullanan **RESTful Web API**’lerdir. Katmanlı mimaride (Veri Erişim → İş Mantığı → API Sunum) servisler güvenli ve ölçeklenebilir biçimde kurgulanır.',
        points: [
          '**REST vs SOAP:** REST hafif JSON ve HTTP durum kodlarını (200, 201, 404, 500) kullanır; SOAP ise XML zarfına dayalı katı bir protokoldür.',
          '**HTTP Metotları:** `GET` veri okur, `POST` yeni kayıt oluşturur, `PUT` günceller, `DELETE` siler.',
          '**Katmanlı Mimari:** Controller yalnızca isteği yönlendirir; iş kuralları Service, veritabanı erişimi Repository katmanında yer alır.'
        ],
        tip: 'Bir REST API’yi Swagger / OpenAPI arayüzüyle belgelemek, mobil ve ön yüz geliştiricilerinin uç noktaları anında test etmesini sağlar.',
        example: '<?php\n// REST Web API JSON yanıt üretici simülasyonu\n$durumKodu = 200;\n$urun = "ESP32";\n$stok = 22;\necho "HTTP " . $durumKodu . " OK";\necho "{\\"urun\\": \\"" . $urun . "\\", \\"stok\\": " . $stok . "}";\n?>',
        exampleOut: 'HTTP 200 OK\n{"urun": "ESP32", "stok": 22}',
        starter: '<?php\n$metot = "GET";\n$durum = 200;\n$ders = "Web API";\n// HTTP durumunu ve JSON benzeri çıktıyı echo ile yazdır\n?>',
        solution: '<?php\n$metot = "GET";\n$durum = 200;\n$ders = "Web API";\nif ($metot == "GET") {\n  echo "HTTP " . $durum . " OK";\n  echo "{\\"ders\\": \\"" . $ders . "\\", \\"format\\": \\"JSON\\"}";\n}\n?>',
        task: '`$metot == "GET"` kontrolü yaparak `"HTTP 200 OK"` satırını ve içinde `"JSON"` geçen bir API yanıt çıktısını `echo` ile yazdır.',
        hint: '`echo "HTTP " . $durum . " OK";` ve ardından JSON metnini yazdır.',
        check: { contains: ['echo', '200'], outContains: ['200', 'json'] },
        eval: [
          {
            q: 'RESTful Web API’lerde sunucuda yeni bir kayıt oluşturmak için kullanılan standart HTTP metodu hangisidir?',
            opts: ['GET', 'POST', 'DELETE', 'TRACE'],
            ans: 1,
            exp: 'REST mimarisinde `GET` okuma, `POST` yeni kaynak oluşturma, `PUT` güncelleme ve `DELETE` silme işlemleri için kullanılır.'
          },
          {
            q: 'Modern REST Web API’lerinde istemci ile sunucu arasında en yaygın kullanılan hafif veri değişim formatı hangisidir?',
            opts: ['BMP', 'JSON', 'WAV', 'DOCX'],
            ans: 1,
            exp: 'JSON (JavaScript Object Notation) okunabilirliği ve düşük veri boyutu nedeniyle REST servislerinde standart hale gelmiştir.'
          },
          {
            q: 'Bir REST API’ye yapılan istekte istenen kaynak sunucuda bulunamadığında döndürülmesi gereken standart HTTP durum kodu hangisidir?',
            opts: ['200 OK', '201 Created', '404 Not Found', '503 Service Unavailable'],
            ans: 2,
            exp: '`200` başarı, `201` yeni kayıt oluştu, `404 Not Found` ise talep edilen kaynağın bulunamadığını ifade eder.'
          }
        ]
      },
      {
        unit: 'ARKA UÇ YAZILIM GELİŞTİRME',
        kazanim: 'Yayınlama (Publish) işlemini yapar.',
        topics: [
          '6.10. Yayınlama (Publish) İşlemleri',
          '6.10.1. Çalışma Zamanına Bağlı Yayınlama',
          '6.10.2. Bağımsız Yayınlama',
          '6.10.3. Windows ile IIS Sunucuda Yayınlama',
          '6.10.4. Web Servisler',
          '6.10.5. Web Servis Çeşitleri',
          '6.10.6. Web Servisler Katmanlı Mimari'
        ],
        mode: 'php',
        theory: 'Geliştirmesi ve testleri tamamlanan bir ASP.NET Core uygulamasının canlı sunucuya aktarılmasına **Yayınlama (Publish)** denir. İki temel dağıtım modu vardır: sunucuda .NET Runtime kuruluysa küçük boyutlu **Çalışma Zamanına Bağlı (Framework-Dependent)** yayınlama, kurulu değilse runtime’ı içine paketleyen **Bağımsız (Self-Contained)** yayınlama. Windows sunucularda **IIS (Internet Information Services)** Hosting Bundle ile canlı yayın yapılır.',
        points: [
          '**Release derlemesi:** Yayın öncesi `dotnet publish -c Release` ile hata ayıklama (Debug) yükleri temizlenir ve performans optimize edilir.',
          '**Framework-Dependent vs Self-Contained:** İlki küçük boyutlu ama sunucuda .NET ister; ikincisi daha büyüktür ama her makinede tek başına çalışır.',
          '**IIS Yayınlama:** Windows Server’da IIS üzerine ASP.NET Core Hosting Bundle kurulur ve yayın klasörü site köküne bağlanır.'
        ],
        tip: 'Canlı ortama çıkarken `appsettings.Production.json` içinde geliştirici hata sayfalarını (`UseDeveloperExceptionPage`) kapatmak güvenlik için şarttır.',
        example: '<?php\n$ortam = "Production";\n$mod = "Release";\n$sunucu = "IIS / Kestrel";\nif ($ortam == "Production" && $mod == "Release") {\n  echo "Publish Hazır -> " . $sunucu . " (" . $mod . ")";\n} else {\n  echo "Uyarı: Debug modunda yayınlama yapma!";\n}\n?>',
        exampleOut: 'Publish Hazır -> IIS / Kestrel (Release)',
        starter: '<?php\n$mod = "Release";\n$hedef = "IIS";\n// $mod == "Release" ise yayın onay mesajını yazdır\n?>',
        solution: '<?php\n$mod = "Release";\n$hedef = "IIS";\nif ($mod == "Release") {\n  echo "Yayınlama Onaylandı -> Hedef: " . $hedef . " (" . $mod . ")";\n} else {\n  echo "Önce Release derlemesi al!";\n}\n?>',
        task: '`$mod == "Release"` kontrolü yaparak hedef sunucuyu (`IIS`) ve derleme modunu içeren yayın onay çıktısını `echo` ile üret.',
        hint: '`if ($mod == "Release") { echo "Yayınlama Onaylandı -> " . $hedef; }` yapısını kullan.',
        check: { contains: ['if', 'release', 'echo'], outContains: ['iis', 'release'] },
        eval: [
          {
            q: 'Hedef sunucuda .NET Runtime kurulu olmasa bile uygulamanın çalışabilmesi için hangi yayınlama (Publish) türü seçilmelidir?',
            opts: ['Çalışma zamanına bağlı (Framework-Dependent)', 'Bağımsız (Self-Contained)', 'Yalnızca kaynak kod kopyalama', 'Debug derlemesi'],
            ans: 1,
            exp: 'Bağımsız (Self-Contained) yayınlama, gerekli .NET çalışma zamanı dosyalarını uygulama paketinin içine dahil eder.'
          },
          {
            q: 'Windows sunucularda ASP.NET Core uygulamalarını barındırmak için kullanılan Microsoft web sunucusu hangisidir?',
            opts: ['IIS (Internet Information Services)', 'WordPad', 'Paint', 'BIOS'],
            ans: 0,
            exp: 'IIS, Windows işletim sistemlerinde ASP.NET Core uygulamalarını ters vekil/barındırma olarak çalıştıran web sunucusudur.'
          },
          {
            q: 'ASP.NET Core uygulamasını canlı sunucuya (Production) aktarmadan önce hata ayıklama (Debug) yüklerini temizleyip optimize etmek için hangi komut kullanılır?',
            opts: ['dotnet publish -c Release', 'dotnet debug --open', 'html publish --all', 'dotnet delete bin'],
            ans: 0,
            exp: '`dotnet publish -c Release` komutu uygulamayı optimize edilmiş canlı yayın (Release) derlemesiyle dağıtım klasörüne paketler.'
          }
        ]
      }
    ]
  },
  {
    id: 'mobil-uygulamalar',
    title: 'Mobil Uygulamalar',
    grade: '11. Sınıf',
    hours: '5 Saat/Hafta',
    icon: '📱',
    color: '#0f766e',
    defaultMode: 'java',
    proUrl: 'mobil-atolyesi.html',
    desc: 'Android Studio ve SDK kurulumu, XML/Layout mobil ekran tasarımı, Java temel ve gelişmiş komutları, yerel/uzak veritabanı, servisler, sensörler ve uygulama yayımlama.',
    items: [
      {
        unit: 'MOBİL UYGULAMALAR',
        kazanim: 'İşletim sistemine uygun uygulama geliştirme ortamını kurar.',
        topics: [
          '1. MOBİL UYGULAMA GELİŞTİRMEYE HAZIRLIK',
          '1.1. TEMEL BİLEŞENLER',
          '1.1.1. Java Software Development Kit (JDK) Kurulumu',
          '1.1.2. Android Studio ve Software Development Kit (SDK) Kurulumu',
          '1.2. EMÜLATÖR KURULUMU',
          '1.3. TASARIM YAPILARI (ACTIVITY TEMPLATES)',
          '1.3.1. Activity'
        ],
        mode: 'java',
        theory: 'Android mobil uygulama geliştirmek için işletim sistemine (Windows, macOS, Linux) uygun **JDK (Java Development Kit)**, Google’ın resmî geliştirme ortamı **Android Studio**, hedef Android API sürümlerine ait kütüphaneleri barındıran **Android SDK** ve uygulamayı bilgisayarda test etmeye yarayan **AVD (Android Virtual Device — Emülatör)** kurulur. Geliştirme ortamında proje derleme ve kütüphane yönetimi Gradle ile yürütülür; kullanıcıyla etkileşime geçen her Android ekranı ise temel olarak bir **Activity** sınıfı ve buna bağlı XML yerleşim dosyasıyla temsil edilir.',
        points: [
          '**JDK & Android SDK:** JDK Java kaynak kodlarını bayt koda derler; Android SDK ise hedef API kütüphanelerini, ADB ve platform araçlarını sağlar.',
          '**AVD (Emülatör):** Fiziksel telefon bağlamadan farklı ekran boyutları, DPI değerleri ve Android sürümlerinde test yapmayı sağlayan sanal cihazdır.',
          '**ADB (Android Debug Bridge):** Bilgisayar ile emülatör veya USB hata ayıklaması açık gerçek telefon arasında kurulum ve günlük iletişimi kurar.',
          '**Activity:** Kullanıcı arayüzünü yöneten ve uygulama içindeki tek bir ekranı temsil eden temel Android bileşenidir.'
        ],
        tip: 'Emülatörün hızlı çalışması için BIOS/UEFI ayarlarında donanım sanallaştırma (Intel VT-x / AMD-V) özelliğinin etkin olması gerekir.',
        example: 'public class MainActivity {\n  public static void main(String[] args) {\n    String ide = "Android Studio";\n    int sdkApi = 34;\n    boolean emulatorHazir = true;\n    System.out.println("Ortam: " + ide);\n    System.out.println("Hedef SDK API: " + sdkApi);\n    System.out.println("AVD Hazır: " + emulatorHazir);\n  }\n}',
        exampleOut: 'Ortam: Android Studio\nHedef SDK API: 34\nAVD Hazır: True',
        starter: 'public class MainActivity {\n  public static void main(String[] args) {\n    String ide = "Android Studio";\n    int minSdk = 24;\n    // ide ve minSdk bilgilerini System.out.println ile yazdır\n  }\n}',
        solution: 'public class MainActivity {\n  public static void main(String[] args) {\n    String ide = "Android Studio";\n    int minSdk = 24;\n    String cihaz = "Pixel_AVD";\n    System.out.println("IDE: " + ide);\n    System.out.println("Min SDK: " + minSdk);\n    System.out.println("Emülatör: " + cihaz);\n  }\n}',
        task: '`ide`, `minSdk` ve bir emülatör adı (`cihaz`) değişkenini `System.out.println(...)` ile konsola yazdır.',
        hint: '`System.out.println("IDE: " + ide);` ve `System.out.println("Min SDK: " + minSdk);` satırlarını ekle.',
        check: { contains: ['system.out.println', 'minsdk'], outContains: ['android studio', '24'] },
        eval: [
          {
            q: 'Android uygulamalarını fiziksel bir telefon bağlamadan bilgisayar üzerinde çalıştırıp test etmeye yarayan sanal cihaza ne ad verilir?',
            opts: ['AVD (Android Emülatör)', 'BIOS', 'CSS Grid', 'DNS Sunucusu'],
            ans: 0,
            exp: 'AVD (Android Virtual Device), Android Studio içinde farklı telefon ve tablet modellerini taklit eden emülatördür.'
          },
          {
            q: 'Android uygulamalarında kullanıcının gördüğü ve etkileşime geçtiği tek bir ekranı temsil eden temel yapı hangisidir?',
            opts: ['Activity', 'Database', 'Compiler', 'Router'],
            ans: 0,
            exp: 'Her Android ekranı bir `Activity` sınıfı ve ona bağlı XML arayüz dosyasıyla yönetilir.'
          }
        ]
      },
      {
        unit: 'MOBİL UYGULAMALAR',
        kazanim: 'Uygulama geliştirirken farklı tasarım yapılarını kullanır.',
        topics: [
          '1.3.2. Activity Çeşitleri',
          '1.3.3. Activity Yaşam Döngüsü',
          '1.3.4. Activity Yaşam Döngüsü Metotları',
          '1.4. PROJE OLUŞTURMA',
          '1.4.1. Projenin Emülatörde Çalıştırılması',
          '1.4.2. Android Studio Tasarım Ekranı',
          '1.4.3. Ön İzleme Görünümünü Değiştirmek',
          '1.5. DOSYA VE DİZİN YAPILARI'
        ],
        mode: 'java',
        theory: 'Android Studio proje başlangıcında `Empty Views Activity`, `Bottom Navigation Activity` ve `Navigation Drawer Activity` gibi hazır **Activity şablonları** sunar. Her Activity ekranı açılışından kapanışına kadar **Activity Yaşam Döngüsü (Lifecycle)** metotlarından geçer: **`onCreate()` → `onStart()` → `onResume()`** (kullanıcıyla etkileşim), arka plana alınırken **`onPause()` → `onStop()`**, kapatılırken **`onDestroy()`** çağrılır. Ekran yatay/dikey döndürüldüğünde (configuration change) Activity yeniden oluşturulduğundan geçici verilerin kaybolmaması için **`onSaveInstanceState(Bundle)`** veya modern Android Jetpack **`ViewModel`** mimarisi kullanılır.',
        points: [
          '**`onCreate()`:** Activity ilk kez oluşturulduğunda çalışır; `setContentView(...)` veya View Binding ile XML arayüzü burada bağlanır.',
          '**`onResume()` ve `onPause()`:** Ekran kullanıcı odağını aldığında `onResume()`, arama/diyalog gibi kesintilerde `onPause()` tetiklenir.',
          '**Durum Koruma (`onSaveInstanceState` & `ViewModel`):** Ekran döndürmede (rotation) Activity yok edilip yeniden kurulur; küçük UI verileri `onSaveInstanceState(Bundle)` ile, kapsamlı ekran verileri ise yaşam döngüsüne duyarlı Jetpack **`ViewModel`** ile korunur.',
          '**Dizin yapısı:** Kaynak kodlar `app/java`, arayüz/görsel kaynakları `app/res`, uygulama bileşen ve izin bildirimleri `AndroidManifest.xml` içinde yer alır.'
        ],
        tip: 'Yaşam döngüsü sırasını ezberle: `onCreate` → `onStart` → `onResume` → (Çalışıyor) → `onPause` → `onStop` → `onDestroy`.',
        example: 'public class MainActivity {\n  public static void main(String[] args) {\n    var adimlar = ["onCreate", "onStart", "onResume", "onPause", "onStop", "onDestroy"];\n    for (int i = 0; i < 6; i++) {\n      System.out.println((i + 1) + ". " + adimlar[i] + "()");\n    }\n  }\n}',
        exampleOut: '1. onCreate()\n2. onStart()\n3. onResume()\n4. onPause()\n5. onStop()\n6. onDestroy()',
        starter: 'public class MainActivity {\n  public static void main(String[] args) {\n    var yasam = ["onCreate", "onStart", "onResume"];\n    // for döngüsüyle yaşam döngüsü adımlarını yazdır\n  }\n}',
        solution: 'public class MainActivity {\n  public static void main(String[] args) {\n    var yasam = ["onCreate", "onStart", "onResume", "onPause"];\n    for (int i = 0; i < 4; i++) {\n      System.out.println("Durum: " + yasam[i]);\n    }\n  }\n}',
        task: '`yasam` dizisine `"onPause"` ekle ve `for` döngüsüyle tüm Activity yaşam döngüsü metotlarını `System.out.println` ile yazdır.',
        hint: '`for (int i = 0; i < 4; i++) { System.out.println("Durum: " + yasam[i]); }` yaz.',
        check: { contains: ['for', 'oncreate', 'onpause', 'system.out.println'], outContains: ['oncreate', 'onresume', 'onpause'] },
        eval: [
          {
            q: 'Bir Activity ilk kez başlatıldığında XML arayüzünün bağlandığı (`setContentView`) ilk yaşam döngüsü metodu hangisidir?',
            opts: ['onDestroy()', 'onPause()', 'onCreate()', 'onStop()'],
            ans: 2,
            exp: '`onCreate()`, Activity bellekte oluşturulduğunda ilk çalışan metottur ve arayüz bağlama işlemleri burada yapılır.'
          },
          {
            q: 'Kullanıcı uygulamayı açıkken gelen bir aramayı yanıtladığında veya başka bir pencere ekranı kısmen örttüğünde ilk çağrılan metot hangisidir?',
            opts: ['onPause()', 'onCreate()', 'onRestart()', 'onInstall()'],
            ans: 0,
            exp: 'Activity kullanıcı odağını kaybettiği anda önce `onPause()` metodu tetiklenir.'
          },
          {
            q: 'Kullanıcı telefonu dikeyden yataya döndürdüğünde Activity yeniden oluşturulurken ekrandaki sayaç veya liste verisinin sıfırlanmaması için hangi yapılar kullanılır?',
            opts: ['onSaveInstanceState(Bundle) veya Jetpack ViewModel', 'onDestroy() içinde tüm değişkenleri silmek', 'AndroidManifest.xml dosyasını kaldırmak', 'Sadece Toast mesajı göstermek'],
            ans: 0,
            exp: 'Yapılandırma değişikliklerinde (ekran döndürme) küçük arayüz durumları `onSaveInstanceState(Bundle)` ile, kapsamlı veriler ise Jetpack `ViewModel` ile yaşam döngüsünden bağımsız korunur.'
          }
        ]
      },
      {
        unit: 'MOBİL UYGULAMALAR',
        kazanim: 'Uygulama geliştirme ortamını kullanarak proje oluşturur.',
        topics: [
          '1.3.2. Activity Çeşitleri',
          '1.3.3. Activity Yaşam Döngüsü',
          '1.3.4. Activity Yaşam Döngüsü Metotları',
          '1.4. PROJE OLUŞTURMA',
          '1.4.1. Projenin Emülatörde Çalıştırılması',
          '1.4.2. Android Studio Tasarım Ekranı',
          '1.4.3. Ön İzleme Görünümünü Değiştirmek',
          '1.5. DOSYA VE DİZİN YAPILARI'
        ],
        mode: 'java',
        theory: 'Android Studio’da **New Project** sihirbazı ile proje başlatılırken **Application Name** (uygulama adı), **Package Name** (ters alan adı standardı: `com.okul.dersprogrami`), **Save Location**, **Language** (`Java` / `Kotlin`) ve **Minimum SDK** seçilir. Oluşturulan proje **Gradle** derleme otomasyonu (`build.gradle`) üzerinden kütüphane bağımlılıklarını indirip paketler; ardından `Run (Shift+F10)` komutuyla seçili AVD emülatöründe veya USB hata ayıklaması açık fiziksel Android cihazda canlı çalıştırılır.',
        points: [
          '**Paket Adı (Package Name):** Uygulamanın Google Play’deki benzersiz ve kalıcı kimliğidir (`com.kurum.uygulama`, küçük harf ve boşluksuz).',
          '**Minimum SDK vs Target SDK:** `minSdk` desteklenen en düşük Android sürümünü, `targetSdk` ise uygulamanın optimize edildiği güncel API düzeyini belirler.',
          '**Tasarım Görünümleri:** Android Studio’da `Code`, `Split` ve `Design` (Design + Blueprint) modlarıyla XML arayüzü anlık önizlenir.',
          '**Gradle Sync:** `build.gradle` dosyasında bağımlılık veya SDK sürümü değiştirildiğinde senkronizasyon yapılarak yeni kütüphaneler projeye dahil edilir.'
        ],
        tip: 'Paket adını yayımladıktan sonra Google Play’de değiştiremezsin; proje oluştururken anlamlı ve kurumsal bir paket adı seç.',
        example: 'public class MainActivity {\n  public static void main(String[] args) {\n    String projeAdi = "OkulAsistani";\n    String paketAdi = "com.bilisim.okulasistani";\n    int minSdk = 24;\n    System.out.println("Proje: " + projeAdi);\n    System.out.println("Paket: " + paketAdi);\n    System.out.println("Gradle Derleme Başarılı (API " + minSdk + "+)");\n  }\n}',
        exampleOut: 'Proje: OkulAsistani\nPaket: com.bilisim.okulasistani\nGradle Derleme Başarılı (API 24+)',
        starter: 'public class MainActivity {\n  public static void main(String[] args) {\n    String projeAdi = "NotTakip";\n    String paketAdi = "com.okul.nottakip";\n    // Proje ve paket adını yazdır\n  }\n}',
        solution: 'public class MainActivity {\n  public static void main(String[] args) {\n    String projeAdi = "NotTakip";\n    String paketAdi = "com.okul.nottakip";\n    int minSdk = 26;\n    System.out.println("Proje Oluşturuldu: " + projeAdi);\n    System.out.println("Paket Kimliği: " + paketAdi);\n    System.out.println("Min SDK: " + minSdk);\n  }\n}',
        task: '`projeAdi`, `paketAdi` ve `minSdk` (26) değişkenlerini tanımlayıp `System.out.println` ile proje özetini ekrana yazdır.',
        hint: '`int minSdk = 26;` tanımlayıp üç değişkeni de `System.out.println(...)` ile yazdır.',
        check: { contains: ['paketadi', 'minsdk', 'system.out.println'], outContains: ['nottakip', 'com.okul.nottakip', '26'] },
        eval: [
          {
            q: 'Android projelerinde uygulamanın mağazadaki benzersiz kimliğini tanımlayan paket adı formatına en uygun örnek hangisidir?',
            opts: ['Benim Uygulamam!', 'com.bilisim.nottakip', '123_uygulama', 'NOT TAKİP.EXE'],
            ans: 1,
            exp: 'Paket adları ters alan adı standardına uygun, küçük harfli ve boşluksuz (`com.kurum.uygulama`) yazılır.'
          },
          {
            q: 'Android Studio’da proje bağımlılıklarını yöneten ve uygulamayı APK/AAB olarak derleyen yapı aracı hangisidir?',
            opts: ['Gradle', 'Paint', 'Notepad', 'Excel'],
            ans: 0,
            exp: 'Gradle, Android projelerinin derleme, kütüphane yönetimi ve paketleme otomasyonunu yürütür.'
          }
        ]
      },
      {
        unit: 'MOBİL UYGULAMALAR',
        kazanim: 'Yapılandırma bilgilerinin doğruluğuna dikkat ederek proje oluşturur.',
        topics: [
          '2. EKRAN TASARIMI',
          '2.1. MOBİL UYGULAMA EKRAN TASARIMINA GİRİŞ',
          '2.2. MOBİL UYGULAMA EKRAN YAPISI'
        ],
        mode: 'html',
        theory: 'Mobil uygulama ekran yapısı masaüstü yazılımlardan farklı ergonomik kurallara dayanır: dar dikey ekran oranı, parmakla rahat dokunulabilen en az **`48dp × 48dp`** etkileşim hedefleri, üst durum çubuğu (**Status Bar**), üst uygulama çubuğu (**Top AppBar / Toolbar**), kaydırılabilir ana içerik alanı ve tek elle kolay erişilen alt gezinme çubuğu (**Bottom Navigation**) standart anatomiyi oluşturur. Doğru proje yapılandırması ve yoğunluk bağımsız ölçü birimleri (`dp` ve `sp`), uygulamanın farklı ekran boyutlarında ve DPI değerlerinde bozulmadan görüntülenmesini sağlar.',
        points: [
          '**`dp` (density-independent pixel):** Farklı piksel yoğunluklarında (MDPI, HDPI, XHDPI, XXHDPI) kutu ve boşlukların aynı fiziksel boyutta kalmasını sağlar.',
          '**`sp` (scale-independent pixel):** Yalnızca metin boyutlarında (`textSize`) kullanılır ve kullanıcının sistem yazı büyütme erişilebilirlik ayarına uyum sağlar.',
          '**Dokunmatik hedef boyutu:** Material Design standartlarına göre buton ve simgelerin tıklanabilir alanı en az `48dp × 48dp` olmalıdır.',
          '**Ekran anatomisi:** Durum Çubuğu → Üst Uygulama Çubuğu (AppBar) → İçerik Alanı → Alt Gezinme Çubuğu / FAB.'
        ],
        tip: 'Android XML tasarımında kutu genişlik/boşlukları için `dp`, metin boyutları (`textSize`) için her zaman `sp` birimi kullanılır.',
        example: '<div style="max-width:280px;margin:0 auto;border:3px solid #0f172a;border-radius:20px;overflow:hidden;background:#f8fafc">\n  <div style="background:#0f766e;color:#fff;padding:10px 14px;font-weight:700">📱 Okul Asistanı</div>\n  <div style="padding:14px">\n    <div style="background:#fff;padding:10px;border-radius:10px;border:1px solid #cbd5e1"><strong>Günlük Özet</strong><p style="margin:6px 0 0;font-size:13px">Bugün 3 dersiniz var.</p></div>\n  </div>\n  <div style="display:flex;justify-content:space-around;background:#e2e8f0;padding:8px;font-size:12px"><span>🏠 Ana</span><span>📅 Plan</span><span>⚙️ Ayar</span></div>\n</div>',
        exampleOut: 'AppBar, içerik kartı ve alt gezinme çubuğundan oluşan mobil ekran iskeleti.',
        starter: '<div style="max-width:280px;margin:0 auto;border:3px solid #0f172a;border-radius:18px;overflow:hidden">\n  <div style="background:#0f766e;color:#fff;padding:10px">Uygulama Başlığı</div>\n  <div style="padding:12px">İçerik Kartı</div>\n  <!-- Alt gezinme çubuğu ekle -->\n</div>',
        solution: '<div style="max-width:280px;margin:0 auto;border:3px solid #0f172a;border-radius:20px;overflow:hidden;background:#fff">\n  <header style="background:#0f766e;color:#fff;padding:10px 14px;font-weight:700">Mobil Ders Takip</header>\n  <main style="padding:14px"><div class="kart"><strong>11. Sınıf Mobil</strong><p>Ekran anatomisi hazır.</p></div></main>\n  <nav style="display:flex;justify-content:space-around;background:#f1f5f9;padding:8px;font-size:12px"><span>Ana Sayfa</span><span>Dersler</span><span>Profil</span></nav>\n</div>',
        task: 'Mobil ekran çerçevesi içinde üst çubuk (`<header>`), ana içerik (`<main>`) ve en az 3 sekmeli alt gezinme çubuğu (`<nav>`) tasarla.',
        hint: 'Çerçevenin içine `<header>`, `<main>` ve `display:flex` ile düzenlenmiş bir `<nav>` ekle.',
        check: { contains: ['<header', '<main', '<nav', 'flex'] },
        eval: [
          {
            q: 'Android ekran tasarımında farklı ekran yoğunluklarında kutu boyutlarının tutarlı kalması için kullanılan ölçü birimi hangisidir?',
            opts: ['cm', 'dp (dip)', 'pt', 'km'],
            ans: 1,
            exp: '`dp` (density-independent pixel) düşük ve yüksek yoğunluklu ekranlarda tutarlı fiziksel boyut sağlar.'
          },
          {
            q: 'Android’de kullanıcının sistem yazı tipi boyutu tercihine uyum sağlaması için metinlerde (`textSize`) hangi birim kullanılmalıdır?',
            opts: ['px', 'sp', 'mm', 'in'],
            ans: 1,
            exp: '`sp` (scale-independent pixel) ekran yoğunluğunun yanında kullanıcının erişilebilirlik yazı ölçeğini de dikkate alır.'
          },
          {
            q: 'Material Design mobil kullanılabilirlik standartlarına göre bir düğmenin parmakla hatasız dokunulabilmesi için önerilen en küçük dokunmatik hedef boyutu nedir?',
            opts: ['12dp × 12dp', '24dp × 24dp', '48dp × 48dp', '180dp × 180dp'],
            ans: 2,
            exp: 'En az `48dp × 48dp` dokunmatik alan, farklı el boyutlarındaki kullanıcıların yanlış tıklama yapmadan etkileşime geçmesini sağlar.'
          }
        ]
      },
      {
        unit: 'MOBİL UYGULAMALAR',
        kazanim: 'Mobil uygulama ekran tasarımı yapar.',
        topics: [
          '2.3. VIEW',
          '2.4. GÖRÜNÜM YERLEŞTİRME YÖNTEMLERİ',
          '2.4.1. Görünüm Yerleştirmek İçin XML Kullanımı',
          '2.4.2. Görünüm Yerleştirmek İçin Palette Kullanımı',
          '2.4.3. Görünüm Yerleştirmek İçin Java Kullanımı'
        ],
        mode: 'html',
        theory: 'Android kullanıcı arayüzünde ekranda çizilen her görsel bileşen **`View`** sınıfından, bu bileşenleri hizalayan ve yerleşim kurallarını yöneten kapsayıcılar ise **`ViewGroup`** sınıfından türetilir. Görünümler üç farklı yöntemle ekrana yerleştirilebilir: kurumsal standart olan bildirimsel **XML kodlama** (`res/layout/activity_main.xml`), Android Studio **Palette** sürükle-bırak tasarım editörü ve veri sayısının çalışma anında belirlendiği senaryolarda **Java kodu** ile dinamik görünüm üretme. Ayrıca modern Jetpack ekosisteminde deklaratif arayüzler için **Jetpack Compose** yaklaşımı da yaygınlaşmaktadır.',
        points: [
          '**`View` ve `ViewGroup`:** `TextView`, `Button`, `EditText` birer `View`; `LinearLayout` ve `ConstraintLayout` ise onları düzenleyen `ViewGroup` kapsayıcısıdır.',
          '**Boyutlandırma değerleri:** `match_parent` üst kapsayıcıyı doldurur, `wrap_content` yalnızca kendi içeriği kadar yer kaplar, `0dp` (match_constraint) `ConstraintLayout` içinde esnek yayılır.',
          '**XML + Java ayrımı:** Tasarımı XML dosyalarında, olay ve iş mantığını Java sınıflarında tutmak ekip çalışmasını ve bakımı kolaylaştırır.',
          '**Kimlik atama:** Java kodundan erişilecek bileşenlere XML’de `android:id="@+id/btnGiris"` biçiminde benzersiz ID verilir.'
        ],
        tip: 'XML’de bir bileşene Java tarafından erişmek istiyorsan ona `android:id="@+id/btnKaydet"` biçiminde benzersiz bir kimlik vermelisin.',
        example: '<div style="max-width:290px;margin:0 auto;border:2px solid #0f766e;border-radius:16px;padding:14px;background:#f0fdfa">\n  <h3 style="margin-top:0;color:#0f766e">Giriş Ekranı (LinearLayout)</h3>\n  <div style="display:flex;flex-direction:column;gap:8px">\n    <input type="text" placeholder="Kullanıcı Adı" style="padding:8px;border:1px solid #94a3b8;border-radius:8px">\n    <input type="password" placeholder="Şifre" style="padding:8px;border:1px solid #94a3b8;border-radius:8px">\n    <button style="padding:10px;background:#0f766e;color:#fff;border:0;border-radius:8px;font-weight:700">Giriş Yap</button>\n  </div>\n</div>',
        exampleOut: 'Dikey LinearLayout mantığıyla hizalanmış mobil giriş ekranı önizlemesi.',
        starter: '<div style="max-width:290px;margin:0 auto;border:2px solid #0f766e;border-radius:14px;padding:14px">\n  <h3>Mobil Kayıt Ekranı</h3>\n  <div style="display:flex;flex-direction:column;gap:8px">\n    <input type="text" placeholder="Ad Soyad">\n    <!-- E-posta alanı ve Kayıt Ol düğmesi ekle -->\n  </div>\n</div>',
        solution: '<div style="max-width:290px;margin:0 auto;border:2px solid #0f766e;border-radius:14px;padding:14px;background:#f8fafc">\n  <h3 style="margin-top:0;color:#0f766e">Mobil Kayıt Ekranı</h3>\n  <div style="display:flex;flex-direction:column;gap:8px">\n    <input type="text" placeholder="Ad Soyad" style="padding:8px;border-radius:6px;border:1px solid #cbd5e1">\n    <input type="email" placeholder="E-posta" style="padding:8px;border-radius:6px;border:1px solid #cbd5e1">\n    <button type="button" style="padding:10px;background:#0f766e;color:#fff;border:0;border-radius:8px">Kayıt Ol</button>\n  </div>\n</div>',
        task: 'Dikey hizalanmış (`flex-direction:column`) mobil kayıt ekranına bir `type="email"` kutusu ve `"Kayıt Ol"` `<button>` bileşeni ekle.',
        hint: '`flex-direction:column` kapsayıcısı içine `<input type="email">` ve `<button>` ekle.',
        check: { contains: ['flex-direction:column', 'type="email"', '<button'] },
        eval: [
          {
            q: 'Android XML tasarımında bir bileşenin yalnızca kendi metin/içeriği kadar genişlik kaplamasını sağlayan değer hangisidir?',
            opts: ['match_parent', 'wrap_content', 'fill_screen', 'auto_max'],
            ans: 1,
            exp: '`wrap_content` bileşeni içeriği kadar boyutlandırır; `match_parent` ise üst kapsayıcının tüm alanını kaplar.'
          },
          {
            q: 'Android’de birden fazla `View` bileşenini içinde barındırıp konumlandıran üst sınıf hangisidir?',
            opts: ['ViewGroup', 'TextView', 'Intent', 'Toast'],
            ans: 0,
            exp: '`LinearLayout`, `ConstraintLayout`, `RelativeLayout` ve `FrameLayout` birer `ViewGroup` alt sınıfıdır.'
          }
        ]
      },
      {
        unit: 'MOBİL UYGULAMALAR',
        kazanim: 'Görsel elemanları kullanarak arayüz tasarlar.',
        topics: [
          '2.5. TEMEL GÖRÜNÜM SINIFLARI',
          '2.5.1. TextView',
          '2.5.2. EditText',
          '2.5.3. Button',
          '2.5.4. ImageView',
          '2.5.5. CheckBox',
          '2.5.6. ProgressBar',
          '2.6. LAYOUT ÇEŞİTLERİ',
          '2.6.1. ConstraintLayout',
          '2.6.2. LinearLayout',
          '2.6.3. RelativeLayout',
          '2.6.4. FrameLayout'
        ],
        mode: 'html',
        theory: 'Android arayüzlerinin yapı taşları temel görünüm sınıflarıdır: metin gösterimi için **`TextView`**, kullanıcıdan veri girişi için **`EditText`**, tıklama eylemi için **`Button`**, görsel/ikon için **`ImageView`**, çoklu onay için **`CheckBox`** ve işlem ilerlemesi için **`ProgressBar`**. Bu bileşenler **`ConstraintLayout`** (kısıtlamalarla düz hiyerarşili esnek yerleşim), **`LinearLayout`** (dikey/yatay sıralama), **`RelativeLayout`** ve bileşenleri üst üste bindiren **`FrameLayout`** yerleşim yöneticileri içinde konumlandırılır.',
        points: [
          '**`ConstraintLayout`:** Karmaşık ekranları iç içe yerleşimler kurmadan tek düzey düz hiyerarşide ve yüksek çizim performansıyla tasarlar.',
          '**`LinearLayout`:** `orientation="vertical"` veya `"horizontal"` ve `layout_weight` ile bileşenleri orantılı olarak tek eksende sıralar.',
          '**`FrameLayout` ve `RelativeLayout`:** `FrameLayout` Fragment barındırma veya üst üste katmanlama için, `RelativeLayout` komşu bileşene göre hizalama için kullanılır.',
          '**Etkileşim bileşenleri:** `EditText` üzerinde `inputType="textEmailAddress"` veya `"number"` seçmek mobil klavyeyi otomatik optimize eder.'
        ],
        tip: 'İç içe çok fazla `LinearLayout` kullanmak ekran çizimini yavaşlatır; modern Android tasarımlarında `ConstraintLayout` önerilir.',
        example: '<div style="max-width:300px;margin:0 auto;border:2px solid #0f766e;border-radius:16px;padding:14px;background:#fff">\n  <h4 style="margin:0 0 8px">Profil Tamamlama (TextView)</h4>\n  <input type="text" value="Ada Demir" style="width:100%;box-sizing:border-box;padding:7px;margin-bottom:8px">\n  <label style="display:block;font-size:13px;margin-bottom:8px"><input type="checkbox" checked> Bildirimlere izin ver (CheckBox)</label>\n  <progress value="75" max="100" style="width:100%"></progress>\n  <button style="margin-top:10px;width:100%;padding:8px;background:#0f766e;color:#fff;border:0;border-radius:8px">Kaydet (Button)</button>\n</div>',
        exampleOut: 'TextView, EditText, CheckBox, ProgressBar ve Button içeren mobil arayüz kartı.',
        starter: '<div style="max-width:300px;margin:0 auto;border:2px solid #0f766e;border-radius:14px;padding:14px">\n  <h4>Anket Kartı</h4>\n  <input type="text" placeholder="Görüşünüz...">\n  <!-- checkbox, progress ve button ekle -->\n</div>',
        solution: '<div style="max-width:300px;margin:0 auto;border:2px solid #0f766e;border-radius:14px;padding:14px;background:#f8fafc">\n  <h4 style="margin:0 0 8px;color:#0f766e">Anket Kartı</h4>\n  <input type="text" placeholder="Görüşünüz..." style="width:100%;box-sizing:border-box;padding:7px;margin-bottom:8px">\n  <label style="display:block;margin-bottom:8px"><input type="checkbox" checked> Koşulları onaylıyorum</label>\n  <progress value="80" max="100" style="width:100%"></progress>\n  <button type="button" style="margin-top:8px;width:100%;padding:8px;background:#0f766e;color:#fff;border:0;border-radius:8px">Gönder</button>\n</div>',
        task: 'Mobil kart içine metin girişi (`<input type="text">`), onay kutusu (`<input type="checkbox">`), ilerleme çubuğu (`<progress>`) ve düğme (`<button>`) ekle.',
        hint: '`<input type="checkbox">`, `<progress value="80" max="100"></progress>` ve `<button>` elemanlarını kartın içine yerleştir.',
        check: { contains: ['type="checkbox"', '<progress', '<button'] },
        eval: [
          {
            q: 'Kullanıcıdan klavye aracılığıyla metin veya sayı girişi almak için kullanılan Android görünüm bileşeni hangisidir?',
            opts: ['TextView', 'EditText', 'ImageView', 'ProgressBar'],
            ans: 1,
            exp: '`TextView` yalnızca okunur metin gösterir; kullanıcıdan veri girişi almak için `EditText` kullanılır.'
          },
          {
            q: 'Bileşenleri birbirine ve ekran kenarlarına kısıtlamalarla (constraints) bağlayarak düz ve hızlı bir hiyerarşi sunan yerleşim türü hangisidir?',
            opts: ['ConstraintLayout', 'CheckBox', 'ProgressBar', 'ImageView'],
            ans: 0,
            exp: '`ConstraintLayout` iç içe layout ihtiyacını azaltarak duyarlı ve yüksek performanslı mobil ekranlar oluşturur.'
          },
          {
            q: '`LinearLayout` içinde iki düğmenin yatay ekran genişliğini tam yarı yarıya (%50 – %50) paylaşması için hangi özellik kullanılır?',
            opts: ['android:layout_weight="1"', 'android:inputType="number"', 'android:maxLines="2"', 'android:alpha="0.5"'],
            ans: 0,
            exp: 'Yatay `LinearLayout` içinde genişliği `0dp` ve `layout_weight="1"` verilen iki bileşen kalan alanı eşit oranda paylaşır.'
          }
        ]
      },
      {
        unit: 'TEMEL KOMUTLAR',
        kazanim: 'Veri tipi isimlendirme kurallarına ve ihtiyaca uygun veri tipleri ve sabitleri kullanır.',
        topics: [
          '3. TEMEL KOMUTLAR',
          '3.1. VERİ',
          '3.2. DEĞİŞKENLER',
          '3.2.1. Değişken Yapısı',
          '3.2.2. Değişken Tanımlama ve Atama',
          '3.3. VERİ TİPLERİ',
          '3.3.1. İlkel (Temel) Veri Tipleri',
          '3.3.2. Referans Veri Tipleri',
          '3.4. SABİTLER'
        ],
        mode: 'java',
        theory: 'Java güçlü ve statik tipli (strongly/statically-typed) bir programlama dilidir; her değişkenin bellekte ne kadar yer kaplayacağını ve hangi türde veri saklayacağını **veri tipi** belirler. **İlkel (Primitive)** veri tipleri (`byte`, `short`, `int`, `long`, `float`, `double`, `char`, `boolean`) değeri doğrudan yığın (stack) bellekte tutarken, **Referans** veri tipleri (`String`, diziler, sınıflar) nesnenin öbek (heap) bellek adresini işaret eder. Program boyunca değişmemesi gereken sabitler `final` anahtar kelimesiyle tanımlanır.',
        points: [
          '**İsimlendirme (camelCase):** Değişken adları harf/`_`/`$` ile başlamalı, boşluk ve anahtar kelime içermemelidir (`ogrenciYasi`); sabitler büyük harfle yazılır (`MAX_DENEME`).',
          '**Temel tipler:** Tam sayı için `int` (32-bit) / `long` (64-bit), ondalıklı sayı için `double`, mantıksal durum için `boolean`, tek karakter için `char` kullanılır.',
          '**Referans tipleri:** `String` metinleri, diziler ve sınıf nesneleri referans tiptir; atanmadıklarında `null` değerini taşıyabilirler.',
          '**Sabitler (`final`):** `final double KDV_ORANI = 0.20;` ifadesiyle korunan değerin kazara değiştirilmesi derleyici tarafından engellenir.'
        ],
        tip: 'Para, ağırlık veya ortalama gibi ondalıklı verilerde `int` yerine `double` kullan; aksi halde virgülden sonraki kısım kaybolur.',
        example: 'public class MainActivity {\n  public static void main(String[] args) {\n    String uygulamaAdi = "AdımSayar";\n    int adimSayisi = 6500;\n    double mesafeKm = 4.8;\n    boolean hedefTamam = true;\n    System.out.println("Uygulama: " + uygulamaAdi);\n    System.out.println("Adım: " + adimSayisi + " (" + mesafeKm + " km)");\n    System.out.println("Hedef: " + hedefTamam);\n  }\n}',
        exampleOut: 'Uygulama: AdımSayar\nAdım: 6500 (4.8 km)\nHedef: True',
        starter: 'public class MainActivity {\n  public static void main(String[] args) {\n    String ogrenciAd = "Mert";\n    int sinif = 11;\n    // double ortalama ve boolean aktif değişkenlerini tanımlayıp yazdır\n  }\n}',
        solution: 'public class MainActivity {\n  public static void main(String[] args) {\n    String ogrenciAd = "Mert";\n    int sinif = 11;\n    double ortalama = 88.5;\n    boolean aktif = true;\n    System.out.println(ogrenciAd + " - " + sinif + ". Sınıf");\n    System.out.println("Ortalama: " + ortalama + " Aktif: " + aktif);\n  }\n}',
        task: '`double ortalama` (`88.5`) ve `boolean aktif` (`true`) değişkenlerini camelCase kurallarına uygun tanımlayıp tüm bilgileri `System.out.println` ile yazdır.',
        hint: '`double ortalama = 88.5;` ve `boolean aktif = true;` satırlarını ekleyip yazdır.',
        check: { contains: ['double', 'boolean', 'system.out.println'], outContains: ['mert', '88.5', 'true'] },
        eval: [
          {
            q: 'Java’da program boyunca değeri değiştirilemeyen bir sabit tanımlamak için hangi anahtar kelime kullanılır?',
            opts: ['var', 'final', 'void', 'break'],
            ans: 1,
            exp: '`final` anahtar kelimesi değişkene yalnızca bir kez değer atanmasına izin verir.'
          },
          {
            q: 'Aşağıdakilerden hangisi Java’da geçerli ve isimlendirme kurallarına uygun bir değişken adıdır?',
            opts: ['1sinavNotu', 'sinav notu', 'sinavNotu', 'class'],
            ans: 2,
            exp: 'Java değişken adları rakamla başlayamaz, boşluk içeremez ve ayrılmış anahtar kelime (`class`) olamaz; `sinavNotu` camelCase standardına uygundur.'
          },
          {
            q: 'Aşağıdaki Java veri tiplerinden hangisi ilkel (primitive) değil, bir **referans** veri tipidir?',
            opts: ['int', 'double', 'boolean', 'String'],
            ans: 3,
            exp: '`int`, `double` ve `boolean` ilkel veri tipleridir; `String` ise bir sınıftan türetilen referans veri tipidir.'
          }
        ]
      },
      {
        unit: 'TEMEL KOMUTLAR',
        kazanim: 'İşlem önceliğini dikkate alarak operatörleri kullanır.',
        topics: [
          '3.5. İSİMLENDİRME KURALLARI',
          '3.6. OPERATÖRLER',
          '3.6.1. Aritmetik Operatörler',
          '3.6.2. Atama Operatörleri',
          '3.6.3. Karşılaştırma Operatörleri',
          '3.6.4. Mantıksal Operatörler'
        ],
        mode: 'java',
        theory: 'Java’da sayısal hesaplama, veri güncelleme ve mantıksal karar kurmak için **aritmetik (`+`, `-`, `*`, `/`, `%`)**, **atama (`=`, `+=`, `-=`, `++`)**, **karşılaştırma (`==`, `!=`, `>`, `<`, `>=`, `<=`)** ve **mantıksal (`&&` VE, `||` VEYA, `!` DEĞİL)** operatörler kullanılır. **İşlem önceliği** sırasına göre önce parantez `()`, ardından tekli operatörler (`++`, `!`), sonra çarpma/bölme/mod (`*`, `/`, `%`), toplama/çıkarma (`+`, `-`), karşılaştırma ve en son mantıksal ve atama operatörleri işlenir.',
        points: [
          '**Parantez önceliği:** `(vize + finalNot) / 2` ile `vize + finalNot / 2` farklı sonuç verir; karmaşık formüllerde okunabilirlik için parantez kullan.',
          '**Tam sayı bölmesi tuzağı:** Java’da `5 / 2` sonucu `2` (tam sayı) çıkar; ondalık `2.5` için en az bir taraf `double` (`5.0 / 2`) olmalıdır.',
          '**Mod (`%`) operatörü:** Bölümünden kalanı verir (`17 % 5 == 2`); tek/çift sayı kontrolü ve periyodik işlemlerde sık kullanılır.',
          '**Kısa devre mantığı:** `&&` sol taraf yanlışsa, `||` sol taraf doğruysa sağ ifadeyi değerlendirmeden sonucu döndürür.'
        ],
        tip: 'Eşitlik kontrolü `==`, atama ise tek `=` işaretidir; `if` içinde tek `=` yazmak en yaygın başlangıç hatalarındandır.',
        example: 'public class MainActivity {\n  public static void main(String[] args) {\n    int sinav1 = 70;\n    int sinav2 = 90;\n    double ort = (sinav1 + sinav2) / 2;\n    int kalan = 17 % 5;\n    boolean gecti = ort >= 50 && sinav2 >= 50;\n    System.out.println("Ortalama: " + ort);\n    System.out.println("17 % 5 = " + kalan);\n    System.out.println("Geçti mi: " + gecti);\n  }\n}',
        exampleOut: 'Ortalama: 80.0\n17 % 5 = 2\nGeçti mi: True',
        starter: 'public class MainActivity {\n  public static void main(String[] args) {\n    int fiyat = 200;\n    int kdv = 40;\n    int adet = 3;\n    // Parantez kullanarak (fiyat + kdv) * adet toplamını hesapla ve yazdır\n  }\n}',
        solution: 'public class MainActivity {\n  public static void main(String[] args) {\n    int fiyat = 200;\n    int kdv = 40;\n    int adet = 3;\n    int toplam = (fiyat + kdv) * adet;\n    boolean indirim = toplam >= 500 && adet >= 2;\n    System.out.println("Toplam: " + toplam);\n    System.out.println("İndirim Hakkı: " + indirim);\n  }\n}',
        task: 'İşlem önceliğine dikkat ederek `(fiyat + kdv) * adet` toplamını (`720`) ve `toplam >= 500 && adet >= 2` mantıksal sonucunu yazdır.',
        hint: '`int toplam = (fiyat + kdv) * adet;` ve `boolean indirim = toplam >= 500 && adet >= 2;` yaz.',
        check: { contains: ['(', ')', '&&', 'system.out.println'], outContains: ['720', 'true'] },
        eval: [
          {
            q: 'Java’da `10 + 4 * 5` ifadesinin işlem önceliğine göre sonucu kaçtır?',
            opts: ['70', '30', '25', '19'],
            ans: 1,
            exp: 'Çarpma (`*`) toplamadan (`+`) önce yapılır: `4 * 5 = 20`, `10 + 20 = 30`.'
          },
          {
            q: 'Her iki koşulun da aynı anda doğru (`true`) olmasını gerektiren mantıksal VE operatörü hangisidir?',
            opts: ['||', '&&', '==', '%'],
            ans: 1,
            exp: '`&&` (VE) operatörü yalnızca sol ve sağ ifadelerin ikisi de doğru olduğunda `true` döndürür.'
          }
        ]
      },
      {
        unit: 'TEMEL KOMUTLAR',
        kazanim: 'Hata ayıklama ve düzeltme yöntemlerini kullanır.',
        topics: [
          '3.7. HATA AYIKLAMA',
          '3.7.1. Logcat',
          '3.7.2. Durak Noktası',
          '3.7.3. Değişken İzleme (Watch)',
          '3.8. HATA DÜZELTME'
        ],
        mode: 'java',
        theory: 'Mobil yazılım geliştirmede üç temel hata sınıfıyla karşılaşılır: **sözdizimi (syntax)** hataları derleme aşamasında IDE tarafından işaretlenir, **çalışma zamanı (runtime)** hataları (`NullPointerException`, `ArithmeticException`, `IndexOutOfBoundsException`) uygulama çalışırken çökmeye yol açar, **mantık (logic)** hataları ise uygulama çökmeden yanlış sonuç ürettiğinde ortaya çıkar. Android Studio’da **Logcat** paneli (`Log.d`, `Log.i`, `Log.w`, `Log.e`), kod satırlarına eklenen **Durak Noktası (Breakpoint)** ve **Değişken İzleme (Watch)** araçları hataları sistematik biçimde bulup düzeltmeyi sağlar.',
        points: [
          '**Logcat düzeyleri:** `Log.d` (Debug), `Log.i` (Info), `Log.w` (Warning) ve `Log.e` (Error) etiketleriyle olayları filtreleyip çökme yığın izi (stack trace) okunur.',
          '**Durak Noktası (Breakpoint):** Debug modunda programı ilgili satırda durdurarak `Step Over (F8)` ve `Step Into (F7)` ile adım adım yürütme sağlar.',
          '**Watch (Değişken İzleme):** Duraklama anında nesne ve değişkenlerin anlık değerlerini canlı inceleyerek mantık hatasını yakalar.',
          '**Savunmacı kodlama & `try-catch`:** Sıfıra bölme, `null` referans veya geçersiz sayı dönüşümü öncesi kontrol yazmak çalışma zamanı çökmelerini önler.'
        ],
        tip: 'Uygulama çöktüğünde panikleme; Logcat’te `Error` filtresini aç ve kendi paket adının geçtiği ilk satır numarasına bak!',
        example: 'public class MainActivity {\n  public static void main(String[] args) {\n    int toplamPuan = 240;\n    int dersSayisi = 3;\n    System.out.println("[LOG-D] dersSayisi=" + dersSayisi);\n    if (dersSayisi > 0) {\n      double ort = toplamPuan / dersSayisi;\n      System.out.println("[LOG-I] Ortalama: " + ort);\n    } else {\n      System.out.println("[LOG-E] Hata: Ders sayısı sıfır olamaz!");\n    }\n  }\n}',
        exampleOut: '[LOG-D] dersSayisi=3\n[LOG-I] Ortalama: 80.0',
        starter: 'public class MainActivity {\n  public static void main(String[] args) {\n    int bolunen = 100;\n    int bolen = 0;\n    // bolen == 0 kontrolü ekleyerek sıfıra bölme hatasını önle\n  }\n}',
        solution: 'public class MainActivity {\n  public static void main(String[] args) {\n    int bolunen = 100;\n    int bolen = 0;\n    if (bolen != 0) {\n      System.out.println("Sonuç: " + (bolunen / bolen));\n    } else {\n      System.out.println("[LOG-E] Sıfıra bölme engellendi!");\n    }\n  }\n}',
        task: '`bolen != 0` kontrolünü `if / else` ile ekleyerek `bolen = 0` durumunda çökmeden `"[LOG-E] Sıfıra bölme engellendi!"` günlük mesajını yazdır.',
        hint: '`if (bolen != 0) { ... } else { System.out.println("[LOG-E] Sıfıra bölme engellendi!"); }` yaz.',
        check: { contains: ['if', 'else', 'bolen'], outContains: ['log-e', 'engellendi'] },
        eval: [
          {
            q: 'Android Studio’da uygulamanın çalışma anındaki günlük (log) mesajlarını ve çökme hata dökümlerini gösteren panel hangisidir?',
            opts: ['Palette', 'Logcat', 'Paint', 'Drawable'],
            ans: 1,
            exp: 'Logcat paneli cihaz ve emülatörden gelen bilgi, uyarı ve hata kayıtlarını canlı olarak listeler.'
          },
          {
            q: 'Programı belirli bir kod satırında durdurup o andaki değişken değerlerini incelemeyi sağlayan hata ayıklama aracı hangisidir?',
            opts: ['Durak Noktası (Breakpoint)', 'Gradle Sync', 'APK İmzalama', 'XML Önizleme'],
            ans: 0,
            exp: 'Breakpoint (durak noktası), Debug modunda programı ilgili satırda bekletip değişkenlerin Watch ile izlenmesini sağlar.'
          },
          {
            q: 'Uygulamanın derlenip çökmeden çalışmasına rağmen ortalama hesabında `(a + b) / 2` yerine `a + b / 2` yazıldığı için yanlış sonuç üretmesi hangi hata türüne girer?',
            opts: ['Sözdizimi (Syntax) hatası', 'Mantık (Logic) hatası', 'Donanım arızası', 'İzin hatası'],
            ans: 1,
            exp: 'Kod sözdizimi doğru olduğu için derlenir ve çökmez; ancak algoritmik/işlem önceliği hatası yanlış çıktı ürettiği için bu bir mantık (logic) hatasıdır.'
          }
        ]
      },
      {
        unit: 'TEMEL KOMUTLAR',
        kazanim: 'Algoritmaya uygun karar kontrol yapılarını kullanır.',
        topics: [
          '4. KARAR VE DÖNGÜ YAPILARI',
          '4.1. KARAR YAPILARI',
          '4.1.1. if Karar Yapısı',
          '4.1.2. if-else Karar Yapısı',
          '4.1.3. if-else-if Karar Yapısı',
          '4.1.4. Switch-Case Yapısı'
        ],
        mode: 'java',
        theory: 'Mobil uygulamalarda kullanıcı girdilerine, pil/ağ durumuna veya hesaplama sonuçlarına göre farklı ekranlara yönlendirme, indirim uygulama veya uyarı gösterme işlemleri **karar kontrol yapılarıyla** kodlanır. Tek yönlü dallanmada **`if`**, iki olasılıklı seçimde **`if-else`**, birden çok sayısal aralık veya bileşik mantıksal koşulda **`if-else-if`** zinciri, menü ID’si ya da sabit kategori değerlerinin eşleştirilmesinde ise **`switch-case`** yapısı tercih edilir.',
        points: [
          '**`if-else`:** Koşul doğruysa `if` bloğu, yanlışsa mutlaka `else` bloğu yürütülür; ikisi aynı anda çalışmaz.',
          '**Aralık kontrolleri:** Not harfi, pil seviyesi veya kargo ücreti gibi `<` / `>=` karşılaştırmalarında `if-else-if` doğru tercihtir.',
          '**`switch-case`:** Sabit değer eşleştirmelerinde okunaklıdır; her `case` sonunda `break` ve beklenmeyen durumlar için `default` eklenmelidir.',
          '**Metin karşılaştırma:** Java’da `String` karar koşullarında `==` yerine değer eşitliği kontrol eden `.equals()` kullanılmalıdır.'
        ],
        tip: 'Koşulları en dar veya en yüksek sınırdan aşağıya doğru sıralamak mantık hatalarını önler.',
        example: 'public class MainActivity {\n  public static void main(String[] args) {\n    int pil = 18;\n    if (pil <= 20) {\n      System.out.println("Uyarı: Düşük pil, güç tasarrufu açıldı.");\n    } else {\n      System.out.println("Pil seviyesi normal: %" + pil);\n    }\n  }\n}',
        exampleOut: 'Uyarı: Düşük pil, güç tasarrufu açıldı.',
        starter: 'public class MainActivity {\n  public static void main(String[] args) {\n    int puan = 78;\n    // puan >= 50 ise "Dersten Geçti", değilse "Kaldı" yazdır\n  }\n}',
        solution: 'public class MainActivity {\n  public static void main(String[] args) {\n    int puan = 78;\n    if (puan >= 50) {\n      System.out.println("Sonuç: Dersten Geçti (" + puan + ")");\n    } else {\n      System.out.println("Sonuç: Kaldı");\n    }\n  }\n}',
        task: '`puan >= 50` koşulunu `if / else` yapısıyla kontrol edip `"Dersten Geçti"` sonucunu `System.out.println` ile yazdır.',
        hint: '`if (puan >= 50) { System.out.println("Sonuç: Dersten Geçti"); } else { ... }` yaz.',
        check: { contains: ['if', 'else', 'puan >= 50'], outContains: ['dersten geçti'] },
        eval: [
          {
            q: 'Bir mobil uygulamada kullanıcı seçtiği 1–7 arası gün numarasına göre gün adını yazdırmak için en düzenli karar yapısı hangisidir?',
            opts: ['for döngüsü', 'switch-case yapısı', 'try-finally bloğu', 'LinearLayout'],
            ans: 1,
            exp: 'Sabit ve ayrık değerlerin eşleştirilmesinde `switch-case` temiz ve okunaklı bir seçim yapısı sunar.'
          },
          {
            q: '`if (yas >= 18)` bloğunun koşulu yanlış (`false`) olduğunda hangi blok yürütülür?',
            opts: ['if bloğu tekrar çalışır', 'Varsa else bloğu çalışır', 'Program derleme hatası verir', 'Döngü başlar'],
            ans: 1,
            exp: '`if` koşulu sağlanmadığında program `else` bloğuna dallanır.'
          }
        ]
      },
      {
        unit: 'TEMEL KOMUTLAR',
        kazanim: 'Algoritmaya uygun döngü kontrollerini kullanır.',
        topics: [
          '4.2. DÖNGÜ YAPILARI',
          '4.2.1. Sayaçlar',
          '4.2.2. for Döngüsü',
          '4.2.3. while Döngüsü',
          '4.2.4. do-while Döngüsü'
        ],
        mode: 'java',
        theory: 'Mobil uygulamalarda liste öğelerini tarama, geri sayım, toplam/ortalama hesaplama ve veri filtreleme gibi tekrarlayan işlemler **döngü yapılarıyla** yazılır. Tekrar sayısı önceden belliyse **`for`**, koşul sağlandığı sürece devam etmesi gerekiyorsa **`while`**, kullanıcı girişini doğrulama gibi döngü gövdesinin en az bir kez çalışması gereken durumlarda ise **`do-while`** kullanılır. Her döngünün sağlıklı sonlanabilmesi için **sayaç (counter)** veya koşul değişkeni her turda mutlaka güncellenmelidir.',
        points: [
          '**`for` döngüsü:** `for (int i = 1; i <= 5; i++)` başlangıç, bitiş koşulu ve artış adımını tek başlıkta düzenli biçimde yönetir.',
          '**`while` vs `do-while`:** `while` koşulu girişte, `do-while` ise gövdeyi bir kez çalıştırdıktan sonra çıkışta kontrol eder.',
          '**`break` ve `continue`:** `break` döngüyü anında sonlandırır, `continue` yalnızca mevcut adımı atlayıp bir sonraki tura geçer.',
          '**Toplam biriktirici:** Döngü öncesinde `int toplam = 0;` tanımlanarak her turda elemanlar üzerine eklenir.'
        ],
        tip: 'Sınavlarda `for (int i = 1; i <= 5; i++)` döngüsünün 5 kez, `i < 5` döngüsünün ise 4 kez (1,2,3,4) çalıştığına dikkat et!',
        example: 'public class MainActivity {\n  public static void main(String[] args) {\n    int toplam = 0;\n    for (int i = 1; i <= 5; i++) {\n      toplam = toplam + i;\n    }\n    System.out.println("1..5 Toplamı: " + toplam);\n  }\n}',
        exampleOut: '1..5 Toplamı: 15',
        starter: 'public class MainActivity {\n  public static void main(String[] args) {\n    int toplam = 0;\n    // 1\'den 10\'a kadar sayıları for döngüsüyle topla ve yazdır\n  }\n}',
        solution: 'public class MainActivity {\n  public static void main(String[] args) {\n    int toplam = 0;\n    for (int i = 1; i <= 10; i++) {\n      toplam = toplam + i;\n    }\n    System.out.println("1..10 Toplamı: " + toplam);\n  }\n}',
        task: '`for (int i = 1; i <= 10; i++)` döngüsüyle 1’den 10’a kadar sayıların toplamını (`55`) hesaplayıp `System.out.println` ile yazdır.',
        hint: 'Döngü içine `toplam = toplam + i;` yaz ve döngüden sonra `toplam`ı yazdır.',
        check: { contains: ['for', 'toplam', 'system.out.println'], outContains: ['55'] },
        eval: [
          {
            q: '`for (int i = 0; i < 4; i++)` döngüsü gövdesini toplam kaç kez çalıştırır?',
            opts: ['3', '4', '5', '0'],
            ans: 1,
            exp: '`i` sırasıyla 0, 1, 2, 3 değerlerini alır ve toplam 4 kez çalışır.'
          },
          {
            q: '`while` döngüsünde koşulu etkileyen sayaç değişkeni gövde içinde hiç güncellenmezse ne olur?',
            opts: ['Döngü bir kez çalışır', 'Sonsuz döngü oluşur ve uygulama donar', 'Derleyici otomatik düzeltir', 'Sonuç sıfır çıkar'],
            ans: 1,
            exp: 'Koşul hiçbir zaman `false` olmayacağı için sonsuz döngü meydana gelir.'
          }
        ]
      },
      {
        unit: 'GELİŞMİŞ KOMUTLAR',
        kazanim: 'Tekrarlanan kodları engellemek için metotlar ile çalışır.',
        topics: [
          '5. GELİŞMİŞ KOMUTLAR',
          '5.1. METOT',
          '5.1.1. Metot Yapısı',
          '5.1.2. Değer Döndürmeyen Metotlar',
          '5.1.3. Değer Döndüren Metotlar',
          '5.1.4. Parametre Alan Metotlar',
          '5.1.5. Metotlarda Aşırı Yükleme'
        ],
        mode: 'java',
        theory: '**Metotlar**, uygulama içinde tekrar tekrar kullanılan hesaplama ve görevleri tek bir merkezde toplayarak **DRY (Don’t Repeat Yourself — Kendini Tekrarlama)** ilkesini uygular. Sonuç döndürmeden yalnızca bir eylem yapan metotlar **`void`** ile, ürettiği değeri çağıran satıra ileten metotlar ise dönüş tipi (`int`, `double`, `String`) ve **`return`** deyimiyle yazılır. Aynı isimde ancak farklı parametre sayısı veya veri tipiyle birden fazla metot tanımlamaya **Metot Aşırı Yükleme (Method Overloading)** denir.',
        points: [
          '**`void` vs dönüş tipli metot:** Ekrana bilgi basan veya buton rengi değiştiren metot `void`, hesaplama sonucunu döndüren metot `return` kullanır.',
          '**Parametreler:** Aynı hesaplama mantığını farklı verilerle (ör. farklı ürün fiyatları ve KDV oranlarıyla) esnek biçimde çalıştırır.',
          '**Aşırı yükleme (Overloading):** `topla(int a, int b)` ve `topla(double a, double b)` aynı isimle farklı imzaları destekler.',
          '**Bakım kolaylığı:** İndirim oranı veya formül değiştiğinde tüm projede onlarca satır yerine yalnızca tek metot güncellenir.'
        ],
        tip: 'Bir kod bloğunu projede iki farklı yerde kopyalayıp yapıştırıyorsan, onu hemen parametreli bir metoda dönüştür.',
        example: 'public class MainActivity {\n  public static void main(String[] args) {\n    // Tekrarlanan KDV hesabı yerine tek kural / metot mantığı\n    var fiyatlar = [100, 250, 400];\n    double kdvOran = 1.2;\n    for (int i = 0; i < 3; i++) {\n      double sonuc = fiyatlar[i] * kdvOran;\n      System.out.println("Ürün " + (i + 1) + " KDV Dahil: " + sonuc + " TL");\n    }\n  }\n}',
        exampleOut: 'Ürün 1 KDV Dahil: 120.0 TL\nÜrün 2 KDV Dahil: 300.0 TL\nÜrün 3 KDV Dahil: 480.0 TL',
        starter: 'public class MainActivity {\n  public static void main(String[] args) {\n    var tutarlar = [200, 500];\n    // Her tutara %10 indirim (0.9 ile çarp) uygulayıp yazdır\n  }\n}',
        solution: 'public class MainActivity {\n  public static void main(String[] args) {\n    var tutarlar = [200, 500];\n    double indirimKatsayi = 0.9;\n    for (int i = 0; i < 2; i++) {\n      double odenecek = tutarlar[i] * indirimKatsayi;\n      System.out.println("İndirimli Tutar: " + odenecek + " TL");\n    }\n  }\n}',
        task: 'Tekrarlı kod yazmadan `tutarlar` dizisindeki iki fiyata `0.9` katsayısıyla %10 indirim uygula ve `180.0` ile `450.0` sonuçlarını yazdır.',
        hint: '`for (int i = 0; i < 2; i++)` döngüsünde `tutarlar[i] * 0.9` hesabını yazdır.',
        check: { contains: ['for', '0.9', 'system.out.println'], outContains: ['180', '450'] },
        eval: [
          {
            q: 'Java’da geriye herhangi bir değer döndürmeyen metotların dönüş tipi ne olarak yazılır?',
            opts: ['int', 'null', 'void', 'empty'],
            ans: 2,
            exp: '`void` anahtar kelimesi metodun yalnızca bir işlem yaptığını ve geriye değer döndürmediğini bildirir.'
          },
          {
            q: 'Aynı sınıf içinde aynı isimde fakat farklı parametre listesine sahip birden fazla metot tanımlanmasına ne ad verilir?',
            opts: ['Metot Aşırı Yükleme (Overloading)', 'Sonsuz Döngü', 'Paketleme', 'Veri Gizleme'],
            ans: 0,
            exp: 'Aynı metot adına farklı parametre sayısı veya tipi tanımlamak Method Overloading olarak adlandırılır.'
          }
        ]
      },
      {
        unit: 'GELİŞMİŞ KOMUTLAR',
        kazanim: 'Parametreleri doğru girerek hazır metotları kullanır.',
        topics: [
          '5.1.3. Değer Döndüren Metotlar',
          '5.1.4. Parametre Alan Metotlar',
          '5.1.5. Metotlarda Aşırı Yükleme'
        ],
        mode: 'java',
        theory: 'Java ve Android SDK, sıfırdan yazmamıza gerek kalmadan kullanabileceğimiz zengin **hazır metotlar** sunar: matematik işlemleri için `Math.abs()`, `Math.pow()`, `Math.sqrt()`, `Math.max()`, metin işlemleri için `String.length()`, `toUpperCase()`, `trim()`, `equals()` ve kullanıcıya kısa uyarı göstermek için `Toast.makeText(context, mesaj, sure).show()`. Hazır metotları doğru kullanmanın anahtarı **parametre sırasına ve tiplerine** dikkat etmektir.',
        points: [
          '**Parametre imzası:** Her hazır metodun beklediği parametre sayısı, sırası ve veri tipi (imza) birebir sağlanmalıdır.',
          '**`equals()` vs `==`:** Java’da iki `String` içeriğini karşılaştırırken referans yerine değer karşılaştıran `.equals()` metodu kullanılır.',
          '**`Math` sınıfı:** `Math.round()`, `Math.abs()`, `Math.pow()` gibi statik metotlar nesne oluşturmadan doğrudan çağrılır.'
        ],
        tip: 'Android Studio’da bir metodun parantezi içinde `Ctrl + P` tuşuna basarsan beklenen tüm parametre tiplerini anında görebilirsin.',
        example: 'public class MainActivity {\n  public static void main(String[] args) {\n    int fark = -25;\n    int mutlak = abs(fark);\n    int enBuyuk = max(72, 95);\n    double yuvarla = round(84.67, 1);\n    System.out.println("Mutlak: " + mutlak);\n    System.out.println("En Büyük: " + enBuyuk);\n    System.out.println("Yuvarlanmış: " + yuvarla);\n  }\n}',
        exampleOut: 'Mutlak: 25\nEn Büyük: 95\nYuvarlanmış: 84.7',
        starter: 'public class MainActivity {\n  public static void main(String[] args) {\n    int sicaklikFarki = -14;\n    int notA = 68;\n    int notB = 91;\n    // abs() ve max() hazır metotlarını doğru parametrelerle çağırıp yazdır\n  }\n}',
        solution: 'public class MainActivity {\n  public static void main(String[] args) {\n    int sicaklikFarki = -14;\n    int notA = 68;\n    int notB = 91;\n    System.out.println("Fark: " + abs(sicaklikFarki));\n    System.out.println("Yüksek Not: " + max(notA, notB));\n  }\n}',
        task: '`abs(sicaklikFarki)` ve `max(notA, notB)` hazır metotlarını doğru parametrelerle çağırarak `14` ve `91` sonuçlarını yazdır.',
        hint: '`abs(sicaklikFarki)` mutlak değeri, `max(notA, notB)` ise büyük sayıyı döndürür.',
        check: { contains: ['abs(', 'max(', 'system.out.println'], outContains: ['14', '91'] },
        eval: [
          {
            q: 'Java’da iki `String` değişkenin metin içeriğinin aynı olup olmadığını kontrol etmek için önerilen hazır metot hangisidir?',
            opts: ['equals()', 'push()', 'parseInt()', 'sleep()'],
            ans: 0,
            exp: '`metin1.equals(metin2)` iki metnin karakter içeriğini güvenli biçimde karşılaştırır.'
          },
          {
            q: 'Android’de kullanıcıya ekranın alt kısmında kısa süreli bilgilendirme baloncuğu göstermek için kullanılan hazır metot hangisidir?',
            opts: ['Toast.makeText(...).show()', 'Math.sqrt(...)', 'System.exit(0)', 'Integer.parseInt(...)'],
            ans: 0,
            exp: '`Toast.makeText(context, "Mesaj", Toast.LENGTH_SHORT).show()` Android’de anlık bildirim göstermenin standart yoludur.'
          }
        ]
      },
      {
        unit: 'GELİŞMİŞ KOMUTLAR',
        kazanim: 'Algoritma yapısına ve kod okunabilirliğine uygun sınıflar ile çalışır.',
        topics: [
          '5.2. SINIF VE NESNE KAVRAMLARI',
          '5.2.1. Sınıf (Class)',
          '5.2.2. Nesne (Object) Oluşturma',
          '5.2.3. Sınıf Yapısı',
          '5.2.4. Erişim Belirleyiciler (Erişim Düzeyleri)',
          '5.2.5. Kurucu veya Yapıcı Metotlar (Constructors)',
          '5.3. KAPSÜLLEME (ENCAPSULATION)',
          '5.3.1. Kapsülleme Yapısı',
          '5.3.2. Getter ve Setter Metotları',
          '5.4. KALITIM (INHERITANCE)',
          '5.5. ÇOKBİÇİMLİLİK (POLYMORPHISM)',
          '5.5.1. Çokbiçimlilik Yapısı'
        ],
        mode: 'java',
        theory: 'Android uygulamalarının tamamı **Nesne Tabanlı Programlama (OOP)** mimarisi üzerine kuruludur. **Sınıf (Class)** özellik ve davranışları tanımlayan şablon, **Nesne (Object)** ise `new` operatörüyle bu şablondan bellekte üretilen örnektir. **Kapsülleme (Encapsulation)** sınıf alanlarını `private` yapıp kontrollü `getter/setter` metotlarıyla veri bütünlüğünü korur; **Kalıtım (Inheritance — `extends`)** alt sınıfın üst sınıftan ortak kodları devralmasını (`MainActivity extends AppCompatActivity`), **Çokbiçimlilik (Polymorphism — `@Override`)** ise aynı metodun alt sınıflarda farklı davranış sergilemesini sağlar.',
        points: [
          '**Yapıcı Metot (Constructor):** Sınıfla birebir aynı ada sahiptir, dönüş tipi yoktur ve nesne oluşturulurken başlangıç değerlerini atar.',
          '**Erişim Belirleyiciler & Kapsülleme:** `private` alanlar dış müdahaleden korunur; `setFiyat()` gibi setter metotlarında doğrulama kuralı uygulanır.',
          '**Kalıtım (`extends`):** Ortak özellikler üst sınıfta toplanarak kod tekrarı önlenir; `super` ile üst sınıf yapıcısına veya metotlarına erişilir.',
          '**Çokbiçimlilik (`@Override`):** Android’deki `onCreate()`, `onBindViewHolder()` ve `onClick()` çağrıları üst sınıf sözleşmesinin alt sınıflarda özelleştirilmesidir.'
        ],
        tip: 'Android’deki her `public class MainActivity extends AppCompatActivity` satırı doğrudan **Kalıtım** ve `@Override protected void onCreate(...)` ise **Çokbiçimlilik** örneğidir!',
        example: 'public class MainActivity {\n  public static void main(String[] args) {\n    // Kapsülleme (Setter doğrulama) simülasyonu\n    String hesapSahibi = "Ece";\n    int bakiye = 500;\n    int eklenecek = 250;\n    if (eklenecek > 0) {\n      bakiye = bakiye + eklenecek;\n    }\n    System.out.println("Hesap: " + hesapSahibi + " | Bakiye: " + bakiye + " TL");\n  }\n}',
        exampleOut: 'Hesap: Ece | Bakiye: 750 TL',
        starter: 'public class MainActivity {\n  public static void main(String[] args) {\n    String urun = "Tablet";\n    int fiyat = 6000;\n    int yeniFiyat = -100;\n    // Kapsülleme kuralı: yeniFiyat > 0 ise güncelle, değilse koru ve yazdır\n  }\n}',
        solution: 'public class MainActivity {\n  public static void main(String[] args) {\n    String urun = "Tablet";\n    int fiyat = 6000;\n    int yeniFiyat = -100;\n    if (yeniFiyat > 0) {\n      fiyat = yeniFiyat;\n    } else {\n      System.out.println("Geçersiz fiyat reddedildi!");\n    }\n    System.out.println("Ürün: " + urun + " | Güvenli Fiyat: " + fiyat + " TL");\n  }\n}',
        task: 'Kapsülleme (Setter doğrulama) mantığını kodla: `yeniFiyat > 0` değilse reddet ve mevcut `6000` fiyatını koruyarak ekrana yazdır.',
        hint: '`if (yeniFiyat > 0) { fiyat = yeniFiyat; } else { ... }` sonrasında `fiyat`ı yazdır.',
        check: { contains: ['if', 'else', 'yenifiyat > 0'], outContains: ['reddedildi', '6000'] },
        eval: [
          {
            q: 'Sınıf içindeki alanları `private` yaparak dışarıdan doğrudan erişimi engelleyip `getter/setter` üzerinden kontrol etme ilkesine ne ad verilir?',
            opts: ['Kalıtım (Inheritance)', 'Kapsülleme (Encapsulation)', 'Aşırı Yükleme', 'Derleme'],
            ans: 1,
            exp: 'Kapsülleme (Encapsulation) veriyi gizleyerek yalnızca kontrollü metotlar üzerinden okunup değiştirilmesini sağlar.'
          },
          {
            q: 'Java’da bir sınıfın başka bir üst sınıftan kalıtım (miras) alması için hangi anahtar kelime kullanılır?',
            opts: ['implements', 'extends', 'package', 'import'],
            ans: 1,
            exp: '`class AltSinif extends UstSinif` yapısı kalıtım ilişkisini tanımlar.'
          },
          {
            q: 'Android’de `MainActivity` sınıfı içinde üst sınıftaki `onCreate()` metodunun kendi ekranımıza göre yeniden yazılması (`@Override`) hangi OOP ilkesinin uygulamasıdır?',
            opts: ['Çokbiçimlilik (Polymorphism)', 'Sonsuz Döngü', 'Paket Yöneticisi', 'Dosya Sıkıştırma'],
            ans: 0,
            exp: 'Alt sınıfın üst sınıftan devraldığı bir metodu `@Override` ile kendi ihtiyacına göre yeniden tanımlaması çokbiçimlilik (Polymorphism) ilkesidir.'
          }
        ]
      },
      {
        unit: 'GELİŞMİŞ KOMUTLAR',
        kazanim: 'İhtiyaca uygun dizileri tanımlar ve kullanır.',
        topics: [
          '5.6. DİZİLER',
          '5.6.1. Diziye Değer Atama',
          '5.6.2. ArrayList'
        ],
        mode: 'java',
        theory: 'Mobil uygulamalarda kişi rehberi, mesaj akışı veya ürün kataloğu gibi çoklu veriler **Diziler (`Array`)** veya dinamik boyutlu **`ArrayList`** yapılarıyla saklanır. Sabit boyutlu dizilerin kapasitesi oluşturulduğunda belirlenir (`int[] notlar = new int[5];`) ve `.length` ile okunur; eleman sayısı çalışma anında kullanıcı etkileşimiyle artıp azalacaksa `.add()`, `.remove()`, `.get()`, `.set()` ve `.size()` metotlarına sahip **`ArrayList<T>`** koleksiyonu tercih edilir.',
        points: [
          '**Sabit Dizi vs `ArrayList`:** Sabit dizide boyut sonradan değişmez (`.length`); `ArrayList` dinamik olarak genişler ve daralır (`.size()`).',
          '**İndeks sınırı:** `n` elemanlı bir dizide geçerli indeksler `0` ile `n - 1` arasındadır; sınır dışına erişmek `IndexOutOfBoundsException` fırlatır.',
          '**Döngüyle tarama:** Klasik `for` veya gelişmiş `for-each` (`for (String g : gorevler)`) ile toplama, arama ve filtreleme yapılır.',
          '**Adaptör bağlantısı:** `ArrayList<Model>` listeleri `ListView` veya `RecyclerView` adaptörlerine doğrudan veri kaynağı olarak bağlanır.'
        ],
        tip: 'Listeye kullanıcı yeni görev/not ekleyebiliyorsa sabit dizi yerine her zaman `ArrayList` tercih et.',
        example: 'public class MainActivity {\n  public static void main(String[] args) {\n    var gorevler = ["XML Tasarım", "Java Kodlama", "Emülatör Testi"];\n    for (int i = 0; i < 3; i++) {\n      System.out.println((i + 1) + ". Görev: " + gorevler[i]);\n    }\n  }\n}',
        exampleOut: '1. Görev: XML Tasarım\n2. Görev: Java Kodlama\n3. Görev: Emülatör Testi',
        starter: 'public class MainActivity {\n  public static void main(String[] args) {\n    var puanlar = [80, 90, 70, 100];\n    int toplam = 0;\n    // for döngüsüyle dizideki 4 puanı toplayıp ortalamasını yazdır\n  }\n}',
        solution: 'public class MainActivity {\n  public static void main(String[] args) {\n    var puanlar = [80, 90, 70, 100];\n    int toplam = 0;\n    for (int i = 0; i < 4; i++) {\n      toplam = toplam + puanlar[i];\n    }\n    System.out.println("Toplam: " + toplam);\n    System.out.println("Ortalama: " + (toplam / 4));\n  }\n}',
        task: '`puanlar` dizisindeki 4 elemanı `for` döngüsüyle topla, toplamı (`340`) ve ortalamayı (`85.0`) yazdır.',
        hint: '`for (int i = 0; i < 4; i++) { toplam = toplam + puanlar[i]; }` yaz.',
        check: { contains: ['for', 'puanlar[i]', 'system.out.println'], outContains: ['340', '85'] },
        eval: [
          {
            q: 'Çalışma zamanında eleman sayısı dinamik olarak artıp azalabilen Java koleksiyon sınıfı hangisidir?',
            opts: ['Sabit int[] dizisi', 'ArrayList', 'boolean', 'char'],
            ans: 1,
            exp: '`ArrayList`, `.add()` ve `.remove()` metotlarıyla boyutunu otomatik olarak güncelleyen dinamik listedir.'
          },
          {
            q: '5 elemanlı bir dizide `dizi[5]` indeksine erişmeye çalışırsan hangi hata oluşur?',
            opts: ['ArithmeticException', 'ArrayIndexOutOfBoundsException', 'FileNotFoundException', 'Hata oluşmaz'],
            ans: 1,
            exp: '5 elemanlı bir dizinin geçerli indeksleri 0, 1, 2, 3, 4’tür; 5. indeks sınır dışıdır.'
          }
        ]
      },
      {
        unit: 'GELİŞMİŞ KOMUTLAR',
        kazanim: 'Gelişmiş uygulama tasarımı yapar.',
        topics: [
          '6. UYGULAMA TASARIMI',
          '6.1. PROJE YAPILANDIRMA AYARLARI',
          '6.1.1. AndroidManifest.xml Dosya Yapısı',
          '6.1.2. MainActivity',
          '6.1.3. res',
          '6.1.4. Gradle Scripts',
          '6.2. VIEW BINDING',
          '6.3. ACTIVITY YAPISI',
          '6.3.1. Activity Yaşam Döngüleri (Activity Life Cycle)',
          '6.3.2. Çoklu Aktiviteler',
          '6.4. ARAYÜZ TASARIMI',
          '6.5. FRAGMENT YAPISI'
        ],
        mode: 'html',
        theory: 'Gelişmiş Android uygulamaları tek bir ekrandan oluşmaz: ekranlar arası geçişler **`Intent`** ile yapılır, tek bir Activity içinde modüler alt ekranlar **`Fragment`** yapısıyla yönetilir ve hataya açık `findViewById()` çağrıları yerine null-güvenli, derleme zamanında denetlenen **`View Binding`** kullanılır. Uygulamanın paket adı, simgesi, tüm Activity/Service bileşenleri ve sistem izinleri **`AndroidManifest.xml`** dosyasında, kütüphane bağımlılıkları ise **Gradle** betiklerinde tanımlanır.',
        points: [
          '**`View Binding`:** XML’deki her bileşene tip güvenli doğrudan erişim (`binding.btnGiris`) sağlar, yanlış ID ve `NullPointerException` riskini ortadan kaldırır.',
          '**Çoklu Activity (`Intent`):** `startActivity(new Intent(this, DetayActivity.class))` ile ekran geçişi ve `putExtra()` ile veri aktarımı yapılır.',
          '**`Fragment` & Navigation:** Sekmeli menüler, alt gezinme sayfaları ve tablet bölünmüş ekranlarında yeniden kullanılabilir modüler arayüz parçaları sunar.',
          '**`AndroidManifest.xml`:** Uygulamanın başlangıç ekranını (`MAIN`/`LAUNCHER`), temayı, izinleri ve tüm bileşen kayıtlarını Android sistemine bildirir.'
        ],
        tip: '`build.gradle` içinde `buildFeatures { viewBinding true }` açıldığında her XML dosyası için otomatik bir `Binding` sınıfı üretilir.',
        example: '<div style="max-width:300px;margin:0 auto;border:2px solid #0f766e;border-radius:16px;overflow:hidden;background:#fff">\n  <div style="background:#0f766e;color:#fff;padding:10px 14px;font-weight:700">MainActivity (Fragment Container)</div>\n  <div style="display:flex;background:#ccfbf1;font-size:13px;font-weight:700">\n    <div style="flex:1;padding:8px;text-align:center;border-bottom:3px solid #0f766e">Dersler Fragment</div>\n    <div style="flex:1;padding:8px;text-align:center;color:#475569">Notlar Fragment</div>\n  </div>\n  <div style="padding:12px">\n    <div class="kart"><strong>ViewBinding Aktif</strong><p style="margin:4px 0 0">binding.txtBaslik → Güvenli erişim</p></div>\n  </div>\n</div>',
        exampleOut: 'Üst sekmeli Fragment kapsayıcısı ve ViewBinding bilgi kartı önizlemesi.',
        starter: '<div style="max-width:300px;margin:0 auto;border:2px solid #0f766e;border-radius:16px;overflow:hidden">\n  <div style="background:#0f766e;color:#fff;padding:10px">Uygulama</div>\n  <!-- 2 Fragment sekmesi ve bir içerik bölümü (section) ekle -->\n</div>',
        solution: '<div style="max-width:300px;margin:0 auto;border:2px solid #0f766e;border-radius:16px;overflow:hidden;background:#fff">\n  <header style="background:#0f766e;color:#fff;padding:10px 14px;font-weight:700">Çoklu Ekran &amp; Fragment</header>\n  <nav style="display:flex;background:#e2e8f0;font-size:13px">\n    <span style="flex:1;padding:8px;text-align:center;background:#ccfbf1;font-weight:700">Fragment 1</span>\n    <span style="flex:1;padding:8px;text-align:center">Fragment 2</span>\n  </nav>\n  <section style="padding:12px"><div class="kart">ViewBinding ile bağlı aktif Fragment içeriği.</div></section>\n</div>',
        task: 'Mobil çerçeve içine `<header>`, iki sekmeli `<nav>` (Fragment 1 / Fragment 2) ve `<section>` içerik alanı tasarla.',
        hint: '`<nav style="display:flex">` içinde iki sekme ve altında `<section>` oluştur.',
        check: { contains: ['<header', '<nav', '<section', 'fragment'] },
        eval: [
          {
            q: 'Android’de `findViewById()` yerine daha güvenli ve hızlı XML bileşen erişimi sağlayan modern özellik hangisidir?',
            opts: ['View Binding', 'Logcat', 'ProGuard', 'Broadcast'],
            ans: 0,
            exp: 'View Binding her layout için tip güvenli bağlama sınıfı üreterek yanlış ID ve null referans hatalarını derleme aşamasında yakalar.'
          },
          {
            q: 'Bir Activity içinden başka bir Activity ekranını açmak için kullanılan Android nesnesi hangisidir?',
            opts: ['Intent', 'ProgressBar', 'CheckBox', 'Gradle'],
            ans: 0,
            exp: 'Açık (Explicit) `Intent` nesnesi hedef Activity sınıfını belirterek ekran geçişi ve veri aktarımı sağlar.'
          }
        ]
      },
      {
        unit: 'GELİŞMİŞ KOMUTLAR',
        kazanim: 'Mobil uygulama izin yapısını kullanır.',
        topics: [
          '6.6. MOBİL UYGULAMADA İZİNLER VE İZİN YAPISI',
          '6.6.1. İzin Tanımlamaları Yapısı',
          '6.6.2. İzin Onayları Almak'
        ],
        mode: 'java',
        theory: 'Android güvenlik mimarisi kullanıcı gizliliğini korumak için katı bir **İzin (Permission)** modeli uygular. Uygulamanın ihtiyaç duyduğu tüm izinler öncelikle `AndroidManifest.xml` içinde `<uses-permission>` etiketiyle beyan edilir. İnternet veya titreşim gibi **Normal İzinler** kurulumda otomatik onaylanırken; Kamera, Konum, Mikrofon, Rehber, Depolama ve Android 13+ Bildirim (`POST_NOTIFICATIONS`) gibi **Tehlikeli (Dangerous) İzinler** çalışma zamanında (Runtime) kullanıcıdan açık onay alınarak etkinleştirilir.',
        points: [
          '**Manifest bildirimi:** `<uses-permission android:name="android.permission.CAMERA"/>` gibi tüm izinler önceden manifest dosyasına yazılmalıdır.',
          '**Çalışma zamanı onayı:** Android 6.0 (API 23+) sonrasında tehlikeli izinler `ContextCompat.checkSelfPermission()` ile denetlenir ve `ActivityResultContracts.RequestPermission` veya `requestPermissions()` ile istenir.',
          '**En az yetki ilkesi (Least Privilege):** Yalnızca özelliğin gerçekten gerektirdiği izinler, kullanıcı ilgili özelliği kullandığı anda istenmelidir.',
          '**Reddetme senaryosu:** Kullanıcı izni reddederse uygulama çökmemeli; iznin neden gerektiğini açıklayan anlaşılır bir yönlendirme göstermelidir.'
        ],
        tip: 'Kullanıcı izni reddederse uygulama çökmemeli; o özelliğin neden izne ihtiyaç duyduğunu açıklayan nazik bir mesaj göstermelidir.',
        example: 'public class MainActivity {\n  public static void main(String[] args) {\n    boolean kameraIzni = true;\n    boolean konumIzni = false;\n    if (kameraIzni == true) {\n      System.out.println("Kamera: İzin Verildi -> QR Tarayıcı Açıldı");\n    } else {\n      System.out.println("Kamera: İzin Gerekli");\n    }\n    if (konumIzni == true) {\n      System.out.println("Konum: Etkin");\n    } else {\n      System.out.println("Konum: Kullanıcı onayı bekleniyor");\n    }\n  }\n}',
        exampleOut: 'Kamera: İzin Verildi -> QR Tarayıcı Açıldı\nKonum: Kullanıcı onayı bekleniyor',
        starter: 'public class MainActivity {\n  public static void main(String[] args) {\n    boolean mikrofonIzni = false;\n    // mikrofonIzni kontrolü yaparak onaylıysa "Kayıt Başladı", değilse "İzin İstendi" yazdır\n  }\n}',
        solution: 'public class MainActivity {\n  public static void main(String[] args) {\n    boolean mikrofonIzni = false;\n    if (mikrofonIzni == true) {\n      System.out.println("Ses Kaydı Başladı");\n    } else {\n      System.out.println("Çalışma zamanı mikrofon izni istendi");\n    }\n  }\n}',
        task: '`mikrofonIzni` değişkenini `if / else` ile denetleyip izin yoksa `"Çalışma zamanı mikrofon izni istendi"` çıktısını yazdır.',
        hint: '`if (mikrofonIzni == true) { ... } else { System.out.println("Çalışma zamanı mikrofon izni istendi"); }` yaz.',
        check: { contains: ['if', 'else', 'mikrofonizni'], outContains: ['mikrofon izni istendi'] },
        eval: [
          {
            q: 'Android uygulamalarında gerekli tüm izinlerin (`<uses-permission>`) bildirildiği temel yapılandırma dosyası hangisidir?',
            opts: ['activity_main.xml', 'AndroidManifest.xml', 'strings.xml', 'styles.xml'],
            ans: 1,
            exp: 'Uygulamanın ihtiyaç duyduğu tüm izinler `AndroidManifest.xml` dosyasında `<uses-permission>` etiketiyle tanımlanır.'
          },
          {
            q: 'Aşağıdaki izinlerden hangisi kullanıcı gizliliğini doğrudan etkilediği için çalışma zamanında (Runtime) açık onay gerektirir?',
            opts: ['CAMERA (Kamera)', 'INTERNET', 'VIBRATE (Titreşim)', 'ACCESS_NETWORK_STATE'],
            ans: 0,
            exp: 'Kamera, Konum, Mikrofon ve Rehber tehlikeli (dangerous) izin grubundadır ve kullanıcıdan çalışma anında onay alınmalıdır.'
          }
        ]
      },
      {
        unit: 'GELİŞMİŞ KOMUTLAR',
        kazanim: 'Uygulamadan elde edilen verileri veritabanına kaydeder.',
        topics: [
          '7. VERİ TABANI İŞLEMLERİ',
          '7.1. SHAREDPREFERENCES KULLANIMI',
          '7.2. YEREL VERİ TABANIYLA ÇALIŞMAK',
          '7.2.1. Sorgulama Komutları',
          '7.2.3. Mobil Uygulama Geliştirme Ortamında Yerel Veri Tabanı Kullanmak',
          '7.2.4. Mobil Uygulama Geliştirme Ortamında Kayıt Eklemek'
        ],
        mode: 'java',
        theory: 'Mobil uygulama kapatılıp yeniden açıldığında verilerin kaybolmaması için **kalıcı yerel depolama** kullanılır. Tema tercihi, dil veya "Beni Hatırla" gibi küçük **anahtar–değer (key-value)** verileri **`SharedPreferences`** ile; tablo yapısındaki çoklu ilişkisel kayıtlar (notlar, harcamalar, görevler) ise Android’de yerleşik gelen **SQLite** veritabanı (`SQLiteOpenHelper`, `SQLiteDatabase`, `ContentValues`) ile cihaz içinde saklanır. SQL sorgularında metin birleştirme yerine daima **`?` yer tutuculu parametreli sorgular (`selectionArgs`)** kullanılarak **SQL Injection** engellenir; modern projelerde ayrıca Jetpack **Room** kütüphanesi önerilir.',
        points: [
          '**`SharedPreferences`:** `editor.putString("tema", "koyu"); editor.apply();` ile küçük kullanıcı ayarlarını asenkron biçimde XML dosyasına kaydeder.',
          '**`SQLiteOpenHelper`:** `onCreate()` metodunda tabloları oluşturur, veritabanı sürümü arttığında `onUpgrade()` ile şema geçişini yönetir.',
          '**SQL Injection Koruması:** Kullanıcı girdileri asla SQL cümlesine `+` ile eklenmez; `ContentValues` veya `?` yer tutucuları (`selectionArgs`) kullanılır.',
          '**Modern Jetpack Room Notu:** Room kütüphanesi SQLite üzerinde derleme zamanı SQL doğrulaması sunan `@Entity`, `@Dao` ve `@Database` soyutlamaları sağlar.'
        ],
        tip: '`SharedPreferences` küçük kullanıcı ayarları içindir; yüzlerce satırlık ilişkisel veri saklamak için mutlaka SQLite veya Room kullan!',
        example: 'public class MainActivity {\n  public static void main(String[] args) {\n    String prefTema = "Koyu";\n    String kayitAd = "Mobil Proje";\n    int kayitPuan = 95;\n    System.out.println("[SharedPreferences] tema = " + prefTema);\n    System.out.println("[SQLite INSERT] Kaydedildi: " + kayitAd + " (" + kayitPuan + ")");\n  }\n}',
        exampleOut: '[SharedPreferences] tema = Koyu\n[SQLite INSERT] Kaydedildi: Mobil Proje (95)',
        starter: 'public class MainActivity {\n  public static void main(String[] args) {\n    String kullanici = "Deniz";\n    String gorev = "Veritabanı Ödevi";\n    // SharedPreferences kullanıcı kaydını ve SQLite INSERT kaydını yazdır\n  }\n}',
        solution: 'public class MainActivity {\n  public static void main(String[] args) {\n    String kullanici = "Deniz";\n    String gorev = "Veritabanı Ödevi";\n    System.out.println("[SharedPreferences] kullanici=" + kullanici);\n    System.out.println("[SQLite INSERT] gorev=" + gorev + " -> Kaydedildi");\n  }\n}',
        task: '`kullanici` değerini `[SharedPreferences]` olarak, `gorev` değerini ise `[SQLite INSERT]` kaydı olarak `System.out.println` ile yazdır.',
        hint: 'İki `System.out.println(...)` satırında `SharedPreferences` ve `SQLite` ifadelerini kullan.',
        check: { contains: ['sharedpreferences', 'sqlite', 'system.out.println'], outContains: ['deniz', 'veritabanı ödevi'] },
        eval: [
          {
            q: 'Kullanıcının "Koyu Tema" veya "Beni Hatırla" gibi küçük anahtar–değer tercihlerini saklamak için en pratik Android aracı hangisidir?',
            opts: ['SharedPreferences', 'BroadcastReceiver', 'CameraManager', 'MediaPlayer'],
            ans: 0,
            exp: '`SharedPreferences`, küçük boyutlu ayar ve tercihleri anahtar–değer çiftleri halinde kalıcı saklar.'
          },
          {
            q: 'Android işletim sisteminde yerel ve ilişkisel tablo verilerini cihazda saklamak için yerleşik sunulan veritabanı motoru hangisidir?',
            opts: ['SQLite', 'Photoshop', 'IIS', 'DNS'],
            ans: 0,
            exp: 'SQLite, Android cihazlarda gömülü olarak gelen hafif ve hızlı ilişkisel veritabanıdır.'
          }
        ]
      },
      {
        unit: 'GELİŞMİŞ KOMUTLAR',
        kazanim: 'Yerel veritabanı ile ilgili işlemleri yapar.',
        topics: [
          '7. VERİ TABANI İŞLEMLERİ',
          '7.1. SHAREDPREFERENCES KULLANIMI',
          '7.2. YEREL VERİ TABANIYLA ÇALIŞMAK',
          '7.2.1. Sorgulama Komutları',
          '7.2.3. Mobil Uygulama Geliştirme Ortamında Yerel Veri Tabanı Kullanmak',
          '7.2.4. Mobil Uygulama Geliştirme Ortamında Kayıt Eklemek',
          '7.2.5. Mobil Uygulama Geliştirme Ortamında Kayıt Silmek',
          '7.2.6. Mobil Uygulama Geliştirme Ortamında Kayıt Güncellemek',
          '7.2.7. Mobil Uygulama Geliştirme Ortamında Tüm Kayıtları Listelemek',
          '7.2.8. Özel Adaptör Kullanmak',
          '7.2.9. Model Oluşturmak',
          '7.2.10. ArrayAdapter Sınıfıyla Özel Adaptör Oluşturmak'
        ],
        mode: 'java',
        theory: 'Yerel SQLite veritabanı **`SQLiteOpenHelper`** alt sınıfıyla yönetilir ve üzerinde dört temel **CRUD** işlemi yürütülür: **Create (`insert` / `INSERT`)**, **Read (`query` / `SELECT` + `Cursor`)**, **Update (`update` / `UPDATE`)** ve **Delete (`delete` / `DELETE`)**. Güvenlik gereği tüm filtre ve değerler **`?` yer tutucusu ve `selectionArgs` dizisi** üzerinden geçirilerek **SQL Injection** saldırıları engellenir. Okunan kayıtlar **Model** nesnelerine dönüştürülüp `ArrayList` içinde toplanır ve **`ArrayAdapter`** ya da **Özel Adaptör (Custom Adapter)** ile listelenir; güncel Android mimarisinde bu katman için Jetpack **`Room`** kalıcılık kütüphanesi de standarttır.',
        points: [
          '**`SQLiteOpenHelper` & Güvenli CRUD:** `UPDATE` ve `DELETE` çağrılarında mutlaka `whereClause = "id = ?"` ve `whereArgs = new String[]{id}` biçiminde parametreli koşul kullanılmalıdır.',
          '**SQL Injection Koruması:** Parametreli sorgular (`?` / `selectionArgs`) ve `ContentValues`, kullanıcı girdisinin SQL komutu olarak çalıştırılmasını engeller.',
          '**`Cursor` ve Kaynak Yönetimi:** `SELECT` sonuçları `while (cursor.moveToNext())` ile okunur ve bellek sızıntısını önlemek için sonunda `cursor.close()` çağrılır.',
          '**Model + Adaptör & Jetpack Room:** Veriler Model → `ArrayList` → `Adapter` zinciriyle ekrana bağlanır; modern uygulamalarda Jetpack **Room** (`@Entity`, `@Dao`) SQLite kodunu sadeleştirir.'
        ],
        tip: 'Adaptörün görevini unutma: Veri Kaynağı (`ArrayList`) → `Adapter` → Liste Görünümü (`ListView` / `RecyclerView`).',
        example: 'public class MainActivity {\n  public static void main(String[] args) {\n    var kayitlar = ["1: Ali - 85", "2: Ece - 92", "3: Mert - 78"];\n    String guncelKayit = "3: Mert - 88";\n    System.out.println("[SQLite SELECT -> Adapter Listesi]");\n    for (int i = 0; i < 3; i++) {\n      if (i == 2) {\n        System.out.println("Satır -> " + guncelKayit);\n      } else {\n        System.out.println("Satır -> " + kayitlar[i]);\n      }\n    }\n  }\n}',
        exampleOut: '[SQLite SELECT -> Adapter Listesi]\nSatır -> 1: Ali - 85\nSatır -> 2: Ece - 92\nSatır -> 3: Mert - 88',
        starter: 'public class MainActivity {\n  public static void main(String[] args) {\n    var urunler = ["Kalem", "Defter", "Silgi"];\n    String guncelUrun = "Kitap";\n    // for döngüsünde i == 1 ise guncelUrun, değilse urunler[i] yazdır\n  }\n}',
        solution: 'public class MainActivity {\n  public static void main(String[] args) {\n    var urunler = ["Kalem", "Defter", "Silgi"];\n    String guncelUrun = "Kitap";\n    for (int i = 0; i < 3; i++) {\n      if (i == 1) {\n        System.out.println("Kayıt #" + (i + 1) + ": " + guncelUrun);\n      } else {\n        System.out.println("Kayıt #" + (i + 1) + ": " + urunler[i]);\n      }\n    }\n  }\n}',
        task: '`for` döngüsüyle 3 ürünü listele (SELECT); `i == 1` olduğunda `"Defter"` yerine `guncelUrun` (`"Kitap"`) değerini yazdırarak güncelleme (UPDATE) akışını uygula.',
        hint: 'Döngü içinde `if (i == 1) { System.out.println("Kayıt #" + (i + 1) + ": " + guncelUrun); } else { ... }` yaz.',
        check: { contains: ['for', 'if', 'guncelurun', 'system.out.println'], outContains: ['kalem', 'kitap', 'silgi'] },
        eval: [
          {
            q: 'Android’de veri listesi (`ArrayList`) ile ekran bileşeni (`ListView`) arasında köprü görevi görerek satırları üreten yapı hangisidir?',
            opts: ['Adapter (ArrayAdapter / Custom Adapter)', 'Manifest', 'Compiler', 'Sensor'],
            ans: 0,
            exp: 'Adapter, her veri modelini ilgili satır görünümüne (XML) bağlayarak listeyi ekrana çizer.'
          },
          {
            q: 'SQLite’ta `DELETE FROM notlar` sorgusuna `WHERE` koşulu eklenmezse ne olur?',
            opts: ['Sadece ilk satır silinir', 'Tablodaki tüm kayıtlar silinir', 'Hiçbir kayıt silinmez', 'Tablo kopyalanır'],
            ans: 1,
            exp: '`WHERE` filtresi olmayan `DELETE` komutu tablodaki bütün satırları siler.'
          },
          {
            q: 'Android SQLite sorgularında kullanıcı girdilerini doğrudan SQL metnine `+` ile eklemek yerine `?` yer tutucusu ve `selectionArgs` kullanmanın temel nedeni nedir?',
            opts: ['Yazı tipini büyütmek', 'SQL Injection (SQL Enjeksiyonu) saldırılarını önlemek', 'Ekran parlaklığını artırmak', 'Veritabanını silmek'],
            ans: 1,
            exp: 'Parametreli sorgular (`?` ve `selectionArgs`) kullanıcı girdisini çalıştırılabilir SQL komutu değil saf veri olarak işleyerek SQL Injection açığını kapatır.'
          }
        ]
      },
      {
        unit: 'GELİŞMİŞ KOMUTLAR',
        kazanim: 'Uzak veritabanıyla çalışır.',
        topics: [
          '7.3. UZAK VERİ TABANIYLA ÇALIŞMAK',
          '7.3.1. JSON Veri Düzeni',
          '7.3.2. Mobil Uygulama Geliştirme Ortamında Uzak Sunucu Yapılandırması',
          '7.3.3. Uzak Veri Tabanı Yönetimi',
          '7.3.4. Firestore Veri Tabanı Oluşturmak',
          '7.3.5. Uzak Veri Tabanında Yetkilendirme İşlemleri',
          '7.3.6. Mobil Uygulama Geliştirme Ortamında Uzak Veri Tabanıyla Çalışmak',
          '7.3.7. Mobil Uygulama Geliştirme Ortamında RecyclerView Nesnesiyle Çalışmak',
          '7.3.8. Uzak Veri Tabanından Veri Getirmek',
          '7.3.9. Mobil Uygulama Geliştirme Ortamında Uzak Veri Tabanına Veri Eklemek',
          '7.3.10. Uzak Veri Tabanından Veri Silmek',
          '7.3.11. Uzak Veri Tabanında Veri Güncellemek',
          '7.3.12. Firestore Veri Tabanında Kurallarla Çalışmak'
        ],
        mode: 'java',
        theory: 'Birden fazla kullanıcının verilerini gerçek zamanlı paylaşması gerektiğinde **Uzak (Bulut) Veritabanları** kullanılır. **Firebase Firestore** gibi NoSQL bulut veritabanları verileri **Koleksiyon (Collection) → Belge (Document) → Alan (Field)** biçiminde **JSON** yapısıyla saklar. Uzak sunucudan gelen büyük listeler Android’de bellek dostu **`RecyclerView`** bileşeniyle görüntülenir ve erişim güvenliği **Firestore Güvenlik Kuralları (Security Rules)** + kimlik doğrulama ile sağlanır.',
        points: [
          '**JSON Veri Düzeni:** `{"ad": "Ada", "puan": 95}` gibi hafif anahtar–değer formatı mobil ağ trafiğini minimize eder.',
          '**`RecyclerView`:** Ekrandan kayan satır görünümlerini bellekten silip yeniden üretmek yerine `ViewHolder` ile geri dönüştürür (recycle).',
          '**Güvenlik Kuralları:** `allow read, write: if request.auth != null;` kuralı yalnızca giriş yapmış kullanıcılara erişim izni verir.'
        ],
        tip: 'Firestore’u "test modunda" (`allow read, write: if true;`) canlıya almak kritik bir güvenlik açığıdır; mutlaka kimlik doğrulama kuralı yaz!',
        example: 'public class MainActivity {\n  public static void main(String[] args) {\n    boolean authGecerli = true;\n    String koleksiyon = "ogrenciler";\n    if (authGecerli == true) {\n      System.out.println("[Firestore] Erişim Onaylandı: /" + koleksiyon);\n      System.out.println("JSON -> {\\"ad\\": \\"Deniz\\", \\"not\\": 95}");\n    } else {\n      System.out.println("[Firestore] 403 Yetkisiz Erişim");\n    }\n  }\n}',
        exampleOut: '[Firestore] Erişim Onaylandı: /ogrenciler\nJSON -> {"ad": "Deniz", "not": 95}',
        starter: 'public class MainActivity {\n  public static void main(String[] args) {\n    boolean girisYapti = true;\n    String belge = "duyuru_01";\n    // Yetki kontrolü yapıp Firestore belge senkronizasyon çıktısını yazdır\n  }\n}',
        solution: 'public class MainActivity {\n  public static void main(String[] args) {\n    boolean girisYapti = true;\n    String belge = "duyuru_01";\n    if (girisYapti == true) {\n      System.out.println("[Firestore] Belge Alındı: " + belge);\n      System.out.println("RecyclerView Güncellendi (JSON)");\n    } else {\n      System.out.println("[Firestore] Yetki Reddedildi");\n    }\n  }\n}',
        task: '`girisYapti == true` güvenlik kuralını kontrol ederek Firestore belge adını ve `RecyclerView` güncelleme mesajını yazdır.',
        hint: '`if (girisYapti == true)` bloğu içinde `belge` ve `RecyclerView` bilgisini yazdır.',
        check: { contains: ['if', 'girisyapti', 'recyclerview'], outContains: ['duyuru_01', 'recyclerview'] },
        eval: [
          {
            q: 'Android’de uzak veritabanından gelen yüzlerce kaydı `ViewHolder` deseniyle bellek dostu ve akıcı şekilde listelemek için hangi bileşen tercih edilir?',
            opts: ['RecyclerView', 'CheckBox', 'ProgressBar', 'Toast'],
            ans: 0,
            exp: '`RecyclerView`, ekrandan çıkan öğelerin görünümlerini yeniden kullanarak yüksek performans ve düşük bellek tüketimi sağlar.'
          },
          {
            q: 'Firebase Firestore veritabanında verilerin hiyerarşik organizasyon yapısı aşağıdakilerden hangisidir?',
            opts: ['Klasör → Sayfa → Paragraf', 'Koleksiyon (Collection) → Belge (Document) → Alan (Field)', 'HTML → CSS → JS', 'Satır → Piksel → Renk'],
            ans: 1,
            exp: 'Firestore NoSQL yapısında veriler koleksiyonlar altındaki JSON benzeri belgelerde alan-değer çiftleri olarak tutulur.'
          },
          {
            q: 'Firebase Firestore güvenlik kurallarında (Security Rules) `allow read, write: if request.auth != null;` kuralı ne sağlar?',
            opts: ['Herkesin şifresiz tüm veriyi silmesini', 'Yalnızca kimliği doğrulanmış (giriş yapmış) kullanıcıların okuma ve yazma yapabilmesini', 'Veritabanının tamamen kapatılmasını', 'Sadece çevrimdışı modda çalışmasını'],
            ans: 1,
            exp: '`request.auth != null` koşulu oturum açmamış yetkisiz istemcilerin uzak veritabanına erişimini sunucu düzeyinde engeller.'
          }
        ]
      },
      {
        unit: 'GELİŞMİŞ KOMUTLAR',
        kazanim: 'Yayın algılayıcılarıyla ilgili işlemleri yapar.',
        topics: [
          '8.1. YAYIN ALGILAYICILARLA ÇALIŞMAK',
          '8.1.1. BroadcastReceiver Sınıfı Oluşturmak',
          '8.1.2. Kodla Yayın Algılayıcıları Tetiklemek',
          '8.2. SMS VE İLETİ GÖNDERMEK',
          '8.2.1. SMS Okumak',
          '8.2.2. İleti Göndermek'
        ],
        mode: 'java',
        theory: '**Yayın Algılayıcılar (`BroadcastReceiver`)**, Android işletim sisteminin veya diğer uygulamaların yayınladığı sistem olaylarını (pil düşük, uçak modu değişti, ağ bağlantısı koptu, cihaz yeniden başladı) dinleyip tepki veren bileşenlerdir. `BroadcastReceiver` sınıfından türetilen alıcının **`onReceive(Context, Intent)`** metodu ilgili **`IntentFilter`** olayı gerçekleştiğinde otomatik tetiklenir. Modern Android sürümlerinde pil verimliliği için birçok örtülü sistem yayını yalnızca çalışma zamanında (`registerReceiver`) dinamik olarak kaydedilir ve Activity kapanırken bellek sızıntısını önlemek için `unregisterReceiver()` ile serbest bırakılır.',
        points: [
          '**`onReceive()` metodu:** Yayın yakalandığında çalışır; ana iş parçacığında (UI Thread) çalıştığı için birkaç saniyeden uzun ağır işler yapılmamalıdır.',
          '**Statik vs Dinamik kayıt:** `AndroidManifest.xml` üzerinden statik veya kod içinde `registerReceiver()` / `unregisterReceiver()` ile dinamik kayıt yapılır.',
          '**Android 13/14 Güvenliği:** Dinamik kayıt sırasında dış uygulamalara açık olup olmadığını belirten `RECEIVER_EXPORTED` veya `RECEIVER_NOT_EXPORTED` bayrağı bildirilir.',
          '**Özel yayınlar:** Uygulama içi modüller arası haberleşmede yalnızca kendi uygulamasına özel `setPackage()` sınırlı yayınlar gönderilebilir.'
        ],
        tip: 'Dinamik olarak `registerReceiver()` ile kaydettiğin bir `BroadcastReceiver`’ı Activity kapanırken `unregisterReceiver()` ile mutlaka serbest bırak; yoksa bellek sızıntısı (memory leak) oluşur!',
        example: 'public class MainActivity {\n  public static void main(String[] args) {\n    String olay = "ACTION_BATTERY_LOW";\n    if (olay == "ACTION_BATTERY_LOW") {\n      System.out.println("[BroadcastReceiver.onReceive] Düşük Pil Algılandı -> Senkronizasyon duraklatıldı.");\n    } else {\n      System.out.println("[BroadcastReceiver] Sistem olayı: " + olay);\n    }\n  }\n}',
        exampleOut: '[BroadcastReceiver.onReceive] Düşük Pil Algılandı -> Senkronizasyon duraklatıldı.',
        starter: 'public class MainActivity {\n  public static void main(String[] args) {\n    String olay = "ACTION_AIRPLANE_MODE_CHANGED";\n    // olay kontrolü ile onReceive tepkisini yazdır\n  }\n}',
        solution: 'public class MainActivity {\n  public static void main(String[] args) {\n    String olay = "ACTION_AIRPLANE_MODE_CHANGED";\n    if (olay == "ACTION_AIRPLANE_MODE_CHANGED") {\n      System.out.println("[onReceive] Uçak modu değişti -> Çevrimdışı moda geçildi.");\n    } else {\n      System.out.println("[onReceive] Diğer olay: " + olay);\n    }\n  }\n}',
        task: '`olay == "ACTION_AIRPLANE_MODE_CHANGED"` durumunu yakalayıp `[onReceive]` ile çevrimdışı moda geçildiğini yazdır.',
        hint: '`if (olay == "ACTION_AIRPLANE_MODE_CHANGED")` bloğunda `onReceive` mesajını yazdır.',
        check: { contains: ['if', 'onreceive', 'system.out.println'], outContains: ['onreceive', 'uçak modu'] },
        eval: [
          {
            q: 'Android’de pil seviyesinin düşmesi veya ağ bağlantısının değişmesi gibi sistem yayınlarını yakalamak için hangi bileşen kullanılır?',
            opts: ['BroadcastReceiver', 'TextView', 'SharedPreferences', 'LinearLayout'],
            ans: 0,
            exp: '`BroadcastReceiver` sistem veya uygulama yayınlarını dinleyip `onReceive()` metoduyla tepki verir.'
          },
          {
            q: 'Bir `BroadcastReceiver` dinlediği olay gerçekleştiğinde Android sistemi hangi metodu otomatik çağırır?',
            opts: ['onCreate()', 'onReceive()', 'onClick()', 'onDraw()'],
            ans: 1,
            exp: 'Yayın yakalandığında `onReceive(Context context, Intent intent)` metodu tetiklenir.'
          },
          {
            q: 'Kod içinde `registerReceiver()` ile dinamik olarak kaydedilen bir `BroadcastReceiver` bileşenini Activity kapanırken `unregisterReceiver()` ile serbest bırakmazsak hangi sorun oluşur?',
            opts: ['Bellek sızıntısı (Memory Leak) ve beklenmedik çökme riski', 'Uygulamanın rengi değişir', 'Veritabanı şifrelenir', 'APK boyutu sıfırlanır'],
            ans: 0,
            exp: 'Kaydı silinmeyen alıcı, yok edilmiş Activity referansını bellekte tutarak bellek sızıntısına (memory leak) neden olur.'
          }
        ]
      },
      {
        unit: 'GELİŞMİŞ KOMUTLAR',
        kazanim: 'Sms ve ileti ile ilgili işlemleri yapar.',
        topics: [
          '8.1. YAYIN ALGILAYICILARLA ÇALIŞMAK',
          '8.1.1. BroadcastReceiver Sınıfı Oluşturmak',
          '8.1.2. Kodla Yayın Algılayıcıları Tetiklemek',
          '8.2. SMS VE İLETİ GÖNDERMEK',
          '8.2.1. SMS Okumak',
          '8.2.2. İleti Göndermek'
        ],
        mode: 'java',
        theory: 'Android uygulamalarında SMS ve ileti gönderimi başlıca iki yöntemle yapılır: kullanıcıyı cihazın varsayılan mesaj uygulamasına yönlendiren **Intent (`ACTION_SENDTO`, `smsto:`)** yöntemi (tehlikeli izin gerektirmez ve Google Play politikalarına en uygun yoldur) veya doğrudan arka planda gönderim yapan **`SmsManager`** sınıfı (`SEND_SMS` çalışma zamanı izni gerektirir). Gelen doğrulama kodlarını (OTP) güvenli okumak için ise geniş `READ_SMS` izni yerine modern **SMS Retriever API** tercih edilir.',
        points: [
          '**İzin güvenliği:** `SEND_SMS` ve `READ_SMS` yüksek hassasiyetli izinlerdir; zorunlu değilse kullanıcı onaylı `smsto:` Intent’i seçilmelidir.',
          '**Karakter sınırı:** Standart GSM SMS’i 160 karakterdir (Türkçe/Unicode karakterlerde 70); aşan iletiler `divideMessage()` ile parçalara ayrılır.',
          '**Girdi doğrulama:** Gönderim öncesinde alıcı telefon numarasının biçimi ve mesaj metninin boş olmadığı mutlaka doğrulanmalıdır.',
          '**İleti durumu izleme:** `SmsManager` ile gönderilen mesajların iletim raporları `PendingIntent` aracılığıyla takip edilebilir.'
        ],
        tip: 'Google Play politikaları gereksiz `SEND_SMS` / `READ_SMS` izni isteyen uygulamaları reddedebilir; basit mesaj gönderiminde daima `ACTION_SENDTO` Intent’i kullan.',
        example: 'public class MainActivity {\n  public static void main(String[] args) {\n    String numara = "05551234567";\n    String mesaj = "Toplantı 14.00\'te başlayacaktır.";\n    if (numara != "" && mesaj != "") {\n      System.out.println("[SMS] Alıcı: " + numara);\n      System.out.println("[SMS] Gönderildi: " + mesaj);\n    } else {\n      System.out.println("Hata: Numara veya mesaj boş!");\n    }\n  }\n}',
        exampleOut: "[SMS] Alıcı: 05551234567\n[SMS] Gönderildi: Toplantı 14.00'te başlayacaktır.",
        starter: 'public class MainActivity {\n  public static void main(String[] args) {\n    String numara = "05001112233";\n    String mesaj = "Ödev teslimi bugün.";\n    boolean izinVar = true;\n    // Numara, mesaj ve izinVar kontrolüyle SMS gönderim çıktısını yazdır\n  }\n}',
        solution: 'public class MainActivity {\n  public static void main(String[] args) {\n    String numara = "05001112233";\n    String mesaj = "Ödev teslimi bugün.";\n    boolean izinVar = true;\n    if (izinVar == true && numara != "" && mesaj != "") {\n      System.out.println("[SmsManager] Gönderildi -> " + numara + " : " + mesaj);\n    } else {\n      System.out.println("[SmsManager] Gönderim başarısız!");\n    }\n  }\n}',
        task: '`izinVar`, `numara` ve `mesaj` alanlarının tamamını doğrulayarak `[SmsManager]` gönderim çıktısını yazdır.',
        hint: '`if (izinVar == true && numara != "" && mesaj != "")` koşulunu yaz.',
        check: { contains: ['if', '&&', 'izinvar', 'system.out.println'], outContains: ['05001112233', 'gönderildi'] },
        eval: [
          {
            q: 'Ek `SEND_SMS` iznine ihtiyaç duymadan kullanıcıyı cihazın varsayılan mesaj uygulamasına yönlendiren en güvenli yöntem hangisidir?',
            opts: ['ACTION_SENDTO ve smsto: URI ile Intent kullanmak', 'AndroidManifest dosyasını silmek', 'SQLite tablosuna yazmak', 'ProgressBar eklemek'],
            ans: 0,
            exp: '`Intent.ACTION_SENDTO` ile `smsto:` kullanmak tehlikeli SMS izni gerektirmeden kullanıcının onayıyla mesaj göndermeyi sağlar.'
          },
          {
            q: 'Doğrudan kod üzerinden SMS göndermek gerektiğinde kullanılan Android sınıfı hangisidir?',
            opts: ['SmsManager', 'LayoutInflater', 'ColorDialog', 'ViewModel'],
            ans: 0,
            exp: '`SmsManager.getDefault().sendTextMessage(...)` doğrudan SMS gönderim işlemlerini yönetir.'
          }
        ]
      },
      {
        unit: 'GELİŞMİŞ KOMUTLAR',
        kazanim: 'Bildirimlerle ilgili temel işlemleri yapar.',
        topics: [
          '8.3. BİLDİRİMLERLE ÇALIŞMAK',
          '8.3.1. Bildirimlerden Veri Almak',
          '8.4. BAŞKA UYGULAMALARLA ETKİLEŞİM KURMAK',
          '8.4.1. Paylaş Butonuyla Diğer Uygulamalardan Veri Almak',
          '8.4.2. BroadcastReceiver Kullanarak Uygulamaların Arasında Haberleşmek'
        ],
        mode: 'html',
        theory: '**Bildirimler (Notifications)**, uygulama arka plandayken bile kullanıcıya önemli hatırlatma, mesaj veya durum güncellemesi iletir. Android 8.0 (API 26) ve sonrasında her bildirim bir **Bildirim Kanalına (`NotificationChannel`)** bağlanmak zorundadır; **Android 13 (API 33+)** sürümlerinde ise kullanıcıdan ayrıca çalışma zamanında **`POST_NOTIFICATIONS`** izni alınması şarttır. Kullanıcı bildirime dokunduğunda hedef ekranı güvenli biçimde açmak ve veri aktarmak için **`PendingIntent`** kullanılır; Android 12 (API 31+) güvenlik standardı gereği **`PendingIntent.FLAG_IMMUTABLE`** bayrağı zorunlu olarak belirtilir.',
        points: [
          '**`NotificationChannel` (Android 8.0+):** Bildirimlerin önem düzeyi (`IMPORTANCE_HIGH/DEFAULT`), ses ve titreşim ayarlarını kategori bazlı yönetir.',
          '**`POST_NOTIFICATIONS` İzni (Android 13+):** Manifest bildirimi yanında çalışma zamanında kullanıcı onayı alınmadan bildirim gösterilemez.',
          '**`PendingIntent.FLAG_IMMUTABLE`:** Android 12+ sürümlerinde dış uygulamaların bildirim içindeki `Intent`’i değiştirmesini önleyen zorunlu güvenlik bayrağıdır.',
          '**`NotificationCompat.Builder`:** Küçük simge (`setSmallIcon`), başlık (`setContentTitle`), içerik (`setContentText`), otomatik kapanma (`setAutoCancel(true)`) ve aksiyon düğmelerini yapılandırır.'
        ],
        tip: 'Android 8.0 ve üzeri cihazlarda `NotificationChannel` oluşturulmadan gönderilen bildirimler ekranda hiç görünmez!',
        example: '<div style="max-width:320px;margin:0 auto;background:#0f172a;color:#f8fafc;border-radius:14px;padding:12px;box-shadow:0 8px 20px rgba(0,0,0,.2)">\n  <div style="display:flex;justify-content:space-between;font-size:12px;color:#94a3b8"><span>🔔 Okul Asistanı • Kanal: Ders</span><span>Şimdi</span></div>\n  <strong style="display:block;margin-top:6px;color:#5eead4">Yeni Ödev Bildirimi</strong>\n  <p style="margin:4px 0 10px;font-size:13px">Mobil Uygulamalar projesi teslim tarihi yarın.</p>\n  <div style="display:flex;gap:8px"><button style="background:#0f766e;color:#fff;border:0;padding:5px 10px;border-radius:6px">Aç (PendingIntent)</button><button style="background:#334155;color:#fff;border:0;padding:5px 10px;border-radius:6px">Ertele</button></div>\n</div>',
        exampleOut: 'Bildirim kanalı, başlık, içerik ve aksiyon düğmeli Android bildirim kartı önizlemesi.',
        starter: '<div style="max-width:320px;margin:0 auto;background:#0f172a;color:#fff;border-radius:14px;padding:12px">\n  <small>🔔 Uygulama Bildirimi</small>\n  <h4>...</h4>\n  <p>...</p>\n  <!-- Aksiyon butonu ekle -->\n</div>',
        solution: '<div style="max-width:320px;margin:0 auto;background:#0f172a;color:#f8fafc;border-radius:14px;padding:14px">\n  <div style="font-size:12px;color:#94a3b8">🔔 Bilişim Kulübü • NotificationChannel</div>\n  <h4 style="margin:6px 0 4px;color:#5eead4">Sınav Hatırlatması</h4>\n  <p style="margin:0 0 10px;font-size:13px">Yarın 10.00’da Mobil Uygulama sınavı başlıyor.</p>\n  <button type="button" style="background:#0f766e;color:#fff;border:0;padding:6px 12px;border-radius:6px">Detayı Gör</button>\n</div>',
        task: 'Bildirim kartına kanal bilgisi, `<h4>` başlık, `<p>` açıklama metni ve en az bir `<button>` aksiyon düğmesi ekle.',
        hint: 'Kart içine `<h4>`, `<p>` ve `<button>` elemanlarını yerleştir.',
        check: { contains: ['<h4', '<p', '<button'] },
        eval: [
          {
            q: 'Android 8.0 (API 26) ve üzeri sürümlerde bildirimlerin gösterilebilmesi için mutlaka oluşturulması gereken yapı hangisidir?',
            opts: ['NotificationChannel', 'LinearLayout', 'ArrayAdapter', 'SQLiteOpenHelper'],
            ans: 0,
            exp: 'API 26 ve sonrasında her bildirim bir `NotificationChannel` kimliğine bağlanmalıdır.'
          },
          {
            q: 'Kullanıcı bir bildirime dokunduğunda uygulamanın belirli bir ekranını açmasını sağlayan mekanizma hangisidir?',
            opts: ['PendingIntent', 'ProgressBar', 'CheckBox', 'EditText'],
            ans: 0,
            exp: '`PendingIntent`, sistem bildirim yöneticisine uygulamamız adına sonradan bir `Intent` çalıştırma yetkisi verir.'
          },
          {
            q: 'Android 12+ güvenlik standardına göre `PendingIntent` oluştururken dış müdahaleyi engellemek için belirtilen bayrak ve Android 13+ bildirim izni hangileridir?',
            opts: ['FLAG_IMMUTABLE ve POST_NOTIFICATIONS', 'FLAG_PUBLIC ve INTERNET', 'FLAG_DELETE ve CAMERA', 'FLAG_OPEN ve VIBRATE'],
            ans: 0,
            exp: 'Android 12 ve sonrasında `PendingIntent.FLAG_IMMUTABLE` (veya gerekliyse `FLAG_MUTABLE`) zorunludur; Android 13+ ise `POST_NOTIFICATIONS` çalışma zamanı izni ister.'
          }
        ]
      },
      {
        unit: 'GELİŞMİŞ KOMUTLAR',
        kazanim: 'Farklı uygulamalar ile etkileşime geçen uygulama tasarlar.',
        topics: [
          '8.3. BİLDİRİMLERLE ÇALIŞMAK',
          '8.3.1. Bildirimlerden Veri Almak',
          '8.4. BAŞKA UYGULAMALARLA ETKİLEŞİM KURMAK',
          '8.4.1. Paylaş Butonuyla Diğer Uygulamalardan Veri Almak',
          '8.4.2. BroadcastReceiver Kullanarak Uygulamaların Arasında Haberleşmek'
        ],
        mode: 'java',
        theory: 'Android uygulamaları güvenlik gereği izole alanlarda (sandbox) çalışır; ancak **Örtülü Intent (`Implicit Intent`)** mekanizmasıyla diğer uygulamalarla kontrollü biçimde veri paylaşabilir. Örneğin `Intent.ACTION_SEND` ile bir metin, bağlantı veya görseli e-posta, mesajlaşma ya da not uygulamasına gönderebilir; `AndroidManifest.xml` içine `<intent-filter>` ekleyerek kendi uygulamamızın da sistemin Paylaş menüsünde hedef olarak görünmesini ve gelen verileri (`getIntent().getStringExtra(Intent.EXTRA_TEXT)`) yakalamasını sağlayabiliriz.',
        points: [
          '**Açık vs Örtülü Intent:** Açık Intent hedef sınıfı doğrudan belirtir; Örtülü Intent ise eylemi (`ACTION_SEND`, `ACTION_VIEW`) bildirir ve Android uygun uygulamaları listeler.',
          '**`Intent.createChooser()`:** Kullanıcının her seferinde paylaşım yapacağı uygulamayı özgürce seçmesini sağlayan sistem penceresini açar.',
          '**MIME Tipi & Ekstra Veri:** Veri türü `setType("text/plain")` veya `"image/*"` ile belirtilir; içerik `Intent.EXTRA_TEXT` / `EXTRA_STREAM` ile taşınır.',
          '**Güvenli dosya paylaşımı:** Başka uygulamalara dosya URI’si paylaşırken `file://` yerine güvenli `FileProvider` (`content://`) kullanılır.'
        ],
        tip: 'Başka bir uygulamaya veri gönderirken `intent.resolveActivity()` kontrolü yapmak, cihazda o eylemi karşılayacak uygulama yoksa çökmeyi önler.',
        example: 'public class MainActivity {\n  public static void main(String[] args) {\n    String action = "ACTION_SEND";\n    String mimeType = "text/plain";\n    String paylasilan = "LittleCode ile Mobil Geliştirme!";\n    System.out.println("[Implicit Intent] Action: " + action);\n    System.out.println("MIME: " + mimeType + " | Veri: " + paylasilan);\n  }\n}',
        exampleOut: '[Implicit Intent] Action: ACTION_SEND\nMIME: text/plain | Veri: LittleCode ile Mobil Geliştirme!',
        starter: 'public class MainActivity {\n  public static void main(String[] args) {\n    String action = "ACTION_SEND";\n    String metin = "Proje sunum linki paylaşıldı";\n    // action == "ACTION_SEND" ise paylaşım çıktısını yazdır\n  }\n}',
        solution: 'public class MainActivity {\n  public static void main(String[] args) {\n    String action = "ACTION_SEND";\n    String mime = "text/plain";\n    String metin = "Proje sunum linki paylaşıldı";\n    if (action == "ACTION_SEND") {\n      System.out.println("[Paylaşım Chooser] Tip: " + mime);\n      System.out.println("Aktarılan Veri: " + metin);\n    }\n  }\n}',
        task: '`action == "ACTION_SEND"` koşulunu kontrol edip MIME tipini (`text/plain`) ve paylaşılan metni yazdır.',
        hint: '`if (action == "ACTION_SEND")` bloğunda `mime` ve `metin` değişkenlerini yazdır.',
        check: { contains: ['action_send', 'text/plain', 'system.out.println'], outContains: ['text/plain', 'paylaşıldı'] },
        eval: [
          {
            q: 'Kullanıcının bir metni veya fotoğrafı cihazdaki diğer yüklü uygulamalarla paylaşmasını sağlayan standart Intent eylemi hangisidir?',
            opts: ['Intent.ACTION_SEND', 'Intent.ACTION_DELETE', 'Intent.ACTION_SHUTDOWN', 'Intent.ACTION_CLOSE'],
            ans: 0,
            exp: '`Intent.ACTION_SEND` ve `Intent.createChooser()` Android’in standart paylaşım penceresini açar.'
          },
          {
            q: 'Kendi uygulamamızın başka uygulamalardan paylaşılan metinleri kabul edebilmesi için `AndroidManifest.xml` içine ne eklenmelidir?',
            opts: ['<intent-filter>', '<table-row>', '<css-style>', '<sql-query>'],
            ans: 0,
            exp: '`<intent-filter>` uygulamanın hangi eylem (`ACTION_SEND`) ve veri tiplerini (`text/plain`) karşılayabildiğini sisteme bildirir.'
          }
        ]
      },
      {
        unit: 'GELİŞMİŞ KOMUTLAR',
        kazanim: 'Servislerle ilgili temel işlemleri yapar.',
        topics: [
          '8.5. SERVİSLERLE ÇALIŞMAK',
          '8.5.1. Arka Plan Servislerle Çalışmak',
          '8.5.2. Ön Plan Servislerle Çalışmak',
          '8.5.3. Sticky Servislerle Çalışmak',
          '8.5.4. Bound Servislerle Çalışmak',
          '8.5.5. IntentServislerle Çalışmak'
        ],
        mode: 'java',
        theory: '**Servisler (`Service`)**, kullanıcı arayüzü (UI) olmadan arka planda uzun süren işlemleri (müzik oynatma, navigasyon, ses kaydı, dosya indirme) yürüten Android bileşenleridir. Kullanıcının farkında olduğu kesintisiz görevler için durum çubuğunda kalıcı bildirimle çalışan **Ön Plan Servisi (`Foreground Service`)**, bir Activity ile doğrudan metod alışverişi kuran **Bağlı Servis (`Bound Service`)** ve sistem tarafından durdurulursa kaynak açılınca yeniden başlayan **`START_STICKY`** davranışları temel servis modelleridir; eski `IntentService` yerine günümüzde **WorkManager** veya arka plan iş parçacıkları önerilir.',
        points: [
          '**Ön Plan Servisi (Foreground Service):** Kalıcı bildirimle çalışır; Android 14+ sürümlerinde manifestte `foregroundServiceType` (ör. `mediaPlayback`, `location`) belirtilmesi zorunludur.',
          '**Bağlı Servis (`bindService`):** `IBinder` arayüzüyle Activity’nin servis metotlarını doğrudan çağırıp anlık durum almasını sağlar.',
          '**`START_STICKY` vs `START_NOT_STICKY`:** `START_STICKY` sistem servisi bellek nedeniyle sonlandırdığında yeniden başlatır; `START_NOT_STICKY` yeniden başlatmaz.',
          '**Ana İş Parçacığı (Main Thread) kuralı:** Servisler varsayılan olarak UI Thread’de çalıştığından uzun işlemler mutlaka ayrı `Executor`/`Thread` üzerinde yürütülmelidir.'
        ],
        tip: 'Servisler varsayılan olarak ana iş parçacığında (Main Thread) çalışır; ağır indirme veya hesaplama işlemlerini mutlaka ayrı bir iş parçacığına (Thread/Executor) taşı!',
        example: 'public class MainActivity {\n  public static void main(String[] args) {\n    String servisTur = "ForegroundService";\n    boolean kaliciBildirim = true;\n    if (servisTur == "ForegroundService" && kaliciBildirim == true) {\n      System.out.println("[Service] Müzik Oynatıcı Servisi Başladı (START_STICKY)");\n    } else {\n      System.out.println("[Service] Ön plan servisi için bildirim zorunludur!");\n    }\n  }\n}',
        exampleOut: '[Service] Müzik Oynatıcı Servisi Başladı (START_STICKY)',
        starter: 'public class MainActivity {\n  public static void main(String[] args) {\n    String mod = "START_STICKY";\n    boolean bildirimAktif = true;\n    // bildirimAktif kontrolü yaparak servis başlatma bilgisini yazdır\n  }\n}',
        solution: 'public class MainActivity {\n  public static void main(String[] args) {\n    String mod = "START_STICKY";\n    boolean bildirimAktif = true;\n    if (bildirimAktif == true) {\n      System.out.println("[ForegroundService] Başlatıldı -> Mod: " + mod);\n    } else {\n      System.out.println("Bildirim olmadan ön plan servisi başlatılamaz.");\n    }\n  }\n}',
        task: '`bildirimAktif == true` kontrolüyle `[ForegroundService]` başlatma çıktısını ve `START_STICKY` mod bilgisini yazdır.',
        hint: '`if (bildirimAktif == true)` içinde `ForegroundService` ve `mod` değerini yazdır.',
        check: { contains: ['if', 'bildirimaktif', 'system.out.println'], outContains: ['foregroundservice', 'start_sticky'] },
        eval: [
          {
            q: 'Müzik çalma veya adım sayma gibi kullanıcının farkında olduğu kesintisiz görevler için durum çubuğunda kalıcı bildirimle çalışan servis türü hangisidir?',
            opts: ['Ön Plan Servisi (Foreground Service)', 'Toast Mesajı', 'CheckBox', 'XML Şablonu'],
            ans: 0,
            exp: 'Foreground Service kullanıcıya görünür bir bildirim sunarak Android’in pil optimizasyonu nedeniyle servisi sonlandırmasını engeller.'
          },
          {
            q: 'Sistem bellek yetersizliği nedeniyle servisi sonlandırdıktan sonra kaynak uygun hale gelince servisi yeniden başlatan dönüş sabiti hangisidir?',
            opts: ['START_STICKY', 'STOP_ALWAYS', 'PAUSE_ONLY', 'NULL_SERVICE'],
            ans: 0,
            exp: '`START_STICKY`, servis beklenmedik şekilde kapatıldığında sistemin onu yeniden oluşturmasını sağlar.'
          }
        ]
      },
      {
        unit: 'GELİŞMİŞ KOMUTLAR',
        kazanim: 'Workmanager ile zamanlanmış görev işlemlerini yapar.',
        topics: [
          '8.6. WORKMANAGERLE ÇALIŞMAK',
          '8.6.1. Kısıtlamaları Tanımlamak',
          '8.6.2. Görevi Gecikmeli Başlatmak',
          '8.6.3. Zincirleme Çalışmak',
          '8.6.4. Görevleri İzlemek',
          '8.6.5. Görevlere Dışarıdan Veri Göndermek'
        ],
        mode: 'java',
        theory: '**WorkManager**, Android Jetpack’in güvenilir, pil dostu ve **garantili arka plan görev zamanlama** kütüphanesidir. Uygulama kapansa veya telefon yeniden başlasa bile tanımlanan `Worker` görevlerinin çalıştırılmasını garanti eder. **Kısıtlamalar (`Constraints`)** ile görevin yalnızca Wi-Fi bağlıyken veya cihaz şarjdayken çalışması sağlanabilir; tek seferlik (`OneTimeWorkRequest`) veya periyodik (`PeriodicWorkRequest`) görevler **zincirlenebilir (`beginWith().then()`)** ve `Data` nesnesiyle giriş/çıkış verisi taşınabilir.',
        points: [
          '**Kısıtlamalar (`Constraints`):** `NetworkType.UNMETERED` (Wi-Fi), `setRequiresCharging(true)` (şarjda) pil ve mobil veri tasarrufu sağlar.',
          '**Zincirleme (Chaining):** Örneğin "Fotoğrafı sıkıştır → Buluta yükle → Bildirim gönder" sırasıyla çalıştırılabilir.',
          '**Veri aktarımı & İzleme:** `Data` sınıfıyla giriş parametresi verilir, `WorkInfo` ile durum (`ENQUEUED`, `RUNNING`, `SUCCEEDED`) izlenir.'
        ],
        tip: 'Periyodik WorkManager görevlerinde minimum tekrar aralığı Android tarafından pil koruması için **15 dakika** olarak sınırlandırılmıştır.',
        example: 'public class MainActivity {\n  public static void main(String[] args) {\n    boolean wifiBagli = true;\n    boolean sarjda = true;\n    if (wifiBagli == true && sarjda == true) {\n      System.out.println("[WorkManager] Kısıtlamalar sağlandı -> Bulut yedekleme SUCCEEDED");\n    } else {\n      System.out.println("[WorkManager] Görev kuyrukta bekliyor (ENQUEUED)");\n    }\n  }\n}',
        exampleOut: '[WorkManager] Kısıtlamalar sağlandı -> Bulut yedekleme SUCCEEDED',
        starter: 'public class MainActivity {\n  public static void main(String[] args) {\n    boolean wifi = true;\n    int pil = 65;\n    // wifi == true ve pil >= 30 ise WorkManager görevini çalıştır\n  }\n}',
        solution: 'public class MainActivity {\n  public static void main(String[] args) {\n    boolean wifi = true;\n    int pil = 65;\n    if (wifi == true && pil >= 30) {\n      System.out.println("[WorkManager] Görev Başarılı (SUCCEEDED) - Pil %" + pil);\n    } else {\n      System.out.println("[WorkManager] Beklemede (ENQUEUED)");\n    }\n  }\n}',
        task: '`wifi == true && pil >= 30` kısıtlamalarını denetleyerek `[WorkManager]` görev durumunu `"SUCCEEDED"` olarak yazdır.',
        hint: '`if (wifi == true && pil >= 30)` koşuluyla `SUCCEEDED` çıktısını üret.',
        check: { contains: ['if', '&&', 'pil >= 30'], outContains: ['workmanager', 'succeeded'] },
        eval: [
          {
            q: 'Uygulama kapansa veya cihaz yeniden başlasa bile ertelenebilir arka plan görevlerinin çalışmasını garanti eden Android Jetpack bileşeni hangisidir?',
            opts: ['WorkManager', 'TextView', 'Toast', 'Paint'],
            ans: 0,
            exp: 'WorkManager görevleri iç veritabanında saklayarak cihaz yeniden başlasa bile kısıtlamalar sağlandığında yürütür.'
          },
          {
            q: 'WorkManager’da bir yedekleme görevinin yalnızca Wi-Fi ağına bağlıyken ve cihaz şarjdayken çalışması hangi özellik ile tanımlanır?',
            opts: ['Constraints (Kısıtlamalar)', 'LayoutParams', 'FontStyle', 'ColorFilter'],
            ans: 0,
            exp: '`Constraints.Builder()` ile ağ türü, şarj durumu ve depolama alanı gibi çalışma koşulları tanımlanır.'
          },
          {
            q: 'Android WorkManager’da periyodik bir görevin (`PeriodicWorkRequest`) pil sağlığını korumak amacıyla izin verilen en kısa tekrar aralığı nedir?',
            opts: ['10 saniye', '1 dakika', '15 dakika', '24 saat'],
            ans: 2,
            exp: 'Android pil optimizasyonu gereği `PeriodicWorkRequest` için minimum tekrar aralığı 15 dakikadır.'
          }
        ]
      },
      {
        unit: 'GELİŞMİŞ KOMUTLAR',
        kazanim: 'Sensörleri kullanarak uygulama geliştirme işlemini yapar.',
        topics: [
          '8.7. SENSÖRLERLE ÇALIŞMAK',
          '8.7.1. Tüm Sensörlere Erişmek',
          '8.7.2. Sensör Olaylarıyla Çalışmak'
        ],
        mode: 'java',
        theory: 'Akıllı telefonlar hareket (**İvmeölçer / Accelerometer**, **Jiroskop**, **Adım Sayar**), ortam (**Işık Sensörü / Lux**, **Barometre**) ve yönelim (**Manyetometre / Pusula**, **Yakınlık Sensörü**) verilerini ölçen donanım sensörleri barındırır. Android’de cihazdaki tüm sensörlere **`SensorManager`** sistem servisiyle erişilir; sensör değişimleri ise **`SensorEventListener`** arayüzünün `onSensorChanged(SensorEvent event)` ve `onAccuracyChanged()` metotlarıyla gerçek zamanlı okunur.',
        points: [
          '**`SensorManager`:** `getSensorList(Sensor.TYPE_ALL)` mevcut sensörleri listeler; `getDefaultSensor(Sensor.TYPE_LIGHT)` belirli sensörün varlığını denetler (`null` kontrolü yapılmalıdır).',
          '**Pil optimizasyonu:** Dinleyici `onResume()` içinde `registerListener()` ile açılır, kullanıcı ekrandan ayrıldığında `onPause()` içinde `unregisterListener()` ile mutlaka kapatılır.',
          '**Üç eksenli veriler:** İvmeölçer `event.values[0]` (X), `values[1]` (Y) ve `values[2]` (Z) eksenlerindeki m/s² ivme bileşenlerini döndürür.',
          '**Örnekleme hızı:** `SENSOR_DELAY_UI` veya `SENSOR_DELAY_NORMAL` gibi uygun hız seçimi gereksiz CPU ve batarya tüketimini azaltır.'
        ],
        tip: 'Sensör dinlemeyi `onPause()` içinde kapatmazsan uygulama arka plandayken bile sensör çalışır ve telefonun pilini hızla tüketir!',
        example: 'public class MainActivity {\n  public static void main(String[] args) {\n    double lux = 18.5;\n    System.out.println("[SensorEvent] Ortam Işığı: " + lux + " lux");\n    if (lux < 30) {\n      System.out.println("Otomatik Koyu Tema Etkinleştirildi");\n    } else {\n      System.out.println("Açık Tema Korundu");\n    }\n  }\n}',
        exampleOut: '[SensorEvent] Ortam Işığı: 18.5 lux\nOtomatik Koyu Tema Etkinleştirildi',
        starter: 'public class MainActivity {\n  public static void main(String[] args) {\n    double ivmeX = 14.2;\n    // ivmeX > 12 ise "Sallama Algılandı" mesajını yazdır\n  }\n}',
        solution: 'public class MainActivity {\n  public static void main(String[] args) {\n    double ivmeX = 14.2;\n    System.out.println("[Accelerometer] X=" + ivmeX);\n    if (ivmeX > 12) {\n      System.out.println("Sallama Algılandı -> Ekran Yenilendi");\n    } else {\n      System.out.println("Cihaz Sabit");\n    }\n  }\n}',
        task: '`ivmeX > 12` eşik kontrolüyle ivmeölçer sallama olayını yakalayıp `"Sallama Algılandı"` çıktısını yazdır.',
        hint: '`if (ivmeX > 12)` bloğu içinde `Sallama Algılandı` mesajını yazdır.',
        check: { contains: ['if', 'ivmex > 12', 'system.out.println'], outContains: ['sallama algılandı'] },
        eval: [
          {
            q: 'Android’de cihaz üzerindeki sensörlere erişmek ve dinleyici kaydetmek için kullanılan sistem servisi hangisidir?',
            opts: ['SensorManager', 'PackageManager', 'WindowManager', 'PrintManager'],
            ans: 0,
            exp: '`SensorManager`, cihazdaki tüm donanım sensörlerini listeler ve `SensorEventListener` kayıtlarını yönetir.'
          },
          {
            q: 'Pil tüketimini önlemek için bir sensör dinleyicisi (`unregisterListener`) hangi yaşam döngüsü metodunda kapatılmalıdır?',
            opts: ['onCreate()', 'onStart()', 'onPause()', 'onResume()'],
            ans: 2,
            exp: 'Sensör dinleme `onResume()` içinde başlatılır, kullanıcı ekrandan ayrıldığında `onPause()` içinde durdurulur.'
          }
        ]
      },
      {
        unit: 'UYGULAMA PAYLAŞIMI',
        kazanim: 'Uygulamayı güvenli hale getirerek paketleme işlemlerini yapar.',
        topics: [
          '9. UYGULAMA YAYIMLAMA',
          '9.1. UYGULAMA MARKET GELİŞTİRİCİ AYARLARI'
        ],
        mode: 'java',
        theory: 'Geliştirmesi ve testleri tamamlanan bir Android uygulaması mağazaya yüklenmeden önce **Release** derleme türünde paketlenir, **R8 / ProGuard** (`minifyEnabled true`) ile kullanılmayan kodlar temizlenip tersine mühendisliğe karşı karmaşıklaştırılır (obfuscation) ve geliştiriciye özel dijital **Keystore (`.jks` / `.keystore`)** anahtarıyla imzalanır. Google Play günümüzde klasik `.apk` yerine her cihaza yalnızca kendi mimarisine uygun kaynakları indiren **Android App Bundle (`.aab`)** biçimini ve **Play App Signing** güvenliğini zorunlu tutar.',
        points: [
          '**Dijital İmzalama (Keystore):** `.jks` anahtar dosyası ve parolası çevrimdışı güvenli yedekte tutulmalıdır; asla herkese açık kaynak kod deposuna yüklenmez.',
          '**R8 / ProGuard Optimizasyonu:** `minifyEnabled true` ve `shrinkResources true` uygulama boyutunu küçültür ve kaynak kod analizini zorlaştırır.',
          '**Sürümleme:** Her yeni yayında `versionCode` (tam sayı) mutlaka artırılır; `versionName` (`"1.2.0"`) mağazada kullanıcıya görünen sürümdür.',
          '**AAB vs APK:** `.aab` formatı Google Play’in her telefon için en küçük ve optimize edilmiş kurulum paketini dinamik üretmesini sağlar.'
        ],
        tip: 'Keystore dosyanı ve parolanı asla herkese açık GitHub deposuna yükleme; güvenli ve çevrimdışı bir yedekte sakla!',
        example: 'public class MainActivity {\n  public static void main(String[] args) {\n    int versionCode = 2;\n    String versionName = "1.1.0";\n    boolean imzali = true;\n    String format = "AAB";\n    if (imzali == true && format == "AAB") {\n      System.out.println("Paket Hazır: app-release.aab (v" + versionName + " / kod:" + versionCode + ")");\n    }\n  }\n}',
        exampleOut: 'Paket Hazır: app-release.aab (v1.1.0 / kod:2)',
        starter: 'public class MainActivity {\n  public static void main(String[] args) {\n    int versionCode = 3;\n    boolean r8Aktif = true;\n    boolean keystoreImzali = true;\n    // r8Aktif ve keystoreImzali doğruysa AAB paketinin hazır olduğunu yazdır\n  }\n}',
        solution: 'public class MainActivity {\n  public static void main(String[] args) {\n    int versionCode = 3;\n    boolean r8Aktif = true;\n    boolean keystoreImzali = true;\n    if (r8Aktif == true && keystoreImzali == true) {\n      System.out.println("[Release] Güvenli AAB Paketi Hazır (versionCode=" + versionCode + ")");\n    } else {\n      System.out.println("Hata: İmzalanmamış paket yayımlanamaz.");\n    }\n  }\n}',
        task: '`r8Aktif` ve `keystoreImzali` kontrollerini `&&` ile doğrulayıp `AAB` paketinin `versionCode=3` ile hazır olduğunu yazdır.',
        hint: '`if (r8Aktif == true && keystoreImzali == true)` bloğunda `AAB` ve `versionCode` bilgisini yazdır.',
        check: { contains: ['if', '&&', 'keystoreimzali'], outContains: ['aab', '3'] },
        eval: [
          {
            q: 'Google Play Store’a yeni uygulama yüklerken kullanılan standart paketleme biçimi hangisidir?',
            opts: ['.aab (Android App Bundle)', '.docx', '.iso', '.psd'],
            ans: 0,
            exp: 'Android App Bundle (`.aab`), Google Play’in her cihaz mimarisine özel optimize edilmiş en küçük indirme paketini üretmesini sağlar.'
          },
          {
            q: 'Uygulamanın her yeni sürümünde mağaza tarafından güncelleme olarak tanınması için mutlaka artırılması gereken tam sayı değer hangisidir?',
            opts: ['minSdk', 'versionCode', 'packageName', 'targetWidth'],
            ans: 1,
            exp: '`versionCode` her sürümde artan bir tam sayıdır; mağaza yeni sürümün daha güncel olduğunu bu değerden anlar.'
          },
          {
            q: 'Android Release derlemesinde kullanılmayan kodları temizleyip tersine mühendisliği zorlaştırmak (obfuscation) için `build.gradle` üzerinden etkinleştirilen araç hangisidir?',
            opts: ['R8 / ProGuard (minifyEnabled true)', 'Logcat', 'Toast', 'LinearLayout'],
            ans: 0,
            exp: 'R8 / ProGuard, hem paket boyutunu küçültür hem de sınıf ve metot adlarını kısaltarak uygulamanın tersine mühendisliğini zorlaştırır.'
          }
        ]
      },
      {
        unit: 'UYGULAMA PAYLAŞIMI',
        kazanim: 'Uygulamayı markette yayınlar.',
        topics: [
          '9.2. UYGULAMA YAYIMLAMA'
        ],
        mode: 'html',
        theory: 'İmzalanmış `.aab` paketi **Google Play Console** üzerinden yayımlanır. Yayın öncesi **mağaza girişi** (uygulama adı, kısa/uzun açıklama, yüksek çözünürlüklü 512×512 simge, ekran görüntüleri), **gizlilik politikası bağlantısı**, **içerik derecelendirmesi (PEGI/yaş sınırı)** ve **veri güvenliği beyanı** eksiksiz doldurulur. Üretime (Production) geçmeden önce **Dahili Test (Internal)** ve **Kapalı Test (Closed Testing)** kanallarıyla hatalar ayıklanır.',
        points: [
          '**Test kanalları:** Dahili Test → Kapalı Test → Açık Test → Üretim (Production) sırasıyla güvenli kademeli yayın yapılır.',
          '**Zorunlu mağaza varlıkları:** 512×512 PNG simge, 1024×500 özellik grafiği, telefon ekran görüntüleri ve geçerli gizlilik politikası URL’si.',
          '**İnceleme ve geri bildirim:** Yayın sonrası Play Console üzerinden çökme raporları (ANR/Crash) ve kullanıcı yorumları düzenli izlenir.'
        ],
        tip: 'Kademeli dağıtım (Staged Rollout — örn. önce kullanıcıların %10’una) özelliğini kullanırsan olası bir hatayı tüm kullanıcılara ulaşmadan durdurabilirsin.',
        example: '<div style="max-width:320px;margin:0 auto;border:1px solid #cbd5e1;border-radius:16px;padding:14px;background:#fff">\n  <div style="display:flex;gap:12px;align-items:center">\n    <div style="width:52px;height:52px;border-radius:12px;background:#0f766e;color:#fff;display:grid;place-items:center;font-size:24px">📱</div>\n    <div><strong style="font-size:16px">Okul Asistanı</strong><br><small style="color:#0f766e">Bilişim Atölyesi • Eğitim</small></div>\n  </div>\n  <p style="font-size:13px;margin:10px 0">Ders programı, ödev takibi ve sınav bildirimleri tek uygulamada.</p>\n  <div style="display:flex;justify-content:space-between;font-size:12px;color:#475569;margin-bottom:10px"><span>⭐ 4.9</span><span>PEGI 3+</span><span>AAB v1.0</span></div>\n  <button style="width:100%;padding:9px;background:#0f766e;color:#fff;border:0;border-radius:8px;font-weight:700">Yükle (Ücretsiz)</button>\n</div>',
        exampleOut: 'Simge, açıklama, yaş derecelendirmesi ve yükle düğmeli Google Play mağaza kartı.',
        starter: '<div style="max-width:320px;margin:0 auto;border:1px solid #cbd5e1;border-radius:14px;padding:14px">\n  <h3>Uygulama Adı</h3>\n  <p>Kısa açıklama...</p>\n  <!-- Gizlilik politikası, sürüm ve Yükle butonu ekle -->\n</div>',
        solution: '<div style="max-width:320px;margin:0 auto;border:1px solid #cbd5e1;border-radius:14px;padding:14px;background:#fff">\n  <h3 style="margin:0 0 4px;color:#0f766e">LittleCode Mobil Rehber</h3>\n  <small>Eğitim • PEGI 3+ • v1.0 (AAB)</small>\n  <p style="font-size:13px">11. sınıf mobil uygulama ders notları ve etkileşimli örnekler.</p>\n  <p style="font-size:12px"><a href="#gizlilik">Gizlilik Politikası</a></p>\n  <button type="button" style="width:100%;padding:9px;background:#0f766e;color:#fff;border:0;border-radius:8px;font-weight:700">Yükle</button>\n</div>',
        task: 'Uygulama mağazası listeleme kartına uygulama adı (`<h3>`), açıklama (`<p>`), gizlilik politikası bağlantısı (`<a>`) ve `"Yükle"` `<button>` ekle.',
        hint: 'Kart içine `<h3>`, `<p>`, `<a href="#gizlilik">Gizlilik Politikası</a>` ve `<button>Yükle</button>` yerleştir.',
        check: { contains: ['<h3', '<p', '<a ', 'gizlilik', '<button'] },
        eval: [
          {
            q: 'Google Play Console’da uygulamayı tüm kullanıcılara açmadan önce sınırlı bir test grubuyla denemeye yarayan aşama hangisidir?',
            opts: ['Dahili / Kapalı Test (Internal / Closed Testing)', 'Kaynak Kod Silme', 'Domain Yenileme', 'BIOS Güncelleme'],
            ans: 0,
            exp: 'Dahili ve Kapalı Test kanalları uygulamanın üretim yayını öncesinde gerçek cihazlarda test edilmesini sağlar.'
          },
          {
            q: 'Uygulama mağazasında yayın onayı alabilmek için kullanıcı verilerinin nasıl işlendiğini açıklayan zorunlu belge hangisidir?',
            opts: ['Gizlilik Politikası (Privacy Policy)', 'Fatura Örneği', 'Ders Programı', 'Kaynak Kod Kitapçığı'],
            ans: 0,
            exp: 'Kullanıcı verisi toplayan veya internet izni kullanan her uygulama geçerli bir Gizlilik Politikası bağlantısı sunmak zorundadır.'
          }
        ]
      }
    ]
  },
  {
    id: 'grafik-canlandirma',
    title: 'Grafik ve Canlandırma',
    grade: '11. Sınıf',
    hours: '4 Saat/Hafta',
    icon: '🎨',
    color: '#db2777',
    defaultMode: 'gfx',
    desc: 'Görüntü işleme, katman ve filtre teknikleri, web arayüzü dilimleme, görsel efekt yazılımları, anahtar kare canlandırma, maskeleme, kamera ve ışık uygulamaları.',
    items: [
      {
        unit: 'GÖRÜNTÜ İŞLEME',
        kazanim: 'Görüntü işleme programlarının kurulumunu yapar.',
        topics: [
          '1.1. GÖRÜNTÜ İŞLEME PROGRAMI',
          '1.1.1. Program Kurulumu',
          '1.1.2. Program Arayüzü',
          '1.2. TEMEL KOMUTLAR',
          '1.2.1. Temel Menü Komutları',
          '1.2.2. Araçlar',
          '1.2.3. Seçim Araçları (Selection Tools)',
          '1.2.4. Kesme ve Dilimleme Araçları',
          '1.2.5. Yazı (Type) Araçları'
        ],
        mode: 'gfx',
        theory: 'Sayısal görüntü işleme yazılımları (Adobe Photoshop, GIMP, Photopea vb.) **piksel tabanlı (raster)** görselleri düzenlemek, rötuşlamak ve dijital medya tasarımları üretmek için kullanılır. Kurulum öncesinde işletim sistemi, RAM, ekran kartı (GPU) ve çalışma diski (Scratch Disk) gereksinimleri kontrol edilir. Program arayüzü üstte **Menü ve Seçenekler Çubuğu**, solda **Araçlar Paneli (Toolbar)**, ortada **Çalışma Tuvali (Canvas)** ve sağda **Katmanlar/Özellikler Panelleri** düzeniyle çalışır.',
        points: [
          '**Raster vs Vektör:** Görüntü işleme programları piksel (raster) tabanlıdır; aşırı büyütüldüğünde piksellenme olur, vektör grafikler ise matematiksel eğrilerle kayıpsız ölçeklenir.',
          '**Arayüz bileşenleri:** Menü Çubuğu, Seçenekler Çubuğu (Options Bar), Araç Kutusu (Tools) ve yüzer Paneller (Layers, History, Properties).',
          '**Çalışma alanı (Workspace):** `Temel Öğeler (Essentials)` veya `Web/Grafik` hazır düzenleri seçilebilir ve bozulduğunda tek tıkla sıfırlanabilir.'
        ],
        tip: 'Çalışma sırasında `Tab` tuşuna yanlışlıkla basarsan tüm paneller gizlenir; tekrar `Tab`’a basarak arayüzü anında geri getirebilirsin.',
        sim: {
          prompt: 'Görüntü işleme çalışma tuvalini (Canvas) tanı: sağdaki önizleme kartının opaklık ve parlaklık ayarlarını değiştirerek Options Bar ve Properties paneli mantığını deneyimleyip doğrula.',
          label: 'Canvas • 72 PPI',
          op: 95,
          br: 105,
          rot: 0,
          bl: 0
        },
        eval: [
          {
            q: 'Görüntü işleme programlarında seçili olan aracın boyut, sertlik veya opaklık gibi anlık ayarlarını gösteren arayüz bölümü hangisidir?',
            opts: ['Seçenekler Çubuğu (Options Bar)', 'Görev Yöneticisi', 'BIOS Menüsü', 'Durum Çubuğu saati'],
            ans: 0,
            exp: 'Üstteki Seçenekler Çubuğu, Araç Kutusundan seçilen araca göre dinamik olarak güncellenir.'
          },
          {
            q: 'Piksel (raster) tabanlı görüntü işleme yazılımları için aşağıdakilerden hangisi doğrudur?',
            opts: ['Yalnızca ses dosyası düzenler', 'Görüntüyü küçük renk karelerinden (piksellerden) oluşan bir ızgara olarak işler', 'Hiçbir zaman çözünürlük ayarına ihtiyaç duymaz', 'Sadece metin belgesi açar'],
            ans: 1,
            exp: 'Raster görüntüler piksel matrisinden oluşur; bu nedenle belge çözünürlüğü ve boyut ayarı baştan doğru belirlenmelidir.'
          }
        ]
      },
      {
        unit: 'GÖRÜNTÜ İŞLEME',
        kazanim: 'Temel komutları gruplandırır.',
        topics: [
          '1.1. GÖRÜNTÜ İŞLEME PROGRAMI',
          '1.1.1. Program Kurulumu',
          '1.1.2. Program Arayüzü',
          '1.2. TEMEL KOMUTLAR',
          '1.2.1. Temel Menü Komutları',
          '1.2.2. Araçlar',
          '1.2.3. Seçim Araçları (Selection Tools)',
          '1.2.4. Kesme ve Dilimleme Araçları',
          '1.2.5. Yazı (Type) Araçları',
          '1.2.6. Çizim ve Boyama Araçları (Drawing and Painting Tools)',
          '1.2.7. Rötuş Araçları',
          '1.2.8. Gezinme ve Ölçme Araçları (Navigation)',
          '1.3. BOYUT VE ÇÖZÜNÜRLÜK',
          '1.4. SEÇİLİ ALAN OLUŞTURMAK VE RENK AYARI YAPMAK',
          '1.4.1. Seçili Alan Oluşturmak',
          '1.4.2. Renk Ayarı'
        ],
        mode: 'gfx',
        theory: 'Görüntü işleme araç kutusundaki onlarca araç işlevlerine göre **6 temel grupta** toplanır: **Seçim Araçları** (Marquee, Lasso, Quick Selection, Magic Wand), **Kesme ve Dilimleme** (Crop, Slice), **Rötuş Araçları** (Spot Healing Brush, Clone Stamp, Eraser), **Çizim ve Boyama** (Brush, Gradient, Paint Bucket, Pen), **Yazı Araçları** (Type Tool) ve **Gezinme/Ölçme** (Hand, Zoom, Eyedropper).',
        points: [
          '**Kısayol ustalığı:** `V` (Taşıma), `M` (Dikdörtgen Seçim), `C` (Kırpma), `B` (Fırça), `T` (Yazı), `Z` (Yakınlaştır) çalışma hızını katlar.',
          '**Rötuş araçları:** `Spot Healing Brush` leke temizler, `Clone Stamp (S)` seçili dokuyu başka bölgeye birebir kopyalar.',
          '**Gezinme araçları:** Boşluk tuşuna (`Space`) basılı tutmak geçici olarak El (Hand) aracını açar ve tuvalde rahatça kaydırma sağlar.'
        ],
        tip: 'Araç simgesinin sağ alt köşesindeki küçük üçgen, o simgenin altında gizli alt araçlar olduğunu gösterir; uzun tıklayarak hepsini açabilirsin.',
        sim: {
          prompt: '6 temel araç grubunun (Seçim, Kesme, Rötuş, Boyama, Yazı, Gezinme) tuval üzerindeki etkisini simüle et: döndürmeyi `0°` tutarak parlaklığı `%115` ve opaklığı `%90` seviyesinde doğrula.',
          label: 'Araç Kutusu • 6 Grup',
          op: 90,
          br: 115,
          rot: 0,
          bl: 0
        },
        eval: [
          {
            q: 'Fotoğraftaki bir dokuyu `Alt` tuşuyla örnekleyip başka bir bölgeye kopyalayarak rötuş yapmaya yarayan araç hangisidir?',
            opts: ['Clone Stamp (Klonlama Damgası)', 'Type Tool (Yazı Aracı)', 'Slice Tool (Dilimleme)', 'Zoom Tool (Yakınlaştırma)'],
            ans: 0,
            exp: 'Clone Stamp aracı seçilen kaynaktan piksel örneği alarak hedef alana birebir rötuş uygular.'
          },
          {
            q: 'Görsel üzerindeki herhangi bir pikselin renk kodunu örnekleyip ön plan rengi olarak almak için hangi araç kullanılır?',
            opts: ['Damlalık (Eyedropper Tool)', 'Kırpma (Crop Tool)', 'Silgi (Eraser Tool)', 'Kement (Lasso Tool)'],
            ans: 0,
            exp: 'Damlalık (Eyedropper — `I`) tuvaldeki herhangi bir noktanın tam rengini örnekler.'
          }
        ]
      },
      {
        unit: 'GÖRÜNTÜ İŞLEME',
        kazanim: 'Boyut ve çözünürlük ayarlarını yapar.',
        topics: [
          '1.2.6. Çizim ve Boyama Araçları (Drawing and Painting Tools)',
          '1.2.7. Rötuş Araçları',
          '1.2.8. Gezinme ve Ölçme Araçları (Navigation)',
          '1.3. BOYUT VE ÇÖZÜNÜRLÜK',
          '1.4. SEÇİLİ ALAN OLUŞTURMAK VE RENK AYARI YAPMAK',
          '1.4.1. Seçili Alan Oluşturmak',
          '1.4.2. Renk Ayarı'
        ],
        mode: 'gfx',
        theory: 'Yeni bir tasarım belgesi oluştururken kullanım ortamına göre **boyut**, **çözünürlük (PPI/DPI)** ve **renk modu** doğru belirlenmelidir. Web, mobil ve ekran tasarımları için **72 PPI + RGB (Red-Green-Blue)**; matbaa, afiş ve broşür gibi baskı işleri için ise **300 DPI + CMYK (Cyan-Magenta-Yellow-Black)** standardı kullanılır. **Image Size** tüm görseli ölçeklerken **Canvas Size** yalnızca tuval alanını genişletir veya kırpar.',
        points: [
          '**Ekran vs Baskı:** Web/ekran = `72 PPI` + `RGB` + piksel (`px`); Matbaa/baskı = `300 DPI` + `CMYK` + `cm/mm`.',
          '**Image Size vs Canvas Size:** `Image Size` görselin kendisini büyütür/küçültür; `Canvas Size` görsele dokunmadan etrafına boşluk ekler veya kenardan keser.',
          '**En–boy oranı (Aspect Ratio):** Boyutlandırma yaparken zincir simgesini kilitlemek görselin yamulmasını (sünmesini) engeller.'
        ],
        tip: '72 PPI ile başlanıp bitirilen bir afişi sonradan 300 DPI’a yükseltmek kaliteyi artırmaz, bulanıklık yaratır; baskı işine en baştan 300 DPI başla!',
        sim: {
          prompt: 'Düşük çözünürlüklü bir görseli büyütmenin oluşturduğu bulanıklığı gözlemle: **Bulanıklık (Blur)** sürgüsünü önce `2.5 px` (72 PPI büyütme etkisi), sonra `0 px` (300 DPI keskinlik) yaparak kıyasla ve doğrula.',
          label: '300 DPI • CMYK',
          op: 100,
          br: 105,
          rot: 0,
          bl: 2
        },
        eval: [
          {
            q: 'Matbaada basılacak bir A3 okul afişi için yeni belge açarken seçilmesi gereken doğru çözünürlük ve renk modu ikilisi hangisidir?',
            opts: ['72 PPI – RGB', '300 DPI – CMYK', '10 DPI – Grayscale', '72 PPI – Bitmap'],
            ans: 1,
            exp: 'Matbaa baskısı için yüksek keskinlik (300 DPI) ve dört renk baskı mürekkep modeli (CMYK) zorunludur.'
          },
          {
            q: 'Görselin piksellerini büyütmeden yalnızca etrafındaki çalışma kağıdı alanını genişletmek için hangi komut kullanılır?',
            opts: ['Canvas Size (Tuval Boyutu)', 'Filter Gallery', 'Flatten Image', 'Invert'],
            ans: 0,
            exp: '`Canvas Size` görseli ölçeklemeden çalışma alanının sınırlarını genişletir veya daraltır.'
          }
        ]
      },
      {
        unit: 'GÖRÜNTÜ İŞLEME',
        kazanim: 'Seçili alan oluşturarak renk ayarlarını yapar.',
        topics: [
          '1.2.6. Çizim ve Boyama Araçları (Drawing and Painting Tools)',
          '1.2.7. Rötuş Araçları',
          '1.2.8. Gezinme ve Ölçme Araçları (Navigation)',
          '1.3. BOYUT VE ÇÖZÜNÜRLÜK',
          '1.4. SEÇİLİ ALAN OLUŞTURMAK VE RENK AYARI YAPMAK',
          '1.4.1. Seçili Alan Oluşturmak',
          '1.4.2. Renk Ayarı'
        ],
        mode: 'gfx',
        theory: 'Görüntünün tamamını etkilemeden yalnızca belirli bir nesne veya bölgede düzenleme yapmak için **Seçim Araçları** (`Marquee`, `Lasso`, `Quick Selection`, `Object Selection`, `Magic Wand`) ile seçili alan oluşturulur. Seçim sınırları `Feather` (geçiş yumuşatma) ile doğal hale getirilir, `Select > Inverse` (`Ctrl+Shift+I`) ile ters çevrilir. Ardından **Brightness/Contrast**, **Levels**, **Curves**, **Hue/Saturation** ve **Color Balance** ile hassas renk ve ton ayarları uygulanır.',
        points: [
          '**Seçim kombinasyonları:** `Shift` seçime ekler, `Alt` seçimden çıkarır, `Ctrl+D` aktif seçimi iptal eder (Deselect).',
          '**Tahribatsız renk ayarı:** Doğrudan `Image > Adjustments` yerine **Adjustment Layer (Ayar Katmanı)** kullanmak sonradan geri dönüş ve maskeleme imkânı verir.',
          '**Ton & Renk araçları:** `Levels/Curves` ışık–gölge kontrastını, `Hue/Saturation` renk tonu ve doygunluğu düzenler.'
        ],
        tip: 'Stüdyoda parlaklık/kontrast sürgüsünü oynatırken aşırı yüksek kontrastın açık tonlardaki detayları patlattığını (beyaza döndürdüğünü) gözlemle!',
        sim: {
          prompt: 'Seçili alan renk/ton ayarı görevi: **Parlaklık / Kontrast** sürgüsünü `125%` değerinden `170%` üzerine çıkarıp açık tonların patlamasını (clipping) gözlemle, ardından dengeli `115%` tonunda doğrula.',
          label: 'Ton & Kontrast',
          op: 100,
          br: 125,
          rot: 0,
          bl: 0
        },
        eval: [
          {
            q: 'Bir görüntüde aktif olan seçim alanını (yürüyen karıncalar) iptal etmek için kullanılan standart kısayol hangisidir?',
            opts: ['Ctrl + S', 'Ctrl + D', 'Ctrl + P', 'Ctrl + W'],
            ans: 1,
            exp: '`Ctrl + D` (Deselect) aktif seçimi temizler; `Ctrl + Shift + I` ise seçimi tersine çevirir.'
          },
          {
            q: 'Seçili nesnenin ana rengini (örneğin kırmızı arabayı maviye) ve renk doygunluğunu değiştirmek için en uygun renk ayarı hangisidir?',
            opts: ['Hue/Saturation (Ton/Doygunluk)', 'Canvas Size', 'Crop Tool', 'Slice Select'],
            ans: 0,
            exp: '`Hue/Saturation` ile seçili bölgenin renk tonu (Hue), doygunluğu (Saturation) ve açıklığı (Lightness) hassas biçimde değiştirilir.'
          }
        ]
      },
      {
        unit: 'GÖRÜNTÜ İŞLEME',
        kazanim: 'Katman işlemlerini yapar.',
        topics: [
          '1.5. KATMANLAR (LAYERS)',
          '1.5.1. Katman Oluşturmak, Silmek, Çoğaltmak',
          '1.5.2. Katmanların Sırasını Değiştirmek',
          '1.5.3. Katmanları Bağlamak',
          '1.5.4. Katman Hizalamak (Align) ve Dağıtmak (Distribute)',
          '1.5.5. Katmanları Birleştirmek',
          '1.5.6. Katman Grupları',
          '1.5.7. Katman Maskelemek (Layer Mask)',
          '1.5.8. Katman Opaklığı ve Katman Harmanlama Modları',
          '1.5.9. Katman Stilleri'
        ],
        mode: 'gfx',
        theory: '**Katmanlar (Layers)**, bir tasarımı üst üste dizilmiş saydam asetat kağıtları gibi bağımsız parçalara bölerek yönetmeni sağlar. Katman sırası hangisinin önde görüneceğini belirler; katmanlar klasörlerde gruplanabilir, bağlanabilir (`Link`), hizalanabilir (`Align/Distribute`) ve **Opaklık (Opacity)** ile **Harmanlama Modları (`Multiply`, `Screen`, `Overlay`)** kullanılarak alttaki katmanlarla kaynaştırılabilir. **Katman Maskesi (Layer Mask)** ise pikselleri silmeden siyahla gizleyip beyazla geri getiren tahribatsız düzenleme sağlar.',
        points: [
          '**Katman Maskesi kuralı:** Maskede **Siyah gizler, Beyaz gösterir**, gri tonlar ise yarı saydamlık verir.',
          '**Harmanlama modları:** `Multiply` beyazı saydamlaştırıp koyulaştırır, `Screen` siyahı saydamlaştırıp aydınlatır, `Overlay` kontrastı artırır.',
          '**Katman Stilleri (`fx`):** Gölge (`Drop Shadow`), Dış Işıma (`Outer Glow`), Kontur (`Stroke`) ve Kabartma (`Bevel & Emboss`) ekler.'
        ],
        tip: 'Silgi (Eraser) yerine **Katman Maskesi** kullanmayı alışkanlık edin; tasarımın ilerleyen aşamalarında gizlediğin parçayı kayıpsız geri getirebilirsin!',
        sim: {
          prompt: 'Katman opaklığı ve maske yarı saydamlığı testi: **Opaklık** sürgüsünü `%75`’ten `%40` ve `%100` arasında değiştirerek alttaki zeminle harmanlanma etkisini gözlemle ve `%75` seviyesinde doğrula.',
          label: 'Katman Maskesi',
          op: 75,
          br: 105,
          rot: 0,
          bl: 0
        },
        eval: [
          {
            q: 'Katman Maskesi (Layer Mask) üzerinde siyah renkli fırça ile boyama yapıldığında ne gerçekleşir?',
            opts: ['Katman kalıcı olarak silinir', 'Boyanan bölge tahribatsız olarak gizlenir (saydamlaşır)', 'Katman en alta taşınır', 'Görüntü siyah-beyaza döner'],
            ans: 1,
            exp: 'Katman maskesinde siyah gizler, beyaz yeniden görünür kılar; orijinal pikseller bozulmadan korunur.'
          },
          {
            q: 'Katmanların üst üste binişinde beyaz alanları gizleyip koyu gölgeleri alttaki katmana yediren harmanlama modu hangisidir?',
            opts: ['Multiply (Çoğalt)', 'Normal', 'Dissolve', 'Crop'],
            ans: 0,
            exp: '`Multiply` harmanlama modu beyaz pikselleri saydam gibi davranmaya zorlayarak koyu tonları alttaki katmanla çarpar.'
          },
          {
            q: 'Katman düzenlemesinde silgi (`Eraser`) aracı yerine Katman Maskesi (`Layer Mask`) kullanılmasının en temel profesyonel avantajı nedir?',
            opts: [
              'Tahribatsız (non-destructive) çalışmayı sağlayarak gizlenen pikselleri istendiğinde beyaz fırçayla kayıpsız geri getirebilmesi',
              'Dosya boyutunu her zaman 0 KB yapması',
              'Katmanları otomatik olarak düzleştirmesi (Flatten)',
              'Yalnızca siyah-beyaz görsellerde çalışması'
            ],
            ans: 0,
            exp: 'Katman maskesi pikselleri kalıcı silmez; siyahla gizler, beyazla geri açar ve gri tonlarla kademeli geçiş sağlar.'
          }
        ]
      },
      {
        unit: 'GÖRÜNTÜ İŞLEME',
        kazanim: 'Filtre galerisini resimler ya da sayfa üzerinde kullanır.',
        topics: [
          '1.6. FİLTRELER (FILTERS)',
          '1.6.1. Neural Filters',
          '1.6.2. Filter Gallery',
          '1.6.3. Adaptive Wide Angle',
          '1.6.4. Camera Raw Filter',
          '1.6.5. Lens Correction',
          '1.6.6. Liqufy',
          '1.6.7. Vanishing Point',
          '1.6.8. 3D Filters',
          '1.6.9. Blur',
          '1.6.10. Blur Gallery',
          '1.6.11. Distort',
          '1.6.12. Noice',
          '1.6.13. Pixelate',
          '1.6.14. Render',
          '1.6.15. Sharpen',
          '1.6.16. Stylize',
          '1.6.17. Video',
          '1.6.18. Other'
        ],
        mode: 'gfx',
        theory: '**Filtreler (Filters)**, görüntülere sanatsal dokular, alan derinliği bulanıklığı (`Gaussian Blur`, `Motion Blur`), keskinleştirme (`Unsharp Mask`), bozma (`Liquify`, `Distort`), gürültü azaltma (`Noise`) veya optik düzeltme (`Camera Raw`, `Lens Correction`) uygulayan hazır matematiksel algoritmalardır. Katmanı önce **Akıllı Nesneye (Smart Object)** dönüştürerek uygulanan **Smart Filters** sonradan istendiği gibi değiştirilebilir veya kapatılabilir.',
        points: [
          '**Smart Object + Smart Filter:** Filtre uygulamadan önce katmanı Akıllı Nesneye çevirirsen blur veya keskinlik değerini istediğin zaman yeniden ayarlayabilirsin.',
          '**Temel filtre aileleri:** `Blur` (alan derinliği/hareket), `Sharpen` (netleştirme), `Liquify` (sıvılaştırma/biçimlendirme), `Vanishing Point` (perspektif yüzey çalışması).',
          '**Filter Gallery:** Yağlı boya, karakalem, mozaik ve doku efektlerini önizleyerek katmanlı biçimde uygulamanı sağlar.'
        ],
        tip: 'Stüdyodaki **Bulanıklık (Blur)** sürgüsünü dene; arka plana hafif `Gaussian Blur` verip ön plandaki nesneyi keskin bırakmak profesyonel alan derinliği (bokeh) etkisi oluşturur.',
        sim: {
          prompt: 'Alan derinliği (Bokeh / Smart Filter) görevi: **Bulanıklık (Blur)** sürgüsünü `0 px` ile `6 px` arasında kaydırıp arka plan yumuşatma etkisini gözlemle ve `3 px` değerinde doğrula.',
          label: 'Gaussian Blur',
          op: 100,
          br: 105,
          rot: 0,
          bl: 3
        },
        eval: [
          {
            q: 'Bir katmana uygulanan `Gaussian Blur` filtresinin değerini daha sonra kayıpsız olarak değiştirebilmek için katman öncelikle neye dönüştürülmelidir?',
            opts: ['Smart Object (Akıllı Nesne)', 'Flatten Image', 'Bitmap Modu', 'Metin Katmanı'],
            ans: 0,
            exp: 'Akıllı Nesneye (Smart Object) uygulanan filtreler Smart Filter olarak kaydedilir ve sonradan düzenlenebilir.'
          },
          {
            q: 'Fotoğraftaki geniş açı mercek bükülmelerini ve perspektif bozulmalarını düzeltmek için kullanılan filtre grubu hangisidir?',
            opts: ['Lens Correction / Adaptive Wide Angle', 'Pixelate', 'Noise', 'Stylize'],
            ans: 0,
            exp: '`Lens Correction` ve `Adaptive Wide Angle` mercek kaynaklı geometrik bükülmeleri düzeltir.'
          },
          {
            q: 'Hızla giden bir otomobile fotoğraf üzerinde hareket hissi kazandırmak için Blur alt menüsünden hangi filtre tercih edilmelidir?',
            opts: ['Motion Blur (Hareket Bulanıklığı)', 'Sharpen Edges', 'Add Noise', 'Pixelate Mosaic'],
            ans: 0,
            exp: '`Motion Blur`, belirli bir açı ve mesafe yönünde doğrusal bulanıklık üreterek hız/hareket algısı oluşturur.'
          }
        ]
      },
      {
        unit: 'GÖRÜNTÜ İŞLEME',
        kazanim: 'Biçimli yazılar tasarlar.',
        topics: [
          '1.7. BİÇİMLİ YAZILAR TASARLAMAK',
          '1.7.1. Yazı Araçları Özellikleri',
          '1.7.2. Yazılara Efekt Vermek',
          '1.7.3. Yol Boyunca Metin Eklemek',
          '1.7.4. Metni Yola Dönüştürmek',
          '1.7.5. Metni Şekle Dönüştürmek',
          '1.7.6. Metni Maskelemek',
          '1.7.7. 3D Yazı Oluşturmak',
          '1.7.8. Metinlere Stil Uygulamak',
          '1.7.9. Metne Filtre Uygulamak',
          '1.8. EYLEMLER (ACTIONS)'
        ],
        mode: 'gfx',
        theory: 'Grafik tasarımda tipografi yalnızca bilgi aktarmakla kalmaz, tasarımın karakterini oluşturur. `Type Tool (T)` ile oluşturulan metin katmanları vektörel olarak keskin kalır; **Karakter ve Paragraf** panellerinden harf aralığı (`Tracking/Kerning`) ve satır aralığı (`Leading`) ayarlanır. Metinler bir **yol (path)** boyunca dairesel/dalgalı dizilebilir, **Kırpma Maskesi (Clipping Mask)** ile içlerine fotoğraf yerleştirilebilir ve **Katman Stilleri** (`Gradient Overlay`, `Stroke`, `Drop Shadow`) ile zenginleştirilebilir.',
        points: [
          '**Yol boyunca metin:** Kalem (`Pen`) veya Elips aracıyla çizilen eğrinin üzerine tıklanarak kavisli logo/rozet yazıları oluşturulur.',
          '**Metni Şekle Dönüştürme (`Convert to Shape`):** Harflerin vektör noktaları üzerinde özel logo değişiklikleri yapılmasını sağlar (ancak metin artık klavyeyle düzenlenemez).',
          '**Clipping Mask ile metin maskeleme:** Metin katmanının üstüne konulan fotoğrafı `Alt+Tık` ile yalnızca harflerin içinde görünür hale getirir.'
        ],
        tip: 'Metne özel filtre uygulaman gerekirse `Rasterize Type` yerine **Convert to Smart Object** yap; böylece harf içeriğini sonradan bile düzenleyebilirsin!',
        sim: {
          prompt: 'Tipografi ve biçimli yazı eğimi testi: **Döndürme** sürgüsünü `-12°` ile `+12°` arasında dene, parlaklığı `%120` yaparak başlık kontrastını güçlendir ve doğrula.',
          label: 'Tipografi • Clipping',
          op: 100,
          br: 120,
          rot: -8,
          bl: 0
        },
        eval: [
          {
            q: 'Bir fotoğrafın yalnızca kalın harflerle yazılmış başlık metninin içinde görünmesini sağlayan teknik hangisidir?',
            opts: ['Clipping Mask (Kırpma Maskesi)', 'Flatten Image', 'Crop Tool', 'Merge Down'],
            ans: 0,
            exp: 'Görsel katmanını metin katmanına Clipping Mask ile bağlamak fotoğrafın yalnızca harf sınırları içinde görünmesini sağlar.'
          },
          {
            q: 'Bir metni daire veya dalgalı bir eğri etrafında kavisli olarak yerleştirmek için hangi yöntem kullanılır?',
            opts: ['Yol Boyunca Metin (Type on a Path)', 'Sadece Bold yapmak', 'Canvas Size büyütmek', 'Rötuş fırçası kullanmak'],
            ans: 0,
            exp: 'Önce vektörel bir yol (path) çizilir, ardından Type Tool ile yolun kenarına tıklanarak eğri boyunca yazı yazılır.'
          },
          {
            q: 'Tipografi düzenlemesinde bir paragraftaki ardışık satırlar arasındaki dikey boşluğu (satır aralığını) ifade eden terim hangisidir?',
            opts: ['Leading (Satır Aralığı)', 'Opacity', 'Feather', 'Infill'],
            ans: 0,
            exp: '`Leading` satırlar arası dikey boşluğu, `Tracking` tüm seçili metnin harf aralığını, `Kerning` ise iki komşu harf arasındaki boşluğu düzenler.'
          }
        ]
      },
      {
        unit: 'GÖRÜNTÜ İŞLEME',
        kazanim: 'Eylemler panelini resimler üzerinde kullanır.',
        topics: [
          '1.7.5. Metni Şekle Dönüştürmek',
          '1.7.6. Metni Maskelemek',
          '1.7.7. 3D Yazı Oluşturmak',
          '1.7.8. Metinlere Stil Uygulamak',
          '1.7.9. Metne Filtre Uygulamak',
          '1.8. EYLEMLER (ACTIONS)'
        ],
        mode: 'gfx',
        theory: '**Eylemler (Actions)** paneli, görüntü işleme programında sık tekrarlanan adım dizilerini (örneğin 100 ürün fotoğrafını 800px genişliğe küçültme, logo filigranı ekleme, renk tonu uygulama ve JPEG kaydetme) makro olarak kaydetmeni ve tek tıkla oynatmanı sağlar. `File > Automate > Batch` (Toplu İşlem) komutuyla kaydedilen bir eylem tüm klasördeki yüzlerce görsele otomatik uygulanır.',
        points: [
          '**Kayıt akışı:** Yeni Eylem Oluştur → Kayıt (`Record`) → Adımları Uygula → Durdur (`Stop`) → Başka görselde Oynat (`Play`).',
          '**Toplu işlem (Batch):** Bir klasördeki onlarca fotoğrafı tek seferde boyutlandırmak ve filigranlamak için saatlerce iş yükünden tasarruf sağlar.',
          '**`.atn` dosyaları:** Hazırlanan eylem setleri `.atn` biçiminde dışa aktarılıp ekip arkadaşlarıyla paylaşılabilir.'
        ],
        tip: 'Eylem kaydederken "Farklı Kaydet" adımına sabit dosya adı verme; aksi halde Batch işleminde her yeni dosya bir öncekinin üzerine yazar!',
        sim: {
          prompt: 'Toplu filigran (Batch Action) önizlemesi: filigran katmanının **Opaklık** değerini `%65` ve hafif eğimli döndürmeyi `-15°` olarak ayarlayıp standart aksiyon çıktısını doğrula.',
          label: 'Batch Action • .ATN',
          op: 65,
          br: 110,
          rot: -15,
          bl: 0
        },
        eval: [
          {
            q: 'Bir klasördeki 200 fotoğrafın tamamına aynı boyutlandırma ve filigran adımlarını otomatik uygulamak için hangi araç çifti kullanılır?',
            opts: ['Actions (Eylemler) + Batch (Toplu İşlem)', 'Lasso + Eraser', 'Zoom + Hand', 'Type + Warp'],
            ans: 0,
            exp: 'Actions ile işlem adımları makro olarak kaydedilir, `File > Automate > Batch` ile tüm klasöre otomatik uygulanır.'
          },
          {
            q: 'Actions panelinde bir eylemin adımlarını kaydetmeye başlamadan önce hangi düğmeye basılır?',
            opts: ['Record (Kayıt — Kırmızı Daire)', 'Delete (Çöp Kutusu)', 'Crop', 'Flatten'],
            ans: 0,
            exp: 'Yeni eylem oluşturulduktan sonra kırmızı Record düğmesi aktifken yapılan tüm menü ve araç işlemleri sırayla kaydedilir.'
          }
        ]
      },
      {
        unit: 'GÖRÜNTÜ İŞLEME',
        kazanim: 'Web Arayüzünü bölümleriyle birlikte oluşturur.',
        topics: [
          '1.9. WEB ARAYÜZÜ VE BÖLÜMLERİ HAZIRLAMAK',
          '1.9.1. Web Arayüzü İçin Yeni Belge Oluşturmak',
          '1.9.2. Artboards (Çalışma Yüzeyleri)',
          '1.9.3. Düğmeler',
          '1.9.4. Web Arayüzü Bölümleri',
          '1.10. WEB ARAYÜZÜNE DİLİM EKLEMEK',
          '1.10.1. Web Sayfası Olarak Kaydetmek'
        ],
        mode: 'html',
        theory: 'Web arayüzü tasarlarken görüntü işleme yazılımında `RGB / 72 PPI` ve standart genişlikte (örn. `1440px` masaüstü, `390px` mobil) **Çalışma Yüzeyleri (Artboards)** açılır. Arayüz modüler bölümlere ayrılır: **Header (Logo + Menü)**, **Hero (Tanıtım Banner ve Eylem Düğmesi)**, **İçerik Kartları**, **Yan Alan** ve **Footer (Alt Bilgi)**. Her bölüm kendi katman grubunda düzenli tutulur.',
        points: [
          '**Artboards (Çalışma Yüzeyleri):** Aynı belge içinde masaüstü, tablet ve mobil ekran tasarımlarını yan yana görmeyi sağlar.',
          '**Izgara ve Kılavuzlar (Guides):** 12 sütunlu dikey kılavuz çizgileri düğme ve kartların kusursuz hizalanmasını sağlar.',
          '**Eylem Düğmeleri (CTA):** Net kontrast, yuvarlatılmış köşe (`border-radius`) ve belirgin metinle kullanıcıyı yönlendirir.'
        ],
        tip: 'Web arayüzü tasarlarken katman gruplarını doğrudan HTML bölümleri gibi adlandır (`Header`, `Hero`, `Cards`, `Footer`); ön yüz kodlamasına geçiş çok hızlanır.',
        example: '<div style="border:1px solid #cbd5e1;border-radius:12px;overflow:hidden;font-family:system-ui">\n  <header style="display:flex;justify-content:space-between;align-items:center;background:#1e293b;color:#fff;padding:10px 14px">\n    <strong>🎨 GrafikStüdyo</strong>\n    <nav style="display:flex;gap:10px;font-size:13px"><span>Ana Sayfa</span><span>Portfolyo</span><span>İletişim</span></nav>\n  </header>\n  <section style="background:linear-gradient(135deg,#db2777,#7c3aed);color:#fff;padding:18px;text-align:center">\n    <h2 style="margin:0 0 6px">Yaratıcı Web Arayüzü</h2>\n    <p style="margin:0 0 10px;font-size:13px">Artboard bölümleri ve modern düğmeler</p>\n    <button style="background:#fff;color:#db2777;border:0;padding:7px 14px;border-radius:8px;font-weight:700">Projeleri İncele</button>\n  </section>\n  <footer style="background:#f1f5f9;padding:8px;text-align:center;font-size:12px">© 2026 Grafik ve Canlandırma</footer>\n</div>',
        exampleOut: 'Header, Hero banner + CTA düğmesi ve Footer bölümlerinden oluşan web arayüzü.',
        starter: '<div style="border:1px solid #cbd5e1;border-radius:10px;overflow:hidden">\n  <header style="background:#db2777;color:#fff;padding:10px">Logo &amp; Menü</header>\n  <!-- Hero bölümü (section + button) ve footer ekle -->\n</div>',
        solution: '<div style="border:1px solid #cbd5e1;border-radius:12px;overflow:hidden">\n  <header style="display:flex;justify-content:space-between;background:#db2777;color:#fff;padding:10px 14px"><strong>TasarımLab</strong><nav>Menü | Galeri</nav></header>\n  <section style="padding:18px;background:#fdf2f8;text-align:center">\n    <h2 style="margin:0 0 8px;color:#9d174d">Web Arayüzü Bölümleri</h2>\n    <button type="button" style="background:#db2777;color:#fff;border:0;padding:8px 16px;border-radius:8px">Keşfet</button>\n  </section>\n  <footer style="background:#1e293b;color:#fff;padding:8px;text-align:center;font-size:12px">© 2026 TasarımLab</footer>\n</div>',
        task: 'Web arayüzü şablonuna `<header>`, `<nav>`, içinde `<button>` bulunan bir `<section>` (Hero) ve `<footer>` bölümlerini ekle.',
        hint: '`<header>`, `<nav>`, `<section><button>...</button></section>` ve `<footer>` etiketlerinin hepsini yerleştir.',
        check: { contains: ['<header', '<nav', '<section', '<button', '<footer'] },
        eval: [
          {
            q: 'Aynı grafik belgesi içinde masaüstü ve mobil web arayüzü ekranlarını yan yana tasarlamaya yarayan özellik hangisidir?',
            opts: ['Artboards (Çalışma Yüzeyleri)', 'Liquify', 'Noise Filter', 'Clone Stamp'],
            ans: 0,
            exp: 'Artboards birden fazla ekran boyutunu tek proje dosyasında paralel olarak tasarlamanı sağlar.'
          },
          {
            q: 'Web arayüzü tasarımı için yeni belge oluşturulurken seçilmesi gereken doğru ayar çifti hangisidir?',
            opts: ['CMYK – 300 DPI', 'RGB – 72 PPI', 'CMYK – 600 DPI', 'Grayscale – 150 DPI'],
            ans: 1,
            exp: 'Dijital web arayüzleri ekranlarda görüntülendiği için RGB renk uzayı ve 72 PPI çözünürlük ile hazırlanır.'
          },
          {
            q: 'Web arayüzü tasarımında 12 sütunlu dikey kılavuz çizgilerinin (Grid / Guides) kullanılmasının temel amacı nedir?',
            opts: [
              'Logo, menü, kart ve düğmelerin tutarlı boşluk ve hizalamayla duyarlı (responsive) olarak yerleşmesini sağlamak',
              'Dosya uzantısını `.mp4` yapmak',
              'Sadece arka planı siyaha boyamak',
              'Katmanları tek katmanda kilitlemek'
            ],
            ans: 0,
            exp: '12 sütunlu ızgara sistemi 2, 3, 4 veya 6 eşit kolona kolayca bölünebildiği için modern web tasarımında hizalama standardıdır.'
          }
        ]
      },
      {
        unit: 'GÖRÜNTÜ İŞLEME',
        kazanim: 'Hazırlanan arayüzü dilimleyip html olarak kaydeder.',
        topics: [
          '1.9. WEB ARAYÜZÜ VE BÖLÜMLERİ HAZIRLAMAK',
          '1.9.1. Web Arayüzü İçin Yeni Belge Oluşturmak',
          '1.9.2. Artboards (Çalışma Yüzeyleri)',
          '1.9.3. Düğmeler',
          '1.9.4. Web Arayüzü Bölümleri',
          '1.10. WEB ARAYÜZÜNE DİLİM EKLEMEK',
          '1.10.1. Web Sayfası Olarak Kaydetmek'
        ],
        mode: 'html',
        theory: 'Görüntü işleme programında hazırlanan bütünleşik bir web arayüzü tasarımı **Dilimleme Aracı (`Slice Tool`)** ile mantıksal parçalara (logo, üst afiş, butonlar, içerik alanları) ayrılır. Ardından **Web için Kaydet (`Export > Save for Web (Legacy)`)** penceresinden her dilim için en uygun sıkıştırma biçimi (**PNG-24** saydamlık/keskin ikon, **JPEG** fotoğraf, **WebP** modern hafif görsel) seçilir ve **HTML and Images** seçeneğiyle `.html` dosyası + `images/` klasörü olarak dışa aktarılır.',
        points: [
          '**Slice Tool & Slice Select Tool:** Tasarımı kesim çizgileriyle parçalara böler; her dilime URL bağlantısı ve `alt` metni atanabilir.',
          '**Doğru format seçimi:** Saydam logo/ikonlar `PNG`, fotoğraflar %75–85 kalite `JPEG` veya `WebP` olarak dışa aktarılır.',
          '**HTML + Images çıktısı:** Program kesilen görselleri `images/` klasörüne, sayfa yerleşimini ise tarayıcıda açılabilen `.html` belgesine yazar.'
        ],
        tip: 'Gereksiz büyük görseller sayfa açılışını yavaşlatır; Save for Web ekranında dosya boyutunun (KB) ve kalitenin dengesini mutlaka kontrol et.',
        example: '<table border="1" cellpadding="8" cellspacing="0" style="width:100%;border-collapse:collapse;text-align:center">\n  <tr><td colspan="2" style="background:#db2777;color:#fff"><strong>Dilim 01: Header Banner (banner.jpg)</strong></td></tr>\n  <tr>\n    <td style="width:30%;background:#fdf2f8">Dilim 02: Menü (menu.png)</td>\n    <td style="width:70%;background:#fff">Dilim 03: Ana İçerik Alanı (icerik.jpg)</td>\n  </tr>\n  <tr><td colspan="2" style="background:#1e293b;color:#fff">Dilim 04: Footer (footer.png)</td></tr>\n</table>',
        exampleOut: '4 dilime bölünmüş web arayüzünün HTML tablo yerleşim çıktısı.',
        starter: '<table border="1" cellpadding="8" style="width:100%;border-collapse:collapse">\n  <tr><td colspan="2">Dilim 01: Üst Banner</td></tr>\n  <!-- Dilim 02 (Sol Menü), Dilim 03 (İçerik) ve Dilim 04 (Alt Bilgi) satırlarını ekle -->\n</table>',
        solution: '<table border="1" cellpadding="8" cellspacing="0" style="width:100%;border-collapse:collapse;text-align:center">\n  <tr><td colspan="2" style="background:#db2777;color:#fff">Dilim 01: Üst Banner (header.jpg)</td></tr>\n  <tr><td style="width:30%;background:#fce7f3">Dilim 02: Sol Menü (nav.png)</td><td style="width:70%">Dilim 03: İçerik (main.jpg)</td></tr>\n  <tr><td colspan="2" style="background:#0f172a;color:#fff">Dilim 04: Alt Bilgi (footer.png)</td></tr>\n</table>',
        task: 'Save for Web (HTML and Images) mantığıyla `<table>` içinde `colspan="2"` kullanan Üst Banner, 2 sütunlu Menü+İçerik ve Alt Bilgi dilimlerini oluştur.',
        hint: '3 `<tr>` satırı yaz: 1. ve 3. satırda `<td colspan="2">`, ortadaki satırda iki ayrı `<td>` kullan.',
        check: { contains: ['<table', 'colspan="2"', 'dilim', '</tr>'] },
        eval: [
          {
            q: 'Hazırlanan web arayüzü tasarımını parçalara ayırıp görselleriyle birlikte `.html` olarak kaydetmek için kullanılan araç hangisidir?',
            opts: ['Slice Tool (Dilimleme Aracı) + Save for Web', 'Spot Healing Brush', 'Red Eye Tool', 'Magic Eraser'],
            ans: 0,
            exp: '`Slice Tool` arayüzü dilimlere böler; `Save for Web (HTML and Images)` ise her dilimi görsel + HTML olarak kaydeder.'
          },
          {
            q: 'Arka planı saydam olması gereken bir logo dilimi web için kaydedilirken hangi dosya biçimi seçilmelidir?',
            opts: ['JPEG', 'PNG-24', 'BMP', 'RAW'],
            ans: 1,
            exp: 'JPEG saydamlık (alpha kanalı) desteklemez; saydam arka planlı logo ve ikonlar için PNG-24 (veya SVG/WebP) seçilir.'
          },
          {
            q: 'Save for Web ekranında çok renkli bir fotoğraf banner dilimini sayfa hızını koruyacak şekilde dışa aktarırken en dengeli format ve kalite seçimi hangisidir?',
            opts: [
              'JPEG (%75–85 kalite) veya modern WebP',
              'Sıkıştırmasız BMP (20 MB)',
              'Ham kamera RAW dosyası',
              'Sadece düz TXT metin dosyası'
            ],
            ans: 0,
            exp: 'JPEG (%75–85) veya WebP, görsel kaliteyi koruyarak dosya boyutunu ciddi oranda düşürür ve sayfa yükleme hızını iyileştirir.'
          }
        ]
      },
      {
        unit: 'GÖRSEL EFEKT YAZILIMINDA TEMEL DÜZENLEMELER',
        kazanim: 'Gerekli programların kurulumunu yapar.',
        topics: [
          '2.1. GÖRSEL EFEKT PROGRAM KURULUMU',
          '2.2. ÇALIŞMA SAHNESİ AYARLARI',
          '2.2.1. Görsel Efekt Programında Açılış Ayarları',
          '2.2.2. Çalışma Alanı'
        ],
        mode: 'gfx',
        theory: 'Hareketli grafik (motion graphics) ve görsel efekt (VFX) üretimi için **Adobe After Effects** (veya Blender/Natron gibi eşdeğer araçlar) ile çıktı kodlama yardımcısı **Media Encoder** kurulur. Video karelerini gerçek zamanlı işlemek yüksek bellek ve disk hızı istediğinden kurulum öncesinde 64-bit işletim sistemi, en az 16 GB RAM, OpenGL/CUDA destekli ekran kartı ve hızlı **SSD önbellek (Disk Cache)** alanı kontrol edilir.',
        points: [
          '**Donanım gereksinimleri:** Görsel efekt yazılımları RAM önizleme (RAM Preview) yaptığı için yüksek RAM ve hızlı SSD disk performansı doğrudan belirler.',
          '**Yardımcı bileşenler:** Video sıkıştırma (H.264/MP4) için Media Encoder ve temel video kodek paketleri kurulur.',
          '**Proje dosya yönetimi:** Proje (`.aep`) ile kullanılan video/görsel/ses materyalleri daima tek bir proje ana klasöründe düzenli saklanır.'
        ],
        tip: 'Görsel efekt yazılımları video dosyalarını proje içine gömmez, yalnızca yollarına bağlantı tutar; materyal klasörünü taşırsan "Missing Footage" uyarısı alırsın!',
        sim: {
          prompt: 'VFX çalışma ortamı donanım/RAM Preview testi: önizleme kartının opaklık ve parlaklığını `%100` / `%110` değerinde test ederek kurulum sonrası ekran çıktısını doğrula.',
          label: 'VFX Kurulum • 16GB RAM',
          op: 100,
          br: 110,
          rot: 0,
          bl: 0
        },
        eval: [
          {
            q: 'Görsel efekt yazılımlarında zaman çizelgesindeki animasyonların akıcı oynatılabilmesi (RAM Preview) için en kritik donanım bileşeni hangisidir?',
            opts: ['Yüksek kapasiteli RAM ve hızlı SSD önbellek', 'Optik DVD sürücü', 'Nokta vuruşlu yazıcı', 'Ses kartı mikrofon girişi'],
            ans: 0,
            exp: 'Her video karesi işlenip RAM ve Disk Cache üzerinde önbelleklendiği için RAM ve SSD hızı kritik öneme sahiptir.'
          },
          {
            q: 'Görsel efekt projesinde kullanılan bir video dosyasının klasörü değiştirildiğinde oluşan bağlantısız dosya sorununa ne ad verilir?',
            opts: ['Missing Footage (Kayıp Materyal)', 'Smart Object', 'Keyframe Easing', 'Color Balance'],
            ans: 0,
            exp: 'Referans verilen dosya taşınmış veya silinmişse yazılım bunu Missing Footage olarak işaretler ve yeniden bağlama (`Reload/Replace Footage`) ister.'
          }
        ]
      },
      {
        unit: 'GÖRSEL EFEKT YAZILIMINDA TEMEL DÜZENLEMELER',
        kazanim: 'Görsel efekt yazılımında açılış ayarlarını yapar.',
        topics: [
          '2.1. GÖRSEL EFEKT PROGRAM KURULUMU',
          '2.2. ÇALIŞMA SAHNESİ AYARLARI',
          '2.2.1. Görsel Efekt Programında Açılış Ayarları',
          '2.2.2. Çalışma Alanı',
          '2.2.3. Paneller',
          '2.2.4. Çalışma Alanını Kişiselleştirmek',
          '2.2.5. Klavye Kısayolları'
        ],
        mode: 'gfx',
        theory: 'Görsel efekt yazılımı açıldığında ilk olarak **Preferences (Tercihler)** içinden bellek paylaşımı, **Disk Cache** klasörü ve **Auto-Save (Otomatik Kayıt)** süresi (örn. her 10 dakikada bir) yapılandırılır. Arayüz dört ana panelden oluşur: **Project Panel** (materyaller), **Composition Panel** (canlı sahne önizleme), **Timeline Panel** (katmanlar ve zaman çizelgesi) ve **Effects & Presets / Preview** panelleri. Paneller sürüklenerek çalışma alanı kişiselleştirilebilir.',
        points: [
          '**Otomatik Kayıt (`Auto-Save`):** Beklenmedik çökme veya elektrik kesintisinde saatlerce emeğin kaybolmasını önler.',
          '**4 Ana Panel:** `Project` (varlık deposu), `Composition` (sahne monitörü), `Timeline` (katman + zaman), `Tools` (üst araç çubuğu).',
          '**Temel Kısayollar:** `Space` (Oynat/Durdur), `Ctrl+N` (Yeni Kompozisyon), `Ctrl+I` (İçe Aktar), `~` (Tilde — aktif paneli tam ekran yap).'
        ],
        tip: 'Karmaşık bir zaman çizelgesinde rahat çalışmak için imleci Timeline panelinin üzerine getirip `~` (veya Türkçe klavyede `"`/`é`) tuşuna basarak paneli anında tam ekran yapabilirsin.',
        sim: {
          prompt: 'Açılış ayarları ve çalışma alanı (Project / Composition / Timeline) kontrolü: sahne monitörünü `%100` opaklık ve `0°` açıyla hizalayıp doğrula.',
          label: 'Workspace • Auto-Save',
          op: 100,
          br: 105,
          rot: 0,
          bl: 0
        },
        eval: [
          {
            q: 'Görsel efekt yazılımında proje içine aktarılan tüm video, ses, görsel ve kompozisyonların listelendiği panel hangisidir?',
            opts: ['Project Paneli', 'Info Paneli', 'Character Paneli', 'Audio Paneli'],
            ans: 0,
            exp: 'Project paneli projede kullanılan tüm medya varlıklarını ve klasör yapısını barındırır.'
          },
          {
            q: 'Çalışma sırasında elektrik kesintisi veya yazılım kapanmasına karşı emek kaybını önleyen açılış ayarı hangisidir?',
            opts: ['Auto-Save (Otomatik Kaydetme)', 'Invert Colors', 'Grid Snap', 'Motion Blur'],
            ans: 0,
            exp: '`Preferences > Auto-Save` belirli dakika aralıklarıyla projenin yedek kopyalarını otomatik olarak kaydeder.'
          }
        ]
      },
      {
        unit: 'GÖRSEL EFEKT YAZILIMINDA TEMEL DÜZENLEMELER',
        kazanim: 'Görsel efekt yazılımına materyal ekler.',
        topics: [
          '2.3. MATERYAL EKLEMEK',
          '2.3.1. Dosya Aktarmak (Import)',
          '2.3.2. Paneldeki Dosyaları Düzenlemek',
          '2.3.3. Kompozisyon Oluşturmak'
        ],
        mode: 'gfx',
        theory: 'Projeye video, ses, vektör (`.ai`), çok katmanlı `.psd` veya fotoğraf dosyaları **`File > Import` (`Ctrl+I`)** komutuyla ya da sürükle-bırak yöntemiyle aktarılır. Çok katmanlı PSD/AI dosyalarını **Composition — Retain Layer Sizes** seçeneğiyle içe aktarmak, her tasarım katmanını ayrı ayrı canlandırmayı sağlar. Materyaller Project panelinde `Video`, `Ses`, `Görsel` klasörleriyle (Bins) düzenlenir ve **Kompozisyon (Composition)** sahnesi (`1920×1080`, `25/30 fps`, süre) oluşturulur.',
        points: [
          '**Katmanlı İçe Aktarma:** PSD/AI dosyası `Footage` olarak alınırsa tek parça gelir; `Composition - Retain Layer Sizes` seçilirse her katman bağımsız animasyona hazır olur.',
          '**Kompozisyon ayarları:** Full HD (`1920×1080`), kare hızı (`25 fps` PAL / `30 fps` web) ve toplam süre (`0:00:10:00`).',
          '**Klasörleme (Organizasyon):** Project panelinde medya türlerine göre klasörler açmak büyük projelerde karmaşayı önler.'
        ],
        tip: 'Bir videoyu doğrudan "Yeni Kompozisyon" simgesinin üzerine sürüklersen yazılım videonun tam çözünürlüğüne, FPS değerine ve süresine birebir uyan bir kompozisyon oluşturur!',
        sim: {
          prompt: 'Çok katmanlı `.psd` materyalinin (`1920×1080 • 25 fps`) kompozisyona yerleşimini sına: katmanı `%90` opaklıkta inceleyip doğrula.',
          label: 'Comp • 1920×1080 25fps',
          op: 90,
          br: 105,
          rot: 0,
          bl: 0
        },
        eval: [
          {
            q: 'Photoshop’ta (`.psd`) hazırlanan çok katmanlı bir afişi tüm katmanlarını ayrı ayrı canlandırabilmek için nasıl içe aktarmak gerekir?',
            opts: ['Composition – Retain Layer Sizes olarak', 'Tek katmanlı düz JPEG olarak', 'Sadece ses dosyası olarak', 'Metin belgesi olarak'],
            ans: 0,
            exp: '`Composition – Retain Layer Sizes`, her PSD katmanını kendi sınır kutusuyla ayrı bir animasyon katmanı olarak projeye alır.'
          },
          {
            q: 'Full HD (1080p) standart yatay bir video kompozisyonu için piksel boyutu hangisidir?',
            opts: ['640 × 480', '1920 × 1080', '800 × 600', '512 × 512'],
            ans: 1,
            exp: '16:9 Full HD video standardı 1920 piksel genişlik ve 1080 piksel yüksekliktir.'
          }
        ]
      },
      {
        unit: 'GÖRSEL EFEKT YAZILIMINDA TEMEL DÜZENLEMELER',
        kazanim: 'Dönüştürme işlemlerini (transform) uygular.',
        topics: [
          '2.3.4. Araç Çubuğu (Toolbar)',
          '2.4. DÖNÜŞTÜRME (TRANSFORM) İŞLEMLERİ'
        ],
        mode: 'gfx',
        theory: 'Görsel efekt yazılımlarında her katmanın 5 temel **Dönüştürme (Transform)** özelliği bulunur: **Anchor Point (`A`)** (dönüş/ölçekleme merkez noktası), **Position (`P`)** (X–Y konumu), **Scale (`S`)** (boyut yüzdesi), **Rotation (`R`)** (dönme açısı) ve **Opacity (`T`)** (opaklık/saydamlık). Bu 5 özellik hem statik yerleşimde hem anahtar karelerle yapılan hareketli grafik animasyonlarında temel motoru oluşturur.',
        points: [
          '**5 Kısayol (A-P-S-R-T):** `A` (Anchor Point), `P` (Position), `S` (Scale), `R` (Rotation), `T` (Opacity — Transparency’den gelir!).',
          '**Anchor Point önemi:** Bir nesnenin döndürme ve büyüme hareketi her zaman Anchor Point merkezine göre gerçekleşir (`Pan Behind Tool — Y`).',
          '**Orantılı ölçekleme:** Scale yanındaki zincir simgesi açıksa X ve Y birlikte büyür; kapatılırsa nesne yatay/dikey esnetilebilir.'
        ],
        tip: 'Aşağıdaki Katman & Efekt Stüdyosunda **Opaklık** ve **Döndürme (Transform)** sürgülerini oynatarak `T` ve `R` değerlerinin sahnedeki etkisini anlık test et!',
        sim: {
          prompt: 'Transform (A-P-S-R-T) uygulaması: **Opaklık (`T`)** sürgüsünü `%85`’ten `%50` ve `%100` arasında, **Döndürme (`R`)** sürgüsünü `-30°` ile `+30°` arasında test edip `15°` açıda doğrula.',
          label: 'Transform (T & R)',
          op: 85,
          br: 110,
          rot: 15,
          bl: 0
        },
        eval: [
          {
            q: 'After Effects’te bir katmanın Opaklık (`Opacity`) özelliğini zaman çizelgesinde tek tuşla açan klavye kısayolu hangisidir?',
            opts: ['O', 'T', 'P', 'R'],
            ans: 1,
            exp: 'Opacity kısayolu "Transparency" kelimesinden dolayı `T` tuşudur (`P`=Position, `S`=Scale, `R`=Rotation, `A`=Anchor Point).'
          },
          {
            q: 'Bir katmanın döndürülme (Rotation) ve ölçeklenme (Scale) işleminin hangi merkez nokta etrafında yapılacağını belirleyen özellik hangisidir?',
            opts: ['Anchor Point (Bağlantı Noktası)', 'Motion Blur', 'Track Matte', 'Render Queue'],
            ans: 0,
            exp: '`Anchor Point`, nesnenin dönme ve büyüme ekseninin merkez koordinatını belirler.'
          },
          {
            q: 'Zaman çizelgesinde bir katmanın `Position`, `Scale` ve `Rotation` özelliklerini sırasıyla açan üç klavye kısayolu hangisidir?',
            opts: ['P, S ve R', 'A, B ve C', 'X, Y ve Z', 'F1, F2 ve F3'],
            ans: 0,
            exp: 'Temel 5 Transform kısayolu A-P-S-R-T şeklindedir: `A` (Anchor Point), `P` (Position), `S` (Scale), `R` (Rotation), `T` (Opacity).'
          }
        ]
      },
      {
        unit: 'GÖRSEL EFEKT YAZILIMINDA TEMEL DÜZENLEMELER',
        kazanim: 'Görsel efekt yazılımında çıktı (render) alır.',
        topics: [
          '2.5. ÇIKTI (RENDER)',
          '2.5.1. Görsel Efekt Programıyla Render İşlemi',
          '2.5.2. Media Encoder Programıyla Render İşlemi'
        ],
        mode: 'gfx',
        theory: 'Tasarlanan ve canlandırılan kompozisyonun herkesin izleyebileceği standart video dosyasına dönüştürülmesine **Çıktı Alma (Render)** denir. İki ana yöntem vardır: yazılımın yerleşik **Render Queue (`Ctrl+M`)** paneli (yüksek kaliteli kayıpsız/ara kurgu formatları: Apple ProRes, QuickTime, PNG Sequence) ve haricî **Adobe Media Encoder (`Ctrl+Alt+M`)** (web ve sosyal medya için küçük boyutlu yüksek kaliteli **H.264 / `.mp4`** çıktıları).',
        points: [
          '**Çalışma alanı (Work Area):** Zaman çizelgesinde `B` (başlangıç) ve `N` (bitiş) tuşlarıyla yalnızca istenen zaman aralığı render edilebilir.',
          '**H.264 (`.mp4`) avantajı:** Web, YouTube ve mobil cihazlar için en yüksek uyumluluk ve dosya boyutu/kalite dengesini sunar.',
          '**Arka planda render:** Media Encoder kullanmak, çıktı alınırken görsel efekt yazılımında başka bir proje üzerinde çalışmaya devam etmeni sağlar.'
        ],
        tip: 'Şeffaf (saydam) arka planlı bir logo animasyonu alacaksan `.mp4` (H.264) saydamlık desteklemez; `QuickTime (ProRes 4444) — RGB + Alpha` seçmelisin!',
        sim: {
          prompt: 'Alpha kanallı (saydam) vs opak video çıktı testi: **Opaklık** sürgüsünü `%60` (yarı saydam Alpha bindirme) ve `%100` (H.264 tam opak) arasında karşılaştırıp `%100` ile doğrula.',
          label: 'Render • H.264 / Alpha',
          op: 100,
          br: 110,
          rot: 0,
          bl: 0
        },
        eval: [
          {
            q: 'Web ve sosyal medya platformları için düşük dosya boyutunda ve yüksek uyumlulukta `.mp4` video çıktısı almak için yaygın kullanılan kodek hangisidir?',
            opts: ['H.264', 'BMP', 'WAV', 'TXT'],
            ans: 0,
            exp: 'H.264 (MP4), web ve mobil cihazlarda evrensel olarak desteklenen verimli video sıkıştırma standardıdır.'
          },
          {
            q: 'Şeffaf arka planlı (saydam) bir animasyonun başka bir videonun üzerine bindirilebilmesi için çıktı kanalı (Channels) ayarı ne olmalıdır?',
            opts: ['Yalnızca RGB', 'RGB + Alpha', 'Grayscale', 'Mono Audio'],
            ans: 1,
            exp: '`RGB + Alpha` seçeneği renk kanallarının yanında saydamlık (Alpha) bilgisini de videoya kaydeder.'
          },
          {
            q: 'Zaman çizelgesinde 30 saniyelik bir kompozisyonun yalnızca 5. ile 15. saniyeleri arasındaki çalışma alanını (Work Area) render almak için başlangıç ve bitiş sınırları hangi iki kısayolla işaretlenir?',
            opts: ['`B` (başlangıç) ve `N` (bitiş)', '`Ctrl+A` ve `Ctrl+D`', '`P` ve `T`', '`V` ve `Z`'],
            ans: 0,
            exp: 'Zaman imleci istenen noktaya getirilip `B` (Begin) ve `N` (End) tuşlarına basılarak yalnızca seçili Work Area render edilir.'
          }
        ]
      },
      {
        unit: 'HAREKETLİ GÖRÜNTÜLER',
        kazanim: 'Materyallerin kompozisyon zaman çizelgesi panelinde dönüştürme işlemlerini yapar.',
        topics: [
          '3.1. KOMPOZİSYON OLUŞTURMA',
          '3.2. KOMPOZİSYON AYARLARI',
          '3.2.1. Kompozisyona Nesne Eklemek',
          '3.2.2. Kompozisyona Şekil Eklemek',
          '3.2.3. Kompozisyona Dışarıdan Dosya Eklemek',
          '3.2.4. Kompozisyonda Nesneyi Doğru Konumlandırmak',
          '3.2.5. Kompozisyonda Nesnelerin Görünüm Sırası',
          '3.2.6. Kompozisyondaki Nesnenin Transform İşlemleri',
          '3.2.7. Kompozisyonun Ön İzlemesi',
          '3.2.8. Kompozisyona Anahtar Kare Eklemek'
        ],
        mode: 'gfx',
        theory: 'Kompozisyon zaman çizelgesinde (Timeline) bir materyali hareketlendirmek için ilgili Transform özelliğinin solundaki **kronometre (Stopwatch)** simgesine tıklanarak ilk **Anahtar Kare (Keyframe)** oluşturulur. Zaman imleci (CTI — Current Time Indicator) ileri alınır ve değer (konum, açı, boyut veya opaklık) değiştirildiğinde ikinci anahtar kare otomatik eklenir; yazılım aradaki tüm kareleri kendisi hesaplar (**İnterpolasyon**).',
        points: [
          '**Katman görünüm sırası:** Timeline’da üstte bulunan katman sahnede önde, altta bulunan katman arkada görünür.',
          '**Kronometre uyarısı:** Anahtar kareler oluşturulduktan sonra kronometreye tekrar tıklanırsa o özellikteki **tüm anahtar kareler silinir**!',
          '**Önizleme çözünürlüğü:** Ağır sahnelerde önizleme kutusunu `Full` yerine `Half` veya `Quarter` yapmak gerçek zamanlı oynatmayı hızlandırır.'
        ],
        tip: 'Seçili katmanda yalnızca anahtar kare içeren özellikleri hızla görmek için klavyede `U` tuşuna bas!',
        sim: {
          prompt: 'Anahtar kare (Keyframe) interpolasyon pratiği: başlangıç karesini `Opaklık %30, Döndürme -20°` olarak düşünüp bitiş karesine (`%100, 0°`) geçişi sürgülerle simüle edip doğrula.',
          label: 'Keyframe • İnterpolasyon',
          op: 70,
          br: 110,
          rot: -10,
          bl: 0
        },
        eval: [
          {
            q: 'Zaman çizelgesinde bir özelliğin (örneğin Position) canlandırmasını başlatmak ve ilk anahtar kareyi eklemek için hangi simgeye tıklanır?',
            opts: ['Kronometre (Stopwatch)', 'Göz (Görünürlük)', 'Kilit (Lock)', 'Çöp Kutusu'],
            ans: 0,
            exp: 'Özellik adının yanındaki kronometre simgesi tıklandığında zaman içinde değişim (animasyon) aktif olur ve ilk anahtar kare oluşur.'
          },
          {
            q: 'İki anahtar kare arasındaki tüm ara kare konumlarını yazılımın otomatik olarak hesaplamasına ne ad verilir?',
            opts: ['İnterpolasyon (Ara Değer Hesaplama)', 'Sıkıştırma', 'Dilimleme', 'Pikselleştirme'],
            ans: 0,
            exp: 'İnterpolasyon, başlangıç ve bitiş anahtar kareleri arasındaki geçiş karelerini otomatik üretir.'
          }
        ]
      },
      {
        unit: 'HAREKETLİ GÖRÜNTÜLER',
        kazanim: 'Anahtar karelerle dönüştürme ve hareketin hız ve zaman ayarlarını yapar.',
        topics: [
          '3.2.9. Kompozisyondan Anahtar Kareleri Silmek',
          '3.2.10. Kompozisyonda Anahtar Kareleri Taşımak',
          '3.2.11. Kompozisyonda Grafik Editör Kullanmak'
        ],
        mode: 'gfx',
        theory: 'Varsayılan doğrusal (**Linear**) anahtar kareler sabit hızla robotik bir hareket üretir. Doğal ve akıcı animasyonlar için **Easy Ease (`F9`)** uygulanarak hareketin yumuşak başlayıp yumuşak durması sağlanır. **Grafik Editör (Graph Editor)** içindeki **Hız Grafiği (Speed Graph)** eğrileriyle hızlanma–yavaşlama ivmesi hassasça şekillendirilir; iki anahtar kare birbirine yaklaştırılırsa hareket hızlanır, uzaklaştırılırsa yavaşlar.',
        points: [
          '**Zaman–Hız ilişkisi:** İki anahtar kare arasındaki mesafe azaldıkça hareket **hızlanır**, mesafe arttıkça hareket **yavaşlar**.',
          '**Easy Ease (`F9`):** Doğrusal elmas anahtar kareyi kum saati simgesine çevirerek doğal ivmelenme (ease-in / ease-out) kazandırır.',
          '**Graph Editor:** `Speed Graph` hız eğrisini, `Value Graph` ise sayısal değer değişimini görsel tutamaçlarla (Bezier) kontrol eder.'
        ],
        tip: 'Animasyonun süresini bozmadan orantılı hızlandırmak istersen tüm anahtar kareleri seç, `Alt` tuşuna basılı tutarak en sondaki anahtar kareyi sola çek!',
        sim: {
          prompt: 'Easy Ease (`F9`) & hızlanma bulanıklığı testi: hızlı orta kareyi simüle etmek için **Döndürme**yi `20°` ve **Bulanıklık**ı `1.5 px` (Motion Blur etkisi) yapıp duruşta `0° / 0 px` olarak doğrula.',
          label: 'Easy Ease (F9) • Graph',
          op: 100,
          br: 110,
          rot: 20,
          bl: 1.5
        },
        eval: [
          {
            q: 'İki anahtar kare arasındaki zaman mesafesi kısaltıldığında (birbirine yaklaştırıldığında) animasyonun hızı nasıl değişir?',
            opts: ['Yavaşlar', 'Hızlanır', 'Değişmez', 'Tersine döner'],
            ans: 1,
            exp: 'Aynı mesafe daha kısa sürede kat edildiği için hareket hızlanır.'
          },
          {
            q: 'Robotik sabit hızlı hareketi yumuşak başlayıp yumuşak duran doğal bir ivmeye dönüştüren `F9` komutu hangisidir?',
            opts: ['Easy Ease', 'Delete Layer', 'Pre-compose', 'Motion Tile'],
            ans: 0,
            exp: '`Easy Ease (F9)`, anahtar karelere hızlanma ve yavaşlama eğrisi kazandırarak doğal animasyon akışı sağlar.'
          },
          {
            q: 'Bir animasyondaki 4 anahtar karenin aralarındaki göreceli zamanlama oranını bozmadan tüm hareketi orantılı biçimde hızlandırmak için hangi yöntem kullanılır?',
            opts: [
              'Tüm anahtar kareleri seçip `Alt` tuşuna basılı tutarak en sondaki anahtar kareyi sola doğru sürüklemek',
              'Kronometre simgesine tıklayıp anahtar kareleri silmek',
              'Katmanın opaklığını sıfırlamak',
              'Kompozisyon boyutunu 4K yapmak'
            ],
            ans: 0,
            exp: '`Alt` tuşuyla uç anahtar kareyi sürüklemek (Roving/Proportional Stretch) aradaki tüm anahtar karelerin oranını koruyarak süreyi daraltır.'
          }
        ]
      },
      {
        unit: 'HAREKETLİ GÖRÜNTÜLER',
        kazanim: 'Birden fazla materyali kullanarak katman düzenlemesi yapabilir.',
        topics: [
          '3.3. KATMANLAR',
          '3.3.1. Kompozisyona Layer Menüsünden Katman Eklemek',
          '3.3.2. Layer Menüsünden Katman Özelliklerini Değiştirmek',
          '3.3.3. Katman Stilleri (Layer Styles)',
          '3.3.4. Pre-composition Oluşturmak'
        ],
        mode: 'gfx',
        theory: 'Çok katmanlı kompozisyonlarda `Layer > New` menüsüyle **Solid** (düz renk zemin), **Text**, **Shape**, **Adjustment Layer**, **Null Object**, **Camera** ve **Light** katmanları eklenir. Birbiriyle ilişkili birden fazla katmanı tek bir temiz katman altında toplamak için **Pre-compose (`Ctrl+Shift+C`)** kullanılır; böylece grup halindeki tüm katmanlara aynı anda tek bir transform, maske veya efekt uygulanabilir.',
        points: [
          '**Pre-composition (`Ctrl+Shift+C`):** Grafik yazılımlarındaki "Akıllı Nesne / Grup" mantığının hareketli grafik karşılığıdır; iç içe düzenli mimari kurar.',
          '**Katman anahtarları (Switches):** `Solo` (sadece bu katmanı gör), `Shy` (kalabalık katmanı listeden gizle), `Motion Blur` (hareket bulanıklığı ekle) ve `3D Layer` küpü.',
          '**Katman Stilleri:** `Drop Shadow`, `Stroke`, `Gradient Overlay` gibi görsel stiller hareketli katmanlara da uygulanabilir.'
        ],
        tip: 'Hızlı hareket eden nesnelerde **Motion Blur** düğmesini (hem katmanda hem zaman çizelgesi üst çubuğunda) açmak sinematik akıcılık katar.',
        sim: {
          prompt: 'Pre-composition & Motion Blur uygulaması: gruplanmış alt kompozisyona `1.5 px` hareket bulanıklığı ve `%90` opaklık uygulayıp ortak katman dönüşümünü doğrula.',
          label: 'Pre-Comp • Motion Blur',
          op: 90,
          br: 110,
          rot: 8,
          bl: 1.5
        },
        eval: [
          {
            q: 'Zaman çizelgesindeki 5 ayrı logo ve metin katmanını tek bir düzenli alt kompozisyon altında gruplamak için hangi komut kullanılır?',
            opts: ['Pre-compose (Ctrl+Shift+C)', 'Delete', 'Export Audio', 'Crop'],
            ans: 0,
            exp: '`Pre-compose`, seçili katmanları yeni bir iç kompozisyon haline getirerek tek bir katman gibi yönetmeni sağlar.'
          },
          {
            q: 'Sahnede hızlı hareket eden bir katmana gerçek kameradaki gibi doğal hareket bulanıklığı ekleyen katman anahtarı hangisidir?',
            opts: ['Motion Blur', 'Solo', 'Lock', 'Audio Mute'],
            ans: 0,
            exp: '`Motion Blur` anahtarı hızla yer değiştiren nesnelere fiziksel kamera deklanşör bulanıklığı ekler.'
          }
        ]
      },
      {
        unit: 'HAREKETLİ GÖRÜNTÜLER',
        kazanim: 'Materyallerin etiketlerini(label) kompozisyon süresine göre uzatır, kısaltır.',
        topics: [
          '3.4. ZAMAN CETVELİ (TIMELINE)',
          '3.4.1. Zaman Cetvelinin İşlevleri'
        ],
        mode: 'gfx',
        theory: 'Zaman cetvelinde (**Timeline**) her katmanın sahnede ne zaman başlayıp ne zaman biteceğini renkli **Katman Çubuğu (Layer Bar / Label)** gösterir. Katmanın giriş noktası (`In Point` — **`Alt + [`** veya **`[`**, başa hizala) ve çıkış noktası (`Out Point` — **`Alt + ]`** veya **`]`**) kompozisyon süresine göre kısaltılıp uzatılabilir. Katmanları **`Ctrl+Shift+D`** ile tam zaman imlecinden ikiye bölmek (Split) ve renk etiketleriyle (Label Colors) gruplamak kurgu düzenini kusursuzlaştırır.',
        points: [
          '**Kırpma (Trim):** `Alt + [` katmanın başını imleçten kırpar, `Alt + ]` sonunu imleçten kırpar.',
          '**Taşıma (Move):** `[` tuşu katmanın başlangıcını, `]` tuşu ise bitişini kırmadan doğrudan zaman imlecine taşır.',
          '**Bölme (Split) & Renk Etiketi:** `Ctrl+Shift+D` katmanı imleçten ikiye böler; renk etiketleri ses, metin ve video katmanlarını görsel olarak ayırır.'
        ],
        tip: 'Video klipleri orijinal sürelerinden daha uzun çekilemezken, `Shape`, `Text`, `Solid` ve sabit görseller kompozisyonun sonuna kadar sınırsız uzatılabilir.',
        sim: {
          prompt: 'Zaman cetveli (Timeline) giriş/çıkış (`In/Out`) geçiş testi: katmanın sahneye yumuşak girişini (`Fade-In`) simüle etmek için opaklığı `%25` → `%100` aralığında dene ve `%100` ile doğrula.',
          label: 'Timeline • In/Out Split',
          op: 80,
          br: 105,
          rot: 0,
          bl: 0
        },
        eval: [
          {
            q: 'Zaman çizelgesinde seçili katmanı zaman imlecinin (CTI) bulunduğu noktadan iki ayrı katmana bölmek için hangi kısayol kullanılır?',
            opts: ['Ctrl + Shift + D', 'Ctrl + A', 'Ctrl + S', 'Alt + F4'],
            ans: 0,
            exp: '`Ctrl + Shift + D` (Split Layer) seçili katmanı imleç konumundan keserek iki bağımsız katmana ayırır.'
          },
          {
            q: 'Zaman çizelgesindeki katmanlara farklı renk etiketleri (Label) atamanın temel faydası nedir?',
            opts: ['Video çözünürlüğünü 4K’ya çıkarır', 'Çok katmanlı projelerde metin, ses ve efekt katmanlarını görsel olarak hızla ayırt etmeyi sağlar', 'Dosya boyutunu yarıya indirir', 'Katmanı otomatik siler'],
            ans: 1,
            exp: 'Renk etiketleri büyük projelerde benzer türdeki katmanları kolayca bulmayı ve tek tıkla "Select Label Group" ile seçmeyi sağlar.'
          }
        ]
      },
      {
        unit: 'HAREKETLİ GÖRÜNTÜLER',
        kazanim: 'Kompozisyona uygun hazırlanan yazıları dönüştürme işlemleriyle uygular.',
        topics: [
          '3.5. YAZI OLUŞTURMA',
          '3.5.1. Kompozisyona Yazı Katmanı Eklemek',
          '3.5.2. Yazı Katmanı ve Özellikleri',
          '3.5.3. Text Açılır Menüsü',
          '3.5.4. Transform Açılır Menüsü',
          '3.5.5. Yazı Katmanının Composition Ekranında Hizalanması'
        ],
        mode: 'gfx',
        theory: 'Kinetik tipografi ve video alt başlıkları için **Yazı Katmanı (`Text Layer`)** oluşturulur. Standart `Transform` özelliklerine ek olarak **Text > Animate** menüsündeki **Metin Canlandırıcıları (Text Animators)** sayesinde metinler harf harf, kelime kelime veya satır satır (daktilo efekti, sıçrayarak giriş, opaklık açılımı) canlandırılabilir. **Align (Hizalama)** paneli yazının kompozisyon ekranında yatay ve dikey tam ortalanmasını sağlar.',
        points: [
          '**`Text Animator` + `Range Selector`:** Harflerin tek tek aşağıdan yukarı süzülerek veya harf aralığı açılarak ekrana girmesini sağlar.',
          '**`Source Text` anahtar karesi:** Zaman içinde metnin içeriğini (örn. geri sayım 3 → 2 → 1) doğrudan değiştirmeye yarar.',
          '**Hizalama & Güvenli Alan (Title Safe):** `Align` paneliyle ortalama yapılır; alt bant yazıları ekran kenarına yapışmaması için Title Safe sınırları içinde tutulur.'
        ],
        tip: 'Videolarda ekrana gelen bir yazının okunabilmesi için ekranda kalma süresi en az normal okuma hızının 1.5 katı olmalıdır.',
        sim: {
          prompt: 'Kinetik tipografi (`Text Animator`) önizlemesi: başlık katmanının parlaklığını `%125` yaparak yüksek okunabilirlik kontrastı oluştur ve `0°` hizalı hâlde doğrula.',
          label: 'Kinetik Yazı • Align',
          op: 100,
          br: 125,
          rot: 0,
          bl: 0
        },
        eval: [
          {
            q: 'Bir başlık metninin tüm blok halinde değil, harf harf veya kelime kelime sırayla ekrana gelmesini sağlayan özellik hangisidir?',
            opts: ['Text Animator ve Range Selector', 'Crop Tool', 'Lens Flare', 'Audio Gain'],
            ans: 0,
            exp: '`Text > Animate` içindeki `Range Selector`, efektin harf, kelime veya satır bazında sırayla uygulanmasını yönetir.'
          },
          {
            q: 'Bir yazı katmanını kompozisyon sahnesinin tam yatay ve dikey merkezine yerleştirmek için hangi panel kullanılır?',
            opts: ['Align (Hizalama) Paneli', 'History Paneli', 'Audio Paneli', 'Render Queue'],
            ans: 0,
            exp: '`Align` panelindeki "Align Horizontally" ve "Align Vertically" düğmeleri katmanı kompozisyon merkezine kusursuz hizalar.'
          }
        ]
      },
      {
        unit: 'HAREKETLİ GÖRÜNTÜLER',
        kazanim: 'Kompozisyona uygun eklenen şekillerin katman özellikleri kullanılarak dönüştürme animasyonları yapar.',
        topics: [
          '3.6. ŞEKİL OLUŞTURMAK',
          '3.6.1. Temel Şekil Araçlarıyla Şekil Oluşturmak',
          '3.6.2. Kalem Aracıyla Özel Şekiller Oluşturmak',
          '3.6.3. Çizilen Şeklin Köşelerini Eğimli Yüzeyler Hâline Dönüştürmek',
          '3.6.4. Çizilen Şekle Yeni Köşeler Eklemek ve Köşeleri Silmek',
          '3.6.5. Şekil Katmanına Eklenebilen Düzenleyiciler',
          '3.6.6. Kukla Aracı (Puppet Pin Tool)'
        ],
        mode: 'gfx',
        theory: '**Şekil Katmanları (`Shape Layers`)**, tamamen vektörel oldukları için ne kadar büyütülürse büyütülsün keskinliğini kaybetmez. Dikdörtgen, Elips, Çokgen veya **Kalem (`Pen Tool — G`)** ile çizilen şekillere **Trim Paths** (çizginin kendiliğinden çizilme efekti), **Repeater** (dairesel/ızgara çoğaltma), **Wiggle Paths** ve **Round Corners** gibi güçlü düzenleyiciler eklenir. Ayrıca **Kukla Aracı (`Puppet Pin Tool`)**, karakter veya nesnelere eklem iğneleri yerleştirerek esnek bükülme animasyonu üretir.',
        points: [
          '**Katman seçili değilken çizim:** Timeline’da hiçbir katman seçili değilken şekil aracıyla çizim yaparsan yeni `Shape Layer` oluşur; katman seçiliyken çizersen **Maske** oluşur!',
          '**`Trim Paths`:** `Start` ve `End` değerlerini %0’dan %100’e anahtar kareleyerek logo kontur çizimi ve infografik grafikleri oluşturur.',
          '**`Puppet Pin Tool`:** Karakter kolu, bayrak veya bitki gibi organik esnek hareketler için deformasyon iğneleri koyar.'
        ],
        tip: 'Şekil çizecekken yanlışlıkla maske çiziyorsan Timeline’da boş bir alana tıklayıp (`F2`) tüm seçimleri kaldır ve tekrar çiz!',
        sim: {
          prompt: 'Vektör `Shape Layer` (`Trim Paths` & `Puppet Pin`) dönüştürme testi: şekli `-18°` ile `+18°` arasında esnetip döndürerek dinamik açıyı incele ve doğrula.',
          label: 'Shape • Trim Paths',
          op: 100,
          br: 115,
          rot: 18,
          bl: 0
        },
        eval: [
          {
            q: 'Bir şekil katmanının dış çizgisinin (Stroke) %0’dan %100’e doğru kendi kendine çiziliyormuş gibi animasyonunu yapan düzenleyici hangisidir?',
            opts: ['Trim Paths', 'Gaussian Blur', 'Audio Levels', 'Keylight'],
            ans: 0,
            exp: '`Trim Paths` düzenleyicisi bir vektör yolunun başlangıç ve bitiş yüzdesini zaman içinde canlandırır.'
          },
          {
            q: 'Timeline’da bir video veya görsel katmanı seçiliyken Dikdörtgen (Rectangle) aracıyla çizim yapıldığında ne oluşur?',
            opts: ['Yeni bir şekil katmanı', 'Seçili katman üzerinde bir Maske (Mask)', 'Yeni bir kamera', 'Yeni bir ses katmanı'],
            ans: 1,
            exp: 'Mevcut bir katman seçiliyken şekil veya kalem araçları yeni Shape Layer yerine o katmana **Maske** oluşturur.'
          }
        ]
      },
      {
        unit: 'HAREKETLİ GÖRÜNTÜLER',
        kazanim: 'Nesnelerin birbirini takip etmesini sağlar.',
        topics: [
          '3.7. HAREKET TAKİBİ',
          '3.7.1. Parent (Ebeveyn) Özelliğiyle Hareket Takibi',
          '3.7.2. Null Object Özelliğiyle Katmanları Birbirine Bağlamak'
        ],
        mode: 'gfx',
        theory: 'Birden fazla katmanın eşgüdümlü hareket etmesi için **Parenting (Ebeveyn–Çocuk İlişkisi)** kurulur: çocuk katmanın spiral **Pick Whip** simgesi ebeveyn katmana sürüklenir. Ebeveyn taşındığında, döndürüldüğünde veya büyütüldüğünde çocuk katman onu birebir takip eder; üstelik çocuk katman kendi yerel hareketini de yapabilir (örn. araba ilerlerken tekerleklerin kendi ekseninde dönmesi). Görünmeyen bir kontrol merkezine ihtiyaç duyulduğunda **`Null Object`** kullanılır.',
        points: [
          '**Ebeveyn–Çocuk (Parent–Child):** `Position`, `Scale` ve `Rotation` ebeveynden çocuğa aktarılır; **`Opacity` aktarılmaz**!',
          '**`Null Object` (Boş Nesne):** Render çıktısında görünmeyen ancak tüm bağlı katmanları tek merkezden hareket ettiren sanal kumanda katmanıdır.',
          '**Hiyerarşik zincir:** Omuz → Dirsek → Bilek şeklinde karakter kolu zinciri Parenting ile kurulur.'
        ],
        tip: 'Sahnedeki 10 katmanı aynı anda kaydırıp büyütmek istiyorsan hepsini tek bir `Null Object`’e bağla ve yalnızca Null Object’e anahtar kare ver!',
        sim: {
          prompt: 'Parent–Child (`Null Object`) takibi: `Rotation` (`+25°`) çocuğa aktarılırken `Opacity` aktarılmaz — bu farkı düşünerek `25°` döndürme ve `%95` opaklıkta doğrula.',
          label: 'Parent • Null Object',
          op: 95,
          br: 110,
          rot: 25,
          bl: 0
        },
        eval: [
          {
            q: 'Parent (Ebeveyn) katmanın aşağıdaki Transform özelliklerinden hangisi kendisine bağlı olan Child (Çocuk) katmana aktarılmaz?',
            opts: ['Position (Konum)', 'Scale (Ölçek)', 'Rotation (Döndürme)', 'Opacity (Opaklık)'],
            ans: 3,
            exp: 'Parenting ilişkisinde Position, Scale ve Rotation çocuğa aktarılırken `Opacity` her katmanda bağımsız kalır.'
          },
          {
            q: 'Render alındığında videoda görünmeyen ancak birden fazla katmanı tek merkezden ortak hareket ettirmek için kullanılan yardımcı katman hangisidir?',
            opts: ['Null Object', 'Solid Layer', 'Text Layer', 'Audio Track'],
            ans: 0,
            exp: '`Null Object` görünmez bir dönüştürme kontrolcüsüdür ve birden fazla katmanın ortak ebeveyni olarak kullanılır.'
          }
        ]
      },
      {
        unit: 'MASKELEME TEKNİKLERİ',
        kazanim: 'Farklı katmanlarda oluşturulan maskeleme alanları birleştirerek görüntüler oluşturur.',
        topics: [
          '4.1. MASKELEME (MASK)',
          '4.1.1. Shape Nesnesi Kullanarak Maskelemek',
          '4.1.2. Pen Aracını Kullanarak Maskelemek',
          '4.1.3. Track Matte Yöntemiyle Maskelemek'
        ],
        mode: 'gfx',
        theory: '**Maskeleme (Mask)**, bir katmanın yalnızca seçilen sınırlar içindeki kısmının görünmesini veya gizlenmesini sağlar. Maskeler şekil araçları veya **Pen Tool** ile çizilir; birden fazla maske `Add` (ekle), `Subtract` (çıkar), `Intersect` (kesişim) modlarıyla birleştirilebilir ve `Mask Feather` ile kenarları yumuşatılır. Ayrıca **Track Matte (`Alpha Matte` / `Luma Matte`)** yöntemiyle bir katmanın (örn. metin veya şekil) sınırları başka bir videonun penceresi haline getirilebilir.',
        points: [
          '**Maske kısayolları:** `M` (Mask Path), `F` (Mask Feather — yumuşatma), `MM` (tüm maske özellikleri).',
          '**Maske modları:** `Add` alanı gösterir, `Subtract` alanı oyup gizler, `Inverted` maskeyi tersine çevirir.',
          '**Track Matte:** Üstteki (veya seçilen) katmanın şeffaflık (`Alpha`) veya parlaklık (`Luma`) bilgisiyle alttaki videoyu maskeler; böylece video metnin içinde oynar!'
        ],
        tip: 'Hareketli bir nesnenin arkasından yazı geçirmek için videonun kopyasına `Mask Path` anahtar kareleri veya `Track Matte` uygulamak sinematik geçiş efektlerinin sırrıdır.',
        sim: {
          prompt: 'Mask Feather (`F`) & `Track Matte` kenar yumuşatma testi: **Bulanıklık (Blur)** değerini `0 px` (keskin maske) ile `3 px` (yumuşak `Mask Feather`) arasında kıyaslayıp `2 px` değerinde doğrula.',
          label: 'Mask • Alpha Matte',
          op: 90,
          br: 105,
          rot: 0,
          bl: 2
        },
        eval: [
          {
            q: 'Bir videonun yalnızca büyük bir başlık yazısının harfleri içinde oynatılmasını sağlayan profesyonel maskeleme yöntemi hangisidir?',
            opts: ['Track Matte (Alpha Matte)', 'Noise Reduction', 'Audio Fade', 'Speed Graph'],
            ans: 0,
            exp: 'Track Matte (`Alpha Matte`), metin katmanının dolgu sınırlarını alttaki video katmanı için şeffaflık penceresi olarak kullanır.'
          },
          {
            q: 'Çizilen bir maskenin keskin kenarlarını yumuşatarak arka planla doğal kaynaşmasını sağlayan özellik hangisidir?',
            opts: ['Mask Feather (`F`)', 'Mask Lock', 'Scale', 'Rotation'],
            ans: 0,
            exp: '`Mask Feather` maske sınırında pikselleri kademeli saydamlaştırarak yumuşak geçiş oluşturur.'
          }
        ]
      },
      {
        unit: 'MASKELEME TEKNİKLERİ',
        kazanim: 'Renk ayrıştırma işlemleriyle (keying) oluşmuş görüntüleri kullanarak yeni görüntüler oluşturur.',
        topics: [
          '4.2. YEŞİL PERDE (GREENBOX) TEKNOLOJİSİ'
        ],
        mode: 'gfx',
        theory: '**Renk Ayrıştırma (Chroma Keying / Greenbox)**, tek tip yeşil (veya mavi) perde önünde çekilen görüntülerden arka plan rengini saydamlaştırıp yerine sanal stüdyo, hava durumu haritası veya 3B sahne yerleştirme tekniğidir. İnsan teninde yeşil pigment bulunmadığı için yeşil perde en yaygın tercihtir. Yazılımda **`Keylight (1.2)`** efektiyle **Screen Colour** seçilir, **Screen Matte** (`Clip Black` / `Clip White`) ile temiz siyah-beyaz maske elde edilir ve **Spill Suppressor** ile kenarlardaki yeşil yansımalar temizlenir.',
        points: [
          '**Çekim kalitesi:** Perde kırışıksız ve homojen aydınlatılmalı, özne perdeye çok yakın durmamalıdır (yeşil ışık sıçramasını — spill — önlemek için).',
          '**`Screen Matte` kontrolü:** Arka plan tamamen siyah (`0`), özne tamamen beyaz (`255`) olacak şekilde `Clip Black` ve `Clip White` ayarlanır.',
          '**Renk uyumu:** Arka plan değiştirildikten sonra öznenin renk sıcaklığı ve ışığı yeni sahneye uyarlanmalıdır (Color Matching).'
        ],
        tip: 'Çekimde oyuncu yeşil kıyafet giyiyorsa yeşil perde yerine **Mavi Perde (Bluebox)** kullanılır; aksi halde kıyafet de arka planla birlikte şeffaflaşır!',
        sim: {
          prompt: 'Greenbox (`Keylight`) sonrası sahne uyumu (Color Matching): arka plan değişimi sonrası parlaklığı `%115` ve yumuşak kenar uyumunu `0.5 px` blur ile test edip doğrula.',
          label: 'Chroma Key • Keylight',
          op: 100,
          br: 115,
          rot: 0,
          bl: 0.5
        },
        eval: [
          {
            q: 'Görsel efekt çekimlerinde arka plan ayrıştırma için en yaygın olarak yeşil perdenin (Greenbox) seçilmesinin temel nedeni nedir?',
            opts: ['İnsan ten tonunda doğal yeşil pigment bulunmaması ve dijital kamera sensörlerinin yeşile yüksek duyarlılığı', 'Yeşil kumaşın kamerayı hızlandırması', 'Diğer renklerin kaydedilememesi', 'Sadece siyah-beyaz kameralarda çalışması'],
            ans: 0,
            exp: 'Yeşil renk insan teninden net biçimde ayrılır ve dijital kamera sensörlerinde (Bayer filtresi) yeşil kanalı en yüksek detay bilgisini taşır.'
          },
          {
            q: 'Yeşil perde temizlendikten sonra oyuncunun saç ve omuz kenarlarında kalan yeşil ışık yansımasını gideren işlem hangisidir?',
            opts: ['Spill Suppression (Renk Sıçraması Giderme)', 'Crop', 'Repeater', 'Trim Paths'],
            ans: 0,
            exp: 'Spill Suppressor, perdeden nesnenin kenarlarına yansıyan yeşil renk taşmasını nötrleştirir.'
          },
          {
            q: 'Yeşil perde çekimi sırasında oyuncunun perdeye çok yakın durması hangi görüntü kusuruna yol açar?',
            opts: [
              'Perdeden yansıyan yeşil ışığın oyuncunun kenarlarına sıçramasına (green spill) ve perdeye gölge düşmesine',
              'Videonun kare hızının 120 fps\'ye çıkmasına',
              'Ses kaydının tamamen silinmesine',
              'Dosya formatının PNG\'ye dönmesine'
            ],
            ans: 0,
            exp: 'Özne ile perde arasında en az 1.5–2 metre mesafe bırakmak perde üzerinde gölge oluşmasını ve yeşil ışık sıçramasını (spill) önler.'
          }
        ]
      },
      {
        unit: 'MASKELEME TEKNİKLERİ',
        kazanim: 'Farklı katmanlarda oluşturulan görüntülerle yeni görüntüler oluşturur.',
        topics: [
          '4.3. ROTO BRUSH ARACI MASKELEME VE ROTOSKOP'
        ],
        mode: 'gfx',
        theory: 'Yeşil perde olmadan çekilmiş normal bir videoda hareketli bir insanı veya nesneyi arka plandan ayırma işlemine **Rotoskop (Rotoscoping)** denir. Klasik kare-kare elle maskeleme yerine modern görsel efekt yazılımlarındaki **`Roto Brush`** aracı, yapay zekâ destekli kenar algılamayla ön planı yeşil fırça darbesiyle seçer, `Alt` tuşlu kırmızı fırçayla hatalı bölgeleri çıkarır ve seçim tüm kareler boyunca otomatik takip edilir. **`Refine Edge`** saç ve tüy gibi ince detayları korur.',
        points: [
          '**Layer Panelinde çalışma:** `Roto Brush` Composition panelinde değil, katmana çift tıklanarak açılan **Layer Paneli** üzerinde uygulanır.',
          '**Yeşil (+Ekle) / Kırmızı (`Alt` -Çıkar):** Fırça ile özne kaba hatlarıyla işaretlenir; her birkaç karede bir kenar kayması kontrol edilerek düzeltilir.',
          '**`Freeze` (Dondur) adımı:** Rotoskop tamamlandığında `Freeze` düğmesine basılarak hesaplama önbelleğe kilitlenir ve bilgisayarın tekrar tekrar hesap yapması önlenir.'
        ],
        tip: 'Rotoskop işlemini bitirdikten sonra mutlaka **Freeze** butonuna bas; aksi halde sahnede başka bir efekt değiştirdiğinde Roto Brush tüm kareleri baştan hesaplar!',
        sim: {
          prompt: '`Roto Brush` & `Refine Edge` kenar yumuşatma kontrolü: ayrıştırılan ön plan katmanına `1 px` ince kenar yumuşatması ve `%100` opaklık uygulayıp doğrula.',
          label: 'Roto Brush • Freeze',
          op: 100,
          br: 108,
          rot: 0,
          bl: 1
        },
        eval: [
          {
            q: 'Yeşil perde kullanılmadan çekilmiş bir videodan hareketli bir kişiyi arka plandan ayırmak için kullanılan araç hangisidir?',
            opts: ['Roto Brush (Rotoskop Aracı)', 'Paint Bucket', 'Type Tool', 'Slice Tool'],
            ans: 0,
            exp: '`Roto Brush` yeşil perde olmayan görüntülerde hareketli ön plan nesnesini kareler boyunca arka plandan ayrıştırır.'
          },
          {
            q: '`Roto Brush` ile yapılan rotoskop işlemini tamamladıktan sonra hesaplamaları kilitleyip performansı artırmak için hangi düğmeye basılır?',
            opts: ['Freeze (Dondur)', 'Delete', 'Invert', 'Reset'],
            ans: 0,
            exp: '`Freeze` düğmesi Roto Brush maske bilgisini belleğe/diske sabitler ve gereksiz yeniden hesaplamaları önler.'
          }
        ]
      },
      {
        unit: 'GÖRÜNTÜ EFEKTİ OLUŞTURMA',
        kazanim: 'Belirlenen efektlerin oluşturulan alana göre sıralama ve ayarlarını yapar.',
        topics: [
          '5.1. EFEKTLER',
          '5.1.1. Efektlerin Nesnelere Eklenmesi',
          '5.1.2. Effect Control Paneli',
          '5.1.3. Adjusment Layer ve Efekt Kontrolü'
        ],
        mode: 'gfx',
        theory: '**Effects & Presets** panelinden seçilen efektler (renk düzeltme `Lumetri Color`, ışıma `Glow`, bulanıklık `Gaussian Blur`, bozulma `Turbulent Displace` vb.) katmanlara sürüklenerek uygulanır ve **Effect Controls** panelinden yönetilir. Efektler **yukarıdan aşağıya sırayla** işlendiğinden sıralama sonucu doğrudan değiştirir. Bir efekti tek tek onlarca katmana kopyalamak yerine en üste konulan **`Adjustment Layer` (Ayar Katmanı)** altındaki tüm katmanları aynı anda etkiler.',
        points: [
          '**İşleme sırası:** Önce `Gaussian Blur` sonra `Glow` uygulamak ile önce `Glow` sonra `Blur` uygulamak farklı görsel sonuçlar üretir.',
          '**`Adjustment Layer`:** Altında kalan bütün katmanlara tek merkezden sinematik renk tonlaması (Color Grading) veya vinyet uygulamanın en temiz yoludur.',
          '**Animasyonlu efektler:** `Effect Controls` içindeki her parametrenin kronometresiyle efekt şiddeti zaman içinde değiştirilebilir.'
        ],
        tip: 'Stüdyoda parlaklık, bulanıklık ve opaklık efektlerini birlikte değiştirerek birden fazla görsel parametrenin birleşik etkisini anında gözlemle!',
        sim: {
          prompt: '`Adjustment Layer` efekt zinciri testi: **Parlaklık** `%135` (Glow/Lumetri etkisi), **Opaklık** `%85` ve **Bulanıklık** `1.5 px` bileşimiyle efekt sırasının görünümünü test edip doğrula.',
          label: 'Adjustment Layer • FX',
          op: 85,
          br: 135,
          rot: 0,
          bl: 1.5
        },
        eval: [
          {
            q: 'Zaman çizelgesinde kendi altında bulunan tüm katmanlara tek seferde renk derecelendirme veya efekt uygulamak için hangi katman türü eklenir?',
            opts: ['Adjustment Layer (Ayar Katmanı)', 'Null Object', 'Audio Layer', 'Guide Layer'],
            ans: 0,
            exp: '`Adjustment Layer` üzerine eklenen efektler, sıralamada kendisinin altında yer alan tüm katmanları etkiler.'
          },
          {
            q: 'Effect Controls panelinde bir katmana eklenmiş birden fazla efekt hangi sırayla işlenir?',
            opts: ['Yukarıdan aşağıya doğru', 'Aşağıdan yukarıya doğru', 'Alfabetik sırayla', 'Rastgele sırayla'],
            ans: 0,
            exp: 'Görsel efekt motoru her katmandaki efekt zincirini Effect Controls listesindeki yukarıdan aşağıya sırayla uygular.'
          }
        ]
      },
      {
        unit: 'GÖRÜNTÜ EFEKTİ OLUŞTURMA',
        kazanim: 'Çalışmaya uygun kamerayı ayarlayarak konumlandırıp hareketlendirilmesini yapar.',
        topics: [
          '5.1.4. Plugin Eklemek',
          '5.2. SAHNEDE KAMERA'
        ],
        mode: 'gfx',
        theory: '2B katmanlara **3B Katman (3D Layer)** özelliği açıldığında X ve Y’nin yanına **Z (derinlik)** ekseni eklenir. Bu 3B sahnede gerçek sinema kamerası gibi gezinmek için **`Layer > New > Camera`** ile sanal kamera oluşturulur. **Two-Node Camera** bir odak hedefine (`Point of Interest`) bakarak dönerken, **One-Node Camera** serbest uçuş hareketleri için uygundur. Kamera ayarlarında **Odak Uzaklığı (`Focal Length`: 35mm, 50mm)** ve **Alan Derinliği (`Depth of Field`)** ile profesyonel sinematik derinlik elde edilir.',
        points: [
          '**3B ön koşulu:** Bir kameranın katmanı derinlik içinde etkileyebilmesi için o katmanın `3D Layer` küp anahtarı mutlaka açık olmalıdır.',
          '**Kamera kontrolü:** Kamerayı bir `3D Null Object`’e bağlamak (Parenting), pürüzsüz yörünge (orbit) ve kaydırma (dolly) hareketleri üretmenin en pratik yoludur.',
          '**Eklentiler (Plugins):** Üçüncü parti eklentiler (Element 3D, Optical Flares, Trapcode vb.) sahneye gelişmiş parçacık ve 3B yetenekler katar.'
        ],
        tip: '3B sahnede katmanların derinlik (Z) mesafelerini görmek için Composition altındaki görünüm menüsünü `2 Views` (Active Camera + Top View) olarak aç!',
        sim: {
          prompt: '3B Kamera **Alan Derinliği (Depth of Field)** simülasyonu: odak dışındaki arka katmanı simüle etmek için **Bulanıklık**ı `3.5 px` ve kamera yörünge eğimini `-10°` yapıp doğrula.',
          label: '3D Camera • DoF 50mm',
          op: 100,
          br: 110,
          rot: -10,
          bl: 3.5
        },
        eval: [
          {
            q: 'Sahnede oluşturulan bir sanal kameranın bir katmanı 3B derinlik içinde görebilmesi için o katmanda hangi anahtar etkin olmalıdır?',
            opts: ['3D Layer (3B Katman) anahtarı', 'Audio Mute', 'Shy', 'Lock'],
            ans: 0,
            exp: 'Yalnızca `3D Layer` etkinleştirilmiş katmanlar Z eksenine sahip olur ve 3B kamera hareketlerine tepki verir.'
          },
          {
            q: 'Gerçek kamera lenslerinde olduğu gibi odak mesafesi dışındaki ön veya arka plan nesnelerinin yumuşakça bulanıklaşmasını sağlayan kamera özelliği hangisidir?',
            opts: ['Depth of Field (Alan Derinliği)', 'Frame Rate', 'Audio Sample Rate', 'Slice Tool'],
            ans: 0,
            exp: '`Depth of Field` açıkken odak uzaklığı (`Focus Distance`) ve diyafram (`Aperture`) değerleriyle sinematik alan derinliği oluşturulur.'
          },
          {
            q: '3B bir kompozisyonda tek bir hedefe kilitlenerek etrafında yörünge (orbit) hareketi yapmak için hangi sanal kamera tipi tercih edilmelidir?',
            opts: ['Two-Node Camera (Çift Düğümlü Kamera)', 'One-Node Audio', 'Solid Layer', 'Slice Camera'],
            ans: 0,
            exp: 'Two-Node Camera, bir `Point of Interest` (odak noktası) düğümüne sahip olduğu için hedefin etrafında kolayca yörünge hareketi yapar.'
          }
        ]
      },
      {
        unit: 'GÖRÜNTÜ EFEKTİ OLUŞTURMA',
        kazanim: 'Çalışmaya uygun ışık tipini belirleyerek hareketlendirir.',
        topics: [
          '5.3. SAHNEDE IŞIK'
        ],
        mode: 'gfx',
        theory: '3B kompozisyonlarda gerçekçilik ve atmosfer **Sanal Işık Katmanları (`Layer > New > Light`)** ile sağlanır. Dört temel ışık türü bulunur: **Parallel** (güneş gibi sonsuzdan gelen paralel ışık), **Spot** (sahne projektörü gibi konik ve gölge atan ışık), **Point** (ampul gibi her yöne dağılan ışık) ve **Ambient** (gölge oluşturmadan tüm sahneyi eşit aydınlatan ortam ışığı). Gölge oluşması için hem ışıkta hem nesnede **`Casts Shadows`** ve zemin katmanında **`Accepts Shadows`** açık olmalıdır.',
        points: [
          '**4 Işık Türü:** `Spot` (odaklı koni), `Point` (her yöne noktasal), `Parallel` (güneş/yönlü), `Ambient` (genel ortam dolgu ışığı).',
          '**Gölge kuralı:** Işık katmanında `Casts Shadows: On`, gölge düşürecek 3B nesnede `Casts Shadows: On` ve zemin katmanında `Accepts Shadows: On` olmalıdır.',
          '**Işık animasyonu:** Işığın `Position`, `Intensity` (şiddet) ve `Color` özellikleri anahtar karelenerek dinamik sahne geçişleri ve parıltılar oluşturulur.'
        ],
        tip: '3B sahnede ışığın yalnızca `Ambient` ile verilmesi derinliği öldürür; güçlü bir ana `Spot` ışığı + yumuşak bir `Ambient` dolgu ışığı sinematik üç nokta aydınlatmanın temelidir.',
        sim: {
          prompt: '3B Işık Şiddeti (`Intensity`) animasyonu: **Parlaklık** sürgüsünü `%65` (loş ortam) ile `%150` (güçlü `Spot Light` vurgusu) arasında oynatıp `%130` sinematik aydınlatmada doğrula.',
          label: '3D Spot Light • Shadows',
          op: 100,
          br: 130,
          rot: 0,
          bl: 0
        },
        eval: [
          {
            q: 'Bir sahne projektörü veya el feneri gibi belirli bir koni açısı içinde yönlü aydınlatma yapan ve net gölge oluşturabilen ışık türü hangisidir?',
            opts: ['Spot Light', 'Ambient Light', 'Null Light', 'Solid Light'],
            ans: 0,
            exp: '`Spot Light` koni açısı (`Cone Angle`) ve kenar yumuşaklığı (`Cone Feather`) ayarlanabilen yönlü 3B ışıktır.'
          },
          {
            q: '3B bir nesnenin arkadaki duvar katmanına gölge düşürebilmesi için duvar katmanının Material Options ayarında hangisi açık olmalıdır?',
            opts: ['Accepts Shadows (Gölgeleri Kabul Et)', 'Audio Levels', 'Preserve Transparency', 'Time Remapping'],
            ans: 0,
            exp: 'Gölgenin düşeceği yüzeyde `Accepts Shadows`, gölgeyi oluşturacak ışık ve nesnede ise `Casts Shadows` açık olmalıdır.'
          }
        ]
      }
    ]
  }
);
