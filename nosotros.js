document.addEventListener('DOMContentLoaded', function() {
const hamburger = document.querySelector('.hamburger-menu');
const navLinks = document.querySelector('.links');

hamburger.addEventListener('click', function() {
    navLinks.classList.toggle('active');
});
});

//Mostrar/Ocultar detalle de valores
const toggleButtons = document.querySelectorAll('.toggle-details-btn');

toggleButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Acceder al elemento padre (.value-item)
        const valueItem = this.closest('.value-item');
        // Acceder al div con los detalles extra dentro de ese value-item
        const extraDetails = valueItem.querySelector('.extra-details');

        // Estructura de control: Si los detalles están visibles, ocultarlos; si están ocultos, mostrarlos
        if (extraDetails.style.display === 'none' || extraDetails.style.display === '') {
            extraDetails.style.display = 'block'; // Mostrar
            this.textContent = 'Ver menos'; // Cambiar texto del botón
        } else {
            extraDetails.style.display = 'none'; // Ocultar
            this.textContent = 'Ver más'; // Cambiar texto del botón
        }
    });
});
 