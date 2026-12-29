// LittleCode — Supabase Auth, Bulut İlerleme Senkronizasyonu ve Yönetim Paneli
const SUPABASE_URL = 'https://wecnqzfnwxuffpecahmm.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_wTAxPp20XSpHccwER--gRw_yDvnH89w';

const sb = (window.supabase && typeof window.supabase.createClient === 'function')
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
  : null;

const authState = {
  user: null,
  profile: null,
  ready: false,
  announcements: [],
  customLessonsLoaded: false,
  adminTab: 'users',
  draftTimer: null
};

const isAdmin = () => Boolean(authState.profile && authState.profile.role === 'admin' && authState.profile.is_active !== false);
const isTeacherOrAdmin = () => Boolean(authState.profile && (authState.profile.role === 'teacher' || authState.profile.role === 'admin') && authState.profile.is_active !== false);

function trError(err) {
  const m = String(err?.message || err || 'Bilinmeyen hata');
  if (/Invalid login credentials/i.test(m)) return 'E-posta veya parola hatalı.';
  if (/Email not confirmed/i.test(m)) return 'E-posta adresin henüz doğrulanmamış. Gelen kutundaki onay bağlantısına tıkla.';
  if (/User already registered/i.test(m)) return 'Bu e-posta adresiyle zaten bir hesap kayıtlı. Giriş Yap sekmesini kullan.';
  if (/Password should be at least/i.test(m)) return 'Parola en az 6 karakter olmalıdır.';
  if (/rate limit/i.test(m)) return 'Çok fazla deneme yapıldı. Lütfen biraz bekleyip tekrar dene.';
  return m;
}

function updateAuthUI() {
  const topBtn = $('authTopBtn');
  const topAdmin = $('topAdminBtn');
  const sideAdmin = $('adminBtn');
  const accNav = $('accountNavBtn');
  const syncEl = $('syncStatus');

  if (authState.user && authState.profile) {
    const name = authState.profile.full_name || authState.user.email.split('@')[0];
    const initials = name.trim().split(/\s+/).slice(0, 2).map(w => w[0]?.toUpperCase() || '').join('') || 'LC';
    topBtn.className = 'soft user-chip';
    topBtn.innerHTML = '<span class="chip-avatar">' + esc(initials) + '</span><span>' + esc(name) + '</span>' + (isAdmin() ? '<span class="role-badge admin">Admin</span>' : authState.profile.role === 'teacher' ? '<span class="role-badge admin" style="background:#059669">Öğretmen</span>' : '');
    topBtn.onclick = () => accountView();
    if (accNav) accNav.innerHTML = '◎ &nbsp; Hesabım (' + esc(name.split(' ')[0]) + ')';
    if (syncEl) syncEl.textContent = 'Bulut senkronizasyonu aktif (' + authState.user.email + ')';
  } else {
    topBtn.className = 'primary auth-top-btn';
    topBtn.textContent = 'Giriş Yap';
    topBtn.onclick = () => openAuthModal('login');
    if (accNav) accNav.innerHTML = '◎ &nbsp; Giriş Yap / Kayıt Ol';
    if (syncEl) syncEl.textContent = 'Misafir modu (ilerleme yerel tarayıcıda saklanır)';
  }

  const adminOk = isAdmin();
  if (topAdmin) topAdmin.hidden = !adminOk;
  if (sideAdmin) sideAdmin.hidden = !adminOk;
  if (typeof nav === 'function') nav();
}

// Çıkışta bu tarayıcıdaki tüm öğrenci ilerlemesini ve stüdyo taslaklarını temizle:
// ortak okul bilgisayarında bir sonraki öğrenci giriş yaptığında önceki öğrencinin verisi karışmasın.
function clearLocalProgress() {
  saved.done = {};
  saved.drafts = {};
  saved.quiz = {};
  saved.badges = {};
  saved.days = [];
  saved.last = null;
  saved.bonusXp = 0;
  saved.projBatchApprovals = {};
  saved.favorites = [];
  save();
  try {
    const exactKeys = [
      'littlecode-studio-v3', 'littlecode-circuitlab-v1', 'littlecode_circuitlab_v1',
      'circuitlab_progress_v2', 'littlecode-kademeler-v1', 'littlecode-exams-v3', 'littlecode-teacher-v33'
    ];
    exactKeys.forEach(k => localStorage.removeItem(k));
    const toDrop = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && (k.startsWith('littlecode-studio-v41::') || k.startsWith('littlecode-studio-saved-v41::'))) toDrop.push(k);
    }
    toDrop.forEach(k => localStorage.removeItem(k));
  } catch {}
}

