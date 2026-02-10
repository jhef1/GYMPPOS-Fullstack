// Objeto para almacenar los datos del producto actual
let productoActual = null;

// Base de datos de productos
const productos = {
    1: {
        id: 1,
        nombre: "BE ONE GNM",
        precio: 149900,
        imagen: "img/BE ONE GNM.jpg",
        caracteristicas: [
            "Proteína de suero de leche de alta calidad",
            "24g de proteína por porción",
            "Bajo en carbohidratos",
            "Excelente sabor"
        ]
    },
    2: {
        id: 2,
        nombre: "LA WEY FITMAFIA",
        precio: 24900,
        imagen: "img/LA WEY FITMAFIA.jpg",
        caracteristicas: [
            "Alta concentración de proteína",
            "Fácil digestión",
            "Sabores deliciosos",
            "Ideal para post-entrenamiento"
        ]
    },
    3:{
        id: 3,
        nombre: "ISOPURE ZERO LOW CARB",
        precio: 125000,
        imagen: "img/ISOPURE ZERO LOW CARB.jpg",
        caracteristicas: ["0 carbohidratos", "Alta pureza", "Ideal para definición"]
    },
    4:{
        id: 4,
        nombre: "ISO SENSATION 93",
        precio: 209000,
        imagen: "img/ISO SENSATION 93.jpg",
        caracteristicas: ["93% proteína", "Enzimas digestivas", "Rápida absorción"]
    },
    5:{
        id: 5,
        nombre: "PROTON WHEY SMARTMUSCLE",
        precio: 150000,
        imagen: "img/PROTON WHEY SMARTMUSCLE.jpg",
        caracteristicas: ["Proteína concentrada", "Aporte energético", "Sabor Chocolate"]
    },
   6:{
        id: 6,
        nombre: "PROSTAR WHEY ULTIMATE NUTRITION",
        precio: 195000,
        imagen: "img/PROSTAR WHEY ULTIMATE NUTRITION.jpg",
        caracteristicas: ["Rendimiento deportivo", "Perfil de aminoácidos", "Sabor Cookies"]
    },
    7:{
        id: 7,
        nombre: "GOLD STANDARD 100% WHEY",
        precio: 215600,
        imagen: "img/shopping.webp",
        caracteristicas: ["100% proteína", "Fácil disolución", "Sabor Vainilla"]
    },
    8:{
        id: 8,
        nombre: "GOLD STANDARD 100% WHEY OPTIMUM",
        precio: 169000,
        imagen: "img/shopping (2).webp",
        caracteristicas: ["Optimum Nutrition", "Mejor sabor", "Alta calidad"]
    }

    // Añade el resto de los productos aquí con el mismo formato
};

document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('productoModal');
    const closeBtn = document.querySelector('.close');
    
    // Función unificada para mostrar el modal
    function mostrarModal(producto) {
        const modalImagen = document.getElementById('modal-imagen');
        const modalTitulo = document.getElementById('modal-titulo');
        const modalPrecio = document.getElementById('modal-precio');
        const listaCaracteristicas = document.getElementById('modal-caracteristicas');

        if (!modal || !modalImagen || !modalTitulo || !modalPrecio || !listaCaracteristicas) {
            console.error('Faltan elementos necesarios para el modal');
            return;
        }

        // Guardar el producto actual
        productoActual = producto;

        // Configurar la imagen
        modalImagen.src = producto.imagen;
        modalImagen.alt = producto.nombre;
        modalImagen.style.width = '100%';
        modalImagen.style.height = 'auto';
        modalImagen.style.borderRadius = '10px';
        modalImagen.style.objectFit = 'cover';

        // Configurar título y precio
        modalTitulo.textContent = producto.nombre;
        modalPrecio.textContent = `Precio: $${producto.precio.toLocaleString()}`;

        // Configurar características
        listaCaracteristicas.innerHTML = '';
        if (producto.caracteristicas) {
            producto.caracteristicas.forEach(caracteristica => {
                const li = document.createElement('li');
                li.textContent = caracteristica;
                listaCaracteristicas.appendChild(li);
            });
        }

        // Mostrar el modal
        modal.style.display = 'block';
    }

    // Event listener para los botones "Ver opciones"
    document.querySelectorAll('.boton-compra').forEach(button => {
        button.addEventListener('click', function() {
            const productoId = this.getAttribute('data-id');
            const producto = productos[productoId];
            if (producto) {
                mostrarModal(producto);
            }
        });
    });

    // Cerrar el modal
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    // Cerrar el modal al hacer clic fuera
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Event listener para el botón de agregar al carrito
    document.getElementById('agregarAlCarritoBtn').addEventListener('click', async function() {
        if (productoActual) {
            await agregarAlCarrito(productoActual);
            modal.style.display = 'none';
        }
    });
});

