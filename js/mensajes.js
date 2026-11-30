/* ==========================================
   UNIVERSO DE AUGUST
   MENSAJES POSITIVOS
========================================== */

document.addEventListener("DOMContentLoaded", () => {
    const messageList = document.getElementById("positive-messages");
    const messageCount = document.getElementById("message-count");

    if (!messageList || !messageCount) {
        return;
    }

    const messages = [
        "Tu forma de ser merece respeto.",
        "Escuchar con atención también es una manera de cuidar.",
        "Una palabra amable puede cambiar el día de alguien.",
        "No tienes que ser igual a los demás para pertenecer.",
        "Cada persona merece ser tratada con dignidad.",
        "Preguntar antes de ayudar también demuestra respeto.",
        "Tus ideas y sentimientos importan.",
        "Incluir es hacer espacio para que todas las personas participen.",
        "Podemos aprender mucho de quienes ven el mundo de otra manera.",
        "Equivocarse es parte de aprender; siempre podemos intentarlo de nuevo.",
        "Ser amable no cuesta y puede significar mucho.",
        "Respeta el nombre, la voz y los límites de cada persona.",
        "No sabes todo lo que alguien está viviendo: elige comprender antes que juzgar.",
        "Pedir ayuda es una forma valiente de cuidarte.",
        "Una amistad crece cuando hay confianza y respeto.",
        "Tus acciones pueden ayudar a que alguien se sienta bienvenido.",
        "Las diferencias no nos separan; enriquecen lo que compartimos.",
        "Todas las personas tienen algo valioso que aportar.",
        "Dar tiempo para que alguien se exprese también es incluir.",
        "Puedes poner límites con respeto y escuchar los límites de los demás.",
        "Reconocer un error y repararlo demuestra fortaleza.",
        "No hace falta tener todas las respuestas para acompañar a alguien.",
        "Celebra tus logros, incluso los pequeños.",
        "Trata a los demás con la consideración que también mereces.",
        "Un grupo es más fuerte cuando nadie queda fuera.",
        "La empatía empieza cuando prestamos atención sin interrumpir.",
        "Tu voz puede defender el buen trato y detener una burla.",
        "Cada persona aprende y participa a su propio ritmo.",
        "Compartir, cooperar y esperar turnos ayuda a construir comunidad.",
        "Juntos podemos crear espacios más amables, seguros e inclusivos."
    ];

    const fragment = document.createDocumentFragment();

    messages.forEach((message, index) => {
        const card = document.createElement("article");
        const number = document.createElement("span");
        const text = document.createElement("p");

        card.className = "message-card";
        number.className = "message-number";
        number.textContent = `ESTRELLA ${String(index + 1).padStart(2, "0")}`;
        text.textContent = message;

        card.append(number, text);
        fragment.appendChild(card);
    });

    messageList.replaceChildren(fragment);
    messageCount.textContent = `${messages.length} mensajes para compartir`;
});
