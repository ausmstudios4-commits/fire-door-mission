/* Fire Door Mission: inspection point popups (Mission 4).
   Clicking one of the 6 fire door inspection points opens a guide: on-board photos, what to inspect,
   Sarah narration, Mark as checked, and Previous / Next. Points open in order. */
(() => {
  'use strict';
  const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const IMG = n => `assets/img/${n}.webp`;
  const P = window.FD_INSPECTION || [];
  const N = P.length;

  let dlg = null, idx = 0, img = 0, mode = 'photo', viewer = null, returnFocus = null;
  const m = () => window.missionFive, q = () => window.questionOne;

  /* Points are inspected in order: the first unchecked point is the only new one that can be opened. */
  const firstOpen = () => { const mf = m(); if (!mf) return 0; for (let k = 0; k < N; k++) if (!mf.reviewed.has(k)) return k; return N; };
  const canOpen = k => k <= firstOpen();
  function lockPage() {
    const mf = m(); if (!mf) return;
    document.querySelectorAll('#q1-app [data-check]').forEach(b => {
      const k = Number(b.dataset.check), on = mf.reviewed.has(k), locked = !canOpen(k);
      b.setAttribute('aria-pressed', String(on));
      b.classList.toggle('lf-locked', locked); b.disabled = locked;
      b.title = locked ? 'Inspect the earlier points first' : 'Open the inspection guide';
      const n = b.querySelector('.mission-check-number'); if (n) n.textContent = on ? '✓' : locked ? '🔒' : String(k + 1).padStart(2, '0');
    });
  }
  function syncPage(i) {
    const mf = m(); if (!mf) return;
    lockPage();
    const c = document.getElementById('mission-check-count'); if (c) c.textContent = `${mf.reviewed.size} / ${N} inspection points reviewed`;
    try { mf.updateFinish(); } catch (e) {}
  }

  function disposeViewer() { viewer = null; if (window.FireDoor3D) window.FireDoor3D.dispose(); }
  function render(speak) {
    const p = P[idx], mf = m(), done = !!(mf && mf.reviewed.has(idx));
    const hasImg = p.imgs.length > 0;
    img = Math.min(img, Math.max(0, p.imgs.length - 1));
    dlg.querySelector('.cl-ip-num').textContent = `Inspection point ${String(idx + 1).padStart(2, '0')} / ${String(N).padStart(2, '0')}`;
    dlg.querySelector('#cl-ip-title').textContent = p.t;
    dlg.querySelector('.cl-ip-req').textContent = p.req;
    dlg.querySelector('.cl-ip-guide').textContent = p.guide;
    const modes = dlg.querySelector('.cl-ip-modes');
    modes.hidden = false;
    modes.innerHTML = `<button type="button" data-mode="photo" aria-pressed="${mode === 'photo'}">Inspection guide</button>${window.FireDoor3D ? `<button type="button" data-mode="3d" aria-pressed="${mode === '3d'}">View on 3D fire door</button>` : ''}`;
    const stage = dlg.querySelector('.cl-ip-stage');
    if (mode === '3d' && window.FireDoor3D) { window.FireDoor3D.mount(stage, idx); }
    else {
      if (window.FireDoor3D) window.FireDoor3D.dispose();
      stage.innerHTML = `<button type="button" class="cl-ip-photo" aria-label="Enlarge inspection guide image"><img src="${IMG(p.imgs[img])}" alt="Inspection guide for ${esc(p.t)}${img === 0 ? ': correct condition compared with a defect' : ''}"/><span class="cl-ip-zoom" aria-hidden="true">⤢ Enlarge</span></button>${p.imgs.length > 1 ? `<div class="cl-ip-thumbs">${p.imgs.map((n, k) => `<button type="button" data-img="${k}" aria-pressed="${k === img}" aria-label="${k === 0 ? 'Correct vs defect' : 'On-board photo'}"><img src="${IMG(n)}" alt=""/></button>`).join('')}</div>` : ''}`;
    }
    dlg.querySelector('.cl-ip-note').hidden = true;
    const mark = dlg.querySelector('#cl-ip-mark');
    mark.setAttribute('aria-pressed', String(done));
    mark.innerHTML = done ? '✓ Checked' : '✓ Mark as checked';
    mark.disabled = done;
    const nextBtn = dlg.querySelector('#cl-ip-next');
    nextBtn.innerHTML = idx === N - 1 ? 'Finish' : 'Next point →';
    nextBtn.disabled = !done;
    const instr = dlg.querySelector('.cl-ip-instr');
    instr.classList.toggle('done', done);
    instr.innerHTML = done ? (idx === N - 1 ? 'All points in order checked. Press <b>Finish</b>.' : 'Point checked. Press <b>Next point →</b> to continue.') : 'Look at this point carefully, then press <b>✓ Mark as checked</b>. The next point unlocks after that.';
    dlg.querySelector('.cl-ip-dots').innerHTML = P.map((_, k) => `<button type="button" data-go="${k}" class="${mf && mf.reviewed.has(k) ? 'done' : ''}" aria-current="${k === idx}" ${canOpen(k) ? '' : 'disabled'} aria-label="Point ${k + 1}: ${esc(P[k].t)}${mf && mf.reviewed.has(k) ? ', checked' : canOpen(k) ? '' : ', locked'}"></button>`).join('');
    const count = dlg.querySelector('.cl-ip-count'); if (count && mf) count.textContent = `${mf.reviewed.size} / ${N} checked`;
    if (!dlg.contains(document.activeElement)) dlg.focus({ preventScroll: true });
    if (speak && q()) { try { q().pause(); q().speak(`${p.t}. ${p.guide}`); } catch (e) {} }
  }

  function build() {
    dlg = document.createElement('dialog');
    dlg.className = 'cl-ip-dialog'; dlg.tabIndex = -1; dlg.setAttribute('aria-labelledby', 'cl-ip-title');
    dlg.innerHTML = `<div class="cl-ip-head"><div><span class="cl-ip-num"></span><h2 id="cl-ip-title"></h2></div><span class="cl-ip-count"></span><button type="button" class="cl-ip-close" aria-label="Close inspection guide">Close ×</button></div>
      <div class="cl-ip-body">
        <div class="cl-ip-visual"><div class="cl-ip-modes" role="group" aria-label="View"></div><div class="cl-ip-stage"></div><p class="cl-ip-note" hidden>Guide image for this point to be added. </p></div>
        <div class="cl-ip-copy"><p class="cl-ip-label">Checklist requirement</p><p class="cl-ip-req"></p><p class="cl-ip-label">What to inspect</p><p class="cl-ip-guide"></p>
          <button type="button" class="cl-ip-listen" id="cl-ip-listen">▶ Hear Sarah</button>
          <p class="cl-ip-disclaimer">Training visual · verify against the ship’s fire control plan, maker’s instructions and procedures.</p></div>
      </div>
      <p class="cl-ip-instr" role="status"></p>
      <div class="cl-ip-foot"><button type="button" class="cl-ip-prev" id="cl-ip-prev">← Previous</button><div class="cl-ip-dots" aria-label="Inspection points"></div><button type="button" class="cl-ip-mark" id="cl-ip-mark" aria-pressed="false">Mark as checked</button><button type="button" class="cl-ip-next" id="cl-ip-next">Next point →</button></div>
      <div class="cl-ip-lightbox" hidden><img alt=""/><button type="button" class="cl-ip-lightbox-close" aria-label="Close enlarged image">Close ×</button></div>`;
    (document.getElementById('q1-app') || document.body).appendChild(dlg);
    const go = (i, speak = true) => { if (i < 0 || i > N - 1 || !canOpen(i)) return; idx = i; img = 0; mode = 'photo'; render(speak); };
    dlg.addEventListener('click', e => {
      const t = e.target.closest('button');
      if (e.target === dlg) { const r = dlg.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close(); return; }
      if (!t) return;
      if (t.classList.contains('cl-ip-close')) close();
      else if (t.id === 'cl-ip-prev') go(idx - 1);
      else if (t.id === 'cl-ip-next') { if (t.disabled) return; if (idx === N - 1) close(); else go(idx + 1); }
      else if (t.id === 'cl-ip-mark') {
        const mf = m(); if (!mf || mf.reviewed.has(idx)) return; // once checked it stays checked
        mf.reviewed.add(idx);
        syncPage(idx); render(false);
        dlg.querySelector('#cl-ip-next').focus({ preventScroll: true });
      }
      else if (t.dataset.go !== undefined) go(Number(t.dataset.go));
      else if (t.dataset.mode) { mode = t.dataset.mode; render(false); }
      else if (t.dataset.img !== undefined) { img = Number(t.dataset.img); render(false); }
      else if (t.classList.contains('cl-ip-photo')) { const lb = dlg.querySelector('.cl-ip-lightbox'); lb.querySelector('img').src = IMG(P[idx].imgs[img]); lb.querySelector('img').alt = `Enlarged inspection guide for ${P[idx].t}`; lb.hidden = false; lb.querySelector('button').focus(); }
      else if (t.classList.contains('cl-ip-lightbox-close')) { dlg.querySelector('.cl-ip-lightbox').hidden = true; dlg.querySelector('.cl-ip-photo')?.focus(); }
      else if (t.id === 'cl-ip-listen') { const qq = q(); if (qq) { qq.muted = false; qq.updateSound && qq.updateSound(); qq.speak(`${P[idx].t}. ${P[idx].guide}`); } }
    });
    dlg.addEventListener('keydown', e => {
      e.stopPropagation();
      const lb = dlg.querySelector('.cl-ip-lightbox');
      if (e.key === 'Escape' && !lb.hidden) { e.preventDefault(); lb.hidden = true; setTimeout(() => dlg.querySelector('.cl-ip-photo')?.focus(), 0); return; }
      if (e.key === 'ArrowRight') { e.preventDefault(); if (m() && m().reviewed.has(idx)) go(idx + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(idx - 1); }
    });
    dlg.addEventListener('cancel', e => { if (!dlg.querySelector('.cl-ip-lightbox').hidden) { e.preventDefault(); dlg.querySelector('.cl-ip-lightbox').hidden = true; setTimeout(() => dlg.querySelector('.cl-ip-photo')?.focus(), 0); } });
    dlg.addEventListener('close', () => { disposeViewer(); if (window.LMFlow) { window.LMFlow.clear(dlg); setTimeout(() => window.LMFlow.guide(), 200); } try { q() && q().pause(); } catch (e) {} if (returnFocus && returnFocus.isConnected) returnFocus.focus({ preventScroll: true }); });
  }

  function open(i) {
    if (!canOpen(i)) return;
    if (!dlg) build();
    returnFocus = document.activeElement;
    idx = i; img = 0; mode = 'photo';
    dlg.querySelector('.cl-ip-lightbox').hidden = true;
    if (!dlg.open) dlg.showModal();
    render(true);
    dlg.querySelector('.cl-ip-close').focus({ preventScroll: true });
  }
  function close() { if (dlg && dlg.open) dlg.close(); }

  function install() {
    const mf = m(); if (!mf || mf.__clIp) return; mf.__clIp = true;
    const orig = mf.showLesson.bind(mf);
    mf.showLesson = function (...a) {
      const r = orig(...a);
      const list = document.querySelectorAll('#q1-app [data-check]');
      if (list.length) {
        list.forEach(b => { b.onclick = () => open(Number(b.dataset.check)); b.setAttribute('aria-haspopup', 'dialog'); });
        lockPage();
        document.querySelectorAll('#q1-app .mission-checklist').forEach(c => {
          if (c.previousElementSibling && c.previousElementSibling.classList.contains('cl-ip-hint')) return;
          const h = document.createElement('p'); h.className = 'cl-ip-hint'; h.innerHTML = '<span aria-hidden="true">👆</span> Inspect the points in order: open each one, look at the guide, then press <b>✓ Mark as checked</b>. The next point unlocks after that.';
          c.before(h);
        });
      }
      return r;
    };
  }
  window.InspectionPopup = { open, close, firstOpen };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install, { once: true }); else install();
})();
