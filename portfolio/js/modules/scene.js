/* =========================================================================
   SCENE — the camera move into the valley at the top of the page.
   Scrolling past the hero sets two CSS variables on <html>:
     --p  camera progress (zoom, blur, forest wash) — see css/layout.css
     --h  hero exit (name and intro card fade out) — see css/sections.css
   The values trail the scrollbar a little (14% per frame) for a smooth glide.
   ========================================================================= */
(function (Portfolio) {
  'use strict';

  var hero, cur = 0, tgt = 0, raf = 0;

  function easeInOut(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  function apply(v) {
    Portfolio.root.style.setProperty('--p', easeInOut(v).toFixed(4));
    Portfolio.root.style.setProperty('--h', Math.min(1, v / 0.55).toFixed(4));
  }

  function tick() {
    cur += (tgt - cur) * 0.14;
    if (Math.abs(tgt - cur) < 0.0008) cur = tgt;
    apply(cur);
    raf = cur !== tgt ? requestAnimationFrame(tick) : 0;
  }

  function onScroll() {
    var h = hero.offsetHeight || window.innerHeight;
    tgt = Portfolio.clamp01(window.scrollY / (h * 0.62));
    if (Portfolio.reducedMotion()) { cur = tgt; apply(cur); return; }
    if (!raf) raf = requestAnimationFrame(tick);
  }

  Portfolio.modules.scene = {
    init: function () {
      hero = document.getElementById('topo');
      if (!hero) return;
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      onScroll();
    }
  };
})(window.Portfolio);
