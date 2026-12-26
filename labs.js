// LittleCode — Etkileşimli Laboratuvar ve Görsel Simülasyon Motorları
const extraNames = {
  forms: 'Form1.cs',
  php: 'index.php',
  java: 'Main.java (JShell)',
  kotlin: 'main.kts',
  drawing: 'çizim parametreleri',
  fusion: 'model parametreleri',
  blender: 'sahne parametreleri',
  photoshop: 'katman parametreleri'
};

const extraNotes = {
  forms: 'Eğitim amaçlı Windows Forms simülasyonu: Label, Button, TextBox, CheckBox, Click ve int.Parse desteklenir. Önizlemedeki düğmeye tıklayarak etkileşimi dene.',
  php: 'Eğitim amaçlı PHP yorumlayıcısı: echo, $değişkenler, aritmetik, metin birleştirme (.), if/else ve for döngüleri desteklenir.',
  java: 'Eğitim amaçlı Java ifade yorumlayıcısı: int, double, String, System.out.println, if/else ve for döngüleri desteklenir.',
  kotlin: 'Eğitim amaçlı Kotlin betik yorumlayıcısı: val, var, println, metin şablonları ($ad, ${...}), if/else, for (1..5) ve fun desteklenir.',
  drawing: 'Eğitim amaçlı etkileşimli 2B teknik çizim aracı (ölçüler mm cinsindendir).',
  fusion: 'Eğitim amaçlı 3B izometrik katı modelleme ve hacim hesaplayıcı (mm / mm³).',
  blender: 'Eğitim amaçlı 3B eksen, ölçek ve materyal rengi önizlemesi.',
  photoshop: 'Eğitim amaçlı katman opaklığı, parlaklık, kontrast ve renk tonlama simülasyonu.'
};

const visualModes = ['forms', 'drawing', 'fusion', 'blender', 'photoshop'];
const colors = {
  mavi: '#397fcb',
  yesil: '#38a06e',
  turuncu: '#e98a48',
  kirmizi: '#d84b54',
  mor: '#8c68d1'
};

