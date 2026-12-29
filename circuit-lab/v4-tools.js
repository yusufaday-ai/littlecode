/* LittleCode Circuit Lab 4.2 — Büyük Breadboard (30 sütun), Canlı Devre Şeması Görünümü (SVG + İndir),
 * Sanal Multimetre Hızlı Ölçüm & Gerçek Hayat Çok Bileşenli Arduino/ESP32 Deneyleri
 */
(function () {
  'use strict';

  // 1) Büyük Breadboard (30 sütun, orta kanal yalıtımlı + güç rayları) — mevcut 51 bileşeni korur (toplam 52)
  if (typeof defs !== 'undefined' && typeof pin === 'function' && !defs.breadLarge) {
    const bp30 = [];
    for (let i = 0; i < 30; i++) {
      for (let j = 0; j < 10; j++) {
        bp30.push(pin(String.fromCharCode(65 + j) + (i + 1), 26 + i * 18, 38 + j * 12 + (j >= 5 ? 14 : 0)));
      }
      bp30.push(pin('P' + (i + 1), 26 + i * 18, 12), pin('N' + (i + 1), 26 + i * 18, 174));
    }
    defs.breadLarge = {
      name: 'Büyük Breadboard (30 Sütun)',
      cat: 'Kartlar',
      desc: '30 sütun · Orta kanal & güç rayları',
      w: 580,
      h: 188,
      pins: bp30
    };
    if (typeof renderLibrary === 'function') renderLibrary();
  }

  // 2) Gerçek Hayat Çok Bileşenli Arduino UNO & ESP32 Projeleri
  if (typeof examples !== 'undefined' && Array.isArray(examples)) {
    const hasV4 = examples.some(e => e.id === 'v4-smart-greenhouse');
    if (!hasV4) {
      examples.push(
        {
          id: 'v4-smart-greenhouse',
          board: 'esp',
          name: 'v4.0 Akıllı Sera (DHT22 + Röle + LCD + LED)',
          tag: 'İleri',
          desc: 'Sıcaklık 28°C üstüne çıkınca fan rölesini ve uyarı LED’ini açıp 16×2 I²C LCD’de anlık durumu gösterir.',
          build(b, add, con) {
            const dht = add('dht', 360, 40, { temperature: 30, humidity: 55 });
            const lcd = add('lcd', 350, 190, { address: 39 });
            const rel = add('relay', 575, 45);
            const led = add('led', 585, 195, { color: '#ef4444' });
            const res = add('resistor', 670, 225, { ohms: 220, tolerance: 5, bandMode: 'auto' });
            con(b, '3V3', dht, 'VCC', '#ef4444'); con(b, 'GND', dht, 'GND', '#475569'); con(b, '4', dht, 'DATA', '#38bdf8');
            con(b, '3V3', lcd, 'VCC', '#ef4444'); con(b, 'GND', lcd, 'GND', '#475569'); con(b, '21', lcd, 'SDA', '#a855f7'); con(b, '22', lcd, 'SCL', '#f59e0b');
            con(b, '3V3', rel, 'VCC', '#ef4444'); con(b, 'GND', rel, 'GND', '#475569'); con(b, '18', rel, 'IN', '#10b981');
            con(b, '19', led, 'A', '#f97316'); con(led, 'K', res, '1', '#94a3b8'); con(res, '2', b, 'GND2', '#475569');
          },
          code: '#include <DHT.h>\n#include <LiquidCrystal_I2C.h>\nDHT dht(4, DHT22);\nLiquidCrystal_I2C lcd(0x27, 16, 2);\n\nvoid setup() {\n  Serial.begin(115200);\n  dht.begin();\n  lcd.init();\n  pinMode(18, OUTPUT);\n  pinMode(19, OUTPUT);\n}\n\nvoid loop() {\n  float t = dht.readTemperature();\n  lcd.clear();\n  lcd.setCursor(0, 0);\n  lcd.print("SERA SICAKLIK");\n  lcd.setCursor(0, 1);\n  if (t >= 28) {\n    digitalWrite(18, HIGH);\n    digitalWrite(19, HIGH);\n    lcd.print("FAN ACIK!");\n  } else {\n    digitalWrite(18, LOW);\n    digitalWrite(19, LOW);\n    lcd.print("NORMAL");\n  }\n  Serial.println(t);\n  delay(500);\n}'
        },
        {
          id: 'v4-uno-park-sensor',
          board: 'uno',
          name: 'v4.0 Akıllı Park Sensörü (HC-SR04 + Buzzer + LED)',
          tag: 'Orta',
          desc: 'Mesafe 25 cm altına düştüğünde uyarı LED’ini yakar ve buzzer ile sesli ikaz verir.',
          build(b, add, con) {
            const us = add('ultra', 410, 40, { distance: 18 });
            const buz = add('buzzer', 430, 185);
            const led = add('led', 570, 185, { color: '#ef4444' });
            const res = add('resistor', 655, 220, { ohms: 220, tolerance: 5, bandMode: 'auto' });
            con(b, '5V', us, 'VCC', '#ef4444'); con(b, 'GND', us, 'GND', '#475569'); con(b, '9', us, 'TRIG', '#38bdf8'); con(b, '10', us, 'ECHO', '#f59e0b');
            con(b, '8', buz, '+', '#a855f7'); con(b, 'GND2', buz, '-', '#475569');
            con(b, '7', led, 'A', '#10b981'); con(led, 'K', res, '1', '#94a3b8'); con(res, '2', b, 'GND2', '#475569');
          },
          code: 'void setup() {\n  Serial.begin(9600);\n  pinMode(9, OUTPUT);\n  pinMode(10, INPUT);\n  pinMode(8, OUTPUT);\n  pinMode(7, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(9, LOW);\n  delayMicroseconds(2);\n  digitalWrite(9, HIGH);\n  delayMicroseconds(10);\n  digitalWrite(9, LOW);\n  long us = pulseIn(10, HIGH);\n  int cm = us / 58;\n  Serial.println(cm);\n  if (cm > 0 && cm < 25) {\n    digitalWrite(7, HIGH);\n    tone(8, 1200, 150);\n  } else {\n    digitalWrite(7, LOW);\n  }\n  delay(300);\n}'
        }
      );
    }
  }

  // 3) Devre Şeması Görünümü (SVG Netlist Diyagramı + İndirme)
  function buildSchematicSvg() {
    const ps = typeof parts !== 'undefined' ? parts : [];
    const ws = typeof wires !== 'undefined' ? wires : [];
    const w = 720, h = Math.max(320, 120 + Math.ceil(ps.length / 3) * 115);
    const pos = {};
    ps.forEach((p, idx) => {
      const col = idx % 3, row = Math.floor(idx / 3);
      pos[p.id] = { x: 40 + col * 225, y: 48 + row * 110, w: 175, h: 66 };
    });

    const wireLines = ws.map(wire => {
      const a = pos[wire.a.id], b = pos[wire.b.id];
      if (!a || !b) return '';
      const x1 = a.x + a.w / 2, y1 = a.y + a.h, x2 = b.x + b.w / 2, y2 = b.y;
      const midY = (y1 + y2) / 2;
      return '<path d="M' + x1 + ' ' + y1 + ' V' + midY + ' H' + x2 + ' V' + y2 + '" fill="none" stroke="' + (wire.color || '#38bdf8') + '" stroke-width="2" opacity="0.88"/>' +
        '<text x="' + ((x1 + x2) / 2) + '" y="' + (midY - 4) + '" fill="#94a3b8" font-size="9" text-anchor="middle">' + esc(wire.a.p + ' → ' + wire.b.p) + '</text>';
    }).join('');

    const boxes = ps.map(p => {
      const r = pos[p.id], d = defs[p.t] || { name: p.t, cat: '' };
      const val = p.t === 'resistor' ? (p.props?.ohms || 220) + ' Ω' : p.t === 'led' ? 'LED (' + (p.props?.color || '') + ')' : d.cat;
      return '<g>' +
        '<rect x="' + r.x + '" y="' + r.y + '" width="' + r.w + '" height="' + r.h + '" rx="8" fill="#132232" stroke="#38bdf8" stroke-width="1.6"/>' +
        '<text x="' + (r.x + 10) + '" y="' + (r.y + 24) + '" fill="#f8fafc" font-size="12" font-weight="700">' + esc((p.ref ? p.ref + ' — ' : '') + d.name) + '</text>' +
        '<text x="' + (r.x + 10) + '" y="' + (r.y + 42) + '" fill="#94a3b8" font-size="10">' + esc(val) + '</text>' +
        '<text x="' + (r.x + 10) + '" y="' + (r.y + 56) + '" fill="#34d399" font-size="9.5">Kod: ' + esc(p.ref || p.id) + '</text>' +
      '</g>';
    }).join('');

    return '<svg id="v4SchemSvg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" style="width:100%;background:#0b1520;border-radius:12px;border:1px solid #263f4b" role="img" aria-label="Circuit Lab 4.2 Devre Şeması">' +
      '<text x="18" y="24" fill="#cbd5e1" font-size="12" font-weight="700">LittleCode CircuitLab 4.2 — Şematik Bağlantı Özeti (' + ps.length + ' bileşen · ' + ws.length + ' kablo)</text>' +
      wireLines + boxes +
    '</svg>';
  }

  function openSchematicDialog() {
    if (typeof openModal !== 'function') return;
    const svg = buildSchematicSvg();
    const netList = (typeof wires !== 'undefined' ? wires : []).map(w => {
      const pa = parts.find(x => x.id === w.a.id), pb = parts.find(x => x.id === w.b.id);
      return '<li><code>' + esc((defs[pa?.t]?.name || w.a.id) + '.' + w.a.p) + '</code> ↔ <code>' + esc((defs[pb?.t]?.name || w.b.id) + '.' + w.b.p) + '</code></li>';
    }).join('');
    openModal('Devre Şeması Görünümü (CircuitLab 4.2)',
      svg +
      '<div style="display:flex;gap:8px;margin:10px 0;flex-wrap:wrap">' +
        '<button type="button" class="btn" id="v4DlSchem">↓ Şemayı SVG İndir</button>' +
        '<span class="subtle" style="align-self:center">Eğitim amaçlı mantıksal netlist diyagramıdır.</span>' +
      '</div>' +
      (netList ? '<details><summary>Bağlantı Listesi (Netlist — ' + wires.length + ' hat)</summary><ul style="font-size:12.5px;display:grid;gap:4px">' + netList + '</ul></details>' : '<p class="subtle">Henüz bağlantı kablosu yok.</p>')
    );
    const dl = document.getElementById('v4DlSchem');
    if (dl) dl.onclick = () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }));
      a.download = 'circuitlab4-sema.svg';
      a.click();
    };
  }

  // 4) Circuit Lab 4.2 — Elektriksel Ölçüm Kurallı 3 Kademeli Multimetre (Paralel V / Seri mA / Enerjisiz Ω)
  function ensureUniqueRefs() {
    const used = new Set();
    (parts || []).forEach(p => {
      if (!p.ref || used.has(p.ref)) {
        p.ref = typeof nextRef === 'function' ? nextRef(p.t, used) : (p.t.toUpperCase() + (used.size + 1));
      } else {
        used.add(p.ref);
      }
    });
  }

  function measureTwoProbes(refA, refB, mode) {
    ensureUniqueRefs();
    if (mode === 'ohm') {
      if (typeof running !== 'undefined' && running) {
        return { text: '⚠ ÖNCE DEVREYİ DURDURUN', detail: 'Elektrik güvenliği kuralı: Direnç (Ω) ve süreklilik ölçümü enerjisiz devrede yapılır. Üstten ■ Durdur düğmesine basın.', blocked: true };
      }
      if (typeof connected === 'function' && connected(refA, refB)) return { text: '0.0 Ω · 🔊 SÜREKLİLİK', detail: 'İki prob elektriksel olarak aynı düğümdedir (enerjisiz kısa devre / süreklilik).' };
      const pA = parts.find(x => x.id === refA.id), pB = parts.find(x => x.id === refB.id);
      if (pA && pB && pA.id === pB.id && pA.t === 'resistor') {
        const ohms = Number(pA.props?.ohms) || 220;
        const lbl = ohms >= 1000 ? (ohms / 1000).toFixed(2) + ' kΩ' : ohms + ' Ω';
        return { text: lbl, detail: (pA.ref || 'R') + ' direnci enerjisiz devrede ölçüldü (nominal ±%' + (pA.props?.tolerance || 5) + ').' };
      }
      const bridge = parts.find(r => r.t === 'resistor' && (
        (connected(refA, ep(r.id, '1')) && connected(refB, ep(r.id, '2'))) ||
        (connected(refA, ep(r.id, '2')) && connected(refB, ep(r.id, '1')))
      ));
      if (bridge) {
        const ohms = Number(bridge.props?.ohms) || 220;
        const lbl = ohms >= 1000 ? (ohms / 1000).toFixed(2) + ' kΩ' : ohms + ' Ω';
        return { text: lbl, detail: (bridge.ref || 'R') + ' üzerinden enerjisiz eşdeğer direnç ölçüldü.' };
      }
      return { text: 'OL (Açık Devre)', detail: 'Seçili iki nokta arasında doğrudan direnç veya süreklilik yolu yok.' };
    }
    if (mode === 'ma') {
      const pA = parts.find(x => x.id === refA.id), pB = parts.find(x => x.id === refB.id);
      // Akım ölçümü seri kuralı: aynı seri kol bileşeninin giriş-çıkışı seçilmeli; güç rayına paralel ampermetre engellenir!
      const isPowerRail = (p, pinId) => p && (p.t === 'uno' || p.t === 'esp') && ['5V', '3V3', 'VIN', 'GND', 'GND2', 'GND3'].includes(pinId);
      if (isPowerRail(pA, refA.p) && isPowerRail(pB, refB.p) && refA.p !== refB.p) {
        return { text: '⚠ PARALEL KISA DEVRE!', detail: 'Akım (mA) devreye SERİ bağlanarak ölçülür! Güç hattına (5V/3V3 ↔ GND) paralel ampermetre bağlamak kısa devreye yol açar; bunun yerine kol üzerindeki R1 veya LED1 uçlarını seçin.', blocked: true };
      }
      const target = (pA && !['uno', 'esp', 'bread', 'breadLarge'].includes(pA.t)) ? pA : (pB && !['uno', 'esp', 'bread', 'breadLarge'].includes(pB.t) ? pB : null);
      if (!target) return { text: '0.00 mA (Seri Kol Seç)', detail: 'Seri akım ölçmek için devre kolu üzerindeki bir yük bileşeni (R1, LED1, M1 vb.) ucu seçin.' };
      if (typeof running !== 'undefined' && !running) return { text: '0.00 mA DC (Devre Kapalı)', detail: 'Akım ölçmek için simülasyonu başlatın (▶); ' + target.ref + ' üzerinden seri akım okunacaktır.' };
      const curA = target.t === 'led' && typeof ledCurrent === 'function' ? Math.abs(ledCurrent(target)) : typeof current === 'function' ? Math.abs(current(target)) : 0;
      return { text: (curA * 1000).toFixed(2) + ' mA DC', detail: 'Seri kol ölçümü: ' + target.ref + ' (' + defs[target.t]?.name + ') üzerinden geçen DC akım.' };
    }
    const va = typeof volts === 'function' ? volts(refA) : 0;
    const vb = typeof volts === 'function' ? volts(refB) : 0;
    const cont = typeof connected === 'function' ? connected(refA, refB) : false;
    return { text: (va - vb).toFixed(2) + ' V DC', detail: 'Paralel gerilim ölçümü: Prob (+): ' + va.toFixed(2) + ' V · Prob (−): ' + vb.toFixed(2) + ' V · Süreklilik: ' + (cont ? 'Aynı düğüm' : 'Farklı düğüm') };
  }

  function openMultimeterDialog() {
    if (typeof openModal !== 'function') return;
    ensureUniqueRefs();
    const allPins = [];
    (parts || []).forEach(p => {
      const d = defs[p.t];
      if (!d) return;
      const tag = p.ref + ' (' + d.name + ')';
      d.pins.slice(0, 16).forEach(q => allPins.push({ ref: ep(p.id, q.id), label: tag + ' · ' + (q.label || q.id) }));
    });
    const opts = allPins.map((x, idx) => '<option value="' + idx + '">' + esc(x.label) + '</option>').join('');
    let mmMode = 'v';
    openModal('Sanal Dijital Multimetre (CircuitLab 4.2 — Paralel V / Seri mA / Enerjisiz Ω)',
      '<div style="display:grid;gap:10px">' +
        '<div class="measure-tabs">' +
          '<button type="button" class="btn active" data-mm-mode="v">⚡ Voltaj (Paralel DC V)</button>' +
          '<button type="button" class="btn" data-mm-mode="ma">🌊 Akım (Seri DC mA)</button>' +
          '<button type="button" class="btn" data-mm-mode="ohm">Ω Direnç (Enerjisiz)</button>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">' +
          '<label>🔴 Kırmızı Prob (+) <select id="mmPos" style="width:100%;padding:6px">' + opts + '</select></label>' +
          '<label>⚫ Siyah Prob (COM −) <select id="mmNeg" style="width:100%;padding:6px">' + opts + '</select></label>' +
        '</div>' +
        '<div id="mmScreen" style="padding:16px;border-radius:12px;background:#0a1924;color:#34d399;font-family:monospace;font-size:21px;font-weight:800;text-align:center;border:2px solid #1e3a4c">0.00 V DC</div>' +
        '<div id="mmDetail" class="subtle">Gerilim paralel, akım devre koluna seri, direnç ise simülasyon durdurulduğunda (enerjisiz) ölçülür.</div>' +
      '</div>'
    );
    const updateMM = () => {
      const a = allPins[Number(document.getElementById('mmPos')?.value) || 0];
      const b = allPins[Number(document.getElementById('mmNeg')?.value) || 0];
      if (!a || !b) return;
      const res = measureTwoProbes(a.ref, b.ref, mmMode);
      const scr = document.getElementById('mmScreen'), det = document.getElementById('mmDetail');
      if (scr) scr.textContent = res.text;
      if (det) det.textContent = res.detail;
    };
    const pSel = document.getElementById('mmPos'), nSel = document.getElementById('mmNeg');
    if (nSel && allPins.length > 1) nSel.value = '1';
    if (pSel) pSel.onchange = updateMM;
    if (nSel) nSel.onchange = updateMM;
    document.querySelectorAll('[data-mm-mode]').forEach(btn => {
      btn.onclick = () => {
        mmMode = btn.dataset.mmMode;
        document.querySelectorAll('[data-mm-mode]').forEach(x => x.classList.toggle('active', x === btn));
        updateMM();
      };
    });
    updateMM();
  }

  function openCircuitAnalysisDialog() {
    if (typeof openModal !== 'function') return;
    const leds = (parts || []).filter(p => p.t === 'led');
    const ress = (parts || []).filter(p => p.t === 'resistor');
    const totalPowerMw = ress.reduce((s, r) => {
      const cur = typeof current === 'function' ? Math.abs(current(r)) : 0;
      return s + cur * cur * (r.props?.ohms || 220) * 1000;
    }, 0) + leds.reduce((s, l) => {
      const cur = typeof ledCurrent === 'function' ? Math.abs(ledCurrent(l)) : 0;
      return s + cur * 2.0 * 1000;
    }, 0);
    const issues = typeof circuitIssues === 'function' ? circuitIssues() : [];
    openModal('Gelişmiş Devre & Güç Analizi (CircuitLab 4.2)',
      '<div class="lesson-summary">' +
        '<div><strong>' + (parts || []).length + '</strong><span>Bileşen</span></div>' +
        '<div><strong>' + (wires || []).length + '</strong><span>Bağlantı Hattı</span></div>' +
        '<div><strong>' + totalPowerMw.toFixed(1) + ' mW</strong><span>Tahmini DC Güç</span></div>' +
        '<div><strong>' + issues.filter(x => x.severity === 'error').length + '</strong><span>Kritik Hata</span></div>' +
      '</div>' +
      '<p class="subtle">Osiloskop ve Mantık Analizörü için <strong>Ölçüm</strong>, elektriksel netlist için <strong>Şema</strong> düğmesini kullanabilirsiniz. Eğitim amaçlı DC modelidir.</p>'
    );
  }

  // Toolbar'a "📐 Şema", "📟 Multimetre" ve "📊 Analiz" düğmelerini ekle
  const tbEnd = document.querySelector('.toolbar-end');
  if (tbEnd && !document.getElementById('schematicBtn')) {
    const mk = (id, label, title, fn) => {
      const b = document.createElement('button');
      b.className = 'btn'; b.id = id; b.textContent = label; b.title = title; b.onclick = fn;
      return b;
    };
    tbEnd.insertBefore(mk('analysisBtn', '📊 Analiz', 'DC güç ve devre analizi (CircuitLab 4.2)', openCircuitAnalysisDialog), tbEnd.firstChild);
    tbEnd.insertBefore(mk('multimeterBtn', '📟 Multimetre', 'Sanal dijital multimetre (CircuitLab 4.2)', openMultimeterDialog), tbEnd.firstChild);
    tbEnd.insertBefore(mk('schematicBtn', '📐 Şema', 'Devre şeması ve netlist görünümü (CircuitLab 4.2)', openSchematicDialog), tbEnd.firstChild);
  }

  window.LCCircuitLab4 = { openSchematicDialog, buildSchematicSvg, openMultimeterDialog, openCircuitAnalysisDialog, measureTwoProbes, ensureUniqueRefs };
})();
