const noBtn = document.querySelector('.no');
const form = document.querySelector('form');
const yesBtn = document.querySelector('.yes');
const btnContainer = document.querySelector('.btn');

// 1️⃣ Calcul Espacement Géométrique Parfait
// Formule : (LargeurForm - LargeurYes - LargeurNo) / 3
const gap = (form.clientWidth - yesBtn.offsetWidth - noBtn.offsetWidth) / 3;

// Positionner le conteneur du bouton YES
// On suppose que le conteneur démarre à 0, donc left = gap
btnContainer.style.left = gap + 'px';

// Positionner le bouton NO
// Gap + LargeurYes + Gap
const initialLeft = (gap + yesBtn.offsetWidth + gap) + 'px';

// Position Verticale (alignée avec le bouton Yes)
const initialTop = (btnContainer.offsetTop + yesBtn.offsetTop) + 'px';

/* 1️⃣ Position initiale */
noBtn.style.left = initialLeft;
noBtn.style.top = initialTop;

let returnTimer;

// Fonction pour rentrer à la maison
function returnHome() {
    noBtn.classList.add('returning');
    noBtn.style.left = initialLeft;
    noBtn.style.top = initialTop;
}

// 2️⃣ Interaction Click YES
yesBtn.addEventListener('click', () => {
    document.querySelector('h1').innerText = "I knew it!";

    // Cacher les boutons
    btnContainer.style.display = 'none';
    noBtn.style.display = 'none';
});

// 2️⃣ Écouter le mouvement de la souris (GLOBAL sur document)
document.addEventListener('mousemove', (e) => {
    // Annuler le retour si la souris bouge
    clearTimeout(returnTimer);
    noBtn.classList.remove('returning');

    const formRect = form.getBoundingClientRect();

    // Position de la souris RELATIVE au form
    const mouseX = e.clientX - formRect.left;
    const mouseY = e.clientY - formRect.top;

    // Position du centre du bouton
    const btnX = noBtn.offsetLeft + noBtn.offsetWidth / 2;
    const btnY = noBtn.offsetTop + noBtn.offsetHeight / 2;

    // Vecteur souris -> bouton
    const dx = btnX - mouseX;
    const dy = btnY - mouseY;

    const distance = Math.hypot(dx, dy);

    // Rayon de détection
    const detectionRadius = 250;

    // Si la souris est trop proche
    if (distance < detectionRadius && distance > 0) {

        // Vitesse proportionnelle
        const speed = (detectionRadius - distance) * 0.6;

        // 🔹 Angle de fuite (opposé à la souris)
        let angle = Math.atan2(dy, dx);

        // 🔹 Déviation aléatoire limitée (max 30°)
        const degDeviation = 30;
        const radDeviation = (degDeviation * Math.PI) / 180;

        const randomOffset = (Math.random() - 0.5) * 2 * radDeviation;

        const finalAngle = angle + randomOffset;

        // 🔹 Calcul du déplacement
        const moveX = Math.cos(finalAngle) * speed;
        const moveY = Math.sin(finalAngle) * speed;

        // 🔹 Nouvelle position cible
        let newLeft = noBtn.offsetLeft + moveX;
        let newTop = noBtn.offsetTop + moveY;

        // 🔒 Limites du form (CLAMP)
        const maxLeft = form.clientWidth - noBtn.offsetWidth;
        const maxTop = form.clientHeight - noBtn.offsetHeight;

        newLeft = Math.max(0, Math.min(maxLeft, newLeft));
        newTop = Math.max(0, Math.min(maxTop, newTop));

        // 🔹 Appliquer la position directement
        noBtn.style.left = newLeft + 'px';
        noBtn.style.top = newTop + 'px';
    }

    // Programmer le retour après 5 secondes d'inactivité
    returnTimer = setTimeout(returnHome, 5000);
});

// 3️⃣ Floating Hearts Generator
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤';

    // Random Position
    heart.style.left = Math.random() * 100 + 'vw';

    // Random Size
    const size = Math.random() * 20 + 10 + 'px'; // 10px to 30px
    heart.style.fontSize = size;

    // Random Animation Duration
    const duration = Math.random() * 3 + 3 + 's'; // 3s to 6s
    heart.style.animationDuration = duration;

    document.body.appendChild(heart);

    // Remove after animation
    setTimeout(() => {
        heart.remove();
    }, 6000);
}

// Generate hearts every 300ms
setInterval(createHeart, 300);
