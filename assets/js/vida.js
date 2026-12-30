/* Vida en las imágenes: aparecen al entrar en pantalla y las de proyecto siguen al mouse. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var els = document.querySelectorAll('.proj figure, .proj .proj-media, .shots figure, .fig');
  if ('IntersectionObserver' in window && !reduce) {
    document.documentElement.classList.add('js');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (el, i) { el.style.transitionDelay = (i % 2) * 90 + 'ms'; io.observe(el); });
  }
  if (reduce || !window.matchMedia('(hover: hover) and (min-width: 768px)').matches) return;
  document.querySelectorAll('.proj').forEach(function (proj) {
    var win = proj.querySelector('.win-tilt');
    if (!win) return;
    proj.addEventListener('pointermove', function (ev) {
      var r = win.getBoundingClientRect();
      var x = (ev.clientX - (r.left + r.width / 2)) / r.width;   /* -0.5 … 0.5 aprox. */
      var y = (ev.clientY - (r.top + r.height / 2)) / r.height;
      x = Math.max(-1, Math.min(1, x)); y = Math.max(-1, Math.min(1, y));
      win.classList.add('is-tracking');
      win.style.setProperty('--ry', (x * 9).toFixed(2) + 'deg');
      win.style.setProperty('--rx', (-y * 6).toFixed(2) + 'deg');
    });
    proj.addEventListener('pointerleave', function () {
      win.classList.remove('is-tracking');
      win.style.setProperty('--ry', '0deg');
      win.style.setProperty('--rx', '0deg');
    });
  });
})();
