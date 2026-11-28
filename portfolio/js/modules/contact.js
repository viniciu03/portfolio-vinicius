/* =========================================================================
   CONTACT — "Copiar" button for the e-mail. If the clipboard is not
   available, the address is selected so the reader can copy it by hand.
   ========================================================================= */
(function (Portfolio) {
  'use strict';

  Portfolio.modules.contact = {
    init: function () {
      var copyBtn = document.getElementById('copy-email');
      var emailText = document.getElementById('email-text');
      if (!copyBtn || !emailText) return;

      copyBtn.addEventListener('click', function () {
        var value = emailText.textContent.trim();
        function done() {
          copyBtn.querySelector('.copy-idle').hidden = true;
          copyBtn.querySelector('.copy-done').hidden = false;
          setTimeout(function () {
            copyBtn.querySelector('.copy-idle').hidden = false;
            copyBtn.querySelector('.copy-done').hidden = true;
          }, 1800);
        }
        function fallback() {
          var range = document.createRange();
          range.selectNodeContents(emailText);
          var sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
        }
        try {
          navigator.clipboard.writeText(value).then(done, fallback);
        } catch (e) { fallback(); }
      });
    }
  };
})(window.Portfolio);
