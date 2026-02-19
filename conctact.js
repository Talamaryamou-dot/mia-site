const bouton = document.getElementById('btnEnvoyer');
const nom = document.querySelector('input[type="text"]');
const email = document.querySelector('input[type="email"]');
const message = document.querySelector('textarea');

bouton.addEventListener('click', function() {
    if (nom.value === '' || email.value === '' || message.value === '') {
        alert(' Erreur : Veuillez remplir tous les champs !');
    } else {
        alert(' Message envoyé avec succès !');
        nom.value = '';
        email.value = '';
        message.value = '';
    }
});