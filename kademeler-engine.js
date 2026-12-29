// LittleCode — Yaş Kademeleri Etkileşimli Motoru (4 Kademe, 48 Ders, 12 Güvenli Mekanik — eval YOK)
(function () {
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

  const STORE_KEY = 'littlecode-kademeler-v1';
  let store = { done: {}, last: null };
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
    if (raw && typeof raw === 'object') store = { ...store, ...raw };
  } catch {}
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch {}
    const totalDone = Object.values(store.done).filter(Boolean).length;
    if ($('kDoneTotal')) $('kDoneTotal').textContent = totalDone;
  }

  // Tema senkronizasyonu
  function getTheme() {
    try {
      const m = JSON.parse(localStorage.getItem('littlecode-v2') || '{}') || {};
      if (m.theme === 'dark' || m.theme === 'light') return m.theme;
    } catch {}
    return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    const b = $('kThemeBtn');
    if (b) {
      b.innerHTML = t === 'dark' ? '☀ <span>Açık tema</span>' : '☾ <span>Koyu tema</span>';
      b.setAttribute('aria-pressed', String(t === 'dark'));
    }
  }
  applyTheme(getTheme());
  if ($('kThemeBtn')) $('kThemeBtn').onclick = () => {
    const next = getTheme() === 'dark' ? 'light' : 'dark';
    try {
      const m = JSON.parse(localStorage.getItem('littlecode-v2') || '{}') || {};
      m.theme = next;
      localStorage.setItem('littlecode-v2', JSON.stringify(m));
    } catch {}
    applyTheme(next);
  };
  let boardOn = false;
  if ($('kBoardBtn')) $('kBoardBtn').onclick = () => {
    boardOn = !boardOn;
    document.body.classList.toggle('board-active', boardOn);
    $('kBoardBtn').innerHTML = boardOn ? '▣ <span>Normal görünüm</span>' : '▣ <span>Akıllı tahta</span>';
  };

  const TIERS = Array.isArray(window.KADEMELER) ? window.KADEMELER : [];
  const lKey = (tid, slug) => tid + '/' + slug;
  const tierDoneCount = t => t.lessons.filter(l => store.done[lKey(t.id, l.slug)]).length;
  const nextLessonOf = t => t.lessons.find(l => !store.done[lKey(t.id, l.slug)]) || t.lessons[0];

  function openDrawer() {
    $('kDrawer').classList.add('open');
    $('kBackdrop').classList.add('open');
    document.body.classList.add('drawer-open');
    $('kMenu')?.setAttribute('aria-expanded', 'true');
  }
  function closeDrawer(focusBtn) {
    $('kDrawer').classList.remove('open');
    $('kBackdrop').classList.remove('open');
    document.body.classList.remove('drawer-open');
    $('kMenu')?.setAttribute('aria-expanded', 'false');
    if (focusBtn) $('kMenu')?.focus();
  }
  function renderDrawerLinks() {
    $('kSideLinks').innerHTML = TIERS.map(t => {
      const d = tierDoneCount(t);
      return '<a class="nav-item" href="#/' + esc(t.id) + '" style="--c:' + t.color + '">' +
        '<span class="module-icon" style="background:' + t.bg + ';font-size:18px" aria-hidden="true">' + t.icon + '</span>' +
        '<span class="nav-item-main"><span class="nav-item-name">' + esc(t.title) + '</span><small style="font-size:11.5px;color:var(--muted)">' + esc(t.age) + '</small></span>' +
        '<span class="count">' + d + '/' + t.lessons.length + '</span></a>';
    }).join('');
    $('kSideLinks').querySelectorAll('a').forEach(a => a.onclick = () => closeDrawer(false));
  }

  // ==================== GÜVENLİ MİNİ PYTHON YORUMLAYICISI (eval YOK) ====================
  function runMiniPython(code) {
    const vars = Object.create(null);
    const out = [];
    let steps = 0;
    const lines = code.split('\n').map(s => ({ n: s.match(/^ */)[0].length, t: s.trim() })).filter(x => x.t && !x.t.startsWith('#'));

    function evalExpr(str) {
      const toks = str.match(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\d+(?:\.\d+)?|[A-Za-z_]\w*|==|!=|>=|<=|[+\-*/%()<>]/g) || [];
      let k = 0;
      const peek = () => toks[k];
      const eat = tok => { if (tok && toks[k] !== tok) throw Error('Beklenen: ' + tok); return toks[k++]; };
      function atom() {
        const t = eat();
        if (t === undefined) throw Error('Eksik ifade');
        if (t === '(') { const v = cmp(); eat(')'); return v; }
        if (t === '-') return -atom();
        if (/^['"]/.test(t)) return t.slice(1, -1);
        if (/^\d/.test(t)) return Number(t);
        if (t === 'True') return true;
        if (t === 'False') return false;
        if (t in vars) return vars[t];
        throw Error('Tanımsız değişken: ' + t);
      }
      function term() {
        let v = atom();
        while (['*', '/', '%'].includes(peek())) {
          const op = eat(), r = atom();
          if (op !== '*' && r === 0) throw Error('Sıfıra bölme hatası');
          v = op === '*' ? v * r : op === '/' ? v / r : v % r;
        }
        return v;
      }
      function add() {
        let v = term();
        while (['+', '-'].includes(peek())) {
          const op = eat(), r = term();
          v = op === '+' ? v + r : v - r;
        }
        return v;
      }
      function cmp() {
        let v = add();
        const op = peek();
        if (['==', '!=', '>=', '<=', '>', '<'].includes(op)) {
          eat(); const r = add();
          return op === '==' ? v === r : op === '!=' ? v !== r : op === '>=' ? v >= r : op === '<=' ? v <= r : op === '>' ? v > r : v < r;
        }
        return v;
      }
      const res = cmp();
      if (k !== toks.length) throw Error('Desteklenmeyen ifade: ' + str);
      return res;
    }

    function endOf(i) { let j = i + 1; while (j < lines.length && lines[j].n > lines[i].n) j++; return j; }
    function block(start, stop) {
      for (let i = start; i < stop; i++) {
        if (++steps > 600) throw Error('Döngü sınırı aşıldı');
        const t = lines[i].t; let r;
        if ((r = t.match(/^print\((.*)\)$/))) {
          const parts = []; let cur = '', q = null, d = 0;
          for (const ch of r[1]) {
            if (q) { cur += ch; if (ch === q) q = null; }
            else if (ch === '"' || ch === "'") { q = ch; cur += ch; }
            else if (ch === '(') { d++; cur += ch; }
            else if (ch === ')') { d--; cur += ch; }
            else if (ch === ',' && d === 0) { parts.push(cur.trim()); cur = ''; }
            else cur += ch;
          }
          if (cur.trim()) parts.push(cur.trim());
          out.push(parts.map(p => String(evalExpr(p))).join(' '));
        } else if ((r = t.match(/^if\s+(.+):$/))) {
          const j = endOf(i);
          const hasElse = j < stop && lines[j].n === lines[i].n && lines[j].t === 'else:';
          if (evalExpr(r[1])) block(i + 1, j);
          else if (hasElse) block(j + 1, endOf(j));
          i = (hasElse ? endOf(j) : j) - 1;
        } else if ((r = t.match(/^for\s+(\w+)\s+in\s+range\((.+)\):$/))) {
          const args = r[2].split(',').map(x => evalExpr(x.trim()));
          const a = args.length === 1 ? 0 : args[0], b = args.length === 1 ? args[0] : args[1];
          if (!Number.isInteger(a) || !Number.isInteger(b) || b - a > 300) throw Error('Geçersiz range aralığı');
          const j = endOf(i);
          for (let n = a; n < b; n++) { vars[r[1]] = n; block(i + 1, j); }
          i = j - 1;
        } else if ((r = t.match(/^(\w+)\s*=\s*(.+)$/))) {
          vars[r[1]] = evalExpr(r[2]);
        } else {
          throw Error('Desteklenmeyen satır: ' + t);
        }
      }
    }
    block(0, lines.length);
    return out.join('\n');
  }

  function renderHtmlSandbox(el, code) {
    const f = document.createElement('iframe');
    f.setAttribute('sandbox', '');
    f.setAttribute('title', 'HTML Önizleme');
    f.style.cssText = 'width:100%;height:190px;border:0;background:#fff;border-radius:10px';
    f.srcdoc = '<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src data:; form-action \'none\'; base-uri \'none\'"><style>body{font:15px/1.55 system-ui,sans-serif;padding:12px;margin:0;color:#142533;background:#fff}button{padding:7px 14px;border-radius:8px;border:0;background:#087f70;color:#fff;font-weight:700}input{padding:6px 10px;border:1px solid #cbd5e1;border-radius:7px;margin-top:4px}</style></head><body>' + String(code || '') + '</body></html>';
    el.replaceChildren(f);
  }

  // ==================== 1. ANA KADEMELER HUB (#/) ====================
  function renderWorldHub() {
    closeDrawer(false);
    document.title = 'Kademeler — LittleCode Öğrenme Dünyası';
    renderDrawerLinks();
    $('kContent').innerHTML =
      '<section class="k-world-hero">' +
        '<h1>LittleCode öğrenme dünyası</h1>' +
        '<p>Okul öncesinden liseye, kendi hızında bilişim öğren.</p>' +
      '</section>' +
      '<div class="k-sec-head">' +
        '<div><h2>Yaşına uygun öğrenme yolunu seç</h2><p>Oyunla başla, kendi projelerini geliştir.</p></div>' +
        '<a class="secondary k-btn" href="index.html">← Tüm kodlama atölyeleri</a>' +
      '</div>' +
      '<div class="k-grid">' +
        TIERS.map(t => {
          const d = tierDoneCount(t), pct = Math.round((d / t.lessons.length) * 100);
          return '<a class="k-card" href="#/' + esc(t.id) + '" style="--tc:' + t.color + ';--tbg:' + t.bg + '">' +
            '<span class="k-ico" aria-hidden="true">' + t.icon + '</span>' +
            '<span class="k-age">' + esc(t.age) + '</span>' +
            '<h3>' + esc(t.title) + '</h3>' +
            '<p>' + esc(t.desc) + '</p>' +
            '<div class="k-card-foot"><span>' + d + ' / ' + t.lessons.length + ' ders</span><span class="k-card-cta">Keşfet →</span></div>' +
            '<div class="k-bar"><span style="width:' + pct + '%"></span></div>' +
          '</a>';
        }).join('') +
      '</div>' +
      '<p class="k-disclaimer">Yaş aralıkları öneri niteliğindedir; etkinlikler bağımsız LittleCode öğrenme içeriğidir, resmî müfredat listesi değildir.</p>';
  }

  // ==================== 2. KADEME ALT HUB (#/<tier>) ====================
  function renderTierHub(tier, activeGroup = 'all') {
    closeDrawer(false);
    document.title = tier.title + ' • Kademeler — LittleCode';
    renderDrawerLinks();
    const groups = [...new Set(tier.lessons.map(l => l.group))];
    const doneAll = tierDoneCount(tier);
    const nextL = nextLessonOf(tier);
    const visibleGroups = activeGroup === 'all' ? groups : groups.filter(g => g === activeGroup);

    $('kContent').innerHTML =
      '<div style="--tc:' + tier.color + ';--tbg:' + tier.bg + '">' +
        '<section class="k-tier-hero">' +
          '<div>' +
            '<a class="k-crumb-link" href="#/">← Tüm kademeler</a>' +
            '<h1>' + esc(tier.title) + '</h1>' +
            '<p>' + esc(tier.age) + ' • ' + esc(tier.desc) + '</p>' +
            '<span class="k-tier-stat">✓ ' + doneAll + ' / ' + tier.lessons.length + ' ders tamamlandı</span>' +
          '</div>' +
          '<div class="k-tier-emoji" aria-hidden="true">' + tier.icon + '</div>' +
        '</section>' +

        '<section class="k-filter-panel">' +
          '<div class="k-filter-top">' +
            '<div><h2>Sınıf / yaş düzeyi seç</h2><small>Her düzeyde konu anlatımı ve uygulamalı etkinlikler var.</small></div>' +
            '<a class="primary k-btn" href="#/' + esc(tier.id) + '/' + esc(nextL.slug) + '">Öğrenmeye devam et →</a>' +
          '</div>' +
          '<div class="k-pills">' +
            '<button type="button" class="k-pill' + (activeGroup === 'all' ? ' active' : '') + '" data-kgrp="all">Tüm dersler <span class="k-pcnt">' + doneAll + '/' + tier.lessons.length + '</span></button>' +
            groups.map(g => {
              const gl = tier.lessons.filter(x => x.group === g);
              const gd = gl.filter(x => store.done[lKey(tier.id, x.slug)]).length;
              return '<button type="button" class="k-pill' + (activeGroup === g ? ' active' : '') + '" data-kgrp="' + esc(g) + '">' + esc(g) + ' <span class="k-pcnt">' + gd + '/' + gl.length + '</span></button>';
            }).join('') +
          '</div>' +
        '</section>' +

        visibleGroups.map(g => {
          const gl = tier.lessons.filter(x => x.group === g);
          const gd = gl.filter(x => store.done[lKey(tier.id, x.slug)]).length;
          return '<section class="k-group">' +
            '<div class="k-group-head"><h3>' + esc(g) + '</h3><span>' + gd + ' / ' + gl.length + ' tamamlandı</span></div>' +
            '<div class="k-lesson-grid">' +
              gl.map(l => {
                const isDone = Boolean(store.done[lKey(tier.id, l.slug)]);
                const isNext = l.slug === nextL.slug && !isDone;
                return '<a class="k-lesson-card' + (isDone ? ' done' : '') + (isNext ? ' next' : '') + '" href="#/' + esc(tier.id) + '/' + esc(l.slug) + '">' +
                  '<span class="k-l-ico" aria-hidden="true">' + l.icon + '</span>' +
                  '<div class="k-l-body"><h4>' + esc(l.title) + '</h4><p>' + esc(l.summary) + '</p></div>' +
                  '<span class="k-l-go">' + (isDone ? '✓ Tekrar' : 'Başla →') + '</span>' +
                '</a>';
              }).join('') +
            '</div>' +
          '</section>';
        }).join('') +

        ((tier.id === 'okul-oncesi' || tier.id === 'ilkokul') ? '<div id="kBlockGameHost"></div>' : '') +

        '<details class="k-notes">' +
          '<summary><span>👩‍🏫 Öğretmen ve veli için uygulama önerileri</span><span aria-hidden="true">▾</span></summary>' +
          '<div class="k-notes-body"><ul>' + tier.guide.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' +
          '<p>Yaş aralıkları öneri niteliğindedir; etkinlikler bağımsız LittleCode öğrenme yoludur ve ilerleme yalnızca bu tarayıcıda saklanır.</p></div>' +
        '</details>' +

        (tier.further
          ? '<section class="k-further"><div><h3 style="margin:0 0 4px">Daha ileri öğren</h3><small style="color:var(--muted)">Gerçek projeler, MEB meslek dersleri ve devre simülasyonlarıyla devam et.</small></div>' +
            '<div class="k-further-links">' +
              '<a class="secondary k-btn" href="index.html">Kodlama kataloğu (136 ders)</a>' +
              '<a class="secondary k-btn" href="mesleki-dersler.html">Mesleki dersler (414 kazanım)</a>' +
              '<a class="primary k-btn" href="circuit-lab/index.html">⚡ Circuit Lab 4.0</a>' +
            '</div></section>'
          : '') +
      '</div>';

    document.querySelectorAll('[data-kgrp]').forEach(b => {
      b.onclick = () => renderTierHub(tier, b.dataset.kgrp);
    });
    const bgHost = document.getElementById('kBlockGameHost');
    if (bgHost && window.LCV40Labs) window.LCV40Labs.renderBlockCodingGame(bgHost);
  }

  // ==================== 3. ETKİNLİK ÇALIŞMA EKRANI (#/<tier>/<slug>) ====================
  function renderLesson(tier, lesson) {
    closeDrawer(false);
    renderDrawerLinks();
    const idx = tier.lessons.indexOf(lesson);
    const key = lKey(tier.id, lesson.slug);
    store.last = { t: tier.id, s: lesson.slug };
    save();
    document.title = lesson.title + ' • ' + tier.title + ' — LittleCode';

    const doneAll = tierDoneCount(tier);
    const pct = Math.round((doneAll / tier.lessons.length) * 100);
    const prevL = idx > 0 ? tier.lessons[idx - 1] : null;
    const nextL = idx < tier.lessons.length - 1 ? tier.lessons[idx + 1] : null;

    // Gruplanmış sol dikey öğrenme yolu
    let prevGrp = '';
    const pathItemsHtml = tier.lessons.map((x, i) => {
      let head = '';
      if (x.group !== prevGrp) { head = '<div class="k-path-grp">' + esc(x.group) + '</div>'; prevGrp = x.group; }
      const isDone = Boolean(store.done[lKey(tier.id, x.slug)]);
      const isCur = x.slug === lesson.slug;
      return head + '<a class="k-path-item' + (isCur ? ' active' : '') + (isDone ? ' done' : '') + '" href="#/' + esc(tier.id) + '/' + esc(x.slug) + '"' + (isCur ? ' aria-current="step"' : '') + '>' +
        '<span class="k-pnum">' + (i + 1) + '</span><span>' + esc(x.title) + '</span><span>' + (isDone ? '✓' : isCur ? '●' : '○') + '</span></a>';
    }).join('');

    $('kContent').innerHTML =
      '<div class="k-study-layout" style="--tc:' + tier.color + ';--tbg:' + tier.bg + '">' +
        '<aside class="k-path-side" aria-label="Öğrenme yolum">' +
          '<a class="k-path-head" href="#/' + esc(tier.id) + '" style="text-decoration:none">' +
            '<span class="k-ico" aria-hidden="true">' + tier.icon + '</span>' +
            '<div><small>Öğrenme yolum</small><b>' + esc(tier.title) + '</b></div>' +
          '</a>' +
          '<div class="k-path-prog"><span id="kSideCnt">' + doneAll + ' / ' + tier.lessons.length + ' tamamlandı</span><div class="k-bar"><span id="kSideBar" style="width:' + pct + '%"></span></div></div>' +
          '<div class="k-path-list">' + pathItemsHtml + '</div>' +
        '</aside>' +

        '<div class="k-study-main">' +
          '<section class="k-tier-hero">' +
            '<div>' +
              '<a class="k-crumb-link" href="#/' + esc(tier.id) + '">' + esc(tier.title) + ' / ' + esc(lesson.group) + ' / Ders ' + (idx + 1) + '</a>' +
              '<h1>' + esc(lesson.title) + '</h1>' +
              '<p>' + fmt(lesson.concept) + '</p>' +
            '</div>' +
            '<div class="k-tier-emoji" aria-hidden="true">' + lesson.icon + '</div>' +
          '</section>' +

          '<section class="k-act-card">' +
            '<h2 class="k-act-title">✨ Haydi deneyelim!</h2>' +
            '<p class="k-act-prompt">' + fmt(lesson.prompt) + '</p>' +
            '<div id="kStage"></div>' +
            '<div id="kFb" class="feedback" role="status"></div>' +
          '</section>' +

          '<div class="bottom">' +
            '<a class="secondary k-btn" href="#/' + esc(tier.id) + (prevL ? '/' + esc(prevL.slug) : '') + '">' + (prevL ? '← Önceki ders' : '← Derslere dön') + '</a>' +
            '<a class="primary k-btn" href="#/' + esc(tier.id) + (nextL ? '/' + esc(nextL.slug) : '') + '">' + (nextL ? 'Sonraki ders →' : 'Öğrenme yoluna dön →') + '</a>' +
          '</div>' +
        '</div>' +
      '</div>';

    function markDone(msg) {
      store.done[key] = true;
      save();
      const d = tierDoneCount(tier);
      if ($('kSideCnt')) $('kSideCnt').textContent = d + ' / ' + tier.lessons.length + ' tamamlandı';
      if ($('kSideBar')) $('kSideBar').style.width = Math.round((d / tier.lessons.length) * 100) + '%';
      const activeEl = document.querySelector('.k-path-item.active');
      if (activeEl) { activeEl.classList.add('done'); activeEl.lastElementChild.textContent = '✓'; }
      const fb = $('kFb');
      fb.textContent = '🎉 ' + msg;
      fb.className = 'feedback show good';
    }
    function showBad(msg) {
      const fb = $('kFb');
      fb.textContent = '💡 ' + msg;
      fb.className = 'feedback show bad';
    }
    function clearFb() { $('kFb').className = 'feedback'; }

    mountActivity($('kStage'), lesson, markDone, showBad, clearFb);
  }

  // ==================== 12 ETKİLEŞİMLİ MEKANİK ====================
  function mountActivity(stage, l, markDone, showBad, clearFb) {
    // 1) CHOICE (Örüntü / Grafik / Güvenlik / YZ)
    if (l.type === 'choice') {
      let visual = '';
      if (l.tokens) {
        visual = '<div class="k-pattern-strip">' + l.tokens.map(t => '<span class="k-tok' + (t === '?' ? ' q' : '') + '">' + esc(t) + '</span>').join('') + '</div>';
      } else if (l.bars) {
        visual = '<div class="k-bars">' + l.bars.map(b =>
          '<div class="k-bar-row"><span>' + esc(b.label) + '</span><div class="k-bar-track"><div class="k-bar-fill" style="width:' + Math.round((b.val / b.max) * 100) + '%"></div></div><span>' + b.val + '</span></div>'
        ).join('') + '</div>';
      }
      stage.innerHTML = visual + '<div class="k-choices">' +
        l.options.map((o, i) => '<button type="button" class="k-choice-btn' + (l.bigEmoji ? ' big-emoji' : '') + '" data-opt="' + i + '">' + esc(o) + '</button>').join('') + '</div>';
      stage.querySelectorAll('[data-opt]').forEach(btn => {
        btn.onclick = () => {
          stage.querySelectorAll('[data-opt]').forEach(b => b.classList.remove('ok', 'bad'));
          const i = Number(btn.dataset.opt);
          if (i === l.ans) { btn.classList.add('ok'); markDone(l.okMsg); }
          else { btn.classList.add('bad'); showBad(l.badMsg); }
        };
      });
      return;
    }

    // 2) ORDER (Dokunarak Adım Sıralama)
    if (l.type === 'order') {
      let picked = [];
      const draw = () => {
        stage.innerHTML =
          '<div class="k-order-slots">' + (picked.length
            ? picked.map((txt, i) => '<button type="button" class="k-order-chip" data-unpick="' + i + '"><span class="k-order-badge">' + (i + 1) + '</span>' + esc(txt) + '</button>').join('')
            : '<span style="color:var(--muted);font-size:14px">Aşağıdaki adımlara sırayla tıkla...</span>') + '</div>' +
          '<div class="k-order-pool">' + l.items.map((txt, i) =>
            '<button type="button" class="k-order-chip' + (picked.includes(txt) ? ' picked' : '') + '" data-pick="' + i + '">' + esc(txt) + '</button>'
          ).join('') + '</div>' +
          '<div class="tools"><button type="button" class="primary" id="ordCheck">✓ Kontrol et</button><button type="button" class="secondary" id="ordReset">↺ Yeniden başla</button></div>';
        stage.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => { clearFb(); picked.push(l.items[+b.dataset.pick]); draw(); });
        stage.querySelectorAll('[data-unpick]').forEach(b => b.onclick = () => { clearFb(); picked.splice(+b.dataset.unpick, 1); draw(); });
        $('ordReset').onclick = () => { picked = []; clearFb(); draw(); };
        $('ordCheck').onclick = () => {
          if (picked.length !== l.correctOrder.length) { showBad('Lütfen tüm adımları sıraya ekle!'); return; }
          const ok = l.correctOrder.every((v, i) => picked[i] === v);
          if (ok) markDone(l.okMsg); else showBad(l.badMsg);
        };
      };
      draw();
      return;
    }

    // 3) BUCKET (Sınıflandırma)
    if (l.type === 'bucket') {
      let idx = 0;
      const placed = [[], []];
      let wrongCount = 0;
      const draw = () => {
        const cur = l.items[idx];
        stage.innerHTML =
          '<div class="k-bucket-stage">' +
            (cur ? '<div class="k-bucket-item">' + esc(cur.label) + '</div>' : '<div class="k-bucket-item">✓ Tüm öğeler yerleştirildi!</div>') +
            '<div class="k-buckets">' + l.buckets.map((bName, bi) =>
              '<div class="k-bucket-box"><button type="button" class="k-bucket-btn" data-bkt="' + bi + '"' + (!cur ? ' disabled' : '') + '>' + esc(bName) + '</button>' +
              '<div class="k-bucket-tags">' + placed[bi].map(x => '<span class="k-bucket-tag">' + esc(x) + '</span>').join('') + '</div></div>'
            ).join('') + '</div>' +
          '</div>' +
          '<div class="tools"><button type="button" class="primary" id="bktCheck">✓ Kontrol et</button><button type="button" class="secondary" id="bktReset">↺ Yeniden başla</button></div>';
        stage.querySelectorAll('[data-bkt]').forEach(b => b.onclick = () => {
          clearFb();
          const bi = +b.dataset.bkt;
          if (cur.bucket !== bi) wrongCount++;
          placed[bi].push(cur.label);
          idx++;
          draw();
        });
        $('bktReset').onclick = () => { idx = 0; placed[0] = []; placed[1] = []; wrongCount = 0; clearFb(); draw(); };
        $('bktCheck').onclick = () => {
          if (idx < l.items.length) { showBad('Önce tüm öğeleri kutulara yerleştir!'); return; }
          if (wrongCount === 0) markDone(l.okMsg);
          else showBad('Bazı öğeler yanlış kutuda kalmış. Yeniden başla deyip dikkatlice ayıralım!');
        };
      };
      draw();
      return;
    }

    // 4) MEMORY (Kart Çevirmeli Hafıza Oyunu)
    if (l.type === 'memory') {
      let deck = [], open = [], matched = new Set(), tries = 0, lock = false;
      const init = () => {
        deck = [...l.pairs, ...l.pairs].map((v, i) => ({ id: i, v }));
        for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
        open = []; matched = new Set(); tries = 0; lock = false; clearFb(); draw();
      };
      const draw = () => {
        stage.innerHTML =
          '<div class="k-mem-meta"><span>Eşleşme: <b>' + (matched.size / 2) + ' / ' + l.pairs.length + '</b></span><span>Deneme: <b>' + tries + '</b></span></div>' +
          '<div class="k-mem-grid">' + deck.map((c, i) => {
            const isM = matched.has(i), isO = open.includes(i);
            return '<button type="button" class="k-mem-card' + (isO ? ' open' : '') + (isM ? ' matched' : '') + '" data-mc="' + i + '">' + (isO || isM ? c.v : '?') + '</button>';
          }).join('') + '</div>' +
          '<div class="tools"><button type="button" class="secondary" id="memReset">↺ Yeniden başla</button></div>';
        $('memReset').onclick = init;
        stage.querySelectorAll('[data-mc]').forEach(b => b.onclick = () => {
          const i = +b.dataset.mc;
          if (lock || open.includes(i) || matched.has(i)) return;
          open.push(i);
          draw();
          if (open.length === 2) {
            tries++;
            const [a, c] = open;
            if (deck[a].v === deck[c].v) {
              matched.add(a); matched.add(c); open = []; draw();
              if (matched.size === deck.length) markDone(l.okMsg);
            } else {
              lock = true;
              setTimeout(() => { open = []; lock = false; draw(); }, 650);
            }
          }
        });
      };
      init();
      return;
    }

    // 5) MAZE (Robot Labirenti + Komut Kuyruğu + Tekrar Blokları)
    if (l.type === 'maze') {
      const rockSet = new Set((l.rocks || []).map(([x, y]) => x + ',' + y));
      let queue = [], pos = [...l.start], trail = new Set([l.start[0] + ',' + l.start[1]]), running = false;
      const DIRS = { R: [1, 0, '→'], D: [0, 1, '↓'], L: [-1, 0, '←'], U: [0, -1, '↑'] };
      const draw = () => {
        let cells = '';
        for (let y = 0; y < l.rows; y++) {
          for (let x = 0; x < l.cols; x++) {
            const isR = rockSet.has(x + ',' + y), isG = x === l.goal[0] && y === l.goal[1], isP = x === pos[0] && y === pos[1];
            cells += '<div class="k-cell' + (isR ? ' rock' : '') + (isG ? ' goal' : '') + (trail.has(x + ',' + y) && !isP ? ' trail' : '') + '">' + (isP ? '🤖' : isG ? '⭐' : isR ? '⛰️' : '') + '</div>';
          }
        }
        const repBtns = l.repeat
          ? ['R', 'D', 'L', 'U'].map(d => '<button type="button" class="k-cmd-btn rep" data-add="' + d + ':3">' + DIRS[d][2] + ' ×3</button>').join('')
          : '';
        stage.innerHTML =
          '<div class="k-maze-wrap">' +
            '<div class="k-maze-grid" style="grid-template-columns:repeat(' + l.cols + ',54px)">' + cells + '</div>' +
            '<div>' +
              '<div class="k-cmd-btns">' +
                ['R', 'D', 'L', 'U'].map(d => '<button type="button" class="k-cmd-btn" data-add="' + d + ':1">' + DIRS[d][2] + '</button>').join('') +
                repBtns +
              '</div>' +
              '<div class="k-queue">' + (queue.length
                ? queue.map(c => '<span class="k-qpill">' + DIRS[c.d][2] + (c.n > 1 ? ' ×' + c.n : '') + '</span>').join('')
                : '<span style="color:var(--muted);font-size:13.5px">Komut sırası boş — ok düğmelerine tıkla' + (l.maxBlocks ? ' (en fazla ' + l.maxBlocks + ' blok)' : '') + '</span>') + '</div>' +
              '<div class="tools">' +
                '<button type="button" class="primary" id="mzRun"' + (running ? ' disabled' : '') + '>▶ Başlat</button>' +
                '<button type="button" class="secondary" id="mzPop">⌫ Son komutu sil</button>' +
                '<button type="button" class="secondary" id="mzReset">↺ Yeniden başla</button>' +
              '</div>' +
            '</div>' +
          '</div>';

        stage.querySelectorAll('[data-add]').forEach(b => b.onclick = () => {
          if (running) return;
          clearFb();
          const [d, n] = b.dataset.add.split(':');
          queue.push({ d, n: Number(n) });
          draw();
        });
        $('mzPop').onclick = () => { if (!running && queue.length) { queue.pop(); clearFb(); draw(); } };
        $('mzReset').onclick = () => { if (!running) { queue = []; pos = [...l.start]; trail = new Set([pos[0] + ',' + pos[1]]); clearFb(); draw(); } };
        $('mzRun').onclick = () => {
          if (running || !queue.length) { if (!queue.length) showBad('Önce en az bir yön komutu ekle!'); return; }
          if (l.maxBlocks && queue.length > l.maxBlocks) { showBad('Bu görevde en fazla ' + l.maxBlocks + ' blok kullanabilirsin! Şu an ' + queue.length + ' blok var.'); return; }
          if (l.requireRepeat && !queue.some(c => c.n > 1)) { showBad('En az bir adet ×3 tekrar bloğu kullanarak kodu kısalt!'); return; }
          running = true; pos = [...l.start]; trail = new Set([pos[0] + ',' + pos[1]]); clearFb(); draw();
          const steps = [];
          queue.forEach(c => { for (let k = 0; k < c.n; k++) steps.push(c.d); });
          let si = 0;
          const tick = () => {
            if (si >= steps.length) {
              running = false; draw();
              if (pos[0] === l.goal[0] && pos[1] === l.goal[1]) markDone(l.okMsg);
              else showBad('Robot henüz yıldıza ulaşamadı. Komutları düzenleyip tekrar dene!');
              return;
            }
            const [dx, dy] = DIRS[steps[si++]];
            const nx = pos[0] + dx, ny = pos[1] + dy;
            if (nx < 0 || ny < 0 || nx >= l.cols || ny >= l.rows || rockSet.has(nx + ',' + ny)) {
              running = false; draw();
              showBad('Eyvah! Robot engele veya sınıra çarptı. Yeniden planlayalım!');
              return;
            }
            pos = [nx, ny]; trail.add(nx + ',' + ny); draw();
            if (pos[0] === l.goal[0] && pos[1] === l.goal[1]) { running = false; draw(); markDone(l.okMsg); return; }
            setTimeout(tick, 240);
          };
          setTimeout(tick, 180);
        };
      };
      draw();
      return;
    }

    // 6) PIXEL (5x5 Piksel Sanat)
    if (l.type === 'pixel') {
      let grid = Array(25).fill(0);
      const draw = () => {
        stage.innerHTML =
          '<div class="k-px-wrap">' +
            '<div class="k-px-box"><h4>Örnek</h4><div class="k-px-grid">' +
              l.target.map(v => '<div class="k-px-cell static" style="' + (v ? 'background:' + l.color + ';border-color:' + l.color : '') + '"></div>').join('') +
            '</div></div>' +
            '<div class="k-px-box"><h4>Senin çizimin (karelere tıkla)</h4><div class="k-px-grid">' +
              grid.map((v, i) => '<button type="button" class="k-px-cell" data-px="' + i + '" aria-label="Piksel ' + (i + 1) + '" style="' + (v ? 'background:' + l.color + ';border-color:' + l.color : '') + '"></button>').join('') +
            '</div></div>' +
          '</div>' +
          '<div class="tools"><button type="button" class="primary" id="pxCheck">✓ Kontrol et</button><button type="button" class="secondary" id="pxReset">↺ Yeniden başla</button></div>';
        stage.querySelectorAll('[data-px]').forEach(b => b.onclick = () => { clearFb(); const i = +b.dataset.px; grid[i] = grid[i] ? 0 : 1; draw(); });
        $('pxReset').onclick = () => { grid = Array(25).fill(0); clearFb(); draw(); };
        $('pxCheck').onclick = () => {
          if (l.target.every((v, i) => grid[i] === v)) markDone(l.okMsg);
          else showBad('Örnekteki bazı karelerle fark var; satır satır karşılaştırıp düzelt!');
        };
      };
      draw();
      return;
    }

    // 7) TYPING (Klavye Kahramanı)
    if (l.type === 'typing') {
      stage.innerHTML =
        '<div class="k-pattern-strip" style="font-size:20px;font-weight:800">' + esc(l.targetText) + '</div>' +
        '<input type="text" id="kTypeIn" class="k-type-input" placeholder="Cümleyi buraya yaz..." autocomplete="off">' +
        '<div class="tools"><button type="button" class="primary" id="tpCheck">✓ Kontrol et</button><button type="button" class="secondary" id="tpReset">↺ Yeniden başla</button></div>';
      $('tpReset').onclick = () => { $('kTypeIn').value = ''; clearFb(); $('kTypeIn').focus(); };
      $('tpCheck').onclick = () => {
        if ($('kTypeIn').value.trim() === l.targetText) markDone(l.okMsg);
        else showBad('Büyük/küçük harflere, Türkçe karakterlere ve ünlem işaretine dikkat ederek tekrar kontrol et!');
      };
      return;
    }

    // 8) TURTLE (Kaplumbağa Canvas Çizim)
    if (l.type === 'turtle') {
      let cmds = [];
      const drawCanvas = () => {
        const cv = $('kTurtleCv');
        if (!cv) return;
        const ctx = cv.getContext('2d');
        ctx.clearRect(0, 0, 280, 280);
        // Hafif ızgara
        ctx.strokeStyle = '#eef2f6'; ctx.lineWidth = 1;
        for (let g = 20; g < 280; g += 20) { ctx.beginPath(); ctx.moveTo(g, 0); ctx.lineTo(g, 280); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, g); ctx.lineTo(280, g); ctx.stroke(); }
        let x = 95, y = 185, ang = 0;
        ctx.strokeStyle = '#087f70'; ctx.lineWidth = 4; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(x, y);
        for (const c of cmds) {
          if (c === 'F') {
            x += Math.cos(ang * Math.PI / 180) * 90;
            y += Math.sin(ang * Math.PI / 180) * 90;
            ctx.lineTo(x, y);
          } else if (c === 'R90') ang += 90;
          else if (c === 'L90') ang -= 90;
          else if (c === 'R120') ang -= 120;
          else if (c === 'L120') ang += 120;
        }
        ctx.stroke();
        // Kaplumbağa noktası
        ctx.fillStyle = '#d97706'; ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.fill();
      };
      const LABELS = { F: 'İleri', R90: 'Sağ 90°', L90: 'Sol 90°', R120: 'Sağ 120°', L120: 'Sol 120°' };
      const draw = () => {
        stage.innerHTML =
          '<div class="k-turtle-wrap">' +
            '<canvas id="kTurtleCv" class="k-turtle-canvas" width="280" height="280"></canvas>' +
            '<div>' +
              '<div class="k-cmd-btns">' +
                Object.keys(LABELS).map(k => '<button type="button" class="k-cmd-btn" data-tc="' + k + '">' + LABELS[k] + '</button>').join('') +
              '</div>' +
              '<div class="k-queue">' + (cmds.length ? cmds.map(c => '<span class="k-qpill">' + LABELS[c] + '</span>').join('') : '<span style="color:var(--muted);font-size:13.5px">Komut ekleyip Çiz düğmesine bas</span>') + '</div>' +
              '<div class="tools"><button type="button" class="primary" id="tuRun">✓ Çiz ve Kontrol Et</button><button type="button" class="secondary" id="tuPop">⌫ Son komutu sil</button><button type="button" class="secondary" id="tuReset">↺ Yeniden başla</button></div>' +
            '</div>' +
          '</div>';
        drawCanvas();
        stage.querySelectorAll('[data-tc]').forEach(b => b.onclick = () => { clearFb(); cmds.push(b.dataset.tc); draw(); });
        $('tuPop').onclick = () => { cmds.pop(); clearFb(); draw(); };
        $('tuReset').onclick = () => { cmds = []; clearFb(); draw(); };
        $('tuRun').onclick = () => {
          const fw = cmds.filter(c => c === 'F').length;
          const t90 = cmds.filter(c => c === 'R90' || c === 'L90').length;
          const t120 = cmds.filter(c => c === 'R120' || c === 'L120').length;
          if (l.goalShape === 'square' && fw >= 4 && t90 >= 3 && t120 === 0) markDone(l.okMsg);
          else if (l.goalShape === 'triangle' && fw >= 3 && t120 >= 2 && t90 === 0) markDone(l.okMsg);
          else showBad(l.goalShape === 'square' ? 'Kare için 4 kez İleri ve aralarında 90° dönüş kullan!' : 'Eşkenar üçgen için 3 kez İleri ve aralarında 120° dönüş kullan!');
        };
      };
      draw();
      return;
    }

    // 9) GATE (Mantık Kapıları: NOT, AND, OR, XOR)
    if (l.type === 'gate') {
      const vals = l.inputs.map(x => x.val);
      const calc = () => {
        if (l.gate === 'NOT') return vals[0] ? 0 : 1;
        if (l.gate === 'AND') return (vals[0] && vals[1]) ? 1 : 0;
        if (l.gate === 'OR') return (vals[0] || vals[1]) ? 1 : 0;
        return (vals[0] !== vals[1]) ? 1 : 0; // XOR
      };
      const gateName = { NOT: 'DEĞİL (NOT) Kapısı', AND: 'VE (AND) Kapısı', OR: 'VEYA (OR) Kapısı', XOR: 'Özel VEYA (XOR) Kapısı' }[l.gate];
      const draw = () => {
        const out = calc();
        stage.innerHTML =
          '<div class="k-gate-box">' +
            '<div style="display:grid;gap:8px">' + l.inputs.map((inp, i) =>
              '<button type="button" class="k-switch-btn' + (vals[i] ? ' on' : '') + '" data-sw="' + i + '">' + esc(inp.label) + '<br><small>' + (vals[i] ? '1 (Açık)' : '0 (Kapalı)') + '</small></button>'
            ).join('') + '</div>' +
            '<div class="k-gate-chip">' + gateName + '</div>' +
            '<div class="k-gate-out' + (out ? ' on' : '') + '">' + (out ? l.outOn : l.outOff) + '</div>' +
          '</div>' +
          '<div class="tools"><button type="button" class="primary" id="gtCheck">✓ Kontrol et</button></div>';
        stage.querySelectorAll('[data-sw]').forEach(b => b.onclick = () => { clearFb(); const i = +b.dataset.sw; vals[i] = vals[i] ? 0 : 1; draw(); });
        $('gtCheck').onclick = () => {
          if (calc() === l.targetOut) markDone(l.okMsg);
          else showBad('Henüz hedef çıkış (' + l.targetOut + ') oluşmadı; giriş anahtarlarını değiştirip tekrar dene!');
        };
      };
      draw();
      return;
    }

    // 10) BINARY (4-bit / 8-bit İkili Sayı Labı)
    if (l.type === 'binary') {
      const state = l.bits.map(() => 0);
      const total = () => l.bits.reduce((s, w, i) => s + (state[i] ? w : 0), 0);
      const draw = () => {
        stage.innerHTML =
          '<div class="k-bin-row">' + l.bits.map((w, i) =>
            '<button type="button" class="k-bit-btn' + (state[i] ? ' on' : '') + '" data-bit="' + i + '"><small>' + w + '</small><b>' + state[i] + '</b></button>'
          ).join('') + '</div>' +
          '<div class="k-bin-total">İkili: <code>' + state.join('') + '</code> &nbsp;•&nbsp; Onluk değer: <strong>' + total() + '</strong> (Hedef: ' + l.target + ')</div>' +
          '<div class="tools"><button type="button" class="primary" id="bnCheck">✓ Kontrol et</button><button type="button" class="secondary" id="bnReset">↺ Sıfırla</button></div>';
        stage.querySelectorAll('[data-bit]').forEach(b => b.onclick = () => { clearFb(); const i = +b.dataset.bit; state[i] = state[i] ? 0 : 1; draw(); });
        $('bnReset').onclick = () => { state.fill(0); clearFb(); draw(); };
        $('bnCheck').onclick = () => {
          if (total() === l.target) markDone(l.okMsg);
          else showBad('Şu anki onluk değer ' + total() + '. Hedef olan ' + l.target + ' sayısına ulaşmak için bitleri ayarla!');
        };
      };
      draw();
      return;
    }

    // 11) SHEET (Mini Hesap Tablosu)
    if (l.type === 'sheet') {
      let op = l.ops[0];
      const nums = l.rows.map(r => r[1]);
      const endRow = l.rows.length;
      const calcFormula = () => {
        const sum = nums.reduce((a, b) => a + b, 0);
        if (op === 'Toplam') return ['=TOPLA(B1:B' + endRow + ')', sum];
        if (op === 'Ortalama') return ['=ORTALAMA(B1:B' + endRow + ')', Number((sum / nums.length).toFixed(2)).toLocaleString('tr-TR')];
        if (op === 'En büyük') return ['=MAK(B1:B' + endRow + ')', Math.max(...nums)];
        return ['=MİN(B1:B' + endRow + ')', Math.min(...nums)];
      };
      const draw = () => {
        const [fStr, val] = calcFormula();
        stage.innerHTML =
          '<table class="k-sheet-tbl"><thead><tr><th>#</th><th>A · ' + esc(l.colA) + '</th><th>B · ' + esc(l.colB) + '</th></tr></thead><tbody>' +
            l.rows.map((r, i) => '<tr><td>' + (i + 1) + '</td><td>' + esc(r[0]) + '</td><td><strong>' + r[1] + '</strong></td></tr>').join('') +
          '</tbody></table>' +
          '<div class="k-formula-bar">' +
            '<label><strong>İşlem:</strong> <select id="shOp">' + l.ops.map(o => '<option value="' + esc(o) + '"' + (o === op ? ' selected' : '') + '>' + esc(o) + '</option>').join('') + '</select></label>' +
            '<span class="k-formula-out">' + esc(fStr) + ' → ' + esc(val) + '</span>' +
          '</div>' +
          '<div class="tools"><button type="button" class="primary" id="shCheck">✓ Kontrol et</button></div>';
        $('shOp').onchange = e => { op = e.target.value; clearFb(); draw(); };
        $('shCheck').onclick = () => {
          if (op === l.targetOp) markDone(l.okMsg);
          else showBad('İstenen hesaplama için İşlem menüsünden "' + l.targetOp + '" seçeneğini seç!');
        };
      };
      draw();
      return;
    }

    // 12) CSS-LAB (Canlı CSS Kutu Stili)
    if (l.type === 'css-lab') {
      const COLORS = { Mavi: '#2563eb', Mor: '#6d28d9', Yeşil: '#0b9569', Sarı: '#d97706' };
      let col = 'Mavi', rad = 8, pad = 12;
      const draw = () => {
        const hex = COLORS[col];
        stage.innerHTML =
          '<div class="k-css-wrap">' +
            '<div>' +
              '<div class="k-swatches">' + Object.keys(COLORS).map(c =>
                '<button type="button" class="k-swatch' + (c === col ? ' active' : '') + '" data-cs="' + c + '">' + c + '</button>'
              ).join('') + '</div>' +
              '<div class="m-ctrl-row" style="margin-bottom:10px"><label>Köşe yuvarlaklığı: <b>' + rad + ' px</b></label><input id="csRad" type="range" min="0" max="28" value="' + rad + '"></div>' +
              '<div class="m-ctrl-row" style="margin-bottom:12px"><label>İç boşluk: <b>' + pad + ' px</b></label><input id="csPad" type="range" min="8" max="32" value="' + pad + '"></div>' +
              '<pre class="terminal">.kart {\n  background: ' + hex + ';\n  border-radius: ' + rad + 'px;\n  padding: ' + pad + 'px;\n}</pre>' +
            '</div>' +
            '<div class="k-css-stage"><div style="background:' + hex + ';color:#fff;border-radius:' + rad + 'px;padding:' + pad + 'px;max-width:260px;box-shadow:0 10px 24px rgba(15,23,42,.2)"><strong style="display:block;font-size:17px;margin-bottom:4px">' + esc(l.cardTitle) + '</strong><span style="font-size:13.5px;opacity:.92">' + esc(l.cardText) + '</span></div></div>' +
          '</div>' +
          '<div class="tools"><button type="button" class="primary" id="csCheck">✓ Kontrol et</button></div>';
        stage.querySelectorAll('[data-cs]').forEach(b => b.onclick = () => { col = b.dataset.cs; clearFb(); draw(); });
        $('csRad').oninput = e => { rad = +e.target.value; draw(); };
        $('csPad').oninput = e => { pad = +e.target.value; draw(); };
        $('csCheck').onclick = () => {
          if (col === l.targetColor && rad >= l.minRadius && pad >= l.minPad) markDone(l.okMsg);
          else showBad('Hedef: Renk "' + l.targetColor + '", köşe yuvarlaklığı en az ' + l.minRadius + ' px ve iç boşluk en az ' + l.minPad + ' px olmalı!');
        };
      };
      draw();
      return;
    }

    // 13) HTML & PYTHON KOD EDİTÖRÜ
    const isHtml = l.type === 'html';
    stage.innerHTML =
      '<details class="k-notes" style="margin:0 0 14px"><summary><span>👀 Örnek kodu incele</span><span>▾</span></summary><pre class="terminal" style="margin-top:10px">' + esc(l.example) + '</pre></details>' +
      '<div class="lab">' +
        '<div class="editor"><div class="lab-head"><span><span class="dots">●●●</span> ' + (isHtml ? 'index.html' : 'main.py') + '</span><span>✎ Düzenlenebilir</span></div><textarea id="kCode" spellcheck="false">' + esc(l.starter) + '</textarea></div>' +
        '<div class="output"><div class="lab-head"><span>' + (isHtml ? 'CANLI ÖNİZLEME' : 'ÇIKTI KONSOLU') + '</span></div><div class="output-body" id="kCodeOut"></div></div>' +
      '</div>' +
      '<div class="tools"><button type="button" class="primary run" id="kRunBtn">▶ Çalıştır</button><button type="button" class="primary" id="kChkBtn">✓ Kontrol et</button><button type="button" class="secondary" id="kRstBtn">↺ Yeniden başla</button></div>';

    if (window.LCCodeAssist) window.LCCodeAssist.attach($('kCode'), isHtml ? 'html' : 'python');
    const run = verify => {
      const code = $('kCode').value;
      clearFb();
      if (window.LCCodeAssist) window.LCCodeAssist.report($('kCode'));
      if (isHtml) {
        renderHtmlSandbox($('kCodeOut'), code);
        if (verify) {
          const low = code.toLowerCase();
          const hasTags = (l.checkContains || []).every(t => low.includes(t.toLowerCase()));
          const plain = code.replace(/<[^>]+>/g, '').trim();
          if (hasTags && plain.length >= (l.minTextLen || 5)) markDone(l.okMsg);
          else showBad('Gerekli HTML etiketlerini ve metin içeriğini eksiksiz ekle!');
        }
      } else {
        try {
          const out = runMiniPython(code);
          $('kCodeOut').innerHTML = '<pre class="terminal">' + esc(out || 'Çıktı yok.') + '</pre>';
          if (verify) {
            const hasC = (l.checkContains || []).every(t => code.toLowerCase().includes(t.toLowerCase()));
            const okOut = !l.checkOut || out.trim() === l.checkOut.trim();
            if (hasC && okOut) markDone(l.okMsg);
            else showBad('Beklenen çıktı henüz oluşmadı. Örnek kodu inceleyip tekrar dene!');
          }
        } catch (err) {
          $('kCodeOut').innerHTML = '<pre class="terminal">Hata: ' + esc(err.message) + '</pre>';
          if (window.LCCodeAssist) window.LCCodeAssist.report($('kCode'), err.message);
          if (verify) showBad('Kod hatası: ' + err.message);
        }
      }
    };
    $('kRunBtn').onclick = () => run(false);
    $('kChkBtn').onclick = () => run(true);
    $('kRstBtn').onclick = () => { $('kCode').value = l.starter; run(false); };
    run(false);
  }

  // ==================== YÖNLENDİRME ====================
  function route() {
    const h = decodeURIComponent(location.hash || '');
    const parts = h.startsWith('#/') ? h.slice(2).split('/').filter(Boolean) : [];
    const tier = parts[0] ? TIERS.find(t => t.id === parts[0]) : null;
    if (tier && parts[1]) {
      const lesson = tier.lessons.find(l => l.slug === parts[1]);
      if (lesson) { renderLesson(tier, lesson); window.scrollTo(0, 0); return; }
    }
    if (tier) { renderTierHub(tier); window.scrollTo(0, 0); return; }
    renderWorldHub();
    window.scrollTo(0, 0);
  }

  $('kMenu').onclick = () => $('kDrawer').classList.contains('open') ? closeDrawer(true) : openDrawer();
  $('kSideClose').onclick = () => closeDrawer(true);
  $('kBackdrop').onclick = () => closeDrawer(true);
  $('kHubNavBtn').onclick = () => { location.hash = '#/'; };
  $('kSideHubBtn').onclick = () => { location.hash = '#/'; closeDrawer(false); };
  window.addEventListener('hashchange', route);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('kDrawer').classList.contains('open')) closeDrawer(true); });

  save();
  route();
})();