// Modal Yönetimi
let authMode = 'login';
function openAuthModal(mode = 'login') {
  authMode = mode;
  const modal = $('authModal');
  if (!modal) return;
  modal.hidden = false;
  $('authMsg').className = 'feedback';
  $('authMsg').textContent = '';

  const titles = { login: 'Giriş Yap', signup: 'Ücretsiz Hesap Oluştur', reset: 'Şifre Sıfırlama' };
  const btns = { login: 'Giriş Yap', signup: 'Kayıt Ol', reset: 'Sıfırlama Bağlantısı Gönder' };
  $('authModalTitle').textContent = titles[mode] || 'Giriş Yap';
  $('authSubmit').textContent = btns[mode] || 'Devam Et';
  $('authNameWrap').hidden = mode !== 'signup';
  $('authPassWrap').hidden = mode === 'reset';
  $('authPassword').required = mode !== 'reset';
  $('authPassword').autocomplete = mode === 'signup' ? 'new-password' : 'current-password';
  document.querySelectorAll('[data-auth-tab]').forEach(t => t.classList.toggle('active', t.dataset.authTab === mode));
  setTimeout(() => (mode === 'signup' ? $('authName') : $('authEmail')).focus(), 40);
}

function closeAuthModal() {
  const modal = $('authModal');
  if (modal) modal.hidden = true;
}

function showAuthMsg(text, type) {
  const el = $('authMsg');
  el.textContent = text;
  el.className = 'feedback show ' + type;
}

// Bulut Duyuruları ve Admin'in Eklediği Özel Dersleri Yükle
async function loadPublicCloudContent() {
  if (!sb) return;
  try {
    const [{ data: anns }, { data: custom }] = await Promise.all([
      sb.from('announcements').select('id,title,body,level,created_at').eq('is_published', true).order('created_at', { ascending: false }).limit(5),
      sb.from('custom_lessons').select('*').eq('is_published', true).order('created_at', { ascending: true })
    ]);
    authState.announcements = anns || [];

    if (Array.isArray(custom)) {
      // Önceki özel ders kopyalarını temizle, sonra güncel listeyi modüllere ekle
      for (const mod of modules) {
        mod.lessons = mod.lessons.filter(x => !x._customId);
      }
      for (const row of custom) {
        const mod = modules.find(x => x.id === row.module_id);
        if (!mod) continue;
        const pts = Array.isArray(row.points) ? row.points : [];
        const checkObj = row.expected_output ? { output: row.expected_output } : {};
        const lessonObj = L({
          title: row.title,
          theory: row.theory,
          points: pts,
          tip: row.tip || '',
          examples: [{ label: row.example_label || 'Örnek', desc: 'Yönetim panelinden eklenen etkileşimli örnek.', code: row.example_code || row.starter || '', result: row.example_result || row.expected_output || '' }],
          task: row.task,
          starter: row.starter || '',
          solution: row.solution || '',
          hint: row.hint || 'Konu anlatımını ve örneği tekrar incele.',
          check: checkObj
        });
        lessonObj._customId = row.id;
        mod.lessons.push(lessonObj);
      }
    }
    if (view === 'home') home();
    else if (view === 'lesson') render();
    else nav();
  } catch (e) {
    console.warn('Bulut içerikleri yüklenemedi:', e);
  }
}

// Giriş Sonrası Profil & İlerleme Senkronizasyonu
async function syncFromCloud() {
  if (!sb || !authState.user) return;
  const uid = authState.user.id;
  try {
    const { data: prof, error: profErr } = await sb.from('profiles').select('*').eq('id', uid).maybeSingle();
    if (profErr) throw profErr;

    if (prof && prof.is_active === false) {
      await sb.auth.signOut();
      authState.user = null;
      authState.profile = null;
      updateAuthUI();
      openAuthModal('login');
      showAuthMsg('Hesabın yönetici tarafından pasif duruma alınmış.', 'bad');
      return;
    }

    authState.profile = prof || { id: uid, email: authState.user.email, full_name: authState.user.email.split('@')[0], role: 'student', is_active: true, xp: 0 };

    const [{ data: lp }, { data: qr }] = await Promise.all([
      sb.from('lesson_progress').select('module_id,lesson_index,completed,draft_code').eq('user_id', uid),
      sb.from('quiz_results').select('module_id,question_index,is_correct').eq('user_id', uid)
    ]);

    const cloudDone = new Set();
    for (const r of (lp || [])) {
      const k = r.module_id + '-' + r.lesson_index;
      if (r.completed) { saved.done[k] = true; cloudDone.add(k); }
      if (r.draft_code !== null && r.draft_code !== undefined && !saved.drafts[k]) {
        saved.drafts[k] = r.draft_code;
      }
    }

    const cloudQuiz = new Set();
    for (const r of (qr || [])) {
      const k = r.module_id + '-' + r.question_index;
      if (r.is_correct) { saved.quiz[k] = true; cloudQuiz.add(k); }
    }

    // Misafir modunda tamamlanmış ama henüz buluta gitmemiş ilerlemeyi aktar
    const pushLessons = [];
    for (const [k, v] of Object.entries(saved.done)) {
      if (!v || cloudDone.has(k)) continue;
      const parts = k.split('-');
      const li = Number(parts.pop());
      const modId = parts.join('-');
      if (Number.isInteger(li) && li >= 0) {
        pushLessons.push({ user_id: uid, module_id: modId, lesson_index: li, completed: true, draft_code: saved.drafts[k] || null, completed_at: new Date().toISOString() });
      }
    }
    if (pushLessons.length) {
      await sb.from('lesson_progress').upsert(pushLessons, { onConflict: 'user_id,module_id,lesson_index' });
    }

    const pushQuiz = [];
    for (const [k, v] of Object.entries(saved.quiz)) {
      if (!v || cloudQuiz.has(k) || !k.includes('-')) continue;
      const parts = k.split('-');
      const qi = Number(parts.pop());
      const modId = parts.join('-');
      if (Number.isInteger(qi) && qi >= 0) {
        pushQuiz.push({ user_id: uid, module_id: modId, question_index: qi, is_correct: true });
      }
    }
    if (pushQuiz.length) {
      await sb.from('quiz_results').upsert(pushQuiz, { onConflict: 'user_id,module_id,question_index' });
    }

    if (typeof checkBadges === 'function') checkBadges(true);
    save();
    updateAuthUI();
    if (view === 'home') home();
    else if (view === 'lesson') render();
    else if (view === 'overview' || view === 'teacher') overview(view === 'teacher');
    else if (view === 'account') accountView();
  } catch (e) {
    console.warn('Bulut senkronizasyon hatası:', e);
  }
}

