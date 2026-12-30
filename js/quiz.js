
var reponses = [0, 1, 2, 0, 1, 2, 1, 0, 2, 1, 1, 0]; // Le tableau des bonnes réponses
document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('quizForm');
  var zone = document.getElementById('resultat');
  if (!form) { return; }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var questions = form.querySelectorAll('fieldset.question');
    var score = 0;
    var sansReponse = 0;
    var liste = document.createElement('ol'); // une liste vide pour la correction

    questions.forEach(function (fs, i) {
      var choix = fs.querySelector('input:checked');
      var labels = fs.querySelectorAll('label');
      var bonne = labels[reponses[i]].textContent.trim();
      var juste = choix !== null && Number(choix.value) === reponses[i];
      if (choix === null) { sansReponse++; }
      if (juste) { score++; }
      fs.classList.toggle('juste', juste);
      fs.classList.toggle('faux', !juste);

      var li = document.createElement('li');
      li.textContent = (juste ? '✔ ' : '✘ ') + 'Réponse correcte : ' + bonne;
      li.className = juste ? 'ok' : 'ko';
      liste.appendChild(li);
    });

    var total = questions.length;
    var note = document.createElement('p');
    note.className = 'note';
    note.textContent = 'Votre note : ' + score + ' / ' + total +
      ' (' + Math.round(score / total * 20 * 100) / 100 + ' / 20)';

    var appreciation = document.createElement('p');
    if (score >= total * 0.8) { appreciation.textContent = 'Excellent travail !'; }
    else if (score >= total * 0.5) { appreciation.textContent = 'Bien, continuez à réviser !'; }
    else { appreciation.textContent = 'Revoyez les chapitres du cours et réessayez.'; }

    var titre = document.createElement('h3');
    titre.textContent = 'Correction';
    // L'affichage
    zone.innerHTML = '';
    zone.appendChild(note);
    if (sansReponse > 0) {
      var avert = document.createElement('p');
      avert.textContent = sansReponse + ' question(s) sans réponse.';
      zone.appendChild(avert);
    }
    zone.appendChild(appreciation);
    zone.appendChild(titre);
    zone.appendChild(liste);
    zone.scrollIntoView({ behavior: 'smooth' });
  });

  form.addEventListener('reset', function () {
    zone.innerHTML = '';
    form.querySelectorAll('fieldset.question').forEach(function (fs) {
      fs.classList.remove('juste', 'faux');
    });
  });
});
