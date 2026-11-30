
/* ==========================================
   UNIVERSO DE AUGUST
   SISTEMA DE NAVEGACIÓN
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const sidebar = document.getElementById("sidebar");

    const navItems = document.querySelectorAll(".nav-item");

    const views = document.querySelectorAll(".app-view");

    const sectionTitle = document.getElementById("current-section");

    const mobileButton = document.getElementById("mobile-menu-button");

    const sectionNames = {
        inicio: "Inicio",
        universo: "Explorar universo",
        empatia: "Planeta Empatía",
        respeto: "Constelación del Respeto",
        inclusion: "Galaxia Inclusiva",
        biblioteca: "Biblioteca digital",
        audiovisual: "Audiovisual",
        mensajes: "Mensajes positivos",
        acerca: "Acerca del proyecto"
    };


    function navigateTo(viewName) {

        const target = document.getElementById(`view-${viewName}`);

        if (!target) {
            return;
        }

        // Ocultar todas las vistas.
        views.forEach(view => {
            view.classList.remove("active");
        });

        // Mostrar la vista seleccionada.
        target.classList.add("active");

        // Actualizar el menú.
        navItems.forEach(item => {

            const isActive = item.dataset.view === viewName;

            item.classList.toggle("active", isActive);

        });

        // Actualizar el título superior.
        sectionTitle.textContent =
            sectionNames[viewName] || "Universo de August";

        // Guardar la vista actual en memoria.
        window.AugustState.currentView = viewName;

        // Cerrar menú móvil.
        sidebar.classList.remove("mobile-open");

        // Volver arriba.
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    // Navegación del menú lateral.
    navItems.forEach(item => {

        item.addEventListener("click", () => {

            navigateTo(item.dataset.view);

        });

    });


    // Navegación de botones internos.
    document.querySelectorAll("[data-go]").forEach(button => {

        button.addEventListener("click", () => {

            navigateTo(button.dataset.go);

        });

    });


    // Menú móvil.
    mobileButton.addEventListener("click", () => {

        sidebar.classList.toggle("mobile-open");

    });


    // Cerrar el menú móvil al tocar fuera.
    document.addEventListener("click", event => {

        const clickedInsideSidebar = sidebar.contains(event.target);

        const clickedMenuButton = mobileButton.contains(event.target);

        if (!clickedInsideSidebar && !clickedMenuButton) {

            sidebar.classList.remove("mobile-open");

        }

    });


    // Permitir navegación desde otros scripts.
    window.navigateAugust = navigateTo;

});
