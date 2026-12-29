/* LittleCode v4.1 — Derinleştirilmiş C# Formlar, Düzenlenebilir Ağ Laboratuvarı & Çocuklar İçin Blok Kodlama Oyunu
 * - Tümünde LCStudioStore (otomatik kayıt, kaydet/yeniden aç, geri al/yinele, dışa aktarma)
 * - C# Formlar: Gerçek sürükle-bırak konumlandırma, genişlik/yükseklik boyutlandırma, olay türü (Click/TextChanged/CheckedChanged) ve .cs dışa aktarma
 * - Ağ Laboratuvarı: Cihaz ekle (PC/Switch/Router), iki cihaz arasına kablo bağla/kopar, IP/CIDR yapılandır, BFS yol bulucu Ping
 * - Blok Kodlama Oyunu: 5 yaşa uygun seviye, sürükle-bırak & dokunmatik sıralama, kalıcı seviye kaydı ve gerçek XP senkronizasyonu (+15 XP/seviye)
 */
(function () {
  'use strict';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function mkStore(key, init) {
    if (window.LCStudioStore) return window.LCStudioStore.create(key, init);
    let st = JSON.parse(JSON.stringify(init));
    return { get: () => st, commit: fn => { fn(st); return st; }, renderBarHtml: () => '', bindBar: () => {} };
  }

  /* ==================== 1. C# FORMLAR SÜRÜKLE-BIRAK & BOYUTLANDIRMALI TASARIMCI ==================== */
  function renderCSharpDesigner(host) {
    if (!host) return;
    const store = mkStore('csharp-designer', {
      selId: 'button1',
      statusText: 'Kontrolleri sürükleyerek taşı veya düğmeye tıklayarak Click olayını test et.',
      controls: [
        { id: 'label1', type: 'Label', text: 'Öğrenci Kayıt Formu', x: 14, y: 12, w: 220, h: 28, color: '#0f172a', eventType: 'Click', eventMsg: 'Etiket tıklandı' },
        { id: 'textBox1', type: 'TextBox', text: 'Ada Yılmaz', x: 14, y: 50, w: 210, h: 34, color: '#ffffff', eventType: 'TextChanged', eventMsg: 'Metin değişti!' },
        { id: 'button1', type: 'Button', text: 'Kaydet', x: 14, y: 98, w: 130, h: 38, color: '#6845e5', eventType: 'Click', eventMsg: 'Kayıt başarılı!' }
      ]
    });

    const genCode = ctrls => ctrls.map(c =>
      c.id + '.Text = "' + c.text + '"; ' + c.id + '.Location = new Point(' + (c.x || 14) + ', ' + (c.y || 14) + '); ' + c.id + '.Size = new Size(' + (c.w || 130) + ', ' + (c.h || 34) + ');' +
      (c.type === 'Button' || c.type === 'CheckBox'
        ? '\n' + c.id + '.' + (c.eventType || 'Click') + ' += (s, e) => { label1.Text = "' + (c.eventMsg || 'Tıklandı') + '"; };'
        : '')
    ).join('\n');

    const draw = () => {
      const st = store.get();
      const sel = st.controls.find(c => c.id === st.selId) || st.controls[0];
      const csCode = genCode(st.controls);

      host.innerHTML =
        '<section class="panel" id="v40CSharpDesigner" style="margin-top:18px">' +
          '<div class="section-head" style="margin-bottom:10px">' +
            '<div><span class="section-kicker">C# Windows Forms Görsel Tasarımcı (v4.1 — Sürükle-Bırak &amp; Boyutlandırma)</span><h2 style="margin:2px 0 0">Bileşenleri Sürükle, Boyutlandır, Olay Yaz &amp; .cs İndir</h2></div>' +
            '<button type="button" class="primary sm" id="csExportCs">↓ Form1.cs İndir</button>' +
          '</div>' +
          store.renderBarHtml() +
          '<div class="tools" style="margin-bottom:10px">' +
            '<button type="button" class="secondary sm" data-cs-add="Button">＋ Button</button>' +
            '<button type="button" class="secondary sm" data-cs-add="Label">＋ Label</button>' +
            '<button type="button" class="secondary sm" data-cs-add="TextBox">＋ TextBox</button>' +
            '<button type="button" class="secondary sm" data-cs-add="CheckBox">＋ CheckBox</button>' +
            '<button type="button" class="secondary sm" data-cs-add="ProgressBar">＋ ProgressBar</button>' +
          '</div>' +
          '<div class="v33-anim-grid">' +
            '<div style="border:2px solid #475569;border-radius:12px;overflow:hidden;background:#f8fafc">' +
              '<div style="background:#1e293b;color:#fff;padding:6px 12px;font-size:12px;font-weight:700;display:flex;justify-content:space-between"><span>Form1.cs [Sürükle-Bırak &amp; Canlı Test]</span><span>− □ ×</span></div>' +
              '<div id="csFormCanvas" style="position:relative;height:240px;overflow:hidden;touch-action:none">' +
                st.controls.map(c => {
                  const active = c.id === sel?.id ? 'outline:2px dashed #6845e5;outline-offset:2px;' : '';
                  const pos = 'position:absolute;left:' + (c.x || 14) + 'px;top:' + (c.y || 14) + 'px;width:' + (c.w || 140) + 'px;height:' + (c.h || 34) + 'px;cursor:grab;' + active;
                  if (c.type === 'Label') return '<div data-cs-sel="' + esc(c.id) + '" style="' + pos + 'font-weight:800;color:' + esc(c.color) + ';display:flex;align-items:center">' + esc(c.text) + '</div>';
                  if (c.type === 'TextBox') return '<input data-cs-sel="' + esc(c.id) + '" value="' + esc(c.text) + '" style="' + pos + 'padding:4px 8px;border:1px solid #94a3b8;border-radius:6px">';
                  if (c.type === 'CheckBox') return '<label data-cs-sel="' + esc(c.id) + '" data-cs-click="' + esc(c.id) + '" style="' + pos + 'display:flex;gap:6px;align-items:center;font-size:13px;color:#0f172a"><input type="checkbox" checked> ' + esc(c.text) + '</label>';
                  if (c.type === 'ProgressBar') return '<progress data-cs-sel="' + esc(c.id) + '" value="75" max="100" style="' + pos + '"></progress>';
                  return '<button type="button" data-cs-sel="' + esc(c.id) + '" data-cs-click="' + esc(c.id) + '" style="' + pos + 'border:0;border-radius:8px;background:' + esc(c.color) + ';color:#fff;font-weight:700">' + esc(c.text) + '</button>';
                }).join('') +
              '</div>' +
              '<div id="csFormStatus" style="padding:7px 12px;background:#e2e8f0;color:#0f172a;font-size:12px;font-weight:700">⚡ ' + esc(st.statusText) + '</div>' +
            '</div>' +
            '<div class="v33-anim-vis">' +
              (sel ? '<div class="proj-batch-card"><strong>Özellikler (' + esc(sel.id) + ' · ' + esc(sel.type) + ')</strong>' +
                '<div class="ex-form-group"><label>Text</label><input id="csPropText" value="' + esc(sel.text) + '"></div>' +
                '<div class="ex-grid-2">' +
                  '<label style="font-size:11.5px;font-weight:700">Genişlik: ' + (sel.w || 140) + 'px <input id="csPropW" type="range" min="70" max="280" value="' + (sel.w || 140) + '"></label>' +
                  '<label style="font-size:11.5px;font-weight:700">Yükseklik: ' + (sel.h || 34) + 'px <input id="csPropH" type="range" min="24" max="72" value="' + (sel.h || 34) + '"></label>' +
                '</div>' +
                '<div class="ex-grid-2">' +
                  '<div class="ex-form-group"><label>Olay</label><select id="csPropEv"><option value="Click"' + (sel.eventType === 'Click' ? ' selected' : '') + '>Click</option><option value="TextChanged"' + (sel.eventType === 'TextChanged' ? ' selected' : '') + '>TextChanged</option><option value="CheckedChanged"' + (sel.eventType === 'CheckedChanged' ? ' selected' : '') + '>CheckedChanged</option></select></div>' +
                  '<div class="ex-form-group"><label>Olay Mesajı</label><input id="csPropMsg" value="' + esc(sel.eventMsg || '') + '"></div>' +
                '</div>' +
                '<div class="tools"><button type="button" class="primary sm" id="csPropSave">✓ Uygula</button><button type="button" class="secondary sm" id="csPropDel">🗑 Sil</button></div>' +
              '</div>' : '') +
              '<pre class="ex-code-box" style="margin:0;max-height:130px;font-size:11px">' + esc(csCode) + '</pre>' +
            '</div>' +
          '</div>' +
        '</section>';

      store.bindBar(host, draw);
      const canvas = host.querySelector('#csFormCanvas');
      let dragId = null, dx = 0, dy = 0, moved = false;
      canvas.querySelectorAll('[data-cs-sel]').forEach(el => {
        el.onpointerdown = e => {
          const c = store.get().controls.find(x => x.id === el.dataset.csSel);
          if (!c) return;
          dragId = c.id; moved = false;
          const r = canvas.getBoundingClientRect();
          dx = (e.clientX - r.left) - (c.x || 14); dy = (e.clientY - r.top) - (c.y || 14);
          el.setPointerCapture?.(e.pointerId);
        };
        el.onpointermove = e => {
          if (dragId !== el.dataset.csSel) return;
          const r = canvas.getBoundingClientRect();
          const nx = Math.max(4, Math.min(260, Math.round((e.clientX - r.left) - dx)));
          const ny = Math.max(4, Math.min(200, Math.round((e.clientY - r.top) - dy)));
          const c = store.get().controls.find(x => x.id === dragId);
          if (c && (Math.abs(nx - c.x) > 2 || Math.abs(ny - c.y) > 2)) { moved = true; c.x = nx; c.y = ny; el.style.left = nx + 'px'; el.style.top = ny + 'px'; }
        };
        el.onpointerup = () => {
          if (dragId !== el.dataset.csSel) return;
          const id = dragId; dragId = null;
          store.commit(s => {
            s.selId = id;
            if (!moved && el.dataset.csClick) {
              const c = s.controls.find(x => x.id === id);
              const lbl = s.controls.find(x => x.type === 'Label');
              if (lbl && c) lbl.text = c.eventMsg || 'Tıklandı!';
              s.statusText = c.id + '.' + (c.eventType || 'Click') + ' tetiklendi → "' + (c.eventMsg || 'Tıklandı!') + '"';
            }
          });
          draw();
        };
      });

      host.querySelectorAll('[data-cs-add]').forEach(b => {
        b.onclick = () => {
          const t = b.dataset.csAdd;
          store.commit(s => {
            const id = t.toLowerCase() + (s.controls.length + 1);
            s.controls.push({ id, type: t, text: t === 'Button' ? 'Yeni Düğme' : t === 'CheckBox' ? 'Onaylıyorum' : 'Yeni ' + t, x: 18 + (s.controls.length % 3) * 24, y: 145, w: 145, h: 34, color: t === 'Button' ? '#059669' : '#0f172a', eventType: 'Click', eventMsg: id + ' tıklandı!' });
            s.selId = id;
          }); draw();
        };
      });
      host.querySelector('#csPropSave')?.addEventListener('click', () => {
        store.commit(s => {
          const c = s.controls.find(x => x.id === sel.id);
          if (!c) return;
          c.text = host.querySelector('#csPropText').value;
          c.w = +host.querySelector('#csPropW').value;
          c.h = +host.querySelector('#csPropH').value;
          c.eventType = host.querySelector('#csPropEv').value;
          c.eventMsg = host.querySelector('#csPropMsg').value;
        }); draw();
      });
      host.querySelector('#csPropDel')?.addEventListener('click', () => { store.commit(s => { s.controls = s.controls.filter(x => x.id !== sel.id); }); draw(); });
      host.querySelector('#csExportCs').onclick = () => {
        const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csCode], { type: 'text/plain;charset=utf-8' })); a.download = 'Form1.cs'; a.click();
      };
    };
    draw();
  }

  /* ==================== 2. DÜZENLENEBİLİR AĞ TEKNOLOJİLERİ LABORATUVARI ==================== */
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
    const DNS_RECORDS = {
      'littlecode.com.tr': '10.0.0.50',
      'sunucu.okul.local': '10.0.0.50',
      'pc2.okul.local': '192.168.1.25',
      'pc1.okul.local': '192.168.1.10',
      'router.local': '192.168.1.1'
    };
    const MISSIONS = [
      {
        id: 'm1-dhcp',
        title: 'Görev 1: Yanlış IP / DHCP ile Otomatik Yapılandırma',
        desc: 'PC-1 yanlış alt ağda (172.16.0.99) bırakıldığı için PC-2 (192.168.1.25) ile konuşamıyor. "📡 DHCP IP Al" düğmesiyle PC-1’e otomatik LAN adresi ata ve PC-2’ye başarılı Ping at!',
        setup(s) {
          s.srcId = 'pc1'; s.dstId = 'pc2'; s.cidr = 24;
          const p1 = s.nodes.find(n => n.id === 'pc1'); if (p1) { p1.ip = '172.16.0.99'; p1.gw = '0.0.0.0'; }
          const r1 = s.nodes.find(n => n.id === 'r1'); if (r1) r1.on = true;
          if (!s.links.some(([a, b]) => (a === 'pc1' && b === 'sw1') || (a === 'sw1' && b === 'pc1'))) s.links.push(['pc1', 'sw1']);
        },
        check(s, lastOk, lastDstIp) {
          const p1 = s.nodes.find(n => n.id === 'pc1'), p2 = s.nodes.find(n => n.id === 'pc2');
          const a = analyzeSubnet(p1?.ip, s.cidr), b = analyzeSubnet(p2?.ip, s.cidr);
          return lastOk && a && b && a.netInt === b.netInt && lastDstIp === p2?.ip;
        }
      },
      {
        id: 'm2-gw',
        title: 'Görev 2: Eksik Varsayılan Ağ Geçidi (L3 Yönlendirme)',
        desc: 'PC-1’in ağ geçidi (GW) hatalı (192.168.1.99) olduğu için farklı alt ağdaki PC-3 (10.0.0.50) adresine çıkamıyor. GW değerini Router arayüzüne (192.168.1.1) düzelt ve PC-3’e Ping at!',
        setup(s) {
          s.srcId = 'pc1'; s.dstId = 'pc3'; s.cidr = 24;
          const p1 = s.nodes.find(n => n.id === 'pc1'); if (p1) { p1.ip = '192.168.1.10'; p1.gw = '192.168.1.99'; }
          const r1 = s.nodes.find(n => n.id === 'r1'); if (r1) r1.on = true;
        },
        check(s, lastOk, lastDstIp) {
          const p1 = s.nodes.find(n => n.id === 'pc1');
          return lastOk && p1?.gw === '192.168.1.1' && lastDstIp === '10.0.0.50';
        }
      },
      {
        id: 'm3-dns',
        title: 'Görev 3: Kopuk Router & DNS Adı Çözümleme (littlecode.com.tr)',
        desc: 'Router-1 kapalı olduğu için "littlecode.com.tr" (10.0.0.50) alan adına erişilemiyor. Router’ı aç, DNS alan adı kutusuna littlecode.com.tr yaz ve Ping ile erişimi doğrula!',
        setup(s) {
          s.srcId = 'pc1'; s.dstId = 'pc3'; s.cidr = 24;
          const p1 = s.nodes.find(n => n.id === 'pc1'); if (p1) { p1.ip = '192.168.1.10'; p1.gw = '192.168.1.1'; }
          const r1 = s.nodes.find(n => n.id === 'r1'); if (r1) r1.on = false;
        },
        check(s, lastOk, lastDstIp, usedDns) {
          return lastOk && usedDns && lastDstIp === '10.0.0.50';
        }
      }
    ];
    const store = mkStore('network-lab-v42', {
      cidr: 24,
      dhcpNext: 100,
      dnsHost: 'littlecode.com.tr',
      activeMission: '',
      solvedMissions: [],
      srcId: 'pc1', dstId: 'pc2',
      nodes: [
        { id: 'pc1', kind: 'pc', name: 'PC-1', ip: '192.168.1.10', gw: '192.168.1.1', mac: '00:1A:2B:01:01:10', x: 78, y: 54, on: true },
        { id: 'pc2', kind: 'pc', name: 'PC-2', ip: '192.168.1.25', gw: '192.168.1.1', mac: '00:1A:2B:01:01:25', x: 78, y: 152, on: true },
        { id: 'sw1', kind: 'switch', name: 'Switch-1', ip: '', gw: '', mac: '00:1A:2B:FF:00:01', x: 255, y: 102, on: true },
        { id: 'r1', kind: 'router', name: 'Router-1', ip: '192.168.1.1', gw: '10.0.0.1', mac: '00:1A:2B:FE:00:01', x: 420, y: 102, on: true },
        { id: 'pc3', kind: 'pc', name: 'PC-3', ip: '10.0.0.50', gw: '10.0.0.1', mac: '00:1A:2B:02:02:50', x: 568, y: 102, on: true }
      ],
      links: [['pc1', 'sw1'], ['pc2', 'sw1'], ['sw1', 'r1'], ['r1', 'pc3']]
    });
    let pingLog = [], arpTable = [], activePath = [], packetStep = -1, pktTimer = null, lastPingOk = false, lastPingDstIp = '', lastUsedDns = false, missionFeedback = '';

    function findPath(nodes, links, fromId, toId, allowRouter) {
      const adj = new Map();
      nodes.forEach(n => adj.set(n.id, []));
      links.forEach(([a, b]) => { if (adj.has(a) && adj.has(b)) { adj.get(a).push(b); adj.get(b).push(a); } });
      const q = [[fromId]], seen = new Set([fromId]);
      while (q.length) {
        const path = q.shift(), last = path[path.length - 1];
        if (last === toId) return path;
        for (const nxt of adj.get(last) || []) {
          const nd = nodes.find(x => x.id === nxt);
          if (!seen.has(nxt) && nd && nd.on && (allowRouter || nd.kind !== 'router')) {
            seen.add(nxt); q.push([...path, nxt]);
          }
        }
      }
      return null;
    }

    const draw = () => {
      const st = store.get();
      const pcs = st.nodes.filter(n => n.kind === 'pc');
      const src = st.nodes.find(n => n.id === st.srcId) || pcs[0];
      const dst = st.nodes.find(n => n.id === st.dstId) || pcs[1] || pcs[0];
      const s1 = analyzeSubnet(src?.ip, st.cidr), s2 = analyzeSubnet(dst?.ip, st.cidr);
      const sameNet = Boolean(s1 && s2 && s1.netInt === s2.netInt);
      const pcOpts = pcs.map(n => '<option value="' + esc(n.id) + '">' + esc(n.name + ' (' + n.ip + ')') + '</option>').join('');
      const allOpts = st.nodes.map(n => '<option value="' + esc(n.id) + '">' + esc(n.name) + '</option>').join('');
      const pktNode = packetStep >= 0 && activePath[packetStep] ? st.nodes.find(n => n.id === activePath[packetStep]) : null;
      const routers = st.nodes.filter(n => n.kind === 'router');

      host.innerHTML =
        '<section class="panel" id="v40NetworkLab">' +
          '<div class="section-head" style="margin-bottom:10px">' +
            '<div><span class="section-kicker">Ağ Teknolojileri Laboratuvarı (v4.3 — L2 Switch, L3 Router, DHCP, DNS &amp; Sorun Giderme)</span><h2 style="margin:2px 0 0">DHCP (DORA) · DNS Çözümleme · ARP · Yönlendirme &amp; Sorun Giderme Görevleri</h2></div>' +
            '<div class="tools">' +
              '<button type="button" class="secondary sm" data-net-add="pc">＋ PC Ekle</button>' +
              '<button type="button" class="secondary sm" data-net-add="switch">＋ Switch</button>' +
              '<button type="button" class="secondary sm" data-net-add="router">＋ Router</button>' +
            '</div>' +
          '</div>' +
          store.renderBarHtml() +
          '<svg viewBox="0 0 640 205" style="width:100%;background:#0b1520;border-radius:14px;border:1px solid #263f4b;margin-bottom:12px" role="img" aria-label="L2/L3 ağ topolojisi">' +
            '<text x="16" y="18" fill="#94a3b8" font-size="10">LAN-A (192.168.1.0/24 — Switch L2)</text>' +
            '<text x="485" y="18" fill="#94a3b8" font-size="10">LAN-B (10.0.0.0/24)</text>' +
            st.links.map(([aId, bId]) => {
              const a = st.nodes.find(n => n.id === aId), b = st.nodes.find(n => n.id === bId);
              if (!a || !b) return '';
              const live = a.on && b.on;
              const onPath = activePath.some((id, idx) => (id === aId && activePath[idx + 1] === bId) || (id === bId && activePath[idx + 1] === aId));
              return '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="' + (!live ? '#ef4444' : onPath ? '#facc15' : '#38bdf8') + '" stroke-width="' + (onPath ? 4 : 2.6) + '" stroke-dasharray="' + (live ? '' : '5 4') + '"/>';
            }).join('') +
            st.nodes.map(n => {
              const fill = !n.on ? '#450a0a' : n.kind === 'router' ? '#064e3b' : n.kind === 'switch' ? '#1e3a5f' : '#1e293b';
              const stroke = !n.on ? '#f87171' : n.kind === 'router' ? '#34d399' : '#38bdf8';
              const ico = n.kind === 'router' ? '🌐' : n.kind === 'switch' ? '🔀' : '💻';
              return '<g><rect x="' + (n.x - 52) + '" y="' + (n.y - 29) + '" width="104" height="58" rx="' + (n.kind === 'router' ? 28 : 10) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>' +
                '<text x="' + n.x + '" y="' + (n.y - 8) + '" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">' + ico + ' ' + esc(n.name) + '</text>' +
                '<text x="' + n.x + '" y="' + (n.y + 8) + '" fill="#7dd3fc" font-size="9.5" text-anchor="middle">' + esc(n.ip || (n.on ? 'L2 Switch' : 'Kapalı')) + '</text>' +
                '<text x="' + n.x + '" y="' + (n.y + 21) + '" fill="#94a3b8" font-size="7.5" text-anchor="middle">' + esc(n.mac || '') + '</text></g>';
            }).join('') +
            (pktNode ? '<circle cx="' + pktNode.x + '" cy="' + (pktNode.y - 34) + '" r="8" fill="#facc15" stroke="#0f172a" stroke-width="2"/><text x="' + pktNode.x + '" y="' + (pktNode.y - 31) + '" fill="#0f172a" font-size="8" font-weight="800" text-anchor="middle">✉</text>' : '') +
          '</svg>' +
          '<div class="ex-grid-2">' +
            '<div class="proj-batch-card">' +
              '<strong>🔌 Ping Hedefi, Kablo &amp; IP Ayarları (' + st.nodes.length + ' cihaz · ' + st.links.length + ' kablo)</strong>' +
              '<div class="ex-grid-2">' +
                '<div class="ex-form-group"><label for="netSrcSel">Kaynak PC</label><select id="netSrcSel">' + pcOpts + '</select></div>' +
                '<div class="ex-form-group"><label for="netDstSel">Hedef PC</label><select id="netDstSel">' + pcOpts + '</select></div>' +
              '</div>' +
              '<div class="ex-grid-2">' +
                '<div class="ex-form-group"><label for="netPc1">Kaynak IPv4</label><input id="netPc1" value="' + esc(src?.ip || '') + '"></div>' +
                '<div class="ex-form-group"><label for="netPc2">Hedef IPv4</label><input id="netPc2" value="' + esc(dst?.ip || '') + '"></div>' +
              '</div>' +
              '<div class="ex-grid-2">' +
                '<div class="ex-form-group"><label for="netGw">Kaynak Ağ Geçidi (GW)</label><input id="netGw" value="' + esc(src?.gw || '192.168.1.1') + '"></div>' +
                '<div class="ex-form-group"><label for="netCidr">CIDR Maskesi</label><select id="netCidr"><option value="24"' + (st.cidr === 24 ? ' selected' : '') + '>/24 (255.255.255.0)</option><option value="26"' + (st.cidr === 26 ? ' selected' : '') + '>/26 (255.255.255.192)</option><option value="16"' + (st.cidr === 16 ? ' selected' : '') + '>/16 (255.255.0.0)</option></select></div>' +
              '</div>' +
              '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:6px">' +
                '<select id="netCabA" style="padding:5px;border-radius:8px;border:1px solid var(--line)">' + allOpts + '</select><span>↔</span>' +
                '<select id="netCabB" style="padding:5px;border-radius:8px;border:1px solid var(--line)">' + allOpts + '</select>' +
                '<button type="button" class="secondary sm" id="netLinkBtn">🔌 Bağla / Kopar</button>' +
              '</div>' +
              '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:6px">' +
                '<input id="netDnsInp" value="' + esc(st.dnsHost || 'littlecode.com.tr') + '" placeholder="DNS alan adı (ör. littlecode.com.tr)" aria-label="DNS alan adı" style="flex:1;min-width:145px;padding:6px 8px;border-radius:8px;border:1px solid var(--line);font-size:12.5px">' +
                '<button type="button" class="secondary sm" id="netDnsPingBtn">🌐 DNS Çöz &amp; Ping</button>' +
                '<button type="button" class="secondary sm" id="netDhcpBtn" title="Seçili kaynak PC’ye DHCP sunucusundan otomatik IP/GW ata">📡 DHCP IP Al</button>' +
              '</div>' +
              '<div class="tools">' +
                '<button type="button" class="primary sm" id="netPingBtn">📡 IP Ping &amp; Paket Canlandır</button>' +
                '<button type="button" class="secondary sm" id="netRouterBtn">' + (routers.some(n => n.on) ? '🟢 Router Açık' : '🔴 Router Kapalı') + '</button>' +
              '</div>' +
            '</div>' +
            '<div class="proj-batch-card">' +
              '<strong>📊 Yönlendirme Tablosu, ARP Önbelleği &amp; Ping İzleme</strong>' +
              (s1 ? '<div style="font-size:12px">Kaynak Ağı: <code>' + s1.network + '/' + s1.cidr + '</code> · Yayın: <code>' + s1.broadcast + '</code> · <strong>' + (sameNet ? 'Aynı alt ağ (L2 Switch — Router gerekmez!)' : 'Farklı alt ağ (L3 Router + GW gerekli)') + '</strong></div>' : '') +
              '<table class="ex-table" style="font-size:11.5px;margin:4px 0"><thead><tr><th>Hedef Ağ</th><th>Arayüz / Geçit</th><th>Durum</th></tr></thead><tbody>' +
                '<tr><td><code>192.168.1.0/' + st.cidr + '</code></td><td>eth0 (Switch-1 · Doğrudan)</td><td>Aktif</td></tr>' +
                '<tr><td><code>10.0.0.0/' + st.cidr + '</code></td><td>eth1 (Router-1 · 192.168.1.1)</td><td>' + (routers.some(n => n.on) ? 'Yönlendiriliyor' : 'Kapalı') + '</td></tr>' +
              '</tbody></table>' +
              '<div style="font-size:11.5px;margin:4px 0"><b>DNS Kayıtları (192.168.1.53):</b> ' + Object.entries(DNS_RECORDS).slice(0, 3).map(([h, ip]) => '<code>' + h + ' → ' + ip + '</code>').join(' · ') + '</div>' +
              (arpTable.length ? '<div style="font-size:11.5px"><b>ARP Tablosu:</b> ' + arpTable.map(a => '<code>' + esc(a.ip + ' → ' + a.mac) + '</code>').join(' · ') + '</div>' : '') +
              '<pre id="netPingOut" class="ex-code-box" style="margin:0;min-height:86px;font-size:11.5px">' + esc(pingLog.length ? pingLog.join('\n') : 'Aynı alt ağda Switch L2, farklı alt ağda Router L3, DHCP DORA ve DNS çözümlemeyi test et.') + '</pre>' +
            '</div>' +
          '</div>' +
          '<div class="proj-batch-card" style="margin-top:12px" id="netMissionsBox">' +
            '<div class="proj-batch-top"><strong>🛠 Etkileşimli Ağ Sorun Giderme Görevleri (' + (st.solvedMissions || []).length + '/' + MISSIONS.length + ' Çözüldü)</strong>' +
              '<div class="tools" style="gap:6px">' +
                MISSIONS.map(m => '<button type="button" class="' + (st.activeMission === m.id ? 'primary' : 'secondary') + ' sm" data-net-mission="' + m.id + '">' + ((st.solvedMissions || []).includes(m.id) ? '✓ ' : '') + esc(m.title.split(':')[0]) + '</button>').join('') +
              '</div>' +
            '</div>' +
            (st.activeMission ? (() => {
              const curM = MISSIONS.find(x => x.id === st.activeMission);
              return curM ? '<div style="font-size:13px;margin-top:6px"><b>' + esc(curM.title) + ':</b> ' + esc(curM.desc) + '</div>' : '';
            })() : '<p class="muted" style="margin:4px 0 0;font-size:12.5px">Bir sorun giderme görevi seçerek hatalı ağı gerçek IP/GW/DHCP/DNS adımlarıyla onar.</p>') +
            (missionFeedback ? '<div id="netMissionFeedback" style="margin-top:6px;font-size:12.5px;font-weight:700;color:#059669">' + esc(missionFeedback) + '</div>' : '') +
          '</div>' +
        '</section>';

      store.bindBar(host, draw);
      host.querySelector('#netSrcSel').value = src?.id || '';
      host.querySelector('#netDstSel').value = dst?.id || '';
      if (st.nodes.length > 1) host.querySelector('#netCabB').value = st.nodes[st.nodes.length - 1].id;

      host.querySelector('#netSrcSel').onchange = e => { store.commit(s => { s.srcId = e.target.value; }); draw(); };
      host.querySelector('#netDstSel').onchange = e => { store.commit(s => { s.dstId = e.target.value; }); draw(); };
      host.querySelectorAll('[data-net-add]').forEach(b => b.onclick = () => {
        const k = b.dataset.netAdd;
        store.commit(s => {
          const idx = s.nodes.length + 1, id = k + idx;
          const name = (k === 'pc' ? 'PC-' : k === 'switch' ? 'Switch-' : 'Router-') + idx;
          const x = Math.min(570, 90 + ((idx - 1) % 4) * 145), y = idx <= 5 ? 165 : 54;
          const mac = '00:1A:2B:0' + (idx % 9) + ':00:' + String(10 + idx).padStart(2, '0');
          s.nodes.push({ id, kind: k, name, ip: k === 'pc' ? ('192.168.1.' + (40 + idx)) : k === 'router' ? ('10.0.' + idx + '.1') : '', gw: '192.168.1.1', mac, x, y, on: true });
          const sw = s.nodes.find(x => x.kind === 'switch') || s.nodes[0];
          if (sw) s.links.push([sw.id, id]);
        }); draw();
      });
      host.querySelector('#netLinkBtn').onclick = () => {
        const a = host.querySelector('#netCabA').value, b = host.querySelector('#netCabB').value;
        if (!a || !b || a === b) return;
        store.commit(s => {
          const idx = s.links.findIndex(([x, y]) => (x === a && y === b) || (x === b && y === a));
          if (idx >= 0) s.links.splice(idx, 1); else s.links.push([a, b]);
        }); draw();
      };
      host.querySelector('#netPc1').onchange = e => { store.commit(s => { const n = s.nodes.find(x => x.id === s.srcId); if (n) n.ip = e.target.value.trim(); }); draw(); };
      host.querySelector('#netPc2').onchange = e => { store.commit(s => { const n = s.nodes.find(x => x.id === s.dstId); if (n) n.ip = e.target.value.trim(); }); draw(); };
      host.querySelector('#netGw').onchange = e => { store.commit(s => { const n = s.nodes.find(x => x.id === s.srcId); if (n) n.gw = e.target.value.trim(); }); draw(); };
      host.querySelector('#netCidr').onchange = e => { store.commit(s => { s.cidr = Number(e.target.value); }); draw(); };
      host.querySelector('#netRouterBtn').onclick = () => {
        store.commit(s => { const anyOn = s.nodes.some(n => n.kind === 'router' && n.on); s.nodes.forEach(n => { if (n.kind === 'router') n.on = !anyOn; }); });
        draw();
      };
      host.querySelectorAll('[data-net-mission]').forEach(btn => {
        btn.onclick = () => {
          const m = MISSIONS.find(x => x.id === btn.dataset.netMission);
          if (!m) return;
          missionFeedback = '';
          store.commit(s => { s.activeMission = m.id; m.setup(s); });
          pingLog = ['🛠 Görev yüklendi: ' + m.title, m.desc];
          activePath = [];
          draw();
        };
      });
      host.querySelector('#netDhcpBtn').onclick = () => {
        store.commit(s => {
          const n1 = s.nodes.find(x => x.id === s.srcId);
          if (!n1) return;
          const nextOctet = Math.min(240, Math.max(100, Number(s.dhcpNext) || 100));
          s.dhcpNext = nextOctet + 1;
          n1.ip = '192.168.1.' + nextOctet;
          n1.gw = '192.168.1.1';
          s.cidr = 24;
        });
        const cur = store.get();
        const n1 = cur.nodes.find(x => x.id === cur.srcId);
        pingLog = [
          '1) DHCP DISCOVER (Broadcast 255.255.255.255) ← ' + (n1?.name || 'PC') + ' (' + (n1?.mac || '') + ')',
          '2) DHCP OFFER (192.168.1.1): IP=' + (n1?.ip || '') + ' /24, GW=192.168.1.1, DNS=192.168.1.53',
          '3) DHCP REQUEST → 4) DHCP ACK ✓ Otomatik IP ataması tamamlandı!'
        ];
        activePath = [cur.srcId, 'sw1', 'r1'];
        packetStep = activePath.length - 1;
        draw();
      };

      function executePing(overrideDstIp, dnsLabel) {
        if (pktTimer) { clearInterval(pktTimer); pktTimer = null; }
        store.commit(s => {
          const n1 = s.nodes.find(x => x.id === s.srcId), n2 = s.nodes.find(x => x.id === s.dstId);
          if (n1) { n1.ip = host.querySelector('#netPc1').value.trim(); n1.gw = host.querySelector('#netGw').value.trim(); }
          if (n2 && !overrideDstIp) n2.ip = host.querySelector('#netPc2').value.trim();
          if (host.querySelector('#netDnsInp')) s.dnsHost = host.querySelector('#netDnsInp').value.trim();
        });
        const cur = store.get();
        const n1 = cur.nodes.find(x => x.id === cur.srcId);
        const n2 = overrideDstIp ? (cur.nodes.find(x => x.ip === overrideDstIp) || cur.nodes.find(x => x.id === cur.dstId)) : cur.nodes.find(x => x.id === cur.dstId);
        const targetIp = overrideDstIp || n2?.ip || '';
        const prefixLog = dnsLabel ? ['0) DNS Query (192.168.1.53): "' + dnsLabel + '" → A Kaydı: ' + targetIp + ' ✓'] : [];
        const a = analyzeSubnet(n1?.ip, cur.cidr), b = analyzeSubnet(targetIp, cur.cidr);
        lastPingOk = false; lastPingDstIp = targetIp; lastUsedDns = Boolean(dnsLabel);
        if (!a || !b || !n2) { pingLog = [...prefixLog, '❌ Hata: Geçerli IPv4 adresi veya hedef cihaz bulunamadı.']; activePath = []; draw(); return; }
        if (a.netInt === b.netInt) {
          const l2Path = findPath(cur.nodes, cur.links, n1.id, n2.id, false);
          if (!l2Path) {
            pingLog = [...prefixLog, 'PING ' + targetIp + ':', '❌ L2 Kablo Bağlantısı Yok — Aynı alt ağdaki cihazlar aynı Switch üzerinden bağlı olmalıdır.'];
            activePath = [];
          } else {
            activePath = l2Path;
            arpTable = [{ ip: targetIp, mac: n2.mac }];
            lastPingOk = true;
            const hops = l2Path.map(id => cur.nodes.find(x => x.id === id)?.name || id).join(' → ');
            pingLog = [
              ...prefixLog,
              '1) ARP Broadcast: "' + targetIp + ' kimde?" → ' + n2.mac + ' (Switch L2)',
              '2) Yol (Router gerekmez): ' + hops,
              '3) ICMP Reply from ' + targetIp + ': time=1ms TTL=64 (Aynı alt ağ — L2 Switch ✓)'
            ];
          }
        } else {
          const gwSub = analyzeSubnet(n1.gw, cur.cidr);
          if (!gwSub || gwSub.netInt !== a.netInt) {
            pingLog = [...prefixLog, 'PING ' + targetIp + ':', '❌ Varsayılan Ağ Geçidi (' + (n1.gw || 'boş') + ') kaynak cihazla aynı alt ağda değil!'];
            activePath = [];
          } else {
            const l3Path = findPath(cur.nodes, cur.links, n1.id, n2.id, true);
            const rNode = l3Path && l3Path.map(id => cur.nodes.find(x => x.id === id)).find(x => x?.kind === 'router');
            const rIps = rNode ? [rNode.ip, rNode.gw].filter(Boolean) : [];
            if (!l3Path || !rNode) {
              pingLog = [...prefixLog, 'PING ' + targetIp + ':', '❌ Destination Host Unreachable — Farklı alt ağlar arası iletişim için yol üzerinde açık bir Router gereklidir!'];
              activePath = [];
            } else if (rIps.length && !rIps.includes(n1.gw)) {
              pingLog = [...prefixLog, 'PING ' + targetIp + ':', '❌ ARP Zaman Aşımı — Varsayılan Ağ Geçidi (' + n1.gw + ') adresinde aktif Router arayüzü bulunamadı (' + rNode.name + ': ' + rIps.join(' / ') + ')!'];
              activePath = [];
            } else {
              activePath = l3Path;
              arpTable = [{ ip: n1.gw, mac: rNode.mac }, { ip: targetIp, mac: n2.mac }];
              lastPingOk = true;
              const hops = l3Path.map(id => cur.nodes.find(x => x.id === id)?.name || id).join(' → ');
              pingLog = [
                ...prefixLog,
                '1) Farklı alt ağ (' + a.network + ' → ' + b.network + '): Paket GW ' + n1.gw + ' (' + rNode.mac + ') yönlendirildi.',
                '2) Router Tablosu eşleşti → Yol: ' + hops,
                '3) ICMP Reply from ' + targetIp + ': time=3ms TTL=63 (Router L3 üzerinden ulaşıldı ✓)'
              ];
            }
          }
        }
        // Aktif sorun giderme görevini otomatik doğrula
        if (cur.activeMission) {
          const curM = MISSIONS.find(x => x.id === cur.activeMission);
          if (curM && curM.check(cur, lastPingOk, lastPingDstIp, lastUsedDns)) {
            missionFeedback = '🎉 Tebrikler! "' + curM.title + '" başarıyla çözüldü!';
            store.commit(s => { s.solvedMissions = [...new Set([...(s.solvedMissions || []), curM.id])]; });
          }
        }
        packetStep = activePath.length ? 0 : -1;
        draw();
        if (activePath.length > 1) {
          pktTimer = setInterval(() => {
            if (packetStep < activePath.length - 1) { packetStep++; draw(); }
            else { clearInterval(pktTimer); pktTimer = null; }
          }, 420);
        }
      }

      host.querySelector('#netPingBtn').onclick = () => executePing(null, null);
      host.querySelector('#netDnsPingBtn').onclick = () => {
        const domain = (host.querySelector('#netDnsInp')?.value || '').trim().toLowerCase();
        const ip = DNS_RECORDS[domain];
        if (!ip) {
          pingLog = ['❌ DNS NXDOMAIN: "' + domain + '" için A kaydı bulunamadı. (Kayıtlı: ' + Object.keys(DNS_RECORDS).join(', ') + ')'];
          activePath = [];
          draw();
          return;
        }
        executePing(ip, domain);
      };
    };
    draw();
  }

  /* ==================== 3. OKUL ÖNCESİ & İLKOKUL GÖRSEL BLOK KODLAMA OYUNU (5 SEVİYE, KALICI XP, SÜRÜKLE-BIRAK) ==================== */
  function syncBlockXpToCatalog(levelIdx) {
    try {
      const mainKey = 'littlecode-v2';
      const raw = JSON.parse(localStorage.getItem(mainKey) || '{}') || {};
      raw.done = raw.done || {};
      const dk = 'block-game-lv-' + levelIdx;
      const already = Boolean(raw.done[dk]);
      if (!already) {
        raw.done[dk] = true;
        raw.bonusXp = (Number(raw.bonusXp) || 0) + 15;
        localStorage.setItem(mainKey, JSON.stringify(raw));
        const xpEl = document.getElementById('xp');
        if (xpEl) xpEl.textContent = String((Number(xpEl.textContent) || 0) + 15);
      }
      return !already;
    } catch { return false; }
  }

  function renderBlockCodingGame(host) {
    if (!host) return;
    const LEVELS = [
      { name: 'Seviye 1 (4–6 Yaş): Yıldız Yolu', size: 4, start: [0, 2, 0], goal: [3, 2], walls: [[1, 1], [2, 1]] },
      { name: 'Seviye 2 (5–7 Yaş): Köşeyi Dön', size: 4, start: [0, 3, 0], goal: [2, 1], walls: [[1, 2], [2, 2]] },
      { name: 'Seviye 3 (6–8 Yaş): Köprüden Geç', size: 4, start: [0, 0, 0], goal: [3, 3], walls: [[1, 0], [1, 1], [2, 2]] },
      { name: 'Seviye 4 (7–9 Yaş): Tekrarla Kısayol', size: 5, start: [0, 2, 0], goal: [4, 2], walls: [[2, 1], [2, 3]] },
      { name: 'Seviye 5 (8–10 Yaş): Büyük Bahçe', size: 5, start: [0, 4, 0], goal: [4, 1], walls: [[1, 4], [2, 3], [3, 3], [1, 1]] }
    ];
    const store = mkStore('block-coding-game', { lvIdx: 0, prog: [], completed: [] });
    let msg = 'Blokları sürükle veya tıkla, robotu ⭐ yıldıza ulaştır!';
    let rx = 0, ry = 2, rdir = 0, won = false;
    const DIRS = [[1, 0, '➡'], [0, 1, '⬇'], [-1, 0, '⬅'], [0, -1, '⬆']];
    const LABELS = { F: '⬆ İleri', L: '↩ Sol', R: '↪ Sağ', F2: '🔁 2x İleri' };

    const resetPos = () => { const L = LEVELS[store.get().lvIdx]; rx = L.start[0]; ry = L.start[1]; rdir = L.start[2]; won = false; };
    resetPos();

    const draw = () => {
      const st = store.get();
      const L = LEVELS[st.lvIdx];
      let gridHtml = '<div style="display:grid;grid-template-columns:repeat(' + L.size + ',50px);gap:6px;justify-content:center;padding:12px;background:#f0fdf4;border-radius:16px;border:2px solid #86efac">';
      for (let y = 0; y < L.size; y++) {
        for (let x = 0; x < L.size; x++) {
          const isWall = L.walls.some(w => w[0] === x && w[1] === y);
          const isGoal = L.goal[0] === x && L.goal[1] === y;
          const isBot = rx === x && ry === y;
          const bg = isWall ? '#cbd5e1' : isGoal ? '#fef08a' : '#ffffff';
          const ico = isBot ? '🤖' + DIRS[rdir][2] : isGoal ? '⭐' : isWall ? '🧱' : '';
          gridHtml += '<div style="width:50px;height:50px;border-radius:12px;background:' + bg + ';border:2px solid #bbf7d0;display:grid;place-items:center;font-size:19px">' + ico + '</div>';
        }
      }
      gridHtml += '</div>';

      host.innerHTML =
        '<section class="panel" id="v40BlockGame" style="margin-top:18px">' +
          '<div class="section-head" style="margin-bottom:10px">' +
            '<div><span class="section-kicker">Okul Öncesi &amp; İlkokul Görsel Blok Kodlama Oyunu (v4.1 — Kalıcı XP &amp; 5 Seviye)</span><h2 style="margin:2px 0 0">🤖 ' + esc(L.name) + ' <small class="muted">(' + st.completed.length + '/' + LEVELS.length + ' tamamlandı)</small></h2></div>' +
            '<div class="tools">' + LEVELS.map((x, i) => '<button type="button" class="' + (i === st.lvIdx ? 'primary' : 'secondary') + ' sm" data-bg-lv="' + i + '">' + (st.completed.includes(i) ? '★ ' : '') + 'S' + (i + 1) + '</button>').join('') + '</div>' +
          '</div>' +
          store.renderBarHtml() +
          '<div class="v33-anim-grid">' +
            gridHtml +
            '<div class="v33-anim-vis">' +
              '<div class="tools" aria-label="Blok paleti">' +
                Object.entries(LABELS).map(([k, lbl]) => '<button type="button" draggable="true" class="' + (k === 'F' ? 'primary' : 'secondary') + ' sm" style="min-height:44px;font-size:14px" data-bg-add="' + k + '">' + lbl + '</button>').join('') +
              '</div>' +
              '<div id="bgDropZone" class="proj-batch-card" style="min-height:74px;border:2px dashed var(--accent)"><strong>🧩 Program Alanı — Sürükle-Bırak veya Tıkla (' + st.prog.length + '/16)</strong>' +
                '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
                  (st.prog.length ? st.prog.map((b, i) =>
                    '<span style="display:inline-flex;align-items:center;gap:3px;padding:4px 8px;border-radius:999px;background:var(--accent-soft);color:var(--accent);font-weight:700;font-size:12.5px">' +
                      (i + 1) + '. ' + LABELS[b] +
                      '<button type="button" data-bg-mv="' + i + ':-1" aria-label="Sola taşı" style="border:0;background:transparent;cursor:pointer;font-weight:800"' + (i === 0 ? ' disabled' : '') + '>◀</button>' +
                      '<button type="button" data-bg-mv="' + i + ':1" aria-label="Sağa taşı" style="border:0;background:transparent;cursor:pointer;font-weight:800"' + (i === st.prog.length - 1 ? ' disabled' : '') + '>▶</button>' +
                      '<button type="button" data-bg-rm="' + i + '" aria-label="Kaldır" style="border:0;background:transparent;cursor:pointer;font-weight:800">✕</button>' +
                    '</span>'
                  ).join('') : '<small class="muted">Yukarıdaki blokları buraya sürükle veya tıkla.</small>') +
                '</div>' +
              '</div>' +
              '<div class="tools">' +
                '<button type="button" class="primary sm" style="min-height:44px" id="bgRunBtn">▶ Robotu Çalıştır</button>' +
                '<button type="button" class="secondary sm" style="min-height:44px" id="bgClearBtn">↺ Blokları Temizle</button>' +
              '</div>' +
              '<div id="bgMsg" style="font-weight:800;font-size:14px;color:' + (won ? '#059669' : 'var(--ink)') + '">' + esc(msg) + '</div>' +
            '</div>' +
          '</div>' +
        '</section>';

      store.bindBar(host, () => { resetPos(); draw(); });
      const addBlock = cmd => { store.commit(s => { if (s.prog.length < 16) s.prog.push(cmd); }); draw(); };
      host.querySelectorAll('[data-bg-lv]').forEach(b => b.onclick = () => { store.commit(s => { s.lvIdx = +b.dataset.bgLv; s.prog = []; }); resetPos(); msg = 'Yeni seviye hazır!'; draw(); });
      host.querySelectorAll('[data-bg-add]').forEach(b => {
        b.onclick = () => addBlock(b.dataset.bgAdd);
        b.ondragstart = e => e.dataTransfer?.setData('text/plain', b.dataset.bgAdd);
      });
      const dz = host.querySelector('#bgDropZone');
      dz.ondragover = e => e.preventDefault();
      dz.ondrop = e => { e.preventDefault(); const cmd = e.dataTransfer?.getData('text/plain'); if (LABELS[cmd]) addBlock(cmd); };
      host.querySelectorAll('[data-bg-rm]').forEach(b => b.onclick = () => { store.commit(s => { s.prog.splice(+b.dataset.bgRm, 1); }); draw(); });
      host.querySelectorAll('[data-bg-mv]').forEach(b => b.onclick = () => {
        const [i, d] = b.dataset.bgMv.split(':').map(Number);
        store.commit(s => { const j = i + d; if (j >= 0 && j < s.prog.length) [s.prog[i], s.prog[j]] = [s.prog[j], s.prog[i]]; }); draw();
      });
      host.querySelector('#bgClearBtn').onclick = () => { store.commit(s => { s.prog = []; }); resetPos(); msg = 'Bloklar temizlendi.'; draw(); };
      host.querySelector('#bgRunBtn').onclick = () => {
        resetPos();
        const cur = store.get();
        const expanded = cur.prog.flatMap(b => b === 'F2' ? ['F', 'F'] : [b]);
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
        if (won) {
          const newlyAwarded = syncBlockXpToCatalog(cur.lvIdx);
          if (!cur.completed.includes(cur.lvIdx)) store.commit(s => { if (!s.completed.includes(s.lvIdx)) s.completed.push(s.lvIdx); });
          msg = newlyAwarded ? '🎉 Harika! Robot yıldıza ulaştı! +15 XP hesabına eklendi!' : '🎉 Harika! Bu seviyeyi tekrar başarıyla tamamladın!';
        } else {
          msg = hitWall ? '🧱 Robot engele veya kenara çarptı, yönünü kontrol et!' : 'Henüz yıldıza ulaşmadın, birkaç blok daha ekle!';
        }
        draw();
      };
    };
    draw();
  }

  window.LCV40Labs = { renderCSharpDesigner, renderNetworkLab, renderBlockCodingGame, analyzeSubnet, syncBlockXpToCatalog };
})();
