document.addEventListener('DOMContentLoaded', function() {
// Función para el menú hamburguesa (si lo tienes implementado)
const hamburger = document.querySelector('.hamburger-menu');
const navLinks = document.querySelector('.links');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', function() {
        navLinks.classList.toggle('active');
    });
}

// --- NUEVA FUNCIONALIDAD: Ventana Flotante de Oferta Destacada ---

// Referencias a elementos del DOM
const ofertaModal = document.getElementById('ofertaModal');
const closeButton = document.querySelector('.close-button');
const ofertaImagen = document.getElementById('ofertaImagen');
const ofertaTitulo = document.getElementById('ofertaTitulo');
const ofertaPrecio = document.getElementById('ofertaPrecio');
const ofertaDescripcion = document.getElementById('ofertaDescripcion');
const botonOferta = document.querySelector('.boton-oferta');

// Datos de las ofertas (simulando que vienen de una base de datos o un array)
const ofertasDelDia = [
    {
        nombre: "Silla ergonómica Pro",
        precio: "s/. 55.00 (antes s/. 60.00)",
        descripcion: "Perfecta para tu oficina en casa, con soporte lumbar avanzado.",
        imagen: "img/sillaErgonimica.avif"
    },
    {
        nombre: "Sartén de Roca Volcánica 30c",
        precio: "s/. 550.00 (antes s/. 600.00)",
        descripcion: "Cocina de manera saludable y antiadherente con este sartén premium.",
        imagen: "img/sartenVolcanico.jpg"
    },
    {
        nombre: "Kit de 2 Almohadas Cervicales",
        precio: "s/. 50.00 (antes s/. 60.00)",
        descripcion: "Descanso óptimo para tu cuello con nuestras almohadas viscoelásticas.",
        imagen: "img/almohadaCuello.jpg"
    },
    {
        nombre: "Barra de Eventos Plegable",
        precio: "s/. 50.00 (antes s/. 60.00)",
        descripcion: "Ideal para tus reuniones, fácil de montar y transportar.",
        imagen: "img/barraBar.png"
    }
];

// Obtener el día de la semana actual (0 = Domingo, 1 = Lunes, ..., 6 = Sábado)
const today = new Date();
const dayOfWeek = today.getDay(); 

let ofertaActual = {};

// Estructura condicional `switch case` para seleccionar la oferta del día
// Basamos la oferta en el día de la semana para una "oferta rotativa"
switch (dayOfWeek) {
    case 0: // Domingo
        ofertaActual = ofertasDelDia[0]; // Silla ergonómica
        break;
    case 1: // Lunes
        ofertaActual = ofertasDelDia[1]; // Sartén de roca volcánica
        break;
    case 2: // Martes
        ofertaActual = ofertasDelDia[2]; // Almohadas
        break;
    case 3: // Miércoles
        ofertaActual = ofertasDelDia[3]; // Barra de eventos
        break;
    case 4: // Jueves
        ofertaActual = ofertasDelDia[0]; // Silla ergonómica (repetir o añadir más)
        break;
    case 5: // Viernes
        ofertaActual = ofertasDelDia[1]; // Sartén de roca volcánica
        break;
    case 6: // Sábado
        ofertaActual = ofertasDelDia[2]; // Almohadas
        break;
    default:
        ofertaActual = ofertasDelDia[0]; // Oferta por defecto
}

// Rellenar el contenido del modal con la oferta seleccionada
ofertaImagen.src = ofertaActual.imagen;
ofertaTitulo.textContent = ofertaActual.nombre;
ofertaPrecio.textContent = ofertaActual.precio;
ofertaDescripcion.textContent = ofertaActual.descripcion;

// Mostrar el modal cuando la página carga
ofertaModal.style.display = 'block';

// Cerrar el modal al hacer clic en el botón de cerrar
closeButton.addEventListener('click', function() {
    ofertaModal.style.display = 'none';
});

// Cerrar el modal al hacer clic fuera del contenido del modal
window.addEventListener('click', function(event) {
    if (event.target === ofertaModal) {
        ofertaModal.style.display = 'none';
    }
});

// Redirigir o realizar acción al hacer clic en el botón de la oferta
botonOferta.addEventListener('click', function() {
    alert(`¡Dirigiéndote a la página de la ${ofertaActual.nombre}! (Esto sería una redirección real en un sitio en vivo)`);
    // Aquí podrías redirigir a la página del producto, por ejemplo:
    // window.location.href = 'pagina_del_producto.html?id=' + ofertaActual.id;
    ofertaModal.style.display = 'none'; // Ocultar el modal después de la acción
});

//Filtro de productos por categoría

const filterButtons = document.querySelectorAll('.filtro-btn'); // Selecciona todos los botones de filtro
const productListItems = document.querySelectorAll('.producto'); // Selecciona todos los elementos de producto

// Función para mostrar u ocultar productos según la categoría seleccionada
function filterProducts(category) {
    // Itera sobre todos los productos usando un `for` loop
    for (let i = 0; i < productListItems.length; i++) {
        const product = productListItems[i];
        const productCategory = product.getAttribute('data-category'); // Obtiene la categoría del producto

        // Estructura condicional: Si la categoría es 'todos' o coincide, mostrar; de lo contrario, ocultar
        if (category === 'todos' || productCategory === category) {
            product.style.display = 'flex'; // Muestra el producto (ajusta a tu CSS original, que usa flex)
        } else {
            product.style.display = 'none'; // Oculta el producto
        }
    }
}

// Añade un `eventListener` a cada botón de filtro usando `forEach`
filterButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Primero, remueve la clase 'active' de todos los botones
        filterButtons.forEach(btn => btn.classList.remove('active'));
        
        // Añade la clase 'active' al botón clicado
        this.classList.add('active');
        
        // Obtiene la categoría del botón clicado
        const selectedCategory = this.getAttribute('data-category');
        
        // Llama a la función de filtrado con la categoría seleccionada
        filterProducts(selectedCategory);
    });
});

// Inicializar: mostrar todos los productos al cargar la página
filterProducts('todos');


});