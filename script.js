document.addEventListener('DOMContentLoaded', () => {

    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    const icon = navToggle.querySelector('i');

    // Abre y cierra el menú móvil
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');

        // Cambia el icono de hamburguesa a una 'X' y viceversa
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });


    // =======================================================
    // ===== CÓDIGO PARA SCROLL SUAVE INTELIGENTE =====
    // =======================================================
    // Seleccionamos TODOS los enlaces del navbar (incluyendo el logo)
    document.querySelectorAll('.navbar a[href^="#"]').forEach(link => {
        link.addEventListener('click', (event) => {
            
            // 1. Prevenimos el salto brusco que viene por defecto
            event.preventDefault();

            // 2. Obtenemos el ID del destino (ej: "#services")
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            // 3. Obtenemos la altura del navbar fijo
            const navBarHeight = document.querySelector('.navbar').offsetHeight;
            
            // 4. Calculamos la posición final (posición del elemento MENOS la altura del navbar)
            const targetPosition = targetElement.offsetTop - navBarHeight;

            // 5. Hacemos el scroll suave a esa posición
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth' /* <-- Esta es la orden que ahora SÍ funcionará */
            });

            // 6. Cerramos el menú móvil (si estaba abierto)
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });


    // =======================================================
    // ===== CÓDIGO PARA ANIMAR AL HACER SCROLL =====
    // =======================================================

    const observerOptions = {
        root: null, // Observa en relación al viewport
        rootMargin: '0px',
        threshold: 0.1 // Se activa cuando el 10% del elemento es visible
    };

    // El "observador" que vigila los elementos
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // Si el elemento está entrando en la pantalla...
            if (entry.isIntersecting) {
                entry.target.classList.add('visible'); // Añade la clase que lo hace visible
                observer.unobserve(entry.target); // Deja de observarlo para no animar de nuevo
            }
        });
    }, observerOptions);

    // Seleccionar todos los elementos con la clase '.scroll-animate'
    const elementsToAnimate = document.querySelectorAll('.scroll-animate');
    
    // Decirle al observador que vigile cada uno de esos elementos
    elementsToAnimate.forEach(el => {
        observer.observe(el);
    });

});