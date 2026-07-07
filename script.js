const ecran = document.getElementById('ecran');
const buttons = document.querySelectorAll('.buttons button:not([onclick])');

// pour afficher tout les boutons à l'écran
buttons.forEach(bouton => {
    bouton.addEventListener('click', () => {
        ecran.value += bouton.textContent.trim();
    });
});

// pour le touch AC
function effacerTout() {
    ecran.value = '';
}

// pour le touche DEL
function supprimer() {
    ecran.value = ecran.value.slice(0, -1);
}

// pour le touche égale '='
function resultat() {
    if (ecran.value.trim() === "") return;
    try {
        ecran.value = eval(ecran.value);
    }
    catch (error) {
        ecran.value = "Erreur";
    }
};

// affiche les touches cliquer sur le clavier d'un ordinateur
window.addEventListener('keydown', (evenement) => {
    const touche = evenement.key;

    const caractere = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '%', '/', '*', '-', '+', '.',];

    if (caractere.includes(touche)) {
        evenement.preventDefault();
        ecran.value += touche;
    }
    else if (touche === 'Enter' || touche === '=') {
        evenement.preventDefault();
        resultat();
    }
    else if (touche === 'Backspace') {
        evenement.preventDefault();
        supprimer();
    }
    else if (touche === 'Escape') {
        evenement.preventDefault();
        effacerTout();
    }
});