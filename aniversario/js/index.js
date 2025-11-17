 // Crear corazones flotantes que suben
        function createHearts() {
            const heartsContainer = document.getElementById('hearts');
            const hearts = ['❤️', '💖', '💕', '💗', '💓', '💞'];
            
            for (let i = 0; i < 25; i++) {
                const heart = document.createElement('div');
                heart.className = 'heart';
                heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
                heart.style.left = Math.random() * 100 + 'vw';
                heart.style.animationDelay = Math.random() * 6 + 's';
                heart.style.animationDuration = (Math.random() * 3 + 4) + 's'; // Duración variable
                heart.style.fontSize = (Math.random() * 1 + 1) + 'rem';
                heartsContainer.appendChild(heart);
            }
        }

        // Crear corazones continuamente
        function createContinuousHearts() {
            const heartsContainer = document.getElementById('hearts');
            const hearts = ['❤️', '💖', '💕', '💗', '💓'];
            
            setInterval(() => {
                const heart = document.createElement('div');
                heart.className = 'heart';
                heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
                heart.style.left = Math.random() * 100 + 'vw';
                heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
                heart.style.fontSize = (Math.random() * 1 + 1) + 'rem';
                heartsContainer.appendChild(heart);
                
                // Eliminar el corazón después de que termine la animación
                setTimeout(() => {
                    if (heart.parentNode) {
                        heart.parentNode.removeChild(heart);
                    }
                }, 6000);
            }, 500); // Crear un corazón cada 500ms
        }

        // Inicializar efectos
        document.addEventListener('DOMContentLoaded', function() {
            createHearts(); // Corazones iniciales
            createContinuousHearts(); // Corazones continuos
        });

// Carrusel de frases
const phrases = document.querySelectorAll('.phrase');
let currentPhrase = 0;

function changePhrase() {
    // Quitar clase active de la frase actual
    phrases[currentPhrase].classList.remove('active');
    
    // Avanzar al siguiente índice
    currentPhrase = (currentPhrase + 1) % phrases.length;
    
    // Agregar clase active a la nueva frase
    phrases[currentPhrase].classList.add('active');
}

// Cambiar frase cada 4 segundos
setInterval(changePhrase, 4000);