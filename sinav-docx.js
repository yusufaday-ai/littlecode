/* LittleCode Sınav Merkezi v4.2.1 — Gerçek OOXML (.docx) Üretici & Bağımsız A4 Baskı Motoru
 * - Sıfır harici kütüphane, tamamen çevrimdışı gerçek ZIP/OOXML (.docx)
 * - Türkçe UTF-8, kod blokları, formüller, sayfa geçişleri (keepNext/cantSplit)
 * - Öğrenci Kitapçığı ve Öğretmen Cevap Anahtarı TAMAMEN ayrı belge olarak üretilir
 */
(function () {
  'use strict';

  const xmlEsc = s => String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

  const htmlEsc = s => String(s ?? '')
    .replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ==================== SAF JS ZIP PAKETLEYİCİ (PKZIP CRC-32) ====================
  const CRC_TABLE = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    CRC_TABLE[n] = c >>> 0;
  }
  function crc32(buf) {
    let c = 0xffffffff;
    for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }
  function makeZipBytes(entries) {
    const enc = new TextEncoder();
    const parts = [], central = [];
    let offset = 0;
    for (const [name, content] of Object.entries(entries)) {
      const nameB = enc.encode(name);
      const dataB = content instanceof Uint8Array ? content : enc.encode(String(content));
      const crc = crc32(dataB);
      const lh = new DataView(new ArrayBuffer(30));
      lh.setUint32(0, 0x04034b50, true);
      lh.setUint16(4, 20, true);
      lh.setUint16(6, 0x0800, true); // UTF-8 flag
      lh.setUint16(8, 0, true); // Store
      lh.setUint32(14, crc, true);
      lh.setUint32(18, dataB.length, true);
      lh.setUint32(22, dataB.length, true);
      lh.setUint16(26, nameB.length, true);
      parts.push(new Uint8Array(lh.buffer), nameB, dataB);

      const ch = new DataView(new ArrayBuffer(46));
      ch.setUint32(0, 0x02014b50, true);
      ch.setUint16(4, 20, true);
      ch.setUint16(6, 20, true);
      ch.setUint16(8, 0x0800, true);
      ch.setUint16(10, 0, true);
      ch.setUint32(16, crc, true);
      ch.setUint32(20, dataB.length, true);
      ch.setUint32(24, dataB.length, true);
      ch.setUint16(28, nameB.length, true);
      ch.setUint32(42, offset, true);
      central.push(new Uint8Array(ch.buffer), nameB);
      offset += 30 + nameB.length + dataB.length;
    }
    const cdSize = central.reduce((s, u) => s + u.length, 0);
    const eocd = new DataView(new ArrayBuffer(22));
    eocd.setUint32(0, 0x06054b50, true);
    eocd.setUint16(8, Object.keys(entries).length, true);
    eocd.setUint16(10, Object.keys(entries).length, true);
    eocd.setUint32(12, cdSize, true);
    eocd.setUint32(16, offset, true);

    const totalLen = offset + cdSize + 22;
    const out = new Uint8Array(totalLen);
    let pos = 0;
    for (const u of [...parts, ...central, new Uint8Array(eocd.buffer)]) { out.set(u, pos); pos += u.length; }
    return out;
  }

  // ==================== OOXML PARAGRAF & TABLO YARDIMCILARI ====================
  function wP(text, opts = {}) {
    const pPr = [];
    if (opts.align) pPr.push('<w:jc w:val="' + opts.align + '"/>');
    if (opts.keepNext) pPr.push('<w:keepNext/>');
    if (opts.keepLines) pPr.push('<w:keepLines/>');
    if (opts.shading) pPr.push('<w:shd w:val="clear" w:color="auto" w:fill="' + opts.shading + '"/>');
    if (opts.leftBorder) pPr.push('<w:pBdr><w:left w:val="single" w:sz="18" w:space="6" w:color="' + opts.leftBorder + '"/></w:pBdr>');
    if (opts.indent) pPr.push('<w:ind w:left="' + opts.indent + '"/>');
    pPr.push('<w:spacing w:before="' + (opts.before ?? 40) + '" w:after="' + (opts.after ?? 80) + '" w:line="276" w:lineRule="auto"/>');

    const rPr = [];
    const font = opts.mono ? 'Consolas' : 'Calibri';
    rPr.push('<w:rFonts w:ascii="' + font + '" w:hAnsi="' + font + '" w:cs="' + font + '"/>');
    if (opts.bold) rPr.push('<w:b/>');
    if (opts.italic) rPr.push('<w:i/>');
    if (opts.color) rPr.push('<w:color w:val="' + opts.color + '"/>');
    rPr.push('<w:sz w:val="' + (opts.size ?? 22) + '"/><w:szCs w:val="' + (opts.size ?? 22) + '"/>');

    const lines = String(text ?? '').replace(/\r/g, '').split('\n');
    const runs = lines.map((ln, i) =>
      (i > 0 ? '<w:br/>' : '') + '<w:t xml:space="preserve">' + xmlEsc(ln) + '</w:t>'
    ).join('');
    return '<w:p><w:pPr>' + pPr.join('') + '</w:pPr><w:r><w:rPr>' + rPr.join('') + '</w:rPr>' + runs + '</w:r></w:p>';
  }

  function wStudentInfoTable(meta) {
    const cell = (label, val, w) =>
      '<w:tc><w:tcPr><w:tcW w:w="' + w + '" w:type="dxa"/><w:tcBorders>' +
      '<w:top w:val="single" w:sz="6" w:color="64748B"/><w:left w:val="single" w:sz="6" w:color="64748B"/>' +
      '<w:bottom w:val="single" w:sz="6" w:color="64748B"/><w:right w:val="single" w:sz="6" w:color="64748B"/>' +
      '</w:tcBorders><w:tcMar><w:top w:w="70" w:type="dxa"/><w:bottom w:w="70" w:type="dxa"/><w:left w:w="110" w:type="dxa"/><w:right w:w="110" w:type="dxa"/></w:tcMar></w:tcPr>' +
      wP(label + ': ' + (val || '________________________'), { size: 20, before: 20, after: 20 }) + '</w:tc>';
    return '<w:tbl><w:tblPr><w:tblW w:w="9600" w:type="dxa"/></w:tblPr>' +
      '<w:tr><w:trPr><w:cantSplit/></w:trPr>' + cell('Adı Soyadı', meta.studentName || '', 4800) + cell('Sınıf / Şube', meta.studentClass || meta.className || '', 2400) + cell('Numara', meta.studentNo || '', 2400) + '</w:tr>' +
      '<w:tr><w:trPr><w:cantSplit/></w:trPr>' + cell('Tarih', meta.date || '', 3200) + cell('Süre', (meta.durationMin || 40) + ' Dakika', 3200) + cell('Aldığı Puan', '_____ / ' + (meta.totalPoints || 100), 3200) + '</w:tr>' +
    '</w:tbl>';
  }

  function formatAnswerKeyText(q) {
    if (q.type === 'test' || q.type === 'tf' || q.type === 'match') {
      const ch = 'ABCDEF'[Number(q.answer) || 0] || 'A';
      const optTxt = Array.isArray(q.opts) ? (q.opts[Number(q.answer) || 0] || '') : '';
      return ch + ') ' + optTxt;
    }
    if (q.answerText) return String(q.answerText);
    if (q.rubric) return 'Rubrik: ' + String(q.rubric);
    if (q.answerRegex) return 'Desen: ' + String(q.answerRegex);
    if (Array.isArray(q.altRegexes) && q.altRegexes.length) return 'Kabul edilen alternatif kod ölçütü (' + q.altRegexes.length + ' kural)';
    return 'Öğretmen değerlendirmesi';
  }

  function getBookletQuestions(questions, booklet) {
    const list = Array.isArray(questions) ? questions.map((q, idx) => ({ ...q, _origNo: idx + 1 })) : [];
    if (String(booklet || 'A').toUpperCase() === 'B') return [...list].reverse();
    return list;
  }

  function buildDocxXml(meta, questions, mode, typeLabels) {
    const isKey = mode === 'key';
    const isSheet = mode === 'sheet';
    const bCode = String(meta.booklet || 'A').toUpperCase().startsWith('B') ? 'B' : 'A';
    const orderedQs = getBookletQuestions(questions, bCode);
    const totalPts = orderedQs.reduce((s, q) => s + (Number(q.points) || 10), 0);
    const body = [];
    // Üst Bilgi (Okul + Sınav Başlığı)
    body.push(wP((meta.schoolName || 'MESLEKİ VE TEKNİK ANADOLU LİSESİ').toUpperCase(), { align: 'center', bold: true, size: 26, before: 0, after: 40 }));
    body.push(wP((meta.courseName || meta.course || 'Bilişim Teknolojileri') + ' — ' + (meta.title || 'Yazılı Sınav'), { align: 'center', bold: true, size: 24, before: 20, after: 60 }));
    body.push(wP(isKey
      ? 'ÖĞRETMEN CEVAP ANAHTARI VE DEĞERLENDİRME RUBRİĞİ (' + bCode + ' KİTAPÇIĞI — ÖĞRENCİLERE DAĞITILMAZ)'
      : isSheet
        ? 'YAZDIRILABİLİR ÖĞRENCİ CEVAP KÂĞIDI (' + bCode + ' KİTAPÇIĞI) · ' + orderedQs.length + ' Soru · ' + totalPts + ' Puan'
        : 'ÖĞRENCİ SINAV KİTAPÇIĞI (' + bCode + ' KİTAPÇIĞI) · Toplam ' + orderedQs.length + ' Soru · ' + totalPts + ' Puan',
      { align: 'center', bold: true, size: 20, color: isKey ? 'B91C1C' : isSheet ? '047857' : '4338CA', shading: isKey ? 'FEE2E2' : isSheet ? 'ECFDF5' : 'EEF2FF', before: 40, after: 120 }
    ));

    if (isSheet) {
      body.push(wStudentInfoTable({ ...meta, totalPoints: totalPts }));
      body.push(wP('Kitapçık Türünü İşaretleyiniz:    (  ) A Kitapçığı        (  ) B Kitapçığı     |     Not: Her soru için yalnızca tek seçeneği karalayınız.', { bold: true, size: 19, color: '1E293B', shading: 'F8FAFC', before: 80, after: 100 }));
      const objQs = orderedQs.map((q, idx) => ({ q, no: idx + 1 })).filter(x => Array.isArray(x.q.opts) && x.q.opts.length);
      const wrQs = orderedQs.map((q, idx) => ({ q, no: idx + 1 })).filter(x => !Array.isArray(x.q.opts) || !x.q.opts.length);
      if (objQs.length) {
        body.push(wP('BÖLÜM A — ÇOKTAN SEÇMELİ / D-Y / EŞLEŞTİRME OPTİK CEVAP ALANI (' + objQs.length + ' Soru)', { bold: true, size: 20, color: '3730A3', keepNext: true, before: 80, after: 50 }));
        const rows = [];
        for (let r = 0; r < objQs.length; r += 2) {
          const left = objQs[r], right = objQs[r + 1];
          const fmtBubbles = it => {
            if (!it) return '';
            const letters = it.q.opts.length <= 2 ? ['D', 'Y'] : 'ABCDE'.slice(0, Math.min(5, it.q.opts.length)).split('');
            return String(it.no).padStart(2, ' ') + '. Soru (' + (it.q.points || 10) + 'p):   ' + letters.map(ch => '( ' + ch + ' )').join('   ');
          };
          const cell = txt => '<w:tc><w:tcPr><w:tcW w:w="4800" w:type="dxa"/><w:tcBorders><w:top w:val="single" w:sz="4" w:color="CBD5E1"/><w:left w:val="single" w:sz="4" w:color="CBD5E1"/><w:bottom w:val="single" w:sz="4" w:color="CBD5E1"/><w:right w:val="single" w:sz="4" w:color="CBD5E1"/></w:tcBorders><w:tcMar><w:top w:w="50" w:type="dxa"/><w:bottom w:w="50" w:type="dxa"/><w:left w:w="90" w:type="dxa"/><w:right w:w="90" w:type="dxa"/></w:tcMar></w:tcPr>' + wP(txt, { mono: true, size: 19, before: 15, after: 15 }) + '</w:tc>';
          rows.push('<w:tr><w:trPr><w:cantSplit/></w:trPr>' + cell(fmtBubbles(left)) + cell(fmtBubbles(right)) + '</w:tr>');
        }
        body.push('<w:tbl><w:tblPr><w:tblW w:w="9600" w:type="dxa"/></w:tblPr>' + rows.join('') + '</w:tbl>');
      }
      if (wrQs.length) {
        body.push(wP('BÖLÜM B — BOŞLUK DOLDURMA / KOD YAZMA / KLASİK YANIT ALANI (' + wrQs.length + ' Soru)', { bold: true, size: 20, color: '047857', keepNext: true, before: 120, after: 50 }));
        wrQs.forEach(({ q, no }) => {
          const tLbl = (typeLabels && typeLabels[q.type]) || q.type;
          body.push(wP(no + '. Soru (' + tLbl + ' · ' + (q.points || 10) + ' Puan):', { bold: true, size: 20, keepNext: true, before: 60, after: 20 }));
          const linesCnt = (q.type === 'fill' || q.type === 'code_output' || q.type === 'code_fix') ? 1 : 3;
          body.push(wP(Array.from({ length: linesCnt }, () => '________________________________________________________________________').join('\n'), { size: 19, color: '64748B', indent: 180, keepLines: true, before: 15, after: 50 }));
        });
      }
      const sectPr = '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="850" w:right="850" w:bottom="850" w:left="850" w:header="450" w:footer="450" w:gutter="0"/></w:sectPr>';
      return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
        '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">' +
        '<w:body>' + body.join('') + sectPr + '</w:body></w:document>';
    }

    if (!isKey) {
      body.push(wStudentInfoTable({ ...meta, totalPoints: totalPts }));
      body.push(wP('Yönerge: Tüm soruları dikkatle okuyunuz. Kod sorularında alternatif geçerli çözümler puanlandırılır. Başarılar dileriz.', { italic: true, size: 19, color: '475569', before: 100, after: 140 }));
    } else {
      body.push(wP('Kitapçık: ' + bCode + '  |  Tarih: ' + (meta.date || '-') + '  |  Süre: ' + (meta.durationMin || 40) + ' dk  |  Soru Sayısı: ' + orderedQs.length + '  |  Toplam Puan: ' + totalPts, { align: 'center', size: 20, color: '334155', before: 40, after: 80 }));
      const mapLine = orderedQs.map((q, i) => bCode + (i + 1) + '→A' + q._origNo).join('  ·  ');
      body.push(wP('Kitapçık Soru Eşleşmesi: ' + mapLine, { size: 18, color: '475569', shading: 'F8FAFC', before: 20, after: 120 }));
    }

    orderedQs.forEach((q, idx) => {
      const tLbl = (typeLabels && typeLabels[q.type]) || q.type;
      body.push(wP('Soru ' + (idx + 1) + '  (' + (q.points || 10) + ' Puan · ' + tLbl + ')', { bold: true, size: 22, color: '1E293B', keepNext: true, before: 140, after: 40 }));
      if (isKey) {
        body.push(wP('Kazanım: ' + (q.unit ? q.unit + ' › ' : '') + (q.kazanim || ''), { italic: true, size: 18, color: '475569', keepNext: true, before: 0, after: 40 }));
      }
      body.push(wP(q.prompt || '', { size: 21, keepNext: Boolean(q.code || q.inputSpec || (q.opts && q.opts.length) || isKey), keepLines: true, before: 20, after: 50 }));
      if (q.inputSpec || q.expectedOutput || q.rubricCriteria) {
        const specLines = [
          q.inputSpec ? 'Girdi: ' + q.inputSpec : '',
          q.expectedOutput ? 'Beklenen Çıktı: ' + q.expectedOutput : '',
          q.rubricCriteria ? 'Değerlendirme Kriteri: ' + q.rubricCriteria : ''
        ].filter(Boolean).join('\n');
        body.push(wP(specLines, { size: 18, color: '334155', shading: 'F8FAFC', leftBorder: '0EA5E9', indent: 200, keepLines: true, keepNext: Boolean(q.code), before: 20, after: 50 }));
      }

      if (q.code) {
        body.push(wP(q.code, { mono: true, size: 19, shading: 'F1F5F9', leftBorder: '4F46E5', indent: 240, keepLines: true, keepNext: Boolean(!isKey && q.opts && q.opts.length), before: 40, after: 80 }));
      }

      if (!isKey) {
        if (Array.isArray(q.opts) && q.opts.length) {
          q.opts.forEach((opt, oi) => {
            body.push(wP('ABCDEF'[oi] + ') ' + opt, { size: 20, indent: 320, keepLines: true, before: 15, after: 25 }));
          });
        } else if (q.type === 'fill' || q.type === 'code_output' || q.type === 'code_fix') {
          body.push(wP('Yanıt: __________________________________________________________________', { size: 20, color: '475569', indent: 240, before: 60, after: 80 }));
        } else {
          body.push(wP('Yanıt Alanı:\n________________________________________________________________________\n________________________________________________________________________\n________________________________________________________________________', { size: 20, color: '64748B', indent: 240, before: 60, after: 100 }));
        }
      } else {
        body.push(wP('✓ Doğru Yanıt / Anahtar: ' + formatAnswerKeyText(q), { bold: true, size: 20, color: '047857', shading: 'ECFDF5', leftBorder: '10B981', indent: 240, before: 30, after: 40 }));
        if (q.exp) body.push(wP('Açıklama: ' + q.exp, { size: 18, color: '334155', indent: 240, before: 10, after: 60 }));
      }
    });

    // A4 Sayfa Boyutu: 210mm x 297mm (11906 x 16838 twips), 15mm kenar boşluğu (~850 twips)
    const sectPr = '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="850" w:right="850" w:bottom="850" w:left="850" w:header="450" w:footer="450" w:gutter="0"/></w:sectPr>';
    return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">' +
      '<w:body>' + body.join('') + sectPr + '</w:body></w:document>';
  }

  function buildDocxBytes(meta, questions, mode, typeLabels) {
    const contentTypes = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
      '<Default Extension="xml" ContentType="application/xml"/>' +
      '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>' +
      '<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>' +
      '</Types>';
    const rootRels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>' +
      '</Relationships>';
    const docRels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>' +
      '</Relationships>';
    const stylesXml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">' +
      '<w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/><w:sz w:val="22"/><w:lang w:val="tr-TR"/></w:rPr></w:rPrDefault></w:docDefaults>' +
      '</w:styles>';
    const documentXml = buildDocxXml(meta, questions, mode, typeLabels);
    return makeZipBytes({
      '[Content_Types].xml': contentTypes,
      '_rels/.rels': rootRels,
      'word/_rels/document.xml.rels': docRels,
      'word/styles.xml': stylesXml,
      'word/document.xml': documentXml
    });
  }

  function buildDocxBlob(meta, questions, mode, typeLabels) {
    const bytes = buildDocxBytes(meta, questions, mode, typeLabels);
    return new Blob([bytes], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
  }

  function downloadDocx(meta, questions, mode, typeLabels) {
    const blob = buildDocxBlob(meta, questions, mode, typeLabels);
    const bCode = String(meta.booklet || 'A').toUpperCase().startsWith('B') ? 'B' : 'A';
    const slug = String(meta.courseName || meta.course || 'sinav').toLowerCase().replace(/[^a-z0-9ğüşöçı]+/gi, '-').replace(/^-|-$/g, '').slice(0, 36);
    const suffix = mode === 'key' ? '-cevap-anahtari.docx' : mode === 'sheet' ? '-cevap-kagidi.docx' : '-ogrenci-kitapcigi.docx';
    const fname = 'littlecode-' + slug + '-' + bCode.toLowerCase() + suffix;
    const u = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = u;
    a.download = fname;
    a.click();
    setTimeout(() => URL.revokeObjectURL(u), 2000);
    return { fname, size: blob.size };
  }

  // ==================== BAĞIMSIZ A4 BASKI / PDF HTML ŞABLONU ====================
  function buildA4PreviewHtml(meta, questions, mode, typeLabels) {
    const isKey = mode === 'key';
    const isSheet = mode === 'sheet';
    const bCode = String(meta.booklet || 'A').toUpperCase().startsWith('B') ? 'B' : 'A';
    const orderedQs = getBookletQuestions(questions, bCode);
    const totalPts = orderedQs.reduce((s, q) => s + (Number(q.points) || 10), 0);
    if (isSheet) {
      const objQs = orderedQs.map((q, idx) => ({ q, no: idx + 1 })).filter(x => Array.isArray(x.q.opts) && x.q.opts.length);
      const wrQs = orderedQs.map((q, idx) => ({ q, no: idx + 1 })).filter(x => !Array.isArray(x.q.opts) || !x.q.opts.length);
      return '<div class="a4-sheet a4-student" data-a4-mode="sheet" data-a4-booklet="' + bCode + '">' +
        '<header class="a4-header">' +
          '<div class="a4-school">' + htmlEsc(meta.schoolName || 'MESLEKİ VE TEKNİK ANADOLU LİSESİ') + '</div>' +
          '<div class="a4-title">' + htmlEsc((meta.courseName || meta.course || 'Bilişim Teknolojileri') + ' — ' + (meta.title || 'Yazılı Sınav')) + '</div>' +
          '<div class="a4-mode-tag stu" style="background:#ecfdf5;color:#065f46;border-color:#6ee7b7">📋 YAZDIRILABİLİR ÖĞRENCİ CEVAP KÂĞIDI (' + bCode + ' KİTAPÇIĞI) · ' + orderedQs.length + ' Soru · ' + totalPts + ' Puan</div>' +
        '</header>' +
        '<table class="a4-meta-tbl"><tbody>' +
          '<tr><td><strong>Adı Soyadı:</strong> ' + htmlEsc(meta.studentName || '_______________________') + '</td><td><strong>Sınıf:</strong> ' + htmlEsc(meta.studentClass || meta.className || '_______') + '</td><td><strong>Numara:</strong> ' + htmlEsc(meta.studentNo || '_______') + '</td></tr>' +
          '<tr><td><strong>Tarih:</strong> ' + htmlEsc(meta.date || '___/___/2026') + '</td><td><strong>Kitapçık:</strong> ◯ A &nbsp; ◯ B (' + bCode + ')</td><td><strong>Puan:</strong> _____ / ' + totalPts + '</td></tr>' +
        '</tbody></table>' +
        (objQs.length
          ? '<h4 style="margin:10px 0 6px;font-size:10.5pt;color:#3730a3">BÖLÜM A — Optik İşaretleme Alanı (' + objQs.length + ' Soru)</h4>' +
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">' +
              objQs.map(({ q, no }) => {
                const letters = q.opts.length <= 2 ? ['D', 'Y'] : 'ABCDE'.slice(0, Math.min(5, q.opts.length)).split('');
                return '<div style="display:flex;align-items:center;justify-content:space-between;padding:5px 8px;border:1px solid #cbd5e1;border-radius:6px;font-size:9.5pt"><strong>' + no + '.</strong><span>' +
                  letters.map(ch => '<span style="display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:999px;border:1.5px solid #334155;margin-left:5px;font-weight:700;font-size:8.5pt">' + ch + '</span>').join('') +
                '</span></div>';
              }).join('') +
            '</div>'
          : '') +
        (wrQs.length
          ? '<h4 style="margin:14px 0 6px;font-size:10.5pt;color:#047857">BÖLÜM B — Açık Uçlu / Kod / Boşluk Doldurma Yanıt Kutuları (' + wrQs.length + ' Soru)</h4>' +
            '<div class="a4-questions">' +
              wrQs.map(({ q, no }) => {
                const tLbl = (typeLabels && typeLabels[q.type]) || q.type;
                return '<div class="a4-q"><div class="a4-q-head"><strong>' + no + '. Soru Yanıtı</strong><span class="a4-q-meta">' + htmlEsc(tLbl) + ' · ' + (q.points || 10) + ' Puan</span></div><div class="a4-ans-box" style="min-height:' + (q.type === 'fill' || q.type === 'code_output' ? '26px' : '56px') + '"></div></div>';
              }).join('') +
            '</div>'
          : '') +
      '</div>';
    }
    return '<div class="a4-sheet ' + (isKey ? 'a4-key' : 'a4-student') + '" data-a4-mode="' + mode + '" data-a4-booklet="' + bCode + '">' +
      '<header class="a4-header">' +
        '<div class="a4-school">' + htmlEsc(meta.schoolName || 'MESLEKİ VE TEKNİK ANADOLU LİSESİ') + '</div>' +
        '<div class="a4-title">' + htmlEsc((meta.courseName || meta.course || 'Bilişim Teknolojileri') + ' — ' + (meta.title || 'Yazılı Sınav')) + '</div>' +
        '<div class="a4-mode-tag ' + (isKey ? 'key' : 'stu') + '">' + (isKey
          ? '🔑 ÖĞRETMEN CEVAP ANAHTARI &amp; RUBRİK (' + bCode + ' KİTAPÇIĞI)'
          : '📄 ÖĞRENCİ SINAV KİTAPÇIĞI (' + bCode + ' KİTAPÇIĞI) · ' + orderedQs.length + ' Soru · ' + totalPts + ' Puan') + '</div>' +
      '</header>' +
      (!isKey
        ? '<table class="a4-meta-tbl"><tbody>' +
            '<tr><td><strong>Adı Soyadı:</strong> ' + htmlEsc(meta.studentName || '_______________________') + '</td><td><strong>Sınıf:</strong> ' + htmlEsc(meta.studentClass || meta.className || '_______') + '</td><td><strong>Numara:</strong> ' + htmlEsc(meta.studentNo || '_______') + '</td></tr>' +
            '<tr><td><strong>Sınav Tarihi:</strong> ' + htmlEsc(meta.date || '___/___/2026') + '</td><td><strong>Süre:</strong> ' + htmlEsc(String(meta.durationMin || 40)) + ' dk</td><td><strong>Puan:</strong> _____ / ' + totalPts + '</td></tr>' +
          '</tbody></table>'
        : '<div class="a4-key-meta">Kitapçık: <b>' + bCode + '</b> · Tarih: <b>' + htmlEsc(meta.date || '-') + '</b> · Süre: <b>' + htmlEsc(String(meta.durationMin || 40)) + ' dk</b> · Soru: <b>' + orderedQs.length + '</b> · Toplam: <b>' + totalPts + ' Puan</b> · Eşleşme: ' + orderedQs.map((q, i) => bCode + (i + 1) + '→A' + q._origNo).join(', ') + '</div>') +
      '<div class="a4-questions">' +
        orderedQs.map((q, i) => {
          const tLbl = (typeLabels && typeLabels[q.type]) || q.type;
          return '<article class="a4-q">' +
            '<div class="a4-q-head"><strong>' + (i + 1) + '. Soru</strong><span class="a4-q-meta">' + htmlEsc(tLbl) + ' · ' + (q.points || 10) + ' Puan</span></div>' +
            (isKey ? '<div class="a4-q-kaz">Kazanım: ' + htmlEsc((q.unit ? q.unit + ' › ' : '') + (q.kazanim || '')) + '</div>' : '') +
            '<p class="a4-q-prompt">' + htmlEsc(q.prompt || '') + '</p>' +
            ((q.inputSpec || q.expectedOutput || q.rubricCriteria)
              ? '<div style="margin:4px 0 6px;padding:5px 8px;background:#f8fafc;border-left:3px solid #0ea5e9;font-size:8.8pt;color:#334155">' +
                  (q.inputSpec ? '<div><strong>Girdi:</strong> ' + htmlEsc(q.inputSpec) + '</div>' : '') +
                  (q.expectedOutput ? '<div><strong>Beklenen Çıktı:</strong> ' + htmlEsc(q.expectedOutput) + '</div>' : '') +
                  (q.rubricCriteria ? '<div><strong>Kriter:</strong> ' + htmlEsc(q.rubricCriteria) + '</div>' : '') +
                '</div>'
              : '') +
            (q.code ? '<pre class="a4-code">' + htmlEsc(q.code) + '</pre>' : '') +
            (!isKey
              ? (Array.isArray(q.opts) && q.opts.length
                  ? '<ol class="a4-opts">' + q.opts.map((o, oi) => '<li><strong>' + 'ABCDEF'[oi] + ')</strong> ' + htmlEsc(o) + '</li>').join('') + '</ol>'
                  : (q.type === 'fill' || q.type === 'code_output' || q.type === 'code_fix'
                      ? '<div class="a4-ans-line">Yanıt: ________________________________________________</div>'
                      : '<div class="a4-ans-box">Yanıt Alanı:</div>'))
              : '<div class="a4-ans-key">✓ <strong>Doğru Yanıt:</strong> ' + htmlEsc(formatAnswerKeyText(q)) + (q.exp ? '<div class="a4-exp">' + htmlEsc(q.exp) + '</div>' : '') + '</div>') +
          '</article>';
        }).join('') +
      '</div>' +
    '</div>';
  }

  function printA4Document(meta, questions, mode, typeLabels) {
    const bodyHtml = buildA4PreviewHtml(meta, questions, mode, typeLabels);
    const fullDoc = '<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><title>' + htmlEsc((meta.title || 'LittleCode Sınav') + (mode === 'key' ? ' — Cevap Anahtarı' : ' — Öğrenci Kitapçığı')) + '</title><style>' +
      '@page{size:A4 portrait;margin:14mm}body{margin:0;font:11pt/1.45 "Segoe UI",Calibri,Arial,sans-serif;color:#111827;background:#fff}' +
      '.a4-sheet{width:100%}.a4-header{text-align:center;border-bottom:2px solid #1e293b;padding-bottom:8px;margin-bottom:10px}' +
      '.a4-school{font-size:12pt;font-weight:800;letter-spacing:.3px}.a4-title{font-size:11.5pt;font-weight:700;margin-top:2px}' +
      '.a4-mode-tag{display:inline-block;margin-top:5px;padding:3px 10px;border-radius:6px;font-size:9.5pt;font-weight:800;border:1px solid #cbd5e1}' +
      '.a4-mode-tag.key{background:#fee2e2;color:#991b1b;border-color:#fca5a5}.a4-mode-tag.stu{background:#eef2ff;color:#3730a3;border-color:#c7d2fe}' +
      '.a4-meta-tbl{width:100%;border-collapse:collapse;margin-bottom:12px;font-size:10pt}.a4-meta-tbl td{border:1px solid #64748b;padding:5px 8px}' +
      '.a4-key-meta{text-align:center;font-size:9.5pt;color:#334155;margin-bottom:10px}' +
      '.a4-questions{display:grid;gap:10px}.a4-q{border:1px solid #e2e8f0;border-radius:6px;padding:8px 10px;break-inside:avoid;page-break-inside:avoid}' +
      '.a4-q-head{display:flex;justify-content:space-between;font-size:10.5pt;margin-bottom:4px}.a4-q-meta{font-size:9pt;color:#475569;font-weight:700}' +
      '.a4-q-kaz{font-size:8.5pt;color:#64748b;margin-bottom:4px}.a4-q-prompt{margin:0 0 6px;white-space:pre-wrap}' +
      '.a4-code{margin:4px 0 6px;padding:7px 9px;background:#f8fafc;border:1px solid #cbd5e1;border-left:3px solid #4f46e5;border-radius:4px;font:9.5pt/1.4 Consolas,"Courier New",monospace;white-space:pre-wrap;word-break:break-word}' +
      '.a4-opts{list-style:none;padding:0;margin:4px 0 0;display:grid;grid-template-columns:1fr 1fr;gap:4px 14px;font-size:10pt}' +
      '.a4-ans-line{margin-top:8px;font-size:10pt;color:#475569}.a4-ans-box{margin-top:6px;min-height:58px;border:1px dashed #94a3b8;border-radius:4px;padding:4px 8px;font-size:9pt;color:#64748b}' +
      '.a4-ans-key{margin-top:5px;padding:5px 8px;background:#ecfdf5;border-left:3px solid #10b981;font-size:9.5pt;color:#065f46}.a4-exp{margin-top:3px;color:#334155;font-weight:400}' +
    '</style></head><body>' + bodyHtml + '</body></html>';
    const w = window.open('', '_blank', 'width=900,height=1050');
    if (w) {
      w.document.open();
      w.document.write(fullDoc);
      w.document.close();
      w.focus();
      setTimeout(() => { try { w.print(); } catch {} }, 250);
    } else {
      window.print();
    }
    return fullDoc;
  }

  window.LCSinavDocx = {
    getBookletQuestions,
    buildDocxBytes,
    buildDocxBlob,
    downloadDocx,
    buildA4PreviewHtml,
    printA4Document,
    formatAnswerKeyText
  };
})();
