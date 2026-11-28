/* =========================================================================
   NAVIGATION — mobile menu, highlighted section link and the reading
   progress line under the header.
   ========================================================================= */
(function (Portfolio) {
  'use strict';

  function setupMenu(nav, menuBtn) {
    function close() {
      nav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', close); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  function setupActiveLink(nav) {
    if (!('IntersectionObserver' in window)) return;
    var links = {};
    nav.querySelectorAll('a[href^="#"]').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        Object.keys(links).forEach(function (k) { links[k].classList.toggle('active', k === en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (s) { io.observe(s); });
  }

  function setupProgress(bar) {
    function update() {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ')';
    }
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  Portfolio.modules.navigation = {
    init: function () {
      var nav = document.getElementById('site-nav');
      var menuBtn = document.getElementById('menu-btn');
      var bar = document.getElementById('progress');
      if (nav && menuBtn) setupMenu(nav, menuBtn);
      if (nav) setupActiveLink(nav);
      if (bar) setupProgress(bar);
    }
  };
})(window.Portfolio);
