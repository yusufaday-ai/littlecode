// LittleCode (littlecode.com.tr) — Ana Uygulama Motoru
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtInline = s => esc(s)
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

// Kalıcı yerel kayıt (eski kodlab-v1 ilerlemesini otomatik aktarır)
let saved = { done: {}, drafts: {}, board: false, quiz: {} };
try {
  const v2 = localStorage.getItem('littlecode-v2');
  const v1 = localStorage.getItem('kodlab-v1');
  if (v2) saved = { ...saved, ...JSON.parse(v2) };
  else if (v1) { saved = { ...saved, ...JSON.parse(v1) }; localStorage.setItem('littlecode-v2', JSON.stringify(saved)); }
} catch {}
function save() {
  try { localStorage.setItem('littlecode-v2', JSON.stringify(saved)); } catch {}
}
if (!saved.badges || typeof saved.badges !== 'object') saved.badges = {};
if (!Array.isArray(saved.days)) saved.days = [];
if (!Array.isArray(saved.favorites)) saved.favorites = [];
if (saved.viewMode !== 'grid' && saved.viewMode !== 'list') saved.viewMode = 'grid';

// ---------- Tema (açık / koyu) ----------
function currentTheme() {
  if (saved.theme === 'dark' || saved.theme === 'light') return saved.theme;
  return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
function applyTheme() {
  const t = currentTheme();
  document.documentElement.dataset.theme = t;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = t === 'dark' ? '#0e1a21' : '#087f70';
  const btn = $('themeBtn');
  if (btn) {
    btn.innerHTML = t === 'dark' ? '☀ <span>Açık tema</span>' : '☾ <span>Koyu tema</span>';
    btn.setAttribute('aria-pressed', String(t === 'dark'));
  }
}
applyTheme();

// ---------- Bildirim (toast) ----------
function toast(html, kind = 'info') {
  let box = $('toastBox');
  if (!box) {
    box = document.createElement('div');
    box.id = 'toastBox';
    box.setAttribute('role', 'status');
    box.setAttribute('aria-live', 'polite');
    document.body.appendChild(box);
  }
  const t = document.createElement('div');
  t.className = 'toast ' + kind;
  t.innerHTML = html;
  box.appendChild(t);
  requestAnimationFrame(() => t.classList.add('show'));
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 350); }, 4200);
}

