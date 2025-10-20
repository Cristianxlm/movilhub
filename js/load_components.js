// js/load_components.js

document.addEventListener('DOMContentLoaded', () => {
    // Función para cargar un componente
    async function loadComponent(placeholderId, componentUrl) {
        const placeholder = document.getElementById(placeholderId);
        if (placeholder) {
            try {
                const response = await fetch(componentUrl);
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const html = await response.text();
                placeholder.innerHTML = html;

                // Después de cargar el header, actualizamos el año del footer si existe
                if (placeholderId === 'footer-placeholder') {
                    const currentYearSpan = document.getElementById('currentYear');
                    if (currentYearSpan) {
                        currentYearSpan.textContent = new Date().getFullYear();
                    }
                }
                 // Re-inicializa cualquier script o event listener que dependa del header/footer
                initializeHeaderListeners();
            } catch (error) {
                console.error(`Error loading ${componentUrl}:`, error);
                // Opcional: mostrar un mensaje de error o fallback content
                placeholder.innerHTML = `<p>Error al cargar el componente.</p>`;
            }
        }
    }

    // Función para inicializar listeners del header (si los tienes)
    function initializeHeaderListeners() {
        // Por ejemplo, si tu header tuviera un menú hamburguesa que se abre con JS
        // const menuToggle = document.querySelector('.menu-toggle');
        // if (menuToggle) {
        //     menuToggle.addEventListener('click', () => {
        //         document.querySelector('.apple-nav').classList.toggle('active');
        //     });
        // }

        // Aquí puedes agregar cualquier otro script que afecte al header/footer
        // Por ejemplo, para el logo que va al index
        const logoLink = document.querySelector('.apple-logo');
        if (logoLink) {
             // Asegúrate de que el enlace del logo sea el correcto si lo estás cargando dinámicamente
             logoLink.parentElement.href = 'index.html'; 
        }

        // Actualizar enlaces del header para que apunten a las páginas correctas
        const navLinks = document.querySelectorAll('.apple-nav ul li a');
        navLinks.forEach(link => {
            const text = link.textContent.trim();
            if (text === 'Iphone') {
                link.href = 'iphones.html';
            } else if (text === 'Samsung') {
                link.href = 'samsung.html';
            } else if (text === 'Xiaomi') { // ¡Nueva!
        link.href = 'xiaomi.html';
    } else if (text === 'Poco') {   // ¡Nueva!
        link.href = 'poco.html';
    } else if (text === 'Infinix') { // ¡Nueva!
        link.href = 'infinix.html';
    } else if (text === 'Motorola') { // ¡Nueva!
        link.href = 'motorola.html';
    } else if (text === 'Honor') {  // ¡Nueva!
        link.href = 'honor.html';
    } else if (text === 'Oppo') {   // ¡Nueva!
        link.href = 'oppo.html';
    } else if (text === 'ZTE') {    // ¡Nueva!
        link.href = 'zte.html';
    } else if (text === 'Tecno') {  // ¡Nueva!
        link.href = 'tecno.html';
    } else if (text === 'Accesorios') { // ¡Nueva!
        link.href = 'accesorios.html';
    }
            
            // Agrega más condiciones para otras categorías
            // Asegúrate de que el logo también apunte a index.html
            if (link.querySelector('.apple-logo')) {
                link.href = 'index.html';
            }
        });
    }

    // Carga el header y el footer
    loadComponent('header-placeholder', 'header.html'); // Asume que header.html está en la raíz
    loadComponent('footer-placeholder', 'footer.html'); // Asume que footer.html está en la raíz
});