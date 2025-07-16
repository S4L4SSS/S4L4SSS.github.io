const track = document.getElementById('carouselTrack');
const slides = document.querySelectorAll('.carousel-slide');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
let currentIndex = 0;
let interval;

function updateSlidePosition() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlidePosition();
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateSlidePosition();
}

function startAutoPlay() {
    interval = setInterval(nextSlide, 3000);
}

function resetAutoPlay() {
    clearInterval(interval);
    startAutoPlay();
}

nextBtn.addEventListener('click', () => {
    nextSlide();
    resetAutoPlay();
});

prevBtn.addEventListener('click', () => {
    prevSlide();
    resetAutoPlay();
});

startAutoPlay();

//Funcionalidad de ofertas personalizadas
document.addEventListener('DOMContentLoaded', () => {
    // Arreglo de ofertas disponibles
    const ofertas = [
        "¡15% de descuento en todos los productos de la categoría 'Textiles'!",
        "Envío gratis en tu primera compra superior a S/100.",
        "Obtén un 20% de descuento en la colección 'Naturaleza Viva'.",
        "¡3x2 en almohadas seleccionadas! Lleva 3 y paga solo 2.",
        "Cupón de S/50 para compras mayores a S/250. Usa el código: HOGAR50"
    ];

    // Preguntar al usuario si desea recibir ofertas
    const quiereOfertas = confirm("¿Te gustaría recibir ofertas exclusivas de EcoHogar?");

    // Estructura de control: si el usuario acepta
    if (quiereOfertas) {
        let emailValido = false;
        let emailUsuario;

        // Bucle para asegurar que el email tenga un formato básico
        while (!emailValido) {
            emailUsuario = prompt("¡Genial! Por favor, ingresa tu correo electrónico para enviarte las ofertas:");

            // Operador lógico: verifica si el email no es nulo/vacío y contiene un '@'
            if (emailUsuario && emailUsuario.includes('@') && emailUsuario.trim() !== '') {
                emailValido = true;
                // Muestra una oferta aleatoria del arreglo
                const ofertaAleatoria = ofertas[Math.floor(Math.random() * ofertas.length)];
                alert(`¡Gracias por suscribirte, ${emailUsuario}! Aquí tienes una oferta especial: ${ofertaAleatoria} ¡Revisa tu bandeja de entrada pronto!`);
            } else {
                alert("Por favor, ingresa un correo electrónico válido. Debe contener un '@' y no estar vacío.");
                // Opcional: preguntar si quiere intentar de nuevo
                const intentarDeNuevo = confirm("¿Quieres intentar ingresar tu correo de nuevo?");
                if (!intentarDeNuevo) {
                    alert("Entendido. Puedes suscribirte más tarde desde el pie de página.");
                    break; // Sale del bucle si el usuario no quiere intentar de nuevo
                }
            }
        }
    } else {
        // Si el usuario no acepta recibir ofertas
        alert("Entendido. Si cambias de opinión, puedes suscribirte a nuestro boletín en la parte inferior de la página.");
    }
});