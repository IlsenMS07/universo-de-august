
/* ==========================================
   UNIVERSO DE AUGUST
   INICIALIZACIÓN GENERAL
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const welcomeScreen = document.getElementById("welcome-screen");

    const app = document.getElementById("app");

    const startButton = document.getElementById("start-button");

    const starfield = document.getElementById("starfield");


    /* ======================================
       CREACIÓN DEL FONDO ESTELAR
    ====================================== */

    function createStars(quantity = 110) {

        if (!starfield) return;

        const fragment = document.createDocumentFragment();

        for (let i = 0; i < quantity; i++) {

            const star = document.createElement("span");

            star.className = "star";

            const size = Math.random() * 2.2 + 1;

            const duration = Math.random() * 4 + 2;

            const delay = Math.random() * 5;

            star.style.left = `${Math.random() * 100}%`;

            star.style.top = `${Math.random() * 100}%`;

            star.style.width = `${size}px`;

            star.style.height = `${size}px`;

            star.style.setProperty(
                "--duration",
                `${duration}s`
            );

            star.style.setProperty(
                "--delay",
                `${delay}s`
            );

            fragment.appendChild(star);

        }

        starfield.appendChild(fragment);

    }


    /* ======================================
       INICIAR EXPERIENCIA
    ====================================== */

    function startExperience() {

        welcomeScreen.classList.add("exit");

        app.classList.remove("hidden");

        window.AugustState.updateStars();

        // El sonido no se inicia automáticamente.
        // El jugador podrá activarlo desde el reproductor.

        setTimeout(() => {

            welcomeScreen.style.display = "none";

        }, 850);

    }


    /* ======================================
       EVENTOS INICIALES
    ====================================== */

    startButton.addEventListener("click", startExperience);


    /* ======================================
       INICIALIZACIÓN
    ====================================== */

    createStars(110);

    window.AugustState.updateStars();


    /* ======================================
       MENSAJE DE INICIO
    ====================================== */

    console.log(
        "%c UNIVERSO DE AUGUST ",
        "background:#7653BA;color:white;padding:10px;font-size:16px;font-weight:bold;"
    );

    console.log(
        "La exploración del universo está lista."
    );

});
