
/* ==========================================
   UNIVERSO DE AUGUST
   ESTADO GENERAL DE LA APLICACIÓN
========================================== */

window.AugustState = {

    stars: 0,

    missions: {
        empatia: {
            completed: false,
            stars: 0
        },

        respeto: {
            completed: false,
            stars: 0
        },

        inclusion: {
            completed: false,
            stars: 0
        }
    },

    currentView: "inicio",

    addStars(amount = 1) {

        if (!Number.isFinite(amount) || amount < 0) {
            return;
        }

        this.stars += amount;

        this.updateStars();
    },

    updateStars() {

        const counter = document.getElementById("star-counter");

        if (counter) {
            counter.textContent =
                `${this.stars} ${this.stars === 1 ? "estrella" : "estrellas"}`;
        }

    },

    completeMission(name, stars = 1) {

        const mission = this.missions[name];

        if (!mission || mission.completed) {
            return false;
        }

        mission.completed = true;
        mission.stars = stars;

        this.addStars(stars);

        return true;
    },

    getCompletedMissions() {

        return Object.values(this.missions)
            .filter(mission => mission.completed).length;

    }

};
