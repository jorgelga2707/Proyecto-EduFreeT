function toggleChatbot() {
    const chatbot = document.getElementById("chatbot");
    chatbot.style.display =
        chatbot.style.display === "flex" ? "none" : "flex";
}

function sendMessage() {
    const input = document.getElementById("chatInput");
    const messages = document.getElementById("chatbotMessages");

    if (input.value.trim() === "") return;

    const userMsg = document.createElement("div");
    userMsg.className = "user-msg";
    userMsg.innerText = input.value;
    messages.appendChild(userMsg);

    messages.scrollTop = messages.scrollHeight;

    const userText = input.value.toLowerCase();
    input.value = "";

    const typing = document.createElement("div");
    typing.className = "bot-typing";
    typing.innerText = "🤖 Escribiendo...";
    messages.appendChild(typing);
    messages.scrollTop = messages.scrollHeight;

    setTimeout(() => {
        typing.remove();

        const botMsg = document.createElement("div");
        botMsg.className = "bot-msg";

        if (userText.includes("tutor")) {
            botMsg.innerText =
                "Puedes buscar y agendar tutorías desde la sección 📚 Buscar tutor del dashboard.";
        } 
        else if (userText.includes("perfil")) {
            botMsg.innerText =
                "Tu información personal se puede actualizar en la sección 🧑‍🎓 Mi perfil.";
        } 
        else if (userText.includes("problema") || userText.includes("error")) {
            botMsg.innerText =
                "Lamentamos el inconveniente 😕. Te recomendamos cerrar sesión e ingresar nuevamente.";
        } 
        else if (userText.includes("horario")) {
            botMsg.innerText =
                "Los horarios disponibles dependen del tutor y la materia seleccionada ⏰.";
        }
        else {
            botMsg.innerText =
                "Gracias por escribirnos 😊 Un asesor de EduFreeT te ayudará pronto.";
        }

        messages.appendChild(botMsg);
        messages.scrollTop = messages.scrollHeight;

    }, 700);
}

document.getElementById("chatInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        sendMessage();
    }
});