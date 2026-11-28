/* =========================================================================
   CASES — soft spotlight that follows the pointer over each case card.
   ========================================================================= */
(function (Portfolio) {
  'use strict';

  Portfolio.modules.cases = {
    init: function () {
      document.querySelectorAll('.case').forEach(function (card) {
        card.addEventListener('pointermove', function (e) {
          var r = card.getBoundingClientRect();
          card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
          card.style.setProperty('--my', (e.clientY - r.top) + 'px');
        });
      });
    }
  };
})(window.Portfolio);
