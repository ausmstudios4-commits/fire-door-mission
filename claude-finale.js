/* Fire Door Mission – celebratory "Mission Complete" finale.
   Replaces the completion screen's presentation; uses the mission's own score, review state, narration and buttons.
   If anything is missing, the game's original completion screen is used instead. */
(() => {
  'use strict';
  const reduced = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const C = 120, R = 74, W = 42;
  const pt = (r, a) => { const t = (a - 90) * Math.PI / 180; return [(C + r * Math.cos(t)).toFixed(2), (C + r * Math.sin(t)).toFixed(2)]; };
  const arc = (r, a0, a1) => { const [x0, y0] = pt(r, a0), [x1, y1] = pt(r, a1); return `M${x0} ${y0}A${r} ${r} 0 0 1 ${x1} ${y1}`; };
  const fly = [[0, -90], [90, 0], [0, 90], [-90, 0]];
  const ring = `<svg class="cf-ring-svg" viewBox="0 0 240 240" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="cf-or" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffa45c"/><stop offset=".55" stop-color="#f26a1c"/><stop offset="1" stop-color="#c24a0f"/></linearGradient>
      <linearGradient id="cf-shade" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>
    </defs>
    <circle class="cf-track" cx="${C}" cy="${C}" r="112" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="2"/>
    <circle class="cf-progress" cx="${C}" cy="${C}" r="112" fill="none" stroke="#ffb27a" stroke-width="3" stroke-linecap="round" pathLength="100" transform="rotate(-90 ${C} ${C})"/>
    <g class="cf-spin">
      <circle cx="${C}" cy="${C}" r="100" fill="none" stroke="#ece4d4" stroke-width="4" stroke-dasharray="6 3"/>
      ${[0, 1, 2, 3].map(i => { const a = i * 90 - 35; return `<g class="cf-seg" style="--dx:${fly[i][0]}px;--dy:${fly[i][1]}px;--i:${i}"><path d="${arc(R, a + 2, a + 88)}" stroke="url(#cf-or)" stroke-width="${W}" fill="none"/></g>`; }).join('')}
    </g>
    <circle cx="${C}" cy="${C}" r="${R}" fill="none" stroke="url(#cf-shade)" stroke-width="${W}"/>
    <circle cx="${C}" cy="${C}" r="${R - W / 2 - 1}" fill="#0b2a40"/>
  </svg>`;

  const STEPS = [
    ['Purpose', 'Five purposes', 'M12 3c2 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2-7 2 2 3 3 4 1z'],
    ['Types', 'Class A · B · C', 'M6 3h12v18H6zM10 7h4v5h-4zM15 14h1'],
    ['Holders', 'Magnetic release', 'M7 4v7a5 5 0 0 0 10 0V4M7 8h3M14 8h3'],
    ['Inspect', '6-point check', 'M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14zM16 16l4 4'],
    ['Final', '4 doors', 'M5 12l4 4 10-10']
  ];
  const PTS = [15, 15, 15, 15, 40];

  function confetti(n) {
    const colors = ['#ff9b55', '#f26a1c', '#ffffff', '#ffd2ad', '#7fc4da', '#ffb27a'];
    let h = '';
    for (let i = 0; i < n; i++) {
      const c = colors[i % colors.length], shape = i % 3 === 0 ? 'cf-c-round' : i % 3 === 1 ? 'cf-c-strip' : '';
      h += `<i class="${shape}" style="--x:${(i * 41 + 7) % 100}%;--c:${c};--d:${((i * 0.071) % 1.1).toFixed(2)}s;--dur:${(2.6 + (i % 5) * .35).toFixed(2)}s;--drift:${((i % 2 ? 1 : -1) * (20 + (i * 13) % 90))}px;--spin:${(360 + i * 53) % 900}deg"></i>`;
    }
    return h;
  }

  let raf = 0;
  function countUp(node, to) {
    cancelAnimationFrame(raf);
    if (!node) return;
    if (reduced()) { node.textContent = to; return; }
    let t0 = null; node.textContent = '0';
    const step = t => {
      if (!node.isConnected) return;
      if (t0 === null) t0 = t;
      const k = Math.max(0, Math.min(1, (t - t0) / 1700));
      node.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(t => { t0 = t + 650; raf = requestAnimationFrame(step); }); // wait for ring assembly
  }

  function install() {
    const m = window.missionFive;
    if (!m || typeof m.showCompletion !== 'function' || m.__cfInstalled) return;
    const original = m.showCompletion.bind(m);
    m.__cfInstalled = true;

    m.showCompletion = function () {
      try {
        const N = (window.FD_INSPECTION || []).length || 6;
        if (!this.completed().every(Boolean) || this.reviewed.size < N) { this.showMenu(); return; }
        this.enter('mission-complete');
        const score = this.score(), reviewed = this.reviewed.size, full = reviewed >= N, pass = score >= 80;
        const speech = typeof this.completionSpeech === 'function' ? this.completionSpeech() : `Congratulations, Officer! You earned ${score} out of 100 points. Keep it closed. Keep it maintained. Keep your ship safe!`;
        this.game.score = score; this.game.updateScoreDisplay();
        const set = (id, v) => { const el = this.$(id); if (el) el.textContent = v; };
        set('q1-title', 'Mission Complete!'); set('q1-subtitle', pass ? 'Five missions completed. Training passed.' : 'Five missions completed. 80 points are needed to pass.');
        set('q1-eyebrow', 'Fire door readiness · Mission debrief'); set('q1-progress-text', '5 / 5 Completed');
        set('q1-rule-tag', `${score} / 100 POINTS`); set('q1-footer-back', '← Mission Overview');
        const bar = this.$('q1-progress-bar'); if (bar) bar.querySelectorAll('span').forEach(el => el.classList.add('active'));
        const stars = score >= 100 ? 3 : pass ? 2 : 1;
        const rank = score >= 100 ? 'Ready for Duty' : pass ? 'Passed' : 'Keep Training';

        this.$('q1-content').innerHTML = `
        <section class="cf-hero${reduced() ? ' cf-still' : ''}" id="cf-hero" aria-labelledby="cf-title">
          <div class="cf-rays" aria-hidden="true"></div>
          <div class="cf-bubbles" aria-hidden="true">${Array.from({ length: 14 }, (_, i) => `<i style="--x:${(i * 23 + 5) % 100}%;--s:${6 + (i * 7) % 22}px;--dur:${6 + i % 5}s;--d:${-(i * .7).toFixed(1)}s"></i>`).join('')}</div>
          <div class="cf-confetti" aria-hidden="true">${confetti(46)}</div>
          <div class="cf-grid">
            <div class="cf-medal" role="img" aria-label="${score} out of 100 mission points earned">
              <div class="cf-burst" aria-hidden="true"></div>
              ${ring}
              <div class="cf-score" aria-hidden="true"><span>POINTS</span><strong id="cf-count">${score}</strong><small>OUT OF 100</small></div>
              <div class="cf-stamp" aria-hidden="true">${pass ? 'TRAINING<br>PASSED' : 'MISSION<br>COMPLETE'}</div>
            </div>
            <div class="cf-copy">
              <p class="cf-eyebrow"><span aria-hidden="true">✓</span>All five missions complete</p>
              <h2 id="cf-title"><span class="cf-mask"><span>Congratulations,</span></span><span class="cf-mask"><span class="cf-accent">Officer!</span></span></h2>
              <p class="cf-msg">You earned <strong>${score} mission points</strong> and completed every Fire Door Mission challenge — from the five purposes to the final inspection.${pass ? '' : ' You need 80 points to pass: play again to improve your score.'}</p>
              <div class="cf-rank" aria-label="Rank: ${rank}, ${stars} of 3 stars">
                <span class="cf-stars" aria-hidden="true">${[0, 1, 2].map(i => `<i class="${i < stars ? 'on' : ''}" style="--s:${i}">★</i>`).join('')}</span>
                <span><small>Readiness rank</small><b>${rank}</b></span>
              </div>
              <div class="cf-hero-actions">
                <button type="button" class="cf-overview" id="cf-overview">Mission Overview <span aria-hidden="true">→</span></button>
                <button type="button" class="cf-again" id="cf-again">Play Again <span aria-hidden="true">↻</span></button>
              </div>
            </div>
          </div>
          <ol class="cf-steps" aria-label="Points earned by challenge">
            ${STEPS.map(([name, sub, d], i) => `<li style="--i:${i}"><span class="cf-badge" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="${d}"/></svg><em>✓</em></span><span class="cf-step-text"><b>0${i + 1} · ${name}</b><small>${sub}</small></span><span class="cf-pts">+${i < 4 ? this.states[i].points : this.finalStates.reduce((a, s) => a + s.points, 0)}<small>/${PTS[i]}</small></span></li>`).join('')}
          </ol>
        </section>
        <div class="q1-layout q1-learning-layout cf-debrief">
          <section class="q1-panel">
            <div class="q1-eyebrow">Your mission debrief</div>
            <h2>Keep it closed.<br>Keep it maintained.</h2>
            <ol class="cf-rules">${['Install the correct type of fire door.', 'Keep fire-resistant seals intact.', 'Make sure closers and latches work.', 'Check magnetic holders release as designed.', 'Never wedge or tie a door open.', 'Report and rectify defects promptly.'].map((s, i) => `<li><span>0${i + 1}</span>${s}</li>`).join('')}</ol>
            <div class="cf-review ${full ? 'done' : ''}"><span aria-hidden="true">${full ? '✓' : '↗'}</span><div><strong>${full ? 'Inspection review complete' : 'Finish your inspection review'}</strong><p>${reviewed} / ${N} inspection points reviewed${full ? ' · all learning items covered.' : ' · you can return to the checklist anytime.'}</p></div>${full ? '' : '<button type="button" class="q1-quiet" id="victory-review">Finish Review →</button>'}</div>
            <p class="cf-quote">“A fire door may look like just another door. In an emergency, it is the barrier that stops a small fire becoming a disaster.”</p>
            <div class="mission-menu-actions"><button class="q1-primary" id="mission-restart">Play Again ↻</button><button class="q1-quiet" id="mission-overview">Mission Overview →</button><button class="q1-quiet" id="cf-replay">Replay Celebration ✦</button></div>
          </section>
          ${this.q2.guide('thumbsup', speech)}
        </div>`;

        this.$('mission-restart').onclick = () => this.restart();
        this.$('mission-overview').onclick = () => this.showMenu();
        this.$('cf-overview').onclick = () => this.showMenu();
        this.$('cf-again').onclick = () => this.restart();
        this.$('cf-replay').onclick = () => {
          const hero = this.$('cf-hero'); if (!hero) return;
          const clone = hero.cloneNode(true); hero.replaceWith(clone); countUp(clone.querySelector('#cf-count'), score);
        };
        if (!full) this.$('victory-review').onclick = () => { this.index = 3; this.showLesson(this.module.steps.length - 1); };
        this.bindListen();
        this.$('q1-title').focus({ preventScroll: true });
        countUp(this.$('cf-count'), score);
        this.q.speak(speech);
      } catch (err) {
        console.warn('Finale fallback:', err);
        original();
      }
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install, { once: true });
  else install();
})();
