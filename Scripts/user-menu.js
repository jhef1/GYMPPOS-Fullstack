// Verificar sesión al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    fetch('php/check_session.php')
        .then(response => response.json())
        .then(data => {
            const userIcon = document.getElementById('userIcon');
            if (data.logged_in) {
                userIcon.innerHTML = '<i class="fas fa-user"></i> Mi Perfil';
                
                // Mostrar mensaje de bienvenida si existe
                if (data.welcome_message) {
                    Swal.fire({
                        title: data.welcome_message,
                        icon: 'success',
                        timer: 2000,
                        showConfirmButton: false
                    });
                }
            }
        });
});

// Manejo del menú desplegable
const userIcon = document.getElementById('userIcon');
const userMenu = document.getElementById('userMenu');

userIcon.addEventListener('click', function(e) {
    e.preventDefault();
    fetch('php/check_session.php')
        .then(response => response.json())
        .then(data => {
            if (data.logged_in) {
                userMenu.style.display = userMenu.style.display === 'block' ? 'none' : 'block';
                userMenu.style.top = (userIcon.offsetTop + userIcon.offsetHeight) + 'px';
                userMenu.style.left = userIcon.offsetLeft + 'px';
            } else {
                window.location.href = 'login.php';
            }
        });
});

// Cerrar el menú al hacer clic fuera
document.addEventListener('click', function(e) {
    if (!userIcon.contains(e.target) && !userMenu.contains(e.target)) {
        userMenu.style.display = 'none';
    }
});