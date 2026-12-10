// Damas Grill : en-tête au défilement, apparitions douces et compteurs.
(function () {
  var header = document.querySelector('.header');
  function onScroll() { if (header) header.classList.toggle('scrolle', window.scrollY > 40); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  var calme = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var elements = document.querySelectorAll('.reveal');
  if (calme || !('IntersectionObserver' in window)) {
    elements.forEach(function (el) { el.classList.add('visible'); });
    return;
  }
  document.documentElement.classList.add('js-anim');
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('visible');
      e.target.querySelectorAll('[data-compteur]').forEach(compter);
      obs.unobserve(e.target);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  elements.forEach(function (el) { obs.observe(el); });

  function compter(el) {
    var fin = parseInt(el.getAttribute('data-compteur'), 10), debut = null;
    function pas(t) {
      if (!debut) debut = t;
      var p = Math.min((t - debut) / 1200, 1);
      el.textContent = Math.round(fin * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(pas);
    }
    requestAnimationFrame(pas);
  }
})();
