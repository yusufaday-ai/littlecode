// LittleCode — Yaş Kademeleri Veri Dosyası (4 Kademe • 48 Etkileşimli Ders)
window.KADEMELER = [
  // ==================== 1. OKUL ÖNCESİ (4–6 YAŞ) ====================
  {
    id: 'okul-oncesi',
    title: 'Okul öncesi',
    age: '4–6 yaş',
    icon: '🧩',
    color: '#0b9569',
    bg: '#e2f8ef',
    desc: 'Oyunla keşfet, sırala ve robotuna yön ver.',
    guide: [
      'Etkinlikleri bir yetişkin veya öğretmen eşliğinde, kısa 10–15 dakikalık oyun oturumları hâlinde uygulayın.',
      'Çocuğun ekrana dokunmadan önce yüksek sesle düşünmesini destekleyin: "Sırada hangi renk var? Robot önce nereye gitmeli?"',
      'Hata yapıldığında hemen cevabı söylemek yerine "Haydi birlikte baştan deneyelim!" yaklaşımıyla problem çözme merakını güçlendirin.'
    ],
    lessons: [
      {
        slug: 'oruntu', group: '4–5 yaş', icon: '🌈', title: 'Örüntüyü tamamla',
        summary: 'Tekrar eden renk sırasını fark et ve sıradaki rengi bul.',
        concept: 'Örüntü, belirli bir kurala göre tekrar eden dizidir. Mavi ve sarı renkler sırayla dizildiğinde bir sonraki adımı kolayca tahmin edebiliriz.',
        type: 'choice',
        prompt: 'Dizideki soru işaretinin yerine hangi renk daire gelmeli?',
        tokens: ['🔵', '🟡', '🔵', '🟡', '🔵', '?'],
        bigEmoji: true,
        options: ['🟡', '🔵', '🟢'],
        ans: 0,
        okMsg: 'Harika! Mavi-sarı sırası tekrar ettiği için sıradaki renk 🟡 sarı!',
        badMsg: 'Diziye tekrar bakalım: Mavi, Sarı, Mavi, Sarı, Mavi... Sırada hangisi var?'
      },
      {
        slug: 'sira', group: '4–5 yaş', icon: '🌱', title: 'Tohumdan çiçeğe',
        summary: 'Olayları doğru sıraya dizerek ilk algoritmanı kur.',
        concept: 'Algoritma, bir işi başarmak için izlenen doğru adım sırasıdır. Önce tohum dikilir, sonra sulanır ve en sonunda çiçek açar.',
        type: 'order',
        prompt: 'Bir çiçeğin büyüme adımlarını 1’den 3’e doğru sırayla seç:',
        items: ['🌸 Çiçeği gör', '💧 Sula', '🌰 Tohumu dik'],
        correctOrder: ['🌰 Tohumu dik', '💧 Sula', '🌸 Çiçeği gör'],
        okMsg: 'Süpersin! Adımları tam sırasıyla dizdin: Tohum → Sula → Çiçek!',
        badMsg: 'İlk önce ne yapmalıyız? Önce tohumu toprağa dikelim, sonra sulayalım!'
      },
      {
        slug: 'sinif', group: '4–5 yaş', icon: '🔷', title: 'Şekilleri ayır',
        summary: 'Yuvarlak ve köşeli şekilleri doğru sepetlere yerleştir.',
        concept: 'Bilgisayarlar bilgileri düzenli tutmak için benzer nesneleri gruplar. Buna sınıflandırma denir.',
        type: 'bucket',
        prompt: 'Ekrandaki her şekli doğru sepete gönder:',
        buckets: ['Daireler', 'Kareler'],
        items: [
          { label: '🔵 Mavi Daire', bucket: 0 },
          { label: '🟧 Turuncu Kare', bucket: 1 },
          { label: '🟡 Sarı Daire', bucket: 0 },
          { label: '🟩 Yeşil Kare', bucket: 1 }
        ],
        okMsg: 'Çok güzel! Tüm daireleri ve kareleri doğru sepetlere ayırdın!'
      },
      {
        slug: 'hafiza', group: '4–5 yaş', icon: '🦋', title: 'Resim eşleştirme',
        summary: 'Kartların yerini aklında tut ve aynı çiftleri bul.',
        concept: 'Dikkat ve görsel hafıza, karmaşık bulmacaları ve kod adımlarını takip etmenin temelidir.',
        type: 'memory',
        prompt: 'İki kart seç ve aynı resimleri eşleştir!',
        pairs: ['🦋', '🐞', '🐝'],
        okMsg: 'Tebrikler! Bütün çiftleri harika bir hafızayla eşleştirdin!'
      },
      {
        slug: 'renkler', group: '4–5 yaş', icon: '🎨', title: 'Renk aileleri',
        summary: 'Nesneleri kırmızı ve mavi renk gruplarına ayır.',
        concept: 'Ortak özelliklere göre gruplama yapmak, veri düzenlemenin ilk adımıdır.',
        type: 'bucket',
        prompt: 'Her nesneyi kendi renk kutusuna yerleştir:',
        buckets: ['Kırmızı', 'Mavi'],
        items: [
          { label: '🍎 Elma', bucket: 0 },
          { label: '🐳 Balina', bucket: 1 },
          { label: '🍓 Çilek', bucket: 0 },
          { label: '🧢 Mavi Şapka', bucket: 1 }
        ],
        okMsg: 'Aferin! Bütün kırmızı ve mavi nesneleri doğru kutulara koydun!'
      },
      {
        slug: 'sesli-komut', group: '4–5 yaş', icon: '👣', title: 'Önce hangi hareket?',
        summary: 'Günlük hazırlık adımlarını doğru sıraya diz.',
        concept: 'Tıpkı robotlar gibi günlük işlerde de adımların sırası çok önemlidir. Çorabı giymeden ayakkabı giyemeyiz!',
        type: 'order',
        prompt: 'Dışarı çıkmaya hazırlanırken adımları doğru sırayla seç:',
        items: ['👟 Ayakkabıyı giy', '🧦 Çorabı giy', '🎀 Bağcığı bağla'],
        correctOrder: ['🧦 Çorabı giy', '👟 Ayakkabıyı giy', '🎀 Bağcığı bağla'],
        okMsg: 'Harika sıralama! Önce çorap, sonra ayakkabı, en son bağcık!',
        badMsg: 'Önce çorabı giymeyi unutma! Yeniden sırayla seçelim.'
      },
      {
        slug: 'yon', group: '5–6 yaş', icon: '🤖', title: 'Robotu yıldızına götür',
        summary: 'Ok komutlarını sırayla ekle ve robotu yıldıza ulaştır.',
        concept: 'Robotlar verdiğimiz yön komutlarını (Sağ, Aşağı, Sol, Yukarı) sırayla uygular.',
        type: 'maze',
        prompt: 'Ok düğmelerine basarak komut sıranı oluştur ve ▶ Başlat’a bas!',
        cols: 4, rows: 3, start: [0, 0], goal: [2, 1], rocks: [], repeat: false,
        okMsg: 'Yaşasın! Robotun komutlarını takip ederek yıldıza ulaştı!'
      },
      {
        slug: 'piksel', group: '5–6 yaş', icon: '🎨', title: 'Renkli piksel bahçesi',
        summary: 'Örnek 5×5 desenine bakarak aynı resmi kare kare çiz.',
        concept: 'Ekranlardaki tüm resimler "piksel" adı verilen küçük renkli karelerden oluşur.',
        type: 'pixel',
        prompt: 'Soldaki örneğe bakarak sağdaki karelere dokun ve aynı kalp/çiçek desenini oluştur:',
        color: '#0b9569',
        target: [
          0, 1, 0, 1, 0,
          1, 1, 1, 1, 1,
          0, 1, 1, 1, 0,
          0, 0, 1, 0, 0,
          0, 0, 1, 0, 0
        ],
        okMsg: 'Muhteşem! Bütün pikselleri örnekle birebir çizdin!'
      },
      {
        slug: 'guven', group: '5–6 yaş', icon: '🛡️', title: 'Güvenli ekran alışkanlığı',
        summary: 'Tablet ve bilgisayar kullanırken doğru davranışı seç.',
        concept: 'Ekran başında tanımadığımız bir pencere açıldığında veya süremiz dolduğunda her zaman bir büyüğümüze haber veririz.',
        type: 'choice',
        prompt: 'Oyun oynarken ekranda tanımadığın garip bir pencere çıkarsa ne yapmalısın?',
        options: [
          'Hemen büyüklerime (anne, baba veya öğretmenime) haber veririm',
          'Rastgele tüm düğmelere hızlıca basarım',
          'Adımı ve ev adresimi yazarım'
        ],
        ans: 0,
        okMsg: 'Çok doğru! Tanımadığın bir şey gördüğünde mutlaka güvendiğin bir büyüğüne haber ver.',
        badMsg: 'Rastgele tıklamak veya bilgi paylaşmak güvenli değildir. Doğru davranışı seç!'
      },
      {
        slug: 'orman', group: '5–6 yaş', icon: '🌳', title: 'Ormanda robot yolu',
        summary: 'Kayalara çarpmadan robotun güvenli yolunu planla.',
        concept: 'Engellerin etrafından dolaşmak için birden fazla yön komutunu planlayarak sıraya koyarız.',
        type: 'maze',
        prompt: '⛰️ Engellere çarpmadan robotu ⭐ yıldıza ulaştıran yolu planla:',
        cols: 4, rows: 4, start: [0, 0], goal: [3, 2], rocks: [[1, 0], [1, 1], [2, 2]], repeat: false,
        okMsg: 'Harika rota! Robot kayalardan ustaca dolaşıp yıldıza ulaştı!'
      },
      {
        slug: 'say-ve-sec', group: '5–6 yaş', icon: '🐥', title: 'Hayvanları say',
        summary: 'Görsel sayıları karşılaştır ve en çok olanı bul.',
        concept: 'Nesneleri sayıp karşılaştırmak, veri okumanın ve grafik anlamanın ilk adımıdır.',
        type: 'choice',
        prompt: 'Bahçedeki hayvanların sayısına bak: En çok hangi hayvandan var?',
        bars: [
          { label: '🐦 Kuş', val: 4, max: 5 },
          { label: '🐱 Kedi', val: 2, max: 5 },
          { label: '🐶 Köpek', val: 3, max: 5 }
        ],
        options: ['🐦 Kuş (4)', '🐱 Kedi (2)', '🐶 Köpek (3)'],
        ans: 0,
        okMsg: 'Doğru bildin! 4 kuş, kedi (2) ve köpekten (3) daha fazladır.',
        badMsg: 'Çubukların uzunluğuna ve sayılara tekrar bakalım: En uzun çubuk hangisi?'
      },
      {
        slug: 'uc-renk', group: '5–6 yaş', icon: '🔶', title: 'Üç renkli örüntü',
        summary: 'Üç renkli tekrar kuralını çöz ve diziyi tamamla.',
        concept: 'Üçlü örüntülerde her üç adımda bir aynı renk sırası baştan başlar.',
        type: 'choice',
        prompt: 'Üç renkli dizide soru işaretinin yerine hangi renk gelmeli?',
        tokens: ['🔴', '🟡', '🔵', '🔴', '🟡', '?'],
        bigEmoji: true,
        options: ['🔴', '🟡', '🔵'],
        ans: 2,
        okMsg: 'Harika! Kırmızı → Sarı → Mavi sırası tekrar ettiği için cevap 🔵 Mavi!',
        badMsg: 'Üçlü grubu sesli okuyalım: Kırmızı, Sarı, Mavi — Kırmızı, Sarı, ...?'
      }
    ]
  },

  // ==================== 2. İLKOKUL (6–10 YAŞ · 1–4. SINIF) ====================
  {
    id: 'ilkokul',
    title: 'İlkokul',
    age: '6–10 yaş · 1–4. sınıf',
    icon: '🚀',
    color: '#d97706',
    bg: '#fef2e2',
    desc: 'Komut blokları, mantık oyunları ve dijital beceriler.',
    guide: [
      '1–2. sınıflarda klavye, fare, dosya düzenleme ve yön komutlarını eşli çalışma (bir öğrenci okur, diğeri uygular) ile pekiştirin.',
      '3. sınıfta tekrar (×3) bloklarıyla kodu kısaltma ve hatalı komutları ayıklama (debugging) üzerine tartışın.',
      '4. sınıfta güvenli şifre oluşturma ve basit grafik/tablo okuma etkinliklerini günlük okul verileriyle ilişkilendirin.'
    ],
    lessons: [
      {
        slug: 'klavye', group: '1. sınıf', icon: '⌨️', title: 'Klavye kahramanı',
        summary: 'Türkçe harfleri ve boşluk tuşunu doğru kullanarak cümle yaz.',
        concept: 'Klavyede büyük harf için Shift, kelimeler arası boşluk için uzun Boşluk (Space) tuşunu kullanırız.',
        type: 'typing',
        prompt: 'Aşağıdaki cümleyi harf ve noktalama işaretlerine dikkat ederek kutuya yaz:',
        targetText: 'Kod yazmak çok eğlenceli!',
        okMsg: 'Tebrikler Klavye Kahramanı! Cümleyi tek bir hata olmadan yazdın!'
      },
      {
        slug: 'fare', group: '1. sınıf', icon: '🖱️', title: 'Fare ile hedef seçme',
        summary: 'Bilgisayar simgelerini tıklayarak eşleştir ve fare kontrolünü geliştir.',
        concept: 'Fare veya dokunmatik ekranla doğru hedefe tıklamak tüm bilgisayar uygulamalarının temelidir.',
        type: 'memory',
        prompt: 'Bilgisayar simgelerini dikkatlice tıklayıp 4 çifti eşleştir:',
        pairs: ['🖥️', '⌨️', '🖱️', '🖨️'],
        okMsg: 'Harika fare kontrolü! Tüm donanım simgelerini eşleştirdin!'
      },
      {
        slug: 'dosya', group: '1. sınıf', icon: '📁', title: 'Dosyaları düzenle',
        summary: 'Resim ve metin dosyalarını doğru klasörlere ayır.',
        concept: 'Dosya uzantıları bize dosyanın türünü söyler: `.jpg` ve `.png` resim, `.txt` ve `.docx` metin dosyasıdır.',
        type: 'bucket',
        prompt: 'Her dosyayı uzantısına bakarak doğru klasöre taşı:',
        buckets: ['🖼️ Resimler', '📄 Metinler'],
        items: [
          { label: '📷 kedi.jpg', bucket: 0 },
          { label: '📝 odev.txt', bucket: 1 },
          { label: '🌄 tatil.png', bucket: 0 },
          { label: '📖 hikaye.docx', bucket: 1 }
        ],
        okMsg: 'Süper düzen! Dosya uzantılarını doğru tanıyarak klasörleri topladın!'
      },
      {
        slug: 'algoritma', group: '2. sınıf', icon: '🗺️', title: 'Hazine haritası',
        summary: '5×5 haritada kayalardan kaçınarak hazineye ulaş.',
        concept: 'Algoritma kurarken önce hedefe giden en güvenli yolu gözümüzle izler, sonra komutları tek tek sıralarız.',
        type: 'maze',
        prompt: 'Robotu kayalara çarpmadan ⭐ hazineye götüren komutları ekle:',
        cols: 5, rows: 5, start: [0, 0], goal: [4, 3], rocks: [[1, 0], [1, 1], [3, 1], [3, 2], [2, 3]], repeat: false,
        okMsg: 'Hazine bulundu! Karmaşık haritada hatasız bir algoritma kurdun!'
      },
      {
        slug: 'resim', group: '2. sınıf', icon: '🟪', title: 'Piksel tasarım atölyesi',
        summary: '5×5 ızgarada sevimli uzaylı karakterini piksel piksel tasarla.',
        concept: 'Oyun karakterleri ve simgeler koordinat sistemindeki karelerin (piksellerin) boyanmasıyla oluşur.',
        type: 'pixel',
        prompt: 'Örnekteki sevimli piksel uzaylıyı sağdaki ızgaraya birebir çiz:',
        color: '#7c3aed',
        target: [
          0, 1, 0, 1, 0,
          1, 1, 1, 1, 1,
          1, 0, 1, 0, 1,
          1, 1, 1, 1, 1,
          0, 1, 0, 1, 0
        ],
        okMsg: 'Harika piksel sanatçısı! Uzaylı karakterin birebir tamamlandı!'
      },
      {
        slug: 'cizgi', group: '2. sınıf', icon: '✏️', title: 'Komutla kare çiz',
        summary: 'İleri ve Sağ 90° komutlarıyla ekranda tam bir kare çiz.',
        concept: 'Bir karenin 4 eşit kenarı ve 4 adet 90° dik açısı vardır. "İleri + Sağ 90°" adımını 4 kez tekrarlarsak kare oluşur!',
        type: 'turtle',
        prompt: 'Kaplumbağaya `İleri` ve `Sağ 90°` komutlarını vererek 4 kenarlı bir **kare** çiz:',
        goalShape: 'square',
        okMsg: 'Muhteşem! 4 eşit kenar ve 90° dönüşlerle tam bir kare çizdin!'
      },
      {
        slug: 'dongu', group: '3. sınıf', icon: '🔁', title: 'Tekrar bloğu ile robot',
        summary: 'Aynı komutu defalarca yazmak yerine ×3 tekrar bloğu kullan.',
        concept: 'Döngüler (tekrar blokları), aynı hareketi tekrar tekrar yazmadan daha kısa ve temiz kod üretmemizi sağlar.',
        type: 'maze',
        prompt: 'Tekrar bloklarını (`→ ×3`, `↓ ×3`) kullanarak robotu en kısa yoldan yıldıza götür:',
        cols: 5, rows: 5, start: [0, 0], goal: [3, 3], rocks: [[1, 1], [2, 2]], repeat: true, requireRepeat: true,
        okMsg: 'Süper! Tekrar bloğuyla çok daha kısa ve akıllı bir program yazdın!'
      },
      {
        slug: 'kosul', group: '3. sınıf', icon: '☔', title: 'Eğer yağmur yağarsa',
        summary: 'DEĞİL (NOT) mantık anahtarıyla koşul-sonuç ilişkisini keşfet.',
        concept: 'Bilgisayarlar karar verirken koşulları kontrol eder. DEĞİL (NOT) kapısı bir durumu tersine çevirir: Yağmur VAR (1) → Şemsiye al; Yağmur YOK (0) → Şemsiye alma.',
        type: 'gate',
        prompt: 'Giriş anahtarını değiştirerek **`DEĞİL kapısı`**nın çıktısını **1 (Açık)** yap ve kontrol et:',
        gate: 'NOT',
        inputs: [{ label: 'Yağmur yağıyor', val: 1 }],
        outOn: '☀️ Şemsiyeye gerek yok (1)',
        outOff: '☔ Şemsiye al (0)',
        targetOut: 1,
        okMsg: 'Doğru! DEĞİL (NOT) kapısı 0 (Kapalı) girişini 1 (Açık) çıkışına dönüştürür!'
      },
      {
        slug: 'hata', group: '3. sınıf', icon: '🔧', title: 'Hatalı robot komutunu düzelt',
        summary: 'En fazla 4 komut bloğu kullanarak robotu hedefe ulaştır.',
        concept: 'Programdaki yanlış veya gereksiz adımları bulup düzeltmeye **hata ayıklama (debugging)** denir.',
        type: 'maze',
        prompt: 'En fazla **4 komut bloğu** kullanarak (×3 tekrar bloğu dâhil) robotu ⭐ yıldıza ulaştır:',
        cols: 5, rows: 5, start: [0, 1], goal: [4, 4], rocks: [[2, 2], [2, 3]], repeat: true, maxBlocks: 4, requireRepeat: true,
        okMsg: 'Harika hata ayıklama! En fazla 4 blok sınırıyla hedefe tam ulaştın!'
      },
      {
        slug: 'sifre', group: '4. sınıf', icon: '🔐', title: 'Dijital güvenlik dedektifi',
        summary: 'Güçlü ve tahmin edilmesi zor şifre kurallarını ayırt et.',
        concept: 'Güçlü bir şifre en az 8–12 karakter uzunluğunda olmalı; büyük harf, küçük harf, rakam ve sembol içermelidir. Adımız veya doğum tarihimiz şifre olmamalıdır.',
        type: 'choice',
        prompt: 'Aşağıdaki şifrelerden hangisi en güçlü ve güvenlidir?',
        options: [
          '12345678',
          'ali2015',
          'Mavi!Kedi#49'
        ],
        ans: 2,
        okMsg: 'Tebrikler Dedektif! `Mavi!Kedi#49` büyük/küçük harf, rakam ve sembol içerdiği için çok güçlüdür.',
        badMsg: 'Ardışık sayılar veya ad + doğum yılı saniyeler içinde tahmin edilebilir. Daha güçlü olanı seç!'
      },
      {
        slug: 'grafik', group: '4. sınıf', icon: '📊', title: 'Sınıf kütüphanesi grafiği',
        summary: 'Sütun grafiğindeki verileri okuyarak soruyu yanıtla.',
        concept: 'Grafikler sayıları görsel olarak karşılaştırmamızı kolaylaştırır; en yüksek ve en düşük değerleri bir bakışta görmemizi sağlar.',
        type: 'choice',
        prompt: 'Sınıf kütüphanesinden ödünç alınan kitap grafiğine göre en çok kitap hangi gün alındı?',
        bars: [
          { label: 'Pazartesi', val: 5, max: 10 },
          { label: 'Salı', val: 8, max: 10 },
          { label: 'Çarşamba', val: 3, max: 10 },
          { label: 'Perşembe', val: 6, max: 10 }
        ],
        options: ['Pazartesi (5)', 'Salı (8)', 'Çarşamba (3)', 'Perşembe (6)'],
        ans: 1,
        okMsg: 'Doğru! Salı günü 8 kitap ile haftanın en yüksek günü olmuş.',
        badMsg: 'Grafikteki en uzun çubuğa ve yanındaki sayıya tekrar bak!'
      },
      {
        slug: 'tablo', group: '4. sınıf', icon: '🧮', title: 'Basit hesap tablosu',
        summary: 'Formül seçerek okunan toplam sayfa sayısını otomatik hesapla.',
        concept: 'Hesap tabloları (Excel, Calc gibi) sayıları otomatik toplar (`=TOPLA`), en büyüğünü (`=MAK`) veya en küçüğünü (`=MİN`) bulur.',
        type: 'sheet',
        prompt: '3 günde okunan **en büyük** sayfa sayısını bulmak için `İşlem` menüsünden doğru formülü seç ve kontrol et:',
        colA: 'Gün', colB: 'Sayfa',
        rows: [['Pazartesi', 10], ['Salı', 14], ['Çarşamba', 6]],
        ops: ['Toplam', 'En büyük', 'En küçük'],
        targetOp: 'En büyük',
        okMsg: 'Harika! `=MAK(B1:B3)` formülü en yüksek değer olan 14 sayfayı otomatik buldu!'
      }
    ]
  },

  // ==================== 3. ORTAOKUL (10–14 YAŞ · 5–8. SINIF) ====================
  {
    id: 'ortaokul',
    title: 'Ortaokul',
    age: '10–14 yaş · 5–8. sınıf',
    icon: '💡',
    color: '#2563eb',
    bg: '#e7f1ff',
    desc: 'Blok mantığı, veri, Python, web ve güvenli internet.',
    guide: [
      '5–6. sınıflarda akış şeması, donanım-yazılım ayrımı, mantık kapıları ve geometrik çizimlerle algoritmik düşünmeyi sağlamlaştırın.',
      '7. sınıfta 4-bit ikili sayılar, ilk HTML5 web sayfası ve ortalama hesabı ile bilgisayarın veriyi nasıl işlediğini gösterin.',
      '8. sınıfta Python değişkenleri, döngüleri ve CSS kutu stili denemelerinde öğrencileri farklı sayılar ve renklerle serbest denemelere teşvik edin.'
    ],
    lessons: [
      {
        slug: 'guven', group: '5. sınıf', icon: '🛡️', title: 'Sahte bağlantıyı tanı',
        summary: 'Oltalama (phishing) tuzaklarını alan adına bakarak yakala.',
        concept: 'Oltalama (phishing) saldırıları acele ettiren mesajlar ve gerçek siteye benzeyen sahte alan adları kullanarak şifre çalmayı hedefler.',
        type: 'choice',
        prompt: '"Tebrikler! Hemen ücretsiz hediye kazanmak için `okul-hediye-giris.xyz` adresine şifreni gir" mesajı gelirse doğru tepki nedir?',
        options: [
          'Bağlantıya tıklamam, alan adının şüpheli olduğunu fark edip mesajı silerim',
          'Hemen şifremi yazıp hediyeyi alırım',
          'Mesajı tüm sınıf arkadaşlarıma da iletirim'
        ],
        ans: 0,
        okMsg: 'Doğru! Şüpheli alan adları ve "hemen tıkla/hediye" vaatleri oltalama işaretidir.',
        badMsg: 'Dikkat! Bilinmeyen alan adlarına şifre girmek hesabının ele geçirilmesine yol açar.'
      },
      {
        slug: 'donanim', group: '5. sınıf', icon: '🖥️', title: 'Donanım ve yazılım',
        summary: 'Bilgisayarın fiziksel parçalarıyla programlarını birbirinden ayır.',
        concept: '**Donanım** bilgisayarda elle dokunabildiğimiz fiziksel parçalardır (klavye, işlemci, monitör); **yazılım** ise donanıma ne yapacağını söyleyen programlardır.',
        type: 'bucket',
        prompt: 'Her öğeyi Donanım veya Yazılım kategorisine yerleştir:',
        buckets: ['🔧 Donanım', '💿 Yazılım'],
        items: [
          { label: '⌨️ Klavye', bucket: 0 },
          { label: '🌐 Web Tarayıcısı', bucket: 1 },
          { label: '🧠 İşlemci (CPU)', bucket: 0 },
          { label: '🐧 İşletim Sistemi', bucket: 1 },
          { label: '🖱️ Fare', bucket: 0 },
          { label: '🎨 Çizim Programı', bucket: 1 }
        ],
        okMsg: 'Tebrikler! Donanım ve yazılım ayrımını eksiksiz kavradın!'
      },
      {
        slug: 'akis', group: '5. sınıf', icon: '📋', title: 'Akış şeması adımları',
        summary: 'İki sayının toplamını bulan programın 5 adımını sıraya diz.',
        concept: 'Her algoritma **Başla** ile açılır, girdi alır, işlemi yapar, çıktıyı gösterir ve **Bitir** ile kapanır.',
        type: 'order',
        prompt: 'İki sayıyı toplayıp ekrana yazdıran akış şeması adımlarını sırayla seç:',
        items: ['Sonucu ekrana yaz', 'Başla', 'Sayıları topla', 'Bitir', 'İki sayıyı al'],
        correctOrder: ['Başla', 'İki sayıyı al', 'Sayıları topla', 'Sonucu ekrana yaz', 'Bitir'],
        okMsg: 'Mükemmel! Girdi → İşlem → Çıktı akışını kusursuz kurdun!',
        badMsg: 'Akış şeması daima "Başla" ile başlar, önce verileri alır, sonra toplar ve sonucu yazar!'
      },
      {
        slug: 'algoritma', group: '6. sınıf', icon: '🧭', title: 'Akıllı rota tasarla',
        summary: 'En fazla 5 blok ve en az bir tekrar bloğuyla akıllı rota çiz.',
        concept: 'Verimli algoritmalar hem engellerden kaçar hem de en az komut sayısıyla sonuca ulaşır.',
        type: 'maze',
        prompt: 'En fazla **5 blok** ve en az bir **`×3` tekrar bloğu** kullanarak robotu ⭐ hedefe ulaştır:',
        cols: 5, rows: 5, start: [0, 0], goal: [3, 4], rocks: [[1, 0], [1, 1], [1, 2], [2, 4]], repeat: true, maxBlocks: 5, requireRepeat: true,
        okMsg: 'Harika mühendislik! 5 blok sınırında tekrar bloğuyla en kısa rotayı buldun!'
      },
      {
        slug: 'mantik', group: '6. sınıf', icon: '💡', title: 'Mantık kapılarıyla alarm',
        summary: 'VE (AND) kapısında her iki koşul sağlanınca alarmı çalıştır.',
        concept: '**VE (AND) kapısı** yalnızca **tüm girişler 1 (Açık)** olduğunda 1 çıkışı verir. Güvenlik alarmı hem kurulu hem de hareket algılanmışsa çalar!',
        type: 'gate',
        prompt: 'İki anahtarı ayarlayarak **`VE kapısı`** çıkışını **1 (Alarm Çalıyor)** yap ve kontrol et:',
        gate: 'AND',
        inputs: [
          { label: 'Hareket algılandı', val: 0 },
          { label: 'Alarm kurulu', val: 1 }
        ],
        outOn: '🚨 Alarm Çalıyor (1)',
        outOff: '🔕 Alarm Sessiz (0)',
        targetOut: 1,
        okMsg: 'Doğru! VE (AND) kapısında 1 VE 1 = 1 olur ve alarm devreye girer!'
      },
      {
        slug: 'ucgen', group: '6. sınıf', icon: '📐', title: 'Üçgeni kodla',
        summary: '120° dış açı dönüşleriyle eşkenar üçgen çizdir.',
        concept: 'Eşkenar üçgenin iç açısı 60°, kaplumbağanın dönmesi gereken **dış açı** ise `180° - 60° = 120°`dir! 3 kez `İleri + Sağ 120°` tam bir üçgen çizer.',
        type: 'turtle',
        prompt: '`İleri` ve `Sağ 120°` komutlarını kullanarak kapalı bir **eşkenar üçgen** çiz:',
        goalShape: 'triangle',
        okMsg: 'Harika geometri ve kodlama! 3 kenar ve 120° dış açılarla üçgeni tamamladın!'
      },
      {
        slug: 'ikili', group: '7. sınıf', icon: '🔢', title: 'İkili sayı laboratuvarı',
        summary: '4 bit (8-4-2-1) anahtarlarıyla onluk 13 sayısını kodla.',
        concept: 'Bilgisayarlar tüm sayıları `0` ve `1` bitleriyle saklar. 4 bitin basamak değerleri sağdan sola **1, 2, 4, 8** şeklindedir.',
        type: 'binary',
        prompt: 'Bit anahtarlarına tıklayarak onluk değeri tam **13** yap (`8 + 4 + 1`):',
        bits: [8, 4, 2, 1],
        target: 13,
        okMsg: 'Süper! `1101` ikili sayısı = `8 + 4 + 0 + 1 = 13`!'
      },
      {
        slug: 'web', group: '7. sınıf', icon: '🌐', title: 'İlk web sayfam',
        summary: 'HTML5 başlık ve paragraf etiketleriyle ilk sayfanı oluştur.',
        concept: 'Web sayfalarının iskeleti HTML etiketleriyle kurulur: `<h1>` ana başlık, `<p>` ise paragraf oluşturur.',
        type: 'html',
        prompt: 'İçinde `<h1>` başlığı ve `<p>` paragrafı bulunan kendi tanıtım kartını yaz ve çalıştır:',
        example: '<h1>Merhaba LittleCode!</h1>\n<p>İlk HTML5 web sayfamı kodluyorum.</p>',
        starter: '<h1></h1>\n<p></p>',
        checkContains: ['<h1', '</h1>', '<p', '</p>'],
        minTextLen: 16,
        okMsg: 'Harika! İlk HTML5 web sayfanı canlı önizlemede başarıyla oluşturdun!'
      },
      {
        slug: 'veri', group: '7. sınıf', icon: '📈', title: 'Veri tablosunda ortalama',
        summary: '4 günlük sıcaklık verisinin ortalamasını formülle bul.',
        concept: 'Ortalama, tüm verilerin toplamının veri sayısına bölünmesidir (`=ORTALAMA(B1:B4)`). Hava durumu ve deney analizlerinde sık kullanılır.',
        type: 'sheet',
        prompt: '4 günün **ortalama** sıcaklığını hesaplamak için doğru işlemi seç ve kontrol et:',
        colA: 'Gün', colB: 'Sıcaklık (°C)',
        rows: [['1. gün', 19], ['2. gün', 22], ['3. gün', 23], ['4. gün', 20]],
        ops: ['Toplam', 'Ortalama', 'En büyük'],
        targetOp: 'Ortalama',
        okMsg: 'Doğru! `=ORTALAMA(B1:B4)` = `84 / 4 = 21 °C`!'
      },
      {
        slug: 'python', group: '8. sınıf', icon: '🐍', title: 'Python ile ilk hesaplama',
        summary: 'Değişken tanımla ve matematiksel işlemi ekrana yazdır.',
        concept: 'Python’da değişkenler verileri isimlendirip bellekte tutar, `print()` ise sonucu konsola yazdırır.',
        type: 'python',
        prompt: '`fiyat = 45` ve `adet = 4` değişkenlerini çarpıp toplam tutarı (`180`) `print()` ile ekrana yazdır:',
        example: 'elma = 12\nadet = 5\ntoplam = elma * adet\nprint(toplam)',
        starter: 'fiyat = 45\nadet = 4\n# Toplami hesaplayip print() ile yazdir\n',
        checkContains: ['print', '*'],
        checkOut: '180',
        okMsg: 'Tebrikler! Python ile ilk değişken hesabını (180) doğru çalıştırdın!'
      },
      {
        slug: 'tasarim', group: '8. sınıf', icon: '🎨', title: 'CSS renk ve kutu stili',
        summary: 'Renk, köşe yuvarlaklığı ve iç boşlukla modern kart tasarla.',
        concept: 'CSS web sayfalarının görünümünü belirler: `background` arka plan rengini, `border-radius` köşe yuvarlaklığını, `padding` ise iç boşluğu ayarlar.',
        type: 'css-lab',
        prompt: 'Kartın rengini **Mor**, köşe yuvarlaklığını en az **16 px** ve iç boşluğunu en az **20 px** yaparak modern kartı doğrula:',
        cardTitle: 'LittleCode Kulübü',
        cardText: 'Birlikte tasarlayalım.',
        targetColor: 'Mor',
        minRadius: 16,
        minPad: 20,
        okMsg: 'Şık tasarım! Mor tema, yuvarlatılmış köşeler ve ferah iç boşluk hazır!'
      },
      {
        slug: 'python-dongu', group: '8. sınıf', icon: '🐍', title: 'Python ile sayı sayacı',
        summary: '`for` döngüsü ve `range()` ile 1’den 5’e sayıları yazdır.',
        concept: '`for i in range(1, 6):` döngüsü `i` değişkenine sırayla 1, 2, 3, 4, 5 değerlerini verir (bitiş sayısı hariçtir).',
        type: 'python',
        prompt: '`for` ve `range(1, 6)` kullanarak 1’den 5’e kadar sayıları alt alta ekrana yazdır:',
        example: 'for i in range(1, 4):\n  print(i)',
        starter: '# 1 den 5 e kadar sayilari for dongusu ile yazdir\nfor i in range(1, 3):\n  print(i)',
        checkContains: ['for', 'range'],
        checkOut: '1\n2\n3\n4\n5',
        okMsg: 'Süper! `range(1, 6)` ile 1–5 sayacını tam doğru çalıştırdın!'
      }
    ]
  },

  // ==================== 4. LİSE (14–18 YAŞ · 9–12. SINIF) ====================
  {
    id: 'lise',
    title: 'Lise',
    age: '14–18 yaş · 9–12. sınıf',
    icon: '💻',
    color: '#6d28d9',
    bg: '#efeaff',
    desc: 'Gerçek kodlama, elektronik, yapay zekâ ve proje tabanlı öğrenme.',
    further: true,
    guide: [
      '9–10. sınıflarda Python karar/döngü testlerini uç değerlerle (sınır değer analizi) denettirin ve 8-bit ikili/mantık kapılarını donanım dersleriyle ilişkilendirin.',
      '11. sınıfta erişilebilir HTML form (`<label for>` + `<input id>`) ve duyarlı CSS kart yapısını Web Tabanlı Uygulama Geliştirme dersine köprü olarak kullanın.',
      '12. sınıfta yapay zekâ çıktılarının kaynak/gizlilik doğrulamasını ve sensör veri ortalamasını proje tabanlı değerlendirmeye dönüştürün.'
    ],
    lessons: [
      {
        slug: 'python', group: '9. sınıf', icon: '🐍', title: 'Python koşulları ve test',
        summary: '`if / else` ile not eşiği karar mekanizması yaz ve sına.',
        concept: 'Koşul ifadeleri (`if`, `else`) programın farklı girdilere göre farklı kararlar vermesini sağlar.',
        type: 'python',
        prompt: '`notu = 72` değeri `>= 50` ise `"Gecti"`, değilse `"Kaldi"` yazdıran Python kodunu tamamla:',
        example: 'sicaklik = 32\nif sicaklik >= 30:\n  print("Sicak")\nelse:\n  print("Normal")',
        starter: 'notu = 72\n# notu >= 50 ise "Gecti", degilse "Kaldi" yazdir\n',
        checkContains: ['if', 'else', 'print'],
        checkOut: 'Gecti',
        okMsg: 'Harika! Koşul bloğu `notu = 72` için `"Gecti"` çıktısını doğru üretti!'
      },
      {
        slug: 'dongu', group: '9. sınıf', icon: '🔁', title: 'Döngüyle veri işleme',
        summary: 'Birikimli toplam (accumulator) deseniyle 1–10 toplamını hesapla.',
        concept: 'Döngüden önce `toplam = 0` tanımlayıp her adımda `toplam = toplam + i` eklemek veri işlemenin en temel desenidir.',
        type: 'python',
        prompt: '`for i in range(1, 11):` kullanarak 1’den 10’a sayıların toplamını (`55`) hesaplayıp yazdır:',
        example: 'toplam = 0\nfor i in range(1, 6):\n  toplam = toplam + i\nprint(toplam)',
        starter: 'toplam = 0\nfor i in range(1, 5):\n  toplam = toplam + i\nprint(toplam)',
        checkContains: ['for', 'range', 'toplam'],
        checkOut: '55',
        okMsg: 'Mükemmel! 1’den 10’a birikimli toplam `55` olarak hesaplandı!'
      },
      {
        slug: 'test-veri', group: '9. sınıf', icon: '🧪', title: 'Test verisi ve toplam',
        summary: 'Üç sensör ölçümünün toplamını ve ortalamasını hesapla.',
        concept: 'Yazılımlar sabit tek bir örnek yerine farklı test verileriyle doğrulanmalıdır.',
        type: 'python',
        prompt: '`s1 = 24`, `s2 = 28`, `s3 = 26` ölçümlerinin ortalamasını (`26`) hesaplayıp ekrana yazdır:',
        example: 'a = 10\nb = 20\nort = (a + b) / 2\nprint(ort)',
        starter: 's1 = 24\ns2 = 28\ns3 = 26\n# Uc olcumun ortalamasini hesaplayip yazdir\n',
        checkContains: ['print', '/'],
        checkOut: '26',
        okMsg: 'Süper! Test verilerinin ortalaması (`78 / 3 = 26`) doğru doğrulandı!'
      },
      {
        slug: 'devre', group: '10. sınıf', icon: '🔌', title: 'Dijital devre ve mantık',
        summary: 'VEYA (OR) kapısıyla çoklu sensör uyarı devresini test et.',
        concept: '**VEYA (OR) kapısı**, girişlerden **en az biri 1** olduğunda çıkış olarak 1 verir. İki farklı sensörden herhangi biri tehlike algıladığında uyarı verir.',
        type: 'gate',
        prompt: 'En az bir sensörü açarak **`VEYA kapısı`** çıkışını **1 (Uyarı Aktif)** yap ve kontrol et:',
        gate: 'OR',
        inputs: [
          { label: 'Sensör A', val: 0 },
          { label: 'Sensör B', val: 0 }
        ],
        outOn: '⚠️ Uyarı Aktif (1)',
        outOff: '✅ Sistem Normal (0)',
        targetOut: 1,
        okMsg: 'Doğru! VEYA (OR) kapısında sensörlerden biri veya ikisi 1 olduğunda uyarı aktif olur!'
      },
      {
        slug: 'binary', group: '10. sınıf', icon: '💾', title: '8 bit ile veri kodlama',
        summary: '1 baytlık (8 bit) anahtarlarla onluk 173 değerini üret.',
        concept: '8 bit = **1 Byte** (0–255 arası 256 değer). Basamak ağırlıkları soldan sağa `128, 64, 32, 16, 8, 4, 2, 1` şeklindedir.',
        type: 'binary',
        prompt: '8 bit anahtarlarını kullanarak tam **173** değerini oluştur (`128 + 32 + 8 + 4 + 1`):',
        bits: [128, 64, 32, 16, 8, 4, 2, 1],
        target: 173,
        okMsg: 'Muhteşem! `10101101` = `128 + 32 + 8 + 4 + 1 = 173` (1 Byte)!'
      },
      {
        slug: 'xor', group: '10. sınıf', icon: '⚡', title: 'XOR mantık kapısı',
        summary: 'Özel VEYA (XOR) kapısının yalnız farklı girişlerde 1 ürettiğini gör.',
        concept: '**XOR (Exclusive OR)** kapısı, iki giriş **birbirinden farklı** olduğunda (`1,0` veya `0,1`) 1 üretir; ikisi aynıysa (`0,0` veya `1,1`) 0 verir. İkili toplama devrelerinde (Half Adder) kullanılır!',
        type: 'gate',
        prompt: 'Giriş A ve B’yi farklı durumlara getirerek **`XOR kapısı`** lambasını yak (`1`) ve kontrol et:',
        gate: 'XOR',
        inputs: [
          { label: 'Giriş A', val: 1 },
          { label: 'Giriş B', val: 1 }
        ],
        outOn: '💡 Lamba Yanıyor (1)',
        outOff: '⚫ Lamba Sönük (0)',
        targetOut: 1,
        okMsg: 'Tebrikler! XOR kapısı yalnızca iki giriş farklı olduğunda (`1⊕0` veya `0⊕1`) 1 çıkışı verir!'
      },
      {
        slug: 'web', group: '11. sınıf', icon: '🌐', title: 'Web arayüzü tasarla',
        summary: 'Başlık, açıklama ve eylem düğmesiyle temiz bir arayüz kartı kodla.',
        concept: 'Modern web arayüzleri anlamsal HTML5 etiketleriyle (`<section>`, `<h2>`, `<p>`, `<button>`) yapılandırılır.',
        type: 'html',
        prompt: 'İçinde `<h2>` başlık, `<p>` açıklama ve `<button>` düğmesi bulunan bir arayüz kartı yaz:',
        example: '<section style="padding:14px;border:1px solid #cbd5e1;border-radius:12px">\n  <h2>Proje Sunumu</h2>\n  <p>Web tabanlı arayüz prototipim hazır.</p>\n  <button type="button">Detayları Gör</button>\n</section>',
        starter: '<section>\n  <h2></h2>\n  <p></p>\n  <!-- Buraya bir button ekle -->\n</section>',
        checkContains: ['<h2', '<p', '<button'],
        minTextLen: 15,
        okMsg: 'Harika! Başlık, paragraf ve düğme bileşenli web kartın canlı önizlemede hazır!'
      },
      {
        slug: 'web-css', group: '11. sınıf', icon: '🖼️', title: 'Kullanıcı arayüzü tasarla',
        summary: 'Renk kontrastı, köşe yuvarlaklığı ve boşlukla UI kartını optimize et.',
        concept: 'İyi bir kullanıcı arayüzünde (UI) görsel hiyerarşi, yeterli iç boşluk (`padding`) ve yumuşak köşe oranı (`border-radius`) okunabilirliği artırır.',
        type: 'css-lab',
        prompt: 'Kart rengini **Yeşil**, köşe yuvarlaklığını en az **18 px** ve iç boşluğunu en az **24 px** yaparak UI kartını doğrula:',
        cardTitle: 'UI Prototip Kartı',
        cardText: 'Temiz boşluk ve kontrast kullanıcı deneyimini güçlendirir.',
        targetColor: 'Yeşil',
        minRadius: 18,
        minPad: 24,
        okMsg: 'Çok temiz UI tasarımı! CSS değerleri canlı önizleme ile doğrulandı!'
      },
      {
        slug: 'web-form', group: '11. sınıf', icon: '📝', title: 'Erişilebilir form alanı',
        summary: '`<label for="...">` ile `<input id="...">` eşleştirerek erişilebilir form kur.',
        concept: 'Ekran okuyucu kullanan bireylerin formu anlayabilmesi için her `<input>` elemanının kendi `id` değerine bağlı bir `<label for="...">` etiketi olmalıdır.',
        type: 'html',
        prompt: '`for="eposta"` taşıyan bir `<label>` ile `id="eposta"` taşıyan `<input type="email">` alanını eşleştir:',
        example: '<form>\n  <label for="ad">Ad Soyad:</label><br>\n  <input id="ad" type="text" placeholder="Ada Yılmaz">\n</form>',
        starter: '<form>\n  <label>E-posta:</label><br>\n  <input type="email" placeholder="ornek@okul.edu.tr">\n</form>',
        checkContains: ['for="eposta"', 'id="eposta"', '<label', '<input'],
        minTextLen: 5,
        okMsg: 'Mükemmel erişilebilirlik! `<label for="eposta">` ve `<input id="eposta">` tam eşleşti!'
      },
      {
        slug: 'ai', group: '12. sınıf', icon: '🧠', title: 'Yapay zekâ çıktısını doğrula',
        summary: 'Üretken YZ kullanırken gizlilik ve doğrulama kurallarını uygula.',
        concept: 'Yapay zekâ modelleri bazen gerçekmiş gibi görünen yanlış bilgiler (halüsinasyon) üretebilir ve girilen kişisel veriler gizlilik riski doğurabilir.',
        type: 'choice',
        prompt: 'Bir proje araştırmasında yapay zekânın ürettiği istatistik ve kodu kullanmadan önce en doğru yaklaşım hangisidir?',
        options: [
          'Kişisel veri paylaşmadan sorarım; üretilen bilgiyi birincil kaynaklarla doğrular ve kodu test ederim',
          'Hiç kontrol etmeden doğrudan rapora ve canlı sisteme kopyalarım',
          'Öğrenci T.C. kimlik ve şifre listesini yapay zekâya yükleyip analiz ettiririm'
        ],
        ans: 0,
        okMsg: 'Tam isabet! Kaynak doğrulama, kod testi ve kişisel veri gizliliği sorumlu YZ kullanımının temelidir.',
        badMsg: 'Doğrulanmamış YZ çıktıları hata barındırabilir ve kişisel verileri paylaşmak gizlilik ihlalidir.'
      },
      {
        slug: 'data-grafik', group: '12. sınıf', icon: '📊', title: 'Model doğruluğunu karşılaştır',
        summary: 'Üç makine öğrenmesi modelinin test doğruluğunu grafikten analiz et.',
        concept: 'Makine öğrenmesinde aday modeller aynı test veri kümesinde karşılaştırılır; en yüksek genelleme doğruluğuna sahip model seçilir.',
        type: 'choice',
        prompt: 'Aynı test kümesinde değerlendirilen 3 modelden hangisi en yüksek doğruluk oranına sahiptir?',
        bars: [
          { label: 'Model A', val: 72, max: 100 },
          { label: 'Model B', val: 91, max: 100 },
          { label: 'Model C', val: 84, max: 100 }
        ],
        options: ['Model A (%72)', 'Model B (%91)', 'Model C (%84)'],
        ans: 1,
        okMsg: 'Doğru! Model B %91 test doğruluğu ile en yüksek performansı gösterdi.',
        badMsg: 'Yüzde değerlerini ve çubuk uzunluklarını tekrar karşılaştır.'
      },
      {
        slug: 'data-tablo', group: '12. sınıf', icon: '📡', title: 'Sensör veri analizi',
        summary: '4 IoT sensöründen gelen sıcaklık okumalarının ortalamasını hesapla.',
        concept: 'IoT sistemlerinde birden fazla sensörün ortalamasını almak tekil gürültü ve ölçüm sapmalarını azaltır.',
        type: 'sheet',
        prompt: '4 sensör düğümünün **ortalama** sıcaklığını (`25,25 °C`) hesaplamak için doğru işlemi seç ve kontrol et:',
        colA: 'Sensör', colB: 'Sıcaklık (°C)',
        rows: [['Sensör A', 24], ['Sensör B', 26], ['Sensör C', 25], ['Sensör D', 26]],
        ops: ['Toplam', 'Ortalama', 'En büyük'],
        targetOp: 'Ortalama',
        okMsg: 'Harika analiz! `=ORTALAMA(B1:B4)` = `101 / 4 = 25,25 °C`!'
      }
    ]
  }
];
