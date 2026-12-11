/* Fire Door Mission — SCORM 1.2 connector (AUSM Studios).
   Only talks to the LMS; the game itself is unchanged.
   Reports: lesson_status (incomplete → passed/failed; a later pass upgrades failed to passed), best score (0–100), session time.
   If no LMS is found (e.g. opened directly in a browser) the game runs normally. */
(function () {
  'use strict';
  var api = null, started = Date.now(), inited = false, finished = false, done = false, best = 0;

  function findAPI(win) {
    var tries = 0;
    while (win && !win.API && win.parent && win.parent !== win && tries < 12) { tries++; win = win.parent; }
    return (win && win.API) || null;
  }
  try { api = findAPI(window); } catch (e) { api = null; }
  if (!api) { try { if (window.opener) api = findAPI(window.opener); } catch (e) { api = null; } }

  function get(k) { try { return api ? String(api.LMSGetValue(k)) : ''; } catch (e) { return ''; } }
  function set(k, v) { try { if (inited) api.LMSSetValue(k, String(v)); } catch (e) {} }
  function commit() { try { if (inited) api.LMSCommit(''); } catch (e) {} }
  function pad(n, w) { n = String(n); while (n.length < w) n = '0' + n; return n; }
  function sessionTime() { // SCORM 1.2 CMITimespan: HHHH:MM:SS.SS
    var s = Math.max(0, (Date.now() - started) / 1000), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    return pad(h, 4) + ':' + pad(m, 2) + ':' + pad(sec.toFixed(2), 5);
  }

  function init() {
    if (!api || inited) return;
    try { inited = String(api.LMSInitialize('')) === 'true'; } catch (e) { inited = false; }
    if (!inited) return;
    var st = get('cmi.core.lesson_status');
    done = (st === 'passed' || st === 'completed');
    var prev = parseFloat(get('cmi.core.score.raw')); if (!isNaN(prev)) best = prev;
    if (!done) set('cmi.core.lesson_status', 'incomplete');
    set('cmi.core.score.min', 0); set('cmi.core.score.max', 100);
    commit();
  }

  /* score: current mission points (0–100); complete: the mission debrief was reached */
  function report(score, complete) {
    if (!inited) return;
    score = Math.max(0, Math.min(100, Math.round(Number(score) || 0)));
    if (score > best) best = score;
    set('cmi.core.score.raw', best);
    // Status follows the best score: a failed attempt followed by a passing replay is recorded as passed.
    if (complete) {
      done = true;
      if (get('cmi.core.lesson_status') !== 'passed') set('cmi.core.lesson_status', best >= 80 ? 'passed' : 'failed');
    }
    commit();
  }

  function finish() {
    if (!inited || finished) return;
    finished = true;
    set('cmi.core.session_time', sessionTime());
    set('cmi.core.exit', done ? '' : 'suspend');
    commit();
    try { api.LMSFinish(''); } catch (e) {}
  }

  window.addEventListener('pagehide', finish);
  window.addEventListener('beforeunload', finish);
  window.addEventListener('unload', finish);
  init();

  /* Connect to the game once it has loaded (no change to the game's behaviour). */
  function hook() {
    var g = window.gameController, m = window.missionFive;
    if (g && typeof g.addScore === 'function' && !g.__scorm) {
      g.__scorm = true; var add = g.addScore.bind(g);
      g.addScore = function () { var r = add.apply(this, arguments); try { report(m && m.score ? m.score() : g.score, false); } catch (e) {} return r; };
    }
    if (m && typeof m.showCompletion === 'function' && !m.__scorm) {
      m.__scorm = true; var show = m.showCompletion.bind(m);
      m.showCompletion = function () {
        var r = show.apply(this, arguments);
        try { if (m.q && m.q.mode === 'mission-complete') report(m.score(), true); } catch (e) {}
        return r;
      };
    }
    return !!(g && m && g.__scorm && m.__scorm);
  }
  function waitHook(n) { if (!hook() && n < 60) setTimeout(function () { waitHook(n + 1); }, 250); }
  if (document.readyState === 'complete') waitHook(0); else window.addEventListener('load', function () { waitHook(0); });

  window.FireDoorSCORM = { connected: function () { return inited; }, report: report, finish: finish };
})();
