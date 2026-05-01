/**
 * script.js — Seoul Bites
 * Gestion : filtres menu, formulaire réservation, validation
 */

// ─── Filtres menu ──────────────────────────────────────────────────────────

const filtresBtns = document.querySelectorAll('.filtre-btn');
const menuCards   = document.querySelectorAll('.menu-card');

/* Applique le filtre sélectionné sur les cartes du menu */
filtresBtns.forEach(btn => {
  btn.addEventListener('click', () => {

    /* Retire la classe active de tous les boutons */
    filtresBtns.forEach(b => b.classList.remove('active'));

    /* Active le bouton cliqué */
    btn.classList.add('active');

    const filtre = btn.dataset.filtre;

    menuCards.forEach(card => {
      if (filtre === 'tous' || card.dataset.categorie === filtre) {
        /* Affiche la carte avec une animation douce */
        card.style.display = 'block';
        card.style.animation = 'fadeIn 0.3s ease';
      } else {
        /* Cache la carte */
        card.style.display = 'none';
      }
    });
  });
});

// ─── Formulaire réservation ────────────────────────────────────────────────

const form = document.getElementById('reservation-form');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nom      = document.getElementById('nom').value.trim();
    const email    = document.getElementById('email').value.trim();
    const date     = document.getElementById('date').value;
    const personnes = document.getElementById('personnes').value;
    const msg      = document.getElementById('form-msg');

    /* Réinitialise le message */
    msg.className = '';
    msg.style.display = 'none';

    /* ── Validation des champs ── */
    const erreurs = [];

    /* Vérifie les champs obligatoires */
    if (!nom) erreurs.push('Veuillez entrer votre nom.');
    if (!email) erreurs.push('Veuillez entrer votre email.');
    if (!date) erreurs.push('Veuillez choisir une date.');
    if (!personnes) erreurs.push('Veuillez indiquer le nombre de personnes.');

    /* Vérifie le format de l'email */
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email && !regexEmail.test(email)) {
      erreurs.push('L\'adresse email n\'est pas valide.');
    }

    /* Vérifie que la date n'est pas dans le passé */
    if (date) {
      const dateChoisie  = new Date(date);
      const aujourdhui   = new Date();
      aujourdhui.setHours(0, 0, 0, 0);
      if (dateChoisie < aujourdhui) {
        erreurs.push('La date de réservation ne peut pas être dans le passé.');
      }
    }

    /* ── Affiche les erreurs ou le succès ── */
    if (erreurs.length > 0) {
      msg.className = 'error';
      msg.textContent = erreurs[0]; /* Affiche la première erreur */
      msg.style.display = 'block';
      return;
    }

    /* Succès : affiche le message de confirmation */
    msg.className = 'success';
    msg.textContent = `Merci ${nom} ! Votre réservation pour le ${formatDate(date)} est bien enregistrée. Nous vous confirmerons par email.`;
    msg.style.display = 'block';

    /* Réinitialise le formulaire après 4 secondes */
    setTimeout(() => {
      form.reset();
      msg.style.display = 'none';
    }, 5000);

  });
}

// ─── Utilitaire : formate la date en français ──────────────────────────────

function formatDate(dateStr) {
  /* Transforme "2025-06-15" en "15 juin 2025" */
  const date = new Date(dateStr);
  return date.toLocaleDateString('fr-FR', {
    day:   'numeric',
    month: 'long',
    year:  'numeric'
  });
}

// ─── Animation fadeIn (utilisée par le filtre menu) ───────────────────────

const style = document.createElement('style');
style.textContent = `
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(8px); }
    to   { opacity: 1; transform: translateY(0);   }
  }
`;
document.head.appendChild(style);