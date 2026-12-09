/* Fire Door Mission — studio intro video, played after the orange opening's START MISSION.
   Order: orange opening → START MISSION → (full screen) studio video, played complete with sound → Sarah's briefing.
   The video is never cropped or blurred: it fills the screen in true full screen, otherwise it shows complete on black. */
(() => {
  'use strict';
  if (window.StudioVideo) return;

  // Intro video files live in assets/video/.
  const HAS_VIDEO = true;
  const SRC = 'assets/video/fire-door-intro.mp4';      // H.264 — Chrome, Edge, Safari, iOS, Android
  const SRC_WEBM = 'assets/video/fire-door-intro.webm'; // VP9 — only for browsers without H.264

  const STATEMENT = 'Fire doors are a critical part of a ship’s fire protection.';
  const STATEMENT_2 = 'Let us see how much you know about them…';
  let dlg, video, soundBtn, playBtn, bar, stmt, done = null, closing = false, wentFullscreen = false, primed = false, inStatement = false;

  function build() {
    if (dlg) return;
    dlg = document.createElement('dialog');
    dlg.id = 'lv-intro';
    dlg.setAttribute('aria-label', 'Fire Door Mission intro video');
    dlg.innerHTML = `<div class="lv-stage">
      <video class="lv-video" playsinline preload="auto" aria-label="Fire Door Mission intro video">${HAS_VIDEO ? `<source src="${SRC}" type="video/mp4"><source src="${SRC_WEBM}" type="video/webm">` : ''}</video>
      <div class="lv-top">
        <button type="button" class="lv-sound" aria-pressed="true"><span class="lv-ico" aria-hidden="true">🔊</span><span class="lv-sound-text">Sound on</span></button>
        <button type="button" class="lv-skip">Skip video <span aria-hidden="true">»</span></button>
      </div>
      <button type="button" class="lv-play" hidden><span aria-hidden="true">▶</span> Play intro video</button>
      <div class="lv-bar" aria-hidden="true"><i></i></div>
    </div>
    <section class="lv-statement" hidden aria-labelledby="lv-st-title">
      <div class="lv-st-inner">
        <div class="lv-st-ring" aria-hidden="true">${window.FD_EMBLEM || ''}</div>
        <p class="lv-st-eyebrow">Before you begin</p>
        <h2 id="lv-st-title">${STATEMENT}</h2>
        <p class="lv-st-sub">${STATEMENT_2}</p>
        <button type="button" class="lv-continue">Continue <span aria-hidden="true">→</span></button>
      </div>
    </section>`;
    document.body.appendChild(dlg);
    video = dlg.querySelector('video'); soundBtn = dlg.querySelector('.lv-sound'); playBtn = dlg.querySelector('.lv-play'); bar = dlg.querySelector('.lv-bar i');
    stmt = dlg.querySelector('.lv-statement');
    dlg.querySelector('.lv-skip').addEventListener('click', () => end());
    dlg.querySelector('.lv-continue').addEventListener('click', () => leave());
    playBtn.addEventListener('click', () => { playBtn.hidden = true; video.muted = false; setSound(); play(); });
    soundBtn.addEventListener('click', () => { video.muted = !video.muted; setSound(); if (video.paused) play(); });
    video.addEventListener('timeupdate', () => { if (video.duration) bar.style.transform = `scaleX(${video.currentTime / video.duration})`; });
    video.addEventListener('ended', () => end());
    const sources = video.querySelectorAll('source');
    if (sources.length) sources[sources.length - 1].addEventListener('error', () => { if (dlg.open) end(); });  // nothing playable: continue the game
    dlg.addEventListener('keydown', e => e.stopPropagation());
    dlg.addEventListener('cancel', e => { e.preventDefault(); if (inStatement) leave(); else end(); });
  }

  function setSound() {
    const on = !video.muted;
    soundBtn.setAttribute('aria-pressed', String(on));
    soundBtn.querySelector('.lv-ico').textContent = on ? '🔊' : '🔇';
    soundBtn.querySelector('.lv-sound-text').textContent = on ? 'Sound on' : 'Tap for sound';
    soundBtn.classList.toggle('off', !on);
  }

  function play() {
    const p = video.play();
    if (p && p.catch) p.catch(() => {
      // Sound was refused: play muted instead, and offer sound.
      if (!video.muted) { video.muted = true; setSound(); const q = video.play(); if (q && q.catch) q.catch(() => { playBtn.hidden = false; }); }
      else playBtn.hidden = false;
    });
  }

  /* Call inside the START MISSION click: unlocks sound and enters full screen. */
  function prime() {
    build();
    try { const n = window.questionOne && window.questionOne.narrator; if (n && n.unlock) n.unlock(); } catch (e) {}
    try {
      if (!primed && HAS_VIDEO) {
        primed = true;
        video.muted = false; video.volume = 0;
        const p = video.play();
        const reset = () => { if (!dlg.open) { video.pause(); try { video.currentTime = 0; } catch (e) {} } video.volume = 1; };
        if (p && p.then) p.then(reset, () => { video.volume = 1; }); else reset();
      }
    } catch (e) {}
    try {
      const el = document.documentElement;
      if (!document.fullscreenElement && el.requestFullscreen) {
        el.requestFullscreen({ navigationUI: 'hide' }).then(() => { wentFullscreen = true; }, () => {});
      }
    } catch (e) {}
  }

  /* Show and play the video; onDone runs when it finishes or is skipped. */
  function start(onDone) {
    build(); done = onDone || null; closing = false;
    try {
      bar.style.transform = 'scaleX(0)'; playBtn.hidden = true; inStatement = false;
      stmt.hidden = true; dlg.classList.remove('lv-out', 'lv-st-on');
      dlg.showModal();
      document.body.classList.add('lv-active');
      document.documentElement.classList.add('lm-ready');
      try { video.currentTime = 0; } catch (e) {}
      video.volume = 1; video.muted = false; setSound();
      if (!HAS_VIDEO) { dlg.querySelector('.lv-stage').hidden = true; end(); return; }
      dlg.querySelector('.lv-skip').focus({ preventScroll: true });
      play();
    } catch (err) { console.warn('Intro video skipped:', err); end(); }
  }

  /* Video finished or skipped: show the short statement, then continue to the game. */
  function end() {
    if (closing || inStatement) return;
    if (video) video.pause();
    if (!dlg || !dlg.open) { leave(); return; }
    inStatement = true;
    stmt.hidden = false;
    requestAnimationFrame(() => dlg.classList.add('lv-st-on'));
    setTimeout(() => { try { dlg.querySelector('.lv-continue').focus({ preventScroll: true }); } catch (e) {} }, 300);
    try { const q = window.questionOne; if (q && q.speak) q.speak(STATEMENT + ' ' + STATEMENT_2.replace('…', '.')); } catch (e) {}
  }
  function leave() {
    if (closing) return; closing = true;
    try { window.questionOne && window.questionOne.pause && window.questionOne.pause(); } catch (e) {}
    if (wentFullscreen && document.fullscreenElement && document.exitFullscreen) { document.exitFullscreen().catch(() => {}); }
    wentFullscreen = false;
    if (dlg && dlg.open) { dlg.classList.add('lv-out'); setTimeout(fin, 400); } else fin();
  }
  function fin() {
    if (dlg && dlg.open) dlg.close();
    document.body.classList.remove('lv-active');
    inStatement = false;
    const cb = done; done = null; closing = false;
    if (cb) cb();
  }

  window.StudioVideo = { prime, start, end, leave };
  // Unlock Sarah's voice on the first tap anywhere (needed on iPhone/iPad).
  const unlockVoice = () => { try { const n = window.questionOne && window.questionOne.narrator; if (n && n.unlock) n.unlock(); } catch (e) {} };
  document.addEventListener('click', unlockVoice, { capture: true, once: true });
  document.addEventListener('touchend', unlockVoice, { capture: true, once: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build, { once: true }); else build();
})();
