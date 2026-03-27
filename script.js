// 1. Efecto de Menú Pegajoso (Sticky Navbar con Glassmorphism)
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// 2. Efecto de Máquina de Escribir (Typewriter)
const textElement = document.getElementById('typewriter');
const words = ["Desarrolladora Web", "Ilustradora Digital"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        textElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        textElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    // Velocidad del tipeo
    let typeSpeed = isDeleting ? 50 : 100;

    // Lógica para pausar, borrar y cambiar de palabra
    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 2000; // Pausa al terminar de escribir la palabra
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length; // Pasa a la siguiente palabra
        typeSpeed = 500; // Pausa antes de empezar a escribir la nueva
    }

    setTimeout(typeEffect, typeSpeed);
}

// Iniciar el efecto al cargar la página
document.addEventListener("DOMContentLoaded", () => {
    typeEffect();
});