/* LittleCode v4.1 — Tüm Stüdyolar İçin Ortak Proje Yönetimi, Otomatik Kayıt, Geri Al/Yinele ve Dışa Aktarma */
(function () {
  'use strict';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function clone(v) { return JSON.parse(JSON.stringify(v)); }

  function create(studioKey, initialState) {
    const storeKey = 'littlecode-studio-v41::' + studioKey;
    const savedKey = 'littlecode-studio-saved-v41::' + studioKey;
    let state = clone(initialState);
    try {
      const raw = JSON.parse(localStorage.getItem(storeKey) || 'null');
      if (raw && typeof raw === 'object') state = raw;
    } catch {}

    let undoStack = [];
    let redoStack = [];
    let savedList = [];
    try {
      const sl = JSON.parse(localStorage.getItem(savedKey) || '[]');
      if (Array.isArray(sl)) savedList = sl;
    } catch {}

    function persist() {
      try { localStorage.setItem(storeKey, JSON.stringify(state)); } catch {}
    }
    function persistList() {
      try { localStorage.setItem(savedKey, JSON.stringify(savedList.slice(0, 12))); } catch {}
    }

    function commit(mutator) {
      undoStack.push(clone(state));
      if (undoStack.length > 40) undoStack.shift();
      redoStack = [];
      mutator(state);
      persist();
      return state;
    }

    function undo() {
      if (!undoStack.length) return false;
      redoStack.push(clone(state));
      state = undoStack.pop();
      persist();
      return true;
    }

    function redo() {
      if (!redoStack.length) return false;
      undoStack.push(clone(state));
      state = redoStack.pop();
      persist();
      return true;
    }

    function reset() {
      undoStack.push(clone(state));
      redoStack = [];
      state = clone(initialState);
      persist();
      return state;
    }

    function saveNamed(name) {
      const label = String(name || '').trim() || (studioKey + ' — ' + new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }));
      savedList.unshift({ id: 'p-' + Date.now(), name: label, date: new Date().toLocaleString('tr-TR'), data: clone(state) });
      savedList = savedList.slice(0, 12);
      persistList();
      return label;
    }

    function loadNamed(id) {
      const found = savedList.find(x => x.id === id);
      if (!found) return false;
      undoStack.push(clone(state));
      redoStack = [];
      state = clone(found.data);
      persist();
      return true;
    }

    function exportJson(filename) {
      const blob = new Blob([JSON.stringify({ studio: studioKey, version: '4.1', exportedAt: new Date().toISOString(), state }, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = filename || ('littlecode-' + studioKey + '.json');
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    }

    function importJsonText(text) {
      const parsed = JSON.parse(text);
      const next = parsed && parsed.state && typeof parsed.state === 'object' ? parsed.state : parsed;
      if (!next || typeof next !== 'object') throw new Error('Geçersiz stüdyo proje dosyası.');
      undoStack.push(clone(state));
      redoStack = [];
      state = next;
      persist();
      return true;
    }

    function renderBarHtml() {
      const opts = savedList.map(x => '<option value="' + esc(x.id) + '">' + esc(x.name) + '</option>').join('');
      return '<div class="v41-proj-bar" style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;padding:8px 10px;border-radius:10px;background:var(--surface-2);border:1px solid var(--line);margin-bottom:10px;font-size:12px">' +
        '<button type="button" class="secondary sm" data-v41-act="undo"' + (undoStack.length ? '' : ' disabled') + ' title="Geri Al (Ctrl+Z)">↶ Geri Al</button>' +
        '<button type="button" class="secondary sm" data-v41-act="redo"' + (redoStack.length ? '' : ' disabled') + ' title="Yinele (Ctrl+Y)">↷ Yinele</button>' +
        '<button type="button" class="secondary sm" data-v41-act="save" title="Projeyi tarayıcıya kaydet">💾 Kaydet</button>' +
        (savedList.length ? '<select data-v41-reopen aria-label="Kayıtlı proje aç" style="padding:4px 8px;border-radius:8px;border:1px solid var(--line);font-size:12px;max-width:170px"><option value="">📂 Yeniden Aç (' + savedList.length + ')</option>' + opts + '</select>' : '') +
        '<button type="button" class="secondary sm" data-v41-act="exportJson" title="JSON proje indir">↓ JSON</button>' +
        '<button type="button" class="secondary sm" data-v41-act="importJson" title="JSON proje yükle">↑ Yükle</button>' +
        '<button type="button" class="secondary sm" data-v41-act="reset" title="Varsayılan duruma sıfırla">↺ Sıfırla</button>' +
        '<span class="muted" style="margin-left:auto" data-v41-status>● Otomatik kaydedildi</span>' +
        '<input type="file" accept=".json" data-v41-file hidden>' +
      '</div>';
    }

    function bindBar(container, onRedraw) {
      if (!container) return;
      const setStatus = txt => { const s = container.querySelector('[data-v41-status]'); if (s) s.textContent = txt; };
      container.querySelector('[data-v41-act="undo"]')?.addEventListener('click', () => { if (undo()) onRedraw(); });
      container.querySelector('[data-v41-act="redo"]')?.addEventListener('click', () => { if (redo()) onRedraw(); });
      container.querySelector('[data-v41-act="save"]')?.addEventListener('click', () => {
        const lbl = saveNamed();
        onRedraw();
        setStatus('✓ Kaydedildi: ' + lbl);
      });
      container.querySelector('[data-v41-act="exportJson"]')?.addEventListener('click', () => { exportJson(); setStatus('↓ JSON indirildi'); });
      container.querySelector('[data-v41-act="reset"]')?.addEventListener('click', () => { reset(); onRedraw(); });
      const reopen = container.querySelector('[data-v41-reopen]');
      if (reopen) reopen.onchange = () => { if (reopen.value && loadNamed(reopen.value)) onRedraw(); };
      const fin = container.querySelector('[data-v41-file]');
      container.querySelector('[data-v41-act="importJson"]')?.addEventListener('click', () => fin?.click());
      if (fin) fin.onchange = async e => {
        const f = e.target.files?.[0];
        if (!f) return;
        try { importJsonText(await f.text()); onRedraw(); setStatus('✓ Proje yüklendi'); }
        catch (err) { setStatus('⚠ ' + err.message); }
        e.target.value = '';
      };
    }

    return {
      get: () => state,
      commit,
      undo,
      redo,
      reset,
      saveNamed,
      loadNamed,
      exportJson,
      importJsonText,
      canUndo: () => undoStack.length > 0,
      canRedo: () => redoStack.length > 0,
      savedCount: () => savedList.length,
      renderBarHtml,
      bindBar
    };
  }

  window.LCStudioStore = { create };
})();