// Función para agregar al carrito
async function agregarAlCarrito(producto) {
    const sesion = await verificarSesion();
    
    if (!sesion.loggedIn) {
        Swal.fire({
            title: 'Acceso Denegado',
            text: 'Debes iniciar sesión para agregar productos al carrito',
            icon: 'warning',
            showConfirmButton: true,
            confirmButtonText: 'Iniciar Sesión'
        }).then((result) => {
            if (result.isConfirmed) {
                window.location.href = 'login.php';
            }
        });
        return;
    }

    try {
        let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
        
        // Asegurarse de que el precio sea un número
        const productoConPrecioNumerico = {
            ...producto,
            precio: Number(producto.precio)
        };
        
        carrito.push(productoConPrecioNumerico);
        localStorage.setItem('carrito', JSON.stringify(carrito));
        
        actualizarContadorCarrito();
        actualizarCarritoUI();
        
        // Mostrar mensaje de éxito
        await Swal.fire({
            title: '¡Éxito!',
            text: 'Producto agregado al carrito correctamente',
            icon: 'success',
            timer: 2000,
            showConfirmButton: false,
            position: 'top-end',
            toast: true
        });
        
        // Cerrar el modal después de mostrar el mensaje
        document.getElementById('productoModal').style.display = 'none';
    } catch (error) {
        console.error('Error al agregar al carrito:', error);
        Swal.fire({
            title: 'Error',
            text: 'Hubo un problema al agregar el producto al carrito',
            icon: 'error',
            confirmButtonText: 'Aceptar'
        });
    }
}

// Eliminar esta función ya que usaremos verificarSesion() de carrito.js
// function verificarUsuario() {
//     return localStorage.getItem('usuarioLogueado') !== null;
// }

// Función para actualizar el contador del carrito
function actualizarContadorCarrito() {
    const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    const contador = document.querySelector('.carrito-contador');
    if (contador) {
        contador.textContent = carrito.length;
    }
}

// Función para actualizar el UI del carrito
function actualizarCarritoUI() {
    const carritoItems = document.getElementById('carritoItems');
    const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    let total = 0;

    if (!carritoItems) return;

    carritoItems.innerHTML = '';
    
    carrito.forEach((item, index) => {
        // Convertir el precio a número si es string
        const precioNumerico = Number(item.precio);
        
        const itemElement = document.createElement('div');
        itemElement.className = 'carrito-item';
        itemElement.innerHTML = `
            <div class="carrito-item-imagen">
                <img src="${item.imagen}" alt="${item.nombre}" style="width: 70px; height: 70px; object-fit: cover; border-radius: 8px;">
            </div>
            <div class="carrito-item-info">
                <h4>${item.nombre}</h4>
                <p>$${precioNumerico.toLocaleString('es-CO')}</p>
            </div>
            <button onclick="eliminarDelCarrito(${index})" class="btn-eliminar">
                <i class="fas fa-trash"></i>
            </button>
        `;
        carritoItems.appendChild(itemElement);
        
        total += precioNumerico;
    });

    const totalElement = document.getElementById('carritoTotal');
    if (totalElement) {
        totalElement.textContent = `$${total.toLocaleString('es-CO')}`;
    }
}

// Función para eliminar productos del carrito
function eliminarDelCarrito(index) {
    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

    carrito.splice(index, 1);
    localStorage.setItem('carrito', JSON.stringify(carrito));
    actualizarContadorCarrito();
    actualizarCarritoUI();
}

// Función para vaciar el carrito
function vaciarCarrito() {
    localStorage.setItem('carrito', JSON.stringify([]));
    actualizarContadorCarrito();
    actualizarCarritoUI();
}

// Función para verificar si el usuario está autenticado
function verificarUsuario() {
    return localStorage.getItem('usuarioLogueado') !== null;
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Inicializar contador del carrito
    actualizarContadorCarrito();
    actualizarCarritoUI();

    // Event listener para el icono del carrito
    const carritoIcon = document.querySelector('.carrito-icon');
    if (carritoIcon) {
        carritoIcon.addEventListener('click', (e) => {
            e.preventDefault();
            document.getElementById('carritoModal').style.display = 'block';
            actualizarCarritoUI();
        });
    }

    // Event listener para cerrar modales
    const closeButtons = document.querySelectorAll('.close, .close-modal');
    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            document.getElementById('productoModal').style.display = 'none';
            document.getElementById('carritoModal').style.display = 'none';
        });
    });

    // Event listener para los botones de compra
   
});