/* =========================================================================
   MEADOW — the second landscape (assets/img/campo.webp) and the tree.
   - Fades the landscape in once "Projetos" has left the screen (--m on <html>)
     and keeps it until the end of the page.
   - Grows the tree from js/data/tree.js pixel by pixel, roots first, on the
     mound, between the start of "Ferramentas que uso" and the end of
     "Formação". Scrolling back up removes the pixels in reverse order.
   ========================================================================= */
(function (Portfolio) {
  'use strict';

  /* Where the tree sits on the 1024 x 576 landscape. */
  var CELL = 5;      // landscape pixels per tree pixel
  var LEFT = 682;    // x of the tree's left column
  var TOP = 150;     // y of the tree's top row

  var canvas, ctx, wrapEl, formEl;
  var img = new Image(), ready = false, drawn = 0, pixels = [];

  function buildPixels(tree) {
    var rows = tree.rows, height = rows.length, seed = 7, list = [];
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    rows.forEach(function (row, y) {
      for (var x = 0; x < row.length; x++) {
        var ch = row.charAt(x);
        if (ch === '.') continue;
        list.push({
          x: LEFT + x * CELL,
          y: TOP + y * CELL,
          c: ch === 's' ? tree.shadow : tree.palette[+ch],
          k: (height - 1 - y) + rnd() * 5   // bottom rows first, with a little noise
        });
      }
    });
    return list.sort(function (a, b) { return a.k - b.k; });
  }

  /* Draws or erases pixels until exactly n are visible. */
  function show(n) {
    if (!ready) return;
    n = Math.max(0, Math.min(pixels.length, Math.round(n)));
    if (n === drawn) return;
    var i, q;
    if (n > drawn) {
      for (i = drawn; i < n; i++) { q = pixels[i]; ctx.fillStyle = q.c; ctx.fillRect(q.x, q.y, CELL, CELL); }
    } else {
      for (i = n; i < drawn; i++) {
        q = pixels[i];
        ctx.clearRect(q.x, q.y, CELL, CELL);
        ctx.drawImage(img, q.x, q.y, CELL, CELL, q.x, q.y, CELL, CELL);
      }
    }
    drawn = n;
  }

  function update() {
    var vh = window.innerHeight, m = wrapEl.getBoundingClientRect(), f = formEl.getBoundingClientRect();
    var fade = Portfolio.clamp01((vh * 0.25 - m.top) / (vh * 0.5));
    Portfolio.root.style.setProperty('--m', fade.toFixed(3));
    if (Portfolio.reducedMotion()) { show(pixels.length); return; }
    var span = (f.bottom - m.top) - vh * 1.15;
    var t = span > 0 ? (-vh * 0.25 - m.top) / span : 1;
    show(Portfolio.clamp01(t) * pixels.length);
  }

  Portfolio.modules.meadow = {
    init: function () {
      canvas = document.getElementById('meadow-canvas');
      wrapEl = document.getElementById('meadow');
      formEl = document.getElementById('formacao');
      if (!canvas || !canvas.getContext || !wrapEl || !formEl || !Portfolio.data.tree) return;
      ctx = canvas.getContext('2d');
      ctx.imageSmoothingEnabled = false;
      pixels = buildPixels(Portfolio.data.tree);

      img.onload = function () {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        ready = true;
        drawn = 0;
        update();
      };
      img.src = canvas.getAttribute('data-src');

      window.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', update);
      update();
    }
  };
})(window.Portfolio);
