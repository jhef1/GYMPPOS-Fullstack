document.addEventListener('DOMContentLoaded', () => {
    // Cargar datos del carrito
    const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    const detallesPedido = document.getElementById('detallesPedido');
    const totalPedido = document.getElementById('totalPedido');
    
    // Mostrar detalles del pedido
    let total = 0;
    carrito.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.innerHTML = `
            <p>${item.nombre} - $${item.precio.toLocaleString('es-CO')}</p>
        `;
        detallesPedido.appendChild(itemElement);
        total += item.precio;
    });
    
    totalPedido.textContent = `$${total.toLocaleString('es-CO')}`;

    // Selección de método de pago
    const metodoPagoOptions = document.querySelectorAll('.metodo-pago-option');
    metodoPagoOptions.forEach(option => {
        option.addEventListener('click', () => {
            metodoPagoOptions.forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');
        });
    });

    // Manejar envío del formulario
    document.getElementById('pagoForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const metodoPagoSeleccionado = document.querySelector('.metodo-pago-option.selected');
        if (!metodoPagoSeleccionado) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Por favor selecciona un método de pago'
            });
            return;
        }

        // Mostrar animación de carga
        document.querySelector('.loading-overlay').style.display = 'flex';

        // Simular procesamiento
        setTimeout(() => {
            document.querySelector('.loading-overlay').style.display = 'none';
            
            // Limpiar carrito
            localStorage.setItem('carrito', JSON.stringify([]));

            // Mostrar mensaje de éxito
            Swal.fire({
                icon: 'success',
                title: '¡Gracias por tu compra!',
                text: 'Tu pedido ha sido procesado exitosamente',
                confirmButtonText: 'Volver a la tienda'
            }).then((result) => {
                if (result.isConfirmed) {
                    window.location.href = 'Tienda.php';
                }
            });
        }, 2000);
    });
});