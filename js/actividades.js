
/* ==========================================
   UNIVERSO DE AUGUST
   MINIJUEGO 01: PLANETA EMPATÍA
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ELEMENTOS HTML
    const intro = document.getElementById("empathy-intro");
    const game = document.getElementById("empathy-game");
    const complete = document.getElementById("empathy-complete");

    const startButton = document.getElementById("empathy-start-button");
    const nextButton = document.getElementById("empathy-next-button");
    const restartButton = document.getElementById("empathy-restart-button");

    const counter = document.getElementById("empathy-counter");
    const progress = document.getElementById("empathy-progress");

    const scenarioTitle = document.getElementById("empathy-scenario-title");
    const scenarioText = document.getElementById("empathy-scenario-text");
    const optionsContainer = document.getElementById("empathy-options");
    const feedback = document.getElementById("empathy-feedback");

    const finalScore = document.getElementById("empathy-final-score");
    const finalMessage = document.getElementById("empathy-final-message");

    // COMPROBAR QUE EXISTAN LOS ELEMENTOS
    if (
        !intro || !game || !complete ||
        !startButton || !nextButton || !restartButton ||
        !optionsContainer || !feedback
    ) {
        console.error("No se encontraron todos los elementos del Planeta Empatía.");
        return;
    }

    // SITUACIONES DEL JUEGO
    const scenarios = [

        {
            title: "Una nueva estrella en el aula",

            text: "Un estudiante nuevo llega a tu curso. Durante el descanso permanece solo porque todavía no conoce a nadie. Algunos compañeros continúan jugando sin acercarse.",

            options: [
                {
                    text: "Invitarlo a participar y ayudarlo a conocer al grupo.",
                    correct: true,
                    feedback: "¡Excelente! Una invitación puede hacer que alguien se sienta bienvenido. La empatía comienza cuando reconocemos cómo puede sentirse otra persona."
                },
                {
                    text: "Esperar a que él se acerque primero.",
                    correct: false,
                    feedback: "Piensa en cómo se siente llegar a un lugar donde no conoces a nadie. A veces un pequeño gesto de bienvenida hace una gran diferencia."
                },
                {
                    text: "Ignorarlo porque todavía no forma parte del grupo.",
                    correct: false,
                    feedback: "Recuerda que todas las personas merecen oportunidades para relacionarse. La empatía también significa no dejar a alguien de lado."
                }
            ]
        },

        {
            title: "Palabras que pueden herir",

            text: "Durante una actividad, un compañero comete un error y algunas personas comienzan a burlarse. Él deja de participar y parece sentirse incómodo.",

            options: [
                {
                    text: "Reírte para evitar que los demás se burlen de ti.",
                    correct: false,
                    feedback: "Antes de actuar, piensa en cómo puede sentirse tu compañero. Seguir una burla puede hacer que una situación difícil sea todavía peor."
                },
                {
                    text: "Defenderlo con respeto y recordar que todos podemos equivocarnos.",
                    correct: true,
                    feedback: "¡Muy bien! Equivocarse forma parte del aprendizaje. Defender a alguien sin humillar a los demás demuestra empatía y respeto."
                },
                {
                    text: "Decirle que no debería equivocarse.",
                    correct: false,
                    feedback: "Todas las personas cometemos errores. En lugar de juzgar, podemos ofrecer apoyo y ayudar a crear un ambiente de confianza."
                }
            ]
        },

        {
            title: "Escuchar también es ayudar",

            text: "Una amiga te cuenta que está pasando por un momento difícil. Tú tienes muchas cosas que hacer, pero notas que necesita ser escuchada.",

            options: [
                {
                    text: "Cambiar de tema porque sus problemas no son tuyos.",
                    correct: false,
                    feedback: "No siempre podemos resolver los problemas de otras personas, pero escucharlas con atención puede hacerlas sentir acompañadas."
                },
                {
                    text: "Decirle que está exagerando y que no es importante.",
                    correct: false,
                    feedback: "Cada persona vive sus emociones de manera diferente. Evita minimizar lo que siente alguien que confía en ti."
                },
                {
                    text: "Escucharla con atención y preguntarle cómo puedes apoyarla.",
                    correct: true,
                    feedback: "¡Excelente! Escuchar sin juzgar es una forma de demostrar que valoras los sentimientos de los demás."
                }
            ]
        },

        {
            title: "Diferentes formas de aprender",

            text: "En un trabajo grupal, un compañero necesita un poco más de tiempo para comprender las instrucciones. Algunos integrantes quieren avanzar sin esperarlo.",

            options: [
                {
                    text: "Explicar las instrucciones de otra manera y organizar el trabajo para que todos participen.",
                    correct: true,
                    feedback: "¡Muy bien! La empatía reconoce que cada persona tiene distintas necesidades y ritmos. Adaptarnos permite que todos puedan aportar."
                },
                {
                    text: "Hacer todo el trabajo sin incluirlo.",
                    correct: false,
                    feedback: "Excluir a alguien le quita la oportunidad de participar. Piensa en cómo podrían organizarse para que todos contribuyan."
                },
                {
                    text: "Decirle que debe aprender al mismo ritmo que los demás.",
                    correct: false,
                    feedback: "No todas las personas aprenden de la misma manera. Comprender esas diferencias ayuda a construir espacios más respetuosos."
                }
            ]
        },

        {
            title: "Una amistad sin prejuicios",

            text: "En el colegio, un estudiante recibe comentarios desagradables por su apariencia. Tú observas que quiere integrarse, pero parece tener miedo de acercarse a los demás.",

            options: [
                {
                    text: "Evitar acercarte para que nadie te relacione con él.",
                    correct: false,
                    feedback: "La apariencia de una persona no determina su valor. Piensa en lo importante que puede ser sentirse aceptado."
                },
                {
                    text: "Tratarlo con naturalidad, conocerlo y rechazar las burlas.",
                    correct: true,
                    feedback: "¡Lo lograste! La empatía nos invita a mirar más allá de las apariencias y reconocer la dignidad de cada persona."
                },
                {
                    text: "Preguntarle delante de todos por qué se ve diferente.",
                    correct: false,
                    feedback: "La curiosidad no debe convertirse en una situación incómoda. Respeta la privacidad de cada persona y permite que comparta lo que desee."
                }
            ]
        }

    ];

    // ESTADO INTERNO DEL MINIJUEGO
    let currentScenario = 0;
    let score = 0;
    let answered = false;
    let readingTimer = null;

    // INICIAR MISIÓN
    function startMission() {

        clearTimeout(readingTimer);

        currentScenario = 0;
        score = 0;
        answered = false;

        intro.classList.add("hidden");
        complete.classList.add("hidden");
        game.classList.remove("hidden");

        renderScenario();

    }

    // MOSTRAR SITUACIÓN
    function renderScenario() {

        const scenario = scenarios[currentScenario];

        answered = false;

        counter.textContent =
            `Situación ${currentScenario + 1} de ${scenarios.length}`;

        progress.style.width =
            `${(currentScenario / scenarios.length) * 100}%`;

        scenarioTitle.textContent = scenario.title;
        scenarioText.textContent = scenario.text;

        optionsContainer.innerHTML = "";

        feedback.textContent = "";
        feedback.className = "empathy-feedback hidden";

        nextButton.disabled = true;

        nextButton.innerHTML =
            currentScenario === scenarios.length - 1
                ? 'Ver resultado <span>→</span>'
                : 'Siguiente situación <span>→</span>';

        // GENERAR RESPUESTAS
        scenario.options.forEach((option) => {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "empathy-option-button";
            button.textContent = option.text;

            button.addEventListener("click", () => {
                checkAnswer(option, button);
            });

            optionsContainer.appendChild(button);

        });

    }

    // COMPROBAR RESPUESTA
    function checkAnswer(option, selectedButton) {

        if (answered || selectedButton.disabled) {
            return;
        }

        // RESPUESTA INCORRECTA: PERMITIR OTRO INTENTO
        if (!option.correct) {

            selectedButton.classList.add("incorrect");
            selectedButton.disabled = true;

            feedback.textContent = option.feedback;
            feedback.className = "empathy-feedback incorrect-feedback";

            return;

        }

        // RESPUESTA CORRECTA
        answered = true;

        score += 2;

        selectedButton.classList.add("correct");

        const allOptions =
            optionsContainer.querySelectorAll("button");

        allOptions.forEach((button) => {
            button.disabled = true;
        });

        feedback.textContent = option.feedback;
        feedback.className = "empathy-feedback correct-feedback";

        // ACTUALIZAR PROGRESO
        progress.style.width =
            `${((currentScenario + 1) / scenarios.length) * 100}%`;

        // ESPERAR PARA PERMITIR LA LECTURA
        nextButton.disabled = true;

        nextButton.innerHTML = "Lee la explicación...";

        readingTimer = window.setTimeout(() => {

            nextButton.disabled = false;

            nextButton.innerHTML =
                currentScenario === scenarios.length - 1
                    ? 'Ver resultado <span>→</span>'
                    : 'Siguiente situación <span>→</span>';

        }, 4000);

    }

    // AVANZAR A LA SIGUIENTE SITUACIÓN
    function nextScenario() {

        if (!answered) {
            return;
        }

        clearTimeout(readingTimer);

        currentScenario++;

        if (currentScenario < scenarios.length) {

            renderScenario();

        } else {

            finishMission();

        }

    }

    // FINALIZAR MISIÓN
    function finishMission() {

        game.classList.add("hidden");
        complete.classList.remove("hidden");

        progress.style.width = "100%";

        const state = window.AugustState;

        let firstCompletion = false;

        if (state && state.missions && state.missions.empatia) {

            firstCompletion = !state.missions.empatia.completed;

            if (firstCompletion) {
                state.completeMission("empatia", score);
            }

        }

        finalScore.textContent = score;

        if (firstCompletion) {

            finalMessage.textContent =
                "¡Has completado tu primera misión! Tus decisiones han demostrado que comprender a los demás puede iluminar cualquier universo.";

        } else if (state?.missions?.empatia?.completed) {

            finalMessage.textContent =
                "¡Has vuelto a recorrer el Planeta Empatía! Esta partida te permitió practicar tus decisiones. Las estrellas de esta misión ya habían sido registradas.";

        } else {

            finalMessage.textContent =
                "Has terminado las cinco situaciones. Sigue practicando la empatía en tu vida cotidiana.";

        }

    }

    // VOLVER A LA INTRODUCCIÓN
    function restartMission() {

        clearTimeout(readingTimer);

        game.classList.add("hidden");
        complete.classList.add("hidden");

        intro.classList.remove("hidden");

        currentScenario = 0;
        score = 0;
        answered = false;

    }

    // CONECTAR BOTONES
    startButton.addEventListener("click", startMission);

    nextButton.addEventListener("click", nextScenario);

    restartButton.addEventListener("click", restartMission);

    // EXPONER FUNCIONES PARA FUTURAS INTEGRACIONES
    window.AugustEmpathy = {
        startMission,
        restartMission,
        getScore: () => score,
        getCurrentScenario: () => currentScenario
    };

});
    