

document.addEventListener("DOMContentLoaded", function () {
    const audio = document.getElementById("background-music");
    const testimonialSection = document.querySelector('.testimonials');
    let isPlaying = false;

    function updateAudioVolume() {
        if (!testimonialSection || !audio) return;
        
        const sectionRect = testimonialSection.getBoundingClientRect();
        const viewportHeight = window.innerHeight;

        if (sectionRect.top < viewportHeight && sectionRect.bottom > 0) {
            if (!isPlaying) {
                audio.volume = 0.2;
                audio.play().catch(error => {
                    console.log("El navegador bloqueó la reproducción automática. Espera interacción del usuario.");
                });
                isPlaying = true;
            }

            // Calcula el volumen basado en la visibilidad de la sección
            const visibility = Math.min(1, Math.max(0, 1 - Math.abs(sectionRect.top / viewportHeight)));
            const adjustedVolume = 0.2 + (0.7 * visibility);
            audio.volume = adjustedVolume;
        } else {
            audio.pause();
            isPlaying = false;
        }
    }

    
    window.addEventListener("scroll", updateAudioVolume);
    updateAudioVolume();
});






        
        






// Funcionalidad del carrusel de testimonios
document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.testimonial-slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentSlide = 0;

    // Ocultar todos los slides excepto el primero
    slides.forEach((slide, index) => {
        if (index !== 0) {
            slide.style.transform = 'translateX(100%)';
            slide.style.opacity = '0';
            slide.style.visibility = 'hidden';
        } else {
            slide.classList.add('active');
        }
    });

    function updateSlides(direction) {
        const current = slides[currentSlide];
        current.classList.remove('active');
        current.style.transform = direction === 'next' ? 'translateX(-100%)' : 'translateX(100%)';
        current.style.opacity = '0';
        current.style.visibility = 'hidden';

        currentSlide = direction === 'next' ? 
            (currentSlide + 1) % slides.length : 
            (currentSlide - 1 + slides.length) % slides.length;

        const next = slides[currentSlide];
        next.style.transform = 'translateX(0)';
        next.style.opacity = '1';
        next.style.visibility = 'visible';
        next.classList.add('active');
    }

    // Auto rotación
    let interval = setInterval(() => updateSlides('next'), 5000);

    // Event listeners para los botones
    prevBtn.addEventListener('click', () => {
        clearInterval(interval);
        updateSlides('prev');
        interval = setInterval(() => updateSlides('next'), 5000);
    });

    nextBtn.addEventListener('click', () => {
        clearInterval(interval);
        updateSlides('next');
        interval = setInterval(() => updateSlides('next'), 5000);
    });

    // Pausar la rotación automática cuando el mouse está sobre el carrusel
    
});







    
    


        