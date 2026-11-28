/* =========================================================================
   THEME — day / night toggle.
   Without a choice the page follows the system setting; the button sets
   data-theme on <html> and remembers it. Colors live in css/tokens.css.
   ========================================================================= */
(function (Portfolio) {
  'use strict';

  var systemDark = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function isDark() {
    var t = Portfolio.root.getAttribute('data-theme');
    if (t) return t === 'dark';
    return !!(systemDark && systemDark.matches);
  }

  Portfolio.modules.theme = {
    init: function () {
      var btn = document.getElementById('theme-btn');
      if (!btn) return;
      btn.addEventListener('click', function () {
        var next = isDark() ? 'light' : 'dark';
        Portfolio.root.setAttribute('data-theme', next);
        Portfolio.store('va-theme', next);
      });
    }
  };
})(window.Portfolio);
