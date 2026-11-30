/* ==========================================
   MAPA GALÁCTICO - UNIVERSO DE AUGUST
========================================== */

document.addEventListener("DOMContentLoaded", () => {
    const planets = document.querySelectorAll("[data-planet]");

    const missionTag = document.getElementById("mission-tag");
    const missionIcon = document.getElementById("mission-icon");
    const missionTitle = document.getElementById("mission-title");
    const missionDescription = document.getElementById("mission-description");
    const missionObjective = document.getElementById("mission-objective");
    const missionStatus = document.getElementById("mission-status");
    const missionProgress = document.getElementById("mission-progress-fill");
    const startButton = document.getElementById("mission-start-button");

    if (!planets.length || !startButton) {
        return;
    }

    const missions = {
        empatia: {
            number: "MISIÓN 01",
            icon: "♡",
            title: "Planeta Empatía",
            description:
                "Ponte en el lugar de otras personas y descubre cómo tus decisiones pueden hacer la diferencia.",
            objective:
                "Comprender diferentes emociones y responder con empatía.",
            color: "rgba(214, 79, 154, 0.2)",
            iconColor: "#ffacd4",
            gameView: "empatia"
        },

        respeto: {
            number: "MISIÓN 02",
            icon: "✧",
            title: "Planeta Respeto",
            description:
                "Descubre cómo nuestras palabras y acciones pueden construir relaciones basadas en el respeto.",
            objective:
                "Reconocer las diferencias y valorar a cada persona.",
            color: "rgba(67, 137, 219, 0.2)",
            iconColor: "#a9dfff",
            gameView: "respeto"
        },

        inclusion: {
            number: "MISIÓN 03",
            icon: "∞",
            title: "Galaxia Inclusiva",
            description:
                "Explora situaciones en las que puedes ayudar a construir espacios donde todas las personas tengan un lugar.",
            objective:
                "Promover la participación y evitar que alguien quede fuera.",
            color: "rgba(133, 89, 215, 0.2)",
            iconColor: "#d1baff",
            gameView: "inclusion"
        }
    };

    let selectedMission = "empatia";

    function getMissionProgress(missionId) {
        if (!window.AugustState) {
            return false;
        }

        const state = window.AugustState;
        const mission = state.missions?.[missionId];

        if (typeof mission === "object" && mission !== null) {
            return Boolean(mission.completed);
        }

        return Boolean(mission);
    }

    function selectPlanet(missionId) {
        const mission = missions[missionId];

        if (!mission) {
            return;
        }

        selectedMission = missionId;

        planets.forEach((planet) => {
            const isSelected = planet.dataset.planet === missionId;

            planet.classList.toggle("selected", isSelected);
            planet.setAttribute("aria-pressed", String(isSelected));
        });

        missionTag.textContent = mission.number;
        missionIcon.textContent = mission.icon;
        missionIcon.style.background = mission.color;
        missionIcon.style.color = mission.iconColor;

        missionTitle.textContent = mission.title;
        missionDescription.textContent = mission.description;
        missionObjective.textContent = mission.objective;

        const completed = getMissionProgress(missionId);

        missionStatus.textContent = completed ? "Completada" : "Pendiente";
        missionProgress.style.width = completed ? "100%" : "0%";

        startButton.innerHTML = completed
            ? 'Volver a explorar <span>→</span>'
            : 'Explorar planeta <span>→</span>';
    }

    planets.forEach((planet) => {
        planet.addEventListener("click", () => {
            selectPlanet(planet.dataset.planet);
        });
    });

    startButton.addEventListener("click", () => {
        const mission = missions[selectedMission];

        if (!mission) {
            return;
        }

        /*
         * Las vistas de los tres minijuegos se crearán
         * en la siguiente etapa del proyecto.
         */
        const gameViewExists = document.getElementById(
            `view-${mission.gameView}`
        );

        if (gameViewExists && typeof window.navigateAugust === "function") {
            window.navigateAugust(mission.gameView);
            return;
        }

        window.dispatchEvent(
            new CustomEvent("august:mission-selected", {
                detail: {
                    missionId: selectedMission,
                    mission: mission
                }
            })
        );

        alert(
            `¡Has elegido ${mission.title}!\n\n` +
            "Esta misión se habilitará cuando integremos sus actividades."
        );
    });

    selectPlanet("empatia");

    window.AugustMap = {
        selectPlanet,
        getSelectedMission: () => selectedMission,
        missions
    };
});