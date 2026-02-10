function abrirFormulario() {
    document.getElementById('formularioSuscripcion').classList.add('mostrar');
}

function cerrarFormulario() {
    document.getElementById('formularioSuscripcion').classList.remove('mostrar');
}

// Cerrar el formulario si se hace clic fuera de él
document.addEventListener('DOMContentLoaded', function() {
    const formulario = document.getElementById('formularioSuscripcion');
    formulario.addEventListener('click', function(e) {
        if (e.target === formulario) {
            cerrarFormulario();
        }
    });
});




    const contadores = document.querySelectorAll('.contador');

    contadores.forEach(contador => {
        const actualizar = () => {
            const objetivo = +contador.getAttribute('data-target');
            const actual = +contador.innerText;
            const incremento = Math.ceil(objetivo / 100);

            if (actual < objetivo) {
                contador.innerText = actual + incremento;
                setTimeout(actualizar, 20);
            } else {
                contador.innerText = `+${objetivo}`; // Añade el símbolo +
            }
        };

        actualizar();
    });












