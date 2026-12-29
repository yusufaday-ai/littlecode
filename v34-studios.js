/* LittleCode v4.1 — Derinleştirilmiş Ders İçi Stüdyolar
 * Ortak proje yönetimi (LCStudioStore): Otomatik kayıt, Kaydet/Yeniden Aç, Geri Al/Yinele, JSON + yerel format dışa aktarma.
 * 1) Algoritma & Akış Şeması (SVG dışa aktarma + geri al/kaydet)
 * 2) 3B Modelleme (Çoklu nesne ekleme/seçme/taşıma/ölçekleme + çoklu nesne ASCII STL dışa aktarma)
 * 3) Teknik Resim CAD (Çizgi/çember/yay/izometrik + geçerli SVG dışa aktarma)
 * 4) Grafik Tasarım (Tuvalde seçme, sürükleyerek taşıma, katman sıralama ▲/▼, silme + PNG dışa aktarma)
 * 5) Mobil Uygulama Tasarımcısı (Gerçek sürükle-bırak konumlandırma, genişlik/yükseklik boyutlandırma, özellikler & olaylar + HTML dışa aktarma)
 */
(function () {
  'use strict';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function mkStore(key, init) {
    if (window.LCStudioStore) return window.LCStudioStore.create(key, init);
    let st = JSON.parse(JSON.stringify(init));
    return { get: () => st, commit: fn => { fn(st); return st; }, renderBarHtml: () => '', bindBar: () => {} };
  }

  /* ==================== 1. ALGORİTMA VE AKIŞ ŞEMASI STÜDYOSU ==================== */
  function renderAlgoFlowchart(host) {
    if (!host) return;
    const store = mkStore('algo-flowchart', {
      simN: 5,
      nodes: [
        { id: 'n1', kind: 'start', label: 'BAŞLA' },
        { id: 'n2', kind: 'input', label: 'n = 5, toplam = 0, i = 1' },
        { id: 'n3', kind: 'decision', label: 'i <= n ?' },
        { id: 'n4', kind: 'process', label: 'toplam = toplam + i; i = i + 1' },
        { id: 'n5', kind: 'output', label: 'Yazdır: toplam' },
        { id: 'n6', kind: 'end', label: 'BİTİR' }
      ]
    });
    let stepIdx = -1, simI = 1, simSum = 0, trace = [];

    const draw = () => {
      const st = store.get();
      const nodes = st.nodes;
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
      const svgMarkup = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 ' + svgH + '" style="width:100%;max-width:420px;background:var(--surface-2);border-radius:14px;border:1px solid var(--line)" role="img" aria-label="Algoritma akış şeması">' + shapes + '</svg>';

      host.innerHTML =
        '<section class="panel" id="v34AlgoStudio">' +
          '<div class="section-head" style="margin-bottom:10px">' +
            '<div><span class="section-kicker">Algoritma ve Akış Şeması Stüdyosu (v4.1)</span><h2 style="margin:2px 0 0">Akış Şeması Tasarla, Kaydet &amp; Adım Adım Çalıştır</h2></div>' +
            '<button type="button" class="primary sm" id="afDlSvg">↓ SVG İndir</button>' +
          '</div>' +
          store.renderBarHtml() +
          '<div class="v33-anim-grid">' +
            '<div>' + svgMarkup + '</div>' +
            '<div class="v33-anim-vis">' +
              '<div class="tools">' +
                '<label style="font-size:13px;font-weight:700">Hedef n <input id="afN" type="number" min="1" max="15" value="' + st.simN + '" style="width:62px"></label>' +
                '<button type="button" class="primary sm" id="afStep">⏭ Adım Çalıştır</button>' +
                '<button type="button" class="secondary sm" id="afReset">↺ Akışı Başa Al</button>' +
              '</div>' +
              '<div class="tools">' +
                '<input id="afNewLbl" type="text" placeholder="Yeni adım metni (ör. sonuc = toplam * 2)" style="flex:1;min-width:160px;padding:7px 9px;border-radius:8px;border:1px solid var(--line)">' +
                '<select id="afNewKind" style="padding:7px;border-radius:8px;border:1px solid var(--line)"><option value="process">İşlem Kutusu</option><option value="decision">Karar (Baklava)</option><option value="output">Çıktı</option></select>' +
                '<button type="button" class="secondary sm" id="afAddNode">＋ Blok Ekle</button>' +
              '</div>' +
              '<div class="v33-var-boxes">' +
                '<div class="v33-vbox"><span>n</span><strong>' + st.simN + '</strong></div>' +
                '<div class="v33-vbox"><span>i</span><strong>' + simI + '</strong></div>' +
                '<div class="v33-vbox accent"><span>toplam</span><strong>' + simSum + '</strong></div>' +
              '</div>' +
              '<div class="proj-batch-card"><strong>📋 Değişken İzleme Tablosu (Trace)</strong>' +
                (trace.length ? '<table class="ex-table"><thead><tr><th>Adım</th><th>i</th><th>toplam</th><th>Not</th></tr></thead><tbody>' + trace.slice(-6).map(r => '<tr><td>' + esc(r.step) + '</td><td>' + r.i + '</td><td><strong>' + r.sum + '</strong></td><td>' + esc(r.note) + '</td></tr>').join('') + '</tbody></table>' : '<small class="muted">Adım Çalıştır düğmesine basarak akış şemasını canlandır.</small>') +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>';

      store.bindBar(host, draw);
      host.querySelector('#afDlSvg').onclick = () => {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' }));
        a.download = 'littlecode-akis-semasi.svg'; a.click();
      };
      host.querySelector('#afN').onchange = e => { store.commit(s => { s.simN = Math.max(1, Math.min(15, Number(e.target.value) || 5)); }); stepIdx = -1; simI = 1; simSum = 0; trace = []; draw(); };
      host.querySelector('#afReset').onclick = () => { stepIdx = -1; simI = 1; simSum = 0; trace = []; draw(); };
      host.querySelector('#afAddNode').onclick = () => {
        const lbl = host.querySelector('#afNewLbl').value.trim();
        if (!lbl || st.nodes.length >= 12) return;
        const kind = host.querySelector('#afNewKind').value;
        store.commit(s => { s.nodes.splice(s.nodes.length - 1, 0, { id: 'n' + Date.now(), kind, label: lbl }); });
        draw();
      };
      host.querySelector('#afStep').onclick = () => {
        const simN = store.get().simN;
        if (stepIdx < 0) { stepIdx = 0; trace.push({ step: 'BAŞLA', i: simI, sum: simSum, note: 'Akış başladı' }); }
        else if (stepIdx === 0) { stepIdx = 1; simI = 1; simSum = 0; trace.push({ step: 'GİRDİ', i: simI, sum: simSum, note: 'Değişkenler başlatıldı' }); }
        else if (stepIdx === 1) { stepIdx = 2; trace.push({ step: 'KARAR', i: simI, sum: simSum, note: simI <= simN ? 'i <= n DOĞRU' : 'i <= n YANLIŞ' }); }
        else if (stepIdx === 2) {
          if (simI <= simN) { stepIdx = 3; simSum += simI; simI++; trace.push({ step: 'İŞLEM', i: simI, sum: simSum, note: 'toplam güncellendi' }); }
          else { stepIdx = 4; trace.push({ step: 'ÇIKTI', i: simI, sum: simSum, note: 'Sonuç: ' + simSum }); }
        }
        else if (stepIdx === 3) { stepIdx = 2; trace.push({ step: 'DÖNGÜ', i: simI, sum: simSum, note: simI <= simN ? 'Tekrar kontrol: DOĞRU' : 'Döngü bitti' }); }
        else { stepIdx = store.get().nodes.length - 1; trace.push({ step: 'BİTİR', i: simI, sum: simSum, note: 'Tamamlandı' }); }
        draw();
      };
    };
    draw();
  }

  /* ==================== 2. 3B MODELLEME STÜDYOSU (ÇOKLU NESNE + STL) ==================== */
  function generateStl(shapeOrList, sx = 60, sy = 40, sz = 30) {
    const tri = (a, b, c) => 'facet normal 0 0 0\nouter loop\nvertex ' + a.join(' ') + '\nvertex ' + b.join(' ') + '\nvertex ' + c.join(' ') + '\nendloop\nendfacet\n';
    const list = Array.isArray(shapeOrList)
      ? shapeOrList
      : [{ shape: shapeOrList || 'box', x: 0, y: 0, z: 0, sx, sy, sz }];
    let body = '';
    for (const o of list) {
      const ox = o.x || 0, oy = o.y || 0, oz = o.z || 0, w = o.sx || 40, d = o.sy || 40, h = o.sz || 30;
      if (o.shape === 'pyramid') {
        const p = [[ox,oy,oz],[ox+w,oy,oz],[ox+w,oy+d,oz],[ox,oy+d,oz],[ox+w/2,oy+d/2,oz+h]];
        const f = [[0,2,1],[0,3,2],[0,1,4],[1,2,4],[2,3,4],[3,0,4]];
        body += f.map(([a,b,c]) => tri(p[a], p[b], p[c])).join('');
      } else {
        const v = [[ox,oy,oz],[ox+w,oy,oz],[ox+w,oy+d,oz],[ox,oy+d,oz],[ox,oy,oz+h],[ox+w,oy,oz+h],[ox+w,oy+d,oz+h],[ox,oy+d,oz+h]];
        const faces = [[0,2,1],[0,3,2],[4,5,6],[4,6,7],[0,1,5],[0,5,4],[2,3,7],[2,7,6],[1,2,6],[1,6,5],[0,4,7],[0,7,3]];
        body += faces.map(([a,b,c]) => tri(v[a], v[b], v[c])).join('');
      }
    }
    const tag = Array.isArray(shapeOrList) ? 'littlecode_scene' : ('littlecode_' + (shapeOrList || 'box'));
    return 'solid ' + tag + '\n' + body + 'endsolid ' + tag + '\n';
  }

  function render3DStudio(host) {
    const store = mkStore('studio-3d', {
      rotY: 35, rotX: 24, selId: 'o1',
      objects: [{ id: 'o1', name: 'Kutu 1', shape: 'box', x: 0, y: 0, z: 0, sx: 60, sy: 40, sz: 30, color: '#38bdf8' }]
    });

    const draw = () => {
      const st = store.get();
      const sel = st.objects.find(o => o.id === st.selId) || st.objects[0];
      const totalVol = st.objects.reduce((s, o) => s + (o.shape === 'box' ? o.sx * o.sy * o.sz : Math.round((o.sx * o.sy * o.sz) / 3)), 0);

      host.innerHTML =
        '<section class="panel" id="v34Studio3D" style="margin-top:18px">' +
          '<div class="section-head" style="margin-bottom:10px">' +
            '<div><span class="section-kicker">Entegre 3B Modelleme Stüdyosu (v4.1 — Çoklu Nesne &amp; STL)</span><h2 style="margin:2px 0 0">Çoklu 3B Sahne, Taşı/Ölçekle ve STL Dışa Aktarma</h2></div>' +
            '<div class="tools">' +
              '<button type="button" class="secondary sm" id="s3dAddBox">＋ Kutu Ekle</button>' +
              '<button type="button" class="secondary sm" id="s3dAddPyr">＋ Piramit Ekle</button>' +
              '<button type="button" class="primary sm" id="s3dExportStl">↓ STL Dışa Aktar</button>' +
            '</div>' +
          '</div>' +
          store.renderBarHtml() +
          '<div class="v33-anim-grid">' +
            '<canvas id="s3dCanvas" width="380" height="250" style="width:100%;background:#0f172a;border-radius:12px;border:1px solid var(--line)"></canvas>' +
            '<div class="v33-anim-vis">' +
              '<div class="proj-batch-card"><strong>Sahne Nesneleri (' + st.objects.length + ')</strong>' +
                '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
                  st.objects.map(o => '<button type="button" class="' + (o.id === sel?.id ? 'primary' : 'secondary') + ' sm" data-s3d-sel="' + esc(o.id) + '">' + esc(o.name) + '</button>').join('') +
                  (st.objects.length > 1 && sel ? '<button type="button" class="secondary sm" id="s3dDelObj">🗑 Seçiliyi Sil</button>' : '') +
                '</div>' +
              '</div>' +
              (sel ? '<div style="display:grid;gap:6px">' +
                '<label style="font-size:12px;font-weight:700">Konum X: ' + sel.x + ' mm <input id="s3dPx" type="range" min="-80" max="80" value="' + sel.x + '" style="width:100%"></label>' +
                '<label style="font-size:12px;font-weight:700">Genişlik X: ' + sel.sx + ' mm <input id="s3dX" type="range" min="10" max="120" value="' + sel.sx + '" style="width:100%"></label>' +
                '<label style="font-size:12px;font-weight:700">Derinlik Y: ' + sel.sy + ' mm <input id="s3dY" type="range" min="10" max="120" value="' + sel.sy + '" style="width:100%"></label>' +
                '<label style="font-size:12px;font-weight:700">Yükseklik Z: ' + sel.sz + ' mm <input id="s3dZ" type="range" min="10" max="120" value="' + sel.sz + '" style="width:100%"></label>' +
              '</div>' : '') +
              '<label style="font-size:12px;font-weight:700">Kamera Döndürme: ' + st.rotY + '° <input id="s3dRot" type="range" min="0" max="360" value="' + st.rotY + '" style="width:100%"></label>' +
              '<small class="muted">Toplam Hacim: <strong>' + totalVol + ' mm³</strong> · Tüm nesneler tek ASCII STL dosyasına birleştirilir.</small>' +
            '</div>' +
          '</div>' +
        '</section>';

      const cv = host.querySelector('#s3dCanvas'), g = cv.getContext('2d');
      const radY = st.rotY * Math.PI / 180, radX = st.rotX * Math.PI / 180;
      const proj = ([x, y, z]) => {
        const x1 = x * Math.cos(radY) - z * Math.sin(radY);
        const z1 = x * Math.sin(radY) + z * Math.cos(radY);
        const y2 = y * Math.cos(radX) - z1 * Math.sin(radX);
        return [190 + x1 * 1.25, 140 - y2 * 1.25];
      };
      g.clearRect(0, 0, cv.width, cv.height);
      st.objects.forEach(o => {
        const hx = o.sx / 2, hy = o.sz / 2, hz = o.sy / 2;
        const pts = (o.shape === 'box'
          ? [[-hx,-hy,-hz],[hx,-hy,-hz],[hx,hy,-hz],[-hx,hy,-hz],[-hx,-hy,hz],[hx,-hy,hz],[hx,hy,hz],[-hx,hy,hz]]
          : [[-hx,-hy,-hz],[hx,-hy,-hz],[hx,-hy,hz],[-hx,-hy,hz],[0,hy,0]]
        ).map(([px, py, pz]) => [px + (o.x || 0), py + (o.z || 0), pz + (o.y || 0)]);
        const edges = o.shape === 'box'
          ? [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]]
          : [[0,1],[1,2],[2,3],[3,0],[0,4],[1,4],[2,4],[3,4]];
        g.strokeStyle = o.id === sel?.id ? '#facc15' : (o.color || '#38bdf8');
        g.lineWidth = o.id === sel?.id ? 2.4 : 1.7;
        edges.forEach(([a, b]) => { const p1 = proj(pts[a]), p2 = proj(pts[b]); g.beginPath(); g.moveTo(p1[0], p1[1]); g.lineTo(p2[0], p2[1]); g.stroke(); });
      });
      g.fillStyle = '#94a3b8'; g.font = '11px monospace'; g.fillText('SAHNE: ' + st.objects.length + ' NESNE', 12, 236);

      store.bindBar(host, draw);
      host.querySelectorAll('[data-s3d-sel]').forEach(b => b.onclick = () => { store.commit(s => { s.selId = b.dataset.s3dSel; }); draw(); });
      host.querySelector('#s3dAddBox').onclick = () => {
        store.commit(s => {
          const n = s.objects.length + 1;
          const id = 'o' + Date.now();
          s.objects.push({ id, name: 'Kutu ' + n, shape: 'box', x: (n - 1) * 35, y: 0, z: 0, sx: 40, sy: 40, sz: 30, color: '#34d399' });
          s.selId = id;
        }); draw();
      };
      host.querySelector('#s3dAddPyr').onclick = () => {
        store.commit(s => {
          const n = s.objects.length + 1;
          const id = 'o' + Date.now();
          s.objects.push({ id, name: 'Piramit ' + n, shape: 'pyramid', x: -(n - 1) * 30, y: 0, z: 0, sx: 44, sy: 44, sz: 44, color: '#c084fc' });
          s.selId = id;
        }); draw();
      };
      host.querySelector('#s3dDelObj')?.addEventListener('click', () => {
        store.commit(s => { s.objects = s.objects.filter(x => x.id !== sel.id); s.selId = s.objects[0]?.id || ''; }); draw();
      });
      if (sel) {
        host.querySelector('#s3dPx').oninput = e => { store.commit(s => { const o = s.objects.find(x => x.id === sel.id); if (o) o.x = +e.target.value; }); draw(); };
        host.querySelector('#s3dX').oninput = e => { store.commit(s => { const o = s.objects.find(x => x.id === sel.id); if (o) o.sx = +e.target.value; }); draw(); };
        host.querySelector('#s3dY').oninput = e => { store.commit(s => { const o = s.objects.find(x => x.id === sel.id); if (o) o.sy = +e.target.value; }); draw(); };
        host.querySelector('#s3dZ').oninput = e => { store.commit(s => { const o = s.objects.find(x => x.id === sel.id); if (o) o.sz = +e.target.value; }); draw(); };
      }
      host.querySelector('#s3dRot').oninput = e => { store.commit(s => { s.rotY = +e.target.value; }); draw(); };
      host.querySelector('#s3dExportStl').onclick = () => {
        const stl = generateStl(store.get().objects);
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([stl], { type: 'model/stl' }));
        a.download = 'littlecode-3d-sahne.stl'; a.click();
      };
    };
    draw();
  }

  /* ==================== 3. TEKNİK RESİM LABORATUVARI (SVG + GERİ AL/KAYDET) ==================== */
  function renderCadStudio(host) {
    const store = mkStore('studio-cad', {
      tool: 'line', iso: false,
      items: [{ t: 'line', x1: 40, y1: 120, x2: 260, y2: 120 }, { t: 'circle', cx: 150, cy: 120, r: 40 }]
    });

    const draw = () => {
      const st = store.get();
      const svgInner =
        (st.iso ? '<line x1="210" y1="110" x2="360" y2="195" stroke="#cbd5e1" stroke-dasharray="4 3"/><line x1="210" y1="110" x2="60" y2="195" stroke="#cbd5e1" stroke-dasharray="4 3"/><line x1="210" y1="110" x2="210" y2="15" stroke="#cbd5e1" stroke-dasharray="4 3"/>' : '') +
        st.items.map(it => it.t === 'line'
          ? '<line x1="' + it.x1 + '" y1="' + it.y1 + '" x2="' + it.x2 + '" y2="' + it.y2 + '" stroke="#0284c7" stroke-width="2"/><text x="' + ((it.x1 + it.x2) / 2) + '" y="' + (it.y1 - 6) + '" font-size="10" fill="#334155" text-anchor="middle">' + Math.round(Math.hypot(it.x2 - it.x1, it.y2 - it.y1)) + ' mm</text>'
          : it.t === 'circle'
            ? '<circle cx="' + it.cx + '" cy="' + it.cy + '" r="' + it.r + '" fill="none" stroke="#0f172a" stroke-width="2"/><text x="' + it.cx + '" y="' + (it.cy - it.r - 4) + '" font-size="10" fill="#0284c7" text-anchor="middle">Ø' + (it.r * 2) + ' mm</text>'
            : '<path d="M' + (it.cx - 30) + ' ' + it.cy + ' A30 30 0 0 1 ' + (it.cx + 30) + ' ' + it.cy + '" fill="none" stroke="#6845e5" stroke-width="2"/>'
        ).join('');
      const svgMarkup = '<svg id="cadSvg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 220" style="width:100%;max-width:560px;background:#f8fafc;border:1px solid var(--line);border-radius:12px;cursor:crosshair" role="img" aria-label="Teknik resim tuvali">' + svgInner + '</svg>';

      host.innerHTML =
        '<section class="panel" id="v34StudioCad" style="margin-top:18px">' +
          '<div class="section-head" style="margin-bottom:10px">' +
            '<div><span class="section-kicker">Entegre Teknik Resim Laboratuvarı (v4.1 — SVG &amp; Kayıt)</span><h2 style="margin:2px 0 0">Koordinatlı Çizgi, Çember, Yay, İzometrik &amp; SVG İndirme</h2></div>' +
            '<button type="button" class="primary sm" id="cadExportSvg">↓ SVG İndir</button>' +
          '</div>' +
          store.renderBarHtml() +
          '<div class="tools" style="margin-bottom:10px">' +
            '<button type="button" class="' + (st.tool === 'line' ? 'primary' : 'secondary') + ' sm" data-cad-t="line">╱ Çizgi</button>' +
            '<button type="button" class="' + (st.tool === 'circle' ? 'primary' : 'secondary') + ' sm" data-cad-t="circle">◯ Çember</button>' +
            '<button type="button" class="' + (st.tool === 'arc' ? 'primary' : 'secondary') + ' sm" data-cad-t="arc">⌒ Yay</button>' +
            '<button type="button" class="secondary sm" id="cadIso">' + (st.iso ? '✓ İzometrik Açık' : '◇ İzometrik Eksen') + '</button>' +
            '<button type="button" class="secondary sm" id="cadClear">🗑 Tuvali Temizle</button>' +
            '<span id="cadCoord" class="muted" style="font-size:12.5px;margin-left:auto">Koordinat: (0, 0) mm</span>' +
          '</div>' +
          svgMarkup +
        '</section>';

      store.bindBar(host, draw);
      host.querySelectorAll('[data-cad-t]').forEach(b => b.onclick = () => { store.commit(s => { s.tool = b.dataset.cadT; }); draw(); });
      host.querySelector('#cadIso').onclick = () => { store.commit(s => { s.iso = !s.iso; }); draw(); };
      host.querySelector('#cadClear').onclick = () => { store.commit(s => { s.items = []; }); draw(); };
      host.querySelector('#cadExportSvg').onclick = () => {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' }));
        a.download = 'littlecode-teknik-resim.svg'; a.click();
      };
      const svg = host.querySelector('#cadSvg');
      svg.onmousemove = e => {
        const r = svg.getBoundingClientRect();
        const x = Math.round(((e.clientX - r.left) / r.width) * 420), y = Math.round(((e.clientY - r.top) / r.height) * 220);
        host.querySelector('#cadCoord').textContent = 'Koordinat: (' + x + ', ' + y + ') mm';
      };
      svg.onclick = e => {
        const r = svg.getBoundingClientRect();
        const x = Math.round(((e.clientX - r.left) / r.width) * 420), y = Math.round(((e.clientY - r.top) / r.height) * 220);
        store.commit(s => {
          if (s.tool === 'line') s.items.push({ t: 'line', x1: Math.max(10, x - 45), y1: y, x2: Math.min(410, x + 45), y2: y });
          else if (s.tool === 'circle') s.items.push({ t: 'circle', cx: x, cy: y, r: 28 });
          else s.items.push({ t: 'arc', cx: x, cy: y });
        });
        draw();
      };
    };
    draw();
  }

  /* ==================== 4. GRAFİK TASARIM STÜDYOSU (SEÇ, SÜRÜKLE, KATMAN SIRALA, PNG) ==================== */
  function renderGraphicStudio(host) {
    const store = mkStore('studio-graphic', {
      bright: 100, contrast: 100, fillCol: '#10b981', selId: 'l2',
      layers: [
        { id: 'l1', type: 'rect', x: 30, y: 30, w: 320, h: 160, color: '#6845e5', label: 'Arka Plan Kartı' },
        { id: 'l2', type: 'text', x: 190, y: 118, text: 'LittleCode Tasarım', color: '#ffffff', label: 'Başlık Metni' }
      ]
    });

    const draw = () => {
      const st = store.get();
      const sel = st.layers.find(l => l.id === st.selId) || st.layers[st.layers.length - 1];
      host.innerHTML =
        '<section class="panel" id="v34StudioGraphic" style="margin-top:18px">' +
          '<div class="section-head" style="margin-bottom:10px">' +
            '<div><span class="section-kicker">Entegre Grafik Tasarım Stüdyosu (v4.1 — Seç, Taşı, Katman Sırala, PNG)</span><h2 style="margin:2px 0 0">Katmanları Tuvalde Sürükle, Sırala ve PNG İndir</h2></div>' +
            '<button type="button" class="primary sm" id="grExportPng">↓ PNG İndir</button>' +
          '</div>' +
          store.renderBarHtml() +
          '<div class="v33-anim-grid">' +
            '<div><canvas id="grCanvas" width="380" height="220" style="width:100%;border-radius:12px;border:1px solid var(--line);background:#ffffff;cursor:move;touch-action:none"></canvas>' +
            '<small class="muted">İpucu: Seçili katmanı tuval üzerinde sürükleyerek taşıyabilirsin.</small></div>' +
            '<div class="v33-anim-vis">' +
              '<div class="tools">' +
                '<input id="grColor" type="color" value="' + esc(st.fillCol) + '" aria-label="Renk">' +
                '<button type="button" class="secondary sm" id="grAddRect">＋ Dikdörtgen</button>' +
                '<button type="button" class="secondary sm" id="grAddCircle">＋ Daire</button>' +
                '<button type="button" class="secondary sm" id="grAddText">＋ Metin</button>' +
              '</div>' +
              '<label style="font-size:12px;font-weight:700">Parlaklık: %' + st.bright + ' <input id="grBright" type="range" min="60" max="150" value="' + st.bright + '" style="width:100%"></label>' +
              '<label style="font-size:12px;font-weight:700">Kontrast: %' + st.contrast + ' <input id="grCont" type="range" min="60" max="160" value="' + st.contrast + '" style="width:100%"></label>' +
              '<div class="proj-batch-card"><strong>Katmanlar (' + st.layers.length + ')</strong>' +
                st.layers.map((l, idx) =>
                  '<div style="display:flex;align-items:center;gap:5px;padding:4px 6px;border-radius:6px;background:' + (l.id === sel?.id ? 'var(--accent-soft)' : 'transparent') + '">' +
                    '<button type="button" class="secondary sm" style="flex:1;text-align:left;padding:3px 7px" data-gr-sel="' + esc(l.id) + '">' + esc(l.label) + '</button>' +
                    '<button type="button" class="secondary sm" data-gr-up="' + idx + '" aria-label="Yukarı" title="Üste taşı"' + (idx === st.layers.length - 1 ? ' disabled' : '') + '>▲</button>' +
                    '<button type="button" class="secondary sm" data-gr-dn="' + idx + '" aria-label="Aşağı" title="Alta taşı"' + (idx === 0 ? ' disabled' : '') + '>▼</button>' +
                    '<button type="button" class="secondary sm" data-gr-del="' + esc(l.id) + '" aria-label="Sil">🗑</button>' +
                  '</div>'
                ).join('') +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>';

      const cv = host.querySelector('#grCanvas'), g = cv.getContext('2d');
      const paint = () => {
        const cur = store.get();
        g.filter = 'brightness(' + cur.bright + '%) contrast(' + cur.contrast + '%)';
        g.fillStyle = '#f8fafc'; g.fillRect(0, 0, cv.width, cv.height);
        cur.layers.forEach(l => {
          g.fillStyle = l.color;
          if (l.type === 'rect') g.fillRect(l.x, l.y, l.w, l.h);
          else if (l.type === 'circle') { g.beginPath(); g.arc(l.x, l.y, l.r, 0, Math.PI * 2); g.fill(); }
          else { g.font = '700 22px system-ui'; g.textAlign = 'center'; g.fillText(l.text, l.x, l.y); }
          if (l.id === cur.selId) {
            g.save(); g.strokeStyle = '#f59e0b'; g.setLineDash([4, 3]); g.lineWidth = 2;
            if (l.type === 'rect') g.strokeRect(l.x - 2, l.y - 2, l.w + 4, l.h + 4);
            else if (l.type === 'circle') { g.beginPath(); g.arc(l.x, l.y, l.r + 3, 0, Math.PI * 2); g.stroke(); }
            else g.strokeRect(l.x - 90, l.y - 22, 180, 30);
            g.restore();
          }
        });
      };
      paint();

      // Tuval üzerinde sürükleyerek taşıma
      let dragLayer = null, ox = 0, oy = 0;
      const ptOf = e => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * (cv.width / r.width), y: (e.clientY - r.top) * (cv.height / r.height) }; };
      cv.onpointerdown = e => {
        const p = ptOf(e);
        const cur = store.get();
        const hit = [...cur.layers].reverse().find(l => l.type === 'rect' ? (p.x >= l.x && p.x <= l.x + l.w && p.y >= l.y && p.y <= l.y + l.h) : l.type === 'circle' ? Math.hypot(p.x - l.x, p.y - l.y) <= l.r + 6 : Math.abs(p.x - l.x) < 95 && Math.abs(p.y - l.y) < 22);
        if (hit) { dragLayer = hit.id; ox = p.x - hit.x; oy = p.y - hit.y; cur.selId = hit.id; cv.setPointerCapture?.(e.pointerId); paint(); }
      };
      cv.onpointermove = e => {
        if (!dragLayer) return;
        const p = ptOf(e);
        const l = store.get().layers.find(x => x.id === dragLayer);
        if (l) { l.x = Math.round(p.x - ox); l.y = Math.round(p.y - oy); paint(); }
      };
      cv.onpointerup = () => { if (dragLayer) { store.commit(() => {}); dragLayer = null; draw(); } };

      store.bindBar(host, draw);
      host.querySelector('#grColor').onchange = e => { store.commit(s => { s.fillCol = e.target.value; }); };
      host.querySelector('#grBright').oninput = e => { store.commit(s => { s.bright = +e.target.value; }); draw(); };
      host.querySelector('#grCont').oninput = e => { store.commit(s => { s.contrast = +e.target.value; }); draw(); };
      host.querySelector('#grAddRect').onclick = () => { store.commit(s => { const id = 'l' + Date.now(); s.layers.push({ id, type: 'rect', x: 40 + s.layers.length * 14, y: 40 + s.layers.length * 10, w: 90, h: 55, color: s.fillCol, label: 'Dikdörtgen ' + (s.layers.length + 1) }); s.selId = id; }); draw(); };
      host.querySelector('#grAddCircle').onclick = () => { store.commit(s => { const id = 'l' + Date.now(); s.layers.push({ id, type: 'circle', x: 90 + s.layers.length * 22, y: 110, r: 28, color: s.fillCol, label: 'Daire ' + (s.layers.length + 1) }); s.selId = id; }); draw(); };
      host.querySelector('#grAddText').onclick = () => { store.commit(s => { const id = 'l' + Date.now(); s.layers.push({ id, type: 'text', x: 190, y: 165, text: 'Bilişim 2026', color: s.fillCol, label: 'Metin ' + (s.layers.length + 1) }); s.selId = id; }); draw(); };
      host.querySelectorAll('[data-gr-sel]').forEach(b => b.onclick = () => { store.commit(s => { s.selId = b.dataset.grSel; }); draw(); });
      host.querySelectorAll('[data-gr-up]').forEach(b => b.onclick = () => { const i = +b.dataset.grUp; store.commit(s => { if (i < s.layers.length - 1) [s.layers[i], s.layers[i + 1]] = [s.layers[i + 1], s.layers[i]]; }); draw(); });
      host.querySelectorAll('[data-gr-dn]').forEach(b => b.onclick = () => { const i = +b.dataset.grDn; store.commit(s => { if (i > 0) [s.layers[i], s.layers[i - 1]] = [s.layers[i - 1], s.layers[i]]; }); draw(); });
      host.querySelectorAll('[data-gr-del]').forEach(b => b.onclick = () => { store.commit(s => { s.layers = s.layers.filter(x => x.id !== b.dataset.grDel); }); draw(); });
      host.querySelector('#grExportPng').onclick = () => { const a = document.createElement('a'); a.href = cv.toDataURL('image/png'); a.download = 'littlecode-tasarim.png'; a.click(); };
    };
    draw();
  }

  /* ==================== 5. MOBİL UYGULAMA TASARIMCISI (SÜRÜKLE-BIRAK, BOYUTLANDIRMA, OLAYLAR) ==================== */
  function renderMobileDesigner(host) {
    const store = mkStore('studio-mobile', {
      screen: 'home', clicks: 0, selId: 'w2',
      widgets: [
        { id: 'w1', screen: 'home', kind: 'title', text: 'Hoş Geldin!', x: 14, y: 14, w: 200, h: 32, bg: 'transparent' },
        { id: 'w2', screen: 'home', kind: 'button', text: 'Detay Ekranına Git →', action: 'goto_detail', x: 14, y: 60, w: 200, h: 40, bg: '#6845e5' },
        { id: 'w3', screen: 'detail', kind: 'title', text: 'Ders Detay Ekranı', x: 14, y: 14, w: 200, h: 32, bg: 'transparent' },
        { id: 'w4', screen: 'detail', kind: 'button', text: '← Ana Ekrana Dön', action: 'goto_home', x: 14, y: 60, w: 200, h: 40, bg: '#059669' }
      ]
    });

    const draw = () => {
      const st = store.get();
      const cur = st.widgets.filter(w => w.screen === st.screen);
      const sel = st.widgets.find(w => w.id === st.selId && w.screen === st.screen) || cur[0];

      host.innerHTML =
        '<section class="panel" id="v34StudioMobile" style="margin-top:18px">' +
          '<div class="section-head" style="margin-bottom:10px">' +
            '<div><span class="section-kicker">Entegre Mobil Uygulama Tasarımcısı (v4.1 — Sürükle-Bırak &amp; Boyutlandırma)</span><h2 style="margin:2px 0 0">Bileşenleri Sürükle, Boyutlandır, Olay Bağla &amp; HTML İndir</h2></div>' +
            '<button type="button" class="primary sm" id="mbExportHtml">↓ HTML İndir</button>' +
          '</div>' +
          store.renderBarHtml() +
          '<div class="v33-anim-grid">' +
            '<div style="max-width:265px;margin:0 auto;width:100%;border:6px solid #0f172a;border-radius:26px;padding:10px;background:var(--surface)">' +
              '<div style="text-align:center;font-size:11px;font-weight:800;color:var(--muted);margin-bottom:6px">📱 ' + (st.screen === 'home' ? 'Ekran 1: Ana Ekran' : 'Ekran 2: Detay') + ' · Tıklama: ' + st.clicks + '</div>' +
              '<div id="mbPhoneStage" style="position:relative;height:250px;background:var(--surface-2);border-radius:14px;overflow:hidden;touch-action:none">' +
                cur.map(w => {
                  const outline = w.id === sel?.id ? 'outline:2px dashed #f59e0b;' : '';
                  const box = 'position:absolute;left:' + (w.x || 12) + 'px;top:' + (w.y || 12) + 'px;width:' + (w.w || 180) + 'px;height:' + (w.h || 36) + 'px;cursor:grab;' + outline;
                  if (w.kind === 'title') return '<div data-mob-id="' + esc(w.id) + '" style="' + box + 'font-weight:800;font-size:15px;display:flex;align-items:center">' + esc(w.text) + '</div>';
                  if (w.kind === 'input') return '<input data-mob-id="' + esc(w.id) + '" placeholder="' + esc(w.text) + '" style="' + box + 'padding:6px 8px;border-radius:8px;border:1px solid var(--line)">';
                  return '<button type="button" data-mob-id="' + esc(w.id) + '" data-mob-act="' + esc(w.action || 'ping') + '" style="' + box + 'border:0;border-radius:10px;background:' + esc(w.bg || '#6845e5') + ';color:#fff;font-weight:700">' + esc(w.text) + '</button>';
                }).join('') +
              '</div>' +
            '</div>' +
            '<div class="v33-anim-vis">' +
              '<div class="tools">' +
                '<button type="button" class="' + (st.screen === 'home' ? 'primary' : 'secondary') + ' sm" id="mbScrHome">Ekran 1 (Ana)</button>' +
                '<button type="button" class="' + (st.screen === 'detail' ? 'primary' : 'secondary') + ' sm" id="mbScrDet">Ekran 2 (Detay)</button>' +
                '<button type="button" class="secondary sm" id="mbAddBtn">＋ Düğme</button>' +
                '<button type="button" class="secondary sm" id="mbAddIn">＋ Giriş Kutusu</button>' +
              '</div>' +
              (sel ? '<div class="proj-batch-card"><strong>Özellikler (' + esc(sel.kind) + ')</strong>' +
                '<div class="ex-form-group"><label>Metin</label><input id="mbPropTxt" value="' + esc(sel.text) + '"></div>' +
                '<div class="ex-grid-2">' +
                  '<label style="font-size:12px;font-weight:700">Genişlik: ' + (sel.w || 180) + 'px <input id="mbPropW" type="range" min="80" max="220" value="' + (sel.w || 180) + '"></label>' +
                  '<label style="font-size:12px;font-weight:700">Yükseklik: ' + (sel.h || 36) + 'px <input id="mbPropH" type="range" min="28" max="80" value="' + (sel.h || 36) + '"></label>' +
                '</div>' +
                (sel.kind === 'button' ? '<div class="ex-form-group"><label>Tıklama Olayı</label><select id="mbPropAct"><option value="goto_detail"' + (sel.action === 'goto_detail' ? ' selected' : '') + '>Ekran 2’ye Geç</option><option value="goto_home"' + (sel.action === 'goto_home' ? ' selected' : '') + '>Ekran 1’e Dön</option><option value="ping"' + (sel.action === 'ping' ? ' selected' : '') + '>Tıklama Sayacını Artır</option></select></div>' : '') +
                '<div class="tools"><button type="button" class="primary sm" id="mbPropApply">✓ Uygula</button><button type="button" class="secondary sm" id="mbPropDel">🗑 Sil</button></div>' +
              '</div>' : '') +
            '</div>' +
          '</div>' +
        '</section>';

      store.bindBar(host, draw);
      const stage = host.querySelector('#mbPhoneStage');
      let dragId = null, dx = 0, dy = 0, moved = false;
      stage.querySelectorAll('[data-mob-id]').forEach(el => {
        el.onpointerdown = e => {
          const w = store.get().widgets.find(x => x.id === el.dataset.mobId);
          if (!w) return;
          dragId = w.id; moved = false;
          const r = stage.getBoundingClientRect();
          dx = (e.clientX - r.left) - (w.x || 12); dy = (e.clientY - r.top) - (w.y || 12);
          el.setPointerCapture?.(e.pointerId);
        };
        el.onpointermove = e => {
          if (dragId !== el.dataset.mobId) return;
          const r = stage.getBoundingClientRect();
          const nx = Math.max(4, Math.min(220, Math.round((e.clientX - r.left) - dx)));
          const ny = Math.max(4, Math.min(210, Math.round((e.clientY - r.top) - dy)));
          const w = store.get().widgets.find(x => x.id === dragId);
          if (w && (Math.abs(nx - w.x) > 2 || Math.abs(ny - w.y) > 2)) { moved = true; w.x = nx; w.y = ny; el.style.left = nx + 'px'; el.style.top = ny + 'px'; }
        };
        el.onpointerup = () => {
          if (dragId !== el.dataset.mobId) return;
          const id = dragId; dragId = null;
          store.commit(s => {
            s.selId = id;
            if (!moved && el.dataset.mobAct) {
              s.clicks++;
              if (el.dataset.mobAct === 'goto_detail') s.screen = 'detail';
              else if (el.dataset.mobAct === 'goto_home') s.screen = 'home';
            }
          });
          draw();
        };
      });

      host.querySelector('#mbScrHome').onclick = () => { store.commit(s => { s.screen = 'home'; }); draw(); };
      host.querySelector('#mbScrDet').onclick = () => { store.commit(s => { s.screen = 'detail'; }); draw(); };
      host.querySelector('#mbAddBtn').onclick = () => { store.commit(s => { const id = 'w' + Date.now(); s.widgets.push({ id, screen: s.screen, kind: 'button', text: 'Yeni Düğme', action: 'ping', x: 14, y: 115, w: 180, h: 38, bg: '#0284c7' }); s.selId = id; }); draw(); };
      host.querySelector('#mbAddIn').onclick = () => { store.commit(s => { const id = 'w' + Date.now(); s.widgets.push({ id, screen: s.screen, kind: 'input', text: 'Adını yaz...', x: 14, y: 162, w: 190, h: 36, bg: '#ffffff' }); s.selId = id; }); draw(); };
      host.querySelector('#mbPropApply')?.addEventListener('click', () => {
        store.commit(s => {
          const w = s.widgets.find(x => x.id === sel.id);
          if (!w) return;
          w.text = host.querySelector('#mbPropTxt').value;
          w.w = +host.querySelector('#mbPropW').value;
          w.h = +host.querySelector('#mbPropH').value;
          if (w.kind === 'button') w.action = host.querySelector('#mbPropAct').value;
        }); draw();
      });
      host.querySelector('#mbPropDel')?.addEventListener('click', () => { store.commit(s => { s.widgets = s.widgets.filter(x => x.id !== sel.id); }); draw(); });
      host.querySelector('#mbExportHtml').onclick = () => {
        const html = '<!doctype html><html lang="tr"><meta charset="utf-8"><title>LittleCode Mobil Prototip</title><body style="font-family:system-ui">' +
          store.get().widgets.map(w => '<div>[' + esc(w.screen) + '] ' + esc(w.kind) + ': ' + esc(w.text) + '</div>').join('') + '</body></html>';
        const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([html], { type: 'text/html' })); a.download = 'littlecode-mobil-ekran.html'; a.click();
      };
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

  window.LCV34Studios = { generateStl, renderAlgoFlowchart, render3DStudio, renderCadStudio, renderGraphicStudio, renderMobileDesigner, renderLessonStudio };
})();
