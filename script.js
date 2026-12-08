document.addEventListener("DOMContentLoaded", () => {
    
    // --- Lógica del Menú Hamburguesa ---
    const btnMenu = document.getElementById("btn-menu");
    const navMenu = document.getElementById("nav-menu");

    btnMenu.addEventListener("click", () => {
        navMenu.classList.toggle("active");
    });

    // --- Lógica de Compartir ---
    const btnCompartir1 = document.getElementById("btn-compartir");
    const btnCompartir2 = document.getElementById("btn-compartir-2");

    const compartirTarjeta = async () => {
        const datosCompartir = {
            title: 'Ferretería El Cosmo',
            text: 'Visita la tarjeta digital de Ferretería El Cosmo. ¡Tu Ferretería de confianza en San Diego!',
            url: window.location.href
        };

        try {
            if (navigator.share) {
                await navigator.share(datosCompartir);
            } else {
                alert("Copiado al portapapeles: " + window.location.href);
                navigator.clipboard.writeText(window.location.href);
            }
        } catch (error) {
            console.log('Error al compartir', error);
        }
    };

    btnCompartir1.addEventListener("click", (e) => { e.preventDefault(); compartirTarjeta(); });
    btnCompartir2.addEventListener("click", compartirTarjeta);

    // --- Lógica del Carrusel de Fotos ---
    const carrusel = document.querySelector(".carrusel");
    const imagenes = document.querySelectorAll(".carrusel img");
    const btnPrev = document.getElementById("prevBtn");
    const btnNext = document.getElementById("nextBtn");
    
    let indice = 0;
    const totalImagenes = imagenes.length;

    const actualizarCarrusel = () => {
        carrusel.style.transform = `translateX(-${indice * 100}%)`;
    };

    btnNext.addEventListener("click", () => {
        indice = (indice + 1) % totalImagenes;
        actualizarCarrusel();
    });

    btnPrev.addEventListener("click", () => {
        indice = (indice - 1 + totalImagenes) % totalImagenes;
        actualizarCarrusel();
    });

    // Auto-desplazamiento opcional (cada 5 segundos)
    setInterval(() => {
        indice = (indice + 1) % totalImagenes;
        actualizarCarrusel();
    }, 5000);
});
