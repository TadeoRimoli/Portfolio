/* Esquema de detección: la animación solo corre con el esquema en pantalla. */
(function () {
  var list = document.querySelectorAll('.dx');
  if (!list.length || !('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { e.target.classList.toggle('is-paused', !e.isIntersecting); });
  });
  Array.prototype.forEach.call(list, function (el) { el.classList.add('is-paused'); io.observe(el); });
})();