function syncLessonToCloud(modId, lessonIdx, completed, draftCode) {
  if (!sb || !authState.user) return;
  const payload = {
    user_id: authState.user.id,
    module_id: modId,
    lesson_index: lessonIdx,
    completed: Boolean(completed),
    draft_code: draftCode ?? null,
    updated_at: new Date().toISOString()
  };
  if (completed) payload.completed_at = new Date().toISOString();
  sb.from('lesson_progress').upsert(payload, { onConflict: 'user_id,module_id,lesson_index' }).then(({ error }) => {
    if (error) console.warn('Ders kaydı hatası:', error.message);
  });
}

function scheduleDraftSync(modId, lessonIdx, draftCode) {
  if (!sb || !authState.user) return;
  clearTimeout(authState.draftTimer);
  authState.draftTimer = setTimeout(() => {
    const k = modId + '-' + lessonIdx;
    syncLessonToCloud(modId, lessonIdx, Boolean(saved.done[k]), draftCode);
  }, 1200);
}

function syncQuizToCloud(modId, qIdx, isCorrect) {
  if (!sb || !authState.user) return;
  sb.from('quiz_results').upsert({
    user_id: authState.user.id,
    module_id: modId,
    question_index: qIdx,
    is_correct: Boolean(isCorrect),
    answered_at: new Date().toISOString()
  }, { onConflict: 'user_id,module_id,question_index' }).then(({ error }) => {
    if (error) console.warn('Test kaydı hatası:', error.message);
  });
}