function extraRun(mode, code, el) {
  if (mode === 'forms') return formLab(code, el);
  if (['php', 'java', 'kotlin'].includes(mode)) {
    const out = languageLab(mode, code);
    if (el) el.innerHTML = '<pre class="terminal">' + esc(out || 'Çıktı yok.') + '</pre>';
    return out;
  }

  const p = {};
  for (const line of code.split('\n')) {
    const t = line.trim();
    if (!t || t.startsWith('#') || t.startsWith('//')) continue;
    const r = t.match(/^([a-z]+)\s*=\s*([a-z]+|\d+(?:\.\d+)?)$/);
    if (!r) throw Error('Parametre biçimi: ad=değer (ör. genislik=80)');
    p[r[1]] = r[2];
  }
  const num = (k, min, max, def) => {
    if (p[k] === undefined && def !== undefined) return def;
    const v = Number(p[k]);
    if (!Number.isFinite(v) || v < min || v > max) throw Error(k + ' değeri ' + min + '–' + max + ' arasında olmalı.');
    return v;
  };
  const pickColor = () => {
    if (!colors[p.renk]) throw Error('Renk: mavi, yesil, turuncu, kirmizi veya mor olmalı.');
    return colors[p.renk];
  };
  const svg = (body) => '<svg class="lab-svg" viewBox="0 0 320 210" role="img" aria-label="Uygulama önizlemesi">' + body + '</svg>';

  if (mode === 'drawing') {
    const w = num('genislik', 1, 200), h = num('yukseklik', 1, 200), d = num('delik', 0, 200, 0);
    if (d >= Math.min(w, h)) throw Error('Delik çapı plakanın kısa kenarından küçük olmalı.');
    const s = Math.min(220 / w, 115 / h), ww = w * s, hh = h * s, x = 160 - ww / 2, y = 100 - hh / 2;
    if (el) {
      el.innerHTML = svg(
        '<rect x="' + x + '" y="' + y + '" width="' + ww + '" height="' + hh + '" fill="#deedf3" stroke="#24465d" stroke-width="2"/>' +
        '<path d="M' + x + ' ' + (y + hh + 6) + 'v25 M' + (x + ww) + ' ' + (y + hh + 6) + 'v25 M' + x + ' ' + (y + hh + 20) + 'h' + ww +
        ' M' + (x - 8) + ' ' + y + 'h-22 M' + (x - 8) + ' ' + (y + hh) + 'h-22 M' + (x - 20) + ' ' + y + 'v' + hh + '" stroke="#52758a" fill="none"/>' +
        '<text x="160" y="' + (y + hh + 36) + '" text-anchor="middle">' + w + ' mm</text>' +
        '<text x="' + (x - 25) + '" y="100" text-anchor="middle" transform="rotate(-90 ' + (x - 25) + ' 100)">' + h + ' mm</text>' +
        (d ? '<circle cx="160" cy="100" r="' + (d * s / 2) + '" fill="white" stroke="#24465d" stroke-width="2"/>' +
          '<path d="M' + (160 - d * s / 2 - 8) + ' 100h' + (d * s + 16) + ' M160 ' + (100 - d * s / 2 - 8) + 'v' + (d * s + 16) + '" stroke="#7596a4" stroke-dasharray="5 3"/>' +
          '<text x="160" y="' + (y - 10) + '" text-anchor="middle">Ø' + d + ' mm</text>' : '')
      );
    }
    return w + '×' + h + ';' + d;
  }

  if (mode === 'fusion' || mode === 'blender') {
    const w = num(mode === 'fusion' ? 'genislik' : 'x', 0.1, 200);
    const d = num(mode === 'fusion' ? 'derinlik' : 'y', 0.1, 200);
    const h = num(mode === 'fusion' ? 'yukseklik' : 'z', 0.1, 200);
    const c = mode === 'fusion' ? '#0e9585' : pickColor();
    const s = Math.min(220 / (w + d), 145 / (h + (w + d) * 0.35));
    const a = w * s, b = d * s, z = h * s;
    const x = 160 - (a - b) / 2, y = 185;
    const front = [x, y], left = [x - b, y - b * 0.35], right = [x + a, y - a * 0.35], back = [x + a - b, y - (a + b) * 0.35];
    const up = ([px, py]) => [px, py - z];
    const pts = (...arr) => arr.map(pt => pt.join(',')).join(' ');
    if (el) {
      el.innerHTML = svg(
        '<polygon points="' + pts(front, left, up(left), up(front)) + '" fill="' + c + '" stroke="#28425a"/>' +
        '<polygon points="' + pts(front, right, up(right), up(front)) + '" fill="' + c + '" opacity=".76" stroke="#28425a"/>' +
        '<polygon points="' + pts(up(front), up(left), up(back), up(right)) + '" fill="' + c + '" opacity=".5" stroke="#28425a"/>'
      ) + '<div class="lab-metrics">' + w + ' × ' + d + ' × ' + h + (mode === 'fusion' ? ' mm • Hacim ' + Number((w * d * h).toFixed(3)) + ' mm³' : ' birim • ' + p.renk) + '</div>';
    }
    return w + '×' + d + '×' + h + (mode === 'blender' ? ';' + p.renk : '');
  }

  if (mode === 'photoshop') {
    const o = num('opaklik', 0, 100);
    const b = num('parlaklik', 0, 200);
    const k = num('kontrast', 0, 200, 100);
    const c = pickColor();
    if (el) {
      el.innerHTML = svg(
        '<g style="filter:brightness(' + b + '%) contrast(' + k + '%)">' +
        '<rect x="10" y="10" width="300" height="190" rx="8" fill="#98d3e8"/>' +
        '<circle cx="244" cy="58" r="27" fill="#ffd47a"/>' +
        '<path d="M10 180 105 62 190 170 244 95 310 174V200H10Z" fill="#548c78"/>' +
        '<path d="M10 184Q110 125 180 180T310 160V200H10Z" fill="#347160"/>' +
        '<rect x="10" y="10" width="300" height="190" rx="8" fill="' + c + '" opacity="' + (o / 100) + '"/>' +
        '</g>'
      ) + '<div class="lab-metrics">Opaklık: %' + o + ' • Parlaklık: %' + b + ' • Kontrast: %' + k + '</div>';
    }
    return o + ';' + b + ';' + k + ';' + p.renk;
  }

  throw Error('Bilinmeyen atölye');
}

