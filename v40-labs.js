/* LittleCode v4.0 — Yeni Nesil Etkileşimli Laboratuvarlar
 * 1) C# Formlar Sürükle-Bırak Form Tasarımcısı & Olay Tabanlı Programlama Laboratuvarı
 * 2) Ağ Teknolojileri Laboratuvarı (PC, Switch, Router, IPv4 / CIDR Alt Ağ Hesabı & Ping Simülasyonu)
 * 3) Okul Öncesi & İlkokul Görsel Blok Tabanlı Kodlama Oyunu (3 Seviyeli Robot Labirenti)
 * Not: Tüm modüller eğitim amaçlı tarayıcı içi simülasyonlardır.
 */
(function () {
  'use strict';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ==================== 1. C# FORMLAR SÜRÜKLE-BIRAK TASARIMCI ==================== */
  function renderCSharpDesigner(host) {
    if (!host) return;
    let controls = [
      { id: 'label1', type: 'Label', text: 'Öğrenci Kayıt Formu', x: 18, y: 16, color: '#0f172a' },
      { id: 'textBox1', type: 'TextBox', text: 'Ada Yılmaz', x: 18, y: 54, color: '#ffffff' },
      { id: 'button1', type: 'Button', text: 'Kaydet', x: 18, y: 98, color: '#6845e5', clickMsg: 'Kayıt başarılı!' }
    ];
    let selId = 'button1', statusText = 'Önizlemede düğmeye tıklayarak Click olayını test et.';

    const genCode = () => controls.map(c =>
      c.id + '.Text = "' + c.text + '";' +
      (c.type === 'Button' ? '\n' + c.id + '.Click += (s, e) => { label1.Text = "' + (c.clickMsg || 'Tıklandı') + '"; };' : '')
    ).join('\n');

    const draw = () => {
      const sel = controls.find(c => c.id === selId) || controls[0];
      host.innerHTML =
        '<section class="panel" id="v40CSharpDesigner" style="margin-top:18px">' +
          '<div class="section-head" style="margin-bottom:10px">' +
            '<div><span class="section-kicker">C# Windows Forms Görsel Tasarımcı (v4.0 — Eğitim Laboratuvarı)</span><h2 style="margin:2px 0 0">Bileşen Ekle, Özellik Düzenle &amp; Olayları Canlı Çalıştır</h2></div>' +
          '</div>' +
          '<div class="tools" style="margin-bottom:10px">' +
            '<button type="button" class="secondary sm" data-cs-add="Button">＋ Button</button>' +
            '<button type="button" class="secondary sm" data-cs-add="Label">＋ Label</button>' +
            '<button type="button" class="secondary sm" data-cs-add="TextBox">＋ TextBox</button>' +
            '<button type="button" class="secondary sm" data-cs-add="CheckBox">＋ CheckBox</button>' +
            '<button type="button" class="secondary sm" data-cs-add="ProgressBar">＋ ProgressBar</button>' +
          '</div>' +
          '<div class="v33-anim-grid">' +
            '<div style="border:2px solid #475569;border-radius:12px;overflow:hidden;background:#f8fafc">' +
              '<div style="background:#1e293b;color:#fff;padding:6px 12px;font-size:12px;font-weight:700;display:flex;justify-content:space-between"><span>Form1.cs [Tasarım &amp; Canlı Test]</span><span>− □ ×</span></div>' +
              '<div id="csFormCanvas" style="position:relative;min-height:215px;padding:14px;display:grid;gap:10px;align-content:start">' +
                controls.map(c => {
                  const active = c.id === selId ? 'outline:2px dashed #6845e5;outline-offset:3px;' : '';
                  if (c.type === 'Label') return '<div data-cs-sel="' + esc(c.id) + '" style="font-weight:800;color:' + esc(c.color) + ';cursor:pointer;' + active + '">' + esc(c.text) + '</div>';
                  if (c.type === 'TextBox') return '<input data-cs-sel="' + esc(c.id) + '" value="' + esc(c.text) + '" style="padding:7px 10px;border:1px solid #94a3b8;border-radius:6px;max-width:240px;' + active + '">';
                  if (c.type === 'CheckBox') return '<label data-cs-sel="' + esc(c.id) + '" style="display:flex;gap:6px;align-items:center;font-size:13.5px;color:#0f172a;' + active + '"><input type="checkbox" checked> ' + esc(c.text) + '</label>';
                  if (c.type === 'ProgressBar') return '<progress data-cs-sel="' + esc(c.id) + '" value="70" max="100" style="width:220px;height:18px;' + active + '"></progress>';
                  return '<button type="button" data-cs-sel="' + esc(c.id) + '" data-cs-click="' + esc(c.id) + '" style="width:fit-content;padding:8px 16px;border:0;border-radius:8px;background:' + esc(c.color) + ';color:#fff;font-weight:700;cursor:pointer;' + active + '">' + esc(c.text) + '</button>';
                }).join('') +
              '</div>' +
              '<div id="csFormStatus" style="padding:7px 12px;background:#e2e8f0;color:#0f172a;font-size:12px;font-weight:700">⚡ ' + esc(statusText) + '</div>' +
            '</div>' +
            '<div class="v33-anim-vis">' +
              (sel ? '<div class="proj-batch-card"><strong>Özellikler (' + esc(sel.id) + ' · ' + esc(sel.type) + ')</strong>' +
                '<div class="ex-form-group"><label>Text</label><input id="csPropText" value="' + esc(sel.text) + '"></div>' +
                (sel.type === 'Button' ? '<div class="ex-form-group"><label>Click Olay Mesajı</label><input id="csPropMsg" value="' + esc(sel.clickMsg || '') + '"></div>' : '') +
                '<button type="button" class="primary sm" id="csPropSave">✓ Özelliği Uygula</button></div>' : '') +
              '<pre class="ex-code-box" style="margin:0;max-height:130px;font-size:11.5px">' + esc(genCode()) + '</pre>' +
            '</div>' +
          '</div>' +
        '</section>';

      host.querySelectorAll('[data-cs-add]').forEach(b => {
        b.onclick = () => {
          const t = b.dataset.csAdd;
          const id = t.toLowerCase() + (controls.length + 1);
          controls.push({ id, type: t, text: t === 'Button' ? 'Yeni Düğme' : t === 'CheckBox' ? 'Onaylıyorum' : 'Yeni ' + t, x: 18, y: 20, color: t === 'Button' ? '#059669' : '#0f172a', clickMsg: id + ' tıklandı!' });
          selId = id; draw();
        };
      });
      host.querySelectorAll('[data-cs-sel]').forEach(el => {
        el.onclick = () => {
          selId = el.dataset.csSel;
          if (el.dataset.csClick) {
            const c = controls.find(x => x.id === el.dataset.csClick);
            const lbl = controls.find(x => x.type === 'Label');
            if (lbl && c) lbl.text = c.clickMsg || 'Tıklandı!';
            statusText = c.id + '.Click tetiklendi → "' + (c.clickMsg || 'Tıklandı!') + '"';
          }
          draw();
        };
      });
      const saveBtn = host.querySelector('#csPropSave');
      if (saveBtn && sel) {
        saveBtn.onclick = () => {
          sel.text = host.querySelector('#csPropText')?.value || sel.text;
          if (sel.type === 'Button') sel.clickMsg = host.querySelector('#csPropMsg')?.value || sel.clickMsg;
          draw();
        };
      }
    };
    draw();
  }

  /* ==================== 2. AĞ TEKNOLOJİLERİ LABORATUVARI ==================== */
  function ipToInt(ip) {
    const p = String(ip || '').trim().split('.').map(Number);
    if (p.length !== 4 || p.some(n => !Number.isInteger(n) || n < 0 || n > 255)) return null;
    return (((p[0] << 24) >>> 0) + (p[1] << 16) + (p[2] << 8) + p[3]) >>> 0;
  }
  function intToIp(n) { return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.'); }

  function analyzeSubnet(ipStr, cidr) {
    const ip = ipToInt(ipStr);
    const c = Math.max(8, Math.min(30, Number(cidr) || 24));
    if (ip === null) return null;
    const mask = (0xffffffff << (32 - c)) >>> 0;
    const net = (ip & mask) >>> 0;
    const bc = (net | (~mask >>> 0)) >>> 0;
    const hosts = Math.max(0, (1 << (32 - c)) - 2);
    return { ip: ipStr, cidr: c, mask: intToIp(mask), network: intToIp(net), broadcast: intToIp(bc), firstHost: intToIp(net + 1), lastHost: intToIp(bc - 1), hosts, netInt: net };
  }

  function renderNetworkLab(host) {
    if (!host) return;
    let pc1Ip = '192.168.1.10', pc2Ip = '192.168.1.25', cidr = 24, routerOn = true, pingLog = [];

    const draw = () => {
      const s1 = analyzeSubnet(pc1Ip, cidr), s2 = analyzeSubnet(pc2Ip, cidr);
      const sameNet = Boolean(s1 && s2 && s1.netInt === s2.netInt);
      host.innerHTML =
        '<section class="panel" id="v40NetworkLab">' +
          '<div class="section-head" style="margin-bottom:12px">' +
            '<div><span class="section-kicker">Ağ Teknolojileri Laboratuvarı (v4.0 — Eğitim Simülasyonu)</span><h2 style="margin:2px 0 0">PC · Switch · Router Topolojisi, Alt Ağ Hesabı &amp; Ping Testi</h2></div>' +
          '</div>' +
          '<svg viewBox="0 0 640 165" style="width:100%;background:#0b1520;border-radius:14px;border:1px solid #263f4b;margin-bottom:12px" role="img" aria-label="Ağ topolojisi">' +
            '<line x1="115" y1="82" x2="255" y2="82" stroke="#38bdf8" stroke-width="3"/>' +
            '<line x1="335" y1="82" x2="405" y2="82" stroke="' + (routerOn ? '#10b981' : '#ef4444') + '" stroke-width="3" stroke-dasharray="' + (routerOn ? '' : '6 4') + '"/>' +
            '<line x1="485" y1="82" x2="530" y2="82" stroke="#38bdf8" stroke-width="3"/>' +
            '<rect x="20" y="48" width="95" height="68" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/><text x="67" y="76" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">💻 PC-1</text><text x="67" y="98" fill="#7dd3fc" font-size="10" text-anchor="middle">' + esc(pc1Ip) + '</text>' +
            '<rect x="255" y="54" width="80" height="56" rx="8" fill="#1e3a5f" stroke="#60a5fa" stroke-width="2"/><text x="295" y="86" fill="#fff" font-size="11.5" font-weight="700" text-anchor="middle">🔀 Switch</text>' +
            '<rect x="405" y="54" width="80" height="56" rx="28" fill="' + (routerOn ? '#064e3b' : '#450a0a') + '" stroke="' + (routerOn ? '#34d399' : '#f87171') + '" stroke-width="2"/><text x="445" y="86" fill="#fff" font-size="11.5" font-weight="700" text-anchor="middle">🌐 Router</text>' +
            '<rect x="530" y="48" width="95" height="68" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/><text x="577" y="76" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">💻 PC-2</text><text x="577" y="98" fill="#7dd3fc" font-size="10" text-anchor="middle">' + esc(pc2Ip) + '</text>' +
          '</svg>' +
          '<div class="ex-grid-2">' +
            '<div class="proj-batch-card">' +
              '<strong>⚙ IP &amp; Alt Ağ Ayarları</strong>' +
              '<div class="ex-form-group"><label for="netPc1">PC-1 IPv4</label><input id="netPc1" value="' + esc(pc1Ip) + '"></div>' +
              '<div class="ex-form-group"><label for="netPc2">PC-2 IPv4</label><input id="netPc2" value="' + esc(pc2Ip) + '"></div>' +
              '<div class="ex-form-group"><label for="netCidr">Alt Ağ Maskesi (CIDR)</label><select id="netCidr"><option value="24"' + (cidr === 24 ? ' selected' : '') + '>/24 (255.255.255.0 · 254 host)</option><option value="26"' + (cidr === 26 ? ' selected' : '') + '>/26 (255.255.255.192 · 62 host)</option><option value="16"' + (cidr === 16 ? ' selected' : '') + '>/16 (255.255.0.0 · 65534 host)</option></select></div>' +
              '<div class="tools">' +
                '<button type="button" class="primary sm" id="netPingBtn">📡 PC-1 → PC-2 Ping Gönder</button>' +
                '<button type="button" class="secondary sm" id="netRouterBtn">' + (routerOn ? '🟢 Router Açık' : '🔴 Router Kapalı') + '</button>' +
              '</div>' +
            '</div>' +
            '<div class="proj-batch-card">' +
              '<strong>📊 Alt Ağ Çözümleme &amp; Ping Konsolu</strong>' +
              (s1 ? '<div style="font-size:12.5px">PC-1 Ağı: <code>' + s1.network + '/' + s1.cidr + '</code> · Maske: <code>' + s1.mask + '</code> · Host: <b>' + s1.hosts + '</b> · Yayın: <code>' + s1.broadcast + '</code></div>' : '<div style="color:#dc2626">Geçersiz PC-1 IPv4 adresi</div>') +
              '<div style="font-size:12.5px">Aynı Alt Ağda mı?: <strong>' + (sameNet ? '✓ EVET (Doğrudan L2 Switch)' : '✗ HAYIR (L3 Router Gerekli)') + '</strong></div>' +
              '<pre id="netPingOut" class="ex-code-box" style="margin:0;min-height:92px;font-size:11.5px">' + esc(pingLog.length ? pingLog.join('\n') : 'Ping göndermek için "PC-1 → PC-2 Ping Gönder" düğmesine tıkla.') + '</pre>' +
            '</div>' +
          '</div>' +
        '</section>';

      host.querySelector('#netPc1').onchange = e => { pc1Ip = e.target.value.trim(); draw(); };
      host.querySelector('#netPc2').onchange = e => { pc2Ip = e.target.value.trim(); draw(); };
      host.querySelector('#netCidr').onchange = e => { cidr = Number(e.target.value); draw(); };
      host.querySelector('#netRouterBtn').onclick = () => { routerOn = !routerOn; draw(); };
      host.querySelector('#netPingBtn').onclick = () => {
        pc1Ip = host.querySelector('#netPc1').value.trim();
        pc2Ip = host.querySelector('#netPc2').value.trim();
        const a = analyzeSubnet(pc1Ip, cidr), b = analyzeSubnet(pc2Ip, cidr);
        if (!a || !b) { pingLog = ['❌ Hata: Geçerli IPv4 adresi girin (ör. 192.168.1.10).']; draw(); return; }
        if (a.netInt === b.netInt) {
          pingLog = ['PING ' + pc2Ip + ' (32 bayt):', '1) ARP: ' + pc2Ip + ' MAC adresi Switch üzerinden bulundu.', '2) ICMP Reply from ' + pc2Ip + ': time=1ms TTL=64 (Aynı alt ağ ✓)'];
        } else if (routerOn) {
          pingLog = ['PING ' + pc2Ip + ' (farklı alt ağ):', '1) PC-1 → Varsayılan Ağ Geçidi (Router)', '2) Router yönlendirme tablosu → ' + b.network + '/' + b.cidr, '3) ICMP Reply from ' + pc2Ip + ': time=3ms TTL=63 (Router üzerinden ulaşıldı ✓)'];
        } else {
          pingLog = ['PING ' + pc2Ip + ' (farklı alt ağ):', '❌ Destination Host Unreachable — Farklı alt ağlar arası iletişim için Router açık olmalıdır!'];
        }
        draw();
      };
    };
    draw();
  }

  /* ==================== 3. OKUL ÖNCESİ & İLKOKUL GÖRSEL BLOK KODLAMA OYUNU ==================== */
  function renderBlockCodingGame(host) {
    if (!host) return;
    const LEVELS = [
      { name: 'Seviye 1: Yıldızı Topla', size: 4, start: [0, 2, 0], goal: [3, 2], walls: [[1, 1], [2, 1]] },
      { name: 'Seviye 2: Köşeyi Dön', size: 4, start: [0, 3, 0], goal: [2, 1], walls: [[1, 2], [2, 2]] },
      { name: 'Seviye 3: Bahçe Labirenti', size: 5, start: [0, 4, 0], goal: [4, 2], walls: [[1, 4], [2, 3], [3, 3]] }
    ];
    let lvIdx = 0, prog = [], msg = 'Bloklara tıklayarak robotu ⭐ yıldıza ulaştır!';
    let rx = LEVELS[0].start[0], ry = LEVELS[0].start[1], rdir = LEVELS[0].start[2], won = false;
    const DIRS = [[1, 0, '➡'], [0, 1, '⬇'], [-1, 0, '⬅'], [0, -1, '⬆']];

    const resetPos = () => { const L = LEVELS[lvIdx]; rx = L.start[0]; ry = L.start[1]; rdir = L.start[2]; won = false; };

    const draw = () => {
      const L = LEVELS[lvIdx];
      let gridHtml = '<div style="display:grid;grid-template-columns:repeat(' + L.size + ',52px);gap:6px;justify-content:center;padding:12px;background:#f0fdf4;border-radius:16px;border:2px solid #86efac">';
      for (let y = 0; y < L.size; y++) {
        for (let x = 0; x < L.size; x++) {
          const isWall = L.walls.some(w => w[0] === x && w[1] === y);
          const isGoal = L.goal[0] === x && L.goal[1] === y;
          const isBot = rx === x && ry === y;
          const bg = isWall ? '#cbd5e1' : isGoal ? '#fef08a' : '#ffffff';
          const ico = isBot ? '🤖' + DIRS[rdir][2] : isGoal ? '⭐' : isWall ? '🧱' : '';
          gridHtml += '<div style="width:52px;height:52px;border-radius:12px;background:' + bg + ';border:2px solid #bbf7d0;display:grid;place-items:center;font-size:20px">' + ico + '</div>';
        }
      }
      gridHtml += '</div>';

      host.innerHTML =
        '<section class="panel" id="v40BlockGame" style="margin-top:18px">' +
          '<div class="section-head" style="margin-bottom:10px">' +
            '<div><span class="section-kicker">Okul Öncesi &amp; İlkokul Görsel Blok Kodlama Oyunu (v4.0)</span><h2 style="margin:2px 0 0">🤖 ' + esc(L.name) + '</h2></div>' +
            '<div class="tools">' + LEVELS.map((x, i) => '<button type="button" class="' + (i === lvIdx ? 'primary' : 'secondary') + ' sm" data-bg-lv="' + i + '">Seviye ' + (i + 1) + '</button>').join('') + '</div>' +
          '</div>' +
          '<div class="v33-anim-grid">' +
            gridHtml +
            '<div class="v33-anim-vis">' +
              '<div class="tools">' +
                '<button type="button" class="primary sm" data-bg-add="F">⬆ İleri Git</button>' +
                '<button type="button" class="secondary sm" data-bg-add="L">↩ Sola Dön</button>' +
                '<button type="button" class="secondary sm" data-bg-add="R">↪ Sağa Dön</button>' +
                '<button type="button" class="secondary sm" data-bg-add="F2">🔁 2x İleri</button>' +
              '</div>' +
              '<div class="proj-batch-card" style="min-height:60px"><strong>🧩 Kod Blokların (' + prog.length + ')</strong>' +
                '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
                  (prog.length ? prog.map((b, i) => '<span class="proj-status-pill ok">' + (i + 1) + '. ' + ({ F: '⬆ İleri', L: '↩ Sol', R: '↪ Sağ', F2: '🔁 2x İleri' }[b]) + '</span>').join('') : '<small class="muted">Henüz blok eklenmedi.</small>') +
                '</div>' +
              '</div>' +
              '<div class="tools">' +
                '<button type="button" class="primary sm" id="bgRunBtn">▶ Robotu Çalıştır</button>' +
                '<button type="button" class="secondary sm" id="bgClearBtn">↺ Blokları Temizle</button>' +
              '</div>' +
              '<div id="bgMsg" style="font-weight:800;font-size:14px;color:' + (won ? '#059669' : 'var(--ink)') + '">' + esc(msg) + '</div>' +
            '</div>' +
          '</div>' +
        '</section>';

      host.querySelectorAll('[data-bg-lv]').forEach(b => b.onclick = () => { lvIdx = +b.dataset.bgLv; prog = []; resetPos(); msg = 'Yeni seviye hazır!'; draw(); });
      host.querySelectorAll('[data-bg-add]').forEach(b => b.onclick = () => { if (prog.length < 16) { prog.push(b.dataset.bgAdd); draw(); } });
      host.querySelector('#bgClearBtn').onclick = () => { prog = []; resetPos(); msg = 'Bloklar temizlendi.'; draw(); };
      host.querySelector('#bgRunBtn').onclick = () => {
        resetPos();
        const expanded = prog.flatMap(b => b === 'F2' ? ['F', 'F'] : [b]);
        let hitWall = false;
        for (const cmd of expanded) {
          if (cmd === 'L') rdir = (rdir + 3) % 4;
          else if (cmd === 'R') rdir = (rdir + 1) % 4;
          else {
            const nx = rx + DIRS[rdir][0], ny = ry + DIRS[rdir][1];
            if (nx < 0 || ny < 0 || nx >= L.size || ny >= L.size || L.walls.some(w => w[0] === nx && w[1] === ny)) { hitWall = true; break; }
            rx = nx; ry = ny;
          }
        }
        won = rx === L.goal[0] && ry === L.goal[1];
        msg = won ? '🎉 Harika! Robot yıldıza ulaştı! +15 XP' : hitWall ? '🧱 Robot engele veya kenara çarptı, yönünü kontrol et!' : 'Henüz yıldıza ulaşmadın, birkaç blok daha ekle!';
        draw();
      };
    };
    draw();
  }

  window.LCV40Labs = { renderCSharpDesigner, renderNetworkLab, renderBlockCodingGame, analyzeSubnet };
})();
