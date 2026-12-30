/* Ampliar capturas: clic (o Enter) sobre una imagen con marco la abre a pantalla completa. */
(function () {
  var imgs = document.querySelectorAll('.win img');
  if (!imgs.length) return;
  var overlay, big, last;

  /* Con la captura ampliada, el resto de la página queda fuera del foco y del lector de pantalla. */
  function setInert(on) {
    Array.prototype.forEach.call(document.body.children, function (el) {
      if (el !== overlay) el.inert = on;
    });
  }

  function close() {
    if (!overlay || overlay.hidden) return;
    overlay.hidden = true;
    document.documentElement.classList.remove('zoom-open');
    setInert(false);
    if (last) last.focus();
  }
  function open(img) {
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.className = 'zoom';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.setAttribute('aria-label', 'Captura ampliada');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'zoom-close';
      btn.textContent = 'Cerrar';
      big = document.createElement('img');
      big.alt = '';
      overlay.appendChild(btn);
      overlay.appendChild(big);
      overlay.addEventListener('click', close);
      document.body.appendChild(overlay);
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    }
    last = img;
    big.src = img.getAttribute('data-full') || img.currentSrc || img.src;
    big.alt = img.alt;
    /* con zoom de página, limitar la imagen al viewport real */
    (function () {
      var probe = document.createElement('div');
      probe.style.cssText = 'position:absolute;width:100px;height:0;visibility:hidden';
      document.body.appendChild(probe);
      var f = probe.getBoundingClientRect().width / 100 || 1;
      document.body.removeChild(probe);
      big.style.maxWidth = Math.floor(window.innerWidth / f - 48) + 'px';
      big.style.maxHeight = Math.floor(window.innerHeight / f - 80) + 'px';
    })();
    overlay.hidden = false;
    document.documentElement.classList.add('zoom-open');
    setInert(true);
    overlay.querySelector('button').focus();
  }
  imgs.forEach(function (img) {
    /* las que enlazan a un sitio, o tienen encima el botón para probarlo, no se amplían */
    if (img.closest('a') || img.closest('.demo-body')) return;
    img.classList.add('zoomable');
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', 'Ampliar: ' + img.alt);
    img.addEventListener('click', function () { open(img); });
    img.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(img); }
    });
  });
})();