// Hesabım / Profil Sayfası
function accountView() {
  if (!authState.user) {
    openAuthModal('login');
    return;
  }
  job++;
  clearInterval(blink);
  view = 'account';
  nav();
  closeMenu();
  const prof = authState.profile || {};
  const st = totalStats();
  $('crumb').textContent = 'LittleCode / Hesabım';
  document.title = 'Hesabım — LittleCode';

  $('content').innerHTML =
    '<section class="hero"><div>' +
      '<div class="eyebrow">Kullanıcı Profili • Bulut Hesabı</div>' +
      '<h1>' + esc(prof.full_name || authState.user.email) + '</h1>' +
      '<p>' + esc(authState.user.email) + ' • Rol: <strong>' + (isAdmin() ? 'Yönetici (Admin)' : 'Öğrenci') + '</strong></p>' +
    '</div><div class="progress-wrap"><b>' + st.xp + ' XP</b><div class="bar"><span style="width:' + (st.totalLessons ? Math.round(st.doneCount / st.totalLessons * 100) : 0) + '%"></span></div><small>' + st.doneCount + ' / ' + st.totalLessons + ' ders tamamlandı</small></div></section>' +

    '<div class="account-grid">' +
      '<section class="panel">' +
        '<h2>Profil Bilgileri</h2>' +
        '<form id="profileForm" class="auth-form">' +
          '<div class="field"><label for="profName">Ad Soyad</label><input id="profName" type="text" value="' + esc(prof.full_name || '') + '" required></div>' +
          '<div class="field"><label>E-posta</label><input type="email" value="' + esc(authState.user.email) + '" disabled></div>' +
          '<div class="field"><label>Hesap Rolü</label><input type="text" value="' + (isAdmin() ? 'Yönetici (Admin)' : 'Öğrenci') + '" disabled></div>' +
          '<div id="profMsg" class="feedback" role="status"></div>' +
          '<button type="submit" class="primary">Profili Güncelle</button>' +
        '</form>' +
      '</section>' +

      '<section class="panel">' +
        '<h2>Güvenlik ve Oturum</h2>' +
        '<form id="passForm" class="auth-form">' +
          '<div class="field"><label for="newPass">Yeni Parola</label><input id="newPass" type="password" minlength="6" placeholder="En az 6 karakter" required></div>' +
          '<div id="passMsg" class="feedback" role="status"></div>' +
          '<div class="tools">' +
            '<button type="submit" class="primary">Parolayı Değiştir</button>' +
            (isAdmin() ? '<button type="button" class="secondary" id="goAdminFromAcc">🛡 Yönetim Paneline Git</button>' : '') +
            '<button type="button" class="secondary danger-btn" id="logoutBtn">Çıkış Yap</button>' +
          '</div>' +
          '<p class="muted small-note">Çıkış yaptığında ilerlemen bu tarayıcıdan silinir ama hesabında saklanmaya devam eder. Ortak bilgisayarlarda ders sonunda çıkış yapmayı unutma.</p>' +
        '</form>' +
      '</section>' +
    '</div>';

  $('profileForm').onsubmit = async e => {
    e.preventDefault();
    const fullName = $('profName').value.trim();
    const msg = $('profMsg');
    if (!fullName) return;
    const { error } = await sb.from('profiles').update({ full_name: fullName }).eq('id', authState.user.id);
    if (error) { msg.textContent = trError(error); msg.className = 'feedback show bad'; }
    else {
      authState.profile.full_name = fullName;
      updateAuthUI();
      msg.textContent = 'Profil bilgilerin güncellendi.';
      msg.className = 'feedback show good';
    }
  };

  $('passForm').onsubmit = async e => {
    e.preventDefault();
    const pw = $('newPass').value;
    const msg = $('passMsg');
    const { error } = await sb.auth.updateUser({ password: pw });
    if (error) { msg.textContent = trError(error); msg.className = 'feedback show bad'; }
    else {
      $('newPass').value = '';
      msg.textContent = 'Parolan başarıyla güncellendi.';
      msg.className = 'feedback show good';
    }
  };

  if ($('goAdminFromAcc')) $('goAdminFromAcc').onclick = () => adminView('users');
  $('logoutBtn').onclick = async () => {
    await sb.auth.signOut();
    authState.user = null;
    authState.profile = null;
    clearLocalProgress();
    updateAuthUI();
    home();
  };
}

