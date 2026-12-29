// LittleCode — Mesleki Derslerim Motoru (13 Ders, 66 Öğrenme Birimi, 414 Kazanım)
(function () {
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

  const STORE_KEY = 'littlecode-mesleki-v1';
  let store = { done: {}, evals: {}, drafts: {}, last: null, xp: 0 };
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
    if (raw && typeof raw === 'object') store = { ...store, ...raw };
  } catch {}
  function save() {
    const doneTasks = Object.values(store.done).filter(Boolean).length;
    const doneEvals = Object.values(store.evals).filter(Boolean).length;
    store.xp = doneTasks * 20 + doneEvals * 10;
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch {}
    if ($('mXp')) $('mXp').textContent = store.xp;
  }

  // Tema senkronizasyonu (ana LittleCode ile ortak)
  function getTheme() {
    try {
      const m = JSON.parse(localStorage.getItem('littlecode-v2') || '{}') || {};
      if (m.theme === 'dark' || m.theme === 'light') return m.theme;
    } catch {}
    return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    const btn = $('mThemeBtn');
    if (btn) {
      btn.innerHTML = t === 'dark' ? '☀ <span>Açık tema</span>' : '☾ <span>Koyu tema</span>';
      btn.setAttribute('aria-pressed', String(t === 'dark'));
    }
  }
  applyTheme(getTheme());
  if ($('mThemeBtn')) $('mThemeBtn').onclick = () => {
    const next = getTheme() === 'dark' ? 'light' : 'dark';
    try {
      const m = JSON.parse(localStorage.getItem('littlecode-v2') || '{}') || {};
      m.theme = next;
      localStorage.setItem('littlecode-v2', JSON.stringify(m));
    } catch {}
    applyTheme(next);
  };

  let boardOn = false;
  if ($('mBoardBtn')) $('mBoardBtn').onclick = () => {
    boardOn = !boardOn;
    document.body.classList.toggle('board-active', boardOn);
    $('mBoardBtn').innerHTML = boardOn ? '▣ <span>Normal görünüm</span>' : '▣ <span>Akıllı tahta</span>';
  };

  const COURSES = Array.isArray(window.MESLEKI_COURSES) ? window.MESLEKI_COURSES : [];
  const M_LOGO_FILE = {
    'programlama-temelleri': 'python',
    'nesne-tabanli': 'csharp',
    'robotik-kodlama': 'arduino',
    'web-tabanli': 'html5',
    'mobil-uygulamalar': 'android',
    'grafik-canlandirma': 'photoshop',
    'web-programciligi': 'php',
    'dijital-tasarim': 'blender'
  };
  const M_LOGO_BG = {
    'programlama-temelleri': '#e9f3ff', 'bilisim-temelleri': '#e5f6f0',
    'bilgisayarli-tasarim': '#fff1dc', 'mesleki-gelisim': '#f2eaff',
    'nesne-tabanli': '#f2eaff', 'robotik-kodlama': '#def8f6',
    'web-tabanli': '#fff0e8', 'mobil-uygulamalar': '#e8f9ee',
    'grafik-canlandirma': '#e0effe', 'web-programciligi': '#eeefff',
    'nesnelerin-interneti': '#e5f6f0', 'dijital-tasarim': '#fff2df',
    'sosyal-medya': '#ffeef2'
  };
  const M_VEC = {
    'bilisim-temelleri': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/></svg>',
    'bilgisayarli-tasarim': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',
    'mesleki-gelisim': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
    'nesnelerin-interneti': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>',
    'sosyal-medya': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/></svg>'
  };
  function courseLogo(c, cls = 'm-card-ico') {
    if (!c) return '';
    const bg = M_LOGO_BG[c.id] || '#e9f3ff';
    const f = M_LOGO_FILE[c.id];
    if (f) return '<span class="' + cls + ' has-logo" style="background:' + bg + '" aria-hidden="true"><img src="logos/' + f + '.svg" alt="" loading="lazy"></span>';
    if (M_VEC[c.id]) return '<span class="' + cls + ' has-logo" style="background:' + bg + ';color:' + (c.color || '#087f70') + '" aria-hidden="true">' + M_VEC[c.id] + '</span>';
    return '<span class="' + cls + '" style="background:' + c.color + '" aria-hidden="true">' + esc(c.icon) + '</span>';
  }
  const CODE_MODES = new Set(['python', 'html', 'css', 'js', 'php', 'sql', 'csharp', 'java', 'arduino', 'iot']);
  const MODE_META = {
    python: { label: 'Python Kodu', file: 'main.py', badge: '💻 Python Kod Editörü' },
    html: { label: 'HTML5 Kodu', file: 'index.html', badge: '🌐 Canlı HTML5 Önizleme' },
    css: { label: 'CSS3 Stili', file: 'stil.css', badge: '🎨 Canlı CSS3 Önizleme' },
    js: { label: 'JavaScript', file: 'script.js', badge: '⚡ İzole JS Çalıştırıcı' },
    php: { label: 'PHP Betiği', file: 'index.php', badge: '🐘 PHP Sunucu Simülatörü' },
    sql: { label: 'SQL Sorgusu', file: 'sorgu.sql', badge: '🗄️ SQL Veritabanı Motoru' },
    csharp: { label: 'C# / WinForms', file: 'Program.cs', badge: '🟣 C# & OOP Laboratuvarı' },
    java: { label: 'Java / Android', file: 'MainActivity.java', badge: '🤖 Java & Mobil Laboratuvarı' },
    arduino: { label: 'Arduino C++', file: 'robot.ino', badge: '🔌 Arduino & Robot Simülatörü' },
    iot: { label: 'ESP32 / IoT', file: 'iot_node.ino', badge: '📡 ESP32 & IoT Simülatörü' },
    cad: { label: 'CAD / 3B Tasarım', file: 'model.cad', badge: '📐 2B/3B Parametrik Lab' },
    gfx: { label: 'Grafik & Efekt', file: 'sahne.gfx', badge: '🎬 Katman & Efekt Stüdyosu' },
    net: { label: 'Donanım & Ağ', file: 'sistem.cfg', badge: '🖥️ Donanım & Ağ Labı' },
    data: { label: 'Veri & Analitik', file: 'analiz.kpi', badge: '📊 Dijital Analitik Labı' },
    case: { label: 'Mesleki Vaka', file: 'vaka.md', badge: '🧭 İnteraktif Vaka Labı' }
  };

  let curCourseId = null;
  let curKIdx = 0;
  let runJob = 0;

  function kazKey(cid, idx) { return cid + ':' + idx; }
  function isKazDone(cid, idx) {
    const c = COURSES.find(x => x.id === cid);
    if (!c || !c.items[idx]) return false;
    const it = c.items[idx];
    if (store.done[kazKey(cid, idx)]) return true;
    const qs = it.eval || [];
    return qs.length > 0 && qs.every((_, qi) => store.evals[kazKey(cid, idx) + ':q' + qi]);
  }
  function courseStats(c) {
    const total = c.items.length;
    const done = c.items.filter((_, i) => isKazDone(c.id, i)).length;
    return { total, done, pct: total ? Math.round((done / total) * 100) : 0 };
  }
  function globalStats() {
    let total = 0, done = 0, units = 0;
    COURSES.forEach(c => {
      total += c.items.length;
      units += new Set(c.items.map(x => x.unit)).size;
      done += c.items.filter((_, i) => isKazDone(c.id, i)).length;
    });
    return { courses: COURSES.length, units, total, done, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  // Drawer kontrolleri
  function openDrawer() {
    $('mSidebar').classList.add('open');
    $('mBackdrop').classList.add('open');
    document.body.classList.add('drawer-open');
    if ($('mMenu')) $('mMenu').setAttribute('aria-expanded', 'true');
  }
  function closeDrawer(restoreFocus = false) {
    const was = $('mSidebar').classList.contains('open');
    $('mSidebar').classList.remove('open');
    $('mBackdrop').classList.remove('open');
    document.body.classList.remove('drawer-open');
    if ($('mMenu')) $('mMenu').setAttribute('aria-expanded', 'false');
    if (restoreFocus && was && $('mMenu')) $('mMenu').focus();
  }

  // ==================== GÜVENLİ KOD ÇALIŞTIRICILAR (eval YOK) ====================
  function renderSandboxedFrame(el, mode, code) {
    const f = document.createElement('iframe');
    f.setAttribute('sandbox', '');
    f.setAttribute('title', 'LittleCode güvenli önizleme');
    f.style.width = '100%';
    f.style.height = '100%';
    f.style.border = '0';
    f.style.background = '#fff';
    const csp = "default-src 'none'; style-src 'unsafe-inline'; img-src data:; form-action 'none'; base-uri 'none'";
    const base = '<meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="' + csp + '">' +
      '<style>body{font:15px/1.5 system-ui;padding:12px;margin:0;color:#172539}.kart{padding:14px;background:#dff3ef;border:1px solid #96cfc4;border-radius:10px}.kutu-grup{display:flex;gap:10px}.kutu-grup>div{flex:1;padding:12px;background:#e6f0ff;border-radius:8px;text-align:center;font-weight:700}</style>';
    const safeCss = mode === 'css' ? String(code).replace(/<\/style/gi, '') : '';
    const sampleBody = '<div class="kart"><h3>LittleCode Önizleme Kartı</h3><p>CSS kuralların buraya canlı uygulanır.</p></div><div class="kutu-grup" style="margin-top:10px"><div>Kutu 1</div><div>Kutu 2</div><div>Kutu 3</div></div>';
    f.srcdoc = base + (mode === 'css' ? '<style>' + safeCss + '</style>' + sampleBody : code);
    el.replaceChildren(f);
  }

  function runJsWorker(code) {
    return new Promise((resolve, reject) => {
      let url, worker, timer;
      try {
        url = URL.createObjectURL(new Blob([
          'self.fetch=undefined;self.XMLHttpRequest=undefined;self.WebSocket=undefined;self.importScripts=undefined;' +
          'const lines=[];console.log=(...a)=>lines.push(a.map(x=>typeof x==="object"?JSON.stringify(x):String(x)).join(" "));' +
          'try{\n' + code + '\n;self.postMessage({ok:true,lines});}catch(e){self.postMessage({ok:false,error:e.message});}'
        ], { type: 'application/javascript' }));
        worker = new Worker(url);
        const done = (fn, v) => { clearTimeout(timer); worker.terminate(); URL.revokeObjectURL(url); fn(v); };
        worker.onmessage = e => e.data.ok ? done(resolve, e.data.lines.join('\n')) : done(reject, new Error(e.data.error));
        worker.onerror = e => done(reject, new Error(e.message || 'JavaScript hatası'));
        timer = setTimeout(() => done(reject, new Error('Çalışma süresi aşıldı (sonsuz döngü olabilir).')), 1500);
      } catch (e) {
        if (url) URL.revokeObjectURL(url);
        reject(e);
      }
    });
  }

  // Güvenli Python yorumlayıcısı (eval kullanmaz; try/except, dict/list, def, f-string, döngüler destekli)
  function runPython(code, opts = {}) {
    const looseConcat = Boolean(opts.looseConcat);
    const globals = {};
    const funcs = {};
    let buf = '', steps = 0;

    const pyStr = (v, inner) => {
      if (v === true) return 'True';
      if (v === false) return 'False';
      if (v === null || v === undefined) return 'None';
      if (Array.isArray(v)) return '[' + v.map(x => pyStr(x, true)).join(', ') + ']';
      if (typeof v === 'object') return '{' + Object.entries(v).map(([k, val]) => "'" + k + "': " + pyStr(val, true)).join(', ') + '}';
      if (typeof v === 'string') return inner ? "'" + v + "'" : v;
      return String(v);
    };
    const num = (v, op) => { if (typeof v !== 'number') throw Error('"' + op + '" için sayı beklenir.'); return v; };

    const lines = code.split('\n').map(s => ({ n: s.match(/^ */)[0].length, t: s.trim() })).filter(x => x.t && !x.t.startsWith('#'));

    function tokenize(str) {
      const re = /f"(?:\\.|[^"\\])*"|f'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\d+(?:\.\d+)?|\*\*|\/\/|==|!=|>=|<=|[A-Za-z_ğüşıöçĞÜŞİÖÇ][\wğüşıöçĞÜŞİÖÇ]*|[+\-*/%()<>[\]{},.:]/g;
      const toks = []; let m;
      while ((m = re.exec(str)) !== null) toks.push(m[0]);
      return toks;
    }

    function evalExpr(str, env) {
      const toks = tokenize(str);
      let k = 0;
      const peek = () => toks[k];
      const eat = tok => { if (tok && toks[k] !== tok) throw Error('Beklenen: ' + tok); return toks[k++]; };

      function parseArgs() {
        const args = [];
        if (peek() !== ')') {
          args.push(parseOr());
          while (peek() === ',') { eat(','); if (peek() === ')') break; args.push(parseOr()); }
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
          if (peek() !== ']') { arr.push(parseOr()); while (peek() === ',') { eat(','); if (peek() === ']') break; arr.push(parseOr()); } }
          eat(']'); return arr;
        }
        if (t === '{') {
          const obj = {};
          if (peek() !== '}') {
            do {
              if (peek() === '}') break;
              const kVal = parseOr(); eat(':'); obj[String(kVal)] = parseOr();
            } while (peek() === ',' && eat(','));
          }
          eat('}'); return obj;
        }
        if (t === '-') return -parseUnary();
        if (t === '+') return +parseUnary();
        if (/^f['"]/.test(t)) {
          return t.slice(2, -1).replace(/\{([^}]+)\}/g, (_, ex) => {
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

        if (peek() === '(') {
          eat('(');
          const args = parseArgs();
          if (t === 'len') return Array.isArray(args[0]) || typeof args[0] === 'string' ? args[0].length : Object.keys(args[0] || {}).length;
          if (t === 'sum') return args[0].reduce((a, b) => a + b, 0);
          if (t === 'min') return Array.isArray(args[0]) ? Math.min(...args[0]) : Math.min(...args);
          if (t === 'max') return Array.isArray(args[0]) ? Math.max(...args[0]) : Math.max(...args);
          if (t === 'abs') return Math.abs(args[0]);
          if (t === 'int') { const n = Math.trunc(Number(args[0])); if (Number.isNaN(n)) throw Error('int() dönüştüremedi'); return n; }
          if (t === 'float') { const n = Number(args[0]); if (Number.isNaN(n)) throw Error('float() dönüştüremedi'); return n; }
          if (t === 'str') return pyStr(args[0]);
          if (t === 'type') return typeof args[0] === 'number' ? (Number.isInteger(args[0]) ? "<class 'int'>" : "<class 'float'>") : typeof args[0] === 'string' ? "<class 'str'>" : Array.isArray(args[0]) ? "<class 'list'>" : "<class 'object'>";
          if (t === 'round') { const d = args.length > 1 ? args[1] : 0; return Number(Math.round(Number(args[0] + 'e' + d)) + 'e-' + d); }
          if (t === 'sorted') return [...args[0]].sort((a, b) => typeof a === 'number' ? a - b : String(a).localeCompare(String(b), 'tr'));
          if (t === 'range') {
            const a0 = args.length === 1 ? 0 : args[0], b0 = args.length === 1 ? args[0] : args[1], s0 = args[2] || 1;
            const r = []; for (let n = a0; s0 > 0 ? n < b0 : n > b0; n += s0) { r.push(n); if (r.length > 500) throw Error('range çok uzun'); } return r;
          }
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
            const ix = parseOr(); eat(']');
            if (Array.isArray(v) || typeof v === 'string') {
              const at = ix < 0 ? v.length + ix : ix;
              if (at < 0 || at >= v.length) throw Error('IndexError: aralık dışı');
              v = v[at];
            } else if (v && typeof v === 'object') {
              v = v[String(ix)];
            }
          } else {
            const meth = eat();
            if (peek() === '(') {
              eat('('); const args = parseArgs();
              if (typeof v === 'string') {
                if (meth === 'upper') v = v.toUpperCase();
                else if (meth === 'lower') v = v.toLowerCase();
                else if (meth === 'strip') v = v.trim();
                else if (meth === 'replace') v = v.split(args[0]).join(args[1]);
                else if (meth === 'split') v = args.length ? v.split(args[0]) : v.trim().split(/\s+/);
                else if (meth === 'count') v = v.split(args[0]).length - 1;
                else if (meth === 'startswith') v = v.startsWith(args[0]);
                else if (meth === 'endswith') v = v.endsWith(args[0]);
                else if (meth === 'find') v = v.indexOf(args[0]);
                else if (meth === 'join') v = args[0].map(x => pyStr(x)).join(v);
                else throw Error('Desteklenmeyen metot: .' + meth);
              } else if (Array.isArray(v)) {
                if (meth === 'count') v = v.filter(x => x === args[0]).length;
                else if (meth === 'index') v = v.indexOf(args[0]);
                else throw Error('Desteklenmeyen liste metodu: .' + meth);
              } else if (v && typeof v === 'object') {
                if (meth === 'keys') v = Object.keys(v);
                else if (meth === 'values') v = Object.values(v);
                else if (meth === 'get') v = (String(args[0]) in v) ? v[String(args[0])] : (args[1] ?? null);
                else throw Error('Desteklenmeyen sözlük metodu: .' + meth);
              }
            } else if (v && typeof v === 'object') {
              v = v[meth];
            }
          }
        }
        return v;
      }

      function parsePower() { let v = parsePostfix(); if (peek() === '**') { eat('**'); v = Math.pow(v, parseUnary()); } return v; }
      function parseUnary() { if (peek() === '-') { eat('-'); return -parseUnary(); } if (peek() === 'not') { eat('not'); return !parseUnary(); } return parsePower(); }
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
              else throw Error('TypeError: metin ile sayı + ile birleştirilemez; str() kullan.');
            } else v = v + r;
          } else v = num(v, '-') - num(r, '-');
        }
        return v;
      }
      function parseCompare() {
        let v = parseAdd(); const op = peek();
        if (op === 'in' || (op === 'not' && toks[k + 1] === 'in')) {
          const neg = op === 'not'; eat(); if (neg) eat('in');
          const r = parseAdd();
          const has = typeof r === 'string' ? r.includes(v) : Array.isArray(r) ? r.includes(v) : (r && typeof r === 'object' ? String(v) in r : false);
          return neg ? !has : has;
        }
        if (['==', '!=', '>=', '<=', '>', '<'].includes(op)) {
          eat(); const r = parseAdd();
          return op === '==' ? v === r : op === '!=' ? v !== r : op === '>=' ? v >= r : op === '<=' ? v <= r : op === '>' ? v > r : v < r;
        }
        return v;
      }
      function parseAnd() { let v = parseCompare(); while (peek() === 'and') { eat('and'); const r = parseCompare(); v = Boolean(v) && Boolean(r); } return v; }
      function parseOr() { let v = parseAnd(); while (peek() === 'or') { eat('or'); const r = parseAnd(); v = Boolean(v) || Boolean(r); } return v; }

      const res = parseOr();
      if (k !== toks.length) throw Error('Desteklenmeyen ifade: ' + str);
      return res;
    }

    function splitArgs(s) {
      const parts = []; let cur = '', d = 0, q = null;
      for (let i = 0; i < s.length; i++) {
        const ch = s[i];
        if (q) { cur += ch; if (ch === q && s[i - 1] !== '\\') q = null; }
        else if (ch === '"' || ch === "'") { q = ch; cur += ch; }
        else if ('([{'.includes(ch)) { d++; cur += ch; }
        else if (')]}'.includes(ch)) { d--; cur += ch; }
        else if (ch === ',' && d === 0) { parts.push(cur.trim()); cur = ''; }
        else cur += ch;
      }
      if (cur.trim()) parts.push(cur.trim());
      return parts;
    }

    function endOf(i) { let j = i + 1; while (j < lines.length && lines[j].n > lines[i].n) j++; return j; }

    function runBlock(start, stop, env) {
      for (let i = start; i < stop; i++) {
        if (++steps > 1500) throw Error('Çalışma sınırı aşıldı.');
        const t = lines[i].t; let r;
        if ((r = t.match(/^print\((.*)\)$/))) {
          let sep = ' ', end = '\n';
          const parts = splitArgs(r[1]).filter(p => {
            const kw = p.match(/^(sep|end)\s*=\s*(.+)$/);
            if (!kw) return true;
            if (kw[1] === 'sep') sep = String(evalExpr(kw[2], env)); else end = String(evalExpr(kw[2], env));
            return false;
          });
          buf += parts.map(p => pyStr(evalExpr(p, env))).join(sep) + end;
        } else if (t === 'break') return { __brk: true };
        else if (t === 'continue') return { __cont: true };
        else if (t === 'pass' || t.startsWith('import ') || t.startsWith('from ')) continue;
        else if ((r = t.match(/^return(?:\s+(.+))?$/))) return { __ret: true, val: r[1] ? evalExpr(r[1], env) : null };
        else if (t === 'try:') {
          const j = endOf(i);
          let cur = j, exStart = -1, exStop = -1;
          if (cur < stop && lines[cur].n === lines[i].n && /^except\b.*:$/.test(lines[cur].t)) {
            exStart = cur + 1; exStop = endOf(cur); cur = exStop;
          }
          try { const ret = runBlock(i + 1, j, env); if (ret) return ret; }
          catch (err) { if (exStart >= 0) { const ret = runBlock(exStart, exStop, env); if (ret) return ret; } else throw err; }
          i = cur - 1;
        } else if ((r = t.match(/^def\s+([A-Za-z_ğüşıöçĞÜŞİÖÇ]\w*)\s*\(([^)]*)\):$/))) {
          const j = endOf(i);
          funcs[r[1]] = { params: r[2].split(',').map(x => x.trim()).filter(Boolean), start: i + 1, stop: j };
          i = j - 1;
        } else if ((r = t.match(/^if\s+(.+):$/))) {
          const br = [{ cond: r[1], start: i + 1, stop: endOf(i) }];
          let cur = br[0].stop;
          while (cur < stop && lines[cur].n === lines[i].n && /^elif\s+(.+):$/.test(lines[cur].t)) {
            const er = lines[cur].t.match(/^elif\s+(.+):$/); const ne = endOf(cur);
            br.push({ cond: er[1], start: cur + 1, stop: ne }); cur = ne;
          }
          if (cur < stop && lines[cur].n === lines[i].n && lines[cur].t === 'else:') {
            const ne = endOf(cur); br.push({ cond: null, start: cur + 1, stop: ne }); cur = ne;
          }
          for (const b of br) { if (b.cond === null || evalExpr(b.cond, env)) { const ret = runBlock(b.start, b.stop, env); if (ret) return ret; break; } }
          i = cur - 1;
        } else if ((r = t.match(/^for\s+([A-Za-z_ğüşıöçĞÜŞİÖÇ]\w*)\s+in\s+(.+):$/))) {
          let iter = evalExpr(r[2], env);
          if (typeof iter === 'string') iter = iter.split('');
          if (!Array.isArray(iter)) throw Error('Yinelenebilir liste veya metin gerekir.');
          const j = endOf(i);
          for (const item of iter) {
            env[r[1]] = item;
            const ret = runBlock(i + 1, j, env);
            if (ret && ret.__ret) return ret;
            if (ret && ret.__brk) break;
          }
          i = j - 1;
        } else if ((r = t.match(/^while\s+(.+):$/))) {
          const j = endOf(i); let g = 0;
          while (evalExpr(r[1], env)) {
            if (++g > 400) throw Error('while sınırı aşıldı.');
            const ret = runBlock(i + 1, j, env);
            if (ret && ret.__ret) return ret;
            if (ret && ret.__brk) break;
          }
          i = j - 1;
        } else if ((r = t.match(/^([A-Za-z_ğüşıöçĞÜŞİÖÇ]\w*)\.(append|remove|pop|sort|reverse)\((.*)\)$/))) {
          const list = env[r[1]]; if (!Array.isArray(list)) throw Error(r[1] + ' liste değil.');
          const args = splitArgs(r[3]).map(x => evalExpr(x, env));
          if (r[2] === 'append') list.push(args[0]);
          else if (r[2] === 'pop') list.pop();
          else if (r[2] === 'sort') list.sort((x, y) => typeof x === 'number' ? x - y : String(x).localeCompare(String(y), 'tr'));
          else if (r[2] === 'reverse') list.reverse();
          else { const at = list.indexOf(args[0]); if (at >= 0) list.splice(at, 1); }
        } else if ((r = t.match(/^([A-Za-z_ğüşıöçĞÜŞİÖÇ]\w*)\s*(\+|-|\*|\/\/|\/|%)=\s*(.+)$/))) {
          env[r[1]] = evalExpr('(' + r[1] + ') ' + r[2] + ' (' + r[3] + ')', env);
        } else if ((r = t.match(/^([A-Za-z_ğüşıöçĞÜŞİÖÇ]\w*)\[(.+)\]\s*=\s*(.+)$/))) {
          env[r[1]][evalExpr(r[2], env)] = evalExpr(r[3], env);
        } else if ((r = t.match(/^([A-Za-z_ğüşıöçĞÜŞİÖÇ]\w*)\s*=(?!=)\s*(.+)$/))) {
          env[r[1]] = evalExpr(r[2], env);
        } else {
          throw Error('Desteklenmeyen satır: ' + t);
        }
      }
      return null;
    }

    runBlock(0, lines.length, globals);
    return buf.replace(/\n$/, '');
  }

  // PHP / C# / Java öğretim alt kümesini güvenli yorumlayıcıya çeviren motor
  function runCompiledSim(mode, code, outEl) {
    // WinForms simülasyonu (C#)
    if (mode === 'csharp' && /label1\.Text|button1\.Text/.test(code)) {
      const getT = (c, fb) => code.match(new RegExp(c + '\\.Text\\s*=\\s*"([^"]*)"'))?.[1] ?? fb;
      const lbl = getT('label1', 'Etiket'), btn = getT('button1', 'Tamam');
      if (outEl) {
        outEl.innerHTML = '<div class="mini-window"><div class="mini-title">WinForms — Form1 <span>− □ ×</span></div><div class="mini-body"><p id="wfLbl">' + esc(lbl) + '</p><button type="button" class="secondary" id="wfBtn">' + esc(btn) + '</button></div></div>';
        const clickMsg = code.match(/Click[\s\S]*?label1\.Text\s*=\s*"([^"]*)"/)?.[1];
        outEl.querySelector('#wfBtn').onclick = () => { if (clickMsg) outEl.querySelector('#wfLbl').textContent = clickMsg; };
      }
      return lbl + '\n' + btn;
    }

    let clean = code.replace(/^\s*<\?php\s*/, '').replace(/\?>\s*$/, '');
    const outLines = []; let indent = 0;
    const mapExpr = s => {
      let e = s.trim();
      if (mode === 'php') {
        e = e.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\$\w+|\s+\.\s+/g, v => v.startsWith('$') ? v.slice(1) : v.trim() === '.' ? ' + ' : v);
      } else {
        e = e.replace(/\btrue\b/g, 'True').replace(/\bfalse\b/g, 'False').replace(/\bnull\b/g, 'None');
      }
      return e.replace(/&&/g, ' and ').replace(/\|\|/g, ' or ');
    };

    for (const raw of clean.split('\n')) {
      let t = raw.trim();
      if (!t || t.startsWith('//') || t.startsWith('#') || t.startsWith('using ') || t.startsWith('import ') || t.startsWith('package ')) continue;
      if (/^(?:public\s+)?class\s+\w+/.test(t) || /^(?:public\s+)?static\s+void\s+Main/i.test(t)) { continue; }
      if (/^\}\s*else\s*\{$/.test(t)) { indent = Math.max(0, indent - 1); outLines.push('  '.repeat(indent) + 'else:'); indent++; continue; }
      if (t === '}' || t === '{') { if (t === '}') indent = Math.max(0, indent - 1); continue; }
      let opened = false;
      if (t.endsWith('{')) { opened = true; t = t.slice(0, -1).trim(); }
      t = t.replace(/;\s*$/, '').trim();
      if (!t) { if (opened) indent++; continue; }
      const pad = '  '.repeat(indent); let r;

      if ((r = t.match(/^if\s*\((.+)\)$/))) outLines.push(pad + 'if ' + mapExpr(r[1]) + ':');
      else if (t === 'else') outLines.push(pad + 'else:');
      else if ((r = t.match(/^for\s*\(\s*(?:int\s+)?\$?(\w+)\s*=\s*(\d+)\s*;\s*\$?\1\s*(<=|<)\s*(\d+)\s*;\s*\$?\1\+\+\s*\)$/))) {
        const stop = r[3] === '<=' ? Number(r[4]) + 1 : Number(r[4]);
        outLines.push(pad + 'for ' + r[1] + ' in range(' + r[2] + ', ' + stop + '):');
      } else if ((r = t.match(/^foreach\s*\(\s*\$(\w+)\s+as\s+\$(\w+)\s*\)$/))) {
        outLines.push(pad + 'for ' + r[2] + ' in ' + r[1] + ':');
      } else if ((r = t.match(/^while\s*\((.+)\)$/))) outLines.push(pad + 'while ' + mapExpr(r[1]) + ':');
      else if ((r = t.match(/^function\s+(\w+)\s*\(([^)]*)\)$/))) {
        const ps = r[2].split(',').map(x => x.trim().replace(/^\$/, '')).filter(Boolean).join(', ');
        outLines.push(pad + 'def ' + r[1] + '(' + ps + '):');
      } else if ((r = t.match(/^return\s+(.+)$/))) outLines.push(pad + 'return ' + mapExpr(r[1]));
      else if (mode === 'php' && (r = t.match(/^echo\s+(.+)$/))) outLines.push(pad + 'print(' + mapExpr(r[1]) + ')');
      else if (mode === 'csharp' && (r = t.match(/^Console\.WriteLine\((.*)\)$/))) outLines.push(pad + 'print(' + mapExpr(r[1]) + ')');
      else if (mode === 'java' && (r = t.match(/^System\.out\.println\((.*)\)$/))) outLines.push(pad + 'print(' + mapExpr(r[1]) + ')');
      else if ((r = t.match(/^(?:(?:int|string|String|double|float|bool|boolean|var)\s+)?\$?(\w+)\s*=\s*(.+)$/))) {
        outLines.push(pad + r[1] + ' = ' + mapExpr(r[2]));
      } else throw Error('Bu eğitim simülatöründe desteklenmeyen satır: ' + t);

      if (opened) indent++;
    }
    const res = runPython(outLines.join('\n'), { looseConcat: true });
    if (outEl) outEl.innerHTML = '<pre class="terminal">' + esc(res || 'Çıktı yok.') + '</pre>';
    return res;
  }

  // Güvenli SQL motoru
  function runSql(code) {
    const tables = {
      ogrenciler: [
        { id: 1, ad: 'Ece', sinif: '10-A', notu: 88, kulup: 'Robotik' },
        { id: 2, ad: 'Mert', sinif: '10-B', notu: 64, kulup: 'Yazılım' },
        { id: 3, ad: 'Deniz', sinif: '11-A', notu: 95, kulup: 'Yazılım' },
        { id: 4, ad: 'Ada', sinif: '11-B', notu: 91, kulup: 'Tasarım' },
        { id: 5, ad: 'Kerem', sinif: '9-A', notu: 76, kulup: 'Robotik' }
      ],
      urunler: [
        { id: 1, ad: 'Arduino UNO', kategori: 'Donanım', fiyat: 320, stok: 15 },
        { id: 2, ad: 'ESP32 Kartı', kategori: 'IoT', fiyat: 280, stok: 22 },
        { id: 3, ad: 'DHT11 Sensör', kategori: 'Sensör', fiyat: 65, stok: 40 },
        { id: 4, ad: 'Servo Motor', kategori: 'Robotik', fiyat: 110, stok: 18 }
      ]
    };
    const clean = code.trim().replace(/;$/, '').replace(/\s+/g, ' ');
    const m = clean.match(/^SELECT\s+(.+?)\s+FROM\s+(\w+)(?:\s+WHERE\s+(.+?))?(?:\s+ORDER\s+BY\s+(\w+)(?:\s+(ASC|DESC))?)?(?:\s+LIMIT\s+(\d+))?$/i);
    if (!m) {
      if (/^(INSERT|UPDATE|DELETE|CREATE)\b/i.test(clean)) return '✓ DML/DDL sorgusu sözdizimi doğrulandı:\n' + clean;
      throw Error('Geçerli bir SELECT ... FROM ogrenciler/urunler sorgusu yaz.');
    }
    const tblName = m[2].toLowerCase();
    const src = tables[tblName];
    if (!src) throw Error('Bilinmeyen tablo: ' + tblName + ' (kullanılabilir: ogrenciler, urunler)');
    let rows = src.slice();
    if (m[3]) {
      const cond = m[3].match(/^(\w+)\s*(>=|<=|!=|=|>|<)\s*(?:'([^']*)'|(\d+(?:\.\d+)?))$/i);
      if (!cond) throw Error('WHERE koşulu formatı: sutun >= 80 veya sutun = \'Yazılım\'');
      const col = cond[1].toLowerCase(), op = cond[2], rv = cond[3] !== undefined ? cond[3] : Number(cond[4]);
      rows = rows.filter(r => op === '=' ? r[col] == rv : op === '!=' ? r[col] != rv : op === '>=' ? r[col] >= rv : op === '<=' ? r[col] <= rv : op === '>' ? r[col] > rv : r[col] < rv);
    }
    if (m[4]) {
      const oc = m[4].toLowerCase(), dir = (m[5] || 'ASC').toUpperCase();
      rows.sort((a, b) => { const cmp = typeof a[oc] === 'number' ? a[oc] - b[oc] : String(a[oc]).localeCompare(String(b[oc]), 'tr'); return dir === 'DESC' ? -cmp : cmp; });
    }
    if (m[6]) rows = rows.slice(0, Number(m[6]));
    const cols = m[1].trim() === '*' ? Object.keys(src[0]) : m[1].split(',').map(x => x.trim().toLowerCase());
    return cols.join(' | ') + '\n' + rows.map(r => cols.map(c => r[c] ?? '').join(' | ')).join('\n');
  }

  // Arduino / Robotik / ESP32 IoT Simülatörü
  function runHardwareSim(mode, code, outEl) {
    const high = /digitalWrite\(\s*\d+\s*,\s*HIGH\s*\)/i.test(code);
    const pwm = code.match(/(?:analogWrite|ledcWrite)\(\s*(\d+)\s*,\s*(\d+)\s*\)/i);
    const servo = code.match(/servo\.write\(\s*(\d+)\s*\)/i);
    const wifi = code.match(/WiFi\.begin\(\s*"([^"]+)"/i);
    const mqtt = code.match(/mqtt\.publish\(\s*"([^"]+)"\s*,\s*"([^"]*)"/i);
    const logs = [...code.matchAll(/Serial\.println\(\s*"([^"]*)"\s*\)/g)].map(x => x[1]);

    const status = [];
    if (high) status.push('LED / Röle: AÇIK (HIGH)');
    if (pwm) status.push('PWM Pin ' + pwm[1] + ': ' + pwm[2] + '/255 (%' + Math.round(Number(pwm[2]) / 255 * 100) + ')');
    if (servo) status.push('Servo Açı: ' + Math.min(180, Number(servo[1])) + '°');
    if (wifi) status.push('Wi-Fi Bağlı: ' + wifi[1]);
    if (mqtt) status.push('MQTT Yayın → [' + mqtt[1] + '] = ' + mqtt[2]);
    if (!status.length && !logs.length) status.push('Simülatör hazır (digitalWrite, Serial.println, servo.write veya WiFi.begin kullan)');

    if (outEl) {
      outEl.innerHTML =
        '<div class="circuit"><div class="chip">' + (mode === 'iot' ? 'ESP32 IoT' : 'Arduino UNO') + '</div><span>━━━</span>' +
        '<div class="led ' + (high || pwm ? 'on' : '') + '"></div><span><strong>' + esc(status[0] || 'Hazır') + '</strong></span></div>' +
        '<pre class="terminal">' + esc(status.concat(logs).join('\n')) + '</pre>';
    }
    return status.concat(logs).join('\n');
  }

  // ==================== GÖRSEL / PARAMETRİK / VAKA LABORATUVARI ====================
  function renderVisualLab(container, item, kKey) {
    const mode = item.mode;
    const sim = item.sim || {};
    if (mode === 'case') {
      const opts = sim.options || [
        { text: 'Kurallara, güvenlik protokollerine ve meslek etiğine uygun adım atarım.', ok: true, exp: 'Doğru yaklaşım! Mesleki standartlar, güvenlik ve şeffaflık her zaman önceliklidir.' },
        { text: 'Zaman kazanmak için kontrol adımlarını atlayıp doğrudan uygularım.', ok: false, exp: 'Kontrol ve güvenlik adımlarını atlamak arıza, veri kaybı veya iş kazası riski doğurur.' },
        { text: 'Belgeleme yapmadan ve yetkisiz değişiklikle ilerlerim.', ok: false, exp: 'Kayıtsız ve yetkisiz işlemler hem kaliteyi hem hukuki/etik uyumu bozar.' }
      ];
      container.innerHTML =
        '<div class="m-case-box">' +
          '<p class="m-case-prompt">🎯 <strong>Uygulamalı Senaryo:</strong> ' + fmt(sim.scenario || ('"' + item.kazanim + '" kazanımını gerçek iş ortamında uygularken en doğru yaklaşım hangisidir?')) + '</p>' +
          '<div class="m-case-opts">' + opts.map((o, i) => '<button type="button" class="m-case-opt" data-case-opt="' + i + '">' + esc(o.text) + '</button>').join('') + '</div>' +
          '<div id="mCaseFb" class="feedback" role="status"></div>' +
        '</div>';
      container.querySelectorAll('[data-case-opt]').forEach(btn => {
        btn.onclick = () => {
          const o = opts[Number(btn.dataset.caseOpt)];
          container.querySelectorAll('[data-case-opt]').forEach(b => b.classList.remove('ok', 'bad'));
          btn.classList.add(o.ok ? 'ok' : 'bad');
          const fb = $('mCaseFb');
          fb.textContent = (o.ok ? '✓ Doğru karar! ' : '✗ Tekrar değerlendir: ') + o.exp;
          fb.className = 'feedback show ' + (o.ok ? 'good' : 'bad');
          if (o.ok) { store.done[kKey] = true; save(); updateSidebarDone(kKey); }
        };
      });
      return;
    }

    if (mode === 'cad') {
      const w0 = sim.w || 80, h0 = sim.h || 50, d0 = sim.d || 40, inf0 = sim.infill || 20;
      const promptHtml = sim.prompt ? '<p class="m-case-prompt" style="margin-bottom:12px">🎯 <strong>Tasarım Görevi:</strong> ' + fmt(sim.prompt) + '</p>' : '';
      container.innerHTML = promptHtml +
        '<div class="m-sim-grid">' +
          '<div class="m-sim-controls">' +
            '<div class="m-ctrl-row"><label>Genişlik (X): <b id="cadWVal">' + w0 + ' mm</b></label><input id="cadW" type="range" min="20" max="160" value="' + w0 + '"></div>' +
            '<div class="m-ctrl-row"><label>Yükseklik (Y): <b id="cadHVal">' + h0 + ' mm</b></label><input id="cadH" type="range" min="20" max="120" value="' + h0 + '"></div>' +
            '<div class="m-ctrl-row"><label>Derinlik (Z): <b id="cadDVal">' + d0 + ' mm</b></label><input id="cadD" type="range" min="10" max="100" value="' + d0 + '"></div>' +
            '<div class="m-ctrl-row"><label>Doluluk / Ölçek: <b id="cadSVal">%' + inf0 + '</b></label><input id="cadS" type="range" min="10" max="100" step="10" value="' + inf0 + '"></div>' +
            '<button type="button" class="primary" id="cadDoneBtn">✓ Parametrik Tasarımı Doğrula (+20 XP)</button>' +
            '<div id="cadFb" class="feedback" role="status"></div>' +
          '</div>' +
          '<div class="m-sim-stage" id="cadStage"></div>' +
        '</div>';
      const draw = () => {
        const w = +$('cadW').value, h = +$('cadH').value, d = +$('cadD').value, inf = +$('cadS').value;
        $('cadWVal').textContent = w + ' mm'; $('cadHVal').textContent = h + ' mm'; $('cadDVal').textContent = d + ' mm'; $('cadSVal').textContent = '%' + inf;
        const sc = Math.min(180 / (w + d), 120 / (h + d * 0.4));
        const a = w * sc, b = d * sc, z = h * sc, x = 160 - (a - b) / 2, y = 175;
        const f = [x, y], l = [x - b, y - b * 0.35], r = [x + a, y - a * 0.35], bk = [x + a - b, y - (a + b) * 0.35];
        const up = p => [p[0], p[1] - z];
        const pts = (...ps) => ps.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
        const vol = ((w * h * d) / 1000).toFixed(1);
        const mins = Math.max(8, Math.round((w * h * d / 1000) * (0.25 + inf / 140)));
        $('cadStage').innerHTML =
          '<svg class="lab-svg" viewBox="0 0 320 205"><polygon points="' + pts(f, l, up(l), up(f)) + '" fill="#0d9d86" stroke="#12303c"/>' +
          '<polygon points="' + pts(f, r, up(r), up(f)) + '" fill="#0d9d86" opacity=".72" stroke="#12303c"/>' +
          '<polygon points="' + pts(up(f), up(l), up(bk), up(r)) + '" fill="#5ee8ce" opacity=".68" stroke="#12303c"/></svg>' +
          '<div class="lab-metrics">' + w + '×' + h + '×' + d + ' mm • Hacim: ' + vol + ' cm³ • Tahmini 3B Baskı (%' + inf + ' doluluk): ~' + mins + ' dk</div>';
      };
      ['cadW', 'cadH', 'cadD', 'cadS'].forEach(id => $(id).oninput = draw);
      draw();
      $('cadDoneBtn').onclick = () => {
        store.done[kKey] = true; save(); updateSidebarDone(kKey);
        $('cadFb').textContent = '✓ Parametrik model ölçüleri ve hacim/baskı analizi doğrulandı! (+20 XP)';
        $('cadFb').className = 'feedback show good';
      };
      return;
    }

    if (mode === 'gfx') {
      const op0 = sim.op ?? 90, br0 = sim.br ?? 110, rot0 = sim.rot ?? 0, bl0 = sim.bl ?? 0;
      const lbl0 = sim.label || 'LittleCode GFX';
      const promptHtml = sim.prompt ? '<p class="m-case-prompt" style="margin-bottom:12px">🎨 <strong>Grafik Uygulama Görevi:</strong> ' + fmt(sim.prompt) + '</p>' : '';
      container.innerHTML = promptHtml +
        '<div class="m-sim-grid">' +
          '<div class="m-sim-controls">' +
            '<div class="m-ctrl-row"><label>Opaklık: <b id="gOpVal">%' + op0 + '</b></label><input id="gOp" type="range" min="15" max="100" value="' + op0 + '"></div>' +
            '<div class="m-ctrl-row"><label>Parlaklık / Kontrast: <b id="gBrVal">%' + br0 + '</b></label><input id="gBr" type="range" min="50" max="180" value="' + br0 + '"></div>' +
            '<div class="m-ctrl-row"><label>Döndürme (Transform): <b id="gRotVal">' + rot0 + '°</b></label><input id="gRot" type="range" min="-45" max="45" value="' + rot0 + '"></div>' +
            '<div class="m-ctrl-row"><label>Bulanıklık (Blur): <b id="gBlVal">' + bl0 + ' px</b></label><input id="gBl" type="range" min="0" max="8" step="0.5" value="' + bl0 + '"></div>' +
            '<button type="button" class="primary" id="gfxDoneBtn">✓ Katman &amp; Efekt Uygulamasını Doğrula (+20 XP)</button>' +
            '<div id="gfxFb" class="feedback" role="status"></div>' +
          '</div>' +
          '<div class="m-sim-stage" id="gfxStage" style="align-items:center"></div>' +
        '</div>';
      const draw = () => {
        const op = +$('gOp').value, br = +$('gBr').value, rot = +$('gRot').value, bl = +$('gBl').value;
        $('gOpVal').textContent = '%' + op; $('gBrVal').textContent = '%' + br; $('gRotVal').textContent = rot + '°'; $('gBlVal').textContent = bl + ' px';
        $('gfxStage').innerHTML =
          '<div style="width:220px;height:145px;border-radius:16px;background:linear-gradient(135deg,#4f46e5,#06b6d4,#10b981);display:grid;place-items:center;color:#fff;font-weight:800;font-size:17px;text-align:center;padding:12px;box-shadow:0 12px 26px rgba(15,23,42,.22);opacity:' + (op / 100) + ';filter:brightness(' + br + '%) blur(' + bl + 'px);transform:rotate(' + rot + 'deg);transition:transform .12s ease">' + esc(lbl0) + '</div>' +
          '<div class="lab-metrics">Opacity: ' + (op / 100).toFixed(2) + ' • Brightness: ' + br + '% • Rotate: ' + rot + '° • Blur: ' + bl + 'px</div>';
      };
      ['gOp', 'gBr', 'gRot', 'gBl'].forEach(id => $(id).oninput = draw);
      draw();
      $('gfxDoneBtn').onclick = () => {
        store.done[kKey] = true; save(); updateSidebarDone(kKey);
        $('gfxFb').textContent = '✓ Katman, filtre ve dönüştürme ayarları başarıyla uygulandı! (+20 XP)';
        $('gfxFb').className = 'feedback show good';
      };
      return;
    }

    if (mode === 'data') {
      const imp0 = sim.imp ?? 5000, clk0 = sim.clk ?? 320, cnv0 = sim.cnv ?? 48;
      const promptHtml = sim.prompt ? '<p class="m-case-prompt" style="margin-bottom:12px">📊 <strong>Analiz Görevi:</strong> ' + fmt(sim.prompt) + '</p>' : '';
      container.innerHTML = promptHtml +
        '<div class="m-sim-grid">' +
          '<div class="m-sim-controls">' +
            '<div class="m-ctrl-row"><label>Erişim / Gösterim: <b id="dImpVal">' + imp0 + '</b></label><input id="dImp" type="range" min="500" max="20000" step="500" value="' + imp0 + '"></div>' +
            '<div class="m-ctrl-row"><label>Tıklama: <b id="dClkVal">' + clk0 + '</b></label><input id="dClk" type="range" min="10" max="2000" step="10" value="' + clk0 + '"></div>' +
            '<div class="m-ctrl-row"><label>Etkileşim / Dönüşüm: <b id="dCnvVal">' + cnv0 + '</b></label><input id="dCnv" type="range" min="5" max="400" step="5" value="' + cnv0 + '"></div>' +
            '<button type="button" class="primary" id="dataDoneBtn">✓ Dijital Analiz Raporunu Doğrula (+20 XP)</button>' +
            '<div id="dataFb" class="feedback" role="status"></div>' +
          '</div>' +
          '<div class="m-sim-stage" id="dataStage"></div>' +
        '</div>';
      const draw = () => {
        const imp = +$('dImp').value, clk = Math.min(imp, +$('dClk').value), cnv = Math.min(clk, +$('dCnv').value);
        $('dImpVal').textContent = imp; $('dClkVal').textContent = clk; $('dCnvVal').textContent = cnv;
        const ctr = (clk / imp * 100).toFixed(2), conv = (cnv / Math.max(1, clk) * 100).toFixed(1);
        const w1 = 100, w2 = Math.max(8, Math.round(clk / imp * 100)), w3 = Math.max(5, Math.round(cnv / imp * 100));
        $('dataStage').innerHTML =
          '<div style="display:grid;gap:8px">' +
            '<div><small><strong>Gösterim:</strong> ' + imp + '</small><div class="mini-progress"><span style="width:' + w1 + '%;background:#2563eb"></span></div></div>' +
            '<div><small><strong>Tıklama (TO %' + ctr + '):</strong> ' + clk + '</small><div class="mini-progress"><span style="width:' + Math.min(100, w2 * 3) + '%;background:#087f70"></span></div></div>' +
            '<div><small><strong>Dönüşüm (%' + conv + '):</strong> ' + cnv + '</small><div class="mini-progress"><span style="width:' + Math.min(100, w3 * 6) + '%;background:#7c3aed"></span></div></div>' +
          '</div><div class="lab-metrics">Tıklama Oranı (CTR): %' + ctr + ' • Dönüşüm Oranı: %' + conv + '</div>';
      };
      ['dImp', 'dClk', 'dCnv'].forEach(id => $(id).oninput = draw);
      draw();
      $('dataDoneBtn').onclick = () => {
        store.done[kKey] = true; save(); updateSidebarDone(kKey);
        $('dataFb').textContent = '✓ Dijital pazarlama ve veri analizi hunisi doğrulandı! (+20 XP)';
        $('dataFb').className = 'feedback show good';
      };
      return;
    }

    // mode === 'net' (Donanım / OS / IPv4 / Güvenlik Laboratuvarı)
    const ip0 = sim.ip || '192.168.1.25', cidr0 = sim.cidr || 24, port0 = String(sim.port || '443');
    const promptHtml = sim.prompt ? '<p class="m-case-prompt" style="margin-bottom:12px">🖥️ <strong>Sistem &amp; Ağ Görevi:</strong> ' + fmt(sim.prompt) + '</p>' : '';
    container.innerHTML = promptHtml +
      '<div class="m-sim-grid">' +
        '<div class="m-sim-controls">' +
          '<div class="m-ctrl-row"><label>IPv4 Adresi (Örnek Ağ): </label><input id="netIp" type="text" value="' + esc(ip0) + '"></div>' +
          '<div class="m-ctrl-row"><label>Alt Ağ Maskesi (CIDR): <b id="netCidrVal">/' + cidr0 + '</b></label><input id="netCidr" type="range" min="24" max="30" value="' + cidr0 + '"></div>' +
          '<div class="m-ctrl-row"><label>Servis / Port Seç:</label><select id="netPort">' +
            '<option value="443"' + (port0 === '443' ? ' selected' : '') + '>HTTPS (443 — Şifreli Web)</option>' +
            '<option value="80"' + (port0 === '80' ? ' selected' : '') + '>HTTP (80 — Web)</option>' +
            '<option value="22"' + (port0 === '22' ? ' selected' : '') + '>SSH (22 — Güvenli Yönetim)</option>' +
            '<option value="53"' + (port0 === '53' ? ' selected' : '') + '>DNS (53 — Alan Adı Çözümleme)</option>' +
            '<option value="1883"' + (port0 === '1883' ? ' selected' : '') + '>MQTT (1883 — IoT Mesajlaşma)</option>' +
          '</select></div>' +
          '<button type="button" class="primary" id="netDoneBtn">✓ Ağ &amp; Sistem Analizini Doğrula (+20 XP)</button>' +
          '<div id="netFb" class="feedback" role="status"></div>' +
        '</div>' +
        '<div class="m-sim-stage" id="netStage"></div>' +
      '</div>';
    const draw = () => {
      const ip = $('netIp').value.trim(), cidr = +$('netCidr').value, port = $('netPort').value;
      $('netCidrVal').textContent = '/' + cidr;
      const hosts = Math.pow(2, 32 - cidr) - 2;
      const oct = ip.split('.').map(Number);
      const valid = oct.length === 4 && oct.every(n => Number.isInteger(n) && n >= 0 && n <= 255);
      const cls = !valid ? 'Geçersiz IPv4' : oct[0] <= 126 ? 'A Sınıfı' : oct[0] <= 191 ? 'B Sınıfı' : 'C Sınıfı';
      $('netStage').innerHTML = '<pre class="terminal">' + esc(
        'IPv4 Adresi : ' + ip + ' (' + cls + ')\n' +
        'CIDR Öneki  : /' + cidr + ' (Kullanılabilir Cihaz: ' + hosts + ')\n' +
        'İkilik (Bin): ' + (valid ? oct.map(n => n.toString(2).padStart(8, '0')).join('.') : '—') + '\n' +
        'Seçili Port : TCP/UDP ' + port + (port === '443' ? ' (TLS Güvenli)' : port === '22' ? ' (Şifreli Uzak Erişim)' : port === '1883' ? ' (IoT Broker)' : '')
      ) + '</pre>';
    };
    ['netIp', 'netCidr', 'netPort'].forEach(id => $(id).oninput = draw);
    draw();
    $('netDoneBtn').onclick = () => {
      store.done[kKey] = true; save(); updateSidebarDone(kKey);
      $('netFb').textContent = '✓ Sistem ve ağ yapılandırma uygulaması doğrulandı! (+20 XP)';
      $('netFb').className = 'feedback show good';
    };
  }

  function updateSidebarDone(kKey) {
    const btn = document.querySelector('[data-kkey="' + kKey + '"]');
    if (btn) {
      btn.classList.add('done');
      const dot = btn.querySelector('.m-kaz-dot');
      if (dot) dot.textContent = '✓';
    }
  }

  // ==================== HUB (13 DERS ANA EKRANI) ====================
  function renderHub(gradeFilter = 'all') {
    curCourseId = null;
    document.body.dataset.view = 'home';
    closeDrawer();
    $('mCrumb').textContent = 'LittleCode / Mesleki Derslerim';
    document.title = 'Mesleki Derslerim — LittleCode';
    if ($('mHubNavBtn')) { $('mHubNavBtn').classList.add('active'); $('mHubNavBtn').setAttribute('aria-current', 'page'); }
    try { if (location.hash && location.hash !== '#/') history.replaceState(null, '', '#/'); } catch {}

    const gs = globalStats();
    const ringC = 2 * Math.PI * 30;
    const ringOff = ringC * (1 - gs.pct / 100);
    const lastC = store.last ? COURSES.find(x => x.id === store.last.c) : null;
    const lastIt = lastC ? lastC.items[store.last.i] : null;
    const grades = ['9. Sınıf', '10. Sınıf', '11. Sınıf', 'Seçmeli'];

    const filtered = gradeFilter === 'all' ? COURSES : COURSES.filter(c => c.grade === gradeFilter);

    $('mContent').innerHTML =
      '<section class="hero home-hero">' +
        '<div class="home-hero-grid">' +
          '<div class="hero-main">' +
            '<div class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span>Bilişim Teknolojileri Alanı • MEB Yıllık Plan Uyumlu</div>' +
            '<h1>Mesleki Derslerim</h1>' +
            '<p>9, 10, 11. sınıf ve seçmeli meslek derslerinizin yıllık planlarındaki <strong>bütün kazanımlar</strong>; ayrıntılı konu anlatımı, etkileşimli kod/simülasyon laboratuvarı ve kazanım değerlendirme sorularıyla tek yerde.</p>' +
            '<div class="home-search-wrap" style="margin:14px 0">' +
              '<label class="cg-banner-search">' +
                '<span class="cg-search-ico" aria-hidden="true">⌕</span>' +
                '<input id="mSearchInput" type="search" placeholder="Ders, ünite veya 414 kazanım içinde ara..." aria-label="Ders, ünite veya kazanım ara" autocomplete="off">' +
                '<kbd>/</kbd>' +
              '</label>' +
              '<div id="mSearchResults" class="search-results home-search-results" role="region" aria-label="Arama sonuçları" hidden></div>' +
            '</div>' +
            '<div class="hero-actions">' +
              '<button type="button" class="hero-cta-primary" id="mResumeHeroBtn">' + (lastIt ? 'Kaldığın Kazanımla Devam Et →' : 'İlk Dersle Başla →') + '</button>' +
              '<a class="hero-cta-ghost" href="index.html">← LittleCode Derslerine Dön</a>' +
            '</div>' +
            '<div class="hero-badges">' +
              '<span class="hero-badge"><strong>' + gs.courses + '</strong> Meslek Dersi</span>' +
              '<span class="hero-badge"><strong>' + gs.units + '</strong> Öğrenme Birimi</span>' +
              '<span class="hero-badge"><strong>' + gs.total + '</strong> Eksiksiz Kazanım</span>' +
              '<span class="hero-badge"><strong>' + gs.total + '/' + gs.total + '</strong> Canlı Görsel &amp; Animasyon</span>' +
            '</div>' +
          '</div>' +
          '<div class="hero-dash">' +
            '<div class="hero-dash-top">' +
              '<div class="ring-wrap" role="img" aria-label="Tamamlanma yüzdesi ' + gs.pct + '">' +
                '<svg viewBox="0 0 72 72" width="72" height="72" aria-hidden="true"><circle class="ring-bg" cx="36" cy="36" r="30"></circle><circle class="ring-fg" cx="36" cy="36" r="30" stroke-dasharray="' + ringC.toFixed(1) + '" stroke-dashoffset="' + ringOff.toFixed(1) + '"></circle></svg>' +
                '<span class="ring-val">%' + gs.pct + '</span>' +
              '</div>' +
              '<div class="hero-dash-summary">' +
                '<span class="dash-kicker">Mesleki İlerlemen</span>' +
                '<strong>' + gs.done + ' / ' + gs.total + ' kazanım</strong>' +
                '<small>⚡ ' + store.xp + ' Mesleki Ders XP’si</small>' +
              '</div>' +
            '</div>' +
            (lastIt
              ? '<button type="button" class="continue-card hero-continue" id="mContinueCard" style="--c:' + lastC.color + '">' + courseLogo(lastC, 'module-icon') + '<span class="continue-text"><small>Kaldığın yerden devam et</small><b>' + esc(lastC.title) + ' • Kazanım ' + (store.last.i + 1) + '</b></span><span class="continue-go">→</span></button>'
              : '<button type="button" class="continue-card hero-continue" id="mQuickFirst" style="--c:' + (COURSES[0]?.color || '#087f70') + '">' + courseLogo(COURSES[0], 'module-icon') + '<span class="continue-text"><small>Hemen başla</small><b>' + esc(COURSES[0]?.title || 'Programlama Temelleri') + ' • 1. Kazanım</b></span><span class="continue-go">→</span></button>'
            ) +
          '</div>' +
        '</div>' +
      '</section>' +

      '<div class="tracks-toolbar">' +
        '<div class="home-filters" role="group" aria-label="Sınıf düzeyi filtresi">' +
          '<button type="button" class="filter-pill' + (gradeFilter === 'all' ? ' active' : '') + '" data-gfilter="all">✦ Tümü <span class="filter-cnt">' + COURSES.length + '</span></button>' +
          grades.map(g => {
            const cnt = COURSES.filter(c => c.grade === g).length;
            return '<button type="button" class="filter-pill' + (gradeFilter === g ? ' active' : '') + '" data-gfilter="' + esc(g) + '">' + esc(g) + ' <span class="filter-cnt">' + cnt + '</span></button>';
          }).join('') +
        '</div>' +
      '</div>' +

      '<div class="m-course-grid">' +
        filtered.map(c => {
          const st = courseStats(c);
          const units = [...new Set(c.items.map(x => x.unit))];
          const mm = MODE_META[c.defaultMode] || MODE_META.case;
          return '<article class="m-course-card" style="--c:' + c.color + '">' +
            '<div class="m-card-top">' +
              courseLogo(c, 'm-card-ico') +
              '<div><h3>' + esc(c.title) + '</h3>' +
                '<div class="m-card-badges">' +
                  '<span class="m-badge grade">' + esc(c.grade) + '</span>' +
                  '<span class="m-badge">' + esc(c.hours) + '</span>' +
                  '<span class="m-badge code">' + esc(mm.badge) + '</span>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<p>' + esc(c.desc) + '</p>' +
            '<div class="m-unit-preview">' +
              units.slice(0, 4).map(u => '<span class="m-unit-tag">' + esc(u) + '</span>').join('') +
              (units.length > 4 ? '<span class="m-unit-tag">+' + (units.length - 4) + ' birim</span>' : '') +
            '</div>' +
            '<div class="m-card-foot">' +
              '<div class="mini-progress"><span style="width:' + st.pct + '%"></span></div>' +
              '<small class="pct">' + st.done + '/' + st.total + '</small>' +
              '<button type="button" class="primary" data-open-course="' + esc(c.id) + '">' + (st.done ? 'Devam Et' : 'Dersi Aç') + '</button>' +
            '</div>' +
          '</article>';
        }).join('') +
      '</div>';

    // Yan menüde hızlı ders listesi (drawer açılırsa)
    $('mSideTree').innerHTML = COURSES.map(c => {
      const st = courseStats(c);
      return '<button type="button" class="nav-item" data-side-course="' + esc(c.id) + '" style="--c:' + c.color + '">' +
        courseLogo(c, 'module-icon') +
        '<span class="nav-item-main"><span class="nav-item-name">' + esc(c.title) + '</span><span class="nav-mini-bar"><span style="width:' + st.pct + '%"></span></span></span>' +
        '<span class="count">' + st.done + '/' + st.total + '</span></button>';
    }).join('');
    document.querySelectorAll('[data-side-course]').forEach(b => b.onclick = () => openCourse(b.dataset.sideCourse, 0));

    document.querySelectorAll('[data-gfilter]').forEach(b => b.onclick = () => renderHub(b.dataset.gfilter));
    document.querySelectorAll('[data-open-course]').forEach(b => b.onclick = () => openCourse(b.dataset.openCourse, 0));
    const goLast = () => lastIt ? openCourse(lastC.id, store.last.i) : (COURSES[0] && openCourse(COURSES[0].id, 0));
    if ($('mResumeHeroBtn')) $('mResumeHeroBtn').onclick = goLast;
    if ($('mContinueCard')) $('mContinueCard').onclick = goLast;
    if ($('mQuickFirst')) $('mQuickFirst').onclick = goLast;
    wireHubSearch();
  }

  let vpTimer = null, vdTimer = null;
  function stopVocAnims() {
    if (vpTimer) { clearInterval(vpTimer); vpTimer = null; }
    if (vdTimer) { clearInterval(vdTimer); vdTimer = null; }
  }

  function detectVisualKind(c, item) {
    const txt = (c.id + ' ' + c.title + ' ' + item.unit + ' ' + item.kazanim).toLocaleLowerCase('tr');
    if (/ağ|ip|tcp|http|sunucu|modem|router|switch|iletişim/.test(txt)) return 'network';
    if (/teknik resim|çizim|cad|tasarım uygulama|üretim|3b|projeksiyon|ölçü/.test(txt)) return 'cad';
    if (/donanım|işlemci|bellek|ram|anakart|işletim sistemi|kurulum|depolama/.test(txt)) return 'hardware';
    if (/robot|arduino|esp|iot|sensör|mikrodenetleyici|devre|nesnelerin/.test(txt)) return 'iot';
    if (/grafik|canlandırma|animasyon|maske|efekt|dijital tasarım|sosyal medya|e-ticaret/.test(txt)) return 'design';
    return 'code';
  }

  function renderVocPlateSvg(kind, pct, title) {
    const t = Math.max(0, Math.min(100, pct)) / 100;
    const grid = '<defs><pattern id="vp-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#dbe5f4" stroke-width="1"/></pattern></defs><rect width="760" height="250" fill="#f4f8ff"/><rect width="760" height="250" fill="url(#vp-grid)"/>';
    if (kind === 'network') {
      const px = 135 + t * 490;
      const stage = t < 0.35 ? 'İstemci → Anahtar (Çerçeve iletimi)' : t < 0.7 ? 'Anahtar → Ağ Geçidi (Yönlendirme)' : 'Ağ Geçidi → Sunucu (Hedef teslim)';
      return {
        caption: 'Ağda veri paketi akışı: ' + stage,
        svg: grid +
          '<line x1="135" y1="125" x2="625" y2="125" stroke="#16a37f" stroke-width="4" stroke-dasharray="8 6"/>' +
          '<g><rect x="55" y="85" width="120" height="80" rx="14" fill="#ffffff" stroke="#6845e5" stroke-width="2.5"/><text x="115" y="122" text-anchor="middle" font-size="14" font-weight="700" fill="#1a203a">İstemci</text><text x="115" y="142" text-anchor="middle" font-size="11" fill="#646d85">192.168.1.10</text></g>' +
          '<g><rect x="255" y="85" width="120" height="80" rx="14" fill="#ffffff" stroke="#087f70" stroke-width="2.5"/><text x="315" y="122" text-anchor="middle" font-size="14" font-weight="700" fill="#1a203a">Anahtar</text><text x="315" y="142" text-anchor="middle" font-size="11" fill="#646d85">Katman 2 Switch</text></g>' +
          '<g><rect x="445" y="85" width="120" height="80" rx="14" fill="#ffffff" stroke="#2563eb" stroke-width="2.5"/><text x="505" y="122" text-anchor="middle" font-size="14" font-weight="700" fill="#1a203a">Ağ Geçidi</text><text x="505" y="142" text-anchor="middle" font-size="11" fill="#646d85">Router / NAT</text></g>' +
          '<g><rect x="610" y="85" width="105" height="80" rx="14" fill="#eef2ff" stroke="#6845e5" stroke-width="2.5"/><text x="662" y="122" text-anchor="middle" font-size="14" font-weight="700" fill="#1a203a">Sunucu</text><text x="662" y="142" text-anchor="middle" font-size="11" fill="#646d85">HTTPS :443</text></g>' +
          '<g transform="translate(' + px.toFixed(1) + ',90)"><rect x="-36" y="-24" width="72" height="26" rx="8" fill="#fbbf24" stroke="#b45309" stroke-width="2"/><text x="0" y="-7" text-anchor="middle" font-size="11" font-weight="800" fill="#451a03">Veri Paketi</text><circle cx="0" cy="35" r="8" fill="#f59e0b" stroke="#fff" stroke-width="2.5"/></g>'
      };
    }
    if (kind === 'cad') {
      const dimW = Math.round(40 + t * 40);
      const rw = 140 + t * 110;
      const rx = 210 - rw / 2;
      return {
        caption: 'Ortografik teknik çizim önizlemesi — Ölçü genişliği: ' + dimW + ' mm (sürekli kenar, kesik gizli çizgi, eksen çizgisi)',
        svg: grid +
          '<rect x="' + rx.toFixed(1) + '" y="68" width="' + rw.toFixed(1) + '" height="114" fill="#ffffff" stroke="#1a203a" stroke-width="3"/>' +
          '<line x1="' + (rx + 28).toFixed(1) + '" y1="68" x2="' + (rx + 28).toFixed(1) + '" y2="182" stroke="#2563eb" stroke-width="2" stroke-dasharray="7 5"/>' +
          '<line x1="' + (rx + rw - 28).toFixed(1) + '" y1="68" x2="' + (rx + rw - 28).toFixed(1) + '" y2="182" stroke="#2563eb" stroke-width="2" stroke-dasharray="7 5"/>' +
          '<circle cx="210" cy="125" r="24" fill="#eef6ff" stroke="#1a203a" stroke-width="2.5"/>' +
          '<line x1="170" y1="125" x2="250" y2="125" stroke="#16a37f" stroke-width="1.8" stroke-dasharray="14 4 3 4"/>' +
          '<line x1="210" y1="54" x2="210" y2="196" stroke="#16a37f" stroke-width="1.8" stroke-dasharray="14 4 3 4"/>' +
          '<line x1="' + rx.toFixed(1) + '" y1="205" x2="' + (rx + rw).toFixed(1) + '" y2="205" stroke="#6845e5" stroke-width="2"/>' +
          '<text x="210" y="224" text-anchor="middle" font-size="13" font-weight="700" fill="#6845e5">' + dimW + ' mm</text>' +
          '<rect x="445" y="46" width="275" height="158" rx="14" fill="#ffffff" stroke="#dbe5f4" stroke-width="2"/>' +
          '<text x="465" y="74" font-size="13" font-weight="800" fill="#1a203a">Çizgi Türleri Açıklaması</text>' +
          '<line x1="465" y1="102" x2="525" y2="102" stroke="#1a203a" stroke-width="3"/><text x="536" y="106" font-size="12" fill="#334155">Görünür kenar (sürekli)</text>' +
          '<line x1="465" y1="134" x2="525" y2="134" stroke="#2563eb" stroke-width="2" stroke-dasharray="7 5"/><text x="536" y="138" font-size="12" fill="#334155">Gizli kenar (kesik)</text>' +
          '<line x1="465" y1="166" x2="525" y2="166" stroke="#16a37f" stroke-width="2" stroke-dasharray="14 4 3 4"/><text x="536" y="170" font-size="12" fill="#334155">Eksen çizgisi (uzun-kısa)</text>'
      };
    }
    if (kind === 'iot') {
      const pwm = Math.round(t * 255);
      const glow = (0.2 + t * 0.8).toFixed(2);
      const sigX = 165 + t * 395;
      return {
        caption: 'Sensör → Mikrodenetleyici → Aktüatör sinyal akışı (PWM görev oranı: ' + pwm + '/255)',
        svg: grid +
          '<line x1="165" y1="125" x2="585" y2="125" stroke="#0891b2" stroke-width="4" stroke-dasharray="7 5"/>' +
          '<rect x="55" y="80" width="135" height="90" rx="14" fill="#ffffff" stroke="#0891b2" stroke-width="2.5"/><text x="122" y="118" text-anchor="middle" font-size="14" font-weight="700" fill="#1a203a">Sensör</text><text x="122" y="140" text-anchor="middle" font-size="12" fill="#0891b2">Girdi: %' + Math.round(pct) + '</text>' +
          '<rect x="295" y="72" width="165" height="106" rx="16" fill="#1d233d" stroke="#6845e5" stroke-width="3"/><text x="377" y="116" text-anchor="middle" font-size="14" font-weight="800" fill="#ffffff">ESP32 / Arduino</text><text x="377" y="138" text-anchor="middle" font-size="11.5" fill="#c4b5fd">PWM Çıkış: ' + pwm + '</text>' +
          '<rect x="565" y="80" width="135" height="90" rx="14" fill="#ffffff" stroke="#16a37f" stroke-width="2.5"/><circle cx="632" cy="112" r="18" fill="#ef4444" opacity="' + glow + '" stroke="#b91c1c" stroke-width="2"/><text x="632" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="#1a203a">LED / Aktüatör</text>' +
          '<circle cx="' + sigX.toFixed(1) + '" cy="125" r="9" fill="#6845e5" stroke="#fff" stroke-width="2.5"/>'
      };
    }
    if (kind === 'hardware') {
      const busX = 155 + t * 440;
      return {
        caption: 'Sistem veri yolu (Bus) akışı: Depolama → RAM → İşlemci (CPU) → Çıkış birimi (%' + Math.round(pct) + ')',
        svg: grid +
          '<line x1="150" y1="125" x2="610" y2="125" stroke="#6845e5" stroke-width="5"/>' +
          '<rect x="48" y="82" width="122" height="86" rx="14" fill="#fff" stroke="#475569" stroke-width="2.5"/><text x="109" y="120" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1a203a">SSD / Disk</text><text x="109" y="140" text-anchor="middle" font-size="11" fill="#646d85">Kalıcı Bellek</text>' +
          '<rect x="232" y="82" width="122" height="86" rx="14" fill="#fff" stroke="#087f70" stroke-width="2.5"/><text x="293" y="120" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1a203a">RAM</text><text x="293" y="140" text-anchor="middle" font-size="11" fill="#646d85">Geçici Bellek</text>' +
          '<rect x="416" y="76" width="130" height="98" rx="14" fill="#eef2ff" stroke="#6845e5" stroke-width="3"/><text x="481" y="120" text-anchor="middle" font-size="14" font-weight="800" fill="#4c1d95">CPU (İşlemci)</text><text x="481" y="140" text-anchor="middle" font-size="11" fill="#6845e5">ALU + Kontrol</text>' +
          '<rect x="598" y="82" width="114" height="86" rx="14" fill="#fff" stroke="#2563eb" stroke-width="2.5"/><text x="655" y="120" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1a203a">G/Ç Birimi</text><text x="655" y="140" text-anchor="middle" font-size="11" fill="#646d85">Ekran / Ses</text>' +
          '<rect x="' + (busX - 24).toFixed(1) + '" y="109" width="48" height="32" rx="8" fill="#6845e5"/><text x="' + busX.toFixed(1) + '" y="129" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">DATA</text>'
      };
    }
    const cx = 130 + t * 500;
    const labels = kind === 'design'
      ? [['Planlama', 'Hedef & Konsept'], ['Katman / Tasarım', 'Görsel Düzen'], ['Efekt & Hareket', 'Animasyon'], ['Yayınlama', 'Dışa Aktarım']]
      : [['Girdi (Input)', 'Veri & Parametre'], ['İşlem (Process)', 'Algoritma / Mantık'], ['Doğrulama', 'Test & Kontrol'], ['Çıktı (Output)', 'Sonuç & Arayüz']];
    return {
      caption: String(title || 'Süreç') + ' — etkileşimli akış gösterimi (%' + Math.round(pct) + ')',
      svg: grid +
        '<line x1="120" y1="125" x2="640" y2="125" stroke="#6845e5" stroke-width="3.5" stroke-dasharray="8 6"/>' +
        labels.map((lb, idx) => {
          const x = 52 + idx * 172;
          const active = Math.abs(t - idx / 3) < 0.22;
          return '<g><rect x="' + x + '" y="82" width="144" height="86" rx="14" fill="' + (active ? '#f0ecff' : '#ffffff') + '" stroke="' + (active ? '#6845e5' : '#cbd5e1') + '" stroke-width="' + (active ? '3' : '2') + '"/>' +
            '<text x="' + (x + 72) + '" y="119" text-anchor="middle" font-size="13" font-weight="800" fill="#1a203a">' + lb[0] + '</text>' +
            '<text x="' + (x + 72) + '" y="139" text-anchor="middle" font-size="11" fill="#646d85">' + lb[1] + '</text></g>';
        }).join('') +
        '<circle cx="' + cx.toFixed(1) + '" cy="125" r="9" fill="#6845e5" stroke="#fff" stroke-width="2.5"/>'
    };
  }

  function buildVisualStagesHtml(c, item) {
    const kind = detectVisualKind(c, item);
    const topics = (item.topics && item.topics.length ? item.topics : (item.points || [])).slice(0, 4);
    const stepLabels = [
      topics[0] || item.unit || 'Kavramı Tanı',
      topics[1] || 'Yapıyı ve Kuralları İncele',
      topics[2] || 'Örneği Uygulayarak Dene',
      topics[3] || 'Sonucu Doğrula ve Değerlendir'
    ];
    const plate0 = renderVocPlateSvg(kind, 45, item.unit || c.title);
    return '<div class="voc-visuals-stack">' +
      '<figure class="voc-plate" aria-label="Temsili canlı çizim">' +
        '<div class="vp-header"><div><span class="vp-kicker">TEMSİLİ CANLI ÇİZİM</span><strong>' + esc(item.unit) + '</strong></div><span class="vp-badge">Etkileşimli</span></div>' +
        '<div class="vp-stage"><svg class="vp-svg" id="vpSvg" viewBox="0 0 760 250" role="img" aria-label="' + esc(item.unit) + ' canlı gösterimi">' + plate0.svg + '</svg></div>' +
        '<figcaption class="vp-controls">' +
          '<span id="vpCaption" class="vp-caption">' + esc(plate0.caption) + '</span>' +
          '<div class="vp-ctrl-bar">' +
            '<label class="vp-slider-lbl">Görsel durumu <input id="vpRange" type="range" min="0" max="100" value="45"><strong id="vpOut">%45</strong></label>' +
            '<button type="button" class="secondary sm" id="vpPlayBtn">▶ Gösterimi oynat</button>' +
          '</div>' +
        '</figcaption>' +
      '</figure>' +
      '<figure class="vd-wrap" aria-label="4 adımlı görsel anlatım ve animasyon">' +
        '<div class="vd-head"><div><span class="vp-kicker">GÖRSEL ANLATIM · İŞLEYİŞ ŞEMASI</span><strong>' + esc(c.title) + ' — Adım Adım Akış</strong></div><span class="vp-badge">4 adım</span></div>' +
        '<div class="vd-nodes" id="vdNodes">' +
          stepLabels.map((lbl, i) =>
            '<button type="button" class="vd-node' + (i === 0 ? ' is-active' : '') + '" data-vd-step="' + i + '">' +
              '<span class="vd-step-num">' + (i + 1) + '</span>' +
              '<b>Adım ' + (i + 1) + '</b>' +
              '<small>' + esc(String(lbl).replace(/\*\*/g, '').slice(0, 74)) + '</small>' +
            '</button>'
          ).join('') +
        '</div>' +
        '<div class="vd-bar">' +
          '<span class="vd-indicator" id="vdIndicator">1 / 4 · ' + esc(String(stepLabels[0]).replace(/\*\*/g, '').slice(0, 60)) + '</span>' +
          '<div class="vd-btns">' +
            '<button type="button" class="secondary sm" id="vdPlayBtn">▶ Animasyonu oynat</button>' +
            '<button type="button" class="secondary sm" id="vdPrevBtn">← Önceki</button>' +
            '<button type="button" class="secondary sm" id="vdNextBtn">Sonraki →</button>' +
            '<button type="button" class="secondary sm" id="vdResetBtn">↺ Başa dön</button>' +
          '</div>' +
        '</div>' +
      '</figure>' +
    '</div>';
  }

  function wireVisualStages(c, item) {
    stopVocAnims();
    const kind = detectVisualKind(c, item);
    const range = $('vpRange'), svg = $('vpSvg'), cap = $('vpCaption'), out = $('vpOut'), play = $('vpPlayBtn');
    const paintPlate = v => {
      const p = renderVocPlateSvg(kind, v, item.unit || c.title);
      if (svg) svg.innerHTML = p.svg;
      if (cap) cap.textContent = p.caption;
      if (out) out.textContent = '%' + Math.round(v);
    };
    if (range) range.oninput = () => paintPlate(Number(range.value));
    if (play && range) {
      play.onclick = () => {
        if (vpTimer) { clearInterval(vpTimer); vpTimer = null; play.textContent = '▶ Gösterimi oynat'; return; }
        play.textContent = '⏸ Duraklat';
        vpTimer = setInterval(() => {
          if (!document.body.contains(range)) { stopVocAnims(); return; }
          const next = (Number(range.value) + 4) % 101;
          range.value = String(next);
          paintPlate(next);
        }, 120);
      };
    }

    const nodes = [...document.querySelectorAll('#vdNodes .vd-node')];
    const ind = $('vdIndicator');
    let curStep = 0;
    const setStep = s => {
      curStep = (s + nodes.length) % nodes.length;
      nodes.forEach((n, i) => n.classList.toggle('is-active', i === curStep));
      if (ind && nodes[curStep]) {
        const sm = nodes[curStep].querySelector('small')?.textContent || '';
        ind.textContent = (curStep + 1) + ' / ' + nodes.length + ' · ' + sm;
      }
    };
    nodes.forEach((n, i) => { n.onclick = () => setStep(i); });
    if ($('vdPrevBtn')) $('vdPrevBtn').onclick = () => setStep(curStep - 1);
    if ($('vdNextBtn')) $('vdNextBtn').onclick = () => setStep(curStep + 1);
    if ($('vdResetBtn')) $('vdResetBtn').onclick = () => { if (vdTimer) { clearInterval(vdTimer); vdTimer = null; if ($('vdPlayBtn')) $('vdPlayBtn').textContent = '▶ Animasyonu oynat'; } setStep(0); };
    if ($('vdPlayBtn')) {
      $('vdPlayBtn').onclick = () => {
        if (vdTimer) { clearInterval(vdTimer); vdTimer = null; $('vdPlayBtn').textContent = '▶ Animasyonu oynat'; return; }
        $('vdPlayBtn').textContent = '⏸ Duraklat';
        vdTimer = setInterval(() => {
          if (!document.body.contains($('vdNodes'))) { stopVocAnims(); return; }
          setStep(curStep + 1);
        }, 1500);
      };
    }
  }

  // ==================== DERS & KAZANIM ÇALIŞMA EKRANI ====================
  function renderSidebarForCourse(c) {
    const units = [];
    const byUnit = new Map();
    c.items.forEach((it, i) => {
      if (!byUnit.has(it.unit)) { byUnit.set(it.unit, []); units.push(it.unit); }
      byUnit.get(it.unit).push({ it, i });
    });
    const curUnit = c.items[curKIdx]?.unit;

    $('mSideTree').innerHTML =
      '<select class="m-course-switch" id="mCourseSwitch" aria-label="Ders değiştir">' +
        COURSES.map(x => '<option value="' + esc(x.id) + '"' + (x.id === c.id ? ' selected' : '') + '>' + esc(x.grade) + ' • ' + esc(x.title) + ' (' + x.items.length + ')</option>').join('') +
      '</select>' +
      units.map((u, ui) => {
        const list = byUnit.get(u);
        const doneU = list.filter(x => isKazDone(c.id, x.i)).length;
        const collapsed = u !== curUnit ? ' collapsed' : '';
        return '<div class="m-unit-group' + collapsed + '" data-ugroup="' + ui + '">' +
          '<button type="button" class="m-unit-head" data-utoggle="' + ui + '"><span>' + (ui + 1) + '. ' + esc(u) + '</span><span class="m-unit-cnt">' + doneU + '/' + list.length + '</span></button>' +
          '<div class="m-unit-items">' +
            list.map(({ it, i }) => {
              const kk = kazKey(c.id, i);
              const done = isKazDone(c.id, i);
              return '<button type="button" class="m-kaz-btn' + (i === curKIdx ? ' active' : '') + (done ? ' done' : '') + '" data-kidx="' + i + '" data-kkey="' + esc(kk) + '">' +
                '<span class="m-kaz-dot">' + (done ? '✓' : (i + 1)) + '</span><span>' + esc(it.kazanim) + '</span></button>';
            }).join('') +
          '</div></div>';
      }).join('');

    $('mCourseSwitch').onchange = e => openCourse(e.target.value, 0);
    document.querySelectorAll('[data-utoggle]').forEach(b => {
      b.onclick = () => b.parentElement.classList.toggle('collapsed');
    });
    document.querySelectorAll('[data-kidx]').forEach(b => {
      b.onclick = () => { openCourse(c.id, Number(b.dataset.kidx)); closeDrawer(); };
    });
  }

  function openCourse(courseId, kIdx = 0) {
    const c = COURSES.find(x => x.id === courseId);
    if (!c) { renderHub(); return; }
    curCourseId = c.id;
    curKIdx = Math.min(Math.max(kIdx, 0), c.items.length - 1);
    store.last = { c: c.id, i: curKIdx };
    save();

    document.body.dataset.view = 'course';
    if ($('mHubNavBtn')) { $('mHubNavBtn').classList.add('active'); $('mHubNavBtn').setAttribute('aria-current', 'page'); }
    const item = c.items[curKIdx];
    const kk = kazKey(c.id, curKIdx);
    const mode = item.mode || c.defaultMode || 'case';
    const isCode = CODE_MODES.has(mode);
    const mm = MODE_META[mode] || MODE_META.case;
    const st = courseStats(c);

    $('mCrumb').textContent = 'Mesleki Derslerim / ' + c.title + ' / Kazanım ' + (curKIdx + 1) + ' / ' + c.items.length;
    document.title = 'Kazanım ' + (curKIdx + 1) + ' • ' + c.title + ' — LittleCode';
    try { history.replaceState(null, '', '#/' + c.id + '/' + (curKIdx + 1)); } catch {}

    renderSidebarForCourse(c);

    const qs = item.eval || [];
    const evalHtml = qs.map((q, qi) => {
      const qKey = kk + ':q' + qi;
      const solved = Boolean(store.evals[qKey]);
      return '<div class="m-eval-card" data-qcard="' + qi + '">' +
        '<h3>Soru ' + (qi + 1) + ': ' + esc(q.q) + '</h3>' +
        '<div class="quiz-opts">' +
          q.opts.map((opt, oi) => '<button type="button" class="quiz-opt' + (solved && oi === q.ans ? ' correct' : '') + '" data-eq="' + qi + '" data-ea="' + oi + '"><span class="opt-letter" aria-hidden="true">' + 'ABCD'[oi] + '</span>' + esc(opt) + '</button>').join('') +
        '</div>' +
        '<div class="quiz-exp' + (solved ? ' show' : '') + '" id="mQexp-' + qi + '">' + (solved ? '✓ <strong>Doğru!</strong> ' + fmt(q.exp) : '') + '</div>' +
      '</div>';
    }).join('');

    const labSectionHtml = isCode
      ? '<div class="example">' +
          '<div class="example-container"><div class="example-head">ÖRNEK KOD <span>' + esc(mm.file) + '</span></div><pre id="mExCode">' + esc(item.example || item.solution || '') + '</pre></div>' +
          '<div class="example-container"><div class="example-head">ÖRNEK ÇIKTI</div><div class="example-result" id="mExOut"></div></div>' +
        '</div>' +
        '<div class="tools" style="margin:10px 0 14px"><button type="button" class="secondary" id="mLoadEx">↗ Örneği Editöre Aktar</button></div>' +
        '<div class="task"><span class="task-icon">◎</span><div><b>Kodlama Görevin (Kendini Dene)</b><p>' + fmt(item.task || 'Örnek kodu inceleyip kendi değerlerinle çalıştır ve çıktıyı doğrula.') + '</p></div></div>' +
        '<div class="lab">' +
          '<div class="editor"><div class="lab-head"><span><span class="dots">●●●</span> ' + esc(mm.file) + '</span><span>Ctrl+Enter: Çalıştır</span></div><textarea id="mCode" aria-label="Kod editörü" spellcheck="false"></textarea></div>' +
          '<div class="output"><div class="lab-head"><span>' + (mode === 'html' || mode === 'css' ? 'GÜVENLİ ÖNİZLEME' : mode === 'arduino' || mode === 'iot' ? 'DEVRE / IoT SİMÜLASYONU' : 'ÇIKTI KONSOLU') + '</span></div><div class="output-body" id="mOut"></div></div>' +
        '</div>' +
        '<div class="tools">' +
          '<button type="button" class="primary run" id="mRunBtn">▶ Çalıştır</button>' +
          '<button type="button" class="primary" id="mVerifyBtn">✓ Görevi Kontrol Et (+20 XP)</button>' +
          '<button type="button" class="secondary" id="mHintBtn">💡 İpucu</button>' +
          '<button type="button" class="secondary" id="mSolBtn">👁 Çözümü Göster</button>' +
          '<button type="button" class="secondary" id="mResetBtn">↺ Başa Al</button>' +
          '<button type="button" class="secondary" id="mCopyBtn">📋 Kopyala</button>' +
        '</div>' +
        '<div id="mLabFb" class="feedback" role="status"></div>' +
        '<div id="mSolBox" class="solution-box"><div class="solution-head"><span>Örnek Çözüm</span><button type="button" class="secondary" id="mApplySol">Editöre Uygula</button></div><pre>' + esc(item.solution || item.example || '') + '</pre></div>'
      : '<div id="mVisualLab"></div>';

    $('mContent').innerHTML =
      '<section class="m-kaz-hero" style="--c:' + c.color + '">' +
        '<div class="m-kaz-meta">' +
          '<span class="m-badge grade">' + esc(c.grade) + ' • ' + esc(c.title) + '</span>' +
          '<span class="m-badge">Öğrenme Birimi: ' + esc(item.unit) + '</span>' +
          '<span class="m-badge">Kazanım ' + (curKIdx + 1) + ' / ' + c.items.length + '</span>' +
          '<span class="m-badge code">' + esc(mm.badge) + '</span>' +
          (isKazDone(c.id, curKIdx) ? '<span class="done-pill">✓ Tamamlandı</span>' : '') +
        '</div>' +
        '<h1>' + esc(item.kazanim) + '</h1>' +
        '<div class="m-topic-chips">' + (item.topics || []).slice(0, 8).map(t => '<span class="m-topic-chip">' + esc(t) + '</span>').join('') + '</div>' +
        '<div style="display:flex;align-items:center;gap:12px;margin-top:14px;flex-wrap:wrap">' +
          '<div class="mini-progress" style="max-width:260px"><span style="width:' + st.pct + '%;background:' + c.color + '"></span></div>' +
          '<small class="muted"><strong>Ders ilerlemesi:</strong> ' + st.done + ' / ' + st.total + ' kazanım (%' + st.pct + ')</small>' +
          (c.proUrl ? '<a class="secondary sm" href="' + esc(c.proUrl) + '" style="margin-left:auto">🚀 İlgili Pro Stüdyo</a>' : '') +
        '</div>' +
      '</section>' +

      '<div class="m-section-nav">' +
        '<a class="m-sec-pill" href="#sec-anlatim">1. Konu Anlatımı &amp; Canlı Görsel</a>' +
        '<a class="m-sec-pill" href="#sec-uygulama">2. İnteraktif Örnek &amp; Uygulama</a>' +
        '<a class="m-sec-pill" href="#sec-degerlendirme">3. Değerlendirme (' + qs.length + ' Soru)</a>' +
      '</div>' +

      '<section class="panel" id="sec-anlatim">' +
        '<div class="lesson-top"><span class="step">1</span><h2>Konu Anlatımı ve Görsel Gösterim</h2><small>' + esc(item.unit) + '</small><a class="secondary sm jump-lab-btn" href="#sec-uygulama" style="text-decoration:none">⚡ Uygulama alanına geç ↓</a></div>' +
        '<p class="theory">' + fmt(item.theory) + '</p>' +
        buildVisualStagesHtml(c, item) +
        '<div class="theory-grid">' +
          '<div class="concept-box"><h3>Temel Kavramlar ve Kurallar</h3><ul>' + (item.points || []).map(p => '<li>' + fmt(p) + '</li>').join('') + '</ul></div>' +
          (item.tip ? '<div class="tip-box"><h3>Atölye &amp; Sınav İpucu</h3><p>' + fmt(item.tip) + '</p></div>' : '') +
        '</div>' +
        '<div id="v43MeslekiPedagogyHost"></div>' +
      '</section>' +

      '<section class="panel" id="sec-uygulama">' +
        '<div class="lesson-top"><span class="step">2</span><h2>İnteraktif Örnek ve Uygulama</h2><small>' + esc(mm.label) + '</small></div>' +
        labSectionHtml +
      '</section>' +

      '<section class="panel" id="sec-degerlendirme">' +
        '<div class="lesson-top"><span class="step">3</span><h2>Kazanım Değerlendirmesi</h2><small>+10 XP / doğru yanıt</small></div>' +
        '<div class="m-eval-list" style="margin-top:14px">' + evalHtml + '</div>' +
      '</section>' +

      '<div class="bottom">' +
        '<button type="button" class="secondary" id="mPrevBtn"' + (curKIdx === 0 ? ' disabled' : '') + '>← Önceki Kazanım</button>' +
        '<button type="button" class="secondary" id="mBackHubBtn">🎓 Tüm Mesleki Dersler</button>' +
        '<button type="button" class="primary" id="mNextBtn">' + (curKIdx === c.items.length - 1 ? 'Ders Listesine Dön →' : 'Sonraki Kazanım →') + '</button>' +
      '</div>';

    wireVisualStages(c, item);
    window.LCV42Pedagogy?.renderMeslekiPedagogy?.($('v43MeslekiPedagogyHost'), c, item);
    // Kod laboratuvarını bağla
    if (isCode) {
      const exCode = item.example || item.solution || '';
      const exOut = $('mExOut');
      if (mode === 'html' || mode === 'css') renderSandboxedFrame(exOut, mode, exCode);
      else exOut.innerHTML = '<pre class="terminal">' + esc(item.exampleOut || 'Örneği editöre aktarıp çalıştırarak canlı çıktıyı gör.') + '</pre>';

      const ed = $('mCode');
      ed.value = store.drafts[kk] ?? item.starter ?? exCode;
      ed.oninput = () => { store.drafts[kk] = ed.value; save(); };
      if (window.LCCodeAssist) window.LCCodeAssist.attach(ed, (mode === 'iot' || mode === 'arduino') ? 'board' : mode, () => mode === 'iot' ? 'esp' : 'uno');
      ed.onkeydown = e => {
        if (e.key === 'Tab') { e.preventDefault(); ed.setRangeText('  ', ed.selectionStart, ed.selectionEnd, 'end'); ed.dispatchEvent(new Event('input')); }
        else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); runCode(false); }
      };

      async function runCode(verify) {
        const tok = ++runJob;
        const code = ed.value;
        const outEl = $('mOut');
        let out = '';
        if (window.LCCodeAssist) window.LCCodeAssist.report(ed);
        try {
          if (mode === 'html' || mode === 'css') { renderSandboxedFrame(outEl, mode, code); out = code; }
          else if (mode === 'js') { outEl.innerHTML = '<pre class="terminal">Çalıştırılıyor...</pre>'; out = await runJsWorker(code); if (tok !== runJob) return; outEl.innerHTML = '<pre class="terminal">' + esc(out || 'Çıktı yok.') + '</pre>'; }
          else if (mode === 'python') { out = runPython(code); outEl.innerHTML = '<pre class="terminal">' + esc(out || 'Çıktı yok.') + '</pre>'; }
          else if (mode === 'sql') { out = runSql(code); outEl.innerHTML = '<pre class="terminal">' + esc(out || 'Sonuç yok.') + '</pre>'; }
          else if (mode === 'arduino' || mode === 'iot') { out = runHardwareSim(mode, code, outEl); }
          else { out = runCompiledSim(mode, code, outEl); }

          if (verify) {
            const chk = item.check || {};
            let ok = true;
            if (chk.contains && !chk.contains.every(s => code.toLowerCase().includes(s.toLowerCase()))) ok = false;
            if (chk.outContains && !chk.outContains.every(s => out.toLowerCase().includes(s.toLowerCase()))) ok = false;
            if (!chk.contains && !chk.outContains) ok = code.trim().length >= 8;
            const fb = $('mLabFb');
            if (ok) {
              store.done[kk] = true; save(); updateSidebarDone(kk);
              fb.textContent = '✓ Harika! Kodlama görevi başarıyla doğrulandı (+20 XP).';
              fb.className = 'feedback show good';
            } else {
              fb.textContent = 'Henüz hedefe ulaşmadın. Görev yönergesini ve ipucunu kontrol edip tekrar dene.';
              fb.className = 'feedback show bad';
            }
          }
        } catch (err) {
          if (tok !== runJob) return;
          outEl.innerHTML = '<pre class="terminal">Hata: ' + esc(err.message) + '</pre>';
          if (window.LCCodeAssist) window.LCCodeAssist.report(ed, err.message);
          if (verify) {
            $('mLabFb').textContent = 'Kod hatası: ' + err.message;
            $('mLabFb').className = 'feedback show bad';
          }
        }
      }

      $('mLoadEx').onclick = () => { ed.value = exCode; ed.dispatchEvent(new Event('input')); runCode(false); };
      $('mRunBtn').onclick = () => runCode(false);
      $('mVerifyBtn').onclick = () => runCode(true);
      $('mHintBtn').onclick = () => { $('mLabFb').textContent = '💡 İpucu: ' + (item.hint || 'Örnek koddaki yapıyı inceleyip görevdeki değerlere uyarla.'); $('mLabFb').className = 'feedback show info'; };
      $('mSolBtn').onclick = () => $('mSolBox').classList.toggle('show');
      $('mApplySol').onclick = () => { ed.value = item.solution || exCode; ed.dispatchEvent(new Event('input')); runCode(false); };
      $('mResetBtn').onclick = () => { ed.value = item.starter || exCode; ed.dispatchEvent(new Event('input')); runCode(false); };
      $('mCopyBtn').onclick = async () => { try { await navigator.clipboard.writeText(ed.value); $('mLabFb').textContent = 'Kod panoya kopyalandı.'; $('mLabFb').className = 'feedback show good'; } catch {} };
      runCode(false);
    } else {
      renderVisualLab($('mVisualLab'), item, kk);
    }

    // Değerlendirme sorularını bağla
    document.querySelectorAll('[data-eq]').forEach(btn => {
      btn.onclick = () => {
        const qi = +btn.dataset.eq, oi = +btn.dataset.ea, q = qs[qi];
        const card = document.querySelector('[data-qcard="' + qi + '"]');
        card.querySelectorAll('.quiz-opt').forEach(b => b.classList.remove('correct', 'wrong'));
        const expEl = $('mQexp-' + qi);
        if (oi === q.ans) {
          btn.classList.add('correct');
          store.evals[kk + ':q' + qi] = true;
          save();
          if (isKazDone(c.id, curKIdx)) updateSidebarDone(kk);
          expEl.innerHTML = '✓ <strong>Doğru!</strong> ' + fmt(q.exp);
          expEl.className = 'quiz-exp show';
        } else {
          btn.classList.add('wrong');
          expEl.innerHTML = '✗ Yanlış seçenek. Konu anlatımını tekrar inceleyip başka bir seçenek dene.';
          expEl.className = 'quiz-exp show';
        }
      };
    });

    $('mPrevBtn').onclick = () => { if (curKIdx > 0) { openCourse(c.id, curKIdx - 1); window.scrollTo({ top: 0, behavior: 'smooth' }); } };
    $('mBackHubBtn').onclick = () => { renderHub(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
    $('mNextBtn').onclick = () => {
      if (curKIdx < c.items.length - 1) openCourse(c.id, curKIdx + 1);
      else renderHub();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
  }

  // ==================== CANLI ARAMA (Tek Arama Kutusu — Hub İçinde) ====================
  function wireHubSearch() {
    const inp = $('mSearchInput');
    const box = $('mSearchResults');
    if (!inp || !box) return;
    inp.oninput = e => {
      const q = e.target.value.trim().toLocaleLowerCase('tr');
      if (!q) { box.hidden = true; box.innerHTML = ''; return; }
      const hits = [];
      for (const c of COURSES) {
        if (c.title.toLocaleLowerCase('tr').includes(q) || c.grade.toLocaleLowerCase('tr').includes(q)) {
          hits.push({ cid: c.id, idx: 0, title: c.title + ' (Ders)', sub: c.grade + ' • ' + c.items.length + ' kazanım' });
        }
        c.items.forEach((it, idx) => {
          if (hits.length < 18 && (it.kazanim.toLocaleLowerCase('tr').includes(q) || it.unit.toLocaleLowerCase('tr').includes(q) || (it.topics || []).some(t => t.toLocaleLowerCase('tr').includes(q)))) {
            hits.push({ cid: c.id, idx, title: it.kazanim, sub: c.title + ' • ' + it.unit });
          }
        });
      }
      box.hidden = false;
      box.innerHTML = hits.length
        ? hits.slice(0, 12).map(h => '<button type="button" class="search-hit" data-sh-c="' + esc(h.cid) + '" data-sh-i="' + h.idx + '">' + esc(h.title) + '<small>' + esc(h.sub) + '</small></button>').join('')
        : '<div class="search-hit"><small>Eşleşen ders veya kazanım bulunamadı.</small></div>';
      box.querySelectorAll('[data-sh-c]').forEach(b => {
        b.onclick = () => {
          inp.value = '';
          box.hidden = true;
          openCourse(b.dataset.shC, Number(b.dataset.shI));
        };
      });
    };
    inp.onkeydown = e => {
      if (e.key === 'Escape') { e.target.value = ''; e.target.dispatchEvent(new Event('input')); e.target.blur(); }
      else if (e.key === 'Enter') { const first = box.querySelector('[data-sh-c]'); if (first) first.click(); }
    };
  }
  document.addEventListener('click', e => {
    if ($('mSearchResults') && !e.target.closest('.home-search-wrap')) $('mSearchResults').hidden = true;
  });
  document.addEventListener('keydown', e => {
    if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const tag = document.activeElement?.tagName || '';
      if (!['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) {
        e.preventDefault();
        if (!$('mSearchInput')) renderHub();
        setTimeout(() => $('mSearchInput')?.focus(), 30);
      }
    } else if (e.key === 'Escape') {
      if ($('mSidebar').classList.contains('open')) closeDrawer(true);
    }
  });
  $('mMenu').onclick = () => $('mSidebar').classList.contains('open') ? closeDrawer(true) : openDrawer();
  $('mSubbarMenu').onclick = openDrawer;
  $('mSideClose').onclick = () => closeDrawer(true);
  $('mBackdrop').onclick = () => closeDrawer(true);
  $('mHubNavBtn').onclick = () => renderHub();
  $('mSideHubBtn').onclick = () => renderHub();
  $('mSideAllBtn').onclick = () => renderHub();

  // Hash yönlendirme: #/<courseId>/<1-based-index>
  function openFromHash() {
    const h = decodeURIComponent(location.hash || '');
    if (!h.startsWith('#/')) return false;
    const parts = h.slice(2).split('/').filter(Boolean);
    if (parts[0] && COURSES.some(c => c.id === parts[0])) {
      openCourse(parts[0], Math.max(0, (parseInt(parts[1], 10) || 1) - 1));
      return true;
    }
    return false;
  }
  window.addEventListener('hashchange', () => { if (!openFromHash()) renderHub(); });

  save();
  if (!openFromHash()) renderHub();
})();
