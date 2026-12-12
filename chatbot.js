const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");

let chatHistory = [];

function addMessage(message, type) {

    const div = document.createElement("div");

    div.className =
        type === "user" ? "user-message" : "bot-message";

    div.textContent = message;

    chatMessages.appendChild(div);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}

async function sendMessage(message) {

    addMessage(message, "user");

    chatHistory.push({
        role: "user",
        content: message
    });

    const loading = document.createElement("div");

    loading.className = "bot-message";
    loading.textContent = "AI is thinking...";

    chatMessages.appendChild(loading);

    try {

        const response = await fetch(
            "http://localhost:5000/api/chat",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    message: message,
                    history: chatHistory.slice(-10)
                })
            }
        );

        const data = await response.json();

        loading.remove();

        if (!response.ok || !data.success) {
            throw new Error(data.message || "AI response failed");
        }

        addMessage(data.reply, "bot");

        chatHistory.push({
            role: "assistant",
            content: data.reply
        });

    } catch (error) {

        loading.remove();

        addMessage(
            "AI Assistant could not respond. Please check the API configuration.",
            "bot"
        );

        console.error(error);
    }
}

chatForm.addEventListener("submit", function(e) {

    e.preventDefault();

    const message = chatInput.value.trim();

    if (!message) return;

    chatInput.value = "";

    sendMessage(message);
});

document.querySelectorAll(".suggestion").forEach(button => {

    button.addEventListener("click", () => {

        sendMessage(button.textContent.trim());

    });

});