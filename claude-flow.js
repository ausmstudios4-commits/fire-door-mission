/* Lifebuoy Mission — client corrections (26 Oct 2026), Claude version.
   Shared helpers used by questions 1–5:
   - LMFlow.order():    shuffles the answer options for every attempt / new game
   - LMFlow.feedback(): the small result popup (correct → explore, wrong → review first; no "Try Again")
   - LMFlow.hint():     bouncing "click here" hints that guide the trainee
   The hints are attached automatically whenever a screen is drawn (see guide()). */
(() => {
  'use strict';
  if (window.LMFlow) return;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rnd = n => { try { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; } catch (e) { return Math.floor(Math.random() * n); } };

  /* Shuffle option keys. The correct key never stays in the same position as the previous attempt. */
  function order(keys, prev, correct = 'A') {
    const prevPos = Array.isArray(prev) ? prev.indexOf(correct) : -1;
    for (let t = 0; t < 30; t++) {
      const a = keys.slice();
      for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; }
      if (a.length < 2 || a.indexOf(correct) !== prevPos) return a;
    }
    return keys.slice().reverse();
  }

  /* ---------- Result popup ---------- */
  let dlg = null;
  function closeFeedback() { if (dlg && dlg.open) { dlg.close(); setTimeout(() => guide(), 150); } }
  function feedback({ correct, title, text, action, onAction }) {
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.className = 'lf-dlg';
      dlg.setAttribute('aria-labelledby', 'lf-title');
      (document.getElementById('q1-app') || document.body).appendChild(dlg);
      dlg.addEventListener('cancel', e => { e.preventDefault(); if (dlg.__esc) dlg.__esc(); });
      dlg.addEventListener('keydown', e => e.stopPropagation());
    }
    dlg.classList.toggle('lf-ok', !!correct);
    dlg.innerHTML = `<div class="lf-card">
        <div class="lf-icon" aria-hidden="true">${correct ? '✓' : '!'}</div>
        <p class="lf-kicker">${correct ? 'Correct answer' : 'Not quite'}</p>
        <h3 id="lf-title">${esc(title)}</h3>
        <p class="lf-text">${esc(text)}</p>
        <button type="button" class="lf-btn">${esc(action)} <span aria-hidden="true">→</span></button>
        ${correct ? '<button type="button" class="lf-later">Stay on this question</button>' : '<p class="lf-note">Review first, then the question comes back with the answers in a new order.</p>'}
      </div>`;
    const act = () => { closeFeedback(); if (onAction) onAction(); };
    dlg.__esc = correct ? closeFeedback : act; // a wrong answer always goes to the review
    dlg.querySelector('.lf-btn').onclick = act;
    const later = dlg.querySelector('.lf-later'); if (later) later.onclick = closeFeedback;
    if (!dlg.open) dlg.showModal();
    setTimeout(() => { try { dlg.querySelector('.lf-btn').focus({ preventScroll: true }); } catch (e) {} }, 60);
  }

  /* ---------- "Click here" hints ---------- */
  const live = new Set(), used = new Set();
  let raf = 0;
  function removeHint(h) { live.delete(h); h.el.remove(); if (h.target && h.target.classList) { let other = false; for (const o of live) if (o.target === h.target) other = true; if (!other) h.target.classList.remove('lf-glow'); } }
  function hint(target, text, opts = {}) {
    if (!target || !target.isConnected) return null;
    const { place = 'top', delay = 0, key = null, when = null } = opts;
    if (key && used.has(key)) return null;
    for (const h of live) if (h.target === target) return h; // one hint per element
    const host = target.closest('dialog') || document.body;
    const el = document.createElement('div');
    el.className = `lf-hint lf-${place}`;
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = `<span>${esc(text)}</span><i></i>`;
    host.appendChild(el);
    const h = { el, target, place, when, key, glow: opts.glow, start: performance.now() + delay };
    live.add(h);
    target.addEventListener('click', () => { if (key) used.add(key); removeHint(h); }, { once: true });
    if (!raf) raf = requestAnimationFrame(tick);
    return h;
  }
  function visible(t) {
    if (!t.isConnected || t.disabled || t.closest('[hidden]')) return false;
    const r = t.getBoundingClientRect(); return r.width > 0 && r.height > 0;
  }
  function tick(now) {
    raf = 0;
    const vw = document.documentElement.clientWidth;
    for (const h of [...live]) {
      if (!h.target.isConnected) { removeHint(h); continue; }
      const show = now >= h.start && visible(h.target) && (!h.when || h.when());
      h.el.classList.toggle('lf-on', show);
      if (h.target.classList && h.glow !== false) h.target.classList.toggle('lf-glow', show);
      h.el.classList.toggle('lf-mini', show && now - h.start > 4500);
      if (!show) continue;
      const r = h.target.getBoundingClientRect(), w = h.el.offsetWidth, ht = h.el.offsetHeight;
      let x, y;
      if (h.place === 'bottom') { x = r.left + r.width / 2 - w / 2; y = r.bottom + 12; }
      else if (h.place === 'left') { x = r.left - w - 14; y = r.top + r.height / 2 - ht / 2; }
      else { x = r.left + r.width / 2 - w / 2; y = r.top - ht - 12; }
      if (h.place === 'left' && x < 8) { h.el.classList.replace('lf-left', 'lf-top'); h.place = 'top'; continue; }
      const cx = Math.max(8, Math.min(vw - w - 8, x));
      h.el.style.transform = `translate(${Math.round(cx)}px, ${Math.round(y)}px)`;
      h.el.style.setProperty('--lf-arrow', `${Math.round(r.left + r.width / 2 - cx)}px`);
    }
    if (live.size) raf = requestAnimationFrame(tick);
  }
  // Any "Hear Sarah" button counts as the trainee having found the voice.
  document.addEventListener('click', e => {
    if (e.target.closest && e.target.closest('.q1-sarah-replay-btn, .q1-sarah-replay, #cl-ip-listen')) {
      used.add('hear'); for (const h of [...live]) if (h.key === 'hear') removeHint(h);
    }
  }, true);

  /* ---------- Attach hints to whatever screen is showing ---------- */
  const q = () => window.questionOne;
  const quiet = () => { const qq = q(); return !qq || (!qq.playing && !(qq.narrator && qq.narrator.speaking)); };
  function guide() {
    const root = document.getElementById('q1-content'); if (!root) return;
    const app = document.getElementById('q1-app'); if (app && app.hidden) return;
    // 1. Hear Sarah (until the trainee has used it once)
    const hear = root.querySelector('.q1-sarah-replay-btn, .q1-sarah-replay');
    if (hear) hint(hear, 'Tap to hear Sarah', { key: 'hear', delay: 600, place: 'top' });
    // 2. Intro: start
    const start = root.querySelector('#q1-intro-start');
    if (start) hint(start, 'Start here', { delay: 1800 });
    // 3. Question: choose, then check
    const opts = root.querySelector('.q1-options');
    const choice = opts && opts.querySelector('[data-answer]:not([disabled])');
    if (choice && !opts.querySelector('[aria-checked="true"]')) {
      hint(opts, 'Pick one answer', { delay: 1400, glow: false });
      const submit = root.querySelector('#q1-submit, #q2-submit, #mission-submit');
      opts.addEventListener('click', ev => {
        if (ev.target.closest('[data-answer]') && submit && submit.isConnected) setTimeout(() => hint(submit, 'Check your answer', { place: 'top' }), 80);
      }, { once: true });
    }
    // 4. After answering: the next action
    const after = root.querySelector('#q1-submit, #q2-submit, #mission-submit');
    if (after && app && app.classList.contains('q1-answered') && !after.disabled) hint(after, 'Continue', { delay: 900 });
    // 5. Lessons: next step (once Sarah has finished and the walkthrough is not playing)
    const next = root.querySelector('#q1-next, #q2-next, #mission-next');
    if (next) hint(next, 'Next', { delay: 1200, when: quiet });
    // 6. Inspection checklist: the point to open next
    const point = root.querySelector('[data-check][aria-pressed="false"]:not([disabled])');
    if (point) hint(point, 'Inspect this point', { delay: 900, place: 'top', when: quiet });
  }
  let pending = 0;
  function watch() {
    const root = document.getElementById('q1-content');
    if (!root) { setTimeout(watch, 300); return; }
    new MutationObserver(() => { clearTimeout(pending); pending = setTimeout(guide, 120); }).observe(root, { childList: true });
    guide();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch, { once: true }); else watch();

  function clear(scope) { for (const h of [...live]) if (!scope || scope.contains(h.el)) removeHint(h); }
  window.LMFlow = { order, feedback, closeFeedback, hint, guide, clear };
})();
