/* "Probar acá": abre el sitio de ejemplo en un visor a pantalla casi completa.
   El iframe se crea recién al pedirlo. En pantallas chicas (o sin JS) el enlace
   abre el sitio en una pestaña nueva. */
(function () {
  var links = document.querySelectorAll('[data-demo]');
  if (!links.length) return;
  var wide = window.matchMedia('(min-width: 768px)');
  var viewer, frame, name, out, last;

  /* Mientras el visor está abierto, el resto de la página queda fuera del foco y del lector de pantalla. */
  function setInert(on) {
    Array.prototype.forEach.call(document.body.children, function (el) {
      if (el !== viewer) el.inert = on;
    });
  }

  function close() {
    if (!viewer || viewer.hidden) return;
    viewer.hidden = true;
    frame.removeAttribute('src');
    frame.remove();
    document.documentElement.classList.remove('viewer-open');
    setInert(false);
    if (last) last.focus();
  }
  function build() {
    viewer = document.createElement('div');
    viewer.className = 'viewer';
    viewer.setAttribute('role', 'dialog');
    viewer.setAttribute('aria-modal', 'true');
    var bar = document.createElement('div');
    bar.className = 'viewer-bar';
    name = document.createElement('span');
    var tools = document.createElement('span');
    tools.className = 'viewer-tools';
    out = document.createElement('a');
    out.target = '_blank';
    out.rel = 'noopener noreferrer';
    out.textContent = 'Abrir en pestaña nueva';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'viewer-close';
    btn.textContent = 'Cerrar';
    btn.addEventListener('click', close);
    tools.appendChild(out);
    tools.appendChild(btn);
    bar.appendChild(name);
    bar.appendChild(tools);
    viewer.appendChild(bar);
    viewer.addEventListener('click', function (e) { if (e.target === viewer) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    document.body.appendChild(viewer);
  }
  function open(link) {
    if (!viewer) build();
    last = link;
    var label = link.getAttribute('data-demo');
    name.textContent = label + ' · sitio de ejemplo';
    viewer.setAttribute('aria-label', 'Sitio de ejemplo: ' + label);
    out.href = link.href;
    frame = document.createElement('iframe');
    frame.className = 'viewer-frame';
    frame.title = 'Sitio de ejemplo: ' + label;
    frame.loading = 'lazy';
    frame.referrerPolicy = 'no-referrer';
    /* Aislado: puede correr sus scripts y abrir enlaces en pestaña nueva, pero no navegar esta página. */
    frame.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-forms');
    frame.src = link.href;
    viewer.appendChild(frame);
    viewer.hidden = false;
    document.documentElement.classList.add('viewer-open');
    setInert(true);
    viewer.querySelector('.viewer-close').focus();
  }
  Array.prototype.forEach.call(links, function (link) {
    link.addEventListener('click', function (e) {
      if (!wide.matches || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      open(link);
    });
  });
})();
