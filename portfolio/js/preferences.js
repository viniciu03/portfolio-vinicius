/* =========================================================================
   PREFERENCES — runs in <head>, before the page paints.
   Applies the saved language and day/night choice so the page never
   flashes the wrong version. Without a saved language it follows the
   browser: Portuguese for "pt-*", English otherwise.
   ========================================================================= */
(function () {
  var r = document.documentElement, l = null, t = null;
  try { l = localStorage.getItem('va-lang'); t = localStorage.getItem('va-theme'); } catch (e) {}
  if (l !== 'pt' && l !== 'en') { l = String(navigator.language || 'pt').toLowerCase().indexOf('pt') === 0 ? 'pt' : 'en'; }
  r.setAttribute('data-lang', l);
  if (t === 'dark' || t === 'light') { r.setAttribute('data-theme', t); }
})();