// ---------- Günlük seri ----------
const dayStr = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
function markActiveToday() {
  const t = dayStr();
  if (!saved.days.includes(t)) {
    saved.days.push(t);
    saved.days = saved.days.slice(-120);
  }
}
function streak() {
  const set = new Set(saved.days);
  const d = new Date();
  if (!set.has(dayStr(d))) d.setDate(d.getDate() - 1); // dün de çalıştıysan seri bugün bitmemiş sayılır
  let n = 0;
  while (set.has(dayStr(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

// ---------- Rozetler ----------
const moduleDone = a => a.lessons.length > 0 && a.lessons.every((_, j) => saved.done[a.id + '-' + j]);
const modById = id => modules.find(x => x.id === id);

// ---------- Uygulamalı atölyeler (CSS Atölyesi Pro, Mobil Atölyesi Pro) ----------
// Her atölye ayrı bir sayfa olarak çalışır ve ilerlemesini aynı tarayıcıda kendi anahtarıyla saklar;
// LittleCode bu kaydı okuyup ilerlemeyi menüde, kartlarda, derslerde ve rozetlerde gösterir.
const PRO_PAGES = {
  css: {
    url: 'css-atolyesi.html', name: 'CSS Atölyesi Pro', icon: '🧪', color: '#4338ca', storeKey: 'cssAtolyesiPro.v1',
    tasks: ['sel-1', 'sel-2', 'sel-3', 'sel-4', 'sel-5', 'pg-hero', 'pg-neon', 'pg-grid', 'pg-pos', 'pg-resp', 'pg-bug1', 'pg-bug2'],
    meta: '8 sekme • 12 görev • laboratuvarlar • yarışma',
    desc: 'Sürgülerle kutu modeli, Flexbox, Grid ve position laboratuvarları; 14 seçici türü, seçici oyunu, canlı kod editöründe bug avı ve bilgi yarışması.',
    links: [
      { re: /seçici/i, tab: 'selector-game', text: '14 seçici türünün rehberi ve seçici hedef tahtası oyunu' },
      { re: /kutu modeli/i, tab: 'labs', text: 'Sürgülü kutu modeli laboratuvarı (margin, border, padding)' },
      { re: /gradyan|gölge/i, tab: 'playground', text: 'Canlı kod atölyesi: kahraman kartı ve neon düğme görevleri' },
      { re: /hover|geçiş/i, tab: 'labs', text: ':hover ve transition stüdyosu' },
      { re: /flexbox/i, tab: 'labs', text: 'Flexbox hizalama oyun alanı' },
      { re: /grid/i, tab: 'layout', text: 'CSS Grid laboratuvarı ve grid-template-areas ile sayfa iskeleti' },
      { re: /duyarlı|@media/i, tab: 'responsive', text: 'Medya sorgusu laboratuvarı ve kırılma noktaları' },
      { re: /değişken/i, tab: 'cheatsheet', text: 'CSS hızlı başvuru kartı ve 5 altın kural' },
      { re: /animasyon/i, tab: 'cheatsheet', text: 'Hızlı başvuru kartındaki efekt ve animasyon bölümü' },
      { re: /konumlandırma|position/i, tab: 'layout', text: 'Position, z-index, sticky ve fixed laboratuvarları' }
    ],
    search: [
      ['CSS Atölyesi Pro (uygulamalı laboratuvarlar)', 'intro', 'atölye pro laboratuvar uygulama css'],
      ['Kutu modeli, Flexbox ve hover laboratuvarları', 'labs', 'kutu modeli box model margin padding border flexbox flex hover transition geçiş'],
      ['Grid, position, z-index ve sticky laboratuvarları', 'layout', 'grid template areas position relative absolute z-index sticky fixed konum'],
      ['Duyarlı tasarım ve medya sorgusu laboratuvarı', 'responsive', 'duyarlı responsive medya sorgusu media query breakpoint kırılma noktası viewport mobil'],
      ['Seçici rehberi ve hedef tahtası oyunu', 'selector-game', 'seçici selector oyun hedef tahtası özgüllük specificity class id'],
      ['Canlı kod atölyesi ve bug avı', 'playground', 'kod atölyesi editör bug avı hata görev'],
      ['CSS bilgi yarışması', 'quiz', 'bilgi yarışması test quiz soru css'],
      ['CSS ders özeti ve hızlı başvuru kartı', 'cheatsheet', 'özet hızlı başvuru kopya kağıdı cheatsheet animasyon değişken altın kural css']
    ]
  },
  mobile: {
    url: 'mobil-atolyesi.html', name: 'Mobil Atölyesi Pro', icon: '🤖', color: '#0f6b45', storeKey: 'mobilAtolyesiPro.v1',
    tasks: ['tree', 'life', 'xml-1', 'xml-2', 'xml-3', 'java-1', 'java-2', 'bug-1', 'bug-2', 'intent-1', 'login-val', 'login-reg', 'login-inj', 'login-safe', 'sql-1', 'sql-2', 'sql-3', 'proj'],
    meta: 'Android · Java • 8 sekme • 18 görev',
    desc: 'Android Studio ve Java ile telefon simülatöründe canlı kod: XML düzenleri, olaylar, Intent, kullanıcı girişi, SQLite veritabanı ve uçtan uca bir not defteri uygulaması.',
    links: [
      { re: /giriş|login/i, tab: 'login', text: 'Java ile gerçek giriş ekranı: doğrulama, SQLite, parola özeti ve oturum' },
      { re: /gezinme|nav/i, tab: 'events', text: 'Ekranlar arası geçiş: Intent laboratuvarı ve olay dinleyicileri' },
      { re: /kart/i, tab: 'ui', text: 'XML düzen stüdyosu: Android\'de kart ve form tasarlama' },
      { re: /profil|istatistik/i, tab: 'ui', text: 'XML düzen stüdyosu: profil kartı görevi' },
      { re: /arama|liste/i, tab: 'project', text: 'ListView ile not listesi: Not Defterim projesi' },
      { re: /ayar|bildirim/i, tab: 'login', text: 'Ayarları ve oturumu SharedPreferences ile saklama' }
    ],
    search: [
      ['Mobil Atölyesi Pro (Android · Java)', 'intro', 'mobil android java atölye pro uygulama telefon android studio'],
      ['Activity yaşam döngüsü laboratuvarı', 'intro', 'activity yaşam döngüsü lifecycle oncreate onresume onpause ondestroy ekran döndürme'],
      ['XML düzen stüdyosu', 'ui', 'xml layout linearlayout textview edittext button dp sp arayüz düzen'],
      ['Canlı Java atölyesi ve bug avı', 'events', 'java findviewbyid setonclicklistener toast olay buton bug equals nullpointer'],
      ['Intent ile ekranlar arası veri taşıma', 'events', 'intent putextra getstringextra startactivity ekran geçiş'],
      ['Kullanıcı girişi, SharedPreferences ve SQL enjeksiyonu', 'login', 'giriş login kayıt parola hash sha-256 sharedpreferences oturum beni hatırla sql enjeksiyon injection güvenlik'],
      ['SQLite konsolu ve Java ile veritabanı', 'sqlite', 'sqlite veritabanı database sqliteopenhelper contentvalues cursor rawquery insert update delete crud'],
      ['Not Defterim projesi (ListView, CRUD)', 'project', 'proje not defteri listview recyclerview adapter crud uygulama']
    ]
  },
  ai: {
    url: 'yapay-zeka-atolyesi.html', name: 'Yapay Zekâ Stüdyosu Pro', icon: '🧠', color: '#6d28d9', storeKey: 'aiAtolyesiPro.v1',
    tasks: ['radar-match', 'film-add', 'film-play', 'film-ffmpeg', 'game-gdd', 'game-score', 'mcp-gate', 'prompt-85', 'quiz-4', 'quiz-all'],
    meta: '2026 YZ • Opus Film & Oyun • 6 sekme • 10 görev',
    desc: '2026 üretken YZ araçları radarı (Claude Opus, Veo 3.1, Kling, Runway Gen-4, MCP), Opus ile hikâye tahtası film oynatıcısı, oynanabilir Canvas oyun stüdyosu ve MCP ajan simülatörü.',
    links: [
      { re: /ekosistem|araç/i, tab: 'radar', text: '2026 YZ Araçları Radarı ve Görev → Araç eşleştirme laboratuvarı' },
      { re: /prompt/i, tab: 'prompt', text: 'Canlı skorlu Prompt Mühendisliği & JSON Şema Stüdyosu' },
      { re: /mcp|ajan/i, tab: 'mcp', text: 'MCP (Model Context Protocol) ve Güvenlik Onay Kapısı simülatörü' },
      { re: /film|shot-list/i, tab: 'film', text: 'Claude Opus Film Stüdyosu: Canlı Animatic, Veo/Runway prompt ve FFmpeg üreticisi' },
      { re: /oyun|gdd/i, tab: 'game', text: 'Claude Opus Oyun Stüdyosu: Fizik sürgüleri ve oynanabilir Canvas Runner oyunu' }
    ],
    search: [
      ['Yapay Zekâ Stüdyosu Pro (2026 Araçlar, Opus Film & Oyun)', 'radar', 'yapay zeka ai studio pro claude opus veo kling runway mcp'],
      ['Claude Opus ile Film Üretimi Stüdyosu (Animatic + FFmpeg)', 'film', 'opus film senaryo storyboard animatic video veo runway kling ffmpeg'],
      ['Claude Opus ile Oyun Üretimi Stüdyosu (Oynanabilir Canvas)', 'game', 'opus oyun game canvas gdd aabb carpisma fizik runner'],
      ['MCP (Model Context Protocol) & Ajantik İş Akışı Simülatörü', 'mcp', 'mcp model context protocol ajan agent guvenlik onay'],
      ['Prompt Mühendisliği & JSON Şema Laboratuvarı', 'prompt', 'prompt muhendisligi json sema kalite skoru']
    ]
  },
  esp: {
    url: 'circuit-lab/index.html', name: 'Circuit Lab 4.2', icon: '⚡', color: '#0d9488', storeKey: 'littlecode-circuitlab-v1',
    tasks: [],
    meta: 'ESP32 · Arduino UNO • 52 bileşen • Benzersiz R1/R2 · Elektriksel Multimetre',
    desc: 'ESP32 DevKit V1 ve Arduino Uno R3 sanal elektronik laboratuvarı: 52 bileşen, benzersiz R1/LED1 kodları, 30 sütun büyük breadboard, paralel V / seri mA / enerjisiz Ω multimetre, SVG şema ve osiloskop.',
    links: [
      { re: /led|pin|dijital|analog|pwm|sensör|servo|seri|wi-fi|mqtt/i, tab: '', text: 'Circuit Lab 4.2: ESP32 ve Arduino Uno üzerinde breadboard kur, multimetreyle ölç ve şemayı incele' }
    ],
    search: [
      ['Circuit Lab 4.2 (ESP32 & Arduino Sanal Devre Laboratuvarı)', '', 'circuit lab devre esp32 arduino uno breadboard led direnc sensor pwm seri monitor grafik sema multimetre'],
      ['ESP32 & Arduino C++ Sanal Devre Simülatörü', '', 'elektronik devre simulasyonu kablo baglama deneyler pin gpio']
    ]
  }
};
const LOGO_FILE = {
  html: 'html5', css: 'css3', js: 'javascript', python: 'python', arduino: 'arduino',
  csharp: 'csharp', php: 'php', java: 'java', kotlin: 'kotlin', mobile: 'android',
  sql: 'mysql', blender: 'blender', photoshop: 'photoshop'
};
const LOGO_BG = {
  html: '#fff0e8', css: '#e6f2ff', js: '#fff5cb', python: '#e9f3ff', arduino: '#def8f6',
  esp: '#e5f6f0', sql: '#e5f4fe', ai: '#eee8ff', csharp: '#f2eaff', php: '#eeefff',
  java: '#feefeb', kotlin: '#f3ecff', mobile: '#e8f9ee', drawing: '#ecf3ff',
  fusion: '#fff1dc', blender: '#fff2df', photoshop: '#e0effe'
};
const VECTOR_ICON = {
  esp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>',
  ai: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M12 5v13"/><path d="M9 10h6M9 14h6"/></svg>',
  drawing: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 19 7-7 3 3-7 7-3-3z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="m2 2 7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>',
  fusion: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>'
};
function moduleLogo(a, cls = '') {
  const id = a.id || '';
  const bg = LOGO_BG[id] || a.color || '#e9f3ff';
  const file = LOGO_FILE[id];
  if (file) {
    return '<span class="module-icon has-logo' + (cls ? ' ' + cls : '') + '" style="background:' + bg + '" aria-hidden="true"><img src="logos/' + file + '.svg" alt="" loading="lazy"></span>';
  }
  if (VECTOR_ICON[id]) {
    return '<span class="module-icon has-logo has-vec' + (cls ? ' ' + cls : '') + '" style="background:' + bg + ';color:' + (a.color || '#087f70') + '" aria-hidden="true">' + VECTOR_ICON[id] + '</span>';
  }
  return '<span class="module-icon' + (cls ? ' ' + cls : '') + '" style="background:' + a.color + '">' + esc(a.icon) + '</span>';
}
function proLogo(key, cls = '') {
  const pp = PRO_PAGES[key];
  if (LOGO_FILE[key] || VECTOR_ICON[key]) return moduleLogo({ id: key, color: pp.color, icon: pp.icon }, cls);
  return '<span class="module-icon' + (cls ? ' ' + cls : '') + '" style="background:' + pp.color + '" aria-hidden="true">' + pp.icon + '</span>';
}

const AGE_TIERS = [
  { id: 'okul-oncesi', title: 'Okul öncesi', age: '4–6 yaş', icon: '🧩', color: '#0b9569', bg: '#e2f8ef', total: 12, desc: 'Oyunla keşfet, sırala ve robotuna yön ver.' },
  { id: 'ilkokul', title: 'İlkokul', age: '6–10 yaş · 1–4. sınıf', icon: '🚀', color: '#d97706', bg: '#fef2e2', total: 12, desc: 'Komut blokları, mantık oyunları ve dijital beceriler.' },
  { id: 'ortaokul', title: 'Ortaokul', age: '10–14 yaş · 5–8. sınıf', icon: '💡', color: '#2563eb', bg: '#e7f1ff', total: 12, desc: 'Blok mantığı, veri, Python, web ve güvenli internet.' },
  { id: 'lise', title: 'Lise', age: '14–18 yaş · 9–12. sınıf', icon: '💻', color: '#6d28d9', bg: '#efeaff', total: 12, desc: 'Gerçek kodlama, elektronik, yapay zekâ ve proje tabanlı öğrenme.' }
];
function kademeDoneCount(tierId) {
  try {
    const raw = JSON.parse(localStorage.getItem('littlecode-kademeler-v1') || '{}') || {};
    const done = raw.done || {};
    return Object.keys(done).filter(k => k.startsWith(tierId + '/') && done[k]).length;
  } catch { return 0; }
}
function kademeShowcaseHtml() {
  return '<section class="kademe-showcase" aria-label="Yaş kademelerine göre öğrenme yolları">' +
    '<div class="section-head">' +
      '<div><span class="section-kicker">4–18 Yaş Öğrenme Dünyası</span><h2>Yaşına uygun öğrenme yolunu seç</h2><small class="section-sub">Oyunla başla, kendi projelerini geliştir.</small></div>' +
      '<a class="secondary kademe-all-btn" href="kademeler.html">Tüm kademeler →</a>' +
    '</div>' +
    '<div class="kademe-grid">' +
      AGE_TIERS.map(t => {
        const d = kademeDoneCount(t.id), pct = Math.round((d / t.total) * 100);
        return '<a class="kademe-card" href="kademeler.html#/' + t.id + '" style="--tc:' + t.color + ';--tbg:' + t.bg + '">' +
          '<span class="kademe-ico" aria-hidden="true">' + t.icon + '</span>' +
          '<span class="kademe-age">' + esc(t.age) + '</span>' +
          '<h3>' + esc(t.title) + '</h3>' +
          '<p>' + esc(t.desc) + '</p>' +
          '<div class="kademe-foot"><span>' + d + ' / ' + t.total + ' ders</span><span class="kademe-go">Keşfet →</span></div>' +
          '<div class="mini-progress"><span style="width:' + pct + '%;background:' + t.color + '"></span></div>' +
        '</a>';
      }).join('') +
    '</div>' +
  '</section>';
}

function proProgress(key) {
  const pg = PRO_PAGES[key];
  try {
    const o = JSON.parse(localStorage.getItem(pg.storeKey) || '{}') || {};
    const done = Array.isArray(o.done) ? pg.tasks.filter(id => o.done.includes(id)).length : 0;
    return { done, total: pg.tasks.length, xp: Number.isFinite(o.xp) ? o.xp : 0 };
  } catch {
    return { done: 0, total: pg.tasks.length, xp: 0 };
  }
}
const badgeDefs = [
  { id: 'ilk-adim', icon: '🌱', name: 'İlk Adım', desc: 'İlk dersini tamamla.', test: s => s.doneCount >= 1 },
  { id: 'on-ders', icon: '🔟', name: 'Isınma Turu', desc: '10 ders tamamla.', test: s => s.doneCount >= 10 },
  { id: 'elli-ders', icon: '🚀', name: 'Hız Kazandın', desc: '50 ders tamamla.', test: s => s.doneCount >= 50 },
  { id: 'yuz-ders', icon: '🏆', name: 'Kod Maratoncusu', desc: '100 ders tamamla.', test: s => s.doneCount >= 100 },
  { id: 'kasif', icon: '🧭', name: 'Kâşif', desc: '5 farklı atölyede en az bir ders bitir.', test: () => modules.filter(a => a.lessons.some((_, j) => saved.done[a.id + '-' + j])).length >= 5 },
  { id: 'modul-ustasi', icon: '🎓', name: 'Atölye Ustası', desc: 'Bir atölyenin bütün derslerini bitir.', test: () => modules.some(moduleDone) },
  { id: 'uc-modul', icon: '👑', name: 'Üçlü Taç', desc: '3 atölyeyi baştan sona bitir.', test: () => modules.filter(moduleDone).length >= 3 },
  { id: 'web-ustasi', icon: '🌐', name: 'Web Ustası', desc: 'HTML, CSS ve JavaScript atölyelerini bitir.', test: () => ['html', 'css', 'js'].every(id => modById(id) && moduleDone(modById(id))) },
  { id: 'donanimci', icon: '🔌', name: 'Devre Sihirbazı', desc: 'Arduino ve ESP32 atölyelerini bitir.', test: () => ['arduino', 'esp'].every(id => modById(id) && moduleDone(modById(id))) },
  { id: 'css-pro', icon: '🧪', name: 'CSS Laboratuvarcısı', desc: 'CSS Atölyesi Pro’daki 12 görevin hepsini tamamla.', test: () => proProgress('css').done >= PRO_PAGES.css.tasks.length },
  { id: 'mobil-pro', icon: '🤖', name: 'Android Geliştirici', desc: 'Mobil Atölyesi Pro’daki 18 görevin hepsini tamamla.', test: () => proProgress('mobile').done >= PRO_PAGES.mobile.tasks.length },
  { id: 'ai-pro', icon: '🧠', name: 'Yapay Zekâ Mimarı', desc: 'Yapay Zekâ Stüdyosu Pro’daki 10 görevin hepsini tamamla.', test: () => proProgress('ai').done >= PRO_PAGES.ai.tasks.length },
  { id: 'test-avcisi', icon: '🎯', name: 'Test Avcısı', desc: '10 test sorusunu doğru yanıtla.', test: s => s.quizCorrect >= 10 },
  { id: 'tam-puan', icon: '💯', name: 'Tam Puan', desc: 'Bir modül testinin bütün sorularını doğru yanıtla.', test: () => modules.some(a => (a.quiz || []).length && a.quiz.every((_, k) => saved.quiz[a.id + '-' + k])) },
  { id: 'seri-3', icon: '🔥', name: '3 Günlük Seri', desc: '3 gün üst üste çalış.', test: () => streak() >= 3 },
  { id: 'seri-7', icon: '⚡', name: 'Haftanın Yıldızı', desc: '7 gün üst üste çalış.', test: () => streak() >= 7 }
];
function checkBadges(silent) {
  const s = totalStats();
  const fresh = [];
  for (const b of badgeDefs) {
    if (!saved.badges[b.id] && b.test(s)) { saved.badges[b.id] = dayStr(); fresh.push(b); }
  }
  if (fresh.length) {
    save();
    if (!silent) fresh.forEach(b => toast('<span class="toast-ico">' + b.icon + '</span><span><b>Yeni rozet: ' + esc(b.name) + '</b><small>' + esc(b.desc) + '</small></span>', 'badge'));
  }
  return fresh;
}
function badgesHtml() {
  const s = totalStats();
  const got = badgeDefs.filter(b => saved.badges[b.id] || b.test(s)).length;
  return '<section class="panel badges-panel"><div class="panel-title-row"><h2>Rozetlerim</h2><span class="pill">' + got + ' / ' + badgeDefs.length + ' rozet • 🔥 ' + streak() + ' günlük seri</span></div>' +
    '<div class="badge-grid">' + badgeDefs.map(b => {
      const on = Boolean(saved.badges[b.id] || b.test(s));
      return '<div class="badge-card' + (on ? ' earned' : '') + '" title="' + esc(b.desc) + '"><span class="badge-ico" aria-hidden="true">' + b.icon + '</span><b>' + esc(b.name) + '</b><small>' + esc(on ? (typeof saved.badges[b.id] === 'string' ? 'Kazanıldı • ' + saved.badges[b.id] : 'Kazanıldı') : b.desc) + '</small></div>';
    }).join('') + '</div></section>';
}

// ---------- Adres çubuğu yönlendirmesi (paylaşılabilir ders bağlantıları) ----------
// Biçim: #/ders/css/2  •  #/test/css  •  #/ilerleme  •  #/ogretmen  •  #/hesap  •  #/
// Supabase'in e-posta doğrulama/şifre sıfırlama bağlantıları da adres çubuğunun # kısmını kullanır;
// bu yüzden yalnızca "#/" ile başlayan adreslere dokunulur.
function currentPath() {
  if (view === 'lesson') return '#/ders/' + modules[mid].id + '/' + (idx + 1);
  if (view === 'quiz') return '#/test/' + modules[mid].id;
  if (view === 'projects') return '#/projeler';
  if (view === 'project' && curProject) return '#/proje/' + curProject.id;
  if (view === 'studios') return '#/studyolar';
  if (view === 'animations') return '#/animasyonlar';
  if (view === 'algoritma') return '#/algoritma';
  if (view === 'aglab') return '#/ag-lab';
  if (view === 'blok') return '#/blok-kodlama';
  if (view === 'overview') return '#/ilerleme';
  if (view === 'teacher') return '#/ogretmen';
  if (view === 'account') return '#/hesap';
  if (view === 'admin') return '#/yonetim';
  return '#/';
}
let routing = false;
function syncHash() {
  if (routing) return;
  const h = location.hash;
  if (h && !h.startsWith('#/') && !['#dersler', '#projeler', '#studyolar', '#ilerleme', '#ogretmen'].includes(h) && !h.startsWith('#ders/')) return;
  const p = currentPath();
  if (h === p || (!h && p === '#/')) return;
  try { history.pushState(null, '', p); } catch {}
}
function openFromHash() {
  const h = decodeURIComponent(location.hash || '');
  if (!h || h === '#' || h === '#/' || h === '#dersler' || h === '#/dersler') return false;
  if (/access_token=|refresh_token=|error_description=|type=recovery/i.test(h)) return false;
  const clean = h.startsWith('#/') ? h.slice(2) : h.slice(1);
  const parts = clean.split('/').filter(Boolean);
  routing = true;
  try {
    // Referans site proje/ders kısayolları: #ders/p-fair vb.
    if (parts[0] === 'projeler') { projectsView(); }
    else if (parts[0] === 'proje' && parts[1]) {
      const pr = PROJECTS.find(x => x.id === parts[1]);
      if (pr) projectView(pr.id); else projectsView();
    } else if (parts[0] === 'ders' && parts[1] && PROJECTS.some(x => x.id === parts[1])) {
      projectView(parts[1]);
    } else if (parts[0] === 'studyolar') { studiosView(); }
    else if (parts[0] === 'animasyonlar') { animationsView(parts[1]); }
    else if (parts[0] === 'algoritma') { algoritmaView(); }
    else if (parts[0] === 'ag-lab') { networkLabView(); }
    else if (parts[0] === 'blok-kodlama') { blockCodingView(); }
    else if (parts[0] === 'ilerleme') { overview(false); }
    else if (parts[0] === 'ogretmen') { overview(true); }
    else if (parts[0] === 'hesap') {
      if (typeof accountView === 'function' && typeof authState !== 'undefined' && authState.user) accountView();
      else { home(); if (typeof openAuthModal === 'function') setTimeout(() => openAuthModal('login'), 60); }
    } else if (parts[0] === 'ders' && parts[1]) {
      let modKey = parts[1], lesNum = parseInt(parts[2], 10) || 1;
      if (!parts[2] && parts[1].includes('-')) {
        const dash = parts[1].lastIndexOf('-');
        modKey = parts[1].slice(0, dash);
        lesNum = (parseInt(parts[1].slice(dash + 1), 10) || 0) + 1;
      }
      const mi = modules.findIndex(x => x.id === modKey);
      if (mi >= 0) {
        mid = mi;
        idx = Math.min(Math.max(lesNum - 1, 0), modules[mi].lessons.length - 1);
        exIdx = 0;
        device = m().id === 'mobile' ? '320px' : '100%';
        render();
      } else home();
    } else if (parts[0] === 'test' && parts[1]) {
      const mi = modules.findIndex(x => x.id === parts[1]);
      if (mi >= 0) quiz(mi); else home();
    } else {
      // Eski #/html/1 formatı uyumluluğu
      const miDirect = modules.findIndex(x => x.id === parts[0]);
      if (miDirect >= 0) {
        mid = miDirect;
        idx = Math.min(Math.max((parseInt(parts[1], 10) || 1) - 1, 0), modules[miDirect].lessons.length - 1);
        exIdx = 0;
        device = m().id === 'mobile' ? '320px' : '100%';
        render();
      } else home();
    }
  } finally {
    routing = false;
  }
  window.scrollTo(0, 0);
  return true;
}
window.addEventListener('popstate', () => { if (!location.hash || !/access_token=|type=recovery/i.test(location.hash)) { if (!openFromHash()) home(); } });
window.addEventListener('hashchange', () => { if (!routing && !/access_token=|type=recovery/i.test(location.hash)) { if (!openFromHash()) home(); } });

// ---------- Örnek Projeler (Referans Site 4 Uygulamalı Proje) ----------
const PROJECTS = [
  {
    id: 'p-fair',
    title: 'Bilim şenliği sayfası',
    cat: 'HTML',
    modId: 'html',
    mode: 'html',
    color: '#e34f26',
    desc: 'Başlığı “Bilim Şenliği” olan bir sayfa tasarla. Bir paragraf ve en az üç etkinlikten oluşan numarasız liste ekle.',
    theory: 'Etkinlik sayfasında başlık, açıklama ve program sıralı bir yapı oluşturur. Ziyaretçinin önce etkinliğin adını, sonra açıklamayı ve etkinlik listesini görmesini sağla.',
    example: '<h1>Kod Günü</h1>\n<p>Okul bahçesinde buluşalım.</p>\n<ul>\n  <li>Tanışma</li>\n</ul>',
    starter: '<h1></h1>\n<p></p>\n<ul>\n</ul>',
    solution: '<h1>Bilim Şenliği</h1>\n<p>Okulumuzun yıllık bilim, robotik ve yazılım şenliğine hoş geldiniz.</p>\n<ul>\n  <li>Robotik Yarışması</li>\n  <li>3B Yazıcı Atölyesi</li>\n  <li>Kodlama Maratonu</li>\n</ul>',
    hint: 'Her etkinliği <ul> içinde ayrı bir <li> etiketiyle yaz. <h1> içine "Bilim Şenliği" yazmayı unutma.',
    check(code) {
      const doc = new DOMParser().parseFromString(code, 'text/html');
      const h1 = doc.querySelector('h1')?.textContent.trim().toLocaleLowerCase('tr') || '';
      const p = doc.querySelector('p')?.textContent.trim() || '';
      const lis = [...doc.querySelectorAll('ul li')].filter(li => li.textContent.trim().length > 0);
      return h1.includes('bilim şenliği') && p.length >= 3 && lis.length >= 3;
    }
  },
  {
    id: 'p-budget',
    title: 'Gezi bütçesi',
    cat: 'Python',
    modId: 'python',
    mode: 'python',
    color: '#3776ab',
    desc: '5400 TL otobüs ücretini 30 kişiye eşit böl ve kişi başı 75 TL yemek giderini ekle. Sonucu yazdır.',
    theory: 'Sabit giderleri kişi sayısına bölüp kişi başına değişen giderle toplayarak geziye katılım ücretini hesaplayabilirsin.',
    example: 'arac = 3000\nkisi = 20\nprint(arac / kisi)',
    exampleResult: '150',
    starter: 'arac = 5400\nkisi = 30\nyemek = 75\nprint(arac)',
    solution: 'arac = 5400\nkisi = 30\nyemek = 75\nprint(arac / kisi + yemek)',
    hint: 'Önce araç ücretini kişi sayısına böl (arac / kisi), sonra yemek ücretini (+ yemek) ekle.',
    check(code, out) {
      const val = parseFloat(String(out || '').trim().split('\n').pop());
      return Number.isFinite(val) && Math.abs(val - 255) < 0.001 && /\//.test(code) && /\+/.test(code);
    }
  },
  {
    id: 'p-lcd',
    title: 'LCD sınıf panosu',
    cat: 'Arduino',
    modId: 'arduino',
    mode: 'board',
    color: '#00979d',
    desc: 'İlk satıra LittleCode, ikinci satıra Ders 2 yaz. Her iki satırı da soldan başlat.',
    theory: '16×2 LCD ekranın iki satırı vardır. setCursor(sutun, satir) komutunda sütun ve satır numaraları sıfırdan başlar.',
    example: 'lcd.begin(16, 2);\nlcd.print("Robotik");\nlcd.setCursor(0, 1);\nlcd.print("Ders 1");',
    exampleResult: 'Robotik\nDers 1',
    starter: 'lcd.begin(16, 2);\nlcd.print("Okul");',
    solution: 'lcd.begin(16, 2);\nlcd.print("LittleCode");\nlcd.setCursor(0, 1);\nlcd.print("Ders 2");',
    hint: 'İkinci metinden önce lcd.setCursor(0, 1); yaz ve ardından lcd.print("Ders 2"); komutunu ekle.',
    check(code, out) {
      const lines = String(out || '').split('\n').map(s => s.trimEnd());
      return /lcd\.setCursor\(\s*0\s*,\s*1\s*\)/.test(code) && lines[0] === 'LittleCode' && lines[1] === 'Ders 2';
    }
  },
  {
    id: 'p-box',
    title: 'Sensör kutusu',
    cat: 'Fusion 360',
    modId: 'fusion',
    mode: 'fusion',
    color: '#ff6b00',
    desc: 'Genişliği 60, derinliği 40 ve yüksekliği 25 mm olan kutuyu modelle. Hacmini önizlemede incele.',
    theory: 'Bir sensörün kapladığı alanı modellemek için kutunun üç dış ölçüsünü kullan. Önizlemedeki hacim dış ölçülerden (genişlik × derinlik × yükseklik) hesaplanır.',
    example: 'genislik=40\nderinlik=30\nyukseklik=20',
    starter: 'genislik=30\nderinlik=30\nyukseklik=10',
    solution: 'genislik=60\nderinlik=40\nyukseklik=25',
    hint: 'Ölçüleri birim eklemeden yaz: genislik=60, derinlik=40 ve yukseklik=25.',
    check(code, out) {
      return String(out || '').trim() === '60×40×25';
    }
  }
];
if (Array.isArray(window.LITTLECODE_EXTRA_PROJECTS)) {
  PROJECTS.push(...window.LITTLECODE_EXTRA_PROJECTS);
}
let projLevelFilter = 'Tümü';
let projCatFilter = 'Tümü';
let curProject = null;
let homeOnlyFavs = false;
let homeCatFilter = 'all';

let view = 'home'; // 'home' | 'lesson' | 'quiz' | 'projects' | 'project' | 'studios' | 'overview' | 'teacher' | 'account' | 'admin'
let mid = 0, idx = 0, exIdx = 0, job = 0, device = '100%', sensor = 2048, blink = null;
const m = () => modules[mid];
const l = () => m().lessons[idx];
const key = () => m().id + '-' + idx;

const categories = [
  'Web & Mobil',
  'Programlama Dilleri',
  'Donanım & IoT',
  'Veri & Yapay Zekâ',
  'Tasarım & 3B Mühendislik'
];

const categoryMeta = {
  'Web & Mobil': { icon: '🌐', color: '#087f70' },
  'Programlama Dilleri': { icon: '💻', color: '#2563eb' },
  'Donanım & IoT': { icon: '🔌', color: '#ea580c' },
  'Veri & Yapay Zekâ': { icon: '🤖', color: '#7c3aed' },
  'Tasarım & 3B Mühendislik': { icon: '🎨', color: '#db2777' }
};

function totalStats() {
  const totalLessons = modules.reduce((n, a) => n + a.lessons.length, 0);
  const totalExamples = modules.reduce((n, a) => n + a.lessons.reduce((k, x) => k + (x.examples ? x.examples.length : 1), 0), 0);
  const totalQuiz = modules.reduce((n, a) => n + (a.quiz ? a.quiz.length : 0), 0);
  const doneCount = modules.reduce((n, a) => n + a.lessons.filter((_, j) => saved.done[a.id + '-' + j]).length, 0);
  const projDone = PROJECTS.filter(p => saved.done['proj-' + p.id]).length;
  const quizCorrect = Object.values(saved.quiz).filter(Boolean).length;
  return { totalLessons, totalExamples, totalQuiz, doneCount, projDone, quizCorrect, xp: (doneCount + projDone) * 25 + quizCorrect * 10 + (Number(saved.bonusXp) || 0) };
}

function openMenu() {
  closeTopMenus();
  $('sidebar').classList.add('open');
  $('backdrop').classList.add('open');
  document.body.classList.add('drawer-open');
  if ($('menu')) $('menu').setAttribute('aria-expanded', 'true');
  if ($('sidebarClose')) setTimeout(() => $('sidebarClose').focus(), 20);
}

function closeMenu(restoreFocus = false) {
  const wasOpen = $('sidebar') && $('sidebar').classList.contains('open');
  if ($('sidebar')) $('sidebar').classList.remove('open');
  if ($('backdrop')) $('backdrop').classList.remove('open');
  document.body.classList.remove('drawer-open');
  if ($('menu')) $('menu').setAttribute('aria-expanded', 'false');
  if (restoreFocus && wasOpen && $('menu')) $('menu').focus();
}

function closeTopMenus(restoreEl) {
  [
    ['topTracksBtn', 'tracksMenu'],
    ['topProBtn', 'proMenu']
  ].forEach(([btnId, menuId]) => {
    const b = $(btnId), p = $(menuId);
    if (p) p.hidden = true;
    if (b) b.setAttribute('aria-expanded', 'false');
  });
  if (restoreEl) restoreEl.focus();
}

function toggleTopMenu(btnId, menuId) {
  const b = $(btnId), p = $(menuId);
  if (!b || !p) return;
  const willOpen = p.hidden;
  closeTopMenus();
  if ($('searchResults')) $('searchResults').hidden = true;
  if (willOpen) {
    p.hidden = false;
    b.setAttribute('aria-expanded', 'true');
  }
}

function closeMobileSearch() {
  const hdr = $('topHeader');
  const btn = $('searchToggleBtn');
  if (hdr) hdr.classList.remove('search-open');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

function openTrackLesson(moduleIndex, lessonIndex = 0) {
  mid = moduleIndex;
  idx = Math.min(Math.max(lessonIndex, 0), modules[moduleIndex].lessons.length - 1);
  exIdx = 0;
  view = 'lesson';
  device = m().id === 'mobile' ? '320px' : '100%';
  closeTopMenus();
  closeMenu();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderTopMenus() {
  const tracksMenu = $('tracksMenu');
  if (tracksMenu) {
    tracksMenu.innerHTML =
      '<div class="mega-head"><div><strong>Tüm Öğrenme Atölyeleri</strong><small>' + modules.length + ' atölye • ' + totalStats().totalLessons + ' etkileşimli ders</small></div><button type="button" class="secondary sm" id="megaOpenSidebar">☰ Yan Menüde Aç</button></div>' +
      '<div class="mega-grid">' +
        categories.map(cat => {
          const cm = categoryMeta[cat] || { icon: '📘', color: '#087f70' };
          const list = modules.map((a, i) => ({ a, i })).filter(x => x.a.cat === cat);
          return '<div class="mega-col">' +
            '<div class="mega-col-title"><span aria-hidden="true">' + cm.icon + '</span> ' + esc(cat) + '</div>' +
            list.map(({ a, i }) => {
              const done = a.lessons.filter((_, j) => saved.done[a.id + '-' + j]).length;
              const isCur = (view === 'lesson' || view === 'quiz') && i === mid;
              return '<button type="button" class="mega-item' + (isCur ? ' active' : '') + '" data-top-module="' + i + '">' +
                moduleLogo(a, 'sm') +
                '<span class="mega-item-text"><b>' + esc(a.name) + '</b><small>' + done + '/' + a.lessons.length + ' ders</small></span>' +
              '</button>';
            }).join('') +
          '</div>';
        }).join('') +
      '</div>';
    tracksMenu.querySelectorAll('[data-top-module]').forEach(btn => {
      btn.onclick = () => openTrackLesson(Number(btn.dataset.topModule), 0);
    });
    const megaSide = $('megaOpenSidebar');
    if (megaSide) megaSide.onclick = () => openMenu();
  }

  const proMenu = $('proMenu');
  if (proMenu) {
    proMenu.innerHTML =
      '<div class="mega-head"><div><strong>Uygulamalı Pro Stüdyolar</strong><small>Tarayıcıda çalışan tam ekran laboratuvarlar</small></div></div>' +
      '<div class="pro-menu-list">' +
        Object.keys(PRO_PAGES).map(k => {
          const pp = PRO_PAGES[k], cp = proProgress(k);
          const pctP = cp.total ? Math.round(cp.done / cp.total * 100) : 100;
          const statLbl = cp.total ? (cp.done + '/' + cp.total) : 'Lab';
          return '<a class="pro-menu-item" href="' + pp.url + '" style="--c:' + pp.color + '">' +
            proLogo(k) +
            '<span class="pro-menu-body"><b>' + esc(pp.name) + '</b><small>' + esc(pp.meta) + '</small><span class="mini-progress"><span style="width:' + pctP + '%"></span></span></span>' +
            '<span class="pro-menu-stat">' + statLbl + '</span>' +
          '</a>';
        }).join('') +
      '</div>';
  }
}

function nav() {
  document.body.dataset.view = view;
  let html = '';
  for (const cat of categories) {
    const list = modules.map((a, i) => ({ a, i })).filter(x => x.a.cat === cat);
    if (!list.length) continue;
    const cm = categoryMeta[cat] || { icon: '📘', color: '#087f70' };
    html += '<div class="side-label"><span class="side-cat-ico" aria-hidden="true">' + cm.icon + '</span><span>' + esc(cat) + '</span><span class="side-cat-num">' + list.length + '</span></div>';
    for (const { a, i } of list) {
      const done = a.lessons.filter((_, j) => saved.done[a.id + '-' + j]).length;
      const pctM = Math.round((done / a.lessons.length) * 100);
      const active = (view === 'lesson' || view === 'quiz') && i === mid ? ' active' : '';
      const complete = done === a.lessons.length ? ' is-done' : '';
      html += '<button type="button" class="nav-item' + active + complete + '" data-module="' + i + '" style="--c:' + a.color + '">' +
        moduleLogo(a) +
        '<span class="nav-item-main"><span class="nav-item-name">' + esc(a.name) + '</span><span class="nav-mini-bar" aria-hidden="true"><span style="width:' + pctM + '%"></span></span></span>' +
        '<span class="count">' + (complete ? '✓ ' : '') + done + '/' + a.lessons.length + '</span></button>';
      if (PRO_PAGES[a.id]) {
        const pp = PRO_PAGES[a.id], cp = proProgress(a.id);
        html += '<a class="nav-item nav-sub" href="' + pp.url + '" style="--c:' + pp.color + '">' + proLogo(a.id, 'sub-icon') + '<span class="nav-item-main"><span class="nav-item-name">' + esc(pp.name) + '</span><small class="nav-sub-tag">PRO STÜDYO</small></span><span class="count">' + (cp.total ? (cp.done + '/' + cp.total) : '51 parça') + '</span></a>';
      }
    }
  }
  $('modules').innerHTML = html;
  document.querySelectorAll('[data-module]').forEach(b => {
    b.onclick = () => openTrackLesson(Number(b.dataset.module), 0);
  });
  $('homeNavBtn').classList.toggle('active', view === 'home');
  $('overviewBtn').classList.toggle('active', view === 'overview');
  $('teacherBtn').classList.toggle('active', view === 'teacher');
  if ($('accountNavBtn')) $('accountNavBtn').classList.toggle('active', view === 'account');
  if ($('adminBtn')) $('adminBtn').classList.toggle('active', view === 'admin');
  $('xp').textContent = totalStats().xp;

  document.querySelectorAll('[data-top-nav]').forEach(btn => {
    const keyNav = btn.dataset.topNav;
    const isActive =
      (keyNav === 'home' && (view === 'home' || view === 'lesson' || view === 'quiz')) ||
      (keyNav === 'projects' && (view === 'projects' || view === 'project')) ||
      keyNav === view;
    btn.classList.toggle('active', isActive);
    if (isActive) btn.setAttribute('aria-current', 'page');
    else btn.removeAttribute('aria-current');
  });

  document.querySelectorAll('#sidebar .nav-item').forEach(b => {
    if (b.classList.contains('active')) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
  });
  renderTopMenus();
  syncHash();
}

function fileName(mode) {
  return { html: 'index.html', css: 'stil.css', js: 'script.js', python: 'main.py', board: 'sketch.ino', sql: 'sorgu.sql' }[mode] || extraNames[mode];
}

function home() {
  job++;
  clearInterval(blink);
  view = 'home';
  nav();
  closeMenu();
  const st = totalStats();
  $('crumb').textContent = 'LittleCode / Dersler';
  document.title = 'LittleCode — Etkileşimli Kodlama ve Bilişim Akademisi';

  const isList = saved.viewMode === 'list';
  let catsHtml = '';
  for (const cat of categories) {
    const cm = categoryMeta[cat] || { icon: '📘', color: '#6845e5' };
    const list = modules.map((a, i) => ({ a, i })).filter(x => x.a.cat === cat);
    const catLessons = list.reduce((sum, x) => sum + x.a.lessons.length, 0);
    catsHtml += '<section class="cat-section" data-cat-section="' + esc(cat) + '">' +
      '<div class="cat-head"><div class="cat-head-title"><span class="cat-ico" style="--c:' + cm.color + '" aria-hidden="true">' + cm.icon + '</span><div><h2>' + esc(cat) + '</h2><small>' + list.length + ' atölye • ' + catLessons + ' ders</small></div></div></div>' +
      '<div class="track-grid' + (isList ? ' list-view' : '') + '">' +
      list.map(({ a, i }) => {
        const done = a.lessons.filter((_, j) => saved.done[a.id + '-' + j]).length;
        const exCount = a.lessons.reduce((k, x) => k + x.examples.length, 0);
        const pctM = Math.round(done / a.lessons.length * 100);
        const isFav = saved.favorites.includes(a.id);
        const linkedStudio = PRO_PAGES[a.id] || (a.id === 'arduino' ? PRO_PAGES.esp : null);
        const studioPillHtml = linkedStudio
          ? '<a class="track-studio-link" href="' + linkedStudio.url + '" title="' + esc(linkedStudio.desc) + '"><span aria-hidden="true">🚀</span> <span><b>Entegre Stüdyo:</b> ' + esc(linkedStudio.name) + '</span><span class="tsl-go" aria-hidden="true">→</span></a>'
          : '';
        return '<article class="track-card' + (done === a.lessons.length ? ' complete' : '') + '" data-mod-id="' + esc(a.id) + '" data-fav="' + (isFav ? '1' : '0') + '" style="--c:' + a.color + '">' +
          '<div class="track-card-top">' +
            moduleLogo(a) +
            '<div class="track-title"><h3>' + esc(a.name) + '</h3><span class="track-meta">' + a.lessons.length + ' ders • ' + exCount + ' örnek • ' + (a.quiz || []).length + ' soru</span></div>' +
            '<button type="button" class="fav-btn' + (isFav ? ' saved' : '') + '" data-fav-toggle="' + esc(a.id) + '" aria-pressed="' + String(isFav) + '" aria-label="' + esc(a.name) + (isFav ? ' favorilerden çıkar' : ' favorilere ekle') + '" title="' + (isFav ? 'Favorilerden çıkar' : 'Favorilere kaydet') + '">' + (isFav ? '★' : '☆') + '</button>' +
          '</div>' +
          '<p>' + esc(a.desc) + '</p>' +
          studioPillHtml +
          '<div class="track-card-foot">' +
            '<div class="mini-progress" role="img" aria-label="' + done + ' / ' + a.lessons.length + ' ders tamamlandı"><span style="width:' + pctM + '%"></span></div>' +
            '<small class="pct">%' + pctM + '</small>' +
            '<button type="button" class="primary" data-open="' + i + '">' + (done === a.lessons.length ? 'Tekrar Et' : done ? 'Devam Et' : 'Başla') + '</button>' +
          '</div>' +
        '</article>';
      }).join('') +
      '</div></section>';
  }

  const anns = (typeof authState !== 'undefined' && Array.isArray(authState.announcements)) ? authState.announcements : [];
  const annsHtml = anns.length
    ? '<section class="ann-stack">' + anns.map(a =>
        '<div class="ann-banner ' + esc(a.level || 'info') + '"><div><strong>📢 ' + esc(a.title) + '</strong><p>' + esc(a.body) + '</p></div></div>'
      ).join('') + '</section>'
    : '';

  const lastMod = saved.last ? modules.findIndex(x => x.id === saved.last.m) : -1;
  const lastLesson = lastMod >= 0 ? modules[lastMod].lessons[saved.last.i] : null;
  const earned = badgeDefs.filter(b => saved.badges[b.id]).length;

  const proShowcaseHtml =
    '<section class="pro-showcase" id="proShowcase" aria-label="Öne çıkan Pro Stüdyolar">' +
      '<div class="section-head">' +
        '<div><span class="section-kicker">Etkileşimli Laboratuvarlar</span><h2>Pro Stüdyolar</h2></div>' +
        '<button type="button" class="secondary sm" id="allStudiosBtn">Tüm Pro Stüdyolar →</button>' +
      '</div>' +
      '<div class="pro-showcase-grid">' +
        Object.keys(PRO_PAGES).map(k => {
          const pp = PRO_PAGES[k], cp = proProgress(k);
          const pctP = cp.total ? Math.round(cp.done / cp.total * 100) : 100;
          const footLbl = cp.total ? (cp.done + '/' + cp.total) : '51 bileşen';
          return '<a class="pro-feature-card" href="' + pp.url + '" style="--c:' + pp.color + '">' +
            '<div class="pro-feature-top">' + proLogo(k, 'pro-lg') + '<span class="pro-feature-badge">PRO STÜDYO</span></div>' +
            '<h3>' + esc(pp.name) + '</h3>' +
            '<p>' + esc(pp.desc) + '</p>' +
            '<div class="pro-feature-meta">' + esc(pp.meta) + '</div>' +
            '<div class="pro-feature-foot"><div class="mini-progress" role="img" aria-label="' + (cp.total ? (cp.done + ' / ' + cp.total + ' görev tamamlandı') : 'Etkileşimli devre laboratuvarı') + '"><span style="width:' + pctP + '%"></span></div><small>' + footLbl + '</small><span class="pro-feature-go">Aç →</span></div>' +
          '</a>';
        }).join('') +
      '</div>' +
    '</section>';

  const filterBarHtml =
    '<div class="tracks-toolbar" id="tracksSection">' +
      '<div class="home-filters" role="group" aria-label="Kategori filtresi">' +
        '<button type="button" class="filter-pill' + (homeCatFilter === 'all' ? ' active' : '') + '" data-cat-filter="all" aria-pressed="' + String(homeCatFilter === 'all') + '"><span aria-hidden="true">✦</span> Tümü <span class="filter-cnt">' + modules.length + '</span></button>' +
        categories.map(c => {
          const cm = categoryMeta[c] || { icon: '📘' };
          const cnt = modules.filter(x => x.cat === c).length;
          const on = homeCatFilter === c;
          return '<button type="button" class="filter-pill' + (on ? ' active' : '') + '" data-cat-filter="' + esc(c) + '" aria-pressed="' + String(on) + '"><span aria-hidden="true">' + cm.icon + '</span> ' + esc(c) + ' <span class="filter-cnt">' + cnt + '</span></button>';
        }).join('') +
      '</div>' +
      '<div class="toolbar-controls">' +
        '<button type="button" class="soft fav-filter-btn' + (homeOnlyFavs ? ' active' : '') + '" id="favFilterBtn" aria-pressed="' + String(homeOnlyFavs) + '" title="Yalnızca favori dersleri göster">★ Favoriler (<span id="favCount">' + saved.favorites.length + '</span>)</button>' +
        '<div class="view-toggle" role="group" aria-label="Görünüm biçimi">' +
          '<button type="button" class="view-btn' + (!isList ? ' active' : '') + '" data-view-mode="grid" aria-pressed="' + String(!isList) + '" title="Kart görünümü">▦ Kart</button>' +
          '<button type="button" class="view-btn' + (isList ? ' active' : '') + '" data-view-mode="list" aria-pressed="' + String(isList) + '" title="Liste görünümü">☰ Liste</button>' +
        '</div>' +
      '</div>' +
    '</div>';

  const continueStripHtml = lastLesson
    ? '<div class="cg-resume">' +
        moduleLogo(modules[lastMod]) +
        '<div class="cg-resume-txt"><small>KALDIĞIN YERDEN DEVAM ET</small><b>' + esc(modules[lastMod].name) + ' · ' + esc(lastLesson.title) + '</b></div>' +
        '<button type="button" class="primary" id="continueBtn">▶ Devam et</button>' +
      '</div>'
    : '<div class="cg-resume">' +
        moduleLogo(modules[0]) +
        '<div class="cg-resume-txt"><small>ÖNERİLEN İLK ADIM</small><b>' + esc(modules[0].name) + ' · ' + esc(modules[0].lessons[0].title) + '</b></div>' +
        '<button type="button" class="primary" id="quickStartBtn">▶ Derse başla</button>' +
      '</div>';

  const learningOverviewHtml =
    '<section class="cg-learning-overview" aria-label="Öğrenme panon">' +
      '<div class="cg-metrics">' +
        '<button type="button" class="cg-metric" id="mMetricXp"><span class="cg-mico m-xp" aria-hidden="true">⚡</span><span><b>' + st.xp + ' XP</b><small>Toplam puanın</small></span></button>' +
        '<button type="button" class="cg-metric" id="chipStreak"><span class="cg-mico m-streak" aria-hidden="true">🔥</span><span><b>' + streak() + ' gün</b><small>Öğrenme serisi</small></span></button>' +
        '<button type="button" class="cg-metric" id="chipBadges"><span class="cg-mico m-badges" aria-hidden="true">🏆</span><span><b>' + earned + ' / ' + badgeDefs.length + '</b><small>Başarı rozeti</small></span></button>' +
        '<button type="button" class="cg-metric" id="mMetricDone"><span class="cg-mico m-done" aria-hidden="true">✓</span><span><b>' + st.doneCount + ' / ' + st.totalLessons + '</b><small>Tamamlanan ders</small></span></button>' +
      '</div>' +
      continueStripHtml +
    '</section>';

  $('content').innerHTML =
    '<section class="cg-banner">' +
      '<div class="cg-banner-intro">' +
        '<h1>Ders kataloğu</h1>' +
        '<p>' + modules.length + ' farklı alanda <strong>' + st.totalLessons + ' uygulamalı ders</strong> ile öğren, dene ve üret.</p>' +
        '<div class="home-search-wrap">' +
          '<label class="cg-banner-search">' +
            '<span class="cg-search-ico" aria-hidden="true">⌕</span>' +
            '<input id="homeSearchInput" type="search" placeholder="Ders, konu, proje veya Pro Stüdyo ara..." aria-label="Ders, konu veya proje ara" autocomplete="off">' +
            '<kbd>/</kbd>' +
          '</label>' +
          '<div id="homeSearchResults" class="search-results home-search-results" role="region" aria-label="Arama sonuçları" hidden></div>' +
        '</div>' +
        '<div class="cg-banner-quick-links">' +
          '<a class="cg-banner-circuit" href="circuit-lab/index.html">' +
            '<span class="cg-circuit-ico" aria-hidden="true">' + VECTOR_ICON.esp + '</span>' +
            '<span><b>Circuit Lab 4.2</b><small>52 bileşen · Multimetre · Şema</small></span>' +
            '<span class="cg-circuit-go" aria-hidden="true">›</span>' +
          '</a>' +
          '<a class="cg-banner-circuit" href="code-studio.html">' +
            '<span class="cg-circuit-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg></span>' +
            '<span><b>Code Studio</b><small>Akıllı görev · 9 mod · ZIP</small></span>' +
            '<span class="cg-circuit-go" aria-hidden="true">›</span>' +
          '</a>' +
          '<a class="cg-banner-circuit" href="#/algoritma" id="homeAlgoLink">' +
            '<span class="cg-circuit-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="5" rx="1"/><polygon points="14,10 19,14 14,18 9,14"/><path d="M6.5 8v6h2.5"/></svg></span>' +
            '<span><b>Algoritma &amp; Animasyon</b><small>Akış şeması · 6 konu</small></span>' +
            '<span class="cg-circuit-go" aria-hidden="true">›</span>' +
          '</a>' +
        '</div>' +
      '</div>' +
      '<div class="cg-banner-art" aria-hidden="true"><img src="laptop-hd.webp" alt="" width="1774" height="887" fetchpriority="high"></div>' +
    '</section>' +
    kademeShowcaseHtml() +
    learningOverviewHtml +
    annsHtml +
    filterBarHtml +
    '<div id="tracksCatalog">' + catsHtml + '<div id="favEmptyMsg" class="panel empty-fav-msg" hidden><p>Henüz favori ders kaydetmedin. Ders kartlarının sağ üstündeki <strong>☆</strong> yıldızına tıklayarak favorilerine ekleyebilirsin.</p></div></div>';

  function applyHomeFilters() {
    const q = ($('homeSearchInput')?.value || '').trim().toLocaleLowerCase('tr');
    let visibleCount = 0;
    document.querySelectorAll('#tracksCatalog [data-cat-section]').forEach(sec => {
      const catMatch = homeCatFilter === 'all' || sec.dataset.catSection === homeCatFilter;
      let secVis = 0;
      sec.querySelectorAll('.track-card').forEach(card => {
        const txt = card.textContent.toLocaleLowerCase('tr');
        const favOk = !homeOnlyFavs || card.dataset.fav === '1';
        const qOk = !q || txt.includes(q);
        const show = catMatch && favOk && qOk;
        card.hidden = !show;
        if (show) { secVis++; visibleCount++; }
      });
      sec.hidden = secVis === 0;
    });
    if ($('favEmptyMsg')) $('favEmptyMsg').hidden = !(homeOnlyFavs && visibleCount === 0);
  }

  const hSearch = $('homeSearchInput');
  const hResults = $('homeSearchResults');
  if (hSearch && hResults) {
    hSearch.oninput = () => {
      applyHomeFilters();
      const q = hSearch.value.trim().toLocaleLowerCase('tr');
      if (!q) { hResults.hidden = true; hResults.innerHTML = ''; return; }
      const hits = [];
      modules.forEach((a, mi) => {
        a.lessons.forEach((les, li) => {
          if (a.name.toLocaleLowerCase('tr').includes(q) || les.title.toLocaleLowerCase('tr').includes(q) || les.theory.toLocaleLowerCase('tr').includes(q)) {
            hits.push({ mi, li, mod: a.name, title: les.title });
          }
        });
      });
      const projHits = PROJECTS.filter(p => (p.title + ' ' + p.cat + ' ' + p.desc).toLocaleLowerCase('tr').includes(q));
      const proHits = Object.keys(PRO_PAGES).flatMap(k => PRO_PAGES[k].search.filter(([t, , words]) => (t + ' ' + words).toLocaleLowerCase('tr').includes(q)).map(([t, tab]) => ({ t, tab, pp: PRO_PAGES[k] })));
      hResults.hidden = false;
      hResults.innerHTML = (hits.length || projHits.length || proHits.length)
        ? projHits.map(p => '<button type="button" class="search-hit" data-hit-proj="' + esc(p.id) + '">📁 ' + esc(p.title) + '<small>Proje • ' + esc(p.cat) + '</small></button>').join('') +
          hits.slice(0, 8).map(h => '<button type="button" class="search-hit" data-hit-m="' + h.mi + '" data-hit-l="' + h.li + '">' + esc(h.title) + '<small>' + esc(h.mod) + '</small></button>').join('') +
          proHits.slice(0, 4).map(h => '<a class="search-hit" href="' + h.pp.url + '#' + h.tab + '">' + h.pp.icon + ' ' + esc(h.t) + '<small>' + esc(h.pp.name) + '</small></a>').join('')
        : '<div class="search-hit"><small>Sonuç bulunamadı.</small></div>';
      hResults.querySelectorAll('[data-hit-m]').forEach(btn => {
        btn.onclick = () => { hResults.hidden = true; openTrackLesson(+btn.dataset.hitM, +btn.dataset.hitL); };
      });
      hResults.querySelectorAll('[data-hit-proj]').forEach(btn => {
        btn.onclick = () => { hResults.hidden = true; projectView(btn.dataset.hitProj); };
      });
    };
    hSearch.onkeydown = e => {
      if (e.key === 'Escape') { hSearch.value = ''; hSearch.dispatchEvent(new Event('input')); hSearch.blur(); }
      else if (e.key === 'Enter') { const first = hResults.querySelector('[data-hit-m],[data-hit-proj],a.search-hit'); if (first) first.click(); }
    };
    hSearch.onfocus = () => { if (hSearch.value.trim()) hResults.hidden = false; };
  }

  if ($('mMetricXp')) $('mMetricXp').onclick = () => overview(false);
  if ($('mMetricDone')) $('mMetricDone').onclick = () => overview(false);
  if ($('homeAlgoLink')) $('homeAlgoLink').onclick = e => { e.preventDefault(); algoritmaView(); };
  if ($('allStudiosBtn')) $('allStudiosBtn').onclick = () => studiosView();

  document.querySelectorAll('[data-cat-filter]').forEach(btn => {
    btn.onclick = () => {
      homeCatFilter = btn.dataset.catFilter;
      document.querySelectorAll('[data-cat-filter]').forEach(b => {
        const on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      applyHomeFilters();
    };
  });

  if ($('favFilterBtn')) {
    $('favFilterBtn').onclick = () => {
      homeOnlyFavs = !homeOnlyFavs;
      $('favFilterBtn').classList.toggle('active', homeOnlyFavs);
      $('favFilterBtn').setAttribute('aria-pressed', String(homeOnlyFavs));
      applyHomeFilters();
    };
  }

  document.querySelectorAll('[data-view-mode]').forEach(btn => {
    btn.onclick = () => {
      saved.viewMode = btn.dataset.viewMode;
      save();
      const listOn = saved.viewMode === 'list';
      document.querySelectorAll('[data-view-mode]').forEach(b => {
        const on = b.dataset.viewMode === saved.viewMode;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      document.querySelectorAll('#tracksCatalog .track-grid').forEach(g => g.classList.toggle('list-view', listOn));
    };
  });

  document.querySelectorAll('[data-fav-toggle]').forEach(btn => {
    btn.onclick = e => {
      e.stopPropagation();
      const id = btn.dataset.favToggle;
      const i = saved.favorites.indexOf(id);
      const nowFav = i < 0;
      if (nowFav) saved.favorites.push(id); else saved.favorites.splice(i, 1);
      save();
      btn.classList.toggle('saved', nowFav);
      btn.setAttribute('aria-pressed', String(nowFav));
      btn.textContent = nowFav ? '★' : '☆';
      const card = btn.closest('.track-card');
      if (card) card.dataset.fav = nowFav ? '1' : '0';
      if ($('favCount')) $('favCount').textContent = saved.favorites.length;
      if (homeOnlyFavs) applyHomeFilters();
    };
  });

  const resumeOrStart = () => {
    if (lastLesson) openTrackLesson(lastMod, saved.last.i);
    else openTrackLesson(0, 0);
  };
  if ($('continueBtn')) $('continueBtn').onclick = resumeOrStart;
  if ($('quickStartBtn')) $('quickStartBtn').onclick = () => openTrackLesson(0, 0);
  if ($('chipStreak')) $('chipStreak').onclick = () => { overview(false); window.scrollTo(0, 0); };
  if ($('chipBadges')) $('chipBadges').onclick = () => { overview(false); window.scrollTo(0, 0); };
  document.querySelectorAll('[data-open]').forEach(btn => {
    btn.onclick = () => openTrackLesson(Number(btn.dataset.open), 0);
  });
  applyHomeFilters();
}

function projectsView() {
  job++;
  clearInterval(blink);
  view = 'projects';
  curProject = null;
  nav();
  closeMenu();
  const doneCnt = PROJECTS.filter(p => saved.done['proj-' + p.id]).length;
  const levels = ['Tümü', 'Başlangıç', 'Orta', 'İleri'];
  const cats = ['Tümü', ...new Set(PROJECTS.map(p => p.cat))];
  const visible = PROJECTS.filter(p => (projLevelFilter === 'Tümü' || (p.level || 'Başlangıç') === projLevelFilter) && (projCatFilter === 'Tümü' || p.cat === projCatFilter));
  $('crumb').textContent = 'LittleCode / Projeler';
  document.title = 'Projeler Merkezi — LittleCode';

  const batches = Array.isArray(window.LITTLECODE_PROJECT_BATCHES) ? window.LITTLECODE_PROJECT_BATCHES : [];
  const batchApprovals = saved.projBatchApprovals || {};
  const canApproveBatches = typeof isTeacherOrAdmin === 'function' && isTeacherOrAdmin();
  $('content').innerHTML =
    '<section class="hero">' +
      '<div>' +
        '<div class="eyebrow">17 Eğitim Alanında Doğrulanmış Projeler • Hedef: 170 Proje (Grup 1–5: ' + PROJECTS.length + '/170)</div>' +
        '<h1>Projeler Merkezi</h1>' +
        '<p>4 temel proje + 17 alanda teknik ve pedagojik denetimden geçmiş projeler (toplam <strong>' + PROJECTS.length + ' / 170</strong>). Bir proje seç, görevleri adım adım çöz ve doğrula.</p>' +
      '</div>' +
      '<div class="progress-wrap"><b>' + doneCnt + ' / ' + PROJECTS.length + '</b><div class="bar"><span style="width:' + Math.round(doneCnt / PROJECTS.length * 100) + '%"></span></div><small>Tamamlanan proje</small></div>' +
    '</section>' +
    '<div class="tracks-toolbar" style="margin-top:16px">' +
      '<div class="home-filters" role="group" aria-label="Seviye filtresi">' +
        levels.map(lv => '<button type="button" class="filter-pill' + (projLevelFilter === lv ? ' active' : '') + '" data-proj-lvl="' + esc(lv) + '">' + esc(lv) + '</button>').join('') +
      '</div>' +
      '<select id="projCatSel" class="soft" aria-label="Alan filtresi" style="padding:8px 12px;font-weight:700">' +
        cats.map(c => '<option value="' + esc(c) + '"' + (projCatFilter === c ? ' selected' : '') + '>' + esc(c === 'Tümü' ? 'Tüm Alanlar (' + PROJECTS.length + ')' : c) + '</option>').join('') +
      '</select>' +
    '</div>' +
    '<div class="projects-grid">' +
      visible.map(p => {
        const mod = modById(p.modId) || { id: p.modId, color: p.color, icon: p.cat.slice(0, 2) };
        const isDone = Boolean(saved.done['proj-' + p.id]);
        return '<article class="track-card project-card' + (isDone ? ' complete' : '') + '" style="--c:' + p.color + '">' +
          '<div class="track-card-top">' +
            moduleLogo(mod, 'lg') +
            '<div class="track-title"><h3>' + esc(p.title) + '</h3><span class="track-meta">' + esc(p.cat) + ' · ' + esc(p.level || 'Başlangıç') + ' · ' + esc(p.duration || '15 dk') + '</span></div>' +
            (isDone ? '<span class="done-pill">✓ Tamamlandı</span>' : '') +
          '</div>' +
          '<p>' + esc(p.desc) + '</p>' +
          '<div class="track-card-foot">' +
            '<span class="proj-cat-badge">' + esc(p.cat) + '</span>' +
            '<button type="button" class="primary" data-open-project="' + esc(p.id) + '">▶ ' + (isDone ? 'Tekrar aç' : 'Projeyi aç') + '</button>' +
          '</div>' +
        '</article>';
      }).join('') +
    '</div>' +
    '<section class="proj-audit-panel" id="projAuditQueue">' +
      '<div class="proj-audit-head">' +
        '<div><span class="section-kicker">3 Aşamalı Denetim &amp; Yetkili Öğretmen Onay Kuyruğu</span><h2 style="margin:2px 0 0">Üretim ve Denetim Kayıtları (' + PROJECTS.length + ' / 170)</h2></div>' +
        '<a class="secondary sm" href="code-studio.html#project" style="text-decoration:none">📁 Code Studio’da Proje Başlat →</a>' +
      '</div>' +
      '<div class="proj-audit-grid">' +
        batches.map(b => {
          const isApproved = b.status === 'approved' || (canApproveBatches && batchApprovals[b.id] === 'approved');
          return '<div class="proj-batch-card ' + (isApproved ? 'approved' : 'pending') + '">' +
            '<div class="proj-batch-top"><strong>' + esc(b.name) + '</strong><span class="proj-status-pill ' + (isApproved ? 'ok' : 'wait') + '">' + (isApproved ? '✓ Öğretmen Onaylı' : '⏳ Öğretmen Onayı Bekliyor') + '</span></div>' +
            '<div><b>Kapsam:</b> ' + b.count + ' proje · ' + esc(b.domains) + '</div>' +
            '<div><b>Teknik Denetim:</b> ' + esc(b.techAudit) + '</div>' +
            '<div><b>Pedagojik Denetim:</b> ' + esc(b.eduAudit) + '</div>' +
            (b.status !== 'approved'
              ? (canApproveBatches
                ? '<div style="margin-top:4px"><button type="button" class="' + (isApproved ? 'secondary' : 'primary') + ' sm" data-toggle-batch="' + esc(b.id) + '">' + (isApproved ? '↺ Onayı Geri Al' : '✓ Yetkili Öğretmen Olarak Onayla') + '</button></div>'
                : '<div class="muted" style="font-size:12px;margin-top:4px">🔒 Onay yetkisi yalnızca giriş yapmış <strong>Öğretmen / Yönetici</strong> hesaplarına açıktır.</div>')
              : '') +
          '</div>';
        }).join('') +
      '</div>' +
      '<div class="proj-agent-flow">' +
        '<div class="proj-agent-step"><b>1. Üretim Aşaması</b>Amaç, ön bilgi, kazanım, görsel hedef, en az 3 aşamalı görev, kademeli ipucu, alternatif çözüm ve rubrik üretir.</div>' +
        '<div class="proj-agent-step"><b>2. Teknik Denetim Aşaması</b>Her projenin ana çözümünü, alternatif çözümünü ve başlangıç kodunu gerçek tarayıcı motorlarında doğrular.</div>' +
        '<div class="proj-agent-step"><b>3. Pedagojik Denetim Aşaması</b>MEB kazanım uyumu, yaş/seviye doğruluğu ve anlatım kalitesini denetler; tek satırlık görevleri ileri sınıf saymaz.</div>' +
        '<div class="proj-agent-step"><b>4. Yetkili Öğretmen Onayı</b>Misafir ve öğrenci hesapları onay veremez; kalan ' + Math.max(0, 170 - PROJECTS.length) + ' proje sonraki gruplarda (89 → 123 → 157 → 170) eklenir.</div>' +
      '</div>' +
    '</section>';

  document.querySelectorAll('[data-open-project]').forEach(btn => {
    btn.onclick = () => projectView(btn.dataset.openProject);
  });
  document.querySelectorAll('[data-proj-lvl]').forEach(btn => {
    btn.onclick = () => { projLevelFilter = btn.dataset.projLvl; projectsView(); };
  });
  document.querySelectorAll('[data-toggle-batch]').forEach(btn => {
    btn.onclick = () => {
      if (typeof isTeacherOrAdmin !== 'function' || !isTeacherOrAdmin()) return;
      const bid = btn.dataset.toggleBatch;
      saved.projBatchApprovals = saved.projBatchApprovals || {};
      saved.projBatchApprovals[bid] = saved.projBatchApprovals[bid] === 'approved' ? 'pending' : 'approved';
      save();
      projectsView();
    };
  });
  if ($('projCatSel')) $('projCatSel').onchange = () => { projCatFilter = $('projCatSel').value; projectsView(); };
}

function projectView(pid) {
  const p = PROJECTS.find(x => x.id === pid);
  if (!p) return projectsView();
  job++;
  clearInterval(blink);
  view = 'project';
  curProject = p;
  nav();
  closeMenu();
  const isDone = Boolean(saved.done['proj-' + p.id]);
  const draftKey = 'proj-' + p.id;
  $('crumb').textContent = 'LittleCode / Projeler / ' + p.title;
  document.title = p.title + ' • Projeler — LittleCode';

  const outLabel = p.mode === 'html' ? 'TARAYICI ÖNİZLEMESİ' : p.mode === 'board' ? 'DEVRE SİMÜLASYONU' : p.mode === 'fusion' ? 'CANLI ÖNİZLEME' : 'ÇIKTI KONSOLU';

  const metaBoxHtml = (p.goal || p.kazanim || (p.tasks && p.tasks.length))
    ? '<div class="proj-meta-card" style="display:grid;gap:8px;padding:12px 14px;border-radius:12px;background:var(--surface-2);border:1px solid var(--line);margin-bottom:14px;font-size:13.5px">' +
        (p.goal ? '<div><strong>🎯 Amaç:</strong> ' + esc(p.goal) + '</div>' : '') +
        (p.kazanim ? '<div><strong>🎓 Kazanım:</strong> ' + esc(p.kazanim) + '</div>' : '') +
        (p.prereq ? '<div><strong>📚 Ön Bilgi:</strong> ' + esc(p.prereq) + ' · <strong>Seviye:</strong> ' + esc(p.level || 'Orta') + ' · <strong>Süre:</strong> ' + esc(p.duration || '20 dk') + '</div>' : '') +
        (p.visualTarget ? '<div><strong>👁 Hedef Çıktı / Görünüm:</strong> ' + esc(p.visualTarget) + '</div>' : '') +
        (Array.isArray(p.tasks) && p.tasks.length ? '<div><strong>📋 Proje Görev Adımları:</strong><ul style="margin:6px 0 0;padding-left:18px;display:grid;gap:3px">' + p.tasks.map(t => '<li>' + esc(t) + '</li>').join('') + '</ul></div>' : '') +
        (Array.isArray(p.rubric) && p.rubric.length ? '<div><strong>✓ Değerlendirme Rubriği:</strong> ' + p.rubric.map(r => '<span class="proj-cat-badge" style="margin-right:5px">' + esc(r) + '</span>').join('') + '</div>' : '') +
      '</div>'
    : '';

  $('content').innerHTML =
    '<section class="hero">' +
      '<div>' +
        '<div class="eyebrow"><a href="#/projeler" id="projBackCrumb" style="color:inherit;text-decoration:none">Projeler</a> / ' + esc(p.cat) + '</div>' +
        '<h1>' + esc(p.title) + '</h1>' +
        '<p>' + esc(p.cat) + ' projesi • ' + esc(p.level || 'Başlangıç') + ' · ' + esc(p.duration || '15 dk') + ' • Görevi çöz, çalıştır ve doğrula.</p>' +
      '</div>' +
      '<div class="progress-wrap"><b id="projStatVal">' + (isDone ? '1 / 1' : '0 / 1') + '</b><div class="bar"><span id="projStatBar" style="width:' + (isDone ? '100%' : '0%') + '"></span></div><small>Tamamlanan görev</small></div>' +
    '</section>' +

    '<section class="panel" style="margin-top:18px">' +
      '<div class="lesson-top"><span class="step">1</span><h2>Konu anlatımı, hedef ve örnek</h2><button type="button" class="secondary sm jump-lab-btn" id="projJumpLab">⚡ Deneme alanına geç ↓</button></div>' +
      metaBoxHtml +
      '<p class="theory">' + fmtInline(p.theory) + '</p>' +
      '<div class="example">' +
        '<div class="example-container"><div class="example-head">ÖRNEK KOD <span>' + esc(fileName(p.mode)) + '</span></div><pre>' + esc(p.example) + '</pre></div>' +
        '<div class="example-container"><div class="example-head">ÖRNEK SONUÇ</div><div class="example-result" id="projExampleResult"></div></div>' +
      '</div>' +
    '</section>' +

    '<section class="panel" id="projPractice" style="margin-top:18px">' +
      '<div class="lesson-top"><span class="step">2</span><h2>Öğrenci deneme alanı</h2><small>+25 XP / görev</small></div>' +
      '<div class="task"><span class="task-icon">◎</span><div><b>Görevin</b><p>' + fmtInline(p.desc) + '</p></div></div>' +
      '<div class="lab">' +
        '<div class="editor"><div class="lab-head"><span><span class="dots">●●●</span> ' + esc(fileName(p.mode)) + '</span><span>✎ Düzenlenebilir (Ctrl+Enter: Çalıştır)</span></div><textarea id="code" aria-label="Proje kod editörü" spellcheck="false"></textarea></div>' +
        '<div class="output"><div class="lab-head"><span>' + outLabel + '</span>' +
          (p.mode === 'html' ? '<span><button type="button" class="device active" data-p-dev="100%" title="Masaüstü">▣</button><button type="button" class="device" data-p-dev="320px" title="Telefon">▯</button></span>' : '') +
        '</div><div class="output-body" id="output"></div></div>' +
      '</div>' +
      '<div class="tools">' +
        '<button type="button" class="primary run" id="projRun">▶ Çalıştır</button>' +
        '<button type="button" class="primary" id="projVerify">✓ Görevi kontrol et</button>' +
        '<button type="button" class="secondary" id="projHint">💡 İpucu</button>' +
        '<button type="button" class="secondary" id="projShowSol">👁 Çözümü göster</button>' +
        '<button type="button" class="secondary" id="projReset">↺ Başlangıç kodu</button>' +
        '<button type="button" class="secondary" id="projCopy">📋 Kopyala</button>' +
      '</div>' +
      '<div id="feedback" class="feedback" role="status"></div>' +
      '<div id="projSolBox" class="solution-box"><div class="solution-head"><span>Örnek Çözüm</span><button type="button" class="secondary" id="projApplySol">Editöre uygula</button></div><pre>' + esc(p.solution) + '</pre></div>' +
    '</section>' +

    '<div id="v34LessonStudioHost"></div>' +

    '<div class="bottom">' +
      '<button type="button" class="secondary" id="projBackBtn">← Tüm projelere dön</button>' +
      '<button type="button" class="primary" id="projNextBtn">Sonraki proje →</button>' +
    '</div>';

  // Örnek sonucu çiz
  const exRes = $('projExampleResult');
  if (p.mode === 'html') frame(exRes, 'html', p.example, '100%');
  else if (p.mode === 'fusion') extraRun('fusion', p.example, exRes);
  else if (p.mode === 'board') extraBoard(p.example, exRes);
  else exRes.innerHTML = '<pre class="terminal">' + esc(p.exampleResult || '') + '</pre>';

  let pDev = '100%';
  const ed = $('code');
  ed.value = saved.drafts[draftKey] ?? p.starter;
  if (window.LCCodeAssist) window.LCCodeAssist.attach(ed, p.mode, () => 'uno');
  ed.oninput = () => { saved.drafts[draftKey] = ed.value; save(); };
  ed.onkeydown = e => {
    if (e.key === 'Tab') { e.preventDefault(); ed.setRangeText('  ', ed.selectionStart, ed.selectionEnd, 'end'); ed.dispatchEvent(new Event('input')); }
    else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); runProj(false); }
  };

  function runProj(verify) {
    const code = ed.value;
    let out = '';
    if (window.LCCodeAssist) window.LCCodeAssist.report(ed);
    try {
      if (p.mode === 'html' || p.mode === 'css') { frame($('output'), p.mode, code, pDev); out = code; }
      else if (p.mode === 'python') { out = py(code); output(out); }
      else if (p.mode === 'sql') { out = sql(code); output(out); }
      else if (p.mode === 'js') { output('Çalıştırılıyor...'); jsRun(code).then(jsOut => { output(jsOut); if (verify) finishVerify(jsOut); }).catch(err => { output('Hata: ' + err.message); }); return; }
      else if (p.mode === 'board') { out = extraBoard(code, $('output')) ?? board(code); }
      else if (extraNames[p.mode]) { out = extraRun(p.mode, code, $('output')); }
      finishVerify(out);
    } catch (e) {
      output('Hata: ' + e.message);
      if (window.LCCodeAssist) window.LCCodeAssist.report(ed, e.message);
      feedback('Kodunu kontrol et: ' + e.message, 'bad');
    }
    function finishVerify(finalOut) {
      if (verify) {
        if (p.check(code, finalOut)) {
          const was = saved.done[draftKey];
          saved.done[draftKey] = true;
          markActiveToday();
          save();
          $('xp').textContent = totalStats().xp;
          if ($('projStatVal')) $('projStatVal').textContent = '1 / 1';
          if ($('projStatBar')) $('projStatBar').style.width = '100%';
          feedback(was ? 'Bu projeyi zaten tamamladın! Harika gidiyorsun.' : 'Tebrikler! Proje başarıyla tamamlandı. +25 XP', 'good');
        } else {
          feedback('Henüz hedefe ulaşmadın. Görev yönergesini, ipucunu ve çıktını kontrol et.', 'bad');
        }
      } else if ($('feedback')) {
        $('feedback').className = 'feedback';
      }
    }
  }

  document.querySelectorAll('[data-p-dev]').forEach(d => {
    d.onclick = () => {
      pDev = d.dataset.pDev;
      document.querySelectorAll('[data-p-dev]').forEach(x => x.classList.toggle('active', x === d));
      runProj(false);
    };
  });
  $('projRun').onclick = () => runProj(false);
  $('projVerify').onclick = () => runProj(true);
  let hintStep = 0;
  $('projHint').onclick = () => {
    if (Array.isArray(p.hints) && p.hints.length) {
      const idx = Math.min(hintStep, p.hints.length - 1);
      feedback('İpucu (' + (idx + 1) + '/' + p.hints.length + '): ' + p.hints[idx], 'info');
      hintStep = (hintStep + 1) % p.hints.length;
    } else {
      feedback('İpucu: ' + p.hint, 'info');
    }
  };
  $('projShowSol').onclick = () => $('projSolBox').classList.toggle('show');
  $('projApplySol').onclick = () => { ed.value = p.solution; ed.dispatchEvent(new Event('input')); runProj(false); };
  $('projReset').onclick = () => { ed.value = p.starter; ed.dispatchEvent(new Event('input')); runProj(false); feedback('Başlangıç kodu geri yüklendi.', 'info'); };
  $('projCopy').onclick = async () => {
    try { await navigator.clipboard.writeText(ed.value); feedback('Kod panoya kopyalandı.', 'good'); }
    catch { feedback('Kodu seçip kopyalayabilirsin.', 'info'); }
  };
  if ($('projJumpLab')) $('projJumpLab').onclick = () => { $('projPractice')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); setTimeout(() => ed.focus(), 250); };
  if ($('projBackCrumb')) $('projBackCrumb').onclick = e => { e.preventDefault(); projectsView(); };
  $('projBackBtn').onclick = () => projectsView();
  const curIdx = PROJECTS.findIndex(x => x.id === p.id);
  const nextP = PROJECTS[(curIdx + 1) % PROJECTS.length];
  $('projNextBtn').textContent = 'Sonraki: ' + nextP.title + ' →';
  $('projNextBtn').onclick = () => projectView(nextP.id);

  runProj(false);
  window.scrollTo(0, 0);
}

function studiosView() {
  job++;
  clearInterval(blink);
  view = 'studios';
  nav();
  closeMenu();
  $('crumb').textContent = 'LittleCode / Pro Stüdyolar';
  document.title = 'Pro Stüdyolar — LittleCode';

  $('content').innerHTML =
    '<section class="hero">' +
      '<div>' +
        '<div class="eyebrow">Tam Ekran Etkileşimli Laboratuvarlar</div>' +
        '<h1>Pro Stüdyolar</h1>' +
        '<p>CSS, Android Mobil, Yapay Zekâ ve Circuit Lab 4.1 stüdyoları ilgili derslerin içine bütünleştirilmiştir ve doğrudan buradan da açılabilir.</p>' +
      '</div>' +
      '<div class="progress-wrap"><b>4 Stüdyo</b><div class="bar"><span style="width:100%"></span></div><small>Anında erişilebilir</small></div>' +
    '</section>' +
    '<div class="pro-showcase-grid" style="margin-top:20px">' +
      Object.keys(PRO_PAGES).map(k => {
        const pp = PRO_PAGES[k], cp = proProgress(k);
        const pctP = cp.total ? Math.round(cp.done / cp.total * 100) : 100;
        const footLbl = cp.total ? (cp.done + '/' + cp.total + ' görev') : '51 bileşen';
        return '<a class="pro-feature-card" href="' + pp.url + '" style="--c:' + pp.color + '">' +
          '<div class="pro-feature-top">' + proLogo(k, 'pro-lg') + '<span class="pro-feature-badge">PRO STÜDYO</span></div>' +
          '<h3>' + esc(pp.name) + '</h3>' +
          '<p>' + esc(pp.desc) + '</p>' +
          '<div class="pro-feature-meta">' + esc(pp.meta) + '</div>' +
          '<div class="pro-feature-foot"><div class="mini-progress" role="img" aria-label="' + footLbl + '"><span style="width:' + pctP + '%"></span></div><small>' + footLbl + '</small><span class="pro-feature-go">Stüdyoyu aç →</span></div>' +
        '</a>';
      }).join('') +
    '</div>';
}

function animationsView(initialTopic) {
  job++;
  clearInterval(blink);
  view = 'animations';
  nav();
  closeMenu();
  $('crumb').textContent = 'LittleCode / İnteraktif Animasyonlar';
  document.title = 'İnteraktif Konu Animasyonları — LittleCode';
  $('content').innerHTML =
    '<section class="hero">' +
      '<div>' +
        '<div class="eyebrow">6 Temel Bilişim Konusu • Adım Adım Görselleştirme</div>' +
        '<h1>İnteraktif Animasyon Laboratuvarı</h1>' +
        '<p>Döngüler, diziler, fonksiyon çağrı yığını, sıralama algoritmaları, SQL sorgu akışı ve Ohm kanunu LED devresini etkileşimli olarak canlandır.</p>' +
      '</div>' +
      '<div class="progress-wrap"><b>6 Konu</b><div class="bar"><span style="width:100%"></span></div><small>Canlı görsel simülasyon</small></div>' +
    '</section>' +
    '<div id="v33AnimPageHost" style="margin-top:18px"></div>';
  if (window.LCAnimations) window.LCAnimations.renderStudio($('v33AnimPageHost'), initialTopic || 'loops');
}

function algoritmaView() {
  job++;
  clearInterval(blink);
  view = 'algoritma';
  nav();
  closeMenu();
  $('crumb').textContent = 'LittleCode / Algoritma & Akış Şeması Stüdyosu';
  document.title = 'Algoritma ve Akış Şeması Stüdyosu — LittleCode';
  $('content').innerHTML =
    '<section class="hero">' +
      '<div>' +
        '<div class="eyebrow">LittleCode v3.4 • Akış Şeması &amp; İnteraktif Animasyonlar</div>' +
        '<h1>Algoritma ve Akış Şeması Stüdyosu</h1>' +
        '<p>Akış şeması blokları oluştur, değişken izleme tablosuyla adım adım çalıştır ve 6 temel bilişim konusunu canlı canlandır.</p>' +
      '</div>' +
      '<div class="progress-wrap"><b>Akış + 6 Konu</b><div class="bar"><span style="width:100%"></span></div><small>Etkileşimli laboratuvar</small></div>' +
    '</section>' +
    '<div id="v34AlgoPageHost" style="margin-top:18px"></div>' +
    '<div id="v34AlgoAnimHost" style="margin-top:18px"></div>';
  if (window.LCV34Studios) window.LCV34Studios.renderAlgoFlowchart($('v34AlgoPageHost'));
  if (window.LCAnimations) window.LCAnimations.renderStudio($('v34AlgoAnimHost'), 'algorithms');
}

function networkLabView() {
  job++; clearInterval(blink); view = 'aglab'; nav(); closeMenu();
  $('crumb').textContent = 'LittleCode / Ağ Teknolojileri Laboratuvarı';
  document.title = 'Ağ Teknolojileri Laboratuvarı — LittleCode';
  $('content').innerHTML = '<div id="v40NetPageHost"></div>';
  if (window.LCV40Labs) window.LCV40Labs.renderNetworkLab($('v40NetPageHost'));
}

function blockCodingView() {
  job++; clearInterval(blink); view = 'blok'; nav(); closeMenu();
  $('crumb').textContent = 'LittleCode / Görsel Blok Kodlama Oyunu';
  document.title = 'Görsel Blok Kodlama Oyunu — LittleCode';
  $('content').innerHTML = '<div id="v40BlockPageHost"></div>';
  if (window.LCV40Labs) window.LCV40Labs.renderBlockCodingGame($('v40BlockPageHost'));
}

function proCard(key) {
  const pp = PRO_PAGES[key], cp = proProgress(key);
  const pctP = cp.total ? Math.round(cp.done / cp.total * 100) : 100;
  const footLbl = cp.total ? (cp.done + '/' + cp.total) : '51 bileşen';
  return '<article class="track-card pro-card" style="--c:' + pp.color + '">' +
    '<div class="track-card-top">' + proLogo(key) + '<div class="track-title"><h3>' + esc(pp.name) + '</h3><span class="track-meta">' + esc(pp.meta) + '</span></div><span class="done-pill pro-pill">Uygulamalı</span></div>' +
    '<p>' + esc(pp.desc) + '</p>' +
    '<div class="track-card-foot"><div class="mini-progress" role="img" aria-label="' + (cp.total ? (cp.done + ' / ' + cp.total + ' görev tamamlandı') : 'Etkileşimli devre laboratuvarı') + '"><span style="width:' + pctP + '%"></span></div><small class="pct">' + footLbl + '</small><a class="primary" href="' + pp.url + '">' + (cp.done ? 'Devam Et' : 'Aç') + '</a></div>' +
  '</article>';
}

function renderExampleBox(a, b) {
  const ex = b.examples[exIdx] || b.examples[0];
  $('exCode').textContent = ex.code;
  $('exDesc').textContent = ex.desc || '';
  document.querySelectorAll('[data-ex]').forEach((btn, i) => btn.classList.toggle('active', i === exIdx));

  const resEl = $('exampleResult');
  if (a.mode === 'html' || a.mode === 'css') {
    frame(resEl, a.mode, ex.code, '100%', b.cssPreview);
  } else if (visualModes.includes(a.mode)) {
    try { extraRun(a.mode, ex.code, resEl); }
    catch { resEl.innerHTML = '<pre class="terminal">' + esc(ex.result || '') + '</pre>'; }
  } else {
    resEl.innerHTML = '<pre class="terminal">' + esc(ex.result || '') + '</pre>';
  }
  if (window.LCV42Pedagogy && $('v42LineExpHost')) {
    window.LCV42Pedagogy.renderLineExplainer($('v42LineExpHost'), a.mode, ex.code);
  }
}

function render() {
  job++;
  clearInterval(blink);
  view = 'lesson';
  nav();
  const a = m(), b = l();
  if (exIdx >= b.examples.length) exIdx = 0;
  const done = a.lessons.filter((_, i) => saved.done[a.id + '-' + i]).length;
  $('crumb').textContent = 'LittleCode / ' + a.name + ' / ' + b.title;
  document.title = b.title + ' • ' + a.name + ' — LittleCode';
  saved.last = { m: a.id, i: idx };
  save();

  const theoryExtras =
    (b.points.length || b.tip)
      ? '<div class="theory-grid">' +
          (b.points.length ? '<div class="concept-box"><h3>Temel Kavramlar &amp; Sözdizimi</h3><ul>' + b.points.map(p => '<li>' + fmtInline(p) + '</li>').join('') + '</ul></div>' : '') +
          (b.tip ? '<div class="tip-box"><h3>İpucu &amp; Dikkat</h3><p>' + fmtInline(b.tip) + '</p></div>' : '') +
        '</div>'
      : '';

  const exTabs = b.examples.map((ex, i) =>
    '<button type="button" class="ex-tab' + (i === exIdx ? ' active' : '') + '" data-ex="' + i + '">Örnek ' + (i + 1) + ': ' + esc(ex.label) + '</button>'
  ).join('');

  const flowOpen = !window.matchMedia('(max-width: 820px)').matches;
  const lessonSidebarHtml =
    '<aside class="lesson-sidebar" aria-label="Ders akışı">' +
      '<div class="lesson-sidebar-brand">' +
        moduleLogo(a, 'lg') +
        '<div><span class="lesson-sidebar-kicker">DERS AKIŞI</span><h2>' + esc(a.name) + '</h2></div>' +
      '</div>' +
      '<div class="progress-wrap"><b>' + done + ' / ' + a.lessons.length + '</b><div class="bar"><span style="width:' + (done / a.lessons.length * 100) + '%"></span></div><small>Tamamlanan dersler</small></div>' +
      '<details class="lesson-navigation"' + (flowOpen ? ' open' : '') + '>' +
        '<summary><span>Tüm konular <span class="lesson-count">' + a.lessons.length + '</span></span><span class="lesson-chevron" aria-hidden="true"></span></summary>' +
        '<nav class="lesson-tabs" aria-label="' + esc(a.name) + ' dersleri">' +
          a.lessons.map((x, i) => {
            const isDone = Boolean(saved.done[a.id + '-' + i]);
            const isCur = i === idx;
            return '<button type="button" data-lesson="' + i + '" class="lesson-tab' + (isCur ? ' active' : '') + (isDone ? ' done' : '') + '"' + (isCur ? ' aria-current="step"' : '') + '>' +
              '<span class="lesson-number" aria-hidden="true">' + (i + 1) + '</span>' +
              '<span class="lesson-label">' + esc(x.title) + '</span>' +
              '<span class="lesson-state" aria-hidden="true">' + (isDone ? '✓' : isCur ? '▶' : '○') + '</span>' +
            '</button>';
          }).join('') +
          '<button type="button" id="quizTabBtn" class="lesson-tab lesson-tab-quiz">' +
            '<span class="lesson-number" aria-hidden="true">★</span>' +
            '<span class="lesson-label">Modül Testi (' + a.quiz.length + ' soru)</span>' +
            '<span class="lesson-state" aria-hidden="true">→</span>' +
          '</button>' +
        '</nav>' +
      '</details>' +
    '</aside>';

  $('content').innerHTML =
    '<div class="lesson-layout">' +
      lessonSidebarHtml +
      '<div class="lesson-main">' +
        '<section class="hero"><div>' +
          '<div class="eyebrow">LittleCode • ' + esc(a.cat) + '</div>' +
          '<h1>' + esc(a.name) + ' Atölyesi</h1>' +
          '<p>' + esc(a.desc) + '</p>' +
          (PRO_PAGES[a.id] ? '<a class="primary hero-link" href="' + PRO_PAGES[a.id].url + '">' + PRO_PAGES[a.id].icon + ' ' + esc(PRO_PAGES[a.id].name) + '’yu aç <small>' + (PRO_PAGES[a.id].tasks.length ? (proProgress(a.id).done + '/' + PRO_PAGES[a.id].tasks.length + ' görev') : '51 bileşen') + '</small></a>' : '') +
        '</div></section>' +

    '<section class="panel">' +
      '<div class="lesson-top"><span class="step">A</span><h2>Konu Anlatımı — ' + esc(b.title) + '</h2><small>Ders ' + (idx + 1) + ' / ' + a.lessons.length + '</small><button type="button" class="secondary sm jump-lab-btn" id="jumpToLabBtn">⚡ C. Sıra Sizde alanına geç ↓</button></div>' +
      '<p class="theory">' + fmtInline(b.theory) + '</p>' +
      theoryExtras +
      '<div id="v42MistakesHost"></div>' +
      (PRO_PAGES[a.id] ? (() => {
        const pp = PRO_PAGES[a.id];
        const lk = pp.links.find(x => x.re.test(b.title));
        return '<a class="pro-callout' + (a.id === 'mobile' ? ' droid' : '') + '" href="' + pp.url + (lk ? '#' + lk.tab : '') + '"><span class="pro-callout-ico" aria-hidden="true">' + pp.icon + '</span><span><small>Entegre Gelişmiş Laboratuvar (' + esc(pp.name) + ')</small><b>' + esc(lk ? lk.text : pp.desc) + '</b></span><span class="pro-callout-go" aria-hidden="true">Laboratuvarı aç →</span></a>';
      })() : '') +
    '</section>' +

    '<section class="panel">' +
      '<div class="lesson-top"><span class="step">B</span><h2>Uygulamalı Örnekler</h2><small>' + b.examples.length + ' çözümlü örnek</small></div>' +
      '<div class="examples-bar"><div class="ex-tabs">' + exTabs + '</div><button type="button" class="secondary" id="loadExample">↗ Örneği editöre aktar</button></div>' +
      '<p class="ex-note" id="exDesc"></p>' +
      '<div class="example">' +
        '<div class="example-container"><div class="example-head">ÖRNEK KOD <span>' + fileName(a.mode) + '</span></div><pre id="exCode"></pre></div>' +
        '<div class="example-container"><div class="example-head">ÖRNEK SONUÇ</div><div class="example-result" id="exampleResult"></div></div>' +
      '</div>' +
      '<div id="v42LineExpHost"></div>' +
    '</section>' +

    '<section class="panel" id="lessonPractice">' +
      '<div class="lesson-top"><span class="step">C</span><h2>Sıra Sizde — Uygulama ve Kod Editörü</h2><small>+25 XP / görev</small><a class="secondary sm" href="code-studio.html" style="text-decoration:none;margin-left:auto">⌨ Code Studio’da Aç →</a></div>' +
      '<div class="task"><span class="task-icon">◎</span><div><b>Görevin</b><p>' + fmtInline(b.task) + '</p></div></div>' +
      '<div class="lab">' +
        '<div class="editor"><div class="lab-head"><span><span class="dots">●●●</span> ' + fileName(a.mode) + '</span><span>✎ Düzenlenebilir (Ctrl+Enter: Çalıştır)</span></div><textarea id="code" aria-label="LittleCode kod editörü" spellcheck="false"></textarea></div>' +
        '<div class="output"><div class="lab-head"><span>' + (['html', 'css'].includes(a.mode) ? 'TARAYICI ÖNİZLEMESİ' : a.mode === 'board' ? 'DEVRE SİMÜLASYONU' : visualModes.includes(a.mode) ? 'CANLI ÖNİZLEME' : 'ÇIKTI KONSOLU') + '</span><span id="devices">' +
          (['html', 'css'].includes(a.mode) ? '<button type="button" class="device ' + (device === '100%' ? 'active' : '') + '" data-device="100%" title="Masaüstü">▣</button><button type="button" class="device ' + (device === '320px' ? 'active' : '') + '" data-device="320px" title="Telefon">▯</button>' : '') +
        '</span></div><div class="output-body" id="output"></div></div>' +
      '</div>' +
      '<div class="tools">' +
        '<button type="button" class="primary run" id="run">▶ Çalıştır</button>' +
        '<button type="button" class="primary" id="verify">✓ Görevi Kontrol Et</button>' +
        '<button type="button" class="secondary" id="hint">💡 İpucu</button>' +
        '<button type="button" class="secondary" id="showSol">👁 Çözümü Göster</button>' +
        '<button type="button" class="secondary" id="reset">↺ Başlangıç Kodu</button>' +
        '<button type="button" class="secondary" id="copy">📋 Kopyala</button>' +
        '<button type="button" class="secondary" id="shareLink" title="Bu dersin bağlantısını kopyala; öğrencilerle paylaş">🔗 Ders bağlantısı</button>' +
      '</div>' +
      '<div id="feedback" class="feedback" role="status"></div>' +
      '<div id="solBox" class="solution-box"><div class="solution-head"><span>Örnek Çözüm</span><button type="button" class="secondary" id="applySol">Editöre Uygula</button></div><pre>' + esc(b.solution || '') + '</pre></div>' +
      '<div id="v42DrillsHost"></div>' +
      '<div class="note">' + ({
        python: 'LittleCode Python yorumlayıcısı: print, f-string, değişkenler, if/elif/else, for/while, listeler (len, sum, min, max, append) ve def fonksiyonları desteklenir.',
        board: 'Eğitim amaçlı komut tabanlı devre simülasyonu: LED, Blink, PWM, Seri Monitör, Potansiyometre, 16×2 LCD, 7 Segment ve Wi-Fi STA desteklenir.',
        sql: 'LittleCode SQL motoru: ogrenciler (6 kayıt: ad, sinif, notu, kulup) tablosu üzerinde SELECT, DISTINCT, WHERE (AND/OR/LIKE/BETWEEN), GROUP BY, ORDER BY, LIMIT ve COUNT/AVG/SUM/MIN/MAX desteklenir.',
        js: 'JavaScript kodu güvenli, izole bir Web Worker alanında çalıştırılır.',
        html: 'Kodların yalnızca bu tarayıcıda saklanır. Önizleme güvenli, yalıtılmış bir çerçevede açılır.',
        css: 'CSS kodun hazır örnek kartlara uygulanır. Sağ üstteki telefon simgesiyle (▯) duyarlı tasarımı test edebilirsin.'
      }[a.mode] || extraNotes[a.mode]) + '</div>' +
    '</section>' +

    '<div id="v34LessonStudioHost"></div>' +

    '<div class="bottom">' +
      '<button type="button" class="secondary" id="prev" ' + (idx === 0 ? 'disabled' : '') + '>← Önceki Ders</button>' +
      '<button type="button" class="primary" id="next">' + (idx === a.lessons.length - 1 ? 'Modül Testine Geç →' : 'Sonraki Ders →') + '</button>' +
    '</div></div></div>';

  const activeLessonTab = document.querySelector('.lesson-sidebar .lesson-tab.active');
  const lessonTabList = activeLessonTab?.parentElement;
  if (lessonTabList && lessonTabList.clientHeight > 0) {
    const topPos = activeLessonTab.getBoundingClientRect().top - lessonTabList.getBoundingClientRect().top + lessonTabList.scrollTop;
    lessonTabList.scrollTop = Math.max(0, topPos - lessonTabList.clientHeight / 2 + activeLessonTab.offsetHeight / 2);
  }

  $('code').value = saved.drafts[key()] ?? b.starter;
  if (window.LCV42Pedagogy) {
    if ($('v42MistakesHost')) window.LCV42Pedagogy.renderCommonMistakes($('v42MistakesHost'), a, b);
    if ($('v42DrillsHost')) window.LCV42Pedagogy.renderLevelDrills($('v42DrillsHost'), a, b, (code, msg) => {
      $('code').value = code;
      $('code').dispatchEvent(new Event('input'));
      run(false);
      feedback(msg, 'info');
    });
  }
  if (window.LCV34Studios && $('v34LessonStudioHost')) window.LCV34Studios.renderLessonStudio($('v34LessonStudioHost'), a.id);
  if (window.LCCodeAssist) window.LCCodeAssist.attach($('code'), a.mode, () => a.id === 'esp' ? 'esp' : 'uno');
  $('code').oninput = () => {
    saved.drafts[key()] = $('code').value;
    save();
    if (typeof scheduleDraftSync === 'function') scheduleDraftSync(m().id, idx, $('code').value);
  };
  $('code').onkeydown = e => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const t = e.target;
      t.setRangeText('  ', t.selectionStart, t.selectionEnd, 'end');
      t.dispatchEvent(new Event('input'));
    } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      run(false);
    }
  };

  document.querySelectorAll('[data-lesson]').forEach(v => {
    v.onclick = () => { idx = +v.dataset.lesson; exIdx = 0; render(); };
  });
  $('quizTabBtn').onclick = () => quiz(mid);
  document.querySelectorAll('[data-ex]').forEach(btn => {
    btn.onclick = () => { exIdx = +btn.dataset.ex; renderExampleBox(a, b); };
  });
  $('loadExample').onclick = () => {
    const ex = b.examples[exIdx] || b.examples[0];
    $('code').value = ex.code;
    $('code').dispatchEvent(new Event('input'));
    run(false);
    feedback('Örnek kod editöre aktarıldı; değiştirip deneyebilirsin.', 'info');
  };

  if ($('jumpToLabBtn')) $('jumpToLabBtn').onclick = () => {
    $('lessonPractice')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => $('code')?.focus(), 260);
  };
  $('run').onclick = () => run(false);
  $('verify').onclick = () => run(true);
  $('hint').onclick = () => feedback('İpucu: ' + b.hint, 'info');
  $('showSol').onclick = () => $('solBox').classList.toggle('show');
  $('applySol').onclick = () => {
    $('code').value = b.solution;
    $('code').dispatchEvent(new Event('input'));
    run(false);
    feedback('Örnek çözüm editöre yerleştirildi. Şimdi "Görevi Kontrol Et" ile doğrulayabilirsin.', 'info');
  };
  $('reset').onclick = () => {
    $('code').value = b.starter;
    $('code').dispatchEvent(new Event('input'));
    $('solBox').classList.remove('show');
    run(false);
  };
  $('copy').onclick = async () => {
    try { await navigator.clipboard.writeText($('code').value); feedback('Kod panoya kopyalandı.', 'good'); }
    catch { feedback('Panoya erişilemedi; kodu seçip Ctrl+C ile kopyalayabilirsin.', 'info'); }
  };
  $('shareLink').onclick = async () => {
    const url = location.href.split('#')[0] + currentPath();
    try { await navigator.clipboard.writeText(url); feedback('Ders bağlantısı kopyalandı: ' + url, 'good'); }
    catch { feedback('Bağlantıyı adres çubuğundan kopyalayabilirsin: ' + url, 'info'); }
  };
  $('prev').onclick = () => { if (idx > 0) { idx--; exIdx = 0; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); } };
  $('next').onclick = () => {
    if (idx < a.lessons.length - 1) { idx++; exIdx = 0; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    else quiz(mid);
  };
  document.querySelectorAll('[data-device]').forEach(d => {
    d.onclick = () => {
      device = d.dataset.device;
      document.querySelectorAll('[data-device]').forEach(x => x.classList.toggle('active', x === d));
      run(false);
    };
  });

  renderExampleBox(a, b);
  run(false);
}

function feedback(s, type) {
  const el = $('feedback');
  if (el) { el.textContent = s; el.className = 'feedback show ' + type; }
}

function frame(el, mode, code, width, cssPreview) {
  const f = document.createElement('iframe');
  f.setAttribute('sandbox', '');
  f.setAttribute('title', 'LittleCode kod önizlemesi');
  f.style.width = width;
  const base =
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src data:; form-action \'none\'; base-uri \'none\'">' +
    '<style>body{font:15px/1.5 system-ui;padding:10px;margin:0;color:#172539}.kart{padding:14px;background:#d8f2ec;border:1px solid #9ccfc4;border-radius:8px}.sira>div{padding:14px;background:#dcefea;border:1px solid #a8d9cf;border-radius:6px;text-align:center;font-weight:600}</style>';
  const previewBody = cssPreview === 'sira'
    ? '<div class="sira"><div>Kart A</div><div>Kart B</div><div>Kart C</div></div>'
    : '<div class="kart">LittleCode CSS Tasarım Kartı</div>';
  f.srcdoc = base + (mode === 'css' ? '<style>' + code.replace(/<\/style/gi, '') + '</style>' + previewBody : code);
  el.replaceChildren(f);
}

function output(s) {
  $('output').innerHTML = '<pre class="terminal">' + esc(s || 'Çıktı yok.') + '</pre>';
}

function jsRun(code) {
  return new Promise((resolve, reject) => {
    let url, worker, timer;
    try {
      url = URL.createObjectURL(new Blob([
        'self.fetch=undefined;self.XMLHttpRequest=undefined;self.WebSocket=undefined;self.importScripts=undefined; const lines=[]; console.log=(...a)=>lines.push(a.map(x=>typeof x==="object"?JSON.stringify(x):String(x)).join(" ")); try {\n' +
        code +
        '\n;self.postMessage({ok:true,lines});}catch(e){self.postMessage({ok:false,error:e.message});}'
      ], { type: 'application/javascript' }));
      worker = new Worker(url);
      const finish = (fn, v) => { clearTimeout(timer); worker.terminate(); URL.revokeObjectURL(url); fn(v); };
      worker.onmessage = e => e.data.ok ? finish(resolve, e.data.lines.join('\n')) : finish(reject, new Error(e.data.error));
      worker.onerror = e => finish(reject, new Error(e.message || 'JavaScript hatası'));
      timer = setTimeout(() => finish(reject, new Error('Çalışma süresi aşıldı. Döngünü kontrol et.')), 1500);
    } catch (e) {
      if (url) URL.revokeObjectURL(url);
      reject(e);
    }
  });
}

// LittleCode Güvenli Python Yorumlayıcısı (eval kullanmaz)
function py(code, opts) {
  const looseConcat = Boolean(opts && opts.looseConcat);
  const globals = {}, funcs = {};
  let buf = '';
  let steps = 0;
  // Python'un yazdırma biçimi: True/False/None, listeler [1, 2] ve metinler liste içinde 'tırnaklı'
  const pyStr = (v, inner) => {
    if (v === true) return 'True';
    if (v === false) return 'False';
    if (v === null || v === undefined) return 'None';
    if (Array.isArray(v)) return '[' + v.map(x => pyStr(x, true)).join(', ') + ']';
    if (typeof v === 'string') return inner ? "'" + v + "'" : v;
    return String(v);
  };
  const num = (v, op) => {
    if (typeof v !== 'number') throw Error('"' + op + '" işlemi için sayı gerekir (metni sayıya çevirmek için int() kullan).');
    return v;
  };
  const lines = code.split('\n')
    .map(s => ({ n: s.match(/^ */)[0].length, t: s.trim() }))
    .filter(x => x.t && !x.t.startsWith('#'));

  function tokenize(str) {
    const re = /f"(?:\\.|[^"\\])*"|f'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\d+(?:\.\d+)?|\*\*|\/\/|==|!=|>=|<=|[A-Za-z_]\w*|[+\-*/%()<>[\],.]/g;
    const toks = [];
    let m;
    while ((m = re.exec(str)) !== null) toks.push(m[0]);
    return toks;
  }

  function evalExpr(str, env) {
    const toks = tokenize(str);
    let k = 0;
    const peek = () => toks[k];
    const eat = (tok) => {
      if (tok && toks[k] !== tok) throw Error('Beklenen karakter: ' + tok);
      return toks[k++];
    };

    function parseArgs() {
      const args = [];
      if (peek() !== ')') {
        args.push(parseOr());
        while (peek() === ',') { eat(','); args.push(parseOr()); }
      }
      eat(')');
      return args;
    }

    function parseAtom() {
      const t = eat();
      if (t === undefined) throw Error('Eksik ifade');
      if (t === '(') { const v = parseOr(); eat(')'); return v; }
      if (t === '[') {
        const arr = [];
        if (peek() !== ']') {
          arr.push(parseOr());
          while (peek() === ',') { eat(','); if (peek() === ']') break; arr.push(parseOr()); }
        }
        eat(']');
        return arr;
      }
      if (t === '-') return -parseUnary();
      if (t === '+') return +parseUnary();
      if (/^f['"]/.test(t)) {
        const inner = t.slice(2, -1);
        return inner.replace(/\{([^}]+)\}/g, (_, ex) => {
          const fm = ex.match(/^(.*?):\.(\d+)f$/);
          if (fm) return Number(evalExpr(fm[1], env)).toFixed(Number(fm[2]));
          return pyStr(evalExpr(ex, env));
        });
      }
      if (/^['"]/.test(t)) return t.slice(1, -1).replace(/\\n/g, '\n').replace(/\\"/g, '"').replace(/\\'/g, "'");
      if (/^\d/.test(t)) return Number(t);
      if (t === 'True') return true;
      if (t === 'False') return false;
      if (t === 'None') return null;

      // Function call
      if (peek() === '(') {
        eat('(');
        const args = parseArgs();
        if (t === 'len') {
          if (typeof args[0] !== 'string' && !Array.isArray(args[0])) throw Error('len() yalnızca metin veya listeyle çalışır.');
          return args[0].length;
        }
        if (t === 'sum') return args[0].reduce((a, b) => a + b, 0);
        if (t === 'min') return Array.isArray(args[0]) ? Math.min(...args[0]) : Math.min(...args);
        if (t === 'max') return Array.isArray(args[0]) ? Math.max(...args[0]) : Math.max(...args);
        if (t === 'abs') return Math.abs(args[0]);
        if (t === 'int') {
          const n = Math.trunc(Number(args[0]));
          if (Number.isNaN(n)) throw Error('int() bu değeri sayıya çeviremedi: ' + pyStr(args[0]));
          return n;
        }
        if (t === 'float') {
          const n = Number(args[0]);
          if (Number.isNaN(n)) throw Error('float() bu değeri sayıya çeviremedi: ' + pyStr(args[0]));
          return n;
        }
        if (t === 'str') return pyStr(args[0]);
        if (t === 'round') {
          const d = args.length > 1 ? args[1] : 0;
          return Number(Math.round(Number(args[0] + 'e' + d)) + 'e-' + d);
        }
        if (t === 'sorted') return [...args[0]].sort((a, b) => typeof a === 'number' ? a - b : String(a).localeCompare(String(b), 'tr'));
        if (t === 'list') return typeof args[0] === 'string' ? args[0].split('') : [...(args[0] || [])];
        if (t === 'range') {
          const a0 = args.length === 1 ? 0 : args[0], b0 = args.length === 1 ? args[0] : args[1], s0 = args[2] || 1;
          const r = [];
          for (let n = a0; s0 > 0 ? n < b0 : n > b0; n += s0) { r.push(n); if (r.length > 500) throw Error('range çok uzun.'); }
          return r;
        }
        if (t === 'input') throw Error('input() bu tarayıcı yorumlayıcısında desteklenmiyor; değeri doğrudan bir değişkene yaz (ör. yas = 15).');
        if (funcs[t]) {
          const fn = funcs[t];
          const local = Object.create(globals);
          fn.params.forEach((p, i) => { local[p] = args[i]; });
          const ret = runBlock(fn.start, fn.stop, local);
          return ret && ret.__ret ? ret.val : null;
        }
        throw Error('Tanımsız fonksiyon: ' + t);
      }

      if (t in env) return env[t];
      throw Error('Tanımsız değişken: ' + t);
    }

    function parsePostfix() {
      let v = parseAtom();
      while (peek() === '[' || peek() === '.') {
        if (eat() === '[') {
          const idx = parseOr();
          eat(']');
          const at = idx < 0 ? v.length + idx : idx;
          if (v == null || at < 0 || at >= v.length) throw Error('IndexError: indeks aralık dışında (' + idx + ').');
          v = v[at];
        } else {
          const meth = eat();
          eat('(');
          const args = parseArgs();
          v = callMethod(v, meth, args);
        }
      }
      return v;
    }

    function callMethod(v, meth, args) {
      if (typeof v === 'string') {
        if (meth === 'upper') return v.toUpperCase(); // Python gibi: 'i'.upper() → 'I'
        if (meth === 'lower') return v.toLowerCase();
        if (meth === 'strip') return v.trim();
        if (meth === 'replace') return v.split(args[0]).join(args[1]);
        if (meth === 'split') return args.length ? v.split(args[0]) : v.trim().split(/\s+/);
        if (meth === 'count') return v.split(args[0]).length - 1;
        if (meth === 'startswith') return v.startsWith(args[0]);
        if (meth === 'endswith') return v.endsWith(args[0]);
        if (meth === 'find') return v.indexOf(args[0]);
        if (meth === 'join') return args[0].map(x => pyStr(x)).join(v);
      }
      if (Array.isArray(v)) {
        if (meth === 'count') return v.filter(x => x === args[0]).length;
        if (meth === 'index') {
          const i = v.indexOf(args[0]);
          if (i < 0) throw Error('ValueError: ' + pyStr(args[0], true) + ' listede yok.');
          return i;
        }
      }
      throw Error('Desteklenmeyen metot: .' + meth + '()');
    }

    function parsePower() {
      let v = parsePostfix();
      if (peek() === '**') { eat('**'); v = Math.pow(v, parseUnary()); }
      return v;
    }

    function parseUnary() {
      if (peek() === '-') { eat('-'); return -parseUnary(); }
      if (peek() === 'not') { eat('not'); return !parseUnary(); }
      return parsePower();
    }

    function parseTerm() {
      let v = parseUnary();
      while (['*', '/', '//', '%'].includes(peek())) {
        const op = eat(), r = parseUnary();
        if (op === '*' && (typeof v === 'string' || Array.isArray(v)) && typeof r === 'number') {
          v = typeof v === 'string' ? v.repeat(Math.max(0, r)) : Array.from({ length: Math.max(0, r) }, () => v).flat();
          continue;
        }
        num(v, op); num(r, op);
        if (op !== '*' && r === 0) throw Error('ZeroDivisionError: sıfıra bölme yapılamaz.');
        v = op === '*' ? v * r : op === '/' ? v / r : op === '//' ? Math.floor(v / r) : ((v % r) + r) % r;
      }
      return v;
    }

    function parseAdd() {
      let v = parseTerm();
      while (['+', '-'].includes(peek())) {
        const op = eat(), r = parseTerm();
        if (op === '+') {
          if (Array.isArray(v) && Array.isArray(r)) v = v.concat(r);
          else if (typeof v === 'string' && typeof r === 'string') v = v + r;
          else if (typeof v === 'string' || typeof r === 'string') {
            if (looseConcat) v = pyStr(v) + pyStr(r);
            else throw Error('TypeError: metin ile sayı + ile birleştirilemez; sayıyı str() ile metne çevir.');
          }
          else v = v + r;
        } else v = num(v, '-') - num(r, '-');
      }
      return v;
    }

    function parseCompare() {
      let v = parseAdd();
      const op = peek();
      if (op === 'in' || (op === 'not' && toks[k + 1] === 'in')) {
        const neg = op === 'not';
        eat(); if (neg) eat('in');
        const r = parseAdd();
        const has = typeof r === 'string' ? r.includes(v) : Array.isArray(r) ? r.includes(v) : false;
        return neg ? !has : has;
      }
      if (['==', '!=', '>=', '<=', '>', '<'].includes(op)) {
        eat();
        const r = parseAdd();
        const eq = (a, b) => Array.isArray(a) && Array.isArray(b) ? pyStr(a) === pyStr(b) : a === b;
        return op === '==' ? eq(v, r) : op === '!=' ? !eq(v, r) : op === '>=' ? v >= r : op === '<=' ? v <= r : op === '>' ? v > r : v < r;
      }
      return v;
    }

    function parseAnd() {
      let v = parseCompare();
      while (peek() === 'and') { eat('and'); v = Boolean(v) && Boolean(parseCompare()); }
      return v;
    }

    function parseOr() {
      let v = parseAnd();
      while (peek() === 'or') { eat('or'); v = Boolean(v) || Boolean(parseAnd()); }
      return v;
    }

    const res = parseOr();
    if (k !== toks.length) throw Error('Desteklenmeyen ifade: ' + str);
    return res;
  }

  function splitArgs(argStr) {
    const parts = [];
    let cur = '', depth = 0, q = null;
    for (let i = 0; i < argStr.length; i++) {
      const ch = argStr[i];
      if (q) { cur += ch; if (ch === q && argStr[i - 1] !== '\\') q = null; }
      else if (ch === '"' || ch === "'") { q = ch; cur += ch; }
      else if (ch === '(' || ch === '[') { depth++; cur += ch; }
      else if (ch === ')' || ch === ']') { depth--; cur += ch; }
      else if (ch === ',' && depth === 0) { parts.push(cur.trim()); cur = ''; }
      else cur += ch;
    }
    if (cur.trim()) parts.push(cur.trim());
    return parts;
  }

  function endOf(i) {
    let j = i + 1;
    while (j < lines.length && lines[j].n > lines[i].n) j++;
    return j;
  }

  function runBlock(start, stop, env) {
    for (let i = start; i < stop; i++) {
      if (++steps > 1500) throw Error('Çalışma sınırı aşıldı (sonsuz döngü olabilir).');
      const t = lines[i].t;
      let r;

      if ((r = t.match(/^print\((.*)\)$/))) {
        let sep = ' ', end = '\n';
        const parts = splitArgs(r[1]).filter(p => {
          const kw = p.match(/^(sep|end)\s*=\s*(.+)$/);
          if (!kw) return true;
          if (kw[1] === 'sep') sep = String(evalExpr(kw[2], env)); else end = String(evalExpr(kw[2], env));
          return false;
        });
        buf += parts.map(p => pyStr(evalExpr(p, env))).join(sep) + end;
        if (buf.length > 20000) throw Error('Çıktı çok uzun; döngünü kontrol et.');
      } else if (t === 'break') {
        return { __brk: true };
      } else if (t === 'continue') {
        return { __cont: true };
      } else if (t === 'pass') {
        // boş satır
      } else if ((r = t.match(/^return(?:\s+(.+))?$/))) {
        return { __ret: true, val: r[1] ? evalExpr(r[1], env) : null };
      } else if ((r = t.match(/^def\s+(\w+)\s*\(([^)]*)\):$/))) {
        const j = endOf(i);
        funcs[r[1]] = { params: r[2].split(',').map(x => x.trim()).filter(Boolean), start: i + 1, stop: j };
        i = j - 1;
      } else if ((r = t.match(/^if\s+(.+):$/))) {
        const branches = [{ cond: r[1], start: i + 1, stop: endOf(i) }];
        let cur = branches[0].stop;
        while (cur < stop && lines[cur].n === lines[i].n && /^elif\s+(.+):$/.test(lines[cur].t)) {
          const er = lines[cur].t.match(/^elif\s+(.+):$/);
          const nextEnd = endOf(cur);
          branches.push({ cond: er[1], start: cur + 1, stop: nextEnd });
          cur = nextEnd;
        }
        if (cur < stop && lines[cur].n === lines[i].n && lines[cur].t === 'else:') {
          const nextEnd = endOf(cur);
          branches.push({ cond: null, start: cur + 1, stop: nextEnd });
          cur = nextEnd;
        }
        for (const br of branches) {
          if (br.cond === null || evalExpr(br.cond, env)) {
            const ret = runBlock(br.start, br.stop, env);
            if (ret) return ret; // return, break ve continue üst bloğa iletilir
            break;
          }
        }
        i = cur - 1;
      } else if (/^(elif\s+.+|else):$/.test(t)) {
        throw Error('"' + t + '" satırının üstünde aynı girintide bir if bulunmalı.');
      } else if ((r = t.match(/^for\s+(\w+)\s+in\s+range\((.+)\):$/))) {
        const ar = splitArgs(r[2]).map(x => evalExpr(x, env));
        const a = ar.length === 1 ? 0 : ar[0];
        const b = ar.length === 1 ? ar[0] : ar[1];
        const st = ar.length === 3 ? ar[2] : 1;
        if (st === 0 || Math.abs((b - a) / st) > 500) throw Error('Döngü aralığı geçersiz veya çok uzun.');
        const j = endOf(i);
        for (let n = a; st > 0 ? n < b : n > b; n += st) {
          env[r[1]] = n;
          const ret = runBlock(i + 1, j, env);
          if (ret && ret.__ret) return ret;
          if (ret && ret.__brk) break;
        }
        i = j - 1;
      } else if ((r = t.match(/^for\s+(\w+)\s+in\s+(.+):$/))) {
        let iter = evalExpr(r[2], env);
        if (typeof iter === 'string') iter = iter.split('');
        if (!Array.isArray(iter)) throw Error('Yinelenebilir liste veya metin bekleniyor.');
        const j = endOf(i);
        for (const item of iter) {
          env[r[1]] = item;
          const ret = runBlock(i + 1, j, env);
          if (ret && ret.__ret) return ret;
          if (ret && ret.__brk) break;
        }
        i = j - 1;
      } else if ((r = t.match(/^while\s+(.+):$/))) {
        const j = endOf(i);
        let guard = 0;
        while (evalExpr(r[1], env)) {
          if (++guard > 500) throw Error('while döngüsü sınırı aşıldı (sonsuz döngü olabilir).');
          const ret = runBlock(i + 1, j, env);
          if (ret && ret.__ret) return ret;
          if (ret && ret.__brk) break;
        }
        i = j - 1;
      } else if ((r = t.match(/^(\w+)\.(append|remove|insert|pop|sort|reverse)\((.*)\)$/))) {
        const list = env[r[1]];
        if (!Array.isArray(list)) throw Error(r[1] + ' bir liste değil.');
        const args = splitArgs(r[3]).map(x => evalExpr(x, env));
        if (r[2] === 'append') list.push(args[0]);
        else if (r[2] === 'insert') list.splice(args[0], 0, args[1]);
        else if (r[2] === 'pop') { if (!list.length) throw Error('Boş listeden pop() yapılamaz.'); args.length ? list.splice(args[0], 1) : list.pop(); }
        else if (r[2] === 'sort') list.sort((x, y) => typeof x === 'number' ? x - y : String(x).localeCompare(String(y), 'tr'));
        else if (r[2] === 'reverse') list.reverse();
        else {
          const at = list.indexOf(args[0]);
          if (at < 0) throw Error('ValueError: ' + pyStr(args[0], true) + ' listede yok.');
          list.splice(at, 1);
        }
      } else if ((r = t.match(/^(\w+)\s*(\+|-|\*|\/\/|\/|%)=\s*(.+)$/))) {
        if (!(r[1] in env)) throw Error('Tanımsız değişken: ' + r[1]);
        env[r[1]] = evalExpr('(' + r[1] + ') ' + r[2] + ' (' + r[3] + ')', env);
      } else if ((r = t.match(/^(\w+)\[(.+)\]\s*=\s*(.+)$/))) {
        const list = env[r[1]];
        if (!Array.isArray(list)) throw Error(r[1] + ' bir liste değil.');
        const ix = evalExpr(r[2], env), at = ix < 0 ? list.length + ix : ix;
        if (at < 0 || at >= list.length) throw Error('IndexError: indeks aralık dışında (' + ix + ').');
        list[at] = evalExpr(r[3], env);
      } else if ((r = t.match(/^(\w+)\s*,\s*(\w+)\s*=\s*(.+)$/))) {
        const vals = splitArgs(r[3]).map(x => evalExpr(x, env));
        env[r[1]] = vals[0]; env[r[2]] = vals[1];
      } else if ((r = t.match(/^(\w+)\s*=(?!=)\s*(.+)$/))) {
        env[r[1]] = evalExpr(r[2], env);
      } else {
        throw Error('Desteklenmeyen satır: ' + t);
      }
    }
    return null;
  }

  const top = runBlock(0, lines.length, globals);
  if (top && (top.__brk || top.__cont)) throw Error('break/continue yalnızca bir döngünün içinde kullanılabilir.');
  return buf.replace(/\n$/, '');
}

// LittleCode Gelişmiş SQL Yorumlayıcısı
function sql(code) {
  const data = [
    { ad: 'Ece', sinif: '10-A', notu: 85, kulup: 'Robotik' },
    { ad: 'Mert', sinif: '10-B', notu: 45, kulup: 'Yazılım' },
    { ad: 'Deniz', sinif: '10-A', notu: 95, kulup: 'Yazılım' },
    { ad: 'Ada', sinif: '10-B', notu: 90, kulup: 'Tasarım' },
    { ad: 'Kerem', sinif: '10-A', notu: 70, kulup: 'Robotik' },
    { ad: 'Zeynep', sinif: '10-B', notu: 65, kulup: 'Tasarım' }
  ];
  const validCols = ['ad', 'sinif', 'notu', 'kulup'];
  const clean = code.trim().replace(/;$/, '').replace(/\s+/g, ' ');
  const mQ = clean.match(/^SELECT\s+(DISTINCT\s+)?(.+?)\s+FROM\s+ogrenciler(?:\s+WHERE\s+(.+?))?(?:\s+GROUP\s+BY\s+(\w+))?(?:\s+ORDER\s+BY\s+(\w+)(?:\s+(ASC|DESC))?)?(?:\s+LIMIT\s+(\d+))?$/i);
  if (!mQ) throw Error('Geçerli bir SELECT ... FROM ogrenciler sorgusu yaz.');

  const isDistinct = !!mQ[1];
  const selectRaw = mQ[2].trim();
  const whereRaw = mQ[3]?.trim();
  const groupCol = mQ[4]?.toLowerCase();
  const orderCol = mQ[5]?.toLowerCase();
  const orderDir = (mQ[6] || 'ASC').toUpperCase();
  const limitN = mQ[7] ? Number(mQ[7]) : null;

  const evalCond = (row, cond) => {
    let r;
    if ((r = cond.match(/^(\w+)\s+BETWEEN\s+(\d+)\s+AND\s+(\d+)$/i))) {
      const v = row[r[1].toLowerCase()];
      return v >= Number(r[2]) && v <= Number(r[3]);
    }
    if ((r = cond.match(/^(\w+)\s+LIKE\s+'([^']*)'$/i))) {
      const col = r[1].toLowerCase();
      if (!validCols.includes(col)) throw Error('Bilinmeyen sütun: ' + col);
      const rx = new RegExp('^' + r[2].replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/%/g, '.*') + '$', 'i');
      return rx.test(String(row[col]));
    }
    if ((r = cond.match(/^(\w+)\s*(>=|<=|!=|=|>|<)\s*(?:'([^']*)'|(\d+(?:\.\d+)?))$/i))) {
      const col = r[1].toLowerCase();
      if (!validCols.includes(col)) throw Error('Bilinmeyen sütun: ' + col);
      const lv = row[col];
      const rv = r[3] !== undefined ? r[3] : Number(r[4]);
      const op = r[2];
      return op === '=' ? lv == rv : op === '!=' ? lv != rv : op === '>=' ? lv >= rv : op === '<=' ? lv <= rv : op === '>' ? lv > rv : lv < rv;
    }
    throw Error('Desteklenmeyen WHERE koşulu: ' + cond);
  };

  let rows = data.slice();
  if (whereRaw) {
    // Split OR, then AND (protect BETWEEN ... AND ...)
    const protectedWhere = whereRaw.replace(/BETWEEN\s+(\d+)\s+AND\s+(\d+)/gi, 'BETWEEN $1 __BAND__ $2');
    const orParts = protectedWhere.split(/\s+OR\s+/i);
    rows = rows.filter(row => orParts.some(orPart =>
      orPart.split(/\s+AND\s+/i).every(c => evalCond(row, c.replace(/__BAND__/g, 'AND').trim()))
    ));
  }

  const calcAgg = (fn, col, subset) => {
    const f = fn.toUpperCase();
    if (f === 'COUNT') return subset.length;
    const nums = subset.map(r => Number(r[col.toLowerCase()]));
    if (!nums.length) return 0;
    if (f === 'SUM') return nums.reduce((a, b) => a + b, 0);
    if (f === 'MIN') return Math.min(...nums);
    if (f === 'MAX') return Math.max(...nums);
    if (f === 'AVG') {
      const avg = nums.reduce((a, b) => a + b, 0) / nums.length;
      return Number.isInteger(avg) ? avg : Number(avg.toFixed(2));
    }
    throw Error('Bilinmeyen fonksiyon: ' + fn);
  };

  const selParts = selectRaw.split(',').map(s => s.trim());
  const aggRx = /^(COUNT|AVG|SUM|MIN|MAX)\((\*|\w+)\)$/i;

  if (groupCol) {
    if (!validCols.includes(groupCol)) throw Error('Geçersiz GROUP BY sütunu: ' + groupCol);
    const groups = new Map();
    for (const r of rows) {
      const k = r[groupCol];
      if (!groups.has(k)) groups.set(k, []);
      groups.get(k).push(r);
    }
    const headers = selParts.map(p => {
      const a = p.match(aggRx);
      return a ? a[1].toUpperCase() + '(' + (a[2] === '*' ? '*' : a[2].toLowerCase()) + ')' : p.toLowerCase();
    });
    let outRows = [];
    for (const [gVal, subset] of groups.entries()) {
      outRows.push(selParts.map(p => {
        const a = p.match(aggRx);
        return a ? calcAgg(a[1], a[2], subset) : gVal;
      }));
    }
    if (limitN !== null) outRows = outRows.slice(0, limitN);
    return headers.join(' | ') + '\n' + outRows.map(r => r.join(' | ')).join('\n');
  }

  // Single aggregate row (no GROUP BY)
  if (selParts.every(p => aggRx.test(p))) {
    const headers = selParts.map(p => {
      const a = p.match(aggRx);
      return a[1].toUpperCase() + '(' + (a[2] === '*' ? '*' : a[2].toLowerCase()) + ')';
    });
    const vals = selParts.map(p => {
      const a = p.match(aggRx);
      return calcAgg(a[1], a[2], rows);
    });
    return headers.join(' | ') + '\n' + vals.join(' | ');
  }

  if (orderCol) {
    if (!validCols.includes(orderCol)) throw Error('Geçersiz ORDER BY sütunu: ' + orderCol);
    rows.sort((a, b) => {
      const av = a[orderCol], bv = b[orderCol];
      const cmp = typeof av === 'number' ? av - bv : String(av).localeCompare(String(bv), 'tr');
      return orderDir === 'DESC' ? -cmp : cmp;
    });
  }

  const cols = selectRaw === '*' ? validCols : selParts.map(c => c.toLowerCase());
  for (const c of cols) if (!validCols.includes(c)) throw Error('Bilinmeyen sütun: ' + c);

  let lines = rows.map(r => cols.map(c => r[c]).join(' | '));
  if (isDistinct) lines = [...new Set(lines)];
  if (limitN !== null) lines = lines.slice(0, limitN);
  return cols.join(' | ') + (lines.length ? '\n' + lines.join('\n') : '');
}

function board(code) {
  clearInterval(blink);
  const a = [...code.matchAll(/digitalWrite\(\s*(\d+)\s*,\s*(HIGH|LOW)\s*\)/g)];
  const pin = m().id === 'esp' ? 2 : 13;
  const vals = a.filter(x => +x[1] === pin).map(x => x[2]);
  const logs = [...code.matchAll(/Serial\.println\(\s*"([^"]*)"\s*\)/g)].map(x => x[1]);
  const analog = /Serial\.println\(\s*analogRead\(\s*34\s*\)\s*\)/.test(code);
  $('output').innerHTML =
    '<div class="circuit"><div class="chip">' + esc(m().name) + '<br>GPIO ' + pin + '</div><span>━━━━</span>' +
    '<div class="led ' + (vals.includes('HIGH') ? 'on' : '') + '" id="led"></div><span id="ledstate">' + (vals.includes('HIGH') ? 'AÇIK' : 'KAPALI') + '</span></div>' +
    (analog ? '<label>ADC1 Sensör (0–4095): <b id="sensval">' + sensor + '</b><br><input id="sensor" type="range" min="0" max="4095" value="' + sensor + '" style="width:100%"></label>' : '') +
    '<pre class="terminal" id="serial">' + esc(logs.join('\n') || (analog ? String(sensor) : 'Seri monitör hazır')) + '</pre>';
  if (analog) {
    $('sensor').oninput = e => {
      sensor = +e.target.value;
      $('sensval').textContent = sensor;
      $('serial').textContent = sensor;
    };
  }
  if (vals.includes('HIGH') && vals.includes('LOW')) {
    const d = Number(code.match(/delay\(\s*(\d+)/)?.[1] || 500);
    blink = setInterval(() => {
      if (!$('led')) return;
      const on = $('led').classList.toggle('on');
      $('ledstate').textContent = on ? 'AÇIK' : 'KAPALI';
    }, Math.max(100, d));
  }
  return logs.join('\n');
}

function valid(code, out, c, lesson) {
  if (c.pattern && !c.pattern.every(p => new RegExp(p, 'i').test(code))) return false;
  if (c.output !== undefined && out.trim() !== c.output.trim()) return false;
  if (c.html || c.counts) {
    const d = new DOMParser().parseFromString(code, 'text/html');
    if (c.html && !c.html.every(([sel, txt]) => [...d.querySelectorAll(sel)].some(el => !txt || el.textContent.trim() === txt))) return false;
    if (c.counts && !c.counts.every(([sel, n]) => d.querySelectorAll(sel).length >= n)) return false;
    if (c.html?.some(x => x[0] === 'p') && !d.querySelector('p')?.textContent.trim()) return false;
  }
  if (c.css) {
    const target = (lesson && lesson.cssPreview === 'sira') ? '.sira' : '.kart';
    const style = new CSSStyleSheet();
    try { style.replaceSync(code); } catch { return false; }
    const rules = [...style.cssRules].filter(r => r.selectorText === target);
    if (!c.css.every(([prop, v]) => rules.some(r => r.style.getPropertyValue(prop).replace(/\s/g, '') === v.replace(/\s/g, '')))) return false;
  }
  return true;
}

async function run(verify) {
  const token = ++job, code = $('code').value, a = m(), b = l();
  let out = '';
  if (window.LCCodeAssist) window.LCCodeAssist.report($('code'));
  try {
    if (a.mode === 'html' || a.mode === 'css') frame($('output'), a.mode, code, device, b.cssPreview);
    else if (a.mode === 'board') {
      const v = extraBoard(code, $('output'), b);
      out = v === null ? board(code) : v;
    } else if (extraNames[a.mode]) {
      out = extraRun(a.mode, code, $('output'));
    } else if (a.mode === 'js') {
      output('Çalıştırılıyor...');
      out = await jsRun(code);
      if (token !== job) return;
      output(out);
    } else {
      out = a.mode === 'python' ? py(code) : sql(code);
      output(out);
    }

    if (verify) {
      if (valid(code, out, b.check, b)) {
        const was = saved.done[key()];
        saved.done[key()] = true;
        markActiveToday();
        save();
        if (typeof syncLessonToCloud === 'function') syncLessonToCloud(a.id, idx, true, code);
        nav();
        feedback(was ? 'Görev zaten tamamlandı. Harika gidiyorsun!' : 'Tebrikler! Görev başarıyla tamamlandı. +25 XP', 'good');
        const d = a.lessons.filter((_, i) => saved.done[a.id + '-' + i]).length;
        document.querySelector('.progress-wrap b').textContent = d + ' / ' + a.lessons.length;
        document.querySelector('.bar span').style.width = (d / a.lessons.length * 100) + '%';
        document.querySelectorAll('.lesson-tab')[idx].classList.add('done');
        if (!was) {
          checkBadges(false);
          if (moduleDone(a)) toast('<span class="toast-ico">🎓</span><span><b>' + esc(a.name) + ' atölyesi tamamlandı!</b><small>Şimdi modül testiyle öğrendiklerini pekiştir.</small></span>', 'badge');
        }
      } else {
        feedback('Henüz hedefe ulaşmadın. Görev yönergesini, ipucunu ve çıktını kontrol et.', 'bad');
      }
    } else if ($('feedback')) {
      $('feedback').className = 'feedback';
    }
  } catch (e) {
    if (token !== job) return;
    output('Hata: ' + e.message);
    if (window.LCCodeAssist) window.LCCodeAssist.report($('code'), e.message);
    feedback('Kodunu kontrol et: ' + e.message, 'bad');
  }
}

// Seçeneklerin sırası her soru için sabit ama karışık olur; doğru cevap hep aynı şıkta durmaz.
function optionOrder(n, seedText) {
  let h = 2166136261;
  for (const ch of seedText) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; }
  const order = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) {
    h = (Math.imul(h, 1103515245) + 12345) >>> 0;
    const j = h % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

function quiz(i) {
  job++;
  clearInterval(blink);
  view = 'quiz';
  mid = i;
  nav();
  const a = modules[i];
  const qs = a.quiz || [];
  const solvedCount = qs.filter((_, qi) => saved.quiz[a.id + '-' + qi]).length;
  $('crumb').textContent = 'LittleCode / ' + a.name + ' / Modül Testi';
  document.title = a.name + ' Modül Testi — LittleCode';

  $('content').innerHTML =
    '<section class="hero"><div><div class="eyebrow">Bilgi Kontrolü • +10 XP / Soru</div><h1>' + esc(a.name) + ' Modül Testi</h1><p>' + qs.length + ' açıklamalı soruyla öğrendiklerini pekiştir.</p></div>' +
    '<div class="progress-wrap"><b id="quizScore">' + solvedCount + ' / ' + qs.length + '</b><div class="bar"><span id="quizBar" style="width:' + (qs.length ? solvedCount / qs.length * 100 : 0) + '%"></span></div><small>Doğru yanıtlanan</small></div></section>' +
    qs.map((item, qi) =>
      '<section class="panel quiz-card" data-qcard="' + qi + '">' +
        '<h2 class="quiz-q">' + (qi + 1) + '. ' + esc(item.q) + '</h2>' +
        '<div class="quiz-opts">' +
          optionOrder(item.opts.length, a.id + '-' + qi + '-' + item.q).map((oi, pos) => '<button type="button" class="quiz-opt' + (saved.quiz[a.id + '-' + qi] && oi === item.ans ? ' correct' : '') + '" data-q="' + qi + '" data-a="' + oi + '"><span class="opt-letter" aria-hidden="true">' + 'ABCDE'[pos] + '</span>' + esc(item.opts[oi]) + '</button>').join('') +
        '</div>' +
        '<div class="quiz-exp' + (saved.quiz[a.id + '-' + qi] ? ' show' : '') + '" id="qexp-' + qi + '">' + (saved.quiz[a.id + '-' + qi] ? '✓ Doğru! ' + fmtInline(item.exp) : '') + '</div>' +
      '</section>'
    ).join('') +
    '<div class="bottom"><button type="button" class="secondary" id="back">← Derse Dön</button>' +
    (i < modules.length - 1 ? '<button type="button" class="primary" id="nextTrack">Sonraki Atölye: ' + esc(modules[i + 1].name) + ' →</button>' : '<button type="button" class="primary" id="toOverview">İlerlememi Gör →</button>') +
    '</div>';

  document.querySelectorAll('[data-q]').forEach(btn => {
    btn.onclick = () => {
      const qi = +btn.dataset.q, oi = +btn.dataset.a, item = qs[qi];
      const card = document.querySelector('[data-qcard="' + qi + '"]');
      card.querySelectorAll('.quiz-opt').forEach(x => x.classList.remove('wrong', 'correct'));
      const expEl = $('qexp-' + qi);
      if (oi === item.ans) {
        btn.classList.add('correct');
        const wasQ = saved.quiz[a.id + '-' + qi];
        saved.quiz[a.id + '-' + qi] = true;
        markActiveToday();
        save();
        if (!wasQ) checkBadges(false);
        if (typeof syncQuizToCloud === 'function') syncQuizToCloud(a.id, qi, true);
        nav();
        expEl.innerHTML = '✓ <strong>Doğru!</strong> ' + fmtInline(item.exp);
        expEl.className = 'quiz-exp show';
        const sc = qs.filter((_, k) => saved.quiz[a.id + '-' + k]).length;
        $('quizScore').textContent = sc + ' / ' + qs.length;
        $('quizBar').style.width = (sc / qs.length * 100) + '%';
      } else {
        btn.classList.add('wrong');
        expEl.innerHTML = '✗ Tekrar düşün ve başka bir seçenek dene.';
        expEl.className = 'quiz-exp show';
      }
    };
  });

  $('back').onclick = render;
  if ($('nextTrack')) $('nextTrack').onclick = () => { mid = i + 1; idx = 0; exIdx = 0; device = m().id === 'mobile' ? '320px' : '100%'; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  if ($('toOverview')) $('toOverview').onclick = () => overview(false);
}

function overview(teacher = false) {
  job++;
  clearInterval(blink);
  view = teacher ? 'teacher' : 'overview';
  nav();
  closeMenu();
  const st = totalStats();
  $('crumb').textContent = teacher ? 'LittleCode / Öğretmen Köşesi' : 'LittleCode / İlerlemem';
  document.title = (teacher ? 'Öğretmen Köşesi' : 'İlerlemem') + ' — LittleCode';

  $('content').innerHTML =
    '<section class="hero"><div><div class="eyebrow">' + (teacher ? 'Sınıf & Ders Planlama' : 'Öğrenci Performansı') + '</div>' +
    '<h1>' + (teacher ? 'LittleCode Öğretmen Köşesi' : 'Öğrenme İlerlemem') + '</h1>' +
    '<p>' + st.doneCount + ' / ' + st.totalLessons + ' ders görevi ve ' + st.quizCorrect + ' / ' + st.totalQuiz + ' test sorusu tamamlandı. ' + ((typeof authState !== 'undefined' && authState.user) ? 'İlerlemen hesabına kaydediliyor ve tüm cihazlarında görünür.' : 'Şu an misafir modundasın: ilerlemen yalnızca bu tarayıcıda saklanır. Giriş yaparsan buluta aktarılır.') + '</p></div>' +
    '<div class="progress-wrap"><b>' + st.xp + ' XP</b><div class="bar"><span style="width:' + (st.totalLessons ? st.doneCount / st.totalLessons * 100 : 0) + '%"></span></div><small>Toplam deneyim puanı</small></div></section>' +
    (teacher ? '' : badgesHtml()) +
    (teacher ? '' : '<section class="panel" style="margin-top:18px"><div class="section-head" style="margin-bottom:12px"><div><h2 style="margin:0;font-size:19px">Kademe ilerlemem</h2><small style="color:var(--muted)">Bu cihazdaki yaş ve sınıf öğrenme yolların (kademe kayıtları yalnızca bu tarayıcıda tutulur).</small></div><a class="secondary kademe-all-btn" href="kademeler.html">Tüm kademeler</a></div><div class="kademe-grid">' +
      AGE_TIERS.map(t => {
        const d = kademeDoneCount(t.id), pct = Math.round((d / t.total) * 100);
        return '<a class="kademe-card compact" href="kademeler.html#/' + t.id + '" style="--tc:' + t.color + ';--tbg:' + t.bg + '"><div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span class="kademe-ico sm" aria-hidden="true">' + t.icon + '</span><div><strong style="display:block;font-size:15px">' + esc(t.title) + '</strong><small style="color:var(--muted);font-size:12px">' + esc(t.age) + '</small></div></div><div class="kademe-foot"><span>' + d + ' / ' + t.total + ' ders</span><span class="kademe-go">Devam et →</span></div><div class="mini-progress"><span style="width:' + pct + '%;background:' + t.color + '"></span></div></a>';
      }).join('') + '</div></section>') +
    '<section class="stats" style="margin-top:18px">' +
      modules.map((a, i) => {
        const n = a.lessons.filter((_, j) => saved.done[a.id + '-' + j]).length;
        const qn = a.quiz.filter((_, j) => saved.quiz[a.id + '-' + j]).length;
        return '<div class="stat"><h2>' + esc(a.name) + '</h2><p>' + n + ' / ' + a.lessons.length + ' ders • ' + qn + '/' + a.quiz.length + ' test</p>' +
          '<progress value="' + n + '" max="' + a.lessons.length + '"></progress>' +
          '<button type="button" class="secondary" data-start="' + i + '">Atölyeyi Aç</button></div>';
      }).join('') +
      Object.keys(PRO_PAGES).map(key => { const pp = PRO_PAGES[key], cp = proProgress(key); return '<div class="stat"><h2>' + pp.icon + ' ' + esc(pp.name) + '</h2><p>' + (cp.total ? (cp.done + ' / ' + cp.total + ' görev • ' + cp.xp + ' atölye XP’si') : 'ESP32 & Arduino • 51 bileşenli devre simülatörü') + '</p>' + (cp.total ? '<progress value="' + cp.done + '" max="' + cp.total + '"></progress>' : '') + '<a class="secondary" href="' + pp.url + '">Atölyeyi Aç</a></div>'; }).join('') +
    '</section>' +
    (teacher ? '<div id="v33TeacherHubHost"></div>' : '<div id="v42AssistantHost"></div><div id="v33StudentPortfolioHost"></div><div id="v42OfflineDiagHost" style="margin-top:18px"></div><div id="v33AnimOverviewHost" style="margin-top:18px"></div>') +
    (teacher
      ? '<section class="panel" style="margin-top:20px"><h2>Ders Akışı Önerisi</h2><ol>' +
          '<li><strong>Akıllı Tahta Modu:</strong> Sağ üstteki <em>Akıllı tahta</em> düğmesiyle yazı boyutunu büyütüp konu anlatımı ve çoklu örnekleri sınıfla birlikte inceleyin.</li>' +
          '<li><strong>Örneği Aktar &amp; Keşfet:</strong> Örnekleri tek tıkla editöre aktarıp öğrencilere küçük değişiklikler yaptırın.</li>' +
          '<li><strong>Bağımsız Uygulama:</strong> Öğrenciler görevi kendi yazsın, takılanlar önce <em>İpucu</em>’nu kullansın.</li>' +
          '<li><strong>Modül Testi ve Teslim:</strong> Her atölye sonundaki açıklamalı testleri tamamlayıp yerel ilerleme raporunu CSV olarak dışa aktarın.</li>' +
          '<li><strong>Uygulamalı atölyeler:</strong> CSS derslerinin laboratuvarları <a href="' + PRO_PAGES.css.url + '">CSS Atölyesi Pro</a>, Android ve Java ile mobil uygulama geliştirme (kullanıcı girişi, SQLite, proje) <a href="' + PRO_PAGES.mobile.url + '">Mobil Atölyesi Pro</a> sayfasındadır. Her iki sayfanın altındaki <em>Öğretmen notları</em> düğmesi sekme sekme süre, kazanım ve ders akışını gösterir.</li>' +
          '<li><strong>Ders Bağlantısı Paylaşın:</strong> Her dersteki <em>🔗 Ders bağlantısı</em> düğmesi o dersin doğrudan adresini kopyalar; öğrenciler bağlantıya tıklayınca aynı derse gelir.</li>' +
        '</ol><p class="muted">LittleCode hesap açmadan da kullanılabilir; bu durumda ilerleme yalnızca o tarayıcıda tutulur. Giriş yapan öğrencilerin ilerlemesi hesaplarına kaydedilir ve her cihazda görünür. Ortak sınıf bilgisayarlarında öğrencilerin ders sonunda <em>Çıkış Yap</em> demesi, ilerlemenin bir sonraki öğrenciye geçmesini önler.</p>' +
        '<button type="button" class="primary" id="export">Yerel İlerlemeyi CSV İndir</button></section>'
      : '');

  document.querySelectorAll('[data-start]').forEach(b => {
    b.onclick = () => { mid = +b.dataset.start; idx = 0; exIdx = 0; device = m().id === 'mobile' ? '320px' : '100%'; render(); };
  });
  if (teacher) {
    if (window.LCV33Panels && $('v33TeacherHubHost')) window.LCV33Panels.renderTeacherHub($('v33TeacherHubHost'), PROJECTS);
    $('export').onclick = () => {
      const csv = 'Modül;Ders;Tamamlandı\n' + modules.flatMap(a => a.lessons.map((b, j) => a.name + ';' + b.title + ';' + (saved.done[a.id + '-' + j] ? 'Evet' : 'Hayır'))).join('\n');
      const link = document.createElement('a');
      link.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' }));
      link.download = 'littlecode-ilerleme.csv';
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    };
  } else {
    if (window.LCV42Assistant && $('v42AssistantHost')) {
      window.LCV42Assistant.renderPersonalAssistant($('v42AssistantHost'), saved, PROJECTS, modules, (mi, li) => openTrackLesson(mi, li), pid => projectView(pid));
    }
    if (window.LCV33Panels && $('v33StudentPortfolioHost')) window.LCV33Panels.renderStudentPortfolio($('v33StudentPortfolioHost'), saved, PROJECTS, modules);
    if (window.LCPwaDiag && $('v42OfflineDiagHost')) window.LCPwaDiag.renderCard($('v42OfflineDiagHost'));
    if (window.LCAnimations && $('v33AnimOverviewHost')) window.LCAnimations.renderStudio($('v33AnimOverviewHost'), 'loops');
  }
}

// Kapatma ve klavye kısayolları
document.addEventListener('click', e => {
  if ($('homeSearchResults') && !e.target.closest('.home-search-wrap')) {
    $('homeSearchResults').hidden = true;
  }
  if (!e.target.closest('.top-drop-wrap')) closeTopMenus();
});
document.addEventListener('keydown', e => {
  if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT' && !document.activeElement?.isContentEditable) {
      e.preventDefault();
      if (view !== 'home') home();
      setTimeout(() => {
        $('homeSearchInput')?.focus();
        $('homeSearchInput')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 30);
    }
    return;
  }
  if (e.key !== 'Escape') return;
  if ($('authModal') && !$('authModal').hidden && typeof closeAuthModal === 'function') closeAuthModal();
  else if ($('homeSearchResults') && !$('homeSearchResults').hidden) $('homeSearchResults').hidden = true;
  else if ($('sidebar').classList.contains('open')) closeMenu(true);
});
if ($('themeBtn')) $('themeBtn').onclick = () => {
  saved.theme = currentTheme() === 'dark' ? 'light' : 'dark';
  save();
  applyTheme();
};
if (window.matchMedia) matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', () => { if (!saved.theme) applyTheme(); });

$('homeBtn').onclick = home;
if ($('topBrandBtn')) $('topBrandBtn').onclick = home;
$('homeNavBtn').onclick = home;
$('overviewBtn').onclick = () => overview(false);
$('teacherBtn').onclick = () => overview(true);
document.querySelectorAll('[data-top-nav]').forEach(btn => {
  btn.onclick = () => {
    closeTopMenus();
    const target = btn.dataset.topNav;
    if (target === 'home') home();
    else if (target === 'projects') projectsView();
    else if (target === 'studios') studiosView();
    else if (target === 'overview') overview(false);
    else if (target === 'teacher') overview(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
});
if ($('headerXpLink')) $('headerXpLink').onclick = e => { e.preventDefault(); overview(false); window.scrollTo({ top: 0, behavior: 'smooth' }); };
$('menu').onclick = () => {
  if ($('sidebar').classList.contains('open')) closeMenu(true);
  else openMenu();
};
if ($('subbarMenuBtn')) $('subbarMenuBtn').onclick = () => openMenu();
if ($('sidebarClose')) $('sidebarClose').onclick = () => closeMenu(true);
$('backdrop').onclick = () => closeMenu(true);
$('board').onclick = () => {
  saved.board = !saved.board;
  save();
  document.body.classList.toggle('board-active', saved.board);
  $('board').innerHTML = saved.board ? '▣ <span>Normal görünüm</span>' : '▣ <span>Akıllı tahta</span>';
};
if (saved.board) {
  document.body.classList.add('board-active');
  $('board').innerHTML = '▣ <span>Normal görünüm</span>';
}
if ($('classFocusBtn')) {
  $('classFocusBtn').onclick = () => {
    const on = document.body.classList.toggle('lc-class-focus');
    $('classFocusBtn').setAttribute('aria-pressed', String(on));
    $('classFocusBtn').textContent = on ? '🎓 Normal Görünüm' : '🎓 Sınıf Odağı';
  };
}

// Ortak Okul Bilgisayarı Güvenli Oturum Temizleme & Şema Doğrulamalı JSON Geri Yükleme (v4.3)
(function initSharedPcCleanup() {
  const btn = $('sharedPcBtn');
  const dlg = $('sharedPcModal');
  if (!btn || !dlg) return;
  const OWNER_KEY = 'littlecode-owner-tag-v43';

  function currentOwnerTag() {
    const loggedEmail = typeof authState !== 'undefined' && authState.user?.email ? authState.user.email.toLowerCase() : '';
    const manual = ($('sharedPcOwnerInp')?.value || '').trim() || (localStorage.getItem(OWNER_KEY) || '').trim();
    return loggedEmail || manual || 'misafir';
  }
  function isPlainObj(v) { return Boolean(v) && typeof v === 'object' && !Array.isArray(v); }
  function hasUnsafeKeys(obj, depth = 0) {
    if (!obj || typeof obj !== 'object' || depth > 8) return false;
    for (const k of Object.keys(obj)) {
      if (k === '__proto__' || k === 'constructor' || k === 'prototype') return true;
      if (hasUnsafeKeys(obj[k], depth + 1)) return true;
    }
    return false;
  }
  function validateBackupSchema(data) {
    if (!isPlainObj(data)) return { ok: false, error: 'Geçersiz JSON kök yapısı: Nesne bekleniyordu.' };
    if (hasUnsafeKeys(data)) return { ok: false, error: 'Güvenlik reddi: Dosyada izin verilmeyen anahtar (__proto__/constructor) bulundu.' };
    const validVersion = /^LittleCode-v(4\.[23]|3\.\d)/.test(String(data.version || '')) || data.schema === 'littlecode-student-backup-v4.3';
    if (!validVersion) return { ok: false, error: 'Şema doğrulaması başarısız: Bu dosya geçerli bir LittleCode yedeği değil (eksik version/schema).' };
    if (!isPlainObj(data.progress)) return { ok: false, error: 'Şema hatası: progress alanı nesne olmalıdır.' };
    const p = data.progress;
    if (p.done !== undefined && !isPlainObj(p.done)) return { ok: false, error: 'Şema hatası: progress.done geçersiz.' };
    if (p.quiz !== undefined && !isPlainObj(p.quiz)) return { ok: false, error: 'Şema hatası: progress.quiz geçersiz.' };
    if (p.drafts !== undefined && !isPlainObj(p.drafts)) return { ok: false, error: 'Şema hatası: progress.drafts geçersiz.' };
    if (data.codeStudio !== null && data.codeStudio !== undefined && !isPlainObj(data.codeStudio)) {
      return { ok: false, error: 'Şema hatası: codeStudio alanı nesne veya null olmalıdır.' };
    }
    if (data.kademeler !== null && data.kademeler !== undefined && !isPlainObj(data.kademeler)) {
      return { ok: false, error: 'Şema hatası: kademeler alanı nesne veya null olmalıdır.' };
    }
    const cleanProgress = {
      done: isPlainObj(p.done) ? p.done : {},
      quiz: isPlainObj(p.quiz) ? p.quiz : {},
      drafts: isPlainObj(p.drafts) ? p.drafts : {},
      favorites: Array.isArray(p.favorites) ? p.favorites.filter(x => typeof x === 'string') : [],
      badges: isPlainObj(p.badges) ? p.badges : {},
      theme: p.theme === 'dark' || p.theme === 'light' ? p.theme : saved.theme,
      board: Boolean(p.board),
      bonusXp: Number(p.bonusXp) || 0,
      studioXp: Number(p.studioXp) || 0
    };
    return {
      ok: true,
      ownerTag: String(data.ownerTag || 'bilinmiyor').trim().slice(0, 60),
      progress: cleanProgress,
      codeStudio: data.codeStudio || null,
      kademeler: data.kademeler || null
    };
  }

  let pendingRestore = null;
  function showRestoreMsg(html, tone) {
    const el = $('sharedPcRestoreMsg');
    if (!el) return;
    el.hidden = false;
    el.style.background = tone === 'bad' ? 'rgba(239,68,68,.12)' : tone === 'warn' ? 'rgba(245,158,11,.14)' : 'rgba(16,185,129,.12)';
    el.style.border = '1px solid ' + (tone === 'bad' ? '#ef4444' : tone === 'warn' ? '#f59e0b' : '#10b981');
    el.innerHTML = html;
  }

  function applyValidatedBackup(v, cleanFirst) {
    if (cleanFirst) {
      if (typeof clearLocalProgress === 'function') clearLocalProgress();
      else { try { localStorage.clear(); } catch {} }
    }
    Object.assign(saved, v.progress);
    save();
    if (v.codeStudio) { try { localStorage.setItem('littlecode-studio-v3', JSON.stringify(v.codeStudio)); } catch {} }
    if (v.kademeler) { try { localStorage.setItem('littlecode-kademeler-v1', JSON.stringify(v.kademeler)); } catch {} }
    if (v.ownerTag && v.ownerTag !== 'bilinmiyor') {
      try { localStorage.setItem(OWNER_KEY, v.ownerTag); } catch {}
      if ($('sharedPcOwnerInp')) $('sharedPcOwnerInp').value = v.ownerTag;
    }
    pendingRestore = null;
    applyTheme();
    if (typeof updateXp === 'function') updateXp();
    else if (typeof syncXp === 'function') syncXp();
    else if ($('xp')) $('xp').textContent = String(Object.values(saved.done || {}).filter(Boolean).length * 25 + Object.values(saved.quiz || {}).filter(Boolean).length * 10 + (saved.bonusXp || 0) + (saved.studioXp || 0));
    buildSummary();
    showRestoreMsg('<strong>✓ Yedek başarıyla geri yüklendi!</strong> Sahip: <code>' + esc(v.ownerTag) + '</code> · ' + Object.keys(v.progress.done).length + ' ders kaydı doğrulandı.', 'good');
    home();
  }

  function handleRestoreObject(rawObj) {
    const v = validateBackupSchema(rawObj);
    if (!v.ok) {
      showRestoreMsg('<strong>✕ Geri Yükleme Reddedildi:</strong> ' + esc(v.error), 'bad');
      return { ok: false, reason: 'schema', error: v.error };
    }
    const activeOwner = currentOwnerTag();
    let studioFileCnt = 0;
    try { studioFileCnt = Object.keys((JSON.parse(localStorage.getItem('littlecode-studio-v3') || '{}') || {}).files || {}).length; } catch {}
    const hasLocalWork = Object.values(saved.done || {}).some(Boolean) || Object.keys(saved.drafts || {}).length > 0 || studioFileCnt > 0;
    const ownerConflict = activeOwner !== 'misafir' && v.ownerTag !== 'bilinmiyor' && activeOwner.toLowerCase() !== v.ownerTag.toLowerCase();
    const loggedEmail = typeof authState !== 'undefined' && authState.user?.email ? authState.user.email.toLowerCase() : '';
    const accountConflict = Boolean(loggedEmail && v.ownerTag.toLowerCase() !== loggedEmail);

    // Mevcut kaydedilmemiş çalışma veya etiket/hesap farkı varsa ASLA sessizce üzerine yazma veya birleştirme!
    if (hasLocalWork || ownerConflict || accountConflict) {
      pendingRestore = v;
      const reasonCode = (ownerConflict || accountConflict) ? 'owner_mismatch' : 'unsaved_local_work';
      const titleTxt = (ownerConflict || accountConflict)
        ? '⚠ Farklı Kullanıcı / Etiket Algılandı — Veri Karışımı Engellendi!'
        : '⚠ Tarayıcıda Mevcut Çalışma Bulundu — Üzerine Yazma Koruması';
      showRestoreMsg(
        '<strong>' + titleTxt + '</strong><br>' +
        'Aktif yerel etiket: <code>' + esc(activeOwner) + '</code> · Yedek etiketi: <code>' + esc(v.ownerTag) + '</code> ' +
        '<small class="muted">(Not: Yerel etiket gerçek kimlik doğrulama değildir, yalnızca karışım uyarısı içindir.)</small><br>' +
        'Mevcut kaydedilmemiş çalışmaların kaybolmaması ve iki öğrencinin verilerinin karışmaması için otomatik birleştirme yapılmaz.' +
        '<div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">' +
          '<button type="button" class="secondary sm" id="sharedPcPreBackupBtn">↓ Önce Mevcut Çalışmayı Yedekle</button>' +
          '<button type="button" class="primary sm" id="sharedPcForceSwitchBtn" style="background:#d97706">🧹 Mevcut Çalışmayı Temizleyip Yükle</button>' +
          '<button type="button" class="secondary sm" id="sharedPcAbortRestoreBtn">İptal Et (Mevcut Çalışmayı Koru)</button>' +
        '</div>',
        'warn'
      );
      $('sharedPcPreBackupBtn')?.addEventListener('click', () => $('sharedPcExportBtn')?.click());
      $('sharedPcForceSwitchBtn')?.addEventListener('click', () => applyValidatedBackup(pendingRestore, true));
      $('sharedPcAbortRestoreBtn')?.addEventListener('click', () => { pendingRestore = null; $('sharedPcRestoreMsg').hidden = true; });
      return { ok: false, reason: reasonCode, activeOwner, backupOwner: v.ownerTag, preservedLocalWork: true };
    }
    applyValidatedBackup(v, true);
    return { ok: true, ownerTag: v.ownerTag };
  }

  function buildSummary() {
    const draftCnt = Object.keys(saved.drafts || {}).length;
    const doneCnt = Object.values(saved.done || {}).filter(Boolean).length;
    let studioFiles = 0;
    try { studioFiles = Object.keys((JSON.parse(localStorage.getItem('littlecode-studio-v3') || '{}') || {}).files || {}).length; } catch {}
    const hasUnsaved = draftCnt > 0 || studioFiles > 0 || doneCnt > 0;
    if ($('sharedPcOwnerInp') && !$('sharedPcOwnerInp').value) {
      $('sharedPcOwnerInp').value = localStorage.getItem(OWNER_KEY) || (typeof authState !== 'undefined' && authState.user?.email ? authState.user.email : '');
    }
    $('sharedPcSummary').innerHTML = hasUnsaved
      ? '<strong>⚠ Kaydedilmemiş / Yerel Çalışma Uyarısı:</strong> Aktif sahip: <code>' + esc(currentOwnerTag()) + '</code> · <b>' + doneCnt + '</b> tamamlanan ders, <b>' + draftCnt + '</b> kod taslağı ve <b>' + studioFiles + '</b> Code Studio dosyası bulundu.'
      : '<strong>✓ Temiz Durum:</strong> Bu tarayıcıda henüz kaydedilmiş ders veya kod taslağı bulunmuyor.';
  }
  btn.onclick = () => { if ($('sharedPcRestoreMsg')) $('sharedPcRestoreMsg').hidden = true; buildSummary(); dlg.showModal(); };
  if ($('sharedPcCancelTop')) $('sharedPcCancelTop').onclick = () => dlg.close();
  if ($('sharedPcCancelBtn')) $('sharedPcCancelBtn').onclick = () => dlg.close();
  if ($('sharedPcOwnerInp')) {
    $('sharedPcOwnerInp').onchange = () => {
      try { localStorage.setItem(OWNER_KEY, $('sharedPcOwnerInp').value.trim()); } catch {}
      buildSummary();
    };
  }
  if ($('sharedPcExportBtn')) {
    $('sharedPcExportBtn').onclick = () => {
      const owner = currentOwnerTag();
      if (owner && owner !== 'misafir') { try { localStorage.setItem(OWNER_KEY, owner); } catch {} }
      const bundle = {
        schema: 'littlecode-student-backup-v4.3',
        exportedAt: new Date().toISOString(),
        version: 'LittleCode-v4.3',
        ownerTag: owner,
        progress: saved,
        codeStudio: (() => { try { return JSON.parse(localStorage.getItem('littlecode-studio-v3') || 'null'); } catch { return null; } })(),
        kademeler: (() => { try { return JSON.parse(localStorage.getItem('littlecode-kademeler-v1') || 'null'); } catch { return null; } })()
      };
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json;charset=utf-8' }));
      a.download = 'littlecode-yedek-' + owner.replace(/[^a-zA-Z0-9_-]+/g, '_').slice(0, 20) + '-' + new Date().toISOString().slice(0, 10) + '.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    };
  }
  if ($('sharedPcImportBtn') && $('sharedPcImportInp')) {
    $('sharedPcImportBtn').onclick = () => $('sharedPcImportInp').click();
    $('sharedPcImportInp').onchange = e => {
      const file = e.target.files?.[0];
      e.target.value = '';
      if (!file) return;
      if (file.size > 2 * 1024 * 1024) {
        showRestoreMsg('<strong>✕ Dosya Çok Büyük:</strong> Yedek dosyası 2 MB sınırını aşamaz.', 'bad');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || ''));
          handleRestoreObject(parsed);
        } catch {
          showRestoreMsg('<strong>✕ Bozuk JSON:</strong> Dosya geçerli bir JSON biçiminde değil.', 'bad');
        }
      };
      reader.readAsText(file);
    };
  }
  if ($('sharedPcConfirmBtn')) {
    $('sharedPcConfirmBtn').onclick = () => {
      if (typeof clearLocalProgress === 'function') clearLocalProgress();
      else { try { localStorage.clear(); } catch {} }
      try { localStorage.removeItem('littlecode-weekly-plan-v42'); localStorage.removeItem(OWNER_KEY); } catch {}
      dlg.close();
      home();
      toast('<span class="toast-ico">🧹</span><span><b>Ortak bilgisayar oturumu temizlendi.</b><small>Yeni öğrenci temiz bir çalışma alanıyla başlayabilir.</small></span>', 'info');
    };
  }
  window.LCSharedPcBackup = { validateBackupSchema, handleRestoreObject, currentOwnerTag };
})();

checkBadges(true);
if (!openFromHash()) home();
if (typeof initAuthAndCloud === 'function') initAuthAndCloud();