// =========================================================================
// YÖNETİM PANELİ (Yalnızca Admin rolü — RLS ile veritabanında korunur)
// =========================================================================
async function adminView(tab = authState.adminTab || 'users') {
  if (!isAdmin()) {
    if (!authState.user) openAuthModal('login');
    else home();
    return;
  }
  job++;
  clearInterval(blink);
  view = 'admin';
  authState.adminTab = tab;
  nav();
  closeMenu();
  $('crumb').textContent = 'LittleCode / Yönetim Paneli';

  $('content').innerHTML = '<section class="panel"><p class="muted">Yönetim paneli verileri PostgreSQL veritabanından yükleniyor...</p></section>';

  try {
    const [
      { data: users, error: uErr },
      { data: progress, error: pErr },
      { data: quizzes, error: qErr },
      { data: anns, error: aErr },
      { data: customLessons, error: cErr }
    ] = await Promise.all([
      sb.from('profiles').select('*').order('created_at', { ascending: false }),
      sb.from('lesson_progress').select('user_id,module_id,lesson_index,completed'),
      sb.from('quiz_results').select('user_id,module_id,question_index,is_correct'),
      sb.from('announcements').select('*').order('created_at', { ascending: false }),
      sb.from('custom_lessons').select('*').order('created_at', { ascending: false })
    ]);
    if (uErr || pErr || qErr || aErr || cErr) throw (uErr || pErr || qErr || aErr || cErr);

    const doneByUser = {};
    const doneByMod = {};
    let totalDone = 0;
    for (const r of (progress || [])) {
      if (!r.completed) continue;
      totalDone++;
      doneByUser[r.user_id] = (doneByUser[r.user_id] || 0) + 1;
      doneByMod[r.module_id] = (doneByMod[r.module_id] || 0) + 1;
    }
    const quizCorrectTotal = (quizzes || []).filter(q => q.is_correct).length;
    const adminCount = (users || []).filter(u => u.role === 'admin').length;

    let tabBody = '';
    if (tab === 'users') {
      tabBody =
        '<section class="panel">' +
          '<div class="admin-toolbar">' +
            '<h2>Kayıtlı Kullanıcılar (' + users.length + ')</h2>' +
            '<div class="admin-actions"><input id="adminUserSearch" type="search" placeholder="Ad veya e-posta ara..."><button type="button" class="secondary" id="exportUsersCsv">CSV İndir</button></div>' +
          '</div>' +
          '<div id="adminMsg" class="feedback" role="status"></div>' +
          '<div class="table-wrap"><table class="table" id="adminUsersTable">' +
            '<thead><tr><th>Ad Soyad</th><th>E-posta</th><th>Rol</th><th>XP</th><th>Tamamlanan Ders</th><th>Durum</th><th>Kayıt Tarihi</th><th>İşlemler</th></tr></thead>' +
            '<tbody>' +
              users.map(u => {
                const self = u.id === authState.user.id;
                const d = new Date(u.created_at).toLocaleDateString('tr-TR');
                return '<tr data-search="' + esc((u.full_name + ' ' + u.email).toLowerCase()) + '">' +
                  '<td><strong>' + esc(u.full_name || '—') + '</strong>' + (self ? ' <small class="muted">(Sen)</small>' : '') + '</td>' +
                  '<td>' + esc(u.email) + '</td>' +
                  '<td><span class="role-badge ' + (u.role === 'admin' ? 'admin' : 'student') + '">' + (u.role === 'admin' ? 'Yönetici' : 'Öğrenci') + '</span></td>' +
                  '<td><strong>' + u.xp + '</strong> XP</td>' +
                  '<td>' + (doneByUser[u.id] || 0) + '</td>' +
                  '<td><span class="status-dot ' + (u.is_active ? 'on' : 'off') + '">' + (u.is_active ? 'Aktif' : 'Pasif') + '</span></td>' +
                  '<td>' + d + '</td>' +
                  '<td class="row-actions">' +
                    (self
                      ? '<small class="muted">Ana yönetici</small>'
                      : '<button type="button" class="secondary sm" data-toggle-role="' + u.id + '" data-cur-role="' + u.role + '">' + (u.role === 'admin' ? 'Öğrenci Yap' : 'Admin Yap') + '</button> ' +
                        '<button type="button" class="secondary sm" data-toggle-active="' + u.id + '" data-cur-active="' + u.is_active + '">' + (u.is_active ? 'Pasifleştir' : 'Aktifleştir') + '</button>'
                    ) +
                  '</td></tr>';
              }).join('') +
            '</tbody></table></div>' +
        '</section>';
    } else if (tab === 'analytics') {
      const topUsers = [...users].sort((a, b) => b.xp - a.xp).slice(0, 10);
      tabBody =
        '<div class="account-grid">' +
          '<section class="panel"><h2>Liderlik Tablosu (En Yüksek XP)</h2>' +
            '<div class="table-wrap"><table class="table"><thead><tr><th>#</th><th>Öğrenci</th><th>Ders</th><th>XP</th></tr></thead><tbody>' +
            topUsers.map((u, i) => '<tr><td>' + (i + 1) + '</td><td>' + esc(u.full_name || u.email) + '</td><td>' + (doneByUser[u.id] || 0) + '</td><td><strong>' + u.xp + ' XP</strong></td></tr>').join('') +
            '</tbody></table></div>' +
          '</section>' +
          '<section class="panel"><h2>Atölye Bazlı Tamamlanma</h2>' +
            '<div class="table-wrap"><table class="table"><thead><tr><th>Atölye</th><th>Toplam Ders</th><th>Tamamlanan Görev</th></tr></thead><tbody>' +
            modules.map(mod => '<tr><td>' + esc(mod.name) + '</td><td>' + mod.lessons.length + '</td><td><strong>' + (doneByMod[mod.id] || 0) + '</strong></td></tr>').join('') +
            '</tbody></table></div>' +
          '</section>' +
        '</div>';
    } else if (tab === 'announcements') {
      tabBody =
        '<div class="account-grid">' +
          '<section class="panel"><h2>Yeni Duyuru Yayınla</h2>' +
            '<form id="annForm" class="auth-form">' +
              '<div class="field"><label for="annTitle">Başlık</label><input id="annTitle" type="text" placeholder="Örn. Yeni Python Örnekleri Eklendi" required></div>' +
              '<div class="field"><label for="annBody">Duyuru Metni</label><textarea id="annBody" rows="3" placeholder="Öğrencilere gösterilecek açıklama..." required></textarea></div>' +
              '<div class="field"><label for="annLevel">Görünüm Türü</label><select id="annLevel"><option value="info">Bilgi (Mavi)</option><option value="success">Başarı (Yeşil)</option><option value="warning">Uyarı (Sarı)</option></select></div>' +
              '<div id="annMsg" class="feedback" role="status"></div>' +
              '<button type="submit" class="primary">Duyuruyu Yayınla</button>' +
            '</form>' +
          '</section>' +
          '<section class="panel"><h2>Mevcut Duyurular (' + anns.length + ')</h2>' +
            (anns.length
              ? '<div class="admin-list">' + anns.map(a =>
                  '<div class="admin-item"><div><strong>' + esc(a.title) + '</strong> <span class="role-badge ' + (a.is_published ? 'admin' : 'student') + '">' + (a.is_published ? 'Yayında' : 'Gizli') + '</span><p>' + esc(a.body) + '</p></div>' +
                  '<div class="row-actions"><button type="button" class="secondary sm" data-ann-toggle="' + a.id + '" data-pub="' + a.is_published + '">' + (a.is_published ? 'Gizle' : 'Yayınla') + '</button> <button type="button" class="secondary sm danger-btn" data-ann-del="' + a.id + '">Sil</button></div></div>'
                ).join('') + '</div>'
              : '<p class="muted">Henüz duyuru yok.</p>') +
          '</section>' +
        '</div>';
    } else if (tab === 'lessons') {
      tabBody =
        '<div class="account-grid">' +
          '<section class="panel"><h2>Yeni Etkileşimli Ders Ekle</h2>' +
            '<form id="customLessonForm" class="auth-form">' +
              '<div class="field"><label for="clMod">Atölye</label><select id="clMod">' + modules.map(mod => '<option value="' + mod.id + '">' + esc(mod.name) + '</option>').join('') + '</select></div>' +
              '<div class="field"><label for="clTitle">Ders Başlığı</label><input id="clTitle" type="text" placeholder="Örn. Sözlükler (Dictionary)" required></div>' +
              '<div class="field"><label for="clTheory">Konu Anlatımı</label><textarea id="clTheory" rows="3" placeholder="Konunun ayrıntılı açıklaması..." required></textarea></div>' +
              '<div class="field"><label for="clTip">İpucu / Dikkat</label><input id="clTip" type="text" placeholder="Öğrenciler için pratik ipucu"></div>' +
              '<div class="field"><label for="clExCode">Örnek Kod</label><textarea id="clExCode" rows="3" placeholder="print(&quot;Merhaba&quot;)"></textarea></div>' +
              '<div class="field"><label for="clTask">Öğrenci Görevi</label><input id="clTask" type="text" placeholder="Öğrenciden istenen görev..." required></div>' +
              '<div class="field"><label for="clStarter">Başlangıç Kodu</label><textarea id="clStarter" rows="2"></textarea></div>' +
              '<div class="field"><label for="clSolution">Örnek Çözüm</label><textarea id="clSolution" rows="2"></textarea></div>' +
              '<div class="field"><label for="clExpect">Beklenen Çıktı (opsiyonel)</label><input id="clExpect" type="text" placeholder="Örn. Merhaba LittleCode"></div>' +
              '<div id="clMsg" class="feedback" role="status"></div>' +
              '<button type="submit" class="primary">Dersi Veritabanına Kaydet ve Yayınla</button>' +
            '</form>' +
          '</section>' +
          '<section class="panel"><h2>Veritabanındaki Ek Dersler (' + customLessons.length + ')</h2>' +
            (customLessons.length
              ? '<div class="admin-list">' + customLessons.map(cl =>
                  '<div class="admin-item"><div><strong>' + esc(cl.title) + '</strong> <small class="muted">(' + esc(cl.module_id.toUpperCase()) + ')</small> <span class="role-badge ' + (cl.is_published ? 'admin' : 'student') + '">' + (cl.is_published ? 'Yayında' : 'Taslak') + '</span><p>' + esc(cl.task) + '</p></div>' +
                  '<div class="row-actions"><button type="button" class="secondary sm" data-cl-toggle="' + cl.id + '" data-pub="' + cl.is_published + '">' + (cl.is_published ? 'Gizle' : 'Yayınla') + '</button> <button type="button" class="secondary sm danger-btn" data-cl-del="' + cl.id + '">Sil</button></div></div>'
                ).join('') + '</div>'
              : '<p class="muted">Henüz yönetim panelinden eklenmiş özel ders yok. Soldaki formdan saniyeler içinde yeni ders ekleyebilirsin.</p>') +
          '</section>' +
        '</div>';
    }

    $('content').innerHTML =
      '<section class="hero home-hero"><div>' +
        '<div class="eyebrow">LittleCode Yönetim Paneli • Supabase PostgreSQL</div>' +
        '<h1>Yönetim ve Kontrol Merkezi</h1>' +
        '<p>Kayıtlı kullanıcıları yönet, öğrenci ilerlemelerini izle, duyuru yayınla ve yeni etkileşimli dersler ekle. Tüm işlemler veritabanı RLS kurallarıyla korunur.</p>' +
      '</div><div class="progress-wrap"><b>' + users.length + ' Üye</b><small>' + adminCount + ' yönetici • ' + totalDone + ' tamamlanan görev</small></div></section>' +

      '<section class="kpi-grid">' +
        '<div class="kpi-card"><span>Toplam Kullanıcı</span><b>' + users.length + '</b></div>' +
        '<div class="kpi-card"><span>Tamamlanan Görev</span><b>' + totalDone + '</b></div>' +
        '<div class="kpi-card"><span>Doğru Test Yanıtı</span><b>' + quizCorrectTotal + '</b></div>' +
        '<div class="kpi-card"><span>Yayındaki Duyuru</span><b>' + anns.filter(a => a.is_published).length + '</b></div>' +
        '<div class="kpi-card"><span>Özel Ek Ders</span><b>' + customLessons.length + '</b></div>' +
      '</section>' +

      '<div class="lesson-tabs">' +
        '<button type="button" class="lesson-tab ' + (tab === 'users' ? 'active' : '') + '" data-admtab="users">👥 Kullanıcılar &amp; Roller</button>' +
        '<button type="button" class="lesson-tab ' + (tab === 'analytics' ? 'active' : '') + '" data-admtab="analytics">📊 İlerleme &amp; Liderlik</button>' +
        '<button type="button" class="lesson-tab ' + (tab === 'announcements' ? 'active' : '') + '" data-admtab="announcements">📢 Duyuru Yönetimi</button>' +
        '<button type="button" class="lesson-tab ' + (tab === 'lessons' ? 'active' : '') + '" data-admtab="lessons">📚 Ders Ekle / Yönet</button>' +
      '</div>' + tabBody;

    document.querySelectorAll('[data-admtab]').forEach(btn => {
      btn.onclick = () => adminView(btn.dataset.admtab);
    });

    // Users tab handlers
    if (tab === 'users') {
      $('adminUserSearch').oninput = e => {
        const q = e.target.value.trim().toLowerCase();
        document.querySelectorAll('#adminUsersTable tbody tr').forEach(tr => {
          tr.style.display = !q || tr.dataset.search.includes(q) ? '' : 'none';
        });
      };
      $('exportUsersCsv').onclick = () => {
        const csv = 'Ad Soyad;E-posta;Rol;XP;Tamamlanan Ders;Durum;Kayit Tarihi\n' +
          users.map(u => [u.full_name, u.email, u.role, u.xp, doneByUser[u.id] || 0, u.is_active ? 'Aktif' : 'Pasif', u.created_at].join(';')).join('\n');
        const link = document.createElement('a');
        link.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' }));
        link.download = 'littlecode-kullanicilar.csv';
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 1000);
      };
      document.querySelectorAll('[data-toggle-role]').forEach(btn => {
        btn.onclick = async () => {
          const nextRole = btn.dataset.curRole === 'admin' ? 'student' : 'admin';
          const { error } = await sb.from('profiles').update({ role: nextRole }).eq('id', btn.dataset.toggleRole);
          if (error) { $('adminMsg').textContent = trError(error); $('adminMsg').className = 'feedback show bad'; }
          else adminView('users');
        };
      });
      document.querySelectorAll('[data-toggle-active]').forEach(btn => {
        btn.onclick = async () => {
          const nextActive = btn.dataset.curActive !== 'true';
          const { error } = await sb.from('profiles').update({ is_active: nextActive }).eq('id', btn.dataset.toggleActive);
          if (error) { $('adminMsg').textContent = trError(error); $('adminMsg').className = 'feedback show bad'; }
          else adminView('users');
        };
      });
    }

    // Announcements tab handlers
    if (tab === 'announcements') {
      $('annForm').onsubmit = async e => {
        e.preventDefault();
        const { error } = await sb.from('announcements').insert({
          title: $('annTitle').value.trim(),
          body: $('annBody').value.trim(),
          level: $('annLevel').value,
          is_published: true,
          created_by: authState.user.id
        });
        if (error) { $('annMsg').textContent = trError(error); $('annMsg').className = 'feedback show bad'; }
        else { await loadPublicCloudContent(); adminView('announcements'); }
      };
      document.querySelectorAll('[data-ann-toggle]').forEach(btn => {
        btn.onclick = async () => {
          await sb.from('announcements').update({ is_published: btn.dataset.pub !== 'true' }).eq('id', Number(btn.dataset.annToggle));
          await loadPublicCloudContent();
          adminView('announcements');
        };
      });
      document.querySelectorAll('[data-ann-del]').forEach(btn => {
        btn.onclick = async () => {
          await sb.from('announcements').delete().eq('id', Number(btn.dataset.annDel));
          await loadPublicCloudContent();
          adminView('announcements');
        };
      });
    }

    // Custom lessons tab handlers
    if (tab === 'lessons') {
      $('customLessonForm').onsubmit = async e => {
        e.preventDefault();
        const { error } = await sb.from('custom_lessons').insert({
          module_id: $('clMod').value,
          title: $('clTitle').value.trim(),
          theory: $('clTheory').value.trim(),
          tip: $('clTip').value.trim(),
          example_code: $('clExCode').value,
          example_result: $('clExpect').value.trim(),
          task: $('clTask').value.trim(),
          starter: $('clStarter').value,
          solution: $('clSolution').value,
          expected_output: $('clExpect').value.trim(),
          is_published: true,
          created_by: authState.user.id
        });
        if (error) { $('clMsg').textContent = trError(error); $('clMsg').className = 'feedback show bad'; }
        else { await loadPublicCloudContent(); adminView('lessons'); }
      };
      document.querySelectorAll('[data-cl-toggle]').forEach(btn => {
        btn.onclick = async () => {
          await sb.from('custom_lessons').update({ is_published: btn.dataset.pub !== 'true' }).eq('id', Number(btn.dataset.clToggle));
          await loadPublicCloudContent();
          adminView('lessons');
        };
      });
      document.querySelectorAll('[data-cl-del]').forEach(btn => {
        btn.onclick = async () => {
          await sb.from('custom_lessons').delete().eq('id', Number(btn.dataset.clDel));
          await loadPublicCloudContent();
          adminView('lessons');
        };
      });
    }
  } catch (e) {
    $('content').innerHTML = '<section class="panel"><h2>Yönetim Paneli Hatası</h2><p class="muted">' + esc(trError(e)) + '</p></section>';
  }
}

