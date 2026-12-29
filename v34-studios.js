/* LittleCode v3.4 — Algoritma & Akış Şeması Stüdyosu + 4 Entegre Ders Stüdyosu
 * 1) Algoritma ve Akış Şeması Stüdyosu (Başla/Girdi/İşlem/Karar/Döngü/Çıktı, canlı adım izleme, sıralama/arama)
 * 2) 3B Modelleme Stüdyosu (Fusion 360 / Blender derslerine entegre — temel geometriler, taşı/döndür/ölçekle, STL dışa aktarma)
 * 3) Teknik Resim Laboratuvarı (Teknik Resim derslerine entegre — çizgi/çember/yay, koordinat, ölçülendirme, izometrik)
 * 4) Grafik Tasarım Stüdyosu (Photoshop derslerine entegre — katmanlar, şekiller, metin, filtre, kırpma, PNG dışa aktarma)
 * 5) Mobil Uygulama Tasarımcısı (Mobil Uygulamalar derslerine entegre — bileşen ekle, telefon önizlemesi, olaylar, ekran geçişi)
 * Not: Tüm modüller eğitim amaçlı tarayıcı stüdyolarıdır; ticari masaüstü CAD/Photoshop/IDE yazılımlarının tam karşılığı değildir.
 */
(function () {
  'use strict';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ==================== 1. ALGORİTMA VE AKIŞ ŞEMASI STÜDYOSU ==================== */
  function renderAlgoFlowchart(host) {
    if (!host) return;
    let nodes = [
      { id: 'n1', kind: 'start', label: 'BAŞLA' },
      { id: 'n2', kind: 'input', label: 'n = 5, toplam = 0, i = 1' },
      { id: 'n3', kind: 'decision', label: 'i <= n ?' },
      { id: 'n4', kind: 'process', label: 'toplam = toplam + i; i = i + 1' },
      { id: 'n5', kind: 'output', label: 'Yazdır: toplam' },
      { id: 'n6', kind: 'end', label: 'BİTİR' }
    ];
    let stepIdx = -1, simN = 5, simI = 1, simSum = 0, trace = [];

    const draw = () => {
      const svgH = Math.max(320, nodes.length * 64 + 30);
      const shapes = nodes.map((nd, idx) => {
        const y = 18 + idx * 62, cx = 190, active = idx === stepIdx;
        const fill = active ? '#6845e5' : nd.kind === 'decision' ? '#fef3c7' : nd.kind === 'start' || nd.kind === 'end' ? '#d1fae5' : '#e0e7ff';
        const stroke = active ? '#4338ca' : '#475569';
        const txtCol = active ? '#ffffff' : '#0f172a';
        let sh = '';
        if (nd.kind === 'start' || nd.kind === 'end') sh = '<rect x="115" y="' + y + '" width="150" height="38" rx="19" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>';
        else if (nd.kind === 'decision') sh = '<polygon points="190,' + (y - 4) + ' 290,' + (y + 19) + ' 190,' + (y + 42) + ' 90,' + (y + 19) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>';
        else if (nd.kind === 'input' || nd.kind === 'output') sh = '<polygon points="102,' + y + ' 294,' + y + ' 278,' + (y + 38) + ' 86,' + (y + 38) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>';
        else sh = '<rect x="85" y="' + y + '" width="210" height="38" rx="6" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>';
        const arrow = idx < nodes.length - 1 ? '<line x1="190" y1="' + (y + 38) + '" x2="190" y2="' + (y + 60) + '" stroke="#64748b" stroke-width="2"/>' : '';
        return sh + '<text x="' + cx + '" y="' + (y + 23) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + txtCol + '">' + esc(nd.label) + '</text>' + arrow;
      }).join('');

      host.innerHTML =
        '<section class="panel" id="v34AlgoStudio">' +
          '<div class="section-head" style="margin-bottom:12px">' +
            '<div><span class="section-kicker">Algoritma ve Akış Şeması Stüdyosu (v3.4)</span><h2 style="margin:2px 0 0">Akış Şeması Tasarla &amp; Adım Adım Çalıştır</h2></div>' +
          '</div>' +
          '<div class="v33-anim-grid">' +
            '<div>' +
              '<svg viewBox="0 0 380 ' + svgH + '" style="width:100%;max-width:420px;background:var(--surface-2);border-radius:14px;border:1px solid var(--line)" role="img" aria-label="Algoritma akış şeması">' + shapes + '</svg>' +
            '</div>' +
            '<div class="v33-anim-vis">' +
              '<div class="tools">' +
                '<label style="font-size:13px;font-weight:700">Hedef n <input id="afN" type="number" min="1" max="15" value="' + simN + '" style="width:62px"></label>' +
                '<button type="button" class="primary sm" id="afStep">⏭ Adım Çalıştır</button>' +
                '<button type="button" class="secondary sm" id="afReset">↺ Sıfırla</button>' +
              '</div>' +
              '<div class="tools">' +
                '<input id="afNewLbl" type="text" placeholder="Yeni adım metni (ör. sonuc = toplam * 2)" style="flex:1;min-width:160px;padding:7px 9px;border-radius:8px;border:1px solid var(--line)">' +
                '<select id="afNewKind" style="padding:7px;border-radius:8px;border:1px solid var(--line)"><option value="process">İşlem Kutusu</option><option value="decision">Karar (Baklava)</option><option value="output">Çıktı</option></select>' +
                '<button type="button" class="secondary sm" id="afAddNode">＋ Blok Ekle</button>' +
              '</div>' +
              '<div class="v33-var-boxes">' +
                '<div class="v33-vbox"><span>n</span><strong>' + simN + '</strong></div>' +
                '<div class="v33-vbox"><span>i</span><strong>' + simI + '</strong></div>' +
                '<div class="v33-vbox accent"><span>toplam</span><strong>' + simSum + '</strong></div>' +
              '</div>' +
              '<div class="proj-batch-card"><strong>📋 Değişken İzleme Tablosu (Trace)</strong>' +
                (trace.length ? '<table class="ex-table"><thead><tr><th>Adım</th><th>i</th><th>toplam</th><th>Not</th></tr></thead><tbody>' + trace.slice(-6).map(r => '<tr><td>' + esc(r.step) + '</td><td>' + r.i + '</td><td><strong>' + r.sum + '</strong></td><td>' + esc(r.note) + '</td></tr>').join('') + '</tbody></table>' : '<small class="muted">Adım Çalıştır düğmesine basarak akış şemasını canlandır.</small>') +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>';

      host.querySelector('#afN').onchange = e => { simN = Math.max(1, Math.min(15, Number(e.target.value) || 5)); stepIdx = -1; simI = 1; simSum = 0; trace = []; draw(); };
      host.querySelector('#afReset').onclick = () => { stepIdx = -1; simI = 1; simSum = 0; trace = []; draw(); };
      host.querySelector('#afAddNode').onclick = () => {
        const lbl = host.querySelector('#afNewLbl').value.trim();
        if (!lbl || nodes.length >= 10) return;
        nodes.splice(nodes.length - 1, 0, { id: 'n' + Date.now(), kind: host.querySelector('#afNewKind').value, label: lbl });
        draw();
      };
      host.querySelector('#afStep').onclick = () => {
        if (stepIdx < 0) { stepIdx = 0; trace.push({ step: 'BAŞLA', i: simI, sum: simSum, note: 'Akış başladı' }); }
        else if (stepIdx === 0) { stepIdx = 1; simI = 1; simSum = 0; trace.push({ step: 'GİRDİ', i: simI, sum: simSum, note: 'Değişkenler başlatıldı' }); }
        else if (stepIdx === 1) { stepIdx = 2; trace.push({ step: 'KARAR', i: simI, sum: simSum, note: simI <= simN ? 'i <= n DOĞRU' : 'i <= n YANLIŞ' }); }
        else if (stepIdx === 2) {
          if (simI <= simN) { stepIdx = 3; simSum += simI; simI++; trace.push({ step: 'İŞLEM', i: simI, sum: simSum, note: 'toplam güncellendi' }); }
          else { stepIdx = 4; trace.push({ step: 'ÇIKTI', i: simI, sum: simSum, note: 'Sonuç: ' + simSum }); }
        }
        else if (stepIdx === 3) { stepIdx = 2; trace.push({ step: 'DÖNGÜ', i: simI, sum: simSum, note: simI <= simN ? 'Tekrar kontrol: DOĞRU' : 'Döngü bitti' }); }
        else { stepIdx = nodes.length - 1; trace.push({ step: 'BİTİR', i: simI, sum: simSum, note: 'Tamamlandı' }); }
        draw();
      };
    };
    draw();
  }

  function generateStl(shape, sx, sy, sz) {
    const tri = (a, b, c) => 'facet normal 0 0 0\nouter loop\nvertex ' + a.join(' ') + '\nvertex ' + b.join(' ') + '\nvertex ' + c.join(' ') + '\nendloop\nendfacet\n';
    if (shape === 'pyramid') {
      const p = [[0,0,0],[sx,0,0],[sx,sy,0],[0,sy,0],[sx/2,sy/2,sz]];
      const f = [[0,2,1],[0,3,2],[0,1,4],[1,2,4],[2,3,4],[3,0,4]];
      return 'solid littlecode_pyramid\n' + f.map(([a,b,c]) => tri(p[a], p[b], p[c])).join('') + 'endsolid littlecode_pyramid\n';
    }
    const v = [[0,0,0],[sx,0,0],[sx,sy,0],[0,sy,0],[0,0,sz],[sx,0,sz],[sx,sy,sz],[0,sy,sz]];
    const faces = [[0,2,1],[0,3,2],[4,5,6],[4,6,7],[0,1,5],[0,5,4],[2,3,7],[2,7,6],[1,2,6],[1,6,5],[0,4,7],[0,7,3]];
    return 'solid littlecode_box\n' + faces.map(([a,b,c]) => tri(v[a], v[b], v[c])).join('') + 'endsolid littlecode_box\n';
  }

  /* ==================== 2. 3B MODELLEME STÜDYOSU (STL DIŞA AKTARMA) ==================== */
  function render3DStudio(host) {
    let shape = 'box', sx = 60, sy = 40, sz = 30, rotY = 35, rotX = 24;
    const draw = () => {
      host.innerHTML =
        '<section class="panel" id="v34Studio3D" style="margin-top:18px">' +
          '<div class="section-head" style="margin-bottom:10px"><div><span class="section-kicker">Entegre 3B Modelleme Stüdyosu (Eğitim Aracı — STL Destekli)</span><h2 style="margin:2px 0 0">Etkileşimli 3B Geometri ve STL Dışa Aktarma</h2></div>' +
          '<button type="button" class="primary sm" id="s3dExportStl">↓ STL Dışa Aktar</button></div>' +
          '<div class="v33-anim-grid">' +
            '<canvas id="s3dCanvas" width="380" height="240" style="width:100%;background:#0f172a;border-radius:12px;border:1px solid var(--line)"></canvas>' +
            '<div class="v33-anim-vis">' +
              '<div class="ex-form-group"><label>Geometri</label><select id="s3dShape"><option value="box"' + (shape === 'box' ? ' selected' : '') + '>Prizma / Kutu</option><option value="pyramid"' + (shape === 'pyramid' ? ' selected' : '') + '>Piramit</option></select></div>' +
              '<label style="font-size:12.5px;font-weight:700">Genişlik X: ' + sx + ' mm <input id="s3dX" type="range" min="10" max="120" value="' + sx + '" style="width:100%"></label>' +
              '<label style="font-size:12.5px;font-weight:700">Derinlik Y: ' + sy + ' mm <input id="s3dY" type="range" min="10" max="120" value="' + sy + '" style="width:100%"></label>' +
              '<label style="font-size:12.5px;font-weight:700">Yükseklik Z: ' + sz + ' mm <input id="s3dZ" type="range" min="10" max="120" value="' + sz + '" style="width:100%"></label>' +
              '<label style="font-size:12.5px;font-weight:700">Kamera Döndürme: ' + rotY + '° <input id="s3dRot" type="range" min="0" max="360" value="' + rotY + '" style="width:100%"></label>' +
              '<small class="muted">Hacim: <strong>' + (shape === 'box' ? sx * sy * sz : Math.round((sx * sy * sz) / 3)) + ' mm³</strong> · 3B yazıcı dilimleyicileri için standart ASCII STL indirilebilir.</small>' +
            '</div>' +
          '</div>' +
        '</section>';

      const cv = host.querySelector('#s3dCanvas'), g = cv.getContext('2d');
      const radY = rotY * Math.PI / 180, radX = rotX * Math.PI / 180;
      const proj = ([x, y, z]) => {
        const x1 = x * Math.cos(radY) - z * Math.sin(radY);
        const z1 = x * Math.sin(radY) + z * Math.cos(radY);
        const y2 = y * Math.cos(radX) - z1 * Math.sin(radX);
        return [190 + x1 * 1.45, 130 - y2 * 1.45];
      };
      const hx = sx / 2, hy = sz / 2, hz = sy / 2;
      g.clearRect(0, 0, cv.width, cv.height);
      const pts = shape === 'box'
        ? [[-hx,-hy,-hz],[hx,-hy,-hz],[hx,hy,-hz],[-hx,hy,-hz],[-hx,-hy,hz],[hx,-hy,hz],[hx,hy,hz],[-hx,hy,hz]]
        : [[-hx,-hy,-hz],[hx,-hy,-hz],[hx,-hy,hz],[-hx,-hy,hz],[0,hy,0]];
      const edges = shape === 'box'
        ? [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]]
        : [[0,1],[1,2],[2,3],[3,0],[0,4],[1,4],[2,4],[3,4]];
      g.strokeStyle = '#38bdf8'; g.lineWidth = 2;
      edges.forEach(([a, b]) => { const p1 = proj(pts[a]), p2 = proj(pts[b]); g.beginPath(); g.moveTo(p1[0], p1[1]); g.lineTo(p2[0], p2[1]); g.stroke(); });
      g.fillStyle = '#94a3b8'; g.font = '11px monospace'; g.fillText(shape.toUpperCase() + ' ' + sx + 'x' + sy + 'x' + sz + 'mm', 12, 224);

      host.querySelector('#s3dShape').onchange = e => { shape = e.target.value; draw(); };
      host.querySelector('#s3dX').oninput = e => { sx = +e.target.value; draw(); };
      host.querySelector('#s3dY').oninput = e => { sy = +e.target.value; draw(); };
      host.querySelector('#s3dZ').oninput = e => { sz = +e.target.value; draw(); };
      host.querySelector('#s3dRot').oninput = e => { rotY = +e.target.value; draw(); };
      host.querySelector('#s3dExportStl').onclick = () => {
        const stl = generateStl(shape, sx, sy, sz);
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([stl], { type: 'model/stl' }));
        a.download = 'littlecode-model-' + shape + '-' + sx + 'x' + sy + 'x' + sz + '.stl';
        a.click();
      };
    };
    draw();
  }

  /* ==================== 3. TEKNİK RESİM LABORATUVARI ==================== */
  function renderCadStudio(host) {
    let tool = 'line', iso = false, items = [{ t: 'line', x1: 40, y1: 120, x2: 260, y2: 120 }, { t: 'circle', cx: 150, cy: 120, r: 40 }];
    const draw = () => {
      host.innerHTML =
        '<section class="panel" id="v34StudioCad" style="margin-top:18px">' +
          '<div class="section-head" style="margin-bottom:10px"><div><span class="section-kicker">Entegre Teknik Resim Laboratuvarı (Eğitim CAD)</span><h2 style="margin:2px 0 0">Koordinatlı Çizgi, Çember, Yay &amp; İzometrik Görünüm</h2></div></div>' +
          '<div class="tools" style="margin-bottom:10px">' +
            '<button type="button" class="' + (tool === 'line' ? 'primary' : 'secondary') + ' sm" data-cad-t="line">╱ Çizgi</button>' +
            '<button type="button" class="' + (tool === 'circle' ? 'primary' : 'secondary') + ' sm" data-cad-t="circle">◯ Çember</button>' +
            '<button type="button" class="' + (tool === 'arc' ? 'primary' : 'secondary') + ' sm" data-cad-t="arc">⌒ Yay</button>' +
            '<button type="button" class="secondary sm" id="cadIso">' + (iso ? '✓ İzometrik Açık' : '◇ İzometrik Eksen') + '</button>' +
            '<button type="button" class="secondary sm" id="cadClear">↺ Temizle</button>' +
            '<span id="cadCoord" class="muted" style="font-size:12.5px;margin-left:auto">Koordinat: (0, 0) mm</span>' +
          '</div>' +
          '<svg id="cadSvg" viewBox="0 0 420 220" style="width:100%;max-width:560px;background:#f8fafc;border:1px solid var(--line);border-radius:12px;cursor:crosshair" role="img" aria-label="Teknik resim tuvali">' +
            (iso ? '<line x1="210" y1="110" x2="360" y2="195" stroke="#cbd5e1" stroke-dasharray="4 3"/><line x1="210" y1="110" x2="60" y2="195" stroke="#cbd5e1" stroke-dasharray="4 3"/><line x1="210" y1="110" x2="210" y2="15" stroke="#cbd5e1" stroke-dasharray="4 3"/>' : '') +
            items.map(it => it.t === 'line'
              ? '<line x1="' + it.x1 + '" y1="' + it.y1 + '" x2="' + it.x2 + '" y2="' + it.y2 + '" stroke="#0284c7" stroke-width="2"/><text x="' + ((it.x1 + it.x2) / 2) + '" y="' + (it.y1 - 6) + '" font-size="10" fill="#334155" text-anchor="middle">' + Math.round(Math.hypot(it.x2 - it.x1, it.y2 - it.y1)) + ' mm</text>'
              : it.t === 'circle'
                ? '<circle cx="' + it.cx + '" cy="' + it.cy + '" r="' + it.r + '" fill="none" stroke="#0f172a" stroke-width="2"/><text x="' + it.cx + '" y="' + (it.cy - it.r - 4) + '" font-size="10" fill="#0284c7" text-anchor="middle">Ø' + (it.r * 2) + ' mm</text>'
                : '<path d="M' + (it.cx - 30) + ' ' + it.cy + ' A30 30 0 0 1 ' + (it.cx + 30) + ' ' + it.cy + '" fill="none" stroke="#6845e5" stroke-width="2"/>'
            ).join('') +
          '</svg>' +
        '</section>';
      host.querySelectorAll('[data-cad-t]').forEach(b => b.onclick = () => { tool = b.dataset.cadT; draw(); });
      host.querySelector('#cadIso').onclick = () => { iso = !iso; draw(); };
      host.querySelector('#cadClear').onclick = () => { items = []; draw(); };
      const svg = host.querySelector('#cadSvg');
      svg.onmousemove = e => {
        const r = svg.getBoundingClientRect();
        const x = Math.round(((e.clientX - r.left) / r.width) * 420), y = Math.round(((e.clientY - r.top) / r.height) * 220);
        host.querySelector('#cadCoord').textContent = 'Koordinat: (' + x + ', ' + y + ') mm';
      };
      svg.onclick = e => {
        const r = svg.getBoundingClientRect();
        const x = Math.round(((e.clientX - r.left) / r.width) * 420), y = Math.round(((e.clientY - r.top) / r.height) * 220);
        if (tool === 'line') items.push({ t: 'line', x1: Math.max(10, x - 45), y1: y, x2: Math.min(410, x + 45), y2: y });
        else if (tool === 'circle') items.push({ t: 'circle', cx: x, cy: y, r: 28 });
        else items.push({ t: 'arc', cx: x, cy: y });
        draw();
      };
    };
    draw();
  }

  /* ==================== 4. GRAFİK TASARIM STÜDYOSU (PNG DIŞA AKTARMA) ==================== */
  function renderGraphicStudio(host) {
    let layers = [
      { id: 'l1', type: 'rect', x: 30, y: 30, w: 320, h: 160, color: '#6845e5', label: 'Arka Plan Kartı' },
      { id: 'l2', type: 'text', x: 190, y: 118, text: 'LittleCode Tasarım', color: '#ffffff', label: 'Başlık Metni' }
    ];
    let bright = 100, contrast = 100, fillCol = '#10b981';

    const draw = () => {
      host.innerHTML =
        '<section class="panel" id="v34StudioGraphic" style="margin-top:18px">' +
          '<div class="section-head" style="margin-bottom:10px"><div><span class="section-kicker">Entegre Grafik Tasarım Stüdyosu (Katmanlar &amp; PNG)</span><h2 style="margin:2px 0 0">Katman, Şekil, Metin, Filtre ve PNG Dışa Aktarma</h2></div>' +
          '<button type="button" class="primary sm" id="grExportPng">↓ PNG İndir</button></div>' +
          '<div class="v33-anim-grid">' +
            '<canvas id="grCanvas" width="380" height="220" style="width:100%;border-radius:12px;border:1px solid var(--line);background:#ffffff"></canvas>' +
            '<div class="v33-anim-vis">' +
              '<div class="tools">' +
                '<input id="grColor" type="color" value="' + fillCol + '" aria-label="Renk">' +
                '<button type="button" class="secondary sm" id="grAddRect">＋ Dikdörtgen</button>' +
                '<button type="button" class="secondary sm" id="grAddCircle">＋ Daire</button>' +
                '<button type="button" class="secondary sm" id="grAddText">＋ Metin</button>' +
              '</div>' +
              '<label style="font-size:12.5px;font-weight:700">Parlaklık: %' + bright + ' <input id="grBright" type="range" min="60" max="150" value="' + bright + '" style="width:100%"></label>' +
              '<label style="font-size:12.5px;font-weight:700">Kontrast: %' + contrast + ' <input id="grCont" type="range" min="60" max="160" value="' + contrast + '" style="width:100%"></label>' +
              '<div class="proj-batch-card"><strong>Katmanlar (' + layers.length + ')</strong>' + layers.map(l => '<div style="font-size:12px">• ' + esc(l.label) + '</div>').join('') + '</div>' +
            '</div>' +
          '</div>' +
        '</section>';

      const cv = host.querySelector('#grCanvas'), g = cv.getContext('2d');
      g.filter = 'brightness(' + bright + '%) contrast(' + contrast + '%)';
      g.fillStyle = '#f8fafc'; g.fillRect(0, 0, cv.width, cv.height);
      layers.forEach(l => {
        g.fillStyle = l.color;
        if (l.type === 'rect') g.fillRect(l.x, l.y, l.w, l.h);
        else if (l.type === 'circle') { g.beginPath(); g.arc(l.x, l.y, l.r, 0, Math.PI * 2); g.fill(); }
        else { g.font = '700 22px system-ui'; g.textAlign = 'center'; g.fillText(l.text, l.x, l.y); }
      });

      host.querySelector('#grColor').onchange = e => { fillCol = e.target.value; };
      host.querySelector('#grBright').oninput = e => { bright = +e.target.value; draw(); };
      host.querySelector('#grCont').oninput = e => { contrast = +e.target.value; draw(); };
      host.querySelector('#grAddRect').onclick = () => { layers.push({ id: 'l' + Date.now(), type: 'rect', x: 40 + layers.length * 14, y: 40 + layers.length * 10, w: 90, h: 55, color: fillCol, label: 'Dikdörtgen ' + layers.length }); draw(); };
      host.querySelector('#grAddCircle').onclick = () => { layers.push({ id: 'l' + Date.now(), type: 'circle', x: 90 + layers.length * 22, y: 110, r: 28, color: fillCol, label: 'Daire ' + layers.length }); draw(); };
      host.querySelector('#grAddText').onclick = () => { layers.push({ id: 'l' + Date.now(), type: 'text', x: 190, y: 165, text: 'Bilişim 2026', color: fillCol, label: 'Metin ' + layers.length }); draw(); };
      host.querySelector('#grExportPng').onclick = () => {
        const a = document.createElement('a'); a.href = cv.toDataURL('image/png'); a.download = 'littlecode-tasarim.png'; a.click();
      };
    };
    draw();
  }

  /* ==================== 5. MOBİL UYGULAMA TASARIMCISI ==================== */
  function renderMobileDesigner(host) {
    let screen = 'home', clicks = 0;
    let widgets = [
      { screen: 'home', kind: 'title', text: 'Hoş Geldin!' },
      { screen: 'home', kind: 'button', text: 'Detay Ekranına Git →', action: 'goto_detail' },
      { screen: 'detail', kind: 'title', text: 'Ders Detay Ekranı' },
      { screen: 'detail', kind: 'button', text: '← Ana Ekrana Dön', action: 'goto_home' }
    ];
    const draw = () => {
      const cur = widgets.filter(w => w.screen === screen);
      host.innerHTML =
        '<section class="panel" id="v34StudioMobile" style="margin-top:18px">' +
          '<div class="section-head" style="margin-bottom:10px"><div><span class="section-kicker">Entegre Mobil Uygulama Tasarımcısı (Ekran Geçişi &amp; Olaylar)</span><h2 style="margin:2px 0 0">Bileşen Ekle, Telefon Önizlemesinde Tıkla &amp; Test Et</h2></div></div>' +
          '<div class="v33-anim-grid">' +
            '<div style="max-width:260px;margin:0 auto;width:100%;border:6px solid #0f172a;border-radius:26px;padding:14px;background:var(--surface);display:grid;gap:10px">' +
              '<div style="text-align:center;font-size:11px;font-weight:800;color:var(--muted)">📱 ' + (screen === 'home' ? 'Ekran 1: Ana Ekran' : 'Ekran 2: Detay') + ' · Tıklama: ' + clicks + '</div>' +
              cur.map((w, idx) => w.kind === 'title'
                ? '<h3 style="margin:0;font-size:16px">' + esc(w.text) + '</h3>'
                : w.kind === 'input'
                  ? '<input type="text" placeholder="' + esc(w.text) + '" style="padding:8px;border-radius:8px;border:1px solid var(--line)">'
                  : '<button type="button" class="primary sm" data-mob-act="' + esc(w.action || 'ping') + '">' + esc(w.text) + '</button>'
              ).join('') +
            '</div>' +
            '<div class="v33-anim-vis">' +
              '<div class="tools">' +
                '<button type="button" class="' + (screen === 'home' ? 'primary' : 'secondary') + ' sm" id="mbScrHome">Ekran 1 (Ana)</button>' +
                '<button type="button" class="' + (screen === 'detail' ? 'primary' : 'secondary') + ' sm" id="mbScrDet">Ekran 2 (Detay)</button>' +
              '</div>' +
              '<div class="tools">' +
                '<button type="button" class="secondary sm" id="mbAddBtn">＋ Düğme Ekle</button>' +
                '<button type="button" class="secondary sm" id="mbAddIn">＋ Metin Kutusu Ekle</button>' +
              '</div>' +
              '<small class="muted">Telefon önizlemesindeki düğmelere tıklayarak ekran geçişlerini ve tıklama olay sayacını canlı test edebilirsin.</small>' +
            '</div>' +
          '</div>' +
        '</section>';
      host.querySelector('#mbScrHome').onclick = () => { screen = 'home'; draw(); };
      host.querySelector('#mbScrDet').onclick = () => { screen = 'detail'; draw(); };
      host.querySelector('#mbAddBtn').onclick = () => { widgets.push({ screen, kind: 'button', text: 'Yeni Eylem (' + (widgets.length + 1) + ')', action: 'ping' }); draw(); };
      host.querySelector('#mbAddIn').onclick = () => { widgets.push({ screen, kind: 'input', text: 'Adını yaz...' }); draw(); };
      host.querySelectorAll('[data-mob-act]').forEach(b => {
        b.onclick = () => {
          clicks++;
          if (b.dataset.mobAct === 'goto_detail') screen = 'detail';
          else if (b.dataset.mobAct === 'goto_home') screen = 'home';
          draw();
        };
      });
    };
    draw();
  }

  function renderLessonStudio(host, modId) {
    if (!host) return;
    if (modId === 'fusion' || modId === 'blender') render3DStudio(host);
    else if (modId === 'drawing') renderCadStudio(host);
    else if (modId === 'photoshop') renderGraphicStudio(host);
    else if (modId === 'mobile') renderMobileDesigner(host);
    else if (modId === 'csharp' && window.LCV40Labs) window.LCV40Labs.renderCSharpDesigner(host);
    else if (modId === 'esp' && window.LCV40Labs) window.LCV40Labs.renderNetworkLab(host);
    else if (modId === 'python' || modId === 'js') renderAlgoFlowchart(host);
  }

  window.LCV34Studios = {
    generateStl,
    renderAlgoFlowchart,
    render3DStudio,
    renderCadStudio,
    renderGraphicStudio,
    renderMobileDesigner,
    renderLessonStudio
  };
})();
