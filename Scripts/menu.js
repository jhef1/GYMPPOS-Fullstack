document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menu-toggle');
    const menu = document.getElementById('menu');
    let isOpen = false;

    menuToggle.addEventListener('click', function() {
        isOpen = !isOpen;
        menu.classList.toggle('active');
        
        // Cambiar el ícono del menú
        menuToggle.innerHTML = isOpen ? '✕' : '☰';
        
        // Animar los elementos del menú
        if(isOpen) {
            const menuItems = menu.querySelectorAll('li');
            menuItems.forEach((item, index) => {
                item.style.animationDelay = `${index * 0.1}s`;
            });
        }
    });

    // Cerrar menú al hacer clic en un enlace
    const menuLinks = menu.querySelectorAll('a');
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('active');
            menuToggle.innerHTML = '☰';
            isOpen = false;
        });
    });

    // Cerrar menú al hacer clic fuera
    document.addEventListener('click', (e) => {
        if (!menu.contains(e.target) && !menuToggle.contains(e.target) && isOpen) {
            menu.classList.remove('active');
            menuToggle.innerHTML = '☰';
            isOpen = false;
        }
    });
});







// contador de estadísticas

