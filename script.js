// --- FUNCIÓN PARA LA NIEVE QUE CAE ---

// Número de copos de nieve que queremos en pantalla
const NUM_COPOS = 50; 
const BODY = document.body;

function crearCopoNieve() {
    // 1. Crear el elemento DOM (un div)
    const copo = document.createElement('div');
    copo.className = 'copo-nieve';

    // 2. Definir posición, tamaño y velocidad aleatorios
    
    // Posición horizontal (de 0% a 100% del ancho)
    const startX = Math.random() * window.innerWidth; 
    copo.style.left = `${startX}px`;

    // Tamaño aleatorio para que se vea más natural
    const size = Math.random() * 3 + 3; // Tamaño entre 3px y 6px
    copo.style.width = `${size}px`;
    copo.style.height = `${size}px`;

    // Velocidad de caída aleatoria
    const duration = Math.random() * 10 + 5; // Duración entre 5s y 15s
    copo.style.animationDuration = `${duration}s`;

    // 3. Añadir el copo al cuerpo del documento
    BODY.appendChild(copo);

    // 4. Eliminar el copo después de que termine de caer
    setTimeout(() => {
        copo.remove();
    }, duration * 1000); // Convierte segundos a milisegundos
}

// 5. Crear la animación de caída (Usando CSS Keyframes, que es más eficiente)
// NOTA: Esto no es JS, pero es la regla que debe ir en el CSS para que el JS lo use.
// Ya que el JS está controlando la creación, añadiremos el keyframes al CSS dinámicamente
function crearAnimacionCSS() {
    const styleSheet = document.createElement("style");
    styleSheet.type = "text/css";
    // Define el movimiento de caída (100% es el final de la pantalla)
    styleSheet.innerHTML = `
        @keyframes caida {
            to {
                transform: translateY(100vh); /* Mueve el copo 100% de la altura de la ventana */
            }
        }
        .copo-nieve {
            animation-name: caida;
            animation-timing-function: linear; /* Caída uniforme */
            animation-iteration-count: infinite; /* Cae una y otra vez */
        }
    `;
    document.head.appendChild(styleSheet);
}


// --- INICIO DE LA NIEVE ---
crearAnimacionCSS();

// Función que crea un copo cada cierto tiempo (intervalo)
function iniciarNevada() {
    // Solo crea un copo si hay menos del número máximo
    if (document.querySelectorAll('.copo-nieve').length < NUM_COPOS) {
        crearCopoNieve();
    }
    // Llama a la función de nuevo después de 100 milisegundos
    setTimeout(iniciarNevada, 100); 
}

iniciarNevada();
// --- FUNCIONALIDAD DE CARRITO ---

// Seleccionar el elemento del contador del carrito en el menú (Carrito (0))
const carritoCountElement = document.querySelector('a[href="carrito.html"]'); 
// Seleccionar todos los botones "Personalizar Diseño"
const agregarButtons = document.querySelectorAll('.detalle-button'); 

let contadorCarrito = 0; // El contador comienza en cero

// Función para actualizar el contador y dar feedback
function actualizarCarrito(productoNombre) {
    contadorCarrito++; // Aumenta el contador en 1
    
    // 1. Actualiza el texto en el menú de navegación
    carritoCountElement.textContent = `🛒 Carrito (${contadorCarrito})`;

    // 2. Notificación simple al usuario (puedes cambiar esto por una alerta más bonita)
    console.log(`¡Se agregó "${productoNombre}" al carrito! Nuevo total: ${contadorCarrito}`);
    alert(`¡Agregaste ${productoNombre} al carrito! Total de artículos: ${contadorCarrito}`);
}

// Asignación de Eventos: Escuchar el clic en cada botón
agregarButtons.forEach(button => {
    button.addEventListener('click', (event) => {
        
        // 1. Previene que el enlace siga su URL por defecto ('#')
        event.preventDefault(); 
        
        // 2. Encuentra la tarjeta de producto más cercana (el contenedor padre)
        const productoCard = event.target.closest('.producto-card');
        
        // 3. Obtiene el nombre del producto de la etiqueta <h3>
        const productoNombre = productoCard.querySelector('h3').textContent;
        
        // 4. Llama a la función que actualiza el carrito
        actualizarCarrito(productoNombre);
    });
});

// Nota: Aquí debajo iría tu código existente para el efecto de nieve.