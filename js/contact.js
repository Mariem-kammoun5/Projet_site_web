// Validation du formulaire de contact, puis ouverture de l'application mail
document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('contactForm');
  var erreurs = document.getElementById('erreurs');
  if (!form) { return; }

  form.addEventListener('submit', function (e) {
    // On bloque toujours l'envoi classique du formulaire
    e.preventDefault();

    var messages = [];
    var nom = form.nom.value.trim();
    var email = form.email.value.trim();
    var sujet = form.sujet.value;
    var message = form.message.value.trim();
    var regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nom.length < 2) { messages.push('Veuillez saisir votre nom.'); }
    if (!regexEmail.test(email)) { messages.push('Adresse e-mail invalide.'); }
    if (message.length < 10) { messages.push('Le message doit contenir au moins 10 caractères.'); }

    if (messages.length > 0) {
      erreurs.textContent = messages.join(' ');
      return;
    }

    erreurs.textContent = '';
    // Prépare un e-mail déjà rempli et l'ouvre dans l'application mail
    var corps = 'Nom : ' + nom + '\nE-mail : ' + email + '\n\n' + message;
    window.location.href = 'mailto:mariem.kammoun@iit.ens.tn'
      + '?subject=' + encodeURIComponent('[Site web] ' + sujet)
      + '&body=' + encodeURIComponent(corps);
  });
});