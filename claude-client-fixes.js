/* Fire Door Mission — page reveal and keyboard access for photo hotspots. */
(() => {
  'use strict';
  const reveal = () => document.documentElement.classList.add('lm-ready');
  window.addEventListener('load', reveal);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', reveal, { once: true }); else reveal();
  document.addEventListener('keydown', e => {
    const t = e.target.closest && e.target.closest('[data-cl-hot]');
    if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); t.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
  });
})();
