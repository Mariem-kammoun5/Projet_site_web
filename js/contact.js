// Validation du formulaire de contact
document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('contactForm');
  var erreurs = document.getElementById('erreurs');
  if (!form) { return; }

  form.addEventListener('submit', function (e) {
    var messages = [];
    var nom = form.nom.value.trim();
    var email = form.email.value.trim();
    var message = form.message.value.trim();
    var regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nom.length < 2) { messages.push('Veuillez saisir votre nom.'); }
    if (!regexEmail.test(email)) { messages.push('Adresse e-mail invalide.'); }
    if (message.length < 10) { messages.push('Le message doit contenir au moins 10 caractères.'); }

    if (messages.length > 0) {
      e.preventDefault();
      erreurs.textContent = messages.join(' ');
    } else {
      erreurs.textContent = '';
    }
  });
});
