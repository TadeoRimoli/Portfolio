/* Hero: ajusta la escala de la escena (992 × 748) al espacio disponible
   (el mínimo entre la escala por ancho y por alto) y pausa la animación
   cuando el hero sale de pantalla. */
(function () {
  var hero = document.querySelector('.hero');
  var fig = hero && hero.querySelector('.hero-fig');
  if (!fig) return;

  /* En pantallas grandes el sitio usa zoom: medimos cuántos px reales ocupa 1 px de layout
     y publicamos el tamaño del viewport en px de layout, para que el hero entre en pantalla. */
  function viewport() {
    var probe = document.createElement('div');
    probe.style.cssText = 'position:absolute;left:0;top:0;width:100px;height:0;visibility:hidden';
    hero.appendChild(probe);
    var f = probe.getBoundingClientRect().width / 100 || 1;
    hero.removeChild(probe);
    var root = document.documentElement;
    root.style.setProperty('--vw-px', (window.innerWidth / f).toFixed(1) + 'px');
    root.style.setProperty('--vh-px', (window.innerHeight / f).toFixed(1) + 'px');
  }
  viewport();
  window.addEventListener('resize', viewport);

  function fit() {
    var w = fig.clientWidth, h = fig.clientHeight;
    if (w > 0 && h > 0) fig.style.setProperty('--hs', Math.min(w / 992, h / 748).toFixed(4));
  }

  fit();
  if ('ResizeObserver' in window) {
    new ResizeObserver(fit).observe(fig);
  } else {
    window.addEventListener('resize', fit);
  }
  window.addEventListener('load', fit);

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      hero.classList.toggle('is-paused', !entries[entries.length - 1].isIntersecting);
    }).observe(hero);
  }
})();
