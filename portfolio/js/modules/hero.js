/* =========================================================================
   HERO — sizes "VINICIUS ANDRÉ" so the longest line fills the width,
   capped by the screen height. Re-runs on resize, when the web fonts
   finish loading and when the language changes.
   ========================================================================= */
(function (Portfolio) {
  'use strict';

  var nameEl;

  function fit() {
    var avail = nameEl.parentElement.clientWidth;
    var cs = getComputedStyle(nameEl.parentElement);
    avail -= parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
    if (!avail) return;
    nameEl.style.fontSize = '100px';
    var widest = 0;
    Array.prototype.forEach.call(nameEl.children, function (s) {
      widest = Math.max(widest, s.getBoundingClientRect().width);
    });
    if (!widest) return;
    var size = 100 * (avail * 0.97) / widest;
    size = Math.min(size, 230, window.innerHeight * 0.2);
    nameEl.style.fontSize = Math.max(36, size).toFixed(1) + 'px';
  }

  Portfolio.modules.hero = {
    init: function () {
      nameEl = document.getElementById('hero-name');
      if (!nameEl) return;
      fit();
      window.addEventListener('resize', fit);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
      Portfolio.on('lang', fit);
    },
    fit: function () { if (nameEl) fit(); }
  };
})(window.Portfolio);
