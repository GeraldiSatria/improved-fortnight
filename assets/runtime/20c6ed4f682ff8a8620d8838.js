(function () {
  'use strict';
  if (window.__kuaipaiVisitV2) return;
  window.__kuaipaiVisitV2 = true;
  var endpoint = '__kuaipai_visit.gif';
  function report() {
    if (document.prerendering) return;
    var id;
    try {
      var bytes = new Uint8Array(16);
      crypto.getRandomValues(bytes);
      id = Array.from(bytes, function (b) { return b.toString(16).padStart(2, '0'); }).join('');
    } catch (_) { id = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2); }
    var referrer = '';
    try {
      var source = new URL(document.referrer);
      if (source.protocol === 'https:' || source.protocol === 'index.html') referrer = source.origin + '/';
    } catch (_) {}
    // A fresh event ID belongs to this document, never to the shared HTML cache.
    var data = new URLSearchParams({ v: '2', e: id, p: location.pathname, r: referrer });
    try { if (navigator.sendBeacon && navigator.sendBeacon(endpoint, data)) return; } catch (_) {}
    function pixel() {
      var img = new Image();
      window.__kuaipaiVisitFallback = img;
      img.src = endpoint + '?' + data.toString();
    }
    try {
      fetch(endpoint, { method: 'POST', body: data, credentials: 'same-origin', cache: 'no-store', keepalive: true }).catch(pixel);
    } catch (_) { pixel(); }
  }
  if (document.prerendering) document.addEventListener('prerenderingchange', report, { once: true });
  else report();
})();