function formLab(code, el) {
  const getText = (src, control, fallback) => src.match(new RegExp(control + '\\.Text\\s*=\\s*"([^"]*)"\\s*;'))?.[1] ?? fallback;
  const parts = code.split(/button1\.Click\s*\+=/);
  const setup = parts[0] || '';
  const handler = parts[1] || '';

  const label = getText(setup, 'label1', 'Etiket');
  const button = getText(setup, 'button1', 'Göster');
  const checkText = getText(setup, 'checkBox1', null);

  const clickedText = getText(handler, 'label1', null);
  const boxPrefix = handler.match(/label1\.Text\s*=\s*"([^"]*)"\s*\+\s*textBox1\.Text/);
  const checkTernary = handler.match(/label1\.Text\s*=\s*checkBox1\.Checked\s*\?\s*"([^"]*)"\s*:\s*"([^"]*)"/);
  const parseMath = handler.match(/label1\.Text\s*=\s*"([^"]*)"\s*\+\s*\(\s*int\.Parse\(\s*textBox1\.Text\s*\)\s*([+\-*])\s*int\.Parse\(\s*textBox2\.Text\s*\)\s*\)/);

  if (!/label1\.Text|button1\.Text|checkBox1\.Text/.test(code)) {
    throw Error('label1.Text, button1.Text veya checkBox1.Text özelliğini kullan.');
  }

  const hasBox1 = !!boxPrefix || !!parseMath;
  const hasBox2 = !!parseMath;
  const hasCheck = checkText !== null || !!checkTernary;

  const evalMath = (a, b, op) => (op === '+' ? a + b : op === '-' ? a - b : a * b);

  if (el) {
    el.innerHTML =
      '<div class="mini-window"><div class="mini-title">LittleCode — Form1 <span>− □ ×</span></div><div class="mini-body">' +
      '<p class="form-label">' + esc(label) + '</p>' +
      (hasBox2
        ? '<label>Sayı 1 (textBox1) <input type="number" class="form-in1" value="12"></label><label>Sayı 2 (textBox2) <input type="number" class="form-in2" value="18"></label>'
        : hasBox1
          ? '<label>Metin (textBox1) <input type="text" class="form-in1" value="Ada"></label>'
          : '') +
      (hasCheck ? '<label style="display:flex;gap:8px;align-items:center"><input type="checkbox" class="form-chk" checked> ' + esc(checkText || 'Onay') + '</label>' : '') +
      '<button class="secondary form-btn" type="button">' + esc(button) + '</button>' +
      '</div></div>';

    const compute = () => {
      if (parseMath) {
        const a = Number(el.querySelector('.form-in1').value) || 0;
        const b = Number(el.querySelector('.form-in2').value) || 0;
        return parseMath[1] + evalMath(a, b, parseMath[2]);
      }
      if (checkTernary) return el.querySelector('.form-chk').checked ? checkTernary[1] : checkTernary[2];
      if (boxPrefix) return boxPrefix[1] + el.querySelector('.form-in1').value;
      return clickedText ?? label;
    };
    el.querySelector('.form-btn').onclick = () => { el.querySelector('.form-label').textContent = compute(); };
  }

  if (handler) {
    if (parseMath) return parseMath[1] + evalMath(12, 18, parseMath[2]);
    if (checkTernary) return checkTernary[1];
    if (boxPrefix) return boxPrefix[1] + 'Ada';
    return clickedText ?? label;
  }
  return label + '\n' + button;
}