// Auth olay dinleyicisi ve başlatma
function initAuthAndCloud() {
  if ($('authClose')) $('authClose').onclick = closeAuthModal;
  if ($('authModal')) $('authModal').onclick = e => { if (e.target === $('authModal')) closeAuthModal(); };
  document.querySelectorAll('[data-auth-tab]').forEach(btn => {
    btn.onclick = () => openAuthModal(btn.dataset.authTab);
  });
  if ($('accountNavBtn')) $('accountNavBtn').onclick = () => { closeMenu(); authState.user ? accountView() : openAuthModal('login'); };
  if ($('adminBtn')) $('adminBtn').onclick = () => adminView('users');
  if ($('topAdminBtn')) $('topAdminBtn').onclick = () => adminView('users');

  if ($('authForm')) {
    $('authForm').onsubmit = async e => {
      e.preventDefault();
      if (!sb) { showAuthMsg('Bulut servisi yüklenemedi. İnternet bağlantını kontrol et.', 'bad'); return; }
      const email = $('authEmail').value.trim();
      const password = $('authPassword').value;
      const fullName = $('authName').value.trim();
      const btn = $('authSubmit');
      btn.disabled = true;

      try {
        if (authMode === 'login') {
          const { data, error } = await sb.auth.signInWithPassword({ email, password });
          if (error) throw error;
          authState.user = data.user;
          closeAuthModal();
          await syncFromCloud();
        } else if (authMode === 'signup') {
          if (!fullName) throw new Error('Lütfen adını ve soyadını yaz.');
          const { data, error } = await sb.auth.signUp({
            email,
            password,
            options: {
              data: { full_name: fullName },
              emailRedirectTo: window.location.origin + '/'
            }
          });
          if (error) throw error;
          if (data.session) {
            authState.user = data.user;
            closeAuthModal();
            await syncFromCloud();
          } else {
            showAuthMsg('Kayıt oluşturuldu! E-posta kutuna gelen doğrulama bağlantısına tıkladıktan sonra giriş yapabilirsin.', 'good');
          }
        } else if (authMode === 'reset') {
          const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + '/' });
          if (error) throw error;
          showAuthMsg('Şifre sıfırlama bağlantısı e-posta adresine gönderildi.', 'good');
        }
      } catch (err) {
        showAuthMsg(trError(err), 'bad');
      } finally {
        btn.disabled = false;
      }
    };
  }

  updateAuthUI();
  loadPublicCloudContent();

  if (!sb) return;

  sb.auth.getSession().then(async ({ data }) => {
    authState.ready = true;
    if (data?.session?.user) {
      authState.user = data.session.user;
      await syncFromCloud();
    } else {
      updateAuthUI();
    }
  });

  sb.auth.onAuthStateChange((event, session) => {
    if (event === 'SIGNED_OUT') {
      const wasSignedIn = Boolean(authState.user);
      authState.user = null;
      authState.profile = null;
      if (wasSignedIn) { clearLocalProgress(); if (view !== 'home') home(); }
      updateAuthUI();
    } else if (event === 'PASSWORD_RECOVERY' && session?.user) {
      authState.user = session.user;
      syncFromCloud().then(() => accountView());
    } else if (event === 'SIGNED_IN' && session?.user && (!authState.user || authState.user.id !== session.user.id)) {
      authState.user = session.user;
      syncFromCloud();
    }
  });
}
