/* =========================================================================
   CORE — shared namespace and helpers used by every module.
   Load order: core.js → data/*.js → modules/*.js → main.js
   ========================================================================= */
(function (window, document) {
  'use strict';

  var root = document.documentElement;
  var motionQuery = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : { matches: false };

  var Portfolio = window.Portfolio = window.Portfolio || {};
  Portfolio.modules = Portfolio.modules || {};
  Portfolio.data = Portfolio.data || {};
  Portfolio.root = root;

  /* localStorage can be blocked (private windows, previews): never let it throw. */
  Portfolio.store = function (key, value) {
    try {
      if (value === undefined) return localStorage.getItem(key);
      localStorage.setItem(key, value);
    } catch (e) { return null; }
  };

  /* Current language: "pt" or "en". */
  Portfolio.lang = function () {
    return root.getAttribute('data-lang') === 'en' ? 'en' : 'pt';
  };

  /* True when the reader asked the system for less motion. */
  Portfolio.reducedMotion = function () {
    return motionQuery.matches;
  };

  /* Tiny event bus so modules talk without depending on each other.
     Events: "lang" (detail: "pt" | "en"). */
  Portfolio.on = function (name, handler) {
    document.addEventListener('portfolio:' + name, function (e) { handler(e.detail); });
  };
  Portfolio.emit = function (name, detail) {
    document.dispatchEvent(new CustomEvent('portfolio:' + name, { detail: detail }));
  };

  Portfolio.clamp01 = function (v) { return Math.max(0, Math.min(1, v)); };
})(window, document);
