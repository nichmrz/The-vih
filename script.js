// --- ANIMACIONES DE ENTRADA ---
document.addEventListener('DOMContentLoaded', () => {
    // Esto asegura que las animaciones de entrada se reinicien al usar el botón de "atrás" del navegador
    const animatedElements = document.querySelectorAll('.hero-content, .page-content, .stagger > *, .nav-grid.stagger .nav-item');
    animatedElements.forEach(el => {
        el.style.animation = 'none';
        el.offsetHeight; // Truco para forzar el reflow
        el.style.animation = '';
    });
});


// --- EASTER EGGS ---

// 1. Easter Egg Oculto (Konami Code)
const konamiCode = [
    'arrowup', 'arrowup',
    'arrowdown', 'arrowdown',
    'arrowleft', 'arrowright',
    'arrowleft', 'arrowright',
    'b', 'a'
];
let konamiUserInput = [];

// 2. Easter Egg Fácil (Click en título)
const title = document.querySelector('.hero-content h1');
let clickCount = 0;

if (title) {
    title.addEventListener('click', () => {
        clickCount++;
        if (clickCount === 5) {
            console.log('Easy easter egg activated!');
            document.body.classList.add('easy-egg-activated');
            alert('¡Has encontrado una sorpresa!');
            clickCount = 0; // Resetear contador
        }
    });
}

// 3. Nyan Cat Escondido
const hiddenNyan = document.getElementById('hidden-nyan');
if (hiddenNyan) {
    hiddenNyan.addEventListener('click', (e) => {
        e.preventDefault(); // Prevenir que el summary se abra/cierre
        e.stopPropagation(); // Prevenir que el summary se abra/cierre

        console.log('Nyan Cat activated!');
        const flyingNyan = hiddenNyan.cloneNode(true);
        flyingNyan.classList.add('nyan-activated');
        document.body.appendChild(flyingNyan);

        flyingNyan.addEventListener('animationend', () => {
            flyingNyan.remove();
        }, { once: true });
    });
}

// Listener global para las teclas
document.addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase();

    // Lógica para el Konami Code
    konamiUserInput.push(key);
    konamiUserInput.splice(-konamiCode.length - 1, konamiUserInput.length - konamiCode.length);

    if (konamiUserInput.join('') === konamiCode.join('')) {
        console.log('Konami code activated!');
        if (title) {
            title.classList.add('konami-activated');
            alert('¡Has encontrado el easter egg secreto!');
        }
        konamiUserInput = []; // Limpiar para evitar reactivación
    }
});