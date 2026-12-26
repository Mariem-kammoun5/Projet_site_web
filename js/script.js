document.addEventListener('DOMContentLoaded', function () {
  // Menu déroulant sur mobile
  var bouton = document.querySelector('.menu-toggle');
  var menu = document.getElementById('menu');
  if (bouton && menu) {
    bouton.addEventListener('click', function () {
      var ouvert = menu.classList.toggle('ouvert');
      bouton.setAttribute('aria-expanded', ouvert);
    });
  }
});