// PHP, Java ve Kotlin öğretim alt kümesini güvenli Python yorumlayıcısına çevirir.
function languageLab(mode, code) {
  let clean = code.replace(/^\s*<\?php\s*/, '').replace(/\?>\s*$/, '');
  const rawLines = clean.split('\n');
  const outLines = [];
  let indent = 0;

  const pyKw = new Set(['not', 'and', 'or', 'in', 'is', 'def', 'class', 'from', 'import', 'pass', 'none', 'lambda', 'with', 'as', 'del', 'global', 'yield']);
  const safeId = (name) => pyKw.has(name) ? '_v_' + name : name;

  const mapExpr = (s) => {
    let e = s.trim();
    if (mode === 'php') {
      e = e.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\$\w+|\s+\.\s+/g, v => {
        if (v.startsWith('$')) return safeId(v.slice(1));
        if (v.trim() === '.') return ' + ';
        return v;
      });
    } else if (mode === 'kotlin') {
      e = e.replace(/"([^"\\]*)"/g, (whole, inner) => {
        if (!/\$\{[^}]+\}|\$\w+/.test(inner)) return whole;
        const parts = inner.split(/(\$\{[^}]+\}|\$\w+)/).filter(Boolean).map(seg => {
          if (seg.startsWith('${')) return 'str(' + seg.slice(2, -1) + ')';
          if (seg.startsWith('$')) return 'str(' + safeId(seg.slice(1)) + ')';
          return JSON.stringify(seg);
        });
        return '(' + parts.join(' + ') + ')';
      });
    } else if (mode === 'java') {
      e = e.replace(/\btrue\b/g, 'True').replace(/\bfalse\b/g, 'False');
    }
    return e.replace(/&&/g, ' and ').replace(/\|\|/g, ' or ');
  };

  for (let raw of rawLines) {
    let t = raw.trim();
    if (!t || t.startsWith('//') || t.startsWith('#')) continue;

    // Handle closing/opening braces like "} else {"
    if (/^\}\s*else\s*\{$/.test(t)) {
      indent = Math.max(0, indent - 1);
      outLines.push('  '.repeat(indent) + 'else:');
      indent++;
      continue;
    }
    if (t === '}') {
      indent = Math.max(0, indent - 1);
      continue;
    }

    let opened = false;
    if (t.endsWith('{')) {
      opened = true;
      t = t.slice(0, -1).trim();
    }
    t = t.replace(/;\s*$/, '').trim();
    if (!t) {
      if (opened) indent++;
      continue;
    }

    const pad = '  '.repeat(indent);
    let r;

    if ((r = t.match(/^if\s*\((.+)\)$/))) {
      outLines.push(pad + 'if ' + mapExpr(r[1]) + ':');
    } else if (t === 'else') {
      outLines.push(pad + 'else:');
    } else if (mode === 'php' && (r = t.match(/^for\s*\(\s*\$(\w+)\s*=\s*(\d+)\s*;\s*\$\1\s*(<=|<)\s*(\d+)\s*;\s*\$\1\+\+\s*\)$/))) {
      const stop = r[3] === '<=' ? Number(r[4]) + 1 : Number(r[4]);
      outLines.push(pad + 'for ' + r[1] + ' in range(' + r[2] + ', ' + stop + '):');
    } else if (mode === 'java' && (r = t.match(/^for\s*\(\s*(?:int\s+)?(\w+)\s*=\s*(\d+)\s*;\s*\1\s*(<=|<)\s*(\d+)\s*;\s*\1\+\+\s*\)$/))) {
      const stop = r[3] === '<=' ? Number(r[4]) + 1 : Number(r[4]);
      outLines.push(pad + 'for ' + r[1] + ' in range(' + r[2] + ', ' + stop + '):');
    } else if (mode === 'kotlin' && (r = t.match(/^for\s*\(\s*(\w+)\s+in\s+(\d+)\s*\.\.\s*(\d+)\s*\)$/))) {
      outLines.push(pad + 'for ' + r[1] + ' in range(' + r[2] + ', ' + (Number(r[3]) + 1) + '):');
    } else if (mode === 'kotlin' && (r = t.match(/^fun\s+(\w+)\s*\(([^)]*)\)(?:\s*:\s*\w+)?$/))) {
      const params = r[2].split(',').map(p => p.trim().split(':')[0].trim()).filter(Boolean).join(', ');
      outLines.push(pad + 'def ' + r[1] + '(' + params + '):');
    } else if ((r = t.match(/^return\s+(.+)$/))) {
      outLines.push(pad + 'return ' + mapExpr(r[1]));
    } else if (mode === 'php' && (r = t.match(/^echo\s+(.+)$/))) {
      outLines.push(pad + 'print(' + mapExpr(r[1]) + ')');
    } else if (mode === 'java' && (r = t.match(/^System\.out\.println\((.*)\)$/))) {
      outLines.push(pad + 'print(' + mapExpr(r[1]) + ')');
    } else if (mode === 'kotlin' && (r = t.match(/^println\((.*)\)$/))) {
      outLines.push(pad + 'print(' + mapExpr(r[1]) + ')');
    } else if ((r = t.match(
      mode === 'php' ? /^\$(\w+)\s*=\s*(.+)$/
      : mode === 'java' ? /^(?:(?:int|String|double|boolean)\s+)?(\w+)\s*=\s*(.+)$/
      : /^(?:(?:val|var)\s+)?(\w+)(?:\s*:\s*\w+)?\s*=\s*(.+)$/
    ))) {
      outLines.push(pad + safeId(r[1]) + ' = ' + mapExpr(r[2]));
    } else {
      throw Error('Bu atölyede desteklenmeyen satır: ' + t);
    }

    if (opened) indent++;
  }

  return py(outLines.join('\n'), { looseConcat: mode === 'java' || mode === 'php' });
}

