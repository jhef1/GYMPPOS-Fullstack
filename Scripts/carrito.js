let carrito = [];

document.addEventListener('DOMContentLoaded', () => {
    // Cargar carrito del localStorage si existe
    const carritoGuardado = localStorage.getItem('carrito');
    if (carritoGuardado) {
        carrito = JSON.parse(carritoGuardado);
        actualizarContadorCarrito();
    }

    // Verificar que los elementos existen antes de agregar event listeners
    const carritoIcon = document.querySelector('.carrito-icon');
    const cerrarCarritoBtn = document.querySelector('.cerrar-carrito');
    const carritoModal = document.getElementById('carritoModal');

    if (carritoIcon && carritoModal) {
        carritoIcon.addEventListener('click', (e) => {
            e.preventDefault();
            carritoModal.style.display = 'block';
            actualizarCarritoUI(); // Actualizar UI cuando se abre el carrito
        });
    }

    if (cerrarCarritoBtn && carritoModal) {
        cerrarCarritoBtn.addEventListener('click', () => {
            carritoModal.style.display = 'none';
        });
    }
});

// Función para verificar el estado de la sesión
async function verificarSesion() {
    try {
        const response = await fetch("php/check_session.php"); // Cambiamos la ruta a relativa desde la raíz
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log('Respuesta de verificación de sesión:', data);
        return {
            loggedIn: data.logged_in,
            userName: data.user_name
        };
    } catch (error) {
        console.error('Error al verificar sesión:', error);
        return { loggedIn: false, userName: null };
    }
}

// Función para agregar al carrito
async function agregarAlCarrito(producto) {
    const sesion = await verificarSesion();
    
    if (!sesion.loggedIn) {
        Swal.fire({
            icon: 'error',
            title: 'Acceso Denegado',
            text: 'Por favor, inicia sesión para realizar compras',
            showConfirmButton: true,
            confirmButtonText: 'Iniciar Sesión',
        }).then((result) => {
            if (result.isConfirmed) {
                window.location.href = 'login.php';
            }
        });
        return;
    }
    
    carrito.push(producto);
    localStorage.setItem('carrito', JSON.stringify(carrito));
    actualizarContadorCarrito();
    actualizarCarritoUI();
    
    Swal.fire({
        text: 'Producto agregado al carrito',
        icon: 'success',
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 3000
    });
}

function actualizarContadorCarrito() {
    const contador = document.querySelector('.carrito-contador');
    contador.textContent = carrito.length;
}

function actualizarCarritoUI() {
    const carritoItems = document.getElementById('carritoItems');
    carritoItems.innerHTML = '';
    let total = 0;

    carrito.forEach((item, index) => {
        const itemElement = document.createElement('div');
        itemElement.className = 'carrito-item';
        
        // Convertir el precio a número si no lo es
        const precio = typeof item.precio === 'number' ? item.precio : Number(item.precio);
        
        itemElement.innerHTML = `
            <img src="${item.imagen}" alt="${item.nombre}">
            <div class="carrito-item-info">
                <h4>${item.nombre}</h4>
                <p>$${precio.toLocaleString('es-CO')}</p>
            </div>
            <div class="carrito-item-acciones">
                <button onclick="eliminarDelCarrito(${index})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        carritoItems.appendChild(itemElement);
        total += precio;
    });

    document.getElementById('carritoTotal').textContent = `$${total.toLocaleString('es-CO')}`;
}

function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    localStorage.setItem('carrito', JSON.stringify(carrito));
    actualizarContadorCarrito();
    actualizarCarritoUI();
    
    Swal.fire({
        text: 'Producto eliminado del carrito',
        icon: 'success',
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 3000
    });
}

function vaciarCarrito() {
    carrito = [];
    localStorage.setItem('carrito', JSON.stringify(carrito));
    actualizarContadorCarrito();
    actualizarCarritoUI();
    
    Swal.fire({
        text: 'Carrito vaciado',
        icon: 'success',
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 3000
    });
}

async function procesarCompra() {
    const sesion = await verificarSesion();
    
    if (!sesion.loggedIn) {
        Swal.fire({
            icon: 'error',
            title: 'Acceso Denegado',
            text: 'Por favor, inicia sesión para realizar compras',
            showConfirmButton: true,
            confirmButtonText: 'Iniciar Sesión',
        }).then((result) => {
            if (result.isConfirmed) {
                window.location.href = 'login.php';
            }
        });
        return;
    }

    if (carrito.length === 0) {
        Swal.fire({
            icon: 'warning',
            title: 'Carrito Vacío',
            text: 'Agrega productos antes de proceder al pago'
        });
        return;
    }

    // Redirigir a la página de pago
    window.location.href = 'pago.html';
}
    Swal.fire({
        icon: 'success',
        title: '¡Procesando compra!',
        text: `Continuando con el proceso de pago para ${sesion.userName}...`
    });
 
    