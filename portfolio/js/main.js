/* =========================================================================
   MAIN — starts every module once the page is parsed (all scripts are deferred).
   To add a feature: create js/modules/<name>.js that registers
   Portfolio.modules.<name> = { init: function () { ... } },
   add its <script defer> tag in index.html and its name to the list below.
   ========================================================================= */
(function (Portfolio) {
  'use strict';

  var order = [
    'theme',          // day / night toggle
    'navigation',     // menu, active link, reading progress
    'hero',           // name sized to the screen
    'scene',          // camera move into the valley
    'meadow',         // meadow fade-in and the growing tree
    'cases',          // spotlight on case cards
    'smsCalculator',  // SMS segment calculator
    'contact',        // copy e-mail
    'language'        // last: announces the starting language to the others
  ];

  order.forEach(function (name) {
    var mod = Portfolio.modules[name];
    if (!mod || typeof mod.init !== 'function') return;
    try { mod.init(); }
    catch (err) { if (window.console) console.error('[portfolio] module "' + name + '" failed:', err); }
  });
})(window.Portfolio);
