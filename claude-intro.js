/* Fire Door Mission – cinematic opening (fire door emblem, "through the door" concept).
   Self-contained: local SVG/CSS + synthesized Web Audio (off until the user enables it).
   Exposes window.MissionOpening = { open, close } so the game's "Replay Opening" button keeps working.
   Never touches game state, scoring, hash routing or any LMS/SCORM code. */
(() => {
  'use strict';
  if (window.__lmIntroLoaded) return;
  window.__lmIntroLoaded = true;

  const mq = q => (window.matchMedia ? window.matchMedia(q).matches : false);
  const reducedMotion = () => mq('(prefers-reduced-motion: reduce)');
  const lowPower = () => (navigator.hardwareConcurrency || 8) <= 2 || (navigator.deviceMemory || 8) <= 2 || !!(navigator.connection && navigator.connection.saveData);

  /* ---------- Artwork ---------- */
  const C = 150; // emblem centre in a 300×300 viewBox
  const R = 93, W = 54;
  const flamePath = 'M0 0c-30-12-36-48-14-74 2 18 14 24 16 10 4-28 22-36 26-62 22 36 30 70 8 100-8 16-22 28-36 26z';
  const segments = [
    // 0 · badge disc
    `<g class="lm-seg" style="--dx:0px;--dy:-130px;--i:0"><circle cx="150" cy="150" r="118" fill="url(#lm-disc)"/><circle cx="150" cy="150" r="118" fill="none" stroke="url(#lm-red)" stroke-width="10"/></g>`,
    // 1 · steel door frame
    `<g class="lm-seg" style="--dx:130px;--dy:0px;--i:1"><path d="M96 252V62h108v190" fill="none" stroke="#7a3418" stroke-width="13" stroke-linejoin="round"/><path d="M90 254h120" stroke="#5a2410" stroke-width="7" stroke-linecap="round"/></g>`,
    // 2 · door leaf with vision panel, handle, closer and rating plate
    `<g class="lm-seg" style="--dx:0px;--dy:130px;--i:2"><rect x="104" y="69" width="92" height="181" rx="3" fill="url(#lm-steel)" stroke="#9aa3ab" stroke-width="2"/><rect x="132" y="88" width="36" height="46" rx="3" fill="#2c4a5e" stroke="#c9ced3" stroke-width="3"/><path d="M137 128l26-34" stroke="#fff" stroke-opacity=".35" stroke-width="4"/><rect x="176" y="158" width="9" height="26" rx="4" fill="#5c6670"/><rect x="108" y="58" width="56" height="9" rx="3" fill="#9aa3ab"/><rect x="124" y="204" width="52" height="24" rx="3" fill="#fff" stroke="#c24a0f" stroke-width="2.5"/><text x="150" y="222" text-anchor="middle" font-family="Chakra Petch, Inter, Arial, sans-serif" font-weight="700" font-size="16" fill="#c24a0f">A-60</text></g>`,
    // 3 · flame badge
    `<g class="lm-seg" style="--dx:-130px;--dy:0px;--i:3"><circle cx="214" cy="214" r="40" fill="#fff4ea" stroke="url(#lm-red)" stroke-width="8"/><g transform="translate(210 246) scale(.62)"><path d="${flamePath}" fill="#f26a1c"/><path d="M4 -2c-14-8-14-28-2-40 2 10 10 10 11 2 4-12 10-18 12-28 10 20 12 40-2 56-5 8-11 11-19 10z" fill="#ffc94a"/></g></g>`
  ].join('');
  const ticks = Array.from({ length: 24 }, (_, i) => `<rect x="${C - 2}" y="${C - 141}" width="4" height="${i % 6 === 0 ? 14 : 8}" rx="2" transform="rotate(${i * 15} ${C} ${C})"/>`).join('');
  const ringSVG = `<svg class="lm-ring-svg" viewBox="0 0 300 300" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="lm-red" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffa45c"/><stop offset=".55" stop-color="#f26a1c"/><stop offset="1" stop-color="#c24a0f"/></linearGradient>
      <radialGradient id="lm-disc" cx=".45" cy=".35" r=".75"><stop offset="0" stop-color="#3b2a22"/><stop offset="1" stop-color="#140c08"/></radialGradient>
      <linearGradient id="lm-steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6f3ee"/><stop offset=".6" stop-color="#ddd6cb"/><stop offset="1" stop-color="#b9b2a7"/></linearGradient>
    </defs>
    <g class="lm-spin">
      <circle class="lm-rope" cx="150" cy="150" r="134" fill="none" stroke="#ffe0c4" stroke-width="3" stroke-dasharray="10 6"/>
      <g class="lm-seizing" fill="#ffe0c4">${ticks}</g>
    </g>
    ${segments}
  </svg>`;
  window.FD_EMBLEM = ringSVG.replace('class="lm-ring-svg"', 'class="fd-emblem"');
  const anchor = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="12" cy="5" r="3"/><line x1="12" y1="8" x2="12" y2="21"/><path d="M5 12H19"/><path d="M5 12C5 17 8 21 12 21C16 21 19 17 19 12"/></svg>`;
  const watermark = `<svg viewBox="0 0 300 300" aria-hidden="true" focusable="false"><circle cx="150" cy="150" r="128" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 4"/><path d="M96 252V62h108v190" fill="none" stroke="currentColor" stroke-width="16"/><rect x="110" y="75" width="80" height="170" fill="none" stroke="currentColor" stroke-width="8"/><circle cx="150" cy="150" r="${R + 20}" fill="none" stroke="currentColor" stroke-width="10"/></svg>`;

  const chapters = ['Importance', 'Types', 'Holders', 'Inspect', 'Final'];
  const markup = `
  <div class="lm-stage">
    <div class="lm-seed" aria-hidden="true"></div>
    <div class="lm-red" aria-hidden="true">
      <div class="lm-rays"></div>
      <div class="lm-ripples"><i></i><i></i><i></i><i></i></div>
      <div class="lm-shapes lm-depth" style="--depth:18"><i class="s1"></i><i class="s2"></i><i class="s3"></i><i class="s4"></i><i class="s5"></i><i class="s6"></i></div>
      <div class="lm-bubbles lm-depth" style="--depth:30"></div>
      <div class="lm-ring-wrap lm-depth" style="--depth:8">
        <div class="lm-ring">${ringSVG}</div>
        <div class="lm-brand">
          <span class="lm-brand-mark">${anchor}</span>
          <span class="lm-brand-text"><b>MARITIME SAFETY TRAINING</b><small>Safer Seas · Brighter Tomorrows</small></span>
        </div>
      </div>
    </div>
    <div class="lm-sweeps" aria-hidden="true"><i class="w"></i><i class="r"></i><i class="w2"></i></div>
    <section class="lm-title-layer">
      <div class="lm-watermark" aria-hidden="true">${watermark}</div>
      <div class="lm-water" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="lm-title-inner">
        <p class="lm-kicker"><span></span>Interactive maritime safety training<span></span></p>
        <h1 id="lm-title"><span class="lm-mask"><span class="lm-line l1">FIRE DOOR</span></span><span class="lm-mask"><span class="lm-line l2">MISSION</span></span></h1>
        <p class="lm-sub" id="lm-sub"><span class="lm-rule"></span><span class="lm-sub-text">THE FIRE SAFETY CHALLENGE</span><span class="lm-rule"></span></p>
        <ol class="lm-chapters" aria-label="Five challenges">${chapters.map((c, i) => `<li style="--n:${i}"><b>0${i + 1}</b>${c}</li>`).join('')}</ol>
        <div class="lm-cta">
          <p class="lm-msg">Your Mission Starts Here.</p>
          <div class="lm-start-row"><span class="lm-pointer" aria-hidden="true"><span class="lm-pointer-text">Click here to begin</span><svg viewBox="0 0 48 24" width="48" height="24"><path d="M2 12h38" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M30 3l12 9-12 9" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></span><button type="button" class="lm-start" id="lm-start"><span class="lm-start-label">START MISSION</span><span class="lm-start-arrow" aria-hidden="true">→</span></button></div>
        </div>
      </div>
    </section>
    <div class="lm-ui">
      <div class="lm-corner" aria-hidden="true"><span class="lm-corner-mark">${anchor}</span>FIRE DOOR MISSION</div>
      <div class="lm-controls">
        <button type="button" class="lm-sound" id="lm-sound" aria-pressed="false" aria-label="Turn intro sound on"><span class="lm-sound-icon" aria-hidden="true"><i></i><i></i><i></i></span><span class="lm-sound-text">Sound off</span></button>
        <button type="button" class="lm-skip" id="lm-skip" aria-label="Skip intro and go to the mission briefing">SKIP INTRO <span aria-hidden="true">»</span></button>
      </div>
    </div>
    <div class="lm-cover" aria-hidden="true"></div>
    <div class="lm-iris" aria-hidden="true"></div>
  </div>`;

  /* ---------- Sound (Web Audio, created only on a user gesture) ---------- */
  let ctx = null, master = null, soundOn = false;
  function audio() {
    if (!soundOn) return null;
    try {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC(); master = ctx.createGain(); master.gain.value = .55; master.connect(ctx.destination);
      }
      if (ctx.state === 'suspended') ctx.resume();
      return ctx;
    } catch (e) { return null; }
  }
  function noise(a, dur) {
    const b = a.createBuffer(1, Math.ceil(a.sampleRate * dur), a.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const s = a.createBufferSource(); s.buffer = b; return s;
  }
  function tone(a, freq, t, dur, vol, type = 'sine', to) {
    const o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(.08, dur / 4)); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + .05);
  }
  function sweep(a, t, dur, f0, f1, vol) {
    const n = noise(a, dur), f = a.createBiquadFilter(), g = a.createGain();
    f.type = 'bandpass'; f.Q.value = 1.4; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + dur * .55); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    n.connect(f); f.connect(g); g.connect(master); n.start(t); n.stop(t + dur);
  }
  function sfx(name) {
    const a = audio(); if (!a) return;
    const t = a.currentTime + .02;
    try {
      if (name === 'swell') { sweep(a, t, 1.6, 260, 2600, .22); tone(a, 55, t, 1.8, .18, 'sine', 98); }
      else if (name === 'portal') { sweep(a, t, .9, 3200, 300, .26); tone(a, 120, t + .5, .5, .22, 'sine', 45); }
      else if (name === 'reveal') { [220, 329.6, 440, 659.3].forEach((f, i) => tone(a, f, t + i * .05, 2.2, .07)); }
      else if (name === 'chime') { tone(a, 880, t, .9, .09); tone(a, 1318.5, t + .07, 1.1, .06); }
      else if (name === 'start') { tone(a, 523.3, t, .25, .1, 'triangle'); sweep(a, t + .05, .8, 2400, 180, .28); tone(a, 90, t + .45, .45, .25, 'sine', 40); }
    } catch (e) { /* audio is decorative only */ }
  }

  /* ---------- Controller ---------- */
  const PHASES = [['p-red', 450], ['p-brand', 1250], ['p-portal', 3500], ['p-title', 4150], ['p-cta', 5700]];
  let dialog = null, stage = null, timers = [], closed = true, exiting = false, returnFocus = null;

  function clearTimers() { timers.forEach(clearTimeout); timers = []; }
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }

  function onPhase(name) {
    if (name === 'p-red') sfx('swell');
    else if (name === 'p-portal') sfx('portal');
    else if (name === 'p-title') sfx('reveal');
    else if (name === 'p-cta') focusStart();
  }
  function setPhase(name) {
    if (!stage || closed || exiting || stage.classList.contains(name)) return;
    stage.classList.add(name); onPhase(name);
  }
  function jumpToEnd() { // used by reduced motion and click-to-fast-forward
    clearTimers();
    PHASES.forEach(([p]) => stage.classList.add(p));
    focusStart();
  }
  function focusStart() {
    const a = document.activeElement, start = dialog && dialog.querySelector('#lm-start');
    if (!start) return;
    // Move focus to START only if the user hasn't moved it somewhere meaningful themselves.
    requestAnimationFrame(() => { if (!a || a === document.body || a === dialog || a.id === 'lm-skip') start.focus({ preventScroll: true }); });
  }

  function buildBubbles() {
    const box = stage.querySelector('.lm-bubbles'); box.textContent = '';
    if (reducedMotion()) return;
    const small = mq('(max-width: 640px)'), n = lowPower() ? 8 : small ? 16 : 28, frag = document.createDocumentFragment();
    for (let i = 0; i < n; i++) {
      const s = document.createElement('i'), dot = Math.random() < .35;
      const size = dot ? 2 + Math.random() * 4 : 8 + Math.random() * (small ? 30 : 46);
      s.className = dot ? 'dot' : 'bub';
      s.style.cssText = `--x:${(Math.random() * 100).toFixed(1)}%;--s:${size.toFixed(1)}px;--dur:${(dot ? 4 : 7) + Math.random() * 6}s;--delay:${(-Math.random() * 10).toFixed(2)}s;--drift:${(Math.random() * 60 - 30).toFixed(0)}px`;
      frag.appendChild(s);
    }
    box.appendChild(frag);
  }

  let parallaxBound = false;
  function onPointer(e) {
    if (!stage || closed) return;
    const x = e.clientX / window.innerWidth - .5, y = e.clientY / window.innerHeight - .5;
    stage.style.setProperty('--px', x.toFixed(3)); stage.style.setProperty('--py', y.toFixed(3));
  }

  function build() {
    dialog = document.createElement('dialog');
    dialog.id = 'lm-intro';
    dialog.setAttribute('aria-labelledby', 'lm-title');
    dialog.setAttribute('aria-describedby', 'lm-sub');
    dialog.innerHTML = markup;
    document.body.appendChild(dialog);
    stage = dialog.querySelector('.lm-stage');

    const start = dialog.querySelector('#lm-start'), skip = dialog.querySelector('#lm-skip'), sound = dialog.querySelector('#lm-sound');
    start.addEventListener('click', e => exit('start', e));
    skip.addEventListener('click', () => exit('skip'));
    sound.addEventListener('click', () => {
      soundOn = !soundOn;
      sound.setAttribute('aria-pressed', String(soundOn));
      sound.setAttribute('aria-label', soundOn ? 'Turn intro sound off' : 'Turn intro sound on');
      sound.querySelector('.lm-sound-text').textContent = soundOn ? 'Sound on' : 'Sound off';
      sound.classList.toggle('on', soundOn);
      if (soundOn) sfx('chime');
      else if (ctx) { try { ctx.suspend(); } catch (e) {} }
    });
    // Clicking the artwork during the build-up fast-forwards to the call to action.
    stage.addEventListener('click', e => {
      if (exiting || stage.classList.contains('p-cta') || e.target.closest('button')) return;
      jumpToEnd();
    });
    // Keep game keyboard shortcuts from firing underneath the intro.
    dialog.addEventListener('keydown', e => e.stopPropagation());
    dialog.addEventListener('cancel', e => { e.preventDefault(); exit('skip'); });
    dialog.addEventListener('close', () => { if (!closed) finish(); });
  }

  function open() {
    try {
      if (dialog && dialog.open) return;
      if (typeof HTMLDialogElement !== 'function') return; // very old browser: just show the game
      window.questionOne && window.questionOne.pause && window.questionOne.pause();
      window.gameController && window.gameController.voiceManager && window.gameController.voiceManager.stop && window.gameController.voiceManager.stop();
      if (!dialog) build();
      clearTimers(); closed = false; exiting = false;
      returnFocus = document.activeElement;
      stage.className = 'lm-stage' + (lowPower() ? ' lm-lite' : '') + (reducedMotion() ? ' lm-reduced' : '');
      stage.removeAttribute('style');
      dialog.classList.remove('lm-leaving');
      buildBubbles();
      document.body.classList.add('lm-intro-active');
      dialog.showModal();
      document.documentElement.classList.add('lm-ready');
      dialog.querySelector('#lm-skip').focus({ preventScroll: true });
      if (!parallaxBound && !lowPower() && !reducedMotion() && mq('(pointer: fine)')) { window.addEventListener('pointermove', onPointer, { passive: true }); parallaxBound = true; }
      if (reducedMotion()) { jumpToEnd(); return; }
      void stage.offsetWidth; // restart CSS when replaying
      stage.classList.add('p-white');
      PHASES.forEach(([p, ms]) => later(() => setPhase(p), ms));
    } catch (err) {
      // The intro must never block the game.
      try { console.warn('Intro skipped:', err); finish(); } catch (e) {}
    }
  }

  function exit(kind, evt) {
    if (!dialog || closed || exiting) return;
    exiting = true; clearTimers();
    const video = kind === 'start' && window.StudioVideo;
    if (video) window.StudioVideo.prime();   // inside the click: unlocks sound + full screen for the studio video
    const quick = kind === 'skip' || reducedMotion();
    if (quick) {
      if (video) { later(() => { window.StudioVideo.start(finish); dialog.classList.add('lm-leaving'); stage.style.visibility = 'hidden'; }, 60); return; }
      dialog.classList.add('lm-leaving', 'lm-fade');
      later(finish, reducedMotion() ? 120 : 380);
      return;
    }
    sfx('start');
    const btn = dialog.querySelector('#lm-start'), r = btn.getBoundingClientRect();
    const x = evt && evt.clientX ? evt.clientX : r.left + r.width / 2, y = evt && evt.clientY ? evt.clientY : r.top + r.height / 2;
    stage.style.setProperty('--cx', x + 'px'); stage.style.setProperty('--cy', y + 'px');
    stage.classList.add('x-press');
    later(() => stage.classList.add('x-cover'), 160);            // red circle floods out from the button
    if (video) {
      // Orange flood, then the studio intro video plays; the game opens when it ends or is skipped.
      later(() => window.StudioVideo.start(finish), 760);
      // Once the video covers the screen, make the opening transparent so the video fades straight into the game.
      later(() => { dialog.classList.add('lm-leaving'); stage.style.visibility = 'hidden'; }, 1300);
      return;
    }
    later(() => { stage.classList.add('x-iris'); dialog.classList.add('lm-leaving'); iris(850); }, 760); // ring-shaped iris opens onto the game
    later(finish, 1700);
  }

  function iris(dur) {
    const el = stage.querySelector('.lm-iris'), max = Math.hypot(window.innerWidth, window.innerHeight) / 2 + 40, t0 = performance.now();
    const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const step = now => {
      if (closed) return;
      const t = Math.min(1, (now - t0) / dur);
      el.style.setProperty('--r', (ease(t) * max).toFixed(1) + 'px');
      el.style.opacity = t > .8 ? String(1 - (t - .8) / .2) : '1';
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function finish() {
    document.documentElement.classList.add('lm-ready');
    clearTimers();
    const wasClosed = closed; closed = true; exiting = false;
    document.body.classList.remove('lm-intro-active');
    if (dialog) {
      if (dialog.open) dialog.close();
      dialog.classList.remove('lm-leaving', 'lm-fade');
      if (stage) { stage.className = 'lm-stage'; const i = stage.querySelector('.lm-iris'); i.style.removeProperty('--r'); i.style.opacity = ''; }
    }
    if (ctx) { try { ctx.suspend(); } catch (e) {} }
    if (wasClosed) return;
    const t = returnFocus && returnFocus.isConnected && returnFocus !== document.body && !dialog.contains(returnFocus) ? returnFocus : document.getElementById('q1-title') || document.getElementById('q1-intro-start');
    if (t && t.focus) { try { t.focus({ preventScroll: true }); } catch (e) {} }
  }

  window.MissionOpening = { open, close: () => exit('skip') };
  window.addEventListener('load', () => setTimeout(() => document.documentElement.classList.add('lm-ready'), 50));
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', open, { once: true });
  else open();
})();
