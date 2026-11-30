document.addEventListener("DOMContentLoaded", () => {
    const missions = {
        respect: {
            name: "respeto",
            intro: document.getElementById("respect-intro"),
            game: document.getElementById("respect-game"),
            complete: document.getElementById("respect-complete"),
            start: document.getElementById("respect-start-button"),
            next: document.getElementById("respect-next-button"),
            restart: document.getElementById("respect-restart-button"),
            counter: document.getElementById("respect-counter"),
            progress: document.getElementById("respect-progress"),
            title: document.getElementById("respect-scenario-title"),
            text: document.getElementById("respect-scenario-text"),
            options: document.getElementById("respect-options"),
            feedback: document.getElementById("respect-feedback"),
            finalScore: document.getElementById("respect-final-score"),
            finalMessage: document.getElementById("respect-final-message"),
            scenarios: [
                { title: "Opiniones diferentes", text: "Durante un debate, una compañera expresa una opinión distinta a la tuya. ¿Cómo demuestras respeto?", options: [
                    { text: "Escuchar su opinión y responder con argumentos sin atacar.", correct: true, feedback: "¡Correcto! Respetar no significa pensar igual, sino escuchar sin descalificar." },
                    { text: "Interrumpirla para demostrar que está equivocada.", correct: false, feedback: "Interrumpir impide el diálogo. Dale espacio para terminar y expresa tu punto de vista." },
                    { text: "Burlarte de su opinión delante del curso.", correct: false, feedback: "Las burlas no construyen diálogo. Las diferencias se pueden conversar sin humillar." }
                ]},
                { title: "Respetar los límites", text: "Un compañero te dice que no desea hablar de un asunto personal. ¿Qué debes hacer?", options: [
                    { text: "Insistir hasta que te cuente lo que sucede.", correct: false, feedback: "Insistir puede hacer que se sienta incómodo. Cada persona tiene derecho a su privacidad." },
                    { text: "Respetar su decisión y decirle que estarás disponible.", correct: true, feedback: "¡Muy bien! Respetar los límites personales también es una forma de cuidar a los demás." },
                    { text: "Contar a otras personas que oculta algo.", correct: false, feedback: "Compartir asuntos personales sin permiso afecta la confianza." }
                ]},
                { title: "Un espacio compartido", text: "En un trabajo grupal, todos hablan al mismo tiempo y algunas voces no son escuchadas. ¿Qué propones?", options: [
                    { text: "Dejar que hablen solo quienes tienen más ideas.", correct: false, feedback: "Todas las personas deben tener oportunidad de participar." },
                    { text: "Terminar la reunión sin escuchar a los demás.", correct: false, feedback: "Una decisión grupal debe considerar las distintas opiniones." },
                    { text: "Establecer turnos para que cada integrante pueda expresarse.", correct: true, feedback: "¡Excelente! Organizar turnos permite que todos sean considerados." }
                ]},
                { title: "Cuidar las palabras", text: "En un chat alguien comparte una fotografía de un compañero para hacer comentarios desagradables. ¿Qué haces?", options: [
                    { text: "No compartirla y pedir que se respete a la persona.", correct: true, feedback: "¡Correcto! El respeto también se practica en los espacios digitales." },
                    { text: "Reenviarla a otros grupos para que todos la vean.", correct: false, feedback: "Difundir una imagen para burlarse amplifica el daño." },
                    { text: "Agregar comentarios para seguir la broma.", correct: false, feedback: "Una broma deja de serlo cuando humilla a alguien." }
                ]},
                { title: "Valorar las diferencias", text: "Una estudiante tiene costumbres y formas de expresarse distintas a las tuyas. ¿Cómo te relacionas?", options: [
                    { text: "Pedirle que cambie para parecerse al resto.", correct: false, feedback: "No es necesario que todos sean iguales. Las diferencias enriquecen la comunidad." },
                    { text: "Conocerla con respeto y valorar lo que puede aportar.", correct: true, feedback: "¡Lo lograste! Reconocer el valor de cada persona fortalece el respeto." },
                    { text: "Evitar incluirla en las actividades.", correct: false, feedback: "Excluir por las diferencias limita la convivencia." }
                ]}
            ]
        },
        inclusion: {
            name: "inclusion",
            intro: document.getElementById("inclusion-intro"),
            game: document.getElementById("inclusion-game"),
            complete: document.getElementById("inclusion-complete"),
            start: document.getElementById("inclusion-start-button"),
            next: document.getElementById("inclusion-next-button"),
            restart: document.getElementById("inclusion-restart-button"),
            counter: document.getElementById("inclusion-counter"),
            progress: document.getElementById("inclusion-progress"),
            title: document.getElementById("inclusion-scenario-title"),
            text: document.getElementById("inclusion-scenario-text"),
            options: document.getElementById("inclusion-options"),
            feedback: document.getElementById("inclusion-feedback"),
            finalScore: document.getElementById("inclusion-final-score"),
            finalMessage: document.getElementById("inclusion-final-message"),
            galaxy: document.getElementById("inclusion-galaxy"),
            scenarios: [
                { title: "Una actividad para todos", text: "El curso organiza una actividad que algunas personas no pueden realizar debido a barreras de organización. ¿Qué propones?", options: [
                    { text: "Adaptarla para que todas las personas puedan participar.", correct: true, feedback: "¡Excelente! La inclusión elimina barreras y abre oportunidades." },
                    { text: "Continuar sin hacer cambios.", correct: false, feedback: "Si una actividad deja personas fuera, debemos revisar cómo hacerla accesible." },
                    { text: "Pedir a quienes tienen dificultades que no participen.", correct: false, feedback: "Excluir no resuelve las barreras. Busca alternativas para incluirlos." }
                ]},
                { title: "Un equipo diverso", text: "Una persona tiene habilidades diferentes a las del resto y algunos dudan de su participación. ¿Qué haces?", options: [
                    { text: "Elegir solamente a quienes trabajan igual.", correct: false, feedback: "Los equipos se fortalecen con distintas capacidades y experiencias." },
                    { text: "Asignarle una tarea sin preguntarle qué puede aportar.", correct: false, feedback: "La inclusión significa escuchar a cada integrante y reconocer sus capacidades." },
                    { text: "Invitarla y distribuir las tareas según las fortalezas de todos.", correct: true, feedback: "¡Muy bien! Reconocer las fortalezas permite que todos contribuyan." }
                ]},
                { title: "Acceso a la información", text: "Una presentación usa texto pequeño y difícil de leer. ¿Qué decisión ayuda a incluir a más personas?", options: [
                    { text: "Mantener el material porque todos deben adaptarse.", correct: false, feedback: "La información debe comunicarse de manera clara para todos." },
                    { text: "Mejorar la legibilidad y combinar texto con recursos visuales.", correct: true, feedback: "¡Correcto! Distintas formas de presentar información facilitan la comprensión." },
                    { text: "Entregar el material solo a quienes lo entienden.", correct: false, feedback: "La información debe estar disponible para todos." }
                ]},
                { title: "Participación en el recreo", text: "Una compañera quiere jugar, pero no conoce las reglas. ¿Cómo pueden incluirla?", options: [
                    { text: "Explicarle las reglas y adaptar el juego si es necesario.", correct: true, feedback: "¡Así se construye inclusión! Compartir las reglas permite que todos disfruten." },
                    { text: "Decirle que observe desde lejos.", correct: false, feedback: "Observar no reemplaza la oportunidad de participar." },
                    { text: "Continuar jugando sin tomarla en cuenta.", correct: false, feedback: "Ignorar a alguien puede generar exclusión." }
                ]},
                { title: "Una comunidad sin prejuicios", text: "Alguien afirma que ciertas personas no deberían participar por su apariencia o condición. ¿Cómo respondes?", options: [
                    { text: "Aceptar la afirmación para evitar una discusión.", correct: false, feedback: "Guardar silencio ante una exclusión puede permitir que continúe." },
                    { text: "Recordar que todas las personas merecen oportunidades.", correct: true, feedback: "¡Misión cumplida! Una comunidad inclusiva elimina prejuicios." },
                    { text: "Apoyar la exclusión para terminar rápido.", correct: false, feedback: "La comodidad del grupo no debe justificar que alguien sea excluido." }
                ]}
            ]
        }
    };

    function initializeMission(mission, type) {
        const elements = [mission.intro, mission.game, mission.complete, mission.start, mission.next, mission.restart, mission.counter, mission.progress, mission.title, mission.text, mission.options, mission.feedback, mission.finalScore, mission.finalMessage];
        if (elements.some((element) => !element)) {
            console.error(`Faltan elementos HTML de la misión: ${type}`);
            return null;
        }

        let current = 0;
        let score = 0;
        let answered = false;
        let timer = null;

        function start() {
            clearTimeout(timer);
            current = 0;
            score = 0;
            answered = false;
            mission.intro.classList.add("hidden");
            mission.complete.classList.add("hidden");
            mission.game.classList.remove("hidden");
            if (type === "inclusion" && mission.galaxy) {
                mission.galaxy.innerHTML = '<span class="galaxy-star">✦</span><span class="galaxy-star">✧</span><span class="galaxy-star">✦</span>';
            }
            render();
        }

        function render() {
            const scenario = mission.scenarios[current];
            answered = false;
            mission.counter.textContent = `${type === "respect" ? "Situación" : "Decisión"} ${current + 1} de ${mission.scenarios.length}`;
            mission.progress.style.width = `${(current / mission.scenarios.length) * 100}%`;
            mission.title.textContent = scenario.title;
            mission.text.textContent = scenario.text;
            mission.options.innerHTML = "";
            mission.feedback.textContent = "";
            mission.feedback.className = "mission-feedback hidden";
            mission.next.disabled = true;
            mission.next.textContent = current === mission.scenarios.length - 1 ? "Ver resultado →" : type === "respect" ? "Siguiente situación →" : "Siguiente decisión →";
            scenario.options.forEach((option) => {
                const button = document.createElement("button");
                button.type = "button";
                button.className = "mission-option-button";
                button.textContent = option.text;
                button.addEventListener("click", () => checkAnswer(option, button));
                mission.options.appendChild(button);
            });
        }

        function checkAnswer(option, selectedButton) {
            if (answered || selectedButton.disabled) return;
            if (!option.correct) {
                selectedButton.disabled = true;
                selectedButton.classList.add("incorrect");
                mission.feedback.textContent = option.feedback;
                mission.feedback.className = "mission-feedback incorrect-feedback";
                return;
            }
            answered = true;
            score += 2;
            selectedButton.classList.add("correct");
            mission.options.querySelectorAll("button").forEach((button) => { button.disabled = true; });
            mission.feedback.textContent = option.feedback;
            mission.feedback.className = "mission-feedback correct-feedback";
            mission.progress.style.width = `${((current + 1) / mission.scenarios.length) * 100}%`;
            if (type === "inclusion" && mission.galaxy) {
                const star = document.createElement("span");
                star.className = "galaxy-star galaxy-star-earned";
                star.textContent = "✦";
                mission.galaxy.appendChild(star);
            }
            mission.next.disabled = true;
            mission.next.textContent = "Lee la explicación...";
            timer = window.setTimeout(() => {
                mission.next.disabled = false;
                mission.next.textContent = current === mission.scenarios.length - 1 ? "Ver resultado →" : type === "respect" ? "Siguiente situación →" : "Siguiente decisión →";
            }, 4000);
        }

        function next() {
            if (!answered) return;
            clearTimeout(timer);
            current++;
            if (current < mission.scenarios.length) render();
            else finish();
        }

        function finish() {
            mission.game.classList.add("hidden");
            mission.complete.classList.remove("hidden");
            mission.progress.style.width = "100%";
            const state = window.AugustState;
            let firstCompletion = false;
            if (state && state.missions && state.missions[type]) {
                firstCompletion = !state.missions[type].completed;
                if (firstCompletion) state.completeMission(type, score);
            }
            mission.finalScore.textContent = score;
            if (firstCompletion) {
                mission.finalMessage.textContent = type === "respect"
                    ? "Tus decisiones ayudaron a escuchar, dialogar y reconocer las diferencias."
                    : "Tus decisiones permitieron construir un espacio donde todos pueden participar.";
            } else {
                mission.finalMessage.textContent = "Has vuelto a completar esta misión. Las estrellas ya habían sido registradas.";
            }
        }

        function restart() {
            clearTimeout(timer);
            mission.game.classList.add("hidden");
            mission.complete.classList.add("hidden");
            mission.intro.classList.remove("hidden");
            current = 0;
            score = 0;
            answered = false;
        }

        mission.start.addEventListener("click", start);
        mission.next.addEventListener("click", next);
        mission.restart.addEventListener("click", restart);
        return { start, restart };
    }

    window.AugustRespect = initializeMission(missions.respect, "respect");
    window.AugustInclusion = initializeMission(missions.inclusion, "inclusion");
});
