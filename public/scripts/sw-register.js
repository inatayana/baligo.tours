// BaliGO service worker registration.
// CSP: script-src 'self' — this must be an external same-origin file (no inline scripts).
(function () {
  'use strict';

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js');
  }
})();
