/* ==========================================================================
   FLORA BOTÁNICA — Espacio Floral · Elda
   Scripts comunes: menú móvil, cabecera, animaciones, galería y formulario.
   Sin dependencias externas.
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- 0. Intro de bienvenida ----------
     Solo existe en la portada. Se cierra sola, o antes si el visitante
     hace clic, pulsa una tecla o empieza a desplazarse. Se recuerda
     durante la visita para no repetirla al volver al inicio. */
  var intro = document.getElementById('intro');

  if (intro && !document.documentElement.classList.contains('sin-intro')) {
    var htmlEl = document.documentElement;
    var cerrada = false;
    htmlEl.style.overflow = 'hidden';

    var cerrarIntro = function () {
      if (cerrada) { return; }
      cerrada = true;
      intro.classList.add('is-cerrando');
      htmlEl.style.overflow = '';
      try { sessionStorage.setItem('fb-intro', '1'); } catch (e) { /* modo privado */ }
      window.setTimeout(function () {
        if (intro.parentNode) { intro.parentNode.removeChild(intro); }
      }, 1100);
    };

    window.setTimeout(cerrarIntro, 3200);
    intro.addEventListener('click', cerrarIntro);
    window.addEventListener('keydown', cerrarIntro, { once: true });
    window.addEventListener('wheel', cerrarIntro, { once: true, passive: true });
    window.addEventListener('touchstart', cerrarIntro, { once: true, passive: true });
  }

  /* ---------- 1. Menú móvil ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.classList.toggle('nav-open', open);
    });

    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('nav-open');
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('nav-open');
        toggle.focus();
      }
    });
  }

  /* ---------- 2. Cabecera al hacer scroll ---------- */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- 3. Animaciones de aparición ---------- */
  var revealables = document.querySelectorAll('.reveal');
  if (revealables.length) {
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

      revealables.forEach(function (el) { observer.observe(el); });

      // Red de seguridad: si a los 3 s el observador no ha revelado nada
      // (pestaña en segundo plano, navegador antiguo), se muestra todo.
      window.setTimeout(function () {
        if (!document.querySelector('.reveal.is-visible')) {
          revealables.forEach(function (el) { el.classList.add('is-visible'); });
        }
      }, 3000);
    } else {
      revealables.forEach(function (el) { el.classList.add('is-visible'); });
    }
  }

  /* ---------- 4. Filtros de galería ---------- */
  var filters = document.querySelectorAll('.gallery-filters button');
  var items = Array.prototype.slice.call(document.querySelectorAll('.gallery-item'));

  if (filters.length && items.length) {
    filters.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.dataset.filter;

        filters.forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });

        items.forEach(function (item) {
          var show = cat === 'todos' || item.dataset.category === cat;
          item.classList.toggle('is-hidden', !show);
        });
      });
    });
  }

  /* ---------- 5. Lightbox de galería ---------- */
  var lightbox = document.querySelector('.lightbox');

  if (lightbox && items.length) {
    var lbImage = lightbox.querySelector('img');
    var lbCaption = lightbox.querySelector('.lightbox__caption');
    var current = 0;
    var lastFocus = null;

    var visibleItems = function () {
      return items.filter(function (i) { return !i.classList.contains('is-hidden'); });
    };

    var render = function () {
      var list = visibleItems();
      if (!list.length) { return; }
      current = (current + list.length) % list.length;
      var item = list[current];
      var img = item.querySelector('img');
      var caption = item.querySelector('figcaption');
      lbImage.src = img.dataset.full || img.src;
      lbImage.alt = img.alt;
      lbCaption.textContent = caption ? caption.textContent.trim() : '';
    };

    var open = function (item) {
      lastFocus = document.activeElement;
      current = visibleItems().indexOf(item);
      render();
      lightbox.classList.add('is-open');
      document.body.classList.add('nav-open');
      lightbox.querySelector('.lightbox__close').focus();
    };

    var close = function () {
      lightbox.classList.remove('is-open');
      document.body.classList.remove('nav-open');
      if (lastFocus) { lastFocus.focus(); }
    };

    items.forEach(function (item) {
      item.addEventListener('click', function () { open(item); });
    });

    lightbox.querySelector('.lightbox__close').addEventListener('click', close);
    lightbox.querySelector('.lightbox__prev').addEventListener('click', function () { current -= 1; render(); });
    lightbox.querySelector('.lightbox__next').addEventListener('click', function () { current += 1; render(); });

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) { close(); }
    });

    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('is-open')) { return; }
      if (e.key === 'Escape') { close(); }
      if (e.key === 'ArrowLeft') { current -= 1; render(); }
      if (e.key === 'ArrowRight') { current += 1; render(); }
    });
  }

  /* ---------- 6. Formulario de contacto → WhatsApp ----------
     La demo no dispone de servidor: el formulario compone el mensaje
     y lo abre directamente en WhatsApp. Si en producción se prefiere
     envío por correo, sustituir por un endpoint real (Formspree, PHP, etc.).
  ---------------------------------------------------------------- */
  var form = document.querySelector('form[data-whatsapp]');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var data = new FormData(form);
      var lines = [
        'Hola Flora Botánica, escribo desde la web.',
        '',
        'Nombre: ' + (data.get('nombre') || '—'),
        'Teléfono: ' + (data.get('telefono') || '—'),
        'Tipo de encargo: ' + (data.get('servicio') || '—'),
        'Fecha deseada: ' + (data.get('fecha') || 'Sin definir'),
        '',
        'Mensaje: ' + (data.get('mensaje') || '—')
      ];

      var url = form.dataset.whatsapp + '?text=' + encodeURIComponent(lines.join('\n'));
      window.open(url, '_blank', 'noopener');
    });
  }

  /* ---------- 7. Año actual en el pie ---------- */
  var year = document.querySelector('[data-year]');
  if (year) { year.textContent = new Date().getFullYear(); }
})();
