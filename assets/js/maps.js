// Charge la carte Google Maps seulement après un clic (plus rapide, et aucun cookie Google avant accord).
document.querySelectorAll('[data-maps]').forEach(function (bloc) {
  var bouton = bloc.querySelector('button');
  if (!bouton) return;
  bouton.addEventListener('click', function () {
    var f = document.createElement('iframe');
    f.src = 'https://www.google.com/maps?q=' + encodeURIComponent(bloc.getAttribute('data-maps')) + '&output=embed';
    f.title = 'Plan d’accès Google Maps';
    f.loading = 'lazy';
    f.referrerPolicy = 'no-referrer-when-downgrade';
    bloc.innerHTML = '';
    bloc.classList.add('ouverte');
    bloc.appendChild(f);
  });
});