function extraBoard(code, el, lesson) {
  // LCD 16x2
  if (/lcd\.begin|lcd\.print/.test(code)) {
    const rows = ['', ''];
    let col = 0, row = 0;
    for (const r of code.matchAll(/lcd\.setCursor\(\s*(\d+)\s*,\s*(\d+)\s*\)|lcd\.print\(\s*"([^"]*)"\s*\)/g)) {
      if (r[3] === undefined) { col = +r[1]; row = +r[2]; }
      else if (row < 2) {
        rows[row] = (rows[row].padEnd(col, ' ') + r[3]).slice(0, 16);
        col += r[3].length;
      }
    }
    if (el) el.innerHTML = '<div class="lcd"><pre>' + esc(rows.map(r => r.padEnd(16, ' ')).join('\n')) + '</pre></div>';
    return rows.map(r => r.trimEnd()).join('\n');
  }

  // Wi-Fi STA
  if (/WiFi\.mode|WiFi\.begin/.test(code)) {
    const ssid = code.match(/WiFi\.begin\(\s*"([^"]+)"/)?.[1];
    const out = /WiFi\.mode\(\s*WIFI_STA\s*\)/.test(code) && ssid ? 'İstasyon modu • ' + ssid : 'Bağlantı komutlarını kontrol et';
    if (el) el.innerHTML = '<div class="wifi-demo"><strong>Wi-Fi İstasyon Simülasyonu</strong><p>' + esc(out) + '</p><small>Güvenlik için gerçek ağ bağlantısı kurulmaz.</small></div>';
    return out;
  }

  // PWM analogWrite / ledcWrite
  const pwm = code.match(/(?:analogWrite|ledcWrite)\(\s*(\d+)\s*,\s*(\d+)\s*\)/);
  if (pwm) {
    const pin = Number(pwm[1]);
    const val = Math.max(0, Math.min(255, Number(pwm[2])));
    const pct = Math.round((val / 255) * 100);
    const glow = Math.round((val / 255) * 32);
    if (el) {
      el.innerHTML =
        '<div class="circuit"><div class="chip">' + esc(m().name) + '<br>PWM Pin ' + pin + '</div><span>━━━━</span>' +
        '<div class="led" style="background:rgba(255,76,80,' + (0.25 + 0.75 * val / 255) + ');box-shadow:0 0 ' + glow + 'px rgba(255,100,100,' + (val / 255) + ')"></div>' +
        '<span><strong>%' + pct + '</strong> (' + val + '/255)</span></div>' +
        '<pre class="terminal">PWM Çıkışı Aktif → Pin ' + pin + ' = ' + val + ' (%' + pct + ')</pre>';
    }
    return 'PWM:' + pin + ':' + val;
  }

  // 7-Segment Display
  if (lesson && lesson.labKind === 'seven') {
    const lit = Array(7).fill(false);
    for (const r of code.matchAll(/digitalWrite\(\s*([2-8])\s*,\s*(HIGH|LOW)\s*\)/g)) {
      lit[+r[1] - 2] = r[2] === 'HIGH';
    }
    const segs = [[32, 16, 78, 16], [82, 20, 82, 65], [82, 75, 82, 120], [32, 124, 78, 124], [28, 75, 28, 120], [28, 20, 28, 65], [32, 70, 78, 70]];
    const digits = ['1111110', '0110000', '1101101', '1111001', '0110011', '1011011', '1011111', '1110000', '1111111', '1111011'];
    const d = digits.indexOf(lit.map(Number).join(''));
    if (el) {
      el.innerHTML =
        '<div class="seven"><svg viewBox="0 0 110 140" width="110" height="140">' +
        segs.map((l, i) => '<line x1="' + l[0] + '" y1="' + l[1] + '" x2="' + l[2] + '" y2="' + l[3] + '" stroke="' + (lit[i] ? '#ff5151' : '#532f36') + '" stroke-width="9" stroke-linecap="round"/>').join('') +
        '</svg></div><p class="lab-metrics">Rakam: ' + (d < 0 ? '—' : d) + '</p>';
    }
    return String(d);
  }

  // Arduino Potentiometer A0
  if (/analogRead\(\s*A0\s*\)/.test(code)) {
    if (el) {
      el.innerHTML =
        '<div class="circuit"><div class="chip">Arduino UNO<br>Pin A0</div>' +
        '<label style="flex:1">Potansiyometre (0–1023): <b id="analogBadge">512</b><br><input id="analogDemo" type="range" min="0" max="1023" value="512" style="width:100%"></label></div>' +
        '<pre class="terminal" id="analogVal">512</pre>';
      el.querySelector('#analogDemo').oninput = e => {
        el.querySelector('#analogVal').textContent = e.target.value;
        el.querySelector('#analogBadge').textContent = e.target.value;
      };
    }
    return '512';
  }

  return null;
}
