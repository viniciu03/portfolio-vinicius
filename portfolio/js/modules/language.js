/* =========================================================================
   LANGUAGE — PT / EN switch.
   Every text exists twice in index.html (lang="pt-BR" and lang="en");
   css/base.css hides the inactive one. This module only flips the switch,
   saves the choice and tells the other modules ("lang" event).
   ========================================================================= */
(function (Portfolio) {
  'use strict';

  var buttons = [];

  function set(lang) {
    Portfolio.root.setAttribute('data-lang', lang);
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-set-lang') === lang));
    });
    Portfolio.store('va-lang', lang);
    Portfolio.emit('lang', lang);
  }

  Portfolio.modules.language = {
    init: function () {
      buttons = Array.prototype.slice.call(document.querySelectorAll('[data-set-lang]'));
      buttons.forEach(function (b) {
        b.addEventListener('click', function () { set(b.getAttribute('data-set-lang')); });
      });
      set(Portfolio.lang());
    },
    set: set
  };
})(window.Portfolio);
